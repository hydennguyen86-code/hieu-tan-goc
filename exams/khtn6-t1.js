/* Thi thử tháng 1 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VII, Bài 25–29: phân loại sinh vật, khoá lưỡng phân, vi khuẩn,
 * làm sữa chua và quan sát vi khuẩn, virus.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc b6-classification, b6-bacteria, b6-lab-microbes, b6-viruses trong lessons/.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Chú thích "lỗi" cạnh phương án sai là nhầm lẫn mà phương án ấy bắt được.
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q04, q06, q07, q10, q12, q15, q19, tl1, tl2.
 * tests/exams-khtn6-t1.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#cbd5e1', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Đáp án đúng viết đầu tiên trong options; at là vị trí hiện ra của đáp án đó (0 = A … 3 = D). review: bài mở bằng link "Xem lại bài". */
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, cls, rx) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, stroke, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }
  function path(d, fill, stroke, w, cls) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls, w) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, w || 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 7, by + ux * 7], [bx + uy * 7, by - ux * 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
  }
  /** Bảng: x, y là các mép cột, hàng; ô là chuỗi, [vi, en] hoặc [vi, en, vi2, en2] (hai dòng). */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var cx = (x[c] + x[c + 1]) / 2, cy = (y[r] + y[r + 1]) / 2;
        s += rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r === 0 || c === 0 ? FILL : '#fff', SOFT);
        if (typeof v === 'string') v = [v, v];
        var two = v.length > 2;
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3]) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: bảy đơn vị, hai ô để trống ---------- */
  var figRanks = (function () {
    var row1 = [['Giới', 'Kingdom'], ['(1)', '(1)'], ['Lớp', 'Class'], ['Bộ', 'Order']], row2 = [['(2)', '(2)'], ['Chi', 'Genus'], ['Loài', 'Species']], s = '';
    function box(v, x, y, w) { return rect(x, y, w, 44, v[0][0] === '(' ? '#fef3c7' : FILL, SOFT, 'rank', 8) + label(x + w / 2, y + 22, v[0], v[1]); }
    row1.forEach(function (v, i) { var x = i ? 26 + i * 95 : 6; s += box(v, x, 22, i ? 78 : 100) + (i ? arrow(x - 16, 44, x - 1, 44, SOFT) : ''); });
    s += arrow(350, 68, 350, 106, SOFT) + label(334, 87, 'nhỏ dần', 'smaller', { anchor: 'end', color: SOFT });
    row2.forEach(function (v, i) { var w = i === 2 ? 92 : 78, x = 311 - i * 95 - (w - 78); s += box(v, x, 108, w) + (i ? arrow(x + w + 16, 130, x + w + 1, 130, SOFT) : ''); });
    return fig(168, s, 'Bảy đơn vị phân loại nối nhau bằng mũi tên từ lớn đến nhỏ: giới, ô (1), lớp, bộ, ô (2), chi, loài.',
      'Seven ranks joined by arrows from largest to smallest: kingdom, box (1), class, order, box (2), genus, species.');
  })();

  /* ---------- q03: một bộ có hai họ, mỗi vòng là một giống ---------- */
  var figNest = (function () {
    var s = rect(14, 14, 372, 192, '#f8fafc', INK, 'order', 12) + label(200, 34, 'Bộ', 'Order');
    s += rect(28, 54, 222, 138, '#dcfce7', GREEN, 'family', 12) + label(139, 74, 'Họ 1', 'Family 1') + rect(264, 54, 108, 138, '#fef3c7', AMBER, 'family', 12) + label(318, 74, 'Họ 2', 'Family 2');
    s += circle(92, 138, 46, '#fff', INK, 'genus') + circle(194, 138, 46, '#fff', INK, 'genus') + circle(318, 138, 46, '#fff', INK, 'genus');
    s += label(72, 138, 'M', '', { size: 24 }) + label(112, 138, 'K', '', { size: 24 }) + label(194, 138, 'N', '', { size: 24 }) + label(318, 138, 'P', '', { size: 24 });
    return fig(220, s, 'Khung lớn là một bộ, bên trong có hai họ. Họ 1 có hai vòng tròn: một vòng chứa M và K, một vòng chứa N. Họ 2 có một vòng tròn chứa P.',
      'The large frame is one order with two families inside. Family 1 has two circles: one holds M and K, the other holds N. Family 2 has one circle holding P.');
  })();

  /* ---------- q04: phiếu của bốn sinh vật ---------- */
  var figCards = fig(252, table([14, 130, 258, 386], [16, 60, 104, 148, 192, 236], [
    [['Sinh vật', 'No.'], ['Màng nhân', 'Membrane'], ['Số tế bào', 'Cells']],
    ['1', ['có', 'yes'], ['một', 'one']], ['2', ['không', 'no'], ['một', 'one']], ['3', ['có', 'yes'], ['nhiều', 'many']], ['4', ['có', 'yes'], ['nhiều', 'many']]
  ]), 'Bảng bốn sinh vật. 1: có màng nhân, một tế bào. 2: không có màng nhân, một tế bào. 3: có màng nhân, nhiều tế bào. 4: có màng nhân, nhiều tế bào.',
  'A table of four living things. 1: has a membrane round the nucleus, one cell. 2: no such membrane, one cell. 3: has the membrane, many cells. 4: has the membrane, many cells.');

  /* ---------- q06: số ảnh theo giới, 1 ảnh = 6 đơn vị ---------- */
  var figPhotos = (function () {
    var s = '', d = [[['Khởi sinh', 'Bacteria'], 6], [['Nguyên sinh', 'Protists'], 8], [['Nấm', 'Fungi'], 10], [['Thực vật', 'Plants'], 24], [['Động vật', 'Animals'], 32]];
    d.forEach(function (v, i) {
      var y = 18 + i * 42;
      s += label(132, y + 15, v[0][0], v[0][1], { anchor: 'end' }) + rect(142, y, v[1] * 6, 30, '#93c5fd', BLUE, 'bar') + label(142 + v[1] * 6 + 20, y + 15, String(v[1]));
    });
    return fig(232, s + line(142, 10, 142, 222, INK, 3), 'Biểu đồ số ảnh theo giới. Khởi sinh 6, Nguyên sinh 8, Nấm 10, Thực vật 24, Động vật 32.',
      'A chart of photos by kingdom. Bacteria 6, protists 8, fungi 10, plants 24, animals 32.');
  })();

  /* ---------- q07: chiếc lá dài 9 cm, rộng 3 cm (1 cm = 20 đơn vị) và khoá bốn ô ---------- */
  var figLeaf = (function () {
    var x = 60, y = 62, s = path('M' + x + ',' + y + ' Q' + (x + 90) + ',' + (y - 60) + ' ' + (x + 180) + ',' + y + ' Q' + (x + 90) + ',' + (y + 60) + ' ' + x + ',' + y + ' Z', '#86efac', GREEN, 3, 'leaf') + line(x - 24, y, x + 180, y, GREEN, 3);
    s += line(x, y + 44, x + 180, y + 44, SOFT, 2, 'long') + line(x, y + 38, x, y + 50, SOFT, 2) + line(x + 180, y + 38, x + 180, y + 50, SOFT, 2) + label(x + 90, y + 60, '9 cm');
    s += line(x + 200, y - 30, x + 200, y + 30, SOFT, 2, 'wide') + line(x + 194, y - 30, x + 206, y - 30, SOFT, 2) + line(x + 194, y + 30, x + 206, y + 30, SOFT, 2) + label(x + 212, y, '3 cm', '', { anchor: 'start' });
    s += rect(100, 146, 200, 40, FILL, SOFT, 'ask', 8) + label(200, 166, 'Mép có răng cưa?', 'Jagged edge?');
    s += line(150, 186, 105, 224, SOFT, 2) + line(250, 186, 295, 224, SOFT, 2) + label(108, 200, 'Có', 'Yes', { anchor: 'end', color: BLUE }) + label(292, 200, 'Không', 'No', { anchor: 'start', color: BLUE });
    [105, 295].forEach(function (c, i) {
      s += rect(c - 91, 224, 182, 58, FILL, SOFT, 'ask', 8) + label(c, 240, 'Dài hơn 2 lần', 'More than twice') + label(c, 266, 'chiều rộng?', 'as long as wide?');
      s += line(c - 40, 282, c - 48, 322, SOFT, 2) + line(c + 40, 282, c + 48, 322, SOFT, 2) + label(c - 54, 302, 'Có', 'Yes', { anchor: 'end', color: BLUE }) + label(c + 36, 302, 'Không', 'No', { anchor: 'end', color: BLUE });
      s += rect(c - 78, 322, 60, 40, '#fef3c7', AMBER, 'slot', 8) + label(c - 48, 342, String(i * 2 + 1)) + rect(c + 18, 322, 60, 40, '#fef3c7', AMBER, 'slot', 8) + label(c + 48, 342, String(i * 2 + 2));
    });
    return fig(376, s, 'Một chiếc lá mép trơn, dài 9 cm, rộng 3 cm. Bên dưới là khoá lưỡng phân. Câu đầu: mép có răng cưa? Nếu có, hỏi tiếp dài hơn 2 lần chiều rộng không: có là ô 1, không là ô 2. Nếu mép không có răng cưa, cũng hỏi như vậy: có là ô 3, không là ô 4.',
      'A leaf with a smooth edge, 9 cm long and 3 cm wide. Below is a key. First: is the edge jagged? If yes, is it more than twice as long as wide: yes is box 1, no is box 2. If the edge is not jagged, the same question: yes is box 3, no is box 4.');
  })();

  /* ---------- q10: ba vùng nhìn trong kính ---------- */
  function wave(x, y, w, n) { var d = 'M' + f(x) + ',' + f(y), k = w / n; for (var i = 0; i < n; i++) d += ' q' + f(k / 2) + ',' + (i % 2 ? 18 : -18) + ' ' + f(k) + ',0'; return d; }
  var figShapes = (function () {
    var s = '';
    ['P', 'Q', 'R'].forEach(function (n, i) { s += circle(72 + i * 128, 78, 58, '#f0f9ff', SOFT, 'view') + label(72 + i * 128, 154, n, '', { size: 22 }); });
    [[52, 54], [94, 60], [72, 82], [46, 98], [90, 106]].forEach(function (p) { s += circle(p[0], p[1], 9, '#fca5a5', RED, 'ball'); });
    s += path(wave(162, 58, 72, 6), 'none', RED, 6, 'spiral') + path(wave(170, 100, 60, 5), 'none', RED, 6, 'spiral');
    [[300, 44], [330, 70], [292, 94]].forEach(function (p) { s += rect(p[0], p[1], 46, 16, '#fca5a5', RED, 'rod', 8); });
    return fig(176, s, 'Ba vùng nhìn trong kính hiển vi. P có năm hạt tròn. Q có hai sợi uốn lượn như lò xo. R có ba thanh ngắn, hai đầu tròn.',
      'Three microscope views. P has five round dots. Q has two threads twisted like springs. R has three short bars with rounded ends.');
  })();

  /* ---------- q12: thước dưới ảnh, 1 µm = 42 đơn vị; vi khuẩn từ vạch 2 tới vạch 6 ---------- */
  var figRuler = (function () {
    var X = function (v) { return 40 + v * 42; }, s = rect(X(2), 28, X(6) - X(2), 42, '#fca5a5', RED, 'germ', 21), i;
    s += line(X(0), 110, X(7.6), 110, INK, 3);
    for (i = 0; i <= 7; i++) s += line(X(i), 100, X(i), 120, INK, 3, 'tick') + label(X(i), 138, String(i));
    s += label(X(7) + 34, 138, 'µm') + line(X(2), 72, X(2), 98, GRID, 2, null, true) + line(X(6), 72, X(6), 98, GRID, 2, null, true);
    return fig(162, s, 'Một vi khuẩn hình que nằm phía trên một thước chia theo micrômét. Một đầu ở vạch 2, đầu kia ở vạch 6.',
      'A rod-shaped bacterium lies above a scale in micrometres. One end is at mark 2 and the other at mark 6.');
  })();

  /* ---------- q15: vi khuẩn trên tay, 1 nghìn = 1,5 đơn vị ---------- */
  var figHands = (function () {
    var Y = 186, s = '';
    [[['Không', 'No'], ['rửa', 'wash'], 100], [['Nước', 'Clean'], ['sạch', 'water'], 60], [['Xà phòng', 'Soap'], ['20 giây', '20 seconds'], 8]].forEach(function (b, i) {
      var x = 44 + i * 118;
      s += rect(x, Y - b[2] * 1.5, 76, b[2] * 1.5, '#93c5fd', BLUE, 'bar') + label(x + 38, Y - b[2] * 1.5 - 16, String(b[2])) + label(x + 38, Y + 18, b[0][0], b[0][1]) + label(x + 38, Y + 44, b[1][0], b[1][1]);
    });
    return fig(252, s + line(24, Y, 376, Y, INK, 3), 'Biểu đồ số vi khuẩn trên tay, tính bằng nghìn con. Không rửa: 100. Rửa bằng nước sạch: 60. Rửa bằng xà phòng 20 giây: 8.',
      'A chart of bacteria on a hand, in thousands. No washing: 100. Clean water: 60. Soap for 20 seconds: 8.');
  })();

  /* ---------- q19: ba hạt virus cắt đôi ---------- */
  var figViruses = (function () {
    var s = '', i, hex = function (cx, cy, r) { var p = []; for (var k = 0; k < 6; k++) p.push(f(cx + r * Math.sin(k * Math.PI / 3)) + ',' + f(cy - r * Math.cos(k * Math.PI / 3))); return 'M' + p.join(' L') + ' Z'; };
    s += rect(44, 18, 52, 124, '#fef3c7', AMBER, 'coat', 6);
    for (i = 0; i < 8; i++) s += line(46, 34 + i * 14, 94, 26 + i * 14, AMBER, 2, 'turn');
    s += path(hex(200, 80, 56), '#fef3c7', AMBER, 4, 'block') + path('M178,66 q12,-18 22,0 t22,0 M178,92 q12,-18 22,0 t22,0', 'none', RED, 4, 'core');
    s += path(hex(330, 52, 34), '#fef3c7', AMBER, 4, 'head') + path('M316,50 q7,-12 14,0 t14,0', 'none', RED, 4, 'core') + rect(322, 88, 16, 40, '#fef3c7', AMBER, 'tail') + line(324, 128, 306, 144, AMBER, 3) + line(336, 128, 354, 144, AMBER, 3);
    [70, 200, 330].forEach(function (x, k) { s += label(x, 168, 'Virus ' + (k + 1)); });
    return fig(190, s, 'Ba hạt virus. Virus 1 là một que dài, các vạch vỏ xếp nghiêng đều nhau. Virus 2 là một hình nhiều cạnh, có sợi ở trong. Virus 3 có đầu nhiều cạnh nối với đuôi và chân mảnh.',
      'Three virus particles. Virus 1 is a long rod with evenly slanted lines on its coat. Virus 2 has a many-sided outline with a strand inside. Virus 3 has a many-sided head joined to a tail and thin legs.');
  })();

  /* ---------- tl1: khoá của Hoà ---------- */
  var figKey = (function () {
    var s = rect(120, 14, 160, 42, FILL, SOFT, 'ask', 8) + label(200, 35, '1. Có cánh?', '1. Has wings?');
    s += line(160, 56, 105, 98, SOFT, 2) + line(240, 56, 295, 98, SOFT, 2) + label(112, 74, 'Có', 'Yes', { anchor: 'end', color: BLUE }) + label(288, 74, 'Không', 'No', { anchor: 'start', color: BLUE });
    s += rect(20, 98, 170, 42, FILL, SOFT, 'ask', 8) + label(105, 119, '2. Đẹp?', '2. Pretty?') + rect(210, 98, 176, 42, FILL, SOFT, 'ask', 8) + label(298, 119, '3. Có vỏ cứng?', '3. Hard shell?');
    [105, 295].forEach(function (c, i) {
      s += line(c - 40, 140, c - 46, 184, SOFT, 2) + line(c + 40, 140, c + 46, 184, SOFT, 2) + label(c - 52, 162, 'Có', 'Yes', { anchor: 'end', color: BLUE }) + label(c + 35, 162, 'Không', 'No', { anchor: 'end', color: BLUE });
      s += rect(c - 80, 184, 68, 40, '#fef3c7', AMBER, 'slot', 8) + label(c - 46, 204, 'Ô ' + (i * 2 + 1), 'Box ' + (i * 2 + 1)) + rect(c + 12, 184, 68, 40, '#fef3c7', AMBER, 'slot', 8) + label(c + 46, 204, 'Ô ' + (i * 2 + 2), 'Box ' + (i * 2 + 2));
    });
    return fig(238, s, 'Khoá của Hoà. Câu 1: có cánh? Nếu có, câu 2: đẹp? Có là ô 1, không là ô 2. Nếu không có cánh, câu 3: có vỏ cứng? Có là ô 3, không là ô 4.',
      'Hoa’s key. Question 1: has wings? If yes, question 2: pretty? Yes is box 1, no is box 2. If it has no wings, question 3: hard shell? Yes is box 3, no is box 4.');
  })();

  /* ---------- tl2: bảng so sánh còn ba ô trống ---------- */
  var figCompare = fig(228, table([14, 172, 274, 386], [16, 60, 104, 160, 212], [
    [['Đặc điểm', 'Feature'], ['Virus', 'Virus'], ['Vi khuẩn', 'Bacterium']],
    [['Tế bào', 'Cell'], '(1)', ['một', 'one']],
    [['Vật chất', 'Genetic', 'di truyền', 'material'], ['có', 'yes'], '(2)'],
    [['Kháng sinh', 'Antibiotics', 'diệt được?', 'kill it?'], ['không', 'no'], '(3)']
  ]), 'Bảng so sánh virus với vi khuẩn, còn ba ô trống. Tế bào: virus ô (1), vi khuẩn một. Vật chất di truyền: virus có, vi khuẩn ô (2). Kháng sinh diệt được không: virus không, vi khuẩn ô (3).',
  'A table comparing a virus with a bacterium, with three gaps. Cell: virus (1), bacterium one. Genetic material: virus yes, bacterium (2). Do antibiotics kill it: virus no, bacterium (3).');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Phân loại sinh vật và khoá lưỡng phân (Bài 25, 26)', en: 'Part 1 · Classification and keys (Lessons 25, 26)' }, items: [
      q('q01', 'explain', 'b6-classification', 1, 'Bạn Lâm xếp bảy đơn vị phân loại từ lớn đến nhỏ nhưng còn bỏ trống hai ô. Ô (1) và ô (2) lần lượt là gì?',
        'Lam puts the seven ranks in order from largest to smallest but leaves two boxes empty. What are (1) and (2), in that order?', [
          o('Ngành và họ', 'Phylum and family', 'Ngành nằm ngay dưới giới, họ nằm giữa bộ và chi.', 'The phylum comes right below the kingdom, and the family sits between order and genus.'),
          o('Họ và ngành', 'Family and phylum', 'Hai tên này có trong dãy, nhưng con xem lại: đơn vị nào gồm nhiều loài hơn?', 'Both names belong in the list, but which of the two holds more species?'), // lỗi: đảo thứ tự lớn nhỏ
          o('Ngành và giống', 'Phylum and genus', 'Ô (1) hợp lí. Còn giống là tên gọi khác của một đơn vị đã có sẵn trong hình.', 'Box (1) fits. But look: the genus is already shown in the picture.'), // lỗi: không biết giống = chi
          o('Nhóm và họ', 'Group and family', 'Ô (2) hợp lí. Còn “nhóm” là từ nói chung, không phải tên một đơn vị phân loại.', 'Box (2) fits. But “group” is an everyday word, not the name of a rank.') // lỗi: dùng từ thường ngày
        ], 'Bảy đơn vị từ lớn đến nhỏ là giới, ngành, lớp, bộ, họ, chi (giống), loài.', 'From largest to smallest, the seven ranks are kingdom, phylum, class, order, family, genus, species.', figRanks),
      q('q02', 'explain', 'b6-classification', 0, 'Con trâu nhà thuộc giống Bubalus, tên loài là bubalis. Trên biển ở vườn thú, tên khoa học của trâu phải viết thế nào?',
        'The water buffalo belongs to the genus Bubalus and its species name is bubalis. How should its scientific name be written on a zoo sign?', [
          o('Bubalus bubalis', 'Bubalus bubalis', 'Tên giống viết trước và viết hoa chữ đầu, tên loài viết thường.', 'The genus comes first with a capital letter; the species name is in small letters.'),
          o('bubalis Bubalus', 'bubalis Bubalus', 'Ở đây tên loài đứng trước. Con nhớ lại phần nào phải viết trước.', 'Here the species name comes first. Recall which part goes first.'), // lỗi: đảo thứ tự
          o('Bubalus Bubalis', 'Bubalus Bubalis', 'Thứ tự đúng rồi. Con xem lại chữ đầu của phần tên loài.', 'The order is right. Look again at the first letter of the species name.'), // lỗi: viết hoa cả hai
          o('bubalus bubalis', 'bubalus bubalis', 'Thứ tự đúng rồi. Con xem lại chữ đầu của phần tên giống.', 'The order is right. Look again at the first letter of the genus name.') // lỗi: viết thường cả hai
        ], 'Tên khoa học gồm tên giống (viết hoa chữ đầu) rồi tới tên loài (viết thường). In trong sách, tên này còn được viết nghiêng.', 'A scientific name has the genus (capital first letter) and then the species (small letters). In books it is also printed in italics.'),
      q('q03', 'explain', 'b6-classification', 3, 'Hình vẽ cách xếp bốn loài thú M, K, N, P (giả sử). Mỗi vòng tròn là một giống. Loài nào gần với M nhất?',
        'The picture shows how four mammal species M, K, N and P are grouped (made-up). Each circle is a genus. Which species is closest to M?', [
          o('Loài K', 'Species K', 'Hai loài này chung cả giống, là đơn vị nhỏ nhất trong hình.', 'The two share even the genus, the smallest rank in the picture.'),
          o('Loài N', 'Species N', 'Loài này chung họ với M. Con tìm xem có loài nào chung một đơn vị nhỏ hơn nữa không.', 'This one shares a family with M. Is there one that shares an even smaller rank?'), // lỗi: dừng ở họ
          o('Loài P', 'Species P', 'Loài này và M chỉ gặp nhau ở khung lớn nhất. Con đi từ vòng tròn chứa M trở ra.', 'This one meets M only in the largest frame. Start from the circle around M and work outwards.'), // lỗi: nhìn khung ngoài
          o('Ba loài gần như nhau', 'All three equally', 'Cả bốn loài đúng là cùng một bộ, nhưng trong bộ còn chia nhỏ tiếp. Con xem các khung bên trong.', 'All four do share an order, but the order is divided further. Look at the frames inside.') // lỗi: chỉ xét bộ
        ], 'Đơn vị chung càng nhỏ thì hai loài càng gần nhau. M và K cùng giống; M và N chỉ cùng họ; M và P chỉ cùng bộ.', 'The smaller the rank two species share, the closer they are. M and K share a genus; M and N share only a family; M and P share only an order.', figNest),
      q('q04', 'explain', 'b6-classification', 1, 'Bảng ghi đặc điểm tế bào của bốn sinh vật (giả sử). Sinh vật nào thuộc giới Khởi sinh?',
        'The table shows the cells of four living things (made-up data; “membrane” means a membrane around the nucleus). Which one belongs to the kingdom of bacteria (Monera)?', [
          o('Sinh vật 2', 'Living thing 2', 'Cơ thể chỉ có một tế bào và tế bào chưa có màng nhân.', 'Its body is one cell, and that cell has no membrane around its genetic material.'),
          o('Sinh vật 1', 'Living thing 1', 'Cơ thể đơn bào thì hợp, nhưng con đọc tiếp cột về màng nhân.', 'One cell does fit, but read the column about the membrane too.'), // lỗi: cứ đơn bào là Khởi sinh
          o('Sinh vật 3', 'Living thing 3', 'Con xem lại cả hai cột: cơ thể của giới này gồm mấy tế bào, tế bào có màng nhân không?', 'Check both columns: how many cells do bodies in this kingdom have, and is there a membrane?'), // lỗi: nhầm với nhân thực đa bào
          o('Sinh vật 1 và 2', 'Living things 1 and 2', 'Hai sinh vật này cùng đơn bào, nhưng khác nhau ở cột bên cạnh. Con so lại cột đó.', 'Both have one cell, but they differ in the next column. Compare that column.') // lỗi: chỉ xét số tế bào
        ], 'Giới Khởi sinh gồm những sinh vật đơn bào, nhân sơ, tức là tế bào chưa có màng nhân. Bốn giới còn lại đều nhân thực.', 'This kingdom is made of single-celled living things whose cells have no membrane around the nucleus. The other four kingdoms all have a true nucleus.', figCards),
      q('q05', 'real-world', 'b6-classification', 3, 'Bảo tàng có năm phòng, mỗi phòng trưng bày một giới. Hôm nay chỉ mở ba phòng: Nấm, Thực vật, Động vật. Ngân sẽ không gặp mẫu vật nào?',
        'A museum has five rooms, one for each kingdom. Today only three are open: Fungi, Plants and Animals. Which exhibit will Ngan not see?', [
          o('Ảnh phóng to trùng giày', 'A blown-up photo of a Paramecium', 'Trùng giày thuộc giới Nguyên sinh, phòng ấy hôm nay đóng cửa.', 'A Paramecium is a protist, and that room is closed today.'),
          o('Mô hình một con giun đất', 'A model of an earthworm', 'Giun đất đa bào, ăn chất mùn trong đất. Con xem nó thuộc phòng nào trong ba phòng đang mở.', 'An earthworm has many cells and feeds on humus. Which open room does it belong to?'), // lỗi: quên giun là động vật
          o('Hộp kính trồng rêu xanh', 'A glass box of green moss', 'Rêu có màu xanh lục và tự quang hợp. Con xem đó là đặc điểm của giới nào.', 'Moss is green and makes its own food. Which kingdom does that point to?'), // lỗi: rêu nhỏ nên không phải thực vật
          o('Ảnh chụp mốc trên bánh mì', 'A photo of mould on bread', 'Mốc không phải vết bẩn mà là một sinh vật. Con nhớ lại mốc lấy thức ăn thế nào.', 'Mould is not a stain but a living thing. Recall how it gets its food.') // lỗi: không biết mốc là nấm
        ], 'Giun đất ở phòng Động vật, rêu ở phòng Thực vật, mốc ở phòng Nấm. Trùng giày là sinh vật đơn bào, nhân thực, thuộc giới Nguyên sinh.', 'The earthworm is in the Animal room, moss in the Plant room and mould in the Fungi room. A Paramecium has one cell with a true nucleus and is a protist.'),
      q('q06', 'compute', 'b6-classification', 2, 'Biểu đồ ghi số ảnh sinh vật mà lớp 6C chụp và sưu tầm (giả sử). Có bao nhiêu ảnh là của sinh vật nhân thực?',
        'The chart shows the photos of living things collected by class 6C (made-up data). How many photos show living things with a true nucleus (eukaryotes)?', [
          o('74 ảnh', '74 photos', 'Cộng bốn giới nhân thực, bỏ riêng giới Khởi sinh.', 'Add the four kingdoms with a true nucleus and leave out the bacteria.'),
          o('66 ảnh', '66 photos', 'Tổng này còn thiếu một giới gồm phần lớn sinh vật đơn bào. Con đọc lại từng hàng của biểu đồ.', 'This total leaves out a kingdom made mostly of single-celled things. Read each row again.'), // lỗi: quên Nguyên sinh (10 + 24 + 32)
          o('80 ảnh', '80 photos', 'Đây là tổng cả năm hàng. Có một giới mà tế bào chưa có màng nhân, con cần để riêng.', 'This is the total of all five rows. One kingdom has cells without a membrane round the nucleus.'), // lỗi: tính cả Khởi sinh
          o('56 ảnh', '56 photos', 'Tổng này mới có thực vật và động vật. Con nghĩ xem còn giới nào có tế bào nhân thực.', 'This counts only plants and animals. Which other kingdoms have true nuclei?') // lỗi: 24 + 32
        ], 'Bốn giới nhân thực là Nguyên sinh, Nấm, Thực vật và Động vật: 8 + 10 + 24 + 32 = 74 (ảnh).', 'The four kingdoms with true nuclei are protists, fungi, plants and animals: 8 + 10 + 24 + 32 = 74 photos.', figPhotos),
      q('q07', 'real-world', 'b6-classification', 2, 'Nhóm Kiên nhặt lá rụng trong sân trường và lập khoá để xếp lá. Chiếc lá trong hình tới ô nào?',
        'Kien’s group collects fallen leaves in the schoolyard and makes a key to sort them. Which box does the leaf in the picture reach?', [
          o('Ô 3', 'Box 3', 'Mép lá trơn, còn chiều dài thì gấp ba lần chiều rộng.', 'The edge is smooth, and the leaf is three times as long as it is wide.'),
          o('Ô 1', 'Box 1', 'Câu thứ hai trả lời đúng rồi. Con nhìn lại mép lá để trả lời câu đầu tiên.', 'The second answer is right. Look at the edge again for the first question.'), // lỗi: sai câu 1
          o('Ô 4', 'Box 4', 'Câu đầu trả lời đúng rồi. Con lấy 9 cm so với 2 lần của 3 cm.', 'The first answer is right. Compare 9 cm with twice 3 cm.'), // lỗi: sai câu 2
          o('Ô 2', 'Box 2', 'Con đi lại từ câu đầu: nhìn mép lá trước, rồi mới so hai số đo.', 'Start again: look at the edge first, then compare the two measurements.') // lỗi: sai cả hai câu
        ], 'Mép lá không có răng cưa nên đi sang nhánh bên phải. Hai lần chiều rộng là 2 × 3 = 6 (cm), mà lá dài 9 cm, hơn 6 cm, nên trả lời “Có”.', 'The edge is not jagged, so go to the right branch. Twice the width is 2 × 3 = 6 cm, and the leaf is 9 cm long, more than 6 cm, so the answer is “Yes”.', figLeaf),
      q('q08', 'compute', 'b6-classification', 0, 'Nhóm Khôi đã lập xong một khoá lưỡng phân gồm 6 câu hỏi. Mỗi câu tách một nhóm thành hai, cuối cùng mỗi ô còn đúng một loài hoa. Khoá này gọi tên được bao nhiêu loài hoa?',
        'Khoi’s group has finished a key with 6 questions. Each question splits one group into two, and in the end each box holds exactly one kind of flower. How many kinds of flowers can this key name?', [
          o('7 loài', '7 kinds', 'Bắt đầu từ 1 nhóm, mỗi câu hỏi làm thêm đúng một nhóm.', 'Start with 1 group; each question adds exactly one more group.'),
          o('6 loài', '6 kinds', 'Số này coi mỗi câu ứng với một loài. Con thử với 1 câu hỏi xem tách được mấy nhóm.', 'This gives one kind to each question. Try with a single question: how many groups do you get?'), // lỗi: số câu = số loài
          o('12 loài', '12 kinds', 'Mỗi câu có hai nhánh, nhưng nhiều nhánh lại dẫn tới câu hỏi tiếp theo. Con vẽ thử khoá 2 câu rồi đếm ô cuối.', 'Each question has two branches, but many lead to another question. Draw a key with 2 questions and count the end boxes.'), // lỗi: 6 × 2
          o('5 loài', '5 kinds', 'Con đang trừ đi 1. Con thử với khoá có 1 câu hỏi xem số loài nhiều hơn hay ít hơn số câu.', 'This takes away 1. With a one-question key, are there more kinds than questions, or fewer?') // lỗi: 6 − 1
        ], 'Lúc đầu cả nhóm hoa là 1 nhóm. Sau 6 lần tách có 1 + 6 = 7 nhóm, mỗi nhóm một loài.', 'At first all the flowers form 1 group. After 6 splits there are 1 + 6 = 7 groups, one kind in each.'),
      q('q09', 'find-error', 'b6-classification', 3, 'Vinh lập khoá cho sáu loài chim: sẻ, sáo, bồ câu, cú, vẹt, gà. Câu đầu tiên Vinh viết là “Có lông vũ hay không?”. Vì sao câu này không dùng được?',
        'Vinh makes a key for six birds: sparrow, starling, pigeon, owl, parrot and chicken. The first question is “Has feathers or not?” Why does it not work?', [
          o('Cả sáu loài cùng rẽ về một nhánh', 'All six go down the same branch', 'Loài nào cũng trả lời “Có”, nhánh kia trống nên nhóm chưa hề được tách.', 'Every one answers “Yes”, the other branch is empty, so nothing is split.'),
          o('Mỗi người nhìn lông vũ một kiểu', 'People do not agree on what feathers are', 'Lông vũ là đặc điểm nhìn thấy rõ, ai cũng trả lời giống nhau. Con thử trả lời cho từng loài chim.', 'Feathers are easy to see and everyone agrees. Try answering for each bird.'), // lỗi: nhầm với câu cảm tính
          o('Câu này hỏi hai đặc điểm một lúc', 'It asks about two features at once', 'Câu chỉ hỏi về một đặc điểm: có hoặc không có. Con thử trả lời cho từng loài chim.', 'It asks about one feature: there or not there. Try answering for each bird.'), // lỗi: nhầm với câu ghép
          o('Câu đầu tiên phải hỏi về độ to nhỏ', 'The first question must be about size', 'To hay nhỏ còn tuỳ so với con nào. Con thử trả lời câu của Vinh cho từng loài chim.', 'Big or small depends on what you compare with. Try Vinh’s question on each bird.') // lỗi: dùng đặc điểm so sánh
        ], 'Câu hỏi tốt phải chia nhóm thành hai phần, phần nào cũng có ít nhất một loài. Chim nào cũng có lông vũ nên Vinh cần chọn đặc điểm khác, ví dụ mỏ có cong quặp hay không.', 'A good question splits the group into two parts with at least one species in each. All birds have feathers, so Vinh needs another feature, such as whether the beak is hooked.')
    ] },
    { title: { vi: 'Phần 2 · Vi khuẩn (Bài 27)', en: 'Part 2 · Bacteria (Lesson 27)' }, items: [
      q('q10', 'explain', 'b6-bacteria', 1, 'Ba vùng nhìn P, Q, R trong kính hiển vi có ba loại vi khuẩn. Chúng lần lượt có hình dạng nào?',
        'Three microscope views P, Q and R show three kinds of bacteria. What are their shapes, in that order?', [
          o('Cầu, xoắn, que', 'Round, spiral, rod', 'Hạt tròn là hình cầu, sợi uốn như lò xo là hình xoắn, thanh ngắn là hình que.', 'Round dots are spheres, threads like springs are spirals and short bars are rods.'),
          o('Que, xoắn, cầu', 'Rod, spiral, round', 'Hình ở giữa thì đúng. Con nhìn lại P và R: bên nào là hạt tròn?', 'The middle one is right. Look at P and R again: which has round dots?'), // lỗi: nhầm que với cầu
          o('Cầu, que, xoắn', 'Round, rod, spiral', 'Hình đầu tiên thì đúng. Con nhìn lại Q: sợi thẳng hay uốn lượn?', 'The first one is right. Look at Q again: is it straight or twisted?'), // lỗi: đảo que và xoắn
          o('Xoắn, cầu, que', 'Spiral, round, rod', 'Hình cuối thì đúng. Con so lại P với Q xem bên nào uốn như lò xo.', 'The last one is right. Compare P with Q: which is twisted like a spring?') // lỗi: đảo hai hình đầu
        ], 'Vi khuẩn thường có ba hình dạng: hình que, hình cầu và hình xoắn. Phải soi kính hiển vi mới thấy.', 'Bacteria usually have three shapes: rods, spheres and spirals. You need a microscope to see them.', figShapes),
      q('q11', 'connect', 'b6-bacteria', 2, 'Tế bào lá cây và tế bào vi khuẩn đều có những phần nào sau đây?',
        'Which of these parts do both a leaf cell and a bacterial cell have?', [
          o('Màng tế bào và tế bào chất', 'Cell membrane and cytoplasm', 'Tế bào nào cũng có hai phần này, dù là nhân sơ hay nhân thực.', 'Every cell has these two, with or without a true nucleus.'),
          o('Màng tế bào và màng nhân', 'Cell and nuclear membranes', 'Phần thứ nhất thì đúng. Còn vật chất di truyền của vi khuẩn có màng bao quanh không?', 'The first part is right. But is a bacterium’s genetic material wrapped in a membrane?'), // lỗi: vi khuẩn có màng nhân
          o('Tế bào chất và chiếc roi', 'Cytoplasm and a tail (flagellum)', 'Phần thứ nhất thì đúng. Còn roi dùng để bơi, tế bào lá cây có cần bơi không?', 'The first part is right. But a flagellum is for swimming. Does a leaf cell swim?'), // lỗi: tế bào nào cũng có roi
          o('Màng nhân và chiếc roi', 'Nuclear membrane and a flagellum', 'Mỗi phần này chỉ có thể gặp ở một trong hai tế bào. Con xét từng phần một.', 'Each of these can be found in only one of the two cells. Check them one by one.') // lỗi: gộp phần riêng của mỗi bên
        ], 'Vi khuẩn là một tế bào nên có màng tế bào, tế bào chất và vật chất di truyền. Khác với tế bào lá, vật chất di truyền của nó nằm ở vùng nhân, chưa có màng bao.', 'A bacterium is a cell, so it has a cell membrane, cytoplasm and genetic material. Unlike in a leaf cell, that material lies in a nuclear region with no membrane around it.'),
      q('q12', 'compute', 'b6-bacteria', 0, 'Hình vẽ lại ảnh chụp một vi khuẩn hình que, bên dưới là thước đo bằng micrômét (µm). Vi khuẩn này dài bao nhiêu (giả sử)?',
        'The drawing is from a photo of a rod-shaped bacterium, with a scale in micrometres (µm) below. How long is this bacterium (made-up data)?', [
          o('4 µm', '4 µm', 'Lấy số ở đầu này trừ số ở đầu kia.', 'Subtract the reading at one end from the reading at the other.'),
          o('6 µm', '6 µm', 'Số này là vạch ở đầu bên phải. Đầu bên trái có nằm ở vạch 0 không?', 'This is the mark at the right end. Is the left end at mark 0?'), // lỗi: đọc vạch cuối
          o('5 µm', '5 µm', 'Số này là số vạch mà vi khuẩn chạm tới. Con đếm các khoảng nằm giữa hai vạch.', 'This is how many marks it touches. Count the gaps between marks.'), // lỗi: đếm vạch
          o('8 µm', '8 µm', 'Số này lấy hai đầu cộng lại. Con nghĩ xem đoạn giữa hai vạch thì phải cộng hay trừ.', 'This adds the two ends. For the distance between two marks, should you add or subtract?') // lỗi: 2 + 6
        ], 'Vi khuẩn nằm từ vạch 2 tới vạch 6 nên dài 6 − 2 = 4 (µm). 1 mm bằng 1 000 µm, vì vậy mắt thường không nhìn thấy vi khuẩn.', 'It lies from mark 2 to mark 6, so it is 6 − 2 = 4 µm long. 1 mm is 1 000 µm, so you cannot see bacteria with the naked eye.', figRuler),
      q('q13', 'real-world', 'b6-bacteria', 1, 'Ông nội ủ rau thừa và vỏ quả trong một cái thùng để làm phân. Ông rải lên trên một lớp đất vườn mỏng. Lớp đất này giúp gì?',
        'Grandpa keeps vegetable scraps and fruit peel in a bin to make compost. He spreads a thin layer of garden soil on top. How does the soil help?', [
          o('Đem thêm vi khuẩn phân huỷ vào thùng', 'It brings in bacteria that break things down', 'Trong đất vườn có nhiều vi khuẩn phân huỷ xác cây.', 'Garden soil has many bacteria that break down dead plants.'),
          o('Giết hết vi khuẩn có ở trong vỏ quả', 'It kills all the bacteria on the peel', 'Nếu không còn vi khuẩn thì rau thừa có mục được không? Con nhớ lại hộp đất hấp nóng.', 'Without bacteria, would the scraps rot? Recall the box of soil that had been heated.'), // lỗi: vi khuẩn nào cũng phải diệt
          o('Giữ cho rau thừa được tươi thật lâu', 'It keeps the scraps fresh for longer', 'Ông muốn rau mục đi để làm phân. Con nghĩ xem sinh vật nhỏ nào trong đất làm việc đó.', 'Grandpa wants the scraps to rot. Which tiny things in soil do that job?'), // lỗi: hiểu ngược mục đích
          o('Biến rau thừa thành phân ngay lập tức', 'It turns the scraps to compost at once', 'Rau không tự thành phân trong chốc lát. Con nghĩ xem ai làm việc này và cần thời gian không.', 'Scraps do not become compost in a moment. Who does this work, and does it take time?') // lỗi: đất tự hoá phân
        ], 'Vi khuẩn trong đất phân huỷ xác cây thành chất nuôi cây. Sờ vào thùng ủ xong, con nhớ rửa tay bằng xà phòng.', 'Bacteria in soil break dead plants down into food for new plants. After touching a compost bin, wash your hands with soap.'),
      q('q14', 'real-world', 'b6-bacteria', 2, 'Bác thuyền trưởng đi biển bốn ngày, trên thuyền không có tủ lạnh. Món nào để được lâu nhất?',
        'A captain goes to sea for four days on a boat with no fridge. Which food keeps the longest?', [
          o('Thịt đã ướp muối và phơi khô', 'Meat that was salted and dried', 'Món này vừa mặn vừa thiếu nước nên vi khuẩn tăng rất chậm.', 'It is salty and has little water, so bacteria grow very slowly.'),
          o('Thịt tươi đã rửa thật sạch', 'Raw meat washed very clean', 'Rửa chỉ trôi bớt vi khuẩn. Phần còn lại gặp chỗ ấm và ẩm thì sao?', 'Washing removes only some bacteria. What do the rest do where it is warm and moist?'), // lỗi: rửa sạch là hết vi khuẩn
          o('Nồi thịt kho còn nhiều nước', 'A pot of stewed meat in lots of sauce', 'Nấu chín rồi, vi khuẩn từ không khí và muôi thìa vẫn rơi vào. Con so độ ẩm của các món.', 'After cooking, bacteria still get in from the air and spoons. Compare how moist the foods are.'), // lỗi: nấu chín thì không hỏng
          o('Thịt luộc gói kín khi còn ấm', 'Boiled meat wrapped while warm', 'Ấm và ẩm là điều vi khuẩn rất thích. Con tìm món vừa ít nước vừa mặn.', 'Bacteria love warm, moist places. Look for a food with little water and lots of salt.') // lỗi: gói kín là đủ
        ], 'Phơi khô và ướp muối làm vi khuẩn thiếu nước nên tăng rất chậm. Chúng không chết hết, vì thế món khô vẫn phải cất chỗ khô ráo.', 'Drying and salting leave bacteria short of water, so they grow very slowly. They do not all die, so dried food must still be kept dry.'),
      q('q15', 'explain', 'b6-bacteria', 0, 'Biểu đồ ghi số vi khuẩn trên một bàn tay sau ba cách làm, tính bằng nghìn con (giả sử). Nhận xét nào đúng?',
        'The chart gives the number of bacteria on a hand after three treatments, in thousands (made-up data). Which statement is right?', [
          o('Xà phòng bớt nhiều nhất, nhưng chưa hết hẳn', 'Soap removes the most, but not all', 'Cột thứ ba thấp nhất mà vẫn lớn hơn 0.', 'The third bar is the lowest but is still above 0.'),
          o('Nước sạch cũng bớt nhiều bằng xà phòng', 'Clean water works as well as soap', 'Con so chiều cao cột thứ hai với cột thứ ba.', 'Compare the heights of the second and third bars.'), // lỗi: không so hai cột
          o('Rửa bằng xà phòng thì không còn con nào', 'With soap there are none left at all', 'Con đọc số ghi trên cột thứ ba xem có bằng 0 không.', 'Read the number on the third bar. Is it 0?'), // lỗi: rửa là sạch tuyệt đối
          o('Rửa bằng nước sạch làm vi khuẩn tăng thêm', 'Clean water makes the bacteria increase', 'Con so cột thứ hai với cột đầu tiên: số vi khuẩn lên hay xuống?', 'Compare the second bar with the first: did the number go up or down?') // lỗi: đọc ngược chiều thay đổi
        ], 'Từ 100 nghìn còn 8 nghìn: xà phòng cuốn đi phần lớn vi khuẩn. Con rửa ít nhất 20 giây trước khi ăn và sau khi đi vệ sinh.', 'It drops from 100 to 8 thousand: soap carries most bacteria away. Wash for at least 20 seconds before eating and after using the toilet.', figHands)
    ] },
    { title: { vi: 'Phần 3 · Làm sữa chua, quan sát vi khuẩn (Bài 28) và virus (Bài 29)', en: 'Part 3 · Making yoghurt, observing bacteria (Lesson 28) and viruses (Lesson 29)' }, items: [
      q('q16', 'explain', 'b6-lab-microbes', 3, 'Hai mẹ con Thư làm sữa chua. Bốn việc bị xáo trộn: (P) ủ ấm ở 40–45 °C; (Q) pha sữa cho vừa ấm; (R) trộn sữa chua giống; (S) cất ngăn mát tủ lạnh. Thứ tự nào đúng?',
        'Thu and Mum make yoghurt. The four steps are mixed up: (P) keep warm at 40–45 °C; (Q) mix the milk until just warm; (R) stir in some plain yoghurt as a starter; (S) put it in the fridge. Which order is right?', [
          o('Q, R, P, S', 'Q, R, P, S', 'Có sữa ấm rồi mới cho giống, ủ cho đông, cuối cùng làm lạnh.', 'Warm milk first, then the starter, then keep it warm to set, and chill it last.'),
          o('Q, R, S, P', 'Q, R, S, P', 'Hai việc đầu đúng rồi. Sữa vừa trộn giống mà cất lạnh ngay thì vi khuẩn lactic làm việc nhanh hay chậm?', 'The first two are right. If you chill it straight after adding the starter, do the lactic bacteria work fast or slowly?'), // lỗi: làm lạnh trước khi đông
          o('Q, P, R, S', 'Q, P, R, S', 'Lúc ủ thì trong sữa phải có sẵn thứ gì để sữa đông lại?', 'While it is being kept warm, what must already be in the milk to make it set?'), // lỗi: ủ khi chưa có giống
          o('S, Q, R, P', 'S, Q, R, P', 'Con nghĩ xem ngăn mát tủ lạnh dùng cho lúc bắt đầu hay lúc sữa đã đông.', 'Is the fridge for the start, or for when the yoghurt has already set?') // lỗi: làm lạnh nguyên liệu trước
        ], 'Sữa vừa ấm thì vi khuẩn lactic trong giống không bị chết. Ủ ấm để chúng biến đường thành acid, sữa đông lại. Đông rồi thì cất lạnh cho sữa ít chua thêm. Phần nước nóng để người lớn làm.', 'Just-warm milk does not kill the lactic bacteria in the starter. Kept warm, they turn sugar into acid and the milk sets. Then chill it so it does not get much sourer. Leave the hot water to an adult.'),
      q('q17', 'what-if', 'b6-lab-microbes', 1, 'Nhà Nam vừa làm xong một mẻ sữa chua đông rất đẹp và để trong tủ lạnh. Lần sau, Nam muốn lấy một thìa của mẻ này làm giống. Làm vậy có được không?',
        'Nam’s family has just made a nicely set batch of yoghurt and put it in the fridge. Next time, Nam wants to use a spoonful of it as the starter. Will this work?', [
          o('Được, vì trong đó vẫn có vi khuẩn lactic sống', 'Yes, it still has live lactic bacteria in it', 'Tủ lạnh chỉ làm vi khuẩn chậm lại, gặp sữa ấm chúng lại làm việc.', 'The fridge only slows the bacteria; in warm milk they get to work again.'),
          o('Được, nhưng phải đun sôi thìa giống ấy trước', 'Yes, but that spoonful must be boiled first', 'Con nhớ lại chuyện gì xảy ra với vi khuẩn lactic khi gặp nước sôi.', 'Recall what happens to lactic bacteria in boiling water.'), // lỗi: đun sôi giống cho sạch
          o('Không, vì vi khuẩn đã biến hết thành acid', 'No, the bacteria have all turned into acid', 'Thứ biến thành acid là đường trong sữa. Con xem lại vai của vi khuẩn.', 'It is the sugar in milk that turns into acid. Look again at what the bacteria do.'), // lỗi: vi khuẩn thành acid
          o('Không, vì chỉ sữa chua mua mới có vi khuẩn', 'No, only bought yoghurt contains bacteria', 'Mẻ của Nam đông lại được là nhờ sinh vật nào? Con nghĩ xem chúng còn ở trong đó không.', 'Which living things made Nam’s batch set? Are they still in there?') // lỗi: vi khuẩn chỉ có ở hàng mua
        ], 'Vi khuẩn lactic sinh sôi trong mẻ sữa, nên sữa chua nhà làm cũng làm giống được. Mẻ nào có mùi lạ, đổi màu thì bỏ, không nếm.', 'Lactic bacteria multiply in the milk, so home-made yoghurt can be a starter too. If a batch smells odd or changes colour, throw it away without tasting.'),
      q('q18', 'find-error', 'b6-lab-microbes', 0, 'Nhóm Đạt phết thẳng sữa chua không đường lên lam kính, dày như bơ. Nhìn vào kính hiển vi chỉ thấy một mảng đặc, tối. Nhóm nên sửa thế nào?',
        'Dat’s group spreads plain yoghurt straight onto a slide, as thick as butter. Under the microscope they see only a solid dark patch. What should they change?', [
          o('Khuấy ít sữa chua vào nước cất rồi nhỏ một giọt', 'Stir a little into distilled water, then use a drop', 'Mẫu loãng và mỏng thì ánh sáng đi qua được, các chấm và que tách rời nhau.', 'A thin, watery sample lets light through, and the dots and rods are spread apart.'),
          o('Phết thêm một lớp nữa để có nhiều vi khuẩn hơn', 'Add another layer to get even more bacteria', 'Mẫu đang quá dày nên ánh sáng khó đi qua. Thêm lớp nữa thì sáng hơn hay tối hơn?', 'The sample is already too thick for light to pass. Would another layer make it brighter or darker?'), // lỗi: càng nhiều càng dễ thấy
          o('Cho thêm đường vào để vi khuẩn to lên dễ nhìn', 'Add sugar so the bacteria grow bigger', 'Đường để lại cặn che mất vi khuẩn. Con nghĩ cách làm cho mẫu mỏng đi.', 'Sugar leaves bits that hide the bacteria. Think of a way to make the sample thinner.'), // lỗi: vi khuẩn ăn đường thì to
          o('Đun sôi sữa chua để vi khuẩn nổi lên phía trên', 'Boil the yoghurt so that the bacteria float up', 'Đun sôi không làm mẫu mỏng đi. Con nhớ lại cô đã làm gì với 10 mL nước.', 'Boiling does not make the sample thinner. Recall what the teacher did with 10 mL of water.') // lỗi: đun để tách vi khuẩn
        ], 'Muốn soi vi khuẩn, con pha loãng một ít sữa chua với nước cất rồi nhỏ một giọt lên lam kính. Khi đó con thấy vi khuẩn như các chấm và que rất nhỏ. Mẫu đã soi thì không ăn.', 'To see the bacteria, mix a little yoghurt with distilled water and put one drop on the slide. They look like tiny dots and rods. Never eat a sample.'),
      q('q19', 'explain', 'b6-viruses', 2, 'Hình vẽ đơn giản ba hạt virus. Virus nào thuộc dạng khối?',
        'The picture shows simple drawings of three virus particles. Which one has the block (many-sided) form?', [
          o('Virus 2', 'Virus 2', 'Lớp vỏ của nó ghép thành một khối nhiều mặt.', 'Its coat forms one solid with many faces.'),
          o('Virus 1', 'Virus 1', 'Các mảnh vỏ ở đây xếp vòng quanh như cầu thang cuốn. Con nhớ lại tên của dạng này.', 'The coat pieces here wind round like a spiral staircase. Recall the name of this form.'), // lỗi: nhầm dạng xoắn
          o('Virus 3', 'Virus 3', 'Phần đầu đúng là nhiều mặt, nhưng bên dưới còn có thêm phần gì?', 'The head does have many faces, but what else is there below it?'), // lỗi: chỉ nhìn phần đầu
          o('Virus 2 và 3', 'Viruses 2 and 3', 'Một trong hai hạt còn có đuôi nên thuộc dạng khác. Con nhìn lại cả hạt.', 'One of the two also has a tail, so it has another form. Look at the whole particle.') // lỗi: bỏ qua phần đuôi
        ], 'Virus 1 dạng xoắn, virus 2 dạng khối, virus 3 có đầu và đuôi nên là dạng hỗn hợp.', 'Virus 1 is spiral, virus 2 is the block form, and virus 3 has a head and a tail, so it is the mixed form.', figViruses),
      q('q20', 'explain', 'b6-viruses', 1, 'Hạt virus cũng có vỏ bọc và vật chất di truyền. Vậy vì sao người ta nói virus chưa có cấu tạo tế bào?',
        'A virus particle also has a coat and genetic material. So why do we say that a virus is not a cell?', [
          o('Vì không có màng tế bào và tế bào chất', 'It has no cell membrane or cytoplasm', 'Thiếu những phần chính của tế bào thì chưa phải là tế bào.', 'Without the main parts of a cell, it is not a cell.'),
          o('Vì quá nhỏ, mắt thường không nhìn thấy', 'It is too small to be seen by eye', 'Vi khuẩn cũng quá nhỏ với mắt thường mà vẫn là tế bào. Con xét cấu tạo bên trong.', 'Bacteria are also too small for the eye, yet they are cells. Think about what is inside.'), // lỗi: nhỏ thì không phải tế bào
          o('Vì chỉ có một hạt chứ không có nhiều hạt', 'It is a single particle, not many', 'Cơ thể chỉ gồm một tế bào vẫn là có tế bào, như trùng giày. Con xét cấu tạo bên trong.', 'A body with a single cell is still a cell, like a Paramecium. Think about what is inside.'), // lỗi: phải nhiều mới là tế bào
          o('Vì gây bệnh nên không được gọi là tế bào', 'It causes disease, so it does not count', 'Nhiều vi khuẩn gây bệnh vẫn là tế bào. Con so các phần của virus với các phần của vi khuẩn.', 'Many bacteria cause disease and are still cells. Compare the parts of a virus with those of a bacterium.') // lỗi: dựa vào tác hại
        ], 'Tế bào phải có màng tế bào, tế bào chất và nhân hoặc vùng nhân. Virus chỉ có vỏ protein bọc lõi di truyền, một số có thêm vỏ ngoài.', 'A cell needs a cell membrane, cytoplasm and a nucleus or nuclear region. A virus has only a protein coat around a genetic core; some have an extra outer layer.'),
      q('q21', 'what-if', 'b6-viruses', 3, 'Trong vườn có vài cây đậu lá loang lổ vàng vì bệnh khảm do virus. Nếu cứ để những cây này sống giữa vườn thì điều gì dễ xảy ra?',
        'A few bean plants in a garden have patchy yellow leaves from mosaic disease, which is caused by a virus. If they are left growing there, what is likely to happen?', [
          o('Virus nhân lên trong cây bệnh, cây khác dễ bị lây', 'The virus multiplies in them and may reach other plants', 'Cây còn sống thì virus còn tế bào sống để nhân lên.', 'While the plants live, the virus has living cells to multiply in.'),
          o('Virus nhân lên trong đất, vì đất nhiều chất nuôi cây', 'The virus multiplies in the soil, which is full of plant food', 'Virus không tự lấy chất nuôi cây để lớn. Con nhớ lại nó chỉ nhân lên được ở đâu.', 'A virus does not feed on plant food. Recall the only place where it can multiply.'), // lỗi: virus tự nhân lên ngoài tế bào
          o('Virus tự chết hết, vì lá vàng không còn nắng nuôi', 'The virus dies out, as yellow leaves get no sunlight', 'Virus không cần nắng. Con nghĩ xem trong lá bệnh có tế bào còn sống không.', 'A virus does not need sunlight. Are there still living cells in a sick leaf?'), // lỗi: virus cần quang hợp
          o('Virus chuyển sang gây bệnh cúm cho người làm vườn', 'The virus starts to give the gardener the flu', 'Cúm do một loại virus khác. Con xét những cây đậu đứng bên cạnh.', 'Flu comes from a different virus. Think about the bean plants next to them.') // lỗi: virus nào cũng gây mọi bệnh
        ], 'Virus chỉ nhân lên bên trong tế bào sống. Vì thế người trồng nên nhổ bỏ cây bệnh, đem ra khỏi vườn càng sớm càng tốt.', 'A virus multiplies only inside living cells. That is why growers pull up sick plants and take them out of the garden as soon as they can.'),
      q('q22', 'real-world', 'b6-viruses', 2, 'Nga đang ôm chồng vở thì buồn hắt hơi, trong túi không có khăn giấy. Cách nào giúp các bạn quanh Nga ít bị lây virus nhất?',
        'Nga is carrying a pile of notebooks and is about to sneeze, with no tissue at hand. Which way best protects the friends nearby from viruses?', [
          o('Hắt hơi vào khuỷu tay áo', 'Sneeze into the bent elbow', 'Giọt bắn bị áo giữ lại, và khuỷu tay ít chạm vào đồ vật.', 'The sleeve catches the drops, and an elbow rarely touches things.'),
          o('Hắt hơi vào lòng bàn tay', 'Sneeze into the open hand', 'Miệng thì che được, nhưng bàn tay ấy sắp cầm lại chồng vở của cả lớp.', 'The mouth is covered, but that hand is about to hold everyone’s notebooks again.'), // lỗi: che bằng tay là đủ
          o('Lấy một quyển vở che miệng', 'Cover the mouth with a notebook', 'Virus bám trên đồ vật khô vẫn có thể lây một thời gian. Quyển vở ấy rồi sẽ tới tay ai?', 'Viruses on dry things can still spread for a while. Who will hold that notebook next?'), // lỗi: virus trên đồ vật thì vô hại
          o('Quay mặt đi mà không cần che', 'Turn away and cover nothing', 'Quay đi thì giọt bắn vẫn bay ra không khí. Con tìm cách giữ chúng lại.', 'Turned away, the drops still fly into the air. Find a way to catch them.') // lỗi: quay đi là hết lây
        ], 'Ho hay hắt hơi thì con che bằng khăn giấy hoặc khuỷu tay, sau đó rửa tay bằng xà phòng. Con thấy mệt thì nói với người lớn.', 'When you cough or sneeze, use a tissue or your elbow, then wash your hands with soap. If you feel unwell, tell an adult.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 25, 26 · ốc sên ô 3, cá vàng ô 4; thêm mèo thì cần 4 câu
    { id: 'tl1', points: 1.5, review: 'b6-classification',
      prompt: { vi: '**Bài 1** (1,5 điểm). Hoà lập khoá lưỡng phân như hình cho bốn con vật: bướm, bồ câu, ốc sên, cá vàng.\na) Câu 2 không dùng được. Vì sao? Con thay bằng một câu khác để tách bướm và bồ câu.\nb) Theo khoá, ốc sên và cá vàng tới ô nào?\nc) Hoà thêm một con mèo. Theo khoá, mèo tới ô nào? Cần thêm câu hỏi gì, và lúc đó khoá có tất cả bao nhiêu câu?\nd) Dưới ảnh bồ câu, Hoà ghi tên khoa học là “columba Livia”. Con sửa lại cho đúng và cho biết từ nào chỉ giống (chi).',
        en: '**Problem 1** (1.5 points). Hoa makes the key in the picture for four animals: a butterfly, a pigeon, a snail and a goldfish.\na) Question 2 does not work. Why? Replace it with another question that separates the butterfly from the pigeon.\nb) Following the key, which boxes do the snail and the goldfish reach?\nc) Hoa adds a cat. Which box does the cat reach? What question must be added, and how many questions does the key have then?\nd) Under the pigeon’s photo, Hoa writes the scientific name as “columba Livia”. Correct it and say which word is the genus.' },
      solution: { vi: '• a) Đẹp hay không là tuỳ cảm nhận, mỗi người trả lời một kiểu nên không tách nhóm được (0,25 điểm)\n• Thay bằng: “Có lông vũ không?” Có → bồ câu, không → bướm. Câu khác hỏi về một đặc điểm nhìn thấy được, ví dụ số chân, cũng đúng (0,25 điểm)\n• b) Ốc sên không có cánh, có vỏ cứng nên tới **ô 3**. Cá vàng không có cánh, không có vỏ cứng nên tới **ô 4** (0,25 điểm)\n• c) Mèo không có cánh, không có vỏ cứng nên tới **ô 4**, chung ô với cá vàng (0,25 điểm)\n• Thêm một câu, ví dụ “Có vây không?”: có → cá vàng, không → mèo. Khoá có 3 + 1 = **4 câu** cho 5 con vật (0,25 điểm)\n• d) Viết đúng là **Columba livia**. Columba là tên giống, viết hoa chữ đầu; livia là tên loài, viết thường (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đúng ô mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Pretty or not is a matter of taste; people answer differently, so it cannot split the group (0.25 pts)\n• Use “Has feathers?” Yes → pigeon, no → butterfly. Another question about one visible feature, such as the number of legs, is also right (0.25 pts)\n• b) The snail has no wings but has a hard shell, so it reaches **box 3**. The goldfish has no wings and no hard shell, so it reaches **box 4** (0.25 pts)\n• c) The cat has no wings and no hard shell, so it reaches **box 4**, together with the goldfish (0.25 pts)\n• Add one question, such as “Has fins?”: yes → goldfish, no → cat. The key has 3 + 1 = **4 questions** for 5 animals (0.25 pts)\n• d) The correct form is **Columba livia**. Columba is the genus, with a capital letter; livia is the species, in small letters (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right box without a reason, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figKey },
    // tl2 · Bài 27, 29
    { id: 'tl2', points: 1.5, review: 'b6-viruses',
      prompt: { vi: '**Bài 2** (1,5 điểm). Nhóm của Uyên lập bảng so sánh virus với vi khuẩn.\na) Con điền ba ô (1), (2), (3).\nb) Người ta muốn có thật nhiều virus trừ sâu. Nên nuôi virus ấy trong một đĩa nước đường hay trong những con sâu còn sống? Vì sao?\nc) Đang mùa cúm. Nêu hai việc con làm được để phòng bệnh.',
        en: '**Problem 2** (1.5 points). Uyen’s group makes a table comparing a virus with a bacterium.\na) Fill in boxes (1), (2) and (3).\nb) People want a large amount of a virus that kills crop pests. Should they grow it in a dish of sugar water or in live caterpillars? Why?\nc) It is flu season. Give two things you can do to prevent flu.' },
      solution: { vi: '• a) Ô (1): virus **không có** tế bào nào, vì chưa có cấu tạo tế bào (0,25 điểm)\n• Ô (2): vi khuẩn **có** vật chất di truyền, nằm ở vùng nhân (0,25 điểm)\n• Ô (3): **có**, kháng sinh trị được bệnh do vi khuẩn. Thuốc này chỉ dùng khi bác sĩ kê (0,25 điểm)\n• b) Nuôi trong **sâu còn sống** (0,25 điểm)\n• Vì virus chỉ nhân lên được bên trong tế bào sống, mà nước đường không có tế bào nào (0,25 điểm)\n• c) Nêu đủ hai việc, ví dụ: tiêm vaccine theo lịch, rửa tay bằng xà phòng, che miệng khi ho và hắt hơi (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc chọn đúng ở ý b mà chưa nêu được lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Box (1): a virus has **no** cell at all; it is not made of cells (0.25 pts)\n• Box (2): **yes**, a bacterium has genetic material, in its nuclear region (0.25 pts)\n• Box (3): **yes**, antibiotics treat diseases caused by bacteria. Use them only when a doctor prescribes them (0.25 pts)\n• b) Grow it in **live caterpillars** (0.25 pts)\n• A virus multiplies only inside living cells, and sugar water has no cells (0.25 pts)\n• c) Any two, for example: get vaccinated on schedule, wash your hands with soap, cover your mouth when you cough or sneeze (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right choice in b without a reason, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figCompare }
  ];

  KL.mockExams.register({
    id: 'khtn6-t1', course: 'khtn6', grade: 6, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Khoa học tự nhiên 6', en: 'January practice test · Grade 6 science' },
    scope: { vi: 'Chương VII · Phân loại sinh vật, khoá lưỡng phân, vi khuẩn, làm sữa chua, virus (Bài 25–29)', en: 'Chapter VII · Classification, keys, bacteria, making yoghurt, viruses (Lessons 25–29)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm và 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
