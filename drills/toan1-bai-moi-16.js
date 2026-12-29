/* Toán 1, luyện thêm cho bốn bài (hình phẳng; vị trí; khối lập phương, khối hộp; ghép hình): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt9, -tt10), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, m1-position, m1-solids, m1-make-shapes.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-21.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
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
  function cells(x, y, w, hh, nx, ny) { var s = '', i; for (i = 0; i < nx * ny; i++) s += box(x + (i % nx) * w, y + Math.floor(i / nx) * hh, w, hh, '#fff', '#94a3b8', 0); return '<g data-luoi="' + nx + ',' + ny + '">' + s + '</g>'; }
  function spot(name, c, r, inner) { return '<g data-do="' + name + '" data-o="' + c + ',' + r + '">' + inner + '</g>'; }
  function bee(x, y) { return g(x, y, 1, '<ellipse cx="-6" cy="-15" rx="10" ry="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><ellipse cx="8" cy="-15" rx="10" ry="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><ellipse cx="0" cy="4" rx="24" ry="14" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + ln(-8, -8, -8, 16, INK, 5) + ln(3, -9, 3, 17, INK, 5) + dot(16, 1, 2.6, INK)); }
  function flower(x, y) { return g(x, y, 1, [0, 1, 2, 3, 4].map(function (i) { var a = i * Math.PI * 0.4 - Math.PI / 2; return dot(14 * Math.cos(a), 14 * Math.sin(a), 10, '#f87171', '#991b1b'); }).join('') + dot(0, 0, 8, '#fde047', '#a16207')); }
  function leaf(x, y) { return g(x, y, 1, path('M-22 14 Q-20 -22 22 -18 Q22 20 -22 14 Z', '#4ade80', '#166534', 3) + path('M-20 13 L12 -9', 'none', '#166534', 3)); }
  function home(x, y) { return g(x, y, 1, box(-19, -6, 38, 30, '#fde68a', '#92400e', 2) + path('M-27 -4 L0 -28 L27 -4 Z', '#f87171', '#7f1d1d', 3) + box(-6, 6, 12, 18, '#92400e', '#78350f', 1)); }
  function carrot(x, y) { return g(x, y, 1, path('M-14 -8 Q0 -16 14 -8 L0 28 Z', '#fb923c', '#9a3412', 3) + path('M0 -12 L-10 -26 M0 -12 V-29 M0 -12 L10 -26', 'none', '#15803d', 5)); }
  function way(d, vi, en) { return pic(path(d, 'none', '#dc2626', 8), 'Mũi tên ' + vi + '.', 'An arrow going ' + en + '.'); }
  function solidPic(w, vi, en) { return pic(block(w === 2 ? 26 : 52, 52, w * 44, 44, 44, YEL), vi + '.', en + '.'); }
  function sheet2(cut) { return box(32, 18, 96, 84, '#bfdbfe', '#1e3a8a', 2) + dash(80, 20, 80, 100) + cut; }
  function both(x1, y1, x2, y2) { return arr((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, '#dc2626') + arr((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, '#dc2626'); }

  var FIG = {};
  FIG.group4 = fig(196, box(10, 34, 380, 152, 'none', '#475569', 14, ' stroke-dasharray="10 7"') + box(118, 10, 164, 46, '#fef9c3', '#a16207', 10) + sw(200, 43, 'Có 4 cạnh', 'Has 4 sides', 28) + sq(74, 122, 62, '#fca5a5', '#991b1b') + flat('chunhat', box(138, 96, 126, 50, '#bfdbfe', '#1e3a8a', 0)) + sq(326, 122, 62, '#bbf7d0', '#166534', 45),
    'Khung có bảng “Có 4 cạnh”. Bên trong là một hình vuông đỏ, một hình chữ nhật xanh dương và một hình vuông xanh lá đặt nghiêng.', 'A frame with the sign “Has 4 sides”. Inside are a red square, a blue rectangle and a green square turned on its corner.');
  FIG.peek = fig(176, flat('hinhche', box(130, 20, 140, 120, '#93c5fd', '#1e3a8a', 0)) + box(70, 84, 260, 82, '#d6a36a', '#78350f', 6),
    'Một hình màu xanh bị tấm bìa nâu che nửa dưới. Phần lộ ra có một cạnh ngang, hai cạnh đứng và hai góc vuông vức.', 'Brown card hides the bottom of a blue shape. The part you see has one flat top side, two upright sides and two square corners.');
  FIG.overlap = fig(176, rect(100, 24, 126, 126, '#fde68a', '#a16207') + rect(174, 24, 126, 126, '#bae6fd', '#0369a1') + '<g data-part="chung">' + rect(174, 24, 52, 126, '#4ade80', '#166534') + '</g>',
    'Tờ vuông vàng và tờ vuông xanh dương nằm chồng lên nhau một phần. Phần chung màu xanh lá, cao và hẹp.', 'A yellow square sheet and a blue square sheet partly overlap. The shared part is green, tall and narrow.');
  FIG.corner = fig(176, piece([[130, 18], [220, 18], [270, 68], [270, 158], [130, 158]], '#bfdbfe', '#1e3a8a') + piece([[220, 18], [270, 18], [270, 68]], '#f1f5f9', '#1e3a8a') + ln(214, 12, 276, 74, '#dc2626', 5, ' stroke-dasharray="9 7"'),
    'Một hình vuông xanh. Nét đứt đỏ cắt chéo qua góc trên bên phải.', 'A blue square. A red dashed line cuts across the top right corner.');
  FIG.bee = fig(160, cells(40, 14, 80, 66, 4, 2) + spot('ong', 0, 0, bee(80, 49)) + spot('hoa', 2, 1, flower(240, 113)) + spot('la', 3, 1, leaf(320, 113)),
    'Bảng có 2 hàng, mỗi hàng 4 ô. Ong ở ô đầu hàng trên. Hoa đỏ ở hàng dưới, ô thứ ba. Lá ở hàng dưới, ô cuối.', 'A grid with 2 rows of 4 squares. The bee is in the first square of the top row. The red flower is in the bottom row, third square. A leaf is in the last square of the bottom row.');
  FIG.rabbit = fig(176, cells(65, 12, 90, 76, 3, 2) + spot('nha', 0, 1, home(98, 128)) + spot('carot', 1, 0, carrot(200, 40)) + '<g data-duong="phai,len">' + arr(132, 134, 196, 134, '#dc2626') + arr(200, 128, 200, 80, '#dc2626') + '</g>',
    'Trên bảng ô vuông, mũi tên đi từ nhà sang phải 1 ô, rồi lên 1 ô tới củ cà rốt.', 'On a grid, arrows go from the house 1 square right, then 1 square up to the carrot.');
  FIG.turn = fig(176, ['#facc15', '#4ade80', '#f87171', '#60a5fa'].map(function (c, i) { return '<g data-ban="' + ['vang', 'xanhla', 'do', 'xanhduong'][i] + '">' + kid(62 + i * 78, 104, 1.2, c) + '</g>'; }).join('') + arr(330, 104, 384, 104, '#dc2626') + ground(162),
    'Bốn bạn đang đi sang phải. Bạn áo xanh dương đi đầu, rồi tới áo đỏ, áo xanh lá, áo vàng.', 'Four children walk to the right. Blue shirt is first, then red, green and yellow.');
  FIG.join = fig(206, [['do', '#f87171', 60], ['xanh', '#4ade80', 140], ['vang', '#facc15', 320]].map(function (k) { return '<g data-ban="' + k[0] + '">' + kid(k[2], 144, 1.05, k[1]) + '</g>'; }).join('') + '<g data-ban="tim">' + kid(230, 48, 0.95, '#a78bfa') + '</g>' + arr(230, 102, 230, 150, '#dc2626') + arr(348, 126, 390, 126) + ground(194),
    'Ba bạn xếp hàng đi sang phải: áo vàng đứng đầu, rồi áo xanh, rồi áo đỏ. Mũi tên chỉ bạn áo tím đứng vào giữa áo vàng và áo xanh.', 'Three children line up facing right: yellow first, then green, then red. An arrow shows purple stepping in between yellow and green.');
  FIG.stand = fig(196, block(24, 116, 132, 48, 48, BLUE) + arr(196, 116, 238, 116, '#dc2626') + block(280, 34, 48, 132, 48, BLUE) + ground(172),
    'Một hộp xanh dài đang nằm. Mũi tên chỉ hộp ấy được dựng đứng lên.', 'A long blue box is lying down. An arrow shows the same box standing up.');
  FIG.foam = fig(184, block(82, 58, 184, 92, 92, YEL) + '<g data-cat="giua">' + ln(174, 60, 174, 150, '#dc2626', 6, ' stroke-dasharray="10 7"') + ln(174, 58, 215, 31, '#dc2626', 6, ' stroke-dasharray="10 7"') + '</g>' + both(82, 166, 170, 166) + both(178, 166, 266, 166),
    'Một thanh xốp vàng dài gấp đôi bề cao và bề sâu. Nét đứt đỏ cắt ngay giữa.', 'A yellow foam bar, twice as long as it is tall and deep. A red dashed line cuts it in the middle.');
  FIG.hidden = fig(186, cube(162, 104, 54, YEL) + cube(216, 104, 54, YEL) + cube(162, 50, 54, YEL) + cube(138, 120, 54, YEL) + cube(192, 120, 54, YEL),
    'Các khối vàng xếp hai tầng. Tầng dưới xếp thành hai hàng, mỗi hàng 2 khối. Tầng trên có 1 khối ở phía sau, bên trái.', 'Yellow cubes in two layers. The bottom layer has two rows of 2. The top layer has 1 cube at the back on the left.');
  FIG.taken = fig(176, [0, 1, 2].map(function (i) { return cube(40 + i * 46, 104, 46, YEL, 'con'); }).join('') + [0, 1, 2].map(function (i) { return cube(40 + i * 46, 58, 46, YEL, 'con'); }).join('') + arr(208, 100, 246, 100, '#dc2626') + cube(254, 104, 46, RED, 'lay') + cube(322, 104, 46, RED, 'lay'),
    'Hình ghép còn 2 tầng, mỗi tầng 3 khối vàng. Mũi tên chỉ sang 2 khối đỏ đã lấy ra.', '2 layers are left, with 3 yellow cubes in each. An arrow points to 2 red cubes that were taken away.');
  FIG.frames = fig(186, '<g data-khung="An">' + rect(20, 30, 80, 80, '#bfdbfe', '#1e3a8a') + rect(100, 30, 80, 80, '#bfdbfe', '#1e3a8a') + '</g><g data-khung="Bi">' + [220, 300].map(function (x) { return tri([[x, 30], [x + 80, 30], [x, 110]]) + tri([[x + 80, 30], [x + 80, 110], [x, 110]]); }).join('') + '</g>' + tx(100, 156, 'An', 34) + tx(300, 156, 'Bi', 34),
    'Khung của An lấp kín bằng 2 miếng vuông xanh. Khung của Bi lấp kín bằng 4 miếng tam giác vàng. Hai khung dài bằng nhau, cao bằng nhau.', 'An’s frame is filled with 2 blue squares. Bi’s frame is filled with 4 yellow triangles. The frames are the same length and height.');
  FIG.tiles = fig(166, '<g data-nen="8">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return rect(24 + (i % 4) * 50, 28 + Math.floor(i / 4) * 50, 50, 50, '#e2e8f0', '#475569'); }).join('') + '</g><g data-vien="2">' + rect(270, 28, 100, 50, '#fdba74', '#9a3412') + '</g>' + sw(320, 118, 'viên to', 'big tile', 30),
    'Nền nhà lát kín bằng 8 viên gạch xám vuông. Bên cạnh có một viên gạch cam to bằng hai viên xám.', 'A floor covered with 8 square grey tiles. Beside it is one orange tile as big as two grey ones.');
  FIG.meet = fig(176, tri([[50, 140], [150, 140], [150, 40]], '#fdba74', '#9a3412') + tri([[250, 40], [250, 140], [350, 140]], '#fdba74', '#9a3412') + arr(160, 92, 194, 92, '#dc2626') + arr(240, 92, 206, 92, '#dc2626'),
    'Hai miếng tam giác cam giống nhau, cạnh đứng quay vào nhau. Mũi tên chỉ đẩy hai miếng sát lại.', 'Two matching orange triangles with their upright sides facing each other. Arrows show them being pushed together.');
  FIG.fold = fig(196, box(60, 16, 84, 130, '#bfdbfe', '#1e3a8a', 0) + ln(60, 16, 60, 146, '#1e3a8a', 9) + '<g data-cat="nepgap">' + path('M60 54 L96 81 L60 108 Z', '#f8fafc', '#dc2626', 5) + '</g>' + sw(70, 186, 'nếp gấp', 'fold', 28) + arr(166, 81, 206, 81, '#dc2626') + box(222, 16, 168, 130, '#bfdbfe', '#1e3a8a', 0) + dash(306, 18, 306, 144) + tx(344, 96, '?', 48) + tx(268, 96, '?', 48),
    'Tờ giấy gấp đôi, nếp gấp ở bên trái. Một miếng tam giác bị cắt ra ngay ở nếp gấp. Mũi tên chỉ tờ giấy mở ra, chưa vẽ lỗ.', 'A sheet folded in half with the fold on the left. A triangle is cut out right at the fold. An arrow points to the opened sheet, with the hole not drawn yet.');

  var ALL = [
    q('m1-sh-name-tt9', 'explain', 'm1-shapes', 0, 'Na xếp ba hình này vào khung. Na xếp đúng chưa?', 'Na puts these three shapes in the frame. Is Na right?', [
      o('Đúng, đều 4 cạnh', 'Yes, 4 sides each', 'Đúng rồi! Hình xoay nghiêng vẫn đủ 4 cạnh.', 'Right! A turned shape still has 4 sides.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, có hình nghiêng', 'No, one is tilted', 'Con đếm cạnh của hình xanh lá xem có mấy cạnh?', 'Count the sides of the green shape. How many?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: hình nằm nghiêng thì không tính
    ], 'Con đếm cạnh, không nhìn hình nằm thẳng hay nghiêng.', 'Count the sides. It does not matter which way up it is.', FIG.group4),
    q('m1-sh-name-tt10', 'what-if', 'm1-shapes', 1, 'Tấm bìa che nửa dưới của hình. Hình ấy có thể là hình gì?', 'Card hides the bottom half. What could the shape be?', [
      o('Hình chữ nhật', 'A rectangle', 'Đúng rồi! Trên có hai góc vuông vức.', 'Right! It has two square corners at the top.', pic(box(26, 36, 108, 54, '#93c5fd', '#1e3a8a', 0), 'Hình chữ nhật.', 'A rectangle.')),
      o('Hình tam giác', 'A triangle', 'Đi lên trên, hình này có chụm lại một đỉnh không?', 'Going up, does this shape close in to one point?', pic(path('M80 20 L132 98 H28 Z', '#93c5fd', '#1e3a8a', 3), 'Hình tam giác.', 'A triangle.')) // lỗi: đoán mà không nhìn góc
    ], 'Nhìn góc và cạnh lộ ra, con đoán được cả hình.', 'The corners and sides you can see help you work it out.', FIG.peek),
    q('m1-sh-change-tt9', 'explain', 'm1-shapes', 1, 'Hai tờ vuông chồng nhau. Lan nói: “Phần chung là hình chữ nhật.” Đúng không?', 'Two square sheets overlap. Lan says the shared part is a rectangle. Is that right?', [
      o('Đúng, cao và hẹp', 'Yes, tall and narrow', 'Đúng rồi! Nó có hai cạnh dài, hai cạnh ngắn.', 'Right! It has two long sides and two short sides.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, hai tờ vuông', 'No, both are squares', 'Con so cạnh đứng và cạnh ngang của phần xanh lá.', 'Compare the upright and flat sides of the green part.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ hình vuông chồng nhau thì ra hình vuông
    ], 'Phần chung có thể khác hai hình ban đầu.', 'The shared part can be a different shape.', FIG.overlap),
    q('m1-sh-change-tt10', 'what-if', 'm1-shapes', 0, 'Cắt bỏ một góc hình vuông theo nét đỏ. Phần còn lại có mấy cạnh?', 'Cut one corner off the square along the red line. How many sides are left?', [
      o('5 cạnh', '5 sides', 'Đúng rồi! Đường cắt thành một cạnh mới.', 'Right! The cut makes a new side.', num(5)),
      o('3 cạnh', '3 sides', 'Con lấy ngón tay đi vòng quanh phần xanh và đếm nhé.', 'Trace round the blue part with your finger and count.', num(3)) // lỗi: nghĩ bớt một góc thì bớt một cạnh
    ], 'Cắt một góc, hình có thêm một cạnh.', 'Cutting off a corner adds one side.', FIG.corner),
    q('m1-ps-grid-tt9', 'explain', 'm1-position', 1, 'Nam bảo ong: “Sang phải 3 ô, xuống 1 ô.” Ong tới hoa không?', 'Nam tells the bee: “3 squares right, 1 down.” Will it reach the flower?', [
      o('Không, quá một ô', 'No, one too far', 'Đúng rồi! Chỉ cần sang phải 2 ô.', 'Right! It only needs to go 2 right.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Có, đủ 3 ô', 'Yes, 3 is right', 'Ong đang ở ô đầu. Bước thứ nhất sang tới ô nào?', 'The bee is in the first square. Where does step one take it?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: đếm cả ô đang đứng
    ], 'Con đếm số bước đi, không đếm ô đang đứng.', 'Count the steps, not the square you start on.', FIG.bee),
    q('m1-ps-grid-tt10', 'what-if', 'm1-position', 0, 'Thỏ theo mũi tên tới cà rốt. Lúc về nhà, thỏ đi thế nào?', 'Rabbit follows the arrows to the carrot. How does it go back home?', [
      o('Xuống, sang trái', 'Down, then left', 'Đúng rồi! Đường về đi ngược lại.', 'Right! The way back is the other way round.', way('M112 20 V80 H34 M50 64 L34 80 L50 96', 'đi xuống rồi sang trái', 'down, then left')),
      o('Sang phải, lên', 'Right, then up', 'Con đặt ngón tay ở củ cà rốt rồi đi thử xem.', 'Put your finger on the carrot and try it.', way('M34 96 H112 V30 M96 46 L112 30 L128 46', 'sang phải rồi đi lên', 'right, then up')) // lỗi: đi về mà lặp lại y lúc đi
    ], 'Lúc về, lên đổi thành xuống, phải đổi thành trái.', 'Going back, up becomes down and right becomes left.', FIG.rabbit),
    q('m1-ps-order-tt9', 'explain', 'm1-position', 0, 'Hàng quay lại đi sang trái. Vy nói: “Áo đỏ thứ ba.” Đúng không?', 'The line turns to walk left. Vy says, “Red shirt is third.” Is that right?', [
      o('Đúng, đứng thứ ba', 'Yes, now third', 'Đúng rồi! Áo vàng đi đầu, rồi áo xanh lá.', 'Right! Yellow is first, then green.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, vẫn thứ hai', 'No, still second', 'Đi sang trái thì bạn nào đi đầu?', 'Walking left, who is at the front?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: giữ thứ tự cũ khi hàng quay lại
    ], 'Quay lại thì bạn cuối thành bạn đầu. Con đếm lại.', 'When the line turns, the last becomes first. Count again.', FIG.turn),
    q('m1-ps-order-tt10', 'what-if', 'm1-position', 1, 'Áo tím đứng vào chỗ mũi tên. Lúc này áo đỏ thứ mấy?', 'Purple steps in at the arrow. What place is red shirt now?', [
      o('Thứ tư', 'Fourth', 'Đúng rồi! Phía trước áo đỏ thêm một bạn.', 'Right! There is one more child in front.', num(4)),
      o('Thứ ba', 'Third', 'Bây giờ phía trước áo đỏ có mấy bạn?', 'How many children are in front of red shirt now?', num(3)) // lỗi: quên đếm bạn mới vào
    ], 'Có bạn vào phía trước thì mình lùi một bậc.', 'If someone joins in front, you move back one place.', FIG.join),
    q('m1-so-identify-tt9', 'explain', 'm1-solids', 0, 'Bo dựng hộp lên rồi nói: “Thành khối khác rồi.” Bo nói đúng không?', 'Bo stands the box up and says, “Now it is a different solid.” Is Bo right?', [
      o('Sai, vẫn khối ấy', 'No, it is the same', 'Đúng rồi! Các mặt của hộp không đổi.', 'Right! Its faces have not changed.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, nó cao hơn', 'Yes, it got taller', 'Con đặt hộp nằm lại như cũ. Hộp có khác lúc đầu không?', 'Lay it down again. Is it any different from before?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: đổi cách đặt thì tưởng đổi khối
    ], 'Đặt nằm hay dựng, khối hộp vẫn là khối hộp.', 'Lying or standing, a cuboid is still a cuboid.', FIG.stand),
    q('m1-so-identify-tt10', 'what-if', 'm1-solids', 1, 'Cắt thanh xốp theo nét đỏ. Mỗi nửa là khối gì?', 'Cut the foam bar along the red line. What is each half?', [
      o('Khối lập phương', 'A cube', 'Đúng rồi! Mặt nào của mỗi nửa cũng vuông.', 'Right! Every face of each half is a square.', solidPic(1, 'Khối lập phương', 'A cube')),
      o('Khối hộp chữ nhật', 'A cuboid', 'Con nhìn một nửa thôi. Mặt trước của nó là hình gì?', 'Look at one half only. What shape is its front face?', solidPic(2, 'Khối hộp chữ nhật', 'A cuboid')) // lỗi: nghĩ cắt ra vẫn dài như cũ
    ], 'Cắt khối dài ở giữa có thể ra hai khối lập phương.', 'Cutting a long block in the middle can make two cubes.', FIG.foam),
    q('m1-so-count-tt9', 'compute', 'm1-solids', 1, 'Bi đếm được 4 khối. Bi đếm đủ chưa?', 'Bi counts 4 cubes. Is that all of them?', [
      o('Chưa, có 5 khối', 'No, there are 5', 'Đúng rồi! Có một khối nấp ở dưới.', 'Right! One cube is hiding underneath.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đủ 4 khối', 'Yes, just 4', 'Khối ở trên cao đứng trên cái gì?', 'What is the high cube standing on?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chỉ đếm khối nhìn thấy
    ], 'Khối trên cao phải có khối khác đỡ ở dưới.', 'A cube up high needs another cube under it.', FIG.hidden),
    q('m1-so-count-tt10', 'compute', 'm1-solids', 0, 'Lấy ra 2 khối đỏ thì còn thế này. Lúc đầu có mấy khối?', '2 red cubes were taken away and this is left. How many were there at first?', [
      o('8 khối', '8 cubes', 'Đúng rồi! 6 khối còn lại thêm 2 khối.', 'Right! 6 cubes left and 2 more.', num(8)),
      o('4 khối', '4 cubes', 'Trả lại 2 khối đỏ thì số khối tăng hay giảm?', 'If you put the 2 red cubes back, is it more or fewer?', num(4)) // lỗi: nghe lấy ra là làm phép trừ
    ], 'Tìm lúc đầu thì con gộp lại chỗ đã lấy.', 'To find the start, put back what was taken.', FIG.taken),
    q('m1-ms-fit-tt9', 'explain', 'm1-make-shapes', 1, 'An nói: “Khung của Bi nhiều miếng nên to hơn.” An nói đúng không?', 'An says: “Bi’s frame has more pieces, so it is bigger.” Is An right?', [
      o('Sai, to bằng nhau', 'No, same size', 'Đúng rồi! Miếng của Bi nhỏ hơn.', 'Right! Bi’s pieces are smaller.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, nhiều miếng', 'Yes, it has more', 'Con so khung với khung: khung nào dài hơn, cao hơn?', 'Compare the frames. Is one longer or taller?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: lấy số miếng thay cho độ lớn
    ], 'Miếng nhỏ thì cần nhiều miếng mới kín.', 'Small pieces: you need more of them to fill it.', FIG.frames),
    q('m1-ms-fit-tt10', 'what-if', 'm1-make-shapes', 0, 'Nền này vừa 8 viên nhỏ. Lát bằng viên to thì cần thế nào?', 'This floor takes 8 small tiles. What if we use the big tiles?', [
      o('Ít viên hơn', 'Fewer tiles', 'Đúng rồi! Một viên to bằng hai viên nhỏ.', 'Right! One big tile is as big as two small ones.', pic(row(4, 19, 32, 0, function (x) { return rect(x, 48, 28, 24, '#fdba74', '#9a3412'); }), 'Ít viên gạch.', 'A few tiles.')),
      o('Nhiều viên hơn', 'More tiles', 'Một viên to che được mấy viên nhỏ?', 'How many small tiles does one big tile cover?', pic([0, 1, 2].map(function (r) { return row(4, 19, 32, 0, function (x) { return rect(x, 20 + r * 29, 28, 24, '#fdba74', '#9a3412'); }); }).join(''), 'Nhiều viên gạch.', 'Many tiles.')) // lỗi: nghe “to” thì nghĩ “nhiều”
    ], 'Miếng càng to thì càng cần ít miếng.', 'The bigger the piece, the fewer you need.', FIG.tiles),
    q('m1-ms-make-tt9', 'explain', 'm1-make-shapes', 0, 'Vy nói: “Đẩy hai miếng lại thì được hình vuông.” Vy nói đúng không?', 'Vy says: “Push them together to make a square.” Is Vy right?', [
      o('Sai, ra tam giác', 'No, a triangle', 'Đúng rồi! Được một tam giác to.', 'Right! It makes one big triangle.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, ra hình vuông', 'Yes, it is square', 'Con vẽ viền ngoài bằng ngón tay. Có mấy góc nhọn?', 'Trace the outside. How many points do you find?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: nghĩ hai tam giác luôn ghép thành hình vuông
    ], 'Ghép cạnh khác nhau thì ra hình khác nhau.', 'Joining different sides makes different shapes.', FIG.meet),
    q('m1-ms-make-tt10', 'what-if', 'm1-make-shapes', 1, 'Cắt một miếng ở nếp gấp rồi mở giấy ra. Lỗ nằm ở đâu?', 'Cut a piece at the fold, then open the paper. Where is the hole?', [
      o('Ở giữa tờ giấy', 'In the middle', 'Đúng rồi! Nếp gấp nằm ngay giữa giấy.', 'Right! The fold is in the middle of the sheet.', pic(sheet2(path('M80 36 L106 60 L80 84 L54 60 Z', '#f8fafc', '#dc2626', 3)), 'Lỗ ở giữa tờ giấy.', 'A hole in the middle of the sheet.')),
      o('Ở hai mép giấy', 'At both edges', 'Mở giấy ra thì nếp gấp nằm ở đâu?', 'Where is the fold when the paper is open?', pic(sheet2(path('M32 36 L58 60 L32 84 M128 36 L102 60 L128 84', '#f8fafc', '#dc2626', 3)), 'Hai chỗ khuyết ở hai mép giấy.', 'Two notches at the edges of the sheet.')) // lỗi: tưởng nếp gấp là mép giấy
    ], 'Cắt ở nếp gấp thì hai nửa lỗ dính liền nhau.', 'Cut at the fold and the two halves of the hole join up.', FIG.fold)
  ];

  KL.toan1BaiMoi16Drills = [
    { id: 'toan1-bm-hinh-phang-5', title: { vi: 'Toán 1 · Luyện hình phẳng (phần 5)', en: 'Maths 1 · Practise flat shapes (part 5)' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình đổi thế nào', 'When shapes change')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri-5', title: { vi: 'Toán 1 · Luyện vị trí (phần 5)', en: 'Maths 1 · Practise position (part 5)' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau, ở giữa', 'In front, behind, between')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-khoi-5', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp (phần 5)', en: 'Maths 1 · Practise cubes and cuboids (part 5)' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting cubes')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-ghep-hinh-5', title: { vi: 'Toán 1 · Luyện ghép hình (phần 5)', en: 'Maths 1 · Practise making shapes (part 5)' }, goal: GOAL,
      levels: [lv('m1-ms-fit', 'Ghép khít', 'Fitting pieces'), lv('m1-ms-make', 'Gấp, ghép hình mới', 'Folding and making shapes')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi16Drills };
})(typeof window !== 'undefined' ? window : globalThis);
