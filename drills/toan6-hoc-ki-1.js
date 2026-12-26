/* Luyện kĩ năng Toán 6 học kì 1 (chương I đến V): 27 kĩ năng, mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 54 câu, 5 bộ.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan9-hoc-ki-1.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Phạm vi, thuật ngữ theo SGK Toán 6 tập một (Kết nối tri thức) và 10 bài gốc; câu chữ, số liệu, hình đều tự soạn, không trùng câu trong bài và đề ôn.
 * Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh ứng với lựa chọn đó.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ, không ghi đáp số. Nhãn bằng lời có cặp vi/en đặt cùng chỗ (class en-swap).
 * Kiểm: tests/drills-toan6-hoc-ki-1.test.js (tính lại đáp số và từng phương án sai, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', GRID = '#cbd5e1', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', WATER = '#bae6fd', GREEN = '#dcfce7', PINK = '#fce7f3', PAINT = '#7dd3fc';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 100) / 100).toString(); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có đường chân tại P. Số và kí hiệu dùng chung; lời thì truyền en để có cặp vi/en cùng chỗ. */
  function text(P, s, opt) {
    opt = opt || {};
    function one(t, cls) { return '<text' + cls + ' x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (opt.color || INK) + '">' + t + '</text>'; }
    return opt.en ? '<g class="bi-svg">' + one(s, ' class="vi"') + one(opt.en, ' class="en en-swap"') + '</g>' : one(s, '');
  }
  function poly(pts, fill) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, color, sw) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + (fill || 'none') + '" stroke="' + (color || INK) + '" stroke-width="' + (sw || 3) + '"/>'; }
  function dot(P, color, r) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function arrow(A, B, color) {
    var t = Math.atan2(B[1] - A[1], B[0] - A[0]), c = { color: color || SOFT };
    return line(A, B, c) + line([B[0] - 11 * Math.cos(t - 0.5), B[1] - 11 * Math.sin(t - 0.5)], B, c) + line([B[0] - 11 * Math.cos(t + 0.5), B[1] - 11 * Math.sin(t + 0.5)], B, c);
  }
  /** Bảng hai hàng: ô đầu mỗi hàng rộng w0 (cặp vi/en), các ô còn lại chia đều cho đủ 380. */
  function table(rows, w0) {
    var w = (380 - w0) / (rows[0].length - 1), s = '';
    rows.forEach(function (row, r) {
      row.forEach(function (v, i) {
        var X = i ? 10 + w0 + (i - 1) * w : 10, W = i ? w : w0, Y = 8 + r * 48;
        s += rect(X, Y, W, 48, i && r ? '#fff' : FILL, SOFT, 2) + (i ? text([X + W / 2, Y + 31], v, { color: v === '?' ? RED : INK }) : text([X + W / 2, Y + 31], v[0], { en: v[1] }));
      });
    });
    return s;
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  FIG['m6-st-sets-de1'] = svg(190, '<ellipse cx="165" cy="98" rx="140" ry="80" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>' + text([32, 34], 'K', { color: BLUE }) +
    [[3, 80, 84], [7, 165, 60], [11, 235, 98], [16, 140, 142], [5, 335, 52], [20, 335, 150]].map(function (p) { return dot([p[1], p[2]]) + text([p[1] + 12, p[2] + 7], String(p[0]), { anchor: 'start' }); }).join(''),
    'Vòng kín ghi chữ K. Trong vòng có các số 3, 7, 11, 16. Ngoài vòng có các số 5 và 20.', 'A closed loop labelled K. Inside are the numbers 3, 7, 11, 16. Outside are 5 and 20.');
  FIG['m6-st-numbers-de1'] = svg(136, [['A', 'XVIII'], ['B', 'XXI'], ['C', 'XIX'], ['D', 'XXIV']].map(function (p, i) {
    var x = 10 + i * 97; return rect(x, 10, 89, 84, i % 2 ? GREEN : FILL) + rect(x + 8, 32, 73, 38, '#fff', SOFT, 2) + text([x + 44.5, 58], p[1]) + text([x + 44.5, 122], p[0], { color: BLUE });
  }).join(''), 'Bốn tủ sách. Tủ A ghi XVIII, tủ B ghi XXI, tủ C ghi XIX, tủ D ghi XXIV.', 'Four bookcases. A is marked XVIII, B is marked XXI, C is marked XIX and D is marked XXIV.');
  (function () {
    /* 8 đơn vị hình cho 1 m. */
    var u = 8, x = 66, y = 10;
    FIG['m6-wo-props-de1'] = svg(190, rect(x, y, 26 * u, 18 * u, GREEN) + rect(x + 26 * u, y, 14 * u, 18 * u, PINK) + text([x + 13 * u, 88], 'vườn rau', { en: 'vegetables' }) + text([x + 33 * u, 88], 'vườn hoa', { en: 'flowers' }) +
      text([x - 10, 88], '18 m', { anchor: 'end', color: BLUE }) + text([x + 13 * u, 178], '26 m', { color: BLUE }) + text([x + 33 * u, 178], '14 m', { color: BLUE }),
      'Vườn rau và vườn hoa nằm sát nhau, chung một cạnh dài 18 m. Cạnh kia của vườn rau là 26 m, của vườn hoa là 14 m.', 'A vegetable garden and a flower garden share a side of 18 m. The other side is 26 m for the vegetables and 14 m for the flowers.');
  })();
  FIG['m6-wo-divide-de2'] = svg(112, [['T2', 'Mon'], ['T3', 'Tue'], ['T4', 'Wed'], ['T5', 'Thu'], ['T6', 'Fri'], ['T7', 'Sat'], ['CN', 'Sun']].map(function (p, i) {
    return rect(11 + i * 54, 46, 54, 54, i === 2 ? WATER : '#fff', SOFT, 2) + text([38 + i * 54, 80], p[0], { en: p[1] });
  }).join('') + text([146, 24], 'hôm nay', { en: 'today', color: RED }) + '<polygon points="138,31 154,31 146,42" fill="' + RED + '"/>',
    'Dải bảy ô ghi các ngày trong tuần từ thứ Hai đến Chủ nhật. Ô thứ Tư được tô màu và ghi hôm nay.', 'A strip of seven boxes with the days from Monday to Sunday. Wednesday is coloured and marked today.');
  (function () {
    /* Khối lập phương 5 × 5 × 5: mặt trước mỗi ô 28, chiều sâu mỗi ô lệch 11. */
    var u = 28, d = 11, x = 102, y = 66, i, s = poly([[x, y], [x + 5 * u, y], [x + 5 * u, y + 5 * u], [x, y + 5 * u]], FILL) +
      poly([[x, y], [x + 5 * d, y - 5 * d], [x + 5 * u + 5 * d, y - 5 * d], [x + 5 * u, y]], '#f1f5f9') + poly([[x + 5 * u, y], [x + 5 * u + 5 * d, y - 5 * d], [x + 5 * u + 5 * d, y + 5 * u - 5 * d], [x + 5 * u, y + 5 * u]], WATER);
    for (i = 1; i < 5; i++) {
      s += line([x + i * u, y], [x + i * u, y + 5 * u], { w: 2 }) + line([x, y + i * u], [x + 5 * u, y + i * u], { w: 2 });
      s += line([x + i * u, y], [x + i * u + 5 * d, y - 5 * d], { w: 2 }) + line([x + i * d, y - i * d], [x + 5 * u + i * d, y - i * d], { w: 2 });
      s += line([x + 5 * u, y + i * u], [x + 5 * u + 5 * d, y + i * u - 5 * d], { w: 2 }) + line([x + 5 * u + i * d, y - i * d], [x + 5 * u + i * d, y + 5 * u - i * d], { w: 2 });
    }
    FIG['m6-pw-def-de2'] = svg(216, s, 'Khối lập phương lớn, mỗi cạnh gồm 5 khối nhỏ. Nhìn thấy mặt trước, mặt trên và mặt bên phải.', 'A large cube with 5 small cubes along each edge. The front, top and right faces can be seen.');
  })();
  FIG['m6-pw-apply-de2'] = svg(80, [[45, '64'], [140, '32'], [235, '…'], [355, '1']].map(function (p) { return p[1] === '…' ? text([p[0], 44], '…') : rect(p[0] - 32, 14, 64, 48, p[1] === '1' ? GREEN : FILL) + text([p[0], 45], p[1]); }).join('') +
    arrow([80, 38], [104, 38]) + arrow([176, 38], [212, 38]) + arrow([260, 38], [318, 38]),
    'Số bạn còn lại sau từng vòng: 64, rồi 32, cứ thế tiếp tục cho đến khi còn 1.', 'Children left after each round: 64, then 32, and so on until only 1 is left.');
  FIG['m6-dv-rules-de2'] = svg(110, ['3', '0', '7', '5'].map(function (s, i) { return '<rect x="' + (32 + i * 88) + '" y="12" width="72" height="86" rx="10" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>' + text([68 + i * 88, 62], s); }).join(''),
    'Bốn thẻ chữ số ghi 3, 0, 7 và 5.', 'Four digit cards showing 3, 0, 7 and 5.');
  FIG['m6-dv-apply-de1'] = svg(112, table([[['Lớp', 'Class'], '6A', '6B', '6C', '6D'], [['Số bạn', 'Pupils'], '40', '43', '39', '38']], 100),
    'Bảng số bạn: lớp 6A có 40, lớp 6B có 43, lớp 6C có 39, lớp 6D có 38.', 'Number of pupils: class 6A has 40, 6B has 43, 6C has 39 and 6D has 38.');
  FIG['m6-pr-factor-de1'] = svg(184, line([200, 10], [200, 174]) + [['140', '2'], ['70', '2'], ['35', '5'], ['7', '7'], ['1', '']].map(function (r, i) {
    return text([186, 32 + i * 34], r[0], { anchor: 'end' }) + (r[1] ? text([216, 32 + i * 34], r[1], { anchor: 'start', color: BLUE }) : '');
  }).join(''), 'Sơ đồ cột của 140. Cột trái từ trên xuống là 140, 70, 35, 7, 1. Cột phải từ trên xuống là 2, 2, 5, 7.', 'The column method for 140. The left column from the top is 140, 70, 35, 7, 1. The right column is 2, 2, 5, 7.');
  FIG['m6-pr-apply-de2'] = svg(92, [0, 1, 2].map(function (i) { return rect(34 + i * 86, 16, 62, 60, FILL) + text([65 + i * 86, 53], '?', { color: RED }); }).join('') + text([108, 53], '·') + text([194, 53], '·') + text([276, 53], '= 130', { anchor: 'start' }),
    'Ba ô trống nhân với nhau được 130.', 'Three empty boxes multiplied together make 130.');
  FIG['m6-gl-gcd-de1'] = svg(170, [['Ư(28)', 'Divisors of 28', [1, 2, 4, 7, 14, 28], GREEN], ['Ư(42)', 'Divisors of 42', [1, 2, 3, 6, 7, 14, 21, 42], FILL]].map(function (r, k) {
    var y = 6 + k * 84; return text([12, y + 20], r[0], { en: r[1], anchor: 'start', color: BLUE }) + r[2].map(function (n, i) { return rect(12 + i * 47, y + 30, 47, 40, r[3], SOFT, 2) + text([35.5 + i * 47, y + 57], String(n)); }).join('');
  }).join(''), 'Hàng trên là các ước của 28: 1, 2, 4, 7, 14, 28. Hàng dưới là các ước của 42: 1, 2, 3, 6, 7, 14, 21, 42.', 'The top row lists the divisors of 28: 1, 2, 4, 7, 14, 28. The bottom row lists the divisors of 42: 1, 2, 3, 6, 7, 14, 21, 42.');
  (function () {
    /* Bán kính chia tỉ lệ với số răng: 4 đơn vị hình cho 1 răng. Bánh nhỏ có răng ở hướng 0°, bánh lớn có khe ở hướng 180°. */
    function gear(cx, cy, n, start, fill) {
      var pts = [], i, k, a;
      for (i = 0; i < n; i++) for (k = 0; k < 4; k++) { a = (start + (i + [-0.24, -0.14, 0.14, 0.24][k]) * 360 / n) * Math.PI / 180; pts.push([cx + (4 * n + (k === 1 || k === 2 ? 6 : -6)) * Math.cos(a), cy + (4 * n + (k === 1 || k === 2 ? 6 : -6)) * Math.sin(a)]); }
      return poly(pts, fill);
    }
    FIG['m6-gl-lcm-de2'] = svg(216, gear(102, 108, 16, 0, FILL) + gear(264, 108, 24, 180 + 7.5, GREEN) + dot([102 + 48, 108], RED, 7) + dot([264 - 78, 108], RED, 7) + text([92, 115], '16 răng', { en: '16 teeth' }) + text([274, 115], '24 răng', { en: '24 teeth' }),
      'Bánh răng nhỏ có 16 răng khớp với bánh răng lớn có 24 răng. Mỗi bánh có một chấm đỏ, hai chấm đang ở cạnh nhau tại chỗ khớp.', 'A small gear with 16 teeth meshes with a large gear with 24 teeth. Each has a red dot, and the dots are side by side where the gears meet.');
  })();
  (function () {
    /* Trục số từ −7 đến 7: 22 đơn vị hình cho 1. */
    var u = 22, y = 52, s = arrow([10, y], [391, y], INK), k;
    for (k = -7; k <= 7; k++) s += line([200 + k * u, y - 7], [200 + k * u, y + 7], { w: 2 });
    s += text([200, y + 31], '0') + text([200 + u, y + 31], '1');
    [['P', -4], ['Q', -6], ['R', 4], ['S', -1]].forEach(function (p) { s += dot([200 + p[1] * u, y], RED, 6) + text([200 + p[1] * u, y - 16], p[0], { color: RED }); });
    FIG['m6-in-order-de1'] = svg(94, s, 'Trục số có ghi số 0 và số 1. Điểm Q cách 0 sáu vạch về bên trái, P cách bốn vạch về bên trái, S cách một vạch về bên trái, R cách bốn vạch về bên phải.',
      'A number line with 0 and 1 marked. Q is six marks left of 0, P is four marks left, S is one mark left and R is four marks right.');
  })();
  FIG['m6-in-order-de2'] = svg(112, table([[['Phòng', 'Room'], 'A', 'B', 'C', 'D'], [['°C', '°C'], '−7', '3', '−12', '0']], 96),
    'Bảng nhiệt độ: phòng A −7 °C, phòng B 3 °C, phòng C −12 °C, phòng D 0 °C.', 'Temperatures: room A −7 °C, room B 3 °C, room C −12 °C, room D 0 °C.');
  (function () {
    /* 9 đơn vị hình cho 1 m; mặt biển ở y = 132. */
    var u = 9, y = 132, b = y - 12 * u, c = y + 7 * u;
    FIG['m6-in-apply-de1'] = svg(226, '<rect x="6" y="' + y + '" width="388" height="88" fill="' + WATER + '"/>' + line([6, y], [394, y], { color: BLUE }) + line([120, b], [120, c], { w: 2 }) + line([112, b], [128, b], { w: 2 }) + line([112, c], [128, c], { w: 2 }) +
      '<path d="M206 ' + (b - 10) + ' Q222 ' + (b - 16) + ' 230 ' + b + ' Q238 ' + (b - 16) + ' 254 ' + (b - 10) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="226" cy="' + c + '" rx="20" ry="10" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/><polygon points="246,' + c + ' 260,' + (c - 10) + ' 260,' + (c + 10) + '" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>' + dot([214, c - 2], INK, 2) +
      text([104, b + 7], '12 m', { anchor: 'end' }) + text([104, c + 7], '−7 m', { anchor: 'end' }) + text([104, y - 8], '0 m', { anchor: 'end', color: BLUE }) + text([388, y - 9], 'mặt biển', { en: 'sea level', anchor: 'end', color: BLUE }) + text([272, b + 7], 'chim', { en: 'bird', anchor: 'start' }) + text([272, c + 7], 'cá', { en: 'fish', anchor: 'start' }),
      'Mặt biển ở mức 0 m. Chim ở độ cao 12 m phía trên, cá ở độ cao −7 m phía dưới mặt biển, thẳng hàng với chim.', 'Sea level is 0 m. The bird is at 12 m above it and the fish is at −7 m, directly below the bird.');
  })();
  FIG['m6-in-apply-de2'] = svg(112, table([[['Vòng', 'Round'], '1', '2', '3', '4'], [['Điểm', 'Score'], '8', '−15', '4', '?']], 96),
    'Bảng điểm: vòng 1 được 8, vòng 2 được −15, vòng 3 được 4, vòng 4 chưa biết.', 'Scores: round 1 is 8, round 2 is −15, round 3 is 4, round 4 is unknown.');
  FIG['m6-sh-kinds-de1'] = svg(262, poly([[105, 12], [153, 60], [105, 108], [57, 60]], FILL) + poly([[220, 104], [330, 104], [364, 34], [254, 34]], GREEN) + poly([[40, 246], [130, 246], [175, 246 - 45 * Math.sqrt(3)], [85, 246 - 45 * Math.sqrt(3)]], PINK) + poly([[240, 172], [356, 172], [356, 246], [240, 246]], WATER) +
    text([40, 34], 'A', { color: BLUE }) + text([222, 48], 'B', { color: BLUE }) + text([40, 188], 'C', { color: BLUE }) + text([222, 188], 'D', { color: BLUE }),
    'Hình A đứng trên một đỉnh, bốn cạnh bằng nhau, bốn góc vuông. Hình B có hai cặp cạnh đối song song, hai cạnh kề dài khác nhau. Hình C có bốn cạnh bằng nhau, góc không vuông. Hình D có bốn góc vuông, dài hơn rộng.',
    'Shape A stands on a corner, with four equal sides and four right angles. Shape B has two pairs of parallel sides, and neighbouring sides differ in length. Shape C has four equal sides and no right angles. Shape D has four right angles and is longer than it is wide.');
  (function () {
    /* Đáy 9 và 5, cạnh bên trái 4, chân lệch 1: 30 đơn vị hình cho 1 cm. */
    var u = 30, x = 70, y = 36, h = Math.sqrt(15) * u;
    FIG['m6-sh-measure-de1'] = svg(188, poly([[x, y + h], [x + 9 * u, y + h], [x + 6 * u, y], [x + u, y]], FILL) + text([x + 3.5 * u, y - 10], '5 cm', { color: BLUE }) + text([x + 4.5 * u, y + h + 26], '9 cm', { color: BLUE }) + text([x, y + h / 2 + 2], '4 cm', { anchor: 'end', color: BLUE }),
      'Hình thang có hai đáy 9 cm và 5 cm, một cạnh bên nằm nghiêng dài 4 cm. Cạnh bên kia chưa ghi số đo.', 'A trapezoid with bases 9 cm and 5 cm and one slanted side of 4 cm. The other slanted side has no measurement.');
  })();
  (function () {
    /* 25 đơn vị hình cho 1 m. */
    var u = 25, x = 62, y = 10, X = x + 6 * u, Y = y + 4 * u;
    FIG['m6-sh-measure-de2'] = svg(244, rect(x, y, 12 * u, 8 * u, '#f1f5f9') + poly([[X - 3 * u, Y], [X, Y - 2 * u], [X + 3 * u, Y], [X, Y + 2 * u]], GREEN) + line([X - 3 * u, Y], [X + 3 * u, Y], { w: 2, dash: true, color: SOFT }) + line([X, Y - 2 * u], [X, Y + 2 * u], { w: 2, dash: true, color: SOFT }) +
      line([X - 3 * u, Y + 61], [X + 3 * u, Y + 61], { w: 2 }) + line([X - 3 * u, Y + 55], [X - 3 * u, Y + 67], { w: 2 }) + line([X + 3 * u, Y + 55], [X + 3 * u, Y + 67], { w: 2 }) + text([X, Y + 85], '6 m') +
      line([X + 88, Y - 2 * u], [X + 88, Y + 2 * u], { w: 2 }) + line([X + 82, Y - 2 * u], [X + 94, Y - 2 * u], { w: 2 }) + line([X + 82, Y + 2 * u], [X + 94, Y + 2 * u], { w: 2 }) + text([X + 98, Y + 7], '4 m', { anchor: 'start' }) + text([X, y + 8 * u + 25], '12 m', { color: BLUE }) + text([x - 10, Y + 7], '8 m', { anchor: 'end', color: BLUE }),
      'Sân hình chữ nhật dài 12 m, rộng 8 m. Ở giữa có bồn hoa hình thoi với hai đường chéo 6 m và 4 m.', 'A rectangular yard 12 m by 8 m. In the middle is a rhombus-shaped flower bed with diagonals 6 m and 4 m.');
  })();
  (function () {
    var d = { dash: true, color: RED };
    /** Nét đứt đi qua P và Q, kéo dài thêm mỗi đầu e. */
    function cut(P, Q, e) { var L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), a = (Q[0] - P[0]) / L * e, b = (Q[1] - P[1]) / L * e; return line([P[0] - a, P[1] - b], [Q[0] + a, Q[1] + b], d); }
    FIG['m6-sy-axis-de1'] = svg(268, poly([[56, 30], [172, 30], [172, 104], [56, 104]], FILL) + cut([56, 104], [172, 30], 14) + poly([[226, 104], [330, 104], [366, 30], [262, 30]], GREEN) + cut([278, 104], [314, 30], 14) +
      poly([[114, 164], [180, 206], [114, 248], [48, 206]], WATER) + cut([147, 185], [81, 227], 18) + poly([[236, 244], [360, 244], [330, 168], [266, 168]], PINK) + cut([298, 168], [298, 244], 14) +
      text([28, 40], 'A', { color: BLUE }) + text([222, 40], 'B', { color: BLUE }) + text([28, 178], 'C', { color: BLUE }) + text([222, 178], 'D', { color: BLUE }),
      'Hình A là hình chữ nhật, nét đứt là một đường chéo. Hình B là hình bình hành, nét đứt qua trung điểm hai cạnh đáy. Hình C là hình thoi, nét đứt qua trung điểm hai cạnh đối. Hình D là hình thang cân, nét đứt qua trung điểm hai đáy.',
      'Shape A is a rectangle with a dashed diagonal. Shape B is a parallelogram, dashed line through the midpoints of its bases. Shape C is a rhombus, dashed line through the midpoints of two opposite sides. Shape D is an isosceles trapezoid, dashed line through the midpoints of its bases.');
  })();
  (function () {
    /* Lưới 4 hàng 6 cột, ô 42; d nằm giữa cột 3 và cột 4. */
    var u = 42, x = 74, y = 34, s = '', r, c, on = ['0,2', '1,1', '2,0', '3,2', '0,3', '1,4', '2,4'];
    for (r = 0; r < 4; r++) for (c = 0; c < 6; c++) s += rect(x + c * u, y + r * u, u, u, on.indexOf(r + ',' + c) < 0 ? '#fff' : PAINT, SOFT, 1.5);
    FIG['m6-sy-axis-de2'] = svg(218, s + line([200, 14], [200, 212], { color: RED }) + text([216, 24], 'd', { color: RED }),
      'Lưới 4 hàng 6 cột, đường thẳng d chia đôi lưới theo chiều dọc. Ô tô màu: hàng 1 cột 3 và 4; hàng 2 cột 2 và 5; hàng 3 cột 1 và 5; hàng 4 cột 3.', 'A grid of 4 rows and 6 columns, cut in half by the vertical line d. Coloured squares: row 1, columns 3 and 4; row 2, columns 2 and 5; row 3, columns 1 and 5; row 4, column 3.');
  })();
  (function () {
    /* Hình vuông cạnh 6 ô, mỗi ô 26, tâm O. */
    var u = 26, i, s = '';
    function P(x, y) { return [200 + x * u, 114 - y * u]; }
    s += poly([P(-3, 3), P(3, 3), P(3, -3), P(-3, -3)], FILL);
    for (i = -2; i <= 2; i++) s += line(P(i, 3), P(i, -3), { color: GRID, w: 1.5 }) + line(P(-3, i), P(3, i), { color: GRID, w: 1.5 });
    s += dot(P(0, 0)) + text([200 + 14, 114 - 7], 'O');
    [['K', 1, 3, 0, -13], ['M', -1, 3, 0, -13], ['N', -1, -3, 0, 28], ['P', 1, -3, 0, 28], ['Q', 3, -1, 20, 7]].forEach(function (p) { var T = P(p[1], p[2]), c = p[0] === 'K' ? BLUE : RED; s += dot(T, c, 6) + text([T[0] + p[3], T[1] + p[4]], p[0], { color: c }); });
    FIG['m6-sy-center-de1'] = svg(228, s, 'Hình vuông cạnh 6 ô có tâm O. K ở cạnh trên, lệch phải 1 ô. M ở cạnh trên, lệch trái 1 ô. N ở cạnh dưới, lệch trái 1 ô. P ở cạnh dưới, lệch phải 1 ô. Q ở cạnh phải, thấp hơn O 1 ô.',
      'A square 6 units wide with centre O. K is on the top side, 1 unit right of the middle. M is on the top side, 1 unit left. N is on the bottom side, 1 unit left. P is on the bottom side, 1 unit right. Q is on the right side, 1 unit below O.');
  })();
  (function () {
    /* Chữ số bảy nét: ô 30 × 60; nét a trên, b phải trên, c phải dưới, d dưới, e trái dưới, f trái trên, g giữa. */
    var SEG = { 0: 'abcdef', 3: 'abcdg', 6: 'acdefg', 9: 'abcdfg' }, AT = { a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
    var s = '';
    ['906', '303', '606', '969'].forEach(function (n, k) {
      var x = 12 + (k % 2) * 194, y = 10 + (k > 1 ? 102 : 0);
      s += rect(x, y, 182, 92, '#f1f5f9', SOFT, 2);
      n.split('').forEach(function (d, i) { SEG[d].split('').forEach(function (g) { var t = AT[g], X = x + 28 + i * 48, Y = y + 16; s += line([X + t[0] * 30, Y + t[1] * 30], [X + t[2] * 30, Y + t[3] * 30], { w: 6 }); }); });
    });
    FIG['m6-sy-center-de2'] = svg(214, s, 'Bốn số viết bằng nét thẳng như trên đồng hồ điện tử: 906, 303, 606 và 969.', 'Four numbers in straight-line digits like those on a digital clock: 906, 303, 606 and 969.');
  })();
  (function () {
    /* Nửa hình thang: 20 đơn vị hình cho 1 cm; nếp gấp là cạnh đứng bên trái. */
    var u = 20, x = 150, y = 46;
    FIG['m6-sy-apply-de1'] = svg(204, poly([[x, y], [x + 4 * u, y], [x + 7 * u, y + 6 * u], [x, y + 6 * u]], FILL) + line([x, 14], [x, 192], { color: RED, dash: true }) + text([x + 2 * u + 4, y - 11], '4 cm', { color: BLUE }) + text([x + 3.5 * u, y + 6 * u + 26], '7 cm', { color: BLUE }) + text([x - 12, y + 3 * u + 7], '6 cm', { anchor: 'end', color: BLUE }) + text([x - 12, 28], 'nếp gấp', { en: 'fold', anchor: 'end', color: RED }),
      'Mảnh giấy còn gấp đôi, nếp gấp ở bên trái. Cạnh trên dài 4 cm, cạnh dưới dài 7 cm, cạnh nằm trên nếp gấp dài 6 cm.', 'A piece of paper still folded, with the fold on the left. The top edge is 4 cm, the bottom edge is 7 cm and the edge on the fold is 6 cm.');
  })();
  (function () {
    /* Bốn cánh là bốn tam giác bằng nhau, mỗi cánh là cánh trước quay 90° quanh tâm. */
    var C = [200, 104], s = '', k;
    function turn(p, n) { for (; n > 0; n--) p = [-p[1], p[0]]; return [C[0] + p[0], C[1] + p[1]]; }
    for (k = 0; k < 4; k++) s += poly([turn([0, 0], k), turn([0, -92], k), turn([46, -46], k)], PAINT);
    FIG['m6-sy-apply-de2'] = svg(208, s + dot(C, INK, 6), 'Chong chóng có bốn cánh hình tam giác bằng nhau quanh một điểm ở giữa, các cánh cùng nghiêng một chiều.', 'A pinwheel with four equal triangular blades around a middle point, all leaning the same way.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 2 câu, một câu kiểm tra con hiểu ý chính, một câu dùng ý đó vào tình huống mới.', en: 'Two questions per skill: one checks the main idea, one uses it in a new situation.' };
  var ST = 'm6-sets', WO = 'm6-whole-ops', PW = 'm6-powers', DV = 'm6-divisibility', PR = 'm6-primes', GL = 'm6-gcd-lcm', IN = 'm6-integers', IO = 'm6-integer-ops', SH = 'm6-shapes', SY = 'm6-symmetry';
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }

  KL.toan6HocKi1Drills = [
    { id: 'toan6-tap-hop-so-tu-nhien', title: { vi: 'Toán 6 kì 1 · Tập hợp và số tự nhiên', en: 'Maths 6 term 1 · Sets and natural numbers' }, goal: GOAL,
      reviews: [ST, WO],
      levels: [
        lv('m6-st-sets', 'Dùng kí hiệu và hai cách viết tập hợp', 'Set symbols and two ways to describe a set'),
        lv('m6-st-numbers', 'Đọc số La Mã và giá trị các hàng', 'Roman numerals and place value'),
        lv('m6-wo-props', 'Dùng tính chất phép tính để tính nhanh', 'Using properties to calculate quickly'),
        lv('m6-wo-divide', 'Hiểu và dùng số dư của phép chia', 'Understanding and using remainders')],
      questions: [
        q('m6-st-sets-de1', 'connect', 'm6-st-sets', ST,
          'Hình vẽ tập hợp K: số nằm trong vòng là phần tử của K. Khẳng định nào đúng?',
          'The picture shows set K: numbers inside the loop are elements of K. Which statement is true?',
          [
            o('5 ∈ K và 20 ∉ K', '5 ∈ K and 20 ∉ K', 'Số 20 thì đúng, nhưng con nhìn lại số 5. Số đó nằm trong hay ngoài vòng?', 'The part about 20 is fine, but look at 5 again. Is it inside or outside the loop?'), // lỗi: coi số nằm ngoài vòng là phần tử
            o('7 ∈ K và 20 ∉ K', '7 ∈ K and 20 ∉ K', 'Số 7 nằm trong vòng nên 7 ∈ K. Số 20 nằm ngoài nên 20 ∉ K.', '7 is inside the loop, so 7 ∈ K. 20 is outside, so 20 ∉ K.', true),
            o('11 ∈ K và 16 ∉ K', '11 ∈ K and 16 ∉ K', 'Số 11 thì đúng. Con tìm số 16 trong hình rồi đọc lại nghĩa của kí hiệu ∉.', 'The part about 11 is fine. Find 16 in the picture, then recall what ∉ means.'), // lỗi: chỉ kiểm tra nửa đầu của khẳng định
            o('3 ∉ K và 5 ∉ K', '3 ∉ K and 5 ∉ K', 'Kí hiệu ∉ đọc là “không thuộc”. Con xem số 3 đứng ở đâu so với vòng.', 'The symbol ∉ reads “is not an element of”. Check where 3 stands compared with the loop.') // lỗi: lẫn hai kí hiệu ∈ và ∉
          ],
          'Số nằm trong vòng thì thuộc K, viết ∈. Số nằm ngoài vòng thì không thuộc K, viết ∉. Khẳng định có hai phần thì cả hai phần đều phải đúng.',
          'A number inside the loop is an element of K: write ∈. A number outside is not: write ∉. When a statement has two parts, both must be true.', FIG['m6-st-sets-de1']),
        q('m6-st-sets-de2', 'connect', 'm6-st-sets', ST,
          'Cho C = {6; 8; 10; 12}. Cách nào nêu đúng dấu hiệu đặc trưng của các phần tử thuộc C?',
          'Let C = {6; 8; 10; 12}. Which description gives exactly the elements of C?',
          [
            o('C = {x ∈ ℕ | x chẵn, 6 < x < 13}', 'C = {x ∈ ℕ | x even, 6 < x < 13}', 'Dấu < không lấy số ở mốc. Con thử xem số 6 có thoả mãn 6 < x không.', 'The sign < leaves out the boundary number. Check whether 6 satisfies 6 < x.'), // lỗi: mất số 6 vì không để ý dấu <
            o('C = {x ∈ ℕ | x chẵn, 4 ≤ x < 14}', 'C = {x ∈ ℕ | x even, 4 ≤ x < 14}', 'Dấu ≤ lấy cả số ở mốc. Liệt kê theo cách này thì được bao nhiêu phần tử?', 'The sign ≤ includes the boundary number. How many elements does this description give?'), // lỗi: lấy thừa số 4 vì dấu ≤
            o('C = {x ∈ ℕ | 5 < x < 13}', 'C = {x ∈ ℕ | 5 < x < 13}', 'Hai mốc này ổn. Con liệt kê thử xem có số nào không nằm trong C không, chẳng hạn số 7.', 'The two limits are fine. List the numbers: is there one that is not in C, for example 7?'), // lỗi: thiếu điều kiện số chẵn
            o('C = {x ∈ ℕ | x chẵn, 4 < x < 14}', 'C = {x ∈ ℕ | x even, 4 < x < 14}', 'Các số chẵn lớn hơn 4 và nhỏ hơn 14 là 6; 8; 10; 12, đúng bằng các phần tử của C.', 'The even numbers greater than 4 and less than 14 are 6; 8; 10; 12, exactly the elements of C.', true)
          ],
          'Muốn kiểm tra, con liệt kê lại các số thoả mãn dấu hiệu rồi so với C: không thiếu, không thừa số nào.',
          'To check, list the numbers that fit the description and compare with C: none missing, none extra.'),
        q('m6-st-numbers-de1', 'connect', 'm6-st-numbers', ST,
          'Bốn tủ sách A, B, C, D ghi số La Mã như hình. Xếp các tủ theo số tăng dần thì được thứ tự nào?',
          'Four bookcases A, B, C, D carry the Roman numerals shown. What is the order from the smallest number to the largest?',
          [
            o('A, C, B, D', 'A, C, B, D', 'XVIII = 18, XIX = 19, XXI = 21, XXIV = 24.', 'XVIII = 18, XIX = 19, XXI = 21, XXIV = 24.', true),
            o('B, C, D, A', 'B, C, D, A', 'Cách này xếp theo số lượng kí hiệu. Số La Mã dài hơn chưa chắc lớn hơn, con đổi từng số ra số thường.', 'This goes by how many symbols there are. A longer Roman numeral need not be larger: convert each one first.'), // lỗi: coi số La Mã nhiều kí hiệu hơn thì lớn hơn
            o('C, A, B, D', 'C, A, B, D', 'Con đọc lại tủ C. IX và IV khác nhau, IX là 1 đơn vị trước 10.', 'Read bookcase C again. IX and IV are different: IX is 1 before 10.'), // lỗi: đọc IX thành IV nên coi XIX là 14
            o('D, B, C, A', 'D, B, C, A', 'Thứ tự này đi từ số lớn xuống số bé. Đề hỏi chiều tăng dần.', 'This order runs from the largest down. The question asks for smallest to largest.') // lỗi: xếp theo chiều giảm dần
          ],
          'Đổi từng số ra hệ thập phân rồi mới so sánh: 18 < 19 < 21 < 24.',
          'Convert each numeral to a decimal number first, then compare: 18 < 19 < 21 < 24.', FIG['m6-st-numbers-de1']),
        q('m6-st-numbers-de2', 'real-world', 'm6-st-numbers', ST,
          'Kho còn 5 thùng cốc giấy, mỗi thùng 1 000 cái, thêm 23 hộp, mỗi hộp 100 cái, và 8 cái lẻ (giả sử). Kho còn bao nhiêu cái cốc?',
          'A store has 5 cartons of 1 000 paper cups, 23 boxes of 100 cups and 8 single cups (made-up numbers). How many cups are there?',
          [
            o('5 238 cái', '5 238 cups', 'Cách này viết liền các số 5, 23 và 8. Con đổi xem 23 hộp 100 cái là bao nhiêu cái.', 'This just writes 5, 23 and 8 side by side. Work out how many cups 23 boxes of 100 hold.'), // lỗi: viết liền các số trong đề
            o('5 308 cái', '5 308 cups', '23 trăm nhiều hơn 3 trăm. Cứ 10 trăm thì đổi được 1 nghìn, con xem đã cộng phần nghìn đó chưa.', '23 hundreds is more than 3 hundreds. Every 10 hundreds make 1 thousand: were those thousands added?'), // lỗi: bỏ quên 2 nghìn khi đổi 23 trăm
            o('7 308 cái', '7 308 cups', '23 hộp là 2 300 cái. Tổng là 5 000 + 2 300 + 8 = 7 308 cái.', '23 boxes hold 2 300 cups. The total is 5 000 + 2 300 + 8 = 7 308 cups.', true),
            o('7 380 cái', '7 380 cups', 'Con xem lại 8 cái lẻ. Chữ số 8 phải đứng ở hàng nào?', 'Look again at the 8 single cups. Which place should the digit 8 be in?') // lỗi: viết số đơn vị sang hàng chục
          ],
          'Cứ 10 đơn vị ở một hàng thì bằng 1 đơn vị ở hàng liền trước. 23 trăm là 2 nghìn và 3 trăm, hàng chục không có gì nên ghi 0.',
          'Ten units in one place make one unit in the next place to the left. 23 hundreds is 2 thousands and 3 hundreds; there are no tens, so write 0.'),
        q('m6-wo-props-de1', 'connect', 'm6-wo-props', WO,
          'Vườn rau và vườn hoa đều là hình chữ nhật, nằm sát nhau như hình. Cách tính nào cho đúng diện tích cả hai vườn (mét vuông)?',
          'A vegetable garden and a flower garden are rectangles side by side, as shown. Which calculation gives the total area of both (in square metres)?',
          [
            o('18 · 26 + 14', '18 · 26 + 14', 'Phần 18 · 26 là diện tích vườn rau. Còn 14 mới là chiều dài một cạnh vườn hoa, chưa phải diện tích.', '18 · 26 is the area of the vegetable garden. But 14 is only the length of one side of the flower garden, not an area.'), // lỗi: chỉ nhân 18 với số hạng đầu
            o('18 · (26 + 14)', '18 · (26 + 14)', 'Hai vườn chung cạnh 18 m, ghép lại thành hình chữ nhật có cạnh kia dài 26 + 14 = 40 m.', 'The gardens share the 18 m side, so together they make a rectangle whose other side is 26 + 14 = 40 m.', true),
            o('18 · 26 · 14', '18 · 26 · 14', 'Hai vườn nằm cạnh nhau thì diện tích phải cộng lại. Con viết diện tích từng vườn trước.', 'The gardens lie side by side, so their areas are added. Write the area of each garden first.'), // lỗi: nhân cả ba số
            o('18 + 26 · 14', '18 + 26 · 14', 'Tích 26 · 14 không ứng với vườn nào trên hình. Con tìm hai cạnh của từng vườn.', 'The product 26 · 14 matches neither garden in the picture. Find the two sides of each garden.') // lỗi: nhân hai đoạn cùng nằm trên một cạnh
          ],
          'Tính chất phân phối: 18 · 26 + 18 · 14 = 18 · (26 + 14) = 18 · 40 = 720 (m²). Đưa số 18 chung ra ngoài thì tính nhẩm được ngay.',
          'Distributive property: 18 · 26 + 18 · 14 = 18 · (26 + 14) = 18 · 40 = 720 (m²). Taking out the shared 18 makes it easy to do in your head.', FIG['m6-wo-props-de1']),
        q('m6-wo-props-de2', 'find-error', 'm6-wo-props', WO,
          'Hà tính nhẩm 78 · 101 = 78 · 100 + 1 = 7 801. Nhận xét nào đúng?',
          'Ha works out 78 · 101 = 78 · 100 + 1 = 7 801. Which comment is right?',
          [
            o('Phải cộng thêm 78, không phải cộng 1', 'She should add 78, not 1', '101 lần 78 là 100 lần 78 thêm 1 lần 78 nữa: 7 800 + 78 = 7 878.', '101 times 78 is 100 times 78 plus one more 78: 7 800 + 78 = 7 878.', true),
            o('Phải trừ đi 78, không phải cộng 1', 'She should subtract 78, not add 1', 'Trừ đi 78 thì chỉ còn 99 lần số 78. Con so 101 với 100, nhiều hơn hay ít hơn?', 'Subtracting 78 leaves only 99 times 78. Compare 101 with 100: is it more or less?'), // lỗi: lẫn với cách nhân 99
            o('Phải nhân với 1, không phải cộng 1', 'She should multiply by 1, not add 1', 'Nhân 78 · 100 với 1 thì vẫn là 7 800, tức là mới có 100 lần số 78.', 'Multiplying 78 · 100 by 1 still gives 7 800, which is only 100 times 78.'), // lỗi: thay dấu cộng trong 100 + 1 bằng dấu nhân
            o('Hà đúng, vì 101 bằng 100 + 1', 'Ha is right, because 101 is 100 + 1', 'Tách 101 như vậy là tốt. Nhưng số 78 phải nhân với cả hai số hạng, con xem số 1 đã được nhân chưa.', 'Splitting 101 like that is good. But 78 must multiply both terms: was the 1 multiplied?') // lỗi: chỉ nhân với số hạng đầu của tổng
          ],
          '78 · (100 + 1) = 78 · 100 + 78 · 1. Nhân một số với một tổng thì nhân số đó với từng số hạng rồi cộng lại.',
          '78 · (100 + 1) = 78 · 100 + 78 · 1. To multiply a number by a sum, multiply it by each term and add.'),
        q('m6-wo-divide-de1', 'explain', 'm6-wo-divide', WO,
          'Khoa chia một số tự nhiên cho b thì được số dư là 8. Số chia b có thể là số nào?',
          'Khoa divides a natural number by b and gets remainder 8. Which number could b be?',
          [
            o('4', '4', '8 chia hết cho 4, nhưng ở đây 8 là số dư. Còn dư 8 mà chia cho 4 thì vẫn chia thêm được.', '8 is divisible by 4, but here 8 is the remainder. With 8 left and a divisor of 4, you can still divide further.'), // lỗi: lấy một ước của số dư
            o('6', '6', 'Số này nhỏ hơn số dư. Dư 8 cái mà mỗi nhóm có 6 cái thì xếp thêm được một nhóm nữa.', 'This is less than the remainder. With 8 left and groups of 6, you can make one more group.'), // lỗi: nhớ ngược: số chia nhỏ hơn số dư
            o('8', '8', 'Nếu mỗi nhóm có 8 cái thì 8 cái còn lại vừa đủ thêm một nhóm. Khi đó không còn dư nữa.', 'If each group has 8, the 8 left over make exactly one more group. Then nothing is left.'), // lỗi: cho số dư bằng số chia
            o('9', '9', 'Số dư luôn nhỏ hơn số chia, và 8 < 9. Ví dụ 17 = 9 · 1 + 8.', 'The remainder is always less than the divisor, and 8 < 9. For example 17 = 9 · 1 + 8.', true)
          ],
          'Số dư phải nhỏ hơn số chia. Dư 8 thì số chia phải lớn hơn 8.',
          'The remainder must be less than the divisor. With remainder 8, the divisor must be greater than 8.'),
        q('m6-wo-divide-de2', 'real-world', 'm6-wo-divide', WO,
          'Hôm nay là thứ Tư. Còn đúng 45 ngày nữa là tới sinh nhật của Vy. Sinh nhật Vy rơi vào thứ nào?',
          'Today is Wednesday. Vy’s birthday is exactly 45 days from now. Which day of the week will it be?',
          [
            o('Thứ Ba', 'Tuesday', 'Cách này đếm tiếp 6 ngày, mà 6 là thương, tức là số tuần trọn vẹn. Sau mỗi tuần thì trở lại đúng thứ cũ.', 'This counts on 6 days, but 6 is the quotient, the number of full weeks. After a full week you are back on the same day.'), // lỗi: đếm theo thương 6 thay cho số dư
            o('Thứ Sáu', 'Friday', 'Cách này tính cả hôm nay là ngày thứ nhất. Một ngày nữa đã là thứ Năm rồi, con đếm lại.', 'This counts today as day one. One day from now is already Thursday, so count again.'), // lỗi: đếm cả hôm nay
            o('Thứ Bảy', 'Saturday', '45 = 7 · 6 + 3. Sau 6 tuần vẫn là thứ Tư, thêm 3 ngày nữa là thứ Bảy.', '45 = 7 · 6 + 3. After 6 weeks it is Wednesday again, and 3 more days make it Saturday.', true),
            o('Thứ Tư', 'Wednesday', 'Muốn trở lại đúng thứ Tư thì số ngày phải chia hết cho 7. Con thử chia 45 cho 7.', 'To land on Wednesday again, the number of days must be divisible by 7. Try dividing 45 by 7.') // lỗi: coi 45 chia hết cho 7
          ],
          'Cứ 7 ngày thì lặp lại thứ cũ, nên chỉ cần số dư khi chia cho 7. Ở đây dư 3, đếm tiếp 3 ngày từ thứ Tư.',
          'The days repeat every 7 days, so only the remainder on dividing by 7 matters. Here it is 3: count on 3 days from Wednesday.', FIG['m6-wo-divide-de2'])
      ] },
    { id: 'toan6-luy-thua-chia-het', title: { vi: 'Toán 6 kì 1 · Luỹ thừa và quan hệ chia hết', en: 'Maths 6 term 1 · Powers and divisibility' }, goal: GOAL,
      reviews: [PW, DV],
      levels: [
        lv('m6-pw-def', 'Phân biệt cơ số và số mũ', 'Telling the base from the exponent'),
        lv('m6-pw-rules', 'Tính với luỹ thừa đúng thứ tự', 'Working with powers in the right order'),
        lv('m6-pw-apply', 'Dùng luỹ thừa cho số lớn và việc lặp lại', 'Powers for large numbers and repeated steps'),
        lv('m6-dv-rules', 'Dùng dấu hiệu chia hết cho 2, 3, 5, 9', 'Divisibility tests for 2, 3, 5 and 9'),
        lv('m6-dv-prop', 'Xét tính chia hết của một tổng, một tích', 'Divisibility of sums and products'),
        lv('m6-dv-apply', 'Dùng chia hết để xếp hàng, đóng gói', 'Divisibility in rows and packing')],
      questions: [
        q('m6-pw-def-de1', 'connect', 'm6-pw-def', PW,
          'Viết gọn tích 3 · 3 · 3 · 3 · 7 · 7 bằng luỹ thừa thì được gì?',
          'Write the product 3 · 3 · 3 · 3 · 7 · 7 in short form using powers.',
          [
            o('4³ · 2⁷', '4³ · 2⁷', 'Ở đây cơ số và số mũ đã đổi chỗ. Thừa số được lặp lại là 3 và 7, chúng phải viết ở dưới.', 'The bases and exponents are swapped here. The repeated factors are 3 and 7, so they are the bases.'), // lỗi: đổi chỗ cơ số và số mũ
            o('21⁶', '21⁶', 'Cách này gộp 3 với 7 thành 21 rồi đếm đủ sáu thừa số. Tích đang có thừa số 21 nào không?', 'This joins 3 and 7 into 21 and counts six factors. Is there any factor 21 in the product?'), // lỗi: gộp hai cơ số khác nhau
            o('3⁴ · 7²', '3⁴ · 7²', 'Có 4 thừa số 3 và 2 thừa số 7.', 'There are 4 factors of 3 and 2 factors of 7.', true),
            o('12 · 14', '12 · 14', 'Cách này lấy 3 · 4 và 7 · 2, tức là cộng bốn số 3 với nhau. Ở đây bốn số 3 được nhân với nhau.', 'This uses 3 · 4 and 7 · 2, which means adding four 3s. Here the four 3s are multiplied.') // lỗi: nhân cơ số với số mũ
          ],
          'Cơ số là thừa số được lặp lại, số mũ là số lần lặp lại. Hai cơ số khác nhau thì viết thành hai luỹ thừa riêng.',
          'The base is the repeated factor and the exponent is how many times it appears. Different bases stay as separate powers.'),
        q('m6-pw-def-de2', 'connect', 'm6-pw-def', PW,
          'Khối lập phương lớn ghép kín từ các khối nhỏ bằng nhau như hình. Có tất cả bao nhiêu khối nhỏ, kể cả các khối bị che?',
          'The large cube is packed solid with equal small cubes, as shown. How many small cubes are there, including the hidden ones?',
          [
            o('5³ = 125', '5³ = 125', 'Mỗi lớp có 5 · 5 khối và có 5 lớp như thế, nên có 5 · 5 · 5 = 125 khối.', 'Each layer has 5 · 5 cubes and there are 5 layers, so 5 · 5 · 5 = 125 cubes.', true),
            o('3⁵ = 243', '3⁵ = 243', 'Cách này đổi chỗ cơ số và số mũ. Số 5 là số khối trên một cạnh, nó phải là thừa số được nhân lặp lại.', 'This swaps the base and the exponent. The 5 is the number of cubes along an edge, so it is the factor that repeats.'), // lỗi: đổi chỗ cơ số và số mũ
            o('5² = 25', '5² = 25', 'Đây mới là số khối của một lớp. Con đếm xem có bao nhiêu lớp chồng lên nhau.', 'This is the number of cubes in just one layer. Count how many layers are stacked up.'), // lỗi: chỉ đếm một lớp
            o('5 · 3 = 15', '5 · 3 = 15', 'Cách này cộng số khối trên ba cạnh. Con tính số khối của một lớp, rồi tính cả khối theo số lớp.', 'This adds the cubes along three edges. Find the number in one layer, then use the number of layers.') // lỗi: nhân cơ số với số mũ
          ],
          'Khối lập phương có cạnh 5 khối nhỏ thì có 5³ khối nhỏ. Vì thế 5³ đọc là “5 lập phương”.',
          'A cube with 5 small cubes along each edge contains 5³ small cubes. That is why 5³ is read “5 cubed”.', FIG['m6-pw-def-de2']),
        q('m6-pw-rules-de1', 'connect', 'm6-pw-rules', PW,
          'Viết 11⁴ · 11 dưới dạng một luỹ thừa thì được gì?',
          'Write 11⁴ · 11 as a single power.',
          [
            o('11⁴', '11⁴', 'Cách này coi số 11 đứng riêng có số mũ 0. Con đếm lại xem có tất cả bao nhiêu thừa số 11.', 'This treats the single 11 as having exponent 0. Count again how many factors of 11 there are.'), // lỗi: coi 11 là 11⁰
            o('11⁵', '11⁵', '11 chính là 11¹ nên có 4 + 1 = 5 thừa số 11.', '11 is the same as 11¹, so there are 4 + 1 = 5 factors of 11.', true),
            o('121⁴', '121⁴', 'Cách này nhân hai cơ số với nhau. Khi nhân hai luỹ thừa cùng cơ số thì cơ số giữ nguyên.', 'This multiplies the two bases. When you multiply powers with the same base, the base stays the same.'), // lỗi: nhân cơ số, giữ số mũ
            o('121⁵', '121⁵', 'Số mũ này hợp lí, nhưng cơ số thì chưa. Con viết tích ra, thừa số nào được lặp lại?', 'This exponent makes sense, but the base does not. Write out the product: which factor repeats?') // lỗi: nhân cơ số và cộng số mũ
          ],
          'Số không ghi số mũ thì có số mũ 1. Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, cộng số mũ.',
          'A number written without an exponent has exponent 1. To multiply powers with the same base, keep the base and add the exponents.'),
        q('m6-pw-rules-de2', 'compute', 'm6-pw-rules', PW,
          'Tính giá trị của biểu thức 48 : [22 − (4² − 2)].',
          'Find the value of 48 : [22 − (4² − 2)].',
          [
            o('3', '3', 'Cách này lấy 4² = 8. Số mũ 2 cho biết có hai thừa số 4 nhân với nhau.', 'This takes 4² as 8. The exponent 2 means two factors of 4 multiplied together.'), // lỗi: tính 4² = 4 · 2
            o('8', '8', 'Đây là giá trị trong ngoặc vuông. Còn một phép chia nữa con chưa làm.', 'This is the value inside the square brackets. There is still one division to do.'), // lỗi: dừng ở giá trị trong ngoặc vuông
            o('12', '12', 'Cách này tính 22 − 16 − 2, tức là bỏ mất ngoặc tròn. Con tính xong 4² − 2 rồi mới lấy 22 trừ đi.', 'This works out 22 − 16 − 2, ignoring the round brackets. Finish 4² − 2 first, then subtract it from 22.'), // lỗi: bỏ qua ngoặc tròn
            o('6', '6', '4² − 2 = 14, rồi 22 − 14 = 8, cuối cùng 48 : 8 = 6.', '4² − 2 = 14, then 22 − 14 = 8, and finally 48 : 8 = 6.', true)
          ],
          'Tính trong ngoặc tròn trước, rồi ngoặc vuông, rồi mới tới phép tính bên ngoài. Trong mỗi ngoặc, luỹ thừa làm trước phép trừ.',
          'Do the round brackets first, then the square brackets, then what is outside. Inside each bracket, powers come before subtraction.'),
        q('m6-pw-apply-de1', 'real-world', 'm6-pw-apply', PW,
          'Giả sử một thành phố có 5 000 000 người. Viết số này bằng luỹ thừa của 10, cách nào đúng?',
          'Suppose a city has 5 000 000 people. Which is a correct way to write this number using a power of 10?',
          [
            o('5 · 10⁷', '5 · 10⁷', 'Số này có 7 chữ số, nhưng chữ số 5 đã viết riêng ra rồi. Con chỉ đếm các chữ số 0.', 'The number has 7 digits, but the 5 is already written separately. Count only the zeros.'), // lỗi: đếm cả chữ số 5
            o('50⁶', '50⁶', 'Đây là tích của sáu thừa số 50, lớn hơn nhiều so với 5 000 000. Số mũ chỉ gắn với 10 thôi.', 'This is six factors of 50 multiplied, far more than 5 000 000. The exponent belongs only to the 10.'), // lỗi: gộp 5 với 10 làm cơ số
            o('5 · 10⁶', '5 · 10⁶', '5 000 000 = 5 · 1 000 000, mà 1 000 000 có 6 chữ số 0 nên bằng 10⁶.', '5 000 000 = 5 · 1 000 000, and 1 000 000 has 6 zeros, so it is 10⁶.', true),
            o('5 · 10 · 6', '5 · 10 · 6', 'Tích này chỉ bằng 300. Số 6 phải là số mũ, cho biết có bao nhiêu thừa số 10.', 'This product is only 300. The 6 has to be an exponent, telling how many factors of 10 there are.') // lỗi: nhân cơ số với số mũ
          ],
          'Với luỹ thừa của 10, số mũ bằng số chữ số 0 đứng sau chữ số 1.',
          'For a power of 10, the exponent equals the number of zeros after the digit 1.'),
        q('m6-pw-apply-de2', 'real-world', 'm6-pw-apply', PW,
          'Giải cờ vua có 64 bạn. Mỗi vòng các bạn đấu theo cặp, bạn thua dừng lại nên số bạn giảm một nửa. Sau bao nhiêu vòng thì chỉ còn 1 bạn vô địch?',
          'A chess contest starts with 64 children. In each round they play in pairs and the losers leave, so the number halves. After how many rounds is only 1 champion left?',
          [
            o('6 vòng', '6 rounds', '64 = 2 · 2 · 2 · 2 · 2 · 2 = 2⁶, nên chia đôi 6 lần thì còn 1 bạn.', '64 = 2 · 2 · 2 · 2 · 2 · 2 = 2⁶, so halving 6 times leaves 1 child.', true),
            o('5 vòng', '5 rounds', 'Sau từng ấy vòng vẫn còn 2 bạn. Hai bạn đó còn phải đấu với nhau trận chung kết.', 'After that many rounds 2 children are still in. They have yet to play the final.'), // lỗi: dừng khi còn 2 bạn
            o('32 vòng', '32 rounds', '32 là số bạn còn lại sau vòng đầu, không phải số vòng. Con chia đôi tiếp và đếm số lần chia.', '32 is how many children are left after round one, not the number of rounds. Keep halving and count the steps.'), // lỗi: lấy 64 : 2
            o('63 vòng', '63 rounds', '63 là số trận đấu, vì mỗi trận loại một bạn. Một vòng có nhiều trận đấu cùng lúc.', '63 is the number of games, since each game knocks out one child. One round has many games.') // lỗi: đếm số trận thay cho số vòng
          ],
          'Chia đôi liên tiếp: 64, 32, 16, 8, 4, 2, 1. Số lần chia đôi chính là số mũ trong 64 = 2⁶.',
          'Keep halving: 64, 32, 16, 8, 4, 2, 1. The number of halvings is the exponent in 64 = 2⁶.', FIG['m6-pw-apply-de2']),
        q('m6-dv-rules-de1', 'connect', 'm6-dv-rules', DV,
          'Số nào chia hết cho cả 3 và 5, nhưng không chia hết cho 9?',
          'Which number is divisible by both 3 and 5, but not by 9?',
          [
            o('253', '253', 'Chữ số tận cùng là 3 không cho biết gì về chia hết cho 3. Con cộng các chữ số, rồi xét thêm số 5.', 'A last digit of 3 says nothing about divisibility by 3. Add the digits, then check 5 as well.'), // lỗi: coi tận cùng là 3 thì chia hết cho 3
            o('435', '435', 'Tận cùng là 5 nên chia hết cho 5. Tổng 4 + 3 + 5 = 12 chia hết cho 3, không chia hết cho 9.', 'It ends in 5, so it is divisible by 5. The sum 4 + 3 + 5 = 12 is divisible by 3 but not by 9.', true),
            o('470', '470', 'Số này chia hết cho 5. Con cộng 4 + 7 + 0 rồi xét chia hết cho 3.', 'This one is divisible by 5. Add 4 + 7 + 0 and check divisibility by 3.'), // lỗi: chỉ xét chia hết cho 5
            o('585', '585', 'Số này chia hết cho cả 3 và 5. Tổng 5 + 8 + 5 = 18, con xét thêm điều kiện về số 9.', 'This one is divisible by both 3 and 5. The sum is 5 + 8 + 5 = 18: now check the condition about 9.') // lỗi: bỏ qua điều kiện không chia hết cho 9
          ],
          'Xét 5 thì xem chữ số tận cùng. Xét 3 và 9 thì cộng các chữ số. Phải thử đủ cả ba điều kiện.',
          'For 5, look at the last digit. For 3 and 9, add the digits. All three conditions must be checked.'),
        q('m6-dv-rules-de2', 'what-if', 'm6-dv-rules', DV,
          'Chọn ba trong bốn thẻ ở hình để ghép thành số có ba chữ số chia hết cho cả 2, 3 và 5. Số lớn nhất ghép được là số nào?',
          'Choose three of the four cards to make a three-digit number divisible by 2, 3 and 5. What is the largest number you can make?',
          [
            o('570', '570', 'Số này thoả mãn cả ba điều kiện, nhưng chưa phải lớn nhất. Con thử đổi chỗ hai thẻ đầu.', 'This number meets all three conditions, but it is not the largest. Try swapping the first two cards.'), // lỗi: chưa tìm số lớn nhất
            o('730', '730', 'Tận cùng là 0 thì chia hết cho 2 và 5 rồi. Con cộng 7 + 3 + 0 để xét chia hết cho 3.', 'Ending in 0 takes care of 2 and 5. Add 7 + 3 + 0 to check divisibility by 3.'), // lỗi: quên xét chia hết cho 3
            o('735', '735', 'Tận cùng là 5 thì chia hết cho 5. Số này là số lẻ, vậy có chia hết cho 2 không?', 'Ending in 5 makes it divisible by 5. But this number is odd: is it divisible by 2?'), // lỗi: quên xét chia hết cho 2
            o('750', '750', 'Tận cùng phải là 0. Hai thẻ còn lại có tổng chia hết cho 3 chỉ có 7 và 5, xếp 7 trước.', 'The last digit must be 0. The only other two cards with a sum divisible by 3 are 7 and 5; put 7 first.', true)
          ],
          'Chia hết cho cả 2 và 5 thì tận cùng là 0. Trong 3, 5, 7 chỉ có 5 + 7 = 12 chia hết cho 3. Muốn số lớn nhất thì đặt 7 ở hàng trăm.',
          'Divisible by both 2 and 5 means the last digit is 0. From 3, 5, 7 only 5 + 7 = 12 is divisible by 3. For the largest number, put 7 in the hundreds place.', FIG['m6-dv-rules-de2']),
        q('m6-dv-prop-de1', 'explain', 'm6-dv-prop', DV,
          'Không cần tính ra kết quả, tổng nào chắc chắn chia hết cho 7?',
          'Without working out the result, which sum is certainly divisible by 7?',
          [
            o('63 + 14 · 5', '63 + 14 · 5', '63 ⋮ 7. Thừa số 14 ⋮ 7 nên tích 14 · 5 cũng chia hết cho 7. Hai số hạng đều chia hết nên tổng chia hết.', '63 ⋮ 7. The factor 14 ⋮ 7, so the product 14 · 5 is divisible by 7 too. Both terms are, so the sum is.', true),
            o('70 + 17', '70 + 17', 'Số 17 có chữ số tận cùng là 7, nhưng 17 chia cho 7 còn dư 3. Con xét từng số hạng.', '17 ends in 7, but 17 divided by 7 leaves 3. Check each term.'), // lỗi: coi tận cùng là 7 thì chia hết cho 7
            o('49 + 28 + 6', '49 + 28 + 6', '49 và 28 đều ổn. Chỉ cần một số hạng không chia hết là cả tổng đổi khác, con xét số còn lại.', '49 and 28 are fine. A single term that is not divisible changes the whole sum, so check the last one.'), // lỗi: chỉ xét hai số hạng đầu
            o('7 · 12 + 10', '7 · 12 + 10', 'Tích 7 · 12 chia hết cho 7, nhưng sau đó còn cộng thêm 10. Con xét cả số hạng này.', 'The product 7 · 12 is divisible by 7, but then 10 is added. Check that term too.') // lỗi: chỉ nhìn thừa số 7
          ],
          'Mọi số hạng đều chia hết cho 7 thì tổng chia hết cho 7. Với một tích, chỉ cần một thừa số chia hết cho 7.',
          'If every term is divisible by 7, the sum is too. For a product, one factor divisible by 7 is enough.'),
        q('m6-dv-prop-de2', 'what-if', 'm6-dv-prop', DV,
          'Túi bi đỏ chia đều cho 5 bạn thì dư 2 viên. Túi bi xanh chia đều cho 5 bạn thì dư 3 viên. Trộn hai túi rồi chia đều cho 5 bạn thì sao?',
          'A bag of red marbles shared equally among 5 children leaves 2. A bag of blue marbles shared among 5 leaves 3. Mix both bags and share among the 5 children. What happens?',
          [
            o('Còn dư 1 viên bi', '1 marble is left', 'Cách này lấy 3 trừ 2. Trộn hai túi thì hai phần dư gộp lại với nhau.', 'This subtracts 2 from 3. When the bags are mixed, the two leftovers are put together.'), // lỗi: trừ hai số dư
            o('Chia vừa hết số bi', 'They share out exactly', 'Hai phần dư gộp lại được 2 + 3 = 5 viên, vừa đủ cho mỗi bạn thêm 1 viên.', 'The leftovers together make 2 + 3 = 5 marbles, just enough for one more each.', true),
            o('Còn dư 5 viên bi', '5 marbles are left', 'Còn 5 viên mà có 5 bạn thì chia tiếp được. Số dư phải nhỏ hơn 5.', 'With 5 marbles and 5 children you can share again. The remainder must be less than 5.'), // lỗi: cộng số dư rồi dừng
            o('Chưa biết, phải đếm bi', 'Unknown without counting', 'Các viên đã chia đều thì không cần đếm lại. Con chỉ cần xét hai phần dư.', 'The marbles already shared out need no counting. Look only at the two leftovers.') // lỗi: coi thiếu số bi là thiếu dữ kiện
          ],
          'Hai số đều không chia hết cho 5 thì tổng vẫn có thể chia hết cho 5. Con cộng hai số dư rồi xét tiếp.',
          'Two numbers that are not divisible by 5 can still have a sum that is. Add the remainders and check again.'),
        q('m6-dv-apply-de1', 'real-world', 'm6-dv-apply', DV,
          'Bảng ghi số bạn của bốn lớp (giả sử). Lớp nào xếp được thành các hàng 3 bạn, không ai lẻ?',
          'The table gives the number of pupils in four classes (made-up numbers). Which class can line up in rows of 3 with nobody left over?',
          [
            o('Lớp 6A', 'Class 6A', 'Số 40 tròn chục nên chia hết cho 2 và 5. Còn với 3 thì con cộng các chữ số.', '40 is a multiple of 10, so it is divisible by 2 and 5. For 3, add the digits.'), // lỗi: dùng dấu hiệu của 2 và 5 cho 3
            o('Lớp 6B', 'Class 6B', 'Số 43 tận cùng là 3, nhưng xếp hàng 3 vẫn lẻ 1 bạn. Con cộng các chữ số.', '43 ends in 3, but rows of 3 still leave 1 pupil over. Add the digits.'), // lỗi: coi tận cùng là 3 thì chia hết cho 3
            o('Lớp 6C', 'Class 6C', '3 + 9 = 12 chia hết cho 3, nên 39 bạn xếp được 13 hàng.', '3 + 9 = 12 is divisible by 3, so 39 pupils make 13 rows.', true),
            o('Lớp 6D', 'Class 6D', 'Số 38 bắt đầu bằng 3, nhưng 3 + 8 = 11. Tổng này có chia hết cho 3 không?', '38 begins with 3, but 3 + 8 = 11. Is that sum divisible by 3?') // lỗi: chỉ nhìn chữ số 3 ở hàng chục
          ],
          'Xếp hàng 3 vừa đủ khi số bạn chia hết cho 3. Con cộng các chữ số, không nhìn riêng một chữ số nào.',
          'Rows of 3 work out exactly when the number is divisible by 3. Add all the digits; do not look at just one.', FIG['m6-dv-apply-de1']),
        q('m6-dv-apply-de2', 'real-world', 'm6-dv-apply', DV,
          'Trường gom được 1 256 chai nhựa (giả sử), buộc thành từng bó 9 chai. Cần gom thêm ít nhất bao nhiêu chai để không còn chai lẻ?',
          'A school has collected 1 256 plastic bottles (a made-up number) and ties them in bundles of 9. At least how many more are needed so that none is left over?',
          [
            o('5 chai', '5 bottles', 'Đây là số chai đang lẻ. Có từng ấy chai lẻ rồi thì còn thiếu bao nhiêu chai nữa mới đủ một bó?', 'This is how many are left over now. With that many over, how many more complete a bundle?'), // lỗi: trả lời số dư
            o('1 chai', '1 bottle', 'Thêm 1 chai thì tổng các chữ số là 15, mới chia hết cho 3. Bó 9 chai thì phải xét chia hết cho 9.', 'Adding 1 makes the digit sum 15, which is divisible only by 3. Bundles of 9 need divisibility by 9.'), // lỗi: xét chia hết cho 3 thay cho 9
            o('3 chai', '3 bottles', 'Thêm 3 chai thì được 1 259 chai, tận cùng là 9. Với số 9, con phải cộng các chữ số.', 'Adding 3 gives 1 259, which ends in 9. For 9 you must add the digits instead.'), // lỗi: coi tận cùng là 9 thì chia hết cho 9
            o('4 chai', '4 bottles', '1 + 2 + 5 + 6 = 14, chia cho 9 dư 5, nên cần thêm 9 − 5 = 4 chai.', '1 + 2 + 5 + 6 = 14, which leaves 5 when divided by 9, so 9 − 5 = 4 more are needed.', true)
          ],
          'Tổng các chữ số là 14. Muốn chia hết cho 9 thì số chai phải tăng thêm ít nhất 4: 1 260 có 1 + 2 + 6 + 0 = 9.',
          'The digit sum is 14. To reach a multiple of 9, at least 4 more are needed: 1 260 has 1 + 2 + 6 + 0 = 9.')
      ] },
    { id: 'toan6-so-nguyen-to-uoc-boi', title: { vi: 'Toán 6 kì 1 · Số nguyên tố, ước chung và bội chung', en: 'Maths 6 term 1 · Primes, common divisors and multiples' }, goal: GOAL,
      reviews: [PR, GL],
      levels: [
        lv('m6-pr-def', 'Nhận ra số nguyên tố và hợp số', 'Recognising prime and composite numbers'),
        lv('m6-pr-factor', 'Phân tích ra thừa số nguyên tố', 'Prime factorisation'),
        lv('m6-pr-apply', 'Dùng số nguyên tố vào xếp hình, mật mã', 'Primes in rectangles and codes'),
        lv('m6-gl-gcd', 'Tìm ước chung và ƯCLN', 'Common divisors and the GCD'),
        lv('m6-gl-lcm', 'Tìm bội chung và BCNN', 'Common multiples and the LCM'),
        lv('m6-gl-apply', 'Chọn ƯCLN hay BCNN cho bài toán thật', 'Choosing the GCD or the LCM')],
      questions: [
        q('m6-pr-def-de1', 'explain', 'm6-pr-def', PR,
          'Dãy nào chỉ gồm các số nguyên tố?',
          'Which list contains only prime numbers?',
          [
            o('1; 7; 19', '1; 7; 19', '7 và 19 là số nguyên tố. Còn số 1 có bao nhiêu ước?', '7 and 19 are prime. But how many divisors does 1 have?'), // lỗi: coi 1 là số nguyên tố
            o('11; 27; 31', '11; 27; 31', 'Có một số lẻ trong dãy vẫn tách được thành tích. Con cộng các chữ số của 27.', 'One odd number in this list can still be split into a product. Add the digits of 27.'), // lỗi: coi số lẻ nào cũng là số nguyên tố
            o('5; 17; 39', '5; 17; 39', '39 không chia hết cho 2 và 5, nhưng còn phải thử số 3 nữa.', '39 is not divisible by 2 or 5, but you still need to try 3.'), // lỗi: chỉ thử chia cho 2 và 5
            o('2; 23; 41', '2; 23; 41', 'Mỗi số chỉ có đúng hai ước là 1 và chính nó. Số 2 chẵn nhưng vẫn là số nguyên tố.', 'Each number has exactly two divisors, 1 and itself. 2 is even but still prime.', true)
          ],
          'Số nguyên tố lớn hơn 1 và chỉ có hai ước là 1 và chính nó. 27 = 3 · 9 và 39 = 3 · 13 là hợp số, còn 1 không thuộc loại nào.',
          'A prime is greater than 1 and has only two divisors, 1 and itself. 27 = 3 · 9 and 39 = 3 · 13 are composite, and 1 is neither.'),
        q('m6-pr-def-de2', 'find-error', 'm6-pr-def', PR,
          'Nam nói: “Lấy một số nguyên tố p cộng thêm 1 thì luôn được hợp số.” Chọn p nào để thấy Nam nói chưa đúng?',
          'Nam says, “A prime number p plus 1 is always a composite number.” Which p shows that Nam is not right?',
          [
            o('p = 2', 'p = 2', '2 là số nguyên tố, mà 2 + 1 = 3 cũng là số nguyên tố, không phải hợp số.', '2 is prime, and 2 + 1 = 3 is also prime, not composite.', true),
            o('p = 1', 'p = 1', '1 + 1 đúng là số nguyên tố. Nhưng Nam nói về số nguyên tố p, mà số 1 thì sao?', '1 + 1 is indeed prime. But Nam talks about a prime number p. Is 1 prime?'), // lỗi: coi 1 là số nguyên tố
            o('p = 4', 'p = 4', '4 + 1 = 5 là số nguyên tố, nhưng 4 có thêm một ước ngoài 1 và 4. Nam chỉ nói về p là số nguyên tố.', '4 + 1 = 5 is prime, but 4 has a divisor besides 1 and 4. Nam only talks about prime p.'), // lỗi: không kiểm tra p có là số nguyên tố
            o('p = 7', 'p = 7', '7 + 1 = 8 là hợp số, nên ví dụ này lại hợp với lời Nam. Con tìm số nào cho kết quả khác.', '7 + 1 = 8 is composite, so this example agrees with Nam. Look for one that gives something different.') // lỗi: chọn ví dụ ủng hộ thay cho phản ví dụ
          ],
          'Muốn bác bỏ một câu nói “luôn luôn”, chỉ cần một ví dụ thoả mãn điều kiện mà kết quả lại khác. Số 2 là số nguyên tố chẵn duy nhất nên hay tạo ra ngoại lệ.',
          'To show that an “always” claim is false, one example that fits the condition but gives a different result is enough. 2 is the only even prime, so it often makes the exception.'),
        q('m6-pr-factor-de1', 'connect', 'm6-pr-factor', PR,
          'Hình là sơ đồ cột phân tích 140 ra thừa số nguyên tố. Viết gọn kết quả thế nào?',
          'The picture shows the column method for the prime factorisation of 140. How is the result written in short form?',
          [
            o('140 = 2 · 5 · 7', '140 = 2 · 5 · 7', 'Tích này mới bằng 70. Con đếm lại xem số 2 xuất hiện bao nhiêu lần ở cột bên phải.', 'This product is only 70. Count how many times 2 appears in the right-hand column.'), // lỗi: bỏ sót một thừa số 2
            o('140 = 4 · 5 · 7', '140 = 4 · 5 · 7', 'Tích thì đúng, nhưng số 4 còn tách được nữa. Mọi thừa số đều phải là số nguyên tố.', 'The product is correct, but 4 can still be split. Every factor must be prime.'), // lỗi: còn thừa số là hợp số
            o('140 = 2² · 5 · 7', '140 = 2² · 5 · 7', 'Cột bên phải có hai số 2, một số 5 và một số 7.', 'The right-hand column has two 2s, one 5 and one 7.', true),
            o('140 = 2 · 70 · 1', '140 = 2 · 70 · 1', 'Cách này lấy số ở cột bên trái. Các thừa số nguyên tố nằm ở cột bên phải.', 'This takes numbers from the left-hand column. The prime factors are in the right-hand column.') // lỗi: đọc nhầm cột bên trái
          ],
          'Các thừa số nguyên tố nằm ở cột bên phải. Thừa số nào lặp lại thì gộp thành luỹ thừa.',
          'The prime factors are in the right-hand column. A factor that repeats is written as a power.', FIG['m6-pr-factor-de1']),
        q('m6-pr-factor-de2', 'explain', 'm6-pr-factor', PR,
          'Cho a = 2² · 3 · 11. Không cần tính a, con hãy cho biết số nào **không** là ước của a.',
          'Let a = 2² · 3 · 11. Without working out a, which number is **not** a divisor of a?',
          [
            o('12', '12', '12 = 2² · 3, các thừa số này đều có đủ trong a. Vậy 12 là ước của a.', '12 = 2² · 3, and a has all these factors. So 12 is a divisor of a.'), // lỗi: không tách 12 ra thừa số nguyên tố
            o('8', '8', '8 = 2³ cần ba thừa số 2, mà a chỉ có hai thừa số 2.', '8 = 2³ needs three factors of 2, but a has only two.', true),
            o('22', '22', '22 = 2 · 11, a có cả hai thừa số này. Ước không cần dùng hết các thừa số của a.', '22 = 2 · 11, and a has both. A divisor does not have to use all the factors of a.'), // lỗi: nghĩ ước phải dùng đủ thừa số 3
            o('33', '33', '33 = 3 · 11, a có cả hai thừa số này. Ước lẻ của một số chẵn vẫn là ước.', '33 = 3 · 11, and a has both. An odd divisor of an even number is still a divisor.') // lỗi: nghĩ số chẵn không có ước lẻ
          ],
          'Tách từng số ra thừa số nguyên tố rồi so với a. Số nào cần nhiều thừa số hơn a đang có thì không là ước của a.',
          'Split each number into primes and compare with a. A number that needs more of some prime than a has is not a divisor of a.'),
        q('m6-pr-apply-de1', 'what-if', 'm6-pr-apply', PR,
          'Lan có 41 ô bìa vuông bằng nhau, muốn ghép kín hết thành hình chữ nhật có nhiều hàng, mỗi hàng nhiều hơn 1 ô. Lan cần xin thêm ít nhất bao nhiêu ô?',
          'Lan has 41 equal square cards and wants to use them all to make a solid rectangle with several rows and more than 1 card in each row. At least how many more cards does she need?',
          [
            o('Không cần thêm', 'None at all', 'Với 41 ô, con thử xếp 2 hàng, 3 hàng, 5 hàng xem có vừa hết không. Số ước của 41 cho biết điều đó.', 'With 41 cards, try 2, 3 or 5 rows and see whether they come out even. The divisors of 41 tell you.'), // lỗi: coi 41 là hợp số
            o('4 ô', '4 cards', 'Thêm từng ấy thì được 45 ô, xếp được 5 hàng. Nhưng có số nhỏ hơn 45 vẫn xếp được không?', 'That gives 45 cards, which make 5 rows. But is there a number below 45 that also works?'), // lỗi: chỉ nghĩ tới số chia hết cho 5
            o('9 ô', '9 cards', 'Thêm từng ấy thì được 50 ô, tròn chục nên dễ xếp. Đề hỏi ít nhất, con thử các số gần 41 hơn.', 'That gives 50 cards, a round number that works. The question asks for the fewest, so try numbers closer to 41.'), // lỗi: chỉ nghĩ tới số tròn chục
            o('1 ô', '1 card', '41 là số nguyên tố nên không ghép được. 42 = 6 · 7 là hợp số, chỉ cần thêm 1 ô.', '41 is prime, so it cannot be done. 42 = 6 · 7 is composite, so 1 more card is enough.', true)
          ],
          'Ghép được hình chữ nhật nhiều hàng khi số ô là hợp số. 41 là số nguyên tố, còn 42 là hợp số.',
          'A rectangle with several rows is possible when the number of cards is composite. 41 is prime, but 42 is composite.'),
        q('m6-pr-apply-de2', 'real-world', 'm6-pr-apply', PR,
          'Mã của ổ khoá gồm ba số nguyên tố khác nhau viết tăng dần, tích của chúng là 130. Mã đó là gì?',
          'A lock code is made of three different prime numbers in increasing order. Their product is 130. What is the code?',
          [
            o('2; 5; 13', '2; 5; 13', '130 = 2 · 5 · 13, cả ba số đều là số nguyên tố.', '130 = 2 · 5 · 13, and all three numbers are prime.', true),
            o('1; 10; 13', '1; 10; 13', 'Tích đúng là 130, nhưng 1 không là số nguyên tố và 10 còn tách được nữa.', 'The product is 130, but 1 is not prime and 10 can still be split.'), // lỗi: coi 1 và 10 là số nguyên tố
            o('1; 2; 65', '1; 2; 65', 'Tích đúng là 130. Con xét số 65, tận cùng là 5 thì có thêm ước nào?', 'The product is 130. Look at 65: it ends in 5, so which other divisor does it have?'), // lỗi: dừng khi chưa tách hết 65
            o('2; 5; 11', '2; 5; 11', 'Ba số này đều là số nguyên tố. Con nhân lại xem tích có đúng bằng 130 không.', 'All three numbers are prime. Multiply them to see whether the product is really 130.') // lỗi: không thử lại tích
          ],
          'Phân tích 130 ra thừa số nguyên tố: 130 = 2 · 65 = 2 · 5 · 13. Mỗi số chỉ có một cách phân tích nên mã chỉ có một.',
          'Factorise 130 into primes: 130 = 2 · 65 = 2 · 5 · 13. There is only one prime factorisation, so there is only one code.', FIG['m6-pr-apply-de2']),
        q('m6-gl-gcd-de1', 'connect', 'm6-gl-gcd', GL,
          'Hình ghi tất cả các ước của 28 và của 42. Tập hợp các ước chung của 28 và 42 là gì?',
          'The picture lists all the divisors of 28 and of 42. What is the set of common divisors of 28 and 42?',
          [
            o('{14}', '{14}', '14 là ước chung lớn nhất, chỉ là một phần tử. Đề hỏi cả tập hợp các ước chung.', '14 is the greatest common divisor, just one element. The question asks for the whole set of common divisors.'), // lỗi: lẫn ước chung với ƯCLN
            o('{2; 7; 14}', '{2; 7; 14}', 'Con soát lại từ đầu mỗi hàng. Số nào là ước của mọi số tự nhiên khác 0?', 'Check again from the start of each row. Which number is a divisor of every natural number except 0?'), // lỗi: quên số 1
            o('{1; 2; 7; 14}', '{1; 2; 7; 14}', 'Bốn số này có mặt ở cả hai hàng.', 'These four numbers appear in both rows.', true),
            o('{1; 2; 3; 7; 14}', '{1; 2; 3; 7; 14}', 'Con tìm số 3 ở hàng trên. Ước chung phải có mặt ở cả hai hàng.', 'Look for 3 in the top row. A common divisor must appear in both rows.') // lỗi: lấy cả ước riêng của 42
          ],
          'Ước chung là số có mặt trong cả hai danh sách. Số lớn nhất trong các ước chung là ƯCLN(28, 42) = 14.',
          'A common divisor appears in both lists. The largest of them is GCD(28, 42) = 14.', FIG['m6-gl-gcd-de1']),
        q('m6-gl-gcd-de2', 'compute', 'm6-gl-gcd', GL,
          'Biết a = 2³ · 3 · 7 và b = 2² · 3² · 5. ƯCLN(a, b) bằng bao nhiêu?',
          'Given a = 2³ · 3 · 7 and b = 2² · 3² · 5, what is GCD(a, b)?',
          [
            o('2 · 3 = 6', '2 · 3 = 6', 'Hai thừa số chung thì đúng. Con xem lại số mũ, cả a và b đều có ít nhất bao nhiêu thừa số 2?', 'The two common factors are right. Check the exponents: how many 2s do both a and b have at least?'), // lỗi: lấy mỗi thừa số chung một lần
            o('2² · 3 = 12', '2² · 3 = 12', 'Thừa số chung là 2 và 3. Số mũ nhỏ nhất của 2 là 2, của 3 là 1.', 'The common factors are 2 and 3. The smallest exponent of 2 is 2, and of 3 is 1.', true),
            o('2³ · 3² = 72', '2³ · 3² = 72', 'Cách này lấy số mũ lớn nhất, giống khi tìm BCNN. Số b có đủ ba thừa số 2 không?', 'This takes the largest exponents, as for the LCM. Does b have three factors of 2?'), // lỗi: lấy số mũ lớn nhất
            o('5 · 7 = 35', '5 · 7 = 35', 'Số 7 chỉ có trong a, số 5 chỉ có trong b. ƯCLN chỉ dùng thừa số có ở cả hai số.', '7 is only in a and 5 is only in b. The GCD uses only factors found in both numbers.') // lỗi: lấy thừa số riêng
          ],
          'ƯCLN lấy các thừa số chung, mỗi thừa số với số mũ nhỏ nhất.',
          'For the GCD, take the common factors, each with its smallest exponent.'),
        q('m6-gl-lcm-de1', 'compute', 'm6-gl-lcm', GL,
          'BCNN(14, 21) bằng bao nhiêu?',
          'What is LCM(14, 21)?',
          [
            o('7', '7', 'Đây là ƯCLN của 14 và 21. Bội chung khác 0 thì không nhỏ hơn số nào trong hai số.', 'This is the GCD of 14 and 21. A common multiple other than 0 is never smaller than either number.'), // lỗi: lẫn BCNN với ƯCLN
            o('84', '84', 'Đây là một bội chung, nhưng còn bội chung khác 0 nhỏ hơn. Con viết lần lượt các bội của 21.', 'This is a common multiple, but there is a smaller one that is not 0. Write out the multiples of 21 in order.'), // lỗi: dừng ở bội chung chưa nhỏ nhất
            o('294', '294', 'Cách này nhân luôn 14 với 21. Hai số còn có ước chung 7 nên có bội chung nhỏ hơn tích.', 'This just multiplies 14 by 21. They share the divisor 7, so there is a common multiple below the product.'), // lỗi: lấy tích hai số
            o('42', '42', '14 = 2 · 7 và 21 = 3 · 7 nên BCNN là 2 · 3 · 7 = 42.', '14 = 2 · 7 and 21 = 3 · 7, so the LCM is 2 · 3 · 7 = 42.', true)
          ],
          'BCNN lấy các thừa số chung và riêng, mỗi thừa số với số mũ lớn nhất. Thử lại: 42 = 14 · 3 = 21 · 2.',
          'For the LCM, take the common and the other factors, each with its largest exponent. Check: 42 = 14 · 3 = 21 · 2.'),
        q('m6-gl-lcm-de2', 'real-world', 'm6-gl-lcm', GL,
          'Hai bánh răng 16 răng và 24 răng khớp nhau, hai chấm đỏ đang ở cạnh nhau. Bánh **nhỏ** quay ít nhất bao nhiêu vòng thì hai chấm đỏ lại ở cạnh nhau như lúc đầu?',
          'Two gears with 16 and 24 teeth mesh, and their red dots are now side by side. What is the least number of full turns the **small** gear makes before the dots are side by side again like this?',
          [
            o('3 vòng', '3 turns', 'BCNN(16, 24) = 48. Bánh nhỏ đi hết 48 răng thì quay 48 : 16 = 3 vòng.', 'LCM(16, 24) = 48. Moving 48 teeth takes the small gear 48 : 16 = 3 turns.', true),
            o('2 vòng', '2 turns', 'Đây là số vòng của bánh lớn. Bánh nhỏ có ít răng hơn nên quay nhiều vòng hơn.', 'This is the number of turns of the large gear. The small one has fewer teeth, so it turns more.'), // lỗi: tính cho bánh lớn
            o('24 vòng', '24 turns', 'Cách này dùng tích 16 · 24 làm bội chung. Con tìm bội chung nhỏ nhất của hai số răng.', 'This uses the product 16 · 24 as the common multiple. Find the least common multiple of the two numbers of teeth.'), // lỗi: dùng tích thay cho BCNN
            o('48 vòng', '48 turns', '48 là số răng đã đi qua, chưa phải số vòng. Mỗi vòng của bánh nhỏ đi qua bao nhiêu răng?', '48 is the number of teeth that have passed, not turns. How many teeth pass in one turn of the small gear?') // lỗi: trả lời số răng
          ],
          'Hai chấm trở lại cạnh nhau khi số răng đã đi qua là bội chung của 16 và 24. Ít nhất là 48 răng, lúc đó bánh nhỏ quay 3 vòng, bánh lớn quay 2 vòng.',
          'The dots meet again when the number of teeth passed is a common multiple of 16 and 24. The least is 48 teeth: 3 turns of the small gear and 2 of the large one.', FIG['m6-gl-lcm-de2']),
        q('m6-gl-apply-de1', 'find-error', 'm6-gl-apply', GL,
          'Có 45 quả cam và 75 quả quýt, chia hết vào nhiều đĩa nhất, đĩa nào cũng có số cam như nhau và số quýt như nhau. Minh tính BCNN(45, 75) = 225 rồi trả lời 225 đĩa. Nhận xét nào đúng?',
          'Share 45 oranges and 75 tangerines among as many plates as possible, every plate with the same number of oranges and the same number of tangerines. Minh finds LCM(45, 75) = 225 and answers 225 plates. Which comment is right?',
          [
            o('Minh đúng, vì 225 chia hết cho 45 và 75', 'Minh is right: 225 is divisible by 45 and 75', '225 đúng là bội chung. Nhưng chỉ có 45 quả cam thì làm sao đủ cho 225 đĩa?', '225 is indeed a common multiple. But how could 45 oranges be enough for 225 plates?'), // lỗi: nhầm vai trò của ước và bội
            o('Minh sai, phải lấy tổng 45 + 75 = 120 đĩa', 'Minh is wrong: it should be 45 + 75 = 120 plates', 'Lấy 120 đĩa thì mỗi đĩa chỉ có một quả, đĩa có cam, đĩa có quýt. Đề cần các đĩa giống nhau.', 'With 120 plates each holds one fruit, some an orange and some a tangerine. The plates must be alike.'), // lỗi: cộng hai số
            o('Minh sai, số đĩa phải là ước của 45 và 75', 'Minh is wrong: it must be a divisor of 45 and 75', 'Chia hết 45 quả và 75 quả vào các đĩa thì số đĩa là ước chung. Nhiều nhất là ƯCLN(45, 75) = 15 đĩa.', 'To share out 45 and 75 exactly, the number of plates is a common divisor. The most is GCD(45, 75) = 15 plates.', true),
            o('Minh sai, số đĩa phải bằng tích 45 · 75', 'Minh is wrong: it must be the product 45 · 75', 'Tích này còn lớn hơn cả 225. Con so số đĩa với số quả cam đang có.', 'This product is even larger than 225. Compare the number of plates with the number of oranges.') // lỗi: nghĩ BCNN phải bằng tích
          ],
          'Tự hỏi trước khi tính: đáp số là ước hay là bội? Chia ra đều thì tìm ước. Mỗi đĩa có 45 : 15 = 3 quả cam và 75 : 15 = 5 quả quýt.',
          'Ask before you calculate: is the answer a divisor or a multiple? Sharing out equally means a divisor. Each plate gets 45 : 15 = 3 oranges and 75 : 15 = 5 tangerines.'),
        q('m6-gl-apply-de2', 'real-world', 'm6-gl-apply', GL,
          'Học sinh khối 6 xếp hàng 12 hay hàng 16 đều vừa đủ. Biết khối có từ 120 đến 160 bạn. Khối 6 có bao nhiêu bạn?',
          'The Grade 6 pupils of a school can line up exactly in rows of 12 or in rows of 16. There are between 120 and 160 of them. How many are there?',
          [
            o('48 bạn', '48 pupils', 'Đây là BCNN(12, 16). Nhưng đề cho biết khối có từ 120 bạn, con xét các bội tiếp theo.', 'This is LCM(12, 16). But there are at least 120 pupils, so look at the next multiples.'), // lỗi: dừng ở BCNN
            o('144 bạn', '144 pupils', 'BCNN(12, 16) = 48. Các bội của 48 là 0; 48; 96; 144; 192; … chỉ có 144 nằm trong khoảng đã cho.', 'LCM(12, 16) = 48. Its multiples are 0; 48; 96; 144; 192; … and only 144 is in the given range.', true),
            o('132 bạn', '132 pupils', 'Số này xếp hàng 12 thì vừa đủ. Con thử chia nó cho 16.', 'This works for rows of 12. Now try dividing it by 16.'), // lỗi: chỉ xét chia hết cho 12
            o('192 bạn', '192 pupils', 'Đây là tích 12 · 16, đúng là bội chung nhưng vượt quá 160. Con tìm bội chung nhỏ hơn.', 'This is the product 12 · 16. It is a common multiple but more than 160, so look for a smaller one.') // lỗi: lấy tích hai số
          ],
          'Số bạn là bội chung của 12 và 16, tức là bội của BCNN(12, 16) = 48. Sau đó mới dùng điều kiện từ 120 đến 160 để chọn.',
          'The number is a common multiple of 12 and 16, that is, a multiple of LCM(12, 16) = 48. Then use the range 120 to 160 to choose.')
      ] },
    { id: 'toan6-so-nguyen', title: { vi: 'Toán 6 kì 1 · Số nguyên và các phép tính', en: 'Maths 6 term 1 · Integers and operations' }, goal: GOAL,
      reviews: [IN, IO],
      levels: [
        lv('m6-in-order', 'So sánh số nguyên', 'Comparing integers'),
        lv('m6-in-ops', 'Cộng, trừ số nguyên', 'Adding and subtracting integers'),
        lv('m6-in-apply', 'Dùng số nguyên cho độ cao, điểm số', 'Integers for heights and scores'),
        lv('m6-io-brackets', 'Bỏ dấu ngoặc đúng quy tắc', 'Removing brackets correctly'),
        lv('m6-io-multiply', 'Xét dấu khi nhân số nguyên', 'Signs when multiplying integers'),
        lv('m6-io-divisors', 'Tìm ước và bội của số nguyên', 'Divisors and multiples of integers')],
      questions: [
        q('m6-in-order-de1', 'connect', 'm6-in-order', IN,
          'Trên trục số ở hình, mỗi vạch cách nhau 1 đơn vị. Điểm nào biểu diễn số lớn hơn −5 nhưng nhỏ hơn −2?',
          'On the number line shown, the marks are 1 unit apart. Which point stands for a number greater than −5 but less than −2?',
          [
            o('Điểm P', 'Point P', 'P biểu diễn số −4, và −5 < −4 < −2.', 'P stands for −4, and −5 < −4 < −2.', true),
            o('Điểm Q', 'Point Q', 'Q biểu diễn −6. Con tìm vạch −5 rồi xem Q nằm bên trái hay bên phải vạch đó.', 'Q stands for −6. Find the mark for −5 and see whether Q is to its left or right.'), // lỗi: coi −6 lớn hơn −5 vì 6 > 5
            o('Điểm R', 'Point R', 'R nằm bên phải số 0 nên biểu diễn số dương. Số dương lớn hơn mọi số âm.', 'R is to the right of 0, so it stands for a positive number. Positive numbers are greater than all negative ones.'), // lỗi: bỏ qua dấu âm
            o('Điểm S', 'Point S', 'S biểu diễn −1, lớn hơn −5 rồi. Con so tiếp −1 với −2.', 'S stands for −1, which is greater than −5. Now compare −1 with −2.') // lỗi: coi −1 nhỏ hơn −2 vì 1 < 2
          ],
          'Trên trục số, số nằm bên trái nhỏ hơn số nằm bên phải. Điểm cần tìm phải nằm giữa vạch −5 và vạch −2.',
          'On a number line, a number to the left is smaller. The point must lie between the marks for −5 and −2.', FIG['m6-in-order-de1']),
        q('m6-in-order-de2', 'real-world', 'm6-in-order', IN,
          'Bảng ghi nhiệt độ bốn phòng của một kho lạnh (giả sử). Xếp các phòng từ lạnh nhất đến ấm nhất thì được thứ tự nào?',
          'The table gives the temperatures of four rooms in a cold store (made-up numbers). What is the order from the coldest room to the warmest?',
          [
            o('D, B, A, C', 'D, B, A, C', 'Thứ tự này so 0; 3; 7; 12, tức là đã bỏ dấu âm. Phòng có nhiệt độ dưới 0 °C lạnh hơn phòng 0 °C.', 'This compares 0; 3; 7; 12, dropping the minus signs. A room below 0 °C is colder than a room at 0 °C.'), // lỗi: bỏ dấu âm khi so sánh
            o('A, C, D, B', 'A, C, D, B', 'Hai phòng dưới 0 °C đứng trước là đúng. Con so lại −7 và −12, phòng nào lạnh hơn?', 'Putting the two rooms below 0 °C first is right. Compare −7 and −12 again: which is colder?'), // lỗi: coi −7 < −12 vì 7 < 12
            o('C, A, D, B', 'C, A, D, B', '−12 < −7 < 0 < 3, nên phòng C lạnh nhất và phòng B ấm nhất.', '−12 < −7 < 0 < 3, so room C is the coldest and room B the warmest.', true),
            o('B, D, A, C', 'B, D, A, C', 'Thứ tự này đi từ ấm nhất đến lạnh nhất. Đề hỏi chiều ngược lại.', 'This runs from the warmest to the coldest. The question asks for the opposite direction.') // lỗi: xếp ngược chiều
          ],
          'Trong hai số âm, số nào xa 0 hơn thì nhỏ hơn, tức là lạnh hơn. Số 0 lớn hơn mọi số âm và nhỏ hơn mọi số dương.',
          'Of two negative numbers, the one farther from 0 is smaller, that is, colder. 0 is greater than every negative number and less than every positive one.', FIG['m6-in-order-de2']),
        q('m6-in-ops-de1', 'compute', 'm6-in-ops', IN,
          'Tính (−23) + 8.',
          'Work out (−23) + 8.',
          [
            o('15', '15', 'Hiệu 23 − 8 lấy đúng rồi. Từ −23 đi sang phải 8 bước thì đã qua số 0 chưa?', 'The difference 23 − 8 is right. Going 8 steps right from −23, do you pass 0?'), // lỗi: quên đặt dấu của số có phần lớn hơn
            o('−31', '−31', 'Cách này cộng hai phần số tự nhiên như với hai số cùng dấu. Ở đây hai số khác dấu.', 'This adds the two number parts, as for numbers with the same sign. Here the signs are different.'), // lỗi: dùng quy tắc cộng cùng dấu
            o('31', '31', 'Cách này bỏ mất dấu âm của 23. Con đặt −23 lên trục số rồi đi sang phải 8 bước.', 'This drops the minus sign of 23. Put −23 on the number line and go 8 steps right.'), // lỗi: bỏ dấu âm
            o('−15', '−15', 'Hai số khác dấu: 23 − 8 = 15, phần 23 lớn hơn nên lấy dấu âm.', 'The signs differ: 23 − 8 = 15, and 23 is the larger part, so the sign is negative.', true)
          ],
          'Cộng hai số nguyên khác dấu: lấy phần số tự nhiên lớn trừ phần nhỏ, rồi đặt dấu của số có phần lớn hơn.',
          'To add integers with different signs, subtract the smaller number part from the larger and use the sign of the one with the larger part.'),
        q('m6-in-ops-de2', 'compute', 'm6-in-ops', IN,
          'Tính hợp lí (−46) + 29 − (−46).',
          'Find a quick way to work out (−46) + 29 − (−46).',
          [
            o('−63', '−63', 'Cách này cộng hai số đầu rồi trừ tiếp 46. Trừ đi −46 là cộng với số đối của nó.', 'This adds the first two numbers and then subtracts 46. Subtracting −46 means adding its opposite.'), // lỗi: coi −(−46) là −46
            o('29', '29', '(−46) + 29 + 46 = [(−46) + 46] + 29 = 0 + 29 = 29.', '(−46) + 29 + 46 = [(−46) + 46] + 29 = 0 + 29 = 29.', true),
            o('121', '121', 'Cách này coi cả hai số −46 đều thành 46. Chỉ số đứng sau dấu trừ mới đổi thành số đối.', 'This turns both −46s into 46. Only the number after the minus sign becomes its opposite.'), // lỗi: đổi dấu cả hai số −46
            o('−29', '−29', 'Hai số 46 và −46 triệt tiêu nhau là đúng. Con xem lại dấu của số còn lại trong đề.', 'It is right that 46 and −46 cancel. Check the sign of the remaining number in the question.') // lỗi: đặt nhầm dấu cho số còn lại
          ],
          'Đổi phép trừ thành cộng số đối trước, rồi nhóm hai số đối nhau vì tổng của chúng bằng 0.',
          'First change the subtraction into adding the opposite, then group the two opposites because their sum is 0.'),
        q('m6-in-apply-de1', 'real-world', 'm6-in-apply', IN,
          'Một con chim bay ở độ cao 12 m, ngay phía dưới là con cá ở độ cao −7 m so với mặt biển. Chim ở cao hơn cá bao nhiêu mét?',
          'A bird flies at a height of 12 m. Directly below it is a fish at a height of −7 m, measured from sea level. How many metres higher is the bird than the fish?',
          [
            o('19 m', '19 m', '12 − (−7) = 12 + 7 = 19. Từ cá lên mặt biển 7 m, từ mặt biển lên chim 12 m.', '12 − (−7) = 12 + 7 = 19. It is 7 m from the fish up to the sea surface and 12 m from there to the bird.', true),
            o('5 m', '5 m', 'Cách này lấy 12 − 7, như thể cá cũng ở phía trên mặt biển. Con xem lại vị trí của cá trong hình.', 'This does 12 − 7, as if the fish were above the sea too. Check where the fish is in the picture.'), // lỗi: bỏ dấu âm của −7
            o('−19 m', '−19 m', 'Cách này lấy độ cao của cá trừ độ cao của chim. Đề hỏi chim cao hơn, nên lấy chim trừ cá.', 'This takes the fish’s height minus the bird’s. The question asks how much higher the bird is, so do bird minus fish.'), // lỗi: trừ ngược thứ tự
            o('12 m', '12 m', 'Đây mới là khoảng cách từ chim xuống mặt biển. Còn một đoạn nữa mới tới con cá.', 'This is only the distance from the bird down to the sea. There is still a part to go to reach the fish.') // lỗi: chỉ tính tới mặt biển
          ],
          'Lấy độ cao của vật ở trên trừ độ cao của vật ở dưới. Trừ một số âm là cộng với số đối của nó.',
          'Subtract the lower height from the higher one. Subtracting a negative number means adding its opposite.', FIG['m6-in-apply-de1']),
        q('m6-in-apply-de2', 'real-world', 'm6-in-apply', IN,
          'Bảng ghi điểm của đội Sao Mai trong một trò chơi. Sau cả bốn vòng, đội được tổng cộng −5 điểm. Vòng 4 đội được bao nhiêu điểm?',
          'The table shows the scores of the Morning Star team in a game. After all four rounds the team’s total is −5 points. What did it score in round 4?',
          [
            o('2 điểm', '2 points', 'Phần số tự nhiên thì đúng. Sau ba vòng đội có −3 điểm, muốn xuống −5 thì vòng 4 phải thêm hay bớt?', 'The number part is right. After three rounds the team has −3; to get down to −5, must round 4 add or take away?'), // lỗi: nhầm chiều thay đổi
            o('−8 điểm', '−8 points', 'Cách này lấy −5 cộng với −3. Con thử lại, −3 cộng thêm −8 có ra −5 không?', 'This adds −5 and −3. Check it: does −3 plus −8 give −5?'), // lỗi: cộng tổng ba vòng thay vì trừ
            o('−5 điểm', '−5 points', 'Số −5 là tổng của cả bốn vòng. Con tính tổng ba vòng đầu trước đã.', '−5 is the total of all four rounds. First work out the total of the first three.'), // lỗi: lấy luôn tổng làm điểm vòng 4
            o('−2 điểm', '−2 points', 'Ba vòng đầu: 8 + (−15) + 4 = −3. Vòng 4: −5 − (−3) = −5 + 3 = −2.', 'First three rounds: 8 + (−15) + 4 = −3. Round 4: −5 − (−3) = −5 + 3 = −2.', true)
          ],
          'Lấy tổng bốn vòng trừ tổng ba vòng đầu. Thử lại: 8 + (−15) + 4 + (−2) = −5.',
          'Take the total of four rounds minus the total of the first three. Check: 8 + (−15) + 4 + (−2) = −5.', FIG['m6-in-apply-de2']),
        q('m6-io-brackets-de1', 'connect', 'm6-io-brackets', IO,
          'Bỏ dấu ngoặc trong biểu thức 31 − (−12 + 19) thì được gì?',
          'Remove the brackets in 31 − (−12 + 19). What do you get?',
          [
            o('31 − 12 + 19', '31 − 12 + 19', 'Cách này giữ nguyên dấu trong ngoặc. Trước ngoặc là dấu (−) thì phải làm gì với các dấu bên trong?', 'This keeps the signs inside. When there is a (−) before the brackets, what happens to the signs inside?'), // lỗi: giữ nguyên dấu trong ngoặc
            o('31 + 12 + 19', '31 + 12 + 19', 'Số hạng đầu đã đổi dấu. Con xem số hạng còn lại, nó cũng nằm trong ngoặc.', 'The first term has changed sign. Look at the other term: it is inside the brackets too.'), // lỗi: chỉ đổi dấu số hạng đầu
            o('31 + 12 − 19', '31 + 12 − 19', 'Trước ngoặc là dấu (−) nên −12 đổi thành + 12 và + 19 đổi thành − 19.', 'There is a (−) before the brackets, so −12 becomes + 12 and + 19 becomes − 19.', true),
            o('31 − 12 − 19', '31 − 12 − 19', 'Số 19 đổi dấu là đúng. Còn −12 ở trong ngoặc, đổi dấu rồi thì thành gì?', 'Changing the sign of 19 is right. But inside the brackets there is −12: what does it become?') // lỗi: không đổi dấu số hạng đầu
          ],
          'Bỏ ngoặc có dấu (−) đằng trước thì đổi dấu mọi số hạng trong ngoặc. Thử lại: 31 − 7 = 24 và 31 + 12 − 19 = 24.',
          'Removing brackets with a (−) in front changes the sign of every term inside. Check: 31 − 7 = 24 and 31 + 12 − 19 = 24.'),
        q('m6-io-brackets-de2', 'compute', 'm6-io-brackets', IO,
          'Bỏ ngoặc rồi tính hợp lí (274 − 65) − (274 + 35).',
          'Remove the brackets, then find a quick way to work out (274 − 65) − (274 + 35).',
          [
            o('−100', '−100', '274 − 65 − 274 − 35 = (274 − 274) − (65 + 35) = 0 − 100 = −100.', '274 − 65 − 274 − 35 = (274 − 274) − (65 + 35) = 0 − 100 = −100.', true),
            o('−30', '−30', 'Cách này tính −65 + 35, tức là số 35 chưa đổi dấu. Con xem dấu đứng trước ngoặc thứ hai.', 'This works out −65 + 35, so 35 has not changed sign. Look at the sign before the second bracket.'), // lỗi: không đổi dấu số 35
            o('100', '100', 'Phần số tự nhiên đúng rồi. Số bị trừ nhỏ hơn số trừ thì hiệu mang dấu gì?', 'The number part is right. When you take away more than you have, what sign does the result get?'), // lỗi: bỏ dấu âm của kết quả
            o('30', '30', 'Cách này lấy 65 − 35 rồi bỏ qua dấu. Con viết lại biểu thức sau khi bỏ ngoặc, giữ đủ dấu từng số.', 'This does 65 − 35 and ignores the signs. Rewrite the expression without brackets, keeping every sign.') // lỗi: lấy hiệu 65 − 35
          ],
          'Trước ngoặc thứ hai là dấu (−) nên cả 274 và 35 đều đổi dấu. Hai số 274 và −274 triệt tiêu nhau, chỉ còn −65 − 35.',
          'There is a (−) before the second bracket, so both 274 and 35 change sign. 274 and −274 cancel, leaving −65 − 35.'),
        q('m6-io-multiply-de1', 'explain', 'm6-io-multiply', IO,
          'Không cần tính ra kết quả, tích nào là số dương?',
          'Without working out the result, which product is positive?',
          [
            o('(−7) · (−3) · (−5)', '(−7) · (−3) · (−5)', 'Hai thừa số đầu cho số dương. Con nhân tiếp với thừa số thứ ba rồi xét dấu.', 'The first two factors give a positive number. Now multiply by the third and check the sign.'), // lỗi: coi nhiều số âm nhân nhau thì luôn dương
            o('(−9) · 4 · (−2)', '(−9) · 4 · (−2)', 'Có đúng hai thừa số âm, hai dấu âm cho tích dương, nhân thêm 4 vẫn dương.', 'There are exactly two negative factors. They give a positive product, and multiplying by 4 keeps it positive.', true),
            o('8 · (−6) · 5', '8 · (−6) · 5', 'Có nhiều thừa số dương hơn, nhưng một thừa số âm vẫn làm tích đổi dấu.', 'There are more positive factors, but one negative factor still changes the sign.'), // lỗi: lấy dấu theo số đông
            o('(−2) · 0 · (−11)', '(−2) · 0 · (−11)', 'Có hai thừa số âm thật, nhưng còn thừa số 0. Nhân với 0 thì được bao nhiêu?', 'There are two negative factors, but there is also a 0. What do you get when you multiply by 0?') // lỗi: bỏ qua thừa số 0
          ],
          'Nếu không có thừa số 0, con đếm số thừa số âm: số chẵn thì tích dương, số lẻ thì tích âm.',
          'If no factor is 0, count the negative factors: an even number gives a positive product, an odd number a negative one.'),
        q('m6-io-multiply-de2', 'real-world', 'm6-io-multiply', IO,
          'Mực nước trong bể hạ đều 4 cm mỗi phút. So với bây giờ, mực nước 5 phút **trước** thế nào?',
          'The water level in a tank falls steadily by 4 cm each minute. Compared with now, what was the level 5 minutes **ago**?',
          [
            o('Thấp hơn 20 cm', '20 cm lower', 'Đây là mực nước sau 5 phút nữa. Nước đang hạ dần, vậy lúc trước nhiều nước hơn hay ít nước hơn?', 'This is the level 5 minutes from now. The water is going down, so was there more or less water before?'), // lỗi: tính cho 5 phút sau
            o('Thấp hơn 9 cm', '9 cm lower', 'Cách này cộng 5 với 4. Mỗi phút hạ 4 cm thì 5 phút là 5 lần 4 cm, con xét thêm chiều thời gian.', 'This adds 5 and 4. At 4 cm per minute, 5 minutes is 5 times 4 cm. Think about the direction of time too.'), // lỗi: cộng thay cho nhân, nhầm chiều
            o('Cao hơn 9 cm', '9 cm higher', 'Đúng là lúc trước nước cao hơn. Nhưng cách này cộng 5 với 4, trong khi mỗi phút đều hạ 4 cm.', 'The level was indeed higher before. But this adds 5 and 4, while the level drops 4 cm every single minute.'), // lỗi: cộng thay cho nhân
            o('Cao hơn 20 cm', '20 cm higher', 'Mỗi phút thay đổi −4 cm, 5 phút trước ứng với −5, nên (−5) · (−4) = 20.', 'Each minute the change is −4 cm, and 5 minutes ago is −5, so (−5) · (−4) = 20.', true)
          ],
          'Tích của hai số âm là số dương. Nước đang hạ mà nhìn ngược về trước thì mực nước cao hơn.',
          'The product of two negative numbers is positive. If the water is falling and you look back in time, the level was higher.'),
        q('m6-io-divisors-de1', 'connect', 'm6-io-divisors', IO,
          'Số nào là bội của −8?',
          'Which number is a multiple of −8?',
          [
            o('−4', '−4', '−8 chia hết cho −4, nên −4 là ước của −8. Đề hỏi bội, tức là số chia hết cho −8.', '−8 is divisible by −4, so −4 is a divisor of −8. The question asks for a multiple, a number divisible by −8.'), // lỗi: lẫn ước với bội
            o('−18', '−18', 'Chữ số tận cùng là 8 không cho biết số đó chia hết cho −8. Con thử nhân −8 với 2 và với 3.', 'Ending in 8 does not make a number divisible by −8. Try multiplying −8 by 2 and by 3.'), // lỗi: chỉ nhìn chữ số tận cùng
            o('−24', '−24', '−24 = (−8) · 3 nên −24 chia hết cho −8.', '−24 = (−8) · 3, so −24 is divisible by −8.', true),
            o('−12', '−12', 'Số này chia hết cho 4 và cho −4, nhưng chia cho −8 thì không hết. Con tìm số bằng −8 nhân một số nguyên.', 'This is divisible by 4 and by −4, but not by −8. Find a number equal to −8 times an integer.') // lỗi: chỉ xét chia hết cho 4
          ],
          'a là bội của −8 khi a = (−8) · q với q là số nguyên. Các bội của −8 là 0; 8; −8; 16; −16; 24; …',
          'a is a multiple of −8 when a = (−8) · q for some integer q. The multiples of −8 are 0; 8; −8; 16; −16; 24; …'),
        q('m6-io-divisors-de2', 'explain', 'm6-io-divisors', IO,
          'Cộng tất cả các ước nguyên của −15 lại thì được bao nhiêu?',
          'Add up all the integer divisors of −15. What is the total?',
          [
            o('24', '24', 'Đây là tổng 1 + 3 + 5 + 15, mới có các ước dương. Trong ℤ còn thiếu những ước nào?', 'This is 1 + 3 + 5 + 15, only the positive divisors. Which divisors in ℤ are missing?'), // lỗi: chỉ lấy ước dương
            o('0', '0', 'Các ước là 1; 3; 5; 15 và −1; −3; −5; −15. Chúng đi theo từng cặp số đối nên tổng bằng 0.', 'The divisors are 1; 3; 5; 15 and −1; −3; −5; −15. They come in pairs of opposites, so the total is 0.', true),
            o('−24', '−24', 'Cách này chỉ lấy các ước âm. −15 cũng chia hết cho các số dương, chẳng hạn 3.', 'This takes only the negative divisors. −15 is also divisible by positive numbers, for example 3.'), // lỗi: nghĩ số âm chỉ có ước âm
            o('8', '8', 'Đây có thể là số lượng các ước, hoặc là tổng 3 + 5. Con viết đủ các ước rồi cộng lại.', 'This may be how many divisors there are, or just 3 + 5. List all the divisors and add them.') // lỗi: đếm số ước thay cho tính tổng
          ],
          'Nếu b là ước của một số thì −b cũng là ước của số đó. Mỗi cặp số đối có tổng bằng 0.',
          'If b is a divisor of a number, so is −b. Each pair of opposites adds up to 0.')
      ] },
    { id: 'toan6-hinh-phang-doi-xung', title: { vi: 'Toán 6 kì 1 · Hình phẳng và tính đối xứng', en: 'Maths 6 term 1 · Plane shapes and symmetry' }, goal: GOAL,
      reviews: [SH, SY],
      levels: [
        lv('m6-sh-kinds', 'Nhận biết hình theo cạnh, góc, đường chéo', 'Shapes by sides, angles and diagonals'),
        lv('m6-sh-measure', 'Tính diện tích các hình phẳng', 'Finding areas of plane shapes'),
        lv('m6-sy-axis', 'Tìm trục đối xứng', 'Finding axes of symmetry'),
        lv('m6-sy-center', 'Tìm tâm đối xứng', 'Finding centres of symmetry'),
        lv('m6-sy-apply', 'Dùng đối xứng vào cắt giấy, hoa văn', 'Symmetry in paper cutting and patterns')],
      questions: [
        q('m6-sh-kinds-de1', 'connect', 'm6-sh-kinds', SH,
          'Trong bốn hình dưới đây, hình nào là hình thoi nhưng **không** phải hình vuông?',
          'Of the four shapes below, which one is a rhombus but **not** a square?',
          [
            o('Hình A', 'Shape A', 'Hình này có bốn cạnh bằng nhau, nhưng các góc cũng vuông. Con nghiêng đầu nhìn lại xem.', 'This shape has four equal sides, but its angles are right angles too. Tilt your head and look again.'), // lỗi: nhận hình theo tư thế đặt nghiêng
            o('Hình B', 'Shape B', 'Hình này có các cạnh đối song song, nhưng hai cạnh kề dài ngắn khác nhau.', 'In this shape opposite sides are parallel, but two neighbouring sides have different lengths.'), // lỗi: lẫn hình bình hành với hình thoi
            o('Hình C', 'Shape C', 'Bốn cạnh bằng nhau, các góc không vuông.', 'All four sides are equal and the angles are not right angles.', true),
            o('Hình D', 'Shape D', 'Hình này có bốn góc vuông. Con so chiều dài với chiều rộng, bốn cạnh có bằng nhau không?', 'This shape has four right angles. Compare its length and width: are all four sides equal?') // lỗi: lẫn hình chữ nhật với hình thoi
          ],
          'Hình thoi có bốn cạnh bằng nhau, dù đặt nằm hay đặt đứng. Nếu thêm góc vuông thì hình đó là hình vuông.',
          'A rhombus has four equal sides, however it is turned. If it also has right angles, it is a square.', FIG['m6-sh-kinds-de1']),
        q('m6-sh-kinds-de2', 'find-error', 'm6-sh-kinds', SH,
          'Vy đo một hình có bốn cạnh, thấy hai đường chéo dài bằng nhau. Vy kết luận đó là hình chữ nhật. Nhận xét nào đúng?',
          'Vy measures a four-sided shape and finds that its two diagonals are equal in length. She concludes that it is a rectangle. Which comment is right?',
          [
            o('Vy đúng, vì chỉ hình chữ nhật mới có điều đó', 'Vy is right: only rectangles have this', 'Con nhớ lại các hình đã học. Còn hình nào khác cũng có hai đường chéo bằng nhau?', 'Think back to the shapes you know. Which other shape also has two equal diagonals?'), // lỗi: coi tính chất chung là của riêng hình chữ nhật
            o('Chưa chắc, đó có thể là hình thang cân', 'Not certain: it may be an isosceles trapezoid', 'Hình thang cân cũng có hai đường chéo bằng nhau, nên chỉ biết vậy thì chưa đủ.', 'An isosceles trapezoid also has equal diagonals, so this fact alone is not enough.', true),
            o('Vy sai, đó chắc chắn là hình thoi', 'Vy is wrong: it must be a rhombus', 'Ở hình thoi, hai đường chéo vuông góc với nhau, còn độ dài thì có thể khác nhau.', 'In a rhombus the diagonals are at right angles, but their lengths may differ.'), // lỗi: lẫn đường chéo bằng nhau với vuông góc
            o('Vy sai, đường chéo hình chữ nhật không bằng nhau', 'Vy is wrong: a rectangle’s diagonals are not equal', 'Con lấy thước đo hai đường chéo của một tờ giấy hình chữ nhật rồi so lại.', 'Measure the two diagonals of a rectangular sheet of paper and compare them.') // lỗi: nhớ sai tính chất hình chữ nhật
          ],
          'Hình chữ nhật có hai đường chéo bằng nhau, hình thang cân cũng vậy. Muốn kết luận là hình chữ nhật thì cần xét thêm các góc.',
          'A rectangle has equal diagonals, and so does an isosceles trapezoid. To conclude that it is a rectangle, the angles must be checked too.'),
        q('m6-sh-measure-de1', 'explain', 'm6-sh-measure', SH,
          'Hình thang ở hình đã biết ba cạnh. Muốn dùng công thức tính diện tích hình thang, con còn thiếu số đo nào?',
          'Three sides of the trapezoid shown are known. Which measurement is still missing for the area formula of a trapezoid?',
          [
            o('Chiều cao', 'The height', 'Diện tích hình thang là (a + b) · h : 2. Đã có hai đáy, còn thiếu chiều cao h.', 'The area of a trapezoid is (a + b) · h : 2. Both bases are given; the height h is missing.', true),
            o('Cạnh bên còn lại', 'The other slanted side', 'Biết thêm cạnh này thì tính được chu vi. Công thức diện tích dùng những số đo nào?', 'With this side you could find the perimeter. Which measures does the area formula use?'), // lỗi: lẫn dữ kiện của chu vi và diện tích
            o('Chu vi', 'The perimeter', 'Chu vi là độ dài đi quanh hình. Con viết công thức diện tích ra rồi xem còn thiếu chữ nào.', 'The perimeter is the distance around the shape. Write the area formula and see which letter is missing.'), // lỗi: nghĩ diện tích tính từ chu vi
            o('Không cần gì nữa', 'Nothing more', 'Cách này lấy (9 + 5) · 4 : 2, nhưng cạnh 4 cm nằm nghiêng. Nó có vuông góc với hai đáy không?', 'This would use (9 + 5) · 4 : 2, but the 4 cm side is slanted. Is it at right angles to the bases?') // lỗi: coi cạnh bên là chiều cao
          ],
          'Chiều cao phải vuông góc với hai đáy. Cạnh bên nằm nghiêng nên dài hơn chiều cao, không dùng thay được.',
          'The height must be at right angles to the bases. A slanted side is longer than the height, so it cannot replace it.', FIG['m6-sh-measure-de1']),
        q('m6-sh-measure-de2', 'real-world', 'm6-sh-measure', SH,
          'Sân hình chữ nhật có bồn hoa hình thoi ở giữa, số đo như hình. Phần sân còn lại được lát gạch. Diện tích phần lát gạch là bao nhiêu?',
          'A rectangular yard has a rhombus-shaped flower bed in the middle, with the measurements shown. The rest of the yard is tiled. What is the tiled area?',
          [
            o('72 m²', '72 m²', 'Cách này trừ đi 6 · 4, là diện tích hình chữ nhật bao quanh bồn hoa. Hình thoi chiếm bao nhiêu phần của nó?', 'This subtracts 6 · 4, the area of the rectangle around the flower bed. What part of it does the rhombus fill?'), // lỗi: quên chia 2 khi tính hình thoi
            o('12 m²', '12 m²', 'Đây là diện tích bồn hoa. Đề hỏi phần sân nằm ngoài bồn hoa.', 'This is the area of the flower bed. The question asks for the part of the yard outside it.'), // lỗi: dừng ở diện tích hình thoi
            o('108 m²', '108 m²', 'Cách này cộng bồn hoa vào sân. Bồn hoa nằm trong sân, nên phần lát gạch phải nhỏ hơn cả sân.', 'This adds the flower bed to the yard. The bed is inside the yard, so the tiled part must be smaller than the yard.'), // lỗi: cộng thay cho trừ
            o('84 m²', '84 m²', 'Sân rộng 12 · 8 = 96 m². Bồn hoa rộng 6 · 4 : 2 = 12 m². Phần lát gạch là 96 − 12 = 84 m².', 'The yard is 12 · 8 = 96 m². The bed is 6 · 4 : 2 = 12 m². The tiled part is 96 − 12 = 84 m².', true)
          ],
          'Tính cả sân rồi bớt đi phần bồn hoa. Diện tích hình thoi bằng nửa tích hai đường chéo.',
          'Find the whole yard, then take away the flower bed. The area of a rhombus is half the product of its diagonals.', FIG['m6-sh-measure-de2']),
        q('m6-sy-axis-de1', 'connect', 'm6-sy-axis', SY,
          'Mỗi hình có một đường nét đứt. Ở hình nào, đường nét đứt là trục đối xứng của hình?',
          'Each shape has a dashed line. In which shape is the dashed line an axis of symmetry?',
          [
            o('Hình A', 'Shape A', 'Đường chéo chia hình chữ nhật thành hai nửa bằng nhau, nhưng gấp theo đường đó thì hai góc thò ra ngoài.', 'The diagonal cuts the rectangle into equal halves, but if you fold along it, two corners stick out.'), // lỗi: coi hai nửa bằng nhau là đủ
            o('Hình B', 'Shape B', 'Con tưởng tượng gấp hình bình hành theo đường này. Hai phần có cùng nghiêng về một phía không?', 'Imagine folding the parallelogram along this line. Do both parts lean the same way?'), // lỗi: coi đường qua trung điểm hai cạnh luôn là trục
            o('Hình C', 'Shape C', 'Đường này đi qua trung điểm hai cạnh đối của hình thoi. Trục của hình thoi là những đường nào?', 'This line joins the midpoints of two opposite sides of the rhombus. Which lines are the axes of a rhombus?'), // lỗi: lẫn trục hình thoi với trục hình chữ nhật
            o('Hình D', 'Shape D', 'Gấp hình thang cân theo đường qua trung điểm hai đáy thì hai cạnh bên chồng khít lên nhau.', 'Fold the isosceles trapezoid along the line through the midpoints of its bases, and the slanted sides fit exactly.', true)
          ],
          'Chia thành hai nửa bằng nhau chưa đủ. Gấp theo đường đó, hai nửa phải chồng khít lên nhau.',
          'Cutting into two equal halves is not enough. When folded along the line, the halves must fit exactly on each other.', FIG['m6-sy-axis-de1']),
        q('m6-sy-axis-de2', 'what-if', 'm6-sy-axis', SY,
          'Cần tô thêm ít nhất bao nhiêu ô để đường thẳng d thành trục đối xứng của hình tô màu? Không được xoá ô đã tô.',
          'At least how many more squares must be coloured so that line d becomes an axis of symmetry of the pattern? Coloured squares cannot be erased.',
          [
            o('1 ô', '1 square', 'Cách này chỉ so số ô tô màu ở hai bên. Số ô bằng nhau chưa đủ, vị trí cũng phải khớp khi gấp.', 'This only compares how many squares are coloured on each side. Equal numbers are not enough: positions must match when folded.'), // lỗi: chỉ so số ô ở hai bên
            o('2 ô', '2 squares', 'Từng ấy ô mới đủ cho các ô ở bên trái d. Con soi ngược lại từ các ô ở bên phải nữa.', 'That covers only the squares on the left of d. Check the squares on the right as well.'), // lỗi: chỉ soi từ trái sang phải
            o('3 ô', '3 squares', 'Có 2 ô bên trái và 1 ô bên phải chưa có ô đối xứng, nên cần tô thêm 2 + 1 = 3 ô.', '2 squares on the left and 1 on the right have no mirror partner yet, so 2 + 1 = 3 more are needed.', true),
            o('7 ô', '7 squares', 'Đây là số ô đang được tô. Có những ô đã khớp với nhau qua d rồi, không cần tô thêm cho chúng.', 'This is how many squares are coloured now. Some of them already match across d and need nothing more.') // lỗi: tính cả những ô đã khớp
          ],
          'Với từng ô đã tô, con đếm số ô tới d rồi đếm bằng ấy ô sang bên kia. Ô nào ở đó còn trống thì tô thêm.',
          'For each coloured square, count its distance to d and count the same on the other side. If that square is empty, colour it.', FIG['m6-sy-axis-de2']),
        q('m6-sy-center-de1', 'connect', 'm6-sy-center', SY,
          'Hình vuông có tâm đối xứng O. Quay hình nửa vòng quanh O thì điểm K tới vị trí của điểm nào?',
          'The square has centre of symmetry O. After a half-turn about O, point K lands on which point?',
          [
            o('Điểm M', 'Point M', 'M là ảnh của K khi gấp theo đường thẳng đứng qua O. Đề yêu cầu quay nửa vòng, không phải gấp.', 'M is where K goes when you fold along the vertical line through O. The question asks for a half-turn, not a fold.'), // lỗi: gấp theo trục đứng thay cho quay
            o('Điểm N', 'Point N', 'O là trung điểm của đoạn thẳng nối K với N, nên quay nửa vòng thì K tới N.', 'O is the midpoint of the segment from K to N, so a half-turn takes K to N.', true),
            o('Điểm P', 'Point P', 'P là ảnh của K khi gấp theo đường nằm ngang qua O. Con nối K với O rồi kéo dài thêm một đoạn bằng thế.', 'P is where K goes when you fold along the horizontal line through O. Join K to O and go on for the same distance.'), // lỗi: gấp theo trục ngang thay cho quay
            o('Điểm Q', 'Point Q', 'Tới Q thì hình mới quay một phần tư vòng. Nửa vòng thì phải quay tiếp thêm bằng ấy nữa.', 'Reaching Q takes only a quarter-turn. A half-turn needs that much again.') // lỗi: quay một phần tư vòng
          ],
          'Quay nửa vòng quanh O đưa mỗi điểm sang phía đối diện, sao cho O nằm chính giữa hai vị trí.',
          'A half-turn about O takes each point to the opposite side, with O exactly midway between the two positions.', FIG['m6-sy-center-de1']),
        q('m6-sy-center-de2', 'real-world', 'm6-sy-center', SY,
          'Bốn số được viết bằng nét thẳng kiểu đồng hồ điện tử như hình. Quay cả số nửa vòng thì số nào nhìn vẫn y như cũ?',
          'Four numbers are written in the straight-line style of a digital clock, as shown. Which one looks exactly the same after a half-turn of the whole number?',
          [
            o('906', '906', 'Quay nửa vòng, 9 thành 6, 6 thành 9, số 0 giữ nguyên, và hai chữ số ngoài đổi chỗ cho nhau.', 'After a half-turn, 9 becomes 6, 6 becomes 9, 0 stays the same, and the two outer digits swap places.', true),
            o('303', '303', 'Gấp theo đường nằm ngang ở giữa thì số này khít. Nhưng khi quay nửa vòng, nét của số 3 hở về phía nào?', 'This one fits when folded along the middle horizontal line. But after a half-turn, which way does the 3 open?'), // lỗi: thử gấp thay cho quay
            o('606', '606', 'Số này đọc xuôi hay ngược đều giống nhau. Con thử quay riêng một chữ số 6 xem thành số mấy.', 'This number reads the same forwards and backwards. Turn a single 6 half way round and see what it becomes.'), // lỗi: coi số đọc ngược như cũ là có tâm đối xứng
            o('969', '969', 'Khi quay nửa vòng, chữ số 9 biến thành 6. Con viết lại cả số sau khi quay rồi so sánh.', 'In a half-turn a 9 becomes a 6. Write the whole number after turning and compare.') // lỗi: quay từng chữ số mà không so lại cả số
          ],
          'Quay nửa vòng thì từng chữ số bị quay và thứ tự các chữ số cũng đảo ngược. Phải xét cả hai việc cùng lúc.',
          'A half-turn turns each digit and also reverses their order. Both effects must be checked together.', FIG['m6-sy-center-de2']),
        q('m6-sy-apply-de1', 'real-world', 'm6-sy-apply', SY,
          'Con gấp đôi tờ giấy rồi cắt một mảnh sát nếp gấp như hình. Mở ra được một hình thang cân. Đáy lớn, đáy nhỏ và chiều cao dài bao nhiêu?',
          'You fold a sheet of paper in half and cut out a piece along the fold, as shown. It opens into an isosceles trapezoid. How long are the longer base, the shorter base and the height?',
          [
            o('7 cm; 4 cm; 6 cm', '7 cm; 4 cm; 6 cm', 'Đây là số đo của mảnh còn gấp. Mở tờ giấy ra thì phần bên kia nếp gấp hiện thêm.', 'These are the measurements while folded. When you open the paper, the part on the other side of the fold appears.'), // lỗi: quên nửa bên kia nếp gấp
            o('14 cm; 8 cm; 6 cm', '14 cm; 8 cm; 6 cm', 'Hai đáy đi ngang qua nếp gấp nên dài gấp đôi. Chiều cao nằm dọc nếp gấp nên giữ nguyên.', 'The bases cross the fold, so they double. The height runs along the fold, so it stays the same.', true),
            o('14 cm; 8 cm; 12 cm', '14 cm; 8 cm; 12 cm', 'Hai đáy thì đúng. Cạnh 6 cm nằm ngay trên nếp gấp, mở giấy ra có dài thêm không?', 'The bases are right. The 6 cm edge lies on the fold: does it get longer when you open the paper?'), // lỗi: nhân đôi cả chiều cao
            o('7 cm; 4 cm; 12 cm', '7 cm; 4 cm; 12 cm', 'Cách này nhân đôi theo chiều dọc nếp gấp. Tờ giấy mở sang ngang, vậy số đo nào dài thêm?', 'This doubles along the fold. The paper opens sideways, so which measurements get longer?') // lỗi: nhân đôi nhầm chiều
          ],
          'Nếp gấp là trục đối xứng. Đoạn vuông góc với trục có thêm phần bằng nó ở bên kia, còn đoạn nằm trên trục thì không đổi.',
          'The fold is the axis of symmetry. A segment at right angles to the axis gets an equal part on the other side, while a segment on the axis does not change.', FIG['m6-sy-apply-de1']),
        q('m6-sy-apply-de2', 'explain', 'm6-sy-apply', SY,
          'Chong chóng ở hình có bốn cánh giống hệt nhau, cùng nghiêng một chiều. Hình chong chóng có tính đối xứng nào?',
          'The pinwheel in the picture has four identical blades, all leaning the same way. What symmetry does it have?',
          [
            o('Có trục đối xứng, không có tâm', 'It has axes, but no centre', 'Con thử gấp theo đường thẳng đứng qua giữa. Cánh bên trái và cánh bên phải có nghiêng khớp nhau không?', 'Try folding along the vertical line through the middle. Do the left and right blades lean to match?'), // lỗi: chọn ngược trục và tâm
            o('Có cả trục và tâm đối xứng', 'It has both axes and a centre', 'Tâm thì đúng là có. Muốn có trục thì gấp lại phải khít, mà các cánh đều nghiêng cùng một chiều.', 'It does have a centre. For an axis the halves must match when folded, but all the blades lean the same way.'), // lỗi: coi bốn cánh bằng nhau là có trục
            o('Không có trục, không có tâm', 'It has no axis and no centre', 'Không có trục là đúng. Con thử quay nửa vòng, mỗi cánh tới chỗ của cánh nào?', 'It is right that there is no axis. Try a half-turn: which blade’s place does each blade take?'), // lỗi: không gấp được thì coi như không đối xứng
            o('Có tâm đối xứng, không có trục', 'It has a centre, but no axis', 'Quay nửa vòng, mỗi cánh nằm khít lên cánh đối diện. Gấp đường nào thì các cánh cũng nghiêng ngược nhau.', 'After a half-turn each blade fits onto the opposite one. Along any fold the blades lean opposite ways.', true)
          ],
          'Tìm trục thì gấp, tìm tâm thì quay nửa vòng. Một hình có thể có tâm mà không có trục.',
          'Fold to look for an axis; make a half-turn to look for a centre. A shape can have a centre without any axis.', FIG['m6-sy-apply-de2'])
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6HocKi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
