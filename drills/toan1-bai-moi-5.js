/* Toán 1, luyện cho bài Ghép hình: 2 kĩ năng m1-ms-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-5.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sq(x, y, u, c, e) { return '<g data-o="' + x + ',' + y + ',' + u + '">' + box(x, y, u, u, c, e) + '</g>'; }
  /** Đa giác theo danh sách đỉnh; data-dinh để phép thử tính lại độ dài các cạnh. */
  function poly(P, c, e, k) { return '<path data-dinh="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="' + (k || 2.5) + '" stroke-linejoin="round"/>'; }
  function dash(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6"/>'; }

  var FIG = {};
  FIG.gap = fig(130, sq(80, 25, 80, '#fde047', '#a16207') + sq(240, 25, 80, '#fde047', '#a16207') + dash('M160 25 H240 M160 105 H240') + box(80, 25, 240, 80, 'none', INK),
    'Khung có ba ô vuông bằng nhau. Hai ô đã có miếng vàng, ô giữa còn trống.', 'A frame with three equal square spaces. Two hold yellow pieces and the middle one is empty.');
  FIG.slip = fig(190, sq(125, 20, 75, '#93c5fd', '#1e3a8a') + sq(200, 20, 75, '#93c5fd', '#1e3a8a') + sq(125, 95, 75, '#93c5fd', '#1e3a8a') + box(125, 20, 150, 150, 'none', INK) + sq(225, 95, 75, '#fb923c', '#9a3412'),
    'Khung vuông có ba miếng xanh nằm khít. Miếng cam cách miếng xanh một khe và thò ra ngoài khung bên phải.', 'A square frame with three blue pieces in place. The orange piece leaves a gap beside the blue one and sticks out on the right.');
  FIG.strip = fig(130, '<g data-bang="240,80">' + box(80, 25, 240, 80, '#fde047', '#a16207') + '</g>' + [160, 240].map(function (x) { return '<g data-cat="' + x + '">' + dash('M' + x + ' 15 V115') + '</g>'; }).join(''),
    'Một băng giấy vàng có hai nét đứt.', 'A yellow paper strip with two dashed lines.');
  FIG.turn = fig(150, poly([[150, 125], [240, 125], [150, 35]], '#f87171', '#7f1d1d', 3), 'Miếng tam giác đỏ của Chi.', 'Chi’s red triangle piece.');

  var ALL = [
    q('m1-ms-fit-tt1', 'explain', 'm1-make-shapes', 1, 'Ô giữa còn trống. Miếng nào lấp vừa khít?', 'The middle space is empty. Which piece fills it exactly?', [
      o('Miếng B', 'Piece B', 'Đúng rồi! Xoay cho thẳng lại là vừa ô vuông.', 'Right! Turn it straight and it fits the square space.', pic(poly([[80, 17], [122, 59], [80, 101], [38, 59]], '#86efac', '#166534'), 'Miếng vuông xanh lá đặt nghiêng.', 'A green square piece standing on its corner.')),
      o('Miếng A', 'Piece A', 'Con so bốn cạnh của miếng này. Có dài bằng nhau không?', 'Compare its four sides. Are they all the same length?', pic(poly([[50, 42], [110, 42], [110, 78], [50, 78]], '#fde047', '#a16207'), 'Miếng chữ nhật màu vàng.', 'A yellow rectangle piece.')) // lỗi: chọn theo màu, thấy hình vuông đặt nghiêng thì không nhận ra
    ], 'Chọn miếng theo hình, không theo màu. Hình vuông đặt nghiêng vẫn là hình vuông.', 'Choose by shape, not by colour. A tilted square is still a square.', FIG.gap),
    q('m1-ms-fit-tt2', 'what-if', 'm1-make-shapes', 0, 'Miếng cam chưa khít. Con làm gì với nó?', 'The orange piece does not fit yet. What do you do with it?', [
      o('Đẩy sang trái', 'Slide it left', 'Đúng rồi! Khe hở kín lại, miếng cam nằm gọn trong khung.', 'Right! The gap closes and the piece sits inside the frame.', pic(box(75, 30, 60, 60, '#fb923c', '#9a3412') + arr(62, 60, 22, 60, INK), 'Miếng cam, mũi tên chỉ sang trái.', 'The orange piece with an arrow pointing left.')),
      o('Xoay một vòng', 'Turn it round', 'Xoay xong, miếng cam còn đứng ở chỗ cũ không?', 'After turning, is it still in the same place?', pic(box(55, 40, 50, 50, '#fb923c', '#9a3412') + path('M36 74 A46 46 0 1 1 112 98', 'none', INK, 4) + path('M112 98 l13 -5 M112 98 l0 -14', 'none', INK, 4), 'Miếng cam, mũi tên vòng tròn.', 'The orange piece with a circling arrow.')) // lỗi: hở là xoay, không nhìn khe hở nằm phía nào
    ], 'Con nhìn khe hở nằm phía nào, rồi đẩy miếng ghép về phía đó.', 'See which side the gap is on, then slide the piece that way.', FIG.slip),
    q('m1-ms-make-tt1', 'what-if', 'm1-make-shapes', 1, 'Cắt băng giấy theo hai nét đứt. Con được mấy hình vuông?', 'Cut the strip along both dashed lines. How many squares do you get?', [
      o('3 hình vuông', '3 squares', 'Đúng rồi! Hai lần cắt chia băng giấy thành ba phần.', 'Right! Two cuts split the strip into three parts.', pic([14, 60, 106].map(function (x) { return sq(x, 40, 40, '#fde047', '#a16207'); }).join(''), 'Ba hình vuông.', 'Three squares.')),
      o('2 hình vuông', '2 squares', 'Đó là số nét cắt. Con đếm từng phần giấy nhé.', 'That is the number of cuts. Count each part of the paper.', pic([37, 83].map(function (x) { return sq(x, 40, 40, '#fde047', '#a16207'); }).join(''), 'Hai hình vuông.', 'Two squares.')) // lỗi: đếm nét cắt thay cho đếm phần giấy
    ], 'Hai nét cắt nhưng có ba phần: phần đầu, phần giữa và phần cuối.', 'There are two cuts but three parts: first, middle and last.', FIG.strip),
    q('m1-ms-make-tt2', 'explain', 'm1-make-shapes', 0, 'Chi xoay miếng đỏ trong hình. Miếng nào là của Chi?', 'Chi turns the red piece in the picture. Which one is Chi’s?', [
      o('Miếng A', 'Piece A', 'Đúng rồi! Hướng thay đổi, còn hình và cỡ vẫn vậy.', 'Right! It points another way, but its shape and size are the same.', pic(poly([[125, 15], [35, 15], [125, 105]], '#f87171', '#7f1d1d', 3), 'Miếng tam giác đỏ quay hướng khác.', 'The red triangle pointing another way.')),
      o('Miếng B', 'Piece B', 'Con so cạnh ngắn nhất. Miếng của Chi có gầy như vậy không?', 'Compare the shortest side. Is Chi’s piece that thin?', pic(poly([[60, 105], [105, 105], [60, 15]], '#f87171', '#7f1d1d', 3), 'Miếng tam giác đỏ gầy hơn.', 'A thinner red triangle.')) // lỗi: chọn miếng cùng hướng, không để ý hình dạng
    ], 'Xoay chỉ làm đổi hướng. Miếng ghép không gầy đi hay to ra.', 'Turning only changes the direction. The piece does not get thinner or bigger.', FIG.turn)
  ];

  KL.toan1BaiMoi5Drills = [
    { id: 'toan1-bm-ghep-hinh', title: { vi: 'Toán 1 · Luyện ghép hình', en: 'Maths 1 · Practise making shapes' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép cho khít', 'Fitting pieces together'), lv('m1-ms-make', 'Tạo hình mới', 'Making new shapes')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi5Drills };
})(typeof window !== 'undefined' ? window : globalThis);
