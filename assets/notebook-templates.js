/* ============================================================
   THE MAGIC LAB — page templates for the Study Spellbook
   Used by assets/notebook.js: "Template" makes a new page, and the toolbar
   button puts the same layout into the page you are on. A template is
   ordinary note content, so saving, printing and sharing need nothing extra.
     { id, label, hint, icon, title, nodes(narrow) }      a page of notes
     { id, …, board(narrow) }                             a whiteboard page
   ============================================================ */
const text = (t, bold) => (bold ? { type: 'text', text: t, marks: [{ type: 'bold' }] } : { type: 'text', text: t });
const para = t => (t ? { type: 'paragraph', content: [text(t)] } : { type: 'paragraph' });
const head = (t, level = 2) => ({ type: 'heading', attrs: { level }, content: [text(t)] });
const bullets = n => ({ type: 'bulletList', content: Array.from({ length: n }, () => ({ type: 'listItem', content: [para()] })) });
const tasks = list => ({ type: 'taskList', content: list.map(t => ({ type: 'taskItem', attrs: { checked: false }, content: [para(t)] })) });
const table = (heads, rows) => ({
  type: 'table',
  content: [
    { type: 'tableRow', content: heads.map(h => ({ type: 'tableHeader', content: [{ type: 'paragraph', content: [text(h)] }] })) },
    ...Array.from({ length: rows }, () => ({ type: 'tableRow', content: heads.map(() => ({ type: 'tableCell', content: [para()] })) }))
  ]
});

function mindMap(narrow) {
  const w = narrow ? 800 : 1200, h = narrow ? 1100 : 750, cx = w / 2, cy = h / 2;
  const ink = '#1b1d21', cols = ['#1f6fe0', '#1a8f45', '#e8710a', '#8440d6', '#d92d20', '#e0408f'];
  const spots = narrow
    ? [[190, 170], [610, 170], [150, 550], [650, 550], [190, 930], [610, 930]]
    : [[220, 140], [600, 100], [980, 140], [220, 610], [600, 650], [980, 610]];
  const RX = narrow ? 110 : 140, RY = 62, rx = narrow ? 105 : 125, ry = 48, items = [];
  // Each branch runs from the edge of the middle oval to the edge of its own.
  const edge = (x, y, a, b, dx, dy) => { const k = 1 / Math.hypot(dx / a, dy / b); return [Math.round(x + dx * k), Math.round(y + dy * k)]; };
  spots.forEach(([x, y], i) => {
    items.push({ t: 'line', c: cols[i], s: 5, p: [...edge(cx, cy, RX, RY, x - cx, y - cy), ...edge(x, y, rx, ry, cx - x, cy - y)] });
    items.push({ t: 'oval', c: cols[i], s: 4, p: [x - rx, y - ry, x + rx, y + ry] });
    items.push({ t: 'text', c: ink, s: 24, p: [x - 38, y + 8], x: `Idea ${i + 1}` });
  });
  items.push({ t: 'oval', c: ink, s: 5, p: [cx - RX, cy - RY, cx + RX, cy + RY] });
  items.push({ t: 'text', c: ink, s: 32, p: [cx - 38, cy + 11], x: 'Topic' });
  return { v: 1, w, h, bg: 'blank', items };
}

export const TEMPLATES = [
  { id: 'cornell', label: 'Cornell notes', hint: 'Notes on one side, questions on the other', icon: 'columns-2', title: 'Cornell notes',
    nodes: () => [table(['Questions and key words', 'Notes'], 5), head('Summary in my own words'), para()] },
  { id: 'summary', label: 'Topic summary', hint: 'One topic on one page', icon: 'file-text', title: 'Topic summary',
    nodes: () => [head('The main idea'), para(), head('Key facts'), bullets(3), head('Formula or rule'), para(), head('Example'), para(), head('What I must not mix up'), para()] },
  { id: 'vocab', label: 'Word list', hint: 'New words and what they mean', icon: 'book-a', title: 'Word list',
    nodes: () => [table(['Word', 'What it means', 'Example'], 6), para()] },
  { id: 'mindmap', label: 'Mind map', hint: 'Use the Text tool to fill in each idea', icon: 'network', title: 'Mind map', board: mindMap },
  { id: 'mistakes', label: 'Learn from a test', hint: 'What went wrong and how to fix it', icon: 'file-check-2', title: 'Learn from a test',
    nodes: () => [table(['Question', 'What I did wrong', 'The correct way'], 4), head('What I will practise next'), tasks(['', ''])] },
  { id: 'revise', label: 'Exam revision list', hint: 'Tick off each topic as you go', icon: 'list-checks', title: 'Exam revision list',
    nodes: () => [table(['Topic', 'How well do I know it?', 'What I still need to do'], 6), head('Before the exam'), tasks(['Read my topic summaries', 'Do a past paper with a timer', 'Go over my mistakes', 'Pack my stationery and calculator'])] }
];
