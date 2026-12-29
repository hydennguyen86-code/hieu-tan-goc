/* Toán 1, luyện cho hai bài mới (khối lập phương, khối hộp chữ nhật; bài toán có lời văn): 4 kĩ năng m1-so-*, m1-wp-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-solids, lessons/m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-4.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREEN = ['#4ade80', '#bbf7d0', '#16a34a', '#14532d'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  /** Một khối: mặt trước w×h có góc trên trái (x, y), sâu z. data-khoi="w,h,z" để phép thử đọc lại. */
  function block(x, y, w, h, z, c, extra) {
    var a = z * 0.45, b = z * 0.3;
    return '<g data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + (extra || '') + '</g>';
  }
  function cube(x, y, u, c, extra) { return block(x, y, u, u, u, c, extra); }
  function rubik(x, y, u) { var k = u / 3, C = ['#ef4444', '#facc15', '#3b82f6'], s = ''; for (var i = 0; i < 9; i++) s += box(x + (i % 3) * k, y + Math.floor(i / 3) * k, k, k, C[(i * 2 + Math.floor(i / 3)) % 3], INK, 1); return cube(x, y, u, GREY, s); }
  function dice(x, y, u) { return cube(x, y, u, ['#fff', '#f1f5f9', '#cbd5e1', '#334155'], [[1, 1], [2, 2], [3, 3]].map(function (p) { return dot(x + p[0] * u / 4, y + p[1] * u / 4, u / 14, INK, INK); }).join('')); }
  function gift(x, y, u) { return cube(x, y, u, ['#c4b5fd', '#ede9fe', '#8b5cf6', '#4c1d95'], ln(x + u / 2, y + 2, x + u / 2, y + u - 2, '#facc15', 7) + ln(x + 2, y + u / 2, x + u - 2, y + u / 2, '#facc15', 7)); }
  function milkBox(x, y, w, h, z) { return block(x, y, w, h, z, ['#fff', '#dbeafe', '#93c5fd', '#1d4ed8'], box(x, y + h * 0.35, w, h * 0.3, '#60a5fa', '#1d4ed8')); }

  function apple(x, y, r, red) { return '<g class="obj-' + (red ? 'do' : 'xanh') + '">' + path('M' + x + ' ' + (y - r) + ' q1 -5 5 -7', 'none', '#78350f', 3) + dot(x, y, r, red ? '#ef4444' : '#84cc16', red ? '#7f1d1d' : '#3f6212') + '</g>'; }
  function marble(x, y, r, c) { return dot(x, y, r, c ? '#f87171' : '#60a5fa', c ? '#7f1d1d' : '#1e3a8a', ' class="obj-bi' + (c ? 'do' : 'xanh') + '"') + path('M' + (x - r * 0.45) + ' ' + (y - r * 0.1) + ' q' + r * 0.2 + ' ' + (-r * 0.5) + ' ' + r * 0.6 + ' ' + (-r * 0.4), 'none', '#fff', 2.5); }
  /** Cá bơi sang phải (f = 1) hay sang trái (f = -1). */
  function fish(x, y, s, f) { return '<g class="obj-ca" transform="translate(' + x + ' ' + y + ') scale(' + s * (f || 1) + ' ' + s + ')">' + path('M-10 0 L-21 -8 V8 Z', '#fb923c', '#9a3412', 2) + '<ellipse cx="0" cy="0" rx="12" ry="8" fill="#fdba74" stroke="#9a3412" stroke-width="2"/><circle cx="6" cy="-2" r="1.8" fill="' + INK + '"/></g>'; }
  function cup(x, y, s) { return g(x, y, s, path('M10 -7 Q21 -7 19 2 Q17 8 8 7', 'none', '#1d4ed8', 3) + path('M-12 -13 H12 L9 13 H-9 Z', '#dbeafe', '#1d4ed8'), 'coc'); }
  function face(x, y, s, shirt) { return g(x, y, s, path('M-17 34 Q-17 13 0 13 Q17 13 17 34 Z', shirt, '#334155') + dot(0, 0, 14, SKIN, EDGE) + path('M-14 -3 Q0 -24 14 -3 Q5 -9 -14 -3 Z', INK, INK, 2) + '<circle cx="-5" cy="2" r="1.8" fill="' + INK + '"/><circle cx="5" cy="2" r="1.8" fill="' + INK + '"/>' + path('M-4 7 Q0 10 4 7', 'none', EDGE, 2), 'ban'); }
  function grid(n, cols, x0, dx, y0, dy, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, i); return s; }

  var FIG = {};
  FIG.chalk = fig(210, ln(8, 188, 392, 188, '#92400e', 5) + block(80, 102, 84, 84, 280, GREEN),
    'Một chiếc hộp xanh đặt nằm trên bàn. Mặt trước là hình vuông, hộp kéo dài về phía sau.', 'A green box lying on a table. Its front is a square and the box runs a long way back.');
  FIG.four = fig(196, ln(8, 178, 392, 178, '#92400e', 5) + gift(24, 104, 72) + dice(150, 146, 30) + milkBox(212, 72, 48, 104, 40) + rubik(304, 120, 56),
    'Bốn vật trên kệ: hộp quà tím, con xúc xắc nhỏ, hộp sữa cao và khối ru-bích.', 'Four things on a shelf: a purple present, a small dice, a tall milk box and a puzzle cube.');
  FIG.layer = fig(200, ln(8, 182, 392, 182, '#92400e', 5) + row(4, 66, 62, 118, function (x, y) { return cube(x, y, 62, YEL); }) + cube(66, 56, 62, BLUE),
    'Tầng dưới có bốn khối vàng xếp liền nhau. Tầng trên mới có một khối xanh.', 'Four yellow cubes side by side make the bottom layer. The top layer has just one blue cube so far.');
  FIG.gate = fig(224, ln(8, 206, 392, 206, '#92400e', 5) + block(104, 114, 40, 90, 40, RED) + block(238, 114, 40, 90, 40, BLUE) + block(86, 74, 210, 40, 40, GREEN) + cube(122, 34, 40, BLUE) + cube(220, 34, 40, RED),
    'Cổng đồ chơi có hai cột cao, một thanh dài nằm ngang trên hai cột và hai khối lập phương nhỏ trên cùng.', 'A toy gate with two tall posts, a long bar lying across them and two small cubes on top.');
  FIG.apples = fig(200, '<ellipse cx="104" cy="112" rx="92" ry="72" fill="#fff" stroke="#64748b" stroke-width="3"/><ellipse cx="300" cy="112" rx="84" ry="66" fill="#fff" stroke="#64748b" stroke-width="3"/>' + grid(9, 3, 64, 40, 74, 38, function (x, y) { return apple(x, y, 15, 1); }) + [[266, 90], [300, 90], [334, 90], [283, 130], [317, 130]].map(function (p) { return apple(p[0], p[1], 15, 0); }).join(''),
    'Đĩa bên trái có 9 quả táo đỏ. Đĩa bên phải có 5 quả táo xanh.', 'The plate on the left has 9 red apples. The plate on the right has 5 green apples.');
  FIG.marbles = fig(200, box(26, 60, 168, 116, '#e0f2fe', '#0369a1', 14) + grid(6, 3, 62, 48, 92, 52, function (x, y) { return marble(x, y, 17, 0); }) + g(344, 88, 1.7, path('M-18 36 Q-18 13 0 13 Q18 13 18 36 Z', '#c4b5fd', '#334155') + dot(0, 0, 14, SKIN, EDGE) + path('M-14 -2 Q-12 -20 0 -18 Q12 -20 14 -2 Q0 -12 -14 -2 Z', '#e2e8f0', '#64748b', 2) + dot(0, -20, 5, '#e2e8f0', '#64748b') + '<circle cx="-5" cy="2" r="1.8" fill="' + INK + '"/><circle cx="5" cy="2" r="1.8" fill="' + INK + '"/>' + path('M-4 7 Q0 10 4 7', 'none', EDGE, 2)) + marble(284, 108, 17, 1) + marble(284, 148, 17, 1) + arr(256, 128, 208, 128),
    'Hộp của Lan có 6 viên bi xanh. Bà đưa thêm 2 viên bi đỏ vào hộp.', 'Lan’s box has 6 blue marbles. Grandma is passing 2 red marbles to the box.');
  FIG.fish = fig(230, box(14, 14, 372, 202, '#e0f2fe', '#0369a1', 14) + path('M262 214 Q262 78 324 78 Q386 78 386 214 Z', '#a8a29e', '#44403c', 3) + path('M282 214 Q282 106 326 106 Q372 106 372 214 Z', '#57534e', '#44403c', 2) + grid(12, 4, 50, 56, 60, 58, function (x, y, i) { return fish(x + (Math.floor(i / 4) % 2) * 8, y, 1.1, -1); }) + [[308, 134], [346, 134], [304, 166], [344, 166], [326, 196]].map(function (p) { return fish(p[0], p[1], 1, 1); }).join(''),
    'Bể cá có một hang đá ở bên phải. 5 con cá đã ở trong hang, các con khác bơi bên ngoài.', 'A fish tank with a rocky cave on the right. 5 fish are in the cave and the others swim outside.');
  FIG.cups = fig(190, row(9, 34, 41.5, 48, function (x, y, i) { return face(x, y, 1, ['#fbbf24', '#86efac', '#f9a8d4'][i % 3]); }) + box(12, 92, 376, 82, '#d6a36a', '#92400e', 8) + row(6, 34, 41.5, 130, function (x, y) { return cup(x - 3, y, 1.15); }),
    '9 bạn ngồi sau chiếc bàn dài. Trên bàn mới có 6 cái cốc.', '9 children sit behind a long table. There are only 6 cups on it so far.');

  function cubes(n, c, cols, vi, en) { var u = 24; return pic(grid(n, cols, 80 - (Math.min(n, cols) * 34 - 4) / 2, 34, n > cols ? 36 : 54, 42, function (x, y) { return cube(x, y, u, c); }), vi, en); }
  function longs(n, vi, en) { return pic(grid(n, 3, n > 3 ? 16 : 16, 46, n > 3 ? 20 : 38, 50, function (x, y) { return block(x, y, 20, 38, 16, GREY); }), vi, en); }

  var ALL = [
    q('m1-so-identify-tt1', 'explain', 'm1-solids', 1, 'Mặt trước của hộp này là hình vuông. Hộp là khối gì?', 'The front of this box is a square. Which solid is it?', [
      o('Khối hộp chữ nhật', 'A cuboid', 'Đúng rồi! Các mặt bên của hộp dài ra, không vuông.', 'Right! The side faces are long, not square.', pic(block(20, 56, 88, 36, 46, GREY), 'Một khối hộp chữ nhật.', 'A cuboid.')),
      o('Khối lập phương', 'A cube', 'Con nhìn thêm mặt bên và mặt trên. Các mặt đó có vuông không?', 'Look at the side and the top too. Are those faces square?', pic(cube(44, 42, 54, GREY), 'Một khối lập phương.', 'A cube.')) // lỗi: chỉ nhìn một mặt
    ], 'Khối lập phương thì mặt nào cũng vuông. Hộp này có mặt dài.', 'On a cube, every face is a square. This box has long faces.', FIG.chalk),
    q('m1-so-identify-tt2', 'explain', 'm1-solids', 0, 'Ba vật cùng một loại khối. Vật nào khác loại?', 'Three of these are the same kind of solid. Which one is different?', [
      o('Hộp sữa', 'Milk box', 'Đúng rồi! Hộp này có mặt dài. Ba vật kia mặt nào cũng vuông.', 'Right! It has long faces. The other three have only square faces.', pic(milkBox(56, 24, 38, 82, 32), 'Hộp sữa.', 'A milk box.')),
      o('Xúc xắc', 'The dice', 'Vật này nhỏ nhất. Nhưng các mặt của nó hình gì?', 'It is the smallest. But what shape are its faces?', pic(dice(54, 46, 44), 'Con xúc xắc.', 'A dice.')) // lỗi: phân loại theo to nhỏ
    ], 'To hay nhỏ, mặt nào cũng vuông thì vẫn là khối lập phương.', 'Big or small, if every face is square it is still a cube.', FIG.four),
    q('m1-so-count-tt1', 'what-if', 'm1-solids', 0, 'Tầng trên cũng cần đủ 4 khối. Xếp thêm mấy khối?', 'The top layer needs 4 cubes too. How many more go on?', [
      o('3 khối', '3 cubes', 'Đúng rồi! Tầng trên có sẵn 1 khối, thêm nữa là đủ 4.', 'Right! There is 1 on top already, so that makes 4.', cubes(3, BLUE, 4, 'Ba khối lập phương xanh.', 'Three blue cubes.')),
      o('4 khối', '4 cubes', 'Con nhìn lại tầng trên. Ở đó có sẵn khối nào chưa?', 'Look at the top layer again. Is there a cube there already?', cubes(4, BLUE, 4, 'Bốn khối lập phương xanh.', 'Four blue cubes.')) // lỗi: quên khối có sẵn
    ], 'Tầng trên có 1 khối. Đếm tiếp 2, 3, 4 là thêm 3 khối.', 'The top layer has 1 cube. Count on 2, 3, 4: that is 3 more.', FIG.layer),
    q('m1-so-count-tt2', 'compute', 'm1-solids', 1, 'Cổng đồ chơi này có mấy khối hộp chữ nhật?', 'How many cuboids are in this toy gate?', [
      o('3 khối', '3 blocks', 'Đúng rồi! Hai cột cao và một thanh nằm ngang.', 'Right! Two tall posts and one bar across.', longs(3, 'Ba khối hộp.', 'Three cuboids.')),
      o('5 khối', '5 blocks', 'Hai khối nhỏ trên cùng có mặt dài không?', 'Do the two small blocks on top have long faces?', longs(5, 'Năm khối hộp.', 'Five cuboids.')) // lỗi: đếm cả khối lập phương
    ], 'Hai khối nhỏ trên cùng là khối lập phương nên con không đếm.', 'The two small blocks on top are cubes, so you leave them out.', FIG.gate),
    q('m1-wp-choose-tt1', 'explain', 'm1-word-problems', 1, 'Táo đỏ nhiều hơn táo xanh mấy quả? Con chọn phép tính nào?', 'How many more red apples than green are there? Which calculation finds it?', [
      o('9 trừ 5', '9 minus 5', 'Đúng rồi! Bớt phần bằng nhau thì còn phần nhiều hơn.', 'Right! Take away the matching part and the extra part is left.', pic(row(9, 16, 16, 44, function (x, y) { return apple(x, y, 6, 1); }) + row(5, 16, 16, 80, function (x, y) { return apple(x, y, 6, 0); }) + row(5, 16, 16, 53, function (x, y) { return ln(x, y, x, y + 14, '#64748b', 2); }), 'Táo đỏ xếp hàng trên, táo xanh xếp hàng dưới, nối từng cặp.', 'Red apples in the top row and green apples below, joined in pairs.')),
      o('9 cộng 5', '9 plus 5', 'Phép này gộp hết cả hai đĩa. Bài hỏi gộp hay hỏi hơn mấy quả?', 'That puts both plates together. Does the question ask for them all, or how many more?', pic('<ellipse cx="80" cy="62" rx="70" ry="46" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' + grid(14, 5, 44, 18, 44, 20, function (x, y, i) { return apple(x, y, 6, i < 9); }), 'Táo đỏ và táo xanh gộp chung một đĩa.', 'Red and green apples all on one plate.')) // lỗi: thấy chữ "nhiều hơn" thì cộng
    ], 'Hỏi hơn mấy quả thì lấy số lớn trừ số bé.', 'To find how many more, take the smaller number from the bigger one.', FIG.apples),
    q('m1-wp-choose-tt2', 'explain', 'm1-word-problems', 0, 'Lan có 6 viên bi, bà cho Lan 2 viên. Phép tính nào đúng?', 'Lan has 6 marbles and Grandma gives her 2. Which calculation fits?', [
      o('6 cộng 2', '6 plus 2', 'Đúng rồi! Lan được nhận nên có nhiều hơn lúc đầu.', 'Right! Lan is given some, so she has more than before.', pic(box(12, 26, 136, 70, '#e0f2fe', '#0369a1', 10) + grid(8, 4, 34, 31, 46, 32, function (x, y, i) { return marble(x, y, 11, i > 5); }), 'Bi xanh và bi đỏ cùng trong một hộp.', 'Blue and red marbles in one box.')),
      o('6 trừ 2', '6 minus 2', 'Ai cho, ai nhận? Bi của Lan nhiều lên hay ít đi?', 'Who gives and who gets? Does Lan end up with more or fewer?', pic(box(12, 26, 82, 70, '#e0f2fe', '#0369a1', 10) + grid(4, 2, 36, 34, 46, 32, function (x, y) { return marble(x, y, 11, 0); }) + arr(100, 60, 118, 60) + marble(138, 44, 11, 0) + marble(138, 76, 11, 0), 'Hai viên bi xanh rời khỏi hộp.', 'Two blue marbles leave the box.')) // lỗi: thấy chữ "cho" thì trừ
    ], 'Chữ "cho" chưa đủ. Con xem ai nhận: Lan nhận thêm nên cộng.', 'The word “gives” is not enough. Lan is the one who gets more, so add.', FIG.marbles),
    q('m1-wp-answer-tt1', 'compute', 'm1-word-problems', 0, 'Bể có 17 con cá, 5 con vào hang. Ngoài hang còn mấy con?', 'A tank has 17 fish. 5 go into the cave. How many are outside?', [
      o('12 con cá', '12 fish', 'Đúng rồi! 17 trừ 5 bằng 12.', 'Right! 17 minus 5 is 12.', pic(grid(12, 4, 34, 34, 34, 28, function (x, y) { return fish(x, y, 0.75); }), 'Mười hai con cá.', 'Twelve fish.')),
      o('22 con cá', '22 fish', 'Cá vào hang rồi. Bên ngoài nhiều lên hay ít đi?', 'Some fish went into the cave. Are there more or fewer outside now?', pic(grid(22, 6, 23, 25, 26, 23, function (x, y) { return fish(x, y, 0.55); }), 'Hai mươi hai con cá.', 'Twenty-two fish.')) // lỗi: thấy hai số thì cộng
    ], 'Bớt 5 con: 17 trừ 5 bằng 12. Còn 12 con cá.', 'Take away 5: 17 minus 5 is 12. There are 12 fish left outside.', FIG.fish),
    q('m1-wp-answer-tt2', 'real-world', 'm1-word-problems', 1, '9 bạn, mỗi bạn cần một cốc. Bàn có 6 cốc. Thiếu mấy cái?', '9 children need one cup each. There are 6 cups. How many are missing?', [
      o('3 cái cốc', '3 cups', 'Đúng rồi! 9 trừ 6 bằng 3.', 'Right! 9 minus 6 is 3.', pic(row(3, 38, 42, 62, function (x, y) { return cup(x - 3, y, 1.1); }), 'Ba cái cốc.', 'Three cups.')),
      o('6 cái cốc', '6 cups', 'Đây là số cốc có sẵn. Mấy bạn chưa có cốc?', 'Those are the cups on the table. How many children have none?', pic(grid(6, 3, 38, 42, 40, 42, function (x, y) { return cup(x - 3, y, 1.1); }), 'Sáu cái cốc.', 'Six cups.')) // lỗi: trả lời bằng số đã cho
    ], 'Tìm phần còn thiếu: 9 trừ 6 bằng 3. Thiếu 3 cái cốc.', 'Find the missing part: 9 minus 6 is 3. 3 cups are missing.', FIG.cups)
  ];

  KL.toan1BaiMoi4Drills = [
    { id: 'toan1-bm-khoi', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp', en: 'Maths 1 · Practise cubes and cuboids' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting blocks')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-loi-van', title: { vi: 'Toán 1 · Luyện bài toán có lời văn', en: 'Maths 1 · Practise word problems' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing to add or subtract'), lv('m1-wp-answer', 'Tính và trả lời', 'Working out the answer')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi4Drills };
})(typeof window !== 'undefined' ? window : globalThis);
