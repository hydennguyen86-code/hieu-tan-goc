/* Luyện kĩ năng Toán 9 học kì 2: 24 kĩ năng của 12 bài (m9-parabola … m9-sphere), mỗi kĩ năng 2 câu
 * (de1 thông hiểu, de2 vận dụng), 48 câu, 6 bộ, mỗi bộ 8 câu.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan8-hinh-xac-suat.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Kí hiệu, thuật ngữ theo bài gốc trong lessons/ (SGK Toán 9 tập hai, Kết nối tri thức). Số liệu, tình huống, hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh ứng với lựa chọn đó.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ, không ghi đáp số.
 * Kiểm: tests/drills-toan9-hoc-ki-2.test.js (tính lại đáp số, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', GRID = '#dbe3ec', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', WARM = '#fde68a';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 100) / 100).toString(); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '"' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có đường chân tại P. s là chuỗi chung, hoặc [vi, en] khi hai thứ tiếng khác nhau (EN hiện thay VI ở cùng chỗ). */
  function text(P, s, opt) {
    opt = opt || {};
    function one(str, cls) {
      return '<text x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (opt.color || INK) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + str + '</text>';
    }
    return typeof s === 'string' ? one(s) : '<g class="bi-svg">' + one(s[0], 'vi') + one(s[1], 'en en-swap') + '</g>';
  }
  function pts(list) { return list.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  function poly(list, fill, w) { return '<polygon points="' + pts(list) + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>'; }
  function curve(list, color, w) { return '<polyline points="' + pts(list) + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="' + (w || 3.5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="4.5" fill="' + (color || INK) + '"/>'; }
  function ring(C, r, fill) { return '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + f(r) + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /** Điểm cách C một khoảng r, theo góc a độ, ngược chiều kim đồng hồ tính từ tia nằm ngang sang phải. */
  function on(C, r, a) { var t = a * Math.PI / 180; return [C[0] + r * Math.cos(t), C[1] - r * Math.sin(t)]; }
  /** Cung nhỏ đánh dấu góc: tâm V, bán kính r, từ góc a đến góc b (a < b). */
  function mark(V, r, a, b, color) {
    var P = on(V, r, a), Q = on(V, r, b);
    return '<path d="M' + f(P[0]) + ' ' + f(P[1]) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + f(Q[0]) + ' ' + f(Q[1]) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="3"/>';
  }
  function wedge(C, r, a, b, fill) {
    var P = on(C, r, a), Q = on(C, r, b);
    return '<path d="M' + f(C[0]) + ' ' + f(C[1]) + ' L' + f(P[0]) + ' ' + f(P[1]) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + f(Q[0]) + ' ' + f(Q[1]) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function dirOf(V, P) { return Math.atan2(V[1] - P[1], P[0] - V[0]) * 180 / Math.PI; }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q) {
    function u(T) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [(T[0] - V[0]) / L * 13, (T[1] - V[1]) / L * 13]; }
    var a = u(P), b = u(Q);
    return '<path d="M' + f(V[0] + a[0]) + ' ' + f(V[1] + a[1]) + ' L' + f(V[0] + a[0] + b[0]) + ' ' + f(V[1] + a[1] + b[1]) + ' L' + f(V[0] + b[0]) + ' ' + f(V[1] + b[1]) +
      '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** Mũi tên hai đầu để ghi kích thước (đoạn nằm ngang). */
  function span(x1, x2, y) {
    function head(x, d) { return line([x, y], [x + d, y - 6], { w: 2, color: SOFT }) + line([x, y], [x + d, y + 6], { w: 2, color: SOFT }); }
    return line([x1, y], [x2, y], { w: 2, color: SOFT, cls: 'span' }) + head(x1, 9) + head(x2, -9);
  }
  function axisTip(P, up) { var x = P[0], y = P[1]; return '<path d="' + (up ? 'M' + f(x) + ' ' + f(y - 9) + ' L' + f(x - 6) + ' ' + f(y + 3) + ' L' + f(x + 6) + ' ' + f(y + 3) : 'M' + f(x + 9) + ' ' + f(y) + ' L' + f(x - 3) + ' ' + f(y - 6) + ' L' + f(x - 3) + ' ' + f(y + 6)) + ' Z" fill="' + INK + '"/>'; }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  (function () {   // bảng giá trị hai hàng, bốn cột
    var s = '', w = 85, h = 46, x0 = 30, y0 = 12;
    [['x', '−2', '0', '4'], ['y', '14', '0', '?']].forEach(function (row, r) {
      row.forEach(function (v, i) {
        var x = x0 + i * w, y = y0 + r * h;
        s += poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], i ? 'none' : FILL, 2) + text([x + w / 2, y + 30], v, { color: v === '?' ? RED : INK });
      });
    });
    FIG['m9-pb-values-de1'] = svg(116, s, 'Bảng giá trị của hàm số y = ax²: x = −2 thì y = 14, x = 0 thì y = 0, x = 4 thì chưa biết y.', 'Table of values of y = ax²: y = 14 at x = −2, y = 0 at x = 0, y unknown at x = 4.');
  })();
  (function () {   // y = −0,5x² trên lưới, 36 đơn vị hình cho 1
    var u = 36, X = 200, Y = 76, s = '', i, c = [];
    function at(x, y) { return [X + x * u, Y - y * u]; }
    for (i = -4; i <= 4; i++) s += line(at(i, 1), at(i, -5), { color: GRID, w: 1.5, cls: 'grid' });
    for (i = -5; i <= 1; i++) s += line(at(-4, i), at(4, i), { color: GRID, w: 1.5, cls: 'grid' });
    s += line(at(-4.2, 0), at(4.4, 0), { w: 2 }) + axisTip(at(4.4, 0)) + line(at(0, -5.2), at(0, 1.4), { w: 2 }) + axisTip(at(0, 1.4), true);
    for (i = -31; i <= 31; i++) c.push(at(i / 10, -0.5 * i * i / 100));
    s += curve(c) + dot(at(2, -2), RED);
    s += text([374, 66], 'x') + text([218, 26], 'y') + text([188, 68], 'O') + text([at(2, 0)[0], 68], '2', { color: SOFT }) + text([at(-2, 0)[0], 68], '−2', { color: SOFT });
    s += text([192, at(0, -2)[1] + 7], '−2', { color: SOFT, anchor: 'end' }) + text([192, at(0, -4)[1] + 7], '−4', { color: SOFT, anchor: 'end' });
    FIG['m9-pb-graph-de1'] = svg(270, s, 'Mặt phẳng toạ độ có lưới ô vuông. Parabol đỉnh O, nằm dưới trục Ox, đi qua điểm có hoành độ 2 và tung độ −2.', 'A coordinate grid. A parabola with vertex O lies below the x-axis and passes through the point with x-coordinate 2 and y-coordinate −2.');
  })();
  (function () {   // y = 0,5(x − 3)²: đỉnh nằm trên trục Ox
    var u = 40, X = 80, Y = 200, s = '', c = [], i;
    function at(x, y) { return [X + x * u, Y - y * u]; }
    for (i = 1; i <= 59; i++) c.push(at(i / 10, 0.5 * Math.pow(i / 10 - 3, 2)));
    s += line(at(-1.2, 0), at(7, 0), { w: 2 }) + axisTip(at(7, 0)) + line(at(0, -0.6), at(0, 4.4), { w: 2 }) + axisTip(at(0, 4.4), true) + curve(c) + dot(at(3, 0), RED);
    s += text([360, 188], 'x') + text([62, 32], 'y') + text([66, 220], 'O');
    FIG['m9-qd-disc-de1'] = svg(232, s, 'Parabol quay bề lõm lên trên, đỉnh nằm đúng trên trục Ox, ở bên phải gốc O.', 'A parabola opening upward, with its vertex exactly on the x-axis, to the right of the origin O.');
  })();
  (function () {   // h = −0,1x² + 0,8x + 2, x từ 0 đến 10; 32 đơn vị hình cho 1 m
    var u = 32, X = 56, Y = 160, c = [], i, s = '';
    for (i = 0; i <= 100; i++) { var x = i / 10; c.push([X + x * u, Y - (-0.1 * x * x + 0.8 * x + 2) * u]); }
    s += line([20, Y], [392, Y], { w: 4, color: '#15803d' }) + line([X, Y], [X, Y - 2 * u], { w: 4 }) + curve(c) + dot([X, Y - 2 * u], RED) + dot([X + 10 * u, Y], RED);
    s += text([X - 8, Y - u + 7], '2 m', { anchor: 'end' }) + span(X, X + 10 * u, Y + 20) + text([X + 5 * u, Y + 46], '?', { color: RED });
    FIG['m9-qd-apply-de2'] = svg(218, s, 'Đường bay của quả bóng: rời tay ở độ cao 2 m, bay lên rồi rơi xuống chạm đất; khoảng cách trên mặt đất chưa biết.', 'Path of the ball: it leaves the hand 2 m above the ground, rises, then falls to the ground; the ground distance is unknown.');
  })();
  (function () {   // 12, 35, 37: 9 đơn vị hình cho 1 cm
    var u = 9, A = [42, 150], B = [42, 150 - 12 * u], C = [42 + 35 * u, 150];
    FIG['m9-vt-twonums-de2'] = svg(180, poly([A, B, C], FILL) + right(A, B, C) + text([215, 82], '37 cm', { color: BLUE }), 'Tam giác vuông có cạnh huyền 37 cm, hai cạnh góc vuông chưa ghi số đo.', 'A right triangle with a 37 cm hypotenuse; the two legs are not labelled.');
  })();
  (function () {   // tấm tôn 36 cm, vẽ với x = 8; 9 đơn vị hình cho 1 cm
    var u = 9, x0 = 38, y = 62, s = '', a = x0 + 8 * u, b = x0 + 28 * u, e = x0 + 36 * u, L = 110, R = 110 + 20 * u, B = 220, T = B - 8 * u;
    s += text([200, 24], '36 cm') + span(x0, e, 36) + line([x0, y], [e, y], { w: 6, cls: 'sheet' });
    [a, b].forEach(function (p) { s += line([p, y - 12], [p, y + 12], { w: 2, color: RED, dash: true }); });
    s += text([(x0 + a) / 2, y + 28], 'x', { color: RED }) + text([(b + e) / 2, y + 28], 'x', { color: RED });
    s += '<rect x="' + L + '" y="' + T + '" width="' + (R - L) + '" height="' + (B - T) + '" fill="' + FILL + '"/>' + line([L, T], [L, B], { w: 6 }) + line([L, B], [R, B], { w: 6 }) + line([R, B], [R, T], { w: 6 });
    s += text([L - 16, B - 30], 'x', { color: RED }) + text([R + 16, B - 30], 'x', { color: RED });
    FIG['m9-qp-setup-de2'] = svg(236, s, 'Tấm tôn rộng 36 cm, mỗi bên có một phần rộng x được gập đứng lên. Bên dưới là mặt cắt của máng hình chữ nhật, hai thành cao x.', 'A sheet 36 cm wide with a part of width x folded up on each side. Below is the rectangular cross-section of the gutter, with walls of height x.');
  })();
  (function () {   // quạt 54°
    var C = [200, 136], R = 96;
    FIG['m9-fq-relative-de1'] = svg(246, ring(C, R, FILL) + wedge(C, R, 63, 117, WARM) + text([200, 82], '54°', { color: RED }) + text([200, 27], ['đọc truyện', 'reading stories']),
      'Biểu đồ hình quạt tròn, quạt đọc truyện có số đo 54°.', 'A pie chart in which the reading-stories sector measures 54°.');
  })();
  (function () {   // [14; 16) 10%, [16; 18) 35%, [18; 20) 40%, [20; 22) 15%; 4 đơn vị hình cho 1%
    var v = [10, 35, 40, 15], X = 50, W = 70, Y = 205, s = '';
    v.forEach(function (p, i) { s += poly([[X + i * W, Y - 4 * p], [X + (i + 1) * W, Y - 4 * p], [X + (i + 1) * W, Y], [X + i * W, Y]], FILL, 2.5) + text([X + (i + 0.5) * W, Y - 4 * p - 8], p + '%'); });
    s += line([30, Y], [350, Y], { w: 3 });
    for (var i = 0; i <= 4; i++) s += text([X + i * W, Y + 24], String(14 + 2 * i), { color: SOFT });
    s += text([384, Y + 24], 'cm', { color: SOFT });
    FIG['m9-fq-grouped-de1'] = svg(240, s, 'Biểu đồ cột: nhóm [14; 16) cao 10%, nhóm [16; 18) cao 35%, nhóm [18; 20) cao 40%, nhóm [20; 22) cao 15%. Trục ngang tính bằng cm.',
      'A column chart: group [14; 16) is 10%, group [16; 18) is 35%, group [18; 20) is 40%, group [20; 22) is 15%. The horizontal axis is in cm.');
  })();
  (function () {   // đường gấp khúc của Tú: chấm ở mút phải của mỗi nhóm
    var X = 60, Y = 196, ux = 13, uy = 3.8, P = [[5, 15], [10, 25], [15, 40], [20, 20]], s = '', i;
    for (i = 10; i <= 40; i += 10) s += line([X, Y - i * uy], [X + 21 * ux, Y - i * uy], { color: GRID, w: 1.5, cls: 'grid' }) + text([X - 8, Y - i * uy + 7], String(i), { color: SOFT, anchor: 'end' });
    s += line([X, Y], [X + 21.5 * ux, Y], { w: 2 }) + line([X, Y], [X, 30], { w: 2 }) + text([X, 22], '%', { color: SOFT });
    for (i = 0; i <= 20; i += 5) s += line([X + i * ux, Y - 4], [X + i * ux, Y + 4], { w: 2 }) + text([X + i * ux, Y + 26], String(i), { color: SOFT });
    s += text([368, Y + 26], ['phút', 'min'], { color: SOFT });
    P = P.map(function (p) { return [X + p[0] * ux, Y - p[1] * uy]; });
    s += curve(P); P.forEach(function (p) { s += dot(p, RED); });
    FIG['m9-fq-grouped-de2'] = svg(232, s, 'Biểu đồ của Tú: đường gấp khúc nối bốn điểm (5; 15), (10; 25), (15; 40), (20; 20). Trục ngang là số phút, trục đứng là phần trăm.',
      'Tu’s chart: a broken line joining the four points (5, 15), (10, 25), (15, 40), (20, 20). Minutes are on the horizontal axis and percentages on the vertical axis.');
  })();
  (function () {   // đĩa 10 phần, mỗi phần 36°
    var C = [200, 112], R = 100, s = ring(C, R, FILL), i;
    for (i = 0; i < 10; i++) s += line(C, on(C, R, 90 - 36 * i), { w: 2 });
    for (i = 0; i < 10; i++) { var P = on(C, 74, 72 - 36 * i); s += text([P[0], P[1] + 7], String(i + 1)); }
    FIG['m9-ss-prob-de1'] = svg(224, s, 'Đĩa tròn chia thành 10 hình quạt bằng nhau, ghi các số từ 1 đến 10.', 'A disc divided into 10 equal sectors numbered from 1 to 10.');
  })();
  (function () {   // cung AB 75°, BC 95°, CD 90°, DA 100°
    var O = [200, 135], R = 100, a = { A: 190, B: 115, C: 20, D: 290 }, p = {}, s, k;
    for (k in a) p[k] = on(O, R, a[k]);
    s = ring(O, R) + poly([p.A, p.B, p.C, p.D]) + line(p.A, p.C, { color: BLUE }) + line(p.B, p.D, { color: BLUE }) + mark(p.C, 34, dirOf(p.C, p.B), dirOf(p.C, p.A) + 360);
    for (k in a) { var T = on(O, R + 18, a[k]); s += text([T[0], T[1] + 7], k); }
    FIG['m9-ia-def-de1'] = svg(272, s, 'Bốn điểm A, B, C, D nằm theo thứ tự đó trên một đường tròn. Có bốn cạnh AB, BC, CD, DA và hai dây AC, BD. Góc ACB được tô đỏ.', 'Points A, B, C, D lie in that order on a circle. The sides AB, BC, CD, DA and the chords AC, BD are drawn. Angle ACB is marked in red.');
  })();
  (function () {   // đường kính AB, góc CAB = 37°
    var O = [200, 136], R = 104, A = on(O, R, 180), B = on(O, R, 0), C = on(O, R, 74), t = on(A, 66, 18.5);
    FIG['m9-ia-apply-de1'] = svg(252, ring(O, R) + poly([A, B, C], FILL) + dot(O) + mark(A, 38, 0, 37) + text([t[0], t[1] + 7], '37°', { color: RED }) + text([80, 143], 'A') + text([320, 143], 'B') + text([C[0] + 6, C[1] - 10], 'C') + text([200, 162], 'O'),
      'Đường tròn tâm O, đường kính AB. Điểm C nằm trên đường tròn, góc CAB bằng 37°.', 'A circle with centre O and diameter AB. Point C is on the circle and angle CAB is 37°.');
  })();
  (function () {   // góc ACB = 30°, AB = 40 m; 3 đơn vị hình cho 1 m
    var O = [200, 150], R = 120, A = on(O, R, 240), B = on(O, R, 300), C = on(O, R, 100), m = dirOf(C, A) + 15, t = on(C, 100, m);
    FIG['m9-ia-apply-de2'] = svg(296, ring(O, R, FILL) + line(C, A) + line(C, B) + line(A, B, { w: 6, color: '#92400e', cls: 'bridge' }) + mark(C, 62, dirOf(C, A) + 360, dirOf(C, B) + 360) + text([t[0], t[1] + 7], '30°', { color: RED }) +
      text([200, A[1] - 10], '40 m') + text([A[0] - 14, A[1] + 16], 'A') + text([B[0] + 14, B[1] + 16], 'B') + text([C[0] - 2, C[1] - 10], 'C'),
      'Hồ nước hình tròn. Cầu AB dài 40 m nối hai điểm trên bờ, điểm C ở bờ bên kia, góc ACB bằng 30°.', 'A round lake. Bridge AB, 40 m long, joins two points on the shore; C is on the far shore and angle ACB is 30°.');
  })();
  (function () {   // lưới 8 × 6, mỗi ô 42 đơn vị hình; A(1; 1), B(7; 1), C(3; 5)
    var u = 42, s = '', i;
    function at(x, y) { return [32 + x * u, 266 - y * u]; }
    for (i = 0; i <= 8; i++) s += line(at(i, 0), at(i, 6), { color: GRID, w: 1.5, cls: 'grid' });
    for (i = 0; i <= 6; i++) s += line(at(0, i), at(8, i), { color: GRID, w: 1.5, cls: 'grid' });
    s += poly([at(1, 1), at(7, 1), at(3, 5)]);
    [['M', 4, 1, 0, 25], ['N', 3, 3, 15, 5], ['P', 4, 2, 15, 7], ['Q', 5, 3, 15, -4]].forEach(function (d) { var p = at(d[1], d[2]); s += dot(p, RED) + text([p[0] + d[3], p[1] + d[4]], d[0], { color: RED }); });
    s += text([at(1, 1)[0] - 13, at(1, 1)[1] + 20], 'A') + text([at(7, 1)[0] + 13, at(7, 1)[1] + 20], 'B') + text([at(3, 5)[0], at(3, 5)[1] - 10], 'C');
    FIG['m9-cic-circum-de2'] = svg(280, s, 'Lưới ô vuông có tam giác ABC. Tính từ A: B cách A 6 ô sang phải; C ở bên phải 2 ô và lên 4 ô. M ở bên phải 3 ô; N bên phải 2 ô, lên 2 ô; P bên phải 3 ô, lên 1 ô; Q bên phải 4 ô, lên 2 ô.',
      'A square grid with triangle ABC. Counting from A: B is 6 squares right; C is 2 right and 4 up. M is 3 right; N is 2 right, 2 up; P is 3 right, 1 up; Q is 4 right, 2 up.');
  })();
  (function () {   // cạnh 10, 17, 21 m: 15 đơn vị hình cho 1 m
    var u = 15, B = [42, 165], C = [42 + 21 * u, 165], A = [42 + 6 * u, 165 - 8 * u], I = [42 + 7 * u, 165 - 3.5 * u];
    var s = poly([A, B, C], FILL) + line(I, A, { w: 2, color: BLUE }) + line(I, B, { w: 2, color: BLUE }) + line(I, C, { w: 2, color: BLUE }) + line(I, [I[0], 165], { w: 2, dash: true, color: RED }) + dot(I);
    s += text([A[0], A[1] - 12], 'A') + text([26, 176], 'B') + text([373, 176], 'C') + text([I[0] + 14, I[1] - 8], 'I') + text([76, 100], '10 m', { anchor: 'end' }) + text([256, 92], '17 m') + text([200, 190], '21 m') + text([I[0] + 12, 150], '?', { color: RED });
    FIG['m9-cic-in-de2'] = svg(204, s, 'Mảnh vườn hình tam giác ABC có AB = 10 m, AC = 17 m, BC = 21 m. Điểm I ở trong vườn được nối với A, B, C; đoạn vuông góc từ I đến BC chưa biết độ dài.',
      'A triangular garden ABC with AB = 10 m, AC = 17 m, BC = 21 m. Point I inside is joined to A, B, C; the perpendicular from I to BC is unknown.');
  })();
  (function () {   // AB là đường kính, góc BAC = 32°
    var O = [200, 136], R = 104, A = on(O, R, 180), B = on(O, R, 0), C = on(O, R, 64), D = on(O, R, 125), t = on(A, 70, 16);
    FIG['m9-cq-angles-de2'] = svg(252, ring(O, R) + poly([A, B, C, D], FILL) + line(A, C, { color: BLUE }) + dot(O) + mark(A, 42, 0, 32) + text([t[0], t[1] + 7], '32°', { color: RED }) + text([80, 143], 'A') + text([320, 143], 'B') + text([C[0] + 12, C[1] - 7], 'C') + text([D[0] - 12, D[1] - 7], 'D') + text([200, 162], 'O') + text([D[0] + 6, D[1] + 34], '?', { color: RED }),
      'Tứ giác ABCD nội tiếp đường tròn tâm O, AB là đường kính, góc BAC bằng 32°, góc ADC chưa biết.', 'Quadrilateral ABCD inscribed in a circle with centre O; AB is a diameter, angle BAC is 32°, angle ADC is unknown.');
  })();
  (function () {   // đường kính 34, hình chữ nhật 30 × 16: 6 đơn vị hình cho 1 cm
    var u = 6, C = [200, 112], R = 17 * u, w = 15 * u, h = 8 * u;
    var s = ring(C, R, WARM) + poly([[C[0] - w, C[1] - h], [C[0] + w, C[1] - h], [C[0] + w, C[1] + h], [C[0] - w, C[1] + h]], '#ffffff') + text([C[0] - w + 10, C[1] + 7], '16 cm', { anchor: 'start' }) + text([C[0], C[1] - h + 24], '?', { color: RED });
    s += span(C[0] - R, C[0] + R, 230) + text([200, 256], '34 cm');
    FIG['m9-cq-shapes-de2'] = svg(268, s, 'Mặt cắt khúc gỗ là hình tròn đường kính 34 cm. Bên trong có hình chữ nhật bốn đỉnh nằm trên đường tròn, một cạnh 16 cm, cạnh kia chưa biết.', 'The log’s cross-section is a circle 34 cm in diameter. Inside is a rectangle with all four vertices on the circle, one side 16 cm, the other unknown.');
  })();
  (function () {   // ngũ giác đều và hai hình vuông chung đỉnh P, cạnh 76
    var P = [200, 140], L = 76, i, five = [P], d = 36, s;
    for (i = 0; i < 4; i++) { five.push(on(five[i], L, d)); d += 72; }
    function sq(a) { var U = on(P, L, a), V = on(U, L, a - 90); return poly([P, U, V, on(P, L, a - 90)], '#ffffff'); }
    s = poly(five, FILL) + sq(36) + sq(234) + mark(P, 30, 234, 306) + dot(P) + text([200, 196], '?', { color: RED }) + text([200, 122], 'P');
    FIG['m9-rp-angles-de2'] = svg(218, s, 'Một viên gạch ngũ giác đều và hai viên gạch vuông cùng chụm vào điểm P, còn một khe hở ở phía dưới.', 'A regular pentagon tile and two square tiles meet at point P, leaving a gap below.');
  })();
  (function () {   // lục giác đều, tên đỉnh theo chiều kim đồng hồ
    var O = [200, 128], R = 90, v = [0, 1, 2, 3, 4, 5].map(function (i) { return on(O, R, 90 - 60 * i); });
    var s = poly(v, FILL) + dot(O) + text([200, 152], 'O');
    'ABCDEF'.split('').forEach(function (k, i) { var T = on(O, R + 19, 90 - 60 * i); s += text([T[0], T[1] + 7], k); });
    FIG['m9-rp-rotate-de2'] = svg(256, s, 'Lục giác đều ABCDEF tâm O, các đỉnh xếp theo chiều kim đồng hồ.', 'Regular hexagon ABCDEF with centre O; the vertices go clockwise.');
  })();
  (function () {   // ống 10 dm, lòng 8 dm: 15 đơn vị hình cho 1 dm ở mặt trước; chiều dài vẽ thu một nửa
    var A = [100, 150], B = [250, 110], R = 75, r = 60, t = Math.atan2(B[1] - A[1], B[0] - A[0]), nx = -Math.sin(t) * R, ny = Math.cos(t) * R, s;
    s = '<path d="M' + f(A[0] - nx) + ' ' + f(A[1] - ny) + ' L' + f(B[0] - nx) + ' ' + f(B[1] - ny) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(B[0] + nx) + ' ' + f(B[1] + ny) + ' L' + f(A[0] + nx) + ' ' + f(A[1] + ny) + ' Z" fill="#e5e7eb" stroke="' + INK + '" stroke-width="3"/>';
    s += ring(A, R, '#cbd5e1') + ring(A, r, '#ffffff') + span(A[0] - r, A[0] + r, 160) + text([A[0], 146], '8 dm') + span(A[0] - R, A[0] + R, 242) + text([A[0], 268], '10 dm');
    s += line([A[0] + nx + 6, A[1] + ny + 16], [B[0] + nx + 6, B[1] + ny + 16], { w: 2, color: SOFT }) + text([212, 238], '20 dm', { anchor: 'start' });
    FIG['m9-cc-cylinder-de2'] = svg(280, s, 'Ống cống hình trụ rỗng ở giữa: đường kính ngoài 10 dm, đường kính trong 8 dm, dài 20 dm.', 'A hollow cylindrical pipe: outer diameter 10 dm, inner diameter 8 dm, length 20 dm.');
  })();
  (function () {   // tam giác vuông quay quanh AB: AB = 4, AC = 6; 34 đơn vị hình cho 1 cm
    var u = 34, A = [130, 196], B = [130, 196 - 4 * u], C = [130 + 6 * u, 196];
    var s = line([130, 14], [130, 226], { w: 2, dash: true, color: SOFT, cls: 'axis' }) + poly([A, B, C], FILL) + right(A, B, C) + '<path d="M106 34 A24 9 0 0 0 154 34" fill="none" stroke="' + RED + '" stroke-width="3"/>' + line([154, 34], [146, 27], { color: RED }) + line([154, 34], [158, 44], { color: RED });
    s += text([112, 212], 'A') + text([112, 62], 'B') + text([350, 204], 'C') + text([120, 138], '4 cm', { anchor: 'end' }) + text([232, 220], '6 cm');
    FIG['m9-cc-cone-de1'] = svg(234, s, 'Tam giác ABC vuông tại A, AB = 4 cm, AC = 6 cm. Trục quay là đường thẳng AB.', 'Triangle ABC with a right angle at A, AB = 4 cm, AC = 6 cm. The axis of rotation is line AB.');
  })();
  (function () {   // hình quạt 24 cm, 150°: 6 đơn vị hình cho 1 cm
    var C = [200, 166], R = 144;
    FIG['m9-cc-cone-de2'] = svg(190, wedge(C, R, 15, 165, WARM) + mark(C, 30, 15, 165) + text([200, 122], '150°', { color: RED }) + text([282, 172], '24 cm'),
      'Tấm bìa hình quạt tròn bán kính 24 cm, góc ở tâm 150°.', 'A cardboard sector with radius 24 cm and central angle 150°.');
  })();
  (function () {   // R = 15, mặt nước cách tâm 9: 7 đơn vị hình cho 1 cm
    var u = 7, O = [200, 120], R = 15 * u, W = [200 + 12 * u, 120 - 9 * u], V = [200 - 12 * u, 120 - 9 * u], H = [200, 120 - 9 * u];
    var s = '<path d="M' + f(V[0]) + ' ' + f(V[1]) + ' A' + R + ' ' + R + ' 0 1 0 ' + f(W[0]) + ' ' + f(W[1]) + ' Z" fill="' + FILL + '"/>' + ring(O, R) + line(V, W, { color: BLUE, cls: 'water' }) + line(O, H, { w: 2, dash: true }) + line(O, W, { w: 2, color: SOFT }) + right(H, O, W) + dot(O);
    s += text([200, 146], 'O') + text([192, 95], '9 cm', { anchor: 'end' }) + text([242, 116], '15 cm', { anchor: 'start' }) + text([242, 49], '?', { color: RED });
    FIG['m9-sp-apply-de1'] = svg(238, s, 'Mặt cắt đứng qua tâm O của bể cá hình cầu bán kính 15 cm. Mặt nước nằm ngang, ở phía trên và cách tâm O 9 cm.', 'A vertical section through the centre O of a spherical bowl of radius 15 cm. The water surface is horizontal, above O and 9 cm from it.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 2 câu, một câu kiểm tra con hiểu ý chính, một câu dùng ý đó vào tình huống mới.', en: 'Two questions per skill: one checks the main idea, one uses it in a new situation.' };
  var PB = 'm9-parabola', QD = 'm9-quadratic', VT = 'm9-vieta', QP = 'm9-quadratic-problems', FQ = 'm9-frequency', SS = 'm9-sample-space';
  var IA = 'm9-inscribed-angles', CIC = 'm9-circum-incircle', CQ = 'm9-cyclic-quad', RP = 'm9-regular-polygons', CC = 'm9-cylinder-cone', SP = 'm9-sphere';

  KL.toan9HocKi2Drills = [
    { id: 'toan9-parabol-phuong-trinh-bac-hai', title: { vi: 'Toán 9 kì 2 · Hàm số y = ax² và phương trình bậc hai', en: 'Maths 9 term 2 · The function y = ax² and quadratic equations' }, goal: GOAL,
      reviews: [PB, QD],
      levels: [
        { key: 'm9-pb-values', title: { vi: 'Tính giá trị của y = ax² và tìm hệ số a', en: 'Finding values of y = ax² and the number a' }, count: 2 },
        { key: 'm9-pb-graph', title: { vi: 'Đọc đồ thị parabol', en: 'Reading a parabola' }, count: 2 },
        { key: 'm9-qd-disc', title: { vi: 'Xét số nghiệm bằng biệt thức Δ', en: 'Counting roots with the discriminant Δ' }, count: 2 },
        { key: 'm9-qd-apply', title: { vi: 'Giải phương trình bậc hai và dùng vào bài toán thật', en: 'Solving quadratics and using them in real problems' }, count: 2 }],
      questions: [
        q('m9-pb-values-de1', 'compute', 'm9-pb-values', PB,
          'Bảng ghi vài giá trị của một hàm số y = ax². Số ở ô có dấu hỏi là bao nhiêu?',
          'The table shows some values of a function y = ax². What number belongs in the cell with the question mark?',
          [
            o('−28', '−28', 'Cách này cho y đổi dấu và tăng theo x. Con thử tính bình phương của −2 và của 4 rồi so dấu.', 'This lets y change sign and grow with x. Square −2 and 4, then compare the signs.'), // lỗi: coi y tỉ lệ thuận với x
            o('28', '28', 'x xa số 0 gấp đôi nhưng y không chỉ gấp đôi. Con tìm a từ cột x = −2 trước.', 'x is twice as far from 0, but y does more than double. Find a from the column x = −2 first.'), // lỗi: gấp đôi theo |x|
            o('56', '56', 'Từ 14 = a · (−2)² có a = 3,5. Vậy y = 3,5 · 4² = 56.', 'From 14 = a · (−2)² we get a = 3.5, so y = 3.5 · 4² = 56.', true),
            o('196', '196', 'Số này là bình phương của cả tích a · x. Trong y = ax², số mũ chỉ thuộc về x.', 'This squares the whole product a · x. In y = ax² the exponent belongs to x only.') // lỗi: (ax)²
          ],
          'Cột x = −2 cho 14 = 4a nên a = 3,5. Khi x = 4 thì x² = 16, y = 3,5 · 16 = 56. Từ −2 sang 4, x² gấp 4 lần nên y cũng gấp 4 lần.',
          'The column x = −2 gives 14 = 4a, so a = 3.5. At x = 4, x² = 16 and y = 3.5 · 16 = 56. From −2 to 4, x² becomes 4 times as large, and so does y.', FIG['m9-pb-values-de1']),
        q('m9-pb-values-de2', 'real-world', 'm9-pb-values', PB,
          'Giả sử máy chiếu đặt cách màn x (m) thì hình trên màn có diện tích y = ax² (m²). Khi x = 2 thì hình có diện tích 1,2 m². Muốn hình có diện tích 10,8 m² thì phải đặt máy cách màn bao nhiêu?',
          'Suppose a projector x (m) from the screen makes a picture of area y = ax² (m²). At x = 2 the area is 1.2 m². How far from the screen should it be for an area of 10.8 m²?',
          [
            o('6 m', '6 m', 'a = 1,2 : 4 = 0,3 nên x² = 10,8 : 0,3 = 36. Vì x > 0 nên x = 6.', 'a = 1.2 ÷ 4 = 0.3, so x² = 10.8 ÷ 0.3 = 36. Since x > 0, x = 6.', true),
            o('18 m', '18 m', 'Diện tích gấp 9 lần không có nghĩa là khoảng cách cũng gấp 9 lần. Con xem y đi theo x hay theo x².', 'An area 9 times as large does not mean 9 times the distance. Does y follow x or x²?'), // lỗi: coi y tỉ lệ thuận với x
            o('36 m', '36 m', 'Số 36 là giá trị của x². Con còn một bước nữa mới ra x.', 'The number 36 is the value of x². There is one more step to reach x.'), // lỗi: quên lấy căn
            o('3 m', '3 m', 'Số 3 cho biết khoảng cách phải gấp mấy lần lúc đầu. Con xem lúc đầu máy cách màn bao xa.', 'The number 3 tells how many times the first distance you need. Check what the first distance was.') // lỗi: dừng ở tỉ số
          ],
          'Diện tích gấp 10,8 : 1,2 = 9 lần nên x² gấp 9 lần, tức là x gấp 3 lần. Khoảng cách mới là 3 · 2 = 6 m.',
          'The area is 10.8 ÷ 1.2 = 9 times as large, so x² is 9 times and x is 3 times as large. The new distance is 3 · 2 = 6 m.'),
        q('m9-pb-graph-de1', 'explain', 'm9-pb-graph', PB,
          'Parabol trong hình đi qua điểm màu đỏ. Đây là đồ thị của hàm số nào?',
          'The parabola in the picture passes through the red point. Which function does it show?',
          [
            o('y = 0,5x²', 'y = 0.5x²', 'Độ rộng thì khớp, nhưng đồ thị này nằm phía trên trục Ox. Con xem lại parabol trong hình nằm phía nào.', 'The width fits, but this graph lies above the x-axis. Check which side the parabola is on.'), // lỗi: bỏ dấu của a
            o('y = −0,5x²', 'y = −0.5x²', 'Đồ thị đi qua (2; −2), nên −2 = a · 2² và a = −0,5.', 'The graph passes through (2, −2), so −2 = a · 2² and a = −0.5.', true),
            o('y = −x²', 'y = −x²', 'Cách này lấy tung độ chia cho hoành độ. Con thay x = 2 vào y = −x² xem có ra điểm đỏ không.', 'This divides the y-coordinate by the x-coordinate. Put x = 2 into y = −x² and see if you get the red point.'), // lỗi: a = y/x
            o('y = −2x²', 'y = −2x²', 'Số −2 là tung độ của điểm đỏ, chưa phải hệ số a. Con thay x = 2 vào y = −2x² để thử lại.', '−2 is the y-coordinate of the red point, not the number a. Put x = 2 into y = −2x² to check.') // lỗi: lấy tung độ làm a
          ],
          'Parabol nằm dưới trục Ox nên a < 0. Điểm đỏ là (2; −2), thay vào y = ax² được −2 = 4a, a = −0,5.',
          'The parabola lies below the x-axis, so a < 0. The red point is (2, −2); in y = ax² this gives −2 = 4a, so a = −0.5.', FIG['m9-pb-graph-de1']),
        q('m9-pb-graph-de2', 'find-error', 'm9-pb-graph', PB,
          'Hai điểm khác nhau M(m; 5) và N(n; 5) cùng thuộc đồ thị hàm số y = ax² (a > 0). Nga nói: “Chưa biết a nên chưa tính được m + n.” Nhận xét nào đúng?',
          'Two different points M(m, 5) and N(n, 5) lie on the graph of y = ax² (a > 0). Nga says: “We do not know a, so we cannot find m + n.” Which comment is right?',
          [
            o('Nga đúng, vì a đổi thì m và n cũng đổi', 'Nga is right, since m and n change with a', 'a đổi thì m, n đổi thật. Nhưng con thử a = 5 và a = 1,25 rồi cộng m với n xem tổng có đổi không.', 'm and n do change with a. But try a = 5 and a = 1.25, then add m and n: does the sum change?'), // lỗi: từng số đổi thì tổng cũng đổi
            o('Nga đúng, vì phải biết toạ độ của điểm M đã', 'Nga is right, since M must be known first', 'Hai điểm có cùng tung độ 5. Con xem trên parabol hai điểm cao bằng nhau nằm thế nào với trục Oy.', 'Both points have y-coordinate 5. How do two points at the same height on a parabola sit about the y-axis?'), // lỗi: không dùng trục đối xứng
            o('Nga sai, vì m + n luôn bằng 5 + 5 = 10', 'Nga is wrong, since m + n is always 5 + 5 = 10', 'Số 5 là tung độ của hai điểm, còn m và n là hoành độ. Con vẽ phác hai điểm ra xem.', '5 is the y-coordinate of the points, while m and n are x-coordinates. Sketch the two points.'), // lỗi: nhầm tung độ với hoành độ
            o('Nga sai, vì m + n luôn bằng 0', 'Nga is wrong, since m + n is always 0', 'Hai điểm cao bằng nhau thì đối xứng nhau qua trục Oy, nên m và n là hai số đối nhau.', 'Points at the same height are symmetric about the y-axis, so m and n are opposite numbers.', true)
          ],
          'Trục Oy là trục đối xứng của parabol. M, N khác nhau và cùng tung độ nên hoành độ của chúng đối nhau, m + n = 0 với mọi a > 0.',
          'The y-axis is the axis of symmetry. M and N differ but have the same height, so their x-coordinates are opposite and m + n = 0 for every a > 0.'),
        q('m9-qd-disc-de1', 'explain', 'm9-qd-disc', QD,
          'Hình vẽ đồ thị y = ax² + bx + c, có đỉnh nằm đúng trên trục Ox. Biệt thức Δ của phương trình ax² + bx + c = 0 thế nào?',
          'The picture shows y = ax² + bx + c with its vertex exactly on the x-axis. What is true about the discriminant Δ of ax² + bx + c = 0?',
          [
            o('Δ = 0', 'Δ = 0', 'Parabol gặp trục Ox tại đúng một điểm nên phương trình có nghiệm kép.', 'The parabola meets the x-axis at exactly one point, so there is a double root.', true),
            o('Δ > 0', 'Δ > 0', 'Đỉnh ở bên phải O chỉ cho biết nghiệm dương. Con đếm xem parabol gặp trục Ox ở mấy điểm.', 'A vertex to the right of O only tells you the root is positive. Count the points where the parabola meets the x-axis.'), // lỗi: nhầm dấu nghiệm với dấu Δ
            o('Δ < 0', 'Δ < 0', 'Δ âm thì parabol không gặp trục Ox. Con nhìn lại điểm đỏ trong hình.', 'With a negative Δ the parabola never meets the x-axis. Look at the red point again.'), // lỗi: không cắt qua thì coi như vô nghiệm
            o('Chưa biết, vì thiếu a, b, c', 'Unknown, as a, b, c are missing', 'Không cần tính Δ mới biết dấu của Δ. Con dùng số điểm chung của parabol với trục Ox.', 'You can know the sign of Δ without computing it. Use the number of common points with the x-axis.') // lỗi: tưởng phải thay số mới biết
          ],
          'Số điểm chung của parabol với trục Ox bằng số nghiệm của phương trình. Ở đây chỉ có một điểm chung, phương trình có nghiệm kép nên Δ = 0.',
          'The number of common points with the x-axis equals the number of roots. Here there is just one, a double root, so Δ = 0.', FIG['m9-qd-disc-de1']),
        q('m9-qd-disc-de2', 'find-error', 'm9-qd-disc', QD,
          'Tìm m để phương trình mx² + 4x + 1 = 0 (ẩn x) có hai nghiệm phân biệt. Quân làm: Δ = 16 − 4m > 0 nên m < 4. Nhận xét nào đúng?',
          'Find m so that mx² + 4x + 1 = 0 (unknown x) has two different roots. Quan writes: Δ = 16 − 4m > 0, so m < 4. Which comment is right?',
          [
            o('Sai, vì phải lấy cả m = 4', 'Wrong, m = 4 must be included', 'Khi m = 4 thì Δ = 0. Con nhớ lại xem lúc đó phương trình có mấy nghiệm.', 'At m = 4, Δ = 0. Recall how many roots the equation has then.'), // lỗi: dùng Δ ≥ 0 cho hai nghiệm phân biệt
            o('Sai, vì đáp số là m > 4', 'Wrong, the answer is m > 4', 'Con thử m = 5 rồi tính Δ. Từ 16 − 4m > 0 suy ra 4m nhỏ hơn hay lớn hơn 16?', 'Try m = 5 and work out Δ. Does 16 − 4m > 0 mean 4m is below or above 16?'), // lỗi: đổi chiều bất phương trình
            o('Đúng và đã đủ điều kiện', 'Right, with every condition', 'Con thử m = 0, một số nhỏ hơn 4, rồi giải phương trình xem có được hai nghiệm không.', 'Try m = 0, a number below 4, and solve the equation. Do you get two roots?'), // lỗi: quên a ≠ 0
            o('Thiếu điều kiện m ≠ 0', 'The condition m ≠ 0 is missing', 'Khi m = 0, phương trình thành 4x + 1 = 0, chỉ có một nghiệm. Đáp số đúng là m < 4 và m ≠ 0.', 'At m = 0 it becomes 4x + 1 = 0, with one root only. The full answer is m < 4 and m ≠ 0.', true)
          ],
          'Muốn dùng Δ thì hệ số của x² phải khác 0, nên cần m ≠ 0. Cùng với Δ > 0, ta được m < 4 và m ≠ 0.',
          'To use Δ, the number in front of x² must not be 0, so m ≠ 0. Together with Δ > 0 this gives m < 4 and m ≠ 0.'),
        q('m9-qd-apply-de1', 'compute', 'm9-qd-apply', QD,
          'Phương trình 5x² − 14x − 3 = 0 có hai nghiệm nào?',
          'What are the two roots of 5x² − 14x − 3 = 0?',
          [
            o('−3 và 1/5', '−3 and 1/5', 'Hai số này là hai số đối của nghiệm. Con xem lại dấu của −b khi b = −14.', 'These are the opposites of the roots. Check the sign of −b when b = −14.'), // lỗi: lấy b thay cho −b
            o('3 và −1/5', '3 and −1/5', 'Δ′ = 49 + 15 = 64 nên x = (7 ± 8)/5, tức là 3 và −1/5.', 'Δ′ = 49 + 15 = 64, so x = (7 ± 8)/5, that is 3 and −1/5.', true),
            o('15 và −1', '15 and −1', 'Đây mới là phần tử số của công thức nghiệm. Con còn phải chia cho số nào nữa?', 'These are only the numerators in the root formula. What do you still have to divide by?'), // lỗi: quên chia cho a
            o('3/2 và −1/10', '3/2 and −1/10', 'Cách này dùng b′ và Δ′ nhưng lại chia cho 2a. Con xem lại mẫu số của công thức nghiệm thu gọn.', 'This uses b′ and Δ′ but divides by 2a. Check the denominator of the short formula.') // lỗi: chia 2a trong công thức thu gọn
          ],
          'b = −14 là số chẵn nên b′ = −7, Δ′ = (−7)² − 5 · (−3) = 64. Vậy x = (7 ± 8)/5. Thử lại x = 3 thì 45 − 42 − 3 = 0.',
          'b = −14 is even, so b′ = −7 and Δ′ = (−7)² − 5 · (−3) = 64. Hence x = (7 ± 8)/5. Check x = 3: 45 − 42 − 3 = 0.'),
        q('m9-qd-apply-de2', 'real-world', 'm9-qd-apply', QD,
          'Giả sử một quả bóng được ném đi như hình. Khi bóng cách chỗ ném x (m) theo phương ngang thì ở độ cao h = −0,1x² + 0,8x + 2 (m). Bóng chạm đất cách chỗ ném bao nhiêu mét theo phương ngang?',
          'Suppose a ball is thrown as shown. When it is x (m) away horizontally, its height is h = −0.1x² + 0.8x + 2 (m). How far away horizontally does it hit the ground?',
          [
            o('8 m', '8 m', 'Tại x = 8 thì h vẫn bằng 2 m, bóng mới xuống ngang tầm tay lúc ném. Con xem lúc chạm đất h bằng mấy.', 'At x = 8 the height is still 2 m, level with the hand. What is h when the ball touches the ground?'), // lỗi: bỏ số hạng 2
            o('4 m', '4 m', 'Đó là chỗ bóng bay cao nhất, sau đó bóng còn rơi tiếp. Con lập phương trình cho lúc chạm đất.', 'That is where the ball is highest; it still has to fall. Write an equation for the moment it lands.'), // lỗi: lấy hoành độ của đỉnh
            o('10 m', '10 m', 'Cho h = 0 thì x² − 8x − 20 = 0, nghiệm là 10 và −2. Vì x > 0 nên nhận 10.', 'Setting h = 0 gives x² − 8x − 20 = 0, with roots 10 and −2. Since x > 0, keep 10.', true),
            o('12 m', '12 m', 'Đây là khoảng cách giữa hai nghiệm. Bóng bắt đầu bay từ x = 0, con đo lại từ chỗ ném.', 'This is the distance between the two roots. The ball starts at x = 0, so measure from the throw.') // lỗi: lấy hiệu hai nghiệm
          ],
          'Bóng chạm đất khi h = 0. Nhân hai vế của −0,1x² + 0,8x + 2 = 0 với −10 được x² − 8x − 20 = 0, Δ′ = 36, nghiệm là 10 và −2. Khoảng cách phải dương nên bóng rơi cách chỗ ném 10 m.',
          'The ball lands when h = 0. Multiplying −0.1x² + 0.8x + 2 = 0 by −10 gives x² − 8x − 20 = 0, with Δ′ = 36 and roots 10 and −2. The distance must be positive, so it is 10 m.', FIG['m9-qd-apply-de2'])
      ] },
    { id: 'toan9-viete-lap-phuong-trinh', title: { vi: 'Toán 9 kì 2 · Định lí Viète và giải bài toán bằng cách lập phương trình', en: 'Maths 9 term 2 · Vieta’s theorem and word problems' }, goal: GOAL,
      reviews: [VT, QP],
      levels: [
        { key: 'm9-vt-sumprod', title: { vi: 'Dùng tổng và tích hai nghiệm', en: 'Using the sum and product of roots' }, count: 2 },
        { key: 'm9-vt-twonums', title: { vi: 'Tìm hai số khi biết tổng và tích', en: 'Finding two numbers from their sum and product' }, count: 2 },
        { key: 'm9-qp-setup', title: { vi: 'Đặt điều kiện và lập phương trình', en: 'Setting conditions and writing the equation' }, count: 2 },
        { key: 'm9-qp-solve', title: { vi: 'Đối chiếu nghiệm với điều kiện', en: 'Checking roots against the conditions' }, count: 2 }],
      questions: [
        q('m9-vt-sumprod-de1', 'compute', 'm9-vt-sumprod', VT,
          'Phương trình 2x² − 11x + c = 0 có một nghiệm là 4. Không cần tìm c, nghiệm còn lại bằng bao nhiêu?',
          'One root of 2x² − 11x + c = 0 is 4. Without finding c, what is the other root?',
          [
            o('7', '7', 'Cách này coi tổng hai nghiệm là 11. Con nhìn lại số đứng trước x².', 'This takes the sum of the roots as 11. Look again at the number in front of x².'), // lỗi: quên chia cho a
            o('1,5', '1.5', 'Tổng hai nghiệm là 11/2 = 5,5 nên nghiệm kia là 5,5 − 4 = 1,5.', 'The sum of the roots is 11/2 = 5.5, so the other root is 5.5 − 4 = 1.5.', true),
            o('−9,5', '−9.5', 'Cách này lấy tổng hai nghiệm là b/a. Con xem lại dấu trong công thức tính tổng.', 'This takes the sum as b/a. Check the sign in the formula for the sum.'), // lỗi: sai dấu của tổng
            o('11/8', '11/8', 'Cách này lấy 11/2 chia cho 4, như thể 11/2 là tích. Con xem 11/2 là tổng hay tích hai nghiệm.', 'This divides 11/2 by 4, as if 11/2 were the product. Is 11/2 the sum or the product?') // lỗi: nhầm tổng với tích
          ],
          'Theo định lí Viète, x₁ + x₂ = −(−11)/2 = 5,5. Một nghiệm là 4 nên nghiệm kia là 1,5. Tổng không phụ thuộc vào c nên không cần tìm c.',
          'By Vieta’s theorem, x₁ + x₂ = −(−11)/2 = 5.5. One root is 4, so the other is 1.5. The sum does not depend on c, so c is not needed.'),
        q('m9-vt-sumprod-de2', 'find-error', 'm9-vt-sumprod', VT,
          'Phương trình x² + 5x − 7 = 0 có hai nghiệm x₁, x₂. Khang tính: x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂) = (−7) · 5 = −35. Nhận xét nào đúng?',
          'The equation x² + 5x − 7 = 0 has two roots x₁, x₂. Khang writes: x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂) = (−7) · 5 = −35. Which comment is right?',
          [
            o('Khang sai khi đặt nhân tử chung', 'Khang factorised wrongly', 'Con nhân x₁x₂ vào từng số hạng trong ngoặc xem có ra lại hai số hạng ban đầu không.', 'Multiply x₁x₂ into the bracket and see whether the two original terms come back.'), // lỗi: nghi bước đúng
            o('Khang thay sai tích hai nghiệm', 'Khang used a wrong product', 'Tích hai nghiệm là c/a với c = −7, a = 1. Con so với số Khang đã thay rồi xem tiếp số kia.', 'The product is c/a with c = −7 and a = 1. Compare with what Khang used, then check the other number.'), // lỗi: bỏ dấu của c
            o('Khang tính đúng cả hai bước', 'Khang did both steps right', 'Bước đầu đúng. Ở bước sau, con tính riêng tổng và tích hai nghiệm, để ý từng dấu.', 'The first step is right. For the second, work out the sum and the product separately and watch each sign.'), // lỗi: không thấy sai dấu
            o('Khang thay sai tổng hai nghiệm', 'Khang used a wrong sum', 'Tổng hai nghiệm là −b/a = −5, nên kết quả đúng là (−7) · (−5) = 35.', 'The sum of the roots is −b/a = −5, so the correct result is (−7) · (−5) = 35.', true)
          ],
          'Δ = 25 + 28 = 53 > 0 nên dùng được định lí Viète: x₁ + x₂ = −5, x₁x₂ = −7. Giá trị đúng là (−7) · (−5) = 35.',
          'Δ = 25 + 28 = 53 > 0, so Vieta’s theorem applies: x₁ + x₂ = −5 and x₁x₂ = −7. The correct value is (−7) · (−5) = 35.'),
        q('m9-vt-twonums-de1', 'compute', 'm9-vt-twonums', VT,
          'Hai số có tổng bằng 3 và tích bằng −28. Đó là hai số nào?',
          'Two numbers have sum 3 and product −28. Which numbers are they?',
          [
            o('7 và −4', '7 and −4', '7 + (−4) = 3 và 7 · (−4) = −28.', '7 + (−4) = 3 and 7 · (−4) = −28.', true),
            o('−7 và 4', '−7 and 4', 'Tích thì đúng, còn tổng thì con cộng lại xem được số dương hay số âm.', 'The product is right. Add them again: is the sum positive or negative?'), // lỗi: lấy nghiệm của u² + Su + P = 0
            o('7 và 4', '7 and 4', 'Hai số này cùng dương nên tích dương. Con tìm hai số trái dấu.', 'Both are positive, so their product is positive. Look for numbers with different signs.'), // lỗi: bỏ dấu của tích
            o('Không có hai số nào', 'There are no such numbers', 'Con tính S² − 4P, nhớ rằng trừ đi một số âm là cộng thêm.', 'Work out S² − 4P, remembering that subtracting a negative number adds.') // lỗi: tính 9 − 112 < 0
          ],
          'Hai số là nghiệm của u² − 3u − 28 = 0. Δ = 9 + 112 = 121 = 11² nên u = (3 ± 11)/2, tức là 7 và −4.',
          'The numbers are the roots of u² − 3u − 28 = 0. Δ = 9 + 112 = 121 = 11², so u = (3 ± 11)/2, that is 7 and −4.'),
        q('m9-vt-twonums-de2', 'real-world', 'm9-vt-twonums', VT,
          'Một ê-ke hình tam giác vuông có cạnh huyền 37 cm và chu vi 84 cm. Hai cạnh góc vuông, tính bằng cm, là nghiệm của phương trình nào?',
          'A set square is a right triangle with a 37 cm hypotenuse and perimeter 84 cm. Its two legs, in cm, are the roots of which equation?',
          [
            o('u² − 84u + 420 = 0', 'u² − 84u + 420 = 0', '84 là tổng của cả ba cạnh. Con bớt cạnh huyền ra rồi mới được tổng hai cạnh góc vuông.', '84 is the sum of all three sides. Take away the hypotenuse to get the sum of the legs.'), // lỗi: lấy chu vi làm tổng
            o('u² + 47u + 420 = 0', 'u² + 47u + 420 = 0', 'Phương trình này chỉ có nghiệm âm, mà cạnh thì phải dương. Con xem lại dấu đứng trước tổng.', 'This equation has only negative roots, but lengths are positive. Check the sign in front of the sum.'), // lỗi: sai dấu của S
            o('u² − 47u + 420 = 0', 'u² − 47u + 420 = 0', 'Tổng là 84 − 37 = 47. Tích là (47² − 37²) : 2 = 420.', 'The sum is 84 − 37 = 47. The product is (47² − 37²) ÷ 2 = 420.', true),
            o('u² − 47u + 840 = 0', 'u² − 47u + 840 = 0', '840 là 47² − 37², bằng hai lần tích. Con khai triển (u₁ + u₂)² ra xem tích xuất hiện mấy lần.', '840 is 47² − 37², which is twice the product. Expand (u₁ + u₂)² and see how many times the product appears.') // lỗi: quên chia đôi
          ],
          'Gọi hai cạnh góc vuông là u₁, u₂ thì u₁ + u₂ = 47 và u₁² + u₂² = 37² = 1369. Vì 47² = 1369 + 2u₁u₂ nên u₁u₂ = 420. Giải phương trình được 35 và 12.',
          'Let the legs be u₁ and u₂. Then u₁ + u₂ = 47 and u₁² + u₂² = 37² = 1369. Since 47² = 1369 + 2u₁u₂, we get u₁u₂ = 420. The roots are 35 and 12.', FIG['m9-vt-twonums-de2']),
        q('m9-qp-setup-de1', 'explain', 'm9-qp-setup', QP,
          'Một nhóm chia đều nhau trồng 112 cây. Đến hôm trồng có 2 bạn vắng nên mỗi bạn còn lại phải trồng thêm 1 cây. Gọi x là số bạn lúc đầu (x ∈ ℕ*, x > 2). Phương trình nào đúng?',
          'A group shares the planting of 112 trees equally. On the day, 2 members are away, so each of the others plants 1 more tree. Let x be the original number of members (x ∈ ℕ*, x > 2). Which equation is right?',
          [
            o('112/x − 112/(x − 2) = 1', '112/x − 112/(x − 2) = 1', 'Con thử x = 10. Ít người hơn thì mỗi bạn trồng nhiều hơn, vậy vế trái ra số dương hay số âm?', 'Try x = 10. With fewer people each plants more, so is the left side positive or negative?'), // lỗi: trừ ngược
            o('112/(x + 2) − 112/x = 1', '112/(x + 2) − 112/x = 1', 'x + 2 là khi có thêm hai bạn. Con đọc lại xem hôm trồng nhóm đông lên hay ít đi.', 'x + 2 means two more members. Read again: did the group grow or shrink on the day?'), // lỗi: cộng thay vì trừ
            o('112/(x − 1) − 112/x = 2', '112/(x − 1) − 112/x = 2', 'Con xem lại số 2 và số 1 trong đề, số nào đếm bạn, số nào đếm cây.', 'Look at the 2 and the 1 in the question: which counts people and which counts trees?'), // lỗi: hoán đổi hai số liệu
            o('112/(x − 2) − 112/x = 1', '112/(x − 2) − 112/x = 1', 'Lúc sau mỗi bạn trồng 112/(x − 2) cây, nhiều hơn dự định 1 cây.', 'In the end each plants 112/(x − 2) trees, 1 more than planned.', true)
          ],
          'Dự định mỗi bạn trồng 112/x cây, thật ra trồng 112/(x − 2) cây, hơn nhau 1 cây. Giải ra x = 16 (loại −14). Thử lại 112 : 16 = 7 và 112 : 14 = 8.',
          'The plan was 112/x trees each; in fact it was 112/(x − 2), which is 1 more. Solving gives x = 16 (reject −14). Check: 112 ÷ 16 = 7 and 112 ÷ 14 = 8.'),
        q('m9-qp-setup-de2', 'real-world', 'm9-qp-setup', QP,
          'Giả sử bác thợ gập đứng hai mép của tấm tôn rộng 36 cm, mỗi mép x (cm), để làm máng nước. Mặt cắt của máng là hình chữ nhật có diện tích 160 cm². Dòng nào ghi đúng cả phương trình lẫn điều kiện của x?',
          'Suppose a worker folds up both edges of a sheet 36 cm wide, each by x (cm), to make a gutter. The cross-section is a rectangle of area 160 cm². Which line gives both the right equation and the full condition on x?',
          [
            o('x(36 − 2x) = 160, 0 < x < 18', 'x(36 − 2x) = 160, 0 < x < 18', 'Hai mép lấy mất 2x nên đáy máng rộng 36 − 2x, số này phải dương.', 'The two edges use up 2x, so the bottom is 36 − 2x wide, and this must be positive.', true),
            o('x(36 − x) = 160, 0 < x < 36', 'x(36 − x) = 160, 0 < x < 36', 'Cách này mới bớt một mép. Con nhìn hình đếm xem có mấy phần rộng x được gập lên.', 'This removes only one edge. Look at the picture and count the parts of width x that are folded up.'), // lỗi: chỉ trừ một mép
            o('x(36 − 2x) = 160, x > 0', 'x(36 − 2x) = 160, x > 0', 'Phương trình ổn, nhưng con thử x = 20 xem đáy máng rộng bao nhiêu.', 'The equation is fine, but try x = 20: how wide is the bottom of the gutter?'), // lỗi: điều kiện chưa đủ chặt
            o('2x(36 − 2x) = 160, 0 < x < 18', '2x(36 − 2x) = 160, 0 < x < 18', 'Điều kiện ổn. Diện tích là đáy nhân chiều cao, con xem thành máng cao x hay 2x.', 'The condition is fine. Area is base times height; are the walls x or 2x high?') // lỗi: cộng hai thành máng làm chiều cao
          ],
          'Mặt cắt có chiều cao x và đáy 36 − 2x. Cả hai phải dương nên 0 < x < 18. Diện tích cho x(36 − 2x) = 160, giải ra x = 8 hoặc x = 10, cả hai đều dùng được.',
          'The cross-section has height x and base 36 − 2x. Both must be positive, so 0 < x < 18. The area gives x(36 − 2x) = 160, with roots x = 8 and x = 10; both can be used.', FIG['m9-qp-setup-de2']),
        q('m9-qp-solve-de1', 'explain', 'm9-qp-solve', QP,
          'Hai **số tự nhiên** lẻ liên tiếp có tích bằng 195. Gọi số bé là x, ta có x(x + 2) = 195, giải ra x = 13 hoặc x = −15. Con trả lời thế nào?',
          'Two consecutive odd **natural numbers** have product 195. Let x be the smaller one: x(x + 2) = 195 gives x = 13 or x = −15. What is your answer?',
          [
            o('Hai số là 13 và −15', 'The numbers are 13 and −15', '13 và −15 là hai nghiệm, tức là hai khả năng của số bé. Con nhân chúng lại xem có được 195 không.', '13 and −15 are the two roots, two options for the smaller number. Multiply them: do you get 195?'), // lỗi: coi hai nghiệm là hai số cần tìm
            o('Có hai cặp: 13 và 15; −15 và −13', 'Two pairs: 13 and 15; −15 and −13', 'Cặp số âm cũng có tích 195, nhưng con đọc lại chữ in đậm trong đề.', 'The negative pair also has product 195, but read the bold words in the question again.'), // lỗi: không đối chiếu điều kiện
            o('Hai số là 13 và 15', 'The numbers are 13 and 15', 'x là số tự nhiên nên loại −15. Số bé là 13, số lớn là 13 + 2 = 15.', 'x is a natural number, so reject −15. The smaller is 13 and the larger is 13 + 2 = 15.', true),
            o('Hai số là 15 và 17', 'The numbers are 15 and 17', 'Cách này bỏ dấu trừ của −15 rồi dùng tiếp. Con nhân 15 với 17 để thử lại.', 'This drops the minus sign of −15 and carries on. Multiply 15 by 17 to check.') // lỗi: đổi dấu nghiệm âm
          ],
          'Điều kiện là x tự nhiên và lẻ, nên chỉ nhận x = 13. Số còn lại là 15, và 13 · 15 = 195.',
          'x must be an odd natural number, so only x = 13 is accepted. The other number is 15, and 13 · 15 = 195.'),
        q('m9-qp-solve-de2', 'real-world', 'm9-qp-solve', QP,
          'Số tuổi của Vy cách đây 10 năm nhân với số tuổi của Vy cách đây 4 năm được 16. Năm nay Vy bao nhiêu tuổi?',
          'Vy’s age 10 years ago times her age 4 years ago is 16. How old is Vy this year?',
          [
            o('8 tuổi', '8 years old', '8 là số tuổi của Vy cách đây 4 năm. Con đọc lại xem đề hỏi lúc nào.', '8 was Vy’s age 4 years ago. Check which year the question asks about.'), // lỗi: trả lời nhầm đại lượng
            o('12 tuổi', '12 years old', '(12 − 10)(12 − 4) = 2 · 8 = 16. Nghiệm 2 bị loại vì x phải lớn hơn 10.', '(12 − 10)(12 − 4) = 2 · 8 = 16. The root 2 is rejected because x must be above 10.', true),
            o('2 tuổi', '2 years old', 'Nếu năm nay Vy 2 tuổi thì 10 năm trước Vy đã sinh ra chưa? Con đặt điều kiện cho x.', 'If Vy were 2 this year, was she born 10 years ago? Set a condition for x.'), // lỗi: chọn nghiệm không hợp điều kiện
            o('2 hoặc 12 tuổi', '2 or 12 years old', 'Cả hai đều là nghiệm dương, nhưng con thử từng số với câu “cách đây 10 năm”.', 'Both roots are positive, but test each one against “10 years ago”.') // lỗi: nghiệm dương nào cũng nhận
          ],
          'Gọi tuổi năm nay là x, x > 10. Từ (x − 10)(x − 4) = 16 có x² − 14x + 24 = 0, nghiệm là 12 và 2. Vì x > 10 nên Vy 12 tuổi.',
          'Let x be her age this year, x > 10. From (x − 10)(x − 4) = 16 we get x² − 14x + 24 = 0, with roots 12 and 2. Since x > 10, Vy is 12.')
      ] },
    { id: 'toan9-tan-so-xac-suat', title: { vi: 'Toán 9 kì 2 · Tần số và xác suất', en: 'Maths 9 term 2 · Frequency and probability' }, goal: GOAL,
      reviews: [FQ, SS],
      levels: [
        { key: 'm9-fq-relative', title: { vi: 'Tính và so sánh tần số tương đối', en: 'Finding and comparing relative frequencies' }, count: 2 },
        { key: 'm9-fq-grouped', title: { vi: 'Đọc và vẽ biểu đồ ghép nhóm', en: 'Reading and drawing grouped-data charts' }, count: 2 },
        { key: 'm9-ss-space', title: { vi: 'Mô tả không gian mẫu', en: 'Describing a sample space' }, count: 2 },
        { key: 'm9-ss-prob', title: { vi: 'Tính xác suất của biến cố', en: 'Computing the probability of an event' }, count: 2 }],
      questions: [
        q('m9-fq-relative-de1', 'compute', 'm9-fq-relative', FQ,
          'Giả sử một câu lạc bộ vẽ biểu đồ hình quạt tròn về việc các bạn thích làm lúc rảnh như hình. Tần số tương đối của “đọc truyện” là bao nhiêu?',
          'Suppose a club draws the pie chart shown of what members like to do in their free time. What is the relative frequency of “reading stories”?',
          [
            o('15%', '15%', 'Cả hình tròn là 360°, nên f = 54 : 360 · 100% = 15%.', 'The whole circle is 360°, so f = 54 ÷ 360 · 100% = 15%.', true),
            o('30%', '30%', 'Cách này chia 54 cho 180. Con xem lại cả hình tròn có bao nhiêu độ.', 'This divides 54 by 180. Check how many degrees the whole circle has.'), // lỗi: lấy 180° làm cả vòng
            o('54%', '54%', 'Số 54 trong hình đi với đơn vị độ. Con đổi số độ ấy ra phần trăm của cả hình tròn.', 'The 54 in the picture is in degrees. Turn it into a percentage of the whole circle.'), // lỗi: đọc độ thành phần trăm
            o('Khoảng 6,7%', 'About 6.7%', 'Cách này lấy 360 chia cho 54, tức là đếm xem có mấy quạt như thế trong hình tròn. Con cần phép chia ngược lại.', 'This divides 360 by 54, counting how many such sectors fit in the circle. You need the opposite division.') // lỗi: chia ngược
          ],
          'Quạt có số đo 360° · f nên f = 54° : 360° = 0,15 = 15%. Quạt này nhỏ hơn một phần tư hình tròn, khớp với 15% < 25%.',
          'A sector measures 360° · f, so f = 54° ÷ 360° = 0.15 = 15%. The sector is smaller than a quarter of the circle, which fits 15% < 25%.', FIG['m9-fq-relative-de1']),
        q('m9-fq-relative-de2', 'explain', 'm9-fq-relative', FQ,
          'Giả sử tháng trước, 12% số đơn của cửa hàng A bị giao trễ, còn ở cửa hàng B là 8%. Bảo nói: “Cửa hàng A có nhiều đơn trễ hơn.” Nhận xét nào đúng?',
          'Suppose last month 12% of shop A’s orders arrived late, and 8% of shop B’s. Bao says: “Shop A had more late orders.” Which comment is right?',
          [
            o('Bảo đúng, vì 12% lớn hơn 8%', 'Bao is right, because 12% is more than 8%', 'Phần trăm cho biết ở đâu hay trễ hơn, chưa cho biết số đơn trễ. Con thử A có 100 đơn, B có 1000 đơn.', 'The percentage shows where delays are more common, not how many there were. Try 100 orders at A and 1000 at B.'), // lỗi: so phần trăm thay cho so số lượng
            o('Bảo sai, vì B mới có nhiều đơn trễ hơn', 'Bao is wrong, because B had more late orders', 'Con thử A và B cùng có 100 đơn xem B có nhiều đơn trễ hơn không. Đề đã cho đủ số để nói vậy chưa?', 'Try 100 orders at each shop. Does B have more late ones? Does the question give enough to say so?'), // lỗi: khẳng định ngược lại khi thiếu dữ kiện
            o('Chưa rõ, vì thiếu tổng số đơn mỗi nơi', 'Not known, as the total orders are missing', 'Số đơn trễ bằng tần số tương đối nhân với tổng số đơn, mà đề chưa cho tổng số đơn.', 'Late orders equal the relative frequency times the total, and the totals are not given.', true),
            o('Chưa rõ, vì 12% và 8% chưa cộng đủ 100%', 'Not known, as 12% and 8% do not add to 100%', 'Hai số này thuộc hai cửa hàng khác nhau nên không cần cộng lại được 100%. Con nghĩ xem 12% là 12% của số nào.', 'The two numbers belong to different shops, so they need not add to 100%. Think: 12% of what number?') // lỗi: cộng tần số tương đối của hai mẫu
          ],
          'Tần số m = f · n. Nếu A có 100 đơn, B có 1000 đơn thì A trễ 12 đơn, B trễ 80 đơn. Nếu mỗi nơi có 100 đơn thì A trễ nhiều hơn. Phải biết n của mỗi nơi mới so được.',
          'Frequency m = f · n. With 100 orders at A and 1000 at B, A has 12 late orders and B has 80. With 100 at each shop, A has more. You need n for each shop to compare.'),
        q('m9-fq-grouped-de1', 'explain', 'm9-fq-grouped', FQ,
          'Giả sử người ta đo chiều dài một số quả dưa leo rồi chia thành các nhóm [14; 16), [16; 18), [18; 20), [20; 22). Hình vẽ biểu đồ tần số tương đối. Quả dài đúng 18 cm được tính vào cột nào?',
          'Suppose some cucumbers are measured and put into groups [14; 16), [16; 18), [18; 20), [20; 22). The chart shows the relative frequencies. In which column is a cucumber exactly 18 cm long counted?',
          [
            o('Cột 35%', 'The 35% column', 'Cột này là nhóm [16; 18). Con xem dấu ngoặc bên phải có lấy số 18 không.', 'This column is group [16; 18). Does the bracket on the right include 18?'), // lỗi: lấy đầu mút phải
            o('Cột 40%', 'The 40% column', 'Nhóm [18; 20) lấy số 18, nên quả này nằm ở cột 40%.', 'Group [18; 20) includes 18, so this cucumber is in the 40% column.', true),
            o('Cả cột 35% và cột 40%', 'Both the 35% and 40% columns', 'Tính vào hai cột thì một quả bị đếm hai lần. Con dùng dấu ngoặc để chọn một nhóm.', 'Using two columns counts one cucumber twice. Use the brackets to choose one group.'), // lỗi: đếm số ở ranh giới hai lần
            o('Không cột nào', 'Neither column', 'Quả nào cũng phải thuộc một nhóm thì tổng mới đủ 100%. Con xem dấu ngoặc vuông nghĩa là gì.', 'Every cucumber must be in a group for the total to be 100%. What does the square bracket mean?') // lỗi: bỏ số ở ranh giới
          ],
          'Nhóm [a; b) lấy a, không lấy b. Vậy 18 không thuộc [16; 18) mà thuộc [18; 20), là cột cao 40%.',
          'Group [a; b) includes a but not b. So 18 is not in [16; 18); it is in [18; 20), the 40% column.', FIG['m9-fq-grouped-de1']),
        q('m9-fq-grouped-de2', 'find-error', 'm9-fq-grouped', FQ,
          'Giả sử hỏi 40 bạn về số phút gấp chăn màn, dọn phòng buổi sáng: [0; 5) có 6 bạn, [5; 10) có 10 bạn, [10; 15) có 16 bạn, [15; 20) có 8 bạn. Tú vẽ biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng như hình. Tú phải sửa gì?',
          'Suppose 40 students say how many minutes they spend tidying up in the morning: [0; 5) has 6 students, [5; 10) has 10, [10; 15) has 16, [15; 20) has 8. Tu draws the line chart of grouped relative frequencies shown. What must Tu fix?',
          [
            o('Dời mỗi điểm sang mút trái của nhóm', 'Move each point to the left end of its group', 'Mút trái cũng chỉ là mép của nhóm. Con tìm một số đại diện cho cả nhóm.', 'The left end is only an edge of the group too. Find one number that stands for the whole group.'), // lỗi: dùng mút trái
            o('Đổi chiều cao thành 6, 10, 16, 8', 'Change the heights to 6, 10, 16, 8', 'Các số ấy là tần số. Biểu đồ này vẽ tần số tương đối, con thử tính 6 : 40.', 'Those are frequencies. This chart shows relative frequencies; work out 6 ÷ 40.'), // lỗi: vẽ tần số thay cho tần số tương đối
            o('Không phải sửa gì, hình đã đúng', 'Nothing, the chart is correct', 'Chiều cao thì đúng. Con xem nhóm [0; 5) được chấm ở số nào trên trục ngang.', 'The heights are right. Look where group [0; 5) is marked on the horizontal axis.'), // lỗi: chỉ kiểm tung độ
            o('Dời mỗi điểm về chính giữa nhóm', 'Move each point to the middle of its group', 'Điểm của mỗi nhóm phải đặt ở giá trị đại diện 2,5; 7,5; 12,5; 17,5.', 'Each point belongs at the middle value: 2.5; 7.5; 12.5; 17.5.', true)
          ],
          'Các tần số tương đối 15%, 25%, 40%, 20% đều đúng. Nhưng Tú chấm ở mút phải 5, 10, 15, 20. Phải chấm ở giá trị đại diện (a + b) : 2 của mỗi nhóm.',
          'The relative frequencies 15%, 25%, 40%, 20% are all correct. But Tu marked the right ends 5, 10, 15, 20. The points belong at the middle value (a + b) ÷ 2 of each group.', FIG['m9-fq-grouped-de2']),
        q('m9-ss-space-de1', 'explain', 'm9-ss-space', SS,
          'Hộp thứ nhất có hai thẻ ghi 1 và 2. Hộp thứ hai có hai thẻ ghi 2 và 3. Rút ngẫu nhiên mỗi hộp một thẻ, ghi số ở hộp thứ nhất trước. Không gian mẫu là tập hợp nào?',
          'The first box has two cards, 1 and 2. The second box has two cards, 2 and 3. Draw one card at random from each box and write the number from the first box first. Which set is the sample space?',
          [
            o('{(1; 2); (1; 3); (2; 3)}', '{(1, 2); (1, 3); (2, 3)}', 'Hộp nào cũng có thẻ số 2. Con thử rút hộp thứ nhất được 2 rồi kể hết các thẻ có thể rút ở hộp thứ hai.', 'Both boxes have a card 2. Suppose the first box gives 2, then list every card the second box can give.'), // lỗi: bỏ cặp hai số giống nhau
            o('{3; 4; 5}', '{3; 4; 5}', 'Tập này ghi tổng hai số. Mỗi kết quả phải cho biết rút được thẻ nào ở từng hộp.', 'This set lists the sums. Each outcome must show which card came from each box.'), // lỗi: ghi tổng thay cho kết quả
            o('{(1; 2); (1; 3); (2; 2); (2; 3)}', '{(1, 2); (1, 3); (2, 2); (2, 3)}', 'Mỗi thẻ của hộp thứ nhất ghép được với 2 thẻ của hộp thứ hai, đủ 4 kết quả.', 'Each card from the first box pairs with 2 cards from the second, 4 outcomes in all.', true),
            o('{(1; 2); (1; 3); (2; 2); (2; 3); (3; 2)}', '{(1, 2); (1, 3); (2, 2); (2, 3); (3, 2)}', 'Con xem số đứng trước của từng cặp có nằm trong hộp thứ nhất không.', 'Check whether the first number of every pair is in the first box.') // lỗi: đổi chỗ cả khi hộp thứ nhất không có thẻ đó
          ],
          'Hộp thứ nhất ra 1 thì có (1; 2), (1; 3). Hộp thứ nhất ra 2 thì có (2; 2), (2; 3). Tất cả có 2 · 2 = 4 kết quả.',
          'If the first box gives 1, we get (1, 2) and (1, 3). If it gives 2, we get (2, 2) and (2, 3). That is 2 · 2 = 4 outcomes.'),
        q('m9-ss-space-de2', 'real-world', 'm9-ss-space', SS,
          'Đội múa có 3 bạn nam và 5 bạn nữ. Cô chọn ngẫu nhiên một đôi gồm **một nam và một nữ**. Không gian mẫu có bao nhiêu kết quả?',
          'A dance team has 3 boys and 5 girls. The teacher picks at random a pair made of **one boy and one girl**. How many outcomes are in the sample space?',
          [
            o('8', '8', 'Cách này cộng số bạn, tức là mới chọn một người. Một kết quả ở đây là một đôi.', 'This adds the numbers of children, which picks only one person. An outcome here is a pair.'), // lỗi: cộng
            o('15', '15', 'Mỗi bạn nam ghép được với 5 bạn nữ, nên có 3 · 5 = 15 đôi.', 'Each boy can be paired with 5 girls, so there are 3 · 5 = 15 pairs.', true),
            o('28', '28', 'Số này đếm mọi đôi trong 8 bạn, kể cả đôi hai nữ. Con đọc lại phần in đậm.', 'This counts every pair among the 8 children, even two girls. Read the bold words again.'), // lỗi: đếm mọi đôi
            o('30', '30', 'Cách này đếm “An và Hoa”, “Hoa và An” thành hai đôi. Con xem đổi chỗ có ra đôi mới không.', 'This counts “An and Hoa” and “Hoa and An” as two pairs. Does swapping make a new pair?') // lỗi: đếm hai lần
          ],
          'Kẻ bảng 3 hàng cho ba bạn nam, 5 cột cho năm bạn nữ. Mỗi ô là một đôi, có 3 · 5 = 15 ô.',
          'Draw a table with 3 rows for the boys and 5 columns for the girls. Each cell is one pair, so there are 3 · 5 = 15 cells.'),
        q('m9-ss-prob-de1', 'compute', 'm9-ss-prob', SS,
          'Đĩa quay chia 10 phần bằng nhau như hình. Quay một lần, xác suất để kim chỉ vào một **ước của 10** là bao nhiêu?',
          'A spinner is divided into 10 equal parts, as shown. In one spin, what is the probability that it stops on a **divisor of 10**?',
          [
            o('1/5', '1/5', 'Tỉ số này ứng với hai số thuận lợi, có lẽ là 2 và 5. Con thử xem 1 và 10 có là ước của 10 không.', 'This fits two favourable numbers, perhaps 2 and 5. Check whether 1 and 10 are divisors of 10.'), // lỗi: quên 1 và 10
            o('3/10', '3/10', 'Tỉ số này ứng với ba số thuận lợi. Con chia 10 cho từng số từ 1 đến 10 để không sót.', 'This fits three favourable numbers. Divide 10 by each number from 1 to 10 so that you miss none.'), // lỗi: sót một ước
            o('3/5', '3/5', 'Đây là xác suất của biến cố ngược lại, kim chỉ vào số không phải ước. Con xem lại đề hỏi gì.', 'This is the probability of the opposite event, a number that is not a divisor. Check what is asked.'), // lỗi: tính biến cố ngược lại
            o('2/5', '2/5', 'Có 4 ước là 1, 2, 5, 10 trong 10 số, nên xác suất là 4/10 = 2/5.', 'There are 4 divisors, 1, 2, 5, 10, among 10 numbers, so the probability is 4/10 = 2/5.', true)
          ],
          'Mười phần bằng nhau nên các kết quả đồng khả năng. Các kết quả thuận lợi là 1, 2, 5, 10, nên P = 4/10 = 2/5.',
          'The ten parts are equal, so the outcomes are equally likely. The favourable ones are 1, 2, 5, 10, so P = 4/10 = 2/5.', FIG['m9-ss-prob-de1']),
        q('m9-ss-prob-de2', 'compute', 'm9-ss-prob', SS,
          'Có bốn thẻ ghi 2, 4, 5, 7. Rút lần lượt hai thẻ, không trả lại, rồi ghép theo thứ tự rút thành số có hai chữ số. Xác suất để số đó chia hết cho 3 là bao nhiêu?',
          'Four cards show 2, 4, 5, 7. Draw two cards one after another without putting back and write them in that order as a two-digit number. What is the probability that it is a multiple of 3?',
          [
            o('2/3', '2/3', 'Có 12 số, trong đó 24, 42, 27, 72, 45, 54, 57, 75 chia hết cho 3, nên P = 8/12 = 2/3.', 'There are 12 numbers, and 24, 42, 27, 72, 45, 54, 57, 75 are multiples of 3, so P = 8/12 = 2/3.', true),
            o('1/3', '1/3', 'Tử số này mới đếm mỗi đôi thẻ một lần. Ghép 2 rồi 4 với ghép 4 rồi 2 có ra cùng một số không?', 'This numerator counts each pair of cards once. Do 2 then 4 and 4 then 2 make the same number?'), // lỗi: tử bỏ thứ tự, mẫu có thứ tự
            o('1/2', '1/2', 'Tỉ số này ứng với 16 kết quả, tính cả 22, 44, 55, 77. Con xem các số ấy có rút ra được không.', 'This fits 16 outcomes, counting 22, 44, 55, 77 as well. Can those numbers be drawn?'), // lỗi: coi như có trả lại
            o('0', '0', 'Số chia hết cho 3 không cần có chữ số 3. Con xét tổng hai chữ số.', 'A multiple of 3 does not need the digit 3. Look at the sum of the two digits.') // lỗi: tưởng phải có chữ số chia hết cho 3
          ],
          'Không gian mẫu có 4 · 3 = 12 số đồng khả năng. Số chia hết cho 3 khi tổng hai chữ số chia hết cho 3, có các đôi 2 và 4, 2 và 7, 4 và 5, 5 và 7. Mỗi đôi cho 2 số nên P = 8/12 = 2/3.',
          'The sample space has 4 · 3 = 12 equally likely numbers. A number is a multiple of 3 when its digit sum is, which happens for 2 and 4, 2 and 7, 4 and 5, 5 and 7. Each pair gives 2 numbers, so P = 8/12 = 2/3.')
      ] },
    { id: 'toan9-goc-noi-tiep-tam-giac', title: { vi: 'Toán 9 kì 2 · Góc nội tiếp, đường tròn ngoại tiếp và nội tiếp tam giác', en: 'Maths 9 term 2 · Inscribed angles, circumcircles and incircles' }, goal: GOAL,
      reviews: [IA, CIC],
      levels: [
        { key: 'm9-ia-def', title: { vi: 'Tìm cung bị chắn của góc nội tiếp', en: 'Finding the arc an inscribed angle cuts off' }, count: 2 },
        { key: 'm9-ia-apply', title: { vi: 'Dùng góc nội tiếp để tính góc, cung và độ dài', en: 'Using inscribed angles to find angles, arcs and lengths' }, count: 2 },
        { key: 'm9-cic-circum', title: { vi: 'Tìm tâm và bán kính đường tròn ngoại tiếp', en: 'Finding the centre and radius of a circumcircle' }, count: 2 },
        { key: 'm9-cic-in', title: { vi: 'Tìm bán kính đường tròn nội tiếp', en: 'Finding the radius of an incircle' }, count: 2 }],
      questions: [
        q('m9-ia-def-de1', 'explain', 'm9-ia-def', IA,
          'Bốn điểm A, B, C, D nằm trên đường tròn như hình. Góc nào **chắc chắn** bằng góc ACB được tô đỏ?',
          'Points A, B, C, D lie on a circle as shown. Which angle **must** equal the red angle ACB?',
          [
            o('∠ACD', '∠ACD', 'Hai góc này chung đỉnh C nhưng chắn hai cung khác nhau. Con tìm cung nằm trong từng góc.', 'These angles share the vertex C but cut off different arcs. Find the arc inside each angle.'), // lỗi: chung đỉnh thì bằng nhau
            o('∠CAB', '∠CAB', 'Muốn hai góc này bằng nhau thì tam giác ABC phải cân tại B, mà đề không nói vậy. Con so cung bị chắn.', 'For these to be equal, triangle ABC would have to be isosceles at B, which is not given. Compare the arcs.'), // lỗi: coi tam giác ABC cân
            o('∠CBD', '∠CBD', 'Hai góc này trông như so le trong, nhưng đề không cho cạnh nào song song. Con so cung bị chắn.', 'These look like alternate angles, but no sides are said to be parallel. Compare the arcs.'), // lỗi: nhầm với góc so le trong
            o('∠ADB', '∠ADB', 'Cả hai góc đều chắn cung nhỏ AB.', 'Both angles cut off the minor arc AB.', true)
          ],
          'Góc ACB chắn cung AB không chứa C. Góc ADB cũng chắn đúng cung đó, nên hai góc bằng nhau dù C và D nằm ở hai chỗ khác nhau.',
          'Angle ACB cuts off the arc AB that does not contain C. Angle ADB cuts off the same arc, so they are equal even though C and D are at different places.', FIG['m9-ia-def-de1']),
        q('m9-ia-def-de2', 'compute', 'm9-ia-def', IA,
          'Ba điểm A, B, C chia đường tròn thành ba cung AB, BC, CA có số đo tỉ lệ với 2, 3, 4. Góc BAC của tam giác ABC bằng bao nhiêu độ?',
          'Points A, B, C cut a circle into three arcs AB, BC, CA whose measures are in the ratio 2 : 3 : 4. How many degrees is angle BAC of triangle ABC?',
          [
            o('120°', '120°', 'Đó là số đo của cung BC. Từ cung sang góc nội tiếp còn một bước nữa.', 'That is the measure of arc BC. There is one more step from the arc to the inscribed angle.'), // lỗi: quên chia đôi
            o('60°', '60°', 'Cung BC đo 360° : 9 · 3 = 120°, góc BAC chắn cung này nên bằng 60°.', 'Arc BC is 360° ÷ 9 · 3 = 120°, and angle BAC cuts it off, so it is 60°.', true),
            o('40°', '40°', 'Đây là góc chắn cung AB. Góc BAC có đỉnh A, con tìm cung không chứa A.', 'This is the angle on arc AB. Angle BAC has its vertex at A, so find the arc without A.'), // lỗi: chọn cung AB
            o('80°', '80°', 'Đây là góc chắn cung CA. Cung bị chắn không được có đầu mút ở đỉnh A, con chọn lại.', 'This is the angle on arc CA. The arc cut off cannot end at the vertex A, so choose again.') // lỗi: chọn cung CA
          ],
          'Tổng số phần là 2 + 3 + 4 = 9, mỗi phần 40°. Cung BC đo 120° và không chứa A, nên ∠BAC = 120° : 2 = 60°.',
          'There are 2 + 3 + 4 = 9 parts of 40° each. Arc BC is 120° and does not contain A, so ∠BAC = 120° ÷ 2 = 60°.'),
        q('m9-ia-apply-de1', 'compute', 'm9-ia-apply', IA,
          'AB là đường kính của đường tròn tâm O, ∠CAB = 37° như hình. Cung nhỏ AC có số đo bằng bao nhiêu?',
          'AB is a diameter of the circle with centre O, and ∠CAB = 37° as shown. What is the measure of the minor arc AC?',
          [
            o('74°', '74°', 'Góc 37° chắn cung BC nên đây là số đo cung BC. Con tìm tiếp cung AC trên nửa đường tròn.', 'The 37° angle cuts off arc BC, so this is arc BC. Now find arc AC on the semicircle.'), // lỗi: lấy nhầm cung BC
            o('53°', '53°', 'Đây là số đo góc ABC. Con xem góc này bằng cung AC hay bằng nửa cung AC.', 'This is angle ABC. Is that angle equal to arc AC or to half of it?'), // lỗi: quên nhân đôi
            o('106°', '106°', '∠ACB = 90° nên ∠ABC = 53°, cung AC đo 2 · 53° = 106°.', '∠ACB = 90°, so ∠ABC = 53° and arc AC is 2 · 53° = 106°.', true),
            o('143°', '143°', 'Cách này lấy 180° trừ thẳng số đo góc. Con đổi góc 37° ra số đo cung trước đã.', 'This subtracts the angle straight from 180°. First turn the 37° angle into an arc.') // lỗi: trừ góc nội tiếp khỏi nửa vòng
          ],
          'Góc CAB chắn cung nhỏ BC nên cung này đo 2 · 37° = 74°. AB là đường kính nên cung AC và cung BC cộng lại bằng 180°. Cung AC đo 180° − 74° = 106°.',
          'Angle CAB cuts off the minor arc BC, which is 2 · 37° = 74°. AB is a diameter, so arcs AC and BC add to 180°. Arc AC is 180° − 74° = 106°.', FIG['m9-ia-apply-de1']),
        q('m9-ia-apply-de2', 'real-world', 'm9-ia-apply', IA,
          'Giả sử một hồ nước hình tròn có cây cầu thẳng AB dài 40 m. Đứng ở điểm C trên bờ, Mai đo được ∠ACB = 30°. Bán kính của hồ bằng bao nhiêu?',
          'Suppose a round lake has a straight bridge AB, 40 m long. Standing at C on the shore, Mai measures ∠ACB = 30°. What is the radius of the lake?',
          [
            o('40 m', '40 m', 'Góc ở tâm AOB = 60° nên tam giác OAB đều, OA = AB = 40 m.', 'The central angle AOB is 60°, so triangle OAB is equilateral and OA = AB = 40 m.', true),
            o('20 m', '20 m', 'Số này đúng khi AB là đường kính. Lúc đó góc ACB phải bằng bao nhiêu độ?', 'This is right if AB is a diameter. What would angle ACB be then?'), // lỗi: coi AB là đường kính
            o('20√2 m', '20√2 m', 'Số này ứng với góc ở tâm 90°. Con tính lại góc AOB từ góc ACB.', 'This fits a central angle of 90°. Work out angle AOB again from angle ACB.'), // lỗi: coi tam giác OAB vuông cân
            o('Chưa tính được, vì thiếu độ dài CA', 'Not enough, as CA is missing', 'C đi dọc bờ bên kia cầu thì góc ACB vẫn giữ nguyên, nên CA không quan trọng. Con nối tâm O với A và B.', 'As C moves along the far shore, angle ACB stays the same, so CA does not matter. Join the centre O to A and B.') // lỗi: tưởng thiếu dữ kiện
          ],
          'Góc nội tiếp ACB = 30° nên cung nhỏ AB đo 60°, ∠AOB = 60°. Tam giác OAB có OA = OB và một góc 60° nên là tam giác đều. Bán kính bằng 40 m.',
          'The inscribed angle ACB is 30°, so the minor arc AB is 60° and ∠AOB = 60°. Triangle OAB has OA = OB and a 60° angle, so it is equilateral. The radius is 40 m.', FIG['m9-ia-apply-de2']),
        q('m9-cic-circum-de1', 'compute', 'm9-cic-circum', CIC,
          'Tam giác ABC vuông tại A có bán kính đường tròn ngoại tiếp 13 cm, AB = 10 cm. Cạnh AC dài bao nhiêu?',
          'Triangle ABC has a right angle at A, circumradius 13 cm and AB = 10 cm. How long is AC?',
          [
            o('16 cm', '16 cm', 'Cách này lấy 26 − 10. Ba cạnh của tam giác vuông liên hệ qua bình phương, con dùng định lí Pythagore.', 'This is 26 − 10. The sides of a right triangle are linked by their squares; use the Pythagorean theorem.'), // lỗi: trừ độ dài
            o('24 cm', '24 cm', 'BC = 2 · 13 = 26 cm nên AC = √(26² − 10²) = 24 cm.', 'BC = 2 · 13 = 26 cm, so AC = √(26² − 10²) = 24 cm.', true),
            o('√69 cm', '√69 cm', 'Cách này coi 13 cm là cạnh huyền. Con xem tâm đường tròn ngoại tiếp nằm ở đâu trên cạnh huyền.', 'This takes 13 cm as the hypotenuse. Where on the hypotenuse is the circumcentre?'), // lỗi: lấy R làm cạnh huyền
            o('12 cm', '12 cm', 'Đây là khoảng cách từ tâm đến AB, chưa phải cạnh AC. Con xem lại độ dài cạnh huyền.', 'This is the distance from the centre to AB, not the side AC. Check the length of the hypotenuse.') // lỗi: dừng ở tam giác nhỏ có cạnh huyền R
          ],
          'Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền, nên BC = 2R = 26 cm. Do đó AC² = 676 − 100 = 576, AC = 24 cm.',
          'The circumcentre of a right triangle is the midpoint of the hypotenuse, so BC = 2R = 26 cm. Hence AC² = 676 − 100 = 576 and AC = 24 cm.'),
        q('m9-cic-circum-de2', 'explain', 'm9-cic-circum', CIC,
          'Tam giác ABC vẽ trên lưới ô vuông. Điểm nào trong bốn điểm M, N, P, Q là tâm đường tròn ngoại tiếp tam giác?',
          'Triangle ABC is drawn on a square grid. Which of the points M, N, P, Q is the centre of its circumcircle?',
          [
            o('Điểm M', 'Point M', 'M là trung điểm AB nên chỉ chắc MA = MB. Con đếm ô để so MA với MC.', 'M is the midpoint of AB, so only MA = MB is certain. Count squares to compare MA with MC.'), // lỗi: lấy trung điểm cạnh dài nhất
            o('Điểm N', 'Point N', 'N là chỗ các đường cao cắt nhau. Con đếm ô để so NA với NC.', 'N is where the altitudes meet. Count squares to compare NA with NC.'), // lỗi: nhầm với trực tâm
            o('Điểm P', 'Point P', 'Từ P đến A, B, C đều là đường chéo của hình chữ nhật 3 × 1 ô, nên PA = PB = PC.', 'From P to each of A, B, C is the diagonal of a 3 × 1 rectangle, so PA = PB = PC.', true),
            o('Điểm Q', 'Point Q', 'Q là trung điểm BC nên QB = QC. Con đếm ô để so QA với QB.', 'Q is the midpoint of BC, so QB = QC. Count squares to compare QA with QB.') // lỗi: lấy trung điểm một cạnh khác
          ],
          'Tâm phải cách đều ba đỉnh. Từ P, đi tới A là 3 ô ngang 1 ô dọc, tới B cũng vậy, tới C là 1 ô ngang 3 ô dọc, nên ba khoảng cách đều bằng √10 cạnh ô.',
          'The centre must be equally far from all three vertices. From P, both A and B are 3 across and 1 down, and C is 1 across and 3 up, so all three distances are √10 squares.', FIG['m9-cic-circum-de2']),
        q('m9-cic-in-de1', 'compute', 'm9-cic-in', CIC,
          'Tam giác đều có bán kính đường tròn nội tiếp r = 5 cm. Đường cao của tam giác dài bao nhiêu?',
          'An equilateral triangle has inradius r = 5 cm. How long is its altitude?',
          [
            o('15 cm', '15 cm', 'Trong tam giác đều, r bằng một phần ba đường cao, nên h = 3 · 5 = 15 cm.', 'In an equilateral triangle, r is one third of the altitude, so h = 3 · 5 = 15 cm.', true),
            o('10 cm', '10 cm', 'Đây là bán kính đường tròn ngoại tiếp, tức là đoạn từ tâm lên đỉnh. Đường cao còn thêm đoạn từ tâm xuống cạnh.', 'This is the circumradius, from the centre up to a vertex. The altitude also includes the part down to the side.'), // lỗi: lấy R làm đường cao
            o('7,5 cm', '7.5 cm', 'Cách này coi tâm chia đường cao theo tỉ số khác. Con nhớ lại r chiếm mấy phần của đường cao.', 'This splits the altitude in the wrong ratio. Recall what part of the altitude r takes up.'), // lỗi: coi r bằng hai phần ba đường cao
            o('5√3 cm', '5√3 cm', 'Đây là nửa cạnh của tam giác. Đề hỏi đường cao, con dựa vào vị trí của tâm trên đường cao.', 'This is half the side of the triangle. The question asks for the altitude; use where the centre sits on it.') // lỗi: tính nửa cạnh
          ],
          'Tam giác đều có tâm trùng với trọng tâm, nên R = 2r = 10 cm và h = R + r = 15 cm.',
          'In an equilateral triangle the centre is also the centroid, so R = 2r = 10 cm and h = R + r = 15 cm.'),
        q('m9-cic-in-de2', 'real-world', 'm9-cic-in', CIC,
          'Giả sử một mảnh vườn hình tam giác có ba cạnh 10 m, 17 m, 21 m và diện tích 84 m². Vòi nước đặt ở điểm I cách đều ba cạnh. Nối I với ba đỉnh, vườn chia thành ba tam giác nhỏ như hình. Khoảng cách từ I đến mỗi cạnh là bao nhiêu?',
          'Suppose a triangular garden has sides 10 m, 17 m and 21 m and area 84 m². A tap is at point I, equally far from the three sides. Joining I to the vertices splits the garden into three small triangles, as shown. How far is I from each side?',
          [
            o('1,75 m', '1.75 m', 'Cách này lấy diện tích chia cho chu vi. Con nhớ lại hệ số trong công thức diện tích tam giác.', 'This divides the area by the perimeter. Recall the factor in the area formula of a triangle.'), // lỗi: quên hệ số 1/2
            o('8 m', '8 m', 'Đây là đường cao kẻ từ A xuống cạnh 21 m của cả vườn. I nằm thấp hơn A, con cộng diện tích ba tam giác nhỏ.', 'This is the altitude from A to the 21 m side of the whole garden. I is lower than A; add the three small areas.'), // lỗi: lấy đường cao của cả tam giác
            o('7 m', '7 m', 'Cách này nhân thừa 2 một lần. Con thử tính diện tích ba tam giác nhỏ với chiều cao 7 m.', 'This uses the factor 2 once too often. Find the areas of the three small triangles with height 7 m.'), // lỗi: nhân 2 hai lần
            o('3,5 m', '3.5 m', 'Ba tam giác nhỏ có chung chiều cao r nên (10 + 17 + 21) · r : 2 = 84, r = 3,5.', 'The small triangles share the height r, so (10 + 17 + 21) · r ÷ 2 = 84 and r = 3.5.', true)
          ],
          'Gọi khoảng cách là r. Ba tam giác nhỏ có đáy 10, 17, 21 và cùng chiều cao r, tổng diện tích là 48r : 2 = 24r. Vậy 24r = 84, r = 3,5 m. Đây là bán kính đường tròn nội tiếp.',
          'Let r be the distance. The small triangles have bases 10, 17, 21 and the same height r, with total area 48r ÷ 2 = 24r. So 24r = 84 and r = 3.5 m, the inradius.', FIG['m9-cic-in-de2'])
      ] },
    { id: 'toan9-tu-giac-noi-tiep-da-giac-deu', title: { vi: 'Toán 9 kì 2 · Tứ giác nội tiếp và đa giác đều', en: 'Maths 9 term 2 · Cyclic quadrilaterals and regular polygons' }, goal: GOAL,
      reviews: [CQ, RP],
      levels: [
        { key: 'm9-cq-angles', title: { vi: 'Dùng tổng hai góc đối của tứ giác nội tiếp', en: 'Using opposite angles of a cyclic quadrilateral' }, count: 2 },
        { key: 'm9-cq-shapes', title: { vi: 'Nhận ra hình nội tiếp được và tính kích thước', en: 'Recognising cyclic shapes and finding sizes' }, count: 2 },
        { key: 'm9-rp-angles', title: { vi: 'Tính góc của đa giác đều', en: 'Finding angles of regular polygons' }, count: 2 },
        { key: 'm9-rp-rotate', title: { vi: 'Tìm phép quay giữ nguyên đa giác đều', en: 'Finding rotations that keep a regular polygon' }, count: 2 }],
      questions: [
        q('m9-cq-angles-de1', 'explain', 'm9-cq-angles', CQ,
          'Tứ giác lồi ABCD có ∠A = 82°, ∠B = 67°, ∠C = 98°. Kết luận nào đúng?',
          'A convex quadrilateral ABCD has ∠A = 82°, ∠B = 67°, ∠C = 98°. Which conclusion is right?',
          [
            o('Nội tiếp được, ∠D = 67°', 'It is cyclic, ∠D = 67°', 'Nội tiếp được là đúng. Nhưng hai góc đối của tứ giác nội tiếp bù nhau, chưa chắc bằng nhau. Con tính lại góc D.', 'It is cyclic, yes. But opposite angles add to 180°; they need not be equal. Find angle D again.'), // lỗi: coi hai góc đối bằng nhau
            o('Không nội tiếp, vì ∠A + ∠B ≠ 180°', 'Not cyclic, since ∠A + ∠B ≠ 180°', 'A và B là hai đỉnh kề nhau. Con chọn lại cặp góc nằm đối diện.', 'A and B are neighbouring vertices. Choose a pair of opposite angles instead.'), // lỗi: cộng hai góc kề
            o('Nội tiếp được, ∠D = 113°', 'It is cyclic, ∠D = 113°', '82° + 98° = 180° nên tứ giác nội tiếp được, và ∠D = 180° − 67° = 113°.', '82° + 98° = 180°, so it is cyclic, and ∠D = 180° − 67° = 113°.', true),
            o('Chưa biết, vì đề chưa cho ∠D', 'Unknown, since ∠D is not given', 'Chỉ cần một cặp góc đối là đủ xét. Con xem ba góc đã cho có cặp nào đối nhau không.', 'One pair of opposite angles is enough. Do the three given angles include such a pair?') // lỗi: đòi đủ cả bốn góc
          ],
          'Hai góc đối A và C có tổng 180° nên tứ giác nội tiếp được. Khi đó B và D cũng bù nhau, ∠D = 113°. Thử lại 82 + 67 + 98 + 113 = 360.',
          'The opposite angles A and C add to 180°, so the quadrilateral is cyclic. Then B and D also add to 180°, so ∠D = 113°. Check: 82 + 67 + 98 + 113 = 360.'),
        q('m9-cq-angles-de2', 'compute', 'm9-cq-angles', CQ,
          'Tứ giác ABCD nội tiếp đường tròn đường kính AB, ∠BAC = 32° như hình. Góc ADC bằng bao nhiêu độ?',
          'Quadrilateral ABCD is inscribed in a circle with diameter AB, and ∠BAC = 32° as shown. How many degrees is angle ADC?',
          [
            o('122°', '122°', '∠ACB = 90° nên ∠ABC = 58°. Góc ADC đối góc ABC nên bằng 180° − 58° = 122°.', '∠ACB = 90°, so ∠ABC = 58°. Angle ADC is opposite angle ABC, so it is 180° − 58° = 122°.', true),
            o('58°', '58°', 'Đây là số đo góc ABC. Góc ADC nằm đối diện góc này, con nhớ lại tổng hai góc đối.', 'This is angle ABC. Angle ADC is opposite it; recall the sum of opposite angles.'), // lỗi: hai góc đối bằng nhau
            o('148°', '148°', 'Cách này lấy 180° trừ góc BAC. Góc BAC chỉ là một phần của góc A, con tìm góc đối diện với D.', 'This subtracts angle BAC from 180°. Angle BAC is only part of angle A; find the angle opposite D.'), // lỗi: bù với góc BAC
            o('90°', '90°', 'Góc vuông là góc chắn nửa đường tròn, có hai cạnh đi qua A và B. Con xem hai cạnh của góc ADC đi qua điểm nào.', 'The right angle stands on the diameter, with sides through A and B. Which points do the sides of angle ADC go through?') // lỗi: tưởng ∠ADC chắn đường kính
          ],
          'AB là đường kính nên tam giác ABC vuông tại C, ∠ABC = 90° − 32° = 58°. Tứ giác nội tiếp có hai góc đối bù nhau, nên ∠ADC = 122°.',
          'AB is a diameter, so triangle ABC has a right angle at C and ∠ABC = 90° − 32° = 58°. Opposite angles of a cyclic quadrilateral add to 180°, so ∠ADC = 122°.', FIG['m9-cq-angles-de2']),
        q('m9-cq-shapes-de1', 'explain', 'm9-cq-shapes', CQ,
          'Một **hình bình hành** nội tiếp được đường tròn. Kết luận nào chắc chắn đúng?',
          'A **parallelogram** can be inscribed in a circle. Which conclusion must be true?',
          [
            o('Đó là hình vuông', 'It is a square', 'Hình vuông thì được, nhưng con thử hình 3 cm × 4 cm có bốn góc vuông xem có nội tiếp được không.', 'A square works, but try a 3 cm × 4 cm shape with four right angles: is it cyclic too?'), // lỗi: đòi thêm cạnh bằng nhau
            o('Đó là hình thoi', 'It is a rhombus', 'Bốn cạnh bằng nhau không giúp bốn đỉnh nằm trên một đường tròn. Con xét hai góc đối.', 'Four equal sides do not put the vertices on one circle. Look at the opposite angles.'), // lỗi: chỉ nhìn cạnh
            o('Đề sai, không có hình nào như vậy', 'No such shape exists', 'Con thử vẽ một đường tròn với hai đường kính bất kì rồi nối bốn đầu mút lại.', 'Draw a circle with any two diameters and join their four endpoints.'), // lỗi: tưởng hình bình hành không bao giờ nội tiếp
            o('Đó là hình chữ nhật', 'It is a rectangle', 'Hai góc đối vừa bằng nhau vừa có tổng 180° nên mỗi góc là 90°.', 'The opposite angles are equal and add to 180°, so each is 90°.', true)
          ],
          'Hình bình hành có ∠A = ∠C. Nội tiếp được thì ∠A + ∠C = 180°, nên ∠A = 90°. Hình bình hành có một góc vuông là hình chữ nhật.',
          'In a parallelogram ∠A = ∠C. If it is cyclic, ∠A + ∠C = 180°, so ∠A = 90°. A parallelogram with a right angle is a rectangle.'),
        q('m9-cq-shapes-de2', 'real-world', 'm9-cq-shapes', CQ,
          'Giả sử bác thợ xẻ một khúc gỗ tròn đường kính 34 cm thành thanh gỗ có mặt cắt là hình chữ nhật, bốn đỉnh nằm trên đường tròn như hình. Một cạnh dài 16 cm. Cạnh kia dài bao nhiêu?',
          'Suppose a carpenter cuts a round log 34 cm in diameter into a beam whose cross-section is a rectangle with all four vertices on the circle, as shown. One side is 16 cm. How long is the other side?',
          [
            o('18 cm', '18 cm', 'Cách này lấy 34 − 16. Đường kính là đường chéo, không phải tổng hai cạnh. Con dùng định lí Pythagore.', 'This is 34 − 16. The diameter is the diagonal, not the sum of the sides. Use the Pythagorean theorem.'), // lỗi: trừ độ dài
            o('30 cm', '30 cm', 'Đường chéo dài bằng đường kính 34 cm nên cạnh kia là √(34² − 16²) = 30 cm.', 'The diagonal equals the diameter, 34 cm, so the other side is √(34² − 16²) = 30 cm.', true),
            o('√33 cm', '√33 cm', 'Cách này lấy bán kính 17 cm làm đường chéo. Con xem đường chéo đi từ đâu đến đâu trên đường tròn.', 'This uses the 17 cm radius as the diagonal. See where the diagonal starts and ends on the circle.'), // lỗi: lấy R làm đường chéo
            o('√1412 cm', '√1412 cm', 'Cách này coi 34 cm là cạnh góc vuông. Cạnh hình chữ nhật không thể dài hơn đường kính, con xem lại cạnh huyền.', 'This treats 34 cm as a leg. A side cannot be longer than the diameter; check which side is the hypotenuse.') // lỗi: cộng bình phương
          ],
          'Hình chữ nhật nội tiếp có đường chéo bằng đường kính. Cạnh kia là √(34² − 16²) = √900 = 30 cm.',
          'The diagonal of an inscribed rectangle equals the diameter. The other side is √(34² − 16²) = √900 = 30 cm.', FIG['m9-cq-shapes-de2']),
        q('m9-rp-angles-de1', 'find-error', 'm9-rp-angles', RP,
          'Vy tính góc của đa giác đều 9 cạnh: “Các đường chéo kẻ từ một đỉnh chia đa giác thành 8 tam giác, nên mỗi góc là 8 · 180° : 9 = 160°.” Nhận xét nào đúng?',
          'Vy finds the angle of a regular 9-sided polygon: “The diagonals from one vertex cut it into 8 triangles, so each angle is 8 · 180° ÷ 9 = 160°.” Which comment is right?',
          [
            o('Vy đếm sai, chỉ có 7 tam giác', 'Vy miscounted, there are only 7 triangles', 'Đa giác n cạnh chia thành n − 2 tam giác, nên mỗi góc là 7 · 180° : 9 = 140°.', 'An n-sided polygon splits into n − 2 triangles, so each angle is 7 · 180° ÷ 9 = 140°.', true),
            o('Vy đếm sai, phải có đủ 9 tam giác', 'Vy miscounted, there must be 9 triangles', 'Có 9 tam giác là khi nối từ tâm O. Vy nối từ một đỉnh, con vẽ thử với hình vuông, ngũ giác rồi đếm.', 'You get 9 triangles by joining from the centre O. Vy joins from a vertex; try a square and a pentagon and count.'), // lỗi: nhầm với cách nối từ tâm
            o('Vy chia sai, phải chia cho 8 góc', 'Vy should divide by 8 angles', 'Đa giác 9 cạnh có 9 góc bằng nhau nên chia cho 9 là đúng. Con xem lại số tam giác.', 'A 9-sided polygon has 9 equal angles, so dividing by 9 is right. Check the number of triangles.'), // lỗi: nghi bước đúng
            o('Vy làm đúng cả hai bước', 'Vy did both steps right', 'Con dùng cách của Vy cho hình vuông. Hình vuông sẽ có 3 tam giác và góc 135°, có hợp lí không?', 'Use Vy’s method on a square. It would give 3 triangles and angles of 135°. Does that make sense?') // lỗi: tin công thức n − 1
          ],
          'Hai cạnh kề với đỉnh đang xét không tạo thêm tam giác nào, nên số tam giác là 9 − 2 = 7. Mỗi góc là 7 · 180° : 9 = 140°, khớp với 180° − 360° : 9.',
          'The two sides next to the chosen vertex add no extra triangle, so there are 9 − 2 = 7. Each angle is 7 · 180° ÷ 9 = 140°, which agrees with 180° − 360° ÷ 9.'),
        q('m9-rp-angles-de2', 'real-world', 'm9-rp-angles', RP,
          'Bác thợ đặt một viên gạch ngũ giác đều và hai viên gạch vuông chụm vào điểm P như hình. Góc của khe hở còn lại bằng bao nhiêu độ?',
          'A tiler puts one regular pentagon tile and two square tiles around point P, as shown. How many degrees is the angle of the gap that is left?',
          [
            o('162°', '162°', 'Cách này mới trừ một viên gạch vuông. Con đếm lại số viên gạch quanh P.', 'This subtracts only one square tile. Count the tiles around P again.'), // lỗi: sót một viên vuông
            o('108°', '108°', 'Đây là góc của viên ngũ giác. Con còn phải lấy cả vòng quanh P trừ đi góc của ba viên gạch.', 'This is the pentagon’s angle. You still have to subtract all three tile angles from the full turn at P.'), // lỗi: dừng ở góc ngũ giác
            o('60°', '60°', 'Cách này lấy góc của lục giác đều. Con đếm lại số cạnh của viên gạch phía trên rồi tính góc của nó.', 'This uses the angle of a regular hexagon. Count the sides of the top tile again and find its angle.'), // lỗi: nhầm ngũ giác với lục giác
            o('72°', '72°', 'Góc của ngũ giác đều là 108°, nên khe hở là 360° − 108° − 2 · 90° = 72°.', 'A regular pentagon has 108° angles, so the gap is 360° − 108° − 2 · 90° = 72°.', true)
          ],
          'Mỗi góc của ngũ giác đều là 180° − 360° : 5 = 108°. Quanh P có 360°, bớt 108° và hai góc 90° còn 72°.',
          'Each angle of a regular pentagon is 180° − 360° ÷ 5 = 108°. There are 360° around P; taking away 108° and two 90° angles leaves 72°.', FIG['m9-rp-angles-de2']),
        q('m9-rp-rotate-de1', 'explain', 'm9-rp-rotate', RP,
          'Phép quay thuận chiều nào quanh tâm giữ nguyên **bát giác đều** (đa giác đều 8 cạnh)?',
          'Which clockwise rotation about the centre keeps a **regular octagon** (8 sides) unchanged?',
          [
            o('Quay 80°', 'Turn 80°', '80 chia hết cho 8, nhưng 8 là số cạnh, không phải góc. Con tìm góc giữa hai đỉnh kề nhau, nhìn từ tâm.', '80 divides by 8, but 8 is the number of sides, not an angle. Find the angle between neighbouring vertices at the centre.'), // lỗi: chia góc quay cho số cạnh
            o('Quay 225°', 'Turn 225°', 'Góc ở tâm là 360° : 8 = 45°, và 225° = 5 · 45°.', 'The central angle is 360° ÷ 8 = 45°, and 225° = 5 · 45°.', true),
            o('Quay 120°', 'Turn 120°', '120 là ước của 360, nhưng thế chưa đủ. Con xem 120° là mấy bước của bát giác đều.', '120 is a divisor of 360, but that is not enough. How many steps of a regular octagon is 120°?'), // lỗi: chỉ cần là ước của 360
            o('Quay 157,5°', 'Turn 157.5°', 'Góc này là ba bước rưỡi, các đỉnh sẽ dừng ở giữa hai đỉnh cũ. Con tìm góc ứng với số bước nguyên.', 'This is three and a half steps, so vertices stop midway between old ones. Find an angle with a whole number of steps.') // lỗi: tính cả nửa bước
          ],
          'Bát giác đều khít chỗ cũ khi góc quay là bội của 45°. Trong bốn góc chỉ có 225° = 5 · 45° là bội của 45°.',
          'A regular octagon fits its old place when the angle is a multiple of 45°. Of the four angles only 225° = 5 · 45° is a multiple of 45°.'),
        q('m9-rp-rotate-de2', 'compute', 'm9-rp-rotate', RP,
          'Lục giác đều ABCDEF tâm O có các đỉnh xếp theo chiều kim đồng hồ như hình. Phép quay **ngược chiều** 240° tâm O biến đỉnh B thành đỉnh nào?',
          'Regular hexagon ABCDEF has centre O, with vertices going clockwise as shown. A **counterclockwise** rotation of 240° about O takes vertex B to which vertex?',
          [
            o('Đỉnh F', 'Vertex F', 'Đây là kết quả khi quay thuận chiều. Con đọc lại phần in đậm.', 'This is the result of turning clockwise. Read the bold word again.'), // lỗi: quay thuận chiều
            o('Đỉnh E', 'Vertex E', 'Cách này mới đi 3 bước. Con chia 240° cho góc của một bước, và đừng đếm đỉnh xuất phát.', 'This goes only 3 steps. Divide 240° by the angle of one step, and do not count the starting vertex.'), // lỗi: đếm cả đỉnh xuất phát
            o('Đỉnh D', 'Vertex D', '240° là 4 bước 60°. Đi ngược chiều từ B lần lượt qua A, F, E rồi tới D.', '240° is 4 steps of 60°. Going counterclockwise from B you pass A, F, E and reach D.', true),
            o('Đỉnh C', 'Vertex C', 'Cách này đi thừa một bước. Con đếm lại số bước, mỗi bước là 360° : 6.', 'This goes one step too far. Count the steps again; each step is 360° ÷ 6.') // lỗi: đi 5 bước
          ],
          'Mỗi bước là 60° nên 240° là 4 bước. Ngược chiều kim đồng hồ, B → A → F → E → D. Phép quay thuận chiều 120° cũng đưa B tới D.',
          'One step is 60°, so 240° is 4 steps. Counterclockwise: B → A → F → E → D. A clockwise turn of 120° also takes B to D.', FIG['m9-rp-rotate-de2'])
      ] },
    { id: 'toan9-hinh-tru-non-cau', title: { vi: 'Toán 9 kì 2 · Hình trụ, hình nón và hình cầu', en: 'Maths 9 term 2 · Cylinders, cones and spheres' }, goal: GOAL,
      reviews: [CC, SP],
      levels: [
        { key: 'm9-cc-cylinder', title: { vi: 'Tính diện tích xung quanh và thể tích hình trụ', en: 'Lateral area and volume of a cylinder' }, count: 2 },
        { key: 'm9-cc-cone', title: { vi: 'Tìm bán kính, chiều cao và thể tích hình nón', en: 'Radius, height and volume of a cone' }, count: 2 },
        { key: 'm9-sp-formulas', title: { vi: 'Dùng công thức mặt cầu và hình cầu', en: 'Using the sphere formulas' }, count: 2 },
        { key: 'm9-sp-apply', title: { vi: 'Dùng hình cầu vào bài toán thật', en: 'Using spheres in real problems' }, count: 2 }],
      questions: [
        q('m9-cc-cylinder-de1', 'compute', 'm9-cc-cylinder', CC,
          'Hình trụ có diện tích xung quanh 84π cm² và bán kính đáy 6 cm. Chiều cao của hình trụ bằng bao nhiêu?',
          'A cylinder has lateral area 84π cm² and base radius 6 cm. What is its height?',
          [
            o('14 cm', '14 cm', 'Cách này lấy chu vi đáy là 6π. Con nhớ lại công thức chu vi hình tròn theo bán kính.', 'This takes the base circumference as 6π. Recall the circumference formula with the radius.'), // lỗi: quên số 2
            o('7 cm', '7 cm', 'Chu vi đáy là 2π · 6 = 12π cm nên h = 84π : 12π = 7 cm.', 'The base circumference is 2π · 6 = 12π cm, so h = 84π ÷ 12π = 7 cm.', true),
            o('3,5 cm', '3.5 cm', 'Cách này lấy 12 cm làm bán kính. Con xem lại 6 cm là bán kính hay đường kính.', 'This uses 12 cm as the radius. Check whether 6 cm is the radius or the diameter.'), // lỗi: nhân đôi thừa
            o('7/3 cm', '7/3 cm', 'Cách này chia cho diện tích đáy 36π. Phép chia đó dùng khi biết thể tích, còn đề cho diện tích xung quanh.', 'This divides by the base area 36π. That works for the volume, but the lateral area is given.') // lỗi: dùng công thức thể tích
          ],
          'Từ Sxq = 2πrh có 84π = 2π · 6 · h = 12πh, nên h = 7 cm.',
          'The lateral area is 2πrh, so 84π = 2π · 6 · h = 12πh and h = 7 cm.'),
        q('m9-cc-cylinder-de2', 'real-world', 'm9-cc-cylinder', CC,
          'Giả sử một ống cống bê tông hình trụ dài 20 dm, đường kính ngoài 10 dm, đường kính trong 8 dm như hình. Phần bê tông có thể tích bao nhiêu?',
          'Suppose a cylindrical concrete pipe is 20 dm long, with outer diameter 10 dm and inner diameter 8 dm, as shown. What is the volume of concrete?',
          [
            o('500π dm³', '500π dm³', 'Đây là thể tích của cả khối trụ đặc. Phần rỗng ở giữa không có bê tông, con bớt đi.', 'This is the volume of a solid cylinder. The hollow middle has no concrete, so take it away.'), // lỗi: quên lòng ống
            o('720π dm³', '720π dm³', 'Cách này thay đường kính vào chỗ của bán kính. Con chia đôi hai đường kính trước.', 'This puts the diameters in place of the radii. Halve both diameters first.'), // lỗi: dùng đường kính
            o('180π dm³', '180π dm³', 'Thể tích bê tông là π · 5² · 20 − π · 4² · 20 = 180π dm³.', 'The volume of concrete is π · 5² · 20 − π · 4² · 20 = 180π dm³.', true),
            o('20π dm³', '20π dm³', 'Cách này lấy (5 − 4)², tức là trừ bán kính rồi mới bình phương. Con tính riêng hai thể tích rồi trừ.', 'This uses (5 − 4)², subtracting the radii before squaring. Find the two volumes separately, then subtract.') // lỗi: bình phương của hiệu
          ],
          'Bán kính ngoài 5 dm, bán kính trong 4 dm. Lấy khối trụ lớn trừ phần rỗng, được π · (25 − 16) · 20 = 180π dm³.',
          'The outer radius is 5 dm and the inner radius is 4 dm. The large cylinder minus the hollow is π · (25 − 16) · 20 = 180π dm³.', FIG['m9-cc-cylinder-de2']),
        q('m9-cc-cone-de1', 'compute', 'm9-cc-cone', CC,
          'Quay tam giác vuông ABC một vòng quanh cạnh AB như hình thì được một hình nón. Thể tích của hình nón bằng bao nhiêu?',
          'Turn right triangle ABC once around side AB, as shown, to make a cone. What is the volume of the cone?',
          [
            o('48π cm³', '48π cm³', 'Bán kính đáy là AC = 6 cm, chiều cao là AB = 4 cm, nên V = (1/3)π · 36 · 4 = 48π cm³.', 'The base radius is AC = 6 cm and the height is AB = 4 cm, so V = (1/3)π · 36 · 4 = 48π cm³.', true),
            o('32π cm³', '32π cm³', 'Cách này lấy 4 cm làm bán kính. AB nằm trên trục quay, con xem cạnh nào quét ra mặt đáy.', 'This uses 4 cm as the radius. AB is on the axis; which side sweeps out the base?'), // lỗi: đổi vai r và h
            o('144π cm³', '144π cm³', 'Đây là thể tích hình trụ cùng đáy, cùng chiều cao. Con xem hình nón chứa được mấy phần của hình trụ ấy.', 'This is the volume of the cylinder with the same base and height. What part of it does the cone fill?'), // lỗi: quên 1/3
            o('8π cm³', '8π cm³', 'Cách này quên bình phương bán kính. Con tính lại diện tích đáy.', 'This forgets to square the radius. Work out the base area again.') // lỗi: quên bình phương
          ],
          'Quay quanh AB thì AB là chiều cao, AC là bán kính đáy, BC là đường sinh. V = (1/3)π · 6² · 4 = 48π cm³.',
          'Turning around AB makes AB the height, AC the base radius and BC the slant height. V = (1/3)π · 6² · 4 = 48π cm³.', FIG['m9-cc-cone-de1']),
        q('m9-cc-cone-de2', 'real-world', 'm9-cc-cone', CC,
          'Con cuộn tấm bìa hình quạt trong hình thành một chiếc mũ hình nón, hai mép thẳng dán vừa khít nhau. Bán kính đáy của mũ bằng bao nhiêu?',
          'You roll the cardboard sector shown into a cone-shaped hat, with the two straight edges meeting exactly. What is the base radius of the hat?',
          [
            o('24 cm', '24 cm', 'Đây là bán kính của hình quạt, cuộn lại thì thành đường sinh. Con tìm phần nào của tấm bìa cuộn thành vòng đáy.', 'This is the radius of the sector, which becomes the slant height. Which part of the card becomes the base circle?'), // lỗi: nhầm đường sinh với bán kính đáy
            o('20 cm', '20 cm', 'Cách này lấy độ dài cung chia cho π nên ra đường kính đáy. Con đọc lại xem đề hỏi gì.', 'This divides the arc length by π, which gives the base diameter. Check what is asked.'), // lỗi: tính ra đường kính
            o('14 cm', '14 cm', 'Số này ứng với phần 210° đã bị cắt bỏ. Con tính với góc của tấm bìa đang có.', 'This fits the 210° part that was cut away. Use the angle of the card you have.'), // lỗi: dùng phần góc còn lại
            o('10 cm', '10 cm', 'Cung quạt dài 2π · 24 · 150/360 = 20π cm, bằng chu vi đáy 2πr, nên r = 10 cm.', 'The arc is 2π · 24 · 150/360 = 20π cm long, equal to the base circumference 2πr, so r = 10 cm.', true)
          ],
          'Cung của hình quạt cuộn thành đường tròn đáy. Độ dài cung là 150/360 của 48π cm, tức 20π cm. Từ 2πr = 20π có r = 10 cm.',
          'The arc of the sector becomes the base circle. Its length is 150/360 of 48π cm, that is 20π cm. From 2πr = 20π we get r = 10 cm.', FIG['m9-cc-cone-de2']),
        q('m9-sp-formulas-de1', 'compute', 'm9-sp-formulas', SP,
          'Một mặt cầu có đường tròn lớn dài 14π cm. Diện tích của mặt cầu bằng bao nhiêu?',
          'A great circle of a sphere has circumference 14π cm. What is the surface area of the sphere?',
          [
            o('49π cm²', '49π cm²', 'Đây là diện tích hình tròn lớn. Con nhớ lại vỏ quả cam xếp kín được mấy hình tròn như thế.', 'This is the area of the great circle. Recall how many such circles an orange peel fills.'), // lỗi: πR²
            o('784π cm²', '784π cm²', 'Cách này lấy 14 cm làm bán kính. Con tìm bán kính từ chu vi 2πR trước.', 'This uses 14 cm as the radius. First find the radius from the circumference 2πR.'), // lỗi: R = 14
            o('28π cm²', '28π cm²', 'Cách này lấy 4π nhân với bán kính, quên bình phương. Con xem đơn vị cm² gợi ý số mũ nào.', 'This multiplies 4π by the radius without squaring. What exponent does the unit cm² suggest?'), // lỗi: 4πR
            o('196π cm²', '196π cm²', '2πR = 14π nên R = 7 cm, S = 4π · 7² = 196π cm².', '2πR = 14π, so R = 7 cm and S = 4π · 7² = 196π cm².', true)
          ],
          'Đường tròn lớn có bán kính bằng bán kính mặt cầu. Từ 2πR = 14π có R = 7 cm. Diện tích mặt cầu là 4π · 49 = 196π cm².',
          'A great circle has the same radius as the sphere. From 2πR = 14π, R = 7 cm. The surface area is 4π · 49 = 196π cm².'),
        q('m9-sp-formulas-de2', 'what-if', 'm9-sp-formulas', SP,
          'Diện tích của một mặt cầu tăng gấp 16 lần. Khi đó thể tích hình cầu tăng gấp mấy lần?',
          'The surface area of a sphere becomes 16 times as large. How many times as large does the volume become?',
          [
            o('64 lần', '64 times', 'Diện tích gấp 16 = 4² nên bán kính gấp 4, thể tích gấp 4³ = 64.', 'The area is 16 = 4² times, so the radius is 4 times and the volume 4³ = 64 times.', true),
            o('16 lần', '16 times', 'Diện tích đi theo R², thể tích đi theo R³ nên không tăng như nhau. Con tìm xem bán kính gấp mấy lần trước.', 'Area follows R² and volume follows R³, so they do not grow alike. First find how the radius changes.'), // lỗi: thể tích tăng như diện tích
            o('4 lần', '4 times', 'Đây mới là số lần bán kính tăng. Con tính tiếp thể tích.', 'This is how many times the radius grows. Now go on to the volume.'), // lỗi: dừng ở bán kính
            o('4096 lần', '4096 times', 'Cách này lấy 16³, coi 16 là số lần bán kính tăng. Con xem 16 là của bán kính hay của diện tích.', 'This is 16³, as if the radius were 16 times as large. Does 16 belong to the radius or the area?') // lỗi: 16³
          ],
          'Bán kính gấp k lần thì diện tích gấp k², thể tích gấp k³. Từ k² = 16 có k = 4, nên thể tích gấp 4³ = 64 lần.',
          'When the radius is multiplied by k, the area is multiplied by k² and the volume by k³. From k² = 16, k = 4, so the volume is 4³ = 64 times as large.'),
        q('m9-sp-apply-de1', 'real-world', 'm9-sp-apply', SP,
          'Giả sử một bể cá có lòng bể là hình cầu bán kính 15 cm. Mặt nước ở phía trên tâm O và cách tâm 9 cm như hình. Mặt nước là hình tròn có bán kính bao nhiêu?',
          'Suppose the inside of a fish bowl is a sphere of radius 15 cm. The water surface is above the centre O and 9 cm from it, as shown. What is the radius of the circular water surface?',
          [
            o('6 cm', '6 cm', 'Hiệu 15 − 9 là khoảng cách từ mặt nước lên điểm cao nhất của hình cầu. Con tìm tam giác vuông trong hình.', 'The difference 15 − 9 is the distance from the water up to the top of the sphere. Find the right triangle in the picture.'), // lỗi: trừ độ dài
            o('15 cm', '15 cm', 'Mặt cắt chỉ có bán kính 15 cm khi đi qua tâm O. Mặt nước ở đây có đi qua O không?', 'A section has radius 15 cm only when it passes through O. Does the water surface pass through O?'), // lỗi: mọi mặt cắt đều bằng đường tròn lớn
            o('12 cm', '12 cm', 'Bán kính 15 cm là cạnh huyền nên r = √(15² − 9²) = 12 cm.', 'The 15 cm radius is the hypotenuse, so r = √(15² − 9²) = 12 cm.', true),
            o('24 cm', '24 cm', 'Đây là đường kính của mặt nước. Con đọc lại xem đề hỏi bán kính hay đường kính.', 'This is the diameter of the water surface. Does the question ask for the radius or the diameter?') // lỗi: trả lời đường kính
          ],
          'Nối O với tâm của mặt nước và với một điểm ở mép nước, ta được tam giác vuông có cạnh huyền 15 cm, một cạnh 9 cm. Cạnh còn lại là √(225 − 81) = 12 cm.',
          'Join O to the centre of the water surface and to a point on its edge. This right triangle has hypotenuse 15 cm and one leg 9 cm. The other leg is √(225 − 81) = 12 cm.', FIG['m9-sp-apply-de1']),
        q('m9-sp-apply-de2', 'real-world', 'm9-sp-apply', SP,
          'Giả sử một bình hình trụ có bán kính đáy trong 12 cm đang chứa nước. Thả vào bình một quả cầu đá bán kính 6 cm, quả cầu chìm hẳn và nước không tràn. Mực nước dâng thêm bao nhiêu?',
          'Suppose a cylindrical vase with inner base radius 12 cm holds some water. A stone ball of radius 6 cm is put in; it is fully under water and nothing spills. How much does the water level rise?',
          [
            o('1,5 cm', '1.5 cm', 'Cách này lấy thể tích quả cầu là πR³. Con xem lại hệ số đứng trước πR³.', 'This takes the ball’s volume as πR³. Check the factor in front of πR³.'), // lỗi: quên 4/3
            o('2 cm', '2 cm', 'Quả cầu chiếm (4/3)π · 6³ = 288π cm³, chia cho đáy bình 144π cm² được 2 cm.', 'The ball takes up (4/3)π · 6³ = 288π cm³; dividing by the base, 144π cm², gives 2 cm.', true),
            o('6 cm', '6 cm', 'Cách này dùng 4πR³, quên chia cho 3. Con viết lại công thức thể tích hình cầu.', 'This uses 4πR³ and forgets to divide by 3. Write the volume formula of a sphere again.'), // lỗi: quên chia 3
            o('12 cm', '12 cm', 'Đây là đường kính quả cầu. Nước dâng trải ra khắp đáy bình, con tính thể tích quả cầu rồi chia cho diện tích đáy.', 'This is the ball’s diameter. The extra water spreads over the whole base; find the ball’s volume and divide by the base area.') // lỗi: nước dâng bằng đường kính
          ],
          'Phần nước dâng lên có thể tích bằng quả cầu, là 288π cm³. Phần này là hình trụ có đáy π · 12² = 144π cm², nên cao 288π : 144π = 2 cm.',
          'The rise in volume equals the ball’s volume, 288π cm³. It forms a cylinder with base π · 12² = 144π cm², so its height is 288π ÷ 144π = 2 cm.')
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan9: KL.toan9HocKi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
