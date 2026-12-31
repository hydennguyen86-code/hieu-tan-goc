/* Toán 1, luyện thêm cho bài ghép hình: 2 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt7, -tt8), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-16.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, row = V.row, box = V.box, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function rect(x, y, w, h, c, e) { return piece([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, e); }
  function piece(P, c, e) { return '<path data-mieng="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function letterPic(l) { return pic(box(20, 24, 120, 72, '#dcfce7', '#15803d', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  function dash(x1, y1, x2, y2, c) { return ln(x1, y1, x2, y2, c || '#475569', 3, ' stroke-dasharray="7 6"'); }
  function hole(x, y, r) { return '<circle class="obj-lo" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f8fafc" stroke="#1e3a8a" stroke-width="3"/>'; }
  function bread(x, y, a, b) { return box(x, y, 130, 130, '#fde68a', '#92400e', 8) + '<g data-cat="' + b + '">' + (b === 'cheo' ? ln(x + 4, y + 4, x + 126, y + 126, '#dc2626', 5, ' stroke-dasharray="9 7"') : ln(x + 65, y + 2, x + 65, y + 128, '#dc2626', 5, ' stroke-dasharray="9 7"')) + '</g>' + tx(x + 65, y + 168, a, 32); }

  var FIG = {};
  FIG.cells = fig(176, '<g data-khung="6">' + row(6, 0, 1, 0, function (a, b, i) { return box(14 + (i % 3) * 68, 20 + Math.floor(i / 3) * 68, 68, 68, '#fff', INK, 0); }) + '</g><g data-dai="2">' + box(246, 54, 136, 68, '#7dd3fc', '#0369a1', 0) + dash(314, 56, 314, 120, '#0369a1') + '</g>',
    'Khung trắng có 6 ô vuông. Bên cạnh là một miếng xanh dài bằng 2 ô.', 'A white frame has 6 squares. Beside it is a blue piece as long as 2 squares.');
  FIG.tile = fig(160, row(3, 14, 84, 38, function (x, y) { return box(x, y, 84, 84, '#fdba74', '#9a3412', 0); }) + box(266, 38, 44, 84, '#fff', '#dc2626', 0, ' stroke-dasharray="7 6"') + ln(316, 12, 316, 148, '#475569', 10) + box(330, 60, 60, 84, 'none', 'none', 0),
    'Ba viên gạch vuông bằng nhau nằm sát nhau. Cuối hàng, sát tường, còn một chỗ trống hẹp hơn viên gạch.', 'Three equal square tiles sit side by side. At the end, by the wall, is a gap narrower than a tile.');
  FIG.punch = fig(180, box(22, 20, 150, 140, '#93c5fd', '#1e3a8a', 0) + dash(97, 22, 97, 158) + arr(188, 90, 232, 90, '#dc2626') + ln(258, 24, 258, 156, '#1e3a8a', 7) + box(258, 20, 75, 140, '#93c5fd', '#1e3a8a', 0) + hole(298, 90, 15),
    'Bên trái là tờ giấy xanh có nếp gấp ở giữa. Bên phải là tờ giấy đã gấp đôi, có một lỗ tròn đục xuyên qua.', 'On the left is blue paper with a fold line down the middle. On the right it is folded in half, with one round hole punched right through.');
  FIG.toast = fig(184, bread(40, 8, 'A', 'giua') + bread(230, 8, 'B', 'cheo'),
    'Hai lát bánh mì vuông. Đường cắt A đi thẳng từ trên xuống ở giữa. Đường cắt B đi chéo từ góc này sang góc kia.', 'Two square slices of bread. Cut A goes straight down the middle. Cut B goes from corner to corner.');

  var ALL = [
    q('m1-ms-fit-tt7', 'compute', 'm1-make-shapes', 1, 'Cần mấy miếng xanh để lấp kín khung trắng?', 'How many blue pieces will fill the white frame?', [
      o('3 miếng', '3 pieces', 'Đúng rồi! Mỗi miếng lấp 2 ô.', 'Right! Each piece fills 2 squares.', num(3)),
      o('6 miếng', '6 pieces', 'Khung có 6 ô. Nhưng một miếng xanh lấp được mấy ô?', 'The frame has 6 squares. How many does one blue piece fill?', num(6)) // lỗi: đếm ô thay vì đếm miếng
    ], 'Miếng dài hơn thì cần ít miếng hơn.', 'With longer pieces, you need fewer.', FIG.cells),
    q('m1-ms-fit-tt8', 'explain', 'm1-make-shapes', 0, 'Chỗ cuối hẹp hơn viên gạch. Làm thế nào cho khít?', 'The last gap is narrower than a tile. How can it fit neatly?', [
      o('Cắt bớt gạch', 'Cut the tile', 'Đúng rồi! Người lớn cắt cho vừa chỗ trống.', 'Right! A grown-up cuts it to fit the gap.', pic(rect(28, 24, 38, 72, '#fdba74', '#9a3412') + '<g transform="translate(26 0)">' + rect(66, 24, 34, 72, '#fff7ed', '#9a3412') + '</g>', 'Viên gạch cắt làm hai phần.', 'A tile cut in two.')),
      o('Đặt gạch đè lên', 'Lay it on top', 'Đè lên nhau thì mặt sàn có phẳng không?', 'If tiles overlap, is the floor flat?', pic(rect(20, 30, 70, 70, '#fdba74', '#9a3412') + rect(66, 18, 70, 70, '#fed7aa', '#9a3412'), 'Hai viên gạch đè lên nhau.', 'Two tiles overlapping.')) // lỗi: che kín được là coi như khít
    ], 'Ghép khít là không hở và không đè lên nhau.', 'A neat fit has no gaps and no overlaps.', FIG.tile),
    q('m1-ms-make-tt7', 'explain', 'm1-make-shapes', 0, 'Gấp đôi giấy rồi đục một lỗ. Mở ra có mấy lỗ?', 'Fold the paper in half and punch one hole. How many holes when opened?', [
      o('2 lỗ', '2 holes', 'Đúng rồi! Lỗ xuyên qua cả hai lớp giấy.', 'Right! The hole goes through both layers.', pic(box(20, 14, 120, 92, '#93c5fd', '#1e3a8a', 0) + dash(80, 16, 80, 104) + hole(50, 60, 11) + hole(110, 60, 11), 'Tờ giấy mở ra có 2 lỗ.', 'The open paper has 2 holes.')),
      o('1 lỗ', '1 hole', 'Lúc đục, tờ giấy có mấy lớp chồng lên nhau?', 'How many layers were there when it was punched?', pic(box(20, 14, 120, 92, '#93c5fd', '#1e3a8a', 0) + dash(80, 16, 80, 104) + hole(110, 60, 11), 'Tờ giấy mở ra có 1 lỗ.', 'The open paper has 1 hole.')) // lỗi: đục một lần thì nghĩ được một lỗ
    ], 'Con gấp thử một tờ giấy rồi mở ra xem.', 'Try it: fold some paper, then open it.', FIG.punch),
    q('m1-ms-make-tt8', 'explain', 'm1-make-shapes', 1, 'Con muốn hai miếng bánh hình tam giác. Cắt theo đường nào?', 'You want two triangle pieces of bread. Which cut do you make?', [
      o('Đường B', 'Cut B', 'Đúng rồi! Cắt chéo từ góc này sang góc kia.', 'Right! Cut from one corner to the other.', letterPic('B')),
      o('Đường A', 'Cut A', 'Cắt thế này thì mỗi miếng có mấy cạnh?', 'With this cut, how many sides does each piece have?', letterPic('A')) // lỗi: nghĩ cắt đôi kiểu nào cũng như nhau
    ], 'Cùng một hình vuông, cắt khác thì ra hình khác.', 'Cut the same square another way and you get other shapes.', FIG.toast)
  ];

  KL.toan1BaiMoi14Drills = [
    { id: 'toan1-bm-ghep-hinh-4', title: { vi: 'Toán 1 · Luyện ghép hình (phần 4)', en: 'Maths 1 · Practise making shapes (part 4)' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép khít', 'Fitting pieces'), lv('m1-ms-make', 'Gấp, ghép hình mới', 'Folding and making shapes')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi14Drills };
})(typeof window !== 'undefined' ? window : globalThis);
