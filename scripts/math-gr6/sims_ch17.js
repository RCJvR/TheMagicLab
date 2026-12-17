// Grade 6 Math Magician, Chapter 17 (financial mathematics): data makers for the shared sim engine in sims_ch15.js. Money is kept in cents.

/* Rand text from cents: 1250 → R12,50 and 120000 → R1 200 */
exports.R = c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; };
/* A choice row: opts = texts, values 1, 2, … */
exports.sel = (i, t, opts) => '<label class="g4-row" style="font-size:18px;margin:5px 0;gap:8px"><span style="flex:1 1 auto;max-width:250px">' + t + '</span><select class="g4-input" data-i="' + i + '" style="width:auto;min-width:92px;padding:8px 4px"><option value="">?</option>' + opts.map((o, k) => '<option value="' + (k + 1) + '">' + o + '</option>').join('') + '</select></label>';
/* Till slip / price list: rows = [[left, right]], the last `bold` rows are bold */
exports.slip = (rows, bold, w) => '<table style="border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor">' + rows.map((r, i) => '<tr style="' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '">' + r.map((c, j) => '<td style="padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '">' + c + '</td>').join('') + '</tr>').join('') + '</table>';

/* 1701 Till slip: two lines, the total and the change */
exports.g1701 = rnd => { const P = () => rnd(6, 45) * 100 + [0, 25, 50, 75, 95, 99][rnd(0, 5)]; let a, b, m, n, t; do { a = rnd(0, 5); b = rnd(0, 5); m = rnd(2, 6); n = rnd(2, 5); } while (a === b); const p = P(), r = P(); t = m * p + n * r; const pay = (Math.floor(t / 10000) + 1) * 10000; return { k: a + '-' + b, a, b, m, n, p, r, t, pay, w: [m * p, n * r, t, pay - t] }; };
/* 1702 Stall: income, profit or loss, how much */
exports.g1702 = rnd => { const i = rnd(0, 3), n = [10, 12, 20, 24, 25, 30, 40, 50][rnd(0, 7)], c = rnd(8, 40) * 25, up = !!rnd(0, 2), s = up ? c + rnd(1, 10) * 25 : c - rnd(1, 5) * 25; return { k: n + '' + i, i, n, cost: n * c, s, w: [n * s, up ? 100 : 200, n * Math.abs(s - c)] }; };
/* 1703 Budget in percentages */
exports.g1703 = rnd => { const a = [20, 25, 30, 35, 40][rnd(0, 4)]; let b; do b = [10, 15, 20, 25, 30, 35][rnd(0, 5)]; while (a === b); const M = rnd(2, 20) * 200, c = 100 - a - b; return { k: a + '-' + b, a, b, c, M, w: [a * M, b * M, c * 100, c * M] }; };
/* 1704 Two shops: % off or rand off */
exports.g1704 = rnd => { let A, p, B, o, x, y; do { A = rnd(4, 30) * 20; p = [10, 20, 25, 30, 40, 50][rnd(0, 5)]; B = A + rnd(-3, 4) * 10; o = rnd(1, 8) * 10; x = A * (100 - p); y = (B - o) * 100; } while (x === y || y < 2000 || Math.abs(x - y) > 5000); return { k: A + '-' + p, A, p, B, o, w: [A * p, x, y, x < y ? 100 : 200] }; };
