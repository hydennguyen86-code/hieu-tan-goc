/* Toán 1, luyện thêm cho bài Ghép hình: 2 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt5, -tt6), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-12.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, INK = V.INK;
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  /** Miếng ghép theo các đỉnh; phép thử đếm và tính lại từ data-mieng. */
  function piece(P, c, e) { return '<path data-mieng="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function rect(x, y, w, h, c, e) { return piece([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, e); }
  function letterPic(l) { return pic(box(20, 24, 120, 72, '#dcfce7', '#15803d', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  function heart(full) { return pic('<path' + (full ? '' : ' transform="translate(-28 0)"') + ' d="M80 38 C94 10 136 14 136 52 C136 82 104 96 80 112' + (full ? ' C56 96 24 82 24 52 C24 14 66 10 80 38' : '') + ' Z" fill="#fecaca" stroke="#991b1b" stroke-width="3"/>' + (full ? ln(80, 40, 80, 108, '#991b1b', 2, ' stroke-dasharray="5 5"') : ''), full ? 'Trái tim đủ hai bên.' : 'Nửa bên phải của trái tim.', full ? 'A heart with both sides.' : 'The right half of a heart.'); }
  var RED = ['#fca5a5', '#991b1b'];
  function house(x, y, u) { return rect(x, y, u, u, RED[0], RED[1]) + rect(x + u, y, u, u, RED[0], RED[1]) + piece([[x, y], [x + u, y], [x + u, y - u]], RED[0], RED[1]) + piece([[x + u, y], [x + 2 * u, y], [x + u, y - u]], RED[0], RED[1]); }
  function boat(x, y, u) { return piece([[x, y], [x + u, y], [x + u, y + u]], RED[0], RED[1]) + rect(x + u, y, u, u, RED[0], RED[1]) + rect(x + 2 * u, y, u, u, RED[0], RED[1]) + piece([[x + 3 * u, y], [x + 4 * u, y], [x + 3 * u, y + u]], RED[0], RED[1]); }

  var FIG = {};
  FIG.hole = fig(196, box(18, 22, 120, 120, 'none', '#475569', 0, ' stroke-dasharray="8 6" data-khung="120,120"') + ln(158, 14, 158, 182, '#cbd5e1', 3) + '<g data-cap="A">' + rect(168, 22, 60, 120, '#86efac', '#166534') + rect(238, 22, 60, 120, '#86efac', '#166534') + '</g>' + tx(232, 180, 'A', 32) + '<g data-cap="B">' + rect(320, 14, 60, 60, '#86efac', '#166534') + rect(320, 82, 60, 60, '#86efac', '#166534') + '</g>' + tx(350, 180, 'B', 32),
    'Bên trái là khung vuông trống. Cặp A là hai miếng cao bằng khung, mỗi miếng rộng nửa khung. Cặp B là hai miếng vuông nhỏ.', 'On the left is an empty square frame. Pair A is two pieces as tall as the frame and half as wide. Pair B is two small squares.');
  FIG.over = fig(158, box(110, 24, 180, 110, 'none', '#475569', 0, ' stroke-dasharray="8 6"') + '<g fill-opacity="0.6">' + rect(110, 24, 114, 110, '#facc15', '#a16207') + rect(176, 24, 114, 110, '#60a5fa', '#1e3a8a') + '</g>',
    'Một miếng vàng và một miếng xanh che kín khung. Ở giữa có chỗ hai miếng chồng lên nhau.', 'A yellow piece and a blue piece cover the frame. In the middle they lie on top of each other.');
  FIG.heart = fig(184, box(150, 14, 110, 154, '#fecaca', '#991b1b', 0) + ln(150, 10, 150, 172, '#7f1d1d', 9) + '<path data-nua="tim" d="M150 56 C166 26 226 28 226 76 C226 112 182 132 150 154" fill="none" stroke="#1e293b" stroke-width="4" stroke-dasharray="9 7"/>' + sw(78, 88, 'nếp gấp', 'the fold', 28) + arr(98, 104, 140, 118),
    'Tờ giấy đỏ đã gấp đôi, nếp gấp ở bên trái. Nét đứt vẽ nửa trái tim, bắt đầu và kết thúc ở nếp gấp.', 'A red sheet folded in half, with the fold on the left. A dashed line draws half a heart, starting and ending on the fold.');
  FIG.same = fig(156, '<g data-hinh="nha">' + house(20, 80, 60) + '</g>' + arr(152, 90, 188, 90) + '<g data-hinh="thuyen">' + boat(200, 66, 46) + '</g>',
    'Bên trái là ngôi nhà ghép từ các miếng đỏ. Bên phải, những miếng ấy xếp lại thành chiếc thuyền.', 'On the left is a house made of red pieces. On the right, the same pieces are laid out as a boat.');

  var ALL = [
    q('m1-ms-fit-tt5', 'explain', 'm1-make-shapes', 1, 'Con lấp kín khung vuông này. Lấy cặp miếng nào?', 'You want to fill the square frame. Which pair of pieces do you take?', [
      o('Cặp A', 'Pair A', 'Đúng rồi! Hai miếng dài đặt cạnh nhau vừa kín khung.', 'Right! Two long pieces side by side fill the frame.', letterPic('A')),
      o('Cặp B', 'Pair B', 'Con đặt thử hai miếng vuông vào khung. Còn chỗ trống không?', 'Try the two squares in the frame. Is any space left?', letterPic('B')) // lỗi: khung vuông thì chọn miếng vuông
    ], 'Hai miếng vuông nhỏ chỉ lấp được nửa khung.', 'The two small squares fill only half of the frame.', FIG.hole),
    q('m1-ms-fit-tt6', 'explain', 'm1-make-shapes', 0, 'An nói: “Kín khung rồi, vậy là ghép khít.” Đúng không?', 'An says, “The frame is covered, so the pieces fit.” Is that right?', [
      o('Sai, còn đè nhau', 'No, they overlap', 'Đúng rồi! Ghép khít là không hở và không đè.', 'Right! A good fit has no gaps and no overlaps.', pic('<g fill-opacity="0.6">' + rect(24, 30, 68, 60, '#facc15', '#a16207') + rect(68, 30, 68, 60, '#60a5fa', '#1e3a8a') + '</g>', 'Hai miếng chồng một phần lên nhau.', 'Two pieces partly on top of each other.')),
      o('Đúng, kín rồi', 'Yes, it is full', 'Không hở thì tốt. Con nhìn kĩ ở giữa, màu ở đó có gì lạ?', 'No gaps is good. Look at the middle. What is odd about the colour?', pic(rect(24, 30, 112, 60, '#cbd5e1', '#475569'), 'Khung đã kín.', 'A covered frame.')) // lỗi: chỉ để ý khe hở, quên chỗ đè
    ], 'Hai miếng to quá nên phải nằm chồng lên nhau.', 'The two pieces are too big, so one lies on the other.', FIG.over),
    q('m1-ms-make-tt5', 'what-if', 'm1-make-shapes', 1, 'Giấy đã gấp đôi. Cắt theo nét đứt rồi mở ra, được hình gì?', 'The paper is folded in half. Cut on the dashes and open it. What do you get?', [
      o('Một trái tim', 'A full heart', 'Đúng rồi! Hai lớp giấy cho hai nửa giống nhau.', 'Right! Two layers of paper give two matching halves.', heart(true)),
      o('Nửa trái tim', 'Half a heart', 'Giấy gấp đôi có mấy lớp? Mở ra thì bên kia nếp gấp có gì?', 'How many layers does folded paper have? What is across the fold?', heart(false)) // lỗi: quên lớp giấy bên dưới
    ], 'Kéo cắt cả hai lớp giấy cùng một lúc.', 'The scissors cut both layers at the same time.', FIG.heart),
    q('m1-ms-make-tt6', 'explain', 'm1-make-shapes', 0, 'Hà xếp nhà thành thuyền rồi nói: “Số miếng vẫn thế.” Đúng không?', 'Ha turns the house into a boat and says, “It is still the same number of pieces.” Is that right?', [
      o('Đúng, đều 4 miếng', 'Yes, both use 4', 'Đúng rồi! Chỉ đổi chỗ, không thêm, không bớt.', 'Right! The pieces moved, but none were added or lost.', pic(house(50, 62, 30), 'Ngôi nhà.', 'The house.')),
      o('Sai, thuyền nhiều hơn', 'No, the boat has more', 'Con đếm số miếng của nhà, rồi đếm số miếng của thuyền.', 'Count the pieces in the house, then in the boat.', pic(boat(12, 44, 34), 'Chiếc thuyền.', 'The boat.')) // lỗi: thấy hình dài hơn nên nghĩ nhiều miếng hơn
    ], 'Nhà có 4 miếng, thuyền cũng có 4 miếng.', 'The house has 4 pieces and so does the boat.', FIG.same)
  ];

  KL.toan1BaiMoi11Drills = [
    { id: 'toan1-bm-ghep-hinh-3', title: { vi: 'Toán 1 · Luyện ghép hình (thêm nữa)', en: 'Maths 1 · Practise making shapes (even more)' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép khít', 'Fitting pieces'), lv('m1-ms-make', 'Gấp, ghép hình mới', 'Folding and making shapes')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi11Drills };
})(typeof window !== 'undefined' ? window : globalThis);
