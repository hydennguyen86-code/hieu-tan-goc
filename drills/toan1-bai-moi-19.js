/* Toán 1, luyện thêm cho bốn bài (hình phẳng; vị trí; khối lập phương và khối hộp chữ nhật; ghép hình): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt11, -tt12), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, m1-position, m1-solids, m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-26.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function block(x, y, w, h, z, c, cls) {
    var a = z * 0.45, b = z * 0.3;
    return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + '</g>';
  }
  function cube(x, y, u, c, cls) { return block(x, y, u, u, u, c, cls || 'khoi'); }
  function flat(loai, inner) { return '<g data-loai="' + loai + '">' + inner + '</g>'; }
  function sq(x, y, a, c, e, deg) { return flat('vuong', '<g transform="translate(' + x + ' ' + y + ') rotate(' + (deg || 0) + ')">' + box(-a / 2, -a / 2, a, a, c, e, 0) + '</g>'); }
  function piece(P, c, e) { return '<path data-mieng="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function rect(x, y, w, h, c, e) { return piece([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, e); }
  function dash(x1, y1, x2, y2, c) { return ln(x1, y1, x2, y2, c || '#475569', 3, ' stroke-dasharray="7 6"'); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function tri(P, c, e) { return piece(P, c || '#fef08a', e || '#a16207'); }
  function bear(x, y, s) { return g(x, y, s, dot(-20, -28, 11, '#d6a36a', '#78350f') + dot(20, -28, 11, '#d6a36a', '#78350f') + dot(0, -10, 28, '#d6a36a', '#78350f') + dot(0, 0, 11, '#fde8c8', '#78350f') + '<circle cx="-10" cy="-16" r="3" fill="#0f172a"/><circle cx="10" cy="-16" r="3" fill="#0f172a"/><circle cx="0" cy="-3" r="4" fill="#0f172a"/>'); }
  function T3(P, c, e, on) { return '<g data-loai="tamgiac" data-to="' + (on ? 'co' : 'chua') + '">' + piece(P, on ? c : '#fff', e) + '</g>'; }
  function starS(x, y, r) { var s = [], i, a, q; for (i = 0; i < 10; i++) { a = i * Math.PI / 5 - Math.PI / 2; q = i % 2 ? r * 0.45 : r; s.push((x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1)); } return '<path class="obj-sao" d="M' + s.join(' L') + ' Z" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>'; }
  function sheetS(x, y, up) { return box(x, y, 92, 118, '#fff', INK, 5) + starS(x + 46, up ? y + 30 : y + 88, 22) + sq(x + 46, up ? y + 88 : y + 30, 34, '#60a5fa', '#1e3a8a'); }
  function ballS(x, y) { return '<g class="obj-bong">' + dot(x, y, 30, '#4ade80', '#166534') + path('M' + (x - 29) + ' ' + y + ' Q' + x + ' ' + (y + 18) + ' ' + (x + 29) + ' ' + y, 'none', '#166534', 4) + '</g>'; }
  function carS(x, y) { return g(x, y, 1, path('M-52 14 V-6 H-30 L-16 -30 H20 L34 -6 H52 V14 Z', '#f87171', '#7f1d1d', 3) + dot(-28, 16, 12, '#334155') + dot(28, 16, 12, '#334155'), 'xe'); }
  function bookL(x, y, c, out) { return '<g data-sach="' + (out ? 'keo' : 'yen') + '">' + box(x + (out ? 46 : 0), y, 170, 27, c, INK, 4) + ln(x + (out ? 60 : 14), y + 3, x + (out ? 60 : 14), y + 24, INK, 3) + '</g>'; }
  function lens(x, y, r, inner) { return ln(x + r * 0.7, y + r * 0.7, x + r * 1.25, y + r * 1.25, '#78350f', 13) + dot(x, y, r, '#e0f2fe', '#334155', ' style="stroke-width:6"') + (inner || ''); }
  function ell(x, y, u, c, e, flip) { var P = [[0, 0], [u, 0], [u, 2 * u], [2 * u, 2 * u], [2 * u, 3 * u], [0, 3 * u]]; return piece(P.map(function (p) { return [x + (flip ? 2 * u - p[0] : p[0]), y + p[1]]; }), c, e); }
  function tower(x, y, u, n, hot) { var s = '', i; for (i = 0; i < n; i++) s += cube(x, y - i * u, u, hot && !i ? RED : YEL, 'tang'); return s; }


  var FIG = {};
  FIG.paint = fig(190, T3([[20, 110], [110, 110], [65, 24]], '#f87171', '#7f1d1d', true) + flat('vuong', rect(140, 34, 72, 72, '#fff', '#7f1d1d')) + T3([[244, 28], [344, 28], [294, 104]], '#f87171', '#7f1d1d', false) + dot(66, 150, 27, '#fff', '#7f1d1d') + T3([[130, 172], [272, 172], [150, 126]], '#f87171', '#7f1d1d', true) + flat('chunhat', rect(300, 130, 84, 42, '#fff', '#7f1d1d')),
    'Sáu hình: ba tam giác, một hình vuông, một hình tròn, một hình chữ nhật. Hai tam giác đã tô đỏ. Một tam giác có đỉnh chỉ xuống chưa tô.', 'Six shapes: three triangles, a square, a circle and a rectangle. Two triangles are red. One triangle that points down is not coloured.');
  FIG.odd = fig(150, T3([[14, 118], [94, 118], [54, 34]], '#f87171', '#7f1d1d', true) + flat('tron', dot(152, 78, 42, '#f87171', '#7f1d1d')) + T3([[214, 118], [294, 118], [254, 34]], '#60a5fa', '#1e3a8a', true) + T3([[310, 118], [388, 118], [310, 52]], '#f87171', '#7f1d1d', true),
    'Bốn hình: tam giác đỏ, hình tròn đỏ, tam giác xanh, tam giác đỏ.', 'Four shapes: a red triangle, a red circle, a blue triangle and a red triangle.');
  FIG.stick = fig(200, '<g data-khung="vuong">' + rect(124, 24, 152, 152, '#dbeafe', '#1e3a8a') + '</g><g class="obj-que">' + ln(118, 100, 282, 100, '#a16207', 11) + '</g>',
    'Một khung hình vuông. Một que nằm ngang chia khung thành phần trên và phần dưới bằng nhau.', 'A square frame. A stick lies across it and makes a top part and a bottom part of the same size.');
  FIG.lens = fig(180, tri([[52, 118], [108, 118], [80, 66]], '#fca5a5', '#991b1b') + arr(146, 94, 206, 94) + lens(284, 78, 58) + tx(284, 94, '?', 46),
    'Một hình tam giác nhỏ. Bên cạnh là kính lúp có dấu hỏi.', 'A small triangle. Beside it is a magnifying glass with a question mark.');
  FIG.between = fig(150, ln(8, 122, 392, 122, '#78350f', 7) + '<g data-thutu="bong,gau,xe">' + ballS(62, 88) + bear(196, 96, 1) + carS(326, 90) + '</g>',
    'Trên kệ, từ trái sang phải: quả bóng, con gấu, ô tô.', 'On a shelf, left to right: a ball, a teddy and a toy car.');
  FIG.upside = fig(160, '<g data-sao="tren">' + sheetS(60, 20, true) + '</g>' + path('M192 108 A44 44 0 1 1 262 108', 'none', '#dc2626', 7) + path('M244 104 L263 111 L268 90', 'none', '#dc2626', 7) + box(292, 20, 92, 118, '#fff', INK, 5, ' stroke-dasharray="8 6"') + tx(338, 96, '?', 46),
    'Tờ giấy có ngôi sao ở trên, hình vuông ở dưới. Mũi tên cong cho biết tờ giấy bị xoay ngược đầu.', 'A sheet with a star at the top and a square at the bottom. A curved arrow shows it being turned upside down.');
  FIG.stack = fig(196, ['#f87171', '#4ade80', '#facc15', '#60a5fa', '#c4b5fd'].map(function (c, i) { return bookL(20, 24 + i * 30, c, i === 1); }).join('') + ln(8, 176, 246, 176, '#78350f', 6) + '<g data-dan="2,duoi">' + box(256, 40, 134, 118, '#fef9c3', '#a16207', 8) + sw(323, 76, 'Thứ hai', 'Second', 28) + sw(323, 110, 'từ dưới', 'from the', 28) + sw(323, 144, 'lên', 'bottom', 28) + '</g>',
    'Chồng năm quyển sách. Quyển nằm ngay dưới quyển trên cùng đang được kéo ra. Tờ giấy dặn: thứ hai từ dưới lên.', 'A pile of five books. The one just under the top book is being pulled out. A note says: second from the bottom.');
  FIG.middle = fig(180, [34, 92, 150, 208, 266].map(function (x, i) { return '<g data-ban="' + (i === 2 ? 'do' : 'khac') + '">' + kid(x, 112, 1.15, i === 2 ? '#f87171' : '#cbd5e1') + '</g>'; }).join('') + '<g data-them="dau">' + kid(364, 112, 1.15, '#4ade80') + arr(364, 40, 322, 66, '#dc2626') + '</g>' + ground(166),
    'Hàng năm bạn quay sang phải, áo đỏ ở chính giữa. Một bạn áo xanh sắp đứng vào đầu hàng, bên phải.', 'A line of five children facing right, with the red shirt in the middle. A child in green is about to join the front, on the right.');
  FIG.faces = fig(180, cube(60, 70, 92, BLUE, 'hop') + [[106, 126, 1], [126, 62, 2], [174, 104, 3]].map(function (p) { return '<g data-mat="' + p[2] + '">' + dot(p[0], p[1], 14, '#fff', INK) + tx(p[0], p[1] + 9, p[2], 26) + '</g>'; }).join('') + kid(262, 118, 1.2, '#f9a8d4') + box(290, 24, 108, 56, '#dcfce7', '#15803d', 10) + sw(344, 62, '3 mặt', '3 faces', 24).replace(/font-size="24"/g, 'font-size="26"'),
    'Một khối lập phương. Vy ghi số 1, 2, 3 lên các mặt nhìn thấy rồi nói: 3 mặt.', 'A cube. Vy has numbered the faces that can be seen 1, 2, 3 and says: 3 faces.');
  FIG.wrap = fig(180, '<g data-khoi="lapphuong">' + cube(150, 62, 100, YEL, 'hop') + '</g>' + piece([[150, 62], [250, 62], [295, 33], [195, 33]], '#f9a8d4', '#9d174d') + path('M318 40 Q372 78 322 118', 'none', '#dc2626', 6) + path('M342 112 L320 120 L322 97', 'none', '#dc2626', 6),
    'Một khối lập phương. Mặt trên dán vừa khít một tờ giấy hồng. Mũi tên chỉ sang mặt bên cạnh.', 'A cube. A sheet of pink paper fits its top face exactly. An arrow points to the face at the side.');
  FIG.ell = fig(204, [1, 2].map(function (i) { return cube(40, 144 - (3 - i) * 46, 46, BLUE, 'dem'); }).join('') + [0, 1, 2, 3].map(function (i) { return cube(40 + i * 46, 144, 46, BLUE, 'dem'); }).join('') + '<g data-dem="4,3">' + tx(268, 184, 4, 38, '#dc2626') + tx(20, 104, 3, 38, '#dc2626') + '</g>' + box(296, 40, 92, 58, '#dcfce7', '#15803d', 10) + tx(342, 82, 7, 40),
    'Các khối xếp hình chữ L: hàng ngang 4 khối, cột đứng 3 khối. Bảng của Minh ghi 7.', 'Cubes in an L shape: 4 along the bottom and 3 going up. Minh’s sign says 7.');
  FIG.pull = fig(214, tower(150, 168, 35, 5, true) + arr(212, 186, 276, 186, '#dc2626') + ground(204),
    'Tháp khối lập phương. Khối dưới cùng màu đỏ. Mũi tên chỉ khối đỏ được rút ra.', 'A tower of cubes. The bottom cube is red. An arrow shows the red cube being taken out.');
  FIG.six = fig(190, '<g data-o="6">' + row(6, 0, 0, 0, function (x, y, i) { return box(14 + (i % 3) * 44, 46 + Math.floor(i / 3) * 44, 44, 44, '#fff', '#64748b', 0); }) + '</g><g data-manh="4">' + piece([[170, 46], [214, 46], [214, 90], [302, 90], [302, 134], [170, 134]], '#fdba74', '#9a3412') + dash(170, 90, 214, 90) + dash(214, 90, 214, 134) + dash(258, 90, 258, 134) + '</g><g data-manh="2">' + piece([[334, 46], [378, 46], [378, 134], [334, 134]], '#4ade80', '#166534') + dash(334, 90, 378, 90) + '</g>',
    'Khung có 6 ô vuông: 2 hàng, mỗi hàng 3 ô. Miếng cam chữ L có 4 ô. Miếng xanh đứng có 2 ô.', 'A frame of 6 squares: 2 rows of 3. An orange L piece covers 4 squares. A green piece, standing up, covers 2.');
  FIG.flipL = fig(190, '<g data-chieu="nguoc">' + ell(66, 20, 48, '#fff', '#334155', true) + '</g><g data-chieu="xuoi">' + ell(238, 20, 48, '#fdba74', '#9a3412') + '</g>',
    'Ô trống hình chữ L có chân quay sang trái. Miếng màu cam hình chữ L có chân quay sang phải.', 'An L-shaped gap with its foot pointing left. An orange L piece with its foot pointing right.');
  FIG.diag = fig(180, rect(24, 30, 116, 116, '#fde68a', '#a16207') + ln(24, 146, 140, 30, '#dc2626', 5, ' stroke-dasharray="9 7"') + arr(156, 88, 198, 88) + '<g data-doi="cheo">' + tri([[214, 30], [330, 30], [214, 146]]) + tri([[372, 46], [372, 162], [256, 162]]) + '</g>',
    'Hình vuông được cắt theo đường chéo. Hai miếng tam giác nằm quay ngược nhau.', 'A square is cut from corner to corner. The two triangles lie facing opposite ways.');
  FIG.four = fig(180, rect(130, 20, 70, 70, '#93c5fd', '#1e3a8a') + rect(200, 20, 70, 70, '#93c5fd', '#1e3a8a') + '<g data-them="2"></g>' + box(130, 90, 70, 70, 'none', '#64748b', 0, ' stroke-dasharray="7 6"') + box(200, 90, 70, 70, 'none', '#64748b', 0, ' stroke-dasharray="7 6"'),
    'Hai hình vuông xanh bằng nhau nằm sát nhau. Ngay bên dưới là hai ô nét đứt cùng cỡ.', 'Two equal blue squares side by side. Just below them are two dashed spaces of the same size.');

  var ALL = [
    q('m1-sh-name-tt11', 'find-error', 'm1-shapes', 1, 'Bi tô đỏ các hình tam giác. Bi tô hết chưa?', 'Bi is colouring all the triangles red. Has Bi finished?', [
      o('Chưa, sót một hình', 'No, one is left', 'Đúng rồi! Đỉnh chỉ xuống vẫn là tam giác.', 'Right! Pointing down, it is still a triangle.', V.CROSS),
      o('Rồi, tô hai hình', 'Yes, both done', 'Con tìm mọi hình có 3 cạnh thẳng. Có hình nào còn trắng?', 'Find every shape with 3 straight sides. Is one still white?', V.TICK) // lỗi: tam giác lộn ngược thì không nhận ra
    ], 'Hình nào có 3 cạnh thẳng khép kín cũng là hình tam giác.', 'Any closed shape with 3 straight sides is a triangle.', FIG.paint),
    q('m1-sh-name-tt12', 'what-if', 'm1-shapes', 0, 'Bỏ một hình để các hình còn lại cùng loại. Bỏ hình nào?', 'Take one away so the rest are all the same kind of shape. Which one?', [
      o('Hình tròn đỏ', 'Red circle', 'Đúng rồi! Còn lại đều có 3 cạnh.', 'Right! The others all have 3 sides.', pic(dot(80, 60, 42, '#f87171', '#7f1d1d'), 'Hình tròn đỏ.', 'A red circle.')),
      o('Tam giác xanh', 'Blue triangle', 'Con đừng nhìn màu. Con đếm cạnh của từng hình nhé.', 'Forget the colour. Count the sides of each shape.', pic(tri([[36, 102], [124, 102], [80, 16]], '#60a5fa', '#1e3a8a'), 'Tam giác xanh.', 'A blue triangle.')) // lỗi: xếp theo màu, không theo hình
    ], 'Loại hình tính theo cạnh, không tính theo màu.', 'The kind of shape depends on its sides, not its colour.', FIG.odd),
    q('m1-sh-change-tt11', 'find-error', 'm1-shapes', 0, 'An đặt một que vào giữa rồi nói: “Có hai hình chữ nhật.” Đúng không?', 'An lays a stick across and says: “Now there are two rectangles.” Is that right?', [
      o('Đúng, hai phần dài', 'Yes, two long parts', 'Đúng rồi! Mỗi phần có cạnh dài, cạnh ngắn.', 'Right! Each part has long sides and short sides.', V.TICK),
      o('Sai, hai hình vuông', 'No, two squares', 'Con nhìn phần trên. Bốn cạnh có dài bằng nhau không?', 'Look at the top part. Are its four sides the same length?', V.CROSS) // lỗi: chia hình vuông thì tưởng ra hình vuông
    ], 'Chia đôi hình vuông như thế thì được hai hình chữ nhật.', 'Halving a square this way makes two rectangles.', FIG.stick),
    q('m1-sh-change-tt12', 'what-if', 'm1-shapes', 1, 'Con xem hình này qua kính lúp. Con thấy hình gì?', 'You look at this shape through a magnifying glass. What do you see?', [
      o('Hình tam giác to', 'A big triangle', 'Đúng rồi! To ra nhưng vẫn 3 cạnh.', 'Right! It is bigger but still has 3 sides.', pic(tri([[26, 108], [134, 108], [80, 10]], '#fca5a5', '#991b1b'), 'Hình tam giác to.', 'A big triangle.')),
      o('Hình tròn to', 'A big circle', 'Tròn là cái kính. Còn hình nằm dưới kính có mấy cạnh?', 'The glass is round. How many sides has the shape under it?', pic(dot(80, 60, 50, '#fca5a5', '#991b1b'), 'Hình tròn to.', 'A big circle.')) // lỗi: lẫn hình với vành kính
    ], 'Phóng to không làm đổi loại hình.', 'Making it bigger does not change the kind of shape.', FIG.lens),
    q('m1-ps-grid-tt11', 'find-error', 'm1-position', 1, 'Na nói: “Bóng ở giữa gấu và ô tô.” Na nói đúng không?', 'Na says: “The ball is between the teddy and the car.” Is Na right?', [
      o('Sai, gấu ở giữa', 'No, the teddy is', 'Đúng rồi! Một bên gấu là bóng, bên kia là xe.', 'Right! The ball is on one side and the car on the other.', V.CROSS),
      o('Đúng, bóng cạnh gấu', 'Yes, it is near', 'Ở giữa thì hai bên đều có đồ. Bên trái quả bóng có gì?', 'In between means something on both sides. What is left of the ball?', V.TICK) // lỗi: lẫn ở cạnh với ở giữa
    ], 'Vật ở giữa có một vật bên trái và một vật bên phải.', 'The one in the middle has something on its left and its right.', FIG.between),
    q('m1-ps-grid-tt12', 'what-if', 'm1-position', 0, 'Con xoay ngược tờ giấy này. Lúc ấy ngôi sao ở đâu?', 'You turn this sheet upside down. Where is the star now?', [
      o('Ở dưới', 'At the bottom', 'Đúng rồi! Trên thành dưới, dưới thành trên.', 'Right! Top becomes bottom and bottom becomes top.', pic(sheetS(34, 1, false), 'Ngôi sao ở dưới, hình vuông ở trên.', 'The star is at the bottom and the square at the top.')),
      o('Ở trên', 'Up at the top', 'Con thử xoay ngược một tờ giấy thật xem mép trên đi đâu.', 'Turn a real sheet round. Where does the top edge go?', pic(sheetS(34, 1, true), 'Ngôi sao ở trên, hình vuông ở dưới.', 'The star is at the top and the square at the bottom.')) // lỗi: tưởng chỗ trên giấy không đổi
    ], 'Xoay ngược tờ giấy thì trên và dưới đổi chỗ.', 'Turning a sheet upside down swaps top and bottom.', FIG.upside),
    q('m1-ps-order-tt11', 'find-error', 'm1-position', 0, 'Bi kéo một quyển ra theo lời dặn. Bi lấy đúng quyển chưa?', 'Bi pulls out a book, following the note. Is it the right book?', [
      o('Chưa, Bi đếm ngược', 'No, start below', 'Đúng rồi! Phải đếm từ quyển dưới cùng.', 'Right! Start counting at the bottom book.', V.CROSS),
      o('Rồi, quyển thứ hai', 'Yes, the second', 'Lời dặn bảo đếm từ đâu? Con chỉ tay đếm lại nhé.', 'Where does the note say to start? Point and count again.', V.TICK) // lỗi: chỉ nhớ thứ hai, quên đếm từ đâu
    ], 'Thứ hai từ dưới khác thứ hai từ trên.', 'Second from the bottom is not second from the top.', FIG.stack),
    q('m1-ps-order-tt12', 'what-if', 'm1-position', 1, 'Thêm một bạn vào đầu hàng. Áo đỏ còn đứng chính giữa không?', 'One more joins the front. Is the red shirt still exactly in the middle?', [
      o('Không, trước nhiều hơn', 'No, more in front', 'Đúng rồi! Trước có 3 bạn, sau có 2 bạn.', 'Right! 3 in front and 2 behind.', V.CROSS),
      o('Còn, vẫn chỗ cũ', 'Yes, same place', 'Con đếm các bạn đứng trước rồi đếm các bạn đứng sau.', 'Count the children in front. Then count those behind.', V.TICK) // lỗi: không đi đâu nên tưởng vẫn ở giữa
    ], 'Ở chính giữa thì trước và sau có số bạn bằng nhau.', 'In the middle there are as many in front as behind.', FIG.middle),
    q('m1-so-identify-tt11', 'find-error', 'm1-solids', 0, 'Vy đếm các mặt của khối này. Vy đếm đủ chưa?', 'Vy counts the faces of this cube. Has Vy counted them all?', [
      o('Chưa, còn mặt khuất', 'No, some are hidden', 'Đúng rồi! Có cả mặt dưới, mặt sau, mặt trái.', 'Right! There is a bottom, a back and a left face too.', V.CROSS),
      o('Rồi, có ba mặt', 'Yes, there are three', 'Con cầm một cái hộp xoay một vòng. Có mặt nào chưa đếm?', 'Turn a real box round in your hands. Any faces not counted?', V.TICK) // lỗi: chỉ đếm mặt nhìn thấy
    ], 'Khối lập phương có 6 mặt, nhìn một phía không thấy hết.', 'A cube has 6 faces. You cannot see them all at once.', FIG.faces),
    q('m1-so-identify-tt12', 'what-if', 'm1-solids', 1, 'Giấy vừa khít mặt trên khối lập phương. Dán sang mặt bên thì sao?', 'The paper fits the top of the cube. What if you put it on the side face?', [
      o('Vẫn vừa khít', 'It still fits', 'Đúng rồi! Các mặt đều là hình vuông bằng nhau.', 'Right! All the faces are equal squares.', pic(sq(80, 60, 88, '#fde047', '#a16207') + sq(80, 60, 80, '#f9a8d4', '#9d174d'), 'Tờ giấy hồng phủ vừa mặt vuông.', 'The pink paper covers the square face.')),
      o('Bị thừa giấy', 'It hangs over', 'Con nhìn các cạnh của khối. Có cạnh nào ngắn hơn không?', 'Look at the edges of the cube. Is any edge shorter?', pic(rect(52, 16, 56, 88, '#fde047', '#a16207') + rect(36, 22, 88, 76, '#f9a8d4', '#9d174d'), 'Tờ giấy hồng thừa ra hai bên.', 'The pink paper sticks out on both sides.')) // lỗi: nhìn nghiêng thấy mặt bên hẹp
    ], 'Mọi mặt của khối lập phương đều bằng nhau.', 'All the faces of a cube are the same size.', FIG.wrap),
    q('m1-so-count-tt11', 'find-error', 'm1-solids', 1, 'Minh đếm hàng ngang 4, cột đứng 3, rồi ghi 7. Đúng chưa?', 'Minh counts 4 along, 3 up, and writes 7. Is that right?', [
      o('Sai, chỉ 6 khối', 'No, there are 6', 'Đúng rồi! Khối ở góc bị đếm hai lần.', 'Right! The corner cube was counted twice.', V.CROSS),
      o('Đúng, có 7 khối', 'Yes, there are 7', 'Con chạm tay đếm từng khối, mỗi khối một lần thôi.', 'Touch each cube once as you count.', V.TICK) // lỗi: đếm khối ở góc hai lần
    ], 'Khối ở góc thuộc cả hàng và cột, chỉ đếm một lần.', 'The corner cube is in the row and the column. Count it once.', FIG.ell),
    q('m1-so-count-tt12', 'what-if', 'm1-solids', 0, 'Rút khối đỏ ra, các khối kia tụt xuống. Tháp còn mấy tầng?', 'Take out the red cube and the rest drop down. How many layers are left?', [
      o('4 tầng', '4 layers', 'Đúng rồi! Bớt một khối thì thấp đi một tầng.', 'Right! One cube fewer, one layer lower.', pic(g(58, 0, 1, tower(0, 90, 21, 4)), 'Tháp 4 tầng.', 'A tower 4 cubes high.')),
      o('5 tầng', '5 layers', 'Con đếm cả khối đỏ chưa? Bây giờ bỏ nó ra.', 'Did you count the red one? Now leave it out.', pic(g(58, 0, 1, tower(0, 90, 21, 5)), 'Tháp 5 tầng.', 'A tower 5 cubes high.')) // lỗi: đếm cả khối đã rút ra
    ], 'Tháp 5 tầng, bớt 1 tầng còn 4 tầng.', '5 layers take away 1 layer is 4 layers.', FIG.pull),
    q('m1-ms-fit-tt11', 'find-error', 'm1-make-shapes', 1, 'Bi nói: “Hai miếng này lấp kín được khung.” Bi nói đúng không?', 'Bi says: “These two pieces can fill the frame.” Is Bi right?', [
      o('Đúng, xoay miếng xanh', 'Yes, turn the green', 'Đúng rồi! Miếng xanh nằm ngang thì vào chỗ trống.', 'Right! Lay the green one flat and it fills the gap.', V.TICK),
      o('Sai, thiếu một ô', 'No, one square short', 'Miếng cam che mấy ô? Miếng xanh che mấy ô? Khung có mấy ô?', 'How many squares does each piece cover? How many in the frame?', V.CROSS) // lỗi: thấy miếng đứng thì tưởng không vừa
    ], 'Hai miếng che 4 ô và 2 ô, vừa đủ 6 ô.', 'The pieces cover 4 and 2 squares. That makes 6.', FIG.six),
    q('m1-ms-fit-tt12', 'what-if', 'm1-make-shapes', 0, 'Miếng cam xoay hoài vẫn không vừa ô trắng. Con thử gì nữa?', 'However you turn the orange piece, it will not fit the white gap. What next?', [
      o('Lật mặt kia lên', 'Flip it over', 'Đúng rồi! Lật lại thì chân quay sang trái.', 'Right! Flipped over, its foot points left.', pic(ell(16, 24, 24, '#fdba74', '#9a3412') + arr(70, 60, 98, 60) + ell(104, 24, 24, '#fdba74', '#9a3412', true), 'Miếng chữ L được lật mặt.', 'The L piece is flipped over.')),
      o('Xoay thêm vòng nữa', 'Turn it more', 'Xoay một vòng thì miếng về lại y như cũ. Có gì đổi không?', 'A full turn brings it back the same. Has anything changed?', pic(ell(56, 26, 23, '#fdba74', '#9a3412') + path('M34 92 A56 52 0 1 1 122 96', 'none', '#475569', 5) + path('M108 94 L123 99 L128 82', 'none', '#475569', 5), 'Miếng chữ L được xoay một vòng.', 'The L piece is turned all the way round.')) // lỗi: chỉ biết xoay, chưa biết lật
    ], 'Có miếng phải lật mặt mới vừa.', 'Some pieces have to be flipped before they fit.', FIG.flipL),
    q('m1-ms-make-tt11', 'find-error', 'm1-make-shapes', 0, 'Vy cắt tờ giấy vuông rồi nói: “Hai miếng bằng nhau.” Đúng không?', 'Vy cuts a square of paper and says: “The two pieces are the same size.” Is that right?', [
      o('Đúng, chồng lên vừa', 'Yes, they match up', 'Đúng rồi! Xoay một miếng rồi đặt chồng lên là thấy.', 'Right! Turn one round and lay it on top to check.', V.TICK),
      o('Sai, quay khác phía', 'No, they face away', 'Nếu xoay miếng dưới lại rồi chồng lên miếng trên thì sao?', 'What if you turn the lower one and lay it on the other?', V.CROSS) // lỗi: quay khác hướng thì tưởng khác nhau
    ], 'Hai miếng chồng khít lên nhau thì bằng nhau.', 'If two pieces match when stacked, they are the same size.', FIG.diag),
    q('m1-ms-make-tt12', 'what-if', 'm1-make-shapes', 1, 'Xếp thêm hai hình vuông vào ô nét đứt. Cả hình thành hình gì?', 'Put two more squares in the dashed spaces. What does the whole shape become?', [
      o('Hình vuông to', 'A big square', 'Đúng rồi! Mỗi cạnh đều dài bằng 2 hình vuông nhỏ.', 'Right! Every side is 2 small squares long.', pic([0, 1, 2, 3].map(function (i) { return rect(32 + (i % 2) * 48, 12 + Math.floor(i / 2) * 48, 48, 48, '#93c5fd', '#1e3a8a'); }).join(''), 'Bốn hình vuông xếp thành hình vuông to.', 'Four squares making a big square.')),
      o('Hình chữ nhật dài', 'A long rectangle', 'Con tô thử ô nét đứt. Bốn phía dài bằng nhau chưa?', 'Imagine the dashed spaces filled. Are all four sides equal?', pic([0, 1, 2, 3].map(function (i) { return rect(8 + i * 36, 42, 36, 36, '#93c5fd', '#1e3a8a'); }).join(''), 'Bốn hình vuông xếp thành một hàng dài.', 'Four squares in a long row.')) // lỗi: thêm vào thì tưởng chỉ dài ra
    ], 'Hai hàng, mỗi hàng hai hình vuông: ngang và dọc bằng nhau.', 'Two rows of two squares: as wide as it is tall.', FIG.four)
  ];

  KL.toan1BaiMoi19Drills = [
    { id: 'toan1-bm-hinh-phang-6', title: { vi: 'Toán 1 · Luyện hình phẳng (phần 6)', en: 'Maths 1 · Practise flat shapes (part 6)' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình đổi thế nào', 'When shapes change')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri-6', title: { vi: 'Toán 1 · Luyện vị trí (phần 6)', en: 'Maths 1 · Practise position (part 6)' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau, ở giữa', 'In front, behind, between')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-khoi-6', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp (phần 6)', en: 'Maths 1 · Practise cubes and cuboids (part 6)' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting cubes')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-ghep-hinh-6', title: { vi: 'Toán 1 · Luyện ghép hình (phần 6)', en: 'Maths 1 · Practise making shapes (part 6)' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép khít', 'Fitting pieces'), lv('m1-ms-make', 'Gấp, ghép hình mới', 'Folding and making shapes')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi19Drills };
})(typeof window !== 'undefined' ? window : globalThis);
