/* Luyện bổ sung Sinh học 7: 24 kĩ năng chưa có câu luyện riêng, mỗi kĩ năng 2 câu (thông hiểu, vận dụng), chia 5 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong bài nêu ở `review`; số tự đặt ghi “số giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/khoahoc4-on-tap.js. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh7-bo-sung.test.js.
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
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8', WATER = '#bae6fd', BLUE = '#0369a1';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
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
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : tx(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c, ex) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 4, ex) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 4);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ nằm giữa. */
  function cell(x, y, w, h, vi, en, fill) { return box(x, y, w, h, fill || '#ffffff', INK, 10, ' data-mid="cell"') + sw(x + w / 2, y + h / 2 + 7, vi, en); }

  /** Đồ thị đoạn thẳng: khung cao 160 cho ymax, vạch chia mỗi step. */
  function chart(xs, ys, ymax, step, yT, xT, vi, en) {
    var X = function (i) { return 95 + i * 265 / (xs.length - 1); }, Y = function (v) { return 222 - v * 160 / ymax; }, s = '', v;
    for (v = 0; v <= ymax; v += step) s += ln(72, Y(v), 384, Y(v), v ? '#cbd5e1' : INK, v ? 1.5 : 2) + tx(62, Y(v) + 7, String(v), 'end');
    s += ln(72, 54, 72, 222) + sw(16, 34, yT[0], yT[1], 'start') + sw(228, 278, xT[0], xT[1]);
    s += path('M' + ys.map(function (y, i) { return r1(X(i)) + ' ' + r1(Y(y)); }).join(' L'), 'none', BLUE, 3);
    ys.forEach(function (y, i) { s += dot(X(i), Y(y), 5, BLUE, BLUE, ' data-v="' + i + '"') + tx(X(i), 248, xs[i]); });
    return fig(292, s, vi, en);
  }
  function grid(edges, heads, rows, vi, en) { return fig((rows.length + 1) * 42 + 28, table(edges, heads, rows), vi, en); }

  var FIG = {
    inOut: grid([14, 196, 291, 386], [['Chất', 'Substance'], ['Vào', 'In'], ['Ra', 'Out']],
      [['Carbon dioxide', '×', '–'], ['Oxygen', '–', '×'], [['Nước', 'Water'], '×', '×'], [['Thức ăn', 'Food'], '–', '–']],
      'Bảng đánh dấu × cho chất chủ yếu đi vào hoặc đi ra. Carbon dioxide vào, oxygen ra, nước vừa vào vừa ra, thức ăn không có dấu nào.',
      'Table with × for substances that mainly go in or out. Carbon dioxide in, oxygen out, water both, food neither.'),
    energy: fig(170, sw(200, 34, 'Hoá năng 120 kcal', 'Chemical energy 120 kcal') + box(38, 48, 324, 32, '#fde68a', INK, 0, ' data-bar="all"') + box(38, 90, 81, 32, '#bbf7d0', INK, 0, ' data-bar="move"') + box(119, 90, 243, 32, '#fecaca', INK, 0, ' data-bar="heat"')
      + sw(78, 150, 'Cơ năng 30', 'Motion 30') + sw(250, 150, 'Nhiệt năng ?', 'Heat ?'),
      'Thanh hoá năng 120 kcal được chia thành hai phần: cơ năng 30 kcal và nhiệt năng chưa biết.', 'A bar of 120 kcal of chemical energy is split into 30 kcal of motion energy and an unknown amount of heat.'),
    co2: chart(['6', '8', '10', '12', '14'], [40, 35, 15, 10, 10], 40, 10, ['Lượng CO₂', 'Amount of CO₂'], ['Giờ trong ngày', 'Hour of the day'],
      'Đồ thị lượng carbon dioxide trong hộp lúc 6, 8, 10, 12 và 14 giờ, lần lượt là 40, 35, 15, 10 và 10.', 'Graph of carbon dioxide in the box at hours 6, 8, 10, 12 and 14: 40, 35, 15, 10 and 10.'),
    leaves: (function () {
      var s = '', x = 40, u = 18;
      [[2, 7], [3, 5], [4, 4], [1, 10]].forEach(function (d, k) {
        var w = d[0] * u, h = d[1] * u, y = 206 - h, i;
        s += box(x, y, w, h, '#86efac', '#166534', 0, ' data-leaf="' + (k + 1) + '"');
        for (i = 1; i < d[0]; i++) s += ln(x + i * u, y, x + i * u, y + h, '#166534', 1);
        for (i = 1; i < d[1]; i++) s += ln(x, y + i * u, x + w, y + i * u, '#166534', 1);
        s += tx(x + w / 2, 236, String(k + 1)); x += w + 46;
      });
      return fig(252, s, 'Bốn mảnh giấy hình chữ nhật kẻ ô vuông: mảnh 1 có 2 cột 7 hàng, mảnh 2 có 3 cột 5 hàng, mảnh 3 có 4 cột 4 hàng, mảnh 4 có 1 cột 10 hàng.', 'Four rectangular paper pieces ruled in squares: piece 1 has 2 columns and 7 rows, piece 2 has 3 by 5, piece 3 has 4 by 4, piece 4 has 1 by 10.');
    })(),
    pots: grid([14, 84, 184, 294, 386], [['Chậu', 'Pot'], ['Sáng', 'Light'], ['Nhiệt độ', 'Temp.'], ['Nước', 'Water']],
      [['1', ['10 giờ', '10 h'], '18 °C', '200 mL'], ['2', ['10 giờ', '10 h'], '28 °C', '200 mL'], ['3', ['6 giờ', '6 h'], '28 °C', '200 mL'], ['4', ['10 giờ', '10 h'], '28 °C', '100 mL']],
      'Bảng bốn chậu rau. Chậu 1: 10 giờ sáng, 18 °C, 200 mL. Chậu 2: 10 giờ, 28 °C, 200 mL. Chậu 3: 6 giờ, 28 °C, 200 mL. Chậu 4: 10 giờ, 28 °C, 100 mL.', 'Four pots. Pot 1: 10 h of light, 18 °C, 200 mL. Pot 2: 10 h, 28 °C, 200 mL. Pot 3: 6 h, 28 °C, 200 mL. Pot 4: 10 h, 28 °C, 100 mL.'),
    limits: (function () {
      var s = '';
      [['Ánh sáng', 'Light', 12, '#fde68a'], ['CO₂', 'CO₂', 8, '#cbd5e1'], ['Nước', 'Water', 15, WATER]].forEach(function (b, i) {
        var y = 22 + i * 50; s += sw(118, y + 24, b[0], b[1], 'end') + box(130, y, b[2] * 13, 34, b[3], INK, 0, ' data-limit="' + b[2] + '"') + tx(142 + b[2] * 13, y + 24, b[2] + ' g', 'start');
      });
      return fig(178, s, 'Ba thanh ngang: ánh sáng đủ cho 12 g, carbon dioxide đủ cho 8 g, nước đủ cho 15 g glucose mỗi giờ.', 'Three bars: light is enough for 12 g, carbon dioxide for 8 g and water for 15 g of glucose per hour.');
    })(),
    jar: grid([60, 200, 340], [['Sau (giờ)', 'After (h)'], ['Oxygen (%)', 'Oxygen (%)']], [['0', '20'], ['2', '18'], ['4', '16'], ['6', '14']],
      'Bảng oxygen trong bình: lúc đầu 20%, sau 2 giờ 18%, sau 4 giờ 16%, sau 6 giờ 14%.', 'Oxygen in the jar: 20% at the start, 18% after 2 h, 16% after 4 h, 14% after 6 h.'),
    net: grid([40, 146, 253, 360], [['Lúc', 'Time'], ['Dùng', 'Used'], ['Thải', 'Released']], [[['6 giờ', '6:00'], '4', '4'], [['10 giờ', '10:00'], '20', '5'], [['13 giờ', '13:00'], '22', '9'], [['22 giờ', '22:00'], '0', '4']],
      'Bảng lượng carbon dioxide dùng để quang hợp và thải ra khi hô hấp. 6 giờ: 4 và 4. 10 giờ: 20 và 5. 13 giờ: 22 và 9. 22 giờ: 0 và 4.', 'Carbon dioxide used in photosynthesis and released in respiration. 6:00: 4 and 4. 10:00: 20 and 5. 13:00: 22 and 9. 22:00: 0 and 4.'),
    cabbage: grid([14, 138, 262, 386], [['Nhiệt độ', 'Temp.'], ['Còn lại', 'Mass left'], ['Rau', 'Cabbage']], [['−5 °C', '98%', ['nhũn', 'mushy']], ['1 °C', '96%', ['tươi', 'fresh']], ['12 °C', '85%', ['héo', 'wilted']], ['25 °C', '60%', ['thối', 'rotten']]],
      'Bảng bắp cải sau hai tuần. −5 °C: còn 98% khối lượng, rau nhũn. 1 °C: 96%, tươi. 12 °C: 85%, héo. 25 °C: 60%, thối.', 'Cabbage after two weeks. −5 °C: 98% of the mass left, mushy. 1 °C: 96%, fresh. 12 °C: 85%, wilted. 25 °C: 60%, rotten.'),
    water: grid([14, 156, 271, 386], [['Đường nước', 'Route'], ['Ra (mL)', 'Out (mL)'], ['Vào (mL)', 'In (mL)']],
      [[['Nước tiểu', 'Urine'], ['1 000', '1000'], '–'], [['Mồ hôi', 'Sweat'], '500', '–'], [['Hơi thở', 'Breath'], '300', '–'], [['Phân', 'Faeces'], '100', '–'], [['Thức ăn', 'Food'], '–', '700'], [['Nước uống', 'Drinks'], '–', '?']],
      'Bảng nước ra và vào. Ra: nước tiểu 1 000 mL, mồ hôi 500 mL, hơi thở 300 mL, phân 100 mL. Vào: thức ăn 700 mL, nước uống chưa biết.', 'Water out and in. Out: urine 1000 mL, sweat 500 mL, breath 300 mL, faeces 100 mL. In: food 700 mL, drinks unknown.'),
    foods: grid([14, 84, 180, 302, 386], [['Món', 'Food'], ['Đạm', 'Protein'], ['Bột đường', 'Carbs'], ['Béo', 'Fat']], [['1', '3', '78', '1'], ['2', '22', '0', '3'], ['3', '20', '0', '28'], ['4', '1', '5', '0']],
      'Bảng số gam đạm, bột đường, béo trong 100 g mỗi món. Món 1: 3, 78, 1. Món 2: 22, 0, 3. Món 3: 20, 0, 28. Món 4: 1, 5, 0.', 'Grams of protein, carbohydrate and fat in 100 g of each food. Food 1: 3, 78, 1. Food 2: 22, 0, 3. Food 3: 20, 0, 28. Food 4: 1, 5, 0.'),
    flows: fig(246, cell(16, 34, 84, 44, 'Củ', 'Tuber', '#fde68a') + cell(158, 34, 84, 44, 'Lá', 'Leaf', '#bbf7d0') + cell(300, 34, 84, 44, 'Quả', 'Fruit', '#fecaca') + cell(158, 182, 84, 44, 'Rễ', 'Root', '#e7d3b8')
      + arr(200, 178, 200, 84, SOFT, ' data-flow="1"') + arr(246, 56, 294, 56, SOFT, ' data-flow="2"') + arr(154, 56, 106, 56, SOFT, ' data-flow="3"') + arr(246, 194, 334, 84, SOFT, ' data-flow="4"')
      + tag(176, 132, '1') + tag(270, 30, '2') + tag(130, 30, '3') + tag(314, 150, '4'),
      'Sơ đồ bốn mũi tên: số 1 từ rễ tới lá, số 2 từ lá tới quả, số 3 từ lá tới củ, số 4 từ rễ tới quả.', 'Diagram with four arrows: 1 from root to leaf, 2 from leaf to fruit, 3 from leaf to tuber, 4 from root to fruit.'),
    pores: chart(['6', '9', '12', '15', '18'], [2, 8, 3, 7, 1], 8, 2, ['Độ mở khí khổng', 'Stoma opening'], ['Giờ trong ngày', 'Hour of the day'],
      'Đồ thị độ mở khí khổng lúc 6, 9, 12, 15 và 18 giờ, lần lượt là 2, 8, 3, 7 và 1.', 'Graph of stoma opening at hours 6, 9, 12, 15 and 18: 2, 8, 3, 7 and 1.'),
    sides: grid([50, 130, 240, 350], [['Lá', 'Leaf'], ['Mặt trên', 'Upper'], ['Mặt dưới', 'Lower']], [['P', '0', '150'], ['Q', '160', '0']],
      'Bảng số khí khổng trên mỗi milimét vuông. Lá P: mặt trên 0, mặt dưới 150. Lá Q: mặt trên 160, mặt dưới 0.', 'Stomata per square millimetre. Leaf P: upper 0, lower 150. Leaf Q: upper 160, lower 0.'),
    breath: fig(190, cell(14, 26, 104, 46, 'Tế bào', 'Cells') + cell(148, 26, 104, 46, 'Máu', 'Blood', '#fecaca') + cell(282, 26, 104, 46, '?', '?', '#fef08a') + cell(282, 118, 104, 46, 'Phế quản', 'Bronchi') + cell(148, 118, 104, 46, 'Khí quản', 'Trachea') + cell(14, 118, 104, 46, 'Mũi', 'Nose')
      + arr(121, 49, 145, 49) + arr(255, 49, 279, 49) + arr(334, 76, 334, 114) + arr(279, 141, 255, 141) + arr(145, 141, 121, 141),
      'Sơ đồ đường đi của carbon dioxide: tế bào, máu, ô có dấu hỏi, phế quản, khí quản, mũi.', 'Path of carbon dioxide: cells, blood, a box with a question mark, bronchi, trachea, nose.'),
    days: grid([50, 130, 240, 350], [['Ngày', 'Day'], ['Mồ hôi', 'Sweat'], ['Nước tiểu', 'Urine']], [[['Mát', 'Cool'], '300', ['1 300', '1300']], [['Nóng', 'Hot'], '900', '?']],
      'Bảng nước ra tính bằng mililít. Ngày mát: mồ hôi 300, nước tiểu 1 300. Ngày nóng: mồ hôi 900, nước tiểu chưa biết.', 'Water out in millilitres. Cool day: sweat 300, urine 1300. Hot day: sweat 900, urine unknown.'),
    moist: fig(258, box(150, 14, 100, 60, '#f5e6d3', INK) + box(150, 184, 100, 60, '#f5e6d3', INK) + box(268, 99, 118, 60, '#f5e6d3', INK) + box(14, 99, 118, 60, '#f5e6d3', INK) + dot(200, 129, 30, '#86efac', '#166534')
      + sw(200, 38, 'Bắc', 'North') + tx(200, 64, '10%') + sw(200, 208, 'Nam', 'South') + tx(200, 234, '12%') + sw(327, 123, 'Đông', 'East') + tx(327, 149, '35%') + sw(73, 123, 'Tây', 'West') + tx(73, 149, '11%'),
      'Hình nhìn từ trên xuống, cây ở giữa. Độ ẩm đất phía Bắc 10%, phía Nam 12%, phía Đông 35%, phía Tây 11%.', 'Top view with the plant in the middle. Soil moisture: north 10%, south 12%, east 35%, west 11%.'),
    birds: grid([60, 240, 340], [['Việc', 'Action'], ['Số con', 'Birds']], [[['Kêu đòi ăn', 'Call for food'], '20'], [['Rỉa lông', 'Preen'], '20'], [['Mở nắp hộp', 'Open a box'], '0'], [['Đập cánh', 'Flap wings'], '20']],
      'Bảng số con làm được trong 20 con: kêu đòi ăn 20, rỉa lông 20, mở nắp hộp 0, đập cánh 20.', 'Out of 20 birds: call for food 20, preen 20, open a box 0, flap wings 20.'),
    maze: chart(['1', '2', '3', '4', '5'], [60, 45, 30, 20, 15], 60, 20, ['Thời gian (giây)', 'Time (seconds)'], ['Lần chạy', 'Run'],
      'Đồ thị thời gian ra khỏi hộp qua năm lần chạy: 60, 45, 30, 20 và 15 giây.', 'Graph of the time to get out over five runs: 60, 45, 30, 20 and 15 seconds.'),
    cycle: (function () {
      var s = '', x = 33;
      [['Trứng', 'Egg', 5, '#fef08a'], ['Sâu', 'Larva', 20, '#bbf7d0'], ['Nhộng', 'Pupa', 12, '#e7d3b8']].forEach(function (b) { var w = b[2] * 9; s += box(x, 58, w, 44, b[3], INK, 0, ' data-stage="' + b[2] + '"') + sw(x + w / 2, 42, b[0], b[1]) + tx(x + w / 2, 87, String(b[2])); x += w; });
      return fig(148, s + sw(200, 130, 'Số ngày của mỗi giai đoạn', 'Days in each stage'), 'Thanh thời gian: trứng 5 ngày, sâu 20 ngày, nhộng 12 ngày.', 'Time bar: egg 5 days, larva 20 days, pupa 12 days.');
    })(),
    root: (function () {
      var bar = function (y, L, k) { var x = 60, s = ''; L.forEach(function (n) { s += box(x, y, n * 16, 26, '#fef3c7', '#92400e', 0, ' data-seg="' + k + '"') + tx(x + n * 8, y + 52, String(n)); x += n * 16; }); return dot(44, y + 13, 16, '#86efac', '#166534') + s; };
      return fig(236, sw(28, 34, 'Lúc đầu (mm)', 'At the start (mm)', 'start') + bar(46, [2, 2, 2, 2], 'a') + sw(28, 142, 'Sau 2 ngày (mm)', 'After 2 days (mm)', 'start') + bar(154, [2, 2, 3, 9], 'b'),
        'Rễ đậu nối với hạt ở bên trái, chia thành bốn khoảng. Lúc đầu mỗi khoảng dài 2 mm. Sau 2 ngày, tính từ hạt ra, các khoảng dài 2, 2, 3 và 9 mm.', 'A bean root joined to the seed on the left, marked in four parts. At first each part is 2 mm. After 2 days, going away from the seed, they are 2, 2, 3 and 9 mm.');
    })(),
    feed: chart(['0', '2', '4', '6'], [20, 30, 35, 25], 40, 10, ['Chiều cao (cm)', 'Height (cm)'], ['Phân bón (g)', 'Fertiliser (g)'],
      'Đồ thị chiều cao cây theo lượng phân bón: 0 g cao 20 cm, 2 g cao 30 cm, 4 g cao 35 cm, 6 g cao 25 cm.', 'Graph of plant height by fertiliser: 0 g gives 20 cm, 2 g gives 30 cm, 4 g gives 35 cm, 6 g gives 25 cm.'),
    clones: grid([50, 150, 250, 350], [['Cây', 'Plant'], ['Hoa', 'Flower'], ['Quả', 'Fruit']], [[['Mẹ', 'Parent'], ['trắng', 'white'], ['tròn', 'round']], ['1', ['trắng', 'white'], ['dài', 'long']], ['2', ['hồng', 'pink'], ['tròn', 'round']], ['3', ['trắng', 'white'], ['tròn', 'round']], ['4', ['hồng', 'pink'], ['dài', 'long']]],
      'Bảng màu hoa và dạng quả. Cây mẹ: hoa trắng, quả tròn. Cây 1: trắng, dài. Cây 2: hồng, tròn. Cây 3: trắng, tròn. Cây 4: hồng, dài.', 'Flower colour and fruit shape. Parent: white, round. Plant 1: white, long. Plant 2: pink, round. Plant 3: white, round. Plant 4: pink, long.'),
    flower: grid([50, 150, 250, 350], [['Hoa', 'Flower'], ['Nhị', 'Stamens'], ['Nhuỵ', 'Pistil']], [['1', ['có', 'yes'], ['không', 'no']], ['2', ['không', 'no'], ['có', 'yes']], ['3', ['có', 'yes'], ['có', 'yes']]],
      'Bảng bộ phận của ba bông hoa. Hoa 1: có nhị, không có nhuỵ. Hoa 2: không có nhị, có nhuỵ. Hoa 3: có cả nhị và nhuỵ.', 'Parts of three flowers. Flower 1: stamens, no pistil. Flower 2: no stamens, a pistil. Flower 3: both.'),
    pond: chart(['1', '2', '3', '4', '5'], [12, 14, 18, 22, 26], 30, 10, ['Nhiệt độ nước (°C)', 'Water temperature (°C)'], ['Tháng', 'Month'],
      'Đồ thị nhiệt độ nước ao từ tháng 1 đến tháng 5: 12, 14, 18, 22 và 26 độ C.', 'Graph of pond temperature from month 1 to month 5: 12, 14, 18, 22 and 26 °C.'),
    pulse: chart(['0', '2', '4', '6', '8', '10'], [80, 80, 140, 140, 100, 80], 160, 40, ['Nhịp tim mỗi phút', 'Heartbeats per minute'], ['Phút', 'Minute'],
      'Đồ thị nhịp tim lúc 0, 2, 4, 6, 8 và 10 phút: 80, 80, 140, 140, 100 và 80 nhịp mỗi phút.', 'Graph of heart rate at 0, 2, 4, 6, 8 and 10 minutes: 80, 80, 140, 140, 100 and 80 beats per minute.'),
    pump: grid([40, 130, 245, 360], [['Lúc', 'When'], ['Nhịp/phút', 'Beats/min'], ['mL/nhịp', 'mL/beat']], [[['Nghỉ', 'Rest'], '70', '60'], [['Chạy', 'Run'], '140', '90']],
      'Bảng hoạt động của tim. Lúc nghỉ: 70 nhịp mỗi phút, mỗi nhịp 60 mL. Lúc chạy: 140 nhịp mỗi phút, mỗi nhịp 90 mL.', 'How the heart works. At rest: 70 beats per minute, 60 mL per beat. Running: 140 beats per minute, 90 mL per beat.')
  };

  var MET = 'b7-metabolism', PHO = 'b7-photosynthesis', RES = 'b7-respiration', WAT = 'b7-water-nutrients', PLT = 'b7-plant-transport', ANI = 'b7-animal-exchange', RSP = 'b7-responses', GRO = 'b7-growth', REP = 'b7-reproduction', BOD = 'b7-whole-body';

  var SETS = [
    {
      id: 'sinh7-bs-quang-hop',
      title: { vi: 'Luyện bổ sung · Trao đổi chất và quang hợp', en: 'More practice · Metabolism and photosynthesis' },
      goal: GOAL,
      levels: [
        lv('b7-mt-exchange', 'Trao đổi chất', 'Exchanging matter'), lv('b7-mt-energy', 'Chuyển hoá năng lượng', 'Energy conversion'), lv('b7-ps-equation', 'Chất vào, chất ra khi quang hợp', 'What photosynthesis takes in and gives out'),
        lv('b7-ps-leaf', 'Lá và quang hợp', 'The leaf and photosynthesis'), lv('b7-ps-factors', 'Yếu tố ảnh hưởng quang hợp', 'Factors that affect photosynthesis')
      ],
      questions: [
        q('b7-mt-exchange-de1', 'explain', MET, 0, 'Bảng ghi những chất chủ yếu đi vào và đi ra của một sinh vật lúc trời nắng (dấu × là có). Đó có thể là sinh vật nào?', 'The table shows the main substances going into and out of a living thing in sunshine (× means yes). Which living thing could it be?', [
          o('Cây ngô ngoài ruộng', 'A maize plant in a field', 'Đúng rồi. Có nắng, cây lấy CO₂ và nước, thải oxygen.', 'Right. In sunshine a plant takes in CO₂ and water and gives out oxygen.'),
          o('Con thỏ trong chuồng', 'A rabbit in its hutch', 'Thỏ phải ăn. Con xem hàng thức ăn trong bảng.', 'A rabbit has to eat. Look at the food row.'),
          o('Con cá chép trong ao', 'A carp in a pond', 'Cá cần lấy khí nào qua mang? Con so khí ấy với bảng.', 'Which gas does a fish take in through its gills? Compare it with the table.'),
          o('Em bé đang ngủ trưa', 'A baby taking a nap', 'Người thở ra khí nào nhiều hơn khi hít vào? Con xem lại hai hàng chất khí.', 'Which gas do people breathe out more of? Look again at the two gas rows.')
        ], 'Có nắng, cây lấy carbon dioxide, thải oxygen và không ăn thức ăn. Cây hút nước qua rễ, thải hơi nước qua lá.', 'In sunshine a plant takes in carbon dioxide, gives out oxygen and eats no food. It takes in water through its roots and loses vapour through its leaves.', FIG.inOut),
        q('b7-mt-exchange-de2', 'find-error', MET, 1, 'Gấu ngủ đông nhiều tuần không ăn. Phong nói: “Không ăn thì gấu ngừng trao đổi chất.” Phong sai ở đâu?', 'A bear in winter sleep does not eat for weeks. Phong says, “With no food, the bear stops exchanging matter.” What is wrong?', [
          o('Gấu vẫn thở và dùng chất dự trữ trong người', 'The bear still breathes and uses the stores in its body', 'Đúng rồi. Chất dự trữ được dùng dần cùng với oxygen hít vào.', 'Right. The stores are used up slowly along with the oxygen it breathes in.'),
          o('Gấu vẫn ăn trong lúc ngủ mà Phong không biết', 'The bear still eats in its sleep and Phong does not know', 'Đề cho biết gấu không ăn. Con tìm thứ khác vẫn đi vào cơ thể gấu.', 'The question says the bear does not eat. Look for something else that still enters its body.'),
          o('Gấu ngừng thật, nhưng bộ lông dày giúp nó sống', 'It does stop, but its thick fur keeps the bear alive', 'Lông chỉ giữ ấm. Trao đổi chất dừng hẳn thì sinh vật nào cũng chết.', 'Fur only keeps it warm. Any living thing dies if exchange stops completely.'),
          o('Gấu chỉ thải chất ra chứ không lấy gì vào nữa', 'The bear only gives things out and takes nothing in', 'Mỗi lần hít thở, gấu lấy vào một chất khí. Con nghĩ xem đó là khí nào.', 'With every breath the bear takes in a gas. Think which one.')
        ], 'Khi ngủ đông, trao đổi chất chậm lại chứ không dừng. Gấu vẫn lấy oxygen, phân giải chất dự trữ và thải carbon dioxide.', 'In winter sleep the exchange slows but does not stop. The bear still takes in oxygen, breaks down its stores and gives out carbon dioxide.'),
        q('b7-mt-energy-de1', 'explain', MET, 2, 'Đom đóm phát sáng trong đêm nhờ năng lượng lấy từ thức ăn. Dạng năng lượng đã đổi thế nào?', 'Fireflies glow at night using energy from their food. How has the energy changed form?', [
          o('Từ hoá năng thành quang năng', 'From chemical energy to light energy', 'Đúng rồi. Thức ăn chứa hoá năng, còn ánh sáng là quang năng.', 'Right. Food holds chemical energy, and light is light energy.'),
          o('Từ quang năng thành hoá năng', 'From light energy to chemical energy', 'Chiều này là của lá cây khi quang hợp. Con xem năng lượng của đom đóm bắt đầu từ đâu.', 'That is the direction in a leaf during photosynthesis. Where does the firefly’s energy start?'),
          o('Từ nhiệt năng thành cơ năng', 'From heat energy to kinetic energy', 'Phát sáng không phải là chuyển động. Con tìm dạng năng lượng gắn với ánh sáng.', 'Glowing is not moving. Look for the energy form that goes with light.'),
          o('Từ cơ năng thành quang năng', 'From kinetic energy to light energy', 'Dạng cuối đúng rồi. Nhưng năng lượng trong thức ăn thuộc dạng nào?', 'The final form is right. But which form is the energy in food?')
        ], 'Thức ăn chứa hoá năng. Khi đom đóm phát sáng, một phần hoá năng ấy chuyển thành quang năng.', 'Food holds chemical energy. When the firefly glows, part of it turns into light energy.'),
        q('b7-mt-energy-de2', 'compute', MET, 3, 'Giả sử khi đạp xe, cơ thể dùng 120 kcal hoá năng, chỉ đổi thành cơ năng và nhiệt năng như hình. Bao nhiêu kcal đã thành nhiệt năng?', 'Suppose that while cycling a body uses 120 kcal of chemical energy, which turns only into kinetic energy and heat as shown. How many kcal become heat?', [
          o('90 kcal', '90 kcal', 'Đúng rồi. Hai phần gộp lại đúng bằng hoá năng ban đầu.', 'Right. The two parts together equal the chemical energy at the start.'),
          o('150 kcal', '150 kcal', 'Số này là tổng của hai số trên hình. Phần nhiệt không thể lớn hơn hoá năng ban đầu.', 'This adds the two numbers in the figure. The heat cannot be more than the energy at the start.'),
          o('30 kcal', '30 kcal', 'Số này là phần giúp xe chạy. Đề hỏi phần còn lại.', 'This is the part that moves the bike. The question asks for the rest.'),
          o('4 kcal', '4 kcal', 'Số này là thương của hai số. Hai phần gộp lại phải đủ hoá năng ban đầu.', 'This divides the two numbers. The two parts together must make up the starting energy.')
        ], 'Năng lượng không tự mất đi, nên phần nhiệt là 120 − 30 = 90 kcal. Vì thế đạp xe một lúc là người nóng lên.', 'Energy does not vanish, so the heat is 120 − 30 = 90 kcal. That is why cycling warms you up.', FIG.energy),
        q('b7-ps-equation-de1', 'explain', PHO, 0, 'Nước đun sôi để nguội gần như không còn khí tan. Thả cành rong vào nước ấy, đặt ngoài nắng, rong hầu như không nhả bọt. Rong thiếu nguyên liệu nào?', 'Boiled, cooled water has almost no dissolved gas. A sprig of waterweed put in it in the sun gives almost no bubbles. Which raw material is it short of?', [
          o('Khí carbon dioxide', 'Carbon dioxide', 'Đúng rồi. Khí này đã bay khỏi nước khi đun sôi.', 'Right. This gas left the water when it boiled.'),
          o('Khí oxygen', 'Oxygen', 'Khí này là sản phẩm của quang hợp. Đề hỏi chất rong cần lấy vào.', 'This gas is a product of photosynthesis. The question asks what the weed must take in.'),
          o('Đường glucose', 'Glucose', 'Chất này do lá tự làm ra. Con tìm chất đứng trước mũi tên trong phương trình chữ.', 'The leaf makes this itself. Look for what stands before the arrow in the word equation.'),
          o('Muối khoáng', 'Mineral salts', 'Đun sôi không làm mất muối khoáng. Con tìm thứ bay khỏi nước khi đun.', 'Boiling does not remove mineral salts. Look for what leaves the water when it boils.')
        ], 'Nước + carbon dioxide → glucose + oxygen. Nước đun sôi mất gần hết carbon dioxide tan, nên rong không quang hợp được.', 'Water + carbon dioxide → glucose + oxygen. Boiled water has lost nearly all its dissolved carbon dioxide, so the weed cannot photosynthesise.'),
        q('b7-ps-equation-de2', 'compute', PHO, 1, 'Đồ thị cho biết lượng CO₂ trong một hộp kính kín có chậu cây, để ngoài nắng (số giả sử). Lượng CO₂ giảm nhanh nhất trong khoảng nào?', 'The graph shows the CO₂ in a sealed glass box with a potted plant in the sun (made-up numbers). In which period does the CO₂ fall fastest?', [
          o('Từ 8 giờ đến 10 giờ', 'From 8:00 to 10:00', 'Đúng rồi. Đoạn này dốc xuống nhiều nhất, giảm 20 đơn vị.', 'Right. This part falls the most, by 20 units.'),
          o('Từ 6 giờ đến 8 giờ', 'From 6:00 to 8:00', 'Đoạn này đồ thị dốc xuống rất ít. Con tính hiệu hai đầu của từng đoạn.', 'The graph falls only slightly here. Work out the difference across each part.'),
          o('Từ 10 giờ đến 12 giờ', 'From 10:00 to 12:00', 'Đoạn này còn giảm nhưng đã thoải hơn. Con tìm đoạn dốc nhất.', 'It still falls here but less steeply. Look for the steepest part.'),
          o('Từ 12 giờ đến 14 giờ', 'From 12:00 to 14:00', 'Đây là lúc lượng CO₂ thấp nhất, không phải lúc giảm nhanh nhất.', 'This is when the CO₂ is lowest, not when it falls fastest.')
        ], 'Mức giảm từng đoạn là 5, 20, 5 và 0. Từ 8 đến 10 giờ, lá lấy CO₂ để quang hợp nhanh nhất.', 'The falls are 5, 20, 5 and 0. From 8:00 to 10:00 the leaves take in CO₂ for photosynthesis fastest.', FIG.co2),
        q('b7-ps-leaf-de1', 'compute', PHO, 2, 'Bốn mảnh giấy xanh làm mô hình phiến lá, mỗi ô vuông là 1 cm². Đặt cả bốn hứng thẳng ánh nắng. Mảnh nào nhận được nhiều ánh sáng nhất?', 'Four green paper pieces model leaf blades. Each square is 1 cm². All four face the sun directly. Which piece receives the most light?', [
          o('Mảnh 3', 'Piece 3', 'Đúng rồi. Mảnh này có nhiều ô vuông nhất.', 'Right. This piece has the most squares.'),
          o('Mảnh 1', 'Piece 1', 'Con đếm số ô của mảnh này rồi so với các mảnh khác.', 'Count the squares of this piece and compare with the others.'),
          o('Mảnh 2', 'Piece 2', 'Mảnh này gần đúng. Con tính số cột nhân số hàng của cả bốn mảnh.', 'This one is close. Work out columns times rows for all four pieces.'),
          o('Mảnh 4', 'Piece 4', 'Mảnh này dài nhất nhưng rất hẹp. Lượng ánh sáng nhận được tuỳ vào diện tích.', 'This piece is the longest but very narrow. The light received depends on the area.')
        ], 'Diện tích lần lượt là 14, 15, 16 và 10 cm². Phiến lá càng rộng thì hứng được càng nhiều ánh sáng để quang hợp.', 'The areas are 14, 15, 16 and 10 cm². The larger the leaf blade, the more light it catches for photosynthesis.', FIG.leaves),
        q('b7-ps-leaf-de2', 'explain', PHO, 3, 'Sâu cắn đứt gân chính ở sát cuống một chiếc lá. Lá vẫn xanh và đủ nắng nhưng quang hợp yếu dần. Vì sao?', 'A caterpillar bites through the main vein near the stalk of a leaf. The leaf is still green and in the sun, but its photosynthesis weakens. Why?', [
          o('Nước khó tới được các tế bào lá', 'Water can hardly reach the leaf cells', 'Đúng rồi. Gân lá là đường dẫn nước vào phiến lá.', 'Right. Veins are the path for water into the leaf blade.'),
          o('Diệp lục chảy hết ra ngoài qua vết cắn', 'All the chlorophyll runs out of the bite', 'Lá vẫn xanh, tức là diệp lục vẫn còn. Con nhớ lại việc của gân lá.', 'The leaf is still green, so it still has chlorophyll. Recall what veins do.'),
          o('Khí carbon dioxide không còn đường vào lá', 'Carbon dioxide has no way into the leaf', 'Khí này vào lá qua khí khổng trên mặt lá, không theo gân.', 'This gas enters through stomata on the leaf surface, not along the veins.'),
          o('Ánh sáng không đi theo gân tới lục lạp nữa', 'Light no longer travels along the vein to chloroplasts', 'Ánh sáng chiếu thẳng vào phiến lá. Gân lá dẫn thứ khác.', 'Light shines straight onto the blade. Veins carry something else.')
        ], 'Gân lá dẫn nước tới các tế bào và đưa chất hữu cơ đi. Gân đứt thì tế bào thiếu nước, một nguyên liệu của quang hợp.', 'Veins bring water to the cells and carry food away. With the vein cut, the cells lack water, a raw material of photosynthesis.'),
        q('b7-ps-factors-de1', 'explain', PHO, 0, 'Bốn chậu rau cùng giống được chăm như bảng. Muốn biết nhiệt độ có ảnh hưởng tới quang hợp không, nên so hai chậu nào?', 'Four pots of the same vegetable are treated as in the table. To find out whether temperature affects photosynthesis, which two pots should be compared?', [
          o('Chậu 1 và chậu 2', 'Pots 1 and 2', 'Đúng rồi. Hai chậu này chỉ khác nhau ở nhiệt độ.', 'Right. These two pots differ only in temperature.'),
          o('Chậu 1 và chậu 3', 'Pots 1 and 3', 'Hai chậu này khác nhau cả số giờ sáng. Con tìm hai chậu chỉ khác nhiệt độ.', 'These two also differ in hours of light. Find two pots that differ only in temperature.'),
          o('Chậu 2 và chậu 3', 'Pots 2 and 3', 'Hai chậu này cùng nhiệt độ. So chúng thì biết về ánh sáng.', 'These two have the same temperature. Comparing them tells you about light.'),
          o('Chậu 1 và chậu 4', 'Pots 1 and 4', 'Hai chậu này khác cả lượng nước. Khi ấy không biết yếu tố nào gây ra khác biệt.', 'These two also differ in water, so you cannot tell which factor made the difference.')
        ], 'Chậu 1 và chậu 2 cùng 10 giờ sáng, cùng 200 mL nước, chỉ khác nhiệt độ. Mỗi lần thử chỉ nên đổi một yếu tố.', 'Pots 1 and 2 both get 10 h of light and 200 mL of water and differ only in temperature. Change only one factor at a time.', FIG.pots),
        q('b7-ps-factors-de2', 'what-if', PHO, 1, 'Hình cho biết mỗi yếu tố đủ cho lá tạo bao nhiêu gam glucose mỗi giờ (số giả sử). Nếu chỉ tăng CO₂ lên gấp đôi thì mỗi giờ lá tạo được nhiều nhất bao nhiêu gam?', 'The figure shows how many grams of glucose per hour each factor allows (made-up numbers). If only the CO₂ is doubled, what is the most the leaf can make in an hour?', [
          o('12 g', '12 g', 'Đúng rồi. Bây giờ ánh sáng là thứ ít nhất nên giữ tốc độ lại.', 'Right. Now light is the scarcest, so it holds the rate back.'),
          o('16 g', '16 g', 'Số này đúng với riêng CO₂. Con so tiếp với mức ánh sáng cho phép.', 'This fits CO₂ alone. Now compare it with what the light allows.'),
          o('8 g', '8 g', 'Số này là mức lúc đầu, khi CO₂ còn ít nhất. Bây giờ CO₂ đã tăng.', 'This is the level at the start, when CO₂ was lowest. The CO₂ has now gone up.'),
          o('15 g', '15 g', 'Số này là mức nước cho phép. Con tìm yếu tố đang ít nhất sau khi tăng CO₂.', 'This is what the water allows. Find the scarcest factor after the CO₂ goes up.')
        ], 'CO₂ gấp đôi thì đủ cho 16 g. Lúc này ánh sáng là yếu tố thiếu nhất, nên lá chỉ tạo được nhiều nhất 12 g.', 'Doubled CO₂ is enough for 16 g. Now light is the scarcest factor, so the leaf can make 12 g at most.', FIG.limits)
      ]
    },
    {
      id: 'sinh7-bs-ho-hap-dinh-duong',
      title: { vi: 'Luyện bổ sung · Hô hấp tế bào, nước và dinh dưỡng', en: 'More practice · Cell respiration, water and nutrients' },
      goal: GOAL,
      levels: [
        lv('b7-resp-process', 'Hô hấp tế bào', 'Cell respiration'), lv('b7-resp-link', 'Quang hợp và hô hấp', 'Photosynthesis and respiration'), lv('b7-resp-store', 'Bảo quản nông sản', 'Storing farm produce'),
        lv('b7-wn-water', 'Vai trò của nước', 'The roles of water'), lv('b7-wn-diet', 'Các nhóm chất dinh dưỡng', 'Nutrient groups')
      ],
      questions: [
        q('b7-resp-process-de1', 'explain', RES, 2, 'Giả sử sau vài tháng tập chạy, tế bào cơ chân có nhiều ti thể hơn trước. Điều đó giúp gì cho cơ?', 'Suppose that after months of running practice, leg muscle cells have more mitochondria than before. How does this help the muscles?', [
          o('Tạo được nhiều ATP hơn', 'They can make more ATP', 'Đúng rồi. Ti thể là nơi phân giải glucose để tạo ATP.', 'Right. Mitochondria are where glucose is broken down to make ATP.'),
          o('Tự quang hợp được glucose', 'They can photosynthesise glucose', 'Quang hợp diễn ra ở lục lạp của cây. Tế bào cơ không có lục lạp.', 'Photosynthesis happens in the chloroplasts of plants. Muscle cells have none.'),
          o('Chứa không khí như lá phổi', 'They can hold air like the lungs', 'Ti thể là bào quan trong tế bào, không phải túi chứa khí. Con nhớ lại việc của ti thể.', 'Mitochondria are parts inside cells, not air bags. Recall what they do.'),
          o('Không cần dùng oxygen nữa', 'They no longer need oxygen', 'Ti thể cần oxygen để phân giải glucose. Nhiều ti thể thì nhu cầu ấy không mất đi.', 'Mitochondria need oxygen to break down glucose. Having more does not remove that need.')
        ], 'Ti thể dùng oxygen phân giải glucose, giải phóng năng lượng ATP. Có nhiều ti thể hơn, tế bào cơ có thể tạo ATP nhanh hơn.', 'Mitochondria use oxygen to break down glucose and release energy as ATP. With more of them, muscle cells can make ATP faster.'),
        q('b7-resp-process-de2', 'compute', RES, 3, 'Đo oxygen trong bình kín chứa hạt đang nảy mầm, kết quả ghi trong bảng (số giả sử). Nếu oxygen cứ giảm đều như thế, sau bao nhiêu giờ kể từ lúc đậy bình thì còn 5%?', 'Oxygen in a sealed jar of sprouting seeds is shown in the table (made-up numbers). If it keeps falling at this steady rate, how many hours after sealing will 5% be left?', [
          o('15 giờ', '15 hours', 'Đúng rồi. Oxygen giảm 15%, mỗi giờ 1%.', 'Right. The oxygen falls by 15%, at 1% each hour.'),
          o('20 giờ', '20 hours', 'Số này là lúc oxygen hết hẳn. Đề hỏi lúc oxygen còn 5%.', 'This is when the oxygen runs out completely. The question asks when 5% is left.'),
          o('9 giờ', '9 hours', 'Cách này tính từ dòng cuối của bảng. Đề hỏi thời gian từ lúc đậy bình.', 'This counts from the last row of the table. The question asks for the time since sealing.'),
          o('7,5 giờ', '7.5 hours', 'Cách này coi mỗi giờ giảm 2%. Con xem hai dòng liền nhau cách nhau mấy giờ.', 'This takes the fall as 2% each hour. Check how many hours apart two rows are.')
        ], 'Cứ 2 giờ giảm 2%, tức mỗi giờ giảm 1%. Từ 20% xuống 5% là giảm 15%, mất 15 giờ. Hạt hô hấp nên dùng dần oxygen trong bình.', 'It falls 2% every 2 hours, so 1% each hour. From 20% to 5% is a fall of 15%, which takes 15 hours. Respiring seeds use up the oxygen.', FIG.jar),
        q('b7-resp-link-de1', 'compute', RES, 0, 'Bảng ghi lượng CO₂ (mg, số giả sử) lá dùng để quang hợp và thải ra khi hô hấp trong một giờ, ở bốn thời điểm. Lúc nào lá lấy thêm từ không khí nhiều CO₂ nhất?', 'The table gives the CO₂ (mg) that leaves use in photosynthesis and release in respiration in one hour, at four times (made-up numbers). When do the leaves take the most extra CO₂ from the air?', [
          o('Lúc 10 giờ', 'At 10:00', 'Đúng rồi. Lúc này hiệu giữa lượng dùng và lượng thải lớn nhất.', 'Right. The difference between used and released is greatest then.'),
          o('Lúc 13 giờ', 'At 13:00', 'Lúc này quang hợp mạnh nhất, nhưng hô hấp cũng thải nhiều. Con lấy lượng dùng trừ lượng thải.', 'Photosynthesis is strongest then, but respiration also releases a lot. Subtract released from used.'),
          o('Lúc 6 giờ', 'At 6:00', 'Lúc này lượng dùng bằng lượng thải. Con tính hiệu của từng dòng.', 'Used and released are equal then. Work out the difference in each row.'),
          o('Lúc 22 giờ', 'At 22:00', 'Trời tối, lá không quang hợp. Lúc này lá thải CO₂ ra ngoài.', 'It is dark and the leaves do not photosynthesise. They give CO₂ out then.')
        ], 'Hiệu giữa lượng dùng và lượng thải là 0, 15, 13 và −4 mg. CO₂ do hô hấp thải ra được quang hợp dùng lại, phần thiếu lá lấy từ không khí.', 'Used minus released gives 0, 15, 13 and −4 mg. Photosynthesis reuses the CO₂ from respiration and the rest comes from the air.', FIG.net),
        q('b7-resp-link-de2', 'what-if', RES, 1, 'Một lọ kín có rong và một con ốc nhỏ, đặt chỗ sáng thì ốc vẫn khoẻ. Nếu cất lọ vào tủ tối nhiều ngày, ốc dễ gặp nguy hiểm gì?', 'A sealed jar holds waterweed and a small snail. In a bright place the snail stays well. If the jar is kept in a dark cupboard for days, what danger does the snail face?', [
          o('Thiếu oxygen, vì rong chỉ còn hô hấp', 'Too little oxygen, as the weed now only respires', 'Đúng rồi. Không có ánh sáng thì rong không tạo thêm oxygen.', 'Right. Without light the weed makes no more oxygen.'),
          o('Thừa oxygen, vì rong quang hợp mạnh hơn', 'Too much oxygen, as the weed photosynthesises more', 'Quang hợp cần ánh sáng. Trong tủ tối, rong không làm được việc này.', 'Photosynthesis needs light. The weed cannot do it in a dark cupboard.'),
          o('Thiếu carbon dioxide, vì rong hút hết khí này', 'Too little carbon dioxide, as the weed takes it all', 'Trong tối, cả rong và ốc cùng thải khí này. Hơn nữa ốc không cần lấy nó vào.', 'In the dark both the weed and the snail give out this gas. Besides, the snail does not need to take it in.'),
          o('Không có gì đổi, vì ốc không hô hấp như rong', 'Nothing changes, as snails do not respire like weed', 'Mọi tế bào sống đều hô hấp, kể cả tế bào của ốc.', 'All living cells respire, including those of a snail.')
        ], 'Có ánh sáng, rong quang hợp tạo oxygen cho cả hai. Trong tối, cả rong và ốc đều lấy oxygen để hô hấp nên khí này cạn dần.', 'In the light, the weed makes oxygen for both. In the dark, both use oxygen to respire, so it slowly runs out.'),
        q('b7-resp-store-de1', 'real-world', RES, 2, 'Bốn bắp cải như nhau được cất hai tuần ở bốn nhiệt độ, kết quả trong bảng (số giả sử). Muốn rau vừa tươi vừa ít hao, nên cất ở nhiệt độ nào?', 'Four identical cabbages are stored for two weeks at four temperatures (made-up results in the table). To keep them fresh with little loss, which temperature is best?', [
          o('1 °C', '1 °C', 'Đúng rồi. Mức này vừa giữ rau tươi vừa hao ít.', 'Right. This level keeps the cabbage fresh with little loss.'),
          o('−5 °C', '−5 °C', 'Ở mức này rau hao ít nhất, nhưng con đọc tiếp cột cuối. Nước trong tế bào rau đã đóng băng.', 'Least mass is lost here, but read the last column too. The water in the cells has frozen.'),
          o('12 °C', '12 °C', 'Rau đã héo và hao đáng kể. Con tìm mức mà hô hấp chậm hơn nữa.', 'The cabbage has wilted and lost a fair amount. Look for a level where respiration is slower still.'),
          o('25 °C', '25 °C', 'Ấm thì hô hấp mạnh, rau hao nhiều chất. Con xem lại cột khối lượng còn lại.', 'Warmth speeds up respiration, so a lot is used up. Check the mass column again.')
        ], 'Ở 1 °C, rau hô hấp chậm nên còn 96% khối lượng và vẫn tươi. Dưới 0 °C, tinh thể đá làm rách tế bào nên rã đông ra rau bị nhũn.', 'At 1 °C the cabbage respires slowly, keeps 96% of its mass and stays fresh. Below 0 °C ice crystals tear the cells, so it thaws mushy.', FIG.cabbage),
        q('b7-resp-store-de2', 'find-error', RES, 3, 'Một kho kín giữ táo được tăng nhiều CO₂. Dũng nói: “Khí này giúp táo lâu hỏng, nên vào kho chơi cũng an toàn.” Dũng sai ở đâu?', 'A sealed apple store has a lot of added CO₂. Dung says, “This gas keeps apples longer, so it is safe to play in there.” What is wrong?', [
          o('Trong kho dễ thiếu oxygen, người vào có thể bị ngạt', 'The store may lack oxygen, so people could suffocate', 'Đúng rồi. Khí tốt cho việc giữ táo lại nguy hiểm cho người.', 'Right. A gas that helps keep apples can be dangerous for people.'),
          o('CO₂ làm táo hô hấp mạnh lên, nên trong kho rất nóng', 'CO₂ makes the apples respire faster, so it gets very hot', 'CO₂ nhiều thì hô hấp bị ức chế, tức là chậm lại. Con nghĩ tới người đứng trong kho.', 'Plenty of CO₂ slows respiration down. Think about a person standing in there.'),
          o('CO₂ làm táo mất hết chất nên ăn vào không còn bổ', 'CO₂ strips the apples of nutrients, so they do no good', 'CO₂ giúp táo giữ chất lâu hơn. Chỗ sai của Dũng là chuyện an toàn.', 'CO₂ helps apples keep their nutrients. Dung’s mistake is about safety.'),
          o('Kho chỉ hơi lạnh thôi, mặc áo ấm là vào chơi được', 'It is only a bit cold, so a warm coat makes it safe', 'Áo ấm không giúp gì cho việc thở. Con xem không khí trong kho khác bên ngoài ra sao.', 'A coat does not help breathing. Think how the air inside differs from outside.')
        ], 'Tăng CO₂ làm nông sản hô hấp chậm lại. Nhưng vào kho kín như thế dễ thiếu oxygen, rất nguy hiểm. Con không bao giờ tự vào.', 'Extra CO₂ slows the respiration of produce. But going into such a sealed store can leave you short of oxygen, which is very dangerous. Never go in.'),
        q('b7-wn-water-de1', 'compute', WAT, 0, 'Bảng ghi nước ra và vào cơ thể một người lớn trong một ngày (số giả sử, không phải mức khuyên uống). Người đó phải uống bao nhiêu để nước vào bằng nước ra?', 'The table shows water leaving and entering an adult’s body in one day (made-up numbers, not advice). How much must this person drink so that water in equals water out?', [
          o('1 200 mL', '1200 mL', 'Đúng rồi. Cộng nước ra rồi trừ phần nước có trong thức ăn.', 'Right. Add up the water going out, then subtract the water in food.'),
          o('1 900 mL', '1900 mL', 'Số này là tổng nước ra. Thức ăn cũng cho một phần nước rồi.', 'This is all the water going out. Food already gives part of it back.'),
          o('800 mL', '800 mL', 'Cách này mới tính nước tiểu và mồ hôi. Con cộng đủ cả bốn đường ra.', 'This counts only urine and sweat. Add up all four ways out.'),
          o('2 600 mL', '2600 mL', 'Cách này cộng thêm nước trong thức ăn. Phần ấy đi vào nên phải trừ ra.', 'This adds the water in food. That water comes in, so it should be subtracted.')
        ], 'Nước ra là 1 000 + 500 + 300 + 100 = 1 900 mL. Thức ăn cho 700 mL, nên cần uống 1 900 − 700 = 1 200 mL.', 'Water out is 1000 + 500 + 300 + 100 = 1900 mL. Food gives 700 mL, so the person must drink 1900 − 700 = 1200 mL.', FIG.water),
        q('b7-wn-water-de2', 'find-error', WAT, 1, 'Vy nói: “Nước không cho năng lượng. Cứ ăn đủ chất thì không cần uống nước.” Vy bỏ sót điều gì?', 'Vy says, “Water gives no energy. If you eat well, you do not need to drink.” What has Vy missed?', [
          o('Nước hoà tan và chở các chất đi khắp cơ thể', 'Water dissolves things and carries them round the body', 'Đúng rồi. Đó là vai trò dung môi và vận chuyển của nước.', 'Right. That is the role of water as a solvent and carrier.'),
          o('Nước cho cơ thể nhiều năng lượng hơn cả cơm', 'Water gives the body even more energy than rice', 'Vy nói đúng là nước không cho năng lượng. Con nghĩ tới các việc khác của nước.', 'Vy is right that water gives no energy. Think about the other jobs water does.'),
          o('Ăn đủ chất thì cơ thể sẽ tự ngừng mất nước', 'If you eat well, the body stops losing water', 'Cơ thể mất nước liên tục qua hơi thở, mồ hôi, nước tiểu, dù ăn đủ.', 'The body keeps losing water through breath, sweat and urine, however well you eat.'),
          o('Chỉ những ngày nắng nóng mới cần uống nước', 'You need to drink water only on hot sunny days', 'Ngày mát cơ thể vẫn thở và đi tiểu. Con tìm vai trò của nước trong máu và tế bào.', 'On cool days you still breathe and pass urine. Look for what water does in blood and cells.')
        ], 'Nước là dung môi hoà tan và vận chuyển chất dinh dưỡng, chất thải. Nước còn tạo nên tế bào và giúp điều hoà nhiệt độ.', 'Water dissolves and carries nutrients and wastes. It also makes up cells and helps control temperature.'),
        q('b7-wn-diet-de1', 'compute', WAT, 2, 'Bữa trưa của Linh đã đủ bột đường và chất béo, chỉ thiếu đạm. Bảng cho số gam mỗi chất trong 100 g món ăn (số giả sử). Thêm món nào hợp nhất?', 'Linh’s lunch has enough carbohydrate and fat but lacks protein. The table gives grams of each nutrient in 100 g of food (made-up numbers). Which food is best to add?', [
          o('Món 2', 'Food 2', 'Đúng rồi. Món này nhiều đạm mà thêm rất ít chất béo.', 'Right. This food is rich in protein and adds very little fat.'),
          o('Món 1', 'Food 1', 'Món này nhiều bột đường, thứ bữa ăn đã đủ. Con đọc cột đạm.', 'This is rich in carbohydrate, which the meal already has. Read the protein column.'),
          o('Món 3', 'Food 3', 'Món này nhiều đạm thật, nhưng con xem thêm cột chất béo.', 'It does have plenty of protein, but look at the fat column too.'),
          o('Món 4', 'Food 4', 'Món này có rất ít đạm nên không bù được phần thiếu.', 'This has very little protein, so it does not fill the gap.')
        ], 'Món 2 có 22 g đạm và chỉ 3 g béo. Món 3 cũng nhiều đạm nhưng thêm tới 28 g béo, trong khi bữa ăn đã đủ béo.', 'Food 2 has 22 g of protein and only 3 g of fat. Food 3 is also rich in protein but adds 28 g of fat, which the meal does not need.', FIG.foods),
        q('b7-wn-diet-de2', 'find-error', WAT, 3, 'Khải bỏ bữa sáng, chỉ uống một viên vitamin và nói: “Vitamin cho mình đủ năng lượng tới trưa.” Khải sai ở đâu?', 'Khai skips breakfast, takes only a vitamin tablet and says, “Vitamins give me enough energy until noon.” What is wrong?', [
          o('Vitamin không cung cấp năng lượng', 'Vitamins do not supply energy', 'Đúng rồi. Viên vitamin không thay được bữa sáng.', 'Right. A vitamin tablet cannot replace breakfast.'),
          o('Vitamin chỉ cho năng lượng khi uống lúc no', 'Vitamins give energy only on a full stomach', 'Uống lúc no hay đói cũng không đổi vai trò của vitamin. Con xem nhóm chất nào cho năng lượng.', 'Full or hungry, the role of vitamins does not change. Which group gives energy?'),
          o('Một viên chưa đủ, phải uống vài viên mới no', 'One tablet is too few, it takes several to fill up', 'Uống thừa vitamin còn có hại. Vấn đề nằm ở việc vitamin làm trong cơ thể.', 'Too many vitamins can do harm. The point is what vitamins do in the body.'),
          o('Vitamin cho năng lượng ít hơn chất đạm', 'Vitamins give less energy than protein does', 'Ý này vẫn coi vitamin là nguồn năng lượng. Con xem lại vai trò của vitamin.', 'This still treats vitamins as a source of energy. Check the role of vitamins again.')
        ], 'Vitamin tham gia các hoạt động trao đổi chất chứ không cho năng lượng. Chất bột đường mới là nguồn năng lượng chủ yếu.', 'Vitamins take part in the body’s chemistry but give no energy. Carbohydrates are the main source of energy.')
      ]
    },
    {
      id: 'sinh7-bs-van-chuyen',
      title: { vi: 'Luyện bổ sung · Vận chuyển các chất ở cây và động vật', en: 'More practice · Moving substances in plants and animals' },
      goal: GOAL,
      levels: [
        lv('b7-pt-vessels', 'Mạch gỗ và mạch rây', 'Xylem and phloem'), lv('b7-pt-stomata', 'Khí khổng và thoát hơi nước', 'Stomata and transpiration'),
        lv('b7-ae-gas', 'Đường đi của chất khí', 'The path of gases'), lv('b7-ae-matter', 'Đường đi của nước và chất thải', 'The path of water and wastes')
      ],
      questions: [
        q('b7-pt-vessels-de1', 'explain', PLT, 3, 'Sơ đồ vẽ bốn dòng chất trong một cây, không theo vị trí thật. Những mũi tên nào chỉ dòng chất hữu cơ đi theo mạch rây?', 'The diagram shows four flows in a plant, not in their real positions. Which arrows show food flowing in the phloem?', [
          o('Mũi tên 2 và 3', 'Arrows 2 and 3', 'Đúng rồi. Cả hai đều bắt đầu từ lá, nơi tạo ra chất hữu cơ.', 'Right. Both start at the leaf, where food is made.'),
          o('Mũi tên 1 và 4', 'Arrows 1 and 4', 'Hai mũi tên này bắt đầu từ rễ. Rễ hút nước và chất khoáng, không làm ra chất hữu cơ.', 'These two start at the root. Roots take in water and minerals and do not make food.'),
          o('Mũi tên 1 và 3', 'Arrows 1 and 3', 'Một mũi tên trong hai cái này đi từ rễ lên. Con xem chất hữu cơ được làm ra ở đâu.', 'One of these goes up from the root. Think where food is made.'),
          o('Mũi tên 2 và 4', 'Arrows 2 and 4', 'Cả hai cùng tới quả nhưng xuất phát khác nhau. Con chọn theo nơi xuất phát.', 'Both reach the fruit but start in different places. Choose by where they start.')
        ], 'Lá tạo chất hữu cơ, mạch rây chở tới quả và củ. Nước và chất khoáng từ rễ đi lên theo mạch gỗ.', 'Leaves make food and the phloem carries it to fruit and tubers. Water and minerals go up from the root in the xylem.', FIG.flows),
        q('b7-pt-vessels-de2', 'compute', PLT, 0, 'Cắm cành cần tây vào nước pha màu. Sau 40 phút, màu dâng cao 12 cm theo mạch gỗ. Giả sử màu dâng đều, mất bao nhiêu phút để màu dâng 30 cm?', 'A celery stalk stands in coloured water. After 40 minutes the colour has risen 12 cm in the xylem. If it rises steadily, how many minutes does it take to rise 30 cm?', [
          o('100 phút', '100 minutes', 'Đúng rồi. Quãng đường dâng tỉ lệ thuận với thời gian.', 'Right. The height risen is in direct proportion to the time.'),
          o('58 phút', '58 minutes', 'Cách này cộng thêm số xăng-ti-mét vào số phút. Con tìm xem mỗi xăng-ti-mét mất bao lâu.', 'This adds centimetres to minutes. Find how long each centimetre takes.'),
          o('16 phút', '16 minutes', 'Dâng cao hơn thì phải lâu hơn 40 phút. Con kiểm tra lại tỉ lệ đã lập.', 'Rising higher must take longer than 40 minutes. Check the proportion again.'),
          o('70 phút', '70 minutes', 'Cách này lấy 40 cộng 30, hai số khác đơn vị. Con dùng tỉ lệ thuận.', 'This adds 40 and 30, which have different units. Use direct proportion.')
        ], 'Quãng đường và thời gian tỉ lệ thuận, nên cần 40 · 30 : 12 = 100 phút. Nước màu đi cùng đường với nước, theo mạch gỗ đi lên.', 'Height and time are in direct proportion, so it takes 40 · 30 : 12 = 100 minutes. The colour travels with the water, up the xylem.'),
        q('b7-pt-stomata-de1', 'explain', PLT, 1, 'Đồ thị ghi độ mở khí khổng của một lá trong ngày nắng gắt, đất hơi khô (số giả sử). Vì sao lúc 12 giờ độ mở giảm hẳn?', 'The graph shows how open a leaf’s stomata are on a day of fierce sun with rather dry soil (made-up numbers). Why does the opening drop sharply at 12:00?', [
          o('Lá mất nhiều nước nên khí khổng khép bớt', 'The leaf loses much water, so stomata partly close', 'Đúng rồi. Khép bớt khí khổng giúp lá đỡ mất nước.', 'Right. Partly closing the stomata helps the leaf lose less water.'),
          o('Buổi trưa lá không còn nhận được ánh sáng', 'At noon the leaf no longer receives any light', 'Buổi trưa nắng gắt nhất. Con xem trong ngày này cây đang thiếu thứ gì.', 'The sun is fiercest at noon. Think what the plant is short of on this day.'),
          o('Lá đã lấy đủ oxygen nên khí khổng đóng cửa', 'The leaf has enough oxygen, so its stomata shut', 'Khí khổng mở hay khép là do hai tế bào hạt đậu trương hay xẹp, không do đủ oxygen.', 'Stomata open or close as the two bean-shaped cells swell or shrink, not because oxygen is enough.'),
          o('Khí khổng của mọi cây chỉ mở lúc trời mát', 'Stomata of all plants open only when it is cool', 'Đa số cây mở khí khổng khi có sáng và đủ nước. Con xem điều kiện nào đang thiếu.', 'Most plants open them when there is light and enough water. Which condition is missing?')
        ], 'Nắng gắt làm lá thoát hơi nước nhanh, đất khô nên rễ không bù kịp. Tế bào khí khổng xẹp xuống, khí khổng khép bớt.', 'Fierce sun makes the leaf lose water fast, and dry soil cannot make it up. The cells around the stomata shrink, so the stomata partly close.', FIG.pores),
        q('b7-pt-stomata-de2', 'explain', PLT, 2, 'Bảng ghi số khí khổng trên 1 mm² ở hai mặt của hai lá (số giả sử). Một lá là lá súng nổi trên mặt nước. Đó là lá nào?', 'The table gives the number of stomata per 1 mm² on both sides of two leaves (made-up numbers). One is a water lily leaf floating on water. Which one?', [
          o('Lá Q, vì mặt có khí khổng tiếp xúc với không khí', 'Leaf Q, as the side with stomata touches the air', 'Đúng rồi. CO₂ từ không khí phải vào lá qua khí khổng.', 'Right. CO₂ from the air must enter through the stomata.'),
          o('Lá P, vì khí khổng chạm nước nên hút được nhiều nước', 'Leaf P, as its stomata touch the water and drink it in', 'Cây hút nước chủ yếu qua rễ. Khí khổng là cửa cho chất khí ra vào.', 'Plants take in water mainly through roots. Stomata are doors for gases.'),
          o('Lá P, vì đa số cây có khí khổng nhiều ở mặt dưới', 'Leaf P, as most plants have more stomata underneath', 'Điều này đúng với đa số cây trên cạn. Con nghĩ xem mặt dưới lá súng đang chạm vào gì.', 'That is true for most land plants. Think what the underside of a lily leaf touches.'),
          o('Lá Q, vì mặt dưới không có khí khổng thì lá mới nhẹ', 'Leaf Q, as having no stomata underneath makes it light', 'Khí khổng không quyết định lá nặng hay nhẹ. Con nghĩ tới đường đi của chất khí.', 'Stomata do not decide how heavy a leaf is. Think about the path of gases.')
        ], 'CO₂ trong không khí vào lá qua khí khổng. Mặt dưới lá súng áp vào nước, nên khí khổng nằm ở mặt trên mới có ích.', 'CO₂ in the air enters through stomata. The underside of a lily leaf lies on water, so stomata are useful on the upper side.', FIG.sides),
        q('b7-ae-gas-de1', 'explain', ANI, 3, 'Sơ đồ vẽ đường đi của carbon dioxide từ tế bào ra khỏi cơ thể người. Ô có dấu “?” là gì?', 'The diagram shows the path of carbon dioxide from the cells out of the human body. What is the box marked “?”', [
          o('Phế nang', 'Alveoli', 'Đúng rồi. Đây là nơi máu trao đổi khí với không khí.', 'Right. This is where the blood exchanges gases with the air.'),
          o('Ruột non', 'Small intestine', 'Ruột non đưa chất dinh dưỡng vào máu, không nối với phế quản.', 'The small intestine passes nutrients into the blood and is not joined to the bronchi.'),
          o('Dạ dày', 'Stomach', 'Dạ dày thuộc đường tiêu hoá. Con tìm nơi máu gặp không khí.', 'The stomach belongs to the food canal. Look for the place where blood meets air.'),
          o('Quả thận', 'Kidney', 'Thận lọc máu thành nước tiểu. Chất khí rời máu ở nơi khác.', 'Kidneys filter blood into urine. Gases leave the blood somewhere else.')
        ], 'Máu đưa carbon dioxide về phổi. Ở phế nang, khí này khuếch tán từ máu ra, rồi qua phế quản, khí quản và mũi.', 'Blood carries carbon dioxide to the lungs. In the alveoli it diffuses out of the blood, then passes the bronchi, trachea and nose.', FIG.breath),
        q('b7-ae-gas-de2', 'compute', ANI, 0, 'Giả sử mỗi lần hít vào và thở ra đều 400 mL khí. Khí hít vào có 21% oxygen, khí thở ra còn 17%. Mỗi phút thở 15 lần thì bao nhiêu mL oxygen vào máu?', 'Suppose each breath in and out is 400 mL of air. Air breathed in has 21% oxygen and air breathed out has 17%. With 15 breaths a minute, how many mL of oxygen enter the blood?', [
          o('240 mL', '240 mL', 'Đúng rồi. Lấy phần oxygen máu giữ lại mỗi lần, nhân với số lần thở.', 'Right. Take the oxygen the blood keeps from each breath, times the number of breaths.'),
          o('1 260 mL', '1260 mL', 'Số này là toàn bộ oxygen hít vào. Một phần trong đó lại theo hơi thở ra ngoài.', 'This is all the oxygen breathed in. Part of it goes out again with the breath.'),
          o('1 020 mL', '1020 mL', 'Số này là lượng oxygen thở ra. Đề hỏi phần ở lại trong máu.', 'This is the oxygen breathed out. The question asks for the part that stays in the blood.'),
          o('16 mL', '16 mL', 'Số này mới là của một lần thở. Con tính tiếp cho cả phút.', 'This is for one breath only. Go on to work out the whole minute.')
        ], 'Mỗi lần thở, máu lấy 21% − 17% = 4% của 400 mL, tức 16 mL. Trong một phút là 16 · 15 = 240 mL.', 'In each breath the blood takes 21% − 17% = 4% of 400 mL, which is 16 mL. In a minute that is 16 · 15 = 240 mL.'),
        q('b7-ae-matter-de1', 'find-error', ANI, 1, 'Tú viết: “Nước uống xuống dạ dày, rồi chảy thẳng sang bàng quang thành nước tiểu.” Tú sai ở đâu?', 'Tu writes, “Water goes down to the stomach, then flows straight to the bladder as urine.” What is wrong?', [
          o('Nước phải vào máu, rồi thận mới lọc máu', 'Water must enter the blood, then kidneys filter it', 'Đúng rồi. Nước tiểu được tạo ra từ máu, ở thận.', 'Right. Urine is made from the blood, in the kidneys.'),
          o('Nước phải lên phổi trước, rồi mới xuống bàng quang', 'Water must go up to the lungs before the bladder', 'Phổi là nơi trao đổi khí. Con tìm cơ quan tạo ra nước tiểu.', 'Lungs are where gases are exchanged. Look for the organ that makes urine.'),
          o('Nước tiểu do ruột già tạo ra chứ không phải dạ dày', 'Urine is made by the large intestine, not the stomach', 'Ruột già hấp thụ nước vào máu và chứa phân. Nước tiểu có từ chỗ khác.', 'The large intestine absorbs water and holds faeces. Urine comes from elsewhere.'),
          o('Nước uống chỉ ra khỏi cơ thể theo đường mồ hôi', 'The water we drink leaves only as sweat', 'Mồ hôi chỉ là một đường ra. Con xem lại đường của nước tiểu.', 'Sweat is only one way out. Look again at the path of urine.')
        ], 'Nước được hấp thụ từ ống tiêu hoá vào máu. Thận lọc máu tạo nước tiểu, rồi nước tiểu mới xuống bàng quang.', 'Water is absorbed from the food canal into the blood. The kidneys filter the blood to make urine, which then goes to the bladder.'),
        q('b7-ae-matter-de2', 'compute', ANI, 2, 'Bảng ghi nước ra của một người lớn (mL, số giả sử). Hai ngày uống như nhau, tổng nước ra qua hai đường này bằng nhau. Ngày nóng có bao nhiêu mL nước tiểu?', 'The table shows an adult’s water loss (mL, made-up numbers). On both days the person drinks the same and the total lost by these two routes is equal. How much urine is there on the hot day?', [
          o('700 mL', '700 mL', 'Đúng rồi. Mồ hôi tăng 600 mL thì nước tiểu giảm 600 mL.', 'Right. Sweat goes up by 600 mL, so urine goes down by 600 mL.'),
          o('1 300 mL', '1300 mL', 'Số này là của ngày mát. Ngày nóng mồ hôi nhiều hơn nên nước tiểu phải khác.', 'This is for the cool day. There is more sweat on the hot day, so the urine must differ.'),
          o('1 900 mL', '1900 mL', 'Cách này cộng thêm phần mồ hôi tăng lên. Mồ hôi tăng thì đường kia phải giảm.', 'This adds the extra sweat. If sweat goes up, the other route must go down.'),
          o('1 600 mL', '1600 mL', 'Số này là tổng nước ra của cả hai đường. Con bớt đi phần mồ hôi ngày nóng.', 'This is the total for both routes. Take away the sweat of the hot day.')
        ], 'Tổng nước ra ngày mát là 300 + 1 300 = 1 600 mL. Ngày nóng cũng vậy, nên nước tiểu là 1 600 − 900 = 700 mL.', 'The cool day total is 300 + 1300 = 1600 mL. The hot day is the same, so the urine is 1600 − 900 = 700 mL.', FIG.days)
      ]
    },
    {
      id: 'sinh7-bs-cam-ung-lon-len',
      title: { vi: 'Luyện bổ sung · Cảm ứng, sinh trưởng và phát triển', en: 'More practice · Responses, growth and development' },
      goal: GOAL,
      levels: [
        lv('b7-cu-plant', 'Cảm ứng ở thực vật', 'Plant responses'), lv('b7-cu-behaviour', 'Tập tính ở động vật', 'Animal behaviour'), lv('b7-gr-define', 'Sinh trưởng và phát triển', 'Growth and development'),
        lv('b7-gr-meristem', 'Mô phân sinh', 'Meristems'), lv('b7-gr-factors', 'Yếu tố ảnh hưởng sinh trưởng', 'Factors that affect growth')
      ],
      questions: [
        q('b7-cu-plant-de1', 'explain', RSP, 0, 'Hình nhìn từ trên xuống ghi độ ẩm đất bốn phía quanh một cây (số giả sử). Đèn chiếu từ phía Nam. Rễ sẽ mọc dài nhất về phía nào?', 'The top view gives the soil moisture on four sides of a plant (made-up numbers). A lamp shines from the south. Which way will the roots grow longest?', [
          o('Phía Đông', 'East', 'Đúng rồi. Phía này có đất ẩm nhất.', 'Right. This side has the moistest soil.'),
          o('Phía Nam', 'South', 'Hướng về phía đèn là phản ứng của ngọn cây. Con tìm kích thích của rễ.', 'Growing towards the lamp is what the shoot does. Look for what the roots respond to.'),
          o('Phía Bắc', 'North', 'Phía này xa đèn nhưng đất khô nhất. Con đọc lại các số độ ẩm.', 'This side is away from the lamp but has the driest soil. Read the moisture numbers again.'),
          o('Đều bốn phía', 'All sides equally', 'Rễ chỉ toả đều khi đất ẩm như nhau. Con so độ ẩm bốn phía.', 'Roots spread evenly only when the soil is equally moist. Compare the four sides.')
        ], 'Rễ có tính hướng nước nên mọc về phía đất ẩm nhất, phía Đông với 35%. Ánh sáng từ phía Nam làm ngọn cây cong về phía ấy.', 'Roots grow towards water, so they head for the moistest soil, the east with 35%. The light from the south bends the shoot that way.', FIG.moist),
        q('b7-cu-plant-de2', 'what-if', RSP, 1, 'Chi úp hộp khoét lỗ bên trái lên chậu đậu. Bốn ngày sau, ngọn cong sang trái. Muốn chắc là do ánh sáng, Chi nên làm thêm chậu nào?', 'Chi covers a pot of beans with a box that has a hole on the left. Four days later the tips bend left. To be sure light is the cause, which extra pot should Chi set up?', [
          o('Chậu giống hệt, hộp khoét lỗ bên phải', 'An identical pot, in a box with a hole on the right', 'Đúng rồi. Hai chậu chỉ khác nhau ở hướng ánh sáng.', 'Right. The two pots differ only in the direction of the light.'),
          o('Chậu giống hệt, hộp cũng khoét lỗ bên trái', 'An identical pot, in a box also with a hole on the left', 'Làm lại y như cũ thì chưa biết điều gì khiến ngọn cong. Con đổi hướng ánh sáng.', 'Repeating the same thing does not show what bends the tips. Change the direction of the light.'),
          o('Chậu hoa hồng, hộp khoét lỗ bên phải', 'A pot of roses, in a box with a hole on the right', 'Chậu này đổi cả loài cây lẫn hướng sáng. Con chỉ nên đổi một điều.', 'This changes both the plant and the light. Change only one thing.'),
          o('Chậu giống hệt, không tưới nước', 'An identical pot that is not watered', 'Chậu này thử về nước. Chi đang muốn biết về ánh sáng.', 'This tests water. Chi wants to know about light.')
        ], 'Chỉ đổi hướng ánh sáng, giữ nguyên mọi thứ khác. Nếu ngọn đổi sang cong về bên phải thì đúng là do tính hướng sáng.', 'Change only the direction of the light and keep all else the same. If the tips now bend right, it is indeed their response to light.'),
        q('b7-cu-behaviour-de1', 'explain', RSP, 2, 'Nuôi 20 chim non tách riêng, không con nào được dạy. Bảng ghi số con tự làm được mỗi việc (số giả sử). Chim được dạy thì làm được cả bốn việc. Việc nào là tập tính học được?', 'Twenty chicks are raised apart and never taught. The table shows how many can do each action (made-up numbers). Birds that are taught can do all four. Which action is learned behaviour?', [
          o('Mở nắp hộp', 'Opening a box', 'Đúng rồi. Chim chỉ làm được việc này khi có người dạy.', 'Right. Birds can do this only when they are taught.'),
          o('Kêu đòi ăn', 'Calling for food', 'Con nào cũng làm được dù không ai dạy. Con tìm việc mà chim không tự làm được.', 'Every chick can do this untaught. Look for the action they cannot do on their own.'),
          o('Rỉa lông', 'Preening', 'Cả 20 con đều tự biết. Đó là dấu hiệu của tập tính có sẵn từ khi sinh.', 'All 20 know it by themselves. That is a sign of behaviour present from birth.'),
          o('Đập cánh', 'Flapping wings', 'Việc này không cần dạy mà cả đàn vẫn làm. Con so số con ở từng hàng.', 'The whole group does this without teaching. Compare the numbers in each row.')
        ], 'Không con nào tự mở được nắp hộp, còn chim được dạy thì mở được. Ba việc kia cả 20 con đều tự làm, nên là bẩm sinh.', 'No chick opens the box by itself, but taught birds can. All 20 do the other three untaught, so those are inborn.', FIG.birds),
        q('b7-cu-behaviour-de2', 'explain', RSP, 3, 'Một con chuột được thả vào cùng một hộp nhiều lối đi, chạy năm lần. Đồ thị ghi thời gian tìm ra cửa (số giả sử). Nhận xét nào hợp lí?', 'A mouse is put into the same box of passages five times. The graph shows the time it takes to find the way out (made-up numbers). Which comment is reasonable?', [
          o('Chuột học được đường đi qua các lần chạy', 'The mouse learns the way over the runs', 'Đúng rồi. Càng chạy nhiều lần, chuột tìm ra cửa càng nhanh.', 'Right. The more runs it makes, the faster the mouse gets out.'),
          o('Chuột sinh ra đã thuộc sẵn đường trong hộp', 'The mouse was born knowing the way in the box', 'Nếu thuộc sẵn thì lần đầu đã nhanh. Con xem lại điểm đầu của đồ thị.', 'If it already knew, the first run would be quick. Look at the first point again.'),
          o('Chuột chạy chậm dần vì mỗi lần một mệt hơn', 'The mouse gets slower as it tires with each run', 'Đồ thị đi xuống là thời gian ngắn lại, tức là ra nhanh hơn.', 'A falling graph means less time, so the mouse gets out faster.'),
          o('Chuột ngừng phản ứng với mọi thứ xung quanh', 'The mouse stops responding to everything around it', 'Chuột vẫn tìm được cửa ra nên vẫn đang phản ứng. Con xem thời gian thay đổi thế nào.', 'It still finds the way out, so it is responding. Look at how the time changes.')
        ], 'Thời gian giảm từ 60 giây còn 15 giây. Chuột rút kinh nghiệm qua mỗi lần, đó là tập tính học được.', 'The time drops from 60 seconds to 15. The mouse gains experience on each run, which is learned behaviour.', FIG.maze),
        q('b7-gr-define-de1', 'compute', GRO, 0, 'Thanh thời gian ghi số ngày mỗi giai đoạn của một loài bướm (số giả sử). Trứng được đẻ ngày 3/4, và tháng 4 có 30 ngày. Đến ngày 1/5, con vật đang ở giai đoạn nào?', 'The time bar shows the days in each stage of a butterfly (made-up numbers). The egg is laid on 3 April, and April has 30 days. Which stage is the animal in on 1 May?', [
          o('Nhộng', 'Pupa', 'Đúng rồi. Ngày thứ 28 nằm trong khoảng 25 đến 37 ngày.', 'Right. Day 28 falls between day 25 and day 37.'),
          o('Sâu', 'Larva', 'Giai đoạn này kết thúc sau 5 + 20 ngày. Con đếm số ngày từ 3/4 đến 1/5.', 'This stage ends after 5 + 20 days. Count the days from 3 April to 1 May.'),
          o('Trứng', 'Egg', 'Giai đoạn này chỉ kéo dài 5 ngày đầu. Con cộng dần các giai đoạn.', 'This stage lasts only the first 5 days. Add up the stages one by one.'),
          o('Bướm trưởng thành', 'Adult butterfly', 'Muốn thành bướm phải qua đủ ba giai đoạn trên thanh. Con cộng cả ba số.', 'To become a butterfly it must finish all three stages on the bar. Add all three numbers.')
        ], 'Từ 3/4 đến 1/5 là 28 ngày. Trứng và sâu mất 25 ngày, thêm nhộng là 37 ngày. Vì 28 nằm giữa 25 và 37 nên đang là nhộng.', 'From 3 April to 1 May is 28 days. Egg and larva take 25 days, and with the pupa 37. Since 28 lies between 25 and 37, it is a pupa.', FIG.cycle),
        q('b7-gr-define-de2', 'find-error', GRO, 1, 'Ruộng lúa đã ngừng cao và bắt đầu trổ bông. Hải nói: “Lúa ngừng cao tức là ngừng phát triển.” Hải sai ở đâu?', 'A rice field has stopped getting taller and starts to flower. Hai says, “It has stopped growing taller, so it has stopped developing.” What is wrong?', [
          o('Bông lúa là cơ quan mới, tức là lúa vẫn phát triển', 'The flower heads are new organs, so it still develops', 'Đúng rồi. Có cơ quan mới là dấu hiệu của phát triển.', 'Right. A new organ is a sign of development.'),
          o('Lúa vẫn cao lên mỗi ngày mà mắt thường không thấy', 'The rice still grows taller each day, just unseen', 'Đề cho biết lúa đã ngừng cao. Con xem trên cây có gì mới xuất hiện.', 'The question says it has stopped getting taller. Look for what is new on the plant.'),
          o('Trổ bông chỉ là sinh trưởng, vì bông làm cây nặng hơn', 'Flowering is only growth, as it makes the plant heavier', 'Nặng thêm là sinh trưởng. Nhưng xuất hiện một cơ quan chưa từng có thì gọi là gì?', 'Getting heavier is growth. But what do we call it when a brand-new organ appears?'),
          o('Hải nói đúng, vì phát triển nghĩa là cao và to lên', 'Hai is right, as development means getting bigger', 'Cao và to lên là sinh trưởng. Phát triển còn gồm việc khác nữa.', 'Getting taller and bigger is growth. Development includes something more.')
        ], 'Phát triển gồm cả việc tế bào phân hoá và cơ quan mới xuất hiện. Lúa trổ bông là dấu hiệu rõ của phát triển.', 'Development includes cells becoming specialised and new organs appearing. Rice coming into flower is a clear sign of it.'),
        q('b7-gr-meristem-de1', 'compute', GRO, 2, 'Rễ đậu non được vạch thành bốn khoảng bằng nhau. Hình ghi độ dài từng khoảng lúc đầu và sau 2 ngày (số giả sử), hạt ở bên trái. Kết quả cho biết điều gì?', 'A young bean root is marked into four equal parts. The figure gives each length at the start and after 2 days (made-up numbers), with the seed on the left. What does the result show?', [
          o('Rễ dài ra nhiều nhất ở phần gần đỉnh rễ', 'The root lengthens most near its tip', 'Đúng rồi. Khoảng xa hạt nhất dài thêm nhiều nhất.', 'Right. The part farthest from the seed gained the most length.'),
          o('Rễ dài ra đều như nhau ở cả bốn khoảng', 'The root lengthens equally in all four parts', 'Nếu dài đều thì bốn khoảng vẫn bằng nhau. Con so các số ở hàng dưới.', 'If so, the four parts would still be equal. Compare the numbers in the lower row.'),
          o('Rễ dài ra nhiều nhất ở phần sát hạt đậu', 'The root lengthens most right next to the seed', 'Khoảng sát hạt vẫn 2 mm như lúc đầu. Con xem khoảng nào thay đổi nhiều nhất.', 'The part next to the seed is still 2 mm. See which part changed most.'),
          o('Rễ chỉ to ra, còn chiều dài vẫn như cũ', 'The root only thickens and stays the same length', 'Con cộng bốn khoảng lúc đầu và sau 2 ngày rồi so hai tổng.', 'Add up the four parts at the start and after 2 days, then compare.')
        ], 'Khoảng ngoài cùng dài từ 2 mm lên 9 mm, hai khoảng gần hạt không đổi. Mô phân sinh ở đỉnh rễ làm rễ dài ra.', 'The outermost part goes from 2 mm to 9 mm, while the two near the seed do not change. The meristem at the root tip makes the root longer.', FIG.root),
        q('b7-gr-meristem-de2', 'what-if', GRO, 3, 'Ai đó buộc chặt một vòng dây thép quanh thân cây bàng non, cách đất 1 m. Nếu không ai tháo ra, nhiều năm sau vòng dây sẽ thế nào?', 'Someone ties a tight wire ring round the trunk of a young tropical almond tree, 1 m above the ground. If nobody removes it, what happens after many years?', [
          o('Siết vào thân, vì thân cây to ra', 'It cuts into the trunk, as the trunk thickens', 'Đúng rồi. Đó là việc của mô phân sinh bên.', 'Right. That is the work of the lateral meristem.'),
          o('Lên cao dần, vì thân bị kéo dài ở mọi chỗ', 'It moves up, as the trunk stretches everywhere', 'Thân chỉ dài thêm ở ngọn, nên vòng dây không lên cao. Con nghĩ tới chiều ngang của thân.', 'The trunk lengthens only at the top, so the ring does not rise. Think about its width.'),
          o('Lỏng ra, vì cây cao lên thì thân thon lại', 'It gets loose, as a taller tree has a thinner trunk', 'Cây sống lâu năm có thân lớn dần theo chiều ngang. Con xem việc của mô phân sinh bên.', 'The trunk of a long-lived tree gets wider. Check what the lateral meristem does.'),
          o('Vẫn vừa khít, vì thân cây chỉ cao lên', 'It still fits exactly, as the trunk only gets taller', 'Thân có thêm một kiểu lớn nữa, không chỉ cao lên. Con nhớ lại hai loại mô phân sinh.', 'Trunks grow in one more way, not just taller. Recall the two kinds of meristem.')
        ], 'Mô phân sinh bên làm thân to ra theo chiều ngang, còn vòng thép không giãn nên siết vào thân. Khi buộc cây, cần nới dây định kì.', 'The lateral meristem makes the trunk wider, but the wire cannot stretch, so it cuts in. Ties on trees need loosening from time to time.'),
        q('b7-gr-factors-de1', 'compute', GRO, 0, 'Bốn chậu đậu như nhau, chỉ khác lượng phân bón. Đồ thị ghi chiều cao sau 4 tuần (số giả sử). Nhận xét nào đúng?', 'Four pots of beans are alike except for the fertiliser. The graph shows their height after 4 weeks (made-up numbers). Which statement is true?', [
          o('Bón 6 g thì cây thấp hơn bón 2 g', 'With 6 g the plant is shorter than with 2 g', 'Đúng rồi. Trên đồ thị là 25 cm so với 30 cm.', 'Right. On the graph it is 25 cm against 30 cm.'),
          o('Bón càng nhiều phân thì cây càng cao', 'The more fertiliser, the taller the plant', 'Đồ thị không đi lên mãi. Con xem đoạn cuối.', 'The graph does not keep rising. Look at the last part.'),
          o('Không bón phân thì cây không cao lên', 'With no fertiliser the plant does not grow', 'Chậu bón 0 g vẫn có chiều cao trên đồ thị. Con đọc điểm đầu tiên.', 'The pot with 0 g still has a height on the graph. Read the first point.'),
          o('Bón 4 g hay 6 g thì cây cao như nhau', 'With 4 g or 6 g the plants are equally tall', 'Hai điểm cuối không cùng độ cao. Con gióng từng điểm sang trục đứng.', 'The last two points are not level. Follow each one across to the upright axis.')
        ], 'Bón 2 g cây cao 30 cm, bón 6 g chỉ cao 25 cm. Mỗi yếu tố có một mức thích hợp, thừa chất dinh dưỡng cũng có hại.', 'With 2 g the plant is 30 cm tall, with 6 g only 25 cm. Each factor has a suitable level, and too much nutrient does harm.', FIG.feed),
        q('b7-gr-factors-de2', 'real-world', GRO, 1, 'Mùa rét, hai đàn lợn con cùng giống được ăn như nhau. Đàn ở chuồng kín gió lớn nhanh hơn đàn ở chuồng gió lùa. Vì sao?', 'In cold weather, two groups of piglets of the same breed eat the same amount. Those in a sheltered pen grow faster than those in a draughty pen. Why?', [
          o('Lợn bị rét tốn nhiều năng lượng để giữ ấm hơn', 'Cold piglets use up more energy to keep warm', 'Đúng rồi. Phần dùng để sinh nhiệt nhiều thì phần để lớn lên ít.', 'Right. The more goes into heat, the less is left for growing.'),
          o('Gió lùa làm thức ăn trong máng mất hết chất đạm', 'The draught removes all the protein from the food', 'Gió không lấy đi chất đạm của thức ăn. Con nghĩ xem cơ thể lợn dùng thức ăn vào việc gì.', 'Wind does not take protein out of food. Think what the piglets’ bodies use the food for.'),
          o('Lợn bị rét không còn trao đổi chất nên ngừng lớn', 'Cold piglets stop exchanging matter, so they stop growing', 'Lợn còn sống thì vẫn trao đổi chất. Con tìm xem năng lượng đã dùng vào đâu.', 'Living piglets still exchange matter. Find out where the energy goes.'),
          o('Chuồng kín gió có nhiều ánh sáng nên lợn quang hợp', 'The sheltered pen has more light, so piglets photosynthesise', 'Động vật không quang hợp. Hai chuồng khác nhau ở độ ấm.', 'Animals do not photosynthesise. The pens differ in warmth.')
        ], 'Trời rét, cơ thể dùng nhiều chất hơn để sinh nhiệt nên còn ít cho việc lớn lên. Vì vậy người nuôi che gió, giữ ấm chuồng.', 'In the cold the body uses more food to make heat, leaving less for growing. That is why farmers block the wind and keep pens warm.')
      ]
    },
    {
      id: 'sinh7-bs-sinh-san',
      title: { vi: 'Luyện bổ sung · Sinh sản và sự phối hợp của cơ thể', en: 'More practice · Reproduction and the body working together' },
      goal: GOAL,
      levels: [
        lv('b7-rp-asexual', 'Sinh sản vô tính', 'Asexual reproduction'), lv('b7-rp-flower', 'Hoa, quả và hạt', 'Flowers, fruit and seeds'), lv('b7-rp-control', 'Điều khiển sinh sản', 'Controlling reproduction'),
        lv('b7-wb-organs', 'Các cơ quan phối hợp', 'Organs working together'), lv('b7-wb-whole', 'Cơ thể là một thể thống nhất', 'The body as one whole')
      ],
      questions: [
        q('b7-rp-asexual-de1', 'explain', REP, 2, 'Trong bốn cây con chỉ có một cây được chiết từ cây mẹ, ba cây kia mọc từ hạt. Theo bảng, cây nào là cây chiết?', 'Of four young plants, only one was air-layered from the parent and the other three grew from seed. According to the table, which one was air-layered?', [
          o('Cây 3', 'Plant 3', 'Đúng rồi. Cả màu hoa và dạng quả đều giống cây mẹ.', 'Right. Both the flower colour and the fruit shape match the parent.'),
          o('Cây 1', 'Plant 1', 'Cây này giống màu hoa nhưng khác dạng quả. Con so đủ cả hai cột.', 'This has the same flower colour but a different fruit shape. Compare both columns.'),
          o('Cây 2', 'Plant 2', 'Cây này giống dạng quả nhưng khác màu hoa. Con so đủ cả hai cột.', 'This has the same fruit shape but a different flower colour. Compare both columns.'),
          o('Cây 4', 'Plant 4', 'Cây này khác mẹ ở cả hai đặc điểm. Cây chiết phải giữ đặc điểm của mẹ.', 'This differs from the parent in both features. An air-layered plant keeps them.')
        ], 'Cây chiết mọc từ một phần của cây mẹ nên giống mẹ. Chỉ cây 3 có hoa trắng và quả tròn như cây mẹ.', 'An air-layered plant grows from part of the parent, so it is like the parent. Only plant 3 has white flowers and round fruit.', FIG.clones),
        q('b7-rp-asexual-de2', 'compute', REP, 3, 'Giả sử cứ 3 ngày, mỗi con thuỷ tức nảy một chồi rồi chồi tách thành con mới. Lúc đầu có 1 con và không con nào chết. Sau 12 ngày có bao nhiêu con?', 'Suppose every 3 days each hydra grows one bud that breaks off as a new hydra. There is 1 at the start and none die. How many are there after 12 days?', [
          o('16 con', '16 hydras', 'Đúng rồi. Số con tăng gấp đôi sau mỗi đợt, có 4 đợt.', 'Right. The number doubles in each round, and there are 4 rounds.'),
          o('5 con', '5 hydras', 'Cách này chỉ cho con đầu tiên nảy chồi. Các con mới cũng nảy chồi được.', 'This lets only the first one bud. The new ones can bud too.'),
          o('8 con', '8 hydras', 'Con kiểm tra lại số lần nảy chồi trong 12 ngày, rồi tính số con sau từng lần.', 'Check how many times they bud in 12 days, then work out the number after each time.'),
          o('12 con', '12 hydras', 'Số này là số ngày. Con chia thành từng đợt 3 ngày rồi tính số con sau mỗi đợt.', 'This is the number of days. Split it into 3-day rounds and find the number after each.')
        ], 'Trong 12 ngày có 4 đợt, mỗi đợt số con tăng gấp đôi. Vậy có 1 → 2 → 4 → 8 → 16 con, không cần con bố nào.', 'There are 4 rounds in 12 days and the number doubles each time. So 1 → 2 → 4 → 8 → 16, with no father needed.'),
        q('b7-rp-flower-de1', 'explain', REP, 0, 'Bảng ghi bộ phận của ba bông hoa. Cả ba đều được ong ghé thăm. Bông nào chắc chắn không thể thành quả?', 'The table lists the parts of three flowers. Bees visit all three. Which flower certainly cannot become a fruit?', [
          o('Hoa 1', 'Flower 1', 'Đúng rồi. Hoa này không có nhuỵ nên không có bầu nhuỵ.', 'Right. This flower has no pistil, so it has no ovary.'),
          o('Hoa 2', 'Flower 2', 'Hoa này nhận được hạt phấn do ong mang từ hoa khác. Con nhớ xem quả lớn lên từ bộ phận nào.', 'Bees can bring it pollen from another flower. Recall which part grows into the fruit.'),
          o('Hoa 3', 'Flower 3', 'Hoa này có đủ cả hai bộ phận nên có thể tạo quả.', 'This flower has both parts, so it can make a fruit.'),
          o('Cả ba bông', 'All three', 'Có ong mang hạt phấn, bông nào có bầu nhuỵ vẫn có thể thành quả.', 'With bees bringing pollen, any flower with an ovary can still become a fruit.')
        ], 'Quả do bầu nhuỵ lớn lên mà thành. Hoa 1 chỉ có nhị, không có nhuỵ, nên không thể thành quả.', 'A fruit grows from the ovary in the pistil. Flower 1 has stamens but no pistil, so it cannot become a fruit.', FIG.flower),
        q('b7-rp-flower-de2', 'compute', REP, 1, 'Bầu nhuỵ của một bông hoa có 40 noãn. Quả của nó có 28 hạt (số giả sử). Bao nhiêu phần trăm số noãn đã được thụ tinh?', 'The ovary of a flower has 40 ovules. Its fruit has 28 seeds (made-up numbers). What percentage of the ovules were fertilised?', [
          o('70%', '70%', 'Đúng rồi. Số hạt bằng số noãn đã được thụ tinh.', 'Right. The number of seeds equals the number of fertilised ovules.'),
          o('30%', '30%', 'Số này là phần noãn không thành hạt. Đề hỏi phần đã được thụ tinh.', 'This is the share that did not become seeds. The question asks for the fertilised share.'),
          o('28%', '28%', 'Số này là số hạt, chưa phải tỉ số phần trăm. Con so số hạt với số noãn.', 'This is the number of seeds, not yet a percentage. Compare seeds with ovules.'),
          o('12%', '12%', 'Số này là hiệu của hai số. Con lập tỉ số giữa số hạt và số noãn.', 'This is the difference of the two numbers. Form the ratio of seeds to ovules.')
        ], 'Mỗi noãn được thụ tinh thành một hạt, nên có 28 noãn được thụ tinh. Tỉ lệ là 28 : 40 = 0,7 = 70%.', 'Each fertilised ovule becomes one seed, so 28 ovules were fertilised. The share is 28 : 40 = 0.7 = 70%.'),
        q('b7-rp-control-de1', 'real-world', REP, 2, 'Cá chép chỉ đẻ khi nước trên 15 °C. Đồ thị ghi nhiệt độ nước ao từ tháng 1 đến tháng 5 (số giả sử). Sớm nhất là tháng nào cá có thể đẻ?', 'Carp spawn only when the water is above 15 °C. The graph shows a pond’s temperature from month 1 to month 5 (made-up numbers). What is the earliest month they could spawn?', [
          o('Tháng 3', 'Month 3', 'Đúng rồi. Đây là tháng đầu tiên nước ấm hơn 15 °C.', 'Right. This is the first month the water is warmer than 15 °C.'),
          o('Tháng 1', 'Month 1', 'Tháng này nước lạnh nhất. Con gióng mốc 15 °C sang đồ thị.', 'The water is coldest this month. Follow the 15 °C level across the graph.'),
          o('Tháng 2', 'Month 2', 'Điểm của tháng này vẫn nằm dưới mốc 15 °C một chút.', 'This month’s point is still a little below 15 °C.'),
          o('Tháng 4', 'Month 4', 'Tháng này nước đủ ấm, nhưng đề hỏi tháng sớm nhất. Con xem tháng liền trước.', 'The water is warm enough, but the question asks for the earliest month. Check the month before.')
        ], 'Nhiệt độ các tháng là 12, 14, 18, 22 và 26 °C. Tháng đầu tiên trên 15 °C là tháng 3. Biết điều này, người nuôi chủ động cho cá đẻ.', 'The temperatures are 12, 14, 18, 22 and 26 °C. The first month above 15 °C is month 3. Knowing this, farmers can plan the spawning.', FIG.pond),
        q('b7-rp-control-de2', 'explain', REP, 3, 'Giống cà chua X quả to, giống Y chịu hạn tốt. Muốn có giống mới mang cả hai đặc điểm, nên bắt đầu bằng cách nào?', 'Tomato variety X has big fruit and variety Y stands drought well. To get a new variety with both features, how should one begin?', [
          o('Thụ phấn hoa giống Y bằng hạt phấn giống X', 'Pollinate flowers of Y with pollen from X', 'Đúng rồi. Hạt tạo ra sẽ mang đặc điểm của cả hai giống.', 'Right. The seeds formed will carry features of both varieties.'),
          o('Giâm thật nhiều cành giống X trên đất khô', 'Plant many cuttings of X in dry soil', 'Cây giâm giữ nguyên đặc điểm của cây mẹ. Con cần cách để đặc điểm hai giống gặp nhau.', 'Cuttings keep the features of the parent. You need a way to bring both varieties together.'),
          o('Nuôi cấy mô để có hàng nghìn cây giống Y', 'Use tissue culture to get thousands of Y plants', 'Cách này cho rất nhiều cây giống hệt Y. Cây con chưa có đặc điểm của X.', 'This gives many plants just like Y. They would not have the feature of X.'),
          o('Trồng X cạnh Y để rễ hai cây chạm vào nhau', 'Plant X next to Y so that their roots touch', 'Rễ chạm nhau không tạo ra giao tử kết hợp. Con nhớ lại vai trò của hoa.', 'Touching roots do not join gametes. Recall the role of flowers.')
        ], 'Trong sinh sản hữu tính, giao tử đực và cái kết hợp nên con mang đặc điểm của cả hai giống. Sau đó người ta chọn những cây có đủ hai đặc điểm.', 'In sexual reproduction, male and female gametes join, so offspring carry features of both varieties. People then select the plants with both features.'),
        q('b7-wb-organs-de1', 'explain', BOD, 0, 'Đồ thị ghi nhịp tim của một người có đoạn ngồi nghỉ và đoạn chạy (số giả sử). Trong khoảng nào tế bào cơ đang cần nhiều oxygen nhất?', 'The graph shows the heart rate of a person who rests for part of the time and runs for part (made-up numbers). When do the muscle cells need the most oxygen?', [
          o('Từ phút 4 đến phút 6', 'From minute 4 to minute 6', 'Đúng rồi. Nhịp tim cao nhất ở khoảng này.', 'Right. The heart rate is highest in this period.'),
          o('Từ phút 0 đến phút 2', 'From minute 0 to minute 2', 'Đoạn này tim đập chậm và đều, giống lúc ngồi nghỉ.', 'The heart beats slowly and steadily here, as at rest.'),
          o('Từ phút 6 đến phút 8', 'From minute 6 to minute 8', 'Nhịp tim đang giảm nhanh, tức là cơ đã bắt đầu được nghỉ.', 'The heart rate is falling fast, so the muscles have started to rest.'),
          o('Từ phút 8 đến phút 10', 'From minute 8 to minute 10', 'Lúc này nhịp tim gần trở về như ban đầu. Con tìm đoạn nhịp tim cao nhất.', 'The heart rate is nearly back to the start. Look for where it is highest.')
        ], 'Cơ cần nhiều oxygen thì tim đập nhanh để máu chở tới kịp. Từ phút 4 đến phút 6, nhịp tim cao nhất, 140 nhịp mỗi phút.', 'When muscles need more oxygen, the heart beats faster so the blood can bring it. From minute 4 to 6 the rate is highest, 140 beats per minute.', FIG.pulse),
        q('b7-wb-organs-de2', 'compute', BOD, 1, 'Bảng ghi hoạt động của tim một người lớn (số giả sử). Mỗi phút, lượng máu tim bơm lúc chạy gấp mấy lần lúc nghỉ?', 'The table shows how an adult’s heart works (made-up numbers). How many times as much blood does it pump per minute when running as at rest?', [
          o('3 lần', '3 times', 'Đúng rồi. Phải nhân số nhịp với lượng máu mỗi nhịp rồi mới so.', 'Right. Multiply beats by blood per beat first, then compare.'),
          o('2 lần', '2 times', 'Cách này mới so số nhịp. Lượng máu ở mỗi nhịp cũng thay đổi.', 'This compares only the beats. The blood in each beat also changes.'),
          o('1,5 lần', '1.5 times', 'Cách này mới so lượng máu mỗi nhịp. Con tính lượng máu cả phút.', 'This compares only the blood per beat. Work out the blood for a whole minute.'),
          o('3,5 lần', '3.5 times', 'Cách này cộng hai mức tăng. Lượng máu mỗi phút là tích của hai cột.', 'This adds the two increases. Blood per minute is the product of the two columns.')
        ], 'Lúc nghỉ tim bơm 70 · 60 = 4 200 mL, lúc chạy 140 · 90 = 12 600 mL. Ta có 12 600 : 4 200 = 3, nhờ đó cơ nhận thêm nhiều oxygen.', 'At rest the heart pumps 70 · 60 = 4200 mL, running 140 · 90 = 12600 mL. As 12600 : 4200 = 3, the muscles get much more oxygen.', FIG.pump),
        q('b7-wb-whole-de1', 'explain', BOD, 2, 'Một người bị bệnh thận nặng, thận lọc máu rất kém. Vì sao người ấy mệt cả cơ thể chứ không riêng vùng thận?', 'A person has serious kidney disease and the kidneys filter blood very poorly. Why does the whole body feel ill, not just the kidney area?', [
          o('Chất thải ứ lại trong máu và theo máu đi khắp nơi', 'Wastes stay in the blood and travel everywhere with it', 'Đúng rồi. Máu nối thận với mọi nơi trong cơ thể.', 'Right. Blood links the kidneys to every part of the body.'),
          o('Thận yếu nên không bơm được máu đi nuôi cơ thể', 'Weak kidneys cannot pump blood round the body', 'Bơm máu là việc của tim. Con nhớ lại việc của thận.', 'Pumping blood is the job of the heart. Recall what kidneys do.'),
          o('Thận yếu nên không lấy được oxygen từ không khí', 'Weak kidneys cannot take oxygen from the air', 'Lấy oxygen là việc của phổi. Con nghĩ xem máu chưa được lọc sẽ còn lại gì.', 'Taking in oxygen is the job of the lungs. Think what is left in unfiltered blood.'),
          o('Vì các cơ quan khác cũng tự hỏng cùng một lúc', 'Because the other organs fail by themselves at once', 'Bệnh bắt đầu từ một cơ quan. Con tìm đường nối cơ quan ấy với các nơi khác.', 'The illness starts in one organ. Look for what links it to other places.')
        ], 'Thận lọc chất thải ra khỏi máu. Thận hỏng thì chất thải còn trong máu, mà máu tới mọi tế bào, nên cả cơ thể bị ảnh hưởng.', 'Kidneys filter wastes out of the blood. If they fail, wastes stay in the blood, which reaches every cell, so the whole body is affected.'),
        q('b7-wb-whole-de2', 'find-error', BOD, 3, 'Ly hái một cành lá, cắm vào cốc nước, ba ngày sau lá vẫn tươi. Ly nói: “Vậy lá không cần rễ.” Ly bỏ sót điều gì?', 'Ly picks a leafy twig and puts it in a glass of water. Three days later it is still fresh. Ly says, “So leaves do not need roots.” What has Ly missed?', [
          o('Cốc nước đang tạm làm thay việc của rễ', 'The glass of water is doing the roots’ job for now', 'Đúng rồi. Bình thường rễ mới là nơi lấy nước cho lá.', 'Right. Normally it is the roots that get water for the leaves.'),
          o('Lá tươi vì đã mọc rễ mới ngay lúc vừa hái', 'The leaves are fresh as new roots grew at once', 'Rễ không thể mọc ngay lúc vừa hái. Con xem cành đang lấy nước từ đâu.', 'Roots cannot grow the moment it is picked. See where the twig gets its water.'),
          o('Lá đã hái rời thì không còn tế bào nào sống', 'Once picked, the leaves have no living cells', 'Lá còn tươi thì tế bào vẫn đang sống. Con nghĩ xem thứ gì đang nuôi chúng.', 'Fresh leaves still have living cells. Think what is keeping them going.'),
          o('Lá chỉ cần ánh sáng, không cần thêm nước', 'Leaves need only light and no water at all', 'Nếu bỏ cốc nước đi thì lá sẽ héo rất nhanh. Con xem bộ phận nào thường đưa nước lên lá.', 'Without the water the leaves would soon wilt. Which part normally sends water up?')
        ], 'Trên cây, rễ hút nước và chất khoáng đưa lên lá. Cành cắm cốc chỉ có nước nên sống tạm. Các cơ quan của cây cần phối hợp với nhau.', 'On the plant, roots take in water and minerals and send them to the leaves. A twig in plain water only lasts for a while. The organs of a plant need one another.')
      ]
    }
  ];

  KL.sinh7BoSungDrills = SETS;
  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc7: KL.sinh7BoSungDrills };
})(typeof window !== 'undefined' ? window : globalThis);
