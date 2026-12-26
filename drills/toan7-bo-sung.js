/* Luyện bổ sung Toán 7: 19 kĩ năng chưa có câu luyện, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 38 câu, 3 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 11 bài lessons/m7-* nêu ở `review`. Số liệu đời thường tự đặt ghi “giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/khoahoc4-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" trước lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-bo-sung.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối. */
  function table(edges, heads, rows) {
    var H = 42, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = box(x0, y0, x1 - x0, H, '#e0f2fe', LINE, 0, ' data-mid="head"');
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += sw(mid(i), y0 + H / 2 + 7, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + (k + 1) * H;
      s += box(x0, y, x1 - x0, H, '#ffffff', LINE, 0, ' data-mid="row"');
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : tx(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }

  /* ---------- hình ---------- */
  var FIG = {};
  /** Điểm có tên. */
  function pt(x, y, s, dx, dy) { return dot(x, y, 4, INK, INK, ' data-pt="' + s + '"') + tx(x + dx, y + dy, s); }
  function seg(p, q, k, c, w, ex) { return ln(p[0], p[1], q[0], q[1], c || INK, w || 3, ' data-seg="' + k + '"' + (ex || '')); }
  function poly(ps, fill, stroke, ex) { return path('M' + ps.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join(' L') + ' Z', fill, stroke, 3, ex); }
  /** Cung góc tại p, từ hướng a tới hướng b (độ, ngược chiều kim đồng hồ). */
  function arc(p, r, a, b, c) {
    var f = function (t) { return r1(p[0] + r * Math.cos(t * Math.PI / 180)) + ' ' + r1(p[1] - r * Math.sin(t * Math.PI / 180)); };
    return path('M' + f(a) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(b), 'none', c || '#dc2626', 2.5);
  }
  /** Dấu góc vuông tại p, hai cạnh theo hướng a và b (độ). */
  function sq(p, a, b) {
    var f = function (t) { return [13 * Math.cos(t * Math.PI / 180), -13 * Math.sin(t * Math.PI / 180)]; }, u = f(a), v = f(b);
    return path('M' + r1(p[0] + u[0]) + ' ' + r1(p[1] + u[1]) + ' L' + r1(p[0] + u[0] + v[0]) + ' ' + r1(p[1] + u[1] + v[1]) + ' L' + r1(p[0] + v[0]) + ' ' + r1(p[1] + v[1]), 'none', '#dc2626', 2.5, ' data-part="right"');
  }

  /* Cọc cao 9 dm, bóng 12 dm; cây bóng 36 dm. Tỉ lệ 6 điểm ảnh cho 1 dm. */
  FIG.shadow = (function () {
    var y = 206, s = ln(14, y, 386, y, SOFT, 3);
    s += path('M100 206 L28 206 L100 152 Z', '#e2e8f0', 'none') + path('M358 206 L142 206 L358 44 Z', '#e2e8f0', 'none');
    s += ln(100, 152, 28, 206, '#f59e0b', 2, ' stroke-dasharray="6 5"') + ln(358, 44, 142, 206, '#f59e0b', 2, ' stroke-dasharray="6 5"');
    s += ln(100, 206, 100, 152, '#92400e', 6, ' data-part="pole"') + ln(28, 206, 100, 206, INK, 5, ' data-part="pole-shadow"') + ln(358, 206, 358, 44, '#15803d', 7, ' data-part="tree"') + ln(142, 206, 358, 206, INK, 5, ' data-part="tree-shadow"');
    return fig(276, s + tx(110, 182, '9 dm', 'start') + tx(64, 232, '12 dm') + tx(250, 232, '36 dm') + tx(340, 130, '?', 'end') + sw(82, 140, 'Cọc', 'Pole') + sw(296, 54, 'Cây', 'Tree') + sw(200, 260, 'Hai cái bóng trên mặt đất', 'The two shadows on the ground'),
      'Dưới nắng, một cái cọc cao 9 dm có bóng dài 12 dm. Một cái cây chưa biết chiều cao có bóng dài 36 dm.', 'In sunshine, a pole 9 dm high has a shadow 12 dm long. A tree of unknown height has a shadow 36 dm long.');
  })();

  /* Thanh 12 ô: 5 ô khay A, 7 ô khay B. */
  FIG.eggs = (function () {
    var s = '', i;
    for (i = 0; i < 12; i++) s += box(26 + i * 29, 62, 29, 46, i < 5 ? '#93c5fd' : '#fdba74', INK, 0, ' data-cell="' + (i < 5 ? 'A' : 'B') + '"');
    s += path('M26 54 L26 44 L374 44 L374 54', 'none', SOFT, 2.5) + path('M26 116 L26 126 L171 126 L171 116', 'none', SOFT, 2.5) + path('M171 116 L171 126 L374 126 L374 116', 'none', SOFT, 2.5);
    return fig(166, s + sw(200, 34, '84 quả trứng', '84 eggs') + sw(98.5, 150, 'Khay A', 'Tray A') + sw(272.5, 150, 'Khay B', 'Tray B'), 'Thanh 84 quả trứng chia thành các ô bằng nhau. Khay A có 5 ô, khay B có 7 ô.', 'A bar of 84 eggs split into equal cells. Tray A has 5 cells and tray B has 7 cells.');
  })();

  FIG.kind = fig(112, table([14, 74, 152, 230, 308, 386], [['x', 'x'], ['2', '2'], ['4', '4'], ['5', '5'], ['10', '10']], [['y', '30', '15', '12', '6']]),
    'Bảng giá trị. Hàng x: 2, 4, 5, 10. Hàng y: 30, 15, 12, 6.', 'A table of values. Row x: 2, 4, 5, 10. Row y: 30, 15, 12, 6.');
  FIG.candle = fig(112, table([14, 176, 246, 316, 386], [['x (giờ)', 'x (hours)'], ['1', '1'], ['2', '2'], ['4', '4']], [['y (cm)', '21', '18', '12']]),
    'Bảng: sau x = 1, 2, 4 giờ thì nến còn cao y = 21, 18, 12 cm.', 'Table: after x = 1, 2, 4 hours the candle is y = 21, 18, 12 cm high.');

  /* Hai viên gạch vuông cạnh 30 cm và 40 cm, 4 điểm ảnh cho 1 cm. */
  FIG.tiles = (function () {
    var s = box(40, 64, 120, 120, '#fde68a', INK, 0, ' data-tile="30"') + box(210, 24, 160, 160, '#bae6fd', INK, 0, ' data-tile="40"');
    return fig(246, s + tx(100, 208, '30 cm') + tx(290, 208, '40 cm') + sw(100, 232, '160 viên', '160 tiles') + sw(290, 232, '? viên', '? tiles'), 'Hai loại gạch vuông. Gạch cạnh 30 cm cần 160 viên. Gạch cạnh 40 cm chưa biết cần bao nhiêu viên.', 'Two kinds of square tile. The 30 cm tiles need 160 tiles. For the 40 cm tiles the number is unknown.');
  })();

  /* Bốn vòng quay: 1 chia bốn, 2 chia năm không đều, 3 chia năm đều, 4 chia sáu. */
  FIG.spinners = (function () {
    var s = '', cols = ['#93c5fd', '#fdba74', '#86efac', '#f9a8d4', '#fde68a', '#c4b5fd'];
    [[90, 90, 90, 90], [150, 60, 60, 45, 45], [72, 72, 72, 72, 72], [60, 60, 60, 60, 60, 60]].forEach(function (a, i) {
      var cx = 106 + (i % 2) * 210, cy = 86 + Math.floor(i / 2) * 160, r = 68, t = 90;
      a.forEach(function (d, k) {
        var f = function (u) { return r1(cx + r * Math.cos(u * Math.PI / 180)) + ' ' + r1(cy - r * Math.sin(u * Math.PI / 180)); }, m = (t - d / 2) * Math.PI / 180;
        s += path('M' + cx + ' ' + cy + ' L' + f(t) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(t - d) + ' Z', cols[k], INK, 2, ' data-spin="' + (i + 1) + '"') + tx(cx + 45 * Math.cos(m), cy - 45 * Math.sin(m) + 7, String(k + 1));
        t -= d;
      });
      s += tag(cx - 84, cy - 52, String(i + 1));
    });
    return fig(326, s, 'Bốn vòng quay, mỗi vòng chia thành các ô có đánh số. Vòng 1 có bốn ô rộng như nhau. Vòng 2 có năm ô, ô 1 rộng nhất. Vòng 3 có năm ô rộng như nhau. Vòng 4 có sáu ô rộng như nhau.', 'Four spinners, each split into numbered sectors. Spinner 1 has four equal sectors. Spinner 2 has five sectors and sector 1 is the widest. Spinner 3 has five equal sectors. Spinner 4 has six equal sectors.');
  })();

  /* Tấm bìa cắt bốn góc vuông. */
  FIG.sheet = (function () {
    var x0 = 60, y0 = 48, w = 280, h = 168, c = 36, s = '';
    s += box(x0, y0, w, h, '#fef3c7', INK, 0, ' data-part="sheet"');
    [[x0, y0], [x0 + w - c, y0], [x0, y0 + h - c], [x0 + w - c, y0 + h - c]].forEach(function (p) { s += box(p[0], p[1], c, c, '#ffffff', '#dc2626', 0, ' data-part="corner" stroke-dasharray="5 4"') + tx(p[0] + c / 2, p[1] + c / 2 + 7, '3'); });
    return fig(252, s + tx(200, 38, 'x') + tx(44, 139, 'y') + sw(200, 240, 'Đơn vị: cm', 'Unit: cm'), 'Tấm bìa hình chữ nhật dài x, rộng y. Ở mỗi góc có một hình vuông cạnh 3 cm sẽ bị cắt đi.', 'A rectangular sheet x long and y wide. At every corner there is a square of side 3 cm to be cut away.');
  })();

  FIG.values = fig(112, table([14, 122, 188, 254, 320, 386], [['x', 'x'], ['−2', '−2'], ['−1', '−1'], ['1', '1'], ['2', '2']], [['Q(x)', '2', '−5', '5', '14']]),
    'Bảng giá trị của Q(x). x = −2 ghi 2; x = −1 ghi −5; x = 1 ghi 5; x = 2 ghi 14.', 'Table of values of Q(x). At x = −2 it says 2; at x = −1, −5; at x = 1, 5; at x = 2, 14.');

  /* Tam giác vẽ khi x = 4: cạnh 8, 7 và 11, mỗi đơn vị 24 điểm ảnh. */
  FIG.perim = (function () {
    var k = 24, a = 11, b = 8, c = 7, X = (b * b + a * a - c * c) / (2 * a), Y = Math.sqrt(b * b - X * X), B = [68, 184], C = [68 + a * k, 184], A = [68 + X * k, 184 - Y * k];
    return fig(250, poly([A, B, C], '#dcfce7', INK, ' data-part="tri"') + tx((A[0] + B[0]) / 2 - 12, (A[1] + B[1]) / 2 - 2, 'x + 4', 'end') + tx((A[0] + C[0]) / 2 + 12, (A[1] + C[1]) / 2 - 2, '2x − 1', 'start') + tx(200, 210, '?') + sw(200, 236, 'Chu vi: 5x + 6', 'Perimeter: 5x + 6'),
      'Một tam giác có hai cạnh là x + 4 và 2x − 1, cạnh dưới ghi dấu hỏi. Chu vi là 5x + 6.', 'A triangle with two sides x + 4 and 2x − 1; the bottom side has a question mark. The perimeter is 5x + 6.');
  })();

  FIG.grid = fig(154, table([60, 153, 246, 340], [['·', '·'], ['x', 'x'], ['−2', '−2']], [['x', 'x²', '−2x'], ['6', '6x', '?']]),
    'Bảng tích của x + 6 và x − 2. Các ô ghi x², −2x, 6x, ô cuối ghi dấu hỏi.', 'Product table of x + 6 and x − 2. The cells show x², −2x, 6x; the last one has a question mark.');

  /* Sân vẽ khi x = 5: 12 × 5, nới thêm 3; 21 điểm ảnh cho 1 đơn vị. */
  FIG.yard = (function () {
    var s = box(80, 46, 252, 105, '#bbf7d0', INK, 0, ' data-part="old"') + box(80, 151, 252, 63, '#fed7aa', '#c2410c', 0, ' data-part="new"');
    return fig(236, s + tx(206, 36, 'x + 7') + tx(64, 105, 'x', 'end') + tx(64, 189, '3', 'end') + sw(206, 105, 'Sân cũ', 'Old yard') + sw(206, 189, 'Phần thêm', 'New part'), 'Sân cũ là hình chữ nhật dài x + 7, rộng x. Phần thêm nằm sát cạnh dài, rộng 3.', 'The old yard is a rectangle x + 7 long and x wide. The new part lies along the long side and is 3 wide.');
  })();

  /* Đặt tính (2x² + 9x + 11) : (x + 3), mới xong vòng đầu. */
  FIG.long = (function () {
    var s = '', row = function (y, a) { a.forEach(function (t, i) { if (t) s += tx([86, 152, 218][i], y, t, 'end'); }); };
    row(48, ['2x²', '+ 9x', '+ 11']); row(80, ['2x²', '+ 6x', '']);
    s += tx(34, 66, '−') + ln(44, 92, 226, 92, INK, 2.5) + ln(242, 26, 242, 128, INK, 2.5) + ln(242, 60, 376, 60, INK, 2.5) + tx(258, 48, 'x + 3', 'start') + tx(258, 88, '2x + …', 'start') + tx(152, 122, '?', 'end');
    return fig(146, s, 'Đặt tính 2x² + 9x + 11 chia cho x + 3. Thương mới có hạng tử 2x. Dòng trừ là 2x² + 6x, phần còn lại ghi dấu hỏi.', 'Long division of 2x² + 9x + 11 by x + 3. So far the quotient has the term 2x. The line being subtracted is 2x² + 6x and what is left has a question mark.');
  })();

  /* Tam giác ∠A = 48°, ∠B = 61°. */
  FIG.angles = (function () {
    var A = [80, 200], B = [320, 200], r = Math.PI / 180, L = 240 * Math.sin(61 * r) / Math.sin(71 * r), C = [80 + L * Math.cos(48 * r), 200 - L * Math.sin(48 * r)];
    return fig(230, poly([A, B, C], '#e0f2fe', INK, ' data-part="tri"') + arc(A, 30, 0, 48) + arc(B, 30, 119, 180) + tx(118, 188, '48°', 'start') + tx(284, 188, '61°', 'end') + tx(60, 208, 'A') + tx(340, 208, 'B') + tx(C[0], C[1] - 10, 'C'),
      'Tam giác ABC có góc A bằng 48° và góc B bằng 61°.', 'Triangle ABC with angle A equal to 48° and angle B equal to 61°.');
  })();

  /* Đường thẳng d nghiêng 25°, Q là chân đường vuông góc, P thẳng đứng dưới A. */
  FIG.slant = (function () {
    var r = Math.PI / 180, u = [Math.cos(25 * r), -Math.sin(25 * r)], n = [-Math.sin(25 * r), -Math.cos(25 * r)], Q = [226, 158], at = function (t) { return [Q[0] + t * u[0], Q[1] + t * u[1]]; }, A = [Q[0] + 110 * n[0], Q[1] + 110 * n[1]], P = at(-110 * Math.tan(25 * r)), R = at(92), a = at(-176), b = at(150);
    return fig(256, seg(a, b, 'd', SOFT, 3) + seg(A, P, 'AP', '#0369a1') + seg(A, Q, 'AQ', '#0369a1') + seg(A, R, 'AR', '#0369a1') + sq(Q, 25, 115) + pt(A[0], A[1], 'A', -4, -12) + pt(P[0], P[1], 'P', 2, 27) + pt(Q[0], Q[1], 'Q', 8, 27) + pt(R[0], R[1], 'R', 10, 27) + tx(a[0] + 8, a[1] - 12, 'd'),
      'Đường thẳng d vẽ nghiêng. Từ điểm A có ba đoạn tới d: AP thẳng đứng, AQ có dấu góc vuông với d tại Q, AR lệch hẳn sang phải.', 'Line d is drawn sloping. Three segments run from A to d: AP is upright, AQ has a right-angle mark with d at Q, and AR leans far to the right.');
  })();

  /* OA = OC = 18 m, OB = OD = 25 m; 5 điểm ảnh cho 1 m. */
  FIG.house = (function () {
    var r = Math.PI / 180, O = [200, 146], f = function (l, t) { return [O[0] + l * 5 * Math.cos(t * r), O[1] - l * 5 * Math.sin(t * r)]; }, A = f(18, 128), C = f(18, 308), B = f(25, 42), D = f(25, 222), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    var s = box(m[0] - 34, m[1] - 22, 68, 48, '#fecaca', '#991b1b', 2, ' data-part="house"') + path('M' + r1(m[0] - 42) + ' ' + r1(m[1] - 22) + ' L' + r1(m[0]) + ' ' + r1(m[1] - 46) + ' L' + r1(m[0] + 42) + ' ' + r1(m[1] - 22) + ' Z', '#f87171', '#991b1b', 2);
    s += seg(A, C, 'AC', '#0369a1') + seg(B, D, 'BD', '#c2410c') + pt(A[0], A[1], 'A', -16, 2) + pt(B[0], B[1], 'B', 17, 4) + pt(C[0], C[1], 'C', 17, 12) + pt(D[0], D[1], 'D', -16, 10) + pt(O[0], O[1], 'O', 2, 28);
    return fig(256, s + tx(156, 122, '18 m', 'end') + tx(250, 122, '25 m', 'start') + tx(238, 176, '18 m', 'start') + tx(134, 176, '25 m', 'end'), 'Ngôi nhà chắn giữa A và B. Hai đoạn AC và BD cắt nhau tại O. OA = OC = 18 m, OB = OD = 25 m.', 'A house stands between A and B. Segments AC and BD cross at O. OA = OC = 18 m and OB = OD = 25 m.');
  })();

  /* ∠B = 80°, ∠C = 50°, BC = 36 m; 6 điểm ảnh cho 1 m. */
  FIG.island = (function () {
    var r = Math.PI / 180, B = [96, 250], C = [312, 250], A = [96 + 216 * Math.cos(80 * r), 250 - 216 * Math.sin(80 * r)];
    var s = box(4, 60, 392, 166, '#bae6fd', 'none', 0, ' data-part="water"') + seg(A, B, 'AB') + seg(A, C, 'AC', INK, 3, ' stroke-dasharray="8 6"') + seg(B, C, 'BC', '#15803d', 5) + arc(B, 30, 0, 80) + arc(C, 34, 130, 180);
    return fig(300, s + pt(A[0], A[1], 'A', -16, 2) + pt(B[0], B[1], 'B', -16, 14) + pt(C[0], C[1], 'C', 16, 14) + tx(130, 222, '80°', 'start') + tx(268, 240, '50°', 'end') + tx(204, 278, '36 m') + sw(258, 84, 'Mặt hồ', 'Lake'),
      'Cọc A ở bên kia hồ. B và C ở bờ bên này, BC = 36 m. Góc ABC bằng 80°, góc ACB bằng 50°.', 'Post A is across the lake. B and C are on this bank, BC = 36 m. Angle ABC is 80° and angle ACB is 50°.');
  })();

  FIG.bars = fig(238, table([14, 86, 186, 286, 386], [['Bộ', 'Set'], ['Thanh 1', 'Bar 1'], ['Thanh 2', 'Bar 2'], ['Thanh 3', 'Bar 3']], [['1', '25 cm', '35 cm', '60 cm'], ['2', '20 cm', '45 cm', '70 cm'], ['3', '32 cm', '50 cm', '80 cm'], ['4', '15 cm', '40 cm', '56 cm']]),
    'Bảng bốn bộ thanh gỗ (cm). Bộ 1: 25, 35, 60. Bộ 2: 20, 45, 70. Bộ 3: 32, 50, 80. Bộ 4: 15, 40, 56.', 'Table of four sets of wooden bars (cm). Set 1: 25, 35, 60. Set 2: 20, 45, 70. Set 3: 32, 50, 80. Set 4: 15, 40, 56.');

  /* NH = 21 m, HK = 20 m, NK = 29 m; 8 điểm ảnh cho 1 m. */
  FIG.pipe = (function () {
    var N = [110, 36], H = [110, 204], K = [270, 204];
    return fig(250, ln(20, 204, 380, 204, '#0284c7', 8) + seg(N, H, 'NH') + seg(N, K, 'NK', INK, 3, ' stroke-dasharray="8 6"') + sq(H, 0, 90) + pt(110, 36, 'N', -16, 6) + pt(110, 204, 'H', 0, 30) + pt(270, 204, 'K', 0, 30) + tx(98, 126, '21 m', 'end') + tx(204, 112, '29 m', 'start') + tx(190, 234, '20 m') + sw(330, 190, 'Ống chính', 'Main pipe'),
      'Nhà N ở phía trên ống nước chính nằm ngang. NH vuông góc với ống, dài 21 m. Đoạn chéo NK dài 29 m. H cách K 20 m.', 'House N is above a level main pipe. NH is perpendicular to the pipe and 21 m long. The slanting segment NK is 29 m. H and K are 20 m apart.');
  })();

  /* Dải ba mặt bên rộng 5, 6, 7 cm, cao 10 cm; 15 điểm ảnh cho 1 cm. */
  FIG.strip = (function () {
    var s = '', x = 86;
    [[5, '#bfdbfe'], [6, '#fde68a'], [7, '#bbf7d0']].forEach(function (f) { s += box(x, 24, f[0] * 15, 150, f[1], INK, 0, ' data-face="' + f[0] + '"') + tx(x + f[0] * 7.5, 198, f[0] + ' cm'); x += f[0] * 15; });
    return fig(216, s + tx(74, 106, '10 cm', 'end'), 'Dải ba mặt bên trải phẳng của một lăng trụ đứng. Ba hình chữ nhật rộng 5 cm, 6 cm, 7 cm, cùng cao 10 cm.', 'The three side faces of a right prism laid flat in a strip. The rectangles are 5 cm, 6 cm and 7 cm wide and all 10 cm high.');
  })();

  /* Trung tuyến AM; các điểm 1, 2, 3 ở 1/3, 1/2, 2/3 tính từ A, điểm 4 trùng M. */
  FIG.median = (function () {
    var A = [92, 30], B = [44, 236], C = [364, 236], M = [204, 236], s = poly([A, B, C], '#fdf4ff', INK) + seg(A, M, 'AM', '#7c3aed', 3) + ln(124, 228, 124, 244, INK, 3) + ln(284, 228, 284, 244, INK, 3);
    [[1, 1 / 3, 24, 4], [2, 1 / 2, -20, 12], [3, 2 / 3, 24, 4], [4, 1, 0, 27]].forEach(function (k) { var p = [A[0] + (M[0] - A[0]) * k[1], A[1] + (M[1] - A[1]) * k[1]]; s += dot(p[0], p[1], 6, '#dc2626', '#7f1d1d', ' data-mark="' + k[0] + '"') + tx(p[0] + k[2], p[1] + k[3], String(k[0])); });
    return fig(276, s + tx(74, 34, 'A') + tx(28, 252, 'B') + tx(380, 252, 'C'), 'Tam giác ABC có đường trung tuyến kẻ từ A. Trên đường này có bốn điểm đánh số 1, 2, 3, 4 theo thứ tự từ A xuống trung điểm cạnh BC, điểm 4 nằm ngay tại trung điểm.', 'Triangle ABC with the median from A. Four points numbered 1, 2, 3, 4 lie on it in order from A down to the midpoint of BC, with point 4 at the midpoint.');
  })();

  /* GB = 8, GP = 3 (GC = 6, GN = 4); 17 điểm ảnh cho 1 cm. */
  FIG.twoMed = (function () {
    var r = Math.PI / 180, G = [214, 160], f = function (l, t) { return [G[0] + l * 17 * Math.cos(t * r), G[1] - l * 17 * Math.sin(t * r)]; }, B = f(8, 200), C = f(6, 310), N = f(4, 20), P = f(3, 130), A = [2 * P[0] - B[0], 2 * P[1] - B[1]];
    var s = poly([A, B, C], '#fff7ed', INK) + seg(B, N, 'BN', '#0369a1') + seg(C, P, 'CP', '#c2410c') + pt(A[0], A[1], 'A', 0, -10) + pt(B[0], B[1], 'B', -16, 8) + pt(C[0], C[1], 'C', 16, 8) + pt(N[0], N[1], 'N', 18, 4) + pt(P[0], P[1], 'P', -16, 0) + pt(G[0], G[1], 'G', -1, 30);
    return fig(266, s + tx(168, 210, '8 cm') + tx(206, 136, '3 cm', 'start'), 'Tam giác ABC có hai trung tuyến BN và CP cắt nhau tại G. GB = 8 cm, GP = 3 cm.', 'Triangle ABC with medians BN and CP crossing at G. GB = 8 cm and GP = 3 cm.');
  })();

  /* ---------- câu hỏi ---------- */
  var PR = 'm7-proportion', PQ = 'm7-proportional', PO = 'm7-polynomial', PB = 'm7-probability', TS = 'm7-triangle-sides', GR = 'm7-geo-real', PZ = 'm7-prisms', OP = 'm7-polynomial-operations', PD = 'm7-polynomial-division', AE = 'm7-algebraic-expressions', TM = 'm7-triangle-medians-bisectors';

  var A = [
    q('prop-cross-de1', 'find-error', PR, 1, 'Để kiểm tra 9/12 và 15/20, Thảo tính 9 · 12 = 108 và 15 · 20 = 300. Thảo kết luận hai tỉ số này không lập thành tỉ lệ thức. Thảo sai ở đâu?', 'To check 9/12 and 15/20, Thao works out 9 · 12 = 108 and 15 · 20 = 300. Thao concludes that the two ratios do not form a proportion. Where is the mistake?', [
      o('Chọn sai cặp số, phải so 9 · 20 với 12 · 15', 'Wrong pairs; compare 9 · 20 with 12 · 15', 'Đúng rồi. Hai tích chéo đều bằng 180 nên 9/12 = 15/20.', 'Right. Both cross products are 180, so 9/12 = 15/20.'),
      // lỗi: nhân tử với tử, mẫu với mẫu
      o('Chọn sai cặp số, phải so 9 · 15 với 12 · 20', 'Wrong pairs; compare 9 · 15 with 12 · 20', 'Cách này nhân tử với tử, mẫu với mẫu. Con kẻ hai đường chéo qua dấu bằng rồi xem đường nào nối số nào.', 'This multiplies top by top and bottom by bottom. Draw the two diagonals across the equals sign and see which numbers they join.'),
      // lỗi: ngờ phép nhân
      o('Nhân sai, 9 · 12 phải bằng 98', 'Wrong product; 9 · 12 should be 98', 'Phép nhân của Thảo đúng: 9 · 12 = 90 + 18 = 108. Con xem lại Thảo đã chọn những số nào để nhân.', 'That product is correct: 9 · 12 = 90 + 18 = 108. Look again at which numbers were chosen.'),
      // lỗi: thấy số khác nhau thì cho là tỉ số khác nhau
      o('Không sai, vì hai tỉ số có các số khác nhau', 'No mistake, as the ratios use different numbers', 'Các số khác nhau vẫn có thể cho tỉ số bằng nhau. Con thử rút gọn cả hai phân số.', 'Different numbers can still give equal ratios. Try simplifying both fractions.')],
    'Trong a/b = c/d, hai tích chéo là a · d và b · c. Ở đây 9 · 20 = 12 · 15 = 180, nên 9/12 và 15/20 lập thành tỉ lệ thức.', 'In a/b = c/d the cross products are a · d and b · c. Here 9 · 20 = 12 · 15 = 180, so 9/12 and 15/20 form a proportion.'),

    q('prop-cross-de2', 'real-world', PR, 2, 'Cùng một lúc dưới nắng, tỉ số chiều cao : bóng của cọc và của cây bằng nhau. Theo số đo trong hình, cây cao bao nhiêu đề-xi-mét?', 'At the same moment in the sun, the ratio height : shadow is the same for the pole and the tree. Using the measurements in the picture, how many decimetres high is the tree?', [
      o('27 dm', '27 dm', 'Đúng rồi. 9/12 = x/36 nên x = 9 · 36 : 12.', 'Right. 9/12 = x/36, so x = 9 · 36 : 12.'),
      // lỗi: cộng phần chênh 36 − 12 = 24
      o('33 dm', '33 dm', 'Số này là 9 cộng thêm 24. Tỉ số bằng nhau thì nhân cùng một số, không cộng cùng một số.', 'This adds 24 to 9. Equal ratios come from multiplying by the same number, not adding it.'),
      // lỗi: đảo tỉ số
      o('48 dm', '48 dm', 'Số này lớn hơn cả bóng cây. Cọc thấp hơn bóng của nó, vậy con xem lại đã đặt đúng chiều cao ở trên chưa.', 'This is longer than the tree’s shadow. The pole is shorter than its own shadow, so check that you put height on top both times.'),
      // lỗi: chia 36 cho hiệu 12 − 9
      o('12 dm', '12 dm', 'Số này là 36 chia cho hiệu 12 − 9. Tỉ số so sánh bằng phép chia, không bằng phép trừ.', 'This divides 36 by the difference 12 − 9. A ratio compares by division, not subtraction.')],
    'Bóng cây dài gấp 36 : 12 = 3 lần bóng cọc nên cây cũng cao gấp 3 lần cọc: 9 · 3 = 27 (dm).', 'The tree’s shadow is 36 : 12 = 3 times the pole’s, so the tree is 3 times as high: 9 · 3 = 27 (dm).', FIG.shadow),

    q('prop-share-de1', 'compute', PR, 0, 'Xếp 84 quả trứng vào khay A và khay B theo tỉ lệ 5 : 7. Mỗi phần có bao nhiêu quả trứng?', '84 eggs are put into tray A and tray B in the ratio 5 : 7. How many eggs are in one part?', [
      o('7 quả', '7 eggs', 'Đúng rồi. Có 12 phần bằng nhau, lấy 84 : 12.', 'Right. There are 12 equal parts, so work out 84 : 12.'),
      // lỗi: chia cho số khay
      o('42 quả', '42 eggs', 'Số này là 84 chia cho 2 khay. Hai khay không nhận bằng nhau, con đếm tất cả các ô trên thanh.', 'This shares 84 between 2 trays. The trays are not equal; count all the cells on the bar.'),
      // lỗi: chia cho số phần của một khay
      o('12 quả', '12 eggs', 'Số này là 84 chia cho số ô của riêng khay B. Con phải chia cho tổng số ô của cả hai khay.', 'This divides 84 by the cells of tray B only. Divide by the cells of both trays together.'),
      // lỗi: lấy luôn số trứng của khay A
      o('35 quả', '35 eggs', 'Đây là số trứng của cả khay A. Câu hỏi chỉ hỏi một ô.', 'This is the whole of tray A. The question asks about one cell only.')],
    'Có 5 + 7 = 12 phần nên mỗi phần có 84 : 12 = 7 quả. Khay A có 35 quả, khay B có 49 quả.', 'There are 5 + 7 = 12 parts, so one part is 84 : 12 = 7 eggs. Tray A holds 35 and tray B holds 49.', FIG.eggs),

    q('prop-share-de2', 'explain', PR, 3, 'Số sách ba đội Một, Hai, Ba góp được tỉ lệ với 2; 5; 6. Biết thêm điều nào thì tính được số sách của mỗi đội?', 'The numbers of books given by Teams One, Two and Three are in the ratio 2; 5; 6. Which extra fact lets you find how many books each team gave?', [
      o('Đội Ba góp nhiều hơn đội Một 48 quyển', 'Team Three gave 48 more books than Team One', 'Đúng rồi. 48 quyển ứng với 6 − 2 = 4 phần nên tìm được một phần.', 'Right. 48 books match 6 − 2 = 4 parts, so one part can be found.'),
      // lỗi: thông tin đã có trong tỉ lệ
      o('Đội Hai góp gấp 2,5 lần số sách của đội Một', 'Team Two gave 2.5 times as many as Team One', 'Điều này có sẵn trong tỉ lệ vì 5 : 2 = 2,5. Con cần một con số tính bằng quyển.', 'The ratio already says this, since 5 : 2 = 2.5. You need a number counted in books.'),
      // lỗi: nhầm số phần với số quyển
      o('Tổng số sách của ba đội ứng với 13 phần', 'The books of the three teams make 13 parts', '13 là số phần, cộng từ 2 + 5 + 6. Chưa biết mỗi phần có bao nhiêu quyển.', '13 is the number of parts, from 2 + 5 + 6. You still do not know how many books are in a part.'),
      // lỗi: chỉ biết thứ tự
      o('Đội Ba góp nhiều nhất, đội Một góp ít nhất', 'Team Three gave the most and Team One the fewest', 'Nhìn tỉ lệ là biết thứ tự này rồi. Con cần thêm một số lượng cụ thể.', 'The ratio already shows this order. You need an actual amount.')],
    'Tỉ lệ chỉ cho số phần. Khi biết 4 phần là 48 quyển thì một phần là 12 quyển, ba đội góp 24, 60 và 72 quyển.', 'A ratio only gives parts. If 4 parts are 48 books, one part is 12 books and the teams gave 24, 60 and 72 books.'),

    q('pq-kind-de1', 'compute', PQ, 2, 'Nhìn bảng giá trị. Hai đại lượng x và y liên hệ với nhau theo kiểu nào?', 'Look at the table of values. How are the quantities x and y related?', [
      o('Tỉ lệ nghịch, hệ số 60', 'Inverse proportion, constant 60', 'Đúng rồi. Ở cột nào tích x · y cũng bằng nhau.', 'Right. The product x · y is the same in every column.'),
      // lỗi: chỉ tính y/x ở cột đầu
      o('Tỉ lệ thuận, hệ số 15', 'Direct proportion, constant 15', '30 : 2 = 15 chỉ là cột đầu. Con tính y : x ở cột tiếp theo xem có còn bằng 15 không.', '30 : 2 = 15 is only the first column. Work out y : x in the next column and see if it is still 15.'),
      // lỗi: dùng tổng x + y
      o('Tỉ lệ nghịch, hệ số 32', 'Inverse proportion, constant 32', '32 là tổng 2 + 30. Với tỉ lệ nghịch, con kiểm tra tích chứ không kiểm tra tổng.', '32 is the sum 2 + 30. For inverse proportion check the product, not the sum.'),
      // lỗi: không kiểm tích
      o('Không tỉ lệ thuận, không tỉ lệ nghịch', 'Neither direct nor inverse proportion', 'Thương y : x thay đổi nên không phải tỉ lệ thuận. Còn tích x · y thì sao? Con tính ở cả bốn cột.', 'The quotient y : x changes, so it is not direct. What about the product x · y? Work it out in all four columns.')],
    '2 · 30 = 4 · 15 = 5 · 12 = 10 · 6 = 60. Tích không đổi nên y tỉ lệ nghịch với x theo hệ số 60.', '2 · 30 = 4 · 15 = 5 · 12 = 10 · 6 = 60. The product never changes, so y is inversely proportional to x with constant 60.', FIG.kind),

    q('pq-kind-de2', 'real-world', PQ, 0, 'Giả sử một cây nến cao 24 cm, cứ cháy 1 giờ thì ngắn đi 3 cm. Bảng ghi chiều cao còn lại y sau x giờ. Kết luận nào đúng?', 'Suppose a candle is 24 cm high and gets 3 cm shorter every hour it burns. The table shows the height left, y, after x hours. Which statement is true?', [
      o('y không tỉ lệ thuận, cũng không tỉ lệ nghịch với x', 'y is neither directly nor inversely proportional to x', 'Đúng rồi. Cả y : x lẫn x · y đều thay đổi từ cột này sang cột khác.', 'Right. Both y : x and x · y change from column to column.'),
      // lỗi: cứ một tăng một giảm là tỉ lệ nghịch
      o('y tỉ lệ nghịch với x, vì x tăng thì y giảm', 'y is inversely proportional to x, as x rises and y falls', 'Một tăng một giảm chưa đủ. Tỉ lệ nghịch cần tích x · y không đổi, con thử 1 · 21 và 2 · 18.', 'One rising and one falling is not enough. Inverse proportion needs a fixed product x · y; try 1 · 21 and 2 · 18.'),
      // lỗi: giảm đều là tỉ lệ thuận
      o('y tỉ lệ thuận với x, vì mỗi giờ nến ngắn đi như nhau', 'y is directly proportional to x, as it shrinks evenly', 'Tỉ lệ thuận thì x gấp 2, y cũng phải gấp 2. Ở đây sau 2 giờ nến thấp hơn sau 1 giờ.', 'In direct proportion, doubling x doubles y. Here the candle after 2 hours is shorter than after 1 hour.'),
      // lỗi: lấy số ban đầu làm hệ số
      o('y tỉ lệ nghịch với x theo hệ số 24', 'y is inversely proportional to x with constant 24', '24 là chiều cao lúc đầu, không phải tích x · y. Con thử nhân hai số ở một cột bất kì.', '24 is the starting height, not the product x · y. Try multiplying the two numbers in any column.')],
    'y = 24 − 3x không có dạng y = ax hay y = a/x. Các tích 21, 36, 48 khác nhau, các thương 21, 9, 3 cũng khác nhau.', 'y = 24 − 3x does not have the form y = ax or y = a/x. The products 21, 36, 48 differ, and so do the quotients 21, 9, 3.', FIG.candle),

    q('pq-inverse-de1', 'compute', PQ, 3, 'Hai đại lượng x và y tỉ lệ nghịch. Khi x = −6 thì y = 5. Khi x = 10 thì y bằng bao nhiêu?', 'The quantities x and y are inversely proportional. When x = −6, y = 5. What is y when x = 10?', [
      o('−3', '−3', 'Đúng rồi. Tích x · y luôn bằng −30.', 'Right. The product x · y is always −30.'),
      // lỗi: bỏ dấu âm
      o('3', '3', 'Độ lớn đúng nhưng dấu sai. Tích (−6) · 5 là số âm, nên khi x dương thì y mang dấu gì?', 'The size is right but the sign is wrong. (−6) · 5 is negative, so what sign must y have when x is positive?'),
      // lỗi: dùng tỉ lệ thuận
      o('−25/3', '−25/3', 'Số này đến từ y : x không đổi, tức là tỉ lệ thuận. Đề cho tỉ lệ nghịch nên con giữ tích x · y.', 'This comes from keeping y : x fixed, which is direct proportion. Here it is inverse, so keep the product x · y.'),
      // lỗi: cộng trừ phần chênh
      o('−11', '−11', 'Số này lấy 5 trừ đi 16 vì x tăng thêm 16. Tỉ lệ nghịch đi theo phép nhân và phép chia, không theo phép trừ.', 'This takes 16 from 5 because x went up by 16. Inverse proportion works by multiplying and dividing, not subtracting.')],
    'Hệ số là (−6) · 5 = −30. Khi x = 10 thì y = −30 : 10 = −3.', 'The constant is (−6) · 5 = −30. When x = 10, y = −30 : 10 = −3.'),

    q('pq-inverse-de2', 'real-world', PQ, 1, 'Lát kín một hành lang bằng gạch vuông cạnh 30 cm thì hết 160 viên. Nếu dùng gạch vuông cạnh 40 cm thì hết bao nhiêu viên (không tính gạch vỡ)?', 'Covering a corridor floor with square tiles of side 30 cm takes 160 tiles. How many square tiles of side 40 cm would it take (ignoring broken tiles)?', [
      o('90 viên', '90 tiles', 'Đúng rồi. Số viên tỉ lệ nghịch với diện tích mỗi viên.', 'Right. The number of tiles is inversely proportional to the area of one tile.'),
      // lỗi: dùng cạnh thay cho diện tích
      o('120 viên', '120 tiles', 'Cách này dùng cạnh 30 và 40. Gạch phủ kín mặt sàn, nên con tính diện tích mỗi viên trước.', 'This uses the sides 30 and 40. Tiles cover an area, so work out the area of each tile first.'),
      // lỗi: cạnh thêm 10 thì bớt 10 viên
      o('150 viên', '150 tiles', 'Cạnh thêm 10 cm không có nghĩa là bớt 10 viên. Con tìm đại lượng giữ nguyên, đó là diện tích hành lang.', 'A side 10 cm longer does not mean 10 fewer tiles. Look for what stays the same: the area of the corridor.'),
      // lỗi: dùng tỉ lệ thuận
      o('Khoảng 213 viên', 'About 213 tiles', 'Gạch to hơn mà lại cần nhiều viên hơn thì vô lí. Cách này dùng tỉ lệ thuận cho bài tỉ lệ nghịch.', 'Bigger tiles cannot need more tiles. This treats an inverse proportion as a direct one.')],
    'Diện tích hành lang là 160 · 900 = 144 000 (cm²). Mỗi viên mới rộng 40 · 40 = 1 600 (cm²) nên cần 144 000 : 1 600 = 90 (viên).', 'The corridor’s area is 160 · 900 = 144 000 (cm²). Each new tile covers 40 · 40 = 1 600 (cm²), so 144 000 : 1 600 = 90 tiles are needed.', FIG.tiles),

    q('prob-value-de1', 'compute', PB, 2, 'Quay mũi tên ở mỗi vòng quay trong hình. Vòng nào cho mọi ô số cùng xác suất 1/5?', 'The arrow is spun on each spinner in the picture. On which spinner does every sector have probability 1/5?', [
      o('Vòng 3', 'Spinner 3', 'Đúng rồi. Các ô rộng như nhau và số ô khớp với mẫu số.', 'Right. The sectors are equal and their number matches the denominator.'),
      // lỗi: quên điều kiện bằng nhau
      o('Vòng 2', 'Spinner 2', 'Vòng này có đủ năm ô nhưng ô 1 rộng hơn hẳn. Các ô không đồng khả năng thì không dùng 1/k được.', 'This one has five sectors, but sector 1 is much wider. If the sectors are not equally likely, 1/k does not apply.'),
      // lỗi: đếm thiếu ô
      o('Vòng 1', 'Spinner 1', 'Các ô bằng nhau, nhưng con đếm lại số ô. Số ô phải đúng bằng mẫu số.', 'The sectors are equal, but count them again. Their number must equal the denominator.'),
      // lỗi: đếm thừa, lấy 1/(k − 1)
      o('Vòng 4', 'Spinner 4', 'Các ô bằng nhau, nhưng con đếm lại xem có mấy ô. Vòng này có nhiều ô hơn cần thiết.', 'The sectors are equal, but count how many there are. This spinner has more than you need.')],
    'Cần đúng 5 ô bằng nhau để 5 kết quả đồng khả năng, khi đó mỗi ô có xác suất 1/5. Chỉ vòng 3 thoả mãn cả hai điều.', 'You need exactly 5 equal sectors so that the 5 results are equally likely; each then has probability 1/5. Only spinner 3 meets both conditions.', FIG.spinners),

    q('prob-value-de2', 'what-if', PB, 1, 'Hộp có 8 phiếu cùng cỡ ghi các số từ 1 đến 8. Phải bỏ thêm bao nhiêu phiếu cùng cỡ, ghi các số mới khác nhau, để xác suất rút được phiếu số 3 là 1/20?', 'A box holds 8 slips of the same size numbered 1 to 8. How many slips of the same size, with new and different numbers, must be added so that the probability of drawing number 3 is 1/20?', [
      o('12 phiếu', '12 slips', 'Đúng rồi. Trong hộp phải có tất cả 20 phiếu.', 'Right. The box must hold 20 slips altogether.'),
      // lỗi: lấy luôn mẫu số
      o('20 phiếu', '20 slips', '20 là tổng số phiếu cần có trong hộp. Trong hộp đang có sẵn 8 phiếu rồi.', '20 is the total needed in the box. There are already 8 slips inside.'),
      // lỗi: cộng thay vì trừ
      o('28 phiếu', '28 slips', 'Số này là 20 + 8. Bỏ thêm chừng ấy thì hộp có 36 phiếu, xác suất sẽ là 1/36.', 'This is 20 + 8. Adding that many gives 36 slips and a probability of 1/36.'),
      // lỗi: dùng số ghi trên phiếu
      o('17 phiếu', '17 slips', 'Số này là 20 − 3. Số 3 chỉ là tên của tờ phiếu, con cần so với số phiếu đang có.', 'This is 20 − 3. The 3 is only the name of a slip; compare with the number of slips already there.')],
    'Các phiếu cùng cỡ nên đồng khả năng. Xác suất 1/20 nghĩa là có 20 phiếu, vậy phải thêm 20 − 8 = 12 phiếu.', 'Slips of the same size are equally likely. A probability of 1/20 means 20 slips, so 20 − 8 = 12 must be added.')
  ];

  var B = [
    q('aexpr-words-de1', 'explain', AE, 3, 'Biểu thức 3(a − b)² được đọc bằng lời thế nào?', 'How is the expression 3(a − b)² said in words?', [
      o('Ba lần bình phương của hiệu a và b', 'Three times the square of the difference of a and b', 'Đúng rồi. Số mũ chỉ gắn với ngoặc, sau đó mới nhân 3.', 'Right. The power belongs to the bracket only; then multiply by 3.'),
      // lỗi: bình phương cả số 3
      o('Bình phương của ba lần hiệu a và b', 'The square of three times the difference of a and b', 'Câu này nhân 3 trước rồi mới bình phương, viết ra là (3(a − b))². Con thử a = 2, b = 1 xem hai số có khác nhau không.', 'This multiplies by 3 first and then squares: (3(a − b))². Try a = 2, b = 1 and see whether the values differ.'),
      // lỗi: bình phương từng chữ
      o('Ba lần hiệu của bình phương a và bình phương b', 'Three times the difference of a squared and b squared', 'Câu này viết ra là 3(a² − b²). Trong đề, phép trừ nằm trong ngoặc nên làm trước.', 'This is 3(a² − b²). In the question the subtraction is inside the bracket, so it comes first.'),
      // lỗi: nhân 3 chỉ với a²
      o('Hiệu của ba lần bình phương a và bình phương b', 'The difference of three times a squared and b squared', 'Câu này viết ra là 3a² − b². Con xem lại số 3 đang nhân với cả ngoặc hay chỉ với a.', 'This is 3a² − b². Check whether the 3 multiplies the whole bracket or only a.')],
    'Làm từ trong ra ngoài: hiệu a − b, bình phương hiệu ấy, rồi lấy ba lần.', 'Work from the inside out: the difference a − b, then its square, then three times that.'),

    q('aexpr-words-de2', 'real-world', AE, 0, 'Một tấm bìa hình chữ nhật dài x cm, rộng y cm. Bạn An cắt bỏ ở mỗi góc một hình vuông cạnh 3 cm như hình. Diện tích phần bìa còn lại (cm²) là biểu thức nào?', 'A rectangular sheet of card is x cm long and y cm wide. A square of side 3 cm is cut away from each corner, as in the picture. Which expression gives the area of card left (cm²)?', [
      o('xy − 36', 'xy − 36', 'Đúng rồi. Bớt đi bốn hình vuông, mỗi hình 9 cm².', 'Right. Take away four squares of 9 cm² each.'),
      // lỗi: chỉ bớt một góc
      o('xy − 9', 'xy − 9', 'Biểu thức này mới bớt một hình vuông. Con đếm lại số góc bị cắt trong hình.', 'This takes away only one square. Count the corners that are cut in the picture.'),
      // lỗi: dùng chu vi/độ dài 4 · 3
      o('xy − 12', 'xy − 12', '12 là 4 · 3, tính theo cạnh. Mỗi góc là một hình vuông nên con cần diện tích của nó.', '12 is 4 · 3, using sides. Each corner is a square, so you need its area.'),
      // lỗi: thu nhỏ cả hai chiều
      o('(x − 6)(y − 6)', '(x − 6)(y − 6)', 'Biểu thức này chỉ là hình chữ nhật ở giữa. Bốn dải bìa nằm giữa các góc vẫn còn, con phải tính cả chúng.', 'This is only the rectangle in the middle. The four strips between the corners are still there and must be counted.')],
    'Cả tấm bìa là xy. Bốn góc bị cắt có diện tích 4 · 3 · 3 = 36, nên phần còn lại là xy − 36.', 'The whole sheet is xy. The four corners cut away have area 4 · 3 · 3 = 36, so xy − 36 is left.', FIG.sheet),

    q('poly-value-de1', 'compute', PO, 1, 'Tính giá trị của đa thức P(x) = −x² − 4x + 3 tại x = −3.', 'Find the value of the polynomial P(x) = −x² − 4x + 3 at x = −3.', [
      o('6', '6', 'Đúng rồi. −(−3)² = −9 và −4 · (−3) = 12.', 'Right. −(−3)² = −9 and −4 · (−3) = 12.'),
      // lỗi: coi −x² là (−x)²
      o('24', '24', 'Số này lấy hạng tử đầu là +9. Con bình phương (−3) trước, rồi mới viết dấu trừ đứng ngoài vào.', 'This takes the first term as +9. Square (−3) first, then put in the minus sign that stands outside.'),
      // lỗi: −4 · (−3) = −12
      o('−18', '−18', 'Số này lấy −4 · (−3) = −12. Hai số âm nhân nhau thì ra số gì?', 'This takes −4 · (−3) = −12. What do two negative numbers give when multiplied?'),
      // lỗi: coi −4x là −4 + x
      o('−13', '−13', 'Số này cộng −4 với −3. Số 4 đứng sát x là phép nhân, con đặt −3 trong ngoặc rồi nhân.', 'This adds −4 and −3. A 4 written next to x means multiply; put −3 in brackets and multiply.')],
    'P(−3) = −(−3)² − 4 · (−3) + 3 = −9 + 12 + 3 = 6.', 'P(−3) = −(−3)² − 4 · (−3) + 3 = −9 + 12 + 3 = 6.'),

    q('poly-value-de2', 'find-error', PO, 2, 'Khánh lập bảng giá trị của Q(x) = 2x² + 3x như hình. Có đúng một cột tính sai, đó là cột nào?', 'Khanh made the table of values of Q(x) = 2x² + 3x shown in the picture. Exactly one column is wrong. Which one?', [
      o('Cột x = −1', 'Column x = −1', 'Đúng rồi. (−1)² = 1 nên hạng tử đầu phải là +2.', 'Right. (−1)² = 1, so the first term must be +2.'),
      // lỗi: tưởng (−2)² âm
      o('Cột x = −2', 'Column x = −2', 'Cột này đúng: 2 · (−2)² = 8 và 3 · (−2) = −6, cộng lại được 2. Con thử cột khác.', 'This column is right: 2 · (−2)² = 8 and 3 · (−2) = −6, which make 2. Try another column.'),
      // lỗi: cộng thiếu
      o('Cột x = 1', 'Column x = 1', 'Cột này đúng vì 2 + 3 = 5. Lỗi hay nằm ở chỗ thay số âm.', 'This column is right, as 2 + 3 = 5. Mistakes usually hide where a negative number is put in.'),
      // lỗi: tính 2x² thành (2x)²
      o('Cột x = 2', 'Column x = 2', 'Cột này đúng: 2 · 4 + 3 · 2 = 14. Nếu ra số khác thì có thể con vừa bình phương cả số 2 đứng trước.', 'This column is right: 2 · 4 + 3 · 2 = 14. If you got something else, you may have squared the 2 in front as well.')],
    'Q(−1) = 2 · (−1)² + 3 · (−1) = 2 − 3 = −1. Bảng ghi −5 vì Khánh lấy (−1)² = −1.', 'Q(−1) = 2 · (−1)² + 3 · (−1) = 2 − 3 = −1. The table says −5 because Khanh took (−1)² = −1.', FIG.values),

    q('poly-collect-de1', 'compute', PO, 3, 'Thu gọn A(x) = 4x − 3x² + 6 − x + 5x² rồi sắp xếp theo luỹ thừa giảm của biến. Kết quả nào đúng?', 'Collect A(x) = 4x − 3x² + 6 − x + 5x² and write it in descending powers of the variable. Which result is right?', [
      o('2x² + 3x + 6', '2x² + 3x + 6', 'Đúng rồi. −3 + 5 = 2 và 4 − 1 = 3.', 'Right. −3 + 5 = 2 and 4 − 1 = 3.'),
      // lỗi: bỏ dấu trừ của −3x²
      o('8x² + 3x + 6', '8x² + 3x + 6', 'Hệ số 8 đến từ 3 + 5. Hạng tử 3x² có dấu trừ đứng trước, con mang cả dấu theo.', 'The 8 comes from 3 + 5. The term 3x² has a minus sign in front; take the sign with it.'),
      // lỗi: bỏ dấu trừ của −x
      o('2x² + 5x + 6', '2x² + 5x + 6', 'Hệ số 5 của x đến từ 4 + 1. Con nhìn lại dấu đứng trước hạng tử x.', 'The 5 in front of x comes from 4 + 1. Look at the sign in front of the term x again.'),
      // lỗi: xếp theo luỹ thừa tăng
      o('6 + 3x + 2x²', '6 + 3x + 2x²', 'Thu gọn đúng rồi, nhưng cách viết này xếp theo luỹ thừa tăng. Con đưa hạng tử bậc cao nhất lên đầu.', 'The collecting is right, but this is in ascending powers. Put the term of highest degree first.')],
    '(−3x² + 5x²) + (4x − x) + 6 = 2x² + 3x + 6, đi từ bậc 2 xuống bậc 0.', '(−3x² + 5x²) + (4x − x) + 6 = 2x² + 3x + 6, going from degree 2 down to degree 0.'),

    q('poly-collect-de2', 'what-if', PO, 0, 'Cho đa thức P(x) = 3x⁴ + kx² + 2x − 3x⁴ − 5x², với k là một số. Số k bằng bao nhiêu thì P(x) có bậc 1?', 'Let P(x) = 3x⁴ + kx² + 2x − 3x⁴ − 5x², where k is a number. For which value of k does P(x) have degree 1?', [
      o('k = 5', 'k = 5', 'Đúng rồi. Khi đó hạng tử x² cũng mất, chỉ còn 2x.', 'Right. Then the x² term also vanishes and only 2x is left.'),
      // lỗi: sai dấu
      o('k = −5', 'k = −5', 'Thay vào thì hạng tử x² có hệ số −5 − 5 = −10, vẫn còn x². Con cần hai hạng tử x² khử nhau.', 'With this value the x² term has coefficient −5 − 5 = −10, so x² is still there. The two x² terms must cancel.'),
      // lỗi: cho k = 0 là hết x²
      o('k = 0', 'k = 0', 'Bỏ kx² thì vẫn còn hạng tử x² ở cuối đa thức. Con thu gọn lại xem bậc là bao nhiêu.', 'Dropping kx² still leaves the x² term at the end. Collect again and read the degree.'),
      // lỗi: nhìn hệ số của x⁴
      o('k = 3', 'k = 3', 'Hai hạng tử x⁴ tự khử nhau rồi, không cần đến k. Con nhìn hai hạng tử x².', 'The two x⁴ terms cancel without any help from k. Look at the two x² terms.')],
    'Thu gọn được P(x) = (k − 5)x² + 2x. Muốn bậc 1 thì k − 5 = 0, tức là k = 5.', 'Collecting gives P(x) = (k − 5)x² + 2x. For degree 1 we need k − 5 = 0, so k = 5.'),

    q('pop-addsub-de1', 'compute', OP, 2, 'Tính (4x² − x + 6) − (x² − 5x − 2).', 'Work out (4x² − x + 6) − (x² − 5x − 2).', [
      o('3x² + 4x + 8', '3x² + 4x + 8', 'Đúng rồi. Cả ba hạng tử trong ngoặc sau đều đổi dấu.', 'Right. All three terms in the second bracket change sign.'),
      // lỗi: chỉ đổi dấu hạng tử đầu
      o('3x² − 6x + 4', '3x² − 6x + 4', 'Cách này chỉ đổi dấu x². Dấu trừ trước ngoặc đổi dấu mọi hạng tử bên trong.', 'This changes the sign of x² only. A minus before a bracket changes every term inside.'),
      // lỗi: quên đổi dấu hạng tử cuối
      o('3x² + 4x + 4', '3x² + 4x + 4', 'Hạng tử tự do chưa đổi dấu. Con xem trừ đi −2 thì thành cộng hay trừ.', 'The constant term has not changed sign. Is taking away −2 adding or subtracting?'),
      // lỗi: cộng thay vì trừ
      o('5x² − 6x + 4', '5x² − 6x + 4', 'Đây là tổng của hai đa thức. Đề yêu cầu lấy đa thức đầu trừ đa thức sau.', 'This is the sum of the two polynomials. The question asks for the first minus the second.')],
    'Bỏ ngoặc: 4x² − x + 6 − x² + 5x + 2 = 3x² + 4x + 8. Thử x = 1: 9 − (−6) = 15 và 3 + 4 + 8 = 15.', 'Remove the brackets: 4x² − x + 6 − x² + 5x + 2 = 3x² + 4x + 8. Check x = 1: 9 − (−6) = 15 and 3 + 4 + 8 = 15.'),

    q('pop-addsub-de2', 'real-world', OP, 1, 'Tam giác trong hình có chu vi 5x + 6. Đa thức nào biểu thị độ dài cạnh ghi dấu hỏi?', 'The triangle in the picture has perimeter 5x + 6. Which polynomial gives the length of the side marked with a question mark?', [
      o('2x + 3', '2x + 3', 'Đúng rồi. Hai cạnh kia cộng lại là 3x + 3.', 'Right. The other two sides add up to 3x + 3.'),
      // lỗi: quên đổi dấu số hạng sau: 5x + 6 − 3x + 3
      o('2x + 9', '2x + 9', 'Hệ số của x đúng, nhưng phần số bị sai dấu. Con đặt tổng hai cạnh trong ngoặc rồi mới trừ.', 'The x part is right but the number part has a wrong sign. Put the sum of the two sides in brackets before subtracting.'),
      // lỗi: cộng cả ba
      o('8x + 9', '8x + 9', 'Cách này cộng hai cạnh vào chu vi. Chu vi đã gồm cả ba cạnh rồi, con phải bớt đi.', 'This adds the two sides to the perimeter. The perimeter already contains all three sides, so take them away.'),
      // lỗi: chỉ trừ một cạnh
      o('4x + 2', '4x + 2', 'Cách này mới bớt cạnh x + 4. Còn một cạnh nữa cũng phải bớt.', 'This takes away only the side x + 4. There is another side to take away as well.')],
    '(5x + 6) − [(x + 4) + (2x − 1)] = (5x + 6) − (3x + 3) = 2x + 3.', '(5x + 6) − [(x + 4) + (2x − 1)] = (5x + 6) − (3x + 3) = 2x + 3.', FIG.perim),

    q('pop-mul-de1', 'compute', OP, 3, 'Điền nốt ô có dấu hỏi trong bảng rồi thu gọn. Tích (x + 6)(x − 2) bằng đa thức nào?', 'Fill in the cell with the question mark and collect the terms. Which polynomial equals (x + 6)(x − 2)?', [
      o('x² + 4x − 12', 'x² + 4x − 12', 'Đúng rồi. Ô cuối là 6 · (−2), rồi gộp −2x với 6x.', 'Right. The last cell is 6 · (−2); then combine −2x and 6x.'),
      // lỗi: sai dấu ô cuối
      o('x² + 4x + 12', 'x² + 4x + 12', 'Ô cuối là tích của một số dương và một số âm. Con xem lại dấu.', 'The last cell multiplies a positive number by a negative one. Check its sign.'),
      // lỗi: bỏ hai ô chéo
      o('x² − 12', 'x² − 12', 'Cách này bỏ mất hai ô −2x và 6x. Con cộng đủ bốn ô.', 'This leaves out the cells −2x and 6x. Add all four cells.'),
      // lỗi: cộng 6 và −2 ở ô cuối
      o('x² + 4x + 4', 'x² + 4x + 4', 'Số 4 cuối là 6 + (−2). Trong bảng tích, mỗi ô là phép nhân.', 'The last 4 is 6 + (−2). In a product table every cell is a multiplication.')],
    'Bốn ô là x², −2x, 6x và −12. Cộng lại được x² + 4x − 12.', 'The four cells are x², −2x, 6x and −12. Together they make x² + 4x − 12.', FIG.grid),

    q('pop-mul-de2', 'real-world', OP, 0, 'Sân trường hình chữ nhật dài x + 7 (m), rộng x (m). Trường nới chiều rộng thêm 3 m, giữ nguyên chiều dài. Diện tích sân tăng thêm bao nhiêu mét vuông?', 'A school yard is a rectangle x + 7 (m) long and x (m) wide. The school makes it 3 m wider and keeps the length. By how many square metres does the area grow?', [
      o('3x + 21', '3x + 21', 'Đúng rồi. Phần thêm là hình chữ nhật dài x + 7, rộng 3.', 'Right. The new part is a rectangle x + 7 long and 3 wide.'),
      // lỗi: chỉ nhân 3 với x
      o('3x + 7', '3x + 7', 'Số 3 mới nhân với x. Con nhân 3 với từng hạng tử của x + 7.', 'The 3 has multiplied only x. Multiply 3 by each term of x + 7.'),
      // lỗi: tính cả sân mới
      o('x² + 10x + 21', 'x² + 10x + 21', 'Đây là diện tích cả sân sau khi nới. Câu hỏi chỉ hỏi phần tăng thêm.', 'This is the area of the whole yard afterwards. The question asks only for the extra part.'),
      // lỗi: cộng thêm 3 vào cả hai chiều rồi tính chu vi
      o('x + 10', 'x + 10', 'Biểu thức này lấy chiều dài cộng 3. Muốn có diện tích thì phải nhân chiều dài với chiều rộng.', 'This adds 3 to the length. To get an area, multiply length by width.')],
    'Phần thêm có diện tích 3(x + 7) = 3x + 21 (m²).', 'The new part has area 3(x + 7) = 3x + 21 (m²).', FIG.yard),

    q('pdiv-mono-de1', 'compute', PD, 1, 'Tính −20x⁷ : 4x³ (với x khác 0).', 'Work out −20x⁷ : 4x³ (with x not equal to 0).', [
      o('−5x⁴', '−5x⁴', 'Đúng rồi. Hệ số chia cho nhau, số mũ trừ cho nhau.', 'Right. Divide the coefficients and subtract the exponents.'),
      // lỗi: mất dấu âm
      o('5x⁴', '5x⁴', 'Số mũ đúng, nhưng con xem lại dấu. Số âm chia cho số dương thì được số gì?', 'The exponent is right, but check the sign. What do you get when a negative is divided by a positive?'),
      // lỗi: cộng số mũ
      o('−5x¹⁰', '−5x¹⁰', 'Số mũ 10 đến từ 7 + 3, đó là quy tắc của phép nhân. Con thử nhân lại với 4x³ xem có ra đề không.', 'The exponent 10 is 7 + 3, which is the rule for multiplying. Multiply back by 4x³ and see whether you get the question.'),
      // lỗi: trừ hệ số
      o('−16x⁴', '−16x⁴', 'Số −16 đến từ −20 + 4. Hệ số phải chia, chỉ số mũ mới trừ.', 'The −16 comes from −20 + 4. Coefficients are divided; only exponents are subtracted.')],
    '−20 : 4 = −5 và 7 − 3 = 4, nên thương là −5x⁴. Thử lại: 4x³ · (−5x⁴) = −20x⁷.', '−20 : 4 = −5 and 7 − 3 = 4, so the quotient is −5x⁴. Check: 4x³ · (−5x⁴) = −20x⁷.'),

    q('pdiv-mono-de2', 'real-world', PD, 2, 'Một hộp quà hình hộp chữ nhật có thể tích 15x³ + 10x² (cm³), diện tích đáy 5x² (cm²), với x > 0. Chiều cao hộp (cm) là biểu thức nào?', 'A gift box is a rectangular box of volume 15x³ + 10x² (cm³) and base area 5x² (cm²), where x > 0. Which expression gives its height (cm)?', [
      o('3x + 2', '3x + 2', 'Đúng rồi. Lấy thể tích chia cho diện tích đáy, chia từng hạng tử.', 'Right. Divide the volume by the base area, term by term.'),
      // lỗi: chỉ chia hệ số
      o('3x³ + 2x²', '3x³ + 2x²', 'Biểu thức này mới chia hệ số. Số mũ của mỗi hạng tử cũng phải trừ đi 2.', 'This divides only the coefficients. Each exponent must also go down by 2.'),
      // lỗi: cộng số mũ
      o('3x⁵ + 2x⁴', '3x⁵ + 2x⁴', 'Cách này cộng số mũ như khi nhân. Khi chia thì con làm ngược lại.', 'This adds the exponents, as in multiplication. For division do the opposite.'),
      // lỗi: gộp hai hạng tử khác bậc
      o('5x', '5x', 'Cách này gộp hai hạng tử khác bậc vào một. Một hạng tử có x, một hạng tử không có x thì phải viết riêng.', 'This merges two terms of different degree. A term with x and a term without x must stay separate.')],
    '(15x³ + 10x²) : 5x² = 15x³ : 5x² + 10x² : 5x² = 3x + 2.', '(15x³ + 10x²) : 5x² = 15x³ : 5x² + 10x² : 5x² = 3x + 2.'),

    q('pdiv-long-de1', 'explain', PD, 0, 'Chia một đa thức cho x² + 1 và dừng đúng lúc. Đa thức nào sau đây có thể là dư?', 'A polynomial is divided by x² + 1 and the division is stopped at the right moment. Which of these could be the remainder?', [
      o('3x − 4', '3x − 4', 'Đúng rồi. Bậc của dư là 1, nhỏ hơn bậc 2 của đa thức chia.', 'Right. The remainder has degree 1, less than the divisor’s degree 2.'),
      // lỗi: cho phép bậc bằng nhau
      o('x² − 5', 'x² − 5', 'Đa thức này cùng bậc với x² + 1 nên vẫn chia tiếp được một lượt.', 'This has the same degree as x² + 1, so one more round of division is possible.'),
      // lỗi: chỉ so hệ số / tưởng một hạng tử là đủ gọn
      o('2x²', '2x²', 'Chỉ có một hạng tử chưa đủ để dừng. Con so bậc của nó với bậc của x² + 1.', 'Having just one term is not a reason to stop. Compare its degree with that of x² + 1.'),
      // lỗi: hiểu ngược, dư có bậc lớn hơn
      o('x³ + 1', 'x³ + 1', 'Đa thức này có bậc lớn hơn đa thức chia, tức là chưa thể dừng.', 'This has a higher degree than the divisor, so it is too early to stop.')],
    'Dừng khi dư bằng 0 hoặc có bậc nhỏ hơn bậc của đa thức chia. Đa thức chia có bậc 2 nên dư phải có bậc 1 hoặc bậc 0, hoặc bằng 0.', 'Stop when the remainder is 0 or has a lower degree than the divisor. The divisor has degree 2, so the remainder has degree 1 or 0, or is 0.'),

    q('pdiv-long-de2', 'compute', PD, 3, 'Phép chia 2x² + 9x + 11 cho x + 3 đang làm dở như hình. Làm tiếp thì được thương và dư nào?', 'The division of 2x² + 9x + 11 by x + 3 is unfinished, as in the picture. What quotient and remainder does it lead to?', [
      o('Thương 2x + 3, dư 2', 'Quotient 2x + 3, remainder 2', 'Đúng rồi. Dòng còn lại là 3x + 11, chia tiếp được 3.', 'Right. The line left is 3x + 11, which gives 3 next.'),
      // lỗi: cộng dòng tích thay vì trừ
      o('Thương 2x + 15, dư −34', 'Quotient 2x + 15, remainder −34', '15 đến từ 9 + 6. Dòng dưới có dấu trừ, con phải lấy 9x trừ 6x.', '15 comes from 9 + 6. The lower line is being subtracted, so take 6x away from 9x.'),
      // lỗi: cộng ở bước cuối
      o('Thương 2x + 3, dư 20', 'Quotient 2x + 3, remainder 20', 'Thương đúng, nhưng 20 là 11 + 9. Bước cuối cũng là phép trừ.', 'The quotient is right, but 20 is 11 + 9. The last step is a subtraction too.'),
      // lỗi: quên trừ 6x
      o('Thương 2x + 9, dư −16', 'Quotient 2x + 9, remainder −16', 'Cách này hạ nguyên 9x xuống mà chưa trừ 6x. Con trừ cả dòng 2x² + 6x.', 'This brings 9x down without taking away 6x. Subtract the whole line 2x² + 6x.')],
    'Trừ xong còn 3x + 11. Lấy 3x : x = 3, nhân 3(x + 3) = 3x + 9, trừ còn 2. Thử lại: (x + 3)(2x + 3) + 2 = 2x² + 9x + 11.', 'After subtracting, 3x + 11 is left. 3x : x = 3, 3(x + 3) = 3x + 9, and 2 remains. Check: (x + 3)(2x + 3) + 2 = 2x² + 9x + 11.', FIG.long)
  ];

  var C = [
    q('tri-ineq-de1', 'compute', TS, 1, 'Một tam giác có hai cạnh dài 5 cm và 11 cm. Cạnh thứ ba **không thể** có độ dài nào?', 'A triangle has two sides of 5 cm and 11 cm. Which length can the third side **not** have?', [
      o('6 cm', '6 cm', 'Đúng rồi. Nối với cạnh 5 cm thì vừa bằng 11 cm, ba điểm thẳng hàng.', 'Right. With the 5 cm side it makes exactly 11 cm, so the three points are in a line.'),
      // lỗi: tưởng 5 + 7 chưa đủ
      o('7 cm', '7 cm', 'Độ dài này được, vì 5 + 7 = 12 lớn hơn 11. Con tìm độ dài làm hai cạnh ngắn không vượt được cạnh dài nhất.', 'This works, since 5 + 7 = 12 is more than 11. Look for a length where the two shorter sides do not beat the longest.'),
      // lỗi: tưởng không được trùng độ dài
      o('11 cm', '11 cm', 'Độ dài này được, tam giác khi đó cân. Hai cạnh của tam giác có thể dài bằng nhau.', 'This works and makes an isosceles triangle. Two sides may be equal.'),
      // lỗi: tưởng cạnh thứ ba phải ngắn hơn cạnh dài đã cho
      o('15 cm', '15 cm', 'Độ dài này được, vì 5 + 11 = 16 lớn hơn 15. Cạnh thứ ba có thể dài hơn cả hai cạnh kia.', 'This works, since 5 + 11 = 16 is more than 15. The third side may be longer than both others.')],
    'Cạnh thứ ba phải lớn hơn 11 − 5 = 6 và nhỏ hơn 11 + 5 = 16. Số 6 không lớn hơn 6 nên không được.', 'The third side must be more than 11 − 5 = 6 and less than 11 + 5 = 16. The number 6 is not more than 6, so it fails.'),

    q('tri-ineq-de2', 'real-world', TS, 2, 'Con uốn hết một sợi dây thép dài 24 cm thành một tam giác có các cạnh là số nguyên xăng-ti-mét. Cạnh dài nhất có thể dài nhiều nhất bao nhiêu?', 'You bend a whole 24 cm wire into a triangle whose sides are whole numbers of centimetres. What is the greatest length the longest side can have?', [
      o('11 cm', '11 cm', 'Đúng rồi. Hai cạnh kia cộng lại 13 cm, vẫn dài hơn.', 'Right. The other two sides add up to 13 cm, which is still longer.'),
      // lỗi: cho phép bằng nửa chu vi
      o('12 cm', '12 cm', 'Khi đó hai cạnh kia cộng lại cũng 12 cm, dây nằm bẹp thành đoạn thẳng. Con cần tổng lớn hơn hẳn.', 'Then the other two sides also add up to 12 cm and the wire lies flat. The sum must be strictly greater.'),
      // lỗi: chỉ nghĩ tới tam giác đều
      o('8 cm', '8 cm', 'Đây là tam giác đều. Các cạnh không cần bằng nhau nên cạnh dài nhất còn dài hơn được.', 'This is the equilateral triangle. The sides need not be equal, so the longest can be longer.'),
      // lỗi: chỉ chừa mỗi cạnh kia 1 cm
      o('22 cm', '22 cm', 'Khi đó hai cạnh kia chỉ có 1 cm và 1 cm, không với tới nhau. Con kiểm lại bất đẳng thức tam giác.', 'Then the other sides are only 1 cm and 1 cm and cannot meet. Check the triangle inequality.')],
    'Cạnh dài nhất phải nhỏ hơn tổng hai cạnh kia, tức là nhỏ hơn nửa chu vi 12 cm. Số nguyên lớn nhất là 11 cm, ví dụ bộ 11, 7, 6.', 'The longest side must be less than the sum of the other two, so less than half the perimeter, 12 cm. The greatest whole number is 11 cm, for example 11, 7, 6.'),

    q('tri-angle-de1', 'compute', TS, 0, 'Tam giác ABC trong hình có ∠A = 48°, ∠B = 61°. Sắp xếp nào đúng với độ dài ba cạnh?', 'Triangle ABC in the picture has ∠A = 48° and ∠B = 61°. Which order of the side lengths is right?', [
      o('BC < CA < AB', 'BC < CA < AB', 'Đúng rồi. ∠C lớn nhất nên cạnh đối diện nó dài nhất.', 'Right. ∠C is the largest, so the side opposite it is the longest.'),
      // lỗi: cạnh lớn đối diện góc nhỏ
      o('AB < CA < BC', 'AB < CA < BC', 'Thứ tự này bị ngược. Góc lớn hơn thì cạnh đối diện dài hơn, con tính ∠C rồi xếp lại.', 'This order is reversed. A larger angle faces a longer side; find ∠C and order again.'),
      // lỗi: không tính ∠C, tưởng ∠C nhỏ nhất
      o('AB < BC < CA', 'AB < BC < CA', 'Thứ tự này coi ∠C là góc nhỏ nhất. Con lấy 180° trừ hai góc đã biết xem ∠C bằng bao nhiêu.', 'This order treats ∠C as the smallest angle. Take the two known angles from 180° to see what ∠C is.'),
      // lỗi: ghép góc với cạnh kề
      o('CA < BC < AB', 'CA < BC < AB', 'Thứ tự này ghép nhầm góc A với cạnh CA. Cạnh đối diện ∠A là cạnh không đi qua đỉnh A.', 'This order pairs angle A with side CA. The side opposite ∠A is the one that does not touch A.')],
    '∠C = 180° − 48° − 61° = 71°. Vì ∠A < ∠B < ∠C nên BC < CA < AB.', '∠C = 180° − 48° − 61° = 71°. Since ∠A < ∠B < ∠C, we have BC < CA < AB.', FIG.angles),

    q('tri-angle-de2', 'explain', TS, 3, 'Tam giác ABC có AB = 8 cm, AC = 10 cm, chưa biết BC. Kết luận nào chắc chắn đúng?', 'Triangle ABC has AB = 8 cm and AC = 10 cm; BC is unknown. Which statement must be true?', [
      o('∠B lớn hơn ∠C', '∠B is larger than ∠C', 'Đúng rồi. ∠B đối diện AC, ∠C đối diện AB, mà AC > AB.', 'Right. ∠B is opposite AC, ∠C is opposite AB, and AC > AB.'),
      // lỗi: ghép góc với cạnh kề
      o('∠C lớn hơn ∠B', '∠C is larger than ∠B', 'Kết luận này ghép góc với cạnh nằm sát nó. Con tìm cạnh đối diện của từng góc.', 'This matches each angle with a side next to it. Find the side opposite each angle.'),
      // lỗi: coi 10 là cạnh dài nhất
      o('∠B là góc lớn nhất', '∠B is the largest angle', 'Chưa chắc, vì BC có thể dài hơn 10 cm. Con chỉ so được hai góc đối diện hai cạnh đã biết.', 'Not certain, because BC may be longer than 10 cm. You can only compare the angles opposite the two known sides.'),
      // lỗi: góc xen giữa thì lớn nhất
      o('∠A là góc lớn nhất', '∠A is the largest angle', '∠A đối diện BC, mà BC chưa biết. Chưa đủ dữ kiện để nói về ∠A.', '∠A is opposite BC, and BC is unknown. There is not enough information about ∠A.')],
    'Góc đối diện với cạnh lớn hơn là góc lớn hơn. Biết AC > AB thì chỉ kết luận được ∠B > ∠C, còn ∠A phụ thuộc vào BC.', 'The angle opposite the longer side is larger. From AC > AB we can conclude only ∠B > ∠C; ∠A depends on BC.'),

    q('tri-perp-de1', 'explain', TS, 1, 'Nhìn hình. Khoảng cách từ điểm A đến đường thẳng d là độ dài đoạn nào?', 'Look at the picture. The distance from point A to line d is the length of which segment?', [
      o('Đoạn AQ', 'Segment AQ', 'Đúng rồi. Đoạn này vuông góc với d nên ngắn nhất.', 'Right. This segment is perpendicular to d, so it is the shortest.'),
      // lỗi: thẳng đứng là vuông góc
      o('Đoạn AP', 'Segment AP', 'Đoạn này thẳng đứng trên trang giấy, nhưng d lại nằm nghiêng. Con tìm dấu góc vuông với d.', 'This one is upright on the page, but d is sloping. Look for the right-angle mark with d.'),
      // lỗi: lấy đoạn dài nhất
      o('Đoạn AR', 'Segment AR', 'Đây là một đường xiên và dài hơn hẳn hai đoạn kia. Khoảng cách phải là đoạn ngắn nhất.', 'This is a slanting segment and clearly longer than the other two. The distance is the shortest one.'),
      // lỗi: đo dọc theo d
      o('Đoạn PR', 'Segment PR', 'Đoạn này nằm trên d, không đi qua A. Khoảng cách phải nối từ A tới d.', 'This one lies along d and does not touch A. The distance must join A to d.')],
    'Khoảng cách từ A đến d là độ dài đường vuông góc kẻ từ A đến d. Xoay trang giấy thế nào thì AQ vẫn vuông góc với d.', 'The distance from A to d is the length of the perpendicular from A to d. However you turn the page, AQ stays perpendicular to d.', FIG.slant),

    q('tri-perp-de2', 'find-error', TS, 2, 'Thuyền ở điểm T, cách bờ sông thẳng 40 m. Người lái nói: “Tôi chèo chéo theo một đường thẳng, mới đi 35 m là tới bờ.” Nhận xét nào đúng?', 'A boat is at point T, 40 m from a straight river bank. The rower says: “I rowed in a slanting straight line and reached the bank after only 35 m.” Which comment is right?', [
      o('Không thể, vì đường chéo phải dài hơn 40 m', 'Impossible, as a slanting line must be over 40 m', 'Đúng rồi. Đường vuông góc 40 m đã là ngắn nhất.', 'Right. The 40 m perpendicular is already the shortest.'),
      // lỗi: đi chéo là đường tắt
      o('Có thể, vì đi chéo là đường tắt ra bờ', 'Possible, as slanting is a short cut to the bank', 'Đi chéo là đường xiên. Con so đường xiên với đường vuông góc kẻ từ cùng điểm T.', 'Going at a slant is an oblique line. Compare it with the perpendicular from the same point T.'),
      // lỗi: đi xa chân vuông góc thì ngắn đi
      o('Có thể, nếu chỗ cập bờ ở xa về phía dưới', 'Possible, if the landing place is far downstream', 'Chỗ cập bờ càng xa chân đường vuông góc thì đường đi càng dài thêm.', 'The farther the landing place is from the foot of the perpendicular, the longer the trip.'),
      // lỗi: đòi thêm dữ kiện
      o('Chưa biết, vì đề không cho góc chèo thuyền', 'Not known, as the rowing angle is not given', 'Không cần biết góc. Chỉ cần so 35 m với khoảng cách từ T đến bờ.', 'The angle is not needed. Just compare 35 m with the distance from T to the bank.')],
    'Khoảng cách 40 m là độ dài đường vuông góc, ngắn hơn mọi đường xiên. Vậy không có đường thẳng nào từ T tới bờ chỉ dài 35 m.', 'The distance 40 m is the perpendicular, shorter than every slanting line. So no straight line from T to the bank is only 35 m long.'),

    q('gr-measure-de1', 'real-world', GR, 3, 'Ngôi nhà chắn giữa hai cọc A và B nên không đo thẳng được. Theo số đo trong hình, đo đoạn nào thì biết ngay độ dài AB?', 'A house stands between posts A and B, so AB cannot be measured directly. From the picture, which segment can be measured to give AB at once?', [
      o('Đoạn CD', 'Segment CD', 'Đúng rồi. ΔOAB = ΔOCD (c–g–c) nên hai cạnh này bằng nhau.', 'Right. ΔOAB = ΔOCD (SAS), so these two sides are equal.'),
      // lỗi: chọn cạnh của cặp tam giác kia
      o('Đoạn BC', 'Segment BC', 'BC nằm trong tam giác OBC. Con tìm tam giác bằng với tam giác OAB rồi lấy cạnh tương ứng.', 'BC belongs to triangle OBC. Find the triangle equal to OAB and take the matching side.'),
      // lỗi: chọn cạnh của cặp tam giác kia
      o('Đoạn AD', 'Segment AD', 'AD nằm trong tam giác OAD. Con ghép A với điểm cách O 18 m ở phía đối diện, ghép B tương tự.', 'AD belongs to triangle OAD. Match A with the point 18 m on the other side of O, and do the same for B.'),
      // lỗi: cộng dọc theo đường chéo
      o('Đoạn AC', 'Segment AC', 'AC đi qua O và dài 36 m theo hình, không liên quan đến AB. Con tìm hai tam giác bằng nhau.', 'AC passes through O and is 36 m by the picture; it does not tell you AB. Look for two congruent triangles.')],
    'OA = OC, ∠AOB = ∠COD (đối đỉnh), OB = OD nên ΔOAB = ΔOCD (c–g–c). Suy ra AB = CD.', 'OA = OC, ∠AOB = ∠COD (vertical angles) and OB = OD, so ΔOAB = ΔOCD (SAS). Hence AB = CD.', FIG.house),

    q('gr-measure-de2', 'real-world', GR, 0, 'Cọc A ở bên kia hồ. Trên bờ bên này, Vân đo được BC = 36 m, ∠ABC = 80°, ∠ACB = 50°. Khoảng cách AB bằng bao nhiêu?', 'Post A is across the lake. On this bank Van measures BC = 36 m, ∠ABC = 80° and ∠ACB = 50°. How long is AB?', [
      o('36 m', '36 m', 'Đúng rồi. ∠A cũng bằng 50° nên tam giác cân tại B.', 'Right. ∠A is also 50°, so the triangle is isosceles at B.'),
      // lỗi: cân thì gấp đôi
      o('72 m', '72 m', 'Số này gấp đôi BC. Con tính ∠A rồi xem hai góc nào bằng nhau, hai cạnh nào bằng nhau.', 'This is twice BC. Work out ∠A, then see which two angles and which two sides are equal.'),
      // lỗi: cho cạnh tỉ lệ với góc 50/80
      o('22,5 m', '22.5 m', 'Số này coi độ dài cạnh tỉ lệ thuận với số đo góc. Cạnh và góc không tỉ lệ như vậy, con tính góc còn lại trước.', 'This treats sides as directly proportional to angles. They are not; find the remaining angle first.'),
      // lỗi: đòi góc vuông
      o('Không tính được, vì không có góc vuông', 'It cannot be found, as there is no right angle', 'Không cần góc vuông. Ba góc của tam giác cộng lại bằng 180°, con tìm góc thứ ba nhé.', 'No right angle is needed. The angles add up to 180°, so find the third one.')],
    '∠A = 180° − 80° − 50° = 50° = ∠C. Tam giác ABC cân tại B nên AB = BC = 36 m.', '∠A = 180° − 80° − 50° = 50° = ∠C. Triangle ABC is isosceles at B, so AB = BC = 36 m.', FIG.island),

    q('gr-shortest-de1', 'compute', GR, 2, 'Bảng ghi bốn bộ thanh gỗ. Bộ nào đóng được một khung tam giác?', 'The table lists four sets of wooden bars. Which set can be made into a triangular frame?', [
      o('Bộ 3', 'Set 3', 'Đúng rồi. 32 + 50 = 82, lớn hơn 80.', 'Right. 32 + 50 = 82, which is more than 80.'),
      // lỗi: cho phép bằng nhau
      o('Bộ 1', 'Set 1', '25 + 35 = 60, vừa bằng thanh dài nhất. Khi đó ba thanh nằm bẹp trên một đường thẳng.', '25 + 35 = 60, exactly the longest bar. The three bars then lie flat in a line.'),
      // lỗi: chỉ kiểm cạnh nhỏ
      o('Bộ 2', 'Set 2', '20 + 45 = 65, chưa tới 70 nên hai thanh ngắn hở nhau. Con kiểm thanh dài nhất chứ không kiểm thanh ngắn.', '20 + 45 = 65, less than 70, so the short bars leave a gap. Check the longest bar, not a short one.'),
      // lỗi: thấy gần bằng là được
      o('Bộ 4', 'Set 4', '15 + 40 = 55, còn thiếu 1 cm so với thanh dài nhất. Thiếu ít cũng không khép kín được.', '15 + 40 = 55, 1 cm short of the longest bar. Even a small gap keeps it open.')],
    'So tổng hai thanh ngắn với thanh dài nhất. Chỉ bộ 3 có tổng lớn hơn hẳn: 82 > 80.', 'Compare the sum of the two shorter bars with the longest. Only set 3 has a strictly greater sum: 82 > 80.', FIG.bars),

    q('gr-shortest-de2', 'real-world', GR, 1, 'Nhà N cần nối vào ống nước chính bằng một đường ống thẳng ngắn nhất. Giả sử mỗi mét ống giá 40 000 đồng. Theo hình, tiền ống ít nhất là bao nhiêu?', 'House N is to be joined to the main pipe by the shortest straight pipe. Suppose each metre of pipe costs 40 000 dong. From the picture, what is the lowest cost of the pipe?', [
      o('840 000 đồng', '840 000 dong', 'Đúng rồi. Đoạn vuông góc NH dài 21 m là ngắn nhất.', 'Right. The perpendicular NH, 21 m, is the shortest.'),
      // lỗi: nối theo đường xiên
      o('1 160 000 đồng', '1 160 000 dong', 'Số này tính theo đoạn NK dài 29 m. NK là đường xiên, còn đoạn khác ngắn hơn.', 'This uses NK, 29 m. NK is a slanting line; there is a shorter one.'),
      // lỗi: đo dọc theo ống chính
      o('800 000 đồng', '800 000 dong', 'Số này tính theo đoạn HK dài 20 m, nhưng HK nằm trên ống chính, không đi từ nhà N.', 'This uses HK, 20 m, but HK lies along the main pipe and does not start at house N.'),
      // lỗi: cộng cả hai đoạn
      o('2 000 000 đồng', '2 000 000 dong', 'Số này cộng cả NH và NK. Chỉ cần một đường ống nối nhà với ống chính.', 'This adds NH and NK. Only one pipe is needed between the house and the main.')],
    'Đường vuông góc ngắn hơn mọi đường xiên nên chọn NH = 21 m. Tiền ống là 21 · 40 000 = 840 000 (đồng).', 'The perpendicular is shorter than every slanting line, so choose NH = 21 m. The cost is 21 · 40 000 = 840 000 (dong).', FIG.pipe),

    q('prism-lateral-de1', 'compute', PZ, 3, 'Trải phẳng ba mặt bên của một lăng trụ đứng tam giác được dải như hình. Diện tích xung quanh của lăng trụ là bao nhiêu?', 'The three side faces of a right triangular prism are laid flat to give the strip in the picture. What is the lateral area of the prism?', [
      o('180 cm²', '180 cm²', 'Đúng rồi. Dải dài 18 cm, rộng 10 cm.', 'Right. The strip is 18 cm long and 10 cm wide.'),
      // lỗi: bỏ sót một mặt
      o('110 cm²', '110 cm²', 'Số này mới tính hai mặt rộng 5 cm và 6 cm. Đáy tam giác có ba cạnh nên có ba mặt bên.', 'This counts only the 5 cm and 6 cm faces. A triangular base has three sides, so there are three side faces.'),
      // lỗi: nhân ba cạnh đáy
      o('210 cm²', '210 cm²', 'Số này là 5 · 6 · 7. Con cộng ba cạnh đáy để có chiều dài của dải rồi mới nhân.', 'This is 5 · 6 · 7. Add the three base sides to get the length of the strip, then multiply.'),
      // lỗi: cộng chu vi đáy với chiều cao
      o('28 cm²', '28 cm²', 'Số này là 18 + 10. Diện tích hình chữ nhật thì phải nhân hai kích thước.', 'This is 18 + 10. For the area of a rectangle, multiply the two measurements.')],
    'Chu vi đáy là 5 + 6 + 7 = 18 (cm). Diện tích xung quanh là 18 · 10 = 180 (cm²).', 'The perimeter of the base is 5 + 6 + 7 = 18 (cm). The lateral area is 18 · 10 = 180 (cm²).', FIG.strip),

    q('prism-lateral-de2', 'explain', PZ, 0, 'Một cây cột dạng lăng trụ đứng, đáy là hình thang, cao 3 m. Thợ chỉ sơn các mặt bên. Cần đo thêm gì để tính được diện tích phải sơn?', 'A pillar is a right prism with a trapezium base and is 3 m high. Only the side faces will be painted. What else must be measured to find the area to paint?', [
      o('Chu vi của mặt đáy', 'The perimeter of the base', 'Đúng rồi. Diện tích xung quanh bằng chu vi đáy nhân chiều cao.', 'Right. The lateral area is the base perimeter times the height.'),
      // lỗi: nhầm với thể tích
      o('Diện tích của mặt đáy', 'The area of the base', 'Số đo này nhân với chiều cao thì ra thể tích. Con hình dung trải các mặt bên thành một dải.', 'That times the height gives a volume. Picture the side faces laid out in one strip.'),
      // lỗi: nhầm chiều cao hình thang
      o('Chiều cao của hình thang đáy', 'The height of the trapezium', 'Chiều cao hình thang dùng để tính diện tích đáy. Các mặt bên dựng trên những cạnh nào?', 'That height is used for the area of the base. Which edges do the side faces stand on?'),
      // lỗi: chỉ đếm số mặt
      o('Số mặt bên của cây cột', 'The number of side faces', 'Đáy hình thang có 4 cạnh nên biết ngay có 4 mặt bên. Con còn thiếu bề rộng của các mặt ấy.', 'A trapezium has 4 sides, so there are 4 side faces. What is missing is how wide they are.')],
    'Trải các mặt bên được một dải dài bằng chu vi đáy, rộng 3 m. Biết chu vi đáy C thì diện tích phải sơn là C · 3 (m²), với C tính bằng mét.', 'Laid flat, the side faces form a strip as long as the base perimeter and 3 m wide. With base perimeter C in metres, the area to paint is C · 3 (m²).'),

    q('tm-centroid-de1', 'explain', TM, 2, 'Trong hình, đường trung tuyến kẻ từ A có bốn điểm đánh số. Đo thì thấy điểm 1 và điểm 3 chia đường này thành ba phần bằng nhau. Điểm nào là trọng tâm?', 'In the picture, the median from A carries four numbered points. Measuring shows that points 1 and 3 cut it into three equal parts. Which point is the centroid?', [
      o('Điểm 3', 'Point 3', 'Đúng rồi. Từ A tới đó dài hai phần, từ đó tới trung điểm dài một phần.', 'Right. From A to it is two parts, and from it to the midpoint is one part.'),
      // lỗi: đổi chỗ hai đoạn
      o('Điểm 1', 'Point 1', 'Điểm này chỉ cách A một phần. Trọng tâm nằm gần cạnh BC hơn gần đỉnh A.', 'This is only one part from A. The centroid is nearer to side BC than to vertex A.'),
      // lỗi: trọng tâm là trung điểm trung tuyến
      o('Điểm 2', 'Point 2', 'Điểm này nằm chính giữa đường trung tuyến. Trọng tâm không chia đôi trung tuyến.', 'This is the middle of the median. The centroid does not halve the median.'),
      // lỗi: nhầm với trung điểm cạnh
      o('Điểm 4', 'Point 4', 'Điểm này là trung điểm của cạnh BC. Trọng tâm nằm bên trong tam giác.', 'This is the midpoint of side BC. The centroid lies inside the triangle.')],
    'Trọng tâm G chia trung tuyến AM sao cho GA = 2/3 AM. Tính từ A, G nằm ở vạch chia thứ hai, tức điểm 3.', 'The centroid G divides median AM so that GA = 2/3 AM. Counting from A, G is at the second mark, which is point 3.', FIG.median),

    q('tm-centroid-de2', 'compute', TM, 1, 'Hai đường trung tuyến BN và CP cắt nhau tại G, biết GB = 8 cm, GP = 3 cm. Tổng BN + CP bằng bao nhiêu?', 'Medians BN and CP cross at G, with GB = 8 cm and GP = 3 cm. What is BN + CP?', [
      o('21 cm', '21 cm', 'Đúng rồi. BN = 12 cm và CP = 9 cm.', 'Right. BN = 12 cm and CP = 9 cm.'),
      // lỗi: coi G là trung điểm
      o('22 cm', '22 cm', 'Số này gấp đôi cả hai đoạn, tức là coi G là trung điểm. Con xem đoạn nào chiếm hai phần, đoạn nào chiếm một phần.', 'This doubles both segments, treating G as the midpoint. Decide which segment is two parts and which is one.'),
      // lỗi: coi GP cũng là 2/3
      o('16,5 cm', '16.5 cm', 'Cách này coi GP cũng chiếm 2/3 trung tuyến. P là trung điểm của cạnh, không phải đỉnh.', 'This treats GP as 2/3 of the median as well. P is the midpoint of a side, not a vertex.'),
      // lỗi: chỉ cộng hai đoạn đã cho
      o('11 cm', '11 cm', 'Số này là 8 + 3. Mỗi trung tuyến còn một đoạn nữa ở bên kia điểm G.', 'This is 8 + 3. Each median has another piece on the other side of G.')],
    'GB = 2/3 BN nên BN = 8 : 2 · 3 = 12 (cm). GP = 1/3 CP nên CP = 3 · 3 = 9 (cm). Tổng là 21 cm.', 'GB = 2/3 BN, so BN = 8 : 2 · 3 = 12 (cm). GP = 1/3 CP, so CP = 3 · 3 = 9 (cm). The total is 21 cm.', FIG.twoMed)
  ];

  KL.toan7BoSungDrills = [
    { id: 'toan7-bs-ti-le-xac-suat', title: { vi: 'Luyện bổ sung · Tỉ lệ và xác suất', en: 'More practice · Proportion and probability' }, goal: GOAL, levels: [
      lv('prop-cross', 'Nhân chéo trong tỉ lệ thức', 'Cross products in a proportion'), lv('prop-share', 'Chia theo tỉ lệ', 'Sharing in a ratio'), lv('pq-kind', 'Tỉ lệ thuận hay tỉ lệ nghịch', 'Direct or inverse proportion'), lv('pq-inverse', 'Tính với tỉ lệ nghịch', 'Working with inverse proportion'), lv('prob-value', 'Xác suất với các phần bằng nhau', 'Probability from equal parts')], questions: A },
    { id: 'toan7-bs-bieu-thuc-da-thuc', title: { vi: 'Luyện bổ sung · Biểu thức đại số và đa thức', en: 'More practice · Algebraic expressions and polynomials' }, goal: GOAL, levels: [
      lv('aexpr-words', 'Từ lời văn đến biểu thức', 'From words to an expression'), lv('poly-value', 'Thay số âm vào đa thức', 'Putting a negative number into a polynomial'), lv('poly-collect', 'Thu gọn, sắp xếp, tìm bậc', 'Collect, order, find the degree'), lv('pop-addsub', 'Cộng, trừ đa thức', 'Adding and subtracting polynomials'), lv('pop-mul', 'Nhân đa thức', 'Multiplying polynomials'), lv('pdiv-mono', 'Chia cho đơn thức', 'Dividing by a monomial'), lv('pdiv-long', 'Chia đa thức một biến', 'Dividing polynomials in one variable')], questions: B },
    { id: 'toan7-bs-tam-giac-lang-tru', title: { vi: 'Luyện bổ sung · Tam giác và lăng trụ đứng', en: 'More practice · Triangles and right prisms' }, goal: GOAL, levels: [
      lv('tri-ineq', 'Bất đẳng thức tam giác', 'The triangle inequality'), lv('tri-angle', 'Góc và cạnh đối diện', 'Angles and opposite sides'), lv('tri-perp', 'Đường vuông góc và đường xiên', 'Perpendicular and oblique lines'), lv('gr-measure', 'Đo gián tiếp', 'Indirect measurement'), lv('gr-shortest', 'Đường ngắn nhất, khung tam giác', 'Shortest path, triangular frame'), lv('prism-lateral', 'Diện tích xung quanh', 'Lateral area'), lv('tm-centroid', 'Trung tuyến và trọng tâm', 'Medians and the centroid')], questions: C }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7BoSungDrills };
})(typeof window !== 'undefined' ? window : globalThis);
