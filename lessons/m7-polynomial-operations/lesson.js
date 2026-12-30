/* [Qoder-dot10] m7-polynomial-operations - Cộng, trừ và nhân đa thức một biến
 * (Toán 7 tập hai, Chương VII Bài 26–27, Kết nối tri thức; NOT Bài 28 phép chia, NOT Bài 29–30).
 * Original text and figures. OCR t7b 032–039 (trang in 31–38) only for scope, order and terms; see
 * docs/spec-lop7/m7-polynomial-operations.md. Continues m7-polynomial (Bài 24–25) and does not repeat it:
 * thu gọn, sắp xếp, bậc, hệ số cao nhất, hệ số tự do, giá trị, nghiệm are assumed known.
 * Grid figures come from the widget model (M.grid / M.spanOf), so every cell is drawn at its real size:
 * side x = 2.6 unit squares, so a 3x cell really is 3 × 2.6 squares and a 6 cell really is 6.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-polynomial-operations/poly-ops'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';
  var R = M.RATIO;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* a formula: identical in both languages, so it stays on ONE line */
  function F(x, y, s, size, fill, anchor) { return T(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function L(x, y, vi, en, size, fill, anchor) { return T(x, y, vi, en, { size: size || 20, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + +(x).toFixed(1) + '" y="' + +(y).toFixed(1) + '" width="' + +w.toFixed(1) + '" height="' + +h.toFixed(1) +
      '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="' + (dash ? 2.5 : 3) + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  /* a label turned 90° (reads bottom to top), for the left side of a square */
  function side(x, y, s, size, fill) {
    return '<text transform="translate(' + x + ',' + y + ') rotate(-90)" x="0" y="0" text-anchor="middle" font-size="' + (size || 20) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }

  /* ---------- column layout (đặt tính): terms of the same degree in one column, highest power on the left ----------
   * rows: [{ P: coeffs, label, fill }], a rule is drawn above the LAST row. Columns are centred at colX(i). */
  function colTable(rows, nCols, y0, o) {
    o = o || {};
    var x0 = o.x0 || 140, colW = o.colW || Math.min(80, Math.floor((384 - x0) / nCols)), rowH = o.rowH || 42;
    function colX(i) { return x0 + i * colW + colW / 2; }
    var s = box(14, y0 - 32, 372, rowH * (rows.length + 1) + 14, '#cbd5e1', '#ffffff');
    for (var i = 0; i < nCols; i++) {
      var e = nCols - 1 - i;
      s += F(colX(i), y0, e === 0 ? '1' : M.power(e), 22, MUTED);
    }
    rows.forEach(function (r, ri) {
      var y = y0 + (ri + 1) * rowH;
      if (ri === rows.length - 1) s += '<line x1="22" y1="' + (y - 28) + '" x2="378" y2="' + (y - 28) + '" stroke="' + INK + '" stroke-width="3"/>';
      s += F(26, y, r.label, 22, r.fill || MUTED, 'start');
      for (var k = 0; k < nCols; k++) {
        var ex = nCols - 1 - k, c = r.P[ex];
        if (c) s += F(colX(k), y, M.termText(c, ex, 'vi'), 24, r.fill || INK);
      }
    });
    return { s: s, colX: colX, colW: colW, bottom: y0 + rows.length * rowH + 14 };
  }

  /* ---------- hook: the age trick, (x+1)² − (x−1)² = 4x, drawn to scale at x = RATIO ---------- */
  var picHook = (function () {
    var u = 44, X = R * u, x0 = 58, y0 = 56, big = X + u, small = X - u, strip = 2 * u;
    var s = box(x0, y0, big, big, PURPLE, '#faf5ff');
    s += box(x0, y0, small, small, MUTED, '#e2e8f0');
    s += box(x0 + small, y0, strip, big, BLUE, '#dbeafe');
    s += box(x0, y0 + small, small, strip, GREEN, '#dcfce7');
    s += F(x0 + small / 2, y0 + small / 2 + 7, '(x−1)²', 18, MUTED);
    s += F(x0 + small + strip / 2, y0 + big / 2 + 7, '2(x+1)', 18, BLUE);
    s += F(x0 + small / 2, y0 + small + strip / 2 + 7, '2(x−1)', 18, GREEN);
    s += F(x0 + big / 2, y0 - 12, 'x + 1', 20, PURPLE) + side(x0 - 12, y0 + big / 2, 'x + 1', 20, PURPLE);
    s += F(310, 74, 'x = 12', 22, PURPLE) + F(310, 112, '13² − 11²', 22, INK) + F(310, 150, '= 169 − 121', 20, INK) + F(310, 190, '= 48', 26, GREEN);
    s += F(200, 256, '2(x + 1) + 2(x − 1) = 4x', 22, RED);
    return card(s + L(200, 292, 'hai dải màu là phần hơn nhau', 'the two coloured strips are the difference', 18, MUTED), 326);
  })();

  /* ---------- chain A: adding, columns lined up by degree, the missing term, commutativity ---------- */
  var picAddCol = (function () {
    var t = colTable([{ P: [5, 2], label: 'A', fill: INK }, { P: [-3, 1], label: '+ B', fill: MUTED }, { P: [2, 3], label: 'A + B', fill: GREEN }], 2, 84, { x0: 160, colW: 90 });
    var s = F(200, 40, '(2x + 5) + (x − 3)', 26) + t.s;
    return card(s + F(200, t.bottom + 34, '2x + x = 3x, không thành 3x²', 22, RED) +
      L(200, t.bottom + 70, 'cộng hệ số, giữ nguyên số mũ', 'add coefficients, keep the exponent', 20, MUTED), t.bottom + 104);
  })();
  var picGap = (function () {
    var t = colTable([{ P: [1, 3, 0, -2], label: 'E', fill: INK }, { P: [-4, 2, -1], label: '+ S', fill: MUTED }, { P: [-3, 5, -1, -2], label: 'E + S', fill: GREEN }], 4, 84, { x0: 120, colW: 64 });
    var s = F(200, 40, '(−2x³ + 3x + 1) + (−x² + 2x − 4)', 22);
    s += t.s + box(t.colX(1) - 30, 96, 60, 52, RED, 'none', true);
    return card(s + L(200, t.bottom + 34, 'E khuyết x²: để trống ô đó', 'E has no x²: leave that cell empty', 20, RED), t.bottom + 70);
  })();
  var picComm = (function () {
    var s = box(12, 40, 184, 50, GREEN, '#f0fdf4') + box(204, 40, 184, 50, GREEN, '#f0fdf4') +
      F(104, 73, 'A + B = 3x + 2', 20, GREEN) + F(296, 73, 'B + A = 3x + 2', 20, GREEN) +
      F(200, 134, 'A + B = B + A', 30, BLUE) +
      L(200, 174, 'đổi chỗ vẫn ra cùng tổng, như cộng số', 'order does not matter, just like numbers', 20, MUTED) +
      F(200, 232, '(A + B) + E = A + (B + E)', 24, PURPLE) +
      L(200, 270, 'gộp nhóm nào cũng được', 'group them either way', 20, MUTED);
    return card(s, 304);
  })();

  /* ---------- chain B: subtracting = adding the opposite; the classic forgotten sign ---------- */
  var picSubFlip = (function () {
    var s = F(200, 42, '(3x + 4) − (x − 2)', 28);
    s += F(196, 94, '= 3x + 4', 28, INK, 'end') + F(204, 94, '− x + 2', 28, RED, 'start');
    s += F(200, 142, '−(x − 2) = −x + 2', 24, RED) + L(200, 176, 'cả hai hạng tử đổi dấu', 'both terms change sign', 20, RED);
    s += F(200, 232, '= (3x − x) + (4 + 2)', 26, BLUE);
    return card(s + F(200, 280, '= 2x + 6', 34, GREEN), 306);
  })();
  var picSubBad = (function () {
    var s = box(40, 22, 150, 46, RED, '#fef2f2') + box(210, 22, 150, 46, GREEN, '#f0fdf4') +
      F(115, 54, '2x + 2', 30, RED) + F(285, 54, '2x + 6', 30, GREEN);
    s += F(200, 106, '(3x + 4) − (x − 2)', 22, MUTED);
    s += F(115, 150, '3x + 4 − x − 2', 21, RED) + F(285, 150, '3x + 4 − x + 2', 21, GREEN);
    s += L(115, 186, 'quên đổi dấu −2', 'forgot to flip −2', 20, RED) + L(285, 186, 'đổi dấu cả hai', 'both signs flipped', 20, GREEN);
    s += F(200, 244, 'x = 1:  C = 7,  D = −1,  C − D = 8', 22, BLUE);
    return card(s + F(115, 288, '2 + 2 = 4 ≠ 8', 22, RED) + F(285, 288, '2 + 6 = 8', 22, GREEN) + tick(346, 270, 0.6), 314);
  })();
  var picOpp = (function () {
    var s = F(200, 44, 'D + (C − D) = C ?', 28, PURPLE);
    s += F(200, 104, '(x − 2) + (2x + 6)', 26) + F(200, 148, '= 3x + 4 = C', 28, GREEN);
    s += arrow(200, 166, 200, 192, MUTED, 4);
    return card(s + L(200, 224, 'cộng lại ra C ⇒ phép trừ đúng', 'adding back gives C, so the subtraction is right', 20, INK), 256);
  })();

  /* ---------- chain C: monomial × polynomial, and the two exponent rules ---------- */
  var picDist = (function () {
    var s = F(70, 52, '3x', 32, ORANGE);
    s += box(150, 20, 230, 44, BLUE, '#eff6ff') + F(265, 50, '2x² − 5x + 4', 26, INK);
    s += arrow(200, 70, 120, 108, BLUE, 3) + arrow(265, 70, 265, 108, BLUE, 3) + arrow(330, 70, 350, 108, BLUE, 3);
    s += F(120, 134, '6x³', 28, GREEN) + F(265, 134, '−15x²', 28, GREEN) + F(350, 134, '12x', 28, GREEN);
    s += F(120, 166, '3x · 2x²', 18, MUTED) + F(250, 166, '3x · (−5x)', 18, MUTED) + F(352, 166, '3x · 4', 18, MUTED);
    return card(s + F(200, 214, '= 6x³ − 15x² + 12x', 30, GREEN) +
      L(200, 256, 'nhân từng hạng tử, không bỏ sót', 'multiply every term, skip none', 20, MUTED), 290);
  })();
  var picExpAdd = (function () {
    var s = box(14, 20, 182, 112, GREEN, '#f0fdf4') + box(204, 20, 182, 112, BLUE, '#eff6ff');
    s += F(105, 56, 'CỘNG', 24, GREEN) + F(295, 56, 'NHÂN', 24, BLUE);
    s += F(105, 100, '4x² + 3x² = 7x²', 18, INK) + F(295, 100, '4x² · 3x = 12x³', 18, INK);
    s += L(105, 166, 'số mũ giữ nguyên', 'the exponent stays', 20, GREEN) + L(295, 166, 'số mũ cộng lại', 'the exponents add', 20, BLUE);
    s += F(105, 224, 'x + x² ≠ 2x²', 24, RED) + F(295, 224, 'x · x² = x³', 24, GREEN);
    return card(s + L(200, 266, 'hai hạng tử khác bậc không gộp được', 'different powers cannot be combined', 20, MUTED), 300);
  })();
  var picDistCheck = (function () {
    var s = F(200, 44, 'x = 2', 30, PURPLE);
    s += F(200, 100, '3 · 2 · (2 · 4 − 5 · 2 + 4)', 24) + F(200, 140, '= 6 · 2 = 12', 26, BLUE);
    s += F(200, 196, '6 · 8 − 15 · 4 + 12 · 2', 24) + F(200, 236, '= 48 − 60 + 24 = 12', 26, GREEN);
    return card(s + tick(352, 214, 0.7) + L(200, 278, 'hai cách cùng ra 12 ⇒ nhân đúng', 'both ways give 12, so the product is right', 20, GREEN), 310);
  })();

  /* ---------- chain D: polynomial × polynomial as a to-scale grid ---------- */
  var GX = 106, GY = 92, GU = 34;   // grid origin and pixels per unit square (side x = RATIO squares)
  function gridFig(P, Q, x0, y0, u, opts) {
    opts = opts || {};
    var g = M.grid(P, Q, 'vi'), s = '', rows = g.rows.length, cols = g.cols.length;
    for (var ri = 0; ri < rows; ri++) {
      for (var ci = 0; ci < cols; ci++) {
        var r = cellRect(P, Q, ri, ci, x0, y0, u), cell = g.cells[ri][ci];
        var fill = cell.neg ? '#fee2e2' : (opts.soft || '#dbeafe'), edge = cell.neg ? RED : BLUE;
        s += '<rect class="cell" data-label="' + cell.label + '" x="' + +r.x.toFixed(1) + '" y="' + +r.y.toFixed(1) + '" width="' + +r.w.toFixed(1) + '" height="' + +r.h.toFixed(1) +
          '" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"/>';
        s += F(r.x + r.w / 2, r.y + r.h / 2 + 9, cell.label, opts.font || 24, cell.neg ? RED : INK);
      }
      var rl = cellRect(P, Q, ri, 0, x0, y0, u);
      s += F(x0 - 14, rl.y + rl.h / 2 + 9, g.cells[ri][0].text, 24, PURPLE, 'end');
    }
    for (var c2 = 0; c2 < cols; c2++) {
      var cl = cellRect(P, Q, 0, c2, x0, y0, u);
      s += F(cl.x + cl.w / 2, y0 - 14, g.cells[0][c2].textB, 24, PURPLE);
    }
    var lastRow = cellRect(P, Q, rows - 1, 0, x0, y0, u);
    var lastCol = cellRect(P, Q, 0, cols - 1, x0, y0, u);
    return { s: s, bottom: lastRow.y + lastRow.h, right: lastCol.x + lastCol.w, grid: g };
  }
  /* rectangle of one grid cell, same geometry as gridFig, so marks land exactly on a cell */
  function cellRect(P, Q, ri, ci, x0, y0, u) {
    var g = M.grid(P, Q, 'vi'), x = x0, y = y0, i;
    for (i = 0; i < ri; i++) y += M.spanOf(g.rows[i]) * u;
    for (i = 0; i < ci; i++) x += M.spanOf(g.cols[i]) * u;
    return { x: x, y: y, w: M.spanOf(g.cols[ci]) * u, h: M.spanOf(g.rows[ri]) * u };
  }
  var picAreaPU = (function () {
    var g = gridFig([2, 1], [3, 1], GX, GY, GU, { soft: '#dcfce7', font: 24 });
    var s = F(200, 34, '(x + 2)(x + 3)', 26, PURPLE);
    s += g.s + F(200, g.bottom + 40, 'x² + 3x + 2x + 6', 26, INK) + F(200, g.bottom + 78, '= x² + 5x + 6', 28, GREEN);
    return card(s, g.bottom + 100);
  })();
  var picAreaMN = (function () {
    var g = gridFig([1, 1], [-4, 1], GX, GY, GU, { soft: '#dbeafe', font: 24 });
    var s = F(200, 34, '(x + 1)(x − 4)', 26, PURPLE);
    s += g.s + F(200, g.bottom + 40, 'x² − 4x + x − 4', 26, INK) + F(200, g.bottom + 78, '= x² − 3x − 4', 28, GREEN);
    return card(s + L(200, g.bottom + 112, 'ô đỏ mang dấu trừ', 'a red cell carries a minus sign', 20, RED), g.bottom + 140);
  })();
  var picGridOnly = (function () {
    var g = gridFig([2, 1], [-3, 1], GX, GY, GU, { soft: '#dbeafe', font: 24 });
    return card(F(200, 34, '(x + 2)(x − 3)', 26, PURPLE) + g.s + L(200, g.bottom + 40, 'gom bốn ô thành một đa thức', 'collect the four cells into one polynomial', 20, MUTED), g.bottom + 72);
  })();
  var picNoCross = (function () {
    var g = gridFig([1, 1], [-4, 1], GX, GY, GU, { soft: '#dbeafe', font: 24 });
    var s = F(200, 34, '(x + 1)(x − 4)', 26, PURPLE) + g.s;
    var cA = cellRect([1, 1], [-4, 1], 0, 1, GX, GY, GU), cB = cellRect([1, 1], [-4, 1], 1, 0, GX, GY, GU);
    s += box(cA.x, cA.y, cA.w, cA.h, RED, 'rgba(220,38,38,0.10)', true) + box(cB.x, cB.y, cB.w, cB.h, RED, 'rgba(220,38,38,0.10)', true);
    s += F(165, g.bottom + 44, 'x² − 4', 30, RED) + cross(228, g.bottom + 22, 0.55) +
      F(165, g.bottom + 94, 'x² − 3x − 4', 28, GREEN) + tick(276, g.bottom + 76, 0.7);
    return card(s + L(200, g.bottom + 134, 'bỏ hai ô −4x và x là thiếu', 'dropping the −4x and x cells loses terms', 20, RED), g.bottom + 164);
  })();

  /* ---------- chain E: checking by putting the same number into both sides ---------- */
  var picSides = (function () {
    var s = F(200, 40, 'x = 5', 30, PURPLE);
    s += box(14, 60, 182, 144, BLUE, '#eff6ff') + box(204, 60, 182, 144, GREEN, '#f0fdf4');
    s += L(105, 88, 'vế trái', 'left side', 20, BLUE) + L(295, 88, 'vế phải', 'right side', 20, GREEN);
    s += F(105, 146, '(5 + 1)(5 − 4)', 19, INK) + F(105, 184, '= 6 · 1 = 6', 20, BLUE);
    s += F(295, 146, '5² − 3·5 − 4', 19, INK) + F(295, 184, '= 25 − 19 = 6', 19, GREEN);
    s += F(186, 244, '6 = 6', 32, GREEN) + tick(244, 222, 0.8);
    return card(s + L(200, 284, 'cùng một số thay vào cả hai vế', 'the same number goes into both sides', 20, MUTED), 316);
  })();
  var picMany = (function () {
    var rows = M.tableOfProduct([1, 1], [-4, 1], [-1, 0, 1, 5], 'vi');
    var s = F(200, 34, '(x + 1)(x − 4) = x² − 3x − 4 ?', 22), x0 = 40, y = 62, rowH = 44;
    rows.forEach(function (r, i) {
      var col = r.match ? GREEN : RED;
      s += box(x0, y + i * rowH, 320, rowH - 6, col, r.match ? '#f0fdf4' : '#fef2f2');
      s += F(x0 + 16, y + i * rowH + 27, 'x = ' + M.num(r.x), 22, INK, 'start') +
        F(x0 + 170, y + i * rowH + 27, M.num(r.lhs), 22, col) +
        F(x0 + 225, y + i * rowH + 27, r.match ? '=' : '≠', 26, col) +
        F(x0 + 280, y + i * rowH + 27, M.num(r.rhs), 22, col);
    });
    return card(s + L(200, y + rows.length * rowH + 26, 'cả bốn giá trị đều khớp', 'all four values agree', 20, GREEN), y + rows.length * rowH + 56);
  })();

  /* ---------- column figure for the subtraction question: P, then −Q (every sign of Q flipped), then P − Q ---------- */
  var picSubCols = (function () {
    var P = [-2, 3, 1], Q = [4, 5, -1];
    var t = colTable([{ P: P, label: 'P', fill: INK }, { P: M.neg(Q), label: '+ (−Q)', fill: RED }, { P: M.sub(P, Q), label: 'P − Q', fill: GREEN }], 3, 84, { x0: 150, colW: 76 });
    var s = F(200, 40, '(x² + 3x − 2) − (−x² + 5x + 4)', 22) + t.s;
    return card(s + L(200, t.bottom + 34, 'dòng đỏ là Q đã đổi dấu cả ba hạng tử', 'the red row is Q with all three signs flipped', 20, RED), t.bottom + 70);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, l1, l2, note) {
      return box(x, y, 184, 186, stroke, '#fff') + L(x + 92, y + 32, title[0], title[1], 19, stroke) +
        F(x + 92, y + 92, l1, 19, INK) + F(x + 92, y + 126, l2, 19, stroke) + L(x + 92, y + 162, note[0], note[1], 18, MUTED);
    }
    var s = '<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="600" rx="16" fill="#f8fafc"/>';
    s += box(12, 12, 376, 86, PURPLE, '#faf5ff') + L(200, 42, 'Bài toán đoán tuổi', 'The age trick', 20, PURPLE) + F(200, 84, '(x + 1)² − (x − 1)² = 4x', 20, INK);
    s += '<path d="M200,98 L200,116 M170,170 L104,204 M230,170 L296,204 M180,184 L104,396 M220,184 L296,396" stroke="#a78bfa" stroke-width="3" fill="none"/>';
    s += '<circle cx="200" cy="148" r="34" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + F(200, 156, 'A, B', 20, '#4c1d95');
    s += cell(10, 204, GREEN, ['Cộng / trừ', 'Add / subtract'], 'A + B = 3x + 2', 'C − D = 2x + 6', ['đổi dấu cả ngoặc', 'flip every sign']);
    s += cell(206, 204, BLUE, ['Nhân', 'Multiply'], '(x + 1)(x − 4)', '= x² − 3x − 4', ['mỗi ô một tích', 'one per cell']);
    s += cell(10, 404, ORANGE, ['Bậc của tổng', 'Degree of a sum'], 'P + Q = 8x + 2', 'x² − x² = 0', ['thu gọn trước', 'collect first']);
    s += cell(206, 404, RED, ['Thay số thử', 'Test a number'], 'x = 5', '6 = 6', ['hai vế phải khớp', 'both sides agree']);
    return s + '</svg>';
  })();

  /* ---------- apply: books (self-written prices) and a garden path ---------- */
  var BOOKS = [{ vi: 'Sách khoa học', en: 'Science', price: 18000, k: 0 }, { vi: 'Sách tham khảo', en: 'Reference', price: 12000, k: 5 }, { vi: 'Truyện tranh', en: 'Comics', price: 15000, k: 3 }];
  var figBooks = (function () {
    var s = box(14, 16, 372, 228, MUTED, '#ffffff');
    s += L(30, 48, 'Loại sách', 'Book type', 20, MUTED, 'start') + L(232, 48, 'Giá (đồng)', 'Price (dong)', 18, MUTED) + L(338, 48, 'Số cuốn', 'How many', 18, MUTED);
    BOOKS.forEach(function (b, i) {
      var y = 102 + i * 56;
      s += '<line x1="22" y1="' + (y - 28) + '" x2="378" y2="' + (y - 28) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += L(30, y, b.vi, b.en, 20, INK, 'start') + F(232, y, M.num(b.price).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 20, INK) + F(338, y, b.k ? 'x + ' + b.k : 'x', 22, BLUE);
    });
    return card(s + F(200, 282, '18 000x + 12 000(x + 5)', 22, PURPLE) + F(200, 318, '+ 15 000(x + 3)', 22, PURPLE), 342);
  })();
  var picDrop = (function () {
    var t = colTable([{ P: [-2, 3, 1], label: 'P', fill: INK }, { P: [4, 5, -1], label: '+ Q', fill: MUTED }, { P: [2, 8], label: 'P + Q', fill: GREEN }], 3, 84, { x0: 150, colW: 76 });
    var s = F(200, 40, '(x² + 3x − 2) + (−x² + 5x + 4)', 22) + t.s;
    return card(s + L(200, t.bottom + 34, 'x² − x² = 0: tổng chỉ còn bậc 1', 'x² − x² = 0: the sum has degree 1', 20, ORANGE), t.bottom + 70);
  })();
  var figPath = (function () {
    var u = 28, X = R * u, x0 = 70, y0 = 52, big = X + 2 * u;
    var s = box(x0, y0, big, big, MUTED, '#e2e8f0') + box(x0 + u, y0 + u, X, X, GREEN, '#dcfce7');
    s += F(x0 + big / 2, y0 - 12, 'x + 2', 20, INK) + side(x0 - 12, y0 + big / 2, 'x + 2', 20, INK);
    s += F(x0 + u + X / 2, y0 + u + X / 2 + 8, 'x', 24, GREEN);
    s += L(300, 76, 'lối đi =', 'path =', 20, MUTED) + F(300, 134, '(x + 2)(x + 2)', 22, BLUE) + F(300, 172, '− x²', 22, RED);
    return card(s + L(200, 214, 'ô xám: lối đi rộng 1 m quanh vườn cạnh x', 'grey: a 1 m path around a garden of side x', 18, MUTED), 246);
  })();


  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 7 unit 6, area model for the distributive
   * property, CC BY 4.0; words and pictures our own) ---------- */
  /* a 2 × 2 table: rows/cols = [{ t: label, s: size px }], cells[r][c] = { t, neg, ask } (ask = dashed "?" cell) */
  function tbl(x0, y0, rows, cols, cells) {
    var s = '', y = y0;
    rows.forEach(function (r, ri) {
      var x = x0;
      cols.forEach(function (c, ci) {
        var cell = cells[ri][ci], fill = cell.ask ? '#fef9c3' : (cell.neg ? '#fee2e2' : (cell.fill || '#dbeafe')), edge = cell.ask ? ORANGE : (cell.neg ? RED : (cell.edge || BLUE));
        s += '<rect x="' + x + '" y="' + y + '" width="' + c.s + '" height="' + r.s + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"' + (cell.ask ? ' stroke-dasharray="7 5"' : '') + '/>';
        s += F(x + c.s / 2, y + r.s / 2 + 8, cell.t, 22, cell.ask ? ORANGE : (cell.neg ? RED : INK));
        if (ri === 0) s += F(x + c.s / 2, y0 - 12, c.t, 22, PURPLE);
        x += c.s;
      });
      s += F(x0 - 14, y + r.s / 2 + 8, r.t, 22, PURPLE, 'end');
      y += r.s;
    });
    return s;
  }
  var pX = GU * R;   // side x at the grid scale (2.6 squares)
  /* why check: (x + 4)(x + 1), to scale */
  var picGrid41 = card(tbl(96, 56, [{ t: 'x', s: pX }, { t: '+1', s: GU }], [{ t: 'x', s: pX }, { t: '+4', s: 4 * GU }],
    [[{ t: 'x²' }, { t: '4x' }], [{ t: 'x' }, { t: '4' }]]) + F(200, 56 + pX + GU + 40, '(x + 4)(x + 1) = ?', 22, PURPLE), 56 + pX + GU + 62);
  /* practice what-if: (x − 2)(x − 3), a product table (not to scale: negative sides), last cell hidden */
  var picSignTbl = card(tbl(110, 56, [{ t: 'x', s: 56 }, { t: '−2', s: 56 }], [{ t: 'x', s: 90 }, { t: '−3', s: 90 }],
    [[{ t: 'x²' }, { t: '−3x', neg: true }], [{ t: '−2x', neg: true }, { t: '?', ask: true }]]) + F(200, 208, '(x − 2)(x − 3) = ?', 22, PURPLE), 230);
  /* apply: vegetable bed (x + 1) by (x + 5), to scale, cells hidden */
  var picBed = card(tbl(72, 56, [{ t: 'x', s: pX }, { t: '1', s: GU }], [{ t: 'x', s: pX }, { t: '5', s: 5 * GU }],
    [[{ t: '?', fill: '#dcfce7', edge: GREEN }, { t: '?', fill: '#dcfce7', edge: GREEN }], [{ t: '?', fill: '#dcfce7', edge: GREEN }, { t: '?', fill: '#dcfce7', edge: GREEN }]]) +
    L(200, 56 + pX + GU + 38, 'Diện tích = (x + 1)(x + 5)', 'Area = (x + 1)(x + 5)', 20, INK) + L(392, 30, 'Minh hoạ', 'Diagram', 18, MUTED, 'end'), 56 + pX + GU + 74);
  /* apply: the same garden with a 2 m path (x + 4 square), same scale as figPath */
  var figPath2 = (function () {
    var u = 28, X = R * u, x0 = 40, y0 = 52, big = X + 4 * u;
    var s = box(x0, y0, big, big, MUTED, '#e2e8f0') + box(x0 + 2 * u, y0 + 2 * u, X, X, GREEN, '#dcfce7');
    s += F(x0 + big / 2, y0 - 12, 'x + 4', 20, INK) + side(x0 - 12, y0 + big / 2, 'x + 4', 20, INK);
    s += F(x0 + 2 * u + X / 2, y0 + 2 * u + X / 2 + 8, 'x', 24, GREEN) + L(x0 + big / 2, y0 + u + 7, '2 m', '2 m', 18, INK);
    s += L(300, 96, 'lối đi =', 'path =', 20, MUTED) + F(300, 146, '(x + 4)(x + 4)', 20, BLUE) + F(300, 184, '− x² = ?', 20, RED);
    return card(s, y0 + big + 24);
  })();

  KL.registerLesson({
    id: 'm7-polynomial-operations',
    version: 7,
    minutes: 35,
    summary: q('Trừ một đa thức là đổi dấu MỌI hạng tử của nó, không chỉ hạng tử đầu. Con dùng cột thẳng bậc, lưới ô nhân và phép thay số để tự kiểm tra.',
      'Subtracting a polynomial flips ALL of its terms, not just the first. Line terms up by degree, use a product grid, then check by putting a number in for x.'),

    terms: [
      { vi: 'tổng của hai đa thức', en: 'sum of two polynomials', note: q('kết quả của phép cộng hai đa thức; vẫn là một đa thức', 'the result of adding two polynomials; still a polynomial') },
      { vi: 'hiệu của hai đa thức', en: 'difference of two polynomials', note: q('kết quả của phép trừ hai đa thức', 'the result of subtracting two polynomials') },
      { vi: 'đa thức đối nhau', en: 'opposite polynomials', note: q('hai đa thức có từng hệ số đối nhau, như x − 3 và −x + 3', 'polynomials whose coefficients are opposites, like x − 3 and −x + 3') },
      { vi: 'hạng tử khuyết', en: 'missing term', note: q('đa thức không có hạng tử ở một bậc nào đó, như E không có x²', 'a degree the polynomial has no term for, like E with no x² term') },
      { vi: 'đặt tính', en: 'column layout', note: q('viết các hạng tử cùng bậc thẳng cột rồi tính theo cột', 'writing like powers in one column and working down it') },
      { vi: 'tích của hai đa thức', en: 'product of two polynomials', note: q('kết quả của phép nhân hai đa thức cùng biến', 'the result of multiplying two polynomials in the same variable') },
      { vi: 'tính chất phân phối', en: 'distributive property', note: q('A · (B + C) = A · B + A · C: nhân từng hạng tử trong ngoặc', 'A · (B + C) = A · B + A · C: multiply each bracketed term') },
      { vi: 'kiểm tra bằng cách thay giá trị', en: 'checking by substituting a value', note: q('thay cùng một số vào hai vế rồi so kết quả', 'put the same number into both sides and compare') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng đa thức theo hàng ngang và theo cột', en: 'Adding polynomials across and in columns' },
        url: 'https://www.youtube.com/watch?v=g_l3VOEdrgI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Trừ đa thức: đổi dấu khi bỏ ngoặc', en: 'Subtracting polynomials: change signs when removing brackets' },
        url: 'https://www.youtube.com/watch?v=VjrvdwBCBig' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân đa thức với đa thức', en: 'Multiplying polynomials' },
        url: 'https://www.youtube.com/watch?v=qL_8UXoiiNg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhân đa thức bằng mô hình diện tích (tiếng Anh)', 'Multiplying polynomials with the area model (English)'),
        url: search('multiplying polynomials area model') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Trừ đa thức: nhớ đổi dấu trong ngoặc (tiếng Anh)', 'Subtracting polynomials: watch the bracket sign (English)'),
        url: search('subtracting polynomials distribute the negative sign') }
    ],

    steps: {
      hook: {
        scenario: q('Anh Pi đố con: "Lấy tuổi của con cộng 1 rồi bình phương, trừ đi bình phương của tuổi trừ 1, đọc anh kết quả." Con nói 48. Anh đáp ngay: 12 tuổi.',
          'Your brother sets a trick: "Add 1 to your age and square it, then subtract the square of your age minus 1, and tell me the result." You say 48. He answers at once: 12 years old.'),
        figure: { svg: picHook, alt: q('Hình vuông cạnh x + 1 chứa hình vuông xám cạnh x − 1 ở góc trên trái; phần còn lại là dải xanh dương rộng 2, diện tích 2(x + 1), và dải xanh lá rộng 2, diện tích 2(x − 1). Bên phải: với x = 12 thì 13² − 11² = 169 − 121 = 48. Dưới: 2(x + 1) + 2(x − 1) = 4x.',
          'A square of side x + 1 holding a grey square of side x − 1 in the top-left corner; the rest is a blue strip 2 wide, area 2(x + 1), and a green strip 2 wide, area 2(x − 1). At right: for x = 12, 13² − 11² = 169 − 121 = 48. Below: 2(x + 1) + 2(x − 1) = 4x.') },
        prompt: q('Vì sao anh chỉ cần nghe kết quả cuối là đoán đúng tuổi?', 'Why is the final result alone enough to tell the age?'),
        options: [
          { text: q('Kết quả luôn gấp 4 lần tuổi', 'It is always four times the age') },
          { text: q('Anh đoán mò theo tuổi lớp 7, trúng thì nói', 'He guessed a grade-7 age and got lucky') },
          { text: q('Phải đọc cả hai bình phương mới đoán được', 'He would need both square numbers first') }
        ],
        answer: 0,
        reveal: q('Gọi tuổi là x. Kết quả thứ nhất là (x + 1)² = x² + 2x + 1, kết quả thứ hai là (x − 1)² = x² − 2x + 1.\nTrừ hai đa thức thì x² và 1 đều triệt tiêu, chỉ còn 2x − (−2x) = 4x. Nên anh chỉ việc lấy kết quả chia cho 4: 48 : 4 = 12.',
          'Call the age x. The first result is (x + 1)² = x² + 2x + 1 and the second is (x − 1)² = x² − 2x + 1.\nSubtracting kills the x² and the 1, leaving 2x − (−2x) = 4x, so he just divides by 4: 48 ÷ 4 = 12.')
      },

      explore: {
        intro: q('Bảng có ba chế độ: **Cộng / trừ** (đặt tính thẳng cột, dòng đỏ là đổi dấu), **Nhân** (lưới ô, bấm từng ô để mở tích) và **Thay số kiểm tra** (nhập một giá trị của x).',
          'The workbench has three panels: **Add / subtract** (columns by degree, the red row is the sign flip), **Multiply** (a grid: press each cell to open its product) and **Check by substituting** (type a value of x).'),
        widget: 'm7-polynomial-operations/poly-ops',
        tasks: [
          { id: 'flip', auto: true, text: q('Chọn F trừ G. Dòng đổi dấu có cả hai hạng tử của G không?', 'Choose F minus G. Does the flip row change both terms of G?') },
          { id: 'drop', auto: true, text: q('Tìm hai đa thức bậc 2 mà tổng chỉ còn bậc 1.', 'Find two degree-2 polynomials whose sum has degree 1.') },
          { id: 'cells', auto: true, text: q('Ở bảng Nhân, mở hết 4 ô của (x + 5) · (x − 1).', 'In the Multiply panel, open all 4 cells of (x + 5) · (x − 1).') },
          { id: 'match', auto: true, text: q('Ở bảng Thay số, thử ít nhất hai giá trị x với kết quả đúng.', 'In the check panel, try at least two values of x on the correct result.') }
        ],
        phet: {
          sim: 'area-model-algebra', locale: 'vi',
          title: { vi: 'Đại số với mô hình diện tích', en: 'Area Model Algebra' },
          task: { vi: 'Màn **Biến số**: ghi hai cạnh là x + 2 và x + 3. Đoán tích trước, rồi bật **Tích từng phần** và **Diện tích tổng cộng**. Kết quả có giống con đoán không?', en: 'On the **Variables** screen, set the sides to x + 2 and x + 3. Predict the product, then turn on the partial products and the total area. Did you predict it right?' }
        }
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Cộng: hạng tử cùng bậc thẳng cột', 'Adding: like powers line up'), items: [
            { svg: picAddCol, alt: q('Đặt tính (2x + 5) + (x − 3): cột x có 2x và x, cột 1 có 5 và −3, kết quả 3x + 2.', 'Column layout of (2x + 5) + (x − 3): the x column holds 2x and x, the 1 column holds 5 and −3, the sum is 3x + 2.'),
              text: q('Viết hai đa thức thẳng cột theo bậc: 2x với x, 5 với −3. Tổng là 3x + 2.', 'Line the terms up by degree: 2x with x, 5 with −3. The sum is 3x + 2.') },
            { svg: picGap, alt: q('Đặt tính E + S với E = −2x³ + 3x + 1 khuyết x²; cột x² được viền nét đứt màu đỏ để trống.', 'The layout of E + S, where E = −2x³ + 3x + 1 has no x² term; the x² column is boxed in red dashes and left empty.'),
              text: q('E = −2x³ + 3x + 1 khuyết x², nên cột x² vẫn để trống khi đặt tính.', 'E has no x² term, so the x² column stays empty in the layout.') },
            { svg: picComm, alt: q('Hai khung: A + B = 3x + 2 và B + A = 3x + 2, dưới ghi A + B = B + A và (A + B) + E = A + (B + E).', 'Two boxes: A + B = 3x + 2 and B + A = 3x + 2, under them A + B = B + A and (A + B) + E = A + (B + E).'),
              text: q('Đổi chỗ vẫn ra cùng tổng, như cộng số: A + B = B + A.', 'Swapping the order keeps the sum, just as with numbers: A + B = B + A.') }
          ] },
          { type: 'check', question: { id: 'c-add-like', type: 'mcq',
            prompt: q('Tổng của 2x² và 3x là đa thức nào?', 'Which polynomial is the sum of 2x² and 3x?'),
            options: [
              { text: q('2x² + 3x', '2x² + 3x'), correct: true, feedback: q('Đúng. Hai hạng tử khác bậc nên không gộp được, tổng vẫn viết hai hạng tử.', 'Right. Different degrees cannot merge, so the sum keeps both terms.') },
              { text: q('5x³', '5x³'), feedback: q('Con lấy 2 + 3 = 5 rồi cộng luôn số mũ. Cộng thì số mũ giữ nguyên.', 'You added 2 + 3 and then added the exponents too. Adding keeps the exponent.') },
              { text: q('5x²', '5x²'), feedback: q('3x có bậc 1 chứ không phải bậc 2, nên không cộng vào 2x² được.', '3x has degree 1, not 2, so it cannot join 2x².') }
            ],
            explain: q('Chỉ cộng hệ số của hai hạng tử CÙNG Bậc. Muốn biết có cùng bậc không, nhìn số mũ của x.', 'Add coefficients only of terms with the SAME degree. Compare the exponents of x.') } },
          { type: 'chain', title: q('Trừ: đổi dấu mọi hạng tử', 'Subtracting: flip every term'), items: [
            { svg: picSubFlip, alt: q('(3x + 4) − (x − 2) bỏ ngoặc thành 3x + 4 − x + 2 (phần − x + 2 tô đỏ), rồi nhóm (3x − x) + (4 + 2) = 2x + 6.', '(3x + 4) − (x − 2) opens to 3x + 4 − x + 2 (the part − x + 2 in red), then (3x − x) + (4 + 2) = 2x + 6.'),
              text: q('Cho C = 3x + 4, D = x − 2. Bỏ ngoặc −(x − 2) thành −x + 2: đổi dấu cả hai.', 'With C = 3x + 4 and D = x − 2, opening −(x − 2) flips both signs: −x + 2.') },
            { svg: picSubBad, alt: q('Hai cột so sánh: 2x + 2 (quên đổi dấu −2) và 2x + 6 (đổi đủ). Thử x = 1 thì C − D = 8; cột trái ra 4, cột phải ra 8.', 'Two columns compared: 2x + 2 (−2 not flipped) and 2x + 6 (both flipped). At x = 1 the difference is 8; the left gives 4, the right gives 8.'),
              text: q('Quên đổi dấu hạng tử sau thì ra 2x + 2. Ở x = 1, đáp đó bằng 4, hiệu thật bằng 8.', 'Forgetting the second flip gives 2x + 2. At x = 1 that is 4, while the difference is 8.') },
            { svg: picOpp, alt: q('Cộng lại để thử: (x − 2) + (2x + 6) = 3x + 4 = C.', 'Adding back to check: (x − 2) + (2x + 6) = 3x + 4 = C.'),
              text: q('Muốn thử phép trừ, cộng lại: D + (C − D) phải ra C.', 'To test a subtraction, add back: D + (C − D) must give C.') }
          ] },
          { type: 'check', question: { id: 'c-sub-sign', type: 'mcq',
            prompt: q('(2x + 5) − (x − 3) bằng đa thức nào?', 'Which polynomial equals (2x + 5) − (x − 3)?'),
            options: [
              { text: q('x + 8', 'x + 8'), correct: true, feedback: q('Đúng. 5 − (−3) = 5 + 3 = 8, nên hiệu là x + 8.', 'Right. 5 − (−3) = 5 + 3 = 8, so the difference is x + 8.') },
              { text: q('x + 2', 'x + 2'), feedback: q('Con chỉ đổi dấu x, quên −3. Phải là 5 + 3 = 8. Thử x = 1 thì ra 3 chứ không phải 9.', 'You flipped only the x and forgot −3. It must be 5 + 3 = 8. At x = 1 you get 3, not 9.') },
              { text: q('3x + 8', '3x + 8'), feedback: q('Phần dấu đúng, nhưng con cộng 2x + x thay vì trừ. 2x − x = x.', 'The signs are right, but you added 2x + x instead of subtracting. 2x − x = x.') }
            ],
            explain: q('Dấu trừ trước ngoặc đổi dấu TẤT CẢ hạng tử trong ngoặc, rồi mới cộng từng cột.', 'A minus in front of brackets changes every sign inside, then add down each column.') } },
          { type: 'callout', kind: 'myth', text: q('**"Chỉ đổi dấu hạng tử đầu tiên."** Sai. Dấu trừ áp cho cả ngoặc, nên −(x − 2) = −x + 2. Viết thiếu dấu ở hạng tử cuối biến 6 thành 2. Cách bắt lỗi: thay một giá trị vào cả hai vế.',
            '**"Only flip the first term."** Wrong. The minus spreads over the whole bracket, so −(x − 2) = −x + 2. Missing the last flip turns 6 into 2. Catch it by putting one value into both sides.') },
          { type: 'chain', title: q('Nhân đơn thức với đa thức', 'Multiplying a monomial by a polynomial'), items: [
            { svg: picDist, alt: q('3x nhân từng hạng tử của 2x² − 5x + 4: được 6x³, −15x² và 12x, tổng là 6x³ − 15x² + 12x.', '3x times each term of 2x² − 5x + 4: 6x³, −15x² and 12x, which add up to 6x³ − 15x² + 12x.'),
              text: q('Nhân 3x với từng hạng tử rồi cộng: 6x³ − 15x² + 12x.', 'Multiply 3x by each term, then add: 6x³ − 15x² + 12x.') },
            { svg: picExpAdd, alt: q('Hai khung: cộng thì 4x² + 3x² = 7x² giữ nguyên số mũ; nhân thì 4x² · 3x = 12x³ cộng số mũ.', 'Two boxes: adding gives 4x² + 3x² = 7x² with the exponent kept; multiplying gives 4x² · 3x = 12x³ with exponents added.'),
              text: q('Cộng thì giữ số mũ, nhân thì cộng số mũ: x · x² = x³.', 'Adding keeps the exponent, multiplying adds them: x · x² = x³.') },
            { svg: picDistCheck, alt: q('Tại x = 2: 3 · 2 · (2 · 4 − 5 · 2 + 4) = 6 · 2 = 12 và 6 · 8 − 15 · 4 + 12 · 2 = 48 − 60 + 24 = 12.', 'At x = 2: 3 · 2 · (2 · 4 − 5 · 2 + 4) = 6 · 2 = 12 and 6 · 8 − 15 · 4 + 12 · 2 = 48 − 60 + 24 = 12.'),
              text: q('Thay x = 2 vào cả hai dòng: 12 và 12, khớp nhau.', 'Put x = 2 into both lines: 12 and 12, they match.') }
          ] },
          { type: 'chain', title: q('Nhân đa thức với đa thức: lưới ô', 'Multiplying two polynomials: a grid'), items: [
            { svg: picAreaPU, alt: q('Lưới 2 × 2 của (x + 2)(x + 3): bốn ô x² (cạnh 2,6), 3x, 2x và 6; ô vẽ đúng kích thước; tổng x² + 5x + 6.', 'The 2 by 2 grid for (x + 2)(x + 3): cells x² (side 2.6), 3x, 2x and 6, each drawn to scale; the total is x² + 5x + 6.'),
              text: q('Lưới 2 × 2: mỗi ô một tích, kích thước ô đúng bằng số trong ô.', 'A 2 by 2 grid: one product per cell, sized to match its number.') },
            { svg: picAreaMN, alt: q('Lưới 2 × 2 của (x + 1)(x − 4): ô x² và x xanh, ô −4x và −4 đỏ; cột −4 rộng 4 ô đơn vị; cộng lại được x² − 3x − 4.', 'The 2 by 2 grid for (x + 1)(x − 4): the x² and x cells blue, the −4x and −4 cells red; the −4 column is 4 unit squares wide; together x² − 3x − 4.'),
              text: q('Ô đỏ mang dấu trừ. Gom lại: −4x với x thành −3x, nên tích là x² − 3x − 4.', 'Red cells carry a minus. −4x with x makes −3x, so the product is x² − 3x − 4.') },
            { svg: picNoCross, alt: q('Cùng lưới 4 ô nhưng gạch chéo hai ô −4x và x, bên dưới so sánh x² − 4 (sai) với x² − 3x − 4 (đúng).', 'The same four-cell grid with the −4x and x cells crossed out; below, x² − 4 (wrong) compared with x² − 3x − 4 (right).'),
              text: q('Bỏ hai ô chéo thì còn x² − 4, thiếu mất −4x và x.', 'Dropping the two cross cells leaves x² − 4, missing −4x and x.') }
          ] },
          { type: 'check', question: { id: 'c-area', type: 'mcq',
            prompt: q('Tích (x + 2)(x − 3) cần bao nhiêu ô trong lưới?', 'How many grid cells does the product (x + 2)(x − 3) need?'),
            options: [
              { text: q('4 ô, do 2 hạng tử × 2 hạng tử', '4 cells: 2 terms × 2 terms'), correct: true, feedback: q('Đúng. Mỗi hạng tử của đa thức này nhân từng hạng tử của đa thức kia.', 'Right. Each term of one polynomial meets every term of the other.') },
              { text: q('2 ô, chỉ lấy đầu nhân đầu, cuối nhân cuối', '2 cells: only first with first, last with last'), feedback: q('Như vậy thiếu −3x và 2x. Kết quả sẽ ra x² − 6, sai.', 'That misses −3x and 2x, leaving the wrong x² − 6.') },
              { text: q('3 ô, vì hai ô cùng bậc gộp lại làm một', '3 cells, because two like-degree cells merge'), feedback: q('Lúc vẽ lưới thì vẫn 4 ô; gộp hạng tử cùng bậc là bước SAU khi mở hết ô.', 'The grid still has 4 cells; collecting like degrees comes AFTER opening them.') }
            ],
            explain: q('Đếm ô bằng số hạng tử của hai đa thức nhân nhau: (m hạng tử) × (n hạng tử) = m · n ô.', 'Count cells from the number of terms: m terms × n terms = m · n cells.') } },
          { type: 'check', question: { id: 'm7-pop-chk-area-grid', type: 'mcq',
            prompt: q('Hình chữ nhật cạnh x + 4 và x + 1 chia thành 4 ô: x², x, 4x và 4. Cộng 4 ô lại, tích (x + 4)(x + 1) bằng đa thức nào?', 'A rectangle of sides x + 4 and x + 1 splits into 4 cells: x², x, 4x and 4. Adding all 4 cells, what is (x + 4)(x + 1)?'),
            figure: { svg: picGrid41, alt: q('Lưới hình chữ nhật 2 × 2 cho tích (x + 4)(x + 1) gồm bốn ô x², 4x, x và 4.', 'A 2 × 2 area grid for (x + 4)(x + 1) with four cells: x², 4x, x and 4.') },
            options: [
              { text: q('x² + 5x + 4', 'x² + 5x + 4'), correct: true, feedback: q('Đúng. Gom hai ô cùng bậc 1: x + 4x = 5x, nên tổng 4 ô là x² + 5x + 4.', 'Right. Combine the two degree-1 cells: x + 4x = 5x, giving x² + 5x + 4.') },
              { text: q('x² + 4x + 4', 'x² + 4x + 4'), feedback: q('Con bỏ sót ô x (= 1x). Phải cộng đủ cả hai ô chéo: 4x + x = 5x.', 'You missed the x (= 1x) cell. Add both cross cells: 4x + x = 5x.') },
              { text: q('x² + 4', 'x² + 4'), feedback: q('Con chỉ cộng hai ô góc x² và 4, quên mất hai ô 4x và x.', 'You only added the corners x² and 4, skipping both 4x and x.') }
            ],
            explain: q('Tổng 4 ô là x² + x + 4x + 4 = x² + 5x + 4. Thử x = 2: (6)(3) = 18 và 4 + 10 + 4 = 18.', 'The 4 cells add to x² + x + 4x + 4 = x² + 5x + 4. At x = 2: 6 · 3 = 18 and 4 + 10 + 4 = 18.') } },
          { type: 'chain', title: q('Thay số để kiểm tra', 'Checking by substituting'), items: [
            { svg: picSides, alt: q('Tại x = 5: vế trái (5 + 1)(5 − 4) = 6 · 1 = 6; vế phải 5² − 3·5 − 4 = 25 − 19 = 6. Hai ô khớp nhau.', 'At x = 5: the left side (5 + 1)(5 − 4) = 6 · 1 = 6; the right side 5² − 3·5 − 4 = 25 − 19 = 6. The two boxes agree.'),
              text: q('Ở x = 5, vế trái (5 + 1)(5 − 4) bằng 6; vế phải 5² − 3·5 − 4 cũng bằng 6.', 'At x = 5 the left side (5 + 1)(5 − 4) is 6; the right side 5² − 3·5 − 4 is 6 too.') },
            { svg: picMany, alt: q('Bảng bốn hàng x = −1, 0, 1, 5; mỗi hàng ghi giá trị vế trái, dấu bằng, giá trị vế phải: 0 = 0, −4 = −4, −6 = −6, 6 = 6.', 'A four-row table for x = −1, 0, 1, 5; each row shows the left value, an equals sign and the right value: 0 = 0, −4 = −4, −6 = −6, 6 = 6.'),
              text: q('Thử thêm x = −1, 0, 1: cả bốn giá trị đều khớp.', 'Try x = −1, 0, 1 as well: all four values agree.') }
          ] },
          { type: 'check', question: { id: 'c-check', type: 'mcq',
            prompt: q('Với (x + 3)(x − 2), Bình ra x² − 5x − 6. Thay x = 5 thì phát hiện gì?', 'For (x + 3)(x − 2), Binh gets x² − 5x − 6. What does putting in x = 5 reveal?'),
            options: [
              { text: q('Vế trái 24, vế phải −6: kết quả sai', 'Left 24, right −6: the result is wrong'), correct: true, feedback: q('Đúng. 5² − 5 · 5 − 6 = −6, khác 8 · 3 = 24, nên tích phải viết lại.', 'Right. 25 − 25 − 6 = −6, not 8 · 3 = 24, so the product needs redoing.') },
              { text: q('Hai vế cùng bằng 24 nên kết quả đúng', 'Both sides equal 24, so it is right'), feedback: q('Con lấy vế trái cho cả vế phải. Ở x² − 5x − 6 thì 5² − 25 − 6 = −6.', 'You used the left side twice. For x² − 5x − 6 the value is 25 − 25 − 6 = −6.') },
              { text: q('Không thử được vì chưa biết giá trị x', 'Cannot test since x is still unknown'), feedback: q('Con tự chọn x. Chính việc thay một số tùy ý mới kiểm tra được nhanh.', 'You choose x. Putting in any number is exactly what makes checking fast.') }
            ],
            explain: q('Hai vế của một đẳng thức phải cho cùng một giá trị với MỌI x. Một giá trị lệch đủ để bác bỏ.', 'Both sides of an identity must give the same value for EVERY x. One mismatch is enough to reject it.') } },
          { type: 'callout', kind: 'myth', text: q('**"(x + 1)(x − 4) = x² − 4."** Thiếu hai ô chéo −4x và x. Cũng sai khi viết x² + 3x − 4: dấu của −4x và x bị đảo ngược. Luôn mở đủ 4 ô rồi mới thu gọn.',
            '**"(x + 1)(x − 4) = x² − 4."** This drops the cross cells −4x and x. x² + 3x − 4 is wrong too: the signs of −4x and x got swapped. Open all four cells before collecting.') },
          { type: 'callout', kind: 'model', text: q('Ô diện tích chỉ là mô hình: cạnh là độ dài nên chỉ vẽ được số dương, và ô mang dấu trừ phải hiểu là "bớt ra". Muốn nhân với đa thức bậc 2 thì dùng bảng tích, không vẽ ô theo diện tích nữa.',
            'Area cells are only a model: sides are lengths, so they show positive numbers, and a minus cell means "take away". For a degree-2 factor use a product table instead of areas.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: trên cùng là bài toán đoán tuổi (x + 1)² − (x − 1)² = 4x; giữa là hai đa thức A, B; bốn ô: Cộng/trừ (A + B = 3x + 2, C − D = 2x + 6, đổi dấu cả ngoặc), Nhân ((x + 1)(x − 4) = x² − 3x − 4, mỗi ô một tích), Bậc của tổng (P + Q = 8x + 2 vì x² − x² = 0, thu gọn trước), Thay số thử (x = 5: 6 = 6).',
            'Map: at the top the age trick (x + 1)² − (x − 1)² = 4x; in the middle polynomials A and B; four boxes: Add/subtract (A + B = 3x + 2, C − D = 2x + 6, flip every sign), Multiply ((x + 1)(x − 4) = x² − 3x − 4, one per cell), Degree of a sum (P + Q = 8x + 2 since x² − x² = 0, collect first), Test a number (x = 5: 6 = 6).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picAddCol, alt: q('Đặt tính A + B ra 3x + 2.', 'The layout of A + B giving 3x + 2.'), text: q('Cộng theo cột: hạng tử cùng bậc thẳng hàng.', 'Add down columns: like powers line up.') },
          { svg: picSubFlip, alt: q('(3x + 4) − (x − 2) = 2x + 6 sau khi đổi dấu.', '(3x + 4) − (x − 2) = 2x + 6 after the sign flip.'), text: q('Trừ: đổi dấu mọi hạng tử trong ngoặc.', 'Subtracting: flip every term inside the bracket.') },
          { svg: picComm, alt: q('A + B = B + A.', 'A + B = B + A.'), text: q('Phép cộng đa thức có tính chất như cộng số.', 'Polynomial addition obeys the number rules.') },
          { svg: picAreaMN, alt: q('Lưới bốn ô của (x + 1)(x − 4).', 'The four-cell grid of (x + 1)(x − 4).'), text: q('Nhân: mỗi hạng tử × từng hạng tử kia.', 'Multiply: each term by every term of the other.') },
          { svg: picExpAdd, alt: q('Cộng giữ số mũ, nhân cộng số mũ.', 'Adding keeps exponents, multiplying adds them.'), text: q('Cộng giữ số mũ, nhân cộng số mũ.', 'Adding keeps the exponent; multiplying adds it.') },
          { svg: picSides, alt: q('Tại x = 5 hai vế cùng bằng 6.', 'At x = 5 both sides are 6.'), text: q('Thay số vào hai vế để bắt lỗi.', 'Put a number into both sides to catch mistakes.') }
        ],
        links: [
          { lesson: 'm7-polynomial', note: q('Bài trước cho con biết thu gọn, sắp xếp theo luỹ thừa giảm và đọc bậc, hệ số cao nhất, hệ số tự do. Ở đây con dùng ngay: đặt tính thẳng cột là xếp theo bậc, và sau mỗi phép cộng, trừ, nhân đều phải thu gọn rồi mới đọc bậc.', 'The last lesson gave you collecting, descending order and reading degree, leading coefficient and constant term. Here you use them straight away: lining terms in columns is sorting by degree, and after every sum, difference or product you collect before reading the degree.') },
          { lesson: 'm7-rational', note: q('Hệ số có thể là số hữu tỉ, như 0,5 hay −2,5, nên quy tắc dấu số hữu tỉ quyết định cả phép trừ đa thức.', 'Coefficients can be rational numbers such as 0.5 or −2.5, so the sign rules for rational numbers decide every polynomial subtraction.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-sub-sign', type: 'mcq', kind: 'find-error',
            prompt: q('Hoa tính (x² + 3x − 2) − (−x² + 5x + 4) = x² + 3x − 2 + x² − 5x + 4 = 2x² − 2x + 2. Hoa sai ở đâu?', 'Hoa works out (x² + 3x − 2) − (−x² + 5x + 4) = x² + 3x − 2 + x² − 5x + 4 = 2x² − 2x + 2. Where is her mistake?'),
            figure: { svg: picSubCols, alt: q('Đặt tính P − Q: dòng P = x² + 3x − 2, dòng đỏ −Q = x² − 5x − 4, kết quả 2x² − 2x − 6.', 'The layout of P − Q: row P = x² + 3x − 2, red row −Q = x² − 5x − 4, result 2x² − 2x − 6.') },
            options: [
              { text: q('Quên đổi dấu hạng tử cuối thành −4', 'Forgot to flip the last term to −4'), correct: true, feedback: q('Đúng. −(+4) = −4, nên hạng tử tự do là −2 − 4 = −6. Kết quả là 2x² − 2x − 6.', 'Right. −(+4) = −4, so the constant is −2 − 4 = −6. The answer is 2x² − 2x − 6.') },
              { text: q('Hoa tính sai phép trừ 3x − 5x = −2x', 'Hoa got the middle step 3x − 5x = −2x wrong'), feedback: q('Phần đó đúng: 3x − 5x = −2x. Lỗi nằm ở dấu của hạng tử tự do.', 'That part is fine: 3x − 5x = −2x. The error is in the constant term sign.') },
              { text: q('Hoa làm đúng hết, kết quả 2x² − 2x + 2', 'Hoa did every step right: 2x² − 2x + 2'), feedback: q('Thử x = 0: đa thức thứ nhất −2, thứ hai +4, hiệu −6. Đáp của Hoa ra +2 nên sai.', 'Try x = 0: the first gives −2, the second +4, so the difference is −6. Hoa\'s +2 cannot be right.') }
            ],
            explain: q('Dấu trừ đứng trước ngoặc đổi dấu cả ba hạng tử bên trong, kể cả hạng tử tự do.', 'The minus in front of the bracket flips all three terms inside, including the constant.') },

          { id: 'p-degdrop', type: 'mcq', kind: 'what-if',
            prompt: q('P = x² + 3x − 2 và Q = −x² + 5x + 4 đều bậc 2. Tổng P + Q có bậc bao nhiêu?', 'P = x² + 3x − 2 and Q = −x² + 5x + 4 both have degree 2. What is the degree of P + Q?'),
            options: [
              { text: q('Bậc 1, vì hệ số x² triệt tiêu', 'Degree 1, since x² cancels out'), correct: true, feedback: q('Đúng. 1 + (−1) = 0 nên x² biến mất; P + Q = 8x + 2.', 'Right. 1 + (−1) = 0 kills x², and P + Q = 8x + 2.') },
              { text: q('Bậc 2, vì tổng hai đa thức bậc 2 luôn bậc 2', 'Degree 2, since such a sum always has degree 2'), feedback: q('Không chắc vậy. Nếu hạng tử bậc cao nhất khử nhau thì bậc giảm.', 'Not always. If the top terms cancel, the degree drops.') },
              { text: q('Bậc 4, vì cộng hai bậc 2 + 2 = 4', 'Degree 4, since the degrees add: 2 + 2 = 4'), feedback: q('Cộng đa thức không nhân bậc với bậc. Chỉ cộng hệ số cùng bậc.', 'Adding polynomials does not add degrees; it adds coefficients of the same degree.') }
            ],
            explain: q('Bậc của tổng có thể nhỏ hơn bậc của mỗi số hạng, nên luôn thu gọn rồi mới đọc bậc.', 'A sum can have a lower degree than its parts, so collect before reading the degree.') },

          { id: 'p-mul-missing', type: 'mcq', kind: 'explain',
            prompt: q('(x + 2)(x − 3) bằng đa thức nào?', 'Which polynomial equals (x + 2)(x − 3)?'),
            figure: { svg: picGridOnly, alt: q('Lưới 4 ô của (x + 2)(x − 3): x², −3x, 2x, −6, chưa gom lại.', 'The four-cell grid of (x + 2)(x − 3): x², −3x, 2x, −6, not yet collected.') },
            options: [
              { text: q('x² − x − 6', 'x² − x − 6'), correct: true, feedback: q('Đúng. Bốn ô là x², −3x, 2x, −6; gộp −3x + 2x = −x.', 'Right. The cells are x², −3x, 2x, −6; −3x + 2x = −x.') },
              { text: q('x² − 6', 'x² − 6'), feedback: q('Con chỉ nhân đầu với đầu, cuối với cuối, bỏ mất −3x và 2x.', 'You multiplied only first-by-first and last-by-last, dropping −3x and 2x.') },
              { text: q('x² + x − 6', 'x² + x − 6'), feedback: q('Đảo dấu hai ô chéo. Ở x = 5: 7 · 2 = 14, còn 25 + 5 − 6 = 24.', 'The two cross signs are swapped. At x = 5: 7 · 2 = 14, but 25 + 5 − 6 = 24.') }
            ],
            explain: q('Mỗi hạng tử của đa thức này nhân từng hạng tử của đa thức kia, giữ nguyên dấu của nó.', 'Every term of one polynomial times every term of the other, keeping each sign.') },

          { id: 'm7-pop-whatif-sign', type: 'mcq', kind: 'what-if',
            prompt: q('Ở câu trên, (x + 2)(x − 3) = x² − x − 6. Nếu đổi +2 thành −2 để thành (x − 2)(x − 3), kết quả mới là gì?', 'Above, (x + 2)(x − 3) = x² − x − 6. If +2 changes to −2, giving (x − 2)(x − 3), what is the new product?'),
            figure: { svg: picSignTbl, alt: q('Bảng tích 2 × 2 cho (x − 2)(x − 3) gồm x², −3x, −2x và ô cuối đánh dấu hỏi.', 'A 2 × 2 product table for (x − 2)(x − 3) showing x², −3x, −2x and a question mark in the last cell.') },
            options: [
              { text: q('x² − 5x + 6', 'x² − 5x + 6'), correct: true, feedback: q('Đúng. Bốn ô là x², −3x, −2x và (−2)(−3) = +6; gom lại được x² − 5x + 6.', 'Right. The cells are x², −3x, −2x and (−2)(−3) = +6, giving x² − 5x + 6.') },
              { text: q('x² − 5x − 6', 'x² − 5x − 6'), feedback: q('Con nhầm dấu ô cuối: hai số âm nhân nhau ra dương, nên (−2) · (−3) = +6, không phải −6.', 'Watch the last cell\'s sign: two negatives multiply to a positive, so (−2)(−3) = +6, not −6.') },
              { text: q('x² − x + 6', 'x² − x + 6'), feedback: q('Hai ô chéo giờ đều âm: −3x + (−2x) = −5x, không còn triệt tiêu nhau thành −x nữa.', 'Both cross cells are now negative: −3x + (−2x) = −5x, instead of cancelling to −x.') }
            ],
            explain: q('(x − 2)(x − 3) = x² − 3x − 2x + 6 = x² − 5x + 6. Thử x = 5: 3 · 2 = 6 và 25 − 25 + 6 = 6.', '(x − 2)(x − 3) = x² − 3x − 2x + 6 = x² − 5x + 6. At x = 5: 3 · 2 = 6 and 25 − 25 + 6 = 6.') },

          { id: 'p-mono-dist', type: 'classify', kind: 'explain',
            prompt: q('Hạng tử nào CÓ trong tích 3x(2x² − 5x + 4)?', 'Which terms DO appear in the product 3x(2x² − 5x + 4)?'),
            buckets: [ { id: 'in', label: q('Có trong tích', 'In the product') }, { id: 'out', label: q('Không có', 'Not in it') } ],
            items: [
              { text: q('6x³', '6x³'), bucket: 'in', feedback: q('Có: 3x · 2x² = 6x³, số mũ cộng lại thành 3.', 'Yes: 3x · 2x² = 6x³, the exponents add to 3.') },
              { text: q('−15x²', '−15x²'), bucket: 'in', feedback: q('Có: 3x · (−5x) = −15x².', 'Yes: 3x · (−5x) = −15x².') },
              { text: q('12x', '12x'), bucket: 'in', feedback: q('Có: 3x · 4 = 12x. Số 4 bị nhân thành 12x chứ không giữ nguyên.', 'Yes: 3x · 4 = 12x. The 4 is multiplied, so it is not left alone.') },
              { text: q('6x²', '6x²'), bucket: 'out', feedback: q('Không: đó là 3 · 2x² nhưng quên nhân thêm một x.', 'No: that is 3 · 2x² but it forgets the extra x from 3x.') },
              { text: q('4', '4'), bucket: 'out', feedback: q('Không: hạng tử tự do cũng bị nhân, 3x · 4 = 12x.', 'No: the constant gets multiplied too, 3x · 4 = 12x.') },
              { text: q('−5x', '−5x'), bucket: 'out', feedback: q('Không: đây là hạng tử CHƯA nhân của đa thức trong ngoặc.', 'No: that is an UNMULTIPLIED term from the bracket.') }
            ],
            explain: q('Tính chất phân phối: đơn thức nhân với TỪNG hạng tử, kể cả hạng tử tự do.', 'The distributive property: the monomial hits EVERY term, including the constant.') },

          { id: 'p-check-value', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối tính giá trị đa thức ở bài trước với kiểm tra phép nhân đa thức\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Phép nhân đa thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Polynomial product</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"21\">(x + 2)(x − 3) = x² − x − 6</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Hai vế phải bằng nhau mọi x</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Both sides equal for every x</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Bài trước: Thay x = 5</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Earlier: Substitute x = 5</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"20\">VT = 7 · 2 | VP = 25 − 5 − 6</text><text class=\"en en-swap\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"18\">Left = 7 · 2 | Right = 25 − 5 − 6</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">So hai số để kiểm tra nhanh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Compare numbers to verify</text></g></svg>", alt: {"vi":"Thay x = 5 vào cả hai vế của đẳng thức đa thức giúp kiểm tra nhanh kết quả phép nhân.","en":"Substituting x = 5 into both sides quickly checks whether the polynomial product is right."} },
            prompt: q('Kiểm tra (x + 2)(x − 3) = x² − x − 6 bằng cách thay x = 5. Hai vế ra số nào?', 'Check (x + 2)(x − 3) = x² − x − 6 by putting x = 5. What do the two sides give?'),
            options: [
              { text: q('Cùng bằng 14', 'Both give 14'), correct: true, feedback: q('Đúng: (5 + 2)(5 − 3) = 7 · 2 = 14 và 5² − 5 − 6 = 14. Đây là giá trị của đa thức ở bài trước.', 'Right: 7 · 2 = 14 and 25 − 5 − 6 = 14. These are polynomial values from the last lesson.') },
              { text: q('Bằng 14 và −6', 'Give 14 and −6'), feedback: q('−6 là giá trị của x² − 5x − 6 tại 5, tức kết quả sai. Vậy thay số đã bắt được lỗi.', '−6 is the value of x² − 5x − 6 at 5, a wrong product. Substituting caught the error.') },
              { text: q('Bằng 7 và 2', 'Give 7 and 2'), feedback: q('7 và 2 mới là hai thừa số tại x = 5, chưa nhân với nhau. Con nhân lại rồi so với vế phải nhé.', '7 and 2 are only the two factors at x = 5, not yet multiplied. Multiply them and compare with the right-hand side.') }
            ],
            explain: q('Giá trị của đa thức là công cụ kiểm tra: hai vế của một đẳng thức phải cho cùng một số.', 'A polynomial value is a checking tool: both sides of an identity must give the same number.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tính (2x + 5) − (x − 3) theo thứ tự đúng.', 'Put the steps for (2x + 5) − (x − 3) in the right order.'),
            items: [
              { text: q('Viết 2x + 5 − (x − 3)', 'Write 2x + 5 − (x − 3)') },
              { text: q('Đổi dấu mọi hạng tử trong ngoặc: −x + 3', 'Flip every bracketed term: −x + 3') },
              { text: q('Nhóm hạng tử cùng bậc: (2x − x) + (5 + 3)', 'Group like powers: (2x − x) + (5 + 3)') },
              { text: q('Thu được x + 8', 'Collect to x + 8') }
            ],
            wrongFeedback: q('Phải đổi dấu XONG rồi mới nhóm hạng tử cùng bậc; nếu nhóm sớm sẽ sót dấu trừ.', 'Flip the signs FIRST, then group like powers; grouping early loses the minus.'),
            explain: q('Bỏ ngoặc (đổi dấu cả ngoặc) → nhóm hạng tử cùng bậc → thu gọn: (2x − x) + (5 + 3) = x + 8.', 'Open the bracket (flip every sign) → group like powers → collect: (2x − x) + (5 + 3) = x + 8.') },

          { id: 'p-exp-rule', type: 'multi', kind: 'explain',
            prompt: q('Chọn những phép tính ĐÚNG.', 'Choose the correct calculations.'),
            options: [
              { text: q('2x² + 3x² = 5x²', '2x² + 3x² = 5x²'), correct: true, feedback: q('Đúng. Cùng bậc nên cộng hệ số, số mũ giữ nguyên.', 'Right. Same degree, so coefficients add and the exponent stays.') },
              { text: q('2x² · 3x = 6x³', '2x² · 3x = 6x³'), correct: true, feedback: q('Đúng. 2 · 3 = 6 và x² · x = x³: nhân thì số mũ cộng lại.', 'Right. 2 · 3 = 6 and x² · x = x³: multiplying adds exponents.') },
              { text: q('2x² + 3x = 5x³', '2x² + 3x = 5x³'), feedback: q('Sai. Hai hạng tử khác bậc nên không gộp được.', 'Wrong. Different degrees never merge.') },
              { text: q('3x · 2x² = 5x²', '3x · 2x² = 5x²'), feedback: q('Sai. Nhân thì nhân hệ số (3 · 2 = 6) và cộng số mũ (1 + 2 = 3).', 'Wrong. Multiplying gives 3 · 2 = 6 and exponents 1 + 2 = 3.') }
            ],
            explain: q('Cộng: cùng bậc mới cộng, số mũ đứng nguyên. Nhân: hệ số nhân nhau, số mũ cộng nhau.', 'Adding: only like terms, exponents stay. Multiplying: coefficients multiply, exponents add.') }
        ]
      },

      apply: {
        intro: q('Ba phép tính này hiện ra mỗi khi ta tính tiền theo số lượng, tính diện tích có chữ chưa biết số.', 'These three operations show up whenever prices depend on a quantity or an area has an unknown side.'),
        figure: { svg: figBooks,
          alt: q('Bảng ba loại sách: khoa học 18 000 đồng một cuốn, mua x cuốn; tham khảo 12 000 đồng, mua x + 5 cuốn; truyện tranh 15 000 đồng, mua x + 3 cuốn. Dưới bảng: 18 000x + 12 000(x + 5) + 15 000(x + 3).',
          'A table of three book types: science 18 000 dong each, x books; reference 12 000 dong, x + 5 books; comics 15 000 dong, x + 3 books. Under it: 18 000x + 12 000(x + 5) + 15 000(x + 3).'),
          caption: q('Tổng số tiền là một đa thức bậc nhất theo x.', 'The total cost is a first-degree polynomial in x.') },
        questions: [
          { id: 'a-money', type: 'numeric', kind: 'real-world',
            prompt: q('Thu gọn tổng tiền 18 000x + 12 000(x + 5) + 15 000(x + 3) ở bảng trên. Hệ số tự do (phần không có x) là bao nhiêu đồng?', 'Collect the total 18 000x + 12 000(x + 5) + 15 000(x + 3) from the table. What is the constant term, in dong?'),
            answer: 105000, tolerance: 0, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 8, feedback: q('Con cộng 5 + 3 mà quên nhân với giá. 12 000 · 5 = 60 000 và 15 000 · 3 = 45 000.', 'You added 5 + 3 but forgot the prices. 12 000 · 5 = 60 000 and 15 000 · 3 = 45 000.') },
              { value: 60000, feedback: q('Đó mới là phần của sách tham khảo, 12 000 · 5. Còn 15 000 · 3 = 45 000 của truyện tranh.', 'That is only the reference books, 12 000 · 5. The comics add 15 000 · 3 = 45 000.') },
              { value: 45000, feedback: q('Đó mới là phần của truyện tranh, 15 000 · 3. Còn 12 000 · 5 = 60 000 của sách tham khảo.', 'That is only the comics, 15 000 · 3. The reference books add 12 000 · 5 = 60 000.') }
            ],
            wrongFeedback: q('Nhân giá với từng hạng tử trong ngoặc: 12 000(x + 5) = 12 000x + 60 000, rồi cộng các số không có x.', 'Multiply the price into each bracket term: 12 000(x + 5) = 12 000x + 60 000, then add the numbers without x.'),
            explain: q('18 000x + 12 000x + 60 000 + 15 000x + 45 000 = 45 000x + 105 000 (đồng).', '18 000x + 12 000x + 60 000 + 15 000x + 45 000 = 45 000x + 105 000 (dong).') },

          { id: 'a-path', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn hình vuông cạnh x mét, lối đi rộng 1 m chạy quanh bên ngoài. Diện tích lối đi là đa thức nào?', 'A square garden has side x metres, with a 1 m path all around it outside. Which polynomial is the path area?'),
            figure: { svg: figPath, alt: q('Hình vuông xám cạnh x + 2 bao quanh vườn xanh cạnh x; viền xám rộng 1 m mỗi bên. Bên phải: lối đi = (x + 2)(x + 2) − x².', 'A grey square of side x + 2 around a green garden of side x; the grey border is 1 m wide on each side. At right: path = (x + 2)(x + 2) − x².') },
            options: [
              { text: q('4x + 4 m²', '4x + 4 m²'), correct: true, feedback: q('Đúng. (x + 2)² = x² + 4x + 4, trừ x² thì còn 4x + 4.', 'Right. (x + 2)(x + 2) = x² + 4x + 4, and taking off x² leaves 4x + 4.') },
              { text: q('4x m²', '4x m²'), feedback: q('Thiếu bốn góc: mỗi góc là 1 m², tổng 4 m². Kiểm tra x = 1: lối đi phải bằng 8.', 'The four corners are missing: each is 1 m², four in all. At x = 1 the path is 8.') },
              { text: q('x² + 4x + 4 m²', 'x² + 4x + 4 m²'), feedback: q('Đó là diện tích CẢ vườn lẫn lối. Câu hỏi chỉ hỏi phần lối.', 'That is garden plus path. The question asks for the path only.') }
            ],
            explain: q('Lấy hình lớn trừ hình nhỏ: (x + 2)(x + 2) − x² = 4x + 4. Đây là nhân rồi trừ đa thức.', 'Big square minus small: (x + 2)(x + 2) − x² = 4x + 4. That is multiplying, then subtracting.') },

          { id: 'a-age', type: 'mcq', kind: 'real-world',
            prompt: q('Trò đoán tuổi: lấy bình phương của (tuổi + 1) trừ bình phương của (tuổi − 1). Em gái đọc kết quả 52. Anh Pi nói ngay một số tuổi. Số nào?', 'Age trick: take the square of (age + 1) minus the square of (age − 1). Your sister says the result is 52. Your brother names an age at once. Which one?'),
            options: [
              { text: q('13 tuổi', '13'), correct: true, feedback: q('Đúng. Hiệu luôn bằng 4x, nên x = 52 : 4 = 13. Thử lại: 14² − 12² = 196 − 144 = 52.', 'Right. The difference is always 4x, so x = 52 ÷ 4 = 13. Check: 196 − 144 = 52.') },
              { text: q('26 tuổi', '26'), feedback: q('Con chia 2. Kiểm tra: 27² − 25² = 729 − 625 = 104, không phải 52.', 'You divided by 2. Check: 729 − 625 = 104, not 52.') },
              { text: q('Không đoán được vì chưa biết tuổi', 'It cannot be known'), feedback: q('Đoán được, vì kết quả luôn là 4 lần tuổi. Đa thức 4x chứa hết thông tin.', 'He can, because the result is always four times the age. The polynomial 4x carries the whole answer.') } ],
            explain: q('(x + 1)² − (x − 1)² = (x² + 2x + 1) − (x² − 2x + 1) = 4x.', '(x + 1)² − (x − 1)² = (x² + 2x + 1) − (x² − 2x + 1) = 4x.') },

          { id: 'm7-pop-apply-bed-area', type: 'mcq', kind: 'real-world',
            prompt: q('Một luống rau hình chữ nhật rộng x + 1 (m) và dài x + 5 (m) (minh hoạ). Diện tích luống rau là đa thức nào (m²)?', 'A rectangular vegetable bed is x + 1 (m) wide and x + 5 (m) long (illustrative). Which polynomial gives its area in m²?'),
            figure: { svg: picBed, alt: q('Luống rau chữ nhật chia 4 ô với chiều dài chia thành x và 5, chiều rộng chia thành x và 1.', 'A rectangular garden bed split into 4 parts with length x and 5, width x and 1.') },
            options: [
              { text: q('x² + 6x + 5', 'x² + 6x + 5'), correct: true, feedback: q('Đúng. Bốn ô diện tích là x², 5x, x và 5; cộng lại được x² + 6x + 5 (m²).', 'Right. The four area parts are x², 5x, x and 5, adding to x² + 6x + 5 (m²).') },
              { text: q('x² + 5', 'x² + 5'), feedback: q('Thiếu hai phần chữ nhật 5x và x. Thử x = 2: luống 3 m × 7 m = 21 m², còn 4 + 5 = 9 m².', 'The two strips 5x and x are missing. At x = 2: 3 m × 7 m = 21 m², while 4 + 5 = 9 m².') },
              { text: q('x² + 5x + 5', 'x² + 5x + 5'), feedback: q('Con quên phần diện tích 1 · x = x. Cộng cả hai dải là 5x + x = 6x.', 'You forgot the 1 · x = x strip. Both strips together give 5x + x = 6x.') }
            ],
            explain: q('(x + 1)(x + 5) = x² + 5x + x + 5 = x² + 6x + 5 (m²). Thử x = 2: 3 · 7 = 21 và 4 + 12 + 5 = 21.', '(x + 1)(x + 5) = x² + 5x + x + 5 = x² + 6x + 5 (m²). At x = 2: 3 · 7 = 21 and 4 + 12 + 5 = 21.') },

          { id: 'm7-pop-apply-path-2m', type: 'mcq', kind: 'real-world',
            prompt: q('Vẫn vườn vuông cạnh x mét, nhưng làm lối đi rộng 2 m chạy quanh bên ngoài, nên cả khu là hình vuông cạnh x + 4 (m). Diện tích lối đi là bao nhiêu?', 'For the same square garden of side x m, a 2 m path runs around the outside, making a big square of side x + 4 (m). What is the path area?'),
            figure: { svg: figPath2, alt: q('Hình vuông lớn cạnh x + 4 bao quanh vườn vuông cạnh x với lối đi rộng 2 m ở bốn phía.', 'A big square of side x + 4 around a garden of side x with a 2 m path on all four sides.') },
            options: [
              { text: q('8x + 16 (m²)', '8x + 16 (m²)'), correct: true, feedback: q('Đúng. (x + 4)(x + 4) − x² = (x² + 4x + 4x + 16) − x² = 8x + 16 (m²).', 'Right. (x + 4)(x + 4) − x² = (x² + 4x + 4x + 16) − x² = 8x + 16 (m²).') },
              { text: q('8x + 4 (m²)', '8x + 4 (m²)'), feedback: q('Bốn góc vuông mỗi góc rộng 2 m × 2 m = 4 m², nên 4 góc cộng lại là 16 m², không phải 4 m².', 'Each of the 4 corners is 2 m × 2 m = 4 m², so the 4 corners total 16 m², not 4 m².') },
              { text: q('4x + 16 (m²)', '4x + 16 (m²)'), feedback: q('Mỗi cạnh lối đi có diện tích 2x, bốn cạnh là 8x chứ không phải 4x.', 'Each side strip has area 2x, so four sides give 8x, not 4x.') }
            ],
            explain: q('Lấy hình vuông lớn trừ hình vuông vườn: (x + 4)(x + 4) − x² = x² + 8x + 16 − x² = 8x + 16 (m²).', 'Big square minus garden: (x + 4)(x + 4) − x² = x² + 8x + 16 − x² = 8x + 16 (m²).') }
        ],
        mission: q('Đố bố mẹ làm bài toán đoán tuổi: để bố mẹ tự tính hai bình phương rồi đọc kết quả, con đoán lại bằng cách chia cho 4. Sau đó con viết ra giấy vì sao đúng.',
          'Challenge a parent to the age trick: let them work out the two squares and say the result, then divide by 4 to name their age. Afterwards write down on paper why it always works.')
      },

      review: {
        cards: [
          { id: 'po7-flip', front: q('Vì sao trừ một đa thức phải đổi dấu CẢ hai hạng tử của nó?', 'Why does subtracting a polynomial flip BOTH of its terms?'),
            back: q('Vì dấu trừ nhân vào cả ngoặc: −(x − 2) = −x + 2. Quên dấu cuối biến 2x + 6 thành 2x + 2.', 'Because the minus multiplies the whole bracket: −(x − 2) = −x + 2. Missing the last sign turns 2x + 6 into 2x + 2.'),
            figure: { svg: picSubFlip, alt: q('(3x + 4) − (x − 2) bỏ ngoặc thành 3x + 4 − x + 2.', '(3x + 4) − (x − 2) opening to 3x + 4 − x + 2.') } },
          { id: 'po7-check-back', front: q('Làm sao biết mình trừ đa thức đúng mà không tính lại?', 'How can you know a subtraction is right without redoing it?'),
            back: q('Cộng lại: D + (C − D) phải ra C. Hoặc thay một giá trị của x vào cả hai vế.', 'Add back: D + (C − D) must equal C. Or put one value of x into both sides.') },
          { id: 'po7-degdrop', front: q('Hai đa thức bậc 2 cộng nhau có luôn ra bậc 2 không?', 'Do two degree-2 polynomials always add to degree 2?'),
            back: q('Không. P = x² + 3x − 2 với Q = −x² + 5x + 4 cho P + Q = 8x + 2, bậc 1, vì 1 − 1 = 0.', 'No. With P = x² + 3x − 2 and Q = −x² + 5x + 4 the sum is 8x + 2, degree 1, since 1 − 1 = 0.'),
            figure: { svg: picDrop, alt: q('Đặt tính P + Q: cột x² triệt tiêu, tổng 8x + 2.', 'The layout of P + Q: the x² column cancels, the sum is 8x + 2.') } },
          { id: 'po7-cells', front: q('Vì sao (x + 1)(x − 4) cần 4 ô tích?', 'Why does (x + 1)(x − 4) need four product cells?'),
            back: q('Vì mỗi hạng tử của đa thức này phải gặp từng hạng tử của đa thức kia: 2 × 2 = 4 ô.', 'Because every term of one meets every term of the other: 2 × 2 = 4 cells.'),
            figure: { svg: picAreaMN, alt: q('Lưới 4 ô của (x + 1)(x − 4).', 'The four-cell grid of (x + 1)(x − 4).') } },
          { id: 'po7-addvsmul', front: q('Số mũ xử lí khác nhau thế nào khi cộng và khi nhân?', 'How are exponents handled when adding versus multiplying?'),
            back: q('Cộng hạng tử cùng bậc thì số mũ giữ nguyên (4x² + 3x² = 7x²). Nhân thì số mũ cộng lại (4x² · 3x = 12x³).', 'Adding like terms keeps the exponent (4x² + 3x² = 7x²). Multiplying adds exponents (4x² · 3x = 12x³).'),
            figure: { svg: picExpAdd, alt: q('Bảng so sánh cộng và nhân số mũ.', 'A table comparing exponents when adding and multiplying.') } },
          { id: 'po7-gap', front: q('Đa thức khuyết x² thì khi đặt tính làm thế nào?', 'What do you do with a polynomial that has no x² term?'),
            back: q('Để một khoảng trống ở cột x², không dịch các hạng tử khác sang. Các hạng tử cùng bậc vẫn thẳng cột.', 'Leave a gap in the x² column and do not shift the other terms. Like powers stay in one column.'),
            figure: { svg: picGap, alt: q('Đặt tính E + S, ô x² của E để trống.', 'The layout of E + S with the x² cell of E left empty.') } },
          { id: 'po7-area', front: q('Ô diện tích có vẽ được cho (2x² − 5x + 4) · (x + 2) không?', 'Can area cells show (2x² − 5x + 4) · (x + 2)?'),
            back: q('Không, vì 2x² không phải một độ dài. Khi đó dùng bảng tích, mỗi ô một cặp nhân.', 'No: 2x² is not a length. Use a product table, one cell per pair instead.') },
          { id: 'po7-check', front: q('Thay x = 5 vào hai vế của (x + 1)(x − 4) = x² − 3x − 4 để làm gì?', 'Why put x = 5 into both sides of (x + 1)(x − 4) = x² − 3x − 4?'),
            back: q('Để kiểm tra: vế trái 6 · 1 = 6, vế phải 25 − 19 = 6. Khớp nhau thì phép nhân đáng tin.', 'To test it: 6 · 1 = 6 on the left and 25 − 19 = 6 on the right. Agreement makes the product trustworthy.'),
            figure: { svg: picSides, alt: q('Hai khung tại x = 5 cùng cho 6.', 'Two boxes at x = 5, both giving 6.') } },
          { id: 'po7-once', front: q('Thử một giá trị khớp có chứng minh đẳng thức đúng không?', 'Does one matching value PROVE the identity?'),
            back: q('Chưa chắc. Nó chỉ dễ bác bỏ: một giá trị lệch là đủ kết luận sai. Muốn tin, thử vài giá trị khác nhau.', 'Not necessarily. One mismatch is enough to reject it; to trust it, try several different values.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-polynomial-operations", {
 "figures": {
  "p-degdrop": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"36\" y=\"20\" width=\"328\" height=\"180\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"132\" y=\"38\" width=\"54\" height=\"82\" rx=\"8\" fill=\"#fee2e2\"/><text x=\"74\" y=\"68\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">P =</text><text x=\"159\" y=\"68\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">x²</text><text x=\"194\" y=\"68\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">+ 3x − 2</text><text x=\"74\" y=\"108\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Q =</text><text x=\"159\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">−x²</text><text x=\"194\" y=\"108\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">+ 5x + 4</text><line x1=\"68\" y1=\"130\" x2=\"332\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">P + Q = ?</text></svg>",
   "alt": {
    "vi": "Cộng đặt cột hai đa thức bậc 2, tô nền cột x² và −x² kèm dấu chấm hỏi kết quả.",
    "en": "Column addition of two quadratic polynomials highlighting the x squared column with a question mark result."
   }
  },
  "p-exp-rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nhân cùng cơ số</text><text class=\"en\" x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Same base product</text></g><text x=\"200\" y=\"94\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">x² · x³</text><rect x=\"36\" y=\"122\" width=\"144\" height=\"64\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"108\" y=\"164\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">x<tspan dy=\"-8\" font-size=\"14\">2+3</tspan></text><rect x=\"220\" y=\"122\" width=\"144\" height=\"64\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"292\" y=\"164\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">x<tspan dy=\"-8\" font-size=\"14\">2·3</tspan></text><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai thẻ so sánh phép nhân đơn thức x² · x³ thành cộng số mũ hay nhân số mũ.",
    "en": "Two cards comparing x² times x³ as adding exponents versus multiplying exponents."
   }
  },
  "a-money": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><rect x=\"34\" y=\"18\" width=\"332\" height=\"122\" rx=\"12\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"200\" y=\"50\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1)  18 000x</text><text x=\"200\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">2)  12 000(x + 5)</text><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">3)  15 000(x + 3)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"120\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Phần theo x</text><text class=\"en\" x=\"120\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">x-term</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Hệ số tự do = ?</text><text class=\"en\" x=\"284\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Constant = ?</text></g></svg>",
   "alt": {
    "vi": "Hoá đơn ba món 18 000x, 12 000(x+5) và 15 000(x+3) chỉ xuống tổng tiền.",
    "en": "Receipt of three items 18,000x, 12,000(x+5), and 15,000(x+3) totaling below."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Hà rút gọn (2x + 5) − (x − 3) thành x + 2. Con hãy thử một số x nhỏ (nối bài giá trị đa thức) để chứng tỏ Hà sai và chỉ rõ chỗ nhầm dấu.",
   "en": "Ha simplifies (2x + 5) - (x - 3) to x + 2. Without redoing it first, test one small x value to prove Ha is wrong and spot the sign error."
  },
  "points": [
   {
    "vi": "Thử x = 1: đề bài cho (2 + 5) − (1 − 3) = 7 − (−2) = 9, còn x + 2 = 3",
    "en": "At x = 1: original gives 7 - (-2) = 9, while x + 2 gives 3"
   },
   {
    "vi": "Hai kết quả 9 và 3 khác nhau nên Hà rút gọn sai",
    "en": "Because 9 and 3 differ, Ha's simplification is wrong"
   },
   {
    "vi": "Hà quên đổi dấu −3 thành +3 khi phá ngoặc có dấu trừ đằng trước (đúng là x + 8)",
    "en": "Ha forgot to flip -3 to +3 when removing parentheses after minus (correct is x + 8)"
   }
  ],
  "model": {
   "vi": "Thử x = 1: biểu thức đầu cho (2 + 5) − (1 − 3) = 7 − (−2) = 9, còn đáp số x + 2 của Hà chỉ ra 3. Vậy Hà sai vì phá ngoặc −(x − 3) quên đổi −3 thành +3; kết quả đúng là x + 8.",
   "en": "At x = 1, the original gives 7 - (-2) = 9, while Ha's x + 2 gives 3. Ha forgot to flip -3 to +3 when distributing the minus sign; the right result is x + 8."
  },
  "explain": {
   "vi": "Thay một số nhỏ như x = 1 vào đề và đáp số là cách cực nhanh để phát hiện lỗi phá ngoặc hay nhầm dấu.",
   "en": "Plugging in a small number like x = 1 into both expressions quickly catches sign and bracket mistakes."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><text x=\"200\" y=\"38\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">x = 1</text><rect x=\"18\" y=\"56\" width=\"212\" height=\"126\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><rect x=\"122\" y=\"80\" width=\"22\" height=\"30\" rx=\"5\" fill=\"#fee2e2\"/><line x1=\"124\" y1=\"111\" x2=\"142\" y2=\"111\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"118\" y=\"102\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">(2·1 + 5)</text><text x=\"133\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−</text><text x=\"148\" y=\"102\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">(1 − 3)</text><text x=\"124\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">= ?</text><rect x=\"246\" y=\"56\" width=\"136\" height=\"126\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"314\" y=\"102\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">1 + 2</text><text x=\"314\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">= 3</text></svg>",
   "alt": {
    "vi": "Hai bảng so sánh tại x = 1 giữa đề gốc và đáp số x + 2 của Hà.",
    "en": "Two comparison cards at x = 1 between the original expression and Ha answer x + 2."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
