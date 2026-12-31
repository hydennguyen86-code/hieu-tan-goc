/* Toán 1, luyện thêm cho bốn bài (các số đến 100; cộng, trừ trong phạm vi 100; giờ đúng và ngày trong tuần; độ dài): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt5, -tt6), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-100, m1-add-sub-100, m1-clock-week, m1-length-cm.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-10.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function one(cls, s) { return '<g class="obj-' + cls + '">' + s + '</g>'; }
  function bundle(x, y, h) { return one('ten', row(10, x, 3.8, y, function (a, b) { return '<rect class="obj-in" x="' + a.toFixed(1) + '" y="' + b + '" width="3.2" height="' + h + '" rx="1.5" fill="#d97706"/>'; }) + '<rect x="' + (x - 2) + '" y="' + (y + h / 2 - 4) + '" width="42" height="8" rx="3" fill="#dc2626"/>'); }
  function stick(x, y, h, out) { return '<rect class="obj-one' + (out ? ' out' : '') + '" x="' + x + '" y="' + y + '" width="6" height="' + h + '" rx="2" fill="#d97706"/>'; }
  function chalkBox(x, y) { return one('ten', box(x, y, 50, 84, '#93c5fd', '#1e3a8a', 5) + row(10, 0, 1, 0, function (a, b, i) { return box(x + 5 + (i % 5) * 8.4, y + (i < 5 ? 8 : 45), 6, 31, '#fff', '#64748b', 2, ' class="obj-in"'); })); }
  function egg(x, y, c, cls, s) { return '<ellipse class="obj-' + cls + '" cx="' + x + '" cy="' + y + '" rx="' + (s || 11) + '" ry="' + (s || 11) * 1.25 + '" fill="' + c + '" stroke="#9a3412" stroke-width="2"/>'; }
  function carton(x, y) { return one('ten', box(x, y, 84, 50, '#cbd5e1', '#475569', 6) + row(10, 0, 1, 0, function (a, b, i) { return egg(x + 12 + (i % 5) * 15, y + (i < 5 ? 14 : 36), '#fff7ed', 'in', 6.5); })); }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function clock(cx, cy, r, h, size) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t, rn = r - size * 0.78, inner = rn - size * 0.65;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - 8, n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', 2.5); p = at(cx, cy, rn, n * 30); s += tx(p[0], p[1] + size * 0.35, n, size); }
    p = at(cx, cy, inner - 5, 0); t = at(cx, cy, inner * 0.6, h * 30);
    return '<g data-gio="' + h + '">' + s + ln(cx, cy, p[0], p[1], '#2563eb', 5) + ln(cx, cy, t[0], t[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function sheet(x, y, w, h, inner) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + inner; }
  function page(x, y, w, h, vi, en, size) { return sheet(x, y, w, h, sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size)); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }
  function ruler(x0, y, u, n) {
    var s = box(x0 - 14, y, n * u + 34, 54, '#fef9c3', '#a16207', 5), i;
    for (i = 0; i <= n; i++) s += ln(x0 + i * u, y + 2, x0 + i * u, y + 14, INK, 2.5) + tx(x0 + i * u, y + 42, i, 26);
    return s;
  }
  function words(vi, en, size) { return pic(box(10, 28, 140, 64, '#fff', INK, 8) + sw(80, 60 + size * 0.36, vi, en, size), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }
  function ticket(x, y, n, l) { return '<g data-ve="' + l + ',' + n + '">' + box(x, y, 130, 76, '#93c5fd', '#1e3a8a', 10) + dot(x + 14, y + 38, 6, '#f8fafc', '#1e3a8a') + tx(x + 74, y + 54, n, 46) + '</g>' + tx(x + 65, y + 114, l, 32); }
  function letter(l) { return pic(box(20, 24, 120, 72, '#dbeafe', '#1e3a8a', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  function swap(a, b) { return pic(box(8, 40, 62, 50, '#fff', INK, 6) + tx(39, 77, a, 34) + box(90, 40, 62, 50, '#fff', INK, 6) + tx(121, 77, b, 34) + path('M39 32 Q80 2 121 32 M110 20 L121 32 L105 33 M50 20 L39 32 L55 33', 'none', '#dc2626', 4), 'Thẻ ' + a + ' và thẻ ' + b + ' đổi chỗ.', 'Card ' + a + ' and card ' + b + ' swap places.'); }
  function locker(x, n, c, e) { return box(x, 16, 104, 122, c, e, 6) + box(x + 14, 32, 76, 48, '#fff', e, 4) + (n ? tx(x + 52, 70, n, 38) : '') + dot(x + 86, 100, 5, '#f8fafc', e); }
  function crayons(x, y) { return box(x, y + 22, 92, 44, '#fca5a5', '#991b1b', 5) + ['#f87171', '#facc15', '#4ade80', '#60a5fa', '#c084fc'].map(function (c, i) { return path('M' + (x + 8 + i * 16) + ' ' + (y + 22) + ' V' + (y + 8) + ' L' + (x + 14 + i * 16) + ' ' + (y - 4) + ' L' + (x + 20 + i * 16) + ' ' + (y + 8) + ' V' + (y + 22) + ' Z', c, INK, 2); }).join(''); }
  function book(x, y) { return box(x, y, 72, 72, '#86efac', '#166534', 5) + ln(x + 13, y + 2, x + 13, y + 70, '#166534', 4) + ln(x + 26, y + 22, x + 58, y + 22, '#166534', 4) + ln(x + 26, y + 38, x + 58, y + 38, '#166534', 4); }
  function chair(x, y, s) { return g(x, y, s, path('M-18 34 V-32 M18 34 V6 M-18 6 H18', 'none', '#1d4ed8', 7) + box(-20, 0, 42, 10, '#60a5fa', '#1e3a8a', 3), 'ghe'); }
  /** Đồng hồ chỉ còn số 12, các vạch vẫn đủ. */
  function bare(cx, cy, r, h) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - (n % 3 ? 14 : 20), n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', n % 3 ? 4 : 6); }
    p = at(cx, cy, r - 50, 0); t = at(cx, cy, r * 0.42, h * 30);
    return '<g data-gio="' + h + '">' + s + tx(cx, cy - r + 46, 12, 28) + ln(cx, cy, p[0], p[1], '#2563eb', 5) + ln(cx, cy, t[0], t[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function ball(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function kite(x, y) { return path('M' + x + ' ' + (y - 34) + ' L' + (x + 24) + ' ' + (y - 6) + ' L' + x + ' ' + (y + 26) + ' L' + (x - 24) + ' ' + (y - 6) + ' Z', '#f87171', '#7f1d1d') + ln(x, y - 34, x, y + 26, '#7f1d1d', 2) + ln(x - 24, y - 6, x + 24, y - 6, '#7f1d1d', 2) + path('M' + x + ' ' + (y + 26) + ' q12 8 0 16 q-10 8 2 14', 'none', '#7f1d1d', 3); }
  /** Bể bơi: phao và sóng nước. */
  function swim(x, y) { return '<g class="obj-boi">' + dot(x, y - 6, 15, '#fb923c', '#9a3412') + dot(x, y - 6, 6, '#f8fafc', '#9a3412') + path('M' + (x - 30) + ' ' + (y + 14) + ' q7 -8 15 0 t15 0 t15 0 t15 0', 'none', '#0284c7', 4) + '</g>'; }
  var DAYS = [['Thứ Hai', 'Mon'], ['Thứ Ba', 'Tue'], ['Thứ Tư', 'Wed'], ['Thứ Năm', 'Thu'], ['Thứ Sáu', 'Fri'], ['Thứ Bảy', 'Sat'], ['Chủ nhật', 'Sun']];
  function dayBox(i, on, now) { var x = 10 + (i % 3) * 128, y = 12 + Math.floor(i / 3) * 90; return '<g data-ngay="' + (i + 2) + '"' + (now ? ' data-nay="1"' : '') + '>' + box(x, y, 124, 86, now ? '#fef08a' : '#fff', now ? '#dc2626' : INK, 6) + sw(x + 62, y + 29, DAYS[i][0], DAYS[i][1], 26) + (on ? swim(x + 62, y + 60) : '') + '</g>'; }
  function wool(n, x1, x2, y, c) { return span(n, x1, x2, ln(x1 + 5, y, x2 - 5, y, c, 10)); }
  function brush(x1, x2, y) { return box(x1, y - 6, x2 - x1 - 34, 12, '#fbbf24', '#92400e', 5) + box(x2 - 38, y - 8, 14, 16, '#cbd5e1', '#475569', 2) + path('M' + (x2 - 24) + ' ' + (y - 9) + ' Q' + (x2 - 8) + ' ' + (y - 10) + ' ' + x2 + ' ' + y + ' Q' + (x2 - 8) + ' ' + (y + 10) + ' ' + (x2 - 24) + ' ' + (y + 9) + ' Z', '#7c3aed', '#4c1d95'); }
  function pencil(x1, x2, y) { return box(x1, y - 9, 14, 18, '#f9a8d4', '#9d174d', 3) + box(x1 + 14, y - 9, x2 - x1 - 34, 18, '#4ade80', '#166534', 0) + path('M' + (x2 - 20) + ' ' + (y - 9) + ' L' + x2 + ' ' + y + ' L' + (x2 - 20) + ' ' + (y + 9) + ' Z', '#fde68a', '#166534'); }
  function clip(x1, x2, y) { var w = x2 - x1; return path('M' + (x1 + 22) + ' ' + (y + 8) + ' H' + (x2 - 13) + ' a8 8 0 0 0 0 -16 H' + (x1 + 12) + ' a11 11 0 0 0 0 22 H' + (x2 - 24), 'none', '#2563eb', 4); }
  function key(x1, x2, y) { return dot(x1 + 20, y, 18, '#fde047', '#a16207') + dot(x1 + 16, y, 6, '#f8fafc', '#a16207') + path('M' + (x1 + 37) + ' ' + (y - 5) + ' H' + x2 + ' V' + (y + 16) + ' H' + (x2 - 10) + ' V' + (y + 5) + ' H' + (x2 - 22) + ' V' + (y + 14) + ' H' + (x2 - 32) + ' V' + (y + 5) + ' H' + (x1 + 37) + ' Z', '#fde047', '#a16207'); }

  var FIG = {}, U = 34;
  FIG.tickets = fig(148, ticket(46, 16, 46, 'A') + ticket(224, 16, 64, 'B'), 'Hai chiếc vé. Vé A ghi 46, vé B ghi 64.', 'Two tickets. Ticket A says 46 and ticket B says 64.');
  FIG.tables = fig(262, row(4, 28, 48, 18, function (x, y) { return bundle(x, y, 78); }) + row(3, 230, 16, 18, function (x, y) { return stick(x, y, 78); }) + ln(14, 106, 386, 106, '#92400e', 8) + row(3, 28, 48, 142, function (x, y) { return bundle(x, y, 78); }) + row(13, 182, 15, 142, function (x, y) { return stick(x, y, 78); }) + ln(14, 230, 386, 230, '#92400e', 8),
    'Bàn trên có 4 bó que, mỗi bó 10 que, và 3 que rời. Bàn dưới có 3 bó và 13 que rời.', 'The top table has 4 bundles of 10 sticks and 3 loose ones. The bottom table has 3 bundles and 13 loose ones.');
  FIG.cards = fig(118, [47, 52, 49, 61].map(function (n, i) { return '<g data-the="' + n + '">' + box(18 + i * 93, 22, 84, 72, '#fff', INK, 8) + tx(60 + i * 93, 74, n, 46) + '</g>'; }).join(''), 'Bốn thẻ từ trái sang phải: 47, 52, 49, 61.', 'Four cards from left to right: 47, 52, 49, 61.');
  FIG.lockers = fig(154, locker(28, 78, '#93c5fd', '#1e3a8a') + locker(148, 79, '#93c5fd', '#1e3a8a') + locker(268, 0, '#fde047', '#a16207'), 'Ba chiếc tủ liền nhau: tủ xanh 78, tủ xanh 79, rồi tủ vàng chưa ghi số.', 'Three lockers in a row: blue 78, blue 79, then a yellow one with no number.');
  function eggs(y, k) { return row(k, 94, 58, y, function (x) { return g(x, y, 0.64, carton(0, 0)); }) + row(4, 0, 1, 0, function (a, b, i) { return egg(346 + (i % 2) * 26, y + 4 + (i > 1 ? 28 : 0), '#fff7ed', 'one', 9); }); }
  FIG.eggs = fig(168, '<g data-luc="truoc">' + sw(50, 50, 'trước', 'before', 26) + eggs(24, 2) + '</g>' + ln(14, 84, 386, 84, '#cbd5e1', 3) + '<g data-luc="sau">' + sw(50, 130, 'sau', 'after', 26) + eggs(104, 4) + '</g>',
    'Lúc trước có 2 khay trứng, mỗi khay 10 quả, và 4 quả rời. Lúc sau có 4 khay và 4 quả rời.', 'Before, there are 2 trays of 10 eggs and 4 loose eggs. After, there are 4 trays and 4 loose eggs.');
  function tag(x, y, n) { return '<g data-gia="' + n + '">' + box(x, y, 72, 44, '#fef9c3', '#a16207', 6) + tx(x + 36, y + 34, n, 34) + '</g>'; }
  FIG.shop = fig(166, crayons(46, 26) + tag(56, 106, 24) + book(176, 20) + tag(176, 106, 32) + '<g data-co="50">' + box(284, 30, 96, 104, '#fde047', '#a16207', 10) + tx(332, 82, 50, 48) + sw(332, 116, 'phiếu', 'points', 26) + '</g>',
    'Hộp màu giá 24 phiếu, quyển sổ giá 32 phiếu. Tấm thẻ của con ghi 50 phiếu.', 'The crayons cost 24 points and the notebook costs 32 points. Your card says 50 points.');
  FIG.crate = fig(152, box(20, 34, 140, 96, '#d6a36a', '#92400e', 5) + box(12, 22, 156, 20, '#d6a36a', '#92400e', 4) + sw(90, 100, 'còn ?', '? left', 38) + chalkBox(206, 30) + chalkBox(264, 30) + row(3, 330, 18, 48, function (x, y) { return box(x, y, 9, 66, '#fff', '#64748b', 3, ' class="obj-one"'); }) + ln(194, 124, 386, 124, '#92400e', 6),
    'Bên trái là thùng phấn đậy kín. Bên phải là số phấn đã lấy ra: 2 hộp, mỗi hộp 10 viên, và 3 viên rời.', 'On the left is a closed crate of chalk. On the right is the chalk taken out: 2 boxes of 10 and 3 loose pieces.');
  FIG.chairs = fig(156, [['Cần', 'Need', 45, 'can', '#fef9c3', '#a16207'], ['Đã có', 'Have', 23, 'co', '#dbeafe', '#1e3a8a']].map(function (t, i) { var x = 14 + i * 190; return '<g data-' + t[3] + '="' + t[2] + '">' + box(x, 18, 182, 118, t[4], t[5], 10) + sw(x + 91, 54, t[0], t[1], 32) + tx(x + 56, 116, t[2], 52) + chair(x + 138, 96, 0.85) + '</g>'; }).join(''),
    'Hai tấm bảng có hình cái ghế. Bảng thứ nhất ghi: Cần 45. Bảng thứ hai ghi: Đã có 23.', 'Two boards with a picture of a chair. The first says: Need 45. The second says: Have 23.');
  FIG.bare = fig(212, bare(200, 106, 96, 2), 'Đồng hồ chỉ còn thấy số 12 ở trên cùng. Kim dài chỉ số 12, kim ngắn chỉ vạch thứ hai sau số 12.', 'Only the 12 is left at the top of this clock. The long hand is on 12. The short hand is on the second mark after 12.');
  FIG.school = fig(238, clock(102, 102, 92, 8, 26) + sw(102, 224, 'vào học', 'start', 28) + clock(298, 102, 92, 11, 26) + sw(298, 224, 'ra về', 'home', 28),
    'Đồng hồ lúc vào học: kim ngắn chỉ số 8. Đồng hồ lúc ra về: kim ngắn chỉ số 11. Hai kim dài đều chỉ số 12.', 'At the start, the short hand is on 8. At home time, the short hand is on 11. Both long hands are on 12.');
  FIG.week = fig(290, DAYS.map(function (d, i) { return dayBox(i, i === 1 || i === 3 || i === 5 || i === 6, i === 2); }).join(''),
    'Lịch một tuần. Thứ Ba, Thứ Năm, Thứ Bảy và Chủ nhật có hình phao bơi. Ô Thứ Tư tô vàng, viền đỏ.', 'A calendar for one week. Tuesday, Thursday, Saturday and Sunday have a swim ring. Wednesday is yellow with a red edge.');
  FIG.pages = fig(178, page(10, 18, 124, 116, 'Thứ Năm', 'Thursday', 26) + sheet(138, 18, 124, 116, tx(200, 104, '?', 48)) + sheet(266, 18, 124, 116, g(328, 82, 0.82, kite(0, 0))) + sw(72, 160, 'hôm qua', 'yesterday', 26) + sw(200, 160, 'hôm nay', 'today', 26) + sw(328, 160, 'ngày mai', 'tomorrow', 26),
    'Ba tờ lịch. Tờ hôm qua ghi Thứ Năm. Tờ hôm nay chưa rõ thứ mấy. Tờ ngày mai vẽ con diều.', 'Three calendar pages. Yesterday’s page says Thursday. Today’s day is not shown. Tomorrow’s page has a kite.');
  FIG.wools = fig(150, box(12, 14, 180, 122, '#fff', '#94a3b8', 8) + box(204, 14, 184, 122, '#fff', '#94a3b8', 8) + ln(28, 24, 28, 126, '#64748b', 3, ' stroke-dasharray="6 6"') + ln(220, 24, 220, 126, '#64748b', 3, ' stroke-dasharray="6 6"') + wool('do', 28, 182, 54, '#dc2626') + wool('xanh1', 28, 148, 100, '#2563eb') + wool('xanh2', 220, 340, 54, '#2563eb') + wool('vang', 220, 304, 100, '#eab308'),
    'Tranh trái: dây đỏ dài hơn dây xanh. Tranh phải: chính dây xanh đó dài hơn dây vàng.', 'Left picture: the red string is longer than the blue one. Right picture: that same blue string is longer than the yellow one.');
  FIG.units = fig(196, ln(30, 12, 30, 184, '#64748b', 3, ' stroke-dasharray="6 6"') + span('but', 30, 230, pencil(30, 230, 34)) + row(5, 30, 40, 62, function (x, y) { return '<rect class="obj-ngan" x="' + (x + 1) + '" y="' + y + '" width="38" height="20" rx="5" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>'; }) + span('co', 30, 330, brush(30, 330, 122)) + row(3, 30, 100, 150, function (x, y) { return '<rect class="obj-dai" x="' + (x + 1) + '" y="' + y + '" width="98" height="20" rx="5" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5"/>'; }),
    'Dưới bút chì xếp 5 thanh cam ngắn. Dưới cọ vẽ xếp 3 thanh xanh dài. Hai vật xếp bằng đầu bên trái.', 'Under the pencil are 5 short orange blocks. Under the brush are 3 long blue blocks. Both are lined up at the left.');
  FIG.key = fig(170, span('ghim', 30, 30 + 4 * U, clip(30, 30 + 4 * U, 34)) + span('khoa', 30, 30 + 9 * U, key(30, 30 + 9 * U, 76)) + ruler(30, 106, U, 10),
    'Trên một thước, cái ghim dài từ vạch 0 tới vạch 4. Chìa khoá dài từ vạch 0 tới vạch 9.', 'On one ruler, a paper clip goes from 0 to 4. A key goes from 0 to 9.');
  FIG.fingers = fig(196, span('tay', 170, 306, box(170, 112, 136, 52, '#60a5fa', '#1e3a8a', 7)) + path('M170 24 V10 H306 V60 H170 V58 Q138 74 116 98 Q98 104 100 86 Q126 44 170 24 Z', '#fcd9b6', '#9a3412') + row(4, 170, 34, 44, function (x, y, i) { return '<path class="obj-ngon" d="M' + x + ' ' + y + ' V' + (y + 84) + ' Q' + x + ' ' + (y + 100) + ' ' + (x + 17) + ' ' + (y + 100) + ' Q' + (x + 34) + ' ' + (y + 100) + ' ' + (x + 34) + ' ' + (y + 84) + ' V' + y + '" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' + path('M' + (x + 10) + ' ' + (y + 95) + ' V' + (y + 86) + ' Q' + (x + 17) + ' ' + (y + 78) + ' ' + (x + 24) + ' ' + (y + 86) + ' V' + (y + 95) + ' Z', '#fecdd3', '#fb7185', 2); }),
    'Bàn tay đặt trên cục tẩy xanh. Bốn ngón khép sát che vừa hết chiều dài cục tẩy, ngón cái ở ngoài.', 'A hand rests on a blue rubber. Four fingers close together just cover its length. The thumb is off it.');

  var ALL = [
    q('m1-nh-tens-tt5', 'explain', 'm1-numbers-100', 1, 'Bạn cầm vé sáu mươi tư. Đó là vé nào?', 'Your ticket is number sixty-four. Which one is it?', [
      o('Vé B', 'Ticket B', 'Đúng rồi! Sáu mươi thì chữ số 6 đứng trước.', 'Right! Sixty means the digit 6 comes first.', letter('B')),
      o('Vé A', 'Ticket A', 'Con đọc lại: sáu mươi là mấy chục?', 'Say it again: how many tens are in sixty?', letter('A')) // lỗi: viết số theo chữ số nghe sau, lẫn 64 với 46
    ], 'Sáu mươi tư là 6 chục và 4 đơn vị.', 'Sixty-four is 6 tens and 4 ones.', FIG.tickets),
    q('m1-nh-tens-tt6', 'explain', 'm1-numbers-100', 0, 'Lan nói: “Hai bàn có số que bằng nhau.” Đúng không?', 'Lan says, “Both tables have the same number of sticks.” Is that right?', [
      o('Đúng, bằng nhau', 'Yes, they match', 'Đúng rồi! 10 que rời cũng bằng một bó.', 'Right! 10 loose sticks are the same as one bundle.', pic(box(12, 34, 58, 52, '#fff', INK, 8) + box(90, 34, 58, 52, '#fff', INK, 8) + tx(41, 72, 43, 36) + tx(119, 72, 43, 36) + '<path d="M73 54 H87 M73 66 H87" stroke="#15803d" stroke-width="5"/>', 'Hai thẻ cùng ghi 43.', 'Two cards that both say 43.')),
      o('Sai, không bằng', 'No, they differ', 'Con lấy 10 que rời ở bàn dưới, bó lại rồi đếm.', 'Take 10 loose sticks below, tie them up, then count.', pic(row(4, 6, 38, 36, function (x, y) { return g(x, y, 0.8, bundle(0, 0, 60)); }), 'Bốn bó que.', 'Four bundles of sticks.')) // lỗi: chỉ đếm số bó, thấy ít bó là ít que
    ], '3 bó và 13 que rời cũng là 43 que.', '3 bundles and 13 loose sticks also make 43.', FIG.tables),
    q('m1-nh-compare-tt5', 'compute', 'm1-numbers-100', 1, 'Xếp thẻ từ bé đến lớn. Phải đổi chỗ hai thẻ nào?', 'The cards should go from smallest to biggest. Which two must swap?', [
      o('52 và 49', '52 and 49', 'Đúng rồi! 49 có 4 chục nên đứng trước.', 'Right! 49 has only 4 tens, so it goes first.', swap(52, 49)),
      o('49 và 61', '49 and 61', 'Con đổi thử. Lúc đó 61 có đứng trước 49 không?', 'Try it. Would 61 now come before 49?', swap(49, 61)) // lỗi: thấy chữ số 9 lớn nên đẩy 49 về cuối
    ], 'Đổi xong, hàng thẻ là 47, 49, 52, 61.', 'After the swap, the row is 47, 49, 52, 61.', FIG.cards),
    q('m1-nh-compare-tt6', 'compute', 'm1-numbers-100', 0, 'Các tủ đánh số liền nhau. Tủ vàng mang số mấy?', 'The lockers are numbered in order. What number is the yellow one?', [
      o('Tủ số 80', 'Locker 80', 'Đúng rồi! 79 thêm 1 là vừa đủ 8 chục.', 'Right! 79 and 1 more make exactly 8 tens.', num(80)),
      o('Tủ số 70', 'Locker 70', 'Số ở tủ vàng phải lớn hơn 79. Con đếm tiếp nhé.', 'The yellow one must be more than 79. Keep counting.', num(70)) // lỗi: hết 9 thì viết 0 mà quên tăng số chục
    ], 'Đếm tiếp: 78, 79, 80.', 'Count on: 78, 79, 80.', FIG.lockers),
    q('m1-ah-add-tt5', 'compute', 'm1-add-sub-100', 1, 'Từ lúc trước đến lúc sau, có thêm bao nhiêu quả trứng?', 'How many eggs were added between before and after?', [
      o('20 quả', '20 eggs', 'Đúng rồi! Thêm 2 khay là thêm 2 chục.', 'Right! 2 more trays are 2 more tens.', num(20)),
      o('2 quả', '2 eggs', 'Con mở một khay ra đếm. Trong khay có mấy quả?', 'Look inside one tray. How many eggs does it hold?', num(2)) // lỗi: đếm mỗi khay là 1
    ], 'Số trứng rời không đổi, chỉ thêm 2 khay chục.', 'The loose eggs stay the same. Only 2 trays were added.', FIG.eggs),
    q('m1-ah-add-tt6', 'what-if', 'm1-add-sub-100', 0, 'Con có 50 phiếu. Có đủ đổi cả hộp màu và quyển sổ không?', 'You have 50 points. Is that enough for the crayons and the notebook together?', [
      o('Không đủ', 'Not enough', 'Đúng rồi! Cả hai cần nhiều hơn 50 phiếu.', 'Right! Both together need more than 50 points.', pic(crayons(30, 40), 'Chỉ một hộp màu.', 'Only the crayons.')),
      o('Đủ cả hai', 'Enough', 'Con gộp hai số phiếu lại, rồi so với 50.', 'Put the two numbers together, then compare with 50.', pic(g(6, 38, 0.75, crayons(0, 8)) + g(88, 38, 0.8, book(0, 0)), 'Hộp màu và quyển sổ.', 'The crayons and the notebook.')) // lỗi: so từng món với 50, không cộng
    ], '24 cộng 32 bằng 56. 56 lớn hơn 50.', '24 add 32 makes 56. 56 is more than 50.', FIG.shop),
    q('m1-ah-sub-tt5', 'compute', 'm1-add-sub-100', 0, 'Thùng có 68 viên phấn. Lấy ra như tranh. Trong thùng còn mấy viên?', 'The crate had 68 pieces of chalk. Some are out, as shown. How many are left inside?', [
      o('45 viên', '45 pieces', 'Đúng rồi! Con bớt cả hộp chục và viên rời.', 'Right! You took away both the tens and the ones.', num(45)),
      o('48 viên', '48 pieces', 'Con bớt hai hộp rồi. Còn mấy viên rời ở ngoài?', 'You took away the boxes. What about the loose pieces outside?', num(48)) // lỗi: chỉ bớt chục, quên bớt đơn vị
    ], '6 chục bớt 2 chục, 8 viên bớt 3 viên.', 'Take 2 tens from 6 tens, and 3 ones from 8 ones.', FIG.crate),
    q('m1-ah-sub-tt6', 'explain', 'm1-add-sub-100', 1, 'Nhìn hai bảng, Minh nói: “Còn thiếu 68 ghế.” Đúng không?', 'Minh looks at the boards and says, “We need 68 more chairs.” Is that right?', [
      o('Sai, thiếu 22 ghế', 'No, 22 more', 'Đúng rồi! Lấy số cần bớt đi số đã có.', 'Right! Take the chairs you have from the chairs you need.', num(22)),
      o('Đúng, thiếu 68 ghế', 'Yes, 68 more', 'Cả lớp chỉ cần 45 ghế. Thiếu nhiều hơn thế được không?', 'Only 45 are needed. Can more than that be missing?', num(68)) // lỗi: thấy hai số là cộng
    ], '45 trừ 23 bằng 22.', '45 take away 23 is 22.', FIG.chairs),
    q('m1-cw-clock-tt5', 'explain', 'm1-clock-week', 1, 'Đồng hồ chỉ còn số 12. Bây giờ là mấy giờ?', 'Only the 12 is left on this clock. What time is it?', [
      o('2 giờ', '2 o’clock', 'Đúng rồi! Kim ngắn ở vạch thứ hai sau số 12.', 'Right! The short hand is on the second mark after 12.', words('2 giờ', '2 o’clock', 30)),
      o('12 giờ', '12 o’clock', 'Kim nào cho biết giờ? Con đếm vạch từ số 12 tới kim đó.', 'Which hand shows the hour? Count the marks from 12 to it.', words('12 giờ', '12 o’clock', 27)) // lỗi: đọc kim dài
    ], 'Kim ngắn chỉ giờ. Đếm vạch từ số 12: một, hai.', 'The short hand shows the hour. Count from 12: one, two.', FIG.bare),
    q('m1-cw-clock-tt6', 'compute', 'm1-clock-week', 0, 'Buổi sáng ở lớp kéo dài mấy giờ?', 'How many hours does the morning at school last?', [
      o('3 giờ', '3 hours', 'Đúng rồi! Kim ngắn đi ba bước từ 8 tới 11.', 'Right! The short hand moves three steps from 8 to 11.', num(3)),
      o('4 giờ', '4 hours', 'Từ 8 tới 9 là một bước. Con đếm tiếp các bước.', 'From 8 to 9 is one step. Keep counting the steps.', num(4)) // lỗi: đếm cả số 8 lúc bắt đầu
    ], '8 tới 9, 9 tới 10, 10 tới 11.', '8 to 9, 9 to 10, 10 to 11.', FIG.school),
    q('m1-cw-week-tt5', 'compute', 'm1-clock-week', 1, 'Hôm nay là ô màu vàng. Từ mai đến Chủ nhật còn mấy buổi bơi?', 'Today is the yellow box. From tomorrow to Sunday, how many swims are left?', [
      o('3 buổi', '3 swims', 'Đúng rồi! Chỉ đếm những ngày chưa tới.', 'Right! Count only the days still to come.', num(3)),
      o('4 buổi', '4 swims', 'Buổi nào đã qua rồi? Con đếm từ sau ô vàng nhé.', 'Which swim is already over? Start after the yellow box.', num(4)) // lỗi: đếm cả buổi đã qua
    ], 'Thứ Năm, Thứ Bảy và Chủ nhật. Buổi Thứ Ba đã qua.', 'Thursday, Saturday and Sunday. Tuesday is over.', FIG.week),
    q('m1-cw-week-tt6', 'compute', 'm1-clock-week', 0, 'Nhà mình đi thả diều vào ngày mai. Đó là ngày nào?', 'We will fly a kite tomorrow. Which day is that?', [
      o('Thứ Bảy', 'Saturday', 'Đúng rồi! Hôm qua tới ngày mai là hai bước.', 'Right! From yesterday to tomorrow is two steps.', dayPic('Thứ Bảy', 'Saturday')),
      o('Thứ Sáu', 'Friday', 'Con tìm xem hôm nay là ngày nào trước đã.', 'First find out which day it is today.', dayPic('Thứ Sáu', 'Friday')) // lỗi: chỉ đi tiếp một ngày từ hôm qua
    ], 'Hôm qua Thứ Năm, hôm nay Thứ Sáu, ngày mai Thứ Bảy.', 'Yesterday was Thursday, today is Friday, tomorrow is Saturday.', FIG.pages),
    q('m1-lc-compare-tt5', 'explain', 'm1-length-cm', 0, 'Dây xanh ở hai tranh là một. Dây đỏ hay dây vàng dài hơn?', 'Both pictures show the same blue string. Which is longer, red or yellow?', [
      o('Dây đỏ', 'Red', 'Đúng rồi! Đỏ dài hơn xanh, xanh dài hơn vàng.', 'Right! Red beats blue, and blue beats yellow.', pic(ln(20, 60, 140, 60, '#dc2626', 12), 'Sợi dây đỏ.', 'The red string.')),
      o('Dây vàng', 'Yellow', 'Con so mỗi dây với dây xanh. Dây nào ngắn hơn dây xanh?', 'Compare each one with blue. Which is shorter than blue?', pic(ln(20, 60, 140, 60, '#eab308', 12), 'Sợi dây vàng.', 'The yellow string.')) // lỗi: dây vàng nằm lệch về bên phải nên tưởng dài
    ], 'So với cùng một dây xanh là biết dây nào dài hơn.', 'Comparing both with the same blue string tells us.', FIG.wools),
    q('m1-lc-compare-tt6', 'explain', 'm1-length-cm', 1, 'Bi đếm 5 thanh, 3 thanh rồi nói: “Bút chì dài hơn cọ.” Đúng không?', 'Bi counts 5 blocks and 3 blocks and says, “The pencil is longer.” Is that right?', [
      o('Sai, cọ dài hơn', 'No, the brush is', 'Đúng rồi! Hai loại thanh dài ngắn khác nhau.', 'Right! The two kinds of block are not the same length.', pic(brush(14, 146, 60), 'Cây cọ vẽ.', 'The brush.')),
      o('Đúng, bút dài hơn', 'Yes, the pencil is', 'Các thanh ở hai hàng có dài bằng nhau không?', 'Are the blocks in the two rows the same length?', pic(pencil(14, 146, 60), 'Cây bút chì.', 'The pencil.')) // lỗi: so số thanh khi các thanh không bằng nhau
    ], 'Muốn so bằng số thanh, phải dùng cùng một loại thanh.', 'To compare by counting, use the same kind of block.', FIG.units),
    q('m1-lc-ruler-tt5', 'compute', 'm1-length-cm', 1, 'Chìa khoá dài hơn cái ghim mấy xăng-ti-mét?', 'How many centimetres longer is the key than the paper clip?', [
      o('5 cm', '5 cm', 'Đúng rồi! Từ vạch 4 tới vạch 9 có 5 khoảng.', 'Right! There are 5 spaces from 4 to 9.', words('5 cm', '5 cm', 40)),
      o('9 cm', '9 cm', 'Đó là cả cái chìa khoá. Phần thò ra bắt đầu từ vạch nào?', 'That is the whole key. Where does the extra part start?', words('9 cm', '9 cm', 40)) // lỗi: đọc số ở đầu phải của vật dài
    ], 'Chìa khoá 9 cm, ghim 4 cm. 9 trừ 4 bằng 5.', 'The key is 9 cm and the clip is 4 cm. 9 take away 4 is 5.', FIG.key),
    q('m1-lc-ruler-tt6', 'explain', 'm1-length-cm', 0, 'Mỗi ngón tay rộng chừng 1 xăng-ti-mét. Cục tẩy dài chừng mấy xăng-ti-mét?', 'Each finger is about 1 centimetre wide. About how long is the rubber?', [
      o('4 cm', '4 cm', 'Đúng rồi! Bốn ngón che vừa hết cục tẩy.', 'Right! Four fingers just cover the rubber.', words('4 cm', '4 cm', 40)),
      o('5 cm', '5 cm', 'Ngón cái có nằm trên cục tẩy không? Con đếm lại nhé.', 'Is the thumb on the rubber? Count again.', words('5 cm', '5 cm', 40)) // lỗi: đếm cả ngón cái ở ngoài
    ], 'Chỉ đếm những ngón nằm trên cục tẩy.', 'Count only the fingers on the rubber.', FIG.fingers)
  ];

  KL.toan1BaiMoi9Drills = [
    { id: 'toan1-bm-so-100-3', title: { vi: 'Toán 1 · Luyện các số đến 100 (thêm nữa)', en: 'Maths 1 · Practise numbers to 100 (even more)' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-cong-tru-100-3', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100 (thêm nữa)', en: 'Maths 1 · Practise adding and taking away to 100 (even more)' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-gio-tuan-3', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần (thêm nữa)', en: 'Maths 1 · Practise clock times and days (even more)' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-do-dai-3', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét (thêm nữa)', en: 'Maths 1 · Practise length and centimetres (even more)' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi9Drills };
})(typeof window !== 'undefined' ? window : globalThis);
