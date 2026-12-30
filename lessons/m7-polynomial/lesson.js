/* [Opus] m7-polynomial - Biểu thức đại số và đa thức một biến (Toán 7 tập hai, Chương VII Bài 24–25, Kết nối tri thức).
 * Original text and figures; the SGK (OCR t7b 023–031) only for scope, order and terms.
 * Algebra tiles come from the widget model (KL.widgets['m7-polynomial/tile-bench'].model.tileSvg), so lesson and lab match:
 * every tile is <rect class="tile k-<kind> pos|neg"> (kind x3, x2, x, one; ghost = a removed zero pair; on the x³ cube the
 * rect is its front face), unit squares inside a tile drawn with a given x are <rect class="cell">.
 * Value bars in picBars are <rect class="bar" data-x data-v>. tests/m7-polynomial.test.js can count them.
 * Tile sizes: side x = 2.6 units everywhere, except figures that say "x = 3" or "x = 5" (drawn at exactly that size).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-polynomial/tile-bench'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* a formula: the same in both languages, so one line only */
  function F(x, y, s, size, fill, anchor) { return T(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK, anchor: anchor }); }
  function L(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: fill || INK }); }
  function tile(kind, sign, x, y, u, opts) { return M.tileSvg(kind, sign, x, y, u, opts); }
  /* a tile whose bottom edge sits on the line y = base */
  function tileOn(kind, sign, x, base, u, opts) {
    var h = M.tileSize(kind, opts && opts.xv).h * u;
    return tile(kind, sign, x, +(base - h).toFixed(1), u, opts);
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  /* tiles in a row, left to right from x, bottoms on base; returns { s, x: where the row ends } */
  function row(list, x, base, u, gap, opts) {
    var s = '';
    list.forEach(function (t) {
      var o = Object.assign({}, opts || {}, t[2] || {});
      s += tileOn(t[0], t[1], +x.toFixed(1), base, u, o);
      x += M.tileSize(t[0], o.xv).w * u + gap;
    });
    return { s: s, x: x - gap };
  }

  /* ---------- hook: 2 x tiles + 3 x² tiles "= 5x³"? Checked at x = 1 only ---------- */
  var picHook = (function () {
    var r1 = row([['x', 1], ['x', 1]], 24, 92, 18, 6, { font: 18 });
    var r2 = row([['x2', 1], ['x2', 1], ['x2', 1]], 96, 92, 18, 6, { font: 18 });
    return card(r1.s + F(80, 74, '+', 26) + r2.s + F(318, 76, '= 5x³ ?', 30, RED) +
      F(200, 130, '2x + 3x² = 5x³ ?', 26) +
      F(200, 170, 'x = 1:   2 + 3 = 5 = 5 · 1³', 20, GREEN) +
      L(200, 206, 'Minh chỉ thử x = 1', 'Minh only tried x = 1', 18, MUTED), 236);
  })();

  /* ---------- chain A: numerical vs algebraic expression, a rectangle with letters, value ---------- */
  var picKinds = card(box(16, 24, 176, 126, MUTED, '#f1f5f9') + box(208, 24, 176, 126, PURPLE, '#f5f3ff') +
    F(104, 84, '3 · 4 + 2', 28) + F(296, 84, '3x + 2', 30, PURPLE) +
    L(104, 122, 'chỉ có số', 'numbers only', 18, MUTED) + L(296, 122, 'x là biến', 'x is a variable', 18, PURPLE) +
    L(104, 184, 'biểu thức số', 'numerical expression', 18, INK) + L(296, 184, 'biểu thức đại số', 'algebraic expression', 18, PURPLE));

  /* rectangle x by x + 2 built from one x² tile and two x tiles (u = 26, side x = 2.6 units = 67.6 px) */
  var picRect = (function () {
    var u = 26, X = M.RATIO * u, x0 = 30, y0 = 44;
    var s = tile('x2', 1, x0, y0, u, { font: 22 }) + tile('x', 1, +(x0 + X).toFixed(1), y0, u) + tile('x', 1, +(x0 + X + u).toFixed(1), y0, u);
    s += F(+(x0 + X / 2).toFixed(1), 34, 'x', 18, MUTED) + F(+(x0 + X + u / 2).toFixed(1), 34, '1', 18, MUTED) + F(+(x0 + X + 1.5 * u).toFixed(1), 34, '1', 18, MUTED) +
      F(16, +(y0 + X / 2 + 6).toFixed(1), 'x', 18, MUTED) + F(+(x0 + (X + 2 * u) / 2).toFixed(1), +(y0 + X + 26).toFixed(1), 'x + 2', 20, INK);
    return card(s + L(290, 40, 'diện tích', 'area', 18, MUTED) + F(290, 88, 'x(x + 2) = x² + 2x', 20, BLUE) +
      L(290, 130, 'chu vi', 'perimeter', 18, MUTED) + F(290, 178, '2(x + x + 2) = 4x + 4', 18, GREEN));
  })();

  /* the same rectangle at x = 3 exactly: 3 by 5, 15 unit squares (u = 22) */
  var picRectVal = (function () {
    var u = 22, x0 = 40, y0 = 52, X = 3 * u;
    var s = tile('x2', 1, x0, y0, u, { xv: 3, label: false }) + tile('x', 1, x0 + X, y0, u, { xv: 3, label: false }) + tile('x', 1, x0 + X + u, y0, u, { xv: 3, label: false });
    s += F(x0 + X / 2, 42, '3', 18, MUTED) + F(x0 + X + u / 2, 42, '1', 18, MUTED) + F(x0 + X + 1.5 * u, 42, '1', 18, MUTED) + F(24, y0 + X / 2 + 6, '3', 18, MUTED);
    return card(s + F(280, 56, 'x = 3', 26, PURPLE) + F(280, 104, '3 · (3 + 2) = 15', 22) + F(280, 146, '9 + 6 = 15', 24, GREEN) +
      L(110, 168, '15 ô vuông', '15 unit squares', 18, GREEN));
  })();

  /* ---------- chain B: monomials in one variable ---------- */
  var picFour = (function () {
    var u = 22, base = 118, s = '';
    // spread out so the five 18-size names below do not touch
    s += tileOn('x3', 1, 12, base, u, { font: 20 });
    s += tileOn('x2', 1, 108, base, u, { font: 20 });
    s += tileOn('x', 1, 196, base, u);
    s += tileOn('one', 1, 266, base, u);
    s += tileOn('x2', -1, 330, base, u, { font: 20 });
    s += L(50, 150, 'cạnh x', 'edge x', 18, MUTED) + L(137, 150, 'cạnh x', 'side x', 18, MUTED) + L(207, 150, 'x và 1', 'x by 1', 18, MUTED) +
      L(277, 150, 'cạnh 1', 'side 1', 18, MUTED) + L(359, 150, 'thẻ âm', 'negative', 18, RED);
    return card(s + L(200, 196, 'mỗi thẻ là một đơn thức', 'each tile is a monomial', 18, INK), 230);
  })();
  var picMono = card(F(150, 104, '4', 66, ORANGE) + F(200, 104, 'x', 66, BLUE) + F(232, 62, '3', 34, RED) +
    L(70, 52, 'hệ số', 'coefficient', 20, ORANGE) + arrow(74, 90, 126, 90, ORANGE, 3) +
    L(320, 52, 'bậc', 'degree', 20, RED) + arrow(304, 58, 254, 54, RED, 3) +
    F(96, 172, '−x', 30) + L(250, 166, 'hệ số −1, bậc 1', 'coefficient −1, degree 1', 19, INK));
  var picConst = (function () {
    var s = '', i;
    for (i = 0; i < 7; i++) s += tile('one', 1, 28 + i * 24, 150, 20, { label: false });
    return card(F(100, 64, '7 = 7x⁰', 30) + L(100, 106, 'bậc 0', 'degree 0', 22, GREEN) + s +
      '<line x1="200" y1="24" x2="200" y2="196" stroke="#cbd5e1" stroke-width="2"/>' +
      F(300, 64, '0', 36) + L(300, 106, 'không có bậc', 'no degree', 22, RED) + L(300, 170, 'đa thức không', 'zero polynomial', 18, MUTED));
  })();

  /* ---------- chain C: add monomials of the same degree, collect ---------- */
  var picLike = (function () {
    var u = 13, s = '', i;
    for (i = 0; i < 2; i++) s += tile('x2', 1, 60 + i * 46, 18, u, { font: 18 });
    s += F(168, 46, '+', 26);
    for (i = 0; i < 3; i++) s += tile('x2', 1, 190 + i * 46, 18, u, { font: 18 });
    s += F(52, 126, '=', 26);
    for (i = 0; i < 5; i++) s += tile('x2', 1, 76 + i * 50, 96, u, { font: 18 });
    return card(s + F(200, 188, '2x² + 3x² = 5x²', 26, GREEN));
  })();
  var picUnlike = (function () {
    var r1 = row([['x', 1], ['x', 1]], 24, 76, 16, 6, { font: 18 });
    var r2 = row([['x2', 1], ['x2', 1], ['x2', 1]], 96, 76, 16, 6, { font: 18 });
    return card(r1.s + F(76, 62, '+', 24) + r2.s + F(318, 64, '≠ 5x³', 30, RED) +
      F(200, 116, '2x + 3x² ≠ 5x³', 24) + F(200, 140, 'x = 2', 18, MUTED) +
      F(110, 174, '4 + 12 = 16', 22, BLUE) + F(300, 174, '5 · 8 = 40', 22, RED) +
      L(200, 210, 'khác bậc thì để nguyên', 'different degrees: leave them', 18, MUTED), 236);
  })();
  /* x² + 2x + 1 − x + x²: tiles x², x, x, 1, −x, x² -> 2x² + x + 1 (one x and the −x cancel) */
  var COLLECT_TILES = [['x2', 1], ['x', 1], ['x', 1], ['one', 1], ['x', -1], ['x2', 1]];
  var picCollect = (function () {
    var u = 28, top = row(COLLECT_TILES, 51, 120, u, 8, { font: 20 }), s = top.s;
    s += arrow(200, 128, 200, 154, MUTED, 4);
    var b = row([['x2', 1], ['x2', 1]], 20, 238, u, 8, { font: 20 }).s;
    b += row([['x', 1], ['one', 1]], 186, 238, u, 8).s;
    b += row([['x', 1, { ghost: true }], ['x', -1, { ghost: true }]], 266, 238, u, 8).s;
    return card(F(200, 32, 'x² + 2x + 1 − x + x²', 22) + s + b + F(364, 220, '= 0', 20, RED) + F(200, 278, '= 2x² + x + 1', 24, GREEN), 296);
  })();

  /* ---------- chain D: polynomial, sorting, degree and coefficients ---------- */
  var picTerms = card(F(68, 52, 'A(x) =', 26) + F(150, 52, '3x²', 30) + F(194, 52, '−', 30) + F(232, 52, '5x', 30) + F(276, 52, '+', 30) + F(312, 52, '2', 30) +
    arrow(150, 64, 112, 102, MUTED, 4) + arrow(222, 64, 220, 102, MUTED, 4) + arrow(312, 64, 322, 102, MUTED, 4) +
    box(64, 106, 96, 50, BLUE, '#eff6ff') + box(172, 106, 96, 50, BLUE, '#eff6ff') + box(280, 106, 96, 50, BLUE, '#eff6ff') +
    F(112, 140, '3x²', 26, BLUE) + F(220, 140, '−5x', 26, BLUE) + F(328, 140, '2', 26, BLUE) +
    L(200, 192, '3 hạng tử', '3 terms', 20, INK));
  var picSort = card(F(200, 44, 'P(x) = 2 − x³ + 4x', 26) + arrow(200, 58, 200, 86, MUTED, 4) +
    L(290, 72, 'giảm dần', 'descending', 18, BLUE) +
    F(200, 124, 'P(x) = −x³ + 4x + 2', 28, GREEN) +
    L(200, 172, 'tăng dần: 2 + 4x − x³', 'ascending: 2 + 4x − x³', 20, MUTED));
  var picDegCoef = card(L(108, 36, 'bậc 3', 'degree 3', 20, BLUE) +
    F(108, 104, '−x³', 42, ORANGE) + F(212, 104, '+ 4x', 42) + F(306, 104, '+ 2', 42, GREEN) +
    arrow(98, 136, 102, 116, ORANGE, 3) + arrow(318, 136, 316, 116, GREEN, 3) +
    L(98, 158, 'hệ số cao nhất −1', 'leading coefficient −1', 18, ORANGE) + L(310, 158, 'hệ số tự do 2', 'constant term 2', 18, GREEN) +
    L(200, 204, 'đọc ở dạng thu gọn', 'read from the collected form', 18, MUTED), 230);
  var picFirst = card(F(200, 52, 'x³ + 2x − x³', 34) + F(200, 112, '= 2x', 36, GREEN) +
    L(100, 176, 'bậc 1', 'degree 1', 26, GREEN) + tick(150, 150, 0.9) +
    L(280, 176, 'bậc 3', 'degree 3', 26, RED) + cross(330, 152, 0.9));

  /* ---------- chain E: values and roots of P(x) = x² − x − 2 ---------- */
  var PE = [{ c: 1, e: 2 }, { c: -1, e: 1 }, { c: -2, e: 0 }];
  var XS_E = [-2, -1, 0, 1, 2, 3];
  function n(v) { return (v < 0 ? '−' : '') + Math.abs(v); }
  var picTable = (function () {
    var s = F(200, 36, 'P(x) = x² − x − 2', 24), x0 = 15, w0 = 70, w = 50, y1 = 56, hh = 42;
    s += '<rect x="' + x0 + '" y="' + y1 + '" width="' + (w0 + 6 * w) + '" height="' + 2 * hh + '" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>';
    s += F(x0 + w0 / 2, y1 + 29, 'x', 22, MUTED) + F(x0 + w0 / 2, y1 + hh + 29, 'P(x)', 20, MUTED);
    XS_E.forEach(function (a, i) {
      var v = M.evaluate(PE, a), cx = x0 + w0 + i * w + w / 2;
      if (v === 0) s += '<rect class="root-cell" x="' + (x0 + w0 + i * w) + '" y="' + y1 + '" width="' + w + '" height="' + 2 * hh + '" fill="#dcfce7"/>';
      s += F(cx, y1 + 29, n(a), 20) + F(cx, y1 + hh + 29, n(v), 20, v === 0 ? GREEN : INK);
    });
    for (var i = 0; i <= 6; i++) s += '<line x1="' + (x0 + w0 + i * w) + '" y1="' + y1 + '" x2="' + (x0 + w0 + i * w) + '" y2="' + (y1 + 2 * hh) + '" stroke="' + MUTED + '" stroke-width="1.5"/>';
    s += '<line x1="' + x0 + '" y1="' + (y1 + hh) + '" x2="' + (x0 + w0 + 6 * w) + '" y2="' + (y1 + hh) + '" stroke="' + MUTED + '" stroke-width="1.5"/>';
    return card(s + L(200, 178, 'P(x) = 0 khi x = −1 và x = 2', 'P(x) = 0 when x = −1 and x = 2', 18, GREEN));
  })();
  /* bars drawn to scale: 16 px per unit, axis at y = 120 */
  var picBars = (function () {
    var s = '', y0 = 120, k = 16;
    s += '<line x1="30" y1="' + y0 + '" x2="380" y2="' + y0 + '" stroke="' + INK + '" stroke-width="2.5"/>';
    XS_E.forEach(function (a, i) {
      var v = M.evaluate(PE, a), cx = 70 + i * 56, hgt = Math.abs(v) * k;
      if (v !== 0) {
        s += '<rect class="bar" data-x="' + a + '" data-v="' + v + '" x="' + (cx - 15) + '" y="' + (v > 0 ? y0 - hgt : y0) + '" width="30" height="' + hgt + '" rx="3" fill="' + (v > 0 ? '#93c5fd' : '#fca5a5') + '" stroke="' + (v > 0 ? BLUE : RED) + '" stroke-width="2"/>';
        s += F(cx, v > 0 ? y0 - hgt - 8 : y0 + hgt + 20, n(v), 18, v > 0 ? BLUE : RED);
      } else {
        s += '<circle class="root" cx="' + cx + '" cy="' + y0 + '" r="9" fill="' + GREEN + '"/>' + F(cx, y0 - 16, '0', 18, GREEN);
      }
      s += F(cx, 202, n(a), 18, MUTED);
    });
    return card(s + F(22, 202, 'x', 18, MUTED) + L(200, 234, 'chấm xanh lá: P(x) = 0, là nghiệm', 'green dot: P(x) = 0, a root', 18, GREEN), 260);
  })();
  var picBracket = card(F(200, 36, 'P(x) = x² − x − 2', 22) +
    F(186, 84, 'P(−1) = (−1)² − (−1) − 2', 22, GREEN) + F(186, 120, '= 1 + 1 − 2 = 0', 22, GREEN) + tick(330, 96, 0.8) +
    F(186, 172, '−1² − (−1) − 2 = −2', 22, RED) + cross(330, 152, 0.8) +
    L(200, 208, 'số âm phải có ngoặc', 'a negative number needs brackets', 18, RED), 236);
  var picRootVal = card(F(140, 84, 'P(', 48, INK, 'end') + F(156, 84, '2', 48, BLUE) + F(172, 84, ') =', 48, INK, 'start') + F(262, 84, '0', 48, ORANGE) +
    arrow(110, 132, 148, 98, BLUE, 4) + arrow(300, 132, 268, 98, ORANGE, 4) +
    L(100, 158, 'nghiệm: x = 2', 'root: x = 2', 22, BLUE) + L(310, 158, 'giá trị: 0', 'value: 0', 22, ORANGE));

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, stroke, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(x + w / 2, y + 30, title[0], title[1], { size: 20, weight: 800, fill: stroke }) + inner;
    }
    var s = '<svg viewBox="0 0 400 812" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="812" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,200 L200,232 M160,300 L102,336 M240,300 L298,336 M170,310 L102,552 M230,310 L298,552" stroke="#a78bfa" stroke-width="3" fill="none"/>';
    /* top: algebraic expression, a rectangle x by x + 2 */
    s += cell(8, 8, 384, 192, PURPLE, ['Biểu thức đại số', 'Algebraic expression'],
      row([['x2', 1, { label: false }], ['x', 1, { label: false }], ['x', 1, { label: false }]], 40, 168, 18, 0).s +
      F(100, 190, 'x + 2', 18, MUTED) + F(28, 152, 'x', 18, MUTED) + F(270, 100, 'x(x + 2) = x² + 2x', 19, BLUE) + F(270, 138, 'x = 3:  9 + 6 = 15', 19, GREEN) +
      L(270, 172, 'thay số rồi tính', 'put numbers in', 18, MUTED));
    s += '<circle cx="200" cy="270" r="54" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      L(200, 258, 'Đa thức', 'Polynomial', 19, '#4c1d95') + F(200, 308, 'P(x)', 18, '#4c1d95');
    /* collect */
    s += cell(8, 336, 188, 200, GREEN, ['Thu gọn', 'Collect'],
      tile('x', 1, 34, 392, 24, { font: 18 }) + tile('x', -1, 66, 392, 24, { font: 18 }) + F(130, 434, '= 0', 24, GREEN) +
      F(102, 488, 'x² + x² = 2x²', 18, GREEN) + F(102, 522, '2x + 3x² ≠ 5x³', 18, RED));
    /* sort */
    s += cell(204, 336, 188, 200, BLUE, ['Sắp xếp', 'Sort'],
      F(298, 410, '2 − x³ + 4x', 20) + arrow(298, 422, 298, 448, MUTED, 4) + F(298, 480, '−x³ + 4x + 2', 22, GREEN) +
      L(298, 507, 'luỹ thừa giảm', 'descending powers', 18, MUTED));
    /* degree and coefficients */
    s += cell(8, 552, 188, 252, ORANGE, ['Bậc, hệ số', 'Degree & coeffs'],
      F(102, 636, '−x³ + 4x + 2', 22) + L(102, 672, 'bậc 3', 'degree 3', 18, BLUE) +
      L(102, 716, 'hệ số cao nhất −1', 'leading coeff. −1', 18, ORANGE) + L(102, 760, 'hệ số tự do 2', 'constant term 2', 18, GREEN));   // 46 apart: room for each English line
    /* roots */
    s += cell(204, 552, 188, 252, PURPLE, ['Nghiệm', 'Root'],
      F(298, 636, 'P(a) = 0', 26, PURPLE) + L(298, 676, 'x = a là nghiệm', 'x = a is a root', 18, INK) +
      F(298, 734, 'P(x) = x² − x − 2', 18) + F(298, 770, 'P(−1) = P(2) = 0', 18, GREEN));
    return s + '</svg>';
  })();

  /* ---------- apply: a garden x by x + 2 metres, drawn to scale for x = 5 (20 px per metre) ---------- */
  var figGarden = (function () {
    var u = 20, x0 = 50, y0 = 30, s = '';
    s += '<rect class="garden" x="' + x0 + '" y="' + y0 + '" width="' + 7 * u + '" height="' + 5 * u + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
    for (var i = 1; i < 7; i++) s += '<line x1="' + (x0 + i * u) + '" y1="' + y0 + '" x2="' + (x0 + i * u) + '" y2="' + (y0 + 5 * u) + '" stroke="' + GREEN + '" stroke-width="1" opacity="0.4"/>';
    for (var j = 1; j < 5; j++) s += '<line x1="' + x0 + '" y1="' + (y0 + j * u) + '" x2="' + (x0 + 7 * u) + '" y2="' + (y0 + j * u) + '" stroke="' + GREEN + '" stroke-width="1" opacity="0.4"/>';
    s += F(x0 + 3.5 * u, y0 + 5 * u + 26, 'x + 2', 20, MUTED) + F(x0 - 18, y0 + 2.5 * u + 7, 'x', 20, MUTED);
    return card(s + F(296, 70, 'x = 5', 26, PURPLE) + F(296, 112, '5 m × 7 m', 22) + L(296, 156, 'mỗi ô 1 m²', 'each square 1 m²', 18, MUTED), 200);
  })();

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 9–12 Algebra 1, CC BY 4.0; words and pictures our own) ---------- */
  function rbox(x, y, w, h, stroke, fill, dash, op) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' +
      (dash ? ' stroke-dasharray="7 5"' : '') + (op ? ' opacity="' + op + '"' : '') + '/>';
  }
  var CARDS = [['−x³', '#ffedd5', ORANGE, '−1', 3], ['+4x²', '#dbeafe', BLUE, '4', 2], ['−3x', '#dcfce7', GREEN, '−3', 1], ['+6', '#ede9fe', PURPLE, '6', 0]];
  /* why: Q(x) = −x³ + 4x² − 3x + 6 split into four colour cards, coefficient and degree under each */
  var picColorCards = card(F(200, 34, 'Q(x) = −x³ + 4x² − 3x + 6', 24) +
    CARDS.map(function (c, i) {
      var x = 16 + i * 94;
      return rbox(x, 50, 86, 60, c[2], c[1]) + F(x + 43, 89, c[0], 26, c[2]) +
        L(x + 43, 138, 'hệ số ' + c[3], 'coeff ' + c[3], 18, c[2]) + L(x + 43, 188, 'bậc ' + c[4], 'deg ' + c[4], 18, MUTED);
    }).join(''), 224);
  /* practice what-if: the 4x² card becomes a faded dashed 0x², the other three stay */
  var picZeroCoef = card(
    CARDS.map(function (c, i) {
      var x = 16 + i * 94, s = rbox(x, 16, 86, 50, c[2], c[1]) + F(x + 43, 50, c[0], 22, c[2]);
      if (i === 1) return s + arrow(x + 43, 72, x + 43, 100, MUTED, 3) + rbox(x, 104, 86, 50, MUTED, '#f1f5f9', true, 0.8) + F(x + 43, 138, '0x²', 22, MUTED);
      return s + rbox(x, 104, 86, 50, c[2], c[1]) + F(x + 43, 138, c[0], 22, c[2]);
    }).join('') + L(200, 196, 'Bậc mới = ?', 'New degree = ?', 20, RED), 220);
  /* apply: parking fee sign F(t) = 3t + 15, t = 4 hours, arrow to F(4) = ? */
  var picParking = card(rbox(16, 40, 196, 156, BLUE, '#eff6ff') + L(114, 70, 'Phí gửi xe', 'Parking fee', 18, BLUE) +
    F(114, 128, 'F(t) = 3t + 15', 22) + L(114, 168, 't = 4 giờ', 't = 4 h', 20, INK) +
    arrow(218, 118, 244, 118, MUTED, 4) + rbox(250, 68, 134, 100, ORANGE, '#ffedd5') + F(317, 126, 'F(4) = ?', 24, ORANGE) +
    T(386, 26, 'Minh hoạ', 'Illustration', { size: 18, weight: 800, fill: MUTED, anchor: 'end' }), 220);
  /* apply: price board T(x) = 40x + 30, two identical grey arrows from 40 and 30 to "?" boxes (nothing highlighted) */
  var picShirts = card(rbox(46, 54, 308, 84, '#475569', '#fff') + F(200, 106, 'T(x) = 40x + 30', 28) +
    arrow(198, 120, 150, 170, MUTED, 3) + arrow(286, 120, 300, 170, MUTED, 3) +
    rbox(118, 174, 64, 46, MUTED, '#f1f5f9') + F(150, 205, '?', 24, MUTED) + rbox(268, 174, 64, 46, MUTED, '#f1f5f9') + F(300, 205, '?', 24, MUTED) +
    T(386, 26, 'Minh hoạ', 'Illustration', { size: 18, weight: 800, fill: MUTED, anchor: 'end' }), 234);

  KL.registerLesson({
    id: 'm7-polynomial',
    version: 5,
    minutes: 35,
    summary: q('Vì sao 2x + 3x² không bằng 5x³, dù thử x = 1 thấy khớp? Con dùng thẻ đại số để thu gọn, sắp xếp đa thức và tìm nghiệm.',
      'Why is 2x + 3x² not 5x³, even though x = 1 seems to work? Use algebra tiles to collect, sort a polynomial and find its roots.'),

    terms: [
      { vi: 'biểu thức đại số', en: 'algebraic expression', note: q('biểu thức có thể chứa cả số và chữ; không chứa chữ thì gọi là biểu thức số', 'an expression that may contain numbers and letters; with no letters it is a numerical expression') },
      { vi: 'biến (biến số)', en: 'variable', note: q('chữ đứng thay cho một số nào đó, như x trong 3x + 2', 'a letter standing for some number, like x in 3x + 2') },
      { vi: 'giá trị của biểu thức', en: 'value of an expression', note: q('số tính được khi thay biến bằng một số cho trước', 'the number you get when the variable is replaced by a given number') },
      { vi: 'đơn thức một biến', en: 'monomial in one variable', note: q('tích của một số với một luỹ thừa của biến, như 4x³', 'a number times a power of the variable, like 4x³') },
      { vi: 'hệ số', en: 'coefficient', note: q('số đứng trước luỹ thừa của biến, như số 4 trong 4x³', 'the number in front of the power: 4 in 4x³') },
      { vi: 'đa thức một biến', en: 'polynomial in one variable', note: q('tổng của những đơn thức của cùng một biến', 'a sum of monomials in the same variable') },
      { vi: 'hạng tử', en: 'term', note: q('mỗi đơn thức trong tổng', 'each monomial in the sum') },
      { vi: 'đa thức thu gọn', en: 'collected polynomial', note: q('đa thức không có hai đơn thức nào cùng bậc', 'no two terms have the same degree') },
      { vi: 'bậc của đa thức', en: 'degree of a polynomial', note: q('bậc của hạng tử có bậc cao nhất ở dạng thu gọn', 'the degree of its highest term, in the collected form') },
      { vi: 'hệ số cao nhất', en: 'leading coefficient', note: q('hệ số của hạng tử có bậc cao nhất', 'the coefficient of the highest-degree term') },
      { vi: 'hệ số tự do', en: 'constant term', note: q('hệ số của hạng tử bậc 0, tức là hạng tử không chứa biến', 'the coefficient of the degree-0 term, the term with no variable') },
      { vi: 'nghiệm của đa thức', en: 'root of a polynomial', note: q('số a làm cho P(a) = 0', 'a number a that makes P(a) = 0') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính giá trị và tìm nghiệm của đa thức', en: 'Evaluating a polynomial and finding its roots' },
        url: 'https://www.youtube.com/watch?v=M53J3w-H8is' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thu gọn và sắp xếp đa thức một biến', en: 'Simplifying and ordering a polynomial' },
        url: 'https://www.youtube.com/watch?v=8EvOd1UsxDc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bậc, hệ số cao nhất và hệ số tự do', en: 'Degree, leading coefficient and constant term' },
        url: 'https://www.youtube.com/watch?v=6-9iQtoS-vI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Gom hạng tử đồng dạng bằng thẻ đại số (tiếng Anh)', 'Combining like terms with algebra tiles (English)'),
        url: search('combining like terms with algebra tiles') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bậc, hệ số cao nhất và hệ số tự do (tiếng Anh)', 'Degree, leading coefficient and constant term (English)'),
        url: search('degree leading coefficient constant term polynomial') }
    ],

    steps: {
      hook: {
        scenario: q('Minh muốn viết cho gọn nên ghi 2x + 3x² = 5x³. Bạn ấy thử x = 1 thì vế trái ra 2 + 3 = 5, vế phải ra 5 · 1 = 5. Khớp nhau!',
          'Minh wants a shorter form and writes 2x + 3x² = 5x³. Trying x = 1, the left side is 2 + 3 = 5 and the right side is 5 · 1 = 5. They match!'),
        figure: { svg: picHook, alt: q('2 thẻ x và 3 thẻ vuông x², bên cạnh ghi “= 5x³ ?”. Bên dưới ghi: với x = 1 thì 2 + 3 = 5 và 5 · 1 = 5.', 'Two x tiles and three square x² tiles, next to “= 5x³ ?”. Below: at x = 1, 2 + 3 = 5 and 5 · 1 = 5.') },
        prompt: q('Vậy 2x + 3x² = 5x³ có đúng với mọi x không?', 'So is 2x + 3x² = 5x³ true for every x?'),
        options: [
          { text: q('Đúng, vì thử x = 1 thấy hai vế khớp', 'Yes, because trying x = 1 makes both match') },
          { text: q('Sai, 2x và 3x² khác bậc nhau', 'No, 2x and 3x² differ in degree') },
          { text: q('Sai, phải là 6x³ vì 2·3=6', 'No, it is 6x³ since 2 · 3 = 6') }
        ],
        answer: 1,
        reveal: q('Minh viết sai. Thử x = 2 thì 2x + 3x² = 4 + 12 = 16, còn 5x³ = 5 · 8 = 40. Chỉ một giá trị khớp thì chưa đủ.\nThẻ x và thẻ x² khác hình, khác bậc, nên không gộp được. Chỉ đơn thức cùng bậc mới cộng được, như 2x² + 3x² = 5x².',
          'Minh is wrong. At x = 2, 2x + 3x² = 4 + 12 = 16, but 5x³ = 5 · 8 = 40. One value that matches is not enough.\nThe x tile and the x² tile have different shapes and degrees, so they cannot merge. Only monomials of the same degree add up, like 2x² + 3x² = 5x².')
      },

      explore: {
        intro: q('Mỗi thẻ là một đơn thức: khối x³, hình vuông x², thanh x, ô vuông 1. Thẻ đỏ là thẻ âm. Con đặt thẻ, bấm **Thu gọn**, **Sắp xếp**, rồi thay x bằng số.',
          'Each tile is a monomial: the x³ cube, the x² square, the x strip, the 1 square. Red tiles are negative. Put tiles down, press **Collect**, **Sort**, then put in numbers for x.'),
        widget: 'm7-polynomial/tile-bench',
        tasks: [
          { id: 'not-like', auto: true, text: q('Đặt 2 thẻ x và 3 thẻ x² rồi bấm Thu gọn. Các thẻ có gộp thành 5x³ không?', 'Put 2 x tiles and 3 x² tiles, then press Collect. Do they become 5x³?') },
          { id: 'degree', auto: true, text: q('Tạo một đa thức có thẻ x³, nhưng sau khi thu gọn thì bậc nhỏ hơn 3.', 'Build a polynomial with an x³ tile whose degree, after collecting, is less than 3.') },
          { id: 'sort', auto: true, text: q('Tạo một đa thức có ít nhất 3 hạng tử khác bậc rồi bấm Sắp xếp giảm.', 'Build a polynomial with at least 3 terms of different degrees and press Sort: descending.') },
          { id: 'root', auto: true, text: q('Tạo P(x) = x² − x − 2 rồi thử các giá trị của x. Tìm hai nghiệm của P(x).', 'Build P(x) = x² − x − 2 and try values of x. Find the two roots of P(x).') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Dùng chữ thay cho số', 'Letters standing for numbers'), items: [
            { svg: picKinds, alt: q('Bên trái là 3 · 4 + 2, chỉ có số nên là biểu thức số. Bên phải là 3x + 2, có biến x nên là biểu thức đại số.', 'Left: 3 · 4 + 2, numbers only, a numerical expression. Right: 3x + 2, x is a variable, an algebraic expression.'),
              text: q('Biểu thức không chứa chữ là biểu thức số. Biểu thức có chữ là biểu thức đại số, chữ đó gọi là biến.', 'An expression with no letters is a numerical expression. With letters it is an algebraic expression; each letter is a variable.') },
            { svg: picRect, alt: q('Hình chữ nhật rộng x, dài x + 2, ghép từ 1 thẻ x² và 2 thẻ x. Diện tích x(x + 2) = x² + 2x, chu vi 2(x + x + 2) = 4x + 4.', 'A rectangle x wide and x + 2 long, made of one x² tile and two x tiles. Area x(x + 2) = x² + 2x, perimeter 2(x + x + 2) = 4x + 4.'),
              text: q('Chưa biết chiều rộng thì gọi là x. Ta vẫn viết được diện tích x² + 2x và chu vi 4x + 4.', 'If the width is unknown, call it x. You can still write the area x² + 2x and the perimeter 4x + 4.') },
            { svg: picRectVal, alt: q('Khi x = 3, hình chữ nhật rộng 3, dài 5, có 15 ô vuông. 3 · (3 + 2) = 15 và 9 + 6 = 15.', 'At x = 3 the rectangle is 3 by 5 and holds 15 unit squares. 3 · (3 + 2) = 15 and 9 + 6 = 15.'),
              text: q('Thay x = 3 rồi tính, ta được 15. Đó là giá trị của biểu thức tại x = 3.', 'Put x = 3 in and work it out: 15. That is the value of the expression at x = 3.') }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            prompt: q('Giá trị của biểu thức x² − x tại x = −2 là bao nhiêu?', 'What is the value of x² − x at x = −2?'),
            options: [
              { text: q('6', '6'), correct: true, feedback: q('Đúng vậy. (−2)² − (−2) = 4 + 2 = 6.', 'Right. (−2)² − (−2) = 4 + 2 = 6.') },
              { text: q('−2', '−2'), feedback: q('Con quên ngoặc nên tính −2² = −4. Phải viết (−2)² = 4.', 'You left out the brackets and got −2² = −4. It must be (−2)² = 4.') },
              { text: q('2', '2'), feedback: q('Trừ đi −2 chính là cộng thêm 2, không phải lấy 4 − 2. Con tính lại phép cộng này nhé.', 'Subtracting −2 is the same as adding 2, not doing 4 − 2. Recalculate that sum.') }
            ],
            explain: q('Thay số âm vào biến thì luôn đặt số đó trong ngoặc, rồi mới tính luỹ thừa và dấu.', 'When you put in a negative number, always use brackets, then work out powers and signs.') } },
          { type: 'chain', title: q('Đơn thức một biến', 'Monomials in one variable'), items: [
            { svg: picFour, alt: q('Bốn thẻ: khối lập phương x³ cạnh x, hình vuông x² cạnh x, thanh x dài x rộng 1, ô vuông 1. Thêm một thẻ −x² màu đỏ.', 'Four tiles: an x³ cube of edge x, an x² square of side x, an x strip x by 1, a unit square. Plus a red −x² tile.'),
              text: q('Mỗi thẻ là một đơn thức, gồm một số nhân với một luỹ thừa của x. Thẻ đỏ mang dấu trừ.', 'Each tile is a monomial: a number times a power of x. Red tiles carry a minus sign.') },
            { svg: picMono, alt: q('Trong 4x³, số 4 là hệ số, số mũ 3 là bậc. −x có hệ số −1, bậc 1.', 'In 4x³, 4 is the coefficient and the exponent 3 is the degree. −x has coefficient −1 and degree 1.'),
              text: q('Trong 4x³, số 4 là hệ số, số mũ 3 là bậc. Viết −x thì hệ số là −1.', 'In 4x³, 4 is the coefficient and the exponent 3 is the degree. In −x the coefficient is −1.') },
            { svg: picConst, alt: q('7 = 7x⁰ có bậc 0, vẽ bằng 7 ô vuông đơn vị. Số 0 không có bậc.', '7 = 7x⁰ has degree 0, drawn as 7 unit squares. The number 0 has no degree.'),
              text: q('Một số khác 0, như 7 = 7x⁰, là đơn thức bậc 0. Riêng số 0 không có bậc.', 'A non-zero number, like 7 = 7x⁰, is a monomial of degree 0. The number 0 has no degree.') }
          ] },
          { type: 'chain', title: q('Cộng đơn thức cùng bậc, thu gọn đa thức', 'Add monomials of the same degree, collect'), items: [
            { svg: picLike, alt: q('2 thẻ x² cộng 3 thẻ x² bằng 5 thẻ x².', '2 x² tiles plus 3 x² tiles make 5 x² tiles.'),
              text: q('Hai đơn thức cùng bậc thì cộng hệ số, giữ nguyên luỹ thừa, như 2x² + 3x² = 5x².', 'Monomials of the same degree: add the coefficients, keep the power. 2x² + 3x² = 5x².') },
            { svg: picUnlike, alt: q('2 thẻ x và 3 thẻ x² không gộp được thành 5x³. Với x = 2: 4 + 12 = 16, còn 5 · 8 = 40.', '2 x tiles and 3 x² tiles do not make 5x³. At x = 2: 4 + 12 = 16, but 5 · 8 = 40.'),
              text: q('2x và 3x² khác bậc nên để nguyên. Thử x = 2 thì 16 khác 40.', '2x and 3x² have different degrees, so they stay apart. At x = 2, 16 is not 40.') },
            { svg: picCollect, alt: q('Các thẻ x², x, x, 1, −x, x² gom lại thành 2 thẻ x², 1 thẻ x và 1 thẻ 1. Một thẻ x và thẻ −x gạch bỏ vì tổng bằng 0.', 'Tiles x², x, x, 1, −x, x² are gathered into 2 x² tiles, 1 x tile and 1 unit tile. One x tile and the −x tile are crossed out: they make 0.'),
              text: q('Thu gọn là gom các đơn thức cùng bậc. Thẻ x và thẻ −x khử nhau, còn 2x² + x + 1.', 'Collecting gathers monomials of the same degree. An x and a −x cancel, leaving 2x² + x + 1.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“2x + 3x² = 5x³.”** Sai rồi. 2x và 3x² khác bậc nên không cộng thành một đơn thức. Thử x = 1 thấy khớp chỉ là tình cờ, vì thử x = 2 thì 16 khác 40.',
            '**“2x + 3x² = 5x³.”** Wrong. 2x and 3x² have different degrees, so they do not add up to one monomial. x = 1 matching is luck: at x = 2 you get 16, not 40.') },
          { type: 'chain', title: q('Đa thức: sắp xếp, bậc và các hệ số', 'Polynomials: sorting, degree and coefficients'), items: [
            { svg: picTerms, alt: q('Đa thức A(x) = 3x² − 5x + 2 có 3 hạng tử: 3x², −5x và 2.', 'The polynomial A(x) = 3x² − 5x + 2 has 3 terms: 3x², −5x and 2.'),
              text: q('Đa thức một biến là tổng những đơn thức của cùng một biến. Mỗi đơn thức là một hạng tử.', 'A polynomial in one variable is a sum of monomials in that variable. Each monomial is a term.') },
            { svg: picSort, alt: q('P(x) = 2 − x³ + 4x sắp xếp theo luỹ thừa giảm thành −x³ + 4x + 2, theo luỹ thừa tăng thành 2 + 4x − x³.', 'P(x) = 2 − x³ + 4x in descending powers is −x³ + 4x + 2; in ascending powers 2 + 4x − x³.'),
              text: q('Ta thường sắp xếp hạng tử theo luỹ thừa giảm của biến. Cũng có thể xếp theo luỹ thừa tăng.', 'We usually write the terms in descending powers of the variable. Ascending order is also allowed.') },
            { svg: picDegCoef, alt: q('Trong −x³ + 4x + 2: bậc 3, hệ số cao nhất −1, hệ số tự do 2.', 'In −x³ + 4x + 2: degree 3, leading coefficient −1, constant term 2.'),
              text: q('Hạng tử đầu cho bậc 3 và hệ số cao nhất −1. Hạng tử bậc 0 cho hệ số tự do 2.', 'The first term gives degree 3 and leading coefficient −1. The degree-0 term gives the constant term 2.') },
            { svg: picFirst, alt: q('x³ + 2x − x³ thu gọn còn 2x, có bậc 1, không phải bậc 3.', 'x³ + 2x − x³ collects to 2x: degree 1, not degree 3.'),
              text: q('Phải thu gọn rồi mới tìm bậc, vì x³ + 2x − x³ = 2x nên bậc là 1.', 'Collect before finding the degree: x³ + 2x − x³ = 2x, so the degree is 1.') }
          ] },
          { type: 'figure', svg: picColorCards,
            alt: q('Bốn thẻ màu tách đa thức −x³ + 4x² − 3x + 6 thành 4 hạng tử kèm dấu, dưới mỗi thẻ ghi rõ hệ số và bậc tương ứng.', 'Four colour cards splitting −x³ + 4x² − 3x + 6 into 4 signed terms, with each coefficient and degree below.'),
            caption: q('Dấu trừ luôn đi liền với hệ số: −x³ + 4x² − 3x + 6 có hệ số x³ là −1, x là −3.', 'A minus sign stays attached to the coefficient: in −x³ + 4x² − 3x + 6, the coefficients of x³ and x are −1 and −3.') },
          { type: 'check', question: { id: 'c-degree', type: 'mcq',
            prompt: q('Đa thức 2x² − 3x + 2x³ − 2x³ + 5 có bậc là bao nhiêu?', 'What is the degree of 2x² − 3x + 2x³ − 2x³ + 5?'),
            options: [
              { text: q('2', '2'), correct: true, feedback: q('Chính xác. 2x³ − 2x³ = 0, còn 2x² − 3x + 5 nên bậc là 2.', 'Right. 2x³ − 2x³ = 0, leaving 2x² − 3x + 5, so the degree is 2.') },
              { text: q('3', '3'), feedback: q('Con chưa thu gọn. Hai hạng tử bậc 3 khử nhau nên không còn x³.', 'You did not collect. The two degree-3 terms cancel, so no x³ is left.') },
              { text: q('5', '5'), feedback: q('5 là hệ số tự do, không phải bậc. Bậc là số mũ cao nhất của x sau khi thu gọn.', '5 is the constant term, not the degree. The degree is the highest power of x after collecting.') }
            ],
            explain: q('Thu gọn trước, rồi lấy bậc của hạng tử có bậc cao nhất.', 'Collect first, then take the degree of the highest term.') } },
          { type: 'callout', kind: 'myth', text: q('**“Thấy x³ là bậc 3”** và **“hệ số tự do là bậc”** đều sai. Muốn tìm bậc phải thu gọn trước. Hệ số tự do là hệ số của hạng tử bậc 0, như 5 trong 2x² − 3x + 5.',
            '**“I see x³, so the degree is 3”** and **“the constant term is the degree”** are both wrong. Collect first. The constant term is the coefficient of the degree-0 term, like 5 in 2x² − 3x + 5.') },
          { type: 'chain', title: q('Giá trị và nghiệm của đa thức', 'Values and roots of a polynomial'), items: [
            { svg: picTable, alt: q('Bảng giá trị của P(x) = x² − x − 2: tại x = −2, −1, 0, 1, 2, 3 được 4, 0, −2, −2, 0, 4. Hai ô bằng 0 tô xanh.', 'Table of P(x) = x² − x − 2: at x = −2, −1, 0, 1, 2, 3 the values are 4, 0, −2, −2, 0, 4. The two zeros are green.'),
              text: q('Thay lần lượt từng số vào x để lập bảng giá trị. P(x) bằng 0 tại x = −1 và x = 2.', 'Put each number in for x to make a table of values. P(x) is 0 at x = −1 and x = 2.') },
            { svg: picBars, alt: q('Cột giá trị vẽ đúng tỉ lệ: cột xanh cao 4 ở x = −2 và x = 3, cột đỏ sâu 2 ở x = 0 và x = 1, chấm xanh lá ở x = −1 và x = 2.', 'Value bars to scale: blue bars of height 4 at x = −2 and x = 3, red bars of depth 2 at x = 0 and x = 1, green dots at x = −1 and x = 2.'),
              text: q('Nếu P(a) = 0 thì x = a là một nghiệm của P(x). Đa thức này có hai nghiệm là −1 và 2.', 'If P(a) = 0, then x = a is a root of P(x). This polynomial has two roots: −1 and 2.') },
            { svg: picBracket, alt: q('P(−1) = (−1)² − (−1) − 2 = 1 + 1 − 2 = 0, đúng. Viết −1² − (−1) − 2 = −2 là sai vì thiếu ngoặc.', 'P(−1) = (−1)² − (−1) − 2 = 1 + 1 − 2 = 0, correct. Writing −1² − (−1) − 2 = −2 is wrong: brackets missing.'),
              text: q('Thay số âm thì giữ ngoặc: (−1)² = 1, còn −1² = −1. Thiếu ngoặc là tính sai ngay.', 'Keep brackets for negative numbers: (−1)² = 1, but −1² = −1. Without brackets the answer is wrong.') },
            { svg: picRootVal, alt: q('Với P(2) = 0, số 2 là nghiệm, còn số 0 là giá trị của đa thức.', 'P(2) = 0: 2 is the root, 0 is the value of the polynomial.'),
              text: q('Nghiệm là số thay cho x, còn giá trị là kết quả tính ra. Ở đây 2 là nghiệm, 0 là giá trị.', 'The root is the number put in for x; the value is the result. Here 2 is the root and 0 is the value.') }
          ] },
          { type: 'check', question: { id: 'c-root', type: 'mcq',
            prompt: q('Biết R(x) = x² − 9 và R(3) = 0. Câu nào đúng?', 'R(x) = x² − 9 and R(3) = 0. Which statement is true?'),
            options: [
              { text: q('x = 3 là nghiệm của R(x)', 'x = 3 is a root of R(x)'), correct: true, feedback: q('Đúng. Thay x = 3 thì R(3) = 9 − 9 = 0, nên 3 là một nghiệm.', 'Yes. R(3) = 9 − 9 = 0, so 3 is a root.') },
              { text: q('0 là nghiệm, vì R(3) = 0', '0 is a root, since R(3) = 0'), feedback: q('0 ở đây là giá trị của đa thức. Thử x = 0 thì R(0) = −9, khác 0.', '0 here is the value of the polynomial. At x = 0, R(0) = −9, which is not 0.') },
              { text: q('R(x) chỉ có một nghiệm là 3', 'R(x) has only one root, 3'), feedback: q('Thử x = −3 thì (−3)² − 9 = 0. Vậy −3 cũng là nghiệm.', 'Try x = −3: (−3)² − 9 = 0. So −3 is a root too.') }
            ],
            explain: q('Nghiệm là số a làm cho R(a) = 0. Một đa thức có thể có nhiều nghiệm.', 'A root is a number a that makes R(a) = 0. A polynomial can have several roots.') } },
          { type: 'callout', kind: 'myth', text: q('**“Thay x = −2 thì x² = −2² = −4.”** Sai. −2² nghĩa là −(2²) = −4, còn (−2)² = 4. Thay số âm vào biến thì luôn đặt trong ngoặc.',
            '**“At x = −2, x² = −2² = −4.”** Wrong. −2² means −(2²) = −4, but (−2)² = 4. Always put a negative number in brackets when you substitute.') },
          { type: 'callout', kind: 'myth', text: q('**“Nghiệm là giá trị của đa thức.”** Không phải. Nghiệm là số thay cho x làm đa thức bằng 0. Có đa thức không có nghiệm, như x² + 1, vì x² + 1 luôn lớn hơn hoặc bằng 1.',
            '**“A root is the value of the polynomial.”** No. A root is the number put in for x that makes the polynomial 0. Some polynomials have no root, like x² + 1, which is always at least 1.') },
          { type: 'callout', kind: 'model', text: q('Thẻ chỉ là mô hình. Cạnh thẻ là độ dài nên chỉ vẽ được x dương, và khối x³ vẽ nghiêng cho thấy chiều sâu. Đa thức thì thay được mọi số, kể cả số âm và phân số.',
            'Tiles are only a model. Tile sides are lengths, so they show positive x only, and the x³ cube is drawn slanted to show depth. A polynomial takes any number, negatives and fractions too.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: trên cùng là biểu thức đại số x(x + 2) = x² + 2x, khi x = 3 được 15. Ở giữa là đa thức P(x), nối với bốn ô: Thu gọn (x và −x bằng 0, x² + x² = 2x², 2x + 3x² khác 5x³), Sắp xếp (2 − x³ + 4x thành −x³ + 4x + 2), Bậc và hệ số (bậc 3, hệ số cao nhất −1, hệ số tự do 2), Nghiệm (P(a) = 0; x² − x − 2 có P(−1) = P(2) = 0).',
            'Map: at the top the algebraic expression x(x + 2) = x² + 2x, which is 15 at x = 3. In the middle the polynomial P(x), linked to four boxes: Collect (x and −x make 0, x² + x² = 2x², 2x + 3x² is not 5x³), Sort (2 − x³ + 4x becomes −x³ + 4x + 2), Degree and coefficients (degree 3, leading coefficient −1, constant term 2), Root (P(a) = 0; x² − x − 2 has P(−1) = P(2) = 0).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picRectVal, alt: q('Hình chữ nhật 3 × 5 có 15 ô vuông khi x = 3.', 'A 3 by 5 rectangle with 15 squares when x = 3.'), text: q('Thay số vào biến rồi tính, được giá trị của biểu thức.', 'Put a number in for the variable and work it out: the value.') },
          { svg: picUnlike, alt: q('2x + 3x² khác 5x³.', '2x + 3x² is not 5x³.'), text: q('Chỉ cộng, trừ được các đơn thức cùng bậc.', 'Only monomials of the same degree can be added or subtracted.') },
          { svg: picSort, alt: q('2 − x³ + 4x sắp xếp thành −x³ + 4x + 2.', '2 − x³ + 4x sorted into −x³ + 4x + 2.'), text: q('Thu gọn rồi sắp xếp theo luỹ thừa giảm của biến.', 'Collect, then sort by descending powers of the variable.') },
          { svg: picDegCoef, alt: q('Bậc 3, hệ số cao nhất −1, hệ số tự do 2.', 'Degree 3, leading coefficient −1, constant term 2.'), text: q('Bậc, hệ số cao nhất, hệ số tự do đọc ở dạng thu gọn.', 'Read degree, leading coefficient and constant term from the collected form.') },
          { svg: picBracket, alt: q('(−1)² = 1, còn −1² = −1.', '(−1)² = 1, but −1² = −1.'), text: q('Thay số âm vào biến thì luôn đặt trong ngoặc.', 'Put a negative number in brackets when you substitute.') },
          { svg: picRootVal, alt: q('P(2) = 0 nên 2 là nghiệm.', 'P(2) = 0, so 2 is a root.'), text: q('x = a là nghiệm khi P(a) = 0.', 'x = a is a root when P(a) = 0.') }
        ],
        links: [
          { lesson: 'm7-rational', note: q('Hệ số và số thay vào x có thể là số hữu tỉ bất kì, như −2 hay 0,5. Quy tắc dấu của số hữu tỉ dùng ngay khi tính giá trị.', 'Coefficients and the numbers put in for x can be any rational number, like −2 or 0.5. The sign rules for rational numbers are used when you work out values.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-collected', type: 'classify', kind: 'explain',
            prompt: q('Đa thức nào đã thu gọn, đa thức nào chưa?', 'Which polynomials are collected, and which are not?'),
            buckets: [ { id: 'yes', label: q('Đã thu gọn', 'Collected') }, { id: 'no', label: q('Chưa thu gọn', 'Not collected') } ],
            items: [
              { text: q('x² + 2x + 1', 'x² + 2x + 1'), bucket: 'yes', feedback: q('Ba hạng tử có bậc 2, 1, 0, không có hai hạng tử nào cùng bậc.', 'The three terms have degrees 2, 1, 0: no two share a degree.') },
              { text: q('3x − x + 5', '3x − x + 5'), bucket: 'no', feedback: q('3x và −x cùng bậc 1, gộp lại được 2x + 5.', '3x and −x both have degree 1; they collect to 2x + 5.') },
              { text: q('2x + 3x²', '2x + 3x²'), bucket: 'yes', feedback: q('2x và 3x² khác bậc nên không gộp được. Đa thức này đã thu gọn rồi.', '2x and 3x² have different degrees, so nothing merges. It is already collected.') },
              { text: q('4 − x² + 2x²', '4 − x² + 2x²'), bucket: 'no', feedback: q('−x² và 2x² cùng bậc 2, gộp lại được x².', '−x² and 2x² both have degree 2; together they make x².') },
              { text: q('x³ − x', 'x³ − x'), bucket: 'yes', feedback: q('Bậc 3 và bậc 1 khác nhau, nên đã thu gọn.', 'Degrees 3 and 1 differ, so it is collected.') },
              { text: q('5x⁴ + 1 − 5x⁴', '5x⁴ + 1 − 5x⁴'), bucket: 'no', feedback: q('5x⁴ và −5x⁴ khử nhau, đa thức thu gọn chỉ còn 1.', '5x⁴ and −5x⁴ cancel; the collected form is just 1.') }
            ],
            explain: q('Đa thức thu gọn là đa thức không có hai đơn thức nào cùng bậc.', 'A collected polynomial has no two monomials of the same degree.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình tính P(x) = x² + 3x tại x = −2 như sau: −2² + 3 · (−2) = −4 − 6 = −10. Bình sai ở đâu?', 'Binh works out P(x) = x² + 3x at x = −2 like this: −2² + 3 · (−2) = −4 − 6 = −10. Where is the mistake?'),
            options: [
              { text: q('Thiếu ngoặc: (−2)² = 4', 'Missing brackets: (−2)² = 4'), correct: true, feedback: q('Chuẩn rồi. (−2)² = 4, nên P(−2) = 4 − 6 = −2.', 'Exactly. (−2)² = 4, so P(−2) = 4 − 6 = −2.') },
              { text: q('Sai ở phép nhân sau: 3 · (−2) = 6', 'Wrong product: it must be 3 · (−2) = 6'), feedback: q('Số dương nhân số âm ra số âm, nên 3 · (−2) = −6. Phần này Bình làm đúng.', 'A positive times a negative is negative: 3 · (−2) = −6. Binh got this part right.') },
              { text: q('Bình tính đúng cả hai bước, P(−2) = −10', 'Binh did both steps right: P(−2) = −10'), feedback: q('−2² là −(2²) = −4, nhưng x² tại x = −2 là (−2)² = 4. Kết quả đúng là −2.', '−2² is −(2²) = −4, but x² at x = −2 is (−2)² = 4. The right answer is −2.') }
            ],
            explain: q('Thay số âm vào biến thì đặt trong ngoặc. Bình phương một số âm luôn ra số dương.', 'Put a negative number in brackets. The square of a negative number is always positive.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('P(x) = −2x³ + x² + 7 có bậc 3. Nếu cộng thêm hạng tử 2x³ thì sao?', 'P(x) = −2x³ + x² + 7 has degree 3. What happens if you add the term 2x³?'),
            options: [
              { text: q('Bậc thành 2, hệ số cao nhất là 1', 'Now degree 2, leading coefficient 1'), correct: true, feedback: q('Đúng thế. −2x³ + 2x³ = 0, còn x² + 7 nên bậc 2, hệ số cao nhất 1.', 'Right. −2x³ + 2x³ = 0, leaving x² + 7: degree 2, leading coefficient 1.') },
              { text: q('Vẫn bậc 3, hệ số cao nhất là 0', 'Still degree 3, leading coefficient 0'), feedback: q('Hệ số cao nhất của đa thức thu gọn phải khác 0. Hạng tử bậc 3 đã mất nên bậc giảm.', 'The leading coefficient of a collected polynomial is never 0. The degree-3 term is gone, so the degree drops.') },
              { text: q('Bậc thành 6, vì cộng số mũ 3 + 3 = 6', 'Degree becomes 6, since 3 + 3 = 6'), feedback: q('Cộng hai đơn thức cùng bậc thì cộng hệ số, giữ nguyên số mũ. Số mũ không cộng lại.', 'Adding monomials of the same degree adds the coefficients and keeps the exponent. Exponents are not added.') }
            ],
            explain: q('Thêm một hạng tử có thể khử mất hạng tử bậc cao nhất, nên luôn thu gọn rồi mới đọc bậc.', 'A new term can cancel the highest term, so always collect before reading the degree.') },
          { id: 'm7-po-whatif-zero-coef', type: 'mcq', kind: 'what-if',
            prompt: q('Đa thức Q(x) = −x³ + 4x² − 3x + 6 có bậc 3. Nếu đổi hệ số của x² từ 4 thành 0, bậc của đa thức mới là bao nhiêu?', 'The polynomial Q(x) = −x³ + 4x² − 3x + 6 has degree 3. If the coefficient of x² changes from 4 to 0, what is the new degree?'),
            figure: { svg: picZeroCoef, alt: q('Bốn thẻ hạng tử của −x³ + 4x² − 3x + 6, trong đó thẻ 4x² đổi thành 0x² mờ nét đứt, ba thẻ kia giữ nguyên.', 'Four term cards for −x³ + 4x² − 3x + 6 with the 4x² card faded to dashed 0x² and the other three unchanged.') },
            options: [
              { text: q('Vẫn là bậc 3, vì hạng tử −x³ còn', 'Still degree 3, since −x³ stays'), correct: true, feedback: q('Đúng. Đa thức mới là −x³ − 3x + 6; hạng tử bậc cao nhất vẫn là −x³ nên bậc không đổi.', 'Right. The new polynomial is −x³ − 3x + 6; its highest term is still −x³, so the degree stays 3.') },
              { text: q('Giảm xuống bậc 2, vì mất một hạng tử', 'Drops to degree 2, because one term vanished'), feedback: q('Bậc chỉ phụ thuộc số mũ cao nhất còn lại, không phụ thuộc số hạng tử. Hạng tử −x³ vẫn có bậc 3.', 'Degree depends on the highest power left, not the count of terms. The term −x³ still has degree 3.') },
              { text: q('Còn bậc 1, vì không còn x²', 'Now degree 1, since x² is gone'), feedback: q('Khuyết x² chỉ làm đa thức thiếu bậc 2, còn hạng tử −x³ vẫn có số mũ 3 cao nhất.', 'Missing x² only leaves a gap at degree 2; −x³ still has the highest power, 3.') }
            ],
            explain: q('Đổi một hệ số thành 0 chỉ làm giảm bậc khi đó là hệ số của hạng tử bậc cao nhất. Ở đây −x³ giữ nguyên nên bậc vẫn là 3.', 'Changing a coefficient to 0 lowers the degree only for the highest term. Since −x³ stays, the degree is still 3.') },

          { id: 'p-root', type: 'mcq', kind: 'explain',
            prompt: q('Q(x) = x² − 3x có Q(1) = −2. Lan nói: “−2 là một nghiệm của Q(x)”. Ý nào đúng?', 'Q(x) = x² − 3x has Q(1) = −2. Lan says: “−2 is a root of Q(x)”. Which is right?'),
            options: [
              { text: q('Lan sai, −2 chỉ là giá trị Q(1)', 'Lan is wrong: −2 is just Q(1)'), correct: true, feedback: q('Đúng. Nghiệm là số x làm Q(x) = 0. Q(−2) = 4 + 6 = 10, khác 0.', 'Right. A root is a number x that makes Q(x) = 0. Q(−2) = 4 + 6 = 10, not 0.') },
              { text: q('Lan đúng, vì Q(1) ra −2', 'Lan is right, Q(1) is −2'), feedback: q('Con đang lẫn giá trị với nghiệm. Muốn biết −2 có phải nghiệm không thì phải tính Q(−2).', 'You are mixing up value and root. To test −2 you must work out Q(−2).') },
              { text: q('Lan sai, vì số x = 1 mới là nghiệm', 'Lan is wrong: x = 1 is the real root'), feedback: q('Q(1) = −2, khác 0, nên 1 không phải nghiệm. Hai nghiệm của Q(x) là 0 và 3.', 'Q(1) = −2, not 0, so 1 is not a root. The roots of Q(x) are 0 and 3.') }
            ],
            explain: q('Nghiệm là số thay cho x làm đa thức bằng 0, còn giá trị là kết quả tính được.', 'A root is the number put in for x that makes the polynomial 0; the value is the result you get.') },

          { id: 'p-value', type: 'numeric', kind: 'compute',
            prompt: q('Tính giá trị của A(x) = 2x² − 5x + 1 tại x = −1.', 'Work out A(x) = 2x² − 5x + 1 at x = −1.'),
            answer: 8, tolerance: 0,
            commonErrors: [
              { value: 4, feedback: q('Con quên ngoặc nên tính x² = −1. Đúng ra (−1)² = 1, nên 2x² = 2.', 'You forgot the brackets and got x² = −1. Really (−1)² = 1, so 2x² = 2.') },
              { value: -2, feedback: q('Con viết −5x thành −5. Đúng ra −5 · (−1) = 5, phải cộng 5.', 'You turned −5x into −5. Really −5 · (−1) = 5, so add 5.') }
            ],
            wrongFeedback: q('Con thay x = −1 có ngoặc vào từng hạng tử: 2 · (−1)², −5 · (−1) và 1.', 'Put x = −1, in brackets, into each term: 2 · (−1)², −5 · (−1) and 1.'),
            explain: q('2 · 1 + 5 + 1 = 8.', '2 · 1 + 5 + 1 = 8.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các hạng tử của P(x) = 5x − 2x³ + 7 + x² theo luỹ thừa giảm của biến.', 'Put the terms of P(x) = 5x − 2x³ + 7 + x² in descending powers of the variable.'),
            items: [
              { text: q('−2x³', '−2x³') },
              { text: q('x²', 'x²') },
              { text: q('5x', '5x') },
              { text: q('7', '7') }
            ],
            wrongFeedback: q('Con nhìn số mũ của x, không nhìn hệ số. Số mũ lần lượt là 3, 2, 1, 0.', 'Look at the power of x, not the coefficient. The powers go 3, 2, 1, 0.'),
            explain: q('P(x) = −2x³ + x² + 5x + 7. Mỗi dấu trừ phải đi kèm với hạng tử ngay sau đó.', 'P(x) = −2x³ + x² + 5x + 7. Each minus sign moves with its term.') },

          { id: 'p-constant', type: 'mcq', kind: 'explain',
            prompt: q('Thu gọn P(x) = 3x − x³ + 5 + 2x³ − 4. Hệ số tự do của P(x) là bao nhiêu?', 'Collect P(x) = 3x − x³ + 5 + 2x³ − 4. What is its constant term?'),
            options: [
              { text: q('1', '1'), correct: true, feedback: q('Đúng. 5 − 4 = 1, nên P(x) = x³ + 3x + 1 có hệ số tự do 1.', 'Right. 5 − 4 = 1, so P(x) = x³ + 3x + 1 has constant term 1.') },
              { text: q('5', '5'), feedback: q('Con quên hạng tử −4. Hai số 5 và −4 cùng bậc 0 nên phải gộp lại.', 'You missed the −4. The numbers 5 and −4 both have degree 0, so they combine.') },
              { text: q('3', '3'), feedback: q('3 là bậc của P(x), không phải hệ số tự do. Hệ số tự do là hạng tử không chứa biến.', '3 is the degree of P(x), not the constant term. The constant term has no variable.') }
            ],
            explain: q('Hệ số tự do là hệ số của hạng tử bậc 0 trong dạng thu gọn.', 'The constant term is the coefficient of the degree-0 term in the collected form.') }
        ]
      },

      apply: {
        intro: q('Đa thức giúp ta tính trước khi biết số cụ thể: diện tích vườn, độ cao quả bóng, tiền còn lại.', 'Polynomials let you work things out before you know the numbers: a garden\'s area, a ball\'s height, money left over.'),
        figure: { svg: figGarden,
          alt: q('Mảnh vườn hình chữ nhật rộng x mét, dài x + 2 mét, vẽ đúng tỉ lệ khi x = 5: 5 m × 7 m, kẻ ô mỗi ô 1 m².', 'A rectangular garden x metres wide and x + 2 metres long, drawn to scale for x = 5: 5 m by 7 m, with 1 m² squares.'),
          caption: q('Diện tích mảnh vườn là x(x + 2) = x² + 2x (m²).', 'The garden\'s area is x(x + 2) = x² + 2x (m²).') },
        questions: [
          { id: 'a-garden', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối diện tích hình chữ nhật với giá trị đa thức x² + 2x\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hình chữ nhật (Lớp 3)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Rectangle area (Gr 3)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">rộng x, dài x + 2</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">width x, length x + 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Diện tích = dài × rộng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Area = length × width</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Đa thức một biến</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Polynomial value</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">S(x) = x² + 2x</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Thay giá trị x để tính S</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Substitute x to find S</text></g></svg>", alt: {"vi":"Diện tích mảnh vườn viết thành đa thức x² + 2x; thay giá trị x vào để tính diện tích cụ thể.","en":"The garden area is written as x² + 2x; substitute the value of x to evaluate it."} },
            prompt: q('Mảnh vườn rộng x mét, dài x + 2 mét nên diện tích là x² + 2x. Khi x = 5, diện tích là bao nhiêu?', 'The garden is x metres wide and x + 2 metres long, so its area is x² + 2x. When x = 5, what is the area?'),
            answer: 35, tolerance: 0, unit: q('m²', 'm²'),
            commonErrors: [
              { value: 25, feedback: q('Đó mới là x² = 25. Con cộng thêm 2x = 10 nữa.', 'That is only x² = 25. Add 2x = 10 as well.') },
              { value: 49, feedback: q('Con tính như hình vuông cạnh 7, nhưng mảnh vườn rộng 5, dài 7.', 'You used a 7 by 7 square, but the garden is 5 wide and 7 long.') },
              { value: 24, feedback: q('24 là chu vi 4x + 4. Câu này hỏi diện tích.', '24 is the perimeter 4x + 4. This asks for the area.') }
            ],
            wrongFeedback: q('Con thay x = 5 vào từng hạng tử: x² = 25 và 2x = 10.', 'Put x = 5 into each term: x² = 25 and 2x = 10.'),
            explain: q('25 + 10 = 35 m², đúng bằng 5 · 7 = 35 ô trong hình.', '25 + 10 = 35 m², the same as the 5 · 7 = 35 squares in the picture.') },

          { id: 'a-ball', type: 'mcq', kind: 'real-world',
            prompt: q('Ném một quả bóng thẳng lên từ mặt đất. Độ cao của bóng sau t giây là h(t) = 20t − 5t² (mét, bỏ qua sức cản không khí). Sau bao lâu bóng rơi về mặt đất?', 'A ball is thrown straight up from the ground. Its height after t seconds is h(t) = 20t − 5t² metres (ignoring air resistance). When does it land?'),
            options: [
              { text: q('Sau 4 giây', 'After 4 seconds'), correct: true, feedback: q('Đúng. h(4) = 80 − 80 = 0. Nghiệm t = 0 là lúc vừa ném, nghiệm t = 4 là lúc chạm đất.', 'Right. h(4) = 80 − 80 = 0. The root t = 0 is the throw; the root t = 4 is the landing.') },
              { text: q('Sau 20 giây', 'After 20 seconds'), feedback: q('20 là một hệ số, không phải nghiệm. Thử h(20) = 400 − 2 000, khác 0.', '20 is a coefficient, not a root. h(20) = 400 − 2000, which is not 0.') },
              { text: q('Sau 0 giây', 'After 0 seconds'), feedback: q('t = 0 cũng là nghiệm, nhưng đó là lúc bóng vừa rời tay. Bóng chạm đất ở nghiệm còn lại.', 't = 0 is a root too, but that is when the ball leaves the hand. It lands at the other root.') }
            ],
            explain: q('Bóng ở mặt đất khi h(t) = 0. Đa thức này có hệ số tự do 0 nên t = 0 là một nghiệm; nghiệm còn lại là t = 4.', 'The ball is on the ground when h(t) = 0. The constant term is 0, so t = 0 is a root; the other root is t = 4.') },

          { id: 'a-pens', type: 'numeric', kind: 'real-world',
            prompt: q('Con có 40 nghìn đồng, mua 5 cây bút, mỗi cây giá x nghìn đồng. Số tiền còn lại là 40 − 5x. Nếu mua xong vừa hết tiền thì mỗi cây bút giá bao nhiêu nghìn đồng?', 'You have 40 thousand dong and buy 5 pens at x thousand dong each. The money left is 40 − 5x. If the money runs out exactly, how much is each pen, in thousand dong?'),
            answer: 8, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 35, feedback: q('Con đang lấy 40 − 5. Ta cần tìm giá mỗi cây bút x sao cho 40 − 5x = 0.', 'You did 40 − 5. You need the price x that makes 40 − 5x = 0.') },
              { value: 200, feedback: q('200 là 40 · 5. Năm cây bút hết 40 nghìn thì mỗi cây phải rẻ hơn 40.', '200 is 40 · 5. Five pens cost 40 thousand, so each must cost less than 40.') }
            ],
            wrongFeedback: q('Hết tiền nghĩa là 40 − 5x = 0. Con tìm nghiệm của đa thức này.', 'Running out means 40 − 5x = 0. Find the root of this polynomial.'),
            explain: q('40 − 5 · 8 = 0, nên x = 8 là nghiệm, tức mỗi cây bút giá 8 nghìn đồng.', '40 − 5 · 8 = 0, so x = 8 is the root: each pen costs 8 thousand dong.') },
          { id: 'm7-po-apply-parking-fee', type: 'mcq', kind: 'real-world',
            prompt: q('Phí gửi xe tính theo đa thức F(t) = 3t + 15 (nghìn đồng), với t là số giờ gửi (minh hoạ). Gửi 4 giờ phải trả bao nhiêu nghìn đồng?', 'Car parking at a lot follows the polynomial F(t) = 3t + 15 (thousand dong) for t hours (illustrative). How many thousand dong does a 4-hour stay cost?'),
            figure: { svg: picParking, alt: q('Bảng giá bãi xe ghi đa thức F(t) = 3t + 15 với thời gian t = 4 giờ và mũi tên sang ô F(4) = ?.', 'A parking fee sign showing F(t) = 3t + 15 for t = 4 hours with an arrow to F(4) = ?.') },
            options: [
              { text: q('27 nghìn đồng', '27 thousand dong'), correct: true, feedback: q('Đúng. Thay t = 4 vào F(t) = 3t + 15 được F(4) = 3 · 4 + 15 = 12 + 15 = 27 nghìn đồng.', 'Right. Put t = 4 into F(t) = 3t + 15 to get F(4) = 3 · 4 + 15 = 12 + 15 = 27 thousand dong.') },
              { text: q('57 nghìn đồng', '57 thousand dong'), feedback: q('Con cộng 4 + 15 = 19 trước rồi mới nhân 3. Phải tính phép nhân 3 · 4 = 12 trước khi cộng 15.', 'You added 4 + 15 = 19 before multiplying by 3. Multiply 3 · 4 = 12 first, then add 15.') },
              { text: q('22 nghìn đồng', '22 thousand dong'), feedback: q('Con cộng 3 + 4 + 15 = 22 rồi. Số 3 đứng sát t là phép nhân 3 · t, con tính lại nhé.', 'You added 3 + 4 + 15 = 22. The 3 next to t means 3 · t, so recalculate.') }
            ],
            explain: q('Thay t = 4 vào đa thức F(t) = 3t + 15: F(4) = 3 · 4 + 15 = 27 (nghìn đồng).', 'Substitute t = 4 into F(t) = 3t + 15: F(4) = 3 · 4 + 15 = 27 (thousand dong).') },
          { id: 'm7-po-apply-print-shirts', type: 'mcq', kind: 'real-world',
            prompt: q('Tiệm in áo lớp tính tiền theo đa thức T(x) = 40x + 30 (nghìn đồng), với x là số chiếc áo (minh hoạ). Số 30 cho biết điều gì?', 'A shop prints class T-shirts for T(x) = 40x + 30 (thousand dong), where x is the number of shirts (illustrative). What does the 30 tell you?'),
            figure: { svg: picShirts, alt: q('Bảng giá ghi T(x) = 40x + 30 với hai mũi tên cùng màu xám chỉ vào 40 và 30, mỗi mũi tên gắn dấu hỏi.', 'A price board showing T(x) = 40x + 30 with two identical grey arrows pointing to 40 and 30, each labelled with a question mark.') },
            options: [
              { text: q('Phí cố định cho mỗi đơn', 'A fixed fee per order'), correct: true, feedback: q('Đúng. 30 là hệ số tự do, không đi với x, nên không đổi khi số áo thay đổi. Kể cả T(1) cũng có 30 nghìn này.', 'Right. 30 is the constant term, not multiplied by x, so it stays fixed no matter how many shirts are printed, even for T(1).') },
              { text: q('Giá tiền in cho từng chiếc áo', 'The printing cost of each shirt'), feedback: q('Giá mỗi áo là hệ số của x, tức 40 nghìn đồng. In thêm 1 áo thì tiền tăng 40, không phải 30.', 'The price per shirt is the coefficient of x, 40 thousand dong. Each extra shirt adds 40, not 30.') },
              { text: q('Tổng số chiếc áo cả lớp đặt in', 'The total number of shirts ordered'), feedback: q('Số áo là biến x. Số 30 đứng riêng, không phụ thuộc x, con xem nó ứng với khoản nào nhé.', 'The number of shirts is the variable x. 30 stands alone and does not depend on x; check what charge that represents.') }
            ],
            explain: q('Trong T(x) = 40x + 30, hạng tử 40x thay đổi theo số áo, còn hệ số tự do 30 là khoản trả một lần.', 'In T(x) = 40x + 30, the term 40x changes with the number of shirts, while the constant term 30 is a one-time fixed fee.') }
        ],
        mission: q('Trên giấy kẻ ô, con vẽ hình chữ nhật rộng x ô, dài x + 2 ô với x = 2, 3, 4. Đếm số ô trong mỗi hình rồi so với x² + 2x.',
          'On squared paper, draw rectangles x squares wide and x + 2 squares long for x = 2, 3, 4. Count the squares in each and compare with x² + 2x.')
      },

      review: {
        cards: [
          { id: 'expr-kinds', front: q('3 · 4 + 2 và 3x + 2 khác nhau thế nào?', 'How do 3 · 4 + 2 and 3x + 2 differ?'),
            back: q('3 · 4 + 2 chỉ có số, là biểu thức số. 3x + 2 có biến x, là biểu thức đại số.', '3 · 4 + 2 has only numbers: a numerical expression. 3x + 2 has the variable x: an algebraic expression.'),
            figure: { svg: picKinds, alt: q('Biểu thức số 3 · 4 + 2 và biểu thức đại số 3x + 2.', 'The numerical expression 3 · 4 + 2 and the algebraic expression 3x + 2.') } },
          { id: 'neg-bracket', front: q('Vì sao phải viết (−2)² chứ không viết −2² khi thay x = −2 vào x²?', 'Why write (−2)² and not −2² when you put x = −2 into x²?'),
            back: q('Vì (−2)² = 4 còn −2² = −(2²) = −4. Thiếu ngoặc là ra sai dấu.', 'Because (−2)² = 4 but −2² = −(2²) = −4. Without brackets the sign comes out wrong.') },
          { id: 'myth-5x3', front: q('Vì sao 2x + 3x² không bằng 5x³, dù thử x = 1 thấy khớp?', 'Why is 2x + 3x² not 5x³, even though x = 1 matches?'),
            back: q('Vì 2x và 3x² khác bậc nên không cộng được. Thử x = 2 thì 16 khác 40.', '2x and 3x² have different degrees, so they cannot be added. At x = 2, 16 is not 40.'),
            figure: { svg: picUnlike, alt: q('2x + 3x² khác 5x³, vì với x = 2 thì 16 khác 40.', '2x + 3x² is not 5x³: at x = 2, 16 is not 40.') } },
          { id: 'collect-first', front: q('Tìm bậc của x³ + 2x − x³ thế nào?', 'How do you find the degree of x³ + 2x − x³?'),
            back: q('Thu gọn trước thì còn 2x, nên bậc là 1, không phải 3.', 'Collect first: 2x is left, so the degree is 1, not 3.'),
            figure: { svg: picFirst, alt: q('x³ + 2x − x³ = 2x có bậc 1.', 'x³ + 2x − x³ = 2x has degree 1.') } },
          { id: 'coefs', front: q('Trong −x³ + 4x + 2, đâu là bậc, hệ số cao nhất, hệ số tự do?', 'In −x³ + 4x + 2, what are the degree, the leading coefficient and the constant term?'),
            back: q('Bậc 3, hệ số cao nhất −1, hệ số tự do 2.', 'Degree 3, leading coefficient −1, constant term 2.') },
          { id: 'missing-power', front: q('P(x) = −x³ + 4x + 2 không có x². Có viết thêm x² vào được không?', 'P(x) = −x³ + 4x + 2 has no x². Can you still write an x² term?'),
            back: q('Được, viết P(x) = −x³ + 0x² + 4x + 2, coi hệ số của x² là 0.', 'Yes: P(x) = −x³ + 0x² + 4x + 2, treating the coefficient of x² as 0.') },
          { id: 'root-def', front: q('Khi nào x = a là nghiệm của đa thức P(x)?', 'When is x = a a root of P(x)?'),
            back: q('Khi P(a) = 0. Ví dụ x² − x − 2 có nghiệm −1 và 2.', 'When P(a) = 0. For example x² − x − 2 has roots −1 and 2.'),
            figure: { svg: picBars, alt: q('Cột giá trị của x² − x − 2, chấm xanh ở x = −1 và x = 2.', 'Value bars of x² − x − 2, green dots at x = −1 and x = 2.') } },
          { id: 'no-root', front: q('Vì sao x² + 1 không có nghiệm?', 'Why does x² + 1 have no root?'),
            back: q('Vì x² ≥ 0 với mọi x, nên x² + 1 ≥ 1, không bao giờ bằng 0.', 'x² ≥ 0 for every x, so x² + 1 ≥ 1 and is never 0.') },
          { id: 'const-root', front: q('Đa thức có hệ số tự do bằng 0, như 3x² − 5x, luôn có nghiệm nào?', 'A polynomial with constant term 0, like 3x² − 5x, always has which root?'),
            back: q('x = 0, vì thay x = 0 thì mọi hạng tử chứa x đều bằng 0.', 'x = 0, because every term with x becomes 0 at x = 0.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-polynomial", {
 "figures": {
  "p-collected": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"84\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"60\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">x²+2x</text><rect x=\"112\" y=\"20\" width=\"84\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"154\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">x+3x</text><rect x=\"206\" y=\"20\" width=\"84\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"248\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">3x²−1</text><rect x=\"300\" y=\"20\" width=\"84\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"342\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" fill=\"#7c3aed\">2x²+x²</text><rect x=\"24\" y=\"106\" width=\"164\" height=\"90\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Đã thu gọn</text><text class=\"en\" x=\"106\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Simplified</text></g><rect x=\"212\" y=\"106\" width=\"164\" height=\"90\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Chưa thu gọn</text><text class=\"en\" x=\"294\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Not simplified</text></g></svg>",
   "alt": {
    "vi": "Hai hộp phân loại Đã thu gọn và Chưa thu gọn bên dưới bốn thẻ đa thức.",
    "en": "Two sorting bins for Simplified and Not simplified below four polynomial cards."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"20\" width=\"352\" height=\"122\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">P(x) = x² + 3x   (x = −2)</text><rect x=\"64\" y=\"92\" width=\"46\" height=\"30\" rx=\"6\" fill=\"#fee2e2\"/><line x1=\"66\" y1=\"123\" x2=\"108\" y2=\"123\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"87\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−2²</text><text x=\"116\" y=\"114\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">+ 3·(−2) = −4 − 6 = −10</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Thiếu gì ở đây?</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">What is missing?</text></g></svg>",
   "alt": {
    "vi": "Bài làm của Bình tính P(−2) với phần −2² được gạch chân đỏ kèm câu hỏi.",
    "en": "Binh work computing P(-2) with -2 squared underlined in red asking what is missing."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"44\" y=\"114\" width=\"84\" height=\"48\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"86\" y=\"145\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">−2x³</text><text x=\"234\" y=\"145\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">+ x² + 7</text><rect x=\"44\" y=\"24\" width=\"84\" height=\"44\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"86\" y=\"53\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">+2x³</text><line x1=\"86\" y1=\"72\" x2=\"86\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"86,108 82.4,100 89.6,100\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"264\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Cộng thêm 2x³</text><text class=\"en\" x=\"264\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Add 2x³</text></g><text x=\"348\" y=\"146\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Đa thức −2x³ + x² + 7 có khối +2x³ đang bay tới gần khối đỏ −2x³.",
    "en": "Polynomial -2x³ + x² + 7 with a blue +2x³ block approaching the red -2x³ block."
   }
  },
  "p-root": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><text x=\"42\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">x = 1</text><line x1=\"74\" y1=\"80\" x2=\"100\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"107,80 100,83.2 100,76.9\" fill=\"#2563eb\"/><rect x=\"110\" y=\"46\" width=\"160\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"190\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Q(x) = x² − 3x</text><line x1=\"274\" y1=\"80\" x2=\"295\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"302,80 295,83.2 295,76.9\" fill=\"#dc2626\"/><rect x=\"306\" y=\"54\" width=\"76\" height=\"52\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"344\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">−2</text><circle cx=\"66\" cy=\"168\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"60.2\" cy=\"164.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"71.8\" cy=\"164.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M59.7,171.6 Q66,177.9 72.3,171.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"104\" y=\"138\" width=\"256\" height=\"60\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"232\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">−2 là nghiệm!</text><text class=\"en\" x=\"232\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">-2 is a root!</text></g></svg>",
   "alt": {
    "vi": "Cỗ máy Q(x) = x² − 3x nhận x = 1 ra −2, cùng lời Lan nói −2 là nghiệm.",
    "en": "Function machine Q(x) = x^2 - 3x taking x = 1 and outputting -2 with Lan comment."
   }
  },
  "p-value": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><rect x=\"14\" y=\"58\" width=\"72\" height=\"44\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"50\" y=\"87\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">x = −1</text><line x1=\"90\" y1=\"80\" x2=\"111\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"118,80 111,83.2 111,76.9\" fill=\"#2563eb\"/><rect x=\"122\" y=\"44\" width=\"168\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"206\" y=\"86\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#059669\">2x² − 5x + 1</text><line x1=\"294\" y1=\"80\" x2=\"315\" y2=\"80\" stroke=\"#059669\" stroke-width=\"2.5\"/><polygon points=\"322,80 315,83.2 315,76.9\" fill=\"#059669\"/><rect x=\"326\" y=\"54\" width=\"56\" height=\"52\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"354\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#d97706\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Nhớ dấu ngoặc (−1)</text><text class=\"en\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Use brackets (-1)</text></g></svg>",
   "alt": {
    "vi": "Cỗ máy đa thức 2x² − 5x + 1 nhận đầu vào x = −1 và dấu chấm hỏi.",
    "en": "Polynomial machine A(x) = 2x^2 - 5x + 1 taking x = -1 with a question mark output."
   }
  },
  "a-ball": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><line x1=\"56\" y1=\"174\" x2=\"359\" y2=\"174\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"366,174 359,177.2 359,170.8\" fill=\"#475569\"/><line x1=\"56\" y1=\"174\" x2=\"56\" y2=\"29\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"56,22 59.2,29 52.8,29\" fill=\"#475569\"/><path d=\"M56,174 Q196,-40 336,174\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><circle cx=\"196\" cy=\"67\" r=\"9\" fill=\"#ea580c\"/><text x=\"30\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">h(m)</text><text x=\"376\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">t</text><text x=\"56\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">0</text><text x=\"126\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">1</text><text x=\"196\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">2</text><text x=\"296\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">h(t) = 20t − 5t²</text></svg>",
   "alt": {
    "vi": "Đồ thị độ cao quả bóng h(t) = 20t − 5t² theo thời gian với các mốc 0, 1, 2.",
    "en": "Parabolic height graph h(t) = 20t - 5t squared with time ticks 0, 1, and 2."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Độ cao quả bóng sau t giây là h(t) = 20t − 5t² (m). Mai thấy h(4) = 0 và nói 4 là nghiệm của h(t). Mai đúng không? Nghiệm t = 4 có ý nghĩa gì ngoài đời?",
   "en": "A ball's height after t seconds is h(t) = 20t - 5t^2 (m). Mai sees h(4) = 0 and calls 4 a root of h(t). Is Mai right, and what does t = 4 mean in real life?"
  },
  "points": [
   {
    "vi": "Mai đúng vì thay t = 4 vào h(t) cho kết quả 20 · 4 − 5 · 16 = 0",
    "en": "Mai is right because h(4) = 20 * 4 - 5 * 16 = 0"
   },
   {
    "vi": "Giá trị làm đa thức bằng 0 chính là nghiệm của đa thức",
    "en": "Any value making a polynomial equal to 0 is a root of that polynomial"
   },
   {
    "vi": "Ngoài đời, t = 4 nghĩa là sau 4 giây quả bóng rơi trở lại mặt đất (độ cao 0 m)",
    "en": "In real life, t = 4 means the ball hits the ground (height 0 m) after 4 seconds"
   }
  ],
  "model": {
   "vi": "Mai đúng. Khi thay t = 4 thì h(4) = 20 · 4 − 5 · 4² = 80 − 80 = 0, nên t = 4 là một nghiệm của đa thức h(t). Ngoài đời, điều này nghĩa là sau 4 giây quả bóng rơi chạm mặt đất.",
   "en": "Mai is right. Since h(4) = 20 * 4 - 5 * 16 = 0, t = 4 is a root of h(t). In real life, it means the ball lands back on the ground after 4 seconds."
  },
  "explain": {
   "vi": "Nghiệm của đa thức không chỉ là số làm biểu thức bằng 0, mà còn đánh dấu mốc quan trọng trong bài toán thực tế.",
   "en": "A polynomial root is both a number that gives zero and a key milestone in real-world models."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><line x1=\"24\" y1=\"158\" x2=\"376\" y2=\"158\" stroke=\"#15803d\" stroke-width=\"4\"/><path d=\"M84,158 Q200,-18 316,158\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><circle cx=\"84\" cy=\"158\" r=\"7\" fill=\"#ea580c\"/><circle cx=\"316\" cy=\"158\" r=\"8\" fill=\"#dc2626\"/><text x=\"46\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">t = 0</text><text x=\"356\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">t = ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Mặt đất (h = 0)</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Ground (h = 0)</text></g></svg>",
   "alt": {
    "vi": "Quỹ đạo bóng bay từ mặt đất lúc t = 0 và chạm đất ở t = ?.",
    "en": "Ball trajectory rising from ground at t = 0 and landing back on ground at t = ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
