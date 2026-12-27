/* Toán 1 trong đời thực, phần 1: 8 kĩ năng m1-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 16 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; số liệu tự đặt, chỉ dùng số 0–10 và điều đã dạy trong lessons/m1-*.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình chính đếm được, chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-ung-dung.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, pn = V.pn, pt = V.pt;
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu, dùng điều đã học vào việc thật.', en: 'Two questions per skill, using it in real life.' };
  function plate(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function side(k, s) { return '<g data-side="' + k + '">' + s + '</g>'; }
  function put(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }
  function num(n) { return pic(tx(80, 82, n, 64), 'Số ' + n + '.', 'The number ' + n + '.'); }

  var FIG = {};
  FIG.farm = fig(230, put([[48, 72], [196, 60], [344, 78], [122, 176], [270, 180]], function (x, y) { return V.rabbit(x, y, 0.95); }) + put([[122, 72], [272, 70], [48, 180], [196, 172]], function (x, y) { return V.chick(x, y, 0.95); }), 'Thỏ và gà con đứng xen nhau trong vườn.', 'Rabbits and chicks mixed together in a garden.');
  FIG.lockers = (function () {
    var s = '', i, x, y;
    for (i = 1; i <= 10; i++) { x = 24 + ((i - 1) % 5) * 72; y = i > 5 ? 110 : 20; s += box(x, y, 64, 80, i === 7 ? '#fef9c3' : '#bfdbfe', V.INK, 6, ' data-locker="' + i + '"') + tx(x + 32, y + 52, i === 7 ? '?' : i, 34); }
    return fig(210, s, 'Hai hàng tủ đánh số lần lượt từ 1 đến 10, một tủ ghi dấu hỏi.', 'Two rows of lockers numbered in order from 1 to 10. One has a question mark.');
  })();
  FIG.floors = (function () {
    var s = '', i, y;
    for (i = 1; i <= 8; i++) { y = 20 + (8 - i) * 25; s += box(120, y, 160, 25, i === 6 ? '#fde68a' : '#e0f2fe', V.INK, 0) + (i <= 6 ? tx(145, y + 21, i, 22, V.INK, 'floor') : ''); }
    return fig(236, s + g(210, 158 - 76, 0.32, V.kid(0, 0, 1, '#fbbf24')) + arr(310, 88, 310, 46) + sw(345, 124, '1 tầng', '1 floor', 22), 'Toà nhà có các tầng, bạn nhỏ đứng ở tầng 6, mũi tên chỉ lên 1 tầng.', 'A building. A child is on floor 6 and an arrow points up one floor.');
  })();
  FIG.lights = (function () {
    var s = '';
    [8, 7, 6, '?'].forEach(function (n, i) { var x = 52 + i * 98; s += box(x - 34, 26, 68, 112, '#334155', V.INK, 12) + dot(x, 58, 20, '#ef4444') + box(x - 24, 88, 48, 40, '#fff', V.INK, 5) + tx(x, 118, n, 30, '#b91c1c', 'count') + (i < 3 ? arr(x + 37, 82, x + 60, 82) : ''); });
    return fig(164, s, 'Đèn đỏ đếm lùi từng số: 8, 7, 6 rồi đến dấu hỏi.', 'A red light counting down: 8, 7, 6, then a question mark.');
  })();
  FIG.caps = fig(200, row(6, 40, 64, 62, function (x, y) { return V.kid(x, y, 1, '#fbbf24'); }) + row(6, 100, 40, 164, function (x, y) { return V.hat(x, y, 0.9); }), 'Hàng trên là các bạn đứng thưa, hàng dưới là mũ xếp sát nhau.', 'Children spread out in the top row and hats close together below.');
  FIG.need = (function () {
    var tray = function (x) { return path('M' + x + ' 116 H' + (x + 176) + ' L' + (x + 158) + ' 178 H' + (x + 18) + ' Z', '#fde68a', '#a16207', 3); };
    return fig(200, tray(14) + tray(210) + side('left', row(3, 60, 42, 62, V.egg) + row(2, 81, 42, 98, V.egg)) + side('right', row(3, 256, 42, 62, V.egg) + row(3, 256, 42, 98, V.egg)), 'Hai rổ trứng, một rổ bên trái, một rổ bên phải.', 'Two baskets of eggs, one on the left and one on the right.');
  })();
  FIG.tug = fig(210, side('gold', row(5, 32, 34, 74, function (x, y) { return V.kid(x, y, 0.9, '#fbbf24'); })) + side('green', row(4, 236, 42, 58, function (x, y) { return V.kid(x, y, 0.9, '#4ade80'); }) + row(3, 257, 42, 152, function (x, y) { return V.kid(x, y, 0.9, '#4ade80'); })) + ln(16, 104, 384, 104, '#92400e', 5) + ln(200, 88, 200, 120, '#dc2626', 5), 'Hai đội kéo co: đội áo vàng bên trái, đội áo xanh bên phải.', 'A tug of war: the yellow team on the left and the green team on the right.');
  FIG.three = fig(210, plate(66, 108, 50, 46) + plate(180, 108, 54, 54) + plate(316, 108, 74, 80) + side('p1', put([[46, 92], [86, 92], [46, 128], [86, 128]], function (x, y) { return V.berry(x, y, 0.85); })) + side('p2', put([[162, 74], [196, 74], [148, 106], [180, 106], [212, 106], [162, 138], [196, 138]], function (x, y) { return V.berry(x, y, 0.75); })) + side('p3', put([[316, 44], [262, 82], [370, 82], [262, 138], [370, 138], [316, 170]], function (x, y) { return V.berry(x, y, 0.85); })) + tx(28, 38, 1, 28) + tx(140, 38, 2, 28) + tx(246, 38, 3, 28), 'Ba đĩa dâu đánh số 1, 2, 3. Đĩa 2 xếp sát, đĩa 3 xếp thưa.', 'Three plates of strawberries numbered 1, 2, 3. Plate 2 is packed close, plate 3 is spread out.');
  FIG.share = fig(200, row(8, 46, 44, 50, function (x, y) { return V.berry(x, y, 1); }) + V.kid(110, 130, 1.2, '#fbbf24') + V.kid(290, 130, 1.2, '#86efac') + arr(170, 82, 140, 104) + arr(230, 82, 260, 104), '8 quả dâu ở trên, hai bạn nhỏ ở dưới, mũi tên chỉ tới từng bạn.', '8 strawberries on top, two children below, an arrow to each child.');
  FIG.domino = fig(170, box(80, 30, 240, 112, '#fff', V.INK, 14) + ln(200, 30, 200, 142, V.INK, 4) + side('open', put([[112, 58], [112, 86], [112, 114], [168, 58], [168, 86], [168, 114]], function (x, y) { return dot(x, y, 9, '#1e293b', V.INK, ' class="obj-pip"'); })) + box(204, 34, 112, 104, '#cbd5e1', V.SOFT, 10) + tx(260, 102, '?', 48), 'Quân đô-mi-nô: nửa trái thấy các chấm, nửa phải bị che.', 'A domino: dots show on the left half, the right half is covered.');
  FIG.plates3 = fig(170, plate(70, 86, 54, 54) + plate(200, 86, 54, 54) + plate(330, 86, 54, 54) + side('p1', put([[50, 86], [90, 86]], function (x, y) { return V.berry(x, y, 1); })) + side('p2', put([[200, 60], [178, 100], [222, 100]], function (x, y) { return V.berry(x, y, 1); })) + side('p3', V.berry(330, 86, 1)), 'Ba đĩa dâu đặt cạnh nhau.', 'Three plates of strawberries side by side.');
  FIG.tent = fig(216, path('M200 14 L388 176 H12 Z', '#fed7aa', '#c2410c', 4) + '<g data-side="in">' + row(5, 96, 52, 138, function (x, y) { return V.kid(x, y, 0.8, '#60a5fa'); }) + '</g>' + sw(200, 72, '8 chỗ', '8 places', 26), 'Cái lều ghi 8 chỗ, trong lều đang có vài bạn.', 'A tent labelled 8 places, with some children inside.');
  FIG.tree = fig(230, box(186, 104, 28, 82, '#a16207', '#713f12', 3) + '<ellipse cx="200" cy="72" rx="134" ry="58" fill="#86efac" stroke="#166534" stroke-width="3"/>' + side('up', put([[110, 72], [156, 48], [200, 84], [246, 48], [290, 72]], function (x, y) { return dot(x, y, 12, '#ef4444', '#7f1d1d', ' class="obj-apple"'); })) + ln(16, 188, 384, 188, '#65a30d', 5) + side('down', put([[84, 204], [124, 204], [304, 204]], function (x, y) { return dot(x, y, 12, '#ef4444', '#7f1d1d', ' class="obj-apple"'); })) + arr(334, 118, 334, 172), 'Cây có táo trên cành, vài quả đã rụng xuống đất.', 'A tree with apples on it and some fallen on the ground.');
  FIG.pond = fig(170, box(16, 74, 368, 80, '#bae6fd', '#0369a1', 24) + row(5, 56, 72, 104, function (x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 16) + '" rx="30" ry="10" fill="#22c55e" stroke="#166534" stroke-width="2.5"/>' + V.frog(x, y, 1); }), 'Một hàng ếch ngồi trên lá sen dưới ao.', 'A row of frogs sitting on lily pads in a pond.');
  FIG.more = fig(190, sw(110, 38, 'Lúc đầu', 'At first', 24) + sw(290, 38, 'Bây giờ', 'Now', 24) + side('before', put([[68, 76], [110, 76], [152, 76], [68, 118], [110, 118], [152, 118]], function (x, y) { return V.sweet(x, y); })) + arr(182, 98, 216, 98) + box(236, 60, 108, 84, '#fef9c3', V.INK, 10) + tx(290, 116, 9, 44), 'Lúc đầu có một nhóm kẹo, bây giờ có 9 cái.', 'A group of sweets at first, and 9 sweets now.');
  FIG.gave = (function () {
    var pen = function (x, y) { return g(x, y, 1, box(-6, -26, 12, 44, '#fbbf24', '#92400e', 1) + path('M-6 18 L0 32 L6 18 Z', '#fde68a', '#92400e', 2), 'pencil'); };
    return fig(190, sw(80, 38, 'Lúc đầu', 'At first', 24) + sw(290, 38, 'Còn lại', 'Left', 24) + box(30, 62, 100, 84, '#fef9c3', V.INK, 10) + tx(80, 118, 10, 44) + arr(142, 104, 182, 104) + side('left', row(6, 212, 32, 104, pen)), 'Lúc đầu có 10 bút chì, bên phải là số bút còn lại.', '10 pencils at first. The pencils left are on the right.');
  })();

  var COUNT = [
    q('m1-n10-count-tt1', 'real-world', 'm1-numbers-10', 0, 'Trong vườn có mấy con thỏ?', 'How many rabbits are in the garden?', [
      o('5 con', '5 rabbits', 'Đúng rồi! Con chỉ đếm thỏ, không đếm gà.', 'Right! Count only the rabbits, not the chicks.', pn(5)),
      o('9 con', '9 rabbits', 'Số này tính cả gà con. Con chỉ đếm các bạn tai dài nhé.', 'This counts the chicks too. Count only the ones with long ears.', pn(9)) // lỗi: đếm gộp cả gà
    ], 'Hỏi con nào thì chỉ đếm con đó.', 'Count only the animal the question asks about.', FIG.farm),
    q('m1-n10-count-tt2', 'real-world', 'm1-numbers-10', 1, 'Tủ đánh số lần lượt. Tủ có dấu hỏi là số mấy?', 'The lockers are numbered in order. Which number is missing?', [
      o('Số 7', 'Number 7', 'Đúng rồi! Đếm tới 6 rồi đọc số liền sau.', 'Right! Count to 6, then say the next number.', pn(7)),
      o('Số 9', 'Number 9', 'Số này đã ghi ở tủ khác rồi. Con đếm lần lượt từ tủ số 1 nhé.', 'Another locker has this number. Count in order from locker 1.', pn(9)) // lỗi: đếm nhảy số
    ], 'Các số đi theo thứ tự: 5, 6, 7, 8.', 'The numbers go in order: 5, 6, 7, 8.', FIG.lockers),
    q('m1-n10-apply-tt1', 'real-world', 'm1-numbers-10', 0, 'Con ở tầng 6, đi lên 1 tầng. Con tới tầng mấy?', 'You are on floor 6 and go up 1 floor. Where are you now?', [
      o('Tầng 7', 'Floor 7', 'Đúng rồi! Lên 1 tầng là tới số liền sau.', 'Right! Up one floor is the next number.', pn(7)),
      o('Tầng 5', 'Floor 5', 'Đây là đi xuống. Con nhìn mũi tên chỉ lên hay chỉ xuống nhé.', 'That is going down. Which way does the arrow point?', pn(5)) // lỗi: lẫn lên với xuống
    ], 'Đi lên 1 tầng thì thêm 1.', 'Going up one floor means one more.', FIG.floors),
    q('m1-n10-apply-tt2', 'real-world', 'm1-numbers-10', 1, 'Đèn đỏ đếm lùi: 8, 7, 6. Tiếp theo là số mấy?', 'The red light counts down: 8, 7, 6. What comes next?', [
      o('Số 5', 'Number 5', 'Đúng rồi! Đếm lùi thì mỗi lần bớt 1.', 'Right! Counting down takes away 1 each time.', pn(5)),
      o('Số 7', 'Number 7', 'Số này vừa hiện rồi. Đếm lùi thì các số to dần hay bé dần?', 'This one has just been shown. Counting down, do numbers get bigger or smaller?', pn(7)) // lỗi: đếm tiến
    ], 'Đếm lùi từng số: 8, 7, 6, 5.', 'Count down one at a time: 8, 7, 6, 5.', FIG.lights),
    q('m1-cm-pair-tt1', 'real-world', 'm1-compare', 1, 'Mỗi bạn một mũ. Số bạn và số mũ thế nào?', 'One hat each. How do the children and hats compare?', [
      o('Bằng nhau', 'The same', 'Đúng rồi! Nối từng cặp thì không thừa bên nào.', 'Right! Pair them up and nothing is left over.', pt('=', 64, 'Dấu bằng.', 'An equals sign.')),
      o('Thiếu mũ', 'Too few', 'Hàng mũ ngắn vì xếp sát. Con nối mỗi bạn với một mũ nhé.', 'The hats look fewer because they are close together. Pair each child with a hat.', pic(V.hat(72, 66, 2.2), 'Một cái mũ.', 'A hat.')) // lỗi: nhìn hàng ngắn tưởng ít
    ], 'Có 6 bạn và 6 mũ, vừa đủ mỗi bạn một cái.', '6 children and 6 hats: just enough for one each.', FIG.caps),
    q('m1-cm-pair-tt2', 'real-world', 'm1-compare', 1, 'Làm bánh cần nhiều hơn 5 quả trứng. Con lấy rổ nào?', 'A cake needs more than 5 eggs. Which basket do you take?', [
      o('Rổ phải', 'Right one', 'Đúng rồi! Rổ này có 6 quả, 6 lớn hơn 5.', 'Right! It has 6 eggs, and 6 is more than 5.', V.baskets(1)),
      o('Rổ trái', 'Left one', 'Rổ này có đúng 5 quả. Cần nhiều hơn 5, con đếm rổ kia nhé.', 'This has exactly 5. We need more than 5, so count the other one.', V.baskets(0)) // lỗi: tưởng bằng 5 là đủ
    ], 'Nhiều hơn 5 thì phải có từ 6 trở lên.', 'More than 5 means 6 or above.', FIG.need),
    q('m1-cm-apply-tt1', 'real-world', 'm1-compare', 0, 'Thêm mấy bạn áo vàng thì hai đội bằng nhau?', 'How many more in yellow make the two teams equal?', [
      o('2 bạn', '2 more', 'Đúng rồi! 5 thêm 2 thì được 7.', 'Right! 5 and 2 more make 7.', pn(2)),
      o('7 bạn', '7 more', 'Đây là cả đội áo xanh. Con ghép từng cặp, xem áo xanh thừa mấy bạn nhé.', 'That is the whole green team. Pair them up. How many in green are left over?', pn(7)) // lỗi: lấy số của đội kia
    ], 'Áo vàng 5 bạn, áo xanh 7 bạn. 7 hơn 5 là 2.', '5 in yellow and 7 in green. 7 is 2 more than 5.', FIG.tug),
    q('m1-cm-apply-tt2', 'real-world', 'm1-compare', 0, 'Đĩa nào có nhiều dâu nhất?', 'Which plate has the most strawberries?', [
      o('Đĩa 2', 'Plate 2', 'Đúng rồi! Đếm từng đĩa thì đĩa này nhiều nhất.', 'Right! Count each plate, and this one has the most.', num(2)),
      o('Đĩa 3', 'Plate 3', 'Đĩa này to và xếp thưa. Con đếm số quả ở từng đĩa nhé.', 'This plate is big and spread out. Count the fruit on each plate.', num(3)) // lỗi: nhìn đĩa to
    ], 'Ba đĩa có 4, 7 và 6 quả. 7 lớn nhất.', 'The plates have 4, 7 and 6. 7 is the greatest.', FIG.three)
  ];

  var OPS = [
    q('m1-pw-split-tt1', 'real-world', 'm1-part-whole', 1, 'Có 8 quả dâu, chia hai bạn bằng nhau. Cách nào đúng?', '8 strawberries, shared equally by two children. Which is right?', [
      o('4 và 4', '4 and 4', 'Đúng rồi! Hai phần bằng nhau, gộp lại đủ 8.', 'Right! Equal parts that make 8 together.', pt('4 và 4', 36, '4 và 4', '4 and 4')),
      o('5 và 3', '5 and 3', 'Gộp lại đủ 8, nhưng một bạn được nhiều hơn. Con chia lại nhé.', 'They make 8, but one child gets more. Try sharing again.', pt('5 và 3', 36, '5 và 3', '5 and 3')) // lỗi: đủ tổng nhưng không bằng nhau
    ], '8 có nhiều cách tách. Bằng nhau là 4 và 4.', '8 splits in many ways. The equal way is 4 and 4.', FIG.share),
    q('m1-pw-split-tt2', 'real-world', 'm1-part-whole', 0, 'Quân đô-mi-nô có 9 chấm. Nửa bị che có mấy chấm?', 'This domino has 9 dots. How many are on the covered half?', [
      o('3 chấm', '3 dots', 'Đúng rồi! 6 chấm và 3 chấm gộp lại là 9.', 'Right! 6 dots and 3 dots make 9.', pn(3)),
      o('6 chấm', '6 dots', 'Đây là nửa con nhìn thấy. Con đếm tiếp từ đó tới 9 nhé.', 'That is the half you can see. Count on from there to 9.', pn(6)) // lỗi: lấy phần nhìn thấy
    ], '9 gồm 6 và 3.', '9 is 6 and 3.', FIG.domino),
    q('m1-pw-apply-tt1', 'real-world', 'm1-part-whole', 0, 'Gộp dâu ở cả ba đĩa. Có mấy quả?', 'Put all three plates together. How many strawberries?', [
      o('6 quả', '6 berries', 'Đúng rồi! 2 và 3 là 5, thêm 1 nữa là 6.', 'Right! 2 and 3 make 5, and 1 more makes 6.', pn(6)),
      o('5 quả', '5 berries', 'Số này mới gộp hai đĩa. Con xem còn sót đĩa nào nhé.', 'This joins only two plates. Which plate is left out?', pn(5)) // lỗi: gộp sót một đĩa
    ], 'Gộp hai đĩa trước, rồi gộp thêm đĩa thứ ba.', 'Join two plates first, then add the third.', FIG.plates3),
    q('m1-pw-apply-tt2', 'real-world', 'm1-part-whole', 1, 'Lều có 8 chỗ ngủ. Còn mấy chỗ trống?', 'The tent sleeps 8. How many places are free?', [
      o('3 chỗ', '3 places', 'Đúng rồi! 5 bạn và 3 chỗ trống gộp lại là 8.', 'Right! 5 children and 3 free places make 8.', pn(3)),
      o('5 chỗ', '5 places', 'Đây là số bạn đang ở trong lều. Con đếm tiếp cho tới 8 nhé.', 'That is how many are inside now. Count on to 8.', pn(5)) // lỗi: lấy phần đã có
    ], '8 gồm 5 và 3. Đã có 5 bạn nên còn 3 chỗ.', '8 is 5 and 3. With 5 inside, 3 places are free.', FIG.tent),
    q('m1-as-ops-tt1', 'real-world', 'm1-add-sub-10', 1, 'Cây có 8 quả táo, rụng 3 quả. Chọn phép tính nào?', 'A tree has 8 apples and 3 fall. Which sum fits?', [
      o('8 − 3', '8 − 3', 'Đúng rồi! Rụng là bớt đi, làm phép trừ.', 'Right! Falling off means fewer, so we subtract.', pt('8 − 3', 42)),
      o('8 + 3', '8 + 3', 'Dấu cộng là thêm vào. Con xem táo trên cây nhiều lên hay ít đi nhé.', 'Plus means more. Are there more or fewer apples on the tree?', pt('8 + 3', 42)) // lỗi: nhầm bớt với thêm
    ], 'Trên cây còn 5 quả: 8 − 3 = 5.', '5 are left on the tree: 8 − 3 = 5.', FIG.tree),
    q('m1-as-ops-tt2', 'real-world', 'm1-add-sub-10', 0, 'Không con ếch nào nhảy đi. 5 − 0 bằng mấy?', 'No frogs jump away. What is 5 − 0?', [
      o('Bằng 5', 'It is 5', 'Đúng rồi! Không bớt con nào thì số ếch giữ nguyên.', 'Right! Take none away and the number stays the same.', pn(5)),
      o('Bằng 0', 'It is 0', 'Số này là không còn con nào. Con đếm xem ếch còn trên lá không nhé.', 'That means none are left. Are there still frogs on the pads?', pn(0)) // lỗi: thấy 0 thì ghi 0
    ], 'Bớt 0 là không bớt gì cả.', 'Taking away 0 takes away nothing.', FIG.pond),
    q('m1-as-apply-tt1', 'real-world', 'm1-add-sub-10', 0, 'Có 6 kẹo, mẹ cho thêm thành 9. Mẹ cho mấy cái?', 'You had 6 sweets. Mum gave more and now you have 9. How many did she give?', [
      o('3 cái', '3 sweets', 'Đúng rồi! Đếm tiếp từ 6: 7, 8, 9 là 3 cái.', 'Right! Count on from 6: 7, 8, 9. That is 3.', pn(3)),
      o('9 cái', '9 sweets', 'Đây là tất cả kẹo bây giờ. Lúc đầu con có sẵn mấy cái nhỉ?', 'That is all the sweets now. How many did you have at first?', pn(9)) // lỗi: lấy số cuối cùng
    ], '6 thêm 3 được 9: 6 + 3 = 9.', '6 and 3 more make 9: 6 + 3 = 9.', FIG.more),
    q('m1-as-apply-tt2', 'real-world', 'm1-add-sub-10', 1, 'Có 10 bút chì, cho bạn rồi còn 6. Cho mấy bút?', '10 pencils. You give some away and 6 are left. How many did you give?', [
      o('4 bút', '4 pencils', 'Đúng rồi! 6 và 4 gộp lại là 10.', 'Right! 6 and 4 make 10.', pn(4)),
      o('6 bút', '6 pencils', 'Đây là số bút còn lại. Con đếm tiếp từ 6 cho tới 10 nhé.', 'Those are the pencils left. Count on from 6 to 10.', pn(6)) // lỗi: lấy số còn lại
    ], '10 bớt 4 còn 6: 10 − 4 = 6.', '10 take away 4 leaves 6: 10 − 4 = 6.', FIG.gave)
  ];

  KL.toan1UngDung1Drills = [
    { id: 'toan1-ud-dem-so-sanh', title: { vi: 'Toán 1 · Đếm và so sánh trong đời thực', en: 'Maths 1 · Counting and comparing in real life' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm và số 0', 'Counting and zero'), lv('m1-n10-apply', 'Đếm thêm 1, đếm lùi 1', 'One more, one less'), lv('m1-cm-pair', 'Nối cặp và so sánh', 'Pairing and comparing'), lv('m1-cm-apply', 'So sánh các nhóm', 'Comparing groups')],
      questions: COUNT },
    { id: 'toan1-ud-tach-gop-cong-tru', title: { vi: 'Toán 1 · Tách, gộp, cộng, trừ trong đời thực', en: 'Maths 1 · Parts, adding and taking away in real life' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách một số', 'Splitting a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things'), lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Tìm phần thêm, phần bớt', 'How many more, how many gone')],
      questions: OPS }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1UngDung1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
