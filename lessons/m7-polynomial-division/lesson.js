/* [Claude] m7-polynomial-division - Phép chia đa thức một biến (Toán 7 tập hai, Chương VII Bài 28, Kết nối tri thức).
 * Original text and figures. SGK pages 39–43 (pdf 40–44) used only for scope, order, terms and the written layout:
 * đặt tính chia như chia hai số (bị chia | chia, thương dưới đa thức chia, "−" bên trái mỗi tích, dư thứ nhất, dư thứ
 * hai ...), khuyết bậc để khoảng trống, dừng khi dư bằng 0 hoặc có bậc nhỏ hơn bậc của đa thức chia, thử lại A = B · Q + R.
 * Every long-division figure comes from the widget model (M.layout), so lesson pictures and the lab show the same rows.
 * Continues m7-polynomial-operations (Bài 26–27): multiplying back is how a division is checked.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-polynomial-division/long-div'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';
  var MI = M.MINUS;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function F(x, y, s, size, fill, anchor) { return T(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function L(x, y, vi, en, size, fill, anchor) { return T(x, y, vi, en, { size: size || 20, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + +x.toFixed(1) + '" y="' + +y.toFixed(1) + '" width="' + +w.toFixed(1) + '" height="' + +h.toFixed(1) +
      '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function line(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '"/>'; }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }

  /* ---------- the SGK long-division layout, drawn from M.layout (rows are <g class="ld-row" data-kind>) ---------- */
  function ldFig(A, B, stage, o) {
    o = o || {};
    var Lo = M.layout(A, B, stage), n = Lo.cols.length;
    var colW = o.colW || (n > 3 ? 58 : 72), x0 = o.x0 || 40, y0 = o.y0 || 44, rowH = o.rowH || 38, size = o.size || 21;
    var barX = x0 + n * colW + 8, right = 392;
    function cx(e) { return x0 + (Lo.cols.indexOf(e) + 0.5) * colW; }
    var s = '', y = y0;
    Lo.rows.forEach(function (r) {
      var fill = r.kind === 'product' ? BLUE : r.kind === 'rest' ? (r.last ? GREEN : PURPLE) : INK;
      s += '<g class="ld-row" data-kind="' + r.kind + '">';
      if (r.minus) s += F(x0 - 22, y - 16, MI, 22, RED);
      r.cells.forEach(function (c) { s += F(+cx(c.e).toFixed(1), y, c.text, size, fill); });
      s += '</g>';
      if (r.rule) {
        var lo = Math.min.apply(null, r.cells.map(function (c) { return cx(c.e) - colW / 2; }));
        s += line(+lo.toFixed(1), y + 11, barX - 6, y + 11, INK, 2.5);
      }
      y += rowH;
    });
    var bottom = Math.max(y - rowH + 14, y0 + rowH + 20);
    s += line(barX, y0 - 28, barX, bottom, INK, 3) + line(barX, y0 + 11, right, y0 + 11, INK, 3);
    var qx = (barX + right) / 2;
    s += F(qx, y0, Lo.divisor, size, INK);
    s += '<g class="ld-quot">' + F(qx, y0 + rowH, Lo.quotient || '?', size, Lo.quotient ? GREEN : MUTED) + '</g>';
    return { s: s, bottom: bottom, barX: barX, qx: qx, y0: y0, rowH: rowH, cx: cx, L: Lo };
  }

  var PB = M.problem('exact'), PR = M.problem('rest'), PG = M.problem('gap'), PBIG = M.problem('big');

  /* ---------- hook: a rectangle of area x² + 5x + 6, width x + 2, length unknown (to scale, side x = 2.6 squares) ---------- */
  function areaGrid(rowsT, colsT, x0, y0, u, labels) {
    var X = 2.6, s = '', y = y0;
    rowsT.forEach(function (r, ri) {
      var x = x0, hgt = (r.e ? X : r.c) * u;
      colsT.forEach(function (c, ci) {
        var w = (c.e ? X : c.c) * u;
        s += '<rect class="cell" data-label="' + labels[ri][ci] + '" x="' + +x.toFixed(1) + '" y="' + +y.toFixed(1) + '" width="' + +w.toFixed(1) + '" height="' + +hgt.toFixed(1) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
        s += F(+(x + w / 2).toFixed(1), +(y + hgt / 2 + 7).toFixed(1), labels[ri][ci], 20, INK);
        x += w;
      });
      y += hgt;
    });
    return { s: s, w: colsT.reduce(function (a, c) { return a + (c.e ? X : c.c) * u; }, 0), h: rowsT.reduce(function (a, r) { return a + (r.e ? X : r.c) * u; }, 0) };
  }
  var picHook = (function () {
    var u = 30, x0 = 92, y0 = 58;
    var g = areaGrid([{ c: 1, e: 1 }, { c: 2, e: 0 }], [{ c: 1, e: 1 }, { c: 3, e: 0 }], x0, y0, u, [['x²', '3x'], ['2x', '6']]);
    var s = F(x0 + g.w / 2, 40, '?', 30, RED) + F(x0 - 14, y0 + g.h / 2 + 8, 'x + 2', 22, PURPLE, 'end');
    s += g.s + F(200, y0 + g.h + 40, 'x² + 5x + 6', 26, INK);
    return card(s + L(200, y0 + g.h + 76, 'diện tích đã biết, tìm cạnh kia', 'area known — find the other side', 21, MUTED), y0 + g.h + 108);
  })();

  /* ---------- chain A: monomial : monomial ---------- */
  var picPow = (function () {
    var s = F(200, 40, 'x⁵ : x²', 28, PURPLE), i, bw = 52, gx = 70;
    for (i = 0; i < 5; i++) s += box(gx + i * (bw + 2), 64, bw, 44, BLUE, '#dbeafe') + F(gx + i * (bw + 2) + bw / 2, 94, 'x', 22, BLUE);
    for (i = 0; i < 2; i++) s += box(gx + i * (bw + 2), 128, bw, 44, ORANGE, '#ffedd5') + F(gx + i * (bw + 2) + bw / 2, 158, 'x', 22, ORANGE);
    for (i = 0; i < 2; i++) s += cross(gx + i * (bw + 2) + 13, 66, 1) + cross(gx + i * (bw + 2) + 13, 130, 1);
    s += line(gx - 6, 118, gx + 5 * (bw + 2) + 4, 118, INK, 3);
    s += F(200, 214, 'x⁵ : x² = x³', 28, GREEN);
    return card(s + L(200, 250, 'bớt 2 thừa số x: 5 − 2 = 3', 'cancel 2 factors of x: 5 − 2 = 3', 21, MUTED), 282);
  })();
  var picMonoRule = (function () {
    var s = F(200, 44, '10x⁵ : 2x²', 30, PURPLE);
    s += box(20, 66, 170, 64, ORANGE, '#fff7ed') + box(210, 66, 170, 64, BLUE, '#eff6ff');
    s += F(105, 108, '10 : 2 = 5', 22, ORANGE) + F(295, 108, 'x⁵ : x² = x³', 22, BLUE);
    s += L(105, 158, 'hệ số: chia', 'numbers: divide', 21, ORANGE) + L(295, 158, 'số mũ: trừ', 'powers: subtract', 21, BLUE);
    s += F(200, 222, '= 5x³', 32, GREEN);
    return card(s + F(185, 266, '2x² · 5x³ = 10x⁵', 21, MUTED) + tick(316, 246, 0.6), 290);
  })();
  var picNotDiv = (function () {
    var s = box(14, 20, 182, 160, GREEN, '#f0fdf4') + box(204, 20, 182, 160, RED, '#fef2f2');
    s += F(105, 66, '7x³ : 7x³', 22, INK) + F(105, 110, '= x⁰ = 1', 24, GREEN) + L(105, 148, 'cùng bậc → số', 'same degree', 21, GREEN);
    s += F(295, 66, 'x² : x³', 22, INK) + F(295, 110, '= ?', 24, RED) + L(295, 148, 'bậc 2 < bậc 3', 'deg 2 < deg 3', 21, RED);
    return card(s + L(200, 220, 'chia hết khi mũ bị chia ≥ mũ chia', 'divides when its power ≥ divisor\'s', 21, MUTED), 254);
  })();

  /* ---------- chain B: polynomial : monomial, term by term ---------- */
  var picTerms = (function () {
    var tops = ['8x³', MI + '4x²', '2x'], bots = ['4x²', MI + '2x', '1'], xs = [80, 200, 320];
    var s = F(200, 38, '(8x³ − 4x² + 2x) : 2x', 24, PURPLE);
    xs.forEach(function (x, i) {
      s += box(x - 52, 60, 104, 50, BLUE, '#dbeafe') + F(x, 94, tops[i], 24, i === 1 ? RED : INK);
      s += arrow(x, 116, x, 152, MUTED, 3) + F(x + 12, 142, ': 2x', 21, MUTED, 'start');
      s += box(x - 52, 160, 104, 50, GREEN, '#f0fdf4') + F(x, 194, bots[i], 24, i === 1 ? RED : GREEN);
    });
    return card(s + F(200, 252, '= 4x² − 2x + 1', 28, GREEN), 276);
  })();
  var picOne = (function () {
    var s = F(200, 40, 'x = 1', 28, PURPLE);
    s += F(200, 86, '(8 − 4 + 2) : 2 = 3', 24, INK);
    s += box(20, 108, 170, 92, GREEN, '#f0fdf4') + box(210, 108, 170, 92, RED, '#fef2f2');
    s += F(105, 144, '4x² − 2x + 1', 21, GREEN) + F(105, 182, '4 − 2 + 1 = 3', 21, GREEN);
    s += F(295, 144, '4x² − 2x', 21, RED) + F(295, 182, '4 − 2 = 2', 21, RED);
    s += tick(88, 214, 0.7) + cross(282, 214, 0.8);
    return card(s + L(200, 284, '2x : 2x = 1, không phải 0', '2x ÷ 2x = 1, not 0', 21, RED), 312);
  })();

  /* ---------- chain C: long division, exactly divisible ---------- */
  var picLD1 = (function () {
    var f = ldFig(PB.A, PB.B, 1, { y0: 60 });
    var s = f.s + L(f.qx, f.y0 + 2 * f.rowH + 14, 'x² : x = x', 'x² ÷ x = x', 21, ORANGE);
    return card(s + L(200, f.bottom + 70, 'bậc cao nhất chia bậc cao nhất', 'highest term by highest term', 21, MUTED), f.bottom + 102);
  })();
  var picLD2 = (function () {
    var f = ldFig(PB.A, PB.B, 3, { y0: 60 });
    return card(f.s + L(200, f.bottom + 44, 'nhân x(x + 2), trừ: dư 3x + 6', 'multiply x(x + 2), subtract: left 3x + 6', 21, PURPLE), f.bottom + 84);
  })();
  var picLD3 = (function () {
    var f = ldFig(PB.A, PB.B, 6, { y0: 60 });
    return card(f.s + L(200, f.bottom + 44, 'dư cuối bằng 0: phép chia hết', 'last remainder 0: exact division', 21, GREEN), f.bottom + 80);
  })();

  /* ---------- chain D: with a remainder, when to stop, gaps ---------- */
  var picRest = (function () {
    var f = ldFig(PR.A, PR.B, 6, { y0: 60 });
    return card(f.s + L(200, f.bottom + 44, 'thương 3x − 2, dư 3', 'quotient 3x − 2, remainder 3', 22, GREEN), f.bottom + 80);
  })();
  var picStop = (function () {
    var s = box(20, 18, 170, 168, GREEN, '#f0fdf4') + box(210, 18, 170, 168, BLUE, '#eff6ff');
    s += L(105, 48, 'dư', 'remainder', 21, GREEN) + F(105, 118, '3', 36, GREEN) + L(105, 150, 'bậc 0', 'degree 0', 21, GREEN);
    s += L(295, 48, 'đa thức chia', 'divisor', 21, BLUE) + F(295, 116, '2x − 1', 28, BLUE) + L(295, 150, 'bậc 1', 'degree 1', 21, BLUE);
    s += F(200, 230, '0 < 1', 32, ORANGE);
    return card(s + L(200, 268, 'bậc dư nhỏ hơn: dừng', 'smaller degree: stop', 22, ORANGE), 302);
  })();
  var picGap = (function () {
    var f = ldFig(PG.A, PG.B, 9, { y0: 60, rowH: 34, x0: 30, colW: 56, size: 19 });
    var s = f.s + box(f.cx(2) - 23, 34, 46, 36, RED, 'none', true) + box(f.cx(1) - 23, 34, 46, 36, RED, 'none', true);
    return card(s + L(200, f.bottom + 40, 'x³ − 1 khuyết x² và x: để trống', 'x³ − 1 has no x² or x: leave gaps', 21, RED), f.bottom + 78);
  })();

  /* ---------- chain E: checking A = B · Q + R ---------- */
  var picCheck = (function () {
    var s = F(200, 40, 'A = B · Q + R', 30, PURPLE);
    s += F(200, 92, '(2x − 1)(3x − 2) + 3', 24, INK);
    s += F(200, 136, '= 6x² − 7x + 2 + 3', 24, BLUE);
    s += F(200, 182, '= 6x² − 7x + 5', 28, GREEN) + tick(330, 160, 0.7);
    return card(s + L(200, 224, 'nhân lại, cộng dư: ra đúng A', 'multiply back, add remainder: get A', 21, MUTED), 258);
  })();
  var picCheckX = (function () {
    var xs = [0, 1, 2], d = M.divide(PR.A, PR.B), s = F(200, 34, 'A = 6x² − 7x + 5', 21, INK), y = 64;
    s += F(155, y, 'A', 21, MUTED) + F(285, y, '(2x − 1)(3x − 2) + 3', 18, MUTED);
    xs.forEach(function (x, i) {
      var r = M.checkAt(PR.A, PR.B, d.q, d.r, x), yy = 104 + i * 48;
      s += '<g class="chk-row" data-x="' + x + '" data-lhs="' + r.lhs + '" data-rhs="' + r.rhs + '">' + box(30, yy - 30, 340, 42, GREEN, '#f0fdf4') +
        F(44, yy, 'x = ' + x, 21, INK, 'start') + F(155, yy, M.num(r.lhs), 22, INK) + F(215, yy, '=', 22, GREEN) + F(285, yy, M.num(r.rhs), 22, INK) + '</g>';
    });
    return card(s + L(200, 270, 'mọi giá trị x đều khớp', 'every value of x agrees', 21, GREEN), 302);
  })();

  /* ---------- questions' figures ---------- */
  var figLongQ = (function () {
    var f = ldFig(PR.A, PR.B, 0, { y0: 60 });
    return card(f.s + L(200, f.bottom + 44, 'hạng tử đầu của thương?', 'first term of the quotient?', 21, MUTED), f.bottom + 82);
  })();
  var figSubErr = (function () {
    var s = F(200, 40, '6x² − 7x + 5', 26, INK) + F(70, 84, MI, 26, RED) + F(200, 84, '6x² − 3x', 26, BLUE);
    s += line(110, 100, 300, 100, INK, 3) + F(200, 138, MI + '10x + 5', 26, RED) + cross(300, 116, 0.8);
    return card(s + F(200, 186, MI + '7x − (−3x) = ?', 24, PURPLE), 212);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, l1, l2) {
      var line1 = Array.isArray(l1) ? L(x + 92, y + 92, l1[0], l1[1], 18, INK) : F(x + 92, y + 96, l1, 19, INK);
      return box(x, y, 184, 150, stroke, '#fff') + L(x + 92, y + 32, title[0], title[1], 20, stroke) + line1 + F(x + 92, y + 138, l2, 18, stroke);
    }
    var s = '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="480" rx="16" fill="#f8fafc"/>';
    s += box(70, 14, 260, 70, PURPLE, '#faf5ff') + F(200, 60, 'A = B · Q + R', 30, PURPLE);
    s += '<path d="M150,84 L104,160 M250,84 L296,160 M170,84 L104,318 M230,84 L296,318" stroke="#a78bfa" stroke-width="3" fill="none"/>';
    s += cell(10, 160, ORANGE, ['Đơn thức', 'Monomials'], '10x⁵ : 2x²', '= 5x³');
    s += cell(206, 160, BLUE, ['Từng hạng tử', 'Term by term'], '8x³ : 2x = 4x²', '2x : 2x = 1');
    s += cell(10, 318, GREEN, ['Đặt tính chia', 'Long division'], 'x² + 5x + 6', '= (x+2)(x+3)');
    s += cell(206, 318, RED, ['Dừng, thử lại', 'Stop & check'], ['bậc R < bậc B', 'deg R < deg B'], 'x = 2: 15 = 15');
    return s + '</svg>';
  })();

  /* ---------- apply figures ---------- */
  var figWall = (function () {
    var s = box(70, 40, 260, 110, ORANGE, '#ffedd5') + F(200, 104, '6x³ + 4x²', 28, ORANGE);
    s += F(56, 102, '2x', 24, PURPLE, 'end') + F(200, 178, '?', 30, RED);
    return card(s + L(200, 212, 'diện tích (dm²), chiều cao 2x dm', 'area (dm²), height 2x dm', 20, MUTED), 244);
  })();
  /* x = 4: x² + 3x + 5 = 33 sweets for x + 1 = 5 friends; each gets x + 2 = 6, 3 are left */
  var CANDY = { x: 4, n: 33, kids: 5, each: 6, left: 3 };
  var figCandy = (function () {
    var s = L(200, 34, 'x = 4: 33 viên kẹo, 5 bạn', 'x = 4: 33 sweets, 5 friends', 22, PURPLE);
    var k, i, n = 0;
    for (k = 0; k < CANDY.kids; k++) {
      var gx = 18 + k * 74;
      s += box(gx, 70, 64, 108, BLUE, '#eff6ff');
      for (i = 0; i < CANDY.each; i++) { s += '<circle class="sweet" cx="' + (gx + 18 + (i % 2) * 28) + '" cy="' + (90 + Math.floor(i / 2) * 32) + '" r="11" fill="#f472b6"/>'; n++; }
    }
    for (i = 0; i < CANDY.left; i++) { s += '<circle class="sweet left" cx="' + (156 + i * 30) + '" cy="214" r="11" fill="#f59e0b"/>'; n++; }
    return card(s + L(200, 262, 'mỗi bạn 6 viên, còn thừa 3 viên', 'each gets 6, and 3 are left over', 21, MUTED), 294);
  })();
  var figTiles = (function () {
    var u = 26, x0 = 96, y0 = 60;
    var g = areaGrid([{ c: 1, e: 1 }, { c: 3, e: 0 }], [{ c: 1, e: 1 }, { c: 4, e: 0 }], x0, y0, u, [['x²', '4x'], ['3x', '12']]);
    var s = F(x0 + g.w / 2, 44, '?', 28, RED) + F(x0 - 14, y0 + g.h / 2 + 8, 'x + 3', 22, PURPLE, 'end');
    return card(s + g.s + F(200, y0 + g.h + 38, 'x² + 7x + 12', 26, INK), y0 + g.h + 64);
  })();

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 7 unit 6, CC BY 4.0: the area model used in reverse; words and pictures our own) ---------- */
  /** 2 × 2 area grid to scale: side x = X units, u px per unit; cols/rows = constants after x; cells[r][c] = { t, fill, stroke, dash }. */
  function revGrid(x0, y0, u, X, cols, rows, cells) {
    var ws = [X * u, cols * u], hs = [X * u, rows * u], s = '', y = y0;
    for (var r = 0; r < 2; r++) {
      var x = x0;
      for (var c = 0; c < 2; c++) {
        var k = cells[r][c];
        s += '<rect class="rg-cell" data-label="' + k.t + '" x="' + +x.toFixed(1) + '" y="' + +y.toFixed(1) + '" width="' + +ws[c].toFixed(1) + '" height="' + +hs[r].toFixed(1) + '" fill="' + k.fill + '" stroke="' + k.stroke + '" stroke-width="2.5"' + (k.dash ? ' stroke-dasharray="7 5"' : '') + '/>';
        s += F(+(x + ws[c] / 2).toFixed(1), +(y + hs[r] / 2 + 7).toFixed(1), k.t, 20, k.color || INK);
        x += ws[c];
      }
      y += hs[r];
    }
    return { s: s, ws: ws, hs: hs };
  }
  /* why: (x² + 5x + 6) : (x + 2) read off the grid, 28 px per unit, x = 2.6 units */
  var picAreaReverse = (function () {
    var x0 = 120, y0 = 42, B = { fill: '#dbeafe', stroke: BLUE }, G = { fill: '#dcfce7', stroke: GREEN };
    var g = revGrid(x0, y0, 28, 2.6, 3, 2, [[{ t: 'x²', fill: B.fill, stroke: B.stroke }, { t: '3x', fill: G.fill, stroke: G.stroke }],
      [{ t: '2x', fill: B.fill, stroke: B.stroke }, { t: '6', fill: G.fill, stroke: G.stroke }]]);
    var s = g.s + F(x0 - 12, y0 + g.hs[0] / 2 + 7, 'x', 20, PURPLE, 'end') + F(x0 - 12, y0 + g.hs[0] + g.hs[1] / 2 + 7, '+2', 20, PURPLE, 'end');
    s += F(x0 + g.ws[0] / 2, y0 - 12, 'x', 20, BLUE) + F(x0 + g.ws[0] + g.ws[1] / 2, y0 - 12, '+3', 20, GREEN);
    return card(s + F(200, 202, '(x² + 5x + 6) : (x + 2) = x + 3', 21, INK), 220);
  })();
  /* check: x² + 7x + 10 with side x + 2, 24 px per unit, x = 2.5 units; column 2 left blank */
  var figAreaSide = (function () {
    var x0 = 110, y0 = 54, B = '#dbeafe', Q = { t: '?', fill: '#fff7ed', stroke: ORANGE, dash: true, color: RED };
    var g = revGrid(x0, y0, 24, 2.5, 5, 2, [[{ t: 'x²', fill: B, stroke: BLUE }, Q], [{ t: '2x', fill: B, stroke: BLUE }, Q]]);
    var s = g.s + F(x0 - 12, y0 + g.hs[0] / 2 + 7, 'x', 20, PURPLE, 'end') + F(x0 - 12, y0 + g.hs[0] + g.hs[1] / 2 + 7, '+2', 20, PURPLE, 'end');
    s += F(x0 + g.ws[0] / 2, y0 - 12, 'x', 20, BLUE) + F(x0 + g.ws[0] + g.ws[1] / 2, y0 - 12, '?', 20, RED);
    return card(s + F(200, 198, 'S = x² + 7x + 10', 21, INK), 220);
  })();
  /* apply: a yard of area x² + 8x + 15, length x + 5, width unknown */
  var figYard = (function () {
    var s = box(76, 52, 248, 110, GREEN, '#dcfce7') + F(200, 114, 'S = x² + 8x + 15', 21, INK);
    s += F(200, 40, 'x + 5 (m)', 21, BLUE) + F(66, 114, '? (m)', 21, RED, 'end');
    return card(s, 190);
  })();
  /* apply: the a-tiles rectangle (to scale, 20 px per unit, x = 2.6) plus 2 loose tiles */
  var figTilesRem = (function () {
    var x0 = 80, y0 = 56, C = { fill: '#dbeafe', stroke: BLUE };
    var g = revGrid(x0, y0, 20, 2.6, 4, 3, [[{ t: 'x²', fill: C.fill, stroke: C.stroke }, { t: '4x', fill: C.fill, stroke: C.stroke }],
      [{ t: '3x', fill: C.fill, stroke: C.stroke }, { t: '12', fill: C.fill, stroke: C.stroke }]]);
    var s = g.s + F(x0 - 10, y0 + (g.hs[0] + g.hs[1]) / 2 + 7, 'x + 3', 20, PURPLE, 'end') + F(x0 + (g.ws[0] + g.ws[1]) / 2, y0 - 14, 'x + 4', 20, PURPLE);
    s += '<rect class="extra-tile" x="266" y="96" width="30" height="30" rx="4" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      '<rect class="extra-tile" x="306" y="96" width="30" height="30" rx="4" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += L(301, 154, 'thêm 2 viên', '+2 tiles', 20, ORANGE);
    return card(s + F(200, 210, 'x² + 7x + 14', 22, INK), 232);
  })();

  KL.registerLesson({
    id: 'm7-polynomial-division',
    version: 3,
    minutes: 35,
    summary: q('Đặt tính chia đa thức một biến theo bậc giảm dần: chia hạng tử bậc cao nhất, nhân ngược, trừ dần đến khi dừng và kiểm tra A = B · Q + R.',
      'Divide single-variable polynomials by descending degree: divide leading terms, multiply back, subtract until done, and check A = B · Q + R.'),

    terms: [
      { vi: 'đa thức bị chia', en: 'dividend', note: q('đa thức đem chia, viết bên trái khi đặt tính', 'the polynomial being divided, written on the left') },
      { vi: 'đa thức chia', en: 'divisor', note: q('đa thức con chia cho, viết bên phải; khác đa thức không', 'the polynomial you divide by, on the right; never the zero polynomial') },
      { vi: 'thương', en: 'quotient', note: q('kết quả viết dưới đa thức chia', 'the result written under the divisor') },
      { vi: 'dư', en: 'remainder', note: q('phần còn lại cuối cùng: bằng 0 hoặc có bậc nhỏ hơn bậc đa thức chia', 'what is left at the end: 0 or of smaller degree than the divisor') },
      { vi: 'phép chia hết', en: 'exact division', note: q('phép chia có dư bằng 0, tức A = B · Q', 'a division with remainder 0, so A = B · Q') },
      { vi: 'phép chia có dư', en: 'division with a remainder', note: q('phép chia có dư R khác 0, A = B · Q + R', 'a division with a non-zero remainder R, A = B · Q + R') },
      { vi: 'đặt tính chia', en: 'long division layout', note: q('viết phép chia theo cột bậc như chia hai số tự nhiên', 'setting out the division in degree columns, like dividing whole numbers') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chia đa thức có dư: khi nào dừng, viết A = B · Q + R', en: 'Division with remainder: when to stop, A = B · Q + R' },
        url: 'https://www.youtube.com/watch?v=J5pBdk2WL-g' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đặt tính chia đa thức từng bước', en: 'Long division of polynomials, step by step' },
        url: 'https://www.youtube.com/watch?v=hHbvEh7jB1I' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: sắp xếp rồi chia hai đa thức', en: 'Cartoon: order the terms, then divide' },
        url: 'https://www.youtube.com/watch?v=n3PEDmIvGIw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia đa thức kiểu chia dài (tiếng Anh)', 'Polynomial long division (English)'),
        url: search('polynomial long division') }
    ],

    steps: {
      hook: {
        scenario: q('Một tấm thảm hình chữ nhật có diện tích x² + 5x + 6 (m²) và chiều rộng x + 2 (m). Chị Vân muốn biết chiều dài, nhưng chưa biết x bằng bao nhiêu.',
          'A rectangular rug has area x² + 5x + 6 (m²) and width x + 2 (m). Van wants the length, but nobody knows what x is.'),
        figure: { svg: picHook, alt: q('Hình chữ nhật chia 4 ô x², 3x, 2x, 6, vẽ đúng tỉ lệ với cạnh x dài 2,6 ô. Cạnh trái ghi x + 2, cạnh trên ghi dấu hỏi, dưới ghi x² + 5x + 6.',
          'A rectangle split into cells x², 3x, 2x, 6, drawn to scale with side x 2.6 squares long. The left side reads x + 2, the top side a question mark, below it x² + 5x + 6.') },
        prompt: q('Chiều dài tấm thảm là bao nhiêu?', 'How long is the rug?'),
        options: [
          { text: q('x + 3 (m), vì (x + 2)(x + 3) = x² + 5x + 6', 'x + 3 (m), as (x + 2)(x + 3) = x² + 5x + 6') },
          { text: q('x² + 4x + 4 (m), lấy diện tích trừ chiều rộng', 'x² + 4x + 4 (m), taking area minus the width') },
          { text: q('Không tìm được chiều dài vì chưa biết x', 'Cannot find the length without knowing x') }
        ],
        answer: 0,
        reveal: q('Chiều dài = diện tích : chiều rộng, nên ta cần (x² + 5x + 6) : (x + 2). Chia đa thức làm giống chia số và được x + 3.\nThử lại: (x + 2)(x + 3) = x² + 5x + 6. Không cần biết x vẫn tìm được chiều dài.',
          'Length = area ÷ width, so we need (x² + 5x + 6) ÷ (x + 2). Polynomials divide like numbers, giving x + 3.\nCheck: (x + 2)(x + 3) = x² + 5x + 6. The length is found without knowing x.')
      },

      explore: {
        intro: q('Đặt tính như chia số. Mỗi lượt con **đoán** hạng tử tiếp theo của thương, rồi bấm **Nhân** và **Trừ** để máy làm cùng. Làm xong thì chọn vài giá trị x để thử lại.',
          'Set it out like dividing numbers. Each round you **predict** the next quotient term, then press **Multiply** and **Subtract**. When done, pick some values of x to check.'),
        widget: 'm7-polynomial-division/long-div',
        tasks: [
          { id: 'exact', auto: true, text: q('Chia (x² + 5x + 6) : (x + 2) đến cuối. Dư cuối cùng bằng mấy?', 'Finish (x² + 5x + 6) ÷ (x + 2). What is the last remainder?') },
          { id: 'rest', auto: true, text: q('Chia (6x² − 7x + 5) : (2x − 1). Vì sao máy bảo dừng khi chưa hết?', 'Divide (6x² − 7x + 5) ÷ (2x − 1). Why does it stop before reaching 0?') },
          { id: 'gap', auto: true, text: q('Chia (x³ − 1) : (x − 1). Hai cột x² và x của đa thức bị chia để trống ra sao?', 'Divide (x³ − 1) ÷ (x − 1). How are the empty x² and x columns shown?') },
          { id: 'check', auto: true, text: q('Làm xong một phép chia, thử lại ở hai giá trị x: A có bằng B · Q + R không?', 'After a division, check two values of x: is A equal to B · Q + R?') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Chia đơn thức cho đơn thức', 'A monomial divided by a monomial'), items: [
            { svg: picPow, alt: q('Năm ô x ở hàng trên, hai ô x ở hàng dưới; hai cặp ô bị gạch. Còn lại ba ô: x⁵ : x² = x³.', 'Five x boxes on top, two x boxes below; two pairs are crossed out. Three are left: x⁵ ÷ x² = x³.'),
              text: q('x⁵ có năm thừa số x. Chia cho x² là bớt hai thừa số, còn x³.', 'x⁵ has five factors of x. Dividing by x² removes two, leaving x³.') },
            { svg: picMonoRule, alt: q('10x⁵ : 2x²: hệ số 10 : 2 = 5, luỹ thừa x⁵ : x² = x³, kết quả 5x³; thử lại 2x² · 5x³ = 10x⁵.', '10x⁵ ÷ 2x²: coefficients 10 ÷ 2 = 5, powers x⁵ ÷ x² = x³, result 5x³; check 2x² · 5x³ = 10x⁵.'),
              text: q('Hệ số thì chia, số mũ thì trừ: 10x⁵ : 2x² = 5x³. Nhân lại để thử.', 'Divide the coefficients, subtract the exponents: 10x⁵ ÷ 2x² = 5x³. Multiply back to check.') },
            { svg: picNotDiv, alt: q('Khung xanh: 7x³ : 7x³ = x⁰ = 1. Khung đỏ: x² : x³ không ra đơn thức vì bậc 2 nhỏ hơn bậc 3.', 'Green box: 7x³ ÷ 7x³ = x⁰ = 1. Red box: x² ÷ x³ is not a monomial because degree 2 is less than 3.'),
              text: q('Cùng bậc thì thương là một số. Số mũ bị chia nhỏ hơn thì không chia hết.', 'Same degree gives a number. A smaller exponent on top does not divide.') }
          ] },
          { type: 'check', question: { id: 'c-mono', type: 'mcq',
            prompt: q('18x⁶ : 6x² bằng bao nhiêu?', 'What is 18x⁶ ÷ 6x²?'),
            options: [
              { text: q('3x⁴', '3x⁴'), correct: true, feedback: q('Đúng. 18 : 6 = 3 và 6 − 2 = 4. Thử lại: 6x² · 3x⁴ = 18x⁶.', 'Right. 18 ÷ 6 = 3 and 6 − 2 = 4. Check: 6x² · 3x⁴ = 18x⁶.') },
              { text: q('3x³', '3x³'), feedback: q('Con lấy số mũ chia nhau, 6 : 2 = 3. Khi chia luỹ thừa thì trừ số mũ: 6 − 2 = 4.', 'You divided the exponents, 6 ÷ 2 = 3. Dividing powers subtracts them: 6 − 2 = 4.') },
              { text: q('12x⁴', '12x⁴'), feedback: q('Con lấy 18 − 6. Hệ số phải chia: 18 : 6 = 3.', 'You did 18 − 6. Coefficients are divided: 18 ÷ 6 = 3.') },
              { text: q('3x⁸', '3x⁸'), feedback: q('Cộng số mũ là phép nhân. Thử lại: 6x² · 3x⁸ = 18x¹⁰, không phải 18x⁶.', 'Adding exponents is for multiplying. Check: 6x² · 3x⁸ = 18x¹⁰, not 18x⁶.') }
            ],
            explain: q('axᵐ : bxⁿ = (a : b)xᵐ⁻ⁿ khi m ≥ n. Nhân thương với số chia phải ra số bị chia.', 'axᵐ ÷ bxⁿ = (a ÷ b)xᵐ⁻ⁿ when m ≥ n. Quotient times divisor must give back the dividend.') } },
          { type: 'chain', title: q('Chia đa thức cho đơn thức', 'A polynomial divided by a monomial'), items: [
            { svg: picTerms, alt: q('Ba ô 8x³, −4x², 2x, mỗi ô có mũi tên “: 2x” xuống ô 4x², −2x, 1. Kết quả 4x² − 2x + 1.', 'Three boxes 8x³, −4x², 2x, each with an arrow “: 2x” down to 4x², −2x, 1. Result 4x² − 2x + 1.'),
              text: q('Chia từng hạng tử cho 2x rồi cộng lại. Dấu của mỗi hạng tử đi theo nó.', 'Divide every term by 2x, then add. Each term keeps its own sign.') },
            { svg: picOne, alt: q('Tại x = 1: (8 − 4 + 2) : 2 = 3. Đáp 4x² − 2x + 1 cho 3, đúng; đáp 4x² − 2x cho 2, sai.', 'At x = 1: (8 − 4 + 2) ÷ 2 = 3. The answer 4x² − 2x + 1 gives 3, right; 4x² − 2x gives 2, wrong.'),
              text: q('2x : 2x = 1 chứ không mất đi. Thử x = 1 là thấy ngay.', '2x ÷ 2x is 1, it does not vanish. Try x = 1 to see it.') }
          ] },
          { type: 'check', question: { id: 'c-poly-mono', type: 'mcq',
            prompt: q('(9x³ − 6x² + 3x) : 3x bằng đa thức nào?', 'Which polynomial is (9x³ − 6x² + 3x) ÷ 3x?'),
            options: [
              { text: q('3x² − 2x + 1', '3x² − 2x + 1'), correct: true, feedback: q('Đúng. 9x³ : 3x = 3x², −6x² : 3x = −2x, 3x : 3x = 1.', 'Right. 9x³ ÷ 3x = 3x², −6x² ÷ 3x = −2x, 3x ÷ 3x = 1.') },
              { text: q('3x² − 2x', '3x² − 2x'), feedback: q('Con bỏ sót hạng tử cuối. 3x : 3x = 1, không phải 0.', 'You dropped the last term. 3x ÷ 3x = 1, not 0.') },
              { text: q('3x² + 2x + 1', '3x² + 2x + 1'), feedback: q('Con làm mất dấu trừ. −6x² : 3x = −2x, dấu trừ vẫn còn.', 'You lost the minus. −6x² ÷ 3x = −2x, the minus stays.') },
              { text: q('3x³ − 2x² + x', '3x³ − 2x² + x'), feedback: q('Con mới chia hệ số mà quên trừ số mũ đi 1.', 'You divided the coefficients but forgot to take 1 off each exponent.') }
            ],
            explain: q('Chia đa thức cho đơn thức: chia từng hạng tử, giữ dấu, rồi cộng các kết quả.', 'Polynomial by monomial: divide each term, keep its sign, add the results.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chia thì chia luôn số mũ”** và **“hạng tử chia hết thành 0”** đều sai. 18x⁶ : 6x² = 3x⁴ vì 6 − 2 = 4; còn 3x : 3x = 1. Nhân thương với số chia để thử lại.',
            '**“Divide the exponents too”** and **“a term that divides fully becomes 0”** are both wrong. 18x⁶ ÷ 6x² = 3x⁴ since 6 − 2 = 4, and 3x ÷ 3x = 1. Multiply back to check.') },
          { type: 'chain', title: q('Đặt tính chia như chia số', 'Long division, like with numbers'), items: [
            { svg: picLD1, alt: q('Đặt tính: x² + 5x + 6 bên trái, vạch đứng, x + 2 bên phải, dưới có gạch ngang và thương x. Ghi chú x² : x = x.', 'Layout: x² + 5x + 6 on the left, a vertical bar, x + 2 on the right with a rule under it and the quotient x. Note: x² ÷ x = x.'),
              text: q('Viết như chia số. Lấy hạng tử cao nhất x² chia cho x, được x, ghi vào thương.', 'Write it like a number division. Divide the top term x² by x: x goes into the quotient.') },
            { svg: picLD2, alt: q('Dưới x² + 5x + 6 có dấu trừ và dòng x² + 2x, gạch ngang, rồi dư thứ nhất 3x + 6.', 'Under x² + 5x + 6: a minus sign and the row x² + 2x, a rule, then the first remainder 3x + 6.'),
              text: q('Nhân x với cả x + 2, viết thẳng cột theo bậc, rồi trừ. Hạng tử x² mất, còn 3x + 6.', 'Multiply x by all of x + 2, line it up by degree, subtract. The x² goes; 3x + 6 is left.') },
            { svg: picLD3, alt: q('Phép chia hoàn chỉnh: thương x + 3; lần trừ thứ hai 3x + 6 trừ 3x + 6 được 0.', 'The full division: quotient x + 3; the second subtraction 3x + 6 minus 3x + 6 gives 0.'),
              text: q('Lặp lại với 3x + 6: 3x : x = 3. Dư cuối bằng 0, thương là x + 3.', 'Repeat with 3x + 6: 3x ÷ x = 3. The last remainder is 0; the quotient is x + 3.') }
          ] },
          { type: 'figure', svg: picAreaReverse,
            alt: q('Lưới diện tích 2 × 2 đúng tỉ lệ dùng ngược cho (x² + 5x + 6) : (x + 2): điền x², 2x, 3x, 6 để tìm cạnh trên x + 3.', 'A proportional 2 × 2 area grid used in reverse for (x² + 5x + 6) ÷ (x + 2), filling x², 2x, 3x, 6 to find top side x + 3.'),
            caption: q('Lưới diện tích ngược: ô x² cho cạnh x, suy ra ô 2x; phần dư 3x + 6 cho cạnh +3, dư 0.', 'Reversing the area grid: cell x² gives top side x and cell 2x; the remaining 3x + 6 gives +3, with remainder 0.') },
          { type: 'check', question: { id: 'c-long-first', type: 'mcq',
            prompt: q('Chia 6x² − 7x + 5 cho 2x − 1. Hạng tử đầu tiên của thương là gì?', 'Divide 6x² − 7x + 5 by 2x − 1. What is the first term of the quotient?'),
            figure: { svg: figLongQ, alt: q('Đặt tính 6x² − 7x + 5 chia 2x − 1, thương còn để dấu hỏi.', 'The layout of 6x² − 7x + 5 divided by 2x − 1, the quotient still a question mark.') },
            options: [
              { text: q('3x', '3x'), correct: true, feedback: q('Đúng. 6x² : 2x = 3x. Nhân lại: 3x · 2x = 6x² khử được hạng tử đầu.', 'Right. 6x² ÷ 2x = 3x. Multiplying back, 3x · 2x = 6x² cancels the top term.') },
              { text: q('3x³', '3x³'), feedback: q('Con cộng số mũ rồi. Khi chia luỹ thừa cùng cơ số thì trừ số mũ: 2 − 1 = 1.', 'You added the exponents. When dividing powers with the same base, subtract the exponents: 2 − 1 = 1.') },
              { text: q('4x', '4x'), feedback: q('Con lấy 6 − 2. Hệ số phải chia: 6 : 2 = 3.', 'You did 6 − 2. Coefficients are divided: 6 ÷ 2 = 3.') },
              { text: q('−7x', '−7x'), feedback: q('Luôn bắt đầu từ hạng tử bậc cao nhất, 6x², không lấy hạng tử giữa.', 'Always start from the highest term, 6x², not a middle one.') }
            ],
            explain: q('Mỗi bước: hạng tử cao nhất của phần còn lại chia cho hạng tử cao nhất của đa thức chia.', 'Each step: the top term of what is left divided by the top term of the divisor.') } },
          { type: 'check', question: { id: 'm7-pd-chk-area-side', type: 'mcq',
            prompt: q('Hình chữ nhật có diện tích x² + 7x + 10, một cạnh là x + 2. Dùng lưới ngược (cột đầu đã điền x² và 2x), cạnh còn lại là gì?', 'A rectangle has area x² + 7x + 10 and one side x + 2. Using the reverse area grid (first column filled with x² and 2x), what is the other side?'),
            figure: { svg: figAreaSide, alt: q('Lưới diện tích 2 × 2 cho x² + 7x + 10 với cạnh trái x + 2, cột đầu điền x² và 2x, cột hai để trống có dấu hỏi ở cả hai ô và cạnh trên.', 'A proportional 2 × 2 area grid for x² + 7x + 10 with left side x + 2, first column x² and 2x, and second column blank with question marks.') },
            options: [
              { text: q('x + 5', 'x + 5'), correct: true, feedback: q('Đúng. Phần còn lại là (7x − 2x) + 10 = 5x + 10; chia cho x + 2 được +5, thử lại 2 · 5 = 10.', 'Right. What remains is (7x − 2x) + 10 = 5x + 10; dividing by x + 2 gives +5, and 2 · 5 = 10 checks out.') },
              { text: q('x + 7', 'x + 7'), feedback: q('Con lấy luôn 7x mà quên trừ ô 2x đã nằm ở cột đầu. 7x − 2x chỉ còn 5x.', 'You used 7x without subtracting the 2x already in the first column. 7x − 2x leaves 5x.') },
              { text: q('x + 10', 'x + 10'), feedback: q('Thử lại: (x + 2)(x + 10) = x² + 12x + 20, lớn hơn diện tích x² + 7x + 10.', 'Check: (x + 2)(x + 10) = x² + 12x + 20, larger than the area x² + 7x + 10.') }
            ],
            explain: q('Cột 1 chiếm x² + 2x, còn lại 5x + 10 ở cột 2. Vì 5x : x = 5 và 2 · 5 = 10, cạnh còn lại là x + 5.', 'Column 1 holds x² + 2x, leaving 5x + 10 for column 2. Since 5x ÷ x = 5 and 2 · 5 = 10, the other side is x + 5.') } },
          { type: 'chain', title: q('Phép chia có dư: biết lúc dừng', 'Division with a remainder: when to stop'), items: [
            { svg: picRest, alt: q('Đặt tính 6x² − 7x + 5 chia 2x − 1: trừ 6x² − 3x được −4x + 5, trừ −4x + 2 được 3. Thương 3x − 2, dư 3.', 'Layout of 6x² − 7x + 5 by 2x − 1: subtract 6x² − 3x to get −4x + 5, subtract −4x + 2 to get 3. Quotient 3x − 2, remainder 3.'),
              text: q('Làm tiếp như trên thì còn lại 3. Thương là 3x − 2, dư là 3.', 'Carry on the same way and 3 is left. The quotient is 3x − 2, the remainder 3.') },
            { svg: picStop, alt: q('Khung dư: 3, bậc 0. Khung đa thức chia: 2x − 1, bậc 1. Giữa ghi 0 < 1, bậc dư nhỏ hơn thì dừng.', 'Remainder box: 3, degree 0. Divisor box: 2x − 1, degree 1. Between them 0 < 1: a smaller degree means stop.'),
              text: q('Dư có bậc nhỏ hơn bậc của đa thức chia thì dừng. Dư không cần bằng 0.', 'Stop when the remainder has a smaller degree than the divisor. It need not be 0.') },
            { svg: picGap, alt: q('Đặt tính x³ − 1 chia x − 1: hai cột x² và x của dòng đầu để trống, viền đỏ nét đứt. Thương x² + x + 1, dư 0.', 'Layout of x³ − 1 by x − 1: the x² and x columns of the first row are empty, boxed in red dashes. Quotient x² + x + 1, remainder 0.'),
              text: q('Đa thức bị chia khuyết bậc nào thì để trống cột đó, các hạng tử vẫn thẳng cột.', 'If the dividend misses a degree, leave that column empty; terms stay in their columns.') }
          ] },
          { type: 'chain', title: q('Thử lại: A = B · Q + R', 'Check: A = B · Q + R'), items: [
            { svg: picCheck, alt: q('(2x − 1)(3x − 2) + 3 = 6x² − 7x + 2 + 3 = 6x² − 7x + 5, có dấu tích xanh.', '(2x − 1)(3x − 2) + 3 = 6x² − 7x + 2 + 3 = 6x² − 7x + 5, with a green tick.'),
              text: q('Nhân đa thức chia với thương rồi cộng dư, phải ra đúng đa thức bị chia.', 'Multiply the divisor by the quotient and add the remainder: you must get the dividend.') },
            { svg: picCheckX, alt: q('Bảng thử: x = 0 được 5 = 5; x = 1 được 4 = 4; x = 2 được 15 = 15.', 'Check table: x = 0 gives 5 = 5; x = 1 gives 4 = 4; x = 2 gives 15 = 15.'),
              text: q('Hoặc thay vài giá trị x vào hai vế: hai bên phải luôn bằng nhau.', 'Or put a few values of x into both sides: they must always agree.') }
          ] },
          { type: 'check', question: { id: 'c-check-div', type: 'mcq',
            prompt: q('Bình chia 2x² + 5x − 1 cho x + 3, được thương 2x − 1 và dư 4. Thử x = 0 thì thấy gì?', 'Binh divides 2x² + 5x − 1 by x + 3 and gets quotient 2x − 1, remainder 4. What does x = 0 show?'),
            options: [
              { text: q('A = −1 còn B · Q + R = 1: Bình chia sai', 'A = −1 while B · Q + R = 1, so Binh is wrong'), correct: true, feedback: q('Đúng. 3 · (−1) + 4 = 1 khác −1. Dư đúng là 2, vì 3 · (−1) + 2 = −1.', 'Right. 3 · (−1) + 4 = 1, not −1. The true remainder is 2, since 3 · (−1) + 2 = −1.') },
              { text: q('Hai bên cùng bằng −1 nên Bình đã chia đúng', 'Both sides give −1, so Binh divided accurately'), feedback: q('Con quên cộng dư 4. B · Q + R = 3 · (−1) + 4 = 1.', 'You forgot to add the remainder 4. B · Q + R = 3 · (−1) + 4 = 1.') },
              { text: q('Không thử được bằng x = 0 vì có số dư', 'Cannot check because there is a remainder'), feedback: q('Thử được: chỉ cần cộng thêm dư, A = B · Q + R.', 'It can: just add the remainder, A = B · Q + R.') }
            ],
            explain: q('Một giá trị x làm hai vế lệch nhau là đủ biết phép chia sai.', 'One value of x where the sides differ is enough to show the division is wrong.') } },
          { type: 'callout', kind: 'myth', text: q('**“Phải chia đến khi dư bằng 0.”** Sai. Dư 3 chia cho 2x − 1 không ra đơn thức, nên dừng khi bậc dư nhỏ hơn bậc đa thức chia. Dư khác 0 là phép chia có dư, vẫn đúng.',
            '**“Keep dividing until the remainder is 0.”** Wrong. 3 divided by 2x − 1 is no monomial, so stop when the remainder\'s degree is below the divisor\'s. A non-zero remainder is fine.') },
          { type: 'callout', kind: 'myth', text: q('**“Trừ một dòng chỉ cần trừ hạng tử đầu.”** Sai. Trừ cả dòng tích nên mọi dấu đều đổi: −7x − (−3x) = −4x. Quên đổi dấu thì thương và dư sai theo.',
            '**“Only the first term is subtracted.”** Wrong. The whole product row is subtracted, so every sign flips: −7x − (−3x) = −4x. A missed flip spoils the quotient and remainder.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: giữa trên là A = B · Q + R, nối bốn ô: Đơn thức (10x⁵ : 2x² = 5x³), Chia từng hạng tử (8x³ : 2x = 4x², 2x : 2x = 1), Đặt tính chia (x² + 5x + 6 = (x + 2)(x + 3)), Dừng và thử lại (bậc R < bậc B; x = 2: 15 = 15).',
            'Map: at the top A = B · Q + R, linked to four boxes: Monomials (10x⁵ ÷ 2x² = 5x³), Term by term (8x³ ÷ 2x = 4x², 2x ÷ 2x = 1), Long division (x² + 5x + 6 = (x + 2)(x + 3)), Stop, then check (deg R < deg B; x = 2: 15 = 15).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picMonoRule, alt: q('10x⁵ : 2x² = 5x³.', '10x⁵ ÷ 2x² = 5x³.'), text: q('Đơn thức: hệ số chia nhau, số mũ trừ nhau.', 'Monomials: divide coefficients, subtract exponents.') },
          { svg: picTerms, alt: q('Chia từng hạng tử cho 2x.', 'Each term divided by 2x.'), text: q('Đa thức chia đơn thức: chia từng hạng tử, giữ dấu.', 'Polynomial by monomial: each term, keep its sign.') },
          { svg: picLD3, alt: q('Đặt tính (x² + 5x + 6) : (x + 2) = x + 3.', 'Long division (x² + 5x + 6) ÷ (x + 2) = x + 3.'), text: q('Chia hạng tử cao nhất, nhân lại, trừ, lặp lại.', 'Divide top terms, multiply back, subtract, repeat.') },
          { svg: picStop, alt: q('Dư bậc 0, đa thức chia bậc 1: dừng.', 'Remainder degree 0, divisor degree 1: stop.'), text: q('Dừng khi bậc dư nhỏ hơn bậc đa thức chia.', 'Stop when the remainder\'s degree is below the divisor\'s.') },
          { svg: picCheck, alt: q('(2x − 1)(3x − 2) + 3 = 6x² − 7x + 5.', '(2x − 1)(3x − 2) + 3 = 6x² − 7x + 5.'), text: q('Thử lại: A = B · Q + R.', 'Check: A = B · Q + R.') }
        ],
        links: [
          { lesson: 'm7-polynomial-operations', note: q('Chia là ngược của nhân. Mỗi bước chia con dùng phép nhân đơn thức với đa thức và phép trừ đa thức (đổi dấu cả dòng) của bài trước, và thử lại bằng cách nhân B · Q rồi cộng R.',
            'Division undoes multiplication. Every step uses the last lesson\'s monomial-times-polynomial and polynomial subtraction (flip the whole row), and you check by multiplying B · Q and adding R.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-mono-err', type: 'mcq', kind: 'find-error',
            prompt: q('An tính 12x⁶ : 3x² = 4x³, vì 6 : 2 = 3. An sai ở đâu?', 'An writes 12x⁶ ÷ 3x² = 4x³, because 6 ÷ 2 = 3. Where is the mistake?'),
            options: [
              { text: q('Phải trừ số mũ: 6 − 2 = 4, kết quả là 4x⁴', 'Subtract the exponents: 6 − 2 = 4, giving 4x⁴'), correct: true, feedback: q('Đúng. Thử lại: 3x² · 4x⁴ = 12x⁶.', 'Right. Check: 3x² · 4x⁴ = 12x⁶.') },
              { text: q('Phải trừ hệ số: 12 − 3 = 9, kết quả là 9x³', 'Subtract the coefficients: 12 − 3 = 9, giving 9x³'), feedback: q('Hệ số vẫn chia: 12 : 3 = 4. An đúng phần này.', 'Coefficients are divided: 12 ÷ 3 = 4. An got that part right.') },
              { text: q('An làm đúng vì hệ số và số mũ đều chia', 'An is right: divide both numbers and powers'), feedback: q('Thử lại: 3x² · 4x³ = 12x⁵, không phải 12x⁶. Vậy số mũ sai.', 'Check: 3x² · 4x³ = 12x⁵, not 12x⁶. So the exponent is wrong.') }
            ],
            explain: q('xᵐ : xⁿ = xᵐ⁻ⁿ. Thử lại bằng phép nhân là cách nhanh nhất để bắt lỗi số mũ.', 'xᵐ ÷ xⁿ = xᵐ⁻ⁿ. Multiplying back is the quickest way to catch an exponent slip.') },

          { id: 'p-whatif-mono', type: 'mcq', kind: 'what-if',
            prompt: q('(6x³ + 4x) : 2x = 3x² + 2. Nếu chia 6x³ + 4x cho 2x² thì sao?', '(6x³ + 4x) ÷ 2x = 3x² + 2. What if 6x³ + 4x is divided by 2x² instead?'),
            options: [
              { text: q('Không chia hết vì bậc 4x nhỏ hơn bậc 2x²', 'Not divisible: 4x has lower degree than 2x²'), correct: true, feedback: q('Đúng. Bậc 1 của 4x nhỏ hơn bậc 2 của 2x², nên còn dư 4x.', 'Right. 4x has degree 1, less than 2, so 4x is left over.') },
              { text: q('Được 3x + 2, vì 4 chia hết cho 2', 'It gives 3x + 2, since 4 is divisible by 2'), feedback: q('Thử lại: 2x² · (3x + 2) = 6x³ + 4x², không phải 6x³ + 4x.', 'Check: 2x² · (3x + 2) = 6x³ + 4x², not 6x³ + 4x.') },
              { text: q('Được 3x, bỏ hạng tử 4x vì bậc nhỏ hơn', 'It gives 3x; drop 4x as its degree is lower'), feedback: q('Không được bỏ hạng tử. 4x là phần dư: 6x³ + 4x = 2x² · 3x + 4x.', 'You cannot drop a term. 4x is the remainder: 6x³ + 4x = 2x² · 3x + 4x.') }
            ],
            explain: q('Đa thức chia hết cho đơn thức khi MỌI hạng tử chia hết, tức số mũ mỗi hạng tử không nhỏ hơn số mũ của đơn thức.', 'A polynomial divides by a monomial when EVERY term does: no exponent smaller than the monomial\'s.') },

          { id: 'p-poly-terms', type: 'classify', kind: 'explain',
            prompt: q('Hạng tử nào CÓ trong thương (10x⁴ − 5x³ + 15x²) : 5x²?', 'Which terms ARE in the quotient (10x⁴ − 5x³ + 15x²) ÷ 5x²?'),
            buckets: [ { id: 'in', label: q('Có trong thương', 'In the quotient') }, { id: 'out', label: q('Không có', 'Not in it') } ],
            items: [
              { text: q('2x²', '2x²'), bucket: 'in', feedback: q('Có: 10x⁴ : 5x² = 2x².', 'Yes: 10x⁴ ÷ 5x² = 2x².') },
              { text: q('−x', '−x'), bucket: 'in', feedback: q('Có: −5x³ : 5x² = −x, dấu trừ giữ nguyên.', 'Yes: −5x³ ÷ 5x² = −x, the minus stays.') },
              { text: q('3', '3'), bucket: 'in', feedback: q('Có: 15x² : 5x² = 3, cùng bậc nên ra một số.', 'Yes: 15x² ÷ 5x² = 3; same degree gives a number.') },
              { text: q('x', 'x'), bucket: 'out', feedback: q('Không: hạng tử này bị mất dấu trừ, phải là −x.', 'No: this lost its minus; it should be −x.') },
              { text: q('3x²', '3x²'), bucket: 'out', feedback: q('Không: con chia hệ số nhưng quên trừ số mũ 2 − 2 = 0.', 'No: you divided 15 ÷ 5 but forgot the exponent 2 − 2 = 0.') },
              { text: q('2x⁶', '2x⁶'), bucket: 'out', feedback: q('Không: con cộng số mũ 4 + 2. Chia thì trừ: 4 − 2 = 2.', 'No: you added 4 + 2. Dividing subtracts: 4 − 2 = 2.') }
            ],
            explain: q('Thương là 2x² − x + 3. Mỗi hạng tử: hệ số chia, số mũ trừ, dấu đi theo.', 'The quotient is 2x² − x + 3. Each term: divide coefficients, subtract exponents, keep the sign.') },

          { id: 'p-long-sub', type: 'mcq', kind: 'find-error',
            prompt: q('Minh chia 6x² − 7x + 5 cho 2x − 1. Bước đầu Minh trừ (6x² − 7x + 5) − (6x² − 3x) và ghi −10x + 5. Minh sai ở đâu?', 'Minh divides 6x² − 7x + 5 by 2x − 1. In step one he subtracts (6x² − 7x + 5) − (6x² − 3x) and writes −10x + 5. Where is his mistake?'),
            figure: { svg: figSubErr, alt: q('6x² − 7x + 5, dấu trừ, 6x² − 3x, gạch ngang, kết quả −10x + 5 bị gạch chéo; dưới hỏi −7x − (−3x) = ?', '6x² − 7x + 5, a minus, 6x² − 3x, a rule, the result −10x + 5 crossed out; below: −7x − (−3x) = ?') },
            options: [
              { text: q('−7x − (−3x) = −4x, không phải −10x', '−7x − (−3x) = −4x, not −10x'), correct: true, feedback: q('Đúng. Trừ −3x là cộng 3x. Dư thứ nhất là −4x + 5.', 'Right. Taking away −3x adds 3x. The first remainder is −4x + 5.') },
              { text: q('Phải giữ lại hạng tử 6x² ở dư thứ nhất', '6x² must stay in the first remainder'), feedback: q('6x² − 6x² = 0, hạng tử đầu luôn mất. Đó chính là mục đích của bước nhân.', '6x² − 6x² = 0: the top term always vanishes. That is the point of the multiply step.') },
              { text: q('Minh đúng vì −7x − 3x = −10x', 'Minh is right because −7x − 3x = −10x'), feedback: q('Thử x = 1: 6 − 7 + 5 − (6 − 3) = 1, còn −10 + 5 = −5. Hai số khác nhau.', 'Try x = 1: 6 − 7 + 5 − (6 − 3) = 1, but −10 + 5 = −5. They differ.') }
            ],
            explain: q('Trừ cả dòng tích: đổi dấu mọi hạng tử của dòng đó rồi cộng theo cột.', 'Subtract the whole product row: flip every sign in it, then add down the columns.') },

          { id: 'p-stop', type: 'mcq', kind: 'what-if',
            prompt: q('Chia 6x² − 7x + 5 cho 2x − 1, đến lúc dư là 3. Nếu cố chia tiếp thì sao?', 'Dividing 6x² − 7x + 5 by 2x − 1, the remainder reaches 3. What if you try to go on?'),
            options: [
              { text: q('Không chia tiếp được vì bậc của 3 nhỏ hơn 2x − 1', 'Stop: degree of 3 is less than degree of 2x − 1'), correct: true, feedback: q('Đúng. 3 : 2x không ra đơn thức, nên dừng với thương 3x − 2, dư 3.', 'Right. 3 ÷ 2x is no monomial, so stop: quotient 3x − 2, remainder 3.') },
              { text: q('Phải chia tiếp cho đến khi phần dư bằng 0 mới xong', 'Keep dividing until the final remainder becomes 0'), feedback: q('Không phải phép chia nào cũng chia hết. Dư 3 là kết quả đúng.', 'Not every division is exact. The remainder 3 is the right answer.') },
              { text: q('Ghi thêm + 3 vào cuối thương rồi coi là hết dư', 'Add + 3 onto the quotient to clear the rest'), feedback: q('Thử lại: (2x − 1)(3x + 1) = 6x² − x − 1, khác đa thức bị chia.', 'Check: (2x − 1)(3x + 1) = 6x² − x − 1, not the dividend.') }
            ],
            explain: q('Dư R bằng 0 hoặc có bậc nhỏ hơn bậc của đa thức chia B. Khi đó dừng.', 'The remainder R is 0 or has a smaller degree than the divisor B. Then you stop.') },

          { id: 'p-divisible', type: 'numeric', kind: 'compute',
            prompt: q('Tìm số a để x² + 4x + a chia hết cho x + 1.', 'Find the number a that makes x² + 4x + a divisible by x + 1.'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: -3, feedback: q('Dư là a − 3. Muốn dư bằng 0 thì a − 3 = 0, nên a = 3 chứ không phải −3.', 'The remainder is a − 3. For it to be 0, a − 3 = 0, so a = 3, not −3.') },
              { value: 0, feedback: q('Thử a = 0: x² + 4x chia x + 1 còn dư −3. Hệ số tự do bằng 0 không làm nó chia hết.', 'Try a = 0: x² + 4x by x + 1 leaves −3. A zero constant does not make it divide.') },
              { value: 4, feedback: q('Con lấy luôn hệ số 4. Đặt tính: thương x + 3, dư a − 3.', 'You copied the 4. Divide it out: quotient x + 3, remainder a − 3.') }
            ],
            wrongFeedback: q('Đặt tính chia x² + 4x + a cho x + 1 như thường, coi a là một số. Dư cuối cùng phải bằng 0.', 'Divide x² + 4x + a by x + 1 as usual, treating a as a number. The last remainder must be 0.'),
            explain: q('x² + 4x + a = (x + 1)(x + 3) + (a − 3). Chia hết khi a − 3 = 0, tức a = 3.', 'x² + 4x + a = (x + 1)(x + 3) + (a − 3). It divides exactly when a − 3 = 0, so a = 3.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Muốn thử lại (x² + 5x + 6) : (x + 2) = x + 3, con dùng phép tính nào của bài trước?', 'To check (x² + 5x + 6) : (x + 2) = x + 3, which operation from the last lesson do you use?'),
            options: [
              { text: q('Nhân (x + 2)(x + 3) xem có ra x² + 5x + 6', 'Multiply (x + 2)(x + 3) to get x² + 5x + 6'), correct: true, feedback: q('Đúng. Lưới 4 ô cho x² + 3x + 2x + 6 = x² + 5x + 6.', 'Right. The 4-cell grid gives x² + 3x + 2x + 6 = x² + 5x + 6.') },
              { text: q('Cộng (x + 2) + (x + 3) rồi so với x² + 5x + 6', 'Add (x + 2) + (x + 3) and check x² + 5x + 6'), feedback: q('Tổng 2x + 5 không liên quan. Chia là ngược của nhân, nên phải nhân lại.', 'The sum 2x + 5 says nothing here. Division undoes multiplication, so multiply back.') },
              { text: q('Trừ (x² + 5x + 6) − (x + 2) xem có khớp', 'Subtract (x² + 5x + 6) − (x + 2) to check'), feedback: q('Trừ một lần chưa phải là chia. Thử lại phép chia bằng phép nhân.', 'One subtraction is not a division. Check a division by multiplying.') }
            ],
            explain: q('A : B = Q đúng khi B · Q = A. Phép nhân đa thức ở bài trước chính là công cụ thử lại.', 'A : B = Q is right when B · Q = A. Last lesson\'s polynomial multiplication is the checking tool.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước một vòng chia đa thức theo đúng thứ tự.', 'Put the steps of one round of polynomial long division in order.'),
            items: [
              { text: q('Chia hạng tử cao nhất cho hạng tử cao nhất của đa thức chia', 'Divide the top term by the divisor\'s top term') },
              { text: q('Ghi kết quả vào thương', 'Write it in the quotient') },
              { text: q('Nhân kết quả với cả đa thức chia', 'Multiply it by the whole divisor') },
              { text: q('Trừ tích khỏi phần đang có, được dư mới', 'Subtract the product to get a new remainder') },
              { text: q('So bậc dư với bậc đa thức chia để biết dừng hay chia tiếp', 'Compare degrees to stop or go on') }
            ],
            wrongFeedback: q('Phải có hạng tử của thương trước thì mới nhân được, và phải trừ xong mới so bậc.', 'You need the quotient term before multiplying, and you compare degrees only after subtracting.'),
            explain: q('Chia → ghi thương → nhân → trừ → so bậc. Lặp lại đến khi bậc dư nhỏ hơn bậc đa thức chia.', 'Divide → write → multiply → subtract → compare. Repeat until the remainder\'s degree is smaller.') }
        ]
      },

      apply: {
        intro: q('Biết một tích và một thừa số thì phép chia tìm ra thừa số kia: cạnh hình chữ nhật, số kẹo mỗi bạn, số hàng gạch.', 'Knowing a product and one factor, division finds the other: a side of a rectangle, sweets per friend, rows of tiles.'),
        figure: { svg: figTiles, alt: q('Mảng gạch hình chữ nhật chia 4 ô x², 4x, 3x, 12, vẽ đúng tỉ lệ; cạnh trái x + 3, cạnh trên dấu hỏi; dưới ghi x² + 7x + 12.', 'A rectangle of tiles split into cells x², 4x, 3x, 12, drawn to scale; left side x + 3, top a question mark; below, x² + 7x + 12.'),
          caption: q('Tổng số viên gạch là x² + 7x + 12, xếp thành x + 3 hàng.', 'There are x² + 7x + 12 tiles, laid in x + 3 rows.') },
        questions: [
          { id: 'a-tiles', type: 'mcq', kind: 'real-world',
            prompt: q('x² + 7x + 12 viên gạch xếp đều thành x + 3 hàng. Mỗi hàng có bao nhiêu viên?', 'x² + 7x + 12 tiles are laid evenly in x + 3 rows. How many tiles are in each row?'),
            options: [
              { text: q('x + 4 viên', 'x + 4 tiles'), correct: true, feedback: q('Đúng. Thử lại: (x + 3)(x + 4) = x² + 7x + 12, chia hết.', 'Right. Check: (x + 3)(x + 4) = x² + 7x + 12, an exact division.') },
              { text: q('x + 4 viên, dư 12', 'x + 4 tiles, 12 left'), feedback: q('Không thừa: 12 nằm trong ô 3 · 4 = 12. Dư cuối bằng 0.', 'None are left: the 12 is the cell 3 · 4 = 12. The last remainder is 0.') },
              { text: q('x² + 4x + 9 viên', 'x² + 4x + 9 tiles'), feedback: q('Con lấy tổng trừ số hàng. Muốn biết mỗi hàng phải chia, không trừ.', 'You subtracted the rows from the total. Per row means divide, not subtract.') }
            ],
            explain: q('(x² + 7x + 12) : (x + 3) = x + 4 với dư 0: mỗi hàng x + 4 viên.', '(x² + 7x + 12) ÷ (x + 3) = x + 4, remainder 0: x + 4 tiles per row.') },

          { id: 'a-wall', type: 'mcq', kind: 'real-world',
            prompt: q('Một tấm bảng hình chữ nhật có diện tích 6x³ + 4x² (dm²) và chiều cao 2x (dm). Chiều dài là bao nhiêu?', 'A rectangular board has area 6x³ + 4x² (dm²) and height 2x (dm). How long is it?'),
            figure: { svg: figWall, alt: q('Hình chữ nhật cam ghi 6x³ + 4x², cạnh trái 2x, cạnh dưới dấu hỏi.', 'An orange rectangle reading 6x³ + 4x², left side 2x, bottom side a question mark.') },
            options: [
              { text: q('3x² + 2x (dm)', '3x² + 2x (dm)'), correct: true, feedback: q('Đúng. 6x³ : 2x = 3x² và 4x² : 2x = 2x. Thử lại: 2x(3x² + 2x) = 6x³ + 4x².', 'Right. 6x³ ÷ 2x = 3x² and 4x² ÷ 2x = 2x. Check: 2x(3x² + 2x) = 6x³ + 4x².') },
              { text: q('3x⁴ + 2x³ (dm)', '3x⁴ + 2x³ (dm)'), feedback: q('Con cộng số mũ như khi nhân. Chia thì trừ: 3 − 1 = 2 và 2 − 1 = 1.', 'You added exponents as in multiplying. Dividing subtracts: 3 − 1 = 2 and 2 − 1 = 1.') },
              { text: q('3x³ + 2x² (dm)', '3x³ + 2x² (dm)'), feedback: q('Con chia hệ số nhưng giữ nguyên số mũ. x³ : x = x².', 'You divided the coefficients but kept the exponents. x³ ÷ x = x².') },
              { text: q('3x² (dm)', '3x² (dm)'), feedback: q('Con quên chia hạng tử 4x². Mọi hạng tử đều phải chia cho 2x.', 'You forgot to divide 4x². Every term is divided by 2x.') }
            ],
            explain: q('Chiều dài = diện tích : chiều cao = (6x³ + 4x²) : 2x = 3x² + 2x.', 'Length = area : height = (6x³ + 4x²) ÷ 2x = 3x² + 2x.') },

          { id: 'a-candy', type: 'mcq', kind: 'real-world',
            prompt: q('Chia đều x² + 3x + 5 viên kẹo cho x + 1 bạn. Mỗi bạn được bao nhiêu viên và còn dư mấy viên?', 'x² + 3x + 5 sweets are shared equally among x + 1 friends. How many does each get, and how many are left?'),
            figure: { svg: figCandy, alt: q('Với x = 4: 33 viên kẹo, 5 bạn. Năm hộp, mỗi hộp 6 viên hồng; 3 viên cam để riêng.', 'For x = 4: 33 sweets, 5 friends. Five boxes of 6 pink sweets each; 3 orange sweets set apart.') },
            options: [
              { text: q('x + 2 viên, dư 3 viên', 'x + 2 each, 3 left'), correct: true, feedback: q('Đúng. (x + 1)(x + 2) + 3 = x² + 3x + 5. Với x = 4: 5 · 6 + 3 = 33.', 'Right. (x + 1)(x + 2) + 3 = x² + 3x + 5. At x = 4: 5 · 6 + 3 = 33.') },
              { text: q('x + 4 viên, dư 9 viên', 'x + 4 each, 9 left'), feedback: q('Con cộng thay vì trừ: 3x + x = 4x. Phải là 3x − x = 2x.', 'You added instead of subtracting: 3x + x = 4x. It should be 3x − x = 2x.') },
              { text: q('x + 3 viên, dư 5 viên', 'x + 3 each, 5 left'), feedback: q('Con chia từng hạng tử cho x như chia đơn thức. Chia cho x + 1 phải đặt tính. Với x = 4: 5 · 7 + 5 = 40, không phải 33.', 'You divided each term by x as if by a monomial. Dividing by x + 1 needs long division. At x = 4: 5 · 7 + 5 = 40, not 33.') },
              { text: q('x + 2 viên, không dư', 'x + 2 each, none left'), feedback: q('Thử lại: (x + 1)(x + 2) = x² + 3x + 2, vẫn chưa đủ x² + 3x + 5 viên nên phép chia còn dư.', 'Checking gives (x + 1)(x + 2) = x² + 3x + 2, which is short of x² + 3x + 5, so there is a remainder.') }
            ],
            explain: q('x² + 3x + 5 = (x + 1)(x + 2) + 3. Dư 3 có bậc 0, nhỏ hơn bậc 1 của x + 1, nên dừng.', 'x² + 3x + 5 = (x + 1)(x + 2) + 3. The remainder 3 has degree 0, below the degree 1 of x + 1, so stop.') },

          { id: 'm7-pd-apply-yard-width', type: 'mcq', kind: 'real-world',
            prompt: q('Một mảnh sân hình chữ nhật có diện tích x² + 8x + 15 (m²) và chiều dài x + 5 (m) (minh hoạ). Chiều rộng mảnh sân là bao nhiêu mét?', 'A rectangular yard has area x² + 8x + 15 (m²) and length x + 5 (m) (illustrative). What is its width in metres?'),
            figure: { svg: figYard, alt: q('Mảnh sân chữ nhật diện tích x² + 8x + 15 m², chiều dài x + 5 m và chiều rộng đánh dấu hỏi.', 'A rectangular yard of area x² + 8x + 15 m², length x + 5 m and width marked with a question mark.') },
            options: [
              { text: q('x + 3 (m)', 'x + 3 (m)'), correct: true, feedback: q('Đúng. Đặt tính chia (x² + 8x + 15) : (x + 5) được thương x + 3, dư 0. Thử lại: (x + 5)(x + 3) = x² + 8x + 15.', 'Right. Dividing (x² + 8x + 15) by (x + 5) gives x + 3 with remainder 0. Check: (x + 5)(x + 3) = x² + 8x + 15.') },
              { text: q('x + 5 (m)', 'x + 5 (m)'), feedback: q('Thử lại: (x + 5)(x + 5) = x² + 10x + 25, không khớp x² + 8x + 15.', 'Check: (x + 5)(x + 5) = x² + 10x + 25, which does not match x² + 8x + 15.') },
              { text: q('x + 10 (m)', 'x + 10 (m)'), feedback: q('Con lấy 15 − 5 = 10 thay vì chia 15 cho 5. Thử lại (x + 5)(x + 10) = x² + 15x + 50, không khớp.', 'You subtracted 15 − 5 = 10 instead of dividing 15 by 5. Checking gives (x + 5)(x + 10) = x² + 15x + 50.') }
            ],
            explain: q('Chiều rộng = diện tích : chiều dài = (x² + 8x + 15) : (x + 5) = x + 3 (m).', 'Width = area ÷ length = (x² + 8x + 15) ÷ (x + 5) = x + 3 (m).') },

          { id: 'm7-pd-apply-tiles-rem', type: 'mcq', kind: 'real-world',
            prompt: q('Câu xếp gạch: x² + 7x + 12 viên xếp vừa x + 3 hàng (mỗi hàng x + 4). Nếu thêm 2 viên nữa, xếp x + 3 hàng thì kết quả thế nào?', 'Earlier, x² + 7x + 12 tiles fit evenly into x + 3 rows (x + 4 per row). With 2 extra tiles (x² + 7x + 14) in x + 3 rows, what is the result?'),
            figure: { svg: figTilesRem, alt: q('Mảng gạch chữ nhật x + 3 hàng nhân x + 4 viên đặt cạnh 2 viên gạch cam nằm lẻ bên ngoài.', 'A rectangular grid of x + 3 rows by x + 4 tiles beside 2 extra orange tiles outside.') },
            options: [
              { text: q('Mỗi hàng x + 4 viên, thừa 2 viên', 'x + 4 tiles per row, 2 left over'), correct: true, feedback: q('Đúng. x² + 7x + 14 = (x + 3)(x + 4) + 2; bậc của dư 2 (bậc 0) nhỏ hơn bậc của x + 3 (bậc 1).', 'Right. x² + 7x + 14 = (x + 3)(x + 4) + 2; remainder 2 (degree 0) has smaller degree than x + 3 (degree 1).') },
              { text: q('Mỗi hàng x + 6 viên, không thừa', 'x + 6 tiles per row, none left'), feedback: q('Thử lại: (x + 3)(x + 6) = x² + 9x + 18, nhiều hơn x² + 7x + 14. Thêm 2 viên không đủ xếp thêm 2 viên cho mọi hàng.', 'Check: (x + 3)(x + 6) = x² + 9x + 18, too many. Two extra tiles cannot add 2 to every row.') },
              { text: q('Mỗi hàng x + 4 viên, thừa 14 viên', 'x + 4 tiles per row, 14 left over'), feedback: q('14 là hệ số tự do, không phải số viên thừa. (x + 3)(x + 4) đã dùng hết x² + 7x + 12, con trừ đi để tìm phần dư.', '14 is the constant term, not the leftover tiles. (x + 3)(x + 4) uses x² + 7x + 12, so subtract to find the remainder.') }
            ],
            explain: q('(x² + 7x + 14) = (x + 3)(x + 4) + 2. Thương vẫn là x + 4, phần dư là 2 viên.', '(x² + 7x + 14) = (x + 3)(x + 4) + 2. The quotient is still x + 4, with a remainder of 2 tiles.') }
        ],
        mission: q('Con chọn một đa thức B bậc 1 và một đa thức Q bậc 1, nhân lại rồi cộng thêm một số R để được A. Đố bố mẹ chia A cho B, rồi cùng thử lại A = B · Q + R.',
          'Pick a degree-1 polynomial B and a degree-1 Q, multiply them and add a number R to get A. Challenge a parent to divide A by B, then check A = B · Q + R together.')
      },

      review: {
        cards: [
          { id: 'pd7-mono', front: q('Chia 10x⁵ cho 2x² làm thế nào?', 'How do you divide 10x⁵ by 2x²?'),
            back: q('Chia hệ số 10 : 2 = 5, trừ số mũ 5 − 2 = 3. Được 5x³.', 'Divide 10 ÷ 2 = 5, subtract 5 − 2 = 3. You get 5x³.'),
            figure: { svg: picMonoRule, alt: q('10x⁵ : 2x² = 5x³.', '10x⁵ ÷ 2x² = 5x³.') } },
          { id: 'pd7-when', front: q('Khi nào axᵐ chia hết cho bxⁿ?', 'When does bxⁿ divide axᵐ exactly?'),
            back: q('Khi b ≠ 0 và m ≥ n. Ví dụ x² : x³ không ra đơn thức.', 'When b ≠ 0 and m ≥ n. For example x² ÷ x³ is not a monomial.') },
          { id: 'pd7-one', front: q('Vì sao (9x³ − 6x² + 3x) : 3x có hạng tử 1 ở cuối?', 'Why does (9x³ − 6x² + 3x) ÷ 3x end with the term 1?'),
            back: q('Vì 3x : 3x = 1. Hạng tử chia hết cho chính nó ra 1, không mất đi.', 'Because 3x ÷ 3x = 1. A term divided by itself gives 1; it does not vanish.'),
            figure: { svg: picOne, alt: q('Thử x = 1 cho thấy thiếu hạng tử 1 là sai.', 'Trying x = 1 shows that dropping the 1 is wrong.') } },
          { id: 'pd7-round', front: q('Một vòng đặt tính chia gồm những bước nào?', 'What are the steps of one round of long division?'),
            back: q('Chia hạng tử cao nhất, ghi vào thương, nhân với đa thức chia, trừ, rồi so bậc.', 'Divide the top terms, write the quotient term, multiply by the divisor, subtract, compare degrees.'),
            figure: { svg: picLD2, alt: q('Vòng đầu của (x² + 5x + 6) : (x + 2).', 'The first round of (x² + 5x + 6) ÷ (x + 2).') } },
          { id: 'pd7-stop', front: q('Lúc nào thì dừng phép chia đa thức?', 'When do you stop dividing polynomials?'),
            back: q('Khi dư bằng 0 hoặc có bậc nhỏ hơn bậc của đa thức chia.', 'When the remainder is 0 or of smaller degree than the divisor.'),
            figure: { svg: picStop, alt: q('Dư 3 bậc 0, đa thức chia 2x − 1 bậc 1.', 'Remainder 3 of degree 0, divisor 2x − 1 of degree 1.') } },
          { id: 'pd7-gap', front: q('Chia x³ − 1 cho x − 1, các cột x² và x viết thế nào?', 'Dividing x³ − 1 by x − 1, what goes in the x² and x columns?'),
            back: q('Để trống (hoặc viết 0x², 0x) để các hạng tử cùng bậc vẫn thẳng cột.', 'Leave them empty (or write 0x², 0x) so like powers stay in one column.'),
            figure: { svg: picGap, alt: q('Đặt tính x³ − 1 chia x − 1 có hai cột trống.', 'The layout of x³ − 1 by x − 1 with two empty columns.') } },
          { id: 'pd7-check', front: q('Thử lại phép chia có dư thế nào?', 'How do you check a division with a remainder?'),
            back: q('Tính B · Q + R. Kết quả phải đúng bằng A, hoặc thay vài giá trị x vào hai vế.', 'Work out B · Q + R. It must equal A; or put a few values of x into both sides.'),
            figure: { svg: picCheck, alt: q('(2x − 1)(3x − 2) + 3 = 6x² − 7x + 5.', '(2x − 1)(3x − 2) + 3 = 6x² − 7x + 5.') } },
          { id: 'pd7-myth', front: q('Có phải lúc nào cũng chia được đến khi dư bằng 0?', 'Can you always divide until the remainder is 0?'),
            back: q('Không. (6x² − 7x + 5) : (2x − 1) dừng ở dư 3, vì 3 có bậc nhỏ hơn 2x − 1.', 'No. (6x² − 7x + 5) ÷ (2x − 1) stops at remainder 3, whose degree is below that of 2x − 1.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-polynomial-division", {
 "figures": {
  "p-mono-err": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">12x⁶  :  3x²</text><rect x=\"28\" y=\"84\" width=\"154\" height=\"52\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"105\" y=\"117\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#059669\">12 : 3 = 4</text><rect x=\"208\" y=\"84\" width=\"164\" height=\"52\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"290\" y=\"117\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">6 : 2 = 3 ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Chia số mũ hay trừ?</text><text class=\"en\" x=\"200\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Divide or subtract?</text></g></svg>",
   "alt": {
    "vi": "Phép chia 12x⁶ cho 3x² với 12 chia 3 và số mũ 6 chia 2 chấm hỏi.",
    "en": "Division 12x^6 ÷ 3x^2 showing 12:3=4 and An dividing exponents 6:2=3 with question mark."
   }
  },
  "p-whatif-mono": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><text x=\"102\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">(6x³ + 4x) : 2x</text><text x=\"102\" y=\"124\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#059669\">= 3x² + 2  ✓</text><text x=\"300\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">(6x³ + 4x) : 2x²</text><ellipse cx=\"300\" cy=\"66\" rx=\"22\" ry=\"18\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><ellipse cx=\"356\" cy=\"66\" rx=\"22\" ry=\"18\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"300\" y=\"124\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= ?</text></svg>",
   "alt": {
    "vi": "So sánh phép chia hết cho 2x bên trái với phép chia cho 2x² khoanh tròn 4x bên phải.",
    "en": "Comparison of exact division by 2x on left versus dividing by 2x^2 circling 4x on right."
   }
  },
  "p-stop": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"24\" y=\"24\" width=\"236\" height=\"170\" rx=\"10\" fill=\"#ffffff\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"142\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">6x² − 7x + 5 | 2x − 1</text><line x1=\"40\" y1=\"74\" x2=\"244\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"142\" y=\"106\" text-anchor=\"middle\" font-size=\"20\" fill=\"#64748b\">...</text><circle cx=\"112\" cy=\"154\" r=\"22\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"112\" y=\"161\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"184\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Dư</text><text class=\"en\" x=\"184\" y=\"171\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Rem</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Dừng lại?</text><text class=\"en\" x=\"328\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Stop here?</text></g></svg>",
   "alt": {
    "vi": "Đặt tính chia đa thức 6x² − 7x + 5 cho 2x − 1 dừng ở số dư 3.",
    "en": "Long division of 6x squared - 7x + 5 by 2x − 1 stopping at remainder 3."
   }
  },
  "p-divisible": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><rect x=\"14\" y=\"24\" width=\"256\" height=\"170\" rx=\"10\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"142\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">(x² + 4x + a) : (x + 1)</text><line x1=\"30\" y1=\"84\" x2=\"254\" y2=\"84\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"70\" y=\"114\" width=\"144\" height=\"58\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"142\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Dư = ?</text><text class=\"en\" x=\"142\" y=\"159\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Rem = ?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"335\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Chia hết</text><text class=\"en\" x=\"335\" y=\"121\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Divisible</text></g></svg>",
   "alt": {
    "vi": "Phép chia x² + 4x + a cho x + 1 có số dư chấm hỏi để chia hết.",
    "en": "Division of x squared + 4x + a by x + 1 showing remainder question mark for divisibility."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Chia (x² + 5x + 7) cho (x + 2), Khôi được thương x + 3 và dư 1. Làm sao dùng phép nhân đa thức bài trước để kiểm tra Khôi làm đúng hay sai? Con thử kiểm luôn.",
   "en": "Dividing (x^2 + 5x + 7) by (x + 2), Khoi gets quotient x + 3 and remainder 1. How can you use polynomial multiplication to check Khoi's work? Verify it."
  },
  "points": [
   {
    "vi": "Lấy số chia nhân thương rồi cộng số dư, so sánh với đa thức bị chia",
    "en": "Multiply divisor by quotient, add remainder, and compare with the dividend"
   },
   {
    "vi": "Tính (x + 2)(x + 3) + 1 = x² + 5x + 6 + 1 = x² + 5x + 7",
    "en": "Compute (x + 2)(x + 3) + 1 = x^2 + 5x + 6 + 1 = x^2 + 5x + 7"
   },
   {
    "vi": "Khớp đúng đa thức bị chia và bậc dư 0 < bậc số chia 1 nên Khôi làm đúng",
    "en": "It matches the dividend and remainder degree 0 < divisor degree 1, so Khoi is right"
   }
  ],
  "model": {
   "vi": "Ta kiểm bằng phép nhân đa thức: lấy (x + 2)(x + 3) + 1 = x² + 3x + 2x + 6 + 1 = x² + 5x + 7. Kết quả khớp đúng đa thức bị chia và dư 1 có bậc nhỏ hơn x + 2 nên Khôi đúng.",
   "en": "Check with polynomial multiplication: (x + 2)(x + 3) + 1 = x^2 + 5x + 6 + 1 = x^2 + 5x + 7. It matches the dividend and remainder 1 has lower degree than x + 2, so Khoi is right."
  },
  "explain": {
   "vi": "Phép chia đa thức luôn kiểm ngược được bằng đẳng thức A = B · Q + R với bậc của R nhỏ hơn bậc của B.",
   "en": "Polynomial division can always be verified backwards with A = B * Q + R where deg(R) < deg(B)."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><rect x=\"14\" y=\"64\" width=\"84\" height=\"58\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"56\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">x + 2</text><text x=\"110\" y=\"100\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">×</text><rect x=\"122\" y=\"64\" width=\"84\" height=\"58\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"164\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">x + 3</text><text x=\"218\" y=\"100\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">+</text><rect x=\"230\" y=\"64\" width=\"46\" height=\"58\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"253\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">1</text><text x=\"290\" y=\"100\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">=</text><rect x=\"304\" y=\"64\" width=\"82\" height=\"58\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"345\" y=\"100\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">B · Q + R = A ?</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Divisor · Quot + Rem?</text></g></svg>",
   "alt": {
    "vi": "Bốn ô màu công thức kiểm tra: số chia nhân thương cộng dư bằng số bị chia.",
    "en": "Four coloured boxes for the check formula: divisor times quotient plus remainder equals dividend."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
