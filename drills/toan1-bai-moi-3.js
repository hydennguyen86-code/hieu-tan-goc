/* Toán 1, luyện cho hai bài mới (độ dài và xăng-ti-mét; vị trí): 4 kĩ năng m1-lc-*, m1-ps-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-length-cm, lessons/m1-position.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-3.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };
  /** Vật có hai đầu x1, x2: phép thử đọc data-x1, data-x2 để đo lại. */
  function span(name, x1, x2, inner) { return '<g data-vat="' + name + '" data-x1="' + x1 + '" data-x2="' + x2 + '">' + inner + '</g>'; }

  function comb(x, y, w) { return span('luoc', x, x + w, box(x, y, w, 14, '#60a5fa', '#1e3a8a', 4) + row(Math.floor((w - 8) / 9), x + 8, 9, y + 14, function (a, b) { return ln(a, b, a, b + 20, '#1e3a8a', 4); })); }
  function brush(x, y, w) { return span('chai', x, x + w, box(x, y + 18, w, 12, '#fde047', '#a16207', 6) + row(5, x + w - 38, 8, y + 18, function (a, b) { return ln(a, b, a, b - 14, '#0369a1', 5); })); }
  function squares(cls, x, y, n, u) { return row(n, x, u, y, function (a, b) { return box(a, b, u, u, '#fff', '#64748b', 0, ' class="obj-' + cls + '"'); }); }
  function spoon(name, x1, x2, y, c, e) { return span(name, x1, x2, path('M' + (x1 + 4) + ' ' + y + ' H' + (x2 - 46), 'none', e, 13) + path('M' + (x1 + 4) + ' ' + y + ' H' + (x2 - 46), 'none', c, 8) + '<ellipse cx="' + (x2 - 26) + '" cy="' + y + '" rx="26" ry="17" fill="' + c + '" stroke="' + e + '" stroke-width="2.5"/>'); }
  /** Thước n cm, vạch 0 ở x0, mỗi cm rộng u; show: các số được ghi. */
  function ruler(x0, y, u, n, show, h) {
    var s = box(x0 - 14, y, n * u + 34, h || 54, '#fef9c3', '#a16207', 5), i;
    for (i = 0; i <= n; i++) s += ln(x0 + i * u, y + 2, x0 + i * u, y + 14, INK, 2.5) + (!show || show.indexOf(i) >= 0 ? tx(x0 + i * u, y + 42, i, 26) : '');
    return s;
  }
  function chalk(name, x1, x2, y, c) { return span(name, x1, x2, box(x1, y, x2 - x1, 24, c, '#475569', 5)); }
  function straw(x1, x2, y) { return span('ong', x1, x2, box(x1, y, x2 - x1, 14, '#fdba74', '#c2410c', 3) + row(Math.floor((x2 - x1) / 22), x1 + 14, 22, y, function (a) { return ln(a, y + 2, a + 5, y + 12, '#c2410c', 3); })); }

  /* Đồ trong tủ, vẽ quanh gốc, vừa ô 90×70. */
  var VASE = path('M-12 -2 Q-22 16 -12 30 H12 Q22 16 12 -2 Z', '#93c5fd', '#1e3a8a') + path('M0 -4 V-20', 'none', '#16a34a', 4) + [0, 60, 120, 180, 240, 300].map(function (d) { var a = d * Math.PI / 180; return dot(9 * Math.cos(a), -24 + 9 * Math.sin(a), 5, '#fde047', '#a16207'); }).join('') + dot(0, -24, 5, '#78350f', '#78350f');
  var CLOCK = dot(0, 0, 29, '#fff', '#334155') + [0, 90, 180, 270].map(function (d) { var a = d * Math.PI / 180; return ln(23 * Math.cos(a), 23 * Math.sin(a), 27 * Math.cos(a), 27 * Math.sin(a), INK, 3); }).join('') + ln(0, 0, 0, -20, '#2563eb', 4) + ln(0, 0, 12, 6, '#dc2626', 5);
  var FRAME = box(-32, -26, 64, 52, '#b45309', '#78350f', 3) + box(-24, -18, 48, 36, '#e0f2fe', '#78350f', 1) + dot(12, -8, 6, '#fde047', '#ca8a04') + path('M-23 17 L-8 -2 L4 11 L12 4 L23 17 Z', '#4ade80', '#15803d', 2);
  var HAT = path('M-20 14 Q-20 -22 0 -22 Q20 -22 20 14 Z', '#fde68a', '#92400e') + '<ellipse cx="0" cy="16" rx="38" ry="9" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' + path('M-20 6 Q0 14 20 6', 'none', '#dc2626', 6);
  var BALL = dot(0, 0, 27, '#f87171', '#991b1b') + path('M-27 0 Q0 -14 27 0 M0 -27 Q14 0 0 27', 'none', '#991b1b', 2.5);
  var BOOK = box(-24, -28, 48, 56, '#86efac', '#166534', 3) + ln(-15, -27, -15, 27, '#166534', 3) + box(-6, -16, 22, 12, '#fff', '#166534', 1);
  function item(x, y, s, name, inner) { return '<g data-do="' + name + '" data-x="' + x + '" data-y="' + y + '">' + g(x, y, s, inner) + '</g>'; }

  function duck(x, y, s, hat, dark) { return g(x, y, s, path('M4 26 V36 M14 26 V36', 'none', '#c2410c', 4) + path('M34 -2 Q40 26 6 28 Q-22 26 -18 4 Q0 12 34 -2 Z', '#fef08a', '#a16207') + dot(-16, -12, 17, '#fef08a', '#a16207') + path('M-32 -12 Q-46 -12 -46 -6 Q-38 -2 -31 -5 Z', '#f97316', '#9a3412', 2) + '<circle cx="-21" cy="-15" r="2.6" fill="' + INK + '"/>' + path('M-32 -23 Q-16 -52 1 -23 Z', hat, dark) + path('M8 6 Q22 6 24 16 Q12 22 6 14', 'none', '#a16207', 2.5), 'duck'); }
  function kid(x, y, s, shirt, extra) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>' + (extra || ''), 'kid'); }
  var CAP = path('M-16 -29 Q0 -52 16 -29 Z', '#ef4444', '#991b1b', 2) + ln(-16, -29, 25, -29, '#991b1b', 5), BAG = box(-29, -8, 16, 30, '#3b82f6', '#1e3a8a', 5) + ln(-13, -4, -8, 12, '#1e3a8a', 4), FLAG = path('M13 6 L26 0', 'none', SKIN, 7) + ln(27, 14, 27, -44, '#78350f', 4) + path('M27 -44 L52 -34 L27 -24 Z', '#fde047', '#a16207');
  function chest(x, y, w, h, letters) { var s = box(x, y, w * 2 + 24, h * 2 + 24, '#d6a36a', '#92400e', 6); return s + letters.map(function (c, i) { var a = x + 8 + (i % 2) * (w + 8), b = y + 8 + (i > 1 ? h + 8 : 0); return '<g data-ngan="' + c + '" data-x="' + a + '" data-y="' + b + '">' + box(a, b, w, h, '#fef3c7', '#92400e', 4) + tx(a + w / 2, b + h / 2 + 8, c, 34) + ln(a + w / 2 - 12, b + h - 10, a + w / 2 + 12, b + h - 10, '#92400e', 5) + '</g>'; }).join(''); }
  function drawer(c) { return pic(box(18, 18, 124, 84, '#fef3c7', '#92400e', 6) + tx(80, 72, c, 44) + ln(62, 88, 98, 88, '#92400e', 6), 'Ngăn tủ ghi chữ ' + c + '.', 'A drawer with the letter ' + c + '.'); }

  var FIG = {}, U = 34;
  FIG.squares = fig(212, comb(40, 22, 232) + squares('to', 40, 62, 4, 58).replace(/height="58"/g, 'height="34"') + brush(40, 120, 168) + squares('nho', 40, 158, 6, 28),
    'Chiếc lược xanh và chiếc bàn chải vàng xếp bằng đầu bên trái. Dưới lược có 4 ô to. Dưới bàn chải có 6 ô nhỏ.', 'A blue comb and a yellow toothbrush are lined up at the left. Under the comb are 4 big boxes. Under the toothbrush are 6 small boxes.');
  FIG.spoons = fig(156, spoon('nau', 26, 300, 50, '#d6a36a', '#92400e') + spoon('do', 200, 374, 108, '#f87171', '#991b1b'),
    'Thìa nâu ở trên, thìa đỏ ở dưới. Hai thìa đặt lệch nhau, đầu bên phải của thìa đỏ nhô ra xa hơn.', 'A brown spoon above and a red spoon below. They are not lined up, and the red one sticks out further on the right.');
  FIG.chalks = fig(196, chalk('trang', 30 + U, 30 + 5 * U, 24, '#fff') + chalk('hong', 30, 30 + 5 * U, 68, '#f9a8d4') + [0, 1, 5].map(function (i) { return ln(30 + i * U, i === 0 ? 94 : i === 1 ? 50 : 94, 30 + i * U, 116, '#64748b', 2, ' stroke-dasharray="4 5"'); }).join('') + ruler(30, 118, U, 10),
    'Trên thước có hai viên phấn. Viên trắng nằm từ vạch 1 tới vạch 5. Viên hồng nằm từ vạch 0 tới vạch 5.', 'Two pieces of chalk above a ruler. The white one goes from 1 to 5. The pink one goes from 0 to 5.');
  FIG.straw = fig(150, straw(30 + 2 * U, 30 + 9 * U, 42) + ruler(30, 66, U, 10), 'Ống hút màu cam đặt trên thước, từ vạch 2 tới vạch 9.', 'An orange straw on a ruler, from 2 to 9.');
  FIG.shelf = fig(212, box(26, 14, 348, 184, '#e7c9a0', '#92400e', 6) + box(34, 22, 332, 80, '#fffbeb', '#92400e', 2) + box(34, 110, 332, 80, '#fffbeb', '#92400e', 2) + item(90, 62, 1, 'lọ hoa', VASE) + item(200, 62, 1, 'đồng hồ', CLOCK) + item(310, 64, 1, 'khung ảnh', FRAME) + item(90, 152, 1, 'mũ', HAT) + item(200, 152, 1, 'quả bóng', BALL) + item(310, 152, 1, 'quyển sách', BOOK),
    'Kệ hai tầng. Tầng trên từ trái sang phải: lọ hoa, đồng hồ, khung ảnh. Tầng dưới: mũ, quả bóng, quyển sách.', 'A shelf with two levels. Top, left to right: a vase, a clock, a photo frame. Bottom: a hat, a ball, a book.');
  FIG.chest = fig(216, chest(74, 12, 114, 84, ['A', 'B', 'C', 'D']), 'Tủ có bốn ngăn. Hàng trên: A bên trái, B bên phải. Hàng dưới: C bên trái, D bên phải.', 'A cabinet with four drawers. Top row: A on the left, B on the right. Bottom row: C on the left, D on the right.');
  FIG.ducks = fig(170, '<rect x="4" y="120" width="392" height="46" rx="10" fill="#bbf7d0"/><ellipse cx="42" cy="142" rx="38" ry="18" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>' + duck(142, 98, 1, '#3b82f6', '#1e3a8a') + duck(236, 98, 1, '#facc15', '#a16207') + duck(330, 98, 1, '#fb923c', '#9a3412') + arr(230, 24, 150, 24),
    'Ao ở bên trái. Ba chú vịt đi sang trái về phía ao. Từ trái sang phải: vịt mũ xanh, vịt mũ vàng, vịt mũ cam.', 'The pond is on the left. Three ducklings walk left towards it. From left to right: blue hat, yellow hat, orange hat.');
  FIG.bus = fig(180, ln(8, 164, 392, 164, '#64748b', 5) + kid(48, 108, 1.2, '#d9f99d', CAP) + kid(128, 108, 1.2, '#e9d5ff', BAG) + kid(200, 108, 1.2, '#fed7aa', FLAG) + box(284, 34, 106, 112, '#fbbf24', '#92400e', 10) + box(292, 62, 32, 84, '#fff7ed', '#92400e', 3) + box(332, 50, 22, 32, '#bae6fd', '#0369a1', 3) + box(360, 50, 22, 32, '#bae6fd', '#0369a1', 3) + dot(356, 148, 15, '#334155') + dot(356, 148, 6, '#e2e8f0'),
    'Xe buýt ở bên phải. Ba bạn xếp hàng quay về phía xe. Gần xe nhất là bạn cầm cờ, rồi tới bạn đeo ba lô xanh, cuối là bạn đội mũ đỏ.', 'The bus is on the right. Three children queue facing it. Nearest the bus is the child with a flag, then the one with a blue bag, then the one in a red cap.');

  function mini(x1, x2, show, extra, vi, en) { return pic(ruler(17, 58, 14, 9, show, 50) + straw(17 + x1 * 14, 17 + x2 * 14, 38) + (extra || ''), vi, en); }
  var ALL = [
    q('m1-lc-compare-tt1', 'explain', 'm1-length-cm', 0, 'Con nhìn kĩ hai vật và các ô ở dưới. Vật nào dài hơn?', 'Look at both things and the boxes below. Which is longer?', [
      o('Chiếc lược', 'The comb', 'Đúng rồi! 4 ô này to hơn, nên lược dài hơn.', 'Right! These 4 boxes are bigger, so the comb is longer.', pic(comb(22, 44, 116), 'Chiếc lược xanh.', 'A blue comb.')),
      o('Bàn chải', 'The toothbrush', 'Ô ở hai hàng có to bằng nhau không? Con nhìn đầu bên phải nữa nhé.', 'Are the boxes the same size in both rows? Check the right ends too.', pic(brush(22, 42, 116), 'Chiếc bàn chải vàng.', 'A yellow toothbrush.')) // lỗi: đếm 6 ô nhiều hơn 4 ô mà ô khác cỡ
    ], 'Hai hàng dùng ô khác cỡ. Con không so số ô với nhau được.', 'The two rows use boxes of different sizes, so you cannot compare the counts.', FIG.squares),
    q('m1-lc-compare-tt2', 'explain', 'm1-length-cm', 1, 'Thìa đỏ nhô ra xa hơn. Hà nói thìa đỏ dài hơn. Đúng không?', 'The red spoon sticks out further. Ha says it is longer. Is that right?', [
      o('Sai, đỏ ngắn hơn', 'No, it is shorter', 'Đúng rồi! Xếp bằng một đầu là thấy ngay.', 'Right! Line up one end and you can see it.', pic(spoon('nau', 12, 148, 42, '#d6a36a', '#92400e') + spoon('do', 12, 98, 82, '#f87171', '#991b1b') + ln(8, 18, 8, 104, '#64748b', 3), 'Hai thìa xếp bằng đầu trái, thìa đỏ ngắn hơn.', 'Two spoons lined up at the left; the red one is shorter.')),
      o('Đúng, đỏ dài hơn', 'Yes, it is longer', 'Hai đầu bên trái đã xếp bằng nhau chưa? Con thử kéo thìa đỏ về xem.', 'Are the left ends lined up? Imagine sliding the red spoon back.', pic(spoon('nau', 12, 98, 42, '#d6a36a', '#92400e') + spoon('do', 12, 148, 82, '#f87171', '#991b1b') + ln(8, 18, 8, 104, '#64748b', 3), 'Hai thìa xếp bằng đầu trái, thìa đỏ dài hơn.', 'Two spoons lined up at the left; the red one is longer.')) // lỗi: chỉ nhìn đầu nhô ra
    ], 'Đặt lệch thì đầu nhô ra chưa nói lên vật nào dài.', 'When things are not lined up, the end that sticks out tells you nothing.', FIG.spoons),
    q('m1-lc-ruler-tt1', 'compute', 'm1-length-cm', 0, 'Viên phấn nào dài 5 cm?', 'Which piece of chalk is 5 cm long?', [
      o('Phấn hồng', 'Pink chalk', 'Đúng rồi! Viên này đi từ vạch 0 tới vạch 5.', 'Right! It goes from 0 to 5.', pic(chalk('hong', 30, 130, 48, '#f9a8d4'), 'Viên phấn hồng.', 'A pink piece of chalk.')),
      o('Phấn trắng', 'White chalk', 'Đầu bên trái viên này ở vạch số mấy?', 'Which mark is its left end on?', pic(chalk('trang', 30, 130, 48, '#fff'), 'Viên phấn trắng.', 'A white piece of chalk.')) // lỗi: chỉ đọc số ở đầu phải
    ], 'Phấn trắng bắt đầu từ vạch 1 nên chỉ dài 4 cm.', 'The white chalk starts at 1, so it is only 4 cm long.', FIG.chalks),
    q('m1-lc-ruler-tt2', 'real-world', 'm1-length-cm', 1, 'Muốn nhìn số là biết ống hút dài mấy cm, con làm gì trước?', 'You want to read the straw’s length off the ruler. What do you do first?', [
      o('Dịch về vạch 0', 'Slide it to 0', 'Đúng rồi! Rồi con đọc số ở đầu bên kia.', 'Right! Then read the number at the other end.', mini(0, 7, [0], '', 'Ống hút có đầu trái ở vạch 0.', 'The straw with its left end at 0.')),
      o('Đọc ngay số 9', 'Read number 9', 'Đầu bên trái ống hút đang ở vạch mấy?', 'Which mark is the left end of the straw on?', mini(2, 9, [9], arr(143, 10, 143, 34), 'Ống hút vẫn nằm lệch, mũi tên chỉ số 9.', 'The straw is still not at 0; an arrow points to 9.')) // lỗi: đọc số ở đầu phải khi chưa đặt ở 0
    ], 'Khi một đầu ở vạch 0, số ở đầu kia chính là độ dài.', 'With one end at 0, the number at the other end is the length.', FIG.straw),
    q('m1-ps-grid-tt1', 'explain', 'm1-position', 1, 'Vật nào ở ngay dưới đồng hồ và ở bên phải cái mũ?', 'What is just below the clock and to the right of the hat?', [
      o('Quả bóng', 'The ball', 'Đúng rồi! Quả bóng hợp với cả hai điều.', 'Right! The ball fits both clues.', pic(g(80, 60, 1.4, BALL), 'Quả bóng đỏ.', 'A red ball.')),
      o('Quyển sách', 'The book', 'Vật này ở bên phải mũ rồi. Nhìn thẳng lên trên có gặp đồng hồ không?', 'It is to the right of the hat. Look straight up: is the clock there?', pic(g(80, 60, 1.4, BOOK), 'Quyển sách xanh.', 'A green book.')) // lỗi: mới xét một điều
    ], 'Từ đồng hồ nhìn thẳng xuống là gặp quả bóng.', 'Look straight down from the clock and you meet the ball.', FIG.shelf),
    q('m1-ps-grid-tt2', 'real-world', 'm1-position', 0, 'Mẹ cất gấu ở ngăn trên, bên phải. Con mở ngăn nào?', 'Mum put teddy in the top drawer on the right. Which one do you open?', [
      o('Ngăn B', 'Drawer B', 'Đúng rồi! Ở hàng trên và ở bên phải.', 'Right! It is in the top row, on the right.', drawer('B')),
      o('Ngăn D', 'Drawer D', 'Ngăn này ở bên phải rồi. Nó ở hàng trên hay hàng dưới?', 'It is on the right. Is it in the top row or the bottom row?', drawer('D')) // lỗi: mới xét bên phải
    ], 'Hàng trên có A và B. Bên phải là B.', 'The top row has A and B. B is on the right.', FIG.chest),
    q('m1-ps-order-tt1', 'explain', 'm1-position', 0, 'Đàn vịt đi về phía ao. Vịt mũ vàng đi ngay sau bạn nào?', 'The ducklings walk to the pond. Who is yellow hat right behind?', [
      o('Vịt mũ xanh', 'Blue hat', 'Đúng rồi! Bạn này gần ao hơn nên đi trước.', 'Right! That one is nearer the pond, so it goes first.', pic(duck(82, 66, 1.3, '#3b82f6', '#1e3a8a'), 'Vịt đội mũ xanh.', 'A duckling in a blue hat.')),
      o('Vịt mũ cam', 'Orange hat', 'Đàn vịt đi sang bên nào? Bạn nào tới ao trước?', 'Which way are they walking? Who gets to the pond first?', pic(duck(82, 66, 1.3, '#fb923c', '#9a3412'), 'Vịt đội mũ cam.', 'A duckling in an orange hat.')) // lỗi: tưởng hàng nào cũng đi sang phải
    ], 'Hàng đi sang trái thì bạn ở bên trái đi trước.', 'When a line walks left, the one on the left goes first.', FIG.ducks),
    q('m1-ps-order-tt2', 'what-if', 'm1-position', 1, 'Bạn cầm cờ lên xe rồi. Ai lên tiếp theo?', 'The child with the flag has got on. Who gets on next?', [
      o('Bạn ba lô', 'Blue bag', 'Đúng rồi! Bạn này đứng ngay sau bạn cầm cờ.', 'Right! That child was just behind the flag.', pic(kid(84, 58, 1.1, '#e9d5ff', BAG), 'Bạn đeo ba lô xanh.', 'A child with a blue bag.')),
      o('Bạn mũ đỏ', 'Red cap', 'Xe ở bên nào? Bây giờ bạn nào đứng gần cửa xe nhất?', 'Where is the bus? Who is nearest the door now?', pic(kid(78, 62, 1.1, '#d9f99d', CAP), 'Bạn đội mũ đỏ.', 'A child in a red cap.')) // lỗi: đếm từ bên trái
    ], 'Cả hàng quay về phía xe. Ai gần xe hơn thì lên trước.', 'The queue faces the bus. Whoever is nearer gets on first.', FIG.bus)
  ];

  KL.toan1BaiMoi3Drills = [
    { id: 'toan1-bm-do-dai', title: { vi: 'Toán 1 · Luyện độ dài và xăng-ti-mét', en: 'Maths 1 · Practise length and centimetres' }, goal: GOAL,
      levels: [lv('m1-lc-compare', 'So sánh độ dài', 'Comparing lengths'), lv('m1-lc-ruler', 'Đo bằng thước', 'Measuring with a ruler')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri', title: { vi: 'Toán 1 · Luyện vị trí', en: 'Maths 1 · Practise position' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau trong hàng', 'In front and behind')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi3Drills };
})(typeof window !== 'undefined' ? window : globalThis);
