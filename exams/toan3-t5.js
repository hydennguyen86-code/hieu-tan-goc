/* Thi thử tháng 5 · Toán 3 (Kết nối tri thức, tập hai): Chủ đề 15 · Làm quen với yếu tố thống kê, xác suất (Bài 73–75) và
 * Chủ đề 16 · Ôn tập cuối năm (Bài 76–81).
 * 1 câu mượn từ bài "Thu thập, đọc và so sánh số liệu" (m3-data-tables); còn lại viết riêng cho đề.
 * Hình: bảng số liệu, vạch kiểm đếm, đồ chơi, viên bi, chai nước vẽ đúng số lượng; hình chữ nhật, hình vuông đúng tỉ lệ
 * (tests/exams-t3-5.test.js đếm và tính lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 22, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function borrow(id) { return { lesson: 'm3-data-tables', ref: id }; }

  /* ---------- hình: bảng số liệu ---------- */
  var TREES = [['3A', 25], ['3B', 32], ['3C', 28], ['3D', 30]];
  var figTrees = (function () {
    var s = T(200, 32, 'Số cây các lớp đã trồng', 'Trees planted by each class', { size: 22, weight: 900, fill: BLUE });
    var x0 = 14, y0 = 64, c0 = 104, cw = 68, rh = 64;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (c0 + cw * 4) + '" height="' + (rh * 2) + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (c0 + cw * 4) + '" height="' + rh + '" fill="#dbeafe" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<line x1="' + x0 + '" y1="' + (y0 + rh) + '" x2="' + (x0 + c0 + cw * 4) + '" y2="' + (y0 + rh) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= 3; i++) s += '<line x1="' + (x0 + c0 + cw * i) + '" y1="' + y0 + '" x2="' + (x0 + c0 + cw * i) + '" y2="' + (y0 + rh * 2) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(x0 + c0 / 2, y0 + 30, 'Lớp', 'Class', LBL) + T(x0 + c0 / 2, y0 + rh + 30, 'Số cây', 'Trees', LBL);
    TREES.forEach(function (r, i) {
      s += T(x0 + c0 + cw * i + cw / 2, y0 + 40, r[0], '', LBL) + T(x0 + c0 + cw * i + cw / 2, y0 + rh + 41, String(r[1]), '', { size: 24, weight: 900, fill: INK });
    });
    return card(s, 210);
  })();
  var treesFig = fig(figTrees, 'Bảng "Số cây các lớp đã trồng": lớp 3A 25 cây, lớp 3B 32 cây, lớp 3C 28 cây, lớp 3D 30 cây.', 'Table "Trees planted by each class": 3A 25, 3B 32, 3C 28, 3D 30.');

  /* ---------- hình: kiểm đếm (mỗi nhóm 5 = 4 vạch đứng + 1 vạch chéo) ---------- */
  var TALLY = [['Đỏ', 'Red', 6, '#ef4444'], ['Xanh', 'Blue', 8, '#3b82f6'], ['Vàng', 'Yellow', 4, '#eab308']];
  function tally(x, y, n) {
    var s = '';
    for (var g = 0; g * 5 < n; g++) {
      var left = Math.min(5, n - g * 5), gx = x + g * 62;
      for (var i = 0; i < Math.min(4, left); i++) s += '<line class="tally" x1="' + (gx + i * 11) + '" y1="' + (y - 16) + '" x2="' + (gx + i * 11) + '" y2="' + (y + 16) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
      if (left === 5) s += '<line class="tally" x1="' + (gx - 6) + '" y1="' + (y + 12) + '" x2="' + (gx + 40) + '" y2="' + (y - 12) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s;
  }
  var figTally = (function () {
    var s = T(200, 32, 'Màu các bạn thích', 'Favourite colours', { size: 22, weight: 900, fill: BLUE });
    TALLY.forEach(function (r, i) {
      var y = 86 + i * 56;
      s += '<circle cx="34" cy="' + y + '" r="12" fill="' + r[3] + '" stroke="' + INK + '" stroke-width="2"/>' + T(96, y + 8, r[0], r[1], LBL);
      s += '<g class="tally-row" data-color="' + r[1].toLowerCase() + '">' + tally(176, y, r[2]) + '</g>';
    });
    return card(s, 260);
  })();

  /* ---------- hình: đồ chơi (bóng tròn, khối vuông; đỏ, xanh) ---------- */
  var TOYS = [['ball', 'red'], ['cube', 'blue'], ['ball', 'blue'], ['cube', 'blue'], ['ball', 'red'], ['cube', 'red'], ['cube', 'blue'], ['ball', 'blue'], ['ball', 'red'], ['cube', 'blue']];
  var TOY_FILL = { red: '#ef4444', blue: '#3b82f6' };
  var figToys = card(TOYS.map(function (t, i) {
    var x = 46 + (i % 5) * 77, y = 62 + Math.floor(i / 5) * 92, f = TOY_FILL[t[1]];
    return t[0] === 'ball' ? '<circle class="toy ball" data-color="' + t[1] + '" cx="' + x + '" cy="' + y + '" r="28" fill="' + f + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 18) + ',' + (y - 10) + ' q18,-14 36,0" stroke="#fff" stroke-width="3" fill="none"/>'
      : '<rect class="toy cube" data-color="' + t[1] + '" x="' + (x - 26) + '" y="' + (y - 26) + '" width="52" height="52" rx="4" fill="' + f + '" stroke="' + INK + '" stroke-width="3"/>';
  }).join(''), 220);

  /* ---------- hình: hộp bi ---------- */
  var BALL_FILL = { red: '#ef4444', blue: '#3b82f6' };
  function box(balls) {
    var s = '<path d="M90,50 V190 H310 V50" fill="#fef3c7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>';
    balls.forEach(function (c, i) {
      var x = 116 + i * 42, y = 166;
      s += '<circle class="marble" data-color="' + c + '" cx="' + x + '" cy="' + y + '" r="19" fill="' + BALL_FILL[c] + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + (x - 6) + '" cy="' + (y - 6) + '" r="5" fill="#fff" opacity="0.7"/>';
    });
    return card(s, 210);
  }
  var figAllRed = box(['red', 'red', 'red', 'red', 'red']);
  var figMixed = box(['red', 'blue', 'red', 'red', 'blue']);
  var mixedAlt = ['Hộp có 3 viên bi đỏ và 2 viên bi xanh.', 'A box with 3 red marbles and 2 blue marbles.'];

  /* ---------- hình: đo lường ---------- */
  function rect(w, h, lenLabel, widLabel, fill) {
    var x = Math.round(220 - w / 2), y = 24;
    return card('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(x + w / 2, y + h + 32, lenLabel, '', LBL) + T(x - 40, y + h / 2 + 8, widLabel, '', LBL), y + h + 52);
  }
  var figRect = rect(12 * 20, 5 * 20, '12 cm', '5 cm', '#dcfce7');
  var figSquare = (function () {
    var s = 150, x = 145, y = 22;
    return card('<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="4"/>' +
      ['M' + (x + 75) + ',' + (y - 9) + ' v18', 'M' + (x + 75) + ',' + (y + s - 9) + ' v18', 'M' + (x - 9) + ',' + (y + 75) + ' h18', 'M' + (x + s - 9) + ',' + (y + 75) + ' h18']
        .map(function (d) { return '<path d="' + d + '" stroke="' + RED + '" stroke-width="4"/>'; }).join('') +
      T(x + 75, y + s + 34, '25 cm', '', LBL), y + s + 54);
  })();
  function bottle(x) {
    return '<path class="bottle" d="M' + (x + 16) + ',40 h20 v18 q22,10 22,34 v86 q0,8 -8,8 h-48 q-8,0 -8,-8 v-86 q0,-24 22,-34 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
      '<path class="water" d="M' + (x - 3) + ',94 q2,-20 20,-30 h18 q18,10 20,30 v84 q0,5 -5,5 h-48 q-5,0 -5,-5 Z" fill="#7dd3fc"/>' + T(x + 26, 210, '500 ml', '', { size: 22, weight: 900, fill: INK });
  }
  var figBottles = card(bottle(54) + bottle(174) + bottle(294), 226);

  /* ---------- câu hỏi ---------- */
  /* ---------- hình của câu đề bài m3-shapes-make (t3-sm-pencil, t3-sm-row) ---------- */
  /* thước 0..12 cm (1 cm = 30 đơn vị), bút chì đặt từ vạch 2 đến vạch 11; không ghi độ dài bút */
  var figPencil = (function () {
    var x0 = 20, u = 30, y0 = 92, s = '<rect class="ruler" data-cm="12" x="' + (x0 - 10) + '" y="' + y0 + '" width="' + (12 * u + 20) + '" height="56" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="2"/>';
    for (var i = 0; i <= 12; i++) {
      var x = x0 + i * u;
      s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + 18) + '" stroke="' + INK + '" stroke-width="2"/>';
      s += T(x, y0 + 44, String(i), '', { size: 22, weight: 800, fill: INK });
    }
    var a = x0 + 2 * u, b = x0 + 11 * u;
    s += '<g class="pencil" data-from="2" data-to="11"><rect x="' + a + '" y="52" width="' + (b - a - 24) + '" height="28" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>' +
      '<polygon points="' + (b - 24) + ',52 ' + b + ',66 ' + (b - 24) + ',80" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>' +
      '<line x1="' + a + '" y1="80" x2="' + a + '" y2="' + y0 + '" stroke="' + RED + '" stroke-width="2" stroke-dasharray="4 3"/><line x1="' + b + '" y1="66" x2="' + b + '" y2="' + y0 + '" stroke="' + RED + '" stroke-width="2" stroke-dasharray="4 3"/></g>';
    return card(s, 170);
  })();
  /* ba hình vuông bằng nhau xếp thành hàng (1 cm = 26 đơn vị), dưới mỗi hình ghi 4 cm; không ghi chiều dài cả hàng */
  var figRow = (function () {
    var u = 26, e = 4 * u, x0 = 44, s = '';
    for (var i = 0; i < 3; i++) s += '<rect class="sq" data-cm="4" x="' + (x0 + i * e) + '" y="30" width="' + e + '" height="' + e + '" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(x0 + i * e + e / 2, 30 + e + 32, '4 cm', '', LBL);
    return card(s, 200);
  })();

  var groups = [
    { title: { vi: 'Phần 1 · Thu thập, ghi chép số liệu, bảng số liệu (Bài 73, 75)', en: 'Part 1 · Collecting and recording data, data tables (Lessons 73, 75)' }, items: [
      borrow('p-apple'),
      q('t3-trees-most', 'explain', 'Xem bảng số liệu. Lớp nào trồng được nhiều cây nhất?', 'Look at the table. Which class planted the most trees?', [
        o('Lớp 3B', 'Class 3B', 'Đúng rồi. 32 lớn hơn 30, 28 và 25.', 'Right. 32 is more than 30, 28 and 25.', true),
        o('Lớp 3C', 'Class 3C', 'Con so chữ số hàng đơn vị (8 lớn nhất). Phải so hàng chục trước, thấy 3 chục lớn hơn 2 chục.', 'You compared the ones digit (8 is biggest). Compare tens first: 3 tens beat 2 tens.'),
        o('Lớp 3D', 'Class 3D', 'Con chọn lớp ở cột cuối bảng. Phải so các số, thấy 32 lớn hơn 30.', 'You picked the last column. Compare the numbers: 32 is more than 30.')
      ], 'So bốn số 25, 32, 28, 30. Số lớn nhất là 32, của lớp 3B.', 'Compare 25, 32, 28 and 30. The largest is 32, class 3B.', treesFig),
      q('t3-trees-total', 'compute', 'Xem bảng số liệu. Cả bốn lớp trồng được bao nhiêu cây?', 'Look at the table. How many trees did the four classes plant altogether?', [
        o('115 cây', '115 trees', 'Đúng rồi. 25 + 32 + 28 + 30 = 115.', 'Right. 25 + 32 + 28 + 30 = 115.', true),
        o('85 cây', '85 trees', 'Con quên cộng số cây của lớp 3D (30 cây).', 'You left out class 3D (30 trees).'),
        o('105 cây', '105 trees', 'Con quên nhớ. Hàng đơn vị 5 + 2 + 8 + 0 = 15, viết 5 nhớ 1 sang hàng chục.', 'You forgot to carry. Ones: 5 + 2 + 8 + 0 = 15, write 5, carry 1.')
      ], 'Cộng số cây của cả bốn lớp: 25 + 32 + 28 + 30 = 115 (cây).', 'Add all four classes: 25 + 32 + 28 + 30 = 115 trees.', treesFig),
      q('t3-trees-diff', 'compute', 'Xem bảng số liệu. Lớp 3B trồng nhiều hơn lớp 3A bao nhiêu cây?', 'Look at the table. How many more trees did 3B plant than 3A?', [
        o('7 cây', '7 trees', 'Đúng rồi. 32 − 25 = 7.', 'Right. 32 − 25 = 7.', true),
        o('57 cây', '57 trees', 'Con cộng 32 + 25. "Nhiều hơn bao nhiêu" thì làm phép trừ.', 'You added. "How many more" means subtract.'),
        o('13 cây', '13 trees', 'Ở hàng đơn vị con lấy 5 − 2 = 3. 2 không trừ được 5 thì lấy 12 − 5 = 7, rồi nhớ 1.', 'In the ones you did 5 − 2 = 3. 2 − 5 does not work, so do 12 − 5 = 7 and borrow 1.')
      ], 'Lấy số cây lớp 3B trừ số cây lớp 3A: 32 − 25 = 7 (cây).', '3B minus 3A: 32 − 25 = 7 trees.', treesFig),
      q('t3-tally', 'compute', 'Bạn Mai ghi vạch kiểm đếm màu các bạn thích. Mỗi nhóm có vạch chéo đỏ là 5. Có bao nhiêu bạn thích màu xanh?', 'Mai made tally marks for favourite colours. Each group with a red slash is 5. How many children like blue?', [
        o('8 bạn', '8 children', 'Đúng rồi. Một nhóm 5 vạch và 3 vạch lẻ là 5 + 3 = 8.', 'Right. One group of 5 and 3 more: 5 + 3 = 8.', true),
        o('7 bạn', '7 children', 'Con chỉ đếm vạch đứng, quên vạch chéo. Mỗi nhóm có vạch chéo là 5 vạch.', 'You counted only the upright marks. A group with a slash is 5.'),
        o('2 bạn', '2 children', 'Con đếm số nhóm vạch. Phải đếm số vạch, mỗi vạch là một bạn.', 'You counted the groups. Count the marks: one mark is one child.')
      ], 'Hàng Xanh có một nhóm 5 và 3 vạch nữa, vậy là 8 bạn.', 'The Blue row has a group of 5 and 3 more: 8 children.',
        fig(figTally, 'Bảng kiểm đếm "Màu các bạn thích". Hàng Đỏ: một nhóm 5 vạch và 1 vạch. Hàng Xanh: một nhóm 5 vạch và 3 vạch. Hàng Vàng: 4 vạch. Mỗi nhóm 5 gồm 4 vạch đứng và 1 vạch chéo đỏ.', 'Tally chart "Favourite colours". Red: a group of 5 and 1 more. Blue: a group of 5 and 3 more. Yellow: 4 marks. Each group of 5 is 4 upright marks and a red slash.')),
      q('t3-toys', 'compute', 'Trong hình có bao nhiêu đồ chơi màu xanh?', 'How many blue toys are in the picture?', [
        o('6', '6', 'Đúng rồi. 2 quả bóng xanh và 4 khối vuông xanh.', 'Right. 2 blue balls and 4 blue cubes.', true),
        o('4', '4', 'Con chỉ đếm khối vuông xanh. Còn 2 quả bóng xanh nữa.', 'You counted only the blue cubes. There are 2 blue balls too.'),
        o('5', '5', 'Con đếm số quả bóng. Đề hỏi đồ chơi màu xanh, gồm cả bóng và khối vuông.', 'You counted the balls. The question asks for blue toys, balls and cubes.')
      ], 'Phân loại theo màu rồi đếm: xanh có 2 quả bóng và 4 khối vuông, tất cả 6.', 'Sort by colour, then count: blue has 2 balls and 4 cubes, 6 in all.',
        fig(figToys, 'Mười đồ chơi: 3 quả bóng đỏ, 2 quả bóng xanh, 1 khối vuông đỏ và 4 khối vuông xanh.', 'Ten toys: 3 red balls, 2 blue balls, 1 red cube and 4 blue cubes.'))
    ] },
    { title: { vi: 'Phần 2 · Khả năng xảy ra của một sự kiện (Bài 74)', en: 'Part 2 · How likely is an event? (Lesson 74)' }, items: [
      q('t3-certain', 'explain', 'Hộp có 5 viên bi đỏ như hình. Không nhìn, con lấy ra 1 viên. Khả năng lấy được viên bi đỏ là thế nào?', 'The box has 5 red marbles. Without looking, you take 1. "You get a red marble" is…', [
        o('Chắc chắn', 'Certain', 'Đúng rồi. Trong hộp chỉ có bi đỏ, viên nào lấy ra cũng màu đỏ.', 'Right. There are only red marbles, so any one you take is red.', true),
        o('Có thể', 'Possible', '"Có thể" là lúc xảy ra, lúc không. Ở đây lần nào cũng ra bi đỏ, nên là chắc chắn.', '"Possible" means it may or may not happen. Here it happens every time: certain.'),
        o('Không thể', 'Impossible', 'Hộp toàn bi đỏ thì không thể lấy ra màu khác. Lấy được bi đỏ là chắc chắn.', 'The box is all red, so you can only get red. That is certain.')
      ], 'Mọi viên trong hộp đều đỏ, nên lấy được bi đỏ là chắc chắn.', 'Every marble is red, so getting red is certain.',
        fig(figAllRed, 'Hộp có 5 viên bi, cả 5 viên đều màu đỏ.', 'A box with 5 marbles, all red.')),
      q('t3-impossible', 'explain', 'Hộp có 3 viên bi đỏ và 2 viên bi xanh như hình. Không nhìn, con lấy ra 1 viên. Khả năng lấy được viên bi vàng là thế nào?', 'The box has 3 red and 2 blue marbles. Without looking, you take 1. "You get a yellow marble" is…', [
        o('Không thể', 'Impossible', 'Đúng rồi. Trong hộp không có viên bi vàng nào.', 'Right. There is no yellow marble in the box.', true),
        o('Có thể', 'Possible', 'Con nghĩ lấy ngẫu nhiên thì màu gì cũng có thể ra. Nhưng hộp không có bi vàng.', 'Picking blindly cannot give a colour that is not there. No yellow marbles.'),
        o('Chắc chắn', 'Certain', 'Trong hộp chỉ có bi đỏ và bi xanh. Bi vàng không bao giờ lấy được.', 'The box has only red and blue. Yellow can never come out.')
      ], 'Hộp không có bi vàng, nên lấy được bi vàng là không thể.', 'No yellow marbles, so getting yellow is impossible.',
        fig(figMixed, mixedAlt[0], mixedAlt[1])),
      q('t3-possible', 'explain', 'Hộp có 3 viên bi đỏ và 2 viên bi xanh như hình. Không nhìn, con lấy ra 1 viên. Khả năng lấy được viên bi xanh là thế nào?', 'The box has 3 red and 2 blue marbles. Without looking, you take 1. "You get a blue marble" is…', [
        o('Có thể', 'Possible', 'Đúng rồi. Có bi xanh nên có thể lấy được, nhưng cũng có thể ra bi đỏ.', 'Right. There are blue ones, so it may happen, but you may get red.', true),
        o('Không thể', 'Impossible', 'Bi xanh ít hơn bi đỏ nhưng vẫn có 2 viên. Ít hơn không có nghĩa là không thể.', 'There are fewer blue marbles, but there are still 2. Fewer does not mean impossible.'),
        o('Chắc chắn', 'Certain', 'Trong hộp còn có bi đỏ, nên không chắc chắn lấy được bi xanh.', 'There are red marbles too, so blue is not certain.')
      ], 'Hộp có cả bi đỏ và bi xanh, nên lấy được bi xanh là có thể (lúc được, lúc không).', 'There are red and blue marbles, so blue is possible.',
        fig(figMixed, mixedAlt[0], mixedAlt[1]))
    ] },
    { title: { vi: 'Phần 3 · Ôn tập cuối năm (Bài 76–81)', en: 'Part 3 · End-of-year review (Lessons 76–81)' }, items: [
      q('t3-read-num', 'explain', 'Số 70 605 đọc là gì?', 'How do you read 70,605?', [
        o('Bảy mươi nghìn sáu trăm linh năm', 'Seventy thousand six hundred and five', 'Đúng rồi. 70 nghìn, 6 trăm, 0 chục, 5 đơn vị.', 'Right. 70 thousand, 6 hundreds, 0 tens, 5 ones.', true),
        o('Bảy mươi nghìn sáu trăm năm mươi', 'Seventy thousand six hundred and fifty', 'Con đọc 5 thành năm mươi. Chữ số 5 ở hàng đơn vị, hàng chục là 0 nên đọc "linh năm".', 'You read the 5 as fifty. It is in the ones, with 0 tens: "and five".'),
        o('Bảy nghìn sáu trăm linh năm', 'Seven thousand six hundred and five', 'Con bỏ mất chữ số 0 ở hàng nghìn. 70 605 có năm chữ số nên đọc là bảy mươi nghìn.', 'You lost the 0 in the thousands. 70,605 has five digits: seventy thousand.')
      ], 'Tách lớp nghìn: 70 | 605. Đọc "bảy mươi nghìn" rồi "sáu trăm linh năm".', 'Split as 70 | 605: "seventy thousand", then "six hundred and five".'),
      q('t3-prev', 'compute', 'Số liền trước của 60 000 là số nào?', 'What number comes just before 60,000?', [
        o('59 999', '59,999', 'Đúng rồi. 60 000 − 1 = 59 999.', 'Right. 60,000 − 1 = 59,999.', true),
        o('60 001', '60,001', 'Đó là số liền sau (thêm 1). Số liền trước là bớt 1.', 'That is the number after (plus 1). The number before is minus 1.'),
        o('59 000', '59,000', 'Con bớt 1 ở hàng nghìn, tức là bớt 1 000. Số liền trước chỉ bớt 1 đơn vị.', 'You took 1 from the thousands, which is 1,000. The number before is just 1 less.')
      ], 'Số liền trước bé hơn 1 đơn vị, nên 60 000 − 1 = 59 999.', 'The number before is 1 less: 59,999.'),
      q('t3-order5', 'explain', 'Dãy nào xếp các số 45 678; 45 768; 45 687 theo thứ tự từ bé đến lớn?', 'Which list puts 45,678; 45,768; 45,687 in order from smallest to largest?', [
        o('45 678; 45 687; 45 768', '45,678; 45,687; 45,768', 'Đúng rồi. Cùng 45 nghìn; so hàng trăm rồi hàng chục.', 'Right. All are 45 thousand; compare hundreds, then tens.', true),
        o('45 768; 45 687; 45 678', '45,768; 45,687; 45,678', 'Con xếp từ lớn đến bé. Đề hỏi từ bé đến lớn.', 'That is largest to smallest. The question asks smallest first.'),
        o('45 687; 45 678; 45 768', '45,687; 45,678; 45,768', 'Con so hàng đơn vị trước (7 < 8). Phải so hàng chục trước, 45 678 có 7 chục còn 45 687 có 8 chục.', 'You compared ones first. Compare tens first: 45,678 has 7 tens, 45,687 has 8.')
      ], 'So từ trái sang phải. Hàng trăm: 6, 7, 6. Hai số có 6 trăm thì so hàng chục: 7 < 8.', 'Compare from the left. Hundreds: 6, 7, 6. For the two with 6 hundreds, compare tens: 7 < 8.'),
      q('t3-expr', 'compute', 'Tính giá trị của biểu thức: 2 000 + 3 000 × 2.', 'Work out 2,000 + 3,000 × 2.', [
        o('8 000', '8,000', 'Đúng rồi. Con nhân trước được 3 000 × 2 = 6 000, rồi cộng 2 000 + 6 000 = 8 000.', 'Right. Multiply first: 6,000, then 2,000 + 6,000 = 8,000.', true),
        o('10 000', '10,000', 'Con tính từ trái sang phải. Biểu thức có cộng và nhân thì nhân trước, cộng sau.', 'You worked left to right. With + and ×, multiply first.'),
        o('6 000', '6,000', 'Con mới tính 3 000 × 2 mà quên cộng 2 000.', 'You did 3,000 × 2 but forgot to add 2,000.')
      ], 'Nhân, chia trước; cộng, trừ sau: 2 000 + 6 000 = 8 000.', 'Multiply first, then add: 2,000 + 6,000 = 8,000.'),
      q('t3-notebooks', 'real-world', 'Có 36 540 quyển vở, đóng thành các gói, mỗi gói 6 quyển. Đóng được bao nhiêu gói?', '36,540 exercise books are packed 6 to a pack. How many packs?', [
        o('6 090 gói', '6,090 packs', 'Đúng rồi. 36 540 : 6 = 6 090.', 'Right. 36,540 ÷ 6 = 6,090.', true),
        o('690 gói', '690 packs', 'Con quên chữ số 0 ở giữa thương. Hạ 5 xuống, 5 bé hơn 6 nên phải viết 0.', 'You left out the 0 in the middle. Bring down 5: it is less than 6, so write 0.'),
        o('609 gói', '609 packs', 'Con quên chữ số 0 cuối cùng. Hạ 0 xuống, 0 : 6 = 0, vẫn phải viết 0.', 'You dropped the last 0. Bring down 0: 0 ÷ 6 = 0, write 0.')
      ], '36 : 6 = 6; hạ 5, viết 0; 54 : 6 = 9; hạ 0, viết 0. Kết quả 6 090. Thử lại: 6 090 × 6 = 36 540.', '36 ÷ 6 = 6, 5 → 0, 54 ÷ 6 = 9, 0 → 0: 6,090. Check: 6,090 × 6 = 36,540.'),
      q('t3-area-review', 'compute', 'Diện tích hình chữ nhật là bao nhiêu?', 'What is the area of the rectangle?', [
        o('60 cm²', '60 cm²', 'Đúng rồi. 12 × 5 = 60.', 'Right. 12 × 5 = 60.', true),
        o('34 cm²', '34 cm²', 'Con tính chu vi (12 + 5) × 2 = 34. Diện tích là dài nhân rộng.', 'You found the perimeter (12 + 5) × 2 = 34. Area is length times width.'),
        o('17 cm²', '17 cm²', 'Con cộng dài với rộng. Phải nhân 12 × 5.', 'You added length and width. Multiply 12 × 5.')
      ], 'Diện tích hình chữ nhật bằng dài × rộng, ta có 12 × 5 = 60 (cm²).', 'Area = length × width = 12 × 5 = 60 cm².',
        fig(figRect, 'Hình chữ nhật dài 12 cm, rộng 5 cm.', 'A rectangle 12 cm long and 5 cm wide.')),
      q('t3-square-review', 'compute', 'Chu vi hình vuông là bao nhiêu?', 'What is the perimeter of the square?', [
        o('100 cm', '100 cm', 'Đúng rồi. 25 × 4 = 100.', 'Right. 25 × 4 = 100.', true),
        o('50 cm', '50 cm', 'Con nhân 25 với 2. Hình vuông có bốn cạnh bằng nhau nên nhân 4.', 'You multiplied by 2. A square has four equal sides: multiply by 4.'),
        o('625 cm', '625 cm', 'Con tính 25 × 25. Đó là cách tính diện tích, không phải chu vi.', 'You did 25 × 25. That is how to find area, not perimeter.')
      ], 'Chu vi hình vuông bằng cạnh × 4, ta có 25 × 4 = 100 (cm).', 'Perimeter of a square = side × 4 = 25 × 4 = 100 cm.',
        fig(figSquare, 'Hình vuông cạnh 25 cm, bốn cạnh có vạch đỏ cho biết dài bằng nhau.', 'A square with side 25 cm; red marks show the four sides are equal.')),
      q('t3-bottles', 'real-world', 'Mỗi chai trong hình có 500 ml nước. Mẹ đổ hết nước ở các chai vào một cái bình. Bình có bao nhiêu mi-li-lít nước?', 'Each bottle in the picture holds 500 ml of water. Mum pours them all into a jug. How many millilitres are in the jug?', [
        o('1 500 ml', '1,500 ml', 'Đúng rồi. Có 3 chai nên 500 × 3 = 1 500.', 'Right. 3 bottles: 500 × 3 = 1,500.', true),
        o('503 ml', '503 ml', 'Con cộng 3 vào 500. Có 3 chai, mỗi chai 500 ml, phải nhân 500 × 3.', 'You added 3. There are 3 bottles of 500 ml: 500 × 3.'),
        o('15 000 ml', '15,000 ml', 'Con viết thừa một chữ số 0. 5 trăm × 3 = 15 trăm, tức 1 500.', 'One 0 too many. 5 hundreds × 3 = 15 hundreds, which is 1,500.')
      ], 'Đếm được 3 chai, mỗi chai 500 ml nên 500 × 3 = 1 500 (ml).', 'There are 3 bottles of 500 ml: 500 × 3 = 1,500 ml.',
        fig(figBottles, 'Ba chai đầy nước, dưới mỗi chai ghi 500 ml.', 'Three full bottles of water, each labelled 500 ml.')),
      /* ---- Câu đề của bài m3-shapes-make (ôn tập cuối năm phần hình học; đề Ôn cuối năm toan3-hk2 đã đủ 20 câu).
       * Nguồn: Gemini soạn, Claude rà, "Gemini sua tieng Viet/bai-thieu-cau-de/m3-shapes-make.md" (ngoài repo). ---- */
      // t3-sm-diameter · từng bước: đường kính = bán kính × 2 = 6 × 2 = 12 (cm).
      q('t3-sm-diameter', 'compute', 'Hình tròn tâm O có bán kính 6 cm. Đường kính hình tròn đó dài bao nhiêu?', 'A circle with centre O has radius 6 cm. How long is its diameter?', [
        o('3 cm', '3 cm', 'Đường kính lớn hơn bán kính. Con phải nhân 6 × 2 = 12 cm.', 'The diameter is longer than the radius. Multiply 6 × 2 = 12 cm.'),   // lỗi: chia 2 thay vì nhân 2
        o('6 cm', '6 cm', '6 cm mới là bán kính. Đường kính gồm hai bán kính nối qua tâm.', '6 cm is the radius. The diameter is two radii across the centre.'),   // lỗi: coi đường kính bằng bán kính
        o('12 cm', '12 cm', 'Đường kính gấp đôi bán kính: 6 × 2 = 12 cm.', 'The diameter is twice the radius: 6 × 2 = 12 cm.', true),
        o('8 cm', '8 cm', 'Gấp đôi nghĩa là nhân 2, không cộng 2: 6 × 2 = 12 cm.', 'Twice means multiply by 2, not add 2: 6 × 2 = 12 cm.')   // lỗi: cộng 2 thay vì nhân 2
      ], 'Đường kính bằng bán kính nhân 2, ta có 6 × 2 = 12 cm.', 'Diameter = radius × 2 = 6 × 2 = 12 cm.'),
      // t3-sm-pencil · từng bước: độ dài = vạch cuối − vạch đầu = 11 − 2 = 9 (cm).
      q('t3-sm-pencil', 'find-error', 'Hà đo bút chì từ vạch 2 cm đến vạch 11 cm rồi nói dài 11 cm. Hà sai đâu?', 'Ha puts a pencil from 2 cm to 11 cm on a ruler and says it is 11 cm long. What is wrong?', [
        o('Bút dài 13 cm vì 11 + 2 = 13', 'It is 13 cm since 11 + 2 = 13', 'Con lấy vạch cuối trừ vạch đầu, không cộng: 11 − 2 = 9 cm.', 'Subtract the start mark from the end mark: 11 − 2 = 9 cm.'),   // lỗi: cộng hai vạch đo
        o('Quên trừ 2 cm đầu, bút dài 9 cm', 'Forgot to subtract 2 cm; it is 9 cm', 'Bút không đặt từ vạch 0, nên độ dài là 11 − 2 = 9 cm.', 'The pencil does not start at 0, so its length is 11 − 2 = 9 cm.', true),
        o('Hà đo đúng vì đầu bút ở vạch 11', 'Ha is right since the tip is at 11', 'Bút không đặt từ vạch 0 nên không đọc ngay số 11 được.', 'The pencil did not start at 0, so you cannot read 11 directly.'),   // lỗi: chỉ nhìn vạch cuối
        o('Bút chỉ dài 2 cm', 'The pencil is only 2 cm', 'Vạch 2 là chỗ bắt đầu đặt bút, không phải độ dài cây bút.', '2 cm is just the starting mark, not the pencil\'s length.')   // lỗi: đọc nhầm vạch đầu
      ], 'Độ dài bút chì bằng 11 − 2 = 9 cm.', 'The pencil is 11 − 2 = 9 cm long.',
        fig(figPencil, 'Thước chia vạch từ 0 đến 12 cm. Bút chì màu vàng đặt từ đúng vạch 2 đến đúng vạch 11.', 'A ruler marked 0 to 12 cm. A yellow pencil lies from exactly mark 2 to exactly mark 11.')),
      // t3-sm-row · từng bước: chiều dài = 4 × 3 = 12 (cm); chiều rộng vẫn 4 cm.
      q('t3-sm-row', 'real-world', 'Xếp 3 hình vuông cạnh 4 cm sát nhau thành hàng ngang. Hình chữ nhật mới dài mấy cm?', 'You put 3 square cards of side 4 cm in a row, touching. How long is the new rectangle?', [
        o('7 cm', '7 cm', 'Có 3 tấm, mỗi tấm dài 4 cm, nên phải nhân 4 × 3 = 12 cm.', 'There are 3 cards of 4 cm each, so multiply 4 × 3 = 12 cm.'),   // lỗi: cộng 4 + 3
        o('8 cm', '8 cm', 'Con mới ghép 2 tấm. Ba tấm nối nhau dài 4 + 4 + 4 = 12 cm.', 'That is only 2 cards. Three cards give 4 + 4 + 4 = 12 cm.'),   // lỗi: chỉ tính 2 tấm
        o('16 cm', '16 cm', '4 × 4 = 16 cm là chu vi một tấm bìa, không phải chiều dài 3 tấm ghép.', '16 cm is one square\'s perimeter, not the length of 3 cards in a row.'),   // lỗi: tính chu vi 1 hình vuông
        o('12 cm', '12 cm', 'Ba cạnh 4 cm nối tiếp nhau: 4 × 3 = 12 cm.', 'Three 4 cm sides end to end: 4 × 3 = 12 cm.', true)
      ], 'Chiều dài hình chữ nhật mới bằng 4 × 3 = 12 cm (chiều rộng vẫn là 4 cm).', 'The new rectangle is 4 × 3 = 12 cm long (and 4 cm wide).',
        fig(figRow, 'Ba hình vuông bằng nhau xếp sát nhau thành hàng ngang, dưới mỗi hình ghi 4 cm.', 'Three equal squares side by side in a row, each marked 4 cm below.'))
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'm3-numbers-100000': 't3-read-num t3-prev t3-order5',
    'm3-muldiv-100000': 't3-notebooks',
    'm3-data-tables': 't3-trees-most t3-trees-total t3-trees-diff t3-tally t3-toys',
    'm3-chance': 't3-certain t3-impossible t3-possible',
    'm3-perimeter-area': 't3-area-review t3-square-review',
    'm3-shapes-make': 't3-sm-diameter t3-sm-pencil t3-sm-row'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan3-t5: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'toan3-t5', course: 'toan3', grade: 3, month: 5, minutes: 30,
    title: { vi: 'Thi thử tháng 5 · Toán 3', en: 'May practice test · Grade 3 maths' },
    scope: { vi: 'Chủ đề 15 · Thống kê, xác suất (Bài 73–75) và Chủ đề 16 · Ôn tập cuối năm (Bài 76–81)', en: 'Topic 15 · Data and chance (Lessons 73–75) and Topic 16 · End-of-year review (76–81)' },
    intro: [{ vi: 'Con đọc kĩ bảng số liệu và đếm cẩn thận từng thứ trong hình. Tính ra giấy nháp rồi mới chọn.', en: 'Read the tables carefully and count each thing in the pictures. Work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
