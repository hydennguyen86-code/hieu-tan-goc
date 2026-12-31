/* [Qoder-dot11] m8-linear-eq - Phương trình bậc nhất một ẩn (Chương trình GDPT 2018 lớp 8).
 * Text and figures are original; scope, rule wording and order align with Chương trình GDPT 2018 lớp 8.
 * Picture language comes from the balance widget model: KL.widgets['m8-linear-eq/balance'].model
 *   chip    : one term of one side (M.chip) - blue = contains x, yellow = number, red outline = negative coefficient
 *   balance : beam tilted by (value of left side - value of right side) at the chosen x; level exactly at a solution
 *   bars    : <rect class="bar" data-val=".."> / <line data-x|data-c> drawn to scale, so a test can re-measure them
 * Boundary: "Giải bài toán bằng cách lập phương trình" belongs to m8-word-problems - no three-step method here.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-linear-eq/balance'].model, MINUS = M.MINUS;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function search(t) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t); }
  /** One formula line, identical in both languages (parts = [[text, color], ...]). */
  function F(x, y, parts, size, color, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  /** Bilingual label complying with Rule 91: .vi >= 21, .en >= 18, gap >= 1.15 * viSize. */
  function L(x, y, vi, en, size, fill, anchor) {
    var vs = Math.max(21, size || 21), es = 18, dy = Math.ceil(vs * 1.15) + 1;
    var anc = anchor || 'middle', col = fill || INK;
    return '<g class="bi-svg"><text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + vs + '" font-weight="800" fill="' + col + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + dy) + '" text-anchor="' + anc + '" font-size="' + es + '" font-weight="700" fill="' + col + '">' + en + '</text></g>';
  }
  function tick(x, y, k) { k = k || 1; return '<path class="tk" d="M' + x + ',' + y + ' l' + 8 * k + ',' + 10 * k + ' l' + 16 * k + ',-' + 22 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 5 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 9 * k; return '<path class="cr" d="M' + x + ',' + y + ' l' + 2 * d + ',' + 2 * d + ' M' + (x + 2 * d) + ',' + y + ' l-' + 2 * d + ',' + 2 * d + '" stroke="' + RED + '" stroke-width="' + 5 * k + '" stroke-linecap="round"/>'; }
  function chipW(t, size) { return Math.round(M.formatTerm(t).length * size * 0.56) + 16; }
  /** A fraction over a drawn bar, centred on cx; the bar sits at barY. */
  function frac(cx, barY, top, bot, size, color) {
    var w = Math.max(top.length, bot.length) * size * 0.56 + 10;
    return '<line x1="' + r1(cx - w / 2) + '" y1="' + barY + '" x2="' + r1(cx + w / 2) + '" y2="' + barY + '" stroke="' + (color || INK) + '" stroke-width="3"/>' +
      F(cx, r1(barY - size * 0.45), top, size, color) + F(cx, r1(barY + size * 1.15), bot, size, color);
  }
  /** The chips of one side in one row, standing on a pan whose top edge is at panY. */
  function row(list, cx, panY, size) {
    if (!list.length) return { svg: F(cx, r1(panY - 9), '0', size, MUTED), half: 42, xs: [] };
    var ws = list.map(function (t) { return chipW(t, size); }), w = ws.reduce(function (a, v) { return a + v + 6; }, -6), x = cx - w / 2, xs = [];
    var s = list.map(function (t, i) { var c = M.chip(t, r1(x), r1(panY - 35), { size: size, w: ws[i] }); xs.push(r1(x + ws[i] / 2)); x += ws[i] + 6; return c; }).join('');
    return { svg: s, half: Math.max(42, w / 2 + 8), xs: xs };
  }
  /** A balance: pivot (px,py), arm a, tilted by the difference of the two sides at x; each pan hangs DROP below its beam end. */
  function balancePic(eq, x, px, py, a, size) {
    var DROP = 56, v = M.both(eq, x), g = M.geom(v.diff, px, py, a), baseY = r1(Math.max(g.left.y, g.right.y) + DROP + 10), s = '';
    s += '<line x1="' + g.left.x + '" y1="' + g.left.y + '" x2="' + g.right.x + '" y2="' + g.right.y + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="' + px + '" y1="' + py + '" x2="' + px + '" y2="' + baseY + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<circle cx="' + px + '" cy="' + py + '" r="5" fill="' + INK + '"/>';
    s += '<rect x="' + (px - 26) + '" y="' + baseY + '" width="52" height="8" rx="4" fill="' + INK + '"/>';
    var pans = [['left', eq.left], ['right', eq.right]].map(function (p) {
      var e = g[p[0]], y = r1(e.y + DROP), r = row(p[1], e.x, y, size);
      s += '<path d="M' + r1(e.x - r.half) + ' ' + y + ' L' + e.x + ' ' + e.y + ' L' + r1(e.x + r.half) + ' ' + y + '" fill="none" stroke="' + MUTED + '" stroke-width="2"/>' +
        '<line class="pan" data-side="' + p[0] + '" x1="' + r1(e.x - r.half) + '" y1="' + y + '" x2="' + r1(e.x + r.half) + '" y2="' + y + '" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>' + r.svg;
      return { y: y, xs: r.xs };
    });
    return { svg: s, left: g.left, right: g.right, deg: g.deg, pans: pans, values: v, diff: v.diff, bottom: baseY + 8 };
  }

  /* ---------- hook: send 300 million, get 318 million back (giả sử) ---------- */
  var CAP = 300, INT = 18, TOT = 318, HX = 56, HW = 288;
  var W_CAP = r1(CAP / TOT * HW), W_INT = r1(HW - W_CAP);
  var figHook = card(
    L(200, 28, '318 triệu, cả vốn lẫn lãi', '318M total, capital + interest', 21, INK) +
    '<line x1="' + HX + '" y1="70" x2="' + r1(HX + HW) + '" y2="70" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<line x1="200" y1="70" x2="200" y2="84" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect class="bar" data-val="300" x="' + HX + '" y="84" width="' + W_CAP + '" height="40" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect class="bar" data-val="18" x="' + r1(HX + W_CAP) + '" y="84" width="' + W_INT + '" height="40" rx="4" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(r1(HX + W_CAP / 2), 111, '300', 20, BLUE) + F(r1(HX + W_CAP + W_INT / 2), 146, '18', 18, ORANGE) +
    L(135, 166, 'Tiền vốn gửi', 'Deposit', 21, BLUE) +
    L(320, 178, 'Tiền lãi', 'Interest', 21, ORANGE) +
    F(200, 232, '300 + 18 = 318', 22) +
    L(200, 266, 'Lãi suất bao nhiêu phần trăm?', 'What is the interest rate?', 21, PURPLE), 308);

  /* ---------- chain A: the shape ax + b = 0 ---------- */
  var figParts = card(
    L(200, 28, 'Phương trình bậc nhất một ẩn', 'Linear equation in one unknown', 21, PURPLE) +
    F(200, 102, [['a', PURPLE], ['x', BLUE], [' + ', INK], ['b', AMBER], [' = 0', INK]], 34) +
    '<line x1="140" y1="112" x2="100" y2="132" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<line x1="176" y1="112" x2="200" y2="132" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<line x1="236" y1="112" x2="310" y2="132" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    L(82, 158, 'a: hệ số', 'coefficient', 21, PURPLE) +
    L(200, 158, 'x: ẩn', 'unknown', 21, BLUE) +
    L(322, 158, 'b: tự do', 'constant', 21, AMBER) +
    F(200, 224, 'a ≠ 0', 26, RED) +
    L(200, 258, 'Nếu a = 0 thì mất ẩn x', 'If a = 0, x disappears', 21, MUTED), 298);

  /* three of the five rows pass: 2x − 5 = 0, −x + 1 = 0, 5y + 2 = 0 */
  var LIN = [
    { eq: '2x − 5 = 0', ok: true }, { eq: MINUS + 'x + 1 = 0', ok: true }, { eq: 'x² + 2 = 0', ok: false },
    { eq: '0 · x + 7 = 0', ok: false }, { eq: '5y + 2 = 0', ok: true }
  ];
  var figWhich = (function () {
    var s = L(200, 28, 'Dòng nào bậc nhất một ẩn?', 'Which rows are linear?', 21, PURPLE), y = 98;
    LIN.forEach(function (r) {
      s += '<rect class="row" data-ok="' + (r.ok ? 1 : 0) + '" x="84" y="' + (y - 26) + '" width="204" height="36" rx="9" fill="#ffffff" stroke="' + (r.ok ? GREEN : RED) + '" stroke-width="2.5"/>' +
        F(186, y, r.eq, 21, r.ok ? INK : RED);
      s += r.ok ? tick(304, y - 16, 0.9) : cross(304, y - 16, 0.9);
      y += 44;
    });
    return card(s, y - 4);
  })();
  /* the general recipe, shown on the balance: 4x + 10 = 0 has x = -5/2 */
  var figGen = (function () {
    var s = F(200, 30, 'ax + b = 0  →  x = −b : a', 22) + F(200, 62, '4x + 10 = 0  →  x = −5/2', 22, PURPLE);
    var b = balancePic({ left: [M.term(1, 1)], right: [M.term(-5 / 2, 0)] }, -5 / 2, 200, 102, 96, 18);
    return card(s + b.svg + F(200, b.bottom + 30, '4 · (−5/2) + 10 = 0', 19, GREEN), b.bottom + 46);
  })();

  /* ---------- chain B: a solution is what makes the two sides equal ---------- */
  var ROOT_EQ = { left: [M.term(4, 1), M.term(3, 0)], right: [M.term(1, 1), M.term(-3, 0)] };
  var ZERO_Y = 148, UNIT = 5;   // pixels; a column length is |value| * UNIT on both sides
  /** Two columns, one per side, standing on the zero line at x. */
  function valueBars(x) {
    var v = M.both(ROOT_EQ, x), s = '<line x1="44" y1="' + ZERO_Y + '" x2="364" y2="' + ZERO_Y + '" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
      F(32, ZERO_Y + 6, '0', 18, MUTED, 'end');
    [['Vế trái', 'Left side', 110, v.left, BLUE, '#dbeafe'], ['Vế phải', 'Right side', 290, v.right, AMBER, '#fef3c8']].forEach(function (c) {
      var h = Math.abs(c[3]) * UNIT, top = c[3] >= 0 ? r1(ZERO_Y - h) : ZERO_Y;
      s += '<rect class="bar" data-val="' + c[3] + '" x="' + (c[2] - 34) + '" y="' + top + '" width="68" height="' + r1(h) + '" rx="6" fill="' + c[5] + '" stroke="' + c[4] + '" stroke-width="2.5"/>' +
        F(c[2], c[3] >= 0 ? r1(top - 10) : r1(ZERO_Y + h + 22), String(c[3]).replace('-', MINUS), 20, c[4]) +
        L(c[2], 228, c[0], c[1], 21, c[4]);
    });
    return { svg: s + F(200, 92, 'x = ' + String(x).replace('-', MINUS), 22), values: v, diff: v.diff };
  }
  var figRootYes = (function () {
    var b = valueBars(-2);
    return card(F(200, 30, '4x + 3 = x − 3', 24) + F(200, 62, '−5 = −5', 22, GREEN) + tick(254, 54, 0.9) + b.svg +
      L(200, 290, 'Bằng nhau nên −2 là nghiệm', 'Equal, so −2 is a solution', 21, GREEN), 332);
  })();
  /* đổi sang x = 2 (11 ≠ −1) để không lộ x = 1 của m8-le-whatif-change-term */
  var figRootNo = (function () {
    var b = valueBars(2);
    return card(F(200, 30, '4x + 3 = x − 3', 24) + F(200, 62, '11 ≠ −1', 22, RED) + cross(254, 46, 0.9) + b.svg +
      L(200, 290, 'Khác nhau nên 2 không là nghiệm', 'Unequal, so 2 is not a root', 21, RED), 332);
  })();
  /* the solution set of 4x + 3 = x − 3 is {-2}: one point on the line */
  var figLine = (function () {
    var X0 = 52, U = 33, y = 114;
    var s = F(200, 30, '4x + 3 = x − 3', 22) + F(200, 60, '3x = −6  →  x = −2', 22, PURPLE);
    s += '<line x1="' + (X0 - 16) + '" y1="' + y + '" x2="' + r1(X0 + 7 * U + 8) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>' +
      arrow(X0 + 7 * U + 4, y, X0 + 7 * U + 20, y, INK, 3);
    for (var k = -2; k <= 5; k++) {
      var px = r1(X0 + (k + 2) * U), hot = k === -2;
      s += '<line class="nt" data-x="' + k + '" x1="' + px + '" y1="' + (y - 7) + '" x2="' + px + '" y2="' + (y + 7) + '" stroke="' + (hot ? PURPLE : MUTED) + '" stroke-width="' + (hot ? 4 : 2) + '"/>' +
        F(px, y + 28, String(k).replace('-', MINUS), 18, hot ? PURPLE : MUTED);
    }
    s += '<circle class="root" data-x="-2" cx="' + X0 + '" cy="' + y + '" r="11" fill="' + PURPLE + '" stroke="#ffffff" stroke-width="3"/>';
    return card(s + F(X0, y - 22, '(−2)', 20, PURPLE) + L(200, 182, 'Tập nghiệm S = {−2}', 'Solution set S = {−2}', 21, PURPLE) +
      L(200, 240, 'Bậc nhất có đúng một nghiệm', 'Linear has exactly one root', 21, MUTED), 282);
  })();

  /* ---------- chain C: the two transformation rules ---------- */
  var BASE_EQ = M.PRESETS[0].eq;                     // 3x − 9 = 0, solution x = 3
  var figMove = (function () {
    var b = balancePic(BASE_EQ, 3, 200, 52, 96, 18);  // level at x = 3
    var now = M.transpose(BASE_EQ, 'left', 1).moved.now, w = chipW(now, 18), y = b.bottom + 10;
    return card(F(200, 28, '3x − 9 = 0', 24) + b.svg +
      arrow(b.pans[0].xs[1], b.pans[0].y + 8, b.right.x - w / 2 - 12, y + 16, PURPLE, 3.5) + M.chip(now, r1(b.right.x - w / 2), y, { size: 18, w: w, moved: true }) +
      F(200, y + 70, '3x = 9', 24, GREEN) +
      L(200, y + 104, 'Chuyển vế thì đổi dấu', 'Crossing flips the sign', 21, PURPLE), y + 144);
  })();
    var DOUBLE = M.scale({ left: [M.term(1, 1)], right: [M.term(3, 0)] }, 2).eq;   // 2x = 6
  var figScaleBoth = (function () {
    var b = balancePic(DOUBLE, 3, 200, 56, 96, 18);
    return card(F(200, 28, 'x = 3  →  2x = 6', 20, BLUE) + b.svg + F(200, b.bottom + 26, '2 · 3 = 6', 20, GREEN) +
      L(200, b.bottom + 60, 'Cả hai đĩa cùng nhân đôi', 'Both pans double together', 21, BLUE), b.bottom + 100);
  })();
  var HALF = { left: [M.term(2, 1)], right: [M.term(3, 0)] };   // only the left pan was doubled
  var figOneSide = (function () {
    var b = balancePic(HALF, 3, 200, 56, 96, 18);
    return card(F(200, 28, 'x = 3  →  2x = 3 ?', 20, RED) + b.svg + F(200, b.bottom + 26, '6 ≠ 3', 20, RED) +
      L(200, b.bottom + 60, 'Nhân một vế thì cân nghiêng', 'Doubling one side tips it', 21, RED), b.bottom + 100);
  })();

  /* ---------- chain D: four steps with fresh example (x + 2)/3 − (x − 1)/4 = (2x + 1)/6 (LCD = 12, x = 3) ---------- */
  var figStep1 = card(
    F(200, 28, '(x + 2)/3 − (x − 1)/4 = (2x + 1)/6', 18) +
    L(200, 62, 'Mẫu chung nhỏ nhất là 12', 'Least common denominator is 12', 21, PURPLE) +
    frac(82, 138, '4(x + 2)', '12', 18) + F(144, 138, MINUS, 20) + frac(204, 138, '3(x − 1)', '12', 18) +
    F(266, 138, '=', 20) + frac(328, 138, '2(2x + 1)', '12', 18) +
    L(200, 196, 'Bước 1: đưa về cùng mẫu 12', 'Step 1: both sides over 12', 21, BLUE), 236);
  var figStep2 = card(
    F(200, 28, '(x + 2)/3 − (x − 1)/4 = (2x + 1)/6', 18) + arrow(200, 40, 200, 64, PURPLE, 3.5) +
    F(200, 92, '4(x + 2) − 3(x − 1) = 2(2x + 1)', 19, GREEN) +
    L(200, 128, 'Bước 2: nhân hai vế với 12', 'Step 2: multiply both by 12', 21, PURPLE) +
    F(86, 188, '12 : 3 = 4', 18, BLUE) + F(200, 188, '12 : 4 = 3', 18, BLUE) + F(314, 188, '12 : 6 = 2', 18, BLUE), 206);
  var figStep3 = card(
    F(200, 28, '4(x + 2) − 3(x − 1) = 2(2x + 1)', 19) + arrow(200, 40, 200, 64, PURPLE, 3.5) +
    F(200, 92, '4x + 8 − 3x + 3 = 4x + 2', 21, GREEN) +
    F(96, 140, '(−3) · (−1) = +3', 18, RED) +
    L(296, 136, 'Nhân từng hạng tử', 'Multiply each term', 21, RED), 178);
  var SPLIT_D = { left: [M.term(4, 1), M.term(-3, 1), M.term(-4, 1)], right: [M.term(2, 0), M.term(-8, 0), M.term(-3, 0)] };
  var figStep4 = (function () {
    var b = balancePic(SPLIT_D, 3, 200, 66, 96, 18);   // level: both sides are −9 at x = 3
    return card(F(200, 28, '4x + 8 − 3x + 3 = 4x + 2', 20) + arrow(200, 38, 200, 56, PURPLE, 3) + b.svg +
      F(200, b.bottom + 30, MINUS + '3x = −9  →  x = 3', 22, GREEN) +
      L(200, b.bottom + 66, 'Đưa ẩn sang trái, số sang phải', 'x-terms left, numbers right', 21, BLUE), b.bottom + 106);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var boxes = [
      { x: 100, y: 54, vi: 'Nghiệm', en: 'Solution', f: 'S = {−2}', c: GREEN },
      { x: 300, y: 54, vi: 'Chuyển vế', en: 'Transpose', f: MINUS + '9 → +9', c: PURPLE },
      { x: 100, y: 246, vi: 'Nhân hai vế', en: 'Both sides', f: '×2 hai bên', fe: '×2 both sides', c: BLUE },
      { x: 300, y: 246, vi: 'Khử mẫu', en: 'Clearing', f: '×12 hết mẫu', fe: '×12 clears them', c: ORANGE }
    ];
    var s = '';
    boxes.forEach(function (n) {
      s += '<line x1="200" y1="' + (n.y < 150 ? 120 : 182) + '" x2="' + n.x + '" y2="' + (n.y < 150 ? n.y + 48 : n.y - 48) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        '<rect x="' + (n.x - 86) + '" y="' + (n.y - 48) + '" width="172" height="' + (n.fe ? 124 : 96) + '" rx="12" fill="#ffffff" stroke="' + n.c + '" stroke-width="2.5"/>' +
        L(n.x, n.y - 18, n.vi, n.en, 21, n.c) + (n.fe ? L(n.x, n.y + 38, n.f, n.fe, 21, INK) : F(n.x, n.y + 38, n.f, 18, INK));
    });
    return card(s + '<rect x="112" y="120" width="176" height="62" rx="14" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      F(200, 146, 'ax + b = 0', 22, PURPLE) + F(200, 172, '(a ≠ 0)', 18, MUTED), 332);
  })();

  /* ---------- apply pictures (không lộ đáp án 214, 0,07, 25, 113) ---------- */
  var figMoney = card(
    L(200, 28, 'Tiền gửi 200 triệu, lãi 7%', 'Deposit 200M, rate 7%', 21, PURPLE) +
    '<rect class="bar" data-val="100" x="50" y="76" width="300" height="64" rx="6" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect class="bar" data-val="7" x="50" y="76" width="21" height="64" rx="6" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    L(210, 101, '100% = 200 triệu', '100% = 200 million', 21, INK) + F(60, 162, '7%', 19, ORANGE) +
    L(200, 194, 'Vốn + tiền lãi = ? triệu', 'Capital + interest = ? M', 21, GREEN), 234);

  var figTaxi = (function () {
    var X0 = 36, W = 328, y = 110, PER = W / 290;   // pixels per 1000 đồng: both parts share the scale
    var car = '<rect x="166" y="14" width="68" height="22" rx="6" fill="#facc15" stroke="' + AMBER + '" stroke-width="2"/>' +
      '<path d="M178,14 L186,4 L214,4 L222,14 Z" fill="#fef08a" stroke="' + AMBER + '" stroke-width="2"/>' +
      '<circle cx="182" cy="36" r="6" fill="' + INK + '"/><circle cx="218" cy="36" r="6" fill="' + INK + '"/>';
    var w0 = r1(40 * PER), w1 = r1(250 * PER);
    var s = car + L(200, 66, 'Mở cửa 40 nghìn, mỗi km 10 nghìn', 'Start 40k, each km 10k', 21, MUTED) +
      '<rect class="bar" data-val="40" x="' + X0 + '" y="' + y + '" width="' + w0 + '" height="36" rx="5" fill="#e0e7ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      F(X0 + w0 / 2, y + 25, '40', 18, PURPLE) +
      '<rect class="bar" data-val="250" x="' + r1(X0 + w0) + '" y="' + y + '" width="' + w1 + '" height="36" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      F(X0 + w0 + w1 / 2, y + 25, '? km', 20, BLUE) +
      '<line x1="' + X0 + '" y1="' + (y + 48) + '" x2="' + (X0 + W) + '" y2="' + (y + 48) + '" stroke="' + INK + '" stroke-width="2"/>' +
      L(200, y + 76, 'Tổng đồng hồ: 290 nghìn', 'Total meter: 290 thousand', 21, GREEN);
    return card(s, y + 116);
  })();

  /* C = (5/9)(F − 32): the two rulers share every position; mark 45 °C with "?" on F so 113 is not leaked */
  var figTemp = (function () {
    var X0 = 56, U = 5.6, yC = 104, yF = 176;
    var s = F(200, 28, 'C = (5/9)(F − 32)', 22, BLUE) +
      L(110, 62, 'Thước độ C', 'Celsius', 21, BLUE) +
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
    s += '<line class="mark" data-c="45" data-f="113" x1="' + mx + '" y1="' + (yC - 26) + '" x2="' + mx + '" y2="' + (yF + 38) + '" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
      F(mx, yC - 34, '45', 20, PURPLE) + F(mx, yF + 60, '?', 22, PURPLE);
    return card(s + L(110, 232, 'Thước độ F', 'Fahrenheit', 21, AMBER) +
      L(200, 290, 'Một vạch, hai số đo', 'One mark, two readings', 21, MUTED), 332);
  })();

  /* p-connect: thẻ −3 đứng trước ngoặc chứa 2 và −x; không ghi quy tắc, không vẽ cung nối */
  var picConnect = card(
    '<rect x="52" y="36" width="66" height="44" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' + F(85, 65, '−3', 22, RED) +
    '<rect x="136" y="28" width="212" height="60" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="150" y="38" width="84" height="40" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2"/>' + F(192, 65, '2', 21, ORANGE) +
    '<rect x="250" y="38" width="84" height="40" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' + F(292, 65, MINUS + 'x', 21, BLUE) +
    F(200, 130, MINUS + '3(2 − x) = ?', 24, GREEN), 152);

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
  var picChangeTerm = card('<rect x="44" y="18" width="312" height="52" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    F(200, 52, '5x − 3 = 12  →  x = 3', 22, BLUE) +
    arrow(86, 80, 86, 134, ORANGE, 4) + L(236, 102, 'Đổi −3 thành +7', 'Change −3 to +7', 21, ORANGE) +
    '<rect x="44" y="148" width="312" height="52" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    F(200, 182, '5x + 7 = 12  →  x = ?', 22, ORANGE), 216);

  KL.registerLesson({
    id: 'm8-linear-eq',
    version: 6,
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
      { vi: 'lãi suất', en: 'interest rate', note: q('giả sử lãi suất 6% nghĩa là 6/100 = 0,06; tiền lãi = tiền gửi × 0,06', 'suppose a rate of 6%, meaning 6/100 = 0.06; interest = deposit × 0.06') }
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
        scenario: q('Giả sử cô gửi tiết kiệm 300 triệu đồng, kỳ hạn một năm. Hết kỳ cô nhận về cả vốn lẫn lãi đúng 318 triệu đồng. Ngân hàng luôn nói lãi suất theo phần trăm của số tiền gửi.',
          'Suppose your aunt deposits 300 million dong for a one-year term. At the end she receives exactly 318 million, capital and interest together. The bank quotes the rate as a per cent of the deposit.'),
        figure: { svg: figHook,
          alt: q('Thanh nằm ngang dài 288 ô chia hai phần: phần xanh rộng 272 ô ghi 300 (tiền vốn), phần cam rộng 16 ô ghi 18 (tiền lãi). Bên dưới ghi 300 + 18 = 318 rồi đến câu hỏi lãi suất.',
            'A horizontal bar 288 units wide split in two: the blue part 272 units reads 300 (the capital), the orange part 16 units reads 18 (the interest). Below: 300 + 18 = 318 and then the rate question.') },
        prompt: q('Lãi suất một kỳ của cô là bao nhiêu phần trăm?', 'What is your aunt\'s rate for the term, in per cent?'),
        options: [
          { text: q('5%', '5%') },
          { text: q('6%', '6%') },
          { text: q('18%', '18%') }
        ],
        answer: 1,
        reveal: q('Đáp án là 6%. Tiền lãi là 318 − 300 = 18 triệu, nên lãi suất là 18 : 300 = 0,06 = 6%. Nhiều người buột miệng: lãi 18 triệu thì phải là 18%!\nHôm nay con giải các phương trình như 3x − 9 = 0 và 18 = 300 · r, hiểu rõ nghiệm là gì và vì sao hạng tử được phép chuyển vế.',
          'The answer is 6%. The interest is 318 − 300 = 18 million, so the rate is 18 : 300 = 0.06 = 6%. Many people blurt out: 18 million interest must mean 18%!\nToday you will solve equations such as 3x − 9 = 0 and 18 = 300 · r, knowing what a solution is and why a term may cross to the other side.')
      },

      explore: {
        intro: q('Cân hai đĩa: mỗi đĩa là một vế, mỗi thẻ là một hạng tử. Chọn phương trình ở hàng "Phương trình", đổi số ở hàng "Giá trị của x" để xem đĩa nào nặng hơn. Muốn đưa một thẻ sang đĩa kia thì bấm vào thẻ rồi bấm "Chuyển sang đĩa kia".',
          'A two-pan balance: each pan is one side, each chip is one term. Pick an equation from the first button row, then change the number in the "Value of x" row to see which pan is heavier. To send a chip to the other pan, tap the chip, then press "Move to the other pan".'),
        widget: 'm8-linear-eq/balance',
        tasks: [
          { id: 'move-term', auto: true, text: q('Đưa hết thẻ chứa x về một đĩa, các thẻ số sang đĩa kia. Thẻ vừa chuyển thay đổi gì?', 'Move every x-chip to one pan and every number-chip to the other. What changed about a chip that just crossed?') },
          { id: 'scale-both', auto: true, text: q('Bấm ×2 rồi :2, hoặc nút Khử mẫu. Thanh cân thế nào sau mỗi lần bấm?', 'Press ×2 then :2, or the Clear denominators button. How does the beam look after each press?') },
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
          /* c-form đổi sang tìm điều kiện của tham số m để khác p-form và không chép why.blocks[0] */
          { type: 'check', question: { id: 'c-form', type: 'mcq', skills: ['concept'],
            prompt: q('Để phương trình (m − 3)x + 5 = 0 là phương trình bậc nhất một ẩn x, số m phải thoả mãn gì?', 'For (m − 3)x + 5 = 0 to be a linear equation in x, what must hold for m?'),
            options: [
              { text: q('m ≠ 3', 'm ≠ 3'), correct: true, feedback: q('Đúng: hệ số của x là m − 3 phải khác 0, tức m ≠ 3.', 'Right: the coefficient m − 3 of x must be nonzero, so m ≠ 3.') },
              { text: q('m = 3', 'm = 3'), feedback: q('Khi m = 3 thì hệ số của x bằng 0, ẩn x biến mất khỏi phương trình.', 'At m = 3 the coefficient of x is 0, so x disappears.') },
              { text: q('m ≠ 0', 'm ≠ 0'), feedback: q('Khi m = 0 thì phương trình là −3x + 5 = 0, vẫn là bậc nhất một ẩn.', 'At m = 0 the equation is −3x + 5 = 0, which is still linear.') },
              { text: q('m ≠ −5', 'm ≠ −5'), feedback: q('Số 5 là hạng tử tự do b; điều kiện nằm ở hệ số m − 3 của x.', '5 is the free term b; the condition applies to the x-coefficient m − 3.') }
            ],
            explain: q('Phương trình bậc nhất một ẩn cần hệ số a của x khác 0: m − 3 ≠ 0, suy ra m ≠ 3.', 'A linear equation needs the x-coefficient nonzero: m − 3 ≠ 0, so m ≠ 3.'),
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
            { svg: figRootNo, alt: q('Cùng phương trình nhưng x = 2: cột xanh đứng trên đường 0 ghi 11, cột vàng ngắn hơn treo dưới đường 0 ghi −1, kèm dấu chéo đỏ và dòng 11 ≠ −1.',
              'Same equation at x = 2: the blue column stands above the zero line reading 11, the shorter yellow column hangs below it reading −1, with a red cross and the line 11 ≠ −1.'),
              text: q('Còn x = 2 thì vế trái là 11, vế phải là −1: hai số khác nhau nên 2 không phải nghiệm.',
                'At x = 2 the left side is 11 and the right side −1: different numbers, so 2 is not a solution.') },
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
            { svg: figMove, alt: q('Cân nằm ngang vì x = 3: đĩa trái có thẻ 3x và thẻ −9 màu đỏ, đĩa phải có số 0. Mũi tên tím đi từ thẻ −9 sang phía đĩa phải, nơi hiện ra thẻ 9 có viền đứt. Phía dưới ghi 3x = 9.',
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
          { type: 'callout', kind: 'model', text: q('Trên cân, mỗi đĩa là một vế, mỗi thẻ là một hạng tử. Chuyển thẻ sang đĩa kia thì **đổi dấu**; bấm ×2 thì **cả hai đĩa** cùng nhân đôi. Nút khử mẫu nhân hai vế với mẫu chung nhỏ nhất.',
            'On the balance each pan is one side and each chip one term. Moving a chip to the other pan **changes its sign**; pressing ×2 **doubles both pans**. The clear-denominators button multiplies both sides by the least common denominator.') },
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
          /* chain D dùng ví dụ riêng mẫu 3, 4, 6 (mẫu chung 12, x = 3) để không lộ p-clear / p-whatif / p-connect */
          { type: 'chain', title: q('Bốn bước đưa về dạng ax + b = 0', 'Four steps back to ax + b = 0'), items: [
            { svg: figStep1, alt: q('Trên là (x + 2)/3 − (x − 1)/4 = (2x + 1)/6. Dưới là ba phân số cùng mẫu 12: 4(x + 2)/12, trừ 3(x − 1)/12, bằng 2(2x + 1)/12.',
              'Top line (x + 2)/3 − (x − 1)/4 = (2x + 1)/6. Under it three fractions sharing denominator 12: 4(x + 2)/12, minus 3(x − 1)/12, equals 2(2x + 1)/12.'),
              text: q('Bước 1 chọn mẫu chung 12, vì 12 chia hết cho 3, cho 4 và cho 6.',
                'Step 1 puts both sides over 12, since 12 is divisible by 3, by 4 and by 6.') },
            { svg: figStep2, alt: q('Dòng trên là (x + 2)/3 − (x − 1)/4 = (2x + 1)/6; mũi tên tím chỉ xuống dòng xanh 4(x + 2) − 3(x − 1) = 2(2x + 1). Cuối hình: 12 : 3 = 4, 12 : 4 = 3, 12 : 6 = 2.',
              'Top line (x + 2)/3 − (x − 1)/4 = (2x + 1)/6; purple arrow drops to 4(x + 2) − 3(x − 1) = 2(2x + 1). Bottom facts: 12 : 3 = 4, 12 : 4 = 3, 12 : 6 = 2.'),
              text: q('Bước 2 nhân cả hai vế với 12 để khử mẫu. Nhân một vế thôi là phá phương trình.',
                'Step 2 multiplies both sides by 12 to clear the denominators. Multiplying one side alone breaks the equation.') },
            { svg: figStep3, alt: q('Trên là 4(x + 2) − 3(x − 1) = 2(2x + 1), mũi tên xuống dòng xanh 4x + 8 − 3x + 3 = 4x + 2, bên cạnh là ghi chú đỏ (−3) · (−1) = +3.',
              'Upper line 4(x + 2) − 3(x − 1) = 2(2x + 1), arrow down to 4x + 8 − 3x + 3 = 4x + 2, beside it the red note (−3) · (−1) = +3.'),
              text: q('Bước 3 bỏ dấu ngoặc: −3 nhân cả x lẫn −1, ra −3x + 3 chứ không phải −3x − 3.',
                'Step 3 removes brackets: −3 times both x and −1, giving −3x + 3, not −3x − 3.') },
            { svg: figStep4, alt: q('Cân nằm ngang: đĩa trái ba thẻ 4x, −3x, −4x; đĩa phải ba thẻ 2, −8, −3. Phía dưới ghi −3x = −9 rồi x = 3.',
              'A level balance: left pan chips 4x, −3x, −4x; right pan chips 2, −8, −3. Below: −3x = −9 then x = 3.'),
              text: q('Bước 4 chuyển rồi gom: −3x = −9, chia hai vế cho −3 được x = 3.',
                'Step 4 transposes and gathers: −3x = −9, divide both sides by −3 to get x = 3.') }
          ] },
          /* c-clear tách hẳn khỏi p-order: kiểm tra bẫy quên nhân hạng tử nguyên khi khử mẫu */
          { type: 'check', question: { id: 'c-clear', type: 'mcq', skills: ['reason'],
            prompt: q('Khi nhân cả hai vế của x/3 + 2 = 5 với 3 để khử mẫu, hạng tử số 2 biến thành gì?', 'When multiplying both sides of x/3 + 2 = 5 by 3 to clear denominators, what happens to the term 2?'),
            options: [
              { text: q('Biến thành số 6', 'Becomes the number 6'), correct: true, feedback: q('Đúng: mọi hạng tử ở cả hai vế đều nhân với 3, nên được x + 6 = 15 và x = 9.', 'Right: every term on both sides multiplies by 3, giving x + 6 = 15 and x = 9.') },
              { text: q('Giữ nguyên số 2', 'Stays unchanged at 2'), feedback: q('Quên nhân hạng tử nguyên sẽ cho x + 2 = 15, x = 13, thử lại 13/3 + 2 ≠ 5.', 'Skipping the integer term gives x + 2 = 15, x = 13, and 13/3 + 2 ≠ 5.') },
              { text: q('Chia nhỏ thành 2/3', 'Shrinks down to 2/3'), feedback: q('Ta đang nhân cả hai vế với 3, không phải chia cho 3.', 'We are multiplying both sides by 3, not dividing by 3.') },
              { text: q('Đổi dấu thành −6', 'Flips sign to −6'), feedback: q('Nhân với số dương 3 không đổi dấu các hạng tử.', 'Multiplying by positive 3 does not flip signs.') }
            ],
            explain: q('Nhân hai vế với 3 phải nhân từng hạng tử: x + 6 = 15, suy ra x = 9 (thử lại 9/3 + 2 = 5).', 'Multiply every term by 3: x + 6 = 15, so x = 9 (check: 9/3 + 2 = 5).') } },
          { type: 'callout', kind: 'myth', text: q('**"Giả sử lãi suất 6% thì 6% = 6."** Sai. 6% = 6/100 = 0,06, nên gửi 300 triệu một kỳ lãi 300 · 0,06 = 18 triệu. Lấy 300 · 6 ra 1800 triệu, vô lí.',
            '**"Suppose a 6% rate means 6% = 6."** Wrong. 6% = 6/100 = 0.06, so 300 million earns 300 · 0.06 = 18 million in a term. Using 300 · 6 gives 1800 million, which is absurd.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Ở giữa là ô tím ax + b = 0 kèm (a ≠ 0). Bốn ô quanh: nghiệm S = {−2}; chuyển vế −9 → +9; nhân hai vế ×2 hai bên; khử mẫu ×12 hết mẫu. Các đoạn nối từ ô giữa ra bốn ô.',
            'Centre: a purple box ax + b = 0 with (a ≠ 0). Four boxes around it: solution S = {−2}; transposing −9 → +9; doubling both sides ×2; clearing denominators ×12. Short links join the centre to the four boxes.') },
        keyPoints: [
          { svg: figParts, alt: q('Ô ax + b = 0 với a hệ số, x ẩn, b tự do và điều kiện a ≠ 0.', 'The box ax + b = 0 with a the coefficient, x the unknown, b free, and the condition a ≠ 0.'),
            text: q('Là ax + b = 0, với a ≠ 0.', 'It is ax + b = 0 with a ≠ 0.') },
          { svg: figRootYes, alt: q('Hai cột cùng giá trị −5 khi x = −2, kèm dấu tích.', 'Two columns of the same value −5 at x = −2, with a tick.'),
            text: q('Nghiệm làm hai vế bằng nhau.', 'A solution makes both sides equal.') },
          { svg: figMove, alt: q('Thẻ −9 bay sang đĩa phải và hiện ra thành thẻ 9.', 'The chip −9 flies to the right pan and shows up as 9.'),
            text: q('Chuyển vế thì đổi dấu hạng tử.', 'A transposed term changes sign.') },
          { svg: figScaleBoth, alt: q('Cả hai đĩa cùng nhân đôi thì cân vẫn ngang.', 'Both pans double and the beam stays level.'),
            text: q('Nhân hay chia phải làm hai vế.', 'Multiply or divide both sides, never one.') },
          { svg: figStep2, alt: q('Nhân hai vế với 12 làm biến mất các mẫu số.', 'Multiplying both sides by 12 makes every denominator vanish.'),
            text: q('Khử mẫu trước, chuyển vế sau.', 'Clear denominators, then transpose.') }
        ],
        links: [
          { lesson: 'm8-poly-ops', note: q('Bước 3 bỏ dấu ngoặc chính là nhân đơn thức với đa thức: −3(x − 1) = −3x + 3. Quy tắc đổi dấu khi trừ đa thức con dùng ở đây cũng lấy từ bài đó.',
            'Step 3 removes brackets by multiplying a monomial with a polynomial: −3(x − 1) = −3x + 3. The sign-change rule for subtracting polynomials comes from that lesson too.') },
          { lesson: 'm7-rational', note: q('Khử mẫu cần mẫu chung nhỏ nhất: các mẫu 3, 4, 6 có mẫu chung 12. Số 0,06 dùng trong bài toán lãi suất cũng là một số hữu tỉ.',
            'Clearing denominators needs the least common denominator: 3, 4 and 6 share 12. The number 0.06 in the interest example is a rational number as well.') },
          { lesson: 'm8-fractions-alg-ops', note: q('Khi mẫu chứa ẩn, ví dụ (x + 1)/(x − 2), con phải cộng trừ phân thức đại số trước rồi mới khử mẫu.',
            'When a denominator holds the unknown, such as (x + 1)/(x − 2), combine the algebraic fractions first, then clear denominators.') }
        ]
      },

      practice: {
        questions: [
          /* p-form: đưa về dạng ax + b = 0 để nhận diện phương trình bậc nhất một ẩn (khác c-form và why.blocks[0]) */
          { id: 'p-form', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: q('Thu gọn về dạng ax + b = 0, phương trình nào là phương trình bậc nhất một ẩn?', 'After simplifying to ax + b = 0, which equation is linear in one unknown?'),
            options: [
              { text: q('4x − 7 = 2x + 1', '4x − 7 = 2x + 1'), correct: true, feedback: q('Đúng: chuyển vế được 2x − 8 = 0, một ẩn x, hệ số a = 2 ≠ 0.', 'Right: transposing gives 2x − 8 = 0, one unknown x with a = 2 ≠ 0.') },
              { text: q('3x + 2 = 3x − 5', '3x + 2 = 3x − 5'), feedback: q('Chuyển vế hai hạng tử 3x triệt tiêu, còn 0 · x + 7 = 0 nên không phải bậc nhất.', 'Transposing cancels 3x, leaving 0 · x + 7 = 0, which is not linear.') },
              { text: q('x(x − 1) = 4', 'x(x − 1) = 4'), feedback: q('Khai triển thành x² − x − 4 = 0, có số mũ 2 nên là bậc hai.', 'Expanding gives x² − x − 4 = 0, exponent 2, so it is quadratic.') },
              { text: q('2x − 3y = 6', '2x − 3y = 6'), feedback: q('Có hai ẩn x và y, nhiều hơn một ẩn.', 'It carries two unknowns, x and y, more than one.') }
            ],
            explain: q('Thu gọn trước rồi đếm số ẩn, xem số mũ lớn nhất có bằng 1 và hệ số a có khác 0 không.', 'Simplify first, then count unknowns, check exponent 1 and ensure a ≠ 0.') },

          { id: 'p-sol', type: 'mcq', kind: 'explain', skills: ['reason'],
            prompt: q('x = −1 là nghiệm của 5x + m = 3x − 4. Số m bằng bao nhiêu?', 'x = −1 is the solution of 5x + m = 3x − 4. What is m?'),
            hint: q('Thay x = −1 vào cả hai vế, rồi tìm m.', 'Put x = −1 into both sides, then find m.'),
            options: [
            { text: q('m = −2', 'm = −2'), correct: true,
              feedback: q('Đúng. Thay x = −1 được −5 + m = −7, nên m = −2.', 'Right. Put x = −1: −5 + m = −7, so m = −2.') },
            { text: q('m = −12', 'm = −12'),
              feedback: q('Con lấy −7 − 5. Chuyển −5 sang vế phải phải đổi thành +5.', 'You did −7 − 5. When −5 crosses to the right it becomes +5.') },
            { text: q('m = 2', 'm = 2'),
              feedback: q('Con tính −7 + 5 ra 2. Kết quả phải mang dấu âm.', 'You worked out −7 + 5 as 2. The result must be negative.') },
            { text: q('m = 4', 'm = 4'),
              feedback: q('Con tính 3 · (−1) − 4 thành 3 − 4 = −1. Phải là −3 − 4 = −7.', 'You worked out 3 · (−1) − 4 as 3 − 4 = −1. It is −3 − 4 = −7.') }
          ],
            explain: q('x là nghiệm nên hai vế bằng nhau: 5 · (−1) + m = 3 · (−1) − 4. Thử lại: −5 − 2 = −7.', 'x is a solution, so the sides are equal: 5 · (−1) + m = 3 · (−1) − 4. Check: −5 − 2 = −7.')},

          { id: 'p-error', type: 'mcq', kind: 'find-error', skills: ['reason'],
            prompt: q('Tuấn viết 5x + 10 = 45; 5x = 45 − 10; 5x = 35; x = 35 − 5 = 30. Tuấn sai ở bước nào?', 'Tuan writes 5x + 10 = 45; 5x = 45 − 10; 5x = 35; x = 35 − 5 = 30. Which step is wrong?'),
            options: [
            { text: q('Bước tìm x từ 5x = 35', 'Finding x from 5x = 35'), correct: true,
              feedback: q('Đúng. 5 là hệ số nhân với x, nên phải chia hai vế cho 5, không phải trừ 5.', 'Right. 5 multiplies x, so divide both sides by 5 instead of subtracting 5.') },
            { text: q('Bước chuyển số 10 sang vế phải', 'Moving 10 to the right side'),
              feedback: q('+10 sang vế phải thành −10. Bước này đúng.', '+10 becomes −10 on the right. This step is right.'),
              gate: { prompt: q('Chuyển +10 của 5x + 10 = 45 sang vế phải thì được gì?', 'Move +10 of 5x + 10 = 45 to the right side. What do you get?'), options: [
                { text: q('5x = 45 − 10', '5x = 45 − 10'), correct: true },
                { text: q('5x = 45 + 10', '5x = 45 + 10') },
                { text: q('5x = 10 − 45', '5x = 10 − 45') }
              ] } },
            { text: q('Bước tính 45 − 10', 'Working out 45 − 10'),
              feedback: q('45 − 10 = 35 là đúng. Con xem bước sau đó.', '45 − 10 = 35 is right. Look at the step after it.') },
            { text: q('Không sai bước nào', 'No step is wrong'),
              feedback: q('Thay x = 30 thì 5 · 30 + 10 = 160, khác 45.', 'Put x = 30: 5 · 30 + 10 = 160, not 45.') }
          ],
            explain: q('Hạng tử thì chuyển vế đổi dấu. Hệ số thì chia hai vế cho nó.', 'A term crosses with a sign change. A coefficient is removed by dividing both sides by it.'),
            variants: [
            { prompt: q('Từ 5x = 35, phép tính nào cho đúng x?', 'From 5x = 35, which calculation gives x?'),
              options: [
                { text: q('35 : 5', '35 : 5'), correct: true,
                  feedback: q('5 nhân với x nên làm ngược lại là chia cho 5.', '5 multiplies x, so the reverse is dividing by 5.') },
                { text: q('35 − 5', '35 − 5'),
                  feedback: q('5 nhân với x nên làm ngược lại là chia cho 5.', '5 multiplies x, so the reverse is dividing by 5.') },
                { text: q('35 · 5', '35 · 5'),
                  feedback: q('5 nhân với x nên làm ngược lại là chia cho 5.', '5 multiplies x, so the reverse is dividing by 5.') }
              ],
              explain: q('5 nhân với x nên làm ngược lại là chia cho 5.', '5 multiplies x, so the reverse is dividing by 5.') },
            { prompt: q('Nghiệm đúng của 5x + 10 = 45 là số nào?', 'Which number really solves 5x + 10 = 45?'),
              options: [
                { text: q('x = 7', 'x = 7'), correct: true,
                  feedback: q('Thử lại: 5 · 7 + 10 = 45. Số 11 là do lấy (45 + 10) : 5; số 35 mới là 5x.', 'Check: 5 · 7 + 10 = 45. 11 comes from (45 + 10) : 5; 35 is only 5x.') },
                { text: q('x = 30', 'x = 30'),
                  feedback: q('Thử lại: 5 · 7 + 10 = 45. Số 11 là do lấy (45 + 10) : 5; số 35 mới là 5x.', 'Check: 5 · 7 + 10 = 45. 11 comes from (45 + 10) : 5; 35 is only 5x.') },
                { text: q('x = 11', 'x = 11'),
                  feedback: q('Thử lại: 5 · 7 + 10 = 45. Số 11 là do lấy (45 + 10) : 5; số 35 mới là 5x.', 'Check: 5 · 7 + 10 = 45. 11 comes from (45 + 10) : 5; 35 is only 5x.') },
                { text: q('x = 35', 'x = 35'),
                  feedback: q('Thử lại: 5 · 7 + 10 = 45. Số 11 là do lấy (45 + 10) : 5; số 35 mới là 5x.', 'Check: 5 · 7 + 10 = 45. 11 comes from (45 + 10) : 5; 35 is only 5x.') }
              ],
              explain: q('Thử lại: 5 · 7 + 10 = 45. Số 11 là do lấy (45 + 10) : 5; số 35 mới là 5x.', 'Check: 5 · 7 + 10 = 45. 11 comes from (45 + 10) : 5; 35 is only 5x.') }
          ]},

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
            prompt: q('Bạn Chi giải (x − 2)/2 + x/3 = 4 nhưng các dòng bị xáo trộn. Con xếp lại cho đúng thứ tự.', 'Chi solves (x − 2)/2 + x/3 = 4, but the lines are mixed up. Put them in the right order.'),
            items: [
              { text: q('3(x − 2) + 2x = 24', '3(x − 2) + 2x = 24') },
              { text: q('3x − 6 + 2x = 24', '3x − 6 + 2x = 24') },
              { text: q('5x = 30', '5x = 30') },
              { text: q('x = 6', 'x = 6') }
            ],
            wrongFeedback: q('Dòng nào còn dấu ngoặc? Dòng ấy có trước khi bỏ ngoặc.', 'Which line still has a bracket? It comes before the bracket is removed.'),
            explain: q('Nhân hai vế với 6 để khử mẫu, bỏ ngoặc, chuyển vế và thu gọn, rồi chia cho 5.', 'Multiply both sides by 6 to clear denominators, remove the bracket, transpose and simplify, then divide by 5.')},

          /* p-connect: viết lại 3 phương án dứt khoát chỉ 1 đáp án đúng, hình dùng thẻ nhân tử không lộ đáp án */
          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason'],
            prompt: q('Bỏ ngoặc −3(2 − x) trong 4x − 3(2 − x) = 8 thì được gì?', 'Remove the bracket −3(2 − x) in 4x − 3(2 − x) = 8. What do you get?'),
            figure: {
              svg: picConnect,
              alt: q('Thẻ −3 đặt trước dấu ngoặc chứa hai thẻ 2 và −x, kết quả là dấu hỏi.', 'Tile −3 in front of a bracket holding tiles 2 and −x, with a question mark for the result.')
            },
            options: [
            { text: q('−6 + 3x', '−6 + 3x'), correct: true,
              feedback: q('Đúng. (−3) · 2 = −6 và (−3) · (−x) = +3x.', 'Right. (−3) · 2 = −6 and (−3) · (−x) = +3x.') },
            { text: q('−6 − 3x', '−6 − 3x'),
              feedback: q('Âm nhân âm ra dấu gì? Con xem lại dấu của tích (−3) · (−x) nhé.', 'What sign do you get when multiplying two negatives? Recheck the sign of (−3) × (−x).') },
            { text: q('−6 − x', '−6 − x'),
              feedback: q('Con chỉ nhân −3 với 2. Phải nhân với cả −x.', 'You multiplied −3 by 2 only. It must multiply −x as well.') }
          ],
            explain: q('Nhân đơn thức với từng hạng tử trong ngoặc, như bài nhân đa thức. Phương trình thành 7x = 14.', 'Multiply the monomial by each term inside, as with polynomials. The equation becomes 7x = 14.')},

          { id: 'p-clear', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: q('Số dương nhỏ nhất nào nhân vào cả hai vế của (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10 làm hết mọi mẫu số?', 'What is the smallest positive number that, multiplied through (x + 1)/2 − (2x − 3)/5 = (3x − 1)/10, removes every denominator?'),
            answer: 10, tolerance: 0,
            hint: q('Tìm số nhỏ nhất chia hết cho cả ba mẫu 2, 5 và 10.', 'Find the smallest number divisible by all three denominators 2, 5 and 10.'),
            commonErrors: [
              { value: 2, feedback: q('Nhân 2 thì hết mẫu 2, còn mẫu 5 và 10 vẫn nguyên.', 'Times 2 clears the 2 but leaves 5 and 10 below.') },
              { value: 5, feedback: q('Nhân 5 thì còn mẫu 2 và mẫu 10, chưa khử xong.', 'Times 5 leaves denominators 2 and 10, so fractions remain.') },
              { value: 7, feedback: q('7 là tổng 2 + 5 chứ không phải mẫu chung; mẫu chung phải chia hết cho từng mẫu.', '7 is 2 + 5, not a common denominator; it must be divisible by each one.') },
              { value: 100, feedback: q('100 cũng khử được mẫu, nhưng còn số nhỏ hơn chia hết cho cả 2, 5 và 10.', '100 clears them too, but a smaller number is also divisible by 2, 5 and 10.') }
            ],
            wrongFeedback: q('Tìm số nhỏ nhất chia hết cho cả 2, 5 và 10.', 'Look for the smallest number divisible by 2, 5 and 10.'),
            explain: q('Với mẫu chung 10 được 5(x + 1) − 2(2x − 3) = 3x − 1, không còn phân số nào.', 'With denominator 10 the line becomes 5(x + 1) − 2(2x − 3) = 3x − 1, no fractions left.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
          { id: 'm8-le-whatif-change-term', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: q('Phương trình 5x − 3 = 12 có nghiệm x = 3. Nếu đổi hạng tử −3 thành +7 để thành 5x + 7 = 12, nghiệm x mới là bao nhiêu?', 'The equation 5x − 3 = 12 has solution x = 3. If −3 changes to +7 to make 5x + 7 = 12, what is the new value of x?'),
            figure: { svg: picChangeTerm, alt: q('Hàng trên ghi 5x − 3 = 12 cho nghiệm x = 3, mũi tên đổi −3 thành +7 xuống hàng dưới ghi 5x + 7 = 12 với x = ?.', 'Top shows 5x − 3 = 12 giving x = 3; arrow changes −3 to +7 for 5x + 7 = 12 with x = ?.') },
            options: [
              { text: q('x = 1', 'x = 1'), correct: true, feedback: q('Đúng! Chuyển +7 sang vế phải thành −7 ta có 5x = 12 − 7 = 5, suy ra x = 1.', 'Right! Moving +7 to the right as −7 gives 5x = 12 − 7 = 5, so x = 1.') },
              { text: q('x = 3,8', 'x = 3.8'), feedback: q('Con lấy 12 + 7 = 19 rồi chia 5, tức là quên đổi dấu +7 thành −7 khi chuyển vế.', 'You computed (12 + 7)/5 = 3.8, forgetting to flip +7 to −7 when moving it across.') },
              { text: q('x = −1', 'x = −1'), feedback: q('Con kiểm tra lại dấu của 12 − 7 trước khi chia cho 5 nhé.', 'Recheck the sign of 12 − 7 before dividing by 5.') }
            ],
            explain: q('Từ 5x + 7 = 12, chuyển +7 sang vế phải đổi thành −7: 5x = 5 ⇒ x = 1.', 'From 5x + 7 = 12, subtract 7 from both sides: 5x = 5, so x = 1.') }
        ]
      },

      apply: {
        intro: q('Tiền lãi ngân hàng, đồng hồ taxi, nhiệt kế: mỗi cái là một phương trình bậc nhất. Con giải rồi trả lời kèm đơn vị.',
          'Bank interest, a taxi meter, a thermometer: each one is a linear equation. Solve it and answer with units.'),
        figure: { svg: figTemp,
          alt: q('Hai thước song song: thước trên là độ C từ 0 đến 50, thước dưới là độ F từ 32 đến 122, các vạch thẳng hàng. Một đường đứt ngang vị trí 45 °C nối xuống dấu hỏi ở thước độ F.',
            'Two parallel rulers: top degrees C from 0 to 50, bottom degrees F from 32 to 122, ticks aligned. A dashed line at 45 °C drops down to a question mark on Fahrenheit.') },
        questions: [
          { id: 'a-rate', type: 'mcq', kind: 'real-world', skills: ['apply', 'visual'],
            prompt: q('Giả sử gửi 200 triệu với lãi suất 7% một kỳ. Hết kỳ nhận về bao nhiêu cả vốn lẫn lãi?', 'Suppose you deposit 200 million at a 7% rate for one term. How much comes back, capital plus interest?'),
            figure: { svg: figMoney,
              alt: q('Thanh dài 300 ô biểu diễn 100% tức 200 triệu; phần cam rộng 21 ô ghi 7%. Bên dưới hỏi tổng vốn và tiền lãi.',
                'A bar 300 units wide for 100%, that is 200 million; an orange part 21 units wide marked 7%. Below asks for capital plus interest.') },
            options: [
              { text: q('214 triệu đồng', '214 million dong'), correct: true, feedback: q('Đúng: 7% của 200 là 14, nên nhận về 200 + 14 = 214.', 'Right: 7% of 200 is 14, so 200 + 14 = 214 comes back.') },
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
            prompt: q('Giả sử gửi 150 triệu đồng, hết kỳ được 10,5 triệu đồng tiền lãi. Lãi suất r là nghiệm của 150r = 10,5. Nhập r dạng số thập phân.', 'Suppose you deposit 150 million dong and earn 10.5 million interest for the term. The rate r solves 150r = 10.5. Enter r as a decimal.'),
            answer: 0.07, tolerance: 0.0001, unit: q('lần tiền gửi', 'times the deposit'),
            hint: q('150 là hệ số của r. Làm sao để vế trái chỉ còn r?', '150 is the coefficient of r. How do you leave r alone?'),
            commonErrors: [
              { value: 7, feedback: q('7 là số phần trăm. Đề hỏi r dạng số thập phân.', '7 is the number of per cent. The question asks for r as a decimal.') },
              { value: 0.7, feedback: q('Dấu phẩy lệch một chữ số. Thử lại: 150 · 0,7 = 105.', 'The decimal point is one place off. Check: 150 · 0.7 = 105.') },
              { value: 139.5, feedback: q('Con lấy 150 − 10,5. 150 nhân với r nên phải chia.', 'You did 150 − 10.5. 150 multiplies r, so divide.') },
              { value: 0.007, feedback: q('Dấu phẩy lệch một chữ số. Thử lại: 150 · 0,007 = 1,05.', 'The decimal point is one place off. Check: 150 · 0.007 = 1.05.') }
            ],
            wrongFeedback: q('Chia cả hai vế cho 150.', 'Divide both sides by 150.'),
            explain: q('r = 10,5 : 150 = 0,07, tức lãi suất 7% một kỳ.', 'r = 10.5 : 150 = 0.07, a rate of 7% for the term.')},

          { id: 'a-taxi', type: 'mcq', kind: 'real-world', skills: ['apply', 'visual'],
            prompt: q('Giả sử taxi tính 40 nghìn đồng mở cửa, thêm 10 nghìn đồng mỗi ki-lô-mét. Đồng hồ hiện 290 nghìn đồng. Xe đi bao nhiêu ki-lô-mét?', 'Suppose a taxi charges 40 thousand dong to start plus 10 thousand per kilometre. The meter shows 290 thousand. How far did the ride go?'),
            figure: { svg: figTaxi,
              alt: q('Một thanh dài 290 nghìn đồng gồm phần mở cửa 40 nghìn và phần tính theo số ki-lô-mét chưa biết.',
                'A bar of 290 thousand dong made of a 40 thousand starting fee and a part for an unknown number of kilometres.') },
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
              { value: 49, feedback: q('Con lấy 81 − 32. F − 32 = 81 nên phải cộng 32.', 'You did 81 − 32. Since F − 32 = 81, add 32.') },
              { value: 25, feedback: q('25 đến từ 45 · 5/9, tức là con đang đổi từ F sang C.', '25 comes from 45 · 5/9, converting the wrong way, F to C.') }
            ],
            wrongFeedback: q('Nhân hai vế với 9/5 trước, rồi cộng 32 cho cả hai vế.', 'Multiply both sides by 9/5 first, then add 32 to both sides.'),
            explain: q('F − 32 = 45 · 9/5 = 81, vậy F = 81 + 32 = 113.', 'F − 32 = 45 · 9/5 = 81, so F = 81 + 32 = 113.') }
        ],
        mission: q('Giả sử nhà con gửi tiết kiệm với lãi suất 7% một kỳ, hết kỳ nhận 535 triệu đồng cả vốn lẫn lãi. Tìm số tiền đã gửi.',
          'Suppose your family deposits money at 7% for one term and receives 535 million dong in total afterwards. Find the deposit.')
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
            back: q('Đưa hai vế về cùng mẫu, nhân hai vế với mẫu chung để khử mẫu, bỏ dấu ngoặc, chuyển hạng tử chứa x sang trái rồi gom.', 'Put both sides over a common bottom, multiply both sides by it, remove brackets, move x-terms left and gather.'),
            figure: { svg: figStep2, alt: q('Nhân hai vế với 12 làm hết các mẫu số.', 'Multiplying both sides by 12 clears every denominator.') } },
          { id: 'lai-suat', front: q('Giả sử lãi suất 6% viết dạng số thập phân thế nào? Tiền lãi tính ra sao?', 'Suppose a 6% rate: how is it written as a decimal, and how do you compute the interest?'),
            back: q('6% = 6/100 = 0,06. Tiền lãi = tiền gửi · 0,06, nên 300 triệu một kỳ lãi 18 triệu.', '6% = 6/100 = 0.06. Interest = deposit · 0.06, so 300 million earns 18 million in one term.') },
          { id: 'taxi', front: q('Từ 12x + 30 = 210, vì sao bước đầu là trừ 30 ở cả hai vế?', 'From 12x + 30 = 210, why is the first step subtracting 30 on both sides?'),
            back: q('Để vế trái chỉ còn 12x = 180, rồi chia 12 được x = 15 km. Trừ một vế thôi thì cân nghiêng ngay.', 'So the left side becomes 12x = 180, then divide by 12 to get x = 15 km. Subtracting on one side only tips the balance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
