/* Toán 1, luyện thêm cho năm bài (các số đến 100; cộng, trừ trong phạm vi 100; giờ đúng và ngày trong tuần; độ dài; bài toán có lời văn): 10 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt9, -tt10), 20 câu, 5 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-100, m1-add-sub-100, m1-clock-week, m1-length-cm, m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-18.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK;
  var chick = V.chick, rabbit = V.rabbit;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };
  var SKIN = '#fcd9b6', EDGE = '#9a3412';

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function sheet(x, y, w, h, inner) { return box(x, y, w, h, '#fff', INK, 8) + '<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (w - 3) + '" height="' + h * 0.24 + '" rx="7" fill="#fdba74"/>' + inner; }
  function page(x, y, w, h, vi, en, size) { return sheet(x, y, w, h, sw(x + w / 2, y + h * 0.62 + size * 0.35, vi, en, size)); }
  function dayPic(vi, en) { return pic(page(5, 18, 150, 84, vi, en, 26), 'Tờ lịch ghi ' + vi + '.', 'A calendar page that says ' + en + '.'); }
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }
  function clip(x1, x2, y) { var w = x2 - x1; return path('M' + (x1 + 22) + ' ' + (y + 8) + ' H' + (x2 - 13) + ' a8 8 0 0 0 0 -16 H' + (x1 + 12) + ' a11 11 0 0 0 0 22 H' + (x2 - 24), 'none', '#2563eb', 4); }
  function pencil(x1, x2, y) { return box(x1, y - 9, 14, 18, '#f9a8d4', '#9d174d', 3) + box(x1 + 14, y - 9, x2 - x1 - 34, 18, '#4ade80', '#166534', 0) + path('M' + (x2 - 20) + ' ' + (y - 9) + ' L' + x2 + ' ' + y + ' L' + (x2 - 20) + ' ' + (y + 9) + ' Z', '#fde68a', '#166534'); }
  function rule2(x0, y, u, a, b, broken) { var s = broken ? path('M' + (x0 - 14) + ' ' + y + ' l8 14 l-10 12 l9 14 l-7 14 H' + (x0 + (b - a) * u + 20) + ' V' + y + ' Z', '#fef9c3', '#a16207', 3) : box(x0 - 14, y, (b - a) * u + 34, 54, '#fef9c3', '#a16207', 5), i; for (i = a; i <= b; i++) s += ln(x0 + (i - a) * u, y + 2, x0 + (i - a) * u, y + 14, INK, 2.5) + tx(x0 + (i - a) * u, y + 42, i, 26); return s; }
  function handClock(cx, cy, r, long, short, size, few) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, a, b;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - size * 0.78, n * 30); s += !few || n === 12 || n === 4 ? tx(p[0], p[1] + size * 0.35, n, size) : dot(p[0], p[1], 2.5, INK, INK); }
    a = at(cx, cy, r - size * 1.43, long * 30); b = at(cx, cy, r * 0.36, short * 30);
    return '<g data-kim="' + long + ',' + short + '">' + s + ln(cx, cy, a[0], a[1], '#2563eb', 5) + ln(cx, cy, b[0], b[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  function sum(a, d, b, vi, en) { return pic(box(8, 28, 144, 64, '#fff', INK, 8) + tx(80, 74, a + ' ' + d + ' ' + b, 40), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function bottle(x, y, s) { return g(x, y, s, box(-9, -44, 18, 12, '#1d4ed8', '#1e3a8a', 3) + path('M-10 -32 H10 L20 -16 V36 H-20 V-16 Z', '#7dd3fc', '#1e3a8a')); }
  function stick(x, y, c) { return '<g class="obj-que">' + ln(x, y, x, y + 62, '#7f1d1d', 9) + ln(x, y, x, y + 62, c || '#fb923c', 5) + '</g>'; }
  function bundle(x, y) { return '<g class="obj-bo">' + row(5, x + 5, 7, y, function (a, b) { return ln(a, b, a, b + 62, '#7f1d1d', 8) + ln(a, b, a, b + 62, '#fb923c', 5); }) + box(x - 1, y + 17, 40, 30, '#fff', '#7f1d1d', 5) + tx(x + 19, y + 41, 10, 26) + '</g>'; }
  function pile(x, y, t, u) { return row(t, x, 45, y, bundle) + row(u, x + t * 45 + 10, 14, y, function (a, b) { return stick(a, b); }); }
  function card(x, y, n, c, w) { return box(x, y, w || 96, 70, c || '#fff', INK, 8) + tx(x + (w || 96) / 2, y + 51, n, 46); }
  function saySign(x, y, w, s) { return box(x, y, w, 52, '#dcfce7', '#15803d', 10) + tx(x + w / 2, y + 38, s, 34); }
  function clockPic(n) { return pic(handClock(80, 60, 56, 12, n, 17, 1).replace(/font-size="17"/g, 'font-size="26"'), 'Đồng hồ chỉ ' + n + ' giờ.', 'A clock showing ' + n + ' o’clock.'); }
  function handPic(long) { return pic(ln(80, long ? 104 : 88, 80, long ? 16 : 44, long ? '#2563eb' : '#dc2626', long ? 6 : 12) + dot(80, long ? 104 : 88, 7, INK), long ? 'Kim dài màu xanh.' : 'Kim ngắn màu đỏ.', long ? 'The long blue hand.' : 'The short red hand.'); }
  function rope(x1, x2, y, c, e) { return ln(x1, y, x2, y, e, 16) + ln(x1, y, x2, y, c, 10); }
  function ropePic(c, e, vi, en) { return pic(rope(24, 136, 60, c, e), 'Sợi dây ' + vi + '.', 'The ' + en + ' rope.'); }
  function cardPic(c, vi, en) { return pic(box(34, 24, 92, 72, c, INK, 8), 'Tấm thẻ ' + vi + '.', 'The ' + en + ' card.'); }
  function cutTag(x, y, n) { return '<g data-cat="' + n + '">' + box(x, y, 172, 42, '#fff', '#dc2626', 8, ' stroke-dasharray="7 5"') + sw(x + 86, y + 30, 'cắt ' + n + ' cm', 'cut ' + n + ' cm', 28) + '</g>'; }
  function egg2(x, y) { return '<ellipse class="obj-trung" cx="' + x + '" cy="' + y + '" rx="11" ry="14" fill="#fff7ed" stroke="#9a3412" stroke-width="2.5"/>'; }
  function nest(x, n) { return '<g data-ro="' + n + '">' + row(n, x - (n - 1) * 12.5, 25, 52, egg2) + path('M' + (x - 58) + ' 60 H' + (x + 58) + ' L' + (x + 42) + ' 104 H' + (x - 42) + ' Z', '#d6a36a', '#92400e', 3) + '</g>'; }
  function toy(x, y, c, cls, s) { return g(x, y, s || 1, path('M-20 6 V-3 H-12 L-7 -13 H7 L13 -3 H20 V6 Z', c, INK, 2.5) + dot(-10, 7, 5, '#334155') + dot(10, 7, 5, '#334155'), cls); }
  function busPic(n) { return pic(box(18, 26, 124, 62, '#fde047', '#a16207', 10) + dot(46, 92, 11, '#334155') + dot(114, 92, 11, '#334155') + tx(80, 73, n, 46), 'Xe buýt chở ' + n + ' bạn.', 'A bus with ' + n + ' children.'); }
  function chickPic(n) { return pic(chick(44, 62, 1) + tx(112, 78, n, 48), n + ' con gà.', n + ' chicks.'); }
  function cmPic(n) { return pic(ln(30, 38, 130, 38, '#dc2626', 5) + ln(30, 26, 30, 50, '#dc2626', 5) + ln(130, 26, 130, 50, '#dc2626', 5) + tx(80, 92, n + ' cm', 38), 'Đoạn dài ' + n + ' xăng-ti-mét.', 'A length of ' + n + ' centimetres.'); }
  function barPic(n) { return pic(stick(44, 28, '#38bdf8') + tx(104, 78, n, 48), n + ' que xanh.', n + ' blue sticks.'); }

  var FIG = {};
  FIG.swapped = fig(178, card(16, 58, 26, '#fef08a') + arr(122, 93, 150, 93) + pile(162, 20, 5, 0) + bundle(162, 96) + stick(226, 96) + stick(244, 96),
    'Thẻ ghi số 26. Bên cạnh có 6 bó chục que và 2 que rời.', 'A card says 26. Beside it are 6 bundles of ten sticks and 2 loose sticks.');
  FIG.untie = fig(196, '<g data-khay="truoc">' + pile(14, 60, 3, 4) + '</g>' + arr(222, 90, 254, 90, '#dc2626') + '<g data-khay="sau">' + bundle(274, 14) + bundle(322, 14) + row(14, 272, 8.4, 108, function (x, y) { return '<g class="obj-que">' + ln(x, y, x, y + 62, '#c2410c', 4.5) + '</g>'; }) + '</g>',
    'Bên trái có 3 bó chục và 4 que rời. Mũi tên chỉ sang phải: một bó đã tháo ra, còn 2 bó chục và nhiều que rời.', 'On the left are 3 bundles of ten and 4 loose sticks. An arrow points right: one bundle is untied, so there are 2 bundles and many loose sticks.');
  FIG.flip = fig(152, '<g data-the="nau,47">' + card(46, 54, 47, '#d6a36a', 110) + '</g><g data-the="xanh,39">' + card(244, 54, 39, '#86efac', 110) + '</g>' + [101, 299].map(function (x) { return path('M' + (x - 22) + ' 46 Q' + x + ' 6 ' + (x + 22) + ' 46 M' + (x + 8) + ' 38 L' + (x + 22) + ' 46 L' + (x + 27) + ' 30 M' + (x - 27) + ' 30 L' + (x - 22) + ' 46 L' + (x - 8) + ' 38', 'none', '#dc2626', 4); }).join(''),
    'Thẻ nâu ghi số 47. Thẻ xanh ghi số 39. Trên mỗi thẻ có mũi tên đổi chỗ hai chữ số.', 'The brown card says 47. The green card says 39. An arrow over each card swaps its two digits.');
  FIG.three = fig(186, [4, 1, 7].map(function (n, i) { return '<g data-so="' + n + '">' + card(62 + i * 100, 14, n, '#fef08a', 76) + '</g>'; }).join('') + box(122, 100, 76, 70, '#fff', '#64748b', 8, ' stroke-dasharray="7 5"') + box(202, 100, 76, 70, '#fff', '#64748b', 8, ' stroke-dasharray="7 5"'),
    'Ba thẻ số: 4, 1, 7. Bên dưới có hai ô trống nằm cạnh nhau.', 'Three number cards: 4, 1, 7. Below are two empty spaces side by side.');
  FIG.forgot = fig(172, '<g data-khay="a">' + pile(12, 14, 3, 6) + '</g>' + tx(252, 58, '+', 44) + '<g data-khay="b">' + pile(280, 14, 1, 2) + '</g>' + kid(118, 128, 0.9, '#60a5fa') + saySign(154, 102, 110, 46),
    'Bên trái có 3 bó chục và 6 que rời. Bên phải có 1 bó chục và 2 que rời. Lan nói 46.', 'On the left are 3 bundles of ten and 6 loose sticks. On the right are 1 bundle and 2 loose sticks. Lan says 46.');
  FIG.more = fig(186, card(16, 10, 43, '#fff') + '<g data-khay="co">' + pile(14, 100, 4, 3) + '</g>' + arr(298, 131, 250, 131, '#dc2626') + '<g data-khay="them">' + pile(308, 100, 1, 2) + '</g>',
    'Đang có 4 bó chục và 3 que rời, thẻ ghi 43. Mũi tên thêm vào 1 bó chục và 2 que rời.', 'There are 4 bundles of ten and 3 loose sticks, and a card says 43. An arrow adds 1 bundle and 2 loose sticks.');
  FIG.minus = fig(172, pile(24, 14, 5, 6) + kid(62, 128, 0.9, '#f87171') + saySign(98, 102, 226, '56 − 20 = 36'),
    'Có 5 bó chục và 6 que rời. Nam giơ bảng ghi 56 trừ 20 bằng 36.', 'There are 5 bundles of ten and 6 loose sticks. Nam holds a sign: 56 take away 20 equals 36.');
  FIG.pears = fig(186, path('M54 62 Q114 -20 174 62', 'none', '#92400e', 7) + path('M34 62 H194 L174 160 H54 Z', '#d6a36a', '#92400e', 3) + box(74, 82, 80, 58, '#fff', '#92400e', 6) + tx(114, 126, 35, 44) + arr(204, 92, 246, 92, '#dc2626') + '<ellipse cx="318" cy="142" rx="66" ry="14" fill="#fff" stroke="#475569" stroke-width="3"/>' + box(278, 72, 80, 58, '#fff', '#475569', 6) + tx(318, 116, 12, 44),
    'Trong giỏ còn 35 quả lê. Mũi tên chỉ 12 quả lê vừa lấy ra đĩa.', 'There are 35 pears left in the basket. An arrow shows 12 pears just moved to a plate.');
  FIG.film = fig(204, handClock(110, 102, 90, 12, 8, 26) + box(222, 58, 160, 92, '#1e293b', INK, 8) + sw(302, 96, 'Phim dài', 'Film', 28).replace(/fill="#0f172a"/g, 'fill="#fff"') + sw(302, 134, '2 giờ', '2 hours', 30).replace(/fill="#0f172a"/g, 'fill="#fde047"'),
    'Đồng hồ lúc hết phim: kim ngắn chỉ số 8, kim dài chỉ số 12. Biển ghi phim dài 2 giờ.', 'The clock when the film ends: short hand on 8, long hand on 12. A sign says the film is 2 hours long.');
  FIG.three3 = fig(210, handClock(200, 105, 94, 12, 3, 26),
    'Đồng hồ: kim ngắn màu đỏ chỉ số 3, kim dài màu xanh chỉ số 12.', 'A clock: the short red hand points to 3 and the long blue hand points to 12.');
  FIG.chain = fig(132, [['Thứ Bảy', 'Sat'], ['Chủ nhật', 'Sun'], ['Thứ Hai', 'Mon']].map(function (d, i) { return page(6 + i * 133, 14, 122, 76, d[0], d[1], 26); }).join('') + arr(50, 110, 350, 110, '#dc2626'),
    'Ba tờ lịch nối nhau từ trái sang phải: Thứ Bảy, Chủ nhật, Thứ Hai.', 'Three calendar pages in a row, left to right: Saturday, Sunday, Monday.');
  FIG.tomorrow = fig(142, [['Hôm qua', 'Yesterday'], ['Hôm nay', 'Today'], ['Ngày mai', 'Tomorrow']].map(function (d, i) { var x = 6 + i * 131; return sw(x + 63, 34, d[0], d[1], 26) + box(x, 48, 126, 78, i === 2 ? '#fef08a' : '#fff', INK, 8) + (i === 2 ? sw(x + 63, 96, 'Thứ Tư', 'Wed', 28) : tx(x + 63, 101, '?', 40)); }).join(''),
    'Ba ô: hôm qua có dấu hỏi, hôm nay có dấu hỏi, ngày mai ghi Thứ Tư.', 'Three boxes: yesterday has a question mark, today has a question mark, tomorrow says Wednesday.');
  FIG.ropes = fig(188, '<g data-day="nau" data-x="24,376">' + rope(24, 376, 28, '#b45309', '#451a03') + '</g>' + cutTag(204, 44, 2) + '<g data-day="xanh" data-x="24,376">' + rope(24, 376, 116, '#4ade80', '#166534') + '</g>' + cutTag(204, 132, 5),
    'Dây nâu và dây xanh dài bằng nhau. Sắp cắt bớt dây nâu 2 xăng-ti-mét, dây xanh 5 xăng-ti-mét.', 'The brown rope and the green rope are equally long. 2 centimetres will be cut off the brown one and 5 centimetres off the green one.');
  FIG.units = fig(164, span('but', 20, 380, pencil(20, 380, 28)) + row(6, 20, 60, 72, function (x, y) { return '<g class="obj-kep">' + clip(x + 2, x + 58, y) + '</g>'; }) + span('que', 20, 140, box(20, 112, 120, 16, '#38bdf8', '#075985', 4)) + ln(20, 92, 20, 144, '#64748b', 2.5, ' stroke-dasharray="5 5"') + ln(140, 50, 140, 144, '#64748b', 2.5, ' stroke-dasharray="5 5"'),
    'Bút chì dài bằng 6 cái kẹp giấy. Que xanh dài bằng 2 cái kẹp giấy.', 'The pencil is as long as 6 paper clips. The blue stick is as long as 2 paper clips.');
  FIG.folded = fig(156, rule2(30, 84, 34, 0, 10) + span('day', 30, 166, path('M30 46 H156 a10 10 0 0 1 0 22 H30', 'none', '#7f1d1d', 13) + path('M30 46 H156 a10 10 0 0 1 0 22 H30', 'none', '#f87171', 8)),
    'Sợi dây đỏ gấp đôi đặt trên thước, từ vạch 0 đến vạch 4.', 'A red string folded in half lies on a ruler from 0 to 4.');
  FIG.gap = fig(150, rule2(30, 78, 34, 0, 10) + span('tay', 30, 98, box(30, 36, 68, 36, '#f9a8d4', '#9d174d', 7)) + span('hop', 268, 370, box(268, 30, 102, 42, '#93c5fd', '#1e3a8a', 4)) + ln(98, 20, 98, 74, '#dc2626', 3, ' stroke-dasharray="5 5"') + ln(268, 20, 268, 74, '#dc2626', 3, ' stroke-dasharray="5 5"') + tx(183, 60, '?', 40, '#dc2626'),
    'Trên thước, cục tẩy hồng từ vạch 0 đến vạch 2. Hộp xanh từ vạch 7 đến vạch 10. Ở giữa là khoảng trống có dấu hỏi.', 'On a ruler, a pink rubber goes from 0 to 2 and a blue box from 7 to 10. Between them is a gap with a question mark.');
  FIG.nests = fig(192, nest(72, 4) + nest(200, 2) + nest(328, 3) + kid(112, 150, 0.9, '#facc15') + saySign(148, 124, 128, '4 + 2'),
    'Ba rổ trứng: 4 quả, 2 quả, 3 quả. Minh giơ bảng ghi 4 cộng 2.', 'Three baskets of eggs: 4, 2 and 3. Minh holds a sign: 4 plus 2.');
  FIG.cars = fig(186, row(7, 36, 54, 36, function (x, y) { return toy(x, y, '#38bdf8', 'xanh'); }) + row(4, 36, 54, 86, function (x, y) { return toy(x, y, '#f87171', 'do'); }) + kid(120, 144, 0.9, '#a78bfa') + saySign(156, 118, 128, '7 − 4'),
    'Có 7 xe xanh và 4 xe đỏ. Mai giơ bảng ghi 7 trừ 4.', 'There are 7 blue cars and 4 red cars. Mai holds a sign: 7 take away 4.');
  FIG.bus = fig(168, box(112, 26, 176, 92, '#fde047', '#a16207', 14) + dot(150, 124, 16, '#334155') + dot(250, 124, 16, '#334155') + box(160, 42, 80, 58, '#fff', '#a16207', 6) + tx(200, 86, 14, 44) + '<g data-xe="xuong">' + row(2, 26, 34, 84, function (x, y) { return kid(x, y, 0.85, '#fb923c'); }) + '</g>' + arr(98, 34, 34, 34, '#dc2626') + '<g data-xe="len">' + row(3, 312, 32, 84, function (x, y) { return kid(x, y, 0.85, '#4ade80'); }) + '</g>' + arr(376, 34, 304, 34, '#15803d'),
    'Xe buýt có 14 bạn. Mũi tên đỏ: 2 bạn xuống xe. Mũi tên xanh: 3 bạn lên xe.', 'A bus has 14 children. Red arrow: 2 children get off. Green arrow: 3 children get on.');
  FIG.chicks = fig(176, path('M16 60 H144 L128 142 H32 Z', '#d6a36a', '#92400e', 3) + chick(56, 44, 0.8) + chick(110, 44, 0.8) + box(42, 76, 76, 52, '#fff', '#92400e', 6) + tx(80, 117, 15, 42) + '<g data-ra="ga">' + row(4, 184, 58, 126, function (x, y) { return chick(x, y, 0.8); }) + '</g>' + arr(152, 78, 214, 78, '#dc2626') + row(3, 256, 50, 56, function (x, y) { return rabbit(x, y, 0.8); }),
    'Rổ có 15 con gà. Mũi tên chỉ 4 con gà đi ra ngoài. Gần đó có 3 con thỏ.', 'The basket had 15 chicks. An arrow shows 4 chicks that have just left it. Nearby are 3 rabbits.');

  var ALL = [
    q('m1-nh-tens-tt9', 'explain', 'm1-numbers-100', 1, 'An xếp que cho số 26 như tranh. An xếp đúng chưa?', 'An lays out sticks for 26 as shown. Is that right?', [
      o('Sai, là 62', 'No, it is 62', 'Đúng rồi! Có 6 bó chục và 2 que rời.', 'Right! There are 6 tens and 2 loose sticks.', num(62)),
      o('Đúng, là 26', 'Yes, it is 26', 'Con đếm xem có mấy bó chục. Chữ số chỉ bó chục đứng đâu?', 'Count the bundles of ten. Where does the tens digit go?', num(26)) // lỗi: thấy đủ hai chữ số 2 và 6 là tin
    ], 'Chữ số đứng trước cho biết có mấy bó chục.', 'The first digit tells how many tens.', FIG.swapped),
    q('m1-nh-tens-tt10', 'what-if', 'm1-numbers-100', 0, 'Tháo một bó ra thành que rời. Lúc này có tất cả mấy que?', 'One bundle is untied. How many sticks are there in all now?', [
      o('34 que', '34 sticks', 'Đúng rồi! Không thêm, không bớt que nào.', 'Right! No sticks were added or taken away.', num(34)),
      o('24 que', '24 sticks', 'Bớt một bó, nhưng các que trong bó đó đi đâu?', 'One bundle fewer, but where did its sticks go?', num(24)) // lỗi: thấy ít đi một bó thì trừ luôn 10
    ], 'Tháo bó ra thì số que vẫn như cũ.', 'Untying a bundle does not change how many there are.', FIG.untie),
    q('m1-nh-compare-tt9', 'what-if', 'm1-numbers-100', 1, 'Đổi chỗ hai chữ số trên mỗi thẻ. Lúc này thẻ nào lớn hơn?', 'Swap the two digits on each card. Which card is bigger now?', [
      o('Thẻ xanh', 'Green card', 'Đúng rồi! 93 lớn hơn 74.', 'Right! 93 is bigger than 74.', cardPic('#86efac', 'xanh', 'green')),
      o('Thẻ nâu', 'Brown card', 'Lúc đầu thì phải. Đổi chỗ xong, mỗi thẻ là số mấy?', 'It was at first. What does each card say after the swap?', cardPic('#d6a36a', 'nâu', 'brown')) // lỗi: so hai số lúc chưa đổi
    ], 'Đổi chữ số đứng trước thì phải so lại.', 'When the first digit changes, compare again.', FIG.flip),
    q('m1-nh-compare-tt10', 'compute', 'm1-numbers-100', 0, 'Chọn hai thẻ, ghép thành số lớn nhất. Đó là số nào?', 'Pick two cards and make the biggest number. What is it?', [
      o('Số 74', '74', 'Đúng rồi! 7 đứng trước nên có 7 chục.', 'Right! 7 goes first, so there are 7 tens.', num(74)),
      o('Số 47', '47', 'Con chọn thẻ tốt rồi. Thử đổi chỗ hai thẻ xem sao?', 'Good cards. What if you swap their places?', num(47)) // lỗi: chọn đúng hai thẻ nhưng ghép theo thứ tự trên bàn
    ], 'Chữ số lớn nhất nên đứng ở hàng chục.', 'Put the biggest digit in the tens place.', FIG.three),
    q('m1-ah-add-tt9', 'explain', 'm1-add-sub-100', 1, 'Gộp hai bên, Lan nói có 46 que. Lan đúng chưa?', 'Lan puts both sides together and says 46. Is that right?', [
      o('Sai, là 48', 'No, it is 48', 'Đúng rồi! Lan quên 2 que rời bên phải.', 'Right! Lan forgot the 2 loose sticks on the right.', num(48)),
      o('Đúng, là 46', 'Yes, it is 46', 'Con gộp các bó. Rồi gộp cả que rời ở hai bên xem?', 'Put the bundles together. Then the loose sticks from both sides?', num(46)) // lỗi: gộp bó chục rồi quên gộp que rời
    ], 'Gộp bó với bó, rồi gộp que rời với que rời.', 'Add tens to tens, then ones to ones.', FIG.forgot),
    q('m1-ah-add-tt10', 'compute', 'm1-add-sub-100', 0, 'Đang có 43 que, thêm như mũi tên. Lúc sau có mấy que?', 'There are 43 sticks. More come in at the arrow. How many now?', [
      o('55 que', '55 sticks', 'Đúng rồi! Thêm 1 chục và 2 que rời.', 'Right! That adds 1 ten and 2 ones.', num(55)),
      o('46 que', '46 sticks', 'Bó mới có mấy que? Con đếm nó là một que à?', 'How many sticks are in the new bundle? Did it count as one?', num(46)) // lỗi: đếm một bó như một que
    ], 'Một bó là 10 que, không phải 1 que.', 'One bundle is 10 sticks, not 1.', FIG.more),
    q('m1-ah-sub-tt9', 'explain', 'm1-add-sub-100', 0, 'Nam lấy 20 que đi rồi viết như bảng. Nam đúng chưa?', 'Nam takes 20 sticks away and writes this. Is it right?', [
      o('Đúng, còn 36', 'Yes, 36 left', 'Đúng rồi! 20 que là 2 bó chục.', 'Right! 20 sticks are 2 bundles.', num(36)),
      o('Sai, còn 54', 'No, 54 left', 'Thế này là lấy đi 2 que. Đề bài lấy đi mấy que?', 'That takes away 2 sticks. How many does Nam take?', num(54)) // lỗi: bớt 2 que rời thay vì 2 bó chục
    ], 'Bớt 20 que thì bớt 2 bó, que rời giữ nguyên.', 'To take away 20, take 2 bundles. The loose sticks stay.', FIG.minus),
    q('m1-ah-sub-tt10', 'compute', 'm1-add-sub-100', 1, 'Lấy 12 quả lê ra đĩa, giỏ còn 35. Lúc đầu giỏ có mấy quả?', '12 pears are taken out and 35 are left. How many were there at first?', [
      o('47 quả', '47 pears', 'Đúng rồi! 35 quả còn lại và 12 quả lấy ra.', 'Right! The 35 left and the 12 taken out.', num(47)),
      o('23 quả', '23 pears', 'Lúc chưa lấy ra, giỏ nhiều lê hơn hay ít lê hơn 35?', 'Before any were taken, were there more or fewer than 35?', num(23)) // lỗi: thấy lấy ra là trừ
    ], 'Con bỏ lê trên đĩa lại vào giỏ là ra.', 'Put the pears back to find out.', FIG.pears),
    q('m1-cw-clock-tt9', 'compute', 'm1-clock-week', 1, 'Đồng hồ chỉ lúc hết phim. Phim bắt đầu lúc mấy giờ?', 'The clock shows when the film ends. When did it start?', [
      o('6 giờ', '6 o’clock', 'Đúng rồi! Lùi lại 2 giờ: 7 giờ, rồi 6 giờ.', 'Right! Go back 2 hours: 7, then 6.', clockPic(6)),
      o('10 giờ', '10 o’clock', 'Phim bắt đầu trước hay sau khi hết phim?', 'Does a film start before or after it ends?', clockPic(10)) // lỗi: đếm tới thay vì đếm lùi
    ], 'Tìm lúc bắt đầu thì đếm lùi lại.', 'To find the start, count back.', FIG.film),
    q('m1-cw-clock-tt10', 'what-if', 'm1-clock-week', 0, 'Đúng một giờ nữa, kim nào lại chỉ đúng số cũ?', 'In exactly one hour, which hand points to the same number again?', [
      o('Kim dài', 'Long hand', 'Đúng rồi! Kim dài đi hết một vòng về số 12.', 'Right! It goes all the way round, back to 12.', handPic(1)),
      o('Kim ngắn', 'Short hand', 'Lúc đó là 4 giờ. Kim này sẽ chỉ số mấy?', 'It will be 4 o’clock. Where will this hand point?', handPic(0)) // lỗi: nghĩ kim ngắn đi chậm nên đứng yên
    ], 'Mỗi giờ, kim ngắn sang số tiếp theo.', 'Each hour, the short hand moves to the next number.', FIG.three3),
    q('m1-cw-week-tt9', 'explain', 'm1-clock-week', 0, 'Bi xếp ba ngày nối tiếp nhau. Bi xếp đúng chưa?', 'Bi puts three days in a row. Are they in the right order?', [
      o('Đúng, nối nhau', 'Yes, in order', 'Đúng rồi! Hết Chủ nhật là sang tuần mới.', 'Right! After Sunday a new week begins.', pic(path('M56 62 L74 82 L108 38', 'none', '#475569', 9), 'Dấu tích màu xám.', 'A grey tick.')),
      o('Sai, nhầm ngày', 'No, mixed up', 'Hôm nay Chủ nhật thì ngày mai là thứ mấy?', 'If today is Sunday, what day is tomorrow?', pic(path('M58 38 L102 82 M102 38 L58 82', 'none', '#475569', 9), 'Dấu chéo màu xám.', 'A grey cross.')) // lỗi: nghĩ Thứ Hai phải đứng đầu, không đứng sau Chủ nhật
    ], 'Các ngày trong tuần nối thành vòng.', 'The days of the week go round and round.', FIG.chain),
    q('m1-cw-week-tt10', 'compute', 'm1-clock-week', 1, 'Ngày mai là Thứ Tư. Vậy hôm qua là thứ mấy?', 'Tomorrow is Wednesday. What day was yesterday?', [
      o('Thứ Hai', 'Monday', 'Đúng rồi! Hôm nay Thứ Ba, lùi thêm một ngày.', 'Right! Today is Tuesday, then one more day back.', dayPic('Thứ Hai', 'Mon')),
      o('Thứ Ba', 'Tuesday', 'Lùi một ngày mới đến hôm nay. Con lùi tiếp xem?', 'One day back is only today. Go back once more?', dayPic('Thứ Ba', 'Tue')) // lỗi: lùi một ngày rồi dừng
    ], 'Từ ngày mai về hôm qua phải lùi hai ngày.', 'From tomorrow to yesterday is two days back.', FIG.tomorrow),
    q('m1-lc-compare-tt9', 'what-if', 'm1-length-cm', 1, 'Hai dây dài bằng nhau. Cắt xong, dây nào còn dài hơn?', 'The ropes are equally long. After cutting, which one is longer?', [
      o('Dây nâu', 'Brown rope', 'Đúng rồi! Dây này bị cắt ít hơn.', 'Right! Less was cut off this one.', ropePic('#b45309', '#451a03', 'nâu', 'brown')),
      o('Dây xanh', 'Green rope', 'Số 5 lớn hơn. Nhưng đó là phần còn lại hay phần cắt đi?', '5 is bigger. But is that the part left or the part cut off?', ropePic('#4ade80', '#166534', 'xanh', 'green')) // lỗi: thấy số lớn hơn thì chọn
    ], 'Cắt đi càng nhiều, phần còn lại càng ngắn.', 'The more you cut off, the shorter it gets.', FIG.ropes),
    q('m1-lc-compare-tt10', 'compute', 'm1-length-cm', 0, 'Bút chì dài bằng 6 cái kẹp. Bút dài bằng mấy que xanh?', 'The pencil is 6 clips long. How many blue sticks long is it?', [
      o('3 que', '3 sticks', 'Đúng rồi! Một que dài bằng 2 cái kẹp.', 'Right! One stick is as long as 2 clips.', barPic(3)),
      o('12 que', '12 sticks', 'Que dài hơn kẹp. Vậy cần nhiều que hơn hay ít que hơn?', 'A stick is longer than a clip. Do you need more or fewer?', barPic(12)) // lỗi: gấp đôi số đo thay vì chia đôi
    ], 'Vật dùng để đo càng dài thì đếm càng ít.', 'The longer the measuring thing, the fewer you count.', FIG.units),
    q('m1-lc-ruler-tt9', 'what-if', 'm1-length-cm', 1, 'Sợi dây đang gấp đôi. Kéo thẳng ra, dây dài mấy xăng-ti-mét?', 'The string is folded in half. How long is it when opened out?', [
      o('8 cm', '8 cm', 'Đúng rồi! Có hai đoạn, mỗi đoạn 4 cm.', 'Right! There are two parts, 4 cm each.', cmPic(8)),
      o('4 cm', '4 cm', 'Thước mới đo một nửa. Nửa kia nằm ở đâu?', 'The ruler shows one half. Where is the other half?', cmPic(4)) // lỗi: đọc luôn số trên thước
    ], 'Gấp đôi thì có hai đoạn dài bằng nhau.', 'Folded in half means two equal parts.', FIG.folded),
    q('m1-lc-ruler-tt10', 'compute', 'm1-length-cm', 0, 'Khoảng trống giữa cục tẩy và hộp dài mấy xăng-ti-mét?', 'How long is the gap between the rubber and the box?', [
      o('5 cm', '5 cm', 'Đúng rồi! Từ vạch 2 đến vạch 7.', 'Right! It goes from 2 to 7.', cmPic(5)),
      o('7 cm', '7 cm', 'Số này đếm từ vạch 0. Khoảng trống bắt đầu ở vạch mấy?', 'That counts from 0. Where does the gap start?', cmPic(7)) // lỗi: đọc vạch cuối mà quên vạch đầu
    ], 'Con đếm từng khoảng 1 cm, từ đầu này đến đầu kia.', 'Count each 1 cm space from one end to the other.', FIG.gap),
    q('m1-wp-choose-tt9', 'explain', 'm1-word-problems', 0, 'Minh tìm tất cả số trứng. Phép tính của Minh đủ chưa?', 'Minh wants the number of all the eggs. Is anything missing?', [
      o('Thiếu số 3', '3 is missing', 'Đúng rồi! Phải cộng cả ba rổ.', 'Right! Add all three baskets.', num(3)),
      o('Đủ cả rồi', 'All is there', 'Con chỉ vào từng rổ. Mỗi rổ là số nào trong bảng?', 'Point to each basket. Which number on the sign is it?', sum(4, '+', 2, '4 cộng 2', '4 plus 2')) // lỗi: nghĩ phép tính chỉ có hai số
    ], 'Hỏi tất cả thì không bỏ sót rổ nào.', 'To find them all, do not miss any basket.', FIG.nests),
    q('m1-wp-choose-tt10', 'explain', 'm1-word-problems', 1, 'Mai viết 7 trừ 4 cho tranh này. Mai đang tìm gì?', 'Mai writes 7 take away 4 here. What is Mai finding?', [
      o('Xanh hơn mấy xe', 'How many more blue', 'Đúng rồi! So hai bên thì làm phép trừ.', 'Right! To compare two groups, take away.', pic(row(7, 17, 21, 40, function (x, y) { return toy(x, y, '#38bdf8', 'x', 0.48); }) + row(4, 17, 21, 80, function (x, y) { return toy(x, y, '#f87171', 'x', 0.48) + ln(x, 50, x, 68, '#475569', 2.5); }), 'Xe xanh và xe đỏ xếp thành cặp, dư ra mấy xe xanh.', 'Blue and red cars in pairs, with some blue cars left over.')),
      o('Tất cả mấy xe', 'How many in all', 'Tìm tất cả thì gộp lại hay bớt đi?', 'To find them all, do you join or take away?', pic(row(7, 23, 19, 44, function (x, y) { return toy(x, y, '#38bdf8', 'x', 0.42); }) + row(4, 23, 19, 78, function (x, y) { return toy(x, y, '#f87171', 'x', 0.42); }) + box(6, 22, 148, 76, 'none', '#475569', 26), 'Một vòng khoanh cả xe xanh và xe đỏ.', 'One loop round all the blue and red cars.')) // lỗi: thấy hai nhóm là nghĩ gộp
    ], 'Cùng một tranh có thể hỏi hai câu khác nhau.', 'One picture can have two different questions.', FIG.cars),
    q('m1-wp-answer-tt9', 'compute', 'm1-word-problems', 1, 'Xe có 14 bạn. 2 bạn xuống, 3 bạn lên. Lúc sau có mấy bạn?', 'A bus has 14 children. 2 get off and 3 get on. How many now?', [
      o('15 bạn', '15 children', 'Đúng rồi! 14 bớt 2 còn 12, thêm 3.', 'Right! 14 take away 2 is 12, then add 3.', busPic(15)),
      o('12 bạn', '12 children', 'Các bạn đã xuống xe rồi. Còn ai lên nữa không?', 'Some have got off. Is anyone getting on?', busPic(12)) // lỗi: làm một bước rồi dừng
    ], 'Có hai việc xảy ra thì tính cả hai.', 'Two things happen, so work out both.', FIG.bus),
    q('m1-wp-answer-tt10', 'compute', 'm1-word-problems', 0, 'Rổ có 15 con gà, 4 con ra ngoài. Trong rổ còn mấy con gà?', 'The basket had 15 chicks and 4 went out. How many chicks are left in it?', [
      o('11 con gà', '11 chicks', 'Đúng rồi! 15 bớt 4. Thỏ không tính.', 'Right! 15 take away 4. The rabbits do not count.', chickPic(11)),
      o('14 con gà', '14 chicks', 'Số này tính cả thỏ. Bài hỏi con vật nào?', 'That counts the rabbits too. Which animal is the question about?', chickPic(14)) // lỗi: cộng thêm 3 con thỏ
    ], 'Đọc kĩ xem bài hỏi con vật nào.', 'Check which animal the question asks about.', FIG.chicks)
  ];

  KL.toan1BaiMoi15Drills = [
    { id: 'toan1-bm-so-100-5', title: { vi: 'Toán 1 · Luyện các số đến 100 (phần 5)', en: 'Maths 1 · Practise numbers to 100 (part 5)' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-cong-tru-100-5', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 100 (phần 5)', en: 'Maths 1 · Practise adding and taking away to 100 (part 5)' }, goal: GOAL,
      levels: [lv('m1-ah-add', 'Cộng chục, cộng đơn vị', 'Adding tens and ones'), lv('m1-ah-sub', 'Trừ chục, trừ đơn vị', 'Taking away tens and ones')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-gio-tuan-5', title: { vi: 'Toán 1 · Luyện giờ đúng và ngày trong tuần (phần 5)', en: 'Maths 1 · Practise clock times and days (part 5)' }, goal: GOAL,
      levels: [lv('m1-cw-clock', 'Đọc giờ đúng', 'Reading o’clock times'), lv('m1-cw-week', 'Hôm qua, ngày mai', 'Yesterday, tomorrow')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-do-dai-5', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét (phần 5)', en: 'Maths 1 · Practise length and centimetres (part 5)' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(12, 16) },
    { id: 'toan1-bm-loi-van-5', title: { vi: 'Toán 1 · Luyện bài toán có lời văn (phần 5)', en: 'Maths 1 · Practise word problems (part 5)' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing the sum'), lv('m1-wp-answer', 'Trả lời đúng câu hỏi', 'Answering the question')], questions: ALL.slice(16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi15Drills };
})(typeof window !== 'undefined' ? window : globalThis);
