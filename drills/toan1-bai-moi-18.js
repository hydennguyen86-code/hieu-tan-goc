/* Toán 1, luyện thêm cho bốn bài (các số đến 100; cộng, trừ trong phạm vi 100; giờ đúng và ngày trong tuần; độ dài): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt11, -tt12), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-100, m1-add-sub-100, m1-clock-week, m1-length-cm.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-24.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function sheet(x, y, w, h, inner) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + inner; }
  function page(x, y, w, h, vi, en, size) { return sheet(x, y, w, h, sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size)); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }
  function clip(x1, x2, y) { var w = x2 - x1; return path('M' + (x1 + 22) + ' ' + (y + 8) + ' H' + (x2 - 13) + ' a8 8 0 0 0 0 -16 H' + (x1 + 12) + ' a11 11 0 0 0 0 22 H' + (x2 - 24), 'none', '#2563eb', 4); }
  function rule2(x0, y, u, a, b, broken) { var s = broken ? path('M' + (x0 - 14) + ' ' + y + ' l8 14 l-10 12 l9 14 l-7 14 H' + (x0 + (b - a) * u + 20) + ' V' + y + ' Z', '#fef9c3', '#a16207', 3) : box(x0 - 14, y, (b - a) * u + 34, 54, '#fef9c3', '#a16207', 5), i; for (i = a; i <= b; i++) s += ln(x0 + (i - a) * u, y + 2, x0 + (i - a) * u, y + 14, INK, 2.5) + tx(x0 + (i - a) * u, y + 42, i, 26); return s; }
  function handClock(cx, cy, r, long, short, size, few) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, a, b;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - size * 0.78, n * 30); s += !few || n === 12 || n === 4 ? tx(p[0], p[1] + size * 0.35, n, size) : dot(p[0], p[1], 2.5, INK, INK); }
    a = at(cx, cy, r - size * 1.43, long * 30); b = at(cx, cy, r * 0.36, short * 30);
    return '<g data-kim="' + long + ',' + short + '">' + s + ln(cx, cy, a[0], a[1], '#2563eb', 5) + ln(cx, cy, b[0], b[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function stick(x, y, c) { return '<g class="obj-que">' + ln(x, y, x, y + 62, '#7f1d1d', 9) + ln(x, y, x, y + 62, c || '#fb923c', 5) + '</g>'; }
  function bundle(x, y) { return '<g class="obj-bo">' + row(5, x + 5, 7, y, function (a, b) { return ln(a, b, a, b + 62, '#7f1d1d', 8) + ln(a, b, a, b + 62, '#fb923c', 5); }) + box(x - 1, y + 17, 40, 30, '#fff', '#7f1d1d', 5) + tx(x + 19, y + 41, 10, 26) + '</g>'; }
  function pile(x, y, t, u) { return row(t, x, 45, y, bundle) + row(u, x + t * 45 + 10, 14, y, function (a, b) { return stick(a, b); }); }
  function card(x, y, n, c, w) { return box(x, y, w || 96, 70, c || '#fff', INK, 8) + tx(x + (w || 96) / 2, y + 51, n, 46); }
  function saySign(x, y, w, s) { return box(x, y, w, 52, '#dcfce7', '#15803d', 10) + tx(x + w / 2, y + 38, s, 34); }
  function clockPic(n) { return pic(handClock(80, 60, 56, 12, n, 17, 1).replace(/font-size="17"/g, 'font-size="26"'), 'Đồng hồ chỉ ' + n + ' giờ.', 'A clock showing ' + n + ' o’clock.'); }
  function plums(x, n) { return '<g data-ro="' + n + '">' + [-38, -13, 13, 38].map(function (d) { return dot(x + d, 62, 14, '#a78bfa', '#5b21b6'); }).join('') + path('M' + (x - 66) + ' 66 H' + (x + 66) + ' L' + (x + 50) + ' 138 H' + (x - 50) + ' Z', '#d6a36a', '#92400e', 3) + box(x - 36, 78, 72, 50, '#fff', '#92400e', 6) + tx(x, 118, n, 42) + '</g>'; }
  function car(x, n) { return box(x, 34, 108, 76, '#f87171', '#7f1d1d', 10) + box(x + 18, 46, 72, 52, '#fff', '#7f1d1d', 6) + tx(x + 54, 86, n, 40) + dot(x + 26, 116, 12, '#334155', INK) + dot(x + 82, 116, 12, '#334155', INK); }
  function books(x, y, n) { return ['#f87171', '#4ade80', '#60a5fa', '#facc15', '#c4b5fd'].slice(0, n).map(function (c, i) { return box(x + i * 19, y + (i % 2) * 8, 17, 62 - (i % 2) * 8, c, INK, 2); }).join(''); }
  function cm2(n) { var a = 80 - n * 8, b = 80 + n * 8; return pic(ln(a, 38, b, 38, '#dc2626', 5) + ln(a, 26, a, 50, '#dc2626', 5) + ln(b, 26, b, 50, '#dc2626', 5) + tx(80, 92, n + ' cm', 38), 'Đoạn dài ' + n + ' xăng-ti-mét.', 'A length of ' + n + ' centimetres.'); }
  function tenPic() { return pic(bundle(60, 28), 'Một bó chục que.', 'One bundle of ten sticks.'); }
  function onePic() { return pic(stick(80, 28), 'Một que rời.', 'One loose stick.'); }


  var FIG = {};
  FIG.bytens = fig(164, pile(26, 14, 3, 4) + ['10', '20', '30'].map(function (n, i) { return tx(46 + i * 45, 116, n, 26); }).join('') + saySign(236, 96, 140, '70') + '<g data-dem="70">' + arr(178, 122, 228, 122) + '</g>',
    'Có 3 bó chục và 4 que rời. Dưới ba bó ghi 10, 20, 30. Bảng của Bo ghi 70.', 'There are 3 bundles of ten and 4 loose sticks. Under the bundles: 10, 20, 30. Bo’s sign says 70.');
  FIG.takeone = fig(150, box(10, 26, 246, 100, '#fef3c7', '#a16207', 10) + row(5, 22, 46, 46, bundle) + arr(262, 76, 312, 76, '#dc2626') + '<g data-cat="1">' + bundle(330, 46) + '</g>',
    'Khay có các bó chục. Mũi tên chỉ một bó vừa được cất ra ngoài.', 'A tray of bundles of ten. An arrow shows one bundle that has just been taken out.');
  FIG.ring31 = fig(150, '<g data-the="29">' + card(50, 40, 29, '#bae6fd', 110) + '</g><g data-the="31">' + card(240, 40, 31, '#fef08a', 110) + '</g><g data-khoanh="31">' + '<ellipse cx="295" cy="75" rx="82" ry="60" fill="none" stroke="#dc2626" stroke-width="5"/></g>',
    'Hai thẻ số 29 và 31. Thẻ 31 được khoanh đỏ.', 'Two cards, 29 and 31. The card with 31 has a red ring round it.');
  FIG.train = fig(142, ln(8, 130, 392, 130, '#64748b', 4) + ln(110, 104, 290, 104, INK, 6) + car(16, 38) + car(146, 39) + car(276, '?'),
    'Ba toa tàu nối nhau từ trái sang phải: toa 38, toa 39, toa có dấu hỏi.', 'Three train coaches in a row, left to right: 38, 39 and one with a question mark.');
  FIG.wrongplace = fig(174, '<g data-khay="a">' + pile(16, 14, 4, 1) + '</g>' + tx(248, 60, '+', 44) + '<g data-khay="b">' + pile(284, 14, 2, 0) + '</g>' + saySign(76, 106, 248, '41 + 20 = 43'),
    'Bên trái có 4 bó chục và 1 que rời. Bên phải có 2 bó chục. Bảng ghi 41 cộng 20 bằng 43.', 'On the left are 4 bundles of ten and 1 loose stick. On the right are 2 bundles. A sign says 41 plus 20 equals 43.');
  FIG.upto = fig(150, '<g data-khay="co">' + pile(18, 40, 3, 5) + '</g>' + arr(238, 72, 278, 72) + '<g data-dich="45">' + card(290, 37, 45, '#fef08a', 96) + '</g>',
    'Đang có 3 bó chục và 5 que rời. Mũi tên chỉ tới thẻ ghi số 45.', 'There are 3 bundles of ten and 5 loose sticks. An arrow points to a card with the number 45.');
  FIG.baskets = fig(156, plums(110, 36) + plums(290, 24) + '<g data-bot="10,10">' + tx(110, 34, '− 10', 32, '#dc2626') + tx(290, 34, '− 10', 32, '#dc2626') + '</g>',
    'Rổ trái ghi 36 quả mận, rổ phải ghi 24 quả. Trên mỗi rổ ghi bớt 10.', 'The left basket is marked 36 plums and the right one 24. Above each basket it says take away 10.');
  FIG.shelf = fig(164, books(24, 24, 5) + card(24, 88, 46, '#fff', 96) + arr(136, 74, 264, 74, '#dc2626') + tx(200, 56, '?', 40) + books(306, 24, 2) + card(280, 88, 21, '#fff', 96),
    'Kệ sách lúc đầu ghi 46 quyển. Mũi tên có dấu hỏi. Kệ lúc sau ghi 21 quyển.', 'A shelf marked 46 books at first. An arrow with a question mark. Afterwards the shelf is marked 21.');
  FIG.later = fig(204, handClock(110, 102, 90, 12, 3, 26) + '<g data-them="2">' + box(222, 62, 164, 80, '#fef08a', INK, 8) + sw(304, 96, 'Chơi', 'Play for', 28) + sw(304, 130, '2 giờ', '2 hours', 30) + '</g>',
    'Đồng hồ: kim ngắn chỉ số 3, kim dài chỉ số 12. Biển ghi: chơi 2 giờ.', 'A clock with the short hand on 3 and the long hand on 12. A sign says: play for 2 hours.');
  FIG.fast = fig(204, handClock(110, 102, 90, 12, 9, 26) + '<g data-nhanh="1">' + box(218, 58, 172, 88, '#fecaca', '#7f1d1d', 8) + sw(304, 94, 'Chạy nhanh', 'Fast by', 28) + sw(304, 130, '1 giờ', '1 hour', 30) + '</g>',
    'Đồng hồ: kim ngắn chỉ số 9, kim dài chỉ số 12. Tờ giấy ghi: chạy nhanh 1 giờ.', 'A clock with the short hand on 9 and the long hand on 12. A note says: fast by 1 hour.');
  FIG.sleeps = fig(176, [['Tư', 'Wed'], ['Năm', 'Thu'], ['Sáu', 'Fri'], ['Bảy', 'Sat'], ['CN', 'Sun']].map(function (d, i) { return page(5 + i * 79, 48, 74, 72, d[0], d[1], 26).replace('#fff', i ? '#fff' : '#fef08a') + '<g data-dem="' + (i + 1) + '">' + tx(42 + i * 79, 156, i + 1, 32, '#dc2626') + '</g>'; }).join('') + sw(62, 34, 'Hôm nay', 'Today', 26) + sw(350, 34, 'Đi chơi', 'Trip', 26),
    'Năm tờ lịch từ Thứ Tư tới Chủ nhật. Thứ Tư là hôm nay, Chủ nhật đi chơi. Dưới các tờ lịch ghi 1, 2, 3, 4, 5.', 'Five calendar pages from Wednesday to Sunday. Wednesday is today and Sunday is the trip. Under the pages: 1, 2, 3, 4, 5.');
  FIG.week7 = fig(140, page(14, 24, 136, 92, 'Thứ Năm', 'Thu', 28) + arr(160, 88, 256, 88, '#dc2626') + '<g data-them="7">' + sw(207, 66, '7 ngày', '7 days', 28) + '</g>' + box(266, 24, 120, 92, '#fff', INK, 8) + tx(326, 88, '?', 48),
    'Tờ lịch ghi Thứ Năm. Mũi tên ghi 7 ngày, chỉ tới một ô có dấu hỏi.', 'A calendar page says Thursday. An arrow marked 7 days points to a box with a question mark.');
  FIG.steps = fig(178, box(60, 74, 324, 30, '#fdba74', '#9a3412', 4) + [['An', 40, 4, '#2563eb'], ['Vy', 140, 6, '#be185d']].map(function (r) { var w = 324 / r[2]; return '<g data-buoc="' + r[2] + '">' + row(r[2], 60, w, r[1], function (x, y) { return path('M' + (x + 3) + ' ' + (y + 16) + ' Q' + (x + w / 2) + ' ' + (y - 18) + ' ' + (x + w - 3) + ' ' + (y + 16), 'none', r[3], 5); }) + '</g>'; }).join('') + tx(30, 54, 'An', 28, '#2563eb') + tx(30, 152, 'Vy', 28, '#be185d'),
    'Một tấm thảm dài. An đi hết thảm bằng 4 bước. Vy đi hết thảm bằng 6 bước.', 'A long mat. An crosses it in 4 steps. Vy crosses it in 6 steps.');
  FIG.fit = fig(188, span('thuoc', 20, 320, box(20, 14, 300, 26, '#fde047', '#a16207', 3) + row(14, 40, 20, 15, function (x, y) { return ln(x, y, x, y + 9, INK, 2); })) + '<g data-kep="6">' + row(6, 20, 50, 60, function (x, y) { return clip(x + 2, x + 48, y); }) + '</g>' + span('hop', 130, 380, box(130, 100, 250, 44, '#93c5fd', '#1e3a8a', 5)) + '<g data-kep="5">' + row(5, 130, 50, 166, function (x, y) { return clip(x + 2, x + 48, y); }) + '</g>',
    'Thước vàng dài bằng 6 cái kẹp giấy. Hộp xanh dài bằng 5 cái kẹp giấy.', 'The yellow ruler is as long as 6 paper clips. The blue box is as long as 5 paper clips.');
  FIG.edge = fig(150, box(12, 78, 376, 58, '#fef9c3', '#a16207', 5) + row(10, 62, 34, 80, function (x, y, i) { return ln(x, y, x, y + 14, INK, 2.5) + tx(x, y + 42, i, 26); }) + span('bang', 12, 266, box(12, 38, 254, 32, '#f87171', '#7f1d1d', 2)) + ln(12, 20, 12, 76, '#2563eb', 3, ' stroke-dasharray="5 5"') + ln(266, 20, 266, 78, '#2563eb', 3, ' stroke-dasharray="5 5"'),
    'Băng giấy đỏ đặt sát mép thước, trước vạch 0. Đầu kia ở vạch 6.', 'A red strip starts at the end of the ruler, before the 0 mark. Its other end is at 6.');
  FIG.twice = fig(188, ln(194, 50, 194, 130, '#dc2626', 3, ' stroke-dasharray="5 5"') + ln(296, 14, 296, 130, '#dc2626', 3, ' stroke-dasharray="5 5"') + span('bang', 24, 296, box(24, 14, 272, 34, '#4ade80', '#166534', 3)) + '<g data-lan="1">' + rule2(24, 54, 34, 0, 5) + '</g><g data-lan="2">' + rule2(194, 124, 34, 0, 5) + '</g>',
    'Băng giấy xanh dài. Lần đầu thước đo từ vạch 0 đến vạch 5. Lần sau đặt tiếp thước, hết băng ở vạch 3.', 'A long green strip. First the ruler measures from 0 to 5. Then it is placed again from there and the strip ends at 3.');

  var ALL = [
    q('m1-nh-tens-tt11', 'find-error', 'm1-numbers-100', 1, 'Bo đếm hết bó và que rồi ghi 70. Bo đếm đúng chưa?', 'Bo counts the bundles and sticks and writes 70. Is Bo right?', [
      o('Sai, có 34 que', 'No, it is 34', 'Đúng rồi! Que rời thì đếm thêm từng 1.', 'Right! Loose sticks go up in ones.', V.CROSS),
      o('Đúng, đủ 70 que', 'Yes, it’s 70', 'Sau 30, thêm một que rời thì được mấy?', 'After 30, what do you get with one more loose stick?', V.TICK) // lỗi: đếm que rời cũng theo chục
    ], 'Hết bó chục thì đếm từng que: 31, 32, 33, 34.', 'After the tens, count in ones: 31, 32, 33, 34.', FIG.bytens),
    q('m1-nh-tens-tt12', 'what-if', 'm1-numbers-100', 0, 'Khay có 6 bó chục. Cất đi 1 bó thì còn mấy que?', 'The tray had 6 bundles of ten. 1 is taken out. How many sticks are left?', [
      o('50 que', '50 sticks', 'Đúng rồi! 6 chục bớt 1 chục còn 5 chục.', 'Right! 6 tens take away 1 ten is 5 tens.', num(50)),
      o('59 que', '59 sticks', 'Một bó có mấy que? Con vừa bớt cả bó đấy.', 'How many sticks are in a bundle? The whole bundle went.', num(59)) // lỗi: bớt một bó thành bớt một que
    ], 'Bớt 1 bó là bớt 10 que.', 'Taking 1 bundle takes 10 sticks.', FIG.takeone),
    q('m1-nh-compare-tt11', 'find-error', 'm1-numbers-100', 0, 'An khoanh số lớn hơn. An khoanh đúng chưa?', 'An puts a ring round the bigger number. Is An right?', [
      o('Đúng, 31 lớn hơn', 'Yes, 31 is bigger', 'Đúng rồi! 29 mới có 2 chục thôi.', 'Right! 29 has only 2 tens.', V.TICK),
      o('Sai, phải khoanh 29', 'No, it should be 29', 'Số 9 ấy là 9 que rời hay 9 bó chục?', 'Is that 9 loose sticks or 9 bundles of ten?', V.CROSS) // lỗi: thấy chữ số 9 thì tưởng số lớn
    ], 'So số chục trước: 3 chục nhiều hơn 2 chục.', 'Compare the tens first: 3 tens is more than 2 tens.', FIG.ring31),
    q('m1-nh-compare-tt12', 'what-if', 'm1-numbers-100', 1, 'Số trên toa tàu tăng dần từng 1. Toa có dấu hỏi là số mấy?', 'The coach numbers go up in ones. Which number is hidden by the question mark?', [
      o('Số 40', '40', 'Đúng rồi! 39 thêm 1 là tròn 4 chục.', 'Right! 39 and 1 more make 4 tens.', num(40)),
      o('Số 30', '30', 'Tàu đang đếm lên. Số ấy lớn hơn hay bé hơn 39?', 'The numbers go up. Is it bigger or smaller than 39?', num(30)) // lỗi: sau 39 quay về 30
    ], '9 que rời thêm 1 que thành một chục nữa.', '9 loose sticks and 1 more make another ten.', FIG.train),
    q('m1-ah-add-tt11', 'find-error', 'm1-add-sub-100', 1, 'Hà gộp hai bên rồi ghi như bảng. Hà làm đúng chưa?', 'Ha puts both sides together and writes this sign. Is Ha right?', [
      o('Sai, phải là 61', 'No, it should be 61', 'Đúng rồi! Gộp bó với bó: 4 chục và 2 chục.', 'Right! Put bundles with bundles: 4 tens and 2 tens.', V.CROSS),
      o('Đúng, được 43', 'Yes, it is 43', 'Bên phải là 2 bó hay 2 que rời? Con nhìn lại nhé.', 'Are there 2 bundles or 2 loose sticks on the right?', V.TICK) // lỗi: cộng số chục vào hàng đơn vị
    ], 'Chục cộng với chục, que rời cộng với que rời.', 'Add tens to tens and ones to ones.', FIG.wrongplace),
    q('m1-ah-add-tt12', 'what-if', 'm1-add-sub-100', 0, 'Con muốn có đủ 45 que. Con lấy thêm gì?', 'You want 45 sticks. What do you need to add?', [
      o('1 bó chục', '1 bundle of ten', 'Đúng rồi! 3 bó thành 4 bó, que rời vẫn 5.', 'Right! 3 bundles become 4 and there are still 5 ones.', tenPic()),
      o('1 que rời', '1 loose stick', 'Thêm một que rời thì được 36. Đủ 45 chưa?', 'One more stick makes 36. Is that 45 yet?', onePic()) // lỗi: thấy hơn 1 thì thêm 1 que
    ], '35 và 45 khác nhau ở số bó chục.', '35 and 45 differ in the number of tens.', FIG.upto),
    q('m1-ah-sub-tt11', 'find-error', 'm1-add-sub-100', 0, 'Hai rổ hơn nhau 12 quả. Na nói: “Bớt xong vẫn hơn 12.” Đúng không?', 'One basket has 12 more. Na says: “After taking away, it still has 12 more.” Right?', [
      o('Đúng, vẫn hơn 12', 'Yes, still 12 more', 'Đúng rồi! Hai rổ bớt bằng nhau: còn 26 và 14.', 'Right! Both lose the same: 26 and 14 are left.', V.TICK),
      o('Sai, hơn 2 thôi', 'No, only 2 more', 'Con tính xem mỗi rổ còn mấy quả rồi so lại.', 'Work out how many are left in each, then compare.', V.CROSS) // lỗi: lấy luôn 12 trừ 10
    ], 'Hai bên bớt bằng nhau thì vẫn hơn nhau như cũ.', 'Take the same from both and the gap stays the same.', FIG.baskets),
    q('m1-ah-sub-tt12', 'what-if', 'm1-add-sub-100', 1, 'Kệ có 46 quyển, cho mượn còn 21. Đã cho mượn mấy quyển?', 'The shelf had 46 books. Now 21 are left. How many were lent out?', [
      o('25 quyển', '25 books', 'Đúng rồi! 46 bớt đi 21 thì được 25.', 'Right! 46 take away 21 is 25.', num(25)),
      o('67 quyển', '67 books', 'Kệ chỉ có 46 quyển thôi. Cho mượn nhiều thế được không?', 'There were only 46 books. Could that many be lent?', num(67)) // lỗi: gộp số đầu với số còn lại
    ], 'Lấy số lúc đầu trừ số còn lại: 46 − 21 = 25.', 'Take what is left from the start: 46 − 21 = 25.', FIG.shelf),
    q('m1-cw-clock-tt11', 'find-error', 'm1-clock-week', 1, 'Chơi xong, Bi nói: “Kim ngắn tới số 5.” Bi nói đúng không?', 'Bi says: “When play ends, the short hand is on 5.” Is Bi right?', [
      o('Đúng, tới số 5', 'Yes, it is on 5', 'Đúng rồi! Mỗi giờ kim ngắn đi một số.', 'Right! It moves one number each hour.', V.TICK),
      o('Sai, tới số 4', 'No, it is on 4', 'Đó là lúc chơi được 1 giờ. Biển ghi mấy giờ?', 'That is after 1 hour. How long does the sign say?', V.CROSS) // lỗi: mới tính một giờ
    ], 'Từ số 3, đi 2 số là tới số 5.', 'From 3, two numbers on is 5.', FIG.later),
    q('m1-cw-clock-tt12', 'what-if', 'm1-clock-week', 0, 'Đồng hồ này chạy nhanh 1 giờ. Giờ đúng là mấy giờ?', 'This clock is 1 hour fast. What time is it really?', [
      o('8 giờ', '8 o’clock', 'Đúng rồi! Đồng hồ chạy trước nên ta lùi lại.', 'Right! The clock is ahead, so go back.', clockPic(8)),
      o('10 giờ', '10 o’clock', 'Đồng hồ đã chạy quá rồi. Con tiến thêm hay lùi lại?', 'The clock has gone too far. Go on or go back?', clockPic(10)) // lỗi: nghe nhanh thì cộng thêm
    ], 'Đồng hồ nhanh 1 giờ thì giờ đúng sớm hơn 1 giờ.', 'If a clock is 1 hour fast, the real time is 1 hour earlier.', FIG.fast),
    q('m1-cw-week-tt11', 'find-error', 'm1-clock-week', 0, 'Vy đếm rồi nói: “Còn 5 ngày nữa đi chơi.” Đúng không?', 'Vy counts and says: “5 days to go until the trip.” Is Vy right?', [
      o('Sai, còn 4 ngày', 'No, 4 to go', 'Đúng rồi! Hôm nay thì không đếm.', 'Right! Today does not count.', V.CROSS),
      o('Đúng, còn 5 ngày', 'Yes, 5 to go', 'Ngày mai là còn mấy ngày? Con đếm từ ngày mai nhé.', 'Which day is one day away? Start counting from there.', V.TICK) // lỗi: đếm cả hôm nay
    ], 'Đếm từ ngày mai: Năm, Sáu, Bảy, Chủ nhật.', 'Start from tomorrow: Thursday, Friday, Saturday, Sunday.', FIG.sleeps),
    q('m1-cw-week-tt12', 'what-if', 'm1-clock-week', 1, 'Hôm nay là Thứ Năm. Đúng 7 ngày nữa là thứ mấy?', 'Today is Thursday. Which day will it be in 7 days?', [
      o('Thứ Năm', 'Thursday', 'Đúng rồi! Đi hết một tuần thì gặp lại Thứ Năm.', 'Right! After a whole week it is Thursday again.', dayPic('Thứ Năm', 'Thu')),
      o('Thứ Tư', 'Wednesday', 'Con đếm từ Thứ Sáu là 1. Đếm tới 7 thì gặp thứ mấy?', 'Call Friday 1. Which day is 7?', dayPic('Thứ Tư', 'Wed')) // lỗi: đếm cả hôm nay là 1
    ], 'Một tuần có 7 ngày nên thứ quay lại như cũ.', 'A week has 7 days, so the same day comes round again.', FIG.week7),
    q('m1-lc-compare-tt11', 'find-error', 'm1-length-cm', 1, 'Vy đi 6 bước, An đi 4. Vy nói: “Bước tớ dài hơn.” Đúng không?', 'Vy takes 6 steps, An takes 4. Vy says: “My steps are longer.” Is that right?', [
      o('Sai, bước ngắn hơn', 'No, they’re shorter', 'Đúng rồi! Bước ngắn thì phải đi nhiều bước.', 'Right! Short steps mean you need more of them.', V.CROSS),
      o('Đúng, 6 nhiều hơn', 'Yes, 6 is more', 'Cùng một tấm thảm. Con nhìn một bước của mỗi bạn nhé.', 'It is the same mat. Look at one step from each child.', V.TICK) // lỗi: số bước nhiều thì tưởng bước dài
    ], 'Cùng một quãng, bước càng ngắn thì càng nhiều bước.', 'For the same distance, shorter steps mean more steps.', FIG.steps),
    q('m1-lc-compare-tt12', 'what-if', 'm1-length-cm', 0, 'Đặt thước nằm dọc theo hộp. Thước có lọt vào hộp không?', 'Lay the ruler along the box. Will it fit inside?', [
      o('Không, dài quá', 'No, it is too long', 'Đúng rồi! Thước dài hơn hộp một cái kẹp.', 'Right! The ruler is one clip longer.', V.CROSS),
      o('Có, hộp to hơn', 'Yes, the box is big', 'Hộp dày hơn thật. Con đếm kẹp để so độ dài nhé.', 'The box is thicker. Count clips to compare the lengths.', V.TICK) // lỗi: nhìn hộp to thì tưởng dài
    ], 'Đo bằng cùng loại kẹp thì so được: 6 nhiều hơn 5.', 'With the same clips you can compare: 6 is more than 5.', FIG.fit),
    q('m1-lc-ruler-tt11', 'find-error', 'm1-length-cm', 0, 'Bi đặt băng giấy như tranh rồi đọc 6 cm. Bi đo đúng chưa?', 'Bi puts the strip like this and reads 6 cm. Is Bi right?', [
      o('Sai, dài hơn 6', 'No, longer than 6', 'Đúng rồi! Còn một khúc nằm trước vạch 0.', 'Right! A piece sticks out before 0.', V.CROSS),
      o('Đúng, tới số 6', 'Yes, it ends at 6', 'Con nhìn đầu bên trái. Nó có ở vạch 0 không?', 'Look at the left end. Is it at the 0 mark?', V.TICK) // lỗi: đặt ở mép thước, không ở vạch 0
    ], 'Đặt một đầu đúng vạch 0, không phải ở mép thước.', 'Start at the 0 mark, not at the end of the ruler.', FIG.edge),
    q('m1-lc-ruler-tt12', 'what-if', 'm1-length-cm', 1, 'Thước ngắn nên đặt hai lần. Băng giấy dài mấy xăng-ti-mét?', 'The ruler is short, so it is used twice. How long is the strip?', [
      o('8 cm', '8 cm', 'Đúng rồi! Lần đầu 5 cm, lần sau 3 cm nữa.', 'Right! 5 cm first, then 3 cm more.', cm2(8)),
      o('3 cm', '3 cm', 'Đó là khúc sau. Lần đo đầu được mấy xăng-ti-mét?', 'That is the second part. How much did you measure first?', cm2(3)) // lỗi: chỉ đọc số cuối
    ], 'Đo nối tiếp thì gộp hai lần đo: 5 + 3 = 8.', 'When you measure in two goes, add them: 5 + 3 = 8.', FIG.twice)
  ];

  KL.toan1BaiMoi18Drills = [
    { id: 'toan1-bm-so-100-6', title: { vi: 'Toán 1 · Luyện các số đến 100 (phần 6)', en: 'Maths 1 · Practise numbers to 100 (part 6)' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-cong-tru-100-6', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100 (phần 6)', en: 'Maths 1 · Practise adding and taking away to 100 (part 6)' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-gio-tuan-6', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần (phần 6)', en: 'Maths 1 · Practise clock times and days (part 6)' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-do-dai-6', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét (phần 6)', en: 'Maths 1 · Practise length and centimetres (part 6)' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi18Drills };
})(typeof window !== 'undefined' ? window : globalThis);
