/* Toán 1, luyện cho hai bài mới (cộng, trừ trong phạm vi 100; giờ đúng và các ngày trong tuần): 4 kĩ năng m1-ah-*, m1-cw-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-add-sub-100, lessons/m1-clock-week.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-2.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, kid = V.kid, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  /** Xâu 10 hạt nằm ngang. */
  function string10(x, y, c) { return '<g class="obj-ten">' + ln(x - 10, y, x + 154, y, '#475569', 3) + row(10, x, 16, y, function (a, b) { return dot(a, b, 7.5, c, INK, ' class="obj-in"'); }) + '</g>'; }
  /** Chồng 10 đồng xu, đáy ở y. */
  function stack(x, y) { return '<g class="obj-ten">' + row(10, 0, 1, 0, function (a, b, i) { return '<ellipse class="obj-in" cx="' + x + '" cy="' + (y - i * 7) + '" rx="17" ry="6" fill="#fde047" stroke="#a16207" stroke-width="2"/>'; }) + '</g>'; }
  /** Tờ 10 con tem, 2 hàng 5. */
  function sheet(x, y) { return '<g class="obj-ten">' + row(10, 0, 1, 0, function (a, b, i) { return box(x + (i % 5) * 15, y + (i < 5 ? 0 : 17), 13, 15, '#93c5fd', '#1e3a8a', 1, ' class="obj-in"'); }) + '</g>'; }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  /** Mặt đồng hồ đủ 12 số; góc hai kim tính bằng độ từ số 12. */
  function clock(cx, cy, r, hDeg, mDeg, size) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t, rn = r - size * 0.78, inner = rn - size * 0.65;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - 8, n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', 2.5); p = at(cx, cy, rn, n * 30); s += tx(p[0], p[1] + size * 0.35, n, size); }
    p = at(cx, cy, inner - 5, mDeg); t = at(cx, cy, inner * 0.6, hDeg);
    return s + ln(cx, cy, p[0], p[1], '#2563eb', 5, ' data-hand="long" data-deg="' + mDeg + '"') + ln(cx, cy, t[0], t[1], '#dc2626', 9, ' data-hand="short" data-deg="' + hDeg + '"') + dot(cx, cy, 5, INK);
  }
  /** Thẻ đồng hồ cỡ 240×180 như trong bài; ch: chữ A, B nếu có. */
  function clockPic(h, m, ch, vi, en) { return { svg: '<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="180" rx="16" fill="#f8fafc"/>' + clock(ch ? 146 : 120, 90, 84, h, m, 22) + (ch ? tx(32, 44, ch, 38) : '') + '</svg>', alt: { vi: vi, en: en } }; }
  /** Tờ lịch ghi tên một ngày. */
  function page(x, y, w, h, vi, en, size) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }

  var FIG = {};
  FIG.beads = fig(176, [34, 64, 94].map(function (y) { return string10(24, y, '#60a5fa'); }).join('') + row(2, 24, 24, 138, function (x, y) { return dot(x, y, 9, '#60a5fa', INK, ' class="obj-one"'); }) + ln(200, 18, 200, 158, '#cbd5e1', 3) + [34, 64].map(function (y) { return string10(226, y, '#fde047'); }).join('') + row(6, 226, 24, 138, function (x, y) { return dot(x, y, 9, '#fde047', INK, ' class="obj-one"'); }),
    'Bên trái có 3 xâu mười hạt xanh và 2 hạt xanh rời. Bên phải có 2 xâu mười hạt vàng và 6 hạt vàng rời.', 'On the left are 3 strings of ten blue beads and 2 single ones. On the right are 2 strings of ten yellow beads and 6 single ones.');
  FIG.coins = fig(196, row(4, 38, 44, 104, stack) + row(5, 34, 34, 154, function (x, y) { return dot(x, y, 13, '#fde047', '#a16207', ' class="obj-one"'); }) + ln(10, 178, 220, 178, '#92400e', 6) + box(246, 58, 138, 120, '#e7c9a0', '#92400e', 8) + row(3, 274, 41, 160, stack) + arr(206, 78, 240, 78),
    'Trên bàn có 4 chồng mười xu và 5 xu rời. Trong hộp đã có 3 chồng mười xu.', 'On the table are 4 stacks of ten coins and 5 single coins. In the box there are already 3 stacks of ten.');
  FIG.stamps = fig(186, box(12, 14, 310, 158, '#fef3c7', '#92400e', 10) + [0, 1].map(function (r) { return row(3, 30, 96, 30 + r * 44, sheet); }).join('') + row(9, 28, 31, 130, function (x, y, i) { return box(x, y, 20, 24, i > 4 ? '#fca5a5' : '#93c5fd', INK, 2, ' class="obj-one' + (i > 4 ? ' out' : '') + '"'); }) + box(178, 122, 128, 40, 'none', '#dc2626', 10, ' stroke-dasharray="7 6"') + arr(310, 142, 382, 142, '#dc2626'),
    'Khay có 6 tờ mười con tem và 9 con tem rời. 4 con tem rời màu đỏ được khoanh lại, mũi tên chỉ ra ngoài khay.', 'A tray holds 6 sheets of ten stamps and 9 single stamps. 4 single red stamps are circled, with an arrow leading out of the tray.');
  FIG.book = fig(190, box(18, 18, 148, 154, '#fb923c', '#9a3412', 8) + ln(34, 20, 34, 170, '#9a3412', 5) + tx(102, 92, 76, 52) + sw(102, 134, 'trang', 'pages', 28) + row(7, 192, 28, 24, function (x, y) { return box(x, y, 17, 66, '#d97706', '#92400e', 2, ' class="obj-ten"') + ln(x, y + 33, x + 17, y + 33, '#dc2626', 5); }) + row(6, 192, 20, 106, function (x, y) { return box(x, y, 6, 58, '#d97706', '#92400e', 1, ' class="obj-one"'); }),
    'Quyển truyện dày 76 trang. Bên cạnh là 7 bó chục và 6 que rời.', 'A storybook with 76 pages. Beside it are 7 tens and 6 single sticks.');
  FIG.board = fig(190, box(30, 16, 340, 118, '#166534', '#78350f', 8) + '<g fill="#fff">' + sw(200, 62, '2 giờ chiều', '2 o’clock', 34).replace(/fill="#0f172a"/g, 'fill="#fff"') + sw(200, 110, 'Vẽ tranh', 'Painting', 34).replace(/fill="#0f172a"/g, 'fill="#fff"') + '</g>' + ['#ef4444', '#facc15', '#22c55e', '#3b82f6'].map(function (c, i) { return box(150 + i * 28, 152, 16, 28, c, INK, 1) + path('M' + (150 + i * 28) + ' 152 L' + (158 + i * 28) + ' 140 L' + (166 + i * 28) + ' 152 Z', c, INK, 2); }).join(''),
    'Bảng của lớp ghi: 2 giờ chiều, vẽ tranh. Bên dưới có 4 cây bút sáp.', 'The class board says: 2 o’clock, painting. Below are 4 crayons.');
  FIG.eight = fig(216, clock(200, 108, 98, 240, 0, 26), 'Đồng hồ có kim ngắn chỉ số 8, kim dài chỉ số 12.', 'A clock with the short hand on 8 and the long hand on 12.');
  FIG.monday = fig(180, page(90, 16, 220, 148, 'Thứ Hai', 'Monday', 46), 'Tờ lịch hôm nay ghi Thứ Hai.', 'Today’s calendar page says Monday.');
  FIG.friday = fig(200, page(16, 36, 156, 128, 'Thứ Sáu', 'Friday', 30) + kid(222, 130, 1.5, '#fbbf24') + path('M262 90 L246 112 L284 106 Z', '#fff', INK, 2.5) + box(238, 14, 150, 92, '#fff', INK, 16) + path('M263 103 H283', 'none', '#fff', 6) + sw(313, 52, 'Ngày mai:', 'Tomorrow:', 26) + sw(313, 88, 'Thứ Năm', 'Thursday', 26),
    'Tờ lịch hôm nay ghi Thứ Sáu. Lan nói: “Ngày mai: Thứ Năm.”', 'Today’s calendar page says Friday. Lan says, “Tomorrow: Thursday.”');

  var ALL = [
    q('m1-ah-add-tt1', 'compute', 'm1-add-sub-100', 0, 'Gộp hai bên lại, có tất cả bao nhiêu hạt?', 'Put both sides together. How many beads are there?', [
      o('58 hạt', '58 beads', 'Đúng rồi! 5 xâu chục và 8 hạt rời.', 'Right! 5 tens and 8 ones.', num(58)),
      o('38 hạt', '38 beads', 'Con đếm lại số xâu mười hạt ở cả hai bên nhé.', 'Count the strings of ten again, on both sides.', num(38)) // lỗi: cộng hạt rời, quên cộng xâu chục
    ], '3 chục thêm 2 chục là 5 chục. 2 hạt thêm 6 hạt là 8 hạt.', '3 tens and 2 tens make 5 tens. 2 ones and 6 ones make 8 ones.', FIG.beads),
    q('m1-ah-add-tt2', 'explain', 'm1-add-sub-100', 1, 'Cất hết xu vào hộp, Minh nói: “Có 75 xu.” Đúng không?', 'All the coins go in the box. Minh says, “There are 75.” Is that right?', [
      o('Đúng, 75 xu', 'Yes, 75 coins', 'Đúng rồi! Thêm 3 chồng chục, 5 xu rời vẫn thế.', 'Right! There are 3 more tens. The 5 ones stay the same.', num(75)),
      o('Sai, 48 xu', 'No, 48 coins', 'Trong hộp là 3 xu lẻ hay 3 chồng? Mỗi chồng có mấy xu?', 'Are there 3 single coins in the box, or 3 stacks? How many are in a stack?', num(48)) // lỗi: cộng 3 chục như 3 đơn vị
    ], '4 chục thêm 3 chục là 7 chục. Còn 5 xu rời nữa.', '4 tens and 3 tens make 7 tens. There are 5 single coins too.', FIG.coins),
    q('m1-ah-sub-tt1', 'compute', 'm1-add-sub-100', 1, 'Lấy 4 con tem đỏ ra. Trong khay còn mấy con tem?', 'Take the 4 red stamps out. How many stamps are left on the tray?', [
      o('65 con tem', '65 stamps', 'Đúng rồi! 6 tờ chục còn nguyên, tem rời còn 5.', 'Right! All 6 tens stay, and 5 single stamps are left.', num(65)),
      o('29 con tem', '29 stamps', '4 con tem đỏ là tem rời hay tờ mười con? Con nhìn lại nhé.', 'Are the 4 red ones single stamps or sheets of ten? Look again.', num(29)) // lỗi: bớt 4 ở hàng chục
    ], '9 tem rời bớt 4 còn 5. Còn 6 tờ chục và 5 tem rời.', '9 ones take away 4 leaves 5. There are 6 tens and 5 ones.', FIG.stamps),
    q('m1-ah-sub-tt2', 'real-world', 'm1-add-sub-100', 0, 'Truyện dày 76 trang. Con đọc được 21 trang. Còn mấy trang?', 'The book has 76 pages. You have read 21. How many are left?', [
      o('55 trang', '55 pages', 'Đúng rồi! Bớt 2 chục, rồi bớt 1.', 'Right! Take away 2 tens, then 1 more.', num(55)),
      o('97 trang', '97 pages', 'Đọc rồi thì số trang còn lại nhiều lên hay ít đi?', 'Once you have read some, are there more pages left or fewer?', num(97)) // lỗi: cộng thay vì trừ
    ], '7 chục bớt 2 chục còn 5 chục. 6 bớt 1 còn 5.', '7 tens take away 2 tens is 5 tens. 6 take away 1 is 5.', FIG.book),
    q('m1-cw-clock-tt1', 'real-world', 'm1-clock-week', 1, 'Đồng hồ nào chỉ đúng giờ vẽ tranh?', 'Which clock shows painting time?', [
      o('Đồng hồ B', 'Clock B', 'Đúng rồi! Kim ngắn chỉ số giờ, kim dài chỉ số 12.', 'Right! The short hand shows the hour. The long hand is on 12.', clockPic(60, 0, 'B', 'Đồng hồ B: kim ngắn chỉ số 2, kim dài chỉ số 12.', 'Clock B: short hand on 2, long hand on 12.')),
      o('Đồng hồ A', 'Clock A', 'Kim nào cho con biết số giờ, kim ngắn hay kim dài?', 'Which hand tells you the hour, the short one or the long one?', clockPic(5, 60, 'A', 'Đồng hồ A: kim ngắn ở gần số 12, kim dài chỉ số 2.', 'Clock A: short hand near 12, long hand on 2.')) // lỗi: lẫn hai kim
    ], 'Lúc 2 giờ, kim ngắn chỉ số 2, kim dài chỉ số 12.', 'At 2 o’clock the short hand is on 2 and the long hand is on 12.', FIG.board),
    q('m1-cw-clock-tt2', 'what-if', 'm1-clock-week', 0, 'Bây giờ là 8 giờ sáng. Một giờ trước là mấy giờ?', 'It is 8 in the morning. What time was it one hour ago?', [
      o('7 giờ sáng', '7 in the morning', 'Đúng rồi! Kim ngắn lùi lại một số.', 'Right! The short hand goes back one number.', clockPic(210, 0, '', 'Đồng hồ có kim ngắn chỉ số 7.', 'A clock with the short hand on 7.')),
      o('9 giờ sáng', '9 in the morning', '“Trước” là đã qua hay sắp tới? Kim ngắn đi từ số nào đến số 8?', 'Does “ago” mean past or still to come? Which number comes before 8?', clockPic(270, 0, '', 'Đồng hồ có kim ngắn chỉ số 9.', 'A clock with the short hand on 9.')) // lỗi: lẫn trước với sau
    ], 'Một giờ trước thì kim ngắn còn ở số 7.', 'One hour ago the short hand was still on 7.', FIG.eight),
    q('m1-cw-week-tt1', 'explain', 'm1-clock-week', 0, 'Hôm nay là Thứ Hai. Hôm qua là ngày nào?', 'Today is Monday. What day was yesterday?', [
      o('Chủ nhật', 'Sunday', 'Đúng rồi! Hết tuần này lại sang tuần mới.', 'Right! One week ends and a new one begins.', dayPic('Chủ nhật', 'Sunday')),
      o('Thứ Ba', 'Tuesday', 'Hôm qua là ngày đã qua. Con đọc lại tên bảy ngày nhé.', 'Yesterday has already gone. Say the seven days again.', dayPic('Thứ Ba', 'Tuesday')) // lỗi: lẫn hôm qua với ngày mai
    ], 'Chủ nhật đứng ngay trước Thứ Hai của tuần sau.', 'Sunday comes just before Monday of the next week.', FIG.monday),
    q('m1-cw-week-tt2', 'explain', 'm1-clock-week', 1, 'Con nhìn tờ lịch hôm nay. Lan nói đúng không?', 'Look at today’s calendar page. Is Lan right?', [
      o('Sai, là Thứ Bảy', 'No, it is Saturday', 'Đúng rồi! Hết Thứ Sáu là sang ngày này.', 'Right! This day comes just after Friday.', dayPic('Thứ Bảy', 'Saturday')),
      o('Đúng, là Thứ Năm', 'Yes, it is Thursday', 'Con đọc: Thứ Tư, Thứ Năm, Thứ Sáu. Tiếp theo là ngày nào?', 'Say Wednesday, Thursday, Friday. What comes next?', dayPic('Thứ Năm', 'Thursday')) // lỗi: lẫn ngày mai với hôm qua
    ], 'Ngày mai là ngày đứng ngay sau hôm nay.', 'Tomorrow is the day just after today.', FIG.friday)
  ];

  KL.toan1BaiMoi2Drills = [
    { id: 'toan1-bm-cong-tru-100', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100', en: 'Maths 1 · Practise adding and taking away to 100' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-gio-tuan', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần', en: 'Maths 1 · Practise clock times and days' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi2Drills };
})(typeof window !== 'undefined' ? window : globalThis);
