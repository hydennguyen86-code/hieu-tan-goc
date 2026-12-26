/* Thi thử tháng 5 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương VIII, Sinh vật và môi trường (Bài 41–47), 15 câu,
 * và 7 câu ôn cả học kì: điện (Chương V), nhiệt (Chương VI), cơ thể người (Chương VII).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q03, q05, q06, q09, q13, q14, q17, q20, tl1.
 * tests/exams-khtn8-t5.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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
  function path(d, fill, stroke, w, cls) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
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

  /* ---------- q03: nhiệt độ trong nhà kính, 1 °C = 6 đơn vị ---------- */
  var HOT = [[6, 18], [9, 24], [12, 33], [15, 37], [18, 29], [21, 22]];
  var figHouse = (function () {
    var X = function (h) { return 74 + (h - 6) * 18; }, Y = function (t) { return 256 - (t - 5) * 6; }, s = line(50, 38, 50, 256) + line(50, 256, 376, 256) + label(12, 20, 'Nhiệt độ (°C)', 'Temperature (°C)', { anchor: 'start' });
    s += path(HOT.map(function (p, i) { return (i ? 'L' : 'M') + f(X(p[0])) + ',' + f(Y(p[1])); }).join(' '), 'none', RED, 3, 'curve');
    HOT.forEach(function (p) { s += line(X(p[0]), 256, X(p[0]), 262) + circle(X(p[0]), Y(p[1]), 5, RED, null, 'dot') + label(X(p[0]) + (p[0] === 6 ? 0 : p[0] < 15 ? -12 : p[0] > 15 ? 14 : 0), Y(p[1]) - 18, String(p[1]), '', { color: RED }) + label(X(p[0]), 276, p[0] + ' h'); });
    return fig(300, s, 'Đồ thị nhiệt độ trong nhà kính: 6 giờ 18 °C, 9 giờ 24 °C, 12 giờ 33 °C, 15 giờ 37 °C, 18 giờ 29 °C, 21 giờ 22 °C.',
      'A graph of the temperature in a greenhouse: 18 °C at 6 h, 24 °C at 9 h, 33 °C at 12 h, 37 °C at 15 h, 29 °C at 18 h, 22 °C at 21 h.');
  })();

  /* ---------- q05: ao hình hộp ---------- */
  var figPond = (function () {
    var s = path('M40,92 L110,40 H350 L280,92 Z', '#bae6fd', BLUE, 3) + path('M40,92 H280 V170 H40 Z', '#7dd3fc', BLUE, 3) + path('M280,92 L350,40 V118 L280,170 Z', '#38bdf8', BLUE, 3);
    s += label(195, 67, 'Mặt nước 800 m²', 'Surface 800 m²') + label(160, 132, '3 600 con cá', '3 600 fish') + line(24, 94, 24, 168, INK, 3) + line(16, 92, 32, 92, INK, 3) + line(16, 170, 32, 170, INK, 3) + label(14, 196, 'Sâu 1,5 m', '1.5 m deep', { anchor: 'start' });
    return fig(220, s, 'Ao nước hình hộp: diện tích mặt nước 800 m², nước sâu 1,5 m ở mọi chỗ, có 3 600 con cá.', 'A box-shaped pond: surface area 800 m², water 1.5 m deep everywhere, with 3 600 fish.');
  })();

  /* ---------- q06: số cá thể của bốn loài trong hai ao, 1 con = 1,5 đơn vị ---------- */
  var PONDS = [[25, 25, 25, 25], [94, 2, 2, 2]];
  var figPonds = (function () {
    var Y = 190, s = '';
    PONDS.forEach(function (p, k) {
      var x0 = 22 + k * 190;
      p.forEach(function (n, i) { s += rect(x0 + i * 42, Y - n * 1.5, 32, n * 1.5, ['#93c5fd', '#fcd34d', '#86efac', '#fca5a5'][i], SOFT, 'pond' + (k + 1)) + label(x0 + i * 42 + 16, Y - n * 1.5 - 16, String(n)) + label(x0 + i * 42 + 16, Y + 18, 'PQRS'.charAt(i)); });
      s += line(x0 - 6, Y, x0 + 164, Y, INK, 3) + label(x0 + 79, Y + 46, 'Ao ' + (k + 1), 'Pond ' + (k + 1));
    });
    return fig(258, s, 'Biểu đồ số con của bốn loài P, Q, R, S. Ao 1: mỗi loài 25 con. Ao 2: loài P 94 con, ba loài Q, R, S mỗi loài 2 con.', 'A chart of the numbers of four species P, Q, R, S. Pond 1: 25 of each. Pond 2: 94 of P and 2 each of Q, R and S.');
  })();

  /* ---------- q09: lưới thức ăn ven biển, mũi tên đi từ thức ăn tới loài ăn ---------- */
  var figWeb = (function () {
    var N = { algae: [205, 284, 'Tảo', 'Algae'], shrimp: [120, 200, 'Tôm nhỏ', 'Shrimp'], snail: [325, 200, 'Ốc', 'Snails'], herring: [70, 116, 'Cá trích', 'Herring'], squid: [205, 116, 'Mực', 'Squid'], crab: [325, 116, 'Cua', 'Crabs'], gull: [70, 32, 'Hải âu', 'Gulls'], mack: [205, 32, 'Cá thu', 'Mackerel'] }, s = '';
    [['algae', 'shrimp'], ['algae', 'snail'], ['shrimp', 'herring'], ['shrimp', 'squid'], ['snail', 'crab'], ['herring', 'gull'], ['herring', 'mack'], ['squid', 'mack']].forEach(function (e) {
      var a = N[e[0]], b = N[e[1]], t = 21 / (a[1] - b[1]); s += arrow(a[0] + (b[0] - a[0]) * t, a[1] - 21, b[0] - (b[0] - a[0]) * t, b[1] + 21, SOFT, 'eat ' + e[0] + '-' + e[1]);
    });
    Object.keys(N).forEach(function (k) { var n = N[k]; s += rect(n[0] - 54, n[1] - 19, 108, 38, k === 'algae' ? '#dcfce7' : '#fff', k === 'algae' ? GREEN : SOFT, 'node', 8) + label(n[0], n[1], n[2], n[3]); });
    return fig(316, s, 'Lưới thức ăn ven biển, mũi tên đi từ thức ăn tới loài ăn: tảo tới tôm nhỏ và ốc; tôm nhỏ tới cá trích và mực; ốc tới cua; cá trích tới hải âu và cá thu; mực tới cá thu.',
      'A coastal food web with arrows from food to eater: algae to shrimp and snails; shrimp to herring and squid; snails to crabs; herring to gulls and mackerel; squid to mackerel.');
  })();

  /* ---------- q13: số sâu trên hai ruộng, 1 con/m² = 2,4 đơn vị ---------- */
  var BUGS = { A: [10, 22, 40, 58, 70], B: [10, 16, 14, 9, 8] };
  var figBugs = (function () {
    var X = function (w) { return 62 + w * 34; }, Y = function (n) { return 236 - n * 2.4; }, s = label(12, 20, 'Số sâu (con/m²)', 'Caterpillars per m²', { anchor: 'start' }) + line(62, 38, 62, 236) + line(62, 236, 390, 236);
    [20, 40, 60, 80].forEach(function (n) { s += line(62, Y(n), n === 40 || n === 60 ? 340 : 286, Y(n), GRID, 2, 'grid') + label(52, Y(n), String(n), '', { anchor: 'end' }); });
    [['A', RED, 'Ruộng 1', 'Field 1', 52], ['B', BLUE, 'Ruộng 2', 'Field 2', 192]].forEach(function (c) {
      s += path(BUGS[c[0]].map(function (n, i) { return (i ? 'L' : 'M') + f(X(i * 2)) + ',' + f(Y(n)); }).join(' '), 'none', c[1], 3, 'curve');
      BUGS[c[0]].forEach(function (n, i) { s += circle(X(i * 2), Y(n), 5, c[1], null, 'dot-' + c[0]); });
      s += label(334, c[4], c[2], c[3], { color: c[1] });
    });
    [0, 2, 4, 6, 8].forEach(function (w) { s += line(X(w), 236, X(w), 242) + label(X(w), 256, String(w)); });
    return fig(304, s + label(200, 282, 'Tuần', 'Week'), 'Đồ thị số sâu trên mỗi mét vuông ở tuần 0, 2, 4, 6, 8. Ruộng 1: 10, 22, 40, 58, 70. Ruộng 2: 10, 16, 14, 9, 8.', 'A graph of caterpillars per square metre in weeks 0, 2, 4, 6, 8. Field 1: 10, 22, 40, 58, 70. Field 2: 10, 16, 14, 9, 8.');
  })();

  /* ---------- q14: CO₂ mỗi ki-lô-mét ---------- */
  var figCo2 = fig(180, table([14, 176, 386], [16, 76, 120, 164], [[['Đi bằng', 'Travel by'], ['CO₂ mỗi km', 'CO₂ per km', 'cho một người', 'per person']], [['Xe máy', 'Motorbike'], '60 g'], [['Xe buýt', 'Bus'], '25 g']]),
    'Bảng lượng CO₂ mỗi ki-lô-mét cho một người: xe máy 60 g, xe buýt 25 g.', 'A table of CO₂ per kilometre per person: motorbike 60 g, bus 25 g.');

  /* ---------- q17: mạch chuông cửa, nút nhấn đang nhả ---------- */
  var figBell = (function () {
    var s = path('M178,190 H60 V60 H140 M196,60 H262 M318,60 H340 V190 H198', 'none', INK, 4, 'wire');
    s += line(178, 166, 178, 214, INK, 4, 'cell') + line(198, 176, 198, 204, INK, 8, 'cell') + label(188, 236, 'Pin', 'Battery');
    s += circle(140, 60, 5, INK, null, 'contact') + circle(196, 60, 5, INK, null, 'contact') + line(140, 40, 196, 40, BLUE, 5, 'button') + line(168, 40, 168, 26, BLUE, 5) + label(168, 88, 'Nút nhấn', 'Push button', { color: BLUE });
    s += circle(290, 60, 28, '#fef3c7', AMBER, 'bell') + label(290, 108, 'Chuông', 'Bell', { color: AMBER });
    return fig(262, s, 'Mạch chuông cửa gồm pin, nút nhấn và chuông trên một vòng dây. Nút đang nhả: thanh kim loại nằm cao hơn hai đầu tiếp xúc.', 'A doorbell circuit with a battery, a push button and a bell in one loop. The button is released: its metal bar sits above the two contacts.');
  })();

  /* ---------- q20: hai xô nước, 1 L = 12 đơn vị ---------- */
  var figMix = (function () {
    var s = '';
    [[60, 4, '80 °C', '#fecaca', RED], [230, 6, '30 °C', '#bfdbfe', BLUE]].forEach(function (b) {
      var h = b[1] * 12; s += rect(b[0], 116 - h, 100, h, b[3], null, 'water') + path('M' + b[0] + ',28 V116 H' + (b[0] + 100) + ' V28', 'none', INK, 4) + label(b[0] + 50, 116 - h / 2, b[1] + ' L') + label(b[0] + 50, 138, b[2], '', { color: b[4] });
    });
    return fig(162, s + label(195, 80, '+'), 'Hai xô nước cùng cỡ: một xô có 4 L nước 80 °C, một xô có 6 L nước 30 °C.', 'Two buckets of the same size: one with 4 L of water at 80 °C, one with 6 L at 30 °C.');
  })();

  /* ---------- tl1: hồ trước và sau ---------- */
  var figLake = fig(212, table([14, 196, 290, 386], [16, 60, 104, 148, 192], [
    ['', ['Trước', 'Before'], ['Sau', 'After']], [['Số cá rô', 'Perch'], '360', '90'], [['Số loài', 'Species'], '14', '5'], [['O₂ trong nước', 'O₂ in the water'], ['Đủ', 'Enough'], ['Rất ít', 'Very low']]
  ]), 'Bảng trước và sau khi có nước thải. Số cá rô: 360 và 90. Số loài: 14 và 5. O₂ trong nước: đủ và rất ít.', 'A table before and after the waste water. Perch: 360 and 90. Species: 14 and 5. O₂ in the water: enough and very low.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Môi trường, quần thể và quần xã (Bài 41, 42, 43)', en: 'Part 1 · Habitats, populations and communities (Lessons 41, 42, 43)' }, items: [
      // q01 · nhận biết
      q('q01', 'real-world', 'b8-ecological-factors', 1,
        'Xới vườn cùng ông, con gặp nhiều con vật nhỏ. Nhóm nào gồm toàn loài sống chủ yếu ở môi trường trong đất?',
        'Digging the garden with Grandpa, you come across many small animals. Which group lives mainly in the soil?',
        [
          o('Giun đất, dế trũi, chuột chũi', 'Earthworms, mole crickets, moles', 'Cả ba đều đào hang, kiếm ăn và sống phần lớn thời gian dưới mặt đất.', 'All three dig, feed and spend most of their lives below ground.'),
          o('Giun đất, giun đũa, sán lá gan', 'Earthworms, roundworms, liver flukes', 'Tên giống nhau chưa chắc sống cùng chỗ. Con nghĩ xem loài nào sống trong cơ thể sinh vật khác.', 'Similar names do not mean the same home. Which of these live inside other living things?'),
          o('Dế trũi, ong mật, chim sẻ', 'Mole crickets, honeybees, sparrows', 'Trong nhóm này có loài biết bay, kiếm ăn trên cạn. Con xét từng loài.', 'Some of these fly and feed on land. Check each one.'),
          o('Chuột chũi, cá chép, ốc nhồi', 'Moles, carp, apple snails', 'Trong nhóm này có loài sống dưới nước. Con xét từng loài một.', 'Some of these live in water. Check them one by one.')
        ],
        'Có bốn môi trường sống chính: trên cạn, dưới nước, trong đất và sinh vật. Con xem loài đó sống phần lớn thời gian ở đâu.',
        'There are four main habitats: on land, in water, in soil and in or on other organisms. Look at where the species spends most of its life.'),
      // q02 · tìm lỗi sai
      q('q02', 'find-error', 'b8-ecological-factors', 0,
        'Luống rau nằm dưới gốc cây đa lớn mọc còi cọc. Vy nói: “Chỉ có nhân tố hữu sinh tác động lên rau, vì cây đa là sinh vật.” Vy bỏ sót điều gì?',
        'Vegetables under a big banyan tree grow poorly. Vy says: “Only biotic factors act on them, because the banyan is a living thing.” What does Vy miss?',
        [
          o('Tán cây làm rau thiếu ánh sáng, một nhân tố vô sinh', 'The tree cuts the light, which is an abiotic factor', 'Một sinh vật có thể làm thay đổi cả ánh sáng, độ ẩm quanh nó.', 'A living thing can change the light and moisture around it.'),
          o('Cây đa đứng yên nên phải xếp vào nhân tố vô sinh', 'The banyan stays still, so it is an abiotic factor', 'Đứng yên vẫn là sinh vật. Con tìm một yếu tố không sống bị cây đa làm thay đổi.', 'It stays still but is alive. Find a non-living factor that the tree changes.'),
          o('Rau tự làm ra thức ăn nên không chịu nhân tố nào', 'Vegetables make their own food, so nothing affects them', 'Muốn tự làm ra thức ăn, rau cần nhiều thứ từ môi trường. Con kể thử vài thứ.', 'To make food they need several things from around them. Try naming a few.'),
          o('Rễ đa ở dưới đất nên không ảnh hưởng gì tới rau', 'Its roots are underground, so they do not affect the vegetables', 'Rễ rau cũng ở dưới đất nên có thể bị giành nước. Con nghĩ thêm về phía trên mặt đất.', 'Vegetable roots are underground too and may lose water to it. Now think above ground.')
        ],
        'Nhân tố vô sinh là ánh sáng, nhiệt độ, nước, đất, gió. Nhân tố hữu sinh là các sinh vật và con người. Hai nhóm thường tác động cùng lúc.',
        'Abiotic factors are light, temperature, water, soil and wind. Biotic factors are living things, including people. The two often act together.'),
      // q03 · đọc đồ thị · 37 > 35
      q('q03', 'explain', 'b8-ecological-factors', 3,
        'Một loài lan chịu được 12–35 °C, lớn tốt nhất ở 20–28 °C. Đồ thị ghi nhiệt độ nhà kính trồng lan trong một ngày (số giả sử). Lúc nào nhiệt độ ra ngoài giới hạn sinh thái của lan?',
        'An orchid can survive at 12–35 °C and grows best at 20–28 °C. The graph shows the temperature of its greenhouse in one day (made-up numbers). When is it outside the orchid’s ecological limits?',
        [
          o('15 giờ', '15 h', '37 °C cao hơn giới hạn trên 35 °C. Cần mở cửa thông gió hoặc che nắng.', '37 °C is above the upper limit of 35 °C. Open the vents or add shade.'),
          o('6 giờ', '6 h', 'Lúc này lạnh hơn khoảng lớn tốt, nhưng con so với giới hạn dưới là 12 °C.', 'This is cooler than the best range, but compare it with the lower limit of 12 °C.'),
          o('9 giờ', '9 h', 'Nhiệt độ lúc này nằm ngay trong khoảng lớn tốt. Con đọc lại các điểm cao hơn.', 'This is right inside the best range. Read the higher points again.'),
          o('12 giờ', '12 h', 'Lúc này đã nóng hơn khoảng lớn tốt, lan lớn chậm lại. Con so tiếp với 35 °C.', 'This is hotter than the best range, so growth slows. Now compare it with 35 °C.')
        ],
        'Ra khỏi khoảng thuận lợi mà vẫn trong 12–35 °C thì lan còn chịu được. Ra ngoài 12–35 °C lâu thì lan có thể chết.',
        'Outside the best range but within 12–35 °C, the orchid can cope. Outside 12–35 °C for long, it may die.', figHouse),
      // q04 · thông hiểu
      q('q04', 'connect', 'b8-populations-communities', 3,
        'Ở chợ có một chậu 30 con cá chép, gom từ nhiều ao khác nhau về bán trong ngày. Có nên gọi 30 con cá này là một quần thể không?',
        'A tub at the market holds 30 carp, collected from many different ponds to be sold that day. Should these 30 fish be called a population?',
        [
          o('Không, vì chúng không cùng sống và sinh sản ở đó', 'No, as they do not live and breed there together', 'Quần thể cần cùng loài, cùng nơi sống, cùng thời gian và sinh sản tạo thế hệ mới.', 'A population needs one species living in one place at one time and breeding there.'),
          o('Có, vì tất cả đều là cá chép, cùng một loài', 'Yes, as they are all carp, one species', 'Cùng loài mới là một điều kiện. Con nhớ lại những điều kiện còn lại.', 'Being one species is only one condition. Recall the others.'),
          o('Có, vì 30 con là đủ đông để thành quần thể', 'Yes, as 30 fish are enough for a population', 'Không có con số nào quy định như vậy. Con xét xem đàn cá này từ đâu tới.', 'No number decides this. Think about where the fish came from.'),
          o('Không, vì trong chậu có nhiều loài cá khác nhau', 'No, as there are many fish species in the tub', 'Con đọc lại đề xem trong chậu có mấy loài.', 'Read the question again: how many species are in the tub?')
        ],
        'Đàn cá trong chậu chỉ là nhóm cá thể bị gom lại một lúc. Đàn cá chép sống và sinh sản trong một ao mới là quần thể.',
        'The fish in the tub were just gathered for a while. Carp living and breeding in one pond are a population.'),
      // q05 · vận dụng · 3 600 : (800 × 1,5) = 3
      q('q05', 'compute', 'b8-populations-communities', 0,
        'Ao của bác Hoà có mặt nước rộng 800 m², sâu đều 1,5 m, nuôi 3 600 con cá trắm (giả sử). Hình không vẽ đúng tỉ lệ. Mật độ cá tính theo thể tích nước là bao nhiêu?',
        'Mr Hoa’s pond has a surface area of 800 m² and is 1.5 m deep everywhere, with 3 600 grass carp (made-up numbers). The drawing is not to scale. What is the density of fish by volume of water?',
        [
          o('3 con/m³', '3 fish/m³', 'Thể tích nước là 800 × 1,5 = 1 200 m³, rồi 3 600 : 1 200 = 3.', 'The volume is 800 × 1.5 = 1 200 m³, and 3 600 ÷ 1 200 = 3.'),
          o('4,5 con/m³', '4.5 fish/m³', 'Số này là 3 600 : 800, tức là tính theo diện tích. Con cần cả độ sâu.', 'This is 3 600 ÷ 800, the density by area. You need the depth too.'),
          o('1 200 con/m³', '1 200 fish/m³', 'Số này là thể tích nước tính bằng m³. Con còn một phép chia nữa.', 'This is the volume in m³. There is one more division to do.'),
          o('2 400 con/m³', '2 400 fish/m³', 'Số này lấy số cá chia cho độ sâu. Con tìm thể tích nước trước.', 'This divides the fish by the depth. Find the volume of water first.')
        ],
        'Mật độ = số cá thể : thể tích (hoặc diện tích). Đề hỏi theo m³ nên phải tính thể tích trước.',
        'Density = number of individuals ÷ volume (or area). The question asks per m³, so find the volume first.', figPond),
      // q06 · đọc biểu đồ
      q('q06', 'explain', 'b8-populations-communities', 1,
        'Hai ao rộng như nhau, mỗi ao có 100 con vật thuộc bốn loài P, Q, R, S (số giả sử). Quần xã ở ao nào có độ đa dạng cao hơn?',
        'Two ponds of the same size each have 100 animals of four species, P, Q, R and S (made-up numbers). Which pond’s community is more diverse?',
        [
          o('Ao 1, vì loài nào cũng có khá nhiều cá thể', 'Pond 1, as every species has plenty of members', 'Số loài bằng nhau, nhưng ở ao kia ba loài gần như vắng mặt.', 'Both have as many species, but in the other pond three are almost missing.'),
          o('Ao 2, vì ao này có loài đông nhất, tới 94 con', 'Pond 2, as it has the largest species, 94 animals', 'Một loài quá đông thì các loài khác còn rất ít. Con xem Q, R, S ở ao này.', 'When one species is so large, the others are few. Look at Q, R and S here.'),
          o('Bằng nhau, vì ao nào cũng có đúng bốn loài', 'The same, as both ponds have exactly four species', 'Số loài mới là một nửa. Con xét thêm số cá thể của từng loài.', 'The number of species is only half of it. Look at how many there are of each.'),
          o('Bằng nhau, vì ao nào cũng có đúng 100 con', 'The same, as both ponds have exactly 100 animals', 'Tổng số con không cho biết chúng chia cho các loài thế nào. Con nhìn từng cột.', 'The total does not show how they are shared among species. Look at each bar.')
        ],
        'Độ đa dạng xét cả số loài lẫn số cá thể mỗi loài. Ở ao 2, chỉ cần bớt vài con là mất hẳn một loài.',
        'Diversity counts both the number of species and how many there are of each. In pond 2, losing a couple of animals could wipe out a species.', figPonds)
    ] },
    { title: { vi: 'Phần 2 · Hệ sinh thái và sinh quyển (Bài 44, 45)', en: 'Part 2 · Ecosystems and the biosphere (Lessons 44, 45)' }, items: [
      // q07 · thông hiểu
      q('q07', 'explain', 'b8-ecosystem', 2,
        'Trong một bình thuỷ tinh đậy kín có đất ẩm, rêu, vài con bọ nhỏ và vi khuẩn. Bình để nhiều tháng mà rêu vẫn xanh. Thứ gì vẫn phải liên tục đi từ ngoài vào bình?',
        'A sealed glass jar holds damp soil, moss, a few tiny insects and bacteria. After many months the moss is still green. What must keep coming in from outside?',
        [
          o('Ánh sáng', 'Light', 'Rêu cần ánh sáng để quang hợp. Các chất trong bình thì được dùng đi dùng lại.', 'Moss needs light for photosynthesis. The substances in the jar are used again and again.'),
          o('Nước', 'Water', 'Nước bay hơi đọng trên thành bình rồi chảy xuống đất. Con tìm thứ không quay vòng được.', 'Water evaporates, collects on the glass and runs back. Find what cannot be recycled.'),
          o('Khí oxygen', 'Oxygen', 'Rêu quang hợp tạo ra khí này ngay trong bình. Con nghĩ xem rêu cần gì để làm vậy.', 'The moss makes this gas inside the jar. What does it need to do so?'),
          o('Chất khoáng', 'Minerals', 'Vi khuẩn phân giải xác và lá chết, trả chất này về đất. Con tìm thứ khác.', 'Bacteria break down dead matter and return these to the soil. Look for something else.')
        ],
        'Bình kín cũng là một hệ sinh thái nhỏ: có sinh vật sản xuất, tiêu thụ, phân giải và phần vô sinh. Các chất quay vòng, còn năng lượng phải được đưa vào liên tục.',
        'The jar is a tiny ecosystem with producers, consumers, decomposers and non-living parts. Substances go round, but energy must keep coming in.'),
      // q08 · vận dụng
      q('q08', 'connect', 'b8-ecosystem', 1,
        'Đàn gà thả ngoài ruộng vừa nhặt thóc rơi, vừa ăn sâu; sâu này ăn lá lúa. Gà là sinh vật tiêu thụ bậc mấy?',
        'Chickens in a rice field eat fallen rice grains and also caterpillars, which feed on rice leaves. What order of consumer are the chickens?',
        [
          o('Bậc 1 khi ăn thóc, bậc 2 khi ăn sâu', 'First order eating rice, second eating caterpillars', 'Mỗi chuỗi thức ăn cho gà một vị trí khác nhau.', 'Each food chain gives the chicken a different place.'),
          o('Luôn là bậc 1, vì gà có ăn thóc', 'Always first order, as they eat rice', 'Đây mới là một chuỗi. Con viết thêm chuỗi có con sâu.', 'That is only one chain. Write the one with the caterpillar too.'),
          o('Luôn là bậc 2, vì gà có ăn sâu', 'Always second order, as they eat caterpillars', 'Đây mới là một chuỗi. Con viết thêm chuỗi chỉ có lúa và gà.', 'That is only one chain. Write the one with just rice and chicken.'),
          o('Bậc 2 khi ăn thóc, bậc 3 khi ăn sâu', 'Second order eating rice, third eating caterpillars', 'Cách này đếm cả cây lúa là bậc 1. Con nhớ lại cây lúa thuộc nhóm nào.', 'This counts the rice plant as first order. Recall which group rice belongs to.')
        ],
        'Hai chuỗi: lúa → gà, và lúa → sâu → gà. Loài ăn sinh vật sản xuất là tiêu thụ bậc 1; loài ăn bậc 1 là bậc 2.',
        'Two chains: rice → chicken, and rice → caterpillar → chicken. An animal that eats producers is first order; one that eats first-order consumers is second order.'),
      // q09 · đọc lưới thức ăn
      q('q09', 'what-if', 'b8-ecosystem', 0,
        'Hình vẽ một lưới thức ăn ven biển. Nếu người ta đánh bắt gần hết cá trích, lúc đầu điều gì có thể xảy ra?',
        'The drawing shows a coastal food web. If people catch nearly all the herring, what may happen at first?',
        [
          o('Tôm nhỏ có thể tăng, hải âu có thể giảm', 'Shrimp may increase, gulls may decrease', 'Tôm bớt một loài ăn mình, còn hải âu mất nguồn thức ăn trong lưới này.', 'The shrimp lose one of their eaters, and the gulls lose their food in this web.'),
          o('Tôm nhỏ có thể giảm, hải âu có thể tăng', 'Shrimp may decrease, gulls may increase', 'Con lần lại mũi tên: loài nào ăn tôm, loài nào ăn cá trích?', 'Follow the arrows again: what eats shrimp, and what eats herring?'),
          o('Hải âu không đổi, vì sẽ chuyển sang ăn cua', 'Gulls stay the same, as they switch to crabs', 'Trong lưới này không có mũi tên từ cua tới hải âu. Con chỉ dùng các mũi tên đã vẽ.', 'There is no arrow from crabs to gulls in this web. Use only the arrows shown.'),
          o('Chỉ cá trích giảm, các loài khác không đổi', 'Only herring decrease; nothing else changes', 'Mỗi mũi tên nối hai loài với nhau. Con xem cá trích nối với những loài nào.', 'Each arrow links two species. See which ones herring are linked to.')
        ],
        'Mất một loài thì thức ăn của nó có thể tăng, loài ăn nó có thể giảm. Cá thu còn mực nên bị ảnh hưởng ít hơn hải âu.',
        'When a species is lost, its food may increase and its eaters may decrease. Mackerel still have squid, so they suffer less than the gulls.', figWeb),
      // q10 · thông hiểu
      q('q10', 'explain', 'b8-biosphere', 3,
        'Núi lửa phun, tro bụi bay lơ lửng nhiều tháng, trời tối hẳn. Tảo trong một cái hồ gần đó ít dần. Chuyện này cho thấy điều gì về sinh quyển?',
        'A volcano erupts. Ash hangs in the air for months and the sky goes dark. Algae in a nearby lake become fewer. What does this show about the biosphere?',
        [
          o('Thay đổi ở khí quyển tác động tới cả sinh vật dưới nước', 'A change in the air can affect life in the water', 'Tro che nắng nên tảo thiếu ánh sáng để quang hợp.', 'The ash blocks sunlight, so the algae lack light for photosynthesis.'),
          o('Sinh vật dưới nước không cần gì từ bầu trời phía trên', 'Life in water needs nothing from the sky above', 'Nếu vậy thì tảo đã không ít đi. Con nghĩ xem tảo cần gì để sống.', 'If so, the algae would not have decreased. What do algae need to live?'),
          o('Hồ nước không thuộc sinh quyển, chỉ mặt đất mới thuộc', 'Lakes are not in the biosphere; only land is', 'Sinh quyển có cả phần nước, nơi có sinh vật sống. Con nhớ lại ba quyển.', 'The biosphere includes water where things live. Recall its three parts.'),
          o('Tro bụi là sinh vật, đã ăn hết phần lớn tảo ở trong hồ', 'Ash is a living thing that ate most of the algae', 'Tro là chất không sống. Con xét xem tro làm thay đổi điều kiện nào.', 'Ash is not alive. Think about which condition it changes.')
        ],
        'Sinh quyển gồm sinh vật cùng các nhân tố vô sinh trong đất, nước và không khí. Các phần ấy gắn với nhau, nên một chỗ đổi thì chỗ khác đổi theo.',
        'The biosphere is all living things plus the non-living factors in soil, water and air. These are linked, so a change in one place spreads to others.'),
      // q11 · thông hiểu
      q('q11', 'connect', 'b8-biosphere', 2,
        'Một loài cây có thân mọng chứa nước, lá nhỏ như gai để bớt mất nước, rễ lan rộng sát mặt đất. Cây này hợp nhất với khu sinh học nào?',
        'A plant has a juicy stem that stores water, leaves like small spines that lose little water, and wide, shallow roots. Which biome suits it best?',
        [
          o('Sa mạc', 'Desert', 'Mưa rất hiếm nên cây phải hứng nhanh, trữ nước và giữ nước thật kĩ.', 'Rain is rare, so the plant must catch, store and save water.'),
          o('Rừng mưa nhiệt đới', 'Tropical rainforest', 'Ở đây mưa nhiều, cây thường có lá to. Con nghĩ xem nơi nào phải để dành nước.', 'It rains a lot here and leaves are often large. Where must plants save water?'),
          o('Đồng rêu hàn đới', 'Tundra', 'Ở đây rất lạnh, thân mọng nước dễ đóng băng. Con xem các đặc điểm giúp chống lại điều gì.', 'It is very cold and a juicy stem would freeze. What do these features protect against?'),
          o('Rừng lá kim', 'Coniferous forest', 'Ở đây lạnh, cây thường cao, lá hình kim. Con xét đặc điểm trữ nước trong thân.', 'It is cold here and trees are tall with needles. Think about storing water in the stem.')
        ],
        'Khu sinh học trên cạn phụ thuộc chủ yếu vào nhiệt độ và lượng mưa. Nhìn đặc điểm của cây, con đoán được nơi đó khô hay ẩm.',
        'Land biomes depend mainly on temperature and rainfall. A plant’s features give clues about how dry its home is.'),
      // q12 · vận dụng
      q('q12', 'explain', 'b8-biosphere', 1,
        'Ở đáy biển sâu 4 000 m tối đen, không có tảo quang hợp, vậy mà vẫn có hải sâm, giun và sao biển. Phần lớn chúng sống nhờ nguồn thức ăn nào?',
        'The sea floor at 4 000 m is pitch dark and has no algae, yet sea cucumbers, worms and starfish live there. What do most of them depend on for food?',
        [
          o('Xác và vụn hữu cơ chìm từ các tầng nước trên', 'Dead matter and scraps sinking from the water above', 'Chất hữu cơ được tạo ra ở tầng mặt có ánh sáng rồi rơi dần xuống đáy.', 'Organic matter is made in the sunlit surface layer and slowly falls to the floor.'),
          o('Tảo tự quang hợp dưới đáy nhờ nước biển rất mặn', 'Algae that photosynthesise down there using salty water', 'Quang hợp cần ánh sáng, độ mặn không thay được. Con đọc lại đề về ánh sáng ở đáy.', 'Photosynthesis needs light; salt cannot replace it. Read about the light down there again.'),
          o('Muối khoáng, vì động vật đáy tự tạo chất hữu cơ', 'Mineral salts, as these animals make organic matter', 'Động vật không tự tạo được chất hữu cơ. Con nghĩ xem thức ăn tới từ đâu.', 'Animals cannot make organic matter. Think about where their food comes from.'),
          o('Không cần thức ăn, vì chúng hầu như không cử động', 'No food, as they hardly move at all', 'Con vật nào cũng cần thức ăn, dù chậm chạp. Con nhìn lên các tầng nước phía trên.', 'Every animal needs food, however slow it is. Look at the layers of water above.')
        ],
        'Các tầng nước trong biển nối với nhau. Tầng mặt có ánh sáng nuôi tảo; vụn thức ăn và xác sinh vật chìm xuống nuôi động vật đáy.',
        'The layers of the sea are linked. Light at the surface feeds algae; scraps and dead bodies sink and feed animals on the floor.')
    ] },
    { title: { vi: 'Phần 3 · Cân bằng tự nhiên và bảo vệ môi trường (Bài 46, 47)', en: 'Part 3 · Natural balance and protecting the environment (Lessons 46, 47)' }, items: [
      // q13 · đọc đồ thị
      q('q13', 'explain', 'b8-environment', 0,
        'Hai ruộng rau giống nhau, không phun thuốc. Chỉ ruộng 2 được thả ong kí sinh, loài đẻ trứng vào con sâu và làm sâu chết. Đồ thị cho biết điều gì (số giả sử)?',
        'Two identical vegetable fields are not sprayed. Only field 2 has parasitic wasps, which lay eggs in caterpillars and kill them. What does the graph show (made-up numbers)?',
        [
          o('Ong giữ số sâu ở mức thấp, không diệt sạch sâu', 'The wasps keep caterpillars low but do not wipe them out', 'Sau 8 tuần, ruộng 2 còn 8 con/m², ruộng 1 đã lên 70 con/m².', 'After 8 weeks field 2 has 8 per m² and field 1 has 70.'),
          o('Ong diệt sạch sâu ngay từ những tuần đầu tiên', 'The wasps wipe out the caterpillars in the first weeks', 'Con đọc đường ruộng 2 ở tuần 2 và tuần 8 xem có chạm số 0 không.', 'Read field 2 at weeks 2 and 8. Does the line reach 0?'),
          o('Ong làm sâu ở ruộng 2 sinh sôi nhiều hơn ruộng 1', 'The wasps make field 2 have more caterpillars than field 1', 'Con so hai đường ở cùng một tuần xem đường nào cao hơn.', 'Compare the two lines in the same week. Which is higher?'),
          o('Ong không tác động gì, vì lúc đầu hai ruộng như nhau', 'The wasps do nothing, as both fields start the same', 'Bắt đầu như nhau mới dễ so sánh. Con xem hai đường tách ra thế nào sau đó.', 'Starting the same makes the comparison fair. See how the lines separate later.')
        ],
        'Đó là khống chế sinh học: loài này kìm số lượng loài kia. Sâu còn ít thì ong cũng còn chỗ đẻ trứng để ở lại ruộng.',
        'This is biological control: one species holds down the numbers of another. With a few caterpillars left, the wasps can stay in the field.', figBugs),
      // q14 · vận dụng · (60 − 25) × 4 × 2 × 5 = 1 400
      q('q14', 'compute', 'b8-environment', 2,
        'Nhà Ly cách trường 4 km. Mỗi tuần Ly đi học 5 ngày, ngày nào cũng một lượt đi và một lượt về. Theo bảng (số giả sử), đổi từ xe máy sang xe buýt thì mỗi tuần bớt được bao nhiêu gam CO₂?',
        'Ly lives 4 km from school and goes there and back 5 days a week. Using the table (made-up numbers), how many grams of CO₂ a week are saved by switching from motorbike to bus?',
        [
          o('1 400 g', '1 400 g', 'Mỗi tuần 4 × 2 × 5 = 40 km, mỗi km bớt 60 − 25 = 35 g, nên 40 × 35 = 1 400.', '4 × 2 × 5 = 40 km a week, saving 60 − 25 = 35 g per km, so 40 × 35 = 1 400.'),
          o('700 g', '700 g', 'Cách này mới tính một lượt mỗi ngày. Con đọc lại số lượt đi trong ngày.', 'This counts only one trip a day. Check how many trips there are.'),
          o('1 000 g', '1 000 g', 'Số này là CO₂ khi đi xe buýt cả tuần, chưa phải phần bớt được.', 'This is the CO₂ from the bus for the week, not the amount saved.'),
          o('2 400 g', '2 400 g', 'Số này là CO₂ khi đi xe máy. Đi xe buýt vẫn thải ra một phần, con trừ đi.', 'This is the CO₂ from the motorbike. The bus still gives off some; subtract it.')
        ],
        'Đi xe buýt, đạp xe hay đi chung xe đều giúp bớt khí thải. CO₂ là khí nhà kính, góp phần làm khí hậu nóng lên.',
        'Taking the bus, cycling or sharing a ride all cut emissions. CO₂ is a greenhouse gas that helps to warm the climate.', figCo2),
      // q15 · tìm lỗi sai
      q('q15', 'find-error', 'b8-environment', 2,
        'Một người hay mua chim rừng bị bẫy ở chợ về thả và nói: “Càng mua nhiều thì càng cứu được nhiều chim.” Điều gì khiến cách này có thể làm hại chim rừng?',
        'Someone often buys trapped wild birds at the market to set them free and says: “The more I buy, the more birds I save.” Why might this harm wild birds?',
        [
          o('Có người mua thì người bẫy càng đi bắt thêm', 'When people buy, trappers go and catch more', 'Bẫy chim bán được tiền nên nhiều chim bị bắt hơn, không ít con chết dọc đường.', 'Trapping earns money, so more birds are caught, and many die on the way.'),
          o('Chim được thả về rừng sẽ ăn hết sâu có ích', 'The freed birds will eat all the useful insects', 'Chim rừng vốn là một mắt xích ở đó. Con nghĩ về việc mua bán.', 'Wild birds already belong in that food web. Think about the buying and selling.'),
          o('Chim rừng chỉ sống được khi có người nuôi', 'Wild birds can live only if people keep them', 'Chim rừng vốn tự sống được ngoài tự nhiên. Con xem chuyện gì xảy ra trước khi chim tới chợ.', 'Wild birds live on their own in nature. Think about what happens before they reach the market.'),
          o('Thả chim nhiều sẽ làm rừng hết chỗ cho cây', 'Freeing many birds leaves no room for trees', 'Chim không chiếm chỗ của cây, còn giúp phát tán hạt. Con nghĩ về người đi bẫy.', 'Birds do not take the space of trees; they even spread seeds. Think about the trappers.')
        ],
        'Muốn giúp chim rừng: không mua, giữ rừng, và nhờ người lớn báo kiểm lâm khi thấy bẫy hoặc chỗ bán động vật hoang dã.',
        'To help wild birds: do not buy them, protect forests, and ask an adult to tell the rangers about traps or wildlife sales.')
    ] },
    { title: { vi: 'Phần 4 · Ôn cả học kì (Chương V, VI, VII)', en: 'Part 4 · Whole-term review (Chapters V, VI, VII)' }, items: [
      // q16 · nhận biết
      q('q16', 'real-world', 'p8-current-effects', 1,
        'Xe đạp điện đang sạc: bên trong acquy các chất bị biến đổi, vỏ bộ sạc ấm lên, đèn báo sáng đỏ. Theo thứ tự ấy, đó là những tác dụng nào của dòng điện?',
        'An electric bike is charging: substances inside the battery change, the charger’s case gets warm, and a red light glows. In that order, which effects of electric current are these?',
        [
          o('Hoá học, nhiệt, phát sáng', 'Chemical, heating, light', 'Chất biến đổi là hoá học, vỏ ấm lên là nhiệt, đèn sáng là phát sáng.', 'Changing substances is chemical, warming is heating, and the glowing lamp is light.'),
          o('Nhiệt, hoá học, phát sáng', 'Heating, chemical, light', 'Hai tác dụng đầu bị đổi chỗ. Con đọc lại xem chuyện gì được kể trước.', 'The first two are swapped. Read which one is described first.'),
          o('Sinh lí, nhiệt, phát sáng', 'Physiological, heating, light', 'Tác dụng đầu này xảy ra ở cơ thể sinh vật. Con xem trong acquy có gì thay đổi.', 'That first effect happens in living bodies. What changes inside the battery?'),
          o('Hoá học, phát sáng, nhiệt', 'Chemical, light, heating', 'Tác dụng đầu hợp lí. Con ghép lại hai hiện tượng sau theo đúng thứ tự.', 'The first one fits. Match the other two in the right order.')
        ],
        'Một thiết bị có thể có nhiều tác dụng cùng lúc. Sạc xe thì để nơi thoáng; thấy bộ sạc nóng bất thường, có mùi khét thì báo ngay người lớn.',
        'One device can show several effects at once. Charge bikes in an airy place; if the charger is unusually hot or smells burnt, tell an adult at once.'),
      // q17 · vận dụng
      q('q17', 'what-if', 'p8-circuits', 3,
        'Hình vẽ mạch chuông cửa chạy pin, nút nhấn đang nhả. Một hôm nút bị kẹt ở vị trí nhấn xuống, không nảy lên được. Chuông sẽ thế nào?',
        'The drawing shows a battery doorbell with its button released. One day the button sticks in the pressed position and will not spring back. What does the bell do?',
        [
          o('Kêu mãi, vì mạch luôn kín', 'It keeps ringing, as the circuit stays closed', 'Thanh kim loại nối liền hai đầu tiếp xúc nên dòng điện chạy liên tục.', 'The metal bar joins the two contacts, so current keeps flowing.'),
          o('Im hẳn, vì mạch luôn hở', 'It stays silent, as the circuit stays open', 'Mạch hở là khi nút nhả như trong hình. Con tưởng tượng thanh kim loại hạ xuống.', 'The circuit is open when the button is up, as shown. Imagine the bar moving down.'),
          o('Kêu một tiếng rồi im, vì mạch bị ngắt', 'It rings once, then stops, as the circuit breaks', 'Muốn mạch bị ngắt thì nút phải nảy lên. Con đọc lại nút đang kẹt ở đâu.', 'For the circuit to break, the button must spring up. Check where it is stuck.'),
          o('Im hẳn, vì pin bị nối tắt', 'It stays silent, as the battery is short-circuited', 'Nối tắt là khi dây nối thẳng hai cực pin, không qua chuông. Con lần theo vòng dây.', 'A short circuit joins the battery ends without passing the bell. Trace the loop.')
        ],
        'Nút nhấn là một công tắc: nhấn thì mạch kín, nhả thì mạch hở. Chuông kêu mãi làm pin mau hết, nên nhờ người lớn tháo pin rồi sửa nút.',
        'A push button is a switch: pressed is closed, released is open. Constant ringing drains the battery, so ask an adult to take it out and fix the button.', figBell),
      // q18 · thông hiểu
      q('q18', 'explain', 'p8-heat-transfer', 0,
        'Trưa nắng, nhà bà lợp lá cọ dày mát hơn nhà bên lợp tôn mỏng. Mái lá làm nhiệt truyền vào nhà chậm hơn chủ yếu nhờ đâu?',
        'At noon, Grandma’s house with a thick palm-leaf roof is cooler than the next one with a thin metal roof. What mainly slows the heat coming through the leaves?',
        [
          o('Lá khô và không khí giữa các lớp lá dẫn nhiệt kém', 'Dry leaves and the air between them conduct heat poorly', 'Mái dày, nhiều lớp khí nhỏ bị giữ lại nên nhiệt đi qua rất chậm.', 'A thick roof traps many small pockets of air, so heat passes slowly.'),
          o('Lá khô dẫn nhiệt tốt nên đẩy hết nhiệt ra ngoài', 'Dry leaves conduct heat well and send it all outside', 'Vật dẫn nhiệt tốt thì đưa nhiệt vào nhà nhanh hơn. Con so lá với kim loại.', 'A good conductor would let heat in faster. Compare leaves with metal.'),
          o('Lá khô tự tạo ra hơi lạnh khi có nắng chiếu vào', 'Dry leaves make cold air when the sun shines on them', 'Không vật nào tự tạo ra “hơi lạnh”. Con nghĩ xem nhiệt đi qua mái nhanh hay chậm.', 'Nothing makes “cold” by itself. Think about how fast heat goes through the roof.'),
          o('Mái tôn dẫn nhiệt kém nên giữ lại nhiệt trong nhà', 'Metal conducts heat poorly, so it keeps heat in', 'Tôn là kim loại. Con nhớ lại kim loại dẫn nhiệt tốt hay kém.', 'The roof is metal. Recall whether metals conduct heat well.')
        ],
        'Kim loại dẫn nhiệt tốt nên mái tôn mỏng nóng lên là truyền ngay vào trong. Nhiều nhà lót thêm lớp xốp dưới mái tôn cũng vì lẽ này.',
        'Metal conducts heat well, so a thin metal roof quickly passes heat inside. That is why many homes add a foam layer under it.'),
      // q19 · thông hiểu
      q('q19', 'explain', 'p8-thermal-expansion', 2,
        'Nhúng nhiệt kế rượu vào nước ấm, cả rượu lẫn ống thuỷ tinh đều nóng lên và nở ra. Vì sao cột rượu vẫn dâng cao?',
        'When an alcohol thermometer is put in warm water, both the alcohol and the glass tube warm up and expand. Why does the column still rise?',
        [
          o('Rượu nở vì nhiệt nhiều hơn thuỷ tinh', 'Alcohol expands more than glass', 'Chỗ chứa rộng ra rất ít, còn rượu nở nhiều nên phải dâng lên trong ống.', 'The space grows only a little while the alcohol grows a lot, so it climbs the tube.'),
          o('Thuỷ tinh co lại nên ép rượu dâng lên', 'The glass shrinks and squeezes the alcohol up', 'Đề nói ống thuỷ tinh cũng nở ra. Con so xem chất nào nở nhiều hơn.', 'The question says the glass expands too. Compare which one expands more.'),
          o('Nước ấm thấm qua ống, đẩy rượu dâng lên', 'Warm water seeps in and pushes the alcohol up', 'Ống kín, nước không vào được. Con xét sự thay đổi thể tích của rượu.', 'The tube is sealed and water cannot get in. Think about the alcohol’s volume.'),
          o('Rượu nóng lên thì có thêm phân tử mới', 'Warm alcohol gains new molecules', 'Số phân tử không đổi, chúng chỉ ở xa nhau hơn. Con nghĩ xem điều đó làm thể tích ra sao.', 'The number of molecules stays the same; they just move apart. What does that do to the volume?')
        ],
        'Với cùng thể tích và cùng độ tăng nhiệt độ, chất lỏng thường nở nhiều hơn chất rắn. Nhờ vậy mới làm được nhiệt kế.',
        'For the same volume and temperature rise, liquids usually expand more than solids. That is what makes such thermometers work.'),
      // q20 · vận dụng · (4 × 80 + 6 × 30) : 10 = 50
      q('q20', 'compute', 'p8-bath-mix', 1,
        'Người lớn đổ hai xô nước trong hình vào một thùng to rồi khuấy đều (số giả sử). Bỏ qua hao phí nhiệt, nước trong thùng có nhiệt độ bao nhiêu?',
        'An adult pours the two buckets of water in the drawing into a large tub and stirs (made-up numbers). Ignoring heat losses, what is the temperature in the tub?',
        [
          o('50 °C', '50 °C', '4 × (80 − t) = 6 × (t − 30), nên 10t = 500 và t = 50.', '4 × (80 − t) = 6 × (t − 30), so 10t = 500 and t = 50.'),
          o('20 °C', '20 °C', 'Trộn nước nóng với nước ấm thì không thể lạnh hơn cả hai. Con kiểm tra lại dấu trong phương trình.', 'Mixing cannot give water colder than both. Check the signs in your equation.'),
          o('55 °C', '55 °C', 'Số này là trung bình cộng của hai nhiệt độ. Hai xô không có lượng nước bằng nhau.', 'This is the plain average of the two temperatures. The buckets do not hold equal amounts.'),
          o('60 °C', '60 °C', 'Số này ghép nhầm 6 L với nước nóng. Con xem lại xô nào có bao nhiêu lít.', 'This pairs 6 L with the hot water. Check how many litres each bucket holds.')
        ],
        'Nhiệt nước nóng toả ra bằng nhiệt nước mát thu vào. Phần nước mát nhiều hơn nên kết quả gần 30 °C hơn. Nước 50 °C vẫn có thể gây bỏng, con không chạm tay vào.',
        'Heat given out by the hot water equals heat taken in by the cooler water. There is more cooler water, so the result is closer to 30 °C. Water at 50 °C can still burn, so do not touch it.', figMix),
      // q21 · thông hiểu
      q('q21', 'explain', 'b8-digestion', 3,
        'Vận động viên uống nước có glucose thì thấy đỡ mệt nhanh hơn là ăn cơm. Vì sao glucose tới được cơ nhanh hơn?',
        'An athlete feels less tired sooner after a glucose drink than after eating rice. Why does the glucose reach the muscles faster?',
        [
          o('Glucose hấp thụ được ngay, tinh bột phải bị cắt nhỏ trước', 'Glucose is absorbed directly; starch must be cut up first', 'Glucose đủ nhỏ để qua thành ruột vào máu, không phải chờ enzyme.', 'Glucose is small enough to cross the gut wall without waiting for enzymes.'),
          o('Glucose đi thẳng từ dạ dày sang cơ, không cần qua máu', 'Glucose goes straight from stomach to muscle, not via blood', 'Muốn tới cơ, chất nào cũng phải theo dòng máu. Con so công đoạn trước khi vào máu.', 'Everything travels to muscle in the blood. Compare what happens before it gets there.'),
          o('Cơm không cho năng lượng, chỉ có glucose mới cho', 'Rice gives no energy; only glucose does', 'Tinh bột trong cơm cuối cùng cũng thành glucose. Con nghĩ về thời gian tiêu hoá.', 'The starch in rice ends up as glucose too. Think about digestion time.'),
          o('Glucose được enzyme cắt nhanh hơn enzyme cắt tinh bột', 'Enzymes cut glucose faster than they cut starch', 'Glucose là sản phẩm cuối cùng của tinh bột. Con xem nó còn phải bị cắt nữa không.', 'Glucose is the end product of starch. Does it need any cutting?')
        ],
        'Tinh bột → … → glucose → máu → tế bào. Đồ uống ngọt chỉ hợp lúc vận động lâu; hằng ngày, cơm cùng rau quả và nước lọc vẫn tốt hơn.',
        'Starch → … → glucose → blood → cells. Sweet drinks suit long exercise only; day to day, rice with vegetables and plain water is better.'),
      // q22 · vận dụng
      q('q22', 'connect', 'b8-breathing', 0,
        'Vừa chạy tiếp sức xong, Hải thở gấp, tim đập nhanh, mặt đỏ và đổ mồ hôi. Cơ vừa tạo ra nhiều CO₂. Phần lớn CO₂ này ra khỏi cơ thể bằng đường nào?',
        'After a relay race, Hai breathes hard, with a fast heartbeat, a red face and sweat. The muscles have just made a lot of CO₂. How does most of it leave the body?',
        [
          o('Theo máu tới phổi, rồi ra cùng khí thở', 'In blood to the lungs, then out with the breath', 'Tim đập nhanh chở CO₂ về phổi sớm hơn, thở gấp đẩy khí ra nhiều hơn.', 'A fast heart brings CO₂ to the lungs sooner, and hard breathing pushes more out.'),
          o('Theo máu tới da, rồi ra cùng mồ hôi', 'In blood to the skin, then out with the sweat', 'Mồ hôi chủ yếu mang nước và muối. Con tìm nơi trao đổi khí giữa máu và không khí.', 'Sweat carries mainly water and salt. Find where blood and air exchange gases.'),
          o('Theo máu tới ruột già, rồi ra cùng phân', 'In blood to the large intestine, then out as faeces', 'Phân chủ yếu là phần thức ăn không tiêu hoá được. Con nghĩ về một chất khí.', 'Faeces are mainly undigested food. Think about how a gas leaves.'),
          o('Ở lại trong cơ, tới khi cơ dùng hết', 'It stays in the muscles until they use it up', 'CO₂ là chất thải, cơ không dùng lại được. Con lần theo dòng máu rời khỏi cơ.', 'CO₂ is waste and muscles cannot reuse it. Follow the blood leaving the muscle.')
        ],
        'CO₂ khuếch tán từ cơ vào máu, theo máu về phổi rồi từ máu ra phế nang. Mặt đỏ và mồ hôi thì giúp cơ thể toả nhiệt.',
        'CO₂ diffuses from muscle to blood, travels to the lungs, and passes from blood into the alveoli. The red face and sweat help the body lose heat.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · 360 : 900 = 0,4; 90 : 900 = 0,1
    { id: 'tl1', points: 1.5, review: 'b8-environment',
      prompt: { vi: '**Bài 1** (1,5 điểm). Hồ của xã chứa 900 m³ nước. Một xưởng xả nước thải chưa xử lí xuống hồ trong nhiều tháng. Bảng ghi kết quả điều tra trước và sau đó (số giả sử).\na) Tính mật độ cá rô trước và sau khi có nước thải.\nb) Độ đa dạng của quần xã trong hồ thay đổi thế nào? Dựa vào số liệu nào?\nc) Lượng O₂ trong nước là nhân tố vô sinh hay hữu sinh? Vì sao O₂ quá ít lại làm cá chết?\nd) Nêu hai việc cần làm để cứu hồ.\ne) Bạn Bình nói: “Hôm nay xưởng ngừng xả thì tuần sau hồ lại như cũ.” Vì sao chưa chắc?',
        en: '**Problem 1** (1.5 points). A village lake holds 900 m³ of water. For many months a workshop pours untreated waste water into it. The table shows surveys before and after (made-up numbers).\na) Work out the density of perch before and after the waste water.\nb) How does the diversity of the lake community change? Which numbers show it?\nc) Is the amount of O₂ in the water an abiotic or a biotic factor? Why does too little O₂ kill fish?\nd) Name two things to do to save the lake.\ne) Binh says: “If the workshop stops today, the lake will be back to normal next week.” Why is this not certain?' },
      solution: { vi: '• a) Trước: 360 : 900 = 0,4 (con/m³) (0,25 điểm)\n• Sau: 90 : 900 = 0,1 (con/m³) (0,25 điểm)\n• b) Độ đa dạng giảm: số loài từ 14 còn 5, số cá rô cũng ít đi nhiều (0,25 điểm)\n• c) Là nhân tố vô sinh. Cá cần O₂ để hô hấp, O₂ quá ít thì tế bào không đủ năng lượng để sống (0,25 điểm)\n• d) Hai việc hợp lí, ví dụ: xưởng phải xử lí nước thải trước khi xả; người dân báo chính quyền; dọn rác, trồng lại cây quanh hồ cùng người lớn (0,25 điểm)\n• e) Chất độc còn trong nước và bùn, các loài cần thời gian sinh sản và quay lại, nên hồ phục hồi chậm (0,25 điểm)\n• Tự chấm: đúng cả năm câu là **Đúng hết**; đúng ba hoặc bốn câu là **Đúng một phần**; đúng nhiều nhất hai câu là **Chưa đúng**.',
        en: '• a) Before: 360 ÷ 900 = 0.4 fish/m³ (0.25 pts)\n• After: 90 ÷ 900 = 0.1 fish/m³ (0.25 pts)\n• b) Diversity falls: from 14 species to 5, and far fewer perch (0.25 pts)\n• c) It is abiotic. Fish need O₂ to respire; with too little, their cells do not get enough energy to live (0.25 pts)\n• d) Any two sensible actions, for example: the workshop must treat its waste water first; residents report it to the authorities; clear litter and replant around the lake with adults (0.25 pts)\n• e) Poisons stay in the water and mud, and species need time to breed and return, so the lake recovers slowly (0.25 pts)\n• Mark yourself: all five parts right is **All right**; three or four is **Partly right**; two or fewer is **Not yet right**.' },
      figure: figLake },
    // tl2 · 2 × (70 − 40) = m × (40 − 20) → m = 3
    { id: 'tl2', points: 1.5, review: 'p8-bath-mix',
      prompt: { vi: '**Bài 2** (1,5 điểm). Lớp 8C đi dã ngoại trên núi cùng thầy cô. Đêm xuống, trời rất lạnh.\na) Bật công tắc mà đèn pin không sáng, dù pin và bóng đèn đều tốt. Mạch đang kín hay hở? Kể một chỗ cần kiểm tra.\nb) Thầy có 2 L nước 70 °C, muốn pha với nước suối đã lọc 20 °C để được nước 40 °C cho cả lớp rửa mặt. Bỏ qua hao phí nhiệt, cần bao nhiêu lít nước 20 °C?\nc) Nêu hai phản ứng của cơ thể khi gặp lạnh và cho biết mỗi phản ứng có ích gì.\nd) Một bạn định mang bếp than đang cháy vào lều rồi kéo kín cửa cho ấm. Vì sao việc này rất nguy hiểm? Con sẽ làm gì khi thấy vậy?',
        en: '**Problem 2** (1.5 points). Class 8C goes on a mountain trip with their teachers. At night it is very cold.\na) A torch is switched on but does not light, though the battery and bulb are fine. Is the circuit closed or open? Name one place to check.\nb) The teacher has 2 L of water at 70 °C and wants to mix it with filtered stream water at 20 °C to get 40 °C for washing faces. Ignoring heat losses, how many litres of water at 20 °C are needed?\nc) Name two ways the body responds to cold and say how each one helps.\nd) A classmate wants to carry a burning charcoal stove into the tent and zip it shut for warmth. Why is this very dangerous? What would you do?' },
      solution: { vi: '• a) Mạch hở. Kiểm tra công tắc, chỗ pin chạm vào lò xo hoặc chỗ vặn bóng đèn (0,25 điểm)\n• b) Gọi m là số lít nước 20 °C. Nhiệt toả ra bằng nhiệt thu vào: 2 × (70 − 40) = m × (40 − 20) (0,25 điểm)\n• 60 = 20 × m nên m = 3 (L) (0,25 điểm)\n• c) Mạch máu dưới da co lại để bớt mất nhiệt; cơ run để sinh thêm nhiệt. Nêu nổi da gà thay cho một ý cũng được (0,25 điểm)\n• d) Than cháy trong chỗ kín sinh ra khí CO rất độc, không màu, không mùi; người trong lều có thể ngất mà không kịp biết (0,25 điểm)\n• Ngăn bạn lại và báo ngay thầy cô. Nếu có người đau đầu, lơ mơ thì ra chỗ thoáng, gọi thầy cô và 115 (0,25 điểm)\n• Tự chấm: đúng cả bốn câu là **Đúng hết**; đúng hai hoặc ba câu là **Đúng một phần**; đúng nhiều nhất một câu là **Chưa đúng**.',
        en: '• a) The circuit is open. Check the switch, where the battery touches the spring, or where the bulb screws in (0.25 pts)\n• b) Let m be the litres of water at 20 °C. Heat given out equals heat taken in: 2 × (70 − 40) = m × (40 − 20) (0.25 pts)\n• 60 = 20 × m, so m = 3 L (0.25 pts)\n• c) Blood vessels under the skin narrow to lose less heat; muscles shiver to make more heat. Goosebumps may replace one of these (0.25 pts)\n• d) Charcoal burning in a closed space makes CO, a very poisonous gas with no colour or smell; people in the tent could pass out without noticing (0.25 pts)\n• Stop the classmate and tell a teacher at once. If anyone has a headache or is drowsy, get to fresh air, call a teacher and 115 (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three is **Partly right**; one or none is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'khtn8-t5', course: 'khtn8', grade: 8, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Khoa học tự nhiên 8', en: 'May practice test · Grade 8 science' },
    scope: { vi: 'Chương VIII · Sinh vật và môi trường (Bài 41–47) và ôn cả học kì: điện, nhiệt, cơ thể người', en: 'Chapter VIII · Living things and the environment (Lessons 41–47), plus a review of the term: electricity, heat, the human body' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
