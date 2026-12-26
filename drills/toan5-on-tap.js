/* Ôn tập kĩ năng Toán 5: 16 kĩ năng m5-* của lớp 5, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 32 câu, 3 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 7 bài lessons/m5-*. Số liệu tự đặt là số giả sử.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan4-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án. Số trên màn hình máy tính giữ dấu chấm như máy thật.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Số thập phân: tiếng Việt dấu phẩy, tiếng Anh dấu chấm. */
  function enNum(s) { return s.replace(/(\d),(\d)/g, '$1.$2'); }
  /** Lựa chọn chỉ có số và đơn vị. */
  function n(s, fbVi, fbEn) { return o(s, enNum(s), fbVi, fbEn); }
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
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb';
  function r1(v) { return Math.round(v * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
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
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : sw(mid(i), y + H / 2 + 7, c, enNum(c)); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }
  /** Điểm cách (cx, cy) một đoạn r theo hướng d độ, ngược chiều kim đồng hồ tính từ bên phải. */
  function at(cx, cy, r, d) { var t = d * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; }

  var FIG = {};

  /* Hình vuông 100 ô: 4 cột đầy và 7 ô của cột thứ năm. */
  FIG.hundred = (function () {
    var u = 22, x = 90, y = 16, s = '', c, r;
    for (c = 0; c < 10; c++) for (r = 0; r < 10; r++) s += '<rect x="' + (x + c * u) + '" y="' + (y + (9 - r) * u) + '" width="' + u + '" height="' + u + '" fill="' + (c * 10 + r < 47 ? '#fb923c' : '#ffffff') + '" stroke="' + LINE + '" stroke-width="1" data-on="' + (c * 10 + r < 47 ? 1 : 0) + '"/>';
    return fig(252, s + box(x, y, 10 * u, 10 * u, 'none', INK), 'Hình vuông chia 10 cột, mỗi cột 10 ô. Đã tô 4 cột đầy và 7 ô của cột tiếp theo.', 'A square split into 10 columns of 10 boxes. 4 full columns and 7 boxes of the next column are shaded.');
  })();

  FIG.swim = fig(238, table([60, 190, 340], [['Bạn', 'Child'], ['Thời gian', 'Time']], [['An', ['41,5 giây', '41.5 s']], [['Bình', 'Binh'], ['41,08 giây', '41.08 s']], ['Chi', ['40,95 giây', '40.95 s']], [['Dũng', 'Dung'], ['42,1 giây', '42.1 s']]]),
    'Bảng thời gian bơi. An 41,5 giây, Bình 41,08 giây, Chi 40,95 giây, Dũng 42,1 giây.', 'Table of swim times. An 41.5 seconds, Binh 41.08 seconds, Chi 40.95 seconds, Dung 42.1 seconds.');

  /* Thang cân từ 2 kg đến 3 kg, 10 phần bằng nhau, 32 đơn vị vẽ cho 0,1 kg; kim ở vạch thứ sáu. */
  FIG.scale = (function () {
    var s = ln(40, 100, 360, 100, INK, 4, ' data-part="axis"'), i;
    for (i = 0; i <= 10; i++) s += ln(40 + i * 32, i % 10 ? 86 : 74, 40 + i * 32, 100, INK, i % 10 ? 2.5 : 4, ' data-part="tick"');
    return fig(146, s + tx(40, 128, '2 kg') + tx(360, 128, '3 kg') + '<polygon data-part="needle" points="232,80 222,50 242,50" fill="' + RED + '"/>' + ln(232, 20, 232, 50, RED, 5), 'Thang đo của cân từ 2 kg đến 3 kg, chia thành 10 phần bằng nhau. Kim đỏ chỉ vào một vạch nằm giữa.', 'A weighing scale from 2 kg to 3 kg split into 10 equal parts. The red needle points to a mark in between.');
  })();

  /* Khu đất 400 m × 250 m, 0,6 đơn vị vẽ cho 1 m. */
  FIG.field = fig(218, box(66, 46, 240, 150, '#dcfce7', INK, 0, ' data-part="field"') + tx(186, 34, '400 m', '', BLUE) + tx(318, 128, '250 m', 'start', BLUE),
    'Khu đất hình chữ nhật dài 400 m, rộng 250 m.', 'A rectangular piece of land, 400 m long and 250 m wide.');

  FIG.plots = fig(238, table([70, 170, 330], [['Khu', 'Farm'], ['Diện tích', 'Area']], [['A', '0,9 km²'], ['B', '120 ha'], ['C', '85 000 m²'], ['D', '1 km² 5 ha']]),
    'Bảng diện tích bốn khu: A 0,9 km², B 120 ha, C 85 000 m², D 1 km² 5 ha.', 'Table of the areas of four farms: A 0.9 km², B 120 ha, C 85 000 m², D 1 km² 5 ha.');

  /* Vườn 80 m × 50 m, ao vuông cạnh 20 m, 3,4 đơn vị vẽ cho 1 m. */
  FIG.pond = (function () {
    var u = 3.4;
    return fig(230, box(28, 42, 80 * u, 50 * u, '#dcfce7', INK, 0, ' data-part="garden"') + box(76, 76, 20 * u, 20 * u, '#bae6fd', '#0369a1', 0, ' data-part="pond"') + tx(28 + 40 * u, 32, '80 m', '', BLUE) + tx(312, 134, '50 m', 'start', BLUE) + tx(110, 116, '20 m') + tx(154, 116, '20 m', 'start') + sw(110, 168, 'Ao', 'Pond'),
      'Mảnh vườn hình chữ nhật dài 80 m, rộng 50 m. Bên trong có một cái ao hình vuông cạnh 20 m.', 'A rectangular garden, 80 m long and 50 m wide. Inside is a square pond with sides of 20 m.');
  })();

  /* Bản đồ: 1 khoảng trên thước = 48 đơn vị vẽ = 100 m; Nhà–Chợ 3 khoảng, Chợ–Trường 2 khoảng. */
  FIG.map = (function () {
    var u = 48, x = 80, y = 158, s = ln(x, y, x + 3 * u, y, '#f97316', 6, ' data-part="leg1"') + ln(x + 3 * u, y, x + 3 * u, y - 2 * u, '#f97316', 6, ' data-part="leg2"'), i;
    for (i = 0; i <= 3; i++) s += dot(x + i * u, y, 6, '#ffffff', ' data-part="mark"');
    for (i = 1; i <= 2; i++) s += dot(x + 3 * u, y - i * u, 6, '#ffffff', ' data-part="mark"');
    s += t2(x, y + 28, 'Nhà', 'Home') + t2(x + 3 * u + 16, y + 28, 'Chợ', 'Market') + t2(x + 3 * u + 16, y - 2 * u, 'Trường', 'School', 'start');
    s += ln(40, 50, 40 + u, 50, INK, 4, ' data-part="bar"') + ln(40, 42, 40, 58, INK, 3) + ln(40 + u, 42, 40 + u, 58, INK, 3) + tx(40 + u / 2, 34, '100 m');
    return fig(226, s, 'Bản đồ có thước tỉ lệ, một khoảng ứng với 100 m. Đường màu cam đi từ nhà sang chợ rồi rẽ lên trường, có các chấm chia đường thành những khoảng bằng khoảng trên thước.', 'A map with a scale bar; one step stands for 100 m. An orange road goes from home to the market, then turns up to the school. Dots split it into steps the same length as the bar.');
  })();

  /* Số bé 3 phần, số lớn 8 phần, mỗi phần rộng 34. */
  FIG.parts = (function () {
    var u = 34, x = 100, s = t2(16, 47, 'Số bé', 'Smaller', 'start') + t2(16, 115, 'Số lớn', 'Larger', 'start'), i;
    for (i = 0; i < 3; i++) s += box(x + i * u, 28, u, 38, '#fed7aa', INK, 0, ' data-bar="small"');
    for (i = 0; i < 8; i++) s += box(x + i * u, 96, u, 38, '#bfdbfe', INK, 0, ' data-bar="large"');
    return fig(156, s + path('M' + (x + 3 * u) + ' 74 v10 H' + (x + 8 * u) + ' v-10', 'none', RED, 2.5) + tx(x + 5.5 * u, 66, '40', '', RED), 'Sơ đồ đoạn thẳng. Số bé gồm 3 phần, số lớn gồm 8 phần bằng nhau. Phần hơn của số lớn ghi 40.', 'A bar model. The smaller number has 3 equal parts and the larger has 8. The extra part of the larger number is labelled 40.');
  })();

  /** Màn hình máy tính cầm tay: dòng trên là phép tính, dòng dưới là kết quả. */
  function screen(top, bottom) {
    return box(60, 14, 280, 112, '#334155', INK, 14) + box(78, 30, 244, 80, '#d9f99d', '#65a30d', 6) + tx(306, 62, top, 'end') + tx(306, 94, bottom, 'end');
  }
  FIG.divide = fig(140, screen('250 ÷ 16 =', '15.625'), 'Màn hình máy tính: 250 chia 16, kết quả hiện 15.625.', 'Calculator screen: 250 divided by 16 shows 15.625.');
  FIG.wrongKey = fig(140, screen('× 25 =', '900'), 'Màn hình máy tính: dòng trên hiện nhân 25, dòng dưới hiện kết quả 900.', 'Calculator screen: the top line shows times 25, the bottom line shows the result 900.');

  FIG.results = fig(238, table([20, 94, 254, 380], [['Dòng', 'Row'], ['Phép tính', 'Calculation'], ['Máy hiện', 'Screen']], [['A', '498 × 21', '10458'], ['B', '7 980 ÷ 19', '420'], ['C', '305 × 48', '1464'], ['D', '6 120 + 2 890', '9010']]),
    'Bảng bốn phép tính và số máy hiện. A: 498 nhân 21, hiện 10458. B: 7 980 chia 19, hiện 420. C: 305 nhân 48, hiện 1464. D: 6 120 cộng 2 890, hiện 9010.', 'Table of four calculations and what the screen shows. A: 498 times 21 shows 10458. B: 7 980 divided by 19 shows 420. C: 305 times 48 shows 1464. D: 6 120 plus 2 890 shows 9010.');

  /* Đồng hồ chỉ 7 giờ 30 phút. */
  FIG.clock = (function () {
    var cx = 200, cy = 122, R = 104, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>', i, p, e;
    for (i = 0; i < 60; i++) { p = at(cx, cy, R - 3, 90 - i * 6); e = at(cx, cy, R - (i % 5 ? 8 : 13), 90 - i * 6); s += ln(p[0], p[1], e[0], e[1], INK, i % 5 ? 1 : 3); }
    for (i = 1; i <= 12; i++) { p = at(cx, cy, 77, 90 - i * 30); s += tx(p[0], p[1] + 7, String(i)); }
    p = at(cx, cy, 46, 90 - 225); e = at(cx, cy, 64, 90 - 180);
    return fig(244, s + ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"') + ln(cx, cy, e[0], e[1], BLUE, 4, ' data-hand="minute"') + dot(cx, cy, 5, INK), 'Đồng hồ kim. Kim ngắn nằm giữa số 7 và số 8, kim dài chỉ số 6.', 'A clock face. The short hand is halfway between 7 and 8, and the long hand points to 6.');
  })();

  FIG.rides = fig(238, table([26, 92, 252, 374], [['Xe', 'Bike'], ['Quãng đường', 'Distance'], ['Thời gian', 'Time']], [['A', '45 km', ['3 giờ', '3 h']], ['B', '52 km', ['4 giờ', '4 h']], ['C', '28 km', ['2 giờ', '2 h']], ['D', '60 km', ['5 giờ', '5 h']]]),
    'Bảng bốn xe đạp. A đi 45 km hết 3 giờ, B đi 52 km hết 4 giờ, C đi 28 km hết 2 giờ, D đi 60 km hết 5 giờ.', 'Table of four bikes. A rides 45 km in 3 hours, B 52 km in 4 hours, C 28 km in 2 hours, D 60 km in 5 hours.');

  /** Xe đạp nhìn từ bên cạnh, tâm giữa hai bánh ở (x, y), dir = 1 đi sang phải. */
  function bike(x, y, dir, c) {
    var X = function (d) { return x + d * dir; };
    return '<circle cx="' + (x - 15) + '" cy="' + y + '" r="10" fill="none" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 15) + '" cy="' + y + '" r="10" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      path('M' + X(-15) + ' ' + y + ' L' + X(-6) + ' ' + (y - 17) + ' L' + X(10) + ' ' + (y - 17) + ' L' + X(0) + ' ' + y + ' Z M' + X(15) + ' ' + y + ' L' + X(8) + ' ' + (y - 24) + ' H' + X(15) + ' M' + X(-6) + ' ' + (y - 17) + ' V' + (y - 23) + ' M' + X(-11) + ' ' + (y - 23) + ' H' + X(-1), 'none', c, 3.5);
  }
  function arrow(x1, y, x2, c) { var d = x2 > x1 ? -9 : 9; return ln(x1, y, x2, y, c, 3.5) + path('M' + (x2 + d) + ' ' + (y - 7) + ' L' + x2 + ' ' + y + ' L' + (x2 + d) + ' ' + (y + 7), 'none', c, 3.5); }
  function span(x1, x2, y, s) { return ln(x1, y, x2, y, SOFT, 2.5, ' data-part="span"') + ln(x1, y - 7, x1, y + 7, SOFT, 2.5) + ln(x2, y - 7, x2, y + 7, SOFT, 2.5) + tx((x1 + x2) / 2, y + 27, s); }
  FIG.meet = fig(176, ln(20, 108, 380, 108, '#94a3b8', 4) + bike(50, 96, 1, BLUE) + bike(350, 96, -1, RED) + arrow(76, 84, 126, BLUE) + arrow(324, 84, 274, RED) + sw(74, 44, '16 km/giờ', '16 km/h') + sw(326, 44, '8 km/giờ', '8 km/h') + span(50, 350, 130, '48 km'),
    'Hai xe đạp ở hai đầu đoạn đường 48 km, đi về phía nhau. Xe xanh bên trái đi 16 km/giờ, xe đỏ bên phải đi 8 km/giờ.', 'Two bikes at the ends of a 48 km road ride towards each other. The blue bike on the left goes 16 km/h, the red one on the right goes 8 km/h.');
  /* 5 đơn vị vẽ cho 1 km: hai xe cách nhau 40 km. */
  FIG.chase = fig(176, ln(20, 108, 380, 108, '#94a3b8', 4) + bike(70, 96, 1, BLUE) + bike(270, 96, 1, RED) + arrow(96, 84, 166, BLUE) + arrow(296, 84, 341, RED) + sw(74, 44, '14 km/giờ', '14 km/h') + sw(270, 44, '9 km/giờ', '9 km/h') + span(70, 270, 130, '40 km'),
    'Hai xe đạp cùng đi sang phải. Xe xanh ở phía sau đi 14 km/giờ, xe đỏ ở phía trước đi 9 km/giờ. Lúc đầu hai xe cách nhau 40 km.', 'Two bikes both ride to the right. The blue one behind goes 14 km/h, the red one in front goes 9 km/h. At first they are 40 km apart.');

  KL.toan5OnTapDrills = [
    /* ================= Bộ 1 ================= */
    { id: 'toan5-ot-so-thap-phan-dien-tich', title: { vi: 'Toán 5 · Số thập phân và đơn vị diện tích', en: 'Maths 5 · Decimals and area units' }, goal: GOAL,
      levels: [
        lv('m5-dc-place', 'Hàng của số thập phân', 'Decimal places'),
        lv('m5-dc-cmp', 'So sánh số thập phân', 'Comparing decimals'),
        lv('m5-dc-apply', 'Số thập phân trong đời sống', 'Decimals in daily life'),
        lv('m5-au-units', 'Đổi m², ha, km²', 'Converting m², ha and km²'),
        lv('m5-au-calc', 'Tính và so sánh diện tích', 'Working out and comparing areas'),
        lv('m5-au-apply', 'Diện tích trong đời sống', 'Areas in daily life')],
      questions: [
        q('m5-dc-place-de1', 'compute', 'm5-decimals', 0, 'Cả hình vuông 100 ô là 1 đơn vị. Phần tô màu là số thập phân nào?', 'The whole square of 100 boxes is 1 unit. Which decimal is shaded?',
          [
            n('0,47', '4 cột là 4 phần mười, 7 ô là 7 phần trăm.', '4 columns are 4 tenths and 7 boxes are 7 hundredths.'),
            n('4,7', 'Số này lớn hơn 1. Phần tô màu có đầy cả hình vuông không?', 'This is more than 1. Is the whole square shaded?'), // lỗi: coi mỗi cột là 1 đơn vị
            n('0,047', 'Số này là 47 phần nghìn. Mỗi ô nhỏ là một phần mấy của hình vuông?', 'This is 47 thousandths. What part of the square is one small box?'), // lỗi: nhầm phần trăm với phần nghìn
            n('0,53', 'Đây là phần để trắng. Con đếm phần tô màu.', 'This is the white part. Count the shaded part.')], // lỗi: đếm phần không tô
          'Mỗi cột là 1 phần mười, mỗi ô là 1 phần trăm. 4 cột và 7 ô là 47 phần trăm, viết 0,47.', 'Each column is 1 tenth and each box is 1 hundredth. 4 columns and 7 boxes make 47 hundredths, written 0.47.', FIG.hundred),
        q('m5-dc-place-de2', 'compute', 'm5-decimals', 2, 'Số gồm 6 đơn vị, 2 phần trăm và 5 phần nghìn viết là gì?', 'Which number is made of 6 ones, 2 hundredths and 5 thousandths?',
          [
            n('6,025', 'Hàng phần mười không có gì nên viết 0.', 'There are no tenths, so write 0 there.'),
            n('6,25', 'Ở đây chữ số 2 đứng ở hàng phần mười. Đề không có phần mười nào.', 'Here the 2 is in the tenths place. The question has no tenths.'), // lỗi: bỏ hàng phần mười trống
            n('6,205', 'Chữ số 2 đang ở ngay sau dấu phẩy. Hàng phần trăm là chữ số thứ mấy?', 'The 2 is right after the decimal point. Which digit is the hundredths?'), // lỗi: đặt sai chữ số 0
            n('6,052', 'Hai chữ số cuối bị đổi chỗ. Con xem số nào là phần trăm.', 'The last two digits are swapped. See which one is the hundredths.')], // lỗi: đổi chỗ phần trăm và phần nghìn
          'Sau dấu phẩy lần lượt là phần mười, phần trăm, phần nghìn: 0, 2, 5. Số cần viết là 6,025.', 'After the point come tenths, hundredths and thousandths: 0, 2, 5. The number is 6.025.'),
        q('m5-dc-cmp-de1', 'compute', 'm5-decimals', 3, 'Số nào lớn hơn 3,4 và bé hơn 3,5?', 'Which number is greater than 3.4 and less than 3.5?',
          [
            n('3,408', 'Hàng phần mười là 4, sau đó còn thêm 8 phần nghìn.', 'It has 4 tenths and 8 thousandths more.'),
            n('3,048', 'Hàng phần mười ở đây là 0. Con so với hàng phần mười của 3,4.', 'The tenths digit here is 0. Compare it with the tenths of 3.4.'), // lỗi: bỏ qua chữ số 0 sau dấu phẩy
            n('3,39', 'Con so hàng phần mười trước, 3 với 4. Đừng so 39 với 4.', 'Compare the tenths first, 3 with 4. Do not compare 39 with 4.'), // lỗi: coi phần thập phân là số tự nhiên
            n('3,52', 'Số này có hàng phần mười là 5 và còn thêm phần trăm. So với 3,5 thì thế nào?', 'This has 5 tenths and some hundredths more. How does it compare with 3.5?')], // lỗi: quên cận trên
          'Viết 3,4 thành 3,400 và 3,5 thành 3,500. Vì 3,400 < 3,408 < 3,500 nên chọn 3,408.', 'Write 3.4 as 3.400 and 3.5 as 3.500. Since 3.400 < 3.408 < 3.500, the answer is 3.408.'),
        q('m5-dc-cmp-de2', 'compute', 'm5-decimals', 1, 'Trong bốn số dưới đây, số nào lớn nhất?', 'Which of these four numbers is the largest?',
          [
            n('62/100', 'Viết thành số thập phân là 62 phần trăm.', 'As a decimal it is 62 hundredths.'),
            n('0,609', 'Nhiều chữ số hơn chưa chắc lớn hơn. Con so tới hàng phần trăm.', 'More digits does not mean larger. Compare as far as the hundredths.'), // lỗi: nhiều chữ số thì lớn hơn
            n('0,6', 'Số này bằng 60/100. Con viết các số khác theo phần trăm rồi so.', 'This equals 60/100. Write the others in hundredths too and compare.'), // lỗi: ít chữ số thì lớn hơn
            n('618/1000', 'Tử số 618 lớn nhưng mẫu số là 1000. Con viết thành số thập phân rồi so.', 'The numerator 618 is big, but the denominator is 1000. Write it as a decimal and compare.')], // lỗi: chỉ nhìn tử số
          '62/100 = 0,620 và 618/1000 = 0,618. Còn 0,6 = 0,600. Trong các số 0,620; 0,609; 0,600; 0,618 thì 0,620 lớn nhất.', '62/100 = 0.620 and 618/1000 = 0.618. Also 0.6 = 0.600. Among 0.620, 0.609, 0.600 and 0.618, the largest is 0.620.'),
        q('m5-dc-apply-de1', 'real-world', 'm5-decimals', 2, 'Bốn bạn bơi cùng một quãng đường, thời gian ghi trong bảng (giả sử). Bạn nào về nhất?', 'Four children swim the same distance. Their times are in the table (made-up). Who came first?',
          [
            o('Chi', 'Chi', 'Phần nguyên 40 bé nhất nên hết ít thời gian nhất.', 'The whole part 40 is the smallest, so this is the shortest time.'),
            o('An', 'An', 'Số 41,5 ít chữ số nhưng chưa phải bé nhất. Con so phần nguyên trước.', '41.5 has few digits but is not the smallest. Compare the whole parts first.'), // lỗi: ít chữ số thì bé hơn
            o('Bình', 'Binh', 'Phần thập phân 08 nhỏ, nhưng phải so phần nguyên trước.', 'The decimal part 08 is small, but compare the whole parts first.'), // lỗi: chỉ so phần thập phân
            o('Dũng', 'Dung', 'Bạn này hết nhiều thời gian nhất. Bơi nhanh thì hết ít hay nhiều thời gian?', 'This is the longest time. Does a fast swimmer take less or more time?')], // lỗi: số lớn nhất là nhanh nhất
          'Về nhất là bạn hết ít thời gian nhất. 40 < 41 < 42 nên 40,95 giây là bé nhất. Chi về nhất.', 'The winner takes the least time. 40 < 41 < 42, so 40.95 seconds is the smallest. Chi came first.', FIG.swim),
        q('m5-dc-apply-de2', 'real-world', 'm5-decimals', 0, 'Từ 2 kg đến 3 kg, thang cân chia thành 10 phần bằng nhau. Kim đang chỉ bao nhiêu?', 'From 2 kg to 3 kg the scale is split into 10 equal parts. What does the needle show?',
          [
            n('2,6 kg', 'Mỗi vạch là 1 phần mười ki-lô-gam.', 'Each mark is 1 tenth of a kilogram.'),
            n('2,7 kg', 'Cách này đếm cả vạch 2 kg. Con đếm số khoảng tính từ vạch 2 kg.', 'This counts the 2 kg mark too. Count the spaces from the 2 kg mark.'), // lỗi: đếm vạch thay vì đếm khoảng
            n('2,06 kg', 'Mỗi phần ở đây là 1 phần mười, không phải 1 phần trăm.', 'Each part here is 1 tenth, not 1 hundredth.'), // lỗi: nhầm phần mười với phần trăm
            n('3,4 kg', 'Số này lớn hơn 3 kg, mà kim chưa tới vạch 3 kg.', 'This is more than 3 kg, but the needle has not reached 3 kg.')], // lỗi: đếm lùi từ vạch 3
          'Từ vạch 2 kg đếm được 6 khoảng, mỗi khoảng 0,1 kg. Kim chỉ 2,6 kg.', 'There are 6 spaces from the 2 kg mark, each 0.1 kg. The needle shows 2.6 kg.', FIG.scale),
        q('m5-au-units-de1', 'compute', 'm5-area-units', 1, '6 ha 500 m² bằng bao nhiêu mét vuông?', 'How many square metres are 6 ha 500 m²?',
          [
            n('60 500 m²', '1 ha là 10 000 m², nên 6 ha là 60 000 m².', '1 ha is 10 000 m², so 6 ha is 60 000 m².'),
            n('6 500 m²', 'Cách này coi 1 ha là 1 000 m². Con tính diện tích hình vuông cạnh 100 m xem.', 'This treats 1 ha as 1 000 m². Work out the area of a square with 100 m sides.'), // lỗi: 1 ha = 1 000 m²
            n('1 100 m²', 'Cách này coi 1 ha là 100 m². Số 100 m là cạnh của hình vuông 1 ha.', 'This treats 1 ha as 100 m². The 100 m is the side of a 1 ha square.'), // lỗi: 1 ha = 100 m²
            n('65 000 m²', 'Đổi 6 ha thì được rồi, nhưng 500 m² bị cộng nhầm thành 5 000 m².', 'The 6 ha is converted correctly, but 500 m² was added as 5 000 m².')], // lỗi: cộng sai hàng
          '6 ha = 6 × 10 000 = 60 000 m². Cộng 500 m² được 60 500 m².', '6 ha = 6 × 10 000 = 60 000 m². Add 500 m² to get 60 500 m².'),
        q('m5-au-units-de2', 'compute', 'm5-area-units', 3, 'Một khu rừng (giả sử) rộng 2 500 ha. Khu rừng đó rộng bao nhiêu ki-lô-mét vuông?', 'A forest (made-up) covers 2 500 ha. How many square kilometres is that?',
          [
            n('25 km²', 'Cứ 100 ha là 1 km².', 'Every 100 ha make 1 km².'),
            n('250 km²', 'Cách này chia cho 10. Đơn vị diện tích liền nhau hơn kém nhau mấy lần?', 'This divides by 10. How many times bigger is each area unit than the next?'), // lỗi: chia 10 như đổi độ dài
            n('2,5 km²', 'Cách này chia cho 1 000. Con nhớ lại 1 km² có bao nhiêu héc-ta.', 'This divides by 1 000. Recall how many hectares are in 1 km².'), // lỗi: chia 1 000
            n('250 000 km²', 'Cách này nhân với 100. Đổi sang đơn vị lớn hơn thì số phải bé đi.', 'This multiplies by 100. In a bigger unit the number must get smaller.')], // lỗi: nhân thay vì chia
          '1 km² = 100 ha. 2 500 : 100 = 25 nên khu rừng rộng 25 km².', '1 km² = 100 ha. 2 500 ÷ 100 = 25, so the forest covers 25 km².'),
        q('m5-au-calc-de1', 'compute', 'm5-area-units', 2, 'Khu đất trong hình rộng bao nhiêu héc-ta?', 'How many hectares is the land in the picture?',
          [
            n('10 ha', 'Tính ra mét vuông rồi chia cho 10 000.', 'Work it out in square metres, then divide by 10 000.'),
            n('100 ha', 'Cách này chia cho 1 000. Con xem lại 1 ha bằng bao nhiêu mét vuông.', 'This divides by 1 000. Check how many square metres are in 1 ha.'), // lỗi: chia 1 000
            n('1 ha', 'Hình vuông cạnh 100 m đã là 1 ha. Khu đất này lớn hơn thế nhiều.', 'A square with 100 m sides is already 1 ha. This land is much bigger.'), // lỗi: chia 100 000
            n('1 300 ha', 'Số 1 300 là chu vi tính bằng mét. Diện tích thì phải nhân hai cạnh.', 'The 1 300 is the perimeter in metres. For area, multiply the two sides.')], // lỗi: tính chu vi
          '400 × 250 = 100 000 m². 100 000 : 10 000 = 10 nên khu đất rộng 10 ha.', '400 × 250 = 100 000 m². 100 000 ÷ 10 000 = 10, so the land is 10 ha.', FIG.field),
        q('m5-au-calc-de2', 'compute', 'm5-area-units', 1, 'Bảng ghi diện tích bốn khu trồng cà phê (giả sử). Khu nào rộng nhất?', 'The table shows the areas of four coffee farms (made-up). Which one is the largest?',
          [
            o('Khu B', 'Farm B', 'Đổi hết ra héc-ta rồi so.', 'Change them all to hectares, then compare.'),
            o('Khu A', 'Farm A', 'Đơn vị km² lớn thật, nhưng ở đây chưa đủ 1 km². Con đổi ra héc-ta xem.', 'A km² is a big unit, but this is less than 1 km². Change it to hectares.'), // lỗi: đơn vị lớn thì rộng hơn
            o('Khu C', 'Farm C', 'Số 85 000 lớn nhưng đơn vị là m². Con đổi ra héc-ta xem.', '85 000 is a big number, but it is in m². Change it to hectares.'), // lỗi: chỉ so số
            o('Khu D', 'Farm D', 'Khu này hơn 1 km² một chút. Con đổi ra héc-ta rồi so với các khu khác.', 'This is a little over 1 km². Change it to hectares and compare with the others.')], // lỗi: thấy có km² thì chọn
          'A: 90 ha. B: 120 ha. C: 8,5 ha. D: 100 + 5 = 105 ha. Khu B rộng nhất.', 'A: 90 ha. B: 120 ha. C: 8.5 ha. D: 100 + 5 = 105 ha. Farm B is the largest.', FIG.plots),
        q('m5-au-apply-de1', 'real-world', 'm5-area-units', 3, 'Một khu đất 1,2 ha (giả sử) chia đều thành 40 mảnh vườn. Mỗi mảnh rộng bao nhiêu mét vuông?', 'A 1.2 ha piece of land (made-up) is split equally into 40 gardens. How many square metres is each garden?',
          [
            n('300 m²', 'Đổi 1,2 ha ra mét vuông rồi chia cho 40.', 'Change 1.2 ha to square metres, then divide by 40.'),
            n('3 m²', 'Cách này coi 1 ha là 100 m². Mảnh vườn 3 m² chỉ như cái chiếu.', 'This treats 1 ha as 100 m². A 3 m² garden is only the size of a mat.'), // lỗi: 1 ha = 100 m²
            n('30 m²', 'Cách này coi 1 ha là 1 000 m². Con đổi lại từ héc-ta ra mét vuông.', 'This treats 1 ha as 1 000 m². Change hectares to square metres again.'), // lỗi: 1 ha = 1 000 m²
            n('12 000 m²', 'Đây là diện tích cả khu đất. Con chia đều cho các mảnh nữa.', 'This is the whole piece of land. Now share it among the gardens.')], // lỗi: quên chia
          '1,2 ha = 1,2 × 10 000 = 12 000 m². 12 000 : 40 = 300 m² mỗi mảnh.', '1.2 ha = 1.2 × 10 000 = 12 000 m². 12 000 ÷ 40 = 300 m² for each garden.'),
        q('m5-au-apply-de2', 'real-world', 'm5-area-units', 0, 'Mảnh vườn hình chữ nhật có một cái ao hình vuông như hình. Phần đất còn lại rộng bao nhiêu mét vuông?', 'A rectangular garden has a square pond as shown. How many square metres of land are left?',
          [
            n('3 600 m²', 'Lấy diện tích cả vườn trừ diện tích ao.', 'Take the pond’s area away from the whole garden.'),
            n('4 000 m²', 'Đây là diện tích cả vườn, tính cả ao. Con bớt phần ao đi.', 'This is the whole garden with the pond. Take the pond away.'), // lỗi: quên trừ ao
            n('3 920 m²', 'Cách này trừ đi 80, tức chu vi cái ao. Diện tích hình vuông tính thế nào?', 'This takes away 80, the pond’s perimeter. How do you find the area of a square?'), // lỗi: 20 × 4
            n('4 400 m²', 'Cách này cộng thêm diện tích ao. Ao nằm trong vườn nên phải làm gì?', 'This adds the pond’s area. The pond is inside the garden, so what should you do?')], // lỗi: cộng thay vì trừ
          'Cả vườn: 80 × 50 = 4 000 m². Ao: 20 × 20 = 400 m². Còn lại 4 000 − 400 = 3 600 m².', 'Whole garden: 80 × 50 = 4 000 m². Pond: 20 × 20 = 400 m². Left: 4 000 − 400 = 3 600 m².', FIG.pond)
      ]
    },
    /* ================= Bộ 2 ================= */
    { id: 'toan5-ot-ban-do-hieu-ti-may-tinh', title: { vi: 'Toán 5 · Tỉ lệ bản đồ, hiệu – tỉ và máy tính cầm tay', en: 'Maths 5 · Map scale, difference and ratio, calculators' }, goal: GOAL,
      levels: [
        lv('m5-sc-real', 'Từ bản đồ ra độ dài thật', 'From the map to real lengths'),
        lv('m5-sc-draw', 'Từ độ dài thật ra bản đồ', 'From real lengths to the map'),
        lv('m5-dr-solve', 'Tìm hai số khi biết hiệu và tỉ số', 'Finding two numbers from difference and ratio'),
        lv('m5-dr-apply', 'Dùng hiệu và tỉ số', 'Using difference and ratio'),
        lv('m5-ca-keys', 'Bấm máy tính cầm tay', 'Pressing calculator keys'),
        lv('m5-ca-check', 'Kiểm kết quả trên màn hình', 'Checking the screen')],
      questions: [
        q('m5-sc-real-de1', 'compute', 'm5-map-scale', 1, 'Trên bản đồ tỉ lệ 1 : 200 000, đường từ xã ra huyện dài 4,5 cm (giả sử). Đường thật dài bao nhiêu ki-lô-mét?', 'On a 1 : 200 000 map, the road from a village to the town is 4.5 cm (made-up). How many kilometres is the real road?',
          [
            n('9 km', '1 cm trên bản đồ ứng với 2 km.', '1 cm on the map stands for 2 km.'),
            n('90 km', 'Nhân thì đúng rồi, còn đổi ra ki-lô-mét bị lệch. 1 km bằng bao nhiêu xăng-ti-mét?', 'The multiplying is right, but the change to kilometres is off. How many centimetres are in 1 km?'), // lỗi: 1 km = 10 000 cm
            n('0,9 km', 'Con đổi 200 000 cm ra ki-lô-mét trước, rồi nhân với độ dài trên bản đồ.', 'Change 200 000 cm to kilometres first, then multiply by the map length.'), // lỗi: 1 km = 1 000 000 cm
            n('900 km', 'Cách này coi 1 km là 1 000 cm. Phải đổi xăng-ti-mét ra mét rồi mới ra ki-lô-mét.', 'This treats 1 km as 1 000 cm. Change centimetres to metres, then to kilometres.')], // lỗi: 1 km = 1 000 cm
          '4,5 × 200 000 = 900 000 cm. 1 km = 100 000 cm nên đường thật dài 9 km.', '4.5 × 200 000 = 900 000 cm. 1 km = 100 000 cm, so the real road is 9 km.'),
        q('m5-sc-real-de2', 'real-world', 'm5-map-scale', 3, 'Dùng thước tỉ lệ trên bản đồ (giả sử), con tính xem đi từ nhà qua chợ rồi tới trường dài bao nhiêu mét?', 'Use the scale bar on this made-up map. How many metres is it from home through the market to school?',
          [
            n('500 m', 'Đếm số khoảng trên cả đường rồi nhân với 100 m.', 'Count the steps along the whole road, then multiply by 100 m.'),
            n('300 m', 'Đây mới là đoạn từ nhà tới chợ. Con tính thêm đoạn từ chợ lên trường.', 'This is only home to market. Add the part from the market up to the school.'), // lỗi: thiếu đoạn hai
            n('600 m', 'Cách này đếm các chấm tròn. Con đếm các khoảng nằm giữa hai chấm.', 'This counts the dots. Count the steps between dots.'), // lỗi: đếm chấm thay vì khoảng
            n('100 m', 'Đây là độ dài của một khoảng. Đường đi gồm nhiều khoảng như thế.', 'This is one step. The road has several of them.')], // lỗi: đọc luôn số trên thước
          'Nhà tới chợ 3 khoảng, chợ tới trường 2 khoảng, tất cả 5 khoảng. 5 × 100 = 500 m.', 'Home to market is 3 steps and market to school is 2, so 5 steps. 5 × 100 = 500 m.', FIG.map),
        q('m5-sc-draw-de1', 'compute', 'm5-map-scale', 0, 'Con đường thật dài 2,4 km (giả sử). Trên bản đồ tỉ lệ 1 : 40 000, con đường dài bao nhiêu xăng-ti-mét?', 'A real road is 2.4 km long (made-up). How many centimetres long is it on a 1 : 40 000 map?',
          [
            n('6 cm', 'Đổi 2,4 km ra xăng-ti-mét rồi chia cho 40 000.', 'Change 2.4 km to centimetres, then divide by 40 000.'),
            n('0,6 cm', 'Cách này đổi 2,4 km thành 24 000 cm. Con đổi ra mét trước rồi ra xăng-ti-mét.', 'This changes 2.4 km to 24 000 cm. Change to metres first, then centimetres.'), // lỗi: thiếu một chữ số 0
            n('60 cm', 'Cách này đổi 2,4 km thành 2 400 000 cm, thừa một chữ số 0.', 'This changes 2.4 km to 2 400 000 cm, one zero too many.'), // lỗi: thừa một chữ số 0
            n('96 cm', 'Cách này lấy 2,4 nhân 40. Từ độ dài thật ra bản đồ thì nhân hay chia?', 'This multiplies 2.4 by 40. From real length to map, do you multiply or divide?')], // lỗi: nhân thay vì chia
          '2,4 km = 2 400 m = 240 000 cm. 240 000 : 40 000 = 6 cm.', '2.4 km = 2 400 m = 240 000 cm. 240 000 ÷ 40 000 = 6 cm.'),
        q('m5-sc-draw-de2', 'explain', 'm5-map-scale', 2, 'Con vẽ một khu chợ dài 300 m (giả sử) lên tờ giấy chỉ rộng 20 cm. Tỉ lệ nào vẽ vừa giấy mà hình to nhất?', 'You draw a 300 m long market (made-up) on paper only 20 cm wide. Which scale fits and gives the biggest drawing?',
          [
            n('1 : 2 000', 'Hình dài 15 cm, vừa giấy.', 'The drawing is 15 cm long, so it fits.'),
            n('1 : 500', 'Con tính thử độ dài hình vẽ rồi so với 20 cm. Số sau bé quá thì hình rất to.', 'Work out the drawn length and compare with 20 cm. A small second number makes a huge drawing.'), // lỗi: chỉ muốn hình to
            n('1 : 1 000', 'Con lấy 30 000 cm chia cho 1 000 rồi so với bề rộng tờ giấy.', 'Divide 30 000 cm by 1 000 and compare with the width of the paper.'), // lỗi: không kiểm tra vừa giấy
            n('1 : 5 000', 'Tỉ lệ này vừa giấy nhưng hình nhỏ. Con thử xem còn tỉ lệ nào cho hình to hơn mà vẫn vừa.', 'This fits, but the drawing is small. See if another scale fits with a bigger drawing.')], // lỗi: chỉ cần vừa giấy
          '300 m = 30 000 cm. Tỉ lệ 1 : 500 cho 60 cm, 1 : 1 000 cho 30 cm, đều tràn giấy. 1 : 2 000 cho 15 cm, 1 : 5 000 cho 6 cm. Vừa giấy và to nhất là 1 : 2 000.', '300 m = 30 000 cm. 1 : 500 gives 60 cm and 1 : 1 000 gives 30 cm, both too long. 1 : 2 000 gives 15 cm and 1 : 5 000 gives 6 cm. The biggest that fits is 1 : 2 000.'),
        q('m5-dr-solve-de1', 'compute', 'm5-difference-ratio', 3, 'Nhìn sơ đồ, số lớn hơn số bé 40 đơn vị. Số bé là số nào?', 'In the bar model, the larger number is 40 more than the smaller one. What is the smaller number?',
          [
            n('24', 'Số bé gồm 3 phần bằng nhau.', 'The smaller number has 3 equal parts.'),
            n('8', 'Đây mới là giá trị 1 phần. Con xem số bé có mấy phần.', 'This is only 1 part. See how many parts the smaller number has.'), // lỗi: dừng ở một phần
            n('64', 'Đây là số lớn. Con đọc lại đề hỏi số nào.', 'This is the larger number. Check which one the question asks for.'), // lỗi: tìm số lớn
            n('15', 'Cách này chia 40 cho 8 phần. Số 40 chỉ ứng với phần dài hơn.', 'This divides 40 by 8 parts. The 40 matches only the extra parts.')], // lỗi: 40 : 8 × 3
          'Hiệu số phần: 8 − 3 = 5. Một phần: 40 : 5 = 8. Số bé: 8 × 3 = 24, số lớn: 8 × 8 = 64. Thử lại: 64 − 24 = 40.', 'Extra parts: 8 − 3 = 5. One part: 40 ÷ 5 = 8. Smaller: 8 × 3 = 24, larger: 8 × 8 = 64. Check: 64 − 24 = 40.', FIG.parts),
        q('m5-dr-solve-de2', 'find-error', 'm5-difference-ratio', 1, 'Hai số có hiệu là 42 và tỉ số là 5 : 11. Để tìm giá trị 1 phần, Kiên lấy 42 : 16. Kiên phải sửa thế nào?', 'Two numbers have a difference of 42 and a ratio of 5 : 11. To find 1 part, Kien does 42 ÷ 16. How should Kien fix it?',
          [
            o('Lấy 42 : 6, vì phần hơn gồm 6 phần', '42 ÷ 6, because the extra is 6 parts', 'Biết hiệu thì lấy số phần trừ nhau.', 'With a difference, subtract the parts.'),
            o('Lấy 42 : 11, vì số lớn gồm 11 phần', '42 ÷ 11, because the larger has 11 parts', 'Số 42 không phải là số lớn. Con xem trên sơ đồ, 42 là đoạn nào.', '42 is not the larger number. On a bar model, which piece is 42?'), // lỗi: coi hiệu là số lớn
            o('Lấy 42 : 5, vì số bé gồm 5 phần', '42 ÷ 5, because the smaller has 5 parts', 'Số 42 không phải là số bé. Con xem số lớn hơn số bé mấy phần.', '42 is not the smaller number. How many more parts does the larger have?'), // lỗi: coi hiệu là số bé
            o('Không cần sửa, vì có tất cả 16 phần', 'No change, because there are 16 parts in all', 'Cộng số phần dùng khi biết tổng. Bài này cho biết tổng hay hiệu?', 'Adding the parts is for a known sum. Does this problem give the sum or the difference?')], // lỗi: nhầm tổng – tỉ với hiệu – tỉ
          'Số lớn hơn số bé 11 − 5 = 6 phần, đúng bằng 42. Một phần là 42 : 6 = 7. Hai số là 35 và 77.', 'The larger has 11 − 5 = 6 more parts, which is 42. One part is 42 ÷ 6 = 7. The numbers are 35 and 77.'),
        q('m5-dr-apply-de1', 'explain', 'm5-difference-ratio', 2, 'Trong bể (giả sử), số cá vàng gấp 5 lần số cá bảy màu. Muốn tính được mỗi loại có bao nhiêu con thì cần biết thêm điều gì?', 'In a tank (made-up), there are 5 times as many goldfish as guppies. What else do you need to know to find how many of each there are?',
          [
            o('Cá vàng nhiều hơn cá bảy màu bao nhiêu con', 'How many more goldfish than guppies there are', 'Biết hiệu và tỉ số là tìm được cả hai số.', 'With the difference and the ratio you can find both numbers.'),
            o('Cá vàng nhiều hơn cá bảy màu mấy phần', 'How many more parts the goldfish have', 'Từ “gấp 5 lần” đã suy ra được số phần. Con cần biết một phần là mấy con.', '“5 times” already tells you the parts. You need to know how many fish one part is.'), // lỗi: nhầm hiệu số phần với hiệu
            o('Cá bảy màu bằng một phần mấy cá vàng', 'What fraction of the goldfish the guppies are', 'Điều này nói lại tỉ số đề đã cho. Con cần thêm một con số đếm cá.', 'This only repeats the ratio you have. You need a number of fish.'), // lỗi: lặp lại tỉ số
            o('Mỗi con cá vàng nặng bao nhiêu gam', 'How many grams each goldfish weighs', 'Đề hỏi số con, còn cân nặng không cho biết có mấy con.', 'The question is how many fish. Weight does not tell you that.')], // lỗi: chọn dữ kiện thừa
          'Chỉ biết gấp 5 lần thì có thể là 2 và 10 con, cũng có thể là 3 và 15 con. Biết thêm hiệu thì chia cho 4 phần để tìm một phần.', 'Knowing only “5 times”, it could be 2 and 10 fish, or 3 and 15. If you also know the difference, divide it by 4 parts to find one part.'),
        q('m5-dr-apply-de2', 'real-world', 'm5-difference-ratio', 0, 'Năm nay bố hơn con 30 tuổi và tuổi bố gấp 4 lần tuổi con. Hỏi 5 năm nữa con bao nhiêu tuổi?', 'This year a father is 30 years older than his child and 4 times as old. How old will the child be in 5 years?',
          [
            o('15 tuổi', '15 years old', 'Tìm tuổi con năm nay rồi cộng 5.', 'Find the child’s age now, then add 5.'),
            o('10 tuổi', '10 years old', 'Đây là tuổi con năm nay. Đề hỏi 5 năm nữa.', 'This is the child’s age now. The question asks about 5 years from now.'), // lỗi: quên cộng 5
            o('35 tuổi', '35 years old', 'Cách này lấy 30 cộng 5. Số 30 là phần bố hơn con, chưa phải tuổi con.', 'This adds 5 to 30. The 30 is how much older the father is, not the child’s age.'), // lỗi: coi hiệu là tuổi con
            o('45 tuổi', '45 years old', 'Đây là tuổi bố 5 năm nữa. Con xem lại đề hỏi ai.', 'This is the father’s age in 5 years. Check who the question asks about.')], // lỗi: tính nhầm sang bố
          'Tuổi con 1 phần, tuổi bố 4 phần, hơn 3 phần là 30 tuổi. Năm nay con 30 : 3 = 10 tuổi. 5 năm nữa con 10 + 5 = 15 tuổi.', 'The child is 1 part and the father 4 parts, so 3 extra parts are 30 years. Now the child is 30 ÷ 3 = 10. In 5 years: 10 + 5 = 15.'),
        q('m5-ca-keys-de1', 'explain', 'm5-calculator', 3, 'Máy tính của Mai làm lần lượt theo thứ tự bấm. Muốn tính đúng 90 − 12 × 5, Mai nên bấm thế nào?', 'Mai’s calculator works in the order you press. How should Mai press the keys to work out 90 − 12 × 5 correctly?',
          [
            o('Bấm 12 × 5 = trước, rồi bấm 90 trừ kết quả đó', 'Press 12 × 5 = first, then 90 minus that result', 'Phép nhân phải làm trước phép trừ.', 'Multiplication comes before subtraction.'),
            o('Bấm liền một mạch 90 − 12 × 5 =', 'Press 90 − 12 × 5 = in one go', 'Máy này sẽ lấy 90 trừ 12 trước. Phép tính cần làm phép nào trước?', 'This calculator will do 90 minus 12 first. Which step should come first?'), // lỗi: bấm liền
            o('Bấm 90 − 12 = trước, rồi nhân kết quả đó với 5', 'Press 90 − 12 = first, then multiply that result by 5', 'Cách này coi như có ngoặc ở 90 − 12. Biểu thức không có ngoặc.', 'This acts as if 90 − 12 were in brackets. There are no brackets.'), // lỗi: thêm ngoặc
            o('Bấm 12 × 5 = trước, rồi trừ kết quả đó đi 90', 'Press 12 × 5 = first, then take 90 away from it', 'Nhân trước thì đúng. Nhưng 90 là số bị trừ hay số trừ?', 'Multiplying first is right. But is 90 the number you start from or the one you take away?')], // lỗi: đảo số bị trừ và số trừ
          'Không có ngoặc thì nhân trước: 12 × 5 = 60. Sau đó 90 − 60 = 30. Bấm liền trên máy này sẽ ra 390, là sai.', 'With no brackets, multiply first: 12 × 5 = 60. Then 90 − 60 = 30. Pressing it in one go on this calculator gives 390, which is wrong.'),
        q('m5-ca-keys-de2', 'compute', 'm5-calculator', 0, 'Cô chia đều 250 nhãn vở cho 16 bạn, mỗi bạn được 15 nhãn. Máy tính hiện như hình. Còn dư bao nhiêu nhãn vở?', 'A teacher shares 250 labels equally among 16 children, 15 labels each. The calculator shows the picture. How many labels are left over?',
          [
            o('10 nhãn', '10 labels', 'Nhân ngược 15 với 16 rồi lấy 250 trừ đi.', 'Multiply back 15 by 16, then take that from 250.'),
            o('625 nhãn', '625 labels', 'Số này còn nhiều hơn số nhãn cô có. Phần sau dấu chấm là phần thập phân.', 'That is more labels than the teacher has. The digits after the point are the decimal part.'), // lỗi: phần thập phân là số dư
            o('6 nhãn', '6 labels', 'Đây là chữ số đầu sau dấu chấm, chưa phải số dư. Con nhân ngược để tìm.', 'This is the first digit after the point, not the remainder. Multiply back to find it.'), // lỗi: đọc chữ số phần mười
            o('15 nhãn', '15 labels', 'Đây là số nhãn mỗi bạn nhận. Con tính xem 16 bạn nhận hết bao nhiêu.', 'This is what each child gets. Work out how many 16 children get in all.')], // lỗi: nhầm thương với số dư
          '16 bạn nhận 15 × 16 = 240 nhãn. Còn dư 250 − 240 = 10 nhãn, bé hơn 16.', '16 children get 15 × 16 = 240 labels. The remainder is 250 − 240 = 10 labels, less than 16.', FIG.divide),
        q('m5-ca-check-de1', 'find-error', 'm5-calculator', 2, 'Ước lượng nhanh bốn phép tính trong bảng. Dòng nào chắc chắn bấm nhầm?', 'Quickly estimate the four calculations in the table. Which row must be a wrong keypress?',
          [
            o('Dòng C', 'Row C', '300 × 50 = 15 000, còn máy hiện hơn 1 nghìn.', '300 × 50 = 15 000, but the screen shows a bit over 1 thousand.'),
            o('Dòng A', 'Row A', 'Con nhẩm 500 × 20 rồi so với số máy hiện. Hai số có gần nhau không?', 'Work out 500 × 20 and compare with the screen. Are they close?'), // lỗi: không ước lượng
            o('Dòng B', 'Row B', 'Con nhẩm 8 000 chia 20 rồi so với số máy hiện.', 'Work out 8 000 divided by 20 and compare with the screen.'), // lỗi: thấy kết quả bé thì nghi
            o('Dòng D', 'Row D', 'Con nhẩm 6 000 + 3 000 rồi so với số máy hiện.', 'Work out 6 000 + 3 000 and compare with the screen.')], // lỗi: không ước lượng
          'A gần 500 × 20 = 10 000, B gần 8 000 : 20 = 400, D gần 9 000, đều hợp lí. C phải gần 15 000 mà máy hiện 1464, bé hơn khoảng 10 lần.', 'A is near 500 × 20 = 10 000, B near 8 000 ÷ 20 = 400 and D near 9 000, all sensible. C should be near 15 000, but the screen shows 1464, about 10 times too small.', FIG.results),
        q('m5-ca-check-de2', 'find-error', 'm5-calculator', 1, 'Một bao gạo nặng 3,6 kg. Huy tính cân nặng của 25 bao như thế thì máy hiện như hình. Huy đã bấm nhầm gì?', 'One bag of rice weighs 3.6 kg. Huy works out the mass of 25 bags and the screen shows the picture. What did Huy press wrongly?',
          [
            o('Quên phím dấu chấm khi gõ 3,6', 'Missed the decimal point key when typing 3.6', 'Khi đó máy lấy 36 × 25.', 'Then the calculator did 36 × 25.'),
            o('Bấm phím cộng thay cho phím nhân', 'Pressed the plus key instead of the times key', 'Nếu bấm phím cộng thì kết quả chỉ hơn 25 một chút. Con thử nhẩm xem.', 'With the plus key the result would be only a little over 25. Try it.'), // lỗi: đoán nhầm phím
            o('Gõ thiếu chữ số 5 của số 25', 'Left out the digit 5 of the number 25', 'Gõ thiếu như thế thì kết quả còn chưa đến 10. Con thử nhẩm xem.', 'Leaving it out would give a result under 10. Try it.'), // lỗi: nghĩ thiếu chữ số làm số to ra
            o('Không nhầm gì, vì kết quả hợp lí', 'Nothing, because the result makes sense', 'Mỗi bao chưa tới 4 kg nên 25 bao chưa tới 100 kg. Con so với màn hình.', 'Each bag is under 4 kg, so 25 bags are under 100 kg. Compare with the screen.')], // lỗi: tin máy
          'Ước lượng 4 × 25 = 100 nên kết quả đúng phải dưới 100. Đúng ra 3,6 × 25 = 90 kg. Máy hiện 900 vì đã lấy 36 × 25.', 'Estimate 4 × 25 = 100, so the right result is under 100. It should be 3.6 × 25 = 90 kg. The screen shows 900 because it did 36 × 25.', FIG.wrongKey)
      ]
    },
    /* ================= Bộ 3 ================= */
    { id: 'toan5-ot-thoi-gian-van-toc', title: { vi: 'Toán 5 · Số đo thời gian và vận tốc', en: 'Maths 5 · Time measures and speed' }, goal: GOAL,
      levels: [
        lv('m5-tc-mul', 'Nhân số đo thời gian', 'Multiplying times'),
        lv('m5-tc-div', 'Chia số đo thời gian', 'Dividing times'),
        lv('m5-sp-calc', 'Tính vận tốc', 'Working out speed'),
        lv('m5-sp-motion', 'Hai xe cùng chuyển động', 'Two bikes moving')],
      questions: [
        q('m5-tc-mul-de1', 'compute', 'm5-time-calc', 2, '2 giờ 25 phút × 3 bằng bao nhiêu?', 'What is 2 h 25 min × 3?',
          [
            o('7 giờ 15 phút', '7 h 15 min', '75 phút đổi thành 1 giờ 15 phút.', '75 minutes make 1 hour 15 minutes.'),
            o('6 giờ 15 phút', '6 h 15 min', 'Bớt 60 phút rồi thì phải thêm 1 giờ vào số giờ.', 'After taking off 60 minutes, add 1 hour to the hours.'), // lỗi: quên thêm giờ
            o('6 giờ 25 phút', '6 h 25 min', 'Cách này chỉ nhân số giờ. Số phút cũng phải nhân với 3.', 'This multiplies only the hours. The minutes need multiplying by 3 too.'), // lỗi: quên nhân số phút
            o('7 giờ 75 phút', '7 h 75 min', 'Thêm 1 giờ rồi thì phải bớt 60 phút ở số phút.', 'After adding 1 hour, take 60 minutes off the minutes.')], // lỗi: quên bớt phút
          '2 giờ × 3 = 6 giờ, 25 phút × 3 = 75 phút. 75 phút = 1 giờ 15 phút nên được 7 giờ 15 phút.', '2 h × 3 = 6 h and 25 min × 3 = 75 min. 75 min = 1 h 15 min, so the total is 7 h 15 min.'),
        q('m5-tc-mul-de2', 'real-world', 'm5-time-calc', 0, 'Buổi sáng, cô thợ bắt đầu may lúc đồng hồ chỉ như hình. Mỗi cái áo may hết 1 giờ 40 phút (giả sử). Cô may liền 3 cái áo thì xong lúc mấy giờ?', 'In the morning a tailor starts at the time on the clock. Each shirt takes 1 h 40 min (made-up). When will 3 shirts be done, one after another?',
          [
            o('12 giờ 30 phút', '12:30', 'May 3 áo hết đúng 5 giờ.', 'Three shirts take exactly 5 hours.'),
            o('9 giờ 10 phút', '9:10', 'Đây là lúc xong cái áo đầu tiên. Con nhân thời gian với 3.', 'This is when the first shirt is done. Multiply the time by 3.'), // lỗi: chỉ tính một áo
            o('10 giờ 30 phút', '10:30', 'Cách này chỉ cộng 3 giờ. Con còn 40 phút × 3 nữa.', 'This adds only 3 hours. There are still 40 minutes × 3.'), // lỗi: bỏ số phút
            o('11 giờ 50 phút', '11:50', 'Cách này đổi 120 phút thành 1 giờ 20 phút. Một giờ có bao nhiêu phút?', 'This changes 120 minutes to 1 hour 20 minutes. How many minutes are in an hour?')], // lỗi: đổi theo mốc 100
          '1 giờ 40 phút × 3 = 3 giờ 120 phút = 5 giờ. Đồng hồ chỉ 7 giờ 30 phút. 7 giờ 30 phút + 5 giờ = 12 giờ 30 phút.', '1 h 40 min × 3 = 3 h 120 min = 5 h. The clock shows 7:30. Five hours after 7:30 is 12:30.', FIG.clock),
        q('m5-tc-div-de1', 'compute', 'm5-time-calc', 1, '9 giờ 20 phút : 4 bằng bao nhiêu?', 'What is 9 h 20 min ÷ 4?',
          [
            o('2 giờ 20 phút', '2 h 20 min', 'Đổi 1 giờ dư ra 60 phút rồi chia tiếp.', 'Change the 1 leftover hour to 60 minutes and go on dividing.'),
            o('2 giờ 5 phút', '2 h 5 min', 'Cách này bỏ quên 1 giờ dư. Con nhân ngược với 4 xem có đủ 9 giờ 20 phút không.', 'This forgets the leftover hour. Multiply back by 4. Do you get 9 h 20 min?'), // lỗi: bỏ giờ dư
            o('2 giờ 30 phút', '2 h 30 min', 'Cách này đổi 1 giờ dư thành 100 phút. Con xem lại 1 giờ có bao nhiêu phút.', 'This changes the leftover hour to 100 minutes. Check how many minutes are in 1 hour.'), // lỗi: 1 giờ = 100 phút
            o('2 giờ 80 phút', '2 h 80 min', 'Gộp phút thì đúng rồi, nhưng 80 phút còn phải chia cho 4.', 'The minutes are put together correctly, but 80 minutes still need dividing by 4.')], // lỗi: quên chia số phút
          '9 giờ : 4 được 2 giờ, dư 1 giờ = 60 phút. 60 + 20 = 80 phút, 80 : 4 = 20 phút. Được 2 giờ 20 phút.', '9 h ÷ 4 is 2 h with 1 h = 60 min left over. 60 + 20 = 80 min and 80 ÷ 4 = 20 min. The result is 2 h 20 min.'),
        q('m5-tc-div-de2', 'real-world', 'm5-time-calc', 3, 'Một tàu hàng (giả sử) đi 3 chuyến dài như nhau hết 7 ngày 9 giờ. Mỗi chuyến hết bao lâu?', 'A cargo ship (made-up) makes 3 equal trips in 7 days 9 hours. How long does each trip take?',
          [
            o('2 ngày 11 giờ', '2 days 11 hours', 'Đổi 1 ngày dư ra 24 giờ rồi chia tiếp.', 'Change the 1 leftover day to 24 hours and go on dividing.'),
            o('2 ngày 3 giờ', '2 days 3 hours', 'Cách này bỏ quên 1 ngày dư. Con nhân ngược với 3 để thử lại.', 'This forgets the leftover day. Multiply back by 3 to check.'), // lỗi: bỏ ngày dư
            o('2 ngày 23 giờ', '2 days 23 hours', 'Cách này đổi 1 ngày thành 60 giờ. Một ngày có bao nhiêu giờ?', 'This changes 1 day to 60 hours. How many hours are in a day?'), // lỗi: dùng mốc 60 cho ngày
            o('2 ngày 33 giờ', '2 days 33 hours', 'Gộp giờ thì đúng rồi, nhưng 33 giờ còn phải chia cho 3.', 'The hours are put together correctly, but 33 hours still need dividing by 3.')], // lỗi: quên chia số giờ
          '7 ngày : 3 được 2 ngày, dư 1 ngày = 24 giờ. 24 + 9 = 33 giờ, 33 : 3 = 11 giờ. Mỗi chuyến hết 2 ngày 11 giờ.', '7 days ÷ 3 is 2 days with 1 day = 24 hours left over. 24 + 9 = 33 hours and 33 ÷ 3 = 11 hours. Each trip takes 2 days 11 hours.'),
        q('m5-sp-calc-de1', 'compute', 'm5-speed', 0, 'Bốn xe đạp đi đều, số liệu ghi trong bảng (giả sử). Xe nào đi nhanh nhất?', 'Four bikes ride at steady speeds, as shown in the table (made-up). Which one is the fastest?',
          [
            o('Xe A', 'Bike A', 'Tính xem mỗi giờ từng xe đi được bao nhiêu ki-lô-mét.', 'Work out how many kilometres each bike goes in one hour.'),
            o('Xe B', 'Bike B', 'Con lấy 52 chia cho 4 rồi so với các xe khác.', 'Divide 52 by 4 and compare with the others.'), // lỗi: không chia
            o('Xe C', 'Bike C', 'Xe này đi ít giờ nhất nhưng quãng đường cũng ngắn. Con tính vận tốc của xe.', 'This took the least time, but the distance is short too. Work out its speed.'), // lỗi: ít thời gian thì nhanh
            o('Xe D', 'Bike D', 'Xe này đi xa nhất nhưng cũng đi lâu nhất. Con tính vận tốc của xe.', 'This went the farthest but also took the longest. Work out its speed.')], // lỗi: đi xa thì nhanh
          'A: 45 : 3 = 15 km/giờ. B: 52 : 4 = 13 km/giờ. C: 28 : 2 = 14 km/giờ. D: 60 : 5 = 12 km/giờ. Xe A nhanh nhất.', 'A: 45 ÷ 3 = 15 km/h. B: 52 ÷ 4 = 13 km/h. C: 28 ÷ 2 = 14 km/h. D: 60 ÷ 5 = 12 km/h. Bike A is the fastest.', FIG.rides),
        q('m5-sp-calc-de2', 'compute', 'm5-speed', 2, 'Lan đạp xe đều 3 km hết 15 phút (giả sử). Vận tốc của Lan là bao nhiêu ki-lô-mét mỗi giờ?', 'Lan cycles 3 km at a steady speed in 15 minutes (made-up). What is Lan’s speed in kilometres per hour?',
          [
            o('12 km/giờ', '12 km/h', 'Một giờ có 4 lần 15 phút.', 'One hour has four lots of 15 minutes.'),
            o('45 km/giờ', '45 km/h', 'Cách này lấy 3 × 15. Vận tốc là quãng đường chia cho thời gian.', 'This does 3 × 15. Speed is distance divided by time.'), // lỗi: nhân quãng đường với số phút
            o('5 km/giờ', '5 km/h', 'Cách này lấy 15 : 3, tức số phút đi 1 km. Con tính quãng đường đi trong 1 giờ.', 'This does 15 ÷ 3, the minutes for 1 km. Find the distance in 1 hour.'), // lỗi: lấy thời gian chia quãng đường
            o('0,2 km/giờ', '0.2 km/h', 'Cách này lấy 3 : 15, tức số ki-lô-mét đi trong 1 phút. Con đổi phút ra giờ.', 'This does 3 ÷ 15, the kilometres in 1 minute. Change minutes to hours.')], // lỗi: quên đổi phút ra giờ
          '15 phút là một phần tư giờ. Trong 1 giờ Lan đi được 3 × 4 = 12 km nên vận tốc là 12 km/giờ.', '15 minutes is a quarter of an hour. In 1 hour Lan goes 3 × 4 = 12 km, so the speed is 12 km/h.'),
        q('m5-sp-motion-de1', 'compute', 'm5-speed', 1, 'Hai xe đạp xuất phát cùng lúc, đi đều về phía nhau trên đường thẳng như hình (giả sử). Sau mấy giờ hai xe gặp nhau?', 'Two bikes start at the same time and ride steadily towards each other on a straight road, as shown (made-up). After how many hours do they meet?',
          [
            o('2 giờ', '2 hours', 'Mỗi giờ hai xe gần nhau thêm 24 km.', 'Each hour the bikes get 24 km closer.'),
            o('6 giờ', '6 hours', 'Cách này lấy hiệu hai vận tốc. Đi về phía nhau thì cộng hay trừ?', 'This uses the difference of the speeds. Riding towards each other, do you add or subtract?'), // lỗi: 48 : (16 − 8)
            o('3 giờ', '3 hours', 'Cách này chỉ tính xe xanh, coi xe đỏ đứng yên.', 'This uses only the blue bike, as if the red one stood still.'), // lỗi: 48 : 16
            o('24 giờ', '24 hours', 'Cách này lấy 48 trừ 24. Số còn lại là ki-lô-mét, không phải giờ.', 'This takes 24 from 48. What is left is in kilometres, not hours.')], // lỗi: trừ thay vì chia
          'Mỗi giờ khoảng cách giảm 16 + 8 = 24 km. 48 : 24 = 2 giờ thì hai xe gặp nhau.', 'Each hour the gap shrinks by 16 + 8 = 24 km. 48 ÷ 24 = 2 hours until they meet.', FIG.meet),
        q('m5-sp-motion-de2', 'compute', 'm5-speed', 3, 'Hai xe đạp xuất phát cùng lúc, đi đều cùng chiều trên đường thẳng như hình (giả sử). Sau 2 giờ, hai xe còn cách nhau bao nhiêu ki-lô-mét?', 'Two bikes start at the same time and ride steadily the same way on a straight road, as shown (made-up). How many kilometres apart are they after 2 hours?',
          [
            n('30 km', 'Mỗi giờ xe sau gần thêm 5 km.', 'Each hour the back bike gets 5 km closer.'),
            n('35 km', 'Đây là khoảng cách sau 1 giờ. Đề hỏi sau 2 giờ.', 'This is the gap after 1 hour. The question asks about 2 hours.'), // lỗi: chỉ tính một giờ
            n('12 km', 'Cách này coi xe trước đứng yên. Xe đỏ cũng đi tiếp trong 2 giờ đó.', 'This treats the front bike as standing still. The red bike keeps moving for those 2 hours.'), // lỗi: 40 − 28
            n('50 km', 'Cách này cho hai xe xa nhau thêm. Xe nhanh ở phía sau thì khoảng cách tăng hay giảm?', 'This makes the gap grow. With the faster bike behind, does the gap grow or shrink?')], // lỗi: cộng thay vì trừ
          'Mỗi giờ khoảng cách giảm 14 − 9 = 5 km. Sau 2 giờ giảm 10 km, còn 40 − 10 = 30 km.', 'Each hour the gap shrinks by 14 − 9 = 5 km. After 2 hours it is 10 km less, so 40 − 10 = 30 km.', FIG.chase)
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);
