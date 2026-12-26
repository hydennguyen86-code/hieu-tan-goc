/* Thi thử tháng 1 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương V (Bài 16–17) năng lượng với cuộc sống;
 * Chương VII (Bài 22–25) hợp chất hữu cơ, alkane, alkene, nguồn nhiên liệu.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q04, q05, q08, q12, q14, q18, q19, q20, tl2.
 * tests/exams-khtn9-t1.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Đáp án đúng viết đầu tiên trong options; at là vị trí hiện ra của đáp án đó (0 = A … 3 = D). review: bài mở bằng link "Xem lại bài". */
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, cls, rx) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, stroke, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 6, by + ux * 6], [bx + uy * 6, by - ux * 6]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
  }
  /** Bảng: x, y là các mép cột, hàng; ô là chuỗi, [vi, en] hoặc [vi, en, vi2, en2] (hai dòng). */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var cx = (x[c] + x[c + 1]) / 2, cy = (y[r] + y[r + 1]) / 2;
        s += rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r === 0 || c === 0 ? FILL : '#fff', SOFT);
        if (typeof v === 'string') v = [v, v];
        var two = v.length > 2;
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3], { weight: 500, color: SOFT }) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: năng lượng và CO₂ giữa Mặt Trời, cỏ, thỏ ---------- */
  var figFlow = (function () {
    function tag(x, y, n) { return circle(x, y, 15, '#fff', INK, 'tag') + label(x, y, String(n)); }
    var s = circle(66, 50, 34, '#fde68a', AMBER, 'sun') + label(112, 26, 'Mặt Trời', 'The Sun', { anchor: 'start' });
    s += rect(16, 152, 100, 52, '#dcfce7', GREEN, 'box', 8) + label(66, 178, 'Cỏ', 'Grass') + rect(284, 152, 100, 52, '#fee2e2', RED, 'box', 8) + label(334, 178, 'Thỏ', 'Rabbit');
    s += arrow(66, 88, 66, 148, AMBER, 'flow') + arrow(120, 164, 280, 164, AMBER, 'flow') + arrow(280, 194, 120, 194, BLUE, 'flow') + arrow(320, 148, 106, 62, RED, 'flow');
    s += tag(66, 116, 1) + tag(200, 162, 2) + tag(200, 196, 3) + tag(213, 105, 4);
    [['1: năng lượng của nắng tới cỏ', '1: sunlight energy to grass'], ['2: năng lượng trong thức ăn', '2: energy in food'], ['3: khí CO₂ thỏ thở ra', '3: CO₂ the rabbit breathes out'], ['4: nhiệt thỏ toả ra', '4: heat the rabbit gives off']].forEach(function (t, i) { s += label(16, 238 + i * 28, t[0], t[1], { anchor: 'start', weight: 600 }); });
    return fig(340, s, 'Sơ đồ có bốn mũi tên. 1: năng lượng của nắng đi từ Mặt Trời tới cỏ. 2: năng lượng trong thức ăn đi từ cỏ tới thỏ. 3: khí CO₂ đi từ thỏ tới cỏ. 4: nhiệt đi từ thỏ tới Mặt Trời.',
      'A diagram with four arrows. 1: sunlight energy goes from the Sun to grass. 2: energy in food goes from grass to a rabbit. 3: CO₂ goes from the rabbit to grass. 4: heat goes from the rabbit to the Sun.');
  })();

  /* ---------- q02: các khoản trong giá bán 1 tấn than ---------- */
  var figPrice = fig(256, table([20, 236, 380], [16, 60, 104, 148, 192, 236], [
    [['Khoản', 'Item'], ['Nghìn đồng', '1000 dong']],
    [['Đào than', 'Digging'], '900'], [['Chở than', 'Transport'], '350'], [['Xử lí ô nhiễm', 'Pollution control'], '150'], [['Thuế', 'Tax'], '200']
  ]), 'Bảng giá bán 1 tấn than, tính bằng nghìn đồng. Đào than: 900. Chở than: 350. Xử lí ô nhiễm: 150. Thuế: 200.',
  'A table of the price of 1 tonne of coal in thousand dong. Digging: 900. Transport: 350. Pollution control: 150. Tax: 200.');

  /* ---------- q04: CO₂ cho 1 kWh điện, 1 g = 0,22 đơn vị ---------- */
  var CO2 = [['Than', 'Coal', 820], ['Mặt Trời', 'Solar', 48], ['Gió', 'Wind', 11]];
  var figCO2 = (function () {
    var Y = 236, s = label(20, 22, 'Gam CO₂ cho 1 kWh điện', 'Grams of CO₂ per kWh', { anchor: 'start' });
    CO2.forEach(function (b, i) {
      var x = 50 + i * 115, h = b[2] * 0.22;
      s += rect(x, Y - h, 70, h, i ? '#bbf7d0' : '#94a3b8', SOFT, 'co2') + label(x + 35, i ? Y - h - 16 : Y - h / 2, String(b[2])) + label(x + 35, Y + 20, b[0], b[1]);
    });
    return fig(272, s + line(30, Y, 380, Y, INK, 3), 'Biểu đồ cột: lượng CO₂ thải ra cho 1 kWh điện. Than: 820 g. Mặt Trời: 48 g. Gió: 11 g.', 'A bar chart of CO₂ given off per kWh of electricity. Coal: 820 g. Solar: 48 g. Wind: 11 g.');
  })();

  /* ---------- q05: bốn vị trí đặt trạm điện gió ---------- */
  var figSites = fig(256, table([14, 84, 172, 272, 386], [16, 60, 104, 148, 192, 236], [
    [['Nơi', 'Site'], ['Gió', 'Wind'], ['Chim', 'Birds'], ['Kéo dây', 'Cable']],
    ['1', '8 m/s', ['nhiều', 'many'], '5 km'], ['2', '3 m/s', ['ít', 'few'], '5 km'], ['3', '8 m/s', ['ít', 'few'], '6 km'], ['4', '8 m/s', ['ít', 'few'], '60 km']
  ]), 'Bảng bốn nơi: tốc độ gió trung bình, số chim bay qua, chiều dài dây điện phải kéo. Nơi 1: 8 m/s, nhiều chim, 5 km. Nơi 2: 3 m/s, ít chim, 5 km. Nơi 3: 8 m/s, ít chim, 6 km. Nơi 4: 8 m/s, ít chim, 60 km.',
  'A table of four sites: average wind speed, birds flying past, length of cable needed. Site 1: 8 m/s, many birds, 5 km. Site 2: 3 m/s, few birds, 5 km. Site 3: 8 m/s, few birds, 6 km. Site 4: 8 m/s, few birds, 60 km.');

  /* ---------- q08: bốn khung carbon, chưa vẽ H ---------- */
  var FRAMES = [
    ['X', 100, [[-68, 0], [-34, -20], [0, 0], [34, -20], [68, 0]], [[0, 1], [1, 2], [2, 3], [3, 4]]],
    ['Y', 300, [[-51, 6], [-17, -14], [17, 6], [51, -14], [-17, -50]], [[0, 1], [1, 2], [2, 3], [1, 4]]],
    ['Z', 100, [[0, 0], [-42, 0], [42, 0], [0, -40], [0, 40]], [[0, 1], [0, 2], [0, 3], [0, 4]]],
    ['T', 300, [0, 1, 2, 3, 4].map(function (k) { var a = (-90 + 72 * k) * Math.PI / 180; return [38 * Math.cos(a), 38 * Math.sin(a)]; }), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]]
  ];
  var figFrames = (function () {
    var s = line(200, 12, 200, 288, GRID, 2) + line(12, 140, 388, 140, GRID, 2);
    FRAMES.forEach(function (m, i) {
      var cx = m[1], cy = i < 2 ? 78 : 214, g = '';
      m[3].forEach(function (b) { g += line(cx + m[2][b[0]][0], cy + m[2][b[0]][1], cx + m[2][b[1]][0], cy + m[2][b[1]][1], SOFT, 3, 'bond'); });
      m[2].forEach(function (p) { g += circle(cx + p[0], cy + p[1], 13, '#334155', null, 'atom'); });
      s += '<g class="frame" data-n="' + m[0] + '">' + g + '</g>' + label(cx - 78, cy - 46, m[0], m[0], { color: BLUE });
    });
    return fig(296, s, 'Bốn khung, mỗi khung có 5 nguyên tử C nối nhau bằng liên kết đơn. X: một mạch thẳng. Y: mạch bốn C có một C gắn thêm ở bên. Z: một C ở giữa nối với bốn C. T: năm C khép thành vòng.',
      'Four frames, each with 5 C atoms joined by single bonds. X: a straight chain. Y: a chain of four C with one more C attached at the side. Z: one C in the middle joined to four C. T: five C closed into a ring.');
  })();

  /* ---------- q12: khối lượng phân tử của bốn alkane đầu, 1 C = 60 đơn vị ngang, 1 amu = 2 đơn vị dọc ---------- */
  var figMass = (function () {
    var X = 60, Y = 208, s = '';
    [20, 40, 60, 80].forEach(function (m) { s += line(X, Y - m * 2, 370, Y - m * 2, GRID, 2) + label(X - 10, Y - m * 2, String(m), '', { anchor: 'end', weight: 500 }); });
    s += line(X, Y, 380, Y, INK, 3) + line(X, Y, X, 30, INK, 3) + label(20, 16, 'Khối lượng phân tử (amu)', 'Molecular mass (amu)', { anchor: 'start' });
    [1, 2, 3, 4].forEach(function (n) { s += circle(X + n * 60, Y - (14 * n + 2) * 2, 7, BLUE, null, 'point') + label(X + n * 60, Y + 20, String(n), '', { weight: 500 }); });
    return fig(270, s + label(216, 252, 'Số nguyên tử C', 'Number of C atoms'), 'Đồ thị có bốn chấm. Trục ngang là số nguyên tử C từ 1 đến 4, trục dọc là khối lượng phân tử. Bốn chấm ứng với 16, 30, 44 và 58 amu.',
      'A graph with four dots. The horizontal axis is the number of C atoms from 1 to 4 and the vertical axis is molecular mass. The dots are at 16, 30, 44 and 58 amu.');
  })();

  /* ---------- q14: CH₂=CH–CH₂–CH=CH₂ ---------- */
  var figDiene = (function () {
    var T = ['CH₂', 'CH', 'CH₂', 'CH', 'CH₂'], s = '';
    T.forEach(function (t, i) {
      var x = 44 + i * 78;
      s += label(x, 60, t);
      if (i < 4) s += i % 3 === 0 ? line(x + 25, 55, x + 53, 55, INK, 3, 'double') + line(x + 25, 65, x + 53, 65, INK, 3) : line(x + 25, 60, x + 53, 60, INK, 3, 'single');
    });
    return fig(116, s, 'Công thức cấu tạo của chất X: năm nhóm nối thành một hàng, CH₂ nối đôi CH, CH nối đơn CH₂, CH₂ nối đơn CH, CH nối đôi CH₂.', 'The structural formula of X: five groups in a row, CH₂ double bond CH, CH single bond CH₂, CH₂ single bond CH, CH double bond CH₂.');
  })();

  /* ---------- q18: ba lớp trong mỏ dầu, 1 m = 0,25 đơn vị, mép trên lớp 1 sâu 2 000 m ---------- */
  var figWells = (function () {
    var y = function (d) { return 96 + (d - 2000) * 0.25; }, s = rect(20, 40, 360, y(2000) - 40, '#a8a29e', null, 'rock');
    s += rect(20, y(2000), 360, 40, '#fef9c3', SOFT, 'layer') + rect(20, y(2160), 360, 64, '#d6b98c', SOFT, 'layer') + rect(20, y(2416), 360, 46, '#bae6fd', SOFT, 'layer');
    [[1, 2080], [2, 2288], [3, 2508]].forEach(function (l) { s += label(330, y(l[1]), 'Lớp ' + l[0], 'Layer ' + l[0]); });
    [['P', 70, 2100], ['Q', 150, 2500], ['R', 230, 2300]].forEach(function (w) { s += line(w[1], 34, w[1], y(w[2]), INK, 6, 'well') + circle(w[1], y(w[2]), 6, RED, null, 'tip') + label(w[1], 18, w[0]); });
    return fig(256, s, 'Mặt cắt một mỏ dầu có ba lớp nằm chồng lên nhau trong đá xốp, lớp 1 trên cùng, lớp 3 dưới cùng. Đầu giếng P nằm trong lớp 1, đầu giếng Q trong lớp 3, đầu giếng R trong lớp 2.',
      'A section through an oil field with three layers on top of each other in porous rock, layer 1 at the top and layer 3 at the bottom. Well P ends in layer 1, well Q in layer 3 and well R in layer 2.');
  })();

  /* ---------- q19: tháp chưng cất có ba cửa ---------- */
  var figTower = (function () {
    var s = rect(40, 24, 110, 212, '#e2e8f0', INK, 'tower', 20);
    s += label(95, 48, 'Mát', 'Cool', { color: BLUE }) + label(95, 214, 'Nóng', 'Hot', { color: RED });
    [72, 126, 180].forEach(function (y, i) { s += arrow(152, y, 196, y, INK, 'out') + label(204, y, 'Cửa ' + (i + 1), 'Outlet ' + (i + 1), { anchor: 'start' }); });
    return fig(256, s, 'Tháp chưng cất dầu thô, phần đỉnh mát, phần đáy nóng. Ba cửa lấy chất ra: cửa 1 gần đỉnh, cửa 2 ở giữa, cửa 3 gần đáy.', 'A crude oil distillation tower, cool at the top and hot at the bottom. It has three outlets: outlet 1 near the top, outlet 2 in the middle, outlet 3 near the bottom.');
  })();

  /* ---------- q20: xếp nhiên liệu theo thể ---------- */
  var figFuel = fig(256, table([20, 90, 270, 380], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Nhiên liệu', 'Fuel'], ['Thể', 'State']],
    ['1', ['Than đá', 'Coal'], ['Rắn', 'Solid']], ['2', ['Ethanol', 'Ethanol'], ['Khí', 'Gas']], ['3', ['Khí thiên nhiên', 'Natural gas'], ['Khí', 'Gas']], ['4', ['Dầu diesel', 'Diesel'], ['Lỏng', 'Liquid']]
  ]), 'Bảng của Quân. Dòng 1: than đá, rắn. Dòng 2: ethanol, khí. Dòng 3: khí thiên nhiên, khí. Dòng 4: dầu diesel, lỏng.', 'Quan’s table. Row 1: coal, solid. Row 2: ethanol, gas. Row 3: natural gas, gas. Row 4: diesel, liquid.');

  /* ---------- tl2: điện làm ra mỗi ngày của bản, 1 kWh = 0,3 đơn vị ---------- */
  var figVillage = (function () {
    var Y = 216, s = rect(16, 12, 20, 20, '#93c5fd', SOFT) + label(44, 22, 'Thuỷ điện', 'Hydro', { anchor: 'start' }) + rect(206, 12, 20, 20, '#fde68a', SOFT) + label(234, 22, 'Mặt Trời', 'Solar', { anchor: 'start' });
    [['Mùa mưa', 'Rainy season', 420, 80, 70], ['Mùa khô', 'Dry season', 120, 200, 240]].forEach(function (m) {
      var a = m[2] * 0.3, b = m[3] * 0.3;
      s += rect(m[4], Y - a, 90, a, '#93c5fd', SOFT, 'hydro') + rect(m[4], Y - a - b, 90, b, '#fde68a', SOFT, 'solar') + label(m[4] + 45, Y - a / 2, String(m[2])) + label(m[4] + 45, Y - a - b / 2, String(m[3])) + label(m[4] + 45, Y + 20, m[0], m[1]);
    });
    return fig(252, s + line(40, Y, 360, Y, INK, 3), 'Biểu đồ cột chồng, số kWh điện làm ra mỗi ngày. Mùa mưa: thuỷ điện 420, Mặt Trời 80. Mùa khô: thuỷ điện 120, Mặt Trời 200.', 'A stacked bar chart of kWh made each day. Rainy season: hydro 420, solar 80. Dry season: hydro 120, solar 200.');
  })();

  var ES = 'p9-energy-sources', OA = 'c9-organic-alkanes', AL = 'c9-alkenes', FU = 'c9-fuels';

  var groups = [
    { title: { vi: 'Phần 1 · Năng lượng với cuộc sống (Bài 16–17)', en: 'Part 1 · Energy in our lives (Lessons 16–17)' }, items: [
      // q01 · thông hiểu · nhiệt toả đi, không quay về Mặt Trời
      q('q01', 'find-error', ES, 3,
        'Hà vẽ đường đi của năng lượng và khí CO₂ trên một bãi cỏ. Mũi tên nào vẽ sai?',
        'Ha draws how energy and CO₂ move on a patch of grass. Which arrow is wrong?',
        [
          o('Mũi tên 4', 'Arrow 4', 'Nhiệt thỏ toả ra tản dần đi, không gom lại rồi về Mặt Trời.', 'The heat the rabbit gives off spreads away. It does not gather and return to the Sun.'),
          o('Mũi tên 1', 'Arrow 1', 'Cỏ cần thứ này để quang hợp. Con xem lại các mũi tên còn lại.', 'Grass needs this for photosynthesis. Check the other arrows.'),
          o('Mũi tên 2', 'Arrow 2', 'Thỏ ăn cỏ nên nhận năng lượng cất trong cỏ. Con tìm mũi tên khác.', 'The rabbit eats grass and gets the energy stored in it. Look for another arrow.'),
          o('Mũi tên 3', 'Arrow 3', 'Thỏ hô hấp thải ra khí này, cỏ lại lấy vào. Chất thì quay vòng được.', 'The rabbit breathes this gas out and grass takes it in. Matter can go round in a cycle.')
        ],
        'Nước và CO₂ đi vòng, còn năng lượng thì toả dần thành nhiệt ra vũ trụ. Vì vậy Trái Đất luôn cần nắng mới.',
        'Water and CO₂ go round, but energy slowly leaves as heat into space. That is why the Earth always needs new sunlight.', figFlow),
      // q02 · vận dụng · 900 × 40% = 360; 360 : 1 600 = 22,5%
      q('q02', 'compute', ES, 1,
        'Bảng ghi các khoản tạo nên giá bán 1 tấn than (giả sử). Lớp than dễ lấy đã cạn, phải đào sâu hơn nên khoản đào than tăng 40%. Các khoản khác giữ nguyên. Giá bán phải tăng bao nhiêu phần trăm?',
        'The table shows what makes up the price of 1 tonne of coal (made-up). The easy coal has run out, so miners dig deeper and the digging cost rises by 40%. The other items stay the same. By what per cent must the price rise?',
        [
          o('22,5%', '22.5%', 'Khoản đào tăng 360 nghìn đồng, so với giá cũ là 1 600 nghìn đồng.', 'Digging costs 360 thousand dong more, compared with the old price of 1 600 thousand dong.'),
          o('40%', '40%', 'Số này chỉ đúng cho một khoản. Con tính số tiền tăng rồi so với cả giá bán.', 'This is right for one item only. Find the extra money, then compare it with the whole price.'),
          o('56,25%', '56.25%', 'Số này là phần của khoản đào trong giá cũ. Con tính xem khoản ấy tăng thêm bao nhiêu tiền.', 'This is the share of digging in the old price. Work out how much extra money digging needs.'),
          o('10%', '10%', 'Cách này chia đều 40% cho bốn khoản. Bốn khoản không bằng nhau, con cộng lại để có giá cũ.', 'This shares 40% equally among four items. They are not equal, so add them to get the old price.')
        ],
        'Tiền tăng thêm: 900 · 40 : 100 = 360. Giá cũ: 900 + 350 + 150 + 200 = 1 600. Tỉ lệ tăng: 360 : 1 600 = 22,5%.',
        'Extra money: 900 · 40 ÷ 100 = 360. Old price: 900 + 350 + 150 + 200 = 1 600. The rise: 360 ÷ 1 600 = 22.5%.', figPrice),
      // q03 · thông hiểu · than có gốc từ cây
      q('q03', 'connect', ES, 0,
        'Đào giếng, người ta gặp một lớp đá rất cổ, trong đó in rõ hình lá và thân cây bị nén chặt. Ở vùng này dễ có loại nhiên liệu hoá thạch nào nhất?',
        'While digging a well, people find a very old layer of rock with clear prints of leaves and squashed tree trunks. Which fossil fuel is this area most likely to have?',
        [
          o('Than mỏ', 'Coal', 'Than do cây cối thời cổ bị vùi sâu, nén chặt qua hàng triệu năm mà thành.', 'Coal comes from ancient plants buried deep and squeezed for millions of years.'),
          o('Dầu mỏ', 'Crude oil', 'Loại này chủ yếu do sinh vật biển bé li ti để lại. Con xem dấu vết trong đá là của gì.', 'This comes mostly from tiny sea creatures. Look at what left the prints in the rock.'),
          o('Urani', 'Uranium', 'Chất này dùng cho điện hạt nhân, không do xác sinh vật tạo thành. Con đọc lại dấu vết trong đá.', 'This is used for nuclear power and does not come from living things. Look at the prints again.'),
          o('Biogas', 'Biogas', 'Khí này ủ từ phân, rác trong vài tuần, không phải hoá thạch. Con nghĩ tới rừng cổ bị vùi.', 'This gas is made from manure and waste in weeks, so it is not a fossil fuel. Think of a buried forest.')
        ],
        'Rừng cổ bị vùi thành than. Sinh vật biển bé li ti thì thành dầu mỏ và khí thiên nhiên.',
        'Buried ancient forests became coal. Tiny sea creatures became oil and natural gas.'),
      // q04 · vận dụng · 100 × (820 − 11) = 80 900 g
      q('q04', 'compute', ES, 2,
        'Mỗi tháng nhà Diệp dùng 100 kWh điện. Giả sử toàn bộ số điện ấy đổi từ điện than sang điện gió. Theo biểu đồ, mỗi tháng bớt thải bao nhiêu kilôgam CO₂?',
        'Diep’s family uses 100 kWh of electricity a month. Suppose all of it changes from coal power to wind power. According to the chart, how many kilograms of CO₂ are saved each month?',
        [
          o('80,9 kg', '80.9 kg', 'Mỗi kWh bớt được 820 − 11 = 809 g, nhân với 100 rồi đổi ra kilôgam.', 'Each kWh saves 820 − 11 = 809 g. Multiply by 100 and change to kilograms.'),
          o('82 kg', '82 kg', 'Cách này coi điện gió không thải chút nào. Con xem lại cột của gió.', 'This treats wind power as giving off nothing. Look at the wind bar again.'),
          o('77,2 kg', '77.2 kg', 'Số này lấy nhầm cột bên cạnh cột gió. Con dò lại tên dưới mỗi cột.', 'This uses the bar next to wind. Check the name under each bar.'),
          o('83,1 kg', '83.1 kg', 'Cách này cộng hai cột lại. Muốn biết bớt được bao nhiêu thì con làm phép gì?', 'This adds the two bars. What do you do to find how much is saved?')
        ],
        '100 · (820 − 11) = 80 900 g = 80,9 kg. Điện gió vẫn có phần thải nhỏ, do làm máy và dựng trạm.',
        '100 · (820 − 11) = 80 900 g = 80.9 kg. Wind power still has a small share, from making the machines and building the farm.', figCO2),
      // q05 · vận dụng · đọc bảng ba điều kiện
      q('q05', 'real-world', ES, 2,
        'Bảng ghi bốn nơi có thể đặt trạm điện gió (giả sử). Tỉnh muốn làm ra nhiều điện, ít hại chim và đỡ tốn tiền kéo dây. Nên chọn nơi nào?',
        'The table shows four possible sites for a wind farm (made-up). The province wants plenty of electricity, little harm to birds and low cable costs. Which site is best?',
        [
          o('Nơi 3', 'Site 3', 'Gió mạnh, ít chim bay qua, dây chỉ dài hơn chỗ gần nhất 1 km.', 'Strong wind, few birds, and a cable only 1 km longer than the shortest.'),
          o('Nơi 1', 'Site 1', 'Gió mạnh, dây ngắn, nhưng con xem cột nói về chim.', 'Strong wind and a short cable, but look at the birds column.'),
          o('Nơi 2', 'Site 2', 'Chỗ này ít chim, dây ngắn. Con so gió ở đây với các nơi khác.', 'Few birds and a short cable. Compare the wind here with the other sites.'),
          o('Nơi 4', 'Site 4', 'Gió và chim đều ổn. Con xem cột cuối cùng của bảng.', 'Wind and birds are both fine. Look at the last column.')
        ],
        'Năng lượng tái tạo vẫn đụng tới môi trường, như cánh quạt có thể làm chết chim. Chọn đúng chỗ thì bớt được phần hại.',
        'Renewable energy still affects nature; for example, blades can kill birds. Choosing the right place reduces the harm.', figSites),
      // q06 · vận dụng · 5 × 51 × 4 × 30 : 1 000 = 30,6 kWh
      q('q06', 'compute', ES, 1,
        'Quán ăn thay 5 bóng sợi đốt 60 W bằng 5 bóng LED 9 W sáng như nhau (giả sử). Mỗi bóng bật 4 giờ một ngày. Trong 30 ngày, quán bớt dùng bao nhiêu kWh điện?',
        'A small restaurant swaps 5 filament bulbs of 60 W for 5 LED bulbs of 9 W that are just as bright (made-up). Each is on for 4 hours a day. How many kWh does it save in 30 days?',
        [
          o('30,6 kWh', '30.6 kWh', 'Mỗi bóng bớt 51 W, năm bóng bớt 255 W, chạy tổng cộng 120 giờ.', 'Each bulb saves 51 W, five save 255 W, and they run for 120 hours in all.'),
          o('36 kWh', '36 kWh', 'Số này là điện của năm bóng cũ. Bóng mới vẫn tốn một ít điện, con trừ đi.', 'This is what the five old bulbs use. The new ones still use a little, so subtract it.'),
          o('5,4 kWh', '5.4 kWh', 'Số này là điện năm bóng mới dùng. Con so với điện của năm bóng cũ.', 'This is what the five new bulbs use. Compare it with the old ones.'),
          o('6,12 kWh', '6.12 kWh', 'Số này mới tính cho một bóng. Con đọc lại xem quán thay mấy bóng.', 'This is for one bulb only. Check how many bulbs were swapped.')
        ],
        '5 · (60 − 9) = 255 W = 0,255 kW. Thời gian: 4 · 30 = 120 giờ. Bớt được 0,255 · 120 = 30,6 kWh mà quán vẫn sáng như cũ.',
        '5 · (60 − 9) = 255 W = 0.255 kW. Time: 4 · 30 = 120 hours. The saving is 0.255 · 120 = 30.6 kWh, and the place is just as bright.')
    ] },
    { title: { vi: 'Phần 2 · Hợp chất hữu cơ và alkane (Bài 22–23)', en: 'Part 2 · Organic compounds and alkanes (Lessons 22–23)' }, items: [
      // q07 · nhận biết
      q('q07', 'explain', OA, 0,
        'Dãy nào gồm toàn hợp chất hữu cơ?',
        'Which list has only organic compounds?',
        [
          o('CH₄, C₂H₅OH, CH₃Cl', 'CH₄, C₂H₅OH, CH₃Cl', 'Cả ba đều là hợp chất của carbon và không thuộc nhóm ngoại lệ.', 'All three are carbon compounds and none is an exception.'),
          o('C₂H₆, CO₂, C₃H₈', 'C₂H₆, CO₂, C₃H₈', 'Có carbon thôi chưa đủ. Con tìm trong dãy một oxide của carbon.', 'Having carbon is not enough. Look for an oxide of carbon in the list.'),
          o('C₂H₄, CaCO₃, C₆H₆', 'C₂H₄, CaCO₃, C₆H₆', 'Trong dãy có một muối carbonate. Con nhớ lại muối này được xếp vào nhóm nào.', 'This list has a carbonate salt. Recall which group it belongs to.'),
          o('CO, CH₃NH₂, C₄H₁₀', 'CO, CH₃NH₂, C₄H₁₀', 'Con xem chất đầu tiên. Đó là chất khí sinh ra khi nhiên liệu cháy thiếu oxygen.', 'Look at the first one. It is the gas made when fuel burns without enough oxygen.')
        ],
        'Hợp chất của carbon hầu hết là hữu cơ. CO, CO₂ và muối carbonate là ngoại lệ, được xếp vào vô cơ.',
        'Most carbon compounds are organic. CO, CO₂ and carbonates are exceptions and count as inorganic.'),
      // q08 · vận dụng · X, Y, Z: C₅H₁₂; T: C₅H₁₀
      q('q08', 'connect', OA, 3,
        'Hình vẽ khung carbon của bốn hydrocarbon, chưa vẽ các nguyên tử H. Mọi liên kết đều là liên kết đơn. Chất nào có ít nguyên tử H nhất?',
        'The picture shows the carbon frames of four hydrocarbons, without the H atoms. All bonds are single. Which one has the fewest H atoms?',
        [
          o('Chất T', 'Substance T', 'Mỗi C trong vòng đã nối với hai C khác, chỉ còn chỗ cho hai H.', 'Each C in the ring is joined to two others, leaving room for only two H.'),
          o('Chất X', 'Substance X', 'Hai C ở đầu mạch mỗi C mang ba H. Con cộng đủ năm C rồi so với các hình khác.', 'The two end C atoms carry three H each. Add up all five C and compare.'),
          o('Chất Y', 'Substance Y', 'Hình này có ba C ở đầu, mỗi C mang ba H. Con cộng tiếp hai C còn lại.', 'This has three end C atoms with three H each. Add the other two C.'),
          o('Chất Z', 'Substance Z', 'C ở giữa không mang H nào, nhưng bốn C quanh nó mang bao nhiêu? Con cộng lại.', 'The middle C has no H, but how many do the four around it have? Add them up.')
        ],
        'C có hoá trị IV. X, Y, Z đều có 12 H (C₅H₁₂). Khi mạch khép thành vòng, hai C ở đầu nối vào nhau nên bớt hai H, còn C₅H₁₀.',
        'C has valency IV. X, Y and Z all have 12 H (C₅H₁₂). When the chain closes into a ring, the two end C atoms join, so two H are lost: C₅H₁₀.', figFrames),
      // q09 · thông hiểu
      q('q09', 'real-world', OA, 1,
        'Nhãn một bình hoá chất chỉ ghi “C₂H₆O”. Cô nói thế chưa đủ để biết trong bình là chất nào. Vì sao?',
        'The label on a container says only “C₂H₆O”. The teacher says this is not enough to know what is inside. Why?',
        [
          o('Các nguyên tử ấy có thể nối theo trật tự khác nhau', 'Those atoms can be joined in different orders', 'Nối khác nhau thì ra chất khác nhau, dù số nguyên tử mỗi loại như nhau.', 'A different order makes a different substance, even with the same numbers of atoms.'),
          o('Công thức chưa cho biết có những nguyên tố nào', 'It does not show which elements are there', 'Ba chữ C, H, O đã nói điều đó rồi. Con nghĩ xem công thức còn giấu điều gì.', 'The letters C, H and O already tell you that. Think about what the formula still hides.'),
          o('Công thức chưa cho biết mỗi loại mấy nguyên tử', 'It does not show how many atoms of each kind', 'Con nhìn các số nhỏ viết dưới. Chúng cho biết điều này rồi.', 'Look at the small numbers. They already tell you this.'),
          o('Carbon trong bình có thể đổi sang hoá trị khác', 'The carbon inside may change its valency', 'Trong chất hữu cơ, carbon luôn có hoá trị IV. Con nghĩ về cách các nguyên tử nối nhau.', 'In organic compounds carbon always has valency IV. Think about how the atoms are joined.')
        ],
        'Công thức phân tử cho biết loại và số nguyên tử. Phải có công thức cấu tạo mới biết nguyên tử nào nối với nguyên tử nào.',
        'A molecular formula shows the kinds and numbers of atoms. You need the structural formula to see which atom is joined to which.'),
      // q10 · vận dụng · n = 0,8 : 0,2 = 4; H₂O = 0,2 × 5 = 1
      q('q10', 'compute', OA, 2,
        'Đốt cháy hoàn toàn 0,2 mol một alkane thì thu được 0,8 mol CO₂. Cùng lúc ấy thu được bao nhiêu mol H₂O?',
        'Burning 0.2 mol of an alkane completely gives 0.8 mol of CO₂. How many mol of H₂O form at the same time?',
        [
          o('1 mol', '1 mol', '0,8 : 0,2 = 4 nên phân tử có 4 C và 10 H. Mỗi phân tử alkane cho 5 phân tử H₂O.', '0.8 ÷ 0.2 = 4, so the molecule has 4 C and 10 H. Each alkane molecule gives 5 of H₂O.'),
          o('0,8 mol', '0.8 mol', 'Cách này coi số mol nước bằng số mol CO₂. Con tìm số H trong phân tử alkane trước.', 'This assumes as much water as CO₂. First find how many H the alkane has.'),
          o('2 mol', '2 mol', 'Số này là số mol nguyên tử H. Mỗi phân tử nước cần mấy nguyên tử H?', 'This is the mol of H atoms. How many H atoms does one water molecule need?'),
          o('0,6 mol', '0.6 mol', 'Cách này lấy hiệu hai số trong đề. Con chia chúng để biết mỗi phân tử có mấy C.', 'This subtracts the two numbers given. Divide them to see how many C each molecule has.')
        ],
        'Số C: 0,8 : 0,2 = 4, vậy chất ấy là C₄H₁₀. Mỗi mol C₄H₁₀ cho 5 mol H₂O, nên 0,2 mol cho 0,2 · 5 = 1 mol.',
        'Number of C: 0.8 ÷ 0.2 = 4, so it is C₄H₁₀. Each mol of C₄H₁₀ gives 5 mol of H₂O, so 0.2 mol gives 0.2 · 5 = 1 mol.'),
      // q11 · thông hiểu · mạch càng dài càng hút nhau mạnh
      q('q11', 'explain', OA, 0,
        'Ba alkane CH₄, C₇H₁₆ và C₃₀H₆₂ được để trong một căn phòng 25 °C. Theo thứ tự ấy, chúng ở thể nào?',
        'Three alkanes, CH₄, C₇H₁₆ and C₃₀H₆₂, are kept in a room at 25 °C. In that order, what states are they in?',
        [
          o('Khí, lỏng, rắn', 'Gas, liquid, solid', 'Mạch càng dài thì các phân tử hút nhau càng mạnh.', 'The longer the chain, the more strongly the molecules attract each other.'),
          o('Rắn, lỏng, khí', 'Solid, liquid, gas', 'Thứ tự này bị ngược. Con nhớ lại methane trong khí thiên nhiên ở thể nào.', 'This order is back to front. Recall the state of methane in natural gas.'),
          o('Khí, khí, lỏng', 'Gas, gas, liquid', 'Con so C₇H₁₆ với chất có trong xăng, và C₃₀H₆₂ với cây nến.', 'Compare C₇H₁₆ with what is in petrol, and C₃₀H₆₂ with a candle.'),
          o('Lỏng, lỏng, rắn', 'Liquid, liquid, solid', 'Chất đầu tiên chỉ có một C, các phân tử hút nhau rất yếu. Con xem lại thể của nó.', 'The first has only one C, so its molecules attract very weakly. Check its state again.')
        ],
        'Mạch ngắn như methane là khí, mạch cỡ xăng là lỏng, mạch rất dài như nến thì rắn.',
        'Short ones like methane are gases, petrol-sized ones are liquids and very long ones like candle wax are solids.'),
      // q12 · đọc đồ thị · M(6) = 14 × 6 + 2 = 86
      q('q12', 'compute', OA, 1,
        'Đồ thị ghi khối lượng phân tử của bốn alkane đầu tiên. Theo quy luật ấy, alkane có 6 nguyên tử C nặng bao nhiêu amu? (C = 12, H = 1)',
        'The graph shows the molecular masses of the first four alkanes. Following the pattern, what is the mass in amu of the alkane with 6 C atoms? (C = 12, H = 1)',
        [
          o('86 amu', '86 amu', 'Mỗi lần thêm một C là thêm 14 amu: 58 + 2 · 14.', 'Each extra C adds 14 amu: 58 + 2 · 14.'),
          o('72 amu', '72 amu', 'Số này là của alkane có 5 C. Con đi thêm một bước nữa.', 'This is for the alkane with 5 C. Take one more step.'),
          o('84 amu', '84 amu', 'Cách này lấy 6 · 14 nên quên hai H ở hai đầu mạch. Con thử lại cách ấy với CH₄.', 'This is 6 · 14, which forgets the two H at the chain ends. Test it on CH₄.'),
          o('96 amu', '96 amu', 'Cách này lấy 16 nhân 6. Con xem hai chấm liền nhau cách nhau bao nhiêu amu.', 'This is 16 times 6. See how many amu apart two neighbouring dots are.')
        ],
        'Alkane có 6 C là C₆H₁₄: 6 · 12 + 14 · 1 = 86 amu. Hai alkane liền nhau hơn kém một nhóm CH₂, tức 14 amu.',
        'The alkane with 6 C is C₆H₁₄: 6 · 12 + 14 · 1 = 86 amu. Neighbouring alkanes differ by one CH₂ group, which is 14 amu.', figMass)
    ] },
    { title: { vi: 'Phần 3 · Alkene (Bài 24)', en: 'Part 3 · Alkenes (Lesson 24)' }, items: [
      // q13 · vận dụng · C₈H₁₈ = 114, C₉H₁₈ = 126
      q('q13', 'compute', AL, 3,
        'Phân tử alkane X và phân tử alkene Y đều có 18 nguyên tử H. Phân tử Y nặng hơn phân tử X bao nhiêu amu? (C = 12, H = 1)',
        'A molecule of alkane X and a molecule of alkene Y each have 18 H atoms. How many amu heavier is Y than X? (C = 12, H = 1)',
        [
          o('12 amu', '12 amu', 'X có 8 C, Y có 9 C, số H bằng nhau, nên hơn đúng một nguyên tử C.', 'X has 8 C and Y has 9 C with equal H, so Y has exactly one more C atom.'),
          o('14 amu', '14 amu', 'Số này là khối lượng cả nhóm CH₂. Hai phân tử có số H bằng nhau, con tính lại phần chênh.', 'This is the mass of a CH₂ group. Both have the same number of H, so work out the difference again.'),
          o('2 amu', '2 amu', 'Hai H là phần chênh khi hai chất có cùng số C. Ở đây hai chất cùng số gì?', 'Two H is the difference when both have the same number of C. What is the same here?'),
          o('0 amu', '0 amu', 'Số H bằng nhau chưa chắc số C bằng nhau. Con tính số C từ hai công thức chung.', 'Equal H does not mean equal C. Find the number of C from each general formula.')
        ],
        'Alkane: 2n + 2 = 18 nên n = 8, X là C₈H₁₈ (114 amu). Alkene: 2n = 18 nên n = 9, Y là C₉H₁₈ (126 amu).',
        'Alkane: 2n + 2 = 18, so n = 8 and X is C₈H₁₈ (114 amu). Alkene: 2n = 18, so n = 9 and Y is C₉H₁₈ (126 amu).'),
      // q14 · thông hiểu · alkene chỉ có một nối đôi
      q('q14', 'find-error', AL, 2,
        'Hình là công thức cấu tạo của chất X. My nói: “X mạch hở, lại có nối đôi, nên X là alkene.” Nhận xét nào đúng?',
        'The picture shows the structural formula of X. My says: “X is an open chain with a double bond, so X is an alkene.” Which comment is right?',
        [
          o('My sai, vì alkene chỉ có một nối đôi', 'My is wrong: an alkene has just one C=C', 'X có tới hai nối đôi nên cũng không theo công thức CₙH₂ₙ.', 'X has two double bonds, so it does not fit CₙH₂ₙ either.'),
          o('My đúng, vì X có công thức CₙH₂ₙ', 'My is right: X has the formula CₙH₂ₙ', 'Con đếm lại số C và số H trong hình rồi so với công thức này.', 'Count the C and H in the picture and compare them with this formula.'),
          o('My đúng, vì chất nào có C=C cũng là alkene', 'My is right: anything with C=C is an alkene', 'Có C=C là cần, nhưng con nhớ lại alkene có mấy nối đôi.', 'C=C is needed, but recall how many double bonds an alkene has.'),
          o('My sai, vì X không phải hydrocarbon', 'My is wrong: X is not a hydrocarbon', 'Con xem trong hình có nguyên tố nào ngoài C và H không.', 'See whether the picture has any element other than C and H.')
        ],
        'Alkene là hydrocarbon mạch hở có đúng một nối đôi C=C. X là C₅H₈, ít hơn alkene C₅H₁₀ hai H.',
        'An alkene is an open-chain hydrocarbon with exactly one C=C bond. X is C₅H₈, two H fewer than the alkene C₅H₁₀.', figDiene),
      // q15 · vận dụng · 6 C–H + 1 C–C + 2 = 9
      q('q15', 'compute', AL, 1,
        'Propylene là CH₂=CH–CH₃. Mỗi gạch nối ứng với một cặp electron góp chung. Cả phân tử có bao nhiêu cặp electron góp chung?',
        'Propylene is CH₂=CH–CH₃. Each line of a bond stands for one shared pair of electrons. How many shared pairs are there in the whole molecule?',
        [
          o('9 cặp', '9 pairs', 'Sáu gạch C–H, một gạch C–C và hai gạch của nối đôi.', 'Six C–H lines, one C–C line and two lines in the double bond.'),
          o('8 cặp', '8 pairs', 'Cách này tính nối đôi là một gạch. Con đếm lại số gạch giữa hai C đầu.', 'This counts the double bond as one line. Count the lines between the first two C again.'),
          o('6 cặp', '6 pairs', 'Số này mới gồm các gạch giữa C và H. Con đếm thêm gạch giữa các C.', 'This includes only the C–H lines. Add the lines between C atoms.'),
          o('18 cặp', '18 pairs', 'Số này là số electron góp chung. Con gộp chúng thành từng cặp.', 'This is the number of shared electrons. Group them into pairs.')
        ],
        'Có 6 liên kết C–H, 1 liên kết đơn C–C và 1 nối đôi C=C gồm hai gạch: 6 + 1 + 2 = 9 cặp electron.',
        'There are 6 C–H bonds, 1 single C–C bond and 1 C=C bond with two lines: 6 + 1 + 2 = 9 pairs.'),
      // q16 · thông hiểu · cộng Br₂ vào propylene
      q('q16', 'what-if', AL, 0,
        'Trong phòng thí nghiệm, cô dẫn propylene CH₂=CH–CH₃ vào nước bromine. Viết gọn theo phản ứng cộng Br₂ thì chất tạo thành là chất nào?',
        'In the lab, the teacher passes propylene, CH₂=CH–CH₃, into bromine water. Written simply as adding Br₂, what is formed?',
        [
          o('CH₂Br–CHBr–CH₃', 'CH₂Br–CHBr–CH₃', 'Nối đôi mở ra, mỗi C của nối đôi nhận một Br.', 'The double bond opens and each of its C atoms takes one Br.'),
          o('CH₂Br–CH₂–CH₂Br', 'CH₂Br–CH₂–CH₂Br', 'Ở đây một Br gắn vào nhóm CH₃ cũ. Con xem hai C nào có nối đôi lúc đầu.', 'Here one Br went onto the old CH₃ group. See which two C had the double bond at first.'),
          o('CHBr=CBr–CH₃', 'CHBr=CBr–CH₃', 'Nối đôi vẫn còn, và hai H đã biến mất. Phản ứng cộng có làm mất H không?', 'The double bond is still there and two H have gone. Does addition remove H?'),
          o('CH₂Br–CHBr–CH₂Br', 'CH₂Br–CHBr–CH₂Br', 'Con đếm số Br ở đây rồi so với một phân tử Br₂.', 'Count the Br here and compare with one Br₂ molecule.')
        ],
        'CH₂=CH–CH₃ + Br₂ → CH₂Br–CHBr–CH₃. Liên kết kém bền đứt ra, nên nước bromine mất màu. Bromine độc, chỉ thầy cô làm trong tủ hút.',
        'CH₂=CH–CH₃ + Br₂ → CH₂Br–CHBr–CH₃. The weaker bond breaks, so bromine water loses its colour. Bromine is toxic; only teachers do this, in a fume cupboard.'),
      // q17 · thông hiểu · trùng hợp không tách ra chất nào
      q('q17', 'what-if', AL, 2,
        'Nhà máy trùng hợp 56 kg ethylene. Giả sử toàn bộ ethylene đều thành nhựa PE. Thu được bao nhiêu kilôgam PE?',
        'A factory polymerises 56 kg of ethylene. Suppose all of it becomes PE plastic. How many kilograms of PE form?',
        [
          o('56 kg', '56 kg', 'Các phân tử chỉ cộng vào nhau, không tách ra chất nào khác.', 'The molecules simply add together and nothing else splits off.'),
          o('28 kg', '28 kg', 'Nối đôi mở ra nhưng không nguyên tử nào mất đi. Con so số C, H trước và sau.', 'The double bond opens but no atom is lost. Compare the C and H before and after.'),
          o('2 kg', '2 kg', 'Cách này lấy 56 chia cho 28, khối lượng một phân tử. Con nghĩ về tổng khối lượng trước và sau.', 'This divides 56 by 28, the mass of a molecule. Think about total mass before and after.'),
          o('112 kg', '112 kg', 'Mạch dài hơn nhưng không có thêm nguyên tử nào từ ngoài vào. Con nhớ lại định luật bảo toàn khối lượng.', 'The chains are longer, but no atoms come from outside. Recall conservation of mass.')
        ],
        'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ. Mọi nguyên tử của ethylene đều nằm lại trong PE, nên khối lượng không đổi.',
        'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ. Every atom of ethylene stays in the PE, so the mass does not change.')
    ] },
    { title: { vi: 'Phần 4 · Nguồn nhiên liệu (Bài 25)', en: 'Part 4 · Sources of fuel (Lesson 25)' }, items: [
      // q18 · thông hiểu
      q('q18', 'connect', FU, 3,
        'Ba giếng P, Q, R khoan vào một mỏ dầu, đầu giếng dừng ở ba lớp khác nhau như hình (giả sử). Lúc mới khoan, ba giếng P, Q, R lần lượt gặp gì?',
        'Three wells P, Q and R are drilled into an oil field and end in three different layers, as shown (made-up). When first drilled, what do P, Q and R reach, in that order?',
        [
          o('Khí mỏ dầu, nước mặn, dầu thô', 'Gas, salt water, crude oil', 'Khí nhẹ nhất ở lớp 1, dầu ở lớp 2, nước mặn ở lớp 3.', 'Gas, the lightest, is in layer 1, oil in layer 2 and salt water in layer 3.'),
          o('Khí mỏ dầu, dầu thô, nước mặn', 'Gas, crude oil, salt water', 'Thứ tự ba lớp thì hợp lí. Con dò lại xem đầu giếng Q và R nằm ở lớp nào.', 'The order of the layers makes sense. Check which layers Q and R end in.'),
          o('Nước mặn, khí mỏ dầu, dầu thô', 'Salt water, gas, crude oil', 'Con nghĩ xem trong khí, dầu và nước thì chất nào nhẹ nhất, chất nào nằm trên cùng.', 'Think which of gas, oil and water is lightest and lies on top.'),
          o('Dầu thô, nước mặn, khí mỏ dầu', 'Crude oil, salt water, gas', 'Cách này để khí nằm dưới dầu. Con so xem khí và dầu, chất nào nhẹ hơn.', 'This puts gas below oil. Compare which of the two is lighter.')
        ],
        'Ba lớp cùng nằm trong đá xốp, xếp theo nặng nhẹ. Giếng dừng ở lớp nào thì gặp chất của lớp ấy.',
        'All three layers sit in porous rock, sorted by how heavy they are. A well reaches whatever is in the layer where it ends.', figWells),
      // q19 · vận dụng
      q('q19', 'connect', FU, 0,
        'Hơi dầu thô bay lên trong tháp chưng cất. Trong đó có C₈H₁₈ (sôi ở 126 °C), C₁₂H₂₆ (sôi ở 216 °C) và C₃H₈ (sôi ở −42 °C). Ba chất này ra ở cửa 1, 2, 3 theo thứ tự nào?',
        'Crude oil vapour rises in a distillation tower. It contains C₈H₁₈ (boils at 126 °C), C₁₂H₂₆ (boils at 216 °C) and C₃H₈ (boils at −42 °C). In what order do they leave through outlets 1, 2 and 3?',
        [
          o('C₃H₈, C₈H₁₈, C₁₂H₂₆', 'C₃H₈, C₈H₁₈, C₁₂H₂₆', 'Chất dễ sôi nhất lên được tới chỗ mát nhất, gần đỉnh tháp.', 'The one that boils most easily gets as far as the coolest part, near the top.'),
          o('C₁₂H₂₆, C₈H₁₈, C₃H₈', 'C₁₂H₂₆, C₈H₁₈, C₃H₈', 'Thứ tự này bị ngược. Con xem cửa 1 ở chỗ mát hay chỗ nóng.', 'This is back to front. See whether outlet 1 is in the cool or the hot part.'),
          o('C₈H₁₈, C₁₂H₂₆, C₃H₈', 'C₈H₁₈, C₁₂H₂₆, C₃H₈', 'Đây là thứ tự kể trong đề. Con xếp lại theo nhiệt độ sôi.', 'This is just the order in the question. Sort them by boiling point.'),
          o('C₃H₈, C₁₂H₂₆, C₈H₁₈', 'C₃H₈, C₁₂H₂₆, C₈H₁₈', 'Cửa 1 đã hợp lí. Con so 216 °C với 126 °C để xếp hai cửa còn lại.', 'Outlet 1 makes sense. Compare 216 °C with 126 °C for the other two.')
        ],
        'Càng lên cao tháp càng mát. Phân tử dài, khó sôi hoá lỏng sớm ở gần đáy. Phân tử ngắn bay tiếp lên gần đỉnh.',
        'The tower is cooler higher up. Long molecules, which boil at high temperatures, turn liquid near the bottom. Short ones keep rising towards the top.', figTower),
      // q20 · nhận biết
      q('q20', 'find-error', FU, 1,
        'Quân xếp bốn nhiên liệu theo thể của chúng ở nhiệt độ phòng. Dòng nào trong bảng sai?',
        'Quan sorts four fuels by their state at room temperature. Which row of the table is wrong?',
        [
          o('Dòng 2', 'Row 2', 'Ethanol là cồn, một nhiên liệu lỏng, rót được như nước.', 'Ethanol is alcohol, a liquid fuel that pours like water.'),
          o('Dòng 1', 'Row 1', 'Than đá là những cục cứng. Con xét tiếp các dòng khác.', 'Coal comes in hard lumps. Check the other rows.'),
          o('Dòng 3', 'Row 3', 'Loại này chủ yếu là methane. Con nhớ lại methane ở thể nào.', 'This is mostly methane. Recall the state of methane.'),
          o('Dòng 4', 'Row 4', 'Loại này chứa trong bình xe tải và bơm bằng vòi. Con xét dòng khác.', 'This is kept in truck tanks and pumped through a hose. Check another row.')
        ],
        'Nhiên liệu rắn có củi, than. Nhiên liệu lỏng có xăng, dầu, ethanol. Nhiên liệu khí có khí thiên nhiên, gas, hydrogen.',
        'Solid fuels include wood and coal. Liquid fuels include petrol, diesel and ethanol. Gas fuels include natural gas, cooking gas and hydrogen.', figFuel),
      // q21 · vận dụng · 12 : 40 × 30 − 12 : 50 × 30 = 1,8 kg
      q('q21', 'compute', FU, 2,
        'Trước đây nhà Vy dùng hết bình gas 12 kg trong 40 ngày. Từ khi đậy vung và vặn lửa vừa đáy nồi, một bình như thế dùng được 50 ngày (giả sử). Trong 30 ngày, nhà Vy bớt được bao nhiêu kilôgam gas?',
        'Vy’s family used to finish a 12 kg gas bottle in 40 days. Since they began using lids and keeping the flame under the pot, a bottle lasts 50 days (made-up). How many kilograms of gas do they save in 30 days?',
        [
          o('1,8 kg', '1.8 kg', '30 ngày trước đây hết 9 kg, bây giờ chỉ hết 7,2 kg.', '30 days used to take 9 kg and now take only 7.2 kg.'),
          o('2,4 kg', '2.4 kg', 'Số này là lượng gas dùng trong 10 ngày dư ra. Con tính cho đúng 30 ngày.', 'This is the gas used in the 10 extra days. Work it out for 30 days.'),
          o('7,2 kg', '7.2 kg', 'Số này là lượng gas bây giờ vẫn dùng. Con so với lượng trước đây.', 'This is the gas they still use now. Compare it with before.'),
          o('0,06 kg', '0.06 kg', 'Số này mới là phần bớt trong một ngày. Con đọc lại số ngày trong đề.', 'This is the saving for one day. Check the number of days in the question.')
        ],
        'Trước: 12 : 40 · 30 = 9 kg. Nay: 12 : 50 · 30 = 7,2 kg. Bớt được 9 − 7,2 = 1,8 kg.',
        'Before: 12 ÷ 40 · 30 = 9 kg. Now: 12 ÷ 50 · 30 = 7.2 kg. The saving is 9 − 7.2 = 1.8 kg.'),
      // q22 · đời sống, an toàn
      q('q22', 'real-world', FU, 3,
        'Chú của Tín định rót xăng vào mấy chai nước suối rỗng, cất trong bếp để dùng dần. Lời khuyên nào đúng nhất?',
        'Tin’s uncle plans to pour petrol into empty water bottles and keep them in the kitchen. What is the best advice?',
        [
          o('Đựng trong bình đúng chuẩn, để nơi thoáng, xa lửa', 'Use a proper fuel can, in an airy place away from fire', 'Bình đúng chuẩn khó rò và không bị nhầm với nước uống. Chỗ thoáng, xa lửa thì khó cháy nổ.', 'A proper can rarely leaks and is not mistaken for water. An airy place away from fire makes a blaze unlikely.'),
          o('Vẫn dùng chai nước, chỉ cần ghi chữ “xăng” thật to', 'Keep the bottles but write “petrol” on them in big letters', 'Ghi nhãn thì đỡ nhầm, nhưng con nghĩ xem hơi xăng thoát ra trong bếp sẽ thế nào.', 'A label avoids mix-ups, but think about petrol vapour escaping in a kitchen.'),
          o('Vẫn để trong bếp, chỉ cần vặn nắp chai cho thật chặt', 'Keep them in the kitchen but screw the caps on tightly', 'Chai nước không làm ra để đựng xăng. Con xét cả loại bình lẫn chỗ để.', 'Water bottles are not made to hold petrol. Consider both the container and the place.'),
          o('Cất trong tủ kín ở phòng ngủ cho em nhỏ khỏi thấy', 'Hide them in a closed bedroom cupboard, out of children’s sight', 'Tránh xa em nhỏ là tốt, nhưng hơi xăng gom lại trong tủ kín thì sao?', 'Keeping it from children is good, but what if vapour builds up in a closed cupboard?')
        ],
        'Xăng dễ bay hơi, dễ cháy. Chỉ người lớn được cất và rót xăng, đựng trong bình đúng chuẩn, để nơi thoáng và xa nguồn nhiệt.',
        'Petrol evaporates and catches fire easily. Only adults should store or pour it, in a proper can, in an airy place away from heat.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · CO₂: 0,5 × 2 = 1 mol mỗi chất; H₂O: 1 và 1,5 mol
    { id: 'tl1', points: 1.5, review: AL,
      prompt: { vi: '**Bài 1** (1,5 điểm). Phòng thí nghiệm có hai bình khí mất nhãn, một bình là ethane C₂H₆, một bình là ethylene C₂H₄.\na) Viết công thức cấu tạo của hai chất. Chất nào có nối đôi?\nb) Thầy cô có thể dùng nước bromine để biết bình nào là ethylene. Hiện tượng gì cho biết điều đó? Viết phương trình.\nc) Viết phương trình cháy hoàn toàn của ethane và của ethylene, có cân bằng.\nd) Đốt cháy hoàn toàn 0,5 mol mỗi chất. Tính số mol CO₂ thu được từ mỗi chất.\ne) So số mol H₂O thu được từ 0,5 mol mỗi chất. Chất nào cho nhiều hơn, và hơn bao nhiêu?',
        en: '**Problem 1** (1.5 points). A lab has two gas bottles without labels. One is ethane, C₂H₆, and the other is ethylene, C₂H₄.\na) Write the structural formula of each. Which one has a double bond?\nb) Teachers can use bromine water to find which bottle is ethylene. What change shows it? Write the equation.\nc) Write the balanced equations for the complete burning of ethane and of ethylene.\nd) 0.5 mol of each gas is burned completely. Find the mol of CO₂ from each.\ne) Compare the mol of H₂O from 0.5 mol of each gas. Which gives more, and by how much?' },
      solution: { vi: '• a) Ethane: CH₃–CH₃. Ethylene: CH₂=CH₂, chất này có nối đôi (0,25 điểm)\n• b) Khí làm mất màu nước bromine là ethylene: C₂H₄ + Br₂ → C₂H₄Br₂ (0,25 điểm)\n• c) 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O (0,25 điểm)\n• C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (0,25 điểm)\n• d) Mỗi phân tử của hai chất đều có 2 C, nên mỗi chất cho 0,5 · 2 = 1 (mol) CO₂ (0,25 điểm)\n• e) Ethane cho 0,5 · 3 = 1,5 (mol) H₂O, ethylene cho 0,5 · 2 = 1 (mol). Ethane cho nhiều hơn 0,5 mol (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay viết đúng chất mà quên cân bằng, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Ethane: CH₃–CH₃. Ethylene: CH₂=CH₂, which has the double bond (0.25 pts)\n• b) The gas that takes away the colour of bromine water is ethylene: C₂H₄ + Br₂ → C₂H₄Br₂ (0.25 pts)\n• c) 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O (0.25 pts)\n• C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (0.25 pts)\n• d) Both molecules have 2 C, so each gas gives 0.5 · 2 = 1 mol of CO₂ (0.25 pts)\n• e) Ethane gives 0.5 · 3 = 1.5 mol of H₂O and ethylene gives 0.5 · 2 = 1 mol. Ethane gives 0.5 mol more (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right substances but not balanced, is **Partly right**; one point at most is **Not yet right**.' } },
    // tl2 · thiếu 500 − 320 = 180 kWh; 180 : 2,5 = 72 L; 500 : 2,5 = 200 L
    { id: 'tl2', points: 1.5, review: ES,
      prompt: { vi: '**Bài 2** (1,5 điểm). Một bản vùng cao cần 500 kWh điện mỗi ngày. Trước đây bản chỉ dùng máy phát chạy dầu diesel, cứ 1 L dầu làm ra 2,5 kWh. Nay bản có thêm thuỷ điện nhỏ và pin mặt trời. Biểu đồ ghi số kWh hai nguồn này làm ra mỗi ngày. Mọi số liệu đều giả sử.\na) Mùa mưa, hai nguồn mới có đủ điện cho bản không?\nb) Mùa khô, mỗi ngày bản còn thiếu bao nhiêu kWh? Máy phát phải dùng bao nhiêu lít dầu để bù?\nc) So với lúc chỉ dùng máy phát, mỗi ngày mùa khô bớt được bao nhiêu lít dầu?\nd) Người ta nói thuỷ điện cũng nhờ nắng. Giải thích đường đi của năng lượng ấy.\ne) Vì sao phải đặt máy phát ngoài trời, không chạy máy trong nhà đóng kín cửa?',
        en: '**Problem 2** (1.5 points). A mountain village needs 500 kWh of electricity a day. It used to have only a diesel generator, which makes 2.5 kWh from 1 L of diesel. Now it also has a small hydro station and solar panels. The chart shows how many kWh these two make each day. All data are made up.\na) In the rainy season, do the two new sources make enough for the village?\nb) In the dry season, how many kWh a day are still missing? How many litres of diesel does the generator need to fill the gap?\nc) Compared with using only the generator, how many litres of diesel are saved on each dry-season day?\nd) People say that hydropower also depends on sunlight. Explain the path of that energy.\ne) Why must the generator run outdoors and never inside a closed house?' },
      solution: { vi: '• a) 420 + 80 = 500 (kWh), vừa đủ cho bản (0,25 điểm)\n• b) Hai nguồn cho 120 + 200 = 320 (kWh), còn thiếu 500 − 320 = 180 (kWh) (0,25 điểm)\n• Lượng dầu để bù: 180 : 2,5 = 72 (L) (0,25 điểm)\n• c) Trước đây mỗi ngày hết 500 : 2,5 = 200 (L), nay bớt được 200 − 72 = 128 (L) (0,25 điểm)\n• d) Nắng làm nước bốc hơi thành mây, mưa rơi xuống núi cao rồi chảy theo sông, làm quay tua-bin (0,25 điểm)\n• e) Trong chỗ kín, dầu cháy thiếu oxygen sinh ra khí CO không màu, không mùi, có thể gây chết người (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay làm đúng cách mà tính sai số, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 420 + 80 = 500 kWh, just enough for the village (0.25 pts)\n• b) The two sources give 120 + 200 = 320 kWh, so 500 − 320 = 180 kWh is missing (0.25 pts)\n• Diesel to fill the gap: 180 ÷ 2.5 = 72 L (0.25 pts)\n• c) Before, each day took 500 ÷ 2.5 = 200 L. Now 200 − 72 = 128 L is saved (0.25 pts)\n• d) Sunlight evaporates water into clouds, rain falls on high mountains and flows down rivers, turning the turbine (0.25 pts)\n• e) In a closed space diesel burns without enough oxygen and makes CO, a gas with no colour or smell that can kill (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right method with a wrong number, is **Partly right**; one point at most is **Not yet right**.' },
      figure: figVillage }
  ];

  KL.mockExams.register({
    id: 'khtn9-t1', course: 'khtn9', grade: 9, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Khoa học tự nhiên 9', en: 'January practice test · Grade 9 science' },
    scope: { vi: 'Chương V · Năng lượng với cuộc sống (Bài 16–17); Chương VII · Hydrocarbon và nguồn nhiên liệu (Bài 22–25)', en: 'Chapter V · Energy in our lives (Lessons 16–17); Chapter VII · Hydrocarbons and sources of fuel (Lessons 22–25)' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
