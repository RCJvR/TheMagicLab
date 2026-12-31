/* Bubble Bewitcher: the twelve worlds, 25 levels each. twist is what is new there */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.BubbleWorlds = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return [
    { id: 'garden', name: 'Moss Garden', kind: '', twist: 'Match three or more of a colour to pop them. Whatever hung below them falls.' },
    { id: 'reef', name: 'Coral Reef', kind: 'stone', twist: 'Shells match nothing. Pop the bubbles that hold them up and they drop.' },
    { id: 'sweets', name: 'Sweet Shop', kind: 'wild', twist: 'Swirly gobstoppers count as every colour.' },
    { id: 'lake', name: 'Frozen Lake', kind: 'ice', twist: 'Ice has to melt before a bubble can pop. Hit it, or pop something next to it.' },
    { id: 'wood', name: 'Firefly Wood', kind: 'star', twist: 'Free every firefly to win. You need not clear the rest.' },
    { id: 'peak', name: 'Thunder Peak', kind: 'bolt', twist: 'Pop a lightning bubble and its whole row goes with it.' },
    { id: 'jungle', name: 'Jungle Ruins', kind: 'seed', twist: 'Seeds grow a new bubble every fourth shot. Pop them early.' },
    { id: 'volcano', name: 'Sleepy Volcano', kind: 'press', twist: 'The ceiling sinks after every few shots. Watch the counter beside the crossbow.' },
    { id: 'moor', name: 'Misty Moor', kind: 'hide', twist: 'Misty bubbles show their colour once something lands or pops beside them.' },
    { id: 'clock', name: 'Clock Tower', kind: 'turn', twist: 'Clockwork bubbles change to the next colour after every shot. The small dot shows which.' },
    { id: 'cave', name: 'Crystal Cave', kind: 'fuse', twist: 'Cursed bubbles count down. At zero they turn their neighbours to stone.' },
    { id: 'moon', name: 'Moon Palace', kind: 'mix', twist: 'Everything you have met so far, two at a time.' }
  ];
});
