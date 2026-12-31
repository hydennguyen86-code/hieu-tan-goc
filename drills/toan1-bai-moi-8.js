/* Toán 1, luyện thêm cho bài Ghép hình: 2 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-8.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, ln = V.ln, box = V.box, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  /** Miếng tam giác theo ba đỉnh; full: đã đặt vào khung, không thì là chỗ trống viền đứt. */
  function tri(P, full) { return '<path class="obj-' + (full ? 'mieng' : 'cho') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + (full ? '#fde047' : 'none') + '" stroke="' + (full ? '#a16207' : '#64748b') + '" stroke-width="3" stroke-linejoin="round"' + (full ? '' : ' stroke-dasharray="7 6"') + '/>'; }
  function lid(ch, x, y, w, h, c, e) { return '<g data-nap="' + ch + ',' + w + ',' + h + '">' + box(x, y, w, h, c, e, 4) + box(x + 9, y + 9, w - 18, h - 18, 'none', e, 2) + '</g>'; }
  function dash(x1, y1, x2, y2) { return ln(x1, y1, x2, y2, '#475569', 3, ' stroke-dasharray="7 6"'); }
  function cloth(x, y, w, h) { return box(x, y, w, h, '#bfdbfe', '#1e3a8a', 2, ' data-khan="' + w + ',' + h + '"'); }
  function opened(n) { return pic(box(35, 15, 90, 90, '#bfdbfe', '#1e3a8a', 2) + ln(80, 15, 80, 105, '#1e3a8a', 3) + (n === 4 ? ln(35, 60, 125, 60, '#1e3a8a', 3) : ''), 'Chiếc khăn có ' + n + ' ô.', 'A cloth with ' + n + ' parts.'); }

  var FIG = {};
  FIG.fill = fig(164, tri([[200, 22], [80, 22], [200, 142]]) + tri([[200, 142], [200, 22], [320, 142]]) + tri([[200, 22], [320, 22], [320, 142]]) + box(80, 22, 240, 120, 'none', INK) + tri([[80, 22], [80, 142], [200, 142]], true),
    'Một khung dài chia thành bốn chỗ tam giác bằng nhau. Một chỗ đã có miếng vàng.', 'A long frame split into four equal triangle spaces. One space already has a yellow piece.');
  FIG.lids = fig(204, '<g data-hop="130,84">' + box(16, 40, 130, 84, '#d6a36a', '#92400e', 4) + box(26, 50, 110, 64, '#78350f', '#451a03', 2) + '</g>' + lid('A', 180, 40, 92, 84, '#93c5fd', '#1e3a8a') + lid('B', 300, 17, 84, 130, '#86efac', '#166534') + tx(226, 188, 'A', 34) + tx(342, 188, 'B', 34),
    'Chiếc hộp nằm ngang, chưa có nắp. Nắp A nằm ngang nhưng ngắn hơn hộp. Nắp B dài bằng hộp, đang dựng dọc.', 'A box lies sideways with no lid. Lid A lies sideways but is shorter than the box. Lid B is as long as the box and stands upright.');
  FIG.fold = fig(150, cloth(18, 20, 110, 110) + dash(73, 22, 73, 128) + arr(142, 75, 178, 75) + cloth(194, 20, 55, 110) + dash(196, 75, 247, 75) + arr(262, 75, 298, 75) + cloth(316, 48, 55, 55),
    'Chiếc khăn vuông gấp đôi thành miếng dài. Miếng dài lại gấp đôi thành miếng vuông nhỏ.', 'A square cloth is folded in half to make a long piece. The long piece is folded in half to make a small square.');
  FIG.push = fig(222, [14, 128].map(function (y) { return box(100, y, 160, 80, '#fdba74', '#9a3412', 0, ' data-bia="160,80"') + dash(180, y + 2, 180, y + 78); }).join('') + arr(300, 34, 300, 92) + arr(300, 188, 300, 130),
    'Hai miếng bìa bằng nhau, miếng trên và miếng dưới. Mỗi miếng gồm hai ô vuông liền nhau. Mũi tên chỉ đẩy hai miếng sát lại.', 'Two equal cards, one above the other. Each is two squares side by side. Arrows show them pushed together.');

  var ALL = [
    q('m1-ms-fit-tt3', 'compute', 'm1-make-shapes', 0, 'Cần thêm mấy miếng như miếng vàng để lấp kín khung?', 'How many more pieces like the yellow one will fill the frame?', [
      o('3 miếng', '3 pieces', 'Đúng rồi! Một chỗ đã có miếng vàng rồi.', 'Right! One space already has its piece.', num(3)),
      o('4 miếng', '4 pieces', 'Bài hỏi cần thêm mấy miếng. Con chỉ đếm các chỗ còn trống nhé.', 'It asks how many more. Count only the empty spaces.', num(4)) // lỗi: đếm cả miếng đã đặt
    ], 'Khung có 4 chỗ, đã lấp 1 chỗ. Còn trống 3 chỗ.', 'The frame has 4 spaces and 1 is filled. 3 are empty.', FIG.fill),
    q('m1-ms-fit-tt4', 'real-world', 'm1-make-shapes', 1, 'Hộp này mất nắp. Con được xoay nắp. Nắp nào đậy vừa?', 'This box has lost its lid. You may turn a lid. Which one fits?', [
      o('Nắp B', 'Lid B', 'Đúng rồi! Xoay ngang ra là bằng cái hộp.', 'Right! Turn it sideways and it is the same as the box.', pic(box(48, 10, 64, 100, '#86efac', '#166534', 4) + tx(80, 76, 'B', 44), 'Nắp B xanh lá.', 'Green lid B.')),
      o('Nắp A', 'Lid A', 'Nắp này nằm giống hộp, nhưng có dài bằng hộp không?', 'This lid lies the same way as the box. Is it as long?', pic(box(42, 24, 76, 70, '#93c5fd', '#1e3a8a', 4) + tx(80, 75, 'A', 44), 'Nắp A xanh dương.', 'Blue lid A.')) // lỗi: chọn nắp cùng chiều đặt, không so độ dài
    ], 'Xoay thì hình không đổi cỡ. Phải so độ dài các cạnh.', 'Turning does not change the size. Compare how long the sides are.', FIG.lids),
    q('m1-ms-make-tt3', 'what-if', 'm1-make-shapes', 1, 'Gấp đôi khăn hai lần rồi mở ra. Có mấy ô bằng nhau?', 'Fold the cloth in half twice, then open it. How many equal parts?', [
      o('4 ô', '4 parts', 'Đúng rồi! Lần gấp sau chia đôi cả hai phần.', 'Right! The second fold splits both halves.', opened(4)),
      o('2 ô', '2 parts', 'Đó là sau lần gấp đầu. Con gấp thử tờ giấy hai lần nhé.', 'That is after the first fold. Try it with some paper.', opened(2)) // lỗi: gấp hai lần nên đoán hai ô
    ], 'Gấp một lần được 2 ô. Gấp lần nữa, mỗi ô lại chia đôi.', 'One fold makes 2 parts. The next fold splits each one in half.', FIG.fold),
    q('m1-ms-make-tt4', 'explain', 'm1-make-shapes', 0, 'Đẩy hai miếng bìa sát lại theo mũi tên. Con được hình gì?', 'Push the two cards together as the arrows show. What shape is it?', [
      o('Hình vuông', 'A square', 'Đúng rồi! Bốn cạnh bây giờ dài bằng nhau.', 'Right! Now all four sides are the same length.', pic(box(42, 22, 76, 76, '#fdba74', '#9a3412'), 'Một hình vuông màu cam.', 'An orange square.')),
      o('Hình chữ nhật', 'A rectangle', 'Mỗi cạnh của hình mới dài mấy ô vuông? Con đếm cả bốn cạnh nhé.', 'How many squares long is each side of the new shape? Count all four.', pic(box(24, 38, 112, 46, '#fdba74', '#9a3412'), 'Một hình chữ nhật màu cam.', 'An orange rectangle.')) // lỗi: hai miếng chữ nhật ghép lại vẫn tưởng là chữ nhật dài
    ], 'Hình mới dài 2 ô, rộng 2 ô. Cạnh nào cũng bằng nhau.', 'The new shape is 2 squares long and 2 squares wide. All sides are equal.', FIG.push)
  ];

  KL.toan1BaiMoi8Drills = [
    { id: 'toan1-bm-ghep-hinh-2', title: { vi: 'Toán 1 · Luyện ghép hình (thêm)', en: 'Maths 1 · Practise making shapes (more)' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép khít', 'Fitting pieces'), lv('m1-ms-make', 'Gấp, ghép hình mới', 'Folding and making shapes')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi8Drills };
})(typeof window !== 'undefined' ? window : globalThis);
