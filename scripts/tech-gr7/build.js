#!/usr/bin/env node
/* Grade 7 Technology (Tech Tower, CAPS Senior Phase) lesson builder: same kit and template as the Grade 5–7 science lessons.
 *
 *   node scripts/tech-gr7/build.js [slug]
 *
 * Lesson folders live in scripts/tech-gr7/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Shared by the lessons: /assets/explore/gr7-kit.js (G7.sort, G7.cases) and /assets/explore/tech7-kit.js (pictures, TK.order).
 * Output: tech-tower/gr7/<dir>/<slug>.html and .af.html. Then run scripts/build-lesson-index.js and scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '7';
process.env.LESSON_TOOL = 'tech-tower';
require('../science-gr5/build.js');
