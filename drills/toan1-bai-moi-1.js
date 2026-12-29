/* Toán 1, luyện cho hai bài mới (hình phẳng; các số đến 100): 4 kĩ năng m1-sh-*, m1-nh-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, lessons/m1-numbers-100.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, INK = V.INK, GREY = '#cbd5e1';
  var GOAL = { vi: 'Con nhìn tranh, đếm thật kĩ rồi chọn nhé.', en: 'Look at the picture, count with care, then choose.' };

  function poly(pts, fill, cls) { return '<polygon class="obj-' + cls + '" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  /** Bó chục: 10 que buộc dây; bề ngang 38, cao h. */
  function bundle(x, y, h) {
    var s = '';
    for (var i = 0; i < 10; i++) s += '<rect x="' + (x + i * 3.8).toFixed(1) + '" y="' + y + '" width="3.2" height="' + h + '" rx="1.5" fill="#d97706"/>';
    return '<g class="obj-bundle">' + s + '<rect x="' + (x - 2) + '" y="' + (y + h / 2 - 4) + '" width="42" height="8" rx="3" fill="#dc2626"/></g>';
  }
  function stick(x, y, h) { return '<rect class="obj-stick" x="' + x + '" y="' + y + '" width="5" height="' + h + '" rx="2" fill="#d97706"/>'; }
  /** Bó chục và que rời thu nhỏ trong thẻ đáp án 160×120. */
  function mini(t, u) {
    var s = '', i;
    for (i = 0; i < t; i++) s += box(12 + (i % 4) * 22, 14 + Math.floor(i / 4) * 48, 14, 40, '#d97706', '#92400e', 2, ' class="obj-ten"') + ln(12 + (i % 4) * 22, 34 + Math.floor(i / 4) * 48, 26 + (i % 4) * 22, 34 + Math.floor(i / 4) * 48, '#dc2626', 4);
    for (i = 0; i < u; i++) s += box(108 + (i % 4) * 11, 14 + Math.floor(i / 4) * 48, 4, 40, '#d97706', '#92400e', 1, ' class="obj-one"');
    return s;
  }
  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function crate(x, color, u) {
    var s = box(x, 14, 182, 194, color, INK, 12), i;
    for (i = 0; i < 6; i++) s += bundle(x + 18 + (i % 3) * 54, 26 + Math.floor(i / 3) * 60, 48);
    for (i = 0; i < u; i++) s += stick(x + 18 + i * 19, 150, 46);
    return s;
  }
  function seat(x, n) { return '<g class="obj-seat">' + box(x, 34, 52, 56, '#bfdbfe', '#1e3a8a', 8) + box(x - 4, 90, 60, 14, '#60a5fa', '#1e3a8a', 5) + ln(x + 4, 106, x + 4, 124, '#1e3a8a', 5) + ln(x + 48, 106, x + 48, 124, '#1e3a8a', 5) + '</g>' + tx(x + 26, 72, n, n > 99 ? 26 : 34); }

  var SQ = pic(box(46, 26, 68, 68, GREY, INK, 0), 'Một hình vuông.', 'A square.'), RECT = pic(box(24, 36, 112, 48, GREY, INK, 0), 'Một hình chữ nhật.', 'A rectangle.'), TRI = pic(poly([[80, 22], [124, 96], [36, 96]], GREY, 'opt'), 'Một hình tam giác.', 'A triangle.');
  var FIG = {};
  FIG.mix = fig(210, poly([[66, 26], [118, 108], [18, 100]], '#93c5fd', 'tri') + dot(182, 66, 36, '#fde68a', INK, ' class="obj-round"') + poly([[250, 36], [310, 40], [276, 92]], '#fdba74', 'tri') + poly([[344, 40], [384, 80], [344, 120], [304, 80]].map(function (p) { return [p[0], p[1] + 56]; }), '#86efac', 'square') + poly([[70, 196], [176, 178], [150, 120]], '#d8b4fe', 'tri') + box(214, 128, 60, 60, '#fecaca', INK, 0, ' class="obj-square"'),
    'Nhiều hình to nhỏ khác nhau. Hàng trên: hình 3 cạnh to, hình tròn, hình 3 cạnh nhỏ chúc xuống. Hàng dưới: hình 3 cạnh nằm nghiêng, hình vuông, hình vuông xoay nghiêng.', 'Shapes of many sizes. Top row: a big shape with 3 sides, a circle, a small upside-down shape with 3 sides. Bottom row: a tilted shape with 3 sides, a square, a tilted square.');
  FIG.tray = fig(220, '<rect data-part="piece" x="140" y="16" width="120" height="60" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' + arr(200, 82, 200, 104) + box(24, 110, 352, 98, '#d6a36a', '#92400e', 12) + '<rect data-part="hole" x="62" y="122" width="74" height="74" fill="#451a03"/><rect data-part="hole" x="206" y="128" width="124" height="64" fill="#451a03"/>',
    'Mảnh gỗ có hai cạnh dài, hai cạnh ngắn. Bên dưới là khay có hai ô trống khác hình.', 'A wooden piece with two long sides and two short sides. Below is a tray with two holes of different shapes.');
  FIG.join = fig(190, poly([[62, 30], [62, 160], [192, 160]], '#fde047', 'half') + poly([[208, 30], [338, 30], [338, 160]], '#fde047', 'half') + arr(158, 84, 188, 84) + arr(244, 106, 214, 106),
    'Hai mảnh tam giác vàng bằng nhau. Hai cạnh dài nhất quay vào nhau, có mũi tên chỉ đẩy lại gần.', 'Two equal yellow triangles. Their longest sides face each other, with arrows showing them pushed together.');
  FIG.flag = fig(190, poly([[40, 40], [40, 140], [160, 90]], '#f87171', 'flag') + arr(180, 90, 226, 90) + poly([[360, 40], [360, 140], [240, 90]], '#f87171', 'flag'),
    'Lá cờ nhỏ ba cạnh, mũi nhọn quay sang phải. Sau khi lật, mũi nhọn quay sang trái.', 'A small flag with three sides pointing right. After the turn it points left.');
  FIG.sticks = fig(170, box(12, 110, 376, 48, '#e7c9a0', '#92400e', 10) + [0, 1, 2, 3].map(function (i) { return bundle(52 + i * 84, 26, 104); }).join(''), 'Trên bàn có 4 bó que tính, mỗi bó 10 que. Không có que rời.', 'On a table are 4 bundles of sticks, 10 sticks in each. There are no loose sticks.');
  FIG.page = fig(200, box(40, 16, 160, 168, '#fff', INK, 6) + box(200, 16, 160, 168, '#fff', INK, 6) + [0, 1, 2, 3].map(function (i) { return ln(60, 48 + i * 30, 180, 48 + i * 30, '#cbd5e1', 6); }).join('') + ln(220, 48, 340, 48, '#cbd5e1', 6) + ln(220, 78, 340, 78, '#cbd5e1', 6) + tx(280, 158, 82, 56), 'Cuốn sách đang mở. Trang bên phải in số 82.', 'An open book. The right page shows the number 82.');
  FIG.crates = fig(222, '<g data-side="blue">' + crate(12, '#dbeafe', 3) + '</g><g data-side="yellow">' + crate(206, '#fef9c3', 8) + '</g>', 'Hộp xanh có 6 bó chục và 3 que rời. Hộp vàng có 6 bó chục và 8 que rời.', 'The blue box has 6 tens and 3 single sticks. The yellow box has 6 tens and 8 single sticks.');
  FIG.seats = fig(210, seat(24, 1) + seat(98, 2) + seat(172, 3) + [0, 1, 2].map(function (i) { return dot(256 + i * 20, 72, 5, INK); }).join('') + seat(326, 100) + arr(24, 160, 372, 160), 'Một hàng ghế đánh số 1, 2, 3 rồi cứ thế tới 100. Mũi tên chỉ đường đi từ ghế 1.', 'A row of seats numbered 1, 2, 3 and so on up to 100. An arrow shows the way from seat 1.');

  var ALL = [
    q('m1-sh-name-tt1', 'explain', 'm1-shapes', 0, 'Trong tranh có mấy hình tam giác?', 'How many triangles are in the picture?', [
      o('3 hình', '3 triangles', 'Đúng rồi! Nghiêng hay chúc xuống vẫn là tam giác.', 'Right! Tilted or upside down, they are still triangles.', num(3)),
      o('2 hình', '2 triangles', 'Có hình nằm nghiêng đấy. Con đếm cạnh thẳng của từng hình nhé.', 'Some shapes are tilted. Count the straight sides of each one.', num(2)) // lỗi: bỏ sót hình nằm nghiêng
    ], 'Hình nào có đúng 3 cạnh thẳng thì là hình tam giác.', 'A shape with exactly 3 straight sides is a triangle.', FIG.mix),
    q('m1-sh-name-tt2', 'real-world', 'm1-shapes', 1, 'Mảnh gỗ này đặt vừa khít ô nào?', 'Which hole does this wooden piece fit?', [
      o('Ô chữ nhật', 'The rectangle', 'Đúng rồi! Hai cạnh dài, hai cạnh ngắn, vừa khít.', 'Right! Two long sides and two short sides. It fits.', RECT),
      o('Ô hình vuông', 'The square', 'Bốn cạnh của mảnh gỗ có dài bằng nhau không? Con so thử nhé.', 'Are all four sides of the piece the same length? Compare them.', SQ) // lỗi: thấy 4 cạnh là gọi hình vuông
    ], 'Mảnh gỗ có 2 cạnh dài và 2 cạnh ngắn, đó là hình chữ nhật.', 'The piece has 2 long sides and 2 short sides, so it is a rectangle.', FIG.tray),
    q('m1-sh-change-tt1', 'what-if', 'm1-shapes', 1, 'Đẩy hai mảnh sát nhau theo mũi tên. Con được hình gì?', 'Push the two pieces together along the arrows. What shape do you get?', [
      o('Hình vuông', 'A square', 'Đúng rồi! Hình mới có 4 cạnh dài bằng nhau.', 'Right! The new shape has 4 equal sides.', SQ),
      o('Hình tam giác', 'A triangle', 'Con rà ngón tay quanh viền ngoài. Khi ghép xong có mấy cạnh?', 'Trace around the outside. How many sides are there once they join?', TRI) // lỗi: tưởng ghép tam giác vẫn ra tam giác
    ], 'Hai cạnh dài dính vào nhau. Viền ngoài còn 4 cạnh bằng nhau.', 'The long sides join up. The outside has 4 equal sides.', FIG.join),
    q('m1-sh-change-tt2', 'real-world', 'm1-shapes', 0, 'Mai lật lá cờ rồi nói: “Vẫn là tam giác.” Đúng không?', 'Mai turns the flag over and says, “It is still a triangle.” Is that right?', [
      o('Đúng, vẫn tam giác', 'Yes, a triangle', 'Đúng rồi! Lật lại thì lá cờ vẫn có 3 cạnh.', 'Right! After turning, it still has 3 sides.', TRI),
      o('Sai, thành hình khác', 'No, a new shape', 'Con đếm số cạnh trước khi lật, rồi đếm lại sau khi lật nhé.', 'Count the sides before the turn, then count again after it.', pic(poly([[36, 30], [124, 30], [124, 90], [36, 90]], GREY, 'opt') + tx(80, 74, '?', 40), 'Một hình có dấu hỏi.', 'A shape with a question mark.')) // lỗi: tưởng đổi hướng là đổi tên hình
    ], 'Lật hay xoay thì số cạnh không đổi, tên hình cũng không đổi.', 'Turning a shape does not change its sides or its name.', FIG.flag),
    q('m1-nh-tens-tt1', 'compute', 'm1-numbers-100', 1, 'Trên bàn có tất cả bao nhiêu que tính?', 'How many sticks are on the table in all?', [
      o('40 que', '40 sticks', 'Đúng rồi! Mười, hai mươi, ba mươi, bốn mươi.', 'Right! Ten, twenty, thirty, forty.', num(40)),
      o('4 que', '4 sticks', 'Con nhìn kĩ một bó. Trong bó ấy có mấy que?', 'Look closely at one bundle. How many sticks are in it?', num(4)) // lỗi: đếm mỗi bó như một que
    ], 'Mỗi bó 10 que. 4 bó là 4 chục que.', 'Each bundle has 10 sticks. 4 bundles make 4 tens.', FIG.sticks),
    q('m1-nh-tens-tt2', 'real-world', 'm1-numbers-100', 0, 'Con mở sách tới trang này. Đây là trang mấy?', 'You open your book at this page. Which page is it?', [
      o('Tám mươi hai', 'Eighty-two', 'Đúng rồi! Số 8 đứng trước là 8 chục.', 'Right! The 8 comes first, so there are 8 tens.', pic(mini(8, 2), '8 bó chục và 2 que rời.', '8 tens and 2 single sticks.')),
      o('Hai mươi tám', 'Twenty-eight', 'Con chỉ tay vào chữ số đứng trước. Đó là mấy chục?', 'Point to the first digit. How many tens is that?', pic(mini(2, 8), '2 bó chục và 8 que rời.', '2 tens and 8 single sticks.')) // lỗi: đọc ngược hai chữ số
    ], 'Chữ số đứng trước chỉ số chục. Chữ số đứng sau chỉ số que rời.', 'The first digit shows the tens. The second digit shows the ones.', FIG.page),
    q('m1-nh-compare-tt1', 'explain', 'm1-numbers-100', 1, 'Hộp nào có nhiều que tính hơn?', 'Which box has more sticks?', [
      o('Hộp vàng', 'Yellow box', 'Đúng rồi! Số bó bằng nhau, que rời nhiều hơn.', 'Right! The tens match, and it has more ones.', pic(box(34, 30, 92, 62, '#fde047', INK, 8), 'Cái hộp màu vàng.', 'A yellow box.')),
      o('Hộp xanh', 'Blue box', 'Con đếm số bó ở hai hộp trước, rồi đếm tới que rời nhé.', 'Count the bundles in both boxes first, then the single sticks.', pic(box(34, 30, 92, 62, '#60a5fa', INK, 8), 'Cái hộp màu xanh.', 'A blue box.')) // lỗi: chỉ nhìn số bó rồi đoán
    ], 'Hai hộp cùng có 6 chục. 8 que rời nhiều hơn 3 que rời.', 'Both boxes have 6 tens. 8 ones is more than 3 ones.', FIG.crates),
    q('m1-nh-compare-tt2', 'real-world', 'm1-numbers-100', 0, 'Ghế xếp từ 1 đến 100. Đi từ ghế 1, con gặp ghế nào trước?', 'Seats go from 1 to 100. Walking from seat 1, which do you reach first?', [
      o('Ghế 36', 'Seat 36', 'Đúng rồi! 3 chục ít hơn 6 chục nên ghế này gần hơn.', 'Right! 3 tens is less than 6 tens, so this seat is nearer.', num(36)),
      o('Ghế 63', 'Seat 63', 'Con so số chục của hai ghế. Đi từ 1 thì gặp số bé hay số lớn trước?', 'Compare the tens. From 1, do you meet the smaller or the bigger number first?', num(63)) // lỗi: thấy hai số cùng chữ số nên không để ý chỗ đứng
    ], '36 bé hơn 63, nên đi từ ghế 1 sẽ gặp ghế 36 trước.', '36 is less than 63, so you reach seat 36 first.', FIG.seats)
  ];

  KL.toan1BaiMoi1Drills = [
    { id: 'toan1-bm-hinh-phang', title: { vi: 'Toán 1 · Luyện hình phẳng', en: 'Maths 1 · Practise flat shapes' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình xoay, lật, ghép', 'Shapes that turn and join')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-so-100', title: { vi: 'Toán 1 · Luyện các số đến 100', en: 'Maths 1 · Practise numbers to 100' }, goal: GOAL,
      levels: [lv('m1-nh-tens', 'Bó chục và que rời', 'Tens and ones'), lv('m1-nh-compare', 'So sánh hai số', 'Comparing two numbers')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
