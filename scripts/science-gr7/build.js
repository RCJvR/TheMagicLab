#!/usr/bin/env node
/* Grade 7 Science Sage (CAPS Natural Sciences) lesson builder: same kit and template as Grade 5.
 *
 *   node scripts/science-gr7/build.js [slug]
 *
 * Lesson folders live in scripts/science-gr7/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Card-sorting and question sims share /assets/explore/gr7-kit.js (G7.sort, G7.cases).
 * Output: science-sage/gr7/<dir>/<slug>.html and .af.html. Then run scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '7';
require('../science-gr5/build.js');
