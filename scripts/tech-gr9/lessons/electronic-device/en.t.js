{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: try out four circuits, match components to their jobs, and find the fault.",
s1tag: "Explore 1 · Try",
s1title: "Four Circuits, Four Needs",
s1how: "Choose a circuit, change what happens around it, and see what it does. Which need could it meet?",
s1predict: "<strong>Think first:</strong> How can a circuit notice that it is light? <strong>Then find the right circuit for each need.</strong>",
s2tag: "Explore 2 · Match",
s2title: "What Is It There For?",
s2how: "Every component has a job. Match each description to the right one.",
s2predict: "<strong>Think first:</strong> Why does an LED always have a resistor next to it? <strong>Then sort the cards.</strong>",
s3tag: "Explore 3 · Repair",
s3title: "Find the Fault",
s3how: "The circuit diagram is right, but the device doesn’t work. What do you check?",
s3predict: "<strong>Think first:</strong> Does it matter which way round you connect an LED? <strong>Then find each fault.</strong>",
o2: {"ask":"Which component is this?","tip":"Sensors notice something. A resistor limits. A transistor switches. A capacitor stores.","n":8,"b":[["sen","Sensor","green"],["res","Fixed resistor","yellow"],["tra","Transistor","pink"],["cap","Capacitor","blue"]],"d":[["Its resistance drops when light falls on it","sen","This is an LDR: it notices light.",""],["Its resistance drops when it becomes warmer","sen","This is a thermistor: it notices temperature.",""],["It protects the LED against too much current","res","Without the 470 Ω resistor the LED burns out.",""],["Coloured bands show its value","res","The bands are a code in ohms.",""],["A small current at its base switches on a larger current","tra","It works as an electronic switch and amplifier.",""],["It has three legs: collector, base and emitter","tra","The arrow in the symbol is on the emitter.",""],["It stores charge and gives it back","cap","So the LED keeps shining for a moment after you let go of the button.",""],["1 000 µF is written on it","cap","Microfarad is a unit for how much charge it can store.",""]]},
o3: {"ask":"What is the best thing to do?","tip":"First look, then measure, and only then replace a component.","c":[["The LED doesn’t light up. The battery is good and all the wires are firm.",["Use a greater voltage","Turn the LED around","Add a second resistor","Paint the LED"],1,"An LED lets current through in one direction only. The longer leg goes to the positive side."],["The LED flashed brightly once and never again.",["The resistor was left out, so replace the LED and add 470 Ω","The battery is too weak","The switch was open","The LED needs a rest"],0,"Without a resistor the current was too great, and the LED burnt out."],["The heat alarm sounds all the time, even in a cool room.",["Put it in the fridge for good","Take out the thermistor","Adjust the variable resistor until the alarm just stops","Use a louder buzzer"],2,"The variable resistor sets the temperature at which the transistor switches on."],["Two bare wires touch each other behind the circuit board, and the battery becomes hot.",["Wait until it cools down","Add another battery","Close the box quickly","Disconnect the battery and insulate the wires"],3,"This is a short circuit. It can cause burns or a fire."]]}
}
