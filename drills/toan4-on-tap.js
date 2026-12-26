/* Ôn tập kĩ năng Toán 4: 29 kĩ năng m4-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 58 câu, 6 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 12 bài lessons/m4-*. Số liệu tự đặt là số giả sử.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/sinh6-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-on-tap.test.js.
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
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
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
  /** Điểm cách (cx, cy) một đoạn r theo hướng d độ, ngược chiều kim đồng hồ tính từ bên phải. */
  function at(cx, cy, r, d) { var t = d * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; }
  /** Cung từ hướng a đến hướng b (b > a, dưới 180°). */
  function arc(cx, cy, r, a, b, c, w) { var p = at(cx, cy, r, a), e = at(cx, cy, r, b); return path('M' + r1(p[0]) + ' ' + r1(p[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + r1(e[0]) + ' ' + r1(e[1]), 'none', c || RED, w || 3); }
  function ray(cx, cy, len, d, name) { var p = at(cx, cy, len, d); return ln(cx, cy, p[0], p[1], INK, 4, ' data-ray="' + name + '"'); }

  var FIG = {};

  /* Bảng hàng và lớp ghi số 46 283 150. */
  FIG.places = (function () {
    var s = '', W = 122;
    [['Lớp triệu', 'Millions'], ['Lớp nghìn', 'Thousands'], ['Lớp đơn vị', 'Ones']].forEach(function (h, i) { s += cell(17 + i * W, 16, W, 42, h[0], h[1], ['#fef3c7', '#dcfce7', '#e0f2fe'][i]); });
    ' 46283150'.split('').forEach(function (c, i) {
      var x = 17 + i * W / 3;
      s += c === ' ' ? box(x, 58, W / 3, 52, '#ffffff', LINE) : cell(x, 58, W / 3, 52, c, c);
    });
    return fig(126, s, 'Bảng hàng và lớp gồm lớp triệu, lớp nghìn, lớp đơn vị, mỗi lớp ba ô. Lớp triệu ghi 4, 6 ở hai ô bên phải. Lớp nghìn ghi 2, 8, 3. Lớp đơn vị ghi 1, 5, 0.',
      'A place value chart with millions, thousands and ones, three boxes each. The millions show 4, 6 in the two right-hand boxes. The thousands show 2, 8, 3. The ones show 1, 5, 0.');
  })();

  FIG.cards = fig(110, ['0', '3', '8', '5', '1', '6'].map(function (c, i) { return cell(23 + i * 61, 16, 49, 78, c, c, '#fef9c3', 8); }).join(''),
    'Sáu thẻ chữ số: 0, 3, 8, 5, 1, 6.', 'Six digit cards: 0, 3, 8, 5, 1, 6.');

  FIG.counter = fig(140, t2(200, 34, 'Số lượt khách', 'Number of visitors') + ['3', '0', '9', '9', '9', '0'].map(function (c, i) { return cell(74 + i * 43 - (i < 3 ? 6 : 0), 74, 41, 50, c, c, '#e0f2fe', 5); }).join(''),
    'Bảng đếm lượt khách có sáu ô, đang ghi 309 990.', 'A visitor counter with six boxes showing 309 990.');

  FIG.notes = fig(196, table([40, 230, 360], [['Loại tiền', 'Note'], ['Số tờ', 'How many']], [[['500 000 đồng', '500 000 dong'], '3'], [['100 000 đồng', '100 000 dong'], '4'], [['10 000 đồng', '10 000 dong'], '6']]),
    'Bảng đếm tiền: 3 tờ 500 000 đồng, 4 tờ 100 000 đồng, 6 tờ 10 000 đồng.', 'Money table: 3 notes of 500 000 dong, 4 notes of 100 000 dong, 6 notes of 10 000 dong.');

  FIG.towns = fig(238, table([60, 190, 340], [['Huyện', 'District'], ['Số dân', 'People']], [['A', '895 400'], ['B', '1 020 600'], ['C', '1 002 900'], ['D', '985 700']]),
    'Bảng số dân bốn huyện: A 895 400, B 1 020 600, C 1 002 900, D 985 700.', 'Table of people in four districts: A 895 400, B 1 020 600, C 1 002 900, D 985 700.');

  /* Hình chữ nhật 34 × 26, 8 đơn vị vẽ cho 1. */
  FIG.grid = (function () {
    var u = 8, x = 84, y = 42, s = '';
    [['A', 0, 0, 30, 20, '#dbeafe'], ['B', 30, 0, 4, 20, '#fce7f3'], ['C', 0, 20, 30, 6, '#dcfce7'], ['D', 30, 20, 4, 6, '#fef3c7']].forEach(function (c) { s += box(x + c[1] * u, y + c[2] * u, c[3] * u, c[4] * u, c[5], INK, 0, ' data-mid="cell" data-part="' + c[0] + '"') + tx(x + (c[1] + c[3] / 2) * u, y + (c[2] + c[4] / 2) * u + 7, c[0]); });
    s += tx(x + 15 * u, 32, '30', '', BLUE) + tx(x + 32 * u, 32, '4', '', BLUE) + tx(x - 12, y + 10 * u + 7, '20', 'end', BLUE) + tx(x - 12, y + 23 * u + 7, '6', 'end', BLUE);
    return fig(268, s, 'Hình chữ nhật chia bốn ô. Cạnh trên gồm 30 và 4, cạnh bên gồm 20 và 6. Ô A ở trên bên trái, ô B ở trên bên phải, ô C ở dưới bên trái, ô D ở dưới bên phải.',
      'A rectangle split into four boxes. The top side is 30 and 4, the left side is 20 and 6. Box A is top left, B top right, C bottom left, D bottom right.');
  })();

  /* Phép nhân 58 × 31 viết hai tích riêng thẳng cột bên phải. */
  FIG.column = (function () {
    var X = [178, 202, 226], s = '';
    [['  58', 42], [' 31', 72], [' 58', 112], ['174', 142], ['232', 182]].forEach(function (r) { r[0].slice(-3).split('').forEach(function (c, i) { if (c !== ' ') s += tx(X[i], r[1], c); }); });
    return fig(202, s + tx(150, 58, '×') + tx(150, 128, '+') + ln(140, 84, 240, 84, INK, 2.5) + ln(140, 154, 240, 154, INK, 2.5),
      'Bài đặt tính 58 nhân 31. Dòng thứ nhất ghi 58, dòng thứ hai ghi 174, hai dòng thẳng cột bên phải. Kết quả ghi 232.', 'A column multiplication, 58 times 31. The first line is 58, the second line is 174, both lined up on the right. The result says 232.');
  })();

  FIG.trials = fig(238, table([30, 120, 250, 370], [['Bạn', 'Child'], ['Phép chia', 'Division'], ['Thử', 'Trial']], [['An', ['176 : 28', '176 ÷ 28'], '6'], [['Bình', 'Binh'], ['250 : 42', '250 ÷ 42'], '6'], ['Chi', ['209 : 34', '209 ÷ 34'], '5'], [['Dũng', 'Dung'], ['315 : 52', '315 ÷ 52'], '6']]),
    'Bảng thương thử. An chia 176 cho 28, thử 6. Bình chia 250 cho 42, thử 6. Chi chia 209 cho 34, thử 5. Dũng chia 315 cho 52, thử 6.',
    'Table of trial quotients. An divides 176 by 28 and tries 6. Binh divides 250 by 42 and tries 6. Chi divides 209 by 34 and tries 5. Dung divides 315 by 52 and tries 6.');

  FIG.bags = fig(126, [['a', '9', '#fef3c7'], ['b', '5', '#dcfce7'], ['c', '4', '#dbeafe']].map(function (b, i) {
    var x = 30 + i * 122;
    return path('M' + (x + 28) + ' 34 Q' + (x + 48) + ' 12 ' + (x + 68) + ' 34', 'none', INK, 3) + cell(x, 34, 96, 74, b[0] + ' = ' + b[1], b[0] + ' = ' + b[1], b[2], 16);
  }).join(''), 'Ba chiếc túi ghi a = 9, b = 5, c = 4.', 'Three bags labelled a = 9, b = 5, c = 4.');

  FIG.rect = fig(180, box(90, 44, 220, 100, '#dcfce7', INK) + tx(200, 34, 'a', '', BLUE) + tx(200, 168, 'a', '', BLUE) + tx(74, 101, 'b', '', BLUE) + tx(326, 101, 'b', '', BLUE),
    'Hình chữ nhật có hai cạnh dài ghi a, hai cạnh ngắn ghi b.', 'A rectangle with its two long sides labelled a and its two short sides labelled b.');

  /* Ba tam giác đều xếp liền bằng que diêm, cạnh 96. */
  FIG.sticks = (function () {
    var a = 96, h = a * Math.sqrt(3) / 2, x = 104, y = 126, s = '', P = [[x, y], [x + a / 2, y - h], [x + a, y], [x + 1.5 * a, y - h], [x + 2 * a, y]];
    [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4]].forEach(function (e) {
      var A = P[e[0]], B = P[e[1]], ux = (B[0] - A[0]) / a, uy = (B[1] - A[1]) / a;
      s += ln(A[0] + 6 * ux, A[1] + 6 * uy, B[0] - 6 * ux, B[1] - 6 * uy, '#b45309', 6, ' data-stick="1"') + '<circle cx="' + r1(B[0] - 8 * ux) + '" cy="' + r1(B[1] - 8 * uy) + '" r="5" fill="' + RED + '"/>';
    });
    return fig(150, s, 'Ba hình tam giác bằng que diêm xếp nối nhau thành dải. Hai tam giác cạnh nhau dùng chung một que.', 'Three matchstick triangles joined in a strip. Neighbouring triangles share one stick.');
  })();

  /* Vòng dây có 10 lá cờ cách đều, chỗ cắt nằm ở một khoảng hở bên phải. */
  FIG.loop = (function () {
    var cx = 138, cy = 134, R = 86, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="4"/>', k;
    for (k = 0; k < 10; k++) {
      var d = 18 + 36 * k, a = at(cx, cy, R, d - 9), b = at(cx, cy, R, d + 9), c = at(cx, cy, R + 34, d);
      s += '<polygon data-flag="' + k + '" points="' + [a, b, c].map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + (k % 2 ? '#facc15' : '#f87171') + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
    }
    return fig(270, s + ln(cx + R - 20, cy, cx + R + 26, cy, RED, 4, ' stroke-dasharray="7 6" data-part="cut"') + t2(318, 130, 'cắt ở đây', 'cut here'),
      'Vòng dây khép kín treo 10 lá cờ cách đều. Vạch đỏ đánh dấu chỗ cắt nằm giữa hai lá cờ cạnh nhau.', 'A closed loop of rope with 10 evenly spaced flags. A red line marks a cut between two neighbouring flags.');
  })();

  /* Dây 3 cờ: đầu 15, cờ 20, hở 8, cờ 20, hở 8, cờ 20, đầu 15; 3,4 đơn vị vẽ cho 1 cm. */
  FIG.rope = (function () {
    var u = 3.4, x = 20, y = 50, s = '';
    [['end', 15], ['flag', 20], ['gap', 8], ['flag', 20], ['gap', 8], ['flag', 20], ['end', 15]].forEach(function (p) {
      var w = p[1] * u;
      if (p[0] === 'flag') s += path('M' + r1(x) + ' ' + y + ' H' + r1(x + w) + ' V' + (y + 46) + ' L' + r1(x + w / 2) + ' ' + (y + 62) + ' L' + r1(x) + ' ' + (y + 46) + ' Z', '#fde68a', INK, 2, ' data-seg="flag" data-w="' + r1(w) + '"') + tx(x + w / 2, y + 32, '20 cm');
      else s += ln(x, y, x + w, y, INK, 4, ' data-seg="' + p[0] + '"') + tx(x + w / 2, 34, p[1] + ' cm', '', p[0] === 'gap' ? RED : BLUE);
      x += w;
    });
    return fig(130, s, 'Dây cờ thẳng có 3 lá cờ, mỗi lá rộng 20 cm. Mỗi khoảng hở giữa hai cờ dài 8 cm. Mỗi đầu dây chừa 15 cm.', 'A straight rope with 3 flags, each 20 cm wide. Each gap between flags is 8 cm. Each end has 15 cm of spare rope.');
  })();

  /* Hai đoạn thẳng, 4,6 đơn vị vẽ cho 1 m. */
  FIG.barModel = (function () {
    var u = 4.6, x = 88, L = 47 * u, S = 29 * u;
    return fig(158, t2(20, 45, 'Dài', 'Long', 'start') + t2(20, 109, 'Ngắn', 'Short', 'start') + box(x, 26, L, 40, '#bfdbfe', INK, 0, ' data-bar="long"') + box(x, 90, S, 40, '#fed7aa', INK, 0, ' data-bar="short"') + tx(x + S / 2, 117, '?', '', RED) +
      box(x + S, 90, L - S, 40, '#ffffff', LINE, 0, ' stroke-dasharray="6 5" data-bar="gap"') + tx(x + S + (L - S) / 2, 117, '18 m') + path('M' + r1(x + L + 10) + ' 26 h10 v104 h-10', 'none', INK, 2.5) + tx(x + L + 28, 85, '76 m', 'start'),
      'Sơ đồ đoạn thẳng. Tấm vải dài và tấm vải ngắn có tổng 76 m. Tấm dài hơn tấm ngắn 18 m. Tấm ngắn ghi dấu hỏi.', 'A bar model. The long and short pieces of cloth total 76 m. The long one is 18 m longer. The short one has a question mark.');
  })();

  FIG.blocks = (function () {
    var s = ln(50, 206, 350, 206, INK, 3), i, k;
    [9, 4, 6, 1].forEach(function (v, c) { for (i = 0; i < v; i++) s += box(74 + c * 70, 186 - i * 20, 42, 20, '#93c5fd', INK, 0, ' data-col="' + c + '"'); s += tx(95 + c * 70, 232, String(v)); });
    return fig(246, s, 'Bốn cột khối cao 9, 4, 6 và 1 khối.', 'Four columns of blocks, 9, 4, 6 and 1 blocks high.');
  })();

  FIG.goals = fig(112, table([14, 126, 178, 230, 282, 334, 386], [['Trận', 'Match'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], [[['Bàn thắng', 'Goals'], '3', '0', '5', '0', '7']]),
    'Bảng số bàn thắng: trận 1 được 3, trận 2 được 0, trận 3 được 5, trận 4 được 0, trận 5 được 7.', 'Goals table: match 1 has 3, match 2 has 0, match 3 has 5, match 4 has 0, match 5 has 7.');

  /* Biểu đồ cột 10 đơn vị vẽ cho 1 cốc. */
  FIG.cups = (function () {
    var y0 = 206, s = t2(14, 30, 'Số cốc', 'Cups', 'start'), v;
    for (v = 0; v <= 12; v += 4) s += ln(62, y0 - v * 10, 384, y0 - v * 10, '#cbd5e1', 1.5) + tx(52, y0 - v * 10 + 7, String(v), 'end');
    [['T2', 'Mon', 10], ['T3', 'Tue', 15], ['T4', 'Wed', 8], ['T5', 'Thu', 14], ['T6', 'Fri', 0]].forEach(function (d, i) {
      var x = 78 + i * 62;
      s += d[2] ? box(x, y0 - d[2] * 10, 42, d[2] * 10, '#fde047', INK, 0, ' data-bar="' + d[1] + '"') + tx(x + 21, y0 - d[2] * 10 - 8, String(d[2])) : tx(x + 21, y0 - 12, '?', '', RED);
      s += sw(x + 21, y0 + 26, d[0], d[1]);
    });
    return fig(248, s + ln(62, y0, 384, y0, INK, 2.5), 'Biểu đồ cột số cốc nước chanh. Thứ Hai 10 cốc, thứ Ba 15 cốc, thứ Tư 8 cốc, thứ Năm 14 cốc, thứ Sáu ghi dấu hỏi.', 'Bar chart of cups of lemonade. Monday 10, Tuesday 15, Wednesday 8, Thursday 14, Friday has a question mark.');
  })();

  /* Bốn thanh dài 300: A 8 phần tô 3, B 5 phần không đều tô 3, C 5 phần tô 2, D 5 phần tô 3. */
  FIG.bars = (function () {
    var s = '';
    [['A', [0, 37.5, 75, 112.5, 150, 187.5, 225, 262.5, 300], 3], ['B', [0, 30, 120, 160, 250, 300], 3], ['C', [0, 60, 120, 180, 240, 300], 2], ['D', [0, 60, 120, 180, 240, 300], 3]].forEach(function (b, r) {
      var y = 18 + r * 50;
      s += tx(36, y + 25, b[0]);
      b[1].slice(1).forEach(function (e, i) { s += box(66 + b[1][i], y, e - b[1][i], 36, i < b[2] ? '#fb923c' : '#ffffff', INK, 0, ' data-row="' + b[0] + '" data-on="' + (i < b[2] ? 1 : 0) + '"'); });
    });
    return fig(222, s, 'Bốn thanh dài bằng nhau. Thanh A chia 8 phần bằng nhau, tô 3 phần. Thanh B chia 5 phần to nhỏ khác nhau, tô 3 phần. Thanh C chia 5 phần bằng nhau, tô 2 phần. Thanh D chia 5 phần bằng nhau, tô 3 phần.',
      'Four bars of the same length. Bar A has 8 equal parts, 3 shaded. Bar B has 5 parts of different sizes, 3 shaded. Bar C has 5 equal parts, 2 shaded. Bar D has 5 equal parts, 3 shaded.');
  })();

  FIG.ant = (function () {
    var s = ln(39, 84, 361, 84, INK, 5, ' data-part="road"') + ln(39, 84, 269, 84, '#f97316', 5, ' data-part="done"'), i;
    for (i = 0; i <= 7; i++) s += ln(39 + i * 46, 74, 39 + i * 46, 94, INK, 3, ' data-part="tick"');
    s += '<ellipse cx="257" cy="66" rx="11" ry="7" fill="#7c2d12"/><circle cx="273" cy="64" r="6" fill="#7c2d12"/>' + ln(276, 59, 283, 50, '#7c2d12', 2) + ln(250, 71, 246, 79, '#7c2d12', 2) + ln(258, 72, 258, 79, '#7c2d12', 2) + ln(265, 71, 269, 79, '#7c2d12', 2);
    return fig(134, s + tx(39, 120, 'A') + tx(361, 120, 'B'), 'Đoạn đường từ A đến B có các vạch chia thành những đoạn bằng nhau. Kiến bò từ A, phần đường đã bò được tô cam, kiến đang dừng ở một vạch.', 'A road from A to B is marked into equal pieces. An ant started at A; the part it has walked is orange and it has stopped at one of the marks.');
  })();

  /* Bốn góc: A 40° cạnh dài, B 115° cạnh ngắn, C 90° xoay nghiêng, D 75°. */
  FIG.angles = (function () {
    var s = ln(200, 14, 200, 256, '#cbd5e1', 2) + ln(14, 135, 386, 135, '#cbd5e1', 2);
    [['A', 34, 112, 5, 40, 140, 26, 38], ['B', 306, 100, 10, 115, 52, 226, 38], ['C', 100, 240, 35, 90, 84, 26, 170], ['D', 270, 236, 15, 75, 88, 226, 170]].forEach(function (g) {
      s += ray(g[1], g[2], g[5], g[3], g[0]) + ray(g[1], g[2], g[5], g[3] + g[4], g[0]) + arc(g[1], g[2], 22, g[3], g[3] + g[4]) + dot(g[1], g[2], 4, INK) + tx(g[6], g[7], g[0]);
    });
    return fig(270, s, 'Bốn góc A, B, C, D quay về các hướng khác nhau. Góc A có hai cạnh dài nhất, góc B có hai cạnh ngắn nhất.', 'Four angles A, B, C, D facing different ways. Angle A has the longest sides and angle B the shortest.');
  })();

  FIG.joined = fig(190, ray(180, 164, 150, 0, 'x') + ray(180, 164, 150, 64, 'y') + ray(180, 164, 150, 111, 'z') + arc(180, 164, 34, 0, 64, BLUE) + arc(180, 164, 44, 64, 111) + dot(180, 164, 5, INK) + tx(at(180, 164, 72, 32)[0], at(180, 164, 72, 32)[1] + 7, '64°', '', BLUE) + tx(at(180, 164, 80, 87.5)[0], at(180, 164, 80, 87.5)[1] + 7, '47°', '', RED),
    'Hai góc 64° và 47° ghép sát nhau, chung đỉnh và chung một cạnh ở giữa.', 'Two angles, 64° and 47°, placed side by side with the same vertex and one shared side in the middle.');

  /* Thước đo góc, cạnh OA ở vạch 0 bên phải (vòng trong), cạnh OB ở 140° của vòng trong. */
  FIG.protractor = (function () {
    var cx = 200, cy = 200, R = 172, s = path('M' + (cx - R) + ' ' + (cy + 18) + ' V' + cy + ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + ' V' + (cy + 18) + ' Z', '#e0f2fe', '#0369a1', 2), d, p, e;
    for (d = 0; d <= 180; d += 10) { p = at(cx, cy, R, d); e = at(cx, cy, d % 30 ? R - 9 : R - 16, d); s += ln(p[0], p[1], e[0], e[1], '#0369a1', 2); }
    for (d = 0; d <= 180; d += 30) {
      p = at(cx, cy, 142, d); e = at(cx, cy, 106, d);
      var lift = d % 180 ? 7 : -5;
      s += tx(p[0], p[1] + lift, String(180 - d), '', SOFT) + tx(e[0], e[1] + lift, String(d), '', '#b45309');
    }
    p = at(cx, cy, 186, 140);
    return fig(256, s + ln(cx, cy, 380, cy, INK, 4, ' data-ray="A"') + ln(cx, cy, p[0], p[1], INK, 4, ' data-ray="B"') + dot(cx, cy, 5, RED) + tx(cx, 242, 'O') + tx(384, 188, 'A') + tx(p[0] - 14, p[1] + 2, 'B'),
      'Thước đo góc có tâm đặt trùng đỉnh O. Cạnh OA đi qua vạch 0 của vòng số bên trong, ở phía phải. Cạnh OB chỉ lên phía trái, nằm giữa hai vạch có ghi số. Mỗi vạch cách nhau 10°.', 'A protractor with its centre on the vertex O. Side OA passes through 0 of the inner ring, on the right. Side OB points up to the left, between two numbered marks. The marks are 10° apart.');
  })();

  /* Cầu trượt: mặt trượt nghiêng 35° so với mặt đất, thang dựng thẳng đứng. */
  FIG.slide = (function () {
    var L = [80, 176], T = [80, 50], F = [80 + 126 / Math.tan(35 * Math.PI / 180), 176], s = ln(30, 176, 384, 176, '#15803d', 5, ' data-part="ground"') + ln(L[0], L[1], T[0], T[1], INK, 5, ' data-part="ladder"') + ln(T[0], T[1], F[0], F[1], BLUE, 6, ' data-part="slide"');
    s += arc(F[0], F[1], 46, 145, 180) + arc(F[0], F[1], 34, 0, 145, '#9333ea') + path('M80 156 H100 V176', 'none', RED, 3) + arc(80, 50, 34, 270, 325);
    var p = function (c, r, d, t) { var z = at(c[0], c[1], r, d); return tx(z[0], z[1] + 7, t); };
    return fig(206, s + p(F, 66, 162, '1') + p(L, 40, 38, '2') + p(F, 52, 72, '3') + p(T, 52, 297, '4'),
      'Cầu trượt nhìn từ bên cạnh. Góc 1 ở chân mặt trượt, phía trong. Góc 2 giữa thang đứng và mặt đất. Góc 3 ở chân mặt trượt, phía ngoài. Góc 4 ở trên đỉnh, giữa thang và mặt trượt.', 'A slide seen from the side. Angle 1 is at the foot of the slide, on the inside. Angle 2 is between the upright ladder and the ground. Angle 3 is at the foot of the slide, on the outside. Angle 4 is at the top, between the ladder and the slide.');
  })();

  FIG.slip = fig(112, table([40, 200, 360], [['Cân được', 'Weighed'], ['Đổi ra kg', 'In kg']], [[['4 tấn 6 yến', '4 t 6 yen'], '4 600 kg']]),
    'Phiếu cân: cân được 4 tấn 6 yến, đổi ra kg ghi 4 600 kg.', 'Weighing slip: weighed 4 tonnes 6 yen, written as 4 600 kg.');

  FIG.loads = fig(238, table([70, 170, 330], [['Lô', 'Load'], ['Khối lượng', 'Mass']], [['A', ['3 tạ 2 yến', '3 q 2 yen']], ['B', '305 kg'], ['C', ['33 yến', '33 yen']], ['D', ['3 tạ 9 kg', '3 q 9 kg']]]),
    'Bảng khối lượng bốn lô: A 3 tạ 2 yến, B 305 kg, C 33 yến, D 3 tạ 9 kg.', 'Masses of four loads: A 3 quintals 2 yen, B 305 kg, C 33 yen, D 3 quintals 9 kg.');

  FIG.museum = fig(238, table([14, 84, 222, 294, 386], [['Dòng', 'Row'], ['Công trình', 'Building'], ['Năm', 'Year'], ['Thế kỉ', 'Century']], [['1', ['Cầu đá', 'Bridge'], '1400', 'XV'], ['2', ['Giếng cổ', 'Well'], '1687', 'XVII'], ['3', ['Đình làng', 'Village hall'], '1789', 'XVIII'], ['4', ['Nhà máy', 'Factory'], '1935', 'XX']]),
    'Bảng bốn công trình giả sử. Dòng 1: cầu đá, năm 1400, thế kỉ XV. Dòng 2: giếng cổ, năm 1687, thế kỉ XVII. Dòng 3: đình làng, năm 1789, thế kỉ XVIII. Dòng 4: nhà máy, năm 1935, thế kỉ XX.',
    'Table of four made-up buildings. Row 1: bridge, 1400, Century XV. Row 2: well, 1687, Century XVII. Row 3: village hall, 1789, Century XVIII. Row 4: factory, 1935, Century XX.');

  KL.toan4OnTapDrills = [
    /* ================= Bộ 1 ================= */
    { id: 'toan4-ot-so-lon', title: { vi: 'Toán 4 · Số lớn, so sánh và làm tròn', en: 'Maths 4 · Large numbers, comparing and rounding' }, goal: GOAL,
      levels: [
        lv('m4-bn-read', 'Đọc, viết số lớn', 'Reading and writing large numbers'),
        lv('m4-bn-build', 'Tạo số theo hàng và lớp', 'Building numbers by place'),
        lv('m4-bn-apply', 'Dùng số lớn trong đời sống', 'Large numbers in daily life'),
        lv('m4-cr-cmp', 'So sánh, sắp xếp số lớn', 'Comparing and ordering'),
        lv('m4-cr-round', 'Làm tròn số', 'Rounding'),
        lv('m4-cr-apply', 'Số làm tròn trong tin tức', 'Rounded numbers in the news')],
      questions: [
        q('m4-bn-read-de1', 'explain', 'm4-big-numbers', 2, 'Số 7 090 300 đọc là gì?', 'How do you read 7 090 300?',
          [
            o('bảy triệu không trăm chín mươi nghìn ba trăm', 'seven million ninety thousand three hundred', 'Tách lớp 7 | 090 | 300 rồi đọc từng lớp.', 'Split it as 7 | 090 | 300 and read each period.'),
            o('bảy triệu không trăm linh chín nghìn ba trăm', 'seven million nine thousand three hundred', 'Cách đọc này ứng với lớp nghìn là 009. Con xem lại chữ số 9 đứng ở hàng nào.', 'This matches a thousands period of 009. Check which place the 9 is in.'), // lỗi: đọc 090 thành 009
            o('bảy triệu chín trăm nghìn ba trăm', 'seven million nine hundred thousand three hundred', 'Cách đọc này ứng với lớp nghìn là 900. Con tách số thành từng lớp 3 chữ số.', 'This matches a thousands period of 900. Split the number into groups of 3 digits.'), // lỗi: đọc 090 thành 900
            o('bảy trăm linh chín nghìn ba trăm', 'seven hundred nine thousand three hundred', 'Cách đọc này làm mất lớp triệu. Con đếm lại xem số có mấy lớp.', 'This loses the millions period. Count how many periods there are.')], // lỗi: bỏ sót một chữ số 0
          'Tách lớp từ phải sang trái: 7 | 090 | 300. Lớp 090 đọc là không trăm chín mươi.', 'Split from the right: 7 | 090 | 300. The period 090 is read as ninety.'),
        q('m4-bn-read-de2', 'compute', 'm4-big-numbers', 0, 'Bảng hàng và lớp ghi một số như hình. Chữ số 6 trong số đó có giá trị bao nhiêu?', 'The place value chart shows a number. What is the digit 6 worth?',
          [
            n('6 000 000', 'Chữ số 6 đứng ở hàng triệu.', 'The 6 is in the millions place.'),
            n('60 000 000', 'Giá trị này là của hàng chục triệu. Con xem 6 ở phòng thứ mấy của lớp triệu.', 'That is for the ten millions place. See which room of the millions the 6 is in.'), // lỗi: lệch lên một hàng
            n('6', 'Đây mới là chữ số. Giá trị còn tuỳ vào chỗ đứng của chữ số.', 'That is only the digit. Its value depends on where it stands.'), // lỗi: nhầm chữ số với giá trị
            n('600 000', 'Hàng trăm nghìn nằm ở lớp nghìn. Chữ số 6 có ở lớp đó không?', 'Hundred thousands are in the thousands period. Is the 6 there?')], // lỗi: lệch xuống một hàng
          'Lớp triệu có hàng trăm triệu, chục triệu và triệu. Chữ số 6 đứng ở hàng triệu nên có giá trị 6 000 000.', 'The millions period has hundred millions, ten millions and millions. The 6 is in the millions place, so it is worth 6 000 000.', FIG.places),
        q('m4-bn-build-de1', 'compute', 'm4-big-numbers', 1, 'Số gồm 4 triệu, 7 trăm nghìn, 2 nghìn và 5 chục viết là gì?', 'Which number is made of 4 millions, 7 hundred thousands, 2 thousands and 5 tens?',
          [
            n('4 702 050', 'Mỗi lớp viết đủ 3 chữ số: 4 | 702 | 050.', 'Each period has 3 digits: 4 | 702 | 050.'),
            n('4 720 050', 'Ở đây chữ số 2 đứng ở hàng chục nghìn. Đề cho 2 nghìn.', 'Here the 2 is in the ten thousands place. The question says 2 thousands.'), // lỗi: đặt nhầm hàng
            n('4 725', 'Cách này chỉ viết các chữ số cạnh nhau. Hàng nào không có thì viết 0.', 'This just puts the digits side by side. Write 0 for each empty place.'), // lỗi: bỏ các chữ số 0
            n('4 702 005', 'Ở đây chữ số 5 đứng ở hàng đơn vị. Đề cho 5 chục.', 'Here the 5 is in the ones place. The question says 5 tens.')], // lỗi: chục thành đơn vị
          'Lớp triệu là 4, lớp nghìn là 702, lớp đơn vị là 050. Số cần viết là 4 702 050.', 'The millions are 4, the thousands 702 and the ones 050. The number is 4 702 050.'),
        q('m4-bn-build-de2', 'compute', 'm4-big-numbers', 3, 'Con ghép cả sáu thẻ, mỗi thẻ dùng một lần. Số lớn nhất có chữ số 0 ở hàng trăm là số nào?', 'Use all six cards once each. What is the largest number with 0 in the hundreds place?',
          [
            n('865 031', 'Chữ số lớn đứng ở hàng cao, còn 0 đứng đúng hàng trăm.', 'Bigger digits go in higher places, and 0 sits in the hundreds place.'),
            n('865 310', 'Số này đặt 0 ở hàng đơn vị. Con đếm hàng từ phải sang trái để tìm hàng trăm.', 'This has 0 in the ones place. Count places from the right to find the hundreds.'), // lỗi: quên điều kiện về chữ số 0
            n('865 301', 'Số này đặt 0 ở hàng chục. Con đọc lại điều kiện của chữ số 0.', 'This has 0 in the tens place. Reread the rule about the 0.'), // lỗi: nhầm hàng
            n('856 031', 'Số 0 đúng chỗ rồi. Con so hàng chục nghìn, 5 và 6, chữ số nào lớn hơn?', 'The 0 is in the right place. In the ten thousands, which is bigger, 5 or 6?')], // lỗi: chưa phải số lớn nhất
          'Giữ 0 ở hàng trăm. Các thẻ còn lại xếp từ lớn đến bé vào các hàng từ cao xuống thấp: 8, 6, 5, rồi 3, 1. Được 865 031.', 'Keep 0 in the hundreds place. Put the other cards from big to small, from the highest place down: 8, 6, 5, then 3, 1. That makes 865 031.', FIG.cards),
        q('m4-bn-apply-de1', 'what-if', 'm4-big-numbers', 2, 'Bảng đếm lượt khách của khu vui chơi (giả sử) đang ghi số như hình. Thêm 10 lượt khách nữa thì bảng ghi số nào?', 'A park’s visitor counter (made-up numbers) shows the number in the picture. What will it show after 10 more visitors?',
          [
            n('310 000', 'Hàng chục đủ 10 thì đổi lên hàng trăm, rồi cứ thế đổi tiếp.', 'Ten tens make a hundred, and the swap keeps going up.'),
            n('309 900', 'Hàng chục về 0 rồi nhưng số lại bé đi. Con nhớ thêm 1 sang hàng liền trên.', 'The tens went to 0 but the number got smaller. Remember to add 1 to the next place.'), // lỗi: quên thêm sang hàng trên
            n('310 990', 'Cách này thêm 1 nghìn. Đề chỉ thêm 10 lượt.', 'This adds 1 thousand. Only 10 visitors were added.'), // lỗi: cộng nhầm hàng
            n('400 000', 'Số này lớn hơn nhiều quá. Chữ số 0 ở hàng chục nghìn khi thêm 1 thì thành mấy?', 'This is far too big. What does the 0 in the ten thousands place become when you add 1?')], // lỗi: đẩy nhớ sai hàng
          'Hàng chục 9 thêm 1 thành 10 chục, đổi lên hàng trăm. Hàng trăm và hàng nghìn cũng đủ 10. Hàng chục nghìn từ 0 thành 1. Bảng ghi 310 000.', 'The tens go from 9 to 10 and swap for a hundred. The hundreds and thousands fill up too. The ten thousands go from 0 to 1. The counter shows 310 000.', FIG.counter),
        q('m4-bn-apply-de2', 'real-world', 'm4-big-numbers', 1, 'Bố đếm tiền trong ngăn kéo rồi ghi vào bảng (giả sử). Bố có tất cả bao nhiêu tiền?', 'Dad counts the money in a drawer and fills in the table (made-up numbers). How much is there in total?',
          [
            o('1 960 000 đồng', '1 960 000 dong', 'Tính tiền từng loại trước rồi cộng lại.', 'Work out each kind of note first, then add.'),
            o('610 000 đồng', '610 000 dong', 'Số này chỉ tính mỗi loại một tờ. Con xem cột số tờ.', 'This counts one note of each kind. Look at the “How many” column.'), // lỗi: quên nhân số tờ
            o('1 900 000 đồng', '1 900 000 dong', 'Số này còn thiếu một loại tiền. Con kiểm tra lại đủ ba dòng.', 'One kind of note is missing here. Check all three rows.'), // lỗi: bỏ sót loại 10 000
            o('2 500 000 đồng', '2 500 000 dong', 'Cách này coi tờ 10 000 như tờ 100 000. Con đếm lại chữ số 0.', 'This treats 10 000 notes as 100 000 notes. Count the zeros again.')], // lỗi: thừa một chữ số 0
          '3 tờ 500 000 là 1 500 000 đồng. 4 tờ 100 000 là 400 000 đồng. 6 tờ 10 000 là 60 000 đồng. Tất cả là 1 960 000 đồng.', 'Three 500 000 notes make 1 500 000 dong. Four 100 000 notes make 400 000 dong. Six 10 000 notes make 60 000 dong. The total is 1 960 000 dong.', FIG.notes),
        q('m4-cr-cmp-de1', 'compute', 'm4-compare-round', 3, 'Chữ số nào điền vào ô ■ để 5 38■ 200 > 5 387 900?', 'Which digit goes in the box ■ so that 5 38■ 200 > 5 387 900?',
          [
            n('8', 'Khi đó hàng nghìn là 8 > 7, không cần so tiếp.', 'Then the thousands are 8 > 7, so you can stop there.'),
            n('7', 'Lúc này hàng nghìn bằng nhau. Con so tiếp hàng trăm, 2 với 9.', 'Now the thousands are equal. Compare the hundreds next, 2 with 9.'), // lỗi: dừng khi hàng nghìn bằng nhau
            n('6', 'Lúc này hàng nghìn là 6, bé hơn 7. Con cần số bên trái lớn hơn.', 'Now the thousands are 6, less than 7. The left number must be larger.'), // lỗi: ngược chiều dấu lớn
            n('0', 'Lúc này số bên trái là 5 380 200. Con so hàng nghìn của hai số.', 'Now the left number is 5 380 200. Compare the thousands.')], // lỗi: bỏ qua hàng nghìn
          'Các hàng từ triệu đến chục nghìn giống nhau nên so hàng nghìn. Nếu điền 7 thì hàng trăm 2 < 9. Vậy phải điền chữ số lớn hơn 7, ở đây là 8.', 'The digits match down to the ten thousands, so compare the thousands. With 7, the hundreds give 2 < 9. So the digit must be greater than 7, here 8.'),
        q('m4-cr-cmp-de2', 'compute', 'm4-compare-round', 0, 'Bảng ghi số dân của bốn huyện (giả sử). Xếp theo số dân từ ít đến nhiều thì được thứ tự nào?', 'The table shows how many people live in four districts (made-up). What is the order from fewest to most?',
          [
            n('A, D, C, B', 'Đếm số chữ số trước, rồi so từng hàng từ trái sang.', 'Count the digits first, then compare place by place from the left.'),
            n('C, B, A, D', 'Thứ tự này chỉ nhìn chữ số đầu. Con đếm xem mỗi số có mấy chữ số.', 'This only looks at the first digit. Count how many digits each number has.'), // lỗi: chỉ so chữ số đầu
            n('A, D, B, C', 'Hai huyện cuối bị đổi chỗ. Con so hàng chục nghìn của B và C.', 'The last two are swapped. Compare the ten thousands of B and C.'), // lỗi: so sai 1 020 600 và 1 002 900
            n('B, C, D, A', 'Đây là thứ tự từ nhiều đến ít. Con đọc lại yêu cầu.', 'This goes from most to fewest. Reread the question.')], // lỗi: xếp ngược
          'A và D có 6 chữ số nên bé hơn B và C. 895 400 < 985 700. Với B và C, hàng chục nghìn 0 < 2 nên 1 002 900 < 1 020 600.', 'A and D have 6 digits, so they are less than B and C. 895 400 < 985 700. For B and C, the ten thousands give 0 < 2, so 1 002 900 < 1 020 600.', FIG.towns),
        q('m4-cr-round-de1', 'compute', 'm4-compare-round', 2, 'Làm tròn số 4 738 500 đến hàng chục nghìn thì được số nào?', 'What is 4 738 500 rounded to the nearest ten thousand?',
          [
            n('4 740 000', 'Chữ số hàng nghìn là 8 nên làm tròn lên.', 'The thousands digit is 8, so round up.'),
            n('4 730 000', 'Cách này giữ nguyên hàng chục nghìn. Con nhìn chữ số hàng nghìn để biết lên hay xuống.', 'This keeps the ten thousands the same. Look at the thousands digit to decide up or down.'), // lỗi: luôn làm tròn xuống
            n('4 739 000', 'Số này làm tròn đến hàng nghìn. Con đọc lại tên hàng trong đề.', 'This is rounded to the thousands. Check which place the question names.'), // lỗi: sai hàng
            n('4 700 000', 'Số này làm tròn đến hàng trăm nghìn. Con đọc lại tên hàng trong đề.', 'This is rounded to the hundred thousands. Check which place the question names.')], // lỗi: sai hàng
          'Làm tròn đến hàng chục nghìn thì nhìn hàng nghìn. Ở đây là 8, từ 5 trở lên nên thêm 1 vào hàng chục nghìn: 4 740 000.', 'To round to the ten thousands, look at the thousands. It is 8, which is 5 or more, so add 1 to the ten thousands: 4 740 000.'),
        q('m4-cr-round-de2', 'what-if', 'm4-compare-round', 1, 'Số nào dưới đây làm tròn đến hàng nghìn thì được 72 000?', 'Which number rounds to 72 000 to the nearest thousand?',
          [
            n('71 500', 'Hàng trăm là 5 nên 71 nghìn làm tròn lên.', 'The hundreds digit is 5, so 71 thousand rounds up.'),
            n('71 499', 'Hàng trăm ở đây là 4. Con xem 4 thì làm tròn lên hay xuống.', 'The hundreds digit here is 4. Does 4 round up or down?'), // lỗi: nhìn chữ số cuối 9
            n('72 500', 'Hàng trăm ở đây là 5. Con thử làm tròn lại xem được mấy nghìn.', 'The hundreds digit here is 5. Round it again and see how many thousands you get.'), // lỗi: nghĩ 5 thì làm tròn xuống
            n('72 910', 'Hàng nghìn đã là 2 nhưng số này gần số nghìn tiếp theo hơn. Con nhìn hàng trăm.', 'It already has 2 thousands, but it is nearer the next thousand. Look at the hundreds.')], // lỗi: chỉ nhìn phần đầu 72
          'Làm tròn đến hàng nghìn thì nhìn hàng trăm. 71 500 có hàng trăm là 5 nên lên 72 000. Số 71 499 xuống 71 000, còn 72 500 và 72 910 lên 73 000.', 'To round to the thousands, look at the hundreds. 71 500 has 5 hundreds, so it goes up to 72 000. 71 499 goes down to 71 000, while 72 500 and 72 910 go up to 73 000.'),
        q('m4-cr-apply-de1', 'real-world', 'm4-compare-round', 3, 'Một khu chợ có 48 650 lượt khách trong tháng (giả sử). Na viết “khoảng 50 000”, Tí viết “khoảng 49 000”. Ai làm tròn đúng?', 'A market had 48 650 visitors in a month (made-up). Na writes “about 50 000” and Ti writes “about 49 000”. Who rounded correctly?',
          [
            o('Cả hai bạn đều đúng', 'Both of them are right', 'Mỗi bạn làm tròn đến một hàng khác nhau.', 'Each child rounded to a different place.'),
            o('Chỉ có bạn Na đúng', 'Only Na is right', 'Con thử làm tròn 48 650 đến hàng nghìn xem được số nào.', 'Try rounding 48 650 to the nearest thousand.'), // lỗi: chỉ chấp nhận một cách làm tròn
            o('Chỉ có bạn Tí đúng', 'Only Ti is right', 'Con thử làm tròn 48 650 đến hàng chục nghìn xem được số nào.', 'Try rounding 48 650 to the nearest ten thousand.'), // lỗi: cho rằng càng gần càng đúng
            o('Cả hai bạn đều sai', 'Both of them are wrong', 'Số làm tròn không cần bằng số thật. Con xem mỗi bạn làm tròn đến hàng nào.', 'A rounded number need not equal the real one. See which place each child used.')], // lỗi: số làm tròn phải bằng số thật
          'Hàng nghìn của 48 650 là 8, từ 5 trở lên nên đến hàng chục nghìn được 50 000. Hàng trăm là 6 nên đến hàng nghìn được 49 000.', 'The thousands digit of 48 650 is 8, which is 5 or more, so to the ten thousands it is 50 000. The hundreds digit is 6, so to the thousands it is 49 000.'),
        q('m4-cr-apply-de2', 'explain', 'm4-compare-round', 0, 'Báo viết một video có “khoảng 300 000 lượt xem”. Số này đã làm tròn đến hàng trăm nghìn. Video có đúng bao nhiêu lượt xem?', 'The news says a video has “about 300 000 views”, rounded to the nearest hundred thousand. Exactly how many views does it have?',
          [
            o('Chưa biết được con số đúng', 'We cannot tell the exact number', 'Nhiều số khác nhau cùng làm tròn thành 300 000.', 'Many different numbers round to 300 000.'),
            o('Đúng 300 000 lượt xem', 'Exactly 300 000 views', 'Chữ “khoảng” cho biết đây là số làm tròn. Con thử làm tròn 312 000 xem.', 'The word “about” tells you it is rounded. Try rounding 312 000.'), // lỗi: coi số làm tròn là số thật
            o('Chắc chắn hơn 300 000 lượt', 'Definitely over 300 000 views', 'Số thật cũng có thể bé hơn. Con thử làm tròn 290 000 xem.', 'The real number could be smaller. Try rounding 290 000.'), // lỗi: chỉ nghĩ tới làm tròn xuống
            o('Chắc chắn chưa đến 300 000 lượt', 'Definitely under 300 000 views', 'Số thật cũng có thể lớn hơn. Con thử làm tròn 312 000 xem.', 'The real number could be larger. Try rounding 312 000.')], // lỗi: chỉ nghĩ tới làm tròn lên
          'Mọi số từ 250 000 đến 349 999 làm tròn đến hàng trăm nghìn đều được 300 000. Vì vậy chưa biết được con số đúng.', 'Every number from 250 000 to 349 999 rounds to 300 000 to the nearest hundred thousand. So the exact number is unknown.')
      ]
    },
    /* ================= Bộ 2 ================= */
    { id: 'toan4-ot-nhan-chia', title: { vi: 'Toán 4 · Nhân, chia với số có hai chữ số', en: 'Maths 4 · Multiplying and dividing by two-digit numbers' }, goal: GOAL,
      levels: [
        lv('m4-x2-method', 'Tách số và đặt tính nhân', 'Splitting and column multiplication'),
        lv('m4-x2-apply', 'Ước lượng và dùng phép nhân', 'Estimating and using multiplication'),
        lv('m4-d2-trial', 'Thử thương rồi chỉnh lại', 'Trying and adjusting a quotient'),
        lv('m4-d2-apply', 'Chia, thử lại và vận dụng', 'Dividing, checking and applying')],
      questions: [
        q('m4-x2-method-de1', 'explain', 'm4-multiply-2digit', 2, 'Để tính 34 × 26, con chia hình chữ nhật thành bốn ô như hình. Ô nào có tích bằng 180?', 'To work out 34 × 26, the rectangle is split into four boxes. Which box has a product of 180?',
          [
            o('Ô C', 'Box C', 'Ô này có cạnh 30 và 6.', 'This box has sides 30 and 6.'),
            o('Ô A', 'Box A', 'Ô này có cạnh 30 và 20. Con nhân hai số tròn chục đó xem.', 'This box has sides 30 and 20. Multiply those two tens.'), // lỗi: 3 × 2 rồi nhầm
            o('Ô B', 'Box B', 'Ô này có cạnh 4 và 20. Con nhân lại xem được bao nhiêu.', 'This box has sides 4 and 20. Multiply and see what you get.'), // lỗi: nhầm hàng với cột
            o('Ô D', 'Box D', 'Ô này nhỏ nhất, có cạnh 4 và 6. Tích của ô này bé hơn 100.', 'This is the smallest box, with sides 4 and 6. Its product is less than 100.')], // lỗi: chọn theo số 6
          '180 = 30 × 6 nên là ô có cạnh trên 30 và cạnh bên 6. Đó là ô C.', '180 = 30 × 6, so it is the box with top side 30 and left side 6. That is box C.', FIG.grid),
        q('m4-x2-method-de2', 'find-error', 'm4-multiply-2digit', 3, 'Quân đặt tính 58 × 31 như hình nhưng bị sai. Kết quả đúng là bao nhiêu?', 'Quan sets out 58 × 31 as shown, but it is wrong. What is the correct result?',
          [
            n('1 798', 'Dòng 174 là 174 chục nên phải lùi sang trái một cột.', 'The 174 line means 174 tens, so it must shift one column left.'),
            n('232', 'Đây là kết quả của Quân. Con ước lượng 60 × 30 rồi so xem có hợp lí không.', 'This is Quan’s result. Estimate 60 × 30 and see if it makes sense.'), // lỗi: tin kết quả thẳng cột
            n('754', 'Cách này lùi cột ở dòng thứ nhất. Dòng nào mới là nhân với chữ số hàng chục?', 'This shifts the first line. Which line comes from the tens digit?'), // lỗi: lùi nhầm dòng, 580 + 174
            n('1 740', 'Đây mới là 58 × 30. Con cộng thêm tích riêng thứ nhất nữa.', 'This is only 58 × 30. Add the first partial product too.')], // lỗi: quên tích riêng thứ nhất
          '58 × 1 = 58. 58 × 3 chục = 174 chục, tức là 1 740. Cộng lại: 58 + 1 740 = 1 798. Ước lượng 60 × 30 = 1 800, rất gần.', '58 × 1 = 58. 58 × 3 tens = 174 tens, which is 1 740. Add them: 58 + 1 740 = 1 798. The estimate 60 × 30 = 1 800 is very close.', FIG.column),
        q('m4-x2-apply-de1', 'compute', 'm4-multiply-2digit', 0, 'Con làm tròn hai thừa số đến hàng chục để ước lượng 68 × 32. Con nhẩm được bao nhiêu?', 'Round both factors to the nearest ten to estimate 68 × 32. What do you get?',
          [
            n('2 100', 'Nhẩm 70 × 30.', 'Work out 70 × 30.'),
            n('210', 'Cách này thiếu một chữ số 0. Cả hai số đều là số tròn chục.', 'A zero is missing. Both numbers are tens.'), // lỗi: 70 × 3
            n('1 800', 'Cách này làm tròn 68 xuống 60. Số 68 gần số tròn chục nào nhất?', 'This rounds 68 down to 60. Which ten is 68 nearest to?'), // lỗi: 60 × 30
            n('2 176', 'Đây là tích đúng của phép nhân. Đề hỏi số ước lượng.', 'This is the exact product. The question asks for an estimate.')], // lỗi: tính đúng thay vì ước lượng
          '68 gần 70, còn 32 gần 30. 70 × 30 = 2 100. Tích đúng là 2 176, gần với số ước lượng.', '68 is near 70 and 32 is near 30. 70 × 30 = 2 100. The exact product is 2 176, close to the estimate.'),
        q('m4-x2-apply-de2', 'real-world', 'm4-multiply-2digit', 1, 'Một vườn cam (giả sử) có 26 hàng, mỗi hàng 18 cây. Bác Tư trồng thêm 4 hàng như thế. Vườn có tất cả bao nhiêu cây?', 'An orange orchard (made-up) has 26 rows of 18 trees. Mr Tu plants 4 more rows like these. How many trees are there altogether?',
          [
            o('540 cây', '540 trees', 'Có tất cả 30 hàng, mỗi hàng 18 cây.', 'There are 30 rows of 18 trees.'),
            o('468 cây', '468 trees', 'Đây là số cây lúc đầu. Con tính thêm các hàng mới trồng.', 'This is the number at the start. Include the new rows.'), // lỗi: quên phần thêm
            o('472 cây', '472 trees', 'Cách này cộng thêm 4 cây. Đề thêm 4 hàng, mỗi hàng nhiều cây.', 'This adds 4 trees. The question adds 4 rows, each with many trees.'), // lỗi: nhầm hàng với cây
            o('72 cây', '72 trees', 'Đây chỉ là số cây mới trồng. Con cộng với số cây có sẵn.', 'This is only the new trees. Add the trees that were already there.')], // lỗi: chỉ tính phần thêm
          '26 + 4 = 30 hàng. 18 × 30 = 540 cây.', '26 + 4 = 30 rows. 18 × 30 = 540 trees.'),
        q('m4-d2-trial-de1', 'explain', 'm4-divide-2digit', 3, 'Chia 243 : 38, con làm tròn 38 thành 40 rồi thử thương 6. Vì 38 × 6 = 228 nên kết luận nào đúng?', 'For 243 ÷ 38, you round 38 to 40 and try the quotient 6. Since 38 × 6 = 228, which conclusion is right?',
          [
            o('Thương là 6, dư 15', 'The quotient is 6, remainder 15', 'Số dư bé hơn 38 nên không phải chỉnh nữa.', 'The remainder is less than 38, so no change is needed.'),
            o('Thương là 6, dư 25', 'The quotient is 6, remainder 25', 'Thương thử được rồi. Con trừ lại 243 − 228, nhớ mượn ở hàng chục.', 'The trial quotient is fine. Subtract 243 − 228 again and borrow from the tens.'), // lỗi: trừ quên mượn
            o('Phải tăng thương lên 7', 'The quotient must go up to 7', 'Chỉ tăng khi phần dư từ 38 trở lên. Con tìm phần dư trước.', 'Go up only when the remainder is 38 or more. Find the remainder first.'), // lỗi: thấy còn dư là tăng
            o('Phải giảm thương xuống 5', 'The quotient must go down to 5', 'Chỉ giảm khi tích lớn hơn 243. Con so 228 với 243.', 'Go down only when the product is more than 243. Compare 228 with 243.')], // lỗi: đảo điều kiện tăng, giảm
          '243 − 228 = 15. Vì 228 không vượt quá 243 và 15 < 38 nên thương 6 là đúng.', '243 − 228 = 15. Since 228 is not more than 243 and 15 < 38, the quotient 6 is right.'),
        q('m4-d2-trial-de2', 'compute', 'm4-divide-2digit', 1, 'Bốn bạn thử thương cho bốn phép chia như trong bảng. Bạn nào phải giảm thương đi 1?', 'Four children try quotients for the divisions in the table. Who must lower the quotient by 1?',
          [
            o('Bạn Bình', 'Binh', '42 × 6 = 252, lớn hơn 250.', '42 × 6 = 252, which is more than 250.'),
            o('Bạn An', 'An', 'Con nhân 28 × 6 rồi so với 176. Tích có vượt quá không?', 'Multiply 28 × 6 and compare with 176. Is it too big?'), // lỗi: không nhân thử
            o('Bạn Chi', 'Chi', 'Con nhân 34 × 5 rồi xem phần còn lại. Phần dư đó cho biết phải tăng hay giảm?', 'Multiply 34 × 5 and look at what is left. Does that mean up or down?'), // lỗi: nhầm tăng với giảm
            o('Bạn Dũng', 'Dung', 'Con nhân 52 × 6 rồi so với 315. Tích có vượt quá không?', 'Multiply 52 × 6 and compare with 315. Is it too big?')], // lỗi: thấy tích gần số bị chia
          'Tích vượt quá số bị chia thì giảm thương. 42 × 6 = 252 > 250 nên Bình phải giảm. An và Dũng đã đúng. Chi còn dư 39 ≥ 34 nên phải tăng.', 'Lower the quotient when the product is more than the dividend. 42 × 6 = 252 > 250, so Binh must go down. An and Dung are right. Chi has 39 left, and 39 ≥ 34, so Chi must go up.', FIG.trials),
        q('m4-d2-apply-de1', 'compute', 'm4-divide-2digit', 2, 'Một phép chia có số chia 27, thương 14 và số dư 9. Số bị chia là số nào?', 'A division has divisor 27, quotient 14 and remainder 9. What is the dividend?',
          [
            n('387', 'Lấy thương nhân số chia rồi cộng số dư.', 'Multiply the quotient by the divisor, then add the remainder.'),
            n('378', 'Đây mới là 27 × 14. Con còn số dư chưa dùng.', 'This is only 27 × 14. The remainder has not been used.'), // lỗi: quên số dư
            n('369', 'Cách này trừ đi số dư. Phần dư là phần còn thừa ra, nên phải làm gì?', 'This takes the remainder away. The remainder is extra, so what should you do?'), // lỗi: trừ số dư
            n('50', 'Cách này cộng cả ba số. Con nhớ lại cách thử lại phép chia.', 'This adds all three numbers. Recall how to check a division.')], // lỗi: cộng cả ba số
          'Số bị chia = thương × số chia + số dư = 14 × 27 + 9 = 378 + 9 = 387.', 'Dividend = quotient × divisor + remainder = 14 × 27 + 9 = 378 + 9 = 387.'),
        q('m4-d2-apply-de2', 'real-world', 'm4-divide-2digit', 0, 'Một xưởng gốm (giả sử) có 3 264 cái cốc, xếp vào các thùng, mỗi thùng 32 cái. Xếp được bao nhiêu thùng?', 'A pottery workshop (made-up) packs 3 264 cups into boxes of 32. How many boxes does it fill?',
          [
            o('102 thùng', '102 boxes', 'Hạ 6 mà 6 < 32 nên phải viết 0 vào thương.', 'Bring down 6; 6 < 32, so write 0 in the quotient.'),
            o('12 thùng', '12 boxes', 'Con thử lại 12 × 32, còn cách 3 264 rất xa. Con xem lúc hạ chữ số 6.', 'Check 12 × 32; it is far from 3 264. Look at the step where you bring down the 6.'), // lỗi: quên chữ số 0 ở thương
            o('120 thùng', '120 boxes', 'Con thử lại 120 × 32, vượt quá 3 264. Con xem chữ số 0 nằm ở đâu.', 'Check 120 × 32; it is over 3 264. Think about where the 0 belongs.'), // lỗi: đặt sai chỗ chữ số 0
            o('3 232 thùng', '3 232 boxes', 'Cách này lấy số cốc trừ 32. Chia vào các thùng bằng nhau thì dùng phép tính nào?', 'This subtracts 32 from the cups. Which operation shares things into equal boxes?')], // lỗi: trừ thay vì chia
          '32 : 32 = 1. Hạ 6, 6 < 32 nên viết 0. Hạ 4 được 64, 64 : 32 = 2. Vậy có 102 thùng. Thử lại: 102 × 32 = 3 264.', '32 ÷ 32 = 1. Bring down 6; 6 < 32, so write 0. Bring down 4 to get 64; 64 ÷ 32 = 2. So 102 boxes. Check: 102 × 32 = 3 264.')
      ]
    },
    /* ================= Bộ 3 ================= */
    { id: 'toan4-ot-bieu-thuc-day-co', title: { vi: 'Toán 4 · Biểu thức chứa chữ và dây cờ', en: 'Maths 4 · Expressions with letters and flag ropes' }, goal: GOAL,
      levels: [
        lv('m4-ex-val', 'Tính giá trị biểu thức chứa chữ', 'Evaluating expressions'),
        lv('m4-ex-form', 'Lập công thức bằng chữ', 'Writing formulas'),
        lv('m4-ex-apply', 'Dùng biểu thức trong đời sống', 'Using expressions'),
        lv('m4-fg-gaps', 'Đếm khoảng hở giữa các lá cờ', 'Counting gaps between flags'),
        lv('m4-fg-length', 'Tính chiều dài dây cờ', 'Finding the rope length')],
      questions: [
        q('m4-ex-val-de1', 'compute', 'm4-expressions', 1, 'Với a = 14 và b = 6, biểu thức a − b : 2 có giá trị bao nhiêu?', 'With a = 14 and b = 6, what is the value of a − b ÷ 2?',
          [
            n('11', 'Chia trước được 3, rồi lấy 14 trừ 3.', 'Divide first to get 3, then 14 take away 3.'),
            n('4', 'Cách này trừ trước rồi mới chia. Biểu thức không có ngoặc thì làm phép nào trước?', 'This subtracts first, then divides. With no brackets, which comes first?'), // lỗi: (14 − 6) : 2
            n('8', 'Đây mới là 14 − 6. Con xem lại phần chia cho 2.', 'This is only 14 − 6. Look again at the division by 2.'), // lỗi: bỏ phép chia
            n('1', 'Cách này lấy 14 chia 2 rồi trừ 6. Trong biểu thức, số nào chia cho 2?', 'This divides 14 by 2, then subtracts 6. Which number is divided by 2 here?')], // lỗi: 14 : 2 − 6
          'Thay số: 14 − 6 : 2. Không có ngoặc thì chia trước: 6 : 2 = 3. Rồi 14 − 3 = 11.', 'Put in the numbers: 14 − 6 ÷ 2. With no brackets, divide first: 6 ÷ 2 = 3. Then 14 − 3 = 11.'),
        q('m4-ex-val-de2', 'compute', 'm4-expressions', 3, 'Mỗi túi trong hình cho biết một chữ thay cho số nào. Biểu thức a × b − c có giá trị bao nhiêu?', 'Each bag shows which number a letter stands for. What is the value of a × b − c?',
          [
            n('41', 'Nhân trước được 45, rồi trừ 4.', 'Multiply first to get 45, then take away 4.'),
            n('9', 'Cách này lấy 5 − 4 trước. Phép trừ có nằm trong ngoặc đâu.', 'This does 5 − 4 first. The subtraction is not in brackets.'), // lỗi: 9 × (5 − 4)
            n('91', 'Cách này ghép 9 và 5 thành 95. Khi thay số con giữ nguyên dấu ×.', 'This joins 9 and 5 into 95. Keep the × sign when you put in numbers.'), // lỗi: 95 − 4
            n('49', 'Cách này cộng thêm 4. Con xem lại dấu trước chữ c.', 'This adds 4. Check the sign before the c.')], // lỗi: đọc nhầm dấu
          'Thay số: 9 × 5 − 4. Nhân trước, trừ sau: 45 − 4 = 41.', 'Put in the numbers: 9 × 5 − 4. Multiply first, then subtract: 45 − 4 = 41.', FIG.bags),
        q('m4-ex-form-de1', 'find-error', 'm4-expressions', 2, 'Bốn bạn viết biểu thức tính chu vi hình chữ nhật này. Biểu thức nào sai?', 'Four children write an expression for the perimeter of this rectangle. Which one is wrong?',
          [
            n('a + b × 2', 'Biểu thức này chỉ tính một cạnh a và hai cạnh b, còn thiếu một cạnh.', 'This counts one side a and two sides b, so a side is missing.'),
            n('(a + b) × 2', 'Biểu thức này đúng, cộng dài với rộng rồi nhân 2. Con tìm biểu thức đếm thiếu cạnh.', 'This one works: add the length and width, then double. Find the one that misses a side.'), // lỗi: không nhận ra công thức
            n('a + b + a + b', 'Biểu thức này đi đủ một vòng bốn cạnh. Con tìm biểu thức đếm thiếu cạnh.', 'This goes round all four sides. Find the one that misses a side.'), // lỗi: chỉ tin công thức quen
            n('a × 2 + b × 2', 'Biểu thức này có đủ hai cạnh a và hai cạnh b. Con tìm biểu thức đếm thiếu cạnh.', 'This has two sides a and two sides b. Find the one that misses a side.')], // lỗi: chỉ tin công thức quen
          'Chu vi gồm hai cạnh a và hai cạnh b. a + b × 2 nhân trước nên chỉ có một cạnh a. Muốn đúng phải có ngoặc.', 'The perimeter has two sides a and two sides b. In a + b × 2 you multiply first, so there is only one side a. It needs brackets.', FIG.rect),
        q('m4-ex-form-de2', 'explain', 'm4-expressions', 0, 'Con xếp các hình tam giác nối nhau bằng que diêm như hình. Biểu thức nào cho biết số que của n hình tam giác?', 'You join matchstick triangles in a strip as shown. Which expression gives the number of sticks for n triangles?',
          [
            n('1 + n × 2', 'Que đầu tiên dùng một lần, mỗi hình thêm 2 que.', 'There is one starting stick, and each triangle adds 2.'),
            n('n × 3', 'Cách này coi mỗi hình có 3 que riêng. Trong hình có que nào dùng chung không?', 'This gives every triangle its own 3 sticks. Are any sticks shared in the picture?'), // lỗi: đếm lặp que chung
            n('3 + n × 2', 'Con thử n = 1 rồi đếm que của một hình tam giác xem có khớp không.', 'Try n = 1 and count the sticks of one triangle. Does it match?'), // lỗi: tính hình đầu hai lần
            n('1 + n × 3', 'Đây là số que của dải hình vuông. Với tam giác, thêm một hình thì cần mấy que?', 'This is for a strip of squares. For triangles, how many sticks does one more shape need?')], // lỗi: chép công thức hình vuông
          'Hình thứ nhất cần 1 + 2 = 3 que. Mỗi hình sau dùng chung một que nên chỉ thêm 2. Với n = 3 có 1 + 3 × 2 = 7 que, đúng như hình.', 'The first triangle needs 1 + 2 = 3 sticks. Each new one shares a stick, so it adds only 2. With n = 3 there are 1 + 3 × 2 = 7 sticks, as in the picture.', FIG.sticks),
        q('m4-ex-apply-de1', 'real-world', 'm4-expressions', 3, 'Mẹ mua một bình nước giá 45 nghìn đồng và n cái bánh, mỗi cái 8 nghìn đồng. Biểu thức nào cho biết mẹ trả bao nhiêu nghìn đồng?', 'Mum buys a water bottle for 45 thousand dong and n cakes at 8 thousand dong each. Which expression gives the cost in thousand dong?',
          [
            n('45 + n × 8', 'Tiền bánh là n × 8, rồi cộng tiền bình nước.', 'The cakes cost n × 8, then add the bottle.'),
            n('(45 + n) × 8', 'Cách này nhân cả tiền bình nước với 8. Mẹ chỉ mua một bình.', 'This multiplies the bottle price by 8. Mum buys only one bottle.'), // lỗi: thêm ngoặc
            n('45 × n + 8', 'Cách này tính n bình nước và một cái bánh. Con đọc lại mẹ mua gì nhiều.', 'This is n bottles and one cake. Check which item Mum buys many of.'), // lỗi: đổi vai hai món
            n('45 + n + 8', 'Cách này cộng số bánh với tiền. Muốn có tiền bánh thì làm phép gì?', 'This adds a number of cakes to money. How do you get the price of the cakes?')], // lỗi: cộng số lượng với tiền
          'n cái bánh giá n × 8 nghìn đồng. Cộng một bình nước 45 nghìn đồng được 45 + n × 8.', 'n cakes cost n × 8 thousand dong. Add one bottle at 45 thousand dong: 45 + n × 8.'),
        q('m4-ex-apply-de2', 'compute', 'm4-expressions', 1, 'Bác thợ dùng hết 260 cm nẹp để viền kín bốn cạnh một ô cửa sổ hình vuông cạnh a. Khi đó a bằng bao nhiêu?', 'A worker uses 260 cm of trim to go all round a square window with side a. What is a?',
          [
            n('65 cm', 'Chu vi là a × 4 nên a = 260 : 4.', 'The perimeter is a × 4, so a = 260 ÷ 4.'),
            n('130 cm', 'Cách này chia cho 2. Hình vuông có mấy cạnh bằng nhau?', 'This divides by 2. How many equal sides does a square have?'), // lỗi: chia 2
            n('1 040 cm', 'Cách này nhân với 4. Đề đã cho cả vòng, còn hỏi một cạnh.', 'This multiplies by 4. The question gives the whole way round and asks for one side.'), // lỗi: nhân thay vì chia
            n('256 cm', 'Cách này trừ đi 4. Con viết lại công thức chu vi hình vuông.', 'This takes away 4. Write the formula for the perimeter of a square.')], // lỗi: 260 − 4
          'P = a × 4 = 260 nên a = 260 : 4 = 65 cm. Thử lại: 65 × 4 = 260.', 'P = a × 4 = 260, so a = 260 ÷ 4 = 65 cm. Check: 65 × 4 = 260.'),
        q('m4-fg-gaps-de1', 'compute', 'm4-flag-gaps', 0, 'Trên một dây thẳng treo 15 lá cờ. Giữa các lá cờ có bao nhiêu khoảng hở?', 'A straight rope has 15 flags. How many gaps are there between the flags?',
          [
            o('14 khoảng hở', '14 gaps', 'Trên dây thẳng, số khoảng hở kém số cờ 1 đơn vị.', 'On a straight rope there is one fewer gap than flags.'),
            o('15 khoảng hở', '15 gaps', 'Con thử vẽ 3 lá cờ trên dây thẳng rồi đếm khoảng hở xem.', 'Draw 3 flags on a straight rope and count the gaps.'), // lỗi: lấy bằng số cờ
            o('16 khoảng hở', '16 gaps', 'Cách này tính cả hai đầu dây. Đề chỉ hỏi khoảng nằm giữa hai lá cờ.', 'This counts both rope ends. The question asks only for gaps between flags.'), // lỗi: đếm cả hai đầu
            o('13 khoảng hở', '13 gaps', 'Cách này bớt đi 2. Con thử với 2 lá cờ xem có mấy khoảng hở.', 'This takes away 2. Try 2 flags: how many gaps are there?')], // lỗi: bớt 2
          'Cứ hai lá cờ kề nhau có một khoảng hở. 15 lá cờ có 15 − 1 = 14 khoảng hở.', 'Every two neighbouring flags have one gap. 15 flags have 15 − 1 = 14 gaps.'),
        q('m4-fg-gaps-de2', 'what-if', 'm4-flag-gaps', 2, 'Một vòng dây khép kín treo 10 lá cờ. Con cắt dây ở giữa một khoảng hở rồi kéo thẳng ra. Giữa các lá cờ còn mấy khoảng hở?', 'A closed loop has 10 flags. You cut the rope in the middle of one gap and pull it straight. How many gaps are left between the flags?',
          [
            o('9 khoảng hở', '9 gaps', 'Khoảng bị cắt trở thành hai đầu dây.', 'The gap you cut becomes the two rope ends.'),
            o('10 khoảng hở', '10 gaps', 'Vòng kín thì đúng là thế. Khoảng bị cắt có còn nằm giữa hai lá cờ không?', 'That is right for the closed loop. Is the cut gap still between two flags?'), // lỗi: không đổi khi cắt
            o('11 khoảng hở', '11 gaps', 'Cách này tính thêm hai mảnh dây ở hai đầu. Đề hỏi khoảng nằm giữa hai lá cờ.', 'This counts the two pieces at the ends. The question asks for gaps between flags.'), // lỗi: đếm hai đầu
            o('8 khoảng hở', '8 gaps', 'Chỉ cắt một chỗ thôi. Con đếm xem mất mấy khoảng hở.', 'There is only one cut. How many gaps does it remove?')], // lỗi: bớt 2
          'Vòng khép kín có 10 khoảng hở. Cắt một khoảng thì còn 9, đúng như dây thẳng treo 10 lá cờ.', 'The closed loop has 10 gaps. Cutting one leaves 9, just like a straight rope with 10 flags.', FIG.loop),
        q('m4-fg-length-de1', 'compute', 'm4-flag-gaps', 1, 'Dây cờ trong hình dài tất cả bao nhiêu xăng-ti-mét?', 'How many centimetres long is the whole flag rope in the picture?',
          [
            n('106 cm', 'Cộng đủ ba phần: cờ, khoảng hở và hai đầu dây.', 'Add all three parts: flags, gaps and both ends.'),
            n('114 cm', 'Cách này tính 3 khoảng hở. Con đếm lại khoảng nằm giữa hai lá cờ.', 'This uses 3 gaps. Count the spaces between flags again.'), // lỗi: thừa một khoảng hở
            n('91 cm', 'Cách này chỉ tính một đầu dây. Con nhìn cả bên trái và bên phải.', 'This uses only one end. Look at both the left and the right.'), // lỗi: thiếu một đầu
            n('76 cm', 'Cách này chưa tính hai đầu dây buộc. Con cộng thêm hai đầu nữa.', 'The two tie ends are missing here. Add them too.')], // lỗi: thiếu hai đầu
          '3 lá cờ: 3 × 20 = 60 cm. 2 khoảng hở: 2 × 8 = 16 cm. 2 đầu dây: 2 × 15 = 30 cm. Tất cả là 106 cm.', '3 flags: 3 × 20 = 60 cm. 2 gaps: 2 × 8 = 16 cm. 2 ends: 2 × 15 = 30 cm. The total is 106 cm.', FIG.rope),
        q('m4-fg-length-de2', 'compute', 'm4-flag-gaps', 3, 'Dây thẳng dài 120 cm treo 5 lá cờ, mỗi lá rộng 16 cm. Mỗi đầu dây chừa 10 cm. Các khoảng hở đều bằng nhau. Mỗi khoảng hở rộng bao nhiêu?', 'A straight 120 cm rope holds 5 flags, each 16 cm wide. Each end has 10 cm spare. All the gaps are equal. How wide is each gap?',
          [
            n('5 cm', 'Phần còn lại 20 cm chia cho 4 khoảng hở.', 'The 20 cm left is shared by 4 gaps.'),
            n('4 cm', 'Cách này chia cho 5. Giữa 5 lá cờ có mấy khoảng hở?', 'This divides by 5. How many gaps are there between 5 flags?'), // lỗi: chia cho số cờ
            n('20 cm', 'Đây là tổng của các khoảng hở. Con chia đều cho từng khoảng.', 'This is all the gaps together. Share it equally among them.'), // lỗi: chưa chia
            n('10 cm', 'Cách này quên trừ hai đầu dây. Con bớt cả hai đầu rồi chia lại.', 'This forgets to take away the two ends. Subtract both ends, then divide again.')], // lỗi: (120 − 80) : 4
          'Cờ chiếm 5 × 16 = 80 cm, hai đầu 2 × 10 = 20 cm. Còn 120 − 80 − 20 = 20 cm cho 4 khoảng hở. Mỗi khoảng 20 : 4 = 5 cm.', 'The flags take 5 × 16 = 80 cm and the ends 2 × 10 = 20 cm. That leaves 120 − 80 − 20 = 20 cm for 4 gaps. Each gap is 20 ÷ 4 = 5 cm.')
      ]
    },
    /* ================= Bộ 4 ================= */
    { id: 'toan4-ot-tong-hieu-trung-binh', title: { vi: 'Toán 4 · Tổng – hiệu và trung bình cộng', en: 'Maths 4 · Sum and difference, and the mean' }, goal: GOAL,
      levels: [
        lv('m4-sd-find', 'Tìm hai số khi biết tổng và hiệu', 'Finding two numbers from sum and difference'),
        lv('m4-sd-spot', 'Nhận ra dạng tổng – hiệu', 'Spotting sum-and-difference problems'),
        lv('m4-av-find', 'Tìm số trung bình cộng', 'Finding the mean'),
        lv('m4-av-apply', 'Dùng số trung bình cộng', 'Using the mean')],
      questions: [
        q('m4-sd-find-de1', 'compute', 'm4-sum-difference', 0, 'Hai tấm vải có độ dài như sơ đồ. Tấm ngắn dài bao nhiêu mét?', 'The bar model shows two pieces of cloth. How many metres long is the short piece?',
          [
            n('29 m', 'Bớt phần hơn rồi chia đôi.', 'Take away the extra, then halve.'),
            n('47 m', 'Đây là độ dài tấm dài. Con xem dấu hỏi nằm ở tấm nào.', 'This is the long piece. See which bar has the question mark.'), // lỗi: tìm số lớn
            n('58 m', 'Bớt phần hơn rồi thì số này là hai lần tấm ngắn. Con còn một bước nữa.', 'After taking away the extra, this is twice the short piece. One more step.'), // lỗi: quên chia 2
            n('38 m', 'Cách này chia đôi ngay tổng. Hai tấm có dài bằng nhau đâu.', 'This halves the total right away. The two pieces are not equal.')], // lỗi: 76 : 2
          'Bớt 18 m phần hơn: 76 − 18 = 58 m. Chia đôi: 58 : 2 = 29 m. Thử lại: tấm dài 29 + 18 = 47 m và 47 + 29 = 76 m.', 'Take away the 18 m extra: 76 − 18 = 58 m. Halve it: 58 ÷ 2 = 29 m. Check: the long piece is 29 + 18 = 47 m, and 47 + 29 = 76 m.', FIG.barModel),
        q('m4-sd-find-de2', 'compute', 'm4-sum-difference', 2, 'Năm nay tuổi mẹ và tuổi con cộng lại là 46. Mẹ hơn con 28 tuổi. Mẹ bao nhiêu tuổi?', 'This year a mother’s and child’s ages add up to 46. The mother is 28 years older. How old is the mother?',
          [
            o('37 tuổi', '37 years old', 'Thêm phần hơn vào tổng rồi chia đôi.', 'Add the difference to the sum, then halve.'),
            o('9 tuổi', '9 years old', 'Đây là số bé. Đề hỏi người nhiều tuổi hơn.', 'This is the smaller number. The question asks for the older person.'), // lỗi: tìm số bé
            o('74 tuổi', '74 years old', 'Số này lớn hơn cả tổng số tuổi. Tổng cộng hiệu là mấy lần số lớn?', 'This is more than both ages together. Sum plus difference is how many times the larger number?'), // lỗi: quên chia 2
            o('23 tuổi', '23 years old', 'Cách này chia đôi tổng, coi hai mẹ con bằng tuổi. Con dùng thêm hiệu nhé.', 'This halves the sum as if they were the same age. Use the difference too.')], // lỗi: 46 : 2
          'Số lớn = (Tổng + Hiệu) : 2 = (46 + 28) : 2 = 37. Con 9 tuổi. Thử lại: 37 + 9 = 46 và 37 − 9 = 28.', 'Larger number = (Sum + Difference) ÷ 2 = (46 + 28) ÷ 2 = 37. The child is 9. Check: 37 + 9 = 46 and 37 − 9 = 28.'),
        q('m4-sd-spot-de1', 'explain', 'm4-sum-difference', 3, 'Hai thùng có tất cả 52 quả cam. Muốn tính được mỗi thùng có bao nhiêu quả thì cần biết thêm điều gì?', 'Two boxes hold 52 oranges in all. What else do you need to know to find how many are in each box?',
          [
            o('Thùng một hơn thùng hai bao nhiêu quả', 'How many more box one has than box two', 'Có tổng và hiệu là tìm được từng số.', 'With the sum and the difference you can find both numbers.'),
            o('Trung bình mỗi thùng có bao nhiêu quả', 'The mean number of oranges in each box', 'Số trung bình tính được ngay từ tổng nên không cho biết thêm điều gì mới.', 'You can get the mean from the sum, so it tells you nothing new.'), // lỗi: nhầm trung bình với số thật
            o('Mỗi quả cam nặng bao nhiêu gam', 'How many grams each orange weighs', 'Đề hỏi số quả, còn cân nặng không giúp chia ra hai thùng.', 'The question is about how many, and weight does not split the boxes.'), // lỗi: chọn dữ kiện thừa
            o('Cả hai thùng có bao nhiêu quả', 'How many oranges both boxes hold', 'Điều này đề cho rồi. Con cần một điều nói về hai thùng khác nhau thế nào.', 'That is already given. You need something about how the two boxes differ.')], // lỗi: lặp lại tổng
          'Mới có tổng 52 thì có rất nhiều cách chia. Biết thêm hiệu thì bớt phần hơn rồi chia đôi được.', 'With only the sum 52 there are many ways to split. If you also know the difference, you can take it away and halve.'),
        q('m4-sd-spot-de2', 'what-if', 'm4-sum-difference', 1, 'Chuyển 9 quyển từ kệ trên xuống kệ dưới thì hai kệ có số sách bằng nhau. Nếu chuyển hẳn 18 quyển thì sao?', 'Moving 9 books from the top shelf to the bottom one makes the shelves equal. What if you move 18 books instead?',
          [
            o('Kệ dưới hơn kệ trên 18 quyển', 'The bottom shelf has 18 more', 'Lúc bằng nhau rồi chuyển thêm 9 quyển nữa.', 'Once they are equal, 9 more books move.'),
            o('Hai kệ vẫn bằng nhau', 'The shelves are still equal', 'Hai kệ bằng nhau lúc chuyển 9 quyển. Chuyển thêm nữa thì kệ nào nhiều hơn?', 'They are equal after 9 books. If more move, which shelf has more?'), // lỗi: chuyển cả hiệu thì bằng nhau
            o('Kệ dưới hơn kệ trên 9 quyển', 'The bottom shelf has 9 more', 'Chuyển thêm 9 quyển thì kệ trên bớt 9, kệ dưới lại thêm 9. Con tính lại phần hơn.', 'When 9 more move, the top loses 9 and the bottom gains 9. Work out the gap again.'), // lỗi: quên một bên bớt, một bên thêm
            o('Kệ trên hơn kệ dưới 9 quyển', 'The top shelf has 9 more', 'Kệ trên đang bớt đi. Con vẽ hai thanh rồi chuyển thử.', 'The top shelf is losing books. Draw two bars and try it.')], // lỗi: ngược chiều
          'Chuyển 9 quyển thì bằng nhau. Chuyển thêm 9 quyển thì kệ trên bớt 9, kệ dưới thêm 9, nên kệ dưới hơn 9 + 9 = 18 quyển.', 'After 9 books they are equal. Moving 9 more takes 9 off the top and adds 9 to the bottom, so the bottom has 9 + 9 = 18 more.'),
        q('m4-av-find-de1', 'compute', 'm4-average', 2, 'San đều các khối cho bốn cột cao bằng nhau. Mỗi cột cao mấy khối?', 'Even out the blocks so the four columns are the same height. How many blocks high is each column?',
          [
            o('5 khối', '5 blocks', 'Tổng số khối chia đều cho 4 cột.', 'Share the total equally among 4 columns.'),
            o('20 khối', '20 blocks', 'Đây là tổng số khối. Con chia đều cho các cột nữa.', 'This is the total. Now share it among the columns.'), // lỗi: quên chia
            o('10 khối', '10 blocks', 'Cách này chia cho 2. Con đếm lại số cột.', 'This divides by 2. Count the columns again.'), // lỗi: luôn chia 2
            o('9 khối', '9 blocks', 'Đây là cột cao nhất. San đều thì cột cao phải bớt đi.', 'This is the tallest column. Evening out makes it shorter.')], // lỗi: lấy số lớn nhất
          'Tổng là 9 + 4 + 6 + 1 = 20 khối. 20 : 4 = 5 khối mỗi cột.', 'The total is 9 + 4 + 6 + 1 = 20 blocks. 20 ÷ 4 = 5 blocks in each column.', FIG.blocks),
        q('m4-av-find-de2', 'compute', 'm4-average', 0, 'Bảng ghi số bàn thắng của một đội trong 5 trận. Trung bình mỗi trận đội ghi mấy bàn?', 'The table shows a team’s goals in 5 matches. What is the mean number of goals per match?',
          [
            o('3 bàn', '3 goals', 'Trận không có bàn thắng vẫn được đếm.', 'Matches with no goals still count.'),
            o('5 bàn', '5 goals', 'Cách này chỉ chia cho 3 trận có bàn thắng. Trận ghi 0 bàn có phải là một trận không?', 'This divides by only the 3 matches with goals. Is a match with 0 goals still a match?'), // lỗi: bỏ lần bằng 0
            o('15 bàn', '15 goals', 'Đây là tổng số bàn. Con chia đều cho số trận.', 'This is the total. Share it among the matches.'), // lỗi: quên chia
            o('7 bàn', '7 goals', 'Đây là trận ghi nhiều nhất. Trung bình thì phải san đều cả 5 trận.', 'This is the best match. The mean evens out all 5 matches.')], // lỗi: lấy số lớn nhất
          'Tổng là 3 + 0 + 5 + 0 + 7 = 15 bàn. Có 5 trận nên trung bình 15 : 5 = 3 bàn.', 'The total is 3 + 0 + 5 + 0 + 7 = 15 goals. There are 5 matches, so the mean is 15 ÷ 5 = 3 goals.', FIG.goals),
        q('m4-av-apply-de1', 'explain', 'm4-average', 1, 'Ba quả dưa nặng trung bình 4 kg mỗi quả. Có chắc quả nào cũng nặng đúng 4 kg không?', 'Three melons have a mean mass of 4 kg. Can we be sure each one weighs exactly 4 kg?',
          [
            o('Chưa chắc, chỉ biết cả ba quả nặng 12 kg', 'No, we only know the three weigh 12 kg', 'Các quả có thể nặng nhẹ khác nhau, miễn là tổng đúng.', 'The melons can differ as long as the total is right.'),
            o('Chắc chắn, vì trung bình là 4 kg', 'Yes, because the mean is 4 kg', 'Con thử ba quả 3 kg, 4 kg và 5 kg xem trung bình là mấy.', 'Try melons of 3 kg, 4 kg and 5 kg. What is their mean?'), // lỗi: coi trung bình là số của từng quả
            o('Chưa chắc, cả ba quả có thể nặng 15 kg', 'No, the three together may weigh 15 kg', 'Nếu tổng là 15 kg thì trung bình là mấy? Con thử chia xem.', 'If the total were 15 kg, what would the mean be? Try dividing.'), // lỗi: quên tổng cố định
            o('Chắc chắn, vì có đúng ba quả dưa', 'Yes, because there are exactly three melons', 'Số quả chỉ dùng để chia. Mỗi quả vẫn có thể nặng khác nhau.', 'The number of melons is only for dividing. Each one can still differ.')], // lỗi: lí do không liên quan
          'Trung bình 4 kg cho biết tổng là 4 × 3 = 12 kg. Ba quả 3 kg, 4 kg và 5 kg cũng có trung bình 4 kg.', 'A mean of 4 kg tells you the total is 4 × 3 = 12 kg. Melons of 3 kg, 4 kg and 5 kg also have a mean of 4 kg.'),
        q('m4-av-apply-de2', 'compute', 'm4-average', 3, 'Lan bán nước chanh trong 5 ngày, trung bình mỗi ngày 12 cốc. Biểu đồ thiếu số của thứ Sáu. Thứ Sáu Lan bán bao nhiêu cốc?', 'Lan sells lemonade for 5 days, a mean of 12 cups a day. The chart is missing Friday. How many cups did she sell on Friday?',
          [
            o('13 cốc', '13 cups', 'Lấy tổng 5 ngày trừ đi 4 ngày đầu.', 'Take the first 4 days away from the 5-day total.'),
            o('12 cốc', '12 cups', 'Đây là số trung bình. Từng ngày có thể nhiều hơn hoặc ít hơn.', 'This is the mean. Any single day can be more or less.'), // lỗi: lấy trung bình làm số còn thiếu
            o('47 cốc', '47 cups', 'Đây là tổng 4 ngày đầu. Con so với tổng của cả 5 ngày.', 'This is the total of the first 4 days. Compare it with the 5-day total.'), // lỗi: dừng ở tổng bốn ngày
            o('60 cốc', '60 cups', 'Đây là tổng của cả 5 ngày. Con bớt đi những ngày đã biết.', 'This is the total for all 5 days. Take away the days you know.')], // lỗi: dừng ở tổng năm ngày
          'Tổng 5 ngày là 12 × 5 = 60 cốc. Bốn ngày đầu bán 10 + 15 + 8 + 14 = 47 cốc. Thứ Sáu bán 60 − 47 = 13 cốc.', 'The 5-day total is 12 × 5 = 60 cups. The first four days make 10 + 15 + 8 + 14 = 47 cups. Friday is 60 − 47 = 13 cups.', FIG.cups)
      ]
    },
    /* ================= Bộ 5 ================= */
    { id: 'toan4-ot-phan-so-goc', title: { vi: 'Toán 4 · Phân số và góc', en: 'Maths 4 · Fractions and angles' }, goal: GOAL,
      levels: [
        lv('m4-fr-def', 'Phân số và phần bằng nhau', 'Fractions and equal parts'),
        lv('m4-fr-rel', 'Phân số và phép chia', 'Fractions and division'),
        lv('m4-fr-apply', 'Dùng phân số trong đời sống', 'Using fractions'),
        lv('m4-an-kinds', 'Các loại góc', 'Kinds of angles'),
        lv('m4-an-meas', 'Số đo góc', 'Measuring angles'),
        lv('m4-an-apply', 'Góc quanh ta', 'Angles around us')],
      questions: [
        q('m4-fr-def-de1', 'explain', 'm4-fractions', 3, 'Thanh nào đã tô màu 3/5?', 'Which bar has 3/5 shaded?',
          [
            o('Thanh D', 'Bar D', 'Chia 5 phần bằng nhau, tô 3 phần.', 'It has 5 equal parts and 3 are shaded.'),
            o('Thanh A', 'Bar A', 'Thanh này tô 3 phần, để trắng 5 phần. Mẫu số phải đếm tất cả các phần.', 'This has 3 shaded and 5 white parts. The denominator counts all the parts.'), // lỗi: mẫu số đếm phần trắng
            o('Thanh B', 'Bar B', 'Thanh này có 5 phần nhưng to nhỏ khác nhau. Phân số cần các phần thế nào?', 'This has 5 parts, but they are different sizes. What must the parts be like?'), // lỗi: bỏ điều kiện bằng nhau
            o('Thanh C', 'Bar C', 'Con đếm lại phần đã tô và phần để trắng của thanh này.', 'Count the shaded and white parts of this bar again.')], // lỗi: đếm phần không tô làm tử số
          'Mẫu số 5 đếm tất cả các phần bằng nhau, tử số 3 đếm phần đã tô. Chỉ thanh D có đủ hai điều.', 'The denominator 5 counts all the equal parts and the numerator 3 counts the shaded ones. Only bar D fits both.', FIG.bars),
        q('m4-fr-def-de2', 'compute', 'm4-fractions', 0, 'Chiếc bánh cắt thành 12 phần bằng nhau. Nga ăn 3 phần, Tâm ăn 4 phần. Phần bánh còn lại là phân số nào?', 'A cake is cut into 12 equal parts. Nga eats 3 parts and Tam eats 4. What fraction of the cake is left?',
          [
            n('5/12', 'Còn 5 phần trong 12 phần bằng nhau.', '5 of the 12 equal parts are left.'),
            n('7/12', 'Đây là phần hai bạn đã ăn. Đề hỏi phần còn lại.', 'This is what they ate. The question asks what is left.'), // lỗi: tính phần đã ăn
            n('5/7', 'Mẫu số 7 chỉ đếm phần đã ăn. Con đếm tất cả các phần lúc đầu.', 'The 7 counts only the parts eaten. Count all the parts at the start.'), // lỗi: mẫu số là phần đã ăn
            n('12/5', 'Số phần còn lại phải viết trên gạch ngang. Con đổi lại vị trí.', 'The parts left go above the line. Swap the positions.')], // lỗi: đảo tử và mẫu
          'Đã ăn 3 + 4 = 7 phần, còn 12 − 7 = 5 phần. Cả bánh có 12 phần nên còn 5/12 chiếc bánh.', '3 + 4 = 7 parts are eaten, so 12 − 7 = 5 are left. The cake has 12 parts, so 5/12 is left.'),
        q('m4-fr-rel-de1', 'explain', 'm4-fractions', 2, 'Phân số 6/11 là thương của phép chia nào?', 'Which division gives the fraction 6/11?',
          [
            o('6 : 11', '6 ÷ 11', 'Tử số là số bị chia, mẫu số là số chia.', 'The numerator is the dividend and the denominator is the divisor.'),
            o('11 : 6', '11 ÷ 6', 'Phép chia này viết thành 11/6. Con xem số nào nằm trên gạch ngang.', 'This one is written 11/6. See which number is above the line.'), // lỗi: đảo số bị chia và số chia
            o('6 : 5', '6 ÷ 5', 'Số 5 là phần còn thiếu để đủ 11. Mẫu số ở đây là mấy?', 'The 5 is what is missing to reach 11. What is the denominator here?'), // lỗi: lấy 11 − 6 làm số chia
            o('6 : 17', '6 ÷ 17', 'Số 17 là 6 + 11. Khi viết phân số, con giữ nguyên hai số của phép chia.', 'The 17 is 6 + 11. A fraction keeps the two numbers of the division.')], // lỗi: cộng tử với mẫu
          'Phép chia a : b viết thành phân số a/b, với b khác 0. Vậy 6/11 = 6 : 11.', 'The division a ÷ b is written as the fraction a/b, with b not 0. So 6/11 = 6 ÷ 11.'),
        q('m4-fr-rel-de2', 'what-if', 'm4-fractions', 1, 'Chia đều 6 cái bánh bằng nhau cho 6 bạn thì mỗi bạn được 1 cái. Nếu có thêm 1 bạn nữa cùng chia thì mỗi bạn được bao nhiêu cái bánh?', 'Sharing 6 equal cakes among 6 children gives 1 cake each. If 1 more child joins in, how much cake does each child get?',
          [
            o('6/7 cái bánh', '6/7 of a cake', 'Vẫn 6 cái bánh nhưng chia cho 7 bạn.', 'There are still 6 cakes, but 7 children.'),
            o('7/6 cái bánh', '7/6 of a cake', 'Số này lớn hơn 1. Thêm bạn cùng chia thì mỗi bạn được nhiều lên hay ít đi?', 'This is more than 1. With another child, does each one get more or less?'), // lỗi: đảo tử và mẫu
            o('5/6 cái bánh', '5/6 of a cake', 'Cách này bớt đi một cái bánh. Số bánh không đổi, chỉ số bạn thay đổi.', 'This takes away a cake. The cakes stay the same; only the children change.'), // lỗi: bớt số bánh
            o('1/7 cái bánh', '1/7 of a cake', 'Đây mới là phần của mỗi bạn ở một cái bánh. Có tất cả mấy cái?', 'This is each child’s part of one cake. How many cakes are there?')], // lỗi: chỉ chia một cái
          'Bây giờ chia 6 cái bánh cho 7 bạn: 6 : 7 = 6/7. Tử số bé hơn mẫu số nên mỗi bạn được ít hơn 1 cái.', 'Now 6 cakes are shared by 7 children: 6 ÷ 7 = 6/7. The numerator is less than the denominator, so each gets less than 1 cake.'),
        q('m4-fr-apply-de1', 'compute', 'm4-fractions', 0, 'Kiến bò từ A đến B. Đoạn đường AB chia thành các phần bằng nhau như hình. Kiến đã bò được mấy phần đoạn đường?', 'An ant walks from A to B. The road AB is split into equal parts as shown. What fraction of the road has it walked?',
          [
            n('5/7', 'Đếm số đoạn đã bò và số đoạn của cả đường.', 'Count the pieces walked and all the pieces of the road.'),
            n('2/7', 'Đây là phần đường còn lại. Đề hỏi phần đã bò, tô màu cam.', 'This is the part still to go. The question asks about the orange part.'), // lỗi: tính phần còn lại
            n('6/8', 'Cách này đếm các vạch. Con đếm các đoạn nằm giữa hai vạch.', 'This counts the marks. Count the pieces between marks.'), // lỗi: đếm vạch thay vì đếm đoạn
            n('5/2', 'Số 2 là số đoạn còn lại. Mẫu số phải đếm cả đoạn đường.', 'The 2 is the pieces left. The denominator counts the whole road.')], // lỗi: mẫu số là phần còn lại
          'Đoạn đường có 7 phần bằng nhau, kiến đã bò 5 phần. Vậy kiến đã bò 5/7 đoạn đường.', 'The road has 7 equal parts and the ant has walked 5. So it has walked 5/7 of the road.', FIG.ant),
        q('m4-fr-apply-de2', 'explain', 'm4-fractions', 3, 'Tí ăn 1/2 cái bánh của Tí, Tèo ăn 1/2 cái bánh của Tèo. Hai bạn có ăn nhiều bánh như nhau không?', 'Ti eats 1/2 of Ti’s cake and Teo eats 1/2 of Teo’s cake. Did they eat the same amount?',
          [
            o('Chưa chắc, vì chưa biết hai bánh có to bằng nhau không', 'Not sure: we do not know if the cakes are the same size', 'Nửa cái bánh to có thể nhiều hơn nửa cái bánh nhỏ.', 'Half of a big cake can be more than half of a small one.'),
            o('Chắc chắn như nhau, vì hai bạn cùng ăn 1/2', 'Yes for sure, because both ate 1/2', 'Con tưởng tượng một bánh to như cái mâm, một bánh nhỏ như cái đĩa xem.', 'Imagine one cake as big as a tray and one as small as a saucer.'), // lỗi: quên cái bánh to nhỏ
            o('Chắc chắn khác nhau, vì đó là hai cái bánh riêng', 'No for sure, because they are two separate cakes', 'Hai cái bánh riêng vẫn có thể to bằng nhau. Đề cho biết điều đó chưa?', 'Two separate cakes can still be the same size. Does the question say?'), // lỗi: kết luận quá mức
            o('Chưa chắc, vì chưa biết mỗi bánh cắt làm mấy phần', 'Not sure: we do not know how many parts each cake has', 'Cắt mấy phần cũng được, mỗi bạn vẫn ăn đúng một nửa. Còn điều gì chưa biết?', 'However it is cut, each child eats exactly half. What else is unknown?')], // lỗi: sai lí do
          'Phân số cho biết mấy phần của một cái bánh. Muốn so hai nửa bánh thì hai cái bánh phải to bằng nhau. Đề chưa cho biết điều này.', 'A fraction tells you what part of one cake. To compare two halves, the cakes must be the same size, and the question does not say so.'),
        q('m4-an-kinds-de1', 'explain', 'm4-angles', 1, 'Trong bốn góc ở hình, góc nào là góc tù?', 'Which of the four angles in the picture is obtuse?',
          [
            o('Góc B', 'Angle B', 'Góc này mở rộng hơn góc vuông.', 'It opens wider than a right angle.'),
            o('Góc A', 'Angle A', 'Góc này có cạnh dài nhưng mở hẹp. Con so độ mở, đừng so cạnh.', 'It has long sides but a narrow opening. Compare the opening, not the sides.'), // lỗi: cạnh dài thì góc to
            o('Góc C', 'Angle C', 'Góc này xoay nghiêng thôi. Con áp góc ê ke vào xem có khít không.', 'It is just tilted. Would the corner of a set square fit it?'), // lỗi: góc vuông xoay nghiêng
            o('Góc D', 'Angle D', 'Góc này mở gần bằng góc vuông nhưng vẫn hẹp hơn.', 'It is nearly a right angle but still narrower.')], // lỗi: ước lượng sai
          'Góc tù lớn hơn góc vuông và bé hơn góc bẹt. Chỉ góc B như vậy, dù hai cạnh của góc B ngắn nhất.', 'An obtuse angle is bigger than a right angle and smaller than a straight angle. Only angle B is, even though its sides are the shortest.', FIG.angles),
        q('m4-an-kinds-de2', 'what-if', 'm4-angles', 2, 'Hai góc 64° và 47° ghép sát nhau như hình. Góc lớn tạo thành là góc gì?', 'Two angles of 64° and 47° are placed side by side as shown. What kind of angle do they make together?',
          [
            o('Góc tù', 'An obtuse angle', 'Cộng hai số đo rồi so với 90° và 180°.', 'Add the two sizes, then compare with 90° and 180°.'),
            o('Góc nhọn', 'An acute angle', 'Từng góc thì đúng là góc nhọn. Con cộng hai số đo rồi so với 90°.', 'Each one is acute. Add the two sizes and compare with 90°.'), // lỗi: nhọn ghép nhọn vẫn nhọn
            o('Góc vuông', 'A right angle', 'Góc vuông phải đúng 90°. Con cộng lại hai số đo xem.', 'A right angle is exactly 90°. Add the two sizes again.'), // lỗi: đoán, không cộng
            o('Góc bẹt', 'A straight angle', 'Góc bẹt có hai cạnh nằm trên một đường thẳng. Con nhìn lại hình.', 'A straight angle has both sides on one line. Look at the picture again.')], // lỗi: nhầm góc bẹt
          '64° + 47° = 111°. Số này lớn hơn 90° và bé hơn 180° nên là góc tù.', '64° + 47° = 111°. That is more than 90° and less than 180°, so it is obtuse.', FIG.joined),
        q('m4-an-meas-de1', 'compute', 'm4-angles', 3, 'Thước đo góc đặt như hình, mỗi vạch cách nhau 10°. Góc AOB bằng bao nhiêu độ?', 'The protractor is placed as shown, with marks every 10°. How big is angle AOB?',
          [
            n('140°', 'Đọc vòng số có số 0 ở cạnh OA.', 'Read the ring that has 0 on side OA.'),
            n('40°', 'Số này đọc trên vòng ngoài. Cạnh OA nằm ở số 0 của vòng nào?', 'This is read on the outer ring. Which ring has its 0 on side OA?'), // lỗi: nhầm vòng số
            n('160°', 'Cách này đếm lùi từ số 150 sai chiều. Đi từ OA thì gặp số 120 trước.', 'This counts the wrong way from 150. Going from OA you meet 120 first.'), // lỗi: đếm vạch sai chiều
            n('120°', 'Cạnh OB đã đi qua số 120. Con đếm thêm các vạch sau số đó.', 'Side OB is past 120. Count the marks after it.')], // lỗi: lấy số ghi gần, bỏ vạch nhỏ
          'Cạnh OA ở số 0 của vòng trong nên đọc vòng trong. Cạnh OB qua số 120 thêm 2 vạch, mỗi vạch 10°, nên góc AOB bằng 140°.', 'Side OA is on the 0 of the inner ring, so read the inner ring. Side OB is 2 marks past 120, each 10°, so angle AOB is 140°.', FIG.protractor),
        q('m4-an-meas-de2', 'explain', 'm4-angles', 0, 'Cạnh OA đặt ở vạch 0. Cạnh OB chỉ số 65 trên một vòng và số 115 trên vòng kia. Con thấy góc AOB hẹp hơn góc vuông. Góc AOB bằng bao nhiêu độ?', 'Side OA is on a 0 mark. Side OB points to 65 on one ring and 115 on the other. You can see that angle AOB is narrower than a right angle. How big is it?',
          [
            n('65°', 'Góc nhọn phải bé hơn 90°.', 'An acute angle is less than 90°.'),
            n('115°', 'Số đo này là của góc tù. Con so lại với góc nhìn thấy.', 'This is the size of an obtuse angle. Compare it with the angle you see.'), // lỗi: nhầm vòng số
            n('50°', 'Cách này lấy hai số trừ nhau. Hai vòng số cùng đo một góc, con chỉ đọc một vòng.', 'This subtracts the two numbers. Both rings measure one angle, so read just one ring.'), // lỗi: 115 − 65
            n('180°', 'Cách này cộng hai số lại. Con chỉ đọc một vòng, rồi so với góc vuông.', 'This adds the two numbers. Read just one ring, then compare with a right angle.')], // lỗi: 115 + 65
          'Góc hẹp hơn góc vuông là góc nhọn, bé hơn 90°. Trong hai số 65 và 115, chỉ số 65 phù hợp.', 'An angle narrower than a right angle is acute, less than 90°. Of 65 and 115, only 65 fits.'),
        q('m4-an-apply-de1', 'real-world', 'm4-angles', 2, 'Hình vẽ cầu trượt nhìn từ bên cạnh, có bốn góc đánh số. Góc nào là góc tù?', 'The picture shows a slide from the side with four numbered angles. Which one is obtuse?',
          [
            o('Góc 3', 'Angle 3', 'Góc này rộng hơn góc vuông nhưng chưa thẳng hàng.', 'It is wider than a right angle but not a straight line.'),
            o('Góc 1', 'Angle 1', 'Góc này rất hẹp, nằm lọt trong góc vuông của ê ke.', 'It is very narrow and fits inside the corner of a set square.'), // lỗi: nhầm hai góc ở chân cầu trượt
            o('Góc 2', 'Angle 2', 'Thang dựng thẳng đứng trên mặt đất nên góc này khít với góc ê ke.', 'The ladder stands straight up, so this fits a set square exactly.'), // lỗi: nhầm góc vuông
            o('Góc 4', 'Angle 4', 'Góc này ở trên cao nhưng vẫn hẹp hơn góc vuông. Con so độ mở.', 'It is high up but still narrower than a right angle. Compare the opening.')], // lỗi: nhìn vị trí thay vì độ mở
          'Góc 1 và góc 4 hẹp hơn góc vuông nên là góc nhọn. Góc 2 là góc vuông. Góc 3 rộng hơn góc vuông, chưa thẳng hàng, nên là góc tù.', 'Angles 1 and 4 are narrower than a right angle, so they are acute. Angle 2 is a right angle. Angle 3 is wider than a right angle but not straight, so it is obtuse.', FIG.slide),
        q('m4-an-apply-de2', 'real-world', 'm4-angles', 1, 'Không có thước đo góc, Hoa áp góc vuông của tờ giấy vào góc một miếng bìa. Góc bìa rộng hơn, nhưng hai cạnh chưa thẳng hàng. Góc bìa là góc gì?', 'With no protractor, Hoa puts the right-angled corner of a sheet of paper on a corner of a card. The card’s angle is wider, but its sides are not in a straight line. What kind of angle is it?',
          [
            o('Góc tù', 'An obtuse angle', 'Rộng hơn góc vuông và chưa phải góc bẹt.', 'It is wider than a right angle and not a straight angle.'),
            o('Góc nhọn', 'An acute angle', 'Góc nhọn thì phải nằm lọt trong góc tờ giấy.', 'An acute angle would fit inside the corner of the paper.'), // lỗi: đảo nhọn và tù
            o('Góc vuông', 'A right angle', 'Góc vuông thì phải khít với góc tờ giấy.', 'A right angle would match the corner of the paper exactly.'), // lỗi: thấy dùng góc vuông để đo
            o('Góc bẹt', 'A straight angle', 'Góc bẹt có hai cạnh thẳng hàng. Con đọc lại câu cuối.', 'A straight angle has its sides in a line. Reread the last part.')], // lỗi: rộng hơn vuông là bẹt
          'Góc vuông của tờ giấy là 90°. Góc bìa lớn hơn 90° và hai cạnh chưa thẳng hàng nên bé hơn 180°. Đó là góc tù.', 'The paper’s corner is 90°. The card’s angle is more than 90°, and its sides are not in a line, so it is less than 180°. It is obtuse.')
      ]
    },
    /* ================= Bộ 6 ================= */
    { id: 'toan4-ot-khoi-luong-the-ki', title: { vi: 'Toán 4 · Yến, tạ, tấn và thế kỉ', en: 'Maths 4 · Yen, quintals, tonnes and centuries' }, goal: GOAL,
      levels: [
        lv('m4-ms-convert', 'Đổi yến, tạ, tấn', 'Converting yen, quintals and tonnes'),
        lv('m4-ms-compare', 'So sánh khối lượng', 'Comparing masses'),
        lv('m4-ct-which', 'Năm thuộc thế kỉ nào', 'Which century a year is in'),
        lv('m4-ct-span', 'Khoảng thời gian theo thế kỉ', 'Spans of centuries')],
      questions: [
        q('m4-ms-convert-de1', 'compute', 'm4-mass-units', 3, '5 tạ 8 yến bằng bao nhiêu ki-lô-gam?', 'How many kilograms are 5 quintals 8 yen?',
          [
            n('580 kg', '5 tạ là 500 kg, 8 yến là 80 kg.', '5 quintals are 500 kg and 8 yen are 80 kg.'),
            n('58 kg', 'Số này là 58 yến. Con đổi tiếp từ yến ra ki-lô-gam.', 'This number is in yen. Now change yen to kilograms.'), // lỗi: dừng ở yến
            n('508 kg', 'Cách này coi 8 yến là 8 kg. 1 yến bằng mấy ki-lô-gam?', 'This treats 8 yen as 8 kg. How many kilograms is 1 yen?'), // lỗi: 1 yến = 1 kg
            n('5 080 kg', 'Cách này coi 1 tạ là 1 000 kg. Đó là đơn vị nào?', 'This treats 1 quintal as 1 000 kg. Which unit is that?')], // lỗi: nhầm tạ với tấn
          '1 tạ = 100 kg, 1 yến = 10 kg. 5 tạ 8 yến = 500 + 80 = 580 kg.', '1 quintal = 100 kg and 1 yen = 10 kg. 5 quintals 8 yen = 500 + 80 = 580 kg.'),
        q('m4-ms-convert-de2', 'find-error', 'm4-mass-units', 0, 'Phiếu cân ở kho (giả sử) đổi sai. Cột ki-lô-gam phải sửa thành bao nhiêu?', 'A slip from a warehouse (made-up) was converted wrongly. What should the kilogram column say?',
          [
            n('4 060 kg', '4 tấn là 4 000 kg, 6 yến là 60 kg.', '4 tonnes are 4 000 kg and 6 yen are 60 kg.'),
            n('4 006 kg', 'Cách này coi 6 yến là 6 kg. Con nhớ lại 1 yến bằng mấy ki-lô-gam.', 'This treats 6 yen as 6 kg. Recall how many kilograms 1 yen is.'), // lỗi: 1 yến = 1 kg
            n('460 kg', 'Cách này coi 4 tấn là 400 kg. Con đổi lại từ tấn ra ki-lô-gam.', 'This treats 4 tonnes as 400 kg. Change tonnes to kilograms again.'), // lỗi: nhầm tấn với tạ
            n('10 000 kg', 'Cách này cộng 4 với 6 thành 10 tấn. Hai số có hai đơn vị khác nhau.', 'This adds 4 and 6 to make 10 tonnes. The two numbers have different units.')], // lỗi: cộng hai số khác đơn vị
          'Phiếu đã coi 6 yến như 6 tạ. Đổi đúng: 4 tấn = 4 000 kg, 6 yến = 60 kg, tất cả 4 060 kg.', 'The slip treated 6 yen as 6 quintals. Correctly: 4 tonnes = 4 000 kg, 6 yen = 60 kg, so 4 060 kg in all.', FIG.slip),
        q('m4-ms-compare-de1', 'compute', 'm4-mass-units', 2, 'Bảng ghi khối lượng bốn lô rau (giả sử). Lô nào nặng nhất?', 'The table shows the masses of four loads of vegetables (made-up). Which load is the heaviest?',
          [
            o('Lô C', 'Load C', 'Đổi hết ra ki-lô-gam rồi so.', 'Change everything to kilograms, then compare.'),
            o('Lô A', 'Load A', 'Con đổi 3 tạ 2 yến và 33 yến ra ki-lô-gam rồi so lại.', 'Change 3 quintals 2 yen and 33 yen to kilograms and compare.'), // lỗi: thấy tạ thì nghĩ nặng hơn
            o('Lô B', 'Load B', 'Số 305 trông lớn nhất nhưng đơn vị là ki-lô-gam. Con đổi các lô khác ra ki-lô-gam.', '305 looks largest, but it is in kilograms. Change the others to kilograms.'), // lỗi: so số, bỏ đơn vị
            o('Lô D', 'Load D', 'Lô này có 9 kg chứ không phải 9 yến. Con đổi lại rồi so.', 'This has 9 kg, not 9 yen. Convert it again and compare.')], // lỗi: đọc 9 kg thành 9 yến
          'A: 320 kg. B: 305 kg. C: 330 kg. D: 309 kg. Lô C nặng nhất.', 'A: 320 kg. B: 305 kg. C: 330 kg. D: 309 kg. Load C is the heaviest.', FIG.loads),
        q('m4-ms-compare-de2', 'real-world', 'm4-mass-units', 1, 'Thang máy chở hàng (giả sử) chở được nhiều nhất 6 tạ. Trong thang đã có 3 tạ 5 yến. Còn xếp thêm được nhiều nhất bao nhiêu bao, mỗi bao 5 yến?', 'A goods lift (made-up) can carry at most 6 quintals. It already holds 3 quintals 5 yen. At most how many more 5-yen sacks can go in?',
          [
            o('5 bao', '5 sacks', 'Còn chở thêm được 25 yến.', 'There is room for 25 yen more.'),
            o('12 bao', '12 sacks', 'Cách này coi thang đang trống. Con trừ phần đã có trong thang.', 'This treats the lift as empty. Take away what is already in it.'), // lỗi: 60 : 5
            o('7 bao', '7 sacks', 'Đây là 35 yến chia 5, tức phần đã có. Con tìm phần còn chở thêm được.', 'This is 35 yen divided by 5, the load already there. Find the room left.'), // lỗi: 35 : 5
            o('6 bao', '6 sacks', 'Cách này quên mất 5 yến lẻ đã có trong thang. Con tính lại phần còn trống.', 'This forgets the extra 5 yen already in the lift. Work out the room left again.')], // lỗi: bỏ 5 yến, (6 − 3) tạ : 5 yến
          '6 tạ = 60 yến, 3 tạ 5 yến = 35 yến. Còn chở thêm được 60 − 35 = 25 yến. 25 : 5 = 5 bao.', '6 quintals = 60 yen and 3 quintals 5 yen = 35 yen. There is room for 60 − 35 = 25 yen. 25 ÷ 5 = 5 sacks.'),
        q('m4-ct-which-de1', 'explain', 'm4-century', 3, 'Năm nào dưới đây không thuộc thế kỉ XVI?', 'Which of these years is not in Century XVI?',
          [
            n('1601', 'Thế kỉ XVI kết thúc ở năm 1600.', 'Century XVI ends with the year 1600.'),
            n('1501', 'Năm này mở đầu thế kỉ XVI, ngay sau năm tròn trăm 1500.', 'This year starts Century XVI, right after the round hundred 1500.'), // lỗi: tưởng còn thuộc thế kỉ XV
            n('1600', 'Năm tròn trăm khép lại thế kỉ, nên năm này vẫn thuộc thế kỉ XVI.', 'A round hundred closes a century, so this year is still in Century XVI.'), // lỗi: năm tròn trăm sang thế kỉ mới
            n('1555', 'Bỏ hai chữ số cuối còn 15, cộng 1 là 16. Con thử cách này với các năm khác.', 'Drop the last two digits to get 15, add 1 to get 16. Try this on the other years.')], // lỗi: thấy 15 nghĩ thế kỉ XV
          'Thế kỉ XVI từ năm 1501 đến hết năm 1600. Năm 1601 đã sang thế kỉ XVII.', 'Century XVI runs from 1501 to the end of 1600. The year 1601 is already in Century XVII.'),
        q('m4-ct-which-de2', 'find-error', 'm4-century', 0, 'Nhóm con lập bảng về bốn công trình (giả sử). Dòng nào ghi sai thế kỉ?', 'Your group makes a table of four buildings (made-up). Which row has the wrong century?',
          [
            o('Dòng 1', 'Row 1', 'Năm tròn trăm thì không cộng thêm 1.', 'For a round hundred you do not add 1.'),
            o('Dòng 2', 'Row 2', 'Bỏ hai chữ số cuối còn 16, rồi cộng 1. Con đọc lại số La Mã XVII.', 'Drop the last two digits to get 16, then add 1. Reread the Roman numeral XVII.'), // lỗi: quên cộng 1
            o('Dòng 3', 'Row 3', 'Bỏ hai chữ số cuối còn 17, rồi cộng 1. Con đọc lại số La Mã XVIII.', 'Drop the last two digits to get 17, then add 1. Reread the Roman numeral XVIII.'), // lỗi: đọc sai số La Mã
            o('Dòng 4', 'Row 4', 'Năm có số 19 ở đầu, trừ năm 1900, thuộc thế kỉ sau đó. Con thử cộng 1.', 'Years starting with 19, except 1900, belong to the next century. Try adding 1.')], // lỗi: 19 nên là XIX
          'Năm 1400 là năm tròn trăm nên khép lại thế kỉ XIV. Dòng 1 ghi XV là sai. Các dòng khác bỏ hai chữ số cuối rồi cộng 1 đều đúng.', 'The year 1400 is a round hundred, so it closes Century XIV. Row 1 says XV, which is wrong. For the other rows, dropping two digits and adding 1 works.', FIG.museum),
        q('m4-ct-span-de1', 'compute', 'm4-century', 1, 'Một ngôi chùa (giả sử) đã được 3 thế kỉ 20 năm. Ngôi chùa đó được bao nhiêu năm?', 'A pagoda (made-up) is 3 centuries and 20 years old. How many years is that?',
          [
            o('320 năm', '320 years', '3 thế kỉ là 300 năm, thêm 20 năm.', '3 centuries are 300 years, plus 20 years.'),
            o('50 năm', '50 years', 'Cách này coi 1 thế kỉ là 10 năm. Con nhớ lại một thế kỉ dài bao nhiêu.', 'This treats a century as 10 years. Recall how long a century is.'), // lỗi: 1 thế kỉ = 10 năm
            o('170 năm', '170 years', 'Cách này coi 1 thế kỉ là 50 năm. Đó mới là nửa thế kỉ.', 'This treats a century as 50 years. That is only half a century.'), // lỗi: nhầm với nửa thế kỉ
            o('23 năm', '23 years', 'Cách này cộng 3 với 20. Con đổi thế kỉ ra năm trước.', 'This adds 3 and 20. Change the centuries to years first.')], // lỗi: cộng khác đơn vị
          '1 thế kỉ = 100 năm nên 3 thế kỉ = 300 năm. 300 + 20 = 320 năm.', '1 century = 100 years, so 3 centuries = 300 years. 300 + 20 = 320 years.'),
        q('m4-ct-span-de2', 'find-error', 'm4-century', 2, 'Một rạp hát (giả sử) mở cửa năm 1898 và đóng cửa năm 1903. Nga nói: “Rạp mở từ thế kỉ XIX sang thế kỉ XX nên được hơn 100 năm.” Nga nói đúng không?', 'A theatre (made-up) opened in 1898 and closed in 1903. Nga says: “It ran from Century XIX into Century XX, so over 100 years.” Is Nga right?',
          [
            o('Sai, rạp mới mở được 5 năm', 'No, it ran for only 5 years', 'Lấy năm sau trừ năm trước mới biết bao nhiêu năm.', 'Subtract the earlier year from the later one to find the span.'),
            o('Sai, rạp mở được 95 năm', 'No, it ran for 95 years', 'Con thử đếm từng năm từ 1898 đến 1903 xem có nhiều thế không.', 'Count the years from 1898 to 1903. Are there that many?'), // lỗi: lấy 98 − 3
            o('Đúng, vì rạp qua hai thế kỉ', 'Yes, it touched two centuries', 'Bước qua ranh giới hai thế kỉ có thể chỉ cách vài năm. Con làm phép trừ xem.', 'Crossing from one century to the next can take only a few years. Try subtracting.'), // lỗi: qua hai thế kỉ là đủ 100 năm
            o('Đúng, rạp mở được 105 năm', 'Yes, it ran for 105 years', 'Cách này tính thừa một thế kỉ. Con lấy 1903 trừ 1898 lại xem.', 'This has a century too many. Work out 1903 take away 1898 again.')], // lỗi: thừa 100 năm
          '1903 − 1898 = 5 năm. Năm 1898 thuộc thế kỉ XIX, năm 1903 thuộc thế kỉ XX, nhưng hai năm chỉ cách nhau 5 năm.', '1903 − 1898 = 5 years. 1898 is in Century XIX and 1903 is in Century XX, but they are only 5 years apart.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);
