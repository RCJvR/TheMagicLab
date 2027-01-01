#!/usr/bin/env node
/* Grade 8 Technology: the lessons that come from source folders (the Mini-PAT projects). The older Grade 8 pages in tech-tower/gr8 are written by hand.
 *
 *   node scripts/tech-gr8/build.js [slug]
 *
 * Lesson folders live in scripts/tech-gr8/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Shared by the lessons: gr7-kit.js, tech7-kit.js and tech89-kit.js in /assets/explore.
 * Output: tech-tower/gr8/<dir>/<slug>.html and .af.html. Then run scripts/build-lesson-index.js and scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '8';
process.env.LESSON_TOOL = 'tech-tower';
require('../science-gr5/build.js');
