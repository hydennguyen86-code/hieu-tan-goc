/* Toán 1, luyện thêm cho bốn bài (các số đến 100; cộng, trừ trong phạm vi 100; giờ đúng và ngày trong tuần; độ dài): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-100, m1-add-sub-100, m1-clock-week, m1-length-cm.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-6.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, kid = V.kid, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function one(cls, s) { return '<g class="obj-' + cls + '">' + s + '</g>'; }
  function dash(x, y, w, h, c) { return box(x, y, w, h, 'none', c, 10, ' stroke-dasharray="7 6"'); }

  /* ---------- vật xếp theo chục ---------- */
  /** Bó 10 que, bề ngang 38. */
  function bundle(x, y, h) { return one('ten', row(10, x, 3.8, y, function (a, b) { return '<rect class="obj-in" x="' + a.toFixed(1) + '" y="' + b + '" width="3.2" height="' + h + '" rx="1.5" fill="#d97706"/>'; }) + '<rect x="' + (x - 2) + '" y="' + (y + h / 2 - 4) + '" width="42" height="8" rx="3" fill="#dc2626"/>'); }
  function stick(x, y, h, out) { return '<rect class="obj-one' + (out ? ' out' : '') + '" x="' + x + '" y="' + y + '" width="6" height="' + h + '" rx="2" fill="#d97706"/>'; }
  /** Hộp 10 viên phấn, hai hàng 5. */
  function chalkBox(x, y) { return one('ten', box(x, y, 50, 84, '#93c5fd', '#1e3a8a', 5) + row(10, 0, 1, 0, function (a, b, i) { return box(x + 5 + (i % 5) * 8.4, y + (i < 5 ? 8 : 45), 6, 31, '#fff', '#64748b', 2, ' class="obj-in"'); })); }
  function egg(x, y, c, cls, s) { return '<ellipse class="obj-' + cls + '" cx="' + x + '" cy="' + y + '" rx="' + (s || 11) + '" ry="' + (s || 11) * 1.25 + '" fill="' + c + '" stroke="#9a3412" stroke-width="2"/>'; }
  function carton(x, y) { return one('ten', box(x, y, 84, 50, '#cbd5e1', '#475569', 6) + row(10, 0, 1, 0, function (a, b, i) { return egg(x + 12 + (i % 5) * 15, y + (i < 5 ? 14 : 36), '#fff7ed', 'in', 6.5); })); }
  function cup(x, y, cls) { return '<path class="obj-' + cls + '" d="M' + (x - 13) + ' ' + y + ' H' + (x + 13) + ' L' + (x + 9) + ' ' + (y + 26) + ' H' + (x - 9) + ' Z" fill="#7dd3fc" stroke="#075985" stroke-width="2" stroke-linejoin="round"/>'; }
  /** Chồng 10 cái cốc lồng nhau, miệng cốc trên cùng ở y. */
  function stack(x, y, out) { return '<g class="obj-ten' + (out ? ' out' : '') + '">' + row(10, 0, 1, 0, function (a, b, i) { return cup(x, y + (9 - i) * 8, 'in'); }) + '</g>'; }
  function bag(x, y, s, c, e, n) { return '<g data-tui="' + n + '">' + g(x, y, s, path('M-34 -22 Q-46 42 -30 46 H30 Q46 42 34 -22 Z', c, e) + path('M-34 -22 L-24 -38 L-10 -28 L0 -40 L10 -28 L24 -38 L34 -22 Z', c, e) + ln(-34, -22, 34, -22, e, 5) + tx(0, 28, n, 44)) + '</g>'; }
  var RED = ['#fca5a5', '#991b1b', 20], BLUE = ['#93c5fd', '#1e3a8a', 30], YEL = ['#fde047', '#a16207', 10];
  function bags(a, b, vi, en) { return pic(bag(44, 60, 0.85, a[0], a[1], a[2]) + bag(116, 60, 0.85, b[0], b[1], b[2]), vi, en); }
  function card(x, y, w, n, size) { return box(x, y, w, size * 1.5, '#fff', INK, 8) + tx(x + w / 2, y + size * 1.1, n, size); }
  function ink(x, y, s) { return g(x, y, s, path('M-26 -6 Q-30 -26 -8 -24 Q6 -38 18 -22 Q36 -16 26 2 Q34 22 12 22 Q-4 36 -16 22 Q-36 16 -26 -6 Z', '#334155', '#334155')); }

  /* ---------- đồng hồ, tờ lịch ---------- */
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  /** Đồng hồ chỉ h giờ đúng, đủ 12 số. */
  function clock(cx, cy, r, h, size) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t, rn = r - size * 0.78, inner = rn - size * 0.65;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - 8, n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', 2.5); p = at(cx, cy, rn, n * 30); s += tx(p[0], p[1] + size * 0.35, n, size); }
    p = at(cx, cy, inner - 5, 0); t = at(cx, cy, inner * 0.6, h * 30);
    return '<g data-gio="' + h + '">' + s + ln(cx, cy, p[0], p[1], '#2563eb', 5) + ln(cx, cy, t[0], t[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function clockPic(h) { return { svg: '<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="180" rx="16" fill="#f8fafc"/>' + clock(120, 90, 84, h, 22) + '</svg>', alt: { vi: 'Đồng hồ có kim ngắn chỉ số ' + h + ', kim dài chỉ số 12.', en: 'A clock with the short hand on ' + h + ' and the long hand on 12.' } }; }
  function sheet(x, y, w, h, inner) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + inner; }
  function page(x, y, w, h, vi, en, size) { return sheet(x, y, w, h, sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size)); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }
  function cake(x, y) { return g(x, y, 1, box(-24, -4, 48, 24, '#f9a8d4', '#9d174d', 4) + path('M-24 4 Q-16 12 -8 4 Q0 12 8 4 Q16 12 24 4', 'none', '#fff', 4) + ln(0, -4, 0, -18, '#0369a1', 5) + path('M0 -30 Q7 -22 0 -19 Q-7 -22 0 -30 Z', '#fde047', '#c2410c', 2)); }
  function hop(x1, x2, y) { return '<g data-buoc="1">' + path('M' + x1 + ' ' + y + ' Q' + (x1 + x2) / 2 + ' ' + (y - 40) + ' ' + x2 + ' ' + y, 'none', '#475569', 4) + path('M' + (x2 - 13) + ' ' + (y - 5) + ' L' + x2 + ' ' + y + ' L' + (x2 + 1) + ' ' + (y - 15), 'none', '#475569', 4) + '</g>'; }
  function door(open) { return box(45, 14, 70, 96, open ? '#fef9c3' : '#b45309', '#78350f', 2) + (open ? path('M45 14 L22 26 V120 L45 110 Z', '#b45309', '#78350f') + dot(29, 72, 3, '#fde047') : box(55, 24, 50, 32, '#d97706', '#78350f', 2) + dot(104, 68, 4, '#fde047') + path('M66 78 H94 V98 H66 Z M71 78 V72 Q80 60 89 72 V78', '#fde047', '#78350f', 3)); }

  /* ---------- độ dài ---------- */
  /** Vật có hai đầu x1, x2: phép thử đọc data-x1, data-x2 để đo lại. */
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }
  function ruler(x0, y, u, n) {
    var s = box(x0 - 14, y, n * u + 34, 54, '#fef9c3', '#a16207', 5), i;
    for (i = 0; i <= n; i++) s += ln(x0 + i * u, y + 2, x0 + i * u, y + 14, INK, 2.5) + tx(x0 + i * u, y + 42, i, 26);
    return s;
  }
  function logs(x1, x2, y, r) { return box(x1, y - r, x2 - x1, r * 2, '#b45309', '#78350f', 6) + '<ellipse cx="' + (x2 - 4) + '" cy="' + y + '" rx="' + r * 0.4 + '" ry="' + r + '" fill="#fcd9b6" stroke="#78350f" stroke-width="2.5"/>' + '<ellipse cx="' + (x2 - 4) + '" cy="' + y + '" rx="' + r * 0.18 + '" ry="' + r * 0.5 + '" fill="none" stroke="#78350f" stroke-width="2"/>'; }
  function branch(x1, x2, y) { return path('M' + x1 + ' ' + y + ' H' + x2, 'none', '#78350f', 9) + path('M' + (x1 + (x2 - x1) * 0.55) + ' ' + y + ' l18 -22', 'none', '#78350f', 5) + path('M' + (x1 + (x2 - x1) * 0.55 + 18) + ' ' + (y - 22) + ' q16 -14 24 2 q-14 12 -24 -2 Z', '#4ade80', '#166534', 2); }
  function cutPic(n) { return pic(box(10, 58, 140, 52, '#fef9c3', '#a16207', 5) + [-1, 0, 1].map(function (d) { return ln(80 + d * 46, 60, 80 + d * 46, 72, INK, 2.5) + tx(80 + d * 46, 100, n + d, 26); }).join('') + arr(80, 14, 80, 52, '#dc2626'), 'Mũi tên chỉ vạch ' + n + ' trên thước.', 'An arrow points to mark ' + n + ' on the ruler.'); }

  var FIG = {}, U = 34;
  FIG.sticks = fig(146, [0, 1, 2, 3].map(function (i) { return bundle(22 + i * 50, 24, 98); }).join('') + ln(220, 18, 220, 128, '#cbd5e1', 3) + row(10, 244, 13, 24, function (x, y) { return stick(x, y, 98); }) + dash(234, 14, 144, 118, '#dc2626'),
    'Bên trái có 4 bó que, mỗi bó 10 que. Bên phải có 10 que rời được khoanh lại.', 'On the left are 4 bundles of 10 sticks. On the right are 10 loose sticks with a ring around them.');
  FIG.chalk = fig(130, row(7, 22, 18, 40, function (x, y) { return box(x, y, 9, 66, '#fff', '#64748b', 3, ' class="obj-one"'); }) + [0, 1, 2, 3].map(function (i) { return chalkBox(166 + i * 56, 22); }).join('') + ln(12, 112, 388, 112, '#92400e', 6),
    'Trên kệ, bên trái có 7 viên phấn rời, bên phải có 4 hộp phấn, mỗi hộp 10 viên.', 'On a shelf are 7 loose pieces of chalk on the left and 4 boxes of 10 on the right.');
  FIG.blot = fig(142, card(40, 22, 140, '', 64) + tx(86, 92, 6, 64) + ink(134, 70, 0.95) + card(220, 22, 140, 58, 64),
    'Hai tấm thẻ. Thẻ bên trái có chữ số 6 đứng trước, chữ số đứng sau bị vết mực che. Thẻ bên phải ghi 58.', 'Two cards. The left card starts with the digit 6 and ink covers the second digit. The right card says 58.');
  FIG.tickets = fig(186, box(155, 12, 90, 58, '#fde68a', '#92400e', 8) + tx(200, 56, 70, 42) + [58, 'A', 67, 'B', 76].map(function (n, i) { var x = 14 + i * 75; return i % 2 ? dash(x, 100, 72, 66, '#475569') + tx(x + 36, 146, n, 36, '#475569') : box(x, 100, 72, 66, '#fff', INK, 8) + tx(x + 36, 147, n, 38); }).join(''),
    'Hàng vé có số 58, chỗ trống A, số 67, chỗ trống B, số 76. Phía trên là vé số 70.', 'A row of tickets: 58, empty space A, 67, empty space B, 76. Above is ticket 70.');
  FIG.eggs = fig(166, [0, 1, 2].map(function (i) { return carton(18 + i * 94, 16); }).join('') + egg(324, 42, '#fff7ed', 'one') + row(6, 60, 32, 122, function (x, y) { return egg(x, y, '#d6a36a', 'one them'); }) + arr(250, 122, 306, 82),
    'Trên bàn có 3 khay trứng, mỗi khay 10 quả, và 1 quả trứng trắng rời. Có thêm 6 quả trứng nâu.', 'On the table are 3 trays of 10 eggs and 1 loose white egg. There are 6 more brown eggs.');
  FIG.bags = fig(170, [[RED, 'đỏ', 'red'], [BLUE, 'xanh', 'blue'], [YEL, 'vàng', 'yellow']].map(function (t, i) { return bag(76 + i * 124, 62, 1, t[0][0], t[0][1], t[0][2]) + sw(76 + i * 124, 146, t[1], t[2], 28); }).join(''),
    'Ba túi que tính: túi đỏ 20 que, túi xanh 30 que, túi vàng 10 que.', 'Three bags of sticks: red has 20, blue has 30 and yellow has 10.');
  FIG.cups = fig(154, row(5, 34, 36, 24, function (x, y) { return stack(x, y); }) + row(6, 0, 1, 0, function (a, b, i) { return cup(224 + (i % 2) * 34, 28 + Math.floor(i / 2) * 32, 'one'); }) + row(3, 305, 31, 24, function (x, y) { return stack(x, y, true); }) + dash(284, 14, 104, 118, '#dc2626'),
    'Có 8 chồng cốc, mỗi chồng 10 cái, và 6 cái cốc lẻ. Ba chồng được khoanh lại để cất đi.', 'There are 8 stacks of 10 cups and 6 single cups. Three stacks are ringed, ready to be put away.');
  FIG.loose = fig(146, [0, 1, 2, 3, 4].map(function (i) { return bundle(20 + i * 48, 24, 98); }).join('') + row(7, 278, 15, 24, function (x, y) { return stick(x, y, 98, true); }) + dash(266, 14, 120, 118, '#dc2626'),
    'Có 5 bó que, mỗi bó 10 que, và 7 que rời được khoanh lại.', 'There are 5 bundles of 10 sticks and 7 loose sticks with a ring around them.');
  FIG.first = fig(238, '<g data-ban="An">' + clock(102, 102, 92, 8, 26) + sw(102, 224, 'An', 'An', 30) + '</g><g data-ban="Mai">' + clock(298, 102, 92, 9, 26) + sw(298, 224, 'Mai', 'Mai', 30) + '</g>',
    'Đồng hồ lúc An tới: kim ngắn chỉ số 8. Đồng hồ lúc Mai tới: kim ngắn chỉ số 9. Hai kim dài đều chỉ số 12.', 'When An came, the short hand was on 8. When Mai came, the short hand was on 9. Both long hands are on 12.');
  FIG.bus = fig(204, clock(110, 102, 92, 9, 26) + box(236, 66, 144, 76, '#fbbf24', '#92400e', 12) + row(3, 248, 32, 78, function (x, y) { return box(x, y, 25, 26, '#bae6fd', '#0369a1', 3); }) + box(346, 78, 24, 54, '#fff7ed', '#92400e', 3) + dot(268, 144, 14, '#334155') + dot(346, 144, 14, '#334155') + arr(260, 184, 360, 184),
    'Đồng hồ có kim ngắn chỉ số 9, kim dài chỉ số 12. Bên cạnh là xe buýt sắp chạy.', 'A clock with the short hand on 9 and the long hand on 12. Beside it is a bus about to leave.');
  FIG.cake = fig(186, page(10, 62, 124, 104, 'Thứ Ba', 'Tuesday', 27) + sheet(158, 62, 62, 104, '') + sheet(238, 62, 62, 104, '') + sheet(318, 62, 72, 104, cake(354, 132)) + hop(76, 184, 52) + hop(194, 264, 52) + hop(274, 350, 52),
    'Tờ lịch hôm nay ghi Thứ Ba. Ba bước nhảy qua ba tờ tiếp theo; tờ cuối có bánh sinh nhật.', 'Today’s calendar page says Tuesday. Three hops lead over the next three pages; the last has a birthday cake.');
  FIG.museum = fig(190, page(14, 30, 150, 126, 'Chủ nhật', 'Sunday', 30) + box(188, 24, 200, 112, '#fef3c7', '#92400e', 8) + ln(220, 138, 220, 176, '#92400e', 7) + ln(356, 138, 356, 176, '#92400e', 7) + sw(288, 70, 'Bảo tàng', 'Museum', 32) + sw(288, 114, 'nghỉ Thứ Hai', 'shut Monday', 28),
    'Tờ lịch hôm nay ghi Chủ nhật. Tấm biển ghi: Bảo tàng nghỉ Thứ Hai.', 'Today’s calendar page says Sunday. A sign says: Museum shut Monday.');
  FIG.wool = fig(170, [56, 344].map(function (x) { return ln(x, 14, x, 156, '#64748b', 3, ' stroke-dasharray="6 6"'); }).join('') + span('do', 56, 344, ln(56, 44, 344, 44, '#dc2626', 8)) + span('xanh', 56, 344, path('M56 112 Q80 60 104 112 T152 112 T200 112 T248 112 T296 112 T344 112', 'none', '#2563eb', 8)),
    'Hai sợi len có hai đầu ở cùng hai vạch. Sợi đỏ thẳng, sợi xanh uốn lượn.', 'Two pieces of wool start and end at the same two lines. The red one is straight and the blue one is wavy.');
  FIG.wood = fig(170, ln(36, 12, 36, 158, '#64748b', 3, ' stroke-dasharray="6 6"') + span('khúc gỗ', 36, 236, logs(36, 236, 54, 32)) + span('cành cây', 36, 352, branch(40, 348, 132)),
    'Khúc gỗ to và cành cây nhỏ xếp bằng đầu bên trái. Cành cây thò ra xa hơn ở bên phải.', 'A thick log and a thin branch are lined up at the left. The branch goes further to the right.');
  FIG.join = fig(144, span('tẩy', 30, 30 + 3 * U, box(30, 30, 3 * U, 34, '#60a5fa', '#1e3a8a', 6)) + span('sáp', 30 + 3 * U, 30 + 9 * U, box(30 + 3 * U, 34, 5.2 * U, 28, '#fde047', '#a16207', 3) + path('M' + (30 + 8.2 * U) + ' 34 L' + (30 + 9 * U) + ' 48 L' + (30 + 8.2 * U) + ' 62 Z', '#fde047', '#a16207')) + ruler(30, 72, U, 10),
    'Cục tẩy xanh từ vạch 0 tới vạch 3. Bút sáp vàng nối liền, từ vạch 3 tới vạch 9.', 'A blue rubber goes from 0 to 3. A yellow crayon touches it and goes from 3 to 9.');
  FIG.string = fig(136, span('dây', 30 + 2 * U, 386, path('M' + (30 + 2 * U) + ' 40 H386', 'none', '#db2777', 9)) + ln(30 + 2 * U, 22, 30 + 2 * U, 62, '#64748b', 3, ' stroke-dasharray="5 4"') + ruler(30, 66, U, 10),
    'Sợi dây hồng đặt trên thước, đầu dây ở vạch 2, dây còn kéo dài về bên phải.', 'A pink string lies above a ruler. It starts at 2 and runs on to the right.');

  var ALL = [
    q('m1-nh-tens-tt3', 'what-if', 'm1-numbers-100', 0, 'Bó các que rời thành một bó nữa. Có tất cả mấy que?', 'Tie the loose sticks into one more bundle. How many sticks are there?', [
      o('50 que', '50 sticks', 'Đúng rồi! 10 que rời là thêm một bó chục.', 'Right! 10 loose sticks make one more ten.', num(50)),
      o('41 que', '41 sticks', 'Bó mới là 1 que hay 1 chục que? Con đếm lại các bó nhé.', 'Is the new bundle 1 stick or 1 ten? Count the bundles again.', num(41)) // lỗi: viết 1 bó chục mới như 1 đơn vị
    ], '4 bó chục thêm 1 bó chục là 5 bó chục.', '4 tens and 1 more ten make 5 tens.', FIG.sticks),
    q('m1-nh-tens-tt4', 'explain', 'm1-numbers-100', 1, 'Trên kệ có mấy viên phấn?', 'How many pieces of chalk are on the shelf?', [
      o('47 viên', '47 pieces', 'Đúng rồi! Đếm hộp chục trước, viên rời sau.', 'Right! Count the tens first, then the ones.', num(47)),
      o('74 viên', '74 pieces', 'Mỗi hộp có 10 viên. Có mấy hộp, mấy viên rời?', 'Each box has 10. How many boxes, and how many loose ones?', num(74)) // lỗi: viết theo thứ tự nhìn thấy, từ trái sang phải
    ], 'Số chục luôn viết trước, dù hộp đứng bên nào.', 'The tens are written first, whichever side the boxes are on.', FIG.chalk),
    q('m1-nh-compare-tt3', 'explain', 'm1-numbers-100', 0, 'Vết mực che mất một chữ số. Số nào lớn hơn?', 'Ink covers one digit. Which number is bigger?', [
      o('Số bị che', 'The covered number', 'Đúng rồi! 6 chục đã nhiều hơn 5 chục.', 'Right! 6 tens are already more than 5 tens.', pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(60, 78, 6, 50) + ink(100, 60, 0.7), 'Thẻ có chữ số 6 và vết mực.', 'A card with the digit 6 and an ink blot.')),
      o('Số 58', 'The number 58', 'Con so số chục trước. Bên nào nhiều chục hơn?', 'Compare the tens first. Which side has more tens?', num(58)) // lỗi: nhìn chữ số 8 lớn, không so hàng chục
    ], 'So số chục là biết ngay, không cần thấy số đơn vị.', 'The tens tell us. We do not need to see the ones.', FIG.blot),
    q('m1-nh-compare-tt4', 'compute', 'm1-numbers-100', 1, 'Vé xếp từ bé đến lớn. Vé 70 đặt vào chỗ nào?', 'Tickets go from smallest to biggest. Where does ticket 70 go?', [
      o('Chỗ B', 'Space B', 'Đúng rồi! 70 lớn hơn 67 và bé hơn 76.', 'Right! 70 is more than 67 and less than 76.', pic(dash(30, 24, 100, 72, '#475569') + tx(80, 78, 'B', 50), 'Chỗ trống B.', 'Empty space B.')),
      o('Chỗ A', 'Space A', 'So 70 với 67 nhé. Số nào có nhiều chục hơn?', 'Compare 70 with 67. Which has more tens?', pic(dash(30, 24, 100, 72, '#475569') + tx(80, 78, 'A', 50), 'Chỗ trống A.', 'Empty space A.')) // lỗi: thấy 0 bé hơn 7 nên xếp 70 trước 67
    ], '67 có 6 chục, 70 có 7 chục. Vé 70 đứng sau 67.', '67 has 6 tens and 70 has 7 tens. Ticket 70 comes after 67.', FIG.tickets),

    q('m1-ah-add-tt3', 'compute', 'm1-add-sub-100', 1, 'Thêm các quả trứng nâu vào. Có tất cả mấy quả?', 'Add the brown eggs. How many eggs are there in all?', [
      o('37 quả', '37 eggs', 'Đúng rồi! Trứng rời cộng với trứng rời.', 'Right! Loose eggs go with loose eggs.', num(37)),
      o('91 quả', '91 eggs', 'Thêm 6 quả rời hay 6 khay? Con nhìn lại tranh nhé.', 'Are there 6 more loose eggs or 6 more trays? Look again.', num(91)) // lỗi: cộng 6 quả vào hàng chục
    ], '3 khay chục giữ nguyên. 1 quả thêm 6 quả là 7 quả.', 'The 3 tens stay the same. 1 egg and 6 eggs make 7.', FIG.eggs),
    q('m1-ah-add-tt4', 'real-world', 'm1-add-sub-100', 0, 'Con cần đúng 40 que tính. Lấy hai túi nào?', 'You need exactly 40 sticks. Which two bags do you take?', [
      o('Xanh và vàng', 'Blue and yellow', 'Đúng rồi! 3 chục thêm 1 chục là 4 chục.', 'Right! 3 tens and 1 ten make 4 tens.', bags(BLUE, YEL, 'Túi xanh và túi vàng.', 'The blue bag and the yellow bag.')),
      o('Đỏ và xanh', 'Red and blue', 'Con cộng số chục của hai túi này xem được mấy chục.', 'Add the tens in these two bags. How many tens?', bags(RED, BLUE, 'Túi đỏ và túi xanh.', 'The red bag and the blue bag.')) // lỗi: chọn hai túi mà không cộng lại
    ], '30 cộng 10 bằng 40. Còn 20 cộng 30 bằng 50.', '30 add 10 is 40. But 20 add 30 is 50.', FIG.bags),
    q('m1-ah-sub-tt3', 'compute', 'm1-add-sub-100', 1, 'Có 86 cái cốc. Cất 3 chồng đi. Còn mấy cái?', 'There are 86 cups. Put 3 stacks away. How many are left?', [
      o('56 cái', '56 cups', 'Đúng rồi! Bớt 3 chục, cốc lẻ giữ nguyên.', 'Right! Take away 3 tens. The single cups stay.', num(56)),
      o('83 cái', '83 cups', 'Mỗi chồng có mấy cái cốc? Con đếm thử một chồng nhé.', 'How many cups are in one stack? Count one.', num(83)) // lỗi: bớt 3 cái thay vì 3 chục
    ], 'Mỗi chồng 10 cái. 8 chục bớt 3 chục còn 5 chục.', 'Each stack has 10. 8 tens take away 3 tens is 5 tens.', FIG.cups),
    q('m1-ah-sub-tt4', 'explain', 'm1-add-sub-100', 0, 'Có 57 que. Lấy hết que rời đi. Còn mấy que?', 'There are 57 sticks. Take all the loose ones. How many are left?', [
      o('50 que', '50 sticks', 'Đúng rồi! Vẫn còn đủ 5 bó chục.', 'Right! All 5 tens are still there.', num(50)),
      o('5 que', '5 sticks', 'Còn lại 5 que hay 5 bó? Mỗi bó có mấy que?', 'Are 5 sticks left, or 5 bundles? How many are in a bundle?', num(5)) // lỗi: đếm bó chục như que lẻ
    ], '57 bớt 7 còn 5 chục. Viết số 0 ở hàng đơn vị.', '57 take away 7 leaves 5 tens. Write 0 for the ones.', FIG.loose),

    q('m1-cw-clock-tt3', 'real-world', 'm1-clock-week', 0, 'Sáng nay hai bạn tới thư viện. Ai tới trước?', 'Two children came to the library this morning. Who came first?', [
      o('An', 'An', 'Đúng rồi! 8 giờ sáng đến trước 9 giờ sáng.', 'Right! 8 in the morning comes before 9.', pic(kid(80, 52, 1.1, '#86efac') + sw(80, 114, 'An', 'An', 26), 'Bạn An.', 'An.')),
      o('Mai', 'Mai', 'Mỗi đồng hồ chỉ mấy giờ? Giờ nào đến trước trong buổi sáng?', 'What time is on each clock? Which comes first in the morning?', pic(kid(80, 52, 1.1, '#fbbf24') + sw(80, 114, 'Mai', 'Mai', 26), 'Bạn Mai.', 'Mai.')) // lỗi: thấy số lớn hơn là tới trước
    ], 'Kim ngắn đi qua số 8 rồi mới tới số 9.', 'The short hand passes 8 before it gets to 9.', FIG.first),
    q('m1-cw-clock-tt4', 'what-if', 'm1-clock-week', 1, 'Xe chạy vào giờ trong tranh, đi 2 giờ. Mấy giờ tới nơi?', 'The bus leaves at the time shown and takes 2 hours. When does it arrive?', [
      o('11 giờ', '11 o’clock', 'Đúng rồi! Kim ngắn đi thêm hai số.', 'Right! The short hand moves on two numbers.', clockPic(11)),
      o('10 giờ', '10 o’clock', 'Con đặt tay ở số 9, rồi đi tiếp hai bước nhé.', 'Put your finger on 9, then move on two steps.', clockPic(10)) // lỗi: đếm cả giờ lúc chạy là một giờ
    ], 'Sau 1 giờ là 10 giờ. Thêm 1 giờ nữa là 11 giờ.', 'After 1 hour it is 10. One more hour makes 11.', FIG.bus),
    q('m1-cw-week-tt3', 'compute', 'm1-clock-week', 0, 'Hôm nay Thứ Ba. Ba ngày nữa là sinh nhật Na. Đó là ngày nào?', 'Today is Tuesday. Na’s birthday is in three days. What day is that?', [
      o('Thứ Sáu', 'Friday', 'Đúng rồi! Đếm một từ ngày mai.', 'Right! Start counting from tomorrow.', dayPic('Thứ Sáu', 'Friday')),
      o('Thứ Năm', 'Thursday', 'Hôm nay chưa tính là một ngày. Con bắt đầu đếm từ ngày mai.', 'Today does not count as one. Start with tomorrow.', dayPic('Thứ Năm', 'Thursday')) // lỗi: đếm cả hôm nay
    ], 'Thứ Tư là một, Thứ Năm là hai, Thứ Sáu là ba.', 'Wednesday is one, Thursday is two, Friday is three.', FIG.cake),
    q('m1-cw-week-tt4', 'real-world', 'm1-clock-week', 1, 'Con đọc biển. Ngày mai tới xem bảo tàng được không?', 'Read the sign. Can you visit the museum tomorrow?', [
      o('Không, mai nghỉ', 'No, it is shut', 'Đúng rồi! Hết Chủ nhật là sang Thứ Hai.', 'Right! Monday comes just after Sunday.', pic(door(false), 'Cánh cửa đóng, có ổ khoá.', 'A shut door with a lock.')),
      o('Được, mai vẫn mở', 'Yes, it is open', 'Hôm nay là Chủ nhật. Ngày mai là ngày nào?', 'Today is Sunday. What day is tomorrow?', pic(door(true), 'Cánh cửa đang mở.', 'An open door.')) // lỗi: không nối được Chủ nhật với Thứ Hai
    ], 'Ngày mai là Thứ Hai, đúng ngày bảo tàng nghỉ.', 'Tomorrow is Monday, the day the museum is shut.', FIG.museum),

    q('m1-lc-compare-tt3', 'what-if', 'm1-length-cm', 1, 'Kéo thẳng cả hai sợi len. Sợi nào dài hơn?', 'Pull both pieces of wool straight. Which is longer?', [
      o('Sợi xanh', 'The blue one', 'Đúng rồi! Kéo thẳng ra, sợi này sẽ thò qua vạch.', 'Right! Pulled straight, it would go past the line.', pic(path('M20 70 Q35 30 50 70 T80 70 T110 70 T140 70', 'none', '#2563eb', 8), 'Sợi len xanh uốn lượn.', 'A wavy blue piece of wool.')),
      o('Sợi đỏ', 'The red one', 'Sợi này đã thẳng rồi. Sợi kia kéo thẳng thì tới đâu?', 'This one is straight already. How far would the other one reach?', pic(ln(20, 60, 140, 60, '#dc2626', 8), 'Sợi len đỏ thẳng.', 'A straight red piece of wool.')) // lỗi: tưởng sợi thẳng thì dài hơn
    ], 'Sợi uốn lượn phải đi đường vòng nên cần nhiều len hơn.', 'The wavy one goes up and down, so it needs more wool.', FIG.wool),
    q('m1-lc-compare-tt4', 'explain', 'm1-length-cm', 0, 'Khúc gỗ và cành cây, cái nào dài hơn?', 'Which is longer, the thick log or the branch?', [
      o('Cành cây', 'The branch', 'Đúng rồi! Nó nhỏ nhưng thò ra xa hơn.', 'Right! It is thin, but it reaches further.', pic(branch(18, 142, 74), 'Cành cây nhỏ có một chiếc lá.', 'A thin branch with one leaf.')),
      o('Khúc gỗ', 'The thick log', 'To hơn chưa chắc dài hơn. Con nhìn đầu bên phải nhé.', 'Thicker does not mean longer. Look at the right ends.', pic(logs(24, 136, 60, 30), 'Khúc gỗ to.', 'A thick log.')) // lỗi: lẫn to với dài
    ], 'Hai đầu bên trái bằng nhau thì so đầu bên phải.', 'The left ends are level, so compare the right ends.', FIG.wood),
    q('m1-lc-ruler-tt3', 'compute', 'm1-length-cm', 1, 'Cục tẩy và bút sáp nối liền dài tất cả mấy xăng-ti-mét?', 'The rubber and crayon touch. How many centimetres long are they together?', [
      o('9 cm', '9 cm', 'Đúng rồi! Từ vạch 0 tới đầu bút sáp.', 'Right! From 0 to the tip of the crayon.', num(9)),
      o('12 cm', '12 cm', 'Bút sáp bắt đầu từ vạch nào? Con đếm từng khoảng nhé.', 'Where does the crayon start? Count the spaces one by one.', num(12)) // lỗi: cộng hai số ở vạch cuối, 3 và 9
    ], 'Tẩy dài 3, bút sáp dài 6. 3 cộng 6 bằng 9.', 'The rubber is 3 and the crayon is 6. 3 add 6 is 9.', FIG.join),
    q('m1-lc-ruler-tt4', 'real-world', 'm1-length-cm', 0, 'Đầu dây ở vạch 2. Cần 5 xăng-ti-mét dây, con cắt ở đâu?', 'The string starts at 2. You need 5 centimetres. Where do you cut?', [
      o('Vạch 7', 'Mark 7', 'Đúng rồi! Từ vạch 2 đếm thêm 5 khoảng.', 'Right! Count on 5 spaces from 2.', cutPic(7)),
      o('Vạch 5', 'Mark 5', 'Từ vạch 2 tới đây có mấy khoảng? Con đếm thử nhé.', 'How many spaces is it from 2 to here? Count them.', cutPic(5)) // lỗi: quên dây không bắt đầu ở vạch 0
    ], 'Đầu dây không ở vạch 0 nên phải đếm khoảng.', 'The string does not start at 0, so count the spaces.', FIG.string)
  ];

  KL.toan1BaiMoi6Drills = [
    { id: 'toan1-bm-so-100-2', title: { vi: 'Toán 1 · Luyện các số đến 100 (thêm)', en: 'Maths 1 · Practise numbers to 100 (more)' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-cong-tru-100-2', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100 (thêm)', en: 'Maths 1 · Practise adding and taking away to 100 (more)' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-gio-tuan-2', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần (thêm)', en: 'Maths 1 · Practise clock times and days (more)' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-do-dai-2', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét (thêm)', en: 'Maths 1 · Practise length and centimetres (more)' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi6Drills };
})(typeof window !== 'undefined' ? window : globalThis);
