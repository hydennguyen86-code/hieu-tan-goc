/* [Opus] m8-cubes - Hằng đẳng thức: lập phương của một tổng, lập phương của một hiệu, tổng và hiệu hai lập phương
 * (Toán 8 KNTT, Chương II, Bài 7 và Bài 8). Original text and figures; the textbook is used only for scope, order and terminology.
 * Every 3D picture is drawn by the widget model (KL.widgets['m8-cubes/cube-lab'].model.scene): one fixed isometric projection,
 * the same scale on the three axes, blocks sized exactly a and b units. Each block is <g class="box" data-k data-w data-d data-h>;
 * blocks with the unit cubes drawn also carry data-units = w·d·h. Dashed outlines: <g class="ghost">, the cut corner: <g class="cut">.
 * Colour code (same family as m8-identities): BLUE a³ / a², ORANGE a²b / ab, PURPLE ab², GREEN b³ / b², RED mistake / cut.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-cubes/cube-lab'].model, scene = M.scene;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', SLATE = '#475569';
  var KCOL = { a3: BLUE, a2b: ORANGE, ab2: PURPLE, b3: GREEN, 'slab-a2': BLUE, 'slab-ab': ORANGE, 'slab-b2': GREEN };

  function r1(v) { return Math.round(v * 10) / 10; }
  /** One-language label (numbers and formulas read the same in both languages). parts: string or [[text, colour], ...] */
  function F(x, y, parts, color, size, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
  function grid(list) { return list.map(function (b) { var c = M.shift([b], 0, 0, 0)[0]; c.grid = true; return c; }); }
  /**
   * Measure bar along a 3D edge from p0 in direction axis (unit vector), cut into segs [[length, label, colour]],
   * moved off the edge by off = [dx, dy] screen pixels; labels a further lab = [dx, dy] pixels away.
   */
  function bar(sc, p0, axis, segs, off, lab, size) {
    var s = '', t = 0;
    function at(k) { return sc.P(p0[0] + axis[0] * k, p0[1] + axis[1] * k, p0[2] + axis[2] * k); }
    segs.forEach(function (g) {
      var A = at(t), B = at(t + g[0]), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), k = 3 / L, col = g[2] || MUTED;
      s += '<line class="bar" x1="' + r1(A[0] + dx * k + off[0]) + '" y1="' + r1(A[1] + dy * k + off[1]) + '" x2="' + r1(B[0] - dx * k + off[0]) + '" y2="' + r1(B[1] - dy * k + off[1]) +
        '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
      if (g[1]) s += F(r1((A[0] + B[0]) / 2 + off[0] + lab[0]), r1((A[1] + B[1]) / 2 + off[1] + lab[1] + (size || 18) * 0.35), g[1], col, size || 18);
      t += g[0];
    });
    return s;
  }
  /* the three visible edges of the cube [0, s]³ that carry measure bars: bottom-left (x), bottom-right (y), left (z) */
  function cubeBars(sc, s, segsX, segsY, segsZ, size, drop) {   // drop: extra px moving the x / y labels down and out, clear of their bars
    var d = drop || 0;
    return bar(sc, [0, s, 0], [1, 0, 0], segsX, [-6, 4], [-10 - d, 9 + d], size) +
      bar(sc, [s, 0, 0], [0, 1, 0], segsY, [6, 4], [10 + d, 9 + d], size) +
      bar(sc, [0, s, 0], [0, 0, 1], segsZ, [-9, 0], [-12, 0], size);
  }
  /** centre-bottom of a group of boxes on screen, for a label under it */
  function under(sc, boxes, dy) { var b = M.bounds(boxes), p = sc.px((b.minX + b.maxX) / 2, b.maxY); return [p[0], r1(p[1] + (dy || 24))]; }
  function topOf(sc, b, name, size) {
    var p = sc.P(b.x + b.w / 2, b.y + b.d / 2, b.z + b.h);
    return F(p[0], r1(p[1] + (size || 18) * 0.35), name, KCOL[b.k] || SLATE, size || 18);
  }

  var SA = 3, SB = 2;   // the symbolic pictures: a = 3, b = 2 units
  var plusParts = M.cubeParts(SA, SB);

  /* ---------- hook: 8 small cubes (side 2) inside the dashed outline of a cube of side 3 ---------- */
  var figHook = (function () {
    var sc = scene([{ k: 'a3', x: 0, y: 0, z: 0, w: 2, d: 2, h: 2, grid: true }, { ghost: true, x: 0, y: 0, z: 0, w: 3, d: 3, h: 3 }], { x: 30, y: 22, w: 190, h: 176 });
    return card(sc.svg + F(sc.P(1, 2, 0)[0] - 52, sc.P(1, 2, 0)[1] + 8, '2', BLUE, 20) + F(sc.P(3, 1.5, 0)[0] + 18, sc.P(3, 1.5, 0)[1] + 18, '3', SLATE, 20) +
      T(300, 70, 'đang có 8 khối', '8 cubes now', { size: 21, weight: 800, fill: BLUE }) +
      T(300, 124, 'cạnh 2 → cạnh 3', 'side 2 → side 3', { size: 21, weight: 800, fill: INK }) +
      T(300, 180, 'thêm ? khối', '? more cubes', { size: 24, weight: 800, fill: PURPLE }), 220);
  })();

  /* ---------- chain A: (a + b)³ = a³ + 3a²b + 3ab² + b³ ---------- */
  var picCube = (function () {
    var sc = scene(plusParts.pieces, { x: 52, y: 18, w: 176, h: 168 }), s = SA + SB;
    return card(sc.svg + cubeBars(sc, s, [[SA, 'a', BLUE], [SB, 'b', ORANGE]], [[SA, 'a', BLUE], [SB, 'b', ORANGE]], [[SB, 'b', ORANGE], [SA, 'a', BLUE]]) +
      F(316, 92, '(a + b)³', INK, 30) + T(316, 140, 'cạnh a + b', 'side a + b', { size: 21, weight: 800, fill: INK }), 220);
  })();
  var picLayers = (function () {
    var list = M.layersApart(SA, SB, 0), sc = scene(list, { x: 30, y: 14, w: 340, h: 124 });
    var top = list.filter(function (p) { return p.layer === 'top'; }), bot = list.filter(function (p) { return p.layer === 'bottom'; });
    var u1 = under(sc, top, 26), u2 = under(sc, bot, 26), s = '';
    /* thickness bars on the left vertical edge of each layer */
    var tx = top.reduce(function (m, p) { return Math.min(m, p.x); }, 99), ty = top.reduce(function (m, p) { return Math.max(m, p.y + p.d); }, -99);
    var bx = bot.reduce(function (m, p) { return Math.min(m, p.x); }, 99), by = bot.reduce(function (m, p) { return Math.max(m, p.y + p.d); }, -99);
    s += bar(sc, [tx, ty, 0], [0, 0, 1], [[SA, 'a', BLUE]], [-8, 0], [-11, 0]) + bar(sc, [bx, by, 0], [0, 0, 1], [[SB, 'b', ORANGE]], [-8, 0], [-11, 0]);
    s += F(u1[0], u1[1], [['a', BLUE], ['(a + b)²', INK]], INK, 21) + F(u2[0], u2[1], [['b', ORANGE], ['(a + b)²', INK]], INK, 21);
    s += F(200, 204, [['(a + b)³ = ', INK], ['a', BLUE], ['(a + b)² + ', INK], ['b', ORANGE], ['(a + b)²', INK]], INK, 20);
    return card(sc.svg + s, 220);
  })();
  function eight(a, b, labels, rect, withGrid) {
    var gp = M.grouped(a, b, 1.1, 0.5), boxes = withGrid ? grid(gp.boxes) : gp.boxes, sc = scene(boxes, rect), s = sc.svg;
    gp.groups.forEach(function (g, i) { var p = under(sc, g.boxes, 24); s += F(p[0], p[1], labels[i], KCOL[g.k], 20); });
    return s;
  }
  var picEight = card(eight(SA, SB, ['a³', '3 · a²b', '3 · ab²', 'b³'], { x: 18, y: 12, w: 364, h: 146 }) +
    F(200, 208, [['a³', BLUE], [' + ', INK], ['3a²b', ORANGE], [' + ', INK], ['3ab²', PURPLE], [' + ', INK], ['b³', GREEN]], INK, 22), 220);
  var picCount = card(eight(2, 1, ['8', '3 · 4', '3 · 2', '1'], { x: 30, y: 12, w: 340, h: 118 }, true) +
    F(200, 204, [['8', BLUE], [' + ', INK], ['12', ORANGE], [' + ', INK], ['6', PURPLE], [' + ', INK], ['1', GREEN], [' = 27 = 3³', INK]], INK, 24), 220);
  var picMulPlus = card(
    F(200, 42, '(a + b)³ = (a + b)(a² + 2ab + b²)', INK, 20) +
    F(40, 92, 'a ·', BLUE, 20, 'start') + F(130, 92, 'a³', BLUE, 22) + F(208, 92, '+ 2a²b', ORANGE, 22) + F(296, 92, '+ ab²', PURPLE, 22) +
    F(40, 132, 'b ·', ORANGE, 20, 'start') + F(208, 132, '+ a²b', ORANGE, 22) + F(296, 132, '+ 2ab²', PURPLE, 22) + F(368, 132, '+ b³', GREEN, 22) +
    '<line x1="40" y1="148" x2="384" y2="148" stroke="' + MUTED + '" stroke-width="2"/>' +
    F(200, 194, [['= ', INK], ['a³', BLUE], [' + ', INK], ['3a²b', ORANGE], [' + ', INK], ['3ab²', PURPLE], [' + ', INK], ['b³', GREEN]], INK, 24), 220);

  /* ---------- chain B: (a − b)³, the signs alternate ---------- */
  /* the four kinds of block, same scale, with the sign in front of each term of (a − b)³ */
  function signChips(y0, signs, labels, u) {
    var kinds = [['a3', SA, SA, SA], ['a2b', SA, SA, SB], ['ab2', SA, SB, SB], ['b3', SB, SB, SB]], s = '';
    kinds.forEach(function (k, i) {
      var cx = 76 + i * 90, sc = scene([{ k: k[0], x: 0, y: 0, z: 0, w: k[1], d: k[2], h: k[3] }], { x: cx - 36, y: y0, w: 72, h: 76 }, { u: u, valign: 'bottom' });
      s += sc.svg;
      if (signs) s += F(cx - 46, y0 + 50, signs[i], signs[i] === '−' ? RED : GREEN, 34);
      s += F(cx, y0 + 104, labels[i], KCOL[k[0]], 20);
    });
    return s;
  }
  var picSigns = card(F(200, 36, '(a − b)³ = (a + (−b))³', INK, 24) + signChips(50, ['+', '−', '+', '−'], ['a³', '3a²b', '3ab²', 'b³'], 10) +
    F(200, 206, [['a³', BLUE], [' − ', RED], ['3a²b', ORANGE], [' + ', GREEN], ['3ab²', PURPLE], [' − ', RED], ['b³', GREEN]], INK, 24), 220);
  var picPowers = card(
    F(92, 62, '(−b)¹ = ', INK, 26) + F(172, 62, '−b', RED, 28, 'start') +
    F(92, 116, '(−b)² = ', INK, 26) + F(172, 116, '+b²', GREEN, 28, 'start') +
    F(92, 170, '(−b)³ = ', INK, 26) + F(172, 170, '−b³', RED, 28, 'start') +
    T(310, 61, 'mũ lẻ: dấu −', 'odd power: minus', { size: 19, weight: 800, fill: RED }) +
    T(310, 115, 'mũ chẵn: dấu +', 'even power: plus', { size: 19, weight: 800, fill: GREEN }) +
    T(310, 169, 'mũ lẻ: dấu −', 'odd power: minus', { size: 19, weight: 800, fill: RED }), 220);
  var picMinusNum = (function () {
    var sc = scene([{ k: 'a3', x: 0, y: 0, z: 0, w: 2, d: 2, h: 2, grid: true }], { x: 26, y: 40, w: 120, h: 120 });
    return card(sc.svg + F(86, 192, '2³ = 8', BLUE, 22) +
      F(282, 54, '(3 − 1)³ = 8', INK, 24) + F(282, 104, [['27', BLUE], [' − ', RED], ['27', ORANGE], [' + ', GREEN], ['9', PURPLE], [' − ', RED], ['1', GREEN]], INK, 24) +
      F(282, 140, '= 8', GREEN, 24) + F(266, 196, '27 − 1 = 26', RED, 22) + cross(342, 180), 220);
  })();

  /* ---------- chain C: a³ − b³ = (a − b)(a² + ab + b²), drawn with a = 5, b = 2 ---------- */
  var DA = 5, DB = 2, dParts = M.diffParts(DA, DB, 1.1);
  function wholeNotched(dp, withGrid) {
    return dp.slabs.map(function (p) { var c = M.shift([p], 0, 0, 0)[0]; c.k = 'whole'; c.thin = !withGrid; c.grid = !!withGrid; return c; }).concat([dp.cut]);
  }
  var picCorner = (function () {
    var sc = scene(wholeNotched(dParts), { x: 44, y: 22, w: 180, h: 166 });
    return card(sc.svg + cubeBars(sc, DA, [[DA, 'a', BLUE]], [[DB, 'b', RED], [DA - DB, '', MUTED]], [[DA, 'a', BLUE]]) +
      F(318, 90, 'a³ − b³', INK, 30) + T(318, 140, 'bỏ góc b³', 'corner b³ cut off', { size: 21, weight: 800, fill: RED }), 220);
  })();
  var picSlabs = (function () {
    var sc = scene(dParts.apart, { x: 40, y: 16, w: 190, h: 172 }), c = DA - DB, s = sc.svg;
    /* the edge a − b of each slab, drawn thick in red */
    function edge(p, q) { var A = sc.P(p[0], p[1], p[2]), B = sc.P(q[0], q[1], q[2]); return '<line class="edge-c" x1="' + A[0] + '" y1="' + A[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
    var s1 = dParts.apart[0], s2 = dParts.apart[1], s3 = dParts.apart[2];
    s += edge([0, s1.d, 0], [0, s1.d, c]) + edge([s2.x, s2.y + s2.d, s2.z + s2.h], [s2.x + c, s2.y + s2.d, s2.z + s2.h]) + edge([s3.x + s3.w, s3.y, s3.z + s3.h], [s3.x + s3.w, s3.y + c, s3.z + s3.h]);
    return card(s + T(316, 80, '3 tấm', '3 slabs', { size: 24, weight: 800, fill: INK }) + T(316, 136, 'mỗi tấm dày', 'each one is', { size: 20, weight: 800, fill: INK }) +
      F(316, 190, 'a − b', RED, 26), 220);
  })();
  var picFlat = (function () {
    var sc = scene(dParts.flat, { x: 40, y: 14, w: 330, h: 130 }), s = sc.svg;
    dParts.flat.forEach(function (p, i) { s += topOf(sc, p, ['a²', 'ab', 'b²'][i], 20); });
    s += bar(sc, [0, DA, 0], [0, 0, 1], [[DA - DB, 'a − b', RED]], [-8, 0], [-30, 0], 18);
    s += F(200, 192, [['(a − b)(', INK], ['a²', BLUE], [' + ', INK], ['ab', ORANGE], [' + ', INK], ['b²', GREEN], [')', INK]], INK, 26);
    return card(s, 220);
  })();
  var picDiffNum = (function () {
    var dp = M.diffParts(3, 1, 0.8), list = grid(M.row(dp.flat, 1.4)), sc = scene(list, { x: 40, y: 12, w: 320, h: 118 }), s = sc.svg, yl = sc.px(0, sc.b.maxY)[1] + 26;
    list.forEach(function (p, i) { var q = under(sc, [p], 22); s += F(q[0], yl, ['2 · 9', '2 · 3', '2 · 1'][i], KCOL[p.k], 20); });
    s += F(200, 196, [['18', BLUE], [' + ', INK], ['6', ORANGE], [' + ', INK], ['2', GREEN], [' = 26 = 27 − 1', INK]], INK, 24);
    return card(s, 220);
  })();

  /* ---------- chain D: a³ + b³ = (a + b)(a² − ab + b²) ---------- */
  var sParts = M.sumParts(SA, SB);
  var picSumKeep = (function () {
    var sc = scene(sParts.keep.concat([sParts.outline]), { x: 40, y: 20, w: 170, h: 170 }), s = sc.svg;
    sParts.keep.forEach(function (p) { s += topOf(sc, p, p.k === 'a3' ? 'a³' : 'b³', 20); });
    return card(s + F(306, 60, 'a³ + b³', INK, 28) + F(306, 108, '= (a + b)³', INK, 22) + F(306, 146, [['− 3a²b', ORANGE]], INK, 22) +
      F(306, 184, [['− 3ab²', PURPLE]], INK, 22), 220);
  })();
  var picSumAlg = card(
    F(200, 44, [['3a²b + 3ab²', ORANGE], [' = 3ab(a + b)', INK]], INK, 22) +
    F(200, 96, 'a³ + b³ = (a + b)³ − 3ab(a + b)', INK, 20) +
    F(200, 142, '= (a + b)[(a + b)² − 3ab]', INK, 20) +
    F(200, 194, [['= (a + b)(', INK], ['a² − ab + b²', GREEN], [')', INK]], INK, 24), 220);
  var picSumMul = card(
    F(200, 40, '(a + b)(a² − ab + b²)', INK, 24) +
    F(40, 96, 'a ·', BLUE, 20, 'start') + F(120, 96, 'a³', BLUE, 24) + F(204, 96, '− a²b', ORANGE, 24) + F(290, 96, '+ ab²', PURPLE, 24) +
    F(40, 140, 'b ·', ORANGE, 20, 'start') + F(204, 140, '+ a²b', ORANGE, 24) + F(290, 140, '− ab²', PURPLE, 24) + F(362, 140, '+ b³', GREEN, 24) +
    '<path d="M172,148 L236,76 M258,148 L322,76" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' +
    F(200, 196, [['= ', INK], ['a³', BLUE], [' + ', INK], ['b³', GREEN]], INK, 30), 220);
  var picSumNum = card(
    F(200, 46, '2³ + 1³ = 8 + 1 = 9', INK, 24) +
    F(200, 104, [['(2 + 1)(', INK], ['4 − 2 + 1', GREEN], [') = 3 · 3 = 9', INK]], INK, 24) +
    F(184, 172, '(2 + 1)(2 − 1)² = 3', RED, 22) + cross(330, 156), 220);

  /* ---------- chain E: mental maths ---------- */
  function mentalCard(head, terms, subs, res) {
    var xs = [64, 160, 256, 346], cols = [BLUE, ORANGE, PURPLE, GREEN], s = F(200, 48, head, INK, 26);
    terms.forEach(function (t, i) { s += F(xs[i], 112, t, cols[i], 26) + F(xs[i], 146, subs[i], MUTED, 18); });
    return card(s + F(200, 198, res, GREEN, 30), 220);
  }
  var pic11 = mentalCard('11³ = (10 + 1)³', ['1 000', '+ 300', '+ 30', '+ 1'], ['10³', '3 · 10²', '3 · 10', '1³'], '= 1 331');
  var pic9 = mentalCard('9³ = (10 − 1)³', ['1 000', '− 300', '+ 30', '− 1'], ['10³', '3 · 10²', '3 · 10', '1³'], '= 729');
  var pic99 = card(F(200, 44, '99³ = (100 − 1)³', INK, 26) +
    F(120, 100, '1 000 000', BLUE, 24) + F(290, 100, '− 30 000', ORANGE, 24) + F(120, 146, '+ 300', PURPLE, 24) + F(290, 146, '− 1', GREEN, 24) +
    F(200, 198, '= 970 299', GREEN, 30), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 640" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="640" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="225" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M180,92 L122,110"/><path d="M300,92 L358,110"/><path d="M200,92 L122,345"/><path d="M280,92 L358,345"/></g>';
    s += '<rect x="110" y="10" width="260" height="82" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 44, 'LẬP PHƯƠNG', 'CUBES', { size: 24, weight: 800, fill: '#4c1d95' });
    /* (a + b)³: the cube of 8 blocks */
    var sc1 = scene(plusParts.pieces, { x: 50, y: 120, w: 145, h: 126 });
    s += cell(10, 110, BLUE) + sc1.svg + F(122, 278, '(a + b)³ = a³ + 3a²b', INK, 18) + F(122, 304, '+ 3ab² + b³', INK, 18);
    /* (a − b)³: signs + − + − */
    s += cell(245, 110, RED) + F(358, 176, [['+', GREEN], ['  −  ', RED], ['+', GREEN], ['  −', RED]], INK, 44) +
      F(358, 222, [['a³', BLUE], ['  ', INK], ['a²b', ORANGE], ['  ', INK], ['ab²', PURPLE], ['  ', INK], ['b³', GREEN]], INK, 20) +
      F(358, 278, '(a − b)³ = a³ − 3a²b', INK, 18) + F(358, 304, '+ 3ab² − b³', INK, 18);
    /* a³ − b³: three slabs laid flat */
    var sc3 = scene(dParts.flat, { x: 24, y: 362, w: 196, h: 92 });
    s += cell(10, 345, GREEN) + sc3.svg + F(122, 498, 'a³ − b³', INK, 20) + F(122, 526, '= (a − b)', INK, 18) + F(122, 554, '(a² + ab + b²)', INK, 18);
    /* a³ + b³: two opposite corners of the cube */
    var sc4 = scene(sParts.keep.concat([sParts.outline]), { x: 300, y: 358, w: 116, h: 110 });
    s += cell(245, 345, ORANGE) + sc4.svg + F(358, 498, 'a³ + b³', INK, 20) + F(358, 526, '= (a + b)', INK, 18) + F(358, 554, '(a² − ab + b²)', INK, 18);
    s += '<rect x="40" y="584" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' + cross(60, 598) +
      F(256, 616, '(a + b)³ ≠ a³ + b³', RED, 22);
    return s + '</svg>';
  })();

  /* ---------- key points ---------- */
  var kpPlus = (function () {
    var sc = scene(plusParts.pieces, { x: 24, y: 24, w: 150, h: 172 });
    return card(sc.svg + F(290, 70, '(a + b)³', INK, 26) + F(290, 118, [['= ', INK], ['a³', BLUE], [' + ', INK], ['3a²b', ORANGE]], INK, 22) +
      F(290, 160, [['+ ', INK], ['3ab²', PURPLE], [' + ', INK], ['b³', GREEN]], INK, 22), 220);
  })();
  var kpMinus = card(F(200, 36, '(a − b)³', INK, 24) + signChips(48, ['+', '−', '+', '−'], ['a³', '3a²b', '3ab²', 'b³'], 10) +
    F(200, 206, [['a³', BLUE], [' − ', RED], ['3a²b', ORANGE], [' + ', GREEN], ['3ab²', PURPLE], [' − ', RED], ['b³', GREEN]], INK, 24), 220);
  var kpDiff = (function () {
    var sc = scene(dParts.flat, { x: 40, y: 18, w: 320, h: 110 }), s = sc.svg;
    dParts.flat.forEach(function (p, i) { s += topOf(sc, p, ['a²', 'ab', 'b²'][i], 18); });
    return card(s + F(200, 184, [['a³ − b³ = (a − b)(', INK], ['a²', BLUE], [' + ', INK], ['ab', ORANGE], [' + ', INK], ['b²', GREEN], [')', INK]], INK, 22), 220);
  })();
  var kpSum = (function () {
    var sc = scene(sParts.keep.concat([sParts.outline]), { x: 30, y: 30, w: 140, h: 150 });
    return card(sc.svg + F(290, 84, 'a³ + b³', INK, 28) + F(290, 136, '= (a + b)', INK, 22) + F(290, 172, [['(', INK], ['a² − ab + b²', GREEN], [')', INK]], INK, 22), 220);
  })();
  var kpMental = card(F(200, 62, '11³ = 1 000 + 300 + 30 + 1', INK, 22) + F(200, 118, '9³ = 1 000 − 300 + 30 − 1', INK, 22) +
    F(200, 174, '99³ = 970 299', INK, 22), 220);
  var kpTrap = card(F(170, 74, '(a + b)³ = a³ + b³', RED, 26) + cross(322, 54) +
    F(170, 160, 'a² − ab + b² = (a − b)²', RED, 24) + cross(340, 140), 220);

  /* ---------- apply ---------- */
  /* a wooden cube of 10 cm, every edge 1 cm longer: the cube (10 + 1)³ in its 8 blocks, 1 cm = 1 unit */
  var figShell = (function () {
    var sc = scene(M.cubeParts(10, 1).pieces, { x: 40, y: 26, w: 190, h: 170 });
    return card(sc.svg + cubeBars(sc, 11, [[10, '10 cm', BLUE], [1, '', ORANGE]], [[10, '10 cm', BLUE], [1, '', ORANGE]], [[1, '', ORANGE], [10, '', BLUE]], 18, 10) +
      T(322, 62, 'thêm 1 cm', '1 cm more', { size: 20, weight: 800, fill: ORANGE }) + T(322, 116, 'mỗi cạnh', 'on each edge', { size: 20, weight: 800, fill: ORANGE }) +
      F(322, 178, '+ ? cm³', INK, 26), 240);
  })();
  /* a 4 × 4 × 4 block of small cubes with the corner 2 × 2 × 2 taken away (unit cubes drawn) */
  var figRubik = (function () {
    var dp = M.diffParts(4, 2), sc = scene(wholeNotched(dp, true), { x: 40, y: 20, w: 180, h: 176 });
    return card(sc.svg + F(318, 76, '4 × 4 × 4', SLATE, 26) + T(318, 128, 'bỏ góc', 'corner taken away', { size: 20, weight: 800, fill: RED }) +
      F(318, 182, '2 × 2 × 2', RED, 26), 220);
  })();

  KL.registerLesson({
    id: 'm8-cubes',
    version: 4,
    minutes: 35,
    summary: { vi: 'Cắt khối lập phương thành 8 khối để thấy vì sao (a + b)³ không bằng a³ + b³, cùng tổng, hiệu hai lập phương và cách nhẩm 11³.', en: 'Why (a + b)³ is not a³ + b³: cut a cube into 8 blocks. Plus the sum and difference of two cubes, and working out 11³ in your head.' },

    terms: [
      { vi: 'lập phương', en: 'cube', note: { vi: 'a³ = a · a · a, là thể tích khối lập phương cạnh a', en: 'a³ = a · a · a, the volume of a cube with edge a' } },
      { vi: 'lập phương của một tổng', en: 'cube of a sum', note: { vi: '(a + b)³ = a³ + 3a²b + 3ab² + b³', en: '(a + b)³ = a³ + 3a²b + 3ab² + b³' } },
      { vi: 'lập phương của một hiệu', en: 'cube of a difference', note: { vi: '(a − b)³ = a³ − 3a²b + 3ab² − b³', en: '(a − b)³ = a³ − 3a²b + 3ab² − b³' } },
      { vi: 'tổng hai lập phương', en: 'sum of two cubes', note: { vi: 'a³ + b³ = (a + b)(a² − ab + b²)', en: 'a³ + b³ = (a + b)(a² − ab + b²)' } },
      { vi: 'hiệu hai lập phương', en: 'difference of two cubes', note: { vi: 'a³ − b³ = (a − b)(a² + ab + b²)', en: 'a³ − b³ = (a − b)(a² + ab + b²)' } },
      { vi: 'hằng đẳng thức', en: 'identity', note: { vi: 'đẳng thức mà hai vế luôn bằng nhau với mọi giá trị của biến', en: 'an equation whose two sides are equal for every value of the variables' } },
      { vi: 'khai triển', en: 'expand', note: { vi: 'viết một tích hay một luỹ thừa thành tổng các hạng tử', en: 'write a product or a power as a sum of terms' } },
      { vi: 'thể tích', en: 'volume' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tổng và hiệu hai lập phương kèm ví dụ dễ hiểu', en: 'Sum and difference of two cubes with examples' },
        url: 'https://www.youtube.com/watch?v=P0Uvvz1-8Io' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khai triển lập phương của một tổng từng bước', en: 'Expanding the cube of a sum step by step' },
        url: 'https://www.youtube.com/watch?v=TUTUTvdfQpM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khai triển lập phương của một hiệu và lưu ý dấu', en: 'Expanding the cube of a difference and signs' },
        url: 'https://www.youtube.com/watch?v=LayJmSiA468' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chứng minh (a + b)³ bằng khối hộp (tiếng Anh)', en: 'A visual proof of (a + b)³ with blocks' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('(a+b)^3 visual proof cube blocks') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hiệu hai lập phương bằng hình (tiếng Anh)', en: 'Difference of two cubes, shown with a picture' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('difference of two cubes visual proof') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Minh có 8 khối gỗ nhỏ, ghép thành một khối lập phương cạnh 2. Minh muốn ghép khối lập phương to hơn, mỗi cạnh dài thêm 1, tức là cạnh 3.', en: 'Minh has 8 small wooden cubes that make a cube of side 2. He wants a bigger cube with every edge 1 longer, so side 3.' },
        figure: { svg: figHook, alt: { vi: 'Khối lập phương cạnh 2 gồm 8 khối nhỏ, nằm trong khung nét đứt của khối lập phương cạnh 3.', en: 'A cube of side 2 made of 8 small cubes, inside the dashed outline of a cube of side 3.' } },
        prompt: { vi: 'Minh cần thêm bao nhiêu khối nhỏ nữa?', en: 'How many more small cubes does Minh need?' },
        options: [
          { text: { vi: '1 khối, vì 2³ + 1³ = 9', en: '1 cube, because 2³ + 1³ = 9' } },
          { text: { vi: '3 khối, vì có 3 cạnh dài thêm 1', en: '3 cubes, because 3 edges grow by 1' } },
          { text: { vi: '19 khối, vì 3³ − 2³ = 19', en: '19 cubes, because 3³ − 2³ = 19' } }
        ],
        answer: 2,
        reveal: { vi: 'Cần thêm 19 khối, vì khối cạnh 3 có 3³ = 27 khối nhỏ mà Minh mới có 8. Nếu nghĩ (2 + 1)³ = 2³ + 1³ = 9 thì sót mất 18 khối. Hôm nay con sẽ cắt khối lập phương ra để thấy 18 khối đó nằm ở đâu.', en: 'He needs 19 more: the cube of side 3 has 3³ = 27 small cubes and Minh has only 8. Thinking (2 + 1)³ = 2³ + 1³ = 9 misses 18 cubes. Today you will cut the cube open and see where those 18 cubes are.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Khối lập phương dưới đây vẽ đúng tỉ lệ, mỗi khối nhỏ là 1 đơn vị thể tích. Con đổi a, b bằng nút rồi bấm Tách để xem các khối bên trong. Thử đếm số khối nhỏ và so với các số ở dưới hình nhé.', en: 'The cube below is drawn to scale; each small cube is 1 unit of volume. Change a and b with the buttons, then press Split to see the blocks inside. Count the small cubes and compare with the numbers under the picture.' },
        widget: 'm8-cubes/cube-lab',
        tasks: [
          { id: 'plus-split', auto: true, text: { vi: 'Ở mục (a + b)³, con bấm Tách với ít nhất 2 cặp a, b khác nhau. Lần nào cũng có mấy khối? Đó là những loại khối nào?', en: 'In (a + b)³, press Split for at least 2 different pairs a, b. How many blocks are there each time? Which kinds?' } },
          { id: 'diff-slabs', auto: true, text: { vi: 'Ở mục a³ − b³, con bấm nút đến khi 3 tấm nằm xuống. Ba tấm đó có điểm gì chung?', en: 'In a³ − b³, press the button until the 3 slabs lie flat. What do the three slabs have in common?' } },
          { id: 'sum-remove', auto: true, text: { vi: 'Ở mục a³ + b³, con bỏ 6 khối ở giữa. Còn lại những khối nào?', en: 'In a³ + b³, take out the 6 middle blocks. Which blocks are left?' } },
          { id: 'mental', auto: true, text: { vi: 'Ở mục Tính nhẩm, con thử 11³ và 9³. Dấu của các số hạng khác nhau thế nào?', en: 'In Mental maths, try 11³ and 9³. How do the signs of the terms differ?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bài trước, con đã cắt hình vuông cạnh a + b thành 4 mảnh. Giờ ta cắt khối lập phương cạnh a + b xem được mấy khối.', en: 'In the last lesson you cut the square of side a + b into 4 pieces. Now let us cut the cube of side a + b and see how many blocks we get.' } },
          { type: 'chain', title: { vi: 'Vì sao (a + b)³ không bằng a³ + b³?', en: 'Why is (a + b)³ not a³ + b³?' }, items: [
            { svg: picCube, alt: { vi: 'Khối lập phương cạnh a + b; mỗi cạnh chia thành đoạn a và đoạn b, các khối màu bên trong.', en: 'A cube of side a + b; every edge is cut into a part a and a part b, with coloured blocks inside.' },
              text: { vi: '(a + b)³ là thể tích khối lập phương cạnh a + b. Mỗi cạnh gồm một đoạn a và một đoạn b.', en: '(a + b)³ is the volume of a cube of side a + b. Each edge is a part a plus a part b.' } },
            { svg: picLayers, alt: { vi: 'Khối lập phương tách thành hai lớp: lớp dày a và lớp dày b; mặt trên mỗi lớp là hình vuông cạnh a + b.', en: 'The cube split into two layers, one a thick and one b thick; the top of each layer is a square of side a + b.' },
              text: { vi: 'Cắt ngang thành hai lớp dày a và dày b. Mặt trên mỗi lớp là hình vuông (a + b)² của bài trước.', en: 'Cut across into two layers, a thick and b thick. The top of each layer is the square (a + b)² from the last lesson.' } },
            { svg: picEight, alt: { vi: 'Tám khối xếp theo loại: 1 khối a³ xanh dương, 3 tấm a²b màu cam, 3 thanh ab² màu tím, 1 khối b³ xanh lá.', en: 'The eight blocks sorted by kind: 1 blue block a³, 3 orange slabs a²b, 3 purple bars ab², 1 green block b³.' },
              text: { vi: 'Cắt tiếp mỗi lớp thành 4 khối, được 8 khối: 1 khối a³, 3 khối a²b, 3 khối ab², 1 khối b³.', en: 'Cut each layer into 4 blocks and you get 8: 1 block a³, 3 blocks a²b, 3 blocks ab², 1 block b³.' } },
            { svg: picCount, alt: { vi: 'Với a = 2, b = 1: khối 8 khối nhỏ, ba tấm 4 khối nhỏ, ba thanh 2 khối nhỏ, một khối nhỏ; 8 + 12 + 6 + 1 = 27 = 3³.', en: 'With a = 2, b = 1: a block of 8 small cubes, three slabs of 4, three bars of 2, one small cube; 8 + 12 + 6 + 1 = 27 = 3³.' },
              text: { vi: 'Với a = 2, b = 1, con đếm được 27 khối nhỏ. Còn a³ + b³ chỉ có 8 + 1 = 9.', en: 'With a = 2, b = 1 you count 27 small cubes. But a³ + b³ is only 8 + 1 = 9.' } },
            { svg: picMulPlus, alt: { vi: '(a + b)³ = (a + b)(a² + 2ab + b²); nhân a được a³ + 2a²b + ab², nhân b được a²b + 2ab² + b³; cộng lại được a³ + 3a²b + 3ab² + b³.', en: '(a + b)³ = (a + b)(a² + 2ab + b²); times a gives a³ + 2a²b + ab², times b gives a²b + 2ab² + b³; adding gives a³ + 3a²b + 3ab² + b³.' },
              text: { vi: 'Nhân đa thức cũng ra vậy. Hai lớp chính là a(a + b)² và b(a + b)², gom đơn thức đồng dạng là xong.', en: 'Multiplying gives the same. The two layers are a(a + b)² and b(a + b)²; combine like terms and you are done.' } }
          ] },
          { type: 'check', question: { id: 'c-plus', type: 'mcq',
            prompt: { vi: 'Khai triển (x + 1)³ được biểu thức nào?', en: 'What do you get when you expand (x + 1)³?' },
            options: [
              { text: { vi: 'x³ + 3x² + 3x + 1', en: 'x³ + 3x² + 3x + 1' }, correct: true, feedback: { vi: 'Đúng rồi. Với a = x, b = 1 ta có 3a²b = 3x², 3ab² = 3x và b³ = 1.', en: 'Right. With a = x, b = 1: 3a²b = 3x², 3ab² = 3x and b³ = 1.' } },
              { text: { vi: 'x³ + 1', en: 'x³ + 1' }, feedback: { vi: 'Con quên 6 khối ở giữa rồi. Thử x = 1 sẽ thấy (1 + 1)³ = 8, còn 1 + 1 chỉ bằng 2.', en: 'You forgot the 6 middle blocks. Try x = 1: (1 + 1)³ = 8, but 1 + 1 is only 2.' } },
              { text: { vi: 'x³ + 2x² + 2x + 1', en: 'x³ + 2x² + 2x + 1' }, feedback: { vi: 'Hệ số 2 là của bình phương. Khối lập phương có 3 khối a²b và 3 khối ab² nên hệ số là 3.', en: 'The 2 belongs to the square. The cube has 3 blocks a²b and 3 blocks ab², so the coefficient is 3.' } },
              { text: { vi: 'x³ + x² + x + 1', en: 'x³ + x² + x + 1' }, feedback: { vi: 'Con mới lấy mỗi loại một khối. Mỗi loại a²b và ab² có tới 3 khối.', en: 'You took only one block of each kind. There are 3 blocks a²b and 3 blocks ab².' } }
            ],
            explain: { vi: '(a + b)³ = a³ + 3a²b + 3ab² + b³, đủ 8 khối: 1 + 3 + 3 + 1.', en: '(a + b)³ = a³ + 3a²b + 3ab² + b³, all 8 blocks: 1 + 3 + 3 + 1.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** (a + b)³ = a³ + b³. Thử a = b = 1 sẽ thấy vế trái bằng 8, còn vế phải chỉ bằng 2. Viết như vậy là bỏ sót 6 khối 3a²b và 3ab².', en: '**Myth:** (a + b)³ = a³ + b³. Try a = b = 1: the left side is 8, the right side only 2. Writing that leaves out the 6 blocks 3a²b and 3ab².' } },
          { type: 'chain', title: { vi: 'Trong (a − b)³, dấu đổi lần lượt', en: 'In (a − b)³ the signs take turns' }, items: [
            { svg: picSigns, alt: { vi: '(a − b)³ = (a + (−b))³. Bốn loại khối a³, 3a²b, 3ab², b³ với dấu cộng, trừ, cộng, trừ.', en: '(a − b)³ = (a + (−b))³. The four kinds of block a³, 3a²b, 3ab², b³ with signs plus, minus, plus, minus.' },
              text: { vi: 'Coi a − b là a + (−b). Thay b bằng −b vào (a + b)³, dấu đổi lần lượt: cộng, trừ, cộng, trừ.', en: 'Think of a − b as a + (−b). Put −b in place of b in (a + b)³ and the signs go plus, minus, plus, minus.' } },
            { svg: picPowers, alt: { vi: '(−b)¹ = −b, (−b)² = +b², (−b)³ = −b³: mũ lẻ mang dấu trừ, mũ chẵn mang dấu cộng.', en: '(−b)¹ = −b, (−b)² = +b², (−b)³ = −b³: odd powers are negative, even powers positive.' },
              text: { vi: 'Hạng tử nào có b mũ lẻ thì mang dấu trừ, có b mũ chẵn thì mang dấu cộng.', en: 'A term with an odd power of b gets a minus sign; an even power of b gets a plus sign.' } },
            { svg: picMinusNum, alt: { vi: 'Khối lập phương cạnh 2 gồm 8 khối nhỏ. (3 − 1)³ = 27 − 27 + 9 − 1 = 8; còn 27 − 1 = 26 bị gạch.', en: 'A cube of side 2 made of 8 small cubes. (3 − 1)³ = 27 − 27 + 9 − 1 = 8; the sum 27 − 1 = 26 is crossed out.' },
              text: { vi: 'Thử a = 3, b = 1 thì được 8, đúng bằng 2³. Viết 27 − 1 = 26 là sai.', en: 'Try a = 3, b = 1: 27 − 27 + 9 − 1 = 8, exactly 2³. Writing 27 − 1 = 26 is wrong.' } }
          ] },
          { type: 'check', question: { id: 'c-minus', type: 'mcq',
            prompt: { vi: 'Khai triển (x − 2)³ được biểu thức nào?', en: 'What do you get when you expand (x − 2)³?' },
            options: [
              { text: { vi: 'x³ − 6x² + 12x − 8', en: 'x³ − 6x² + 12x − 8' }, correct: true, feedback: { vi: 'Chính xác. Với a = x, b = 2 ta có 3a²b = 6x², 3ab² = 12x, b³ = 8, dấu đổi lần lượt.', en: 'Right. With a = x, b = 2: 3a²b = 6x², 3ab² = 12x, b³ = 8, and the signs take turns.' } },
              { text: { vi: 'x³ − 8', en: 'x³ − 8' }, feedback: { vi: 'Con mắc lỗi (a − b)³ = a³ − b³ rồi. Còn thiếu hai hạng tử giữa −6x² và +12x.', en: 'This is the mistake (a − b)³ = a³ − b³. You forgot the middle terms −6x² and +12x.' } },
              { text: { vi: 'x³ − 6x² − 12x − 8', en: 'x³ − 6x² − 12x − 8' }, feedback: { vi: 'Không phải dấu nào cũng là trừ. Vì (−2)² = +4 nên hạng tử 3ab² = 12x mang dấu cộng.', en: 'Not every sign is minus. (−2)² = +4, so the term 3ab² = 12x has a plus sign.' } },
              { text: { vi: 'x³ − 3x² + 3x − 8', en: 'x³ − 3x² + 3x − 8' }, feedback: { vi: 'Con dùng nhầm hệ số của (x − 1)³ rồi. Ở đây b = 2 nên 3a²b = 3 · x² · 2 = 6x² và 3ab² = 3 · x · 4 = 12x.', en: 'You copied the coefficients of (x − 1)³. Here b = 2, so 3a²b = 3 · x² · 2 = 6x² and 3ab² = 3 · x · 4 = 12x.' } }
            ],
            explain: { vi: '(a − b)³ = a³ − 3a²b + 3ab² − b³, dấu đổi lần lượt cộng, trừ, cộng, trừ.', en: '(a − b)³ = a³ − 3a²b + 3ab² − b³: the signs go plus, minus, plus, minus.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** trong (a − b)³ mọi dấu đều là trừ. Thử a = 3, b = 1 thì 27 − 27 − 9 − 1 = −10, trong khi (3 − 1)³ = 8. Hạng tử 3ab² luôn mang dấu cộng.', en: '**Myth:** in (a − b)³ every sign is minus. Try a = 3, b = 1: 27 − 27 − 9 − 1 = −10, but (3 − 1)³ = 8. The term 3ab² always has a plus sign.' } },
          { type: 'chain', title: { vi: 'a³ − b³: cắt góc rồi xếp thành 3 tấm', en: 'a³ − b³: cut the corner, make 3 slabs' }, items: [
            { svg: picCorner, alt: { vi: 'Khối lập phương cạnh a bị cắt mất khối lập phương nhỏ cạnh b ở góc trên bên phải (viền đỏ nét đứt).', en: 'A cube of side a with the small cube of side b cut from its top right corner (red dashed outline).' },
              text: { vi: 'a³ − b³ là phần còn lại khi cắt khối b³ khỏi góc của khối a³.', en: 'a³ − b³ is what is left when the block b³ is cut from the corner of the block a³.' } },
            { svg: picSlabs, alt: { vi: 'Phần còn lại tách thành 3 tấm xanh dương, cam, xanh lá; cạnh dài a − b của mỗi tấm tô đỏ.', en: 'What is left splits into 3 slabs, blue, orange and green; the edge a − b of each slab is marked in red.' },
              text: { vi: 'Phần còn lại tách được thành 3 tấm. Tấm nào cũng có một cạnh dài a − b.', en: 'What is left splits into 3 slabs. Each slab has one edge of length a − b.' } },
            { svg: picFlat, alt: { vi: 'Ba tấm đặt nằm cạnh nhau, cùng cao a − b; mặt trên là a², ab, b². Dưới: (a − b)(a² + ab + b²).', en: 'The three slabs side by side, all a − b high; their tops are a², ab, b². Below: (a − b)(a² + ab + b²).' },
              text: { vi: 'Đặt 3 tấm nằm xuống, cùng cao a − b. Mặt trên của chúng là a², ab và b².', en: 'Lay the 3 slabs flat: all a − b high, with tops a², ab, b². So a³ − b³ = (a − b)(a² + ab + b²).' } },
            { svg: picDiffNum, alt: { vi: 'Với a = 3, b = 1: ba tấm cao 2 có 18, 6 và 2 khối nhỏ; 18 + 6 + 2 = 26 = 27 − 1.', en: 'With a = 3, b = 1: three slabs 2 high with 18, 6 and 2 small cubes; 18 + 6 + 2 = 26 = 27 − 1.' },
              text: { vi: 'Thử a = 3, b = 1, ba tấm có 18 + 6 + 2 = 26 khối nhỏ, đúng bằng 27 − 1.', en: 'Try a = 3, b = 1: the slabs hold 18 + 6 + 2 = 26 small cubes, exactly 27 − 1.' } }
          ] },
          { type: 'chain', title: { vi: 'a³ + b³: bỏ 6 khối ở giữa', en: 'a³ + b³: take out the 6 middle blocks' }, items: [
            { svg: picSumKeep, alt: { vi: 'Trong khung nét đứt của khối cạnh a + b chỉ còn khối a³ ở góc trên phía sau và khối b³ ở góc dưới phía trước.', en: 'Inside the dashed outline of the cube of side a + b only the block a³ (top back corner) and the block b³ (bottom front corner) are left.' },
              text: { vi: 'Lấy khối (a + b)³ bỏ đi 3 khối a²b và 3 khối ab² thì chỉ còn a³ và b³.', en: 'Take the cube (a + b)³ and remove the 3 blocks a²b and 3 blocks ab²: only a³ and b³ are left.' } },
            { svg: picSumAlg, alt: { vi: '3a²b + 3ab² = 3ab(a + b). a³ + b³ = (a + b)³ − 3ab(a + b) = (a + b)[(a + b)² − 3ab] = (a + b)(a² − ab + b²).', en: '3a²b + 3ab² = 3ab(a + b). a³ + b³ = (a + b)³ − 3ab(a + b) = (a + b)[(a + b)² − 3ab] = (a + b)(a² − ab + b²).' },
              text: { vi: 'Sáu khối đó gộp lại là 3ab(a + b). Đặt a + b ra ngoài, trong ngoặc còn a² − ab + b².', en: 'The six blocks make 3ab(a + b). Take a + b outside; inside is a² + 2ab + b² − 3ab = a² − ab + b².' } },
            { svg: picSumMul, alt: { vi: 'Nhân (a + b)(a² − ab + b²): a³ − a²b + ab² + a²b − ab² + b³; các cặp −a²b, +a²b và +ab², −ab² bị gạch; còn a³ + b³.', en: 'Multiplying (a + b)(a² − ab + b²): a³ − a²b + ab² + a²b − ab² + b³; the pairs −a²b, +a²b and +ab², −ab² are crossed out; a³ + b³ is left.' },
              text: { vi: 'Kiểm tra bằng phép nhân. Các cặp a²b và ab² trái dấu triệt tiêu nhau, còn lại a³ + b³.', en: 'Check by multiplying. The a²b terms and the ab² terms cancel in pairs, leaving a³ + b³.' } },
            { svg: picSumNum, alt: { vi: '2³ + 1³ = 9; (2 + 1)(4 − 2 + 1) = 3 · 3 = 9; còn (2 + 1)(2 − 1)² = 3 bị gạch.', en: '2³ + 1³ = 9; (2 + 1)(4 − 2 + 1) = 3 · 3 = 9; the product (2 + 1)(2 − 1)² = 3 is crossed out.' },
              text: { vi: 'Thử a = 2, b = 1 thì hai vế cùng bằng 9. Dùng nhầm (a − b)² thì chỉ được 3.', en: 'Try a = 2, b = 1: both sides are 9. Putting (a − b)² in place of a² − ab + b² gives only 3.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** a² − ab + b² chính là (a − b)². Thật ra (a − b)² = a² − 2ab + b², có hạng tử 2ab. Thử a = 2, b = 1 sẽ thấy 3 khác 1.', en: '**Myth:** a² − ab + b² is just (a − b)². In fact (a − b)² = a² − 2ab + b², with the term 2ab. Try a = 2, b = 1: 3 is not 1.' } },
          { type: 'check', question: { id: 'c-sum', type: 'mcq',
            prompt: { vi: 'Viết x³ + 8 thành tích, con được kết quả nào?', en: 'Which product is equal to x³ + 8?' },
            options: [
              { text: { vi: '(x + 2)(x² − 2x + 4)', en: '(x + 2)(x² − 2x + 4)' }, correct: true, feedback: { vi: 'Chuẩn rồi. Vì 8 = 2³ nên a = x, b = 2 và a² − ab + b² = x² − 2x + 4.', en: 'Right. 8 = 2³, so a = x, b = 2 and a² − ab + b² = x² − 2x + 4.' } },
              { text: { vi: '(x + 2)(x² + 2x + 4)', en: '(x + 2)(x² + 2x + 4)' }, feedback: { vi: 'Ngoặc thứ hai sai dấu. Với tổng hai lập phương thì hạng tử ab mang dấu trừ.', en: 'The second bracket has the wrong sign. For a sum of two cubes the term ab has a minus sign.' } },
              { text: { vi: '(x + 2)(x² − 4x + 4)', en: '(x + 2)(x² − 4x + 4)' }, feedback: { vi: 'x² − 4x + 4 là (x − 2)². Trong ngoặc phải là a² − ab + b², tức là chỉ trừ một lần ab = 2x.', en: 'x² − 4x + 4 is (x − 2)². The bracket must be a² − ab + b²: subtract ab = 2x only once.' } },
              { text: { vi: '(x + 2)³', en: '(x + 2)³' }, feedback: { vi: '(x + 2)³ còn có thêm 6x² + 12x nữa. Tổng hai lập phương không phải lập phương của một tổng.', en: '(x + 2)³ also has 6x² + 12x. A sum of two cubes is not the cube of a sum.' } }
            ],
            explain: { vi: 'a³ + b³ = (a + b)(a² − ab + b²). Với x³ + 8 thì a = x, b = 2.', en: 'a³ + b³ = (a + b)(a² − ab + b²). For x³ + 8, a = x and b = 2.' } } },
          { type: 'chain', title: { vi: 'Tính nhẩm lập phương', en: 'Cubes in your head' }, items: [
            { svg: pic11, alt: { vi: '11³ = (10 + 1)³ = 1 000 + 300 + 30 + 1 = 1 331.', en: '11³ = (10 + 1)³ = 1 000 + 300 + 30 + 1 = 1 331.' },
              text: { vi: 'Tách 11 = 10 + 1 rồi dùng (a + b)³ với a = 10, b = 1. Bốn số hạng đều cộng.', en: 'Split 11 = 10 + 1 and use (a + b)³ with a = 10, b = 1. All four terms are added.' } },
            { svg: pic9, alt: { vi: '9³ = (10 − 1)³ = 1 000 − 300 + 30 − 1 = 729.', en: '9³ = (10 − 1)³ = 1 000 − 300 + 30 − 1 = 729.' },
              text: { vi: 'Tách 9 = 10 − 1 rồi dùng (a − b)³. Dấu đổi lần lượt: cộng, trừ, cộng, trừ.', en: 'Split 9 = 10 − 1 and use (a − b)³. The signs take turns: 1 000 − 300 + 30 − 1 = 729.' } },
            { svg: pic99, alt: { vi: '99³ = (100 − 1)³ = 1 000 000 − 30 000 + 300 − 1 = 970 299.', en: '99³ = (100 − 1)³ = 1 000 000 − 30 000 + 300 − 1 = 970 299.' },
              text: { vi: 'Số to cũng nhẩm được: 99³ = 1 000 000 − 30 000 + 300 − 1 = 970 299.', en: 'Big numbers work too: 99³ = 1 000 000 − 30 000 + 300 − 1 = 970 299.' } }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Hằng đẳng thức dùng được hai chiều. Từ trái sang phải là khai triển: (x + 1)³ = x³ + 3x² + 3x + 1. Từ phải sang trái là viết gọn: x³ − 1 = (x − 1)(x² + x + 1).', en: 'Identities work both ways. Left to right is expanding: (x + 1)³ = x³ + 3x² + 3x + 1. Right to left is writing it compactly: x³ − 1 = (x − 1)(x² + x + 1).' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Lập phương. Bốn ô: khối lập phương 8 khối, (a + b)³ = a³ + 3a²b + 3ab² + b³; dấu cộng, trừ, cộng, trừ, (a − b)³ = a³ − 3a²b + 3ab² − b³; ba tấm nằm, a³ − b³ = (a − b)(a² + ab + b²); hai khối ở hai góc đối nhau, a³ + b³ = (a + b)(a² − ab + b²). Dưới cùng, ô đỏ: (a + b)³ ≠ a³ + b³.', en: 'Map: Cubes in the middle. Four boxes: the cube of 8 blocks, (a + b)³ = a³ + 3a²b + 3ab² + b³; signs plus, minus, plus, minus, (a − b)³ = a³ − 3a²b + 3ab² − b³; three flat slabs, a³ − b³ = (a − b)(a² + ab + b²); two blocks in opposite corners, a³ + b³ = (a + b)(a² − ab + b²). At the bottom, in red: (a + b)³ ≠ a³ + b³.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: kpPlus, alt: { vi: 'Khối lập phương cạnh a + b gồm 8 khối. (a + b)³ = a³ + 3a²b + 3ab² + b³.', en: 'The cube of side a + b is made of 8 blocks. (a + b)³ = a³ + 3a²b + 3ab² + b³.' },
            text: { vi: 'Lập phương của một tổng có 8 khối: a³, 3a²b, 3ab², b³.', en: 'The cube of a sum has 8 blocks: a³, 3a²b, 3ab², b³.' } },
          { svg: kpMinus, alt: { vi: 'Bốn loại khối với dấu cộng, trừ, cộng, trừ: (a − b)³ = a³ − 3a²b + 3ab² − b³.', en: 'The four kinds of block with signs plus, minus, plus, minus: (a − b)³ = a³ − 3a²b + 3ab² − b³.' },
            text: { vi: 'Lập phương của một hiệu: dấu đổi lần lượt cộng, trừ, cộng, trừ.', en: 'The cube of a difference: the signs go plus, minus, plus, minus.' } },
          { svg: kpDiff, alt: { vi: 'Ba tấm cùng cao a − b, mặt trên a², ab, b². a³ − b³ = (a − b)(a² + ab + b²).', en: 'Three slabs all a − b high, tops a², ab, b². a³ − b³ = (a − b)(a² + ab + b²).' },
            text: { vi: 'Hiệu hai lập phương là 3 tấm cùng dày a − b.', en: 'A difference of two cubes is 3 slabs, each a − b thick.' } },
          { svg: kpSum, alt: { vi: 'Khối a³ và khối b³ ở hai góc đối nhau trong khung khối cạnh a + b. a³ + b³ = (a + b)(a² − ab + b²).', en: 'The blocks a³ and b³ in opposite corners of the outline of the cube of side a + b. a³ + b³ = (a + b)(a² − ab + b²).' },
            text: { vi: 'Tổng hai lập phương: ngoặc sau là a² − ab + b².', en: 'Sum of two cubes: the bracket is a² − ab + b², only one ab subtracted.' } },
          { svg: kpMental, alt: { vi: '11³ = 1 000 + 300 + 30 + 1; 9³ = 1 000 − 300 + 30 − 1; 99³ = 970 299.', en: '11³ = 1 000 + 300 + 30 + 1; 9³ = 1 000 − 300 + 30 − 1; 99³ = 970 299.' },
            text: { vi: 'Số gần số tròn thì tách ra để nhẩm lập phương.', en: 'For a number near a round one, split it to cube it in your head.' } },
          { svg: kpTrap, alt: { vi: 'Hai đẳng thức sai bị gạch: (a + b)³ = a³ + b³ và a² − ab + b² = (a − b)².', en: 'Two wrong equations crossed out: (a + b)³ = a³ + b³ and a² − ab + b² = (a − b)².' },
            text: { vi: 'Nhớ đủ 6 khối giữa; a² − ab + b² ≠ (a − b)².', en: 'Do not drop the 6 middle blocks; a² − ab + b² is not (a − b)².' } }
        ],
        links: [
          { lesson: 'm8-identities', note: { vi: 'Ở bài trước con đã cắt hình vuông cạnh a + b thành a², 2ab, b². Bài này cắt khối lập phương thành hai lớp, mặt mỗi lớp chính là hình vuông đó, nên (a + b)³ = (a + b)(a² + 2ab + b²).', en: 'In the last lesson you cut the square of side a + b into a², 2ab, b². Here the cube is cut into two layers whose tops are that square, so (a + b)³ = (a + b)(a² + 2ab + b²).' } },
          { lesson: 'm8-polynomials', note: { vi: 'Khi nhân (a + b)(a² + 2ab + b²), con gom các đơn thức đồng dạng như 2a²b và a²b thành 3a²b.', en: 'When you multiply (a + b)(a² + 2ab + b²), you combine like terms such as 2a²b and a²b into 3a²b.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-forget', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan viết (x + 2)³ = x³ + 8. Bạn ấy sai ở đâu?', en: 'Lan writes (x + 2)³ = x³ + 8. What did she get wrong?' },
            options: [
              { text: { vi: 'Thiếu 6x² + 12x; đúng là x³ + 6x² + 12x + 8', en: 'She left out 6x² + 12x; it is x³ + 6x² + 12x + 8' }, correct: true, feedback: { vi: 'Chính xác. Lan bỏ sót 3a²b = 6x² và 3ab² = 12x. Thử x = 1 sẽ thấy 27 khác 9.', en: 'Right. Lan left out 3a²b = 6x² and 3ab² = 12x. Try x = 1: 27 is not 9.' } },
              { text: { vi: 'Không sai, cứ lập phương từng số rồi cộng lại', en: 'Nothing: cube each number, then add' }, feedback: { vi: 'Lập phương từng số thì chỉ lấy hai khối ở hai góc. Thử x = 1 sẽ thấy (1 + 2)³ = 27 nhưng 1 + 8 = 9.', en: 'Cubing each number takes only the two corner blocks. Try x = 1: (1 + 2)³ = 27 but 1 + 8 = 9.' } },
              { text: { vi: 'Thiếu 4x² + 4x; đúng là x³ + 4x² + 4x + 8', en: 'She left out 4x² + 4x; it is x³ + 4x² + 4x + 8' }, feedback: { vi: 'Con dùng nhầm hệ số 2 của bình phương rồi. Lập phương có 3 khối a²b, tức là 3 · x² · 2 = 6x².', en: 'You used the 2 from the square. The cube has 3 blocks a²b: 3 · x² · 2 = 6x².' } },
              { text: { vi: 'Sai số cuối; đúng là x³ + 6', en: 'The last number is wrong; it is x³ + 6' }, feedback: { vi: '2³ = 2 · 2 · 2 = 8, không phải 2 · 3. Lỗi của Lan nằm ở chỗ khác.', en: '2³ = 2 · 2 · 2 = 8, not 2 · 3. Lan\'s mistake is somewhere else.' } }
            ],
            explain: { vi: '(a + b)³ có bốn hạng tử a³, 3a²b, 3ab², b³. Bỏ hai hạng tử giữa là lỗi hay gặp nhất.', en: '(a + b)³ has four terms: a³, 3a²b, 3ab², b³. Dropping the middle two is the most common mistake.' } },

          { id: 'p-minus', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khai triển (2x − 1)³ được biểu thức nào?', en: 'What do you get when you expand (2x − 1)³?' },
            options: [
              { text: { vi: '8x³ − 12x² + 6x − 1', en: '8x³ − 12x² + 6x − 1' }, correct: true, feedback: { vi: 'Rất đúng. Với a = 2x, b = 1 ta có a³ = 8x³, 3a²b = 12x², 3ab² = 6x, b³ = 1 và dấu đổi lần lượt.', en: 'Right. a = 2x, b = 1: a³ = 8x³, 3a²b = 12x², 3ab² = 6x, b³ = 1, signs taking turns.' } },
              { text: { vi: '2x³ − 6x² + 6x − 1', en: '2x³ − 6x² + 6x − 1' }, feedback: { vi: 'Lập phương của 2x là 2x · 2x · 2x = 8x³. Con nhớ lập phương cả hệ số 2 nhé.', en: 'The cube of 2x is 2x · 2x · 2x = 8x³. The coefficient 2 must be cubed too.' } },
              { text: { vi: '8x³ − 12x² − 6x − 1', en: '8x³ − 12x² − 6x − 1' }, feedback: { vi: 'Vì (−1)² = +1 nên hạng tử 3ab² = 6x mang dấu cộng.', en: '(−1)² = +1, so the term 3ab² = 6x has a plus sign.' } },
              { text: { vi: '8x³ − 1', en: '8x³ − 1' }, feedback: { vi: 'Con quên hai hạng tử giữa −12x² và +6x rồi.', en: 'You forgot the middle terms −12x² and +6x.' } }
            ],
            explain: { vi: '(a − b)³ = a³ − 3a²b + 3ab² − b³. Khi a có hệ số thì lập phương cả hệ số: (2x)³ = 8x³.', en: '(a − b)³ = a³ − 3a²b + 3ab² − b³. When a has a coefficient, cube it too: (2x)³ = 8x³.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi biểu thức vào ô có giá trị bằng nó.', en: 'Put each expression in the box it is equal to.' },
            buckets: [
              { id: 'plus', label: { vi: '(a + b)³', en: '(a + b)³' } },
              { id: 'minus', label: { vi: '(a − b)³', en: '(a − b)³' } },
              { id: 'sum', label: { vi: 'a³ + b³', en: 'a³ + b³' } },
              { id: 'diff', label: { vi: 'a³ − b³', en: 'a³ − b³' } }
            ],
            items: [
              { text: { vi: 'a³ + 3a²b + 3ab² + b³', en: 'a³ + 3a²b + 3ab² + b³' }, bucket: 'plus', feedback: { vi: 'Đủ bốn loại khối và đều cộng, đây là lập phương của một tổng.', en: 'All four kinds of block, all added: the cube of a sum.' } },
              { text: { vi: 'a³ − 3a²b + 3ab² − b³', en: 'a³ − 3a²b + 3ab² − b³' }, bucket: 'minus', feedback: { vi: 'Dấu đổi lần lượt cộng, trừ, cộng, trừ, đây là lập phương của một hiệu.', en: 'Signs plus, minus, plus, minus: the cube of a difference.' } },
              { text: { vi: '(a + b)(a² − ab + b²)', en: '(a + b)(a² − ab + b²)' }, bucket: 'sum', feedback: { vi: 'Tổng a + b nhân với a² − ab + b² cho tổng hai lập phương.', en: 'The sum a + b times a² − ab + b² gives the sum of two cubes.' } },
              { text: { vi: '(a − b)(a² + ab + b²)', en: '(a − b)(a² + ab + b²)' }, bucket: 'diff', feedback: { vi: 'Hiệu a − b nhân với a² + ab + b² cho hiệu hai lập phương, chính là 3 tấm cùng dày a − b.', en: 'The difference a − b times a² + ab + b² gives the difference of two cubes: the 3 slabs a − b thick.' } },
              { text: { vi: '(b + a)³', en: '(b + a)³' }, bucket: 'plus', feedback: { vi: 'b + a = a + b, nên (b + a)³ cũng là (a + b)³.', en: 'b + a = a + b, so (b + a)³ is also (a + b)³.' } },
              { text: { vi: '(a + b)³ − 3ab(a + b)', en: '(a + b)³ − 3ab(a + b)' }, bucket: 'sum', feedback: { vi: 'Bỏ 6 khối ở giữa, tức 3ab(a + b), khỏi khối (a + b)³ thì còn a³ + b³.', en: 'Removing the 6 middle blocks, 3ab(a + b), from (a + b)³ leaves a³ + b³.' } }
            ],
            explain: { vi: 'Lập phương của tổng hay hiệu có 4 hạng tử. Tổng hay hiệu hai lập phương viết được thành tích hai thừa số.', en: 'The cube of a sum or difference has 4 terms. A sum or difference of two cubes can be written as a product of two factors.' } },

          { id: 'p-swap', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thay b bằng −b trong (a + b)³ = a³ + 3a²b + 3ab² + b³ thì con được đẳng thức nào?', en: 'If you put −b in place of b in (a + b)³ = a³ + 3a²b + 3ab² + b³, which identity do you get?' },
            options: [
              { text: { vi: '(a − b)³ = a³ − 3a²b + 3ab² − b³', en: '(a − b)³ = a³ − 3a²b + 3ab² − b³' }, correct: true, feedback: { vi: 'Đúng thế. Hạng tử có b mũ lẻ đổi dấu, hạng tử có b mũ chẵn giữ dấu cộng.', en: 'Right. Terms with an odd power of b change sign; terms with an even power stay plus.' } },
              { text: { vi: '(a − b)³ = a³ − 3a²b − 3ab² − b³', en: '(a − b)³ = a³ − 3a²b − 3ab² − b³' }, feedback: { vi: 'Vì (−b)² = b² nên 3a(−b)² = +3ab², hạng tử này không đổi dấu.', en: '(−b)² = b², so 3a(−b)² = +3ab²: this term keeps its plus sign.' } },
              { text: { vi: '(a − b)³ = a³ + 3a²b + 3ab² − b³', en: '(a − b)³ = a³ + 3a²b + 3ab² − b³' }, feedback: { vi: 'Con mới đổi dấu b³ thôi. 3a²(−b) = −3a²b cũng mang dấu trừ.', en: 'You changed only the sign of b³. 3a²(−b) = −3a²b is negative too.' } },
              { text: { vi: '(a − b)³ = a³ − b³', en: '(a − b)³ = a³ − b³' }, feedback: { vi: 'Thay b bằng −b không làm mất hạng tử nào, chỉ đổi dấu một số hạng tử.', en: 'Putting −b in place of b does not remove any terms; it only changes some signs.' } }
            ],
            explain: { vi: 'Coi a − b = a + (−b). Mũ lẻ của −b mang dấu trừ, mũ chẵn mang dấu cộng.', en: 'Think of a − b as a + (−b). Odd powers of −b are negative, even powers positive.' } },

          { id: 'p-layer', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Khối lập phương cạnh a + b cắt ngang thành hai lớp. Lớp dày a có thể tích bằng bao nhiêu?', en: 'The cube of side a + b is cut across into two layers. What is the volume of the layer that is a thick?' },
            figure: {
              svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối hình vuông (a + b)² với một lớp của khối lập phương (a + b)³\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Mặt đáy (a + b)²</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Base (a + b)²</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">a² + 2ab + b²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Diện tích mặt lớp</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Area of the layer face</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Lớp dày a của (a + b)³</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Layer of thickness a</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">V = a · (a + b)²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Nhân bề dày a với mặt đáy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Multiply thickness a by base</text></g></svg>",
              alt: { vi: 'Mỗi lớp của khối lập phương có mặt đáy là hình vuông (a + b)² từ bài Hằng đẳng thức bậc hai.', en: 'Each cube layer has a base equal to the square (a + b)² from the quadratic identities lesson.' }
            },
            options: [
              { text: { vi: 'a(a² + 2ab + b²)', en: 'a(a² + 2ab + b²)' }, correct: true, feedback: { vi: 'Đúng rồi đó. Mặt lớp là hình vuông (a + b)² = a² + 2ab + b² của bài trước, nhân với bề dày a.', en: 'Right. The top is the square (a + b)² = a² + 2ab + b² from the last lesson, times the thickness a.' } },
              { text: { vi: 'a(a² + b²)', en: 'a(a² + b²)' }, feedback: { vi: 'Đây là lỗi (a + b)² = a² + b² của bài trước. Mặt lớp còn hai mảnh ab nữa.', en: 'This is the old mistake (a + b)² = a² + b². The top also has two ab pieces.' } },
              { text: { vi: 'a³', en: 'a³' }, feedback: { vi: 'a³ chỉ là một khối ở góc. Lớp dày a còn 2 khối a²b và 1 khối ab².', en: 'a³ is only the corner block. The layer also has 2 blocks a²b and 1 block ab².' } },
              { text: { vi: 'a(a + b)', en: 'a(a + b)' }, feedback: { vi: 'Mặt lớp là hình vuông cạnh a + b nên diện tích là (a + b)², không phải a + b.', en: 'The top of the layer is a square of side a + b, so its area is (a + b)², not a + b.' } }
            ],
            explain: { vi: 'Hai lớp là a(a + b)² và b(a + b)². Cộng lại và gom đơn thức đồng dạng được a³ + 3a²b + 3ab² + b³.', en: 'The two layers are a(a + b)² and b(a + b)². Add them and combine like terms: a³ + 3a²b + 3ab² + b³.' } },

          { id: 'p-mixup', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hà viết x³ − 8 = (x − 2)(x² + 4x + 4). Bạn ấy sai ở đâu?', en: 'Ha writes x³ − 8 = (x − 2)(x² + 4x + 4). What did she get wrong?' },
            options: [
              { text: { vi: 'Ngoặc sau phải là x² + 2x + 4', en: 'The second bracket must be x² + 2x + 4' }, correct: true, feedback: { vi: 'Rất chuẩn. Ngoặc sau là a² + ab + b² = x² + 2x + 4, còn Hà viết nhầm thành (x + 2)².', en: 'Right. The bracket is a² + ab + b² = x² + 2x + 4. Ha wrote (x + 2)² by mistake.' } },
              { text: { vi: 'Ngoặc sau phải là x² − 2x + 4', en: 'The second bracket must be x² − 2x + 4' }, feedback: { vi: 'x² − 2x + 4 đi với x³ + 8. Với hiệu hai lập phương thì ab mang dấu cộng.', en: 'x² − 2x + 4 goes with x³ + 8. In a difference of two cubes, ab has a plus sign.' } },
              { text: { vi: 'Ngoặc trước phải là (x + 2)', en: 'The first bracket must be (x + 2)' }, feedback: { vi: 'Hiệu hai lập phương có thừa số a − b = x − 2. Ngoặc trước của Hà đúng rồi.', en: 'A difference of two cubes has the factor a − b = x − 2. Ha\'s first bracket is right.' } },
              { text: { vi: 'Không sai, vì x² + 4x + 4 = (x + 2)²', en: 'Nothing, because x² + 4x + 4 = (x + 2)²' }, feedback: { vi: 'Thử x = 0 thì vế trái bằng −8, khớp với (0 − 2) · 4 = −8. Nhưng thử x = 1 sẽ thấy 1 − 8 = −7, còn (−1) · 9 = −9.', en: 'At x = 0 both sides are −8, but try x = 1: 1 − 8 = −7, while (−1) · 9 = −9.' } }
            ],
            explain: { vi: 'a³ − b³ = (a − b)(a² + ab + b²). Ngoặc sau chỉ có ab, không phải 2ab.', en: 'a³ − b³ = (a − b)(a² + ab + b²). The bracket has ab, not 2ab.' } },

          { id: 'p-21', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính nhẩm 21³ bằng hằng đẳng thức. Kết quả là bao nhiêu?', en: 'Work out 21³ in your head with an identity. What is it?' },
            answer: 9261, tolerance: 0,
            commonErrors: [
              { value: 8001, feedback: { vi: 'Con nhầm (a + b)³ = a³ + b³ rồi. Còn thiếu 3 · 400 · 1 = 1 200 và 3 · 20 · 1 = 60.', en: 'You used (a + b)³ = a³ + b³. You are missing 3 · 400 · 1 = 1 200 and 3 · 20 · 1 = 60.' } },
              { value: 8461, feedback: { vi: 'Con quên nhân 3 ở hạng tử 3a²b. Phải là 3 · 400 · 1 = 1 200, không phải 400.', en: 'You forgot the 3 in 3a²b. It is 3 · 400 · 1 = 1 200, not 400.' } },
              { value: 9201, feedback: { vi: 'Con quên hạng tử 3ab² = 3 · 20 · 1 = 60.', en: 'You forgot the term 3ab² = 3 · 20 · 1 = 60.' } },
              { value: 6859, feedback: { vi: 'Đó là 19³. Vì 21 = 20 + 1 nên mọi số hạng đều cộng.', en: 'That is 19³. Since 21 = 20 + 1, every term is added.' } }
            ],
            wrongFeedback: { vi: 'Con tách 21 = 20 + 1, rồi dùng (a + b)³ = a³ + 3a²b + 3ab² + b³ với a = 20, b = 1.', en: '21 = 20 + 1. Use (a + b)³ = a³ + 3a²b + 3ab² + b³ with a = 20, b = 1.' },
            explain: { vi: '21³ = 8 000 + 1 200 + 60 + 1 = 9 261.', en: '21³ = 8 000 + 1 200 + 60 + 1 = 9 261.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các bước viết x³ − 27 thành tích theo đúng thứ tự.', en: 'Put the steps for writing x³ − 27 as a product in order.' },
            items: [
              { text: { vi: 'Viết 27 = 3³', en: 'Write 27 = 3³' } },
              { text: { vi: 'Nhận ra dạng a³ − b³ với a = x, b = 3', en: 'Spot the form a³ − b³ with a = x, b = 3' } },
              { text: { vi: 'Áp dụng (a − b)(a² + ab + b²)', en: 'Apply (a − b)(a² + ab + b²)' } },
              { text: { vi: 'Kết quả: (x − 3)(x² + 3x + 9)', en: 'Result: (x − 3)(x² + 3x + 9)' } }
            ],
            wrongFeedback: { vi: 'Con viết 27 thành lập phương trước thì mới biết b bằng bao nhiêu. Sau đó mới nhận dạng, áp dụng hằng đẳng thức rồi ghi kết quả.', en: 'Write 27 as a cube first, so you know b. Then spot the form, apply the identity and write the result.' },
            explain: { vi: 'x³ − 27 = x³ − 3³ = (x − 3)(x² + 3x + 9).', en: 'x³ − 27 = x³ − 3³ = (x − 3)(x² + 3x + 9).' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ngoài đời, các hằng đẳng thức này giúp tính nhanh thể tích khối gỗ, khối xếp hình hay đất nặn.', en: 'In real life these identities give quick answers for the volume of wooden blocks, building cubes or modelling clay.' },
        figure: { svg: figShell, alt: { vi: 'Khối gỗ lập phương cạnh 10 cm vẽ đúng tỉ lệ, mỗi cạnh dài thêm 1 cm; phần thêm gồm các tấm và thanh mỏng 1 cm.', en: 'A wooden cube of side 10 cm drawn to scale, every edge 1 cm longer; the extra part is thin slabs and bars 1 cm thick.' } },
        questions: [
          { id: 'a-shell', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Người ta làm to khối gỗ lập phương cạnh 10 cm để mỗi cạnh dài thêm 1 cm như hình trên. Thể tích tăng thêm bao nhiêu xăng-ti-mét khối?', en: 'A wooden cube of side 10 cm is made bigger, each edge 1 cm longer, as in the picture. By how many cubic centimetres does the volume grow?' },
            answer: 331, tolerance: 0, unit: { vi: 'cm³', en: 'cm³' },
            commonErrors: [
              { value: 1, feedback: { vi: '1 cm³ chỉ là khối nhỏ b³ ở góc. Con còn thiếu 3 tấm 10 × 10 × 1 và 3 thanh 10 × 1 × 1.', en: '1 cm³ is only the small corner block b³. There are also 3 slabs 10 × 10 × 1 and 3 bars 10 × 1 × 1.' } },
              { value: 300, feedback: { vi: 'Con mới tính 3 tấm 10 × 10 × 1. Còn 3 thanh 10 cm³ và khối góc 1 cm³ nữa.', en: 'You counted only the 3 slabs 10 × 10 × 1. There are also 3 bars of 10 cm³ and the 1 cm³ corner.' } },
              { value: 330, feedback: { vi: 'Con quên khối góc 1 × 1 × 1 rồi.', en: 'You forgot the 1 × 1 × 1 corner block.' } },
              { value: 1331, feedback: { vi: '1 331 cm³ là thể tích cả khối mới (11³), còn đề hỏi phần tăng thêm là 1 331 − 1 000.', en: '1 331 cm³ is the whole new cube (11³). The question asks how much it grew: 1 331 − 1 000.' } }
            ],
            wrongFeedback: { vi: 'Phần tăng thêm là 3a²b + 3ab² + b³ với a = 10, b = 1.', en: 'The extra part is 3a²b + 3ab² + b³ with a = 10, b = 1.' },
            explain: { vi: '11³ − 10³ = 3 · 100 · 1 + 3 · 10 · 1 + 1 = 331 cm³.', en: '11³ − 10³ = 3 · 100 · 1 + 3 · 10 · 1 + 1 = 331 cm³.' } },

          { id: 'a-rubik', type: 'mcq', kind: 'real-world',
            figure: { svg: figRubik, alt: { vi: 'Khối 4 × 4 × 4 gồm các khối nhỏ, bị lấy mất một góc 2 × 2 × 2 (viền đỏ nét đứt).', en: 'A 4 × 4 × 4 block of small cubes with a 2 × 2 × 2 corner taken away (red dashed outline).' } },
            prompt: { vi: 'Khối xếp hình 4 × 4 × 4 bị lấy mất một góc 2 × 2 × 2 như hình. Phép tính nào cho đúng số khối nhỏ còn lại?', en: 'A 4 × 4 × 4 building block loses a 2 × 2 × 2 corner, as in the picture. Which calculation gives the number of small cubes left?' },
            options: [
              { text: { vi: '(4 − 2)(16 + 8 + 4) = 56', en: '(4 − 2)(16 + 8 + 4) = 56' }, correct: true, feedback: { vi: 'Chính xác. Ta có 4³ − 2³ = (a − b)(a² + ab + b²) = 2 · 28 = 56, đúng bằng 64 − 8.', en: 'Right. 4³ − 2³ = (a − b)(a² + ab + b²) = 2 · 28 = 56, which is 64 − 8.' } },
              { text: { vi: '(4 − 2)³ = 8', en: '(4 − 2)³ = 8' }, feedback: { vi: '(4 − 2)³ là một khối cạnh 2, không phải phần còn lại. Con nhầm a³ − b³ với (a − b)³.', en: '(4 − 2)³ is one block of side 2, not what is left. You mixed up a³ − b³ with (a − b)³.' } },
              { text: { vi: '(4 − 2)(16 − 8 + 4) = 24', en: '(4 − 2)(16 − 8 + 4) = 24' }, feedback: { vi: 'Ngoặc sau sai dấu. Với hiệu hai lập phương thì ab mang dấu cộng.', en: 'The second bracket has the wrong sign. In a difference of two cubes, ab has a plus sign.' } },
              { text: { vi: '(4 − 2)(4 + 2)² = 72', en: '(4 − 2)(4 + 2)² = 72' }, feedback: { vi: '(4 + 2)² = 36 có tới 2ab. Ngoặc đúng là a² + ab + b² = 28, chỉ có một ab.', en: '(4 + 2)² = 36 has 2ab. The right bracket is a² + ab + b² = 28, with one ab.' } }
            ],
            explain: { vi: 'Lấy một khối lập phương nhỏ khỏi góc khối lớn thì phần còn lại là a³ − b³ = (a − b)(a² + ab + b²).', en: 'Taking a cube out of the corner of a cube leaves a³ − b³ = (a − b)(a² + ab + b²).' } },

          { id: 'a-clay', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Con có hai khối đất nặn hình lập phương, cạnh 3 cm và cạnh 1 cm. Nặn chung lại thì được bao nhiêu xăng-ti-mét khối đất?', en: 'You have two cubes of modelling clay, with edges 3 cm and 1 cm. Pressed together, how many cubic centimetres of clay is that?' },
            answer: 28, tolerance: 0, unit: { vi: 'cm³', en: 'cm³' },
            commonErrors: [
              { value: 64, feedback: { vi: '64 = (3 + 1)³ là khối cạnh 4 cm. Hai khối cộng lại chỉ là 3³ + 1³ thôi.', en: '64 = (3 + 1)³ is a cube of edge 4 cm. The two cubes together are only 3³ + 1³.' } },
              { value: 10, feedback: { vi: 'Con tính nhầm 3² + 1² rồi. Thể tích phải là lập phương 3³ + 1³.', en: 'You added 3² + 1². Volume uses cubes: 3³ + 1³.' } },
              { value: 52, feedback: { vi: 'Con dùng nhầm a² + ab + b² = 13 rồi. Với tổng hai lập phương thì ngoặc phải là a² − ab + b² = 7.', en: 'You used a² + ab + b² = 13. For a sum of two cubes the bracket is a² − ab + b² = 7.' } }
            ],
            wrongFeedback: { vi: 'Tổng thể tích là 3³ + 1³ = (3 + 1)(9 − 3 + 1).', en: 'The total volume is 3³ + 1³ = (3 + 1)(9 − 3 + 1).' },
            explain: { vi: '3³ + 1³ = 27 + 1 = 28 cm³ = 4 · 7. Không đủ nặn khối cạnh 4 cm, vì khối đó cần 64 cm³.', en: '3³ + 1³ = 27 + 1 = 28 cm³ = 4 · 7. Not enough for a cube of edge 4 cm, which needs 64 cm³.' } }
        ],
        mission: { vi: 'Con dùng 27 khối xếp hình nhỏ bằng nhau (hoặc 27 viên đường) ghép thành một khối lập phương 3 × 3 × 3. Tách khối đó thành 1 khối 2 × 2 × 2, 3 tấm 2 × 2 × 1, 3 thanh 2 × 1 × 1 và 1 khối lẻ. Đếm lại xem có đúng 8 + 12 + 6 + 1 = 27 không nhé.', en: 'Use 27 equal small building cubes (or 27 sugar cubes) to build a 3 × 3 × 3 cube. Split it into 1 block 2 × 2 × 2, 3 slabs 2 × 2 × 1, 3 bars 2 × 1 × 1 and 1 single cube. Count again: is it 8 + 12 + 6 + 1 = 27?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'why-8', front: { vi: 'Vì sao (a + b)³ không bằng a³ + b³?', en: 'Why is (a + b)³ not equal to a³ + b³?' },
            back: { vi: 'Khối lập phương cạnh a + b có 8 khối: a³, b³, 3 khối a²b và 3 khối ab². Viết a³ + b³ là bỏ sót 6 khối ở giữa.', en: 'The cube of side a + b has 8 blocks: a³, b³, 3 blocks a²b and 3 blocks ab². Writing a³ + b³ leaves out the 6 middle blocks.' } },
          { id: 'layers', front: { vi: 'Cắt khối (a + b)³ thành hai lớp thì mỗi lớp có thể tích bao nhiêu?', en: 'If the cube (a + b)³ is cut into two layers, what is the volume of each layer?' },
            back: { vi: 'Lớp dày a là a(a + b)², lớp dày b là b(a + b)². Cộng lại được (a + b)³.', en: 'The layer a thick is a(a + b)², the layer b thick is b(a + b)². Together they make (a + b)³.' } },
          { id: 'signs', front: { vi: 'Dấu của các hạng tử trong (a − b)³ đi theo quy luật nào?', en: 'What pattern do the signs in (a − b)³ follow?' },
            back: { vi: 'Dấu đổi lần lượt: a³ − 3a²b + 3ab² − b³. Hạng tử có b mũ lẻ mang dấu trừ.', en: 'They take turns: a³ − 3a²b + 3ab² − b³. Terms with an odd power of b are negative.' } },
          { id: 'diff-pic', front: { vi: 'Làm sao nhìn ra a³ − b³ = (a − b)(a² + ab + b²) bằng hình?', en: 'How can a picture show a³ − b³ = (a − b)(a² + ab + b²)?' },
            back: { vi: 'Cắt khối b³ khỏi góc khối a³. Phần còn lại là 3 tấm cùng dày a − b, mặt trên là a², ab, b².', en: 'Cut the block b³ from the corner of the block a³. What is left is 3 slabs, each a − b thick, with tops a², ab, b².' } },
          { id: 'sum-formula', front: { vi: 'Viết a³ + b³ thành tích như thế nào?', en: 'How do you write a³ + b³ as a product?' },
            back: { vi: 'a³ + b³ = (a + b)(a² − ab + b²). Trong ngoặc chỉ trừ một ab, nên đó không phải (a − b)².', en: 'a³ + b³ = (a + b)(a² − ab + b²). The bracket subtracts only one ab, so it is not (a − b)².' } },
          { id: 'myth-cube', front: { vi: 'Một bạn viết (a + b)³ = a³ + b³. Con hãy lấy một ví dụ chứng tỏ bạn ấy sai.', en: 'A friend writes (a + b)³ = a³ + b³. Give an example that shows it is wrong.' },
            back: { vi: 'Với a = 2, b = 1, ta có (2 + 1)³ = 27, còn 8 + 1 = 9.', en: 'Take a = 2, b = 1: (2 + 1)³ = 27, but 8 + 1 = 9.' } },
          { id: 'mental-cube', front: { vi: 'Tính nhẩm 11³ và 9³ như thế nào?', en: 'How do you work out 11³ and 9³ in your head?' },
            back: { vi: '11³ = 1 000 + 300 + 30 + 1 = 1 331. 9³ = 1 000 − 300 + 30 − 1 = 729.', en: '11³ = 1 000 + 300 + 30 + 1 = 1 331. 9³ = 1 000 − 300 + 30 − 1 = 729.' } },
          { id: 'link-square', front: { vi: 'Hằng đẳng thức (a + b)² của bài trước giúp gì khi tính (a + b)³?', en: 'How does the identity (a + b)² from the last lesson help with (a + b)³?' },
            back: { vi: '(a + b)³ = (a + b)(a² + 2ab + b²). Nhân ra rồi gom đơn thức đồng dạng là được a³ + 3a²b + 3ab² + b³.', en: '(a + b)³ = (a + b)(a² + 2ab + b²). Multiply out and combine like terms to get a³ + 3a²b + 3ab² + b³.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
