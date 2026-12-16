/* [Qoder-dot11] m8-linear-eq - Phương trình bậc nhất một ẩn (Toán 8 KNTT, Chương VII Bài 25).
 * Text and figures are original; the scan (in 27-32 + Luyện tập chung VD1 in 37) sets scope, rule wording and order only.
 * Picture language comes from the balance widget model: KL.widgets['m8-linear-eq/balance'].model
 *   chip    : one term of one side (M.chip) - blue = contains x, yellow = number, red outline = negative coefficient
 *   balance : beam tilted by (value of left side - value of right side) at the chosen x; level exactly at a solution
 *   bars    : <rect class="bar" data-val=".."> / <line data-x|data-c> drawn to scale, so a test can re-measure them
 * Boundary: "Giải bài toán bằng cách lập phương trình" is Bài 26 (m8-word-problems) - no three-step method here.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-linear-eq/balance'].model, MINUS = M.MINUS;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function search(t) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t); }
  /** One formula line, identical in both languages (parts = [[text, color], ...]). */
  function F(x, y, parts, size, color, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  /** Bilingual label: Vietnamese on the line y, English smaller underneath (font >= 16 for Vietnamese). */
  function L(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: fill || INK }); }
  function tick(x, y, k) { k = k || 1; return '<path class="tk" d="M' + x + ',' + y + ' l' + 8 * k + ',' + 10 * k + ' l' + 16 * k + ',-' + 22 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 5 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 9 * k; return '<path class="cr" d="M' + x + ',' + y + ' l' + 2 * d + ',' + 2 * d + ' M' + (x + 2 * d) + ',' + y + ' l-' + 2 * d + ',' + 2 * d + '" stroke="' + RED + '" stroke-width="' + 5 * k + '" stroke-linecap="round"/>'; }
  function chipW(t, size) { return Math.round(M.formatTerm(t).length * size * 0.55) + 14; }
  /** A fraction over a drawn bar, centred on cx; the bar sits at barY. */
  function frac(cx, barY, top, bot, size, color) {
    var w = Math.max(top.length, bot.length) * size * 0.55 + 12;
    return '<line x1="' + r1(cx - w / 2) + '" y1="' + barY + '" x2="' + r1(cx + w / 2) + '" y2="' + barY + '" stroke="' + (color || INK) + '" stroke-width="3"/>' +
      F(cx, r1(barY - size * 0.45), top, size, color) + F(cx, r1(barY + size * 1.05), bot, size, color);
  }
  /** The chips of one side, stacked one per row downward from topY. bottom = lowest pixel used. */
  function pile(list, cx, topY, size, movedLast) {
    var s = '', y = topY, rowH = size + 20;
    list.forEach(function (t, i) {
      var w = chipW(t, size);
      s += M.chip(t, r1(cx - w / 2), r1(y), { size: size, w: w, moved: movedLast && i === list.length - 1 });
      y += rowH;
    });
    if (!list.length) return { svg: s + F(cx, topY + size * 2, '0', size, MUTED), bottom: topY + size * 2 + Math.round(size * 0.28) };
    return { svg: s, bottom: topY + list.length * rowH };
  }
  /** A balance: pivot (px,py), arm a, tilted by the difference of the two sides at x. */
  function balancePic(eq, x, px, py, a, size) {
    var v = M.both(eq, x), g = M.geom(v.diff, px, py, a), s = '';
    var pl = pile(eq.left, g.left.x, g.left.y + 22, size), pr = pile(eq.right, g.right.x, g.right.y + 22, size);
    var panY = Math.max(g.left.y, g.right.y) + 18, baseY = panY + 34;
    s += '<line x1="' + g.left.x + '" y1="' + g.left.y + '" x2="' + g.right.x + '" y2="' + g.right.y + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="' + px + '" y1="' + py + '" x2="' + px + '" y2="' + baseY + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<circle cx="' + px + '" cy="' + py + '" r="5" fill="' + INK + '"/>';
    s += '<line x1="' + r1(g.left.x - 42) + '" y1="' + r1(panY) + '" x2="' + r1(g.left.x + 42) + '" y2="' + r1(panY) + '" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<line x1="' + r1(g.right.x - 42) + '" y1="' + r1(panY) + '" x2="' + r1(g.right.x + 42) + '" y2="' + r1(panY) + '" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<rect x="' + r1(px - 26) + '" y="' + r1(baseY) + '" width="52" height="8" rx="4" fill="' + INK + '"/>';
    return { svg: s + pl.svg + pr.svg, left: g.left, right: g.right, deg: g.deg, panY: panY, baseY: baseY, diff: v.diff, values: v, bottom: Math.max(pl.bottom, pr.bottom, baseY + 8) };
  }

  /* ---------- hook: send 200 million, get 214 million back ---------- */
  var CAP = 200, INT = 14, TOT = 214, HX = 56, HW = 260;
  var W_CAP = r1(CAP / TOT * HW), W_INT = r1(INT / TOT * HW);
  var figHook = card(
    F(200, 30, '214 triệu đồng, cả vốn lẫn lãi', 18, INK) +
    '<line x1="' + HX + '" y1="46" x2="' + r1(HX + HW) + '" y2="46" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<line x1="200" y1="46" x2="200" y2="62" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect class="bar" data-val="200" x="' + HX + '" y="62" width="' + W_CAP + '" height="40" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect class="bar" data-val="14" x="' + r1(HX + W_CAP) + '" y="62" width="' + W_INT + '" height="40" rx="4" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(r1(HX + W_CAP / 2), 89, '200', 20, BLUE) + F(r1(HX + W_CAP + W_INT / 2), 122, '14', 18, ORANGE) +
    L(r1(HX + W_CAP / 2), 130, 'Tiền vốn gửi', 'Money deposited', 18, BLUE) +
    L(r1(HX + W_CAP + W_INT / 2 + 18), 154, 'Tiền lãi', 'Interest', 18, ORANGE) +
    F(200, 186, '200 + 14 = 214', 22) +
    L(200, 212, 'Lãi suất là bao nhiêu phần trăm?', 'What is the rate, in per cent?', 18, PURPLE), 240);

  /* ---------- chain A: the shape ax + b = 0 ---------- */
  var figParts = card(
    L(200, 30, 'Phương trình bậc nhất một ẩn', 'A linear equation in one unknown', 18, PURPLE) +
    F(200, 96, [['a', PURPLE], ['x', BLUE], [' + ', INK], ['b', AMBER], [' = 0', INK]], 34) +
    '<line x1="140" y1="106" x2="126" y2="124" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<line x1="176" y1="106" x2="190" y2="124" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<line x1="236" y1="106" x2="286" y2="124" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    L(112, 142, 'a: hệ số', 'coefficient', 18, PURPLE) +
    L(198, 142, 'x: ẩn', 'unknown', 18, BLUE) +
    L(306, 142, 'b: tự do', 'free term', 18, AMBER) +
    F(200, 190, 'a ≠ 0', 26, RED) +
    L(200, 216, 'a bằng 0 thì không còn là bậc nhất', 'If a = 0 it is no longer linear', 18, MUTED), 240);

  /* three of the five rows pass: 2x − 5 = 0, −x + 1 = 0, 5y + 2 = 0 */
  var LIN = [
    { eq: '2x − 5 = 0', ok: true }, { eq: MINUS + 'x + 1 = 0', ok: true }, { eq: 'x² + 2 = 0', ok: false },
    { eq: '0 · x + 7 = 0', ok: false }, { eq: '5y + 2 = 0', ok: true }
  ];
  var figWhich = (function () {
    var s = L(200, 26, 'Dòng nào là bậc nhất một ẩn?', 'Which rows are linear?', 18, PURPLE), y = 78;
    LIN.forEach(function (r) {
      s += '<rect class="row" data-ok="' + (r.ok ? 1 : 0) + '" x="92" y="' + (y - 26) + '" width="196" height="36" rx="9" fill="#ffffff" stroke="' + (r.ok ? GREEN : RED) + '" stroke-width="2.5"/>' +
        F(190, y, r.eq, 21, r.ok ? INK : RED);
      s += r.ok ? tick(302, y - 18, 0.9) : cross(302, y - 18, 0.9);
      y += 44;
    });
    return card(s, y - 8);
  })();
  /* the general recipe, shown on the balance: 4x + 10 = 0 has x = -5/2 */
  var figGen = (function () {
    var s = F(200, 26, 'ax + b = 0  →  x = −b : a', 22) + F(200, 54, '4x + 10 = 0  →  x = −5/2', 22, PURPLE);
    var b = balancePic({ left: [M.term(1, 1)], right: [M.term(-5 / 2, 0)] }, -5 / 2, 200, 92, 96, 18);
    return card(s + b.svg + F(200, b.bottom + 28, '4 · (−5/2) + 10 = 0', 19, GREEN), b.bottom + 38);
  })();

  /* ---------- chain B: a solution is what makes the two sides equal ---------- */
  var ROOT_EQ = { left: [M.term(4, 1), M.term(3, 0)], right: [M.term(1, 1), M.term(-3, 0)] };
  var ZERO_Y = 120, UNIT = 8;   // pixels; a column length is |value| * UNIT on both sides
  /** Two columns, one per side, standing on the zero line at x. */
  function valueBars(x) {
    var v = M.both(ROOT_EQ, x), s = '<line x1="40" y1="' + ZERO_Y + '" x2="360" y2="' + ZERO_Y + '" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
      F(30, ZERO_Y + 6, '0', 18, MUTED, 'end');
    [['Vế trái', 'Left side', 110, v.left, BLUE, '#dbeafe'], ['Vế phải', 'Right side', 290, v.right, AMBER, '#fef3c8']].forEach(function (c) {
      var h = Math.abs(c[3]) * UNIT, top = c[3] >= 0 ? r1(ZERO_Y - h) : ZERO_Y;
      s += '<rect class="bar" data-val="' + c[3] + '" x="' + (c[2] - 34) + '" y="' + top + '" width="68" height="' + r1(h) + '" rx="6" fill="' + c[5] + '" stroke="' + c[4] + '" stroke-width="2.5"/>' +
        F(c[2], c[3] >= 0 ? r1(top - 10) : r1(ZERO_Y + h + 20), String(c[3]).replace('-', MINUS), 21, c[4]) +
        L(c[2], 206, c[0], c[1], 18, c[4]);
    });
    return { svg: s + F(200, 84, 'x = ' + String(x).replace('-', MINUS), 22), values: v, diff: v.diff };
  }
  var figRootYes = (function () {
    var b = valueBars(-2);
    return card(F(200, 28, '4x + 3 = x − 3', 24) + F(200, 56, '−5 = −5', 22, GREEN) + tick(248, 50, 0.9) + b.svg +
      L(200, 254, 'Hai cột bằng nhau nên −2 là nghiệm', 'Equal columns, so −2 is a solution', 18, GREEN), 284);
  })();
  var figRootNo = (function () {
    var b = valueBars(1);
    return card(F(200, 28, '4x + 3 = x − 3', 24) + F(200, 56, '7 ≠ −2', 22, RED) + cross(248, 40, 0.9) + b.svg +
      L(200, 254, 'Hai cột khác nhau nên 1 không là nghiệm', 'Different columns, so 1 is not a solution', 18, RED), 284);
  })();
  /* the solution set of 4x + 3 = x − 3 is {-2}: one point on the line */
  var figLine = (function () {
    var X0 = 52, U = 33, y = 108;
    var s = F(200, 28, '4x + 3 = x − 3', 22) + F(200, 56, '3x = −6  →  x = −2', 22, PURPLE);
    s += '<line x1="' + (X0 - 16) + '" y1="' + y + '" x2="' + r1(X0 + 7 * U + 8) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>' +
      arrow(X0 + 7 * U + 4, y, X0 + 7 * U + 20, y, INK, 3);
    for (var k = -2; k <= 5; k++) {
      var px = r1(X0 + (k + 2) * U), hot = k === -2;
      s += '<line class="nt" data-x="' + k + '" x1="' + px + '" y1="' + (y - 7) + '" x2="' + px + '" y2="' + (y + 7) + '" stroke="' + (hot ? PURPLE : MUTED) + '" stroke-width="' + (hot ? 4 : 2) + '"/>' +
        F(px, y + 28, String(k).replace('-', MINUS), 18, hot ? PURPLE : MUTED);
    }
    s += '<circle class="root" data-x="-2" cx="' + X0 + '" cy="' + y + '" r="11" fill="' + PURPLE + '" stroke="#ffffff" stroke-width="3"/>';
    return card(s + F(X0, y - 22, '(−2)', 20, PURPLE) + L(200, 172, 'Tập nghiệm S = {−2}', 'Solution set S = {−2}', 18, PURPLE) +
      L(200, 212, 'Bậc nhất một ẩn có đúng một nghiệm', 'A linear equation has exactly one solution', 18, MUTED), 240);
  })();

  /* ---------- chain C: the two transformation rules ---------- */
  var BASE_EQ = M.PRESETS[0].eq;                     // 3x − 9 = 0, solution x = 3
  var figMove = (function () {
    var b = balancePic(BASE_EQ, 3, 200, 58, 96, 18);  // level at x = 3
    var after = M.transpose(BASE_EQ, 'left', 1);      // 3x = 9
    var extra = pile(after.eq.right, b.right.x, b.panY + 84, 18, true);
    return card(F(200, 26, '3x − 9 = 0', 24) + b.svg +
      arrow(126, 130, 280, b.panY + 100, PURPLE, 3.5) + extra.svg +
      F(200, 216, '3x = 9', 24, GREEN) +
      L(200, 242, 'Chuyển vế thì đổi dấu', 'Across the beam, the sign flips', 18, PURPLE), 268);
  })();
  var DOUBLE = M.scale({ left: [M.term(1, 1)], right: [M.term(3, 0)] }, 2).eq;   // 2x = 6
  var figScaleBoth = card(
    F(200, 26, 'x = 3  →  2x = 6', 20, BLUE) + balancePic(DOUBLE, 3, 200, 60, 96, 18).svg +
    F(200, 148, '2 · 3 = 6', 20, GREEN) +
    L(200, 174, 'Cả hai đĩa cùng nhân đôi', 'Both pans double together', 18, BLUE), 200);
  var HALF = { left: [M.term(2, 1)], right: [M.term(3, 0)] };   // only the left pan was doubled
  var figOneSide = card(
    F(200, 26, 'x = 3  →  2x = 3 ?', 20, RED) + balancePic(HALF, 3, 200, 60, 96, 18).svg +
    F(200, 156, '6 ≠ 3', 20, RED) +
    L(200, 182, 'Nhân một vế thì cân nghiêng', 'Doubling one side tips the scale', 18, RED), 208);

  /* ---------- chain D: four steps that clear the denominators ---------- */
  var FRAC_EQ = M.PRESETS[3].eq;                     // (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10
  var CLEARED = M.scale(FRAC_EQ, 10).eq;             // 5x + 5 − 4x + 6 = 3x − 1
  var figStep1 = card(
    F(200, 26, '(x + 1)/2 − (2x − 3)/5 = (3x − 1)/10', 18) +
    L(200, 52, 'Mẫu chung nhỏ nhất là 10', 'Least common denominator is 10', 18, PURPLE) +
    frac(84, 108, '5(x + 1)', '10', 18) + F(144, 108, MINUS, 20) + frac(206, 108, '2(2x − 3)', '10', 18) +
    F(276, 108, '=', 20) + frac(332, 108, '3x − 1', '10', 18) +
    L(200, 158, 'Bước 1: quy đồng mẫu hai vế', 'Step 1: both sides over 10', 18, BLUE), 190);
  var figStep2 = card(
    F(200, 26, '(x + 1)/2 − (2x − 3)/5 = (3x − 1)/10', 18) + arrow(200, 36, 200, 58, PURPLE, 3.5) +
    F(200, 84, '5(x + 1) − 2(2x − 3) = 3x − 1', 22, GREEN) +
    L(200, 112, 'Bước 2: nhân hai vế với 10 để khử mẫu', 'Step 2: multiply both sides by 10', 18, PURPLE) +
    F(96, 152, '10 : 2 = 5', 18, BLUE) + F(200, 152, '10 : 5 = 2', 18, BLUE) + F(304, 152, '10 : 10 = 1', 18, BLUE), 168);
  var figStep3 = card(
    F(200, 26, '5(x + 1) − 2(2x − 3) = 3x − 1', 22) + arrow(200, 36, 200, 58, PURPLE, 3.5) +
    F(200, 84, '5x + 5 − 4x + 6 = 3x − 1', 22, GREEN) +
    F(112, 120, '(−2) · (−3) = +6', 18, RED) +
    L(300, 120, 'Nhân cả hai hạng tử', 'Multiply both terms', 18, RED), 144);
  var SPLIT = { left: [M.term(5, 1), M.term(-4, 1), M.term(-3, 1)], right: [M.term(-1, 0), M.term(-5, 0), M.term(-6, 0)] };
  var figStep4 = (function () {
    var b = balancePic(SPLIT, 6, 200, 62, 96, 18);   // level: both sides are −12 at x = 6
    return card(F(200, 26, M.format(CLEARED), 20) + arrow(200, 34, 200, 52, PURPLE, 3) + b.svg +
      F(200, 216, MINUS + '2x = −12  →  x = 6', 22, GREEN) +
      L(200, 242, 'Hạng tử chứa x sang trái, số sang phải', 'x-terms left, numbers right', 18, BLUE), 268);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var boxes = [
      { x: 95, y: 50, vi: 'Nghiệm', en: 'Solution', f: 'S = {−2}', c: GREEN },
      { x: 305, y: 50, vi: 'Chuyển vế', en: 'Transpose', f: MINUS + '9 → +9', c: PURPLE },
      { x: 95, y: 210, vi: 'Nhân hai vế', en: 'Both sides', f: '×2 cả hai bên', c: BLUE },
      { x: 305, y: 210, vi: 'Khử mẫu', en: 'Clearing', f: '×10 hết mẫu', c: ORANGE }
    ];
    var s = '';
    boxes.forEach(function (n) {
      // ô cao 90 để dòng tiếng Anh dưới nhãn không chạm công thức
      s += '<line x1="200" y1="' + (n.y < 130 ? 100 : 158) + '" x2="' + n.x + '" y2="' + (n.y < 130 ? n.y + 45 : n.y - 45) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        '<rect x="' + (n.x - 75) + '" y="' + (n.y - 45) + '" width="150" height="90" rx="12" fill="#ffffff" stroke="' + n.c + '" stroke-width="2.5"/>' +
        L(n.x, n.y - 14, n.vi, n.en, 18, n.c) + F(n.x, n.y + 33, n.f, 18, INK);
    });
    return card(s + '<rect x="112" y="100" width="176" height="58" rx="14" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      F(200, 125, 'ax + b = 0', 22, PURPLE) + F(200, 149, '(a ≠ 0)', 18, MUTED), 260);
  })();

  /* ---------- apply pictures ---------- */
  var figMoney = card(
    L(200, 28, 'Lãi suất 7% một kỳ', 'A rate of 7% per term', 18, PURPLE) +
    '<rect class="bar" data-val="100" x="50" y="62" width="300" height="36" rx="6" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect class="bar" data-val="7" x="50" y="62" width="21" height="36" rx="6" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(200, 86, '100% là 200 triệu đồng', 18, INK) + F(60, 118, '7%', 18, ORANGE) +
    F(200, 148, '200 · 0,07 = 14', 22, GREEN) +
    L(200, 174, '7% là 7/100 = 0,07, không phải 7', '7% is 7/100 = 0.07, not 7', 18, RED), 200);
  var TAXI_EQ = { left: [M.term(10, 1), M.term(40, 0)], right: [M.term(290, 0)] };
  var figTaxi = (function () {
    var X0 = 40, U = 1.1, y = 82, wOpen = r1(40 * U), s = F(200, 26, M.format(TAXI_EQ), 22, BLUE) +
      L(200, 52, 'Mở cửa 40 nghìn, mỗi km 10 nghìn', 'Flag down 40k, each km 10k', 18, MUTED);
    s += '<rect class="bar" data-val="40" x="' + X0 + '" y="' + y + '" width="' + wOpen + '" height="34" rx="5" fill="#e0e7ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      F(r1(X0 + wOpen / 2), y + 24, '40', 18, PURPLE);
    for (var i = 0; i < 25; i++) {
      s += '<rect class="km" data-i="' + i + '" x="' + r1(X0 + wOpen + 4 + i * 10 * U) + '" y="' + y + '" width="' + r1(10 * U - 2) + '" height="34" rx="3" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="1.5"/>';
    }
    var endX = r1(X0 + wOpen + 4 + 25 * 10 * U - 2);
    return card(s + '<line x1="' + X0 + '" y1="' + (y + 44) + '" x2="' + endX + '" y2="' + (y + 44) + '" stroke="' + INK + '" stroke-width="2"/>' +
      F(200, y + 66, '290', 20) +
      F(200, y + 96, '25 đoạn bằng nhau, mỗi đoạn 10 nghìn', 18, BLUE) +
      L(200, y + 122, 'x = 25 thì 10 · 25 + 40 = 290', 'At x = 25 the meter reads 290', 18, GREEN), y + 150);
  })();
  /* C = (5/9)(F − 32): the two rulers share every position, so 45 °C and 113 °F stand on one line */
  var figTemp = (function () {
    var X0 = 56, U = 5.6, yC = 88, yF = 152;
    var s = F(200, 26, 'C = (5/9)(F − 32)', 22, BLUE) +
      L(96, 60, 'Nhiệt kế C', 'Celsius', 18, BLUE) +
      '<line x1="' + X0 + '" y1="' + yC + '" x2="' + r1(X0 + 50 * U) + '" y2="' + yC + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + X0 + '" y1="' + yF + '" x2="' + r1(X0 + 50 * U) + '" y2="' + yF + '" stroke="' + INK + '" stroke-width="3"/>';
    [0, 10, 20, 30, 40, 50].forEach(function (c) {
      var px = r1(X0 + c * U), f = Math.round(9 / 5 * c + 32);
      s += '<line class="tc" data-c="' + c + '" x1="' + px + '" y1="' + (yC - 7) + '" x2="' + px + '" y2="' + (yC + 7) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        F(px, yC + 26, String(c), 18, MUTED) +
        '<line class="tf" data-c="' + c + '" data-f="' + f + '" x1="' + px + '" y1="' + (yF - 7) + '" x2="' + px + '" y2="' + (yF + 7) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        F(px, yF + 26, String(f), 18, MUTED);
    });
    var mx = r1(X0 + 45 * U);
    s += '<line class="mark" data-c="45" data-f="113" x1="' + mx + '" y1="' + (yC - 26) + '" x2="' + mx + '" y2="' + (yF + 26) + '" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
      F(mx, yC - 34, '45', 20, PURPLE) + F(mx, yF + 51, '113', 20, PURPLE);
    return card(s + L(96, 206, 'Nhiệt kế F', 'Fahrenheit', 18, AMBER) +
      L(200, 256, 'Một điểm, hai số chỉ', 'One position, two readings', 18, MUTED), 284);
  })();

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
  /* practice what-if: 5x − 3 = 12 (x = 3) becomes 5x + 7 = 12; the new x is left as "?" */
  var picChangeTerm = card('<rect x="50" y="22" width="300" height="56" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    F(200, 58, '5x − 3 = 12  →  x = 3', 22, BLUE) +
    arrow(110, 88, 110, 132, ORANGE, 4) + L(236, 106, 'Đổi −3 thành +7', 'Change −3 to +7', 20, ORANGE) +
    '<rect x="50" y="142" width="300" height="56" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    F(200, 178, '5x + 7 = 12  →  x = ?', 22, ORANGE), 220);

  KL.registerLesson({
    id: 'm8-linear-eq',
    version: 5,
    minutes: 35,
    summary: q('Vì sao 3x − 9 = 0 cho x = 3? Con hiểu phương trình bậc nhất một ẩn, nghiệm là gì, hai quy tắc biến đổi và cách khử mẫu.',
      'Why does 3x − 9 = 0 give x = 3? Understand linear equations in one unknown, what a solution is, the two transformation rules and clearing denominators.'),

    terms: [
      { vi: 'phương trình bậc nhất một ẩn', en: 'linear equation in one unknown', note: q('phương trình ax + b = 0 với a, b là số cho trước và a ≠ 0', 'an equation ax + b = 0 with given numbers a, b and a ≠ 0') },
      { vi: 'ẩn số', en: 'unknown', note: q('chữ x (hoặc y, t) trong phương trình, là số phải tìm', 'the letter x (or y, t) in the equation, the number to be found') },
      { vi: 'hệ số của ẩn', en: 'coefficient of the unknown', note: q('trong ax + b = 0 thì a là hệ số của x và phải khác 0', 'in ax + b = 0 the number a is the coefficient of x and must differ from 0') },
      { vi: 'hạng tử tự do', en: 'free term', note: q('hạng tử không chứa ẩn, kí hiệu b', 'the term without the unknown, written b') },
      { vi: 'nghiệm của phương trình', en: 'solution of an equation', note: q('giá trị của x làm hai vế bằng nhau', 'the value of x that makes the two sides equal') },
      { vi: 'tập nghiệm', en: 'solution set', note: q('tập hợp S gồm mọi nghiệm; bậc nhất một ẩn có S = {x₀}', 'the set S of all solutions; a linear equation has S = {x0}') },
      { vi: 'hai vế của phương trình', en: 'the two sides of an equation', note: q('biểu thức bên trái dấu = và biểu thức bên phải dấu =', 'the expression left of = and the one right of =') },
      { vi: 'quy tắc chuyển vế', en: 'transpose rule', note: q('từ A + C = B suy ra A = B − C: chuyển hạng tử sang vế kia phải đổi dấu', 'from A + C = B we get A = B − C: a term crossing to the other side changes sign') },
      { vi: 'quy tắc nhân', en: 'multiplication rule', note: q('từ A = B và c ≠ 0 suy ra A · c = B · c, nhân hoặc chia cả hai vế cho cùng một số', 'from A = B and c ≠ 0 we get A · c = B · c: multiply or divide both sides by the same number') },
      { vi: 'phương trình có mẫu số', en: 'an equation with fractions', note: q('phương trình có hệ số là phân số, cần khử mẫu trước khi giải', 'an equation whose coefficients are fractions; clear the denominators first') },
      { vi: 'khử mẫu', en: 'clearing denominators', note: q('nhân cả hai vế với mẫu chung nhỏ nhất để không còn phân số', 'multiply both sides by the least common denominator so no fraction is left') },
      { vi: 'lãi suất', en: 'interest rate', note: q('lãi suất 7% nghĩa là 7/100 = 0,07; tiền lãi = tiền gửi × 0,07', 'a rate of 7% means 7/100 = 0.07; interest = deposit × 0.07') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biến đổi phương trình đưa về dạng bậc nhất ax + b = 0', en: 'Reduce equations to linear form ax + b = 0 and solve' },
        url: 'https://www.youtube.com/watch?v=yegkd6P9LUE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm phương trình bậc nhất một ẩn và cách giải', en: 'One-variable linear equations and how to solve them' },
        url: 'https://www.youtube.com/watch?v=_HVNoq3Z5Qo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết phương trình một ẩn và kiểm tra nghiệm', en: 'Identify one-variable equations and check solutions' },
        url: 'https://www.youtube.com/watch?v=nRLxiWQ__7k' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giải phương trình bậc nhất, một ẩn (tiếng Anh)', 'Solving linear equations in one variable (English)'), url: search('solving linear equations in one variable') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khử mẫu khi giải phương trình (tiếng Anh)', 'Clearing fractions when solving equations (English)'), url: search('clearing fractions solving linear equations') }
    ],

    steps: {
      hook: {
        scenario: q('Cô gửi tiết kiệm 200 triệu đồng, kỳ hạn một năm. Hết kỳ cô nhận về cả vốn lẫn lãi đúng 214 triệu đồng. Ngân hàng luôn nói lãi suất theo phần trăm của số tiền gửi.',
          'Grandma deposits 200 million dong for a one-year term. At the end she receives exactly 214 million, capital and interest together. The bank always quotes the rate as a per cent of the deposit.'),
        figure: { svg: figHook,
          alt: q('Thanh nằm ngang dài 260 ô chia hai phần: phần xanh rộng 243 ô ghi 200 (tiền vốn), phần cam rộng 17 ô ghi 14 (tiền lãi). Phía trên có ngoặc ôm cả thanh ghi 214 triệu đồng. Bên dưới ghi 200 + 14 = 214 rồi đến câu hỏi lãi suất.',
            'A horizontal bar 260 units wide split in two: the blue part 243 units reads 200 (the capital), the orange part 17 units reads 14 (the interest). A bracket above the whole bar reads 214 million dong. Below: 200 + 14 = 214 and then the question about the rate.') },
        prompt: q('Lãi suất một kỳ của cô là bao nhiêu phần trăm?', 'What is Grandma\'s rate for the term, in per cent?'),
        options: [
          { text: q('6%, vì 214 − 200 = 14 rồi làm tròn', '6%, since 214 − 200 = 14, then round it') },
          { text: q('7%, vì 14 : 200 = 0,07', '7%, since 14 : 200 = 0.07') },
          { text: q('14%, vì tiền lãi là 14 triệu', '14%, because the interest is 14 million') }
        ],
        answer: 1,
        reveal: q('Đáp án là 7%. Tiền lãi là 214 − 200 = 14 triệu, nên lãi suất là 14 : 200 = 0,07 = 7%. Nhiều người buột miệng: lãi 14 triệu thì phải là 14%!\nHôm nay con giải các phương trình như 3x − 9 = 0 và 14 = 200 · r, hiểu rõ nghiệm là gì và vì sao hạng tử được phép chuyển vế.',
          'The answer is 7%. The interest is 214 − 200 = 14 million, so the rate is 14 : 200 = 0.07 = 7%. Many people blurt out: 14 million interest must mean 14%!\nToday you will solve equations such as 3x − 9 = 0 and 14 = 200 · r, knowing what a solution is and why a term may cross to the other side.')
      },

      explore: {
        intro: q('Cân hai đĩa: mỗi đĩa là một vế, mỗi thẻ là một hạng tử. Chọn phương trình ở hàng "Phương trình", đổi số ở hàng "Giá trị của x" để xem đĩa nào nặng hơn. Muốn đưa một thẻ sang đĩa kia thì bấm vào thẻ rồi bấm nút chuyển vế.',
          'A two-pan balance: each pan is one side, each chip is one term. Pick an equation from the first button row, then change the number in the "Value of x" row to see which pan is heavier. To send a chip to the other pan, tap the chip and press the transpose button.'),
        widget: 'm8-linear-eq/balance',
        tasks: [
          { id: 'move-term', auto: true, text: q('Đưa hết thẻ chứa x về một đĩa, các thẻ số sang đĩa kia. Thẻ vừa chuyển thay đổi gì?', 'Move every x-chip to one pan and every number-chip to the other. What changed about a chip that just crossed?') },
          { id: 'scale-both', auto: true, text: q('Bấm x2 rồi :2, hoặc nút khử mẫu. Thanh cân thế nào sau mỗi lần bấm?', 'Press x2 then :2, or the clear-denominators button. How does the beam look after each press?') },
          { id: 'level-check', auto: true, text: q('Đổi giá trị của x cho đến khi thanh cân nằm ngang. Số nào làm cân bằng?', 'Change the value of x until the beam lies level. Which number balances it?') },
          { id: 'solve-x', auto: true, text: q('Làm sao đĩa trái chỉ còn thẻ x? Lúc đó phương trình viết thành gì?', 'How do you leave only the chip x on the left pan? What does the equation read then?') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Phương trình bậc nhất một ẩn là gì?', 'What is a linear equation in one unknown?'), items: [
            { svg: figParts, alt: q('Dòng chữ lớn "ax + b = 0": a màu tím, x màu xanh, b màu vàng. Ba mũi tên chỉ xuống ba nhãn "a: hệ số", "x: ẩn", "b: tự do". Bên dưới là dòng đỏ "a ≠ 0".',
              'The big line "ax + b = 0" with a in purple, x in blue and b in amber. Three leader lines point down to the labels for the coefficient, the unknown and the free term. Underneath, in red: "a ≠ 0".'),
              text: q('Phương trình có dạng ax + b = 0, với x là ẩn, a là hệ số, b là hạng tử tự do.',
                'It has the form ax + b = 0, with x the unknown, a the coefficient and b the free term.') },
            { svg: figWhich, alt: q('Năm hàng, mỗi hàng một phương trình trong khung: 2x − 5 = 0, −x + 1 = 0, x² + 2 = 0, 0 · x + 7 = 0, 5y + 2 = 0. Ba khung viền xanh có dấu tích, hai khung viền đỏ có dấu chéo.',
              'Five rows, one equation each in a frame: 2x − 5 = 0, −x + 1 = 0, x² + 2 = 0, 0 · x + 7 = 0, 5y + 2 = 0. Three frames have a green outline and a tick, two have a red outline and a cross.'),
              text: q('Ba dòng đạt có một ẩn, mũ là 1, hệ số khác 0; hai dòng rớt vì bậc hai hoặc hệ số 0.',
                'The three passing rows have one unknown, exponent 1 and a non-zero coefficient; the other two fail on degree two or a zero coefficient.') },
            { svg: figGen, alt: q('Trên cùng là ax + b = 0 → x = −b : a, dưới là 4x + 10 = 0 → x = −5/2. Cuối hình là cân ngang: đĩa trái thẻ x, đĩa phải thẻ −5/2.',
              'Top line ax + b = 0 → x = −b : a, then 4x + 10 = 0 → x = −5/2. At the bottom a level balance: chip x on the left pan, chip −5/2 on the right.'),
              text: q('Vì thế mỗi phương trình bậc nhất một ẩn có đúng một nghiệm, là x = −b : a.',
                'So every linear equation in one unknown has exactly one solution, namely x = −b : a.') }
          ] },
          { type: 'check', question: { id: 'c-form', type: 'mcq', skills: ['concept'],
            prompt: q('Phương trình nào là phương trình bậc nhất một ẩn?', 'Which equation is linear in one unknown?'),
            options: [
              { text: q('2x − 5 = 0', '2x − 5 = 0'), correct: true, feedback: q('Đúng: ẩn là x, hệ số 2 khác 0, hạng tử tự do −5.', 'Right: the unknown is x, the coefficient 2 is not 0, the free term is −5.') },
              { text: q('0 · x + 3 = 0', '0 · x + 3 = 0'), feedback: q('Hệ số của x bằng 0 nên ẩn biến mất, đây không phải bậc nhất một ẩn.', 'The coefficient of x is 0, so the unknown disappears; not linear in one unknown.') },
              { text: q('x² + 1 = 0', 'x² + 1 = 0'), feedback: q('Ẩn mang số mũ 2, tức là bậc hai chứ không phải bậc nhất.', 'The unknown carries exponent 2, so it is second degree.') },
              { text: q('x + y = 4', 'x + y = 4'), feedback: q('Xuất hiện hai ẩn x và y, bài này chỉ xét một ẩn.', 'Two unknowns appear, x and y; this lesson keeps to one.') }
            ],
            explain: q('Phải đủ ba điều: một ẩn, số mũ cao nhất của ẩn là 1, hệ số của ẩn khác 0.', 'Three things must hold: one unknown, its highest exponent is 1, its coefficient is not 0.'),
            variants: [
              { prompt: q('Phương trình nào KHÔNG phải bậc nhất một ẩn?', 'Which equation is NOT linear in one unknown?'), explain: q('x² − 4 = 0 có số mũ cao nhất là 2 nên rớt khỏi bậc nhất.', 'x² − 4 = 0 has highest exponent 2, so it leaves the linear family.'),
                options: [
                  { text: q('3x + 1 = 0', '3x + 1 = 0'), feedback: q('Cái này bậc nhất: hệ số 3 khác 0.', 'This one is linear: coefficient 3, not 0.') },
                  { text: q('x² − 4 = 0', 'x² − 4 = 0'), correct: true, feedback: q('Đúng, vì số mũ cao nhất của x là 2.', 'Yes, because the highest exponent of x is 2.') },
                  { text: q(MINUS + 'x + 6 = 0', MINUS + 'x + 6 = 0'), feedback: q('Hệ số −1 vẫn khác 0; dấu trừ không làm nó thành bậc hai.', 'Coefficient −1 is still fine; a minus sign is not degree two.') },
                  { text: q('5w − 2 = 0', '5w − 2 = 0'), feedback: q('Đổi tên ẩn thành w vẫn là bậc nhất một ẩn.', 'Renaming the unknown to w keeps it linear.') }
                ] },
              { prompt: q('Trong ax + b = 0 (a, b là số cho trước), điều kiện nào là bắt buộc?', 'In ax + b = 0 (a, b given), which condition is required?'), explain: q('Cần a ≠ 0. Nếu a = 0 thì chỉ còn b = 0, phương trình không còn ẩn.', 'We need a ≠ 0. If a = 0 only b = 0 is left, with no unknown.'),
                options: [
                  { text: q('a ≠ 0', 'a ≠ 0'), correct: true, feedback: q('Đúng, a = 0 thì ẩn x bị mất khỏi phương trình.', 'Right: a = 0 wipes x out of the equation.') },
                  { text: q('b ≠ 0', 'b ≠ 0'), feedback: q('b có thể bằng 0: 3x = 0 vẫn là bậc nhất một ẩn.', 'b may be 0: 3x = 0 is still linear.') },
                  { text: q('a là số dương', 'a is positive'), feedback: q('a âm vẫn được, ví dụ −2x + 1 = 0 vẫn giải bình thường.', 'a may be negative: −2x + 1 = 0 still solves.') },
                  { text: q('x là số dương', 'x is positive'), feedback: q('x là cái phải tìm, có thể âm; đó không phải điều kiện của dạng.', 'x is what we look for and may be negative; it is not a condition of the form.') }
                ] }
            ] } },
          { type: 'chain', title: q('Nghiệm là giá trị làm hai vế bằng nhau', 'A solution is the value that makes both sides equal'), items: [
            { svg: figRootYes, alt: q('Tiêu đề 4x + 3 = x − 3, phía dưới ghi x = −2. Hai cột xanh và vàng dài bằng nhau, cùng treo dưới đường 0 và đều ghi −5. Có dấu tích xanh cạnh dòng −5 = −5.',
              'Title 4x + 3 = x − 3, with x = −2 under it. A blue and a yellow column of equal length hang below the zero line and both read −5. A green tick sits beside −5 = −5.'),
              text: q('Thế x = −2: vế trái ra −5, vế phải cũng −5, hai vế bằng nhau nên −2 là nghiệm.',
                'Put x = −2: the left side gives −5, the right side also −5, so the sides match and −2 is a solution.') },
            { svg: figRootNo, alt: q('Cùng phương trình nhưng x = 1: cột xanh đứng trên đường 0 ghi 7, cột vàng ngắn hơn treo dưới đường 0 ghi −2, kèm dấu chéo đỏ và dòng 7 ≠ −2.',
              'Same equation at x = 1: the blue column stands above the zero line reading 7, the shorter yellow column hangs below it reading −2, with a red cross and the line 7 ≠ −2.'),
              text: q('Còn x = 1 thì vế trái là 7, vế phải là −2: hai số khác nhau nên 1 không phải nghiệm.',
                'At x = 1 the left side is 7 and the right side −2: different numbers, so 1 is not a solution.') },
            { svg: figLine, alt: q('Đường số từ −2 đến 5, vạch ở −2 dày màu tím với một điểm tròn tím ghi (−2) phía trên. Bên dưới ghi tập nghiệm S = {−2}.',
              'A number line from −2 to 5; the tick at −2 is thick and purple with a filled purple dot labelled (−2) above it. Below: the solution set S = {−2}.'),
              text: q('Tập nghiệm là S = {−2}. Giải phương trình nghĩa là tìm hết mọi nghiệm như vậy.',
                'The solution set is S = {−2}. Solving an equation means finding all such solutions.') }
          ] },
          { type: 'check', question: { id: 'c-sol', type: 'mcq', skills: ['reason', 'compute'],
            prompt: q('Số nào là nghiệm của 5x − 4 = 3x + 6?', 'Which number is a solution of 5x − 4 = 3x + 6?'),
            options: [
              { text: q('x = 5', 'x = 5'), correct: true, feedback: q('Thế vào: 5 · 5 − 4 = 21 và 3 · 5 + 6 = 21, hai vế bằng nhau.', 'Substitute: 5 · 5 − 4 = 21 and 3 · 5 + 6 = 21, the sides match.') },
              { text: q('x = −5', 'x = −5'), feedback: q('Vế trái −29, vế phải −9, không bằng nhau.', 'Left side −29, right side −9, not equal.') },
              { text: q('x = 1', 'x = 1'), feedback: q('Vế trái 1, vế phải 9; hai kết quả lệch nhau.', 'Left side 1, right side 9; the two results differ.') },
              { text: q('x = 10', 'x = 10'), feedback: q('Vế trái 46, vế phải 36. Thế số càng lớn thì chỗ lệch càng rõ.', 'Left side 46, right side 36; the bigger the value, the clearer the gap.') },
              { text: q('x = 0', 'x = 0'), feedback: q('Vế trái −4, vế phải 6; hai dấu ngược nhau nên không thể bằng.', 'Left side −4, right side 6; opposite signs cannot match.') }
            ],
            explain: q('Cách thử: thế giá trị vào từng vế, tính riêng rồi so sánh, không đoán theo cảm giác.', 'How to test: put the value into each side, compute them apart, then compare; never guess by feeling.') } },
          { type: 'chain', title: q('Hai quy tắc biến đổi hai vế', 'The two rules for transforming both sides'), items: [
            { svg: figMove, alt: q('Cân nằm ngang vì x = 3: đĩa trái có thẻ 3x và thẻ −9 màu đỏ, đĩa phải có số 0. Mũi tên tím bay từ thẻ −9 xuống dưới đĩa phải, nơi xuất hiện thẻ 9 viền tím đứt. Phía dưới ghi 3x = 9.',
              'A level balance (x = 3): the left pan holds chips 3x and a red −9, the right pan holds 0. A purple arrow flies from −9 down to the right pan, where a 9 chip with a dashed outline appears. Below: 3x = 9.'),
              text: q('Chuyển −9 sang vế phải thì nó thành +9, được 3x = 9. Đó là quy tắc chuyển vế.',
                'Sending −9 across to the right makes it +9, and we get 3x = 9. That is the transpose rule.') },
            { svg: figScaleBoth, alt: q('Cân ngang với đĩa trái thẻ 2x, đĩa phải thẻ 6. Phía trên ghi x = 3 → 2x = 6, phía dưới ghi 2 · 3 = 6.',
              'A level balance with chip 2x on the left pan and chip 6 on the right. Above: x = 3 → 2x = 6; below: 2 · 3 = 6.'),
              text: q('Nhân cả hai vế với 2 thì cân vẫn ngang, vì 2 · 3 = 6 và 2x = 6 khi x = 3.',
                'Multiplying both sides by 2 keeps the beam level, since 2 · 3 = 6 and 2x = 6 when x = 3.') },
            { svg: figOneSide, alt: q('Cân nghiêng xuống phía trái: đĩa trái thẻ 2x thấp hơn, đĩa phải thẻ 3 cao hơn. Ghi 6 ≠ 3 và dòng đỏ "Nhân một vế thì cân nghiêng".',
              'The beam tips down on the left: the pan with chip 2x sits lower than the pan with chip 3. It reads 6 ≠ 3 above a red warning that doubling one side alone tips the scale.'),
              text: q('Nếu chỉ nhân một vế thì cân nghiêng ngay: 2 · 3 = 6 khác 3. Hai vế phải đổi cùng nhau.',
                'Doubling only one side tips the beam at once: 2 · 3 = 6 differs from 3. Both sides must change together.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trên cân, mỗi đĩa là một vế, mỗi thẻ là một hạng tử. Chuyển thẻ sang đĩa kia thì **đổi dấu**; bấm x2 thì **cả hai đĩa** cùng nhân đôi. Nút khử mẫu nhân hai vế với mẫu chung nhỏ nhất.',
            'On the balance each pan is one side and each chip one term. Moving a chip to the other pan **changes its sign**; pressing x2 **doubles both pans**. The clear-denominators button multiplies both sides by the least common denominator.') },
          { type: 'check', question: { id: 'c-transpose', type: 'mcq', skills: ['reason'],
            prompt: q('Chuyển hạng tử −3 của 5x − 3 = 12 sang vế phải thì được gì?', 'Moving the term −3 of 5x − 3 = 12 to the right side gives what?'),
            options: [
              { text: q('5x = 12 + 3', '5x = 12 + 3'), correct: true, feedback: q('Đúng: −3 sang vế kia thành +3, nên 5x = 15 và x = 3.', 'Right: −3 becomes +3 across the equals sign, so 5x = 15 and x = 3.') },
              { text: q('5x = 12 − 3', '5x = 12 − 3'), feedback: q('Dấu − còn nguyên, tức là con quên đổi dấu khi chuyển vế.', 'The minus stayed put, so the sign was not changed when crossing.'),
                gate: { prompt: q('Từ 5x = 12 − 3 được x = 9/5. Thay x = 9/5 vào 5x − 3 thì được bao nhiêu?', '5x = 12 − 3 gives x = 9/5. Put x = 9/5 into 5x − 3: what do you get?'), options: [
                  { text: q('6, khác 12 nên chuyển vế sai', '6, not 12, so the move was wrong'), correct: true },
                  { text: q('12, nên x = 9/5 đúng', '12, so x = 9/5 is right') },
                  { text: q('9, nên x = 9/5 đúng', '9, so x = 9/5 is right') }
                ] } },
              { text: q('5x = −12 − 3', '5x = −12 − 3'), feedback: q('Chỉ hạng tử sang vế mới đổi dấu; 12 ở lại vế phải nên giữ nguyên.', 'Only the crossing term changes sign; 12 stays on the right as it is.') },
              { text: q('5x = 12 : 3', '5x = 12 : 3'), feedback: q('Dấu − trước 3 hoá thành +3, chứ không biến thành phép chia.', 'The minus in front of 3 turns into plus, not into a division.') }
            ],
            explain: q('Từ A + C = B suy ra A = B − C: hạng tử qua vế khác luôn đổi dấu.', 'From A + C = B we get A = B − C: a term that crosses always changes sign.') } },
          { type: 'chain', title: q('Bốn bước đưa về dạng ax + b = 0', 'Four steps back to ax + b = 0'), items: [
            { svg: figStep1, alt: q('Trên là (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10. Dưới là ba phân số cùng mẫu 10, mỗi phân số có gạch ngang: 5(x + 1)/10, trừ 2(2x − 3)/10, bằng (3x − 1)/10.',
              'Top line (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10. Under it three fractions sharing denominator 10, each over its own bar: 5(x + 1)/10, minus 2(2x − 3)/10, equals (3x − 1)/10.'),
              text: q('Bước 1 quy đồng mẫu hai vế lấy mẫu chung 10, vì 10 chia hết cho 2, cho 5 và cho 10.',
                'Step 1 writes both sides over the common denominator 10, since 10 is divisible by 2, by 5 and by 10.') },
            { svg: figStep2, alt: q('Dòng trên vẫn là ba phân số mẫu 10; mũi tên tím chỉ xuống dòng xanh 5(x + 1) − 2(2x − 3) = 3x − 1. Cuối hình ba nhóm: 10 : 2 = 5, 10 : 5 = 2, 10 : 10 = 1.',
              'The top line keeps the three fractions over 10; a purple arrow drops to the green line 5(x + 1) − 2(2x − 3) = 3x − 1. At the bottom three facts: 10 : 2 = 5, 10 : 5 = 2, 10 : 10 = 1.'),
              text: q('Bước 2 nhân cả hai vế với 10 để khử mẫu. Nhân một vế thôi là phá phương trình.',
                'Step 2 multiplies both sides by 10 to clear the denominators. Multiplying one side alone breaks the equation.') },
            { svg: figStep3, alt: q('Trên là 5(x + 1) − 2(2x − 3) = 3x − 1, mũi tên xuống dòng xanh 5x + 5 − 4x + 6 = 3x − 1, bên cạnh là ghi chú đỏ (−2) · (−3) = +6.',
              'Upper line 5(x + 1) − 2(2x − 3) = 3x − 1, an arrow down to the green 5x + 5 − 4x + 6 = 3x − 1, beside it the red note (−2) · (−3) = +6.'),
              text: q('Bước 3 bỏ dấu ngoặc: −2 nhân cả 2x lẫn −3, ra −4x + 6 chứ không phải −4x − 6.',
                'Step 3 removes the brackets: −2 times both 2x and −3, giving −4x + 6, not −4x − 6.') },
            { svg: figStep4, alt: q('Cân nằm ngang: đĩa trái ba thẻ 5x, −4x, −3x; đĩa phải ba thẻ −1, −5, −6. Phía trên ghi 5x + 5 − 4x + 6 = 3x − 1, phía dưới ghi −2x = −12 rồi x = 6.',
              'A level balance: left pan chips 5x, −4x, −3x; right pan chips −1, −5, −6. Above it 5x + 5 − 4x + 6 = 3x − 1; below −2x = −12 then x = 6.'),
              text: q('Bước 4 chuyển rồi gom: −2x = −12, chia hai vế cho −2 được x = 6.',
                'Step 4 transposes and gathers: −2x = −12, divide both sides by −2 to get x = 6.') }
          ] },
          { type: 'check', question: { id: 'c-clear', type: 'mcq', skills: ['reason'],
            prompt: q('Việc đầu tiên khi giải phương trình có mẫu số là gì?', 'What is the first job when an equation carries fractions?'),
            options: [
              { text: q('Quy đồng mẫu hai vế', 'Write both sides over one denominator'), correct: true, feedback: q('Đúng, có mẫu chung rồi mới nhân hai vế để khử hết mẫu.', 'Right: get a common denominator, then multiply both sides to clear it.') },
              { text: q('Chuyển vế các hạng tử', 'Transpose the terms'), feedback: q('Chuyển sớm càng vướng phân số. Khử mẫu đã rồi hãy chuyển.', 'Transposing early tangles the fractions. Clear them first.') },
              { text: q('Thử một giá trị của x', 'Try a value of x'), feedback: q('Thử chỉ dùng để kiểm tra nghiệm, không tạo ra nghiệm.', 'Trying values checks a solution, it does not produce one.') },
              { text: q('Bỏ hết mẫu số', 'Drop every denominator'), feedback: q('Mỗi tử số phải được nhân cùng; bỏ mẫu bừa thì mất tích.', 'Every numerator must be multiplied too; dropping denominators carelessly loses products.') }
            ],
            explain: q('Trật tự là: quy đồng mẫu hai vế, nhân hai vế với mẫu chung, bỏ ngoặc, chuyển vế rồi gom.', 'The order is: common denominator, multiply both sides by it, remove brackets, transpose and gather.') } },
          { type: 'callout', kind: 'myth', text: q('**"Lãi suất 7% thì 7% = 7."** Sai. 7% = 7/100 = 0,07, nên gửi 200 triệu một kỳ lãi 200 · 0,07 = 14 triệu. Lấy 200 · 7 ra 1400 triệu, vô lí.',
            '**"A rate of 7% means 7% = 7."** Wrong. 7% = 7/100 = 0.07, so 200 million earns 200 · 0.07 = 14 million in a term. Using 200 · 7 gives 1400 million, which is absurd.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Ở giữa là ô tím ax + b = 0 kèm (a ≠ 0). Bốn ô quanh: nghiệm S = {−2}; chuyển vế −9 → +9; nhân hai vế ×2 cả hai bên; khử mẫu ×10 hết mẫu. Các đoạn nối từ ô giữa ra bốn ô.',
            'Centre: a purple box ax + b = 0 with (a ≠ 0). Four boxes around it: the solution S = {−2}; transposing −9 → +9; doubling both sides ×2; clearing denominators ×10. Short links join the centre to the four boxes.') },
        keyPoints: [
          { svg: figParts, alt: q('Ô ax + b = 0 với a hệ số, x ẩn, b tự do và điều kiện a ≠ 0.', 'The box ax + b = 0 with a the coefficient, x the unknown, b free, and the condition a ≠ 0.'),
            text: q('Là ax + b = 0, với a ≠ 0.', 'It is ax + b = 0 with a ≠ 0.') },
          { svg: figRootYes, alt: q('Hai cột cùng giá trị −5 khi x = −2, kèm dấu tích.', 'Two columns of the same value −5 at x = −2, with a tick.'),
            text: q('Nghiệm làm hai vế bằng nhau.', 'A solution makes both sides equal.') },
          { svg: figMove, alt: q('Thẻ −9 bay sang đĩa phải và hiện ra thành thẻ 9.', 'The chip −9 flies to the right pan and shows up as 9.'),
            text: q('Chuyển vế thì đổi dấu hạng tử.', 'A transposed term changes sign.') },
          { svg: figScaleBoth, alt: q('Cả hai đĩa cùng nhân đôi thì cân vẫn ngang.', 'Both pans double and the beam stays level.'),
            text: q('Nhân hay chia phải làm hai vế.', 'Multiply or divide both sides, never one.') },
          { svg: figStep2, alt: q('Nhân hai vế với 10 làm biến mất các mẫu số.', 'Multiplying both sides by 10 makes every denominator vanish.'),
            text: q('Khử mẫu trước, chuyển vế sau.', 'Clear denominators, then transpose.') }
        ],
        links: [
          { lesson: 'm8-poly-ops', note: q('Bước 3 bỏ dấu ngoặc chính là nhân đơn thức với đa thức: −2(2x − 3) = −4x + 6. Quy tắc đổi dấu khi trừ đa thức con dùng ở đây cũng lấy từ bài đó.',
            'Step 3 removes brackets by multiplying a monomial with a polynomial: −2(2x − 3) = −4x + 6. The sign-change rule for subtracting polynomials comes from that lesson too.') },
          { lesson: 'm7-rational', note: q('Khử mẫu cần mẫu chung nhỏ nhất: các mẫu 2, 5, 10 có mẫu chung 10. Số 0,07 dùng trong bài toán lãi suất cũng là một số hữu tỉ.',
            'Clearing denominators needs the least common denominator: 2, 5 and 10 share 10. The number 0.07 in the interest question is a rational number as well.') },
          { lesson: 'm8-fractions-alg-ops', note: q('Khi mẫu chứa ẩn, ví dụ (x + 1)/(x − 2), con phải cộng trừ phân thức đại số trước rồi mới khử mẫu.',
            'When a denominator holds the unknown, such as (x + 1)/(x − 2), combine the algebraic fractions first, then clear denominators.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-form', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: q('Phương trình nào là phương trình bậc nhất một ẩn?', 'Which equation is linear in one unknown?'),
            options: [
              { text: q('3x + 1 = 0', '3x + 1 = 0'), correct: true, feedback: q('Đúng: một ẩn x, số mũ 1, hệ số 3 khác 0.', 'Right: one unknown x, exponent 1, coefficient 3, not 0.') },
              { text: q('0 · x + 4 = 0', '0 · x + 4 = 0'), feedback: q('Hệ số của x bằng 0 nên ẩn biến mất, không phải bậc nhất một ẩn.', 'The coefficient of x is 0, so the unknown vanishes; not linear.') },
              { text: q('x² − 9 = 0', 'x² − 9 = 0'), feedback: q('Số mũ cao nhất của ẩn là 2, đây là phương trình bậc hai.', 'The highest exponent of the unknown is 2, so this is quadratic.') },
              { text: q('2x + 3y = 1', '2x + 3y = 1'), feedback: q('Có hai ẩn x và y, nhiều hơn một ẩn.', 'It carries two unknowns, x and y, which is more than one.') }
            ],
            explain: q('Đếm số ẩn, nhìn số mũ lớn nhất, xem hệ số của ẩn có khác 0 không.', 'Count the unknowns, read the largest exponent, and check the coefficient is not 0.') },

          { id: 'p-sol', type: 'mcq', kind: 'explain', skills: ['reason'],
            prompt: q('x = −1 có phải nghiệm của 5x + 2 = 3x − 4 không?', 'Is x = −1 a solution of 5x + 2 = 3x − 4?'),
            hint: q('Thay −1 vào từng vế rồi tính riêng rẽ, sau đó so hai kết quả.', 'Put −1 into each side, compute them separately, then compare the two results.'),
            options: [
              { text: q('Không, vế trái −3 còn vế phải −7', 'No, the left side is −3, the right −7'), correct: true, feedback: q('Chuẩn: 5 · (−1) + 2 = −3 mà 3 · (−1) − 4 = −7.', 'Exactly: 5 · (−1) + 2 = −3 while 3 · (−1) − 4 = −7.') },
              { text: q('Có, vì cả hai vế đều bằng −3', 'Yes, because both sides equal −3'), feedback: q('Vế phải là −3 − 4 = −7; con mới tính dở chừng 3 · (−1).', 'The right side is −3 − 4 = −7; you stopped at 3 · (−1).') },
              { text: q('Không, vế trái −7 còn vế phải −3', 'No, the left side is −7, the right −3'), feedback: q('Số thì đủ nhưng hai vế bị đảo: 5x + 2 cho −3.', 'The numbers are right but the sides are swapped: 5x + 2 gives −3.') },
              { text: q('Có, vì 5x − 3x = 2x', 'Yes, since 5x − 3x = 2x'), feedback: q('Rút gọn đúng, nhưng 2x = −6 cho x = −3 chứ không phải −1.', 'Gathering is fine, yet 2x = −6 gives x = −3, not −1.') }
            ],
            explain: q('Thế giá trị vào từng vế, tính riêng rồi so sánh hai kết quả.', 'Put the value into each side, work them out apart, then compare the two results.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error', skills: ['reason'],
            prompt: q('Tuấn giải 4x + 8 = 20 bằng cách viết 4x : 4 + 8 = 20 : 4 rồi kết luận x = −3. Tuấn sai ở đâu?', 'Tuan solves 4x + 8 = 20 by writing 4x : 4 + 8 = 20 : 4 and concludes x = −3. Where is the mistake?'),
            options: [
              { text: q('Chia mà bỏ sót hạng tử 8', 'Divided but skipped the term 8'), correct: true, feedback: q('Đúng rồi. Nhân ngược lại: 4 · 3 + 8 = 20, còn nghiệm −3 cho 4 · (−3) + 8 = −4. Phải chia cả 8 cho 4.', 'Right. Multiply back: 4 · 3 + 8 = 20, while x = −3 gives 4 · (−3) + 8 = −4. The 8 must be divided by 4 too.') },
              { text: q('Tính −3 đúng ra phải là 3', '−3 should have come out as 3'), feedback: q('5 − 8 = −3 là tính đúng. Sai nằm ở bước chia, không ở bước trừ.', '5 − 8 = −3 is a correct subtraction. The slip is in the division, not the subtraction.'),
                gate: { prompt: q('Chia đúng cả hai vế cho 4 thì 4x + 8 = 20 thành gì?', 'Dividing both sides by 4 correctly, what does 4x + 8 = 20 become?'), options: [
                  { text: q('x + 2 = 5', 'x + 2 = 5'), correct: true },
                  { text: q('x + 8 = 5', 'x + 8 = 5') },
                  { text: q('x + 8 = 20', 'x + 8 = 20') }
                ] } },
              { text: q('Phải nhân hai vế với 4', 'Should multiply both sides by 4'), feedback: q('Nhân với 4 thì 8 thành 32, càng xa x hơn. Chia mới hạ được hệ số 4.', 'Times 4 turns 8 into 32 and moves further from x. Dividing removes the coefficient 4.') },
              { text: q('Kết luận đúng, không sai chỗ nào', 'The answer is fine, nothing wrong'), feedback: q('Thử lại x = −3: 4 · (−3) + 8 = −4 ≠ 20, nên nghiệm sai.', 'Check x = −3: 4 · (−3) + 8 = −4, not 20, so the value fails.') }
            ],
            explain: q('Muốn chia hai vế cho 4 thì mọi hạng tử của cả hai vế đều phải chia cho 4.', 'If you divide both sides by 4, every term on both sides must be divided by 4.'),
            variants: [
              { prompt: q('Cách nào sau đây sửa được bước của Tuấn?', 'Which fix repairs Tuan\'s step?'), explain: q('Chuyển +8 sang vế phải thành −8 trước, rồi mới chia hai vế cho 4.', 'Move +8 across as −8 first, then divide both sides by 4.'),
                options: [
                  { text: q('4x = 20 − 8 rồi 4x = 12', '4x = 20 − 8, then 4x = 12'), correct: true, feedback: q('Đúng, tiếp theo x = 12 : 4 = 3.', 'Right, and then x = 12 : 4 = 3.') },
                  { text: q('4x + 8 = 20 : 8', '4x + 8 = 20 : 8'), feedback: q('Chia vế phải cho 8 trong khi 8 nằm ở vế trái, lệch hai vế.', 'Dividing the right side by 8 while 8 sits on the left unbalances the two sides.') },
                  { text: q('x + 8 = 20 : 4', 'x + 8 = 20 : 4'), feedback: q('4x : 4 = x đúng rồi nhưng 8 chưa chia, nên vẫn sai như ban đầu.', '4x : 4 = x is fine, but 8 was not divided, so it stays wrong.') }
                ] },
              { prompt: q('Nghiệm thật của 4x + 8 = 20 là số nào?', 'Which number really solves 4x + 8 = 20?'), explain: q('4x = 12 nên x = 3; thử lại 4 · 3 + 8 = 20.', '4x = 12 gives x = 3; check 4 · 3 + 8 = 20.'),
                options: [
                  { text: q('x = 3', 'x = 3'), correct: true, feedback: q('Đúng, thay vào thấy 12 + 8 = 20.', 'Right: substituting gives 12 + 8 = 20.') },
                  { text: q('x = −3', 'x = −3'), feedback: q('Đây là kết quả của bước chia sót hạng tử 8.', 'This is what the skipped 8 produced.') },
                  { text: q('x = 12', 'x = 12'), feedback: q('12 là giá trị của 4x, chưa chia cho 4.', '12 is the value of 4x, not yet divided by 4.') },
                  { text: q('x = 5', 'x = 5'), feedback: q('5 đến từ 20 : 4, con quên trừ 8 trước.', '5 comes from 20 : 4; the −8 was skipped.') }
                ] }
            ] },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if', skills: ['apply', 'visual'],
            prompt: q('Trong 5x + 5 − 4x + 6 = 3x − 1, chuyển hạng tử 3x sang vế trái và các hạng tử số sang vế phải thì được phương trình nào?', 'In 5x + 5 − 4x + 6 = 3x − 1, moving 3x to the left and the number terms to the right gives which equation?'),
            options: [
              { text: q('5x − 4x − 3x = −1 − 5 − 6', '5x − 4x − 3x = −1 − 5 − 6'), correct: true, feedback: q('Đúng: 3x qua trái thành −3x, còn 5 và 6 qua phải thành −5, −6.', 'Right: 3x becomes −3x on the left while 5 and 6 become −5 and −6 on the right.') },
              { text: q('5x − 4x + 3x = −1 − 5 − 6', '5x − 4x + 3x = −1 − 5 − 6'), feedback: q('3x giữ nguyên dấu. Khi đó 4x = −12, x = −3, thử lại không thoả.', 'The 3x kept its sign; then 4x = −12 and x = −3, which fails the check.') },
              { text: q('5x − 4x − 3x = −1 + 5 + 6', '5x − 4x − 3x = −1 + 5 + 6'), feedback: q('5 và 6 đang ở vế trái, chuyển sang phải phải thành −5, −6.', 'The 5 and 6 start on the left, so crossing them makes −5 and −6.') },
              { text: q('5x − 4x − 3x = −1', '5x − 4x − 3x = −1'), feedback: q('Các hạng tử số chưa đi hết: còn 5 và 6 nằm lại vế trái.', 'The number terms have not all moved: 5 and 6 are still on the left.') }
            ],
            explain: q('Mỗi hạng tử qua vế khác đổi dấu đúng một lần, không đổi hai lần.', 'Each term that crosses changes sign exactly once, never twice.'),
            variants: [
              { prompt: q('Trong 7x − 3 = 2x + 12, chuyển hạng tử chứa x sang vế trái và các hạng tử số sang vế phải thì được phương trình nào?',
                  'In 7x − 3 = 2x + 12, moving the x term to the left and the number terms to the right gives which equation?'),
                explain: q('Hai hạng tử cùng đi, mỗi cái đổi dấu một lần: được 7x − 2x = 12 + 3, nghiệm vẫn là 3.',
                  'Both terms move and each flips sign once: 7x − 2x = 12 + 3, still with root 3.'),
                options: [
                  { text: q('7x + 2x = 12 + 3', '7x + 2x = 12 + 3'), feedback: q('2x sang vế trái mà giữ nguyên dấu cộng: 9x = 15, x = 5/3, lệch nghiệm.', 'The 2x crossed but kept its plus: 9x = 15, so x = 5/3, off the root.') },
                  { text: q('7x − 2x = 12 + 3', '7x − 2x = 12 + 3'), correct: true, feedback: q('Đúng: 5x = 15 nên x = 3, thế lại vào phương trình đầu vẫn vừa.', 'Right: 5x = 15 gives x = 3, which still fits the first equation.') },
                  { text: q('7x − 2x = 12 − 3', '7x − 2x = 12 − 3'), feedback: q('−3 qua vế phải phải thành +3; dòng này cho 5x = 9, x = 9/5.', 'The −3 must land as +3; this line gives 5x = 9 and x = 9/5.') },
                  { text: q('7x − 2x = 12', '7x − 2x = 12'), feedback: q('Hạng tử 3 bị bỏ rơi nên hai vế lệch nhau: x = 12/5.', 'The term 3 never moved, so the sides no longer balance: x = 12/5.') }
                ] },
              { prompt: q('Mai chuyển vế trong 3x + 7 = 8x − 3 và viết 3x − 8x = −3 − 7. Dòng của Mai đúng hay sai?',
                  'Mai transposes in 3x + 7 = 8x − 3 and writes 3x − 8x = −3 − 7. Is her line right or wrong?'),
                explain: q('Cả hai hạng tử di chuyển đều đổi dấu đúng một lần, nên dòng của Mai tương đương và nghiệm là x = 2.',
                  'Both moving terms flipped sign exactly once, so her line is equivalent and the root is x = 2.'),
                options: [
                  { text: q('Đúng, vì 8x thành −8x còn 7 thành −7', 'Right, since 8x became −8x and 7 became −7'), correct: true,
                    feedback: q('Chuẩn: −5x = −10 nên x = 2; thử lại 3 · 2 + 7 = 13 và 8 · 2 − 3 = 13.', 'Good: −5x = −10 gives x = 2; check 3 · 2 + 7 = 13 and 8 · 2 − 3 = 13.') },
                  { text: q('Sai, phải viết 3x − 8x = −3 + 7', 'Wrong, it should read 3x − 8x = −3 + 7'), feedback: q('Số 7 bị đổi dấu oan: −5x = 4, x = −4/5, không còn là nghiệm.', 'The 7 was flipped by mistake: −5x = 4, x = −4/5, no longer the root.') },
                  { text: q('Sai, phải viết 3x + 8x = −3 − 7', 'Wrong, it should read 3x + 8x = −3 − 7'), feedback: q('8x qua vế mà giữ dấu cộng thì 11x = −10, x = −10/11, sai hẳn.', 'Keeping 8x positive gives 11x = −10, so x = −10/11, far off.') },
                  { text: q('Sai, phải viết −3x − 8x = −3 − 7', 'Wrong, it should read −3x − 8x = −3 − 7'), feedback: q('3x nằm tại chỗ thì giữ dấu; đảo nó cho −11x = −10, x = 10/11.', 'The 3x stays home and keeps its sign; flipping it gives −11x = −10, x = 10/11.') }
                ] }
            ] },

          { id: 'p-order', type: 'order', kind: 'explain', skills: ['apply'],
            prompt: q('Xếp bốn bước để giải phương trình có mẫu số.', 'Put the four steps for solving an equation with fractions in order.'),
            items: [
              { text: q('Quy đồng mẫu hai vế', 'Write both sides over one denominator') },
              { text: q('Nhân hai vế với mẫu chung', 'Multiply both sides by the common denominator') },
              { text: q('Bỏ dấu ngoặc rồi gom hạng tử', 'Remove brackets, then gather terms') },
              { text: q('Chuyển vế để tìm x', 'Transpose to isolate x') }
            ],
            wrongFeedback: q('Hãy thử với (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10: quy đồng trước, rồi nhân 10, bỏ ngoặc, chuyển vế.', 'Try it on (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10: common denominator first, then times 10, brackets, transpose.'),
            explain: q('Bốn bước sách giáo khoa: quy đồng mẫu, khử mẫu, bỏ ngoặc, chuyển vế rồi thu gọn.', 'The four textbook steps: common denominator, clear it, remove brackets, transpose and simplify.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: q('Vì sao bỏ ngoặc trong 5(x + 1) − 2(2x − 3) = 3x − 1 lại ra −4x + 6?', 'Why does removing the bracket in 5(x + 1) − 2(2x − 3) = 3x − 1 give −4x + 6?'),
            figure: {
              svg: "<svg viewBox=\"0 0 400 373\" role=\"img\" aria-label=\"Sơ đồ nối bỏ ngoặc phương trình bậc nhất với nhân đơn thức với đa thức\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Nhân đơn thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Monomial × Poly</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">−2 · (2x − 3)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Nhân −2 với từng hạng tử</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Multiply −2 by each term</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"141\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Bước bỏ ngoặc phương trình</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Expand bracket in equation</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">−4x + 6</text><text x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">(−2)·(−3) = +6</text></svg>",
              alt: q('Bỏ ngoặc trong phương trình dùng đúng quy tắc nhân đơn thức với đa thức đã học ở bài trước.', 'Expanding brackets in an equation uses the monomial-times-polynomial rule from earlier.')
            },
            options: [
              { text: q('Nhân −2 với từng hạng tử trong ngoặc', 'Multiply −2 by each term inside'), correct: true, feedback: q('Đúng: (−2) · 2x = −4x và (−2) · (−3) = +6, chính là nhân đơn thức với đa thức.', 'Right: (−2) · 2x = −4x and (−2) · (−3) = +6, exactly monomial times polynomial.') },
              { text: q('Bỏ ngoặc rồi đảo dấu cả hai hạng tử', 'Drop the bracket, then flip both signs'), feedback: q('Đảo dấu cho ra kết quả trùng, nhưng lí do thật là nhân −2 cho từng hạng tử.', 'Flipping signs happens to match here, but the real reason is multiplying each term by −2.') },
              { text: q('Vì −2 chỉ nhân hạng tử đầu', 'Because −2 multiplies only the first term'), feedback: q('Như vậy +6 biến mất, vế trái còn 5x + 5 − 4x, sai từ bước bỏ ngoặc.', 'Then the +6 disappears and the left side is 5x + 5 − 4x, wrong from the bracket step.') }
            ],
            explain: q('Bỏ dấu ngoặc là nhân đơn thức đứng trước với mọi hạng tử bên trong, như bài đa thức đã học.', 'Removing a bracket means multiplying the monomial in front by every term inside, as in the polynomial lesson.') },

          { id: 'p-clear', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: q('Số dương nhỏ nhất nào nhân vào cả hai vế của (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10 làm hết mọi mẫu số?', 'What is the smallest positive number that, multiplied through (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10, removes every denominator?'),
            answer: 10, tolerance: 0,
            hint: q('Tìm số nhỏ nhất chia hết cho cả ba mẫu 2, 5 và 10.', 'Find the smallest number divisible by all three denominators 2, 5 and 10.'),
            commonErrors: [
              { value: 2, feedback: q('Nhân 2 thì hết mẫu 2, còn mẫu 5 và 10 vẫn nguyên.', 'Times 2 clears the 2 but leaves 5 and 10 below.') },
              { value: 5, feedback: q('Nhân 5 thì còn mẫu 2 và mẫu 10, chưa khử xong.', 'Times 5 leaves denominators 2 and 10, so fractions remain.') },
              { value: 7, feedback: q('7 là tổng 2 + 5 chứ không phải mẫu chung; mẫu chung phải chia hết cho từng mẫu.', '7 is 2 + 5, not a common denominator; it must be divisible by each one.') },
              { value: 100, feedback: q('100 cũng khử được mẫu nhưng lớn hơn mức cần. Bội chung nhỏ nhất của 2, 5, 10 là 10.', '100 clears them too but is bigger than needed. The least common multiple of 2, 5, 10 is 10.') }
            ],
            wrongFeedback: q('Tìm số nhỏ nhất chia hết cho cả 2, 5 và 10.', 'Look for the smallest number divisible by 2, 5 and 10.'),
            explain: q('Với mẫu chung 10 được 5(x + 1) − 2(2x − 3) = 3x − 1, không còn phân số nào.', 'With denominator 10 the line becomes 5(x + 1) − 2(2x − 3) = 3x − 1, no fractions left.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
          { id: 'm8-le-whatif-change-term', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: q('Phương trình 5x − 3 = 12 có nghiệm x = 3. Nếu đổi số hạng −3 thành +7 để thành 5x + 7 = 12, nghiệm x mới là bao nhiêu?', 'The equation 5x − 3 = 12 has solution x = 3. If −3 changes to +7 to make 5x + 7 = 12, what is the new value of x?'),
            figure: { svg: picChangeTerm, alt: q('Hàng trên ghi 5x − 3 = 12 cho nghiệm x = 3, mũi tên đổi −3 thành +7 xuống hàng dưới ghi 5x + 7 = 12 với x = ?.', 'Top shows 5x − 3 = 12 giving x = 3; arrow changes −3 to +7 for 5x + 7 = 12 with x = ?.') },
            options: [
              { text: q('x = 1', 'x = 1'), correct: true, feedback: q('Đúng! Chuyển +7 sang vế phải thành −7 ta có 5x = 12 − 7 = 5, suy ra x = 1.', 'Right! Moving +7 to the right as −7 gives 5x = 12 − 7 = 5, so x = 1.') },
              { text: q('x = 3,8', 'x = 3.8'), feedback: q('Con lấy 12 + 7 = 19 rồi chia 5, tức là quên đổi dấu +7 thành −7 khi chuyển vế.', 'You computed (12 + 7)/5 = 3.8, forgetting to flip +7 to −7 when moving it across.') },
              { text: q('x = −1', 'x = −1'), feedback: q('Ta có 12 − 7 = 5 dương, không phải −5, nên x = 5 : 5 = 1.', 'Notice 12 − 7 = +5, not −5, so x = 5 / 5 = 1.') }
            ],
            explain: q('Từ 5x + 7 = 12, chuyển +7 sang vế phải đổi thành −7: 5x = 5 ⇒ x = 1.', 'From 5x + 7 = 12, subtract 7 from both sides: 5x = 5, so x = 1.') }
        ]
      },

      apply: {
        intro: q('Tiền lãi ngân hàng, đồng hồ taxi, nhiệt kế: mỗi cái là một phương trình bậc nhất. Con giải rồi trả lời kèm đơn vị.',
          'Bank interest, a taxi meter, a thermometer: each one is a linear equation. Solve it and answer with units.'),
        figure: { svg: figTemp,
          alt: q('Hai thước song song: thước trên là độ C từ 0 đến 50, thước dưới là độ F từ 32 đến 122, các vạch thẳng hàng. Một đường đứt ngang vị trí 45 °C nối xuống số 113 °F.',
            'Two parallel rulers: the top one is degrees C from 0 to 50, the bottom one degrees F from 32 to 122, with the ticks aligned. A dashed line at 45 °C drops down to the number 113 °F.') },
        questions: [
          { id: 'a-rate', type: 'mcq', kind: 'real-world', skills: ['apply', 'visual'],
            prompt: q('Gửi 200 triệu với lãi suất 7% một kỳ. Hết kỳ nhận về bao nhiêu cả vốn lẫn lãi?', 'Deposit 200 million at a rate of 7% for one term. How much comes back, capital plus interest?'),
            figure: { svg: figMoney,
              alt: q('Thanh dài 300 ô biểu diễn 100% tức 200 triệu; phần cam rộng 21 ô ghi 7%. Bên dưới ghi 200 · 0,07 = 14 và dòng đỏ nhắc 7% là 0,07 chứ không phải 7.',
                'A bar 300 units wide standing for 100%, that is 200 million; an orange part 21 units wide marked 7%. Below: 200 · 0.07 = 14 and the red reminder that 7% is 0.07, not 7.') },
            options: [
              { text: q('214 triệu đồng', '214 million dong'), correct: true, feedback: q('Đúng: lãi 200 · 0,07 = 14 nên về tay 200 + 14 = 214.', 'Right: interest 200 · 0.07 = 14, so 200 + 14 = 214 comes back.') },
              { text: q('207 triệu đồng', '207 million dong'), feedback: q('Con cộng 7 chứ không cộng 7% của 200.', 'You added 7 instead of 7% of 200.'),
                gate: { prompt: q('7% của 200 triệu bằng bao nhiêu triệu?', 'What is 7% of 200 million?'), options: [
                  { text: q('14 triệu', '14 million'), correct: true },
                  { text: q('7 triệu', '7 million') },
                  { text: q('20 triệu', '20 million') }
                ] } },
              { text: q('1400 triệu đồng', '1400 million dong'), feedback: q('Đó là lấy 200 · 7, tức coi 7% = 7.', 'That came from 200 · 7, treating 7% as 7.') },
              { text: q('14 triệu đồng', '14 million dong'), feedback: q('14 triệu mới là tiền lãi; cả vốn lẫn lãi phải cộng thêm 200.', '14 million is only the interest; add the 200 capital as well.') }
            ],
            explain: q('Tiền lãi = tiền gửi × lãi suất; cả vốn lẫn lãi = tiền gửi + tiền lãi.', 'Interest = deposit × rate; the payout = deposit + interest.') },

          { id: 'a-rate-num', type: 'numeric', kind: 'compute', skills: ['compute', 'apply'],
            prompt: q('Viết lãi suất 7% dưới dạng số thập phân.', 'Write the 7% rate as a decimal.'),
            answer: 0.07, tolerance: 0.0001, unit: q('lần tiền gửi', 'times the deposit'),
            hint: q('Phần trăm nghĩa là chia cho 100, nên 7% = 7 : 100.', 'Per cent means divided by 100, so 7% = 7 : 100.'),
            commonErrors: [
              { value: 7, feedback: q('7% là 7 phần trăm, tức 7/100, không phải 7.', '7% means 7 per hundred, that is 7/100, not 7.') },
              { value: 0.7, feedback: q('0,7 bằng 70%, dấu phẩy chạy quá một chữ số.', '0.7 is 70%, one place too far.') },
              { value: 70, feedback: q('70 gấp 100 lần 7%, quá lớn.', '70 is a hundred times 7%.') },
              { value: 0.007, feedback: q('0,007 bằng 0,7%, nhỏ hơn đúng 10 lần.', '0.007 is 0.7%, ten times too small.') }
            ],
            wrongFeedback: q('Lấy 7 chia cho 100.', 'Divide 7 by 100.'),
            explain: q('r = 7% = 7/100 = 0,07, nên tiền lãi là 200 · 0,07 = 14 triệu.', 'r = 7% = 7/100 = 0.07, so the interest is 200 · 0.07 = 14 million.') },

          { id: 'a-taxi', type: 'mcq', kind: 'real-world', skills: ['apply', 'visual'],
            prompt: q('Mở cửa 40 nghìn đồng, mỗi ki-lô-mét 10 nghìn đồng. Đồng hồ hiện 290 nghìn và 10x + 40 = 290. Xe đi bao nhiêu ki-lô-mét?', 'A taxi costs 40 thousand to start and 10 thousand per kilometre. The meter shows 290 thousand and 10x + 40 = 290. How far did the ride go?'),
            figure: { svg: figTaxi,
              alt: q('Hàng gồm một ô tím rộng 44 ô ghi 40 (tiền mở cửa) rồi 25 ô xanh liền nhau, mỗi ô rộng 9 ô (mỗi ki-lô-mét 10 nghìn). Đường chân bên dưới ghi 290, dưới nữa ghi x = 25.',
                'A row with one purple block 44 units wide labelled 40 (the flag-down fee) and then 25 blue cells 9 units each (each kilometre costs 10 thousand). The base line reads 290 and below it x = 25.') },
            options: [
              { text: q('25 km', '25 km'), correct: true, feedback: q('Đúng: 10x = 290 − 40 = 250 nên x = 250 : 10 = 25.', 'Right: 10x = 290 − 40 = 250, so x = 250 : 10 = 25.') },
              { text: q('29 km', '29 km'), feedback: q('Con lấy 290 : 10 mà chưa trừ 40 nghìn tiền mở cửa.', 'You used 290 : 10 without removing the 40 thousand flag-down fee.') },
              { text: q('250 km', '250 km'), feedback: q('250 là số nghìn đồng của phần theo quãng đường, còn phải chia 10.', '250 thousand is the distance part; it still needs dividing by 10.') },
              { text: q('33 km', '33 km'), feedback: q('Thêm 40 vào 290 là tính hai lần tiền mở cửa, vì 40 đã nằm trong 290.', 'Adding 40 to 290 counts the flag-down fee twice; it is already inside 290.') }
            ],
            explain: q('Trừ 40 trước rồi chia 10: x = (290 − 40) : 10 = 25 km.', 'Subtract 40 first, then divide by 10: x = (290 − 40) : 10 = 25 km.') },

          { id: 'a-temp', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: q('Công thức C = (5/9)(F − 32). Khi nhiệt kế Celsius chỉ 45, nhiệt kế Fahrenheit chỉ bao nhiêu?', 'The formula is C = (5/9)(F − 32). When the Celsius thermometer reads 45, what does Fahrenheit show?'),
            answer: 113, tolerance: 0, unit: q('độ F', 'degrees F'),
            hint: q('Đảo lại: F − 32 = 45 · 9 : 5, rồi cộng 32 vào kết quả.', 'Run it backwards: F − 32 = 45 · 9 : 5, then add 32.'),
            commonErrors: [
              { value: 57, feedback: q('Đó là 45 · (5/9) + 32, đi ngược chiều: từ C sang F phải nhân 9/5.', 'That is 45 · (5/9) + 32, the wrong direction: from C to F multiply by 9/5.') },
              { value: 81, feedback: q('81 mới là F − 32, còn thiếu cộng 32.', '81 is only F − 32; the + 32 is still missing.') },
              { value: 113.5, feedback: q('Rất gần, nhưng 45 · 9 = 405 rồi 405 : 5 = 81 chẵn, không số dư.', 'Very close, yet 45 · 9 = 405 and 405 : 5 = 81 exactly, no remainder.') },
              { value: 25, feedback: q('25 đến từ 45 · 5/9, tức là con đang đổi từ F sang C.', '25 comes from 45 · 5/9, converting the wrong way, F to C.') }
            ],
            wrongFeedback: q('Nhân hai vế với 9/5 trước, rồi cộng 32 cho cả hai vế.', 'Multiply both sides by 9/5 first, then add 32 to both sides.'),
            explain: q('F − 32 = 45 · 9/5 = 81, vậy F = 81 + 32 = 113.', 'F − 32 = 45 · 9/5 = 81, so F = 81 + 32 = 113.') }
        ],
        mission: q('Nhà em gửi tiết kiệm với lãi suất 7% một kỳ, hết kỳ nhận 214 triệu cả vốn lẫn lãi. Tìm số tiền đã gửi.',
          'Your family deposits money at 7% for one term and receives 214 million in total afterwards. Find the deposit.')
      },

      review: {
        cards: [
          { id: 'form', front: q('Dạng chung của phương trình bậc nhất một ẩn? Cần điều kiện gì?', 'What is the general form of a linear equation in one unknown? What condition?'),
            back: q('ax + b = 0 với a, b là số cho trước và a ≠ 0. Nếu a = 0 thì ẩn x biến mất, không còn là bậc nhất.', 'ax + b = 0 with given numbers a, b and a ≠ 0. If a = 0 the unknown x disappears and it is no longer linear.') },
          { id: 'nghiem', front: q('Nghiệm của phương trình là gì? Kiểm tra một số có phải nghiệm thế nào?', 'What is a solution, and how do you test whether a number is one?'),
            back: q('Đó là giá trị của x làm hai vế bằng nhau. Tính riêng từng vế rồi so sánh: với 4x + 3 = x − 3, thay x = −2 hai vế đều ra −5.', 'It is the value of x that makes both sides equal. Compute each side, then compare: for 4x + 3 = x − 3, x = −2 gives −5 on both sides.'),
            figure: { svg: figRootYes, alt: q('Hai cột cùng giá trị −5 khi x = −2, kèm dấu tích.', 'Two columns of value −5 at x = −2, with a tick.') } },
          { id: 'doi-dau', front: q('Chuyển một hạng tử sang vế kia cần nhớ điều gì?', 'What must you remember when a term crosses to the other side?'),
            back: q('Đổi dấu nó: −9 sang vế phải thành +9, +6 sang vế trái thành −6. Đó là quy tắc chuyển vế.', 'Change its sign: −9 becomes +9 on the right, +6 becomes −6 on the left. That is the transpose rule.'),
            figure: { svg: figMove, alt: q('Thẻ −9 bay qua đĩa phải và xuất hiện thành thẻ 9 viền tím.', 'The chip −9 flies across to the right pan and appears as a chip 9.') } },
          { id: 'nhan', front: q('Quy tắc nhân cho phép làm gì với hai vế?', 'What does the multiplication rule allow?'),
            back: q('Nhân hoặc chia cả hai vế cho cùng một số khác 0. Chỉ làm một vế thì phương trình sai: từ x = 3, nhân mỗi vế trái được 2x = 3, vô lí.', 'Multiply or divide both sides by the same non-zero number. One side alone breaks it: from x = 3, doubling only the left gives 2x = 3, false.') },
          { id: 'mot-nghiem', front: q('Phương trình bậc nhất một ẩn có bao nhiêu nghiệm? Nghiệm tính ra sao?', 'How many solutions does a linear equation in one unknown have, and which one?'),
            back: q('Đúng một nghiệm, x = −b : a. Ví dụ 4x + 10 = 0 cho x = −10 : 4 = −5/2, tập nghiệm S = {−5/2}.', 'Exactly one, x = −b : a. For example 4x + 10 = 0 gives x = −10 : 4 = −5/2, so S = {−5/2}.'),
            figure: { svg: figLine, alt: q('Đường số đánh dấu một nghiệm duy nhất.', 'A number line marking the single solution.') } },
          { id: 'bon-buoc', front: q('Bốn bước giải phương trình có mẫu số là những bước nào?', 'What are the four steps for an equation with fractions?'),
            back: q('Quy đồng mẫu hai vế, nhân hai vế với mẫu chung để khử mẫu, bỏ dấu ngoặc, chuyển hạng tử chứa x sang trái rồi gom.', 'Common denominator, multiply both sides by it to clear denominators, remove brackets, move x-terms left and gather.'),
            figure: { svg: figStep2, alt: q('Nhân hai vế với 10 làm hết các mẫu số.', 'Multiplying both sides by 10 clears every denominator.') } },
          { id: 'lai-suat', front: q('Lãi suất 7% viết dạng số thập phân thế nào? Tiền lãi tính ra sao?', 'How is a 7% rate written as a decimal, and how do you compute the interest?'),
            back: q('7% = 7/100 = 0,07. Tiền lãi = tiền gửi · 0,07, nên 200 triệu một kỳ lãi 14 triệu.', '7% = 7/100 = 0.07. Interest = deposit · 0.07, so 200 million earns 14 million in one term.'),
            figure: { svg: figMoney, alt: q('Thanh 100% dài 300 ô, phần 7% rộng 21 ô, ghi 200 · 0,07 = 14.', 'A 300-unit bar for 100%, a 21-unit part for 7%, with 200 · 0.07 = 14.') } },
          { id: 'taxi', front: q('Từ 10x + 40 = 290, vì sao bước đầu là trừ 40 ở cả hai vế?', 'From 10x + 40 = 290, why is the first step subtracting 40 on both sides?'),
            back: q('Để vế trái chỉ còn 10x = 250, rồi chia 10 được x = 25 km. Trừ một vế thôi thì cân nghiêng ngay.', 'So the left side becomes 10x = 250, then divide by 10 to get x = 25 km. Subtracting on one side only tips the balance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
