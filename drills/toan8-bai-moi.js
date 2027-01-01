/* Luyện kĩ năng Toán 8, bốn bài mới (lãi kép, biểu đồ khí hậu, hình chóp tam giác đều, trung tuyến ứng với cạnh huyền):
 * 8 kĩ năng, mỗi kĩ năng 3 câu (de1, de2, de3), 24 câu, 2 bộ.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan8-hinh-xac-suat.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Số liệu, tình huống tự soạn, không lấy của SGK và không trùng câu trong bài. Lãi suất và số liệu khí hậu đều là số giả sử.
 * Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ, không ghi đáp số. Chữ "tháng" có bản vi và en (g.bi-svg); còn lại là số, đơn vị, tên điểm.
 * Kiểm: tests/drills-toan8-bai-moi.test.js (tính lại đáp số, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', GOLD = '#fde68a', GRID = '#cbd5e1', BAR = '#93c5fd';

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
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có đường chân tại P. */
  function text(P, s, opt) {
    opt = opt || {};
    return '<text' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (opt.color || INK) + '">' + s + '</text>';
  }
  /** Nhãn hai thứ tiếng: dòng tiếng Anh nằm ngay dưới dòng tiếng Việt. */
  function bi(P, vi, en) { return '<g class="bi-svg">' + text(P, vi, { cls: 'vi', color: SOFT }) + text([P[0], P[1] + 22], en, { cls: 'en', color: SOFT }) + '</g>'; }
  function poly(pts, fill) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + BAR + '" stroke="' + BLUE + '" stroke-width="2"/>'; }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="4" fill="' + (color || INK) + '"/>'; }
  function mid(A, B) { return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }
  /** Điểm cách P một đoạn r, theo góc deg (độ, ngược chiều kim đồng hồ từ hướng sang phải). */
  function at(P, r, deg) { var a = deg * Math.PI / 180; return [P[0] + r * Math.cos(a), P[1] - r * Math.sin(a)]; }
  /** Vạch đánh dấu các đoạn bằng nhau, ở giữa đoạn AB. */
  function tick(A, B) {
    var m = mid(A, B), L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [-(B[1] - A[1]) / L * 7, (B[0] - A[0]) / L * 7];
    return line([m[0] - u[0], m[1] - u[1]], [m[0] + u[0], m[1] + u[1]], { color: RED, w: 2.5 });
  }
  /** Cung đánh dấu góc tại P, từ hướng a0 đến hướng a1 (độ, a0 < a1). */
  function arc(P, r, a0, a1, color) {
    var A = at(P, r, a0), B = at(P, r, a1);
    return '<path d="M' + f(A[0]) + ' ' + f(A[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(B[0]) + ' ' + f(B[1]) + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="2.5"/>';
  }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q) {
    function u(T) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [(T[0] - V[0]) / L * 13, (T[1] - V[1]) / L * 13]; }
    var a = u(P), b = u(Q);
    return '<path d="M' + f(V[0] + a[0]) + ' ' + f(V[1] + a[1]) + ' L' + f(V[0] + a[0] + b[0]) + ' ' + f(V[1] + a[1] + b[1]) + ' L' + f(V[0] + b[0]) + ' ' + f(V[1] + b[1]) +
      '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  /** Biểu đồ kết hợp: cột mưa theo trục trái, đường nhiệt độ theo trục phải; hai trục chung các vạch ngang, cách nhau `step` đơn vị hình. */
  function combo(months, rain, temp, L, R, step) {
    var x0 = 58, x1 = 342, top = 48, n = L.length - 1, y0 = top + n * step, slot = (x1 - x0) / months.length, s = '', pts = [], i;
    for (i = 0; i <= n; i++) {
      s += line([x0, y0 - i * step], [x1, y0 - i * step], { color: GRID, w: 1.5 }) + text([50, y0 - i * step + 7], L[i], { anchor: 'end', color: BLUE }) + text([350, y0 - i * step + 7], R[i], { anchor: 'start', color: RED });
    }
    months.forEach(function (m, k) {
      var x = x0 + (k + 0.5) * slot, h = (rain[k] - L[0]) / (L[1] - L[0]) * step;
      s += rect(x - 13, y0 - h, 26, h) + text([x, y0 + 26], m);
      pts.push([x, y0 - (temp[k] - R[0]) / (R[1] - R[0]) * step]);
    });
    pts.forEach(function (P, k) { if (k) s += line(pts[k - 1], P, { color: RED }); });
    s += pts.map(function (P) { return dot(P, RED); }).join('');
    s += line([x0, top], [x0, y0], { w: 2 }) + line([x1, top], [x1, y0], { w: 2 }) + line([x0, y0], [x1, y0], { w: 2 });
    return { h: y0 + 86, s: s + text([32, 24], 'mm', { color: BLUE }) + text([366, 24], '°C', { color: RED }) + bi([200, y0 + 52], 'tháng', 'month') };
  }

  /** Hình chóp tam giác đều cạnh đáy a, chiều cao h (đơn vị hình), chiếu song song từ toạ độ thật, mắt nhìn chếch xuống 24°. Cạnh AC khuất. */
  function pyramid(a, h, cx, cy) {
    var e = 24 * Math.PI / 180, R = a / Math.sqrt(3), P = {};
    function put(x, y, z) { return [cx + x, cy - z * Math.cos(e) - y * Math.sin(e)]; }
    [['A', 130], ['B', 250], ['C', 10]].forEach(function (v) { var g = v[1] * Math.PI / 180; P[v[0]] = put(R * Math.cos(g), R * Math.sin(g), 0); });
    P.S = put(0, 0, h); P.O = put(0, 0, 0); P.M = mid(P.B, P.C);
    P.draw = poly([P.S, P.A, P.B], FILL) + poly([P.S, P.B, P.C], '#bae6fd') + line(P.A, P.C, { dash: true, w: 2, color: SOFT });
    return P;
  }

  var FIG = {};
  (function () {
    /* Bóng thả từ 250 cm, mỗi lần nảy còn 60%: 0,6 đơn vị hình cho 1 cm. */
    var y = 195, u = 0.6, H = [250, 150, 90, 54], X = [70, 160, 250, 340], s = '', d = 'M70 45 Q115 45 115 195';
    [1, 2, 3].forEach(function (i) { d += ' Q' + X[i] + ' ' + f(y - 2 * H[i] * u) + ' ' + (X[i] + 45) + ' ' + y; });
    s += '<path d="' + d + '" fill="none" stroke="' + SOFT + '" stroke-width="2" stroke-dasharray="4 5"/>';
    X.forEach(function (x, i) { s += line([x, y], [x, y - H[i] * u], { color: BLUE, w: 2.5 }) + '<circle cx="' + x + '" cy="' + f(y - H[i] * u) + '" r="7" fill="#f97316"/>'; });
    s += line([20, y], [390, y], { w: 4 }) + text([62, 130], '250', { anchor: 'end' }) + text([62, 154], 'cm', { anchor: 'end' });
    s += text([160, y + 26], '1') + text([250, y + 26], '2') + text([340, y + 26], '3') + text([340, y - 54 * u - 16], '?', { color: RED });
    FIG['m8-ci-growth-de1'] = svg(235, s, 'Quả bóng thả từ độ cao 250 cm. Ba lần nảy đánh số 1, 2, 3, lần sau thấp hơn lần trước. Độ cao lần nảy thứ ba ghi dấu hỏi.',
      'A ball is dropped from 250 cm. Three bounces are numbered 1, 2, 3, each lower than the one before. The height of the third bounce has a question mark.');
  })();
  (function () {
    var c = combo([4, 5, 6, 7, 8, 9], [90, 150, 210, 240, 180, 120], [27, 30, 32, 31, 29, 27], [0, 60, 120, 180, 240], [0, 10, 20, 30, 40], 40);
    FIG['m8-cc-read-de1'] = svg(c.h, c.s, 'Biểu đồ kết hợp từ tháng 4 đến tháng 9. Cột xanh là lượng mưa, trục trái từ 0 đến 240 mm. Đường đỏ là nhiệt độ, trục phải từ 0 đến 40 °C.',
      'Combined chart for months 4 to 9. Blue bars show rainfall, left axis from 0 to 240 mm. The red line shows temperature, right axis from 0 to 40 °C.');
  })();
  (function () {
    /* Hai trục cùng cao 150 đơn vị hình: A mỗi khoảng 20 mm, B mỗi khoảng 80 mm. */
    var y0 = 208, s = '';
    [['A', 48, 20, [60, 80, 40]], ['B', 252, 80, [240, 160, 320]]].forEach(function (p) {
      var x0 = p[1], x1 = x0 + 138, i;
      for (i = 0; i <= 5; i++) s += line([x0, y0 - 30 * i], [x1, y0 - 30 * i], { color: GRID, w: 1.5 }) + text([x0 - 7, y0 - 30 * i + 7], p[2] * i, { anchor: 'end', color: BLUE });
      p[3].forEach(function (v, k) { var h = v / p[2] * 30, x = x0 + 46 * k + 23; s += rect(x - 13, y0 - h, 26, h) + text([x, y0 + 26], 6 + k); });
      s += line([x0, 58], [x0, y0], { w: 2 }) + line([x0, y0], [x1, y0], { w: 2 }) + text([x0 - 6, 28], 'mm', { color: BLUE }) + text([x0 + 69, 28], p[0]);
    });
    s += bi([200, y0 + 52], 'tháng', 'month');
    FIG['m8-cc-read-de2'] = svg(294, s, 'Hai biểu đồ cột có khung cao bằng nhau, các cột cao thấp khác nhau, ghi lượng mưa tháng 6, 7, 8 ở nơi A và nơi B. Trục của A từ 0 đến 100 mm, trục của B từ 0 đến 400 mm.',
      'Two bar charts with frames of equal height and bars of different heights, showing the rainfall of months 6, 7 and 8 in places A and B. The axis of A runs from 0 to 100 mm, the axis of B from 0 to 400 mm.');
  })();
  (function () {
    var c = combo([1, 2, 3, 4, 5, 6], [25, 25, 50, 75, 125, 150], [24, 25, 26, 28, 30, 32], [0, 50, 100, 150], [20, 24, 28, 32], 48);
    FIG['m8-cc-read-de3'] = svg(c.h, c.s, 'Biểu đồ kết hợp từ tháng 1 đến tháng 6. Cột xanh là lượng mưa, đường đỏ là nhiệt độ. Trục trái ghi 0, 50, 100, 150 mm; trục phải ghi 20, 24, 28, 32 °C.',
      'Combined chart for months 1 to 6. Blue bars show rainfall and the red line shows temperature. The left axis is marked 0, 50, 100, 150 mm and the right axis 20, 24, 28, 32 °C.');
  })();
  (function () {
    var X = [130, 200, 270, 340], s = '', c = 'fill="none" stroke="' + INK + '" stroke-width="2"';
    s += '<rect x="20" y="12" width="360" height="156" rx="8" ' + c + '/>' + line([20, 68], [380, 68], { w: 2 }) + line([20, 118], [380, 118], { w: 1.5, color: GRID }) + line([95, 12], [95, 168], { w: 2 });
    s += bi([57, 36], 'tháng', 'month');
    [[1, 14, 23], [4, 24, 26], [7, 34, 29], [10, 24, 26]].forEach(function (r, i) { s += text([X[i], 47], r[0], { color: SOFT }) + text([X[i], 100], r[1]) + text([X[i], 150], r[2]); });
    s += text([57, 100], 'P', { color: RED }) + text([57, 150], 'Q', { color: BLUE });
    FIG['m8-cc-decide-de1'] = svg(180, s, 'Bảng nhiệt độ theo độ C ở các tháng 1, 4, 7, 10. Nơi P: 14, 24, 34, 24. Nơi Q: 23, 26, 29, 26.', 'Table of temperatures in °C for months 1, 4, 7 and 10. Place P: 14, 24, 34, 24. Place Q: 23, 26, 29, 26.');
  })();
  (function () {
    var y0 = 185, s = '';
    [20, 45, 65, 90].forEach(function (v, k) { var x = 100 + 70 * k, h = v * 1.5; s += rect(x - 20, y0 - h, 40, h) + text([x, y0 - h - 9], v, { color: BLUE }) + text([x, y0 + 26], 3 + k); });
    s += line([50, y0], [360, y0]) + text([48, 34], 'mm', { color: BLUE }) + bi([205, y0 + 52], 'tháng', 'month');
    FIG['m8-cc-decide-de3'] = svg(270, s, 'Biểu đồ cột lượng mưa: tháng 3 là 20 mm, tháng 4 là 45 mm, tháng 5 là 65 mm, tháng 6 là 90 mm.', 'Bar chart of rainfall: month 3 has 20 mm, month 4 has 45 mm, month 5 has 65 mm and month 6 has 90 mm.');
  })();
  (function () {
    /* Đáy đều cạnh 5, cạnh bên 8: 19 đơn vị hình cho 1 cm. */
    var u = 19, r = 5 * Math.sqrt(3) / 6, d = Math.sqrt(64 - 6.25), O = [200, 106];
    var c = [90, 210, 330].map(function (g) { return at(O, 2 * r * u, g); }), t = [150, 270, 30].map(function (g) { return at(O, (r + d) * u, g); });
    var s = [0, 1, 2].map(function (i) { return poly([c[i], c[(i + 1) % 3], t[i]], FILL); }).join('') + poly(c, GOLD);
    s += text([200, c[1][1] - 8], '5 cm') + text([mid(c[2], t[1])[0] + 10, mid(c[2], t[1])[1] + 14], '8 cm', { anchor: 'start', color: BLUE });
    FIG['m8-tp-net-de1'] = svg(292, s, 'Tấm bìa gồm một tam giác đều màu vàng cạnh 5 cm ở giữa và ba tam giác cân màu xanh gắn vào ba cạnh của nó, cạnh bên 8 cm.',
      'A card with a yellow equilateral triangle of side 5 cm in the middle and three blue isosceles triangles on its sides, with equal sides of 8 cm.');
  })();
  (function () {
    /* AM = 24 nên cạnh đáy là 48/√3; SO = 15: 9 đơn vị hình cho 1 cm. */
    var u = 9, P = pyramid(48 / Math.sqrt(3) * u, 15 * u, 180, 175), s = P.draw;
    s += line(P.A, P.M, { dash: true, w: 2, color: SOFT }) + line(P.S, P.O, { dash: true, w: 2.5, color: RED }) + line(P.S, P.M, { color: BLUE }) + right(P.O, P.S, P.M) + dot(P.O, RED) + dot(P.M, BLUE);
    s += text([P.S[0], P.S[1] - 12], 'S') + text([P.A[0] - 14, P.A[1] + 4], 'A') + text([P.B[0] - 6, P.B[1] + 26], 'B') + text([P.C[0] + 14, P.C[1] + 8], 'C') + text([P.M[0] + 8, P.M[1] + 26], 'M') + text([P.O[0] - 15, P.O[1] + 21], 'O');
    s += text([mid(P.S, P.M)[0] + 16, mid(P.S, P.M)[1] + 4], '?', { color: RED });
    FIG['m8-tp-net-de2'] = svg(270, s, 'Hình chóp tam giác đều S.ABC, cạnh khuất vẽ nét đứt. M là trung điểm của BC, O nằm trên AM, SO vuông góc với mặt đáy. Đoạn SM ghi dấu hỏi.',
      'Regular triangular pyramid S.ABC with hidden lines dashed. M is the midpoint of BC, O lies on AM and SO is perpendicular to the base. Segment SM has a question mark.');
  })();
  (function () {
    /* Đáy rộng 9 m² nên cạnh đáy là √(36/√3) ≈ 4,56 m; cao 3 m: 48 đơn vị hình cho 1 m. */
    var u = 48, P = pyramid(Math.sqrt(36 / Math.sqrt(3)) * u, 3 * u, 195, 172), s = P.draw + line(P.S, P.O, { dash: true, w: 2.5, color: RED }) + dot(P.O, RED);
    s += text([P.O[0] + 10, P.O[1] - 45], '3 m', { anchor: 'start', color: RED });
    FIG['m8-tp-measure-de2'] = svg(232, s, 'Chiếc lều hình chóp tam giác đều, cạnh khuất vẽ nét đứt. Đoạn thẳng đứng từ đỉnh xuống mặt sàn ghi 3 m.', 'A tent shaped like a regular triangular pyramid with the hidden edge dashed. The vertical segment from the top to the floor is marked 3 m.');
  })();
  (function () {
    /* DE = 24, DF = 70: 4 đơn vị hình cho 1 cm. */
    var D = [82, 136], E = [82, 40], F = [362, 136], I = mid(E, F), s = poly([D, E, F], FILL) + line(D, I, { color: BLUE }) + right(D, E, F) + tick(E, I) + tick(I, F) + dot(I);
    s += text([66, 156], 'D') + text([82, 28], 'E') + text([380, 146], 'F') + text([I[0] + 6, I[1] - 12], 'I') + text([72, 95], '24 cm', { anchor: 'end' }) + text([222, 164], '70 cm') + text([176, 129], '?', { color: RED });
    FIG['m8-hm-forward-de1'] = svg(180, s, 'Tam giác DEF vuông tại D, DE = 24 cm, DF = 70 cm. I là trung điểm của EF, đoạn DI ghi dấu hỏi.', 'Triangle DEF with a right angle at D, DE = 24 cm and DF = 70 cm. I is the midpoint of EF and segment DI has a question mark.');
  })();
  (function () {
    /* Góc PNQ = 64°, NP = NQ = NR = 145. */
    var N = [200, 170], Q = [55, 170], R = [345, 170], P = at(N, 145, 116), s = poly([P, Q, R], FILL) + line(P, N, { color: BLUE }) + right(P, Q, R) + tick(Q, N) + tick(N, R) + arc(N, 30, 116, 180) + arc(R, 42, 148, 180, RED) + dot(N);
    s += text([P[0], P[1] - 12], 'P') + text([39, 188], 'Q') + text([362, 188], 'R') + text([200, 198], 'N') + text([153, 146], '64°', { color: BLUE }) + text([290, 162], '?', { color: RED });
    FIG['m8-hm-forward-de2'] = svg(212, s, 'Tam giác PQR vuông tại P, N là trung điểm của QR. Góc PNQ ghi 64°, góc R ghi dấu hỏi.', 'Triangle PQR with a right angle at P and N the midpoint of QR. Angle PNQ is marked 64° and angle R has a question mark.');
  })();
  (function () {
    /* BC = 26, AB = 10 nên hình chiếu của AB trên BC là 100/26, đường cao là 240/26: 12 đơn vị hình cho 1 m. */
    var u = 12, B = [60, 156], C = [372, 156], A = [60 + 100 / 26 * u, 156 - 240 / 26 * u], M = mid(B, C), s = poly([A, B, C], '#dcfce7') + line(A, M, { color: BLUE }) + right(A, B, C) + tick(B, M) + tick(M, C) + dot(M);
    s += text([A[0], A[1] - 12], 'A') + text([44, 174], 'B') + text([387, 174], 'C') + text([216, 184], 'M') + text([72, 98], '10 m', { anchor: 'end' });
    s += line([64, 200], [176, 200], { w: 2, color: SOFT }) + line([256, 200], [368, 200], { w: 2, color: SOFT }) + line([60, 193], [60, 207], { w: 2, color: SOFT }) + line([372, 193], [372, 207], { w: 2, color: SOFT }) + text([216, 207], '26 m');
    FIG['m8-hm-forward-de3'] = svg(220, s, 'Khu vườn hình tam giác ABC vuông tại A, AB = 10 m, BC = 26 m. M là trung điểm của BC, có lối đi thẳng AM.', 'A garden shaped like triangle ABC with a right angle at A, AB = 10 m and BC = 26 m. M is the midpoint of BC and AM is a straight path.');
  })();
  (function () {
    /* Ba cọc cách M đều 130 đơn vị hình (3 m); M nằm trong tam giác nên hình này là tam giác nhọn. */
    var M = [200, 165], A = at(M, 130, 100), B = at(M, 130, 212), C = at(M, 130, 332), s = poly([A, B, C], FILL);
    [A, B, C].forEach(function (P) { s += line(M, P, { color: BLUE, dash: true, w: 2.5 }) + tick(M, P) + dot(P); });
    s += dot(M, RED) + text([A[0], A[1] - 12], 'A') + text([B[0] - 14, B[1] + 14], 'B') + text([C[0] + 14, C[1] + 14], 'C') + text([200, 193], 'M', { color: RED });
    s += text([205, 149], '3 m', { anchor: 'start', color: BLUE });
    FIG['m8-hm-converse-de2'] = svg(258, s, 'Cọc M và ba cọc A, B, C nối thành tam giác. Đoạn MA ghi 3 m, ba đoạn MA, MB, MC có cùng dấu bằng nhau.', 'Post M and three posts A, B, C joined into a triangle. MA is marked 3 m, and MA, MB, MC carry the same equal mark.');
  })();
  (function () {
    /* Góc B = 38°, MA = MB = MC = 145. */
    var M = [200, 178], B = [55, 178], C = [345, 178], A = at(M, 145, 76), s = poly([A, B, C], FILL) + line(A, M, { color: BLUE }) + tick(B, M) + tick(M, C) + tick(A, M) + arc(B, 38, 0, 38) + arc(C, 30, 128, 180, RED) + dot(M);
    s += text([A[0], A[1] - 12], 'A') + text([39, 196], 'B') + text([362, 196], 'C') + text([200, 206], 'M') + text([110, 169], '38°', { color: BLUE }) + text([304, 168], '?', { color: RED });
    FIG['m8-hm-converse-de3'] = svg(220, s, 'Tam giác ABC, M nằm trên cạnh BC. Ba đoạn MA, MB, MC có cùng dấu bằng nhau. Góc B ghi 38°, góc C ghi dấu hỏi.', 'Triangle ABC with M on side BC. Segments MA, MB and MC carry the same equal mark. Angle B is marked 38° and angle C has a question mark.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 3 câu, đi từ hiểu ý chính đến dùng ý đó vào tình huống mới. Mọi lãi suất và số liệu khí hậu ở đây đều là số giả sử.',
    en: 'Three questions per skill, from the main idea to using it in a new situation. Every interest rate and climate figure here is made up.' };
  var GOAL2 = { vi: 'Mỗi kĩ năng có 3 câu, đi từ hiểu ý chính đến dùng ý đó vào tình huống mới.', en: 'Three questions per skill, from the main idea to using it in a new situation.' };
  var CI = 'm8-compound-interest', CC = 'm8-climate-charts', TP = 'm8-triangular-pyramid', HM = 'm8-hypotenuse-median';

  KL.toan8BaiMoiDrills = [
    { id: 'toan8-lai-kep-khi-hau', title: { vi: 'Toán 8 · Lãi kép và biểu đồ khí hậu', en: 'Maths 8 · Compound interest and climate charts' }, goal: GOAL,
      reviews: [CI, CC],
      levels: [
        { key: 'm8-ci-formula', title: { vi: 'Lập phép tính lãi kép theo kì hạn', en: 'Setting up compound interest for each term' }, count: 3 },
        { key: 'm8-ci-growth', title: { vi: 'Dùng phép tăng, giảm đều theo phần trăm', en: 'Using steady percentage growth and decay' }, count: 3 },
        { key: 'm8-cc-read', title: { vi: 'Đọc biểu đồ có hai trục và đổi thang', en: 'Reading charts with two axes and different scales' }, count: 3 },
        { key: 'm8-cc-decide', title: { vi: 'Dùng số liệu khí hậu để so sánh và quyết định', en: 'Using climate data to compare and decide' }, count: 3 }],
      questions: [
        q('m8-ci-formula-de1', 'explain', 'm8-ci-formula', CI,
          'Giả sử một sổ tiết kiệm có kì hạn 3 tháng, lãi nhập vốn sau mỗi kì. Cả vốn lẫn lãi lúc cuối là 60 · 1,015⁸ (triệu đồng). Sổ này có lãi suất bao nhiêu và gửi bao lâu?',
          'Suppose a savings account has a 3-month term and interest joins the principal after each term. Principal and interest at the end come to 60 · 1.015⁸ (million dong). What is the yearly rate, and how long is the money kept in?',
          [
            o('1,5%/năm, gửi trong 8 năm', '1.5% a year, for 8 years', 'Số 1,015 và số mũ 8 đều tính theo kì 3 tháng. Con đổi cả hai sang năm.', 'Both 1.015 and the exponent 8 go with 3-month terms. Change both of them to years.'), // lỗi: coi mỗi kì là một năm
            o('6%/năm, gửi trong 8 năm', '6% a year, for 8 years', 'Lãi suất đã đổi sang năm, nhưng số mũ 8 là số kì. Con xem 8 kì, mỗi kì 3 tháng, dài bao lâu.', 'The rate is now yearly, but the exponent 8 counts terms. See how long 8 terms of 3 months last.'), // lỗi: chỉ đổi lãi suất
            o('1,5%/năm, gửi trong 2 năm', '1.5% a year, for 2 years', 'Thời gian đã đổi đúng, nhưng 1,5% mới là lãi suất của một kì. Con xem một năm có mấy kì.', 'The time is converted, but 1.5% is the rate for one term. See how many terms a year has.'), // lỗi: chỉ đổi thời gian
            o('6%/năm, gửi trong 2 năm', '6% a year, for 2 years', 'Một năm có 4 kì, nên lãi suất năm là 4 · 1,5% = 6%, còn 8 kì là 2 năm.', 'A year has 4 terms, so the yearly rate is 4 · 1.5% = 6%, and 8 terms make 2 years.', true)
          ],
          'Mỗi kì số tiền nhân với 1,015, tức là lãi 1,5% một kì. Một năm có 12 : 3 = 4 kì nên lãi suất là 6%/năm. Số mũ 8 cho biết có 8 kì, tức 8 : 4 = 2 năm.',
          'Each term multiplies the money by 1.015, which is 1.5% per term. A year has 12 ÷ 3 = 4 terms, so the rate is 6% a year. The exponent 8 means 8 terms, or 8 ÷ 4 = 2 years.'),
        q('m8-ci-formula-de2', 'compute', 'm8-ci-formula', CI,
          'Giả sử gửi 120 triệu đồng, lãi suất 5%/năm, kì hạn 6 tháng, lãi nhập vốn sau mỗi kì. Sau đúng 1 năm, riêng **tiền lãi** là bao nhiêu?',
          'Suppose 120 million dong is saved at 5% a year with a 6-month term, and interest joins the principal after each term. After exactly 1 year, how much is the **interest alone**?',
          [
            o('6 triệu đồng', '6 million dong', 'Đây là 5% của 120 triệu, tính như chỉ có một lần nhập lãi. Con tính riêng kì 1, rồi kì 2 trên vốn mới.', 'This is 5% of 120 million, as if interest were added only once. Work out term 1, then term 2 on the new principal.'), // lỗi: tính như lãi đơn
            o('12,3 triệu đồng', '12.3 million dong', 'Phép tính này cho mỗi kì 6 tháng lãi tới 5%. Con chia lãi suất năm cho số kì trong một năm trước.', 'This gives a full 5% to each 6-month term. First divide the yearly rate by the terms in a year.'), // lỗi: dùng 5% cho mỗi kì
            o('6,075 triệu đồng', '6.075 million dong', 'Mỗi kì lãi 2,5%, nên cuối năm có 120 · 1,025² = 126,075 triệu, trong đó tiền lãi là 6,075 triệu.', 'Each term pays 2.5%, so the year ends with 120 · 1.025² = 126.075 million, of which 6.075 million is interest.', true),
            o('126,075 triệu đồng', '126.075 million dong', 'Số này gồm cả vốn lẫn lãi. Con đọc lại xem đề hỏi phần nào.', 'This includes the principal as well. Check again which part the question asks for.') // lỗi: quên trừ vốn
          ],
          'Một năm có 2 kì, mỗi kì lãi 5% : 2 = 2,5%. Kì 1 được 3 triệu. Kì 2 tính trên 123 triệu nên được 3,075 triệu. Tổng tiền lãi là 6,075 triệu đồng.',
          'A year has 2 terms, each paying 5% ÷ 2 = 2.5%. Term 1 pays 3 million. Term 2 is worked out on 123 million and pays 3.075 million. The total interest is 6.075 million dong.'),
        q('m8-ci-formula-de3', 'explain', 'm8-ci-formula', CI,
          'Giả sử một tờ giấy ghi: gửi 90 triệu đồng, lãi suất 7,2%/năm, gửi 3 năm, lãi nhập vốn sau mỗi kì hạn. Cần biết thêm điều gì thì mới tính được số tiền cuối cùng?',
          'Suppose a note says: 90 million dong saved at 7.2% a year for 3 years, with interest joining the principal after each term. What else must you know to find the final amount?',
          [
            o('Tổng số tháng gửi tiền', 'The total number of months', 'Gửi 3 năm thì tính ngay được số tháng. Con xem trong công thức còn số nào chưa biết.', 'With 3 years you can already find the number of months. See which number in the formula is still unknown.'), // lỗi: hỏi điều đã suy ra được
            o('Mỗi kì hạn dài mấy tháng', 'The length of each term', 'Có kì hạn mới biết lãi suất của một kì và số lần nhập lãi trong 3 năm.', 'The term tells you the rate per term and how many times interest is added in 3 years.', true),
            o('Ngày bắt đầu gửi tiền', 'The day the saving starts', 'Bắt đầu ngày nào thì cũng gửi đủ 3 năm. Con thử viết phép tính xem số mũ là bao nhiêu.', 'Whatever the starting day, the money stays 3 years. Try writing the calculation and find the exponent.'), // lỗi: chọn thông tin không ảnh hưởng
            o('Không cần gì, vì đó là 90 · 1,072³', 'Nothing, as it is 90 · 1.072³', 'Phép tính này coi mỗi năm nhập lãi đúng một lần. Con tìm xem đề có nói như vậy không.', 'This assumes interest is added exactly once a year. Check whether the note says so.') // lỗi: mặc định kì hạn 12 tháng
          ],
          'Kì hạn 12 tháng thì tính 90 · 1,072³. Kì hạn 1 tháng thì mỗi kì lãi 0,6%, phải tính 90 · 1,006³⁶. Hai kết quả khác nhau, nên thiếu kì hạn thì chưa tính được.',
          'With a 12-month term it is 90 · 1.072³. With a 1-month term each term pays 0.6%, so it is 90 · 1.006³⁶. The results differ, so without the term you cannot find the amount.'),
        q('m8-ci-growth-de1', 'compute', 'm8-ci-growth', CI,
          'Giả sử thả một quả bóng từ độ cao 250 cm. Sau mỗi lần chạm đất, bóng nảy lên bằng 60% độ cao ngay trước đó. Lần nảy thứ ba cao bao nhiêu?',
          'Suppose a ball is dropped from a height of 250 cm. After each hit on the ground it bounces to 60% of the height just before. How high is the third bounce?',
          [
            o('54 cm', '54 cm', 'Ba lần nảy là ba lần nhân với 0,6, nên độ cao là 250 · 0,6³ = 54 cm.', 'Three bounces mean multiplying by 0.6 three times, so the height is 250 · 0.6³ = 54 cm.', true),
            o('16 cm', '16 cm', 'Phép tính 250 · 0,4³ dùng phần bị mất đi. Con xem sau mỗi lần nảy còn lại bao nhiêu phần trăm.', 'Working out 250 · 0.4³ uses the part that is lost. See what percentage is left after each bounce.'), // lỗi: nhân với phần giảm 40%
            o('90 cm', '90 cm', 'Số này mới nhân với 0,6 hai lần. Con đếm lại số lần nảy trên hình.', 'This multiplies by 0.6 only twice. Count the bounces in the picture again.'), // lỗi: tính độ cao lúc thả là lần 1
            o('32,4 cm', '32.4 cm', 'Số này nhân với 0,6 tới bốn lần. Độ cao 250 cm là lúc thả, chưa phải một lần nảy, con đếm lại.', 'This multiplies by 0.6 four times. The 250 cm is the drop, not a bounce, so count again.') // lỗi: nhân thừa một lần
          ],
          'Mỗi lần nảy, độ cao nhân với 0,6. Ta có 250 → 150 → 90 → 54, nên lần nảy thứ ba cao 54 cm. Độ cao giảm theo cùng một tỉ lệ, không giảm đều số xăng-ti-mét.',
          'Each bounce multiplies the height by 0.6: 250 → 150 → 90 → 54, so the third bounce is 54 cm high. The height falls by the same rate, not by the same number of centimetres.', FIG['m8-ci-growth-de1']),
        q('m8-ci-growth-de2', 'find-error', 'm8-ci-growth', CI,
          'Giả sử một trang web có 800 lượt xem mỗi ngày. Sau tuần 1, số này tăng 25%. Sau tuần 2, số mới lại giảm 25%. Vy nói: “Tăng rồi giảm cùng 25% nên lại về 800 lượt.” Vy nhầm ở đâu?',
          'Suppose a website has 800 views a day. After week 1 this number rises by 25%. After week 2 the new number falls by 25%. Vy says: “Up 25% and down 25% brings it back to 800.” What is her mistake?',
          [
            o('Hai lần 25% phải cộng lại thành 50%', 'The two 25% changes add up to 50%', 'Một lần tăng, một lần giảm thì không cộng vào nhau được. Con tính số lượt xem sau tuần 1 trước.', 'One change goes up and the other goes down, so they do not add up. Find the views after week 1 first.'), // lỗi: cộng hai phần trăm trái chiều
            o('Tuần 1 phải tính 25% trên 1 000 lượt', 'Week 1 should use 25% of 1,000 views', '1 000 là số lượt xem sau khi đã tăng. Con xem lúc bắt đầu tuần 1 trang web có bao nhiêu lượt.', '1,000 is the number after the rise. See how many views there were when week 1 started.'), // lỗi: lấy nhầm số gốc của tuần 1
            o('Tuần 2 phải tính 25% trên 1 000 lượt', 'Week 2 should use 25% of 1,000 views', 'Tuần 1 tăng 200 lượt, nhưng tuần 2 giảm 25% của 1 000, tức 250 lượt, nên chỉ còn 750.', 'Week 1 adds 200 views, but week 2 takes away 25% of 1,000, which is 250, leaving only 750.', true),
            o('Vy không nhầm, vì cùng là 25%', 'No mistake, as both are 25%', 'Cùng là 25% nhưng tính trên hai số khác nhau. Con viết ra số lượt xem đầu mỗi tuần.', 'Both are 25%, but of two different numbers. Write down the views at the start of each week.') // lỗi: cùng phần trăm thì cùng lượng
          ],
          'Sau tuần 1 có 800 · 1,25 = 1 000 lượt. Tuần 2 giảm 25% của 1 000 nên còn 1 000 · 0,75 = 750 lượt. Phần trăm luôn tính trên số ngay trước đó.',
          'After week 1 there are 800 · 1.25 = 1,000 views. Week 2 takes 25% of 1,000, leaving 1,000 · 0.75 = 750. Each percentage is taken of the number just before it.'),
        q('m8-ci-growth-de3', 'real-world', 'm8-ci-growth', CI,
          'Giả sử một trường thải ra 64 kg rác nhựa trong tháng này. Từ tháng sau, mỗi tháng lượng rác giảm 25% so với tháng trước. Sau ít nhất mấy tháng thì lượng rác trong tháng xuống dưới 20 kg?',
          'Suppose a school throws away 64 kg of plastic this month. From next month on, the amount falls each month by 25% of the month before. After at least how many months is the monthly amount below 20 kg?',
          [
            o('1 tháng', '1 month', 'Kết quả này giữ lại 25% lượng rác. Đề nói giảm 25%, con xem còn lại bao nhiêu phần trăm.', 'This keeps only 25% of the plastic. The amount falls by 25%, so see what percentage is left.'), // lỗi: nhân 0,25
            o('3 tháng', '3 months', 'Cách này tháng nào cũng bớt 16 kg. Từ tháng thứ hai, 25% phải tính trên lượng rác mới, con tính lại từng tháng.', 'This takes away 16 kg every month. From the second month on, the 25% is of the new amount, so redo it month by month.'), // lỗi: giảm đều 16 kg
            o('4 tháng', '4 months', 'Lúc đó vẫn còn 20,25 kg. Con so số này với mức đề yêu cầu.', 'There are still 20.25 kg then. Compare this with the level in the question.'), // lỗi: làm tròn 20,25 thành 20
            o('5 tháng', '5 months', 'Sau 4 tháng còn 20,25 kg, sau 5 tháng còn khoảng 15,2 kg, lần đầu dưới 20 kg.', 'After 4 months 20.25 kg are left, and after 5 months about 15.2 kg, the first amount below 20 kg.', true)
          ],
          'Giảm 25% thì còn 75%, nên mỗi tháng nhân với 0,75: 64 → 48 → 36 → 27 → 20,25 → khoảng 15,2. Phải sau 5 tháng lượng rác mới dưới 20 kg.',
          'Falling by 25% leaves 75%, so each month multiplies by 0.75: 64 → 48 → 36 → 27 → 20.25 → about 15.2. It takes 5 months to go below 20 kg.'),
        q('m8-cc-read-de1', 'explain', 'm8-cc-read', CC,
          'Giả sử biểu đồ ghi số liệu của một trạm khí tượng. Cột là lượng mưa, đường là nhiệt độ. Con đọc được gì ở **tháng 5**?',
          'Suppose the chart shows data from a weather station. Bars are rainfall and the line is temperature. What do you read for **month 5**?',
          [
            o('180 mm và 25 °C', '180 mm and 25 °C', 'Cách đọc này đổi chỗ hai trục. Con xem trục nào ghi mm rồi đi ngang từ đỉnh cột sang trục đó.', 'This swaps the two axes. Find the axis marked mm, then go across to it from the top of the bar.'), // lỗi: đọc đổi chỗ hai trục
            o('150 mm và 30 °C', '150 mm and 30 °C', 'Đỉnh cột nằm giữa vạch 120 và 180 mm, còn điểm nhiệt độ nằm đúng vạch 30 °C.', 'The top of the bar is halfway between 120 and 180 mm, and the point is exactly on the 30 °C line.', true),
            o('25 mm và 30 °C', '25 mm and 30 °C', 'Nhiệt độ đọc đúng, nhưng cột mưa đang đọc theo trục °C. Con đi từ đỉnh cột sang trục bên kia.', 'The temperature is right, but the bar was read on the °C axis. Go from its top to the other axis.'), // lỗi: đọc cả hai theo trục phải
            o('120 mm và 30 °C', '120 mm and 30 °C', 'Đỉnh cột cao hơn vạch 120 mm. Con xem nó nằm ở đâu giữa hai vạch liền nhau.', 'The top of the bar is above the 120 mm line. See where it lies between two neighbouring lines.') // lỗi: lấy vạch ngay dưới
          ],
          'Cột mưa đọc theo trục trái: đỉnh cột ở chính giữa 120 và 180, tức 150 mm. Đường nhiệt độ đọc theo trục phải: điểm tháng 5 ở vạch 30 °C.',
          'Read the bar on the left axis: its top is midway between 120 and 180, so 150 mm. Read the line on the right axis: the point for month 5 is on the 30 °C line.', FIG['m8-cc-read-de1']),
        q('m8-cc-read-de2', 'explain', 'm8-cc-read', CC,
          'Giả sử hai biểu đồ ghi lượng mưa ở nơi A và nơi B. Lượng mưa **tháng 7** ở hai nơi so với nhau thế nào?',
          'Suppose the two charts show the rainfall in places A and B. How does the rainfall of **month 7** compare?',
          [
            o('A mưa gấp 2 lần B', 'A has 2 times as much as B', 'Cột của A chỉ cao gấp đôi trên hình. Con đọc số mm ở mỗi trục rồi mới so.', 'The bar of A is only twice as tall in the picture. Read the mm on each axis before you compare.'), // lỗi: so chiều cao cột
            o('B mưa gấp 4 lần A', 'B has 4 times as much as A', 'Số 4 là tỉ số của hai thang trục, vì hai cột không cao bằng nhau. Con đọc riêng từng cột.', 'The 4 compares the two scales, but the bars are not equally tall. Read each bar separately.'), // lỗi: chỉ so thang
            o('B mưa gấp 2 lần A', 'B has 2 times as much as A', 'Cột của A là 80 mm, cột của B là 160 mm, nên B mưa gấp đôi A.', 'The bar of A shows 80 mm and the bar of B shows 160 mm, so B has twice as much.', true),
            o('Hai nơi mưa như nhau', 'Both have the same amount', 'Hai cột có chiều cao khác nhau, hai trục cũng khác thang. Con đọc số mm của từng cột.', 'The bars differ in height and the axes differ in scale. Read the mm for each bar.') // lỗi: nghĩ hai khác biệt bù cho nhau
          ],
          'Mỗi khoảng trên trục của A là 20 mm, trên trục của B là 80 mm. Tháng 7, A có 4 · 20 = 80 mm, B có 2 · 80 = 160 mm. Khi hai trục khác thang, con so số đọc được, đừng so chiều cao.',
          'One space is 20 mm on the axis of A and 80 mm on the axis of B. In month 7, A has 4 · 20 = 80 mm and B has 2 · 80 = 160 mm. With different scales, compare the numbers you read, not the heights.', FIG['m8-cc-read-de2']),
        q('m8-cc-read-de3', 'find-error', 'm8-cc-read', CC,
          'Giả sử biểu đồ ghi lượng mưa và nhiệt độ ở một nơi. Khôi thấy điểm đỏ tháng 6 cao gấp 3 lần điểm đỏ tháng 1 nên nói: “Nhiệt độ tháng 6 gấp 3 lần tháng 1.” Khôi nhầm ở đâu?',
          'Suppose the chart shows rainfall and temperature in one place. Khoi sees that the red point of month 6 is 3 times as high as that of month 1 and says: “Month 6 is 3 times as hot as month 1.” What is his mistake?',
          [
            o('Khôi quên rằng trục °C không bắt đầu từ 0', 'He forgot that the °C axis does not start at 0', 'Trục °C bắt đầu từ 20, nên hai điểm là 24 °C và 32 °C, chỉ hơn kém nhau 8 °C.', 'The °C axis starts at 20, so the points are 24 °C and 32 °C, only 8 °C apart.', true),
            o('Khôi phải đọc hai điểm đỏ theo trục mm', 'He should read the red points on the mm axis', 'Đường đỏ là nhiệt độ nên đọc theo trục °C là đúng. Con xem các số ghi trên trục đó.', 'The red line is temperature, so the °C axis is right. Look at the numbers written on that axis.'), // lỗi: đọc nhiệt độ theo trục mưa
            o('Khôi phải so hai cột mưa rồi mới kết luận', 'He should compare the rain bars before deciding', 'Cột mưa không cho biết trời nóng bao nhiêu. Con đọc số ở hai điểm đỏ trước.', 'The rain bars do not tell how hot it is. Read the numbers at the two red points first.'), // lỗi: suy nhiệt độ từ lượng mưa
            o('Khôi không nhầm, vì đã đo đúng chiều cao', 'No mistake, because he measured the heights well', 'Chiều cao trên hình đo đúng, nhưng đó chưa phải nhiệt độ. Con xem đáy của trục °C ghi số mấy.', 'The heights are right, but they are not temperatures yet. See which number is at the bottom of the °C axis.') // lỗi: coi chiều cao là số liệu
          ],
          'Đáy của trục °C là 20 chứ không phải 0. Tháng 1 là 24 °C, tháng 6 là 32 °C, hơn nhau 8 °C. Khi trục không bắt đầu từ 0, chiều cao gấp 3 không có nghĩa là số đo gấp 3.',
          'The °C axis starts at 20, not at 0. Month 1 is 24 °C and month 6 is 32 °C, a difference of 8 °C. When an axis does not start at 0, 3 times the height does not mean 3 times the value.', FIG['m8-cc-read-de3']),
        q('m8-cc-decide-de1', 'real-world', 'm8-cc-decide', CC,
          'Giả sử một loại rau chỉ sống được nếu nhiệt độ ở cả bốn tháng 1, 4, 7, 10 đều từ 18 °C đến 30 °C. Bảng ghi nhiệt độ (°C) các tháng đó ở hai nơi P và Q. Nên trồng rau ở đâu?',
          'Suppose a vegetable survives only if the temperature in all four months 1, 4, 7 and 10 is from 18 °C to 30 °C. The table gives those temperatures (°C) in places P and Q. Where should it be planted?',
          [
            o('P, vì trung bình bốn tháng là 24 °C', 'P, because the average is 24 °C', 'Số trung bình che mất tháng quá lạnh và tháng quá nóng. Con xem riêng từng tháng của P.', 'The average hides a month that is too cold and one that is too hot. Look at each month of P.'), // lỗi: chỉ xét trung bình
            o('Q, vì tháng nào cũng đạt yêu cầu', 'Q, because every month fits', 'Bốn số 23, 26, 29, 26 của Q đều nằm từ 18 đến 30.', 'The four numbers of Q, 23, 26, 29 and 26, are all from 18 to 30.', true),
            o('Cả hai nơi, vì trung bình đều đạt', 'Both, because both averages fit', 'Rau phải sống qua từng tháng, không sống bằng số trung bình. Con dò từng số trong bảng.', 'The plant has to live through each month, not through an average. Check each number in the table.'), // lỗi: xét trung bình cho cả hai nơi
            o('Không nơi nào, vì tháng 7 quá nóng', 'Neither, because month 7 is too hot', 'Điều này mới đúng với một nơi. Con so nhiệt độ tháng 7 của nơi còn lại với 30 °C.', 'This is true for only one place. Compare month 7 in the other place with 30 °C.') // lỗi: suy từ một nơi ra cả hai
          ],
          'Ở P, tháng 1 chỉ có 14 °C, thấp hơn 18 °C, còn tháng 7 tới 34 °C, cao hơn 30 °C. Ở Q, cả bốn tháng đều đạt. Trung bình của P là 24 °C nhưng không cho thấy hai tháng khắc nghiệt đó.',
          'In P, month 1 has only 14 °C, below 18 °C, and month 7 has 34 °C, above 30 °C. In Q all four months fit. The average of P is 24 °C, but it does not show those two harsh months.', FIG['m8-cc-decide-de1']),
        q('m8-cc-decide-de2', 'explain', 'm8-cc-decide', CC,
          'Giả sử nhiệt độ trung bình tháng 6 năm nay ở trạm K là 31 °C. Bình nói: “Tháng 6 năm nay nóng khác thường so với mọi năm.” Muốn kiểm tra lời Bình, con cần biết thêm điều gì?',
          'Suppose the average temperature of June this year at station K is 31 °C. Binh says: “This June is unusually hot compared with other years.” What else do you need to know to check this?',
          [
            o('Nhiệt độ tháng 12 năm nay ở trạm K', 'This December’s temperature at station K', 'Tháng 12 khác mùa nên thường lạnh hơn hoặc nóng hơn tháng 6. Con cần so những tháng cùng loại với nhau.', 'December is in another season, so it normally differs from June. Compare months of the same kind.'), // lỗi: so khác mùa
            o('Lượng mưa tháng 6 năm nay ở trạm K', 'This June’s rainfall at station K', 'Lượng mưa là đại lượng khác, không cho biết trời nóng hay mát hơn mọi năm. Con tìm số liệu về nhiệt độ.', 'Rainfall is another quantity and does not tell whether it is hotter than usual. Look for temperature data.'), // lỗi: dùng đại lượng khác
            o('Nhiệt độ tháng 6 năm nay ở trạm khác', 'This June’s temperature at another station', 'Hai trạm có thể vốn đã nóng, mát khác nhau. Con xem lời Bình đang so năm nay với cái gì.', 'Two stations may always differ. See what Binh is comparing this year with.'), // lỗi: so khác nơi
            o('Nhiệt độ tháng 6 nhiều năm ở trạm K', 'June temperatures over many years at K', 'Có số liệu cùng tháng, cùng nơi của nhiều năm thì mới biết 31 °C có khác thường không.', 'Data for the same month and place over many years shows whether 31 °C is unusual.', true)
          ],
          'Muốn biết một tháng có khác thường không, con so nó với chính tháng đó, ở chính nơi đó, trong nhiều năm. Một số 31 °C đứng riêng thì chưa nói lên điều gì.',
          'To see whether a month is unusual, compare it with the same month in the same place over many years. The number 31 °C alone does not tell you.'),
        q('m8-cc-decide-de3', 'real-world', 'm8-cc-decide', CC,
          'Giả sử mái nhà Nhi nhìn từ trên xuống rộng 60 m² và hứng được hết nước mưa. Cứ 1 mm mưa trên 1 m² cho 1 lít nước. Vườn cần 3 000 lít mỗi tháng. Theo biểu đồ lượng mưa (mm), tháng nào là tháng **đầu tiên** nước mưa đủ dùng?',
          'Suppose Nhi’s roof covers 60 m² seen from above and collects all the rain. Each 1 mm of rain on 1 m² gives 1 litre. The garden needs 3,000 litres a month. From the rainfall chart (mm), which is the **first** month with enough rainwater?',
          [
            o('Tháng 5', 'Month 5', 'Tháng 5 hứng được 65 · 60 = 3 900 lít, còn tháng 4 mới có 2 700 lít.', 'Month 5 gives 65 · 60 = 3,900 litres, while month 4 gives only 2,700 litres.', true),
            o('Tháng 4', 'Month 4', 'Cột 45 mm trông gần đủ nhưng chưa tới. Con nhân 45 với diện tích mái rồi so với 3 000.', 'The 45 mm bar looks close but falls short. Multiply 45 by the roof area and compare with 3,000.'), // lỗi: ước lượng, làm tròn 45 lên 50
            o('Tháng 6', 'Month 6', 'Tháng này mưa nhiều nhất, nhưng đề hỏi tháng đầu tiên đủ nước. Con thử các tháng trước đó.', 'This month has the most rain, but the question asks for the first month with enough. Try the earlier months.'), // lỗi: chọn cột cao nhất
            o('Chưa tháng nào', 'None of them', 'Không so thẳng số mm với 3 000 lít được. Con đổi lượng mưa ra số lít hứng được trên cả mái.', 'You cannot compare mm directly with 3,000 litres. Change the rainfall into litres for the whole roof.') // lỗi: so mm với lít
          ],
          'Cần 3 000 : 60 = 50 lít trên mỗi mét vuông, tức là 50 mm mưa. Tháng 3 có 20 mm, tháng 4 có 45 mm, đều thiếu. Tháng 5 có 65 mm nên là tháng đầu tiên đủ.',
          'You need 3,000 ÷ 60 = 50 litres on each square metre, which is 50 mm of rain. Month 3 has 20 mm and month 4 has 45 mm, both too little. Month 5 has 65 mm, so it is the first with enough.', FIG['m8-cc-decide-de3'])
      ] },
    { id: 'toan8-chop-tam-giac-trung-tuyen', title: { vi: 'Toán 8 · Hình chóp tam giác đều và trung tuyến ứng với cạnh huyền', en: 'Maths 8 · Triangular pyramids and the median to the hypotenuse' }, goal: GOAL2,
      reviews: [TP, HM],
      levels: [
        { key: 'm8-tp-net', title: { vi: 'Nhận ra các mặt và các đoạn trong hình chóp tam giác đều', en: 'Faces and key segments of a regular triangular pyramid' }, count: 3 },
        { key: 'm8-tp-measure', title: { vi: 'Tính số bìa và thể tích hình chóp tam giác đều', en: 'Card needed and volume of a regular triangular pyramid' }, count: 3 },
        { key: 'm8-hm-forward', title: { vi: 'Dùng trung tuyến ứng với cạnh huyền để tính', en: 'Using the median to the hypotenuse to calculate' }, count: 3 },
        { key: 'm8-hm-converse', title: { vi: 'Nhận ra góc vuông từ trung tuyến và dữ kiện còn thiếu', en: 'Spotting a right angle from the median, and missing facts' }, count: 3 }],
      questions: [
        q('m8-tp-net-de1', 'compute', 'm8-tp-net', TP,
          'Con gấp tấm bìa theo ba cạnh của mặt vàng để được một hình chóp tam giác đều. Chỗ hai mép bìa gặp nhau thì dán một dải băng dính dọc theo mép. Cần tất cả bao nhiêu xăng-ti-mét băng dính?',
          'You fold the card along the three sides of the yellow face to make a regular triangular pyramid. Where two edges of the card meet, you stick one strip of tape along them. How many centimetres of tape do you need in all?',
          [
            o('48 cm', '48 cm', 'Cách này dán riêng cả sáu mép bìa. Khi gấp lại, cứ hai mép chập thành một cạnh, con đếm lại số cạnh cần dán.', 'This tapes all six outer edges one by one. After folding, two edges come together as one, so count the seams again.'), // lỗi: tính cả 6 mép
            o('39 cm', '39 cm', 'Số này gồm cả ba cạnh của mặt vàng. Ba cạnh đó chỉ là nếp gấp, con xem chỗ nào bìa bị hở.', 'This includes the three sides of the yellow face. Those are only folds; see where the card is still open.'), // lỗi: tính cả 6 cạnh hình chóp
            o('24 cm', '24 cm', 'Các mép chập lại thành ba cạnh bên, mỗi cạnh dài 8 cm, nên cần 3 · 8 = 24 cm.', 'The edges come together as three lateral edges of 8 cm each, so you need 3 · 8 = 24 cm.', true),
            o('15 cm', '15 cm', 'Đây là chu vi mặt vàng, nơi bìa chỉ gấp chứ không hở. Con tìm những mép rời nhau trên tấm bìa.', 'This is the perimeter of the yellow face, where the card folds but is not open. Look for the loose edges.') // lỗi: dán theo cạnh đáy
          ],
          'Hình chóp tam giác đều có ba cạnh đáy và ba cạnh bên. Ba cạnh đáy là nếp gấp. Ba cạnh bên là chỗ hai mép bìa gặp nhau, mỗi cạnh dài 8 cm, tổng là 24 cm.',
          'The pyramid has three base sides and three lateral edges. The base sides are folds. The lateral edges are where two card edges meet, 8 cm each, 24 cm in total.', FIG['m8-tp-net-de1']),
        q('m8-tp-net-de2', 'compute', 'm8-tp-net', TP,
          'Hình chóp tam giác đều S.ABC có chiều cao SO = 15 cm. M là trung điểm của BC và AM = 24 cm. Trung đoạn SM dài bao nhiêu?',
          'The regular triangular pyramid S.ABC has height SO = 15 cm. M is the midpoint of BC and AM = 24 cm. How long is the slant height SM?',
          [
            o('17 cm', '17 cm', 'O là trọng tâm của đáy nên OM = 24 : 3 = 8 cm, suy ra SM = √(15² + 8²) = 17 cm.', 'O is the centroid of the base, so OM = 24 ÷ 3 = 8 cm and SM = √(15² + 8²) = 17 cm.', true),
            o('√481 cm', '√481 cm', 'Phép tính này dùng OA = 16 cm, nên ra cạnh bên SA. Con xem tam giác vuông chứa SM có cạnh nào ở đáy.', 'This uses OA = 16 cm, which gives the lateral edge SA. See which base segment is in the right triangle with SM.'), // lỗi: lấy 2/3 AM
            o('√369 cm', '√369 cm', 'Phép tính này coi O là trung điểm của AM. Con nhớ lại trọng tâm chia đường trung tuyến theo tỉ số nào.', 'This takes O as the midpoint of AM. Recall the ratio in which the centroid divides a median.'), // lỗi: lấy 1/2 AM
            o('√801 cm', '√801 cm', 'Phép tính này dùng cả đoạn AM làm cạnh góc vuông. Góc vuông nằm ở O, con tìm khoảng cách từ O đến M.', 'This uses the whole of AM as a leg. The right angle is at O, so find the distance from O to M.') // lỗi: lấy cả AM
          ],
          'Chân đường cao O là trọng tâm tam giác ABC, nên OM = 1/3 · AM = 8 cm. Tam giác SOM vuông tại O, vậy SM² = 15² + 8² = 289 và SM = 17 cm.',
          'The foot O of the height is the centroid of triangle ABC, so OM = 1/3 · AM = 8 cm. Triangle SOM has its right angle at O, so SM² = 15² + 8² = 289 and SM = 17 cm.', FIG['m8-tp-net-de2']),
        q('m8-tp-net-de3', 'find-error', 'm8-tp-net', TP,
          'Hân muốn ghép hình chóp tam giác đều có cạnh đáy 6 cm, cạnh bên 9 cm. Hân cắt bốn tam giác đều cạnh 6 cm để làm bốn mặt. Hân nhầm ở đâu?',
          'Han wants to build a regular triangular pyramid with base side 6 cm and lateral edge 9 cm. She cuts four equilateral triangles of side 6 cm for the four faces. What is her mistake?',
          [
            o('Mặt đáy phải có ba cạnh 9 cm, 9 cm, 6 cm', 'The base should have sides 9 cm, 9 cm, 6 cm', 'Đáy của hình chóp tam giác đều là tam giác đều, Hân cắt mặt đó đúng rồi. Con xem ba mặt còn lại.', 'The base of this pyramid is equilateral, and she cut it correctly. Look at the other three faces.'), // lỗi: đổi vai mặt đáy và mặt bên
            o('Mặt bên phải có ba cạnh 9 cm, 9 cm, 6 cm', 'Each side face should be 9 cm, 9 cm, 6 cm', 'Mỗi mặt bên có hai cạnh bên 9 cm và một cạnh đáy 6 cm, nên là tam giác cân.', 'Each lateral face has two lateral edges of 9 cm and one base side of 6 cm, so it is isosceles.', true),
            o('Cả bốn mặt phải là tam giác đều cạnh 9 cm', 'All four faces should have three 9 cm sides', 'Khi đó cạnh đáy thành 9 cm, không khớp với đề. Con ghi độ dài ba cạnh của riêng một mặt bên.', 'Then the base side would be 9 cm, which does not fit. Write the three side lengths of one lateral face.'), // lỗi: thay mọi cạnh bằng 9
            o('Hân không nhầm, vì đây là hình chóp đều', 'No mistake, because the pyramid is regular', 'Chữ “đều” chỉ cho biết đáy là tam giác đều và các cạnh bên bằng nhau. Con so cạnh bên với cạnh đáy.', '“Regular” only means an equilateral base and equal lateral edges. Compare the lateral edge with the base side.') // lỗi: hiểu "đều" là bốn mặt đều
          ],
          'Hình chóp này có đáy là tam giác đều cạnh 6 cm. Ba mặt bên là tam giác cân có hai cạnh 9 cm và một cạnh 6 cm. Bốn mặt chỉ bằng nhau khi cạnh bên bằng cạnh đáy.',
          'The base is an equilateral triangle of side 6 cm. The three lateral faces are isosceles with two 9 cm sides and one 6 cm side. All four faces are equal only when the lateral edge equals the base side.'),
        q('m8-tp-measure-de1', 'compute', 'm8-tp-measure', TP,
          'Giả sử một chụp đèn giấy hình chóp tam giác đều, không có đáy, có trung đoạn 14 cm. Ba mặt bên dùng hết 126 cm² giấy, không kể mép dán. Cạnh đáy dài bao nhiêu?',
          'Suppose a paper lampshade is a regular triangular pyramid with no base and slant height 14 cm. Its three lateral faces use 126 cm² of paper, not counting glue flaps. How long is the base side?',
          [
            o('9 cm', '9 cm', '126 : 14 cho nửa chu vi đáy. Con nhớ chu vi gồm ba cạnh rồi tính tiếp.', '126 ÷ 14 gives half the base perimeter. Remember that the perimeter has three sides, and go on.'), // lỗi: dừng ở nửa chu vi
            o('3 cm', '3 cm', 'Cách này coi 126 : 14 là cả chu vi, như thể mặt bên là hình chữ nhật. Con xem lại diện tích một mặt bên.', 'This treats 126 ÷ 14 as the whole perimeter, as if the faces were rectangles. Check the area of one face.'), // lỗi: quên hệ số 1/2
            o('18 cm', '18 cm', 'Đây là chu vi đáy. Đề hỏi một cạnh, con làm nốt bước cuối.', 'This is the perimeter of the base. The question asks for one side, so finish the last step.'), // lỗi: dừng ở chu vi
            o('6 cm', '6 cm', 'Nửa chu vi là 126 : 14 = 9 cm, chu vi là 18 cm, nên mỗi cạnh dài 18 : 3 = 6 cm.', 'Half the perimeter is 126 ÷ 14 = 9 cm, the perimeter is 18 cm, so each side is 18 ÷ 3 = 6 cm.', true)
          ],
          'Một mặt bên có diện tích 126 : 3 = 42 cm². Mặt đó là tam giác có đường cao 14 cm, nên cạnh đáy là 2 · 42 : 14 = 6 cm. Thử lại 3 · (6 · 14 : 2) = 126.',
          'One lateral face has area 126 ÷ 3 = 42 cm². It is a triangle of height 14 cm, so the base side is 2 · 42 ÷ 14 = 6 cm. Check: 3 · (6 · 14 ÷ 2) = 126.'),
        q('m8-tp-measure-de2', 'real-world', 'm8-tp-measure', TP,
          'Giả sử một chiếc lều hình chóp tam giác đều có mặt sàn rộng 9 m², cao 3 m. Ban tổ chức tính mỗi người cần ít nhất 2,4 m³ không gian trong lều. Theo cách tính đó, lều chứa được nhiều nhất mấy người?',
          'Suppose a tent is a regular triangular pyramid with a floor of 9 m² and a height of 3 m. The organisers allow at least 2.4 m³ of space inside for each person. By this rule, how many people can the tent hold at most?',
          [
            o('3 người', '3 people', 'Lều có thể tích 1/3 · 9 · 3 = 9 m³, mà 9 : 2,4 = 3,75 nên nhiều nhất 3 người.', 'The tent has volume 1/3 · 9 · 3 = 9 m³, and 9 ÷ 2.4 = 3.75, so at most 3 people.', true),
            o('4 người', '4 people', 'Từng ấy người cần 9,6 m³. Con so với thể tích lều rồi xem nên làm tròn lên hay xuống.', 'That many people need 9.6 m³. Compare with the volume of the tent and decide whether to round up or down.'), // lỗi: làm tròn lên
            o('5 người', '5 people', 'Kết quả này dùng hệ số 1/2, là hệ số của diện tích tam giác. Con nhớ lại hệ số trong thể tích hình chóp.', 'This uses a factor of 1/2, which belongs to the area of a triangle. Recall the factor for the volume of a pyramid.'), // lỗi: 1/2 thay cho 1/3
            o('11 người', '11 people', 'Tích 9 · 3 là thể tích lăng trụ cùng đáy, cùng chiều cao. Lều nhọn dần lên, con tính lại thể tích.', 'The product 9 · 3 is the volume of a prism with the same base and height. The tent narrows to a point, so redo the volume.') // lỗi: quên 1/3
          ],
          'Thể tích lều là V = 1/3 · 9 · 3 = 9 m³. Ta có 9 : 2,4 = 3,75. Người thứ tư không đủ 2,4 m³, nên lều chứa nhiều nhất 3 người theo cách tính này.',
          'The volume is V = 1/3 · 9 · 3 = 9 m³, and 9 ÷ 2.4 = 3.75. A fourth person would not have 2.4 m³, so by this rule the tent holds at most 3 people.', FIG['m8-tp-measure-de2']),
        q('m8-tp-measure-de3', 'find-error', 'm8-tp-measure', TP,
          'Một hộp kín hình chóp tam giác đều có cạnh đáy 10 cm, trung đoạn 12 cm, đường cao của mặt đáy khoảng 8,7 cm. Thảo tính số bìa: 15 · 12 + 10 · 8,7 = 267 (cm²). Thảo nhầm ở đâu?',
          'A closed box is a regular triangular pyramid with base side 10 cm, slant height 12 cm and a base triangle about 8.7 cm high. Thao works out the card needed: 15 · 12 + 10 · 8.7 = 267 (cm²). What is her mistake?',
          [
            o('Phải lấy cả chu vi 30, không lấy 15', 'Using 15, not the full perimeter 30', 'Mỗi mặt bên là tam giác nên dùng nửa chu vi là đúng. Con kiểm tra phần còn lại của phép tính.', 'Each lateral face is a triangle, so half the perimeter is right. Check the other part of the calculation.'), // lỗi: quên hệ số 1/2 ở mặt bên
            o('Không được cộng thêm diện tích mặt đáy', 'Adding the area of the base', 'Hộp kín thì phải có cả mặt đáy. Con xem mặt đáy hình gì rồi tính lại diện tích của nó.', 'A closed box needs its base too. See what shape the base is and work out its area again.'), // lỗi: tưởng chỉ tính xung quanh
            o('Quên lấy một nửa của tích 10 · 8,7', 'Not taking half of the product 10 · 8.7', 'Mặt đáy là tam giác nên diện tích khoảng 10 · 8,7 : 2 = 43,5 cm², cả hộp cần khoảng 223,5 cm².', 'The base is a triangle with area about 10 · 8.7 ÷ 2 = 43.5 cm², so the box needs about 223.5 cm².', true),
            o('Quên nhân 8,7 với cả ba cạnh đáy', 'Not multiplying 8.7 by all three base sides', 'Diện tích một tam giác chỉ dùng một cạnh và đường cao ứng với cạnh đó. Con viết lại công thức ấy.', 'The area of a triangle uses one side and the height to that side. Write that formula again.') // lỗi: nhân đường cao với chu vi
          ],
          'Ba mặt bên có diện tích 15 · 12 = 180 cm², phần này đúng. Mặt đáy là tam giác, diện tích khoảng 10 · 8,7 : 2 = 43,5 cm². Cả hộp cần khoảng 223,5 cm² bìa.',
          'The three lateral faces have area 15 · 12 = 180 cm², which is right. The base is a triangle of area about 10 · 8.7 ÷ 2 = 43.5 cm². The whole box needs about 223.5 cm² of card.'),
        q('m8-hm-forward-de1', 'compute', 'm8-hm-forward', HM,
          'Tam giác DEF vuông tại D có DE = 24 cm, DF = 70 cm. I là trung điểm của EF. Đoạn DI dài bao nhiêu?',
          'Triangle DEF has a right angle at D, DE = 24 cm and DF = 70 cm. I is the midpoint of EF. How long is DI?',
          [
            o('74 cm', '74 cm', 'Đây là độ dài cạnh huyền EF. Con xem DI liên hệ thế nào với EF.', 'This is the length of the hypotenuse EF. See how DI is related to EF.'), // lỗi: dừng ở cạnh huyền
            o('37 cm', '37 cm', 'EF = √(24² + 70²) = 74 cm, mà DI bằng nửa cạnh huyền nên DI = 37 cm.', 'EF = √(24² + 70²) = 74 cm, and DI is half the hypotenuse, so DI = 37 cm.', true),
            o('47 cm', '47 cm', 'Số này là trung bình cộng của hai cạnh góc vuông. Con tính cạnh huyền EF trước.', 'This is the average of the two legs. Find the hypotenuse EF first.'), // lỗi: (24 + 70) : 2
            o('35 cm', '35 cm', 'Đây là nửa cạnh DF. I nằm trên EF, nên con tìm nửa của cạnh có chứa điểm I.', 'This is half of DF. I lies on EF, so take half of the side that contains I.') // lỗi: lấy nửa cạnh góc vuông
          ],
          'Theo định lí Pythagore, EF² = 24² + 70² = 5 476 = 74². DI là trung tuyến ứng với cạnh huyền nên DI = 74 : 2 = 37 cm.',
          'By the Pythagorean theorem, EF² = 24² + 70² = 5,476 = 74². DI is the median to the hypotenuse, so DI = 74 ÷ 2 = 37 cm.', FIG['m8-hm-forward-de1']),
        q('m8-hm-forward-de2', 'explain', 'm8-hm-forward', HM,
          'Tam giác PQR vuông tại P, N là trung điểm của QR, góc PNQ bằng 64°. Góc R bằng bao nhiêu độ?',
          'Triangle PQR has a right angle at P, N is the midpoint of QR and angle PNQ is 64°. How many degrees is angle R?',
          [
            o('64°', '64°', 'Góc PNQ là góc ngoài của tam giác PNR nên không bằng riêng góc R. Con tìm hai đoạn bằng nhau trong tam giác này.', 'Angle PNQ is an exterior angle of triangle PNR, so it is not equal to angle R alone. Find two equal segments there.'), // lỗi: coi góc ngoài bằng góc R
            o('58°', '58°', 'Đây là góc Q của tam giác cân NPQ. Con dùng tiếp góc Q để tìm góc còn lại.', 'This is angle Q of the isosceles triangle NPQ. Use angle Q to find the remaining angle.'), // lỗi: nhầm sang góc Q
            o('26°', '26°', 'Phép trừ 90° − 64° coi góc PNQ là một góc nhọn của tam giác PQR. Con xem đỉnh N nằm ở đâu.', 'Taking 90° − 64° treats angle PNQ as an acute angle of triangle PQR. See where the vertex N is.'), // lỗi: 90 − 64
            o('32°', '32°', 'NP = NR nên góc NPR bằng góc R. Hai góc này cộng lại bằng góc ngoài 64°.', 'NP = NR, so angle NPR equals angle R. Together they make the exterior angle of 64°.', true)
          ],
          'Trung tuyến ứng với cạnh huyền cho NP = NQ = NR. Tam giác NPR cân tại N nên góc ngoài PNQ bằng hai lần góc R. Vậy góc R = 64° : 2 = 32°.',
          'The median to the hypotenuse gives NP = NQ = NR. Triangle NPR is isosceles at N, so the exterior angle PNQ is twice angle R. Hence angle R = 64° ÷ 2 = 32°.', FIG['m8-hm-forward-de2']),
        q('m8-hm-forward-de3', 'real-world', 'm8-hm-forward', HM,
          'Giả sử một khu vườn hình tam giác ABC vuông tại A, có AB = 10 m, BC = 26 m. Lối đi thẳng AM nối A với trung điểm M của BC. An đi một vòng A → B → M → A. An đi bao nhiêu mét?',
          'Suppose a garden is a triangle ABC with a right angle at A, AB = 10 m and BC = 26 m. A straight path AM joins A to the midpoint M of BC. An walks the loop A → B → M → A. How many metres is that?',
          [
            o('36 m', '36 m', 'AM = BM = 26 : 2 = 13 m, nên cả vòng dài 10 + 13 + 13 = 36 m.', 'AM = BM = 26 ÷ 2 = 13 m, so the loop is 10 + 13 + 13 = 36 m.', true),
            o('49 m', '49 m', 'Phép cộng này lấy cả cạnh BC. An rẽ vào lối đi ở M, con xem đoạn từ B đến M dài bao nhiêu.', 'This sum uses the whole side BC. An turns onto the path at M, so find the length from B to M.'), // lỗi: 10 + 26 + 13
            o('50 m', '50 m', 'Đây là vòng quanh phần vườn bên kia, đi qua C. Con dò lại đường A → B → M → A trên hình.', 'This is the loop around the other part, through C. Trace A → B → M → A in the picture again.'), // lỗi: 24 + 13 + 13
            o('60 m', '60 m', 'Đây là chu vi cả khu vườn. An chỉ đi quanh một phần, con xem ba đoạn đường đó là đoạn nào.', 'This is the perimeter of the whole garden. An walks around only one part; see which three segments those are.') // lỗi: 10 + 24 + 26
          ],
          'Góc A vuông nên trung tuyến AM bằng nửa cạnh huyền, AM = 13 m. M là trung điểm nên BM = 13 m. Cả vòng dài 10 + 13 + 13 = 36 m, không cần tính AC.',
          'Angle A is right, so the median AM is half the hypotenuse, 13 m. M is the midpoint, so BM = 13 m. The loop is 10 + 13 + 13 = 36 m, and AC is not needed.', FIG['m8-hm-forward-de3']),
        q('m8-hm-converse-de1', 'explain', 'm8-hm-converse', HM,
          'Tam giác ABC có M là trung điểm của BC. Dữ kiện nào đủ để chắc chắn rằng góc A vuông?',
          'In triangle ABC, M is the midpoint of BC. Which facts are enough to be certain that angle A is a right angle?',
          [
            o('AB = 16 cm, AM = 8 cm', 'AB = 16 cm, AM = 8 cm', 'AM ở đây bằng nửa AB, nhưng M không nằm trên AB. Con so AM với nửa cạnh mà nó đi tới.', 'Here AM is half of AB, but M is not on AB. Compare AM with half of the side it goes to.'), // lỗi: so với nửa cạnh khác
            o('BC = 8 cm, AM = 16 cm', 'BC = 8 cm, AM = 16 cm', 'Ở đây AM gấp đôi BC, ngược với điều cần có. Con viết lại hệ thức giữa trung tuyến và cạnh huyền.', 'Here AM is twice BC, the opposite of what is needed. Write again how the median and the hypotenuse are related.'), // lỗi: đảo ngược tỉ số
            o('BC = 16 cm, AM = 8 cm', 'BC = 16 cm, AM = 8 cm', 'AM = BC : 2 nên MA = MB = MC, do đó góc A vuông.', 'AM = BC ÷ 2, so MA = MB = MC, and angle A is a right angle.', true),
            o('AB = 16 cm, AC = 16 cm', 'AB = 16 cm, AC = 16 cm', 'Hai cạnh bằng nhau chỉ cho tam giác cân tại A, góc A có thể nhọn hoặc tù. Con tìm dữ kiện nói về trung tuyến AM.', 'Two equal sides only make the triangle isosceles at A; angle A may be acute or obtuse. Look for facts about the median AM.') // lỗi: nhầm tam giác cân với tam giác vuông
          ],
          'Chiều đảo nói rằng trung tuyến bằng nửa cạnh mà nó đi tới thì tam giác vuông ở đỉnh kẻ trung tuyến. Trung tuyến AM đi tới BC, nên cần AM = BC : 2.',
          'The converse says that if a median is half the side it goes to, the triangle has a right angle at the vertex it starts from. The median AM goes to BC, so we need AM = BC ÷ 2.'),
        q('m8-hm-converse-de2', 'real-world', 'm8-hm-converse', HM,
          'Giả sử Khoa đóng cọc M rồi dùng sợi dây 3 m để đóng ba cọc A, B, C cùng cách M đúng 3 m. Hình vẽ là một cách đóng cọc. Khoa nói góc A của tam giác ABC chắc chắn vuông. Cần thêm điều gì thì Khoa mới đúng?',
          'Suppose Khoa puts in post M, then uses a 3 m string to put posts A, B, C all exactly 3 m from M. The picture shows one way to do it. He says angle A of triangle ABC is certainly right. What must be added to make him right?',
          [
            o('Cạnh AB dài bằng cạnh AC', 'Side AB is as long as side AC', 'Khi đó tam giác cân tại A, góc A vẫn có thể nhọn hoặc tù. Con thử dời B và C cùng lại gần A.', 'Then the triangle is isosceles at A, and angle A can still be acute or obtuse. Try moving B and C closer to A.'), // lỗi: tam giác cân thì vuông
            o('Cọc M nằm trên đoạn BC', 'Post M lies on segment BC', 'Lúc đó M là trung điểm của BC và MA = MB = MC, nên góc A vuông.', 'Then M is the midpoint of BC and MA = MB = MC, so angle A is a right angle.', true),
            o('Ba cạnh AB, BC, CA bằng nhau', 'Sides AB, BC, CA are all equal', 'Tam giác có ba cạnh bằng nhau thì góc nào cũng 60°. Con xem M phải nằm ở đâu so với cạnh BC.', 'With three equal sides every angle is 60°. Think about where M has to be compared with side BC.'), // lỗi: nhầm tam giác đều
            o('Không cần gì, vì MA = MB = MC', 'Nothing, because MA = MB = MC', 'Trên hình có MA = MB = MC mà góc A vẫn nhọn. Con nhớ lại M là điểm nào trong tính chất đã học.', 'In the picture MA = MB = MC, yet angle A is acute. Recall which point M is in the property you learned.') // lỗi: bỏ quên điều kiện trung điểm
          ],
          'MA = MB = MC thôi thì chưa đủ, vì M có thể nằm trong hoặc ngoài tam giác. Khi M nằm trên đoạn BC thì M là trung điểm của BC và AM = BC : 2, lúc đó góc A mới chắc chắn vuông.',
          'MA = MB = MC alone is not enough, because M may lie inside or outside the triangle. When M is on segment BC, it is the midpoint of BC and AM = BC ÷ 2, so angle A is certainly right.', FIG['m8-hm-converse-de2']),
        q('m8-hm-converse-de3', 'compute', 'm8-hm-converse', HM,
          'Tam giác ABC có M là trung điểm của BC, MA = MB và góc B bằng 38°. Góc C bằng bao nhiêu độ?',
          'In triangle ABC, M is the midpoint of BC, MA = MB and angle B is 38°. How many degrees is angle C?',
          [
            o('38°', '38°', 'Cách này coi tam giác ABC cân tại A, nhưng đề không cho AB = AC. Con xem MA, MB, MC cho biết gì về góc A.', 'This treats triangle ABC as isosceles at A, but AB = AC is not given. See what MA, MB and MC tell you about angle A.'), // lỗi: coi tam giác cân
            o('76°', '76°', 'Đây là góc AMC, góc ngoài của tam giác MAB. Con dùng góc này trong tam giác cân MAC.', 'This is angle AMC, an exterior angle of triangle MAB. Use it in the isosceles triangle MAC.'), // lỗi: dừng ở góc AMC
            o('104°', '104°', 'Đây là góc AMB của tam giác cân MAB. Con tìm tiếp góc A của tam giác lớn.', 'This is angle AMB of the isosceles triangle MAB. Go on to find angle A of the large triangle.'), // lỗi: nhầm sang góc AMB
            o('52°', '52°', 'MA = MB = MC nên góc A vuông, do đó góc C = 90° − 38° = 52°.', 'MA = MB = MC, so angle A is right and angle C = 90° − 38° = 52°.', true)
          ],
          'M là trung điểm của BC nên MB = MC, lại có MA = MB, vậy AM = BC : 2. Theo chiều đảo, góc A vuông. Hai góc nhọn phụ nhau nên góc C = 90° − 38° = 52°.',
          'M is the midpoint of BC, so MB = MC, and MA = MB, so AM = BC ÷ 2. By the converse, angle A is right. The two acute angles add up to 90°, so angle C = 90° − 38° = 52°.', FIG['m8-hm-converse-de3'])
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8BaiMoiDrills };
})(typeof window === 'undefined' ? globalThis : window);
