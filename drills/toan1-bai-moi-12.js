/* Toán 1, luyện thêm cho bốn bài (các số đến 100; cộng, trừ trong phạm vi 100; giờ đúng và ngày trong tuần; độ dài): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt7, -tt8), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-100, m1-add-sub-100, m1-clock-week, m1-length-cm.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-14.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function sheet(x, y, w, h, inner) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + inner; }
  function page(x, y, w, h, vi, en, size) { return sheet(x, y, w, h, sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size)); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }
  function letter(l) { return pic(box(20, 24, 120, 72, '#dbeafe', '#1e3a8a', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  function ball(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function swim(x, y) { return '<g class="obj-boi">' + dot(x, y - 6, 15, '#fb923c', '#9a3412') + dot(x, y - 6, 6, '#f8fafc', '#9a3412') + path('M' + (x - 30) + ' ' + (y + 14) + ' q7 -8 15 0 t15 0 t15 0 t15 0', 'none', '#0284c7', 4) + '</g>'; }
  var DAYS = [['Thứ Hai', 'Mon'], ['Thứ Ba', 'Tue'], ['Thứ Tư', 'Wed'], ['Thứ Năm', 'Thu'], ['Thứ Sáu', 'Fri'], ['Thứ Bảy', 'Sat'], ['Chủ nhật', 'Sun']];
  function dayBox(i, on, now) { var x = 10 + (i % 3) * 128, y = 12 + Math.floor(i / 3) * 90; return '<g data-ngay="' + (i + 2) + '"' + (now ? ' data-nay="1"' : '') + '>' + box(x, y, 124, 86, now ? '#fef08a' : '#fff', now ? '#dc2626' : INK, 6) + sw(x + 62, y + 29, DAYS[i][0], DAYS[i][1], 26) + (on ? swim(x + 62, y + 60) : '') + '</g>'; }
  function brush(x1, x2, y) { return box(x1, y - 6, x2 - x1 - 34, 12, '#fbbf24', '#92400e', 5) + box(x2 - 38, y - 8, 14, 16, '#cbd5e1', '#475569', 2) + path('M' + (x2 - 24) + ' ' + (y - 9) + ' Q' + (x2 - 8) + ' ' + (y - 10) + ' ' + x2 + ' ' + y + ' Q' + (x2 - 8) + ' ' + (y + 10) + ' ' + (x2 - 24) + ' ' + (y + 9) + ' Z', '#7c3aed', '#4c1d95'); }
  function pencil(x1, x2, y) { return box(x1, y - 9, 14, 18, '#f9a8d4', '#9d174d', 3) + box(x1 + 14, y - 9, x2 - x1 - 34, 18, '#4ade80', '#166534', 0) + path('M' + (x2 - 20) + ' ' + (y - 9) + ' L' + x2 + ' ' + y + ' L' + (x2 - 20) + ' ' + (y + 9) + ' Z', '#fde68a', '#166534'); }
  function clip(x1, x2, y) { var w = x2 - x1; return path('M' + (x1 + 22) + ' ' + (y + 8) + ' H' + (x2 - 13) + ' a8 8 0 0 0 0 -16 H' + (x1 + 12) + ' a11 11 0 0 0 0 22 H' + (x2 - 24), 'none', '#2563eb', 4); }
  /** Vỉ cúc áo: 10 cúc. */
  function dotBtn(x, y, r, cls) { return '<g class="obj-' + cls + '">' + dot(x, y, r, '#f87171', '#7f1d1d') + '<circle cx="' + (x - r * 0.3) + '" cy="' + y + '" r="1.6" fill="#7f1d1d"/><circle cx="' + (x + r * 0.3) + '" cy="' + y + '" r="1.6" fill="#7f1d1d"/></g>'; }
  function btnCard(x, y) { return '<g class="obj-ten">' + box(x, y, 50, 112, '#fff', '#475569', 5) + row(10, 0, 1, 0, function (a, b, i) { return dotBtn(x + 14 + (i % 2) * 22, y + 14 + Math.floor(i / 2) * 21, 8, 'in'); }) + '</g>'; }
  function cell(x, y, n, c) { return box(x, y, 78, 66, c, INK, 6) + tx(x + 39, y + 47, n, 38); }
  function candy(x, y, w, hh, n, c, e) { return '<g data-tui="' + n + '">' + path('M' + (x - w * 0.3) + ' ' + (y - hh / 2) + ' H' + (x + w * 0.3) + ' L' + (x + w * 0.42) + ' ' + (y - hh / 2 - 16) + ' H' + (x - w * 0.42) + ' Z', c, e, 3) + box(x - w / 2, y - hh / 2, w, hh, c, e, 14) + box(x - 34, y - 26, 68, 52, '#fff', e, 6) + tx(x, y + 14, n, 40) + '</g>'; }
  function board(x, l, off) { return '<g data-bang="' + l + ',' + off + '">' + box(x, 10, 160, 142, '#14532d', '#78350f', 6) + tx(x + 72, 56, 5, 42, '#fff') + tx(x + 112, 56, 2, 42, '#fff') + tx(x + 30, 82, '+', 38, '#fff') + tx(x + (off ? 72 : 112), 104, 4, 42, '#fde047') + ln(x + 40, 118, x + 136, 118, '#fff', 4) + '</g>' + tx(x + 80, 188, l, 32); }
  function basket(x, n, c, e, leaf) { return '<g data-gio-qua="' + n + '">' + [-34, 0, 34].map(function (d) { return dot(x + d, 44 - (d ? 0 : 8), 21, c, e) + (leaf ? path('M' + (x + d) + ' ' + (24 - (d ? 0 : 8)) + ' q10 -14 16 -6 q-4 10 -16 6', '#4ade80', '#166534', 2) : ln(x + d, 24 - (d ? 0 : 8), x + d + 3, 13 - (d ? 0 : 8), '#78350f', 4)); }).join('') + path('M' + (x - 70) + ' 56 H' + (x + 70) + ' L' + (x + 54) + ' 136 H' + (x - 54) + ' Z', '#d6a36a', '#92400e', 3) + box(x - 38, 68, 76, 52, '#fff', '#92400e', 6) + tx(x, 109, n, 42) + '</g>'; }
  function crate(x, y, w, n) { return box(x, y, w, 72, '#d6a36a', '#92400e', 5) + (n ? tx(x + w / 2, y + 51, n, 42) : ''); }
  function moonAt(x, y, r, sky) { return dot(x, y, r, '#fde68a', '#fde68a') + dot(x + r * 0.5, y - r * 0.2, r * 0.85, sky, sky); }
  function sunAt(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += ln(x + (r + 5) * Math.cos(a), y + (r + 5) * Math.sin(a), x + (r + 11) * Math.cos(a), y + (r + 11) * Math.sin(a), '#f59e0b', 4); } return s + dot(x, y, r, '#fde047', '#ca8a04'); }
  function sceneClock(x, l, night) { return '<g data-tranh="' + l + ',' + (night ? 'toi' : 'sang') + '">' + box(x, 6, 186, 214, night ? '#1e293b' : '#e0f2fe', INK, 8) + (night ? moonAt(x + 26, 30, 14, '#1e293b') : sunAt(x + 26, 28, 11)) + handClock(x + 95, 130, 86, 12, 7, 26) + '</g>' + tx(x + 93, 252, l, 32); }
  /** Mặt đồng hồ, hai kim đặt tự do: long và short là số mà kim chỉ vào. */
  function handClock(cx, cy, r, long, short, size, few) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, a, b;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - size * 0.78, n * 30); s += !few || n === 12 || n === 4 ? tx(p[0], p[1] + size * 0.35, n, size) : dot(p[0], p[1], 2.5, INK, INK); }
    a = at(cx, cy, r - size * 1.43, long * 30); b = at(cx, cy, r * 0.36, short * 30);
    return '<g data-kim="' + long + ',' + short + '">' + s + ln(cx, cy, a[0], a[1], '#2563eb', 5) + ln(cx, cy, b[0], b[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function ant(x, y) { return dot(x - 11, y, 6, INK) + dot(x, y, 5, INK) + dot(x + 11, y, 7, INK) + path('M' + (x - 8) + ' ' + y + ' l-5 11 M' + x + ' ' + y + ' v12 M' + (x + 7) + ' ' + y + ' l5 11 M' + (x + 15) + ' ' + (y - 5) + ' l7 -8', 'none', INK, 2.5); }
  function cake(x, y) { return path('M' + (x - 22) + ' ' + (y + 14) + ' V' + (y - 4) + ' L' + (x + 22) + ' ' + (y - 14) + ' V' + (y + 14) + ' Z', '#fde68a', '#92400e', 3) + ln(x - 22, y + 4, x + 22, y + 1, '#f472b6', 6); }
  function strip(x1, x2, y) { return box(x1, y - 13, x2 - x1, 26, '#f87171', '#7f1d1d', 2); }
  function roll(x, y, s) { return g(x, y, s, dot(0, 0, 32, '#f87171', '#7f1d1d') + path('M0 0 q8 -8 12 2 q2 16 -14 16 q-20 -2 -18 -22 q4 -20 26 -18 q18 4 18 22', 'none', '#7f1d1d', 3.5) + path('M-8 31 H44', 'none', '#7f1d1d', 8)); }
  function rule2(x0, y, u, a, b, broken) { var s = broken ? path('M' + (x0 - 14) + ' ' + y + ' l8 14 l-10 12 l9 14 l-7 14 H' + (x0 + (b - a) * u + 20) + ' V' + y + ' Z', '#fef9c3', '#a16207', 3) : box(x0 - 14, y, (b - a) * u + 34, 54, '#fef9c3', '#a16207', 5), i; for (i = a; i <= b; i++) s += ln(x0 + (i - a) * u, y + 2, x0 + (i - a) * u, y + 14, INK, 2.5) + tx(x0 + (i - a) * u, y + 42, i, 26); return s; }
  function hopPic(n) { return pic(cell(41, 27, n, '#fff'), 'Ô số ' + n + '.', 'Square ' + n + '.'); }

  var FIG = {};
  FIG.buttons = fig(156, box(8, 8, 384, 140, '#bbf7d0', '#15803d', 12) + row(8, 0, 1, 0, function (a, b, i) { return dotBtn(38 + (i % 2) * 32 + (i % 4 > 1 ? 4 : 0), 32 + Math.floor(i / 2) * 30, 11, 'one'); }) + row(3, 190, 62, 22, function (x, y) { return btnCard(x, y); }),
    'Bên trái có 8 cúc áo rời. Bên phải có 3 vỉ, mỗi vỉ 10 cúc.', 'On the left are 8 loose buttons. On the right are 3 cards of 10 buttons.');
  FIG.hops = fig(150, '<g data-tu="33" data-buoc="10,10">' + cell(16, 72, 33, '#fde047') + cell(161, 72, '', '#fff') + cell(306, 72, '?', '#fff') + arr(62, 62, 192, 62) + arr(208, 62, 338, 62) + tx(127, 42, '+ 10', 34) + tx(273, 42, '+ 10', 34) + '</g>',
    'Ô đầu ghi 33. Mũi tên thứ nhất ghi cộng 10, mũi tên thứ hai cũng ghi cộng 10. Ô cuối có dấu hỏi.', 'The first square says 33. Two arrows each say plus 10. The last square has a question mark.');
  FIG.sweets = fig(176, candy(110, 98, 170, 100, 29, '#fca5a5', '#991b1b') + candy(302, 112, 104, 72, 41, '#93c5fd', '#1e3a8a'),
    'Túi đỏ to ghi 29. Túi xanh nhỏ ghi 41.', 'A big red bag says 29. A small blue bag says 41.');
  FIG.secret = fig(130, '<g data-giua="65,72">' + cell(24, 32, 65, '#fff') + '<g>' + box(150, 18, 100, 92, '#fde047', '#a16207', 8) + tx(200, 82, '?', 52) + '</g>' + cell(298, 32, 72, '#fff') + '</g>',
    'Bên trái là thẻ 65, bên phải là thẻ 72. Ở giữa là chiếc hộp có dấu hỏi.', 'Card 65 is on the left and card 72 on the right. Between them is a box with a question mark.');
  FIG.column = fig(202, board(28, 'A', 0) + board(212, 'B', 1),
    'Bảng A viết số 4 thẳng dưới số 2 của 52. Bảng B viết số 4 thẳng dưới số 5 của 52.', 'Board A has the 4 under the 2 of 52. Board B has the 4 under the 5 of 52.');
  FIG.ways = fig(178, '<g data-cach="30+10+2+4,32+10+4">' + box(12, 10, 182, 158, '#fff', INK, 8) + tx(103, 66, '30 + 10', 36) + tx(103, 112, '2 + 4', 36) + sw(103, 152, 'rồi gộp lại', 'then join', 28) + box(206, 10, 182, 158, '#fff', INK, 8) + tx(297, 66, '32 + 10', 36) + sw(297, 112, 'rồi thêm 4', 'then add 4', 32) + '</g>',
    'Cách bên trái: 30 cộng 10, 2 cộng 4, rồi gộp lại. Cách bên phải: 32 cộng 10, rồi thêm 4.', 'The left way: 30 plus 10, 2 plus 4, then join them. The right way: 32 plus 10, then add 4.');
  FIG.fruit = fig(150, basket(108, 56, '#fb923c', '#9a3412', true) + basket(292, 21, '#bef264', '#3f6212', false),
    'Giỏ cam ghi 56. Giỏ lê ghi 21.', 'The orange basket says 56. The pear basket says 21.');
  FIG.inout = fig(164, '<g data-hop="54" data-vao="12" data-ra="12">' + crate(12, 78, 104, 54) + crate(148, 78, 104, 0) + crate(284, 78, 104, 0) + tx(336, 129, '?', 42) + tx(168, 44, '+ 12', 34) + arr(222, 18, 222, 70) + tx(312, 44, '– 12', 34) + arr(366, 70, 366, 18) + '</g>',
    'Lúc đầu hộp có 54 mảnh. Sau đó bỏ thêm 12 mảnh vào, rồi lấy ra 12 mảnh.', 'The box starts with 54 pieces. Then 12 go in, and then 12 come out.');
  FIG.seven = fig(262, sceneClock(10, 'A', false) + sceneClock(204, 'B', true),
    'Hai đồng hồ đều có kim ngắn chỉ số 7, kim dài chỉ số 12. Tranh A có mặt trời. Tranh B có mặt trăng.', 'Both clocks have the short hand on 7 and the long hand on 12. Picture A shows the sun. Picture B shows the moon.');
  FIG.swapped = fig(222, handClock(200, 111, 102, 4, 12, 28),
    'Kim ngắn màu đỏ chỉ số 12. Kim dài màu xanh chỉ số 4.', 'The short red hand points to 12. The long blue hand points to 4.');
  FIG.free = fig(224, box(6, 6, 388, 212, '#fff', INK, 8) + tx(240, 38, 'An', 30) + tx(340, 38, 'Bi', 30) + ln(6, 50, 394, 50, INK, 2.5) + ln(190, 6, 190, 218, INK, 2.5) + ln(290, 6, 290, 218, INK, 2.5) + [[3, 0, 1], [4, 1, 0], [5, 0, 0], [6, 1, 1]].map(function (t, i) { var y = 50 + i * 42; return '<g data-hang="' + (t[0] + 2) + ',' + t[1] + ',' + t[2] + '">' + (i ? ln(6, y, 394, y, '#94a3b8', 2) : '') + sw(98, y + 31, DAYS[t[0]][0], DAYS[t[0]][1], 28) + (t[1] ? ball(240, y + 21, 14) : '') + (t[2] ? ball(340, y + 21, 14) : '') + '</g>'; }).join(''),
    'Bảng lịch đá bóng. An đá bóng Thứ Sáu và Chủ nhật. Bi đá bóng Thứ Năm và Chủ nhật. Các ô khác để trống.', 'A football timetable. An plays on Friday and Sunday. Bi plays on Thursday and Sunday. The other boxes are empty.');
  FIG.week = fig(288, DAYS.map(function (d, i) { return dayBox(i, false, i === 3); }).join(''),
    'Bảy ô từ Thứ Hai đến Chủ nhật. Ô Thứ Năm tô vàng, viền đỏ: đó là hôm nay.', 'Seven boxes from Monday to Sunday. Thursday is yellow with a red edge: that is today.');
  FIG.paths = fig(186, box(6, 6, 388, 174, '#f7fee7', '#4d7c0f', 12) + '<g data-duong="thang,vong">' + ln(64, 60, 330, 60, '#2563eb', 9) + path('M56 74 C70 190 170 176 190 120 C206 80 240 100 250 134 C264 176 340 168 348 78', 'none', '#f97316', 9) + '</g>' + ant(40, 58) + cake(352, 58),
    'Từ con kiến tới miếng bánh có hai đường. Đường xanh thẳng. Đường cam uốn vòng.', 'Two paths go from the ant to the cake. The blue path is straight. The orange path bends round.');
  FIG.roll = fig(148, strip(20, 236, 74) + arr(250, 74, 292, 74) + roll(334, 74, 1.05),
    'Bên trái là dải giấy đỏ trải thẳng. Bên phải, dải giấy ấy đã cuộn tròn lại.', 'On the left is a red paper strip laid out flat. On the right, the same strip is rolled up.');
  FIG.broken = fig(150, span('kep', 3, 11, clip(34, 34 + 8 * 37, 48)) + ln(34, 58, 34, 82, '#dc2626', 2.5, ' stroke-dasharray="5 4"') + ln(330, 58, 330, 82, '#dc2626', 2.5, ' stroke-dasharray="5 4"') + rule2(34, 84, 37, 3, 12, true),
    'Thước gãy, chỉ còn từ vạch 3 đến vạch 12. Kẹp giấy bắt đầu ở vạch 3 và hết ở vạch 11.', 'A broken ruler that shows only 3 to 12. The clip starts at 3 and ends at 11.');
  FIG.two = fig(164, span('but', 0, 7, pencil(28, 28 + 7 * 38, 26)) + span('co', 3, 9, brush(28 + 3 * 38, 28 + 9 * 38, 68)) + rule2(28, 98, 38, 0, 9, false) + [[0, 26], [7, 26], [3, 68], [9, 68]].map(function (p) { return ln(28 + p[0] * 38, p[1] + 12, 28 + p[0] * 38, 98, '#dc2626', 2, ' stroke-dasharray="4 5"'); }).join(''),
    'Bút chì từ vạch 0 đến vạch 7. Cọ vẽ từ vạch 3 đến vạch 9.', 'The pencil goes from 0 to 7. The paintbrush goes from 3 to 9.');

  var ALL = [
    q('m1-nh-tens-tt7', 'compute', 'm1-numbers-100', 1, 'Trên thảm có tất cả mấy cúc áo?', 'How many buttons are on the mat?', [
      o('38 cúc', '38 buttons', 'Đúng rồi! 3 chục và 8 cúc rời.', 'Right! 3 tens and 8 loose ones.', num(38)),
      o('83 cúc', '83 buttons', 'Con đếm số vỉ trước. Có mấy vỉ 10 cúc?', 'Count the cards first. How many cards of 10?', num(83)) // lỗi: đọc từ trái sang phải nên đảo chục với lẻ
    ], 'Chục nằm bên nào cũng vẫn là chục.', 'Tens are still tens, whichever side they are on.', FIG.buttons),
    q('m1-nh-tens-tt8', 'compute', 'm1-numbers-100', 0, 'Con nhảy theo hai mũi tên. Con dừng ở ô số mấy?', 'Jump along both arrows. Which square do you land on?', [
      o('Ô số 53', 'Square 53', 'Đúng rồi! 33, rồi 43, rồi 53.', 'Right! 33, then 43, then 53.', hopPic(53)),
      o('Ô số 35', 'Square 35', 'Mỗi mũi tên thêm mấy? Số chục hay số lẻ thay đổi?', 'How much does each arrow add? Do the tens or the ones change?', hopPic(35)) // lỗi: thêm 2 chục lại cộng vào số lẻ
    ], 'Thêm một chục thì số chục tăng 1, số lẻ giữ nguyên.', 'Adding ten makes the tens go up by 1. The ones stay the same.', FIG.hops),
    q('m1-nh-compare-tt7', 'explain', 'm1-numbers-100', 1, 'Số trên túi là số kẹo. Túi nào nhiều kẹo hơn?', 'The number tells how many sweets. Which bag has more?', [
      o('Túi xanh', 'Blue bag', 'Đúng rồi! 4 chục nhiều hơn 2 chục.', 'Right! 4 tens is more than 2 tens.', pic(candy(80, 68, 104, 72, 41, '#93c5fd', '#1e3a8a'), 'Túi xanh ghi 41.', 'The blue bag, 41.')),
      o('Túi đỏ', 'Red bag', 'Túi này to hơn. Con so số ghi trên hai túi xem.', 'This bag is bigger. Now compare the two numbers.', pic(candy(80, 66, 132, 76, 29, '#fca5a5', '#991b1b'), 'Túi đỏ ghi 29.', 'The red bag, 29.')) // lỗi: chọn túi to hơn hoặc số có 9 lẻ
    ], 'Túi to chưa chắc nhiều kẹo. Con nhìn số.', 'A bigger bag may not hold more. Check the number.', FIG.sweets),
    q('m1-nh-compare-tt8', 'explain', 'm1-numbers-100', 0, 'Số trong hộp lớn hơn 65 và bé hơn 72. Đó là số nào?', 'The number in the box is more than 65 and less than 72. Which is it?', [
      o('Số 69', '69', 'Đúng rồi! 69 đứng sau 65 và trước 72.', 'Right! 69 comes after 65 and before 72.', num(69)),
      o('Số 75', '75', 'Số này lớn hơn 65 rồi. Nó có bé hơn 72 không?', 'It is more than 65. Is it less than 72?', num(75)) // lỗi: chỉ kiểm một trong hai điều
    ], 'Phải đúng cả hai điều thì mới là số trong hộp.', 'Both clues must be true.', FIG.secret),
    q('m1-ah-add-tt7', 'explain', 'm1-add-sub-100', 0, 'Tính 52 cộng 4. Bảng nào viết số 4 đúng chỗ?', 'Work out 52 plus 4. Which board has the 4 in the right place?', [
      o('Bảng A', 'Board A', 'Đúng rồi! 4 que rời gộp với 2 que rời.', 'Right! 4 ones go with 2 ones.', letter('A')),
      o('Bảng B', 'Board B', 'Ở bảng này số 4 đứng dưới số 5. Số 5 là 5 gì?', 'Here the 4 sits under the 5. What does the 5 stand for?', letter('B')) // lỗi: viết số có một chữ số thẳng cột chục
    ], 'Số lẻ viết thẳng cột với số lẻ.', 'Ones are written under ones.', FIG.column),
    q('m1-ah-add-tt8', 'explain', 'm1-add-sub-100', 1, 'Hai cách tính 32 cộng 14. Lan nói: “Ra bằng nhau.” Đúng không?', 'Two ways to work out 32 plus 14. Lan says, “They give the same answer.” Is that right?', [
      o('Đúng, đều là 46', 'Yes, both give 46', 'Đúng rồi! Cả hai cách đều cộng đủ 14.', 'Right! Both ways add all of the 14.', num(46)),
      o('Sai, khác nhau', 'No, they are different', 'Con tính từng cách: 40 với 6. Rồi 42 thêm 4.', 'Try each way: 40 and 6. Then 42 and 4 more.', pic(box(10, 34, 62, 54, '#fff', INK, 6) + tx(41, 74, '?', 38) + box(88, 34, 62, 54, '#fde047', INK, 6) + tx(119, 74, '?', 38), 'Hai kết quả khác nhau.', 'Two different answers.')) // lỗi: nghĩ làm khác cách thì ra số khác
    ], '14 là 10 và 4. Cộng phần nào trước cũng được.', '14 is 10 and 4. You can add either part first.', FIG.ways),
    q('m1-ah-sub-tt7', 'compute', 'm1-add-sub-100', 1, 'Số cam nhiều hơn số lê mấy quả?', 'How many more oranges than pears are there?', [
      o('35 quả', '35 more', 'Đúng rồi! 56 trừ 21 bằng 35.', 'Right! 56 take away 21 is 35.', num(35)),
      o('77 quả', '77 more', 'Số này là gộp cả cam và lê. Bài hỏi hơn mấy quả.', 'That is all the fruit together. The question asks how many more.', num(77)) // lỗi: nghe chữ nhiều hơn thì cộng
    ], 'Muốn biết hơn mấy, con lấy số lớn trừ số bé.', 'To find how many more, take the smaller from the bigger.', FIG.fruit),
    q('m1-ah-sub-tt8', 'compute', 'm1-add-sub-100', 0, 'Hộp có 54 mảnh. Bỏ vào 12, rồi lấy ra 12. Còn mấy mảnh?', 'The box has 54 pieces. 12 go in, then 12 come out. How many are left?', [
      o('54 mảnh', '54 pieces', 'Đúng rồi! Thêm bao nhiêu lại bớt bấy nhiêu.', 'Right! What went in came out again.', num(54)),
      o('66 mảnh', '66 pieces', 'Đó là lúc vừa bỏ thêm vào. Sau đó còn việc gì nữa?', 'That is after adding. What happened next?', num(66)) // lỗi: làm một bước rồi dừng
    ], 'Thêm 12 rồi bớt 12 thì trở về số lúc đầu.', 'Add 12, then take away 12, and you are back at the start.', FIG.inout),
    q('m1-cw-clock-tt7', 'explain', 'm1-clock-week', 1, 'Tranh nào vẽ lúc 7 giờ tối?', 'Which picture shows 7 o’clock in the evening?', [
      o('Tranh B', 'Picture B', 'Đúng rồi! Trời tối và có trăng.', 'Right! It is dark and the moon is out.', letter('B')),
      o('Tranh A', 'Picture A', 'Đồng hồ này cũng chỉ 7 giờ. Con nhìn lên trời xem.', 'This clock says 7 too. Now look at the sky.', letter('A')) // lỗi: chỉ nhìn đồng hồ mà không nhìn trời
    ], 'Một ngày có hai lần 7 giờ: buổi sáng và buổi tối.', 'A day has two 7 o’clocks: one in the morning, one in the evening.', FIG.seven),
    q('m1-cw-clock-tt8', 'explain', 'm1-clock-week', 0, 'Minh vẽ đồng hồ này rồi nói: “4 giờ đúng.” Đúng không?', 'Minh draws this clock and says, “It is 4 o’clock.” Is that right?', [
      o('Sai, kim bị ngược', 'No, hands swapped', 'Đúng rồi! 4 giờ thì kim ngắn chỉ số 4.', 'Right! At 4 o’clock the short hand is on 4.', pic(handClock(80, 60, 58, 12, 4, 26, true), 'Kim ngắn chỉ số 4, kim dài chỉ số 12.', 'The short hand is on 4 and the long hand on 12.')),
      o('Đúng, kim chỉ 4', 'Yes, one shows 4', 'Kim nào đang chỉ số 4? Kim dài hay kim ngắn?', 'Which hand is on 4? The long one or the short one?', pic(handClock(80, 60, 58, 4, 12, 26, true), 'Kim dài chỉ số 4, kim ngắn chỉ số 12.', 'The long hand is on 4 and the short hand on 12.')) // lỗi: không phân biệt kim giờ với kim phút
    ], 'Giờ đúng: kim dài ở số 12, kim ngắn chỉ giờ.', 'At o’clock times the long hand is on 12. The short hand shows the hour.', FIG.swapped),
    q('m1-cw-week-tt7', 'explain', 'm1-clock-week', 0, 'Ô trống là ngày rảnh. Ngày nào cả An và Bi cùng rảnh?', 'An empty box means a free day. Which day are both An and Bi free?', [
      o('Thứ Bảy', 'Saturday', 'Đúng rồi! Hàng này cả hai ô đều trống.', 'Right! Both boxes in this row are empty.', dayPic('Thứ Bảy', 'Saturday')),
      o('Thứ Sáu', 'Friday', 'Hôm đó Bi rảnh. Còn ô của An thì sao?', 'Bi is free that day. What about An’s box?', dayPic('Thứ Sáu', 'Friday')) // lỗi: chỉ dò cột của một bạn
    ], 'Muốn hẹn nhau thì cả hai cùng phải rảnh.', 'To meet up, both friends must be free.', FIG.free),
    q('m1-cw-week-tt8', 'explain', 'm1-clock-week', 1, 'Hôm nay là ô vàng. Hôm kia, trước hôm qua một ngày, là thứ mấy?', 'Today is yellow. Which day was the day before yesterday?', [
      o('Thứ Ba', 'Tuesday', 'Đúng rồi! Lùi hai ngày từ Thứ Năm.', 'Right! Go back two days from Thursday.', dayPic('Thứ Ba', 'Tuesday')),
      o('Thứ Tư', 'Wednesday', 'Đây là hôm qua. Con lùi thêm một ngày nữa nhé.', 'That was yesterday. Go back one more day.', dayPic('Thứ Tư', 'Wednesday')) // lỗi: lùi một ngày rồi dừng
    ], 'Hôm nay, hôm qua, hôm kia: mỗi lần lùi một ngày.', 'Today, yesterday, the day before: each step goes back one day.', FIG.week),
    q('m1-lc-compare-tt7', 'explain', 'm1-length-cm', 0, 'Kiến đi tới miếng bánh. Đường nào dài hơn?', 'The ant walks to the cake. Which path is longer?', [
      o('Đường cam', 'Orange path', 'Đúng rồi! Kéo thẳng ra thì nó dài hơn đường xanh.', 'Right! Pulled straight, it is longer than the blue one.', pic(path('M16 34 C24 116 66 104 76 70 C84 44 104 56 108 78 C116 106 142 96 146 40', 'none', '#f97316', 9), 'Đường cam uốn vòng.', 'The bending orange path.')),
      o('Đường xanh', 'Blue path', 'Con dò ngón tay theo hai đường. Đường nào dò lâu hơn?', 'Trace both paths with a finger. Which takes longer?', pic(ln(14, 60, 146, 60, '#2563eb', 9), 'Đường xanh thẳng.', 'The straight blue path.')) // lỗi: thấy hai đường cùng đầu cùng cuối thì khó so
    ], 'Hai đường cùng chỗ đi, chỗ tới, nhưng đường thẳng ngắn nhất.', 'Both paths start and end together, but the straight one is shortest.', FIG.paths),
    q('m1-lc-compare-tt8', 'explain', 'm1-length-cm', 1, 'Dải giấy đã cuộn lại. Hà nói: “Mở ra vẫn dài như cũ.” Đúng không?', 'The strip is rolled up. Ha says, “Unrolled, it is as long as before.” Is that right?', [
      o('Đúng, vẫn vậy', 'Yes, the same', 'Đúng rồi! Cuộn lại không làm mất giấy.', 'Right! Rolling does not take any paper away.', pic(strip(14, 146, 60), 'Dải giấy trải thẳng.', 'The strip laid out flat.')),
      o('Sai, ngắn đi', 'No, it is shorter', 'Cuộn nhìn nhỏ. Nhưng có ai cắt bớt giấy không?', 'It looks small. But did anyone cut any off?', pic(strip(50, 110, 60), 'Dải giấy ngắn.', 'A short strip.')) // lỗi: thấy cuộn nhỏ nên nghĩ ngắn đi
    ], 'Chỉ khi cắt bớt thì dải giấy mới ngắn đi.', 'The strip gets shorter only if you cut it.', FIG.roll),
    q('m1-lc-ruler-tt7', 'compute', 'm1-length-cm', 1, 'Thước bị gãy đầu. Cái kẹp dài mấy xăng-ti-mét?', 'The ruler is broken at one end. How many centimetres long is the clip?', [
      o('8 cm', '8 cm', 'Đúng rồi! Từ vạch 3 đến vạch 11 có 8 khoảng.', 'Right! There are 8 gaps from 3 to 11.', num(8)),
      o('11 cm', '11 cm', 'Đó là số ở đầu phải. Đầu trái có ở vạch 0 không?', 'That is the number at the right end. Is the left end at 0?', num(11)) // lỗi: đọc số ở đầu phải
    ], 'Thước gãy vẫn đo được: con đếm các khoảng.', 'A broken ruler still works: count the gaps.', FIG.broken),
    q('m1-lc-ruler-tt8', 'compute', 'm1-length-cm', 0, 'Bút chì và cọ vẽ, cái nào dài hơn?', 'Which is longer, the pencil or the brush?', [
      o('Bút chì', 'The pencil', 'Đúng rồi! Bút dài 7, cọ dài 6 xăng-ti-mét.', 'Right! The pencil is 7 cm and the brush is 6 cm.', pic(pencil(12, 148, 60), 'Bút chì.', 'The pencil.')),
      o('Cọ vẽ', 'The brush', 'Đầu phải của cọ ở vạch 9. Nhưng cọ bắt đầu ở vạch nào?', 'The brush ends at 9. But where does it start?', pic(brush(12, 148, 60), 'Cọ vẽ.', 'The brush.')) // lỗi: chỉ nhìn đầu phải nằm ở số lớn hơn
    ], 'Hai vật không bắt đầu cùng chỗ thì con đếm khoảng.', 'If two things start at different places, count the gaps.', FIG.two)
  ];

  KL.toan1BaiMoi12Drills = [
    { id: 'toan1-bm-so-100-4', title: { vi: 'Toán 1 · Luyện các số đến 100 (phần 4)', en: 'Maths 1 · Practise numbers to 100 (part 4)' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-cong-tru-100-4', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100 (phần 4)', en: 'Maths 1 · Practise adding and taking away to 100 (part 4)' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-gio-tuan-4', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần (phần 4)', en: 'Maths 1 · Practise clock times and days (part 4)' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-do-dai-4', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét (phần 4)', en: 'Maths 1 · Practise length and centimetres (part 4)' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi12Drills };
})(typeof window !== 'undefined' ? window : globalThis);
