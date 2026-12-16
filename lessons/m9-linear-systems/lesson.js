/* [Opus] m9-linear-systems - Hệ hai phương trình bậc nhất hai ẩn (Toán 9 KNTT, Chương I).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * Every line on a grid is drawn from its equation with the widget model (M.svgLine -> M.linePoints), never by eye.
 * Colour code: BLUE = equation (1), ORANGE = equation (2), PURPLE = the equation obtained by adding, RED = solution / mistake.
 * Systems used (all checked by tests): x + y = 4, x − y = 2 -> (3; 1) · y = 2x, x + y = 9 -> (3; 6) · x − y = 1, 2x + 3y = 12 -> (3; 2)
 *   2x + 3y = 13, x + 2y = 8 -> (2; 3) · 3x + 2y = 12, x − 2y = 4 -> (4; 0) · x + y = 36, 2x + 4y = 100 -> (22; 14)
 *   2x + y = 5, x − y = 1 -> (2; 1) · x + 2y = 7, 3x − 2y = 5 -> (3; 2) · x + y = 9, 60x + 40y = 440 -> (4; 5)
 *   x + y = 20, 2x + 4y = 56 -> (12; 8) · 2x + 3y = 34, x + y = 14 -> (8; 6)
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m9-linear-systems/line-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#2563eb', BLUE_T = '#1d4ed8',
    ORANGE = '#ea580c', ORANGE_T = '#c2410c', PURPLE = '#7c3aed', BROWN = '#7c4a1e';

  /** One-language label (formulas read the same in both languages). parts: string or [[text, colour], ...] */
  function F(x, y, parts, color, size, anchor) {
    var inner = typeof parts === 'string' ? KL.svg.esc(parts) : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + KL.svg.esc(p[0]) + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function tick(x, y) { return '<path class="ok" d="M' + x + ',' + (y + 9) + ' l7,8 l13,-17" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path class="bad" d="M' + x + ',' + y + ' l18,18 M' + (x + 18) + ',' + y + ' l-18,18" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>'; }
  function rng(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  /** a coordinate grid: box in maths units, top-left at (X0, Y0), u px per unit */
  function grid(box, X0, Y0, u, labels) {
    var v = M.view(box, X0, Y0, u);
    return { v: v, s: M.svgGrid(v, { xLabels: labels === false ? [] : rng(1, box.xmax), yLabels: labels === false ? [] : rng(1, box.ymax), size: 18, axisNames: labels !== false }) };
  }
  function line(v, a, b, c, color, o) { return M.svgLine(v, a, b, c, color, o); }
  function dot(v, x, y, color, o) { return M.svgPoint(v, x, y, color, o); }
  function pairT(x, y, px, py, color, size) { return T(px, py, '(' + x + '; ' + y + ')', '(' + x + ', ' + y + ')', { size: size || 22, weight: 800, fill: color || RED }); }

  /* ---------- little animals (hook, chain 5, mission) ---------- */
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
      return '<g class="w-x"><rect x="' + x + '" y="' + y + '" width="30" height="30" rx="5" fill="#bfdbfe" stroke="' + (color || BLUE_T) + '" stroke-width="2.5"/>' + F(x + 15, y + 22, 'x', BLUE_T, 20) + '</g>';
    } };
  }
  function itemY() {
    return { w: 34, h: 34, draw: function (x, y) {
      return '<g class="w-y"><path d="M' + (x + 10) + ',' + y + ' h14 l4,7 q6,6 6,15 v6 q0,6 -6,6 h-22 q-6,0 -6,-6 v-6 q0,-9 6,-15 z" fill="#fed7aa" stroke="' + ORANGE_T + '" stroke-width="2.5"/>' + F(x + 17, y + 26, 'y', ORANGE_T, 20) + '</g>';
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
    { id: 'one', eqs: [[1, -1, 0], [1, 1, 2]], vi: ['cắt nhau', '1 nghiệm'], en: ['crossing', '1 solution'] },
    { id: 'none', eqs: [[-1, 1, 1], [-1, 1, -1]], vi: ['song song', 'vô nghiệm'], en: ['parallel', 'no solution'] },
    { id: 'many', eqs: [[1, 1, 1], [2, 2, 2]], vi: ['trùng nhau', 'vô số nghiệm'], en: ['the same line', 'infinitely many'] }
  ];
  function caseGrid(k, X0, Y0, u) {
    var c = CASES[k], g = grid(BOX3, X0, Y0, u, false), s = g.s;
    s += line(g.v, c.eqs[0][0], c.eqs[0][1], c.eqs[0][2], BLUE, { width: 4 });
    s += line(g.v, c.eqs[1][0], c.eqs[1][1], c.eqs[1][2], ORANGE, { width: c.id === 'many' ? 3.5 : 4, dash: c.id === 'many' ? '9 7' : null });
    if (c.id === 'one') { var r = M.solve(1, -1, 0, 1, 1, 2); s += dot(g.v, r.x, r.y, RED, { r: 6 }); }
    return '<g class="case" data-kind="' + c.id + '">' + s + '</g>';
  }
  function threeCases(y0, labelY) {
    var s = '';
    [0, 1, 2].forEach(function (k) {
      var X0 = 16 + k * 131, cx = X0 + 54;
      s += caseGrid(k, X0, y0, 18);
      s += T(cx, labelY, CASES[k].vi[0], CASES[k].en[0], { size: 18, weight: 800, fill: INK });
      s += T(cx, labelY + 38, CASES[k].vi[1], CASES[k].en[1], { size: 18, weight: 800, fill: k === 0 ? RED : k === 1 ? ORANGE_T : PURPLE });
    });
    return s;
  }

  /* ---------- hook: 36 heads in a pen ---------- */
  var figHook = (function () {
    var s = '<rect x="18" y="16" width="190" height="172" rx="10" fill="#fefce8" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < 36; i++) {
      var r = Math.floor(i / 6), c = i % 6;
      s += '<circle class="head" cx="' + (43 + c * 28) + '" cy="' + (40 + r * 25) + '" r="9.5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    }
    s += T(113, 212, '36 cái đầu', '36 heads', { size: 19, weight: 800, fill: INK });
    s += hen(262, 56, 1.25) + dog(348, 58, 1.1);
    s += T(262, 112, '? gà', '? hens', { size: 20, weight: 800, fill: '#b45309' }) + T(348, 112, '? chó', '? dogs', { size: 20, weight: 800, fill: BROWN });
    s += F(305, 184, 'x + y = 36', INK, 24);
    return card(s, 240);
  })();

  /* ---------- chain 1: one equation x + y = 4 ---------- */
  var fig1Table = (function () {
    var s = F(200, 42, 'x + y = 4', BLUE_T, 28), xs = [0, 1, 2, 3, 4];
    s += '<rect x="25" y="64" width="350" height="104" rx="8" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<line x1="25" y1="116" x2="375" y2="116" stroke="#94a3b8" stroke-width="2"/><line x1="75" y1="64" x2="75" y2="168" stroke="#94a3b8" stroke-width="2"/>';
    s += F(50, 98, 'x', INK, 22) + F(50, 150, 'y', INK, 22);
    xs.forEach(function (x, i) {
      var cx = 105 + i * 60;
      s += '<rect class="pair" data-x="' + x + '" data-y="' + (4 - x) + '" x="' + (cx - 25) + '" y="70" width="50" height="92" rx="10" fill="' + (i % 2 ? '#eff6ff' : '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="2"/>';
      s += F(cx, 101, String(x), BLUE_T, 24) + F(cx, 151, String(4 - x), BLUE_T, 24);
    });
    s += T(200, 196, 'mỗi cột là một cặp (x; y)', 'each column is a pair (x, y)', { size: 18, weight: 800, fill: INK });
    return card(s, 230);
  })();
  var BOX1 = { xmin: -1, xmax: 5, ymin: -1, ymax: 5 };
  var fig1Points = (function () {
    var g = grid(BOX1, 40, 26, 30), s = g.s;
    [0, 1, 2, 3, 4].forEach(function (x) { s += dot(g.v, x, 4 - x, BLUE, { r: 7 }); });
    s += F(312, 80, 'x + y = 4', BLUE_T, 24);
    s += T(312, 134, '5 cặp, 5 điểm', '5 pairs, 5 points', { size: 19, weight: 800, fill: INK });
    s += T(312, 184, 'thẳng hàng', 'in a straight line', { size: 19, weight: 800, fill: GREEN });
    return card(s, 236);
  })();
  var fig1Line = (function () {
    var g = grid(BOX1, 40, 26, 30), s = g.s;
    s += line(g.v, 1, 1, 4, BLUE, { width: 4 });
    [0, 1, 2, 3, 4].forEach(function (x) { s += dot(g.v, x, 4 - x, BLUE, { r: 6 }); });
    s += dot(g.v, 1, 1, RED, { r: 7 });
    s += F(312, 62, 'x + y = 4', BLUE_T, 24);
    s += T(312, 104, 'vô số nghiệm', 'infinitely many', { size: 19, weight: 800, fill: GREEN });
    s += pairT(1, 1, 312, 166, RED, 20) + F(312, 214, '1 + 1 = 2 ≠ 4', RED, 20);
    return card(s, 236);
  })();

  /* ---------- chain 2: the system x + y = 4, x − y = 2 ---------- */
  var BOX2 = { xmin: -1, xmax: 5, ymin: -2, ymax: 5 };
  function twoLines(extra) {
    var g = grid(BOX2, 40, 24, 27), s = g.s;
    s += line(g.v, 1, 1, 4, BLUE, { width: 4 }) + line(g.v, 1, -1, 2, ORANGE, { width: 4 });
    return { v: g.v, s: s + (extra ? extra(g.v) : '') };
  }
  var fig2Cross = card(twoLines(function (v) { return dot(v, 3, 1, RED, { guides: true, r: 8 }); }).s +
    F(310, 62, 'x + y = 4', BLUE_T, 24) + F(310, 104, 'x − y = 2', ORANGE_T, 24) +
    T(310, 152, 'giao điểm', 'crossing point', { size: 19, weight: 800, fill: INK }) + pairT(3, 1, 310, 206, RED, 26), 240);
  var fig2Check = card(F(200, 50, 'x = 3, y = 1', RED, 30) +
    F(186, 116, [['3 + 1', BLUE_T], [' = 4', BLUE_T]], BLUE_T, 32) + tick(272, 92) +
    F(186, 176, [['3 − 1', ORANGE_T], [' = 2', ORANGE_T]], ORANGE_T, 32) + tick(272, 152) +
    T(200, 212, 'đúng cả hai phương trình', 'both equations are true', { size: 18, weight: 800, fill: GREEN }), 240);
  var fig2Cases = card(threeCases(18, 160), 240);

  /* ---------- chain 3: substitution as a balance (y = 2x, x + y = 9) ---------- */
  var figBal1 = card(
    balance(100, 56, 64, 156, 70, [itemY()], [itemX(), itemX()]) + F(100, 228, 'y = 2x', ORANGE_T, 22) +
    balance(300, 56, 64, 156, 70, [itemX(), itemY()], [itemUnits(9)]) + F(300, 228, 'x + y = 9', INK, 22) +
    '<line x1="200" y1="30" x2="200" y2="210" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 5"/>', 240);
  var figBal2 = card(
    balance(130, 70, 64, 156, 104, [itemX(), itemX(ORANGE_T), itemX(ORANGE_T)], [itemUnits(9)]) +
    F(130, 228, 'x + 2x = 9', INK, 22) +
    F(318, 76, 'y = 2x', ORANGE_T, 24) + F(318, 128, '3x = 9', INK, 28) + F(318, 184, 'x = 3', GREEN, 30), 240);
  var figBal3 = card(
    balance(130, 70, 64, 156, 104, [itemUnits(9, ['#bfdbfe', '#bfdbfe', '#bfdbfe', '#fed7aa', '#fed7aa', '#fed7aa', '#fed7aa', '#fed7aa', '#fed7aa'])], [itemUnits(9)]) +
    F(130, 228, '3 + 6 = 9', INK, 22) + tick(184, 210) +
    F(318, 70, 'y = 2 · 3', ORANGE_T, 24) + F(318, 116, 'y = 6', ORANGE_T, 28) + pairT(3, 6, 318, 176, RED, 26), 240);
  var figBracket = card(
    F(200, 40, 'x − y = 1  →  x = y + 1', INK, 22) +
    F(200, 82, [['2', INK], ['x', BLUE_T], [' + 3y = 12', INK]], INK, 22) +
    F(200, 124, [['2', INK], ['(y + 1)', BLUE_T], [' + 3y = 12', INK]], INK, 24) +
    F(112, 176, '2y + 2', GREEN, 26) + tick(162, 156) + F(278, 176, '2y + 1', RED, 26) + cross(326, 160) +
    F(200, 220, '5y = 10, y = 2, x = 3', INK, 20), 236);

  /* ---------- chain 4: elimination ---------- */
  function stack(rows, ruleY, tag) {
    /* rows: [[xTerm, yTerm, rhs, colour, yPos], ...]; columns right-aligned at x 160 / 240 / 330 */
    var s = '';
    rows.forEach(function (r) {
      s += F(160, r[4], r[0], r[3], 28, 'end') + F(240, r[4], r[1], r[3], 28, 'end') + F(330, r[4], r[2], r[3], 28, 'end');
    });
    if (ruleY) s += '<line x1="70" y1="' + ruleY + '" x2="340" y2="' + ruleY + '" stroke="' + INK + '" stroke-width="3"/>';
    if (tag) s += F(tag[2] || 54, tag[1], tag[0], PURPLE, 24);
    return s;
  }
  var figAdd = card(
    '<ellipse cx="216" cy="62" rx="32" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/><ellipse cx="216" cy="110" rx="32" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    stack([['x', '+ y', '= 4', BLUE_T, 72], ['x', '− y', '= 2', ORANGE_T, 120], ['2x', '0', '= 6', PURPLE, 176]], 140, ['+', 120]) +
    F(200, 216, 'x = 3', GREEN, 26), 232);
  var figAddLine = card(twoLines(function (v) { return line(v, 2, 0, 6, PURPLE, { width: 4, dash: '9 7' }) + dot(v, 3, 1, RED, { r: 8 }); }).s +
    F(310, 64, '2x = 6', PURPLE, 26) + F(310, 108, 'x = 3', PURPLE, 26) +
    T(310, 160, 'đi qua giao điểm', 'through the crossing', { size: 18, weight: 800, fill: INK }), 240);
  var figNoCancel = card(
    stack([['2x', '+ 3y', '= 13', BLUE_T, 58], ['x', '+ 2y', '= 8', ORANGE_T, 104], ['3x', '+ 5y', '= 21', RED, 160]], 124, ['+', 104]) +
    cross(352, 142) + T(200, 204, 'vẫn còn hai ẩn', 'still two unknowns', { size: 19, weight: 800, fill: RED }), 236);
  var figTimes = card(
    '<ellipse cx="136" cy="48" rx="34" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/><ellipse cx="136" cy="96" rx="34" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    stack([['2x', '+ 3y', '= 13', BLUE_T, 58], ['−2x', '− 4y', '= −16', ORANGE_T, 106], ['0', '− y', '= −3', PURPLE, 162]], 126, ['×(−2)', 106, 46]) +
    F(200, 212, 'y = 3', GREEN, 28), 232);
  var figBack = card(
    F(200, 52, [['x + 2 · ', INK], ['3', GREEN], [' = 8', INK]], INK, 30) + F(200, 104, 'x = 8 − 6 = 2', INK, 28) +
    pairT(2, 3, 200, 164, RED, 30), 236);

  /* ---------- chain 5: hens and dogs (36 heads, 100 legs) ---------- */
  var figTable = (function () {
    var s = '', X = [20, 92, 170, 290, 380], Y = [16, 76, 124, 172, 220];
    s += '<rect x="20" y="16" width="360" height="204" rx="8" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="20" y="172" width="360" height="48" fill="#f1f5f9"/>';
    X.slice(1, 4).forEach(function (x) { s += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="220" stroke="#94a3b8" stroke-width="2"/>'; });
    Y.slice(1, 4).forEach(function (y) { s += '<line x1="20" y1="' + y + '" x2="380" y2="' + y + '" stroke="#94a3b8" stroke-width="2"/>'; });
    s += T(131, 42, 'số con', 'animals', { size: 18, weight: 800, fill: INK }) + T(230, 42, 'chân mỗi con', 'legs each', { size: 18, weight: 800, fill: INK }) +
      T(335, 42, 'số chân', 'legs', { size: 18, weight: 800, fill: INK });
    s += hen(54, 106, 0.9) + dog(56, 156, 0.85);
    s += F(131, 109, 'x', BLUE_T, 26) + F(230, 109, '2', INK, 24) + F(335, 109, '2x', BLUE_T, 26);
    s += F(131, 157, 'y', ORANGE_T, 26) + F(230, 157, '4', INK, 24) + F(335, 157, '4y', ORANGE_T, 26);
    s += T(56, 196, 'tổng', 'total', { size: 18, weight: 800, fill: INK }) + F(131, 205, '36', INK, 26) + F(335, 205, '100', INK, 26);
    s += F(108, 262, 'x + y = 36', INK, 24) + F(296, 262, '2x + 4y = 100', INK, 24);
    return card(s, 282);
  })();
  var figLegs = (function () {
    var k = 3.4, x0 = 30, a = 72 * k, b = 28 * k, s = '';
    s += '<rect class="seg" data-legs="72" x="' + x0 + '" y="70" width="' + a + '" height="34" fill="#93c5fd" stroke="' + BLUE_T + '" stroke-width="2"/>';
    s += '<rect class="seg" data-legs="28" x="' + (x0 + a) + '" y="70" width="' + b + '" height="34" fill="#e7b98a" stroke="' + BROWN + '" stroke-width="2"/>';
    s += F(x0 + a / 2, 95, '72', INK, 22) + F(x0 + a + b / 2, 95, '28', INK, 22);
    s += T(x0 + a / 2, 36, '36 con × 2 chân', '36 animals × 2 legs', { size: 18, weight: 800, fill: BLUE_T });
    s += T(x0 + a + b / 2, 36, 'chân thêm', 'extra legs', { size: 18, weight: 800, fill: BROWN });
    s += '<path d="M' + x0 + ',114 v8 h' + (a + b) + ' v-8" fill="none" stroke="' + MUTED + '" stroke-width="2"/>' + F(x0 + (a + b) / 2, 142, '100', INK, 20);
    s += F(200, 178, '2x + 2y = 72', BLUE_T, 24) + F(130, 220, '2y = 28', BROWN, 26) + arrow(190, 212, 236, 212, MUTED, 3.5) + F(290, 220, 'y = 14', GREEN, 28);
    return card(s, 238);
  })();
  var figAnimals = (function () {
    var s = '';
    for (var i = 0; i < 22; i++) s += hen(28 + (i % 11) * 22, 42 + Math.floor(i / 11) * 34, 0.55);
    for (var j = 0; j < 14; j++) s += dog(30 + (j % 7) * 36, 124 + Math.floor(j / 7) * 34, 0.62);
    s += T(338, 58, '22 gà', '22 hens', { size: 20, weight: 800, fill: '#b45309' }) + T(338, 140, '14 chó', '14 dogs', { size: 20, weight: 800, fill: BROWN });
    s += F(190, 214, '22 · 2 + 14 · 4 = 44 + 56 = 100', INK, 19) + tick(362, 196);
    return card(s, 232);
  })();

  /* ---------- practice: read the solution from a graph ---------- */
  var figRead = (function () {
    var g = grid({ xmin: -1, xmax: 5, ymin: -1, ymax: 6 }, 40, 22, 27), s = g.s;
    s += line(g.v, 2, 1, 5, BLUE, { width: 4 }) + line(g.v, 1, -1, 1, ORANGE, { width: 4 }) + dot(g.v, 2, 1, INK, { r: 6 });
    s += F(310, 90, '2x + y = 5', BLUE_T, 24) + F(310, 140, 'x − y = 1', ORANGE_T, 24);
    return card(s, 236);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var W = 480, H = 720, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="225" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M180,92 L122,110"/><path d="M300,92 L358,110"/></g>';
    s += '<rect x="90" y="10" width="300" height="82" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 44, 'HỆ HAI PHƯƠNG TRÌNH', 'LINEAR SYSTEMS', { size: 22, weight: 800, fill: '#4c1d95' });
    /* one equation = one line */
    var g1 = grid(BOX1, 60, 126, 22, false);
    s += cell(10, 110, BLUE) + g1.s + line(g1.v, 1, 1, 4, BLUE, { width: 4 });
    [0, 2, 4].forEach(function (x) { s += dot(g1.v, x, 4 - x, BLUE, { r: 5 }); });
    s += F(122, 282, 'ax + by = c', BLUE_T, 22) + T(122, 310, 'một đường thẳng', 'one straight line', { size: 18, weight: 800, fill: INK });
    /* system = crossing point */
    var g2 = grid(BOX1, 270, 126, 20, false);
    s += cell(245, 110, RED) + g2.s + line(g2.v, 1, 1, 4, BLUE, { width: 4 }) + line(g2.v, 1, -1, 2, ORANGE, { width: 4 }) + dot(g2.v, 3, 1, RED, { r: 7 });
    s += pairT(3, 1, 432, 196, RED, 18) + F(358, 276, 'x = 3, y = 1', RED, 18) + T(358, 308, 'nghiệm = giao điểm', 'solution = crossing', { size: 18, weight: 800, fill: INK });
    /* substitution */
    s += cell(10, 345, ORANGE) + F(122, 392, 'x = y + 1', ORANGE_T, 22) + arrow(122, 404, 122, 430, ORANGE, 4) + F(122, 462, '2(y + 1) + 3y = 12', INK, 18) +
      F(122, 498, 'y = 2, x = 3', GREEN, 20) + T(122, 540, 'phương pháp thế', 'substitution', { size: 18, weight: 800, fill: ORANGE_T });
    /* elimination */
    s += cell(245, 345, PURPLE) + F(390, 390, 'x + y = 4', BLUE_T, 21, 'end') + F(390, 424, 'x − y = 2', ORANGE_T, 21, 'end') + F(274, 424, '+', PURPLE, 22) +
      '<line x1="266" y1="436" x2="398" y2="436" stroke="' + INK + '" stroke-width="2.5"/>' + F(390, 466, '2x = 6', PURPLE, 21, 'end') +
      F(358, 500, 'x = 3, y = 1', GREEN, 20) + T(358, 540, 'cộng đại số', 'elimination', { size: 18, weight: 800, fill: PURPLE });
    /* how many solutions */
    s += '<rect x="10" y="584" width="460" height="128" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="3"/>';
    [0, 1, 2].forEach(function (k) {
      var X0 = 30 + k * 150, c = CASES[k];
      s += caseGrid(k, X0, 594, 13);
      s += T(X0 + 104, 640, ['1', '0', '∞'][k], ['1', '0', '∞'][k], { size: 26, weight: 800, fill: k === 0 ? RED : k === 1 ? ORANGE_T : PURPLE });
      s += T(X0 + 40, 681, c.vi[0], c.en[0], { size: 18, weight: 800, fill: INK });
    });
    return s + '</svg>';
  })();

  /* ---------- key points ---------- */
  var kpLine = (function () {
    var g = grid(BOX1, 40, 26, 30), s = g.s + line(g.v, 1, 1, 4, BLUE, { width: 4 });
    [0, 1, 2, 3, 4].forEach(function (x) { s += dot(g.v, x, 4 - x, BLUE, { r: 6 }); });
    return card(s + F(312, 90, 'x + y = 4', BLUE_T, 24) + T(312, 150, 'cặp (x; y)', 'pairs (x, y)', { size: 20, weight: 800, fill: INK }), 236);
  })();
  var kpCross = card(twoLines(function (v) { return dot(v, 3, 1, RED, { guides: true, r: 8 }); }).s +
    F(310, 70, 'x + y = 4', BLUE_T, 24) + F(310, 112, 'x − y = 2', ORANGE_T, 24) + pairT(3, 1, 310, 176, RED, 28), 240);
  var kpSubst = card(
    balance(125, 68, 64, 156, 104, [itemX(), itemX(ORANGE_T), itemX(ORANGE_T)], [itemUnits(9)]) +
    F(326, 70, 'y = 2x', ORANGE_T, 24) + F(326, 118, 'x + 2x = 9', INK, 23) + F(326, 168, 'x = 3, y = 6', GREEN, 22), 236);
  var kpElim = card(
    '<ellipse cx="216" cy="62" rx="32" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/><ellipse cx="216" cy="110" rx="32" ry="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    stack([['x', '+ y', '= 4', BLUE_T, 72], ['x', '− y', '= 2', ORANGE_T, 120], ['2x', '0', '= 6', PURPLE, 176]], 140, ['+', 120]) +
    F(200, 216, 'x = 3, y = 1', GREEN, 24), 232);
  var kpCases = card(threeCases(18, 160), 240);

  /* ---------- apply: cinema tickets ---------- */
  var figTickets = (function () {
    function ticket(x, y, fill, stroke, price, vi, en) {
      return '<path d="M' + x + ',' + y + ' h120 v26 a10,10 0 0 0 0,20 v26 h-120 v-26 a10,10 0 0 0 0,-20 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
        F(x + 60, y + 44, price, stroke, 26) + T(x + 60, y + 100, vi, en, { size: 18, weight: 800, fill: stroke });
    }
    var s = ticket(24, 30, '#dbeafe', BLUE_T, '60', 'người lớn', 'adult') + ticket(164, 30, '#ffedd5', ORANGE_T, '40', 'trẻ em', 'child');
    s += T(200, 172, 'đơn vị: nghìn đồng', 'unit: thousand dong', { size: 18, weight: 800, fill: MUTED });
    s += T(345, 64, '9 vé', '9 tickets', { size: 22, weight: 800, fill: INK }) + T(345, 124, 'tổng 440', 'total 440', { size: 22, weight: 800, fill: INK });
    s += F(104, 216, 'x + y = 9', INK, 22) + F(284, 216, '60x + 40y = 440', INK, 22);
    return card(s, 232);
  })();

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0, https://im.kendallhunt.com/; words, numbers and pictures our own) */
  /* Two clubs: y = 10 + 5x and y = 20 + 3x (thousand dong). Vertical axis 3 px per thousand from O(62, 184), so 10 -> 154, 20 -> 124, 35 -> 79.
     The horizontal axis has no ticks and no scale, so the number of sessions (5) cannot be read off; the meeting point only carries "?". */
  var CLUB = { ox: 62, oy: 184, py: 3, meetX: 210 };
  function clubY(k) { return CLUB.oy - CLUB.py * k; }
  function clubLine(start, cls, colour, xEnd) {
    var y0 = clubY(start), y1 = clubY(35), k = (y1 - y0) / (CLUB.meetX - CLUB.ox), yEnd = +(y0 + k * (xEnd - CLUB.ox)).toFixed(2);
    return '<path class="' + cls + '" d="M' + CLUB.ox + ' ' + y0 + ' L' + xEnd + ' ' + yEnd + '" stroke="' + colour + '" stroke-width="4" stroke-linecap="round"/>';
  }
  var picTwoClubsQ = card(
    '<path d="M' + CLUB.ox + ' ' + CLUB.oy + ' H386 M' + CLUB.ox + ' ' + CLUB.oy + ' V14" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<path d="M' + (CLUB.ox - 5) + ' ' + clubY(10) + ' h10 M' + (CLUB.ox - 5) + ' ' + clubY(20) + ' h10" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    F(CLUB.ox - 10, clubY(10) + 6, '10', BLUE_T, 18, 'end') + F(CLUB.ox - 10, clubY(20) + 6, '20', GREEN, 18, 'end') +
    clubLine(10, 'club-a', BLUE, 316) + clubLine(20, 'club-b', GREEN, 344) +
    '<circle class="club-meet" cx="' + CLUB.meetX + '" cy="' + clubY(35) + '" r="6" fill="' + ORANGE + '"/>' +
    F(224, 104, '?', ORANGE, 22, 'start') +
    '<path d="M74 22 h26" stroke="' + BLUE + '" stroke-width="4"/>' + T(106, 28, 'CLB A', 'Club A', { size: 18, weight: 800, fill: BLUE_T, anchor: 'start' }) +
    '<path d="M74 64 h26" stroke="' + GREEN + '" stroke-width="4"/>' + T(106, 70, 'CLB B', 'Club B', { size: 18, weight: 800, fill: GREEN, anchor: 'start' }) +
    T(390, 160, 'x (buổi)', 'x (sessions)', { size: 18, weight: 800, fill: INK, anchor: 'end' }), 220);

  KL.registerLesson({
    id: 'm9-linear-systems',
    version: 5,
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
        scenario: { vi: 'Trong chuồng có gà và chó. Con đếm được tất cả 36 cái đầu.', en: 'A pen holds hens and dogs. You count 36 heads in all.' },
        figure: { svg: figHook, alt: { vi: 'Chuồng có 36 cái đầu xếp 6 hàng, mỗi hàng 6. Bên cạnh là một con gà và một con chó, dưới mỗi con có dấu hỏi, và phương trình x + y = 36.', en: 'A pen with 36 heads in 6 rows of 6. Beside it a hen and a dog, each with a question mark, and the equation x + y = 36.' } },
        prompt: { vi: 'Chỉ biết 36 cái đầu, con có tìm được số gà và số chó không?', en: 'Knowing only the 36 heads, can you find how many hens and how many dogs?' },
        options: [
          { text: { vi: 'Được, 18 gà và 18 chó, chia đôi là ra', en: 'Yes: 18 hens and 18 dogs, just split it in half' } },
          { text: { vi: 'Chưa được, vì có rất nhiều cách đúng', en: 'Not yet: many different answers fit' } },
          { text: { vi: 'Không bao giờ tìm được, kể cả khi đếm thêm', en: 'Never, even if you count something else' } }
        ],
        answer: 1,
        reveal: { vi: 'Chỉ biết 36 cái đầu thì có tới 37 cách: 0 gà và 36 chó, 1 gà và 35 chó, … Mỗi cách là một cặp số (x; y) làm cho x + y = 36 đúng. Đếm thêm được 100 cái chân thì chỉ còn đúng một cách: 22 gà và 14 chó. Hôm nay con sẽ thấy vì sao **hai phương trình** chốt được một nghiệm.', en: 'With only 36 heads there are 37 ways: 0 hens and 36 dogs, 1 hen and 35 dogs, … Each way is a pair (x, y) that makes x + y = 36 true. Count 100 legs as well and only one way is left: 22 hens and 14 dogs. Today you will see why **two equations** pin down one solution.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Mỗi phương trình ax + by = c vẽ thành một đường thẳng đúng theo phương trình đó. Con bấm +/− để đổi a, b, c của từng phương trình rồi xem hai đường gặp nhau ở đâu. Ở chế độ Giải từng bước, con nhân và cộng hai phương trình để khử bớt một ẩn.', en: 'Each equation ax + by = c is drawn as a straight line, exactly from the equation. Press +/− to change a, b, c of each equation and watch where the two lines meet. In Step by step mode you multiply and add the equations to get rid of one unknown.' },
        widget: 'm9-linear-systems/line-lab',
        tasks: [
          { id: 'cross', auto: true, text: { vi: 'Con đọc toạ độ giao điểm của hệ ban đầu trên lưới. Sau đó đổi c của một phương trình xem giao điểm chạy đi đâu.', en: 'Read the crossing point of the first system on the grid. Then change c of one equation: where does the point go?' } },
          { id: 'parallel', auto: true, text: { vi: 'Đổi hệ số sao cho hai đường không bao giờ gặp nhau. Hệ còn nghiệm không?', en: 'Change the coefficients so the two lines never meet. Does the system still have a solution?' } },
          { id: 'same', auto: true, text: { vi: 'Làm cho hai phương trình vẽ ra cùng một đường thẳng, ví dụ x + y = 4 và 2x + 2y = 8.', en: 'Make the two equations draw the same line, for example x + y = 4 and 2x + 2y = 8.' } },
          { id: 'steps', auto: true, text: { vi: 'Ở chế độ Giải từng bước, chọn số nhân để một ẩn mất đi, rồi giải xong cả x và y.', en: 'In Step by step mode, choose multipliers so one unknown disappears, then find both x and y.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bước 2, mỗi phương trình vẽ ra một đường thẳng. Vì sao lại là đường thẳng, và vì sao chỗ hai đường gặp nhau lại là đáp số? Ta bắt đầu từ một phương trình.', en: 'In step 2, each equation drew a straight line. Why a line, and why is the meeting point the answer? Start with one equation.' } },
          { type: 'chain', title: { vi: 'Phương trình x + y = 4 có bao nhiêu nghiệm?', en: 'How many solutions does x + y = 4 have?' }, items: [
            { svg: fig1Table, alt: { vi: 'Bảng hai hàng x và y với 5 cột: (0; 4), (1; 3), (2; 2), (3; 1), (4; 0). Mỗi cột có viền là một cặp.', en: 'A table with rows x and y and 5 columns: (0, 4), (1, 3), (2, 2), (3, 1), (4, 0). Each outlined column is one pair.' },
              text: { vi: 'Nghiệm của x + y = 4 là một cặp số (x; y), như (1; 3) hay (4; 0), phải đủ hai số.', en: 'A solution of x + y = 4 is a pair of numbers (x, y), like (1, 3) or (4, 0). Both numbers are needed.' } },
            { svg: fig1Points, alt: { vi: 'Lưới toạ độ với 5 điểm xanh (0; 4), (1; 3), (2; 2), (3; 1), (4; 0) nằm thẳng hàng.', en: 'A coordinate grid with 5 blue points (0, 4), (1, 3), (2, 2), (3, 1), (4, 0) lying in a straight line.' },
              text: { vi: 'Đánh dấu mỗi cặp thành một điểm trên mặt phẳng toạ độ. Năm điểm nằm thẳng hàng.', en: 'Mark each pair as a point on the coordinate plane. The five points lie in a straight line.' } },
            { svg: fig1Line, alt: { vi: 'Đường thẳng x + y = 4 đi qua 5 điểm xanh. Điểm đỏ (1; 1) nằm ngoài đường, vì 1 + 1 = 2 khác 4.', en: 'The line x + y = 4 through the 5 blue points. The red point (1, 1) is off the line, because 1 + 1 = 2, not 4.' },
              text: { vi: 'Mọi điểm trên đường thẳng đều là nghiệm, nên có vô số nghiệm. Điểm (1; 1) nằm ngoài nên không phải nghiệm.', en: 'Every point on the line is a solution, so there are infinitely many. The point (1, 1) is off the line, so it is not one.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** nghiệm của phương trình hai ẩn là một số. Thật ra mỗi nghiệm là **một cặp số (x; y)**, và phương trình x + y = 4 có vô số cặp như thế.', en: '**Myth:** a solution of an equation in two unknowns is one number. In fact each solution is **a pair (x, y)**, and x + y = 4 has infinitely many such pairs.' } },
          { type: 'chain', title: { vi: 'Hai phương trình: tìm nghiệm chung', en: 'Two equations: find the common solution' }, items: [
            { svg: fig2Cross, alt: { vi: 'Đường xanh x + y = 4 và đường cam x − y = 2 cắt nhau tại điểm đỏ (3; 1); hai đường nét đứt đi từ điểm đó xuống trục x và sang trục y.', en: 'The blue line x + y = 4 and the orange line x − y = 2 cross at the red point (3, 1); dashed lines run from it to the x-axis and the y-axis.' },
              text: { vi: 'Vẽ thêm đường x − y = 2. Hai đường cắt nhau tại đúng một điểm, đọc được là (3; 1).', en: 'Draw the line x − y = 2 as well. The two lines cross at exactly one point, which reads (3, 1).' } },
            { svg: fig2Check, alt: { vi: 'Thế x = 3, y = 1 vào thấy 3 + 1 = 4 đúng và 3 − 1 = 2 cũng đúng.', en: 'Put x = 3, y = 1: 3 + 1 = 4 is true, 3 − 1 = 2 is true.' },
              text: { vi: 'Thế x = 3, y = 1 vào cả hai phương trình, cả hai đều đúng. Vậy (3; 1) là nghiệm của hệ.', en: 'Put x = 3, y = 1 into both equations: both are true. So (3, 1) is the solution of the system.' } },
            { svg: fig2Cases, alt: { vi: 'Ba lưới nhỏ: hai đường cắt nhau tại một điểm (1 nghiệm); hai đường song song (vô nghiệm); hai đường trùng nhau (vô số nghiệm).', en: 'Three small grids: two lines crossing at one point (1 solution); two parallel lines (no solution); two lines on top of each other (infinitely many).' },
              text: { vi: 'Hai đường cắt nhau thì hệ có một nghiệm, song song thì vô nghiệm, trùng nhau thì vô số nghiệm.', en: 'Crossing lines give one solution, parallel lines give none, and the same line gives infinitely many.' } }
          ] },
          { type: 'check', question: { id: 'c-count', type: 'mcq',
            prompt: { vi: 'Hệ gồm x + y = 3 và 2x + 2y = 8 có bao nhiêu nghiệm?', en: 'How many solutions does the system x + y = 3 and 2x + 2y = 8 have?' },
            options: [
              { text: { vi: 'Vô nghiệm', en: 'No solution' }, correct: true, feedback: { vi: 'Đúng rồi. Chia 2x + 2y = 8 cho 2 được x + y = 4. Tổng x + y không thể vừa bằng 3 vừa bằng 4, nên hai đường song song.', en: 'Right. Dividing 2x + 2y = 8 by 2 gives x + y = 4. The sum x + y cannot be 3 and 4 at once, so the lines are parallel.' } },
              { text: { vi: 'Đúng một nghiệm', en: 'Exactly one' }, feedback: { vi: 'Không phải hệ nào cũng có đúng một nghiệm. Chia phương trình sau cho 2 được x + y = 4, mâu thuẫn với x + y = 3.', en: 'Not every system has exactly one solution. Divide the second equation by 2: x + y = 4, which clashes with x + y = 3.' } },
              { text: { vi: 'Vô số nghiệm', en: 'Infinitely many' }, feedback: { vi: 'Vế trái gấp đôi nhưng vế phải 8 không gấp đôi 3. Muốn trùng nhau thì phải là 2x + 2y = 6.', en: 'The left side is doubled, but 8 is not double 3. For the same line it would have to be 2x + 2y = 6.' } },
              { text: { vi: 'Hai nghiệm', en: 'Two solutions' }, feedback: { vi: 'Hai đường thẳng phân biệt gặp nhau nhiều nhất tại một điểm, nên hệ không thể có đúng hai nghiệm.', en: 'Two different straight lines meet at one point at most, so a system cannot have exactly two solutions.' } }
            ],
            explain: { vi: 'Đưa hai phương trình về cùng hệ số rồi so: vế trái như nhau mà vế phải khác thì vô nghiệm; giống hệt thì vô số nghiệm.', en: 'Make the coefficients match and compare: same left side but different right side means no solution; identical means infinitely many.' } } },
          { type: 'chain', title: { vi: 'Phương pháp thế: như một cái cân', en: 'Substitution: like a balance' }, items: [
            { svg: figBal1, alt: { vi: 'Hai cái cân thăng bằng. Cân trái: một túi y bằng hai hộp x (y = 2x). Cân phải: một hộp x và một túi y bằng 9 quả cân nhỏ (x + y = 9).', en: 'Two level balances. Left: one bag y balances two boxes x (y = 2x). Right: one box x and one bag y balance 9 small weights (x + y = 9).' },
              text: { vi: 'Hệ y = 2x và x + y = 9. Cân thứ nhất cho biết túi y nặng bằng hai hộp x.', en: 'The system y = 2x and x + y = 9. The first balance says bag y weighs as much as two boxes x.' } },
            { svg: figBal2, alt: { vi: 'Cân thăng bằng: ba hộp x (hai hộp viền cam thay cho túi y) bằng 9 quả cân nhỏ. Bên cạnh: 3x = 9, x = 3.', en: 'A level balance: three boxes x (two with orange edges in place of bag y) balance 9 small weights. Beside it: 3x = 9, x = 3.' },
              text: { vi: 'Thế túi y bằng hai hộp x ở cân thứ hai thì ba hộp x nặng bằng 9, nên x = 3.', en: 'Swap bag y for two boxes x on the second balance: three boxes x weigh 9, so x = 3.' } },
            { svg: figBal3, alt: { vi: 'Cân thăng bằng: 3 quả cân xanh và 6 quả cân cam bằng 9 quả cân. Bên cạnh: y = 2 · 3 = 6, nghiệm (3; 6).', en: 'A level balance: 3 blue and 6 orange weights balance 9 weights. Beside it: y = 2 · 3 = 6, solution (3, 6).' },
              text: { vi: 'Đừng dừng ở x. Thế x = 3 vào y = 2x được y = 6. Nghiệm của hệ là (3; 6).', en: 'Do not stop at x. Put x = 3 into y = 2x to get y = 6. The solution is (3, 6).' } },
            { svg: figBracket, alt: { vi: 'Từ x − y = 1 rút x = y + 1, thế vào 2x + 3y = 12 được 2(y + 1) + 3y = 12. 2y + 2 đúng, 2y + 1 sai. Kết quả 5y = 10, y = 2, x = 3.', en: 'From x − y = 1, x = y + 1; put into 2x + 3y = 12: 2(y + 1) + 3y = 12. 2y + 2 is right, 2y + 1 is wrong. Result 5y = 10, y = 2, x = 3.' },
              text: { vi: 'Khi thế một biểu thức, nhớ đặt nó trong ngoặc: 2(y + 1) = 2y + 2, không phải 2y + 1.', en: 'When you substitute an expression, keep it in brackets: 2(y + 1) = 2y + 2, not 2y + 1.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** thế vào là xong, khỏi cần ngoặc. Bỏ ngoặc trước khi nhân thì 2(y + 1) thành 2y + 1, sai. Dấu trừ cũng vậy: −(y + 1) = −y − 1.', en: '**Myth:** substitute and you are done, no brackets needed. Dropping the brackets turns 2(y + 1) into 2y + 1, which is wrong. The same goes for a minus: −(y + 1) = −y − 1.' } },
          { type: 'chain', title: { vi: 'Phương pháp cộng đại số', en: 'The elimination method' }, items: [
            { svg: figAdd, alt: { vi: 'Hai phương trình x + y = 4 và x − y = 2 viết thẳng cột; +y và −y khoanh tím; cộng lại được 2x = 6, x = 3.', en: 'The equations x + y = 4 and x − y = 2 written in columns; +y and −y circled in purple; adding gives 2x = 6, x = 3.' },
              text: { vi: 'Hệ số của y là 1 và −1, hai số đối nhau. Cộng hai phương trình thì y mất, còn 2x = 6.', en: 'The coefficients of y are 1 and −1, opposite numbers. Add the equations: y disappears and 2x = 6 is left.' } },
            { svg: figAddLine, alt: { vi: 'Lưới với hai đường x + y = 4, x − y = 2 và đường tím nét đứt thẳng đứng x = 3 đi qua giao điểm (3; 1).', en: 'A grid with the lines x + y = 4, x − y = 2 and a dashed purple vertical line x = 3 through the crossing point (3, 1).' },
              text: { vi: 'Phương trình mới x = 3 là một đường thẳng đứng đi qua đúng giao điểm cũ, nên không làm mất nghiệm.', en: 'The new equation x = 3 is a vertical line through the same crossing point, so no solution is lost.' } },
            { svg: figNoCancel, alt: { vi: '2x + 3y = 13 cộng x + 2y = 8 được 3x + 5y = 21, bị gạch đỏ: vẫn còn hai ẩn.', en: '2x + 3y = 13 plus x + 2y = 8 gives 3x + 5y = 21, crossed out in red: still two unknowns.' },
              text: { vi: 'Hệ số chưa đối nhau mà cộng ngay thì chưa khử được ẩn nào, 3x + 5y = 21 vẫn còn hai ẩn.', en: 'Adding before the coefficients are opposite is useless: 3x + 5y = 21 still has two unknowns.' } },
            { svg: figTimes, alt: { vi: 'Nhân x + 2y = 8 với −2 được −2x − 4y = −16; 2x và −2x khoanh tím; cộng với 2x + 3y = 13 được −y = −3, y = 3.', en: 'Multiply x + 2y = 8 by −2: −2x − 4y = −16; 2x and −2x circled in purple; adding 2x + 3y = 13 gives −y = −3, y = 3.' },
              text: { vi: 'Nhân phương trình (2) với −2 để có −2x, đối với 2x. Cộng lại được −y = −3, nên y = 3.', en: 'Multiply equation (2) by −2 to get −2x, the opposite of 2x. Adding gives −y = −3, so y = 3.' } },
            { svg: figBack, alt: { vi: 'Thế y = 3 vào x + 2y = 8: x = 8 − 6 = 2. Nghiệm (2; 3).', en: 'Put y = 3 into x + 2y = 8: x = 8 − 6 = 2. Solution (2, 3).' },
              text: { vi: 'Chưa xong khi mới có y. Thế y = 3 vào x + 2y = 8 được x = 2. Nghiệm là (2; 3).', en: 'Finding y is not the end. Put y = 3 into x + 2y = 8 to get x = 2. The solution is (2, 3).' } }
          ] },
          { type: 'check', question: { id: 'c-add', type: 'mcq',
            prompt: { vi: 'Cộng hai phương trình 3x + 2y = 12 và x − 2y = 4, con được phương trình nào?', en: 'What do you get when you add 3x + 2y = 12 and x − 2y = 4?' },
            options: [
              { text: { vi: '4x = 16', en: '4x = 16' }, correct: true, feedback: { vi: 'Chính xác. 2y và −2y đối nhau nên y mất. Từ 4x = 16 được x = 4, rồi 4 − 2y = 4 cho y = 0.', en: 'Right. 2y and −2y are opposite, so y goes. 4x = 16 gives x = 4, then 4 − 2y = 4 gives y = 0.' } },
              { text: { vi: '4x + 4y = 16', en: '4x + 4y = 16' }, feedback: { vi: 'Con cộng 2y với 2y, quên dấu trừ của −2y. Thật ra 2y + (−2y) = 0.', en: 'You added 2y and 2y and lost the minus sign of −2y. In fact 2y + (−2y) = 0.' } },
              { text: { vi: '2x + 4y = 8', en: '2x + 4y = 8' }, feedback: { vi: 'Đó là phép trừ (1) − (2), không phải phép cộng. Trừ thì y không mất mà còn 4y.', en: 'That is (1) − (2), a subtraction, not an addition. Subtracting keeps 4y instead of removing y.' } },
              { text: { vi: '4x = 8', en: '4x = 8' }, feedback: { vi: 'Vế phải cũng phải cộng lại, tức 12 + 4 = 16, không phải 12 − 4.', en: 'Add the right sides too: 12 + 4 = 16, not 12 − 4.' } }
            ],
            explain: { vi: 'Cộng từng vế: x với x, y với y, số với số. Hệ số đối nhau thì ẩn đó mất.', en: 'Add side by side: x with x, y with y, numbers with numbers. Opposite coefficients make that unknown disappear.' } } },
          { type: 'chain', title: { vi: 'Bài toán gà và chó: 36 con, 100 chân', en: 'Hens and dogs: 36 animals, 100 legs' }, items: [
            { svg: figTable, alt: { vi: 'Bảng: gà x con, 2 chân mỗi con, 2x chân; chó y con, 4 chân mỗi con, 4y chân; tổng 36 con, 100 chân. Dưới bảng: x + y = 36 và 2x + 4y = 100.', en: 'Table: hens x, 2 legs each, 2x legs; dogs y, 4 legs each, 4y legs; total 36 animals, 100 legs. Below: x + y = 36 and 2x + 4y = 100.' },
              text: { vi: 'Gọi x là số gà, y là số chó. Đếm đầu: x + y = 36. Đếm chân: 2x + 4y = 100.', en: 'Let x be the number of hens and y the number of dogs. Heads give x + y = 36, legs give 2x + 4y = 100.' } },
            { svg: figLegs, alt: { vi: 'Thanh 100 chân chia thành 72 (36 con, mỗi con 2 chân) và 28 chân thêm. 2x + 2y = 72, 2y = 28, y = 14.', en: 'A bar of 100 legs split into 72 (36 animals with 2 legs each) and 28 extra legs. 2x + 2y = 72, 2y = 28, y = 14.' },
              text: { vi: 'Nếu mỗi con chỉ đứng 2 chân thì có 2x + 2y = 72 chân. Phần thừa 2y = 28, nên y = 14.', en: 'If every animal stood on 2 legs there would be 2x + 2y = 72 legs. The extra 2y = 28, so y = 14.' } },
            { svg: figAnimals, alt: { vi: '22 con gà và 14 con chó. Kiểm tra: 22 · 2 + 14 · 4 = 44 + 56 = 100.', en: '22 hens and 14 dogs. Check: 22 · 2 + 14 · 4 = 44 + 56 = 100.' },
              text: { vi: 'Vậy x = 36 − 14 = 22. Có 22 gà và 14 chó, và số chân đúng bằng 100.', en: 'So x = 36 − 14 = 22. There are 22 hens and 14 dogs, and the legs add up to exactly 100.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** hệ nào cũng có đúng một nghiệm. Hệ x + y = 3 và x + y = 5 vô nghiệm (hai đường song song). Hệ x + y = 3 và 2x + 2y = 6 có vô số nghiệm (trùng nhau).', en: '**Myth:** every system has exactly one solution. x + y = 3 and x + y = 5 has none: the lines are parallel. x + y = 3 and 2x + 2y = 6 has infinitely many: the lines are the same.' } },
          { type: 'callout', kind: 'tip', text: { vi: 'Giải xong, con thế cặp (x; y) vào **cả hai** phương trình ban đầu. Đúng cả hai mới là nghiệm của hệ.', en: 'When you finish, put the pair (x, y) into **both** original equations. Only if both are true is it the solution of the system.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Hệ hai phương trình. Bốn ô: một phương trình ax + by = c là một đường thẳng; nghiệm của hệ là giao điểm (3; 1); phương pháp thế: x = y + 1 thế vào 2(y + 1) + 3y = 12; phương pháp cộng đại số: x + y = 4 cộng x − y = 2 được 2x = 6. Dưới cùng: cắt nhau 1 nghiệm, song song 0 nghiệm, trùng nhau vô số nghiệm.', en: 'Map: Linear systems in the middle. Four boxes: one equation ax + by = c is a straight line; the solution of the system is the crossing point (3, 1); substitution: x = y + 1 put into 2(y + 1) + 3y = 12; elimination: x + y = 4 plus x − y = 2 gives 2x = 6. At the bottom: crossing 1 solution, parallel 0, the same line infinitely many.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: kpLine, alt: { vi: 'Đường thẳng x + y = 4 qua các điểm (0; 4), (1; 3), (2; 2), (3; 1), (4; 0).', en: 'The line x + y = 4 through (0, 4), (1, 3), (2, 2), (3, 1), (4, 0).' },
            text: { vi: 'Mỗi nghiệm là một cặp (x; y); tập nghiệm là một đường thẳng.', en: 'Each solution is a pair (x, y); together they form a line.' } },
          { svg: kpCross, alt: { vi: 'Hai đường x + y = 4 và x − y = 2 cắt nhau tại (3; 1).', en: 'The lines x + y = 4 and x − y = 2 cross at (3, 1).' },
            text: { vi: 'Nghiệm của hệ là giao điểm của hai đường thẳng.', en: 'The solution of the system is where the two lines cross.' } },
          { svg: kpSubst, alt: { vi: 'Cân thăng bằng: ba hộp x bằng 9. y = 2x, x + 2x = 9, x = 3, y = 6.', en: 'A level balance: three boxes x balance 9. y = 2x, x + 2x = 9, x = 3, y = 6.' },
            text: { vi: 'Phương pháp thế: rút một ẩn, thế vào phương trình kia, nhớ đặt ngoặc.', en: 'Substitution: write one unknown in terms of the other, put it in, keep brackets.' } },
          { svg: kpElim, alt: { vi: 'x + y = 4 cộng x − y = 2: y và −y mất, còn 2x = 6; x = 3, y = 1.', en: 'x + y = 4 plus x − y = 2: y and −y cancel, 2x = 6 is left; x = 3, y = 1.' },
            text: { vi: 'Phương pháp cộng: làm hệ số một ẩn đối nhau rồi cộng.', en: 'Elimination: make one unknown\'s coefficients opposite, then add.' } },
          { svg: kpCases, alt: { vi: 'Ba trường hợp: cắt nhau 1 nghiệm, song song vô nghiệm, trùng nhau vô số nghiệm.', en: 'Three cases: crossing 1 solution, parallel none, the same line infinitely many.' },
            text: { vi: 'Cắt nhau: một nghiệm. Song song: vô nghiệm. Trùng nhau: vô số nghiệm.', en: 'Crossing: one solution. Parallel: none. The same line: infinitely many.' } }
        ],
        links: [
          { lesson: 'm8-polynomials', note: { vi: 'Ở lớp 8 con đã cộng các đơn thức đồng dạng. Phương pháp cộng đại số làm đúng việc ấy: 3y + (−3y) = 0 nên ẩn y biến mất.', en: 'In grade 8 you added like terms. Elimination does exactly that: 3y + (−3y) = 0, so the unknown y disappears.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-bracket', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'An giải hệ x − y = 1 và 2x + 3y = 12. An rút x = y + 1, thế vào và viết 2y + 1 + 3y = 12. An sai ở đâu?', en: 'An solves x − y = 1 and 2x + 3y = 12. He writes x = y + 1, substitutes, and gets 2y + 1 + 3y = 12. Where is the mistake?' },
            options: [
              { text: { vi: 'Quên nhân 2 với 1, phải là 2y + 2', en: 'He forgot 2 times 1: it is 2y + 2' }, correct: true, feedback: { vi: 'Đúng rồi. 2x = 2(y + 1) = 2y + 2. Giải tiếp: 5y + 2 = 12, y = 2, x = 3.', en: 'Right. 2x = 2(y + 1) = 2y + 2. Then 5y + 2 = 12, y = 2, x = 3.' } },
              { text: { vi: 'Rút sai, phải là x = y − 1', en: 'Wrong rearranging: x = y - 1' }, feedback: { vi: 'Từ x − y = 1, chuyển −y sang vế phải thành +y nên x = y + 1 là đúng. Lỗi nằm ở bước nhân.', en: 'From x − y = 1, moving −y across gives +y, so x = y + 1 is right. The mistake is in the multiplying.' } },
              { text: { vi: 'Không sai, cứ giải tiếp là ra nghiệm', en: 'Nothing: keep going and it works' }, feedback: { vi: 'Giải tiếp sẽ ra 5y = 11, y = 11/5, không khớp với cả hai phương trình. Thử thế lại là thấy.', en: 'Going on gives 5y = 11, y = 11/5, which does not fit both equations. Check it and you will see.' } },
              { text: { vi: 'Phải thế vào x − y = 1 mới đúng', en: 'He should substitute into x - y = 1' }, feedback: { vi: 'Thế ngược vào chính phương trình vừa rút chỉ ra 1 = 1, không tìm được gì. Phải thế vào phương trình kia.', en: 'Putting it back into the same equation only gives 1 = 1 and finds nothing. It must go into the other equation.' } }
            ],
            explain: { vi: 'Khi thế một biểu thức, con đặt biểu thức đó trong ngoặc rồi nhân phân phối: 2(y + 1) = 2y + 2.', en: 'When you substitute an expression, put it in brackets and multiply out: 2(y + 1) = 2y + 2.' } },

          { id: 'p-pair', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đâu là một nghiệm của phương trình 2x + y = 7?', en: 'Which is a solution of the equation 2x + y = 7?' },
            options: [
              { text: { vi: '(3; 1)', en: '(3, 1)' }, correct: true, feedback: { vi: 'Chính xác. Với x = 3, y = 1: 2 · 3 + 1 = 7.', en: 'Right. With x = 3, y = 1: 2 · 3 + 1 = 7.' } },
              { text: { vi: '(1; 3)', en: '(1, 3)' }, feedback: { vi: 'Số đứng trước là x, số sau là y. (1; 3) cho 2 · 1 + 3 = 5, khác 7.', en: 'The first number is x, the second is y. (1, 3) gives 2 · 1 + 3 = 5, not 7.' } },
              { text: { vi: 'x = 3', en: 'x = 3' }, feedback: { vi: 'Một số thôi thì chưa đủ. Nghiệm phải là một cặp (x; y); với x = 3 còn cần y = 1.', en: 'One number is not enough. A solution is a pair (x, y); with x = 3 you also need y = 1.' } },
              { text: { vi: '(2; 2)', en: '(2, 2)' }, feedback: { vi: '2 · 2 + 2 = 6, khác 7, nên điểm (2; 2) nằm ngoài đường thẳng.', en: '2 · 2 + 2 = 6, not 7, so the point (2, 2) is off the line.' } }
            ],
            explain: { vi: 'Nghiệm của phương trình hai ẩn là một cặp số theo thứ tự (x; y). Thế vào thấy đúng mới là nghiệm.', en: 'A solution of an equation in two unknowns is an ordered pair (x, y). It counts only if it makes the equation true.' } },

          { id: 'p-change-c', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hệ x + y = 4 và x − y = 2 có nghiệm (3; 1). Nếu đổi phương trình thứ hai thành x + y = 6 thì hệ mới có bao nhiêu nghiệm?', en: 'The system x + y = 4 and x − y = 2 has the solution (3, 1). If the second equation becomes x + y = 6, how many solutions does the new system have?' },
            options: [
              { text: { vi: 'Không có, vì hai đường song song', en: 'None: the lines are parallel' }, correct: true, feedback: { vi: 'Đúng thế. Hai vế trái giống nhau mà vế phải 4 và 6 khác nhau. Tổng x + y không thể vừa bằng 4 vừa bằng 6.', en: 'Right. Same left side, different right sides 4 and 6. The sum x + y cannot be 4 and 6 at once.' } },
              { text: { vi: 'Vẫn là (3; 1), vì x không đổi', en: 'Still (3, 1), because x did not change' }, feedback: { vi: 'Thế thử: 3 + 1 = 4, khác 6. Đổi một phương trình là đổi một đường, nên nghiệm cũ không còn.', en: 'Check: 3 + 1 = 4, not 6. Changing an equation changes a line, so the old solution is gone.' } },
              { text: { vi: 'Vô số, vì vế trái giống hệt nhau', en: 'Infinitely many: the left sides match' }, feedback: { vi: 'Trùng nhau cần giống cả vế phải. Ở đây 4 và 6 khác nhau, nên hai đường song song.', en: 'For the same line the right sides must match too. Here 4 and 6 differ, so the lines are parallel.' } },
              { text: { vi: 'Một nghiệm, là (3; 3)', en: 'One: (3, 3)' }, feedback: { vi: '3 + 3 = 6 đúng với phương trình mới nhưng 3 + 3 ≠ 4. Không có cặp nào đúng cả hai.', en: '3 + 3 = 6 fits the new equation, but 3 + 3 is not 4. No pair fits both.' } }
            ],
            explain: { vi: 'Hai phương trình có vế trái tỉ lệ mà vế phải không cùng tỉ lệ thì hai đường song song, hệ vô nghiệm.', en: 'If the left sides are in proportion but the right sides are not, the lines are parallel and the system has no solution.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi hệ vào đúng ô theo số nghiệm.', en: 'Sort each system by its number of solutions.' },
            buckets: [
              { id: 'one', label: { vi: 'Một nghiệm', en: 'One solution' } },
              { id: 'none', label: { vi: 'Vô nghiệm', en: 'No solution' } },
              { id: 'many', label: { vi: 'Vô số nghiệm', en: 'Infinitely many' } }
            ],
            items: [
              { text: { vi: 'x + y = 2 và x − y = 0', en: 'x + y = 2 and x − y = 0' }, bucket: 'one', feedback: { vi: 'Cộng lại được 2x = 2, nên x = 1, y = 1. Hai đường cắt nhau.', en: 'Adding gives 2x = 2, so x = 1, y = 1. The lines cross.' } },
              { text: { vi: 'x = 1 và y = 3', en: 'x = 1 and y = 3' }, bucket: 'one', feedback: { vi: 'Một đường thẳng đứng và một đường nằm ngang cắt nhau tại (1; 3).', en: 'A vertical line and a horizontal line cross at (1, 3).' } },
              { text: { vi: 'x + y = 2 và x + y = 5', en: 'x + y = 2 and x + y = 5' }, bucket: 'none', feedback: { vi: 'Cùng vế trái mà vế phải khác nhau nên hai đường song song.', en: 'Same left side, different right sides: parallel lines.' } },
              { text: { vi: 'y = 2x và y = 2x + 1', en: 'y = 2x and y = 2x + 1' }, bucket: 'none', feedback: { vi: 'y không thể vừa bằng 2x vừa bằng 2x + 1. Hai đường song song.', en: 'y cannot equal both 2x and 2x + 1. The lines are parallel.' } },
              { text: { vi: 'x + y = 2 và 3x + 3y = 6', en: 'x + y = 2 and 3x + 3y = 6' }, bucket: 'many', feedback: { vi: 'Chia phương trình sau cho 3 được đúng x + y = 2, cùng là một đường thẳng.', en: 'Divide the second by 3 and you get x + y = 2 again: one line.' } },
              { text: { vi: 'x − y = 1 và 2x − 2y = 2', en: 'x − y = 1 and 2x − 2y = 2' }, bucket: 'many', feedback: { vi: 'Phương trình sau gấp đôi phương trình đầu, cả hai vế. Hai đường trùng nhau.', en: 'The second is the first doubled, both sides. The lines are the same.' } }
            ],
            explain: { vi: 'Cắt nhau: một nghiệm. Song song (vế trái tỉ lệ, vế phải không): vô nghiệm. Trùng nhau (tỉ lệ cả hai vế): vô số nghiệm.', en: 'Crossing: one solution. Parallel (left sides in proportion, right sides not): none. Same line (both sides in proportion): infinitely many.' } },

          { id: 'p-read', type: 'mcq', kind: 'predict',
            figure: { svg: figRead, alt: { vi: 'Lưới toạ độ: đường xanh 2x + y = 5 và đường cam x − y = 1 cắt nhau tại một điểm đen.', en: 'A coordinate grid: the blue line 2x + y = 5 and the orange line x − y = 1 cross at a black point.' } },
            prompt: { vi: 'Nhìn hình, nghiệm của hệ 2x + y = 5 và x − y = 1 là cặp nào?', en: 'From the picture, what is the solution of the system 2x + y = 5 and x − y = 1?' },
            options: [
              { text: { vi: '(2; 1)', en: '(2, 1)' }, correct: true, feedback: { vi: 'Đúng rồi. Kiểm tra: 2 · 2 + 1 = 5 và 2 − 1 = 1, cả hai đều đúng.', en: 'Right. Check: 2 · 2 + 1 = 5 and 2 − 1 = 1, both true.' } },
              { text: { vi: '(1; 2)', en: '(1, 2)' }, feedback: { vi: 'Con đọc ngược thứ tự. Hoành độ x đọc trên trục ngang trước, tung độ y sau.', en: 'You swapped the order. Read x on the horizontal axis first, then y.' } },
              { text: { vi: '(0; 5)', en: '(0, 5)' }, feedback: { vi: 'Điểm (0; 5) chỉ nằm trên đường xanh. Vì 0 − 5 = −5 khác 1 nên điểm này không thuộc đường cam.', en: '(0, 5) is only on the blue line. 0 − 5 = −5, not 1, so it is not on the orange line.' } },
              { text: { vi: '(1; 0)', en: '(1, 0)' }, feedback: { vi: 'Điểm (1; 0) chỉ nằm trên đường cam vì 2 · 1 + 0 = 2, khác 5.', en: '(1, 0) is only on the orange line: 2 · 1 + 0 = 2, not 5.' } }
            ],
            explain: { vi: 'Nghiệm của hệ phải nằm trên cả hai đường. Đọc toạ độ giao điểm rồi thế vào cả hai phương trình để chắc chắn.', en: 'The solution must lie on both lines. Read the crossing point, then check it in both equations.' } },

          { id: 'p-cancel', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình cộng ngay hai phương trình 2x + 3y = 13 và x + 2y = 8, được 3x + 5y = 21 rồi bế tắc. Vì sao?', en: 'Binh adds 2x + 3y = 13 and x + 2y = 8 straight away, gets 3x + 5y = 21 and is stuck. Why?' },
            options: [
              { text: { vi: 'Hệ số chưa đối nhau nên chưa ẩn nào mất', en: 'No coefficients were opposite, so nothing cancelled' }, correct: true, feedback: { vi: 'Đúng thế. Phải nhân trước, ví dụ nhân (2) với −2 để có −2x đối với 2x, rồi mới cộng.', en: 'Right. Multiply first, for example (2) by −2 to get −2x against 2x, and then add.' } },
              { text: { vi: 'Hệ này vô nghiệm nên không giải được', en: 'The system has no solution' }, feedback: { vi: 'Hệ vẫn có nghiệm (2; 3) vì 4 + 9 = 13 và 2 + 6 = 8. Bế tắc là do cách cộng, không phải do hệ.', en: 'It has the solution (2, 3): 4 + 9 = 13 and 2 + 6 = 8. The trouble is the way of adding, not the system.' } },
              { text: { vi: 'Phải trừ chứ không bao giờ được cộng', en: 'You must subtract, never add' }, feedback: { vi: 'Trừ ngay cũng ra x + y = 5, vẫn hai ẩn. Cộng hay trừ đều được, miễn hệ số của một ẩn triệt tiêu.', en: 'Subtracting straight away gives x + y = 5, still two unknowns. Adding or subtracting both work once one unknown cancels.' } },
              { text: { vi: 'Cộng sai, đúng ra phải là 3x + 5y = 5', en: 'He added wrongly: it is 3x + 5y = 5' }, feedback: { vi: 'Bình cộng đúng rồi, 13 + 8 = 21. Chỉ là cộng như thế chưa khử được ẩn nào.', en: 'Binh\'s adding is correct: 13 + 8 = 21. It just does not remove any unknown.' } }
            ],
            explain: { vi: 'Cộng đại số chỉ có ích khi hệ số của một ẩn là hai số đối nhau. Chưa đối thì nhân trước.', en: 'Elimination only helps when one unknown has opposite coefficients. If not, multiply first.' } },

          { id: 'p-find-y', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giải hệ x + 2y = 7 và 3x − 2y = 5. Giá trị của y là bao nhiêu?', en: 'Solve the system x + 2y = 7 and 3x − 2y = 5. What is y?' },
            answer: 2, tolerance: 0,
            commonErrors: [
              { value: 3, feedback: { vi: '3 là giá trị của x. Con dừng sớm quá, còn phải thế x = 3 vào x + 2y = 7 để tìm y.', en: '3 is the value of x. You stopped too early: put x = 3 into x + 2y = 7 to find y.' } },
              { value: 4, feedback: { vi: '4 là giá trị của 2y. Con chia cho 2 sẽ được y = 2.', en: '4 is 2y. Divide by 2: y = 2.' } },
              { value: 5, feedback: { vi: '5 là vế phải của phương trình thứ hai. Tìm được x = 3 rồi thế vào phương trình đầu để tính y.', en: '5 is the right-hand side of the second equation. Find x = 3, then use it in the first equation to find y.' } }
            ],
            wrongFeedback: { vi: 'Cộng hai phương trình thì 2y và −2y mất, còn 4x = 12 nên x = 3. Thế vào x + 2y = 7 để tìm y.', en: 'Add the equations: 2y and −2y cancel, 4x = 12, x = 3. Put it into x + 2y = 7 to find y.' },
            explain: { vi: '4x = 12 nên x = 3; 3 + 2y = 7 nên y = 2. Nghiệm (3; 2).', en: '4x = 12, so x = 3; 3 + 2y = 7, so y = 2. Solution (3, 2).' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các bước giải hệ 2x + 3y = 13 và x + 2y = 8 bằng phương pháp cộng đại số.', en: 'Put in order the steps for solving 2x + 3y = 13 and x + 2y = 8 by elimination.' },
            items: [
              { text: { vi: 'Nhân (2) với −2: −2x − 4y = −16', en: 'Multiply (2) by −2: −2x − 4y = −16' } },
              { text: { vi: 'Cộng với (1): −y = −3, nên y = 3', en: 'Add to (1): −y = −3, so y = 3' } },
              { text: { vi: 'Thế y = 3 vào (2): x + 6 = 8, x = 2', en: 'Put y = 3 into (2): x + 6 = 8, x = 2' } },
              { text: { vi: 'Kiểm tra (2; 3): 4 + 9 = 13 và 2 + 6 = 8', en: 'Check (2, 3): 4 + 9 = 13 and 2 + 6 = 8' } }
            ],
            wrongFeedback: { vi: 'Phải làm hệ số của x đối nhau trước, rồi mới cộng. Có một ẩn rồi mới thế ngược để tìm ẩn kia, cuối cùng kiểm tra.', en: 'First make the x coefficients opposite, then add. Once one unknown is known, substitute back for the other, and check at the end.' },
            explain: { vi: 'Nhân, cộng, tìm một ẩn, thế ngược tìm ẩn kia, kiểm tra cả hai phương trình.', en: 'Multiply, add, find one unknown, substitute back for the other, check both equations.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Bài toán có hai số chưa biết và hai thông tin thì thường lập được hệ hai phương trình: vé xem phim, chuồng gà, tiền mua đồ dùng học tập.', en: 'A problem with two unknown numbers and two facts can often be turned into a system: cinema tickets, animals in a pen, school supplies.' },
        figure: { svg: figTickets, alt: { vi: 'Vé người lớn 60 nghìn đồng, vé trẻ em 40 nghìn đồng. Mua 9 vé hết 440 nghìn đồng. Hệ x + y = 9 và 60x + 40y = 440.', en: 'Adult ticket 60 thousand dong, child ticket 40 thousand dong. 9 tickets cost 440 thousand dong. System x + y = 9 and 60x + 40y = 440.' } },
        questions: [
          { id: 'a-tickets', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối bài toán lời văn lớp 8 với hệ hai phương trình bậc nhất lớp 9\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hai ẩn: x (lớn), y (bé)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Two unknowns: x, y</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">x + y = 9</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Tổng số vé = 9</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Total tickets = 9</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Hệ phương trình</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Linear system</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">60x + 40y = 440</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Khử một ẩn để tìm x, y</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Eliminate one unknown</text></g></svg>", alt: {"vi":"Hai dữ kiện về số vé và tổng tiền tạo thành hệ hai phương trình bậc nhất hai ẩn.","en":"Two facts about ticket count and total cost form a linear system in two unknowns."} },
            prompt: { vi: 'Nhà con mua 9 vé xem phim hết 440 nghìn đồng. Vé người lớn giá 60 nghìn, vé trẻ em giá 40 nghìn. Có bao nhiêu vé trẻ em?', en: 'Your family buys 9 cinema tickets for 440 thousand dong. An adult ticket costs 60 thousand, a child ticket 40 thousand. How many child tickets are there?' },
            answer: 5, tolerance: 0, unit: { vi: 'vé', en: 'tickets' },
            commonErrors: [
              { value: 4, feedback: { vi: '4 là số vé người lớn (x). Đề hỏi số vé trẻ em: y = 9 − 4 = 5.', en: '4 is the number of adult tickets (x). The question asks for child tickets: y = 9 − 4 = 5.' } },
              { value: 9, feedback: { vi: '9 là tổng số vé. Lập hệ x + y = 9 và 60x + 40y = 440 rồi giải.', en: '9 is the total number of tickets. Set up x + y = 9 and 60x + 40y = 440, then solve.' } }
            ],
            wrongFeedback: { vi: 'Gọi x vé người lớn, y vé trẻ em: x + y = 9 và 60x + 40y = 440. Nhân phương trình đầu với 40 rồi trừ.', en: 'Let x be adult tickets and y child tickets: x + y = 9 and 60x + 40y = 440. Multiply the first by 40 and subtract.' },
            explain: { vi: '60x + 40y − 40(x + y) = 440 − 360, nên 20x = 80, x = 4, y = 5. Kiểm tra: 240 + 200 = 440.', en: '60x + 40y − 40(x + y) = 440 − 360, so 20x = 80, x = 4, y = 5. Check: 240 + 200 = 440.' } },

          { id: 'a-rabbits', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vườn có gà và thỏ, tất cả 20 con và 56 chân. Gọi x là số gà, y là số thỏ. Hệ nào đúng?', en: 'A yard has hens and rabbits: 20 animals and 56 legs. Let x be the hens and y the rabbits. Which system is right?' },
            options: [
              { text: { vi: 'x + y = 20 và 2x + 4y = 56', en: 'x + y = 20 and 2x + 4y = 56' }, correct: true, feedback: { vi: 'Đúng rồi. Đếm con được x + y = 20; gà 2 chân, thỏ 4 chân nên 2x + 4y = 56. Giải ra 12 gà, 8 thỏ.', en: 'Right. Counting animals gives x + y = 20; hens have 2 legs and rabbits 4, so 2x + 4y = 56. That gives 12 hens, 8 rabbits.' } },
              { text: { vi: 'x + y = 56 và 2x + 4y = 20', en: 'x + y = 56 and 2x + 4y = 20' }, feedback: { vi: 'Con đổi chỗ hai số rồi. x + y đếm số con (20), còn số chân (56) mới là 2x + 4y.', en: 'You swapped the numbers. x + y counts animals (20); the legs (56) are 2x + 4y.' } },
              { text: { vi: 'x + y = 20 và 4x + 2y = 56', en: 'x + y = 20 and 4x + 2y = 56' }, feedback: { vi: 'x là số gà, mỗi con gà chỉ có 2 chân, nên phải là 2x. Thỏ mới có 4 chân.', en: 'x is the hens, and a hen has only 2 legs, so it is 2x. Rabbits have 4.' } },
              { text: { vi: 'x + y = 20 và x + 4y = 56', en: 'x + y = 20 and x + 4y = 56' }, feedback: { vi: 'Mỗi con gà có 2 chân nên số chân gà là 2x, không phải x.', en: 'Each hen has 2 legs, so the hens\' legs are 2x, not x.' } }
            ],
            explain: { vi: 'Mỗi thông tin cho một phương trình: đếm con cho x + y, đếm chân thì nhân với số chân mỗi con.', en: 'Each fact gives one equation: counting animals gives x + y; counting legs multiplies by the legs of each animal.' } },

          { id: 'a-shop', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mua 2 cái bút và 3 quyển vở hết 34 nghìn đồng. Mua 1 cái bút và 1 quyển vở hết 14 nghìn đồng. Một quyển vở giá bao nhiêu nghìn đồng?', en: '2 pens and 3 notebooks cost 34 thousand dong. 1 pen and 1 notebook cost 14 thousand dong. How many thousand dong is one notebook?' },
            answer: 6, tolerance: 0, unit: { vi: 'nghìn đồng', en: 'thousand dong' },
            commonErrors: [
              { value: 8, feedback: { vi: '8 nghìn là giá một cái bút. Đề hỏi giá quyển vở: 14 − 8 = 6.', en: '8 thousand is the price of a pen. The question asks for the notebook: 14 − 8 = 6.' } },
              { value: 20, feedback: { vi: '34 − 14 = 20 là giá của 1 bút và 2 vở, chưa phải giá một quyển vở.', en: '34 − 14 = 20 is the price of 1 pen and 2 notebooks, not one notebook.' } }
            ],
            wrongFeedback: { vi: 'Gọi x là giá bút, y là giá vở: 2x + 3y = 34 và x + y = 14. Nhân phương trình sau với 2 rồi trừ.', en: 'Let x be the pen price and y the notebook price: 2x + 3y = 34 and x + y = 14. Multiply the second by 2 and subtract.' },
            explain: { vi: '(2x + 3y) − 2(x + y) = 34 − 28, nên y = 6, x = 8. Kiểm tra: 16 + 18 = 34.', en: '(2x + 3y) − 2(x + y) = 34 − 28, so y = 6, x = 8. Check: 16 + 18 = 34.' } },

          { id: 'm9-ls-apply-two-clubs', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'CLB cờ A thu 10 nghìn đồng (minh hoạ) phí vào cộng 5 nghìn mỗi buổi; CLB B thu 20 nghìn cộng 3 nghìn mỗi buổi. Đi mấy buổi thì hai bên bằng nhau?', en: 'Chess club A charges 10k VND (illustrative) entry plus 5k per session; club B charges 20k plus 3k per session. After how many sessions do both cost the same?' },
            figure: { svg: picTwoClubsQ, alt: { vi: 'Đồ thị (trục ngang không vạch chia, không theo tỉ lệ) gồm hai đường thẳng biểu diễn tổng phí CLB A từ 10 nghìn và CLB B từ 20 nghìn, cắt nhau tại điểm gắn dấu hỏi.', en: 'Graph (no ticks or scale on the horizontal axis) of two cost lines starting at 10k (Club A) and 20k (Club B), intersecting at a point marked with a question mark.' } },
            options: [
              { text: { vi: '5 buổi', en: '5 sessions' }, correct: true, feedback: { vi: 'Đúng! Giải hệ y = 10 + 5x và y = 20 + 3x được 2x = 10, suy ra x = 5 buổi (cả hai đều 35 nghìn đồng).', en: 'Right! Solving y = 10 + 5x and y = 20 + 3x gives 2x = 10, so x = 5 sessions (both cost 35k VND).' } },
              { text: { vi: '2 buổi', en: '2 sessions' }, feedback: { vi: 'Con chia 10 cho 5 mà quên B cũng thu thêm 3 nghìn mỗi buổi. Mỗi buổi A chỉ đắt hơn 2 nghìn, nên cần 10 : 2 = 5 buổi.', en: 'You divided 10 by 5 and forgot that B also adds 3k per session. Each session A costs only 2k more, so it takes 10 / 2 = 5 sessions.' } },
              { text: { vi: '35 buổi', en: '35 sessions' }, feedback: { vi: '35 nghìn đồng là tổng số tiền (y) khi hai bên bằng nhau, không phải số buổi (x). Số buổi là x = 5.', en: '35k VND is the equal total cost (y), not the number of sessions (x). The session count is x = 5.' } }
            ],
            explain: { vi: 'Hai bên bằng nhau tại giao điểm của y = 10 + 5x và y = 20 + 3x: 10 + 5x = 20 + 3x ⇔ 2x = 10 ⇔ x = 5 buổi (35 nghìn đồng).', en: 'Both match at the intersection of y = 10 + 5x and y = 20 + 3x: 2x = 10, so x = 5 sessions (35k VND).' } }
        ],
        mission: { vi: 'Con nghĩ hai số bí mật, ví dụ 7 và 3, rồi chỉ nói cho bố mẹ tổng (10) và hiệu (4) của chúng. Bố mẹ lập hệ x + y = 10, x − y = 4 và giải bằng phép cộng. Sau đó đổi vai. Thử thêm: nếu con chỉ nói "tổng là 10, gấp đôi tổng là 20" thì bố mẹ có đoán được không? Vì sao?', en: 'Think of two secret numbers, say 7 and 3, and tell your parents only their sum (10) and difference (4). They set up x + y = 10, x − y = 4 and solve it by adding. Then swap roles. Extra: if you only say "the sum is 10, and double the sum is 20", can they find the numbers? Why?' }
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
