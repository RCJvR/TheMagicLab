#!/usr/bin/env node
/* Grade 9 Technology: the lessons that come from source folders (the Mini-PAT projects, perspective drawing and product evaluation). The older Grade 9 pages in tech-tower/gr9 are written by hand.
 *
 *   node scripts/tech-gr9/build.js [slug]
 *
 * Lesson folders live in scripts/tech-gr9/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Shared by the lessons: gr7-kit.js, tech7-kit.js and tech89-kit.js in /assets/explore.
 * Output: tech-tower/gr9/<dir>/<slug>.html and .af.html. Then run scripts/build-lesson-index.js and scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '9';
process.env.LESSON_TOOL = 'tech-tower';
require('../science-gr5/build.js');
