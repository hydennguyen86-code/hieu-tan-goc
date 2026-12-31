/* [Opus] m8-identities - Hằng đẳng thức: (a + b)², (a − b)², a² − b² (Chương trình GDPT 2018 lớp 8).
 * Original text and figures; aligned with Chương trình GDPT 2018 lớp 8.
 * Every area picture is drawn to scale on a unit grid: one unit = u pixels in BOTH directions.
 * Colour code: BLUE = a², ORANGE = ab, GREEN = b², PURPLE = (a − b)², TEAL = the piece that moves, RED = mistake / cut.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', TEAL = '#0f766e';
  var FILL = { a2: '#bfdbfe', ab: '#fed7aa', b2: '#bbf7d0', inner: '#ddd6fe', low: '#99f6e4', grey: '#f1f5f9' };
  var EDGE = { a2: BLUE, ab: ORANGE, b2: GREEN, inner: PURPLE, low: TEAL, grey: '#94a3b8' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = Math.max(21, opts.size || 21);
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }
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
  var picTable = card(plusSquare(62, 56, 20, 5, 2, ['a·a', 'a·b', 'b·a', 'b·b'], false, 18) +
    topBars(62, 42, 20, [[5, 'a', BLUE], [2, '+ b', ORANGE]]) + leftBars(48, 56, 20, [[5, 'a', BLUE], [2, '+ b', ORANGE]]) +
    F(298, 62, '(a + b)(a + b)', INK, 22) + F(298, 104, '= a² + ab + ba + b²', INK, 18) +
    F(298, 146, 'ab + ba = 2ab', ORANGE, 21) + F(298, 192, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 22), 220);

  /* ---------- chain 2: (a − b)², a = 5, b = 2 units (u = 24) ---------- */
  var MX = 74, MY = 46, MU = 24;
  var minusBars = topBars(MX, MY - 12, MU, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]) + leftBars(MX - 12, MY, MU, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]);
  var picMinusSq = card(minusSquare(MX, MY, MU, 5, 2, { grey: true }) + minusBars +
    topBars(MX, MY + 134, MU, [[5, '', BLUE]]) + F(MX + 60, MY + 160, 'a', BLUE, 20) +
    F(305, 84, '(a − b)²', PURPLE, 30) + T(305, 132, 'hình vuông tím', 'the purple square', { size: 21, weight: 800, fill: INK }) + F(305, 196, '= ?', INK, 28), 220);
  var picStrips = card(minusSquare(MX, MY, MU, 5, 2, { strips: true }) + minusBars + F(MX + 96, MY + 104, 'b²', GREEN, 18) +
    F(305, 66, 'a² − ab − ab', INK, 24) + T(302, 110, 'b² bị bỏ 2 lần', 'b² cut twice', { size: 21, weight: 800, fill: RED }) +
    F(305, 188, '+ b²', GREEN, 30), 220);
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
  var DX = 74, DY = 50, DU = 22;
  var picL = card(diffShape(DX, DY, DU, 5, 2, false, { oneColour: true, grid: true }) + F(DX + 88, DY + 95, 'b²', RED, 20) +
    topBars(DX, DY - 12, DU, [[5, 'a', BLUE]]) + leftBars(DX - 12, DY, DU, [[5, 'a', BLUE]]) +
    F(300, 88, 'a² − b²', INK, 30) + T(300, 136, 'phần chữ L', 'the L left', { size: 21, weight: 800, fill: INK }), 220);
  var picCut = card(diffShape(DX, DY, DU, 5, 2, false, { grid: true }) +
    '<line x1="' + DX + '" y1="' + (DY + 66) + '" x2="' + (DX + 66) + '" y2="' + (DY + 66) + '" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    '<rect x="' + (DX + 110) + '" y="' + DY + '" width="44" height="66" fill="none" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    '<path d="M' + (DX + 70) + ',' + (DY + 100) + ' Q' + (DX + 150) + ',' + (DY + 110) + ' ' + (DX + 134) + ',' + (DY + 74) + '" fill="none" stroke="' + TEAL + '" stroke-width="4" stroke-linecap="round"/>' +
    arrow(DX + 140, DY + 88, DX + 134, DY + 72, TEAL, 4) +
    topBars(DX, DY - 12, DU, [[5, 'a', BLUE]]) + leftBars(DX - 12, DY, DU, [[3, 'a − b', BLUE, 18], [2, 'b', TEAL, 18]]) +
    F(DX + 33, DY + 136, 'a − b', TEAL, 18) +
    T(312, 90, 'xoay mảnh', 'turn piece', { size: 21, weight: 800, fill: TEAL }) +
    T(312, 154, 'ghép sang phải', 'move it right', { size: 21, weight: 800, fill: TEAL }), 220);
  var picRect = card(diffShape(84, 48, 22, 5, 2, true, { grid: true }) +
    topBars(84, 36, 22, [[5, 'a', BLUE], [2, 'b', TEAL]]) + leftBars(72, 48, 22, [[3, 'a − b', INK, 18]]) +
    topBars(84, 128, 22, [[7, '', INK]]) + F(161, 154, 'a + b', INK, 20) +
    F(200, 196, 'a² − b² = (a + b)(a − b)', INK, 24), 220);
  var picDiffAlg = card(F(200, 56, '(a + b)(a − b)', INK, 28) +
    F(84, 116, '= a²', BLUE, 26) + F(164, 116, '− ab', ORANGE, 26) + F(240, 116, '+ ab', ORANGE, 26) + F(318, 116, '− b²', GREEN, 26) +
    '<path d="M138,124 L192,94 M214,124 L268,94" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' + F(202, 156, '= 0', RED, 22) +
    F(200, 200, '= a² − b²', GREEN, 30), 220);

  /* ---------- chain 4: mental maths ---------- */
  function mental(head, t1, t2, t3, l2, l3, res) {
    return card(F(200, 50, head, INK, 26) +
      F(98, 112, t1, BLUE, 30) + F(232, 112, t2, ORANGE, 30) + F(326, 112, t3, GREEN, 30) +
      F(98, 146, '100²', MUTED, 18) + F(232, 146, l2, MUTED, 18) + F(326, 146, l3, MUTED, 18) +
      F(200, 198, res, GREEN, 32), 220);
  }
  var pic101 = mental('101² = (100 + 1)²', '10 000', '+ 200', '+ 1', '2 · 100 · 1', '1²', '= 10 201');
  var pic97 = mental('97² = (100 − 3)²', '10 000', '− 600', '+ 9', '2 · 100 · 3', '3²', '= 9 409');
  var pic3941 = card(F(200, 48, '39 · 41', INK, 30) + F(200, 96, [['= (40 − 1)', INK], ['(40 + 1)', INK]], INK, 26) +
    F(200, 144, '= 40² − 1²', PURPLE, 26) + F(200, 196, '= 1 600 − 1 = 1 599', GREEN, 26), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 636" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="636" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="188" height="226" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M150,90 L102,108"/><path d="M250,90 L298,108"/><path d="M170,90 L102,344"/><path d="M230,90 L298,344"/></g>';
    s += '<rect x="70" y="8" width="260" height="82" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 42, 'HẰNG ĐẲNG THỨC', 'IDENTITIES', { size: 22, weight: 800, fill: '#4c1d95' });
    /* (a + b)²: u = 16, side 7 units = 112 px */
    s += cell(8, 108, BLUE) + plusSquare(46, 122, 16, 5, 2, ['a²', 'ab', 'ab', 'b²'], false, 18) +
      F(102, 276, '(a + b)²', INK, 20) + F(102, 308, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 18);
    /* (a − b)²: u = 22, side 5 units = 110 px */
    s += cell(204, 108, PURPLE) + minusSquare(243, 122, 22, 5, 2, { strips: true }) +
      F(298, 276, '(a − b)²', PURPLE, 20) + F(298, 308, [['= ', INK], ['a²', BLUE], [' − ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 18);
    /* a² − b²: L (u = 11) -> rectangle (a + b) × (a − b) */
    s += cell(8, 344, TEAL) + diffShape(16, 392, 11, 5, 2, false) + arrow(78, 418, 100, 418, TEAL, 4) + diffShape(106, 404, 11, 5, 2, true) +
      F(102, 502, 'a² − b²', INK, 20) + F(102, 534, '= (a + b)(a − b)', INK, 18);
    s += cell(204, 344, GREEN) + F(298, 384, '101² = 10 201', INK, 18) + F(298, 418, '97² = 9 409', INK, 18) + F(298, 452, '39 · 41 = 1 599', INK, 18) +
      T(298, 514, 'Tính nhẩm', 'Mental maths', { size: 21, weight: 800, fill: GREEN });
    s += '<rect x="24" y="580" width="352" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' + cross(44, 594) +
      F(214, 612, '(a + b)² ≠ a² + b²', RED, 22);
    return s + '</svg>';
  })();

  /* ---------- key points ---------- */
  var kpPlus = card(plusSquare(40, 46, 20, 5, 2, ['a²', 'ab', 'ab', 'b²']) + topBars(40, 34, 20, [[5, 'a', BLUE], [2, 'b', ORANGE]]) +
    F(290, 96, '(a + b)²', INK, 28) + F(290, 146, [['= ', INK], ['a²', BLUE], [' + ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 23), 220);
  var kpMinus = card(minusSquare(60, 46, 24, 5, 2, { strips: true }) + topBars(60, 34, 24, [[3, 'a − b', PURPLE, 18], [2, 'b', ORANGE, 18]]) +
    F(290, 96, '(a − b)²', PURPLE, 28) + F(290, 146, [['= ', INK], ['a²', BLUE], [' − ', INK], ['2ab', ORANGE], [' + ', INK], ['b²', GREEN]], INK, 23), 220);
  var kpDiff = card(diffShape(30, 54, 18, 5, 2, false, { grid: true }) + arrow(130, 90, 168, 90, TEAL, 4) + diffShape(180, 64, 18, 5, 2, true, { grid: true }) +
    F(200, 196, 'a² − b² = (a + b)(a − b)', INK, 24), 220);
  var kpMental = card(F(200, 62, '101² = 10 000 + 200 + 1', INK, 23) + F(200, 118, '97² = 10 000 − 600 + 9', INK, 23) +
    F(200, 174, '39 · 41 = 1 600 − 1', INK, 23), 220);
  var kpTrap = card(F(170, 74, '(a + b)² = a² + b²', RED, 26) + cross(318, 54) +
    F(170, 160, '(a − b)² = a² − b²', RED, 26) + cross(318, 140), 220);

  /* ---------- apply: a 20 m square plot, each side 1 m longer (1 m = 7 px) ---------- */
  var figPlot = (function () {
    var x0 = 66, y0 = 44, u = 7, s = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" rx="16" fill="#f8fafc"/>';
    s += piece(x0, y0, u, { x: 0, y: 0, w: 20, h: 20 }, 'b2') + piece(x0, y0, u, { x: 20, y: 0, w: 1, h: 20 }, 'ab') +
      piece(x0, y0, u, { x: 0, y: 20, w: 20, h: 1 }, 'ab') + piece(x0, y0, u, { x: 20, y: 20, w: 1, h: 1 }, 'low');
    s += topBars(x0, y0 - 12, u, [[20, '20 m', GREEN, 18]]) + leftBars(x0 - 12, y0, u, [[20, '20 m', GREEN, 18]]);
    s += '<path d="M' + (x0 + 148) + ',' + (y0 + 150) + ' L' + (x0 + 156) + ',' + (y0 + 158) + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' + F(x0 + 158, y0 + 172, '1 m', ORANGE, 18, 'start');
    s += T(308, 60, 'thêm 1 m', '1 m added', { size: 21, weight: 800, fill: ORANGE }) + T(308, 118, 'mỗi cạnh', 'on each side', { size: 21, weight: 800, fill: ORANGE });
    s += F(308, 192, '+ ? m²', INK, 26);
    return s + '</svg>';
  })();
  /* apply: square pond 8 m inside a square yard 12 m (1 m = 12 px), path 2 m wide all round */
  var figPond = (function () {
    var s = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" rx="16" fill="#f8fafc"/>';
    s += piece(40, 36, 12, { x: 0, y: 0, w: 12, h: 12 }, 'ab') + '<rect class="pond" data-w="8" data-h="8" x="64" y="60" width="96" height="96" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>';
    s += topBars(40, 26, 12, [[12, '12 m', ORANGE, 18]]) + F(112, 114, '8 m', '#0369a1', 18);
    s += T(290, 90, 'sân quanh bể', 'yard around pond', { size: 21, weight: 800, fill: ORANGE }) + F(290, 166, '? m²', INK, 28);
    return s + '</svg>';
  })();

  /* practice what-if: a 10 m square plot, 3 m added (solid orange) against 6 m added (dashed purple); one scale, 1 m = 8 px; no area is written */
  var figPlot2 = (function () {
    var x0 = 66, y0 = 50, u = 8, s = '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="200" rx="16" fill="#f8fafc"/>';
    s += '<rect class="more" data-w="16" data-h="16" x="' + x0 + '" y="' + y0 + '" width="' + 16 * u + '" height="' + 16 * u + '" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="7 5"/>';
    s += piece(x0, y0, u, { x: 0, y: 0, w: 10, h: 10 }, 'a2') + piece(x0, y0, u, { x: 10, y: 0, w: 3, h: 10 }, 'ab') +
      piece(x0, y0, u, { x: 0, y: 10, w: 10, h: 3 }, 'ab') + piece(x0, y0, u, { x: 10, y: 10, w: 3, h: 3 }, 'ab');
    /* the 6 m strips end where the 6 m by 6 m corner begins */
    s += '<path d="M' + (x0 + 10 * u) + ',' + (y0 + 13 * u + 2) + ' V' + (y0 + 16 * u) + ' M' + (x0 + 13 * u + 2) + ',' + (y0 + 10 * u) + ' H' + (x0 + 16 * u) + '" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="7 5"/>';
    s += topBars(x0, y0 - 10, u, [[10, '10 m', BLUE, 18]]) + leftBars(x0 - 10, y0, u, [[10, '10 m', BLUE, 18]]);
    s += T(292, 80, 'thêm 3 m', '3 m more', { size: 21, weight: 800, fill: ORANGE }) + T(292, 150, 'thêm 6 m', '6 m more', { size: 21, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();
  /* practice p-like: 3x by y and y by 3x (3x = 6 units, y = 2 units, 1 unit = 18 px in both pictures); the sum is left as "?" */
  var figLike = card(piece(50, 84, 18, { x: 0, y: 0, w: 6, h: 2 }, 'ab') + F(104, 109, '3xy', ORANGE, 22) +
    topBars(50, 72, 18, [[6, '3x', BLUE, 18]]) + leftBars(40, 84, 18, [[2, 'y', GREEN, 18]]) +
    F(182, 110, '+', INK, 26) +
    piece(206, 48, 18, { x: 0, y: 0, w: 2, h: 6 }, 'ab') + F(224, 109, '3yx', ORANGE, 18) +
    topBars(206, 36, 18, [[2, 'y', GREEN, 18]]) +   // the 3x bar stands on the right, so that "+ 3x" is not read as one term
    '<line x1="254" y1="51" x2="254" y2="153" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>' + F(262, 109, '3x', BLUE, 18, 'start') +
    arrow(298, 102, 332, 102, TEAL, 4) + F(362, 112, '?', GREEN, 32), 176);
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
    version: 6,
    minutes: 32,
    summary: { vi: 'Vì sao (a + b)² không bằng a² + b², và cách tính nhẩm 101² hay 39 · 41 chỉ trong vài giây.', en: 'Why (a + b)² is not a² + b², and how to work out 101² or 39 · 41 in your head in seconds.' },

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
          { id: 'minus-corner', auto: true, text: { vi: 'Ở mục (a − b)², con thử 2 cặp a, b và tìm góc xanh lá nằm trong cả hai dải viền đỏ. Vì sao phải cộng lại b²?', en: 'In (a − b)², try 2 pairs a, b and find the green corner that lies in both red-outlined strips. Why must b² be added back?' } },
          { id: 'cut-move', auto: true, text: { vi: 'Ở mục a² − b², con bấm nút cắt ghép. Hình chữ nhật mới dài bao nhiêu, rộng bao nhiêu?', en: 'In a² − b², press the button to cut and move. How long and how wide is the new rectangle?' } },
          { id: 'mental', auto: true, text: { vi: 'Ở mục Tính nhẩm, con thử 97² và 39 · 41.', en: 'In Mental maths, try 97² and 39 · 41.' } }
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
              { text: { vi: 'x² + 5x + 25', en: 'x² + 5x + 25' }, feedback: { vi: 'Con mới tính một mảnh x · 5. Hình vuông có hai mảnh như thế nên con nhân đôi hạng tử giữa nhé.', en: 'You only counted one x × 5 strip. The square has two such strips, so double the middle term.' } },
              { text: { vi: 'x² + 10x + 10', en: 'x² + 10x + 10' }, feedback: { vi: 'Hạng tử cuối là b² (bình phương của 5), không phải 5 · 2; con tính lại nhé.', en: 'The last term is b² (5 squared), not 5 × 2; recalculate it.' } }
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
            { svg: pic97, alt: { vi: '97² = (100 − 3)² = 10 000 − 600 + 9 = 9 409.', en: '97² = (100 − 3)² = 10 000 − 600 + 9 = 9 409.' },
              text: { vi: 'Tách 97 = 100 − 3 rồi dùng (a − b)², ta trừ 600 nhưng vẫn cộng 9.', en: '97 = 100 − 3. Use (a − b)²: subtract 600 but still add 9.' } },
            { svg: pic3941, alt: { vi: '39 · 41 = (40 − 1)(40 + 1) = 40² − 1² = 1 600 − 1 = 1 599.', en: '39 · 41 = (40 − 1)(40 + 1) = 40² − 1² = 1 600 − 1 = 1 599.' },
              text: { vi: '39 và 41 cách đều 40. Dùng hiệu hai bình phương: 1 600 − 1 = 1 599.', en: '39 and 41 are the same distance from 40. Use the difference of two squares: 1 600 − 1 = 1 599.' } }
          ] },
          { type: 'check', question: { id: 'c-mental', type: 'mcq',
            prompt: { vi: 'Cách tính nhẩm nào cho đúng 98²?', en: 'Which mental calculation gives 98² correctly?' },
            options: [
              { text: { vi: '10 000 − 400 + 4', en: '10 000 − 400 + 4' }, correct: true, feedback: { vi: 'Chuẩn rồi. Với 98 = 100 − 2, ta có 10 000 − 400 + 4 = 9 604.', en: 'Right. 98 = 100 − 2 gives 10 000 − 400 + 4 = 9 604.' } },
              { text: { vi: '10 000 − 4', en: '10 000 − 4' }, feedback: { vi: 'Đây là lỗi viết (a − b)² = a² − b², quên mất −2ab.', en: 'This is the mistake (a − b)² = a² − b²: it forgets −2ab.' } },
              { text: { vi: '10 000 − 400 − 4', en: '10 000 − 400 − 4' }, feedback: { vi: 'Con nhầm dấu của b² rồi, vì (−2)² = +4.', en: 'The sign of b² is wrong: (−2)² = +4.' } }
            ],
            explain: { vi: 'Gặp số kém số tròn một chút, con dùng (a − b)² để trừ 2ab rồi cộng b².', en: 'For a number a little below a round number, use (a − b)²: minus 2ab, plus b².' } } },
          { type: 'callout', kind: 'tip', text: { vi: 'Hằng đẳng thức dùng được hai chiều. Từ trái sang phải là khai triển: (x + 3)² = x² + 6x + 9. Từ phải sang trái là viết gọn: x² + 6x + 9 = (x + 3)².', en: 'Identities work both ways. Left to right is expanding: (x + 3)² = x² + 6x + 9. Right to left is writing it compactly: x² + 6x + 9 = (x + 3)².' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Hằng đẳng thức. Bốn ô: hình vuông cạnh a + b chia 4 mảnh, (a + b)² = a² + 2ab + b²; hình vuông tím trong hình vuông a với hai dải đỏ, (a − b)² = a² − 2ab + b²; chữ L ghép thành hình chữ nhật, a² − b² = (a + b)(a − b); tính nhẩm 101² = 10 201, 97² = 9 409, 39 · 41 = 1 599. Dưới cùng, ô đỏ: (a + b)² ≠ a² + b².', en: 'Map: Identities in the middle. Four boxes: the square of side a + b in 4 pieces, (a + b)² = a² + 2ab + b²; the purple square inside the square a with two red strips, (a − b)² = a² − 2ab + b²; the L rebuilt into a rectangle, a² − b² = (a + b)(a − b); mental maths 101² = 10 201, 97² = 9 409, 39 · 41 = 1 599. At the bottom, in red: (a + b)² ≠ a² + b².' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: kpPlus, alt: { vi: 'Hình vuông cạnh a + b gồm a², hai mảnh ab, b². (a + b)² = a² + 2ab + b².', en: 'The square of side a + b is a², two ab pieces and b². (a + b)² = a² + 2ab + b².' },
            text: { vi: 'Bình phương của một tổng có thêm hai mảnh ab, tức là 2ab.', en: 'The square of a sum has two extra ab pieces: 2ab.' } },
          { svg: kpMinus, alt: { vi: 'Hình vuông tím (a − b)² trong hình vuông a, hai dải đỏ a × b chồng ở góc b². (a − b)² = a² − 2ab + b².', en: 'The purple square (a − b)² inside the square a, two red a × b strips overlapping on b². (a − b)² = a² − 2ab + b².' },
            text: { vi: 'Bình phương của một hiệu: trừ 2ab nhưng vẫn cộng b².', en: 'The square of a difference: minus 2ab but still plus b².' } },
          { svg: kpDiff, alt: { vi: 'Chữ L (hình vuông a bỏ góc b²) ghép lại thành hình chữ nhật (a + b) × (a − b).', en: 'The L (square a without the corner b²) rebuilt into an (a + b) × (a − b) rectangle.' },
            text: { vi: 'Hiệu hai bình phương bằng tổng nhân với hiệu.', en: 'A difference of two squares is the sum times the difference.' } },
          { svg: kpMental, alt: { vi: '101² = 10 000 + 200 + 1; 97² = 10 000 − 600 + 9; 39 · 41 = 1 600 − 1.', en: '101² = 10 000 + 200 + 1; 97² = 10 000 − 600 + 9; 39 · 41 = 1 600 − 1.' },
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
            prompt: { vi: 'Lan viết (3x + 2)² = 3x² + 12x + 4. Bạn ấy viết sai hạng tử nào?', en: 'Lan writes (3x + 2)² = 3x² + 12x + 4. Which term is wrong?' },
            options: [
              { text: { vi: 'Hạng tử đầu 3x²', en: 'The first term 3x²' }, correct: true, feedback: { vi: 'Đúng rồi. Vì a = 3x nên a² = (3x)² = 9x². Thử x = 1: (3 + 2)² = 25, còn 3 + 12 + 4 = 19.', en: 'Right. With a = 3x, a² = (3x)² = 9x². Try x = 1: (3 + 2)² = 25, while 3 + 12 + 4 = 19.' } },
              { text: { vi: 'Không sai hạng tử nào', en: 'No term is wrong' }, feedback: { vi: 'Thử x = 1 thì vế trái là 5² = 25, còn vế phải là 3 + 12 + 4 = 19. Có một hạng tử sai.', en: 'Try x = 1: the left side is 5² = 25, the right side 3 + 12 + 4 = 19. One term is wrong.' } },
              { text: { vi: 'Hạng tử giữa 12x', en: 'The middle term 12x' }, feedback: { vi: '2ab = 2 · 3x · 2 = 12x là đúng. Con kiểm tra hai hạng tử kia nhé.', en: '2ab = 2 · 3x · 2 = 12x is right. Check the other two terms.' } },
              { text: { vi: 'Hạng tử cuối 4', en: 'The last term 4' }, feedback: { vi: 'b² = 2² = 4 là đúng. Con kiểm tra hai hạng tử kia nhé.', en: 'b² = 2² = 4 is right. Check the other two terms.' } }
            ],
            explain: { vi: 'Khi a có hệ số thì bình phương cả hệ số: (3x + 2)² = 9x² + 12x + 4.', en: 'When a has a coefficient, square the coefficient too: (3x + 2)² = 9x² + 12x + 4.' } },

          { id: 'p-minus', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khai triển (2x − 1)² được biểu thức nào?', en: 'What do you get when you expand (2x − 1)²?' },
            options: [
              { text: { vi: '4x² − 4x + 1', en: '4x² − 4x + 1' }, correct: true, feedback: { vi: 'Chính xác. Với a = 2x, b = 1, ta có a² = 4x², 2ab = 4x, b² = 1 và chỉ 2ab mang dấu trừ.', en: 'Right. a = 2x, b = 1: a² = 4x², 2ab = 4x, b² = 1. Only 2ab has a minus sign.' } },
              { text: { vi: '4x² − 1', en: '4x² − 1' }, feedback: { vi: 'Đây là a² − b², tức (2x + 1)(2x − 1). Con còn thiếu hạng tử giữa −2ab.', en: 'That is a² − b², or (2x + 1)(2x − 1). You missed the middle term −2ab.' } },
              { text: { vi: '4x² − 4x − 1', en: '4x² − 4x − 1' }, feedback: { vi: 'Vì (−1) · (−1) = +1 nên b² luôn mang dấu cộng.', en: '(−1) · (−1) = +1, so b² always has a plus sign.' } },
              { text: { vi: '4x² − 2x + 1', en: '4x² − 2x + 1' }, feedback: { vi: '2ab = 2 · 2x · 1. Con mới lấy một lần ab.', en: '2ab = 2 · 2x · 1. You took ab only once.' } }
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
            prompt: { vi: 'Nếu a = 3 và b = 7, tức b lớn hơn a, thì (a − b)² bằng bao nhiêu?', en: 'If a = 3 and b = 7, so b is bigger than a, what is (a − b)²?' },
            options: [
              { text: { vi: '16', en: '16' }, correct: true, feedback: { vi: 'Đúng thế. a − b = −4 và (−4)² = 16. Dùng hằng đẳng thức cũng ra 9 − 42 + 49 = 16.', en: 'Right. a − b = −4 and (−4)² = 16. The identity also gives 9 − 42 + 49 = 16.' } },
              { text: { vi: '−16', en: '−16' }, feedback: { vi: 'Bình phương của một số không bao giờ âm, vì âm nhân âm ra dương.', en: 'A square is never negative, because a negative times a negative is positive.' } },
              { text: { vi: 'Không tính được', en: 'It cannot be done' }, feedback: { vi: 'Hình vẽ chỉ giúp khi b < a. Phép nhân thì đúng với mọi số.', en: 'The picture only helps when b < a. Multiplication works for every number.' } },
              { text: { vi: '40', en: '40' }, feedback: { vi: 'Con lấy 49 − 9 rồi. Đó là hiệu hai bình phương, không phải bình phương của một hiệu.', en: 'You took 49 − 9. That is a difference of two squares, not the square of a difference.' } }
            ],
            explain: { vi: '(a − b)² = (b − a)², không bao giờ âm. Hằng đẳng thức đúng với mọi số, kể cả khi không vẽ được hình.', en: '(a − b)² = (b − a)², and it is never negative. An identity holds for all numbers, even when no picture can be drawn.' } },

          { id: 'p-like', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nhân (3x + y)(3x + y) được 9x² + 3xy + 3yx + y². Gộp đơn thức đồng dạng như bài trước thì được gì?', en: 'Multiplying (3x + y)(3x + y) gives 9x² + 3xy + 3yx + y². Combine like terms as in the earlier lesson. What do you get?' },
            figure: {
              svg: figLike,
              alt: { vi: 'Hai hình chữ nhật cam, một mảnh rộng 3x cao y, một mảnh rộng y cao 3x, mũi tên chỉ tới dấu hỏi.', en: 'Two orange rectangles, one 3x wide and y high, the other y wide and 3x high, with an arrow to a question mark.' }
            },
            options: [
              { text: { vi: '9x² + 6xy + y²', en: '9x² + 6xy + y²' }, correct: true, feedback: { vi: 'Chuẩn rồi. yx = xy nên 3xy + 3yx = 6xy, đúng bằng 2ab với a = 3x, b = y.', en: 'Right. yx = xy, so 3xy + 3yx = 6xy, which is 2ab with a = 3x, b = y.' } },
              { text: { vi: '9x² + 9xy + y²', en: '9x² + 9xy + y²' }, feedback: { vi: 'Con nhân hai hệ số 3 rồi. Gộp đơn thức đồng dạng thì cộng hệ số.', en: 'You multiplied the two 3s. To combine like terms, add the coefficients.' } },
              { text: { vi: 'Không gộp được nữa', en: 'Nothing can be combined' }, feedback: { vi: 'Phép nhân đổi chỗ được nên yx = xy. Vậy 3xy và 3yx có cùng phần biến.', en: 'Multiplication can be swapped, so yx = xy. That means 3xy and 3yx have the same variable part.' } },
              { text: { vi: '9x² + 6x²y² + y²', en: '9x² + 6x²y² + y²' }, feedback: { vi: 'Cộng đơn thức đồng dạng thì giữ nguyên phần biến, không cộng số mũ.', en: 'Adding like terms keeps the variable part; the exponents are not added.' } }
            ],
            explain: { vi: 'Gộp hai tích chéo bằng nhau chính là chỗ sinh ra 2ab trong hằng đẳng thức.', en: 'Combining the two equal cross products is exactly where 2ab comes from in the identity.' } },

          { id: 'p-99', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính nhẩm 99² bằng hằng đẳng thức. Kết quả là bao nhiêu?', en: 'Work out 99² in your head with an identity. What is it?' },
            answer: 9801, tolerance: 0,
            commonErrors: [
              { value: 9999, feedback: { vi: 'Con nhầm (a − b)² = a² − b² nên quên mất −2ab.', en: 'You used (a − b)² = a² − b² and forgot −2ab.' } },
              { value: 9799, feedback: { vi: 'Dấu của b² luôn là dấu cộng vì (−1)² = +1.', en: 'b² always has a plus sign: (−1)² = +1.' } },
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

          { id: 'm8-id-whatif-plot-2m', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Mảnh đất vuông cạnh 10 m, mỗi cạnh định nới thêm 3 m. Nếu nới gấp đôi, tức thêm 6 m, thì phần nào có diện tích gấp 4 lần?', en: 'A square plot of side 10 m was going to grow 3 m on each side. If it grows twice as much, 6 m, which part becomes 4 times as large?' },
            figure: { svg: figPlot2, alt: { vi: 'Mảnh đất vuông cạnh 10 m vẽ đúng tỉ lệ. Nét liền là phần nới thêm 3 m, nét đứt là phần nới thêm 6 m.', en: 'A 10 m square plot drawn to scale. Solid lines show 3 m added to each side, dashed lines 6 m added.' } },
            options: [
              { text: { vi: 'Ô vuông ở góc', en: 'The corner square' }, correct: true, feedback: { vi: 'Đúng! Ô góc có cả hai cạnh cùng gấp đôi: 3² = 9 m² thành 6² = 36 m².', en: 'Right! Both sides of the corner square double: 3² = 9 m² becomes 6² = 36 m².' } },
              { text: { vi: 'Hai dải dọc hai cạnh', en: 'The two side strips' }, feedback: { vi: 'Mỗi dải vẫn dài 10 m, chỉ bề rộng gấp đôi. Con thử tính diện tích một dải trước và sau.', en: 'Each strip is still 10 m long; only its width doubles. Work out one strip before and after.' } },
              { text: { vi: 'Toàn bộ phần nới thêm', en: 'The whole added part' }, feedback: { vi: 'Phần nới thêm có nhiều mảnh, các mảnh không tăng như nhau. Con tính riêng từng mảnh nhé.', en: 'The added part has several pieces, and they do not grow equally. Work out each piece separately.' } }
            ],
            explain: { vi: 'Phần nới thêm là 2ab + b². Khi b gấp đôi, 2ab chỉ gấp đôi (60 → 120 m²), còn b² gấp 4 (9 → 36 m²).', en: 'The added part is 2ab + b². When b doubles, 2ab only doubles (60 → 120 m²), but b² is 4 times as large (9 → 36 m²).' } }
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
              { value: 441, feedback: { vi: '441 m² là diện tích cả mảnh đất mới (21²), còn đề chỉ hỏi phần tăng thêm.', en: '441 m² is the whole new plot (21²). The question asks only how much it grew.' } }
            ],
            wrongFeedback: { vi: 'Phần tăng thêm là 2ab + b² với a = 20, b = 1.', en: 'The extra part is 2ab + b² with a = 20, b = 1.' },
            explain: { vi: '21² − 20² = 2 · 20 · 1 + 1² = 41 m².', en: '21² − 20² = 2 · 20 · 1 + 1² = 41 m².' } },

          { id: 'a-pond', type: 'mcq', kind: 'real-world',
            figure: { svg: figPond, alt: { vi: 'Sân hình vuông cạnh 12 m, giữa sân là bể nước hình vuông cạnh 8 m, lối đi rộng 2 m bao quanh, vẽ đúng tỉ lệ.', en: 'A square yard of side 12 m with a square pond of side 8 m in the middle and a 2 m path all round, drawn to scale.' } },
            prompt: { vi: 'Bể nước hình vuông cạnh 8 m nằm giữa sân hình vuông cạnh 12 m. Phép tính nào cho đúng diện tích phần sân quanh bể?', en: 'A square pond of side 8 m sits in the middle of a square yard of side 12 m. Which calculation gives the area of the yard around the pond?' },
            options: [
              { text: { vi: '(12 + 8)(12 − 8)', en: '(12 + 8)(12 − 8)' }, correct: true, feedback: { vi: 'Đúng rồi. Phần sân là 12² − 8² = (12 + 8)(12 − 8) = 20 · 4 = 80 m².', en: 'Right. The yard is 12² − 8² = (12 + 8)(12 − 8) = 20 · 4 = 80 m².' } },
              { text: { vi: '(12 − 8)(12 − 8)', en: '(12 − 8)(12 − 8)' }, feedback: { vi: '(12 − 8)² = 16 m² là hình vuông cạnh 4 m, không phải phần sân. Con nhầm a² − b² với (a − b)².', en: '(12 − 8)² = 16 m² is a square of side 4 m, not the yard. You mixed up a² − b² with (a − b)².' } },
              { text: { vi: '12² + 8²', en: '12² + 8²' }, feedback: { vi: 'Phần sân là cả sân bớt đi bể nước nên phải trừ (144 − 64 = 80 m²), không cộng thành 208 m².', en: 'The yard is the whole yard minus the pond, so subtract (144 − 64 = 80 m²) instead of adding to 208 m².' } },
              { text: { vi: '4 · 12 · 2', en: '4 · 12 · 2' }, feedback: { vi: 'Bốn dải 12 × 2 cho 96 m² vì bốn góc 4 m² bị tính hai lần nên thừa 16 m².', en: 'Four 12 × 2 strips give 96 m² because the four 4 m² corners are counted twice, adding 16 m² too much.' } }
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

          { id: 'm8-id-apply-tarp-area', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Tấm bạt hình vuông cạnh 10 m được sửa thành hình chữ nhật dài thêm 2 m và rộng bớt 2 m. Diện tích tấm bạt mới thay đổi thế nào?', en: 'A 10 m square tarp is reshaped into a rectangle 2 m longer and 2 m narrower. How does its area change?' },
            figure: { svg: figTarp, alt: { vi: 'Hình vuông cạnh 10 m bên trái biến đổi sang hình chữ nhật dài 12 m, rộng 8 m bên phải kèm dấu hỏi so sánh diện tích.', en: 'A 10 m square on the left reshaped into a 12 m by 8 m rectangle on the right with a question mark comparing areas.' } },
            options: [
              { text: { vi: 'Giảm đi 4 m²', en: 'Decreases by 4 m²' }, correct: true, feedback: { vi: 'Đúng! Diện tích mới là (10 + 2)(10 − 2) = 10² − 2² = 96 m², nhỏ hơn 100 m² đúng 4 m².', en: 'Right! The new area is (10 + 2)(10 − 2) = 10² − 2² = 96 m², which is 4 m² less than 100 m².' } },
              { text: { vi: 'Giữ nguyên không đổi', en: 'Stays the same' }, feedback: { vi: 'Chu vi giữ nguyên (cùng bằng 40 m), nhưng con thử tính diện tích mới 12 × 8 rồi so với 10 × 10 nhé.', en: 'The perimeter stays 40 m, but calculate the new area 12 × 8 and compare it with 10 × 10.' } },
              { text: { vi: 'Giảm đi 2 m²', en: 'Decreases by 2 m²' }, feedback: { vi: 'Con áp dụng (10 + 2)(10 − 2) = 10² − 2² hoặc tính 12 × 8 rồi so với 100 m² để tìm phần giảm.', en: 'Use (10 + 2)(10 − 2) = 10² − 2², or work out 12 × 8 and compare it with 100 m² to find the decrease.' } }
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
          { id: 'mental', front: { vi: 'Tính nhẩm 101² và 39 · 41 như thế nào?', en: 'How do you work out 101² and 39 · 41 in your head?' },
            back: { vi: '101² = 10 000 + 200 + 1 = 10 201. 39 · 41 = 40² − 1² = 1 599.', en: '101² = 10 000 + 200 + 1 = 10 201. 39 · 41 = 40² − 1² = 1 599.' } },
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
