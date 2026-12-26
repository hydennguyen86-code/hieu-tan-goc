/* Ôn cuối năm · Toán 6 (Kết nối tri thức, tập hai): cả học kỳ 2. Chương VI · Phân số, Chương VII · Số thập phân, Chương VIII · Những hình hình học cơ bản,
 * Chương IX · Dữ liệu và xác suất thực nghiệm (Bài 23–43). 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước), 60 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK Toán 6 tập hai và 8 bài m6-fractions … m6-chance; câu chữ, số liệu và hình đều tự soạn.
 * 8 câu Chương VI–VII (mỗi bài 2 câu), 8 câu Chương VIII, 8 câu Chương IX (mỗi bài 4 câu).
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 16 hình (khung rộng 400, chữ cỡ 20 trở lên), góc, đoạn thẳng, cột biểu đồ đều tính toạ độ bằng công thức: q04, q09–q17, q19, q20, q22, q23, tl2, tl3.
 * tests/exams-toan6-hk2.test.js tính lại mọi đáp số, mọi phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', FILL = '#dbeafe', GRID = '#e2e8f0', AMBER = '#fcd34d';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài". */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '" stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, cls, fill, stroke) {
    return '<polygon class="' + cls + '" points="' + [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="6" fill="' + (color || INK) + '"/>'; }
  /** Vạch đo có hai đầu, nằm ngang hoặc thẳng đứng. */
  function span(A, B) {
    var up = A[0] === B[0], d = up ? [7, 0] : [0, 7], s = line(A, B, { color: SOFT, w: 2 });
    [A, B].forEach(function (P) { s += line([P[0] - d[0], P[1] - d[1]], [P[0] + d[0], P[1] + d[1]], { color: SOFT, w: 2 }); });
    return s;
  }
  /** Bảng có dòng tiêu đề ở trên. rows: ô là chuỗi hoặc [vi, en]; ws: độ rộng các cột. */
  function table(x0, y0, ws, hgt, rows) {
    var i, x = x0, w = ws.reduce(function (a, b) { return a + b; }, 0), s = rect(x0, y0, w, hgt, 'head', FILL, SOFT);
    for (i = 0; i <= rows.length; i++) s += line([x0, y0 + i * hgt], [x0 + w, y0 + i * hgt], { color: SOFT, w: 2 });
    s += line([x0, y0], [x0, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    ws.forEach(function (cw, c) {
      rows.forEach(function (r, k) { var v = r[c], two = typeof v !== 'string'; s += label([x + cw / 2, y0 + (k + 0.5) * hgt], two ? v[0] : v, { weight: k ? 500 : 700 }, two ? v[1] : ''); });
      x += cw;
      s += line([x, y0], [x, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    });
    return s;
  }

  function pts(a) { return a.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  /** Điểm cách O một đoạn r theo hướng deg (độ, ngược chiều kim đồng hồ, 0° chỉ sang phải). */
  function at(O, deg, r) { var t = deg * Math.PI / 180; return [O[0] + r * Math.cos(t), O[1] - r * Math.sin(t)]; }
  function arc(O, r, a, b, color, cls) {
    var p = [], i;
    for (i = 0; i <= 24; i++) p.push(at(O, a + (b - a) * i / 24, r));
    return '<polyline class="' + (cls || 'arc') + '" points="' + pts(p) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="3"/>';
  }
  function name(P, s, color) { return label(P, s, { color: color || INK }); }

  /* ---------- q04: bể nước chia 8 phần, còn 5 phần ---------- */
  var figTank = (function () {
    var s = rect(130, 20 + 60, 140, 100, 'water', '#bae6fd', BLUE) + rect(130, 20, 140, 160, 'tank', 'none'), i;
    for (i = 1; i < 8; i++) s += line([130, 20 + 20 * i], [144, 20 + 20 * i], { w: 2, cls: 'mark' });
    return fig(200, s + label([205, 132], '240 lít', { color: BLUE }, '240 litres'), 'Bể nước hình chữ nhật có các vạch chia đều, phần nước còn lại ghi 240 lít.', 'A rectangular tank with evenly spaced marks; the water left is labelled 240 litres.');
  })();
  /* ---------- q09: hai đường thẳng d, e cắt nhau tại N; M trên d, P trên e ---------- */
  var figLines = (function () {
    var N = [205, 112], a = -9, b = 48, s = line(at(N, a + 180, 170), at(N, a, 170), { color: BLUE, cls: 'd' }) + line(at(N, b + 180, 110), at(N, b, 118), { color: GREEN, cls: 'e' });
    var M = at(N, a + 180, 100), P = at(N, b, 78);
    s += dot(M) + dot(N) + dot(P) + name([M[0], M[1] - 24], 'M') + name([N[0] - 6, N[1] - 26], 'N') + name([P[0] + 24, P[1] + 8], 'P');
    s += name([368, 160], 'd', BLUE) + name([106, 178], 'e', GREEN);
    return fig(212, s, 'Hai đường thẳng d và e cắt nhau. Điểm M nằm trên d, điểm P nằm trên e, điểm N ở chỗ hai đường cắt nhau.', 'Two lines d and e cross. Point M is on d, point P is on e, and point N is where the lines cross.');
  })();
  /* ---------- q10: bốn điểm M, N, P, Q trên một đường thẳng ---------- */
  var figFour = (function () {
    var s = line([16, 62], [384, 62]);
    ['M', 'N', 'P', 'Q'].forEach(function (c, i) { s += dot([80 + 80 * i, 62]) + name([80 + 80 * i, 34], c); });
    return fig(96, s, 'Đường thẳng có bốn điểm theo thứ tự M, N, P, Q.', 'A line with four points in the order M, N, P, Q.');
  })();
  /* ---------- q11: AB = 15 cm, AC = 6 cm, M là trung điểm CB; 1 cm = 22 đơn vị ---------- */
  var figSeg = (function () {
    var k = 22, X = 35, Y = 100, s = line([X, Y], [X + 15 * k, Y], { cls: 'ab' });
    [['A', 0], ['C', 6], ['M', 10.5], ['B', 15]].forEach(function (p) { s += dot([X + p[1] * k, Y]) + name([X + p[1] * k, Y - 24], p[0]); });
    [8.25, 12.75].forEach(function (c) { s += line([X + c * k, Y - 9], [X + c * k, Y + 9], { color: RED, cls: 'same' }); });
    s += label([X + 7.5 * k, 20], '15 cm') + span([X, 44], [X + 15 * k, 44]) + span([X, 126], [X + 6 * k, 126]) + label([X + 3 * k, 148], '6 cm');
    return fig(172, s, 'Đoạn thẳng AB dài 15 cm. Điểm C nằm giữa A và B, AC dài 6 cm. M nằm giữa C và B, hai đoạn CM và MB có cùng dấu gạch.', 'Segment AB is 15 cm long. Point C is between A and B with AC 6 cm. M is between C and B, and CM and MB carry the same mark.');
  })();
  /* ---------- q12: 9 cọc cách đều, mỗi khoảng 2,5 m ---------- */
  var figStakes = (function () {
    var s = line([16, 130], [384, 130], { color: SOFT, cls: 'ground' }), i;
    for (i = 0; i < 9; i++) s += rect(37 + 40 * i, 74, 6, 56, 'stake', AMBER, '#b45309');
    return fig(150, s + span([40, 54], [80, 54]) + label([60, 28], '2,5 m', {}, '2.5 m'), 'Một hàng cọc thẳng, cách đều nhau; khoảng cách giữa hai cọc đầu ghi 2,5 m.', 'A straight row of evenly spaced stakes; the gap between the first two is marked 2.5 m.');
  })();
  /* ---------- q13: bốn tia Om, On, Op, Oq ở 0°, 30°, 75°, 125° ---------- */
  var figRays = (function () {
    var O = [165, 190], s = '';
    [[0, 'm'], [30, 'n'], [75, 'p'], [125, 'q']].forEach(function (r) { s += line(O, at(O, r[0], 155), { cls: 'ray' }) + name(at(O, r[0], 170), r[1]); });
    s += arc(O, 44, 0, 30, RED) + arc(O, 50, 30, 75, BLUE) + arc(O, 44, 75, 125, GREEN) + label(at(O, 14.5, 100), '30°', { color: RED }) + label(at(O, 52.5, 78), '45°', { color: BLUE }) + label(at(O, 100, 72), '50°', { color: GREEN });
    return fig(224, s + name([150, 204], 'O'), 'Bốn tia Om, On, Op, Oq chung gốc O. Góc mOn ghi 30°, góc nOp ghi 45°, góc pOq ghi 50°.', 'Four rays Om, On, Op, Oq from O. Angle mOn is marked 30°, angle nOp 45° and angle pOq 50°.');
  })();
  /* ---------- q14: đồng hồ 5 giờ đúng ---------- */
  var figClock = (function () {
    var O = [200, 120], s = '<circle cx="200" cy="120" r="104" fill="#fff" stroke="' + INK + '" stroke-width="3"/>', i;
    for (i = 1; i <= 12; i++) s += line(at(O, 90 - 30 * i, 104), at(O, 90 - 30 * i, 97), { w: 2 }) + label(at(O, 90 - 30 * i, 82), String(i), { weight: 500 });
    s += line(O, at(O, 90, 64), { color: BLUE, w: 4, cls: 'minute' }) + line(O, at(O, 90 - 150, 42), { color: RED, w: 7, cls: 'hour' }) + dot(O);
    return fig(240, s, 'Đồng hồ kim: kim phút chỉ số 12, kim giờ chỉ số 5.', 'A clock: the minute hand points to 12 and the hour hand to 5.');
  })();
  /* ---------- q15: thước đo góc, Ox chỉ sang trái, Oy cắt thước ở 40 của vòng ngoài ---------- */
  var figProtractor = (function () {
    var O = [200, 212], R = 170, s = arc(O, R, 0, 180, SOFT, 'rim') + line([O[0] - R, O[1]], [O[0] + R, O[1]], { color: SOFT, w: 2 }), i, P;
    for (i = 0; i <= 180; i += 10) s += line(at(O, i, R), at(O, i, R - (i % 30 ? 4 : 7)), { color: SOFT, w: 2 });
    for (i = 0; i <= 180; i += 30) {
      P = i % 180 ? 0 : -13;
      s += label([at(O, i, 143)[0], at(O, i, 143)[1] + P], String(180 - i), { weight: 500 }) + label([at(O, i, 108)[0], at(O, i, 108)[1] + P], String(i), { weight: 500, color: BLUE });
    }
    s += line(O, [10, O[1]], { color: RED, w: 4, cls: 'ox' }) + line(O, at(O, 140, 196), { color: RED, w: 4, cls: 'oy' }) + dot(O);
    return fig(246, s + name([200, 230], 'O') + name([16, 192], 'x', RED) + name([34, 86], 'y', RED), 'Thước đo góc có tâm ở O. Tia Ox chỉ sang trái, nằm trên vạch 0 của vòng số ngoài. Tia Oy cắt thước ở phía trên bên trái.', 'A protractor centred at O. Ray Ox points left along the 0 mark of the outer scale. Ray Oy crosses the protractor at the upper left.');
  })();
  /* ---------- q16: góc A 70°, B 40°, C 55°, D 25°, cạnh dài ngắn khác nhau ---------- */
  var figAngles = (function () {
    var s = '';
    [['A', [52, 100], 70, 46], ['B', [220, 100], 40, 118], ['C', [52, 214], 55, 78], ['D', [220, 214], 25, 140]].forEach(function (g) {
      s += line(g[1], at(g[1], 0, g[3]), { cls: 'side' + g[0] }) + line(g[1], at(g[1], g[2], g[3]), { cls: 'side' + g[0] }) + arc(g[1], 24, 0, g[2], RED) + name([g[1][0] - 18, g[1][1]], g[0]);
    });
    return fig(236, s, 'Bốn góc A, B, C, D. Góc A có cạnh ngắn nhất, góc D có cạnh dài nhất, độ mở của bốn góc khác nhau.', 'Four angles A, B, C, D. Angle A has the shortest sides and angle D the longest; the four openings are different.');
  })();
  /* ---------- q17: bảng số ngày mưa ---------- */
  var figRain = fig(116, table(12, 16, [136, 48, 48, 48, 48, 48], 42, [[['Tháng', 'Month'], '4', '5', '6', '7', '8'], [['Ngày mưa', 'Rainy days'], '0', '12', '31', '22', '22']]),
    'Bảng số ngày mưa: tháng 4 là 0, tháng 5 là 12, tháng 6 là 31, tháng 7 là 22, tháng 8 là 22.', 'Table of rainy days: April 0, May 12, June 31, July 22, August 22.');
  /* ---------- q19: biểu đồ tranh, một hình là 20 kg ---------- */
  var figPaper = (function () {
    var s = '';
    function pack(x, y, half) { return rect(x, y, half ? 16 : 32, 32, half ? 'pack half' : 'pack', '#fde68a', '#b45309'); }
    [['6A', 3], ['6B', 4.5], ['6C', 2.5]].forEach(function (r, k) {
      var y = 16 + 46 * k, i;
      s += label([48, y + 16], r[0]);
      for (i = 0; i < Math.floor(r[1]); i++) s += pack(90 + 46 * i, y);
      if (r[1] % 1) s += pack(90 + 46 * i, y, true);
    });
    s += line([24, 158], [376, 158], { color: SOFT, w: 2 }) + pack(130, 172) + label([174, 188], '= 20 kg', { anchor: 'start' });
    return fig(220, s, 'Biểu đồ tranh, một hình là 20 kg giấy vụn. Lớp 6A có 3 hình; 6B có 4 hình và nửa hình; 6C có 2 hình và nửa hình.', 'A picture chart where one picture is 20 kg of waste paper. Class 6A has 3 pictures; 6B has 4 and a half; 6C has 2 and a half.');
  })();
  /* ---------- biểu đồ cột: trục đứng k đơn vị vẽ cho mỗi đơn vị số liệu ---------- */
  function chart(X, Y, right, k, step, big, max) {
    var s = '', v;
    for (v = step; v <= max; v += step) s += line([X, Y - v * k], [right, Y - v * k], { color: GRID, w: 2, cls: 'grid' });
    for (v = 0; v <= max; v += big) s += label([X - 10, Y - v * k], String(v), { anchor: 'end', weight: 500, color: SOFT });
    return s + line([X, Y], [X, Y - max * k - 8], { w: 2 }) + line([X, Y], [right, Y], { w: 2 });
  }
  /* ---------- q20: số cốc nước ép bán trong ba ngày ---------- */
  var figJuice = (function () {
    var X = 60, Y = 216, k = 4.8, s = chart(X, Y, 384, k, 4, 8, 32);
    [[['T6', 'Fri'], 12, 24], [['T7', 'Sat'], 24, 16], [['CN', 'Sun'], 28, 32]].forEach(function (d, i) {
      var x = X + 24 + 106 * i;
      s += rect(x, Y - d[1] * k, 34, d[1] * k, 'cam', '#fdba74', '#c2410c') + rect(x + 34, Y - d[2] * k, 34, d[2] * k, 'dua', '#86efac', GREEN) + label([x + 34, Y + 20], d[0][0], {}, d[0][1]);
    });
    s += rect(96, 14, 18, 18, 'key', '#fdba74', '#c2410c') + label([122, 23], 'Cam', { anchor: 'start', weight: 500 }, 'Orange') + rect(222, 14, 18, 18, 'key', '#86efac', GREEN) + label([248, 23], 'Dưa hấu', { anchor: 'start', weight: 500 }, 'Watermelon');
    return fig(252, s, 'Biểu đồ cột kép: số cốc nước cam và nước dưa hấu bán trong thứ Sáu, thứ Bảy, Chủ nhật; trục đứng mỗi vạch là 4 cốc.', 'A double bar chart of glasses of orange and watermelon juice sold on Friday, Saturday and Sunday; each line on the vertical axis is 4 glasses.');
  })();
  /* ---------- q22: đĩa quay 8 phần bằng nhau, mũi tên ở ô số 6 ---------- */
  var figSpinner = (function () {
    var O = [200, 118], s = '', i, a, p, j, T;
    for (i = 0; i < 8; i++) {
      a = 90 - 45 * i; p = [O];
      for (j = 0; j <= 8; j++) p.push(at(O, a + 22.5 - 45 * j / 8, 102));
      s += '<polygon class="sector" points="' + pts(p) + '" fill="' + (i % 2 ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>' + label(at(O, a, 82), String(i + 1));
    }
    a = 90 - 45 * 5; T = at(O, a, 62);
    s += line(O, at(O, a, 50), { color: RED, w: 5, cls: 'needle' }) + '<polygon class="tip" points="' + pts([T, at(at(O, a, 46), a + 90, 8), at(at(O, a, 46), a - 90, 8)]) + '" fill="' + RED + '"/>' + dot(O, RED);
    return fig(236, s, 'Đĩa tròn chia 8 phần bằng nhau, ghi số từ 1 đến 8. Mũi tên dừng ở ô ghi số 6.', 'A disc split into 8 equal parts numbered 1 to 8. The arrow stops at the part numbered 6.');
  })();
  /* ---------- q23: bảng kết quả gieo xúc xắc ---------- */
  var figDice = fig(116, table(14, 16, [120, 42, 42, 42, 42, 42, 42], 42, [[['Số chấm', 'Dots'], '1', '2', '3', '4', '5', '6'], [['Số lần', 'Times'], '7', '9', '8', '10', '6', '10']]),
    'Bảng số lần gieo được: 1 chấm 7 lần, 2 chấm 9 lần, 3 chấm 8 lần, 4 chấm 10 lần, 5 chấm 6 lần, 6 chấm 10 lần.', 'Table of rolls: 1 dot 7 times, 2 dots 9, 3 dots 8, 4 dots 10, 5 dots 6, 6 dots 10.');
  /* ---------- tl2: đường thẳng xy, góc xOt = 110°, góc xOm = 45° (Ox chỉ sang trái) ---------- */
  var figTurn = (function () {
    var O = [200, 186], s = line([24, O[1]], [376, O[1]], { cls: 'xy' }) + line(O, at(O, 70, 150), { cls: 'ot' }) + line(O, at(O, 135, 160), { cls: 'om' }) + dot(O);
    s += arc(O, 38, 180, 135, BLUE) + arc(O, 104, 180, 70, RED) + label(at(O, 158, 70), '45°', { color: BLUE }) + label(at(O, 100, 124), '110°', { color: RED });
    return fig(224, s + name([200, 208], 'O') + name([30, 166], 'x') + name([370, 166], 'y') + name([270, 50], 't') + name([70, 76], 'm'), 'Đường thẳng xy đi qua O. Hai tia Om và Ot ở phía trên. Góc xOm ghi 45°, góc xOt ghi 110°.', 'Line xy passes through O. Rays Om and Ot are above it. Angle xOm is marked 45° and angle xOt 110°.');
  })();
  /* ---------- tl3: số lần hiện từng hình ---------- */
  var figPets = (function () {
    var X = 60, Y = 206, k = 6.5, s = chart(X, Y, 380, k, 3, 6, 24);
    [[['Mèo', 'Cat'], 24], [['Cá', 'Fish'], 15], [['Thỏ', 'Rabbit'], 21]].forEach(function (d, i) { s += rect(X + 28 + 104 * i, Y - d[1] * k, 56, d[1] * k, 'pet', '#bfdbfe', BLUE) + label([X + 56 + 104 * i, Y + 20], d[0][0], {}, d[0][1]); });
    return fig(244, s + label([72, 22], 'Số lần', { anchor: 'start', weight: 500, color: SOFT }, 'Times'), 'Biểu đồ cột số lần hiện hình mèo, cá, thỏ; trục đứng mỗi vạch là 3 lần.', 'A bar chart of how many times the cat, fish and rabbit appeared; each line on the vertical axis is 3 times.');
  })();

  var FR = 'm6-fractions', FO = 'm6-fraction-ops', DE = 'm6-decimals', PC = 'm6-percent', LI = 'm6-lines', AN = 'm6-angles', DA = 'm6-data', CH = 'm6-chance';
  var groups = [
    { title: { vi: 'Phần 1 · Phân số và số thập phân (Bài 23–31)', en: 'Part 1 · Fractions and decimals (Lessons 23–31)' }, items: [
      // q01 · thông hiểu · x · 10 = (−15) · 6.
      q('q01', 'compute', FR, 'Tìm số nguyên x, biết x/(−15) = 6/10.', 'Find the integer x if x/(−15) = 6/10.', [
        o('9', '9', 'Con thử lại dấu: tử này chia cho −15 thì được số dương hay số âm?', 'Check the sign: is this number divided by −15 positive or negative?'),   // lỗi: quên dấu
        o('−25', '−25', 'Con xem lại nhân chéo: tử của phân số này nhân với mẫu của phân số kia.', 'Check the cross-multiplying: the top of one fraction times the bottom of the other.'),   // lỗi: (−15) · 10 : 6
        o('−9', '−9', 'Nhân chéo: x · 10 = (−15) · 6 = −90.', 'Cross-multiply: x · 10 = (−15) · 6 = −90.', true),
        o('−19', '−19', 'Cách này coi tử kém mẫu 4 đơn vị ở cả hai phân số. Phân số bằng nhau khi nhân chéo được hai tích bằng nhau.', 'This makes the top 4 less than the bottom in both fractions. Fractions are equal when the cross products are equal.')   // lỗi: giữ hiệu 6 − 10 = −4
      ], 'Hai phân số bằng nhau nên x · 10 = (−15) · 6 = −90. Vậy x = −90 : 10 = −9.', 'The fractions are equal, so x · 10 = (−15) · 6 = −90. Hence x = −90 : 10 = −9.'),
      // q02 · đời sống · 21; 24; 25; 22 phút.
      q('q02', 'real-world', FR, 'Giả sử bốn bạn chạy cùng một quãng đường: Tâm hết 7/20 giờ, Lan hết 2/5 giờ, Hùng hết 5/12 giờ, Mai hết 22 phút. Ai chạy nhanh nhất?', 'Suppose four friends run the same distance: Tam takes 7/20 hour, Lan 2/5 hour, Hung 5/12 hour and Mai 22 minutes. Who is fastest?', [
        o('Tâm', 'Tam', '7/20 giờ là 21 phút, ít nhất trong bốn bạn.', '7/20 hour is 21 minutes, the shortest of the four.', true),
        o('Lan', 'Lan', 'Tử bé nhất chưa chắc là phân số bé nhất. Con đổi mỗi thời gian ra phút.', 'The smallest top does not mean the smallest fraction. Change each time into minutes.'),   // lỗi: chỉ so tử
        o('Hùng', 'Hung', 'Đây là thời gian dài nhất. Chạy cùng quãng đường, ai nhanh hơn thì hết nhiều hay ít thời gian?', 'This is the longest time. Over the same distance, does a faster runner take more or less time?'),   // lỗi: chọn thời gian lớn nhất
        o('Mai', 'Mai', 'Con đổi thời gian của ba bạn kia ra phút rồi mới so với 22 phút.', 'Change the other three times into minutes before comparing with 22 minutes.')   // lỗi: không đổi đơn vị
      ], 'Đổi ra phút: Tâm 60 · 7/20 = 21, Lan 60 · 2/5 = 24, Hùng 60 · 5/12 = 25, Mai 22. Tâm hết ít thời gian nhất nên nhanh nhất.', 'In minutes: Tam 60 · 7/20 = 21, Lan 60 · 2/5 = 24, Hung 60 · 5/12 = 25, Mai 22. Tam takes the least time, so Tam is fastest.'),
      // q03 · thông hiểu · 1/12 · 8 = 2/3.
      q('q03', 'compute', FO, 'Kết quả của phép tính (5/6 − 3/4) : 1/8 là bao nhiêu?', 'What is (5/6 − 3/4) : 1/8?', [
        o('1/96', '1/96', 'Bước cuối đã nhân với 1/8. Chia cho một phân số thì nhân với số nào?', 'The last step multiplies by 1/8. Dividing by a fraction means multiplying by which number?'),   // lỗi: quên nghịch đảo
        o('8', '8', 'Cách này lấy tử trừ tử, mẫu trừ mẫu trong ngoặc. Con quy đồng mẫu trước đã.', 'This subtracts the tops and the bottoms inside the brackets. Find a common denominator first.'),   // lỗi: (5 − 3)/(6 − 4) = 1
        o('3/2', '3/2', 'Con xem lại phân số nào phải đổi thành nghịch đảo: số bị chia hay số chia?', 'Check which fraction becomes its reciprocal: the one being divided, or the one you divide by?'),   // lỗi: 12 · 1/8
        o('2/3', '2/3', 'Trong ngoặc được 1/12, rồi nhân với 8.', 'The brackets give 1/12; then multiply by 8.', true)
      ], '5/6 − 3/4 = 10/12 − 9/12 = 1/12. Sau đó 1/12 : 1/8 = 1/12 · 8 = 8/12 = 2/3.', '5/6 − 3/4 = 10/12 − 9/12 = 1/12. Then 1/12 : 1/8 = 1/12 · 8 = 8/12 = 2/3.'),
      // q04 · vận dụng · 240 : 5/8 = 384.
      q('q04', 'real-world', FO, 'Bể đang đầy nước. Sau khi dùng hết 3/8 bể thì còn lại 240 lít. Khi đầy, bể chứa bao nhiêu lít nước?', 'A tank is full. After 3/8 of the tank is used, 240 litres are left. How many litres does the full tank hold?', [
        o('640', '640', 'Cách này coi 240 lít là 3/8 bể. 240 lít là phần đã dùng hay phần còn lại?', 'This treats 240 litres as 3/8 of the tank. Is 240 litres the part used or the part left?'),   // lỗi: 240 : 3/8
        o('384', '384', 'Phần còn lại là 5/8 bể, nên tính 240 : 5/8.', 'The part left is 5/8 of the tank, so work out 240 : 5/8.', true),
        o('150', '150', 'Bể đầy phải chứa nhiều hơn 240 lít. Biết một phần, tìm cả bể thì dùng phép tính nào?', 'The full tank must hold more than 240 litres. When a part is known, which operation finds the whole?'),   // lỗi: 240 · 5/8
        o('330', '330', 'Cách này lấy 3/8 của 240 rồi cộng thêm. Phân số 3/8 là của cả bể, không phải của phần còn lại.', 'This takes 3/8 of 240 and adds it on. The 3/8 is of the full tank, not of what is left.')   // lỗi: 240 + 240 · 3/8
      ], 'Phần còn lại là 1 − 3/8 = 5/8 bể. Bể đầy chứa 240 : 5/8 = 240 · 8/5 = 384 (lít).', 'The part left is 1 − 3/8 = 5/8 of the tank. The full tank holds 240 : 5/8 = 240 · 8/5 = 384 (litres).', figTank),
      // q05 · đời sống · −18,5 + 4,8 = −13,7.
      q('q05', 'real-world', DE, 'Giả sử tủ đông đang ở −18,5 °C thì mất điện. Mỗi giờ nhiệt độ trong tủ tăng thêm 1,6 °C. Sau 3 giờ, nhiệt độ trong tủ là bao nhiêu?', 'Suppose a freezer is at −18.5 °C when the power goes off. The temperature inside rises by 1.6 °C every hour. What is it after 3 hours?', [
        o('−13,7 °C', '−13.7 °C', 'Tăng thêm 3 · 1,6 = 4,8 độ.', 'It rises by 3 · 1.6 = 4.8 degrees.', true),
        o('−23,3 °C', '−23.3 °C', 'Mức này lạnh hơn lúc đầu. Mất điện thì tủ ấm lên hay lạnh đi?', 'This is colder than at the start. Without power, does the freezer get warmer or colder?'),   // lỗi: trừ thay vì cộng
        o('−16,9 °C', '−16.9 °C', 'Số này là nhiệt độ sau 1 giờ. Con xem lại số giờ mất điện.', 'This is the temperature after 1 hour. Check how long the power is off.'),   // lỗi: chỉ tính một giờ
        o('−14,3 °C', '−14.3 °C', 'Con đặt tính lại 18,5 − 4,8, nhớ mượn 1 ở hàng đơn vị khi trừ hàng phần mười.', 'Set out 18.5 − 4.8 again, and remember to borrow from the ones when subtracting the tenths.')   // lỗi: 8 − 5 = 3 thay vì mượn
      ], 'Sau 3 giờ nhiệt độ tăng 3 · 1,6 = 4,8 (°C). Ta có −18,5 + 4,8 = −(18,5 − 4,8) = −13,7 (°C).', 'In 3 hours it rises by 3 · 1.6 = 4.8 (°C). Then −18.5 + 4.8 = −(18.5 − 4.8) = −13.7 (°C).'),
      // q06 · tìm chỗ sai · 73 582,6 ≈ 74 000.
      q('q06', 'find-error', DE, 'Bạn Vy làm tròn số 73 582,6 đến hàng nghìn và viết kết quả là 74. Vy sai ở đâu?', 'Vy rounds 73 582.6 to the nearest thousand and writes 74. What is wrong?', [
        o('Chữ số hàng nghìn phải giữ nguyên là 3', 'The thousands digit should stay as 3', 'Ngay bên phải hàng nghìn là chữ số 5. Từ 5 trở lên thì hàng làm tròn thay đổi thế nào?', 'The digit just right of the thousands is 5. What happens to the rounding digit when that is 5 or more?'),   // lỗi: gặp 5 thì giữ nguyên
        o('Phải bỏ phần thập phân rồi làm tròn từng hàng một', 'Drop the decimals, then round place by place', 'Làm tròn nối tiếp nhiều lần có thể ra số sai. Con chỉ làm tròn một lần từ số ban đầu.', 'Rounding again and again can go wrong. Round just once, from the original number.'),   // lỗi: làm tròn nối tiếp
        o('Phải thay các chữ số sau hàng nghìn bằng 0', 'The digits after the thousands should become 0', 'Bỏ hẳn ba chữ số ấy thì số giảm đi khoảng 1 000 lần.', 'Dropping those three digits makes the number about 1 000 times smaller.', true),
        o('Vy làm đúng, vì đã tăng chữ số hàng nghìn', 'Nothing: the thousands digit was raised', 'Tăng chữ số hàng nghìn là đúng. Nhưng 74 có gần 73 582,6 không?', 'Raising the thousands digit is right. But is 74 close to 73 582.6?')   // lỗi: không so độ lớn
      ], 'Bên phải hàng nghìn là chữ số 5 nên 3 tăng thành 4. Các chữ số sau đó ở phần số nguyên thay bằng 0, phần thập phân bỏ đi: 74 000.', 'The digit right of the thousands is 5, so 3 becomes 4. The later whole-number digits become 0 and the decimals are dropped: 74 000.'),
      // q07 · thông hiểu · 240 · 85/100 = 204.
      q('q07', 'compute', PC, 'Giả sử gieo 240 hạt đậu thì có 85% số hạt nảy mầm. Có bao nhiêu hạt nảy mầm?', 'Suppose 240 bean seeds are planted and 85% of them sprout. How many seeds sprout?', [
        o('36', '36', 'Số này là số hạt không nảy mầm. Con xem lại câu hỏi.', 'This is the number of seeds that do not sprout. Read the question again.'),   // lỗi: 15%
        o('204', '204', '240 · 85/100.', '240 · 85/100.', true),
        o('155', '155', 'Cách này lấy 240 trừ 85. 85% nghĩa là 85 hạt trong mỗi 100 hạt.', 'This is 240 minus 85. 85% means 85 seeds in every 100.'),   // lỗi: 240 − 85
        o('85', '85', 'Số này đọc luôn số phần trăm thành số hạt. Ở đây gieo nhiều hơn 100 hạt.', 'This reads the percentage as a number of seeds. More than 100 seeds were planted.')   // lỗi: đọc % thành số hạt
      ], 'Tìm 85% của 240: 240 · 85/100 = 204 (hạt).', 'Find 85% of 240: 240 · 85/100 = 204 (seeds).'),
      // q08 · đời sống · 40 000 000 + 2 200 000.
      q('q08', 'real-world', PC, 'Giả sử cô Hạnh gửi 40 000 000 đồng vào ngân hàng với lãi suất 5,5% một năm. Sau một năm, cô nhận được cả tiền gửi và tiền lãi là bao nhiêu?', 'Suppose Ms Hanh puts 40 000 000 dong in a bank at 5.5% interest a year. After one year, how much does she get back, deposit and interest together?', [
        o('2 200 000 đồng', '2 200 000 dong', 'Số này mới là tiền lãi. Con đọc lại xem đề hỏi những khoản nào.', 'This is the interest only. Check which amounts the question asks for.'),   // lỗi: chỉ tính lãi
        o('62 000 000 đồng', '62 000 000 dong', 'Cách này tính lãi bằng 55% tiền gửi. Con xem lại dấu phẩy khi tính 5,5%.', 'This takes 55% of the deposit as interest. Check the decimal point in 5.5%.'),   // lỗi: 55%
        o('40 220 000 đồng', '40 220 000 dong', 'Con đếm lại số chữ số 0 của tiền lãi. 1% của 40 000 000 đồng là bao nhiêu?', 'Count the zeros in the interest again. What is 1% of 40 000 000 dong?'),   // lỗi: lãi thiếu một chữ số 0
        o('42 200 000 đồng', '42 200 000 dong', 'Tiền lãi là 40 000 000 · 5,5/100 = 2 200 000 đồng.', 'The interest is 40 000 000 · 5.5/100 = 2 200 000 dong.', true)
      ], 'Tiền lãi một năm: 40 000 000 · 5,5/100 = 2 200 000 (đồng). Cả tiền gửi và tiền lãi: 40 000 000 + 2 200 000 = 42 200 000 (đồng).', 'Interest for a year: 40 000 000 · 5.5/100 = 2 200 000 (dong). Deposit and interest: 40 000 000 + 2 200 000 = 42 200 000 (dong).')
    ] },
    { title: { vi: 'Phần 2 · Điểm, đường thẳng, tia, đoạn thẳng (Bài 32–35)', en: 'Part 2 · Points, lines, rays and segments (Lessons 32–35)' }, items: [
      // q09 · nhận biết · N là giao điểm.
      q('q09', 'connect', LI, 'Nhìn hình, cách viết nào đúng?', 'Look at the picture. Which statement is right?', [
        o('N ∈ d và N ∈ e', 'N ∈ d and N ∈ e', 'Hai đường thẳng cắt nhau tại N nên N nằm trên cả hai.', 'The two lines cross at N, so N lies on both.', true),
        o('M ∈ d và M ∈ e', 'M ∈ d and M ∈ e', 'M nằm trên một trong hai đường thôi. Con dò theo đường e xem có gặp M không.', 'M is on only one of the lines. Follow line e and see whether it meets M.'),   // lỗi: coi M thuộc cả hai
        o('P ∈ d và P ∉ e', 'P ∈ d and P ∉ e', 'Con xem lại tên đường thẳng đi qua P. Kí hiệu ∉ đọc là gì?', 'Check the name of the line through P. How do you read the sign ∉?'),   // lỗi: đảo kí hiệu
        o('M ∉ d và P ∈ e', 'M ∉ d and P ∈ e', 'Phần nói về P đúng rồi. Con xem lại phần nói về M.', 'The part about P is right. Look again at the part about M.')   // lỗi: chỉ kiểm một nửa
      ], 'N là điểm chung của hai đường thẳng: N ∈ d và N ∈ e. Còn M chỉ thuộc d, P chỉ thuộc e.', 'N is the common point of the two lines: N ∈ d and N ∈ e. M is only on d, and P is only on e.', figLines),
      // q10 · thông hiểu · NP ∩ PN = đoạn thẳng NP.
      q('q10', 'explain', LI, 'Bốn điểm M, N, P, Q nằm trên một đường thẳng như hình. Những điểm vừa thuộc tia NP, vừa thuộc tia PN tạo thành hình nào?', 'Points M, N, P, Q lie on a line as shown. Which figure is made by the points that are on both ray NP and ray PN?', [
        o('Tia NQ', 'Ray NQ', 'Hình này gồm mọi điểm của tia NP. Điểm Q có thuộc tia PN không?', 'This has every point of ray NP. Is Q on ray PN?'),   // lỗi: chỉ xét tia NP
        o('Tia PM', 'Ray PM', 'Hình này gồm mọi điểm của tia PN. Điểm M có thuộc tia NP không?', 'This has every point of ray PN. Is M on ray NP?'),   // lỗi: chỉ xét tia PN
        o('Đoạn thẳng NP', 'Segment NP', 'Hai tia đi ngược chiều nhau và chồng lên nhau từ N đến P.', 'The two rays go opposite ways and overlap from N to P.', true),
        o('Đường thẳng MQ', 'Line MQ', 'Cách này gộp hai tia lại. Đề hỏi những điểm thuộc **cả hai** tia.', 'This joins the two rays together. The question asks for points on **both** rays.')   // lỗi: gộp thay vì lấy chung
      ], 'Tia NP bắt đầu ở N, đi qua P về phía Q. Tia PN bắt đầu ở P, đi qua N về phía M. Phần chung của hai tia là đoạn thẳng NP.', 'Ray NP starts at N and goes through P towards Q. Ray PN starts at P and goes through N towards M. They share segment NP.', figFour),
      // q11 · vận dụng · CB = 9, CM = 4,5, AM = 10,5.
      q('q11', 'compute', LI, 'Đoạn thẳng AB dài 15 cm, điểm C nằm giữa A và B, AC = 6 cm. M là trung điểm của đoạn thẳng CB. Độ dài AM là bao nhiêu?', 'Segment AB is 15 cm long, C is between A and B, and AC = 6 cm. M is the midpoint of CB. How long is AM?', [
        o('4,5 cm', '4.5 cm', 'Số này là độ dài CM. Đoạn AM còn gồm cả đoạn nào nữa?', 'This is the length of CM. Which other segment is also part of AM?'),   // lỗi: dừng ở CM
        o('7,5 cm', '7.5 cm', 'Cách này coi M là trung điểm của AB. Con đọc lại xem M là trung điểm của đoạn nào.', 'This treats M as the midpoint of AB. Check which segment M is the midpoint of.'),   // lỗi: 15 : 2
        o('9 cm', '9 cm', 'Số này là độ dài CB. Con tìm tiếp trung điểm của đoạn ấy.', 'This is the length of CB. Go on to find the midpoint of that segment.'),   // lỗi: dừng ở CB
        o('10,5 cm', '10.5 cm', 'AM = AC + CM = 6 + 4,5.', 'AM = AC + CM = 6 + 4.5.', true)
      ], 'CB = 15 − 6 = 9 (cm), M là trung điểm của CB nên CM = 9 : 2 = 4,5 (cm). AM = AC + CM = 6 + 4,5 = 10,5 (cm).', 'CB = 15 − 6 = 9 (cm), and M is the midpoint of CB, so CM = 9 : 2 = 4.5 (cm). AM = AC + CM = 6 + 4.5 = 10.5 (cm).', figSeg),
      // q12 · đời sống · 8 · 2,5 : 2 = 10.
      q('q12', 'real-world', LI, 'Bác Tư cắm 9 cái cọc thẳng hàng, hai cọc cạnh nhau cách 2,5 m. Bác buộc dây từ cọc đầu đến cọc cuối. Trung điểm của đoạn dây cách cọc đầu bao nhiêu mét? (Bỏ qua bề dày của cọc.)', 'Mr Tu sets 9 stakes in a straight line, 2.5 m between neighbours. He ties a rope from the first stake to the last. How many metres is the midpoint of the rope from the first stake? (Ignore the thickness of the stakes.)', [
        o('11,25', '11.25', '9 cái cọc tạo ra mấy khoảng cách? Con đếm lại trên hình.', 'How many gaps do 9 stakes make? Count them in the picture.'),   // lỗi: 9 · 2,5 : 2
        o('10', '10', 'Có 8 khoảng, cả dây dài 20 m.', 'There are 8 gaps, so the rope is 20 m long.', true),
        o('20', '20', 'Số này là độ dài cả đoạn dây. Trung điểm chia đoạn dây thế nào?', 'This is the length of the whole rope. How does the midpoint divide it?'),   // lỗi: quên chia đôi
        o('12,5', '12.5', 'Trung điểm ở đúng cọc thứ năm. Nhưng từ cọc đầu đến cọc thứ năm có mấy khoảng?', 'The midpoint is at the fifth stake. But how many gaps are there from the first stake to the fifth?')   // lỗi: 5 · 2,5
      ], '9 cọc có 8 khoảng, đoạn dây dài 8 · 2,5 = 20 (m). Trung điểm cách cọc đầu 20 : 2 = 10 (m).', '9 stakes have 8 gaps, so the rope is 8 · 2.5 = 20 (m) long. The midpoint is 20 : 2 = 10 (m) from the first stake.', figStakes)
    ] },
    { title: { vi: 'Phần 3 · Góc và số đo góc (Bài 36, 37)', en: 'Part 3 · Angles and measuring angles (Lessons 36, 37)' }, items: [
      // q13 · vận dụng · 30, 45, 50, 75, 95, 125 ⇒ 2 góc tù.
      q('q13', 'connect', AN, 'Trong hình có tất cả bao nhiêu **góc tù** đỉnh O?', 'How many **obtuse angles** with vertex O are there in the picture?', [
        o('0', '0', 'Cách này chỉ xét ba góc có ghi số đo. Hai tia không cạnh nhau cũng tạo thành góc.', 'This only looks at the three marked angles. Two rays that are not next to each other also make an angle.'),   // lỗi: chỉ xét góc ghi số
        o('1', '1', 'Ngoài góc giữa hai tia ngoài cùng, con xem còn góc nào lớn hơn 90° nữa không.', 'Besides the angle between the two outer rays, is any other angle more than 90°?'),   // lỗi: chỉ xét góc ngoài cùng
        o('2', '2', 'Góc nOq = 95° và góc mOq = 125°.', 'Angle nOq = 95° and angle mOq = 125°.', true),
        o('3', '3', 'Con tính lại góc mOp: tổng của 30° và 45° có lớn hơn 90° không?', 'Work out angle mOp again: is 30° plus 45° more than 90°?')   // lỗi: tính cả góc mOp = 75°
      ], 'Các góc ghép từ hai góc nhỏ trở lên: mOp = 30° + 45° = 75°, nOq = 45° + 50° = 95°, mOq = 30° + 45° + 50° = 125°. Có hai góc tù là nOq và mOq.', 'Angles made of two or more small ones: mOp = 30° + 45° = 75°, nOq = 45° + 50° = 95°, mOq = 30° + 45° + 50° = 125°. The obtuse ones are nOq and mOq.', figRays),
      // q14 · đời sống · 5 · 30° = 150°.
      q('q14', 'real-world', AN, 'Đồng hồ chỉ 5 giờ đúng. Góc giữa kim giờ và kim phút bằng bao nhiêu độ, là góc gì?', 'The clock shows exactly 5 o’clock. What is the angle between the hour hand and the minute hand, and what kind of angle is it?', [
        o('120°, góc tù', '120°, obtuse', 'Cách này đếm các số 1, 2, 3, 4 nằm giữa hai kim. Con đếm số **khoảng** giữa hai kim.', 'This counts the numbers 1, 2, 3, 4 between the hands. Count the **gaps** between the hands.'),   // lỗi: đếm số thay vì khoảng
        o('180°, góc bẹt', '180°, straight', 'Hai kim có nằm trên cùng một đường thẳng không? Lúc mấy giờ thì hai kim như vậy?', 'Are the two hands on one straight line? At what time does that happen?'),   // lỗi: đếm 6 khoảng
        o('25°, góc nhọn', '25°, acute', 'Cách này coi mỗi khoảng là 5°. Cả vòng 360° chia cho 12 khoảng thì mỗi khoảng bao nhiêu độ?', 'This takes each gap as 5°. If the full 360° is shared by 12 gaps, how big is each?'),   // lỗi: 5 phút thành 5°
        o('150°, góc tù', '150°, obtuse', 'Có 5 khoảng, mỗi khoảng 30°.', 'There are 5 gaps of 30° each.', true)
      ], 'Mặt đồng hồ có 12 khoảng, mỗi khoảng 360° : 12 = 30°. Lúc 5 giờ có 5 khoảng: 5 · 30° = 150°. Vì 90° < 150° < 180° nên đây là góc tù.', 'The clock face has 12 gaps of 360° : 12 = 30°. At 5 o’clock there are 5 gaps: 5 · 30° = 150°. Since 90° < 150° < 180°, it is obtuse.', figClock),
      // q15 · đọc thước · vòng ngoài: 40°.
      q('q15', 'connect', AN, 'Đo góc xOy bằng thước như hình. Mỗi vạch nhỏ là 10°. Góc xOy bằng bao nhiêu độ?', 'Angle xOy is measured with the protractor shown. Each small mark is 10°. How many degrees is angle xOy?', [
        o('40°', '40°', 'Ox nằm ở số 0 của vòng ngoài nên đọc theo vòng ngoài.', 'Ox lies on the 0 of the outer scale, so read the outer scale.', true),
        o('140°', '140°', 'Số này đọc trên vòng trong. Con tìm số 0 nằm trên cạnh Ox trước, rồi đọc theo đúng vòng ấy.', 'This is read from the inner scale. First find the 0 on side Ox, then stay on that scale.'),   // lỗi: đọc nhầm vòng
        o('20°', '20°', 'Con đi từ số 0 ở cạnh Ox lên: qua vạch 30 rồi thì số tăng thêm hay giảm đi?', 'Go up from the 0 on side Ox: after passing 30, do the numbers go up or down?'),   // lỗi: 30 − 10
        o('50°', '50°', 'Số này là góc từ Oy đến vạch 90. Góc xOy phải tính từ cạnh Ox.', 'This is the angle from Oy to the 90 mark. Angle xOy must start from side Ox.')   // lỗi: đo từ vạch 90
      ], 'Cạnh Ox nằm trên vạch 0 của vòng ngoài. Trên vòng ngoài, cạnh Oy cắt thước ở một vạch nhỏ sau số 30, tức là 40°.', 'Side Ox lies on the 0 of the outer scale. On that scale, side Oy crosses one small mark after 30, which is 40°.', figProtractor),
      // q16 · nhận biết · 70 > 55 > 40 > 25.
      q('q16', 'explain', AN, 'Trong bốn góc của hình, góc nào lớn nhất?', 'Which of the four angles in the picture is the largest?', [
        o('Góc D', 'Angle D', 'Góc này có cạnh dài nhất. Cạnh dài có làm góc lớn hơn không? Con so độ mở của hai cạnh.', 'This one has the longest sides. Do long sides make an angle larger? Compare how far the sides open.'),   // lỗi: cạnh dài nhất
        o('Góc A', 'Angle A', 'Góc này mở rộng nhất, dù hai cạnh ngắn.', 'This angle opens the widest, even though its sides are short.', true),
        o('Góc B', 'Angle B', 'Hình vẽ góc này rộng chỗ vì cạnh dài. Con xem hai cạnh mở ra bao nhiêu.', 'The drawing takes up more room because its sides are long. Look at how far the sides open.'),   // lỗi: nhìn chỗ rộng trên hình
        o('Góc C', 'Angle C', 'Con đặt ê ke vào từng đỉnh: góc nào gần góc vuông nhất?', 'Hold a set square at each corner: which angle is closest to a right angle?')   // lỗi: ước lượng chưa kĩ
      ], 'Số đo góc cho biết hai cạnh mở rộng đến đâu, không phụ thuộc cạnh dài hay ngắn. Đo được A = 70°, C = 55°, B = 40°, D = 25°, nên góc A lớn nhất.', 'The size of an angle tells how far its sides open, not how long they are. The measures are A = 70°, C = 55°, B = 40°, D = 25°, so angle A is the largest.', figAngles)
    ] },
    { title: { vi: 'Phần 4 · Dữ liệu và xác suất thực nghiệm (Bài 38–43)', en: 'Part 4 · Data and experimental probability (Lessons 38–43)' }, items: [
      // q17 · thông hiểu · tháng 6 có 30 ngày.
      q('q17', 'find-error', DA, 'Giả sử bạn Hoà ghi số ngày mưa ở nơi mình sống vào bảng sau. Điều nào trong bảng chắc chắn không hợp lí?', 'Suppose Hoa records the number of rainy days in the area in this table. What in the table cannot be right?', [
        o('Tháng 4 không có ngày mưa nào', 'April has no rainy days at all', 'Một tháng mùa khô có thể không mưa ngày nào. Con so từng số với số ngày của tháng.', 'A dry-season month can have no rain at all. Compare each number with the days in that month.'),   // lỗi: coi số 0 là vô lí
        o('Tháng 7 và tháng 8 có số ngày mưa bằng nhau', 'July and August have equal numbers', 'Hai tháng có số ngày mưa bằng nhau là chuyện có thể xảy ra. Con xem số nào không thể có.', 'Two months can have the same number of rainy days. Look for a number that is impossible.'),   // lỗi: coi hai số bằng nhau là vô lí
        o('Tháng 5 có ít ngày mưa hơn tháng 7', 'May has fewer rainy days than July', 'Tháng này mưa ít hơn tháng kia là chuyện thường. Con xem số nào không thể có.', 'It is normal for one month to be drier than another. Look for a number that is impossible.'),   // lỗi: coi chênh lệch là vô lí
        o('Tháng 6 có tới 31 ngày mưa', 'June has as many as 31 rainy days', 'Tháng 6 chỉ có 30 ngày.', 'June has only 30 days.', true)
      ], 'Tháng 6 chỉ có 30 ngày nên không thể có 31 ngày mưa. Số này đã bị ghi nhầm, phải kiểm tra lại. Các số khác đều có thể xảy ra.', 'June has only 30 days, so 31 rainy days is impossible. That number was recorded wrongly and must be checked. The other numbers are all possible.', figRain),
      // q18 · nhận biết · quan sát rồi đếm.
      q('q18', 'explain', DA, 'Hân muốn biết sáng mai có bao nhiêu xe đạp đi qua cổng trường từ 6 giờ 30 đến 7 giờ. Cách thu thập dữ liệu nào phù hợp nhất?', 'Han wants to know how many bicycles pass the school gate between 6:30 and 7:00 tomorrow. Which way of collecting data fits best?', [
        o('Phát phiếu hỏi các bạn thích loại xe đạp nào', 'Give out a form asking which bicycles pupils like', 'Phiếu này cho biết sở thích của các bạn. Câu hỏi của Hân là về số xe đi qua cổng.', 'This form shows what pupils like. Han’s question is about how many bicycles pass the gate.'),   // lỗi: dữ liệu không trả lời câu hỏi
        o('Đứng gần cổng quan sát, mỗi xe đi qua ghi một vạch', 'Watch near the gate and make a mark for each one', 'Quan sát và đếm cho đúng số liệu cần tìm.', 'Watching and counting gives exactly the number needed.', true),
        o('Tra trên mạng số xe đạp bán ra trong năm nay', 'Look up how many bicycles were sold this year', 'Số xe bán ra có cho biết số xe đi qua cổng trường sáng mai không?', 'Does the number sold tell how many pass the school gate tomorrow?'),   // lỗi: tra cứu dữ liệu khác
        o('Hỏi vài bạn trong lớp xem các bạn đoán bao nhiêu xe', 'Ask a few classmates to guess how many there are', 'Số các bạn đoán chưa chắc là số thật. Có cách nào để đếm được từng xe không?', 'A guess may not be the real number. Is there a way to count each bicycle?')   // lỗi: lấy số đoán làm số liệu
      ], 'Số xe đi qua cổng trong nửa giờ là điều nhìn thấy và đếm được, nên quan sát rồi ghi vạch đếm là phù hợp nhất.', 'The number of bicycles in that half hour can be seen and counted, so watching and making tally marks fits best.'),
      // q19 · đọc biểu đồ tranh · (4,5 − 3) · 20 = 30.
      q('q19', 'compute', DA, 'Biểu đồ tranh cho biết khối lượng giấy vụn ba lớp thu gom (giả sử). Lớp 6B thu gom nhiều hơn lớp 6A bao nhiêu ki-lô-gam?', 'The picture chart shows how much waste paper three classes collected (made-up numbers). How many kilograms more did class 6B collect than class 6A?', [
        o('30', '30', '6B hơn 6A một hình rưỡi, mỗi hình 20 kg.', '6B has one and a half pictures more than 6A, at 20 kg each.', true),
        o('20', '20', 'Cách này bỏ qua nửa hình của lớp 6B. Nửa hình ứng với bao nhiêu ki-lô-gam?', 'This leaves out the half picture of 6B. How many kilograms is half a picture?'),   // lỗi: bỏ nửa hình
        o('40', '40', 'Cách này tính nửa hình như một hình đủ. Con xem lại hình cuối của lớp 6B.', 'This counts the half picture as a full one. Look at the last picture of 6B.'),   // lỗi: nửa hình tính là một hình
        o('1,5', '1.5', 'Số này là số hình hơn kém. Con xem chú thích để đổi ra ki-lô-gam.', 'This is the difference in pictures. Use the key to change it into kilograms.')   // lỗi: đếm hình, quên chú thích
      ], 'Lớp 6B có 4 hình rưỡi: 4,5 · 20 = 90 (kg). Lớp 6A có 3 hình: 3 · 20 = 60 (kg). Hơn kém nhau 90 − 60 = 30 (kg).', 'Class 6B has 4 and a half pictures: 4.5 · 20 = 90 (kg). Class 6A has 3: 3 · 20 = 60 (kg). The difference is 90 − 60 = 30 (kg).', figPaper),
      // q20 · đọc biểu đồ cột kép · hiệu 12, 8, 4.
      q('q20', 'connect', DA, 'Giả sử quán nước ghi lại số cốc nước cam và nước dưa hấu bán trong ba ngày như biểu đồ. Ngày nào số cốc hai loại **chênh nhau nhiều nhất**, chênh bao nhiêu cốc?', 'Suppose a juice stall records the glasses of orange and watermelon juice sold over three days. On which day is the **difference between the two** greatest, and how big is it?', [
        o('Chủ nhật, 4 cốc', 'Sunday, 4 glasses', 'Ngày này hai cột cao nhất, nhưng đề hỏi hai cột hơn kém nhau bao nhiêu.', 'This day has the tallest bars, but the question asks how much the two bars differ.'),   // lỗi: chọn cột cao nhất
        o('Thứ Bảy, 8 cốc', 'Saturday, 8 glasses', 'Con tính hiệu của cả ba ngày rồi mới so.', 'Work out the difference for all three days before comparing.'),   // lỗi: chưa xét đủ các ngày
        o('Thứ Sáu, 12 cốc', 'Friday, 12 glasses', 'Dưa hấu 24 cốc, cam 12 cốc.', 'Watermelon 24 glasses, orange 12 glasses.', true),
        o('Thứ Sáu, 3 cốc', 'Friday, 3 glasses', 'Ngày đúng rồi. Số này đếm các vạch, con xem mỗi vạch là mấy cốc.', 'The day is right. This number counts grid lines; check how many glasses each one stands for.')   // lỗi: đếm vạch
      ], 'Mỗi vạch là 4 cốc. Thứ Sáu: 24 − 12 = 12; thứ Bảy: 24 − 16 = 8; Chủ nhật: 32 − 28 = 4. Chênh nhiều nhất là thứ Sáu, 12 cốc.', 'Each line is 4 glasses. Friday: 24 − 12 = 12; Saturday: 24 − 16 = 8; Sunday: 32 − 28 = 4. The greatest difference is on Friday, 12 glasses.', figJuice),
      // q21 · thông hiểu · 2, 3, 5, 7, 11.
      q('q21', 'compute', CH, 'Hộp có 12 thẻ ghi các số từ 1 đến 12, mỗi thẻ một số khác nhau. Rút một thẻ. Có bao nhiêu kết quả làm cho sự kiện “rút được thẻ ghi số nguyên tố” xảy ra?', 'A box holds 12 cards numbered 1 to 12, each number once. One card is drawn. How many outcomes make the event “the number is prime” happen?', [
        o('4', '4', 'Con xem lại số 2: đó là số chẵn, nhưng có mấy ước?', 'Look at the number 2 again: it is even, but how many divisors does it have?'),   // lỗi: bỏ sót số 2
        o('5', '5', 'Đó là các thẻ 2, 3, 5, 7, 11.', 'They are the cards 2, 3, 5, 7 and 11.', true),
        o('6', '6', 'Con xem lại số 1. Số nguyên tố phải lớn hơn 1.', 'Look at the number 1 again. A prime number must be greater than 1.'),   // lỗi: tính cả số 1
        o('12', '12', 'Số này là tất cả các kết quả có thể. Con chọn ra những thẻ làm cho sự kiện xảy ra.', 'This counts all possible outcomes. Pick out the cards that make the event happen.')   // lỗi: đếm mọi kết quả
      ], 'Các số nguyên tố từ 1 đến 12 là 2, 3, 5, 7, 11. Vậy có 5 kết quả làm cho sự kiện xảy ra.', 'The primes from 1 to 12 are 2, 3, 5, 7 and 11. So 5 outcomes make the event happen.'),
      // q22 · nhận biết · 6 là bội của 3.
      q('q22', 'connect', CH, 'Quay đĩa một lần, mũi tên dừng như hình. Sự kiện nào **xảy ra**?', 'The disc is spun once and the arrow stops as shown. Which event **happens**?', [
        o('Số ở mũi tên chia hết cho 3', 'The number is divisible by 3', 'Mũi tên chỉ số 6, mà 6 chia hết cho 3.', 'The arrow points to 6, and 6 is divisible by 3.', true),
        o('Số ở mũi tên lớn hơn 6', 'The number is greater than 6', '“Lớn hơn 6” có gồm số 6 không?', 'Does “greater than 6” include 6?'),   // lỗi: coi lớn hơn gồm cả bằng
        o('Số ở mũi tên là số lẻ', 'The number is odd', 'Con đọc lại số ở đầu mũi tên. Số ấy có chia hết cho 2 không?', 'Read the number at the tip of the arrow again. Is it divisible by 2?'),   // lỗi: đọc nhầm ô
        o('Số ở mũi tên là số nguyên tố', 'The number is prime', 'Con kể các ước của số ở đầu mũi tên. Có đúng hai ước không?', 'List the divisors of the number at the tip of the arrow. Are there exactly two?')   // lỗi: nhầm hợp số
      ], 'Mũi tên dừng ở số 6. Số 6 chia hết cho 3 nên sự kiện đó xảy ra. 6 không lớn hơn 6, không lẻ, không là số nguyên tố.', 'The arrow stops at 6. Since 6 is divisible by 3, that event happens. 6 is not greater than 6, not odd and not prime.', figSpinner),
      // q23 · thông hiểu · 16 : 50 = 0,32.
      q('q23', 'compute', CH, 'Tuấn gieo một con xúc xắc 50 lần và ghi kết quả vào bảng. Xác suất thực nghiệm của sự kiện “số chấm lớn hơn 4” là bao nhiêu?', 'Tuan rolls a dice 50 times and records the results. What is the experimental probability of the event “more than 4 dots”?', [
        o('1/3', '1/3', 'Cách này lấy 2 mặt chia cho 6 mặt. Xác suất thực nghiệm phải dựa vào số lần trong bảng.', 'This divides 2 faces by 6 faces. Experimental probability must use the counts in the table.'),   // lỗi: đếm mặt
        o('0,52', '0.52', 'Cách này tính cả mặt 4 chấm. “Lớn hơn 4” có gồm 4 không?', 'This includes the face with 4 dots. Does “more than 4” include 4?'),   // lỗi: 26/50
        o('0,2', '0.2', 'Cách này mới tính mặt 6 chấm. Còn mặt nào có số chấm lớn hơn 4 nữa?', 'This only counts the face with 6 dots. Which other face has more than 4?'),   // lỗi: 10/50
        o('0,32', '0.32', 'Có 6 + 10 = 16 lần trong 50 lần.', 'There are 6 + 10 = 16 times out of 50.', true)
      ], 'Số chấm lớn hơn 4 là 5 hoặc 6 chấm: 6 + 10 = 16 lần. Xác suất thực nghiệm là 16 : 50 = 0,32.', 'More than 4 dots means 5 or 6 dots: 6 + 10 = 16 times. The experimental probability is 16 : 50 = 0.32.', figDice),
      // q24 · nếu… thì… · 6/40 = 0,15; 6/50 = 0,12.
      q('q24', 'what-if', CH, 'Giả sử trong 40 ngày đầu, xe buýt đến trạm muộn 6 ngày. Trong 10 ngày tiếp theo, ngày nào xe cũng đến đúng giờ. So với 40 ngày đầu, xác suất thực nghiệm “xe đến muộn” tính cho cả 50 ngày thay đổi thế nào?', 'Suppose a bus is late on 6 of the first 40 days. On the next 10 days it is always on time. Compared with the first 40 days, how does the experimental probability of “the bus is late” change over all 50 days?', [
        o('Vẫn là 0,15', 'It stays at 0.15', 'Số ngày muộn không đổi, nhưng tổng số ngày có đổi không?', 'The number of late days has not changed, but has the total number of days?'),   // lỗi: quên cập nhật n
        o('Giảm từ 0,15 xuống 0,05', 'It falls from 0.15 to 0.05', 'Cách này lấy 0,15 trừ 0,10. Con tính lại tỉ số từ số ngày muộn và tổng số ngày.', 'This takes 0.10 from 0.15. Work out the ratio again from the late days and all the days.'),   // lỗi: trừ 10 ngày thành 0,10
        o('Giảm từ 0,15 xuống 0,12', 'It falls from 0.15 to 0.12', 'Trước là 6 : 40, sau là 6 : 50.', 'It was 6 : 40 and is now 6 : 50.', true),
        o('Tăng từ 0,15 lên 0,32', 'It rises from 0.15 to 0.32', 'Cách này cộng 10 ngày mới vào số ngày muộn. Mười ngày ấy xe có đến muộn không?', 'This adds the 10 new days to the late days. Was the bus late on those days?')   // lỗi: (6 + 10)/50
      ], '40 ngày đầu: 6 : 40 = 0,15. Cả 50 ngày: số ngày muộn vẫn là 6, nên 6 : 50 = 0,12. Xác suất thực nghiệm giảm.', 'First 40 days: 6 : 40 = 0.15. All 50 days: still 6 late days, so 6 : 50 = 0.12. The experimental probability falls.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · −1 + 3/2 = 1/2; 420; 350; 350/1 200 = 7/24
    { id: 'tl1', points: 1, review: PC,
      prompt: { vi: '**Bài 1** (1 điểm).\na) Tính 2,5 · (−0,4) + 3/4 : 1/2.\nb) Giả sử khuôn viên trường rộng 1 200 m². Đất trồng cây chiếm 35% khuôn viên. Diện tích sân bóng bằng 5/6 diện tích đất trồng cây. Tính diện tích đất trồng cây và diện tích sân bóng.\nc) Tính tỉ số giữa diện tích sân bóng và diện tích cả khuôn viên, viết dưới dạng phân số tối giản.',
        en: '**Problem 1** (1 point).\na) Work out 2.5 · (−0.4) + 3/4 : 1/2.\nb) Suppose the school grounds cover 1 200 m². Trees take up 35% of the grounds. The area of the football pitch is 5/6 of the area for trees. Find the area for trees and the area of the pitch.\nc) Find the ratio of the pitch area to the area of the whole grounds, as a fraction in lowest terms.' },
      solution: { vi: '• a) 2,5 · (−0,4) + 3/4 : 1/2 = −1 + 3/4 · 2 = −1 + 3/2 = 1/2 (0,25 điểm)\n• b) Đất trồng cây: 1 200 · 35/100 = 420 (m²) (0,25 điểm)\n• Sân bóng: 420 · 5/6 = 350 (m²) (0,25 điểm)\n• c) Tỉ số: 350/1 200 = 7/24 (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng một hoặc hai câu, hoặc chưa rút gọn ở câu c, là **Đúng một phần**; chưa đúng câu nào là **Chưa đúng**.',
        en: '• a) 2.5 · (−0.4) + 3/4 : 1/2 = −1 + 3/4 · 2 = −1 + 3/2 = 1/2 (0.25 pts)\n• b) Trees: 1 200 · 35/100 = 420 (m²) (0.25 pts)\n• Pitch: 420 · 5/6 = 350 (m²) (0.25 pts)\n• c) Ratio: 350/1 200 = 7/24 (0.25 pts)\n• Mark yourself: all three parts right is **All right**; one or two parts right, or part c not simplified, is **Partly right**; no part right is **Not yet right**.' } },
    // tl2 · 180 − 110 = 70; 110 − 45 = 65; 180 − 45 = 135 tù
    { id: 'tl2', points: 1, review: AN, figure: figTurn,
      prompt: { vi: '**Bài 2** (1 điểm). Trong hình, O nằm trên đường thẳng xy. Tia Om nằm giữa hai tia Ox và Ot. Biết góc xOt = 110°, góc xOm = 45°.\na) Kể tên hai tia đối nhau gốc O.\nb) Tính góc tOy.\nc) Tính góc mOt.\nd) Tính góc mOy. Đó là góc nhọn, góc vuông hay góc tù?',
        en: '**Problem 2** (1 point). In the picture, O is on line xy. Ray Om is between rays Ox and Ot. Angle xOt = 110° and angle xOm = 45°.\na) Name two opposite rays starting at O.\nb) Find angle tOy.\nc) Find angle mOt.\nd) Find angle mOy. Is it acute, right or obtuse?' },
      solution: { vi: '• a) Hai tia Ox và Oy đối nhau (0,25 điểm)\n• b) Góc xOy là góc bẹt, bằng 180°. Góc tOy = 180° − 110° = 70° (0,25 điểm)\n• c) Tia Om nằm giữa Ox và Ot nên góc mOt = 110° − 45° = 65° (0,25 điểm)\n• d) Góc mOy = 180° − 45° = 135°. Vì 90° < 135° < 180° nên đây là góc tù (0,25 điểm)\n• Tự chấm: đủ bốn câu là **Đúng hết**; đúng hai hoặc ba câu là **Đúng một phần**; chưa dùng được góc bẹt xOy là **Chưa đúng**. Câu d con cộng 65° + 70° = 135° cũng đúng.',
        en: '• a) Rays Ox and Oy are opposite (0.25 pts)\n• b) Angle xOy is a straight angle, 180°. Angle tOy = 180° − 110° = 70° (0.25 pts)\n• c) Ray Om is between Ox and Ot, so angle mOt = 110° − 45° = 65° (0.25 pts)\n• d) Angle mOy = 180° − 45° = 135°. Since 90° < 135° < 180°, it is obtuse (0.25 pts)\n• Mark yourself: all four parts is **All right**; two or three parts right is **Partly right**; the straight angle xOy not used is **Not yet right**. In part d, adding 65° + 70° = 135° is also right.' } },
    // tl3 · 24 − 15 = 9; 60; 21/60 = 35%; không chắc chắn
    { id: 'tl3', points: 1, review: CH, figure: figPets,
      prompt: { vi: '**Bài 3** (1 điểm). Giả sử một phần mềm học từ vựng, mỗi lần bấm nút thì hiện ngẫu nhiên hình một con vật. Nga bấm nhiều lần rồi vẽ biểu đồ dưới đây.\na) Hình nào hiện nhiều lần nhất, hơn hình hiện ít lần nhất bao nhiêu lần?\nb) Nga đã bấm nút tất cả bao nhiêu lần?\nc) Tính xác suất thực nghiệm của sự kiện “hiện hình con thỏ”, viết kết quả dưới dạng phần trăm.\nd) Nga nói: “Phần mềm chắc chắn chỉ có ba hình này.” Nga nói có đúng không? Vì sao?',
        en: '**Problem 3** (1 point). Suppose a vocabulary app shows a random animal picture each time a button is pressed. Nga presses it many times and draws the chart below.\na) Which picture appears most often, and how many more times than the one that appears least?\nb) How many times does Nga press the button in all?\nc) Find the experimental probability of the event “the rabbit appears”, as a percentage.\nd) Nga says, “The app certainly has only these three pictures.” Is this right? Why?' },
      solution: { vi: '• a) Đọc biểu đồ: mèo 24 lần, cá 15 lần, thỏ 21 lần. Mèo hiện nhiều nhất, hơn cá 24 − 15 = 9 (lần) (0,25 điểm)\n• b) Số lần bấm: 24 + 15 + 21 = 60 (lần) (0,25 điểm)\n• c) Xác suất thực nghiệm: 21/60 = 0,35 = 35% (0,25 điểm)\n• d) Nga nói chưa đúng. Có thể còn hình khác mà trong 60 lần này chưa hiện ra (0,25 điểm)\n• Tự chấm: đủ bốn câu, câu d có nêu lí do, là **Đúng hết**; đúng hai hoặc ba câu là **Đúng một phần**; đọc sai số liệu trên biểu đồ nên các câu a, b, c đều sai là **Chưa đúng**.',
        en: '• a) From the chart: cat 24 times, fish 15 times, rabbit 21 times. The cat appears most, 24 − 15 = 9 times more than the fish (0.25 pts)\n• b) Presses: 24 + 15 + 21 = 60 (0.25 pts)\n• c) Experimental probability: 21/60 = 0.35 = 35% (0.25 pts)\n• d) Nga is not right. There may be other pictures that did not appear in these 60 presses (0.25 pts)\n• Mark yourself: all four parts, with a reason in d, is **All right**; two or three parts right is **Partly right**; the chart misread so that a, b and c are all wrong is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan6-hk2', course: 'toan6', grade: 6, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Toán 6', en: 'End-of-year review · Grade 6 maths' },
    scope: { vi: 'Cả học kỳ 2: Chương VI–IX (Bài 23–43)', en: 'All of semester 2: Chapters VI–IX (Lessons 23–43)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
