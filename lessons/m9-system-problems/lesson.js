/* [Opus] m9-system-problems - Giải bài toán bằng cách lập hệ phương trình (Toán 9, Chương I). New lesson, 26/12/2026.
 * Original text and figures; the textbook is used only for scope, order of the steps and terminology. No outside facts: every story is made up ("giả sử").
 * The solving algorithm belongs to m9-linear-systems; here the work is words -> table -> two equations -> an answer that fits the story.
 * Learning part: x + y = 200, 1,2x + 1,1y = 232 -> (120; 80), asked 144 and 88 · 1/x + 1/y = 1/6, 2/x + 3/y = 2/5 -> (10; 15)
 * Questions: c1 x − 2 = y + 2, x + y = 80 -> (42; 38) · c2 x + y = 14, x − y = 6 -> (10; 4), not a digit · p1 2/x + 7/y = 1, e.g. (4; 14)
 *   p2 x + y = 98, x/1,25 + y/0,8 = 100 -> (50; 48) · p3 x + y = 500, 0,8x + 0,9y = 430 -> (200; 300) · p4 x = 2y + 1, x − y = 4 -> (7; 3)
 *   p5 x + y = 12, x − y = 9 -> (10,5; 1,5), drifting 36 : 1,5 = 24 h · a1 y = 4x + 6, y = 5(x − 1) -> (11; 50)
 *   a2 1/x + 1/y = 1/12, 4/x + 9/y = 1/2 -> (20; 30) · a3 x + y = 50, 1,15x + 0,9y = 51 -> (24; 26), but 27,6 and 23,4 people
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c';
  var A = '#93c5fd', B = '#fdba74', A2 = '#2563eb', B2 = '#ea580c', PAPER = '#ffffff', WATER = '#bae6fd';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor }); }
  /** a formula: one string; the decimal comma becomes a point in English */
  function F(x, y, s, color, size, anchor) { return lab(x, y, s, s.replace(/(\d),(\d)/g, '$1.$2'), color, size, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, cls, stroke) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + h + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>';
  }
  function path(d, color, w, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  /** a bracket under a bar, from x1 to x2 */
  function under(x1, x2, y) { return path('M' + r1(x1) + ',' + y + ' V' + (y + 10) + ' H' + r1(x2) + ' V' + y, MUTED, 3); }

  /* ---------- hook: a wall and two painters, times only ---------- */
  function roller(x, y, color) { return '<rect x="' + (x - 24) + '" y="' + y + '" width="48" height="16" rx="6" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' + path('M' + (x + 24) + ',' + (y + 8) + ' H' + (x + 34) + ' V' + (y + 28) + ' H' + x + ' V' + (y + 52), INK, 4); }
  var hookPic = card(rect(30, 76, 340, 104, '#fde68a') + path('M30,102 H370 M30,128 H370 M30,154 H370 M86,76 V102 M200,76 V102 M314,76 V102 M143,102 V128 M257,102 V128 M86,128 V154 M200,128 V154 M314,128 V154 M143,154 V180 M257,154 V180', '#d6a756', 2) +
    roller(100, 98, A2) + roller(300, 98, B2) + lab(100, 32, 'Bác Nam 3 giờ', 'Mr Nam 3 hours', BLUE) + lab(300, 32, 'Chú Huy 6 giờ', 'Mr Huy 6 hours', ORANGE) + lab(200, 210, 'Cùng sơn thì mấy giờ?', 'How long together?', RED), 246);

  /* ---------- chain 1: percent, bars drawn to one scale (1,4 px a kilogram) ---------- */
  var K = 1.4, X0 = 38;
  var unknowns = card(lab(200, 30, 'Tháng trước (kg)', 'Last month (kg)') + rect(56, 70, 120, 48, A) + rect(224, 70, 120, 48, B) + F(116, 102, 'x', BLUE, 24) + F(284, 102, 'y', ORANGE, 24) +
    lab(116, 148, 'Lớp 9A', 'Class 9A', BLUE) + lab(284, 148, 'Lớp 9B', 'Class 9B', ORANGE), 186);
  var last = card(lab(200, 30, 'Tháng trước (kg)', 'Last month (kg)') + rect(X0, 66, 120 * K, 48, A, 'last') + rect(X0 + 120 * K, 66, 80 * K, 48, B, 'last') + F(X0 + 60 * K, 98, 'x', BLUE, 24) + F(X0 + 160 * K, 98, 'y', ORANGE, 24) +
    under(X0, X0 + 200 * K, 122) + F(X0 + 100 * K, 158, '200') + F(200, 198, 'x + y = 200', GREEN, 24), 214);
  var grown = (function () {
    var x = X0, s = '';
    [[120, A, 'now'], [24, A2, 'more'], [80, B, 'now'], [8, B2, 'more']].forEach(function (p) { s += rect(x, 66, p[0] * K, 48, p[1], p[2]); x += p[0] * K; });
    return card(lab(200, 30, 'Tháng này (kg)', 'This month (kg)') + s + F(X0 + 60 * K, 98, 'x', BLUE, 24) + F(X0 + 184 * K, 98, 'y', ORANGE, 24) + under(X0, X0 + 144 * K - 3, 122) + under(X0 + 144 * K + 3, x, 122) +
      F(X0 + 72 * K, 158, '1,2x', BLUE, 23) + F(X0 + 188 * K, 158, '1,1y', ORANGE, 23) + F(200, 214, '1,2x + 1,1y = 232', GREEN, 24), 254);
  })();
  function cell(x, y, w, h, fill, inner) { return rect(x, y, w, h, fill, null, MUTED) + inner; }
  var table = card((function () {
    var xs = [8, 176, 246, 318], w = [168, 70, 72, 74], s = '';
    [['', ''], ['Tháng trước', 'Last month'], ['Tháng này', 'This month']].forEach(function (n, r) {
      var y = 12 + r * 64, vals = [['9A', '9B', null], ['x', 'y', '200'], ['1,2x', '1,1y', '232']][r];
      s += cell(xs[0], y, w[0], 64, r ? '#eff6ff' : '#dbeafe', r ? lab(92, y + 27, n[0], n[1]) : lab(92, y + 27, 'Đơn vị kg', 'In kg', MUTED));
      vals.forEach(function (v, i) { var cx = xs[i + 1] + w[i + 1] / 2; s += cell(xs[i + 1], y, w[i + 1], 64, r ? PAPER : '#dbeafe', v === null ? lab(cx, y + 27, 'Tổng', 'Total') : F(cx, y + 27, v, i === 0 ? BLUE : i === 1 ? ORANGE : GREEN)); });
    });
    return s;
  })(), 216);
  var asked = card(lab(200, 30, 'Tháng này (kg)', 'This month (kg)') + rect(X0, 66, 144 * K, 48, A, 'ans') + rect(X0 + 144 * K, 66, 88 * K, 48, B, 'ans') + F(X0 + 72 * K, 98, '144', BLUE, 24) + F(X0 + 188 * K, 98, '88', ORANGE, 24) +
    under(X0, X0 + 232 * K, 122) + F(X0 + 116 * K, 158, '144 + 88 = 232', GREEN, 24), 178);

  /* ---------- chain 2: shared work, the fence is a bar 330 wide ---------- */
  var FX = 35, FW = 330;
  function fence(y, parts) { var x = FX, s = rect(FX, y, FW, 46, PAPER, 'fence'); parts.forEach(function (p) { s += rect(x, y, p[0] * FW, 46, p[1], 'part'); x += p[0] * FW; }); return s; }
  var oneHour = card(lab(200, 30, 'Mỗi giờ An sơn', 'An paints each hour', BLUE) + fence(64, [[1 / 10, A]]) + F(52, 140, '1/x', BLUE, 24) + lab(200, 180, 'Mỗi giờ Bình sơn', 'Binh paints each hour', ORANGE) + fence(214, [[1 / 15, B]]) + F(47, 290, '1/y', ORANGE, 24), 304);
  var together = card(lab(200, 30, 'Mỗi giờ cả hai sơn', 'Both, each hour') + fence(64, [[1 / 10, A], [1 / 15, B]]) +
    path([2, 3, 4, 5].map(function (i) { return 'M' + (FX + i * FW / 6) + ',64 V110'; }).join(' '), MUTED, 2, null, ' stroke-dasharray="5 5"') + under(FX, FX + FW / 6, 118) + F(63, 156, '1/6', GREEN, 24) + F(200, 194, '1/x + 1/y = 1/6', GREEN, 24), 210);
  var parts = card(lab(200, 30, 'An 2 giờ, Bình 3 giờ', 'An 2 hours, Binh 3 hours') + fence(64, [[1 / 10, A], [1 / 10, A], [1 / 15, B], [1 / 15, B], [1 / 15, B]]) + under(FX, FX + FW * 2 / 5, 118) + F(FX + FW / 5, 156, '2/5', GREEN, 24) + F(200, 194, '2/x + 3/y = 2/5', GREEN, 24), 210);
  var renamed = card(rect(75, 14, 250, 88, PAPER, null, MUTED) + F(200, 48, '1/x + 1/y = 1/6') + F(200, 86, '2/x + 3/y = 2/5') + F(100, 142, 'u = 1/x', BLUE) + arrow(200, 116, 200, 156, GREEN) + F(300, 142, 'v = 1/y', ORANGE) +
    rect(75, 170, 250, 88, '#f0fdf4', null, GREEN) + F(200, 204, 'u + v = 1/6') + F(200, 242, '2u + 3v = 2/5'), 272);
  var alone = card(F(104, 42, 'u = 1/10', BLUE, 23) + F(296, 42, 'v = 1/15', ORANGE, 23) + arrow(104, 58, 104, 92, GREEN) + arrow(296, 58, 296, 92, GREEN) + rect(16, 104, 176, 60, A) + rect(208, 104, 176, 60, B) +
    lab(104, 130, 'An 10 giờ', 'An 10 hours', INK) + lab(296, 130, 'Bình 15 giờ', 'Binh 15 hours', INK), 182);

  /* ---------- chain 3: digits, river, discount ---------- */
  var rods = card((function () {
    var s = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 10; j++) s += rect(40 + i * 30, 20 + j * 13, 20, 13, A, 'unit-ten');
    for (i = 0; i < 7; i++) s += rect(240 + (i % 4) * 32, 60 + Math.floor(i / 4) * 34, 20, 20, B, 'unit-one');
    return s;
  })() + lab(95, 180, '4 chục', '4 tens', BLUE) + lab(298, 180, '7 đơn vị', '7 units', ORANGE) + F(200, 236, '47 = 10 · 4 + 7', GREEN, 24), 252);
  function digit(x, y, s, fill, color) { return '<rect x="' + x + '" y="' + y + '" width="54" height="58" rx="8" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + F(x + 27, y + 38, s, color, 28); }
  var swap = card(digit(40, 28, 'x', '#eff6ff', BLUE) + digit(98, 28, 'y', '#fff7ed', ORANGE) + arrow(168, 57, 230, 57, GREEN) + digit(248, 28, 'y', '#fff7ed', ORANGE) + digit(306, 28, 'x', '#eff6ff', BLUE) + F(96, 122, '10x + y', INK, 24) + F(304, 122, '10y + x', INK, 24), 142);
  function boat(x, y, dir) { return '<g transform="translate(' + x + ' ' + y + ')">' + path('M-34,0 H34 L24,16 H-24 Z', INK, 2, '#f97316') + path(dir > 0 ? 'M-16,0 V-16 H6 L14,0' : 'M16,0 V-16 H-6 L-14,0', INK, 2, PAPER) + '</g>'; }
  function waves(y) { return path('M20,' + y + ' q10,-8 20,0 q10,8 20,0 M330,' + y + ' q10,-8 20,0 q10,8 20,0', '#0284c7', 3); }
  var river = card(lab(200, 28, 'Nước chảy y km/h', 'Current y km/h', '#0369a1') + arrow(130, 66, 270, 66, '#0284c7') +
    '<rect x="0" y="82" width="400" height="60" fill="' + WATER + '"/><rect x="0" y="194" width="400" height="60" fill="' + WATER + '"/>' + waves(126) + waves(238) +
    boat(130, 110, 1) + arrow(176, 112, 290, 112, GREEN) + lab(200, 164, 'Xuôi dòng x + y', 'Downstream x + y', GREEN) + boat(270, 222, -1) + arrow(224, 224, 156, 224, RED) + lab(200, 276, 'Ngược dòng x − y', 'Upstream x − y', RED), 312);
  var discount = card(rect(35, 60, 330 * 0.85, 62, A, 'pay') + rect(35 + 330 * 0.85, 60, 330 * 0.15, 62, PAPER, 'cut') + path('M' + (41 + 330 * 0.85) + ',116 L359,66', RED, 3) + under(35, 365, 130) + F(200, 168, 'x', INK, 24) +
    F(175, 88, '0,85x', BLUE, 24) + lab(150, 28, 'Con trả 85%', 'You pay 85%', BLUE) + lab(336, 28, 'Bớt 15%', '15% off', RED), 184);

  /* ---------- summary ---------- */
  var summaryPic = card([['Lời kể', 'The story', '#fef3c7'], ['Bảng', 'A table', '#dbeafe'], ['Hệ phương trình', 'The system', '#dbeafe'], ['Nghiệm (x; y)', 'Solution (x, y)', '#ede9fe'], ['Câu trả lời', 'The answer', '#dcfce7']].map(function (b, i) {
    var y = 10 + i * 118, how = [['Chọn hai ẩn, điều kiện', 'Choose two unknowns'], ['Mỗi dòng một phương trình', 'One equation per row'], ['Thế hoặc cộng', 'Substitute or add'], ['Khớp với đề không?', 'Does it fit the story?']][i];
    return '<rect x="60" y="' + y + '" width="280" height="58" rx="12" fill="' + b[2] + '" stroke="' + INK + '" stroke-width="2"/>' + lab(200, y + 26, b[0], b[1]) + (how ? arrow(26, y + 62, 26, y + 114, GREEN) + lab(44, y + 84, how[0], how[1], GREEN, 22, 'start') : '');
  }).join(''), 552);

  /* ---------- question figures ---------- */
  function tap(x, color) { return path('M' + (x - 34) + ',40 H' + x + ' V58', color, 12) + path('M' + (x - 16) + ',26 H' + (x + 6) + ' M' + (x - 5) + ',26 V38', INK, 4); }
  var tank = card(tap(140, A2) + tap(280, B2) + lab(60, 46, 'Vòi A', 'Tap A', BLUE) + lab(334, 46, 'Vòi B', 'Tap B', ORANGE) + path('M140,66 V150', '#38bdf8', 5) + path('M280,66 V150', '#38bdf8', 5) + rect(92, 150, 236, 44, WATER, null, 'none') + path('M90,96 V196 H330 V96', INK, 4), 212);
  var drift = card('<rect x="0" y="70" width="400" height="84" fill="' + WATER + '"/>' + waves(136) + boat(120, 104, 1) + path('M176,112 H262', '#0284c7', 4, null, ' stroke-dasharray="10 9"') + arrow(262, 112, 284, 112, '#0284c7', 4) +
    lab(200, 32, 'Tắt máy, trôi theo dòng', 'Engine off, drifting', '#0369a1') + under(30, 370, 162) + F(200, 198, '36 km'), 214);
  function seats(cx, cy, n) {
    var s = '<rect class="table" x="' + (cx - 24) + '" y="' + (cy - 14) + '" width="48" height="28" rx="6" fill="#d6a756" stroke="' + INK + '" stroke-width="2"/>';
    [[-14, -26], [14, -26], [-14, 26], [14, 26], [38, 0]].slice(0, n).forEach(function (p) { s += '<circle class="pupil" cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="8" fill="' + A2 + '"/>'; });
    return s;
  }
  /* p2: two years drawn to one scale (3,2 px a child): 40 + 60, then 50 + 48; the values stay hidden */
  var camp = card(lab(200, 28, 'Năm ngoái: 100 bạn', 'Last year: 100 children') + rect(40, 62, 128, 44, A) + rect(168, 62, 192, 44, B) + F(104, 92, '?', BLUE, 24) + F(264, 92, '?', ORANGE, 24) +
    arrow(104, 114, 104, 150, BLUE) + arrow(264, 114, 264, 150, ORANGE) + F(158, 139, '+25%', BLUE) + F(322, 139, '−20%', ORANGE) +
    rect(40, 158, 160, 44, A) + rect(200, 158, 153.6, 44, B) + F(120, 188, 'x', BLUE, 24) + F(277, 188, 'y', ORANGE, 24) + lab(200, 232, 'Năm nay: 98 bạn', 'This year: 98 children'), 270);
  function dots(x, y) { return [0, 12, 24].map(function (d) { return '<circle cx="' + (x + d) + '" cy="' + y + '" r="3" fill="' + INK + '"/>'; }).join(''); }
  var tables = card(lab(200, 28, 'Mỗi bàn 4 bạn', '4 at each table', BLUE) + seats(50, 100, 4) + seats(130, 100, 4) + dots(180, 100) + seats(248, 100, 4) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle class="waiting" cx="' + (320 + (i % 3) * 24) + '" cy="' + (88 + Math.floor(i / 3) * 24) + '" r="8" fill="' + RED + '"/>'; }).join('') +
    lab(200, 172, 'Mỗi bàn 5 bạn', '5 at each table', BLUE) + seats(50, 244, 5) + seats(140, 244, 5) + dots(198, 244) + seats(262, 244, 5) + seats(350, 244, 0), 286);

  function mc(id, kind, prompt, at, options, explain, figure) {   // options: [text, feedback]; at = place of the right one
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o, i) { var v = { text: o[0], feedback: o[1] }; if (i === at) v.correct = true; return v; }) };
    if (figure) out.figure = figure;
    return out;
  }
  function e(s) { return q(s, s.replace(/(\d),(\d)/g, '$1.$2')); }

  var unkAlt = q('Hai thanh của tháng trước: lớp 9A ghi x (kg), lớp 9B ghi y (kg).', 'Two bars for last month: class 9A is x (kg), class 9B is y (kg).');
  var tableAlt = q('Bảng có hai dòng. Tháng trước: x, y, tổng 200. Tháng này: 1,2x, 1,1y, tổng 232.', 'A table with two rows. Last month: x, y, total 200. This month: 1.2x, 1.1y, total 232.');
  var togetherAlt = q('Hàng rào chia sáu phần. Một phần gồm mảnh xanh của An và mảnh cam của Bình. 1/x + 1/y = 1/6.', 'A fence in six parts. One part is An’s blue piece and Binh’s orange piece. 1/x + 1/y = 1/6.');
  var riverAlt = q('Nước chảy sang phải y km/h. Thuyền xuôi dòng đi x + y, thuyền ngược dòng đi x − y.', 'The current runs right at y km/h. The boat going downstream does x + y, the one going upstream x − y.');
  var askedAlt = q('Thanh tháng này gồm 144 kg của 9A và 88 kg của 9B, cộng lại 232 kg.', 'This month’s bar: 144 kg for 9A and 88 kg for 9B, 232 kg in all.');

  KL.registerLesson({
    id: 'm9-system-problems', version: 1, minutes: 35,
    summary: q('Khó nhất là biến lời kể thành hai phương trình. Con dùng bảng làm cầu nối, giải hệ, rồi xem kết quả có khớp với chuyện thật không.',
      'The hard part is turning a story into two equations. Use a table as the bridge, solve the system, then see whether the result fits the story.'),
    terms: [q('lập hệ phương trình', 'setting up a system of equations'), q('ẩn', 'unknown'), q('điều kiện của ẩn', 'condition on the unknown'), q('năng suất', 'work rate'),
      q('xuôi dòng', 'downstream'), q('ngược dòng', 'upstream'), q('giá niêm yết', 'list price')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-26',
        title: { vi: 'Giải bài toán bằng cách lập hệ phương trình, lớp 9 mới', en: 'Solving problems by setting up a system, grade 9' }, url: 'https://www.youtube.com/watch?v=PSP_47L3jfY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-26',
        title: { vi: 'Bài toán năng suất giải bằng cách lập hệ phương trình', en: 'Work-rate problems solved with a system' }, url: 'https://www.youtube.com/watch?v=uTuw9KxOI_4' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-12-26',
        title: { vi: 'Ví dụ lập hệ phương trình bậc nhất (tiếng Anh)', en: 'Setting up systems of linear equations example' }, url: 'https://www.youtube.com/watch?v=pL4PXSXH-R8' }
    ],
    steps: {
      hook: {
        scenario: q('Bác Nam sơn một mình bức tường này hết 3 giờ. Chú Huy sơn một mình thì hết 6 giờ. Hôm nay hai người cùng sơn, ai cũng làm đều tay như mọi khi.',
          'Mr Nam paints this wall alone in 3 hours. Mr Huy needs 6 hours alone. Today they paint it together, each at the usual steady pace.'),
        figure: { svg: hookPic, alt: q('Bức tường gạch và hai con lăn sơn. Bác Nam 3 giờ, chú Huy 6 giờ, cùng sơn thì mấy giờ?', 'A brick wall and two paint rollers. Mr Nam 3 hours, Mr Huy 6 hours, how long together?') },
        prompt: q('Hai người cùng sơn thì mấy giờ xong?', 'How long do they take together?'),
        options: [{ text: q('4,5 giờ', '4.5 hours') }, { text: q('9 giờ', '9 hours') }, { text: q('2 giờ', '2 hours') }],
        answer: 2,
        reveal: q('Chỉ 2 giờ. Mỗi giờ bác Nam sơn 1/3 bức tường, chú Huy sơn 1/6, cộng lại được một nửa. Số giờ không cộng hay chia đôi được, phần việc mỗi giờ thì cộng được. Vậy khi chưa biết cả hai số giờ thì con tìm chúng bằng cách nào?',
          'Just 2 hours. Each hour Mr Nam paints 1/3 of the wall and Mr Huy 1/6, which makes one half. You cannot add or average the hours, but you can add the parts done each hour. So how do you find both times when neither is known?')
      },
      explore: {
        intro: q('Có hai trò. **Một câu, một phương trình**: đọc câu kể rồi chọn phương trình nói đúng câu ấy. **Ghép đủ hệ**: chọn cả hai phương trình rồi bấm Kiểm tra. Mỗi chuyện chỉ tính lần làm đầu tiên.',
          'There are two games. **One sentence, one equation**: read the sentence and choose the equation that says it. **Build the system**: choose both equations, then press Check. Only the first try of each story counts.'),
        widget: 'm9-system-problems/words-lab',
        tasks: [
          { id: 'row', auto: true, text: q('Một câu, một phương trình: chọn đúng ngay lần đầu ở 4 chuyện.', 'One sentence, one equation: get 4 stories right the first time.') },
          { id: 'pair', auto: true, text: q('Ghép đủ hệ: chọn đúng cả hai phương trình ngay lần đầu ở 3 chuyện.', 'Build the system: get both equations right the first time in 3 stories.') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Giả sử tháng trước hai lớp gom được 200 kg giấy vụn. Tháng này 9A gom thêm 20%, 9B gom thêm 10%, cả hai được 232 kg. Tháng này mỗi lớp gom bao nhiêu?',
            'Suppose two classes collected 200 kg of waste paper last month. This month 9A collects 20% more, 9B 10% more, 232 kg in all. How much does each class collect this month?') },
          { type: 'chain', title: q('Từ lời kể đến hai phương trình', 'From a story to two equations'), items: [
            { svg: unknowns, alt: unkAlt, text: q('Phần trăm tính trên tháng trước, nên gọi x, y là số kg tháng trước của 9A và 9B (x, y > 0).', 'The percentages are of last month. So let x, y be last month’s kilograms for 9A and 9B (x, y > 0).') },
            { svg: last, alt: q('Thanh tháng trước gồm đoạn x và đoạn y, cả thanh là 200 kg. x + y = 200.', 'Last month’s bar is x and y together, 200 kg. x + y = 200.'), text: q('Câu thứ nhất kể về tháng trước. Hai đoạn ghép lại dài 200 kg.', 'The first sentence is about last month. The two pieces together make 200 kg.') },
            { svg: grown, alt: q('Thanh tháng này: đoạn x dài thêm thành 1,2x, đoạn y dài thêm thành 1,1y. 1,2x + 1,1y = 232.', 'This month’s bar: x grows to 1.2x and y grows to 1.1y. 1.2x + 1.1y = 232.'), text: q('Câu thứ hai kể về tháng này. Thêm 20% của x thì thành 1,2x, thêm 10% của y thì thành 1,1y.', 'The second sentence is about this month. Adding 20% of x gives 1.2x, adding 10% of y gives 1.1y.') },
            { svg: table, alt: tableAlt, text: q('Ghi hết vào bảng. Đọc ngang mỗi dòng, con được một phương trình.', 'Put it all in a table. Read across each row and you get one equation.') },
            { svg: asked, alt: askedAlt, text: q('Giải ra x = 120, y = 80. Đề hỏi tháng này, nên tính tiếp 1,2x = 144, 1,1y = 88.', 'The system gives x = 120, y = 80. The question is about this month, so go on: 1.2x = 144 and 1.1y = 88.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Giải ra x, y là xong bài.** Chưa chắc. Ở bài trên x, y là của tháng trước, còn đề hỏi tháng này. Con đọc lại câu hỏi rồi mới trả lời.',
            '**Once you have x and y, you are done.** Not always. Above, x and y were last month’s, but the question was about this month. Read the question again before you answer.') },
          { type: 'check', question: mc('m9sy-c1', 'explain', q('Hai lớp 9A và 9B có tất cả 80 bạn. Con muốn tìm số bạn của mỗi lớp. Biết thêm câu nào thì tìm được?', 'Classes 9A and 9B have 80 pupils in all. You want the number in each class. Which extra sentence lets you find it?'), 2, [
            [q('Mỗi lớp nhận thêm 2 bạn thì cả hai lớp có 84 bạn', 'If each class gains 2 pupils, there are 84 in all'), q('Viết ra xem: (x + 2) + (y + 2) = 84. Rút gọn thì được phương trình nào con đã có?', 'Write it down: (x + 2) + (y + 2) = 84. Simplify it. Which equation do you already have?')],
            [q('Chuyển 3 bạn từ 9A sang 9B thì tổng vẫn là 80 bạn', 'If 3 pupils move from 9A to 9B, the total is still 80'), q('Cặp 50 và 30 hợp câu này, cặp 60 và 20 cũng hợp. Vậy đã chốt được một cặp chưa?', '50 and 30 fit this sentence, and so do 60 and 20. Does it settle on one pair?')],
            [q('Chuyển 2 bạn từ 9A sang 9B thì hai lớp bằng nhau', 'If 2 pupils move from 9A to 9B, the classes are equal'), q('Câu này so sánh hai lớp với nhau, là một tin mới.', 'It compares the two classes, which is new information.')],
            [q('Số bạn của mỗi lớp là một số tự nhiên khác 0', 'The number in each class is a whole number above 0'), q('Đây là điều kiện của ẩn. Còn rất nhiều cặp số tự nhiên có tổng 80.', 'That is a condition on the unknowns. Many pairs of whole numbers still add up to 80.')]
          ], q('Câu ấy cho x − 2 = y + 2. Cùng với x + y = 80 thì được x = 42, y = 38. Hai phương trình phải nói hai điều khác nhau. Nhắc lại tổng bằng cách khác thì chưa đủ.',
            'It gives x − 2 = y + 2. With x + y = 80 you get x = 42, y = 38. The two equations must say two different things. Repeating the total in other words is not enough.')) },
          { type: 'text', text: q('Giả sử An và Bình cùng sơn thì 6 giờ xong hàng rào. Nếu An sơn 2 giờ, Bình sơn 3 giờ thì được 2/5 hàng rào. Sơn một mình thì mỗi bạn hết mấy giờ?',
            'Suppose An and Binh together paint a fence in 6 hours. If An paints for 2 hours and Binh for 3 hours, 2/5 of it is done. How long does each need alone?') },
          { type: 'chain', title: q('Làm chung thì cộng phần việc', 'Working together: add the parts'), items: [
            { svg: oneHour, alt: q('Hai hàng rào. An mỗi giờ sơn một mảnh 1/x, Bình mỗi giờ sơn một mảnh 1/y.', 'Two fences. Each hour An paints a piece 1/x, Binh a piece 1/y.'), text: q('An sơn một mình hết x giờ, nên mỗi giờ được 1/x hàng rào. Bình hết y giờ, mỗi giờ được 1/y.', 'An needs x hours alone, so each hour does 1/x of the fence. Binh needs y hours, so 1/y each hour.') },
            { svg: together, alt: togetherAlt, text: q('Cả hai xong trong 6 giờ, nên mỗi giờ hai bạn được 1/6 hàng rào.', 'Both finish in 6 hours, so each hour they do 1/6 of the fence.') },
            { svg: parts, alt: q('Hàng rào có hai mảnh của An và ba mảnh của Bình, dài bằng 2/5. 2/x + 3/y = 2/5.', 'The fence has two of An’s pieces and three of Binh’s, 2/5 of its length. 2/x + 3/y = 2/5.'), text: q('An sơn 2 giờ được 2 mảnh, Bình sơn 3 giờ được 3 mảnh. Ghép lại dài bằng 2/5 hàng rào.', 'In 2 hours An does 2 pieces, in 3 hours Binh does 3. Together they make 2/5 of the fence.') },
            { svg: renamed, alt: q('Đặt u = 1/x, v = 1/y thì hệ thành u + v = 1/6 và 2u + 3v = 2/5.', 'With u = 1/x and v = 1/y the system becomes u + v = 1/6 and 2u + 3v = 2/5.'), text: q('Ẩn nằm ở mẫu thì đặt u = 1/x, v = 1/y. Hệ trở lại thành hệ bậc nhất quen thuộc.', 'The unknowns are in the denominators, so let u = 1/x and v = 1/y. It becomes a familiar linear system.') },
            { svg: alone, alt: q('u = 1/10 nên An cần 10 giờ. v = 1/15 nên Bình cần 15 giờ.', 'u = 1/10, so An needs 10 hours. v = 1/15, so Binh needs 15 hours.'), text: q('Giải ra u và v, con nhớ đổi lại thành x và y, vì đề hỏi số giờ.', 'Once you have u and v, turn them back into x and y, because the question asks for hours.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Làm hết x giờ thì mỗi giờ được x phần.** Sai. Càng nhiều giờ thì mỗi giờ làm càng ít. Hết 10 giờ thì mỗi giờ chỉ được 1/10.',
            '**If it takes x hours, x parts are done each hour.** No. The more hours it takes, the less is done each hour. 10 hours means only 1/10 each hour.') },
          { type: 'chain', title: q('Ba kiểu lời kể hay gặp', 'Three common kinds of story'), items: [
            { svg: rods, alt: q('Bốn thanh chục và bảy ô đơn vị. 47 = 10 · 4 + 7.', 'Four rods of ten and seven unit squares. 47 = 10 · 4 + 7.'), text: q('Số 47 gồm 4 chục và 7 đơn vị. Vậy số có hàng chục x, hàng đơn vị y bằng 10x + y.', 'The number 47 is 4 tens and 7 units. With tens digit x and units digit y, the number is 10x + y.') },
            { svg: swap, alt: q('Đổi chỗ hai chữ số x và y thì 10x + y thành 10y + x.', 'Swapping the digits x and y turns 10x + y into 10y + x.'), text: q('Đổi chỗ thì y thành hàng chục. Chữ số hàng chục từ 1 đến 9, chữ số hàng đơn vị từ 0 đến 9.', 'After the swap y is the tens digit. A tens digit goes from 1 to 9, a units digit from 0 to 9.') },
            { svg: river, alt: riverAlt, text: q('Khi nước lặng thuyền chạy x km/h, nước chảy y km/h. Xuôi dòng nước đẩy thêm, ngược dòng nước cản lại.', 'In still water the boat does x km/h; the current is y km/h. It pushes you downstream and holds you back upstream.') },
            { svg: discount, alt: q('Thanh giá x chia hai phần: con trả 85%, tức là 0,85x, và được bớt 15%.', 'The price bar x in two parts: you pay 85%, that is 0.85x, and 15% is taken off.'), text: q('Nhãn ghi x đồng, giảm 15% thì con còn trả 85% của x.', 'The label says x dong. With 15% off you still pay 85% of x.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Hai vế của một phương trình phải cùng loại: kg bằng kg, giờ bằng giờ, phần việc bằng phần việc. Con soát điều này trước khi giải.',
            'Both sides of an equation must be the same kind of thing: kg with kg, hours with hours, parts of a job with parts of a job. Check this before you solve.') },
          { type: 'check', question: mc('m9sy-c2', 'predict', q('Tìm số có hai chữ số, biết hai chữ số cộng lại bằng 14 và chữ số hàng chục hơn chữ số hàng đơn vị 6. Kết luận nào đúng?', 'Find a two-digit number whose digits add up to 14 and whose tens digit is 6 more than its units digit. Which conclusion is right?'), 0, [
            [q('Không có số nào', 'No such number'), q('Hàng chục không thể là 10.', 'The tens digit cannot be 10.')],
            [q('Số cần tìm là 104', 'The number is 104'), q('Con đếm xem 104 có mấy chữ số.', 'Count the digits of 104.')],
            [q('Số cần tìm là 95', 'The number is 95'), q('9 + 5 = 14, được câu đầu. Con thử nốt câu sau với 9 và 5.', '9 + 5 = 14, so the first part fits. Now test the second part with 9 and 5.')],
            [q('Số cần tìm là 82', 'The number is 82'), q('8 hơn 2 là 6, được câu sau. Con thử nốt câu đầu với 8 và 2.', '8 is 6 more than 2, so the second part fits. Now test the first part with 8 and 2.')]
          ], q('Hệ x + y = 14 và x − y = 6 cho x = 10, y = 4. Giải đúng, nhưng chữ số hàng chục chỉ từ 1 đến 9 nên phải loại. Bài toán không có số nào thoả mãn.',
            'The system x + y = 14 and x − y = 6 gives x = 10, y = 4. The solving is right, but a tens digit only goes from 1 to 9, so this is rejected. No number fits.')) }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Năm ô nối nhau: lời kể, bảng, hệ phương trình, nghiệm, câu trả lời. Trên mũi tên: chọn hai ẩn và điều kiện; mỗi dòng một phương trình; thế hoặc cộng; xem có khớp với đề không.',
          'Five linked boxes: the story, a table, the system, the solution, the answer. On the arrows: choose two unknowns; one equation per row; substitute or add; see whether it fits the story.') },
        keyPoints: [
          { svg: unknowns, alt: unkAlt, text: q('Chọn hai ẩn, ghi rõ đơn vị và điều kiện.', 'Choose two unknowns, with units and conditions.') },
          { svg: table, alt: tableAlt, text: q('Mỗi câu kể thành một dòng, mỗi dòng thành một phương trình.', 'Each sentence becomes a row, each row an equation.') },
          { svg: together, alt: togetherAlt, text: q('Làm chung thì cộng phần việc mỗi giờ, đừng cộng số giờ.', 'Working together: add the parts per hour, not the hours.') },
          { svg: river, alt: riverAlt, text: q('Xuôi dòng là x + y, ngược dòng là x − y.', 'Downstream is x + y, upstream is x − y.') },
          { svg: asked, alt: askedAlt, text: q('Đối chiếu điều kiện rồi trả lời đúng điều đề hỏi.', 'Check the conditions, then answer what was asked.') }
        ],
        links: [
          { lesson: 'm9-linear-systems', note: q('Lập được hệ rồi thì con giải bằng phương pháp thế hoặc cộng đại số đã học ở bài trước.', 'Once the system is written, solve it by substitution or elimination from the previous lesson.') },
          { lesson: 'm8-word-problems', note: q('Lớp 8 con gọi một ẩn rồi viết mọi thứ theo ẩn đó. Gọi hai ẩn thì viết dễ hơn, nhưng cần hai phương trình.', 'In grade 8 you used one unknown and wrote everything with it. Two unknowns are easier to write, but you need two equations.') }
        ]
      },
      practice: {
        questions: [
          mc('m9sy-p1', 'explain', q('Chảy một mình, vòi A làm đầy bể sau x giờ, vòi B sau y giờ. Hôm nay mở cả hai vòi trong 2 giờ, rồi khoá vòi A. Vòi B chảy thêm 5 giờ nữa thì bể đầy. Phương trình nào đúng?',
            'Alone, tap A fills a tank in x hours, tap B in y hours. Today both run for 2 hours, then A is shut. B runs 5 more hours and the tank is full. Which equation is right?'), 3, [
            [e('2/x + 5/y = 1'), q('Trong 2 giờ đầu vòi B có chảy không?', 'Was tap B running during the first 2 hours?')],
            [e('2x + 7y = 1'), q('x và y đều lớn hơn 1 giờ. Vế trái có thể chỉ bằng 1 không?', 'x and y are both more than 1 hour. Can the left side be only 1?')],
            [e('7/x + 7/y = 1'), q('Vòi A bị khoá sớm. Con tính lại số giờ vòi A chảy.', 'Tap A was shut early. Count its hours again.')],
            [e('2/x + 7/y = 1'), q('Vòi B chảy từ đầu đến cuối.', 'Tap B ran from start to finish.')]
          ], q('Vòi A chảy 2 giờ, vòi B chảy 2 + 5 = 7 giờ. Phần bể mỗi vòi làm đầy là 2/x và 7/y, cả bể là 1. Chẳng hạn x = 4, y = 14 thì mỗi vòi được nửa bể.',
            'Tap A runs 2 hours, tap B runs 2 + 5 = 7 hours. They fill 2/x and 7/y of the tank, and the full tank is 1. For example, with x = 4 and y = 14 each tap fills half.'),
            { svg: tank, alt: q('Bể nước có hai vòi A và B cùng chảy vào.', 'A tank with two taps, A and B, both running.') }),
          mc('m9sy-p2', 'connect', q('Năm ngoái trại hè có 100 bạn. Năm nay số nam tăng 25%, số nữ giảm 20%, còn 98 bạn. Nếu gọi x, y là số nam, số nữ **năm nay** thì phương trình nào kể về năm ngoái?',
            'Last year a summer camp had 100 children. This year there are 25% more boys, 20% fewer girls, 98 in all. If x and y are the boys and girls **this year**, which equation is about last year?'), 1, [
            [e('1,25x + 0,8y = 100'), q('x đã là số năm nay. Tăng tiếp 25% nữa thì ra số của năm nào?', 'x is already this year’s number. Adding another 25% gives the number of which year?')],
            [e('x/1,25 + y/0,8 = 100'), q('Đi ngược thời gian thì chia.', 'Going back in time means dividing.')],
            [e('0,75x + 1,2y = 100'), q('Thử số 80: tăng 25% thành 100. Bớt 25% của 100 có về lại 80 không?', 'Try 80: 25% more is 100. Does taking 25% off 100 bring back 80?')],
            [e('x + y = 100'), q('x, y là số năm nay, mà năm nay có 98 bạn.', 'x and y are this year’s, and this year there are 98.')]
          ], q('Nam năm nay bằng 1,25 lần năm ngoái, nên năm ngoái là x/1,25; nữ là y/0,8. Cùng x + y = 98 thì x = 50, y = 48. Gọi ẩn là số năm ngoái thì khỏi phải chia, gọn hơn.',
            'This year’s boys are 1.25 times last year’s, so last year was x/1.25; the girls were y/0.8. With x + y = 98 you get x = 50, y = 48. Using last year’s numbers as unknowns avoids dividing.'),
            { svg: camp, alt: q('Hai thanh. Năm ngoái 100 bạn: phần nam và phần nữ đều ghi dấu hỏi. Năm nay 98 bạn: phần nam x sau khi tăng 25%, phần nữ y sau khi giảm 20%.', 'Two bars. Last year, 100 children: boys and girls both marked with a question mark. This year, 98 children: boys x after a 25% rise, girls y after a 20% drop.') }),
          mc('m9sy-p3', 'find-error', q('Áo và quần ghi giá tổng cộng 500 nghìn đồng. Áo giảm 20%, quần giảm 10%, còn phải trả 430. Nam gọi x, y là giá ghi trên nhãn, viết x + y = 500, 0,2x + 0,1y = 430. Nam sai ở đâu?',
            'Shirt and trouser labels add up to 500 thousand dong. The shirt is 20% off, the trousers 10% off; you pay 430. With label prices x, y, Nam writes x + y = 500, 0.2x + 0.1y = 430. What is wrong?'), 0, [
            [q('Vế trái là tiền được bớt, vế phải là tiền trả', 'The left is money saved, the right is money paid'), q('Hai vế chưa cùng loại.', 'The two sides are not the same kind of thing.')],
            [q('Phải gộp 20% và 10% thành 30% của cả hai món', '20% and 10% should be joined as 30% of both items'), q('Thử hai món đều 100 nghìn: bớt 20 và 10. Có phải 30% của 200 không?', 'Try two items at 100 each: 20 and 10 off. Is that 30% of 200?')],
            [q('Phương trình đầu phải là x + y = 430 mới đúng', 'The first equation should be x + y = 430 instead'), q('Con xem lại Nam gọi x, y là giá nào, trước hay sau khi giảm.', 'Look again at what x and y are: prices before or after the discount?')],
            [q('Giảm 20% và 10% thì phải viết là 20x + 10y', '20% and 10% off should be written as 20x + 10y'), q('Áo 100 nghìn giảm 20% thì bớt mấy nghìn? So với 20 · 100 xem.', 'How much is 20% off 100 thousand? Compare it with 20 · 100.')]
          ], q('Giảm 20% thì còn trả 80%, nên phương trình sau phải là 0,8x + 0,9y = 430. Giải ra x = 200, y = 300. Thử lại 160 + 270 = 430.',
            '20% off means paying 80%, so the second equation should be 0.8x + 0.9y = 430. It gives x = 200, y = 300. Check: 160 + 270 = 430.')),
          { id: 'm9sy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một số có hai chữ số. Chữ số hàng chục hơn hai lần chữ số hàng đơn vị là 1. Đổi chỗ hai chữ số thì được số mới nhỏ hơn số cũ 36. Số cũ là số nào?', 'A number has two digits. Its tens digit is 1 more than twice its units digit. Swapping the digits gives a new number 36 less than the old one. What is the old number?'),
            answer: 73, tolerance: 0,
            commonErrors: [
              { value: 37, feedback: q('37 là số mới, sau khi đổi chỗ. Đề hỏi số cũ.', '37 is the new number, after the swap. The question asks for the old one.') },
              { value: 10, feedback: q('Con đã cộng hai chữ số. Hãy ghép chúng thành số có hai chữ số.', 'You added the two digits. Put them together as a two-digit number.') },
              { value: 4, feedback: q('4 là hiệu hai chữ số. Con dùng thêm câu thứ nhất của đề.', '4 is the difference of the digits. Now use the first sentence too.') }
            ],
            wrongFeedback: q('Gọi x là chữ số hàng chục, y là hàng đơn vị. Con viết số cũ và số mới theo x, y, rồi trừ cho nhau.', 'Let x be the tens digit and y the units digit. Write the old and the new number with x and y, then subtract.'),
            explain: q('x = 2y + 1 và (10x + y) − (10y + x) = 36, tức là x − y = 4. Thế vào được y + 1 = 4 nên y = 3, x = 7. Thử lại 73 − 37 = 36.', 'x = 2y + 1 and (10x + y) − (10y + x) = 36, that is x − y = 4. Substituting gives y + 1 = 4, so y = 3, x = 7. Check: 73 − 37 = 36.') },
          mc('m9sy-p5', 'what-if', q('Giả sử thuyền máy đi 36 km xuôi dòng hết 3 giờ, quay về ngược dòng hết 4 giờ. Nếu tắt máy, để thuyền trôi theo dòng nước thì đi 36 km hết bao lâu?', 'Suppose a motorboat goes 36 km downstream in 3 hours and comes back upstream in 4 hours. If the engine is off and it just drifts, how long do 36 km take?'), 2, [
            [q('3,5 giờ', '3.5 hours'), q('Con lấy trung bình hai số giờ. Có máy chạy xuôi dòng còn mất 3 giờ, tắt máy thì chỉ hơn có nửa giờ sao?', 'You averaged the hours. With the engine it takes 3 hours downstream. Would drifting take just half an hour more?')],
            [q('7 giờ', '7 hours'), q('Đó là cả đi lẫn về khi máy đang chạy. Lúc trôi, thuyền có tốc độ bằng gì?', 'That is there and back with the engine on. When drifting, what gives the boat its speed?')],
            [q('24 giờ', '24 hours'), q('Tắt máy thì chỉ còn tốc độ dòng nước.', 'With the engine off, only the current is left.')],
            [q('1 giờ', '1 hour'), q('Tắt máy mà lại nhanh hơn lúc máy chạy xuôi dòng thì vô lí.', 'Drifting cannot be faster than going downstream with the engine on.')]
          ], q('Xuôi dòng 36 : 3 = 12 km/h, ngược dòng 36 : 4 = 9 km/h. Hệ x + y = 12, x − y = 9 cho y = 1,5. Trôi theo dòng thì mất 36 : 1,5 = 24 giờ.', 'Downstream 36 : 3 = 12 km/h, upstream 36 : 4 = 9 km/h. The system x + y = 12, x − y = 9 gives y = 1.5. Drifting takes 36 : 1.5 = 24 hours.'),
            { svg: drift, alt: q('Thuyền tắt máy, trôi theo dòng nước trên đoạn sông 36 km.', 'A boat with its engine off drifts along 36 km of river.') }),
          mc('m9sy-p6', 'explain', q('Lan lập nhầm một phương trình, nhưng giải hệ ấy không sai bước nào. Cách nào giúp Lan phát hiện ra mình nhầm?', 'Lan wrote one wrong equation, but solved that system without a slip. Which check will show her the mistake?'), 3, [
            [q('Thay x, y vào hai phương trình vừa lập', 'Put x, y into the two equations she wrote'), q('Nghiệm của một hệ luôn khớp với chính hệ ấy, kể cả khi hệ lập nhầm.', 'The solution always fits its own system, even a wrongly written one.')],
            [q('Giải lại hệ ấy bằng một phương pháp khác', 'Solve the same system by another method'), q('Phương pháp nào cũng cho cùng một nghiệm của hệ ấy.', 'Every method gives the same solution of that system.')],
            [q('Bấm máy tính cầm tay để giải lại hệ ấy', 'Solve the same system on a calculator'), q('Máy chỉ giải những gì con nhập vào. Phương trình nhầm thì máy có biết không?', 'A calculator solves what you type in. Can it know the equation is wrong?')],
            [q('Đem x, y so với từng câu kể trong đề bài', 'Compare x, y with each sentence of the story'), q('Đề bài mới là gốc, hệ chỉ là bản dịch.', 'The story is the original, the system only a translation.')]
          ], q('Ví dụ đề nói “dài hơn rộng 4 m” mà Lan viết y = x + 4 với x là chiều dài. Hệ vẫn giải được, nhưng đọc lại đề thì thấy chiều rộng lại lớn hơn chiều dài.', 'Say the story has “the length is 4 m more than the width”, but Lan writes y = x + 4 with x the length. The system can be solved, yet against the story the width comes out larger than the length.'))
        ]
      },
      apply: {
        intro: q('Giờ con dịch chuyện thật thành hệ, giải, rồi quyết định. Các số trong đề đều là giả sử.', 'Now turn real situations into systems, solve them and decide. All the numbers are made up.'),
        questions: [
          mc('m9sy-a1', 'real-world', q('Lớp con xếp chỗ liên hoan. Xếp mỗi bàn 4 bạn thì 6 bạn chưa có chỗ. Xếp mỗi bàn 5 bạn thì ai cũng có chỗ và thừa 1 bàn. Gọi x là số bàn, y là số bạn. Hệ nào đúng?', 'Your class sets up a party. With 4 at each table, 6 pupils have no seat. With 5 at each table, everyone sits and 1 table is left over. Let x be the tables, y the pupils. Which system is right?'), 1, [
            [e('y = 4x − 6; y = 5(x − 1)'), q('Mới có 4x bạn được ngồi, còn 6 bạn đứng. Vậy y lớn hơn hay nhỏ hơn 4x?', 'Only 4x pupils have seats and 6 are standing. Is y larger or smaller than 4x?')],
            [e('y = 4x + 6; y = 5(x − 1)'), q('Thừa một bàn thì chỉ còn x − 1 bàn có người.', 'With one table left over, x − 1 tables are used.')],
            [e('y = 4x + 6; y = 5x − 1'), q('Trừ 1 ở đây là bớt đi 1 bạn. Bàn thừa thì thiếu mấy bạn so với 5x?', 'Taking away 1 here means 1 pupil. How many pupils are missing at an empty table?')],
            [e('y = 4x + 6; y = 5(x + 1)'), q('x + 1 là phải mượn thêm một bàn. Đề nói thừa hay thiếu bàn?', 'x + 1 means borrowing another table. Does the story say too many or too few?')]
          ], q('Cho hai cách viết y bằng nhau: 4x + 6 = 5x − 5, nên x = 11 và y = 50. Thử lại: 11 bàn ngồi 44 bạn, 6 bạn đứng; hoặc 10 bàn ngồi đủ 50 bạn, thừa 1 bàn.', 'Set the two expressions for y equal: 4x + 6 = 5x − 5, so x = 11 and y = 50. Check: 11 tables seat 44 and 6 stand; or 10 tables seat all 50 and 1 is left over.'),
            { svg: tables, alt: q('Hàng trên: mỗi bàn 4 bạn, còn 6 bạn đứng. Hàng dưới: mỗi bàn 5 bạn, một bàn trống.', 'Top: 4 pupils at each table, 6 standing. Bottom: 5 at each table, one table empty.') }),
          mc('m9sy-a2', 'real-world', q('Hai đội cùng lát sân trường thì 12 ngày xong. Nếu đội A làm 4 ngày, rồi đội B làm tiếp 9 ngày thì được 1/2 sân. Trường chỉ thuê một đội và cần xong trong 25 ngày. Nên chọn đội nào?', 'Two teams together pave a school yard in 12 days. If team A works 4 days, then team B 9 days, 1/2 of it is done. The school hires one team and needs it done within 25 days. Which team?'), 2, [
            [q('Đội B, vì làm một mình hết 20 ngày', 'Team B, as it needs 20 days alone'), q('Giải ra rồi, con xem lại 1/x là của đội nào.', 'Once solved, look again at which team 1/x belongs to.')],
            [q('Đội nào cũng được, đều hết 24 ngày', 'Either team, as both need 24 days'), q('Con đang coi hai đội khoẻ như nhau. Khi đó 4 + 9 ngày công được mấy phần sân?', 'You took the teams as equally fast. How much would 4 + 9 days of work then do?')],
            [q('Đội A, vì làm một mình hết 20 ngày', 'Team A, as it needs 20 days alone'), q('Chỉ đội này kịp hạn 25 ngày.', 'Only this team meets the 25-day limit.')],
            [q('Không đội nào kịp, đều quá 25 ngày', 'Neither, as both need over 25 days'), q('Nếu cả hai đều cần hơn 25 ngày thì cùng làm phải hơn 12,5 ngày.', 'If both needed over 25 days, together they would need over 12.5 days.')]
          ], q('1/x + 1/y = 1/12 và 4/x + 9/y = 1/2. Đặt u = 1/x, v = 1/y thì u = 1/20, v = 1/30. Đội A cần 20 ngày, đội B cần 30 ngày nên trễ hạn.', '1/x + 1/y = 1/12 and 4/x + 9/y = 1/2. With u = 1/x, v = 1/y you get u = 1/20, v = 1/30. Team A needs 20 days; team B needs 30, which is too late.')),
          { id: 'm9sy-a3', type: 'open', kind: 'explain',
            prompt: q('Năm ngoái lớp vẽ và lớp đàn có 50 bạn. Năm nay lớp vẽ tăng đúng 15%, lớp đàn giảm đúng 10%, tổng là 51. Minh giải ra năm ngoái có 24 bạn vẽ, 26 bạn đàn. Có tin số liệu này được không?', 'Last year the art and music classes had 50 pupils. This year art grew by exactly 15%, music fell by exactly 10%, 51 in all. Minh finds 24 in art and 26 in music last year. Can these figures be trusted?'),
            points: [
              q('Thử lại: 24 + 26 = 50 và 1,15 · 24 + 0,9 · 26 = 51, Minh giải đúng.', 'Checks that 24 + 26 = 50 and 1.15 · 24 + 0.9 · 26 = 51, so Minh solved it correctly.'),
              q('Tính số bạn năm nay của từng lớp: 27,6 và 23,4.', 'Finds this year’s number in each class: 27.6 and 23.4.'),
              q('Kết luận số liệu của đề sai, vì số người phải là số tự nhiên.', 'Concludes the figures are wrong, because people come in whole numbers.')
            ],
            model: q('Không tin. Minh giải hệ đúng, 24 và 26 đều là số tự nhiên. Nhưng năm nay lớp vẽ có 1,15 · 24 = 27,6 bạn, lớp đàn có 23,4 bạn, không thể có. Chắc 15% và 10% đã được làm tròn hoặc ghi nhầm, cần hỏi lại.', 'No. Minh solved the system correctly, and 24 and 26 are whole numbers. But this year art would have 1.15 · 24 = 27.6 pupils and music 23.4, which is impossible. The 15% and 10% were probably rounded or written down wrongly, so ask again.'),
            explain: q('Nghiệm hợp điều kiện vẫn chưa đủ. Mọi con số khác trong chuyện, như số bạn năm nay, cũng phải có thật.', 'A solution that meets its conditions is not enough. Every other number in the story, such as this year’s pupils, must be possible too.') }
        ],
        mission: q('Con chọn hai món đang giảm giá trên tờ rơi, mức giảm khác nhau. Chỉ nói cho bố mẹ hai mức giảm, tổng giá ghi trên nhãn và tổng tiền phải trả. Bố mẹ lập hệ để tìm giá từng món. Nếu hai mức giảm bằng nhau thì bố mẹ có tìm được không? Vì sao?',
          'Pick two items on sale in a leaflet, with different discounts. Tell your parents only the two discounts, the sum of the label prices and the total to pay. They set up a system to find each price. If both discounts were the same, could they still find it? Why?')
      },
      review: {
        cards: [
          { id: 'm9sy-r1', front: q('Ba bước giải bài toán bằng cách lập hệ phương trình?', 'What are the three steps for solving a problem with a system?'), back: q('Bước 1: chọn hai ẩn, đặt điều kiện, lập hệ. Bước 2: giải hệ. Bước 3: đối chiếu điều kiện rồi trả lời đúng câu hỏi.', 'Step 1: choose two unknowns, set conditions, write the system. Step 2: solve it. Step 3: check the conditions and answer the question.') },
          { id: 'm9sy-r2', front: q('Làm một mình hết x giờ thì mỗi giờ làm được bao nhiêu công việc?', 'If a job takes x hours alone, how much is done each hour?'), back: q('1/x công việc. Hai người làm chung thì cộng phần việc: 1/x + 1/y.', '1/x of the job. For two people together, add the parts: 1/x + 1/y.') },
          { id: 'm9sy-r3', front: q('Số có hai chữ số, hàng chục x, hàng đơn vị y, viết thế nào? Điều kiện?', 'How do you write a two-digit number with tens digit x and units digit y? Conditions?'), back: q('10x + y, với x là số tự nhiên từ 1 đến 9, y từ 0 đến 9.', '10x + y, where x is a whole number from 1 to 9 and y from 0 to 9.') },
          { id: 'm9sy-r4', front: q('Thuyền chạy x km/h khi nước lặng, nước chảy y km/h. Tốc độ xuôi dòng và ngược dòng?', 'A boat does x km/h in still water, the current is y km/h. Speeds downstream and upstream?'), back: q('Xuôi dòng x + y, ngược dòng x − y, với x > y > 0.', 'Downstream x + y, upstream x − y, with x > y > 0.') },
          { id: 'm9sy-r5', front: q('Giá x tăng 20% thì thành bao nhiêu? Giảm 20% thì còn bao nhiêu?', 'A price x goes up 20%: what is it now? Down 20%: what is left?'), back: q('Tăng thì thành 1,2x. Giảm thì còn 0,8x.', 'Up: 1.2x. Down: 0.8x.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
