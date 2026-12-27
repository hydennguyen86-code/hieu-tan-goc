/* Toán 1 trong đời thực, phần 2: 8 kĩ năng m1-*, mỗi kĩ năng 2 câu (-tt3, -tt4), 16 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; số liệu tự đặt, chỉ dùng số 0–10 và điều đã dạy trong lessons/m1-*.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình chính đếm được, chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-ket-hop.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, pn = V.pn, pt = V.pt, INK = V.INK;
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu mới, dùng điều đã học vào việc thật.', en: 'Two new questions per skill, using it in real life.' };
  function side(k, s) { return '<g data-side="' + k + '">' + s + '</g>'; }
  function put(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }
  function apple(x, y) { return g(x, y, 1, path('M0 -13 Q3 -22 9 -22', 'none', '#166534', 3.5) + dot(0, 0, 14, '#ef4444', '#7f1d1d'), 'apple'); }
  function candle(x, y, lit) { return g(x, y, 1, box(-7, -20, 14, 48, '#93c5fd', '#1e3a8a', 2) + path('M0 -20 V-27', 'none', INK, 2.5) + (lit ? path('M0 -48 Q12 -34 0 -27 Q-12 -34 0 -48 Z', '#f59e0b', '#b45309', 2) : ''), lit ? 'lit' : 'out'); }
  function chair(x, y) { return g(x, y, 1, path('M-10 -24 V20 M-10 0 H12 V20', 'none', '#92400e', 5), 'chair'); }
  function balloon(x, y) { return g(x, y, 1, path('M0 16 Q5 26 0 38', 'none', '#64748b', 2) + '<ellipse cx="0" cy="0" rx="13" ry="16" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/>', 'balloon'); }
  function ball(x, y) { return dot(x, y, 12, '#60a5fa', '#1e3a8a', ' class="obj-ball"') + path('M' + (x - 11) + ' ' + y + ' H' + (x + 11), 'none', '#1e3a8a', 2); }
  function bear(x, y) { return g(x, y, 1, dot(-13, -14, 7, '#d6a26a', '#78350f') + dot(13, -14, 7, '#d6a26a', '#78350f') + dot(0, 0, 19, '#d6a26a', '#78350f') + '<circle cx="-7" cy="-3" r="2.4" fill="' + INK + '"/><circle cx="7" cy="-3" r="2.4" fill="' + INK + '"/>' + path('M-5 8 Q0 12 5 8', 'none', INK, 2.5), 'bear'); }
  function spoon(x, y) { return g(x, y, 1, '<ellipse cx="0" cy="-14" rx="7" ry="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' + path('M0 -4 V22', 'none', '#475569', 4), 'spoon'); }
  function bowl(x, y) { return g(x, y, 1, path('M-17 -6 H17 Q14 14 0 14 Q-14 14 -17 -6 Z', '#fde68a', '#92400e', 2.5), 'bowl'); }
  function basket(x, w) { return path('M' + x + ' 104 H' + (x + w) + ' L' + (x + w - 16) + ' 164 H' + (x + 16) + ' Z', '#fde68a', '#a16207', 3); }
  function bag(x, y, open) { return path('M' + (x - 42) + ' ' + (y - 34) + ' H' + (x + 42) + ' L' + (x + 52) + ' ' + (y + 48) + ' H' + (x - 52) + ' Z', open ? '#fff' : '#fca5a5', '#7f1d1d', 3); }
  function plate(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }

  var FIG = {};
  FIG.tray = (function () {
    var s = '', i, x, y, has = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0];
    for (i = 0; i < 10; i++) { x = 50 + (i % 5) * 60; y = i > 4 ? 98 : 38; s += box(x, y, 60, 60, '#fff', INK, 0, ' data-part="cell"') + (has[i] ? V.egg(x + 30, y + 30) : ''); }
    return fig(196, s, 'Khay trứng 10 ô, xếp hai hàng. Có ô có trứng, có ô trống.', 'An egg tray with 10 spaces in two rows. Some hold eggs and some are empty.');
  })();
  FIG.spread = fig(196, side('before', row(7, 116, 28, 52, apple)) + arr(200, 76, 200, 104) + side('after', row(7, 38, 54, 148, apple)), 'Hàng trên táo xếp sát nhau. Hàng dưới là chính các quả táo đó, xếp thưa ra.', 'Apples close together on top. Below, the same apples spread out.');
  FIG.cake = (function () {
    var s = '', i;
    for (i = 0; i < 8; i++) s += candle(74 + i * 36, 74, i !== 2);
    return fig(196, s + box(48, 102, 304, 66, '#fbcfe8', '#9d174d', 12) + path('M48 126 Q86 146 124 126 T200 126 T276 126 T352 126', 'none', '#9d174d', 3), 'Bánh sinh nhật có một hàng nến, một cây đã tắt.', 'A birthday cake with a row of candles. One is out.');
  })();
  FIG.skip = (function () {
    var s = '';
    [5, 6, 8, 9].forEach(function (n, i) { var x = 92 + i * 82; s += dot(x, 84, 32, '#fef9c3', INK) + tx(x, 97, n, 38, INK, 'said') + (i < 3 ? arr(x + 34, 84, x + 48, 84) : ''); });
    return fig(160, V.kid(34, 90, 1.1, '#86efac') + s, 'Nam đếm lần lượt: 5, 6, 8, 9.', 'Nam counts in order: 5, 6, 8, 9.');
  })();
  FIG.chairs = fig(196, row(6, 40, 64, 58, function (x, y) { return V.kid(x, y, 1, '#fbbf24'); }) + row(7, 60, 38, 158, chair), 'Hàng trên là các bạn đứng thưa. Hàng dưới là ghế xếp sát nhau.', 'Children spread out in the top row. Chairs close together below.');
  FIG.toys = fig(196, row(8, 32, 32, 58, ball) + row(6, 40, 62, 138, bear), 'Hàng trên là bóng nhỏ xếp sát. Hàng dưới là gấu to xếp thưa.', 'Small balls close together on top. Big bears spread out below.');
  FIG.move = fig(196, basket(16, 156) + basket(228, 156) + side('left', row(3, 62, 32, 90, apple) + row(3, 62, 32, 122, apple)) + side('right', row(2, 290, 32, 90, apple) + row(2, 290, 32, 122, apple)) + path('M94 58 Q200 -2 298 56', 'none', V.SOFT, 5) + arr(290, 50, 306, 62) + sw(94, 188, 'Rổ 1', 'Basket 1', 24) + sw(306, 188, 'Rổ 2', 'Basket 2', 24), 'Hai rổ táo. Mũi tên chỉ chuyển từ Rổ 1 sang Rổ 2.', 'Two baskets of apples. An arrow goes from Basket 1 to Basket 2.');
  FIG.groups = (function () {
    var b = function (x, k) { return box(x, 20, 116, 122, '#dcfce7', '#166534', 12) + sw(x + 58, 174, 'Nhóm ' + k, 'Group ' + k, 24); };
    return fig(192, b(16, 1) + b(142, 2) + b(268, 3) + side('g1', put([[44, 50], [74, 82], [104, 50], [44, 116], [104, 116]], function (x, y) { return V.frog(x, y, 0.85); })) + side('g2', put([[170, 54], [230, 54], [200, 112]], function (x, y) { return V.frog(x, y, 1.15); })) + side('g3', put([[292, 46], [326, 46], [360, 46], [326, 80], [292, 114], [326, 114], [360, 114]], function (x, y) { return V.frog(x, y, 0.8); })), 'Ba nhóm ếch, mỗi nhóm một ô.', 'Three groups of frogs, one in each box.');
  })();
  FIG.beads = (function () {
    var s = '', y, r, i;
    [6, 5, 4].forEach(function (n, k) { y = 40 + k * 54; for (i = 0; i < (k < 2 ? 7 : 4); i++) s += side('r' + (k + 1), V.bead(50 + i * 36, y, i, n)); });
    return fig(196, s + box(178, 126, 104, 44, '#e2e8f0', INK, 10) + tx(230, 158, '?', 30) + tx(346, 49, '6 + 1', 26) + tx(346, 103, '5 + 2', 26) + tx(346, 157, '4 + ?', 26), 'Ba dây 7 hạt. Dây một: 6 đỏ, 1 xanh. Dây hai: 5 đỏ, 2 xanh. Dây ba: 4 đỏ, phần còn lại bị che.', 'Three strings of 7 beads. First: 6 red and 1 blue. Second: 5 red and 2 blue. Third: 4 red and the rest covered.');
  })();
  FIG.bags = fig(206, tx(200, 48, 6, 44) + apple(236, 34) + arr(176, 58, 126, 84) + arr(224, 58, 274, 84) + bag(100, 130, true) + bag(300, 130, false) + tx(100, 148, 0, 40) + tx(300, 148, '?', 40), 'Có 6 quả táo chia vào hai túi. Túi trái có 0 quả, túi phải ghi dấu hỏi.', '6 apples go into two bags. The left bag has 0 and the right bag has a question mark.');
  FIG.boxed = fig(196, box(20, 54, 120, 92, '#fca5a5', '#7f1d1d', 8) + path('M20 76 H140', 'none', '#7f1d1d', 3) + tx(80, 128, '?', 44) + arr(148, 100, 176, 100) + plate(232, 100, 44, 40) + plate(336, 100, 44, 40) + side('p1', row(2, 217, 30, 100, V.sweet)) + side('p2', row(2, 321, 30, 100, V.sweet)), 'Một hộp đậy kín và hai đĩa có kẹo lấy từ hộp ra.', 'A closed box and two plates with sweets taken from it.');
  FIG.pour = (function () {
    var s = '', i;
    for (i = 0; i < 10; i++) s += box(80 + (i % 5) * 48, i > 4 ? 160 : 116, 48, 44, '#fff', INK, 0, ' data-part="cell"');
    return fig(218, side('a', row(6, 32, 28, 48, V.egg)) + side('b', row(4, 266, 32, 48, V.egg)) + box(10, 22, 184, 52, 'none', '#a16207', 12) + box(244, 22, 140, 52, 'none', '#a16207', 12) + arr(100, 80, 130, 106) + arr(312, 80, 282, 106) + s, 'Hai nhóm trứng ở trên, một khay trống 10 ô ở dưới.', 'Two groups of eggs above an empty tray with 10 spaces.');
  })();
  FIG.hop = (function () {
    var s = ln(20, 118, 380, 118, INK, 4), i, x;
    for (i = 0; i <= 10; i++) { x = 25 + i * 35; s += ln(x, 110, x, 126, INK, 3) + tx(x, 154, i, 24, INK, 'tick'); }
    for (i = 4; i < 7; i++) { x = 25 + i * 35; s += path('M' + x + ' 104 Q' + (x + 17) + ' 58 ' + (x + 35) + ' 104', 'none', '#16a34a', 4, ' data-part="hop"'); }
    return fig(170, s + V.frog(165, 88, 1), 'Tia số từ 0 đến 10. Ếch ở số 4 và nhảy tới 3 bước.', 'A number line from 0 to 10. The frog is at 4 and hops forward 3.');
  })();
  FIG.join = fig(170, side('a', row(5, 28, 38, 70, function (x, y) { return V.frog(x, y, 0.95); })) + side('b', row(3, 268, 42, 70, function (x, y) { return V.frog(x, y, 0.95); })) + arr(250, 112, 214, 112) + tx(200, 154, '5 + 3 = ?', 30), 'Một nhóm 5 con ếch và 3 con nữa nhảy tới.', '5 frogs, and 3 more hop over.');
  FIG.fly = fig(206, sw(100, 36, 'Lúc đầu', 'At first', 24) + sw(300, 36, 'Bây giờ', 'Now', 24) + side('before', row(4, 46, 36, 76, balloon) + row(3, 64, 36, 150, balloon)) + arr(186, 110, 216, 110) + side('now', row(3, 264, 36, 110, balloon)), 'Lúc đầu có một chùm bóng bay, bây giờ còn ít hơn.', 'A bunch of balloons at first. Fewer balloons now.');
  FIG.spoons = fig(170, row(8, 32, 48, 52, bowl) + row(5, 32, 48, 118, spoon), 'Hàng trên là 8 cái bát. Hàng dưới là 5 cái thìa.', '8 bowls in the top row. 5 spoons below.');

  var COUNT = [
    q('m1-n10-count-tt3', 'real-world', 'm1-numbers-10', 1, 'Khay còn mấy ô trống?', 'How many spaces in the tray are empty?', [
      o('3 ô', '3 spaces', 'Đúng rồi! Con đếm đúng các ô chưa có trứng.', 'Right! You counted the spaces with no egg.', pn(3)),
      o('7 ô', '7 spaces', 'Đây là các ô có trứng. Con đếm ô chưa có gì nhé.', 'These are the spaces with eggs. Count the ones with nothing in them.', pn(7)) // lỗi: đếm ô có trứng
    ], 'Khay 10 ô, đã có 7 quả trứng nên trống 3 ô.', 'The tray has 10 spaces and 7 eggs, so 3 are empty.', FIG.tray),
    q('m1-n10-count-tt4', 'what-if', 'm1-numbers-10', 0, 'Xếp táo thưa ra, không thêm bớt. Số táo thế nào?', 'Spread the apples out. Add none, take none. What happens to the number?', [
      o('Vẫn 7 quả', 'Still 7', 'Đúng rồi! Xếp lại chỗ thì số táo không đổi.', 'Right! Moving them does not change how many.', pn(7)),
      o('Có 8 quả', 'Now 8', 'Hàng dài hơn nhưng có thêm quả nào không? Con đếm từng quả nhé.', 'The row is longer, but were any added? Count them one by one.', pn(8)) // lỗi: hàng dài hơn tưởng nhiều hơn
    ], 'Hàng dài ra vì xếp thưa, không phải vì có thêm táo.', 'The row is longer because of the gaps, not because of more apples.', FIG.spread),
    q('m1-n10-apply-tt3', 'real-world', 'm1-numbers-10', 1, 'Bánh cắm 8 cây nến, 1 cây tắt. Mấy cây còn cháy?', 'A cake has 8 candles and 1 goes out. How many are still lit?', [
      o('7 cây', '7 candles', 'Đúng rồi! 8 bớt 1 là số liền trước.', 'Right! One less than 8 is the number just before it.', pn(7)),
      o('8 cây', '8 candles', 'Đây là tất cả cây nến. Con chỉ đếm cây có lửa nhé.', 'That is every candle. Count only the ones with a flame.', pn(8)) // lỗi: đếm cả cây đã tắt
    ], '8 bớt 1 còn 7.', '1 less than 8 is 7.', FIG.cake),
    q('m1-n10-apply-tt4', 'find-error', 'm1-numbers-10', 0, 'Nam đếm: 5, 6, 8, 9. Nam quên số nào?', 'Nam counts: 5, 6, 8, 9. Which number did Nam miss?', [
      o('Số 7', 'Number 7', 'Đúng rồi! Sau số 6 là số này.', 'Right! This one comes after 6.', pn(7)),
      o('Số 10', 'Number 10', 'Số này đứng sau 9, Nam chưa đếm tới. Con đếm lại từ 5 nhé.', 'This comes after 9. Nam has not got there yet. Count again from 5.', pn(10)) // lỗi: đọc số tiếp theo
    ], 'Đếm đủ là 5, 6, 7, 8, 9.', 'The full count is 5, 6, 7, 8, 9.', FIG.skip),
    q('m1-cm-pair-tt3', 'real-world', 'm1-compare', 0, 'Mỗi bạn ngồi một ghế. Có đủ ghế không?', 'One chair for each child. Are there enough chairs?', [
      o('Đủ, còn thừa', 'Yes, with a spare', 'Đúng rồi! Ghép từng cặp thì thừa ra một ghế.', 'Right! Pair them up and one chair is left over.', V.TICK),
      o('Không đủ ghế', 'No, not enough', 'Hàng ghế ngắn vì xếp sát. Con ghép mỗi bạn với một ghế nhé.', 'The chairs are just close together. Pair each child with a chair.', V.CROSS) // lỗi: nhìn hàng ngắn tưởng ít
    ], 'Có 6 bạn và 7 ghế. 7 lớn hơn 6.', '6 children and 7 chairs. 7 is more than 6.', FIG.chairs),
    q('m1-cm-pair-tt4', 'explain', 'm1-compare', 1, 'Bóng hay gấu nhiều hơn?', 'Are there more balls or more bears?', [
      o('Bóng', 'Balls', 'Đúng rồi! Có 8 quả bóng mà chỉ có 6 con gấu.', 'Right! There are 8 balls but only 6 bears.', pic(g(80, 60, 2.4, ball(0, 0)), 'Một quả bóng.', 'A ball.')),
      o('Gấu', 'Bears', 'Gấu to nên hàng dài. To hơn có phải là nhiều hơn không? Con đếm nhé.', 'Bears are big, so the row is long. Does bigger mean more? Count them.', pic(g(80, 62, 1.7, bear(0, 0)), 'Một con gấu.', 'A bear.')) // lỗi: vật to, hàng dài tưởng nhiều
    ], '8 lớn hơn 6. So số lượng thì đếm, không nhìn to nhỏ.', '8 is more than 6. To compare how many, count. Size does not matter.', FIG.toys),
    q('m1-cm-apply-tt3', 'what-if', 'm1-compare', 1, 'Chuyển 1 quả từ Rổ 1 sang Rổ 2. Hai rổ thế nào?', 'Move 1 apple from Basket 1 to Basket 2. How do they compare?', [
      o('Bằng nhau', 'The same', 'Đúng rồi! Lúc này rổ nào cũng có 5 quả.', 'Right! Now each basket has 5.', pt('=', 64, 'Dấu bằng.', 'An equals sign.')),
      o('Rổ 1 hơn', '1 has more', 'Lúc đầu thì đúng thế. Con đếm lại sau khi đã chuyển nhé.', 'That was true at first. Count again after the move.', pt('1', 64, 'Số 1.', 'The number 1.')) // lỗi: so lúc chưa chuyển
    ], 'Rổ 1: 6 bớt 1 còn 5. Rổ 2: 4 thêm 1 được 5.', 'Basket 1: 6 less 1 is 5. Basket 2: 4 and 1 more is 5.', FIG.move),
    q('m1-cm-apply-tt4', 'real-world', 'm1-compare', 0, 'Xếp từ ít đến nhiều. Nhóm nào đứng đầu?', 'Order the groups from fewest to most. Which comes first?', [
      o('Nhóm 2', 'Group 2', 'Đúng rồi! Nhóm này ít ếch nhất nên đứng đầu.', 'Right! This group has the fewest, so it goes first.', pt('2', 64, 'Số 2.', 'The number 2.')),
      o('Nhóm 3', 'Group 3', 'Nhóm này nhiều nhất. Đứng đầu là nhóm ít nhất hay nhiều nhất nhỉ?', 'This has the most. Does the fewest or the most go first?', pt('3', 64, 'Số 3.', 'The number 3.')) // lỗi: xếp từ nhiều đến ít
    ], 'Các nhóm có 5, 3 và 7 con. Xếp lại: 3, 5, 7.', 'The groups have 5, 3 and 7. In order: 3, 5, 7.', FIG.groups)
  ];

  var OPS = [
    q('m1-pw-split-tt3', 'explain', 'm1-part-whole', 0, 'Dây nào cũng có 7 hạt. Dây cuối che mấy hạt?', 'Every string has 7 beads. How many are covered on the last one?', [
      o('3 hạt', '3 beads', 'Đúng rồi! 4 đỏ và 3 xanh gộp lại là 7.', 'Right! 4 red and 3 blue make 7.', pn(3)),
      o('2 hạt', '2 beads', '4 và 2 mới được 6. Con đếm lại xem đã đủ 7 chưa.', '4 and 2 make only 6. Count again. Is that 7 yet?', pn(2)) // lỗi: chép lại dây ở trên
    ], 'Bớt 1 hạt đỏ thì thêm 1 hạt xanh: 7 gồm 4 và 3.', 'One red fewer means one blue more: 7 is 4 and 3.', FIG.beads),
    q('m1-pw-split-tt4', 'what-if', 'm1-part-whole', 1, 'Chia 6 quả táo vào hai túi. Túi trái có 0. Túi phải mấy quả?', '6 apples go into two bags. The left bag has 0. How many are in the right one?', [
      o('6 quả', '6 apples', 'Đúng rồi! 6 gồm 0 và 6.', 'Right! 6 is 0 and 6.', pn(6)),
      o('0 quả', '0 apples', 'Nếu cả hai túi đều trống thì táo ở đâu nhỉ?', 'If both bags are empty, where are the apples?', pn(0)) // lỗi: thấy 0 thì ghi 0
    ], 'Túi trái không có quả nào, nên táo ở hết túi phải.', 'The left bag has none, so all the apples are in the right one.', FIG.bags),
    q('m1-pw-apply-tt3', 'real-world', 'm1-part-whole', 0, 'Hộp có 9 cái kẹo, đã lấy ra hai đĩa. Hộp còn mấy cái?', 'A box had 9 sweets. Some went onto two plates. How many are left in the box?', [
      o('5 cái', '5 sweets', 'Đúng rồi! Lấy ra 4 cái, 9 gồm 4 và 5.', 'Right! 4 were taken out, and 9 is 4 and 5.', pn(5)),
      o('4 cái', '4 sweets', 'Đây là kẹo ở hai đĩa. Con đếm tiếp từ đó tới 9 nhé.', 'Those are on the plates. Count on from there to 9.', pn(4)) // lỗi: lấy phần nhìn thấy
    ], 'Hai đĩa có 2 và 2, là 4 cái. Trong hộp còn 5 cái.', 'The plates have 2 and 2, which is 4. The box has 5 left.', FIG.boxed),
    q('m1-pw-apply-tt4', 'real-world', 'm1-part-whole', 1, 'Xếp hết trứng vào khay 10 ô. Khay thế nào?', 'Put all the eggs in the tray of 10. What happens?', [
      o('Vừa đầy khay', 'Just full', 'Đúng rồi! 6 và 4 gộp lại là 10.', 'Right! 6 and 4 make 10.', pic(box(20, 28, 120, 64, '#fff', INK, 4) + [0, 1, 2, 3, 4].map(function (i) { return V.egg(34 + i * 23, 45) + V.egg(34 + i * 23, 76); }).join(''), 'Khay kín trứng.', 'A tray full of eggs.')),
      o('Còn ô trống', 'Some gaps', 'Con gộp hai nhóm trứng rồi đếm xem có đủ 10 không.', 'Join the two groups of eggs. Do you get 10?', pic(box(20, 28, 120, 64, '#fff', INK, 4) + [0, 1, 2, 3, 4].map(function (i) { return V.egg(34 + i * 23, 45) + (i < 3 ? V.egg(34 + i * 23, 76) : ''); }).join(''), 'Khay còn chỗ trống.', 'A tray with gaps.')) // lỗi: chưa gộp đủ hai nhóm
    ], 'Có 6 quả và 4 quả. 10 gồm 6 và 4.', '6 eggs and 4 eggs. 10 is 6 and 4.', FIG.pour),
    q('m1-as-ops-tt3', 'compute', 'm1-add-sub-10', 1, 'Ếch ở số 4, nhảy tới 3 bước. Ếch đến số mấy?', 'The frog is at 4 and hops forward 3. Where does it land?', [
      o('Số 7', 'Number 7', 'Đúng rồi! Nhảy tới là thêm: 4 + 3 = 7.', 'Right! Forward means adding: 4 + 3 = 7.', pn(7)),
      o('Số 6', 'Number 6', 'Chỗ ếch đang đứng chưa phải là một bước. Con đếm từng cú nhảy nhé.', 'Where the frog stands is not a hop. Count each hop.', pn(6)) // lỗi: đếm cả chỗ đứng
    ], 'Từ 4 nhảy 3 bước: 5, 6, 7.', 'Three hops from 4: 5, 6, 7.', FIG.hop),
    q('m1-as-ops-tt4', 'find-error', 'm1-add-sub-10', 0, 'An tính 5 + 3 = 7. An tính đúng không?', 'An says 5 + 3 = 7. Is An right?', [
      o('Sai, bằng 8', 'No, it is 8', 'Đúng rồi! Đếm tiếp từ 5: 6, 7, 8.', 'Right! Count on from 5: 6, 7, 8.', pn(8)),
      o('Đúng, bằng 7', 'Yes, it is 7', 'Con đếm hết ếch ở cả hai nhóm xem có đúng 7 con không.', 'Count the frogs in both groups. Are there really 7?', pn(7)) // lỗi: đếm tiếp từ chính số 5
    ], '5 thêm 3 được 8. An đếm sót một con.', '5 and 3 more make 8. An missed one.', FIG.join),
    q('m1-as-apply-tt3', 'real-world', 'm1-add-sub-10', 1, 'Nhìn hai tranh. Mấy quả bóng đã bay đi?', 'Look at the two pictures. How many balloons flew away?', [
      o('4 quả', '4 balloons', 'Đúng rồi! 7 bớt 4 còn 3.', 'Right! 7 take away 4 leaves 3.', pn(4)),
      o('3 quả', '3 balloons', 'Đây là bóng bây giờ còn lại. Con so với lúc đầu nhé.', 'Those are the balloons left now. Compare with the first picture.', pn(3)) // lỗi: lấy số còn lại
    ], 'Lúc đầu có 7 quả, bây giờ còn 3 quả: 7 − 4 = 3.', '7 at first and 3 now: 7 − 4 = 3.', FIG.fly),
    q('m1-as-apply-tt4', 'explain', 'm1-add-sub-10', 0, 'Mỗi bát cần một thìa. Phép tính nào tìm số thìa còn thiếu?', 'Each bowl needs a spoon. Which sum finds how many spoons are missing?', [
      o('8 − 5', '8 − 5', 'Đúng rồi! Bớt đi phần đã có thìa thì ra phần thiếu.', 'Right! Take away the bowls that have a spoon.', pt('8 − 5', 42)),
      o('8 + 5', '8 + 5', 'Đây là gộp cả bát với thìa. Con tìm xem mấy bát chưa có thìa nhé.', 'This joins bowls and spoons. How many bowls have no spoon?', pt('8 + 5', 42)) // lỗi: gộp hai số trong đề
    ], 'Có 8 bát và 5 thìa. 8 − 5 = 3 nên thiếu 3 thìa.', '8 bowls and 5 spoons. 8 − 5 = 3, so 3 are missing.', FIG.spoons)
  ];

  KL.toan1UngDung2Drills = [
    { id: 'toan1-ud2-dem-so-sanh', title: { vi: 'Toán 1 · Đếm và so sánh trong đời thực, phần 2', en: 'Maths 1 · Counting and comparing in real life, part 2' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm và số 0', 'Counting and zero'), lv('m1-n10-apply', 'Đếm thêm 1, đếm lùi 1', 'One more, one less'), lv('m1-cm-pair', 'Nối cặp và so sánh', 'Pairing and comparing'), lv('m1-cm-apply', 'So sánh các nhóm', 'Comparing groups')],
      questions: COUNT },
    { id: 'toan1-ud2-tach-gop-cong-tru', title: { vi: 'Toán 1 · Tách, gộp, cộng, trừ trong đời thực, phần 2', en: 'Maths 1 · Parts, adding and taking away in real life, part 2' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách một số', 'Splitting a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things'), lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Tìm phần thêm, phần bớt', 'How many more, how many gone')],
      questions: OPS }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1UngDung2Drills };
})(typeof window !== 'undefined' ? window : globalThis);
