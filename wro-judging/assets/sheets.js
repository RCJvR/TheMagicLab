// WRO score sheets, per season and age group. Exposes: window.WRO_SHEETS
// Load after any sheet files that set window.WRO_SCORING.
//
// Adding a sheet: copy the official score sheet into the same shape as
// ../wro-mat-planner/assets/scoring-senior.js and put it in `sheet` below.
//   categories[]  { id, name, bonus?, items[] }
//     bonus: true marks points that don't count as solving a task (see
//     NO_TASK_TIME in core.js).
//   items[]  one of
//     { id, label, type: 'tristate', states: [{ value, label, points }], max }
//     { id, label, type: 'counter', points, maxCount, max }
//     { id, label, type: 'checkbox', points, max }
//   limits[]  { items: [ids], max, message }  counters that share the same objects
//   timeMs    length of a run
// While `sheet` is null the age group can have teams but can't be scored.

window.WRO_SHEETS = (function () {
  'use strict';
  var TWO_MINUTES = 120000;

  // The planner's 2026 Senior sheet, copied from the official rules (section 4).
  var senior2026 = window.WRO_SCORING && {
    maxScore: window.WRO_SCORING.maxScore,
    timeMs: TWO_MINUTES,
    categories: window.WRO_SCORING.categories.map(function (c) {
      return { id: c.id, name: c.name, items: c.items, bonus: c.id === 'barriers' };
    }),
    limits: [{ items: ['mosaic_correct', 'mosaic_incorrect'], max: 12, message: 'The frame only holds 12 tiles.' }]
  };

  return {
    '2026': {
      elementary: { name: 'Elementary', theme: 'Robot Rockstars', sheet: null },
      junior:     { name: 'Junior',     theme: 'Heritage Heroes', sheet: null },
      senior:     { name: 'Senior',     theme: 'Mosaic Masters',  sheet: senior2026 || null }
    },
    '2027': {
      elementary: { name: 'Elementary', theme: '', sheet: null },
      junior:     { name: 'Junior',     theme: '', sheet: null },
      senior:     { name: 'Senior',     theme: '', sheet: null }
    }
  };
})();
