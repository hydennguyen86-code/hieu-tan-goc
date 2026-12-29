/* Toán 1, tìm chỗ nhầm và đổi một điều: 8 kĩ năng m1-*, mỗi kĩ năng 2 câu (-tt7: bạn làm đúng chưa, nhầm ở đâu; -tt8: đổi một điều thì sao), 16 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; số liệu tự đặt, chỉ dùng số 0–10 và điều đã dạy trong lessons/m1-*.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình chính đếm được, chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-tim-loi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, pn = V.pn, pt = V.pt, INK = V.INK;
  var GOAL = { vi: 'Con xem bạn làm đúng chưa. Rồi nghĩ xem đổi một điều thì sao nhé.', en: 'Check if a friend is right. Then think: what if one thing changes?' };
  function side(k, s) { return '<g data-side="' + k + '">' + s + '</g>'; }
  function put(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }
  function plate(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function card(x, y, s) { return box(x - 28, y - 24, 56, 48, '#fef9c3', '#a16207', 8, ' data-part="card"') + tx(x, y + 12, s, 34); }
  function orange(x, y) { return dot(x, y, 14, '#fb923c', '#9a3412', ' class="obj-orange"') + path('M' + x + ' ' + (y - 14) + ' q5 -7 10 -4', 'none', '#166534', 3); }
  function berry(x, y) { return V.berry(x, y, 1); }
  function cake(x, y) { return g(x, y, 1, path('M-13 2 H13 L9 16 H-9 Z', '#93c5fd', '#1e3a8a', 2.5) + path('M-15 2 Q-14 -14 0 -15 Q14 -14 15 2 Z', '#fcd34d', '#92400e', 2.5) + dot(0, -16, 4, '#ef4444', '#7f1d1d'), 'cake'); }
  function marble(x, y) { return dot(x, y, 13, '#34d399', '#065f46', ' class="obj-marble"'); }
  function pip(x, y) { return dot(x, y, 9, '#60a5fa', '#1e3a8a', ' class="obj-pip"'); }
  function cup(x, y) { return g(x, y, 1, path('M-18 -16 H18 L13 20 H-13 Z', '#bae6fd', '#0369a1', 3), 'cup'); }
  function lid(x, y) { return g(x, y, 1, path('M-20 6 Q0 -14 20 6 Z', '#fca5a5', '#991b1b', 3) + dot(0, -8, 4, '#fca5a5', '#991b1b'), 'lid'); }
  function big(x, y) { return dot(x, y, 24, '#c4b5fd', '#5b21b6', ' class="obj-big"') + path('M' + (x - 23) + ' ' + y + ' H' + (x + 23), 'none', '#5b21b6', 2.5); }
  function small(x, y) { return dot(x, y, 11, '#fb923c', '#9a3412', ' class="obj-small"') + path('M' + (x - 10) + ' ' + y + ' H' + (x + 10), 'none', '#9a3412', 2); }
  function bean(x, y) { return '<ellipse class="obj-bean" cx="' + x + '" cy="' + y + '" rx="9" ry="7" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>'; }
  function hand(x, y, s) { return g(x, y, s, [-21, -7, 7, 21].map(function (f, i) { var h = [30, 38, 36, 26][i]; return box(f - 6, -14 - h, 12, h + 12, '#fcd9b6', '#9a3412', 6); }).join('') + box(-28, -14, 56, 48, '#fcd9b6', '#9a3412', 14)); }
  function strike(x, y) { return ln(x - 15, y + 15, x + 15, y - 15, '#dc2626', 5, ' data-part="off"'); }
  /** n vật xếp ô 3 cột, giữa là (cx, cy). */
  function grid(n, cx, cy, d, draw) { var s = '', i, r = Math.ceil(n / 3); for (i = 0; i < n; i++) s += draw(cx + (i % 3 - 1) * d, cy + (Math.floor(i / 3) - (r - 1) / 2) * d); return s; }
  /** Khay 10 ô, n ô đầu có trứng. */
  function tray(n, x, y) { var s = '', i, a, b; for (i = 0; i < 10; i++) { a = x + (i % 5) * 46; b = y + (i > 4 ? 46 : 0); s += box(a, b, 46, 46, '#fff', INK, 0, ' data-part="cell"') + (i < n ? V.egg(a + 23, b + 23) : ''); } return s; }
  /** Hình đáp án: hai dòng (hoặc hai thẻ), mũi tên chỉ dòng được chọn. */
  function lane(low) {
    var y = low ? 86 : 34;
    return pic(box(52, 18, 94, 32, '#fff', INK, 6) + box(52, 70, 94, 32, '#fff', INK, 6) + arr(12, y, 42, y), low ? 'Mũi tên chỉ ô ở dưới.' : 'Mũi tên chỉ ô ở trên.', low ? 'An arrow points to the lower box.' : 'An arrow points to the upper box.');
  }
  /** Hình đáp án: hai cột cao thấp. */
  function two(a, b, vi, en) { return pic(box(38, 104 - a, 34, a, '#fdba74', '#9a3412', 4) + box(90, 104 - b, 34, b, '#fdba74', '#9a3412', 4), vi, en); }

  var FIG = {};
  FIG.labels = fig(230, plate(106, 84, 90, 68) + plate(294, 84, 90, 68) + side('a', put([[70, 62], [142, 62], [106, 84], [70, 108], [142, 108]], orange)) + side('b', put([[258, 58], [294, 46], [330, 58], [244, 92], [294, 86], [344, 92], [294, 124]], berry)) + card(106, 190, 5) + card(294, 190, 8), 'Hai đĩa quả, dưới mỗi đĩa có một thẻ số: đĩa cam ghi 5, đĩa dâu ghi 8.', 'Two plates of fruit with a number card under each: oranges 5, berries 8.');
  FIG.four = fig(190, plate(150, 96, 120, 66) + put([[96, 78], [150, 70], [204, 78], [150, 122]], cake) + card(330, 96, 4), 'Đĩa có 4 cái bánh, bên cạnh là thẻ số 4.', 'A plate of 4 cakes next to a card with the number 4.');
  FIG.oneMore = fig(210, side('top', row(8, 30, 34, 58, marble) + strike(268, 58)) + card(350, 58, 9) + side('low', row(5, 30, 34, 150, marble) + arr(262, 150, 222, 150) + marble(286, 150)) + card(350, 150, 6), 'Hàng trên có 8 viên bi, 1 viên bị gạch đi, thẻ ghi 9. Hàng dưới có 5 viên bi, 1 viên đang tới, thẻ ghi 6.', 'Top row: 8 marbles with 1 crossed out, card 9. Bottom row: 5 marbles with 1 more coming, card 6.');
  FIG.seven = fig(190, plate(200, 96, 170, 70) + put([[100, 82], [166, 70], [234, 70], [300, 82], [122, 126], [200, 130], [278, 126]], cake), 'Một đĩa có 7 cái bánh.', 'A plate of 7 cakes.');
  FIG.signs = fig(210, side('top', row(6, 36, 25, 48, pip) + row(4, 270, 25, 48, pip)) + tx(98, 90, 6, 32) + tx(214, 76, '&gt;', 40) + tx(308, 90, 4, 32) + ln(20, 106, 380, 106, '#cbd5e1', 3) + side('low', row(3, 73, 25, 142, pip) + row(5, 258, 25, 142, pip)) + tx(98, 186, 3, 32) + tx(214, 172, '&gt;', 40) + tx(308, 186, 5, 32), 'Dòng trên: 6 chấm, dấu lớn hơn, 4 chấm. Dòng dưới: 3 chấm, dấu lớn hơn, 5 chấm.', 'Top row: 6 dots, a greater-than sign, 4 dots. Bottom row: 3 dots, a greater-than sign, 5 dots.');
  FIG.cups = fig(180, row(4, 80, 80, 58, lid) + row(4, 80, 80, 122, cup) + row(4, 80, 80, 76, function (x, y) { return ln(x, y, x, y + 24, '#64748b', 3, ' stroke-dasharray="6 5"'); }), 'Có 4 cái cốc, mỗi cái cốc nối với một cái nắp.', '4 cups, each joined to one lid.');
  FIG.ticks = (function () {
    var s = '';
    [[14, 12], [206, 12], [14, 120], [206, 120]].forEach(function (p) { s += box(p[0], p[1], 180, 98, '#fff', '#94a3b8', 12); });
    function tick(x, y) { return path('M' + (x - 10) + ' ' + y + ' l8 9 l15 -20', 'none', '#15803d', 6, ' data-part="tick"'); }
    return fig(230, s + side('a', grid(6, 88, 61, 40, berry) + tick(170, 34)) + side('b', grid(4, 280, 61, 40, berry)) + side('c', put([[52, 169], [104, 169], [156, 169]], big)) + side('d', put([[240, 150], [286, 150], [240, 190], [286, 190], [326, 170]], small) + tick(362, 142)), 'Hàng trên: 6 quả dâu có dấu tích và 4 quả dâu. Hàng dưới: 3 quả bóng to và 5 quả bóng nhỏ có dấu tích.', 'Top: 6 berries with a tick, and 4 berries. Bottom: 3 big balls, and 5 small balls with a tick.');
  })();
  FIG.nests = fig(190, plate(106, 96, 88, 66) + plate(294, 96, 88, 66) + side('a', grid(6, 106, 96, 42, V.egg)) + side('b', grid(4, 294, 96, 42, V.egg)), 'Hai rổ trứng: rổ trái 6 quả, rổ phải 4 quả.', 'Two baskets of eggs: 6 on the left, 4 on the right.');
  FIG.nine = (function () {
    function line(y, r, b) { var s = '', i; for (i = 0; i < r + b; i++) s += V.bead(30 + i * 33 + (i < r ? 0 : 14), y, i, r); return s; }
    return fig(180, side('top', line(50, 6, 2)) + card(358, 50, 9) + side('low', line(126, 4, 5)) + card(358, 126, 9), 'Dòng trên: 6 hạt đỏ, 2 hạt xanh, thẻ ghi 9. Dòng dưới: 4 hạt đỏ, 5 hạt xanh, thẻ ghi 9.', 'Top: 6 red beads, 2 blue beads, card 9. Bottom: 4 red beads, 5 blue beads, card 9.');
  })();
  FIG.hands = fig(200, hand(110, 122, 1.6) + hand(290, 122, 1.6) + side('l', put([[88, 114], [110, 114], [132, 114], [98, 140], [122, 140]], bean)) + side('r', put([[268, 126], [290, 126], [312, 126]], bean)) + arr(170, 34, 232, 34), 'Tay trái có 5 hạt, tay phải có 3 hạt, mũi tên chỉ từ trái sang phải.', '5 beans in the left hand, 3 in the right hand, and an arrow from left to right.');
  FIG.tray3 = fig(210, tray(3, 85, 16) + box(76, 140, 46, 46, '#fff', INK, 0) + V.egg(99, 163) + card(160, 163, 3) + box(236, 140, 46, 46, '#fff', INK, 0) + card(320, 163, 7), 'Khay 10 ô có 3 ô đựng trứng. Bên dưới: ô có trứng ghi 3, ô trống ghi 7.', 'A tray of 10 spaces with 3 eggs. Below: a space with an egg is labelled 3, an empty space 7.');
  FIG.tray6 = fig(190, tray(6, 30, 48) + arr(316, 94, 272, 94) + V.egg(344, 94), 'Khay 10 ô có 6 quả trứng, 1 quả nữa đang tới.', 'A tray of 10 spaces with 6 eggs and 1 more coming.');
  FIG.sums = fig(180, tx(200, 74, '4 + 3 = 7', 48) + ln(60, 92, 340, 92, '#cbd5e1', 3) + tx(200, 144, '9 − 4 = 6', 48), 'Hai phép tính: 4 cộng 3 bằng 7; 9 trừ 4 bằng 6.', 'Two sums: 4 plus 3 equals 7; 9 take away 4 equals 6.');
  FIG.six = fig(150, row(6, 75, 50, 62, orange) + strike(275, 62) + strike(325, 62) + tx(200, 126, '6 − 2 = 4', 36), 'Có 6 quả cam, 2 quả bị gạch đi. 6 trừ 2 bằng 4.', '6 oranges with 2 crossed out. 6 take away 2 equals 4.');
  FIG.gifts = (function () {
    function line(k, y, a, b, t) { return side(k, box(12, y, 106, 92, '#fff', '#94a3b8', 10) + grid(a, 65, y + 46, 29, V.sweet) + arr(126, y + 46, 156, y + 46) + box(164, y, 106, 92, '#fff', '#94a3b8', 10) + grid(b, 217, y + 46, 29, V.sweet)) + box(292, y + 22, 92, 48, '#fef9c3', '#a16207', 8) + tx(338, y + 58, '+ ' + t, 34); }
    return fig(220, line('top', 12, 4, 6, 3) + line('low', 116, 5, 9, 4), 'Dòng trên: từ 4 kẹo thành 6 kẹo, ghi thêm 3. Dòng dưới: từ 5 kẹo thành 9 kẹo, ghi thêm 4.', 'Top: from 4 sweets to 6, marked add 3. Bottom: from 5 sweets to 9, marked add 4.');
  })();
  FIG.five = fig(150, row(5, 46, 44, 78, orange) + arr(300, 78, 256, 78) + tx(344, 96, '?', 52), 'Có 5 quả cam, thêm mấy quả nữa chưa biết.', '5 oranges, and an unknown number more to come.');

  var COUNT = [
    q('m1-n10-count-tt7', 'find-error', 'm1-numbers-10', 1, 'Bi đếm quả rồi ghi số vào thẻ. Đĩa nào ghi nhầm?', 'Bi counts the fruit and writes the cards. Which plate has the wrong card?', [
      o('Đĩa dâu', 'The berries', 'Đúng rồi! Đếm xong, quả cuối là số 7.', 'Right! The last berry you count is number 7.', pic(V.berry(80, 60, 2.2), 'Quả dâu.', 'A berry.')),
      o('Đĩa cam', 'The oranges', 'Con chạm từng quả cam, đếm to rồi so với thẻ.', 'Touch each orange, count out loud, then look at the card.', pic(g(80, 60, 2.2, orange(0, 0)), 'Quả cam.', 'An orange.')) // lỗi: đếm sót một quả cam
    ], 'Đĩa dâu có 7 quả mà thẻ ghi 8. Đĩa cam đúng 5 quả.', 'There are 7 berries, but the card says 8. There are 5 oranges.', FIG.labels),
    q('m1-n10-count-tt8', 'what-if', 'm1-numbers-10', 0, 'Đĩa có 4 cái bánh. Ăn hết cả 4 cái thì thẻ ghi số mấy?', 'There are 4 cakes. If you eat all 4, what should the card say?', [
      o('Số 0', 'Number 0', 'Đúng rồi! Không còn cái nào là 0.', 'Right! None left means 0.', pn(0)),
      o('Số 4', 'Number 4', 'Con nhìn đĩa sau khi ăn hết. Còn cái bánh nào không?', 'Think of the plate after you eat them. Any cakes left?', pn(4)) // lỗi: ghi số đã ăn, không ghi số còn lại
    ], 'Ăn hết thì đĩa trống. Không có cái nào thì ghi số 0.', 'The plate is empty. When there are none, we write 0.', FIG.four),
    q('m1-n10-apply-tt7', 'find-error', 'm1-numbers-10', 0, 'Hàng trên bớt 1 viên, hàng dưới thêm 1 viên. Thẻ nào ghi nhầm?', 'Take 1 from the top row. Add 1 to the bottom row. Which card is wrong?', [
      o('Thẻ trên', 'Upper card', 'Đúng rồi! Bớt 1 thì phải lùi về số 7.', 'Right! Taking 1 away goes back to 7.', lane(0)),
      o('Thẻ dưới', 'Lower card', 'Con đếm hàng dưới, đếm cả viên đang tới nhé.', 'Count the bottom row, with the one that is coming.', lane(1)) // lỗi: không đếm viên thêm vào
    ], 'Trước số 8 là số 7. Sau số 5 là số 6.', 'Just before 8 is 7. Just after 5 is 6.', FIG.oneMore),
    q('m1-n10-apply-tt8', 'what-if', 'm1-numbers-10', 1, 'Đĩa có 7 bánh, thêm 1 là 8. Nếu bớt 1 thì còn mấy cái?', 'There are 7 cakes. 1 more makes 8. What if you take 1 away?', [
      o('6 cái', '6 cakes', 'Đúng rồi! Từ 7 lùi một bước là 6.', 'Right! One step back from 7 is 6.', pn(6)),
      o('8 cái', '8 cakes', 'Bớt đi thì đếm tới hay đếm lùi?', 'To take away, do you count on or count back?', pn(8)) // lỗi: vẫn đếm tới
    ], 'Thêm 1 thì đếm tới. Bớt 1 thì đếm lùi: 7 rồi đến 6.', 'Count on to add 1. Count back to take 1 away: 7, then 6.', FIG.seven),
    q('m1-cm-pair-tt7', 'find-error', 'm1-compare', 1, 'Na đếm chấm rồi điền dấu vào hai dòng. Dòng nào nhầm?', 'Na counts the dots and writes the signs. Which row is wrong?', [
      o('Dòng dưới', 'Lower row', 'Đúng rồi! 3 bé hơn 5 nên phải đổi dấu.', 'Right! 3 is less than 5, so the sign must turn round.', lane(1)),
      o('Dòng trên', 'Upper row', 'Con nối từng cặp chấm ở dòng trên. Bên nào còn thừa?', 'Pair up the dots in the top row. Which side has spare dots?', lane(0)) // lỗi: nhầm chiều của dấu
    ], 'Dấu mở miệng về phía số lớn. 3 bé hơn 5.', 'The sign opens towards the bigger number. 3 is less than 5.', FIG.signs),
    q('m1-cm-pair-tt8', 'what-if', 'm1-compare', 0, 'Mỗi cái cốc có một cái nắp. Thêm 1 cái cốc nữa thì sao?', 'Every cup has a lid. What if 1 more cup comes?', [
      o('Cốc nhiều hơn', 'More cups', 'Đúng rồi! Cái cốc mới chưa có nắp.', 'Right! The new cup has no lid.', pic(g(80, 60, 1.9, cup(0, 0)), 'Cái cốc.', 'A cup.')),
      o('Vẫn bằng nhau', 'Still equal', 'Con nối cái cốc mới với nắp nào? Còn nắp không?', 'Which lid goes with the new cup? Is there one left?', two(66, 66, 'Hai cột cao bằng nhau.', 'Two bars of the same height.')) // lỗi: tưởng đã bằng thì mãi bằng
    ], 'Lúc đầu cốc và nắp bằng nhau. Thêm cốc thì thừa một cái cốc.', 'They were equal at first. With 1 more cup, one cup is spare.', FIG.cups),
    q('m1-cm-apply-tt7', 'find-error', 'm1-compare', 0, 'Mỗi hàng, Vy đánh dấu bên có nhiều hơn. Vy đúng hết chưa?', 'In each row, Vy ticks the side with more. Is Vy all correct?', [
      o('Đúng hết rồi', 'All correct', 'Đúng rồi! Con đếm số quả, không nhìn to hay nhỏ.', 'Right! You count them. Size does not matter.', V.TICK),
      o('Có chỗ nhầm', 'One is wrong', 'Con đếm số bóng ở mỗi bên. Đừng nhìn bóng to hay nhỏ nhé.', 'Count the balls on each side. Do not look at their size.', V.CROSS) // lỗi: bóng to tưởng là nhiều
    ], '6 nhiều hơn 4. 5 nhiều hơn 3. Bóng nhỏ mà vẫn nhiều hơn.', '6 is more than 4, and 5 is more than 3. Small balls can still be more.', FIG.ticks),
    q('m1-cm-apply-tt8', 'what-if', 'm1-compare', 1, 'Rổ trái nhiều trứng hơn rổ phải. Mỗi rổ bớt 1 quả thì sao?', 'The left basket has more eggs. What if you take 1 from each?', [
      o('Rổ trái vẫn hơn', 'Left still wins', 'Đúng rồi! Bên nào cũng bớt 1 như nhau.', 'Right! Both baskets lose 1.', two(80, 44, 'Cột trái cao hơn cột phải.', 'The left bar is taller.')),
      o('Hai rổ bằng nhau', 'They are equal', 'Con che 1 quả ở mỗi rổ rồi đếm lại nhé.', 'Cover 1 egg in each basket, then count again.', two(62, 62, 'Hai cột cao bằng nhau.', 'Two bars of the same height.')) // lỗi: tưởng bớt thì hết hơn kém
    ], 'Rổ trái còn 5 quả, rổ phải còn 3 quả. Rổ trái vẫn nhiều hơn.', 'Now it is 5 on the left and 3 on the right. The left still has more.', FIG.nests)
  ];

  var OPS = [
    q('m1-pw-split-tt7', 'find-error', 'm1-part-whole', 0, 'Mỗi dòng phải có đủ 9 hạt đỏ và xanh. Dòng nào nhầm?', 'Each row needs 9 beads, red and blue. Which row is wrong?', [
      o('Dòng trên', 'Upper row', 'Đúng rồi! 6 hạt và 2 hạt mới có 8 hạt.', 'Right! 6 and 2 make only 8.', lane(0)),
      o('Dòng dưới', 'Lower row', 'Con đếm hết hạt đỏ rồi đếm tiếp sang hạt xanh.', 'Count the red beads, then keep counting the blue ones.', lane(1)) // lỗi: đếm sót khi đổi màu
    ], '9 gồm 4 và 5. Còn 6 và 2 chỉ gộp thành 8.', '9 is 4 and 5. But 6 and 2 make only 8.', FIG.nine),
    q('m1-pw-split-tt8', 'what-if', 'm1-part-whole', 1, '8 gồm 5 và 3. Chuyển 1 hạt theo mũi tên thì được gì?', '8 is 5 and 3. Move 1 bean the way the arrow points. What do you get?', [
      o('4 và 4', '4 and 4', 'Đúng rồi! Tay trái bớt 1, tay phải thêm 1.', 'Right! Left loses 1 and right gains 1.', pt('4 và 4', 36, '4 và 4', '4 and 4')),
      o('4 và 3', '4 and 3', 'Hạt vừa chuyển đi đâu rồi? Con đếm lại tay phải nhé.', 'Where did that bean go? Count the right hand again.', pt('4 và 3', 36, '4 và 3', '4 and 3')) // lỗi: chỉ bớt một bên
    ], 'Không thêm, không bớt hạt nào nên vẫn đủ 8: 4 và 4.', 'No beans come or go, so there are still 8: 4 and 4.', FIG.hands),
    q('m1-pw-apply-tt7', 'find-error', 'm1-part-whole', 1, 'Khay 10 ô. Bi ghi số ô có trứng và ô trống. Đúng hết chưa?', 'A tray has 10 spaces. Bi writes how many have eggs and how many are empty. All correct?', [
      o('Đúng hết rồi', 'All correct', 'Đúng rồi! 3 và 7 gộp lại là 10.', 'Right! 3 and 7 make 10.', V.TICK),
      o('Có chỗ nhầm', 'One is wrong', 'Con đếm ô có trứng, rồi đếm tiếp các ô trống.', 'Count the spaces with eggs, then go on and count the empty ones.', V.CROSS) // lỗi: đếm sót ô trống
    ], '3 ô có trứng, 7 ô trống. Tất cả là 10 ô.', '3 with eggs and 7 empty. That is all 10 spaces.', FIG.tray3),
    q('m1-pw-apply-tt8', 'what-if', 'm1-part-whole', 0, 'Khay còn 4 ô trống. Đặt thêm 1 quả trứng thì còn mấy ô trống?', 'The tray has 4 empty spaces. Put in 1 more egg. How many are empty now?', [
      o('3 ô', '3 spaces', 'Đúng rồi! Quả trứng mới nằm vào một ô trống.', 'Right! The new egg fills one empty space.', pn(3)),
      o('5 ô', '5 spaces', 'Thêm trứng thì ô trống nhiều lên hay ít đi?', 'With one more egg, are there more empty spaces or fewer?', pn(5)) // lỗi: thêm trứng nên thêm cả ô trống
    ], 'Trứng từ 6 thành 7 thì ô trống từ 4 còn 3. Vẫn là 10 ô.', 'Eggs go from 6 to 7 and empty spaces from 4 to 3. Still 10.', FIG.tray6),
    q('m1-as-ops-tt7', 'find-error', 'm1-add-sub-10', 1, 'Tí làm hai phép tính. Phép tính nào nhầm?', 'Ti works out two sums. Which one is wrong?', [
      o('Phép trừ', 'Take away', 'Đúng rồi! 9 bớt 4 chỉ còn 5.', 'Right! 9 take away 4 is 5.', pt('9 − 4', 40, '9 trừ 4', '9 take away 4')),
      o('Phép cộng', 'Adding up', 'Con giơ 4 ngón rồi thêm 3 ngón, đếm xem được mấy.', 'Hold up 4 fingers, then 3 more. Count them.', pt('4 + 3', 40, '4 cộng 3', '4 plus 3')) // lỗi: đếm thiếu khi cộng
    ], '4 + 3 = 7 là đúng. Còn 9 − 4 = 5, không phải 6.', '4 + 3 = 7 is right. But 9 − 4 = 5, not 6.', FIG.sums),
    q('m1-as-ops-tt8', 'what-if', 'm1-add-sub-10', 0, '6 − 2 = 4. Nếu bớt 3 quả thì còn mấy quả?', '6 − 2 = 4. What if you take away 3 oranges?', [
      o('3 quả', '3 left', 'Đúng rồi! Bớt nhiều hơn thì còn ít hơn.', 'Right! Take more away and fewer are left.', pn(3)),
      o('5 quả', '5 left', 'Bớt nhiều hơn thì phần còn lại nhiều lên hay ít đi?', 'If you take more away, are there more left or fewer?', pn(5)) // lỗi: số bớt tăng 1 nên kết quả cũng tăng 1
    ], 'Bớt thêm 1 quả thì còn ít đi 1 quả: 6 − 3 = 3.', 'Take 1 more away and 1 fewer is left: 6 − 3 = 3.', FIG.six),
    q('m1-as-apply-tt7', 'find-error', 'm1-add-sub-10', 0, 'Nam ghi số kẹo mẹ cho thêm ở mỗi dòng. Dòng nào nhầm?', 'Nam writes how many sweets Mum added in each row. Which row is wrong?', [
      o('Dòng trên', 'Upper row', 'Đúng rồi! Từ 4 đến 6 chỉ thêm 2 cái.', 'Right! From 4 to 6 is only 2 more.', lane(0)),
      o('Dòng dưới', 'Lower row', 'Con bắt đầu từ 5 rồi đếm tới 9. Mấy bước?', 'Start at 5 and count on to 9. How many steps?', lane(1)) // lỗi: đếm cả số bắt đầu
    ], '4 + 2 = 6 nên dòng trên phải ghi thêm 2.', '4 + 2 = 6, so the top row should say 2 more.', FIG.gifts),
    q('m1-as-apply-tt8', 'what-if', 'm1-add-sub-10', 1, 'Có 5 quả, thêm 3 quả là 8. Muốn có 9 quả thì thêm mấy?', 'You have 5. Add 3 to get 8. How many do you add to get 9?', [
      o('4 quả', '4 more', 'Đúng rồi! 9 hơn 8 một quả nên thêm nhiều hơn 1.', 'Right! 9 is 1 more than 8, so add 1 more.', pn(4)),
      o('2 quả', '2 more', 'Con giơ 5 ngón rồi thêm 2 ngón. Đủ 9 chưa?', 'Hold up 5 fingers, then 2 more. Is that 9?', pn(2)) // lỗi: đổi ngược chiều
    ], 'Muốn được nhiều hơn 1 quả thì thêm nhiều hơn 1: 5 + 4 = 9.', 'To get 1 more, add 1 more: 5 + 4 = 9.', FIG.five)
  ];

  KL.toan1TimLoi1Drills = [
    { id: 'toan1-tl-dem-so-sanh', title: { vi: 'Toán 1 · Bạn nhầm ở đâu? Đếm và so sánh', en: 'Maths 1 · Find the mistake: counting and comparing' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm và số 0', 'Counting and zero'), lv('m1-n10-apply', 'Thêm 1, bớt 1', 'One more, one less'), lv('m1-cm-pair', 'Nối cặp và dùng dấu', 'Pairing and signs'), lv('m1-cm-apply', 'So sánh các nhóm', 'Comparing groups')],
      questions: COUNT },
    { id: 'toan1-tl-tach-gop-cong-tru', title: { vi: 'Toán 1 · Bạn nhầm ở đâu? Tách, gộp, cộng, trừ', en: 'Maths 1 · Find the mistake: parts, adding and taking away' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách một số', 'Splitting a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things'), lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Tìm phần thêm, phần bớt', 'How many more, how many gone')],
      questions: OPS }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1TimLoi1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
