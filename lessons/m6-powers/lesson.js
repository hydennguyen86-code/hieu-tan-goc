/* [Opus] m6-powers - Luỹ thừa với số mũ tự nhiên; thứ tự thực hiện các phép tính (Toán 6 Bài 6–7). Original text and figures;
 * the textbook (SGK Kết nối tri thức) is used only for scope, order, terms and notation (cơ số, số mũ, aⁿ đọc là "a mũ n", · and :).
 * Pictures that tests can count:
 *   unit squares <rect class="cell old|new"> (model.powerGridSvg, also used by the widget), extra squares <rect class="cell plain">;
 *   paper layers <rect class="layer">; unit cubes <g class="cube"> (each one drawn whole, nothing hidden);
 *   candies <circle class="candy">; expression-tree nodes <g class="node" data-value>.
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
  function candy(x, y) {
    return '<circle class="candy" cx="' + x + '" cy="' + y + '" r="10" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>' +
      '<path d="M' + (x - 4) + ',' + (y - 3) + ' Q' + x + ',' + (y - 7) + ' ' + (x + 4) + ',' + (y - 3) + '" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>';
  }
  function node(cx, cy, w, label, value, stroke) {
    return '<g class="node" data-value="' + value + '"><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="12" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
      mt(cx, cy + 10, label, 26) + '</g>';
  }
  function badge(cx, cy, n, color) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + color + '"/><text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">' + n + '</text>';
  }
  function line(x1, y1, x2, y2, color, w) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }

  /* ---------- hook: folding paper. 1 fold: 2 layers, 2 folds: 4 layers, 3 folds: ? ---------- */
  var picHook = card(
    T(70, 30, 'gấp 1 lần', 'fold once', { size: 20, weight: 800, fill: INK }) + layers(70, 132, 2, 96) + T(70, 170, '2 lớp', '2 layers', { size: 24, weight: 800, fill: BLUE }) +
    arrow(124, 112, 146, 112, MUTED, 4) +
    T(200, 30, 'gấp 2 lần', 'fold twice', { size: 20, weight: 800, fill: INK }) + layers(200, 132, 4, 80) + T(200, 170, '4 lớp', '4 layers', { size: 24, weight: 800, fill: BLUE }) +
    arrow(254, 112, 276, 112, MUTED, 4) +
    T(330, 30, 'gấp 3 lần', 'fold 3 times', { size: 20, weight: 800, fill: INK }) +
    '<rect x="290" y="62" width="80" height="72" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    '<text x="330" y="116" text-anchor="middle" font-size="52" font-weight="800" fill="#ca8a04">?</text>' +
    T(330, 170, '? lớp', '? layers', { size: 24, weight: 800, fill: '#ca8a04' }), 205);

  /* ---------- chain 1: repeated doubling ---------- */
  var picDoubling = card((function () {
    var xs = [55, 140, 235, 340], s = '';
    xs.forEach(function (cx, k) {
      var n = k + 1;   // 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 squares
      s += T(cx, 24, n + ' lần', n === 1 ? '1 fold' : n + ' folds', { size: 18, weight: 800, fill: MUTED });
      s += grid(2, n, { x: cx - 40, y: 56, w: 80, h: 80 }, { maxCell: 18 });
      s += mt(cx, 172, M.fmtNum(M.pow(2, n)), 30, 'middle', { fill: BLUE });
      s += mt(cx, 204, '2' + M.sup(n), 24, 'middle', { fill: MUTED });
    });
    [[80, 115], [163, 194], [276, 299]].forEach(function (p) {
      s += arrow(p[0], 100, p[1], 100, ORANGE, 3.5) + '<text x="' + (p[0] + p[1]) / 2 + '" y="84" text-anchor="middle" font-size="18" font-weight="800" fill="' + ORANGE + '">×2</text>';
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
    T(282, 150, 'cơ số', 'base', { size: 24, weight: 800, fill: BLUE }) + arrow(236, 144, 136, 128, BLUE, 3.5) +
    mt(200, 222, [['a', BLUE], ['ⁿ', ORANGE], [' = a · a · … · a', INK]], 30) +
    T(200, 256, 'n thừa số a', 'n factors of a', { size: 20, weight: 800, fill: MUTED }), 284);

  var picNotSix = card(
    grid(2, 3, { x: 20, y: 22, w: 160, h: 90 }, { maxCell: 34, plain: true }) +
    '<text x="200" y="84" text-anchor="middle" font-size="44" font-weight="800" fill="' + RED + '">≠</text>' +
    plainGrid(249, 33, 2, 3, 34, '#fecaca', RED) +
    mt(100, 160, '2³ = ' + M.pow(2, 3), 34, 'middle', { fill: GREEN }) +          // 8
    mt(300, 160, '2 · 3 = ' + (2 * 3), 34, 'middle', { fill: RED }) +
    mt(100, 198, '2 · 2 · 2', 24, 'middle', { fill: MUTED }) +
    T(300, 196, 'không phải 2³', 'this is not 2³', { size: 20, weight: 800, fill: RED }), 224);

  /* ---------- chain 2: squares, cubes, powers of 10 ---------- */
  var picSquare3 = card(
    grid(3, 2, { x: 50, y: 40, w: 120, h: 120 }, { maxCell: 40, plain: true }) +
    mt(110, 30, '3', 24, 'middle', { fill: BLUE }) + mt(36, 108, '3', 24, 'middle', { fill: BLUE }) +
    mt(286, 76, '3² = 3 · 3', 34) + mt(286, 122, '= ' + M.pow(3, 2), 34, 'middle', { fill: GREEN }) +   // 9
    T(286, 172, '3 bình phương', '3 squared', { size: 24, weight: 800, fill: BLUE }), 214);

  var picCube2 = card(
    cubes(100, 134, 28, 3.2, [CUBE_BOTTOM, CUBE_TOP]) +
    T(286, 46, 'tầng trên: 4 khối', 'top layer: 4 cubes', { size: 18, weight: 800, fill: BLUE }) +
    T(286, 104, 'tầng dưới: 4 khối', 'bottom layer: 4 cubes', { size: 18, weight: 800, fill: ORANGE }) +
    mt(286, 172, '2³ = ' + M.pow(2, 3), 34, 'middle', { fill: GREEN }) +   // 8
    T(286, 208, '2 lập phương', '2 cubed', { size: 22, weight: 800, fill: INK }), 238);

  var picPow10 = card((function () {
    var s = '';
    [[1, '1', '0'], [2, '1', '00'], [3, '1 ', '000'], [4, '1', '0 000']].forEach(function (r, i) {
      var y = 52 + i * 52;   // 10¹ = 10, 10² = 100, 10³ = 1 000, 10⁴ = 10 000
      if (M.fmtNum(M.pow(10, r[0])) !== r[1] + r[2]) throw new Error('m6-powers: picPow10 row ' + r[0]);
      s += mt(150, y, [['10', INK], [M.sup(r[0]), RED]], 34, 'end') + mt(174, y, '=', 34) + mt(198, y, [[r[1], INK], [r[2], RED]], 34, 'start');
    });
    return s;
  })(), 232);

  /* ---------- chain 3: multiplying and dividing powers with the same base ---------- */
  var picMul = card(
    mt(182, 52, '2³', 42, 'end', { fill: BLUE }) + mt(200, 52, '·', 42) + mt(218, 52, '2²', 42, 'start', { fill: ORANGE }) +
    mt(182, 118, '(2 · 2 · 2)', 30, 'end', { fill: BLUE }) + mt(200, 118, '·', 30) + mt(218, 118, '(2 · 2)', 30, 'start', { fill: ORANGE }) +
    T(112, 150, '3 thừa số', '3 factors', { size: 20, weight: 800, fill: BLUE }) +
    T(262, 150, '2 thừa số', '2 factors', { size: 20, weight: 800, fill: ORANGE }) +
    mt(200, 216, [['= 2', INK], ['³⁺²', PURPLE], [' = 2', INK], [M.sup(M.mulSame(3, 2)), GREEN]], 40), 232);   // 2⁵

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
    T(105, 158, 'tính giá trị', 'work it out', { size: 18, weight: 800, fill: MUTED }) +
    T(295, 158, 'theo quy tắc', 'by the rule', { size: 18, weight: 800, fill: MUTED }) +
    mt(200, 214, '2⁰ = ' + M.pow(2, 0), 38, 'middle', { fill: GREEN }), 230);

  var picRules = card(
    mt(200, 60, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 40, 'middle', { fill: BLUE }) +
    T(200, 94, 'giữ cơ số, cộng số mũ', 'keep the base, add the exponents', { size: 20, weight: 800, fill: BLUE }) +
    mt(200, 164, 'aᵐ : aⁿ = aᵐ⁻ⁿ', 40, 'middle', { fill: ORANGE }) +
    T(200, 198, 'giữ cơ số, trừ số mũ (a ≠ 0, m ≥ n)', 'keep the base, subtract (a ≠ 0, m ≥ n)', { size: 20, weight: 800, fill: ORANGE }), 232);

  /* ---------- chain 4: order of operations ---------- */
  var picCandy = card((function () {
    var s = candy(40, 82) + candy(64, 82) + candy(52, 104);   // 3 loose candies
    s += '<text x="104" y="104" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">+</text>';
    [190, 310].forEach(function (cx) {   // 2 bags of 5
      s += '<rect x="' + (cx - 48) + '" y="52" width="96" height="80" rx="18" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>';
      s += candy(cx - 26, 78) + candy(cx, 78) + candy(cx + 26, 78) + candy(cx - 13, 106) + candy(cx + 13, 106);
    });
    s += T(250, 26, '2 túi, mỗi túi 5 cái', '2 bags, 5 in each', { size: 18, weight: 800, fill: '#b45309' });
    s += mt(200, 174, '3 + 2 · 5 = 3 + 10 = ' + M.evaluate('3 + 2 · 5'), 30, 'middle', { fill: INK });   // 13
    s += T(200, 206, 'không phải (3 + 2) · 5 = ' + M.evaluate('(3 + 2) · 5'), 'not (3 + 2) · 5 = 25', { size: 18, weight: 800, fill: RED });
    return s;
  })(), 236);

  var picLadder = card((function () {
    var rows = [['( )  [ ]  { }', 'trong ngoặc', 'brackets'], ['aⁿ', 'luỹ thừa', 'powers'], ['·   :', 'nhân và chia', 'multiply, divide'], ['+   −', 'cộng và trừ', 'add, subtract']];
    var cols = ['#7c3aed', ORANGE, BLUE, GREEN], s = '';
    rows.forEach(function (r, i) {
      var y = 10 + i * 60;
      s += '<rect x="20" y="' + y + '" width="360" height="52" rx="12" fill="#fff" stroke="' + cols[i] + '" stroke-width="3"/>';
      s += badge(46, y + 26, i + 1, cols[i]);
      s += mt(130, y + 36, r[0], 28, 'middle', { fill: cols[i] });
      s += T(286, y + 24, r[1], r[2], { size: 20, weight: 800, fill: INK });
    });
    return s;
  })(), 252);

  var picTree = card(
    line(200, 70, 110, 183) + line(200, 70, 290, 106) + line(290, 150, 290, 183) +
    node(200, 48, 150, '2 · 9 = 18', M.evaluate('2 · 3²'), BLUE) + badge(105, 48, 2, BLUE) +
    node(290, 128, 110, '3² = ' + M.pow(3, 2), 9, ORANGE) + badge(215, 128, 1, ORANGE) +
    node(110, 205, 60, '2', 2, MUTED) + node(290, 205, 60, '3²', '3^2', MUTED), 240);

  var picTwoWays = card(
    mt(105, 48, '2 · 3²', 32, 'middle', { fill: GREEN }) + mt(105, 104, '= 2 · 9', 32, 'middle', { fill: GREEN }) + mt(105, 160, '= ' + M.evaluate('2 · 3²'), 32, 'middle', { fill: GREEN }) +
    line(200, 24, 200, 176, '#cbd5e1', 2) +
    mt(295, 48, '(2 · 3)²', 32, 'middle', { fill: BLUE }) + mt(295, 104, '= 6²', 32, 'middle', { fill: BLUE }) + mt(295, 160, '= ' + M.evaluate('(2 · 3)²'), 32, 'middle', { fill: BLUE }) +
    T(105, 198, 'số mũ chỉ của 3', 'only the 3 is squared', { size: 18, weight: 800, fill: GREEN }) +
    T(295, 198, 'có ngoặc: cả tích', 'brackets: the product', { size: 18, weight: 800, fill: BLUE }), 230);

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
      grid(3, 2, { x: 56, y: y + 70, w: 72, h: 72 }, { maxCell: 24, plain: true }) + mt(92, y + 178, '3² = ' + M.pow(3, 2), 26) +
      cubes(296, y + 125, 15, 3.2, [CUBE_BOTTOM, CUBE_TOP]) + mt(296, y + 178, '2³ = ' + M.pow(2, 3), 26), ORANGE);
    y = 424;
    s += panel(y, 180, ['Cùng cơ số', 'Same base'],
      mt(200, y + 94, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 30, 'middle', { fill: BLUE }) + mt(200, y + 134, 'aᵐ : aⁿ = aᵐ⁻ⁿ', 30, 'middle', { fill: ORANGE }) +
      mt(200, y + 168, 'a⁰ = 1', 26, 'middle', { fill: GREEN }), PURPLE);
    y = 616;
    s += panel(y, 146, ['Thứ tự thực hiện', 'Order of operations'],
      mt(200, y + 96, '( ) → aⁿ → · : → + −', 28) + mt(200, y + 132, '3 + 2 · 5 = ' + M.evaluate('3 + 2 · 5'), 24, 'middle', { fill: GREEN }), GREEN);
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
          mt(c, 40, ': 2', 18, 'middle', { fill: ORANGE });
      }
    });
    return s;
  })(), 200);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-powers',
    version: 3,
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
          { id: 'two-cubed', auto: true, text: q('Ở cơ số 2, con đưa số mũ lên 3. Có mấy ô? Có phải 2 · 3 = 6 ô không?', 'With base 2, raise the exponent to 3. How many squares? Is it 2 · 3 = 6?') },
          { id: 'double-32', auto: true, text: q('Đưa máy đến 2⁵. Mỗi lần thêm 1 vào số mũ, số ô thay đổi thế nào?', 'Take the machine to 2⁵. Each time the exponent goes up by 1, what happens to the squares?') },
          { id: 'order-wrong', auto: true, text: q('Chuyển sang “Thứ tự phép tính”, chọn 3 + 2 · 5 và thử bấm dấu + trước. Máy nói gì?', 'Switch to “Order of operations”, choose 3 + 2 · 5 and try pressing + first. What does the machine say?') },
          { id: 'order-13', auto: true, text: q('Tính xong 3 + 2 · 5 theo đúng thứ tự. Giá trị là bao nhiêu?', 'Work out 3 + 2 · 5 in the right order. What is the value?') },
          { id: 'order-18', auto: true, text: q('Chọn 2 · 3² và tính đến hết. Phép nào phải làm trước?', 'Choose 2 · 3² and work it out. Which operation comes first?') }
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
            { svg: picSquare3, alt: q('Hình vuông cạnh 3 gồm 3 hàng, mỗi hàng 3 ô: 9 ô. 3² = 3 · 3 = 9.', 'A square of side 3: 3 rows of 3, 9 squares. 3² = 3 · 3 = 9.'),
              text: q('3² là số ô của hình vuông cạnh 3, nên đọc là “3 bình phương”.', '3² is the number of squares in a square of side 3, so we say “3 squared”.') },
            { svg: picCube2, alt: q('Khối lập phương cạnh 2 tách thành hai tầng, mỗi tầng 4 khối nhỏ: 8 khối. 2³ = 8.', 'A cube of side 2 split into two layers of 4 small cubes: 8 cubes. 2³ = 8.'),
              text: q('2³ là số khối nhỏ của khối lập phương cạnh 2, đọc là “2 lập phương”. Riêng a¹ = a.', '2³ is the number of small cubes in a cube of side 2: “2 cubed”. Also a¹ = a.') },
            { svg: picPow10, alt: q('10¹ = 10, 10² = 100, 10³ = 1 000, 10⁴ = 10 000. Số mũ và các chữ số 0 tô đỏ.', '10¹ = 10, 10² = 100, 10³ = 1 000, 10⁴ = 10 000. The exponents and the zeros are red.'),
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
          { type: 'callout', kind: 'myth', text: q('**“2³ · 2² = 2⁶”** hay **“= 4⁵”**. Cả hai đều sai. Đếm lại thì chỉ có 5 thừa số 2. Cơ số giữ nguyên, số mũ cộng lại: 2⁵.', '**“2³ · 2² = 2⁶”** or **“= 4⁵”**. Both are wrong. Count again: there are only 5 factors of 2. The base stays, the exponents add: 2⁵.') },
          { type: 'check', question: { id: 'c-same-base', type: 'mcq',
            prompt: q('3⁴ · 3² viết thành một luỹ thừa là gì?', 'Write 3⁴ · 3² as one power.'),
            options: [
              { text: q('3⁶', '3⁶'), correct: true, feedback: q('Chính xác. Có 4 + 2 = 6 thừa số 3, cơ số vẫn là 3.', 'Exactly. There are 4 + 2 = 6 factors of 3, and the base is still 3.') },
              { text: q('3⁸', '3⁸'), feedback: q('Con đã nhân hai số mũ 4 · 2. Đếm thừa số thì chỉ có 4 + 2 = 6.', 'You multiplied the exponents, 4 · 2. Counting the factors gives only 4 + 2 = 6.') },
              { text: q('9⁶', '9⁶'), feedback: q('Cơ số không được nhân lên. Mọi thừa số vẫn là 3, nên cơ số giữ nguyên là 3.', 'The base is not multiplied. Every factor is still 3, so the base stays 3.') }
            ],
            explain: q('aᵐ · aⁿ = aᵐ⁺ⁿ.', 'aᵐ · aⁿ = aᵐ⁺ⁿ.') } },
          /* Added 12/12/2026 (Tự soạn theo SGK KNTT Toán 6, Bài 6 Luỹ thừa với số mũ tự nhiên; words and pictures our own) */
          { type: 'figure', id: 'm6-pw-chain-stepdown', svg: picStepDown,
            alt: q('Năm thẻ xếp ngang từ 2⁴ = 16 giảm dần sang 2³ = 8, 2² = 4, 2¹ = 2 và 2⁰ = 1; giữa hai thẻ liên tiếp có mũi tên cong ghi : 2.', 'Five cards in a row from 2⁴ = 16 down to 2³ = 8, 2² = 4, 2¹ = 2, and 2⁰ = 1, with curved arrows labelled : 2 between them.'),
            caption: q('Giảm số mũ đi 1 là chia 2: 16 xuống 8, 4, 2 rồi 1, nên 2¹ = 2 và 2⁰ = 1.', 'Lowering the exponent by 1 divides by 2: 16 to 8, 4, 2, then 1, so 2¹ = 2 and 2⁰ = 1.') },
          { type: 'chain', title: q('Phép tính nào làm trước?', 'Which operation comes first?'), items: [
            { svg: picCandy, alt: q('3 cái kẹo lẻ cộng 2 túi, mỗi túi 5 cái: tất cả 13 cái. 3 + 2 · 5 = 3 + 10 = 13, không phải 25.', '3 loose candies plus 2 bags of 5: 13 candies. 3 + 2 · 5 = 3 + 10 = 13, not 25.'),
              text: q('3 + 2 · 5 là 3 cái kẹo lẻ và 2 túi 5 cái: tất cả 13 cái, không phải 25.', '3 + 2 · 5 is 3 loose candies and 2 bags of 5: 13 in all, not 25.') },
            { svg: picLadder, alt: q('Bốn bậc: 1 trong ngoặc, 2 luỹ thừa, 3 nhân và chia, 4 cộng và trừ.', 'Four steps: 1 brackets, 2 powers, 3 multiply and divide, 4 add and subtract.'),
              text: q('Ai cũng phải tính cùng một cách: trong ngoặc trước, rồi luỹ thừa, rồi nhân chia, cuối cùng cộng trừ.', 'Everyone must work the same way: brackets, then powers, then multiply and divide, then add and subtract.') },
            { svg: picTree, alt: q('Cây tính 2 · 3². Bước 1: 3² = 9. Bước 2: 2 · 9 = 18.', 'A tree for 2 · 3². Step 1: 3² = 9. Step 2: 2 · 9 = 18.'),
              text: q('Trong 2 · 3², luỹ thừa làm trước: 3² = 9, rồi 2 · 9 = 18.', 'In 2 · 3², the power comes first: 3² = 9, then 2 · 9 = 18.') },
            { svg: picLeftRight, alt: q('100 : 5 · 2 = 20 · 2 = 40. Mũi tên từ trái sang phải.', '100 : 5 · 2 = 20 · 2 = 40. An arrow from left to right.'),
              text: q('Cùng mức thì làm từ trái sang phải: 100 : 5 · 2 = 20 · 2 = 40.', 'Same level: go from left to right. 100 : 5 · 2 = 20 · 2 = 40.') },
            { svg: picBrackets, alt: q('[18 − (2 + 1)²] : 3 = [18 − 3²] : 3 = [18 − 9] : 3 = 9 : 3 = 3.', '[18 − (2 + 1)²] : 3 = [18 − 3²] : 3 = [18 − 9] : 3 = 9 : 3 = 3.'),
              text: q('Nhiều loại ngoặc thì tính ngoặc tròn ( ), rồi ngoặc vuông [ ], rồi ngoặc nhọn { }.', 'With several brackets: round ( ) first, then square [ ], then curly { }.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“2 · 3² = 36.”** Bạn đã bình phương cả tích 2 · 3. Số mũ chỉ gắn với số 3 ngay dưới nó: 2 · 9 = 18. Muốn bình phương cả tích thì viết (2 · 3)².', '**“2 · 3² = 36.”** That squares the whole product 2 · 3. The exponent belongs only to the 3 under it: 2 · 9 = 18. To square the product, write (2 · 3)².') },
          { type: 'figure', svg: picTwoWays,
            alt: q('Bên trái: 2 · 3² = 2 · 9 = 18, số mũ chỉ của 3. Bên phải: (2 · 3)² = 6² = 36, có ngoặc nên bình phương cả tích.', 'Left: 2 · 3² = 2 · 9 = 18, only the 3 is squared. Right: (2 · 3)² = 6² = 36, the brackets square the product.') },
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
          alt: q('Sơ đồ Luỹ thừa gồm bốn ô. Nhân lặp lại: 2⁴ = 2 · 2 · 2 · 2 = 16. Bình phương, lập phương: hình vuông 3 × 3 ô là 3² = 9, khối 2 × 2 × 2 là 2³ = 8. Cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, a⁰ = 1. Thứ tự: ngoặc, luỹ thừa, nhân chia, cộng trừ; 3 + 2 · 5 = 13.', 'A map of powers in four panels. Repeated multiplication: 2⁴ = 2 · 2 · 2 · 2 = 16. Squares and cubes: a 3 × 3 square is 3² = 9, a 2 × 2 × 2 cube is 2³ = 8. Same base: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, a⁰ = 1. Order: brackets, powers, multiply and divide, add and subtract; 3 + 2 · 5 = 13.'),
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
            prompt: q('Minh viết 2³ · 2² = 4⁵. Minh sai ở đâu?', 'Minh writes 2³ · 2² = 4⁵. What is wrong?'),
            options: [
              { text: q('Phải giữ nguyên cơ số 2', 'The base must stay 2'), correct: true, feedback: q('Đúng. Mọi thừa số vẫn là 2, chỉ có 3 + 2 = 5 thừa số. Kết quả là 2⁵.', 'Yes. Every factor is still 2; there are 3 + 2 = 5 of them. The answer is 2⁵.') },
              { text: q('Phải nhân hai số mũ thành 4⁶', 'The exponents should multiply: 4⁶'), feedback: q('Nhân số mũ cũng sai. Đếm thừa số chỉ có 3 + 2 = 5, và cơ số không đổi thành 4.', 'Multiplying the exponents is wrong too. There are only 3 + 2 = 5 factors, and the base does not become 4.') },
              { text: q('Minh đúng, vì 2 · 2 = 4', 'Minh is right: 2 · 2 = 4'), feedback: q('Viết thành (2 · 2 · 2) · (2 · 2) sẽ thấy chỉ có thừa số 2. Không có thừa số 4 nào cả.', 'Write it as (2 · 2 · 2) · (2 · 2): every factor is 2. There is no factor 4.') }
            ],
            explain: q('Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.', 'Multiplying powers with the same base: keep the base, add the exponents.') },

          { id: 'p-error-order', type: 'mcq', kind: 'find-error',
            prompt: q('Lan tính 2 · 3² = 6² = 36. Lan sai ở đâu?', 'Lan works out 2 · 3² = 6² = 36. What is wrong?'),
            options: [
              { text: q('Lan nhân 2 · 3 trước khi tính 3²', 'Lan did 2 · 3 before 3²'), correct: true, feedback: q('Đúng. Luỹ thừa làm trước phép nhân: 3² = 9, rồi 2 · 9 = 18.', 'Yes. The power comes before multiplying: 3² = 9, then 2 · 9 = 18.') },
              { text: q('Lan đúng, vì làm từ trái sang phải', 'Lan is right: she went left to right'), feedback: q('Từ trái sang phải chỉ dùng khi các phép cùng mức. Luỹ thừa ở mức cao hơn phép nhân.', 'Left to right is only for operations at the same level. A power is above multiplying.') },
              { text: q('Lan sai vì 3² = 6', 'Lan is wrong because 3² = 6'), feedback: q('3² = 3 · 3 = 9, không phải 6. Lỗi của Lan là nhân 2 · 3 trước.', '3² = 3 · 3 = 9, not 6. Lan\'s mistake is doing 2 · 3 first.') }
            ],
            explain: q('Số mũ chỉ gắn với số ngay dưới nó. Muốn bình phương cả tích phải có ngoặc: (2 · 3)².', 'The exponent belongs to the number right under it. To square a product you need brackets: (2 · 3)².') },

          { id: 'p-brackets', type: 'mcq', kind: 'what-if',
            prompt: q('Muốn 3 + 2 · 5 có giá trị 25, con đặt ngoặc thế nào?', 'To make 3 + 2 · 5 equal 25, where do you put brackets?'),
            options: [
              { text: q('(3 + 2) · 5', '(3 + 2) · 5'), correct: true, feedback: q('Đúng. Có ngoặc thì cộng trước: 5 · 5 = 25.', 'Right. With brackets the addition comes first: 5 · 5 = 25.') },
              { text: q('3 + (2 · 5)', '3 + (2 · 5)'), feedback: q('Ngoặc này bọc đúng phép nhân vốn đã làm trước, nên giá trị vẫn là 13.', 'These brackets go round the multiplication, which came first anyway, so the value is still 13.') },
              { text: q('Không cần ngoặc, tính từ trái sang', 'No brackets, just go left to right'), feedback: q('Không có ngoặc thì nhân trước cộng, nên ai tính đúng cũng ra 13.', 'Without brackets, multiplying comes before adding, so anyone who works it correctly gets 13.') }
            ],
            explain: q('Muốn làm phép cộng trước phép nhân thì phải đặt phép cộng trong ngoặc.', 'To add before multiplying, put the addition in brackets.') },

          { id: 'p-exp-up', type: 'mcq', kind: 'what-if',
            prompt: q('Biết 2⁵ = 32. Nếu tăng số mũ thêm 1, thành 2⁶, thì giá trị thế nào?', '2⁵ = 32. If the exponent goes up by 1, to 2⁶, what happens to the value?'),
            options: [
              { text: q('Gấp đôi, thành 64', 'It doubles to 64'), correct: true, feedback: q('Đúng rồi. Thêm 1 vào số mũ là nhân thêm một thừa số 2: 32 · 2 = 64.', 'Right. One more in the exponent is one more factor 2: 32 · 2 = 64.') },
              { text: q('Tăng thêm 1 đơn vị, thành 33', 'It goes up by 1, to 33'), feedback: q('Số mũ tăng 1 không làm giá trị tăng 1. Nó thêm một thừa số 2, như máy nhân đôi.', 'Adding 1 to the exponent does not add 1 to the value. It adds one more factor 2, like the doubling machine.') },
              { text: q('Thêm một số 2, thành 34', 'It gains a 2, becoming 34'), feedback: q('Thêm một thừa số 2 là nhân với 2, không phải cộng 2.', 'One more factor 2 means times 2, not plus 2.') }
            ],
            explain: q('aⁿ⁺¹ = aⁿ · a: tăng số mũ thêm 1 là nhân thêm cơ số một lần nữa.', 'aⁿ⁺¹ = aⁿ · a: one more in the exponent means multiplying by the base once more.') },

          { id: 'p-name', type: 'mcq', kind: 'explain',
            prompt: q('Trong luỹ thừa 5³, số 5 gọi là gì?', 'In the power 5³, what is the 5 called?'),
            options: [
              { text: q('cơ số', 'the base'), correct: true, feedback: q('Chính xác. 5 là thừa số được nhân lặp lại; 5³ = 5 · 5 · 5.', 'Exactly. 5 is the factor that repeats: 5³ = 5 · 5 · 5.') },
              { text: q('số mũ', 'the exponent'), feedback: q('Số mũ là số 3 nhỏ ở trên, cho biết có 3 thừa số.', 'The exponent is the small 3 at the top: it says there are 3 factors.') },
              { text: q('luỹ thừa', 'the power'), feedback: q('Luỹ thừa là cả 5³. Số 5 chỉ là một phần của nó.', 'The power is the whole 5³. The 5 is only one part of it.') }
            ],
            explain: q('aⁿ: a là cơ số, n là số mũ, cả aⁿ là một luỹ thừa.', 'aⁿ: a is the base, n is the exponent, and aⁿ as a whole is a power.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Biểu thức nào bằng 2⁶, biểu thức nào không?', 'Which expressions equal 2⁶, and which do not?'),
            buckets: [ { id: 'same', label: q('Bằng 2⁶', 'Equal to 2⁶') }, { id: 'diff', label: q('Khác 2⁶', 'Not equal to 2⁶') } ],
            items: [
              { text: q('2³ · 2³', '2³ · 2³'), bucket: 'same', feedback: q('3 + 3 = 6 thừa số 2.', '3 + 3 = 6 factors of 2.') },
              { text: q('2⁸ : 2²', '2⁸ : 2²'), bucket: 'same', feedback: q('8 − 2 = 6, nên bằng 2⁶.', '8 − 2 = 6, so it is 2⁶.') },
              { text: q('2 · 2 · 2 · 2 · 2 · 2', '2 · 2 · 2 · 2 · 2 · 2'), bucket: 'same', feedback: q('Đếm được đúng 6 thừa số 2.', 'Exactly 6 factors of 2.') },
              { text: q('64', '64'), bucket: 'same', feedback: q('Nhân đôi 6 lần: 2, 4, 8, 16, 32, 64.', 'Double 6 times: 2, 4, 8, 16, 32, 64.') },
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
            wrongFeedback: q('Nhớ các bậc: trong ngoặc, luỹ thừa, nhân chia, rồi mới cộng trừ.', 'Remember the steps: brackets, powers, multiply and divide, then add and subtract.'),
            explain: q('4 + (6 − 2)² : 8 = 4 + 4² : 8 = 4 + 16 : 8 = 4 + 2 = 6.', '4 + (6 − 2)² : 8 = 4 + 4² : 8 = 4 + 16 : 8 = 4 + 2 = 6.') },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            prompt: q('Tính giá trị của biểu thức 3 + 4 · 2³.', 'Work out 3 + 4 · 2³.'),
            answer: 35, tolerance: 0,
            commonErrors: [
              { value: 56, feedback: q('Con cộng 3 + 4 trước rồi nhân với 8. Cộng phải để sau cùng.', 'You added 3 + 4 first, then multiplied by 8. Adding comes last.') },
              { value: 27, feedback: q('2³ không phải 6. 2³ = 2 · 2 · 2 = 8.', '2³ is not 6. 2³ = 2 · 2 · 2 = 8.') },
              { value: 515, feedback: q('Con đã lập phương cả 4 · 2 = 8, ra 512. Số mũ chỉ gắn với số 2.', 'You cubed 4 · 2 = 8 and got 512. The exponent belongs only to the 2.') }
            ],
            wrongFeedback: q('Làm luỹ thừa trước: 2³ = 8. Rồi nhân: 4 · 8. Cuối cùng mới cộng 3.', 'Power first: 2³ = 8. Then multiply: 4 · 8. Add the 3 last.'),
            explain: q('3 + 4 · 2³ = 3 + 4 · 8 = 3 + 32 = 35.', '3 + 4 · 2³ = 3 + 4 · 8 = 3 + 32 = 35.') }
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
              { value: 39, feedback: q('39 là tổng cả ba lượt: 3 + 9 + 27. Đề chỉ hỏi lượt thứ ba.', '39 is all three rounds together: 3 + 9 + 27. The question asks only about the third round.') },
              { value: 6, feedback: q('Mỗi lượt không chỉ thêm 3 người. Số người được kể nhân 3 sau mỗi lượt.', 'Each round does not just add 3 people. The number triples every round.') }
            ],
            wrongFeedback: q('Lượt 1: 3 bạn. Lượt 2: 3 · 3 bạn. Lượt 3: 3 · 3 · 3 bạn.', 'Round 1: 3. Round 2: 3 · 3. Round 3: 3 · 3 · 3.'),
            explain: q('Lượt thứ ba có 3³ = 27 bạn mới.', 'The third round reaches 3³ = 27 new friends.') },

          { id: 'a-cakes', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ mua 2 hộp bánh, mỗi hộp 6 cái, và thêm 4 cái bánh lẻ. Biểu thức nào cho đúng số bánh?', 'Mum buys 2 boxes of 6 cakes and 4 single cakes. Which expression gives the number of cakes?'),
            options: [
              { text: q('4 + 2 · 6', '4 + 2 · 6'), correct: true, feedback: q('Đúng. Nhân trước: 2 · 6 = 12 cái trong hộp, cộng 4 cái lẻ là 16 cái.', 'Right. Multiply first: 2 · 6 = 12 in the boxes, plus 4 singles makes 16.') },
              { text: q('(4 + 2) · 6', '(4 + 2) · 6'), feedback: q('Biểu thức này tính 6 hộp, mỗi hộp 6 cái: 36 cái. Mẹ chỉ mua 2 hộp.', 'This counts 6 boxes of 6: 36 cakes. Mum bought only 2 boxes.') },
              { text: q('4 · 2 + 6', '4 · 2 + 6'), feedback: q('Biểu thức này nhân 4 cái lẻ với 2 hộp, ra 14 cái. Phải nhân 2 với 6.', 'This multiplies the 4 singles by the 2 boxes: 14. You must multiply 2 by 6.') }
            ],
            explain: q('Không cần ngoặc: nhân làm trước cộng, đúng như ý bài toán.', 'No brackets needed: multiplying comes before adding, just as the story needs.') },

          { id: 'a-million', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối số một triệu lớp 4 với luỹ thừa của 10 lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 4: Một triệu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 4: One million</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1 000 000 (6 chữ số 0)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">1 000 000 (six zeros)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">10 × 10 × 10 × 10 × 10 × 10</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Six factors of 10</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Luỹ thừa của 10</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Power of 10</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">10⁶</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Số mũ bằng số chữ số 0</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Exponent equals zero count</text></g></svg>", alt: {"vi":"Số 1 000 000 có 6 chữ số 0 nên viết gọn bằng luỹ thừa cơ số 10 là 10⁶.","en":"1 000 000 has six zeros, so as a power of 10 it is written 10⁶."} },
            prompt: q('Ở lớp 4 con đã gặp số một triệu: 1 000 000. Viết số đó thành luỹ thừa của 10 thế nào?', 'In grade 4 you met one million: 1 000 000. How do you write it as a power of 10?'),
            options: [
              { text: q('10⁶', '10⁶'), correct: true, feedback: q('Chính xác. Một triệu có 6 chữ số 0, tức 6 thừa số 10.', 'Exactly. One million has 6 zeros: 6 factors of 10.') },
              { text: q('10⁷', '10⁷'), feedback: q('Con đã đếm cả chữ số 1. Số mũ chỉ bằng số chữ số 0.', 'You counted the 1 as well. The exponent equals only the number of zeros.') },
              { text: q('10 · 6', '10 · 6'), feedback: q('10 · 6 = 60. Phải là 6 thừa số 10 nhân với nhau.', '10 · 6 = 60. You need 6 factors of 10 multiplied together.') }
            ],
            explain: q('10ⁿ là chữ số 1 theo sau bởi n chữ số 0.', '10ⁿ is a 1 followed by n zeros.') },

          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Một mảnh vườn hình vuông có cạnh 7 m. Diện tích mảnh vườn là bao nhiêu?', 'A square garden has sides of 7 m. What is its area?'),
            options: [
              { text: q('49 m²', '49 m²'), correct: true, feedback: q('Đúng. Diện tích hình vuông là cạnh nhân cạnh: 7² = 7 · 7 = 49.', 'Yes. The area of a square is side times side: 7² = 7 · 7 = 49.') },
              { text: q('14 m²', '14 m²'), feedback: q('14 là 7 · 2. Bình phương là 7 · 7, không phải nhân với 2.', '14 is 7 · 2. Squaring is 7 · 7, not times 2.') },
              { text: q('28 m²', '28 m²'), feedback: q('28 m là chu vi, tức 4 cạnh cộng lại. Diện tích là 7².', '28 m is the perimeter, the 4 sides added. The area is 7².') }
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
          { id: 'squared-name', front: q('Vì sao 3² gọi là “3 bình phương”?', 'Why is 3² called “3 squared”?'),
            back: q('3² là số ô của hình vuông cạnh 3, gồm 9 ô.', '3² is the number of unit squares in a square of side 3: 9.') },
          { id: 'mul-rule', front: q('2³ · 2⁴ bằng luỹ thừa nào? Vì sao?', '2³ · 2⁴ equals which power? Why?'),
            back: q('2⁷, vì có 3 + 4 = 7 thừa số 2.', '2⁷, because there are 3 + 4 = 7 factors of 2.') },
          { id: 'zero-exp', front: q('Vì sao người ta quy ước a⁰ = 1?', 'Why do we agree that a⁰ = 1?'),
            back: q('aⁿ : aⁿ = 1, mà theo quy tắc chia lại bằng aⁿ⁻ⁿ = a⁰ (a ≠ 0).', 'aⁿ : aⁿ = 1, and the division rule gives aⁿ⁻ⁿ = a⁰ (a ≠ 0).') },
          { id: 'order-levels', front: q('Biểu thức không có ngoặc thì làm phép nào trước?', 'With no brackets, which operation comes first?'),
            back: q('Luỹ thừa, rồi nhân và chia, cuối cùng cộng và trừ.', 'Powers, then multiply and divide, then add and subtract.') },
          { id: 'left-right', front: q('Tính 100 : 5 · 2 thế nào? Cho biết vì sao.', 'How do you work out 100 : 5 · 2? Why?'),
            back: q('Chia và nhân cùng mức nên làm từ trái sang phải: 20 · 2 = 40.', 'Divide and multiply are at the same level, so go left to right: 20 · 2 = 40.') },
          { id: 'product-myth', front: q('2 · 3² có bằng 36 không?', 'Is 2 · 3² equal to 36?'),
            back: q('Không. Số mũ chỉ gắn với 3: 2 · 9 = 18. (2 · 3)² mới bằng 36.', 'No. The exponent belongs to the 3: 2 · 9 = 18. Only (2 · 3)² is 36.'),
            figure: { svg: picTwoWays, alt: q('2 · 3² = 18 và (2 · 3)² = 36.', '2 · 3² = 18 and (2 · 3)² = 36.') } },
          { id: 'ten-power', front: q('Vì sao 10³ = 1 000? Nối với bảng hàng ở lớp 4.', 'Why is 10³ = 1 000? Link it to the place-value table from grade 4.'),
            back: q('Ba thừa số 10 cho ba chữ số 0. Trong bảng hàng, mỗi hàng gấp 10 lần hàng bên phải nó.', 'Three factors of 10 give three zeros. In the place-value table each place is 10 times the one to its right.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
