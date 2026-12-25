/* The Magic Lab — writing lines for the printed maths workbooks, Grades 4 to 12.
   One line per mark, 8 mm apart, straight under the part they belong to. The screen shows none: nobody can write there.
   A chapter or a long question may run on to the next page; a part keeps its lines, and a heading keeps its question.
   Borders, not backgrounds, because browsers leave backgrounds out when they print. */
(function () {
'use strict';
const s = document.createElement('style');
s.textContent = '.wb-lines{display:none}@media print{.wb-lines{display:block;margin:0 0 3mm 32px;break-inside:avoid}.wb-lines i{display:block;height:8mm;border-bottom:1px solid #999}.wb-part{break-inside:avoid;break-after:avoid}.wb-chapter-block,.wb-question{break-inside:auto!important}:is(.wb-header,.wb-intro,.wb-chapter-title,.wb-topic-header,.wb-topic-label,.wb-question-num,.wb-question-text){break-after:avoid}}';
document.head.append(s);
window.wbLines = marks => marks > 0 ? `<div class="wb-lines" aria-hidden="true">${'<i></i>'.repeat(Math.min(marks, 8))}</div>` : '';
})();
