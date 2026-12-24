/* [Opus] m6-powers - Luỹ thừa với số mũ tự nhiên; thứ tự thực hiện các phép tính (Toán 6 Bài 6–7). Original text and figures;
 * the textbook (SGK Kết nối tri thức) is used only for scope, order, terms and notation (cơ số, số mũ, aⁿ đọc là "a mũ n", · and :).
 * Pictures that tests can count:
 *   unit squares <rect class="cell old|new"> (model.powerGridSvg, also used by the widget), extra squares <rect class="cell plain">;
 *   paper layers <rect class="layer">; unit cubes <g class="cube"> (each one drawn whole, nothing hidden);
 *   coins <circle class="coin paid|left">; expression-tree nodes <g class="node" data-value>.
 * Every formula drawn is checked against model.pow / model.evaluate / model.line by the comments next to it. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m6-powers/power-machine'].model, mt = M.mathSvg;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', PURPLE = '#7c3aed';

  function grid(base, n, box, o) { return M.powerGridSvg(base, n, box, o).svg; }
  /* rows × cols plain squares from (x, y) */
  function plainGrid(x, y, rows, cols, cell, fill, edge) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++)
      s += '<rect class="cell plain" x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="2"/>';
    return s;
  }
  /* A stack of k paper layers seen from the side, centred on cx, bottom at yb */
  function layers(cx, yb, k, w) {
    var s = '';
    for (var i = 0; i < k; i++) s += '<rect class="layer" x="' + (cx - w / 2) + '" y="' + (yb - (i + 1) * 12) + '" width="' + w + '" height="9" rx="2" fill="#fef9c3" stroke="#a16207" stroke-width="2"/>';
    return s;
  }
  /* 2 × 2 × 2 unit cubes, isometric. The top layer is lifted by `lift` cube heights so that all 8 cubes are seen whole. */
  function cubes(ox, oy, s, lift, colors) {
    var c = s * Math.cos(Math.PI / 6), si = s / 2, out = '';
    function P(x, y, z) { return (ox + (x - y) * c).toFixed(1) + ',' + (oy + (x + y) * si - z * s).toFixed(1); }
    function poly(pts, fill) { return '<polygon points="' + pts.join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
    if (lift > 1) [[0, 2], [2, 2], [2, 0]].forEach(function (p) {   // dashed guides (drawn first, so the cubes cover them): the top layer sits on the bottom one
      var a = P(p[0], p[1], lift).split(','), b = P(p[0], p[1], 1).split(',');
      out += '<path d="M' + a[0] + ',' + a[1] + ' L' + b[0] + ',' + b[1] + '" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 5"/>';
    });
    [0, 1].forEach(function (k) {
      var z0 = k === 0 ? 0 : lift, z1 = z0 + 1, col = colors[k];
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (p) {
        var i = p[0], j = p[1];
        out += '<g class="cube" data-layer="' + k + '">' +
          poly([P(i, j, z1), P(i + 1, j, z1), P(i + 1, j + 1, z1), P(i, j + 1, z1)], col[0]) +
          poly([P(i + 1, j, z1), P(i + 1, j + 1, z1), P(i + 1, j + 1, z0), P(i + 1, j, z0)], col[1]) +
          poly([P(i, j + 1, z1), P(i + 1, j + 1, z1), P(i + 1, j + 1, z0), P(i, j + 1, z0)], col[2]) + '</g>';
      });
    });
    return out;
  }
  var CUBE_TOP = ['#bfdbfe', '#60a5fa', '#2563eb'], CUBE_BOTTOM = ['#fed7aa', '#fb923c', '#c2410c'];
  function node(cx, cy, w, label, value, stroke) {
    return '<g class="node" data-value="' + value + '"><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="12" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
      mt(cx, cy + 10, label, 26) + '</g>';
  }
  function badge(cx, cy, n, color) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="' + color + '"/><text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-size="23" font-weight="800" fill="#fff">' + n + '</text>';
  }
  function line(x1, y1, x2, y2, color, w) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }

  /* ---------- hook: folding paper. 1 fold: 2 layers, 2 folds: 4 layers, 3 folds: ? ---------- */
  var picHook = card(
    T(70, 30, 'gấp 1 lần', 'fold once', { size: 23, weight: 800, fill: INK }) + layers(70, 132, 2, 96) + T(70, 170, '2 lớp', '2 layers', { size: 24, weight: 800, fill: BLUE }) +
    arrow(124, 112, 146, 112, MUTED, 4) +
    T(200, 30, 'gấp 2 lần', 'fold twice', { size: 23, weight: 800, fill: INK }) + layers(200, 132, 4, 80) + T(200, 170, '4 lớp', '4 layers', { size: 24, weight: 800, fill: BLUE }) +
    arrow(254, 112, 276, 112, MUTED, 4) +
    T(330, 30, 'gấp 3 lần', 'fold 3 times', { size: 23, weight: 800, fill: INK }) +
    '<rect x="290" y="62" width="80" height="72" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    '<text x="330" y="116" text-anchor="middle" font-size="52" font-weight="800" fill="#ca8a04">?</text>' +
    T(330, 170, '? lớp', '? layers', { size: 24, weight: 800, fill: '#ca8a04' }), 205);

  /* ---------- chain 1: repeated doubling ---------- */
  var picDoubling = card((function () {
    var xs = [55, 140, 235, 345], s = '';
    xs.forEach(function (cx, k) {
      var n = k + 1;   // 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 squares
      s += T(cx, 24, n + ' lần', n === 1 ? '1 fold' : n + ' folds', { size: 23, weight: 800, fill: MUTED });
      s += grid(2, n, { x: cx - 40, y: 56, w: 80, h: 80 }, { maxCell: 18 });
      s += mt(cx, 172, M.fmtNum(M.pow(2, n)), 30, 'middle', { fill: BLUE });
      s += mt(cx, 204, '2' + M.sup(n), 24, 'middle', { fill: MUTED });
    });
    [[80, 115], [163, 194], [275, 303]].forEach(function (p) {
      s += arrow(p[0], 100, p[1], 100, ORANGE, 3.5) + '<text x="' + (p[0] + p[1]) / 2 + '" y="84" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">×2</text>';
    });
    return s;
  })(), 218);

  var picRepeated = card(
    mt(200, 60, '2 · 2 · 2 · 2', 44, 'middle', { fill: BLUE }) +
    '<path d="M96,78 Q96,90 108,90 H188 Q200,90 200,102 Q200,90 212,90 H292 Q304,90 304,78" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 128, '4 thừa số 2', '4 factors of 2', { size: 22, weight: 800, fill: BLUE }) +
    mt(200, 204, [['= ', INK], ['2⁴', ORANGE], [' = ' + M.pow(2, 4), INK]], 44), 226);   // 2⁴ = 16

  var picBaseExp = card(
    mt(60, 150, [['a', BLUE], ['ⁿ', ORANGE]], 110, 'start') +
    T(282, 66, 'số mũ', 'exponent', { size: 24, weight: 800, fill: ORANGE }) + arrow(236, 66, 180, 80, ORANGE, 3.5) +
    T(282, 150, 'cơ số', 'base', { size: 24, weight: 800, fill: BLUE }) + arrow(236, 144, 162, 132, BLUE, 3.5) +
    mt(200, 222, [['a', BLUE], ['ⁿ', ORANGE], [' = a · a · … · a', INK]], 30) +
    T(200, 256, 'n thừa số a', 'n factors of a', { size: 23, weight: 800, fill: MUTED }), 292);

  var picNotSix = card(
    grid(2, 3, { x: 20, y: 22, w: 160, h: 90 }, { maxCell: 34, plain: true }) +
    '<text x="200" y="84" text-anchor="middle" font-size="44" font-weight="800" fill="' + RED + '">≠</text>' +
    plainGrid(249, 33, 2, 3, 34, '#fecaca', RED) +
    mt(100, 160, '2³ = ' + M.pow(2, 3), 34, 'middle', { fill: GREEN }) +          // 8
    mt(300, 160, '2 · 3 = ' + (2 * 3), 34, 'middle', { fill: RED }) +
    mt(100, 198, '2 · 2 · 2', 24, 'middle', { fill: MUTED }) +
    T(300, 196, 'không phải 2³', 'this is not 2³', { size: 23, weight: 800, fill: RED }), 232);

  /* ---------- chain 2: squares, cubes, powers of 10 ---------- */
  var picSquare4 = card(
    grid(4, 2, { x: 50, y: 40, w: 120, h: 120 }, { maxCell: 30, plain: true }) +
    mt(110, 30, '4', 24, 'middle', { fill: BLUE }) + mt(36, 108, '4', 24, 'middle', { fill: BLUE }) +
    mt(286, 76, '4² = 4 · 4', 34) + mt(286, 122, '= ' + M.pow(4, 2), 34, 'middle', { fill: GREEN }) +   // 16
    T(286, 172, '4 bình phương', '4 squared', { size: 24, weight: 800, fill: BLUE }), 214);

  var picCube2 = card(
    cubes(100, 134, 28, 3.2, [CUBE_BOTTOM, CUBE_TOP]) +
    T(282, 46, 'tầng trên: 4 khối', 'top layer: 4 cubes', { size: 23, weight: 800, fill: BLUE }) +
    T(282, 104, 'tầng dưới: 4 khối', 'bottom layer: 4 cubes', { size: 23, weight: 800, fill: ORANGE }) +
    mt(282, 172, '2³ = ' + M.pow(2, 3), 34, 'middle', { fill: GREEN }) +   // 8
    T(282, 210, '2 lập phương', '2 cubed', { size: 23, weight: 800, fill: INK }), 244);

  var picPow10 = card((function () {
    var s = '';
    [[2, '1', '00'], [3, '1 ', '000'], [5, '1', '00 000']].forEach(function (r, i) {
      var y = 60 + i * 64;   // 10² = 100, 10³ = 1 000, 10⁵ = 100 000
      if (M.fmtNum(M.pow(10, r[0])) !== r[1] + r[2]) throw new Error('m6-powers: picPow10 row ' + r[0]);
      s += mt(136, y, [['10', INK], [M.sup(r[0]), RED]], 34, 'end') + mt(160, y, '=', 34) + mt(184, y, [[r[1], INK], [r[2], RED]], 34, 'start');
    });
    return s;
  })(), 220);

  /* ---------- chain 3: multiplying and dividing powers with the same base ---------- */
  var picMul = card(
    mt(182, 52, '2³', 42, 'end', { fill: BLUE }) + mt(200, 52, '·', 42) + mt(218, 52, '2²', 42, 'start', { fill: ORANGE }) +
    mt(188, 118, '(2 · 2 · 2)', 30, 'end', { fill: BLUE }) + mt(206, 118, '·', 30) + mt(224, 118, '(2 · 2)', 30, 'start', { fill: ORANGE }) +
    T(118, 150, '3 thừa số', '3 factors', { size: 23, weight: 800, fill: BLUE }) +
    T(270, 150, '2 thừa số', '2 factors', { size: 23, weight: 800, fill: ORANGE }) +
    mt(200, 226, [['= 2', INK], ['³⁺²', PURPLE], [' = 2', INK], [M.sup(M.mulSame(3, 2)), GREEN]], 40), 244);   // 2⁵

  var picDiv = card((function () {
    var s = '', i;
    for (i = 0; i < 5; i++) {
      var x = 60 + 44 * i, cut = i < 3;
      s += mt(x, 62, '2', 32, 'middle', { fill: cut ? MUTED : GREEN });
      if (i < 4) s += mt(x + 22, 62, '·', 32, 'middle', { fill: MUTED });
      if (cut) s += line(x - 12, 66, x + 12, 36, RED, 3);
    }
    s += line(40, 80, 256, 80, INK, 3);
    for (i = 0; i < 3; i++) {
      s += mt(60 + 44 * i, 118, '2', 32, 'middle', { fill: MUTED });
      if (i < 2) s += mt(82 + 44 * i, 118, '·', 32, 'middle', { fill: MUTED });
      s += line(48 + 44 * i, 122, 72 + 44 * i, 92, RED, 3);
    }
    s += mt(272, 92, [['= ', INK], ['2²', GREEN]], 40, 'start');
    s += mt(200, 188, [['2⁵ : 2³ = 2', INK], ['⁵⁻³', PURPLE], [' = 2' + M.sup(M.divSame(5, 3)), INK]], 32);   // 2²
    return s;
  })(), 214);

  var picZero = card(
    mt(200, 46, '2³ : 2³', 38) +
    arrow(168, 60, 120, 88, MUTED, 3.5) + arrow(232, 60, 280, 88, MUTED, 3.5) +
    mt(105, 126, '8 : 8 = 1', 30) + mt(295, 126, '2³⁻³ = 2⁰', 30) +
    T(105, 158, 'tính giá trị', 'work it out', { size: 23, weight: 800, fill: MUTED }) +
    T(295, 158, 'theo quy tắc', 'by the rule', { size: 23, weight: 800, fill: MUTED }) +
    mt(200, 226, '2⁰ = ' + M.pow(2, 0), 38, 'middle', { fill: GREEN }), 244);

  var picRules = card(
    mt(200, 54, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 40, 'middle', { fill: BLUE }) +
    T(200, 90, 'giữ cơ số, cộng số mũ', 'keep the base, add the exponents', { size: 23, weight: 800, fill: BLUE }) +
    mt(200, 172, 'aᵐ : aⁿ = aᵐ⁻ⁿ', 40, 'middle', { fill: ORANGE }) +
    T(200, 208, 'giữ cơ số, trừ số mũ', 'keep the base, subtract them', { size: 23, weight: 800, fill: ORANGE }) +
    T(200, 264, '(a ≠ 0, m ≥ n)', null, { size: 23, weight: 800, fill: ORANGE }), 282);

  /* ---------- chain 4: order of operations ---------- */
  /* 20 coins of 1 thousand dong: 3 groups of 4 pay for 3 pens, 8 are left. 20 − 3 · 4 = 8, not (20 − 3) · 4 = 68 */
  function coins(x, y, cols, rows, gap, cls) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++)
      s += '<circle class="coin ' + cls + '" cx="' + (x + c * gap) + '" cy="' + (y + r * gap) + '" r="9.5" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>';
    return s;
  }
  var picPens = card((function () {
    var s = '';
    [20, 102, 184].forEach(function (x) {
      s += '<rect class="pen-price" x="' + x + '" y="14" width="72" height="72" rx="12" fill="#fee2e2" stroke="#b91c1c" stroke-width="3"/>' + coins(x + 22, 36, 2, 2, 28, 'paid');
    });
    s += '<rect class="money-left" x="272" y="14" width="116" height="72" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + coins(291, 37, 4, 2, 26, 'left');
    s += T(138, 118, '3 bút, mỗi bút 4', '3 pens at 4 each', { size: 23, weight: 800, fill: '#b91c1c' }) + T(330, 118, 'còn lại', 'left', { size: 23, weight: 800, fill: GREEN });
    s += mt(200, 186, '20 − 3 · 4 = 20 − 12 = ' + M.evaluate('20 − 3 · 4'), 26);   // 8
    s += T(200, 226, 'không phải (20 − 3) · 4 = ' + M.evaluate('(20 − 3) · 4'), 'not (20 − 3) · 4 = ' + M.evaluate('(20 − 3) · 4'), { size: 23, weight: 800, fill: '#b91c1c' });   // 68
    return s;
  })(), 264);

  var picLadder = card((function () {
    var rows = [['( ) [ ] { }', 'trong ngoặc', 'brackets'], ['aⁿ', 'luỹ thừa', 'powers'], ['·   :', 'nhân và chia', 'multiply, divide'], ['+   −', 'cộng và trừ', 'add, subtract']];
    var cols = ['#7c3aed', ORANGE, BLUE, GREEN], s = '';
    rows.forEach(function (r, i) {
      var y = 10 + i * 64;
      s += '<rect x="20" y="' + y + '" width="360" height="58" rx="12" fill="#fff" stroke="' + cols[i] + '" stroke-width="3"/>';
      s += badge(46, y + 29, i + 1, cols[i]);
      s += mt(140, y + 38, r[0], i ? 28 : 25, 'middle', { fill: cols[i] });
      s += T(292, y + 25, r[1], r[2], { size: 23, weight: 800, fill: INK });
    });
    return s;
  })(), 270);

  var picTree = card(
    line(200, 70, 110, 183) + line(200, 70, 290, 106) + line(290, 150, 290, 183) +
    node(200, 48, 150, '3 · 4 = 12', M.evaluate('3 · 2²'), BLUE) + badge(105, 48, 2, BLUE) +
    node(290, 128, 110, '2² = ' + M.pow(2, 2), 4, ORANGE) + badge(215, 128, 1, ORANGE) +
    node(110, 205, 60, '3', 3, MUTED) + node(290, 205, 60, '2²', '2^2', MUTED), 240);

  var picTwoWays = card(
    mt(105, 48, '3 · 2²', 32, 'middle', { fill: GREEN }) + mt(105, 104, '= 3 · 4', 32, 'middle', { fill: GREEN }) + mt(105, 160, '= ' + M.evaluate('3 · 2²'), 32, 'middle', { fill: GREEN }) +
    line(200, 24, 200, 176, '#cbd5e1', 2) +
    mt(295, 48, '(3 · 2)²', 32, 'middle', { fill: BLUE }) + mt(295, 104, '= 6²', 32, 'middle', { fill: BLUE }) + mt(295, 160, '= ' + M.evaluate('(3 · 2)²'), 32, 'middle', { fill: BLUE }) +
    T(103, 198, 'số mũ chỉ của 2', 'only 2 is squared', { size: 23, weight: 800, fill: GREEN }) +
    T(299, 198, 'mũ của cả tích', 'product is squared', { size: 23, weight: 800, fill: BLUE }), 230);

  var picLeftRight = card(
    mt(200, 56, [['100 : 5', ORANGE], [' · 2', INK]], 40) +
    arrow(104, 80, 296, 80, MUTED, 3) +
    mt(200, 132, [['= ', INK], ['20 · 2', ORANGE]], 40) +
    mt(200, 194, '= ' + M.evaluate('100 : 5 · 2'), 40, 'middle', { fill: GREEN }), 214);   // 40

  var picBrackets = card(
    mt(200, 44, [['[18 − ', INK], ['(2 + 1)', ORANGE], ['²] : 3', INK]], 30) +
    mt(200, 98, [['= [18 − ', INK], ['3²', ORANGE], ['] : 3', INK]], 30) +
    mt(200, 152, [['= ', INK], ['[18 − 9]', ORANGE], [' : 3', INK]], 30) +
    mt(200, 206, [['= ', INK], ['9 : 3', ORANGE]], 30) +
    mt(200, 260, '= ' + M.evaluate('[18 − (2 + 1)²] : 3'), 30, 'middle', { fill: GREEN }), 282);   // 3

  /* ---------- apply a-million: place-value table for 1 000 000 without printing the answer ---------- */
  var picMillion = card((function () {
    var digits = ['1', '0', '0', '0', '0', '0', '0'], s = '';
    s += T(200, 26, 'Bảng hàng của một triệu', 'Place-value row for one million', { size: 22, weight: 800, fill: INK });
    digits.forEach(function (d, i) {
      var x = 22 + i * 52, isZero = i > 0;
      s += '<rect class="pv-slot" data-digit="' + d + '" x="' + x + '" y="62" width="44" height="54" rx="8" fill="' + (isZero ? '#fef3c7' : '#dbeafe') +
        '" stroke="' + (isZero ? '#d97706' : BLUE) + '" stroke-width="2.5"/>';
      s += '<text x="' + (x + 22) + '" y="99" text-anchor="middle" font-size="30" font-weight="800" fill="' + (isZero ? '#b45309' : '#1d4ed8') + '">' + d + '</text>';
    });
    s += '<path d="M76,124 Q76,136 88,136 H214 Q226,136 226,148 Q226,136 238,136 H364 Q376,136 376,124" fill="none" stroke="#d97706" stroke-width="3"/>';
    s += T(226, 174, 'Đếm chữ số 0: 10 mũ mấy?', 'Count zeros: 10 to what power?', { size: 22, weight: 800, fill: '#b45309' });
    return s;
  })(), 218);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var H = 772, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="100" y="10" width="200" height="58" rx="29" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + T(200, 36, 'Luỹ thừa', 'Powers', { size: 24, weight: 800, fill: PURPLE });
    function panel(y, hgt, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="' + hgt + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    var y = 80;
    s += panel(y, 130, ['Nhân lặp lại cùng một số', 'Repeated multiplication'],
      mt(200, y + 104, [['2', BLUE], ['⁴', ORANGE], [' = 2 · 2 · 2 · 2 = ' + M.pow(2, 4), INK]], 30), BLUE);
    y = 222;
    s += panel(y, 190, ['Bình phương, lập phương', 'Squares and cubes'],
      grid(4, 2, { x: 56, y: y + 70, w: 72, h: 72 }, { maxCell: 18, plain: true }) + mt(92, y + 178, '4² = ' + M.pow(4, 2), 26) +
      cubes(296, y + 125, 15, 3.2, [CUBE_BOTTOM, CUBE_TOP]) + mt(296, y + 178, '2³ = ' + M.pow(2, 3), 26), ORANGE);
    y = 424;
    s += panel(y, 180, ['Cùng cơ số', 'Same base'],
      mt(200, y + 94, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 30, 'middle', { fill: BLUE }) + mt(200, y + 134, 'aᵐ : aⁿ = aᵐ⁻ⁿ', 30, 'middle', { fill: ORANGE }) +
      mt(200, y + 168, 'a⁰ = 1', 26, 'middle', { fill: GREEN }), PURPLE);
    y = 616;
    s += panel(y, 146, ['Thứ tự thực hiện', 'Order of operations'],
      mt(200, y + 96, '( ) → aⁿ → · : → + −', 28) + mt(200, y + 132, '20 − 3 · 4 = ' + M.evaluate('20 − 3 · 4'), 24, 'middle', { fill: GREEN }), GREEN);
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (Tự soạn theo SGK KNTT Toán 6, Bài 6 Luỹ thừa với số mũ tự nhiên; words and pictures our own) ---------- */
  /* why, after c-same-base: five cards 2⁴ = 16, 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = 1 (x = 12, 90, 168, 246, 324; 64 wide, 14 apart),
   * every value from M.pow; an orange arc labelled ": 2" joins each card to the next (lowering the exponent by 1 halves the value). */
  var picStepDown = card((function () {
    var s = '', X0 = 12, W = 64, GAP = 14;
    [4, 3, 2, 1, 0].forEach(function (n, i) {
      var x = X0 + i * (W + GAP), last = n === 0;
      s += '<rect class="step" data-exp="' + n + '" data-value="' + M.pow(2, n) + '" x="' + x + '" y="82" width="' + W + '" height="94" rx="10" fill="' + (last ? '#dcfce7' : '#ffffff') +
        '" stroke="' + (last ? GREEN : MUTED) + '" stroke-width="' + (last ? 3 : 2) + '"/>' +
        mt(x + W / 2, 124, '2' + M.sup(n), 30, 'middle', { fill: last ? GREEN : INK }) +
        mt(x + W / 2, 160, String(M.pow(2, n)), 26, 'middle', { fill: last ? GREEN : BLUE });
      if (i < 4) {
        var a = x + W / 2, b = a + W + GAP, c = (a + b) / 2;
        s += '<path d="M' + a + ',78 Q' + c + ',30 ' + b + ',78" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
          '<path d="M' + (b - 9) + ',68 L' + b + ',78 L' + (b + 3) + ',65" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
          mt(c, 42, ': 2', 23, 'middle', { fill: ORANGE });
      }
    });
    return s;
  })(), 200);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-powers',
    version: 4,
    minutes: 35,
    summary: q('Gấp đôi tờ giấy 3 lần được mấy lớp? Con sẽ viết gọn phép nhân lặp lại bằng luỹ thừa và biết phép tính nào phải làm trước.', 'Fold a sheet in half 3 times: how many layers? Learn to write repeated multiplication as a power, and which operation comes first.'),

    terms: [
      { vi: 'luỹ thừa', en: 'power', note: q('aⁿ là tích của n thừa số bằng nhau, mỗi thừa số bằng a', 'aⁿ is the product of n equal factors, each equal to a') },
      { vi: 'cơ số', en: 'base', note: q('số được nhân lặp lại: 2 trong 2⁵', 'the number that is multiplied again and again: 2 in 2⁵') },
      { vi: 'số mũ', en: 'exponent', note: q('số thừa số: 5 trong 2⁵; aⁿ đọc là “a mũ n”', 'how many factors: 5 in 2⁵; aⁿ is read “a to the power n”') },
      { vi: 'bình phương', en: 'square', note: q('a² đọc là “a bình phương”', 'a² is read “a squared”') },
      { vi: 'lập phương', en: 'cube', note: q('a³ đọc là “a lập phương”', 'a³ is read “a cubed”') },
      { vi: 'phép nâng lên luỹ thừa', en: 'raising to a power', note: q('phép nhân nhiều thừa số bằng nhau', 'multiplying several equal factors') },
      { vi: 'số chính phương', en: 'square number', note: q('bình phương của một số tự nhiên: 0, 1, 4, 9, 16…', 'the square of a natural number: 0, 1, 4, 9, 16...') },
      { vi: 'biểu thức', en: 'expression', note: q('các số nối với nhau bằng dấu phép tính và dấu ngoặc', 'numbers joined by operation signs and brackets') },
      { vi: 'giá trị của biểu thức', en: 'value of an expression', note: q('số nhận được sau khi tính hết các phép tính', 'the number you get after doing all the operations') },
      { vi: 'thứ tự thực hiện các phép tính', en: 'order of operations', note: q('ngoặc, luỹ thừa, nhân và chia, rồi cộng và trừ; dấu · là nhân, dấu : là chia', 'brackets, powers, multiply and divide, then add and subtract; · means times, : means divided by') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiểu Liền', verified: '2026-12-16',
        title: { vi: 'Lũy thừa, thứ tự phép tính và ứng dụng thực tế', en: 'Powers, order of operations, and real-life uses' },
        url: 'https://www.youtube.com/watch?v=k4X3DkJvp-c' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm lũy thừa, bình phương, lập phương và a⁰', en: 'Exponents, squares, cubes, and zero power rule' },
        url: 'https://www.youtube.com/watch?v=cIgA5p4F7qQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quy tắc nhân và chia hai lũy thừa cùng cơ số', en: 'Multiplying and dividing powers with the same base' },
        url: 'https://www.youtube.com/watch?v=1i7WMzegGD4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Luỹ thừa cho học sinh (tiếng Anh)', 'Exponents for kids (English)'),
        url: search('exponents for kids base and exponent') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thứ tự phép tính (tiếng Anh)', 'Order of operations for kids (English)'),
        url: search('order of operations for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Con gấp đôi một tờ giấy thì được 2 lớp giấy chồng lên nhau. Gấp đôi thêm lần nữa thì được 4 lớp.', 'Fold a sheet of paper in half and you get 2 layers. Fold it in half again and you get 4 layers.'),
        figure: { svg: picHook, alt: q('Gấp 1 lần: 2 lớp giấy. Gấp 2 lần: 4 lớp giấy. Gấp 3 lần: dấu hỏi.', 'Fold once: 2 layers. Fold twice: 4 layers. Fold 3 times: a question mark.') },
        prompt: q('Gấp đôi 3 lần thì tờ giấy có mấy lớp?', 'After 3 folds, how many layers are there?'),
        options: [
          { text: q('6 lớp', '6 layers') },
          { text: q('8 lớp', '8 layers') },
          { text: q('9 lớp', '9 layers') }
        ],
        answer: 1,
        reveal: q('8 lớp. Mỗi lần gấp, số lớp nhân đôi: 2, 4, rồi 8.\nNhiều bạn đoán 6 vì nghĩ mỗi lần chỉ thêm 2 lớp. Thật ra đó là 2 · 2 · 2, viết gọn là 2³.', '8 layers. Each fold doubles the layers: 2, 4, then 8.\nMany children guess 6, thinking each fold adds 2 layers. In fact it is 2 · 2 · 2, written 2³.')
      },

      explore: {
        intro: q('**Máy nhân đôi** vẽ các ô vuông. Mỗi lần con bấm “+ 1 số mũ”, máy nhân thêm một thừa số và số ô tăng gấp bội. Máy **Thứ tự phép tính** cho con chọn phép tính làm trước.', 'The **doubling machine** draws squares. Each time you press “+ 1 exponent”, it multiplies by one more factor and the squares multiply. The **order of operations** machine lets you choose which operation to do first.'),
        widget: 'm6-powers/power-machine',
        tasks: [
          { id: 'two-cubed', auto: true, text: q('Ở cơ số 2, đưa lên 2² rồi đoán số ô của 2³ trước khi bấm “+ 1 số mũ” kiểm chứng.', 'With base 2, reach 2², predict the squares for 2³, then press “+ 1 exponent” to check.') },
          { id: 'double-32', auto: true, text: q('Từ 2³, đoán số ô của 2⁴ rồi bấm “+ 1 số mũ”. Số ô thay đổi thế nào?', 'From 2³, predict the squares for 2⁴, then press “+ 1 exponent”. How do the squares change?') },
          { id: 'order-wrong', auto: true, text: q('Chuyển sang “Thứ tự phép tính”, chọn 20 − 3 · 4 và thử bấm dấu − trước. Máy nói gì?', 'Switch to “Order of operations”, choose 20 − 3 · 4 and try pressing − first. What does the machine say?') },
          { id: 'order-13', auto: true, text: q('Tính trọn 20 − 3 · 4, không bấm sai, không dùng Gợi ý.', 'Work out 20 − 3 · 4 with no wrong press and no hint.') },
          { id: 'order-18', auto: true, text: q('Chọn 3 · 2² và tính trọn, không bấm sai, không dùng Gợi ý.', 'Choose 3 · 2² and work it out with no wrong press and no hint.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Nhân lặp lại cùng một số xảy ra rất nhiều: gấp giấy, vi khuẩn chia đôi, ô vuông, khối lập phương. Toán học có cách viết gọn cho nó.', 'Multiplying the same number again and again happens a lot: folding paper, bacteria splitting, squares, cubes. Maths has a short way to write it.') },
          { type: 'chain', title: q('Nhân lặp lại thành luỹ thừa', 'Repeated multiplication becomes a power'), items: [
            { svg: picDoubling, alt: q('Gấp 1, 2, 3, 4 lần được 2, 4, 8, 16 ô vuông. Mỗi lần gấp, số ô nhân đôi.', '1, 2, 3, 4 folds give 2, 4, 8, 16 squares. Each fold doubles the squares.'),
              text: q('Mỗi lần gấp, số lớp giấy nhân đôi: 2, 4, 8, 16.', 'Each fold doubles the layers: 2, 4, 8, 16.') },
            { svg: picRepeated, alt: q('2 · 2 · 2 · 2, dưới có ngoặc ghi 4 thừa số 2. Bằng 2⁴ = 16.', '2 · 2 · 2 · 2 with a brace: 4 factors of 2. It equals 2⁴ = 16.'),
              text: q('Gấp 4 lần là nhân 4 thừa số 2. Viết gọn là 2⁴, đọc là “2 mũ 4”.', '4 folds means multiplying 4 factors of 2. We write 2⁴ and say “2 to the power 4”.') },
            { svg: picBaseExp, alt: q('Chữ aⁿ to. Mũi tên chỉ a là cơ số, chỉ n là số mũ. Dưới ghi aⁿ = a · a · … · a, n thừa số a.', 'A big aⁿ. Arrows: a is the base, n is the exponent. Below: aⁿ = a · a · ... · a, n factors of a.'),
              text: q('aⁿ là tích của n thừa số a. Ta gọi a là cơ số, n là số mũ.', 'aⁿ is the product of n factors of a. a is the base, n is the exponent.') },
            { svg: picNotSix, alt: q('Bên trái 8 ô vuông: 2³ = 8. Bên phải 6 ô đỏ: 2 · 3 = 6, không phải 2³.', 'Left: 8 squares, 2³ = 8. Right: 6 red squares, 2 · 3 = 6, which is not 2³.'),
              text: q('2³ = 2 · 2 · 2 = 8, khác hẳn 2 · 3 = 6.', '2³ = 2 · 2 · 2 = 8, very different from 2 · 3 = 6.') }
          ] },
          { type: 'check', question: { id: 'c-two-five', type: 'mcq',
            prompt: q('2⁵ bằng bao nhiêu?', 'What is 2⁵?'),
            options: [
              { text: q('32', '32'), correct: true, feedback: q('Đúng rồi. 2⁵ = 2 · 2 · 2 · 2 · 2: nhân đôi 5 lần từ 1 được 2, 4, 8, 16, 32.', 'Yes! 2⁵ = 2 · 2 · 2 · 2 · 2: doubling 5 times gives 2, 4, 8, 16, 32.') },
              { text: q('10', '10'), feedback: q('10 là 2 · 5. Số mũ 5 không nhân với cơ số, nó cho biết có 5 thừa số 2.', '10 is 2 · 5. The exponent is not multiplied by the base: it says there are 5 factors of 2.') },
              { text: q('25', '25'), feedback: q('25 là 5², tức 5 · 5. Con đã đổi chỗ cơ số và số mũ.', '25 is 5², that is 5 · 5. You swapped the base and the exponent.') }
            ],
            explain: q('Số mũ cho biết có mấy thừa số bằng cơ số.', 'The exponent tells how many factors equal to the base.') } },
          { type: 'callout', kind: 'myth', text: q('**“2³ = 6.”** Sai rồi. Bạn đã nhân cơ số với số mũ. Số mũ chỉ cho biết có mấy thừa số: 2³ = 2 · 2 · 2 = 8.', '**“2³ = 6.”** Wrong. That multiplies the base by the exponent. The exponent only says how many factors: 2³ = 2 · 2 · 2 = 8.') },
          { type: 'chain', title: q('Bình phương, lập phương, luỹ thừa của 10', 'Squares, cubes and powers of 10'), items: [
            { svg: picSquare4, alt: q('Hình vuông cạnh 4 gồm 4 hàng, mỗi hàng 4 ô: 16 ô. 4² = 4 · 4 = 16.', 'A square of side 4: 4 rows of 4, 16 squares. 4² = 4 · 4 = 16.'),
              text: q('4² là số ô của hình vuông cạnh 4, nên đọc là “4 bình phương”.', '4² is the number of squares in a square of side 4, so we say “4 squared”.') },
            { svg: picCube2, alt: q('Khối lập phương cạnh 2 tách thành hai tầng, mỗi tầng 4 khối nhỏ: 8 khối. 2³ = 8.', 'A cube of side 2 split into two layers of 4 small cubes: 8 cubes. 2³ = 8.'),
              text: q('2³ là số khối nhỏ của khối lập phương cạnh 2, đọc là “2 lập phương”. Riêng a¹ = a.', '2³ is the number of small cubes in a cube of side 2: “2 cubed”. Also a¹ = a.') },
            { svg: picPow10, alt: q('10² = 100, 10³ = 1 000, 10⁵ = 100 000. Số mũ và các chữ số 0 tô đỏ.', '10² = 100, 10³ = 1 000, 10⁵ = 100 000. The exponents and the zeros are red.'),
              text: q('Với luỹ thừa của 10, số mũ bằng số chữ số 0 đứng sau chữ số 1.', 'For powers of 10, the exponent equals the number of zeros after the 1.') }
          ] },
          { type: 'chain', title: q('Nhân, chia hai luỹ thừa cùng cơ số', 'Multiplying and dividing powers with the same base'), items: [
            { svg: picMul, alt: q('2³ · 2² viết thành (2 · 2 · 2) · (2 · 2): 3 thừa số và 2 thừa số, tất cả 5 thừa số. Bằng 2⁵.', '2³ · 2² written as (2 · 2 · 2) · (2 · 2): 3 factors and 2 factors, 5 in all. It is 2⁵.'),
              text: q('2³ · 2² có 3 + 2 = 5 thừa số 2, nên bằng 2⁵.', '2³ · 2² has 3 + 2 = 5 factors of 2, so it equals 2⁵.') },
            { svg: picDiv, alt: q('Phân số có 5 thừa số 2 ở trên, 3 thừa số 2 ở dưới. Gạch 3 cặp, còn 2 · 2 = 2². 2⁵ : 2³ = 2⁵⁻³ = 2².', 'A fraction with 5 factors of 2 on top and 3 below. Cross out 3 pairs: 2 · 2 = 2² is left. 2⁵ : 2³ = 2² .'),
              text: q('Chia thì bỏ đi 3 thừa số chung, còn 5 − 3 = 2 thừa số: 2⁵ : 2³ = 2².', 'Dividing removes 3 shared factors, leaving 5 − 3 = 2: 2⁵ : 2³ = 2².') },
            { svg: picZero, alt: q('2³ : 2³ tính ra 8 : 8 = 1. Theo quy tắc lại là 2³⁻³ = 2⁰. Vậy 2⁰ = 1.', '2³ : 2³ works out to 8 : 8 = 1. By the rule it is 2³⁻³ = 2⁰. So 2⁰ = 1.'),
              text: q('2³ : 2³ = 1, mà theo quy tắc lại bằng 2⁰. Vì thế người ta quy ước a⁰ = 1 (a ≠ 0).', '2³ : 2³ = 1, but the rule gives 2⁰. So we agree that a⁰ = 1 (a ≠ 0).') },
            { svg: picRules, alt: q('aᵐ · aⁿ = aᵐ⁺ⁿ: giữ cơ số, cộng số mũ. aᵐ : aⁿ = aᵐ⁻ⁿ: giữ cơ số, trừ số mũ, với a ≠ 0, m ≥ n.', 'aᵐ · aⁿ = aᵐ⁺ⁿ: keep the base, add the exponents. aᵐ : aⁿ = aᵐ⁻ⁿ: keep the base, subtract, with a ≠ 0, m ≥ n.'),
              text: q('Cùng cơ số thì giữ nguyên cơ số: nhân thì cộng số mũ, chia thì trừ số mũ.', 'Same base: keep the base; multiplying adds the exponents, dividing subtracts them.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“5³ · 5² = 5⁶”** hay **“= 25⁵”**. Cả hai đều sai. Đếm lại thì chỉ có 5 thừa số 5. Cơ số giữ nguyên, số mũ cộng lại: 5⁵.', '**“5³ · 5² = 5⁶”** or **“= 25⁵”**. Both are wrong. Count again: there are only 5 factors of 5. The base stays, the exponents add: 5⁵.') },
          { type: 'check', question: { id: 'c-same-base', type: 'mcq',
            prompt: q('3⁴ · 3² viết thành một luỹ thừa là gì?', 'Write 3⁴ · 3² as one power.'),
            options: [
              { text: q('3⁶', '3⁶'), correct: true, feedback: q('Chính xác. Có 4 + 2 = 6 thừa số 3, cơ số vẫn là 3.', 'Exactly. There are 4 + 2 = 6 factors of 3, and the base is still 3.') },
              { text: q('3⁸', '3⁸'), feedback: q('Con đã nhân hai số mũ. Viết cả hai thành tích các thừa số 3 rồi đếm lại.', 'You multiplied the exponents. Write both as factors of 3 and count again.') },
              { text: q('9⁶', '9⁶'), feedback: q('3⁴ · 3² toàn là thừa số 3. Có thừa số 9 nào không?', '3⁴ · 3² is made only of 3s. Is there any factor of 9?') }
            ],
            explain: q('aᵐ · aⁿ = aᵐ⁺ⁿ.', 'aᵐ · aⁿ = aᵐ⁺ⁿ.') } },
          /* Added 12/12/2026 (Tự soạn theo SGK KNTT Toán 6, Bài 6 Luỹ thừa với số mũ tự nhiên; words and pictures our own) */
          { type: 'figure', id: 'm6-pw-chain-stepdown', svg: picStepDown,
            alt: q('Năm thẻ xếp ngang từ 2⁴ = 16 giảm dần sang 2³ = 8, 2² = 4, 2¹ = 2 và 2⁰ = 1; giữa hai thẻ liên tiếp có mũi tên cong ghi : 2.', 'Five cards in a row from 2⁴ = 16 down to 2³ = 8, 2² = 4, 2¹ = 2, and 2⁰ = 1, with curved arrows labelled : 2 between them.'),
            caption: q('Giảm số mũ đi 1 là chia 2: 16 xuống 8, 4, 2 rồi 1, nên 2¹ = 2 và 2⁰ = 1.', 'Lowering the exponent by 1 divides by 2: 16 to 8, 4, 2, then 1, so 2¹ = 2 and 2⁰ = 1.') },
          { type: 'chain', title: q('Phép tính nào làm trước?', 'Which operation comes first?'), items: [
            { svg: picPens, alt: q('20 đồng xu 1 nghìn: 3 nhóm 4 xu trả tiền bút, còn lại 8 xu. 20 − 3 · 4 = 20 − 12 = 8, không phải 68.', '20 coins of 1 thousand: 3 groups of 4 pay for the pens, 8 are left. 20 − 3 · 4 = 20 − 12 = 8, not 68.'),
              text: q('Có 20 nghìn đồng, mua 3 bút, mỗi bút 4 nghìn: còn 20 − 3 · 4 = 8 nghìn, không phải 68.', 'You have 20 thousand dong and buy 3 pens at 4 thousand each: 20 − 3 · 4 = 8 thousand left, not 68.') },
            { svg: picLadder, alt: q('Bốn bậc: 1 trong ngoặc, 2 luỹ thừa, 3 nhân và chia, 4 cộng và trừ.', 'Four steps: 1 brackets, 2 powers, 3 multiply and divide, 4 add and subtract.'),
              text: q('Ai cũng phải tính cùng một cách: trong ngoặc trước, rồi luỹ thừa, rồi nhân chia, cuối cùng cộng trừ.', 'Everyone must work the same way: brackets, then powers, then multiply and divide, then add and subtract.') },
            { svg: picTree, alt: q('Cây tính 3 · 2². Bước 1: 2² = 4. Bước 2: 3 · 4 = 12.', 'A tree for 3 · 2². Step 1: 2² = 4. Step 2: 3 · 4 = 12.'),
              text: q('Trong 3 · 2², luỹ thừa làm trước: 2² = 4, rồi 3 · 4 = 12.', 'In 3 · 2², the power comes first: 2² = 4, then 3 · 4 = 12.') },
            { svg: picLeftRight, alt: q('100 : 5 · 2 = 20 · 2 = 40. Mũi tên từ trái sang phải.', '100 : 5 · 2 = 20 · 2 = 40. An arrow from left to right.'),
              text: q('Cùng mức thì làm từ trái sang phải: 100 : 5 · 2 = 20 · 2 = 40.', 'Same level: go from left to right. 100 : 5 · 2 = 20 · 2 = 40.') },
            { svg: picBrackets, alt: q('[18 − (2 + 1)²] : 3 = [18 − 3²] : 3 = [18 − 9] : 3 = 9 : 3 = 3.', '[18 − (2 + 1)²] : 3 = [18 − 3²] : 3 = [18 − 9] : 3 = 9 : 3 = 3.'),
              text: q('Nhiều loại ngoặc thì tính ngoặc tròn ( ), rồi ngoặc vuông [ ], rồi ngoặc nhọn { }.', 'With several brackets: round ( ) first, then square [ ], then curly { }.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“3 · 2² = 36.”** Bạn đã bình phương cả tích 3 · 2. Số mũ chỉ gắn với số 2 ngay dưới nó: 3 · 4 = 12. Muốn bình phương cả tích thì viết (3 · 2)².', '**“3 · 2² = 36.”** That squares the whole product 3 · 2. The exponent belongs only to the 2 under it: 3 · 4 = 12. To square the product, write (3 · 2)².') },
          { type: 'figure', svg: picTwoWays,
            alt: q('Bên trái: 3 · 2² = 3 · 4 = 12, số mũ chỉ của 2. Bên phải: (3 · 2)² = 6² = 36, có ngoặc nên bình phương cả tích.', 'Left: 3 · 2² = 3 · 4 = 12, only the 2 is squared. Right: (3 · 2)² = 6² = 36, the brackets square the product.') },
          { type: 'check', question: { id: 'c-order', type: 'mcq',
            prompt: q('Giá trị của biểu thức 5 + 2 · 4² là bao nhiêu?', 'What is the value of 5 + 2 · 4²?'),
            options: [
              { text: q('37', '37'), correct: true, feedback: q('Đúng thứ tự rồi. 4² = 16, rồi 2 · 16 = 32, cuối cùng 5 + 32 = 37.', 'Right order. 4² = 16, then 2 · 16 = 32, and last 5 + 32 = 37.') },
              { text: q('69', '69'), feedback: q('Con đã bình phương cả 2 · 4 = 8, ra 64. Số mũ chỉ gắn với số 4.', 'You squared 2 · 4 = 8 and got 64. The exponent belongs only to the 4.') },
              { text: q('112', '112'), feedback: q('Con cộng 5 + 2 trước rồi mới nhân. Cộng phải để cuối cùng.', 'You added 5 + 2 first, then multiplied. Adding comes last.') },
              { text: q('21', '21'), feedback: q('4² không phải 8. 4² = 4 · 4 = 16.', '4² is not 8. 4² = 4 · 4 = 16.') }
            ],
            explain: q('Luỹ thừa, rồi nhân, cuối cùng cộng.', 'Power, then multiply, then add.') } },
          { type: 'callout', kind: 'tip', text: q('Mỗi dòng con chỉ làm một bước, phần còn lại chép nguyên xuống dòng dưới. Viết như vậy sẽ khó nhầm thứ tự.', 'On each line do just one step and copy the rest down unchanged. Then it is hard to mix up the order.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Luỹ thừa gồm bốn ô. Nhân lặp lại: 2⁴ = 2 · 2 · 2 · 2 = 16. Bình phương, lập phương: hình vuông 4 × 4 ô là 4² = 16, khối 2 × 2 × 2 là 2³ = 8. Cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, a⁰ = 1. Thứ tự: ngoặc, luỹ thừa, nhân chia, cộng trừ; 20 − 3 · 4 = 8.', 'A map of powers in four panels. Repeated multiplication: 2⁴ = 2 · 2 · 2 · 2 = 16. Squares and cubes: a 4 × 4 square is 4² = 16, a 2 × 2 × 2 cube is 2³ = 8. Same base: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, a⁰ = 1. Order: brackets, powers, multiply and divide, add and subtract; 20 − 3 · 4 = 8.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picBaseExp, alt: q('aⁿ: a là cơ số, n là số mũ.', 'aⁿ: a is the base, n is the exponent.'), text: q('aⁿ là tích của n thừa số bằng nhau, mỗi thừa số là a.', 'aⁿ is the product of n equal factors, each equal to a.') },
          { svg: picCube2, alt: q('Khối lập phương cạnh 2 có 8 khối nhỏ: 2³ = 8.', 'A cube of side 2 has 8 small cubes: 2³ = 8.'), text: q('a² đọc là a bình phương, a³ đọc là a lập phương.', 'a² is “a squared”, a³ is “a cubed”.') },
          { svg: picRules, alt: q('aᵐ · aⁿ = aᵐ⁺ⁿ và aᵐ : aⁿ = aᵐ⁻ⁿ.', 'aᵐ · aⁿ = aᵐ⁺ⁿ and aᵐ : aⁿ = aᵐ⁻ⁿ.'), text: q('Cùng cơ số: nhân thì cộng số mũ, chia thì trừ số mũ.', 'Same base: multiply, add the exponents; divide, subtract them.') },
          { svg: picZero, alt: q('2³ : 2³ = 1 = 2⁰.', '2³ : 2³ = 1 = 2⁰.'), text: q('Quy ước a⁰ = 1 với a khác 0.', 'By agreement a⁰ = 1 when a is not 0.') },
          { svg: picLadder, alt: q('Ngoặc, luỹ thừa, nhân chia, cộng trừ.', 'Brackets, powers, multiply and divide, add and subtract.'), text: q('Ngoặc, rồi luỹ thừa, rồi nhân chia, cuối cùng cộng trừ.', 'Brackets, then powers, then multiply and divide, then add and subtract.') },
          { svg: picLeftRight, alt: q('100 : 5 · 2 = 20 · 2 = 40.', '100 : 5 · 2 = 20 · 2 = 40.'), text: q('Cùng mức thì làm từ trái sang phải.', 'Same level: from left to right.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Ở lớp 3 con đã học phép nhân là cộng nhiều số bằng nhau. Luỹ thừa đi thêm một bước: nhân nhiều thừa số bằng nhau.', 'In grade 3 you learned that multiplying is adding equal numbers. A power goes one step further: multiplying equal factors.') },
          { lesson: 'm4-expressions', note: q('Ở lớp 4 con đã tính biểu thức: trong ngoặc trước, nhân chia trước cộng trừ. Lớp 6 thêm luỹ thừa vào giữa, và thêm ngoặc vuông, ngoặc nhọn.', 'In grade 4 you worked out expressions: brackets first, multiply and divide before add and subtract. Grade 6 puts powers in between and adds square and curly brackets.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-error-base', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết 7⁵ : 7² = 1³ vì nghĩ 7 : 7 = 1 và 5 − 2 = 3. Minh sai ở đâu?', 'Minh writes 7⁵ : 7² = 1³ by doing 7 : 7 = 1 and 5 − 2 = 3. What is wrong?'),
            options: [
              { text: q('Phải giữ lại cơ số 7 để được 7³', 'The base 7 stays, giving 7³'), correct: true, feedback: q('Đúng. Rút gọn 2 thừa số 7 ở trên và dưới thì còn lại 3 thừa số 7, tức 7³.', 'Yes. Cancelling 2 factors of 7 leaves 3 factors of 7, which is 7³.') },
              { text: q('Phải cộng hai số mũ để được 1⁷', 'Add the exponents to get 1⁷'), feedback: q('Cộng số mũ là khi nhân. Con viết 5 thừa số 7 ở trên, 2 thừa số 7 ở dưới rồi rút gọn.', 'Adding exponents is for multiplying. Write 5 factors of 7 over 2 factors of 7 and cancel.') },
              { text: q('Minh viết đúng vì 7 : 7 bằng 1', 'Minh is right since 7 : 7 is 1'), feedback: q('7 : 7 = 1 chỉ rút gọn được một cặp. Con đếm xem ở trên còn mấy thừa số 7.', '7 : 7 = 1 cancels only one pair. Count how many factors of 7 are left on top.') }
            ],
            explain: q('Chia hai luỹ thừa cùng cơ số khác 0: cơ số giữ nguyên, trừ số mũ.', 'Dividing powers with the same nonzero base: keep the base, subtract the exponents.') },

          { id: 'p-error-order', type: 'mcq', kind: 'find-error',
            prompt: q('Lan tính 40 − 2 · 3² = 40 − 6² = 40 − 36 = 4. Lan sai ở chỗ nào?', 'Lan works out 40 − 2 · 3² = 40 − 6² = 40 − 36 = 4. Where does Lan go wrong?'),
            options: [
              { text: q('Nhân 2 · 3 trước khi tính 3²', 'Multiplying 2 · 3 before 3²'), correct: true, feedback: q('Đúng. Luỹ thừa làm trước: 40 − 2 · 9 = 40 − 18 = 22.', 'Right. The power comes first: 40 − 2 · 9 = 40 − 18 = 22.') },
              { text: q('Chưa tính 40 − 2 trước tiên', 'Not doing 40 − 2 first of all'), feedback: q('Phép trừ làm sau phép nhân, nên Lan để 40 lại là đúng.', 'Subtracting comes after multiplying, so Lan was right to leave the 40.') },
              { text: q('Tính 6² bằng 36 là chưa đúng', 'Working out 6² as 36 is wrong'), feedback: q('6 · 6 = 36, chỗ đó đúng. Con xem số 6 ấy từ đâu ra.', '6 · 6 = 36, so that part is right. Look at where the 6 came from.') }
            ],
            explain: q('Số mũ chỉ gắn với số 3 ngay dưới nó, nên phải tính 3² trước khi nhân với 2.', 'The exponent belongs only to the 3 right under it, so find 3² before multiplying by 2.') },

          { id: 'p-brackets', type: 'mcq', kind: 'what-if',
            prompt: q('Muốn 3 + 2 · 5 có giá trị 25, con đặt ngoặc thế nào?', 'To make 3 + 2 · 5 equal 25, where do you put brackets?'),
            options: [
              { text: q('(3 + 2) · 5', '(3 + 2) · 5'), correct: true, feedback: q('Đúng. Có ngoặc thì cộng trước: 5 · 5 = 25.', 'Right. With brackets the addition comes first: 5 · 5 = 25.') },
              { text: q('3 + (2 · 5)', '3 + (2 · 5)'), feedback: q('Ngoặc này bọc đúng phép nhân vốn đã làm trước, nên giá trị vẫn là 13.', 'These brackets go round the multiplication, which came first anyway, so the value is still 13.') },
              { text: q('(3 + 2 · 5)', '(3 + 2 · 5)'), feedback: q('Ngoặc ôm cả biểu thức thì không đổi gì: bên trong vẫn nhân trước, ra 13.', 'Brackets round everything change nothing: inside, we still multiply first and get 13.') }
            ],
            explain: q('Muốn làm phép cộng trước phép nhân thì phải đặt phép cộng trong ngoặc.', 'To add before multiplying, put the addition in brackets.') },

          { id: 'p-exp-up', type: 'mcq', kind: 'what-if',
            prompt: q('Một mã có 5 ô, mỗi ô ghi 0 hoặc 1, nên có 2⁵ = 32 mã khác nhau. Thêm 1 ô nữa thì có tất cả bao nhiêu mã?', 'A code has 5 cells, each 0 or 1, so there are 2⁵ = 32 different codes. With 1 more cell, how many codes are there?'),
            options: [
              { text: q('Gấp đôi, thành 64 mã', 'Twice as many: 64 codes'), correct: true, feedback: q('Đúng. Mỗi mã cũ nối thêm được 0 hoặc 1, nên số mã nhân với 2.', 'Right. Each old code can be followed by 0 or 1, so the number is multiplied by 2.') },
              { text: q('Thêm 1, thành 33 mã', 'Just 1 more: 33 codes'), feedback: q('Thêm 1 ô không phải thêm 1 mã. Con thử nối 0, rồi nối 1 vào cùng một mã cũ.', 'One more cell is not one more code. Try adding 0, then 1, to the same old code.') },
              { text: q('Thêm 2, thành 34 mã', 'Just 2 more: 34 codes'), feedback: q('Từ mã 1 ô lên mã 2 ô thì đúng là thêm 2. Con viết hết các mã 3 ô xem còn đúng không.', 'From 1 cell to 2 cells it does go up by 2. Write out every 3-cell code: is that still so?') }
            ],
            explain: q('Thêm một ô là thêm một thừa số 2: 2⁵ · 2 = 2⁶ = 64.', 'One more cell is one more factor of 2: 2⁵ · 2 = 2⁶ = 64.') },

          { id: 'p-name', type: 'mcq', kind: 'explain',
            prompt: q('Ba bạn nói về luỹ thừa 5³. Câu nào sai?', 'Three friends talk about the power 5³. Which statement is wrong?'),
            options: [
              { text: q('Số 5 cho biết có mấy thừa số', 'The 5 tells how many factors'), correct: true, feedback: q('Đúng, câu này sai. Số 3 mới cho biết có mấy thừa số. Số 5 là cơ số, tức là thừa số được nhân lặp lại.', 'Yes, this one is wrong. The 3 tells how many factors. The 5 is the base, the factor that repeats.') },
              { text: q('Số 3 viết nhỏ gọi là số mũ', 'The small 3 is the exponent'), feedback: q('Câu này đúng: số viết nhỏ ở trên là số mũ. Con tìm câu sai.', 'This is true: the small number on top is the exponent. Look for the wrong one.') },
              { text: q('Cả 5³ gọi là một luỹ thừa', 'The whole 5³ is a power'), feedback: q('Câu này đúng: 5³ là một luỹ thừa của 5. Con tìm câu sai.', 'This is true: 5³ is a power of 5. Look for the wrong one.') }
            ],
            explain: q('5³ = 5 · 5 · 5: cơ số là 5, số mũ là 3.', '5³ = 5 · 5 · 5: the base is 5 and the exponent is 3.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Biểu thức nào bằng 2⁶, biểu thức nào không?', 'Which expressions equal 2⁶, and which do not?'),
            buckets: [ { id: 'same', label: q('Bằng 2⁶', 'Equal to 2⁶') }, { id: 'diff', label: q('Khác 2⁶', 'Not equal to 2⁶') } ],
            items: [
              { text: q('2³ · 2³', '2³ · 2³'), bucket: 'same', feedback: q('3 + 3 = 6 thừa số 2.', '3 + 3 = 6 factors of 2.') },
              { text: q('2⁸ : 2²', '2⁸ : 2²'), bucket: 'same', feedback: q('8 − 2 = 6, nên bằng 2⁶.', '8 − 2 = 6, so it is 2⁶.') },
              { text: q('2 · 2 · 2 · 2 · 2 · 2', '2 · 2 · 2 · 2 · 2 · 2'), bucket: 'same', feedback: q('Đếm được đúng 6 thừa số 2.', 'Exactly 6 factors of 2.') },
              { text: q('4 · 16', '4 · 16'), bucket: 'same', feedback: q('4 · 16 = 2² · 2⁴: có 6 thừa số 2.', '4 · 16 = 2² · 2⁴: 6 factors of 2.') },
              { text: q('2 · 6', '2 · 6'), bucket: 'diff', feedback: q('2 · 6 = 12. Đó là nhân cơ số với số mũ.', '2 · 6 = 12. That multiplies the base by the exponent.') },
              { text: q('2³ · 2²', '2³ · 2²'), bucket: 'diff', feedback: q('3 + 2 = 5, nên chỉ bằng 2⁵.', '3 + 2 = 5, so it is only 2⁵.') },
              { text: q('6²', '6²'), bucket: 'diff', feedback: q('6² = 36, cơ số và số mũ đã đổi chỗ.', '6² = 36: the base and the exponent swapped.') },
              { text: q('2⁶ : 2', '2⁶ : 2'), bucket: 'diff', feedback: q('2 = 2¹, nên 2⁶ : 2 = 2⁵.', '2 = 2¹, so 2⁶ : 2 = 2⁵.') }
            ],
            explain: q('Đếm số thừa số 2: nhân thì cộng số mũ, chia thì trừ số mũ.', 'Count the factors of 2: multiplying adds exponents, dividing subtracts them.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tính 4 + (6 − 2)² : 8 theo đúng thứ tự.', 'Put the steps for 4 + (6 − 2)² : 8 in the right order.'),
            items: [
              { text: q('6 − 2 = 4 (trong ngoặc)', '6 − 2 = 4 (brackets)') },
              { text: q('4² = 16 (luỹ thừa)', '4² = 16 (power)') },
              { text: q('16 : 8 = 2 (chia)', '16 : 8 = 2 (divide)') },
              { text: q('4 + 2 = 6 (cộng)', '4 + 2 = 6 (add)') }
            ],
            wrongFeedback: q('Sau mỗi bước, con chép lại cả biểu thức. Phép nào làm được ngay lúc đó?', 'After each step, copy the whole expression again. Which operation can you do next?'),
            explain: q('4 + (6 − 2)² : 8 = 4 + 4² : 8 = 4 + 16 : 8 = 4 + 2 = 6.', '4 + (6 − 2)² : 8 = 4 + 4² : 8 = 4 + 16 : 8 = 4 + 2 = 6.') },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            prompt: q('Có 5 khối lập phương lớn, mỗi cạnh dài bằng 2 khối nhỏ. Mỗi khối lớn bị lấy đi 1 khối nhỏ ở góc. Còn lại tất cả bao nhiêu khối nhỏ?', 'There are 5 big cubes, each 2 small cubes along every edge. One small corner cube is taken from each. How many small cubes are left in all?'),
            answer: 35, tolerance: 0,
            commonErrors: [
              { value: 39, feedback: q('Con mới lấy đi 1 khối nhỏ. Khối lớn nào cũng bị lấy.', 'You took away only 1 small cube. Every big cube loses one.') },
              { value: 25, feedback: q('Mỗi khối lớn lúc đầu có nhiều hơn 6 khối nhỏ. Con đếm ở từng tầng.', 'At first each big cube has more than 6 small cubes. Count layer by layer.') },
              { value: 15, feedback: q('Con mới đếm một tầng của mỗi khối lớn.', 'You counted only one layer of each big cube.') }
            ],
            wrongFeedback: q('Con tìm số khối nhỏ của một khối lớn lúc đầu, bớt đi 1, rồi mới tính cả 5 khối.', 'Find how many small cubes one big cube had, take 1 away, then count all 5.'),
            explain: q('(2³ − 1) · 5 = (8 − 1) · 5 = 7 · 5 = 35.', '(2³ − 1) · 5 = (8 − 1) · 5 = 7 · 5 = 35.') }
        ]
      },

      apply: {
        intro: q('Luỹ thừa có trong tin nhắn lan truyền, diện tích mảnh vườn, cả trong số tiền lớn. Con thử nhé.', 'Powers turn up in messages that spread, in garden areas and in big numbers. Try these.'),
        questions: [
          { id: 'a-message', type: 'numeric', kind: 'real-world',
            prompt: q('Hà kể một tin vui cho 3 bạn. Mỗi bạn lại kể cho 3 bạn mới, cứ thế tiếp. Ở lượt kể thứ ba có bao nhiêu bạn mới được nghe?', 'Ha tells some good news to 3 friends. Each of them tells 3 new friends, and so on. How many new friends hear it in the third round?'),
            answer: 27, tolerance: 0, unit: q('bạn', 'friends'),
            commonErrors: [
              { value: 9, feedback: q('9 là số bạn ở lượt thứ hai (3²). Lượt thứ ba mỗi bạn lại kể cho 3 người nữa.', '9 is the second round (3²). In the third round each of them tells 3 more.') },
              { value: 39, feedback: q('Con đã cộng số bạn của cả ba lượt. Đề chỉ hỏi lượt thứ ba.', 'You added all three rounds. The question asks only about the third.') },
              { value: 6, feedback: q('Mỗi lượt không chỉ thêm 3 người. Số người được kể nhân 3 sau mỗi lượt.', 'Each round does not just add 3 people. The number triples every round.') }
            ],
            wrongFeedback: q('Mỗi bạn vừa nghe lại kể cho 3 bạn mới. Con tính lượt hai trước, rồi từ đó tính lượt ba.', 'Each friend who just heard tells 3 new ones. Find round two first, then round three.'),
            explain: q('Lượt thứ ba có 3³ = 27 bạn mới.', 'The third round reaches 3³ = 27 new friends.') },

          { id: 'a-cakes', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ mua 2 hộp bánh, mỗi hộp 6 cái, và thêm 4 cái bánh lẻ. Biểu thức nào cho đúng số bánh?', 'Mum buys 2 boxes of 6 cakes and 4 single cakes. Which expression gives the number of cakes?'),
            options: [
              { text: q('4 + 2 · 6', '4 + 2 · 6'), correct: true, feedback: q('Đúng. Nhân trước: 2 · 6 = 12 cái trong hộp, cộng 4 cái lẻ là 16 cái.', 'Right. Multiply first: 2 · 6 = 12 in the boxes, plus 4 singles makes 16.') },
              { text: q('(4 + 2) · 6', '(4 + 2) · 6'), feedback: q('Biểu thức này tính 6 hộp, mỗi hộp 6 cái: 36 cái. Mẹ chỉ mua 2 hộp.', 'This counts 6 boxes of 6: 36 cakes. Mum bought only 2 boxes.') },
              { text: q('4 · 2 + 6', '4 · 2 + 6'), feedback: q('Biểu thức này nhân 4 cái lẻ với 2 hộp. Bánh lẻ có nằm trong hộp không?', 'This multiplies the 4 singles by the 2 boxes. Are the singles inside boxes?') }
            ],
            explain: q('Không cần ngoặc: nhân làm trước cộng, đúng như ý bài toán.', 'No brackets needed: multiplying comes before adding, just as the story needs.') },

          { id: 'a-million', type: 'mcq', kind: 'connect',
            figure: { svg: picMillion, alt: q('Bảng hàng của số 1 000 000 gồm một ô chữ số 1 và các ô chữ số 0, hỏi viết thành 10 mũ mấy.', 'A place-value row for 1 000 000 with a box for the 1 and a box for each 0, asking what power of 10 it equals.') },
            prompt: q('Ở lớp 4 con đã gặp số một triệu: 1 000 000. Viết số đó thành luỹ thừa của 10 thế nào?', 'In grade 4 you met one million: 1 000 000. How do you write it as a power of 10?'),
            options: [
              { text: q('10⁶', '10⁶'), correct: true, feedback: q('Chính xác. Một triệu có 6 chữ số 0, tức 6 thừa số 10.', 'Exactly. One million has 6 zeros: 6 factors of 10.') },
              { text: q('10⁷', '10⁷'), feedback: q('Con đã đếm cả chữ số 1. Số mũ chỉ bằng số chữ số 0.', 'You counted the 1 as well. The exponent equals only the number of zeros.') },
              { text: q('10 · 6', '10 · 6'), feedback: q('10 · 6 = 60, còn rất xa một triệu. Mỗi lần nhân thêm 10 thì có thêm mấy chữ số 0?', '10 · 6 = 60, far from a million. Each time you multiply by 10, how many zeros are added?') }
            ],
            explain: q('10ⁿ là chữ số 1 theo sau bởi n chữ số 0.', '10ⁿ is a 1 followed by n zeros.') },

          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Một mảnh vườn hình vuông có cạnh 7 m. Diện tích mảnh vườn là bao nhiêu?', 'A square garden has sides of 7 m. What is its area?'),
            options: [
              { text: q('49 m²', '49 m²'), correct: true, feedback: q('Đúng. Diện tích hình vuông là cạnh nhân cạnh: 7² = 7 · 7 = 49.', 'Yes. The area of a square is side times side: 7² = 7 · 7 = 49.') },
              { text: q('14 m²', '14 m²'), feedback: q('14 là 7 · 2. Con hình dung mỗi hàng có 7 ô 1 m², và có mấy hàng?', '14 is 7 · 2. Picture rows of seven 1 m² squares: how many rows are there?') },
              { text: q('28 m²', '28 m²'), feedback: q('28 m là chu vi, tức tổng bốn cạnh. Đề hỏi phần mặt đất bên trong.', '28 m is the perimeter, the four sides added. The question asks for the ground inside.') }
            ],
            explain: q('Hình vuông cạnh a có diện tích a²: đó là lý do a² gọi là “a bình phương”.', 'A square of side a has area a²: that is why a² is called “a squared”.') }
        ],
        mission: q('Con lấy một tờ giấy, gấp đôi liên tiếp và đếm số lớp sau mỗi lần gấp. Con gấp được mấy lần? Viết số lớp thành luỹ thừa của 2.', 'Take a sheet of paper, keep folding it in half and count the layers after each fold. How many folds can you make? Write the number of layers as a power of 2.')
      },

      review: {
        cards: [
          { id: 'power-meaning', front: q('2⁴ nghĩa là gì? Bằng bao nhiêu?', 'What does 2⁴ mean? What is it equal to?'),
            back: q('Tích của 4 thừa số 2: 2 · 2 · 2 · 2 = 16.', 'The product of 4 factors of 2: 2 · 2 · 2 · 2 = 16.'),
            figure: { svg: picRepeated, alt: q('2 · 2 · 2 · 2 = 2⁴ = 16.', '2 · 2 · 2 · 2 = 2⁴ = 16.') } },
          { id: 'not-six', front: q('Vì sao 2³ không bằng 6?', 'Why is 2³ not 6?'),
            back: q('Số mũ 3 cho biết có 3 thừa số 2: 2 · 2 · 2 = 8. Còn 6 là 2 · 3.', 'The exponent 3 means 3 factors of 2: 2 · 2 · 2 = 8. 6 is 2 · 3.'),
            figure: { svg: picNotSix, alt: q('8 ô so với 6 ô.', '8 squares next to 6 squares.') } },
          { id: 'squared-name', front: q('Vì sao 4² gọi là “4 bình phương”?', 'Why is 4² called “4 squared”?'),
            back: q('4² là số ô của hình vuông cạnh 4, gồm 16 ô.', '4² is the number of unit squares in a square of side 4: 16.') },
          { id: 'mul-rule', front: q('2³ · 2⁴ bằng luỹ thừa nào? Vì sao?', '2³ · 2⁴ equals which power? Why?'),
            back: q('2⁷, vì có 3 + 4 = 7 thừa số 2.', '2⁷, because there are 3 + 4 = 7 factors of 2.') },
          { id: 'zero-exp', front: q('Vì sao người ta quy ước a⁰ = 1?', 'Why do we agree that a⁰ = 1?'),
            back: q('aⁿ : aⁿ = 1, mà theo quy tắc chia lại bằng aⁿ⁻ⁿ = a⁰ (a ≠ 0).', 'aⁿ : aⁿ = 1, and the division rule gives aⁿ⁻ⁿ = a⁰ (a ≠ 0).') },
          { id: 'order-levels', front: q('Biểu thức không có ngoặc thì làm phép nào trước?', 'With no brackets, which operation comes first?'),
            back: q('Luỹ thừa, rồi nhân và chia, cuối cùng cộng và trừ.', 'Powers, then multiply and divide, then add and subtract.') },
          { id: 'left-right', front: q('Tính 100 : 5 · 2 thế nào? Cho biết vì sao.', 'How do you work out 100 : 5 · 2? Why?'),
            back: q('Chia và nhân cùng mức nên làm từ trái sang phải: 20 · 2 = 40.', 'Divide and multiply are at the same level, so go left to right: 20 · 2 = 40.') },
          { id: 'product-myth', front: q('3 · 2² có bằng 36 không?', 'Is 3 · 2² equal to 36?'),
            back: q('Không. Số mũ chỉ gắn với 2: 3 · 4 = 12. (3 · 2)² mới bằng 36.', 'No. The exponent belongs to the 2: 3 · 4 = 12. Only (3 · 2)² is 36.'),
            figure: { svg: picTwoWays, alt: q('3 · 2² = 12 và (3 · 2)² = 36.', '3 · 2² = 12 and (3 · 2)² = 36.') } },
          { id: 'ten-power', front: q('Vì sao 10³ = 1 000? Nối với bảng hàng ở lớp 4.', 'Why is 10³ = 1 000? Link it to the place-value table from grade 4.'),
            back: q('Ba thừa số 10 cho ba chữ số 0. Trong bảng hàng, mỗi hàng gấp 10 lần hàng bên phải nó.', 'Three factors of 10 give three zeros. In the place-value table each place is 10 times the one to its right.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
