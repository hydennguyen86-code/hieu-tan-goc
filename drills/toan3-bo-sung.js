/* Bộ luyện bổ sung Toán 3: 32 kĩ năng chưa có câu luyện, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 64 câu, 6 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong các bài lessons/m3-*. Số liệu tự đặt là số giả sử.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan4-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, chỗ cần tìm ghi "?".
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-bo-sung.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Lựa chọn chỉ có số hoặc phép tính: hai thứ tiếng viết giống nhau. */
  function n(s, fbVi, fbEn) { return o(s, s, fbVi, fbEn); }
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
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Ô có chữ hoặc số nằm giữa. */
  function cell(x, y, w, h, vi, en, fill, rx, ex) { return box(x, y, w, h, fill || '#ffffff', LINE, rx || 0, ' data-mid="cell"' + (ex || '')) + sw(x + w / 2, y + h / 2 + 7, vi, en === undefined ? vi : en); }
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
  /** Phép tính đặt cột: hai số, dấu, kết quả; mỗi chữ số một cột rộng 26, thẳng hàng đơn vị. '?' là ô cần tìm. */
  function column(a, b, sign, res) {
    var X = 266, s = '', put = function (str, y) {
      str.split('').reverse().forEach(function (c, i) {
        var x = X - i * 26;
        if (c === '?') s += box(x - 12, y - 21, 24, 28, '#fef9c3', RED, 4);
        s += tx(x, y, c, '', c === '?' ? RED : INK);
      });
    };
    put(a, 44); put(b, 78); put(res, 122);
    return s + tx(X - 5 * 26 - 4, 62, sign) + ln(X - 5 * 26 - 14, 90, X + 14, 90, INK, 2.5);
  }
  /** Tờ tiền: hình chữ nhật ghi mệnh giá. */
  var NOTE = { '2 000': '#e2e8f0', '5 000': '#bfdbfe', '20 000': '#bae6fd', '50 000': '#fbcfe8', '?': '#fef9c3' };
  function note(x, y, v) { return cell(x, y, 104, 46, v, v, NOTE[v], 5, ' data-note="' + v + '"'); }
  /** Điểm cách (cx, cy) một đoạn r, m là số phút trên mặt đồng hồ (0 ở trên cùng, đi theo chiều kim đồng hồ). */
  function dial(cx, cy, r, m) { var t = m * Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }
  var ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  /** Mặt đồng hồ. names(k) là chữ ghi ở số k (0 là số 12), '' thì chỉ vẽ vạch. h = null: chưa có kim ngắn. */
  function clock(cx, cy, R, names, h, m, name) {
    var s = dot(cx, cy, R, '#ffffff', ' data-face="' + name + '"'), k, p, e;
    for (k = 0; k < 60; k++) {
      p = dial(cx, cy, R - 2, k); e = dial(cx, cy, R - (k % 5 ? 6 : 11), k);
      if (k % 5 === 0 || R > 90) s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1.5 : 3);
    }
    for (k = 0; k < 12; k++) if (names(k)) { p = dial(cx, cy, R - (R > 90 ? 32 : 26), k * 5); s += tx(p[0], p[1] + 7, names(k)); }
    if (h !== null) { p = dial(cx, cy, R > 90 ? 36 : 33, (h % 12) * 5 + m / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour" data-of="' + name + '"'); }
    p = dial(cx, cy, 54, m);
    return s + ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute" data-of="' + name + '"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
  }
  /** Tia số từ x0 đến x1, k khoảng đều; mũi tên đỏ chỉ xuống ở v (0 … 1). */
  function axis(x0, x1, y, k, left, right, v) {
    var s = ln(x0, y, x1, y, INK, 3, ' data-part="axis"'), i, x = x0 + (x1 - x0) * v;
    for (i = 0; i <= k; i++) s += ln(x0 + (x1 - x0) * i / k, y - (i % k ? 7 : 12), x0 + (x1 - x0) * i / k, y + (i % k ? 7 : 12), INK, i % k ? 2 : 3, ' data-tick="' + i + '"');
    return s + tx(x0, y + 38, left) + tx(x1, y + 38, right) + ln(x, y - 46, x, y - 16, RED, 4, ' data-part="arrow"') + poly([[x - 8, y - 20], [x + 8, y - 20], [x, y - 7]], RED);
  }
  /** Thước kẻ, vạch 0 ở x0, u đơn vị khung cho 1 cm, tới N cm. */
  function ruler(x0, y, u, N, mm) {
    var s = box(x0 - 14, y, N * u + 28, 56, '#fef3c7', '#b45309', 4), i;
    for (i = 0; i <= N * 10; i += mm ? 1 : 10) s += ln(x0 + i * u / 10, y, x0 + i * u / 10, y + (i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
    for (i = 0; i <= N; i++) s += tx(x0 + i * u, y + 42, String(i));
    return s;
  }

  var FIG = {};

  FIG.places = fig(118, table([20, 110, 200, 290, 380], [['Nghìn', '1 000s'], ['Trăm', '100s'], ['Chục', '10s'], ['Đơn vị', '1s']], [['6', '0', '8', '4']]),
    'Bảng các hàng: nghìn ghi 6, trăm ghi 0, chục ghi 8, đơn vị ghi 4.', 'A place value table: thousands 6, hundreds 0, tens 8, ones 4.');

  FIG.beans = fig(238, table([50, 180, 350], [['Bạn', 'Child'], ['Số hạt đỗ', 'Beans']], [['An', '5 270'], [['Bình', 'Binh'], '5 207'], ['Chi', '5 720'], [['Dũng', 'Dung'], '5 072']]),
    'Bảng số hạt đỗ: An 5 270, Bình 5 207, Chi 5 720, Dũng 5 072.', 'Table of beans: An 5 270, Binh 5 207, Chi 5 720, Dung 5 072.');

  FIG.blank = fig(96, ['7', '?', '4', '0'].map(function (c, i) { return cell(80 + i * 62, 18, 54, 60, c, c, c === '?' ? '#fef9c3' : '#e0f2fe', 6); }).join(''),
    'Bốn ô chữ số: 7, ô trống, 4, 0.', 'Four digit boxes: 7, an empty box, 4, 0.');

  FIG.line100 = fig(126, axis(50, 350, 68, 10, '8 100', '8 200', 0.3), 'Tia số từ 8 100 đến 8 200, chia thành 10 khoảng đều nhau. Mũi tên đỏ chỉ số 8 130.', 'A number line from 8 100 to 8 200 split into 10 equal steps. The red arrow points to 8 130.');

  FIG.meter = fig(140, t2(200, 34, 'Công tơ điện', 'Electricity meter') + ['2', '7', '0', '6', '3'].map(function (c, i) { return cell(80 + i * 49, 72, 45, 50, c, c, '#e2e8f0', 5); }).join(''),
    'Công tơ điện có năm ô, lần lượt ghi 2, 7, 0, 6, 3.', 'An electricity meter with five boxes showing 2, 7, 0, 6, 3.');

  FIG.ponds = fig(238, table([50, 180, 350], [['Hồ', 'Pond'], ['Số cá', 'Fish']], [['A', '36 950'], ['B', '39 065'], ['C', '36 509'], ['D', '9 965']]),
    'Bảng số cá: hồ A 36 950 con, hồ B 39 065 con, hồ C 36 509 con, hồ D 9 965 con.', 'Table of fish: pond A 36 950, pond B 39 065, pond C 36 509, pond D 9 965.');

  FIG.line10000 = fig(126, axis(50, 350, 68, 10, '70 000', '80 000', 0.46), 'Tia số từ 70 000 đến 80 000, chia thành 10 khoảng đều nhau. Mũi tên đỏ chỉ số 74 600.', 'A number line from 70 000 to 80 000 split into 10 equal steps. The red arrow points to 74 600.');

  FIG.addGap = fig(146, column('3748', '1526', '+', '52?4'), 'Đặt tính 3 748 cộng 1 526. Kết quả ghi 5, 2, một ô trống ở hàng chục, rồi 4.', 'Column addition, 3 748 plus 1 526. The answer shows 5, 2, an empty box in the tens place, then 4.');
  FIG.mulErr = fig(146, column('2318', '4', '×', '9242'), 'Đặt tính 2 318 nhân 4. Kết quả của Phúc ghi 9 242.', 'Column multiplication, 2 318 times 4. Phuc wrote 9 242.');
  FIG.subGap = fig(146, column('90000', '36152', '−', '538?8'), 'Đặt tính 90 000 trừ 36 152. Kết quả ghi 5, 3, 8, một ô trống ở hàng chục, rồi 8.', 'Column subtraction, 90 000 minus 36 152. The answer shows 5, 3, 8, an empty box in the tens place, then 8.');

  FIG.zoo = fig(154, table([50, 200, 350], [['Buổi', 'Time'], ['Lượt khách', 'Visitors']], [[['Sáng', 'Morning'], '17 480'], [['Chiều', 'Afternoon'], '25 690']]),
    'Bảng lượt khách vườn thú: buổi sáng 17 480, buổi chiều 25 690.', 'Table of zoo visitors: morning 17 480, afternoon 25 690.');

  /* Suối dài 85, sông gồm 4 đoạn 85. */
  FIG.river = (function () {
    var s = t2(24, 32, 'Con suối', 'Stream', 'start') + box(24, 66, 85, 30, '#bae6fd', INK, 0, ' data-part="stream"') + tx(121, 88, '12 300 m', 'start');
    s += t2(24, 124, 'Con sông', 'River', 'start') + tx(364, 146, '?', 'end', RED);
    for (var i = 0; i < 4; i++) s += box(24 + i * 85, 158, 85, 30, '#93c5fd', INK, 0, ' data-part="river"');
    return fig(204, s, 'Sơ đồ đoạn thẳng: con suối dài 12 300 m. Con sông gồm 4 phần, mỗi phần bằng con suối, độ dài ghi dấu hỏi.', 'Bar diagram: the stream is 12 300 m. The river is 4 parts, each as long as the stream; its length is a question mark.');
  })();

  /* Thanh 36 200 dài 362: 1 đơn vị khung cho 100. */
  FIG.coconut = (function () {
    var s = tx(200, 34, '?', '', RED) + ln(19, 48, 381, 48) + ln(19, 48, 19, 58) + ln(381, 48, 381, 58);
    s += box(19, 66, 145, 48, '#fde68a', INK, 0, ' data-mid="cell" data-part="sold"') + tx(91.5, 97, '14 500') + box(164, 66, 217, 48, '#bbf7d0', INK, 0, ' data-mid="cell" data-part="left"') + tx(272.5, 97, '21 700');
    return fig(174, s + t2(91.5, 138, 'Đã bán', 'Sold') + t2(272.5, 138, 'Còn lại', 'Left'), 'Một thanh dài ghi dấu hỏi, gồm hai phần: đã bán 14 500 và còn lại 21 700.', 'A long bar marked with a question mark, made of two parts: sold 14 500 and left 21 700.');
  })();

  FIG.menu = fig(154, table([30, 190, 370], [['Món', 'Item'], ['Giá một cái', 'Price each']], [[['Bánh rán', 'Doughnut'], ['6 000 đồng', '6 000 dong']], [['Bánh bao', 'Steamed bun'], ['9 000 đồng', '9 000 dong']]]),
    'Bảng giá: bánh rán 6 000 đồng một cái, bánh bao 9 000 đồng một cái.', 'Price list: a doughnut is 6 000 dong, a steamed bun is 9 000 dong.');

  FIG.cards = fig(90, ['4 000', '5 000', '6 000', '7 000'].map(function (c, i) { return cell(20 + i * 92, 18, 84, 54, c, c, '#fef9c3', 8); }).join(''), 'Bốn thẻ số: 4 000, 5 000, 6 000, 7 000.', 'Four number cards: 4 000, 5 000, 6 000, 7 000.');

  FIG.pins = (function () {
    for (var i = 0, s = ''; i < 6; i++) s += cell(38 + (i % 3) * 114, 18 + Math.floor(i / 3) * 66, 96, 52, '300', '300', '#ddd6fe', 6, ' data-pack="1"');
    return fig(154, s, 'Các hộp ghim giống nhau xếp thành 2 hàng, mỗi hàng 3 hộp, mỗi hộp ghi 300.', 'Matching boxes of pins in 2 rows of 3, each box marked 300.');
  })();

  FIG.four = (function () {
    var s = '';
    [['A', '9 000 : 3 = 3 000', '9 000 ÷ 3 = 3 000'], ['B', '200 × 4 = 800'], ['C', '8 000 × 5 = 4 000'], ['D', '70 000 − 20 000 = 50 000']].forEach(function (r, i) { s += cell(20, 14 + i * 48, 44, 42, r[0], r[0], '#e0f2fe', 5) + cell(70, 14 + i * 48, 310, 42, r[1], r[2] || r[1], '#ffffff', 5); });
    return fig(214, s, 'Bốn phép tính. A: 9 000 : 3 = 3 000. B: 200 × 4 = 800. C: 8 000 × 5 = 4 000. D: 70 000 − 20 000 = 50 000.', 'Four sums. A: 9 000 ÷ 3 = 3 000. B: 200 × 4 = 800. C: 8 000 × 5 = 4 000. D: 70 000 − 20 000 = 50 000.');
  })();

  FIG.wallet = fig(136, ['20 000', '5 000', '5 000', '2 000', '2 000', '2 000'].map(function (v, i) { return note(28 + (i % 3) * 120, 16 + Math.floor(i / 3) * 58, v); }).join(''),
    'Các tờ tiền: một tờ 20 000 đồng, hai tờ 5 000 đồng, ba tờ 2 000 đồng.', 'Notes: one 20 000 dong, two 5 000 dong and three 2 000 dong.');

  FIG.swap = fig(160, note(148, 16, '50 000') + tx(200, 86, '=') + note(20, 96, '20 000') + tx(136, 126, '+') + note(148, 96, '20 000') + tx(264, 126, '+') + note(276, 96, '?'),
    'Một tờ 50 000 đồng đổi thành ba tờ: 20 000 đồng, 20 000 đồng và một tờ ghi dấu hỏi.', 'One 50 000 dong note swapped for three notes: 20 000 dong, 20 000 dong and one marked with a question mark.');

  FIG.sandals = fig(186, t2(110, 34, 'Đôi dép', 'Sandals') + cell(36, 96, 148, 50, '42 000 đồng', '42 000 dong', '#fef3c7', 12) + t2(290, 34, 'Con đưa', 'You pay') + note(238, 70, '50 000') + note(238, 124, '50 000'),
    'Đôi dép ghi giá 42 000 đồng. Bên cạnh là hai tờ 50 000 đồng.', 'Sandals priced at 42 000 dong. Next to them are two 50 000 dong notes.');

  function num(k) { return String(k || 12); }
  FIG.clock = fig(236, clock(200, 118, 104, num, 2, 35, 'O'), 'Đồng hồ kim. Kim ngắn nằm giữa số 2 và số 3. Kim dài chỉ số 7.', 'A clock. The short hand is between 2 and 3. The long hand points to 7.');

  FIG.clocks = (function () {
    var names = function (k) { return k % 3 ? '' : num(k); }, s = '';
    [['A', 4, 40], ['B', 6, 40], ['C', 8, 20], ['D', 5, 40]].forEach(function (c, i) { var x = 118 + (i % 2) * 190, y = 88 + Math.floor(i / 2) * 164; s += clock(x, y, 74, names, c[1], c[2], c[0]) + tx(x - 86, y - 58, c[0], '', BLUE); });
    return fig(342, s, 'Bốn đồng hồ kim A, B, C, D. Kim dài ở A, B, D chỉ số 8, ở C chỉ số 4. Kim ngắn ở A giữa 4 và 5, ở B giữa 6 và 7, ở C giữa 8 và 9, ở D giữa 5 và 6.',
      'Four clocks A, B, C, D. The long hand points to 8 on A, B and D, and to 4 on C. The short hand is between 4 and 5 on A, 6 and 7 on B, 8 and 9 on C, 5 and 6 on D.');
  })();

  /* Từ 7 giờ đến 8 giờ 30, 4 đơn vị khung cho 1 phút. */
  FIG.swim = (function () {
    var x = function (m) { return 20 + m * 4; }, y = 96, s = box(x(20), y - 9, 45 * 4, 18, '#fde68a', '#b45309', 0, ' data-part="span"') + ln(x(0), y, x(90), y, INK, 3), i;
    for (i = 0; i <= 90; i += 5) s += ln(x(i), y - (i % 60 ? 7 : 13), x(i), y + (i % 60 ? 7 : 13), INK, i % 60 ? 2 : 4, ' data-min="' + i + '"');
    s += t2(x(20), 38, 'Bắt đầu', 'Start') + t2(x(65), 38, 'Kết thúc', 'End') + sw(x(0) - 4, y + 38, '7 giờ', '7:00', 'start') + sw(x(60), y + 38, '8 giờ', '8:00');
    return fig(154, s, 'Tia thời gian từ 7 giờ, mỗi khoảng là 5 phút, có mốc 8 giờ. Chỗ bắt đầu cách mốc 7 giờ 4 khoảng, chỗ kết thúc qua mốc 8 giờ 1 khoảng.', 'A timeline starting at 7:00 in steps of 5 minutes, with 8:00 marked. The start is 4 steps after 7:00 and the end is 1 step after 8:00.');
  })();

  /* 44 đơn vị khung cho 1 cm. */
  FIG.nail = (function () {
    var x = 24, u = 44, L = 6.8 * u, s = poly([[x, 28], [x + 7, 28], [x + 7, 39], [x + L - 16, 39], [x + L, 44], [x + L - 16, 49], [x + 7, 49], [x + 7, 60], [x, 60]], '#94a3b8', ' data-part="nail"');
    return fig(140, s + ruler(x, 68, u, 8, true), 'Một chiếc đinh nằm dọc theo thước có vạch xăng-ti-mét và mi-li-mét. Đầu đinh ở vạch 0.', 'A nail lies along a ruler with centimetre and millimetre marks. One end is at 0.');
  })();

  FIG.jugs = (function () {
    var s = box(40, 26, 96, 124, '#ffffff', INK, 8) + box(41, 46, 94, 103, '#bae6fd', '#bae6fd', 6) + tx(88, 106, '2 l');
    for (var i = 0; i < 3; i++) s += poly([[166 + i * 74, 82], [230 + i * 74, 82], [224 + i * 74, 150], [172 + i * 74, 150]], '#e0f2fe', ' data-part="cup"') + tx(198 + i * 74, 122, '300');
    return fig(170, s + tx(272, 66, 'ml'), 'Một bình ghi 2 l và ba cái cốc, mỗi cốc ghi 300 ml.', 'A jug marked 2 l and three cups, each marked 300 ml.');
  })();

  /* Ca đong 1 000 ml cao 200: 0,2 đơn vị khung cho 1 ml. */
  FIG.beaker = (function () {
    var y = function (v) { return 226 - v * 0.2; }, s = box(130, y(700), 130, 140, '#7dd3fc', '#7dd3fc', 0, ' data-part="water"') + '<path d="M130 14 V226 H260 V14" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>', v;
    for (v = 100; v <= 1000; v += 100) s += ln(130, y(v), v % 500 ? 154 : 172, y(v), INK, 3, ' data-ml="' + v + '"');
    return fig(244, s + tx(118, y(500) + 7, '500', 'end') + tx(118, y(1000) + 7, '1 000', 'end') + tx(278, y(1000) + 7, 'ml', 'start'), 'Ca đong có 10 vạch cách đều, ghi số 500 ở vạch thứ năm và 1 000 ở vạch trên cùng, đơn vị ml. Mặt nước cao hơn vạch 500 hai vạch.',
      'A measuring jug with 10 evenly spaced marks, 500 at the fifth mark and 1 000 at the top, in ml. The water is two marks above 500.');
  })();

  /* 28 đơn vị khung cho 1 cm. */
  FIG.rect = fig(182, box(46, 44, 308, 112, '#dcfce7', INK, 0, ' data-part="rect"') + tx(200, 33, '11 cm') + tx(58, 107, '4 cm', 'start'),
    'Hình chữ nhật dài 11 cm, rộng 4 cm.', 'A rectangle 11 cm long and 4 cm wide.');

  /* Lưới 7 × 4 ô, mỗi ô 38. Vết mực che 8 ô. */
  FIG.ink = (function () {
    var u = 38, x = 67, y = 18, s = '', i, j;
    for (j = 0; j < 4; j++) for (i = 0; i < 7; i++) s += box(x + i * u, y + j * u, u, u, '#fef9c3', INK, 0, ' data-sq="1"');
    return fig(188, s + box(x + 2 * u, y + u, 4 * u, 2 * u, '#1e3a8a', '#1e3a8a', 16, ' data-part="blot"'), 'Hình chữ nhật kẻ ô vuông, 4 hàng, mỗi hàng 7 ô. Một vết mực che kín mấy ô ở bên trong.', 'A rectangle ruled into squares, 4 rows of 7. An ink blot hides some squares inside.');
  })();

  /* 32 đơn vị khung cho 1 cm. */
  FIG.segment = (function () {
    var x = 24, u = 32, s = ln(x + 3 * u, 48, x + 10 * u, 48, BLUE, 5, ' data-part="seg"') + ln(x + 3 * u, 48, x + 3 * u, 66, LINE, 2) + ln(x + 10 * u, 48, x + 10 * u, 66, LINE, 2);
    return fig(140, s + dot(x + 3 * u, 48, 5, BLUE) + dot(x + 10 * u, 48, 5, BLUE) + tx(x + 3 * u, 32, 'A') + tx(x + 10 * u, 32, 'B') + ruler(x, 68, u, 11), 'Đoạn thẳng AB đặt trên thước. A ở vạch 3, B ở vạch 10.', 'Segment AB on a ruler. A is at mark 3 and B is at mark 10.');
  })();

  FIG.circle = (function () {
    var cx = 200, cy = 128, R = 92, at = function (m, r) { return dial(cx, cy, r || R, m); }, s = dot(cx, cy, R, '#e0f2fe', ' data-part="circle"'), C = at(48), D = at(18), E = at(3), M = at(22), N = at(38);
    s += ln(C[0], C[1], D[0], D[1], BLUE, 4, ' data-seg="CD"') + ln(cx, cy, E[0], E[1], RED, 4, ' data-seg="OE"') + ln(M[0], M[1], N[0], N[1], '#15803d', 4, ' data-seg="MN"');
    [['C', 48], ['D', 18], ['E', 3], ['M', 22], ['N', 38]].forEach(function (p) { var a = at(p[1]), b = at(p[1], R + 18); s += dot(a[0], a[1], 4, INK) + tx(b[0], b[1] + 7, p[0]); });
    return fig(256, s + dot(cx, cy, 4, INK) + tx(cx - 6, cy + 28, 'O'), 'Đường tròn tâm O có ba đoạn thẳng: CD đi qua O, OE nối tâm với một điểm trên đường tròn, MN nối hai điểm trên đường tròn mà không đi qua O.', 'A circle with centre O and three segments: CD passes through O, OE joins the centre to a point on the circle, MN joins two points on the circle and does not pass through O.');
  })();

  /* Hộp vuông cạnh 180: 10 đơn vị khung cho 1 cm. */
  FIG.plate = fig(230, box(110, 34, 180, 180, '#fef3c7', INK, 0, ' data-part="box"') + dot(200, 124, 90, '#ffffff', ' data-part="plate"') + dot(200, 124, 3, INK) + tx(200, 25, '18 cm'),
    'Nhìn từ trên xuống: chiếc đĩa tròn nằm trong hộp vuông cạnh 18 cm và chạm cả bốn cạnh hộp.', 'Seen from above: a round plate in a square box with 18 cm sides, touching all four sides.');

  FIG.tiles = (function () {
    var u = 48, x = 128, y = 14, s = '', i, j, X, Y, half = { '0,0': [[1, 0], [1, 1], [0, 1]], '2,0': [[0, 0], [1, 1], [0, 1]], '0,2': [[0, 0], [1, 0], [1, 1]], '2,2': [[0, 0], [1, 0], [0, 1]] };
    for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) {
      X = x + i * u; Y = y + j * u; s += '<rect x="' + X + '" y="' + Y + '" width="' + u + '" height="' + u + '" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += half[i + ',' + j] ? poly(half[i + ',' + j].map(function (p) { return [X + p[0] * u, Y + p[1] * u]; }), '#fdba74', ' data-tile="half"') : box(X, Y, u, u, '#86efac', INK, 0, ' data-tile="full"');
    }
    return fig(172, s, 'Hình ghép trên lưới 3 hàng 3 cột: bốn góc là bốn tam giác, mỗi tam giác bằng nửa ô, các ô còn lại là ô vuông đầy.', 'A shape on a 3 by 3 grid: the four corners are triangles, each half a square, and the other squares are full.');
  })();

  /* 30 đơn vị khung cho 1 cm. */
  FIG.strips = (function () {
    for (var i = 0, s = ''; i < 3; i++) s += box(150, 44 + i * 74, 180, 60, ['#fde68a', '#bae6fd', '#bbf7d0'][i], INK, 0, ' data-part="strip"');
    return fig(264, s + tx(240, 33, '6 cm') + tx(138, 81, '2 cm', 'end'), 'Ba hình chữ nhật bằng nhau, mỗi hình dài 6 cm, rộng 2 cm, đặt rời nhau.', 'Three equal rectangles, each 6 cm long and 2 cm wide, placed apart.');
  })();

  FIG.library = fig(196, table([20, 200, 290, 380], [['Loại sách', 'Books'], ['3A', '3A'], ['3B', '3B']], [[['Truyện tranh', 'Comics'], '14', '9'], [['Cổ tích', 'Fairy tales'], '8', '12'], [['Khoa học', 'Science'], '5', '6']]),
    'Bảng số quyển sách đã mượn. Truyện tranh: 3A 14, 3B 9. Cổ tích: 3A 8, 3B 12. Khoa học: 3A 5, 3B 6.', 'Table of books borrowed. Comics: 3A 14, 3B 9. Fairy tales: 3A 8, 3B 12. Science: 3A 5, 3B 6.');

  FIG.flowers = fig(238, table([20, 170, 260, 380], [['Chậu hoa', 'Flower pots'], ['Có', 'Had'], ['Đã bán', 'Sold']], [[['Hoa cúc', 'Daisy'], '15', '9'], [['Hoa hồng', 'Rose'], '12', '12'], [['Hoa lan', 'Orchid'], '8', '7'], [['Hoa giấy', 'Paper flower'], '20', '16']]),
    'Bảng số chậu hoa có và đã bán. Hoa cúc: có 15, đã bán 9. Hoa hồng: có 12, đã bán 12. Hoa lan: có 8, đã bán 7. Hoa giấy: có 20, đã bán 16.', 'Table of flower pots the shop had and sold. Daisy: had 15, sold 9. Rose: had 12, sold 12. Orchid: had 8, sold 7. Paper flower: had 20, sold 16.');

  FIG.draw = fig(110, ['12', '14', '17', '19'].map(function (c, i) { return cell(60 + i * 74, 16, 58, 78, c, c, '#fef9c3', 8); }).join(''), 'Bốn thẻ số: 12, 14, 17, 19.', 'Four number cards: 12, 14, 17, 19.');

  FIG.bags = (function () {
    var C = { V: ['V', 'Y', '#fde047'], D: ['Đ', 'R', '#fca5a5'], X: ['X', 'B', '#93c5fd'] }, s = '';
    [['A', 'VVVV'], ['B', 'DDVDD'], ['C', 'DXDXD'], ['D', 'XXXXX']].forEach(function (b, k) {
      var x = 20 + (k % 2) * 186, y = 14 + Math.floor(k / 2) * 110;
      s += box(x, y, 174, 98, '#f1f5f9', LINE, 14) + tx(x + 20, y + 28, b[0], '', BLUE);
      b[1].split('').forEach(function (c, i) { var cx = x + 62 + (i % 3) * 40, cy = y + 28 + Math.floor(i / 3) * 42; s += dot(cx, cy, 17, C[c][2], ' data-ball="' + b[0] + c + '"') + sw(cx, cy + 7, C[c][0], C[c][1]); });
    });
    return fig(234, s, 'Bốn túi bi (V: vàng, Đ: đỏ, X: xanh). Túi A có 4 bi vàng. Túi B có 4 bi đỏ và 1 bi vàng. Túi C có 3 bi đỏ và 2 bi xanh. Túi D có 5 bi xanh.', 'Four bags of marbles (Y: yellow, R: red, B: blue). Bag A has 4 yellow. Bag B has 4 red and 1 yellow. Bag C has 3 red and 2 blue. Bag D has 5 blue.');
  })();

  function roman(k) { return ROMAN[k]; }
  FIG.roman = fig(236, clock(200, 118, 104, roman, 5, 10, 'O'), 'Đồng hồ số La Mã. Kim ngắn vừa qua số V. Kim dài chỉ số II.', 'A clock with Roman numerals. The short hand is just past V. The long hand points to II.');
  FIG.romanMin = fig(236, clock(200, 118, 104, roman, null, 15, 'O'), 'Mặt đồng hồ số La Mã chỉ vẽ kim dài, đang chỉ số III.', 'A clock face with Roman numerals showing only the long hand, pointing to III.');

  KL.toan3BoSungDrills = [
    /* ================= Bộ 1 ================= */
    { id: 'toan3-bs-so-den-100000', title: { vi: 'Toán 3 · Số đến 100 000, so sánh và làm tròn', en: 'Maths 3 · Numbers to 100 000, comparing and rounding' }, goal: GOAL,
      levels: [
        lv('n4-read', 'Đọc, viết số có bốn chữ số', 'Reading and writing four-digit numbers'),
        lv('n4-compare', 'So sánh số có bốn chữ số', 'Comparing four-digit numbers'),
        lv('n4-round', 'Làm tròn đến hàng chục, hàng trăm', 'Rounding to tens and hundreds'),
        lv('n5-read', 'Đọc, viết số có năm chữ số', 'Reading and writing five-digit numbers'),
        lv('n5-compare', 'So sánh số có năm chữ số', 'Comparing five-digit numbers'),
        lv('n5-round', 'Làm tròn đến hàng nghìn, chục nghìn', 'Rounding to thousands and ten thousands')],
      questions: [
        q('n4-read-de1', 'explain', 'm3-numbers-10000', 1, 'Số trong bảng đọc là gì?', 'How do you read the number in the table?',
          [
            o('sáu nghìn không trăm tám mươi tư', 'six thousand and eighty-four', 'Hàng trăm ghi 0 nên đọc là “không trăm”.', 'The hundreds digit is 0, so there are no hundreds to say.'),
            o('sáu nghìn tám trăm linh tư', 'six thousand, eight hundred and four', 'Số này có 8 ở hàng trăm. Con nhìn lại chữ số 8 đứng ở cột nào.', 'That number has 8 hundreds. Look at which column the 8 is in.'), // lỗi: đọc 8 chục thành 8 trăm
            o('sáu trăm tám mươi tư', 'six hundred and eighty-four', 'Cách này bỏ quên chữ số 0. Chữ số 6 đứng ở cột nào?', 'This skips the 0. Which column is the 6 in?'), // lỗi: bỏ chữ số 0
            o('sáu nghìn không trăm bốn mươi tám', 'six thousand and forty-eight', 'Cách này đổi chỗ hàng chục và hàng đơn vị. Con đọc từ trái sang phải.', 'This swaps the tens and the ones. Read from left to right.')], // lỗi: đổi chỗ chục và đơn vị
          'Đọc từ hàng nghìn sang phải: 6 nghìn, 0 trăm, 8 chục, 4 đơn vị. Hàng trăm là 0 vẫn đọc “không trăm”.', 'Read from the thousands to the right: 6 thousands, 0 hundreds, 8 tens, 4 ones.', FIG.places),
        q('n4-read-de2', 'find-error', 'm3-numbers-10000', 3, 'Vân viết 4 702 = 4 000 + 70 + 2. Vân sai ở đâu?', 'Van writes 4 702 = 4 000 + 70 + 2. Where is the mistake?',
          [
            o('Chữ số 7 phải là 700', 'The 7 should be 700', 'Chữ số 7 đứng ở hàng trăm nên có giá trị là 7 trăm.', 'The 7 is in the hundreds place, so it is worth 7 hundreds.'),
            o('Chữ số 2 phải là 20', 'The 2 should be 20', 'Chữ số 2 đứng cuối, ở hàng đơn vị. Phần này Vân viết đúng.', 'The 2 is last, in the ones place. Van has that part right.'), // lỗi: nhầm hàng đơn vị thành chục
            o('Chữ số 4 phải là 400', 'The 4 should be 400', 'Số có bốn chữ số thì chữ số đầu ở hàng nghìn. Phần này Vân viết đúng.', 'In a four-digit number the first digit is thousands. Van has that part right.'), // lỗi: nhầm hàng nghìn thành trăm
            o('Vân không sai ở đâu cả', 'There is no mistake', 'Con thử cộng lại 4 000 + 70 + 2 xem có ra 4 702 không.', 'Add 4 000 + 70 + 2 again. Do you get 4 702?')], // lỗi: không thử lại
          '4 702 có 4 nghìn, 7 trăm, 0 chục, 2 đơn vị, nên 4 702 = 4 000 + 700 + 2.', '4 702 has 4 thousands, 7 hundreds, 0 tens and 2 ones, so 4 702 = 4 000 + 700 + 2.'),
        q('n4-compare-de1', 'explain', 'm3-numbers-10000', 2, 'Bốn bạn đếm hạt đỗ. Bạn nào đếm được nhiều hạt nhất?', 'Four children count beans. Who has the most?',
          [
            n('Chi', 'Bốn số cùng hàng nghìn, nên so hàng trăm: 7 là lớn nhất.', 'All four have the same thousands digit, so compare hundreds: 7 is the largest.'),
            n('An', 'Số của An có 2 trăm. Con tìm xem có số nào nhiều trăm hơn không.', 'An has 2 hundreds. Does any number have more hundreds?'), // lỗi: chọn số đầu bảng, so hàng chục trước
            o('Bình', 'Binh', 'Chữ số 7 của Bình ở hàng đơn vị. Con so hàng trăm trước.', 'The 7 is in the ones place here. Compare the hundreds first.'), // lỗi: thấy chữ số 7
            o('Dũng', 'Dung', 'Số của Dũng có 0 trăm. Chữ số 7 ở đây chỉ là 7 chục.', 'This number has 0 hundreds. The 7 here is only 7 tens.')], // lỗi: nhìn chữ số 7 ở hàng chục
          'Hàng nghìn đều là 5 nên so hàng trăm: 7 > 2 > 0. Số 5 720 lớn nhất.', 'The thousands are all 5, so compare hundreds: 7 > 2 > 0. The largest is 5 720.', FIG.beans),
        q('n4-compare-de2', 'what-if', 'm3-numbers-10000', 0, 'Ô trống điền chữ số nào thì số trong hình lớn hơn 7 640?', 'Which digit in the empty box makes the number greater than 7 640?',
          [
            n('7', 'Hàng nghìn bằng nhau, hàng trăm 7 lớn hơn 6.', 'The thousands are equal, and 7 hundreds is more than 6 hundreds.'),
            n('6', 'Điền số này thì hai số bằng nhau, chưa lớn hơn.', 'With this digit the two numbers are equal, not greater.'), // lỗi: coi bằng là lớn hơn
            n('5', 'Điền số này thì hàng trăm là 5, bé hơn 6. Con cần hàng trăm lớn hơn.', 'With this digit there are 5 hundreds, fewer than 6. You need more hundreds.'), // lỗi: so ngược
            n('0', 'Điền số này thì không có trăm nào. Con so với 6 trăm xem.', 'With this digit there are no hundreds. Compare that with 6 hundreds.')], // lỗi: ô trống coi là 0
          'Hàng nghìn đều là 7. Muốn lớn hơn 7 640 thì hàng trăm phải lớn hơn 6: 7 740 > 7 640.', 'Both have 7 thousands. To be greater than 7 640 it needs more than 6 hundreds: 7 740 > 7 640.', FIG.blank),
        q('n4-round-de1', 'compute', 'm3-numbers-10000', 1, 'Mũi tên chỉ số 8 130. Làm tròn số này đến hàng trăm được số nào?', 'The arrow points to 8 130. What is it rounded to the nearest hundred?',
          [
            n('8 100', 'Hàng chục là 3, bé hơn 5, nên làm tròn xuống.', 'The tens digit is 3, less than 5, so round down.'),
            n('8 200', 'Con nhìn tia số xem mũi tên gần đầu nào hơn.', 'Look at the number line. Which end is the arrow closer to?'), // lỗi: luôn làm tròn lên
            n('8 000', 'Số này là làm tròn đến hàng nghìn. Con đọc lại đề hỏi hàng nào.', 'That is rounding to the nearest thousand. Check which place is asked for.'), // lỗi: nhầm hàng
            n('8 130', 'Số này chưa phải số tròn trăm. Hai chữ số cuối phải là 0.', 'This is not a whole number of hundreds yet. The last two digits must be 0.')], // lỗi: giữ nguyên vì đã tròn chục
          'Làm tròn đến hàng trăm thì nhìn chữ số hàng chục. Số 3 bé hơn 5 nên 8 130 làm tròn xuống 8 100.', 'To round to hundreds, look at the tens digit. 3 is less than 5, so 8 130 rounds down to 8 100.', FIG.line100),
        q('n4-round-de2', 'what-if', 'm3-numbers-10000', 2, 'Một số làm tròn đến hàng chục được 5 680. Số đó có thể là số nào?', 'A number rounds to 5 680 to the nearest ten. Which number could it be?',
          [
            n('5 676', 'Hàng đơn vị là 6 nên làm tròn lên thành 5 680.', 'The ones digit is 6, so it rounds up to 5 680.'),
            n('5 686', 'Hàng đơn vị là 6 nên số này làm tròn lên, thành 5 690.', 'The ones digit is 6, so this one rounds up to 5 690.'), // lỗi: chỉ thay chữ số cuối bằng 0
            n('5 674', 'Hàng đơn vị là 4 nên số này làm tròn xuống, thành 5 670.', 'The ones digit is 4, so this one rounds down to 5 670.'), // lỗi: luôn làm tròn lên
            n('5 608', 'Số này gần 5 610. Con xem lại chữ số 8 đứng ở hàng nào.', 'This one is close to 5 610. Check which place the 8 is in.')], // lỗi: nhầm hàng của chữ số 8
          'Làm tròn đến hàng chục thì nhìn hàng đơn vị. 5 676 có 6 đơn vị nên làm tròn lên 5 680.', 'To round to tens, look at the ones digit. 5 676 has 6 ones, so it rounds up to 5 680.'),
        q('n5-read-de1', 'real-world', 'm3-numbers-100000', 3, 'Số trên công tơ điện đọc là gì?', 'How do you read the number on the meter?',
          [
            o('hai mươi bảy nghìn không trăm sáu mươi ba', 'twenty-seven thousand and sixty-three', 'Đọc phần nghìn trước, rồi đọc ba chữ số còn lại, kể cả “không trăm”.', 'Read the thousands first, then the last three digits.'),
            o('hai mươi bảy nghìn sáu trăm linh ba', 'twenty-seven thousand, six hundred and three', 'Cách này đọc 6 ở hàng trăm. Con xem số 0 và số 6, số nào đứng trước.', 'This puts the 6 in the hundreds. Which comes first, the 0 or the 6?'), // lỗi: đổi chỗ 0 và 6
            o('hai nghìn bảy trăm sáu mươi ba', 'two thousand, seven hundred and sixty-three', 'Cách này bỏ quên số 0 nên chỉ còn bốn chữ số. Con đếm lại số ô.', 'This skips the 0, leaving only four digits. Count the boxes again.'), // lỗi: bỏ chữ số 0
            o('hai mươi nghìn bảy trăm sáu mươi ba', 'twenty thousand, seven hundred and sixty-three', 'Cách này đọc 7 ở hàng trăm. Con đếm hàng từ phải sang trái.', 'This puts the 7 in the hundreds. Count the places from right to left.')], // lỗi: đổi chỗ 7 và 0
          'Số 27 063 có 27 nghìn, 0 trăm, 6 chục, 3 đơn vị. Hàng trăm là 0 vẫn đọc “không trăm”.', '27 063 has 27 thousands, 0 hundreds, 6 tens and 3 ones.', FIG.meter),
        q('n5-read-de2', 'explain', 'm3-numbers-100000', 0, 'Số nào có chữ số 4 mang giá trị 4 000?', 'In which number is the 4 worth 4 000?',
          [
            n('54 129', 'Chữ số 4 đứng ở hàng nghìn nên có giá trị 4 000.', 'The 4 is in the thousands place, so it is worth 4 000.'),
            n('45 129', 'Ở số này, chữ số 4 đứng ở hàng chục nghìn nên có giá trị 40 000.', 'Here the 4 is in the ten thousands place, so it is worth 40 000.'), // lỗi: thấy 4 đứng đầu
            n('51 429', 'Ở số này, chữ số 4 đứng ở hàng trăm nên có giá trị 400.', 'Here the 4 is in the hundreds place, so it is worth 400.'), // lỗi: nhầm trăm với nghìn
            n('51 942', 'Ở số này, chữ số 4 đứng ở hàng chục nên có giá trị 40.', 'Here the 4 is in the tens place, so it is worth 40.')], // lỗi: chỉ tìm thấy chữ số 4
          'Đếm hàng từ phải sang: đơn vị, chục, trăm, nghìn. Chữ số 4 của 54 129 ở hàng nghìn.', 'Count places from the right: ones, tens, hundreds, thousands. The 4 in 54 129 is in the thousands.'),
        q('n5-compare-de1', 'real-world', 'm3-numbers-100000', 3, 'Bảng ghi số cá thả ở bốn hồ (giả sử). Hồ nào có ít cá nhất?', 'The table shows made-up numbers of fish in four ponds. Which pond has the fewest?',
          [
            o('Hồ D', 'Pond D', 'Số cá hồ D chỉ có bốn chữ số nên bé nhất.', 'Pond D has only a four-digit number, so it is the smallest.'),
            o('Hồ A', 'Pond A', 'Hồ này có 36 nghìn con. Con đếm số chữ số của từng số xem.', 'This pond has 36 thousand. Count the digits in each number.'), // lỗi: chọn số đầu bảng
            o('Hồ B', 'Pond B', 'Hồ này có 39 nghìn con, đông nhất bảng. Đề hỏi hồ ít nhất.', 'This pond has 39 thousand, the most in the table. You need the fewest.'), // lỗi: đọc ngược câu hỏi
            o('Hồ C', 'Pond C', 'Số này bé nhất trong các số có năm chữ số. Còn số nào ít chữ số hơn không?', 'This is the smallest five-digit number. Is there one with fewer digits?')], // lỗi: thấy 9 ở đầu nên coi 9 965 là lớn
          'Số ít chữ số hơn thì bé hơn. 9 965 có bốn chữ số, ba số kia có năm chữ số.', 'A number with fewer digits is smaller. 9 965 has four digits; the others have five.', FIG.ponds),
        q('n5-compare-de2', 'find-error', 'm3-numbers-100000', 1, 'Hiền xếp từ bé đến lớn: 62 380; 62 830; 62 308. Hiền sai ở đâu?', 'Hien orders from smallest to largest: 62 380; 62 830; 62 308. What is wrong?',
          [
            o('Số 62 308 phải đứng đầu', '62 308 should come first', 'So 62 308 với 62 380: hàng chục 0 < 8, nên 62 308 bé nhất.', 'Compare 62 308 and 62 380: in the tens, 0 < 8, so 62 308 is the smallest.'),
            o('Số 62 830 phải đứng đầu', '62 830 should come first', 'Số này có 8 trăm, nhiều trăm nhất. Xếp từ bé đến lớn thì số bé nhất đứng đầu.', 'This has 8 hundreds, the most. Going up, the smallest comes first.'), // lỗi: xếp ngược
            o('Số 62 380 phải đứng cuối', '62 380 should come last', 'Số đứng cuối là số lớn nhất. Con so hàng trăm: 3 với 8.', 'The last number is the largest. Compare the hundreds: 3 and 8.'), // lỗi: so hàng chục trước
            o('Hiền không xếp sai số nào', 'Nothing is wrong', 'Con so hai số cuối của Hiền: hàng trăm là 8 và 3. Số nào lớn hơn?', 'Compare the last two numbers: the hundreds are 8 and 3. Which is larger?')], // lỗi: không so lại
          'Ba số cùng 62 nghìn, nên so hàng trăm rồi hàng chục: 62 308 < 62 380 < 62 830.', 'All three have 62 thousands, so compare hundreds, then tens: 62 308 < 62 380 < 62 830.'),
        q('n5-round-de1', 'compute', 'm3-numbers-100000', 0, 'Mũi tên chỉ số 74 600. Làm tròn số này đến hàng chục nghìn được số nào?', 'The arrow points to 74 600. What is it rounded to the nearest ten thousand?',
          [
            n('70 000', 'Hàng nghìn là 4, bé hơn 5, nên làm tròn xuống.', 'The thousands digit is 4, less than 5, so round down.'),
            n('80 000', 'Con nhìn chữ số hàng nghìn, không nhìn chữ số hàng trăm. Mũi tên gần đầu nào hơn?', 'Look at the thousands digit, not the hundreds. Which end is the arrow closer to?'), // lỗi: nhìn chữ số 6 hàng trăm
            n('75 000', 'Số này là làm tròn đến hàng nghìn. Con đọc lại đề hỏi hàng nào.', 'That is rounding to the nearest thousand. Check which place is asked for.'), // lỗi: nhầm hàng
            n('74 000', 'Cách này chỉ thay ba chữ số cuối bằng 0. Số cần tìm phải tròn chục nghìn.', 'This only turns the last three digits into 0. You need a whole number of ten thousands.')], // lỗi: thay chữ số cuối bằng 0
          'Làm tròn đến hàng chục nghìn thì nhìn chữ số hàng nghìn. Số 4 bé hơn 5 nên được 70 000.', 'To round to ten thousands, look at the thousands digit. 4 is less than 5, so you get 70 000.', FIG.line10000),
        q('n5-round-de2', 'real-world', 'm3-numbers-100000', 2, 'Hội sách có 45 289 lượt khách (giả sử). Bản tin ghi “khoảng 45 000”. Bản tin làm tròn đến hàng nào?', 'A book fair has 45 289 visits (made-up). The news says “about 45 000”. Which place did they round to?',
          [
            o('Hàng nghìn', 'Thousands', 'Hàng trăm là 2, bé hơn 5, nên làm tròn xuống 45 000.', 'The hundreds digit is 2, less than 5, so it rounds down to 45 000.'),
            o('Hàng chục nghìn', 'Ten thousands', 'Làm tròn đến hàng này thì được 50 000, vì chữ số đứng sau số 4 là 5, phải làm tròn lên.', 'Rounding to this place gives 50 000, because the digit after the 4 is 5, so it rounds up.'), // lỗi: đếm nhầm hàng
            o('Hàng trăm', 'Hundreds', 'Làm tròn đến hàng này thì được 45 300. Con so với số trong bản tin.', 'Rounding to this place gives 45 300. Compare that with the news.'), // lỗi: nhầm hàng trăm
            o('Hàng chục', 'Tens', 'Làm tròn đến hàng này thì được 45 290. Con so với số trong bản tin.', 'Rounding to this place gives 45 290. Compare that with the news.')], // lỗi: nhầm hàng chục
          'Số 45 000 là số tròn nghìn gần 45 289 nhất, nên bản tin làm tròn đến hàng nghìn.', '45 000 is the closest whole thousand to 45 289, so they rounded to thousands.')
      ]
    },
    /* ================= Bộ 2 ================= */
    { id: 'toan3-bs-dat-tinh', title: { vi: 'Toán 3 · Đặt tính cộng, trừ, nhân, chia', en: 'Maths 3 · Written adding, subtracting, multiplying and dividing' }, goal: GOAL,
      levels: [
        lv('o4-addsub', 'Cộng, trừ trong phạm vi 10 000', 'Adding and subtracting within 10 000'),
        lv('o4-muldiv', 'Nhân, chia số có bốn chữ số', 'Multiplying and dividing four-digit numbers'),
        lv('o5-add', 'Cộng trong phạm vi 100 000', 'Adding within 100 000'),
        lv('o5-sub', 'Trừ trong phạm vi 100 000', 'Subtracting within 100 000'),
        lv('m5-mul', 'Nhân số có năm chữ số', 'Multiplying five-digit numbers'),
        lv('m5-div', 'Chia số có năm chữ số', 'Dividing five-digit numbers')],
      questions: [
        q('o4-addsub-de1', 'compute', 'm3-ops-10000', 2, 'Trong phép cộng ở hình, ô trống là chữ số nào?', 'Which digit goes in the empty box of this addition?',
          [
            n('7', 'Hàng chục: 4 + 2 = 6, thêm 1 nhớ từ hàng đơn vị.', 'Tens: 4 + 2 = 6, plus the 1 carried from the ones.'),
            n('6', 'Số này mới là 4 + 2. Con xem hàng đơn vị có nhớ sang không.', 'This is only 4 + 2. Check whether the ones carry over.'), // lỗi: quên nhớ
            n('8', 'Hàng đơn vị là 8 + 6 = 14. Từ 14 con nhớ sang mấy?', 'The ones are 8 + 6 = 14. How much do you carry from 14?'), // lỗi: nhớ 2
            n('2', 'Số này là 4 − 2. Con nhìn lại dấu của phép tính.', 'This is 4 − 2. Look at the sign again.')], // lỗi: trừ thay vì cộng
          'Hàng đơn vị: 8 + 6 = 14, viết 4, nhớ 1. Hàng chục: 4 + 2 + 1 = 7. Tổng là 5 274.', 'Ones: 8 + 6 = 14, write 4, carry 1. Tens: 4 + 2 + 1 = 7. The total is 5 274.', FIG.addGap),
        q('o4-addsub-de2', 'real-world', 'm3-ops-10000', 1, 'Lễ hội có 6 005 quả bóng bay (giả sử), đã tặng 2 478 quả. Còn lại bao nhiêu quả?', 'A festival has 6 005 balloons (made-up) and gives away 2 478. How many are left?',
          [
            o('3 527 quả', '3 527 balloons', 'Thử lại: 3 527 + 2 478 = 6 005.', 'Check: 3 527 + 2 478 = 6 005.'),
            o('4 473 quả', '4 473 balloons', 'Cách này lấy số lớn trừ số bé ở từng hàng. 5 không trừ được 8 thì lấy 15 − 8, nhớ 1.', 'This takes the smaller digit from the larger each time. 5 is less than 8, so do 15 − 8 and carry 1.'), // lỗi: lấy số dưới trừ số trên
            o('4 637 quả', '4 637 balloons', 'Cách này lấy thêm 10 nhưng quên nhớ 1 sang hàng bên trái.', 'This adds the 10 but forgets to carry 1 to the left.'), // lỗi: quên nhớ
            o('8 483 quả', '8 483 balloons', 'Số này nhiều hơn lúc đầu. Tặng đi rồi thì số bóng phải ít đi.', 'This is more than at the start. Giving some away leaves fewer.')], // lỗi: cộng thay vì trừ
          'Tặng đi thì làm phép trừ: 6 005 − 2 478 = 3 527 (quả).', 'Giving away means subtracting: 6 005 − 2 478 = 3 527 balloons.'),
        q('o4-muldiv-de1', 'find-error', 'm3-ops-10000', 0, 'Phúc nhân như hình. Phúc sai ở đâu?', 'Phuc multiplies as shown. Where is the mistake?',
          [
            o('Hàng chục quên cộng 3 đã nhớ', 'The carried 3 was not added to the tens', '4 × 8 = 32, viết 2, nhớ 3. Hàng chục là 4 × 1 = 4, thêm 3.', '4 × 8 = 32, write 2, carry 3. The tens are 4 × 1 = 4, plus 3.'),
            o('Hàng đơn vị phải viết cả 32', 'The ones should show the whole 32', 'Mỗi hàng chỉ viết một chữ số. Phần 3 chục phải nhớ sang bên trái.', 'Each place holds one digit. The 3 tens must be carried to the left.'), // lỗi: viết cả tích
            o('Hàng nghìn không được cộng 1', 'The thousands should not get the extra 1', 'Hàng trăm là 4 × 3 = 12 nên phải nhớ 1. Hàng nghìn Phúc làm đúng.', 'The hundreds are 4 × 3 = 12, so 1 is carried. The thousands are right.'), // lỗi: bác phần đúng
            o('Phúc nhân đúng, không sai', 'Nothing is wrong', 'Con nhân lại hàng đơn vị rồi xem số nhớ đi đâu.', 'Multiply the ones again and see where the carried number goes.')], // lỗi: không kiểm số nhớ
          '2 318 × 4 = 9 272. Nhân xong mỗi hàng, con cộng thêm số đã nhớ.', '2 318 × 4 = 9 272. After multiplying each place, add the number you carried.', FIG.mulErr),
        q('o4-muldiv-de2', 'real-world', 'm3-ops-10000', 3, 'Có 4 215 cái bút chì xếp vào hộp, mỗi hộp 7 cái. Xếp được nhiều nhất bao nhiêu hộp đầy?', '4 215 pencils go into boxes of 7. What is the greatest number of full boxes?',
          [
            o('602 hộp', '602 boxes', '4 215 : 7 = 602 (dư 1). Còn thừa 1 cái bút.', '4 215 ÷ 7 = 602 remainder 1. One pencil is left over.'),
            o('603 hộp', '603 boxes', 'Hộp cuối chỉ có 1 cái bút thôi. Đề hỏi số hộp đầy.', 'The last box would hold only 1 pencil. The question asks for full boxes.'), // lỗi: tính cả hộp chưa đầy
            o('62 hộp', '62 boxes', 'Con thử lại: 62 × 7 chỉ được 434. Khi hạ 1, 1 bé hơn 7 thì viết gì vào thương?', 'Check: 62 × 7 is only 434. When you bring down 1, which is less than 7, what goes in the quotient?'), // lỗi: quên 0 ở thương
            o('4 208 hộp', '4 208 boxes', 'Cách này lấy 4 215 trừ 7, mới xếp được một hộp. Xếp các nhóm 7 cái thì làm phép chia.', 'This is 4 215 take away 7, which fills just one box. Making groups of 7 means dividing.')], // lỗi: trừ thay vì chia
          '4 215 : 7 = 602 (dư 1). Thử lại: 602 × 7 + 1 = 4 215.', '4 215 ÷ 7 = 602 remainder 1. Check: 602 × 7 + 1 = 4 215.'),
        q('o5-add-de1', 'compute', 'm3-ops-100000', 2, 'Đặt tính rồi tính 28 675 + 6 148. Tổng là bao nhiêu?', 'Work out 28 675 + 6 148 in columns. What is the sum?',
          [
            n('34 823', 'Có ba lần nhớ. Thử lại: 34 823 − 6 148 = 28 675.', 'There are three carries. Check: 34 823 − 6 148 = 28 675.'),
            n('24 713', 'Cách này không nhớ lần nào. 5 + 8 = 13 thì viết 3 và nhớ 1.', 'This never carries. 5 + 8 = 13, so write 3 and carry 1.'), // lỗi: không nhớ
            n('90 155', 'Số 6 148 bị viết lệch sang trái thành 61 480. Con đặt thẳng hàng đơn vị.', '6 148 was written too far left, as 61 480. Line up the ones.'), // lỗi: đặt lệch cột
            n('24 823', 'Hàng nghìn là 8 + 6 = 14. Con xem đã nhớ 1 sang hàng chục nghìn chưa.', 'The thousands are 8 + 6 = 14. Check that 1 is carried to the ten thousands.')], // lỗi: quên nhớ ở hàng nghìn
          'Đặt thẳng hàng đơn vị rồi cộng từ phải sang trái: 28 675 + 6 148 = 34 823.', 'Line up the ones and add from right to left: 28 675 + 6 148 = 34 823.'),
        q('o5-add-de2', 'real-world', 'm3-ops-100000', 0, 'Bảng ghi lượt khách vườn thú trong một ngày (giả sử). Cả ngày có bao nhiêu lượt khách?', 'The table shows zoo visitors in one day (made-up). How many visitors in the whole day?',
          [
            n('43 170', 'Cả ngày là gộp sáng với chiều: 17 480 + 25 690.', 'The whole day is morning and afternoon together: 17 480 + 25 690.'),
            n('32 070', 'Cách này không nhớ lần nào. 8 chục + 9 chục là 17 chục, con nhớ 1 sang trái.', 'This never carries. 8 tens + 9 tens is 17 tens, so carry 1 to the left.'), // lỗi: không nhớ
            n('33 170', 'Hàng nghìn cộng cả số nhớ là 13. Con xem đã nhớ 1 sang hàng chục nghìn chưa.', 'With the carry, the thousands make 13. Check that 1 goes to the ten thousands.'), // lỗi: quên lần nhớ cuối
            n('8 210', 'Số này cho biết buổi chiều hơn buổi sáng bao nhiêu. Đề hỏi cả ngày.', 'This tells how many more came in the afternoon. The question asks about the whole day.')], // lỗi: trừ thay vì cộng
          '17 480 + 25 690 = 43 170 (lượt khách). Thử lại: 43 170 − 25 690 = 17 480.', '17 480 + 25 690 = 43 170 visitors. Check: 43 170 − 25 690 = 17 480.', FIG.zoo),
        q('o5-sub-de1', 'compute', 'm3-ops-100000', 1, 'Trong phép trừ ở hình, ô trống là chữ số nào?', 'Which digit goes in the empty box of this subtraction?',
          [
            n('4', 'Hàng đơn vị nhớ 1, nên 5 thêm 1 bằng 6. Lấy 10 − 6.', 'The ones carry 1, so 5 becomes 6. Then 10 − 6.'),
            n('5', 'Con xem số nhớ từ hàng đơn vị. Chữ số 5 ở dưới phải thêm mấy?', 'Think about the carry from the ones. What must be added to the 5 below?'), // lỗi: quên nhớ, hoặc lấy 5 − 0
            n('6', 'Số này là 5 thêm 1. Con còn phải lấy 10 trừ đi số ấy.', 'This is 5 plus 1. You still have to take it away from 10.'), // lỗi: dừng ở 5 + 1
            n('0', 'Ở trên là 0 không có nghĩa là viết 0. 0 không trừ được thì lấy 10 trừ.', 'A 0 on top does not mean you write 0. When 0 is too small, use 10.')], // lỗi: 0 trừ gì cũng ra 0
          'Hàng đơn vị: 10 − 2 = 8, nhớ 1. Hàng chục: 5 + 1 = 6, 10 − 6 = 4. Hiệu là 53 848.', 'Ones: 10 − 2 = 8, carry 1. Tens: 5 + 1 = 6, 10 − 6 = 4. The answer is 53 848.', FIG.subGap),
        q('o5-sub-de2', 'explain', 'm3-ops-100000', 3, 'Bình tính 63 200 − 8 450 = 54 750, rồi thử lại bằng phép cộng. Phép cộng phải ra số nào thì Bình đúng?', 'Binh works out 63 200 − 8 450 = 54 750 and checks by adding. What must the sum be if Binh is right?',
          [
            n('63 200', 'Hiệu cộng số trừ phải bằng số bị trừ: 54 750 + 8 450.', 'The answer plus the number taken away must give the first number: 54 750 + 8 450.'),
            n('54 750', 'Số này là hiệu, con đem nó đi cộng. Cộng thêm 8 450 thì phải ra số lớn hơn.', 'This is the answer you start from. Adding 8 450 must give something larger.'), // lỗi: nhầm hiệu với số bị trừ
            n('71 650', 'Số này là số bị trừ cộng số trừ. Thử lại thì phải dùng hiệu Bình tính được.', 'This adds the two numbers in the question. A check must use the answer Binh got.'), // lỗi: cộng hai số của đề
            n('46 300', 'Cách này lại trừ thêm một lần nữa. Thử lại phép trừ thì dùng phép cộng.', 'This subtracts once more. To check a subtraction, add.')], // lỗi: trừ tiếp
          'Lấy hiệu cộng số trừ: 54 750 + 8 450 = 63 200, đúng bằng số bị trừ.', 'Add the answer and the number taken away: 54 750 + 8 450 = 63 200, the number you started with.'),
        q('m5-mul-de1', 'compute', 'm3-muldiv-100000', 1, 'Đặt tính rồi tính 14 036 × 5. Tích là bao nhiêu?', 'Work out 14 036 × 5 in columns. What is the product?',
          [
            n('70 180', 'Nhân từ phải sang trái, nhân xong mới cộng số nhớ.', 'Multiply from right to left, and add the carry after each product.'),
            n('50 050', 'Cách này không nhớ lần nào. 6 × 5 = 30 thì viết 0 và nhớ 3.', 'This never carries. 6 × 5 = 30, so write 0 and carry 3.'), // lỗi: không nhớ
            n('70 150', 'Hàng chục là 3 × 5 = 15, còn phải thêm 3 đã nhớ.', 'The tens are 3 × 5 = 15, and the carried 3 must be added.'), // lỗi: quên cộng 3 ở hàng chục
            n('14 041', 'Cách này cộng thêm 5. Nhân với 5 là lấy số đó 5 lần.', 'This adds 5. Multiplying by 5 means taking the number 5 times.')], // lỗi: cộng thay vì nhân
          '14 036 × 5 = 70 180. Thử lại: 70 180 : 5 = 14 036.', '14 036 × 5 = 70 180. Check: 70 180 ÷ 5 = 14 036.'),
        q('m5-mul-de2', 'real-world', 'm3-muldiv-100000', 2, 'Con suối dài 12 300 m. Con sông dài gấp 4 lần con suối (giả sử). Con sông dài bao nhiêu mét?', 'A stream is 12 300 m long. A river is 4 times as long (made-up). How many metres long is the river?',
          [
            n('49 200 m', 'Gấp lên 4 lần thì làm phép nhân: 12 300 × 4.', '4 times as long means multiplying: 12 300 × 4.'),
            n('12 304 m', 'Cách này cộng thêm 4. Con nhìn sơ đồ: con sông gồm mấy đoạn 12 300 m?', 'This adds 4. Look at the diagram: how many 12 300 m parts make the river?'), // lỗi: cộng 4
            n('48 200 m', 'Hàng trăm là 3 × 4 = 12. Con xem số nhớ đã cộng sang hàng nghìn chưa.', 'The hundreds are 3 × 4 = 12. Check that the carry reaches the thousands.'), // lỗi: quên nhớ
            n('61 500 m', 'Số này là cả suối và sông cộng lại. Đề chỉ hỏi con sông.', 'This is the stream and the river together. The question asks only about the river.')], // lỗi: tính cả hai
          'Gấp 4 lần thì nhân với 4: 12 300 × 4 = 49 200 (m).', '4 times as long means times 4: 12 300 × 4 = 49 200 (m).', FIG.river),
        q('m5-div-de1', 'find-error', 'm3-muldiv-100000', 0, 'My tính 24 018 : 3 = 806. Thử lại thấy 806 × 3 = 2 418 nên My sai. Thương đúng là số nào?', 'My works out 24 018 ÷ 3 = 806. The check gives 806 × 3 = 2 418, so it is wrong. What is the correct quotient?',
          [
            n('8 006', 'Hạ 0 được 0, hạ 1 cũng được 0, nên thương có hai chữ số 0.', 'Bring down 0 and get 0, bring down 1 and get 0 again, so the quotient has two zeros.'),
            n('8 060', 'Con thử lại: 8 060 × 3 = 24 180. Số này lớn hơn 24 018.', 'Check: 8 060 × 3 = 24 180. That is more than 24 018.'), // lỗi: đặt sai chỗ số 0
            n('86', 'Con thử lại: 86 × 3 = 258, còn bé hơn nhiều. Bớt số 0 đi thì càng sai.', 'Check: 86 × 3 = 258, far too small. Dropping the 0 makes it worse.'), // lỗi: bỏ hết số 0
            n('80 006', 'Số này lớn hơn cả 24 018. Chia cho 3 thì thương phải bé hơn số bị chia.', 'This is bigger than 24 018. Dividing by 3 must give a smaller number.')], // lỗi: viết thừa số 0
          '24 : 3 = 8. Hạ 0 được 0. Hạ 1, 1 bé hơn 3, viết 0. Hạ 8 được 18, 18 : 3 = 6. Thương là 8 006.', '24 ÷ 3 = 8. Bring down 0, write 0. Bring down 1, less than 3, write 0. Bring down 8: 18 ÷ 3 = 6. The quotient is 8 006.'),
        q('m5-div-de2', 'real-world', 'm3-muldiv-100000', 3, 'Chia đều 47 315 hạt sen vào 6 túi, mỗi túi được nhiều nhất có thể. Còn thừa bao nhiêu hạt?', '47 315 lotus seeds are shared equally into 6 bags, as many as possible in each. How many are left over?',
          [
            o('5 hạt', '5 seeds', '47 315 : 6 = 7 885 (dư 5). Số dư bé hơn 6.', '47 315 ÷ 6 = 7 885 remainder 5. The remainder is less than 6.'),
            o('11 hạt', '11 seeds', 'Còn 11 hạt thì vẫn chia thêm cho mỗi túi 1 hạt được. Số dư phải bé hơn 6.', 'With 11 left, each bag can still get 1 more. The remainder must be less than 6.'), // lỗi: số dư lớn hơn số chia
            o('0 hạt', '0 seeds', 'Chia đều chưa chắc đã hết. Con chia đến bước cuối rồi xem còn lại mấy.', 'Sharing equally does not always use everything. Divide to the last step and see what remains.'), // lỗi: nghĩ chia đều là hết
            o('7 885 hạt', '7 885 seeds', 'Số này là số hạt trong mỗi túi. Đề hỏi số hạt còn thừa.', 'This is how many go in each bag. The question asks what is left over.')], // lỗi: nhầm thương với số dư
          '47 315 : 6 = 7 885 (dư 5). Thử lại: 7 885 × 6 + 5 = 47 315.', '47 315 ÷ 6 = 7 885 remainder 5. Check: 7 885 × 6 + 5 = 47 315.')
      ]
    },
    /* ================= Bộ 3 ================= */
    { id: 'toan3-bs-tinh-nham', title: { vi: 'Toán 3 · Tính nhẩm, biểu thức và chọn phép tính', en: 'Maths 3 · Mental maths, expressions and choosing an operation' }, goal: GOAL,
      levels: [
        lv('o5-story', 'Chọn phép cộng hay phép trừ', 'Choosing to add or subtract'),
        lv('ex-order', 'Thứ tự tính trong biểu thức', 'Order of operations'),
        lv('mm-add-sub', 'Cộng, trừ nhẩm số tròn', 'Adding and subtracting round numbers'),
        lv('mm-mul-div', 'Nhân, chia nhẩm số tròn', 'Multiplying and dividing round numbers'),
        lv('mm-zeros', 'Giữ đúng số chữ số 0', 'Keeping the right number of zeros')],
      questions: [
        q('o5-story-de1', 'real-world', 'm3-ops-100000', 0, 'Bán 14 500 quả dừa thì kho còn 21 700 quả (giả sử). Lúc đầu kho có bao nhiêu quả dừa?', 'After selling 14 500 coconuts, a store has 21 700 left (made-up). How many were there at first?',
          [
            n('36 200', 'Lúc đầu gồm phần đã bán và phần còn lại, nên làm phép cộng.', 'The start is the part sold plus the part left, so add.'),
            n('7 200', 'Thấy chữ “bán” thì chưa chắc đã trừ. Con nhìn sơ đồ: cần tìm cả thanh hay một phần?', 'The word “selling” does not always mean subtract. Look at the diagram: the whole bar or one part?'), // lỗi: thấy “bán” là trừ
            n('35 200', 'Phép cộng là đúng. Hàng trăm được 12, con xem số nhớ đã cộng chưa.', 'Adding is right. The hundreds make 12, so check that the carry was added.'), // lỗi: quên nhớ
            n('21 700', 'Số này là phần còn lại sau khi bán. Lúc đầu phải nhiều hơn thế.', 'This is what is left after selling. There were more at first.')], // lỗi: lấy số còn lại
          'Tìm cả hai phần gộp lại thì cộng: 14 500 + 21 700 = 36 200 (quả).', 'To find the two parts together, add: 14 500 + 21 700 = 36 200 coconuts.', FIG.coconut),
        q('o5-story-de2', 'explain', 'm3-ops-100000', 2, 'Tàu chở 26 400 kg than, đến ga dỡ xuống một ít. Muốn biết trên tàu còn bao nhiêu, con cần biết thêm gì?', 'A train carries 26 400 kg of coal and unloads some at a station. To find how much is left, what else do you need?',
          [
            o('Số than đã dỡ xuống', 'How much coal was unloaded', 'Có số đã dỡ thì lấy 26 400 trừ đi số ấy.', 'With that amount, you take it away from 26 400.'),
            o('Số toa của đoàn tàu', 'How many wagons the train has', 'Biết số toa vẫn chưa biết đã bớt đi bao nhiêu than.', 'The number of wagons does not tell how much coal was taken off.'), // lỗi: chọn dữ kiện không liên quan
            o('Quãng đường tàu đã chạy', 'How far the train has gone', 'Quãng đường không làm đổi số than. Việc gì làm than trên tàu ít đi?', 'Distance does not change the coal. What made the coal on the train less?'), // lỗi: chọn dữ kiện không liên quan
            o('Không cần biết thêm gì', 'Nothing else is needed', 'Đề chỉ nói “một ít”, chưa cho số cụ thể nên chưa trừ được.', 'It only says “some”. Without a number you cannot subtract.')], // lỗi: không thấy thiếu dữ kiện
          'Số than còn lại = 26 400 − số than đã dỡ. Đề chưa cho số đã dỡ nên chưa tính được.', 'Coal left = 26 400 − coal unloaded. That amount is missing, so you cannot work it out yet.'),
        q('ex-order-de1', 'compute', 'm3-expressions', 3, 'Giá trị của biểu thức 50 − 8 × 3 là bao nhiêu?', 'What is the value of 50 − 8 × 3?',
          [
            n('26', 'Nhân trước: 8 × 3 = 24, rồi 50 − 24.', 'Multiply first: 8 × 3 = 24, then 50 − 24.'),
            n('126', 'Cách này trừ trước rồi mới nhân. Có trừ và nhân thì phép nào làm trước?', 'This subtracts first, then multiplies. With both − and ×, which comes first?'), // lỗi: tính từ trái sang
            n('24', 'Số này mới là 8 × 3. Con còn phải lấy 50 trừ đi.', 'This is only 8 × 3. You still have to take it away from 50.'), // lỗi: dừng giữa chừng
            n('74', 'Phép nhân làm đúng rồi, nhưng dấu đứng trước là dấu trừ, không phải dấu cộng.', 'The multiplying is right, but the sign in front is minus, not plus.')], // lỗi: cộng thay vì trừ
          'Nhân, chia trước; cộng, trừ sau: 50 − 8 × 3 = 50 − 24 = 26.', 'Multiply and divide before adding and subtracting: 50 − 8 × 3 = 50 − 24 = 26.'),
        q('ex-order-de2', 'real-world', 'm3-expressions', 1, 'Nga có 50 000 đồng, mua 4 cái bánh rán. Biểu thức nào cho biết số tiền còn lại?', 'Nga has 50 000 dong and buys 4 doughnuts. Which expression gives the money left?',
          [
            n('50 000 − 6 000 × 4', 'Tiền 4 cái bánh là 6 000 × 4, tính trước rồi lấy 50 000 trừ đi.', '4 doughnuts cost 6 000 × 4. Work that out first, then take it from 50 000.'),
            n('(50 000 − 6 000) × 4', 'Có ngoặc thì trừ trước, mới bớt tiền một cái bánh rồi đem nhân 4.', 'With brackets you subtract first: one doughnut is paid for, then everything is multiplied by 4.'), // lỗi: đặt ngoặc sai
            n('50 000 − 9 000 × 4', 'Giá 9 000 đồng là của bánh bao. Con đọc lại hàng của bánh rán.', '9 000 dong is the steamed bun. Read the doughnut row again.'), // lỗi: đọc nhầm hàng
            n('6 000 × 4', 'Biểu thức này là số tiền phải trả. Đề hỏi số tiền còn lại.', 'This is the money to pay. The question asks for the money left.')], // lỗi: dừng ở tiền phải trả
          '50 000 − 6 000 × 4 = 50 000 − 24 000 = 26 000 (đồng). Nhân trước, trừ sau nên không cần ngoặc.', '50 000 − 6 000 × 4 = 50 000 − 24 000 = 26 000 dong. Multiplying goes first, so no brackets are needed.', FIG.menu),
        q('mm-add-sub-de1', 'compute', 'm3-mental-math', 2, 'Tính nhẩm 800 + 600 được bao nhiêu?', 'Work out 800 + 600 in your head. What do you get?',
          [
            n('1 400', '8 trăm + 6 trăm = 14 trăm, tức là 1 nghìn 4 trăm.', '8 hundreds + 6 hundreds = 14 hundreds, which is 1 thousand 4 hundreds.'),
            n('140', 'Số này là 14 chục. Nhưng con đang cộng các trăm.', 'This is 14 tens, but you are adding hundreds.'), // lỗi: thiếu một chữ số 0
            n('14 000', 'Số này là 14 nghìn. Con đọc lại 800 là 8 trăm hay 8 nghìn.', 'This is 14 thousands. Is 800 eight hundreds or eight thousands?'), // lỗi: thừa một chữ số 0
            n('200', 'Số này là 800 − 600. Con nhìn lại dấu của phép tính.', 'This is 800 − 600. Look at the sign again.')], // lỗi: trừ thay vì cộng
          'Nhẩm theo trăm: 8 trăm + 6 trăm = 14 trăm, viết là 1 400.', 'Think in hundreds: 8 hundreds + 6 hundreds = 14 hundreds, written 1 400.'),
        q('mm-add-sub-de2', 'what-if', 'm3-mental-math', 0, 'Con chọn hai thẻ nào để cộng lại được 10 000?', 'Which two cards add up to 10 000?',
          [
            o('4 000 và 6 000', '4 000 and 6 000', '4 nghìn + 6 nghìn = 10 nghìn.', '4 thousands + 6 thousands = 10 thousands.'),
            o('4 000 và 5 000', '4 000 and 5 000', '4 nghìn + 5 nghìn mới được 9 nghìn, còn thiếu.', '4 thousands + 5 thousands is only 9 thousands, not enough.'), // lỗi: cộng thiếu 1
            o('5 000 và 6 000', '5 000 and 6 000', '5 nghìn + 6 nghìn là 11 nghìn, bị thừa.', '5 thousands + 6 thousands is 11 thousands, too much.'), // lỗi: cộng thừa 1
            o('5 000 và 7 000', '5 000 and 7 000', '5 nghìn + 7 nghìn là 12 nghìn, bị thừa. Con tìm hai số có tổng là 10.', '5 thousands + 7 thousands is 12 thousands, too much. Find two numbers that make 10.')], // lỗi: nhớ nhầm cặp số có tổng 10
          'Nhẩm theo nghìn: con cần hai số có tổng là 10, đó là 4 và 6.', 'Think in thousands: you need two numbers that make 10, which are 4 and 6.', FIG.cards),
        q('mm-mul-div-de1', 'compute', 'm3-mental-math', 3, 'Tính nhẩm 40 000 : 8 được bao nhiêu?', 'Work out 40 000 ÷ 8 in your head. What do you get?',
          [
            n('5 000', '40 nghìn chia 8 được 5 nghìn.', '40 thousands divided by 8 is 5 thousands.'),
            n('500', 'Số này là 5 trăm. Con chia theo nghìn thì kết quả phải là nghìn.', 'This is 5 hundreds. You are dividing thousands, so the answer is in thousands.'), // lỗi: thiếu một chữ số 0
            n('50 000', 'Số này lớn hơn cả 40 000. Chia cho 8 thì phải bé đi.', 'This is bigger than 40 000. Dividing by 8 must make it smaller.'), // lỗi: thừa một chữ số 0
            n('39 992', 'Số này là 40 000 trừ 8. Con nhìn lại dấu của phép tính.', 'This is 40 000 take away 8. Look at the sign again.')], // lỗi: trừ thay vì chia
          '40 000 là 40 nghìn. 40 nghìn : 8 = 5 nghìn, viết là 5 000.', '40 000 is 40 thousands. 40 thousands ÷ 8 = 5 thousands, written 5 000.'),
        q('mm-mul-div-de2', 'real-world', 'm3-mental-math', 1, 'Mỗi hộp trong hình có 300 cái ghim. Có tất cả bao nhiêu cái ghim?', 'Each box in the picture holds 300 pins. How many pins are there in all?',
          [
            n('1 800', '6 hộp, mỗi hộp 3 trăm: 3 trăm × 6 = 18 trăm.', '6 boxes of 3 hundreds: 3 hundreds × 6 = 18 hundreds.'),
            n('900', 'Số này mới là 3 hộp ở một hàng. Con đếm lại số hộp.', 'This is only the 3 boxes in one row. Count the boxes again.'), // lỗi: đếm một hàng
            n('180', 'Số này là 18 chục. Mỗi hộp có 3 trăm chứ không phải 3 chục.', 'This is 18 tens. Each box has 3 hundreds, not 3 tens.'), // lỗi: thiếu một chữ số 0
            n('18 000', 'Số này là 18 nghìn. Mỗi hộp có 3 trăm chứ không phải 3 nghìn.', 'This is 18 thousands. Each box has 3 hundreds, not 3 thousands.')], // lỗi: thừa một chữ số 0
          'Có 2 hàng, mỗi hàng 3 hộp, là 6 hộp. 300 × 6 = 18 trăm = 1 800 (cái).', '2 rows of 3 boxes make 6 boxes. 300 × 6 = 18 hundreds = 1 800 pins.', FIG.pins),
        q('mm-zeros-de1', 'explain', 'm3-mental-math', 1, 'Viết tích của 600 × 5 thì có bao nhiêu chữ số 0?', 'When you write the product of 600 × 5, how many zeros does it have?',
          [
            n('3', '6 × 5 = 30 đã có một chữ số 0, thêm hai chữ số 0 của 600.', '6 × 5 = 30 already has one zero, plus the two zeros of 600.'),
            n('2', '600 có hai chữ số 0. Nhưng con tính 6 × 5 xem có thêm chữ số 0 nào không.', '600 has two zeros. But work out 6 × 5: does it bring another zero?'), // lỗi: chỉ đếm số 0 của thừa số
            n('1', 'Số này mới là chữ số 0 của 6 × 5. Con còn phải tính cả các trăm.', 'This is only the zero from 6 × 5. You still need the hundreds.'), // lỗi: quên hàng trăm
            n('4', 'Con viết hẳn tích ra: 6 trăm × 5 là 30 trăm. 30 trăm viết thế nào?', 'Write the product out: 6 hundreds × 5 is 30 hundreds. How do you write that?')], // lỗi: thêm thừa số 0
          '6 trăm × 5 = 30 trăm = 3 000. Tích có ba chữ số 0.', '6 hundreds × 5 = 30 hundreds = 3 000. The product has three zeros.'),
        q('mm-zeros-de2', 'find-error', 'm3-mental-math', 2, 'Trong bốn phép tính nhẩm ở hình, phép tính nào sai?', 'Which of the four sums in the picture is wrong?',
          [
            o('Phép tính C', 'Sum C', '8 nghìn × 5 = 40 nghìn, phải viết là 40 000.', '8 thousands × 5 = 40 thousands, written 40 000.'),
            o('Phép tính A', 'Sum A', 'Phép tính này đúng: 9 nghìn chia 3 được 3 nghìn.', 'This one is right: 9 thousands divided by 3 is 3 thousands.'), // lỗi: nghĩ chia thì bớt số 0
            o('Phép tính B', 'Sum B', 'Phép tính này đúng: 2 trăm × 4 = 8 trăm.', 'This one is right: 2 hundreds × 4 = 8 hundreds.'), // lỗi: nghĩ nhân thì thêm số 0
            o('Phép tính D', 'Sum D', 'Phép tính này đúng: 7 chục nghìn − 2 chục nghìn = 5 chục nghìn.', 'This one is right: 7 ten thousands − 2 ten thousands = 5 ten thousands.')], // lỗi: nghi số có nhiều chữ số 0
          'C sai vì 8 × 5 = 40 có sẵn một chữ số 0, cộng với ba chữ số 0 của 8 000 là 40 000.', 'C is wrong: 8 × 5 = 40 already has a zero, and with the three zeros of 8 000 it makes 40 000.', FIG.four)
      ]
    },
    /* ================= Bộ 4 ================= */
    { id: 'toan3-bs-tien-gio-do', title: { vi: 'Toán 3 · Tiền, đồng hồ và đo lường', en: 'Maths 3 · Money, clocks and measuring' }, goal: GOAL,
      levels: [
        lv('mo-count', 'Đếm và đổi tiền', 'Counting and swapping money'),
        lv('mo-change', 'Tính tiền thối', 'Working out change'),
        lv('ck-read', 'Xem đồng hồ', 'Reading the clock'),
        lv('ck-dur', 'Tính khoảng thời gian', 'Working out how long'),
        lv('ms-convert', 'Đổi đơn vị đo', 'Converting units'),
        lv('ms-unit', 'Chọn đơn vị, đọc dụng cụ đo', 'Choosing units, reading tools')],
      questions: [
        q('mo-count-de1', 'compute', 'm3-money', 0, 'Trong hình có tất cả bao nhiêu tiền?', 'How much money is in the picture?',
          [
            o('36 000 đồng', '36 000 dong', '20 000 + 5 000 × 2 + 2 000 × 3 = 20 000 + 10 000 + 6 000.', '20 000 + 5 000 × 2 + 2 000 × 3 = 20 000 + 10 000 + 6 000.'),
            o('27 000 đồng', '27 000 dong', 'Cách này chỉ tính mỗi loại một tờ. Con đếm xem mỗi loại có mấy tờ.', 'This counts each kind of note only once. How many of each are there?'), // lỗi: mỗi loại một tờ
            o('31 000 đồng', '31 000 dong', 'Cách này bỏ sót một tờ 5 000 đồng. Con đánh dấu từng tờ khi cộng.', 'This misses one 5 000 dong note. Tick each note as you add it.'), // lỗi: sót tờ 5 000
            o('6 000 đồng', '6 000 dong', 'Trong hình có 6 tờ, nhưng mỗi tờ một giá trị. Con đọc số trên từng tờ.', 'There are 6 notes, but each has its own value. Read the number on each.')], // lỗi: đếm số tờ
          'Cộng từ tờ to đến tờ nhỏ: 20 000 + 10 000 + 6 000 = 36 000 (đồng).', 'Add from the largest notes down: 20 000 + 10 000 + 6 000 = 36 000 dong.', FIG.wallet),
        q('mo-count-de2', 'real-world', 'm3-money', 3, 'Mẹ đổi 1 tờ 50 000 đồng lấy 3 tờ như hình. Tờ ghi dấu hỏi là tờ nào?', 'Mum swaps one 50 000 dong note for the 3 notes shown. Which note is the one with the question mark?',
          [
            o('Tờ 10 000 đồng', '10 000 dong', 'Hai tờ kia là 40 000 đồng, còn thiếu 10 000 đồng.', 'The other two make 40 000 dong, so 10 000 dong is missing.'),
            o('Tờ 5 000 đồng', '5 000 dong', 'Cộng cả ba tờ mới được 45 000 đồng, chưa đủ.', 'All three notes would make only 45 000 dong, not enough.'), // lỗi: cộng nhầm
            o('Tờ 20 000 đồng', '20 000 dong', 'Cộng cả ba tờ thành 60 000 đồng, nhiều hơn tờ mẹ đưa.', 'All three notes would make 60 000 dong, more than Mum gave.'), // lỗi: nghĩ ba tờ giống nhau
            o('Tờ 30 000 đồng', '30 000 dong', 'Cách này mới bớt đi một tờ 20 000 đồng. Và không có tờ tiền nào ghi số này.', 'This takes away only one 20 000 dong note, and no such note exists.')], // lỗi: chỉ trừ một tờ
          'Đổi tiền thì số tiền không đổi: 20 000 + 20 000 + 10 000 = 50 000 (đồng).', 'Swapping keeps the amount the same: 20 000 + 20 000 + 10 000 = 50 000 dong.', FIG.swap),
        q('mo-change-de1', 'real-world', 'm3-money', 2, 'Con mua đôi dép và đưa hai tờ tiền như hình. Tiền thối là bao nhiêu?', 'You buy the sandals and hand over the two notes shown. How much change do you get?',
          [
            o('58 000 đồng', '58 000 dong', 'Con đưa 100 000 đồng, bớt đi 42 000 đồng.', 'You gave 100 000 dong, take away 42 000 dong.'),
            o('8 000 đồng', '8 000 dong', 'Cách này chỉ tính một tờ 50 000 đồng. Trong hình con đưa mấy tờ?', 'This counts only one 50 000 dong note. How many did you hand over?'), // lỗi: tính một tờ
            o('68 000 đồng', '68 000 dong', 'Con thử cộng lại: 68 000 + 42 000 nhiều hơn 100 000. Con xem lại chỗ nhớ 1.', 'Add back: 68 000 + 42 000 is more than 100 000. Check the carry.'), // lỗi: quên nhớ
            o('142 000 đồng', '142 000 dong', 'Cách này cộng giá dép vào tiền đưa. Tiền thối phải ít hơn số tiền đã đưa.', 'This adds the price to the money given. Change must be less than what you gave.')], // lỗi: cộng
          'Đưa 50 000 × 2 = 100 000 (đồng). Tiền thối là 100 000 − 42 000 = 58 000 (đồng).', 'You gave 50 000 × 2 = 100 000 dong. The change is 100 000 − 42 000 = 58 000 dong.', FIG.sandals),
        q('mo-change-de2', 'what-if', 'm3-money', 1, 'Hùng mua truyện hết 43 000 đồng, được thối 7 000 đồng. Hùng đã đưa bao nhiêu tiền?', 'Hung buys a book for 43 000 dong and gets 7 000 dong change. How much did Hung hand over?',
          [
            o('50 000 đồng', '50 000 dong', 'Đã đưa = giá + tiền thối.', 'Money given = price + change.'),
            o('36 000 đồng', '36 000 dong', 'Số này còn ít hơn giá truyện, không đủ trả. Con nên cộng hay trừ?', 'This is less than the price, so it would not be enough. Add or subtract?'), // lỗi: trừ
            o('43 000 đồng', '43 000 dong', 'Đưa đúng số này thì không có tiền thối. Hùng được thối 7 000 đồng.', 'Paying exactly this gives no change. Hung got 7 000 dong back.'), // lỗi: bỏ qua tiền thối
            o('40 000 đồng', '40 000 dong', '3 nghìn + 7 nghìn = 10 nghìn. Con nhớ cộng thêm 1 chục nghìn này.', '3 thousands + 7 thousands = 10 thousands. Remember to add that extra ten thousand.')], // lỗi: quên nhớ
          '43 000 + 7 000 = 50 000 (đồng). Thử lại: 50 000 − 43 000 = 7 000.', '43 000 + 7 000 = 50 000 dong. Check: 50 000 − 43 000 = 7 000.'),
        q('ck-read-de1', 'explain', 'm3-clock', 3, 'Đồng hồ trong hình chỉ mấy giờ?', 'What time does the clock show?',
          [
            o('2 giờ 35 phút', '2:35', 'Kim ngắn đã qua số 2, chưa tới số 3. Kim dài chỉ số 7 là 35 phút.', 'The short hand is past 2 but not yet at 3. The long hand at 7 means 35 minutes.'),
            o('3 giờ 35 phút', '3:35', 'Kim ngắn chưa tới số 3. Con lấy số mà kim ngắn vừa đi qua.', 'The short hand has not reached 3. Use the number it has just passed.'), // lỗi: lấy số kim ngắn sắp tới
            o('2 giờ 7 phút', '2:07', 'Kim dài chỉ số 7 không phải 7 phút. Mỗi số là 5 phút.', 'The long hand at 7 is not 7 minutes. Each number is 5 minutes.'), // lỗi: quên nhân 5
            o('7 giờ 10 phút', '7:10', 'Cách này đổi chỗ hai kim. Kim ngắn chỉ giờ, kim dài chỉ phút.', 'This swaps the hands. The short hand shows hours, the long hand minutes.')], // lỗi: đổi hai kim
          'Kim ngắn nằm giữa số 2 và số 3 nên là 2 giờ. Kim dài chỉ số 7: 7 × 5 = 35 phút.', 'The short hand is between 2 and 3, so the hour is 2. The long hand is at 7: 7 × 5 = 35 minutes.', FIG.clock),
        q('ck-read-de2', 'real-world', 'm3-clock', 0, 'Buổi chiều, đồng hồ điện tử ghi 16:40. Đồng hồ kim nào chỉ cùng giờ đó?', 'One afternoon a digital clock shows 16:40. Which clock shows the same time?',
          [
            o('Đồng hồ A', 'Clock A', '16 − 12 = 4 nên là 4 giờ 40 phút chiều.', '16 − 12 = 4, so it is 4:40 in the afternoon.'),
            o('Đồng hồ B', 'Clock B', 'Kim ngắn ở đây đã qua số 6. Đổi giờ chiều thì trừ 12, không trừ 10.', 'The short hand here is past 6. For afternoon times take away 12, not 10.'), // lỗi: trừ 10
            o('Đồng hồ C', 'Clock C', 'Ở đây kim dài chỉ số 4, tức 20 phút. Đề ghi 40 phút thì kim dài chỉ số mấy?', 'Here the long hand is at 4, which is 20 minutes. Where does it point at 40 minutes?'), // lỗi: đổi hai kim
            o('Đồng hồ D', 'Clock D', 'Kim ngắn ở đây đã qua số 5. Con lấy 16 trừ 12 rồi xem lại.', 'The short hand here is past 5. Work out 16 take away 12 and look again.')], // lỗi: lấy số kim ngắn sắp tới
          '16 giờ 40 phút là 4 giờ 40 phút chiều. Kim ngắn nằm giữa số 4 và số 5, kim dài chỉ số 8.', '16:40 is 4:40 in the afternoon. The short hand is between 4 and 5 and the long hand points to 8.', FIG.clocks),
        q('ck-dur-de1', 'compute', 'm3-clock', 2, 'Mỗi khoảng nhỏ trên tia là 5 phút. Buổi bơi dài bao nhiêu phút?', 'Each small step on the line is 5 minutes. How many minutes is the swim?',
          [
            o('45 phút', '45 minutes', 'Từ 7 giờ 20 phút đến 8 giờ là 40 phút, thêm 5 phút nữa.', 'From 7:20 to 8:00 is 40 minutes, then 5 more.'),
            o('40 phút', '40 minutes', 'Cách này dừng ở mốc 8 giờ. Buổi bơi kết thúc sau 8 giờ một chút.', 'This stops at 8:00. The swim ends a little after 8:00.'), // lỗi: dừng ở giờ tròn
            o('25 phút', '25 minutes', 'Cách này cộng 20 với 5. Con đếm số khoảng từ lúc bắt đầu đến lúc kết thúc.', 'This adds 20 and 5. Count the steps from the start to the end.'), // lỗi: cộng hai số phút
            o('9 phút', '9 minutes', 'Trong đoạn này có 9 khoảng, nhưng mỗi khoảng là 5 phút.', 'There are 9 steps, but each step is 5 minutes.')], // lỗi: đếm khoảng quên nhân 5
          'Bắt đầu 7 giờ 20 phút, kết thúc 8 giờ 5 phút. Nhảy lên 8 giờ là 40 phút, thêm 5 phút là 45 phút.', 'It starts at 7:20 and ends at 8:05. Jump to 8:00: 40 minutes, plus 5 more is 45 minutes.', FIG.swim),
        q('ck-dur-de2', 'what-if', 'm3-clock', 1, 'Bánh nướng mất 25 phút. Mẹ muốn bánh chín lúc 10 giờ 15 phút. Mẹ cho bánh vào lò lúc nào?', 'A cake bakes for 25 minutes. Mum wants it ready at 10:15. When does it go into the oven?',
          [
            o('9 giờ 50 phút', '9:50', 'Lùi 15 phút về 10 giờ, rồi lùi thêm 10 phút.', 'Go back 15 minutes to 10:00, then 10 more.'),
            o('10 giờ 40 phút', '10:40', 'Lúc này đã sau giờ bánh chín. Muốn biết lúc bắt đầu thì phải lùi lại.', 'That is after the cake should be ready. To find the start, go back in time.'), // lỗi: cộng thêm 25 phút
            o('10 giờ 10 phút', '10:10', 'Từ lúc này đến 10 giờ 15 phút chỉ có 5 phút, bánh chưa chín.', 'From then to 10:15 is only 5 minutes, so the cake is not ready.'), // lỗi: lấy 25 − 15
            o('9 giờ 15 phút', '9:15', 'Cách này lùi cả 1 giờ. Bánh chỉ cần 25 phút.', 'This goes back a whole hour. The cake needs only 25 minutes.')], // lỗi: lùi 1 giờ
          'Lùi 15 phút về 10 giờ, còn phải lùi 10 phút nữa là 9 giờ 50 phút. Thử lại: 10 + 15 = 25 phút.', 'Go back 15 minutes to 10:00, then 10 more to 9:50. Check: 10 + 15 = 25 minutes.'),
        q('ms-convert-de1', 'compute', 'm3-measure', 3, 'Chiếc đinh dài 6 cm 8 mm. Đó là bao nhiêu mi-li-mét?', 'The nail is 6 cm 8 mm long. How many millimetres is that?',
          [
            n('68 mm', '6 cm = 60 mm, thêm 8 mm.', '6 cm = 60 mm, plus 8 mm.'),
            n('14 mm', 'Cách này cộng 6 với 8. Con đổi 6 cm ra mi-li-mét trước.', 'This adds 6 and 8. Change 6 cm into millimetres first.'), // lỗi: cộng hai đơn vị khác nhau
            n('608 mm', 'Cách này coi 1 cm là 100 mm. Con đếm xem giữa vạch 0 và vạch 1 có mấy khoảng nhỏ.', 'This treats 1 cm as 100 mm. Count the small gaps between 0 and 1.'), // lỗi: 1 cm = 100 mm
            n('60 mm', 'Số này mới là 6 cm. Chiếc đinh còn dài hơn vạch 6 một chút.', 'This is only 6 cm. The nail goes a little past mark 6.')], // lỗi: bỏ phần lẻ
          '1 cm = 10 mm nên 6 cm = 60 mm. 60 + 8 = 68 (mm).', '1 cm = 10 mm, so 6 cm = 60 mm. 60 + 8 = 68 (mm).', FIG.nail),
        q('ms-convert-de2', 'real-world', 'm3-measure', 0, 'Bình có 2 l nước, rót đầy ba cốc như hình. Trong bình còn bao nhiêu mi-li-lít nước?', 'A jug has 2 l of water and fills the three cups shown. How many millilitres are left in the jug?',
          [
            n('1 100 ml', '2 l = 2 000 ml, đã rót 300 × 3 = 900 ml.', '2 l = 2 000 ml, and 300 × 3 = 900 ml was poured out.'),
            n('1 700 ml', 'Cách này mới bớt đi một cốc. Trong hình có mấy cốc?', 'This takes away only one cup. How many cups are there?'), // lỗi: bớt một cốc
            n('900 ml', 'Số này là nước đã rót ra. Đề hỏi nước còn trong bình.', 'This is the water poured out. The question asks what is left in the jug.'), // lỗi: lấy phần đã rót
            n('100 ml', 'Cách này coi bình có 1 000 ml. Con đổi lại 2 l ra mi-li-lít.', 'This treats the jug as 1 000 ml. Change 2 l into millilitres again.')], // lỗi: đổi 2 l thành 1 000 ml
          '2 l = 2 000 ml. 2 000 − 300 × 3 = 2 000 − 900 = 1 100 (ml).', '2 l = 2 000 ml. 2 000 − 300 × 3 = 2 000 − 900 = 1 100 (ml).', FIG.jugs),
        q('ms-unit-de1', 'explain', 'm3-measure', 1, 'Trong ca đong có bao nhiêu mi-li-lít nước?', 'How many millilitres of water are in the measuring jug?',
          [
            n('700 ml', 'Mỗi khoảng là 100 ml. Mặt nước trên vạch 500 hai khoảng.', 'Each step is 100 ml. The water is two steps above 500.'),
            n('520 ml', 'Cách này coi mỗi khoảng là 10 ml. Từ 500 đến 1 000 có 5 khoảng, vậy mỗi khoảng là mấy?', 'This treats each step as 10 ml. There are 5 steps from 500 to 1 000, so how big is each?'), // lỗi: hiểu sai một khoảng
            n('600 ml', 'Con đếm lại từ vạch 500 lên mặt nước xem có mấy khoảng.', 'Count again from the 500 mark up to the water. How many steps?'), // lỗi: đếm thiếu một khoảng
            n('1 000 ml', 'Đó là số ở vạch trên cùng. Con phải đọc ở chỗ mặt nước.', 'That is the top mark. Read the level where the water ends.')], // lỗi: đọc số to nhất
          'Từ 0 đến 1 000 có 10 khoảng nên mỗi khoảng là 100 ml. 500 + 100 + 100 = 700 (ml).', 'There are 10 steps from 0 to 1 000, so each is 100 ml. 500 + 100 + 100 = 700 (ml).', FIG.beaker),
        q('ms-unit-de2', 'find-error', 'm3-measure', 2, 'Tú ghi bốn số đo. Số đo nào chắc chắn ghi sai đơn vị?', 'Tu writes four measurements. Which one must have the wrong unit?',
          [
            o('Lọ thuốc nhỏ mắt có 10 l', 'An eye-drop bottle holds 10 l', '10 l nhiều bằng mấy chai nước to. Lọ thuốc nhỏ mắt chỉ vài mi-li-lít, phải dùng ml.', '10 l would fill many big bottles. Eye drops come in a few millilitres, so use ml.'),
            o('Con mèo nặng 4 kg', 'A cat weighs 4 kg', 'Số đo này hợp lí. Con mèo nặng hơn bao gạo 3 kg một chút.', 'This makes sense. A cat can weigh a little more than a 3 kg bag of rice.'), // lỗi: chưa có mốc ki-lô-gam
            o('Chiếc thìa dài 15 cm', 'A spoon is 15 cm long', 'Số đo này hợp lí. Chiếc thìa dài gần bằng cây bút chì.', 'This makes sense. A spoon is about as long as a pencil.'), // lỗi: chưa có mốc xăng-ti-mét
            o('Người khoẻ nóng khoảng 37 °C', 'A healthy body is about 37 °C', 'Số đo này đúng. Đó là mốc nhiệt độ của người khoẻ.', 'This is right. It is the usual temperature of a healthy person.')], // lỗi: quên mốc 37 °C
          'Vật chứa ít thì dùng mi-li-lít. 10 ml mới vừa với lọ thuốc nhỏ mắt, 10 l thì quá nhiều.', 'Small amounts are measured in millilitres. 10 ml suits an eye-drop bottle; 10 l is far too much.')
      ]
    },
    /* ================= Bộ 5 ================= */
    { id: 'toan3-bs-do-ve-hinh', title: { vi: 'Toán 3 · Chu vi, diện tích và vẽ hình', en: 'Maths 3 · Perimeter, area and drawing shapes' }, goal: GOAL,
      levels: [
        lv('pa-peri', 'Chu vi hình chữ nhật, hình vuông', 'Perimeter of rectangles and squares'),
        lv('pa-area', 'Diện tích hình chữ nhật', 'Area of a rectangle'),
        lv('sm-tools', 'Dùng thước, ê ke, compa', 'Using a ruler, set square and compass'),
        lv('sm-circle', 'Tâm, bán kính, đường kính', 'Centre, radius and diameter'),
        lv('sm-compose', 'Ghép hình trên lưới', 'Building shapes on a grid')],
      questions: [
        q('pa-peri-de1', 'compute', 'm3-perimeter-area', 1, 'Chu vi của hình chữ nhật trong hình là bao nhiêu?', 'What is the perimeter of the rectangle in the picture?',
          [
            n('30 cm', 'Cộng dài với rộng rồi nhân 2: (11 + 4) × 2.', 'Add length and width, then double: (11 + 4) × 2.'),
            n('15 cm', 'Cách này mới đi hết hai cạnh. Đi một vòng thì qua mấy cạnh?', 'This covers only two sides. How many sides do you pass going all the way round?'), // lỗi: quên nhân 2
            n('44 cm', 'Cách này lấy dài nhân rộng, tức là đếm ô bên trong. Chu vi là đường viền.', 'This is length times width, which counts squares inside. Perimeter is the edge.'), // lỗi: tính diện tích
            n('26 cm', 'Cách này bỏ sót một cạnh rộng. Con đánh dấu từng cạnh khi cộng.', 'This misses one short side. Tick each side as you add it.')], // lỗi: cộng ba cạnh
          'Chu vi = (dài + rộng) × 2 = (11 + 4) × 2 = 30 (cm).', 'Perimeter = (length + width) × 2 = (11 + 4) × 2 = 30 (cm).', FIG.rect),
        q('pa-peri-de2', 'what-if', 'm3-perimeter-area', 3, 'Sợi dây thép dài 32 cm uốn vừa khít thành một hình vuông. Cạnh hình vuông dài bao nhiêu?', 'A 32 cm wire is bent to make exactly one square. How long is each side?',
          [
            n('8 cm', 'Cả sợi dây là chu vi, gồm 4 cạnh bằng nhau: 32 : 4.', 'The whole wire is the perimeter, 4 equal sides: 32 ÷ 4.'),
            n('128 cm', 'Cạnh không thể dài hơn cả sợi dây. Con nên nhân hay chia cho 4?', 'A side cannot be longer than the wire. Multiply or divide by 4?'), // lỗi: nhân 4
            n('16 cm', 'Cách này chia sợi dây thành 2 phần. Hình vuông có mấy cạnh?', 'This splits the wire into 2 parts. How many sides does a square have?'), // lỗi: chia 2
            n('28 cm', 'Cách này lấy 32 trừ 4. Bốn cạnh bằng nhau thì phải chia đều sợi dây.', 'This is 32 take away 4. Four equal sides means sharing the wire equally.')], // lỗi: trừ 4
          'Chu vi hình vuông = cạnh × 4 nên cạnh = 32 : 4 = 8 (cm). Thử lại: 8 × 4 = 32.', 'Perimeter of a square = side × 4, so side = 32 ÷ 4 = 8 (cm). Check: 8 × 4 = 32.'),
        q('pa-area-de1', 'compute', 'm3-perimeter-area', 0, 'Mỗi ô vuông là 1 cm². Vết mực che mất mấy ô. Cả hình chữ nhật có diện tích bao nhiêu?', 'Each square is 1 cm². An ink blot hides some squares. What is the area of the whole rectangle?',
          [
            n('28 cm²', 'Có 4 hàng, mỗi hàng 7 ô, kể cả ô bị che.', 'There are 4 rows of 7, counting the hidden squares.'),
            n('20 cm²', 'Cách này chỉ đếm các ô còn nhìn thấy. Dưới vết mực vẫn có ô vuông.', 'This counts only the squares you can see. There are still squares under the ink.'), // lỗi: bỏ ô bị che
            n('22 cm²', 'Cách này là (7 + 4) × 2, tức số đo đường viền. Con cần số ô phủ kín hình.', 'This is (7 + 4) × 2, the length round the edge. You need the squares that cover the shape.'), // lỗi: tính chu vi
            n('11 cm²', 'Cách này lấy 7 cộng 4. Các hàng bằng nhau thì con dùng phép nhân.', 'This is 7 plus 4. With equal rows, multiply.')], // lỗi: cộng dài với rộng
          'Mép trên có 7 ô, mép bên có 4 ô. Diện tích là 7 × 4 = 28 (cm²).', 'The top edge has 7 squares and the side has 4. The area is 7 × 4 = 28 (cm²).', FIG.ink),
        q('pa-area-de2', 'compute', 'm3-perimeter-area', 2, 'Tấm bìa hình chữ nhật rộng 5 cm, chiều dài gấp 3 lần chiều rộng. Diện tích tấm bìa là bao nhiêu?', 'A rectangular card is 5 cm wide and its length is 3 times its width. What is its area?',
          [
            n('75 cm²', 'Chiều dài là 5 × 3 = 15 cm, rồi lấy 15 × 5.', 'The length is 5 × 3 = 15 cm, then 15 × 5.'),
            n('15 cm²', 'Số 15 mới là chiều dài. Con còn phải nhân với chiều rộng.', '15 is only the length. You still have to multiply by the width.'), // lỗi: dừng ở chiều dài
            n('40 cm²', 'Cách này lấy chiều dài hơn chiều rộng 3 cm. “Gấp 3 lần” thì phải nhân 3.', 'This makes the length 3 cm more than the width. “3 times” means multiply by 3.'), // lỗi: cộng 3 thay vì nhân 3 (8 × 5)
            n('20 cm²', 'Cách này lấy 15 cộng 5. Diện tích là số ô phủ kín, con dùng phép nhân.', 'This is 15 plus 5. Area counts the squares that cover the card, so multiply.')], // lỗi: cộng dài với rộng
          'Chiều dài: 5 × 3 = 15 (cm). Diện tích: 15 × 5 = 75 (cm²).', 'Length: 5 × 3 = 15 (cm). Area: 15 × 5 = 75 (cm²).'),
        q('sm-tools-de1', 'explain', 'm3-shapes-make', 3, 'Nhìn thước trong hình. Đoạn thẳng AB dài bao nhiêu xăng-ti-mét?', 'Look at the ruler. How many centimetres long is segment AB?',
          [
            n('7 cm', 'A không ở vạch 0 nên lấy 10 − 3.', 'A is not at 0, so work out 10 − 3.'),
            n('10 cm', 'Số này là vạch của B. Đầu A có nằm ở vạch 0 không?', 'This is the mark at B. Is A at the 0 mark?'), // lỗi: đọc luôn vạch cuối
            n('13 cm', 'Cách này cộng hai vạch lại. Con đếm số khoảng 1 cm từ A đến B.', 'This adds the two marks. Count the 1 cm gaps from A to B.'), // lỗi: cộng hai vạch
            n('8 cm', 'Cách này đếm số vạch từ A đến B. Con phải đếm số khoảng giữa các vạch.', 'This counts the marks from A to B. Count the gaps between the marks.')], // lỗi: đếm vạch
          'A ở vạch 3, B ở vạch 10. Độ dài là 10 − 3 = 7 (cm).', 'A is at mark 3 and B is at mark 10. The length is 10 − 3 = 7 (cm).', FIG.segment),
        q('sm-tools-de2', 'real-world', 'm3-shapes-make', 0, 'Con vẽ hình vuông cạnh 6 cm. Cần dụng cụ nào để góc thật vuông và cạnh đúng 6 cm?', 'You draw a square with 6 cm sides. Which tools make the corners truly square and the sides exactly 6 cm?',
          [
            o('Ê ke và thước có vạch cm', 'A set square and a cm ruler', 'Ê ke giúp vẽ góc vuông, thước giúp đo cạnh.', 'The set square makes right angles and the ruler measures the sides.'),
            o('Compa và bút chì', 'A compass and a pencil', 'Compa dùng để vẽ đường tròn. Con cần dụng cụ kẻ thẳng và có góc vuông.', 'A compass draws circles. You need something straight with a right angle.'), // lỗi: nhầm công dụng compa
            o('Chỉ cần thước có vạch cm', 'Only a cm ruler', 'Thước đo đúng cạnh, nhưng góc vẽ bằng mắt có thể bị lệch.', 'The ruler gets the sides right, but corners drawn by eye may be off.'), // lỗi: quên góc vuông
            o('Chỉ cần ê ke không có vạch số', 'Only a set square with no marks', 'Góc thì vuông rồi, nhưng làm sao biết cạnh dài đúng 6 cm?', 'The corners are square, but how do you know a side is exactly 6 cm?')], // lỗi: quên đo cạnh
          'Hình vuông có 4 góc vuông và 4 cạnh bằng nhau. Ê ke lo góc vuông, thước lo độ dài cạnh.', 'A square has 4 right angles and 4 equal sides. The set square takes care of the angles, the ruler of the lengths.'),
        q('sm-circle-de1', 'explain', 'm3-shapes-make', 2, 'Đoạn thẳng nào là đường kính của đường tròn tâm O?', 'Which segment is a diameter of the circle with centre O?',
          [
            n('CD', 'Đoạn này nối hai điểm trên đường tròn và đi qua tâm O.', 'It joins two points on the circle and passes through the centre O.'),
            n('MN', 'Đoạn này không đi qua tâm O. Đường kính phải đi qua tâm.', 'This does not pass through O. A diameter must go through the centre.'), // lỗi: nối hai điểm là đường kính
            n('OE', 'Đoạn này chỉ đi từ tâm ra đường tròn, đó là bán kính.', 'This goes only from the centre to the circle, so it is a radius.'), // lỗi: nhầm bán kính với đường kính
            n('OD', 'Đoạn này mới là một nửa, từ tâm ra đường tròn. Con kéo dài nó sang bên kia tâm.', 'This is only half, from the centre to the circle. Extend it past the centre.')], // lỗi: lấy một nửa
          'Đường kính đi qua tâm và có hai đầu nằm trên đường tròn. Chỉ CD có đủ hai điều này.', 'A diameter passes through the centre and has both ends on the circle. Only CD does both.', FIG.circle),
        q('sm-circle-de2', 'real-world', 'm3-shapes-make', 1, 'Chiếc đĩa tròn nằm vừa khít trong hộp vuông cạnh 18 cm. Bán kính của đĩa là bao nhiêu?', 'A round plate fits exactly in a square box with 18 cm sides. What is the radius of the plate?',
          [
            n('9 cm', 'Đường kính đĩa bằng cạnh hộp, 18 cm. Bán kính bằng một nửa.', 'The diameter equals the side of the box, 18 cm. The radius is half of that.'),
            n('18 cm', 'Số này là đường kính, từ mép này qua tâm sang mép kia. Bán kính chỉ tính từ tâm.', 'This is the diameter, from edge to edge through the centre. A radius starts at the centre.'), // lỗi: nhầm đường kính với bán kính
            n('36 cm', 'Cách này nhân 2. Bán kính bé hơn đường kính nên phải chia 2.', 'This multiplies by 2. A radius is smaller than the diameter, so divide by 2.'), // lỗi: nhân 2
            n('16 cm', 'Cách này lấy 18 trừ 2. Tìm một nửa thì con dùng phép chia.', 'This is 18 take away 2. To find half, divide.')], // lỗi: trừ 2
          'Đĩa chạm cả bốn cạnh nên đường kính là 18 cm. Bán kính là 18 : 2 = 9 (cm).', 'The plate touches all four sides, so its diameter is 18 cm. The radius is 18 ÷ 2 = 9 (cm).', FIG.plate),
        q('sm-compose-de1', 'explain', 'm3-shapes-make', 0, 'Mỗi tam giác bằng nửa ô vuông. Hình tô màu rộng bằng bao nhiêu ô vuông?', 'Each triangle is half a square. How many squares is the coloured shape equal to?',
          [
            o('7 ô vuông', '7 squares', 'Có 5 ô đầy. Bốn nửa ô ghép thành 2 ô nữa.', 'There are 5 full squares. The four halves make 2 more.'),
            o('9 ô vuông', '9 squares', 'Cách này đếm mỗi tam giác là một ô. Tam giác chỉ bằng nửa ô.', 'This counts each triangle as a whole square. A triangle is only half.'), // lỗi: đếm nửa ô là một ô
            o('5 ô vuông', '5 squares', 'Cách này bỏ quên các tam giác. Cứ hai tam giác ghép được một ô.', 'This leaves out the triangles. Every two triangles make one square.'), // lỗi: bỏ tam giác
            o('6 ô vuông', '6 squares', 'Con đếm lại số tam giác. Cứ hai tam giác ghép được một ô.', 'Count the triangles again. Every two triangles make one square.')], // lỗi: coi bốn tam giác là một ô
          'Bốn tam giác ghép thành 4 : 2 = 2 ô vuông. Tất cả có 5 + 2 = 7 ô vuông.', 'Four triangles make 4 ÷ 2 = 2 squares. In all there are 5 + 2 = 7 squares.', FIG.tiles),
        q('sm-compose-de2', 'what-if', 'm3-shapes-make', 3, 'Con ghép ba mảnh bìa như hình, cạnh 6 cm khít với cạnh 6 cm. Con được hình gì?', 'You join the three cards shown along their 6 cm sides. What shape do you get?',
          [
            o('Hình vuông cạnh 6 cm', 'A square with 6 cm sides', 'Một chiều vẫn là 6 cm, chiều kia là 2 + 2 + 2 = 6 cm.', 'One side stays 6 cm and the other is 2 + 2 + 2 = 6 cm.'),
            o('Hình vuông cạnh 2 cm', 'A square with 2 cm sides', 'Ghép lại thì hình phải to ra. Con cộng ba chiều rộng lại xem.', 'Joining shapes makes a bigger one. Add the three widths.'), // lỗi: lấy chiều rộng một hình
            o('Hình chữ nhật dài 18 cm, rộng 2 cm', 'An 18 cm by 2 cm rectangle', 'Cách này nối ba mảnh ở cạnh 2 cm. Đề yêu cầu ghép ở cạnh 6 cm.', 'This joins them end to end along the 2 cm sides. The question says the 6 cm sides.'), // lỗi: ghép sai cạnh
            o('Hình chữ nhật dài 6 cm, rộng 4 cm', 'A 6 cm by 4 cm rectangle', 'Cách này mới ghép hai mảnh. Con ghép nốt mảnh thứ ba.', 'This joins only two of them. Add the third one.')], // lỗi: ghép thiếu một hình
          'Ba chiều rộng nối nhau là 2 × 3 = 6 (cm), chiều dài vẫn 6 cm. Bốn cạnh bằng nhau nên là hình vuông.', 'Three widths make 2 × 3 = 6 (cm) and the length is still 6 cm. All four sides are equal, so it is a square.', FIG.strips)
      ]
    },
    /* ================= Bộ 6 ================= */
    { id: 'toan3-bs-bang-la-ma', title: { vi: 'Toán 3 · Bảng số liệu, khả năng và số La Mã', en: 'Maths 3 · Data tables, chance and Roman numerals' }, goal: GOAL,
      levels: [
        lv('dt-read', 'Tìm đúng ô trong bảng', 'Finding the right cell'),
        lv('ch-kind', 'Chắc chắn, có thể, không thể', 'Certain, possible, impossible'),
        lv('ro-read', 'Đọc, viết số La Mã', 'Reading and writing Roman numerals'),
        lv('ro-clock', 'Đồng hồ số La Mã', 'Roman numeral clocks')],
      questions: [
        q('dt-read-de1', 'explain', 'm3-data-tables', 2, 'Bảng ghi số quyển sách đã mượn. Lớp 3B mượn bao nhiêu quyển cổ tích?', 'The table shows books borrowed. How many fairy tale books did class 3B borrow?',
          [
            o('12 quyển', '12 books', 'Ô này nằm ở hàng Cổ tích, cột 3B.', 'This cell is in the Fairy tales row and the 3B column.'),
            o('8 quyển', '8 books', 'Hàng Cổ tích đúng rồi. Con xem lại tên cột.', 'The Fairy tales row is right. Check the name of the column.'), // lỗi: nhầm cột
            o('9 quyển', '9 books', 'Cột 3B đúng rồi. Con xem lại tên hàng.', 'The 3B column is right. Check the name of the row.'), // lỗi: nhầm hàng
            o('20 quyển', '20 books', 'Cách này cộng cả hai lớp. Đề chỉ hỏi một lớp nên chỉ đọc một ô.', 'This adds both classes. The question is about one class, so read one cell.')], // lỗi: cộng cả hàng
          'Tìm hàng Cổ tích, tìm cột 3B. Chỗ hai bên gặp nhau ghi 12.', 'Find the Fairy tales row and the 3B column. They meet at 12.', FIG.library),
        q('dt-read-de2', 'real-world', 'm3-data-tables', 1, 'Cửa hàng ghi số chậu hoa có và đã bán. Loại hoa nào đã bán hết?', 'A shop lists the flower pots it had and sold. Which flower is sold out?',
          [
            o('Hoa hồng', 'Rose', 'Có 12 chậu và đã bán 12 chậu, nên không còn chậu nào.', 'It had 12 pots and sold 12, so none are left.'),
            o('Hoa giấy', 'Paper flower', 'Loại này bán được nhiều chậu nhất, nhưng có tới 20 chậu nên vẫn còn.', 'This one sold the most pots, but there were 20, so some are left.'), // lỗi: chọn số đã bán lớn nhất
            o('Hoa lan', 'Orchid', 'Loại này có ít chậu nhất, nhưng 8 và 7 chưa bằng nhau nên vẫn còn.', 'This one had the fewest pots, but 8 and 7 are not equal, so some are left.'), // lỗi: chọn số có bé nhất
            o('Hoa cúc', 'Daisy', 'Có 15 chậu mới bán 9 chậu. Con tìm hàng có hai số bằng nhau.', 'It had 15 pots and sold only 9. Look for a row with two equal numbers.')], // lỗi: chọn hàng đầu, số đã bán ít hơn hẳn
          'Bán hết thì số đã bán bằng số có. Con đọc từng hàng: chỉ hoa hồng có 12 và 12.', 'Sold out means sold equals had. Read each row: only roses show 12 and 12.', FIG.flowers),
        q('ch-kind-de1', 'explain', 'm3-chance', 3, 'Úp bốn thẻ trong hình rồi rút 1 thẻ. Câu nào đúng?', 'The four cards are turned face down and you draw one. Which sentence is true?',
          [
            o('Chắc chắn rút được số lớn hơn 10', 'It is certain you draw a number above 10', 'Cả bốn thẻ đều lớn hơn 10, nên rút thẻ nào cũng đúng.', 'All four cards are above 10, so any card works.'),
            o('Chắc chắn rút được số 19, số lớn nhất', 'It is certain you draw 19, the largest', 'Còn ba thẻ khác nữa. Có lúc con rút phải thẻ khác.', 'There are three other cards. Sometimes you draw one of those.'), // lỗi: lớn nhất thì chắc chắn
            o('Không thể rút được số 17', 'It is impossible to draw 17', 'Trong hình có thẻ 17. Có thẻ đó thì vẫn có lúc rút trúng.', 'There is a 17 card. If it is there, you may draw it.'), // lỗi: chỉ một thẻ thì không thể
            o('Có thể rút được số 5', 'It is possible to draw 5', 'Con tìm xem trong bốn thẻ có số 5 không. Không có thì không bao giờ rút được.', 'Is there a 5 among the four cards? If not, you can never draw it.')], // lỗi: không xem có thẻ đó không
          'Các số 12, 14, 17, 19 đều lớn hơn 10, nên lần nào cũng đúng. Đó là chắc chắn.', '12, 14, 17 and 19 are all above 10, so it happens every time. That is certain.', FIG.draw),
        q('ch-kind-de2', 'what-if', 'm3-chance', 1, 'Không nhìn, lấy 1 viên bi. Ở túi nào, việc lấy được bi vàng là có thể nhưng không chắc chắn?', 'You take 1 marble without looking. In which bag is yellow possible but not certain?',
          [
            o('Túi B', 'Bag B', 'Túi này có bi vàng và còn cả bi đỏ.', 'This bag has a yellow marble and red ones too.'),
            o('Túi A', 'Bag A', 'Túi này toàn bi vàng nên lấy viên nào cũng vàng. Đó là chắc chắn.', 'Every marble here is yellow, so you always get yellow. That is certain.'), // lỗi: nhầm có thể với chắc chắn
            o('Túi C', 'Bag C', 'Túi này có hai màu, nhưng không có bi vàng nào nên là không thể.', 'This bag has two colours but no yellow, so it is impossible.'), // lỗi: hai màu là có thể
            o('Túi D', 'Bag D', 'Túi này chỉ có bi xanh nên không thể lấy được bi vàng.', 'This bag has only blue marbles, so yellow is impossible.')], // lỗi: không xem có màu đó không
          'Có thể là khi túi có bi vàng và còn màu khác. Túi B có 1 bi vàng và 4 bi đỏ.', 'It is possible when the bag has yellow and another colour too. Bag B has 1 yellow and 4 red.', FIG.bags),
        q('ro-read-de1', 'compute', 'm3-roman', 0, 'Số 16 viết bằng số La Mã là gì?', 'How do you write 16 in Roman numerals?',
          [
            n('XVI', 'X là 10, V là 5, I là 1: 10 + 5 + 1.', 'X is 10, V is 5, I is 1: 10 + 5 + 1.'),
            n('XIV', 'Ở đây I đứng trước V nên phải trừ, được 14.', 'Here I comes before V, so you subtract and get 14.'), // lỗi: đặt I trước V
            n('XIX', 'Phần sau X ở đây là IX, tức 9. Số này là 19.', 'After the X comes IX, which is 9. This is 19.'), // lỗi: nhầm VI với IX
            n('VXI', 'Dấu to phải viết trước. Con bắt đầu bằng dấu chỉ 10.', 'The larger sign goes first. Start with the sign for 10.')], // lỗi: sai thứ tự
          '16 = 10 + 6. 10 là X, 6 là VI, ghép lại là XVI.', '16 = 10 + 6. 10 is X and 6 is VI, so together they make XVI.'),
        q('ro-read-de2', 'explain', 'm3-roman', 3, 'Trong bốn số La Mã sau, số nào lớn nhất?', 'Which of these Roman numerals is the largest?',
          [
            n('XIX', 'X là 10, IX là 9, được 19.', 'X is 10 and IX is 9, which makes 19.'),
            n('XVIII', 'Số này dài nhất nhưng chỉ là 18. Nhiều dấu chưa chắc là số lớn.', 'This is the longest, but it is only 18. More signs do not mean a larger number.'), // lỗi: nhiều dấu hơn là lớn hơn
            n('XVII', 'Số này là 17. Con đổi cả bốn số ra số thường rồi so.', 'This is 17. Change all four into ordinary numbers and compare.'), // lỗi: thấy V nên coi là lớn
            n('XII', 'Số này là 12. Con xem phần đứng sau X của từng số.', 'This is 12. Look at what comes after the X in each number.')], // lỗi: đếm số dấu I
          'Đổi ra số thường: XII = 12, XVII = 17, XVIII = 18, XIX = 19.', 'Change them into ordinary numbers: XII = 12, XVII = 17, XVIII = 18, XIX = 19.'),
        q('ro-clock-de1', 'explain', 'm3-roman', 2, 'Đồng hồ trong hình chỉ mấy giờ?', 'What time does the clock show?',
          [
            o('5 giờ 10 phút', '5:10', 'Kim ngắn vừa qua V là 5 giờ. Kim dài chỉ II là 10 phút.', 'The short hand is just past V, so the hour is 5. The long hand at II means 10 minutes.'),
            o('5 giờ 2 phút', '5:02', 'II là số 2, nhưng kim dài chỉ số 2 không phải 2 phút. Mỗi số là 5 phút.', 'II is 2, but the long hand at 2 is not 2 minutes. Each number is 5 minutes.'), // lỗi: quên nhân 5
            o('6 giờ 10 phút', '6:10', 'Kim ngắn chưa tới VI. Con lấy số kim ngắn vừa đi qua.', 'The short hand has not reached VI. Use the number it has just passed.'), // lỗi: lấy số kim ngắn sắp tới
            o('2 giờ 25 phút', '2:25', 'Cách này đổi chỗ hai kim. Kim ngắn chỉ giờ, kim dài chỉ phút.', 'This swaps the hands. The short hand shows hours, the long hand minutes.')], // lỗi: đổi hai kim
          'V là 5, II là 2. Kim ngắn vừa qua số 5, kim dài chỉ số 2: 2 × 5 = 10 phút.', 'V is 5 and II is 2. The short hand is just past 5 and the long hand is at 2: 2 × 5 = 10 minutes.', FIG.roman),
        q('ro-clock-de2', 'what-if', 'm3-roman', 0, 'Kim dài đang chỉ III. Lát nữa kim dài chỉ VIII lần đầu tiên. Khi đó đã qua bao nhiêu phút?', 'The long hand points to III. Later it reaches VIII for the first time. How many minutes have passed?',
          [
            o('25 phút', '25 minutes', 'Từ số 3 đến số 8 là 5 số, mỗi số 5 phút.', 'From 3 to 8 is 5 numbers, and each is 5 minutes.'),
            o('5 phút', '5 minutes', 'Cách này mới đếm số bước từ III đến VIII. Mỗi bước là mấy phút?', 'This only counts the steps from III to VIII. How many minutes is each step?'), // lỗi: quên nhân 5
            o('40 phút', '40 minutes', 'Kim dài chỉ VIII đúng là phút 40. Nhưng lúc đầu nó không ở XII.', 'The long hand at VIII is minute 40. But it did not start at XII.'), // lỗi: tính từ XII
            o('55 phút', '55 minutes', 'Cách này cộng 15 với 40. Con tìm xem kim dài đã đi thêm bao xa.', 'This adds 15 and 40. Find how far the long hand has moved.')], // lỗi: cộng hai số phút
          'III là phút 15, VIII là phút 40. 40 − 15 = 25 phút.', 'III is minute 15 and VIII is minute 40. 40 − 15 = 25 minutes.', FIG.romanMin)
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3BoSungDrills };
})(typeof window === 'undefined' ? globalThis : window);
