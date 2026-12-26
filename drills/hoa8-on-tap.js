/* Ôn tập kĩ năng Hoá học 8 (KHTN 8): 23 kĩ năng c8-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 46 câu, 5 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 11 bài lessons/c8-*. Số liệu thí nghiệm là số giả sử.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/hoahoc7-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-hoa8-on-tap.test.js.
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
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Số thập phân: tiếng Việt dấu phẩy, tiếng Anh dấu chấm, cùng một chỗ. */
  function num(x, y, s, a) {
    if (s.indexOf(',') < 0) return tx(x, y, s, a);
    return '<g class="bi-svg">' + tx(x, y, s, a, INK, 'vi') + tx(x, y, s.replace(',', '.'), a, INK, 'en en-swap') + '</g>';
  }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối. */
  function table(edges, heads, rows, rowH) {
    var H0 = 58, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = box(x0, y0, x1 - x0, H0, '#e0f2fe', LINE), rh = rowH || 40;
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += h[0] === h[1] ? tx(mid(i), y0 + 36, h[0]) : t2(mid(i), y0 + 24, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + H0 + k * rh;
      s += box(x0, y, x1 - x0, rh, '#ffffff', LINE);
      row.forEach(function (c, i) { s += Array.isArray(c) ? t2(mid(i), y + rh / 2 - 5, c[0], c[1]) : num(mid(i), y + rh / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + H0 + rows.length * rh, LINE, 2); });
    return s;
  }

  var FIG = {};

  /* Nhãn lọ dung dịch: có tên, công thức, thể tích, kí hiệu ăn mòn; thiếu nồng độ. */
  FIG.label = fig(222,
    box(30, 22, 340, 178, '#ffffff', INK, 8) + tx(48, 60, 'Sodium hydroxide', 'start') + tx(48, 96, 'NaOH', 'start') + t2(48, 130, 'Dung dịch, 500 mL', 'Solution, 500 mL', 'start') +
      path('M310 44 L356 90 L310 136 L264 90 Z', '#ffffff', '#dc2626', 5) +
      path('M296 66 L326 72 L325 79 L295 73 Z', '#ffffff', INK, 2) + dot(327, 84, 2.5, INK) + dot(327, 93, 2.5, INK) +
      path('M288 104 L318 104 L322 109 L327 104 L334 104 L334 112 L288 112 Z', INK, INK, 1) +
      t2(310, 162, 'Ăn mòn', 'Corrosive'),
    'Nhãn lọ ghi: Sodium hydroxide, NaOH, dung dịch, 500 mL, kí hiệu cảnh báo ăn mòn.',
    'The bottle label reads: Sodium hydroxide, NaOH, solution, 500 mL, with a corrosive warning sign.');

  /* Đun ống nghiệm: ống dài 150, kẹp cách miệng 50 (1/3), đáy ống ở 2/3 ngọn lửa (cao 78, chân lửa y = 250). */
  FIG.heating = (function () {
    var L = 150, a = 35 * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), bx = 170, by = 250 - 78 * 2 / 3, w = 13, nx = -uy, ny = ux;
    var p = function (d, k) { return r1(bx + ux * d + nx * k) + ' ' + r1(by + uy * d + ny * k); };
    var cx = bx + ux * 100, cy = by + uy * 100;
    return fig(320,
      path('M170 250 C146 226 156 200 170 172 C184 200 194 226 170 250 Z', '#fdba74', '#ea580c', 2, ' data-part="flame"') +
        box(163, 250, 14, 14, '#e2e8f0', INK) + path('M140 300 L148 264 L192 264 L200 300 Z', '#bfdbfe', INK) +
        path('M' + p(0, w) + ' L' + p(L, w) + ' L' + p(L, -w) + ' L' + p(0, -w) + ' A13 13 0 0 0 ' + p(0, w) + ' Z', '#ffffff', INK, 2) +
        path('M' + p(0, w) + ' L' + p(38, w) + ' L' + p(62, -w) + ' L' + p(0, -w) + ' A13 13 0 0 0 ' + p(0, w) + ' Z', '#93c5fd', INK, 1) +
        ln(bx, by, bx + ux * L, by + uy * L, 'none', 0.1, ' data-part="axis"') +
        ln(cx + nx * 20, cy + ny * 20, cx - nx * 95, cy - ny * 95, '#92400e', 9, ' data-part="clamp"') +
        dot(352, 98, 24, '#fde68a', INK) + path('M318 176 C320 136 384 136 386 176 Z', '#a7f3d0', INK) + tx(352, 204, 'An') +
        t2(284, 272, 'Đèn cồn', 'Alcohol lamp') +
        t2(110, 40, 'Kẹp ống', 'Clamp'),
      'Ống nghiệm nghiêng trên đèn cồn. Kẹp cách miệng ống một phần ba chiều dài ống. Đáy ống ở hai phần ba ngọn lửa tính từ dưới lên. Miệng ống chếch lên bên phải, nơi bạn An ngồi.',
      'A tilted test tube over an alcohol lamp. The clamp is one third of the tube length from the mouth. The bottom is two thirds of the way up the flame. The mouth slants up to the right, where An is sitting.');
  })();

  /* Mạch LED: chốt đỏ (+) nối tới đầu (−) của LED, chốt đen (−) qua điện trở tới đầu (+). */
  FIG.led = fig(250,
    box(18, 40, 120, 176, '#e2e8f0', INK, 10) + t2(66, 80, 'Đỏ (+)', 'Red (+)') + t2(66, 164, 'Đen (−)', 'Black (−)') +
      ln(134, 86, 222, 86, INK, 3) + ln(278, 86, 360, 86, INK, 3) + ln(360, 86, 360, 170, INK, 3) + ln(360, 170, 290, 170, INK, 3) + ln(210, 170, 134, 170, INK, 3) +
      dot(138, 86, 9, '#dc2626') + dot(138, 170, 9, '#0f172a') +
      dot(250, 86, 28, '#fef9c3') + ln(222, 86, 278, 86, INK, 3) + path('M264 70 L264 102 L238 86 Z', '#facc15', INK, 2, ' data-part="led"') + ln(238, 70, 238, 102, INK, 4) +
      tx(250, 48, 'LED') + tx(206, 76, '−') + tx(294, 76, '+') +
      box(210, 156, 80, 28, '#ffffff', INK) + t2(250, 208, 'Điện trở', 'Resistor'),
    'Sơ đồ mạch: chốt đỏ (+) của nguồn nối tới đầu (−) của đèn LED; đầu (+) của LED nối qua điện trở về chốt đen (−).',
    'Circuit diagram: the red (+) terminal of the supply joins the (−) end of the LED; the (+) end of the LED goes through the resistor to the black (−) terminal.');

  function ball(x, y, s) { return dot(x, y, 19, s === 'H' ? '#ffffff' : '#fecaca', INK, ' data-atom="' + s + '"') + tx(x, y + 7, s); }
  /* 2 H₂O₂ → 2 H₂O + một ô che. */
  FIG.peroxide = fig(296,
    t2(200, 32, 'Trước phản ứng', 'Before') + [50, 236].map(function (x) { return ball(x, 100, 'H') + ball(x + 38, 100, 'O') + ball(x + 76, 100, 'O') + ball(x + 114, 100, 'H'); }).join('') +
      path('M200 130 L200 158 M190 148 L200 160 L210 148', 'none', SOFT, 4) + t2(200, 184, 'Sau phản ứng', 'After') +
      [74, 200].map(function (x) { return ball(x - 31, 262, 'H') + ball(x + 31, 262, 'H') + ball(x, 240, 'O'); }).join('') +
      box(286, 220, 90, 56, '#e2e8f0', INK, 8, ' stroke-dasharray="6 5"') + tx(331, 255, '?'),
    'Trước phản ứng: hai phân tử, mỗi phân tử gồm H, O, O, H nối nhau. Sau phản ứng: hai phân tử nước, mỗi phân tử gồm một O nối hai H, và một ô che ghi dấu hỏi.',
    'Before: two molecules, each with H, O, O, H joined in a row. After: two water molecules, each with one O joined to two H, and a covered box with a question mark.');

  /* Hai nhiệt kế 10–50 °C, 4,5 đơn vị vẽ cho 1 °C, vạch chia 2 °C. */
  function thermo(x, T, vi, en, part) {
    var Y = function (t) { return 236 - (t - 10) * 4.5; }, s = '';
    for (var t = 10; t <= 50; t += 2) s += ln(x + 12, Y(t), x + (t % 10 ? 20 : 28), Y(t), INK, t % 10 ? 1.5 : 2.5);
    [10, 20, 30, 40, 50].forEach(function (v) { s += tx(x + 34, Y(v) + 7, String(v), 'start'); });
    return s + box(x - 10, 44, 20, 206, '#ffffff', INK, 10) + '<rect data-part="' + part + '" x="' + (x - 5) + '" y="' + Y(T) + '" width="10" height="' + r1(250 - Y(T)) + '" fill="#dc2626"/>' + dot(x, 256, 16, '#dc2626') + t2(x + 14, 298, vi, en);
  }
  FIG.thermo = fig(334, tx(200, 32, '°C') + thermo(80, 24, 'Lúc đầu', 'Before', 'before') + thermo(270, 38, 'Lúc sau', 'After', 'after'),
    'Hai nhiệt kế chia từ 10 đến 50 độ C, mỗi vạch nhỏ 2 độ. Lúc đầu cột đỏ ở vạch nhỏ thứ hai trên số 20. Lúc sau cột đỏ ở vạch nhỏ ngay dưới số 40.',
    'Two thermometers marked from 10 to 50 degrees C, each small mark 2 degrees. Before, the red column is at the second small mark above 20. After, it is at the small mark just below 40.');

  /* Trục đồ thị: gốc (x0, y0). */
  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5) + path('M' + (x1 - 9) + ' ' + (y0 - 6) + ' L' + x1 + ' ' + y0 + ' L' + (x1 - 9) + ' ' + (y0 + 6) + ' M' + (x0 - 6) + ' ' + (y1 + 9) + ' L' + x0 + ' ' + y1 + ' L' + (x0 + 6) + ' ' + (y1 + 9), 'none', INK, 2.5); }
  function poly(pts, c, part) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/>'; }

  /* Khí thu được theo phút: tăng 20 mL mỗi phút, từ phút 4 (tắt đèn) thì ngang. */
  FIG.lampOff = (function () {
    var X = function (t) { return 66 + t * 48; }, Y = function (v) { return 266 - v * 1.7; }, s = t2(14, 32, 'Khí thu được (mL)', 'Gas collected (mL)', 'start');
    [20, 40, 60, 80].forEach(function (v) { s += ln(66, Y(v), 372, Y(v), '#cbd5e1', 1.5) + tx(58, Y(v) + 7, String(v), 'end'); });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (t) { s += ln(X(t), 266, X(t), 272, INK, 2) + tx(X(t), 292, String(t)); });
    return fig(350, s + axes(66, 266, 384, 72) + ln(X(4), 266, X(4), 84, '#ea580c', 2.5, ' stroke-dasharray="6 5" data-part="off"') +
      poly([0, 1, 2, 3, 4, 5, 6].map(function (t) { return [X(t), Y(Math.min(t, 4) * 20)]; }), '#2563eb', 'gas') +
      t2(X(4) + 8, 212, 'Tắt đèn', 'Lamp off', 'start') + t2(225, 316, 'Thời gian (phút)', 'Time (minutes)'),
      'Đồ thị lượng khí theo thời gian. Từ phút 0 đến phút 4 đường đi lên đều tới 80 mL. Từ phút 4, lúc tắt đèn, đến phút 6 đường nằm ngang.',
      'Graph of gas against time. From minute 0 to 4 the line rises steadily to 80 mL. From minute 4, when the lamp is turned off, to minute 6 it is flat.');
  })();

  FIG.samples = fig(256, table([14, 74, 200, 292, 386], [['Mẫu', 'Item'], ['Chất', 'Substance'], ['m (g)', 'm (g)'], ['M', 'M']],
    [['A', 'C₆H₁₂O₆', '90', '180'], ['B', 'H₂', '2', '2'], ['C', 'H₂O', '36', '18'], ['D', 'CO₂', '66', '44']]),
    'Bảng bốn mẫu. A: C₆H₁₂O₆, 90 g, M = 180. B: H₂, 2 g, M = 2. C: H₂O, 36 g, M = 18. D: CO₂, 66 g, M = 44.',
    'Table of four samples. A: C₆H₁₂O₆, 90 g, M = 180. B: H₂, 2 g, M = 2. C: H₂O, 36 g, M = 18. D: CO₂, 66 g, M = 44.');

  /* Phòng máy: ống NH₃ ở giữa tường trái, máy đo A sát trần, B sát sàn. */
  FIG.room = fig(250,
    box(20, 20, 360, 210, '#ffffff', INK) + box(22, 128, 150, 22, '#cbd5e1', INK) + path('M172 132 l12 -6 M174 139 l16 0 M172 146 l12 6', 'none', '#16a34a', 3) +
      t2(96, 86, 'Ống khí NH₃', 'NH₃ gas pipe') +
      box(300, 28, 50, 34, '#fde68a', INK, 6, ' data-part="A"') + tx(325, 52, 'A') + box(300, 188, 50, 34, '#fde68a', INK, 6, ' data-part="B"') + tx(325, 212, 'B') +
      t2(296, 86, 'sát trần', 'near ceiling') + t2(296, 150, 'sát sàn', 'near floor'),
    'Phòng máy có ống khí NH₃ ở giữa tường trái. Vị trí A ở sát trần, vị trí B ở sát sàn.',
    'An engine room with an NH₃ gas pipe halfway up the left wall. Position A is near the ceiling, position B is near the floor.');

  /* Bốn cốc vạch chia cùng tiết diện: cao 0,3 đơn vị vẽ cho 1 mL. */
  FIG.beakers = (function () {
    var s = '';
    [['A', 300, '0,18'], ['B', 100, '0,07'], ['C', 200, '0,18'], ['D', 400, '0,24']].forEach(function (c, i) {
      var x = 104 + i * 82, h = c[1] * 0.3;
      s += '<rect data-part="' + c[0] + '" x="' + (x - 26) + '" y="' + r1(180 - h) + '" width="52" height="' + r1(h) + '" fill="#93c5fd"/>' + path('M' + (x - 26) + ' 48 L' + (x - 26) + ' 180 L' + (x + 26) + ' 180 L' + (x + 26) + ' 48', 'none', INK, 3) +
        tx(x, 36, c[0]) + tx(x, 210, String(c[1])) + num(x, 244, c[2]);
    });
    return fig(260, s + tx(14, 210, 'mL', 'start') + tx(14, 244, 'mol', 'start'),
      'Bốn cốc dung dịch. A: 300 mL, 0,18 mol. B: 100 mL, 0,07 mol. C: 200 mL, 0,18 mol. D: 400 mL, 0,24 mol.',
      'Four beakers of solution. A: 300 mL, 0.18 mol. B: 100 mL, 0.07 mol. C: 200 mL, 0.18 mol. D: 400 mL, 0.24 mol.');
  })();

  function scale(x, reading, vi, en, bubbles) {
    var s = t2(x, 32, vi, en) + '<rect x="' + (x - 38) + '" y="118" width="76" height="50" fill="#bfdbfe"/>' + path('M' + (x - 38) + ' 84 L' + (x - 38) + ' 168 L' + (x + 38) + ' 168 L' + (x + 38) + ' 84', 'none', INK, 3);
    if (bubbles) { s += path('M' + (x - 20) + ' 168 L' + (x - 14) + ' 150 L' + (x + 8) + ' 147 L' + (x + 18) + ' 168 Z', '#d6d3d1', INK); [[-12, 138], [4, 130], [14, 140], [-2, 112], [10, 96]].forEach(function (b) { s += dot(x + b[0], b[1], 4, '#ffffff', '#2563eb'); }); }
    return s + box(x - 60, 170, 120, 10, '#cbd5e1', INK) + box(x - 72, 180, 144, 52, '#e2e8f0', INK, 8) + box(x - 54, 190, 108, 32, '#ffffff', INK, 4) + num(x, 213, reading);
  }
  FIG.balance = fig(250, scale(104, '186,4 g', 'Lúc đầu', 'Before', true) + scale(296, '184,2 g', 'Hết sủi bọt', 'Bubbling over', false),
    'Cốc hở đặt trên cân. Lúc đầu, viên đá vôi đang sủi bọt, cân chỉ 186,4 g. Khi hết sủi bọt, cân chỉ 184,2 g.',
    'An open beaker on a balance. Before, a piece of limestone is bubbling and the balance reads 186.4 g. When the bubbling is over, it reads 184.2 g.');

  /* Cột đôi: 3,6 đơn vị vẽ cho 1 g. */
  FIG.batches = (function () {
    var s = box(18, 16, 18, 18, '#cbd5e1', INK) + t2(46, 32, 'Lí thuyết (g)', 'Theoretical (g)', 'start') + box(208, 16, 18, 18, '#34d399', INK) + t2(236, 32, 'Thực tế (g)', 'Actual (g)', 'start') + ln(20, 270, 380, 270, INK, 2.5);
    [['A', 20, 15], ['B', 30, 24], ['C', 40, 30], ['D', 50, 35]].forEach(function (b, i) {
      var x = 34 + i * 88;
      s += box(x, 270 - b[1] * 3.6, 34, b[1] * 3.6, '#cbd5e1', INK, 0, ' data-lt="' + b[0] + '"') + box(x + 36, 270 - b[2] * 3.6, 34, b[2] * 3.6, '#34d399', INK, 0, ' data-tt="' + b[0] + '"') +
        tx(x + 17, 264 - b[1] * 3.6, String(b[1])) + tx(x + 53, 264 - b[2] * 3.6, String(b[2])) + tx(x + 35, 294, b[0]);
    });
    return fig(306, s, 'Biểu đồ cột bốn mẻ, lí thuyết và thực tế theo gam. A: 20 và 15. B: 30 và 24. C: 40 và 30. D: 50 và 35.',
      'Bar chart of four batches, theoretical and actual mass in grams. A: 20 and 15. B: 30 and 24. C: 40 and 30. D: 50 and 35.');
  })();

  /* Hai đường V = Vmax(1 − e^(−kt)) cùng Vmax. */
  FIG.rates = (function () {
    var curve = function (k) { var p = []; for (var t = 0; t <= 300; t += 10) p.push([60 + t, 250 - 150 * (1 - Math.exp(-k * t))]); return p; };
    return fig(310, t2(14, 32, 'Thể tích khí', 'Gas volume', 'start') + axes(60, 250, 384, 70) + poly(curve(0.05), '#dc2626', 'c1') + poly(curve(0.017), '#2563eb', 'c2') +
      tx(84, 128, '1', 'middle', '#dc2626') + tx(150, 164, '2', 'middle', '#2563eb') + t2(222, 276, 'Thời gian', 'Time'),
      'Đồ thị thể tích khí theo thời gian. Đường 1 đi lên dốc hơn đường 2 lúc đầu. Về sau hai đường nằm ngang ở cùng một mức.',
      'Graph of gas volume against time. Line 1 rises more steeply than line 2 at first. Later both lines level off at the same height.');
  })();

  FIG.catalyst = fig(256, table([20, 144, 262, 380], [['Chất', 'Substance'], ['Trước (g)', 'Before (g)'], ['Sau (g)', 'After (g)']],
    [['X', '8,0', '2,0'], ['Y', '0,0', '4,0'], ['Z', '1,5', '1,5'], ['T', '0,0', '2,0']]),
    'Bảng khối lượng trước và sau phản ứng, theo gam. X: 8,0 và 2,0. Y: 0,0 và 4,0. Z: 1,5 và 1,5. T: 0,0 và 2,0.',
    'Table of mass before and after the reaction, in grams. X: 8.0 and 2.0. Y: 0.0 and 4.0. Z: 1.5 and 1.5. T: 0.0 and 2.0.');

  /* Thang pH 0–14, 24 đơn vị vẽ cho 1 pH; không tô màu quỳ. */
  FIG.phScale = (function () {
    var s = tx(26, 38, 'pH') + box(32, 104, 336, 22, '#e2e8f0', INK), i;
    for (i = 0; i <= 14; i++) s += ln(32 + i * 24, 126, 32 + i * 24, i % 2 ? 134 : 140, INK, 2) + (i % 2 ? '' : tx(32 + i * 24, 162, String(i)));
    [['A', 3], ['B', 5], ['C', 7], ['D', 10]].forEach(function (m) { var x = 32 + m[1] * 24; s += tx(x, 66, m[0]) + path('M' + x + ' 102 L' + (x - 8) + ' 84 L' + (x + 8) + ' 84 Z', '#7c3aed', '#7c3aed', 1, ' data-ph="' + m[0] + '"'); });
    return fig(178, s, 'Thang pH từ 0 đến 14, mỗi vạch 1 đơn vị. A ở 3, B ở 5, C ở 7, D ở 10.', 'A pH scale from 0 to 14, one unit per mark. A is at 3, B at 5, C at 7, D at 10.');
  })();

  /* pH khi nhỏ v mL NaOH 0,1 M vào 20 mL HCl 0,1 M (tính theo lượng còn dư, 25 °C). */
  function ph(v) {
    var d = (20 - v) * 0.1 / (20 + v), h = d / 2 + Math.sqrt(d * d / 4 + 1e-14);
    return -Math.log(h) / Math.LN10;
  }
  FIG.titration = (function () {
    var X = function (v) { return 60 + v * 7.8; }, Y = function (p) { return 262 - p * 13; }, s = tx(60, 40, 'pH'), pts = [], v;
    [2, 4, 6, 8, 10, 12, 14].forEach(function (p) { s += ln(60, Y(p), 372, Y(p), p === 7 ? INK : '#cbd5e1', 1.5); if (p % 4 === 2 || p === 14) s += tx(50, Y(p) + 7, String(p), 'end'); });
    s += ln(60, Y(7), 372, Y(7), SOFT, 2, ' stroke-dasharray="4 4"') + tx(384, Y(7) + 7, '7');
    [0, 10, 20, 30, 40].forEach(function (m) { s += ln(X(m), 262, X(m), 268, INK, 2) + tx(X(m), 288, String(m)); });
    for (v = 0; v <= 40.001; v += v > 18.9 && v < 21 ? 0.1 : 1) { v = Math.round(v * 10) / 10; pts.push([X(v), Y(ph(v))]); }
    return fig(346, s + axes(60, 262, 384, 56) + poly(pts, '#2563eb', 'ph') + ln(X(15), 262, X(15), 80, '#ea580c', 2.5, ' stroke-dasharray="6 5" data-part="mark"') + tx(X(15), 74, 'M', 'middle', '#ea580c') +
      t2(218, 312, 'Dung dịch NaOH đã nhỏ (mL)', 'NaOH solution added (mL)'),
      'Đồ thị pH theo lượng dung dịch NaOH đã nhỏ. pH từ 1 tăng chậm, vượt mức 7 ở 20 mL rồi lên trên 12. Vạch M ở giữa 10 mL và 20 mL.',
      'Graph of pH against the amount of NaOH solution added. The pH rises slowly from 1, passes 7 at 20 mL, then goes above 12. Mark M is halfway between 10 mL and 20 mL.');
  })();

  FIG.ions = (function () {
    var H = [[120, 100], [206, 150], [282, 206]], OH = [[196, 90], [280, 112], [128, 168], [206, 212], [140, 230]], s = '<rect x="80" y="62" width="240" height="198" fill="#dbeafe"/>' + path('M80 34 L80 260 L320 260 L320 34', 'none', INK, 4);
    H.forEach(function (p) { s += dot(p[0], p[1], 24, '#ffffff', '#ea580c', ' data-ion="H"') + tx(p[0], p[1] + 7, 'H⁺'); });
    OH.forEach(function (p) { s += dot(p[0], p[1], 27, '#ffffff', '#7c3aed', ' data-ion="OH"') + tx(p[0], p[1] + 7, 'OH⁻'); });
    return fig(276, s, 'Cốc dung dịch vẽ ba ion H⁺ và năm ion OH⁻.', 'A beaker of solution drawn with three H⁺ ions and five OH⁻ ions.');
  })();

  FIG.oxideTest = fig(256, table([24, 124, 250, 376], [['Oxide', 'Oxide'], ['+ HCl', '+ HCl'], ['+ NaOH', '+ NaOH']],
    [['P', 'yes', 'no'], ['Q', 'no', 'yes'], ['R', 'yes', 'yes'], ['T', 'no', 'no']].map(function (r) { return r.map(function (c) { return c === 'yes' ? '✓' : c === 'no' ? '–' : c; }); })),
    'Bảng thử bốn oxide; dấu tích là có phản ứng, gạch ngang là không. P: có với HCl, không với NaOH. Q: không với HCl, có với NaOH. R: có với cả hai. T: không với cả hai.',
    'Test table for four oxides; a tick means it reacts, a dash means it does not. P: reacts with HCl, not with NaOH. Q: not with HCl, reacts with NaOH. R: reacts with both. T: reacts with neither.');

  FIG.solubility = fig(270, table([24, 164, 270, 376], [['Gốc acid', 'Radical'], ['Na⁺', 'Na⁺'], ['Ca²⁺', 'Ca²⁺']], [['−NO₃', 't', 't'], ['=CO₃', 't', 'k'], ['≡PO₄', 't', 'k']]) +
    t2(100, 220, 't: tan', 't: soluble') + t2(290, 220, 'k: không tan', 'k: insoluble'),
    'Trích bảng tính tan. Gốc nitrate: tan với Na⁺ và Ca²⁺. Gốc carbonate: tan với Na⁺, không tan với Ca²⁺. Gốc phosphate: tan với Na⁺, không tan với Ca²⁺.',
    'Part of a solubility table. Nitrate: soluble with Na⁺ and Ca²⁺. Carbonate: soluble with Na⁺, insoluble with Ca²⁺. Phosphate: soluble with Na⁺, insoluble with Ca²⁺.');

  FIG.bag = fig(230, path('M96 26 L304 26 L296 42 L312 206 L88 206 L104 42 Z', '#fef3c7', '#92400e', 3) + ln(104, 42, 296, 42, '#92400e', 2, ' stroke-dasharray="6 4"') +
    t2(200, 78, 'Phân bón', 'Fertilizer') + tx(200, 140, 'NPK 10-25-15') + t2(200, 170, 'Khối lượng: 40 kg', 'Mass: 40 kg'),
    'Bao phân bón ghi NPK 10-25-15, khối lượng 40 kg.', 'A fertilizer bag marked NPK 10-25-15, mass 40 kg.');

  /* Cột: 1 đơn vị vẽ cho 1 kg rau. */
  FIG.dose = (function () {
    var s = t2(14, 32, 'Rau thu được (kg)', 'Vegetables harvested (kg)', 'start') + ln(30, 270, 380, 270, INK, 2.5);
    [[5, 140], [10, 180], [15, 180], [20, 150]].forEach(function (b, i) { var x = 48 + i * 84; s += box(x, 270 - b[1], 52, b[1], '#86efac', '#15803d', 0, ' data-dose="' + b[0] + '"') + tx(x + 26, 264 - b[1], String(b[1])) + tx(x + 26, 294, String(b[0])); });
    return fig(350, s + t2(205, 318, 'Phân đã bón (kg)', 'Fertilizer used (kg)'),
      'Biểu đồ cột. Bón 5 kg phân thu 140 kg rau; 10 kg thu 180 kg; 15 kg thu 180 kg; 20 kg thu 150 kg.',
      'Bar chart. 5 kg of fertilizer gives 140 kg of vegetables; 10 kg gives 180 kg; 15 kg gives 180 kg; 20 kg gives 150 kg.');
  })();

  /* ---------- câu hỏi ---------- */
  KL.hoa8Drills = [
    { id: 'hoa8-an-toan-phan-ung', title: { vi: 'Ôn tập · An toàn phòng thí nghiệm, phản ứng hoá học', en: 'Review · Lab safety and chemical reactions' }, goal: GOAL,
      levels: [
        lv('c8-ls-chem', 'Đọc nhãn, dùng hoá chất và dụng cụ an toàn', 'Reading labels, handling chemicals and glassware safely'),
        lv('c8-ls-elec', 'Dùng thiết bị điện trong phòng thí nghiệm', 'Using electrical equipment in the lab'),
        lv('c8-rx-change', 'Biến đổi vật lí và biến đổi hoá học', 'Physical and chemical changes'),
        lv('c8-rx-atoms', 'Bảo toàn nguyên tử, phương trình chữ', 'Conservation of atoms, word equations'),
        lv('c8-rx-energy', 'Phản ứng toả nhiệt, phản ứng thu nhiệt', 'Exothermic and endothermic reactions')],
      questions: [
        q('c8-ls-chem-de1', 'real-world', 'c8-lab-safety', 1,
          'Hình vẽ nhãn của một lọ dung dịch. So với nhãn đầy đủ, nhãn này còn thiếu thông tin nào?', 'The picture shows the label of a bottle of solution. Compared with a complete label, what is missing?',
          [
            o('Nồng độ của dung dịch', 'The concentration', 'Nhãn chỉ ghi “dung dịch”, chưa cho biết loãng hay đặc.', 'The label only says “solution”, so nobody can tell whether it is dilute or concentrated.'),
            o('Tên của hoá chất', 'The name of the chemical', 'Dòng trên cùng của nhãn đã có thông tin này. Đọc lại từng dòng trên nhãn nhé.', 'The top line already gives this. Read the label again line by line.'), // lỗi: bỏ sót tên tiếng Anh
            o('Công thức hoá học', 'The chemical formula', 'Thông tin này có rồi, đó là dòng gồm kí hiệu các nguyên tố. Tìm thứ chưa có dòng nào nói tới.', 'This is there: it is the line made of element symbols. Look for something that no line mentions.'), // lỗi: không nhận ra công thức
            o('Kí hiệu cảnh báo', 'The warning sign', 'Hình thoi viền đỏ chính là kí hiệu này. Đối chiếu tiếp các dòng chữ bên trái.', 'The red-edged diamond is this sign. Now check the lines of text on the left.')], // lỗi: không nhận ra kí hiệu ăn mòn
          'Nhãn lọ dung dịch cần có cả nồng độ, vì dung dịch loãng và đặc nguy hiểm khác nhau. Lọ này có chất ăn mòn nên chỉ thầy cô mở.',
          'The label of a solution must also give the concentration, because dilute and concentrated solutions are not equally dangerous. This one is corrosive, so only the teacher opens it.', FIG.label),
        q('c8-ls-chem-de2', 'find-error', 'c8-lab-safety', 0,
          'Khoa vẽ lại cảnh thầy đun ống nghiệm trên đèn cồn. So với quy tắc an toàn, hình vẽ sai ở đâu?', 'Khoa draws the teacher heating a test tube over an alcohol lamp. Which part of the drawing breaks the safety rules?',
          [
            o('Hướng của miệng ống', 'Where the mouth points', 'Miệng ống chếch về phía An. Chất lỏng sôi có thể bắn vào bạn ấy.', 'The mouth slants towards An. Boiling liquid could splash out at An.'),
            o('Chỗ kẹp ống nghiệm', 'Where the clamp grips', 'Chỗ kẹp cách miệng ống một phần ba chiều dài, đúng quy tắc. Xem tiếp hai đầu ống.', 'The clamp is one third of the length from the mouth, as the rule says. Now check both ends of the tube.'), // lỗi: nhớ sai vị trí kẹp
            o('Vị trí của đáy ống', 'Where the bottom sits', 'Đáy ống ở khoảng hai phần ba ngọn lửa và không chạm bấc, vậy là đúng. Xem đầu còn lại của ống.', 'The bottom is about two thirds of the way up the flame and off the wick, which is right. Check the other end.'), // lỗi: nhớ sai vị trí đáy ống
            o('Hình vẽ không có lỗi', 'The drawing has no error', 'Kẹp ống và đáy ống mới là hai điểm phải xem. Còn một điểm nữa liên quan tới người ngồi gần.', 'The clamp and the bottom are only two of the things to check. One more concerns the people nearby.')], // lỗi: bỏ sót quy tắc thứ ba
          'Đun ống nghiệm cần ba điều: kẹp ở một phần ba từ miệng ống, đáy ống ở hai phần ba ngọn lửa, miệng ống hướng về phía không có người. Đèn cồn chỉ do thầy cô dùng.',
          'Heating a test tube has three rules: clamp one third from the mouth, keep the bottom two thirds up the flame, and point the mouth away from people. Only the teacher uses an alcohol lamp.', FIG.heating),
        q('c8-ls-elec-de1', 'find-error', 'c8-lab-safety', 3,
          'Thầy đã bật nguồn một chiều mà đèn LED trong sơ đồ không sáng. Nguồn, dây, LED và điện trở đều tốt. Thầy cần sửa gì?', 'The teacher has switched on the DC supply, but the LED in the diagram stays dark. The supply, wires, LED and resistor all work. What should the teacher change?',
          [
            o('Đảo lại hai đầu đèn LED', 'Turn the LED around', 'Đầu (+) của LED phải nối về phía chốt đỏ, vì chốt đỏ là cực dương.', 'The (+) end of the LED must go to the red terminal, because red is the positive pole.'),
            o('Bỏ điện trở ra khỏi mạch', 'Take out the resistor', 'Điện trở giữ cho dòng điện nhỏ để bảo vệ LED. Bỏ đi thì LED dễ hỏng. Xem lại các dấu (+), (−).', 'The resistor keeps the current small and protects the LED. Without it the LED may burn out. Look again at the (+) and (−) signs.'), // lỗi: tưởng điện trở chặn hết dòng điện
            o('Tăng số vôn lên cao nhất', 'Set the highest voltage', 'Tăng số vôn dễ làm hỏng LED mà chưa chữa đúng chỗ. So cực của LED với cực của nguồn.', 'A higher voltage may damage the LED and does not fix the cause. Compare the poles of the LED with those of the supply.'), // lỗi: tưởng thiếu điện áp
            o('Đưa điện trở sang cạnh chốt đỏ', 'Move the resistor next to red', 'Trong mạch nối tiếp, điện trở đứng chỗ nào cũng có tác dụng như nhau. Xem lại cách nối LED.', 'In a series circuit the resistor works the same in any place. Check how the LED is connected.')], // lỗi: tưởng vị trí điện trở quyết định
          'Chốt đỏ là cực dương, chốt đen là cực âm. LED phải mắc đúng cực và nối tiếp với điện trở bảo vệ. Thầy tắt nguồn trước khi sửa mạch.',
          'Red is the positive pole and black is the negative pole. An LED needs the right polarity and a protective resistor in series. The teacher switches the supply off before changing the circuit.', FIG.led),
        q('c8-ls-elec-de2', 'explain', 'c8-lab-safety', 2,
          'Nhóm con ước lượng dòng điện trong mạch khoảng 0,4 A. Ampe kế có ba thang 50 mA, 250 mA và 3 A, biết 1 A = 1000 mA. Nên chọn thang nào?', 'Your group estimates a current of about 0.4 A. The ammeter has three ranges: 50 mA, 250 mA and 3 A, where 1 A = 1000 mA. Which range should you choose?',
          [
            o('Thang 3 A, vì 3 A lớn hơn 0,4 A', '3 A, because 3 A is more than 0.4 A', '0,4 A = 400 mA, vượt cả hai thang nhỏ. Thang này đủ lớn nên ampe kế an toàn.', '0.4 A = 400 mA, which is above both small ranges. This range is large enough to keep the ammeter safe.'),
            o('Thang 250 mA, vì 250 lớn hơn 0,4', '250 mA, because 250 is more than 0.4', 'Hai số này khác đơn vị nên chưa so được. Đổi 0,4 A ra mA rồi so lại.', 'These numbers have different units, so they cannot be compared yet. Change 0.4 A to mA first.'), // lỗi: không đổi đơn vị
            o('Thang 50 mA, vì thang nhỏ đọc rõ hơn', '50 mA, because a small range is clearer', 'Thang nhỏ dễ đọc nhưng dòng điện vượt thang thì hỏng ampe kế. So dòng điện với giới hạn của thang trước.', 'A small range is easy to read, but a current above it can damage the meter. Compare the current with the limit first.'), // lỗi: chỉ nghĩ tới dễ đọc
            o('Thang nào cũng được, vì cùng một ampe kế', 'Any range, because it is the same meter', 'Mỗi thang có một giới hạn riêng. Dòng điện vượt giới hạn đó có thể làm hỏng ampe kế.', 'Each range has its own limit. A current above that limit can damage the meter.')], // lỗi: bỏ qua giới hạn đo
          'Đổi về cùng đơn vị: 0,4 A = 400 mA. Thang đo phải lớn hơn giá trị ước lượng, nên chỉ thang 3 A dùng được.',
          'Use the same unit: 0.4 A = 400 mA. The range must be above the estimated value, so only the 3 A range works.'),
        q('c8-rx-change-de1', 'explain', 'c8-reactions', 2,
          'Hiện tượng nào dưới đây là biến đổi hoá học?', 'Which of these is a chemical change?',
          [
            o('Miếng táo cắt ra bị hoá nâu', 'A cut apple turns brown', 'Chỗ nâu là chất mới tạo thành khi táo gặp không khí, không trắng lại được.', 'The brown part is a new substance formed when the apple meets air. It does not turn white again.'),
            o('Sáp nến chảy lỏng khi nóng', 'Candle wax melts when hot', 'Để nguội, sáp lại đông thành sáp như cũ. Tìm hiện tượng có chất khác hẳn chất ban đầu.', 'When it cools, it sets as the same wax. Look for a case where a different substance appears.'), // lỗi: tưởng cứ có nhiệt là phản ứng
            o('Nước hoa trong lọ hở cạn dần', 'Perfume in an open bottle dries up', 'Nước hoa chỉ chuyển sang thể hơi, vẫn ngửi thấy đúng mùi đó. Biến mất khỏi lọ chưa phải là thành chất khác.', 'The perfume only becomes vapour, and it still smells the same. Leaving the bottle is not turning into another substance.'), // lỗi: tưởng cạn đi là phản ứng
            o('Dây chun bị kéo dãn ra', 'A rubber band is stretched', 'Dây chun chỉ đổi hình dạng, buông tay lại như cũ. Con hỏi xem có chất mới nào không.', 'The band only changes shape and springs back. Ask whether any new substance forms.')], // lỗi: nhầm đổi hình dạng với đổi chất
          'Biến đổi hoá học tạo ra chất mới. Đổi thể và đổi hình dạng là biến đổi vật lí.',
          'A chemical change makes a new substance. Changes of state or shape are physical.'),
        q('c8-rx-change-de2', 'find-error', 'c8-reactions', 1,
          'Tú thả phẩm màu thực phẩm vào nước. Nước đổi sang màu xanh, Tú kết luận ngay là có chất mới. Tú nên kiểm tra thêm bằng cách nào?', 'Tu drops food colouring powder into water. The water turns blue, and Tu decides at once that a new substance has formed. What should Tu check?',
          [
            o('Cho nước bay hơi hết, xem có thu lại phẩm màu không', 'Let the water dry up and see if the colouring comes back', 'Nếu thu lại đúng phẩm màu ban đầu thì nó chỉ hoà tan, không có chất mới.', 'If the same colouring comes back, it only dissolved and no new substance formed.'),
            o('Khuấy thật mạnh, xem màu có lan đều trong cốc không', 'Stir hard and see if the colour spreads evenly', 'Màu lan đều chỉ cho biết phẩm màu đã phân tán khắp cốc, chưa cho biết phẩm màu có thành chất khác không.', 'An even colour only shows that the powder has spread out, not whether it has become something else.'), // lỗi: nhầm trộn đều với phản ứng
            o('Thả thêm phẩm màu, xem nước có xanh đậm hơn không', 'Add more colouring and see if the blue gets darker', 'Nhiều phẩm màu hơn thì màu đậm hơn trong cả hai trường hợp. Cần phép thử cho biết phẩm màu còn hay mất.', 'More powder makes a darker colour in either case. Tu needs a test that shows whether the powder is still there.'), // lỗi: phép thử không phân biệt được
            o('Cân cả cốc, xem trước và sau khi thả có nặng bằng nhau không', 'Weigh everything before and after to see if the mass is equal', 'Tổng khối lượng không đổi dù có phản ứng hay không. Phép cân này chưa trả lời được câu hỏi về chất.', 'The total mass stays the same with or without a reaction, so weighing cannot answer this question.')], // lỗi: tưởng bảo toàn khối lượng chứng minh không phản ứng
          'Đổi màu chỉ là gợi ý. Muốn biết có chất mới hay không, phải xem chất ban đầu còn đó hay đã thành chất khác.',
          'A colour change is only a hint. To know whether there is a new substance, check if the first substance is still there.'),
        q('c8-rx-atoms-de1', 'explain', 'c8-reactions', 0,
          'Thầy cô đốt dây magnesium trong khí oxygen, thu được chất rắn trắng là magnesium oxide. Phương trình chữ nào đúng?', 'The teacher burns magnesium ribbon in oxygen and gets a white solid, magnesium oxide. Which word equation is right?',
          [
            o('magnesium + oxygen → magnesium oxide', 'magnesium + oxygen → magnesium oxide', 'Hai chất phản ứng đứng trước mũi tên, sản phẩm đứng sau.', 'Both reactants come before the arrow and the product comes after it.'),
            o('magnesium oxide → magnesium + oxygen', 'magnesium oxide → magnesium + oxygen', 'Cách này viết ngược chiều. Chất có lúc đầu phải đứng trước mũi tên.', 'This is written backwards. The substances present at the start go before the arrow.'), // lỗi: đảo chiều
            o('magnesium → magnesium oxide + oxygen', 'magnesium → magnesium oxide + oxygen', 'Cách này coi oxygen là chất mới sinh ra. Đọc lại đề xem oxygen có từ lúc nào.', 'This treats oxygen as something made in the reaction. Read again to see when the oxygen was there.'), // lỗi: nhầm oxygen là sản phẩm
            o('magnesium + magnesium oxide → oxygen', 'magnesium + magnesium oxide → oxygen', 'Cách này đặt chất rắn trắng vào nhóm chất phản ứng. Tìm xem chất nào chỉ xuất hiện sau khi cháy.', 'This puts the white solid among the reactants. Find which substance appears only after burning.')], // lỗi: nhầm sản phẩm là chất phản ứng
          'Phương trình chữ viết theo thứ tự: chất phản ứng → sản phẩm. Magnesium cháy rất chói, chỉ thầy cô làm và không nhìn thẳng.',
          'A word equation reads: reactants → products. Burning magnesium is very bright, so only the teacher does it and nobody looks straight at it.'),
        q('c8-rx-atoms-de2', 'explain', 'c8-reactions', 3,
          'Hình vẽ mọi phân tử trước và sau phản ứng phân huỷ hydrogen peroxide. Phần bị che ở ô dấu hỏi là gì?', 'The picture shows every molecule before and after hydrogen peroxide breaks down. What is hidden in the box with the question mark?',
          [
            o('Một phân tử O₂', 'One O₂ molecule', 'Trước có 4 H và 4 O. Hai phân tử nước dùng hết 4 H và 2 O, còn 2 O nối nhau.', 'Before there are 4 H and 4 O. Two water molecules use all 4 H and 2 O, leaving 2 O joined together.'),
            o('Một phân tử H₂', 'One H₂ molecule', 'Các nguyên tử H đã nằm hết trong nước. Đếm riêng từng loại nguyên tử ở hai bên.', 'All the H atoms are already in the water. Count each kind of atom on both sides.'), // lỗi: đếm nhầm loại nguyên tử thừa
            o('Hai phân tử O₂', 'Two O₂ molecules', 'Cách này cần nhiều nguyên tử O hơn số O có lúc đầu. Trừ phần O đã nằm trong nước rồi đếm lại.', 'This needs more O atoms than there were at the start. Take away the O already in the water, then count again.'), // lỗi: quên O trong nước
            o('Không còn gì cả', 'Nothing at all', 'Nguyên tử không mất đi trong phản ứng. So số nguyên tử O trước và sau.', 'Atoms do not disappear in a reaction. Compare the number of O atoms before and after.')], // lỗi: tưởng nguyên tử mất đi
          'Số nguyên tử mỗi loại không đổi: 2H₂O₂ → 2H₂O + O₂, hai vế đều có 4 H và 4 O.',
          'The number of atoms of each kind stays the same: 2H₂O₂ → 2H₂O + O₂, with 4 H and 4 O on both sides.', FIG.peroxide),
        q('c8-rx-energy-de1', 'explain', 'c8-reactions', 1,
          'Thầy cô trộn hai dung dịch, chúng phản ứng với nhau mà không cần đun. Hai nhiệt kế đo trong cốc lúc đầu và lúc sau. Phản ứng này thuộc loại nào?', 'The teacher mixes two solutions and they react without heating. The thermometers show the beaker before and after. What kind of reaction is it?',
          [
            o('Toả nhiệt, vì phản ứng làm cốc nóng lên', 'Exothermic, because it warms the beaker', 'Không có đèn đun, nên nhiệt làm nóng cốc đến từ chính phản ứng.', 'There is no burner, so the heat that warms the beaker comes from the reaction itself.'),
            o('Thu nhiệt, vì cốc nhận nhiệt nên nóng lên', 'Endothermic, because the beaker took in heat', 'Cốc nhận nhiệt là đúng, nhưng tên gọi tính theo phản ứng. Nhiệt đó do cái gì đưa ra?', 'The beaker did take in heat, but the name is about the reaction. What gave out that heat?'), // lỗi: nhầm hệ và xung quanh
            o('Thu nhiệt, vì lúc sau cốc lạnh hơn', 'Endothermic, because the beaker got colder', 'Số đo cho thấy điều ngược lại. Đọc lại độ cao của hai cột đỏ.', 'The readings show the opposite. Read the heights of the two red columns again.'), // lỗi: đọc ngược nhiệt kế
            o('Không thuộc loại nào, vì không có lửa', 'Neither, because there is no flame', 'Phản ứng không cần có lửa mới trao đổi nhiệt. Nhìn xem nhiệt độ có thay đổi không.', 'A reaction can exchange heat without a flame. See whether the temperature has changed.')], // lỗi: chỉ coi cháy là toả nhiệt
          'Nhiệt độ tăng từ 24 °C lên 38 °C mà không đun, vậy phản ứng giải phóng nhiệt ra xung quanh: phản ứng toả nhiệt.',
          'The temperature rises from 24 °C to 38 °C without heating, so the reaction gives out heat to its surroundings: it is exothermic.', FIG.thermo),
        q('c8-rx-energy-de2', 'explain', 'c8-reactions', 0,
          'Thầy cô nung một chất rắn cho nó phân huỷ thành chất khí. Thầy tắt đèn ở phút 4 khi chất rắn vẫn còn nhiều. Đồ thị (số giả sử) ủng hộ kết luận nào?', 'The teacher heats a solid so that it breaks down and gives a gas. The lamp is turned off at minute 4, with plenty of solid left. Which conclusion does the graph (made-up data) support?',
          [
            o('Phản ứng thu nhiệt, vì hết nhiệt thì khí ngừng ra', 'Endothermic: the gas stops when the heat stops', 'Sau phút 4 đường nằm ngang: không cấp nhiệt nữa thì phản ứng dừng.', 'After minute 4 the line is flat: with no more heat, the reaction stops.'),
            o('Phản ứng toả nhiệt, vì phải có đèn thì khí mới ra', 'Exothermic: the gas needs the lamp to form', 'Cần đèn suốt lúc phản ứng nghĩa là phản ứng đang nhận nhiệt. Xem lại toả nhiệt là cho ra hay lấy vào.', 'Needing the lamp all the time means the reaction is taking heat in. Check whether exothermic means giving out or taking in.'), // lỗi: nhầm hai tên gọi
            o('Phản ứng đã xong, vì chất rắn hết ở phút 4', 'It is complete: the solid ran out at minute 4', 'Đề cho biết chất rắn vẫn còn nhiều. Phải tìm lí do khác làm khí ngừng ra.', 'The question says plenty of solid was left. Look for another reason why the gas stopped.'), // lỗi: bỏ qua dữ kiện
            o('Phản ứng nhanh dần, vì đường đi lên tới phút 4', 'It speeds up: the line rises until minute 4', 'Trước phút 4, mỗi phút thêm một lượng khí như nhau nên phản ứng không nhanh dần. Xem tiếp đoạn sau phút 4.', 'Before minute 4 each minute adds the same amount of gas, so it is not speeding up. Now look at the part after minute 4.')], // lỗi: nhầm lượng khí tăng với tốc độ tăng
          'Phản ứng thu nhiệt phải nhận nhiệt suốt quá trình, tắt đèn là dừng. Đèn cồn và chất nung nóng chỉ do thầy cô dùng.',
          'An endothermic reaction must keep taking heat in, so it stops when the lamp goes off. Only the teacher uses the lamp and the hot solid.', FIG.lampOff)
      ] },

    { id: 'hoa8-mol-dung-dich', title: { vi: 'Ôn tập · Mol, chất khí, nồng độ dung dịch', en: 'Review · Moles, gases and solution concentration' }, goal: GOAL,
      levels: [
        lv('c8-ml-mass', 'Khối lượng mol, đổi khối lượng ra số mol', 'Molar mass, from mass to moles'),
        lv('c8-ml-vol', 'Thể tích mol của chất khí', 'Molar volume of a gas'),
        lv('c8-ml-density', 'Tỉ khối của chất khí', 'Relative density of gases'),
        lv('c8-so-conc', 'Nồng độ phần trăm, nồng độ mol', 'Percent and molar concentration')],
      questions: [
        q('c8-ml-mass-de1', 'compute', 'c8-mole', 2,
          'Trong 12 g NaOH có bao nhiêu mol NaOH? Biết Na = 23, O = 16, H = 1.', 'How many moles of NaOH are there in 12 g of NaOH? Na = 23, O = 16, H = 1.',
          [
            o('0,3 mol', '0.3 mol', 'M = 23 + 16 + 1 = 40 g/mol, nên n = 12 / 40.', 'M = 23 + 16 + 1 = 40 g/mol, so n = 12 / 40.'),
            o('480 mol', '480 mol', 'Số này do nhân khối lượng với M. Con nghĩ xem 12 g gồm bao nhiêu phần, mỗi phần nặng M gam.', 'This comes from multiplying mass by M. Think how many portions of M grams there are in 12 g.'), // lỗi: 12 × 40
            o('0,5 mol', '0.5 mol', 'Số này ứng với M chỉ gồm Na và H. Cộng lại khối lượng mọi nguyên tử trong công thức.', 'This uses an M made of Na and H only. Add up every atom in the formula again.'), // lỗi: quên O, 12 / 24
            o('Khoảng 3,3 mol', 'About 3.3 mol', 'Số này do chia ngược, lấy M chia cho khối lượng. Xem lại công thức nối n, m và M.', 'This is divided the wrong way round, M by mass. Check the formula that links n, m and M.')], // lỗi: 40 / 12
          'M(NaOH) = 40 g/mol; n = m / M = 12 / 40 = 0,3 mol. NaOH ăn da nên chỉ thầy cô lấy và cân.',
          'M(NaOH) = 40 g/mol; n = m / M = 12 / 40 = 0.3 mol. NaOH burns skin, so only the teacher handles and weighs it.'),
        q('c8-ml-mass-de2', 'explain', 'c8-mole', 2,
          'Bảng cho khối lượng m và khối lượng mol M (g/mol) của bốn mẫu chất. Mẫu nào có nhiều phân tử nhất?', 'The table gives the mass m and the molar mass M (g/mol) of four samples. Which sample has the most molecules?',
          [
            o('Mẫu C', 'Sample C', 'n = 36 / 18 = 2 mol, nhiều hơn ba mẫu kia.', 'n = 36 / 18 = 2 mol, more than the other three.'),
            o('Mẫu A', 'Sample A', 'Mẫu này nặng nhất, nhưng mỗi phân tử cũng rất nặng. Tính m / M cho từng mẫu.', 'This sample is the heaviest, but each molecule is heavy too. Work out m / M for every sample.'), // lỗi: so khối lượng
            o('Mẫu B', 'Sample B', 'Phân tử ở mẫu này nhẹ nhất, nhưng khối lượng mẫu cũng rất nhỏ. Phải dùng cả m và M.', 'Its molecules are the lightest, but the sample has a very small mass too. Use both m and M.'), // lỗi: chỉ nhìn M nhỏ
            o('Mẫu D', 'Sample D', 'Mẫu này nặng hơn nhưng phân tử cũng nặng hơn. Chia khối lượng cho M rồi mới so.', 'This sample is heavier, but so are its molecules. Divide the mass by M before comparing.')], // lỗi: nặng hơn là nhiều hạt hơn
          'Số phân tử tỉ lệ với số mol n = m / M: A có 0,5 mol, B có 1 mol, C có 2 mol, D có 1,5 mol.',
          'The number of molecules goes with n = m / M: A has 0.5 mol, B 1 mol, C 2 mol and D 1.5 mol.', FIG.samples),
        q('c8-ml-vol-de1', 'compute', 'c8-mole', 3,
          'Ở 25 °C, 1 bar, 0,6 mol khí NH₃ (M = 17 g/mol) chiếm thể tích bao nhiêu lít?', 'At 25 °C and 1 bar, how many litres does 0.6 mol of NH₃ gas (M = 17 g/mol) take up?',
          [
            o('14,874 L', '14.874 L', 'Mỗi mol khí chiếm 24,79 L, nên 0,6 mol chiếm 0,6 × 24,79.', 'Each mole of gas takes up 24.79 L, so 0.6 mol takes up 0.6 × 24.79.'),
            o('10,2 L', '10.2 L', 'Số này là 0,6 × 17, tức là số gam. Câu hỏi cần số lít.', 'This is 0.6 × 17, which gives grams. The question asks for litres.'), // lỗi: nhầm m = n × M
            o('24,79 L', '24.79 L', 'Đây là thể tích của đúng 1 mol khí. Xem lại số mol trong đề.', 'This is the volume of exactly 1 mol of gas. Check the number of moles in the question.'), // lỗi: quên nhân n
            o('Khoảng 41,3 L', 'About 41.3 L', 'Số này do lấy 24,79 chia cho số mol. Ít hơn 1 mol thì phải chiếm ít chỗ hơn 1 mol.', 'This comes from dividing 24.79 by the moles. Less than 1 mol must take up less space than 1 mol.')], // lỗi: chia thay vì nhân
          'V = n × 24,79 = 0,6 × 24,79 = 14,874 L. Con số 24,79 dùng cho mọi chất khí ở 25 °C, 1 bar nên không cần tới M.',
          'V = n × 24.79 = 0.6 × 24.79 = 14.874 L. The value 24.79 works for any gas at 25 °C and 1 bar, so M is not needed.'),
        q('c8-ml-vol-de2', 'find-error', 'c8-mole', 0,
          'Mẩu giấy trên bình khí ghi: “86,765 L khí oxygen.” Minh lấy 86,765 / 24,79 rồi kết luận bình có 3,5 mol khí. Minh cần biết thêm gì mới được kết luận như vậy?', 'A note on a gas container says: “86.765 L of oxygen gas.” Minh works out 86.765 / 24.79 and says there are 3.5 mol. What does Minh still need to know before saying so?',
          [
            o('Nhiệt độ và áp suất của khí', 'The temperature and pressure of the gas', 'Con số 24,79 L/mol chỉ đúng ở 25 °C, 1 bar.', 'The value 24.79 L/mol is only true at 25 °C and 1 bar.'),
            o('Khối lượng mol của khí oxygen', 'The molar mass of oxygen gas', 'M giúp đổi giữa gam và mol. Minh đang đổi từ lít, nên xem lại điều kiện của con số 24,79.', 'M links grams and moles. Minh starts from litres, so check when the value 24.79 can be used.'), // lỗi: tưởng tính n nào cũng cần M
            o('Khối lượng của khí trong bình', 'The mass of the gas in the bottle', 'Biết khối lượng thì tính được n theo cách khác, nhưng phép chia của Minh vẫn chưa có căn cứ. Xem số 24,79 dùng khi nào.', 'The mass gives another way to find n, but it does not justify Minh’s division. Check when 24.79 applies.'), // lỗi: đổi sang cách khác
            o('Số phân tử có trong 1 mol khí', 'The number of molecules in 1 mol of gas', 'Số này giống nhau cho mọi chất và đã biết rồi. Thứ còn thiếu liên quan tới thể tích của khí.', 'This is the same for every substance and already known. What is missing concerns the volume of the gas.')], // lỗi: lẫn số Avogadro với thể tích mol
          'Cùng 1 mol khí nhưng nhiệt độ hay áp suất khác thì thể tích cũng khác. Chỉ dùng n = V / 24,79 khi khí ở 25 °C, 1 bar.',
          'One mole of gas takes up a different volume at a different temperature or pressure. Use n = V / 24.79 only for a gas at 25 °C and 1 bar.'),
        q('c8-ml-density-de1', 'compute', 'c8-mole', 1,
          'Khí SO₂ có M = 64 g/mol, khí CH₄ có M = 16 g/mol. Tỉ khối của SO₂ so với CH₄ là bao nhiêu?', 'SO₂ gas has M = 64 g/mol and CH₄ gas has M = 16 g/mol. What is the relative density of SO₂ to CH₄?',
          [
            o('4', '4', 'd(SO₂/CH₄) = 64 / 16: SO₂ nặng gấp chừng ấy lần CH₄ khi cùng thể tích.', 'd(SO₂/CH₄) = 64 / 16: SO₂ is that many times as heavy as the same volume of CH₄.'),
            o('48', '48', 'Số này là hiệu của hai khối lượng mol. Tỉ khối cho biết nặng gấp mấy lần nên phải chia.', 'This is the difference between the molar masses. Relative density tells how many times as heavy, so divide.'), // lỗi: 64 − 16
            o('0,25', '0.25', 'Số này lấy CH₄ chia cho SO₂. Khí đọc trước phải đứng trên.', 'This divides CH₄ by SO₂. The gas named first goes on top.'), // lỗi: chia ngược
            o('Khoảng 2,2', 'About 2.2', 'Số này so SO₂ với không khí (chia cho 29). Đề hỏi so với khí nào?', 'This compares SO₂ with air (dividing by 29). Which gas does the question ask about?')], // lỗi: luôn chia 29
          'd(A/B) = M(A) / M(B) = 64 / 16 = 4. Tỉ khối không có đơn vị.',
          'd(A/B) = M(A) / M(B) = 64 / 16 = 4. Relative density has no unit.'),
        q('c8-ml-density-de2', 'real-world', 'c8-mole', 0,
          'Phòng máy dùng khí NH₃ (M = 17 g/mol, khí độc) ở nhiệt độ phòng. Muốn phát hiện sớm khi khí mới rò, thợ nên gắn máy đo ở vị trí nào?', 'An engine room uses NH₃ gas (M = 17 g/mol, toxic) at room temperature. Where should the fitter put the detector to notice a new leak early?',
          [
            o('Vị trí A, vì NH₃ nhẹ hơn không khí', 'At A, because NH₃ is lighter than air', 'd = 17 / 29 nhỏ hơn 1, nên lúc mới rò khí bay lên phía trần.', 'd = 17 / 29 is less than 1, so the newly leaked gas rises towards the ceiling.'),
            o('Vị trí B, vì phân tử NH₃ có tới 4 nguyên tử', 'At B, because an NH₃ molecule has 4 atoms', 'Số nguyên tử không quyết định khí nặng hay nhẹ. So M của khí với 29.', 'The number of atoms does not decide how heavy a gas is. Compare its M with 29.'), // lỗi: đếm nguyên tử
            o('Vị trí B, vì 29 / 17 lớn hơn 1', 'At B, because 29 / 17 is more than 1', 'Phép chia này đang tính không khí so với NH₃. Đặt khí cần xét lên trên rồi tính lại.', 'This division compares air with NH₃. Put the gas you are asking about on top and try again.'), // lỗi: chia ngược
            o('Vị trí nào cũng vậy, vì khí lan đều ngay', 'Either one, because gas spreads evenly at once', 'Khí cần thời gian mới trộn đều. Lúc mới rò, nặng hay nhẹ hơn không khí tạo ra khác biệt.', 'Gas needs time to mix evenly. Just after a leak, being heavier or lighter than air makes a difference.')], // lỗi: bỏ qua lúc mới rò
          'd(NH₃/không khí) = 17 / 29 ≈ 0,59, nhỏ hơn 1 nên NH₃ dồn lên cao trước. Nghe báo rò khí thì ra ngoài ngay và báo người lớn, không tự tìm chỗ rò.',
          'd(NH₃/air) = 17 / 29 ≈ 0.59, less than 1, so NH₃ gathers high up first. If a gas alarm sounds, go outside at once and tell an adult; never look for the leak yourself.', FIG.room),
        q('c8-so-conc-de1', 'compute', 'c8-solutions', 3,
          'Hoà tan hết 15 g đường vào 45 g nước. Nồng độ phần trăm của nước đường là bao nhiêu?', 'Dissolve 15 g of sugar completely in 45 g of water. What is the mass percent concentration of the sugar solution?',
          [
            o('25%', '25%', 'Dung dịch nặng 15 + 45 = 60 g, nên C% = 15 / 60 × 100%.', 'The solution weighs 15 + 45 = 60 g, so C% = 15 / 60 × 100%.'),
            o('75%', '75%', 'Số này là phần của nước trong dung dịch. Nồng độ tính theo chất tan.', 'This is the share of water in the solution. Concentration is about the solute.'), // lỗi: 45 / 60
            o('15%', '15%', 'Số này lấy luôn 15 g làm phần trăm. Chỉ đúng nếu cả dung dịch nặng 100 g.', 'This takes 15 g as the percentage. That is only true if the solution weighs 100 g.'), // lỗi: coi gam là phần trăm
            o('Khoảng 33,3%', 'About 33.3%', 'Số này chia cho 45 g nước. Mẫu số phải là khối lượng cả dung dịch.', 'This divides by the 45 g of water. The bottom number must be the mass of the whole solution.')], // lỗi: 15 / 45
          'm(dung dịch) = 15 + 45 = 60 g; C% = 15 / 60 × 100% = 25%.',
          'm(solution) = 15 + 45 = 60 g; C% = 15 / 60 × 100% = 25%.'),
        q('c8-so-conc-de2', 'explain', 'c8-solutions', 2,
          'Bốn cốc chứa dung dịch của cùng một chất. Dưới mỗi cốc ghi thể tích dung dịch và số mol chất tan. Cốc nào có nồng độ mol lớn nhất?', 'Four beakers hold solutions of the same substance. Under each one are the volume of solution and the moles of solute. Which has the highest molar concentration?',
          [
            o('Cốc C', 'Beaker C', '200 mL = 0,2 L, nên C_M = 0,18 / 0,2 = 0,9 M, cao nhất trong bốn cốc.', '200 mL = 0.2 L, so C_M = 0.18 / 0.2 = 0.9 M, the highest of the four.'),
            o('Cốc A', 'Beaker A', 'Có một cốc khác cũng chừng ấy mol chất tan nhưng ít dung dịch hơn. So hai cốc đó trước.', 'Another beaker has the same moles of solute in less solution. Compare those two first.'), // lỗi: bỏ qua thể tích
            o('Cốc B', 'Beaker B', 'Cốc này ít dung dịch nhất, nhưng chất tan cũng ít nhất. Phải chia số mol cho số lít.', 'This beaker has the least solution, but also the least solute. Divide moles by litres.'), // lỗi: ít nước là đặc nhất
            o('Cốc D', 'Beaker D', 'Cốc này nhiều chất tan nhất, nhưng dung dịch cũng nhiều nhất. Tính số mol trong mỗi lít.', 'This beaker has the most solute, but also the most solution. Work out the moles in each litre.')], // lỗi: nhiều mol là đặc nhất
          'C_M = n / V với V tính bằng lít: A 0,6 M; B 0,7 M; C 0,9 M; D 0,6 M.',
          'C_M = n / V with V in litres: A 0.6 M; B 0.7 M; C 0.9 M; D 0.6 M.', FIG.beakers)
      ] },

    { id: 'hoa8-phuong-trinh-toc-do', title: { vi: 'Ôn tập · Phương trình hoá học, hiệu suất, tốc độ phản ứng', en: 'Review · Chemical equations, yield and reaction rate' }, goal: GOAL,
      levels: [
        lv('c8-cv-law', 'Định luật bảo toàn khối lượng', 'Law of conservation of mass'),
        lv('c8-cv-equation', 'Lập và đọc phương trình hoá học', 'Writing and reading chemical equations'),
        lv('c8-st-calc', 'Tính theo phương trình hoá học', 'Calculating from chemical equations'),
        lv('c8-st-yield', 'Hiệu suất phản ứng', 'Percent yield'),
        lv('c8-rr-factors', 'Yếu tố ảnh hưởng tốc độ phản ứng', 'Factors affecting reaction rate'),
        lv('c8-rr-catalyst', 'Chất xúc tác', 'Catalysts')],
      questions: [
        q('c8-cv-law-de1', 'compute', 'c8-conservation', 1,
          'Thầy cô thả viên đá vôi vào cốc acid để hở trên cân. Coi như chỉ có khí CO₂ bay ra. Khí đó nặng bao nhiêu gam?', 'The teacher drops a piece of limestone into acid in an open beaker on a balance. Assume only CO₂ gas escapes. What is the mass of that gas in grams?',
          [
            o('2,2 g', '2.2 g', 'Phần cân giảm đi chính là khí đã bay ra: 186,4 − 184,2.', 'The drop in the reading is the gas that escaped: 186.4 − 184.2.'),
            o('0 g', '0 g', 'Chất khí cũng có khối lượng. Nếu khí không nặng gì thì số trên cân đã không đổi.', 'Gases have mass too. If the gas weighed nothing, the reading would not have changed.'), // lỗi: tưởng khí không có khối lượng
            o('184,2 g', '184.2 g', 'Số này là phần còn lại trên cân, gồm cả cốc. So số lúc đầu với số lúc sau.', 'This is what is left on the balance, beaker included. Compare the first and last readings.'), // lỗi: lấy số lúc sau
            o('370,6 g', '370.6 g', 'Số này do cộng hai số đo. Khí bay ra làm cân giảm, nên phải tìm phần giảm.', 'This adds the two readings. Escaping gas makes the reading fall, so find how much it fell.')], // lỗi: cộng
          'Tổng khối lượng không đổi nếu tính cả khí: 186,4 = 184,2 + m(CO₂), nên m(CO₂) = 2,2 g. Acid chỉ thầy cô dùng.',
          'The total mass stays the same if the gas is counted: 186.4 = 184.2 + m(CO₂), so m(CO₂) = 2.2 g. Only the teacher uses acid.', FIG.balance),
        q('c8-cv-law-de2', 'what-if', 'c8-conservation', 3,
          'Giả sử 3 g chất A phản ứng vừa hết với 8 g chất B, chỉ tạo chất C. Nếu cho 6 g A gặp 8 g B thì thu được bao nhiêu gam C?', 'Suppose 3 g of A reacts exactly with 8 g of B and makes only C. If 6 g of A meets 8 g of B, how many grams of C form?',
          [
            o('11 g', '11 g', '8 g B chỉ dùng hết 3 g A, nên vẫn tạo 3 + 8 gam C và còn dư A.', '8 g of B uses up only 3 g of A, so 3 + 8 grams of C still form and some A is left.'),
            o('14 g', '14 g', 'Số này cộng cả phần không phản ứng vào C. Xem 8 g B dùng được bao nhiêu gam A.', 'This counts unreacted material as C. See how much A the 8 g of B can use.'), // lỗi: 6 + 8
            o('22 g', '22 g', 'Số này gấp đôi lượng C, nhưng B không hề tăng gấp đôi. Chất nào hết trước?', 'This doubles C, but B was not doubled. Which substance runs out first?'), // lỗi: gấp đôi theo A
            o('3 g', '3 g', 'Số này là khối lượng của A, chưa tính phần B gắn vào. C làm từ cả hai chất.', 'This is a mass of A without the B that joins it. C is made from both substances.')], // lỗi: quên B
          'B hết trước nên C = 3 + 8 = 11 g, còn dư 3 g A. Tổng vẫn là 11 + 3 = 14 g, bằng 6 + 8.',
          'B runs out first, so C = 3 + 8 = 11 g and 3 g of A is left. The total is still 11 + 3 = 14 g, the same as 6 + 8.'),
        q('c8-cv-equation-de1', 'explain', 'c8-conservation', 2,
          'Sắt nóng đỏ cháy trong khí chlorine tạo ra FeCl₃. Phương trình nào đã cân bằng đúng?', 'Red-hot iron burns in chlorine gas to form FeCl₃. Which equation is balanced correctly?',
          [
            o('2Fe + 3Cl₂ → 2FeCl₃', '2Fe + 3Cl₂ → 2FeCl₃', 'Mỗi vế có 2 Fe và 6 Cl, công thức các chất giữ nguyên.', 'Each side has 2 Fe and 6 Cl, and every formula is unchanged.'),
            o('Fe + 3Cl₂ → 2FeCl₃', 'Fe + 3Cl₂ → 2FeCl₃', 'Số nguyên tử Cl đã bằng nhau, nhưng Fe thì chưa. Đếm lại Fe ở hai vế.', 'The Cl atoms match, but Fe does not. Count Fe again on both sides.'), // lỗi: quên cân bằng Fe
            o('Fe + Cl₂ → FeCl₂', 'Fe + Cl₂ → FeCl₂', 'Nguyên tử khớp nhưng sản phẩm đã bị đổi sang chất khác. Giữ đúng công thức đề cho.', 'The atoms match, but the product has been changed to another substance. Keep the formula in the question.'), // lỗi: sửa chỉ số
            o('2Fe + 2Cl₂ → 2FeCl₃', '2Fe + 2Cl₂ → 2FeCl₃', 'Fe đã bằng nhau, nhưng Cl thì chưa. Nhân hệ số với chỉ số rồi đếm Cl.', 'The Fe atoms match, but Cl does not. Multiply coefficient by subscript, then count Cl.')], // lỗi: quên cân bằng Cl
          'Cl có 2 ở vế trái, 3 ở vế phải nên lấy 6: 3Cl₂ và 2FeCl₃, rồi thêm 2 trước Fe. Khí chlorine rất độc, chỉ thầy cô làm trong tủ hút.',
          'Cl comes in twos on the left and threes on the right, so use 6: 3Cl₂ and 2FeCl₃, then put 2 before Fe. Chlorine is very toxic, so only the teacher does this in a fume cupboard.'),
        q('c8-cv-equation-de2', 'compute', 'c8-conservation', 1,
          'Ở nhiệt độ cao, có chất xúc tác: 4NH₃ + 5O₂ → 4NO + 6H₂O. Khi 12 phân tử NH₃ phản ứng hết với đủ O₂ thì tạo ra bao nhiêu phân tử H₂O?', 'At high temperature with a catalyst: 4NH₃ + 5O₂ → 4NO + 6H₂O. When 12 NH₃ molecules react completely with enough O₂, how many H₂O molecules form?',
          [
            o('18 phân tử', '18 molecules', '12 gấp 3 lần 4, nên số phân tử nước cũng gấp 3 lần 6.', '12 is 3 times 4, so the water molecules are 3 times 6.'),
            o('6 phân tử', '6 molecules', 'Số này chỉ ứng với 4 phân tử NH₃. Xem 12 gấp mấy lần 4.', 'This goes with only 4 NH₃ molecules. See how many times 4 goes into 12.'), // lỗi: lấy luôn hệ số
            o('14 phân tử', '14 molecules', 'Số này do cộng thêm 2, vì 6 hơn 4 hai đơn vị. Tỉ lệ hệ số phải nhân, không cộng.', 'This adds 2 because 6 is 2 more than 4. Coefficient ratios multiply; they do not add.'), // lỗi: 12 + 2
            o('8 phân tử', '8 molecules', 'Số này dùng tỉ lệ bị lộn ngược. Phương trình cho nước nhiều hay ít hơn NH₃?', 'This uses the ratio upside down. Does the equation give more water or less than NH₃?')], // lỗi: 12 × 4 / 6
          'Tỉ lệ NH₃ : H₂O = 4 : 6 = 12 : 18. Kiểm lại: 12 NH₃ có 36 H, 18 H₂O cũng có 36 H.',
          'NH₃ : H₂O = 4 : 6 = 12 : 18. Check: 12 NH₃ have 36 H, and 18 H₂O also have 36 H.'),
        q('c8-st-calc-de1', 'compute', 'c8-stoichiometry', 0,
          'Khí methane cháy: CH₄ + 2O₂ → CO₂ + 2H₂O. Đốt cháy hết 0,25 mol CH₄ cần bao nhiêu mol O₂?', 'Methane burns: CH₄ + 2O₂ → CO₂ + 2H₂O. How many moles of O₂ are needed to burn 0.25 mol of CH₄ completely?',
          [
            o('0,5 mol', '0.5 mol', 'Cứ 1 mol CH₄ cần 2 mol O₂, nên lấy 0,25 × 2.', 'Each mole of CH₄ needs 2 mol of O₂, so work out 0.25 × 2.'),
            o('0,25 mol', '0.25 mol', 'Số này coi hai chất phản ứng theo tỉ lệ 1 : 1. Đọc lại hệ số trước O₂.', 'This treats the ratio as 1 : 1. Read the coefficient of O₂ again.'), // lỗi: bỏ qua hệ số
            o('0,125 mol', '0.125 mol', 'Số này chia cho hệ số của O₂. Phương trình cho O₂ nhiều hơn hay ít hơn CH₄?', 'This divides by the coefficient of O₂. Does the equation use more O₂ or less than CH₄?'), // lỗi: chia 2
            o('2,25 mol', '2.25 mol', 'Số này cộng hệ số 2 vào số mol. Hệ số cho biết gấp mấy lần, không phải thêm bao nhiêu.', 'This adds the coefficient 2 to the moles. A coefficient tells how many times, not how much more.')], // lỗi: 0,25 + 2
          'Tỉ lệ mol CH₄ : O₂ = 1 : 2, nên n(O₂) = 0,25 × 2 = 0,5 mol.',
          'The mole ratio CH₄ : O₂ = 1 : 2, so n(O₂) = 0.25 × 2 = 0.5 mol.'),
        q('c8-st-calc-de2', 'compute', 'c8-stoichiometry', 3,
          'Trong lò luyện ở nhiệt độ cao: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Có 40 g Fe₂O₃ (M = 160 g/mol) phản ứng hết thì thu được bao nhiêu gam Fe (Fe = 56)?', 'In a hot furnace: Fe₂O₃ + 3CO → 2Fe + 3CO₂. If 40 g of Fe₂O₃ (M = 160 g/mol) reacts completely, how many grams of Fe form (Fe = 56)?',
          [
            o('28 g', '28 g', 'n(Fe₂O₃) = 0,25 mol, n(Fe) = 0,5 mol, m = 0,5 × 56.', 'n(Fe₂O₃) = 0.25 mol, n(Fe) = 0.5 mol, m = 0.5 × 56.'),
            o('14 g', '14 g', 'Số này coi 1 mol Fe₂O₃ chỉ cho 1 mol Fe. Xem lại hệ số trước Fe.', 'This lets 1 mol of Fe₂O₃ give only 1 mol of Fe. Check the coefficient of Fe.'), // lỗi: 0,25 × 56
            o('80 g', '80 g', 'Số này nhân thẳng gam với hệ số 2. Hệ số là tỉ lệ số mol, phải đổi gam sang mol trước.', 'This multiplies grams by the coefficient 2. Coefficients are mole ratios, so change grams to moles first.'), // lỗi: 40 × 2
            o('7 g', '7 g', 'Số này chia cho 2 ở bước tỉ lệ. Phương trình cho số mol Fe nhiều hơn hay ít hơn Fe₂O₃?', 'This divides by 2 in the ratio step. Does the equation give more moles of Fe or fewer than Fe₂O₃?')], // lỗi: 0,125 × 56
          'Ba bước: 40 / 160 = 0,25 mol Fe₂O₃ → 0,25 × 2 = 0,5 mol Fe → 0,5 × 56 = 28 g. Khí CO rất độc, phản ứng này chỉ làm trong nhà máy.',
          'Three steps: 40 / 160 = 0.25 mol Fe₂O₃ → 0.25 × 2 = 0.5 mol Fe → 0.5 × 56 = 28 g. CO is very toxic, so this is only done in a factory.'),
        q('c8-st-yield-de1', 'compute', 'c8-stoichiometry', 2,
          'Theo phương trình, một phản ứng phải cho 50 g sản phẩm. Thực tế chỉ thu được 34 g. Hiệu suất phản ứng là bao nhiêu?', 'By the equation, a reaction should give 50 g of product. Only 34 g is collected. What is the percent yield?',
          [
            o('68%', '68%', 'H = 34 / 50 × 100%, tức là lượng thực tế so với lí thuyết.', 'H = 34 / 50 × 100%, the actual amount compared with the theoretical one.'),
            o('32%', '32%', 'Số này là phần bị hụt. Hiệu suất tính phần thu được.', 'This is the part that was lost. The yield is about the part collected.'), // lỗi: tính phần hụt
            o('16%', '16%', 'Số này lấy hiệu 50 − 34 làm phần trăm. Phải so hai lượng bằng phép chia.', 'This takes the difference 50 − 34 as a percentage. Compare the two amounts by dividing.'), // lỗi: 50 − 34
            o('Khoảng 147%', 'About 147%', 'Số này chia ngược nên vượt 100%. Sản phẩm thực tế không thể nhiều hơn lí thuyết.', 'This is divided the wrong way round, so it is above 100%. The actual product cannot exceed the theoretical amount.')], // lỗi: 50 / 34
          'H = (thực tế / lí thuyết) × 100% = 34 / 50 × 100% = 68%.',
          'H = (actual / theoretical) × 100% = 34 / 50 × 100% = 68%.'),
        q('c8-st-yield-de2', 'explain', 'c8-stoichiometry', 1,
          'Biểu đồ cho khối lượng sản phẩm theo lí thuyết và thực tế của bốn mẻ (số giả sử). Mẻ nào có hiệu suất cao nhất?', 'The chart shows the theoretical and actual mass of product in four batches (made-up data). Which batch has the highest yield?',
          [
            o('Mẻ B', 'Batch B', '24 / 30 = 80%, cao hơn ba mẻ còn lại.', '24 / 30 = 80%, higher than the other three.'),
            o('Mẻ A', 'Batch A', 'Mẻ này hụt ít gam nhất, nhưng lí thuyết cũng nhỏ nhất. Tính phần trăm cho từng mẻ.', 'This batch loses the fewest grams, but its theoretical mass is also the smallest. Work out each percentage.'), // lỗi: so số gam hụt
            o('Mẻ C', 'Batch C', 'Mẻ này cho nhiều sản phẩm hơn hai mẻ đầu, nhưng hiệu suất phải chia cho lí thuyết của chính mẻ đó.', 'This batch gives more than the first two, but yield means dividing by its own theoretical mass.'), // lỗi: so khối lượng sản phẩm
            o('Mẻ D', 'Batch D', 'Mẻ này thu được nhiều gam nhất, nhưng cũng hụt nhiều nhất. So thực tế với lí thuyết.', 'This batch collects the most grams but also loses the most. Compare actual with theoretical.')], // lỗi: nhiều sản phẩm nhất
          'Chia thực tế cho lí thuyết: A 75%, B 80%, C 75%, D 70%.',
          'Divide actual by theoretical: A 75%, B 80%, C 75%, D 70%.', FIG.batches),
        q('c8-rr-factors-de1', 'explain', 'c8-reaction-rate', 0,
          'Đường 2 là khí CO₂ thu được khi thầy cô cho đá vôi dạng viên vào acid dư. Lần thử cho đường 1 chỉ đổi một yếu tố. Yếu tố đó có thể là gì?', 'Line 2 shows the CO₂ collected when the teacher puts lumps of limestone into excess acid. For line 1 only one factor was changed. What could it be?',
          [
            o('Dùng đá vôi dạng bột, cùng khối lượng', 'Powdered limestone of the same mass', 'Bột tiếp xúc nhiều hơn nên khí ra nhanh, còn tổng lượng khí vẫn như cũ.', 'Powder has more contact surface, so the gas forms faster while the total stays the same.'),
            o('Dùng gấp đôi khối lượng đá vôi', 'Twice the mass of limestone', 'Gấp đôi đá vôi mà acid dư thì tổng lượng khí cũng gấp đôi. Xem hai đường kết thúc ở mức nào.', 'Twice the limestone in excess acid gives twice the gas. See where the two lines end.'), // lỗi: bỏ qua mức cuối
            o('Dùng acid loãng hơn, vẫn lấy dư', 'More dilute acid, still in excess', 'Nồng độ thấp hơn làm phản ứng chậm lại. Xem đường nào dốc hơn lúc đầu.', 'A lower concentration slows the reaction. See which line is steeper at first.'), // lỗi: ngược chiều nồng độ
            o('Làm lạnh cốc acid trước khi thử', 'Cooling the acid before the test', 'Nhiệt độ thấp hơn làm phản ứng chậm lại. Đường 1 lên nhanh hay chậm hơn đường 2?', 'A lower temperature slows the reaction. Does line 1 rise faster or slower than line 2?')], // lỗi: ngược chiều nhiệt độ
          'Đường 1 dốc hơn là nhanh hơn; hai đường bằng nhau ở cuối là cùng tổng lượng khí. Tăng diện tích tiếp xúc cho đúng kết quả đó.',
          'A steeper line 1 means faster; ending at the same height means the same total gas. More contact surface gives exactly that.', FIG.rates),
        q('c8-rr-factors-de2', 'what-if', 'c8-reaction-rate', 3,
          'Hai cốc có cùng khối lượng kẽm, cùng nhiệt độ. Cốc 1: kẽm bột, acid HCl 0,5 M. Cốc 2: kẽm viên, acid HCl 2 M. Dự đoán nào có căn cứ?', 'Two beakers have the same mass of zinc at the same temperature. Beaker 1: zinc powder, 0.5 M HCl. Beaker 2: zinc lumps, 2 M HCl. Which prediction is justified?',
          [
            o('Chưa đoán được cốc nào nhanh hơn, phải đo', 'We cannot tell which is faster; measure it', 'Kẽm bột giúp cốc 1, acid đặc hơn giúp cốc 2. Chưa biết bên nào hơn nếu chưa đo.', 'Powder helps beaker 1 and stronger acid helps beaker 2. Without measuring, nobody knows which effect wins.'),
            o('Cốc 1 nhanh hơn, vì kẽm bột tiếp xúc nhiều hơn', 'Beaker 1 is faster; powder has more surface', 'Ý về kẽm bột đúng, nhưng mới xét một yếu tố. Hai cốc còn khác nhau ở điểm nào?', 'The point about powder is right, but it is only one factor. What else differs between the beakers?'), // lỗi: chỉ xét diện tích
            o('Cốc 2 nhanh hơn, vì acid có nồng độ cao hơn', 'Beaker 2 is faster; more concentrated acid', 'Ý về nồng độ đúng, nhưng mới xét một yếu tố. Kẽm ở hai cốc có giống nhau không?', 'The point about concentration is right, but it is only one factor. Is the zinc the same in both?'), // lỗi: chỉ xét nồng độ
            o('Hai cốc nhanh như nhau, vì hai yếu tố bù nhau', 'Both are equal; the two factors cancel out', 'Hai yếu tố tác động ngược nhau, nhưng không có gì cho biết chúng mạnh bằng nhau.', 'The two factors pull in opposite directions, but nothing shows that they are equally strong.')], // lỗi: tự cho hai ảnh hưởng bằng nhau
          'Muốn biết ảnh hưởng của một yếu tố, chỉ đổi yếu tố đó. Ở đây hai yếu tố đổi cùng lúc và ngược chiều nên phải đo. Thí nghiệm này chỉ thầy cô làm.',
          'To see the effect of one factor, change only that factor. Here two factors change at once in opposite directions, so it must be measured. Only the teacher does this experiment.'),
        q('c8-rr-catalyst-de1', 'explain', 'c8-reaction-rate', 2,
          'Thầy cô cân bốn chất trong ống nghiệm trước và sau phản ứng (số giả sử). Trong đó có một chất xúc tác. Đó là chất nào?', 'The teacher weighs four substances in a test tube before and after a reaction (made-up data). One of them is a catalyst. Which one?',
          [
            o('Chất Z', 'Substance Z', 'Chất này có mặt từ đầu và khối lượng không đổi sau phản ứng.', 'It was there from the start and its mass is the same afterwards.'),
            o('Chất X', 'Substance X', 'Khối lượng chất này giảm nhiều, vậy nó bị dùng đi. Chất xúc tác thì sao?', 'Its mass drops a lot, so it is used up. What happens to a catalyst?'), // lỗi: nhầm chất phản ứng
            o('Chất Y', 'Substance Y', 'Lúc đầu chưa có chất này, nó sinh ra trong phản ứng. Chất xúc tác phải có mặt từ trước.', 'It was not there at first; the reaction made it. A catalyst must be present beforehand.'), // lỗi: nhầm sản phẩm
            o('Chất T', 'Substance T', 'Chất này chỉ xuất hiện sau phản ứng. Tìm chất có mặt cả trước lẫn sau mà không vơi đi.', 'It appears only after the reaction. Look for one that is there before and after without being used up.')], // lỗi: nhầm sản phẩm
          'Chất xúc tác giữ nguyên khối lượng. X là chất phản ứng, Y và T là sản phẩm: X mất 6,0 g, Y và T thêm 4,0 + 2,0 = 6,0 g.',
          'A catalyst keeps its mass. X is the reactant, Y and T are the products: X loses 6.0 g, and Y and T gain 4.0 + 2.0 = 6.0 g.', FIG.catalyst),
        q('c8-rr-catalyst-de2', 'real-world', 'c8-reaction-rate', 1,
          'Ống xả ô tô có bộ phận chứa một ít platinum làm chất xúc tác, giúp khí độc phản ứng nhanh thành khí ít độc hơn. Vì sao dùng nhiều năm mà không phải đổ thêm platinum?', 'A car exhaust has a part with a little platinum as a catalyst, which helps toxic gases react quickly into less harmful ones. Why does nobody need to add platinum over the years?',
          [
            o('Platinum không bị phản ứng dùng hết', 'The reaction does not use up the platinum', 'Chất xúc tác làm phản ứng nhanh hơn mà vẫn giữ nguyên khối lượng và tính chất.', 'A catalyst speeds up a reaction and keeps its own mass and properties.'),
            o('Khí thải tạo thêm platinum mới', 'The exhaust gases make new platinum', 'Khí thải không có nguyên tử platinum nên không thể tạo ra nó. Nhớ lại đặc điểm của chất xúc tác.', 'The gases contain no platinum atoms, so they cannot make it. Think of what a catalyst is like.'), // lỗi: tưởng xúc tác là sản phẩm
            o('Platinum chỉ chặn bụi như một tấm lưới', 'The platinum only stops dust, like a net', 'Đề cho biết khí độc đã thành khí khác, tức là có phản ứng chứ không chỉ chặn lại.', 'The question says the toxic gases become other gases, so there is a reaction, not just blocking.'), // lỗi: nhầm phản ứng với lọc
            o('Khí thải ít nên platinum vơi rất chậm', 'There is so little gas that it runs out slowly', 'Cách này coi platinum là chất phản ứng bị vơi dần. Xem lại chất xúc tác có bị vơi khi phản ứng không.', 'This treats platinum as a reactant that slowly runs out. Check whether a reaction uses up its catalyst.')], // lỗi: tưởng xúc tác vơi dần
          'Chất xúc tác tham gia giúp phản ứng nhanh hơn nhưng không bị tiêu hao, nên một lượng nhỏ dùng được rất lâu.',
          'A catalyst helps a reaction go faster without being used up, so a small amount lasts a very long time.')
      ] },

    { id: 'hoa8-acid-base-oxide', title: { vi: 'Ôn tập · Acid, base, thang pH, oxide', en: 'Review · Acids, bases, the pH scale and oxides' }, goal: GOAL,
      levels: [
        lv('c8-ab-ph', 'Thang pH, môi trường acid, base, trung tính', 'pH scale; acidic, basic and neutral solutions'),
        lv('c8-ab-react', 'Ion H⁺, OH⁻ và phản ứng trung hoà', 'H⁺ and OH⁻ ions, neutralisation'),
        lv('c8-ox-kind', 'Nhận biết và phân loại oxide', 'Identifying and classifying oxides'),
        lv('c8-ox-react', 'Tính chất và ứng dụng của oxide', 'Reactions and uses of oxides')],
      questions: [
        q('c8-ab-ph-de1', 'explain', 'c8-acids-bases', 3,
          'Bốn dung dịch A, B, C, D được đánh dấu trên thang pH (25 °C). Dung dịch nào làm quỳ tím ngả xanh?', 'Four solutions A, B, C and D are marked on a pH scale (25 °C). Which one turns purple litmus blue?',
          [
            o('Dung dịch D', 'Solution D', 'pH 10 lớn hơn 7 nên dung dịch có tính base.', 'pH 10 is above 7, so the solution is basic.'),
            o('Dung dịch A', 'Solution A', 'Dung dịch này ở bên trái số 7. Phía đó là acid hay base?', 'This one is to the left of 7. Is that the acid side or the base side?'), // lỗi: nhầm acid làm quỳ xanh
            o('Dung dịch B', 'Solution B', 'Dung dịch này vẫn nằm dưới mốc trung tính. Tìm dung dịch ở phía bên kia số 7.', 'This one is still below the neutral mark. Look on the other side of 7.'), // lỗi: chọn mốc sai
            o('Dung dịch C', 'Solution C', 'Dung dịch này nằm đúng mốc trung tính nên quỳ vẫn tím. Tìm dung dịch có tính base.', 'This one is exactly neutral, so litmus stays purple. Look for a basic solution.')], // lỗi: nhầm trung tính với base
          'Ở 25 °C, pH lớn hơn 7 là base, làm quỳ tím ngả xanh. pH nhỏ hơn 7 là acid, pH bằng 7 là trung tính.',
          'At 25 °C a pH above 7 is basic and turns purple litmus blue. Below 7 is acidic, and 7 is neutral.', FIG.phScale),
        q('c8-ab-ph-de2', 'explain', 'c8-acids-bases', 0,
          'Thầy cô nhỏ dần dung dịch NaOH vào cốc dung dịch HCl và đo pH ở 25 °C. Tại vạch M trên đồ thị, dung dịch trong cốc thế nào?', 'The teacher slowly adds NaOH solution to a beaker of HCl solution and measures the pH at 25 °C. What is the solution in the beaker like at mark M?',
          [
            o('Có tính acid, vì pH còn dưới 7', 'Acidic, because the pH is still below 7', 'Tại M, đường cong vẫn nằm thấp hơn mức 7 nên acid còn dư.', 'At M the curve is still below the 7 line, so some acid is left.'),
            o('Có tính base, vì đang nhỏ NaOH vào', 'Basic, because NaOH is being added', 'Thêm base chưa chắc cốc đã có tính base, vì acid trung hoà bớt NaOH. Đọc pH trên đồ thị.', 'Adding a base does not make it basic at once, because the acid neutralises it. Read the pH on the graph.'), // lỗi: xét chất thêm vào, không xét chất dư
            o('Trung tính, vì acid đã gặp base', 'Neutral, because acid has met base', 'Chỉ trung tính khi acid và base vừa hết. Xem đường cong chạm mức 7 ở chỗ nào.', 'It is neutral only when acid and base are both just used up. See where the curve meets the 7 line.'), // lỗi: gặp nhau là trung hoà hết
            o('Chưa biết được, vì chưa thử quỳ tím', 'Unknown, because no litmus was used', 'pH đo được cho biết nhiều hơn màu quỳ. Dựa vào số pH để phân loại.', 'The measured pH tells more than the litmus colour. Use the pH number to decide.')], // lỗi: tưởng chỉ quỳ mới phân loại được
          'Phải nhỏ 20 mL thì pH mới bằng 7. Trước đó acid còn dư nên dung dịch vẫn có tính acid. Acid và NaOH đều ăn da, chỉ thầy cô làm.',
          'It takes 20 mL to reach pH 7. Before that some acid is left, so the solution is still acidic. Both acid and NaOH burn skin, so only the teacher does this.', FIG.titration),
        q('c8-ab-react-de1', 'explain', 'c8-acids-bases', 2,
          'Dung dịch HNO₃ có ion H⁺ và NO₃⁻. Dung dịch KOH có ion K⁺ và OH⁻. Khi trộn hai dung dịch, hai ion nào kết hợp thành nước?', 'HNO₃ solution has H⁺ and NO₃⁻ ions. KOH solution has K⁺ and OH⁻ ions. When they are mixed, which two ions join to make water?',
          [
            o('H⁺ và OH⁻', 'H⁺ and OH⁻', 'Ion H⁺ của acid gặp ion OH⁻ của base tạo thành H₂O.', 'The H⁺ ion from the acid meets the OH⁻ ion from the base and makes H₂O.'),
            o('K⁺ và NO₃⁻', 'K⁺ and NO₃⁻', 'Hai ion này là hai phần của muối, và không có nguyên tử H nào. Nước cần H và O.', 'These two are the parts of the salt, and they contain no H atoms. Water needs H and O.'), // lỗi: nhầm muối với nước
            o('H⁺ và NO₃⁻', 'H⁺ and NO₃⁻', 'Hai ion này đều của acid. Trung hoà phải có một ion đến từ base.', 'Both of these come from the acid. Neutralisation needs an ion from the base.'), // lỗi: ghép hai ion của acid
            o('K⁺ và OH⁻', 'K⁺ and OH⁻', 'Hai ion này đều của base. Trung hoà phải có một ion đến từ acid.', 'Both of these come from the base. Neutralisation needs an ion from the acid.')], // lỗi: ghép hai ion của base
          'Phản ứng trung hoà: H⁺ + OH⁻ → H₂O. Ion K⁺ và NO₃⁻ còn lại tạo nên muối KNO₃.',
          'Neutralisation: H⁺ + OH⁻ → H₂O. The K⁺ and NO₃⁻ ions left over make up the salt KNO₃.'),
        q('c8-ab-react-de2', 'what-if', 'c8-acids-bases', 1,
          'Hình là mô hình một cốc ngay khi vừa trộn acid với kiềm (không vẽ các ion khác). Sau khi H⁺ và OH⁻ phản ứng hết mức, quỳ tím trong cốc có màu gì?', 'The picture is a model of a beaker just after an acid and an alkali are mixed (other ions are not drawn). Once H⁺ and OH⁻ have reacted as far as they can, what colour is purple litmus in it?',
          [
            o('Xanh, vì còn dư ion OH⁻', 'Blue, because some OH⁻ is left', '3 ion H⁺ dùng hết 3 ion OH⁻, còn 2 ion OH⁻ nên dung dịch có tính base.', '3 H⁺ ions use up 3 OH⁻ ions, leaving 2 OH⁻, so the solution is basic.'),
            o('Đỏ, vì trong cốc có acid', 'Red, because there is acid', 'Phải xem acid có còn sau phản ứng không. Ghép từng H⁺ với một OH⁻ rồi đếm phần thừa.', 'Check whether any acid is left after the reaction. Pair each H⁺ with one OH⁻ and count the rest.'), // lỗi: không xét chất dư
            o('Tím, vì hai loại ion vừa hết', 'Purple, because both ions run out', 'Cách này coi số ion hai loại bằng nhau. Đếm lại từng loại trong hình.', 'This assumes equal numbers of both ions. Count each kind in the picture again.'), // lỗi: không đếm
            o('Đỏ, vì còn dư ion H⁺', 'Red, because some H⁺ is left', 'Mỗi H⁺ cần một OH⁻. Đếm lại xem loại ion nào nhiều hơn.', 'Each H⁺ needs one OH⁻. Count again to see which kind there is more of.')], // lỗi: nhầm loại dư
          'H⁺ + OH⁻ → H₂O theo từng cặp. Loại ion còn dư quyết định tính chất: còn OH⁻ thì quỳ ngả xanh.',
          'H⁺ + OH⁻ → H₂O in pairs. The ion left over decides: with OH⁻ left, litmus turns blue.', FIG.ions),
        q('c8-ox-kind-de1', 'explain', 'c8-oxides', 3,
          'Dãy nào chỉ gồm các oxide?', 'Which list has only oxides?',
          [
            o('MgO, SO₃, K₂O', 'MgO, SO₃, K₂O', 'Chất nào trong dãy cũng gồm đúng hai nguyên tố, trong đó có oxygen.', 'Every substance in the list has exactly two elements, one of them oxygen.'),
            o('MgO, KOH, SO₂', 'MgO, KOH, SO₂', 'Trong dãy có một chất gồm ba nguyên tố. Đếm số nguyên tố của từng chất.', 'One substance in the list has three elements. Count the elements in each one.'), // lỗi: coi base là oxide
            o('O₂, CaO, CO', 'O₂, CaO, CO', 'Trong dãy có một đơn chất. Oxide phải là hợp chất của hai nguyên tố.', 'One substance in the list has a single element. An oxide must be a compound of two elements.'), // lỗi: coi oxygen là oxide
            o('HNO₃, ZnO, NO', 'HNO₃, ZnO, NO', 'Có oxygen thôi chưa đủ. Tìm chất có thêm nguyên tố thứ ba.', 'Having oxygen is not enough. Look for the substance with a third element.')], // lỗi: coi acid là oxide
          'Oxide là hợp chất của đúng hai nguyên tố, trong đó có oxygen. KOH và HNO₃ có ba nguyên tố, O₂ chỉ có một.',
          'An oxide is a compound of exactly two elements, one of them oxygen. KOH and HNO₃ have three elements, and O₂ has only one.'),
        q('c8-ox-kind-de2', 'explain', 'c8-oxides', 1,
          'Thầy cô thử bốn oxide với dung dịch HCl và dung dịch NaOH. Trong bảng, dấu ✓ là có phản ứng, dấu – là không. Oxide nào là oxide acid?', 'The teacher tests four oxides with HCl solution and NaOH solution. In the table, ✓ means it reacts and – means it does not. Which one is an acidic oxide?',
          [
            o('Oxide Q', 'Oxide Q', 'Oxide này chỉ tác dụng với base NaOH, giống CO₂ và SO₂.', 'It reacts only with the base NaOH, like CO₂ and SO₂.'),
            o('Oxide P', 'Oxide P', 'Oxide này tác dụng với acid. Oxide acid thì tác dụng với chất nào?', 'This one reacts with acid. What does an acidic oxide react with?'), // lỗi: tưởng oxide acid tác dụng với acid
            o('Oxide R', 'Oxide R', 'Oxide này tác dụng với cả hai, thuộc một nhóm có tên riêng. Tìm oxide chỉ tác dụng với một bên.', 'This one reacts with both and belongs to a group with its own name. Look for one that reacts with one side only.'), // lỗi: nhầm lưỡng tính
            o('Oxide T', 'Oxide T', 'Oxide này không tác dụng với chất nào. Oxide acid phải có phản ứng với dung dịch base.', 'This one reacts with neither. An acidic oxide must react with a base solution.')], // lỗi: nhầm trung tính
          'P là oxide base, Q là oxide acid, R là oxide lưỡng tính, T là oxide trung tính.',
          'P is a basic oxide, Q is an acidic oxide, R is amphoteric and T is neutral.', FIG.oxideTest),
        q('c8-ox-react-de1', 'explain', 'c8-oxides', 0,
          'MgO là oxide base. Khi MgO tác dụng với dung dịch HCl thì tạo ra những chất nào?', 'MgO is a basic oxide. What does it form when it reacts with HCl solution?',
          [
            o('MgCl₂ và H₂O', 'MgCl₂ and H₂O', 'Oxide base tác dụng với acid tạo muối và nước.', 'A basic oxide and an acid make a salt and water.'),
            o('MgCl₂ và H₂', 'MgCl₂ and H₂', 'Khí hydrogen sinh ra khi kim loại Mg gặp acid. Ở đây là oxide, xem nguyên tử O đi đâu.', 'Hydrogen forms when Mg metal meets an acid. This is the oxide, so see where the O atom goes.'), // lỗi: nhầm kim loại với oxide
            o('Mg(OH)₂ và Cl₂', 'Mg(OH)₂ and Cl₂', 'Cách này ghép Mg với OH, thành ra lại có base. Muối phải có gốc acid của HCl.', 'This joins Mg with OH and makes a base. The salt must contain the acid radical of HCl.'), // lỗi: tưởng tạo base
            o('MgCl₂ và O₂', 'MgCl₂ and O₂', 'Cách này để nguyên tử H của acid biến mất. Ghép O của oxide với H của acid xem được gì.', 'This loses the H atoms of the acid. Join the O from the oxide with the H from the acid.')], // lỗi: quên H
          'MgO + 2HCl → MgCl₂ + H₂O, kiểu phản ứng chung: oxide base + acid → muối + nước.',
          'MgO + 2HCl → MgCl₂ + H₂O, following the pattern: basic oxide + acid → salt + water.'),
        q('c8-ox-react-de2', 'real-world', 'c8-oxides', 2,
          'Khí thải của một nhà máy có lẫn SO₂. Kĩ sư muốn giữ SO₂ lại trước khi xả khí ra ngoài. Nên cho khí thải đi qua dung dịch nào?', 'The waste gas of a factory contains SO₂. The engineers want to trap the SO₂ before the gas is released. Which solution should the gas pass through?',
          [
            o('Dung dịch Ca(OH)₂', 'Ca(OH)₂ solution', 'SO₂ là oxide acid nên tác dụng với base: SO₂ + Ca(OH)₂ → CaSO₃ + H₂O.', 'SO₂ is an acidic oxide, so it reacts with a base: SO₂ + Ca(OH)₂ → CaSO₃ + H₂O.'),
            o('Dung dịch HCl', 'HCl solution', 'Dung dịch này là acid. Oxide acid không tác dụng với acid này, nên tìm chất có tính ngược lại.', 'This is an acid. An acidic oxide does not react with it, so look for the opposite kind.'), // lỗi: acid giữ oxide acid
            o('Dung dịch NaCl', 'NaCl solution', 'Đây là dung dịch muối trung tính, không tác dụng với SO₂. Xem SO₂ thuộc nhóm oxide nào.', 'This is a neutral salt solution that does not react with SO₂. See which group of oxides SO₂ belongs to.'), // lỗi: chọn muối quen thuộc
            o('Dung dịch H₂SO₄ loãng', 'Dilute H₂SO₄ solution', 'Có cùng nguyên tố S không làm hai chất phản ứng với nhau. Xét tính acid, base của từng chất.', 'Sharing the element S does not make two substances react. Think about which is acidic and which is basic.')], // lỗi: ghép theo nguyên tố S
          'Oxide acid tác dụng với dung dịch base tạo muối và nước, nên base giữ được SO₂. SO₂ độc và là một nguyên nhân gây mưa acid.',
          'An acidic oxide reacts with a base solution to make a salt and water, so a base can trap SO₂. SO₂ is toxic and is one cause of acid rain.')
      ] },

    { id: 'hoa8-muoi-phan-bon', title: { vi: 'Ôn tập · Muối, phân bón hoá học', en: 'Review · Salts and chemical fertilizers' }, goal: GOAL,
      levels: [
        lv('c8-sa-name', 'Công thức, tên gọi, tính tan của muối', 'Formulas, names and solubility of salts'),
        lv('c8-sa-react', 'Phản ứng của muối', 'Reactions of salts'),
        lv('c8-fe-npk', 'Vai trò N, P, K và nhãn phân bón', 'Roles of N, P, K and fertilizer labels'),
        lv('c8-fe-safe', 'Dùng phân bón đúng cách', 'Using fertilizers properly')],
      questions: [
        q('c8-sa-name-de1', 'explain', 'c8-salts', 3,
          'Trong muối FeSO₄, gốc =SO₄ có hoá trị II. Tên gọi của muối này là gì?', 'In the salt FeSO₄, the radical =SO₄ has valence II. What is the name of this salt?',
          [
            o('Iron(II) sulfate', 'Iron(II) sulfate', 'Một Fe đi với một gốc SO₄ hoá trị II, nên Fe có hoá trị II.', 'One Fe goes with one SO₄ of valence II, so Fe has valence II.'),
            o('Iron(III) sulfate', 'Iron(III) sulfate', 'Tên này ứng với một công thức có chỉ số khác. Dùng quy tắc hoá trị tính lại hoá trị của Fe.', 'This name goes with a formula that has different subscripts. Use the valence rule to find Fe again.'), // lỗi: luôn cho Fe hoá trị III
            o('Iron sulfate', 'Iron sulfate', 'Sắt có nhiều hoá trị nên tên này chưa đủ rõ. Cần thêm hoá trị trong ngoặc.', 'Iron has more than one valence, so this name is not clear enough. Add the valence in brackets.'), // lỗi: quên hoá trị
            o('Iron(II) sulfide', 'Iron(II) sulfide', 'Tên này là của muối chỉ có Fe và S. Xem lại tên của gốc có cả nguyên tử O.', 'This names a salt made of Fe and S only. Check the name of the radical that also has O atoms.')], // lỗi: nhầm sulfate với sulfide
          'Tên muối = tên kim loại (kèm hoá trị nếu có nhiều hoá trị) + tên gốc acid: iron(II) sulfate.',
          'Salt name = metal (with its valence if it has several) + acid radical: iron(II) sulfate.'),
        q('c8-sa-name-de2', 'explain', 'c8-salts', 0,
          'Cô cần pha một dung dịch có ion Ca²⁺. Dựa vào bảng tính tan, cô nên lấy muối nào? (Ca hoá trị II, gốc −NO₃ hoá trị I)', 'The teacher needs a solution that contains Ca²⁺ ions. Using the solubility table, which salt should be chosen? (Ca has valence II, −NO₃ has valence I)',
          [
            o('Ca(NO₃)₂', 'Ca(NO₃)₂', 'Muối này tan trong nước, và một Ca hoá trị II đi với hai gốc NO₃ hoá trị I.', 'This salt is soluble, and one Ca of valence II goes with two NO₃ of valence I.'),
            o('CaNO₃', 'CaNO₃', 'Gốc acid chọn đúng, nhưng công thức chưa khớp hoá trị. So II × 1 với I × 1.', 'The radical is a good choice, but the formula does not fit the valences. Compare II × 1 with I × 1.'), // lỗi: sai chỉ số
            o('CaCO₃', 'CaCO₃', 'Công thức đúng, nhưng tra cột Ca²⁺ ở dòng gốc này xem muối có tan không.', 'The formula is right, but check the Ca²⁺ column in the row of this radical to see if it dissolves.'), // lỗi: không tra tính tan
            o('Ca₃(PO₄)₂', 'Ca₃(PO₄)₂', 'Công thức đúng và có nhiều Ca, nhưng muối phải tan thì ion Ca²⁺ mới vào nước. Tra lại bảng.', 'The formula is right and has a lot of Ca, but the salt must dissolve to release Ca²⁺. Check the table again.')], // lỗi: chọn muối nhiều Ca
          'Bảng cho thấy trong ba gốc, chỉ muối nitrate của Ca tan. Lập công thức: 1 × II = 2 × I nên là Ca(NO₃)₂.',
          'The table shows that of the three radicals only calcium nitrate dissolves. The formula: 1 × II = 2 × I, so it is Ca(NO₃)₂.', FIG.solubility),
        q('c8-sa-react-de1', 'explain', 'c8-salts', 1,
          'Thầy cô nhúng lá kẽm (Zn) vào dung dịch CuCl₂. Một lúc sau có lớp đồng màu đỏ bám trên lá kẽm. Phương trình nào mô tả đúng?', 'The teacher dips a zinc (Zn) strip into CuCl₂ solution. After a while, red copper coats the strip. Which equation describes this correctly?',
          [
            o('Zn + CuCl₂ → ZnCl₂ + Cu', 'Zn + CuCl₂ → ZnCl₂ + Cu', 'Kẽm mạnh hơn đồng nên đẩy đồng ra khỏi muối.', 'Zinc is more reactive than copper, so it displaces copper from the salt.'),
            o('Cu + ZnCl₂ → CuCl₂ + Zn', 'Cu + ZnCl₂ → CuCl₂ + Zn', 'Cách này viết ngược chiều. Xem chất nào có lúc đầu, chất nào mới hiện ra.', 'This is written backwards. See which substances were there first and which appeared later.'), // lỗi: đảo chiều
            o('Zn + CuCl₂ → ZnCl + CuCl', 'Zn + CuCl₂ → ZnCl + CuCl', 'Số nguyên tử khớp, nhưng công thức muối kẽm không đúng hoá trị II và không có đồng kim loại.', 'The atoms match, but the zinc salt does not fit valence II and there is no copper metal.'), // lỗi: chia đều Cl
            o('Zn + CuCl₂ → ZnCu + Cl₂', 'Zn + CuCl₂ → ZnCu + Cl₂', 'Cách này cho khí thoát ra, còn đề nói có lớp đồng bám. Kim loại mới sinh ra đứng riêng.', 'This gives off a gas, but the question describes a copper coating. The metal that forms stands alone.')], // lỗi: ghép hai kim loại
          'Kim loại mạnh hơn (không tác dụng với nước) đẩy kim loại yếu hơn ra khỏi dung dịch muối. Muối đồng độc, chỉ thầy cô làm.',
          'A more reactive metal (one that does not react with water) displaces a less reactive one from its salt solution. Copper salts are toxic, so only the teacher does this.'),
        q('c8-sa-react-de2', 'real-world', 'c8-salts', 2,
          'Giả sử nước của một nhà máy chỉ lẫn muối CaCl₂. Kĩ sư muốn tách bớt ion Ca²⁺ ra dưới dạng chất rắn. Nên cho thêm dung dịch muối nào?', 'Suppose the water in a factory contains only the salt CaCl₂. The engineers want to remove Ca²⁺ ions as a solid. Which salt solution should they add?',
          [
            o('Na₂CO₃', 'Na₂CO₃', 'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl; CaCO₃ không tan nên lọc ra được.', 'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl; CaCO₃ is insoluble and can be filtered off.'),
            o('NaCl', 'NaCl', 'Muối này có cùng gốc −Cl nên đổi ion vẫn ra hai muối cũ. Cần gốc acid khác tạo muối Ca không tan.', 'This salt has the same −Cl radical, so swapping ions gives the same two salts. Find a radical that makes an insoluble Ca salt.'), // lỗi: chọn muối cùng gốc
            o('KNO₃', 'KNO₃', 'Mọi muối nitrate đều tan, nên muối này không tạo được chất rắn với Ca²⁺.', 'All nitrates are soluble, so this salt cannot make a solid with Ca²⁺.'), // lỗi: quên nitrate đều tan
            o('KCl', 'KCl', 'Đổi ion ở đây chỉ cho các muối đang có sẵn trong nước. Tìm gốc acid tạo kết tủa với Ca²⁺.', 'Swapping ions here only gives salts already in the water. Find a radical that makes a precipitate with Ca²⁺.')], // lỗi: không xét kết tủa
          'Hai dung dịch muối phản ứng khi tạo ra chất không tan. Với Ca²⁺, gốc carbonate tạo CaCO₃ không tan.',
          'Two salt solutions react when an insoluble substance forms. With Ca²⁺, the carbonate radical makes insoluble CaCO₃.'),
        q('c8-fe-npk-de1', 'real-world', 'c8-fertilizers', 3,
          'Ruộng lúa đủ nước, không sâu bệnh, nhưng thân cây yếu, dễ đổ và chịu lạnh kém. Theo vai trò các nguyên tố đã học, cây có thể đang thiếu gì?', 'A rice field has enough water and no pests, but the stems are weak, fall over easily and suffer in the cold. From the roles you learned, what may the plants be short of?',
          [
            o('Potassium (K)', 'Potassium (K)', 'K giúp cây cứng cáp, phân cành và chịu lạnh tốt hơn.', 'K makes plants sturdy, helps them branch and helps them stand the cold.'),
            o('Nitrogen (N)', 'Nitrogen (N)', 'N chủ yếu giúp thân, lá lớn lên. Ở đây cây kém cứng và kém chịu lạnh.', 'N mainly helps stems and leaves grow. Here the problem is weak stems and poor cold tolerance.'), // lỗi: N lo mọi việc của thân
            o('Phosphorus (P)', 'Phosphorus (P)', 'P chủ yếu giúp rễ phát triển, ra hoa, đậu quả. Đọc lại dấu hiệu trong đề.', 'P mainly helps roots, flowers and fruit. Read the signs in the question again.'), // lỗi: nhầm vai trò P
            o('Cả N, P và K', 'N, P and K together', 'Thiếu cả ba thì cây có thêm nhiều dấu hiệu khác. Các dấu hiệu ở đây chỉ hợp với một nguyên tố.', 'A shortage of all three would show more signs. The signs here fit only one element.')], // lỗi: đoán chung chung
          'K gắn với cứng cây, phân cành, chịu lạnh. Đây mới là dự đoán, muốn chắc thì đo đất rồi hỏi cán bộ nông nghiệp.',
          'K goes with sturdy stems, branching and cold tolerance. This is only a prediction; to be sure, test the soil and ask a farming adviser.'),
        q('c8-fe-npk-de2', 'compute', 'c8-fertilizers', 0,
          'Dựa vào bao phân trong hình, khối lượng K₂O quy đổi trong cả bao là bao nhiêu ki-lô-gam?', 'Look at the fertilizer bag in the picture. How many kilograms of K₂O does the whole bag count as?',
          [
            o('6 kg', '6 kg', 'Số thứ ba là K₂O: 40 × 15%.', 'The third number is K₂O: 40 × 15%.'),
            o('4 kg', '4 kg', 'Số này tính theo số đầu tiên trên nhãn. Thứ tự trên nhãn là N, P₂O₅, K₂O.', 'This uses the first number on the label. The order is N, P₂O₅, K₂O.'), // lỗi: 40 × 10%
            o('10 kg', '10 kg', 'Số này tính theo số ở giữa. Xem lại số nào ứng với K₂O.', 'This uses the middle number. Check which number stands for K₂O.'), // lỗi: 40 × 25%
            o('15 kg', '15 kg', 'Số này coi phần trăm là ki-lô-gam. Bao nặng 40 kg chứ không phải 100 kg.', 'This reads the percentage as kilograms. The bag weighs 40 kg, not 100 kg.')], // lỗi: đọc % thành kg
          'NPK 10-25-15 là 10% N, 25% P₂O₅, 15% K₂O. Khối lượng K₂O = 40 × 15% = 6 kg.',
          'NPK 10-25-15 means 10% N, 25% P₂O₅ and 15% K₂O. Mass of K₂O = 40 × 15% = 6 kg.', FIG.bag),
        q('c8-fe-safe-de1', 'real-world', 'c8-fertilizers', 2,
          'Nhà bác Tư còn nửa bao phân đạm NH₄NO₃. Bác nên cất ở đâu?', 'A farmer has half a bag of NH₄NO₃ fertilizer left. Where should it be kept?',
          [
            o('Kho khô ráo, bao có nhãn, xa bếp lửa', 'A dry shed, in its labelled bag, away from fire', 'Phân nitrate gặp lửa có thể nổ; có nhãn thì không ai dùng nhầm.', 'Nitrate fertilizer can explode near fire, and a label stops anyone using it by mistake.'),
            o('Góc bếp, cạnh lò, để phân không bị ẩm', 'A kitchen corner by the stove, to keep it dry', 'Giữ khô là đúng, nhưng chỗ này gần lửa và gần thức ăn. Phân nitrate gặp lửa có thể nổ.', 'Keeping it dry is right, but this is near fire and food. Nitrate fertilizer can explode near fire.'), // lỗi: chỉ lo ẩm
            o('Chai nước ngọt cũ, đậy thật kín nắp', 'An old soft drink bottle with a tight cap', 'Chai nước ngọt dễ làm trẻ em tưởng là đồ uống. Phân phải ở trong bao có nhãn của nó.', 'A child may take a soft drink bottle for a drink. Fertilizer must stay in its own labelled bag.'), // lỗi: đổi vật đựng
            o('Bờ giếng, để lúc cần hoà nước cho tiện', 'Beside the well, handy for mixing with water', 'Phân có thể rơi hoặc ngấm vào nước giếng. Phải cất xa nguồn nước.', 'Fertilizer can fall or soak into the well water. Keep it away from water sources.')], // lỗi: chỉ lo tiện dùng
          'Cất phân bón trong bao có nhãn, xa lửa, thức ăn, nguồn nước, trẻ em và vật nuôi. Việc này để người lớn làm.',
          'Keep fertilizer in its labelled bag, away from fire, food, water sources, children and animals. This is a job for adults.'),
        q('c8-fe-safe-de2', 'explain', 'c8-fertilizers', 1,
          'Bốn mảnh vườn như nhau được bón lượng phân khác nhau (số giả sử). Chọn lượng phân nào để vừa thu nhiều rau nhất, vừa ít gây ô nhiễm nhất?', 'Four identical plots get different amounts of fertilizer (made-up data). Which amount gives the most vegetables with the least risk of pollution?',
          [
            o('10 kg', '10 kg', 'Mức này đã cho 180 kg rau, cao nhất, mà dùng ít phân hơn mức cũng cho 180 kg.', 'This already gives 180 kg, the top harvest, with less fertilizer than the other plot that reached 180 kg.'),
            o('5 kg', '5 kg', 'Mức này ít phân nhất nhưng rau cũng ít nhất. Đề cần cả hai điều kiện.', 'This uses the least fertilizer but gives the fewest vegetables. The question asks for both conditions.'), // lỗi: chỉ xét ô nhiễm
            o('15 kg', '15 kg', 'Mức này thu nhiều rau thật. Xem có mức nào ít phân hơn mà cũng thu được chừng ấy không.', 'This does give a big harvest. See whether a smaller amount gives just as much.'), // lỗi: không so hai cột bằng nhau
            o('20 kg', '20 kg', 'Mức này nhiều phân nhất mà rau lại giảm. Bón nhiều hơn chưa chắc tốt hơn.', 'This uses the most fertilizer, yet the harvest drops. More is not always better.')], // lỗi: càng nhiều càng tốt
          'Từ 10 kg lên 15 kg, rau không tăng nên phần phân thêm vào chỉ phí và dễ trôi ra ao, sông. Đó là bón “đúng liều”.',
          'From 10 kg to 15 kg the harvest does not grow, so the extra fertilizer is wasted and easily washes into ponds and rivers. This is what “right dose” means.', FIG.dose)
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc8: KL.hoa8Drills };
})(typeof window === 'undefined' ? globalThis : window);
