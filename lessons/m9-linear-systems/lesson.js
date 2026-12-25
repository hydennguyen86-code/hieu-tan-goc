/* [Opus] m9-linear-systems - Hệ hai phương trình bậc nhất hai ẩn (Toán 9, Chương I).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * Every line on a grid is drawn from its equation with the widget model (M.svgLine -> M.linePoints), never by eye.
 * Line (1) is solid blue, line (2) dashed orange, the equation obtained by adding is dotted purple.
 * v6 (25/12/2026): numbers of the questions no longer appear in the learning part; prices, ages and speeds are made up ("giả sử").
 * Learning part: x + y = 4, x − y = 2 -> (3; 1) · y = 2x, x + y = 9 -> (3; 6) · x − y = 1, 2x + 3y = 12 -> (3; 2)
 *   2x + 3y = 13, x + 2y = 8 -> (2; 3) · x + y = 36, 2x + 4y = 100 -> (22; 14)
 * Questions: 3x + 4y = 10, 2x − 5y = −1 -> (2; 1) · x − y = 4, 3x − 2y = 13 -> (5; 1) · 2x − y = 6, x + 2y = 8 -> (4; 2)
 *   5x − 2y = 4, 5x + 3y = 19 -> (2; 3) · x + 2y = 17, 3x − 2y = −5 -> (3; 7) · 3x + y = 11, 5x + 2y = 18 -> (4; −1)
 *   x + y = 9, 60x + 40y = 440 -> (4; 5) · x = 3y, x + 12 = 2(y + 12) -> (36; 12) · x + y = 18, x − y = 6 -> (12; 6)
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m9-linear-systems/line-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#2563eb', BLUE_T = '#1d4ed8',
    ORANGE = '#c2410c', PURPLE = '#6d28d9', BROWN = '#7c4a1e', DASH = '13 8', DOTS = '2 9';

  /** a label; one string when both languages read the same */
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor }); }
  function F(x, y, s, color, size, anchor) { return lab(x, y, s, s, color, size, anchor); }
  function pairT(px, py, x, y, color, size) { return lab(px, py, '(' + x + '; ' + y + ')', '(' + x + ', ' + y + ')', color || RED, size || 24); }
  function tick(x, y) { return '<path class="ok" d="M' + x + ',' + (y + 9) + ' l7,8 l13,-17" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path class="bad" d="M' + x + ',' + y + ' l18,18 M' + (x + 18) + ',' + y + ' l-18,18" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>'; }
  function line1(v, a, b, c, w) { return M.svgLine(v, a, b, c, BLUE, { width: w || 4 }); }
  function line2(v, a, b, c) { return M.svgLine(v, a, b, c, ORANGE, { dash: DASH }); }
  function dot(v, x, y, color, o) { return M.svgPoint(v, x, y, color, o); }
  /** an equation with a sample of its line under it (n = 1 solid, 2 dashed, 3 dotted) */
  function eqKey(x, y, s, n) {
    var c = [BLUE_T, ORANGE, PURPLE][n - 1];
    return F(x, y, s, c, 23) + '<line class="key" x1="' + (x - 48) + '" y1="' + (y + 14) + '" x2="' + (x + 48) + '" y2="' + (y + 14) + '" stroke="' + [BLUE, ORANGE, PURPLE][n - 1] + '" stroke-width="4" stroke-linecap="round"' + (n > 1 ? ' stroke-dasharray="' + (n === 2 ? DASH : DOTS) + '"' : '') + '/>';
  }
  /** grid at the left of a card, 26 units for 1; returns { v, s } */
  function plane(box, u) { var v = M.view(box, 44, 38, u || 26); return { v: v, s: M.svgPlane(v, { from: 0 }) }; }

  /* ---------- little animals ---------- */
  function hen(cx, cy, s) {
    s = s || 1;
    return '<g class="hen"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + 15 * s + '" ry="' + 11 * s + '" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      '<circle cx="' + (cx + 12 * s) + '" cy="' + (cy - 11 * s) + '" r="' + 7 * s + '" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      '<circle cx="' + (cx + 11 * s) + '" cy="' + (cy - 19 * s) + '" r="' + 3.2 * s + '" fill="#dc2626"/>' +
      '<path d="M' + (cx + 18 * s) + ',' + (cy - 12 * s) + ' l' + 6 * s + ',' + 2 * s + ' l-' + 6 * s + ',' + 2 * s + ' z" fill="#f59e0b"/>' +
      '<circle cx="' + (cx + 14 * s) + '" cy="' + (cy - 12 * s) + '" r="' + 1.4 * s + '" fill="#1e293b"/>' +
      '<path d="M' + (cx - 4 * s) + ',' + (cy + 10 * s) + ' v' + 9 * s + ' M' + (cx + 4 * s) + ',' + (cy + 10 * s) + ' v' + 9 * s + '" stroke="#b45309" stroke-width="2.2"/></g>';
  }
  function dog(cx, cy, s) {
    s = s || 1;
    return '<g class="dog"><rect x="' + (cx - 18 * s) + '" y="' + (cy - 8 * s) + '" width="' + 30 * s + '" height="' + 15 * s + '" rx="' + 7 * s + '" fill="#e7b98a" stroke="' + BROWN + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 14 * s) + ',' + (cy + 6 * s) + ' v' + 11 * s + ' M' + (cx - 7 * s) + ',' + (cy + 6 * s) + ' v' + 11 * s + ' M' + (cx + 3 * s) + ',' + (cy + 6 * s) + ' v' + 11 * s + ' M' + (cx + 9 * s) + ',' + (cy + 6 * s) + ' v' + 11 * s +
      ' M' + (cx - 18 * s) + ',' + (cy - 4 * s) + ' l-' + 7 * s + ',-' + 7 * s + '" stroke="' + BROWN + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="' + (cx + 15 * s) + '" cy="' + (cy - 11 * s) + '" r="' + 8 * s + '" fill="#e7b98a" stroke="' + BROWN + '" stroke-width="2"/>' +
      '<ellipse cx="' + (cx + 10 * s) + '" cy="' + (cy - 15 * s) + '" rx="' + 3 * s + '" ry="' + 6 * s + '" fill="' + BROWN + '"/>' +
      '<circle cx="' + (cx + 18 * s) + '" cy="' + (cy - 13 * s) + '" r="' + 1.4 * s + '" fill="#1e293b"/><circle cx="' + (cx + 23 * s) + '" cy="' + (cy - 9 * s) + '" r="' + 2 * s + '" fill="#1e293b"/></g>';
  }

  /* ---------- the balance (substitution) ---------- */
  function itemX(color) {
    return { w: 30, h: 30, draw: function (x, y) {
      return '<g class="w-x"><rect x="' + x + '" y="' + y + '" width="30" height="30" rx="5" fill="#bfdbfe" stroke="' + (color || BLUE_T) + '" stroke-width="2.5"/>' + F(x + 15, y + 21.5, 'x', BLUE_T, 22) + '</g>';
    } };
  }
  function itemY() {
    return { w: 36, h: 38, draw: function (x, y) {
      return '<g class="w-y"><path d="M' + (x + 11) + ',' + y + ' h14 l-3,8 h-8 z" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/><rect x="' + x + '" y="' + (y + 8) + '" width="36" height="30" rx="10" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' + F(x + 18, y + 29.5, 'y', ORANGE, 22) + '</g>';
    } };
  }
  /** n unit weights, 3 per row; colors[i] optional */
  function itemUnits(n, colors) {
    var rows = Math.ceil(n / 3);
    return { w: 40, h: rows * 14 - 2, draw: function (x, y) {
      var s = '';
      for (var i = 0; i < n; i++) {
        var r = Math.floor(i / 3), c = i % 3;
        s += '<rect class="unit" x="' + (x + c * 14) + '" y="' + (y + r * 14) + '" width="12" height="12" rx="2" fill="' + (colors && colors[i] || '#cbd5e1') + '" stroke="#475569" stroke-width="1.2"/>';
      }
      return s;
    } };
  }
  function row(items, cx, bottom) {
    var gap = 4, w = items.reduce(function (t, it) { return t + it.w; }, 0) + gap * (items.length - 1), x = cx - w / 2, s = '';
    items.forEach(function (it) { s += it.draw(x, bottom - it.h); x += it.w + gap; });
    return s;
  }
  /** a level balance centred at cx: beam at beamY, pans at plateY, pan width pw; left/right = item lists */
  function balance(cx, half, beamY, plateY, pw, left, right) {
    var s = '', g = '#475569';
    s += '<path d="M' + (cx - 22) + ',' + (plateY + 44) + ' h44 l-14,-12 h-16 z" fill="' + g + '"/>';
    s += '<line x1="' + cx + '" y1="' + beamY + '" x2="' + cx + '" y2="' + (plateY + 33) + '" stroke="' + g + '" stroke-width="5"/>';
    s += '<line x1="' + (cx - half) + '" y1="' + beamY + '" x2="' + (cx + half) + '" y2="' + beamY + '" stroke="' + g + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + beamY + '" r="6" fill="#f8fafc" stroke="' + g + '" stroke-width="3"/>';
    [-1, 1].forEach(function (k) {
      var px = cx + k * half;
      s += '<path d="M' + px + ',' + beamY + ' L' + (px - pw / 2) + ',' + plateY + ' M' + px + ',' + beamY + ' L' + (px + pw / 2) + ',' + plateY + '" stroke="#94a3b8" stroke-width="1.6" fill="none"/>';
      s += '<path d="M' + (px - pw / 2 - 4) + ',' + plateY + ' h' + (pw + 8) + ' q-8,9 -' + (pw / 2 + 4) + ',9 q-' + (pw / 2 - 4) + ',0 -' + (pw / 2 + 4) + ',-9 z" fill="#e2e8f0" stroke="' + g + '" stroke-width="2"/>';
      s += row(k < 0 ? left : right, px, plateY - 1);
    });
    return s;
  }

  /* ---------- three cases: crossing, parallel, same line (each on a small grid −3..3) ---------- */
  var BOX3 = { xmin: -3, xmax: 3, ymin: -3, ymax: 3 };
  var CASES = [
    { id: 'one', eqs: [[1, -1, 0], [1, 1, 2]], vi: ['cắt nhau', '1 nghiệm'], en: ['crossing', '1 solution'], n: '1' },
    { id: 'none', eqs: [[-1, 1, 1], [-1, 1, -1]], vi: ['song song', 'vô nghiệm'], en: ['parallel', 'no solution'], n: '0' },
    { id: 'many', eqs: [[1, 1, 1], [2, 2, 2]], vi: ['trùng nhau', 'vô số nghiệm'], en: ['the same line', 'infinitely many'], n: '∞' }
  ];
  var CASE_INK = [RED, ORANGE, PURPLE];
  function caseGrid(k, X0, Y0, u) {
    var c = CASES[k], v = M.view(BOX3, X0, Y0, u), a = c.eqs[0], b = c.eqs[1], s = M.svgPlane(v, { labels: false });
    s += line1(v, a[0], a[1], a[2], k === 2 ? 7 : 4) + line2(v, b[0], b[1], b[2]);
    if (k === 0) { var r = M.solve(1, -1, 0, 1, 1, 2); s += dot(v, r.x, r.y, RED, { r: 6 }); }
    return '<g class="case" data-kind="' + c.id + '">' + s + '</g>';
  }
  /** three grids side by side with the number of solutions under each */
  function threeAcross(y0, u, labelY) {
    return [0, 1, 2].map(function (k) { var cx = 68 + k * 127; return caseGrid(k, cx - 3 * u, y0, u) + F(cx, labelY, CASES[k].n, CASE_INK[k], 30); }).join('');
  }

  /* ---------- hook: 36 heads in a pen ---------- */
  var figHook = (function () {
    var s = '<rect x="18" y="16" width="190" height="172" rx="10" fill="#fefce8" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < 36; i++) {
      var r = Math.floor(i / 6), c = i % 6;
      s += '<circle class="head" cx="' + (43 + c * 28) + '" cy="' + (40 + r * 25) + '" r="9.5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    }
    s += lab(113, 216, '36 cái đầu', '36 heads');
    s += hen(262, 86, 1.4) + dog(344, 88, 1.25);
    s += lab(262, 150, '? gà', '? hens', '#92400e') + lab(346, 150, '? chó', '? dogs', BROWN);
    return card(s, 250);
  })();

  /* ---------- chain 1: one equation x + y = 4 ---------- */
  var fig1Table = (function () {
    var s = F(200, 42, 'x + y = 4', BLUE_T, 28);
    s += F(42, 101, 'x', INK, 24) + F(42, 151, 'y', INK, 24);
    [0, 1, 2, 3, 4].forEach(function (x, i) {
      var cx = 100 + i * 64;
      s += '<rect class="pair" data-x="' + x + '" data-y="' + (4 - x) + '" x="' + (cx - 27) + '" y="68" width="54" height="98" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
      s += F(cx, 101, String(x), BLUE_T, 24) + F(cx, 151, String(4 - x), BLUE_T, 24);
    });
    return card(s + lab(200, 200, 'mỗi cột là một cặp (x; y)', 'each column is a pair (x, y)'), 236);
  })();
  var BOX1 = { xmin: -1, xmax: 5, ymin: -1, ymax: 5 }, FIVE = [0, 1, 2, 3, 4];
  function five(v) { return FIVE.map(function (x) { return dot(v, x, 4 - x, BLUE, { r: 6 }); }).join(''); }
  var fig1Points = (function () {
    var g = plane(BOX1);
    return card(g.s + five(g.v) + F(312, 74, 'x + y = 4', BLUE_T, 24) + lab(312, 120, '5 điểm', '5 points'), 232);
  })();
  var fig1Line = (function () {
    var g = plane(BOX1);
    return card(g.s + line1(g.v, 1, 1, 4) + five(g.v) + dot(g.v, 1, 1, RED, { r: 7 }) + eqKey(312, 60, 'x + y = 4', 1) + pairT(312, 122, 1, 1, RED, 22) + F(312, 184, '1 + 1 ≠ 4', RED, 23), 240);
  })();
  var kpLine = (function () { var g = plane(BOX1); return card(g.s + line1(g.v, 1, 1, 4) + five(g.v) + eqKey(312, 90, 'x + y = 4', 1), 232); })();

  /* ---------- chain 2: the system x + y = 4, x − y = 2 ---------- */
  var BOX2 = { xmin: -1, xmax: 5, ymin: -2, ymax: 5 };
  function twoLines() { var g = plane(BOX2); return { v: g.v, s: g.s + line1(g.v, 1, 1, 4) + line2(g.v, 1, -1, 2) }; }
  var fig2Cross = (function () {
    var g = twoLines();
    return card(g.s + dot(g.v, 3, 1, RED, { guides: true, r: 8 }) + eqKey(312, 58, 'x + y = 4', 1) + eqKey(312, 106, 'x − y = 2', 2) + pairT(312, 222, 3, 1, RED, 26), 258);
  })();
  var fig2Check = card(F(200, 48, 'x = 3, y = 1', RED, 28) + F(180, 106, '3 + 1 = 4', BLUE_T, 30) + tick(284, 86) + F(180, 162, '3 − 1 = 2', ORANGE, 30) + tick(284, 142) +
    lab(200, 206, 'đúng cả hai', 'both are true', GREEN), 240);
  var fig2Cases = (function () {
    var s = '';
    [0, 1, 2].forEach(function (k) {
      var y = 22 + k * 122;
      s += caseGrid(k, 30, y, 16) + lab(262, y + 30, CASES[k].vi[0], CASES[k].en[0]) + lab(262, y + 80, CASES[k].vi[1], CASES[k].en[1], CASE_INK[k], 23);
    });
    return card(s, 382);
  })();

  /* ---------- chain 3: substitution as a balance (y = 2x, x + y = 9) ---------- */
  var figBal1 = card(
    balance(100, 52, 40, 134, 70, [itemY()], [itemX(), itemX()]) + F(100, 212, 'y = 2x', ORANGE, 23) +
    balance(300, 52, 40, 134, 74, [itemX(), itemY()], [itemUnits(9)]) + F(300, 212, 'x + y = 9', INK, 23) +
    '<line x1="200" y1="24" x2="200" y2="210" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>', 232);
  var figBal2 = card(balance(136, 66, 40, 134, 104, [itemX(), itemX(ORANGE), itemX(ORANGE)], [itemUnits(9)]) +
    F(136, 212, 'x + 2x = 9', INK, 23) + F(326, 88, '3x = 9', INK, 26) + F(326, 142, 'x = 3', GREEN, 28), 232);
  var figBal3 = card(balance(136, 66, 40, 134, 104, [itemUnits(9, ['#bfdbfe', '#bfdbfe', '#bfdbfe', '#fdba74', '#fdba74', '#fdba74', '#fdba74', '#fdba74', '#fdba74'])], [itemUnits(9)]) +
    F(136, 212, '3 + 6 = 9', INK, 23) + tick(210, 194) + F(326, 66, 'y = 2 · 3', ORANGE, 23) + F(326, 112, 'y = 6', GREEN, 28) + pairT(326, 166, 3, 6, RED, 26), 232);
  var figBracket = card(
    F(200, 40, 'x = y + 1', BLUE_T, 24) + F(200, 82, '2x + 3y = 12', INK, 24) + arrow(200, 92, 200, 114, MUTED, 3.5) + F(200, 146, '2(y + 1) + 3y = 12', INK, 25) +
    F(92, 204, '2y + 2', GREEN, 26) + tick(158, 186) + F(268, 204, '2y + 1', RED, 26) + cross(334, 186), 226);

  /* ---------- chain 4: elimination ---------- */
  /** rows [xTerm, yTerm, right side, colour, y], right-aligned in columns; mark = column 0 or 1 that cancels */
  function stack(rows, ruleY, mark) {
    var s = '', end = [150, 236, 336];
    rows.forEach(function (r, i) {
      if (i < 2 && mark !== undefined) { var w = [66, 68][mark]; s += '<rect class="gone" x="' + (end[mark] - w + 10) + '" y="' + (r[4] - 25) + '" width="' + w + '" height="35" rx="9" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>'; }
      [0, 1, 2].forEach(function (k) { if (r[k]) s += F(end[k], r[4], r[k], r[3], 26, 'end'); });
    });
    return s + '<line x1="70" y1="' + ruleY + '" x2="350" y2="' + ruleY + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  var figAdd = card(stack([['x', '+ y', '= 4', BLUE_T, 48], ['x', '− y', '= 2', ORANGE, 96], ['2x', '', '= 6', PURPLE, 152]], 118, 1) + F(48, 96, '+', PURPLE, 28) + F(200, 200, 'x = 3', GREEN, 28), 222);
  var figAddLine = (function () {
    var g = twoLines();
    return card(g.s + M.svgLine(g.v, 2, 0, 6, '#7c3aed', { width: 5, dash: DOTS }) + dot(g.v, 3, 1, RED, { r: 8 }) + eqKey(312, 90, '2x = 6', 3) + F(312, 222, 'x = 3', PURPLE, 26), 258);
  })();
  var figNoCancel = card(stack([['2x', '+ 3y', '= 13', BLUE_T, 48], ['x', '+ 2y', '= 8', ORANGE, 96], ['3x', '+ 5y', '= 21', RED, 152]], 118) + F(48, 96, '+', PURPLE, 28) +
    lab(200, 198, 'vẫn còn hai ẩn', 'still two unknowns', RED), 232);
  var figTimes = card(stack([['2x', '+ 3y', '= 13', BLUE_T, 48], ['−2x', '− 4y', '= −16', ORANGE, 96], ['', '− y', '= −3', PURPLE, 152]], 118, 0) + F(38, 96, '+', PURPLE, 28) + F(200, 200, 'y = 3', GREEN, 28), 222);
  var figBack = card(F(200, 50, 'x + 2 · 3 = 8', INK, 28) + F(200, 104, 'x = 8 − 6 = 2', INK, 28) + pairT(200, 164, 2, 3, RED, 30), 206);

  /* ---------- chain 5: hens and dogs (36 heads, 100 legs) ---------- */
  var figTable = (function () {
    var s = '', X = [14, 158, 268, 386], Y = [14, 74, 126, 178, 230];
    s += '<path d="' + Y.map(function (y) { return 'M14,' + y + ' H386'; }).join(' ') + ' ' + X.map(function (x) { return 'M' + x + ',14 V230'; }).join(' ') + '" fill="none" stroke="#94a3b8" stroke-width="2"/>';
    s += lab(213, 40, 'số con', 'animals') + lab(327, 40, 'chân', 'legs');
    s += hen(38, 98, 0.85) + dog(38, 148, 0.75) + lab(109, 97, '2 chân', '2 legs') + lab(109, 149, '4 chân', '4 legs') + lab(86, 201, 'tổng', 'total');
    s += F(213, 109, 'x', BLUE_T, 26) + F(327, 109, '2x', BLUE_T, 26) + F(213, 161, 'y', ORANGE, 26) + F(327, 161, '4y', ORANGE, 26) + F(213, 213, '36', INK, 26) + F(327, 213, '100', INK, 26);
    return card(s + F(100, 268, 'x + y = 36', INK, 23) + F(288, 268, '2x + 4y = 100', INK, 23), 288);
  })();
  var figLegs = (function () {
    var k = 3.4, x0 = 30, a = 72 * k, b = 28 * k, s = '';
    s += '<rect class="seg" data-legs="72" x="' + x0 + '" y="66" width="' + a + '" height="36" fill="#93c5fd" stroke="' + BLUE_T + '" stroke-width="2"/>';
    s += '<rect class="seg" data-legs="28" x="' + (x0 + a) + '" y="66" width="' + b + '" height="36" fill="#e7b98a" stroke="' + BROWN + '" stroke-width="2"/>';
    s += F(x0 + a / 2, 92, '72', INK, 24) + F(x0 + a + b / 2, 92, '28', INK, 24);
    s += lab(x0 + a / 2 - 6, 32, 'mỗi con 2 chân', '2 legs each', BLUE_T) + lab(x0 + a + b / 2, 32, 'còn thừa', 'left over', BROWN);
    s += F(200, 140, '2x + 4y = 100', INK, 24) + F(200, 176, '2x + 2y = 72', BLUE_T, 24) + F(66, 176, '−', INK, 28) + '<line x1="100" y1="188" x2="300" y2="188" stroke="' + INK + '" stroke-width="3"/>' + F(200, 220, '2y = 28', BROWN, 26);
    return card(s, 238);
  })();
  var figAnimals = (function () {
    var s = '', i;
    for (i = 0; i < 22; i++) s += hen(28 + (i % 11) * 23, 44 + Math.floor(i / 11) * 34, 0.55);
    for (i = 0; i < 14; i++) s += dog(30 + (i % 7) * 37, 126 + Math.floor(i / 7) * 34, 0.62);
    s += lab(340, 60, '22 gà', '22 hens', '#92400e', 24) + lab(340, 144, '14 chó', '14 dogs', BROWN, 24);
    return card(s + F(190, 218, '44 + 56 = 100', INK, 26) + tick(318, 200), 238);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#ffffff') + '" stroke="' + stroke + '" stroke-width="3"/>'; }
    var s = cell(30, 12, 340, 60, PURPLE, '#ede9fe') + lab(200, 38, 'Hệ hai phương trình', 'Linear system', '#4c1d95', 24);
    var v = M.view(BOX2, 28, 108, 20);
    s += cell(10, 84, 380, 184, RED) + M.svgPlane(v, { labels: false }) + line1(v, 1, 1, 4) + line2(v, 1, -1, 2) + dot(v, 3, 1, RED, { r: 7 });
    s += eqKey(274, 122, 'x + y = 4', 1) + eqKey(274, 168, 'x − y = 2', 2) + lab(274, 218, 'nghiệm chung', 'common solution', RED);
    s += cell(10, 280, 184, 180, ORANGE) + lab(102, 308, 'Thế', 'Substitute', ORANGE, 23) + F(102, 366, 'y = 2x', ORANGE, 23) + arrow(102, 376, 102, 398, MUTED, 3.5) + F(102, 430, 'x + 2x = 9', INK, 23);
    s += cell(206, 280, 184, 180, PURPLE) + lab(298, 308, 'Cộng đại số', 'Eliminate', PURPLE, 23) + F(298, 366, 'x + y = 4', BLUE_T, 23) + F(298, 398, 'x − y = 2', ORANGE, 23) +
      '<line x1="236" y1="409" x2="360" y2="409" stroke="' + INK + '" stroke-width="3"/>' + F(298, 440, '2x = 6', PURPLE, 23);
    return card(s + cell(10, 472, 380, 176, MUTED) + threeAcross(492, 16, 628), 660);
  })();
  var kpCases = card(threeAcross(20, 18, 166), 186);

  /* ---------- questions ---------- */
  var figRead = (function () {
    var g = plane({ xmin: -1, xmax: 6, ymin: -1, ymax: 5 }, 24);
    return card(g.s + line2(g.v, 2, -1, 6) + line1(g.v, 1, 2, 8) + dot(g.v, 4, 2, INK, { r: 7 }) + eqKey(320, 66, 'x + 2y = 8', 1) + eqKey(320, 118, '2x − y = 6', 2), 226);
  })();
  var figTickets = (function () {
    function ticket(x, fill, stroke, price, vi, en) {
      return '<path d="M' + x + ',26 h166 v36 a10,10 0 0 0 0,20 v36 h-166 v-36 a10,10 0 0 0 0,-20 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' + lab(x + 83, 56, vi, en, stroke) + F(x + 83, 106, price, stroke, 28);
    }
    return card(ticket(22, '#dbeafe', BLUE_T, '60', 'người lớn', 'adult') + ticket(212, '#ffedd5', ORANGE, '40', 'trẻ em', 'child') + lab(200, 152, 'giá một vé, nghìn đồng', 'price, thousand dong', INK), 188);
  })();
  /* two homes 12 km apart. Top: towards each other. Bottom: the same way. Speeds are not drawn to scale. */
  var figRoad = (function () {
    var A = 65, B = 335;
    function home(x, y, fill) { return '<path d="M' + (x - 18) + ',' + y + ' v-20 l18,-15 l18,15 v20 z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
    function road(y) { return home(A, y, '#bfdbfe') + home(B, y, '#fed7aa') + '<line class="road" x1="' + (A - 20) + '" y1="' + y + '" x2="' + (B + 45) + '" y2="' + y + '" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round"/>'; }
    return card(lab(A, 28, 'nhà Nam', 'Nam’s', BLUE_T) + lab(B - 6, 28, 'nhà Khoa', 'Khoa’s', ORANGE) + '<path d="M' + A + ',66 H' + B + ' M' + A + ',60 v12 M' + B + ',60 v12" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + F(200, 55, '12 km', INK, 24) +
      road(124) + arrow(94, 108, 168, 108, BLUE, 5) + arrow(306, 108, 256, 108, ORANGE, 5) + lab(200, 152, 'ngược chiều', 'towards each other') +
      road(228) + arrow(94, 212, 168, 212, BLUE, 5) + arrow(358, 212, 386, 212, ORANGE, 5) + lab(200, 256, 'cùng chiều', 'the same way'), 292);
  })();

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0, https://im.kendallhunt.com/; words, numbers and pictures our own) */
  /* Two clubs: y = 10 + 5x and y = 20 + 3x (thousand dong). Vertical axis 3 px per thousand from O(62, 196), horizontal 30 px per session.
     The horizontal axis carries no numbers, so the meeting point has to be worked out; it only carries "?". */
  var CLUB = { ox: 62, oy: 196, py: 3, px: 30 };
  function clubLine(cls, start, each, colour, n, dash) {
    return '<path class="' + cls + '" d="M' + CLUB.ox + ' ' + (CLUB.oy - CLUB.py * start) + ' L' + (CLUB.ox + CLUB.px * n) + ' ' + (CLUB.oy - CLUB.py * (start + each * n)) + '" fill="none" stroke="' + colour + '" stroke-width="4" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  var picTwoClubsQ = card(
    '<path d="M' + CLUB.ox + ' ' + CLUB.oy + ' H386 M' + CLUB.ox + ' ' + CLUB.oy + ' V14" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<path d="M57 166 h10 M57 136 h10" stroke="' + MUTED + '" stroke-width="2.5"/>' + F(47, 174, '10', BLUE_T, 22, 'end') + F(47, 144, '20', ORANGE, 22, 'end') +
    clubLine('club-a', 10, 5, BLUE, 9) + clubLine('club-b', 20, 3, ORANGE, 9, DASH) +
    '<circle class="club-meet" cx="' + (CLUB.ox + 5 * CLUB.px) + '" cy="' + (CLUB.oy - 35 * CLUB.py) + '" r="6" fill="' + INK + '"/>' + F(212, 76, '?', INK, 26) +
    '<path d="M82 34 h34" stroke="' + BLUE + '" stroke-width="4"/>' + F(130, 41, 'A', BLUE_T, 24, 'start') + '<path d="M82 68 h36" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="' + DASH + '"/>' + F(130, 75, 'B', ORANGE, 24, 'start') +
    lab(376, 224, 'số buổi x', 'sessions x', INK, 22, 'end'), 256);

  function q(vi, en) { return { vi: vi, en: en }; }

  KL.registerLesson({
    id: 'm9-linear-systems',
    version: 6,
    minutes: 35,
    summary: { vi: 'Một phương trình hai ẩn có vô số nghiệm. Thêm phương trình thứ hai thì hai đường thẳng cắt nhau chốt lại đúng một cặp số.', en: 'One equation in two unknowns has infinitely many solutions. Add a second one, and two crossing lines pin down a single pair.' },

    terms: [
      { vi: 'phương trình bậc nhất hai ẩn', en: 'linear equation in two unknowns', note: { vi: 'dạng ax + by = c, với a, b không đồng thời bằng 0', en: 'of the form ax + by = c, where a and b are not both 0' } },
      { vi: 'nghiệm', en: 'solution', note: { vi: 'một cặp số (x; y) làm cho phương trình đúng', en: 'a pair of numbers (x, y) that makes the equation true' } },
      { vi: 'hệ hai phương trình bậc nhất hai ẩn', en: 'system of two linear equations in two unknowns', note: { vi: 'hai phương trình cần đúng cùng lúc; nghiệm của hệ là nghiệm chung', en: 'two equations that must be true at the same time; a solution of the system works in both' } },
      { vi: 'phương pháp thế', en: 'substitution method', note: { vi: 'rút một ẩn từ một phương trình rồi thế vào phương trình kia', en: 'write one unknown in terms of the other, then put it into the other equation' } },
      { vi: 'phương pháp cộng đại số', en: 'elimination method', note: { vi: 'nhân để hệ số của một ẩn đối nhau, rồi cộng hai phương trình', en: 'multiply so the coefficients of one unknown are opposite, then add the equations' } },
      { vi: 'hệ số', en: 'coefficient' },
      { vi: 'giao điểm', en: 'point of intersection' },
      { vi: 'vô nghiệm', en: 'no solution' },
      { vi: 'vô số nghiệm', en: 'infinitely many solutions' },
      { vi: 'mặt phẳng toạ độ', en: 'coordinate plane' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-16',
        title: { vi: 'Giải bài toán thực tế bằng lập hệ phương trình', en: 'Solving word problems with linear systems' },
        url: 'https://www.youtube.com/watch?v=2VkhsvwNJIk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm và nghiệm hệ hai phương trình bậc nhất', en: 'Concept and solutions of two-variable systems' },
        url: 'https://www.youtube.com/watch?v=XWhsGsCHR3Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Giải hệ hai phương trình bằng phương pháp thế', en: 'Solving linear systems by substitution' },
        url: 'https://www.youtube.com/watch?v=RNDYOjFT83g' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giải hệ phương trình bằng đồ thị (tiếng Anh)', en: 'Solving systems of linear equations by graphing' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('solving systems of linear equations by graphing') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phương pháp khử (cộng đại số), tiếng Anh', en: 'Solving systems by elimination' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('solving systems of equations by elimination') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trong chuồng có cả gà và chó. Con đếm được tất cả 36 cái đầu.', 'A pen holds both hens and dogs. You count 36 heads in all.'),
        figure: { svg: figHook, alt: q('Chuồng có 36 cái đầu xếp 6 hàng, mỗi hàng 6. Bên cạnh là một con gà và một con chó, dưới mỗi con có dấu hỏi.', 'A pen with 36 heads in 6 rows of 6. Beside it a hen and a dog, each with a question mark.') },
        prompt: q('Chỉ biết 36 cái đầu, con có tìm được số gà và số chó không?', 'Knowing only the 36 heads, can you find how many hens and how many dogs?'),
        options: [
          { text: q('Được, 18 gà và 18 chó, chia đôi là ra', 'Yes: 18 hens and 18 dogs, just split it in half') },
          { text: q('Chưa được, vì có rất nhiều cách đúng', 'Not yet: many different answers fit') },
          { text: q('Không bao giờ tìm được, kể cả khi đếm thêm', 'Never, even if you count something else') }
        ],
        answer: 1,
        reveal: q('Chỉ biết 36 cái đầu thì có tới 35 cách, từ 1 gà và 35 chó đến 35 gà và 1 chó. Mỗi cách là một cặp số làm cho x + y = 36 đúng. Đếm thêm được 100 cái chân thì chỉ còn đúng một cách. **Hai phương trình** mới chốt được một cặp số.', 'With only 36 heads there are 35 ways, from 1 hen and 35 dogs to 35 hens and 1 dog. Each way is a pair that makes x + y = 36 true. Count 100 legs as well and just one way is left. It takes **two equations** to pin down one pair.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Mỗi phương trình ax + by = c vẽ ra một đường thẳng. Có bốn trò. Ở mỗi hệ, con đoán trước rồi hình mới hiện kết quả. Chỉ lần đoán đầu tiên được tính.', 'Each equation ax + by = c draws one straight line. There are four games. For each system you guess first, then the picture shows the result. Only your first guess counts.'),
        widget: 'm9-linear-systems/line-lab',
        tasks: [
          { id: 'cross', auto: true, text: q('Trò “Dời đường”: con đoán đúng giao điểm mới ngay lần đầu ở 3 hệ.', 'Game “Move a line”: get the new crossing point right on the first try in 3 systems.') },
          { id: 'parallel', auto: true, text: q('Trò “Song song”: con chọn đúng số còn thiếu ngay lần đầu ở 3 hệ.', 'Game “Parallel”: pick the right missing number on the first try in 3 systems.') },
          { id: 'same', auto: true, text: q('Trò “Trùng nhau”: con chọn đúng số còn thiếu ngay lần đầu ở 3 hệ.', 'Game “Same line”: pick the right missing number on the first try in 3 systems.') },
          { id: 'steps', auto: true, text: q('Trò “Cộng để khử”: con đoán đúng phương trình thu được ngay lần đầu ở 3 hệ.', 'Game “Add to cancel”: get the resulting equation right on the first try in 3 systems.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Vì sao một phương trình lại vẽ ra cả một đường thẳng, còn hai phương trình thì chốt được một điểm? Con bắt đầu từ một phương trình.', 'Why does one equation draw a whole line, while two equations pin down one point? Start with one equation.') },
          { type: 'chain', title: q('Phương trình x + y = 4 có bao nhiêu nghiệm?', 'How many solutions does x + y = 4 have?'), items: [
            { svg: fig1Table, alt: q('Bảng hai hàng x và y với 5 cột: (0; 4), (1; 3), (2; 2), (3; 1), (4; 0).', 'A table with rows x and y and 5 columns: (0, 4), (1, 3), (2, 2), (3, 1), (4, 0).'),
              text: q('Nghiệm của x + y = 4 là một cặp số (x; y), như (1; 3) hay (4; 0), phải đủ hai số.', 'A solution of x + y = 4 is a pair of numbers (x, y), like (1, 3) or (4, 0). Both numbers are needed.') },
            { svg: fig1Points, alt: q('Lưới toạ độ với 5 điểm (0; 4), (1; 3), (2; 2), (3; 1), (4; 0) nằm thẳng hàng.', 'A coordinate grid with 5 points (0, 4), (1, 3), (2, 2), (3, 1), (4, 0) in a straight line.'),
              text: q('Chấm mỗi cặp thành một điểm trên mặt phẳng toạ độ. Năm điểm nằm thẳng hàng.', 'Mark each pair as a point on the coordinate plane. The five points lie in a straight line.') },
            { svg: fig1Line, alt: q('Đường thẳng x + y = 4 đi qua 5 điểm. Điểm đỏ (1; 1) nằm ngoài đường, vì 1 + 1 khác 4.', 'The line x + y = 4 through the 5 points. The red point (1, 1) is off the line, because 1 + 1 is not 4.'),
              text: q('Mọi điểm trên đường thẳng đều là nghiệm, nên có vô số nghiệm. Điểm (1; 1) nằm ngoài nên không phải nghiệm.', 'Every point on the line is a solution, so there are infinitely many. The point (1, 1) is off the line, so it is not one.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Ngộ nhận:** nghiệm của phương trình hai ẩn là một số. Thật ra mỗi nghiệm là **một cặp số (x; y)**, đổi chỗ hai số là thành cặp khác.', '**Myth:** a solution of an equation in two unknowns is one number. In fact it is **a pair (x, y)**, and swapping the two numbers gives a different pair.') },
          { type: 'chain', title: q('Hai phương trình thì tìm nghiệm chung', 'Two equations: find the common solution'), items: [
            { svg: fig2Cross, alt: q('Đường liền x + y = 4 và đường đứt x − y = 2 cắt nhau tại điểm đỏ (3; 1); hai đường gióng đi từ điểm đó tới hai trục.', 'The solid line x + y = 4 and the dashed line x − y = 2 cross at the red point (3, 1); guide lines run from it to both axes.'),
              text: q('Vẽ thêm đường x − y = 2. Hai đường cắt nhau tại đúng một điểm, đọc được là (3; 1).', 'Draw the line x − y = 2 as well. The two lines cross at exactly one point, which reads (3, 1).') },
            { svg: fig2Check, alt: q('Thế x = 3, y = 1 vào thấy 3 + 1 = 4 đúng và 3 − 1 = 2 cũng đúng.', 'Put x = 3, y = 1: 3 + 1 = 4 is true, 3 − 1 = 2 is true.'),
              text: q('Điểm chung nằm trên cả hai đường, nên cặp (3; 1) làm cả hai phương trình đều đúng. Đó là nghiệm của hệ.', 'The common point is on both lines, so the pair (3, 1) makes both equations true. It is the solution of the system.') },
            { svg: fig2Cases, alt: q('Ba lưới nhỏ: hai đường cắt nhau, 1 nghiệm; hai đường song song, vô nghiệm; hai đường trùng nhau, vô số nghiệm.', 'Three small grids: two lines crossing, 1 solution; two parallel lines, no solution; two lines on top of each other, infinitely many.'),
              text: q('Hai đường cắt nhau thì hệ có một nghiệm, song song thì vô nghiệm, trùng nhau thì vô số nghiệm.', 'Crossing lines give one solution, parallel lines give none, and the same line gives infinitely many.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Ngộ nhận:** hệ nào cũng có đúng một nghiệm. Hệ x + y = 3 và x + y = 5 vô nghiệm, vì một tổng không thể vừa là 3 vừa là 5.', '**Myth:** every system has exactly one solution. The system x + y = 3 and x + y = 5 has none, because one sum cannot be both 3 and 5.') },
          { type: 'check', question: { id: 'c-count', type: 'mcq',
            prompt: q('Cho hệ x − 2y = 3 và 3x − 6y = m. Với m nào thì hệ có nghiệm?', 'Take the system x − 2y = 3 and 3x − 6y = m. For which m does it have a solution?'),
            options: [
              { text: q('Chỉ m = 9', 'Only m = 9'), correct: true, feedback: q('3x − 6y gấp ba x − 2y, nên vế phải cũng phải gấp ba.', '3x − 6y is three times x − 2y, so the right side must be three times as big too.') },
              { text: q('Chỉ m = 3', 'Only m = 3'), feedback: q('Chia cả hai vế của 3x − 6y = 3 cho 3, con được x − 2y = 1. So với phương trình đầu xem.', 'Divide both sides of 3x − 6y = 3 by 3 and you get x − 2y = 1. Compare it with the first equation.') },
              { text: q('Mọi m khác 9', 'Every m except 9'), feedback: q('Thử m = 0. Khi đó x − 2y phải bằng 0, mà phương trình đầu lại bảo bằng 3.', 'Try m = 0. Then x − 2y must be 0, but the first equation says it is 3.') },
              { text: q('Mọi giá trị của m', 'Every value of m'), feedback: q('Thử m = 6. Khi đó x − 2y phải bằng 2, mà phương trình đầu lại bảo bằng 3.', 'Try m = 6. Then x − 2y must be 2, but the first equation says it is 3.') }
            ],
            explain: q('Với m = 9 hai đường trùng nhau, hệ có vô số nghiệm. Với m khác 9 hai đường song song, hệ vô nghiệm.', 'With m = 9 the two lines are the same and there are infinitely many solutions. With any other m they are parallel and there is none.') } },
          { type: 'chain', title: q('Phương pháp thế giống như đổi đồ trên cân', 'Substitution is like swapping things on a balance'), items: [
            { svg: figBal1, alt: q('Hai cái cân thăng bằng. Cân trái có túi y bằng hai hộp x. Cân phải có một hộp x và một túi y bằng 9 quả cân nhỏ.', 'Two level balances. Left: bag y balances two boxes x. Right: one box x and one bag y balance 9 small weights.'),
              text: q('Hệ y = 2x và x + y = 9. Cân thứ nhất cho biết túi y nặng bằng hai hộp x.', 'The system y = 2x and x + y = 9. The first balance says bag y weighs as much as two boxes x.') },
            { svg: figBal2, alt: q('Cân thăng bằng: ba hộp x, trong đó hai hộp viền cam thay cho túi y, bằng 9 quả cân nhỏ. Bên cạnh là 3x = 9, x = 3.', 'A level balance: three boxes x, two of them with orange edges in place of bag y, balance 9 small weights. Beside it: 3x = 9, x = 3.'),
              text: q('Ở cân thứ hai, thế túi y bằng hai hộp x. Chỉ còn một ẩn, 3x = 9 nên x = 3.', 'On the second balance, swap bag y for two boxes x. Only one unknown is left: 3x = 9, so x = 3.') },
            { svg: figBal3, alt: q('Cân thăng bằng: 3 quả cân xanh và 6 quả cân cam bằng 9 quả cân. Bên cạnh: y = 2 · 3 = 6, nghiệm (3; 6).', 'A level balance: 3 blue and 6 orange weights balance 9 weights. Beside it: y = 2 · 3 = 6, solution (3, 6).'),
              text: q('Đừng dừng ở x. Thế x = 3 vào y = 2x được y = 6. Nghiệm của hệ là (3; 6).', 'Do not stop at x. Put x = 3 into y = 2x to get y = 6. The solution is (3, 6).') },
            { svg: figBracket, alt: q('x = y + 1 thế vào 2x + 3y = 12 được 2(y + 1) + 3y = 12. Khai triển 2y + 2 đúng, 2y + 1 sai.', 'x = y + 1 put into 2x + 3y = 12 gives 2(y + 1) + 3y = 12. Expanding to 2y + 2 is right, 2y + 1 is wrong.'),
              text: q('Khi thế cả một biểu thức, con đặt nó trong ngoặc. Số 2 nhân với cả y và 1, được 2y + 2.', 'When you substitute a whole expression, keep it in brackets. The 2 multiplies both y and 1: 2y + 2.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Ngộ nhận:** thế vào thì khỏi cần ngoặc. Thử với 10 − (y + 3): bỏ ngoặc phải thành 10 − y − 3, không phải 10 − y + 3.', '**Myth:** you can substitute without brackets. Try 10 − (y + 3): without brackets it becomes 10 − y − 3, not 10 − y + 3.') },
          { type: 'chain', title: q('Phương pháp cộng đại số', 'The elimination method'), items: [
            { svg: figAdd, alt: q('Hai phương trình x + y = 4 và x − y = 2 viết thẳng cột; +y và −y đóng khung; cộng lại được 2x = 6, x = 3.', 'The equations x + y = 4 and x − y = 2 written in columns; +y and −y framed; adding gives 2x = 6, x = 3.'),
              text: q('Hệ số của y là 1 và −1, hai số đối nhau. Cộng hai phương trình thì y mất, còn 2x = 6.', 'The coefficients of y are 1 and −1, opposite numbers. Add the equations: y disappears and 2x = 6 is left.') },
            { svg: figAddLine, alt: q('Lưới với hai đường x + y = 4, x − y = 2 và đường chấm thẳng đứng x = 3 đi qua giao điểm (3; 1).', 'A grid with the lines x + y = 4, x − y = 2 and a dotted vertical line x = 3 through the crossing point (3, 1).'),
              text: q('Cộng xong được đường mới x = 3. Đường này vẫn đi qua giao điểm cũ, nên nghiệm không đổi.', 'Adding gives a new line, x = 3. It still passes through the old crossing point, so the solution does not change.') },
            { svg: figNoCancel, alt: q('2x + 3y = 13 cộng x + 2y = 8 được 3x + 5y = 21, vẫn còn hai ẩn.', '2x + 3y = 13 plus x + 2y = 8 gives 3x + 5y = 21, still two unknowns.'),
              text: q('Hệ số chưa đối nhau mà cộng ngay thì chưa mất ẩn nào, 3x + 5y = 21 vẫn còn hai ẩn.', 'Adding before the coefficients are opposite removes nothing: 3x + 5y = 21 still has two unknowns.') },
            { svg: figTimes, alt: q('Phương trình thứ hai nhân với −2 thành −2x − 4y = −16; 2x và −2x đóng khung; cộng lại được −y = −3, y = 3.', 'The second equation times −2 is −2x − 4y = −16; 2x and −2x framed; adding gives −y = −3, y = 3.'),
              text: q('Nhân cả hai vế của x + 2y = 8 với −2 để có −2x. Cộng lại thì x mất, còn −y = −3.', 'Multiply both sides of x + 2y = 8 by −2 to get −2x. Now adding removes x and leaves −y = −3.') },
            { svg: figBack, alt: q('Thế y = 3 vào x + 2y = 8: x = 8 − 6 = 2. Nghiệm (2; 3).', 'Put y = 3 into x + 2y = 8: x = 8 − 6 = 2. Solution (2, 3).'),
              text: q('Có y = 3 rồi vẫn chưa xong. Thế vào x + 2y = 8 được x = 2. Nghiệm là (2; 3).', 'Having y = 3 is not the end. Put it into x + 2y = 8 to get x = 2. The solution is (2, 3).') }
          ] },
          { type: 'check', question: { id: 'c-add', type: 'mcq',
            prompt: q('Hệ gồm (1) 3x + 4y = 10 và (2) 2x − 5y = −1. Con muốn cộng lại thì mất x. Nhân mỗi phương trình với số nào?', 'The system is (1) 3x + 4y = 10 and (2) 2x − 5y = −1. You want x to disappear when you add. What do you multiply each equation by?'),
            options: [
              { text: q('(1) với 2, (2) với −3', '(1) by 2, (2) by −3'), correct: true, feedback: q('6x và −6x đối nhau. Cộng lại còn 23y = 23.', '6x and −6x are opposite. Adding leaves 23y = 23.') },
              { text: q('(1) với 3, (2) với −2', '(1) by 3, (2) by −2'), feedback: q('Nhân như thế được 9x và −4x. Hai số này chưa đối nhau nên cộng lại vẫn còn 5x.', 'That gives 9x and −4x. They are not opposite, so 5x is still there after adding.') },
              { text: q('(1) với 2, (2) với 3', '(1) by 2, (2) by 3'), feedback: q('Nhân như thế được 6x và 6x. Cộng lại thành 12x, x chưa mất.', 'That gives 6x and 6x. Adding makes 12x, so x has not gone.') },
              { text: q('(1) với 5, (2) với 4', '(1) by 5, (2) by 4'), feedback: q('Nhân như thế được 20y và −20y. Cách này làm mất y, còn đề muốn mất x.', 'That gives 20y and −20y. It removes y, but here x has to go.') }
            ],
            explain: q('Hai hệ số của x là 3 và 2. Con đưa chúng về 6 và −6. Từ 23y = 23 được y = 1, thế ngược được x = 2.', 'The x coefficients are 3 and 2. Turn them into 6 and −6. From 23y = 23, y = 1, and putting it back gives x = 2.') } },
          { type: 'chain', title: q('Trở lại chuồng gà và chó', 'Back to the hens and dogs'), items: [
            { svg: figTable, alt: q('Bảng: gà x con, mỗi con 2 chân, 2x chân; chó y con, mỗi con 4 chân, 4y chân; tổng 36 con, 100 chân. Dưới bảng: x + y = 36 và 2x + 4y = 100.', 'Table: hens x, 2 legs each, 2x legs; dogs y, 4 legs each, 4y legs; total 36 animals, 100 legs. Below: x + y = 36 and 2x + 4y = 100.'),
              text: q('Gọi x là số gà, y là số chó. Đếm đầu cho một phương trình, đếm chân cho phương trình thứ hai.', 'Let x be the number of hens and y the number of dogs. Counting heads gives one equation, counting legs gives the other.') },
            { svg: figLegs, alt: q('Thanh 100 chân chia thành 72 chân (mỗi con 2 chân) và 28 chân còn thừa. Phép trừ: 2x + 4y = 100 trừ 2x + 2y = 72 còn 2y = 28.', 'A bar of 100 legs split into 72 (2 legs each) and 28 left over. The subtraction: 2x + 4y = 100 minus 2x + 2y = 72 leaves 2y = 28.'),
              text: q('Nhân x + y = 36 với 2. Hai phương trình cùng có 2x, trừ đi thì còn 2y = 28.', 'Multiply x + y = 36 by 2. Both equations now have 2x, so subtract: 2y = 28 is left.') },
            { svg: figAnimals, alt: q('22 con gà và 14 con chó. Kiểm tra số chân: 44 + 56 = 100.', '22 hens and 14 dogs. Checking the legs: 44 + 56 = 100.'),
              text: q('Vậy y = 14 và x = 36 − 14 = 22. Có 22 gà và 14 chó, đếm lại đủ 100 chân.', 'So y = 14 and x = 36 − 14 = 22. There are 22 hens and 14 dogs, and the legs add up to 100.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Giải xong, con thế cặp (x; y) vào **cả hai** phương trình ban đầu. Đúng cả hai mới là nghiệm của hệ.', 'When you finish, put the pair (x, y) into **both** original equations. It is the solution only if both are true.') },
          { type: 'callout', kind: 'tip', text: q('Máy tính cầm tay cũng giải được hệ. Con đưa hai phương trình về dạng ax + by = c rồi nhập a, b, c để kiểm tra bài giải tay.', 'A calculator can solve a system too. Write both equations as ax + by = c, then enter a, b, c to check your own work.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Hệ hai phương trình. Nghiệm chung là giao điểm của x + y = 4 và x − y = 2. Hai cách giải: thế y = 2x vào x + y = 9 được x + 2x = 9; cộng x + y = 4 với x − y = 2 được 2x = 6. Dưới cùng: cắt nhau 1 nghiệm, song song 0 nghiệm, trùng nhau vô số nghiệm.', 'Map of a linear system. The common solution is where x + y = 4 and x − y = 2 cross. Two methods: put y = 2x into x + y = 9 to get x + 2x = 9; add x + y = 4 and x − y = 2 to get 2x = 6. At the bottom: crossing 1 solution, parallel 0, the same line infinitely many.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: kpLine, alt: q('Đường thẳng x + y = 4 đi qua 5 điểm.', 'The line x + y = 4 through 5 points.'),
            text: q('Mỗi nghiệm là một cặp (x; y); các nghiệm làm thành một đường thẳng.', 'Each solution is a pair (x, y); together they form a line.') },
          { svg: fig2Cross, alt: q('Hai đường x + y = 4 và x − y = 2 cắt nhau tại (3; 1).', 'The lines x + y = 4 and x − y = 2 cross at (3, 1).'),
            text: q('Nghiệm của hệ là giao điểm của hai đường thẳng.', 'The solution of the system is where the two lines cross.') },
          { svg: figBal2, alt: q('Cân thăng bằng: ba hộp x bằng 9 quả cân. x + 2x = 9, x = 3.', 'A level balance: three boxes x balance 9 weights. x + 2x = 9, x = 3.'),
            text: q('Phương pháp thế: rút một ẩn, thế vào phương trình kia, nhớ đặt ngoặc.', 'Substitution: write one unknown in terms of the other, put it in, keep brackets.') },
          { svg: figAdd, alt: q('x + y = 4 cộng x − y = 2: y và −y mất, còn 2x = 6.', 'x + y = 4 plus x − y = 2: y and −y cancel, 2x = 6 is left.'),
            text: q('Phương pháp cộng: làm hệ số một ẩn đối nhau rồi cộng.', 'Elimination: make one unknown\'s coefficients opposite, then add.') },
          { svg: kpCases, alt: q('Ba trường hợp: cắt nhau 1 nghiệm, song song 0 nghiệm, trùng nhau vô số nghiệm.', 'Three cases: crossing 1 solution, parallel 0, the same line infinitely many.'),
            text: q('Cắt nhau: một nghiệm. Song song: vô nghiệm. Trùng nhau: vô số nghiệm.', 'Crossing: one solution. Parallel: none. The same line: infinitely many.') }
        ],
        links: [
          { lesson: 'm8-polynomials', note: { vi: 'Ở lớp 8 con đã cộng các đơn thức đồng dạng. Phương pháp cộng đại số làm đúng việc ấy: 3y + (−3y) = 0 nên ẩn y biến mất.', en: 'In grade 8 you added like terms. Elimination does exactly that: 3y + (−3y) = 0, so the unknown y disappears.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-bracket', type: 'mcq', kind: 'find-error',
            prompt: q('An giải hệ x − y = 4 và 3x − 2y = 13. An rút y = x − 4, thế vào rồi viết 3x − 2x − 8 = 13. An sai ở đâu?', 'An solves x − y = 4 and 3x − 2y = 13. An writes y = x − 4, substitutes, and gets 3x − 2x − 8 = 13. Where is the mistake?'),
            options: [
              { text: q('Sai dấu khi nhân −2 với −4', 'The sign of −2 times −4 is wrong'), correct: true, feedback: q('−2(x − 4) = −2x + 8.', '−2(x − 4) = −2x + 8.') },
              { text: q('Rút sai, phải là y = 4 − x', 'Rearranging: it should be y = 4 − x'), feedback: q('Thử x = 10, y = 6 vì 10 − 6 = 4. Công thức y = 4 − x cho −6, không khớp.', 'Try x = 10, y = 6, since 10 − 6 = 4. The formula y = 4 − x gives −6, which does not fit.') },
              { text: q('Không sai, giải tiếp là ra nghiệm', 'Nothing: keep going and it works'), feedback: q('Giải tiếp được x = 21, y = 17. Thử vào 3x − 2y được 63 − 34 = 29, khác 13.', 'Going on gives x = 21, y = 17. In 3x − 2y that is 63 − 34 = 29, not 13.') },
              { text: q('Thế nhầm, phải thế vào x − y = 4', 'It should go back into x − y = 4'), feedback: q('Thế ngược vào chính phương trình vừa rút chỉ được 4 = 4, chẳng tìm được x.', 'Putting it back into the equation it came from only gives 4 = 4 and does not find x.') }
            ],
            explain: q('Con giữ ngoặc rồi mới nhân: 3x − 2(x − 4) = 13, tức là x + 8 = 13. Vậy x = 5, y = 1.', 'Keep the brackets, then multiply: 3x − 2(x − 4) = 13, that is x + 8 = 13. So x = 5, y = 1.') },

          { id: 'p-pair', type: 'mcq', kind: 'explain',
            prompt: q('Đâu là một nghiệm của phương trình 3x − 2y = 8?', 'Which is a solution of the equation 3x − 2y = 8?'),
            options: [
              { text: q('(2; −1)', '(2, −1)'), correct: true, feedback: q('3 · 2 − 2 · (−1) = 6 + 2 = 8.', '3 · 2 − 2 · (−1) = 6 + 2 = 8.') },
              { text: q('(−1; 2)', '(−1, 2)'), feedback: q('Số đứng trước là x. Thay x = −1, y = 2 được −3 − 4 = −7.', 'The first number is x. With x = −1, y = 2 you get −3 − 4 = −7.') },
              { text: q('(2; 1)', '(2, 1)'), feedback: q('Thay vào được 3 · 2 − 2 · 1 = 4, chưa bằng 8.', 'Put it in: 3 · 2 − 2 · 1 = 4, not 8.') },
              { text: q('x = 2', 'x = 2'), feedback: q('Một số thôi thì chưa đủ. Con còn phải cho biết y bằng mấy.', 'One number is not enough. You also have to say what y is.') }
            ],
            explain: q('Nghiệm là một cặp số có thứ tự (x; y). Con thay cả hai số vào, đúng thì mới là nghiệm.', 'A solution is an ordered pair (x, y). Put both numbers in; it counts only if the equation is true.') },

          { id: 'p-change-c', type: 'mcq', kind: 'what-if',
            prompt: q('Hệ (1) x + 3y = 11, (2) 2x − y = 8 có nghiệm (5; 2). An nhân cả hai vế của (2) với 5. Bình chỉ nhân vế trái với 5. Hệ của ai vẫn có nghiệm (5; 2)?', 'The system (1) x + 3y = 11, (2) 2x − y = 8 has the solution (5, 2). An multiplies both sides of (2) by 5. Binh multiplies only the left side by 5. Whose system still has the solution (5, 2)?'),
            options: [
              { text: q('Chỉ hệ của An', 'Only An’s system'), correct: true, feedback: q('Hai vế đang bằng nhau, cùng nhân với 5 thì vẫn bằng nhau.', 'The two sides are equal, and multiplying both by 5 keeps them equal.') },
              { text: q('Chỉ hệ của Bình', 'Only Binh’s system'), feedback: q('Bình có 10x − 5y = 8. Thay x = 5, y = 2 thì vế trái là 50 − 10 = 40.', 'Binh has 10x − 5y = 8. With x = 5, y = 2 the left side is 50 − 10 = 40.') },
              { text: q('Cả hai hệ', 'Both systems'), feedback: q('Con thử thay x = 5, y = 2 vào 10x − 5y = 8 của Bình xem hai vế có bằng nhau không.', 'Put x = 5, y = 2 into Binh’s 10x − 5y = 8. Are the two sides equal?') },
              { text: q('Không hệ nào', 'Neither system'), feedback: q('Con thử thay x = 5, y = 2 vào 10x − 5y = 40 của An xem hai vế có bằng nhau không.', 'Put x = 5, y = 2 into An’s 10x − 5y = 40. Are the two sides equal?') }
            ],
            explain: q('10x − 5y = 40 vẫn là đường thẳng cũ. Còn 10x − 5y = 8 là một đường khác, song song với nó.', '10x − 5y = 40 is still the old line. But 10x − 5y = 8 is a different line, parallel to it.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi hệ vào đúng ô theo số nghiệm.', 'Sort each system by its number of solutions.'),
            buckets: [
              { id: 'one', label: q('Một nghiệm', 'One solution') },
              { id: 'none', label: q('Vô nghiệm', 'No solution') },
              { id: 'many', label: q('Vô số nghiệm', 'Infinitely many') }
            ],
            items: [
              { text: q('x + y = 2 và x − y = 2', 'x + y = 2 and x − y = 2'), bucket: 'one', feedback: q('Hai vế phải giống nhau, nhưng hai vế trái không tỉ lệ. Cộng lại được 2x = 4, nên x = 2, y = 0.', 'The right sides match, but the left sides are not in proportion. Adding gives 2x = 4, so x = 2, y = 0.') },
              { text: q('x = 1 và y = 3', 'x = 1 and y = 3'), bucket: 'one', feedback: q('Một đường thẳng đứng và một đường nằm ngang cắt nhau tại (1; 3).', 'A vertical line and a horizontal line cross at (1, 3).') },
              { text: q('x − 2y = 1 và 3x − 6y = 1', 'x − 2y = 1 and 3x − 6y = 1'), bucket: 'none', feedback: q('Vế trái gấp ba mà vế phải vẫn là 1, nên hai đường song song.', 'The left side is three times as big but the right side is still 1, so the lines are parallel.') },
              { text: q('y = 2x và y = 2x + 1', 'y = 2x and y = 2x + 1'), bucket: 'none', feedback: q('y không thể vừa bằng 2x vừa bằng 2x + 1. Hai đường song song.', 'y cannot equal both 2x and 2x + 1. The lines are parallel.') },
              { text: q('x − 3y = 2 và −x + 3y = −2', 'x − 3y = 2 and −x + 3y = −2'), bucket: 'many', feedback: q('Nhân cả hai vế của phương trình đầu với −1 là ra phương trình sau. Hai đường trùng nhau.', 'Multiply both sides of the first by −1 and you get the second. The lines are the same.') },
              { text: q('y = x + 2 và 2x − 2y = −4', 'y = x + 2 and 2x − 2y = −4'), bucket: 'many', feedback: q('Chia phương trình sau cho −2 được −x + y = 2, tức là y = x + 2. Hai đường trùng nhau.', 'Divide the second by −2: −x + y = 2, that is y = x + 2. The lines are the same.') }
            ],
            explain: q('Vế trái không tỉ lệ thì hai đường cắt nhau. Vế trái tỉ lệ thì xem tiếp vế phải: cùng tỉ lệ là trùng nhau, không cùng tỉ lệ là song song.', 'If the left sides are not in proportion, the lines cross. If they are, look at the right sides: same ratio means the same line, a different ratio means parallel.') },

          { id: 'p-read', type: 'mcq', kind: 'predict',
            figure: { svg: figRead, alt: q('Lưới toạ độ: đường liền x + 2y = 8 và đường đứt 2x − y = 6 cắt nhau tại một điểm đen.', 'A coordinate grid: the solid line x + 2y = 8 and the dashed line 2x − y = 6 cross at a black point.') },
            prompt: q('Nhìn hình, nghiệm của hệ x + 2y = 8 và 2x − y = 6 là cặp nào?', 'From the picture, what is the solution of the system x + 2y = 8 and 2x − y = 6?'),
            options: [
              { text: q('(4; 2)', '(4, 2)'), correct: true, feedback: q('Thử lại: 4 + 2 · 2 = 8 và 2 · 4 − 2 = 6.', 'Check: 4 + 2 · 2 = 8 and 2 · 4 − 2 = 6.') },
              { text: q('(2; 4)', '(2, 4)'), feedback: q('Con đọc ngược thứ tự rồi. Đọc x trên trục ngang trước, y trên trục đứng sau.', 'You swapped the order. Read x on the horizontal axis first, then y on the vertical one.') },
              { text: q('(3; 0)', '(3, 0)'), feedback: q('Điểm này chỉ nằm trên đường nét đứt. Thay vào x + 2y được 3, khác 8.', 'This point is only on the dashed line. In x + 2y it gives 3, not 8.') },
              { text: q('(0; 4)', '(0, 4)'), feedback: q('Điểm này chỉ nằm trên đường nét liền. Thay vào 2x − y được −4, khác 6.', 'This point is only on the solid line. In 2x − y it gives −4, not 6.') }
            ],
            explain: q('Nghiệm của hệ nằm trên cả hai đường. Đọc toạ độ giao điểm xong, con thế vào cả hai phương trình cho chắc.', 'The solution lies on both lines. After reading the crossing point, check it in both equations.') },

          { id: 'p-cancel', type: 'mcq', kind: 'find-error',
            prompt: q('Hệ gồm (1) 5x − 2y = 4 và (2) 5x + 3y = 19. Bình lấy (2) trừ (1) rồi viết y = 15. Bình sai ở đâu?', 'The system is (1) 5x − 2y = 4 and (2) 5x + 3y = 19. Binh takes (1) away from (2) and writes y = 15. Where is the mistake?'),
            options: [
              { text: q('Bước trừ hai số hạng chứa y', 'Subtracting the two y terms'), correct: true, feedback: q('3y − (−2y) là 3y + 2y, nên 5y = 15 và y = 3.', '3y − (−2y) is 3y + 2y, so 5y = 15 and y = 3.') },
              { text: q('Bước trừ hai số hạng chứa x', 'Subtracting the two x terms'), feedback: q('5x − 5x = 0, chỗ này Bình làm đúng.', '5x − 5x = 0, so Binh got this part right.') },
              { text: q('Bước trừ hai số ở vế phải', 'Subtracting the right sides'), feedback: q('19 − 4 = 15, chỗ này Bình làm đúng.', '19 − 4 = 15, so Binh got this part right.') },
              { text: q('Chọn phép trừ, vì hệ này phải cộng', 'Subtracting at all: here you must add'), feedback: q('Cộng lại thì được 10x + y = 23, vẫn còn hai ẩn. Chọn phép trừ là hợp lí.', 'Adding gives 10x + y = 23, still two unknowns. Choosing to subtract makes sense.') }
            ],
            explain: q('Hai hệ số của x bằng nhau nên trừ là khử được x. Trừ đi một số âm thì thành cộng, vì vậy con viết ngoặc: 3y − (−2y).', 'The x coefficients are equal, so subtracting removes x. Taking away a negative means adding, so write the brackets: 3y − (−2y).') },

          { id: 'p-find-y', type: 'numeric', kind: 'compute',
            prompt: q('Giải hệ x + 2y = 17 và 3x − 2y = −5. Giá trị của y là bao nhiêu?', 'Solve the system x + 2y = 17 and 3x − 2y = −5. What is y?'),
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: 3, feedback: q('3 là giá trị của x. Con thế x vào một phương trình để tìm nốt y.', '3 is the value of x. Put x into one of the equations to find y as well.') },
              { value: 14, feedback: q('14 là giá trị của 2y, chưa phải của y.', '14 is the value of 2y, not of y.') },
              { value: 17, feedback: q('17 mới là một vế phải của đề bài. Con cộng hai phương trình trước đã.', '17 is just one of the right sides. Start by adding the two equations.') }
            ],
            wrongFeedback: q('Con nhìn 2y và −2y. Cộng hai phương trình thì còn lại ẩn nào? Tìm ẩn đó trước rồi thế ngược.', 'Look at 2y and −2y. Which unknown is left when you add the equations? Find it first, then put it back.'),
            explain: q('Cộng lại được 4x = 12 nên x = 3. Thế vào 3 + 2y = 17 được y = 7. Nghiệm là (3; 7).', 'Adding gives 4x = 12, so x = 3. Then 3 + 2y = 17 gives y = 7. The solution is (3, 7).') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự các bước giải hệ (1) 3x + y = 11, (2) 5x + 2y = 18 bằng phương pháp thế.', 'Put in order the steps for solving (1) 3x + y = 11, (2) 5x + 2y = 18 by substitution.'),
            items: [
              { text: q('Rút y từ (1): y = 11 − 3x', 'From (1), write y = 11 − 3x') },
              { text: q('Thế vào (2): 5x + 2(11 − 3x) = 18', 'Put it into (2): 5x + 2(11 − 3x) = 18') },
              { text: q('Giải phương trình một ẩn, được x = 4', 'Solve for one unknown: x = 4') },
              { text: q('Thế x = 4 vào chỗ đã rút, được y = −1', 'Put x = 4 back to get y = −1') }
            ],
            wrongFeedback: q('Con tự hỏi ở mỗi dòng, chữ hay số này lấy từ dòng nào ra.', 'For each line, ask which earlier line its letters and numbers come from.'),
            explain: q('Rút, thế, giải phương trình một ẩn, rồi thế ngược. Thử lại: 12 − 1 = 11 và 20 − 2 = 18.', 'Rearrange, substitute, solve for one unknown, then put it back. Check: 12 − 1 = 11 and 20 − 2 = 18.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Bài toán có hai số chưa biết và hai thông tin thì con đặt x, y rồi viết mỗi thông tin thành một phương trình. Giải xong, con đem kết quả thử lại với đề bài.', 'When a problem has two unknown numbers and two facts, call the numbers x and y and turn each fact into an equation. Then test your result against the story.'),
        questions: [
          { id: 'a-tickets', type: 'numeric', kind: 'connect',
            figure: { svg: figTickets, alt: q('Hai tấm vé: vé người lớn giá 60 nghìn đồng, vé trẻ em giá 40 nghìn đồng.', 'Two tickets: an adult ticket for 60 thousand dong and a child ticket for 40 thousand dong.') },
            prompt: q('Giả sử vé xem phim người lớn giá 60 nghìn đồng, vé trẻ em giá 40 nghìn đồng. Nhà con mua 9 vé hết 440 nghìn đồng. Có bao nhiêu vé trẻ em?', 'Suppose an adult cinema ticket costs 60 thousand dong and a child ticket 40 thousand dong. Your family buys 9 tickets for 440 thousand dong. How many child tickets are there?'),
            answer: 5, tolerance: 0, unit: q('vé', 'tickets'),
            commonErrors: [
              { value: 4, feedback: q('4 là số vé người lớn. Con đọc lại xem đề hỏi loại vé nào.', '4 is the number of adult tickets. Read again which kind the question asks for.') },
              { value: 9, feedback: q('9 là tổng số vé của cả hai loại.', '9 is the total for both kinds.') }
            ],
            wrongFeedback: q('Con đặt x, y là số vé mỗi loại. Đếm vé cho một phương trình, đếm tiền cho phương trình thứ hai.', 'Let x and y be the number of each kind. Counting tickets gives one equation, counting money gives the other.'),
            explain: q('x + y = 9 và 60x + 40y = 440. Nhân phương trình đầu với 40 rồi trừ, còn 20x = 80 nên x = 4, y = 5. Thử lại: 240 + 200 = 440.', 'x + y = 9 and 60x + 40y = 440. Multiply the first by 40 and subtract: 20x = 80, so x = 4, y = 5. Check: 240 + 200 = 440.') },

          { id: 'a-rabbits', type: 'mcq', kind: 'real-world',
            prompt: q('Năm nay tuổi mẹ gấp 3 lần tuổi Mai. Sau 12 năm nữa, tuổi mẹ gấp 2 lần tuổi Mai. Gọi x là tuổi mẹ, y là tuổi Mai năm nay. Hệ nào đúng?', 'This year Mum is 3 times as old as Mai. In 12 years Mum will be 2 times as old as Mai. Let x be Mum’s age and y Mai’s age this year. Which system is right?'),
            options: [
              { text: q('x = 3y và x + 12 = 2(y + 12)', 'x = 3y and x + 12 = 2(y + 12)'), correct: true, feedback: q('Sau 12 năm, cả hai người đều thêm 12 tuổi.', 'After 12 years both of them are 12 years older.') },
              { text: q('x = 3y và x + 12 = 2y', 'x = 3y and x + 12 = 2y'), feedback: q('Ở phương trình sau, tuổi Mai vẫn là tuổi năm nay. 12 năm trôi qua thì Mai cũng lớn lên.', 'In the second equation Mai is still this year’s age. Mai grows older in those 12 years too.') },
              { text: q('y = 3x và x + 12 = 2(y + 12)', 'y = 3x and x + 12 = 2(y + 12)'), feedback: q('y = 3x nghĩa là Mai nhiều tuổi gấp 3 lần mẹ.', 'y = 3x says Mai is 3 times as old as Mum.') },
              { text: q('x = 3y và x = 2(y + 12)', 'x = 3y and x = 2(y + 12)'), feedback: q('Ở phương trình sau, Mai đã thêm 12 tuổi mà tuổi mẹ vẫn là tuổi năm nay.', 'In the second equation Mai is 12 years older, but Mum is still this year’s age.') }
            ],
            explain: q('Thế x = 3y vào phương trình sau: 3y + 12 = 2y + 24, nên y = 12 và x = 36. Sau 12 năm mẹ 48 tuổi, Mai 24 tuổi, đúng gấp đôi.', 'Put x = 3y into the second equation: 3y + 12 = 2y + 24, so y = 12 and x = 36. In 12 years Mum is 48 and Mai is 24, exactly double.') },

          { id: 'a-shop', type: 'numeric', kind: 'real-world',
            figure: { svg: figRoad, alt: q('Nhà Nam và nhà Khoa cách nhau 12 km. Hình trên: hai bạn đi ngược chiều, tiến lại gần nhau. Hình dưới: hai bạn đi cùng chiều, Nam ở phía sau Khoa.', 'Nam’s home and Khoa’s home are 12 km apart. Top: they go towards each other. Bottom: they go the same way, with Nam behind Khoa.') },
            prompt: q('Giả sử nhà Nam cách nhà Khoa 12 km. Xuất phát cùng lúc, Nam đạp xe, Khoa chạy bộ. Đi ngược chiều thì gặp nhau sau 0,5 giờ. Đi cùng chiều thì Nam đuổi kịp Khoa sau 1,5 giờ. Tìm tốc độ của Nam.', 'Suppose Nam and Khoa live 12 km apart. They start together, Nam by bike, Khoa running. Going towards each other, they meet after 0.5 hours. Going the same way, Nam catches Khoa after 1.5 hours. Find Nam’s speed.'),
            answer: 16, tolerance: 0, unit: q('km/h', 'km/h'),
            commonErrors: [
              { value: 8, feedback: q('8 km/h là tốc độ của Khoa. Đề hỏi tốc độ của Nam.', '8 km/h is Khoa’s speed. The question asks for Nam’s.') },
              { value: 24, feedback: q('24 km/h là tổng hai tốc độ. Con dùng thêm lúc đi cùng chiều.', '24 km/h is the two speeds added. Now use the case of going the same way.') }
            ],
            wrongFeedback: q('Đi ngược chiều, mỗi giờ hai bạn gần nhau thêm x + y. Đi cùng chiều, mỗi giờ Nam chỉ rút ngắn được x − y.', 'Going towards each other, the gap closes by x + y each hour. Going the same way, Nam closes only x − y each hour.'),
            explain: q('0,5(x + y) = 12 nên x + y = 24. 1,5(x − y) = 12 nên x − y = 8. Cộng lại được 2x = 32, vậy x = 16 và y = 8.', '0.5(x + y) = 12, so x + y = 24. 1.5(x − y) = 12, so x − y = 8. Adding gives 2x = 32, so x = 16 and y = 8.') },

          { id: 'm9-ls-apply-two-clubs', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử CLB cờ A thu 10 nghìn đồng phí vào và 5 nghìn mỗi buổi. CLB B thu 20 nghìn và 3 nghìn mỗi buổi. An định đi 8 buổi, Bình đi 3 buổi. Chọn thế nào thì mỗi bạn trả ít tiền nhất?', 'Suppose chess club A charges 10 thousand dong to join and 5 thousand per session. Club B charges 20 thousand and 3 thousand per session. An plans 8 sessions, Binh 3. Which choice costs each of them least?'),
            figure: { svg: picTwoClubsQ, alt: q('Đồ thị tổng tiền theo số buổi. Đường liền A bắt đầu từ 10, đường đứt B bắt đầu từ 20. Hai đường cắt nhau ở điểm có dấu hỏi. Trục ngang không ghi số.', 'Graph of the total cost against the number of sessions. Solid line A starts at 10, dashed line B starts at 20. They cross at a point marked with a question mark. The horizontal axis has no numbers.') },
            options: [
              { text: q('An chọn B, Bình chọn A', 'An picks B, Binh picks A'), correct: true, feedback: q('An trả 44 nghìn thay vì 50 nghìn, Bình trả 25 nghìn thay vì 29 nghìn.', 'An pays 44 thousand, not 50 thousand; Binh pays 25 thousand, not 29 thousand.') },
              { text: q('An chọn A, Bình chọn B', 'An picks A, Binh picks B'), feedback: q('Con thử tính tiền 8 buổi ở mỗi câu lạc bộ rồi so sánh.', 'Work out the cost of 8 sessions at each club and compare.') },
              { text: q('Cả hai bạn cùng chọn B', 'Both of them pick B'), feedback: q('Mỗi buổi ở B rẻ hơn, nhưng phí vào lại đắt hơn 10 nghìn. Con tính thử cho bạn đi ít buổi.', 'Each session at B is cheaper, but joining costs 10 thousand more. Work it out for the one who goes less often.') }
            ],
            explain: q('Giải hệ y = 10 + 5x và y = 20 + 3x được x = 5, y = 35. Đi 5 buổi thì hai nơi bằng tiền. Ít hơn 5 buổi thì A rẻ hơn, nhiều hơn thì B rẻ hơn.', 'Solving y = 10 + 5x and y = 20 + 3x gives x = 5, y = 35. At 5 sessions both cost the same. Below 5, A is cheaper; above 5, B is cheaper.') }
        ],
        mission: q('Con nghĩ hai số bí mật, ví dụ 7 và 3, rồi chỉ nói cho bố mẹ tổng là 10 và hiệu là 4. Bố mẹ lập hệ rồi giải bằng cách cộng. Sau đó đổi vai. Lần cuối, con chỉ nói “tổng là 10, gấp đôi tổng là 20”. Bố mẹ có đoán được không? Vì sao?', 'Think of two secret numbers, say 7 and 3, and tell your parents only that the sum is 10 and the difference is 4. They set up a system and solve it by adding. Then swap roles. Last round: say only “the sum is 10, and double the sum is 20”. Can they find the numbers? Why?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'pair', front: { vi: 'Nghiệm của phương trình x + y = 4 là gì, và có bao nhiêu nghiệm?', en: 'What is a solution of x + y = 4, and how many are there?' },
            back: { vi: 'Mỗi nghiệm là một cặp số (x; y), như (1; 3). Có vô số nghiệm, cùng nằm trên một đường thẳng.', en: 'Each solution is a pair (x, y), like (1, 3). There are infinitely many, all on one straight line.' } },
          { id: 'crossing', front: { vi: 'Vì sao giao điểm của hai đường thẳng là nghiệm của hệ?', en: 'Why is the crossing point of the two lines the solution of the system?' },
            back: { vi: 'Điểm đó nằm trên cả hai đường, nên cặp toạ độ của nó làm cả hai phương trình đều đúng.', en: 'It lies on both lines, so its coordinates make both equations true.' } },
          { id: 'cases', front: { vi: 'Hệ hai phương trình bậc nhất hai ẩn có thể có bao nhiêu nghiệm? Cho ví dụ.', en: 'How many solutions can a system of two linear equations have? Give examples.' },
            back: { vi: 'Một nghiệm (cắt nhau), vô nghiệm (x + y = 3 và x + y = 5), hoặc vô số nghiệm (x + y = 3 và 2x + 2y = 6).', en: 'One (crossing), none (x + y = 3 and x + y = 5), or infinitely many (x + y = 3 and 2x + 2y = 6).' } },
          { id: 'bracket', front: { vi: 'Thế x = y + 1 vào 2x + 3y = 12, cần nhớ điều gì?', en: 'Putting x = y + 1 into 2x + 3y = 12: what must you remember?' },
            back: { vi: 'Đặt y + 1 trong ngoặc: 2(y + 1) = 2y + 2, rồi mới cộng với 3y.', en: 'Keep y + 1 in brackets: 2(y + 1) = 2y + 2, then add 3y.' } },
          { id: 'when-add', front: { vi: 'Khi nào cộng hai phương trình thì khử được một ẩn?', en: 'When does adding two equations remove an unknown?' },
            back: { vi: 'Khi hệ số của ẩn đó là hai số đối nhau, như 2y và −2y. Chưa đối thì nhân trước rồi mới cộng.', en: 'When that unknown has opposite coefficients, like 2y and −2y. If not, multiply first, then add.' } },
          { id: 'both-unknowns', front: { vi: 'Tìm được x = 3 rồi, đã giải xong hệ chưa?', en: 'You found x = 3. Is the system solved?' },
            back: { vi: 'Chưa. Thế x vào một phương trình để tìm y, rồi kiểm tra cặp (x; y) ở cả hai phương trình.', en: 'Not yet. Put x into one equation to find y, then check the pair (x, y) in both equations.' } },
          { id: 'hens-dogs', front: { vi: 'Gà và chó: 36 con, 100 chân. Lập hệ và giải thế nào?', en: 'Hens and dogs: 36 animals, 100 legs. How do you set up and solve it?' },
            back: { vi: 'x + y = 36 và 2x + 4y = 100. Nhân phương trình đầu với 2 rồi trừ: 2y = 28, nên 14 chó và 22 gà.', en: 'x + y = 36 and 2x + 4y = 100. Multiply the first by 2 and subtract: 2y = 28, so 14 dogs and 22 hens.' } },
          { id: 'like-terms', front: { vi: 'Phương pháp cộng đại số dùng lại điều gì đã học ở lớp 8?', en: 'What from grade 8 does the elimination method use?' },
            back: { vi: 'Cộng các đơn thức đồng dạng: 3y + (−3y) = 0, nên ẩn y biến mất.', en: 'Adding like terms: 3y + (−3y) = 0, so the unknown y disappears.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
