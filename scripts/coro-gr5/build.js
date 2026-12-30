#!/usr/bin/env node
/* Grade 5 Coding & Robotics (Coding Cauldron, CAPS Intermediate Phase) lesson builder: same kit and template as the Grade 5 science lessons. Content follows the final CAPS of October 2025 (strands C, R and D).
 *
 *   node scripts/coro-gr5/build.js [slug]
 *
 * Lesson folders live in scripts/coro-gr5/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Shared by the lessons: /assets/explore/gr7-kit.js (G7.sort, G7.cases), tech7-kit.js (TK, pictures), coro-kit.js (CK: the coding stage,
 * blocks as pictures, text editor, line tool, wires). The words of the blocks come from /coding-cauldron/blocks.js.
 * Each mission in sims.js has a `sol`, which `node scripts/check-cauldron.js` runs to prove that the goal can be reached.
 * Output: coding-cauldron/gr5/<dir>/<slug>.html and .af.html. Then run scripts/build-lesson-index.js and scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '5';
process.env.LESSON_TOOL = 'coding-cauldron';
require('../science-gr5/build.js');
