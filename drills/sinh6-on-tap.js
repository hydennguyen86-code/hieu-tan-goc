/* Ôn tập kĩ năng Sinh học 6 (KHTN 6): 29 kĩ năng b6-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 58 câu, 6 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 13 bài lessons/b6-*. Số liệu tự đặt đều ghi “giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/sinh8-co-the.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh6-on-tap.test.js.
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
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN (như sw() của drills/vatly6-on-tap.js). */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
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
  function table(edges, heads, rows) {
    var H = 42, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = box(x0, y0, x1 - x0, H, '#e0f2fe', LINE, 0, ' data-mid="head"');
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += sw(mid(i), y0 + H / 2 + 7, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + (k + 1) * H;
      s += box(x0, y, x1 - x0, H, '#ffffff', LINE, 0, ' data-mid="row"');
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : num(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }

  var FIG = {};

  var HEAD = '#e2e8f0';
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 11 * Math.cos(a + t)) + ' ' + r1(y2 - 11 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 3.5) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 3.5);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ, hoặc ô dấu hỏi khi vi = '?'. */
  function cell(x, y, w, h, vi, en, fill) {
    return vi === '?' ? box(x, y, w, h, HEAD, INK, 10, ' stroke-dasharray="6 5" data-mid="cell"') + tx(x + w / 2, y + h / 2 + 7, '?') : box(x, y, w, h, fill || '#ffffff', INK, 10, ' data-mid="cell"') + sw(x + w / 2, y + h / 2 + 7, vi, en);
  }
  /** Tờ ghi: mỗi dòng một cặp vi/en. */
  function note(lines) {
    return box(20, 16, 360, lines.length * 54 + 14, '#fefce8', '#a16207', 10) + lines.map(function (l, i) { return t2(36, 46 + i * 54, l[0], l[1], 'start'); }).join('');
  }
  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5) + path('M' + (x1 - 9) + ' ' + (y0 - 6) + ' L' + x1 + ' ' + y0 + ' L' + (x1 - 9) + ' ' + (y0 + 6) + ' M' + (x0 - 6) + ' ' + (y1 + 9) + ' L' + x0 + ' ' + y1 + ' L' + (x0 + 6) + ' ' + (y1 + 9), 'none', INK, 2.5); }
  function poly(pts, c, part) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/>'; }
  function bar(x, y0, w, h, fill, key) { return box(x, y0 - h, w, h, fill, INK, 0, ' data-bar="' + key + '"'); }

  /* Bốn tế bào và thước, 2 đơn vị vẽ cho 1 µm. */
  FIG.sizes = (function () {
    var s = t2(200, 34, 'Thước: 100 µm', 'Scale: 100 µm') + ln(100, 74, 300, 74, INK, 4, ' data-part="scale"') + ln(100, 66, 100, 82, INK, 3) + ln(300, 66, 300, 82, INK, 3);
    [['A', 150, 130], ['B', 50, 180], ['C', 100, 110], ['D', 200, 150]].forEach(function (c, i) {
      var y = 98 + i * 46;
      s += tx(48, y + 24, c[0]) + box(c[2], y, c[1], 34, '#bbf7d0', '#15803d', 8, ' data-cell="' + c[0] + '"') + dot(c[2] + c[1] / 2, y + 17, 7, '#a78bfa', INK);
    });
    return fig(294, s, 'Một thước dài 100 µm và bốn tế bào A, B, C, D vẽ cùng tỉ lệ. Tính theo thước: A dài ba phần tư thước, B một phần tư, C một nửa, D bằng cả thước.',
      'A scale bar 100 µm long and four cells A, B, C, D drawn to the same scale. Compared with the bar: A is three quarters of it, B one quarter, C one half, D the whole bar.');
  })();

  FIG.eye = fig(238, table([14, 200, 386], [['Mẫu', 'Sample'], ['Cỡ thật', 'Real size']], [['P', '40 µm'], ['Q', '250 µm'], ['R', '90 µm'], ['S', '800 µm']]),
    'Bảng cỡ thật của bốn mẫu: P 40 µm, Q 250 µm, R 90 µm, S 800 µm.', 'Table of real sizes of four samples: P 40 µm, Q 250 µm, R 90 µm, S 800 µm.');

  FIG.cellTable = fig(196, table([14, 88, 172, 278, 386], [['Mẫu', 'No.'], ['Nhân', 'Nucleus'], ['Thành', 'Wall'], ['Lục lạp', 'Chloropl.']],
    [['1', ['có', 'yes'], ['có', 'yes'], ['không', 'no']], ['2', ['có', 'yes'], ['không', 'no'], ['không', 'no']], ['3', ['có', 'yes'], ['có', 'yes'], ['có', 'yes']]]),
    'Bảng ba tế bào. Mẫu 1: có nhân, có thành tế bào, không có lục lạp. Mẫu 2: có nhân, không có thành tế bào, không có lục lạp. Mẫu 3: có nhân, có thành tế bào, có lục lạp.',
    'Table of three cells. Sample 1: nucleus, cell wall, no chloroplasts. Sample 2: nucleus, no cell wall, no chloroplasts. Sample 3: nucleus, cell wall, chloroplasts.');

  /* Tế bào lá: 1 lớp ngoài dày, 2 đường viền trong, 3 nhân, 4 lục lạp, 5 không bào lớn. */
  FIG.plantCell = (function () {
    var s = '<rect data-part="wall" x="86" y="30" width="228" height="196" rx="14" fill="#f7fee7" stroke="#65a30d" stroke-width="12"/><rect data-part="membrane" x="96" y="40" width="208" height="176" rx="8" fill="none" stroke="#b45309" stroke-width="3"/>';
    s += '<rect data-part="vacuole" x="158" y="74" width="100" height="104" rx="34" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' + dot(126, 176, 21, '#c4b5fd', '#5b21b6', ' data-part="nucleus"');
    [[124, 66], [122, 112], [200, 56], [282, 74], [282, 130], [222, 198], [280, 190]].forEach(function (p) { s += '<ellipse data-part="chloroplast" cx="' + p[0] + '" cy="' + p[1] + '" rx="16" ry="9" fill="#22c55e" stroke="#166534" stroke-width="2"/>'; });
    [['1', 40, 60, 86, 60], ['2', 40, 126, 97, 138], ['3', 40, 192, 122, 178], ['4', 360, 74, 284, 74], ['5', 360, 160, 230, 150]].forEach(function (g) { s += ln(g[1], g[2], g[3], g[4], INK, 2) + dot(g[3], g[4], 3, INK, INK, ' data-tip="' + g[0] + '"') + tag(g[1], g[2], g[0]); });
    return fig(256, s, 'Sơ đồ một tế bào lá có năm số. Số 1 chỉ lớp dày ngoài cùng, số 2 chỉ đường viền mỏng ngay bên trong, số 3 chỉ quả cầu tím, số 4 chỉ một hạt xanh lục nhỏ, số 5 chỉ túi lớn màu xanh dương.',
      'Diagram of a leaf cell with five numbers. 1 points to the thick outermost layer, 2 to the thin outline just inside it, 3 to a purple ball, 4 to a small green grain, 5 to a big blue sac.');
  })();

  /* Cỡ một tế bào theo giờ: 0 h 19 µm, 5 h 24 µm, rồi 19 µm, 9 h 23 µm. */
  FIG.growth = (function () {
    var X = function (t) { return 60 + t * 34; }, Y = function (v) { return 236 - (v - 16) * 17; }, s = t2(14, 32, 'Cỡ tế bào (µm)', 'Cell size (µm)', 'start'), t;
    [16, 18, 20, 22, 24].forEach(function (v) { s += ln(60, Y(v), 372, Y(v), '#cbd5e1', 1.5) + tx(52, Y(v) + 7, String(v), 'end'); });
    for (t = 0; t < 10; t++) s += ln(X(t), 236, X(t), 242, INK, 2) + tx(X(t), 262, String(t));
    return fig(322, s + axes(60, 236, 386, 68) + poly([[X(0), Y(19)], [X(5), Y(24)], [X(5), Y(19)], [X(9), Y(23)]], '#7c3aed', 'size') + t2(216, 288, 'Thời gian (giờ)', 'Time (hours)'),
      'Đồ thị cỡ của tế bào theo giờ. Từ 0 đến 5 giờ tăng đều từ 19 tới 24 µm. Đúng 5 giờ tụt xuống 19 µm. Từ 5 đến 9 giờ tăng đều tới 23 µm.',
      'Graph of cell size over time. From 0 to 5 hours it rises steadily from 19 to 24 µm. At 5 hours it drops to 19 µm. From 5 to 9 hours it rises steadily to 23 µm.');
  })();

  /* Chín tế bào, hai trong số đó có hai nhân. */
  FIG.nuclei = (function () {
    var s = '', i, x, y;
    for (i = 0; i < 9; i++) {
      x = 26 + (i % 3) * 116; y = 20 + Math.floor(i / 3) * 70;
      s += box(x, y, 116, 70, '#fce7f3', '#9d174d', 12, ' data-part="cell"');
      (i === 1 || i === 6 ? [34, 82] : [58]).forEach(function (d) { s += dot(x + d, y + 35, 12, '#a78bfa', '#5b21b6', ' data-part="nucleus"'); });
    }
    return fig(250, s, 'Một mảng gồm 9 tế bào xếp thành 3 hàng. Bảy tế bào có một nhân, hai tế bào có hai nhân.', 'A patch of 9 cells in 3 rows. Seven cells have one nucleus, two cells have two nuclei.');
  })();

  FIG.leafGrow = fig(154, table([14, 128, 262, 386], [['Lá', 'Leaf'], ['Số tế bào', 'Cells'], ['Cỡ tế bào', 'Cell size']],
    [[['Lá non', 'Young'], ['3 triệu', '3 million'], '20 µm'], [['Lá già', 'Old'], ['48 triệu', '48 million'], '45 µm']]),
    'Bảng so hai lúc của một chiếc lá. Lá non: 3 triệu tế bào, mỗi tế bào cỡ 20 µm. Lá già: 48 triệu tế bào, mỗi tế bào cỡ 45 µm.',
    'Table comparing a leaf at two times. Young leaf: 3 million cells, each about 20 µm. Old leaf: 48 million cells, each about 45 µm.');

  /* Vùng nhìn tròn bán kính 105, mẫu nằm lệch sát mép phải. */
  FIG.field = fig(250,
    dot(200, 125, 105, '#fefce8', INK, ' data-part="field"') + [[238, 96], [264, 96], [232, 118], [258, 118], [238, 140], [264, 140]].map(function (p) { return box(p[0], p[1], 26, 22, '#e9d5ff', '#6b21a8', 3, ' data-part="onion"') + dot(p[0] + 13, p[1] + 11, 4, '#6b21a8', '#6b21a8'); }).join(''),
    'Vùng nhìn hình tròn qua kính hiển vi. Một đám nhỏ tế bào hành nằm lệch sát mép bên phải, phần còn lại trống.',
    'The round view through a microscope. A small patch of onion cells sits near the right edge; the rest is empty.');

  FIG.slides = fig(238, table([14, 86, 190, 276, 386], [['Nhóm', 'Group'], ['Lớp hành', 'Onion'], ['Nhuộm', 'Dye'], ['Hạ lamen', 'Coverslip']],
    [['1', ['dày', 'thick'], ['có', 'yes'], ['nghiêng', 'tilted']], ['2', ['mỏng', 'thin'], ['không', 'no'], ['nghiêng', 'tilted']], ['3', ['mỏng', 'thin'], ['có', 'yes'], ['nghiêng', 'tilted']], ['4', ['mỏng', 'thin'], ['có', 'yes'], ['úp thẳng', 'flat']]]),
    'Bảng cách làm tiêu bản của bốn nhóm. Nhóm 1: lớp hành dày, có nhuộm, hạ lamen nghiêng. Nhóm 2: lớp mỏng, không nhuộm, hạ nghiêng. Nhóm 3: lớp mỏng, có nhuộm, hạ nghiêng. Nhóm 4: lớp mỏng, có nhuộm, úp thẳng lamen.',
    'Table of how four groups made slides. Group 1: thick layer, dyed, coverslip lowered tilted. Group 2: thin layer, not dyed, tilted. Group 3: thin layer, dyed, tilted. Group 4: thin layer, dyed, coverslip dropped flat.');

  /* Một sinh vật có lông ngắn quanh thân. */
  FIG.pond = (function () {
    var s = '', k, a;
    for (k = 0; k < 40; k++) { a = k * Math.PI / 20; s += '<line data-part="hair" x1="' + r1(200 + 130 * Math.cos(a)) + '" y1="' + r1(105 + 50 * Math.sin(a)) + '" x2="' + r1(200 + 146 * Math.cos(a)) + '" y2="' + r1(105 + 65 * Math.sin(a)) + '" stroke="#475569" stroke-width="2"/>'; }
    return fig(210, s + '<ellipse data-part="body" cx="200" cy="105" rx="130" ry="50" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>' + dot(215, 105, 20, '#c4b5fd', '#5b21b6') + dot(120, 100, 9, '#ffffff', SOFT) + dot(285, 112, 9, '#ffffff', SOFT),
      'Hình phóng to một sinh vật có thân thuôn dài, bên trong có một nhân tròn, quanh thân là rất nhiều sợi ngắn đều nhau.',
      'An enlarged picture of a living thing with a long rounded body, one round nucleus inside, and many short even threads all around its body.');
  })();

  FIG.names = fig(196, table([14, 160, 386], [['Tên gọi', 'Name'], ['Tên khoa học', 'Scientific name']],
    [[['Khoai lang', 'Sweet potato'], 'Ipomoea batatas'], [['Rau muống', 'Water spinach'], 'Ipomoea aquatica'], [['Khoai môn', 'Taro'], 'Colocasia esculenta']]),
    'Bảng tên khoa học. Khoai lang: Ipomoea batatas. Rau muống: Ipomoea aquatica. Khoai môn: Colocasia esculenta.', 'Table of scientific names. Sweet potato: Ipomoea batatas. Water spinach: Ipomoea aquatica. Taro: Colocasia esculenta.');

  /* Khoá lưỡng phân bốn ô: nhánh trái luôn là “có”. */
  FIG.key = (function () {
    var el = function (x1, y1, xm, x2, y2) { return path('M' + x1 + ' ' + y1 + ' V' + xm + ' H' + x2 + ' V' + y2, 'none', SOFT, 3); };
    var s = el(200, 72, 88, 100, 136) + el(200, 72, 88, 300, 136) + el(100, 194, 208, 50, 262) + el(100, 194, 208, 132, 262) + el(300, 194, 208, 250, 262) + el(300, 194, 208, 322, 262);
    s += cell(130, 14, 140, 58, 'Có cánh?', 'Wings?') + cell(22, 136, 156, 58, 'Có lông vũ?', 'Feathers?') + cell(222, 136, 156, 58, 'Có vỏ cứng?', 'Hard shell?');
    s += sw(90, 118, 'Có', 'Yes', 'end') + sw(310, 118, 'Không', 'No', 'start') + sw(42, 242, 'Có', 'Yes', 'end') + sw(139, 242, 'Không', 'No', 'start') + sw(243, 242, 'Có', 'Yes', 'end') + sw(328, 242, 'Không', 'No', 'start');
    [[50, '1'], [132, '2'], [250, '3'], [322, '4']].forEach(function (b) { s += box(b[0] - 24, 262, 48, 40, '#fef08a', INK, 8, ' data-mid="cell" data-leaf="' + b[1] + '"') + tx(b[0], 289, b[1]); });
    return fig(318, s, 'Khoá lưỡng phân. Câu đầu: có cánh? Nếu có, hỏi tiếp có lông vũ không: có là ô 1, không là ô 2. Nếu không có cánh, hỏi tiếp có vỏ cứng không: có là ô 3, không là ô 4.',
      'A dichotomous key. First question: wings? If yes, ask about feathers: yes is box 1, no is box 2. If no wings, ask about a hard shell: yes is box 3, no is box 4.');
  })();

  FIG.traits = fig(238, table([14, 118, 202, 298, 386], [['Con vật', 'Animal'], ['Chân', 'Legs'], ['Lông vũ', 'Feathers'], ['Vây', 'Fins']],
    [[['Chó', 'Dog'], ['có', 'yes'], ['không', 'no'], ['không', 'no']], [['Gà', 'Chicken'], ['có', 'yes'], ['có', 'yes'], ['không', 'no']], [['Vịt', 'Duck'], ['có', 'yes'], ['có', 'yes'], ['không', 'no']], [['Cá rô', 'Perch'], ['không', 'no'], ['không', 'no'], ['có', 'yes']]]),
    'Bảng đặc điểm. Chó: có chân, không lông vũ, không vây. Gà và vịt: có chân, có lông vũ, không vây. Cá rô: không chân, không lông vũ, có vây.',
    'Table of features. Dog: legs, no feathers, no fins. Chicken and duck: legs, feathers, no fins. Perch: no legs, no feathers, fins.');

  FIG.levels = fig(196,
    cell(12, 18, 116, 62, 'Tế bào lá', 'Leaf cell') + arr(130, 49, 146, 49) + cell(150, 18, 112, 62, 'Mô lá', 'Leaf tissue') + arr(264, 49, 280, 49) + cell(284, 18, 104, 62, 'Lá', 'Leaf') +
      path('M336 82 L336 100 L92 100 L92 112', 'none', SOFT, 3.5) + arr(92, 100, 92, 116) + cell(24, 118, 136, 62, '?') + arr(162, 149, 200, 149) + cell(204, 118, 160, 62, 'Cả cây', 'Whole plant'),
    'Sơ đồ các cấp từ nhỏ đến lớn: tế bào lá, mô lá, lá, một ô dấu hỏi, cả cây.', 'Levels from small to large: leaf cell, leaf tissue, leaf, a box with a question mark, whole plant.');

  FIG.levelTable = fig(238, table([14, 72, 280, 386], [['Dòng', 'Row'], ['Phần cơ thể', 'Body part'], ['Cấp', 'Level']],
    [['1', ['Quả tim', 'Heart'], ['Cơ quan', 'Organ']], ['2', ['Vỏ mỏng của hành', 'Thin onion skin'], ['Mô', 'Tissue']], ['3', ['Mũi, khí quản, phổi', 'Nose, trachea, lungs'], ['Cơ quan', 'Organ']], ['4', ['Hồng cầu', 'Red blood cell'], ['Tế bào', 'Cell']]]),
    'Bảng của Thư. Dòng 1: quả tim, cơ quan. Dòng 2: vỏ mỏng của hành, mô. Dòng 3: mũi, khí quản, phổi, cơ quan. Dòng 4: hồng cầu, tế bào.',
    'Thu’s table. Row 1: heart, organ. Row 2: thin onion skin, tissue. Row 3: nose, trachea and lungs, organ. Row 4: red blood cell, cell.');

  /* Vi khuẩn trong vùng nhìn: hình cầu 5 (dính chuỗi) + 3 rời, 3 hình que, 2 hình xoắn. */
  FIG.shapes = (function () {
    var s = '', i;
    for (i = 0; i < 5; i++) s += dot(58 + i * 26, 60 + i * 5, 13, '#fca5a5', '#991b1b', ' data-shape="ball"');
    [[330, 60], [212, 168], [66, 170]].forEach(function (p) { s += dot(p[0], p[1], 13, '#fca5a5', '#991b1b', ' data-shape="ball"'); });
    [[222, 34], [270, 116], [112, 184]].forEach(function (p) { s += '<rect data-shape="rod" x="' + p[0] + '" y="' + p[1] + '" width="62" height="22" rx="11" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>'; });
    [[60, 122], [284, 184]].forEach(function (p) { s += path('M' + p[0] + ' ' + p[1] + ' q9 -20 18 0 t18 0 t18 0 t18 0', 'none', '#15803d', 6, ' data-shape="spiral" stroke-linecap="round"'); });
    return fig(224, s, 'Vùng nhìn có các vi khuẩn: năm hạt tròn dính thành một chuỗi, ba hạt tròn nằm rời, ba que ngắn và hai sợi xoắn.',
      'A view of bacteria: five round grains joined in a chain, three separate round grains, three short rods and two spiral threads.');
  })();

  FIG.phage = fig(270,
    path('M130 24 L174 48 L174 96 L130 120 L86 96 L86 48 Z', '#ddd6fe', INK, 3, ' data-part="head"') + path('M130 24 L130 72 L174 96 M130 72 L86 96', 'none', LINE, 2) + box(119, 120, 22, 86, '#bae6fd', INK, 2, ' data-part="tail"') +
      [134, 148, 162, 176, 190].map(function (y) { return ln(119, y, 141, y, INK, 2); }).join('') + path('M119 206 L92 184 L66 246 M141 206 L168 184 L194 246 M126 206 L112 246 M134 206 L148 246', 'none', INK, 3) +
      ln(176, 72, 220, 72, INK, 2) + sw(228, 79, 'Phần đầu', 'Head', 'start') + ln(143, 163, 220, 163, INK, 2) + sw(228, 170, 'Phần đuôi', 'Tail', 'start'),
    'Một hạt virus có phần đầu là khối nhiều mặt, nối với phần đuôi dài hình ống, cuối đuôi có mấy sợi chân mảnh.',
    'A virus particle with a many-sided head joined to a long tube-shaped tail, with a few thin fibres at the end of the tail.');

  /* 140 đơn vị vẽ cho 1 µm: vi khuẩn 2 µm = 280, virus 0,1 µm = 14. */
  FIG.scale = fig(222,
    '<rect data-part="bacterium" x="60" y="60" width="280" height="84" rx="42" fill="#bbf7d0" stroke="#15803d" stroke-width="2" data-mid="cell"/>' + ln(60, 46, 340, 46, INK, 2.5) + ln(60, 38, 60, 54, INK, 2.5) + ln(340, 38, 340, 54, INK, 2.5) + tx(200, 36, '2 µm') + sw(200, 109, 'Vi khuẩn', 'Bacterium') +
      '<circle data-part="virus" cx="80" cy="182" r="7" fill="#c4b5fd"/>' + num(100, 189, '0,1 µm', 'start') + tx(186, 189, 'Virus', 'start'),
    'Vẽ cùng tỉ lệ: một vi khuẩn hình que dài 2 µm và một virus hình tròn rộng 0,1 µm.', 'Drawn to the same scale: a rod-shaped bacterium 2 µm long and a round virus 0.1 µm wide.');

  FIG.causes = fig(238, table([14, 74, 218, 386], [['Dòng', 'Row'], ['Bệnh', 'Disease'], ['Do', 'Caused by']],
    [['1', ['Lao', 'TB'], ['vi khuẩn', 'bacteria']], ['2', ['Sốt xuất huyết', 'Dengue fever'], ['vi khuẩn', 'bacteria']], ['3', ['Cúm', 'Flu'], ['virus', 'a virus']], ['4', ['Sốt rét', 'Malaria'], ['nguyên sinh vật', 'a protist']]]),
    'Bảng của Quyên. Dòng 1: lao do vi khuẩn. Dòng 2: sốt xuất huyết do vi khuẩn. Dòng 3: cúm do virus. Dòng 4: sốt rét do nguyên sinh vật.',
    'Quyen’s table. Row 1: TB, bacteria. Row 2: dengue fever, bacteria. Row 3: flu, a virus. Row 4: malaria, a protist.');

  /* Tế bào bảo vệ sau hai lần gặp mầm bệnh: 22 đơn vị cho 1 ngày, 22 đơn vị cho 1 mức. */
  FIG.defence = (function () {
    var X = function (t) { return 40 + t * 23; }, Y = function (v) { return 236 - v * 21; }, P = function (l) { return l.map(function (p) { return [X(p[0]), Y(p[1])]; }); }, s = t2(14, 32, 'Số tế bào bảo vệ', 'Number of defence cells', 'start'), t;
    for (t = 0; t <= 14; t += 2) s += ln(X(t), 236, X(t), 242, INK, 2) + tx(X(t), 262, String(t));
    return fig(322, s + axes(40, 236, 386, 66) + poly(P([[0, 0], [4, 0.4], [8, 1.8], [10, 2.2], [14, 1.4]]), '#64748b', 'first') + poly(P([[0, 0.4], [2, 3], [4, 6.4], [6, 7], [10, 5], [14, 3.6]]), '#dc2626', 'second') +
      t2(320, 84, 'Lần 2', '2nd time') + t2(204, 158, 'Lần 1', '1st time') + t2(210, 288, 'Số ngày sau khi gặp', 'Days after meeting it'),
      'Đồ thị số tế bào bảo vệ theo ngày, vẽ minh hoạ. Đường lần 1 lên chậm, cao nhất ở ngày 10 và vẫn thấp. Đường lần 2 lên tới đỉnh ở ngày 6, đỉnh cao gấp hơn ba lần đường kia.',
      'Graph of the number of defence cells by day, for illustration. The 1st-time line rises slowly, peaks on day 10 and stays low. The 2nd-time line peaks on day 6, more than three times as high as the other.');
  })();

  FIG.malaria = (function () {
    var s = t2(14, 32, 'Số ca sốt rét', 'Malaria cases', 'start') + ln(40, 256, 370, 256, INK, 2.5);
    [[1, 60], [2, 25], [3, 10]].forEach(function (b, i) { s += bar(70 + i * 104, 256, 60, b[1] * 2.8, '#fca5a5', String(b[0])) + tx(100 + i * 104, 248 - b[1] * 2.8, String(b[1])) + t2(100 + i * 104, 280, 'Năm ' + b[0], 'Year ' + b[0]); });
    return fig(316, s, 'Biểu đồ số ca sốt rét ở một xã: năm 1 có 60 ca, năm 2 có 25 ca, năm 3 có 10 ca.', 'Bar chart of malaria cases in a village: 60 in year 1, 25 in year 2, 10 in year 3.');
  })();

  /* A nấm rơm, B nấm men, C mốc bánh mì. */
  FIG.fungi = (function () {
    var s = path('M58 112 L54 172 Q72 182 90 172 L86 112 Z', '#fef3c7', INK) + path('M20 114 Q26 44 72 44 Q118 44 124 114 Q72 128 20 114 Z', '#a8a29e', INK) + tx(72, 212, 'A');
    [[180, 84, 22, 17], [222, 110, 24, 18], [176, 138, 22, 17]].forEach(function (c) { s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>' + dot(c[0], c[1], 5, '#a78bfa', '#5b21b6'); });
    s += '<ellipse cx="248" cy="94" rx="9" ry="7" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>' + tx(200, 212, 'B') + path('M280 170 Q328 150 384 172 M300 163 L300 80 M330 160 L330 62 M360 164 L360 88', 'none', SOFT, 3);
    [[300, 74], [330, 56], [360, 82]].forEach(function (c) { s += dot(c[0], c[1], 12, '#334155', INK); });
    return fig(230, s + tx(330, 212, 'C'), 'Ba loại nấm, mỗi hình phóng to khác nhau. A: cây nấm có mũ và cuống. B: vài tế bào tròn rời nhau, có một chồi nhỏ. C: các sợi mảnh, ngọn sợi có túi tròn sẫm màu.',
      'Three fungi, each enlarged differently. A: a mushroom with a cap and stem. B: a few separate round cells, one with a small bud. C: thin threads with dark round cases at their tips.');
  })();

  FIG.bread = fig(196, table([14, 82, 172, 272, 386], [['Lát', 'Slice'], ['Bánh', 'Bread'], ['Để ở', 'Kept in'], ['Có mốc', 'Mould']],
    [['1', ['ẩm', 'damp'], ['tủ lạnh', 'fridge'], ['ngày 12', 'day 12']], ['2', ['ẩm', 'damp'], ['bàn', 'table'], ['ngày 3', 'day 3']], ['3', ['khô', 'dry'], ['bàn', 'table'], ['ngày 10', 'day 10']]]),
    'Bảng ba lát bánh. Lát 1: ẩm, để tủ lạnh, ngày 12 có mốc. Lát 2: ẩm, để trên bàn, ngày 3 có mốc. Lát 3: khô, để trên bàn, ngày 10 có mốc.',
    'Table of three slices. Slice 1: damp, in the fridge, mould on day 12. Slice 2: damp, on the table, mould on day 3. Slice 3: dry, on the table, mould on day 10.');

  /* Bốn nhiệt kế, 3 đơn vị vẽ cho 1 °C, vạch nhỏ 2 °C. */
  FIG.thermo = (function () {
    var Y = function (t) { return 230 - (t - 20) * 3; }, s = tx(28, 34, '°C') + sw(12, 284, 'Thùng', 'Box', 'start'), t;
    for (t = 20; t <= 80; t += 10) s += ln(50, Y(t), 386, Y(t), '#cbd5e1', 1.5) + tx(44, Y(t) + 7, String(t), 'end');
    [72, 28, 56, 42].forEach(function (v, i) {
      var x = 92 + i * 80, k;
      s += box(x - 9, 40, 18, 196, '#ffffff', INK, 9) + '<rect data-temp="' + (i + 1) + '" x="' + (x - 4) + '" y="' + Y(v) + '" width="8" height="' + (240 - Y(v)) + '" fill="#dc2626"/>' + dot(x, 244, 13, '#dc2626', INK);
      for (k = 20; k <= 80; k += 2) s += ln(x + 10, Y(k), x + (k % 10 ? 16 : 24), Y(k), INK, k % 10 ? 1 : 2);
      s += tx(x, 284, String(i + 1));
    });
    return fig(304, s, 'Bốn nhiệt kế trong bốn thùng ủ, mỗi vạch nhỏ là 2 °C. Thùng 1 chỉ 72 °C, thùng 2 chỉ 28 °C, thùng 3 chỉ 56 °C, thùng 4 chỉ 42 °C.',
      'Four thermometers in four boxes; each small mark is 2 °C. Box 1 reads 72 °C, box 2 reads 28 °C, box 3 reads 56 °C, box 4 reads 42 °C.');
  })();

  FIG.mouldNote = fig(262, note([['1. Để bánh mốc trong hộp kín', '1. Keep the bread in a closed box'], ['2. Soi kính lúp qua nắp trong', '2. Use a lens through the clear lid'], ['3. Vẽ lại các sợi mốc', '3. Draw the mould threads'], ['4. Mở hộp, lau mốc để dùng lại', '4. Open, wipe and reuse the box']]),
    'Phiếu bốn việc. 1: để bánh mốc trong hộp kín. 2: soi kính lúp qua nắp trong. 3: vẽ lại các sợi mốc. 4: mở hộp, lau mốc để dùng lại.',
    'A sheet with four jobs. 1: keep the mouldy bread in a closed box. 2: use a lens through the clear lid. 3: draw the mould threads. 4: open the box, wipe off the mould and reuse the box.');

  FIG.plants = fig(238, table([14, 76, 200, 386], [['Cây', 'Plant'], ['Mạch dẫn', 'Vessels'], ['Sinh sản bằng', 'Reproduces by']],
    [['1', ['có', 'yes'], ['hạt trong quả', 'seeds in fruit']], ['2', ['không', 'no'], ['bào tử', 'spores']], ['3', ['có', 'yes'], ['bào tử', 'spores']], ['4', ['có', 'yes'], ['hạt trên nón', 'seeds on cones']]]),
    'Bảng bốn cây. Cây 1: có mạch dẫn, hạt trong quả. Cây 2: không có mạch dẫn, bào tử. Cây 3: có mạch dẫn, bào tử. Cây 4: có mạch dẫn, hạt trên nón.',
    'Table of four plants. Plant 1: vessels, seeds in fruit. Plant 2: no vessels, spores. Plant 3: vessels, spores. Plant 4: vessels, seeds on cones.');

  /* Hai khay dốc như nhau và hai cốc nước hứng được; không vẽ cốc nào của khay nào. */
  FIG.trays = (function () {
    var tray = function (x, part) { return path('M' + x + ' 50 L' + x + ' 128 L' + (x + 166) + ' 128 L' + (x + 166) + ' 100 Z', '#b45309', INK, 3, ' data-part="' + part + '"'); }, s = tray(20, 'grass') + tray(214, 'bare'), i, x, y;
    for (i = 0; i < 12; i++) { x = 28 + i * 13; y = 50 + (x - 20) * 50 / 166; s += path('M' + x + ' ' + r1(y) + ' l-4 -20 M' + x + ' ' + r1(y) + ' l0 -24 M' + x + ' ' + r1(y) + ' l5 -19', 'none', '#16a34a', 3); }
    s += t2(103, 152, 'Khay có cỏ', 'Grass tray') + t2(297, 152, 'Khay đất trống', 'Bare soil tray');
    [[80, 'P', '#92400e'], [262, 'Q', '#e0f2fe']].forEach(function (c) { s += '<rect data-cup="' + c[1] + '" x="' + (c[0] - 30) + '" y="216" width="60" height="56" fill="' + c[2] + '"/>' + path('M' + (c[0] - 32) + ' 198 L' + (c[0] - 32) + ' 274 L' + (c[0] + 32) + ' 274 L' + (c[0] + 32) + ' 198', 'none', INK, 3) + t2(c[0] + 42, 232, 'Cốc ' + c[1], 'Cup ' + c[1], 'start'); });
    return fig(292, s, 'Phía trên là hai khay đất dốc như nhau, một khay trồng cỏ, một khay đất trống. Phía dưới là hai cốc nước hứng được: cốc P nước nâu đục, cốc Q nước gần trong.',
      'Above: two soil trays with the same slope, one planted with grass, one with bare soil. Below: two cups of collected water: cup P is muddy brown, cup Q is almost clear.');
  })();

  FIG.pollen = (function () {
    var s = t2(14, 32, 'Số quả đậu được', 'Fruits formed', 'start') + ln(40, 246, 370, 246, INK, 2.5);
    [['net', 5, 'Có bọc lưới', 'With net'], ['open', 24, 'Không bọc', 'No net']].forEach(function (b, i) { s += bar(86 + i * 150, 246, 76, b[1] * 6.5, '#fdba74', b[0]) + tx(124 + i * 150, 238 - b[1] * 6.5, String(b[1])) + t2(124 + i * 150, 270, b[2], b[3]); });
    return fig(306, s, 'Biểu đồ số quả: cành có bọc lưới được 5 quả, cành không bọc được 24 quả.', 'Bar chart of fruits: 5 on the branch with a net, 24 on the branch without a net.');
  })();

  FIG.pondYears = fig(238, table([14, 160, 272, 386], [['Loài cá', 'Fish'], ['Năm 1', 'Year 1'], ['Năm 2', 'Year 2']],
    [[['Cá rô', 'Perch'], '20', '70'], [['Cá chép', 'Carp'], '10', '0'], [['Cá trê', 'Catfish'], '5', '0'], [['Cá quả', 'Snakehead'], '3', '4']]),
    'Bảng số cá đếm được trong ao. Cá rô: năm 1 có 20, năm 2 có 70. Cá chép: 10 và 0. Cá trê: 5 và 0. Cá quả: 3 và 4.', 'Table of fish counted in a pond. Perch: 20 in year 1, 70 in year 2. Carp: 10 and 0. Catfish: 5 and 0. Snakehead: 3 and 4.');

  FIG.places = fig(196, table([14, 74, 176, 276, 386], [['Nơi', 'Place'], ['Nhiệt độ', 'Temp.'], ['Mưa', 'Rain'], ['Loài cây', 'Plants']],
    [['X', '28 °C', '5 cm', '40'], ['Y', '−12 °C', '60 cm', '35'], ['Z', '27 °C', '240 cm', '900']]),
    'Bảng ba nơi, nhiệt độ trung bình và lượng mưa cả năm. X: 28 °C, mưa 5 cm, 40 loài cây. Y: âm 12 °C, mưa 60 cm, 35 loài cây. Z: 27 °C, mưa 240 cm, 900 loài cây.',
    'Table of three places, with average temperature and yearly rain. X: 28 °C, 5 cm of rain, 40 plant species. Y: minus 12 °C, 60 cm, 35 species. Z: 27 °C, 240 cm, 900 species.');

  /* Đàn chim sáu năm: 52 đơn vị cho 1 năm, 3,6 đơn vị cho 1 con; khu bảo tồn lập cuối năm 3. */
  FIG.birds = (function () {
    var X = function (t) { return 72 + (t - 1) * 56; }, Y = function (v) { return 246 - v * 3.4; }, D = [40, 28, 16, 18, 25, 34], s = t2(14, 32, 'Số chim', 'Birds', 'start');
    [0, 10, 20, 30, 40].forEach(function (v) { s += ln(50, Y(v), 372, Y(v), '#cbd5e1', 1.5) + tx(44, Y(v) + 7, String(v), 'end'); });
    D.forEach(function (v, i) { s += tx(X(i + 1), 272, String(i + 1)); });
    s += ln(X(3.5), 246, X(3.5), 72, '#15803d', 2.5, ' stroke-dasharray="6 5" data-part="reserve"') + t2(X(3.5), 32, 'Lập khu bảo tồn', 'Reserve set up') + axes(50, 246, 386, 74) + poly(D.map(function (v, i) { return [X(i + 1), Y(v)]; }), '#2563eb', 'birds');
    D.forEach(function (v, i) { s += dot(X(i + 1), Y(v), 5, '#2563eb', INK); });
    return fig(330, s + t2(212, 296, 'Năm', 'Year'), 'Đồ thị số chim trong sáu năm: 40, 28, 16, 18, 25, 34 con. Khu bảo tồn lập vào cuối năm 3.', 'Graph of the number of birds over six years: 40, 28, 16, 18, 25, 34. A reserve was set up at the end of year 3.');
  })();

  /* Bốn mẫu: A dương xỉ, B quả đậu mở, C nón thông, D rêu. */
  FIG.samples = (function () {
    var s = '', i, F = [[12, 12, 'A'], [204, 12, 'B'], [12, 156, 'C'], [204, 156, 'D']];
    F.forEach(function (f) { s += '<rect data-sample="' + f[2] + '" x="' + f[0] + '" y="' + f[1] + '" width="184" height="136" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + tx(f[0] + 20, f[1] + 28, f[2]); });
    s += ln(104, 30, 104, 140, '#166534', 4);
    for (i = 0; i < 5; i++) [-1, 1].forEach(function (d) { var w = 13 + i * 5.5, cx = 104 + d * (w + 1), cy = 46 + i * 19; s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="8" fill="#86efac" stroke="#166534" stroke-width="2"/>'; for (var k = -1; k < 2; k++) s += '<circle data-part="spot" cx="' + r1(cx + k * w / 2) + '" cy="' + cy + '" r="3" fill="#78350f"/>'; });
    s += path('M222 92 Q296 30 372 84 Q300 138 222 92 Z', '#bbf7d0', '#166534', 4) + [258, 290, 322].map(function (x) { return dot(x, 86, 11, '#fde68a', '#854d0e', ' data-part="pod-seed"'); }).join('') + path('M372 84 L382 70', 'none', '#166534', 4);
    s += path('M104 172 Q150 214 126 272 L82 272 Q58 214 104 172 Z', '#d6a56b', '#78350f', 3);
    [[104, 200], [88, 222], [120, 222], [104, 244], [82, 252], [126, 252]].forEach(function (p) { s += path('M' + (p[0] - 15) + ' ' + p[1] + ' Q' + p[0] + ' ' + (p[1] + 20) + ' ' + (p[0] + 15) + ' ' + p[1], '#b97a3c', '#78350f', 2) + '<ellipse data-part="cone-seed" cx="' + p[0] + '" cy="' + (p[1] + 2) + '" rx="5" ry="4" fill="#fef3c7" stroke="#451a03" stroke-width="1.5"/>'; });
    [262, 298, 334].forEach(function (x, k) { var y = 206 + (k % 2) * 8; s += ln(x, 266, x, y, '#15803d', 4) + '<ellipse cx="' + (x + 4) + '" cy="' + (y - 7) + '" rx="7" ry="10" fill="#a16207" stroke="#451a03" stroke-width="2"/>' + path('M' + x + ' 262 l-13 -10 M' + x + ' 262 l13 -10 M' + x + ' 246 l-12 -10 M' + x + ' 246 l12 -10 M' + x + ' 266 l-7 16 M' + x + ' 266 l1 18 M' + x + ' 266 l8 15', 'none', '#22c55e', 3); });
    return fig(304, s, 'Bốn mẫu. A: chiếc lá xẻ nhỏ có nhiều đốm nâu. B: một vỏ xanh đã tách ra, bên trong có ba hạt. C: một khối nhiều vảy gỗ, hạt nằm lộ trên vảy. D: ba cây nhỏ xíu có túi ở ngọn và sợi ngắn ở gốc.',
      'Four samples. A: a finely divided leaf with many brown spots. B: an opened green case with three seeds inside. C: a cluster of woody scales with seeds lying on them. D: three tiny plants with a case on top and short threads at the base.');
  })();

  FIG.notebook = fig(238, table([14, 74, 386], [['Con', 'No.'], ['Dấu hiệu ghi trong sổ', 'Signs in the notebook']],
    [['1', ['tám chân, chân nhiều đốt', '8 legs with many joints']], ['2', ['thân mềm, vỏ xoắn', 'soft body, coiled shell']], ['3', ['thân nhiều đốt, không chân', 'ringed body, no legs']], ['4', ['bốn chân, da trơn ẩm', '4 legs, smooth moist skin']]]),
    'Sổ ghi bốn con vật. Con 1: tám chân, chân nhiều đốt. Con 2: thân mềm, vỏ xoắn. Con 3: thân nhiều đốt, không chân. Con 4: bốn chân, da trơn ẩm.',
    'Notebook with four animals. 1: eight legs with many joints. 2: soft body, coiled shell. 3: ringed body, no legs. 4: four legs, smooth moist skin.');

  FIG.count = fig(154, table([14, 68, 180, 280, 386], [['Lần', 'Visit'], ['Nơi đếm', 'Place'], ['Trong', 'Time'], ['Số bướm', 'Count']],
    [['1', ['vườn hoa', 'garden'], ['10 phút', '10 min'], '9'], ['2', ['vườn hoa', 'garden'], '...', '14']]),
    'Sổ đếm bướm. Lần 1: vườn hoa, trong 10 phút, 9 con. Lần 2: vườn hoa, ô thời gian để trống, 14 con.', 'Butterfly count. Visit 1: garden, 10 minutes, 9 butterflies. Visit 2: garden, time left blank, 14 butterflies.');

  /* ---------- câu hỏi ---------- */
  KL.sinh6OnTapDrills = [
    { id: 'sinh6-ot-te-bao', title: { vi: 'Sinh học 6 · Tế bào lớn lên và phân chia', en: 'Biology 6 · Cells, growth and division' }, goal: GOAL,
      levels: [
        lv('b6-cl-size', 'Kích thước tế bào', 'Cell sizes'),
        lv('b6-cl-parts', 'Các thành phần chính của tế bào', 'Main parts of a cell'),
        lv('b6-cl-plant-animal', 'Tế bào thực vật và tế bào động vật', 'Plant and animal cells'),
        lv('b6-cd-process', 'Tế bào lớn lên và phân chia', 'How cells grow and divide'),
        lv('b6-cd-math', 'Tính số tế bào', 'Counting cells'),
        lv('b6-cd-meaning', 'Tế bào phân chia để làm gì', 'Why cells divide')],
      questions: [
        q('b6-cl-size-de1', 'compute', 'b6-cells', 2,
          'Hình vẽ bốn tế bào cùng tỉ lệ với thước (giả sử). Tế bào nào dài 50 µm?', 'The picture shows four cells drawn to the same scale as the bar (made-up sizes). Which cell is 50 µm long?',
          [
            o('Tế bào C', 'Cell C', 'Thước dài 100 µm, tế bào này dài bằng nửa thước.', 'The bar is 100 µm and this cell is half as long.'),
            o('Tế bào A', 'Cell A', 'Tế bào này dài hơn nửa thước. Nửa thước là bao nhiêu µm?', 'This cell is longer than half the bar. How many µm is half the bar?'), // lỗi: ước lượng bằng mắt, không so với thước
            o('Tế bào B', 'Cell B', 'Tế bào này chỉ bằng một phần tư thước. Con chia 100 µm cho 4 rồi so lại.', 'This cell is only a quarter of the bar. Divide 100 µm by 4 and compare.'), // lỗi: lấy nửa của nửa
            o('Tế bào D', 'Cell D', 'Tế bào này dài bằng cả thước. Con đọc lại số ghi trên thước.', 'This cell is as long as the whole bar. Read the number on the bar again.')], // lỗi: không đọc số trên thước
          'Muốn biết cỡ thật, con so vật với thước vẽ cùng tỉ lệ: 100 : 2 = 50 (µm).', 'To find the real size, compare the object with a bar drawn to the same scale: 100 ÷ 2 = 50 (µm).', FIG.sizes),
        q('b6-cl-size-de2', 'real-world', 'b6-cells', 1,
          'Mắt thường thấy được vật từ khoảng 0,1 mm trở lên (1 mm = 1 000 µm). Theo bảng (giả sử), bao nhiêu mẫu đủ to để thấy bằng mắt thường?', 'The naked eye can see things from about 0.1 mm upwards (1 mm = 1 000 µm). In the table (made-up sizes), how many samples are big enough to see with the naked eye?',
          [
            o('2 mẫu', '2 samples', '0,1 mm là 100 µm. Mẫu Q và mẫu S lớn hơn mức này.', '0.1 mm is 100 µm. Samples Q and S are bigger than that.'),
            o('0 mẫu', '0 samples', 'Cách này coi 0,1 mm như 1 000 µm. Con đổi lại 0,1 mm nhé.', 'This treats 0.1 mm as 1 000 µm. Convert 0.1 mm again.'), // lỗi: lấy 1 mm làm ngưỡng
            o('3 mẫu', '3 samples', 'Cách này tính cả mẫu R. Con so 90 µm với ngưỡng đã đổi ra µm.', 'This counts sample R too. Compare 90 µm with the limit in µm.'), // lỗi: làm tròn 90 thành 100
            o('4 mẫu', '4 samples', 'Cách này lấy ngưỡng quá nhỏ. Con đổi 0,1 mm ra µm rồi so từng mẫu.', 'This uses a limit that is too small. Convert 0.1 mm to µm, then check each sample.')], // lỗi: đổi 0,1 mm = 10 µm
          'Đổi về cùng đơn vị rồi mới so: 0,1 mm = 100 µm. Mẫu nhỏ hơn thì cần kính lúp hoặc kính hiển vi.', 'Use the same unit before comparing: 0.1 mm = 100 µm. Smaller samples need a magnifying glass or a microscope.', FIG.eye),
        q('b6-cl-parts-de1', 'what-if', 'b6-cells', 3,
          'Giả sử màng của một tế bào vẫn nguyên vẹn nhưng không cho chất nào đi qua nữa. Tế bào đó sẽ gặp chuyện gì?', 'Suppose the membrane of a cell stays whole but no longer lets anything through. What will happen to the cell?',
          [
            o('Thiếu chất dinh dưỡng, ứ chất thải', 'It lacks nutrients and waste builds up', 'Chất cần dùng không vào được, chất thải cũng không ra được.', 'What it needs cannot get in, and waste cannot get out.'),
            o('Tế bào chất chảy hết ra bên ngoài', 'All its cytoplasm leaks out', 'Chuyện này xảy ra khi màng bị rách. Ở đây màng có rách không?', 'That happens when the membrane tears. Is it torn here?'), // lỗi: nhầm với màng rách
            o('Vẫn sống khoẻ vì nhân lo mọi việc', 'It stays healthy because the nucleus does it all', 'Nhân điều khiển hoạt động, nhưng tế bào lấy chất dinh dưỡng từ đâu?', 'The nucleus controls the cell, but where do its nutrients come from?'), // lỗi: chỉ cần nhân
            o('Mất hết vật chất di truyền ở trong nhân', 'It loses all the genetic material in its nucleus', 'Vật chất di truyền nằm trong nhân. Màng không cho chất đi qua thì nó có thoát ra được không?', 'Genetic material sits in the nucleus. Can it get out if nothing passes through the membrane?')], // lỗi: gán sai việc cho màng
          'Màng tế bào vừa bao bọc tế bào chất, vừa cho các chất đi vào và đi ra. Thiếu việc thứ hai, tế bào cũng không sống được lâu.', 'The cell membrane both wraps the cytoplasm and lets substances in and out. Without the second job, the cell cannot live long.'),
        q('b6-cl-parts-de2', 'find-error', 'b6-cells', 0,
          'Tiến soi một tế bào, thấy có màng, tế bào chất và thành tế bào, rồi viết: “Đây là tế bào nhân thực.” Tiến cần xem thêm điều gì mới biết chắc?', 'Tien looks at a cell, sees a membrane, cytoplasm and a cell wall, and writes, “This is a eukaryotic cell.” What else must Tien check to be sure?',
          [
            o('Vật chất di truyền có màng bao hay không', 'Whether a membrane surrounds the genetic material', 'Có màng nhân là nhân thực, chưa có màng nhân là nhân sơ.', 'With a nuclear membrane it is eukaryotic; without one it is prokaryotic.'),
            o('Thành tế bào của nó dày hay mỏng', 'Whether its cell wall is thick or thin', 'Nhiều vi khuẩn cũng có thành tế bào. Độ dày có tách được hai loại không?', 'Many bacteria have cell walls too. Does thickness separate the two kinds?'), // lỗi: dựa vào thành tế bào
            o('Màng tế bào có bọc kín xung quanh không', 'Whether the cell membrane goes all the way round', 'Tế bào nào cũng có màng bọc kín. Con tìm điểm khác nhau giữa hai loại.', 'Every cell is wrapped in a membrane. Look for what differs between the two kinds.'), // lỗi: chọn điểm chung
            o('Tế bào ấy có hình que hay hình hộp', 'Whether the cell is shaped like a rod or a box', 'Hình dạng thay đổi theo từng loài. Con nhớ lại chữ “nhân” trong hai cái tên.', 'Shape changes from species to species. Think about the “nucleus” idea behind the two names.')], // lỗi: dựa vào hình dạng
          'Thành tế bào có ở thực vật và cả nhiều vi khuẩn, nên chưa đủ để kết luận. Dấu hiệu phân biệt nằm ở màng nhân.', 'Plants and many bacteria both have cell walls, so that is not enough. The telling sign is the nuclear membrane.'),
        q('b6-cl-plant-animal-de1', 'explain', 'b6-cells', 1,
          'Ba mẫu trong bảng là tế bào cơ của thỏ, tế bào rễ lúa và tế bào lá lúa, nhưng chưa xếp đúng thứ tự. Mẫu 1, 2, 3 lần lượt là gì?', 'The three samples are a rabbit muscle cell, a rice root cell and a rice leaf cell, in mixed order. What are samples 1, 2 and 3?',
          [
            o('Rễ lúa, cơ thỏ, lá lúa', 'Rice root, rabbit muscle, rice leaf', 'Có thành là tế bào cây; trong hai tế bào cây, chỉ tế bào lá có lục lạp.', 'A wall means a plant cell; of the two plant cells, only the leaf cell has chloroplasts.'),
            o('Lá lúa, cơ thỏ, rễ lúa', 'Rice leaf, rabbit muscle, rice root', 'Con xem lại cột lục lạp. Phần nào của cây lúa nhận được ánh sáng?', 'Check the chloroplast column again. Which part of the rice plant gets light?'), // lỗi: đảo lá và rễ
            o('Cơ thỏ, rễ lúa, lá lúa', 'Rabbit muscle, rice root, rice leaf', 'Con xem lại cột thành tế bào. Tế bào động vật có lớp này không?', 'Check the wall column again. Do animal cells have this layer?'), // lỗi: thiếu lục lạp nghĩ là động vật
            o('Rễ lúa, lá lúa, cơ thỏ', 'Rice root, rice leaf, rabbit muscle', 'Mẫu cuối có lục lạp. Tế bào của con vật có lục lạp không?', 'The last sample has chloroplasts. Do animal cells have them?')], // lỗi: gán lục lạp cho động vật
          'Con hỏi hai câu: có thành tế bào không, rồi có lục lạp không. Rễ nằm trong đất tối nên không có lục lạp.', 'Ask two questions: is there a wall, then are there chloroplasts? Roots are in dark soil, so they have none.', FIG.cellTable),
        q('b6-cl-plant-animal-de2', 'find-error', 'b6-cells', 3,
          'Khôi ghi tên cho các số trên hình tế bào lá: 1 thành tế bào, 2 màng tế bào, 3 nhân, 4 không bào lớn, 5 lục lạp. Khôi ghi nhầm hai số nào?', 'Khoi names the numbers on this leaf cell: 1 cell wall, 2 cell membrane, 3 nucleus, 4 large vacuole, 5 chloroplast. Which two numbers did Khoi mix up?',
          [
            o('Số 4 và số 5', 'Numbers 4 and 5', 'Hạt nhỏ màu xanh lục là lục lạp, túi lớn ở giữa là không bào.', 'The small green grain is a chloroplast; the big sac in the middle is the vacuole.'),
            o('Số 1 và số 2', 'Numbers 1 and 2', 'Lớp dày ở ngoài cùng làm việc gì? Khôi ghi hai lớp này theo thứ tự từ ngoài vào.', 'What does the thick outermost layer do? Khoi named these two from the outside in.'), // lỗi: nhầm thành với màng
            o('Số 2 và số 3', 'Numbers 2 and 3', 'Một phần là đường viền bao quanh, một phần là quả cầu bên trong. Hai tên này có hợp không?', 'One is an outline all around, one is a ball inside. Do the two names fit?'), // lỗi: nhầm màng với nhân
            o('Số 3 và số 4', 'Numbers 3 and 4', 'Quả cầu tím có viền riêng ghi là nhân có hợp không? Con xem kĩ từng số.', 'Does “nucleus” fit the purple ball with its own outline? Check each number closely.')], // lỗi: nhầm nhân với bào quan khác
          'Lục lạp nhỏ, có nhiều và màu xanh lục. Không bào của tế bào thực vật là một túi lớn chứa nước và chất dự trữ.', 'Chloroplasts are small, many and green. The vacuole of a plant cell is one big sac holding water and stored substances.', FIG.plantCell),
        q('b6-cd-process-de1', 'explain', 'b6-cell-division', 2,
          'Đồ thị ghi cỡ của một tế bào (giả sử). Khi nó phân chia, người ta đo tiếp một trong hai tế bào con. Tế bào phân chia lúc nào?', 'The graph shows the size of a cell (made-up data). When it divided, one of the two daughter cells was measured from then on. When did the cell divide?',
          [
            o('Lúc 5 giờ', 'At 5 hours', 'Cỡ đang lớn bỗng nhỏ hẳn lại, vì từ đó đo tế bào con.', 'The size suddenly drops, because from then on a daughter cell is measured.'),
            o('Lúc 0 giờ', 'At 0 hours', 'Lúc ấy tế bào mới bắt đầu lớn. Con tìm chỗ đồ thị tụt xuống.', 'The cell was only starting to grow. Look for the place where the graph falls.'), // lỗi: nghĩ mới đo là đang chia
            o('Lúc 2 giờ', 'At 2 hours', 'Đoạn này đồ thị đi lên đều, tức là tế bào đang làm gì?', 'Here the graph rises steadily. What is the cell doing?'), // lỗi: nhầm lớn lên với phân chia
            o('Lúc 9 giờ', 'At 9 hours', 'Đó là lần đo cuối, tế bào vẫn đang to dần. Con nhìn đoạn giữa đồ thị.', 'That is the last measurement and the cell is still growing. Look at the middle of the graph.')], // lỗi: nghĩ hết đồ thị là chia
          'Tế bào lớn tới một cỡ nhất định rồi phân chia. Mỗi tế bào con nhỏ hơn tế bào mẹ, sau đó lại lớn dần.', 'A cell grows to a certain size and then divides. Each daughter cell is smaller than the parent, then grows again.', FIG.growth),
        q('b6-cd-process-de2', 'explain', 'b6-cell-division', 0,
          'Đếm trong hình, số nhân nhiều hơn số tế bào. Giải thích nào hợp lí nhất?', 'Count in the picture: there are more nuclei than cells. Which explanation makes the most sense?',
          [
            o('Có tế bào đang phân chia, nhân đã tách đôi', 'Some cells are dividing and the nucleus has split', 'Nhân chia trước nên có lúc một tế bào chứa hai nhân.', 'The nucleus divides first, so for a while one cell holds two nuclei.'),
            o('Có tế bào đã chết nên nhân vỡ làm hai', 'Some cells are dead and the nucleus broke in two', 'Hai nhân trong hình đều tròn và nguyên. Con nhớ lại phần nào chia trước.', 'Both nuclei in the picture are round and whole. Remember which part divides first.'), // lỗi: coi hai nhân là hỏng
            o('Tế bào chất đã chia xong, nhân thì chưa chia', 'The cytoplasm has divided but the nucleus has not', 'Nếu tế bào chất chia xong thì đã có hai tế bào riêng. Con xem lại thứ tự hai việc.', 'If the cytoplasm had divided there would be two separate cells. Check the order of the two steps.'), // lỗi: đảo thứ tự
            o('Có tế bào lấy thêm nhân của tế bào bên cạnh', 'Some cells took a nucleus from the cell next door', 'Nếu vậy thì tế bào bên cạnh phải mất nhân. Con có thấy tế bào nào không có nhân không?', 'Then the cell next door would have none. Can you see any cell without a nucleus?')], // lỗi: nghĩ nhân di chuyển giữa các tế bào
          'Khi phân chia, nhân chia trước thành hai nhân, rồi tế bào chất mới chia. Hai tế bào có hai nhân đang ở giữa hai việc đó.', 'In division the nucleus splits into two first, then the cytoplasm divides. The two cells with two nuclei are between those steps.', FIG.nuclei),
        q('b6-cd-math-de1', 'compute', 'b6-cell-division', 3,
          'Có 5 tế bào. Tế bào nào cũng phân chia, và phân chia 2 lần liên tiếp. Cuối cùng có bao nhiêu tế bào?', 'There are 5 cells. Every cell divides, 2 times in a row. How many cells are there in the end?',
          [
            o('20 tế bào', '20 cells', 'Lần một có 10, lần hai có 20.', 'After the first time there are 10, after the second 20.'),
            o('4 tế bào', '4 cells', 'Số này tính từ một tế bào ban đầu. Lúc đầu ở đây có mấy tế bào?', 'This starts from one cell. How many cells were there at the start here?'), // lỗi: quên số ban đầu
            o('9 tế bào', '9 cells', 'Cách này cộng 5 với 4. Mỗi tế bào ban đầu đều tạo ra bao nhiêu tế bào?', 'This adds 5 and 4. How many cells does each starting cell make?'), // lỗi: cộng thay vì nhân
            o('10 tế bào', '10 cells', 'Số này mới là sau một lần phân chia. Con làm tiếp một lần nữa.', 'This is after only one division. Do one more.')], // lỗi: chỉ tính một lần
          'Mỗi lần phân chia, số tế bào gấp đôi: 5 × 2 × 2 = 20.', 'Each division doubles the number of cells: 5 × 2 × 2 = 20.'),
        q('b6-cd-math-de2', 'compute', 'b6-cell-division', 2,
          'Từ 1 tế bào, cứ mỗi giờ mọi tế bào đều phân chia một lần (giả sử). Sau 6 giờ có 64 tế bào. Lúc nào có 32 tế bào?', 'Starting from 1 cell, every cell divides once each hour (suppose). After 6 hours there are 64 cells. When were there 32 cells?',
          [
            o('Sau 5 giờ', 'After 5 hours', '32 gấp đôi là 64, nên chỉ lùi lại một lần phân chia.', '32 doubled is 64, so go back just one division.'),
            o('Sau 3 giờ', 'After 3 hours', 'Cách này lấy nửa thời gian. Con viết dãy 1, 2, 4… rồi xem sau 3 giờ có bao nhiêu.', 'This takes half the time. Write 1, 2, 4… and see how many there are after 3 hours.'), // lỗi: nửa số tế bào là nửa thời gian
            o('Sau 4 giờ', 'After 4 hours', 'Cách này lùi lại hai lần phân chia. Mỗi lần lùi thì 64 giảm còn mấy phần?', 'This goes back two divisions. What does 64 become each time you go back once?'), // lỗi: lùi quá một lần
            o('Sau 7 giờ', 'After 7 hours', 'Càng về sau tế bào càng nhiều. 32 ít hơn 64 thì phải ở trước hay sau?', 'There are more cells as time goes on. 32 is less than 64, so is it earlier or later?')], // lỗi: đi nhầm chiều
          'Dãy số tế bào sau mỗi giờ: 1 → 2 → 4 → 8 → 16 → 32 → 64. Mỗi mũi tên là một giờ.', 'The number of cells hour by hour: 1 → 2 → 4 → 8 → 16 → 32 → 64. Each arrow is one hour.'),
        q('b6-cd-meaning-de1', 'real-world', 'b6-cell-division', 2,
          'Một con thằn lằn bị đứt đuôi. Một thời gian sau, nó có đuôi mới. Nhờ đâu mà đuôi mới dài ra?', 'A lizard lost its tail. Some time later it has a new one. How did the new tail grow?',
          [
            o('Tế bào phân chia rồi lớn lên', 'Cells divided and then grew', 'Có thêm nhiều tế bào mới thì phần đã mất mới được bù lại.', 'Many new cells are needed to replace the lost part.'),
            o('Vài tế bào to ra bằng cả cái đuôi', 'A few cells grew as big as a tail', 'Tế bào có to mãi được không? Con nhớ tới cỡ giới hạn của tế bào.', 'Can a cell keep growing forever? Think of its size limit.'), // lỗi: chỉ nhờ tế bào to ra
            o('Đoạn đuôi bị đứt tự nối lại', 'The broken piece joined back on', 'Đây là đuôi mới, đoạn cũ đã rời ra. Vật liệu mới từ đâu mà có?', 'This is a new tail; the old piece has gone. Where does the new material come from?'), // lỗi: nghĩ đuôi cũ dính lại
            o('Tế bào ở chân dồn sang làm đuôi', 'Cells moved over from the legs', 'Nếu vậy chân phải nhỏ đi. Con nghĩ cách làm số tế bào tăng lên.', 'Then the legs would shrink. Think of a way to get more cells.')], // lỗi: nghĩ tế bào chuyển chỗ
          'Tế bào sinh sản tạo ra tế bào mới để cơ thể lớn lên và thay phần bị mất, bị hỏng. Không phải con vật nào cũng mọc lại được phần đã mất.', 'Cells reproduce to make new cells, so the body can grow and replace lost or damaged parts. Not every animal can regrow a lost part.'),
        q('b6-cd-meaning-de2', 'explain', 'b6-cell-division', 0,
          'Bảng so một chiếc lá lúc non và lúc già (giả sử). Chiếc lá to lên nhờ đâu?', 'The table compares a leaf when young and when old (made-up data). How did the leaf get bigger?',
          [
            o('Nhờ cả số tế bào và cỡ tế bào đều tăng', 'Both the number and the size of its cells went up', 'Hai cột trong bảng đều tăng.', 'Both columns in the table go up.'),
            o('Chỉ nhờ tế bào to ra, số tế bào vẫn vậy', 'Its cells only got bigger; the number stayed the same', 'Con so 3 triệu với 48 triệu ở cột đầu.', 'Compare 3 million with 48 million in the first column.'), // lỗi: chỉ nhìn cỡ
            o('Chỉ nhờ thêm tế bào, cỡ tế bào vẫn vậy', 'It only got more cells; their size stayed the same', 'Con so 20 µm với 45 µm ở cột sau.', 'Compare 20 µm with 45 µm in the last column.'), // lỗi: chỉ nhìn số lượng
            o('Nhờ hút thêm nước, tế bào không thay đổi', 'It took in more water; the cells did not change', 'Bảng ghi hai thứ về tế bào. Chúng có đứng yên không?', 'The table gives two facts about the cells. Did they stay the same?')], // lỗi: bỏ qua bảng
          'Cơ thể đa bào lớn lên nhờ tế bào tăng cả số lượng và kích thước.', 'A multicellular body grows because its cells increase in both number and size.', FIG.leafGrow)
      ]
    },
    { id: 'sinh6-ot-co-the-phan-loai', title: { vi: 'Sinh học 6 · Kính hiển vi, cơ thể sống và phân loại', en: 'Biology 6 · Microscopes, organisms and classification' }, goal: GOAL,
      levels: [
        lv('b6-lc-slide', 'Làm tiêu bản, dùng kính hiển vi', 'Making slides and using a microscope'),
        lv('b6-lc-organisms', 'Nhận ra sinh vật khi soi kính', 'Recognising organisms under a microscope'),
        lv('b6-or-cells', 'Cơ thể đơn bào và đa bào', 'Single-celled and multicellular organisms'),
        lv('b6-or-levels', 'Các cấp độ tổ chức cơ thể', 'Levels of body organisation'),
        lv('b6-cf-ranks', 'Bậc phân loại và tên khoa học', 'Ranks and scientific names'),
        lv('b6-cf-kingdoms', 'Năm giới sinh vật', 'The five kingdoms'),
        lv('b6-cf-key', 'Khoá lưỡng phân', 'Dichotomous keys')],
      questions: [
        q('b6-lc-slide-de1', 'real-world', 'b6-lab-cells', 1,
          'Hình là vùng nhìn qua vật kính 10x. Con muốn xem kĩ đám tế bào này bằng vật kính 40x. Trước khi đổi vật kính, con làm gì?', 'This is the view through the 10x lens. You want a closer look at this patch of cells with the 40x lens. What do you do before changing lenses?',
          [
            o('Đưa đám tế bào vào giữa vùng nhìn', 'Move the patch to the middle of the view', 'Vật kính 40x chỉ thấy một vùng nhỏ ở giữa.', 'The 40x lens shows only a small area in the middle.'),
            o('Nhỏ thêm vài giọt nước lên lamen', 'Add a few drops of water on the coverslip', 'Nước thừa có thể làm ướt vật kính. Con nhìn xem đám tế bào đang ở chỗ nào.', 'Extra water may wet the lens. Look at where the patch is.'), // lỗi: thêm nước để dễ nhìn
            o('Nhấc lamen ra để thấy rõ hơn', 'Lift off the coverslip to see better', 'Bỏ lamen thì mẫu dễ xô lệch. Vùng nhìn của 40x rộng hơn hay hẹp hơn 10x?', 'Without the coverslip the sample may shift. Is the 40x view wider or narrower than 10x?'), // lỗi: bỏ lamen
            o('Không cần làm gì, cứ xoay sang 40x', 'Nothing, just turn to 40x', 'Đám tế bào đang ở sát mép. Vùng nhìn hẹp lại thì còn thấy chúng không?', 'The patch is near the edge. Will you still see it when the view gets narrower?')], // lỗi: đổi kính ngay
          'Con tìm mẫu bằng vật kính nhỏ, đưa mẫu vào giữa, rồi mới đổi sang vật kính lớn.', 'Find the sample with the low-power lens, bring it to the middle, then change to the high-power lens.', FIG.field),
        q('b6-lc-slide-de2', 'explain', 'b6-lab-cells', 2,
          'Bốn nhóm làm tiêu bản vảy hành như trong bảng. Tiêu bản của nhóm nào dễ thấy nhân nhất và ít bọt khí?', 'Four groups made onion slides as in the table. Whose slide will show the nuclei best and have few air bubbles?',
          [
            o('Nhóm 3', 'Group 3', 'Lớp mỏng cho ánh sáng qua, thuốc nhuộm làm rõ nhân, hạ nghiêng để không khí thoát ra.', 'A thin layer lets light through, the dye shows the nuclei, and a tilted coverslip lets air out.'),
            o('Nhóm 1', 'Group 1', 'Nhóm này nhuộm và hạ lamen tốt. Ánh sáng có dễ đi qua lớp hành của họ không?', 'They dyed it and lowered the coverslip well. Can light pass easily through their onion layer?'), // lỗi: bỏ qua độ dày
            o('Nhóm 2', 'Group 2', 'Lớp mỏng, hạ lamen đúng. Nhưng nhân nhạt màu thì cần thêm gì?', 'The layer is thin and the coverslip is right. But what do pale nuclei need?'), // lỗi: bỏ qua thuốc nhuộm
            o('Nhóm 4', 'Group 4', 'Lớp mỏng và có nhuộm. Lamen úp thẳng xuống thì không khí thoát đi đâu?', 'The layer is thin and dyed. Where can the air go when the coverslip drops flat?')], // lỗi: bỏ qua cách hạ lamen
          'Tiêu bản tốt cần đủ ba việc: lớp hành mỏng, có nhuộm và hạ lamen nghiêng từ một cạnh.', 'A good slide needs all three: a thin layer, dye, and a coverslip lowered from one edge.', FIG.slides),
        q('b6-lc-organisms-de1', 'explain', 'b6-lab-cells', 0,
          'Hà soi nước ao cùng thầy cô rồi vẽ lại một sinh vật như hình. Đó là sinh vật nào?', 'Ha looks at pond water with the teacher and draws the living thing in the picture. What is it?',
          [
            o('Trùng giày', 'Paramecium', 'Thân thuôn dài, quanh thân có nhiều lông ngắn.', 'It has a long rounded body with many short hairs all around.'),
            o('Trùng roi xanh', 'Euglena', 'Sinh vật này có một sợi dài và hạt màu xanh. Hình của Hà có những thứ đó không?', 'That one has one long thread and green grains. Does Ha’s drawing show them?'), // lỗi: nhầm lông với roi
            o('Trùng biến hình', 'Amoeba', 'Sinh vật này có thân thay đổi, chìa ra nhiều phía. Con nhìn lại mép thân trong hình.', 'That one keeps changing shape and reaches out in many directions. Look at the edge of the body again.'), // lỗi: không nhìn hình dáng thân
            o('Vi khuẩn', 'Bacterium', 'Con tìm trong thân sinh vật này xem có nhân không. Vi khuẩn thì sao?', 'See whether this living thing has a nucleus. What about bacteria?')], // lỗi: đơn bào nào cũng là vi khuẩn
          'Muốn gọi tên sinh vật dưới kính, con tìm dấu hiệu riêng: lông ngắn, sợi roi hay thân thay đổi hình dạng.', 'To name a living thing under the microscope, look for its own signs: short hairs, a long thread, or a body that changes shape.', FIG.pond),
        q('b6-lc-organisms-de2', 'find-error', 'b6-lab-cells', 3,
          'Hai sinh vật M và N cùng dài 0,3 mm (giả sử). Phong viết: “Cỡ bằng nhau và đều nhỏ, vậy cả hai là đơn bào.” Phong cần kiểm tra thêm điều gì?', 'Organisms M and N are both 0.3 mm long (suppose). Phong writes, “They are the same size and both tiny, so both are single-celled.” What should Phong check?',
          [
            o('Mỗi cơ thể gồm một hay nhiều tế bào', 'Whether each body has one cell or many', 'Đơn bào hay đa bào là nói về số tế bào của cơ thể.', 'Single-celled or multicellular is about the number of cells in the body.'),
            o('Con nào bơi nhanh hơn trong giọt nước', 'Which one swims faster in the drop', 'Tốc độ bơi có cho biết cơ thể có mấy tế bào không?', 'Does swimming speed tell you how many cells the body has?'), // lỗi: dựa vào cách di chuyển
            o('Chiều dài của chúng có đúng 0,3 mm không', 'Whether they really are 0.3 mm long', 'Đo lại chỉ cho biết kích cỡ. Có sinh vật nhỏ xíu mà vẫn nhiều tế bào.', 'Measuring again only gives the size. Some tiny living things still have many cells.'), // lỗi: dựa vào kích cỡ
            o('Thân của chúng trong suốt hay có màu', 'Whether their bodies are clear or coloured', 'Màu của thân không cho biết cơ thể được ghép từ bao nhiêu phần.', 'Body colour does not show how many units make up the body.')], // lỗi: dựa vào màu sắc
          'Kích cỡ chưa đủ để kết luận. Phong soi kĩ xem cơ thể là một tế bào hay nhiều tế bào ghép lại.', 'Size is not enough. Phong should look closely to see whether the body is one cell or many cells joined together.'),
        q('b6-or-cells-de1', 'compute', 'b6-organisms', 1,
          'Một hộp mẫu có 30 con trùng giày và 2 con kiến. Trong hộp có bao nhiêu cơ thể sống, trong đó bao nhiêu là đơn bào?', 'A sample box holds 30 paramecia and 2 ants. How many living organisms are there, and how many of them are single-celled?',
          [
            o('32 cơ thể, 30 đơn bào', '32 organisms, 30 single-celled', 'Mỗi trùng giày là một cơ thể một tế bào. Kiến là cơ thể đa bào.', 'Each paramecium is a one-celled organism. Ants are multicellular.'),
            o('32 cơ thể, 32 đơn bào', '32 organisms, 32 single-celled', 'Kiến nhỏ nhưng có chân, có mắt. Một tế bào có làm được cả con kiến không?', 'Ants are small but have legs and eyes. Could one cell make a whole ant?'), // lỗi: nhỏ thì đơn bào
            o('2 cơ thể, 0 đơn bào', '2 organisms, 0 single-celled', 'Trùng giày tự ăn, tự lớn, tự sinh sản. Vậy mỗi con có phải là một cơ thể không?', 'A paramecium feeds, grows and reproduces by itself. So is each one an organism?'), // lỗi: không coi đơn bào là cơ thể
            o('3 cơ thể, 1 đơn bào', '3 organisms, 1 single-celled', 'Cách này gộp mọi trùng giày làm một. Chúng sống riêng hay dính thành một khối?', 'This lumps all the paramecia into one. Do they live separately or joined together?')], // lỗi: coi cả đàn là một cơ thể
          'Với sinh vật đơn bào, một tế bào chính là một cơ thể: 30 + 2 = 32 cơ thể.', 'For a single-celled organism, one cell is the whole body: 30 + 2 = 32 organisms.'),
        q('b6-or-cells-de2', 'what-if', 'b6-organisms', 2,
          'Trầy da làm con mất vài tế bào mà con vẫn sống khoẻ. Trùng biến hình bị vỡ một tế bào thì chết. Vì sao khác nhau như vậy?', 'A scratch costs you a few cells and you stay well. An amoeba dies if one cell bursts. Why the difference?',
          [
            o('Trùng biến hình chỉ có một tế bào lo mọi việc', 'An amoeba has just one cell to do everything', 'Mất tế bào ấy là mất cả cơ thể.', 'Losing that cell means losing the whole body.'),
            o('Tế bào của người cứng nên không bao giờ vỡ', 'Human cells are hard and never burst', 'Vết trầy vừa làm mất tế bào đấy. Con so số tế bào của hai cơ thể.', 'The scratch did destroy cells. Compare the number of cells in the two bodies.'), // lỗi: nghĩ tế bào người bền hơn
            o('Trùng biến hình không có nhân nên rất yếu', 'An amoeba has no nucleus, so it is weak', 'Trùng biến hình là sinh vật nhân thực. Con nghĩ xem ngoài tế bào đó nó còn gì.', 'An amoeba is eukaryotic. Think about what it has besides that cell.'), // lỗi: nghĩ đơn bào là nhân sơ
            o('Mỗi tế bào da của người là một cơ thể riêng', 'Each human skin cell is an organism of its own', 'Tế bào da tách ra có tự sống như trùng biến hình được không?', 'Could a skin cell live by itself like an amoeba?')], // lỗi: coi tế bào da là cơ thể
          'Cơ thể đa bào có rất nhiều tế bào chia việc, mất vài tế bào thì tế bào khác phân chia để bù. Cơ thể đơn bào thì không có tế bào nào khác.', 'A multicellular body has very many cells sharing the work, and others divide to replace a few lost ones. A single-celled body has no other cells.'),
        q('b6-or-levels-de1', 'explain', 'b6-organisms', 0,
          'Sơ đồ xếp các cấp độ tổ chức của một cây từ nhỏ đến lớn. Ô có dấu hỏi nên ghi gì?', 'The diagram puts the levels of a plant in order from small to large. What belongs in the box with the question mark?',
          [
            o('Hệ chồi', 'Shoot system', 'Lá là cơ quan. Lá cùng thân, hoa, quả họp thành hệ này.', 'A leaf is an organ. Leaves, stem, flowers and fruit form this system.'),
            o('Hệ rễ', 'Root system', 'Đúng là cần một hệ cơ quan. Nhưng lá nằm ở phần trên hay phần dưới mặt đất?', 'An organ system is needed. But is a leaf above or below the ground?'), // lỗi: chọn nhầm hệ
            o('Bông hoa', 'Flower', 'Hoa cũng là cơ quan, cùng cấp với lá. Cấp tiếp theo phải lớn hơn.', 'A flower is an organ too, at the same level as a leaf. The next level must be larger.'), // lỗi: cùng cấp cơ quan
            o('Mô rễ', 'Root tissue', 'Mô nhỏ hơn cơ quan. Con xem lại chiều của mũi tên.', 'A tissue is smaller than an organ. Check which way the arrows go.')], // lỗi: đi ngược cấp
          'Thứ tự đúng là tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'The order is cell → tissue → organ → organ system → organism.', FIG.levels),
        q('b6-or-levels-de2', 'find-error', 'b6-organisms', 2,
          'Thư xếp bốn phần cơ thể vào các cấp độ tổ chức như trong bảng. Dòng nào sai?', 'Thu sorted four body parts into levels of organisation, as in the table. Which row is wrong?',
          [
            o('Dòng 3', 'Row 3', 'Đó là nhiều cơ quan cùng lo việc thở, nên là hệ cơ quan.', 'These are several organs working together for breathing, so it is an organ system.'),
            o('Dòng 1', 'Row 1', 'Tim do nhiều mô họp lại và làm việc bơm máu. Vậy cấp này có hợp không?', 'The heart is made of several tissues and pumps blood. Does this level fit?'), // lỗi: nghĩ tim là mô hoặc hệ
            o('Dòng 2', 'Row 2', 'Lớp này gồm các tế bào cùng kiểu, cùng che chở. Vậy cấp này có hợp không?', 'This layer has cells of one kind that all protect. Does this level fit?'), // lỗi: nghĩ vỏ hành là cơ quan
            o('Dòng 4', 'Row 4', 'Mỗi hồng cầu là một đơn vị riêng trong máu. Vậy cấp này có hợp không?', 'Each red blood cell is a separate unit in the blood. Does this level fit?')], // lỗi: nghĩ hồng cầu là mô
          'Một cơ quan gồm nhiều mô. Nhiều cơ quan cùng lo một việc thì họp thành một hệ cơ quan.', 'An organ is made of several tissues. Several organs sharing one job form an organ system.', FIG.levelTable),
        q('b6-cf-ranks-de1', 'explain', 'b6-classification', 3,
          'Hai loài động vật cùng một bộ nhưng khác họ. Điều nào chắc chắn đúng với hai loài này?', 'Two animal species are in the same order but in different families. Which statement must be true?',
          [
            o('Cùng lớp, khác chi', 'Same class, different genus', 'Bộ nằm trong lớp nên cùng lớp. Chi nằm trong họ, đã khác họ thì khác chi.', 'An order lies inside a class, so the class is the same. A genus lies inside a family, so different families mean different genera.'),
            o('Cùng chi, khác loài', 'Same genus, different species', 'Chi nằm trong họ. Hai loài khác họ thì có chung một chi được không?', 'A genus lies inside a family. Can species of different families share one?'), // lỗi: quên chi nhỏ hơn họ
            o('Khác lớp, khác ngành', 'Different class, different phylum', 'Bộ là nhóm nhỏ nằm trọn trong lớp. Cùng bộ thì lớp thế nào?', 'An order sits entirely inside a class. If the order is the same, what about the class?'), // lỗi: khác họ thì khác mọi bậc
            o('Khác lớp, cùng ngành', 'Different class, same phylum', 'Về ngành thì đúng. Con xếp lại lớp và bộ, nhóm nào chứa nhóm nào?', 'The phylum part is right. Order class and order again: which contains which?')], // lỗi: nhầm thứ tự lớp và bộ
          'Từ lớn đến nhỏ: giới, ngành, lớp, bộ, họ, chi (giống), loài. Cùng một bậc thì cùng mọi bậc lớn hơn; khác một bậc thì khác mọi bậc nhỏ hơn.', 'From large to small: kingdom, phylum, class, order, family, genus, species. Sharing one rank means sharing every larger one; differing at one rank means differing at every smaller one.'),
        q('b6-cf-ranks-de2', 'real-world', 'b6-classification', 0,
          'Bảng ghi tên khoa học của ba loài cây. Khoai lang gần với loài nào hơn?', 'The table gives the scientific names of three plants. Which one is sweet potato closer to?',
          [
            o('Rau muống, vì cùng chi Ipomoea', 'Water spinach: both are in Ipomoea', 'Từ đầu tiên trong hai tên khoa học giống nhau.', 'The first word of the two scientific names is the same.'),
            o('Khoai môn, vì cùng gọi là khoai', 'Taro: in Vietnamese both are called “khoai”', 'Tên thường gọi không cho biết họ hàng. Con so phần đầu của tên khoa học.', 'Everyday names do not show kinship. Compare the first words of the scientific names.'), // lỗi: dựa vào tên địa phương
            o('Khoai môn, vì cùng có củ để ăn', 'Taro: both have parts underground to eat', 'Hai cây khác nhau vẫn có thể cùng cho củ. Con đọc cột tên khoa học.', 'Two different plants can both give food underground. Read the scientific name column.'), // lỗi: dựa vào công dụng
            o('Cả hai như nhau, vì đều là cây trồng', 'Both equally: all three are crops', 'Con tìm xem trong ba tên có từ nào lặp lại không.', 'Look for a word that appears twice among the three names.')], // lỗi: bỏ qua tên khoa học
          'Trong tên khoa học, từ đầu là tên chi (giống). Cùng chi thì gần nhau hơn, dù tên thường gọi khác nhau.', 'In a scientific name the first word is the genus. Sharing a genus means being closer, even when everyday names differ.', FIG.names),
        q('b6-cf-kingdoms-de1', 'explain', 'b6-classification', 1,
          'Một sinh vật (giả sử) có tế bào nhân thực, cơ thể đa bào, không có lục lạp, đứng yên một chỗ và lấy thức ăn từ gỗ mục. Xếp nó vào giới nào?', 'An organism (made up) has eukaryotic cells, many of them, no chloroplasts, stays in one place and takes food from rotting wood. Which kingdom does it belong to?',
          [
            o('Giới Nấm', 'Fungi', 'Không tự làm ra thức ăn, lấy chất có sẵn từ gỗ mục.', 'It does not make its own food; it takes ready-made food from rotting wood.'),
            o('Giới Thực vật', 'Plants', 'Đứng yên thì giống cây. Nhưng không có lục lạp thì nó có tự làm ra thức ăn như cây được không?', 'Staying still is plant-like. But without chloroplasts, can it make food as plants do?'), // lỗi: đứng yên là cây
            o('Giới Khởi sinh', 'Monera', 'Giới này gồm sinh vật nhân sơ, như vi khuẩn. Con đọc lại loại tế bào trong đề.', 'This kingdom has prokaryotes such as bacteria. Read again what kind of cells it has.'), // lỗi: phân huỷ gỗ là vi khuẩn
            o('Giới Động vật', 'Animals', 'Không có lục lạp thì giống con vật. Nhưng cách sống bám vào gỗ mục thì sao?', 'Having no chloroplasts is animal-like. But what about living fixed on rotting wood?')], // lỗi: không lục lạp là động vật
          'Con xét lần lượt: nhân sơ hay nhân thực, đơn bào hay đa bào, rồi cách lấy thức ăn.', 'Check in turn: prokaryotic or eukaryotic, one cell or many, then how it gets food.'),
        q('b6-cf-kingdoms-de2', 'find-error', 'b6-classification', 3,
          'Sơn thấy một sinh vật chỉ có một tế bào và xếp ngay vào giới Khởi sinh. Vì sao làm thế chưa chắc đúng?', 'Son finds a living thing with just one cell and puts it straight into the kingdom Monera. Why might that be wrong?',
          [
            o('Giới Nguyên sinh và giới Nấm cũng có loài đơn bào', 'Protists and fungi also include single-celled species', 'Trùng giày và nấm men đều đơn bào mà không thuộc giới Khởi sinh.', 'Paramecium and yeast are single-celled but are not in Monera.'),
            o('Giới Khởi sinh chỉ gồm những loài có nhiều tế bào', 'Monera contains only species with many cells', 'Vi khuẩn thuộc giới này. Mỗi vi khuẩn có mấy tế bào?', 'Bacteria belong here. How many cells does one bacterium have?'), // lỗi: hiểu ngược giới Khởi sinh
            o('Mọi loài đơn bào đều phải xếp vào giới Nguyên sinh', 'Every single-celled species must be placed with protists', 'Vi khuẩn cũng đơn bào. Tế bào của nó có màng nhân như trùng giày không?', 'Bacteria are single-celled too. Do they have a nuclear membrane like Paramecium?'), // lỗi: đơn bào là nguyên sinh
            o('Sinh vật chỉ có một tế bào thì chưa xếp giới được', 'A living thing with one cell cannot be put in a kingdom', 'Vi khuẩn, trùng roi đều đã có giới. Con nghĩ xem cần xem thêm gì ở tế bào.', 'Bacteria and Euglena already have kingdoms. Think about what else to check in the cell.')], // lỗi: đơn bào không phân loại được
          'Sơn cần xem tế bào có màng nhân không. Chưa có màng nhân thì mới xếp vào giới Khởi sinh.', 'Son should check for a nuclear membrane. Only if there is none does it go into Monera.'),
        q('b6-cf-key-de1', 'real-world', 'b6-classification', 2,
          'Đi theo khoá trong hình, một con ốc sên tới ô số mấy?', 'Follow the key in the picture. Which box does a snail reach?',
          [
            o('Ô 3', 'Box 3', 'Không có cánh thì rẽ phải, có vỏ cứng thì tới ô này.', 'No wings, so go right; a hard shell leads to this box.'),
            o('Ô 1', 'Box 1', 'Đường này dành cho con có cánh và có lông vũ. Ốc sên trả lời câu đầu thế nào?', 'This path is for animals with wings and feathers. How does a snail answer the first question?'), // lỗi: đi nhánh “có” mọi lần
            o('Ô 2', 'Box 2', 'Muốn tới đây phải trả lời “có” ở câu đầu. Con bắt đầu lại từ ô trên cùng.', 'To get here the first answer must be “yes”. Start again from the top box.'), // lỗi: sai câu đầu
            o('Ô 4', 'Box 4', 'Câu đầu đi đúng rồi. Con xem lại câu thứ hai: ốc sên có gì che thân?', 'The first turn is right. Check the second question: what covers a snail’s body?')], // lỗi: sai câu hai
          'Con bắt đầu từ câu trên cùng, trả lời từng câu rồi rẽ theo nhánh “có” hoặc “không”.', 'Start at the top question, answer one question at a time, and take the “yes” or “no” branch.', FIG.key),
        q('b6-cf-key-de2', 'explain', 'b6-classification', 1,
          'Nhóm Nhi muốn câu đầu tiên tách bốn con vật trong bảng thành hai nhóm, mỗi nhóm hai con. Nên hỏi câu nào?', 'Nhi’s team wants a first question that splits the four animals in the table into two groups of two. Which question should they ask?',
          [
            o('Có lông vũ hay không?', 'Does it have feathers?', 'Gà và vịt có; chó và cá rô không.', 'Chicken and duck do; dog and perch do not.'),
            o('Có chân hay không?', 'Does it have legs?', 'Con đếm số chữ “có” ở cột chân. Hai nhóm có đều nhau không?', 'Count the “yes” in the legs column. Are the two groups equal?'), // lỗi: tách 3–1
            o('Có vây hay không?', 'Does it have fins?', 'Con đếm số chữ “có” ở cột vây. Nhóm ấy được mấy con?', 'Count the “yes” in the fins column. How many animals are in that group?'), // lỗi: tách 1–3
            o('To hay là nhỏ?', 'Is it big or small?', 'To hay nhỏ còn tuỳ so với con nào. Khoá cần một đặc điểm ai cũng trả lời giống nhau.', 'Big or small depends on what you compare with. A key needs a feature everyone answers the same way.')], // lỗi: câu hỏi mơ hồ
          'Câu hỏi trong khoá hỏi về một đặc điểm có hoặc không. Con lập bảng rồi đếm số “có” thì biết nhóm tách ra sao.', 'A key question asks about one feature that is there or not. Make a table and count the “yes” answers to see how the group splits.', FIG.traits)
      ]
    },
    { id: 'sinh6-ot-vi-khuan-virus', title: { vi: 'Sinh học 6 · Vi khuẩn và virus', en: 'Biology 6 · Bacteria and viruses' }, goal: GOAL,
      levels: [
        lv('b6-ba-structure', 'Hình dạng, cấu tạo vi khuẩn', 'Shapes and structure of bacteria'),
        lv('b6-ba-roles', 'Vi khuẩn có ích, có hại', 'Helpful and harmful bacteria'),
        lv('b6-vi-structure', 'Cấu tạo, hình dạng virus', 'Structure and shapes of viruses'),
        lv('b6-vi-roles', 'Virus và cách phòng bệnh', 'Viruses and preventing disease')],
      questions: [
        q('b6-ba-structure-de1', 'compute', 'b6-bacteria', 2,
          'Trong vùng nhìn ở hình có bao nhiêu vi khuẩn hình cầu?', 'How many ball-shaped bacteria are in the view shown?',
          [
            o('8 vi khuẩn', '8 bacteria', 'Chuỗi có năm hạt, thêm ba hạt rời.', 'Five in the chain plus three on their own.'),
            o('3 vi khuẩn', '3 bacteria', 'Cách này mới đếm những hạt nằm rời. Các hạt trong chuỗi có hình gì?', 'This counts only the separate grains. What shape are the grains in the chain?'), // lỗi: bỏ sót chuỗi
            o('4 vi khuẩn', '4 bacteria', 'Cách này coi cả chuỗi là một vi khuẩn. Mỗi vi khuẩn có mấy tế bào?', 'This treats the whole chain as one bacterium. How many cells does a bacterium have?'), // lỗi: chuỗi là một cơ thể
            o('13 vi khuẩn', '13 bacteria', 'Cách này đếm cả hình que và hình xoắn. Con chỉ chọn các hạt tròn.', 'This counts the rods and spirals too. Choose only the round ones.')], // lỗi: đếm mọi hình dạng
          'Vi khuẩn hình cầu có thể dính nhau thành chuỗi, nhưng mỗi hạt vẫn là một vi khuẩn: 5 + 3 = 8.', 'Ball-shaped bacteria may join in chains, but each grain is still one bacterium: 5 + 3 = 8.', FIG.shapes),
        q('b6-ba-structure-de2', 'what-if', 'b6-bacteria', 0,
          'Một loài vi khuẩn sống trên hòn đá giữa dòng suối, bám chắc nhờ lông. Nếu mất hết lông, nó dễ gặp chuyện gì nhất?', 'A species of bacterium lives on a rock in a stream and holds on with its tiny hairs. What is most likely if it loses them all?',
          [
            o('Bị dòng nước cuốn khỏi hòn đá', 'The current sweeps it off the rock', 'Lông giúp vi khuẩn bám. Không bám được thì nó trôi theo nước.', 'The hairs help it hold on. Without them it drifts away.'),
            o('Bơi chậm lại vì mất chân vịt', 'It swims slower without its propeller', 'Bộ phận quay như chân vịt có tên khác. Con nhớ lại lông dùng làm gì.', 'The part that spins like a propeller has another name. Remember what the hairs are for.'), // lỗi: nhầm lông với roi
            o('Mất luôn vật chất di truyền', 'It loses its genetic material too', 'Vật chất di truyền nằm ở vùng nhân, trong tế bào chất. Lông ở phía nào của tế bào?', 'Genetic material lies in the nucleoid, inside the cytoplasm. Where on the cell are the hairs?'), // lỗi: gán sai chỗ chứa vật chất di truyền
            o('Tế bào chất chảy ra ngoài', 'Its cytoplasm leaks out', 'Lớp nào giữ tế bào chất ở bên trong? Lớp ấy vẫn còn nguyên.', 'Which layer keeps the cytoplasm in? That layer is still whole.')], // lỗi: nhầm lông với màng
          'Ở vi khuẩn, lông dùng để bám, roi dùng để bơi. Không phải loài nào cũng có đủ hai bộ phận này.', 'In bacteria, hairs are for holding on and a flagellum is for swimming. Not every species has both.'),
        q('b6-ba-roles-de1', 'find-error', 'b6-bacteria', 2,
          'Đạt nói: “Trong ruột mình có rất nhiều vi khuẩn. Phải diệt sạch hết thì mới khoẻ.” Đạt nhầm ở đâu?', 'Dat says, “There are lots of bacteria in my gut. I must kill them all to be healthy.” What is wrong with this?',
          [
            o('Nhiều vi khuẩn trong ruột giúp tiêu hoá', 'Many gut bacteria help digest food', 'Phần lớn vi khuẩn không gây bệnh, nhiều loài còn có ích.', 'Most bacteria do not cause disease, and many are helpful.'),
            o('Trong ruột người không hề có vi khuẩn', 'There are no bacteria in the human gut', 'Phần này Đạt nói đúng. Con xem lại chuyện chúng làm gì ở đó.', 'Dat is right about that part. Look at what they do there.'), // lỗi: nghĩ ruột sạch vi khuẩn
            o('Vi khuẩn ở ruột đều có hại nhưng rất yếu', 'Gut bacteria are all harmful but very weak', 'Không phải loài nào cũng có hại. Con nhớ lại những việc tốt của vi khuẩn.', 'Not all of them are harmful. Remember the good things bacteria do.'), // lỗi: vi khuẩn nào cũng hại
            o('Chỉ cần diệt một nửa số vi khuẩn là đủ', 'Killing half of the bacteria is enough', 'Vấn đề không ở chỗ diệt bao nhiêu. Chúng là bạn hay là kẻ gây bệnh?', 'It is not about how many to kill. Are they friends or disease makers?')], // lỗi: vẫn coi là cần diệt
          'Con sống chung với rất nhiều vi khuẩn có ích. Với loài gây bệnh, con phòng bằng cách rửa tay, ăn chín, uống sôi.', 'We live with many helpful bacteria. To avoid the harmful ones, wash your hands, eat cooked food and drink boiled water.'),
        q('b6-ba-roles-de2', 'what-if', 'b6-bacteria', 1,
          'Gói cá khô để tủ bếp cả tháng vẫn tốt. Hôm trời nồm, gói bị hở và cá ẩm ướt trở lại. Điều gì dễ xảy ra?', 'A pack of dried fish kept well in the cupboard for a month. On a very damp day the pack came open and the fish got wet again. What is likely to happen?',
          [
            o('Vi khuẩn tăng nhanh trở lại, cá dễ hỏng', 'Bacteria multiply fast again and the fish may spoil', 'Có đủ nước thì vi khuẩn lại sinh sôi.', 'With enough water, bacteria grow in number again.'),
            o('Cá vẫn tốt, vì phơi khô đã diệt hết vi khuẩn', 'The fish stays good: drying killed all the bacteria', 'Phơi khô chỉ làm vi khuẩn chậm lại. Khi có nước thì chúng thế nào?', 'Drying only slows bacteria down. What do they do when water returns?'), // lỗi: khô là chết hết
            o('Cá để được lâu hơn, vì nước làm vi khuẩn loãng ra', 'The fish lasts longer: water thins out the bacteria', 'Vi khuẩn cần nước để sống. Thêm nước là giúp hay cản chúng?', 'Bacteria need water to live. Does more water help or hinder them?'), // lỗi: nước cản vi khuẩn
            o('Cá không đổi, vì vi khuẩn chỉ sống trong thịt tươi', 'Nothing changes: bacteria live only in fresh meat', 'Cá khô bị ẩm vẫn là thức ăn của vi khuẩn. Con nghĩ xem lúc trước chúng thiếu gì.', 'Damp dried fish is still food for bacteria. Think about what they lacked before.')], // lỗi: đồ khô không có vi khuẩn
          'Giữ lạnh, phơi khô, ướp muối làm vi khuẩn tăng rất chậm chứ không chết hết. Đồ khô phải gói kín, để chỗ khô.', 'Cooling, drying and salting slow bacteria but do not kill them all. Keep dried food sealed and dry.'),
        q('b6-vi-structure-de1', 'explain', 'b6-viruses', 0,
          'Hạt virus trong hình có phần đầu và phần đuôi như đã ghi. Virus này thuộc dạng nào?', 'The virus in the picture has a head and a tail, as labelled. Which shape group does it belong to?',
          [
            o('Dạng hỗn hợp', 'Complex shape', 'Dạng này có phần đầu và phần đuôi khác hẳn nhau.', 'This kind has a head and a tail that look quite different.'),
            o('Dạng khối', 'Polyhedral shape', 'Riêng phần đầu thì giống. Con nhìn cả hạt, còn phần nào nữa?', 'The head alone looks like that. Look at the whole particle: what else is there?'), // lỗi: chỉ nhìn đầu
            o('Dạng xoắn', 'Helical shape', 'Dạng này có vỏ cuộn vòng từ đầu tới cuối. Phần trên của hạt này có như vậy không?', 'That kind has a coat coiled from end to end. Is the top of this particle like that?'), // lỗi: chỉ nhìn đuôi
            o('Vi khuẩn có roi', 'A bacterium with a flagellum', 'Con tìm xem hạt này có tế bào chất và màng tế bào không.', 'See whether this particle has cytoplasm and a cell membrane.')], // lỗi: có đuôi là vi khuẩn
          'Virus có ba dạng chính: dạng xoắn, dạng khối và dạng hỗn hợp. Con nhìn cả hạt rồi mới xếp dạng.', 'Viruses have three main shapes: helical, polyhedral and complex. Look at the whole particle before you decide.', FIG.phage),
        q('b6-vi-structure-de2', 'compute', 'b6-viruses', 2,
          'Giả sử một vi khuẩn dài 2 µm, một virus rộng 0,1 µm. Bao nhiêu virus xếp sát nhau thành hàng thì dài bằng vi khuẩn?', 'Suppose a bacterium is 2 µm long and a virus is 0.1 µm wide. How many viruses in a touching row are as long as the bacterium?',
          [
            o('20 virus', '20 viruses', 'Cứ 1 µm xếp được 10 virus, nên 2 µm xếp được gấp đôi.', '10 viruses fit in 1 µm, so twice as many fit in 2 µm.'),
            o('2 virus', '2 viruses', 'Cách này coi mỗi virus rộng 1 µm. Con đọc lại số 0,1.', 'This treats each virus as 1 µm wide. Read the number 0.1 again.'), // lỗi: bỏ dấu phẩy
            o('10 virus', '10 viruses', 'Số này mới lấp đầy 1 µm. Vi khuẩn dài bao nhiêu?', 'This fills only 1 µm. How long is the bacterium?'), // lỗi: chỉ tính cho 1 µm
            o('200 virus', '200 viruses', 'Con thử lại: số này nhân với 0,1 có ra đúng 2 không?', 'Check it: does this number times 0.1 give exactly 2?')], // lỗi: lệch một hàng
          '2 : 0,1 = 20. Virus nhỏ hơn vi khuẩn rất nhiều, nên phần lớn phải nhìn bằng kính hiển vi điện tử.', '2 ÷ 0.1 = 20. Viruses are much smaller than bacteria, so most can only be seen with an electron microscope.', FIG.scale),
        q('b6-vi-roles-de1', 'find-error', 'b6-viruses', 1,
          'Quyên ghi nhóm sinh vật hoặc virus gây ra bốn bệnh như trong bảng. Dòng nào sai?', 'Quyen wrote down what causes four diseases, as in the table. Which row is wrong?',
          [
            o('Dòng 2', 'Row 2', 'Bệnh này do virus, và muỗi vằn truyền virus từ người này sang người khác.', 'A virus causes this disease, and mosquitoes carry it from person to person.'),
            o('Dòng 1', 'Row 1', 'Bệnh này lây qua đường thở. Con nhớ lại bài Vi khuẩn có nhắc tới nó không.', 'This disease spreads through the air. Did the lesson on bacteria mention it?'), // lỗi: nghĩ lao do virus
            o('Dòng 3', 'Row 3', 'Kháng sinh không chữa được bệnh này. Vậy ghi như Quyên có hợp không?', 'Antibiotics do not cure this disease. Does Quyen’s entry fit that?'), // lỗi: nghĩ cúm do vi khuẩn
            o('Dòng 4', 'Row 4', 'Mầm bệnh này có một tế bào, có nhân, sống trong máu. Ghi như Quyên có hợp không?', 'This germ is one cell with a nucleus and lives in the blood. Does Quyen’s entry fit that?')], // lỗi: bệnh do muỗi đều là virus
          'Sốt xuất huyết và sốt rét đều do muỗi truyền, nhưng một bệnh do virus, một bệnh do nguyên sinh vật. Muỗi chỉ mang mầm bệnh đi.', 'Mosquitoes spread both dengue fever and malaria, but one is caused by a virus and the other by a protist. The mosquito only carries the germ.', FIG.causes),
        q('b6-vi-roles-de2', 'explain', 'b6-viruses', 2,
          'Đồ thị minh hoạ số tế bào bảo vệ sau hai lần cơ thể gặp cùng một mầm bệnh: lần 1 là tiêm vaccine, lần 2 là gặp virus thật. Đồ thị cho thấy điều gì?', 'The graph illustrates defence cells after the body meets the same germ twice: the 1st time is a vaccine, the 2nd time is the real virus. What does it show?',
          [
            o('Lần 2, tế bào bảo vệ tăng nhanh và nhiều hơn', 'The 2nd time, defence cells rise faster and higher', 'Cơ thể đã làm quen với mầm bệnh từ lần trước.', 'The body already knows the germ from the first time.'),
            o('Lần 2, tế bào bảo vệ tăng chậm và ít hơn', 'The 2nd time, defence cells rise more slowly and less', 'Con xem đỉnh của hai đường: đường nào cao hơn, đỉnh nào tới sớm hơn?', 'Look at the two peaks: which is higher, and which comes sooner?'), // lỗi: đọc nhầm đường
            o('Lần 1, cơ thể không tạo tế bào bảo vệ nào', 'The 1st time, the body makes no defence cells', 'Đường của lần 1 thấp nhưng có nằm sát trục mãi không?', 'The 1st-time line is low, but does it stay flat on the axis?'), // lỗi: thấp là không có
            o('Hai lần, tế bào bảo vệ tăng y như nhau', 'Both times, defence cells rise in the same way', 'Con so độ cao của hai đường ở ngày 6.', 'Compare the heights of the two lines on day 6.')], // lỗi: không so hai đường
          'Vaccine cho cơ thể làm quen trước với mầm bệnh, nên lần sau chống lại nhanh hơn. Tiêm rồi vẫn có thể mắc bệnh, nhưng ít mắc và ít nặng hơn.', 'A vaccine lets the body meet the germ beforehand, so it fights back faster next time. You can still fall ill, but less often and less badly.', FIG.defence)
      ]
    },
    { id: 'sinh6-ot-nguyen-sinh-vat-nam', title: { vi: 'Sinh học 6 · Nguyên sinh vật, nấm và thực hành', en: 'Biology 6 · Protists, fungi and lab work' }, goal: GOAL,
      levels: [
        lv('b6-pf-protists', 'Nguyên sinh vật và bệnh', 'Protists and disease'),
        lv('b6-pf-fungi', 'Các nhóm nấm, nấm mốc', 'Groups of fungi and mould'),
        lv('b6-lm-yoghurt', 'Làm sữa chua', 'Making yoghurt'),
        lv('b6-lm-observe', 'Quan sát nấm, nguyên sinh vật an toàn', 'Observing fungi and protists safely')],
      questions: [
        q('b6-pf-protists-de1', 'find-error', 'b6-protists-fungi', 1,
          'Tú nói: “Nguyên sinh vật nào cũng chỉ có một tế bào.” Ví dụ nào cho thấy Tú nói chưa đúng?', 'Tu says, “Every protist has only one cell.” Which example shows that this is not true?',
          [
            o('Rong mơ', 'Brown seaweed', 'Đây là một loại tảo ở biển, có rất nhiều tế bào.', 'This is a kind of sea alga with very many cells.'),
            o('Trùng giày', 'Paramecium', 'Nó đúng là nguyên sinh vật. Nhưng cả cơ thể nó có mấy tế bào?', 'It is a protist. But how many cells make up its whole body?'), // lỗi: chọn ví dụ thuận
            o('Trùng sốt rét', 'Malaria parasite', 'Nó nhỏ tới mức nằm lọt trong một tế bào máu. Vậy nó có nhiều tế bào không?', 'It is small enough to fit inside a blood cell. So does it have many cells?'), // lỗi: gây bệnh thì phức tạp
            o('Nấm rơm', 'Straw mushroom', 'Nó có nhiều tế bào thật. Nhưng nó thuộc giới nào?', 'It does have many cells. But which kingdom is it in?')], // lỗi: ví dụ ngoài nhóm
          'Phần lớn nguyên sinh vật là đơn bào, nhưng một số tảo có nhiều tế bào. Ví dụ bác bỏ phải là một nguyên sinh vật.', 'Most protists are single-celled, but some algae have many cells. The example must be a protist to prove the claim wrong.'),
        q('b6-pf-protists-de2', 'real-world', 'b6-protists-fungi', 2,
          'Một xã phát màn cho mọi nhà vào cuối năm 1, số ca sốt rét sau đó như trong hình (giả sử). Ngủ trong màn góp phần làm giảm bệnh nhờ đâu?', 'A village gave every home mosquito nets at the end of year 1. The picture shows malaria cases afterwards (made-up data). How does sleeping under a net help reduce the disease?',
          [
            o('Màn ngăn muỗi truyền trùng sốt rét', 'The net stops mosquitoes passing on the parasite', 'Muỗi không đốt được thì trùng sốt rét khó sang người khác.', 'If mosquitoes cannot bite, the parasite can hardly reach another person.'),
            o('Màn lọc trùng sốt rét khỏi nước uống', 'The net filters the parasite out of drinking water', 'Đường nước uống là của bệnh kiết lị. Bệnh này nhờ con vật nào mang đi?', 'Drinking water is the route for dysentery. Which animal carries this disease?'), // lỗi: nhầm với kiết lị
            o('Màn diệt trùng sốt rét trong máu người bệnh', 'The net kills the parasite in a patient’s blood', 'Màn ở bên ngoài cơ thể, có chạm tới máu không? Người bệnh phải đi khám.', 'The net is outside the body. Does it touch the blood? A patient must see a doctor.'), // lỗi: nhầm phòng bệnh với chữa bệnh
            o('Màn giữ người bệnh không ho sang người khác', 'The net stops a patient coughing on others', 'Trùng sốt rét sống trong máu. Nó có lây theo cơn ho không?', 'The parasite lives in the blood. Does it spread by coughing?')], // lỗi: nhầm với bệnh đường thở
          'Muỗi Anophen mang trùng sốt rét từ người này sang người khác. Diệt muỗi và ngủ trong màn đều chặn đường lây này.', 'Anopheles mosquitoes carry the parasite from person to person. Killing mosquitoes and sleeping under nets both block this route.', FIG.malaria),
        q('b6-pf-fungi-de1', 'explain', 'b6-protists-fungi', 0,
          'Hình A là nấm rơm, B là nấm men, C là mốc bánh mì. Chúng lần lượt thuộc nhóm nấm nào?', 'Picture A is a straw mushroom, B is yeast and C is bread mould. Which groups of fungi do they belong to, in that order?',
          [
            o('Nấm đảm, nấm túi, nấm tiếp hợp', 'Club fungi, sac fungi, zygote fungi', 'Ba nhóm này đều thuộc giới Nấm.', 'All three groups are in the kingdom Fungi.'),
            o('Nấm túi, nấm đảm, nấm tiếp hợp', 'Sac fungi, club fungi, zygote fungi', 'Nhóm của mốc bánh mì thì đúng. Con xem lại cây nấm có mũ và cuống.', 'The bread mould is right. Check the mushroom with a cap and stem.'), // lỗi: đảo nấm rơm và nấm men
            o('Nấm đảm, nấm tiếp hợp, nấm túi', 'Club fungi, zygote fungi, sac fungi', 'Nhóm của nấm rơm thì đúng. Con xem lại hai loại còn lại.', 'The straw mushroom is right. Check the other two.'), // lỗi: thấy túi ở ngọn sợi mốc nên gọi là nấm túi
            o('Nấm tiếp hợp, nấm túi, nấm đảm', 'Zygote fungi, sac fungi, club fungi', 'Nhóm của nấm men thì đúng. Con xem lại loại đầu và loại cuối.', 'The yeast is right. Check the first and the last.')], // lỗi: đảo nấm rơm và mốc
          'Nấm rơm thuộc nấm đảm, nấm men thuộc nấm túi, mốc bánh mì thuộc nấm tiếp hợp.', 'Straw mushrooms are club fungi, yeast is a sac fungus, and bread mould is a zygote fungus.', FIG.fungi),
        q('b6-pf-fungi-de2', 'explain', 'b6-protists-fungi', 3,
          'Bảng ghi ngày bắt đầu thấy mốc trên ba lát bánh cùng loại (giả sử). Muốn biết bánh ẩm có mau mốc hơn bánh khô không, con so hai lát nào?', 'The table gives the day when mould first showed on three slices of the same bread (made-up data). To learn whether damp bread goes mouldy sooner than dry bread, which two slices do you compare?',
          [
            o('Lát 2 và lát 3', 'Slices 2 and 3', 'Hai lát để cùng một chỗ, chỉ khác ẩm hay khô.', 'Both are kept in the same place and differ only in being damp or dry.'),
            o('Lát 1 và lát 2', 'Slices 1 and 2', 'Hai lát này cùng ẩm. Chúng khác nhau ở điều gì?', 'Both of these are damp. What is different about them?'), // lỗi: so nhầm yếu tố nơi để
            o('Lát 1 và lát 3', 'Slices 1 and 3', 'Hai lát này khác nhau cả hai điều, nên không biết điều nào làm mau mốc.', 'These differ in two ways, so you cannot tell which one mattered.'), // lỗi: đổi hai yếu tố
            o('Chỉ cần xem lát 3', 'Slice 3 alone', 'Một lát thì so với cái gì? Con cần thêm một lát chỉ khác về độ ẩm.', 'What would you compare it with? You need another slice that differs only in dampness.')], // lỗi: không có đối chứng
          'Muốn biết một điều có ảnh hưởng không, con chỉ đổi điều đó và giữ nguyên những điều khác. Bánh ẩm mốc từ ngày 3, bánh khô tới ngày 10.', 'To test one thing, change only that and keep the rest the same. The damp slice had mould on day 3, the dry one on day 10.', FIG.bread),
        q('b6-lm-yoghurt-de1', 'explain', 'b6-lab-microbes', 1,
          'Sữa chua vừa đông thì người ta cất vào ngăn mát tủ lạnh. Làm vậy để làm gì?', 'As soon as yoghurt has set, people put it in the fridge. What is this for?',
          [
            o('Vi khuẩn lactic chậm lại, sữa ít chua thêm', 'Lactic bacteria slow down, so it hardly gets more sour', 'Ở chỗ lạnh, vi khuẩn tạo ra acid rất chậm.', 'In the cold, the bacteria make acid very slowly.'),
            o('Vi khuẩn lactic chết hết, sữa hết chua', 'All the lactic bacteria die, so it is no longer sour', 'Lạnh có giết hết vi khuẩn không? Acid đã có trong sữa đi đâu?', 'Does cold kill all bacteria? And where would the acid already in it go?'), // lỗi: lạnh là chết
            o('Vi khuẩn lactic làm nhanh hơn, sữa mau đông', 'Lactic bacteria work faster, so it sets sooner', 'Vi khuẩn lactic làm việc tốt ở chỗ ấm. Sữa ở đây đã đông hay chưa?', 'Lactic bacteria work well where it is warm. Has this yoghurt set yet?'), // lỗi: lạnh giúp vi khuẩn
            o('Vi khuẩn lactic đổi acid trở lại thành đường', 'Lactic bacteria turn the acid back into sugar', 'Con nhớ lại chiều của việc này: chúng dùng chất gì, tạo ra chất gì?', 'Remember the direction: what do they use and what do they make?')], // lỗi: đảo chiều biến đổi
          'Khi ủ thì cần ấm để vi khuẩn làm việc. Đông rồi thì cần lạnh để chúng chậm lại, sữa chua ngon và lâu hỏng hơn.', 'While it sets, warmth helps the bacteria work. Once set, cold slows them down, so the yoghurt tastes good and keeps longer.'),
        q('b6-lm-yoghurt-de2', 'real-world', 'b6-lab-microbes', 3,
          'Bốn thùng ủ sữa chua có nhiệt kế như hình, thùng nào cũng giữ được nhiệt độ đó suốt buổi. Nên đặt hũ sữa đã trộn giống vào thùng nào?', 'Four yoghurt boxes have the thermometers shown, and each keeps that temperature the whole time. Which box should the jar of milk and starter go in?',
          [
            o('Thùng 4', 'Box 4', 'Nhiệt độ này nằm trong khoảng 40–45 °C.', 'This temperature is between 40 and 45 °C.'),
            o('Thùng 1', 'Box 1', 'Nóng thế này thì vi khuẩn trong sữa chua giống dễ bị làm sao?', 'What could such heat do to the bacteria in the starter?'), // lỗi: càng nóng càng tốt
            o('Thùng 2', 'Box 2', 'Nhiệt độ này thấp hơn mức vi khuẩn lactic làm việc tốt. Con đọc lại các nhiệt kế.', 'This is below the range where lactic bacteria work well. Read the thermometers again.'), // lỗi: để chỗ mát
            o('Thùng 3', 'Box 3', 'Nhiệt độ này đã vượt quá khoảng ủ. Mỗi vạch nhỏ là 2 °C, con đọc lại nhé.', 'This is already above the right range. Each small mark is 2 °C; read again.')], // lỗi: đọc nhầm vạch
          'Vi khuẩn lactic làm việc tốt quanh 40–45 °C. Nguội quá thì chúng làm chậm, nóng quá thì chúng chết. Khi làm sữa chua, con làm cùng người lớn.', 'Lactic bacteria work well at around 40–45 °C. Too cool and they are slow; too hot and they die. Make yoghurt together with an adult.', FIG.thermo),
        q('b6-lm-observe-de1', 'explain', 'b6-lab-microbes', 0,
          'Nhóm Dũng có ba mẫu: nấm rơm bổ dọc, trùng roi trong nước ao và vi khuẩn trong sữa chua. Mẫu nào thấy rõ các phần chính mà không cần kính hiển vi?', 'Dung’s group has three samples: a straw mushroom cut lengthwise, Euglena in pond water, and bacteria in yoghurt. Which one shows its main parts without a microscope?',
          [
            o('Nấm rơm bổ dọc', 'The cut mushroom', 'Mũ, phiến và cuống đủ to để nhìn bằng mắt hoặc kính lúp.', 'The cap, gills and stem are big enough to see with the eye or a magnifying glass.'),
            o('Trùng roi trong nước ao', 'Euglena in pond water', 'Cả cơ thể nó là mấy tế bào? Mắt thường có thấy rõ sợi roi không?', 'How many cells is its whole body? Can the eye see its thread clearly?'), // lỗi: quên nguyên sinh vật rất nhỏ
            o('Vi khuẩn trong sữa chua', 'Bacteria in yoghurt', 'Ngay dưới kính hiển vi ở trường, chúng cũng chỉ là chấm và que nhỏ.', 'Even under a school microscope they are just dots and small rods.'), // lỗi: thấy sữa chua là thấy vi khuẩn
            o('Cả ba mẫu đều thấy rõ', 'All three samples', 'Con so cỡ của ba mẫu. Có mẫu nào là sinh vật đơn bào không?', 'Compare the sizes of the three. Are any of them single-celled?')], // lỗi: không chọn dụng cụ theo cỡ
          'Con chọn dụng cụ theo cỡ của mẫu: nấm lớn thì dùng mắt hoặc kính lúp, sinh vật đơn bào thì dùng kính hiển vi.', 'Choose the tool by the size of the sample: eye or magnifying glass for large fungi, a microscope for single-celled organisms.'),
        q('b6-lm-observe-de2', 'find-error', 'b6-lab-microbes', 3,
          'Phiếu quan sát bánh mốc của nhóm Quỳnh có bốn việc như hình. Việc nào không an toàn, cần sửa?', 'Quynh’s group has a sheet with four jobs for observing mouldy bread, as shown. Which job is unsafe and must be changed?',
          [
            o('Việc 4', 'Job 4', 'Mở hộp thì bào tử bay ra. Nhóm nên đưa cả hộp còn kín cho thầy cô bỏ đi.', 'Opening the box lets spores fly out. The group should give the closed box to the teacher to throw away.'),
            o('Việc 1', 'Job 1', 'Hộp kín giữ bào tử ở bên trong. Con tìm việc làm bào tử bay ra.', 'A closed box keeps the spores in. Look for the job that lets them out.'), // lỗi: nghĩ hộp kín là nguy hiểm
            o('Việc 2', 'Job 2', 'Nhìn qua nắp thì mặt con có chạm vào bào tử không?', 'When you look through the lid, do the spores reach your face?'), // lỗi: sợ mọi việc nhìn gần
            o('Việc 3', 'Job 3', 'Vẽ lại thì chỉ cần nhìn. Việc này có đụng tới mốc không?', 'Drawing only needs looking. Does it touch the mould?')], // lỗi: không xét đường tiếp xúc
          'Bào tử của mốc rất nhẹ, bay theo không khí. Xem xong, con để hộp kín, nhờ người lớn bỏ đi rồi rửa tay bằng xà phòng.', 'Mould spores are very light and float in the air. Afterwards keep the box closed, ask an adult to throw it away, and wash your hands with soap.', FIG.mouldNote)
      ]
    },
    { id: 'sinh6-ot-thuc-vat-dong-vat', title: { vi: 'Sinh học 6 · Thực vật và động vật', en: 'Biology 6 · Plants and animals' }, goal: GOAL,
      levels: [
        lv('b6-pl-groups', 'Các nhóm thực vật', 'Plant groups'),
        lv('b6-pl-roles', 'Thực vật có ích, có hại', 'Helpful and harmful plants'),
        lv('b6-an-groups', 'Các nhóm động vật', 'Animal groups'),
        lv('b6-an-roles', 'Động vật có ích, có hại', 'Helpful and harmful animals')],
      questions: [
        q('b6-pl-groups-de1', 'explain', 'b6-plants', 0,
          'Bảng ghi đặc điểm của bốn cây. Tới mùa, cây nào sẽ ra hoa?', 'The table lists features of four plants. Which one will flower in its season?',
          [
            o('Cây 1', 'Plant 1', 'Hạt nằm trong quả là cây hạt kín, và cây hạt kín thì có hoa.', 'Seeds inside a fruit mean a flowering plant.'),
            o('Cây 2', 'Plant 2', 'Cây này không có mạch dẫn, sinh sản bằng bào tử. Đó là nhóm nào?', 'This plant has no vessels and uses spores. Which group is that?'), // lỗi: rêu ra hoa
            o('Cây 3', 'Plant 3', 'Cây này có mạch dẫn nhưng vẫn dùng bào tử. Bào tử có do hoa tạo ra không?', 'This plant has vessels but still uses spores. Do spores come from flowers?'), // lỗi: có mạch dẫn là có hoa
            o('Cây 4', 'Plant 4', 'Cây này có hạt, nhưng hạt ở trên nón. Nón có phải là hoa hay quả không?', 'This plant has seeds, but on cones. Is a cone a flower or a fruit?')], // lỗi: có hạt là có hoa
          'Chỉ thực vật hạt kín mới có hoa và quả. Rêu và dương xỉ có bào tử, hạt trần có nón.', 'Only angiosperms have flowers and fruit. Mosses and ferns have spores; gymnosperms have cones.', FIG.plants),
        q('b6-pl-groups-de2', 'explain', 'b6-plants', 0,
          'Vân biết một cây có mạch dẫn và sinh sản bằng hạt. Cần biết thêm điều gì để xếp cây vào nhóm hạt trần hay hạt kín?', 'Van knows that a plant has vessels and reproduces by seeds. What else is needed to tell whether it is a gymnosperm or an angiosperm?',
          [
            o('Hạt lộ trên nón hay nằm trong quả', 'If its seeds sit on cones or inside fruit', 'Đây chính là điểm khác nhau của hai nhóm.', 'This is exactly how the two groups differ.'),
            o('Cây có rễ thật hay chỉ có rễ giả', 'If it has true roots or only rhizoids', 'Rễ giả là của rêu. Hai nhóm có hạt có khác nhau ở rễ không?', 'Rhizoids belong to mosses. Do the two seed groups differ in roots?'), // lỗi: dùng dấu hiệu của rêu
            o('Cây cao trên hay dưới mười mét', 'If it is taller or shorter than ten metres', 'Trong mỗi nhóm đều có cây cao, cây thấp. Con nhìn vào bộ phận sinh sản.', 'Each group has tall and short plants. Look at the parts used for reproduction.'), // lỗi: dựa vào chiều cao
            o('Cây mọc ở chỗ ẩm hay chỗ khô', 'If it grows in a damp or a dry place', 'Nơi mọc không quyết định nhóm. Hạt của cây nằm ở đâu?', 'Where it grows does not decide the group. Where are its seeds?')], // lỗi: dựa vào nơi sống
          'Hạt trần: hạt nằm lộ trên vảy của nón. Hạt kín: có hoa, hạt nằm trong quả.', 'Gymnosperms: seeds lie open on cone scales. Angiosperms: they flower and their seeds are inside fruit.'),
        q('b6-pl-roles-de1', 'explain', 'b6-plants', 3,
          'Hai khay đất dốc như nhau, tưới cùng một lượng nước. Nước chảy ra được hứng vào hai cốc P và Q. Cốc P là của khay nào, vì sao?', 'Two soil trays have the same slope and get the same amount of water. The water running off is collected in cups P and Q. Which tray does cup P come from, and why?',
          [
            o('Khay đất trống, vì không có rễ giữ đất', 'The bare tray: no roots hold the soil', 'Nước cuốn theo nhiều đất nên cốc P đục.', 'The water carries off a lot of soil, so cup P is muddy.'),
            o('Khay có cỏ, vì rễ cỏ đẩy đất trôi ra', 'The grass tray: roots push soil out', 'Rễ đan trong đất thì giữ đất hay đẩy đất đi?', 'Do roots woven through soil hold it or push it away?'), // lỗi: hiểu ngược vai trò rễ
            o('Khay có cỏ, vì cỏ làm nước chảy mạnh', 'The grass tray: grass speeds up the water', 'Thân và lá cỏ cản nước hay giúp nước chảy mạnh hơn?', 'Do stems and leaves slow the water or speed it up?'), // lỗi: cỏ làm nước chảy nhanh
            o('Khay đất trống, vì đất ở đó dốc hơn', 'The bare tray: its soil is steeper', 'Đề nói gì về độ dốc của hai khay? Con tìm điều khác nhau giữa chúng.', 'What does the question say about the slopes? Find what differs between the trays.')], // lỗi: bỏ sót điều kiện giữ nguyên
          'Hai khay chỉ khác nhau ở chỗ có cỏ hay không. Trên đồi cũng vậy: cây cối giữ đất, đất ít bị cuốn trôi.', 'The trays differ only in having grass or not. Hills are the same: plants hold the soil so less washes away.', FIG.trays),
        q('b6-pl-roles-de2', 'real-world', 'b6-plants', 1,
          'Em nhỏ nhặt một cành trúc đào có hoa hồng, định dùng làm que khuấy nước chơi đồ hàng. Con nên làm gì?', 'A little child picks up an oleander twig with pink flowers to stir water in a pretend kitchen. What should you do?',
          [
            o('Bảo em bỏ xuống, rửa tay, báo người lớn', 'Get them to drop it, wash hands and tell an adult', 'Mọi phần của trúc đào đều độc.', 'Every part of oleander is poisonous.'),
            o('Cho em chơi, miễn là em không ăn hoa', 'Let them play as long as they do not eat the flowers', 'Chất độc có chỉ nằm ở hoa không? Tay và nước vừa chạm vào thứ gì?', 'Is the poison only in the flowers? What have the hands and the water touched?'), // lỗi: chỉ hoa mới độc
            o('Bứt hết lá đi rồi đưa cành lại cho em', 'Strip off the leaves and give the twig back', 'Bứt lá thì tay con chạm vào nhựa cây. Còn cành thì có độc không?', 'Stripping leaves puts sap on your hands. And is the twig poisonous?'), // lỗi: chỉ lá mới độc
            o('Rửa cành bằng nước rồi cho em chơi tiếp', 'Rinse the twig in water and let them play on', 'Chất độc nằm trong thân cây. Rửa bên ngoài có hết không?', 'The poison is inside the plant. Would rinsing the outside remove it?')], // lỗi: rửa là hết độc
          'Trúc đào và cà độc dược rất độc. Con không hái, không nếm cây lạ; lỡ ai ăn phải thì báo người lớn đưa đi cấp cứu ngay.', 'Oleander and datura are very poisonous. Do not pick or taste unknown plants; if anyone swallows some, tell an adult to get emergency help at once.'),
        q('b6-an-groups-de1', 'explain', 'b6-animals', 3,
          'Con tê tê có lớp vảy cứng trên lưng, nhưng thở bằng phổi và nuôi con bằng sữa. Xếp nó vào nhóm nào?', 'A pangolin has hard scales on its back, but it breathes with lungs and feeds its young with milk. Which group does it belong to?',
          [
            o('Thú', 'Mammals', 'Nuôi con bằng sữa là dấu hiệu riêng của nhóm này.', 'Feeding young with milk is the special sign of this group.'),
            o('Cá', 'Fish', 'Vảy thì hơi giống. Nhưng nó thở bằng gì?', 'The scales look a bit alike. But what does it breathe with?'), // lỗi: có vảy là cá
            o('Bò sát', 'Reptiles', 'Nhiều con nhóm này có vảy khô. Chúng có cho con bú không?', 'Many animals in this group have dry scales. Do they feed their young with milk?'), // lỗi: có vảy là bò sát
            o('Chân khớp', 'Arthropods', 'Nhóm này không có xương sống và chân chia nhiều đốt. Tê tê có như vậy không?', 'This group has no backbone and has jointed legs. Is a pangolin like that?')], // lỗi: lớp cứng bên ngoài là chân khớp
          'Lớp phủ bên ngoài giúp nhận nhóm, nhưng có con vật đặc biệt. Khi dấu hiệu trái nhau, con xem cách thở và cách nuôi con.', 'Body covering helps, but some animals are unusual. When signs disagree, look at how they breathe and feed their young.'),
        q('b6-an-groups-de2', 'compute', 'b6-animals', 1,
          'Cứ 100 loài động vật thì khoảng 95 loài không có xương sống. Một bộ ảnh có 200 loài, chọn đúng theo tỉ lệ đó (giả sử). Bộ ảnh có bao nhiêu loài có xương sống?', 'About 95 out of every 100 animal species have no backbone. A photo set shows 200 species in the same proportion (suppose). How many of them have a backbone?',
          [
            o('10 loài', '10 species', 'Cứ 100 loài có 5 loài có xương sống, 200 loài thì gấp đôi.', 'There are 5 with a backbone in every 100, so twice as many in 200.'),
            o('5 loài', '5 species', 'Số này là của 100 loài. Bộ ảnh có bao nhiêu loài?', 'This is for 100 species. How many are in the photo set?'), // lỗi: quên gấp đôi
            o('95 loài', '95 species', 'Số này là loài không có xương sống trong 100 loài. Con đọc lại câu hỏi.', 'This is the number without a backbone in 100. Read the question again.'), // lỗi: chép số của nhóm kia
            o('190 loài', '190 species', 'Số này là loài không có xương sống. Đề hỏi nhóm còn lại.', 'This is the number without a backbone. The question asks about the other group.')], // lỗi: tính nhầm nhóm
          '100 − 95 = 5, rồi 5 × 2 = 10. Con hay gặp cá, chim, thú, nhưng phần lớn các loài động vật lại không có xương sống.', '100 − 95 = 5, then 5 × 2 = 10. Fish, birds and mammals are familiar, but most animal species have no backbone.'),
        q('b6-an-roles-de1', 'explain', 'b6-animals', 1,
          'Trên một cây cần ong thụ phấn, hai cành có số hoa như nhau. Một cành bọc lưới thưa, ong không vào được nhưng nắng gió vẫn lọt qua. Số quả như hình (giả sử). Vì sao hai cành khác nhau?', 'On a tree that needs bees for pollination, two branches have the same number of flowers. One is wrapped in a loose net that keeps bees out but lets sun and wind in. The picture shows the fruits (made-up data). Why do the branches differ?',
          [
            o('Hoa trong lưới ít được thụ phấn', 'Flowers in the net were hardly pollinated', 'Ong không vào được nên ít hoa kết quả.', 'Bees could not get in, so few flowers became fruit.'),
            o('Lưới che hết nắng của cành cây', 'The net kept all the sunlight out', 'Con đọc lại đề xem nắng có lọt qua lưới không.', 'Read again whether sunlight gets through the net.'), // lỗi: bỏ qua dữ kiện
            o('Ong ăn mất hoa ở cành không bọc', 'Bees ate the flowers on the open branch', 'Cành không bọc được nhiều hay ít quả hơn? Ong hút gì ở hoa?', 'Did the open branch get more or fewer fruits? What do bees take from flowers?'), // lỗi: coi ong có hại
            o('Cành bọc lưới lúc đầu ít hoa hơn', 'The netted branch had fewer flowers', 'Con đọc lại đề xem số hoa lúc đầu của hai cành thế nào.', 'Read again how many flowers the two branches had at first.')], // lỗi: bỏ qua điều kiện bằng nhau
          'Ong đi hút mật và giúp hoa thụ phấn. Hoa được thụ phấn thì mới dễ kết quả, nên ong là con vật có ích.', 'Bees collect nectar and pollinate flowers on the way. Pollinated flowers can form fruit, so bees are helpful animals.', FIG.pollen),
        q('b6-an-roles-de2', 'real-world', 'b6-animals', 3,
          'Nhà Lâm luôn rửa tay, rửa sạch rau và uống nước đun sôi, nhưng hay ăn thịt lợn còn đỏ bên trong. Nhà Lâm nên sửa điều gì để phòng sán trong thịt?', 'Lam’s family always washes hands and vegetables and drinks boiled water, but they often eat pork that is still red inside. What should they change to avoid tapeworm from meat?',
          [
            o('Nấu thịt chín kĩ rồi mới ăn', 'Cook the pork right through', 'Thịt lợn gạo chưa chín có thể mang ấu trùng sán.', 'Undercooked infected pork can carry young tapeworms.'),
            o('Rửa tay lâu hơn trước bữa ăn', 'Wash hands longer before meals', 'Rửa tay chặn trứng sán bám ở tay. Còn sán nằm trong miếng thịt thì sao?', 'Hand washing stops eggs on the hands. What about tapeworm inside the meat?'), // lỗi: một cách phòng cho mọi đường
            o('Tự uống thuốc tẩy giun mỗi ngày', 'Take worming tablets every day', 'Thuốc phải do người lớn và nhân viên y tế quyết định. Con tìm cách chặn sán ngay từ bếp.', 'Medicine is for adults and health workers to decide. Find a way to stop it in the kitchen.'), // lỗi: uống thuốc thay phòng bệnh
            o('Rửa thịt nhiều lần bằng nước sạch', 'Rinse the pork many times in clean water', 'Nước chỉ rửa mặt ngoài. Sán ở bên trong thịt thì làm sao?', 'Water only cleans the outside. What about tapeworm inside the meat?')], // lỗi: rửa là sạch bên trong
          'Mỗi đường lây cần một cách chặn. Rửa tay, rửa rau chặn trứng sán; nấu chín kĩ chặn sán trong thịt.', 'Each route needs its own barrier. Washing hands and vegetables blocks the eggs; cooking well blocks tapeworm in meat.')
      ]
    },
    { id: 'sinh6-ot-da-dang-thuc-dia', title: { vi: 'Sinh học 6 · Đa dạng sinh học và thực địa', en: 'Biology 6 · Biodiversity and field work' }, goal: GOAL,
      levels: [
        lv('b6-bd-what', 'Đa dạng sinh học ở từng nơi', 'Biodiversity in different places'),
        lv('b6-bd-protect', 'Bảo vệ đa dạng sinh học', 'Protecting biodiversity'),
        lv('b6-lf-groups', 'Xếp nhóm theo mẫu thật', 'Sorting real samples'),
        lv('b6-lf-fieldwork', 'Đi thực địa, ghi chép và an toàn', 'Field trips, records and safety')],
      questions: [
        q('b6-bd-what-de1', 'explain', 'b6-biodiversity', 1,
          'Bảng ghi số cá đếm được trong cùng một ao (giả sử). Từ năm 1 tới năm 2, đa dạng sinh học về cá của ao thay đổi thế nào?', 'The table gives the fish counted in one pond (made-up data). How did the pond’s fish biodiversity change from year 1 to year 2?',
          [
            o('Giảm, vì chỉ còn thấy hai loài', 'Down: only two species were found', 'Năm 1 có bốn loài, năm 2 không còn thấy cá chép và cá trê.', 'There were four species in year 1; carp and catfish were gone in year 2.'),
            o('Tăng, vì tổng số cá nhiều hơn', 'Up: there were more fish in all', 'Tổng số tăng là do cá rô. Con đếm số loài ở mỗi năm.', 'The total rose because of the perch. Count the species in each year.'), // lỗi: đếm con thay vì đếm loài
            o('Không đổi, vì vẫn là ao cũ', 'No change: it is the same pond', 'Nơi thì vẫn vậy. Con so xem năm sau có loài nào biến mất không.', 'The place is the same. See whether any species disappeared.'), // lỗi: chỉ xét nơi sống
            o('Giảm, vì cá rô bị ít đi', 'Down: there were fewer perch', 'Con đọc lại hàng cá rô: 20 rồi tới bao nhiêu?', 'Read the perch row again: 20, then what?')], // lỗi: đọc sai bảng
          'Muốn so đa dạng sinh học, con nhìn số loài trước. Một loài đông lên không bù được những loài đã mất.', 'To compare biodiversity, look at the number of species first. One species growing in number does not make up for lost ones.', FIG.pondYears),
        q('b6-bd-what-de2', 'explain', 'b6-biodiversity', 0,
          'Bảng ghi số đo của ba nơi trong một năm (giả sử). So với Z, hai nơi X và Y đều ít loài cây. Lí do chính ở mỗi nơi là gì?', 'The table gives yearly figures for three places (made-up data). Compared with Z, both X and Y have few plant species. What is the main reason in each place?',
          [
            o('X quá ít nước, Y quá lạnh', 'X has too little water, Y is too cold', 'X nóng như Z nhưng hầu như không mưa. Y lạnh dưới 0 °C.', 'X is as warm as Z but has almost no rain. Y is below 0 °C.'),
            o('X quá lạnh, Y quá ít nước', 'X is too cold, Y has too little water', 'Con đọc lại cột nhiệt độ: nơi nào dưới 0 °C?', 'Read the temperature column again: which place is below 0 °C?'), // lỗi: đọc đảo hai hàng
            o('Cả X và Y đều quá nóng', 'Both X and Y are too hot', 'Z cũng nóng mà có 900 loài. Còn Y thì có nóng không?', 'Z is hot too, yet has 900 species. And is Y hot at all?'), // lỗi: đổ cho cái nóng
            o('Cả X và Y đều quá nhiều mưa', 'Both X and Y have too much rain', 'Nơi mưa nhiều nhất là nơi nào, và ở đó có bao nhiêu loài?', 'Which place has the most rain, and how many species live there?')], // lỗi: đọc ngược cột mưa
          'Nơi vừa ấm vừa đủ nước thường có nhiều loài. Hoang mạc thiếu nước, vùng gần cực thì quá lạnh.', 'Places that are warm and have enough water often have many species. Deserts lack water; places near the poles are too cold.', FIG.places),
        q('b6-bd-protect-de1', 'real-world', 'b6-biodiversity', 2,
          'Một xã có quả đồi trọc bên cạnh khu rừng già. Việc nào vừa giúp người dân, vừa thêm chỗ sống cho nhiều loài?', 'A village has a bare hill next to an old forest. Which plan helps the villagers and also gives many species more places to live?',
          [
            o('Trồng nhiều loài cây rừng trên đồi trọc', 'Plant many kinds of forest trees on the bare hill', 'Cây giữ đất, còn nhiều loài cây thì có nhiều loại thức ăn và chỗ ở.', 'Trees hold the soil, and many kinds of trees give many kinds of food and shelter.'),
            o('Chặt rừng già để trồng một loài cây lấy gỗ', 'Cut the old forest to grow one kind of timber tree', 'Rừng già mất thì các con vật ở đó sống nhờ đâu?', 'If the old forest goes, where do its animals live?'), // lỗi: rừng trồng thay được rừng già
            o('Thả một loài thú lạ từ nơi khác về khu rừng', 'Release an unfamiliar animal from far away there', 'Con vật lạ có thể mang bệnh hoặc giành thức ăn. Nơi sống có thêm không?', 'A strange animal may bring disease or take food. Does that add places to live?'), // lỗi: thêm loài lạ là tốt
            o('Đưa thú trong rừng già về nuôi ở từng nhà', 'Bring the forest animals home to raise in the village', 'Rừng vắng thú thì có đa dạng hơn không? Thú cần nơi sống của chúng.', 'Is a forest without animals more diverse? Animals need their own homes.')], // lỗi: nuôi nhốt là bảo vệ
          'Giữ phần rừng còn lại và trồng thêm nhiều loài cây là cách bảo vệ tốt. Rừng còn giúp bớt lũ quét, sạt lở.', 'Keeping the old forest and planting many kinds of trees is good protection. Forests also reduce flash floods and landslides.'),
        q('b6-bd-protect-de2', 'explain', 'b6-biodiversity', 3,
          'Đồ thị ghi số chim của một loài quý hiếm (giả sử). Người ta lập khu bảo tồn vào cuối năm 3. Nhận xét nào đúng với đồ thị?', 'The graph shows the number of birds of a rare species (made-up data). A reserve was set up at the end of year 3. Which statement fits the graph?',
          [
            o('Từ năm 4, số chim tăng dần trở lại', 'From year 4 the number slowly goes up again', 'Số chim là 16, rồi 18, 25, 34.', 'The numbers go 16, then 18, 25, 34.'),
            o('Lập khu bảo tồn rồi, chim vẫn giảm mãi', 'After the reserve, the number keeps falling', 'Con xem phần đồ thị bên phải vạch xanh: đường đi lên hay đi xuống?', 'Look to the right of the green line: does the graph go up or down?'), // lỗi: đọc nhầm phần trước vạch
            o('Tới năm 6, chim đã đông hơn năm 1', 'By year 6 there are more birds than in year 1', 'Con so độ cao của chấm đầu và chấm cuối.', 'Compare the heights of the first and last dots.'), // lỗi: tăng là đã hồi phục đủ
            o('Suốt sáu năm, số chim đều tăng lên', 'The number rises in all six years', 'Con đọc ba chấm đầu: 40, 28, 16.', 'Read the first three dots: 40, 28, 16.')], // lỗi: chỉ nhìn đoạn cuối
          'Khu bảo tồn giữ nơi sống và cấm săn bắt, nên loài quý hiếm có cơ hội đông trở lại. Việc này cần nhiều năm.', 'A reserve protects the habitat and bans hunting, so a rare species has a chance to recover. It takes many years.', FIG.birds),
        q('b6-lf-groups-de1', 'explain', 'b6-lab-field', 1,
          'Nhóm Sen có bốn mẫu như hình. Mẫu nào là của cây hạt kín?', 'Sen’s group has the four samples shown. Which one comes from an angiosperm?',
          [
            o('Mẫu B', 'Sample B', 'Hạt nằm bên trong vỏ quả.', 'The seeds are inside a fruit.'),
            o('Mẫu A', 'Sample A', 'Các đốm nâu dưới lá là ổ bào tử. Cây hạt kín có dùng bào tử như vậy không?', 'The brown spots under the leaf are spore cases. Do angiosperms use spores like that?'), // lỗi: nhầm ổ bào tử với hạt
            o('Mẫu C', 'Sample C', 'Mẫu này có hạt thật. Nhưng hạt được bọc kín hay nằm lộ trên vảy?', 'This one does have seeds. But are they wrapped up or lying open on scales?'), // lỗi: có hạt là hạt kín
            o('Mẫu D', 'Sample D', 'Cái túi ở ngọn chứa bào tử, sợi ở gốc là rễ giả. Đó là nhóm nào?', 'The case on top holds spores and the threads are rhizoids. Which group is that?')], // lỗi: nhầm túi bào tử với quả
          'Con tìm bộ phận sinh sản: đốm bào tử, túi bào tử, nón hay quả. Dấu hiệu này đáng tin hơn màu lá hay chiều cao.', 'Look for the parts used to reproduce: spore spots, spore cases, cones or fruit. They are more reliable than leaf colour or height.', FIG.samples),
        q('b6-lf-groups-de2', 'explain', 'b6-lab-field', 0,
          'Trong sổ thực địa, nhóm Bảo ghi dấu hiệu của bốn con vật như hình. Con nào thuộc nhóm Chân khớp?', 'In their field notebook, Bao’s group wrote down signs of four animals, as shown. Which one is an arthropod?',
          [
            o('Con 1', 'Animal 1', 'Chân gồm nhiều đốt nối nhau là dấu hiệu của nhóm này.', 'Legs made of many joined parts are the sign of this group.'),
            o('Con 2', 'Animal 2', 'Thân mềm có vỏ xoắn giống con ốc. Nhóm Chân khớp có dấu hiệu gì ở chân?', 'A soft body with a coiled shell is like a snail. What is special about arthropod legs?'), // lỗi: có vỏ là chân khớp
            o('Con 3', 'Animal 3', 'Ở đây thân chia đốt chứ không phải chân. Con vật này có chân không?', 'Here the body has rings, not the legs. Does this animal have legs?'), // lỗi: nhầm giun đốt với chân khớp
            o('Con 4', 'Animal 4', 'Da trơn ẩm, bốn chân thì giống con ếch. Ếch có xương sống không?', 'Smooth moist skin and four legs are like a frog. Does a frog have a backbone?')], // lỗi: có chân là chân khớp
          'Tên “Chân khớp” nói về chân: chân chia nhiều đốt, nối bằng khớp. Thân nhiều đốt mà không có chân như giun đất là giun đốt.', '“Arthropod” is about the legs: they are made of many parts joined together. A ringed body with no legs, like an earthworm, is an annelid.', FIG.notebook),
        q('b6-lf-fieldwork-de1', 'real-world', 'b6-lab-field', 3,
          'Nhóm Linh bắt một con châu chấu ở bãi cỏ sau trường để quan sát. Xem xong thì nên làm gì với nó?', 'Linh’s group catches a grasshopper on the grass behind the school to look at it. What should they do with it afterwards?',
          [
            o('Thả về đúng bãi cỏ đã bắt', 'Let it go on the same grass', 'Ở đó có sẵn thức ăn và chỗ ẩn của nó.', 'Its food and hiding places are there.'),
            o('Thả sang khu rừng xa cho rộng', 'Take it to a big forest far away', 'Rộng hơn nhưng lạ. Châu chấu quen sống và kiếm ăn ở đâu?', 'It is bigger but strange. Where is the grasshopper used to living and feeding?'), // lỗi: rộng hơn là tốt hơn
            o('Giữ trong lọ kín làm mẫu vật', 'Keep it in a closed jar as a sample', 'Trong lọ kín nó sống được không? Muốn giữ thông tin thì con có thể chụp ảnh.', 'Can it live in a closed jar? To keep the information you could take a photo.'), // lỗi: giữ sinh vật thay vì ảnh
            o('Thả xuống ao gần đó cho mát', 'Put it in the pond nearby', 'Châu chấu có sống dưới nước không?', 'Does a grasshopper live in water?')], // lỗi: sai nơi sống
          'Xem xong, con thả con vật về đúng chỗ đã bắt. Ảnh và ghi chép đã giữ lại thông tin cho con.', 'When you finish, return the animal to where you caught it. Photos and notes keep the information for you.'),
        q('b6-lf-fieldwork-de2', 'find-error', 'b6-lab-field', 2,
          'Nhìn sổ đếm bướm trong hình, My viết: “Lần 2 nhiều bướm hơn lần 1.” Vì sao kết luận này chưa chắc?', 'Looking at the butterfly count shown, My writes, “There were more butterflies on visit 2 than on visit 1.” Why is this not certain?',
          [
            o('Sổ chưa ghi lần 2 đếm trong bao lâu', 'The notes do not say how long visit 2 took', 'Đếm lâu hơn thì có thể gặp nhiều con hơn.', 'Counting for longer can mean meeting more butterflies.'),
            o('Hai lần đếm ở hai nơi khác nhau', 'The two counts were in different places', 'Con đọc lại cột nơi đếm trong sổ.', 'Read the place column in the notes again.'), // lỗi: đọc sai bảng
            o('Phải bắt hết bướm thì mới đếm được', 'You must catch every butterfly to count them', 'Đếm bằng mắt hay qua ảnh cũng được mà bướm vẫn yên. Con xem ô nào trong sổ còn trống.', 'You can count by eye or from photos and leave them in peace. See which box is empty.'), // lỗi: phải bắt mới đếm
            o('Sổ thiếu tên của từng con bướm', 'The notes do not name each butterfly', 'Muốn so số lượng thì có cần tên từng con không? Con tìm ô còn trống.', 'Do you need each one’s name to compare numbers? Find the empty box.')], // lỗi: đòi thông tin không cần
          'Muốn so hai lần đếm, con cần đếm cùng nơi, trong thời gian như nhau, và ghi đủ vào sổ ngay lúc đó.', 'To compare two counts, count in the same place for the same length of time, and write everything down then and there.', FIG.count)
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc6: KL.sinh6OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);
