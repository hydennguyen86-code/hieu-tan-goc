/* [Gemini] m2-times-2-5 · Nhân, chia: bảng 2 và bảng 5 (grade 2, Toán).
 * Based on Chương trình GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT), topic "Phép nhân, phép chia" (lớp 2).
 * CHỜ ĐỐI CHIẾU SGK: tên bài, số bài và thuật ngữ cụ thể chưa đối chiếu bản in SGK Toán 2 Kết nối tri thức.
 * Convention: a × b means "a được lấy b lần" (group size first, number of groups second; EN: "a taken b times").
 * Division uses ":" in Vietnamese and "÷" in English (with explicit `say` whenever "÷" appears in EN).
 * Counting rule for tests: obj-apple, obj-cake, obj-berry, obj-orange, obj-stick, obj-stack, obj-plate, obj-box, obj-tile.
 * All text, drawings and widget code are 100% original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', GREY = '#475569', GREEN = '#15803d', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c';

  function q(vi, en, sayBi) {
    var o = { vi: vi, en: en };
    if (sayBi) o.say = sayBi;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function numCard(vi, en) {
    if (!en || en === vi) return pic(say(80, 74, vi, String(vi).length > 5 ? 32 : 42));
    return pic(T(80, 62, vi, en, { size: 30, weight: 800, fill: INK }));
  }

  /* ---------- drawing kit ---------- */
  function apple(cx, cy, r) {
    r = r || 10;
    return '<g class="obj-apple"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>' +
      '<path d="M' + cx + ',' + (cy - r) + ' l3,-6" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/></g>';
  }
  function cake(cx, cy, r) {
    r = r || 9;
    return '<g class="obj-cake"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>' +
      '<circle cx="' + (cx - 3) + '" cy="' + (cy - 2) + '" r="1.5" fill="#92400e"/>' +
      '<circle cx="' + (cx + 3) + '" cy="' + (cy + 2) + '" r="1.5" fill="#92400e"/></g>';
  }
  function berry(cx, cy, r) {
    r = r || 8;
    return '<g class="obj-berry"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/>' +
      '<path d="M' + (cx - 3) + ',' + (cy - r) + ' l3,3 l3,-3" fill="none" stroke="#15803d" stroke-width="2"/></g>';
  }
  function orange(cx, cy, r) {
    r = r || 8;
    return '<g class="obj-orange"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + cx + ',' + (cy - r) + ' l2,-4" stroke="#15803d" stroke-width="2"/></g>';
  }
  function plate(cx, cy, rx, ry) {
    rx = rx || 42; ry = ry || 20;
    return '<g class="obj-plate"><ellipse cx="' + cx + '" cy="' + (cy + 12) + '" rx="' + rx + '" ry="' + ry + '" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="' + (rx - 7) + '" ry="' + (ry - 6) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/></g>';
  }
  function plateWith(cx, cy, n, itemFn, rx, ry) {
    var s = plate(cx, cy, rx || 40, ry || 18);
    var pts = n === 2 ? [[-13, 4], [13, 4]] :
      n === 3 ? [[-14, 6], [0, -3], [14, 6]] :
      n === 5 ? [[-22, -5], [0, -9], [22, -5], [-12, 11], [12, 11]] : [];
    for (var i = 0; i < pts.length; i++) s += itemFn(cx + pts[i][0], cy + pts[i][1]);
    return s;
  }
  function chopstickPair(cx, cy) {
    return '<g class="obj-stick-pair">' +
      '<g class="obj-stick"><line x1="' + (cx - 5) + '" y1="' + (cy - 30) + '" x2="' + (cx - 8) + '" y2="' + (cy + 26) + '" stroke="#b45309" stroke-width="4" stroke-linecap="round"/></g>' +
      '<g class="obj-stick"><line x1="' + (cx + 5) + '" y1="' + (cy - 30) + '" x2="' + (cx + 8) + '" y2="' + (cy + 26) + '" stroke="#d97706" stroke-width="4" stroke-linecap="round"/></g>' +
      '</g>';
  }
  function notebookStack(cx, cy) {
    var s = '<g class="obj-stack">';
    for (var i = 0; i < 5; i++) {
      var y = cy - i * 8;
      s += '<rect x="' + (cx - 28) + '" y="' + y + '" width="56" height="7" rx="2" fill="' + (i % 2 ? '#93c5fd' : '#60a5fa') + '" stroke="#1d4ed8" stroke-width="1.5"/>';
    }
    return s + '</g>';
  }

  /* ---------- figures ---------- */
  // Hook: 3 plates, 2 apples each (total 6 NOT printed)
  var figHook = card(
    plateWith(76, 108, 2, function (x, y) { return apple(x, y, 11); }, 44, 22) +
    plateWith(200, 108, 2, function (x, y) { return apple(x, y, 11); }, 44, 22) +
    plateWith(324, 108, 2, function (x, y) { return apple(x, y, 11); }, 44, 22) +
    label(200, 178, '3 đĩa, mỗi đĩa 2 táo', '3 plates, 2 apples each', 26),
    218
  );

  // Why chain 1: multiplication meaning & table of 5
  var chainEqual = card(
    plateWith(78, 86, 2, function (x, y) { return apple(x, y, 10); }, 42, 18) +
    plateWith(200, 86, 2, function (x, y) { return apple(x, y, 10); }, 42, 18) +
    plateWith(322, 86, 2, function (x, y) { return apple(x, y, 10); }, 42, 18) +
    say(200, 168, '2 + 2 + 2', 34, BLUE),
    200
  );
  var chainOrder = card(
    plateWith(56, 78, 2, function (x, y) { return apple(x, y, 9); }, 36, 16) +
    plateWith(152, 78, 2, function (x, y) { return apple(x, y, 9); }, 36, 16) +
    plateWith(248, 78, 2, function (x, y) { return apple(x, y, 9); }, 36, 16) +
    plateWith(344, 78, 2, function (x, y) { return apple(x, y, 9); }, 36, 16) +
    say(200, 162, '2 × 4', 40, GREEN) +
    label(200, 194, '2 lấy 4 lần', '2 taken 4 times', 26),
    230
  );
  var chainFive = card(
    '<line x1="34" y1="128" x2="366" y2="128" stroke="#64748b" stroke-width="4"/>' +
    '<path d="M56,126 Q98,64 140,126 M140,126 Q182,64 224,126 M224,126 Q266,64 308,126" fill="none" stroke="#ea580c" stroke-width="4"/>' +
    say(98, 76, '+5', 26, ORANGE) + say(182, 76, '+5', 26, ORANGE) + say(266, 76, '+5', 26, ORANGE) +
    say(56, 168, '5', 34) + say(140, 168, '10', 34) + say(224, 168, '15', 34) + say(308, 168, '20', 34),
    200
  );

  // Check 1: 3 trays, 5 cakes each -> 5 × 3
  var figTrays = card(
    '<rect x="22" y="34" width="108" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    '<rect x="146" y="34" width="108" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    '<rect x="270" y="34" width="108" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    [76, 200, 324].map(function (cx) {
      return cake(cx - 26, 62, 10) + cake(cx, 62, 10) + cake(cx + 26, 62, 10) + cake(cx - 14, 96, 10) + cake(cx + 14, 96, 10);
    }).join('') +
    label(200, 166, '3 khay, mỗi khay 5 bánh', '3 trays, 5 cakes each', 26),
    208
  );

  // Why chain 2: division meaning & inverse
  var chainShare = card(
    plateWith(110, 92, 5, function (x, y) { return orange(x, y, 8); }, 52, 22) +
    plateWith(290, 92, 5, function (x, y) { return orange(x, y, 8); }, 52, 22) +
    T(200, 172, '10 : 2 = 5', '10 ÷ 2 = 5', { size: 34, weight: 800, fill: BLUE }),
    226
  );
  var chainGroup = card(
    '<rect x="44" y="40" width="136" height="84" rx="16" fill="#ecfdf5" stroke="#15803d" stroke-width="3"/>' +
    '<rect x="220" y="40" width="136" height="84" rx="16" fill="#ecfdf5" stroke="#15803d" stroke-width="3"/>' +
    [112, 288].map(function (cx) {
      return orange(cx - 32, 68, 9) + orange(cx, 68, 9) + orange(cx + 32, 68, 9) + orange(cx - 16, 98, 9) + orange(cx + 16, 98, 9);
    }).join('') +
    T(200, 172, '10 : 5 = 2', '10 ÷ 5 = 2', { size: 34, weight: 800, fill: GREEN }),
    226
  );
  var chainReverse = card(
    '<rect x="96" y="24" width="208" height="58" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    say(200, 64, '5 × 2 = 10', 34, BLUE) +
    arrow(156, 86, 114, 126, GREY, 4) + arrow(244, 86, 286, 126, GREY, 4) +
    '<rect x="24" y="132" width="166" height="62" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2.5"/>' +
    '<rect x="210" y="132" width="166" height="62" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2.5"/>' +
    T(107, 162, '10 : 2 = 5', '10 ÷ 2 = 5', { size: 26, weight: 800, fill: GREEN }) +
    T(293, 162, '10 : 5 = 2', '10 ÷ 5 = 2', { size: 26, weight: 800, fill: GREEN }),
    214
  );

  // Check 2: 18 berries shared into 2 baskets -> 9 each (do NOT draw answer inside baskets)
  var figBerries = (function () {
    var s = '<rect x="34" y="22" width="196" height="122" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5"/>';
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 6; c++) s += berry(58 + c * 29, 50 + r * 34, 9);
    }
    s += arrow(236, 82, 268, 82, GREY, 4);
    s += '<rect x="278" y="24" width="96" height="52" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' + say(326, 62, '?', 34, BLUE);
    s += '<rect x="278" y="92" width="96" height="52" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' + say(326, 130, '?', 34, BLUE);
    s += label(200, 182, '18 dâu chia 2 rổ', '18 berries in 2 baskets', 26);
    return card(s, 224);
  })();

  // Summary figure (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) +
      plateWith(62, 74, 2, function (x, y) { return apple(x, y, 7); }, 28, 13) +
      plateWith(146, 74, 2, function (x, y) { return apple(x, y, 7); }, 28, 13) +
      label(104, 146, 'nhóm đều', 'equal groups', 26);
    s += b(206, 14) + say(296, 84, '2 × 4', 38, BLUE) + label(296, 146, '2 lấy 4 lần', '2 taken 4×', 26);
    s += b(14, 204) + say(104, 274, '5, 10, 15', 32, ORANGE) + label(104, 336, 'bảng 5', 'fives table', 26);
    s += b(206, 204) + T(296, 268, '10 : 2 = 5', '10 ÷ 2 = 5', { size: 28, weight: 800, fill: GREEN }) + label(296, 336, 'chia đều', 'share equally', 26);
    return card(s, 396);
  })();

  var kpEqual = card(
    plateWith(82, 84, 2, function (x, y) { return apple(x, y, 10); }, 42, 18) +
    plateWith(200, 84, 2, function (x, y) { return apple(x, y, 10); }, 42, 18) +
    plateWith(318, 84, 2, function (x, y) { return apple(x, y, 10); }, 42, 18),
    156
  );
  var kpOrder = card(say(200, 74, '2 × 4', 44, BLUE) + label(200, 126, '2 lấy 4 lần', '2 taken 4 times', 26), 172);
  var kpFive = card(say(200, 82, '5 · 10 · 15 · 20', 34, ORANGE) + label(200, 134, 'tận cùng 0 hay 5', 'ends in 0 or 5', 26), 178);
  var kpDiv = card(say(200, 62, '5 × 2 = 10', 34, BLUE) + T(200, 122, '10 : 2 = 5', '10 ÷ 2 = 5', { size: 32, weight: 800, fill: GREEN }), 172);

  // Practice 1 (find-error): 3 plates with 5, 5, 3 cakes (all same neutral color!)
  var figUnequal = card(
    plateWith(72, 92, 5, function (x, y) { return cake(x, y, 8); }, 46, 20) +
    plateWith(200, 92, 5, function (x, y) { return cake(x, y, 8); }, 46, 20) +
    plateWith(328, 92, 3, function (x, y) { return cake(x, y, 8); }, 46, 20) +
    say(72, 160, '5', 32) + say(200, 160, '5', 32) + say(328, 160, '3', 32),
    190
  );

  // Practice 2 (what-if): 6 plates of 5 oranges + 1 dashed plate "+1 đĩa"
  var figAddPlate = (function () {
    var s = '';
    for (var i = 0; i < 6; i++) {
      var r = Math.floor(i / 3), c = i % 3;
      s += plateWith(72 + c * 92, 52 + r * 62, 5, function (x, y) { return orange(x, y, 6.5); }, 34, 15);
    }
    s += '<ellipse cx="342" cy="96" rx="34" ry="18" fill="#eff6ff" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4"/>';
    s += say(342, 66, '+5', 28, BLUE);
    s += label(200, 178, '6 đĩa và thêm 1 đĩa', '6 plates plus 1 plate', 26);
    return card(s, 220);
  })();

  // Practice 3 (connect to m2-add-sub-20): 9 tiles of 5, paired as 10s
  var figConnect5 = (function () {
    var s = '';
    for (var i = 0; i < 9; i++) {
      var x = 18 + i * 41;
      s += '<g class="obj-tile"><rect x="' + x + '" y="76" width="35" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
        '<text x="' + (x + 17.5) + '" y="108" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">5</text></g>';
    }
    for (var p = 0; p < 4; p++) {
      var x1 = 35 + p * 82, x2 = x1 + 41;
      s += '<path d="M' + x1 + ',72 Q' + ((x1 + x2) / 2) + ',42 ' + x2 + ',72" fill="none" stroke="#2563eb" stroke-width="3"/>';
      s += say((x1 + x2) / 2, 46, '10', 26, BLUE);
    }
    s += label(200, 166, '9 số 5 gộp từng cặp 10', '9 fives paired into 10s', 26);
    return card(s, 210);
  })();

  // Practice 4 (compute): 14 cakes, 2 per plate -> how many plates?
  var figGroup14 = (function () {
    var s = '<rect x="30" y="24" width="234" height="104" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>';
    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 7; c++) s += cake(54 + c * 31, 56 + r * 40, 9);
    }
    s += arrow(272, 76, 304, 76, GREY, 4);
    s += plateWith(346, 68, 2, function (x, y) { return cake(x, y, 8); }, 34, 15);
    s += label(200, 166, '14 bánh, mỗi đĩa 2 cái', '14 cakes, 2 per plate', 26);
    return card(s, 210);
  })();

  // Apply 1 (real-world): 8 people, 2 chopsticks each -> 16
  var figChopsticks = (function () {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var r = Math.floor(i / 4), c = i % 4;
      s += chopstickPair(68 + c * 88, 56 + r * 72);
    }
    s += label(200, 188, '8 người, 8 đôi đũa', '8 people, 8 pairs', 26);
    return card(s, 230);
  })();

  // Apply 2 (real-world decision): need 25 notebooks, 4 stacks of 5 shown
  var figNotebooks = (function () {
    var s = '';
    for (var i = 0; i < 4; i++) {
      s += notebookStack(62 + i * 92, 114);
      s += say(62 + i * 92, 148, '5', 26, BLUE);
    }
    s += label(200, 184, 'Cần 25 quyển, có 4 chồng', 'Need 25, have 4 stacks', 26);
    return card(s, 226);
  })();

  /* ---------- small option pictures ---------- */
  function eqPic(vi, en) {
    if (!en || en === vi) return pic(say(80, 74, vi, 36, BLUE));
    return pic(T(80, 62, vi, en, { size: 32, weight: 800, fill: BLUE }));
  }
  var picMarkRight = pic('<circle cx="80" cy="60" r="34" fill="#dcfce7" stroke="#15803d" stroke-width="5"/><path d="M64,60 l11,12 l22,-24" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
  var picMarkWrong = pic('<circle cx="80" cy="60" r="34" fill="#fee2e2" stroke="#dc2626" stroke-width="5"/><path d="M66,46 l28,28 M94,46 l-28,28" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>');
  var picMarkSwap = pic(say(80, 74, '3 × 5', 36, ORANGE));
  var picNeedMore = pic(notebookStack(60, 86) + say(118, 76, '+1', 34, RED));
  var picExact = pic(notebookStack(80, 86) + say(80, 34, '=', 32, GREEN));
  var picExtra = pic(notebookStack(60, 86) + say(118, 76, '−1', 34, BLUE));

  var lesson = {
    id: 'm2-times-2-5',
    version: 1,
    minutes: 15,
    summary: q('Nhiều nhóm bằng nhau thì đếm nhanh bằng cách nào?', 'How can you count equal groups quickly?'),
    terms: [
      { vi: 'phép nhân', en: 'multiplication' },
      { vi: 'bảng nhân 2', en: '2 times table' },
      { vi: 'bảng nhân 5', en: '5 times table' },
      { vi: 'phép chia', en: 'division' },
      { vi: 'chia đều', en: 'share equally' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Bảng nhân 2 và bảng nhân 5 lớp 2', '2 and 5 times tables (Vietnamese)'), url: searchUrl('Toán lớp 2 bảng nhân 2 bảng nhân 5 Kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Bảng chia 2 và bảng chia 5 lớp 2', 'Dividing by 2 and 5 (Vietnamese)'), url: searchUrl('Toán lớp 2 bảng chia 2 bảng chia 5 Kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nhân chia bảng 2 và 5 cho trẻ (tiếng Anh)', '2 and 5 times tables and division for kids'), url: searchUrl('2 and 5 times tables equal groups division for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Trên bàn có 3 đĩa, mỗi đĩa 2 quả táo.', 'On the table are 3 plates with 2 apples each.'),
        figure: { svg: figHook, alt: q('Ba đĩa, mỗi đĩa có 2 quả táo.', 'Three plates, each with 2 apples.') },
        prompt: q('Có tất cả mấy quả táo?', 'How many apples are there altogether?'),
        options: [
          { text: q('5 quả táo', '5 apples'), svg: numCard('5'), alt: q('5 quả táo.', '5 apples.') },
          { text: q('6 quả táo', '6 apples'), svg: numCard('6'), alt: q('6 quả táo.', '6 apples.') },
          { text: q('8 quả táo', '8 apples'), svg: numCard('8'), alt: q('8 quả táo.', '8 apples.') }
        ],
        answer: 1,
        reveal: q('Có 6 quả táo: 2 + 2 + 2 = 6. Ba đĩa đều nhau viết gọn là 2 × 3.', '6 apples: 2 + 2 + 2 = 6. Three equal plates can be written as 2 × 3.')
      },
      explore: {
        intro: q('Con đặt đĩa xem phép nhân, đoán tổng rồi thử chia đều nhé.', 'Place plates to see multiplication, predict a total, then share equally.'),
        widget: 'm2-times-2-5/plates',
        tasks: [
          { id: 'make-mul', text: q('Chọn 5 quả mỗi đĩa, đặt 4 đĩa.', 'Pick 5 per plate and place 4 plates.'), auto: true },
          { id: 'predict', text: q('Bấm Đoán trước, chọn tổng rồi bấm Xem.', 'Tap Predict, choose the total, then tap Check.'), auto: true },
          { id: 'share', text: q('Bấm Chia đều, rải 10 quả vào 2 đĩa.', 'Tap Share and deal 10 fruits onto 2 plates.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phép nhân', 'Multiplication'), items: [
            { text: q('Nhiều nhóm bằng nhau dùng phép nhân.', 'Equal groups can be multiplied.'), svg: chainEqual, alt: q('Ba đĩa, mỗi đĩa 2 táo: 2 cộng 2 cộng 2.', 'Three plates of 2 apples: 2 plus 2 plus 2.') },
            { text: q('2 lấy 4 lần viết là 2 × 4.', '2 taken 4 times is written 2 × 4.'), svg: chainOrder, alt: q('Bốn đĩa, mỗi đĩa 2 táo, viết là 2 nhân 4.', 'Four plates of 2 apples, written 2 times 4.') },
            { text: q('Bảng 5 đếm thêm 5, cuối là 0 hay 5.', 'The 5s count by 5 and end in 0 or 5.'), svg: chainFive, alt: q('Tia số nhảy thêm 5: 5, 10, 15, 20.', 'Number line jumping by 5: 5, 10, 15, 20.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Các nhóm không bằng nhau thì không viết phép nhân. Ba đĩa 2, 2 và 3 quả phải cộng bình thường.', 'Unequal groups cannot be multiplied. Plates of 2, 2 and 3 must be added one by one.') },
          { type: 'check', question: {
            id: 'w-mul-meaning', type: 'mcq',
            prompt: q('Có 3 khay, mỗi khay 5 bánh. Viết phép nhân nào?', 'There are 3 trays with 5 cakes each. Which multiplication fits?'),
            figure: { svg: figTrays, alt: q('Ba khay, mỗi khay có 5 cái bánh.', 'Three trays, each with 5 cakes.') },
            options: [
              { text: q('3 × 5', '3 × 5'), svg: eqPic('3 × 5'), alt: q('3 nhân 5.', '3 times 5.'), feedback: q('Con xem lại: mỗi khay có mấy bánh? Số trong mỗi khay đứng trước.', 'Look again: how many cakes are in each tray? That number comes first.') },
              { text: q('5 + 3', '5 + 3'), svg: eqPic('5 + 3'), alt: q('5 cộng 3.', '5 plus 3.'), feedback: q('Mỗi khay đều có 5 bánh, không phải chỉ có một khay 5 và thêm 3 bánh.', 'Every tray holds 5 cakes, not just one tray of 5 plus 3 more.') },
              { text: q('5 × 3', '5 × 3'), svg: eqPic('5 × 3'), alt: q('5 nhân 3.', '5 times 3.'), correct: true, feedback: q('Đúng rồi. 5 cái bánh được lấy 3 lần nên viết 5 × 3.', 'Right. 5 cakes taken 3 times is written 5 × 3.') }
            ],
            explain: q('Số bánh trong mỗi khay viết trước, số khay viết sau: 5 × 3.', 'Cakes per tray come first, number of trays second: 5 × 3.')
          } },
          { type: 'chain', title: q('Phép chia', 'Division'), items: [
            { text: q('Chia đều hỏi mỗi phần mấy quả.', 'Sharing equally asks how many in each part.'), svg: chainShare, alt: q('10 quả cam chia đều vào 2 đĩa, mỗi đĩa 5 quả.', '10 oranges shared equally onto 2 plates, 5 each.') },
            { text: q('Chia theo nhóm hỏi được mấy nhóm.', 'Grouping asks how many equal groups you get.'), svg: chainGroup, alt: q('10 quả cam xếp mỗi nhóm 5 quả được 2 nhóm.', '10 oranges put in groups of 5 make 2 groups.') },
            { text: q('Phép chia tìm ngược lại từ phép nhân.', 'Division works backwards from multiplication.'), svg: chainReverse, alt: q('Từ 5 nhân 2 bằng 10 suy ra 10 chia 2 bằng 5 và 10 chia 5 bằng 2.', 'From 5 times 2 equals 10 we get 10 divided by 2 equals 5 and 10 divided by 5 equals 2.') }
          ] },
          { type: 'check', question: {
            id: 'w-div-share', type: 'mcq',
            prompt: q('Chia đều 18 quả dâu vào 2 rổ. Mỗi rổ mấy quả?', 'Share 18 berries equally into 2 baskets. How many in each?'),
            figure: { svg: figBerries, alt: q('18 quả dâu tây và mũi tên chỉ sang 2 rổ có dấu hỏi.', '18 strawberries with an arrow to 2 baskets marked with question marks.') },
            options: [
              { text: q('9 quả', '9 berries'), svg: numCard('9'), alt: q('9 quả.', '9 berries.'), correct: true, feedback: q('Đúng rồi. 2 nhân 9 bằng 18, nên mỗi rổ có 9 quả.', 'Right. 2 times 9 is 18, so each basket gets 9 berries.') },
              { text: q('8 quả', '8 berries'), svg: numCard('8'), alt: q('8 quả.', '8 berries.'), feedback: q('Con thử nhân lại xem: nếu mỗi rổ 8 quả thì 2 rổ mới có mấy quả?', 'Try checking: if each basket has 8, how many berries are in 2 baskets?') },
              { text: q('7 quả', '7 berries'), svg: numCard('7'), alt: q('7 quả.', '7 berries.'), feedback: q('Con đếm lại xem hai rổ mỗi rổ 7 quả đã đủ 18 quả chưa?', 'Check if two baskets of 7 make 18 berries altogether.') }
            ],
            explain: q('Chia đều cho 2 thì tìm xem 2 lấy mấy lần được 18.', 'To share into 2 baskets, find how many 2s make 18.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung: nhóm bằng nhau mới nhân; 2 lấy 4 lần là 2 nhân 4; bảng 5 đếm thêm 5; phép chia tìm ngược từ nhân.', 'Four boxes: multiply equal groups; 2 taken 4 times is 2 times 4; 5s count by 5; division reverses multiplication.') },
        keyPoints: [
          { text: q('Nhóm bằng nhau mới nhân.', 'Multiply only equal groups.'), svg: kpEqual, alt: q('Ba đĩa, mỗi đĩa 2 quả táo bằng nhau.', 'Three equal plates of 2 apples.') },
          { text: q('Số mỗi nhóm viết trước.', 'Group size comes first.'), svg: kpOrder, alt: q('2 nhân 4 nghĩa là 2 lấy 4 lần.', '2 times 4 means 2 taken 4 times.') },
          { text: q('Bảng 5 tận cùng 0, 5.', 'Fives end in 0 or 5.'), svg: kpFive, alt: q('Dãy số 5, 10, 15, 20.', 'Sequence 5, 10, 15, 20.') },
          { text: q('Chia tìm ngược từ nhân.', 'Division reverses multiplication.'), svg: kpDiv, alt: q('5 nhân 2 bằng 10 nên 10 chia 2 bằng 5.', '5 times 2 is 10, so 10 divided by 2 is 5.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Phép nhân là cộng nhiều số bằng nhau, như gộp hai số 5 thành 10 rồi đếm tiếp.', 'Multiplication adds equal numbers, such as pairing two 5s to make 10 and counting on.') }]
      },
      practice: {
        questions: [
          { id: 'p-unequal', type: 'mcq', kind: 'find-error',
            prompt: q('Ba đĩa có 5, 5 và 3 bánh. Bi viết 5 × 3. Đúng không?', 'Three plates have 5, 5 and 3 cakes. Bi writes 5 × 3. Right?'),
            figure: { svg: figUnequal, alt: q('Ba đĩa bánh: đĩa thứ nhất 5 cái, đĩa thứ hai 5 cái, đĩa thứ ba 3 cái.', 'Three plates of cakes: 5 on the first, 5 on the second, 3 on the third.') },
            options: [
              { text: q('Đúng, vì có ba đĩa bánh', 'Right, there are 3 plates'), svg: picMarkRight, alt: q('Dấu đúng.', 'Check mark.'), feedback: q('Con đếm số bánh trên từng đĩa xem cả ba đĩa có bằng nhau không.', 'Count the cakes on each plate: do all three plates have the same amount?') },
              { text: q('Sai, phải viết 3 × 5', 'Wrong, write 3 × 5 instead'), svg: picMarkSwap, alt: q('Phép tính 3 nhân 5.', '3 times 5.'), feedback: q('Đổi thứ tự vẫn là phép nhân. Con nhìn xem ba đĩa có đều nhau chưa.', 'Swapping the order is still multiplying. Are the three plates equal?') },
              { text: q('Sai, ba đĩa không đều', 'Wrong, plates are unequal'), svg: picMarkWrong, alt: q('Dấu sai.', 'Cross mark.'), correct: true, feedback: q('Đúng rồi. Đĩa cuối chỉ có 3 bánh, không bằng 5, nên phải cộng 5 + 5 + 3.', 'Right. The last plate has only 3 cakes, not 5, so we must add 5 + 5 + 3.') }
            ],
            explain: q('Chỉ viết phép nhân khi mọi nhóm có số lượng bằng nhau.', 'Write multiplication only when every group has the same number.') },
          { id: 'p-add-plate', type: 'mcq', kind: 'what-if',
            prompt: q('Có 6 đĩa, mỗi đĩa 5 quả. Thêm 1 đĩa nữa thành mấy quả?', '6 plates hold 5 fruits each. Add 1 more plate: how many now?'),
            figure: { svg: figAddPlate, alt: q('Sáu đĩa mỗi đĩa 5 quả cam và một đĩa nét đứt thêm 5 quả.', 'Six plates of 5 oranges and one dashed plate adding 5 more.') },
            options: [
              { text: q('35 quả', '35 fruits'), svg: numCard('35'), alt: q('35 quả.', '35 fruits.'), correct: true, feedback: q('Đúng rồi. 6 đĩa là 30 quả, thêm 1 đĩa 5 quả nữa thành 35 quả.', 'Right. 6 plates make 30, and 1 more plate of 5 makes 35 fruits.') },
              { text: q('31 quả', '31 fruits'), svg: numCard('31'), alt: q('31 quả.', '31 fruits.'), feedback: q('Thêm 1 đĩa là thêm cả 5 quả trên đĩa đó, không chỉ thêm 1 quả.', 'Adding 1 plate adds all 5 fruits on it, not just 1 fruit.') },
              { text: q('25 quả', '25 fruits'), svg: numCard('25'), alt: q('25 quả.', '25 fruits.'), feedback: q('Con đếm thêm 5 cho tất cả các đĩa từ đầu xem được mấy quả nhé.', 'Skip-count by 5 for all 7 plates from the start.') }
            ],
            explain: q('Thêm 1 đĩa là lấy thêm 5 quả: 5 × 7 = 35.', 'One more plate adds another 5 fruits: 5 × 7 = 35.') },
          { id: 'p-connect-add', type: 'mcq', kind: 'connect',
            prompt: q('Gộp hai số 5 thành 10. Vậy 5 × 9 bằng bao nhiêu?', 'Pair two 5s to make 10. What is 5 × 9?'),
            figure: { svg: figConnect5, alt: q('Chín ô số 5, cứ hai ô gộp thành 10 và lẻ một ô số 5.', 'Nine tiles of 5, paired into four 10s with one 5 left over.') },
            options: [
              { text: q('40', '40'), svg: numCard('40'), alt: q('Số 40.', 'Number 40.'), feedback: q('Bốn cặp 10 là 40, con nhìn cuối hàng xem còn lẻ mấy nữa nhé.', 'Four pairs of 10 make 40. Look at the end of the row: what is left?') },
              { text: q('45', '45'), svg: numCard('45'), alt: q('Số 45.', 'Number 45.'), correct: true, feedback: q('Đúng rồi. Bốn chục là 40, thêm 5 nữa bằng 45.', 'Right. Four tens make 40, plus 5 more equals 45.') },
              { text: q('50', '50'), svg: numCard('50'), alt: q('Số 50.', 'Number 50.'), feedback: q('50 là 5 cặp 10, tức là 10 số 5. Con đếm lại trên hình có mấy ô số 5.', '50 is 5 pairs of 10, which is ten 5s. Count the 5-tiles again.') }
            ],
            explain: q('9 số 5 gồm 4 cặp 10 và thêm 5, tất cả là 45.', 'Nine 5s make four 10s plus 5, which is 45.') },
          { id: 'p-div-group', type: 'mcq', kind: 'compute',
            prompt: q('Có 14 cái bánh, xếp mỗi đĩa 2 cái. Được mấy đĩa?', '14 cakes go 2 on each plate. How many plates do you get?'),
            figure: { svg: figGroup14, alt: q('14 cái bánh và mũi tên chỉ sang đĩa mẫu có 2 cái bánh.', '14 cakes with an arrow to a sample plate holding 2 cakes.') },
            options: [
              { text: q('6 đĩa', '6 plates'), svg: numCard('6'), alt: q('6 đĩa.', '6 plates.'), feedback: q('Nếu 6 đĩa mỗi đĩa 2 cái thì mới hết 12 cái bánh thôi. Con đếm tiếp nhé.', '6 plates of 2 use only 12 cakes. Keep counting the rest.') },
              { text: q('8 đĩa', '8 plates'), svg: numCard('8'), alt: q('8 đĩa.', '8 plates.'), feedback: q('Con thử khoanh từng cặp 2 bánh trên hình xem được mấy cặp nhé.', 'Try grouping the cakes in pairs of 2 on the picture to check.') },
              { text: q('7 đĩa', '7 plates'), svg: numCard('7'), alt: q('7 đĩa.', '7 plates.'), correct: true, feedback: q('Đúng rồi. 2 × 7 = 14, nên 14 : 2 = 7 đĩa.', 'Right. 2 × 7 = 14, so 14 ÷ 2 = 7 plates.', { vi: 'Đúng rồi. 2 nhân 7 bằng 14, nên 14 chia 2 bằng 7 đĩa.', en: 'Right. 2 times 7 equals 14, so 14 divided by 2 equals 7 plates.' }) }
            ],
            explain: q('Xếp mỗi đĩa 2 cái là chia theo nhóm 2: 14 : 2 = 7.', 'Putting 2 on each plate groups by 2: 14 ÷ 2 = 7.', { vi: 'Xếp mỗi đĩa 2 cái là chia theo nhóm 2: 14 chia 2 bằng 7.', en: 'Putting 2 on each plate groups by 2: 14 divided by 2 equals 7.' }) }
        ]
      },
      apply: {
        intro: q('Dùng bảng 2 và bảng 5 ở nhà và ở lớp.', 'Using the 2 and 5 times tables at home and school.'),
        questions: [
          { id: 'a-chopsticks', type: 'mcq', kind: 'real-world',
            prompt: q('Bàn ăn có 8 người, mỗi người 2 chiếc đũa. Cần mấy chiếc?', '8 people sit for dinner with 2 chopsticks each. How many chopsticks?'),
            figure: { svg: figChopsticks, alt: q('Tám đôi đũa xếp thành hai hàng.', 'Eight pairs of chopsticks in two rows.') },
            options: [
              { text: q('10 chiếc', '10 sticks'), svg: numCard('10'), alt: q('10 chiếc đũa.', '10 chopsticks.'), feedback: q('Đó là lấy 8 + 2. Mỗi người dùng 2 chiếc, con đếm thêm 2 cho 8 người.', 'That is 8 + 2. Each person gets 2, so count by 2s for 8 people.') },
              { text: q('16 chiếc', '16 sticks'), svg: numCard('16'), alt: q('16 chiếc đũa.', '16 chopsticks.'), correct: true, feedback: q('Đúng rồi. 2 được lấy 8 lần là 2 × 8 = 16 chiếc đũa.', 'Right. 2 taken 8 times is 2 × 8 = 16 chopsticks.') },
              { text: q('14 chiếc', '14 sticks'), svg: numCard('14'), alt: q('14 chiếc đũa.', '14 chopsticks.'), feedback: q('Con chỉ tay đếm từng đôi đũa trên hình, mỗi đôi thêm 2 xem đã đủ 8 đôi chưa.', 'Point to each pair and count by 2s to make sure you counted all 8 pairs.') }
            ],
            explain: q('8 đôi đũa là 2 được lấy 8 lần: 2 × 8 = 16 chiếc.', '8 pairs is 2 taken 8 times: 2 × 8 = 16 chopsticks.') },
          { id: 'a-notebooks', type: 'mcq', kind: 'real-world',
            prompt: q('Cần 25 quyển vở, mỗi chồng 5 quyển. Có 4 chồng thì đủ không?', 'We need 25 notebooks, 5 per stack. Are 4 stacks enough?'),
            figure: { svg: figNotebooks, alt: q('Bốn chồng vở, mỗi chồng ghi số 5, cần 25 quyển.', 'Four stacks of notebooks, each marked 5, needing 25.') },
            options: [
              { text: q('Thiếu 1 chồng vở', 'Short by 1 stack'), svg: picNeedMore, alt: q('Thêm 1 chồng vở.', 'Add 1 stack.'), correct: true, feedback: q('Đúng rồi. 4 chồng mới có 20 quyển, còn thiếu 5 quyển là 1 chồng nữa.', 'Right. 4 stacks hold only 20 notebooks, so 5 more is 1 extra stack.') },
              { text: q('Đủ rồi, vừa tròn số', 'Yes, exact number'), svg: picExact, alt: q('Dấu bằng, vừa đủ.', 'Equals sign, exact.'), feedback: q('Con đếm thêm 5 cho 4 chồng vở xem đã tới 25 quyển chưa nhé.', 'Count by 5s for the 4 stacks: have you reached 25 yet?') },
              { text: q('Thừa 1 chồng vở', '1 stack too many'), svg: picExtra, alt: q('Bớt 1 chồng vở.', 'Remove 1 stack.'), feedback: q('Con so số vở của 4 chồng với 25 xem 4 chồng ít hơn hay nhiều hơn.', 'Compare the notebooks in 4 stacks with 25: is it less or more?') }
            ],
            explain: q('5 × 4 = 20 quyển, ít hơn 25 quyển đúng 5 quyển, nên thiếu 1 chồng.', '5 × 4 = 20 notebooks, which is 5 short of 25, so 1 more stack is needed.') }
        ],
        mission: q('Con đếm số đôi dép ở cửa nhà, rồi tính xem có mấy chiếc dép bằng bảng nhân 2.', 'Count the pairs of shoes by your door, then use the 2 times table to find how many shoes there are.')
      },
      review: {
        cards: [
          { id: 'r-meaning', front: q('5 × 4 nghĩa là gì?', 'What does 5 × 4 mean?'), back: q('5 được lấy 4 lần: 5 + 5 + 5 + 5.', '5 taken 4 times: 5 + 5 + 5 + 5.') },
          { id: 'r-unequal', front: q('Ba đĩa 2, 2, 4 quả có viết phép nhân được không?', 'Can plates of 2, 2 and 4 be multiplied?'), back: q('Không, vì các đĩa không đều nhau.', 'No, because the plates are not equal.') },
          { id: 'r-fives', front: q('Số trong bảng nhân 5 tận cùng bằng gì?', 'What digit do numbers in the 5 times table end with?'), back: q('Luôn tận cùng là 0 hoặc 5.', 'Always 0 or 5.'), figure: { svg: kpFive, alt: q('Dãy 5, 10, 15, 20.', '5, 10, 15, 20.') } },
          { id: 'r-div-two', front: q('Phép chia trả lời hai câu hỏi nào?', 'Which two questions can division answer?'), back: q('Mỗi phần mấy cái, hoặc được mấy nhóm.', 'How many in each part, or how many groups.') },
          { id: 'r-reverse', front: q('Muốn nhẩm 10 : 2, con dùng bảng nào?', 'To work out 10 ÷ 2, which table helps?', { vi: 'Muốn nhẩm 10 chia 2, con dùng bảng nào?', en: 'To work out 10 divided by 2, which table helps?' }), back: q('Nhớ bảng nhân 2: 2 × 5 = 10.', 'Use the 2 times table: 2 × 5 = 10.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
