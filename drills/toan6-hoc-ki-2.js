/* Luyện kĩ năng Toán 6 học kì 2: 18 kĩ năng của 8 bài (m6-fractions … m6-chance), mỗi kĩ năng 3 câu
 * (de1 thông hiểu, de2 vận dụng, de3 vận dụng khác dạng), 54 câu, 5 bộ, mỗi bộ 9 hoặc 12 câu.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan9-hoc-ki-2.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Kí hiệu, thuật ngữ theo bài gốc trong lessons/ (SGK Toán 6 tập hai, Kết nối tri thức). Số liệu, tình huống, hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh ứng với lựa chọn đó.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ, không ghi đáp số.
 * Kiểm: tests/drills-toan6-hoc-ki-2.test.js (tính lại đáp số, đo hình).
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
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  /** Bảng: rows là các hàng, w là bề rộng từng cột, h là chiều cao hàng; ô đầu mỗi hàng (hoặc hàng đầu, khi top) tô nền. */
  function table(x0, y0, w, h, rows, top) {
    var s = '';
    rows.forEach(function (row, r) {
      var x = x0, y = y0 + r * h;
      row.forEach(function (v, i) {
        s += poly([[x, y], [x + w[i], y], [x + w[i], y + h], [x, y + h]], (top ? r === 0 : i === 0) ? FILL : '#ffffff', 2) + text([x + w[i] / 2, y + h / 2 + 7], v);
        x += w[i];
      });
    });
    return s;
  }
  function box(x, y, w, h, fill, sw) { return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, sw); }

  var FIG = {};
  (function () {   // 3 hàng × 6 cột, tô 8 ô
    var s = '', i;
    for (i = 0; i < 18; i++) s += box(50 + (i % 6) * 50, 12 + Math.floor(i / 6) * 50, 50, 50, i < 8 ? BLUE : '#ffffff', 2);
    FIG['m6-fr-cmp-de1'] = svg(174, s, 'Hình chữ nhật chia thành các ô vuông bằng nhau, 3 hàng, mỗi hàng 6 ô. Hàng trên tô cả 6 ô, hàng giữa tô 2 ô.', 'A rectangle split into equal squares, 3 rows of 6. All 6 squares in the top row and 2 in the middle row are shaded.');
  })();
  (function () {   // bình chia vạch: mỗi lít 5 khoảng, 14 đơn vị hình cho 1 khoảng; mực nước ở khoảng thứ 9
    var L = 130, R = 270, B = 246, u = 14, s, i;
    s = box(L, B - 9 * u, R - L, 9 * u, '#93c5fd', 1) + line([L, 30], [L, B]) + line([L, B], [R, B]) + line([R, B], [R, 30]);
    for (i = 0; i <= 15; i++) s += line([L, B - i * u], [L + (i % 5 ? 18 : 36), B - i * u], { w: 2, cls: 'tick' });
    for (i = 0; i <= 3; i++) s += text([L - 10, B - 5 * i * u + 7], String(i), { anchor: 'end' });
    s += text([84, B - 15 * u + 7], ['lít', 'litres'], { anchor: 'end', color: SOFT });
    FIG['m6-fr-mixed-de1'] = svg(262, s, 'Bình nước có vạch 0, 1, 2, 3 lít. Giữa hai vạch số liền nhau có 4 vạch nhỏ chia đều. Mực nước nằm giữa vạch 1 và vạch 2, dưới vạch 2 đúng một vạch nhỏ.', 'A jug marked 0, 1, 2, 3 litres with 4 evenly spaced small marks between neighbouring numbers. The water level is between 1 and 2, exactly one small mark below 2.');
  })();
  (function () {   // trục số −1 … 1, mỗi đơn vị 7 khoảng, 24 đơn vị hình cho 1 khoảng
    var s = line([16, 30], [384, 30], { w: 3, cls: 'axis' }), i;
    for (i = -7; i <= 7; i++) s += line([200 + 24 * i, i % 7 ? 23 : 17], [200 + 24 * i, i % 7 ? 37 : 43], { w: 2, cls: 'tick' });
    s += text([32, 68], '−1') + text([200, 68], '0') + text([368, 68], '1');
    FIG['m6-fr-mixed-de2'] = svg(80, s, 'Trục số từ −1 đến 1, mỗi đơn vị chia thành 7 khoảng bằng nhau.', 'A number line from −1 to 1; each unit is divided into 7 equal steps.');
  })();
  (function () {   // mặt đồng hồ, phần tô từ số 1 đến số 10 theo chiều kim đồng hồ
    var C = [200, 118], s = ring(C, 108, '#ffffff') + wedge(C, 66, -210, 60, WARM), n, P;
    for (n = 1; n <= 12; n++) { P = on(C, 87, 90 - 30 * n); s += text([P[0], P[1] + 7], String(n)); }
    FIG['m6-fr-apply-de1'] = svg(236, s + dot(C), 'Mặt đồng hồ. Phần tô vàng đi theo chiều kim đồng hồ, bắt đầu ở số 1 và dừng ở số 10.', 'A clock face. The yellow part goes clockwise, starting at 1 and stopping at 10.');
  })();
  (function () {   // 9/10 và 5/12: 330 đơn vị hình cho 1 m
    FIG['m6-fo-calc-de2'] = svg(190, box(90, 12, 297, 137.5, WARM) + text([238, 178], '9/10 m') + text([80, 88], '5/12 m', { anchor: 'end' }), 'Tấm gỗ hình chữ nhật dài 9/10 m, rộng 5/12 m.', 'A rectangular board, 9/10 m long and 5/12 m wide.');
  })();
  (function () {
    var s = text([24, 32], '7/10 − (2/5 − 3/10)', { anchor: 'start', color: BLUE });
    ['7/10 − 2/5 − 3/10', '7/10 − 4/10 − 3/10', '0'].forEach(function (t, i) {
      s += text([24, 72 + 36 * i], ['Bước ' + (i + 1), 'Step ' + (i + 1)], { anchor: 'start', color: SOFT }) + text([118, 72 + 36 * i], '= ' + t, { anchor: 'start' });
    });
    FIG['m6-fo-calc-de3'] = svg(160, s, 'Lời giải ba bước của Hiếu cho phép tính 7/10 − (2/5 − 3/10). Bước 1: 7/10 − 2/5 − 3/10. Bước 2: 7/10 − 4/10 − 3/10. Bước 3: 0.', 'Hieu’s three-step working for 7/10 − (2/5 − 3/10). Step 1: 7/10 − 2/5 − 3/10. Step 2: 7/10 − 4/10 − 3/10. Step 3: 0.');
  })();
  (function () {   // 7 phần, 48 đơn vị hình mỗi phần
    var s = '', i;
    for (i = 0; i < 7; i++) s += box(32 + 48 * i, 48, 48, 40, i < 4 ? WARM : '#ffffff', 2);
    s += span(32, 224, 36) + text([128, 24], ['28 hạt', '28 beads']) + span(32, 368, 102) + text([200, 130], '?', { color: RED });
    FIG['m6-fo-problems-de2'] = svg(142, s, 'Thanh chia thành 7 phần bằng nhau. 4 phần tô màu ứng với 28 hạt. Số hạt của cả thanh chưa biết.', 'A bar split into 7 equal parts. The 4 shaded parts stand for 28 beads. The whole bar is unknown.');
  })();
  FIG['m6-de-calc-de2'] = svg(100, table(8, 8, [104, 70, 70, 70, 70], 42, [[['Bạn', 'Name'], 'Hà', 'Mi', 'Tú', 'Vy'].map(function (n) { return { 'Hà': ['Hà', 'Ha'], 'Tú': ['Tú', 'Tu'] }[n] || n; }), [['Giây', 'Time (s)'], ['48,3', '48.3'], ['48,27', '48.27'], ['48,05', '48.05'], ['48,5', '48.5']]]),
    'Bảng thời gian bơi, tính bằng giây: Hà 48,3; Mi 48,27; Tú 48,05; Vy 48,5.', 'Swimming times in seconds: Ha 48.3, Mi 48.27, Tu 48.05, Vy 48.5.');
  FIG['m6-de-round-de2'] = svg(206, table(60, 8, [130, 150], 38, [[['Món', 'Item'], ['Giá (đồng)', 'Price (dong)']], [['Rau', 'Greens'], '12 800'], [['Trứng', 'Eggs'], '29 500'], [['Chuối', 'Bananas'], '8 700'], [['Sữa', 'Milk'], '19 900']], true),
    'Bảng giá bốn món, tính bằng đồng: rau 12 800, trứng 29 500, chuối 8 700, sữa 19 900.', 'Prices of four items in dong: greens 12 800, eggs 29 500, bananas 8 700, milk 19 900.');
  (function () {   // 25 ô, 9 ô có xe
    var s = '', busy = [0, 1, 3, 6, 9, 12, 13, 18, 20], i;
    for (i = 0; i < 25; i++) s += box(100 + (i % 5) * 40, 10 + Math.floor(i / 5) * 40, 40, 40, '#ffffff', 2);
    busy.forEach(function (k) { s += '<circle cx="' + (120 + (k % 5) * 40) + '" cy="' + (30 + Math.floor(k / 5) * 40) + '" r="12" fill="' + BLUE + '"/>'; });
    FIG['m6-pc-def-de2'] = svg(220, s, 'Bãi để xe chia thành 5 hàng, mỗi hàng 5 ô. Số chấm xanh ở từng hàng lần lượt là 3, 2, 2, 1, 1.', 'A bike park with 5 rows of 5 spaces. The rows contain 3, 2, 2, 1 and 1 blue dots.');
  })();
  FIG['m6-pc-def-de3'] = svg(100, table(8, 8, [104, 70, 70, 70, 70], 42, [[['Bạn', 'Name'], ['Hà', 'Ha'], 'Mi', ['Tú', 'Tu'], 'Vy'], [['Đã chạy', 'Done'], ['0,45', '0.45'], '42%', '11/25', '3/8']]),
    'Bảng phần quãng đường đã chạy: Hà 0,45; Mi 42%; Tú 11/25; Vy 3/8.', 'The part of the course each has run: Ha 0.45, Mi 42%, Tu 11/25, Vy 3/8.');
  (function () {   // thanh dài 340 ứng với 100%
    var s = box(30, 48, 340, 40, '#ffffff', 2) + box(30, 48, 119, 40, WARM, 2) + text([89.5, 75], '35%') + span(30, 149, 36) + text([89.5, 24], '63 kg') + span(30, 370, 102) + text([200, 130], '?', { color: RED });
    FIG['m6-pc-calc-de2'] = svg(142, s, 'Thanh chỉ số gạo của bếp. Phần tô màu là 35%, ứng với 63 kg. Cả thanh chưa biết.', 'A bar for the kitchen’s rice. The shaded part is 35% and stands for 63 kg. The whole bar is unknown.');
  })();
  FIG['m6-pc-apply-de1'] = svg(100, table(40, 8, [130, 190], 42, [[['Giá cũ', 'Old price'], ['240 000 đồng', '240 000 dong']], [['Giá mới', 'New price'], ['204 000 đồng', '204 000 dong']]]),
    'Nhãn giá mũ bảo hiểm: giá cũ 240 000 đồng, giá mới 204 000 đồng.', 'Helmet price label: old price 240 000 dong, new price 204 000 dong.');
  (function () {   // hai đường thẳng cắt nhau tại K
    var K = [200, 110], s = line(on(K, 176, 200), on(K, 176, 20)) + line(on(K, 160, 145), on(K, 160, -35), { color: BLUE });
    [['A', 125, 200, 0, 28], ['B', 115, 20, 0, -12], ['C', 120, 145, 0, -14], ['D', 125, -35, 0, -14], ['K', 0, 0, 0, -16]].forEach(function (d) { var P = on(K, d[1], d[2]); s += dot(P, RED) + text([P[0] + d[3], P[1] + d[4]], d[0]); });
    FIG['m6-li-objects-de1'] = svg(220, s, 'Hai đường thẳng cắt nhau tại K. Trên đường thẳng đen có thêm hai điểm A và B, trên đường thẳng xanh có thêm hai điểm C và D.', 'Two lines cross at K. The black line also has points A and B; the blue line also has points C and D.');
  })();
  (function () {
    var s = '';
    [['A', 90, 50], ['B', 320, 40], ['C', 270, 180], ['D', 120, 160]].forEach(function (d) { s += '<circle cx="' + d[1] + '" cy="' + d[2] + '" r="8" fill="#15803d"/>' + text([d[1], d[2] - 14], d[0]); });
    FIG['m6-li-objects-de2'] = svg(200, s, 'Bốn gốc cây A, B, C, D trên sân, không có ba gốc nào thẳng hàng.', 'Four trees A, B, C, D in a yard, no three of them on one line.');
  })();
  (function () {   // hai đường thẳng gần nhau dần về bên phải
    var s = line([20, 40], [380, 82]) + line([20, 160], [380, 122], { color: BLUE }) + text([44, 32], 'a') + text([44, 186], 'b', { color: BLUE });
    FIG['m6-li-objects-de3'] = svg(200, s, 'Hai đường thẳng a và b. Phần vẽ trong hình chưa gặp nhau, đầu bên phải của chúng ở gần nhau hơn đầu bên trái.', 'Two lines a and b. The parts drawn do not meet; their right ends are closer together than their left ends.');
  })();
  (function () {   // 14 cm, 24 đơn vị hình cho 1 cm
    var u = 24, A = 32, B = A + 14 * u, M = B - 5.6 * u;
    var s = span(A, B, 36) + text([200, 24], '14 cm') + line([A, 86], [B, 86], { cls: 'seg' }) + dot([A, 86]) + dot([M, 86], RED) + dot([B, 86]) + text([A, 72], 'A') + text([M, 72], 'M') + text([B, 72], 'B');
    s += span(A, M, 106) + text([(A + M) / 2, 134], '?', { color: RED }) + span(M, B, 106) + text([(M + B) / 2, 134], ['5,6 cm', '5.6 cm']);
    FIG['m6-li-segments-de1'] = svg(146, s, 'Đoạn thẳng AB dài 14 cm, điểm M nằm giữa A và B, MB dài 5,6 cm, độ dài AM chưa biết.', 'Segment AB is 14 cm long. M is between A and B, MB is 5.6 cm, and AM is unknown.');
  })();
  FIG['m6-li-segments-de3'] = svg(206, table(20, 8, [150, 70, 70, 70], 38, [[['Độ dài (cm)', 'Length (cm)'], 'MA', 'MB', 'AB']].concat([[5, 5, 8], [3, 6, 9], [4, 4, 8], [8, 4, 4]].map(function (r, i) { return [['Trường hợp ' + (i + 1), 'Case ' + (i + 1)]].concat(r.map(String)); })), true),
    'Bảng độ dài MA, MB, AB tính bằng xăng-ti-mét. Trường hợp 1: 5, 5, 8. Trường hợp 2: 3, 6, 9. Trường hợp 3: 4, 4, 8. Trường hợp 4: 8, 4, 4.', 'Lengths MA, MB, AB in centimetres. Case 1: 5, 5, 8. Case 2: 3, 6, 9. Case 3: 4, 4, 8. Case 4: 8, 4, 4.');
  (function () {   // tứ giác có góc A = 90°, B = 125°, C = 80°, D = 65°
    var A = [90, 206], B = [90, 126], D = [290, 206], r = Math.PI / 180;
    var c1 = Math.cos(35 * r), s1 = Math.sin(35 * r), c2 = Math.cos(115 * r), s2 = Math.sin(115 * r), t = (200 * s2 + 80 * c2) / (c1 * s2 - s1 * c2), C;
    // C là giao của tia từ B (hướng 35°) và tia từ D (hướng 115°)
    C = [B[0] + t * c1, B[1] - t * s1];
    FIG['m6-an-kinds-de1'] = svg(240, poly([A, B, C, D], FILL) + right(A, B, D) + text([72, 226], 'A') + text([72, 126], 'B') + text([C[0] + 4, C[1] - 12], 'C') + text([308, 226], 'D'), 'Mảnh vườn hình tứ giác ABCD, cạnh AB đứng, cạnh AD nằm ngang, đỉnh C ở trên cao. Góc đỉnh A có kí hiệu góc vuông.', 'A four-sided garden ABCD. Side AB is vertical, side AD is horizontal, and C is at the top. The corner at A has a right-angle mark.');
  })();
  (function () {   // bánh 8 miếng, tô 3 miếng liền nhau
    var C = [200, 112], R = 100, s = ring(C, R, '#ffffff') + wedge(C, R, 0, 135, WARM), i;
    for (i = 0; i < 8; i++) s += line(C, on(C, R, 45 * i), { w: 2, cls: 'cut' });
    FIG['m6-an-kinds-de2'] = svg(224, s, 'Chiếc bánh tròn cắt thành 8 miếng bằng nhau, 3 miếng liền nhau được tô vàng.', 'A round cake cut into 8 equal slices; 3 slices next to each other are yellow.');
  })();
  (function () {   // xOz = 63°, xOy = 148°
    var O = [200, 160], s = '', t = on(O, 62, 31.5);
    [['x', 0, 175], ['z', 63, 145], ['y', 148, 165]].forEach(function (d) { var P = on(O, d[2], d[1]), Q = on(O, d[2] - 14, d[1] + (d[1] > 90 ? -10 : 10)); s += line(O, P, { cls: 'ray' }) + text([Q[0], Q[1] + 5], d[0]); });
    s += mark(O, 36, 0, 63) + mark(O, 26, 63, 148, BLUE) + text([t[0] + 4, t[1] + 7], '63°', { color: RED }) + text([184, 118], '?', { color: BLUE }) + text([200, 186], 'O');
    FIG['m6-an-measure-de1'] = svg(196, s, 'Ba tia Ox, Oz, Oy chung gốc O, tia Oz nằm giữa. Góc xOz bằng 63°, góc zOy chưa biết.', 'Three rays Ox, Oz, Oy from O, with Oz in the middle. Angle xOz is 63°; angle zOy is unknown.');
  })();
  (function () {   // nửa thước đo góc, số 0 ở bên phải; hai cạnh ở 30° và 110°
    var O = [200, 196], R = 150, a, P, s = '<path d="M50 196 A150 150 0 0 1 350 196 Z" fill="' + FILL + '" stroke="' + INK + '" stroke-width="2"/>';
    for (a = 0; a <= 180; a += 10) s += line(on(O, a % 30 ? 138 : 128, a), on(O, R, a), { w: 2, cls: 'tick' });
    for (a = 0; a <= 180; a += 30) { P = on(O, 174, a); s += text([P[0], P[1] + 7], String(a)); }
    s += line(O, on(O, R, 30), { color: RED, cls: 'ray' }) + line(O, on(O, R, 110), { color: RED, cls: 'ray' }) + dot(O) + text([282, 172], 'x', { color: RED }) + text([148, 118], 'y', { color: RED }) + text([200, 222], 'O');
    FIG['m6-an-measure-de2'] = svg(232, s, 'Thước đo góc có tâm trùng đỉnh O, các vạch cách nhau 10°, ghi số 0, 30, 60, 90, 120, 150, 180 từ phải sang trái. Cạnh Ox đi qua vạch 30, cạnh Oy đi qua vạch thứ hai sau số 90.', 'A protractor centred at O with marks every 10°, numbered 0, 30, 60, 90, 120, 150, 180 from right to left. Side Ox passes through 30; side Oy passes through the second mark after 90.');
  })();
  (function () {   // vạch đếm: cam 8, xoài 11, ổi 4, dưa 7
    var s = '';
    [[['Cam', 'Oranges'], 8], [['Xoài', 'Mangoes'], 11], [['Ổi', 'Guavas'], 4], [['Dưa hấu', 'Melons'], 7]].forEach(function (d, r) {
      var y = 8 + 44 * r, x = 150, k;
      s += box(20, y, 114, 44, FILL, 2) + box(134, y, 246, 44, '#ffffff', 2) + text([77, y + 29], d[0]);
      for (k = 1; k <= d[1]; k++) {
        if (k % 5) { s += line([x, y + 10], [x, y + 34], { w: 3, cls: 'tally' }); x += 13; } else { s += line([x - 58, y + 31], [x - 7, y + 13], { w: 3, color: RED, cls: 'tally' }); x += 16; }
      }
    });
    FIG['m6-da-collect-de2'] = svg(192, s, 'Bảng vạch đếm. Cam: một bó và 3 vạch lẻ. Xoài: hai bó và 1 vạch lẻ. Ổi: 4 vạch lẻ. Dưa hấu: một bó và 2 vạch lẻ. Mỗi bó gồm 4 vạch đứng và 1 vạch chéo.', 'A tally chart. Oranges: one bundle and 3 single marks. Mangoes: two bundles and 1 mark. Guavas: 4 marks. Melons: one bundle and 2 marks. Each bundle has 4 upright marks and 1 slanted mark.');
  })();
  FIG['m6-da-collect-de3'] = svg(206, table(60, 8, [120, 160], 38, [[['Tuần', 'Week'], ['Cao (cm)', 'Height (cm)']], ['1', ['4,5', '4.5']], ['2', '8'], ['3', '115'], ['4', ['15,5', '15.5']]], true),
    'Bảng chiều cao cây đậu, tính bằng xăng-ti-mét: tuần 1 là 4,5; tuần 2 là 8; tuần 3 là 115; tuần 4 là 15,5.', 'Height of a bean plant in centimetres: week 1, 4.5; week 2, 8; week 3, 115; week 4, 15.5.');
  (function () {   // biểu đồ tranh: 3; 2,5; 4 hình
    var s = '';
    function half(x, y) { return '<path d="M' + x + ' ' + (y - 15) + ' A15 15 0 0 0 ' + x + ' ' + (y + 15) + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="2"/>'; }
    function full(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#22c55e" stroke="' + INK + '" stroke-width="2"' + (k ? ' class="key"' : '') + '/>'; }
    [3, 2.5, 4].forEach(function (n, r) {
      var y = 30 + 44 * r, i;
      s += box(40, y - 22, 100, 44, FILL, 2) + box(140, y - 22, 220, 44, '#ffffff', 2) + text([90, y + 7], ['Tổ ' + (r + 1), 'Team ' + (r + 1)]);
      for (i = 0; i < Math.floor(n); i++) s += full(170 + 44 * i, y);
      if (n % 1) s += half(170 + 44 * i, y);
    });
    s += full(140, 166, true) + text([164, 173], ['= 8 cây', '= 8 trees'], { anchor: 'start' });
    FIG['m6-da-charts-de1'] = svg(192, s, 'Biểu đồ tranh, mỗi hình tròn là 8 cây. Tổ 1 có 3 hình, tổ 2 có 2 hình và một nửa hình, tổ 3 có 4 hình.', 'A pictograph; each circle is 8 trees. Team 1 has 3 circles, team 2 has 2 and a half, team 3 has 4.');
  })();
  /** Trục đứng từ 0 đến max, vạch cách nhau step, u đơn vị hình cho 1. */
  function axes(X, Y, W, max, step, u) {
    var s = '', v;
    for (v = 0; v <= max; v += step) s += line([X, Y - v * u], [X + W, Y - v * u], v ? { w: 1.5, color: '#94a3b8', cls: 'grid' } : { w: 3 }) + text([X - 10, Y - v * u + 7], String(v), { anchor: 'end', color: SOFT });
    return s + line([X, Y], [X, Y - max * u - 6], { w: 3 });
  }
  (function () {   // khách bốn chuyến: 25, 40, 15, 35
    var X = 60, Y = 206, s = axes(X, Y, 320, 40, 10, 4);
    [25, 40, 15, 35].forEach(function (v, i) { s += box(X + 24 + 76 * i, Y - 4 * v, 44, 4 * v, '#60a5fa', 2) + text([X + 46 + 76 * i, Y + 26], String(i + 1)); });
    s += text([60, 26], ['Số khách', 'Passengers'], { anchor: 'start', color: SOFT }) + text([220, Y + 52], ['Chuyến xe', 'Bus trip'], { color: SOFT });
    FIG['m6-da-charts-de2'] = svg(268, s, 'Biểu đồ cột số khách của bốn chuyến xe, các vạch 0, 10, 20, 30, 40. Chuyến 1 ở chính giữa vạch 20 và 30, chuyến 2 ở vạch 40, chuyến 3 ở chính giữa vạch 10 và 20, chuyến 4 ở chính giữa vạch 30 và 40.', 'A bar chart of passengers on four trips with lines at 0, 10, 20, 30, 40. Trip 1 is half way between 20 and 30, trip 2 at 40, trip 3 half way between 10 and 20, trip 4 half way between 30 and 40.');
  })();
  (function () {   // nam/nữ: 6A 12, 16; 6B 18, 14; 6C 14, 10
    var X = 50, Y = 216, s = axes(X, Y, 335, 20, 4, 8), D = '#1d4ed8', P = '#fdba74';
    [['6A', 12, 16], ['6B', 18, 14], ['6C', 14, 10]].forEach(function (d, i) { var x = X + 24 + 106 * i; s += box(x, Y - 8 * d[1], 36, 8 * d[1], D, 2) + box(x + 36, Y - 8 * d[2], 36, 8 * d[2], P, 2) + text([x + 36, Y + 26], d[0]); });
    s += '<rect x="110" y="10" width="18" height="18" fill="' + D + '"/>' + text([136, 26], ['Nam', 'Boys'], { anchor: 'start' }) + '<rect x="230" y="10" width="18" height="18" fill="' + P + '"/>' + text([256, 26], ['Nữ', 'Girls'], { anchor: 'start' });
    FIG['m6-da-charts-de3'] = svg(254, s, 'Biểu đồ cột kép, vạch cách nhau 4 bạn. Lớp 6A: nam 12, nữ 16. Lớp 6B: nam 18, nữ 14. Lớp 6C: nam 14, nữ 10.', 'A double bar chart with lines every 4 students. Class 6A: 12 boys, 16 girls. Class 6B: 18 boys, 14 girls. Class 6C: 14 boys, 10 girls.');
  })();
  (function () {
    var s = '';
    ['NHA', 'TRANG'].forEach(function (w, r) { w.split('').forEach(function (c, i) { var x = 200 - w.length * 29 + 58 * i; s += box(x + 4, 10 + 64 * r, 50, 54, WARM, 2) + text([x + 29, 44 + 64 * r], c); }); });
    FIG['m6-ch-outcomes-de1'] = svg(140, s, 'Tám tấm thẻ ghi các chữ cái ghép thành NHA TRANG, mỗi thẻ một chữ cái.', 'Eight cards that spell NHA TRANG, one letter on each card.');
  })();
  FIG['m6-ch-experimental-de1'] = svg(100, table(8, 8, [126, 86, 86, 86], 42, [[['Màu đèn', 'Light'], ['Xanh', 'Green'], ['Vàng', 'Yellow'], ['Đỏ', 'Red']], [['Số ngày', 'Days'], '12', '2', '11']]),
    'Bảng số ngày gặp từng màu đèn: xanh 12, vàng 2, đỏ 11.', 'Days for each light colour: green 12, yellow 2, red 11.');
  (function () {   // đĩa 4 phần bằng nhau
    var C = [200, 134], R = 104, s = '';
    [[['Đỏ', 'Red'], '#fca5a5'], [['Xanh', 'Blue'], '#93c5fd'], [['Vàng', 'Yellow'], '#fde68a'], [['Tím', 'Purple'], '#d8b4fe']].forEach(function (d, i) { var P = on(C, 62, 45 + 90 * i); s += wedge(C, R, 90 * i, 90 * i + 90, d[1]) + text([P[0], P[1] + 7], d[0]); });
    s += '<path d="M200 38 L190 8 L210 8 Z" fill="' + INK + '"/>';
    FIG['m6-ch-experimental-de3'] = svg(246, s, 'Đĩa tròn chia thành 4 phần bằng nhau, tô đỏ, xanh, vàng, tím. Mũi tên chỉ ở phía trên đĩa.', 'A disc in 4 equal parts coloured red, blue, yellow and purple, with a pointer at the top.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 3 câu: một câu hiểu ý chính, hai câu dùng ý đó vào tình huống mới.', en: 'Three questions per skill: one on the main idea, two that use it in new situations.' };
  var FR = 'm6-fractions', FO = 'm6-fraction-ops', DE = 'm6-decimals', PC = 'm6-percent', LI = 'm6-lines', AN = 'm6-angles', DA = 'm6-data', CH = 'm6-chance';

  KL.toan6HocKi2Drills = [
    { id: 'toan6-phan-so', title: { vi: 'Toán 6 kì 2 · Phân số', en: 'Maths 6 term 2 · Fractions' }, goal: GOAL,
      reviews: [FR],
      levels: [
        { key: 'm6-fr-cmp', title: { vi: 'Rút gọn và so sánh phân số', en: 'Simplifying and comparing fractions' }, count: 3 },
        { key: 'm6-fr-mixed', title: { vi: 'Hỗn số và dấu của phân số', en: 'Mixed numbers and signs of fractions' }, count: 3 },
        { key: 'm6-fr-apply', title: { vi: 'Dùng phân số để chia phần và tính giờ', en: 'Fractions for sharing and time' }, count: 3 }],
      questions: [
        q('m6-fr-cmp-de1', 'explain', 'm6-fr-cmp', FR,
          'Các ô vuông trong hình bằng nhau. Phần tô màu chiếm bao nhiêu phần của cả hình, viết bằng phân số tối giản?',
          'The squares in the picture are equal. What fraction of the whole picture is shaded, in lowest terms?',
          [
            o('4/5', '4/5', 'Số này so phần tô với phần để trắng. Mẫu số phải tính theo số ô của cả hình.', 'This compares the shaded part with the white part. The denominator must come from all the squares.'), // lỗi: 8/10
            o('2/9', '2/9', 'Cách này chia tử cho 4 mà chỉ chia mẫu cho 2. Con hãy chia cả hai cho cùng một số.', 'This divides the top by 4 but the bottom by only 2. Divide both by the same number.'), // lỗi: chia hai số khác nhau
            o('4/9', '4/9', 'Có 8 ô tô trong 18 ô. Chia cả tử và mẫu cho 2 thì 8/18 = 4/9.', 'There are 8 shaded squares out of 18. Dividing top and bottom by 2 gives 8/18 = 4/9.', true),
            o('5/9', '5/9', 'Số này là phần để trắng. Con đếm lại các ô được tô màu.', 'This is the white part. Count the shaded squares instead.') // lỗi: 10/18
          ],
          'Cả hình có 3 · 6 = 18 ô, tô 8 ô. Phân số là 8/18. ƯCLN của 8 và 18 là 2 nên 8/18 = 4/9.',
          'The picture has 3 · 6 = 18 squares and 8 are shaded, so the fraction is 8/18. The GCD of 8 and 18 is 2, so 8/18 = 4/9.', FIG['m6-fr-cmp-de1']),
        q('m6-fr-cmp-de2', 'real-world', 'm6-fr-cmp', FR,
          'Giả sử ba ống nước chôn dưới sân trường có độ cao so với mặt sân là: ống A −3/5 m, ống B −7/10 m, ống C −2/3 m. Xếp ba ống từ thấp nhất đến cao nhất thì được thứ tự nào?',
          'Suppose three pipes are buried under the school yard. Their heights relative to the ground are: pipe A −3/5 m, pipe B −7/10 m, pipe C −2/3 m. What is the order from lowest to highest?',
          [
            o('B, C, A', 'B, C, A', 'Mẫu chung 30: B là −21/30, C là −20/30, A là −18/30. Tử −21 < −20 < −18.', 'With denominator 30: B is −21/30, C is −20/30, A is −18/30, and −21 < −20 < −18.', true),
            o('A, C, B', 'A, C, B', 'Thứ tự này đúng nếu bỏ hết dấu trừ. Với số âm, con nhớ xem điểm nào nằm xa số 0 hơn.', 'This order works only without the minus signs. For negatives, check which point is farther from 0.'), // lỗi: so như số dương
            o('B, A, C', 'B, A, C', 'Cách này chỉ so các tử −7, −3, −2 khi mẫu còn khác nhau. Con quy đồng mẫu trước đã.', 'This compares only the tops −7, −3, −2 while the denominators differ. Use a common denominator first.'), // lỗi: so tử khi khác mẫu
            o('C, A, B', 'C, A, B', 'Cách này xếp theo mẫu 3, 5, 10. Riêng mẫu chưa cho biết phân số lớn hay bé.', 'This follows the denominators 3, 5, 10. A denominator alone does not tell the size of a fraction.') // lỗi: so mẫu
          ],
          'Quy đồng mẫu 30: −3/5 = −18/30, −7/10 = −21/30, −2/3 = −20/30. Vì −21 < −20 < −18 nên ống B thấp nhất, rồi đến C, cao nhất là A.',
          'With the common denominator 30: −3/5 = −18/30, −7/10 = −21/30, −2/3 = −20/30. Since −21 < −20 < −18, pipe B is lowest, then C, and A is highest.'),
        q('m6-fr-cmp-de3', 'find-error', 'm6-fr-cmp', FR,
          'Nga viết: “5/9 > 4/7, vì 5 > 4 và 9 > 7.” Nhận xét nào đúng?',
          'Nga writes, “5/9 > 4/7, because 5 > 4 and 9 > 7.” Which comment is correct?',
          [
            o('Nga đúng, vì 5/9 có cả tử và mẫu lớn hơn', 'Nga is right: 5/9 has a larger top and bottom', 'Tử lớn làm phân số lớn lên, còn mẫu lớn lại làm mỗi phần nhỏ đi. Con quy đồng mẫu rồi mới so.', 'A larger top makes a fraction larger, but a larger bottom makes each part smaller. Use a common denominator.'), // lỗi: so riêng tử, mẫu
            o('Nga đúng, vì 5/9 = 45/63 và 4/7 = 28/63', 'Nga is right: 5/9 = 45/63 and 4/7 = 28/63', 'Cách này nhân tử với chính mẫu của nó. Muốn 9 thành 63, con phải nhân cả tử và mẫu với số nào?', 'This multiplies each top by its own denominator. What must both numbers be multiplied by to turn 9 into 63?'), // lỗi: sai thừa số phụ
            o('Nga sai, vì mẫu lớn hơn thì phân số luôn bé hơn', 'Nga is wrong: a larger bottom always means less', 'Quy tắc này chỉ dùng được khi hai tử dương bằng nhau. Ở đây hai tử là 5 và 4.', 'That rule works only when the positive numerators are equal. Here they are 5 and 4.'), // lỗi: dùng quy tắc cùng tử
            o('Nga sai, vì 5/9 = 35/63 còn 4/7 = 36/63', 'Nga is wrong: 5/9 = 35/63 but 4/7 = 36/63', 'Mẫu chung 63: tử 35 < 36 nên 5/9 < 4/7.', 'With denominator 63, the tops give 35 < 36, so 5/9 < 4/7.', true)
          ],
          'Quy đồng mẫu 63: 5/9 = 35/63, 4/7 = 36/63. Vậy 5/9 < 4/7. Không so riêng tử với tử, mẫu với mẫu.',
          'With the common denominator 63: 5/9 = 35/63 and 4/7 = 36/63, so 5/9 < 4/7. Tops and bottoms cannot be compared separately.'),
        q('m6-fr-mixed-de1', 'explain', 'm6-fr-mixed', FR,
          'Bình nước trong hình đang chứa bao nhiêu lít nước?',
          'How many litres of water are in the jug?',
          [
            o('1 4/6 lít', '1 4/6 litres', 'Mẫu số ở đây lấy theo số vạch, tính cả hai vạch ở hai đầu. Con đếm số khoảng giữa hai vạch số.', 'The bottom number here counts the marks, including both ends. Count the gaps between two numbered marks.'), // lỗi: đếm vạch
            o('1 4/5 lít', '1 4/5 litres', 'Mỗi lít có 5 khoảng, nước qua vạch 1 thêm 4 khoảng.', 'Each litre has 5 gaps, and the water is 4 gaps above 1.', true),
            o('2 1/5 lít', '2 1/5 litres', 'Mực nước này sẽ ở trên vạch 2. Con xem nước đang ở trên hay dưới vạch đó.', 'That level would be above the 2 mark. Check whether the water is above or below it.'), // lỗi: đếm lùi từ 2 mà cộng thêm
            o('1 4/15 lít', '1 4/15 litres', 'Mẫu số ở đây đếm số khoảng của cả bình 3 lít. Phần phân số chỉ tính trong 1 lít.', 'The bottom number here counts all the gaps in 3 litres. The fraction part is about one litre only.') // lỗi: lấy cả bình làm mẫu
          ],
          'Từ vạch 1 đến vạch 2 có 5 khoảng bằng nhau, mỗi khoảng 1/5 lít. Nước qua vạch 1 thêm 4 khoảng nên có 1 4/5 lít, cũng bằng 9/5 lít.',
          'There are 5 equal gaps from 1 to 2, each 1/5 litre. The water is 4 gaps above 1, so there are 1 4/5 litres, which is 9/5 litres.', FIG['m6-fr-mixed-de1']),
        q('m6-fr-mixed-de2', 'what-if', 'm6-fr-mixed', FR,
          'Tú muốn đánh dấu số 24/−42 lên trục số trong hình. Điểm đó nằm ở vạch nào?',
          'Tu wants to mark 24/−42 on the number line shown. At which mark is the point?',
          [
            o('Vạch thứ 4 bên trái số 0', 'The 4th mark left of 0', '24/−42 = −24/42 = −4/7. Mỗi khoảng là 1/7, đi sang trái 4 khoảng.', '24/−42 = −24/42 = −4/7. Each step is 1/7, so go 4 steps to the left.', true),
            o('Vạch thứ 4 bên phải số 0', 'The 4th mark right of 0', 'Phân số này có tử dương, mẫu âm. Con nhân cả tử và mẫu với −1 để xem dấu của phân số.', 'The top is positive and the bottom is negative. Multiply both by −1 to see the sign of the fraction.'), // lỗi: bỏ dấu ở mẫu
            o('Vạch thứ 6 bên trái số 0', 'The 6th mark left of 0', 'Số 6 là ước chung dùng để rút gọn, không phải tử của phân số tối giản.', 'The number 6 is the common divisor used to simplify, not the top of the simplified fraction.'), // lỗi: lấy ƯCLN làm tử
            o('Vạch thứ 3 bên trái số 0', 'The 3rd mark left of 0', 'Số vạch này đếm từ −1 sang phải. Con bắt đầu đếm từ số 0.', 'This counts the steps from −1 to the right. Start counting from 0.') // lỗi: đếm từ −1
          ],
          'Đưa về mẫu dương: 24/−42 = −24/42. Chia cả tử và mẫu cho 6 được −4/7. Mỗi đơn vị có 7 khoảng nên điểm nằm ở vạch thứ 4 bên trái số 0.',
          'Make the denominator positive: 24/−42 = −24/42. Divide top and bottom by 6 to get −4/7. Each unit has 7 steps, so the point is at the 4th mark left of 0.', FIG['m6-fr-mixed-de2']),
        q('m6-fr-mixed-de3', 'find-error', 'm6-fr-mixed', FR,
          'Mai đổi 29/6 thành hỗn số rồi ghi 3 11/6. Chỗ nào của Mai chưa ổn?',
          'Mai changes 29/6 into a mixed number and writes 3 11/6. What is wrong with it?',
          [
            o('Giá trị sai, vì 3 11/6 không bằng 29/6', 'The value is wrong: 3 11/6 is not 29/6', 'Con thử lại: 3 đơn vị là 18/6, thêm 11/6 nữa thì được bao nhiêu phần sáu?', 'Check it: 3 units are 18/6. Add 11/6 more; how many sixths is that?'), // lỗi: không kiểm giá trị
            o('Phần nguyên phải là 5, vì 29 : 6 dư 5', 'The whole part must be 5, the remainder', 'Số 5 là số dư. Phần nguyên là thương, tức là số đơn vị đầy đủ.', 'The number 5 is the remainder. The whole part is the quotient, the number of full units.'), // lỗi: lấy số dư làm phần nguyên
            o('Phần phân số 11/6 vẫn còn lớn hơn 1', 'The fraction part 11/6 is still more than 1', '11/6 còn chứa thêm 1 đơn vị nữa. Phần phân số phải nhỏ hơn 1.', '11/6 still contains one more unit. The fraction part must be less than 1.', true),
            o('Mẫu phải đổi, vì đã tách ra 3 đơn vị', 'The 6 must change after taking out 3 units', 'Tách đơn vị ra thì mỗi phần vẫn là một phần sáu. Mẫu số giữ nguyên.', 'After taking out units, each part is still one sixth. The denominator stays the same.') // lỗi: tưởng mẫu đổi
          ],
          '3 11/6 đúng là bằng 29/6, nhưng 11/6 = 1 5/6 nên còn tách thêm được 1 đơn vị. Lấy 29 : 6 = 4 dư 5, viết đúng là 4 5/6.',
          '3 11/6 does equal 29/6, but 11/6 = 1 5/6, so one more unit can be taken out. 29 : 6 = 4 remainder 5, so the correct form is 4 5/6.'),
        q('m6-fr-apply-de1', 'real-world', 'm6-fr-apply', FR,
          'Kim phút chạy từ số 1 đến số 10 như phần tô vàng trong hình. Thời gian đó bằng bao nhiêu phần của một giờ?',
          'The minute hand moves from 1 to 10, as the yellow part shows. What fraction of an hour is that?',
          [
            o('1/4 giờ', '1/4 hour', 'Đây là phần không tô vàng. Con đếm các khoảng mà kim phút đã đi qua.', 'This is the part that is not yellow. Count the gaps the minute hand has passed.'), // lỗi: lấy phần còn lại
            o('5/6 giờ', '5/6 hour', 'Cách này coi kim phút xuất phát từ số 12. Trong hình, kim bắt đầu ở số nào?', 'This assumes the hand starts at 12. Where does it start in the picture?'), // lỗi: 50 phút
            o('9/20 giờ', '9/20 hour', 'Cách này coi một giờ có 100 phút. Con nhớ lại một giờ có bao nhiêu phút.', 'This treats an hour as 100 minutes. How many minutes are there in an hour?'), // lỗi: 45/100
            o('3/4 giờ', '3/4 hour', 'Có 9 khoảng trong 12 khoảng: 9/12 = 3/4.', 'That is 9 gaps out of 12: 9/12 = 3/4.', true)
          ],
          'Từ số 1 đến số 10 có 9 khoảng, mỗi khoảng 5 phút, tức 45 phút. 45/60 = 3/4 giờ.',
          'From 1 to 10 there are 9 gaps of 5 minutes, which is 45 minutes. 45/60 = 3/4 hour.', FIG['m6-fr-apply-de1']),
        q('m6-fr-apply-de2', 'real-world', 'm6-fr-apply', FR,
          'Các bánh chưng to bằng nhau. Nhóm 1 có 5 bạn chia đều 3 chiếc, nhóm 2 có 8 bạn chia đều 5 chiếc. Bạn ở nhóm nào được nhiều bánh hơn?',
          'All the rice cakes are the same size. In group 1, 5 children share 3 cakes equally; in group 2, 8 children share 5 cakes. In which group does each child get more?',
          [
            o('Nhóm 1, vì 5/3 > 8/5', 'Group 1, because 5/3 > 8/5', 'Hai phân số này là số bạn chia cho số bánh. Con lấy số bánh chia cho số bạn.', 'These fractions are children divided by cakes. Divide cakes by children instead.'), // lỗi: chia ngược
            o('Nhóm 2, vì 5/8 > 3/5', 'Group 2, because 5/8 > 3/5', 'Mẫu chung 40: 5/8 = 25/40, 3/5 = 24/40.', 'With denominator 40: 5/8 = 25/40 and 3/5 = 24/40.', true),
            o('Nhóm 1, vì có ít bạn hơn', 'Group 1, as it has fewer children', 'Nhóm này ít bạn hơn nhưng cũng ít bánh hơn. Con tính phần bánh của mỗi bạn.', 'It has fewer children but also fewer cakes. Work out the share of each child.'), // lỗi: chỉ xét số bạn
            o('Hai nhóm bằng nhau, vì đều hơn nửa chiếc', 'The same, as both get over half', 'Cùng hơn nửa chiếc nhưng chưa chắc bằng nhau. Con quy đồng mẫu hai phân số rồi so.', 'Both are over half a cake, but that does not make them equal. Use a common denominator.') // lỗi: so với mốc 1/2 rồi dừng
          ],
          'Mỗi bạn nhóm 1 được 3/5 chiếc, mỗi bạn nhóm 2 được 5/8 chiếc. Quy đồng: 3/5 = 24/40, 5/8 = 25/40. Bạn ở nhóm 2 được nhiều hơn 1/40 chiếc.',
          'Each child in group 1 gets 3/5 of a cake, and in group 2, 5/8. With a common denominator: 3/5 = 24/40 and 5/8 = 25/40. Group 2 gets 1/40 of a cake more.'),
        q('m6-fr-apply-de3', 'explain', 'm6-fr-apply', FR,
          'Hà uống hết 4/5 chai nước của Hà. Nam uống hết 5/6 chai nước của Nam. Ai uống nhiều nước hơn?',
          'Ha drank 4/5 of Ha’s bottle of water. Nam drank 5/6 of Nam’s bottle. Who drank more water?',
          [
            o('Chưa biết, vì chưa rõ hai chai có bằng nhau không', 'Unknown: the bottles may not be the same size', 'Chai to, chai nhỏ thì cùng một phân số cũng cho lượng nước khác nhau.', 'With bottles of different sizes, the same fraction gives different amounts.', true),
            o('Nam, vì quy đồng mẫu thì thấy 5/6 lớn hơn 4/5', 'Nam: a common denominator shows 5/6 > 4/5', 'So hai phân số như thế là đúng, nhưng mỗi phân số tính theo một chai riêng. Con xem đề đã cho biết gì về hai chai.', 'The fractions are compared correctly, but each belongs to a different bottle. What does the question say about the bottles?'), // lỗi: bỏ qua điều kiện cùng đơn vị
            o('Hà, vì mẫu 5 bé hơn nên mỗi phần to hơn', 'Ha: 5 is smaller than 6, so each part is larger', 'Mỗi phần to hơn nhưng số phần lại ít hơn. Hơn nữa, con xem hai chai có chắc bằng nhau không.', 'Each part is larger, but there are fewer parts. Also, are the bottles surely the same size?'), // lỗi: chỉ xét mẫu
            o('Bằng nhau, vì mỗi chai đều còn lại một phần', 'The same: each bottle has one part left', 'Một phần năm và một phần sáu to nhỏ khác nhau, dù cùng gọi là một phần.', 'One fifth and one sixth are different sizes, although each is one part.') // lỗi: so số phần còn lại
          ],
          '5/6 > 4/5, nhưng chỉ so được lượng nước khi hai chai bằng nhau. Đề không cho dung tích hai chai nên chưa kết luận được.',
          '5/6 > 4/5, but this compares the amounts of water only if the bottles are the same size. The question does not give the sizes, so we cannot tell.')
      ] },

    { id: 'toan6-phep-tinh-phan-so-thap-phan', title: { vi: 'Toán 6 kì 2 · Tính với phân số và số thập phân', en: 'Maths 6 term 2 · Computing with fractions and decimals' }, goal: GOAL,
      reviews: [FO, DE],
      levels: [
        { key: 'm6-fo-calc', title: { vi: 'Cộng, trừ, nhân, chia phân số', en: 'The four operations with fractions' }, count: 3 },
        { key: 'm6-fo-problems', title: { vi: 'Hai bài toán về phân số', en: 'The two kinds of fraction problems' }, count: 3 },
        { key: 'm6-de-calc', title: { vi: 'So sánh và tính với số thập phân', en: 'Comparing and computing with decimals' }, count: 3 },
        { key: 'm6-de-round', title: { vi: 'Làm tròn và ước lượng', en: 'Rounding and estimating' }, count: 3 }],
      questions: [
        q('m6-fo-calc-de1', 'compute', 'm6-fo-calc', FO,
          'Kết quả của phép tính 1/6 − 5/8 là bao nhiêu?',
          'What is 1/6 − 5/8?',
          [
            o('11/24', '11/24', 'Số này là 5/8 trừ 1/6. Con xem số bị trừ lớn hơn hay bé hơn số trừ.', 'This is 5/8 minus 1/6. Check whether the first number is larger or smaller than the second.'), // lỗi: lấy số lớn trừ số bé
            o('−11/24', '−11/24', 'Mẫu chung 24: 4/24 − 15/24 = −11/24.', 'With denominator 24: 4/24 − 15/24 = −11/24.', true),
            o('−19/24', '−19/24', 'Cách này cộng hai tử 4 và 15 rồi viết dấu trừ. Con tính hiệu 4 − 15.', 'This adds 4 and 15 and then writes a minus sign. Work out 4 − 15 instead.'), // lỗi: cộng hai tử
            o('2', '2', 'Cách này trừ tử với tử, mẫu với mẫu. Phần sáu và phần tám to nhỏ khác nhau, con quy đồng trước.', 'This subtracts tops and bottoms separately. Sixths and eighths differ in size, so use a common denominator.') // lỗi: (1−5)/(6−8)
          ],
          'BCNN(6, 8) = 24. Ta có 1/6 = 4/24, 5/8 = 15/24. Vậy 1/6 − 5/8 = (4 − 15)/24 = −11/24.',
          'LCM(6, 8) = 24, so 1/6 = 4/24 and 5/8 = 15/24. Then 1/6 − 5/8 = (4 − 15)/24 = −11/24.'),
        q('m6-fo-calc-de2', 'real-world', 'm6-fo-calc', FO,
          'Bác thợ mộc có tấm gỗ hình chữ nhật như hình. Diện tích tấm gỗ là bao nhiêu mét vuông?',
          'A carpenter has the rectangular board shown. What is its area in square metres?',
          [
            o('54/25', '54/25', 'Cách này nhân với phân số nghịch đảo, tức là làm phép chia. Diện tích là tích của chiều dài và chiều rộng.', 'This multiplies by the reciprocal, which is a division. Area is length times width.'), // lỗi: 9/10 : 5/12
            o('79/30', '79/30', 'Số này là chu vi tính bằng mét. Con tìm diện tích, tức là phần mặt gỗ.', 'This is the perimeter in metres. You need the area, the surface of the board.'), // lỗi: chu vi
            o('7/11', '7/11', 'Cách này cộng tử với tử, mẫu với mẫu. Khi nhân phân số, con nhân các tử, nhân các mẫu.', 'This adds the tops and adds the bottoms. To multiply fractions, multiply the tops and multiply the bottoms.'), // lỗi: 14/22
            o('3/8', '3/8', '9/10 · 5/12 = 45/120 = 3/8 (m²).', '9/10 · 5/12 = 45/120 = 3/8 (m²).', true)
          ],
          'Diện tích hình chữ nhật là 9/10 · 5/12 = 45/120. Chia cả tử và mẫu cho 15 được 3/8 (m²).',
          'The area is 9/10 · 5/12 = 45/120. Dividing top and bottom by 15 gives 3/8 (m²).', FIG['m6-fo-calc-de2']),
        q('m6-fo-calc-de3', 'find-error', 'm6-fo-calc', FO,
          'Hình ghi lời giải của Hiếu. Hiếu sai ở đâu?',
          'The picture shows Hieu’s working. Where is the mistake?',
          [
            o('Bước 1, vì chưa đổi dấu của 3/10', 'Step 1: the sign of 3/10 was not changed', 'Bỏ ngoặc sau dấu trừ thì −3/10 trong ngoặc phải thành +3/10.', 'Removing brackets after a minus sign turns −3/10 into +3/10.', true),
            o('Bước 2, vì 2/5 không bằng 4/10', 'Step 2: 2/5 is not equal to 4/10', 'Con nhân cả tử và mẫu của 2/5 với 2 để kiểm lại chỗ quy đồng này.', 'Multiply the top and bottom of 2/5 by 2 to check this step.'), // lỗi: nghi nhầm bước quy đồng
            o('Bước 3, vì 7 − 4 − 3 không bằng 0', 'Step 3: 7 − 4 − 3 is not equal to 0', 'Con tính lại từ trái sang phải: 7 − 4 rồi trừ tiếp 3. Bước này tính đúng theo dòng ở trên nó.', 'Work from left to right: 7 − 4, then subtract 3. This step follows correctly from the line above it.'), // lỗi: nghi nhầm phép trừ
            o('Không sai bước nào, kết quả là 0', 'There is no mistake; the result is 0', 'Con thử tính trong ngoặc trước rồi mới lấy 7/10 trừ đi, xem có ra 0 không.', 'Work out the brackets first, then subtract from 7/10. Do you get 0?') // lỗi: không thấy lỗi dấu
          ],
          'Tính trong ngoặc trước: 2/5 − 3/10 = 4/10 − 3/10 = 1/10, rồi 7/10 − 1/10 = 6/10 = 3/5. Bước 1 đúng phải là 7/10 − 2/5 + 3/10.',
          'Brackets first: 2/5 − 3/10 = 4/10 − 3/10 = 1/10, then 7/10 − 1/10 = 6/10 = 3/5. Step 1 should be 7/10 − 2/5 + 3/10.', FIG['m6-fo-calc-de3']),
        q('m6-fo-problems-de1', 'real-world', 'm6-fo-problems', FO,
          'Cửa hàng có 56 kg gạo nếp. Ngày rằm, cửa hàng bán được 5/8 số gạo đó. Cửa hàng đã bán bao nhiêu ki-lô-gam gạo nếp?',
          'A shop has 56 kg of sticky rice. On full-moon day it sells 5/8 of it. How many kilograms does it sell?',
          [
            o('21 kg', '21 kg', 'Số này là phần gạo còn lại. Con đọc lại câu hỏi xem cần tìm phần nào.', 'This is the rice left over. Read again which part you need.'), // lỗi: tìm 3/8
            o('7 kg', '7 kg', 'Số này mới là 1/8 số gạo. Phân số 5/8 gồm bao nhiêu phần như thế?', 'This is only 1/8 of the rice. How many such parts make 5/8?'), // lỗi: dừng ở một phần
            o('35 kg', '35 kg', '56 · 5/8 = 35 (kg).', '56 · 5/8 = 35 (kg).', true),
            o('51 kg', '51 kg', 'Cách này lấy 56 trừ 5. Tử số 5 chỉ số phần, không phải 5 kg.', 'This takes 5 away from 56. The 5 counts parts, not kilograms.') // lỗi: trừ tử số
          ],
          'Đã biết cả số gạo, tìm một phần thì nhân: 56 · 5/8 = 35 (kg). Mỗi phần tám là 7 kg, bán 5 phần.',
          'The whole is known and a part is wanted, so multiply: 56 · 5/8 = 35 (kg). Each eighth is 7 kg, and 5 of them are sold.'),
        q('m6-fo-problems-de2', 'compute', 'm6-fo-problems', FO,
          'Na đang xâu vòng. Na đã xâu 28 hạt, bằng 4/7 số hạt của cả chiếc vòng như hình. Cả chiếc vòng có bao nhiêu hạt?',
          'Na is threading a bracelet. The 28 beads threaded so far are 4/7 of the whole bracelet, as shown. How many beads does the whole bracelet have?',
          [
            o('49 hạt', '49 beads', '28 : 4/7 = 28 · 7/4 = 49.', '28 : 4/7 = 28 · 7/4 = 49.', true),
            o('16 hạt', '16 beads', 'Số này là 4/7 của 28, còn ít hơn cả số hạt đã xâu. Con xem 28 là một phần hay là cả vòng.', 'This is 4/7 of 28, fewer than the beads already threaded. Is 28 a part or the whole?'), // lỗi: nhân thay vì chia
            o('21 hạt', '21 beads', 'Số này là số hạt còn phải xâu. Con tìm số hạt của cả vòng.', 'This is how many beads are still to come. Find the number for the whole bracelet.'), // lỗi: phần còn lại
            o('196 hạt', '196 beads', 'Cách này coi 28 hạt là một phần bảy. Con đếm lại số phần được tô màu.', 'This treats 28 beads as one seventh. Count the shaded parts again.') // lỗi: 28 · 7
          ],
          '4 phần là 28 hạt nên mỗi phần là 28 : 4 = 7 hạt. Cả vòng có 7 phần: 7 · 7 = 49 hạt. Viết gọn: 28 : 4/7 = 49.',
          '4 parts are 28 beads, so each part is 28 : 4 = 7 beads. The bracelet has 7 parts: 7 · 7 = 49 beads. In short, 28 : 4/7 = 49.', FIG['m6-fo-problems-de2']),
        q('m6-fo-problems-de3', 'explain', 'm6-fo-problems', FO,
          'Các bạn xếp ghế cho buổi văn nghệ. Phép tính 36 : 3/4 trả lời câu hỏi nào?',
          'Children are setting out chairs for a show. Which question does 36 : 3/4 answer?',
          [
            o('Có 36 ghế, đã xếp 3/4 số ghế. Đã xếp bao nhiêu ghế?', 'There are 36 chairs and 3/4 are set out. How many is that?', 'Ở đây 36 là cả số ghế, cần tìm một phần. Trường hợp này phải dùng phép nhân.', 'Here 36 is the whole and a part is wanted. That needs multiplication.'), // lỗi: nhầm bài toán 1
            o('Đã xếp 36 ghế, bằng 3/4 số ghế. Có tất cả bao nhiêu ghế?', 'The 36 chairs set out are 3/4 of all. How many are there?', '36 là một phần, cần tìm cả nên dùng phép chia.', '36 is a part and the whole is wanted, so divide.', true),
            o('Đã xếp 36 ghế, chưa xếp 3/4 số ghế. Có tất cả bao nhiêu ghế?', '36 chairs are set out and 3/4 are not. How many are there?', 'Phân số 3/4 ở đây là phần chưa xếp. Con tìm xem 36 ghế ứng với phân số nào.', 'Here 3/4 is the part not set out. What fraction do the 36 chairs stand for?'), // lỗi: không khớp phân số với số
            o('Có 36 ghế, đã xếp 3/4 số ghế. Còn bao nhiêu ghế chưa xếp?', 'There are 36 chairs and 3/4 are set out. How many are left?', 'Cả số ghế đã biết rồi. Ở đây con tìm phần còn lại của 36 ghế.', 'The whole is already known. This asks for the part of 36 that is left.') // lỗi: nhầm với tìm phần còn lại
          ],
          'Lấy b : m/n khi đã biết m/n của một số là b và cần tìm cả số đó. 36 ghế là 3/4 số ghế nên có tất cả 36 : 3/4 = 48 ghế.',
          'We use b : m/n when m/n of a number is b and we want the number. The 36 chairs are 3/4 of all, so there are 36 : 3/4 = 48 chairs.'),
        q('m6-de-calc-de1', 'compute', 'm6-de-calc', DE,
          'Kết quả của phép tính (−2,7) − 0,65 là bao nhiêu?',
          'What is (−2.7) − 0.65?',
          [
            o('−2,05', '−2.05', 'Đây là kết quả của (−2,7) + 0,65. Bớt đi thì điểm trên trục số chạy về bên nào?', 'This is (−2.7) + 0.65. Which way do you move on the number line when you subtract?'), // lỗi: cộng 0,65
            o('−0,92', '−0.92', 'Cách này viết 2,7 thành 27 phần trăm. Con đặt các dấu phẩy thẳng một cột.', 'This reads 2.7 as 27 hundredths. Line up the decimal points in one column.'), // lỗi: 27 + 65
            o('3,35', '3.35', 'Phần số tính đúng nhưng mất dấu. Số âm bớt đi một số dương thì vẫn là số âm.', 'The size is right but the sign is lost. A negative number minus a positive number stays negative.'), // lỗi: mất dấu
            o('−3,35', '−3.35', '(−2,7) + (−0,65) = −(2,70 + 0,65) = −3,35.', '(−2.7) + (−0.65) = −(2.70 + 0.65) = −3.35.', true)
          ],
          'Trừ 0,65 là cộng với −0,65. Hai số âm cộng lại: −(2,70 + 0,65) = −3,35.',
          'Subtracting 0.65 means adding −0.65. Adding two negatives gives −(2.70 + 0.65) = −3.35.'),
        q('m6-de-calc-de2', 'real-world', 'm6-de-calc', DE,
          'Bảng ghi thời gian bốn bạn bơi hết 50 m (giả sử). Bạn bơi nhanh nhất hơn bạn bơi chậm nhất bao nhiêu giây?',
          'The table shows how long four children took to swim 50 m (suppose). By how many seconds did the fastest beat the slowest?',
          [
            o('0,22 giây', '0.22 seconds', 'Cách này coi 48,27 là lớn nhất vì 27 lớn hơn 5. Con viết 48,5 thành 48,50 rồi so lại.', 'This takes 48.27 as the largest because 27 is more than 5. Write 48.5 as 48.50 and compare again.'), // lỗi: 48,27 − 48,05
            o('4,5 giây', '4.5 seconds', 'Con xem lại chỗ đặt dấu phẩy. Bốn số trong bảng chênh nhau chưa tới 1 giây.', 'Check the decimal point. The four times differ by less than 1 second.'), // lỗi: sai dấu phẩy
            o('0,45 giây', '0.45 seconds', 'Nhanh nhất là Tú 48,05, chậm nhất là Vy 48,50.', 'The fastest is Tu with 48.05 and the slowest is Vy with 48.50.', true),
            o('0,03 giây', '0.03 seconds', 'Cách này so phần sau dấu phẩy như số tự nhiên 3, 27, 5, 5. Con thêm chữ số 0 cho đủ hàng phần trăm.', 'This compares the digits after the point as whole numbers 3, 27, 5, 5. Add zeros to reach hundredths.') // lỗi: 48,3 − 48,27
          ],
          'Bơi nhanh nhất là hết ít thời gian nhất. Vì 48,05 < 48,27 < 48,30 < 48,50 nên Tú nhanh nhất, Vy chậm nhất: 48,50 − 48,05 = 0,45 (giây).',
          'The fastest swimmer takes the least time. Since 48.05 < 48.27 < 48.30 < 48.50, Tu is fastest and Vy slowest: 48.50 − 48.05 = 0.45 (seconds).', FIG['m6-de-calc-de2']),
        q('m6-de-calc-de3', 'find-error', 'm6-de-calc', DE,
          'Dây dài 4,8 m cắt thành các đoạn 0,16 m. Vy tính số đoạn: 4,8 : 0,16 = 48 : 16 = 3. Nhận xét nào đúng?',
          'A 4.8 m rope is cut into 0.16 m pieces. Vy finds the number of pieces: 4.8 : 0.16 = 48 : 16 = 3. Which comment is correct?',
          [
            o('Vy sai, vì phải lấy 0,16 chia cho 4,8', 'Vy is wrong: it should be 0.16 : 4.8', 'Muốn biết dây có bao nhiêu đoạn thì lấy độ dài cả dây chia cho độ dài một đoạn.', 'To count the pieces, divide the whole length by the length of one piece.'), // lỗi: chia ngược
            o('Vy sai, vì đã nhân hai số với hai số khác nhau', 'Vy is wrong: the scale factors differ', '4,8 nhân 10 mà 0,16 lại nhân 100, nên thương bị đổi.', '4.8 was multiplied by 10 but 0.16 by 100, so the quotient changed.', true),
            o('Vy đúng, vì bỏ dấu phẩy ở cả hai số', 'Vy is right: both points were removed', 'Bỏ dấu phẩy ở 4,8 và ở 0,16 là nhân với hai số khác nhau. Con xem mỗi số đã được nhân với bao nhiêu.', 'Removing the points multiplies 4.8 and 0.16 by different numbers. What was each multiplied by?'), // lỗi: cứ bỏ dấu phẩy
            o('Vy đúng, vì 3 đoạn dài 4,8 m', 'Vy is right: 3 pieces make 4.8 m', 'Con thử lại: 3 đoạn, mỗi đoạn 0,16 m, thì dài bao nhiêu mét?', 'Check it: how long are 3 pieces of 0.16 m each?') // lỗi: không thử lại
          ],
          'Phải nhân cả hai số với 100: 4,8 : 0,16 = 480 : 16 = 30 đoạn. Thử lại: 30 · 0,16 = 4,8 (m).',
          'Multiply both numbers by 100: 4.8 : 0.16 = 480 : 16 = 30 pieces. Check: 30 · 0.16 = 4.8 (m).'),
        q('m6-de-round-de1', 'explain', 'm6-de-round', DE,
          'Số nào làm tròn đến hàng phần mười thì được 5,3?',
          'Which number rounds to 5.3 to the nearest tenth?',
          [
            o('5,274', '5.274', 'Chữ số hàng phần trăm là 7 nên 2 tăng thành 3.', 'The hundredths digit is 7, so 2 goes up to 3.', true),
            o('5,352', '5.352', 'Hàng phần mười đúng là 3, nhưng con xem tiếp chữ số ngay bên phải nó.', 'The tenths digit is 3, but look at the digit just to its right.'), // lỗi: cắt bỏ phần sau
            o('5,249', '5.249', 'Số này chỉ thành 5,3 khi làm tròn nối tiếp hai lần. Con làm tròn một lần từ số ban đầu.', 'This reaches 5.3 only if it is rounded twice in a row. Round once from the original number.'), // lỗi: 5,249 → 5,25 → 5,3
            o('5,034', '5.034', 'Chữ số 3 ở đây đứng ở hàng phần trăm. Hàng phần mười đứng ngay sau dấu phẩy.', 'The 3 here is in the hundredths place. The tenths place comes just after the point.') // lỗi: nhầm hàng
          ],
          'Xem chữ số hàng phần trăm: 5,274 → 5,3; 5,352 → 5,4; 5,249 → 5,2; 5,034 → 5,0.',
          'Look at the hundredths digit: 5.274 → 5.3; 5.352 → 5.4; 5.249 → 5.2; 5.034 → 5.0.'),
        q('m6-de-round-de2', 'real-world', 'm6-de-round', DE,
          'Mẹ mua bốn món theo bảng giá (giả sử). Con làm tròn từng giá đến hàng nghìn rồi cộng lại thì được bao nhiêu tiền?',
          'Mum buys the four items in the table (suppose). Round each price to the nearest thousand, then add. How much do you get?',
          [
            o('70 900 đồng', '70 900 dong', 'Số này là tổng tính đúng từng đồng. Đề cần làm tròn từng giá trước khi cộng.', 'This is the exact total. The question asks you to round each price before adding.'), // lỗi: không làm tròn
            o('68 000 đồng', '68 000 dong', 'Cách này bỏ hết phần sau hàng nghìn. Con xem chữ số hàng trăm để biết giữ nguyên hay tăng 1.', 'This just cuts off everything after the thousands. Use the hundreds digit to decide.'), // lỗi: luôn làm tròn xuống
            o('71 000 đồng', '71 000 dong', 'Có một giá mà chữ số hàng trăm là 5. Con xem lại quy tắc khi gặp chữ số 5.', 'One price has 5 as its hundreds digit. Check the rule for the digit 5.'), // lỗi: 29 500 → 29 000
            o('72 000 đồng', '72 000 dong', '13 000 + 30 000 + 9 000 + 20 000 = 72 000.', '13 000 + 30 000 + 9 000 + 20 000 = 72 000.', true)
          ],
          'Chữ số hàng trăm của bốn giá là 8, 5, 7, 9, đều từ 5 trở lên nên đều tăng: 13 000 + 30 000 + 9 000 + 20 000 = 72 000 (đồng).',
          'The hundreds digits are 8, 5, 7 and 9, all 5 or more, so all four prices go up: 13 000 + 30 000 + 9 000 + 20 000 = 72 000 (dong).', FIG['m6-de-round-de2']),
        q('m6-de-round-de3', 'what-if', 'm6-de-round', DE,
          'Giả sử một chiếc thuyền chỉ được chở tối đa 2,5 tấn hàng. Sổ ghi hàng nặng 2,5 tấn, số này đã làm tròn đến hàng phần mười. Thuyền có chắc chắn không chở quá mức không?',
          'Suppose a boat may carry at most 2.5 tonnes. The log says the load is 2.5 tonnes, rounded to the nearest tenth. Is the boat surely within its limit?',
          [
            o('Chắc chắn, vì hàng nặng đúng 2,5 tấn', 'Yes, the load is exactly 2.5 tonnes', 'Số 2,5 đã làm tròn nên chưa chắc là khối lượng thật. Con tìm vài số làm tròn thành 2,5.', 'The number 2.5 is rounded, so it may not be the true mass. Find some numbers that round to 2.5.'), // lỗi: coi số làm tròn là số đúng
            o('Chắc chắn, vì làm tròn luôn làm số lớn lên', 'Yes, rounding always makes numbers larger', 'Làm tròn có lúc tăng, có lúc giảm. Con thử với 2,53 xem sao.', 'Rounding may go up or down. Try it with 2.53.'), // lỗi: tưởng luôn làm tròn lên
            o('Chưa chắc, vì hàng có thể nặng 2,54 tấn', 'Not surely, it could weigh 2.54 tonnes', '2,54 làm tròn thành 2,5 nhưng lớn hơn 2,5.', '2.54 rounds to 2.5 but is more than 2.5.', true),
            o('Chưa chắc, vì hàng có thể nặng 2,56 tấn', 'Not surely, it could weigh 2.56 tonnes', 'Con làm tròn thử 2,56 đến hàng phần mười, xem có ra số ghi trong sổ không.', 'Round 2.56 to the nearest tenth. Does it give the number in the log?') // lỗi: ví dụ không làm tròn về 2,5
          ],
          'Số làm tròn thành 2,5 có thể bé hơn hoặc lớn hơn 2,5 một chút, ví dụ 2,48 hay 2,54. Khi cần an toàn, con dùng số đo thật để so.',
          'A number that rounds to 2.5 may be slightly less or slightly more, such as 2.48 or 2.54. When safety matters, compare the true measurement.')
      ] },

    { id: 'toan6-phan-tram', title: { vi: 'Toán 6 kì 2 · Tỉ số và tỉ số phần trăm', en: 'Maths 6 term 2 · Ratios and percentages' }, goal: GOAL,
      reviews: [PC],
      levels: [
        { key: 'm6-pc-def', title: { vi: 'Tỉ số, tỉ số phần trăm và cách đổi', en: 'Ratios, percentages and converting' }, count: 3 },
        { key: 'm6-pc-calc', title: { vi: 'Tìm phần trăm của một số, tìm cả số', en: 'Finding a percentage or the whole' }, count: 3 },
        { key: 'm6-pc-apply', title: { vi: 'Phần trăm khi mua bán', en: 'Percentages when shopping' }, count: 3 }],
      questions: [
        q('m6-pc-def-de1', 'compute', 'm6-pc-def', PC,
          'Sáng Chủ nhật, Nam đọc sách 40 phút rồi đá bóng 1,5 giờ. Tỉ số của thời gian đọc sách và thời gian đá bóng là bao nhiêu?',
          'On Sunday morning Nam reads for 40 minutes and then plays football for 1.5 hours. What is the ratio of reading time to football time?',
          [
            o('9/4', '9/4', 'Đây là tỉ số của đá bóng và đọc sách. Con giữ đúng thứ tự đề hỏi.', 'This is football to reading. Keep the order in the question.'), // lỗi: đảo thứ tự
            o('4/9', '4/9', '1,5 giờ = 90 phút nên tỉ số là 40/90 = 4/9.', '1.5 hours = 90 minutes, so the ratio is 40/90 = 4/9.', true),
            o('80/3', '80/3', 'Cách này lấy phút chia cho giờ. Hai đại lượng phải cùng đơn vị.', 'This divides minutes by hours. The two quantities must have the same unit.'), // lỗi: 40 : 1,5
            o('4/15', '4/15', 'Cách này đổi 1,5 giờ thành 150 phút. Một giờ chỉ có 60 phút.', 'This changes 1.5 hours into 150 minutes. An hour has only 60 minutes.') // lỗi: đổi sai
          ],
          'Đổi 1,5 giờ = 90 phút. Tỉ số là 40 : 90 = 40/90 = 4/9.',
          'Change 1.5 hours to 90 minutes. The ratio is 40 : 90 = 40/90 = 4/9.'),
        q('m6-pc-def-de2', 'real-world', 'm6-pc-def', PC,
          'Mỗi ô trong hình là một chỗ để xe đạp, chấm xanh là chỗ đã có xe. Số chỗ đã có xe chiếm bao nhiêu phần trăm của cả bãi?',
          'Each square is a space for one bike, and a blue dot means it is taken. What percentage of the spaces are taken?',
          [
            o('9%', '9%', 'Số 9 là số chỗ có xe, chưa phải phần trăm. Con so 9 chỗ với số chỗ của cả bãi.', 'The number 9 counts the taken spaces; it is not a percentage. Compare 9 with all the spaces.'), // lỗi: lấy số đếm làm phần trăm
            o('64%', '64%', 'Đây là phần trăm số chỗ còn trống. Con đếm các ô có chấm xanh.', 'This is the percentage of empty spaces. Count the squares with a blue dot.'), // lỗi: 16/25
            o('36%', '36%', 'Có 9 trong 25 chỗ: 9/25 · 100% = 36%.', 'That is 9 of 25 spaces: 9/25 · 100% = 36%.', true),
            o('56,25%', '56.25%', 'Cách này so chỗ có xe với chỗ trống. Phần trăm của cả bãi phải chia cho số chỗ của cả bãi.', 'This compares taken spaces with empty ones. Divide by the number of all the spaces.') // lỗi: 9/16
          ],
          'Bãi có 5 · 5 = 25 chỗ, 9 chỗ đã có xe. Tỉ số phần trăm là 9/25 · 100% = 36%.',
          'There are 5 · 5 = 25 spaces and 9 are taken. The percentage is 9/25 · 100% = 36%.', FIG['m6-pc-def-de2']),
        q('m6-pc-def-de3', 'explain', 'm6-pc-def', PC,
          'Bốn bạn chạy trên cùng một đường chạy. Bảng ghi phần đường mỗi bạn đã chạy được. Bạn nào chạy được xa nhất?',
          'Four children run the same course. The table shows what part of it each has run. Who has run the farthest?',
          [
            o('Bạn Hà', 'Ha', 'Đổi ra phần trăm: 0,45 = 45%, lớn nhất trong bốn số.', 'As a percentage, 0.45 = 45%, the largest of the four.', true),
            o('Bạn Mi', 'Mi', 'Số 42 trông lớn, nhưng 42% chỉ là 42/100. Con đổi cả bốn số về cùng một dạng.', 'The number 42 looks large, but 42% is only 42/100. Write all four in the same form.'), // lỗi: chỉ nhìn số 42
            o('Bạn Tú', 'Tu', 'Tử 11 và mẫu 25 đều lớn nhưng chưa nói lên điều gì. Con quy đồng về mẫu 100 rồi so.', 'The numbers 11 and 25 are large, but that says little. Change the fraction to hundredths and compare.'), // lỗi: thấy tử lớn
            o('Bạn Vy', 'Vy', 'Mẫu bé không làm phân số này lớn nhất. Con lấy 3 chia cho 8 rồi so với các số kia.', 'A small denominator does not make this the largest. Divide 3 by 8 and compare.') // lỗi: thấy mẫu bé
          ],
          'Đổi cả bốn số ra phần trăm: 0,45 = 45%; 42%; 11/25 = 44%; 3/8 = 37,5%. Hà chạy được xa nhất.',
          'Change all four to percentages: 0.45 = 45%; 42%; 11/25 = 44%; 3/8 = 37.5%. Ha has run the farthest.', FIG['m6-pc-def-de3']),
        q('m6-pc-calc-de1', 'compute', 'm6-pc-calc', PC,
          'Giả sử một hũ sữa chua nặng 140 g, trong đó đường chiếm 15%. Hũ sữa chua có bao nhiêu gam đường?',
          'Suppose a pot of yogurt weighs 140 g and 15% of it is sugar. How many grams of sugar does it have?',
          [
            o('15 g', '15 g', 'Con số 15% là 15 phần trong 100 phần, không phải 15 g.', 'The number 15% means 15 parts out of 100, not 15 g.'), // lỗi: coi % là gam
            o('125 g', '125 g', 'Cách này lấy 140 trừ 15. Muốn tìm phần trăm của một số thì phải nhân.', 'This takes 15 from 140. To find a percentage of a number, multiply.'), // lỗi: trừ
            o('119 g', '119 g', 'Đây là phần không phải đường. Con đọc lại câu hỏi.', 'This is the part that is not sugar. Read the question again.'), // lỗi: tìm 85%
            o('21 g', '21 g', '140 · 15/100 = 21 (g).', '140 · 15/100 = 21 (g).', true)
          ],
          'Tìm 15% của 140: 140 · 15/100 = 21 (g). Nhẩm thử: 10% là 14 g, 5% là 7 g, cộng lại được 21 g.',
          'Find 15% of 140: 140 · 15/100 = 21 (g). Quick check: 10% is 14 g and 5% is 7 g, which make 21 g.'),
        q('m6-pc-calc-de2', 'real-world', 'm6-pc-calc', PC,
          'Bếp ăn đã nấu hết 63 kg gạo, bằng 35% số gạo trong kho như hình. Lúc đầu kho có bao nhiêu ki-lô-gam gạo?',
          'A canteen has cooked 63 kg of rice, which is 35% of its store, as shown. How many kilograms were in the store at first?',
          [
            o('98 kg', '98 kg', 'Cách này lấy 63 cộng 35, tức là cộng ki-lô-gam với phần trăm. Hai số này khác loại.', 'This adds 63 and 35, kilograms and per cent. They are different kinds of numbers.'), // lỗi: cộng
            o('180 kg', '180 kg', '63 : 35/100 = 63 · 100/35 = 180 (kg).', '63 ÷ 35/100 = 63 · 100/35 = 180 (kg).', true),
            o('117 kg', '117 kg', 'Số này là phần gạo chưa nấu. Con tìm cả số gạo lúc đầu.', 'This is the rice not yet cooked. Find all the rice there was at first.'), // lỗi: phần còn lại
            o('22,05 kg', '22.05 kg', 'Đây là 35% của 63, còn ít hơn số gạo đã nấu. Con xem 63 là một phần hay là cả.', 'This is 35% of 63, less than the rice already cooked. Is 63 a part or the whole?') // lỗi: nhân thay vì chia
          ],
          'Biết 35% của một số là 63, số đó là 63 : 35/100 = 180. Thử lại: 180 · 35/100 = 63 (kg).',
          'If 35% of a number is 63, the number is 63 ÷ 35/100 = 180. Check: 180 · 35/100 = 63 (kg).', FIG['m6-pc-calc-de2']),
        q('m6-pc-calc-de3', 'what-if', 'm6-pc-calc', PC,
          'So sánh 40% của 75 và 75% của 40. Kết luận nào đúng?',
          'Compare 40% of 75 with 75% of 40. Which conclusion is correct?',
          [
            o('40% của 75 lớn hơn, vì 75 lớn hơn 40', '40% of 75 is larger, because 75 > 40', 'Số 75 lớn hơn nhưng lại chỉ lấy 40% của nó. Con tính ra từng kết quả.', '75 is larger, but only 40% of it is taken. Work out each result.'), // lỗi: chỉ so hai số gốc
            o('75% của 40 lớn hơn, vì 75% lớn hơn 40%', '75% of 40 is larger, because 75% > 40%', 'Phần trăm lớn hơn nhưng lại tính trên số bé hơn. Con tính ra từng kết quả.', 'The percentage is larger, but it is taken of a smaller number. Work out each result.'), // lỗi: chỉ so phần trăm
            o('Hai số bằng nhau, vì 40 · 75 = 75 · 40', 'They are equal, because 40 · 75 = 75 · 40', 'Cả hai đều bằng 3 000/100 = 30.', 'Both equal 3 000/100 = 30.', true),
            o('Không so sánh được, vì hai phần trăm khác nhau', 'They cannot be compared at all', 'Phần trăm của một số tính ra được một số cụ thể. Có hai số cụ thể là so sánh được.', 'A percentage of a number is itself a number, and any two numbers can be compared.') // lỗi: tưởng không so được
          ],
          '40% của 75 là 75 · 40/100 = 30. 75% của 40 là 40 · 75/100 = 30. Đổi chỗ hai thừa số thì tích không đổi.',
          '40% of 75 is 75 · 40/100 = 30, and 75% of 40 is 40 · 75/100 = 30. Swapping the factors does not change the product.'),
        q('m6-pc-apply-de1', 'real-world', 'm6-pc-apply', PC,
          'Hình ghi giá của một chiếc mũ bảo hiểm (giả sử). Cửa hàng đã giảm bao nhiêu phần trăm so với giá cũ?',
          'The label shows the price of a helmet (suppose). By what percentage of the old price has it been reduced?',
          [
            o('15%', '15%', 'Giảm 36 000 đồng: 36 000/240 000 · 100% = 15%.', 'It drops by 36 000 dong: 36 000/240 000 · 100% = 15%.', true),
            o('85%', '85%', 'Đây là giá mới so với giá cũ. Con tìm số tiền được giảm trước.', 'This compares the new price with the old one. Find the amount taken off first.'), // lỗi: 204/240
            o('36%', '36%', 'Số 36 lấy từ 36 nghìn đồng được giảm. Con còn phải so số tiền ấy với giá cũ.', 'The 36 comes from the 36 thousand dong taken off. Compare that amount with the old price.'), // lỗi: coi nghìn đồng là %
            o('Khoảng 17,6%', 'About 17.6%', 'Cách này chia số tiền được giảm cho giá mới. Con xem đề yêu cầu so với giá nào.', 'This divides the amount taken off by the new price. Which price does the question compare with?') // lỗi: 36/204
          ],
          'Số tiền được giảm là 240 000 − 204 000 = 36 000 (đồng). So với giá cũ: 36 000/240 000 · 100% = 15%.',
          'The amount taken off is 240 000 − 204 000 = 36 000 (dong). Compared with the old price: 36 000/240 000 · 100% = 15%.', FIG['m6-pc-apply-de1']),
        q('m6-pc-apply-de2', 'real-world', 'm6-pc-apply', PC,
          'Giả sử nhà An ăn ở quán hết 350 000 đồng. Quán tính thêm phí phục vụ bằng 8% số tiền ăn. Nhà An phải trả tất cả bao nhiêu tiền?',
          'Suppose An’s family has a meal for 350 000 dong. The restaurant adds a service charge of 8% of the meal price. How much do they pay in all?',
          [
            o('28 000 đồng', '28 000 dong', 'Số này mới là tiền phí phục vụ. Nhà An còn phải trả tiền ăn nữa.', 'This is only the service charge. The meal itself must be paid for too.'), // lỗi: chỉ tính phí
            o('358 000 đồng', '358 000 dong', 'Cách này coi 8% là 8 000 đồng. Con tính 8% của số tiền ăn.', 'This treats 8% as 8 000 dong. Work out 8% of the meal price.'), // lỗi: coi % là nghìn đồng
            o('322 000 đồng', '322 000 dong', 'Cách này trừ tiền phí đi như khi giảm giá. Ở đây quán tính thêm.', 'This subtracts the charge as if it were a discount. Here the restaurant adds it.'), // lỗi: trừ
            o('378 000 đồng', '378 000 dong', 'Phí là 28 000 đồng, cộng với 350 000 đồng tiền ăn.', 'The charge is 28 000 dong, added to 350 000 dong for the meal.', true)
          ],
          'Phí phục vụ: 350 000 · 8/100 = 28 000 (đồng). Tất cả: 350 000 + 28 000 = 378 000 (đồng).',
          'Service charge: 350 000 · 8/100 = 28 000 (dong). Total: 350 000 + 28 000 = 378 000 (dong).'),
        q('m6-pc-apply-de3', 'explain', 'm6-pc-apply', PC,
          'Hai cửa hàng bán cùng một loại đèn học. Cửa hàng A giảm 20%, cửa hàng B giảm 30%. Mua ở đâu rẻ hơn?',
          'Two shops sell the same desk lamp. Shop A takes 20% off and shop B takes 30% off. Where is it cheaper?',
          [
            o('Cửa hàng B, vì được giảm nhiều phần trăm hơn', 'Shop B, as it takes a larger percentage off', '30% của một giá cao vẫn có thể để lại giá đắt hơn. Con xem đề có cho giá trước khi giảm không.', 'After 30% off a high price, the lamp may still cost more. Does the question give the prices before the discount?'), // lỗi: chỉ so phần trăm
            o('Chưa biết, vì chưa rõ giá niêm yết ở hai nơi', 'Unknown: the two list prices are not given', 'Phần trăm giảm tính trên giá niêm yết của từng cửa hàng.', 'Each discount is taken off that shop’s own list price.', true),
            o('Như nhau, vì hai nơi bán cùng một loại đèn', 'The same, as both shops sell the same lamp', 'Cùng loại đèn nhưng mỗi cửa hàng có thể ghi một giá khác nhau.', 'It is the same lamp, but each shop may set its own price.'), // lỗi: tưởng cùng hàng thì cùng giá
            o('Cửa hàng A, vì giảm ít nghĩa là giá vốn đã rẻ', 'Shop A, as a small cut means a low price', 'Giảm ít hay nhiều không cho biết giá lúc đầu. Con tìm xem đề còn thiếu dữ kiện nào.', 'The size of the cut does not tell the starting price. What information is missing?') // lỗi: suy đoán ngoài đề
          ],
          'Ví dụ A niêm yết 200 000 đồng thì còn 160 000 đồng, B niêm yết 250 000 đồng thì còn 175 000 đồng, khi đó A rẻ hơn. Nếu hai giá niêm yết bằng nhau thì B rẻ hơn. Đề thiếu giá niêm yết.',
          'If A lists 200 000 dong, the lamp costs 160 000; if B lists 250 000, it costs 175 000, so A is cheaper. With equal list prices, B is cheaper. The list prices are missing.')
      ] },

    { id: 'toan6-duong-thang-goc', title: { vi: 'Toán 6 kì 2 · Đường thẳng, đoạn thẳng và góc', en: 'Maths 6 term 2 · Lines, segments and angles' }, goal: GOAL,
      reviews: [LI, AN],
      levels: [
        { key: 'm6-li-objects', title: { vi: 'Điểm, đường thẳng và tia', en: 'Points, lines and rays' }, count: 3 },
        { key: 'm6-li-segments', title: { vi: 'Độ dài đoạn thẳng và trung điểm', en: 'Segment lengths and midpoints' }, count: 3 },
        { key: 'm6-an-kinds', title: { vi: 'Góc nhọn, góc vuông, góc tù, góc bẹt', en: 'Acute, right, obtuse and straight angles' }, count: 3 },
        { key: 'm6-an-measure', title: { vi: 'Đo góc và tính số đo góc', en: 'Measuring and finding angles' }, count: 3 }],
      questions: [
        q('m6-li-objects-de1', 'explain', 'm6-li-objects', LI,
          'Nhìn hình, ba điểm nào thẳng hàng?',
          'In the picture, which three points are collinear?',
          [
            o('A, K, B', 'A, K, B', 'Cả ba điểm cùng nằm trên đường thẳng đen.', 'All three points lie on the black line.', true),
            o('A, K, C', 'A, K, C', 'Điểm C nằm trên đường thẳng xanh. Con tìm ba điểm cùng ở trên một đường thẳng.', 'Point C is on the blue line. Look for three points on one and the same line.'), // lỗi: đổi đường ở K
            o('D, K, B', 'D, K, B', 'Đi từ D đến K rồi sang B thì phải đổi hướng ở K. Con đặt thước qua D và K xem sao.', 'Going from D to K and on to B, you turn at K. Lay a ruler through D and K.'), // lỗi: đổi đường ở K
            o('A, C, D', 'A, C, D', 'Hai điểm C và D cùng ở trên một đường thẳng, nhưng con xem A có ở trên đường ấy không.', 'C and D are on one line, but check whether A is on it too.') // lỗi: hai điểm đúng, một điểm lạc
          ],
          'Ba điểm thẳng hàng khi cùng nằm trên một đường thẳng. A, K, B cùng ở trên đường thẳng đen. Ba điểm C, K, D cũng thẳng hàng.',
          'Three points are collinear when they lie on one line. A, K, B are all on the black line. C, K, D are collinear too.', FIG['m6-li-objects-de1']),
        q('m6-li-objects-de2', 'real-world', 'm6-li-objects', LI,
          'Sân trường có bốn gốc cây như hình, không có ba gốc nào thẳng hàng. Cứ qua hai gốc cây, các bạn kẻ một đường thẳng. Kẻ được tất cả bao nhiêu đường thẳng?',
          'A school yard has four trees as shown, no three of them on one line. The children draw a line through every pair of trees. How many lines do they draw?',
          [
            o('4 đường thẳng', '4 lines', 'Cách này chỉ đi vòng quanh bốn cây. Con xem còn cặp cây nào chưa được nối.', 'This only goes round the four trees. Which pairs have not been joined yet?'), // lỗi: quên hai đường chéo
            o('3 đường thẳng', '3 lines', 'Số này là số đường đi qua một gốc cây. Con kể tiếp các cặp không có cây đó.', 'This is the number of lines through one tree. Go on to the pairs without that tree.'), // lỗi: chỉ tính từ một điểm
            o('6 đường thẳng', '6 lines', 'Các cặp là AB, AC, AD, BC, BD, CD.', 'The pairs are AB, AC, AD, BC, BD, CD.', true),
            o('12 đường thẳng', '12 lines', 'Cách này tính đường AB và đường BA là hai đường. Con xem chúng có trùng nhau không.', 'This counts AB and BA as two lines. Are they really different?') // lỗi: đếm hai lần
          ],
          'Qua hai điểm chỉ có một đường thẳng. Bốn điểm cho các cặp AB, AC, AD, BC, BD, CD nên có 6 đường thẳng.',
          'Only one line passes through two points. Four points give the pairs AB, AC, AD, BC, BD, CD, so there are 6 lines.', FIG['m6-li-objects-de2']),
        q('m6-li-objects-de3', 'find-error', 'm6-li-objects', LI,
          'Nam nhìn hình rồi nói: “Đường thẳng a song song với đường thẳng b.” Nhận xét nào đúng?',
          'Nam looks at the picture and says, “Line a is parallel to line b.” Which comment is correct?',
          [
            o('Nam đúng, vì trong hình a và b không gặp nhau', 'Nam is right: a and b do not meet here', 'Hình chỉ vẽ được một phần của hai đường thẳng. Con tưởng tượng chúng kéo dài mãi về hai phía.', 'The picture shows only part of each line. Imagine them going on forever both ways.'), // lỗi: chỉ xét phần đã vẽ
            o('Nam sai, vì kéo dài sang phải thì a và b cắt nhau', 'Nam is wrong: they meet further to the right', 'Hai đường gần nhau dần về bên phải nên sẽ gặp nhau ở ngoài hình.', 'The lines get closer to the right, so they meet outside the picture.', true),
            o('Nam sai, vì hai đường song song phải nằm ngang', 'Nam is wrong: parallel lines must be level', 'Hai đường thẳng nghiêng vẫn có thể song song. Con xem khoảng cách giữa chúng thay đổi thế nào.', 'Slanted lines can be parallel too. Look at how the gap between them changes.'), // lỗi: tưởng song song phải nằm ngang
            o('Nam đúng, vì cả a và b đều là đường thẳng', 'Nam is right: both a and b are straight', 'Hai đường thẳng có thể song song hoặc cắt nhau. Con so khoảng cách ở đầu trái và đầu phải.', 'Two lines may be parallel or may cross. Compare the gap at the left end and at the right end.') // lỗi: đường thẳng nào cũng song song
          ],
          'Hai đường thẳng song song thì không có điểm chung, dù kéo dài đến đâu. Ở đây hai đường gần nhau dần về bên phải, kéo dài thì chúng cắt nhau.',
          'Parallel lines have no common point, however far they go. Here the lines get closer to the right, so they cross when extended.', FIG['m6-li-objects-de3']),
        q('m6-li-segments-de1', 'compute', 'm6-li-segments', LI,
          'Trong hình, điểm M nằm giữa hai điểm A và B. Đoạn thẳng AM dài bao nhiêu?',
          'In the picture, point M is between A and B. How long is segment AM?',
          [
            o('19,6 cm', '19.6 cm', 'Đoạn AM không thể dài hơn cả đoạn AB. Con xem lại nên cộng hay trừ.', 'AM cannot be longer than AB. Decide again whether to add or subtract.'), // lỗi: cộng
            o('7 cm', '7 cm', 'Cách này coi M là trung điểm của AB. Hai đoạn hai bên M có dài bằng nhau không?', 'This treats M as the midpoint of AB. Are the parts on either side of M equal?'), // lỗi: 14 : 2
            o('2,8 cm', '2.8 cm', 'Cách này trừ MB hai lần. Con chỉ bớt đoạn MB một lần.', 'This subtracts MB twice. Take MB away only once.'), // lỗi: 14 − 2 · 5,6
            o('8,4 cm', '8.4 cm', 'AM = AB − MB = 14 − 5,6 = 8,4 (cm).', 'AM = AB − MB = 14 − 5.6 = 8.4 (cm).', true)
          ],
          'M nằm giữa A và B nên AM + MB = AB. Vậy AM = 14 − 5,6 = 8,4 (cm).',
          'M is between A and B, so AM + MB = AB. Therefore AM = 14 − 5.6 = 8.4 (cm).', FIG['m6-li-segments-de1']),
        q('m6-li-segments-de2', 'real-world', 'm6-li-segments', LI,
          'Sợi dây AB căng thẳng, dài 3,2 m. Lan treo chuông ở trung điểm C của đoạn AB, rồi treo đèn ở trung điểm D của đoạn AC. Đèn cách đầu B bao nhiêu mét?',
          'String AB is pulled straight and is 3.2 m long. Lan hangs a bell at the midpoint C of AB, then a lamp at the midpoint D of AC. How far is the lamp from end B?',
          [
            o('2,4 m', '2.4 m', 'AD = 0,8 m nên DB = 3,2 − 0,8 = 2,4 (m).', 'AD = 0.8 m, so DB = 3.2 − 0.8 = 2.4 (m).', true),
            o('0,8 m', '0.8 m', 'Số này là khoảng cách từ đèn đến đầu A. Con đọc lại xem đề hỏi đầu nào.', 'This is the distance from the lamp to end A. Check which end the question asks about.'), // lỗi: lấy AD
            o('1,6 m', '1.6 m', 'Số này là khoảng cách từ chuông đến đầu B. Đèn còn ở xa B hơn chuông.', 'This is the distance from the bell to B. The lamp is farther from B than the bell is.'), // lỗi: lấy CB
            o('4 m', '4 m', 'Đèn treo trên dây nên không thể cách B xa hơn cả chiều dài dây. Con vẽ hình rồi xem lại phép tính.', 'The lamp is on the string, so it cannot be farther from B than the whole length. Draw a picture and check.') // lỗi: 3,2 + 0,8
          ],
          'C là trung điểm của AB nên AC = CB = 1,6 m. D là trung điểm của AC nên DC = 0,8 m. Đèn cách B là DC + CB = 0,8 + 1,6 = 2,4 (m).',
          'C is the midpoint of AB, so AC = CB = 1.6 m. D is the midpoint of AC, so DC = 0.8 m. The lamp is DC + CB = 0.8 + 1.6 = 2.4 (m) from B.'),
        q('m6-li-segments-de3', 'explain', 'm6-li-segments', LI,
          'Bảng ghi độ dài MA, MB, AB trong bốn trường hợp. Trường hợp nào M là trung điểm của đoạn thẳng AB?',
          'The table gives MA, MB and AB in four cases. In which case is M the midpoint of segment AB?',
          [
            o('Trường hợp 1', 'Case 1', 'MA bằng MB, nhưng hai đoạn cộng lại dài hơn AB. M có nằm trên đoạn AB không?', 'MA equals MB, but together they are longer than AB. Is M on segment AB?'), // lỗi: chỉ xét cách đều
            o('Trường hợp 2', 'Case 2', 'MA + MB = AB nên M nằm giữa A và B. Con xem tiếp M có cách đều hai đầu không.', 'MA + MB = AB, so M is between A and B. Now check whether it is equally far from both ends.'), // lỗi: chỉ xét nằm giữa
            o('Trường hợp 3', 'Case 3', 'MA = MB và MA + MB = AB, đủ cả hai điều kiện.', 'MA = MB and MA + MB = AB, so both conditions hold.', true),
            o('Trường hợp 4', 'Case 4', 'Hai độ dài bằng nhau ở đây là MB và AB, không phải MA và MB. Con xem B nằm ở đâu.', 'The equal lengths here are MB and AB, not MA and MB. Think about where B lies.') // lỗi: B mới là trung điểm của MA
          ],
          'M là trung điểm của AB khi M nằm giữa A, B và cách đều A, B. Trường hợp 3 có 4 + 4 = 8 và MA = MB. Ở trường hợp 4, B mới là trung điểm của MA.',
          'M is the midpoint of AB when it lies between A and B and is equally far from both. In case 3, 4 + 4 = 8 and MA = MB. In case 4, B is the midpoint of MA instead.', FIG['m6-li-segments-de3']),
        q('m6-an-kinds-de1', 'explain', 'm6-an-kinds', AN,
          'Mảnh vườn nhà Tí có bốn góc như hình. Góc ở đỉnh nào là góc tù?',
          'Ti’s garden has four corners as shown. Which corner is an obtuse angle?',
          [
            o('Đỉnh A', 'Corner A', 'Góc này khít với góc ê ke. Con tìm góc mở rộng hơn ê ke.', 'This angle fits the corner of a set square exactly. Look for one that opens wider.'), // lỗi: nhầm góc vuông với góc tù
            o('Đỉnh B', 'Corner B', 'Góc này lớn hơn góc vuông và nhỏ hơn góc bẹt.', 'This angle is larger than a right angle and smaller than a straight angle.', true),
            o('Đỉnh C', 'Corner C', 'Góc này gần bằng góc vuông nhưng vẫn hẹp hơn ê ke. Con đặt góc ê ke vào để so.', 'This is close to a right angle but still narrower than a set square. Compare them.'), // lỗi: ước lượng bằng mắt
            o('Đỉnh D', 'Corner D', 'Góc này có hai cạnh dài, nhưng cạnh dài không làm góc lớn hơn. Con nhìn độ mở của góc.', 'The sides here are long, but long sides do not make an angle larger. Look at how wide it opens.') // lỗi: nhìn cạnh dài
          ],
          'So từng góc với góc vuông của ê ke: góc A vuông, góc C và góc D nhọn, chỉ góc B lớn hơn góc vuông.',
          'Compare each corner with a set square: A is a right angle, C and D are acute, and only B is larger than a right angle.', FIG['m6-an-kinds-de1']),
        q('m6-an-kinds-de2', 'real-world', 'm6-an-kinds', AN,
          'Bánh tròn được cắt từ tâm thành 8 miếng bằng nhau. Lan lấy 3 miếng liền nhau, tô vàng trong hình. Góc ở tâm của phần bánh ấy bằng bao nhiêu độ, là góc gì?',
          'A round cake is cut from its centre into 8 equal slices. Lan takes 3 slices side by side, shown in yellow. How large is the angle of this part at the centre, and what kind is it?',
          [
            o('45°, góc nhọn', '45°, acute', 'Số này là góc của một miếng. Lan lấy bao nhiêu miếng?', 'This is the angle of one slice. How many slices does Lan take?'), // lỗi: một miếng
            o('90°, góc vuông', '90°, right', 'Góc này ứng với một phần tư chiếc bánh. Con đếm lại số miếng được tô.', 'This would be a quarter of the cake. Count the yellow slices again.'), // lỗi: hai miếng
            o('180°, góc bẹt', '180°, straight', 'Góc này ứng với nửa chiếc bánh. Phần tô vàng có tới một nửa không?', 'This would be half of the cake. Does the yellow part reach half?'), // lỗi: bốn miếng
            o('135°, góc tù', '135°, obtuse', 'Mỗi miếng 360° : 8 = 45°, ba miếng là 3 · 45° = 135°.', 'Each slice is 360° : 8 = 45°, so three slices make 3 · 45° = 135°.', true)
          ],
          'Cả vòng tròn là 360°, mỗi miếng 360° : 8 = 45°. Ba miếng tạo góc 3 · 45° = 135°. Vì 90° < 135° < 180° nên đó là góc tù.',
          'A full turn is 360°, so each slice is 360° : 8 = 45°. Three slices make 3 · 45° = 135°. Since 90° < 135° < 180°, the angle is obtuse.', FIG['m6-an-kinds-de2']),
        q('m6-an-kinds-de3', 'find-error', 'm6-an-kinds', AN,
          'Khoa nói: “Góc nào lớn hơn 90° cũng là góc tù.” Nhận xét nào đúng?',
          'Khoa says, “Every angle larger than 90° is obtuse.” Which comment is correct?',
          [
            o('Khoa sai, vì góc bẹt 180° không phải góc tù', 'Khoa is wrong: a 180° straight angle is not obtuse', 'Góc bẹt lớn hơn 90° nhưng có tên riêng.', 'A straight angle is larger than 90° but has its own name.', true),
            o('Khoa đúng, vì góc tù luôn lớn hơn góc vuông', 'Khoa is right: obtuse angles exceed right angles', 'Góc tù lớn hơn góc vuông, điều này đúng. Nhưng nói ngược lại thì còn thiếu một giới hạn nữa.', 'Obtuse angles are larger than right angles, true. But the reverse needs one more limit.'), // lỗi: đảo ngược mệnh đề
            o('Khoa sai, vì góc tù phải nhỏ hơn 90°', 'Khoa is wrong: obtuse angles are less than 90°', 'Góc nhỏ hơn 90° có tên khác. Con so góc tù với góc vuông của ê ke.', 'Angles less than 90° have another name. Compare an obtuse angle with a set square.'), // lỗi: nhầm nhọn và tù
            o('Khoa đúng, vì góc bẹt cũng là một góc tù', 'Khoa is right: straight angles are obtuse too', 'Hai cạnh của góc bẹt là hai tia đối nhau. Con nhớ lại góc tù phải nhỏ hơn bao nhiêu độ.', 'The sides of a straight angle are opposite rays. Below how many degrees must an obtuse angle stay?') // lỗi: gộp góc bẹt vào góc tù
          ],
          'Góc tù lớn hơn 90° và nhỏ hơn 180°. Góc bẹt bằng 180° nên lớn hơn 90° mà không phải góc tù.',
          'An obtuse angle is larger than 90° and smaller than 180°. A straight angle is 180°, larger than 90° but not obtuse.'),
        q('m6-an-measure-de1', 'compute', 'm6-an-measure', AN,
          'Trong hình, tia Oz nằm giữa hai tia Ox và Oy, góc xOy bằng 148°. Góc zOy bằng bao nhiêu độ?',
          'In the picture, ray Oz lies between rays Ox and Oy, and angle xOy is 148°. How large is angle zOy?',
          [
            o('211°', '211°', 'Cách này cộng hai góc lại. Góc zOy chỉ là một phần của góc xOy.', 'This adds the two angles. Angle zOy is only a part of angle xOy.'), // lỗi: cộng
            o('85°', '85°', 'Góc zOy = 148° − 63° = 85°.', 'Angle zOy = 148° − 63° = 85°.', true),
            o('117°', '117°', 'Cách này coi góc xOy là góc bẹt. Con xem lại số đo của góc xOy.', 'This treats angle xOy as a straight angle. Check the size of angle xOy.'), // lỗi: 180 − 63
            o('74°', '74°', 'Cách này chia đôi góc xOy. Tia Oz nằm giữa nhưng chưa chắc chia thành hai góc bằng nhau.', 'This halves angle xOy. Ray Oz is in between, but it need not split the angle equally.') // lỗi: 148 : 2
          ],
          'Tia Oz chia góc xOy thành hai phần nên góc xOz + góc zOy = góc xOy. Góc zOy = 148° − 63° = 85°.',
          'Ray Oz splits angle xOy into two parts, so angle xOz + angle zOy = angle xOy. Angle zOy = 148° − 63° = 85°.', FIG['m6-an-measure-de1']),
        q('m6-an-measure-de2', 'what-if', 'm6-an-measure', AN,
          'An đặt cạnh Ox vào vạch 30, không phải vạch 0, như hình. Hai vạch liền nhau cách nhau 10°. Góc xOy bằng bao nhiêu độ?',
          'An puts side Ox on the 30 mark, not on 0, as shown. Neighbouring marks are 10° apart. How large is angle xOy?',
          [
            o('110°', '110°', 'Số này đọc ở cạnh Oy. Nó chỉ là số đo góc khi cạnh Ox nằm ở vạch 0.', 'This is the reading at side Oy. It gives the angle only when side Ox is on 0.'), // lỗi: đọc một số
            o('140°', '140°', 'Cách này cộng số ở hai cạnh. Con đếm xem từ cạnh này đến cạnh kia có bao nhiêu khoảng 10°.', 'This adds the two readings. Count the 10° gaps from one side to the other.'), // lỗi: cộng
            o('80°', '80°', 'Từ vạch 30 đến vạch 110 có 110° − 30° = 80°.', 'From the 30 mark to the 110 mark there are 110° − 30° = 80°.', true),
            o('70°', '70°', 'Cách này lấy từ cạnh Oy đến vạch 180. Phần đó nằm ngoài góc xOy.', 'This measures from side Oy to the 180 mark. That part is outside angle xOy.') // lỗi: 180 − 110
          ],
          'Cạnh Ox ở vạch 30, cạnh Oy ở vạch 110. Góc xOy là phần thước nằm giữa hai cạnh: 110° − 30° = 80°.',
          'Side Ox is at 30 and side Oy is at 110. Angle xOy is the part of the protractor between them: 110° − 30° = 80°.', FIG['m6-an-measure-de2']),
        q('m6-an-measure-de3', 'find-error', 'm6-an-measure', AN,
          'Bốn bạn cùng đo một góc tù bằng thước đo góc. Hà ghi 118°, Mi ghi 117°, Vy ghi 119°, riêng Tú ghi 62°. Nhiều khả năng Tú đã làm gì?',
          'Four children measure the same obtuse angle with protractors. Ha writes 118°, Mi 117°, Vy 119°, but Tu writes 62°. What did Tu most likely do?',
          [
            o('Kéo dài hai cạnh của góc rồi mới đo', 'Made the sides longer before measuring', 'Cạnh dài hay ngắn thì số đo góc vẫn thế. Con so 62 với các số kia và với 180.', 'The angle stays the same however long its sides are. Compare 62 with the other readings and with 180.'), // lỗi: tưởng cạnh dài làm đổi góc
            o('Dùng thước nhỏ hơn thước của các bạn', 'Used a smaller protractor than the others', 'Thước to hay nhỏ đều chia nửa vòng thành 180°. Con xem lại cách đọc số trên thước.', 'Large or small, every protractor divides a half turn into 180°. Think about how the scale is read.'), // lỗi: tưởng cỡ thước làm đổi số đo
            o('Đo đúng, còn ba bạn kia đều đọc sai số', 'Measured correctly; the other three misread', 'Đề nói đây là góc tù. Con so 62° với 90°.', 'The question says the angle is obtuse. Compare 62° with 90°.'), // lỗi: không đối chiếu loại góc
            o('Đọc số ở vòng số ngược lại trên thước', 'Read the ring that runs the other way', '180° − 62° = 118°, đúng bằng số Hà ghi.', '180° − 62° = 118°, exactly what Ha wrote.', true)
          ],
          'Góc tù phải lớn hơn 90° nên 62° không hợp lí. Thước có hai vòng số ngược chiều, 62 và 118 nằm ở cùng một vạch vì 62 + 118 = 180.',
          'An obtuse angle must be more than 90°, so 62° makes no sense. A protractor has two opposite rings; 62 and 118 share one mark because 62 + 118 = 180.')
      ] },

    { id: 'toan6-du-lieu-xac-suat', title: { vi: 'Toán 6 kì 2 · Dữ liệu và xác suất thực nghiệm', en: 'Maths 6 term 2 · Data and experimental probability' }, goal: GOAL,
      reviews: [DA, CH],
      levels: [
        { key: 'm6-da-collect', title: { vi: 'Thu thập và kiểm tra dữ liệu', en: 'Collecting and checking data' }, count: 3 },
        { key: 'm6-da-charts', title: { vi: 'Đọc biểu đồ tranh, cột và cột kép', en: 'Reading pictographs and bar charts' }, count: 3 },
        { key: 'm6-ch-outcomes', title: { vi: 'Kết quả có thể và sự kiện', en: 'Possible outcomes and events' }, count: 3 },
        { key: 'm6-ch-experimental', title: { vi: 'Tính xác suất thực nghiệm', en: 'Finding experimental probability' }, count: 3 }],
      questions: [
        q('m6-da-collect-de1', 'explain', 'm6-da-collect', DA,
          'Lớp 6B thu thập bốn loại dữ liệu về các bạn. Dữ liệu nào là số liệu?',
          'Class 6B collects four kinds of data about its students. Which one is numerical data?',
          [
            o('Phương tiện đến trường của từng bạn', 'How each student gets to school', 'Dữ liệu này ghi bằng chữ, như xe buýt hay đi bộ. Con tìm dữ liệu ghi bằng số.', 'This is written in words, such as bus or on foot. Look for data written as numbers.'), // lỗi: dữ liệu nào cũng là số liệu
            o('Tên bài hát từng bạn thích nhất', 'Each student’s favourite song', 'Tên bài hát là chữ. Đếm được số bạn thích cũng không biến tên bài hát thành số.', 'A song title is words. Counting its fans does not turn the title into a number.'), // lỗi: nhầm dữ liệu với số đếm về nó
            o('Mùa sinh nhật của từng bạn', 'The season of each birthday', 'Xuân, hạ, thu, đông là tên gọi. Con xem câu trả lời của mỗi bạn là số hay chữ.', 'Spring, summer, autumn and winter are names. Would each answer be a number or a word?'), // lỗi: liên tưởng ngày tháng
            o('Số giờ ngủ mỗi đêm của từng bạn', 'Hours each student sleeps a night', 'Mỗi bạn trả lời bằng một số, ví dụ 8 giờ.', 'Each answer is a number, for example 8 hours.', true)
          ],
          'Số liệu là dữ liệu ghi bằng số. Số giờ ngủ là số, còn ba loại kia ghi bằng chữ.',
          'Numerical data is data written as numbers. Hours of sleep are numbers; the other three are written in words.'),
        q('m6-da-collect-de2', 'real-world', 'm6-da-collect', DA,
          'Lớp có 32 bạn, mỗi bạn nộp một phiếu chọn một loại quả. Lớp trưởng ghi bằng vạch đếm như hình. Còn bao nhiêu phiếu chưa được ghi?',
          'A class has 32 students, and each hands in one slip choosing one fruit. The slips are recorded with the tally marks shown. How many slips have not been recorded yet?',
          [
            o('2 phiếu', '2 slips', 'Đã ghi 8 + 11 + 4 + 7 = 30 phiếu, 32 − 30 = 2.', '8 + 11 + 4 + 7 = 30 slips are recorded, and 32 − 30 = 2.', true),
            o('6 phiếu', '6 slips', 'Cách này tính mỗi bó là 4 vạch. Con nhớ đếm cả vạch chéo.', 'This counts each bundle as 4 marks. Remember the slanted mark too.'), // lỗi: bỏ vạch chéo
            o('30 phiếu', '30 slips', 'Số này là số phiếu đã ghi. Con so tiếp với số bạn của lớp.', 'This is how many slips are recorded. Now compare it with the number of students.'), // lỗi: dừng ở tổng
            o('18 phiếu', '18 slips', 'Cách này tính mỗi bó như một phiếu. Con xem một bó có bao nhiêu vạch.', 'This counts each bundle as one slip. How many marks are in a bundle?') // lỗi: bó = 1
          ],
          'Mỗi bó là 5 vạch. Cam 8, xoài 11, ổi 4, dưa hấu 7, tổng cộng 30 phiếu. Lớp có 32 bạn nên còn 32 − 30 = 2 phiếu chưa ghi.',
          'Each bundle is 5 marks. Oranges 8, mangoes 11, guavas 4, melons 7: 30 slips in all. With 32 students, 32 − 30 = 2 slips are not recorded yet.', FIG['m6-da-collect-de2']),
        q('m6-da-collect-de3', 'find-error', 'm6-da-collect', DA,
          'Bình trồng một cây đậu, mỗi tuần đo một lần, ghi vào sổ rồi chép ra bảng như hình. Bình nên làm gì trước khi vẽ biểu đồ?',
          'Binh grows one bean plant, measures it weekly, notes it in a book and copies it into the table shown. What should Binh do before drawing a chart?',
          [
            o('Xoá tuần 3 để các cột trông đều hơn', 'Delete week 3 so the bars look even', 'Bỏ hẳn một tuần thì mất dữ liệu. Con tìm cách biết số đo đúng của tuần ấy.', 'Dropping a week loses data. Look for a way to learn the true measurement.'), // lỗi: xoá dữ liệu lạ
            o('Mở sổ xem lại số đo của tuần 3', 'Look up week 3 in the notebook', 'Tuần 3 ghi 115 cm mà tuần 4 chỉ 15,5 cm, có thể chép sót dấu phẩy.', 'Week 3 says 115 cm but week 4 only 15.5 cm; a decimal point may be missing.', true),
            o('Tự thay bằng số ở giữa tuần 2 và tuần 4', 'Use a number between weeks 2 and 4', 'Số tự nghĩ ra không phải số đo được. Con xem còn chỗ nào lưu số đo thật.', 'A made-up number is not a measurement. Where else is the true one kept?'), // lỗi: bịa số
            o('Giữ nguyên, vì cây có thể lớn vọt lên', 'Keep it, as plants can shoot up', 'Nếu cây cao vọt như thế thì tuần sau có thấp xuống được không? Con so với tuần 4.', 'If the plant shot up like that, could it be so short a week later? Compare with week 4.') // lỗi: chấp nhận số vô lí
          ],
          'Cây không thể cao 115 cm rồi tuần sau chỉ còn 15,5 cm. Gặp số vô lí thì xem lại nguồn ghi ban đầu, không xoá và không tự đặt số.',
          'A plant cannot be 115 cm tall and then 15.5 cm a week later. When a number makes no sense, check the original record; do not delete it or make one up.', FIG['m6-da-collect-de3']),
        q('m6-da-charts-de1', 'compute', 'm6-da-charts', DA,
          'Biểu đồ tranh cho biết số cây ba tổ đã trồng (giả sử). Cả ba tổ trồng được tất cả bao nhiêu cây?',
          'The pictograph shows how many trees three teams planted (suppose). How many trees did they plant in all?',
          [
            o('72 cây', '72 trees', 'Cách này bỏ qua nửa hình của tổ 2. Nửa hình cũng ứng với một số cây.', 'This leaves out the half circle of team 2. Half a circle also stands for some trees.'), // lỗi: bỏ nửa hình
            o('80 cây', '80 trees', 'Cách này tính nửa hình như một hình đủ. Con xem lại hàng của tổ 2.', 'This counts the half circle as a full one. Look at team 2 again.'), // lỗi: nửa hình = 1 hình
            o('76 cây', '76 trees', '9 hình đủ là 72 cây, nửa hình là 4 cây.', '9 full circles are 72 trees and the half circle is 4 trees.', true),
            o('73 cây', '73 trees', 'Cách này tính nửa hình là 1 cây. Con xem chú thích, một hình ứng với bao nhiêu cây.', 'This counts the half circle as 1 tree. Check the key: how many trees is one circle?') // lỗi: nửa hình = 1 cây
          ],
          'Tổ 1: 3 · 8 = 24 cây. Tổ 2: 2 · 8 + 4 = 20 cây. Tổ 3: 4 · 8 = 32 cây. Tất cả: 24 + 20 + 32 = 76 cây.',
          'Team 1: 3 · 8 = 24 trees. Team 2: 2 · 8 + 4 = 20 trees. Team 3: 4 · 8 = 32 trees. In all: 24 + 20 + 32 = 76 trees.', FIG['m6-da-charts-de1']),
        q('m6-da-charts-de2', 'real-world', 'm6-da-charts', DA,
          'Biểu đồ ghi số khách của bốn chuyến xe buýt (giả sử). Chuyến đông khách nhất hơn chuyến vắng khách nhất bao nhiêu người?',
          'The chart shows the passengers on four bus trips (suppose). How many more people were on the busiest trip than on the quietest?',
          [
            o('30 người', '30 people', 'Cách này đọc cột thấp nhất là 10. Đỉnh cột ấy nằm giữa hai vạch, con đọc lại.', 'This reads the lowest bar as 10. Its top is between two lines, so read it again.'), // lỗi: đọc xuống vạch dưới
            o('25 người', '25 people', 'Đông nhất 40 khách, vắng nhất 15 khách: 40 − 15 = 25.', 'The busiest had 40 and the quietest 15: 40 − 15 = 25.', true),
            o('20 người', '20 people', 'Cách này đọc cột thấp nhất là 20. Đỉnh cột ấy nằm giữa hai vạch, con đọc lại.', 'This reads the lowest bar as 20. Its top is between two lines, so read it again.'), // lỗi: đọc lên vạch trên
            o('5 người', '5 people', 'Cách này so hai cột cao nhất. Con tìm cột thấp nhất rồi mới so.', 'This compares the two tallest bars. Find the lowest bar and compare with that.') // lỗi: 40 − 35
          ],
          'Chuyến 2 đông nhất, 40 khách. Chuyến 3 vắng nhất, đỉnh cột ở chính giữa vạch 10 và vạch 20 nên có 15 khách. Hơn nhau 40 − 15 = 25 người.',
          'Trip 2 was busiest with 40. Trip 3 was quietest; its bar ends half way between 10 and 20, so 15. The difference is 40 − 15 = 25 people.', FIG['m6-da-charts-de2']),
        q('m6-da-charts-de3', 'explain', 'm6-da-charts', DA,
          'Biểu đồ ghi số bạn nam và bạn nữ học bơi ở ba lớp (giả sử). Câu nào đúng?',
          'The chart shows the boys and girls who take swimming in three classes (suppose). Which statement is true?',
          [
            o('Lớp 6B có nhiều bạn học bơi nhất', 'Class 6B has the most swimmers', 'Lớp 6B có 18 + 14 = 32 bạn, 6A có 28, 6C có 24.', 'Class 6B has 18 + 14 = 32, 6A has 28 and 6C has 24.', true),
            o('Lớp nào cũng có nam nhiều hơn nữ', 'Every class has more boys than girls', 'Con xem lại lớp 6A: cột nào cao hơn, và theo chú thích thì đó là cột của ai?', 'Look at 6A again: which bar is taller, and whose bar is it in the key?'), // lỗi: suy từ hai lớp
            o('Cả ba lớp có tất cả 44 bạn nữ', 'The three classes have 44 girls in all', 'Số này là tổng ba cột nam. Con xem lại chú thích màu.', 'This is the total of the three boys’ bars. Check the colours in the key.'), // lỗi: nhầm chú thích
            o('Lớp 6A đông hơn lớp 6C đúng 2 bạn', 'Class 6A has exactly 2 more than 6C', 'Cách này chỉ so cột cao nhất của mỗi lớp. Con cộng cả nam và nữ rồi mới so.', 'This compares only the tallest bar of each class. Add boys and girls before comparing.') // lỗi: 16 − 14
          ],
          '6A: 12 + 16 = 28 bạn. 6B: 18 + 14 = 32 bạn. 6C: 14 + 10 = 24 bạn. Lớp 6B đông nhất. Cả ba lớp có 40 bạn nữ và 44 bạn nam.',
          '6A: 12 + 16 = 28. 6B: 18 + 14 = 32. 6C: 14 + 10 = 24. Class 6B has the most. In all there are 40 girls and 44 boys.', FIG['m6-da-charts-de3']),
        q('m6-ch-outcomes-de1', 'explain', 'm6-ch-outcomes', CH,
          'Các thẻ trong hình úp xuống rồi trộn đều. Con rút một thẻ và ghi lại chữ cái trên thẻ. Có bao nhiêu kết quả có thể?',
          'The cards shown are turned face down and mixed. You draw one and write down its letter. How many possible outcomes are there?',
          [
            o('8 kết quả', '8 outcomes', 'Số này là số thẻ. Con chỉ ghi chữ cái, nên hai thẻ cùng chữ cho cùng một kết quả.', 'This is the number of cards. Only the letter is written, so two cards with the same letter give one outcome.'), // lỗi: đếm thẻ
            o('4 kết quả', '4 outcomes', 'Cách này bỏ mất những chữ xuất hiện hai lần. Những chữ ấy vẫn rút được.', 'This leaves out the letters that appear twice. Those can still be drawn.'), // lỗi: bỏ chữ lặp
            o('6 kết quả', '6 outcomes', 'Có thể ra N, H, A, T, R, G.', 'It can be N, H, A, T, R or G.', true),
            o('1 kết quả', '1 outcome', 'Rút một thẻ thì ra một chữ, nhưng câu hỏi là có thể ra những chữ nào.', 'One draw gives one letter, but the question asks which letters could come up.') // lỗi: nhầm với một lần rút
          ],
          'Chỉ ghi chữ cái nên kể các chữ khác nhau: N, H, A, T, R, G. Chữ N và chữ A có hai thẻ nhưng mỗi chữ chỉ tính một kết quả.',
          'Only the letter is written, so list the different letters: N, H, A, T, R, G. N and A have two cards each but count once.', FIG['m6-ch-outcomes-de1']),
        q('m6-ch-outcomes-de2', 'real-world', 'm6-ch-outcomes', CH,
          'Trong một trò chơi, con gieo một con xúc xắc và được đi tiếp khi số chấm là ước của 4. Có bao nhiêu mặt của xúc xắc giúp con được đi tiếp?',
          'In a game you roll one die and may move on when the number of dots is a divisor of 4. How many faces of the die let you move on?',
          [
            o('4 mặt', '4 faces', 'Cách này lấy mọi số từ 1 đến 4. Con thử lấy 4 chia cho từng số xem có hết không.', 'This takes every number from 1 to 4. Try dividing 4 by each of them.'), // lỗi: hiểu là không quá 4
            o('2 mặt', '2 faces', 'Cách này còn sót. Con nhớ rằng 1 và chính số đó cũng là ước.', 'Something is missing. Remember that 1 and the number itself are divisors too.'), // lỗi: quên một ước
            o('1 mặt', '1 face', 'Cách này tìm bội của 4 trên xúc xắc. Ước của 4 là số mà 4 chia hết cho nó.', 'This looks for multiples of 4 on the die. A divisor of 4 is a number that divides 4 exactly.'), // lỗi: nhầm bội với ước
            o('3 mặt', '3 faces', 'Ước của 4 là 1, 2, 4, đều có trên xúc xắc.', 'The divisors of 4 are 1, 2 and 4, all of which are on the die.', true)
          ],
          'Xúc xắc có các mặt 1, 2, 3, 4, 5, 6 chấm. Sự kiện “số chấm là ước của 4” xảy ra khi ra mặt 1, 2 hoặc 4 chấm.',
          'A die has faces with 1, 2, 3, 4, 5, 6 dots. The event “the number of dots is a divisor of 4” happens with 1, 2 or 4 dots.'),
        q('m6-ch-outcomes-de3', 'what-if', 'm6-ch-outcomes', CH,
          'Hộp có 3 bút xanh, 2 bút đỏ và 1 bút đen. Minh nhắm mắt lấy ra được bút đen và không trả lại. Minh lấy thêm một bút nữa thì có thể được bút màu gì?',
          'A box has 3 blue pens, 2 red pens and 1 black pen. With eyes closed, Minh takes out the black pen and does not put it back. What colour could the next pen be?',
          [
            o('Bút xanh hoặc bút đỏ', 'Blue or red', 'Trong hộp chỉ còn bút xanh và bút đỏ.', 'Only blue and red pens are left in the box.', true),
            o('Bút xanh, bút đỏ hoặc bút đen', 'Blue, red or black', 'Con đếm lại số bút đen còn trong hộp sau lần lấy đầu.', 'Count the black pens left in the box after the first draw.'), // lỗi: quên không trả lại
            o('Chỉ bút xanh, vì còn nhiều nhất', 'Only blue, the most common', 'Còn nhiều hơn chỉ làm bút ấy dễ được lấy hơn. Những bút khác vẫn có thể được lấy.', 'Being more common only makes it easier to draw. Other pens can still come out.'), // lỗi: nhầm hay gặp với chắc chắn
            o('Chỉ bút đỏ, vì chưa lấy lần nào', 'Only red, not yet drawn', 'Chưa ra lần nào không có nghĩa là lần sau phải ra. Con xem trong hộp còn những bút gì.', 'Not having come out yet does not mean it must be next. See which pens are still in the box.') // lỗi: tưởng phải đến lượt
          ],
          'Các kết quả có thể tuỳ vào trong hộp còn gì. Bút đen duy nhất đã lấy ra nên còn 3 bút xanh và 2 bút đỏ.',
          'The possible outcomes depend on what is left in the box. The only black pen is out, so 3 blue and 2 red pens remain.'),
        q('m6-ch-experimental-de1', 'compute', 'm6-ch-experimental', CH,
          'Mỗi sáng đến ngã tư, Mai ghi màu đèn đang sáng vào bảng (giả sử). Xác suất thực nghiệm của sự kiện “gặp đèn đỏ” là bao nhiêu?',
          'Every morning at a crossroads, Mai records which light is on (suppose). What is the experimental probability of the event “the light is red”?',
          [
            o('0,11', '0.11', 'Cách này coi Mai đã ghi 100 ngày. Con cộng cả bảng để biết số ngày thật.', 'This assumes 100 days were recorded. Add up the table to find the real number of days.'), // lỗi: 11/100
            o('0,44', '0.44', '11 : (12 + 2 + 11) = 11 : 25 = 0,44.', '11 : (12 + 2 + 11) = 11 : 25 = 0.44.', true),
            o('0,56', '0.56', 'Đây là của sự kiện “không gặp đèn đỏ”. Con đọc lại tên sự kiện.', 'This is for the event “the light is not red”. Read the event again.'), // lỗi: 14/25
            o('0,48', '0.48', 'Cách này lấy số ngày của cột bên cạnh. Con dò lại đúng cột màu đỏ.', 'This uses the days from another column. Find the red column again.') // lỗi: 12/25
          ],
          'Mai đã ghi 12 + 2 + 11 = 25 ngày, có 11 ngày gặp đèn đỏ. Xác suất thực nghiệm là 11 : 25 = 0,44.',
          'Mai recorded 12 + 2 + 11 = 25 days, and the light was red on 11. The experimental probability is 11 : 25 = 0.44.', FIG['m6-ch-experimental-de1']),
        q('m6-ch-experimental-de2', 'what-if', 'm6-ch-experimental', CH,
          'Ở hội chợ, vòng quay được quay 60 lần. Xác suất thực nghiệm của sự kiện “trúng quà” là 0,35 (giả sử). Có bao nhiêu lần trúng quà?',
          'At a fair, a wheel is spun 60 times. The experimental probability of “winning a gift” is 0.35 (suppose). How many spins won a gift?',
          [
            o('35 lần', '35 spins', 'Số này chỉ đúng khi quay 100 lần. Con xem vòng quay được quay bao nhiêu lần.', 'This would be right for 100 spins. How many times was the wheel spun?'), // lỗi: coi n = 100
            o('39 lần', '39 spins', 'Số này là số lần không trúng quà. Con đọc lại câu hỏi.', 'This is the number of spins that did not win. Read the question again.'), // lỗi: phần còn lại
            o('25 lần', '25 spins', 'Cách này lấy 60 trừ 35. Xác suất thực nghiệm là số lần trúng chia cho số lần quay, con làm ngược lại phép chia ấy.', 'This takes 35 from 60. The probability is wins divided by spins, so undo that division.'), // lỗi: 60 − 35
            o('21 lần', '21 spins', '60 · 0,35 = 21, thử lại 21 : 60 = 0,35.', '60 · 0.35 = 21; check: 21 : 60 = 0.35.', true)
          ],
          'Số lần trúng chia cho 60 thì được 0,35, nên số lần trúng là 60 · 0,35 = 21.',
          'The number of wins divided by 60 is 0.35, so the number of wins is 60 · 0.35 = 21.'),
        q('m6-ch-experimental-de3', 'explain', 'm6-ch-experimental', CH,
          'Tùng quay đĩa trong hình nhiều lần, ghi được 18 lần mũi tên chỉ vào phần đỏ. Xác suất thực nghiệm của sự kiện “chỉ vào phần đỏ” là bao nhiêu?',
          'Tung spins the disc shown many times and records 18 times when the pointer shows red. What is the experimental probability of “the pointer shows red”?',
          [
            o('Bằng 0,25, vì đĩa có 4 phần bằng nhau', 'It is 0.25, as there are 4 equal parts', 'Xác suất thực nghiệm tính từ số lần đã thử, không tính từ hình vẽ của đĩa. Con cần những số nào?', 'Experimental probability comes from the trials, not from the look of the disc. Which numbers do you need?'), // lỗi: dựa vào hình đĩa
            o('Bằng 0,18, vì 18 lần là 18 phần trăm', 'It is 0.18, as 18 times means 18%', 'Cách này coi Tùng đã quay 100 lần. Con tìm xem đề có nói số lần quay không.', 'This assumes 100 spins. Does the question say how many spins there were?'), // lỗi: coi n = 100
            o('Chưa tính được, vì thiếu tổng số lần quay', 'Unknown, as the number of spins is missing', 'Phải lấy 18 chia cho tổng số lần quay mà đề chưa cho.', '18 must be divided by the total number of spins, which is not given.', true),
            o('Bằng 18, vì mũi tên chỉ phần đỏ 18 lần', 'It is 18, as red came up 18 times', 'Số này là số lần sự kiện xảy ra. Xác suất thực nghiệm không thể lớn hơn 1.', 'This is how often the event happened. An experimental probability cannot be more than 1.') // lỗi: lấy k
          ],
          'Xác suất thực nghiệm là số lần xảy ra chia cho số lần thử. Mới biết sự kiện xảy ra 18 lần, chưa biết tổng số lần quay nên chưa tính được.',
          'Experimental probability is the number of times the event happens divided by the number of trials. Only the 18 is known, not the total, so it cannot be found.', FIG['m6-ch-experimental-de3'])
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6HocKi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
