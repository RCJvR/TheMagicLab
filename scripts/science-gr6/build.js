#!/usr/bin/env node
/* Grade 6 Science Sage (CAPS NS&Tech) lesson builder: same kit and template as Grade 5.
 *
 *   node scripts/science-gr6/build.js [slug]
 *
 * Lesson folders live in scripts/science-gr6/lessons/<slug>/ (file list: see scripts/science-gr5/build.js).
 * Output: science-sage/gr6/<dir>/<slug>.html and .af.html. Then run scripts/seo-build.py.
 */
process.env.SCIENCE_GRADE = '6';
require('../science-gr5/build.js');
