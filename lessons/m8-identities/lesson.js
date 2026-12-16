/* [Opus] m8-identities - Hằng đẳng thức: (a + b)², (a − b)², a² − b² (Toán 8 KNTT, Chương II, Bài 6).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * Every area picture is drawn to scale on a unit grid: one unit = u pixels in BOTH directions.
 * Colour code: BLUE = a², ORANGE = ab, GREEN = b², PURPLE = (a − b)², TEAL = the piece that moves, RED = mistake / cut.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', TEAL = '#0f766e';
  var FILL = { a2: '#bfdbfe', ab: '#fed7aa', b2: '#bbf7d0', inner: '#ddd6fe', low: '#99f6e4', grey: '#f1f5f9' };
  var EDGE = { a2: BLUE, ab: ORANGE, b2: GREEN, inner: PURPLE, low: TEAL, grey: '#94a3b8' };

  function r1(v) { return Math.round(v * 10) / 10; }
  /** A piece: grid units (x, y, w, h) from origin (x0, y0), u px per unit; k = colour key; grid = draw the unit cells */
  function piece(x0, y0, u, p, k, grid) {
    var X = r1(x0 + p.x * u), Y = r1(y0 + p.y * u), W = r1(p.w * u), H = r1(p.h * u), s = '';
    s += '<rect class="pc" data-k="' + k + '" data-w="' + p.w + '" data-h="' + p.h + '" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" fill="' + FILL[k] + '" stroke="' + EDGE[k] + '" stroke-width="2.5"/>';
    if (grid) {
      for (var i = 1; i < p.w; i++) s += '<line x1="' + r1(X + i * u) + '" y1="' + Y + '" x2="' + r1(X + i * u) + '" y2="' + r1(Y + H) + '" stroke="' + EDGE[k] + '" stroke-opacity="0.35" stroke-width="1"/>';
      for (var j = 1; j < p.h; j++) s += '<line x1="' + X + '" y1="' + r1(Y + j * u) + '" x2="' + r1(X + W) + '" y2="' + r1(Y + j * u) + '" stroke="' + EDGE[k] + '" stroke-opacity="0.35" stroke-width="1"/>';
    }
    return s;
  }
  /** One-language label (numbers and formulas read the same in both languages). parts: string or [[text, colour], ...] */
  function F(x, y, parts, color, size, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  /** Measure bars: along the top (y above the shape) and the left (x left of the shape), each segment labelled */
  function topBars(x0, y, u, segs) {
    var s = '', x = 0;
    segs.forEach(function (g) {
      var c = g[2] || MUTED;
      s += '<line x1="' + r1(x0 + x * u + 3) + '" y1="' + y + '" x2="' + r1(x0 + (x + g[0]) * u - 3) + '" y2="' + y + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>';
      s += F(r1(x0 + (x + g[0] / 2) * u), y - 8, g[1], c, g[3] || 20);
      x += g[0];
    });
    return s;
  }
  function leftBars(x, y0, u, segs) {
    var s = '', y = 0;
    segs.forEach(function (g) {
      var c = g[2] || MUTED;
      s += '<line x1="' + x + '" y1="' + r1(y0 + y * u + 3) + '" x2="' + x + '" y2="' + r1(y0 + (y + g[0]) * u - 3) + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>';
      s += F(x - 8, r1(y0 + (y + g[0] / 2) * u + 7), g[1], c, g[3] || 20, 'end');
      y += g[0];
    });
    return s;
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }

  /* ---- the three area models, in grid units (a, b whole numbers; the same unit u across and down) ---- */
  /** (a + b)²: a², ab, ab, b²; labels = [a², ab right, ab below, b²] or null */
  function plusSquare(x0, y0, u, a, b, labels, grid, size) {
    var s = piece(x0, y0, u, { x: 0, y: 0, w: a, h: a }, 'a2', grid) + piece(x0, y0, u, { x: a, y: 0, w: b, h: a }, 'ab', grid) +
      piece(x0, y0, u, { x: 0, y: a, w: a, h: b }, 'ab', grid) + piece(x0, y0, u, { x: a, y: a, w: b, h: b }, 'b2', grid);
    if (labels) {
      var z = size || 20;
      s += F(r1(x0 + a * u / 2), r1(y0 + a * u / 2 + z * 0.35), labels[0], BLUE, z + 4) + F(r1(x0 + (a + b / 2) * u), r1(y0 + a * u / 2 + z * 0.35), labels[1], ORANGE, z) +
        F(r1(x0 + a * u / 2), r1(y0 + (a + b / 2) * u + z * 0.35), labels[2], ORANGE, z) + F(r1(x0 + (a + b / 2) * u), r1(y0 + (a + b / 2) * u + z * 0.35), labels[3], GREEN, z);
    }
    return s;
  }
  /** (a − b)² in the corner of a²: purple inner square, two (a − b) × b pieces, the corner b²; optional red strips a × b */
  function minusSquare(x0, y0, u, a, b, opts) {
    opts = opts || {};
    var c = a - b, grey = opts.grey, s = '';
    s += piece(x0, y0, u, { x: 0, y: 0, w: c, h: c }, 'inner', opts.grid);
    s += piece(x0, y0, u, { x: c, y: 0, w: b, h: c }, grey ? 'grey' : 'ab', opts.grid) + piece(x0, y0, u, { x: 0, y: c, w: c, h: b }, grey ? 'grey' : 'ab', opts.grid);
    s += piece(x0, y0, u, { x: c, y: c, w: b, h: b }, grey ? 'grey' : 'b2', opts.grid);
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + a * u + '" height="' + a * u + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    if (opts.strips) {
      s += '<rect class="strip" data-w="' + b + '" data-h="' + a + '" x="' + r1(x0 + c * u + 4) + '" y="' + (y0 + 3) + '" width="' + (b * u - 8) + '" height="' + (a * u - 6) + '" fill="' + RED + '" fill-opacity="0.12" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>';
      s += '<rect class="strip" data-w="' + a + '" data-h="' + b + '" x="' + (x0 + 3) + '" y="' + r1(y0 + c * u + 4) + '" width="' + (a * u - 6) + '" height="' + (b * u - 8) + '" fill="' + RED + '" fill-opacity="0.12" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>';
    }
    return s;
  }
  /** a² − b²: the L (corner b² cut out) before, or the rectangle (a + b) × (a − b) after the lower piece is turned and moved */
  function diffShape(x0, y0, u, a, b, moved, opts) {
    opts = opts || {};
    var c = a - b, s = '';
    s += piece(x0, y0, u, { x: 0, y: 0, w: a, h: c }, 'a2', opts.grid);
    if (moved) s += piece(x0, y0, u, { x: a, y: 0, w: b, h: c }, 'low', opts.grid);
    else {
      s += piece(x0, y0, u, { x: 0, y: c, w: c, h: b }, opts.oneColour ? 'a2' : 'low', opts.grid);
      s += '<rect class="cut" data-w="' + b + '" data-h="' + b + '" x="' + r1(x0 + c * u + 2) + '" y="' + r1(y0 + c * u + 2) + '" width="' + (b * u - 4) + '" height="' + (b * u - 4) + '" fill="#ffffff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>';
    }
    return s;
  }

  /* ---------- hook: a 5 m square garden, each side made 2 m longer (1 m = 20 px) ---------- */
  var figHook = card(
    piece(76, 52, 20, { x: 0, y: 0, w: 5, h: 5 }, 'b2', true) +
    '<rect x="76" y="52" width="140" height="140" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    F(196, 112, '?', PURPLE, 28) + F(126, 182, '?', PURPLE, 28) +
    topBars(76, 38, 20, [[5, '5 m', GREEN, 18], [2, '2 m', PURPLE, 18]]) + leftBars(64, 52, 20, [[5, '5 m', GREEN, 18], [2, '2 m', PURPLE, 18]]) +
    T(308, 90, 'Vườn mới', 'New garden', { size: 22, weight: 800, fill: INK }) + F(308, 160, '? m²', PURPLE, 32), 220);

  /* ---------- chain 1: (a + b)², drawn with a = 5, b = 2 units (u = 20) ---------- */
  var picPieces = card(plusSquare(46, 50, 20, 5, 2, ['a²', 'ab', 'ab', 'b²']) +
    topBars(46, 38, 20, [[5, 'a', BLUE], [2, 'b', ORANGE]]) + leftBars(34, 50, 20, [[5, 'a', BLUE], [2, 'b', ORANGE]]) +
    F(298, 70, '(a + b)²', INK, 28) + F(298, 120, [['= ', INK], ['a²', BLUE], [' + ', INK], ['ab', ORANGE]], INK, 26) +
    F(298, 162, [['+ ', INK], ['ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 26), 220);
  var picCount = card(plusSquare(46, 50, 20, 5, 2, ['25', '10', '10', '4'], true) +
    topBars(46, 38, 20, [[5, '5', BLUE], [2, '2', ORANGE]]) + leftBars(34, 50, 20, [[5, '5', BLUE], [2, '2', ORANGE]]) +
    F(298, 66, '7² = 49', INK, 26) + F(298, 108, [['25', BLUE], [' + ', INK], ['10', ORANGE], [' + ', INK], ['10', ORANGE], [' + ', INK], ['4', GREEN]], INK, 21) +
    F(298, 140, '= 49', GREEN, 24) + F(290, 196, '25 + 4 = 29', RED, 22) + cross(362, 180), 220);
  var picTrap = card(piece(46, 50, 20, { x: 0, y: 0, w: 5, h: 5 }, 'a2') + piece(46, 50, 20, { x: 5, y: 5, w: 2, h: 2 }, 'b2') +
    '<rect x="149" y="53" width="34" height="94" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    '<rect x="49" y="153" width="94" height="34" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    F(166, 108, '?', RED, 24) + F(96, 178, '?', RED, 24) + F(96, 108, 'a²', BLUE, 24) + F(166, 177, 'b²', GREEN, 18) +
    F(298, 76, 'a² + b²', INK, 28) + F(298, 120, '≠ (a + b)²', RED, 28) +
    T(298, 168, 'thiếu 2 mảnh ab', '2 ab pieces missing', { size: 21, weight: 800, fill: RED }), 220);
  var picTable = card(plusSquare(56, 56, 20, 5, 2, ['a·a', 'a·b', 'b·a', 'b·b'], false, 18) +
    topBars(56, 42, 20, [[5, 'a', BLUE], [2, '+ b', ORANGE]]) + leftBars(42, 56, 20, [[5, 'a', BLUE], [2, '+ b', ORANGE]]) +
    F(302, 62, '(a + b)(a + b)', INK, 22) + F(302, 104, '= a² + ab + ba + b²', INK, 18) +
    F(302, 146, 'ab + ba = 2ab', ORANGE, 21) + F(302, 192, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 22), 220);

  /* ---------- chain 2: (a − b)², a = 5, b = 2 units (u = 24) ---------- */
  var MX = 74, MY = 46, MU = 24;
  var minusBars = topBars(MX, MY - 12, MU, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]) + leftBars(MX - 12, MY, MU, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]);
  var picMinusSq = card(minusSquare(MX, MY, MU, 5, 2, { grey: true }) + minusBars +
    topBars(MX, MY + 134, MU, [[5, '', BLUE]]) + F(MX + 60, MY + 160, 'a', BLUE, 20) +
    F(305, 84, '(a − b)²', PURPLE, 30) + T(305, 132, 'hình vuông tím', 'the purple square', { size: 21, weight: 800, fill: INK }) + F(305, 196, '= ?', INK, 28), 220);
  var picStrips = card(minusSquare(MX, MY, MU, 5, 2, { strips: true }) + minusBars + F(MX + 96, MY + 104, 'b²', GREEN, 18) +
    F(305, 66, 'a² − ab − ab', INK, 24) + T(298, 112, 'góc b² bị bỏ 2 lần', 'corner b² removed twice', { size: 20, weight: 800, fill: RED }) +
    F(305, 186, '+ b²', GREEN, 30), 220);
  var picMinusNum = card(minusSquare(MX, MY, MU, 5, 2, { strips: true, grid: true }) +
    topBars(MX, MY - 12, MU, [[3, '3', PURPLE], [2, '2', ORANGE]]) + leftBars(MX - 12, MY, MU, [[3, '3', PURPLE], [2, '2', ORANGE]]) +
    F(MX + 36, MY + 43, '9', PURPLE, 26) + F(MX + 96, MY + 103, '4', GREEN, 18) +
    F(300, 62, '3² = 9', PURPLE, 26) + F(300, 104, [['25', BLUE], [' − ', INK], ['20', ORANGE], [' + ', INK], ['4', GREEN]], INK, 24) + F(300, 138, '= 9', GREEN, 26) +
    F(292, 194, '25 − 4 = 21', RED, 22) + cross(362, 178), 220);
  var picMinusTable = (function () {
    var x = 24, y = 40, hw = 44, cw = 62, ch = 54, s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + (hw + 2 * cw) + '" height="' + (40 + 2 * ch) + '" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + (hw + 2 * cw) + '" height="40" fill="' + FILL.grey + '"/><rect x="' + x + '" y="' + y + '" width="' + hw + '" height="' + (40 + 2 * ch) + '" fill="' + FILL.grey + '"/>';
    s += '<rect x="' + (x + hw + cw) + '" y="' + (y + 40 + ch) + '" width="' + cw + '" height="' + ch + '" fill="' + FILL.b2 + '"/>';
    s += '<line x1="' + (x + hw) + '" y1="' + y + '" x2="' + (x + hw) + '" y2="' + (y + 40 + 2 * ch) + '" stroke="' + INK + '" stroke-width="2"/><line x1="' + (x + hw + cw) + '" y1="' + y + '" x2="' + (x + hw + cw) + '" y2="' + (y + 40 + 2 * ch) + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + x + '" y1="' + (y + 40) + '" x2="' + (x + hw + 2 * cw) + '" y2="' + (y + 40) + '" stroke="' + INK + '" stroke-width="2"/><line x1="' + x + '" y1="' + (y + 40 + ch) + '" x2="' + (x + hw + 2 * cw) + '" y2="' + (y + 40 + ch) + '" stroke="' + INK + '" stroke-width="2"/>';
    s += F(x + hw / 2, y + 28, '×', INK, 22) + F(x + hw + cw / 2, y + 28, 'a', BLUE, 22) + F(x + hw + 1.5 * cw, y + 28, '−b', ORANGE, 22);
    s += F(x + hw / 2, y + 40 + ch / 2 + 8, 'a', BLUE, 22) + F(x + hw / 2, y + 40 + 1.5 * ch + 8, '−b', ORANGE, 22);
    s += F(x + hw + cw / 2, y + 40 + ch / 2 + 8, 'a²', BLUE, 22) + F(x + hw + 1.5 * cw, y + 40 + ch / 2 + 8, '−ab', ORANGE, 22);
    s += F(x + hw + cw / 2, y + 40 + 1.5 * ch + 8, '−ab', ORANGE, 22) + F(x + hw + 1.5 * cw, y + 40 + 1.5 * ch + 8, '+b²', GREEN, 22);
    s += F(298, 70, '(−b) · (−b)', INK, 24) + F(298, 112, '= +b²', GREEN, 28) + F(298, 182, [['a²', BLUE], [' − ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 23);
    return card(s, 220);
  })();

  /* ---------- chain 3: a² − b², a = 5, b = 2 units (u = 22) ---------- */
  var DX = 64, DY = 50, DU = 22;
  var picL = card(diffShape(DX, DY, DU, 5, 2, false, { oneColour: true, grid: true }) + F(DX + 88, DY + 95, 'b²', RED, 20) +
    topBars(DX, DY - 12, DU, [[5, 'a', BLUE]]) + leftBars(DX - 12, DY, DU, [[5, 'a', BLUE]]) +
    F(300, 88, 'a² − b²', INK, 30) + T(300, 136, 'phần chữ L còn lại', 'the L that is left', { size: 20, weight: 800, fill: INK }), 220);
  var picCut = card(diffShape(DX, DY, DU, 5, 2, false, { grid: true }) +
    '<line x1="' + DX + '" y1="' + (DY + 66) + '" x2="' + (DX + 66) + '" y2="' + (DY + 66) + '" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    '<rect x="' + (DX + 110) + '" y="' + DY + '" width="44" height="66" fill="none" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    '<path d="M' + (DX + 70) + ',' + (DY + 100) + ' Q' + (DX + 150) + ',' + (DY + 110) + ' ' + (DX + 134) + ',' + (DY + 74) + '" fill="none" stroke="' + TEAL + '" stroke-width="4" stroke-linecap="round"/>' +
    arrow(DX + 140, DY + 88, DX + 134, DY + 72, TEAL, 4) +
    topBars(DX, DY - 12, DU, [[5, 'a', BLUE]]) + leftBars(DX - 12, DY, DU, [[3, 'a − b', BLUE, 18], [2, 'b', TEAL, 18]]) +
    F(DX + 33, DY + 136, 'a − b', TEAL, 18) +
    T(316, 96, 'xoay mảnh dưới', 'turn the lower piece', { size: 20, weight: 800, fill: TEAL }) +
    T(316, 150, 'ghép sang phải', 'move it to the right', { size: 20, weight: 800, fill: TEAL }), 220);
  var picRect = card(diffShape(84, 48, 22, 5, 2, true, { grid: true }) +
    topBars(84, 36, 22, [[5, 'a', BLUE], [2, 'b', TEAL]]) + leftBars(72, 48, 22, [[3, 'a − b', INK, 18]]) +
    topBars(84, 128, 22, [[7, '', INK]]) + F(161, 154, 'a + b', INK, 20) +
    F(200, 196, 'a² − b² = (a + b)(a − b)', INK, 24), 220);
  var picDiffAlg = card(F(200, 56, '(a + b)(a − b)', INK, 28) +
    F(84, 116, '= a²', BLUE, 26) + F(164, 116, '− ab', ORANGE, 26) + F(240, 116, '+ ab', ORANGE, 26) + F(318, 116, '− b²', GREEN, 26) +
    '<path d="M138,124 L192,94 M214,124 L268,94" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' + F(202, 156, '= 0', RED, 22) +
    F(200, 200, '= a² − b²', GREEN, 30), 220);

  /* ---------- chain 4: mental maths ---------- */
  function mental(head, t1, t2, t3, l2, res) {
    return card(F(200, 50, head, INK, 26) +
      F(98, 112, t1, BLUE, 30) + F(232, 112, t2, ORANGE, 30) + F(326, 112, t3, GREEN, 30) +
      F(98, 146, '100²', MUTED, 18) + F(232, 146, l2, MUTED, 18) + F(326, 146, '1²', MUTED, 18) +
      F(200, 198, res, GREEN, 32), 220);
  }
  var pic101 = mental('101² = (100 + 1)²', '10 000', '+ 200', '+ 1', '2 · 100 · 1', '= 10 201');
  var pic99 = mental('99² = (100 − 1)²', '10 000', '− 200', '+ 1', '2 · 100 · 1', '= 9 801');
  var pic4951 = card(F(200, 48, '49 · 51', INK, 30) + F(200, 96, [['= (50 − 1)', INK], ['(50 + 1)', INK]], INK, 26) +
    F(200, 144, '= 50² − 1²', PURPLE, 26) + F(200, 196, '= 2 500 − 1 = 2 499', GREEN, 26), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 640" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="640" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="225" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M180,92 L122,110"/><path d="M300,92 L358,110"/><path d="M200,92 L122,345"/><path d="M280,92 L358,345"/></g>';
    s += '<rect x="110" y="10" width="260" height="82" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 44, 'HẰNG ĐẲNG THỨC', 'IDENTITIES', { size: 24, weight: 800, fill: '#4c1d95' });
    /* (a + b)²: u = 15, side 7 units = 105 px */
    s += cell(10, 110, BLUE) + plusSquare(59, 124, 18, 5, 2, ['a²', 'ab', 'ab', 'b²'], false, 19) +
      F(122, 280, '(a + b)²', INK, 22) + F(122, 312, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 20);
    /* (a − b)²: u = 21, side 5 units = 105 px */
    s += cell(245, 110, PURPLE) + minusSquare(296, 124, 25, 5, 2, { strips: true }) +
      F(358, 280, '(a − b)²', PURPLE, 22) + F(358, 312, [['= ', INK], ['a²', BLUE], [' − ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 20);
    /* a² − b²: L (u = 13) -> rectangle (a + b) × (a − b) */
    s += cell(10, 345, TEAL) + diffShape(20, 390, 14, 5, 2, false) + arrow(96, 422, 118, 422, TEAL, 4) + diffShape(126, 406, 14, 5, 2, true) +
      F(122, 503, 'a² − b²', INK, 22) + F(122, 535, '= (a + b)(a − b)', INK, 20);
    s += cell(245, 345, GREEN) + F(358, 396, '101² = 10 201', INK, 20) + F(358, 432, '99² = 9 801', INK, 20) + F(358, 468, '49 · 51 = 2 499', INK, 20) +
      T(358, 522, 'Tính nhẩm', 'Mental maths', { size: 21, weight: 800, fill: GREEN });
    s += '<rect x="40" y="584" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' + cross(60, 598) +
      F(256, 616, '(a + b)² ≠ a² + b²', RED, 22);
    return s + '</svg>';
  })();

  /* ---------- key points ---------- */
  var kpPlus = card(plusSquare(40, 46, 20, 5, 2, ['a²', 'ab', 'ab', 'b²']) + topBars(40, 34, 20, [[5, 'a', BLUE], [2, 'b', ORANGE]]) +
    F(290, 96, '(a + b)²', INK, 28) + F(290, 146, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 23), 220);
  var kpMinus = card(minusSquare(60, 46, 24, 5, 2, { strips: true }) + topBars(60, 34, 24, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]) +
    F(290, 96, '(a − b)²', PURPLE, 28) + F(290, 146, [['= ', INK], ['a²', BLUE], [' − ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 23), 220);
  var kpDiff = card(diffShape(30, 54, 18, 5, 2, false, { grid: true }) + arrow(130, 90, 168, 90, TEAL, 4) + diffShape(180, 64, 18, 5, 2, true, { grid: true }) +
    F(200, 196, 'a² − b² = (a + b)(a − b)', INK, 24), 220);
  var kpMental = card(F(200, 62, '101² = 10 000 + 200 + 1', INK, 23) + F(200, 118, '99² = 10 000 − 200 + 1', INK, 23) +
    F(200, 174, '49 · 51 = 2 500 − 1', INK, 23), 220);
  var kpTrap = card(F(170, 74, '(a + b)² = a² + b²', RED, 26) + cross(318, 54) +
    F(170, 160, '(a − b)² = a² − b²', RED, 26) + cross(318, 140), 220);

  /* ---------- apply: a 20 m square plot, each side 1 m longer (1 m = 7 px) ---------- */
  var figPlot = (function () {
    var x0 = 66, y0 = 44, u = 7, s = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" rx="16" fill="#f8fafc"/>';
    s += piece(x0, y0, u, { x: 0, y: 0, w: 20, h: 20 }, 'b2') + piece(x0, y0, u, { x: 20, y: 0, w: 1, h: 20 }, 'ab') +
      piece(x0, y0, u, { x: 0, y: 20, w: 20, h: 1 }, 'ab') + piece(x0, y0, u, { x: 20, y: 20, w: 1, h: 1 }, 'low');
    s += topBars(x0, y0 - 12, u, [[20, '20 m', GREEN, 18]]) + leftBars(x0 - 12, y0, u, [[20, '20 m', GREEN, 18]]);
    s += '<path d="M' + (x0 + 148) + ',' + (y0 + 150) + ' L' + (x0 + 156) + ',' + (y0 + 158) + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' + F(x0 + 158, y0 + 172, '1 m', ORANGE, 18, 'start');
    s += T(308, 72, 'thêm 1 m', '1 m added', { size: 20, weight: 800, fill: ORANGE }) + T(308, 122, 'mỗi cạnh', 'on each side', { size: 20, weight: 800, fill: ORANGE });
    s += F(308, 172, '+ ? m²', INK, 26);
    return s + '</svg>';
  })();
  /* apply: square pond 8 m inside a square yard 12 m (1 m = 12 px), path 2 m wide all round */
  var figPond = (function () {
    var s = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" rx="16" fill="#f8fafc"/>';
    s += piece(40, 36, 12, { x: 0, y: 0, w: 12, h: 12 }, 'ab') + '<rect class="pond" data-w="8" data-h="8" x="64" y="60" width="96" height="96" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>';
    s += topBars(40, 26, 12, [[12, '12 m', ORANGE, 18]]) + F(112, 114, '8 m', '#0369a1', 18);
    s += T(290, 90, 'sân quanh bể', 'yard around the pond', { size: 20, weight: 800, fill: ORANGE }) + F(290, 160, '? m²', INK, 28);
    return s + '</svg>';
  })();

  /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương II, Bài 6, nguồn mở đợt 3 nhóm N; words and pictures our own) */
  /* practice what-if: the same 20 m plot, each side 2 m longer, drawn to scale (1 m = 6 px); the added area is left as "?" */
  var figPlot2 = (function () {
    var x0 = 76, y0 = 44, u = 6, s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    s += piece(x0, y0, u, { x: 0, y: 0, w: 20, h: 20 }, 'b2') + piece(x0, y0, u, { x: 20, y: 0, w: 2, h: 20 }, 'ab') +
      piece(x0, y0, u, { x: 0, y: 20, w: 20, h: 2 }, 'ab') + piece(x0, y0, u, { x: 20, y: 20, w: 2, h: 2 }, 'low');
    s += topBars(x0, y0 - 10, u, [[20, '20 m', GREEN, 18], [2, '2 m', ORANGE, 18]]) + leftBars(x0 - 10, y0, u, [[20, '20 m', GREEN, 18], [2, '2 m', ORANGE, 18]]);
    s += '<rect x="228" y="78" width="164" height="72" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' +
      T(310, 108, 'Tăng thêm: ? m²', 'Added: ? m²', { size: 19, weight: 800, fill: ORANGE });
    return s + '</svg>';
  })();
  /* apply: a 10 m square tarp becomes 12 m by 8 m, both drawn to scale (1 m = 10 px); the new area is left as "?" */
  var figTarp = (function () {
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    s += piece(74, 74, 10, { x: 0, y: 0, w: 10, h: 10 }, 'a2') + topBars(74, 62, 10, [[10, '10 m', BLUE, 18]]) + leftBars(64, 74, 10, [[10, '10 m', BLUE, 18]]);
    s += arrow(184, 124, 208, 124, ORANGE, 4);
    s += piece(268, 84, 10, { x: 0, y: 0, w: 12, h: 8 }, 'ab') + topBars(268, 72, 10, [[12, '12 m', ORANGE, 18]]) + leftBars(258, 84, 10, [[8, '8 m', ORANGE, 18]]);
    s += F(328, 134, '? m²', INK, 26);
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm8-identities',
    version: 5,
    minutes: 32,
    summary: { vi: 'Vì sao (a + b)² không bằng a² + b², và cách tính nhẩm 101² hay 49 · 51 chỉ trong vài giây.', en: 'Why (a + b)² is not a² + b², and how to work out 101² or 49 · 51 in your head in seconds.' },

    terms: [
      { vi: 'hằng đẳng thức', en: 'identity', note: { vi: 'đẳng thức mà hai vế luôn bằng nhau với mọi giá trị của biến', en: 'an equation whose two sides are equal for every value of the variables' } },
      { vi: 'bình phương của một tổng', en: 'square of a sum', note: { vi: '(a + b)² = a² + 2ab + b²', en: '(a + b)² = a² + 2ab + b²' } },
      { vi: 'bình phương của một hiệu', en: 'square of a difference', note: { vi: '(a − b)² = a² − 2ab + b²', en: '(a − b)² = a² − 2ab + b²' } },
      { vi: 'hiệu hai bình phương', en: 'difference of two squares', note: { vi: 'a² − b² = (a + b)(a − b)', en: 'a² − b² = (a + b)(a − b)' } },
      { vi: 'khai triển', en: 'expand', note: { vi: 'viết một tích hay một luỹ thừa thành tổng các hạng tử', en: 'write a product or a power as a sum of terms' } },
      { vi: 'đơn thức đồng dạng', en: 'like terms', note: { vi: 'các đơn thức có cùng phần biến, như ab và ba', en: 'monomials with the same variable part, like ab and ba' } },
      { vi: 'hạng tử', en: 'term' },
      { vi: 'diện tích', en: 'area' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Giang - Học Toán Không Khó', verified: '2026-12-16',
        title: { vi: 'Vận dụng hằng đẳng thức tính giá trị biểu thức', en: 'Applying identities to evaluate expressions' },
        url: 'https://www.youtube.com/watch?v=edpErbQR_Gw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm hằng đẳng thức và hiệu hai bình phương', en: 'Identities and the difference of two squares' },
        url: 'https://www.youtube.com/watch?v=F_pqqhT6w0c' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bình phương của một tổng và bình phương một hiệu', en: 'Square of a sum and square of a difference' },
        url: 'https://www.youtube.com/watch?v=Ggcla6C-k0k' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chứng minh (a + b)² bằng diện tích (tiếng Anh)', en: 'A visual proof of (a + b)² with areas' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('(a+b)^2 visual proof area') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hiệu hai bình phương bằng hình (tiếng Anh)', en: 'Difference of two squares, shown with a picture' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('difference of two squares visual proof') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Mảnh vườn hình vuông nhà bà có cạnh 5 m. Bố nới rộng vườn, mỗi cạnh dài thêm 2 m, vườn vẫn là hình vuông.', en: 'Grandma\'s square garden has sides of 5 m. Dad makes it bigger: each side grows by 2 m, and the garden is still a square.' },
        figure: { svg: figHook, alt: { vi: 'Vườn hình vuông cạnh 5 m (25 ô 1 m²) nằm trong khung nét đứt cạnh 7 m, phần mới có dấu hỏi.', en: 'A square garden of side 5 m (25 cells of 1 m²) inside a dashed outline of side 7 m; the new part has a question mark.' } },
        prompt: { vi: 'Diện tích vườn mới là bao nhiêu?', en: 'What is the area of the new garden?' },
        options: [
          { text: { vi: '29 m², vì 5² + 2² = 29', en: '29 m², because 5² + 2² = 29' } },
          { text: { vi: '35 m², vì 5 · 7 = 35', en: '35 m², because 5 · 7 = 35' } },
          { text: { vi: '49 m², vì 7² = 49', en: '49 m², because 7² = 49' } }
        ],
        answer: 2,
        reveal: { vi: 'Đúng là 49 m², vì cạnh mới dài 7 m. Nếu chỉ tính 5² + 2² = 29 thì bị sót mất hai dải đất 5 × 2 dọc hai cạnh, mỗi dải 10 m². Hôm nay con sẽ thấy rõ hai dải đó trên hình, rồi dùng ba **hằng đẳng thức** để tính nhẩm 101² trong vài giây.', en: 'It is 49 m², because the new side is 7 m. The sum 5² + 2² = 29 leaves out the two 5 × 2 strips along two sides, 10 m² each. Today you will see those strips in a picture, then use three **identities** to work out 101² in seconds.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hình vuông dưới đây vẽ đúng tỉ lệ trên lưới, mỗi ô vuông là 1 đơn vị diện tích. Con bấm nút đổi a và b, rồi chuyển qua lại giữa ba hằng đẳng thức. Thử đếm số ô của từng mảnh rồi so với các số ở dưới hình nhé.', en: 'The square below is drawn to scale on a grid; each small square is 1 unit of area. Press the buttons to change a and b, and switch between the three identities. Count the cells in each piece and compare with the numbers under the picture.' },
        widget: 'm8-identities/square-lab',
        tasks: [
          { id: 'plus-pieces', auto: true, text: { vi: 'Ở mục (a + b)², con đổi a và b ít nhất 3 lần. Hình vuông luôn gồm những mảnh nào? a² + b² bị thiếu bao nhiêu ô?', en: 'In (a + b)², change a and b at least 3 times. Which pieces does the square always have? How many cells does a² + b² miss?' } },
          { id: 'minus-corner', auto: true, text: { vi: 'Ở mục (a − b)², con tìm góc xanh lá nằm trong cả hai dải viền đỏ. Vì sao phải cộng lại b²?', en: 'In (a − b)², find the green corner that lies in both red-outlined strips. Why must b² be added back?' } },
          { id: 'cut-move', auto: true, text: { vi: 'Ở mục a² − b², con bấm nút cắt ghép. Hình chữ nhật mới dài bao nhiêu, rộng bao nhiêu?', en: 'In a² − b², press the button to cut and move. How long and how wide is the new rectangle?' } },
          { id: 'mental', auto: true, text: { vi: 'Ở mục Tính nhẩm, con thử 99² và 49 · 51.', en: 'In Mental maths, try 99² and 49 · 51.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bước 2, con thấy (a + b)² luôn lớn hơn a² + b². Phần hơn đó nằm ở đâu? Ta cắt hình vuông ra xem nhé.', en: 'In step 2 you saw that (a + b)² is always bigger than a² + b². Where is the extra part? Let us cut the square open and look.' } },
          { type: 'chain', title: { vi: 'Vì sao (a + b)² không bằng a² + b²?', en: 'Why is (a + b)² not a² + b²?' }, items: [
            { svg: picPieces, alt: { vi: 'Hình vuông cạnh a + b chia thành 4 mảnh: hình vuông a² màu xanh dương, hai hình chữ nhật ab màu cam, hình vuông b² màu xanh lá.', en: 'A square of side a + b cut into 4 pieces: a blue square a², two orange rectangles ab, a green square b².' },
              text: { vi: '(a + b)² là diện tích hình vuông cạnh a + b. Cắt hai nhát, được bốn mảnh: a², ab, ab, b².', en: '(a + b)² is the area of a square of side a + b. Two cuts give four pieces: a², ab, ab, b².' } },
            { svg: picCount, alt: { vi: 'Hình vuông 7 × 7 ô với a = 5, b = 2: mảnh 25 ô, hai mảnh 10 ô, mảnh 4 ô, tổng 49. Còn 25 + 4 = 29 bị gạch.', en: 'A 7 × 7 grid with a = 5, b = 2: a piece of 25 cells, two of 10, one of 4, total 49. The sum 25 + 4 = 29 is crossed out.' },
              text: { vi: 'Với a = 5, b = 2, đếm được 49 ô. Bỏ hai mảnh 10 ô thì chỉ còn 29.', en: 'With a = 5, b = 2 you count 49 cells. Leave out the two pieces of 10 and only 29 remain.' } },
            { svg: picTrap, alt: { vi: 'Chỉ tô a² và b²; hai chỗ ab để trống, viền đỏ, có dấu hỏi. Bên cạnh: a² + b² ≠ (a + b)², thiếu 2 mảnh ab.', en: 'Only a² and b² are coloured; the two ab places are empty with red outlines and question marks. Beside it: a² + b² ≠ (a + b)², 2 ab pieces missing.' },
              text: { vi: 'Vì thế (a + b)² ≠ a² + b². Viết a² + b² là bỏ sót hai mảnh ab.', en: 'So (a + b)² ≠ a² + b². Writing a² + b² leaves out the two ab pieces.' } },
            { svg: picTable, alt: { vi: 'Hình vuông như một bảng nhân: hàng a, b nhân cột a, b, được a·a, a·b, b·a, b·b. Bên cạnh: ab + ba = 2ab, nên = a² + 2ab + b².', en: 'The square as a multiplication table: rows a, b times columns a, b give a·a, a·b, b·a, b·b. Beside it: ab + ba = 2ab, so = a² + 2ab + b².' },
              text: { vi: 'Nhân đa thức cũng vậy: từng hạng tử nhân với từng hạng tử. ab và ba đồng dạng nên gộp thành 2ab.', en: 'Multiplying polynomials gives the same: each term times each term. ab and ba are like terms and combine to 2ab.' } }
          ] },
          { type: 'check', question: { id: 'c-plus', type: 'mcq',
            prompt: { vi: 'Khai triển (x + 5)² được biểu thức nào?', en: 'What do you get when you expand (x + 5)²?' },
            options: [
              { text: { vi: 'x² + 10x + 25', en: 'x² + 10x + 25' }, correct: true, feedback: { vi: 'Đúng rồi. Ở đây a = x, b = 5 nên 2ab = 2 · x · 5 = 10x và b² = 25.', en: 'Right. Here a = x and b = 5, so 2ab = 2 · x · 5 = 10x and b² = 25.' } },
              { text: { vi: 'x² + 25', en: 'x² + 25' }, feedback: { vi: 'Con quên mất 2ab, tức hai mảnh x · 5. Thử x = 1 sẽ thấy (1 + 5)² = 36, còn 1 + 25 chỉ bằng 26.', en: 'You forgot 2ab, the two x · 5 pieces. Try x = 1: (1 + 5)² = 36, but 1 + 25 is only 26.' } },
              { text: { vi: 'x² + 5x + 25', en: 'x² + 5x + 25' }, feedback: { vi: 'Con mới tính một mảnh x · 5. Hình vuông có hai mảnh như thế nên hạng tử giữa phải là 10x.', en: 'You counted only one x · 5 piece. The square has two of them, so the middle term is 10x.' } },
              { text: { vi: 'x² + 10x + 10', en: 'x² + 10x + 10' }, feedback: { vi: 'Hạng tử cuối là b² = 5 · 5 = 25, không phải 5 · 2.', en: 'The last term is b² = 5 · 5 = 25, not 5 · 2.' } }
            ],
            explain: { vi: '(a + b)² = a² + 2ab + b²: bình phương số thứ nhất, cộng hai lần tích, cộng bình phương số thứ hai.', en: '(a + b)² = a² + 2ab + b²: the first squared, plus twice the product, plus the second squared.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** (a + b)² = a² + b². Thử a = b = 1 sẽ thấy vế trái bằng 4, còn vế phải chỉ bằng 2. Bình phương của một tổng luôn có thêm 2ab.', en: '**Myth:** (a + b)² = a² + b². Try a = b = 1: the left side is 4, the right side only 2. The square of a sum always has the extra 2ab.' } },
          { type: 'chain', title: { vi: 'Trong (a − b)², dấu của b² từ đâu ra?', en: '(a − b)²: where does the sign of b² come from?' }, items: [
            { svg: picMinusSq, alt: { vi: 'Hình vuông cạnh a; góc trên bên trái là hình vuông tím cạnh a − b; phần còn lại là dải rộng b màu xám.', en: 'A square of side a; in its top-left corner is a purple square of side a − b; the rest is a grey band of width b.' },
              text: { vi: '(a − b)² là hình vuông tím cạnh a − b, nằm ở góc hình vuông lớn cạnh a.', en: '(a − b)² is the purple square of side a − b, in the corner of the big square of side a.' } },
            { svg: picStrips, alt: { vi: 'Hai dải viền đỏ, mỗi dải a × b, một dải dọc bên phải và một dải ngang ở dưới; chúng chồng lên nhau ở góc b² màu xanh lá.', en: 'Two red-outlined strips of a × b, one down the right side, one along the bottom; they overlap on the green corner b².' },
              text: { vi: 'Bỏ hai dải viền đỏ, mỗi dải a × b. Góc xanh b² thuộc cả hai dải nên bị bỏ hai lần.', en: 'Remove the two red strips, each a × b. The green corner b² is in both strips, so it is removed twice.' } },
            { svg: picMinusNum, alt: { vi: 'Lưới 5 × 5 với a = 5, b = 2: hình vuông tím 9 ô; 25 − 20 + 4 = 9; còn 25 − 4 = 21 bị gạch.', en: 'A 5 × 5 grid with a = 5, b = 2: the purple square has 9 cells; 25 − 20 + 4 = 9; the sum 25 − 4 = 21 is crossed out.' },
              text: { vi: 'Cộng trả lại một góc b², ta được (a − b)² = a² − 2ab + b².', en: 'Give one corner b² back and you get (a − b)² = a² − 2ab + b².' } },
            { svg: picMinusTable, alt: { vi: 'Bảng nhân (a − b)(a − b): a·a = a², a·(−b) = −ab hai lần, (−b)·(−b) = +b² tô xanh.', en: 'Multiplication table for (a − b)(a − b): a·a = a², a·(−b) = −ab twice, (−b)·(−b) = +b² in green.' },
              text: { vi: 'Nhân đa thức cũng ra vậy, vì (−b) · (−b) = +b² nên b² luôn mang dấu cộng.', en: 'Multiplying polynomials agrees: (−b) · (−b) = +b². That is why b² always has a plus sign.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** (a − b)² = a² − b². Thử a = 5, b = 2 sẽ thấy (a − b)² = 9 nhưng a² − b² = 21. Dấu trừ chỉ đứng trước 2ab, còn b² luôn mang dấu cộng.', en: '**Myth:** (a − b)² = a² − b². Try a = 5, b = 2: (a − b)² = 9 but a² − b² = 21. The minus sign only goes in front of 2ab; b² is always added.' } },
          { type: 'check', question: { id: 'c-minus', type: 'mcq',
            prompt: { vi: 'Khai triển (x − 3)² được biểu thức nào?', en: 'What do you get when you expand (x − 3)²?' },
            options: [
              { text: { vi: 'x² − 6x + 9', en: 'x² − 6x + 9' }, correct: true, feedback: { vi: 'Chính xác. Với a = x, b = 3, ta trừ 2ab = 6x và cộng b² = 9.', en: 'Right. a = x, b = 3: minus 2ab = 6x, plus b² = 9.' } },
              { text: { vi: 'x² − 6x − 9', en: 'x² − 6x − 9' }, feedback: { vi: 'Con nhầm dấu của b² rồi. Vì (−3) · (−3) = +9 và góc b² bị bỏ hai lần nên phải cộng lại.', en: 'The sign of b² is wrong. (−3) · (−3) = +9; the corner b² was removed twice, so it is added back.' } },
              { text: { vi: 'x² − 9', en: 'x² − 9' }, feedback: { vi: 'x² − 9 là hiệu hai bình phương, bằng (x + 3)(x − 3). Thử x = 0 sẽ thấy (0 − 3)² = 9, còn 0 − 9 = −9.', en: 'x² − 9 is a difference of two squares, equal to (x + 3)(x − 3). Try x = 0: (0 − 3)² = 9, but 0 − 9 = −9.' } },
              { text: { vi: 'x² + 6x + 9', en: 'x² + 6x + 9' }, feedback: { vi: 'Đó là (x + 3)². Với (x − 3)², hạng tử 2ab mang dấu trừ.', en: 'That is (x + 3)². In (x − 3)² the 2ab term has a minus sign.' } }
            ],
            explain: { vi: 'Trong (a − b)² = a² − 2ab + b², chỉ có hạng tử giữa mang dấu trừ.', en: '(a − b)² = a² − 2ab + b²: only the middle term has a minus sign.' } } },
          { type: 'chain', title: { vi: 'a² − b²: cắt ghép thành hình chữ nhật', en: 'a² − b²: cut and rebuild a rectangle' }, items: [
            { svg: picL, alt: { vi: 'Hình vuông cạnh a bị cắt bỏ góc vuông b² (viền đỏ nét đứt); phần còn lại hình chữ L.', en: 'A square of side a with the corner square b² cut out (red dashed outline); what is left is an L shape.' },
              text: { vi: 'a² − b² là phần còn lại khi cắt góc vuông b² khỏi hình vuông a².', en: 'a² − b² is what is left when the corner square b² is cut from the square a².' } },
            { svg: picCut, alt: { vi: 'Chữ L cắt thành hai hình chữ nhật: mảnh trên a × (a − b) màu xanh dương, mảnh dưới (a − b) × b màu xanh ngọc. Mũi tên đưa mảnh dưới xoay lên bên phải.', en: 'The L cut into two rectangles: the top one a × (a − b) in blue, the lower one (a − b) × b in teal. An arrow turns the lower piece up to the right.' },
              text: { vi: 'Cắt chữ L thành hai hình chữ nhật. Xoay mảnh xanh ngọc rồi ghép sang bên phải.', en: 'Cut the L into two rectangles. Turn the teal piece and put it on the right.' } },
            { svg: picRect, alt: { vi: 'Hình chữ nhật dài a + b, rộng a − b gồm mảnh xanh dương và mảnh xanh ngọc. Dưới: a² − b² = (a + b)(a − b).', en: 'A rectangle a + b long and a − b wide, made of the blue piece and the teal piece. Below: a² − b² = (a + b)(a − b).' },
              text: { vi: 'Ghép xong được hình chữ nhật dài a + b, rộng a − b, diện tích vẫn như cũ.', en: 'The result is a rectangle a + b long and a − b wide, with the same area as before.' } },
            { svg: picDiffAlg, alt: { vi: '(a + b)(a − b) = a² − ab + ab − b²; hai hạng tử −ab và +ab bị gạch vì tổng bằng 0; còn a² − b².', en: '(a + b)(a − b) = a² − ab + ab − b²; the terms −ab and +ab are crossed out because they add to 0; a² − b² is left.' },
              text: { vi: 'Kiểm tra bằng phép nhân, −ab và +ab cộng lại bằng 0 nên chỉ còn a² − b².', en: 'Check by multiplying: −ab and +ab add up to 0, leaving a² − b².' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Vẽ diện tích thì cần a, b dương, nhưng phép nhân đa thức đúng với mọi số, kể cả số âm. Vì vậy đây gọi là **hằng đẳng thức**, luôn đúng với mọi giá trị của biến.', en: 'The area pictures need positive a and b. Multiplying the polynomials works for every number, negatives included. That is why these are called **identities**: true for every value of the variables.' } },
          { type: 'chain', title: { vi: 'Tính nhẩm nhờ hằng đẳng thức', en: 'Mental maths with identities' }, items: [
            { svg: pic101, alt: { vi: '101² = (100 + 1)² = 10 000 + 200 + 1 = 10 201.', en: '101² = (100 + 1)² = 10 000 + 200 + 1 = 10 201.' },
              text: { vi: '101 = 100 + 1. Dùng (a + b)² với a = 100, b = 1, nhẩm được ngay.', en: '101 = 100 + 1. Use (a + b)² with a = 100, b = 1 and it is quick.' } },
            { svg: pic99, alt: { vi: '99² = (100 − 1)² = 10 000 − 200 + 1 = 9 801.', en: '99² = (100 − 1)² = 10 000 − 200 + 1 = 9 801.' },
              text: { vi: 'Tách 99 = 100 − 1 rồi dùng (a − b)², ta trừ 200 nhưng vẫn cộng 1.', en: '99 = 100 − 1. Use (a − b)²: subtract 200 but still add 1.' } },
            { svg: pic4951, alt: { vi: '49 · 51 = (50 − 1)(50 + 1) = 50² − 1² = 2 500 − 1 = 2 499.', en: '49 · 51 = (50 − 1)(50 + 1) = 50² − 1² = 2 500 − 1 = 2 499.' },
              text: { vi: '49 và 51 cách đều 50. Dùng hiệu hai bình phương: 2 500 − 1 = 2 499.', en: '49 and 51 are the same distance from 50. Use the difference of two squares: 2 500 − 1 = 2 499.' } }
          ] },
          { type: 'check', question: { id: 'c-mental', type: 'mcq',
            prompt: { vi: 'Cách tính nhẩm nào cho đúng 98²?', en: 'Which mental calculation gives 98² correctly?' },
            options: [
              { text: { vi: '10 000 − 400 + 4 = 9 604', en: '10 000 − 400 + 4 = 9 604' }, correct: true, feedback: { vi: 'Chuẩn rồi. Với 98 = 100 − 2, ta có a² = 10 000, 2ab = 400, b² = 4.', en: 'Right. 98 = 100 − 2: a² = 10 000, 2ab = 400, b² = 4.' } },
              { text: { vi: '10 000 − 4 = 9 996', en: '10 000 − 4 = 9 996' }, feedback: { vi: 'Đây là lỗi viết (a − b)² = a² − b², quên mất −2ab = −400.', en: 'This is the mistake (a − b)² = a² − b²: it forgets −2ab = −400.' } },
              { text: { vi: '10 000 − 400 − 4 = 9 596', en: '10 000 − 400 − 4 = 9 596' }, feedback: { vi: 'Con nhầm dấu của b² rồi, vì (−2)² = +4 nên phải cộng 4.', en: 'The sign of b² is wrong: (−2)² = +4, so add 4.' } }
            ],
            explain: { vi: 'Gặp số kém số tròn một chút, con dùng (a − b)² để trừ 2ab rồi cộng b².', en: 'For a number a little below a round number, use (a − b)²: minus 2ab, plus b².' } } },
          { type: 'callout', kind: 'tip', text: { vi: 'Hằng đẳng thức dùng được hai chiều. Từ trái sang phải là khai triển: (x + 3)² = x² + 6x + 9. Từ phải sang trái là viết gọn: x² + 6x + 9 = (x + 3)².', en: 'Identities work both ways. Left to right is expanding: (x + 3)² = x² + 6x + 9. Right to left is writing it compactly: x² + 6x + 9 = (x + 3)².' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Hằng đẳng thức. Bốn ô: hình vuông cạnh a + b chia 4 mảnh, (a + b)² = a² + 2ab + b²; hình vuông tím trong hình vuông a với hai dải đỏ, (a − b)² = a² − 2ab + b²; chữ L ghép thành hình chữ nhật, a² − b² = (a + b)(a − b); tính nhẩm 101² = 10 201, 99² = 9 801, 49 · 51 = 2 499. Dưới cùng, ô đỏ: (a + b)² ≠ a² + b².', en: 'Map: Identities in the middle. Four boxes: the square of side a + b in 4 pieces, (a + b)² = a² + 2ab + b²; the purple square inside the square a with two red strips, (a − b)² = a² − 2ab + b²; the L rebuilt into a rectangle, a² − b² = (a + b)(a − b); mental maths 101² = 10 201, 99² = 9 801, 49 · 51 = 2 499. At the bottom, in red: (a + b)² ≠ a² + b².' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: kpPlus, alt: { vi: 'Hình vuông cạnh a + b gồm a², hai mảnh ab, b². (a + b)² = a² + 2ab + b².', en: 'The square of side a + b is a², two ab pieces and b². (a + b)² = a² + 2ab + b².' },
            text: { vi: 'Bình phương của một tổng có thêm hai mảnh ab, tức là 2ab.', en: 'The square of a sum has two extra ab pieces: 2ab.' } },
          { svg: kpMinus, alt: { vi: 'Hình vuông tím (a − b)² trong hình vuông a, hai dải đỏ a × b chồng ở góc b². (a − b)² = a² − 2ab + b².', en: 'The purple square (a − b)² inside the square a, two red a × b strips overlapping on b². (a − b)² = a² − 2ab + b².' },
            text: { vi: 'Bình phương của một hiệu: trừ 2ab nhưng vẫn cộng b².', en: 'The square of a difference: minus 2ab but still plus b².' } },
          { svg: kpDiff, alt: { vi: 'Chữ L (hình vuông a bỏ góc b²) ghép lại thành hình chữ nhật (a + b) × (a − b).', en: 'The L (square a without the corner b²) rebuilt into an (a + b) × (a − b) rectangle.' },
            text: { vi: 'Hiệu hai bình phương bằng tổng nhân với hiệu.', en: 'A difference of two squares is the sum times the difference.' } },
          { svg: kpMental, alt: { vi: '101² = 10 000 + 200 + 1; 99² = 10 000 − 200 + 1; 49 · 51 = 2 500 − 1.', en: '101² = 10 000 + 200 + 1; 99² = 10 000 − 200 + 1; 49 · 51 = 2 500 − 1.' },
            text: { vi: 'Số gần số tròn thì tách ra rồi dùng hằng đẳng thức để nhẩm.', en: 'For a number near a round one, split it and use an identity.' } },
          { svg: kpTrap, alt: { vi: 'Hai đẳng thức sai bị gạch: (a + b)² = a² + b² và (a − b)² = a² − b².', en: 'Two wrong equations crossed out: (a + b)² = a² + b² and (a − b)² = a² − b².' },
            text: { vi: 'Đừng quên 2ab, và đừng nhầm (a − b)² với a² − b².', en: 'Do not forget 2ab, and do not mix up (a − b)² with a² − b².' } }
        ],
        links: [
          { lesson: 'm8-polynomials', note: { vi: 'Ở bài trước con đã gom các đơn thức đồng dạng. Trong bài này, ab và ba đồng dạng nên gộp thành 2ab, nhờ vậy bốn hạng tử thu gọn còn ba.', en: 'In the last lesson you combined like terms. Here ab and ba are like terms, so they combine to 2ab, and four terms become three.' } },
          { lesson: 'm3-perimeter-area', note: { vi: 'Diện tích hình chữ nhật bằng dài nhân rộng, đếm theo từng ô vuông đơn vị. Cả bài này đều là đếm cùng một nhóm ô theo hai cách.', en: 'A rectangle\'s area is length times width, counted in unit squares. This whole lesson counts the same cells in two ways.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-forget', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan viết (x + 3)² = x² + 9. Bạn ấy sai ở đâu?', en: 'Lan writes (x + 3)² = x² + 9. What did she get wrong?' },
            options: [
              { text: { vi: 'Quên 2 · x · 3; đúng là x² + 6x + 9', en: 'She forgot 2 · x · 3; it is x² + 6x + 9' }, correct: true, feedback: { vi: 'Đúng rồi. Hình vuông cạnh x + 3 có hai mảnh x · 3 mà Lan bỏ sót. Thử x = 1 sẽ thấy 16 khác 10.', en: 'Right. The square of side x + 3 has two x · 3 pieces that Lan left out. Try x = 1: 16 is not 10.' } },
              { text: { vi: 'Không sai, bình phương từng số rồi cộng lại', en: 'Nothing: square each number, then add' }, feedback: { vi: 'Bình phương từng số thì chỉ lấy hai mảnh ở góc thôi. Thử x = 1 sẽ thấy (1 + 3)² = 16 nhưng 1 + 9 = 10.', en: 'Squaring each number only takes the two corner pieces. Try x = 1: (1 + 3)² = 16 but 1 + 9 = 10.' } },
              { text: { vi: 'Thiếu 3x; đúng là x² + 3x + 9', en: 'She left out 3x; it is x² + 3x + 9' }, feedback: { vi: 'Con mới cộng thêm một mảnh x · 3. Hình vuông có hai mảnh như thế nên phải là 6x.', en: 'You added only one x · 3 piece. The square has two of them, so it is 6x.' } },
              { text: { vi: 'Sai dấu; đúng là x² − 9', en: 'Wrong sign; it is x² − 9' }, feedback: { vi: 'x² − 9 là hiệu hai bình phương, bằng (x + 3)(x − 3), không phải (x + 3)².', en: 'x² − 9 is a difference of two squares, (x + 3)(x − 3), not (x + 3)².' } }
            ],
            explain: { vi: '(a + b)² có ba hạng tử a², 2ab, b². Viết thiếu 2ab là lỗi hay gặp nhất.', en: '(a + b)² has three terms: a², 2ab, b². Leaving out 2ab is the most common mistake.' } },

          { id: 'p-minus', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khai triển (2x − 1)² được biểu thức nào?', en: 'What do you get when you expand (2x − 1)²?' },
            options: [
              { text: { vi: '4x² − 4x + 1', en: '4x² − 4x + 1' }, correct: true, feedback: { vi: 'Chính xác. Với a = 2x, b = 1, ta có a² = 4x², 2ab = 4x, b² = 1 và chỉ 2ab mang dấu trừ.', en: 'Right. a = 2x, b = 1: a² = 4x², 2ab = 4x, b² = 1. Only 2ab has a minus sign.' } },
              { text: { vi: '4x² − 1', en: '4x² − 1' }, feedback: { vi: 'Đây là a² − b², tức (2x + 1)(2x − 1). Con đã quên hạng tử −2ab = −4x.', en: 'That is a² − b², which is (2x + 1)(2x − 1). You forgot the term −2ab = −4x.' } },
              { text: { vi: '4x² − 4x − 1', en: '4x² − 4x − 1' }, feedback: { vi: 'Vì (−1) · (−1) = +1 nên b² luôn mang dấu cộng.', en: '(−1) · (−1) = +1, so b² always has a plus sign.' } },
              { text: { vi: '2x² − 4x + 1', en: '2x² − 4x + 1' }, feedback: { vi: 'Bình phương của 2x là 2x · 2x = 4x². Con nhớ bình phương cả hệ số 2 nhé.', en: 'The square of 2x is 2x · 2x = 4x². The coefficient 2 must be squared too.' } }
            ],
            explain: { vi: 'Ta có (a − b)² = a² − 2ab + b². Khi a có hệ số thì bình phương cả hệ số, nên (2x)² = 4x².', en: '(a − b)² = a² − 2ab + b². When a has a coefficient, square it too: (2x)² = 4x².' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi biểu thức vào ô có giá trị bằng nhau.', en: 'Put each expression in the box it is equal to.' },
            buckets: [
              { id: 'plus', label: { vi: '(a + b)²', en: '(a + b)²' } },
              { id: 'minus', label: { vi: '(a − b)²', en: '(a − b)²' } },
              { id: 'diff', label: { vi: 'a² − b²', en: 'a² − b²' } }
            ],
            items: [
              { text: { vi: 'a² + 2ab + b²', en: 'a² + 2ab + b²' }, bucket: 'plus', feedback: { vi: 'Cộng 2ab rồi cộng b², đây đúng dạng bình phương của một tổng.', en: 'Plus 2ab, plus b²: the square of a sum.' } },
              { text: { vi: '(b + a)²', en: '(b + a)²' }, bucket: 'plus', feedback: { vi: 'b + a = a + b, nên (b + a)² cũng là (a + b)².', en: 'b + a = a + b, so (b + a)² is also (a + b)².' } },
              { text: { vi: 'a² − 2ab + b²', en: 'a² − 2ab + b²' }, bucket: 'minus', feedback: { vi: 'Trừ 2ab rồi cộng b², đây là dạng bình phương của một hiệu.', en: 'Minus 2ab, plus b²: the square of a difference.' } },
              { text: { vi: '(b − a)²', en: '(b − a)²' }, bucket: 'minus', feedback: { vi: 'Vì b − a và a − b là hai số đối mà hai số đối có cùng bình phương, nên (b − a)² = (a − b)².', en: 'b − a and a − b are opposites, and opposites have the same square. So (b − a)² = (a − b)².' } },
              { text: { vi: '(a + b)(a − b)', en: '(a + b)(a − b)' }, bucket: 'diff', feedback: { vi: 'Tổng nhân hiệu bằng hiệu hai bình phương.', en: 'The sum times the difference is the difference of two squares.' } },
              { text: { vi: '(a − b)(b + a)', en: '(a − b)(b + a)' }, bucket: 'diff', feedback: { vi: 'Đổi chỗ hai thừa số, hay viết b + a thành a + b, đều không đổi giá trị. Vẫn là (a + b)(a − b).', en: 'Swapping the factors, or writing b + a as a + b, does not change the value. It is still (a + b)(a − b).' } }
            ],
            explain: { vi: 'Có hạng tử 2ab là bình phương của một tổng hay một hiệu. Tích của tổng với hiệu là a² − b².', en: 'A 2ab term means the square of a sum or of a difference. The sum times the difference is a² − b².' } },

          { id: 'p-negative', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu a = 2 và b = 5, tức b lớn hơn a, thì (a − b)² bằng bao nhiêu?', en: 'If a = 2 and b = 5, so b is bigger than a, what is (a − b)²?' },
            options: [
              { text: { vi: '9, vì (−3)² = 9', en: '9, because (−3)² = 9' }, correct: true, feedback: { vi: 'Đúng thế. Ta có a − b = −3 và (−3)² = 9. Dùng hằng đẳng thức cũng ra 4 − 20 + 25 = 9.', en: 'Right. a − b = −3 and (−3)² = 9. The identity also gives 4 − 20 + 25 = 9.' } },
              { text: { vi: '−9, vì a − b là số âm', en: '−9, because a − b is negative' }, feedback: { vi: 'Bình phương của mọi số đều không âm, vì (−3) · (−3) = +9.', en: 'The square of any number is never negative: (−3) · (−3) = +9.' } },
              { text: { vi: 'Không tính được, vì không vẽ được hình', en: 'It cannot be done: there is no picture' }, feedback: { vi: 'Hình vẽ chỉ giúp nhìn rõ khi b < a, còn phép nhân thì đúng với mọi số nên vẫn tính được.', en: 'The picture only helps when b < a. Multiplication works for every number, so it can still be done.' } },
              { text: { vi: '21, vì b² − a² = 25 − 4', en: '21, because b² − a² = 25 − 4' }, feedback: { vi: 'Con nhầm sang hiệu hai bình phương rồi. Trong (a − b)² còn có hạng tử −2ab nữa.', en: 'You switched to a difference of two squares. (a − b)² also has the term −2ab.' } }
            ],
            explain: { vi: '(a − b)² không bao giờ âm, và (a − b)² = (b − a)². Hằng đẳng thức đúng với mọi số, kể cả khi không vẽ được hình.', en: '(a − b)² is never negative, and (a − b)² = (b − a)². An identity holds for all numbers, even when no picture can be drawn.' } },

          { id: 'p-like', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nhân (x + y)(x + y), con được x² + xy + yx + y². Vì sao gộp được xy và yx thành 2xy?', en: 'Multiplying (x + y)(x + y) gives x² + xy + yx + y². Why can xy and yx be combined into 2xy?' },
            figure: {
              svg: "<svg viewBox=\"0 0 400 449\" role=\"img\" aria-label=\"Sơ đồ nối đơn thức đồng dạng với hằng đẳng thức (x + y)²\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Đơn thức đồng</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"76\" font-size=\"22\">dạng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"99\" font-size=\"18\">Earlier: Like terms</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"133\" font-size=\"24\">xy  và  yx</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"158\" font-size=\"19\">xy  and  yx</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">Cùng phần biến (yx = xy)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">Same variable part (yx = xy)</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Hằng đẳng thức (x + y)²</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">Identity (x + y)²</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"24\">x² + 2xy + y²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"394\" font-size=\"22\">4 hạng tử → gộp còn 3</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"417\" font-size=\"18\">4 terms → combine to 3</text></g></svg>",
              alt: { vi: 'Nhờ quy tắc gộp đơn thức đồng dạng ở bài Đa thức, xy + yx thu gọn thành 2xy.', en: 'Using like terms from the Polynomials lesson, xy + yx combines into 2xy.' }
            },
            options: [
              { text: { vi: 'Vì xy và yx là hai đơn thức đồng dạng', en: 'Because xy and yx are like terms' }, correct: true, feedback: { vi: 'Chuẩn rồi. Vì yx = xy có cùng phần biến nên ta cộng hệ số 1 + 1 = 2, được 2xy.', en: 'Right. yx = xy, the same variable part, so add the coefficients: 1 + 1 = 2, giving 2xy.' } },
              { text: { vi: 'Vì x và y đều là biến có bậc 1', en: 'Because x and y both have degree 1' }, feedback: { vi: 'Cùng bậc vẫn chưa đủ, chẳng hạn x và y cùng bậc 1 nhưng x + y không gộp được. Hai đơn thức phải có cùng phần biến.', en: 'Same degree is not enough: x and y both have degree 1, yet x + y cannot be combined. The variable part must match.' } },
              { text: { vi: 'Không gộp được, vì thứ tự biến khác nhau', en: 'They cannot: the letters are in a different order' }, feedback: { vi: 'Phép nhân đổi chỗ được nên yx = xy. Phần biến giống nhau nên hai đơn thức này đồng dạng.', en: 'Multiplication can be swapped: yx = xy. The variable parts match, so they are like terms.' } },
              { text: { vi: 'Gộp được, kết quả là x²y²', en: 'Yes, and the result is x²y²' }, feedback: { vi: 'Khi cộng hai đơn thức đồng dạng, ta cộng hệ số và giữ nguyên phần biến nên xy + xy = 2xy.', en: 'Adding like terms adds the coefficients and keeps the variable part: xy + xy = 2xy.' } }
            ],
            explain: { vi: 'Gom đơn thức đồng dạng ở bài trước chính là bước biến ab + ba thành 2ab trong hằng đẳng thức.', en: 'Combining like terms from the last lesson is exactly the step that turns ab + ba into 2ab.' } },

          { id: 'p-99', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính nhẩm 99² bằng hằng đẳng thức. Kết quả là bao nhiêu?', en: 'Work out 99² in your head with an identity. What is it?' },
            answer: 9801, tolerance: 0,
            commonErrors: [
              { value: 9999, feedback: { vi: 'Con nhầm (a − b)² = a² − b² nên quên mất −2ab. Phải tính là 10 000 − 200 + 1.', en: 'You used (a − b)² = a² − b² and forgot −2ab. It is 10 000 − 200 + 1.' } },
              { value: 9799, feedback: { vi: 'Dấu của b² luôn là dấu cộng vì (−1)² = +1. Phải tính là 10 000 − 200 + 1.', en: 'b² always has a plus sign: (−1)² = +1. It is 10 000 − 200 + 1.' } },
              { value: 9800, feedback: { vi: 'Con quên cộng b² = 1.', en: 'You forgot to add b² = 1.' } },
              { value: 10201, feedback: { vi: 'Đó là 101². Vì 99 = 100 − 1 nên 2ab phải mang dấu trừ.', en: 'That is 101². Since 99 = 100 − 1, the 2ab term has a minus sign.' } }
            ],
            wrongFeedback: { vi: 'Con tách 99 = 100 − 1, rồi dùng (a − b)² = a² − 2ab + b² với a = 100, b = 1.', en: '99 = 100 − 1. Use (a − b)² = a² − 2ab + b² with a = 100, b = 1.' },
            explain: { vi: '99² = 10 000 − 200 + 1 = 9 801.', en: '99² = 10 000 − 200 + 1 = 9 801.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các bước tính nhẩm 102² theo đúng thứ tự.', en: 'Put the steps for working out 102² in your head in order.' },
            items: [
              { text: { vi: 'Tách: 102 = 100 + 2', en: 'Split: 102 = 100 + 2' } },
              { text: { vi: 'Dùng (a + b)²: 100² + 2 · 100 · 2 + 2²', en: 'Use (a + b)²: 100² + 2 · 100 · 2 + 2²' } },
              { text: { vi: 'Tính từng hạng tử: 10 000 + 400 + 4', en: 'Work out each term: 10 000 + 400 + 4' } },
              { text: { vi: 'Cộng lại: 10 404', en: 'Add up: 10 404' } }
            ],
            wrongFeedback: { vi: 'Con tách số trước thì mới biết a, b là bao nhiêu. Sau đó mới áp dụng hằng đẳng thức, tính từng hạng tử rồi cộng lại.', en: 'Split the number first, so you know a and b. Then apply the identity, work out each term and add.' },
            explain: { vi: 'Tách thành số tròn cộng phần lẻ, áp dụng (a + b)², tính ba hạng tử rồi cộng lại, ta được 102² = 10 404.', en: 'Split into a round number plus a bit, apply (a + b)², work out three terms, add: 102² = 10 404.' } },

          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương II, Bài 6, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          { id: 'm8-id-whatif-plot-2m', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Mảnh đất hình vuông cạnh 20 m trong bài: nếu mỗi cạnh mở rộng thêm 2 m thay vì 1 m, diện tích tăng thêm bao nhiêu mét vuông?', en: 'For the 20 m square plot in the lesson, if each side is extended by 2 m instead of 1 m, by how many square metres does the area increase?' },
            figure: { svg: figPlot2, alt: { vi: 'Mảnh đất hình vuông cạnh 20 m vẽ đúng tỉ lệ, mở rộng thêm 2 m ở hai cạnh kèm ô góc 2 m nhân 2 m và dấu hỏi phần diện tích tăng thêm.', en: 'A 20 m square plot drawn to scale, extended by 2 m along two sides with a 2 m by 2 m corner square and a question mark for the added area.' } },
            options: [
              { text: { vi: '84 m²', en: '84 m²' }, correct: true, feedback: { vi: 'Đúng! Phần tăng gồm hai dải 20 × 2 và ô góc 2 × 2: 2·20·2 + 2² = 80 + 4 = 84 m².', en: 'Right! The added area has two 20 × 2 strips plus a 2 × 2 corner: 2·20·2 + 2² = 80 + 4 = 84 m².' } },
              { text: { vi: '80 m²', en: '80 m²' }, feedback: { vi: '80 m² mới là hai dải bên (2·20·2 = 80), còn thiếu ô vuông góc 2 × 2 = 4 m² ở góc mở rộng.', en: '80 m² only counts the two side strips (2·20·2 = 80) and misses the 2 × 2 = 4 m² corner square.' } },
              { text: { vi: '44 m²', en: '44 m²' }, feedback: { vi: '44 m² mới cộng một dải 20 × 2 và góc 2 × 2, quên mất dải mở rộng ở cạnh vuông góc còn lại.', en: '44 m² counts only one 20 × 2 strip plus the 2 × 2 corner, missing the second strip along the other side.' } }
            ],
            explain: { vi: 'Cạnh mới là 20 + 2 = 22 m. Phần diện tích tăng là (20 + 2)² − 20² = 2·20·2 + 2² = 80 + 4 = 84 m².', en: 'The new side is 20 + 2 = 22 m. The increase is (20 + 2)² − 20² = 2·20·2 + 2² = 80 + 4 = 84 m².' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ngoài đời, hằng đẳng thức giúp tính nhanh diện tích đất, lối đi quanh bể nước và tiền mua đồ.', en: 'In real life, identities give quick answers for land areas, a path around a pond and shopping bills.' },
        figure: { svg: figPlot, alt: { vi: 'Mảnh đất hình vuông cạnh 20 m vẽ đúng tỉ lệ, thêm hai dải rộng 1 m dọc hai cạnh và một góc nhỏ 1 m × 1 m.', en: 'A square plot of side 20 m drawn to scale, with two 1 m strips added along two sides and a small 1 m × 1 m corner.' } },
        questions: [
          { id: 'a-plot', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mảnh đất hình vuông cạnh 20 m mở rộng thêm, mỗi cạnh dài thêm 1 m như hình trên. Diện tích tăng thêm bao nhiêu mét vuông?', en: 'A square plot of side 20 m is enlarged so each side is 1 m longer, as in the picture. By how many square metres does the area grow?' },
            answer: 41, tolerance: 0, unit: { vi: 'm²', en: 'm²' },
            commonErrors: [
              { value: 1, feedback: { vi: '1 m² chỉ là góc nhỏ b² thôi. Con còn thiếu hai dải 20 × 1 dọc hai cạnh nữa.', en: '1 m² is only the small corner b². There are also two 20 × 1 strips along two sides.' } },
              { value: 40, feedback: { vi: 'Con tính được hai dải 20 × 1 rồi, nhưng quên mất góc 1 × 1.', en: 'You counted the two 20 × 1 strips but forgot the 1 × 1 corner.' } },
              { value: 21, feedback: { vi: 'Con mới tính một dải 20 × 1 và góc nhỏ, trong khi có tới hai dải như thế.', en: 'You counted only one 20 × 1 strip and the corner. There are two strips.' } },
              { value: 441, feedback: { vi: '441 m² là diện tích cả mảnh đất mới (21²), còn đề hỏi phần tăng thêm là 441 − 400.', en: '441 m² is the whole new plot (21²). The question asks how much it grew: 441 − 400.' } }
            ],
            wrongFeedback: { vi: 'Phần tăng thêm là 2ab + b² với a = 20, b = 1.', en: 'The extra part is 2ab + b² with a = 20, b = 1.' },
            explain: { vi: '21² − 20² = 2 · 20 · 1 + 1² = 41 m².', en: '21² − 20² = 2 · 20 · 1 + 1² = 41 m².' } },

          { id: 'a-pond', type: 'mcq', kind: 'real-world',
            figure: { svg: figPond, alt: { vi: 'Sân hình vuông cạnh 12 m, giữa sân là bể nước hình vuông cạnh 8 m, lối đi rộng 2 m bao quanh, vẽ đúng tỉ lệ.', en: 'A square yard of side 12 m with a square pond of side 8 m in the middle and a 2 m path all round, drawn to scale.' } },
            prompt: { vi: 'Bể nước hình vuông cạnh 8 m nằm giữa sân hình vuông cạnh 12 m. Phép tính nào cho đúng diện tích phần sân quanh bể?', en: 'A square pond of side 8 m sits in the middle of a square yard of side 12 m. Which calculation gives the area of the yard around the pond?' },
            options: [
              { text: { vi: '(12 + 8)(12 − 8) = 80 m²', en: '(12 + 8)(12 − 8) = 80 m²' }, correct: true, feedback: { vi: 'Đúng rồi. Phần sân là 12² − 8², mà hiệu hai bình phương bằng tổng nhân hiệu nên là 20 · 4 = 80.', en: 'Right. The yard is 12² − 8², and a difference of two squares is the sum times the difference: 20 · 4 = 80.' } },
              { text: { vi: '(12 − 8)² = 16 m²', en: '(12 − 8)² = 16 m²' }, feedback: { vi: '(12 − 8)² là hình vuông cạnh 4 m, không phải phần sân. Con nhầm a² − b² với (a − b)².', en: '(12 − 8)² is a square of side 4 m, not the yard. You mixed up a² − b² with (a − b)².' } },
              { text: { vi: '12² + 8² = 208 m²', en: '12² + 8² = 208 m²' }, feedback: { vi: 'Phần sân là cả sân bớt đi bể nước nên con phải trừ, tức 144 − 64.', en: 'The yard part is the whole yard minus the pond, so subtract: 144 − 64.' } },
              { text: { vi: '4 · 12 · 2 = 96 m²', en: '4 · 12 · 2 = 96 m²' }, feedback: { vi: 'Bốn dải 12 × 2 chồng lên nhau ở bốn góc, mỗi góc 4 m² bị tính hai lần nên thừa 16 m².', en: 'The four 12 × 2 strips overlap at the four corners; each 4 m² corner is counted twice. That is 16 m² too many.' } }
            ],
            explain: { vi: 'Khoét một hình vuông khỏi một hình vuông thì phần còn lại là a² − b² = (a + b)(a − b).', en: 'Cutting one square out of another leaves a² − b² = (a + b)(a − b).' } },

          { id: 'a-books', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Lớp con mua 49 cuốn sách, mỗi cuốn giá 51 nghìn đồng. Con tính nhẩm tổng số tiền là bao nhiêu nghìn đồng?', en: 'Your class buys 49 books at 51 thousand dong each. Work out the total in your head, in thousand dong.' },
            answer: 2499, tolerance: 0, unit: { vi: 'nghìn đồng', en: 'thousand dong' },
            commonErrors: [
              { value: 2501, feedback: { vi: 'Con lỡ cộng 1 rồi. Vì 49 · 51 = 50² − 1² nên phải trừ đi.', en: 'You added 1. 49 · 51 = 50² − 1², so subtract.' } },
              { value: 2500, feedback: { vi: 'Con quên trừ 1² = 1.', en: 'You forgot to subtract 1² = 1.' } }
            ],
            wrongFeedback: { vi: '49 và 51 cách đều 50. Dùng (a − b)(a + b) = a² − b² với a = 50, b = 1.', en: '49 and 51 are the same distance from 50. Use (a − b)(a + b) = a² − b² with a = 50, b = 1.' },
            explain: { vi: '49 · 51 = (50 − 1)(50 + 1) = 2 500 − 1 = 2 499 nghìn đồng.', en: '49 · 51 = (50 − 1)(50 + 1) = 2 500 − 1 = 2 499 thousand dong.' } },

          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương II, Bài 6, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          { id: 'm8-id-apply-tarp-area', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Tấm bạt hình vuông cạnh 10 m được sửa thành hình chữ nhật dài thêm 2 m và rộng bớt 2 m. Diện tích tấm bạt mới thay đổi thế nào?', en: 'A 10 m square tarp is reshaped into a rectangle 2 m longer and 2 m narrower. How does its area change?' },
            figure: { svg: figTarp, alt: { vi: 'Hình vuông cạnh 10 m bên trái biến đổi sang hình chữ nhật dài 12 m, rộng 8 m bên phải kèm dấu hỏi so sánh diện tích.', en: 'A 10 m square on the left reshaped into a 12 m by 8 m rectangle on the right with a question mark comparing areas.' } },
            options: [
              { text: { vi: 'Giảm đi 4 m²', en: 'Decreases by 4 m²' }, correct: true, feedback: { vi: 'Đúng! Diện tích mới là (10 + 2)(10 − 2) = 10² − 2² = 96 m², nhỏ hơn 100 m² đúng 4 m².', en: 'Right! The new area is (10 + 2)(10 − 2) = 10² − 2² = 96 m², which is 4 m² less than 100 m².' } },
              { text: { vi: 'Giữ nguyên không đổi', en: 'Stays the same' }, feedback: { vi: 'Chu vi giữ nguyên (cùng bằng 40 m), nhưng diện tích giảm đi 2² = 4 m² theo hằng đẳng thức hiệu hai bình phương.', en: 'The perimeter stays 40 m, but the area drops by 2² = 4 m² by the difference of squares identity.' } },
              { text: { vi: 'Giảm đi 2 m²', en: 'Decreases by 2 m²' }, feedback: { vi: 'Ta phải trừ 2² = 4 m², không phải trừ 2 m². Kiểm tra: 12 × 8 = 96 m², ít hơn 100 m² là 4 m².', en: 'Subtract 2² = 4 m², not 2 m². Check: 12 × 8 = 96 m², which is 4 m² less than 100 m².' } }
            ],
            explain: { vi: 'Diện tích mới là (10 + 2)(10 − 2) = 10² − 2² = 100 − 4 = 96 m², giảm 4 m² so với hình vuông ban đầu.', en: 'The new area is (10 + 2)(10 − 2) = 10² − 2² = 96 m², which is 4 m² smaller than the original square.' } }
        ],
        mission: { vi: 'Trên giấy kẻ ô, con vẽ hình vuông 7 × 7 ô, kẻ hai đường chia mỗi cạnh thành 5 và 2 rồi đếm số ô từng mảnh: 25, 10, 10, 4. Sau đó con vẽ hình vuông 5 × 5 ô, cắt bỏ góc 2 × 2 ô (nhớ nhờ bố mẹ nếu dùng kéo), cắt phần chữ L còn lại làm hai và ghép thành hình chữ nhật 7 × 3. Đếm lại xem có đúng 21 ô không nhé.', en: 'On squared paper, draw a 7 × 7 square, draw two lines that split each side into 5 and 2, and count the cells in each piece: 25, 10, 10, 4. Then draw a 5 × 5 square, cut off a 2 × 2 corner (ask a parent if you use scissors), cut the L that is left into two and rebuild it as a 7 × 3 rectangle. Count again: is it exactly 21 cells?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'why-2ab', front: { vi: 'Vì sao (a + b)² không bằng a² + b²?', en: 'Why is (a + b)² not equal to a² + b²?' },
            back: { vi: 'Hình vuông cạnh a + b có bốn mảnh: a², b² và hai mảnh ab. Viết a² + b² là bỏ sót 2ab.', en: 'The square of side a + b has four pieces: a², b² and two ab pieces. Writing a² + b² leaves out 2ab.' } },
          { id: 'sign-b2', front: { vi: 'Trong (a − b)², vì sao b² mang dấu cộng?', en: 'In (a − b)², why does b² have a plus sign?' },
            back: { vi: 'Bỏ hai dải a × b thì góc b² bị bỏ hai lần nên phải cộng trả lại một lần. Phép nhân cũng ra (−b) · (−b) = +b².', en: 'Removing two a × b strips removes the corner b² twice, so it is given back once. Multiplying also gives (−b) · (−b) = +b².' } },
          { id: 'diff-pic', front: { vi: 'Làm sao nhìn ra a² − b² = (a + b)(a − b) bằng hình vẽ?', en: 'How can a picture show a² − b² = (a + b)(a − b)?' },
            back: { vi: 'Cắt góc b² khỏi hình vuông a², cắt chữ L làm hai rồi ghép lại, ta được hình chữ nhật dài a + b, rộng a − b.', en: 'Cut the corner b² from the square a², cut the L in two and rebuild it. You get a rectangle a + b long and a − b wide.' } },
          { id: 'myth-minus', front: { vi: 'Một bạn viết (a − b)² = a² − b². Con hãy lấy một ví dụ chứng tỏ bạn ấy sai.', en: 'A friend writes (a − b)² = a² − b². Give an example that shows it is wrong.' },
            back: { vi: 'Với a = 5, b = 2, ta có (5 − 2)² = 9, còn 25 − 4 = 21.', en: 'Take a = 5, b = 2: (5 − 2)² = 9, but 25 − 4 = 21.' } },
          { id: 'mental', front: { vi: 'Tính nhẩm 101² và 49 · 51 như thế nào?', en: 'How do you work out 101² and 49 · 51 in your head?' },
            back: { vi: '101² = 10 000 + 200 + 1 = 10 201. 49 · 51 = 50² − 1² = 2 499.', en: '101² = 10 000 + 200 + 1 = 10 201. 49 · 51 = 50² − 1² = 2 499.' } },
          { id: 'swap', front: { vi: 'Vì sao (b − a)² = (a − b)²?', en: 'Why is (b − a)² = (a − b)²?' },
            back: { vi: 'b − a và a − b là hai số đối, mà hai số đối có cùng bình phương.', en: 'b − a and a − b are opposites, and opposites have the same square.' } },
          { id: 'link-like', front: { vi: 'Đơn thức đồng dạng giúp gì khi khai triển (a + b)²?', en: 'How do like terms help when you expand (a + b)²?' },
            back: { vi: 'ab và ba đồng dạng nên gộp thành 2ab. Nhờ vậy bốn hạng tử thu gọn còn ba.', en: 'ab and ba are like terms, so they combine to 2ab. That turns four terms into three.' } },
          { id: 'identity', front: { vi: 'Hằng đẳng thức là gì? Con nêu một ví dụ.', en: 'What is an identity? Give an example.' },
            back: { vi: 'Đó là đẳng thức mà hai vế luôn bằng nhau với mọi giá trị của biến, chẳng hạn a² − b² = (a + b)(a − b).', en: 'An equation whose two sides are equal for every value of the variables, like a² − b² = (a + b)(a − b).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
