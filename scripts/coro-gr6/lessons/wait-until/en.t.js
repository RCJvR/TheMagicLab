{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: catch a butterfly, launch a rocket at exactly zero, and choose the right way to wait.",
s1tag: "Explore 1 · Code",
s1title: "The Shy Butterfly",
s1how: "The butterfly flits off without stopping, and nobody can catch it. It should move only if you touch it with the mouse or your finger.",
s1predict: "<strong>Think first:</strong> Must the butterfly wait for a time, or for an event? <strong>Then make it patient.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "Three, Two, One … Too Early!",
s2how: "The counter counts down from 5. But the rocket waits for only 3 seconds, and takes off while the counter is still on 2.",
s2predict: "<strong>Think first:</strong> You could change 3 to 5. But what if somebody wants to count from 10 tomorrow? <strong>Find a better way.</strong>",
s3tag: "Explore 3 · Choose",
s3title: "Clock or Event?",
s3how: "We wait the whole day long. Sometimes for a fixed time, and sometimes until something happens.",
s3predict: "<strong>Think first:</strong> Does a boiled egg wait for a time or for an event? <strong>Then sort.</strong>",
m1: [{"goal":"After every hop the butterfly must <b>wait until</b> it is <b>touching the mouse-pointer</b>.","tip":"Put “wait until (touching mouse-pointer?)” as the last block in the forever loop.","win":"You touch it, and off it goes!","h":["If nobody touches it, the butterfly must sit still after one hop.","If you do touch it, it must hop further, again and again."]},{"goal":"Now the <b>pen</b> version. This program draws if the butterfly does <b>not</b> touch the mouse. Change it so that it draws <b>only while it does touch</b> the mouse.","tip":"Take “touching mouse-pointer?” out of the “not” block, and put it straight into the “if”.","win":"One small word turned the whole program round.","h":["If the mouse is far away, nothing may be drawn.","If the mouse touches it, it must fly to another place and draw a line."]}],
m2: [{"goal":"The rocket must <b>wait until n = 0</b>, and only then take off.","tip":"Replace “wait 3 seconds” with “wait until (n = 0)”.","win":"Now you can count from 10 or from 100, and the rocket is always on time.","h":["The rocket leaves too early. Wait for n, not for the clock.","When n is 0 the rocket must leave. Is the condition n = 0?","It must also work if the counter begins at another number."]}],
o3: {"ask":"Which block fits?","tip":"Do you know beforehand how long it will take? Then use the clock. If not, wait for the event.","n":10,"b":[["t","wait … seconds","yellow"],["u","wait until …","blue"]],"d":[["Boil the egg for 7 minutes","t","The time is fixed.","","boiled-egg"],["Show every picture of a slide show for 5 seconds","t","A fixed time.",""],["Keep the amber light on for 3 seconds","t","Always the same.",""],["Hold your breath for 10 seconds","t","You count the seconds.",""],["An hour after the medicine you may eat","t","The clock decides.",""],["Cross the road as soon as no car is coming","u","Nobody knows when that will be.",""],["Pour the tea when the water boils","u","It depends on how much water there is.","","kettle"],["The door opens when somebody stands in front of it","u","An event with a sensor.",""],["The game begins when the player presses a key","u","One player is quick, and another is slow.",""],["Get up when the cock crows","u","The cock decides, not the clock.","","rooster"]]}
}
