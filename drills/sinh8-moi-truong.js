/* Ôn tập kĩ năng Sinh học 8 (KHTN 8), phần sức khoẻ cộng đồng và môi trường: 28 kĩ năng, mỗi kĩ năng 2 câu
 * (-de1 thông hiểu, -de2 vận dụng), 56 câu, 5 bộ. Chỉ dùng điều đã dạy trong 10 bài b8-herd-immunity, b8-blood-donation, b8-air-quality,
 * b8-uv-index, b8-populations-communities, b8-fish-count, b8-ecosystem, b8-ecological-factors, b8-biosphere, b8-environment.
 * Số liệu tự đặt đều ghi "giả sử". Mốc y tế (hiến máu, vaccine, VN_AQI, UV) lấy đúng như bài gốc.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/hoa8-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án; chi tiết cần đo lại mang data-part.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh8-moi-truong.test.js.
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

  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5); }
  function poly(pts, c, part, ex) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"' + (ex || '') + '/>'; }
  /** Mũi tên từ (x1, y1) tới (x2, y2). */
  function arrow(x1, y1, x2, y2, c, part) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * 12, by = y2 - uy * 12;
    return '<g' + (part ? ' data-part="' + part + '" data-v="' + [x1, y1, x2, y2].map(r1).join(' ') + '"' : '') + '>' + ln(x1, y1, bx, by, c || SOFT, 3.5) +
      path('M' + r1(x2) + ' ' + r1(y2) + ' L' + r1(bx - uy * 7) + ' ' + r1(by + ux * 7) + ' L' + r1(bx + uy * 7) + ' ' + r1(by - ux * 7) + ' Z', c || SOFT, c || SOFT, 1) + '</g>';
  }
  /** Ô chữ song ngữ, tâm (x, y), cao 54. */
  function node(x, y, w, vi, en, fill) { return box(x - w / 2, y - 27, w, 54, fill || '#ffffff', INK, 8) + (vi === en ? tx(x, y + 7, vi) : t2(x, y - 5, vi, en)); }
  /** Biểu đồ cột: items [[nhãn vi, nhãn en, giá trị], …], k đơn vị vẽ cho 1 đơn vị đo. */
  function bars(tVi, tEn, items, k, fill, aVi, aEn) {
    var top = Math.max.apply(null, items.map(function (b) { return b[2]; })) * k, y = 88 + top, step = 356 / items.length, w = Math.min(56, step * 0.6), two = items[0][0] !== items[0][1];
    var s = t2(16, 32, tVi, tEn, 'start') + ln(20, y, 380, y, INK, 2.5);
    items.forEach(function (b, i) {
      var x = 22 + step * (i + 0.5), h = b[2] * k;
      s += box(x - w / 2, y - h, w, h, fill, INK, 0, ' data-bar="' + b[1] + '"') + tx(x, y - h - 7, String(b[2])) + (two ? t2(x, y + 25, b[0], b[1]) : tx(x, y + 25, b[0]));
    });
    return fig(y + (two ? 62 : 40), s, aVi, aEn);
  }
  /** Người vẽ đơn giản, chân ở (x, y), cao 56. */
  function person(x, y, fill, part) { return dot(x, y - 45, 11, fill, INK, ' data-part="' + part + '"') + path('M' + (x - 14) + ' ' + y + ' C' + (x - 14) + ' ' + (y - 42) + ' ' + (x + 14) + ' ' + (y - 42) + ' ' + (x + 14) + ' ' + y + ' Z', fill, INK); }

  FIG.contacts = fig(286,
    tx(84, 66, 'R₀ = 4') + person(200, 92, '#fca5a5', 'case') + t2(290, 54, '1 ca bệnh', '1 case') +
      [70, 157, 243, 330].map(function (x) { return arrow(200 + (x - 200) * 0.12, 102, x, 146) + person(x, 210, '#ffffff', 'contact'); }).join('') +
      t2(200, 242, 'Bốn người, chưa ai có miễn dịch', 'Four people, nobody immune yet'),
    'Một ca bệnh ở trên có mũi tên tới bốn người ở dưới. Hình ghi R₀ = 4 và chưa ai có miễn dịch.',
    'One case at the top has arrows to four people below. The picture says R₀ = 4 and nobody is immune yet.');

  FIG.communes = bars('Người có miễn dịch (%)', 'People who are immune (%)', [['Xã A', 'A', 92], ['Xã B', 'B', 86], ['Xã C', 'C', 90], ['Xã D', 'D', 81]], 1.8, '#a7f3d0',
    'Biểu đồ cột tỉ lệ người có miễn dịch: xã A 92%, xã B 86%, xã C 90%, xã D 81%.',
    'Bar chart of the share of people who are immune: commune A 92%, B 86%, C 90%, D 81%.');

  /* Mức máu theo tuần: 38 đơn vị vẽ cho 1 tuần; đường 1 đầy lại sau 0,25 tuần (khoảng 2 ngày), đường 2 sau 7 tuần. */
  FIG.refill = (function () {
    var X = function (w) { return 50 + w * 38; }, i, s = t2(16, 32, 'Mức trước khi hiến', 'Level before giving blood', 'start') + ln(50, 90, 374, 90, SOFT, 2, ' stroke-dasharray="6 5"');
    for (i = 0; i <= 8; i++) s += ln(X(i), 230, X(i), 236, INK, 2) + tx(X(i), 256, String(i));
    return fig(314, s + axes(50, 230, 380, 72) + poly([[X(0), 190], [X(0.25), 90], [X(8), 90]], '#d97706', 'l1') + poly([[X(0), 190], [X(7), 90], [X(8), 90]], '#dc2626', 'l2', ' stroke-dasharray="10 5"') +
      tx(84, 116, '1', 'middle', '#b45309') + tx(214, 166, '2', 'middle', '#dc2626') + t2(214, 280, 'Số tuần sau khi hiến', 'Weeks after giving blood'),
      'Đồ thị mức hai thành phần máu sau khi hiến. Đường 1 về mức cũ trong tuần đầu, chỉ sau khoảng 2 ngày. Đường 2 tăng từ từ và về mức cũ ở tuần thứ 7.',
      'Graph of two parts of blood after a donation. Line 1 returns to the old level within the first week, after about 2 days. Line 2 rises slowly and returns to the old level in week 7.');
  })();

  FIG.donors = fig(304, table([14, 90, 160, 232, 386], [['Tên', 'Name'], ['Tuổi', 'Age'], ['Nặng', 'Mass'], ['Lần trước', 'Last time']],
    [['Nam', '17', '58 kg', ['chưa hiến', 'never']], ['Mai', '35', '55 kg', ['8 tuần', '8 weeks']], ['Long', '28', '52 kg', ['15 tuần', '15 weeks']], ['Thu', '64', '60 kg', ['30 tuần', '30 weeks']]], 54),
    'Bảng bốn người. Nam 17 tuổi, 58 kg, chưa hiến lần nào. Mai 35 tuổi, 55 kg, hiến lần trước cách 8 tuần. Long 28 tuổi, 52 kg, cách 15 tuần. Thu 64 tuổi, 60 kg, cách 30 tuần.',
    'Table of four people. Nam, 17, 58 kg, never gave blood. Mai, 35, 55 kg, last gave 8 weeks ago. Long, 28, 52 kg, 15 weeks ago. Thu, 64, 60 kg, 30 weeks ago.');

  /** Đồ thị theo giờ: trục ngang đúng tỉ lệ thời gian; pts [[giờ, giá trị, dx, dy], …]. */
  function hourly(tVi, tEn, pts, X, Y, base, aVi, aEn) {
    var s = t2(16, 32, tVi, tEn, 'start') + axes(44, base, 388, 66);
    pts.forEach(function (p) { s += ln(X(p[0]), base, X(p[0]), base + 6, INK, 2) + tx(X(p[0]), base + 26, String(p[0])); });
    s += poly(pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), '#2563eb', 'line');
    pts.forEach(function (p) { s += dot(X(p[0]), Y(p[1]), 6, '#ffffff', '#2563eb') + tx(X(p[0]) + p[2], Y(p[1]) + p[3], String(p[1])); });
    return fig(base + 82, s + t2(210, base + 50, 'Giờ trong ngày', 'Hour of the day'), aVi, aEn);
  }
  FIG.aqiDay = hourly('VN_AQI (giả sử)', 'VN_AQI (made up)', [[5, 88, 4, 28], [7, 132, 0, -14], [10, 118, 10, -14], [13, 64, -4, 28], [16, 72, 6, 28], [19, 158, 0, -14], [22, 109, 0, 28]],
    function (h) { return 62 + (h - 5) * 18; }, function (v) { return 270 - v * 1.1; }, 270,
    'Đồ thị VN_AQI theo giờ (giả sử): 5 giờ 88, 7 giờ 132, 10 giờ 118, 13 giờ 64, 16 giờ 72, 19 giờ 158, 22 giờ 109.',
    'Graph of VN_AQI by hour (made up): 5:00 88, 7:00 132, 10:00 118, 13:00 64, 16:00 72, 19:00 158, 22:00 109.');
  FIG.uvDay = hourly('Chỉ số UV (giả sử)', 'UV index (made up)', [[8, 2, 12, 26], [10, 6, -16, -8], [12, 10, 0, -14], [14, 8, 16, -8], [16, 3, 16, -8], [18, 0, 8, -14]],
    function (h) { return 62 + (h - 8) * 30; }, function (v) { return 252 - v * 16; }, 252,
    'Đồ thị chỉ số UV theo giờ (giả sử): 8 giờ là 2, 10 giờ là 6, 12 giờ là 10, 14 giờ là 8, 16 giờ là 3, 18 giờ là 0.',
    'Graph of the UV index by hour (made up): 2 at 8:00, 6 at 10:00, 10 at 12:00, 8 at 14:00, 3 at 16:00, 0 at 18:00.');

  FIG.aqiTable = fig(262, table([70, 200, 330], [['Giờ đo', 'Time'], ['VN_AQI', 'VN_AQI']], [['5:00', '40'], ['6:00', '65'], ['9:00', '125'], ['13:00', '165'], ['17:00', '177']], 35),
    'Bảng VN_AQI (giả sử): 5:00 là 40, 6:00 là 65, 9:00 là 125, 13:00 là 165, 17:00 là 177.', 'Table of VN_AQI (made up): 40 at 5:00, 65 at 6:00, 125 at 9:00, 165 at 13:00, 177 at 17:00.');
  FIG.slots = fig(302, table([70, 210, 330], [['Buổi', 'Time'], ['VN_AQI', 'VN_AQI']], [[['Sáng', 'Morning'], '118'], [['Trưa', 'Noon'], '162'], [['Chiều', 'Afternoon'], '84'], [['Tối', 'Evening'], '107']], 53),
    'Bảng dự báo VN_AQI (giả sử): sáng 118, trưa 162, chiều 84, tối 107.', 'Table of forecast VN_AQI (made up): morning 118, noon 162, afternoon 84, evening 107.');

  /* Bốn hạt cùng tỉ lệ: 5 đơn vị vẽ cho 1 µm đường kính. */
  FIG.dust = fig(250, [['A', '1,2', 48], ['B', '2,5', 122], ['C', '4', 196], ['D', '30', 310]].map(function (p) {
    return tx(p[2], 36, p[0]) + dot(p[2], 128, +p[1].replace(',', '.') * 2.5, '#a8a29e', 'none', ' data-dust="' + p[0] + '"') + num(p[2], 232, p[1] + ' µm');
  }).join(''),
  'Bốn hạt bụi vẽ cùng tỉ lệ, ghi đường kính: A 1,2 µm, B 2,5 µm, C 4 µm, D 30 µm.', 'Four dust particles drawn to the same scale, labelled by diameter: A 1.2 µm, B 2.5 µm, C 4 µm, D 30 µm.');

  FIG.uvWeek = bars('Chỉ số UV giữa trưa (giả sử)', 'Midday UV index (made up)', [['Thứ Hai', 'Mon', 5], ['Thứ Ba', 'Tue', 9], ['Thứ Tư', 'Wed', 6], ['Thứ Năm', 'Thu', 11]], 14, '#fde68a',
    'Biểu đồ cột chỉ số UV giữa trưa: Thứ Hai 5, Thứ Ba 9, Thứ Tư 6, Thứ Năm 11.', 'Bar chart of the midday UV index: Monday 5, Tuesday 9, Wednesday 6, Thursday 11.');

  /* Cọc cao 1 m vẽ 50; bóng vẽ cùng tỉ lệ; Mặt Trời nằm trên đường nối đầu bóng với đỉnh cọc. */
  FIG.shadows = fig(292, [[1.5, 0, 0], [2.2, 1, 0], [0.5, 0, 1], [1.2, 1, 1]].map(function (p, i) {
    var x = 66 + p[1] * 194, y = 126 + p[2] * 138, L = Math.hypot(p[0], 1), sx = x - p[0] / L * 42, sy = y - 50 - 42 / L;
    return ln(x - 54, y, x + 126, y, LINE, 2) + ln(x, y, x + p[0] * 50, y, '#334155', 8, ' data-shadow="' + (i + 1) + '"') + ln(x, y, x, y - 50, '#b45309', 6, ' data-pole="' + (i + 1) + '"') + dot(sx, sy, 9, '#facc15', '#d97706') + tx(x + 108, y - 74, String(i + 1));
  }).join(''),
  'Bốn hình cùng một cây cọc và bóng của nó trên sân phẳng. Hình 1: bóng dài gấp rưỡi cọc. Hình 2: bóng dài hơn gấp đôi cọc. Hình 3: bóng bằng nửa cọc. Hình 4: bóng dài hơn cọc một chút.',
  'Four pictures of the same pole and its shadow on flat ground. Picture 1: the shadow is one and a half times the pole. Picture 2: more than twice the pole. Picture 3: half the pole. Picture 4: a little longer than the pole.');

  FIG.glasses = fig(306, table([14, 78, 226, 386], [['Kính', 'Pair'], ['Màu kính', 'Lens'], ['Nhãn ghi', 'Label']],
    [['A', ['đen đậm', 'very dark'], ['không có', 'none']], ['B', ['rất nhạt', 'very pale'], 'UV400'], ['C', ['nâu đậm', 'dark brown'], ['kiểu mới', 'new style']], ['D', ['xanh nhạt', 'pale blue'], ['không có', 'none']]], 54),
    'Bảng bốn kính. A: đen đậm, không có nhãn. B: rất nhạt, nhãn UV400. C: nâu đậm, nhãn “kiểu mới”. D: xanh nhạt, không có nhãn.',
    'Table of four pairs. A: very dark, no label. B: very pale, label UV400. C: dark brown, label “new style”. D: pale blue, no label.');

  /* Ao: 5 cá dài, 3 cá tròn, 4 ốc, 2 khóm rong. */
  function slim(x, y) { return '<g data-kind="slim">' + path('M' + (x - 24) + ' ' + y + ' Q' + x + ' ' + (y - 15) + ' ' + (x + 20) + ' ' + y + ' L' + (x + 32) + ' ' + (y - 9) + ' L' + (x + 32) + ' ' + (y + 9) + ' L' + (x + 20) + ' ' + y + ' Q' + x + ' ' + (y + 15) + ' ' + (x - 24) + ' ' + y + ' Z', '#93c5fd', INK) + dot(x - 14, y - 2, 1.5, INK) + '</g>'; }
  function round(x, y) { return '<g data-kind="round">' + path('M' + (x + 14) + ' ' + y + ' L' + (x + 30) + ' ' + (y - 14) + ' L' + (x + 30) + ' ' + (y + 14) + ' Z', '#fb923c', INK) + dot(x, y, 17, '#fdba74') + dot(x - 8, y - 4, 1.5, INK) + '</g>'; }
  function snail(x, y) { return '<g data-kind="snail">' + path('M' + (x - 24) + ' ' + y + ' L' + (x + 18) + ' ' + y + ' L' + (x + 12) + ' ' + (y - 8) + ' L' + (x - 14) + ' ' + (y - 8) + ' L' + (x - 22) + ' ' + (y - 16) + ' Z', '#e7e5e4', INK) + dot(x + 1, y - 14, 11, '#a16207') + dot(x + 1, y - 14, 4, '#fde68a') + '</g>'; }
  function weed(x, y) { return '<g data-kind="weed">' + [-12, 0, 12].map(function (d) { return path('M' + (x + d) + ' ' + y + ' q-9 -18 0 -34 q9 -16 0 -34', 'none', '#15803d', 5); }).join('') + '</g>'; }
  FIG.pond = fig(268, box(14, 14, 372, 240, '#e0f2fe', '#0369a1', 12) + box(16, 226, 368, 26, '#d6b98c', '#a16207') +
    [[70, 50], [150, 84], [70, 118], [230, 48], [160, 148]].map(function (p) { return slim(p[0], p[1]); }).join('') + [[320, 60], [262, 112], [336, 128]].map(function (p) { return round(p[0], p[1]); }).join('') +
    [[120, 226], [180, 226], [270, 226], [340, 226]].map(function (p) { return snail(p[0], p[1]); }).join('') + weed(48, 226) + weed(226, 226),
  'Trong ao có năm con cá xanh thân dài, ba con cá cam thân tròn, bốn con ốc và hai khóm rong.', 'In the pond there are five long blue fish, three round orange fish, four snails and two clumps of waterweed.');

  /* Bốn tháp tuổi, 1,7 đơn vị vẽ cho 1 con; từ dưới lên: trước, đang, sau sinh sản. */
  FIG.pyramids = fig(268, [['A', [30, 60, 40]], ['B', [90, 50, 20]], ['C', [52, 50, 25]], ['D', [20, 45, 48]]].map(function (d, i) {
    var x = 102 + (i % 2) * 196, y = 128 + (i > 1 ? 126 : 0);
    return tx(x - 80, y - 74, d[0]) + d[1].map(function (n, k) { return box(x - n * 0.85, y - 28 * (k + 1), n * 1.7, 28, ['#86efac', '#fde68a', '#cbd5e1'][k], INK, 0, ' data-pyr="' + d[0] + k + '"') + tx(x, y - 28 * k - 7, String(n)); }).join('');
  }).join(''),
  'Bốn tháp tuổi, đọc từ thanh dưới lên. Đàn A: 30, 60, 40 con. Đàn B: 90, 50, 20 con. Đàn C: 52, 50, 25 con. Đàn D: 20, 45, 48 con.',
  'Four age pyramids, read from the bottom bar up. Herd A: 30, 60, 40. Herd B: 90, 50, 20. Herd C: 52, 50, 25. Herd D: 20, 45, 48.');

  FIG.diversity = fig(302, table([20, 100, 200, 380], [['Nơi', 'Place'], ['Số loài', 'Species'], ['Mỗi loài', 'Each species']],
    [['P', '45', ['đông con', 'many']], ['Q', '45', ['rất ít con', 'very few']], ['R', '12', ['đông con', 'many']], ['S', '12', ['rất ít con', 'very few']]], 53),
    'Bảng bốn nơi. P: 45 loài, mỗi loài đông con. Q: 45 loài, mỗi loài rất ít con. R: 12 loài, mỗi loài đông con. S: 12 loài, mỗi loài rất ít con.',
    'Table of four places. P: 45 species, many of each. Q: 45 species, very few of each. R: 12 species, many of each. S: 12 species, very few of each.');
  FIG.hill = fig(248, table([14, 112, 206, 386], [['Loài', 'Species'], ['Số cây', 'Plants'], ['Mọc ở đâu', 'Where']],
    [['X', '900', ['nhiều nơi', 'many places']], ['Y', '15', ['chỉ đồi này', 'only this hill']], ['Z', '6', ['nhiều nơi', 'many places']]], 53),
    'Bảng ba loài cây trên đồi. X: 900 cây, mọc ở nhiều nơi. Y: 15 cây, chỉ mọc ở đồi này. Z: 6 cây, mọc ở nhiều nơi.',
    'Table of three plant species on the hill. X: 900 plants, grows in many places. Y: 15 plants, grows only on this hill. Z: 6 plants, grows in many places.');

  /* Mẻ lưới 24 con, 6 con có chấm cam. */
  FIG.net = (function () {
    var s = box(16, 16, 368, 216, '#e0f2fe', '#0369a1', 14, ' stroke-dasharray="8 5"'), mark = [2, 7, 9, 16, 18, 23], i, x, y;
    for (i = 0; i < 24; i++) {
      x = 48 + (i % 6) * 60; y = 46 + Math.floor(i / 6) * 52;
      s += '<g data-fish="' + (mark.indexOf(i) >= 0 ? 'marked' : 'plain') + '">' + path('M' + (x - 22) + ' ' + y + ' Q' + (x - 2) + ' ' + (y - 24) + ' ' + (x + 16) + ' ' + y + ' L' + (x + 28) + ' ' + (y - 10) + ' L' + (x + 28) + ' ' + (y + 10) + ' L' + (x + 16) + ' ' + y + ' Q' + (x - 2) + ' ' + (y + 24) + ' ' + (x - 22) + ' ' + y + ' Z', '#7dd3fc', INK) + (mark.indexOf(i) >= 0 ? dot(x - 1, y, 7, '#f97316') : '') + '</g>';
    }
    return fig(248, s, 'Mẻ lưới lần hai có 24 con cá, trong đó 6 con mang chấm cam.', 'The second net holds 24 fish, and 6 of them carry an orange dot.');
  })();

  /* Năm lần ước lượng: trục đứng từ 240, 1,5 đơn vị vẽ cho 1 con. */
  FIG.estimates = (function () {
    var Y = function (v) { return 250 - (v - 240) * 1.5; }, X = function (i) { return 100 + i * 62; }, s = t2(16, 32, 'Ước lượng (con)', 'Estimate (fish)', 'start') + axes(62, 250, 386, 72);
    [240, 260, 280, 300, 320, 340].forEach(function (v) { s += ln(56, Y(v), 62, Y(v), INK, 2) + tx(52, Y(v) + 7, String(v), 'end'); });
    s += ln(62, Y(300), 380, Y(300), '#dc2626', 3, ' stroke-dasharray="8 5" data-part="max"');
    [276, 318, 288, 330, 292].forEach(function (v, i) { s += dot(X(i), Y(v), 7, '#2563eb', INK, ' data-est="' + v + '"') + tx(X(i), Y(v) + (v > 300 ? -14 : 28), String(v)) + tx(X(i), 276, String(i + 1)); });
    return fig(330, s + t2(224, 300, 'Lần đo', 'Try'), 'Năm lần ước lượng số cá (giả sử): 276, 318, 288, 330, 292 con. Vạch đỏ nét đứt ở mức tối đa 300 con.', 'Five estimates of the number of fish (made up): 276, 318, 288, 330 and 292. A dashed red line marks the limit of 300 fish.');
  })();

  FIG.cycle = fig(322, node(82, 48, 132, 'Cỏ', 'Grass', '#dcfce7') + node(314, 48, 132, 'Bò', 'Cow') + node(314, 162, 132, 'Xác, phân', 'Waste', '#f5f5f4') + node(314, 276, 132, '?', '?', '#fef3c7') + node(84, 276, 148, 'Chất khoáng', 'Minerals') +
    arrow(150, 48, 246, 48) + arrow(314, 77, 314, 133) + arrow(130, 77, 246, 150) + arrow(314, 191, 314, 247) + arrow(246, 276, 160, 276) + arrow(82, 247, 82, 77),
  'Sơ đồ đồng cỏ: cỏ tới bò; xác cây và phân bò tới ô dấu hỏi; ô dấu hỏi tới chất khoáng trong đất; chất khoáng trở lại cỏ.', 'Diagram of a pasture: grass to cow; dead plants and dung to a box with a question mark; that box to minerals in the soil; minerals back to grass.');

  FIG.chain = fig(376, [['Cỏ', 'Grass'], ['Dế', 'Cricket'], ['Gà', 'Chicken'], ['Chồn', 'Weasel']].map(function (n, i) { return node(180, 46 + i * 94, 140, n[0], n[1], i ? '#ffffff' : '#dcfce7'); }).join('') +
    arrow(180, 76, 180, 110, '#2563eb', 'a1') + arrow(180, 170, 180, 204, '#2563eb', 'a2') + arrow(180, 298, 180, 264, '#2563eb', 'a3') + tx(214, 100, '1') + tx(214, 194, '2') + tx(214, 288, '3'),
  'Chuỗi vẽ từ trên xuống: cỏ, dế, gà, chồn. Mũi tên 1 từ cỏ tới dế. Mũi tên 2 từ dế tới gà. Mũi tên 3 từ chồn tới gà.', 'A chain drawn from top to bottom: grass, cricket, chicken, weasel. Arrow 1 goes from grass to cricket. Arrow 2 goes from cricket to chicken. Arrow 3 goes from weasel to chicken.');

  /* Lưới thức ăn trong ao: 6 loài, 7 mũi tên. */
  FIG.web = (function () {
    var N = { tao: [200, 316, 'Tảo', 'Algae'], tep: [82, 226, 'Tép', 'Shrimp'], oc: [318, 226, 'Ốc', 'Snail'], ro: [82, 132, 'Cá rô', 'Perch'], tre: [318, 132, 'Cá trê', 'Catfish'], co: [200, 44, 'Cò', 'Egret'] };
    var s = [['tao', 'tep', 140, 306, 100, 256], ['tao', 'oc', 260, 306, 300, 256], ['tep', 'ro', 82, 197, 82, 162], ['tep', 'tre', 142, 210, 256, 148], ['oc', 'tre', 318, 197, 318, 162], ['ro', 'co', 100, 103, 140, 56], ['tre', 'co', 300, 103, 260, 56]].map(function (e) { return arrow(e[2], e[3], e[4], e[5], '#2563eb', e[0] + '-' + e[1]); }).join('');
    Object.keys(N).forEach(function (k) { s += node(N[k][0], N[k][1], 116, N[k][2], N[k][3], k === 'tao' ? '#dcfce7' : '#ffffff'); });
    return fig(358, s, 'Lưới thức ăn trong ao. Tảo tới tép và ốc. Tép tới cá rô và cá trê. Ốc tới cá trê. Cá rô và cá trê tới cò.', 'A pond food web. Algae to shrimp and snail. Shrimp to perch and catfish. Snail to catfish. Perch and catfish to egret.');
  })();

  FIG.young = fig(302, table([12, 164, 278, 388], [['Loài', 'Species'], ['Con non', 'Young'], ['Lớn lên', 'Adult']],
    [[['Ve sầu', 'Cicada'], ['trong đất', 'in soil'], ['trên cạn', 'on land']], [['Muỗi', 'Mosquito'], ['dưới nước', 'in water'], ['trên cạn', 'on land']], [['Bướm', 'Butterfly'], ['trên cạn', 'on land'], ['trên cạn', 'on land']], [['Châu chấu', 'Grasshopper'], ['trên cạn', 'on land'], ['trên cạn', 'on land']]], 53),
    'Bảng nơi sống. Ve sầu: con non trong đất, lớn lên trên cạn. Muỗi: con non dưới nước, lớn lên trên cạn. Bướm và châu chấu: cả con non và con trưởng thành đều trên cạn.',
    'Table of habitats. Cicada: young in soil, adult on land. Mosquito: young in water, adult on land. Butterfly and grasshopper: both young and adult on land.');
  FIG.pots = fig(196, table([20, 110, 240, 380], [['Chậu', 'Pot'], ['Ánh sáng', 'Light'], ['Nước tưới', 'Water']], [['A', ['có nắng', 'sunny'], '100 mL'], ['B', ['tủ tối', 'dark'], '20 mL']], 53),
    'Bảng hai chậu cây. Chậu A: có nắng, tưới 100 mL mỗi ngày. Chậu B: trong tủ tối, tưới 20 mL mỗi ngày.', 'Table of two pots. Pot A: sunny, 100 mL of water a day. Pot B: in a dark cupboard, 20 mL of water a day.');

  /* Đường giới hạn sinh thái: 11 đơn vị vẽ cho 1 °C; 12 – 26 – 36 °C; vùng thuận lợi 22–30 °C. */
  FIG.curve = (function () {
    var X = function (c) { return 48 + (c - 10) * 11; }, g = function (c) { var u = c < 26 ? (c - 12) / 14 : (36 - c) / 10; return Math.pow(Math.sin(u * Math.PI / 2), 2); }, p = [], c;
    for (c = 12; c <= 36; c++) p.push([X(c), 250 - 140 * g(c)]);
    return fig(336, '<rect data-part="best" x="' + X(22) + '" y="84" width="' + (X(30) - X(22)) + '" height="166" fill="#dcfce7"/>' + t2(X(26), 34, 'Khoảng thuận lợi', 'Best range') + axes(48, 250, 386, 84) + poly(p, '#15803d', 'curve') +
      ln(X(15), 250, X(15), 116, '#ea580c', 3, ' stroke-dasharray="6 5" data-part="M"') + tx(X(15), 108, 'M', 'middle', '#c2410c') +
      [12, 15, 26, 36].map(function (v) { return ln(X(v), 250, X(v), 256, INK, 2) + tx(X(v), 276, String(v)); }).join('') + t2(217, 302, 'Nhiệt độ nước (°C)', 'Water temperature (°C)'),
      'Đường cong mức sống của cá T theo nhiệt độ: bắt đầu ở 12 °C, cao nhất ở 26 °C, kết thúc ở 36 °C. Khoảng thuận lợi tô xanh từ 22 đến 30 °C. Vạch M ở 15 °C.',
      'Curve of how well fish T lives against temperature: it starts at 12 °C, is highest at 26 °C and ends at 36 °C. The best range is shaded from 22 to 30 °C. Mark M is at 15 °C.');
  })();
  /* Thanh giới hạn nhiệt độ: 9,4 đơn vị vẽ cho 1 °C. */
  FIG.ranges = (function () {
    var X = function (c) { return 48 + (c - 5) * 9.4; }, s = '';
    [5, 10, 15, 20, 25, 30, 35, 40].forEach(function (c) { s += ln(X(c), 24, X(c), 226, '#cbd5e1', 1.5) + tx(X(c), 250, String(c)); });
    [['A', 16, 38], ['B', 10, 31], ['C', 12, 35], ['D', 18, 30]].forEach(function (r, i) { var y = 28 + i * 50; s += tx(24, y + 25, r[0]) + box(X(r[1]), y, X(r[2]) - X(r[1]), 36, '#bae6fd', INK, 6, ' data-range="' + r[0] + '"') + tx(X(r[1]) + 18, y + 25, String(r[1])) + tx(X(r[2]) - 18, y + 25, String(r[2])); });
    return fig(306, s + t2(212, 276, 'Nhiệt độ nước (°C)', 'Water temperature (°C)'), 'Khoảng nhiệt độ bốn loài cá chịu được (giả sử). A: 16 đến 38 °C. B: 10 đến 31 °C. C: 12 đến 35 °C. D: 18 đến 30 °C.', 'Temperature ranges that four fish species can stand (made up). A: 16 to 38 °C. B: 10 to 31 °C. C: 12 to 35 °C. D: 18 to 30 °C.');
  })();

  /* Khí hậu bốn nơi: 5,8 đơn vị vẽ cho 1 °C; 0,08 cho 1 mm mưa. */
  FIG.climate = (function () {
    var X = function (t) { return 76 + (t + 20) * 5.8; }, Y = function (r) { return 262 - r * 0.08; }, s = t2(16, 32, 'Mưa mỗi năm (mm)', 'Rain per year (mm)', 'start') + axes(76, 262, 386, 72);
    [500, 1000, 1500, 2000].forEach(function (r) { s += ln(76, Y(r), 380, Y(r), '#cbd5e1', 1.5) + tx(68, Y(r) + 7, String(r), 'end'); });
    [-20, -10, 0, 10, 20, 30].forEach(function (t) { s += ln(X(t), 262, X(t), 268, INK, 2) + tx(X(t), 288, String(t).replace('-', '−')); });
    [['A', 26, 2100], ['B', 28, 120], ['C', -10, 250], ['D', 25, 1000]].forEach(function (p) { s += dot(X(p[1]), Y(p[2]), 7, '#7c3aed', INK, ' data-place="' + p[0] + '"') + tx(X(p[1]) - 20, Y(p[2]) - 4, p[0]); });
    return fig(344, s + t2(226, 312, 'Nhiệt độ trung bình năm (°C)', 'Mean yearly temperature (°C)'), 'Bốn nơi (giả sử) theo nhiệt độ trung bình và lượng mưa mỗi năm. A: 26 °C, 2 100 mm. B: 28 °C, 120 mm. C: −10 °C, 250 mm. D: 25 °C, 1 000 mm.', 'Four places (made up) by mean temperature and yearly rain. A: 26 °C, 2100 mm. B: 28 °C, 120 mm. C: −10 °C, 250 mm. D: 25 °C, 1000 mm.');
  })();

  /* Cột nước biển: 0,08 đơn vị vẽ cho 1 m. */
  FIG.sea = (function () {
    var Y = function (d) { return 70 + d * 0.08; }, s = t2(16, 30, 'Độ sâu (m)', 'Depth (m)', 'start') + '<rect x="84" y="70" width="296" height="240" fill="#bfdbfe"/><rect x="84" y="310" width="296" height="18" fill="#a16207"/>';
    [0, 500, 1000, 1500, 2000, 2500, 3000].forEach(function (d) { s += ln(76, Y(d), 84, Y(d), INK, 2) + tx(70, Y(d) + 7, String(d), 'end'); });
    [['A', 100, 130], ['B', 900, 200], ['C', 1800, 270], ['D', 2600, 336]].forEach(function (p) { s += dot(p[2], Y(p[1]), 7, '#facc15', INK, ' data-depth="' + p[0] + '"') + tx(p[2] + 20, Y(p[1]) + 8, p[0]); });
    return fig(340, s, 'Cột nước biển từ 0 m đến đáy ở 3 000 m. Điểm A ở 100 m, B ở 900 m, C ở 1 800 m, D ở 2 600 m.', 'A column of sea water from 0 m to the bottom at 3000 m. Point A is at 100 m, B at 900 m, C at 1800 m, D at 2600 m.');
  })();

  /* Chuột (trăm con) và cú (con) theo năm: 14 đơn vị vẽ cho 1. */
  FIG.owls = (function () {
    var X = function (y) { return 60 + (y - 1) * 60; }, Y = function (v) { return 270 - v * 14; }, s = ln(18, 27, 48, 27, '#a16207', 4) + t2(56, 32, 'Chuột (trăm con)', 'Mice (hundreds)', 'start') + ln(262, 27, 292, 27, '#2563eb', 4, ' stroke-dasharray="8 5"') + t2(300, 32, 'Cú (con)', 'Owls', 'start');
    [4, 8, 12].forEach(function (v) { s += ln(46, Y(v), 376, Y(v), '#cbd5e1', 1.5) + tx(38, Y(v) + 7, String(v), 'end'); });
    [1, 2, 3, 4, 5, 6].forEach(function (y) { s += ln(X(y), 270, X(y), 276, INK, 2) + tx(X(y), 296, String(y)); });
    return fig(350, s + axes(46, 270, 384, 84) + poly([4, 8, 12, 7, 4, 6].map(function (v, i) { return [X(i + 1), Y(v)]; }), '#a16207', 'mice') + poly([2, 3, 5, 8, 5, 3].map(function (v, i) { return [X(i + 1), Y(v)]; }), '#2563eb', 'owls', ' stroke-dasharray="8 5"') + t2(210, 320, 'Năm', 'Year'),
      'Đồ thị sáu năm (giả sử). Chuột, tính bằng trăm con: 4, 8, 12, 7, 4, 6. Cú, tính bằng con: 2, 3, 5, 8, 5, 3.', 'Graph over six years (made up). Mice, in hundreds: 4, 8, 12, 7, 4, 6. Owls: 2, 3, 5, 8, 5, 3.');
  })();

  FIG.river = fig(238, t2(16, 32, 'Chất X trong nước (mg/L)', 'Substance X in the water (mg/L)', 'start') + '<rect x="14" y="104" width="372" height="42" fill="#93c5fd"/>' + arrow(166, 125, 234, 125, '#1d4ed8', 'flow') +
    [['A', 2, 54], ['B', 40, 138], ['C', 24, 262], ['D', 9, 346]].map(function (p) { return dot(p[2], 125, 7, '#ffffff', INK, ' data-site="' + p[0] + '"') + tx(p[2], 92, String(p[1])) + tx(p[2], 174, p[0]); }).join('') + t2(200, 200, 'Mũi tên chỉ chiều dòng chảy', 'The arrow shows the flow'),
  'Dòng sông chảy từ trái sang phải qua bốn điểm đo chất X: A 2 mg/L, B 40 mg/L, C 24 mg/L, D 9 mg/L.', 'A river flows from left to right past four points where substance X is measured: A 2 mg/L, B 40 mg/L, C 24 mg/L, D 9 mg/L.');
  FIG.gibbons = bars('Số vượn bị mất trong 5 năm (giả sử)', 'Gibbons lost in 5 years (made up)', [['Mắc bẫy', 'Traps', 28], ['Mất rừng', 'Forest loss', 9], ['Bệnh', 'Disease', 3]], 5, '#fca5a5',
    'Biểu đồ cột số vượn bị mất: mắc bẫy 28 con, mất rừng 9 con, bệnh 3 con.', 'Bar chart of gibbons lost: 28 to traps, 9 to forest loss, 3 to disease.');

  /* ---------- câu hỏi ---------- */
  KL.sinh8MoiTruongDrills = [
    { id: 'sinh8-mt-cong-dong', title: { vi: 'Sinh học 8 · Miễn dịch cộng đồng, hiến máu', en: 'Biology 8 · Herd immunity and blood donation' }, goal: GOAL,
      levels: [
        lv('b8-hi-threshold', 'Ngưỡng miễn dịch cộng đồng', 'The herd immunity threshold'),
        lv('b8-hi-protect', 'Tiêm đủ mũi, che chở người chưa tiêm được', 'Full doses and protecting those who cannot be vaccinated'),
        lv('b8-bd-refill', 'Cơ thể bù lại máu sau khi hiến', 'How the body refills after giving blood'),
        lv('b8-bd-rules', 'Lượng máu và lịch hiến an toàn', 'Safe donation amounts and schedule')],
      questions: [
        q('b8-hi-threshold-de1', 'compute', 'b8-herd-immunity', 1,
          'Giả sử một bệnh có R₀ = 4 như hình vẽ. Trong mô hình đơn giản, ngưỡng miễn dịch cộng đồng của bệnh này là bao nhiêu phần trăm?', 'Suppose a disease has R₀ = 4, as in the picture. In the simple model, what is its herd immunity threshold, in percent?',
          [
            o('75%', '75%', 'Khi 3 trong 4 người đã miễn dịch, mỗi ca chỉ còn lây cho 1 người. Đó là mốc (R₀ − 1)/R₀.', 'When 3 out of 4 people are immune, each case infects only 1 more. That is the point (R₀ − 1)/R₀.'),
            o('25%', '25%', 'Số này là phần người chưa miễn dịch lúc đúng ngưỡng. Đề hỏi phần đã miễn dịch.', 'This is the share who are not immune at the threshold. The question asks for the share who are.'), // lỗi: lấy 1/R₀
            o('80%', '80%', 'Số này đến từ phép chia cho R₀ + 1. Mẫu của công thức chính là R₀, không cộng thêm.', 'This comes from dividing by R₀ + 1. The denominator is R₀ itself, with nothing added.'), // lỗi: R₀/(R₀ + 1)
            o('133%', '133%', 'Phân số bị lật ngược nên kết quả vượt quá cả cộng đồng. Kiểm lại tử và mẫu.', 'The fraction is upside down, so the result is more than the whole community. Check the top and the bottom.')], // lỗi: R₀/(R₀ − 1)
          'Ngưỡng = (R₀ − 1)/R₀ = 3 : 4 = 75%. Đây là mô hình đơn giản, coi như mọi người gặp nhau như nhau.',
          'Threshold = (R₀ − 1)/R₀ = 3 ÷ 4 = 75%. This is a simple model in which everyone meets everyone equally.', FIG.contacts),
        q('b8-hi-threshold-de2', 'real-world', 'b8-herd-immunity', 2,
          'Biểu đồ ghi tỉ lệ người có miễn dịch với bệnh Q ở bốn xã (giả sử). Bệnh Q có R₀ = 8. Trong mô hình đơn giản, bao nhiêu xã còn ở dưới ngưỡng miễn dịch?', 'The chart shows the share of people immune to disease Q in four communes (made up). Disease Q has R₀ = 8. In the simple model, how many communes are below the threshold?',
          [
            o('2 xã', '2 communes', 'Ngưỡng là 7 : 8 = 87,5%. Xã B và xã D thấp hơn mốc này.', 'The threshold is 7 ÷ 8 = 87.5%. Communes B and D are below it.'),
            o('0 xã', '0 communes', 'Xã nào cũng có đa số người miễn dịch, nhưng đa số chưa chắc đã đủ. Tính ngưỡng từ R₀ rồi so từng cột.', 'Most people are immune everywhere, but “most” may not be enough. Work out the threshold from R₀, then compare each bar.'), // lỗi: cứ quá nửa là đủ
            o('1 xã', '1 commune', 'Cột thấp nhất đúng là dưới ngưỡng. So tiếp ba cột còn lại với ngưỡng nhé.', 'The lowest bar is indeed below the threshold. Now compare the other three bars too.'), // lỗi: chỉ xét cột thấp nhất
            o('4 xã', '4 communes', 'Không cần cả xã đều miễn dịch thì chuỗi lây mới tắt. Tính ngưỡng riêng cho R₀ của bệnh này.', 'A commune does not need everyone to be immune. Work out the threshold for this R₀.')], // lỗi: đòi 100% hoặc lấy mốc 95% của sởi
          'Mỗi bệnh có ngưỡng riêng: (8 − 1)/8 = 87,5%. So từng xã với ngưỡng ấy, xã nào thấp hơn thì bệnh dễ lan hơn.',
          'Each disease has its own threshold: (8 − 1)/8 = 87.5%. Compare each commune with it. The disease spreads more easily where the share is lower.', FIG.communes),
        q('b8-hi-protect-de1', 'compute', 'b8-herd-immunity', 0,
          'Theo CDC, tiêm đủ hai mũi vaccine sởi bảo vệ khoảng 97% số người tiêm. Giả sử một trường có 600 bạn đều đã tiêm đủ hai mũi. Khoảng bao nhiêu bạn có thể vẫn chưa có miễn dịch?', 'According to the CDC, two doses of measles vaccine protect about 97% of people who get them. Suppose all 600 pupils in a school have had both doses. About how many may still not be immune?',
          [
            o('Khoảng 18 bạn', 'About 18', 'Phần chưa được bảo vệ là 3% của 600. Vì vậy các bạn xung quanh tiêm đủ cũng giúp che chở cho những bạn này.', 'The unprotected share is 3% of 600. That is why it also helps them when everyone around is fully vaccinated.'),
            o('Khoảng 582 bạn', 'About 582', 'Đây là số bạn đã được bảo vệ. Đề hỏi phần còn lại.', 'This is the number who are protected. The question asks about the rest.'), // lỗi: tính 97%
            o('Khoảng 3 bạn', 'About 3', 'Số 3 ở đây là phần trăm, chưa phải số bạn. Lấy số phần trăm ấy của cả trường.', 'The 3 here is a percentage, not a number of pupils. Take that percentage of the whole school.'), // lỗi: đọc 3% thành 3 bạn
            o('Không có bạn nào', 'None at all', 'Vaccine bảo vệ rất tốt nhưng không phải 100%. Xem lại con số của CDC trong đề.', 'The vaccine protects very well, but not 100%. Look again at the CDC figure.')], // lỗi: tưởng vaccine đạt 100%
          '100% − 97% = 3%, và 3% của 600 là 18. Tỉ lệ tiêm cao giúp sởi khó tới được cả những người chưa có miễn dịch.',
          '100% − 97% = 3%, and 3% of 600 is 18. High vaccination makes it hard for measles to reach even the people who are not immune.'),
        q('b8-hi-protect-de2', 'find-error', 'b8-herd-immunity', 3,
          'Giả sử một huyện báo trung bình 95% trẻ đã tiêm đủ hai mũi sởi. Linh kết luận ngay: “Vậy thôn nào cũng đạt 95%.” Muốn biết Linh nói đúng không, cần thêm số liệu nào?', 'Suppose a district reports that on average 95% of children have had both measles doses. Linh decides at once: “So every village has reached 95%.” What other data are needed to check this?',
          [
            o('Tỉ lệ tiêm đủ mũi ở từng thôn', 'The full-dose rate in each village', 'Số trung bình có thể che mất một thôn còn tiêm thấp, nên phải xem riêng từng thôn.', 'An average can hide a village with a low rate, so each village must be checked on its own.'),
            o('Tổng số trẻ đang sống ở cả huyện', 'The total number of children there', 'Con số này chỉ cho biết huyện đông hay ít trẻ. Nó chưa cho thấy nơi nào còn khoảng trống.', 'This only shows how many children there are. It does not show where the gaps are.'), // lỗi: tưởng số dân cho biết độ phủ
            o('Tỉ lệ tiêm trung bình của cả tỉnh', 'The average rate for the province', 'Thêm một số trung bình của vùng rộng hơn vẫn chưa thấy được từng nơi nhỏ bên trong.', 'Another average for an even larger area still does not show the small places inside.'), // lỗi: lấy thêm một số trung bình
            o('Hệ số R₀ của bệnh sởi ở huyện', 'The R₀ of measles in the district', 'R₀ cho biết bệnh lây mạnh cỡ nào, không cho biết thôn nào đã tiêm đủ.', 'R₀ tells how strongly the disease spreads, not which village is well vaccinated.')], // lỗi: nhầm R₀ với độ phủ
          'Sởi lây giữa những người ở gần nhau, nên một thôn tiêm thấp vẫn có nguy cơ dù số trung bình cao. Có số từng thôn thì cán bộ y tế biết nơi cần tiêm bù.',
          'Measles spreads among people who live close together, so a village with a low rate is still at risk even when the average is high. Village data show health workers where catch-up doses are needed.'),
        q('b8-bd-refill-de1', 'explain', 'b8-blood-donation', 0,
          'Đồ thị minh hoạ mức của huyết tương và hồng cầu sau khi hiến máu toàn phần. Đường 1 là thành phần nào, vì sao?', 'The graph shows, as an illustration, the levels of plasma and red cells after a whole blood donation. Which part is line 1, and why?',
          [
            o('Huyết tương, vì phần lớn là nước', 'Plasma, because it is mostly water', 'Phần nước được bù trong khoảng 1–2 ngày, nên đường này về mức cũ rất sớm.', 'The water part is refilled in about 1–2 days, so this line returns to the old level very soon.'),
            o('Huyết tương, vì tuỷ xương tạo ra nó', 'Plasma, because bone marrow makes it', 'Tên thành phần thì đúng, còn lí do chưa đúng. Tuỷ xương tạo tế bào máu và việc ấy cần nhiều tuần.', 'The name is right but the reason is not. Bone marrow makes blood cells, and that takes many weeks.'), // lỗi: gán sai việc của tuỷ xương
            o('Hồng cầu, vì cơ thể rất cần oxygen', 'Red cells, because we need oxygen', 'Cần nhiều không có nghĩa là tạo lại nhanh. Xem thời gian mà mỗi thành phần cần để bù đủ.', 'Being needed does not make them quick to replace. Think how long each part takes to refill.'), // lỗi: cần thì bù nhanh
            o('Hồng cầu, vì tim có sẵn để bù vào', 'Red cells, because the heart stores them', 'Tim chỉ bơm máu, không có ngăn dự trữ. Nhớ lại nơi tạo ra các tế bào máu.', 'The heart only pumps blood and has no store. Remember where blood cells are made.')], // lỗi: tưởng tim dự trữ máu
          'Nước bù nhanh, tế bào bù chậm: huyết tương cần khoảng 1–2 ngày, hồng cầu cần khoảng 4–8 tuần.',
          'Water returns fast and cells return slowly: plasma takes about 1–2 days, red cells about 4–8 weeks.', FIG.refill),
        q('b8-bd-refill-de2', 'find-error', 'b8-blood-donation', 2,
          'Ba ngày sau khi hiến máu toàn phần, bác Tâm thấy khoẻ và nói: “Máu đã bù đủ rồi, mai tôi hiến tiếp.” Bác Tâm nhầm ở đâu?', 'Three days after giving whole blood, Mr Tam feels well and says: “My blood is fully back, so I will give again tomorrow.” What is he getting wrong?',
          [
            o('Mới bù xong phần nước, hồng cầu còn thiếu', 'Only the water is back; red cells are still short', 'Thấy khoẻ chưa có nghĩa là hồng cầu đã đủ. Tuỷ xương cần khoảng 4–8 tuần.', 'Feeling well does not mean the red cells are back. Bone marrow needs about 4–8 weeks.'),
            o('Máu đã hiến thì cơ thể không bao giờ tạo lại', 'The body never makes that blood again', 'Cơ thể vẫn tạo lại được máu, nhờ vậy người lớn mới hiến được nhiều lần. Điều cần xem là thời gian.', 'The body does make new blood, which is why adults can give more than once. The point to check is time.'), // lỗi: tưởng mất máu là mất hẳn
            o('Phải chờ cho vết kim tiêm liền da là đủ', 'He only has to wait until the needle mark heals', 'Vết kim liền sớm nhờ tiểu cầu và quá trình đông máu. Nó không cho biết hồng cầu đã đủ chưa.', 'The mark closes early thanks to platelets and clotting. It does not show whether the red cells are back.'), // lỗi: lấy vết kim làm mốc
            o('Chỉ cần ăn một bữa nhiều sắt rồi mới hiến', 'He just needs one iron-rich meal first', 'Sắt có ích, nhưng tuỷ xương cần sắt trong nhiều tuần. Một bữa ăn không làm việc ấy xong ngay.', 'Iron helps, but bone marrow needs it for many weeks. One meal cannot finish the job.')], // lỗi: tưởng ăn một bữa là bù xong
          'Hai lần hiến máu toàn phần phải cách nhau ít nhất 12 tuần. Trước mỗi lần, bác sĩ khám rồi mới quyết định.',
          'Two whole blood donations must be at least 12 weeks apart. Before each one, a doctor examines the donor and decides.'),
        q('b8-bd-rules-de1', 'compute', 'b8-blood-donation', 3,
          'Mỗi lần hiến máu toàn phần được lấy tối đa 9 mL cho mỗi kg cân nặng và không quá 500 mL. Chú Phong nặng 62 kg và đã được bác sĩ khám. Mức tối đa của chú là bao nhiêu?', 'One whole blood donation may take at most 9 mL per kg of body mass, and never more than 500 mL. Mr Phong has a mass of 62 kg and a doctor has examined him. What is his maximum?',
          [
            o('500 mL', '500 mL', 'Tính theo cân nặng được 62 × 9 = 558 mL, đã vượt mức chung. Khi đó phải theo mức chung.', 'By mass, 62 × 9 = 558 mL, which is above the general limit. So the general limit applies.'),
            o('558 mL', '558 mL', 'Phép nhân đúng, nhưng mới dùng một giới hạn. Đề còn cho một giới hạn nữa.', 'The multiplication is right, but it uses only one limit. The question gives another one.'), // lỗi: bỏ quên mức chung
            o('250 mL', '250 mL', 'Mức này dành cho người nặng từ 42 đến dưới 45 kg. So với cân nặng của chú Phong nhé.', 'This limit is for people from 42 to under 45 kg. Compare that with Mr Phong’s mass.'), // lỗi: áp mức của người nhẹ cân
            o('620 mL', '620 mL', 'Số này ứng với 10 mL cho mỗi kg và cũng vượt mức chung. Đọc lại hai giới hạn trong đề.', 'This uses 10 mL per kg and is also above the general limit. Read the two limits again.')], // lỗi: làm tròn 9 thành 10
          'Hai giới hạn cùng áp dụng thì lấy số nhỏ hơn: 558 và 500, lấy 500 mL. Bác sĩ là người chọn cỡ túi cuối cùng.',
          'When two limits apply, take the smaller one: of 558 and 500, take 500 mL. The doctor makes the final choice of bag.'),
        q('b8-bd-rules-de2', 'real-world', 'b8-blood-donation', 2,
          'Bảng ghi bốn người muốn hiến máu toàn phần (giả sử). Nếu chỉ xét tuổi từ 18 đến 60 và khoảng cách ít nhất 12 tuần, ai đủ điều kiện để bác sĩ khám?', 'The table lists four people who want to give whole blood (made up). Looking only at age, 18 to 60, and a gap of at least 12 weeks, who may go on to the doctor’s check?',
          [
            o('Chú Long', 'Mr Long', '28 tuổi nằm trong khoảng cho phép và 15 tuần đã hơn 12 tuần. Bác sĩ khám rồi mới quyết định.', 'Age 28 is within the range and 15 weeks is more than 12. The doctor still has the final say.'),
            o('Cô Mai', 'Ms Mai', 'Tuổi thì được, còn khoảng cách từ lần trước thì chưa. So số tuần với mốc trong đề.', 'The age is fine, but the gap since last time is not. Compare the weeks with the limit.'), // lỗi: bỏ quên khoảng cách
            o('Anh Nam', 'Nam', 'Chưa hiến lần nào và đủ cân vẫn chưa đủ. Xem lại cột tuổi.', 'Never having given blood and being heavy enough is not sufficient. Check the age column.'), // lỗi: chỉ nhìn cân nặng
            o('Bà Thu', 'Mrs Thu', 'Khoảng cách rất dài nhưng còn điều kiện thứ hai. Xem lại cột tuổi.', 'The gap is long, but there is a second condition. Check the age column.')], // lỗi: chỉ nhìn khoảng cách
          'Phải thoả cả hai điều kiện cùng lúc. Con dưới 18 tuổi nên chưa hiến máu; con có thể giúp bằng cách rót nước, chỉ đường cho người hiến.',
          'Both conditions must hold at once. You are under 18, so you cannot give blood yet, but you can help by pouring water or showing donors the way.', FIG.donors)] },

    { id: 'sinh8-mt-khong-khi-uv', title: { vi: 'Sinh học 8 · Chất lượng không khí, chỉ số UV', en: 'Biology 8 · Air quality and the UV index' }, goal: GOAL,
      levels: [
        lv('b8-aq-read', 'Đọc VN_AQI theo giờ', 'Reading VN_AQI by the hour'),
        lv('b8-aq-act', 'Chọn hoạt động theo mức VN_AQI', 'Choosing activities by VN_AQI band'),
        lv('b8-aq-lung', 'Bụi mịn PM2.5 và phổi', 'PM2.5 and the lungs'),
        lv('b8-uv-scale', 'Thang chỉ số UV', 'The UV index scale'),
        lv('b8-uv-shadow', 'Bóng nắng và mây', 'Shadows and cloud'),
        lv('b8-uv-protect', 'Bảo vệ da và mắt', 'Protecting skin and eyes')],
      questions: [
        q('b8-aq-read-de1', 'explain', 'b8-air-quality', 1,
          'Đồ thị ghi VN_AQI của một ngày. Những giờ đo nào ở mức Kém?', 'The graph shows VN_AQI for one day. Which readings are in the Poor band?',
          [
            o('7 giờ, 10 giờ và 22 giờ', '7:00, 10:00 and 22:00', 'Ba số 132, 118 và 109 đều nằm trong khoảng 101–150.', 'The three values 132, 118 and 109 all lie between 101 and 150.'),
            o('7 giờ, 10 giờ và 19 giờ', '7:00, 10:00 and 19:00', 'Có một giờ trong nhóm này đã vượt 150 và sang mức khác. So lại từng số với hai đầu của mức Kém.', 'One of these is above 150 and belongs to another band. Check each value against both ends of the Poor band.'), // lỗi: chọn ba điểm cao nhất
            o('5 giờ, 13 giờ và 16 giờ', '5:00, 13:00 and 16:00', 'Ba số này đều dưới 100, tức là ở mức Trung bình. Mức Kém bắt đầu cao hơn.', 'These three values are all under 100, in the Moderate band. The Poor band starts higher.'), // lỗi: nhầm Kém với Trung bình
            o('Chỉ có lúc 19 giờ', 'Only 19:00', 'Đây là giờ cao nhất, nhưng cao nhất trong ngày chưa chắc là mức Kém. Tra số đo vào thang.', 'This is the highest reading, but highest does not mean Poor. Look the value up on the scale.')], // lỗi: nhầm mức Kém với đỉnh đồ thị
          'Đọc số ở từng điểm rồi tra thang: 51–100 là Trung bình, 101–150 là Kém, 151–200 là Xấu.',
          'Read each value, then use the scale: 51–100 is Moderate, 101–150 is Poor, 151–200 is Bad.', FIG.aqiDay),
        q('b8-aq-read-de2', 'compute', 'b8-air-quality', 0,
          'Các giờ đo trong bảng không cách đều nhau. Tính theo mỗi giờ, VN_AQI tăng nhanh nhất trong khoảng nào?', 'The times in the table are not evenly spaced. Per hour, during which period did VN_AQI rise fastest?',
          [
            o('5 giờ đến 6 giờ', '5:00 to 6:00', 'Khoảng này tăng 25 chỉ trong 1 giờ, nhanh hơn mọi khoảng khác.', 'It rose by 25 in just 1 hour, faster than in any other period.'),
            o('6 giờ đến 9 giờ', '6:00 to 9:00', 'Khoảng này tăng nhiều nhất về tổng, nhưng kéo dài 3 giờ. Chia mức tăng cho số giờ rồi so lại.', 'This has the largest total rise, but it lasted 3 hours. Divide the rise by the hours, then compare.'), // lỗi: so tổng mức tăng
            o('9 giờ đến 13 giờ', '9:00 to 13:00', 'Mức tăng ở đây chia cho 4 giờ thì không lớn. Tính như vậy cho cả bốn khoảng.', 'The rise here is not large once divided by 4 hours. Do the same for all four periods.'), // lỗi: không chia cho số giờ
            o('13 giờ đến 17 giờ', '13:00 to 17:00', 'Ở đây VN_AQI cao nhất, nhưng cao và tăng nhanh là hai chuyện khác nhau.', 'VN_AQI is highest here, but being high and rising fast are two different things.')], // lỗi: nhầm giá trị cao với tăng nhanh
          'Mức tăng mỗi giờ lần lượt là 25; 20; 10 và 3. Khoảng thời gian khác nhau thì phải chia cho số giờ mới so được.',
          'The rise per hour is 25, then 20, 10 and 3. When periods differ in length, divide by the hours before comparing.', FIG.aqiTable),
        q('b8-aq-act-de1', 'real-world', 'b8-air-quality', 2,
          'Câu lạc bộ cầu lông xem bảng dự báo để chọn buổi tập ngoài trời. Nếu chỉ xét VN_AQI, chọn buổi nào là hợp lí?', 'A badminton club checks the forecast to choose an outdoor session. Looking only at VN_AQI, which choice makes sense?',
          [
            o('Buổi chiều, vì ở mức Trung bình', 'Afternoon, because it is Moderate', '84 nằm trong 51–100. Bạn nào nhạy cảm vẫn nên để ý ho, khó thở.', '84 lies between 51 and 100. Sensitive people should still watch for coughing or trouble breathing.'),
            o('Buổi sáng, vì ở mức Trung bình', 'Morning, because it is Moderate', 'Số buổi sáng đã quá 100, tức là sang mức Kém. So lại với các mốc của thang.', 'The morning value is over 100, so it is in the Poor band. Compare it with the scale again.'), // lỗi: nhớ sai mốc 100
            o('Buổi trưa, vì trời nắng thì ít bụi', 'Noon, because sunshine means less dust', 'Trời nắng không cho biết bụi nhiều hay ít. Đọc số trong bảng thay vì đoán theo nắng.', 'Sunshine does not tell how much dust there is. Read the table instead of guessing.'), // lỗi: đoán theo nắng
            o('Buổi tối, vì đường đã vắng xe', 'Evening, because there are fewer cars', 'Ít xe chỉ là một điều có thể đúng. Số dự báo buổi tối vẫn ở mức Kém.', 'Fewer cars is only a possibility. The evening forecast is still in the Poor band.')], // lỗi: đoán theo xe cộ
          'So số đo với thang rồi mới chọn giờ. Dự báo có thể đổi, nên trước khi tập phải xem lại số đo mới.',
          'Compare the values with the scale before choosing. Forecasts can change, so check the latest reading before you start.', FIG.slots),
        q('b8-aq-act-de2', 'real-world', 'b8-air-quality', 3,
          'VN_AQI đang là 95 (giả sử). Khi chạy bền, Bách thấy tức ngực và khó thở. Bách nên làm gì trước tiên?', 'VN_AQI is 95 (made up). During a long run, Bach feels a tight chest and has trouble breathing. What should Bach do first?',
          [
            o('Dừng chạy và báo ngay cho thầy cô', 'Stop running and tell a teacher at once', 'Dấu hiệu của cơ thể quan trọng hơn chỉ số. Nếu không nói hết câu, môi tím hay thở rất nhanh thì gọi 115.', 'Body signs matter more than the index. If someone cannot finish a sentence, has blue lips or breathes very fast, call 115.'),
            o('Chạy tiếp, vì số 95 chưa tới mức Kém', 'Keep running, since 95 is not yet Poor', 'Chỉ số chưa cao không có nghĩa là cơ thể ổn. Tức ngực, khó thở là dấu hiệu phải dừng.', 'A lower index does not mean the body is fine. A tight chest and trouble breathing are signs to stop.'), // lỗi: tin chỉ số hơn cơ thể
            o('Đeo khẩu trang lọc bụi mịn rồi chạy tiếp', 'Put on a fine-dust mask and run on', 'Khẩu trang ôm kín có thể làm khó thở hơn khi đang mệt. Việc cần làm trước là không vận động nữa.', 'A tight mask can make breathing harder in this state. The first step is to end the exercise.'), // lỗi: tưởng khẩu trang chữa khó thở
            o('Ngồi nghỉ một lát rồi tự vào chạy lại', 'Rest for a moment, then join in again', 'Nghỉ là đúng, nhưng tự vào chạy lại thì nguy hiểm. Cần có người lớn biết và theo dõi.', 'Resting is right, but going back alone is dangerous. An adult needs to know and keep watch.')], // lỗi: không báo người lớn
          'Khó thở hoặc tức ngực thì dừng ngay và báo người lớn, dù VN_AQI ở mức nào. Bạn bị hen làm theo kế hoạch của bác sĩ.',
          'With trouble breathing or a tight chest, stop at once and tell an adult, whatever the VN_AQI. Anyone with asthma follows the doctor’s plan.'),
        q('b8-aq-lung-de1', 'explain', 'b8-air-quality', 1,
          'Hình vẽ bốn hạt bụi cùng tỉ lệ, có ghi đường kính. Những hạt nào được xếp vào bụi mịn PM2.5?', 'The picture shows four dust particles to the same scale, with their diameters. Which ones count as PM2.5?',
          [
            o('Hạt A và hạt B', 'A and B', 'PM2.5 gồm mọi hạt có đường kính từ 2,5 µm trở xuống, kể cả hạt vừa đúng mốc.', 'PM2.5 covers every particle 2.5 µm or smaller, including one exactly at the limit.'),
            o('Chỉ hạt A', 'Only A', 'Hạt này đúng, nhưng còn sót. “Từ 2,5 µm trở xuống” có tính cả số 2,5 không?', 'This one counts, but another is missing. Does “2.5 µm or smaller” include 2.5?'), // lỗi: bỏ sót mốc
            o('Chỉ hạt B', 'Only B', 'PM2.5 không phải là các hạt to đúng 2,5 µm. Nó là cả một nhóm hạt có cỡ không quá mốc ấy.', 'PM2.5 does not mean exactly 2.5 µm. It is a whole group of sizes up to that limit.'), // lỗi: hiểu PM2.5 là đúng 2,5
            o('Hạt A, B và C', 'A, B and C', 'Hạt C trông rất nhỏ nhưng phải so bằng số. Đường kính của nó đã quá 2,5 µm.', 'C looks tiny, but compare the numbers. Its diameter is over 2.5 µm.')], // lỗi: thấy nhỏ là xếp vào
          'Hạt càng nhỏ càng dễ lọt qua lông mũi và chất nhầy, đi sâu tới phế nang. Hạt cỡ 30 µm phần lớn bị giữ lại ở mũi.',
          'The smaller the particle, the more easily it slips past nose hairs and mucus down to the air sacs. Particles of about 30 µm are mostly caught in the nose.', FIG.dust),
        q('b8-aq-lung-de2', 'compute', 'b8-air-quality', 3,
          'Cùng một sân, An ngồi đọc sách 30 phút, mỗi phút hít 8 L không khí. Bình chạy 10 phút, mỗi phút hít 40 L (giả sử). Ai hít vào nhiều bụi mịn hơn?', 'In the same yard, An reads for 30 minutes and breathes in 8 L of air a minute. Binh runs for 10 minutes and breathes in 40 L a minute (made up). Who takes in more fine dust?',
          [
            o('Bình, vì tổng lượng không khí hít vào lớn hơn', 'Binh, because the total air breathed in is larger', 'Bình hít 10 × 40 = 400 L, An hít 30 × 8 = 240 L. Cùng không khí, hít nhiều hơn thì nhận nhiều bụi hơn.', 'Binh breathes in 10 × 40 = 400 L and An 30 × 8 = 240 L. In the same air, more air means more dust.'),
            o('An, vì thời gian ở ngoài sân dài gấp ba lần', 'An, because the time outdoors is three times longer', 'Thời gian mới là một nửa. Còn phải nhân với lượng không khí hít vào mỗi phút.', 'Time is only half of it. It must be multiplied by the air breathed in each minute.'), // lỗi: chỉ so thời gian
            o('Bằng nhau, vì cả hai ở cùng một bầu không khí', 'The same, because both are in the same air', 'Không khí giống nhau thật, nhưng mỗi bạn hít một lượng khác nhau. Tính số lít của từng bạn.', 'The air is the same, but each person takes in a different amount. Work out the litres for each.'), // lỗi: cùng AQI thì hít bụi như nhau
            o('Chưa so được, vì đề chưa cho biết diện tích sân', 'Cannot tell, because the size of the yard is missing', 'Diện tích sân không cần ở đây. Đề đã cho đủ thời gian và lượng khí mỗi phút.', 'The size of the yard is not needed. The question gives the time and the air per minute.')], // lỗi: đòi dữ kiện thừa
          'Lượng bụi hít vào tăng theo tổng số lít không khí đi qua phổi. Vì vậy ngày bẩn nên bớt vận động mạnh, dù chỉ trong thời gian ngắn.',
          'The dust taken in grows with the total litres of air passing through the lungs. So on dirty days, cut down hard exercise even if it is short.'),
        q('b8-uv-scale-de1', 'explain', 'b8-uv-index', 2,
          'Biểu đồ ghi chỉ số UV giữa trưa của bốn ngày. Theo thang của WHO, ngày nào ở mức Cao?', 'The chart shows the midday UV index on four days. On the WHO scale, which day is in the High band?',
          [
            o('Thứ Tư', 'Wednesday', 'Mức Cao là 6–7, và ngày này có UV là 6.', 'The High band is 6–7, and the index on this day is 6.'),
            o('Thứ Hai', 'Monday', 'Ngày này còn ở mức Trung bình (3–5), dù đã phải che chắn. Tìm số nằm ngay trên khoảng đó.', 'This day is still Moderate (3–5), though it already calls for protection. Look for a value just above that range.'), // lỗi: nhớ sai mép 5/6
            o('Thứ Ba', 'Tuesday', 'Số này đã qua mốc 8 nên có tên khác, mạnh hơn mức Cao một bậc.', 'This value is past 8, so it has another name, one step above High.'), // lỗi: nhầm Cao với Rất cao
            o('Thứ Năm', 'Thursday', 'Cột cao nhất không nhất thiết mang tên “Cao”. Từ 11 trở lên là bậc trên cùng của thang.', 'The tallest bar is not always the one called “High”. From 11 up is the top band of the scale.')], // lỗi: chọn cột cao nhất
          'Năm mức của WHO: 0–2 Thấp, 3–5 Trung bình, 6–7 Cao, 8–10 Rất cao, từ 11 là Cực cao.',
          'The five WHO bands: 0–2 Low, 3–5 Moderate, 6–7 High, 8–10 Very high, 11 and above Extreme.', FIG.uvWeek),
        q('b8-uv-scale-de2', 'real-world', 'b8-uv-index', 0,
          'Đồ thị ghi chỉ số UV ở sáu giờ đo. Theo lời khuyên của WHO, trong đó có bao nhiêu giờ đã cần che chắn khi ra ngoài?', 'The graph shows the UV index at six times. According to WHO advice, at how many of them is sun protection already needed outdoors?',
          [
            o('4 giờ', '4 times', 'WHO khuyên che chắn từ UV 3. Các số 6, 10, 8 và 3 đều đạt mốc này.', 'WHO advises protection from UV 3. The values 6, 10, 8 and 3 all reach it.'),
            o('2 giờ', '2 times', 'Cách này đếm từ mốc 8, tức là mốc phải che kĩ hơn. Mốc bắt đầu che chắn thấp hơn nhiều.', 'This counts from 8, the point for extra protection. Protection starts much lower.'), // lỗi: dùng mốc 8
            o('3 giờ', '3 times', 'Còn sót một giờ có số đo vừa đúng bằng mốc bắt đầu che chắn. “Từ” mốc đó là tính cả nó.', 'One time is missing: its value is exactly at the starting point. “From” that value includes it.'), // lỗi: bỏ sót mép 3
            o('6 giờ', '6 times', 'Có những giờ UV ở mức Thấp nên chưa cần che. So từng số với mốc của WHO.', 'At some times the UV is Low, so protection is not needed yet. Compare each value with the WHO mark.')], // lỗi: tưởng cứ ban ngày là phải che
          'Hai mốc cần nhớ: từ 3 thì che chắn, từ 8 thì che kĩ hơn và tránh nắng giữa trưa.',
          'Two marks to remember: protect from 3, and from 8 protect more and avoid the midday sun.', FIG.uvDay),
        q('b8-uv-shadow-de1', 'explain', 'b8-uv-index', 2,
          'Bốn hình vẽ cùng một cây cọc và bóng của nó ở bốn giờ khác nhau, trời quang. Theo quy tắc bóng, hình nào gợi ý tia UV mạnh nhất?', 'The four pictures show the same pole and its shadow at four times on a clear day. By the shadow rule, which picture suggests the strongest UV?',
          [
            o('Hình 3', 'Picture 3', 'Đây là hình duy nhất có bóng ngắn hơn cọc. Mặt Trời đang lên cao.', 'This is the only picture where the shadow is shorter than the pole. The Sun is high.'),
            o('Hình 1', 'Picture 1', 'Bóng ở đây vẫn dài hơn cọc. Tìm hình có bóng ngắn hơn vật.', 'The shadow here is still longer than the pole. Look for one that is shorter.'), // lỗi: không so bóng với vật
            o('Hình 2', 'Picture 2', 'Bóng dài nhất ứng với lúc Mặt Trời thấp, khi đó UV thường yếu. Quy tắc đi theo chiều ngược lại.', 'The longest shadow means a low Sun, when UV is usually weaker. The rule works the other way.'), // lỗi: hiểu ngược quy tắc
            o('Hình 4', 'Picture 4', 'Bóng chỉ dài hơn cọc một chút, nhưng vẫn là dài hơn. Xem hình nào bóng ngắn hơn cọc.', 'The shadow is only a little longer than the pole, but still longer. See which one is shorter.')], // lỗi: thấy gần bằng là chọn
          'Bóng ngắn hơn vật thì Mặt Trời ở cao và UV có thể đang mạnh. Đây chỉ là cách ước lượng, vẫn nên xem chỉ số UV.',
          'A shadow shorter than the object means a high Sun and possibly strong UV. This is only an estimate, so still check the UV index.', FIG.shadows),
        q('b8-uv-shadow-de2', 'find-error', 'b8-uv-index', 1,
          'Trời có mây mỏng, sân trường không thấy bóng rõ. Hà nói: “Không có bóng thì không có tia UV.” Vì sao Hà nói chưa đúng?', 'There is thin cloud and no clear shadow in the school yard. Ha says: “No shadow means no UV.” Why is this not right?',
          [
            o('Tia UV vẫn xuyên qua mây mỏng, nên phải xem chỉ số UV', 'UV still passes through thin cloud, so check the UV index', 'Quy tắc bóng dùng khi trời quang. Có mây thì chỉ số UV đáng tin hơn.', 'The shadow rule is for clear skies. With cloud, the UV index is the better guide.'),
            o('Không có bóng thì tia UV luôn mạnh nhất trong ngày', 'With no shadow, UV is always the strongest of the day', 'Quy tắc nói về bóng ngắn khi trời quang, không nói về lúc mây làm mờ bóng.', 'The rule is about short shadows under a clear sky, not about cloud blurring them.'), // lỗi: kéo quy tắc quá xa
            o('Trời mây thì phải đo nhiệt độ mới biết tia UV mạnh', 'On cloudy days, temperature shows how strong UV is', 'Nhiệt độ cho biết nóng hay mát, không cho biết tia UV. Cần một số đo khác.', 'Temperature tells hot from cool, not how strong UV is. Another measure is needed.'), // lỗi: đoán UV theo nhiệt độ
            o('Mây mỏng tạo ra thêm nhiều tia UV cho mặt đất', 'Thin cloud makes a lot of extra UV for the ground', 'Tia UV đến từ Mặt Trời, mây không tạo ra nó. Mây mỏng chỉ cản bớt được một phần.', 'UV comes from the Sun; cloud does not make it. Thin cloud only blocks part of it.')], // lỗi: tưởng mây sinh ra UV
          'Mắt không thấy, da cũng không cảm thấy tia UV. Trời râm mát mà UV từ 3 trở lên thì vẫn phải che chắn.',
          'We can neither see nor feel UV rays. Even on a dull, cool day, use protection when the index is 3 or more.'),
        q('b8-uv-protect-de1', 'find-error', 'b8-uv-index', 0,
          'Trưa nay UV = 9 (giả sử). Na bôi kem chống nắng rồi định đứng ngoài nắng suốt buổi trưa, không mũ, không áo dài. Na cần hiểu lại điều gì?', 'The midday UV index is 9 (made up). Na puts on sunscreen and plans to stand in the sun all through midday, with no hat or long sleeves. What should Na rethink?',
          [
            o('Kem chỉ là lớp thêm vào; bóng râm, áo và mũ mới là chính', 'Sunscreen is an extra; shade, clothes and a hat come first', 'UV từ 8 thì nên tránh nắng giữa trưa và che kĩ. Bôi kem không phải để ở ngoài nắng lâu hơn.', 'From UV 8, avoid the midday sun and cover up well. Sunscreen is not for staying out longer.'),
            o('Kem không có tác dụng gì khi chỉ số UV đã quá mốc 8', 'Sunscreen does nothing at all once the UV index passes 8', 'Kem vẫn có ích ở mọi mức UV, chỉ là một mình nó chưa đủ. Nghĩ tới những cách che khác.', 'Sunscreen still helps at any UV level; it is just not enough by itself. Think of other ways to cover up.'), // lỗi: chưa đủ thành vô ích
            o('Chỉ cần bôi kem dày gấp đôi là đứng nắng được cả buổi trưa', 'A coat twice as thick is enough for all of midday', 'Lớp kem dày vẫn trôi theo mồ hôi và không che được mắt. Cần tránh nắng chứ không chỉ thêm kem.', 'A thick coat still washes off with sweat and does not cover the eyes. Avoid the sun; do not just add cream.'), // lỗi: thêm kem thay cho che chắn
            o('Trời càng nóng thì UV càng mạnh, nên chỉ cần uống đủ nước', 'More heat means more UV, so drinking enough water will do', 'Uống nước là tốt nhưng không cản được tia UV. Da bị hại do tia UV, không phải do nóng.', 'Drinking water is good but does not block UV. UV harms the skin, not heat.')], // lỗi: nhầm nóng với UV
          'Che chắn theo thứ tự: bóng râm, áo dài, mũ rộng vành, kính lọc UV, rồi mới thêm kem. Bôi lại mỗi 2 giờ và ngay sau khi bơi hoặc ra nhiều mồ hôi.',
          'Protect in this order: shade, long sleeves, a wide hat, UV-filtering glasses, then sunscreen. Reapply every 2 hours and right after swimming or heavy sweating.'),
        q('b8-uv-protect-de2', 'real-world', 'b8-uv-index', 1,
          'Bảng ghi bốn chiếc kính ở một cửa hàng (giả sử). Muốn chắc chắn có lọc tia UV để bảo vệ mắt, nên chọn kính nào?', 'The table shows four pairs of glasses in a shop (made up). To be sure of filtering UV and protecting the eyes, which pair should you choose?',
          [
            o('Kính B', 'Pair B', 'Nhãn này cho biết kính lọc tia UV. Màu nhạt không làm kính lọc kém đi.', 'This label tells you the glasses filter UV. A pale colour does not make the filter weaker.'),
            o('Kính A', 'Pair A', 'Độ tối không cho biết kính lọc được bao nhiêu UV. Xem cột nhãn thay cho cột màu.', 'Darkness does not tell how much UV is filtered. Look at the label column, not the colour.'), // lỗi: càng tối càng chắn UV
            o('Kính C', 'Pair C', 'Có nhãn, nhưng nhãn này không nói gì về tia UV. Đọc xem nhãn nào ghi khả năng lọc.', 'There is a label, but it says nothing about UV. Find the one that states the filter.'), // lỗi: có nhãn là được
            o('Kính D', 'Pair D', 'Màu xanh không cho biết kính có lớp lọc hay không. Tìm thông tin về tia UV trong bảng.', 'A blue tint does not tell whether there is a filter. Look for UV information in the table.')], // lỗi: chọn theo màu
          'Chọn kính theo nhãn “UV400” hoặc “chặn 99–100% UV”, không theo màu. Đeo kính nào cũng không nhìn thẳng Mặt Trời.',
          'Choose by the label “UV400” or “blocks 99–100% of UV”, not by colour. Never look straight at the Sun, whatever you wear.', FIG.glasses)] },

    { id: 'sinh8-mt-quan-the', title: { vi: 'Sinh học 8 · Quần thể, quần xã, ước lượng số cá', en: 'Biology 8 · Populations, communities and counting fish' }, goal: GOAL,
      levels: [
        lv('b8-pc-distinguish', 'Phân biệt quần thể và quần xã', 'Telling populations from communities'),
        lv('b8-pc-pop-traits', 'Mật độ và tháp tuổi của quần thể', 'Population density and age pyramids'),
        lv('b8-pc-comm-traits', 'Độ đa dạng, loài ưu thế, loài đặc trưng', 'Diversity, dominant and characteristic species'),
        lv('b8-fc-estimate', 'Ước lượng bằng bắt, đánh dấu, bắt lại', 'Estimating by mark and recapture'),
        lv('b8-fc-assume', 'Điều kiện để ước lượng đáng tin', 'Conditions for a reliable estimate'),
        lv('b8-fc-decide', 'Dùng ước lượng để quản lí ao', 'Using estimates to manage a pond')],
      questions: [
        q('b8-pc-distinguish-de1', 'explain', 'b8-populations-communities', 3,
          'Nhóm sinh vật nào dưới đây là một quần thể?', 'Which of these groups is a population?',
          [
            o('Các cây đước trong một khu rừng ngập mặn', 'The red mangrove trees in one mangrove forest', 'Cùng một loài, sống cùng nơi và sinh sản được với nhau.', 'They are one species, live in one place and can reproduce together.'),
            o('Các loài chim đang sống trong một công viên', 'All the bird species living in one park', 'Cùng nơi sống thì đúng, nhưng ở đây có nhiều loài. Quần thể chỉ gồm một loài.', 'They share a place, but there are many species here. A population has only one.'), // lỗi: cùng nơi là đủ
            o('Cá chép ở hai cái hồ không thông với nhau', 'Carp in two lakes that are not connected', 'Cùng loài thì đúng, nhưng hai nhóm cá này không gặp nhau để sinh sản.', 'They are one species, but the two groups never meet to reproduce.'), // lỗi: cùng loài là đủ
            o('Cây cam, rệp và kiến trong một vườn cam', 'Orange trees, aphids and ants in one orchard', 'Đây là nhiều loài sống gắn bó với nhau. Nhóm như vậy có tên khác.', 'These are several species living closely together. Such a group has another name.')], // lỗi: nhầm quần xã với quần thể
          'Hỏi lần lượt ba điều: có cùng loài không, có sống cùng nơi, cùng lúc không, có sinh sản được với nhau không. Đủ cả ba mới là quần thể.',
          'Ask three things in turn: same species, same place and time, able to reproduce together? A population needs all three.'),
        q('b8-pc-distinguish-de2', 'real-world', 'b8-populations-communities', 1,
          'Trong hình, mỗi kiểu hình vẽ là một loài và mỗi loài đều sinh sản được trong ao. Có bao nhiêu quần thể trong ao?', 'In the picture, each kind of drawing is one species, and every species can reproduce in the pond. How many populations are there?',
          [
            o('4 quần thể', '4 populations', 'Mỗi loài trong ao là một quần thể: hai loài cá, một loài ốc và một loài rong.', 'Each species in the pond is one population: two kinds of fish, one snail and one waterweed.'),
            o('1 quần thể', '1 population', 'Tất cả sinh vật trong ao gộp lại là một quần xã. Tách riêng từng loài rồi đếm.', 'All the living things together make one community. Separate the species, then count.'), // lỗi: gộp cả ao
            o('3 quần thể', '3 populations', 'Hai kiểu cá khác hẳn nhau về thân và màu. Chúng có cùng một loài không?', 'The two kinds of fish differ in shape and colour. Are they one species?'), // lỗi: gộp hai loài cá
            o('14 quần thể', '14 populations', 'Đây là số cá thể đếm được. Các cá thể cùng loài trong ao hợp lại mới thành quần thể.', 'This is the number of individuals. Members of one species in the pond together form a population.')], // lỗi: đếm cá thể
          'Trong một ao, có bao nhiêu loài thì có bấy nhiêu quần thể. Gộp các quần thể ấy lại được quần xã của ao.',
          'In one pond there are as many populations as species. Together these populations make up the pond community.', FIG.pond),
        q('b8-pc-pop-traits-de1', 'find-error', 'b8-populations-communities', 0,
          'Giả sử hồ A có 900 con cá chép, hồ B có 400 con. Khoa nói: “Mật độ cá chép ở hồ A cao hơn.” Muốn kiểm tra, cần biết thêm điều gì?', 'Suppose lake A has 900 carp and lake B has 400. Khoa says: “The carp density is higher in lake A.” What else must we know to check this?',
          [
            o('Thể tích nước của từng hồ', 'The volume of water in each lake', 'Mật độ là số cá thể chia cho diện tích hoặc thể tích. Đề mới cho số cá thể.', 'Density is the number of individuals divided by area or volume. Only the numbers are given.'),
            o('Cân nặng của cá ở từng hồ', 'The mass of the fish in each lake', 'Cá to hay nhỏ không làm đổi số con. Nhớ lại mật độ được tính từ những đại lượng nào.', 'Big or small fish do not change the count. Recall which quantities density is made from.'), // lỗi: nhầm số cá thể với khối lượng
            o('Tổng số cá chép của cả hai hồ', 'The total number of carp in both', 'Tổng này cộng từ hai số đã có nên không cho biết gì mới. Mật độ phải tính riêng cho từng hồ.', 'The total comes from the two known numbers, so it adds nothing. Density is worked out for each lake.'), // lỗi: cộng hai quần thể
            o('Số loài cá khác ở từng hồ', 'How many other fish species live there', 'Số loài nói về độ đa dạng của quần xã. Khoa đang nói về một loài cá chép.', 'The number of species is about community diversity. Khoa is talking about one species.')], // lỗi: nhầm mật độ với độ đa dạng
          'Hồ A đông cá hơn nhưng nếu rộng hơn nhiều thì mật độ vẫn có thể thấp hơn. Kích thước quần thể và mật độ là hai đặc trưng khác nhau.',
          'Lake A has more fish, but if it is much larger its density may still be lower. Population size and density are two different traits.'),
        q('b8-pc-pop-traits-de2', 'real-world', 'b8-populations-communities', 2,
          'Hình vẽ tháp tuổi của bốn đàn thú (giả sử). Thanh dưới cùng là nhóm trước sinh sản, thanh giữa là nhóm đang sinh sản, thanh trên là nhóm sau sinh sản. Đàn nào có dạng tháp ổn định?', 'The picture shows age pyramids of four herds (made up). The bottom bar is the pre-reproductive group, the middle bar the reproductive group, the top bar the post-reproductive group. Which herd has a stable pyramid?',
          [
            o('Đàn C', 'Herd C', '52 và 50 gần bằng nhau, nên lớp non vừa đủ thay cho lớp đang sinh sản.', '52 and 50 are nearly equal, so the young are just enough to replace the breeding group.'),
            o('Đàn A', 'Herd A', 'Thanh giữa ở đây dài gấp đôi thanh dưới, tức là con non quá ít. So lại hai thanh dưới của từng tháp.', 'The middle bar here is twice the bottom one, so there are too few young. Compare the two lower bars again.'), // lỗi: nhìn thanh giữa rộng
            o('Đàn B', 'Herd B', 'Đáy rộng hơn hẳn cho thấy đàn đang tăng. Tháp ổn định có hai thanh dưới thế nào với nhau?', 'A much wider base shows a growing herd. How do the two lower bars compare in a stable pyramid?'), // lỗi: đáy rộng là ổn định
            o('Đàn D', 'Herd D', 'Hai thanh gần bằng nhau ở đây là thanh giữa và thanh trên. Phải so thanh dưới với thanh giữa.', 'The two nearly equal bars here are the middle and the top. Compare the bottom with the middle.')], // lỗi: so nhầm cặp thanh
          'Muốn đọc tháp tuổi, so nhóm trước sinh sản với nhóm đang sinh sản: nhiều hơn hẳn là phát triển, gần bằng là ổn định, ít hơn hẳn là suy thoái.',
          'To read an age pyramid, compare the pre-reproductive group with the reproductive group: far more means growing, nearly equal means stable, far fewer means declining.', FIG.pyramids),
        q('b8-pc-comm-traits-de1', 'explain', 'b8-populations-communities', 0,
          'Bảng ghi kết quả khảo sát bốn nơi rộng như nhau (giả sử). Quần xã ở nơi nào có độ đa dạng cao nhất?', 'The table shows a survey of four places of equal area (made up). Which place has the most diverse community?',
          [
            o('Nơi P', 'Place P', 'Nơi này vừa có nhiều loài, vừa đông cá thể ở mỗi loài.', 'This place has both many species and many individuals of each.'),
            o('Nơi Q', 'Place Q', 'Số loài cao thì đúng, nhưng mỗi loài chỉ còn rất ít con. Xem cả hai cột cùng lúc.', 'The number of species is high, but each has very few individuals. Look at both columns together.'), // lỗi: chỉ nhìn số loài
            o('Nơi R', 'Place R', 'Mỗi loài đông con thì đúng, nhưng số loài còn ít. Xem cả hai cột cùng lúc.', 'Each species is plentiful, but there are few species. Look at both columns together.'), // lỗi: chỉ nhìn số cá thể
            o('Nơi S', 'Place S', 'Nơi này ít loài và mỗi loài cũng ít con, tức là thấp ở cả hai cột.', 'This place has few species and few of each, so it is low in both columns.')], // lỗi: hiểu ngược độ đa dạng
          'Độ đa dạng của quần xã cao khi có nhiều loài và mỗi loài có nhiều cá thể. Phải xem đủ hai điều.',
          'A community is highly diverse when it has many species and many individuals of each. Check both.', FIG.diversity),
        q('b8-pc-comm-traits-de2', 'real-world', 'b8-populations-communities', 1,
          'Bảng ghi ba loài cây trên một ngọn đồi (giả sử). Loài X còn là chỗ ở của nhiều chim và sâu bọ. Nhận xét nào đúng?', 'The table lists three plant species on a hill (made up). Species X also shelters many birds and insects. Which statement is right?',
          [
            o('X là loài ưu thế, Y là loài đặc trưng', 'X is dominant, Y is characteristic', 'X rất nhiều cây và ảnh hưởng tới nhiều loài. Y chỉ có ở quần xã trên đồi này.', 'X has very many plants and affects many species. Y is found only in the community on this hill.'),
            o('Y là loài ưu thế, X là loài đặc trưng', 'Y is dominant, X is characteristic', 'Hai tên bị đổi chỗ. Tên nào dành cho loài đông, tên nào dành cho loài chỉ có ở một nơi?', 'The two names are swapped. Which one is for a plentiful species, and which for one found in a single place?'), // lỗi: đổi chỗ hai khái niệm
            o('X vừa là ưu thế, vừa là đặc trưng', 'X is both dominant and characteristic', 'Một nửa nhận xét này đúng. Xem cột cuối để biết loài X còn mọc ở nơi khác không.', 'Half of this is right. Check the last column to see whether X grows elsewhere.'), // lỗi: đông thì cũng là đặc trưng
            o('Z là loài đặc trưng, vì có ít cây nhất', 'Z is characteristic, as it has the fewest', 'Ít cây chưa đủ để gọi như vậy. Xem loài này có mọc ở nơi khác không.', 'Being rare here is not enough. See whether this species grows in other places.')], // lỗi: hiếm là đặc trưng
          'Loài ưu thế thì nhiều cá thể và ảnh hưởng lớn tới quần xã. Loài đặc trưng thì chỉ có ở một quần xã nhất định.',
          'A dominant species has many individuals and a large effect on the community. A characteristic species is found in only one particular community.', FIG.hill),
        q('b8-fc-estimate-de1', 'compute', 'b8-fish-count', 3,
          'Người nuôi đánh dấu 50 con cá rồi thả lại ao. Một tuần sau, họ bắt 40 con, thấy 8 con có dấu (giả sử). Cả ao có khoảng bao nhiêu con?', 'A fish farmer marks 50 fish and puts them back. A week later 40 fish are caught and 8 have marks (made up). About how many fish are in the pond?',
          [
            o('Khoảng 250 con', 'About 250', 'Cá có dấu chiếm 8/40 = 1/5 mẻ lưới, nên 50 con là khoảng 1/5 của cả ao.', 'Marked fish are 8/40 = 1/5 of the net, so 50 fish are about 1/5 of the pond.'),
            o('Khoảng 90 con', 'About 90', 'Đây là phép cộng hai lần bắt. Những con chưa từng vào lưới bị bỏ sót.', 'This adds the two catches. Fish that never entered a net are left out.'), // lỗi: M + n
            o('Khoảng 82 con', 'About 82', 'Số này mới là số con cá khác nhau đã gặp trong hai lần. Cả ao còn nhiều con chưa gặp.', 'This is only the number of different fish seen in the two catches. Many in the pond were never seen.'), // lỗi: M + n − m
            o('Khoảng 10 con', 'About 10', 'Kết quả này còn ít hơn số cá đã đánh dấu nên không thể đúng. Xem lại số nào nhân, số nào chia.', 'This is fewer than the fish that were marked, so it cannot be right. Check what to multiply and what to divide by.')], // lỗi: M × m ÷ n
          'N ≈ M × n ÷ m = 50 × 40 ÷ 8 = 250. Đây là số ước lượng nên phải ghi “khoảng”. Việc kéo lưới do người lớn làm.',
          'N ≈ M × n ÷ m = 50 × 40 ÷ 8 = 250. It is an estimate, so write “about”. Adults do the netting.'),
        q('b8-fc-estimate-de2', 'compute', 'b8-fish-count', 1,
          'Lần đầu, người nuôi đánh dấu 36 con cá bằng chấm cam rồi thả lại. Hình vẽ toàn bộ mẻ lưới lần hai (giả sử). Ao có khoảng bao nhiêu con cá?', 'First, a fish farmer marked 36 fish with an orange dot and put them back. The picture shows the whole second catch (made up). About how many fish are in the pond?',
          [
            o('Khoảng 144 con', 'About 144', 'Trong lưới, 6 trên 24 con có chấm, tức là 1/4. Vậy 36 con là khoảng 1/4 của ao.', 'In the net 6 of 24 fish have a dot, which is 1/4. So 36 fish are about 1/4 of the pond.'),
            o('Khoảng 48 con', 'About 48', 'Cách này chia cho số cá không có chấm. Số chia phải là số cá có chấm bắt lại được.', 'This divides by the fish without a dot. Divide by the marked fish that were caught again.'), // lỗi: chia cho n − m
            o('Khoảng 60 con', 'About 60', 'Cộng hai lần bắt thì chỉ được số lượt cá vào lưới. Cần so tỉ lệ cá có chấm.', 'Adding the catches only counts fish in the nets. Compare the shares of marked fish instead.'), // lỗi: M + n
            o('Khoảng 216 con', 'About 216', 'Đây là 36 nhân với số cá có chấm. Phải nhân với cả mẻ lưới rồi mới chia.', 'This is 36 times the marked fish. Multiply by the whole catch, then divide.')], // lỗi: M × m
          'Đếm trong hình: n = 24, m = 6. N ≈ 36 × 24 ÷ 6 = 144 con.',
          'Count in the picture: n = 24, m = 6. N ≈ 36 × 24 ÷ 6 = 144 fish.', FIG.net),
        q('b8-fc-assume-de1', 'explain', 'b8-fish-count', 2,
          'Bốn nhóm cùng ước lượng số cá trong ao bằng cách đánh dấu rồi bắt lại. Cách làm nào cho kết quả đáng tin nhất?', 'Four teams estimate the fish in a pond by marking and recapturing. Whose method gives the most reliable result?',
          [
            o('Dấu nhẹ và bền, ao kín, đợi một tuần mới kéo lại', 'Light, lasting marks, a closed pond, a week’s wait', 'Cá có dấu kịp bơi khắp ao, không con nào ra vào, và con nào cũng dễ mắc lưới như nhau.', 'Marked fish have time to spread out, none come or go, and all are equally easy to net.'),
            o('Dấu nhẹ và bền, ao kín, thả xong kéo lại ngay', 'Light, lasting marks, a closed pond, no wait', 'Dấu và ao thì ổn. Nhưng cá có dấu còn dồn ở chỗ vừa thả, chưa trộn đều.', 'The marks and the pond are fine. But the marked fish are still crowded where they were released.'), // lỗi: bỏ qua thời gian trộn đều
            o('Dấu nhẹ và bền, đợi một tuần, trong lúc đó bán bớt cá', 'Light, lasting marks, a week’s wait, some fish sold', 'Bán cá giữa hai lần bắt làm số cá trong ao thay đổi. Phương pháp cần đàn cá gần như giữ nguyên.', 'Selling fish between catches changes the number in the pond. The method needs the stock to stay almost the same.'), // lỗi: bỏ qua điều kiện ao đóng
            o('Dấu to và nặng cho dễ thấy, ao kín, đợi một tuần', 'Big heavy marks that show well, a closed pond, a week’s wait', 'Dấu nặng làm cá bơi chậm và dễ mắc lưới hơn các con khác, lại còn hại cá.', 'Heavy marks slow the fish, so they are netted more easily than others. They also harm the fish.')], // lỗi: chỉ nghĩ tới dễ nhìn
          'Rà đủ bốn điều: cá trộn đều, con nào cũng dễ bị bắt như nhau, không có cá ra vào, dấu không rơi và không hại cá.',
          'Check four things: fish well mixed, all equally easy to catch, none entering or leaving, and marks that stay on without harm.'),
        q('b8-fc-assume-de2', 'what-if', 'b8-fish-count', 0,
          'Giả sử những con cá đã mắc lưới lần đầu trở nên nhát và hay né lưới lần hai. Ước lượng N ≈ M × n ÷ m sẽ lệch thế nào?', 'Suppose fish caught the first time become shy and tend to avoid the second net. How will the estimate N ≈ M × n ÷ m be off?',
          [
            o('Cao hơn thật, vì m bị nhỏ đi', 'Too high, because m gets smaller', 'Cá có dấu né lưới nên bắt lại được ít. Số chia nhỏ thì kết quả lớn lên.', 'Marked fish avoid the net, so few are caught again. A smaller divisor gives a larger result.'),
            o('Thấp hơn thật, vì m bị nhỏ đi', 'Too low, because m gets smaller', 'Phần m thì đúng. Nhưng m là số chia, nên hãy xem kết quả đổi theo chiều nào.', 'The part about m is right. But m is the divisor, so think which way the result moves.'), // lỗi: tưởng N cùng chiều với m
            o('Thấp hơn thật, vì M bị nhỏ đi', 'Too low, because M gets smaller', 'M là số cá đã đánh dấu ở lần đầu, không đổi vì cá nhát. Số nào của lần hai bị ảnh hưởng?', 'M is the number marked the first time; shy fish do not change it. Which number from the second catch is affected?'), // lỗi: nhầm M với m
            o('Không lệch, vì ao vẫn kín', 'Not off, because the pond is closed', 'Ao kín mới là một điều kiện. Còn phải xem mọi con có dễ mắc lưới như nhau không.', 'A closed pond is only one condition. Also ask whether all fish are equally easy to net.')], // lỗi: chỉ xét một điều kiện
          'Phương pháp cần cá có dấu và cá không dấu dễ mắc lưới như nhau. Cá có dấu né lưới thì m thấp, N bị tính cao.',
          'The method needs marked and unmarked fish to be equally easy to net. If marked fish dodge the net, m is low and N comes out too high.'),
        q('b8-fc-decide-de1', 'real-world', 'b8-fish-count', 3,
          'Một ao nên nuôi nhiều nhất 300 con. Người nuôi ước lượng năm lần, kết quả ở hình vẽ (giả sử). Nhận xét nào hợp lí nhất?', 'A pond should hold at most 300 fish. The farmer makes five estimates, shown in the picture (made up). Which conclusion is the most sensible?',
          [
            o('Số cá đang quanh mức tối đa, chưa nên thả thêm', 'The stock is near the limit, so add no fish for now', 'Các chấm nằm cả trên lẫn dưới vạch và khá gần vạch. Thả thêm thì dễ quá đông.', 'The dots lie both above and below the line, and close to it. Adding fish could overcrowd the pond.'),
            o('Chắc chắn đã quá đông, vì có lần ra tới 330 con', 'It is surely overcrowded, because one try gave 330', 'Một lần đo chưa đủ để nói chắc chắn. Nhìn cả năm chấm xem chúng nằm quanh mức nào.', 'One try is not enough to be sure. Look at all five dots and see what level they lie around.'), // lỗi: chỉ tin số lớn nhất
            o('Chắc chắn còn chỗ, vì có lần chỉ ra 276 con', 'There is surely room, because one try gave only 276', 'Đây chỉ là lần thấp nhất. Các lần khác cho thấy điều gì so với vạch tối đa?', 'This is only the lowest try. What do the others show compared with the limit?'), // lỗi: chỉ tin số nhỏ nhất
            o('Phương pháp này hỏng, vì năm lần ra năm số khác nhau', 'The method has failed, because the five numbers differ', 'Mỗi mẻ lưới gặp số cá có dấu khác nhau một chút, nên kết quả dao động là bình thường.', 'Each catch meets a slightly different number of marked fish, so some variation is normal.')], // lỗi: đòi ước lượng luôn trùng nhau
          'Ước lượng dao động quanh số thật. Đo vài lần rồi nhìn cả nhóm số sẽ đáng tin hơn một lần đo.',
          'Estimates vary around the true number. Several tries seen together are more reliable than one.', FIG.estimates),
        q('b8-fc-decide-de2', 'compute', 'b8-fish-count', 0,
          'Một ao nên nuôi nhiều nhất 400 con. Người nuôi đánh dấu 45 con, tuần sau bắt 60 con, thấy 10 con có dấu (giả sử). Theo ước lượng này, ao còn chỗ cho nhiều nhất khoảng bao nhiêu con?', 'A pond should hold at most 400 fish. The farmer marks 45, and a week later catches 60 and finds 10 with marks (made up). By this estimate, there is room for at most about how many more?',
          [
            o('Khoảng 130 con', 'About 130', 'Ao đang có khoảng 45 × 60 ÷ 10 = 270 con, rồi lấy 400 trừ đi số ấy.', 'The pond has about 45 × 60 ÷ 10 = 270 fish; take that from 400.'),
            o('Khoảng 270 con', 'About 270', 'Đây là số cá đang có trong ao. Đề hỏi phần còn trống so với mức tối đa.', 'This is the number already in the pond. The question asks for the room left below the limit.'), // lỗi: dừng ở N
            o('Khoảng 295 con', 'About 295', 'Cách này coi hai mẻ bắt cộng lại là cả ao. Ước lượng số cá của cả ao trước đã.', 'This treats the two catches added together as the whole pond. First estimate the whole stock.'), // lỗi: 400 − (45 + 60)
            o('Khoảng 355 con', 'About 355', 'Cách này chỉ trừ những con đã đánh dấu. Trong ao còn nhiều cá không có dấu.', 'This subtracts only the marked fish. The pond holds many unmarked ones too.')], // lỗi: 400 − M
          'Làm hai bước: ước lượng số cá đang có (270), rồi tính phần còn lại (400 − 270 = 130). Vì đây là số gần đúng, người nuôi nên thả ít hơn mức ấy.',
          'Take two steps: estimate the stock (270), then the room left (400 − 270 = 130). As this is approximate, the farmer should add fewer than that.')] },

    { id: 'sinh8-mt-he-sinh-thai', title: { vi: 'Sinh học 8 · Hệ sinh thái, nhân tố sinh thái', en: 'Biology 8 · Ecosystems and ecological factors' }, goal: GOAL,
      levels: [
        lv('b8-ec-components', 'Thành phần của hệ sinh thái', 'Parts of an ecosystem'),
        lv('b8-ec-chains', 'Chuỗi thức ăn', 'Food chains'),
        lv('b8-ec-web-balance', 'Lưới thức ăn và đa dạng sinh học', 'Food webs and biodiversity'),
        lv('b8-ef-habitat', 'Các loại môi trường sống', 'Types of habitat'),
        lv('b8-ef-factors', 'Nhân tố vô sinh và hữu sinh', 'Abiotic and biotic factors'),
        lv('b8-ef-limits', 'Giới hạn sinh thái', 'Ecological tolerance limits')],
      questions: [
        q('b8-ec-components-de1', 'explain', 'b8-ecosystem', 1,
          'Một bể cá cảnh có nước, sỏi, ánh đèn, rong, cá bảy màu, ốc và vi khuẩn. Phần nào là quần xã sinh vật của bể?', 'A fish tank has water, gravel, lamp light, waterweed, guppies, snails and bacteria. Which part is its community?',
          [
            o('Rong, cá bảy màu, ốc và vi khuẩn', 'Waterweed, guppies, snails and bacteria', 'Quần xã gồm mọi quần thể sinh vật cùng sống ở đó, kể cả vi khuẩn mắt không thấy.', 'A community is all the populations living there, even bacteria that we cannot see.'),
            o('Nước, sỏi và ánh đèn', 'Water, gravel and light', 'Đây là phần không sống, gọi là sinh cảnh. Quần xã chỉ gồm sinh vật.', 'This is the non-living part, the physical surroundings. A community has only living things.'), // lỗi: nhầm sinh cảnh với quần xã
            o('Tất cả những thứ có trong bể cá', 'Everything found in the fish tank', 'Gộp cả sinh vật và phần không sống thì thành hệ sinh thái. Bỏ bớt phần không sống đi.', 'Living and non-living parts together make the ecosystem. Take the non-living parts away.'), // lỗi: nhầm hệ sinh thái với quần xã
            o('Riêng đàn cá bảy màu', 'Just the group of guppies', 'Một loài sống cùng nơi mới là quần thể. Quần xã có nhiều loài.', 'One species in one place is a population. A community has many species.')], // lỗi: nhầm quần thể với quần xã
          'Quần xã cộng với sinh cảnh thành hệ sinh thái. Bể cá là một hệ sinh thái nhân tạo nhỏ.',
          'Community plus physical surroundings makes an ecosystem. A fish tank is a small artificial ecosystem.'),
        q('b8-ec-components-de2', 'explain', 'b8-ecosystem', 0,
          'Sơ đồ vẽ đường đi của chất trong một đồng cỏ. Nhóm sinh vật nào đứng ở ô có dấu hỏi?', 'The diagram shows how materials move in a pasture. Which group of organisms belongs in the box with the question mark?',
          [
            o('Nấm và vi khuẩn trong đất', 'Fungi and bacteria in soil', 'Nhóm này phân giải xác và chất thải thành chất khoáng trả lại đất.', 'They break down remains and waste into minerals that return to the soil.'),
            o('Cỏ và cây bụi quanh đó', 'Grass and shrubs nearby', 'Cây xanh tạo chất hữu cơ và hút chất khoáng, không biến xác thành chất khoáng.', 'Green plants make organic matter and take in minerals; they do not turn remains into minerals.'), // lỗi: nhầm sản xuất với phân giải
            o('Châu chấu và thỏ ăn cỏ', 'Grasshoppers and rabbits', 'Hai loài này ăn cây còn tươi, là sinh vật tiêu thụ. Ô này nhận xác và phân.', 'These eat living plants, so they are consumers. This box receives remains and dung.'), // lỗi: nhầm tiêu thụ với phân giải
            o('Ánh nắng và nước mưa', 'Sunshine and rainwater', 'Đây là nhân tố không sống. Đề hỏi một nhóm sinh vật.', 'These are non-living factors. The question asks for a group of organisms.')], // lỗi: nhầm vô sinh với sinh vật
          'Sinh vật phân giải nối phần cuối về phần đầu: từ xác và chất thải thành chất khoáng cho cây dùng lại.',
          'Decomposers join the end back to the start: remains and waste become minerals that plants use again.', FIG.cycle),
        q('b8-ec-chains-de1', 'find-error', 'b8-ecosystem', 2,
          'Mai vẽ chuỗi thức ăn trong vườn, biết chồn bắt gà. Mũi tên nào vẽ sai chiều?', 'Mai draws a garden food chain. Weasels catch chickens. Which arrow points the wrong way?',
          [
            o('Mũi tên 3', 'Arrow 3', 'Chồn ăn gà nên đầu mũi tên phải chỉ vào chồn.', 'The weasel eats the chicken, so the arrowhead must point at the weasel.'),
            o('Mũi tên 1', 'Arrow 1', 'Dế ăn cỏ, và mũi tên này đi từ cỏ tới dế là đúng. Hỏi tiếp “ai ăn ai” ở các mũi tên sau.', 'Crickets eat grass, and this arrow goes from grass to cricket, which is right. Ask “who eats whom” for the others.'), // lỗi: tưởng mũi tên chỉ từ con ăn
            o('Mũi tên 2', 'Arrow 2', 'Gà ăn dế, và mũi tên này chỉ vào gà là đúng. Kiểm mũi tên còn lại.', 'Chickens eat crickets, and this arrow points at the chicken, which is right. Check what is left.'), // lỗi: nhầm chiều ở mắt xích giữa
            o('Không mũi tên nào', 'None of them', 'Có một mũi tên đang chỉ vào con bị ăn. Đọc từng mũi tên thành câu “… là thức ăn của …”.', 'One arrow points at the animal being eaten. Read each arrow as “… is food for …”.')], // lỗi: tưởng mũi tên chỉ con mồi
          'Mũi tên chỉ đường đi của thức ăn và năng lượng, từ sinh vật bị ăn tới sinh vật ăn nó.',
          'An arrow shows the path of food and energy, from the organism that is eaten to the one that eats it.', FIG.chain),
        q('b8-ec-chains-de2', 'explain', 'b8-ecosystem', 3,
          'Mèo bắt chim chích, chim chích ăn sâu, sâu ăn lá bưởi. Trong chuỗi này, sinh vật nào là sinh vật tiêu thụ bậc 2?', 'Cats catch tailorbirds, tailorbirds eat caterpillars, caterpillars eat pomelo leaves. Which one is the second-level consumer?',
          [
            o('Chim chích', 'The tailorbird', 'Xếp lại từ cây: bưởi → sâu → chim chích → mèo. Loài này ăn sinh vật tiêu thụ bậc 1.', 'Start from the plant: pomelo → caterpillar → tailorbird → cat. This one eats the first-level consumer.'),
            o('Con sâu', 'The caterpillar', 'Sâu đứng thứ hai trong chuỗi, nhưng đứng đầu là cây, không phải sinh vật tiêu thụ. Đếm bậc từ loài ăn cây.', 'It is second in the chain, but the first is a plant, not a consumer. Count levels from the plant eater.'), // lỗi: tính cả cây là bậc 1
            o('Con mèo', 'The cat', 'Đề kể chuỗi từ cuối lên. Xếp lại bắt đầu từ cây rồi mới đếm.', 'The question tells the chain from the end. Put it in order from the plant, then count.'), // lỗi: đếm sai một bậc
            o('Cây bưởi', 'The pomelo tree', 'Cây tự tạo chất hữu cơ nên là sinh vật sản xuất, không có bậc tiêu thụ.', 'It makes its own organic matter, so it is a producer and has no consumer level.')], // lỗi: nhầm sản xuất với tiêu thụ
          'Loài ăn sinh vật sản xuất là bậc 1, loài ăn bậc 1 là bậc 2, cứ thế đếm theo chiều mũi tên.',
          'The one that eats the producer is level 1, the one that eats level 1 is level 2, and so on along the arrows.'),
        q('b8-ec-web-balance-de1', 'what-if', 'b8-ecosystem', 0,
          'Hình vẽ một lưới thức ăn trong ao. Nếu tép chết hết, loài nào mất ngay toàn bộ thức ăn của mình trong lưới này?', 'The picture shows a pond food web. If all the shrimp die, which species at once loses all its food in this web?',
          [
            o('Cá rô', 'Perch', 'Chỉ có một mũi tên đi vào loài này, và mũi tên ấy xuất phát từ tép.', 'Only one arrow leads into this species, and it starts from the shrimp.'),
            o('Cá trê', 'Catfish', 'Loài này cũng ăn tép, nhưng xem còn mũi tên nào khác đi vào nó không.', 'This one eats shrimp too, but see whether another arrow leads into it.'), // lỗi: chỉ thấy một mũi tên
            o('Ốc', 'Snail', 'Tìm mũi tên đi vào loài này: thức ăn của nó là tảo, không phải tép.', 'Find the arrow leading into it: its food is algae, not shrimp.'), // lỗi: nhầm loài cùng bậc
            o('Cò', 'Egret', 'Loài này không ăn tép trực tiếp và có hai nguồn thức ăn. Tìm loài chỉ sống nhờ tép.', 'It does not eat shrimp directly and has two food sources. Find the one that depends only on shrimp.')], // lỗi: tưởng loài cuối luôn mất trước
          'Loài có nhiều nguồn thức ăn thì ít bị xáo trộn hơn. Đọc các mũi tên đi vào một loài để biết loài đó ăn gì.',
          'A species with several food sources is less disturbed. Read the arrows leading into a species to see what it eats.', FIG.web),
        q('b8-ec-web-balance-de2', 'what-if', 'b8-ecosystem', 3,
          'Đồi A chỉ trồng cây keo. Đồi B có keo và nhiều loài cây khác. Một bệnh làm chết gần hết cây keo ở cả hai đồi. Ở đồi nào chim ít bị mất chỗ ở hơn?', 'Hill A has only acacia trees. Hill B has acacia and many other tree species. A disease kills nearly all the acacia on both hills. Where do birds lose less of their home?',
          [
            o('Đồi B, vì vẫn còn các loài cây khác', 'Hill B, because other tree species remain', 'Nhiều loài thì mất một loài vẫn còn loài khác làm chỗ ở và thức ăn.', 'With many species, losing one still leaves others for shelter and food.'),
            o('Đồi B, vì nhiều loài thì keo không mắc bệnh', 'Hill B, because its acacia cannot fall ill', 'Đề cho biết keo ở cả hai đồi đều chết gần hết. Lí do nằm ở phần rừng còn lại.', 'The question says the acacia died on both hills. The reason lies in what is left of the forest.'), // lỗi: tưởng đa dạng là không có bệnh
            o('Đồi A, vì chỉ có một loài cây bị bệnh', 'Hill A, because only one tree species is ill', 'Đúng là chỉ một loài bị bệnh, nhưng loài đó lại là toàn bộ cây trên đồi. Xem sau đó còn lại gì.', 'Only one species is ill, but it is every tree on the hill. See what remains afterwards.'), // lỗi: ít loài thì ít bị ảnh hưởng
            o('Như nhau, vì hai đồi cùng mất cây keo', 'The same, because both lose their acacia', 'Cùng mất một loài, nhưng phần cây còn lại khác nhau. So những gì còn lại trên mỗi đồi.', 'Both lose one species, but what remains is different. Compare what is left on each hill.')], // lỗi: chỉ so phần mất
          'Đa dạng sinh học giúp hệ sinh thái ổn định hơn, nên người ta khuyến khích trồng rừng nhiều loài.',
          'Biodiversity helps an ecosystem stay stable, so planting mixed forests is encouraged.'),
        q('b8-ef-habitat-de1', 'explain', 'b8-ecological-factors', 1,
          'Vi khuẩn nốt sần sống bên trong rễ cây đậu và cùng cây trao đổi chất dinh dưỡng. Khi ấy, vi khuẩn sống ở loại môi trường nào?', 'Root-nodule bacteria live inside the roots of bean plants and exchange nutrients with them. Which type of habitat are they living in?',
          [
            o('Môi trường sinh vật, vì ở trong rễ cây đậu', 'A living host, because they are inside bean roots', 'Cơ thể cây đậu là nơi sống của vi khuẩn. Hai bên sống cộng sinh.', 'The body of the bean plant is their home. The two live in partnership.'),
            o('Môi trường trong đất, vì rễ đậu nằm dưới đất', 'Soil, because bean roots grow under the ground', 'Rễ thì ở trong đất, còn vi khuẩn ở trong rễ. Hỏi xem thứ gì bao quanh vi khuẩn.', 'The roots are in the soil, but the bacteria are in the roots. Ask what surrounds the bacteria.'), // lỗi: lấy nơi sống của vật chủ
            o('Môi trường trên cạn, vì cây đậu mọc trên cạn', 'Land, because the bean plant grows on land', 'Đây là môi trường của cây đậu. Đề hỏi nơi sống của vi khuẩn.', 'This is the habitat of the bean plant. The question is about the bacteria.'), // lỗi: nhầm đối tượng
            o('Môi trường dưới nước, vì rễ cây luôn hút nước', 'Water, because roots always take in water', 'Rễ có nước nhưng không phải là ao, hồ hay biển. Tìm nơi vi khuẩn đang ở.', 'Roots contain water but are not a pond, lake or sea. Find where the bacteria actually are.')], // lỗi: có nước là dưới nước
          'Bốn loại môi trường sống: trên cạn, dưới nước, trong đất và cơ thể sinh vật khác (kí sinh hoặc cộng sinh).',
          'The four types of habitat: land, water, soil and the body of another organism (parasites or partners).'),
        q('b8-ef-habitat-de2', 'real-world', 'b8-ecological-factors', 2,
          'Tổ dân phố đổ hết nước đọng trong chum, lốp xe cũ. Dựa vào bảng, con non của loài nào mất chỗ sống?', 'The neighbourhood empties all standing water from jars and old tyres. By the table, whose young lose their home?',
          [
            o('Muỗi', 'Mosquito', 'Con non của loài này sống dưới nước, nên hết nước đọng là hết chỗ lớn lên.', 'Its young live in water, so without standing water they have nowhere to grow.'),
            o('Ve sầu', 'Cicada', 'Xem lại cột con non: loài này lớn lên trong đất, không cần nước đọng.', 'Check the column for the young: they grow in soil and do not need standing water.'), // lỗi: nhầm trong đất với dưới nước
            o('Bướm', 'Butterfly', 'Con non của loài này là sâu, sống trên cây ở trên cạn. Tìm loài cần nước khi còn nhỏ.', 'Its young are caterpillars living on plants on land. Find the one that needs water when young.'), // lỗi: đoán theo côn trùng bay
            o('Không loài nào', 'None of them', 'Cột “Lớn lên” đúng là đều ghi trên cạn. Nhưng đề hỏi con non, nên phải đọc cột khác.', 'The “Adult” column does say land for all. But the question asks about the young, so read another column.')], // lỗi: đọc nhầm cột con trưởng thành
          'Một loài có thể đổi môi trường sống theo từng giai đoạn. Biết điều đó, ta bớt muỗi mà không cần phun thuốc.',
          'A species can change habitat from stage to stage. Knowing this, we can reduce mosquitoes without spraying.', FIG.young),
        q('b8-ef-factors-de1', 'compute', 'b8-ecological-factors', 3,
          'Thảo ghi các nhân tố tác động lên cây lúa: ánh sáng, sâu đục thân, lượng mưa, cỏ dại, độ mặn của nước, gió, người làm cỏ. Có bao nhiêu nhân tố vô sinh?', 'Thao lists factors that affect a rice plant: light, stem borers, rainfall, weeds, water salinity, wind, a person weeding. How many are abiotic?',
          [
            o('4 nhân tố', '4 factors', 'Đó là ánh sáng, lượng mưa, độ mặn của nước và gió.', 'They are light, rainfall, water salinity and wind.'),
            o('3 nhân tố', '3 factors', 'Có thể đây là số nhân tố hữu sinh, hoặc danh sách bị sót một điều kiện không sống. Đếm lại từng mục.', 'This may be the biotic count, or one non-living condition was missed. Go through the list again.'), // lỗi: đếm nhóm hữu sinh
            o('5 nhân tố', '5 factors', 'Có một sinh vật bị xếp nhầm vào nhóm này. Xem lại chỗ của con người.', 'One living thing was put in this group by mistake. Think again about where people belong.'), // lỗi: xếp con người vào vô sinh
            o('7 nhân tố', '7 factors', 'Đây là cả danh sách. Tách riêng những mục là sinh vật ra.', 'This is the whole list. Separate out the items that are living things.')], // lỗi: đếm tất cả
          'Hữu sinh gồm sâu đục thân, cỏ dại và con người. Các điều kiện không sống còn lại là vô sinh.',
          'The biotic ones are stem borers, weeds and people. The remaining non-living conditions are abiotic.'),
        q('b8-ef-factors-de2', 'find-error', 'b8-ecological-factors', 0,
          'Vy trồng hai chậu đậu giống nhau như bảng. Sau hai tuần, chậu B yếu hơn. Vy kết luận: “Cây yếu chỉ vì thiếu ánh sáng.” Kết luận này chưa chắc ở điểm nào?', 'Vy grows two identical pots of beans, as in the table. After two weeks pot B is weaker. Vy decides: “It is weak only because of too little light.” Why is this not certain?',
          [
            o('Hai chậu còn khác nhau lượng nước tưới', 'The pots also got different amounts of water', 'Hai nhân tố cùng thay đổi thì chưa biết cây yếu vì nhân tố nào, hay vì cả hai.', 'Two factors changed together, so we cannot tell which one, or both, made the plant weak.'),
            o('Ánh sáng không tác động tới cây đậu', 'Light has no effect on bean plants', 'Ánh sáng là một nhân tố vô sinh và cây cần nó để quang hợp. So lại hai hàng của bảng.', 'Light is an abiotic factor and plants need it for photosynthesis. Compare the two rows again.'), // lỗi: phủ nhận vai trò của ánh sáng
            o('Phải trồng hai loài cây khác nhau mới đúng', 'Two different plant species were needed', 'Khác loài thì lại càng khó so. Muốn xét ánh sáng, những thứ khác phải giống nhau.', 'Different species would make it even harder. To test light, everything else must be the same.'), // lỗi: thêm khác biệt
            o('Đất trong chậu là một nhân tố hữu sinh', 'The soil in the pots is a biotic factor', 'Bảng không nói về đất, và hai chậu giống nhau ở điểm này. Tìm cột nào khác nhau.', 'The table says nothing about soil, and the pots are alike there. Look for columns that differ.')], // lỗi: nhầm nhóm nhân tố
          'Sinh vật chịu nhiều nhân tố cùng lúc. Muốn biết tác động của một nhân tố, chỉ thay đổi nhân tố ấy và giữ nguyên các nhân tố khác.',
          'Living things face many factors at once. To see the effect of one, change only that one and keep the others the same.', FIG.pots),
        q('b8-ef-limits-de1', 'explain', 'b8-ecological-factors', 1,
          'Đồ thị cho biết cá T sống tốt tới mức nào theo nhiệt độ nước (giả sử). Nếu chỉ xét nhiệt độ, ở vạch M cá T thế nào?', 'The graph shows how well fish T lives at different water temperatures (made up). Looking only at temperature, how is the fish at mark M?',
          [
            o('Còn sống được, nhưng yếu và lớn chậm', 'It can live, but is weak and grows slowly', 'Vạch M nằm trong giới hạn 12–36 °C nhưng ngoài khoảng thuận lợi. Đó là khoảng chống chịu.', 'Mark M is within the limits of 12–36 °C but outside the best range. This is the stress range.'),
            o('Khoẻ và lớn nhanh nhất so với mọi nơi', 'It is at its healthiest and grows fastest', 'Chỗ cao nhất của đường cong mới là điểm cực thuận. Xem đường cong ở vạch M cao hay thấp.', 'The optimum is where the curve is highest. See how high the curve is at mark M.'), // lỗi: nhầm với điểm cực thuận
            o('Chết hết, vì ở ngoài giới hạn sinh thái', 'All die, as it is outside the tolerance limits', 'So vạch M với hai đầu đường cong. Nó nằm bên trong hay bên ngoài?', 'Compare mark M with the two ends of the curve. Is it inside or outside?'), // lỗi: ngoài thuận lợi là chết
            o('Khoẻ như ở 26 °C, vì vẫn trong giới hạn', 'As healthy as at 26 °C, being within the limits', 'Trong giới hạn thì sống được, nhưng không phải chỗ nào cũng tốt như nhau. So độ cao đường cong ở hai chỗ.', 'Within the limits it can live, but not equally well everywhere. Compare the height of the curve at both places.')], // lỗi: trong giới hạn là như nhau
          'Từ điểm cực thuận ra hai phía, sinh vật yếu dần. Ra khỏi giới hạn lâu thì có thể chết.',
          'Moving away from the optimum on either side, the organism gets weaker. Outside the limits for long, it may die.', FIG.curve),
        q('b8-ef-limits-de2', 'real-world', 'b8-ecological-factors', 2,
          'Nước trong một ao thay đổi từ 14 °C đến 33 °C trong năm (giả sử). Hình vẽ khoảng nhiệt độ mà bốn loài cá chịu được. Nếu chỉ xét nhiệt độ, nên chọn loài nào để nuôi quanh năm?', 'Over a year the water in a pond ranges from 14 °C to 33 °C (made up). The picture shows the temperatures four fish species can stand. Looking only at temperature, which one can be kept all year?',
          [
            o('Loài C', 'Species C', 'Khoảng 12–35 °C chứa trọn cả 14 °C lẫn 33 °C.', 'The range 12–35 °C contains both 14 °C and 33 °C.'),
            o('Loài A', 'Species A', 'Loài này chịu nóng tốt, nhưng xem lại lúc nước ao lạnh nhất.', 'It stands heat well, but check the coldest time in the pond.'), // lỗi: chỉ xét giới hạn trên
            o('Loài B', 'Species B', 'Loài này chịu lạnh tốt, nhưng xem lại lúc nước ao nóng nhất.', 'It stands cold well, but check the hottest time in the pond.'), // lỗi: chỉ xét giới hạn dưới
            o('Loài D', 'Species D', 'Khoảng này nằm gọn trong khoảng của ao, tức là ngược với điều cần. Khoảng của cá phải rộng hơn.', 'This range fits inside the pond’s range, which is the opposite of what is needed. The fish’s range must be wider.')], // lỗi: hiểu ngược quan hệ chứa
          'Muốn nuôi quanh năm, giới hạn của cá phải chứa cả mức thấp nhất và mức cao nhất của ao. Ngoài ra còn phải xét oxygen, thức ăn.',
          'For all year, the fish’s limits must include both the lowest and the highest pond temperature. Oxygen and food matter too.', FIG.ranges)] },

    { id: 'sinh8-mt-sinh-quyen', title: { vi: 'Sinh học 8 · Sinh quyển, bảo vệ môi trường', en: 'Biology 8 · The biosphere and protecting the environment' }, goal: GOAL,
      levels: [
        lv('b8-bi-concept', 'Sinh quyển và các nhóm khu sinh học', 'The biosphere and its biome groups'),
        lv('b8-bi-land', 'Khu sinh học trên cạn', 'Land biomes'),
        lv('b8-bi-water', 'Khu sinh học nước ngọt và biển', 'Freshwater and marine biomes'),
        lv('b8-en-balance', 'Cân bằng tự nhiên, khống chế sinh học', 'Natural balance and biological control'),
        lv('b8-en-impact', 'Tác động của con người, ô nhiễm', 'Human impact and pollution'),
        lv('b8-en-protect', 'Chọn biện pháp bảo vệ', 'Choosing protection measures')],
      questions: [
        q('b8-bi-concept-de1', 'find-error', 'b8-biosphere', 0,
          'Ngân nói: “Sinh quyển chỉ là tất cả động vật và cây cối trên Trái Đất.” Ngoài các sinh vật khác như nấm, vi khuẩn, câu này còn thiếu điều gì?', 'Ngan says: “The biosphere is just all the animals and plants on Earth.” Besides other organisms such as fungi and bacteria, what is missing?',
          [
            o('Đất, nước và không khí nơi chúng sống', 'The soil, water and air they live in', 'Sinh quyển gồm sinh vật cùng các nhân tố vô sinh ở đất, nước và không khí.', 'The biosphere is living things together with the non-living parts of land, water and air.'),
            o('Mặt Trăng và những hành tinh ở gần ta', 'The Moon and the nearby planets', 'Sinh quyển chỉ nói về Trái Đất, nơi có sự sống. Tìm phần ở ngay quanh sinh vật.', 'The biosphere is about Earth, where there is life. Look for what is right around living things.'), // lỗi: kéo sinh quyển ra vũ trụ
            o('Các loài sinh vật đã tuyệt chủng từ lâu', 'The species that died out long ago', 'Sinh quyển nói về sự sống đang có. Phần còn thiếu không phải là sinh vật.', 'The biosphere is about life that exists now. The missing part is not made of organisms.'), // lỗi: tưởng thiếu loài
            o('Nhà máy, đường sá do con người xây dựng', 'The factories and roads that people built', 'Công trình không phải là phần tạo nên sinh quyển. Nhớ lại ba quyển mà sinh vật sống trong đó.', 'Buildings are not what makes up the biosphere. Recall the three spheres where life is found.')], // lỗi: nhầm với công trình của người
          'Sinh quyển gồm mọi sinh vật cùng nhân tố vô sinh ở thạch quyển, thuỷ quyển và khí quyển.',
          'The biosphere is all living things together with the non-living factors in the lithosphere, hydrosphere and atmosphere.'),
        q('b8-bi-concept-de2', 'explain', 'b8-biosphere', 3,
          'Trong bốn loài sau, loài nào thuộc nhóm khu sinh học khác với ba loài kia?', 'Which of these four belongs to a different biome group from the other three?',
          [
            o('Tôm hùm sống ở rạn san hô', 'Lobsters on a coral reef', 'Rạn san hô ở biển, còn ba nơi kia là nước ngọt.', 'A coral reef is in the sea, while the other three places are fresh water.'),
            o('Cây sen mọc trong đầm', 'Lotus plants in a marsh', 'Sen có lá nhô lên nhưng sống trong đầm nước ngọt. Xét nơi sống, không xét động vật hay thực vật.', 'Lotus leaves stick out, but it lives in a freshwater marsh. Judge by place, not by plant or animal.'), // lỗi: phân nhóm theo thực vật
            o('Cá lóc bơi ở kênh', 'Snakehead fish in a canal', 'Kênh là nước chảy, nhưng nước đứng hay chảy ở đây vẫn cùng một nhóm lớn. So độ mặn của nước.', 'A canal flows, but still and flowing water here are in the same large group. Compare how salty the water is.'), // lỗi: tách nước chảy thành nhóm lớn
            o('Rong đuôi chó trong ao', 'Hornwort in a pond', 'Ao cũng là nước ngọt như đầm và kênh. Tìm nơi có nước mặn.', 'A pond is fresh water, like the marsh and the canal. Look for salt water.')], // lỗi: phân nhóm theo cỡ nơi sống
          'Ba nhóm khu sinh học lớn là trên cạn, nước ngọt và biển. Xếp nhóm theo nơi sống, không theo loài to hay nhỏ.',
          'The three large biome groups are land, fresh water and sea. Sort by where a species lives, not by its size.'),
        q('b8-bi-land-de1', 'explain', 'b8-biosphere', 3,
          'Đồ thị ghi nhiệt độ và lượng mưa của bốn nơi (giả sử). Nơi nào có khí hậu hợp với savan nhất?', 'The graph shows the temperature and rainfall of four places (made up). Whose climate suits savanna best?',
          [
            o('Nơi D', 'Place D', 'Nóng quanh năm và mưa vừa phải: đủ cho cỏ mọc và cây to thưa thớt.', 'It is hot all year with moderate rain: enough for grass and scattered trees.'),
            o('Nơi A', 'Place A', 'Nơi này nóng nhưng mưa rất nhiều, cây sẽ mọc rậm thành nhiều tầng. Savan cần ít mưa hơn.', 'It is hot but very rainy, so trees would grow thick in many layers. Savanna needs less rain.'), // lỗi: chỉ xét nóng
            o('Nơi B', 'Place B', 'Nơi này nóng nhưng gần như không mưa, cỏ khó phủ kín đất. Tìm chỗ có mưa vừa phải.', 'It is hot but almost without rain, so grass can hardly cover the ground. Look for moderate rain.'), // lỗi: nhầm savan với sa mạc
            o('Nơi C', 'Place C', 'Trung bình năm dưới 0 °C là vùng rất lạnh. Savan thuộc vùng nóng.', 'A yearly mean below 0 °C is very cold. Savanna belongs to hot regions.')], // lỗi: đọc nhầm trục nhiệt độ
          'Hỏi hai câu: nóng hay lạnh, mưa nhiều hay ít. Nóng thì mưa giảm dần sẽ đi từ rừng mưa nhiệt đới sang savan rồi sa mạc.',
          'Ask two questions: hot or cold, much or little rain? In hot regions, as rain decreases we go from tropical rainforest to savanna to desert.', FIG.climate),
        q('b8-bi-land-de2', 'find-error', 'b8-biosphere', 2,
          'Một vùng gần cực Bắc rất lạnh, chỉ có rêu và cây bụi thấp (giả sử). Duy nói: “Ít cây to thì chắc là sa mạc nóng.” Nhận xét nào sửa đúng?', 'A place near the North Pole is very cold, with only moss and low shrubs (made up). Duy says: “Few big trees, so it must be a hot desert.” Which correction is right?',
          [
            o('Đây là đồng rêu, cây to khó sống vì quá lạnh', 'It is tundra; big trees struggle in the great cold', 'Ít cây to có thể do quá khô hoặc quá lạnh, nên phải xem khí hậu.', 'Few big trees may be due to dryness or to cold, so look at the climate.'),
            o('Đây là rừng mưa, vì rêu chỉ mọc ở nơi mưa nhiều', 'It is rainforest; moss only grows where it rains a lot', 'Rừng mưa nhiệt đới cần nóng quanh năm và có cây cao nhiều tầng. Xem lại nhiệt độ của vùng này.', 'Tropical rainforest needs heat all year and has tall trees in layers. Check how warm this place is.'), // lỗi: thấy rêu là mưa nhiều
            o('Đây là rừng ôn đới, vì ở đó cây rụng hết lá', 'It is temperate forest; the trees there drop their leaves', 'Rừng ôn đới vẫn có nhiều cây to và nằm xa cực hơn. Đề chỉ nói tới rêu và cây bụi.', 'Temperate forest still has many big trees and lies farther from the pole. Here there are only moss and shrubs.'), // lỗi: nhầm không cây với rụng lá
            o('Duy nói đúng, vì nơi nào ít cây cũng là sa mạc', 'Duy is right; any place with few trees is a desert', 'Cùng ít cây nhưng lí do có thể khác nhau. Đề đã cho biết vùng này nóng hay lạnh.', 'Places can have few trees for different reasons. The question tells you whether it is hot or cold.')], // lỗi: phân loại chỉ theo số cây
          'Khu sinh học trên cạn được phân theo nhiệt độ và độ ẩm, không chỉ nhìn cây nhiều hay ít.',
          'Land biomes are sorted by temperature and moisture, not only by how many trees there are.'),
        q('b8-bi-water-de1', 'explain', 'b8-biosphere', 1,
          'Hình vẽ bốn điểm lấy mẫu trong nước biển, trục ghi độ sâu. Điểm nào thuộc tầng giữa?', 'The picture shows four sampling points in the sea, with a depth scale. Which one is in the middle layer?',
          [
            o('Điểm B', 'Point B', '900 m nằm giữa 200 m và 1 500 m.', '900 m lies between 200 m and 1500 m.'),
            o('Điểm A', 'Point A', 'Điểm này sâu chưa tới 200 m, nơi còn nhiều ánh sáng. Tầng giữa bắt đầu sâu hơn.', 'This point is less than 200 m deep, where there is still plenty of light. The middle layer starts deeper.'), // lỗi: nhầm tầng mặt
            o('Điểm C', 'Point C', 'Điểm này ở gần giữa hình, nhưng ba tầng không dày bằng nhau. So độ sâu với mốc 1 500 m.', 'This point is near the middle of the picture, but the layers are not equally thick. Compare its depth with 1500 m.'), // lỗi: chia đều cột nước
            o('Điểm D', 'Point D', 'Điểm này đã sâu hơn 1 500 m nhiều. Tìm điểm nằm trên mốc ấy.', 'This point is far deeper than 1500 m. Look for one above that mark.')], // lỗi: nhầm tầng đáy
          'Ba tầng nước biển: tầng mặt 0–200 m, tầng giữa 200–1 500 m, tầng đáy từ 1 500 m tới đáy.',
          'The three layers of the sea: surface 0–200 m, middle 200–1500 m, bottom from 1500 m to the sea floor.', FIG.sea),
        q('b8-bi-water-de2', 'what-if', 'b8-biosphere', 3,
          'Người ta đắp đập ngang một con suối. Phía trên đập, nước dâng thành hồ rộng và gần như đứng yên. Khu sinh học ở đoạn này đổi thế nào?', 'People build a dam across a stream. Above it the water rises into a wide lake and is almost still. How does the biome of this stretch change?',
          [
            o('Từ nhóm nước chảy sang nhóm nước đứng', 'From flowing water to still water', 'Vẫn là nước ngọt, nhưng dòng chảy đã đổi, nên các loài hợp với nước chảy có thể giảm.', 'It is still fresh water, but the flow has changed, so species suited to flowing water may decline.'),
            o('Từ nhóm nước đứng sang nhóm nước chảy', 'From still water to flowing water', 'Hai nhóm bị nói ngược. Lúc đầu con suối thế nào, sau khi có đập thì nước ra sao?', 'The two groups are the wrong way round. What was the stream like at first, and after the dam?'), // lỗi: nói ngược
            o('Từ nước ngọt sang biển, vì hồ rộng và sâu', 'From fresh water to sea, as it is wide and deep', 'Rộng và sâu không làm nước hoá mặn. Khu sinh học biển là nơi có nước mặn.', 'Being wide and deep does not make water salty. Marine biomes have salt water.'), // lỗi: rộng và sâu là biển
            o('Không đổi, vì nước ở đó vẫn là nước ngọt', 'No change, because the water is still fresh', 'Độ mặn thì không đổi thật. Nhưng nước ngọt còn chia tiếp theo dòng chảy.', 'The saltiness has not changed. But fresh water is divided further by how it flows.')], // lỗi: chỉ xét độ mặn
          'Khu sinh học nước ngọt gồm nước đứng (ao, hồ, đầm) và nước chảy (sông, suối).',
          'Freshwater biomes include still water (ponds, lakes, marshes) and flowing water (rivers, streams).'),
        q('b8-en-balance-de1', 'explain', 'b8-environment', 1,
          'Đồ thị ghi số chuột đồng và số cú ăn chuột trong sáu năm (giả sử). Nhận xét nào đúng với đồ thị?', 'The graph shows field mice and the owls that eat them over six years (made up). Which statement fits the graph?',
          [
            o('Chuột đông nhất trước, một năm sau cú mới đông nhất', 'Mice peak first; owls peak one year later', 'Nhiều mồi thì cú tăng theo sau, rồi cú đông làm chuột bớt đi.', 'With plenty of prey the owls increase afterwards, and then more owls bring the mice down.'),
            o('Cú đông nhất trước, một năm sau chuột mới đông nhất', 'Owls peak first; mice peak one year later', 'Thứ tự bị ngược. Tìm năm ứng với đỉnh của từng đường trên trục ngang.', 'The order is reversed. Find the year of each peak on the horizontal axis.'), // lỗi: đọc ngược hai đường
            o('Chuột và cú cùng đông nhất trong một năm', 'Mice and owls peak in the same year', 'Hai đỉnh không thẳng hàng nhau. Dóng từng đỉnh xuống trục năm.', 'The two peaks do not line up. Follow each one down to the year axis.'), // lỗi: không dóng xuống trục
            o('Cú tăng đều qua cả sáu năm, không giảm lần nào', 'Owls rise steadily for all six years and never fall', 'Đường của cú có đoạn đi xuống ở nửa sau. Đọc lại các năm cuối.', 'The owl line goes down in the second half. Read the last few years again.')], // lỗi: chỉ nhìn nửa đầu
          'Hai loài kìm nhau nên cùng lên xuống trong một khoảng. Đó là khống chế sinh học.',
          'The two species hold each other in check, so both rise and fall within a range. That is biological control.', FIG.owls),
        q('b8-en-balance-de2', 'find-error', 'b8-environment', 2,
          'Có người muốn mang một loài kiến lạ từ nước khác về thả ngay ra vườn để ăn sâu. Vì sao không nên thả ngay?', 'Someone wants to bring an unfamiliar ant from another country and release it at once in gardens to eat caterpillars. Why should it not be released at once?',
          [
            o('Kiến lạ có thể lan nhanh và lấn át loài bản địa', 'It may spread fast and push out native species', 'Loài ngoại lai có thể thiếu thiên địch ở nơi mới. Nhà khoa học phải nghiên cứu kĩ trước.', 'A foreign species may have no natural enemies in its new home. Scientists must study it carefully first.'),
            o('Dùng loài này để kìm loài khác thì luôn có hại', 'Using one species to control another is always harmful', 'Khống chế sinh học vẫn có ích khi dùng đúng, như giữ thiên địch bản địa. Điều đáng lo là loài lạ.', 'Biological control helps when used well, such as keeping native natural enemies. The worry is about the foreign species.'), // lỗi: vơ đũa cả nắm
            o('Kiến lạ sẽ ăn hết sâu rồi tự biến mất khỏi vườn', 'It will eat every caterpillar, then vanish by itself', 'Hết sâu, kiến có thể chuyển sang ăn thứ khác chứ không tự biến mất. Nghĩ tới các loài đang sống ở đó.', 'With no caterpillars left, the ants may turn to other food rather than vanish. Think of the species already living there.'), // lỗi: tưởng thiên địch tự hết
            o('Kiến là loài nhỏ nên không ảnh hưởng tới loài khác', 'Ants are small, so they do not affect other species', 'Loài nhỏ vẫn có thể rất đông và tranh thức ăn, chỗ ở. Cỡ cơ thể không quyết định điều này.', 'Small species can be very numerous and compete for food and space. Body size does not decide this.')], // lỗi: nhỏ thì vô hại
          'Loài lạ có thể thành loài xâm hại. Con cũng không thả vật nuôi, cây cảnh ra hồ, sông hay rừng.',
          'A foreign species can become invasive. You, too, should not release pets or garden plants into lakes, rivers or forests.'),
        q('b8-en-impact-de1', 'explain', 'b8-environment', 0,
          'Trên một dòng sông, chất độc X chỉ có thể tới từ một ống xả. Hình ghi nồng độ X ở bốn điểm đo (giả sử). Ống xả dễ nằm ở đâu nhất?', 'On a river, poison X can only come from one waste pipe. The picture shows the amount of X at four points (made up). Where is the pipe most likely to be?',
          [
            o('Giữa điểm A và điểm B', 'Between points A and B', 'Nồng độ tăng vọt từ 2 lên 40 mg/L ở đoạn này, rồi loãng dần khi xuôi dòng.', 'The amount jumps from 2 to 40 mg/L here, then thins out downstream.'),
            o('Giữa điểm B và điểm C', 'Between points B and C', 'Ở đoạn này nồng độ đang giảm. Ống xả phải làm nồng độ phía sau nó tăng lên.', 'Here the amount is falling. A pipe must make the amount after it go up.'), // lỗi: chọn đoạn sau đỉnh
            o('Giữa điểm C và điểm D', 'Between points C and D', 'Nếu ống ở đây thì điểm B phía trên đã không bẩn như vậy. Nước mang chất độc đi xuôi dòng.', 'If the pipe were here, point B upstream would not be so dirty. Water carries the poison downstream.'), // lỗi: tưởng chất độc đi ngược dòng
            o('Ở phía hạ nguồn, sau điểm D', 'Downstream, after point D', 'Chất độc không trôi ngược lên các điểm phía trên. Xem lại chiều mũi tên dòng chảy.', 'The poison does not drift back up to the points above. Check the flow arrow again.')], // lỗi: không để ý chiều chảy
          'So các điểm theo chiều dòng chảy, tìm đoạn mà nồng độ tăng vọt. Loãng dần chưa có nghĩa là an toàn, nên nước thải phải được xử lí trước khi xả.',
          'Compare the points along the flow and find where the amount jumps. Thinner does not mean safe, so waste water must be treated before release.', FIG.river),
        q('b8-en-impact-de2', 'explain', 'b8-environment', 3,
          'Một nhà máy lắp bộ lọc chỉ giữ lại hạt bụi trong khói. Lượng than đốt vẫn như cũ. Việc này có tác dụng gì?', 'A factory fits a filter that only traps dust particles in its smoke. It burns as much coal as before. What does this achieve?',
          [
            o('Bớt bụi mịn, còn CO₂ thải ra vẫn như cũ', 'Less fine dust, but as much CO₂ as before', 'Bộ lọc giữ hạt bụi, còn CO₂ là chất khí nên vẫn đi qua.', 'The filter traps particles, but CO₂ is a gas and passes through.'),
            o('Bớt cả bụi mịn lẫn CO₂, vì cùng nằm trong khói', 'Less dust and less CO₂, as both are in the smoke', 'Cùng nằm trong khói nhưng một bên là hạt, một bên là khí. Đọc lại xem bộ lọc giữ thứ gì.', 'Both are in the smoke, but one is particles and the other a gas. Read again what the filter traps.'), // lỗi: coi khói là một thứ
            o('Bớt CO₂, còn bụi mịn thải ra vẫn như cũ', 'Less CO₂, but as much fine dust as before', 'Hai thứ bị đổi chỗ. Bộ lọc này được làm để giữ thứ nào?', 'The two are swapped. Which one is this filter made to trap?'), // lỗi: đổi chỗ hai tác động
            o('Không có ích gì, vì nhà máy vẫn đốt than', 'Nothing useful, as the factory still burns coal', 'Người sống gần đó vẫn được lợi. Tách riêng hai chuyện: ô nhiễm không khí và biến đổi khí hậu.', 'People nearby still benefit. Separate two issues: air pollution and climate change.')], // lỗi: chưa trọn vẹn là vô ích
          'Bụi mịn gây ô nhiễm không khí, CO₂ góp phần gây biến đổi khí hậu. Muốn bớt CO₂ thì phải đốt ít than, dầu đi.',
          'Fine dust pollutes the air, while CO₂ adds to climate change. To cut CO₂, burn less coal and oil.'),
        q('b8-en-protect-de1', 'real-world', 'b8-environment', 1,
          'Mương nước cuối xóm hôi vì phân và nước rửa chuồng heo đổ thẳng xuống. Biện pháp nào xử lí đúng nguyên nhân?', 'The ditch at the end of the hamlet smells because dung and pig-pen water run straight into it. Which measure deals with the cause?',
          [
            o('Ủ phân đúng cách, xử lí nước thải trước khi xả', 'Compost the dung and treat waste water first', 'Chất bẩn được giữ và xử lí từ đầu nguồn, nên không còn đổ xuống mương.', 'The waste is held and treated at the source, so it no longer reaches the ditch.'),
            o('Đào mương sâu hơn để nước bẩn chảy đi nhanh', 'Dig the ditch deeper so dirty water runs off faster', 'Cách này chỉ đẩy chất bẩn xuống nơi khác ở hạ nguồn. Lượng chất thải vẫn y nguyên.', 'This only moves the dirt to somewhere downstream. The amount of waste is unchanged.'), // lỗi: chuyển ô nhiễm đi nơi khác
            o('Trồng hàng hoa thơm dọc hai bên bờ mương', 'Plant sweet-smelling flowers along both banks', 'Hoa có thể át bớt mùi, nhưng chất thải vẫn đổ xuống nước. Tìm việc chặn được nguồn thải.', 'Flowers may hide the smell, but waste still enters the water. Find what stops it at the source.'), // lỗi: chỉ che dấu hiệu
            o('Lắp đèn năng lượng mặt trời cho cả xóm', 'Fit solar lamps for the whole hamlet', 'Việc này giúp bớt đốt nhiên liệu, nhưng không liên quan tới nước thải chuồng trại.', 'This helps burn less fuel, but it has nothing to do with waste from pig pens.')], // lỗi: biện pháp tốt nhưng sai nguyên nhân
          'Tìm nguồn gây ô nhiễm trước, rồi chọn biện pháp chặn đúng nguồn ấy. Con không tự xuống mương, hãy báo người lớn.',
          'Find the source of the pollution first, then choose a measure that stops it there. Do not go into the ditch yourself; tell an adult.'),
        q('b8-en-protect-de2', 'real-world', 'b8-environment', 2,
          'Biểu đồ ghi các nguyên nhân làm một đàn vượn hoang dã mất dần. Muốn cứu được nhiều vượn nhất, nên ưu tiên việc nào?', 'The chart shows why a group of wild gibbons is shrinking. To save the most gibbons, which should come first?',
          [
            o('Kiểm lâm tháo bẫy và ngăn người săn bắt', 'Rangers remove traps and stop hunters', 'Nguyên nhân này lấy đi 28 trên 40 con, nhiều hơn hẳn các nguyên nhân khác.', 'This cause took 28 of the 40 gibbons, far more than the others.'),
            o('Trồng thêm cây để nối các mảnh rừng lại', 'Plant trees to join up the pieces of forest', 'Việc này rất cần, nhưng nguyên nhân nó giải quyết chưa phải cột cao nhất. So lại ba cột.', 'This is much needed, but its cause is not the tallest bar. Compare the three bars again.'), // lỗi: chọn việc quen thuộc
            o('Bác sĩ thú y theo dõi bệnh của đàn vượn', 'Vets keep watch for disease in the group', 'Bệnh là cột thấp nhất trong biểu đồ. Việc nào giải quyết cột cao nhất?', 'Disease is the shortest bar on the chart. Which action deals with the tallest?'), // lỗi: chọn cột thấp nhất
            o('Dựng bảng giới thiệu loài vượn ở cổng rừng', 'Put up a sign about gibbons at the forest gate', 'Bảng giúp mọi người hiểu thêm, nhưng không chặn trực tiếp nguyên nhân nào trên biểu đồ.', 'A sign teaches visitors, but it does not directly stop any cause on the chart.')], // lỗi: nhầm tuyên truyền với xử lí nguyên nhân
          'Dùng số liệu để chọn việc cần làm trước, rồi vẫn làm tiếp các việc khác. Thấy bẫy trong rừng, con không chạm vào mà báo người lớn.',
          'Use data to decide what comes first, then carry on with the other actions. If you see a trap in a forest, do not touch it; tell an adult.', FIG.gibbons)] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc8: KL.sinh8MoiTruongDrills };
})(typeof window === 'undefined' ? globalThis : window);
