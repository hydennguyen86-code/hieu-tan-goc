/* Toán 1, nói thế có đúng không và chọn cách làm: 8 kĩ năng m1-*, mỗi kĩ năng 2 câu (-tt5: bạn nói thế có đúng không; -tt6: chọn cách làm), 16 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; số liệu tự đặt, chỉ dùng số 0–10 và điều đã dạy trong lessons/m1-*.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình chính đếm được, chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-uoc-luong.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, pn = V.pn, pt = V.pt, INK = V.INK;
  var GOAL = { vi: 'Bạn nói thế có đúng không? Làm cách nào thì đúng? Con nghĩ rồi chọn nhé.', en: 'Is it right? Which way works? Think, then choose.' };
  function side(k, s) { return '<g data-side="' + k + '">' + s + '</g>'; }
  function put(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }
  function leaf(x, y) { return g(x, y, 1, path('M-18 0 Q0 -20 18 0 Q0 20 -18 0 Z', '#4ade80', '#166534', 2.5) + path('M-24 0 H12', 'none', '#166534', 2.5), 'leaf'); }
  function button(x, y) { return g(x, y, 1, dot(0, 0, 13, '#fbbf24', '#92400e') + '<circle cx="-4" cy="0" r="2.2" fill="#92400e"/><circle cx="4" cy="0" r="2.2" fill="#92400e"/>', 'button'); }
  function pencil(x, y) { return g(x, y, 1, path('M-6 -26 H6 V14 L0 28 L-6 14 Z', '#fde047', '#a16207', 2.5) + box(-6, -32, 12, 8, '#f9a8d4', '#9d174d', 2), 'pencil'); }
  function rubber(x, y) { return g(x, y, 1, box(-15, -11, 30, 22, '#f9a8d4', '#9d174d', 5) + path('M-3 -11 V11', 'none', '#9d174d', 2.5), 'rubber'); }
  function towel(x, y, c, k) { return g(x, y, 1, box(-15, -17, 30, 34, c, INK, 4) + path('M-15 8 H15', 'none', INK, 2), k); }
  function big(x, y) { return dot(x, y, 25, '#60a5fa', '#1e3a8a', ' class="obj-big"') + path('M' + (x - 24) + ' ' + y + ' H' + (x + 24), 'none', '#1e3a8a', 2.5); }
  function small(x, y) { return dot(x, y, 11, '#fb923c', '#9a3412', ' class="obj-small"') + path('M' + (x - 10) + ' ' + y + ' H' + (x + 10), 'none', '#9a3412', 2); }
  function plate(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function cake(x, y) { return g(x, y, 1, path('M-13 2 H13 L9 16 H-9 Z', '#93c5fd', '#1e3a8a', 2.5) + path('M-15 2 Q-14 -14 0 -15 Q14 -14 15 2 Z', '#fcd34d', '#92400e', 2.5) + dot(0, -16, 4, '#ef4444', '#7f1d1d'), 'cake'); }
  function orange(x, y) { return dot(x, y, 14, '#fb923c', '#9a3412', ' class="obj-orange"') + path('M' + x + ' ' + (y - 14) + ' q5 -7 10 -4', 'none', '#166534', 3); }
  function balloon(x, y) { return g(x, y, 1, path('M0 16 Q5 26 0 38', 'none', '#64748b', 2) + '<ellipse cx="0" cy="0" rx="13" ry="16" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/>', 'balloon'); }
  function bean(x, y) { return '<ellipse class="obj-bean" cx="' + x + '" cy="' + y + '" rx="9" ry="7" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>'; }
  function hand(x, y, s) { return g(x, y, s, [-21, -7, 7, 21].map(function (f, i) { var h = [30, 38, 36, 26][i]; return box(f - 6, -14 - h, 12, h + 12, '#fcd9b6', '#9a3412', 6); }).join('') + box(-28, -14, 56, 48, '#fcd9b6', '#9a3412', 14)); }
  function eye(x, y, s) { return g(x, y, s, path('M-34 0 Q0 -26 34 0 Q0 26 -34 0 Z', '#fff', INK, 4) + '<circle r="12" fill="#2563eb"/><circle r="6" fill="' + INK + '"/>'); }
  /** Một dãy số a..b, vòng đậm ở số `at`, các bước nhảy từ at đến to. */
  function strip(a, b, at, to, vi, en) {
    var w = 136 / (b - a + 1), s = '', i, X = function (n) { return 12 + (n - a + 0.5) * w; }, d = to > at ? 1 : -1;
    for (i = a; i <= b; i++) s += box(12 + (i - a) * w, 62, w, 38, i === at ? '#fde68a' : '#fff', INK, 3) + tx(X(i), 90, i, 24);
    for (i = at; i !== to; i += d) s += path('M' + X(i) + ' 58 Q' + (X(i) + d * w / 2) + ' 22 ' + X(i + d) + ' 54', 'none', '#475569', 4, ' data-part="hop"');
    s += path('M' + (X(to) - 7) + ' 45 L' + X(to) + ' 56 L' + (X(to) + 7) + ' 45', 'none', '#475569', 4);
    return pic(s, vi, en);
  }

  var FIG = {};
  FIG.leaves = fig(170, row(6, 66, 54, 104, leaf) + arr(336, 48, 66, 48), 'Một hàng 6 chiếc lá. Mũi tên chỉ từ phải sang trái.', 'A row of 6 leaves. An arrow points from right to left.');
  FIG.buttons = fig(200, put([[62, 58], [128, 128], [176, 52], [226, 146], [252, 82], [326, 56], [342, 142], [58, 152]], button), 'Những chiếc cúc áo nằm lung tung.', 'Buttons scattered all over.');
  FIG.tray = (function () {
    var s = '', i, x, y;
    for (i = 0; i < 10; i++) { x = 60 + (i % 5) * 46; y = i > 4 ? 100 : 54; s += box(x, y, 46, 46, '#fff', INK, 0, ' data-part="cell"') + (i < 7 ? dot(x + 23, y + 23, 14, '#60a5fa', '#1e3a8a', ' class="obj-in"') : ''); }
    return fig(190, s + dot(350, 100, 14, '#60a5fa', '#1e3a8a', ' class="obj-more"') + arr(330, 100, 300, 100), 'Khay 10 ô có 7 chấm, thêm 1 chấm đang đi tới.', 'A tray of 10 spaces with 7 dots, and 1 more dot coming.');
  })();
  FIG.marbles = fig(170, row(9, 40, 40, 62, function (x, y) { return dot(x, y, 14, '#34d399', '#065f46', ' class="obj-marble"'); }) + arr(360, 82, 360, 134) + tx(130, 134, '?', 40), 'Có 9 viên bi, 1 viên được cho đi.', '9 marbles, and 1 is given away.');
  FIG.pairs = (function () {
    var s = '', i;
    for (i = 0; i < 4; i++) s += ln(50 + i * 60, 88, 50 + i * 60, 128, '#64748b', 3, ' stroke-dasharray="6 5"');
    return fig(180, s + row(6, 50, 60, 54, pencil) + row(4, 50, 60, 142, rubber), 'Hàng trên là bút, hàng dưới là tẩy, mỗi cục tẩy nối với một cái bút.', 'Pencils on top, rubbers below. Each rubber is joined to one pencil.');
  })();
  FIG.towels = fig(180, row(4, 50, 100, 54, function (x, y) { return towel(x, y, '#fca5a5', 'red'); }) + row(5, 50, 44, 128, function (x, y) { return towel(x, y, '#93c5fd', 'blue'); }), 'Khăn đỏ xếp thưa ở trên, khăn xanh xếp sát ở dưới.', 'Red towels spread out on top, blue towels close together below.');
  FIG.balls = fig(200, side('big', put([[60, 62], [130, 62], [60, 136], [130, 136]], big)) + ln(200, 24, 200, 176, '#cbd5e1', 3) + side('small', put([[250, 60], [306, 50], [350, 88], [256, 122], [310, 116], [340, 156]], small)), 'Bên trái là bóng to, bên phải là bóng nhỏ.', 'Big balls on the left, small balls on the right.');
  FIG.share = fig(210, row(5, 52, 74, 66, function (x, y) { return V.kid(x, y, 1.1, '#fbbf24'); }) + plate(200, 166, 120, 32) + row(5, 120, 40, 162, cake), 'Mấy bạn nhỏ đứng thành hàng, phía trước là một đĩa bánh.', 'Some children in a row with a plate of cakes in front.');
  FIG.split = fig(200, row(8, 46, 44, 42, V.sweet) + arr(150, 68, 120, 96) + arr(250, 68, 280, 96) + plate(108, 144, 74, 36) + plate(292, 144, 74, 36), 'Có 8 viên kẹo ở trên và hai cái đĩa trống ở dưới.', '8 sweets on top and two empty plates below.');
  FIG.hands = fig(190, hand(110, 116, 1.6) + hand(290, 116, 1.6) + side('l', put([[88, 108], [110, 108], [132, 108], [98, 134], [122, 134]], bean)) + side('r', bean(290, 120)), 'Tay trái có 5 hạt, tay phải có 1 hạt.', '5 beans in the left hand and 1 in the right hand.');
  FIG.plates = fig(180, plate(106, 90, 88, 66) + plate(294, 90, 88, 66) + side('a', put([[78, 70], [134, 70], [78, 118], [134, 118]], cake)) + side('b', put([[266, 70], [322, 70], [294, 118]], cake)), 'Hai đĩa bánh: đĩa trái 4 cái, đĩa phải 3 cái.', 'Two plates of cakes: 4 on the left, 3 on the right.');
  FIG.pencils = fig(190, row(4, 40, 36, 74, pencil) + box(16, 112, 164, 14, '#b45309', '#92400e', 3) + path('M236 60 H372 L380 164 H228 Z', '#a7f3d0', '#065f46', 3) + path('M272 60 Q304 14 336 60', 'none', '#065f46', 5) + tx(304, 132, '?', 48), 'Trên bàn có 4 cái bút, còn lại ở trong túi kín.', '4 pencils on a table. The rest are in a closed bag.');
  FIG.oranges = fig(170, row(9, 40, 40, 60, orange) + path('M264 90 V104 H376 V90', 'none', '#475569', 4) + arr(320, 106, 320, 146), 'Có 9 quả cam, 3 quả cuối được lấy đi.', '9 oranges. The last 3 are taken away.');
  FIG.sum = fig(130, tx(200, 86, '5 − 2 = ?', 58), 'Phép tính 5 trừ 2.', 'The sum 5 take away 2.');
  FIG.fly = fig(220, side('stay', row(5, 60, 48, 150, balloon)) + side('gone', put([[322, 40], [364, 66]], balloon)) + arr(292, 128, 316, 96), 'Có 5 quả bóng ở dưới, 2 quả đang bay lên.', '5 balloons below and 2 floating away.');
  FIG.plus = fig(130, tx(200, 86, '4 + 2', 62), 'Phép tính 4 cộng 2.', 'The sum 4 plus 2.');

  var COUNT = [
    q('m1-n10-count-tt5', 'explain', 'm1-numbers-10', 0, 'Có 6 chiếc lá. Bi đếm từ phải sang trái cũng được 6. Đúng không?', 'There are 6 leaves. Bi counts from right to left and gets 6 too. Is that right?', [
      o('Đúng, vẫn 6 chiếc', 'Yes, still 6', 'Đúng rồi! Đếm từ bên nào thì số lá cũng thế.', 'Right! The number is the same from either side.', pn(6)),
      o('Sai, còn 5 chiếc thôi', 'No, only 5 leaves', 'Đổi chiều đếm thì có chiếc lá nào mất đi không? Con đếm thử nhé.', 'Does a leaf go missing when you count the other way? Try it.', pn(5)) // lỗi: tưởng đổi chiều thì đổi số
    ], 'Không thêm, không bớt lá thì đếm chiều nào cũng được 6.', 'No leaves come or go, so you get 6 either way.', FIG.leaves),
    q('m1-n10-count-tt6', 'real-world', 'm1-numbers-10', 1, 'Cúc áo nằm lung tung. Đếm cách nào thì không sót?', 'The buttons are all over the place. How do you count every one?', [
      o('Đếm rồi gạt sang bên', 'Count and slide each', 'Đúng rồi! Cái nào đếm xong thì nằm riêng một bên.', 'Right! The ones you have counted stay on one side.', pic(put([[24, 38], [24, 74], [54, 56]], button) + ln(82, 14, 82, 106, '#94a3b8', 3) + arr(98, 58, 68, 58) + put([[120, 34], [140, 66], [116, 92]], button), 'Cúc đếm rồi nằm bên trái, cúc chưa đếm nằm bên phải.', 'Counted buttons on the left, the others on the right.')),
      o('Nhìn nhanh rồi đoán số', 'Look fast and guess', 'Nhìn nhanh thì có cái cúc nào bị bỏ quên không?', 'If you only look fast, could you miss a button?', pic(eye(80, 60, 1.7), 'Con mắt.', 'An eye.')) // lỗi: ước chừng thay cho đếm
    ], 'Đếm cái nào gạt cái đó thì không sót, không đếm lại.', 'Slide each one as you count it. You miss none and repeat none.', FIG.buttons),
    q('m1-n10-apply-tt5', 'find-error', 'm1-numbers-10', 1, 'Khay có 7 chấm, thêm 1 chấm. Na nói: “Được 6 chấm.” Na đúng không?', 'A tray has 7 dots and 1 more comes. Na says: “That makes 6.” Is Na right?', [
      o('Sai, có tới 8 chấm', 'No, there are 8', 'Đúng rồi! Sau số 7 là số 8.', 'Right! 8 comes after 7.', pn(8)),
      o('Đúng, có đủ 6 chấm', 'Yes, it makes 6', 'Thêm vào thì số chấm nhiều lên hay ít đi?', 'When you add a dot, are there more dots or fewer?', pn(6)) // lỗi: đếm lùi thay vì đếm tới
    ], 'Thêm 1 thì được số liền sau: 7 rồi đến 8.', 'One more gives the next number: 7, then 8.', FIG.tray),
    q('m1-n10-apply-tt6', 'real-world', 'm1-numbers-10', 0, 'Con có 9 viên bi, cho bạn 1 viên. Làm sao biết còn mấy viên?', 'You have 9 marbles and give 1 away. How do you find how many are left?', [
      o('Từ 9 đếm lùi 1', '9, one step back', 'Đúng rồi! Bớt 1 thì lùi về số liền trước.', 'Right! One less is the number just before.', strip(7, 10, 9, 8, 'Các số từ 7 đến 10, bước từ 9 lùi về 8.', 'Numbers 7 to 10 with a hop back from 9 to 8.')),
      o('Từ 9 đếm tới 1', '9, one step more', 'Đếm tới là thêm vào. Cho đi thì bi nhiều lên hay ít đi?', 'Counting on means adding. Do you have more marbles or fewer now?', strip(7, 10, 9, 10, 'Các số từ 7 đến 10, bước từ 9 tới 10.', 'Numbers 7 to 10 with a hop on from 9 to 10.')) // lỗi: nhầm chiều
    ], 'Cho đi 1 viên là bớt 1. Từ 9 lùi 1 về 8.', 'Giving 1 away is one less. From 9, go back 1 to 8.', FIG.marbles),
    q('m1-cm-pair-tt5', 'explain', 'm1-compare', 0, 'Nối mỗi bút với một tẩy. An nói bút nhiều hơn tẩy. An đúng không?', 'Join each pencil to a rubber. An says there are more pencils. Is An right?', [
      o('Đúng, bút còn thừa', 'Yes, pencils are left over', 'Đúng rồi! Bên nào thừa ra thì bên đó nhiều hơn.', 'Right! The side with some left over has more.', pic(g(80, 60, 1.4, pencil(0, 0)), 'Cái bút.', 'A pencil.')),
      o('Sai, tẩy còn thừa', 'No, rubbers are left over', 'Con tìm xem cái nào chưa được nối với bạn của nó.', 'Look for the things that have no partner.', pic(g(80, 60, 2, rubber(0, 0)), 'Cục tẩy.', 'A rubber.')) // lỗi: nhầm bên thừa
    ], 'Nối hết tẩy rồi mà vẫn thừa 2 bút nên bút nhiều hơn.', 'Every rubber has a pencil and 2 pencils are left, so there are more pencils.', FIG.pairs),
    q('m1-cm-pair-tt6', 'real-world', 'm1-compare', 1, 'Khăn đỏ hay khăn xanh nhiều hơn? So cách nào thì chắc?', 'Are there more red towels or blue towels? Which way is sure to work?', [
      o('Nối từng cặp', 'Join them in pairs', 'Đúng rồi! Nối xong, bên nào thừa thì nhiều hơn.', 'Right! After joining, the side left over has more.', pic(row(3, 40, 40, 34, function (x, y) { return dot(x, y, 11, '#cbd5e1') + ln(x, y + 13, x, 74, '#475569', 4) + dot(x, 86, 11, '#fff'); }), 'Chấm ở hàng trên nối với chấm ở hàng dưới.', 'Dots on top joined to dots below.')),
      o('Xem hàng nào dài hơn', 'See which row is longer', 'Hàng đỏ dài vì xếp thưa. Con đếm thử hai hàng xem sao.', 'The red row is long because of the gaps. Try counting both rows.', pic(arr(80, 40, 146, 40) + arr(80, 40, 14, 40) + arr(80, 84, 116, 84) + arr(80, 84, 44, 84), 'Hai mũi tên, một dài một ngắn.', 'Two arrows, one long and one short.')) // lỗi: hàng dài là nhiều
    ], 'Hàng đỏ dài hơn, nhưng nối từng cặp thì khăn xanh thừa 1 cái.', 'The red row is longer, but in pairs there is 1 blue towel left over.', FIG.towels),
    q('m1-cm-apply-tt5', 'find-error', 'm1-compare', 1, 'Bo nói: “Bên bóng to có nhiều quả hơn.” Bo đúng không?', 'Bo says: “There are more big balls.” Is Bo right?', [
      o('Sai, bóng nhỏ nhiều hơn', 'No, more small balls', 'Đúng rồi! 6 quả nhỏ nhiều hơn 4 quả to.', 'Right! 6 small balls are more than 4 big ones.', pic(small(56, 60) + small(80, 60) + small(104, 60), 'Mấy quả bóng nhỏ.', 'Some small balls.')),
      o('Đúng, bóng to nhiều hơn', 'Yes, more big balls', 'Quả to nhưng có mấy quả? Con đếm hai bên nhé.', 'They are big, but how many are there? Count both sides.', pic(big(80, 60), 'Quả bóng to.', 'A big ball.')) // lỗi: to là nhiều
    ], 'So nhiều hay ít thì đếm số quả, không nhìn to hay nhỏ.', 'To compare how many, count them. Size does not matter.', FIG.balls),
    q('m1-cm-apply-tt6', 'real-world', 'm1-compare', 0, 'Bạn nào cũng muốn có một cái bánh. Làm sao biết có đủ bánh?', 'Every child wants one cake. How can you tell if there are enough?', [
      o('Chia mỗi bạn một cái', 'Give one to each', 'Đúng rồi! Chia xong là thấy đủ hay thiếu.', 'Right! Then you see if there are enough.', pic(V.kid(54, 66, 1.3, '#fbbf24') + g(112, 62, 1.4, cake(0, 0)), 'Một bạn nhỏ và một cái bánh.', 'One child and one cake.')),
      o('Xem cái bánh to hay nhỏ', 'Look at the size', 'Bánh to hơn thì có thêm bạn nào có bánh không?', 'If the cakes are bigger, does one more child get a cake?', pic(g(52, 62, 2.2, cake(0, 0)) + g(118, 76, 1.1, cake(0, 0)), 'Một cái bánh to và một cái bánh nhỏ.', 'A big cake and a small cake.')) // lỗi: xét cỡ thay vì số lượng
    ], 'Chia mỗi bạn một cái. Bạn nào cũng có bánh thì đủ.', 'Give one to each child. If everyone has a cake, there are enough.', FIG.share)
  ];

  var OPS = [
    q('m1-pw-split-tt5', 'find-error', 'm1-part-whole', 1, 'Chia 8 cái kẹo ra hai đĩa. Bin nói một đĩa có 9. Đúng không?', '8 sweets go on two plates. Bin says one plate has 9. Is that right?', [
      o('Sai, chỉ có 8 viên', 'No, there are only 8', 'Đúng rồi! Một phần không nhiều hơn tất cả được.', 'Right! One part cannot be more than the whole.', pn(8)),
      o('Đúng, đĩa đựng được 9 viên', 'Yes, a plate can hold 9', 'Đĩa rộng thật. Nhưng con đếm xem có mấy viên kẹo để xếp nhé.', 'The plate is wide. But how many sweets do you have to put on it?', pn(9)) // lỗi: chỉ nghĩ tới cái đĩa
    ], 'Tất cả chỉ có 8 viên nên không đĩa nào có tới 9 viên.', 'There are 8 sweets in all, so no plate can have 9.', FIG.split),
    q('m1-pw-split-tt6', 'what-if', 'm1-part-whole', 0, 'Con tách 6 hạt vào hai tay. Tìm một cách tách khác thế nào?', 'You split 6 beans between two hands. How do you find another way?', [
      o('Chuyển 1 hạt sang tay kia', 'Move 1 to the other hand', 'Đúng rồi! Vẫn 6 hạt mà hai phần thì khác đi.', 'Right! Still 6 beans, but the two parts change.', pic(hand(42, 72, 0.9) + hand(118, 72, 0.9) + path('M46 26 Q80 -4 112 22', 'none', '#475569', 4) + path('M101 17 L113 24 L115 11', 'none', '#475569', 4), 'Hai bàn tay, mũi tên chỉ từ tay này sang tay kia.', 'Two hands with an arrow from one to the other.')),
      o('Lấy thêm 1 hạt ở ngoài', 'Take 1 more bean from outside', 'Lấy thêm thì hai tay có còn đúng 6 hạt không?', 'If you take one more, are there still 6 beans?', pic(hand(50, 74, 1) + bean(136, 40) + arr(122, 46, 90, 62), 'Một hạt từ ngoài đi vào bàn tay.', 'A bean coming into a hand from outside.')) // lỗi: làm đổi tổng
    ], '6 gồm 5 và 1. Chuyển 1 hạt thì 6 gồm 4 và 2.', '6 is 5 and 1. Move 1 bean and 6 is 4 and 2.', FIG.hands),
    q('m1-pw-apply-tt5', 'explain', 'm1-part-whole', 1, 'Gộp bánh ở hai đĩa. Hà nói: “Được 7 cái.” Hà đúng không?', 'Put the cakes together. Ha says: “That makes 7.” Is Ha right?', [
      o('Đúng, được 7 cái', 'Yes, there are 7', 'Đúng rồi! 4 và 3 gộp lại là 7.', 'Right! 4 and 3 together make 7.', pn(7)),
      o('Sai, được 6 cái', 'No, there are 6', 'Con đếm lại bánh ở cả hai đĩa, chạm từng cái một.', 'Count the cakes on both plates again. Touch each one.', pn(6)) // lỗi: đếm sót một cái
    ], 'Đĩa này 4 cái, đĩa kia 3 cái. 7 gồm 4 và 3.', '4 on one plate and 3 on the other. 7 is 4 and 3.', FIG.plates),
    q('m1-pw-apply-tt6', 'real-world', 'm1-part-whole', 0, 'Có 7 cái bút, 4 cái trên bàn. Tìm số bút trong túi thế nào?', 'There are 7 pencils and 4 are on the table. How do you find how many are in the bag?', [
      o('Từ 4 đếm tới 7', 'Count from 4 to 7', 'Đúng rồi! 5, 6, 7: có 3 cái trong túi.', 'Right! 5, 6, 7: there are 3 in the bag.', strip(4, 7, 4, 7, 'Các số từ 4 đến 7, bước từ 4 tới 7.', 'Numbers 4 to 7 with hops from 4 to 7.')),
      o('Cộng số 4 và 7', 'Add 4 and 7', '7 là tất cả bút rồi. Con có cần cộng thêm vào nữa không?', '7 is all the pencils. Do you need to add any more?', pt('4 + 7', 42)) // lỗi: cộng hai số trong đề
    ], '7 gồm 4 và 3. Trong túi có 3 cái bút.', '7 is 4 and 3. There are 3 pencils in the bag.', FIG.pencils),
    q('m1-as-ops-tt5', 'find-error', 'm1-add-sub-10', 1, 'Có 9 quả cam, ăn 3 quả. Mai nói còn 10 quả. Mai đúng không?', 'There are 9 oranges and 3 get eaten. Mai says 10 are left. Is Mai right?', [
      o('Sai, còn 6 quả', 'No, 6 still left', 'Đúng rồi! 9 bớt 3 còn 6.', 'Right! 9 take away 3 is 6.', pn(6)),
      o('Đúng, còn 10 quả', 'Yes, 10 are left', 'Ăn bớt thì cam nhiều lên hay ít đi?', 'When some are eaten, are there more oranges or fewer?', pn(10)) // lỗi: không so với số lúc đầu
    ], 'Ăn đi là bớt nên phải còn ít hơn 9: 9 − 3 = 6.', 'Eating takes some away, so fewer than 9 are left: 9 − 3 = 6.', FIG.oranges),
    q('m1-as-ops-tt6', 'real-world', 'm1-add-sub-10', 0, 'Con dùng ngón tay để tính 5 − 2. Con làm thế nào?', 'You use your fingers for 5 − 2. What do you do?', [
      o('Giơ 5 ngón, gập 2 ngón', 'Hold up 5, fold 2', 'Đúng rồi! Dấu − là bớt đi nên con gập ngón lại.', 'Right! − means take away, so you fold some down.', pic(put([[24, 60], [52, 60], [80, 60]], function (x, y) { return dot(x, y, 12, '#cbd5e1', INK, ' class="obj-keep"'); }) + put([[108, 60], [136, 60]], function (x, y) { return dot(x, y, 12, '#fff', INK, ' class="obj-off"') + path('M' + (x - 13) + ' ' + (y + 15) + ' L' + (x + 13) + ' ' + (y - 15), 'none', '#475569', 4); }), '5 chấm, 2 chấm cuối bị gạch.', '5 dots with the last 2 crossed out.')),
      o('Giơ 5 ngón, giơ thêm 2', 'Hold up 5, then 2', 'Con nhìn dấu ở giữa hai số. Dấu này bảo thêm hay bớt?', 'Look at the sign between the numbers. Does it say add or take away?', pic(row(5, 16, 23, 60, function (x, y) { return dot(x, y, 9, '#cbd5e1', INK, ' class="obj-keep"'); }) + dot(134, 38, 9, '#fff', INK, ' class="obj-add"') + dot(134, 82, 9, '#fff', INK, ' class="obj-add"'), '5 chấm và 2 chấm thêm vào.', '5 dots and 2 more dots added.')) // lỗi: làm phép cộng
    ], 'Giơ 5 ngón rồi gập 2 ngón. Còn 3 ngón: 5 − 2 = 3.', 'Hold up 5 and fold 2 down. 3 are left: 5 − 2 = 3.', FIG.sum),
    q('m1-as-apply-tt5', 'explain', 'm1-add-sub-10', 1, 'Có 7 quả bóng, bay mất 2. Nga nói còn 5. Đúng không?', 'There are 7 balloons and 2 float away. Nga says 5 are left. Is Nga right?', [
      o('Đúng, còn 5 quả', 'Yes, 5 are left', 'Đúng rồi! 7 bớt 2 còn 5.', 'Right! 7 take away 2 is 5.', pn(5)),
      o('Sai, còn 9 quả', 'No, 9 are left', 'Bay mất thì bóng ít đi. Con đếm quả còn ở dưới nhé.', 'There are fewer when some float away. Count the ones still below.', pn(9)) // lỗi: cộng thay vì trừ
    ], 'Bay mất là bớt đi: 7 − 2 = 5.', 'Floating away means taking away: 7 − 2 = 5.', FIG.fly),
    q('m1-as-apply-tt6', 'explain', 'm1-add-sub-10', 0, 'Chuyện nào hợp với phép tính 4 + 2?', 'Which story goes with 4 + 2?', [
      o('4 ếch, vào thêm 2', '4 frogs, 2 more come', 'Đúng rồi! Có thêm thì dùng dấu +.', 'Right! When more come, use +.', pic(side('in', put([[24, 40], [60, 40], [24, 84], [60, 84]], function (x, y) { return V.frog(x, y, 0.8); })) + side('go', put([[134, 40], [134, 84]], function (x, y) { return V.frog(x, y, 0.8); })) + arr(112, 62, 84, 62), 'Bốn con ếch, hai con nữa nhảy tới.', 'Four frogs, and two more hopping in.')),
      o('4 ếch, nhảy mất 2', '4 frogs, 2 jump away', 'Đi mất thì ếch ít đi. Dấu trong phép tính là thêm hay bớt?', 'There are fewer frogs when some go. Does the sign say add or take away?', pic(side('in', put([[24, 40], [24, 84]], function (x, y) { return V.frog(x, y, 0.8); })) + side('go', put([[126, 40], [126, 84]], function (x, y) { return V.frog(x, y, 0.8); })) + arr(58, 62, 92, 62), 'Hai con ếch ở lại, hai con nhảy đi.', 'Two frogs stay and two hop away.')) // lỗi: không để ý dấu
    ], 'Có 4 con, thêm 2 con là 4 + 2 = 6 con.', '4 frogs and 2 more is 4 + 2 = 6 frogs.', FIG.plus)
  ];

  KL.toan1UocLuong1Drills = [
    { id: 'toan1-ul-dem-so-sanh', title: { vi: 'Toán 1 · Bạn nói đúng không? Đếm và so sánh', en: 'Maths 1 · Is it right? Counting and comparing' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm và số 0', 'Counting and zero'), lv('m1-n10-apply', 'Đếm thêm 1, đếm lùi 1', 'One more, one less'), lv('m1-cm-pair', 'Nối cặp và so sánh', 'Pairing and comparing'), lv('m1-cm-apply', 'So sánh các nhóm', 'Comparing groups')],
      questions: COUNT },
    { id: 'toan1-ul-tach-gop-cong-tru', title: { vi: 'Toán 1 · Bạn nói đúng không? Tách, gộp, cộng, trừ', en: 'Maths 1 · Is it right? Parts, adding and taking away' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách một số', 'Splitting a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things'), lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Tìm phần thêm, phần bớt', 'How many more, how many gone')],
      questions: OPS }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1UocLuong1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
