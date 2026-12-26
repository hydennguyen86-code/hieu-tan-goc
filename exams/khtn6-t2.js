/* Thi thử tháng 2 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VII, Bài 30–35: nguyên sinh vật, nấm, thực vật và các bài thực hành
 * quan sát của ba nhóm này.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc b6-protists-fungi, b6-plants, b6-lab-microbes, b6-lab-field (phần mẫu cây) trong lessons/.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Chú thích "lỗi" cạnh phương án sai là nhầm lẫn mà phương án ấy bắt được.
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q07, q10, q11, q13, q16, q18, q20, tl1, tl2.
 * tests/exams-khtn6-t2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#cbd5e1', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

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
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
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
  function arrow(x1, y1, x2, y2, color, cls, w) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, w || 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 7, by + ux * 7], [bx + uy * 7, by - ux * 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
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
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3]) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: ba nguyên sinh vật, mỗi hình phóng to khác nhau ---------- */
  var figProtists = (function () {
    var s = '', i, a, X = 72, Y = 84;
    s += '<ellipse class="slipper" cx="' + X + '" cy="' + Y + '" rx="28" ry="50" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/>';
    for (i = 0; i < 24; i++) { a = i * Math.PI / 12; s += line(X + 29 * Math.cos(a), Y + 51 * Math.sin(a), X + 38 * Math.cos(a), Y + 60 * Math.sin(a), BLUE, 2, 'cilia'); }
    s += circle(X, Y, 11, '#1d4ed8', null, 'nucleus');
    s += path('M160,96 Q146,74 170,70 Q168,38 190,56 Q206,20 218,58 Q250,44 240,78 Q266,96 236,106 Q238,138 210,122 Q186,146 182,116 Q154,124 160,96 Z', '#fde68a', AMBER, 3, 'blob') + circle(204, 88, 11, AMBER, null, 'nucleus');
    s += '<ellipse class="spindle" cx="330" cy="100" rx="22" ry="42" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' + circle(330, 104, 10, GREEN, null, 'nucleus') + path('M330,58 q-20,-10 0,-20 t0,-20', 'none', GREEN, 3, 'tail');
    ['X', 'Y', 'Z'].forEach(function (n, k) { s += label([72, 204, 330][k], 170, n, '', { size: 22 }); });
    return fig(192, s, 'Ba sinh vật nhỏ, mỗi hình phóng to khác nhau. X thon dài, quanh thân có nhiều lông ngắn. Y có thân chìa ra nhiều phía, không có hình dạng cố định. Z có một sợi dài ở đầu.',
      'Three tiny living things, each magnified differently. X is long, with many short hairs all round. Y has a body that bulges out in many directions with no fixed shape. Z has one long thread at its front.');
  })();

  /* ---------- q03: áp phích ---------- */
  var figPoster = fig(252, table([14, 84, 190, 386], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Line'], ['Bệnh', 'Disease'], ['Cách phòng', 'How to prevent it']],
    ['1', ['Kiết lị', 'Dysentery'], ['Rửa tay sạch', 'Wash your hands']], ['2', ['Sốt rét', 'Malaria'], ['Ngủ trong màn', 'Sleep under a net']],
    ['3', ['Kiết lị', 'Dysentery'], ['Uống nước chín', 'Drink boiled water']], ['4', ['Sốt rét', 'Malaria'], ['Đeo khẩu trang', 'Wear a face mask']]
  ]), 'Áp phích phòng bệnh. Dòng 1: kiết lị, rửa tay sạch. Dòng 2: sốt rét, ngủ trong màn. Dòng 3: kiết lị, uống nước chín. Dòng 4: sốt rét, đeo khẩu trang.',
  'A health poster. Line 1: dysentery, wash your hands. Line 2: malaria, sleep under a net. Line 3: dysentery, drink boiled water. Line 4: malaria, wear a face mask.');

  /* ---------- q07: ba chai nước đường, bong bóng bịt miệng chai; 1 cm bề rộng bong bóng = 9 đơn vị ---------- */
  var figYeast = (function () {
    var s = '';
    [[10, ['Có men', 'Yeast'], ['ấm', 'warm']], [3, ['Có men', 'Yeast'], ['lạnh', 'cold']], [0, ['Không men', 'No yeast'], ['ấm', 'warm']]].forEach(function (v, i) {
      var x = 72 + i * 128, r = v[0] * 4.5;
      s += label(x, 20, 'Chai ' + (i + 1), 'Bottle ' + (i + 1)) + (r ? circle(x, 134 - r, r, '#fca5a5', RED, 'balloon') : path('M' + (x - 8) + ',132 q-4,-14 8,-12 q14,2 8,12', '#fca5a5', RED, 3, 'flat'));
      s += path('M' + (x - 9) + ',134 V154 L' + (x - 28) + ',174 V226 H' + (x + 28) + ' V174 L' + (x + 9) + ',154 V134 Z', '#fff', SOFT, 3, 'bottle') + rect(x - 26, 186, 52, 38, '#fde68a', null, 'drink');
      s += (v[0] === 10 ? label(x, 134 - r, '10 cm', '') : label(x, i === 1 ? 92 : 104, v[0] + ' cm', '')) + label(x, 248, v[1][0], v[1][1]) + label(x, 274, v[2][0], v[2][1]);
    });
    return fig(292, s, 'Ba chai nước đường, miệng chai chụp một bong bóng; số ghi là bề rộng của bong bóng sau 1 giờ. Chai 1 có men, để ấm: 10 cm. Chai 2 có men, để lạnh: 3 cm. Chai 3 không men, để ấm: 0 cm.',
      'Three bottles of sugar water, each with a balloon over its mouth; the number is the width of the balloon after 1 hour. Bottle 1, yeast, warm: 10 cm. Bottle 2, yeast, cold: 3 cm. Bottle 3, no yeast, warm: 0 cm.');
  })();

  /* ---------- q10: việc của nấm ---------- */
  var figJobs = fig(252, table([14, 84, 198, 394], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Nấm', 'Fungus'], ['Việc của nấm', 'What it does']],
    ['1', ['Nấm men', 'Yeast'], ['Làm bột mì nở', 'Makes dough rise']], ['2', ['Nấm rừng', 'Forest'], ['Quang hợp', 'Uses sunlight']],
    ['3', ['Nấm rơm', 'Straw'], ['Làm món ăn', 'Is eaten as food']], ['4', ['Mốc', 'Mould'], ['Làm hỏng thức ăn', 'Spoils food']]
  ]), 'Bảng của Trí. Dòng 1: nấm men, làm bột mì nở. Dòng 2: nấm trong rừng, quang hợp. Dòng 3: nấm rơm, làm món ăn. Dòng 4: mốc, làm hỏng thức ăn.',
  'Tri’s table. Row 1: yeast, makes dough rise. Row 2: forest mushrooms, make food with sunlight. Row 3: straw mushrooms, eaten as food. Row 4: mould, spoils food.');

  /* ---------- q11: nấm rơm bổ dọc mọc trên rơm ---------- */
  var figMushroom = (function () {
    var s = rect(20, 182, 360, 60, '#fef3c7', AMBER, 'straw', 6), i;
    for (i = 0; i < 11; i++) s += line(34 + i * 32, 192 + (i % 3) * 14, 56 + i * 32, 198 + (i % 3) * 14, '#d6a552', 3);
    s += rect(186, 96, 28, 88, '#f5f5f4', INK, 'stalk', 4) + path('M130,96 Q200,-10 270,96 Z', '#d6d3d1', INK, 3, 'cap');
    for (i = 0; i < 8; i++) if (i !== 3 && i !== 4) s += line(146 + i * 15.5, 98, 146 + i * 15.5, 114, INK, 3, 'gill');
    s += path('M192,184 q-10,18 -34,24 M200,184 q2,20 -6,42 M208,184 q14,20 40,26', 'none', '#f8fafc', 5) + path('M192,184 q-10,18 -34,24 M200,184 q2,20 -6,42 M208,184 q14,20 40,26', 'none', INK, 2, 'thread');
    [[236, 66, 322, 48, '1'], [250, 108, 322, 100, '2'], [212, 144, 322, 146, '3'], [246, 209, 322, 212, '4']].forEach(function (p) { s += line(p[0], p[1], p[2], p[3], BLUE, 2, 'lead') + circle(p[2] + 18, p[3], 16, '#fff', BLUE, 'mark') + label(p[2] + 18, p[3], p[4], '', { color: BLUE }); });
    return fig(256, s, 'Cây nấm rơm bổ dọc mọc trên rơm. Số 1 chỉ phần hình chiếc ô ở trên cùng. Số 2 chỉ các lá mỏng ngay dưới phần ấy. Số 3 chỉ phần thân đứng. Số 4 chỉ những sợi mảnh nằm trong rơm.',
      'A straw mushroom cut in half, growing on straw. Number 1 is the umbrella-shaped top. Number 2 is the thin sheets just below it. Number 3 is the upright part. Number 4 is the thin threads inside the straw.');
  })();

  /* ---------- q13: số loài trong vườn thực vật, 1 loài = 3 đơn vị ---------- */
  var figGarden = (function () {
    var s = '', d = [[['Rêu', 'Mosses'], 12], [['Dương xỉ', 'Ferns'], 18], [['Hạt trần', 'Conifers'], 9], [['Hạt kín', 'Flowering'], 61]];
    d.forEach(function (v, i) { var y = 18 + i * 44; s += label(124, y + 16, v[0][0], v[0][1], { anchor: 'end' }) + rect(134, y, v[1] * 3, 32, '#86efac', GREEN, 'bar') + label(134 + v[1] * 3 + 20, y + 16, String(v[1])); });
    return fig(200, s + line(134, 10, 134, 190, INK, 3), 'Biểu đồ số loài cây trong vườn. Rêu 12, dương xỉ 18, hạt trần 9, hạt kín 61.', 'A chart of plant species in a garden. Mosses 12, ferns 18, conifers (gymnosperms) 9, flowering plants 61.');
  })();

  /* ---------- q16: ba cách sinh ra cây con ---------- */
  var figCycles = (function () {
    var s = '';
    [['P', ['Nón', 'Cone'], ['Hạt lộ ra', 'Bare seeds']], ['Q', ['Hoa', 'Flower'], ['Quả có hạt', 'Seeds in fruit']], ['R', ['Túi', 'Capsule'], ['Bào tử', 'Spores']]].forEach(function (r, i) {
      var y = 18 + i * 60;
      s += label(24, y + 22, r[0], '', { size: 24, color: BLUE }) + rect(48, y, 92, 44, '#dcfce7', GREEN, 'step', 8) + label(94, y + 22, r[1][0], r[1][1]) + arrow(142, y + 22, 164, y + 22, SOFT);
      s += rect(166, y, 138, 44, '#fef3c7', AMBER, 'step', 8) + label(235, y + 22, r[2][0], r[2][1]) + arrow(306, y + 22, 324, y + 22, SOFT) + path('M356,' + (y + 42) + ' V' + (y + 18) + ' M356,' + (y + 28) + ' q-18,-2 -20,-18 q18,0 20,18 M356,' + (y + 24) + ' q18,-2 20,-18 q-18,0 -20,18', '#86efac', GREEN, 3, 'plantlet');
    });
    return fig(200, s, 'Ba cách sinh ra cây con. P: nón, rồi hạt lộ ra, rồi cây con. Q: hoa, rồi quả có hạt, rồi cây con. R: túi, rồi bào tử, rồi cây con.',
      'Three ways to make a new plant. P: a cone, then bare seeds, then a young plant. Q: a flower, then seeds in a fruit, then a young plant. R: a capsule, then spores, then a young plant.');
  })();

  /* ---------- q18: khí carbon dioxide trong nhà kính, 1 giờ = 17 đơn vị, 100 mL = 30 đơn vị ---------- */
  var AIR = [[6, 600], [10, 400], [14, 300], [18, 350], [22, 500]];
  var figAir = (function () {
    var X = function (h) { return 78 + (h - 6) * 18; }, Y = function (v) { return 216 - (v - 200) * 0.38; }, s = label(14, 22, 'CO₂ (mL trong mỗi m³)', 'CO₂ (mL in each m³)', { anchor: 'start' });
    [200, 300, 400, 500, 600].forEach(function (v) { s += line(X(6), Y(v), X(22), Y(v), v === 200 ? INK : GRID, 2, 'grid') + label(66, Y(v), String(v), '', { anchor: 'end', weight: 500 }); });
    AIR.forEach(function (p) { s += line(X(p[0]), Y(200), X(p[0]), Y(600), GRID, 2) + label(X(p[0]), 236, String(p[0]), '', { weight: 500 }); });
    s += path('M' + AIR.map(function (p) { return f(X(p[0])) + ',' + f(Y(p[1])); }).join(' L'), 'none', GREEN, 4, 'graph') + AIR.map(function (p) { return circle(X(p[0]), Y(p[1]), 6, GREEN, null, 'dot'); }).join('');
    return fig(278, s + label(222, 260, 'Giờ trong ngày', 'Time of day (hours)'), 'Đồ thị khí carbon dioxide trong nhà kính. 6 giờ: 600. 10 giờ: 400. 14 giờ: 300. 18 giờ: 350. 22 giờ: 500 mL trong mỗi mét khối.',
      'A graph of carbon dioxide in a greenhouse. 6:00: 600. 10:00: 400. 14:00: 300. 18:00: 350. 22:00: 500 mL in each cubic metre.');
  })();

  /* ---------- q20: ghi chép của nhóm Diệp ---------- */
  var figNotes = fig(244, table([14, 84, 272, 386], [16, 60, 116, 172, 228], [
    [['Mẫu', 'No.'], ['Dấu hiệu', 'Signs seen'], ['Xếp vào', 'Group']],
    ['1', ['Quả tách ra,', 'Open fruit,', 'trong có hạt', 'seeds inside'], ['Hạt kín', 'Flowering']],
    ['2', ['Thân có ống dẫn,', 'Tubes in stem,', 'có bào tử', 'has spores'], ['Dương xỉ', 'Fern']],
    ['3', ['Lá xanh,', 'Green leaves,', 'không có hoa', 'no flowers'], ['Rêu', 'Moss']]
  ]), 'Sổ của nhóm Diệp. Mẫu 1: quả tách ra, trong có hạt, xếp vào hạt kín. Mẫu 2: thân có ống dẫn, có bào tử, xếp vào dương xỉ. Mẫu 3: lá xanh, không có hoa, xếp vào rêu.',
  'Diep’s notes. Sample 1: open fruit with seeds inside, flowering plant. Sample 2: tubes in the stem, has spores, fern. Sample 3: green leaves, no flowers, moss.');

  /* ---------- tl1: tảo trong hai lọ, 1 đơn vị nghìn = 1,5 ---------- */
  var figAlgae = (function () {
    var Y = 214, s = '';
    [[30, ['Lúc đầu', 'At first']], [96, ['Lọ sáng', 'In light']], [12, ['Lọ tối', 'In dark']]].forEach(function (b, i) { var x = 46 + i * 118; s += rect(x, Y - b[0] * 1.5, 76, b[0] * 1.5, '#86efac', GREEN, 'bar') + label(x + 38, Y - b[0] * 1.5 - 16, String(b[0])) + label(x + 38, Y + 20, b[1][0], b[1][1]); });
    return fig(254, s + line(26, Y, 376, Y, INK, 3) + label(14, 20, 'Số tế bào tảo (nghìn)', 'Algae cells (thousands)', { anchor: 'start' }), 'Biểu đồ số tế bào tảo, tính bằng nghìn. Lúc đầu mỗi lọ có 30. Sau 5 ngày, lọ để chỗ sáng có 96, lọ để trong tủ tối có 12.',
      'A chart of algae cells in thousands. At first each jar has 30. After 5 days the jar in the light has 96 and the jar in a dark cupboard has 12.');
  })();

  /* ---------- tl2: đất trôi ở hai sườn đồi, 1 tấn = 7 đơn vị ---------- */
  var figSoil = (function () {
    var s = '';
    [[['Có cây', 'With trees'], 2], [['Đất trống', 'Bare soil'], 32]].forEach(function (v, i) { var y = 48 + i * 52; s += label(118, y + 18, v[0][0], v[0][1], { anchor: 'end' }) + rect(128, y, v[1] * 6.5, 36, '#d6a552', AMBER, 'bar') + label(128 + v[1] * 6.5 + 10, y + 18, String(v[1]), '', { anchor: 'start' }); });
    return fig(156, s + line(128, 40, 128, 144, INK, 3) + label(14, 22, 'Đất bị cuốn trôi trong một năm (tấn)', 'Soil washed away in a year (tonnes)', { anchor: 'start' }), 'Biểu đồ lượng đất bị cuốn trôi trong một năm. Sườn đồi có cây: 2 tấn. Sườn đồi đất trống: 32 tấn.',
      'A chart of soil washed away in a year. Slope with trees: 2 tonnes. Bare slope: 32 tonnes.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Nguyên sinh vật (Bài 30, 31)', en: 'Part 1 · Protists (Lessons 30, 31)' }, items: [
      q('q01', 'explain', 'b6-protists-fungi', 2, 'Hình vẽ ba nguyên sinh vật X, Y, Z. Chúng lần lượt là gì?', 'The picture shows three protists, X, Y and Z. What are they, in that order?', [
        o('Trùng giày, trùng biến hình, trùng roi', 'Paramecium, amoeba, Euglena', 'X có lông quanh thân, Y có thân chìa ra nhiều phía, Z có một sợi roi.', 'X has hairs all round, Y bulges out in many directions, and Z has one long tail.'),
        o('Trùng roi, trùng biến hình, trùng giày', 'Euglena, amoeba, Paramecium', 'Con ở giữa thì đúng. Con so X với Z: con nào chỉ có một sợi dài để quẫy?', 'The middle one is right. Compare X with Z: which has just one long thread to whip?'), // lỗi: nhầm lông bơi với roi
        o('Trùng giày, trùng roi, trùng biến hình', 'Paramecium, Euglena, amoeba', 'Con đầu tiên thì đúng. Con nhìn lại Y xem có sợi dài nào không.', 'The first one is right. Look at Y again: does it have a long thread?'), // lỗi: đảo hai con sau
        o('Trùng biến hình, trùng giày, trùng roi', 'Amoeba, Paramecium, Euglena', 'Con cuối thì đúng. Tên “biến hình” hợp với thân có hình cố định hay thay đổi?', 'The last one is right. Does an amoeba have a fixed shape or a changing one?') // lỗi: không hiểu "biến hình"
      ], 'Trùng giày bơi nhờ lông quanh thân, trùng roi quẫy một sợi roi, trùng biến hình chìa thân ra để di chuyển. Cả ba đều chỉ có một tế bào và tế bào có nhân.', 'A Paramecium swims with hairs all round, a Euglena whips one long tail, and an amoeba moves by pushing out parts of its body. All three have one cell with a nucleus.', figProtists),
      q('q02', 'real-world', 'b6-protists-fungi', 0, 'Nhà Vy ra biển thì thấy nước một vùng vịnh đổi màu đỏ vì tảo mọc dày đặc. Gia đình Vy nên làm gì?', 'At the seaside, Vy’s family sees that the water of a bay has turned red because algae are growing very thickly. What should they do?', [
        o('Không tắm, không ăn ốc, cá bắt ở đó', 'Do not swim or eat shellfish and fish from there', 'Một số loài tảo mọc dày có thể tạo ra chất độc.', 'Some algae make poisons when they grow this thickly.'),
        o('Cứ tắm, vì tảo làm cho nước có oxygen', 'Swim as usual, as algae add oxygen to water', 'Tảo có nắng đúng là thêm oxygen. Nhưng mọc quá dày thì một số loài còn tạo ra thứ gì?', 'Algae in sunlight do add oxygen. But when they grow too thickly, what else can some of them make?'), // lỗi: tảo luôn có lợi
        o('Chỉ cần tránh uống nước, còn ốc cá vẫn ăn', 'Just avoid drinking it; the fish are still fine', 'Ốc và cá sống ngay trong vùng nước ấy. Con nghĩ xem chất độc có thể vào đâu.', 'The shellfish and fish live in that very water. Where could the poison go?'), // lỗi: chất độc chỉ ở trong nước
        o('Vớt tảo về phơi khô để nấu canh', 'Scoop up the algae and dry them for soup', 'Có loài tảo ăn được, nhưng tảo lạ mọc dày thế này thì có chắc an toàn không?', 'Some algae can be eaten, but is this unknown thick growth surely safe?') // lỗi: tảo nào cũng ăn được
      ], 'Khi có nhiều nắng và chất bón, tảo có thể mọc dày đặc, ở biển gọi là thuỷ triều đỏ. Một số loài tạo ra chất độc nên con tránh xa và báo người lớn.', 'With plenty of sun and fertiliser, algae can grow very thickly; in the sea this is called a red tide. Some kinds make poisons, so keep away and tell an adult.'),
      q('q03', 'find-error', 'b6-protists-fungi', 3, 'Áp phích ở trạm y tế ghi cách phòng hai bệnh do nguyên sinh vật gây ra. Dòng nào cần sửa?', 'A poster at a health station tells how to prevent two diseases caused by protists. Which line needs correcting?', [
        o('Dòng 4', 'Line 4', 'Trùng sốt rét do muỗi truyền qua vết đốt, không theo hơi thở.', 'The malaria protist is spread by mosquito bites, not by breath.'),
        o('Dòng 1', 'Line 1', 'Trùng kiết lị vào người qua đường ăn uống, nên việc này có ích. Con xét tiếp các dòng khác.', 'The dysentery protist gets in through food and drink, so this helps. Check the other lines.'), // lỗi: không nối bệnh với tay bẩn
        o('Dòng 2', 'Line 2', 'Con nhớ lại con vật nào truyền bệnh này, và nó đốt vào lúc nào.', 'Recall which animal spreads this disease and when it bites.'), // lỗi: không biết muỗi truyền bệnh
        o('Dòng 3', 'Line 3', 'Trùng kiết lị có thể lẫn trong nước. Đun sôi thì mầm bệnh ra sao?', 'The dysentery protist can be in water. What does boiling do to it?') // lỗi: không biết đường lây qua nước
      ], 'Muỗi Anophen mang trùng sốt rét từ người này sang người khác, nên cần ngủ trong màn và tránh muỗi đốt. Khẩu trang không chặn được muỗi.', 'Anopheles mosquitoes carry the malaria protist from person to person, so sleep under a net and avoid bites. A face mask does not stop mosquitoes.', figPoster),
      q('q04', 'compute', 'b6-protists-fungi', 1, 'Giả sử 1 mL nước ao có 40 con trùng giày, rải đều. Cứ 20 giọt thì được 1 mL. Trong 5 giọt nước ao có khoảng bao nhiêu con trùng giày?', 'Suppose 1 mL of pond water holds 40 Paramecium, spread evenly, and 20 drops make 1 mL. About how many are there in 5 drops?', [
        o('10 con', '10', 'Tìm số con trong một giọt trước, rồi nhân với số giọt.', 'Find how many are in one drop first, then multiply by the number of drops.'),
        o('200 con', '200', 'Số này coi mỗi giọt là 1 mL. Con đọc lại xem mấy giọt mới được 1 mL.', 'This treats each drop as 1 mL. Read again how many drops make 1 mL.'), // lỗi: 40 × 5
        o('2 con', '2', 'Đây là số con trong một giọt. Đề hỏi năm giọt.', 'This is the number in one drop. The question asks about five drops.'), // lỗi: 40 : 20
        o('8 con', '8', 'Phép chia này coi 5 giọt là 1 mL. Con tìm số con trong một giọt trước.', 'This division treats 5 drops as 1 mL. Find the number in one drop first.') // lỗi: 40 : 5
      ], 'Một giọt có 40 : 20 = 2 (con). Năm giọt có 2 × 5 = 10 (con). Một giọt nước ao nhỏ xíu cũng có thể chứa nhiều nguyên sinh vật.', 'One drop holds 40 : 20 = 2. Five drops hold 2 × 5 = 10. Even a tiny drop of pond water can hold many protists.'),
      q('q05', 'real-world', 'b6-lab-microbes', 1, 'Nhóm Tâm muốn soi trùng roi và trùng giày. Trên bàn thầy cô để sẵn bốn lọ nước. Nhóm nên lấy giọt nước ở lọ nào?', 'Tam’s group wants to look at Euglena and Paramecium. The teacher has set out four jars of water. Which jar should they take a drop from?', [
        o('Lọ nước ao thầy cô vừa lấy về', 'Fresh pond water brought by the teacher', 'Nước ao có sẵn thức ăn nên nhiều nguyên sinh vật sống ở đó.', 'Pond water contains food, so many protists live in it.'),
        o('Lọ nước cất trong phòng thí nghiệm', 'Distilled water from the lab', 'Nước cất dùng để pha loãng mẫu vì gần như không có gì trong đó. Con nghĩ xem trùng giày thường sống ở đâu.', 'Distilled water is for diluting samples because it has almost nothing in it. Where do Paramecium usually live?'), // lỗi: nước nào cũng có trùng
        o('Lọ nước vừa đun sôi để nguội', 'Water that was boiled and cooled', 'Đun sôi thì các sinh vật nhỏ trong nước ra sao?', 'What does boiling do to tiny living things in water?'), // lỗi: quên tác dụng đun sôi
        o('Lọ nước uống đóng chai mới mở', 'A newly opened bottle of drinking water', 'Nước uống đã được lọc sạch cho người dùng. Con tìm nước ngoài tự nhiên.', 'Drinking water has been cleaned for people. Look for water from nature.') // lỗi: không phân biệt nước đã xử lí
      ], 'Nguyên sinh vật sống nhiều ở nước ao, hồ. Lấy nước ao là việc của người lớn; soi xong, con rửa tay bằng xà phòng.', 'Many protists live in ponds and lakes. Collecting pond water is a job for adults; wash your hands with soap after viewing.'),
      q('q06', 'find-error', 'b6-lab-microbes', 3, 'Soi giọt nước ao, Hưng ghi vào vở: “Có mấy con vi khuẩn hình đế giày, quanh thân đầy lông, đang bơi rất nhanh.” Hưng nhầm ở đâu?', 'Looking at a drop of pond water, Hung writes: “There are some slipper-shaped bacteria with hairs all round, swimming fast.” What is Hung’s mistake?', [
        o('Đó là nguyên sinh vật chứ không phải vi khuẩn', 'They are protists, not bacteria', 'Hình đế giày có lông bơi là trùng giày.', 'Slipper-shaped with swimming hairs: that is a Paramecium.'),
        o('Đó là nấm mốc, vì nấm mốc mới có nhiều lông', 'They are mould, as only mould is hairy', 'Nấm mốc có sợi, nhưng sợi mốc không bơi được. Con nhớ lại hai sinh vật hay gặp trong nước ao.', 'Mould has threads, but they do not swim. Recall the two living things often seen in pond water.'), // lỗi: nhầm lông với sợi nấm
        o('Đó là virus, vì chúng rất nhỏ và bơi nhanh', 'They are viruses, being tiny and fast', 'Phần lớn virus phải nhìn bằng kính hiển vi điện tử, và virus không tự bơi. Con xem lại hình dạng đã ghi.', 'Most viruses need an electron microscope, and they do not swim. Look at the shape in the notes.'), // lỗi: nhỏ là virus
        o('Không nhầm gì, vì sinh vật nhỏ đều là vi khuẩn', 'No mistake, as all tiny living things are bacteria', 'Kính ở trường chỉ cho thấy vi khuẩn như chấm và que rất nhỏ. Hưng có thấy chấm và que không?', 'A school microscope shows bacteria only as tiny dots and rods. Is that what Hung saw?') // lỗi: vi sinh vật nào cũng là vi khuẩn
      ], 'Trùng giày và trùng roi trong nước ao là nguyên sinh vật: tế bào có nhân và lớn hơn vi khuẩn nhiều, nên kính ở trường cho thấy rõ hình dạng.', 'The Paramecium and Euglena in pond water are protists: their cell has a nucleus and is much bigger than a bacterium, so a school microscope shows their shape clearly.')
    ] },
    { title: { vi: 'Phần 2 · Nấm (Bài 32, 33)', en: 'Part 2 · Fungi (Lessons 32, 33)' }, items: [
      q('q07', 'explain', 'b6-protists-fungi', 0, 'Ba chai có cùng lượng nước đường, miệng chai chụp một bong bóng xẹp. Hình ghi bề rộng của bong bóng sau 1 giờ (giả sử). So chai 1 với chai 3 thì con biết được điều gì?', 'Three bottles hold the same amount of sugar water, each with a flat balloon over its mouth. The picture shows how wide the balloons are after 1 hour (made-up data). What do you learn by comparing bottle 1 with bottle 3?', [
        o('Cần có men thì mới có khí', 'Yeast is needed to make the gas', 'Hai chai này cùng để ấm, chỉ khác nhau ở nấm men.', 'Both bottles were kept warm; only the yeast was different.'),
        o('Nước đường ấm tự sinh ra khí', 'Warm sugar water makes gas by itself', 'Chai 3 cũng là nước đường ấm. Con đọc bề rộng bong bóng của chai ấy.', 'Bottle 3 is warm sugar water too. Read the width of its balloon.'), // lỗi: gán cho nhiệt độ
        o('Để lạnh thì men làm chậm hơn', 'Yeast works more slowly in the cold', 'Điều này đúng, nhưng phải so hai chai nào mới thấy? Chai 1 và chai 3 có chai nào để lạnh không?', 'This is true, but which two bottles show it? Was bottle 1 or bottle 3 cold?'), // lỗi: chọn kết luận của cặp khác
        o('Men và chỗ ấm đều không cần', 'Neither yeast nor warmth is needed', 'Hai bong bóng to bằng nhau hay khác nhau? Con đọc lại hai số trong hình.', 'Are the two balloons the same size or different? Read the two numbers again.') // lỗi: không so số liệu
      ], 'Muốn biết một thứ có tác dụng gì, con so hai chai chỉ khác nhau ở thứ đó. Chai có men thì bong bóng phồng tới 10 cm, chai không men thì bong bóng vẫn xẹp.', 'To find out what one thing does, compare two bottles that differ only in that thing. With yeast the balloon grew to 10 cm; without yeast it stayed flat.', figYeast),
      q('q08', 'connect', 'b6-protists-fungi', 2, 'Trên tảng đá khô ở đỉnh núi có những mảng địa y xám xanh. Trong địa y, nấm và tảo giúp nhau thế nào?', 'Grey-green lichens grow on a dry rock at the top of a mountain. How do the fungus and the algae in a lichen help each other?', [
        o('Tảo làm ra thức ăn, nấm giữ nước', 'The algae make food, the fungus holds water', 'Tảo quang hợp được, còn các sợi nấm quấn quanh giữ nước cho cả hai.', 'Algae can use light to make food, and the threads of the fungus hold water for both.'),
        o('Nấm làm ra thức ăn, tảo giữ nước', 'The fungus makes food, the algae hold water', 'Hai việc bị đổi cho nhau. Con nhớ lại bên nào có thể dùng ánh sáng.', 'The two jobs are swapped. Recall which partner can use light.'), // lỗi: đổi vai
        o('Cả hai đều quang hợp để có thức ăn', 'Both of them use light to make food', 'Tế bào nấm có lục lạp không? Con xét riêng việc của từng bên.', 'Do fungus cells have chloroplasts? Think about each partner separately.'), // lỗi: nấm có lục lạp
        o('Cả hai đều hút thức ăn từ tảng đá', 'Both of them take food from the rock', 'Đá trơ trụi không có thức ăn sẵn như gỗ mục. Con tìm bên tự làm ra thức ăn.', 'Bare rock has no ready-made food, unlike rotting wood. Find the partner that makes its own.') // lỗi: lấy thức ăn từ đá
      ], 'Địa y là nấm sống chung với tảo hoặc vi khuẩn lam. Nhờ chia việc cho nhau, địa y sống được ở những nơi rất khó sống.', 'A lichen is a fungus living together with algae or cyanobacteria. By sharing the work, they can live in very harsh places.'),
      q('q09', 'real-world', 'b6-protists-fungi', 3, 'Đi rừng, có người hái một rổ nấm lạ và nói: “Nhúng thìa bạc vào, thìa không đen là ăn được.” Gia đình nên làm gì?', 'On a forest walk, someone picks a basket of unknown mushrooms and says, “Dip in a silver spoon. If it does not turn black, they are safe.” What should the family do?', [
        o('Bỏ đi, vì không mẹo nào biết chắc nấm lành', 'Throw them away: no trick can prove they are safe', 'Có loại nấm rất độc mà nhìn hay thử kiểu này đều không nhận ra.', 'Some very poisonous mushrooms cannot be spotted by looks or by such tests.'),
        o('Thử thìa bạc ba lần cho chắc rồi mới nấu', 'Do the spoon test three times, then cook them', 'Một mẹo không đáng tin thì thử nhiều lần có đáng tin hơn không?', 'If a trick is not reliable, does repeating it make it reliable?'), // lỗi: lặp lại mẹo sai
        o('Một người ăn thử trước, chờ một giờ xem sao', 'Let one person taste first and wait an hour', 'Có loại nấm nhiều giờ sau mới làm người ăn phát bệnh. Con nghĩ xem chờ một giờ có đủ không.', 'Some mushrooms make people ill only many hours later. Is one hour enough?'), // lỗi: chưa thấy mệt là an toàn
        o('Nấu thật kĩ, vì đun sôi làm mất hết chất độc', 'Cook them well, as boiling removes all poison', 'Không phải chất độc nào cũng mất đi khi nấu. Con chọn cách không ai phải ăn thử.', 'Not every poison disappears with cooking. Choose a way in which nobody has to taste them.') // lỗi: nấu chín là hết độc
      ], 'Chỉ ăn nấm mua ở nơi tin cậy. Ai lỡ ăn nấm lạ thì báo người lớn đưa đi cấp cứu ngay, kể cả khi chưa thấy mệt.', 'Eat only mushrooms bought from a reliable place. If someone eats an unknown one, tell an adult and get emergency help at once, even if they feel fine.'),
      q('q10', 'find-error', 'b6-protists-fungi', 0, 'Trí lập bảng về việc của một số loại nấm. Dòng nào sai?', 'Tri makes a table of what some fungi do. Which row is wrong?', [
        o('Dòng 2', 'Row 2', 'Tế bào nấm không có lục lạp nên không dùng được ánh sáng để làm ra thức ăn.', 'Fungus cells have no chloroplasts, so they cannot use light to make food.'),
        o('Dòng 1', 'Row 1', 'Bánh mì xốp nhờ loại nấm này thải khí. Con xét các dòng khác.', 'Bread is spongy thanks to the gas from this fungus. Check the other rows.'), // lỗi: không biết nấm men là nấm
        o('Dòng 3', 'Row 3', 'Loại này được người ta trồng để bán ở chợ. Con xét các dòng khác.', 'People grow this kind and sell it at the market. Check the other rows.'), // lỗi: nấm nào cũng độc
        o('Dòng 4', 'Row 4', 'Con nhớ lại ổ bánh mì để lâu bị đốm xanh. Con xét các dòng khác.', 'Remember old bread with green spots. Check the other rows.') // lỗi: không biết mốc là nấm
      ], 'Nấm phải lấy thức ăn có sẵn, ví dụ từ lá rụng và gỗ mục. Nấm trong rừng phân huỷ chúng thành chất tốt cho đất.', 'Fungi must take in ready-made food, for example from dead leaves and rotting wood. Forest fungi break these down into things that are good for the soil.', figJobs),
      q('q11', 'explain', 'b6-lab-microbes', 1, 'Cô bổ dọc một cây nấm rơm còn dính rơm cho lớp xem. Phần nào của nấm lấy thức ăn từ trong rơm?', 'The teacher cuts a straw mushroom in half, still attached to its straw. Which part of the fungus takes in food from inside the straw?', [
        o('Số 4', 'Number 4', 'Đó là các sợi nấm rất mảnh, len vào trong rơm.', 'These are the very thin threads that grow into the straw.'),
        o('Số 1', 'Number 1', 'Đây là mũ nấm, nằm cao phía trên rơm. Con tìm phần chạm trực tiếp vào rơm.', 'This is the cap, high above the straw. Look for the part that touches the straw directly.'), // lỗi: phần to nhất lo việc ăn
        o('Số 2', 'Number 2', 'Các phiến nấm này lo việc sinh sản: bào tử rơi ra từ đó. Con tìm phần nằm trong rơm.', 'These gills are for reproduction: spores fall from them. Look for the part inside the straw.'), // lỗi: nhầm phiến nấm
        o('Số 3', 'Number 3', 'Phần này đỡ mũ nấm lên cao. Con xem phần nào len lỏi vào trong rơm.', 'This part holds the cap up. Which part spreads into the straw?') // lỗi: coi cuống như rễ cây
      ], 'Nấm gồm mũ, phiến, cuống và sợi nấm. Sợi nấm mọc trong rơm, phân huỷ rơm để lấy thức ăn. Đó không phải là rễ cây.', 'A mushroom has a cap, gills, a stalk and threads. The threads grow in the straw and break it down for food. They are not roots.', figMushroom),
      q('q12', 'real-world', 'b6-lab-microbes', 2, 'Lớp vừa soi xong mẩu cam bị mốc để trong hộp nhựa đậy kín. Nên xử lí chiếc hộp thế nào?', 'The class has just finished looking at a mouldy piece of orange in a closed plastic box. What should be done with the box?', [
        o('Giữ nguyên nắp, đưa cô bỏ đi, rồi rửa tay', 'Keep it closed, give it to the teacher to throw away, wash hands', 'Nắp kín thì bào tử không bay ra lớp học.', 'With the lid on, no spores can fly into the classroom.'),
        o('Mở nắp cho mốc bay hết rồi rửa hộp dùng lại', 'Open it so the mould blows away, then wash and reuse the box', 'Thứ bay ra khi mở nắp là các bào tử rất nhẹ. Chúng sẽ đi đâu trong phòng có nhiều bạn?', 'What flies out is very light spores. Where will they go in a room full of children?'), // lỗi: thổi mốc đi là sạch
        o('Lấy mẩu cam ra cho vào thùng rác của lớp', 'Take the orange out and drop it in the classroom bin', 'Cầm mẩu cam ra thì tay dính mốc, còn thùng rác lớp lại hở. Con nghĩ cách để mốc không ra khỏi hộp.', 'That puts mould on your hands, and the classroom bin is open. Find a way to keep the mould in the box.'), // lỗi: chỉ vứt mẩu cam
        o('Để hé nắp trong tủ, tuần sau mở ra xem tiếp', 'Leave the lid ajar in a cupboard and look again next week', 'Nắp hé thì bào tử vẫn ra được. Muốn xem tiếp thì hộp phải thế nào?', 'With the lid ajar, spores still get out. How must the box be kept if you want to look again?') // lỗi: hé nắp không sao
      ], 'Nấm mốc sinh sản bằng bào tử bay được trong không khí, có người hít vào bị ho hoặc dị ứng. Vì vậy mẫu mốc luôn ở trong hộp kín.', 'Mould reproduces by spores that float in the air and make some people cough or have an allergy. That is why mouldy samples always stay in a closed box.')
    ] },
    { title: { vi: 'Phần 3 · Thực vật (Bài 34, 35)', en: 'Part 3 · Plants (Lessons 34, 35)' }, items: [
      q('q13', 'compute', 'b6-plants', 2, 'Biểu đồ ghi số loài cây trong một vườn thực vật (giả sử). Có bao nhiêu loài có mạch dẫn nhưng không có hạt?', 'The chart shows the number of plant species in a botanical garden (made-up data). How many species have tubes in their stems (vessels) but no seeds?', [
        o('18 loài', '18 species', 'Chỉ dương xỉ có cả hai điều: có mạch dẫn và sinh sản bằng bào tử.', 'Only ferns fit both: they have vessels and reproduce by spores.'),
        o('30 loài', '30 species', 'Số này gồm mọi loài không có hạt. Con kiểm tra xem trong đó có nhóm nào thiếu mạch dẫn.', 'This is every species without seeds. Does one of those groups lack vessels?'), // lỗi: rêu + dương xỉ
        o('12 loài', '12 species', 'Nhóm này không có hạt, nhưng thân có mạch dẫn không?', 'This group has no seeds, but does its stem have vessels?'), // lỗi: chọn rêu
        o('27 loài', '27 species', 'Số này cộng cả một nhóm có hạt nằm trên nón. Con đọc lại điều kiện thứ hai.', 'This also counts a group whose seeds sit on cones. Read the second condition again.') // lỗi: dương xỉ + hạt trần
      ], 'Rêu không có mạch dẫn. Hạt trần và hạt kín có mạch dẫn nhưng có hạt. Còn lại dương xỉ, 18 loài.', 'Mosses have no vessels. Conifers and flowering plants have vessels but also have seeds. That leaves the ferns, 18 species.', figGarden),
      q('q14', 'find-error', 'b6-plants', 0, 'Mặt dưới lá cây dương xỉ của Tuấn có nhiều chấm nâu xếp đều hai hàng. Tuấn tưởng cây bị sâu bệnh, định cắt bỏ các lá ấy. Con nói gì với Tuấn?', 'The underside of Tuan’s fern leaves has many brown dots in two neat rows. Tuan thinks the plant is sick and wants to cut the leaves off. What do you say?', [
        o('Đó là chỗ chứa bào tử, đừng cắt', 'Those hold spores, so do not cut', 'Chấm nâu xếp đều dưới lá là dấu hiệu của dương xỉ, cây vẫn khoẻ.', 'Neat brown dots under the leaf are a sign of a fern; the plant is healthy.'),
        o('Đó là hạt của cây, đem gieo đi', 'Those are seeds, so sow them', 'Dương xỉ có tạo ra hạt không? Con nhớ lại hai cách sinh sản của thực vật.', 'Do ferns make seeds? Recall the two ways plants reproduce.'), // lỗi: chấm nâu là hạt
        o('Đó là nụ hoa, chờ thêm sẽ nở', 'Those are buds and will open soon', 'Con xem lại nhóm dương xỉ có bao giờ ra hoa không.', 'Check whether ferns ever have flowers.'), // lỗi: dương xỉ có hoa
        o('Đó là mốc, nên bỏ cả chậu', 'That is mould; get rid of the pot', 'Mốc lan không đều, còn các chấm này xếp thành hàng ngay ngắn. Con nghĩ tới cách cây sinh sản.', 'Mould spreads unevenly, but these dots are in neat rows. Think about how the plant reproduces.') // lỗi: đốm nào cũng là mốc
      ], 'Dương xỉ sinh sản bằng bào tử. Bào tử nằm trong các chấm nâu ở mặt dưới lá, khi chín thì bung ra như bụi.', 'Ferns reproduce by spores. The spores sit in the brown dots under the leaf and burst out like dust when ripe.'),
      q('q15', 'real-world', 'b6-plants', 1, 'Bữa trưa của Hà có cơm, canh bí đỏ, đậu đũa luộc và cam. Bốn cây cho bữa ăn này thuộc nhóm thực vật nào?', 'Ha’s lunch is rice, pumpkin soup, boiled long beans and an orange. Which plant group do the four plants belong to?', [
        o('Cả bốn cây đều là hạt kín', 'All four are flowering plants', 'Cây nào cũng ra hoa và có hạt nằm trong quả.', 'Every one of them has flowers and seeds inside a fruit.'),
        o('Lúa là hạt trần, ba cây kia hạt kín', 'Rice is a conifer; the other three are flowering plants', 'Hạt gạo có lớp vỏ trấu bọc ngoài, lúa cũng trổ bông có hoa. Con so với hạt nằm lộ trên vảy nón.', 'Rice grains are wrapped in husks, and rice has flowers. Compare with seeds lying bare on a cone.'), // lỗi: thấy hạt lúa nên gọi hạt trần
        o('Bí đỏ là dương xỉ, ba cây kia hạt kín', 'Pumpkin is a fern; the other three are flowering plants', 'Con nhớ lại hoa bí màu vàng, và quả bí bổ ra có gì bên trong.', 'Think of yellow pumpkin flowers and what is inside a pumpkin when you cut it.'), // lỗi: cây leo thấp là dương xỉ
        o('Cam là hạt kín, ba cây kia là hạt trần', 'Orange is a flowering plant; the other three are conifers', 'Con tách một quả đậu đũa ra xem hạt nằm ở đâu.', 'Open a long bean and see where the seeds are.') // lỗi: chỉ quả ngọt mới là quả
      ], 'Hạt kín có hạt nằm trong quả. Đây là nhóm nhiều loài nhất, và phần lớn cây lương thực, rau, cây ăn quả đều thuộc nhóm này.', 'Flowering plants have seeds inside a fruit. It is the largest group, and most grain, vegetable and fruit plants belong to it.'),
      q('q16', 'explain', 'b6-plants', 3, 'Sơ đồ vẽ ba cách cây sinh ra cây con. Cây thông và cây bưởi ứng với hàng nào?', 'The diagram shows three ways plants produce young plants. Which rows match a pine tree and a pomelo tree?', [
        o('Thông: P; bưởi: Q', 'Pine: P; pomelo: Q', 'Thông có nón, hạt nằm lộ trên vảy; bưởi ra hoa rồi kết quả.', 'A pine has cones with bare seeds; a pomelo flowers and then bears fruit.'),
        o('Thông: Q; bưởi: P', 'Pine: Q; pomelo: P', 'Hai cây bị đổi chỗ. Con nghĩ xem cây nào có hoa.', 'The two are swapped. Which tree has flowers?'), // lỗi: đổi chỗ
        o('Thông: R; bưởi: Q', 'Pine: R; pomelo: Q', 'Cây bưởi thì đúng. Còn cây thông có hạt hay chỉ có bào tử nhỏ như bụi?', 'The pomelo is right. Does a pine have seeds, or only spores as fine as dust?'), // lỗi: không hoa là có bào tử
        o('Thông: P; bưởi: R', 'Pine: P; pomelo: R', 'Cây thông thì đúng. Con bổ quả bưởi ra sẽ thấy gì?', 'The pine is right. What do you find when you cut open a pomelo?') // lỗi: nhầm hàng của hạt kín
      ], 'Hàng P là của cây hạt trần, hàng Q là của cây hạt kín, hàng R là của cây sinh sản bằng bào tử như rêu. Nón thông không phải là quả.', 'Row P is for conifers, row Q for flowering plants and row R for plants with spores, such as mosses. A pine cone is not a fruit.', figCycles),
      q('q17', 'explain', 'b6-plants', 0, 'Vật nào trong góc học tập của My không làm từ thực vật?', 'Which thing in My’s study corner does not come from plants?', [
        o('Chiếc thước bằng thép', 'A steel ruler', 'Thép là kim loại, không lấy từ cây.', 'Steel is a metal; it does not come from plants.'),
        o('Mặt bàn gỗ', 'The wooden desk top', 'Gỗ lấy từ phần nào của cây? Con xét các vật khác.', 'Which part of a tree does wood come from? Look at the other things.'), // lỗi: vật cứng không phải từ cây
        o('Rổ đan bằng tre', 'A basket woven from bamboo', 'Tre là một loài cây. Con xét các vật khác.', 'Bamboo is a plant. Look at the other things.'), // lỗi: đồ thủ công không phải từ cây
        o('Áo khoác vải bông', 'A cotton jacket', 'Sợi bông lấy từ quả của cây bông. Con xét các vật khác.', 'Cotton threads come from the fruit of the cotton plant. Look at the other things.') // lỗi: vải không phải từ cây
      ], 'Con người lấy từ thực vật rất nhiều thứ: thức ăn, gỗ, sợi vải, thuốc. Vì thế cần trồng thêm cây và dùng đồ cho bền.', 'People get many things from plants: food, wood, fibres, medicine. So we should plant more trees and make things last.'),
      q('q18', 'explain', 'b6-plants', 2, 'Đồ thị ghi lượng khí carbon dioxide trong một nhà kính đóng kín trồng đầy cây (giả sử). Trong khoảng thời gian nào cây lấy vào nhiều carbon dioxide hơn lượng chúng thải ra?', 'The graph shows the carbon dioxide in a closed greenhouse full of plants (made-up data). During which period did the plants take in more carbon dioxide than they gave out?', [
        o('Từ 6 giờ đến 14 giờ', 'From 6:00 to 14:00', 'Đoạn này đồ thị đi xuống, tức là khí ấy trong nhà kính bớt dần.', 'The graph goes down here, so there was less and less of the gas in the greenhouse.'),
        o('Từ 14 giờ đến 18 giờ', 'From 14:00 to 18:00', 'Ở đoạn này đồ thị đi lên hay đi xuống? Khí tăng thì cây lấy vào nhiều hơn hay thải ra nhiều hơn?', 'Does the graph go up or down here? If the gas increases, are the plants taking in more or giving out more?'), // lỗi: thấy còn nắng nên chọn
        o('Từ 18 giờ đến 22 giờ', 'From 18:00 to 22:00', 'Trời tối, cây chỉ còn hô hấp. Con xem đoạn này khí tăng hay giảm.', 'It is dark and the plants only respire. Is the gas rising or falling here?'), // lỗi: nhầm hô hấp với quang hợp
        o('Suốt từ 6 giờ đến 22 giờ', 'All the time from 6:00 to 22:00', 'Con xem đồ thị có đi xuống suốt từ đầu tới cuối không.', 'Does the graph go down all the way from start to end?') // lỗi: cây luôn chỉ lấy CO₂
      ], 'Khi quang hợp mạnh, cây lấy vào nhiều carbon dioxide hơn lượng thải ra do hô hấp, nên khí này giảm từ 600 xuống 300. Chiều muộn và tối, khí tăng trở lại.', 'When plants photosynthesise strongly they take in more carbon dioxide than they breathe out, so it falls from 600 to 300. Late in the day and at night it rises again.', figAir),
      q('q19', 'real-world', 'b6-plants', 1, 'Nhà trẻ muốn trồng hàng rào cây quanh sân chơi. Cây nào không nên chọn, vì mọi phần của cây đều độc?', 'A nursery school wants a hedge around its playground. Which plant should not be chosen because every part of it is poisonous?', [
        o('Cây trúc đào', 'Oleander', 'Cả lá, hoa và khói khi đốt cành của cây này đều độc.', 'Its leaves, its flowers and even the smoke from burning it are poisonous.'),
        o('Cây rau ngót', 'Sweet leaf (katuk)', 'Lá cây này nhà con có thể vẫn dùng nấu canh. Con nhớ lại cây có cảnh báo trong bài học.', 'People cook soup with these leaves. Recall the plant with a warning in the lesson.'), // lỗi: cây bụi nào cũng độc
        o('Cây chè xanh', 'Green tea', 'Lá cây này được hái để pha nước uống. Con nhớ lại cây có cảnh báo trong bài học.', 'These leaves are picked to make a drink. Recall the plant with a warning in the lesson.'), // lỗi: chọn theo cảm giác
        o('Cây khoai lang', 'Sweet potato', 'Củ và ngọn của cây này đều ăn được. Con nhớ lại cây có hoa đẹp mà rất độc.', 'Its roots and shoots can be eaten. Recall a plant with pretty flowers that is very poisonous.') // lỗi: nghĩ cây có củ là độc
      ], 'Trúc đào có hoa đẹp nhưng rất độc, cà độc dược cũng vậy. Con không hái, không nếm, không bẻ cây lạ.', 'Oleander has pretty flowers but is very poisonous, and so is Datura. Do not pick, taste or break plants you do not know.'),
      q('q20', 'find-error', 'b6-lab-field', 2, 'Sổ thực hành của nhóm Diệp ghi dấu hiệu nhìn thấy và nhóm của ba mẫu cây. Mẫu nào chưa đủ dấu hiệu để xếp như vậy?', 'Diep’s notebook gives the signs seen on three plant samples and the group chosen. Which sample does not have enough evidence for its group?', [
        o('Mẫu 3', 'Sample 3', 'Dương xỉ và thông cũng có lá xanh mà không có hoa.', 'Ferns and pines also have green leaves and no flowers.'),
        o('Mẫu 1', 'Sample 1', 'Hạt nằm trong quả là dấu hiệu rất rõ của một nhóm. Con xét các mẫu khác.', 'Seeds inside a fruit are a very clear sign of one group. Check the others.'), // lỗi: nghi dấu hiệu chắc chắn
        o('Mẫu 2', 'Sample 2', 'Mẫu này có hai dấu hiệu, ghép lại thì chỉ còn một nhóm hợp. Con xét các mẫu khác.', 'This one has two signs, and together only one group fits. Check the others.'), // lỗi: chỉ xét từng dấu hiệu
        o('Cả ba mẫu', 'All three samples', 'Có mẫu đã ghi được bộ phận sinh sản rất rõ. Con xét lại từng hàng.', 'Some samples have a clear reproductive part recorded. Check row by row.') // lỗi: đòi thêm dấu hiệu cho mọi mẫu
      ], 'Thiếu hoa chưa đủ để gọi là rêu. Nhóm cần xem thêm thân có mạch dẫn không, có túi bào tử hay nón không. Trong lúc chờ thì ghi “chưa chắc”.', 'Having no flowers is not enough to call it a moss. The group should check for tubes in the stem, spore capsules or cones. Until then, write “not sure”.', figNotes),
      q('q21', 'what-if', 'b6-lab-field', 3, 'Dưới gốc một cây to, nhóm An nhặt được cái nón khô đã mở, các vảy trống không, hạt rơi đi hết. Cây này thuộc nhóm nào?', 'Under a big tree, An’s group finds a dry open cone. Its scales are empty; all the seeds have fallen out. Which group does the tree belong to?', [
        o('Hạt trần, vì có nón', 'Conifers, because it has a cone', 'Chỉ nhóm này mang hạt trên vảy của nón. Hạt rơi rồi thì nón vẫn là dấu hiệu.', 'Only this group carries seeds on the scales of a cone. The cone is still a sign after the seeds fall.'),
        o('Hạt kín, vì hạt đã rời quả', 'Flowering plants: seeds left the fruit', 'Vật nhặt được có phải là quả không? Con nhớ lại hạt nằm ở đâu trên vật ấy.', 'Is the thing they found a fruit? Recall where its seeds were.'), // lỗi: nón là quả
        o('Dương xỉ, vì không có hoa', 'Ferns, because there is no flower', 'Dương xỉ có tạo ra nón không? Thiếu hoa thì chưa đủ để kết luận.', 'Do ferns make cones? Having no flowers is not enough to decide.'), // lỗi: không hoa là dương xỉ
        o('Chưa biết, vì mất hết hạt', 'Unknown, as the seeds are gone', 'Con còn nhìn thấy bộ phận nào của cây? Bộ phận ấy gặp ở mấy nhóm?', 'Which part of the plant can you still see? In how many groups is it found?') // lỗi: bỏ qua dấu hiệu còn lại
      ], 'Bộ phận sinh sản là dấu hiệu đáng tin để xếp nhóm. Nón có vảy là của cây hạt trần, dù hạt còn hay đã rơi.', 'Reproductive parts are a reliable sign. A cone with scales belongs to a conifer whether the seeds are still there or not.'),
      q('q22', 'real-world', 'b6-lab-field', 1, 'Nhóm Phương muốn biết một cây trong vườn trường là hạt trần hay hạt kín. Nhóm nên tìm và chụp ảnh phần nào của cây?', 'Phuong’s group wants to know whether a tree in the school garden is a conifer or a flowering plant. Which part should they look for and photograph?', [
        o('Hoa, quả hoặc nón', 'Flowers, fruit or cones', 'Bộ phận sinh sản cho biết hạt nằm trong quả hay lộ trên vảy.', 'Reproductive parts show whether seeds are inside a fruit or bare on scales.'),
        o('Chiếc lá to nhất', 'The biggest leaf', 'Cả hai nhóm đều có lá, lá to hay nhỏ còn tuỳ loài. Con tìm phần có liên quan tới hạt.', 'Both groups have leaves, big or small. Look for a part linked to the seeds.'), // lỗi: xếp theo lá
        o('Lớp vỏ ở gốc cây', 'The bark at the base', 'Vỏ cây sần hay nhẵn không cho biết hạt nằm ở đâu.', 'Rough or smooth bark does not tell you where the seeds are.'), // lỗi: xếp theo vỏ
        o('Chiều cao cả cây', 'The height of the tree', 'Cây non thì thấp, lớn lên thì cao, mà nhóm không đổi. Con tìm phần có liên quan tới hạt.', 'A young tree is short and grows tall, but its group stays the same. Look for a part linked to the seeds.') // lỗi: xếp theo chiều cao
      ], 'Hai nhóm này đều có hạt, chỉ khác ở chỗ hạt lộ trên vảy nón hay nằm trong quả. Chụp ảnh là đủ, không cần bẻ cành.', 'Both groups have seeds; they differ in whether the seeds are bare on cone scales or inside a fruit. A photo is enough; there is no need to break branches.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 30, 32 · 96 : 30 = 3,2; chỉ khác ánh sáng
    { id: 'tl1', points: 1.5, review: 'b6-protists-fungi',
      prompt: { vi: '**Bài 1** (1,5 điểm). Lớp của Sơn cho cùng một lượng nước có tảo lục vào hai lọ giống nhau. Một lọ để cạnh cửa sổ sáng, một lọ để trong tủ tối, nhiệt độ như nhau. Biểu đồ ghi kết quả sau 5 ngày (giả sử).\na) Số tế bào tảo ở mỗi lọ tăng hay giảm so với lúc đầu? Vì sao hai lọ khác nhau như vậy?\nb) Vì sao hai lọ phải giống nhau về lượng nước, lượng tảo và nhiệt độ?\nc) Ban ngày, lọ nào có thêm nhiều oxygen trong nước hơn? Vì sao?\nd) Sơn đặt một túi rơm ẩm có cấy nấm vào chính cái tủ tối ấy. Nấm có lấy được thức ăn không? Vì sao nấm khác tảo ở điểm này?',
        en: '**Problem 1** (1.5 points). Son’s class puts the same amount of water with green algae into two identical jars. One stands by a bright window, the other in a dark cupboard at the same temperature. The chart shows the result after 5 days (made-up data).\na) Did the number of algae cells in each jar go up or down? Why are the jars so different?\nb) Why must the two jars have the same amount of water, the same amount of algae and the same temperature?\nc) In the daytime, which jar gains more oxygen in its water? Why?\nd) Son puts a bag of damp straw with mushroom threads in the same dark cupboard. Can the fungus get food there? Why is it different from algae?' },
      solution: { vi: '• a) Lọ sáng **tăng** từ 30 nghìn lên 96 nghìn, lọ tối **giảm** từ 30 nghìn xuống 12 nghìn (0,25 điểm)\n• Tảo cần ánh sáng để tự làm ra thức ăn. Trong tủ tối, tảo không làm được nên chết dần (0,25 điểm)\n• b) Để hai lọ chỉ khác nhau ở ánh sáng. Khi đó mới chắc rằng kết quả khác nhau là do ánh sáng (0,25 điểm)\n• c) **Lọ sáng**, vì khi có nắng tảo quang hợp và thải oxygen vào nước (0,25 điểm)\n• d) **Có**. Nấm lấy thức ăn có sẵn trong rơm nên không cần ánh sáng (0,25 điểm)\n• Tế bào nấm không có lục lạp nên không tự làm ra thức ăn, còn tảo lục thì tự làm được khi có nắng (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đọc đúng số mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) In the light the number **goes up** from 30 to 96 thousand; in the dark it **goes down** from 30 to 12 thousand (0.25 pts)\n• Algae need light to make their own food. In the dark they cannot, so they slowly die (0.25 pts)\n• b) So that light is the only difference. Only then can we be sure the light caused the different results (0.25 pts)\n• c) **The jar in the light**, because algae in sunlight photosynthesise and give oxygen to the water (0.25 pts)\n• d) **Yes**. The fungus takes ready-made food from the straw, so it needs no light (0.25 pts)\n• Fungus cells have no chloroplasts and cannot make food, while green algae make their own in the light (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or right readings without reasons, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figAlgae },
    // tl2 · Bài 34 · 32 : 2 = 16 lần
    { id: 'tl2', points: 1.5, review: 'b6-plants',
      prompt: { vi: '**Bài 2** (1,5 điểm). Hai sườn đồi rộng như nhau, dốc như nhau, mưa như nhau. Một bên trồng cây kín, một bên là đất trống (giả sử).\na) Trong một năm, đất trôi ở sườn đất trống gấp bao nhiêu lần ở sườn có cây?\nb) Nêu hai lí do khiến sườn có cây ít bị trôi đất, một lí do về tán lá và một lí do về rễ.\nc) Người ta phủ xanh sườn đất trống bằng cây sa mộc và cây keo. Cây sa mộc có nón. Cây keo ra hoa vàng, hạt nằm trong quả dẹt dài. Mỗi cây thuộc nhóm thực vật nào?\nd) Rừng lớn lên còn giúp ích gì cho động vật và con người? Nêu hai ích lợi.',
        en: '**Problem 2** (1.5 points). Two slopes have the same size, the same steepness and the same rain. One is covered with trees, the other is bare soil (made-up data).\na) In one year, how many times as much soil is washed off the bare slope as off the slope with trees?\nb) Give two reasons why the slope with trees loses less soil: one about the leaves and one about the roots.\nc) People plant China firs and acacias on the bare slope. China firs have cones. Acacias have yellow flowers and seeds inside long flat pods. Which plant group does each belong to?\nd) What else will the forest give to animals and people? Name two benefits.' },
      solution: { vi: '• a) 32 : 2 = **16 lần** (0,25 điểm)\n• b) Tán lá đỡ bớt nước mưa nên mưa không dội thẳng xuống đất (0,25 điểm)\n• Rễ cây đan trong đất, giữ đất lại (0,25 điểm)\n• c) Cây sa mộc thuộc nhóm **hạt trần**, vì có nón, hạt nằm lộ trên vảy nón (0,25 điểm)\n• Cây keo thuộc nhóm **hạt kín**, vì có hoa và hạt nằm trong quả (0,25 điểm)\n• d) Nêu đủ hai ích lợi, ví dụ: thêm oxygen, làm mát không khí, là thức ăn và chỗ ở của động vật, cho gỗ (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đúng tên nhóm mà thiếu dấu hiệu, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 32 : 2 = **16 times** (0.25 pts)\n• b) The leaves catch part of the rain, so it does not hit the soil directly (0.25 pts)\n• The roots weave through the soil and hold it in place (0.25 pts)\n• c) China firs are **conifers (gymnosperms)**: they have cones with bare seeds on the scales (0.25 pts)\n• Acacias are **flowering plants**: they have flowers and seeds inside a fruit (0.25 pts)\n• d) Any two, for example: more oxygen, cooler air, food and shelter for animals, wood (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right group without the sign, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figSoil }
  ];

  KL.mockExams.register({
    id: 'khtn6-t2', course: 'khtn6', grade: 6, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Khoa học tự nhiên 6', en: 'February practice test · Grade 6 science' },
    scope: { vi: 'Chương VII · Nguyên sinh vật, nấm, thực vật và thực hành quan sát (Bài 30–35)', en: 'Chapter VII · Protists, fungi, plants and practical observation (Lessons 30–35)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm và 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
