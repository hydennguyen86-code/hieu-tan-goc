/* Toán 1, luyện thêm cho bốn bài (hình phẳng; vị trí; khối lập phương, khối hộp chữ nhật; bài toán có lời văn): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt7, -tt8), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, m1-position, m1-solids, m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-15.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function sum(a, d, b, vi, en) { return pic(box(8, 28, 144, 64, '#fff', INK, 8) + tx(80, 74, a + ' ' + d + ' ' + b, 40), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }
  function twig(x1, y1, x2, y2) { return '<g class="obj-que">' + ln(x1, y1, x2, y2, '#92400e', 12) + ln(x1, y1, x2, y2, '#fbbf24', 7) + '</g>'; }
  var CAT = path('M-22 -14 L-20 -32 L-8 -22 H8 L20 -32 L22 -14 Q24 14 0 16 Q-24 14 -22 -14 Z', '#fdba74', '#9a3412') + '<circle cx="-8" cy="-7" r="3" fill="#0f172a"/><circle cx="8" cy="-7" r="3" fill="#0f172a"/>' + path('M-3 1 H3 L0 5 Z', '#f472b6', '#9d174d', 1.5) + path('M-6 9 Q-3 11 0 5 Q3 11 6 9', 'none', '#9a3412', 2);
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function left(x, y, s, c) { return g(x, y, 1, '<g transform="scale(-1 1)">' + kid(0, 0, s, c) + '</g>'); }
  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  function block(x, y, w, h, z, c, cls) {
    var a = z * 0.45, b = z * 0.3;
    return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + '</g>';
  }
  function cube(x, y, u, c, cls) { return block(x, y, u, u, u, c, cls || 'khoi'); }
  function letter(l) { return pic(box(20, 24, 120, 72, '#dbeafe', '#1e3a8a', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  function flat(loai, inner) { return '<g data-loai="' + loai + '">' + inner + '</g>'; }
  function sq(x, y, a, c, e, deg) { return flat('vuong', '<g transform="translate(' + x + ' ' + y + ') rotate(' + (deg || 0) + ')">' + box(-a / 2, -a / 2, a, a, c, e, 0) + '</g>'); }
  function shirt(c, e) { return g(80, 58, 1.5, path('M-16 -26 L-34 -14 L-26 4 L-18 -2 V28 H18 V-2 L26 4 L34 -14 L16 -26 Q0 -14 -16 -26 Z', c, e)); }
  function rot(x, y, deg, s) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')">' + s + '</g>'; }
  function floorPic(n) { return pic(box(40, 26, 80, 68, '#fef9c3', '#a16207', 6) + tx(80, 76, n, 46), 'Biển số tầng ' + n + '.', 'A sign for floor ' + n + '.'); }
  function pegs(x, y, tri, name, l) { var s = box(x, y, 176, 140, '#fef3c7', '#92400e', 8), i, j, P = function (p) { return [x + 24 + p[0] * 32, y + 22 + p[1] * 32]; }; s += '<path data-chun="' + name + '" d="M' + tri.map(function (p) { return P(p).join(' '); }).join(' L') + ' Z" fill="none" stroke="#dc2626" stroke-width="7" stroke-linejoin="round"/>'; for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) s += dot(x + 24 + i * 32, y + 22 + j * 32, 4, '#92400e', '#92400e'); return s + tx(x + 88, y + 174, l, 32); }
  function bird(x, y, s, c, cls) { return g(x, y, s || 1, path('M-14 2 L-30 -6 L-26 8 Z', c, INK, 2.5) + '<ellipse cx="0" cy="0" rx="18" ry="13" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(14, -10, 9, c, INK) + path('M22 -12 L32 -8 L22 -5 Z', '#f59e0b', INK, 2) + '<circle cx="16" cy="-12" r="2" fill="' + INK + '"/>' + path('M-6 -2 Q2 10 8 -2', 'none', INK, 2.5) + path('M-2 13 V20 M5 13 V20', 'none', '#b45309', 3), cls); }
  function squirrel(x, y) { return g(x, y, 1, path('M-10 18 Q-38 14 -30 -12 Q-24 -28 -10 -16 Q-20 -4 -6 8 Z', '#c2410c', '#7c2d12', 2.5) + '<ellipse cx="0" cy="8" rx="12" ry="15" fill="#fb923c" stroke="#7c2d12" stroke-width="2.5"/>' + dot(6, -13, 10, '#fb923c', '#7c2d12') + path('M0 -21 L1 -31 L7 -23 Z', '#fb923c', '#7c2d12', 2) + '<circle cx="10" cy="-15" r="2" fill="' + INK + '"/>', 'soc'); }
  function bottle(x, y, s) { return g(x, y, s, box(-9, -44, 18, 12, '#1d4ed8', '#1e3a8a', 3) + path('M-10 -32 H10 L20 -16 V36 H-20 V-16 Z', '#7dd3fc', '#1e3a8a')); }
  function book(x, y, s) { return g(x, y, s, box(-28, -36, 56, 72, '#facc15', '#a16207', 4) + ln(-18, -34, -18, 34, '#a16207', 4) + ln(-6, -14, 18, -14, '#a16207', 4) + ln(-6, 0, 18, 0, '#a16207', 4)); }
  function bear(x, y, s) { return g(x, y, s, dot(-20, -28, 11, '#d6a36a', '#78350f') + dot(20, -28, 11, '#d6a36a', '#78350f') + dot(0, -10, 28, '#d6a36a', '#78350f') + dot(0, 0, 11, '#fde8c8', '#78350f') + '<circle cx="-10" cy="-16" r="3" fill="#0f172a"/><circle cx="10" cy="-16" r="3" fill="#0f172a"/><circle cx="0" cy="-3" r="4" fill="#0f172a"/>'); }
  function runner(x, y, s, c, name) { return '<g data-chay="' + name + '">' + g(x, y, s, path('M-5 24 L-20 34 L-30 28 M5 24 L18 34 L14 48', 'none', '#1e3a8a', 7) + path('M-12 0 L-26 10 M12 0 L26 -8', 'none', EDGE, 9) + path('M-12 0 L-26 10 M12 0 L26 -8', 'none', SKIN, 5) + box(-14, -8, 28, 36, c, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="1" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>') + '</g>'; }
  function both(x1, y1, x2, y2) { return arr((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, '#dc2626') + arr((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, '#dc2626'); }
  function ballAt(x, y, cls) { return '<g class="obj-' + cls + '">' + dot(x, y, 11, '#fb923c', '#9a3412') + '</g>'; }
  function gone(x, y) { return '<circle class="obj-cho" cx="' + x + '" cy="' + y + '" r="10" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>'; }
  function orange(x, y, cls) { return '<g class="obj-' + cls + '">' + dot(x, y, 16, '#fb923c', '#9a3412') + ln(x, y - 16, x + 3, y - 23, '#78350f', 4) + '</g>'; }
  function orangePic(n, l) { return pic(orange(50, 64, 'x') + tx(104, 80, n, 50), n + ' quả cam.', n + ' oranges.'); }
  function marble(x, y, c) { return '<g class="obj-bi">' + dot(x, y, 13, c, INK) + path('M' + (x - 7) + ' ' + (y - 2) + ' q7 -9 14 0', 'none', '#fff', 3) + '</g>'; }
  function sack(x, y, s) { return g(x, y, s, path('M-20 -40 Q-60 10 -40 44 H40 Q60 10 20 -40 Z', '#a78bfa', '#4c1d95') + path('M-26 -58 L-18 -40 H18 L26 -58 Q0 -48 -26 -58 Z', '#c4b5fd', '#4c1d95') + ln(-22, -40, 22, -40, '#facc15', 7) + tx(0, 26, '?', 46, '#fff')); }
  function sayPic(c, inner, vi, en) { return pic(inner, vi, en); }

  var FIG = {};
  FIG.dots = fig(180, [[90, 40, 1], [310, 40, 2], [310, 140, 3], [90, 140, 0]].map(function (p) { return '<g data-cham="' + p[2] + '">' + dot(p[0], p[1], 9, p[2] ? '#dc2626' : '#94a3b8', INK) + '</g>' + (p[2] ? tx(p[0] + (p[0] < 200 ? -34 : 34), p[1] + 13, p[2], 36) : ''); }).join(''),
    'Bốn chấm ở bốn góc. Ba chấm đỏ ghi số 1, 2, 3. Chấm xám ở góc dưới bên trái không ghi số.', 'Four dots, one in each corner. Three red dots are numbered 1, 2 and 3. The grey dot at the bottom left has no number.');
  FIG.cutter = fig(214, g(200, 58, 1, '<g transform="rotate(-35)">' + flat('chunhat', box(-48, -24, 96, 48, '#fcd34d', '#92400e', 0)) + [-26, 0, 26].map(function (x) { return dot(x, 0, 4, '#92400e', '#92400e'); }).join('') + '</g>') + '<g fill="none">' + sq(100, 138, 62, 'none', '#475569') + flat('chunhat', box(248, 113, 96, 48, 'none', '#475569', 0)) + '</g>' + tx(100, 206, 'A', 32) + tx(296, 206, 'B', 32),
    'Phía trên là chiếc bánh đặt nghiêng, có hai cạnh dài và hai cạnh ngắn. Khuôn A có bốn cạnh bằng nhau. Khuôn B có hai cạnh dài, hai cạnh ngắn.', 'At the top is a tilted biscuit with two long and two short sides. Cutter A has four equal sides. Cutter B has two long and two short sides.');
  FIG.band = fig(186, pegs(12, 6, [[0, 3], [2, 3], [1, 1]], 'A', 'A') + pegs(212, 6, [[0, 3], [2, 3], [4, 0]], 'B', 'B'),
    'Hai bảng đinh có dây chun đỏ mắc vào ba đinh. Hình A cân đối. Hình B nhọn và ngả sang phải.', 'Two peg boards, each with a red band round three pegs. Shape A is even. Shape B is pointed and leans to the right.');
  FIG.squeeze = fig(164, [34, 130].map(function (y, k) { return twig(100, y, 188, y) + '<g class="obj-bo">' + ln(212, y, 300, y, '#7f1d1d', 12) + ln(212, y, 300, y, '#f87171', 7) + '</g>'; }).join('') + twig(92, 38, 92, 126) + twig(308, 38, 308, 126) + arr(384, 82, 326, 82, '#dc2626'),
    'Sáu que bằng nhau xếp thành khung dài: trên hai que, dưới hai que, mỗi bên một que. Que trên bên phải và que dưới bên phải màu đỏ. Mũi tên đẩy cạnh phải vào.', 'Six equal sticks make a long frame: two on top, two below, one on each side. The right-hand top and bottom sticks are red. An arrow pushes the right side in.');
  FIG.floors = fig(262, path('M70 34 L200 6 L330 34 Z', '#f87171', '#7f1d1d') + row(5, 0, 1, 0, function (a, b, i) { return '<g data-tang="' + (5 - i) + (i === 1 ? ',meo' : '') + '">' + box(84, 34 + i * 44, 232, 44, '#fef9c3', '#a16207', 0) + box(112, 41 + i * 44, 40, 30, '#bae6fd', '#0369a1', 2) + (i === 1 ? g(200, 64 + i * 44, 0.62, CAT) : box(180, 41 + i * 44, 40, 30, '#bae6fd', '#0369a1', 2)) + box(248, 41 + i * 44, 40, 30, '#bae6fd', '#0369a1', 2) + '</g>'; }) + ln(20, 256, 380, 256, '#64748b', 6) + arr(48, 246, 48, 60, '#dc2626'),
    'Ngôi nhà có năm tầng. Mũi tên chỉ đếm từ dưới lên. Con mèo ở ngay dưới tầng trên cùng.', 'A house with five floors. An arrow shows counting from the bottom up. The cat is just below the top floor.');
  FIG.swap = fig(170, '<g data-hang="binh,sach,gau">' + bottle(76, 82, 1) + book(200, 90, 0.98) + bear(322, 98, 1.05) + '</g>' + ln(14, 132, 386, 132, '#92400e', 8) + path('M76 26 Q138 -8 200 40 M190 26 L201 42 L183 42 M88 14 L74 27 L93 30', 'none', '#dc2626', 5),
    'Trên kệ, từ trái sang phải: bình nước, quyển truyện, gấu bông. Mũi tên đỏ chỉ bình nước và quyển truyện đổi chỗ cho nhau.', 'On a shelf, left to right: a bottle, a book, a teddy. Red arrows show the bottle and the book swapping places.');
  FIG.between = fig(150, ln(8, 128, 392, 128, '#64748b', 5) + '<g data-hang="tim,do,xanh,vang,trang,cam">' + [['#a855f7'], ['#ef4444'], ['#3b82f6'], ['#facc15'], ['#fff'], ['#f97316']].map(function (c, i) { return kid(40 + i * 64, 72, 1.2, c[0]); }).join('') + '</g>',
    'Sáu bạn đứng thành hàng, từ trái sang phải: áo tím, áo đỏ, áo xanh, áo vàng, áo trắng, áo cam.', 'Six children in a row, left to right: purple, red, blue, yellow, white and orange shirts.');
  FIG.race = fig(178, box(3, 40, 394, 118, '#fecaca', '#991b1b', 0) + ln(5, 100, 395, 100, '#fff', 3) + '<g data-dich="phai">' + [0, 1, 2, 3, 4, 5].map(function (i) { return box(372, 42 + i * 19, 12, 19, i % 2 ? '#fff' : INK, INK, 0, ' stroke-width="0"'); }).join('') + '</g>' + runner(306, 76, 0.92, '#facc15', 'vang') + runner(142, 76, 0.92, '#ef4444', 'do') + runner(60, 122, 0.92, '#4ade80', 'xanh') + arr(100, 136, 214, 136, '#166534'),
    'Ba bạn chạy sang phải về đích. Bạn áo vàng gần đích nhất, rồi đến bạn áo đỏ, sau cùng là bạn áo xanh. Mũi tên chỉ bạn áo xanh chạy vượt lên trước bạn áo đỏ, vẫn ở sau bạn áo vàng.', 'Three children run right to the finish. The one in yellow is nearest, then red, then green. An arrow shows green passing red but still behind yellow.');
  FIG.butter = fig(190, block(140, 64, 110, 110, 110, YEL) + ln(195, 64, 195, 174, '#dc2626', 5, ' stroke-dasharray="9 7"') + ln(195, 64, 244, 31, '#dc2626', 5, ' stroke-dasharray="9 7"') + path('M42 26 h52 v18 h-52 Z', '#78350f', INK) + path('M94 24 H168 Q160 46 94 46 Z', '#e2e8f0', INK),
    'Miếng bơ có các mặt đều là hình vuông. Nét đứt đỏ chia miếng bơ làm hai nửa bằng nhau, từ trên xuống dưới. Bên cạnh có con dao.', 'A block of butter whose faces are all squares. A red dashed line splits it into two equal halves, top to bottom. A knife is beside it.');
  FIG.slabs = fig(216, '<g data-tam="4">' + [3, 2, 1, 0].map(function (i) { return block(126, 48 + i * 27, 108, 27, 108, i % 2 ? YEL : RED); }).join('') + '</g>' + both(126, 172, 234, 172) + both(106, 48, 106, 156) + both(244, 160, 292, 128) + tx(82, 115, 4, 38) + tx(290, 172, 4, 38) + tx(180, 210, 4, 38),
    'Bốn tấm gỗ vuông chồng khít lên nhau. Ba mũi tên đo chiều ngang, chiều sâu và chiều cao của chồng gỗ đều ghi số 4.', 'Four square wooden boards stacked exactly on top of each other. Arrows across, back and up the stack all say 4.');
  FIG.solid = fig(190, [[1, 1, 0], [1, 1, 1], [1, 0, 0], [1, 0, 1], [0, 1, 0], [0, 1, 1], [0, 0, 0], [0, 0, 1]].map(function (p) { return cube(128 + p[2] * 60 + p[0] * 27, 54 + p[1] * 60 - p[0] * 18, 60, p[0] === 0 && p[1] === 0 && p[2] === 1 ? RED : BLUE); }).join(''),
    'Một khối to xếp kín bằng các khối nhỏ: hai khối ngang, hai khối cao, hai khối sâu. Khối ở trên, bên phải, phía trước màu đỏ.', 'A big solid block built from small cubes: two across, two high and two deep. The top front right cube is red.');
  FIG.move = fig(226, ln(20, 216, 380, 216, '#92400e', 6) + '<g data-thap="6">' + [5, 4, 3, 2, 1, 0].map(function (i) { return cube(84, 30 + i * 31, 31, BLUE); }).join('') + '</g><g data-thap="4">' + [5, 4, 3, 2].map(function (i) { return cube(270, 30 + i * 31, 31, YEL); }).join('') + '</g>' + path('M142 34 Q206 -4 270 66 M252 60 L271 68 L274 47', 'none', '#dc2626', 6),
    'Tháp xanh cao 6 khối. Tháp vàng cao 4 khối. Mũi tên chỉ chuyển khối từ tháp xanh sang tháp vàng.', 'The blue tower is 6 cubes tall. The yellow tower is 4 cubes tall. An arrow shows cubes moving from the blue tower to the yellow one.');
  FIG.birds = fig(216, path('M20 116 H380', 'none', '#78350f', 9) + row(7, 34, 46, 96, function (x, y) { return bird(x + 6, y - 6, 0.68, '#7dd3fc', 'dau'); }) + row(3, 226, 54, 32, function (x, y) { return bird(x, y, 0.68, '#7dd3fc', 'bay') + path('M' + (x - 4) + ' ' + (y - 2) + ' L' + (x - 14) + ' ' + (y - 22) + ' L' + (x + 6) + ' ' + (y - 6), '#38bdf8', INK, 2.5); }) + path('M190 24 L166 56 M184 56 L164 58 L166 38', 'none', '#dc2626', 5) + squirrel(150, 180) + squirrel(250, 180) + ln(20, 206, 380, 206, '#16a34a', 6),
    'Trên cành có 7 con chim đang đậu. 3 con chim nữa đang bay tới. Dưới đất có 2 con sóc.', '7 birds are sitting on a branch. 3 more birds are flying to it. 2 squirrels are on the ground.');
  FIG.story = fig(228, box(10, 34, 118, 92, '#fff', INK, 8) + row(8, 0, 1, 0, function (a, b, i) { return i < 5 ? ballAt(28 + (i % 4) * 27, 62 + (i > 3 ? 34 : 0), 'a') : gone(28 + (i % 4) * 27, 96); }) + arr(132, 80, 158, 80, '#dc2626') + row(3, 176, 1, 0, function (a, b, i) { return ballAt(174, 50 + i * 30, 'ra'); }) + ln(200, 14, 200, 170, '#cbd5e1', 3) + box(216, 34, 118, 92, '#fff', INK, 8) + row(8, 0, 1, 0, function (a, b, i) { return ballAt(234 + (i % 4) * 27, 62 + (i > 3 ? 34 : 0), 'b'); }) + arr(364, 80, 338, 80, '#dc2626') + row(3, 0, 1, 0, function (a, b, i) { return ballAt(382, 50 + i * 30, 'vao'); }) + tx(70, 172, 'A', 32) + tx(276, 172, 'B', 32) + box(136, 180, 128, 44, '#fef9c3', '#a16207', 8) + tx(200, 214, '8 – 3', 34),
    'Thẻ phép tính ghi 8 trừ 3. Tranh A: khay có 8 chỗ, 3 quả bóng được lấy ra, để lại 3 chỗ trống. Tranh B: khay có 8 quả bóng, 3 quả nữa được bỏ thêm vào.', 'A card says 8 take away 3. Picture A: a tray with 8 places; 3 balls come out and leave 3 gaps. Picture B: a tray holds 8 balls and 3 more go in.');
  FIG.basket = fig(184, row(3, 140, 60, 84, function (x, y) { return orange(x, y, 'moi') + arr(x, 20, x, 50, '#dc2626'); }) + path('M56 96 H344 L316 172 H84 Z', '#d6a36a', '#92400e') + box(154, 112, 92, 50, '#fff', '#92400e', 6) + tx(200, 151, 9, 42),
    'Giỏ cam ghi số 9: đó là số cam lúc này. Mũi tên chỉ 3 quả vừa được thả thêm vào giỏ.', 'The basket label says 9: that is how many oranges there are now. Arrows show 3 oranges that have just been added.');
  FIG.sack = fig(156, sack(110, 88, 1.15) + row(4, 226, 42, 0, function (x, y, i) { return marble(x, i % 2 ? 122 : 108, ['#f87171', '#60a5fa', '#4ade80', '#facc15'][i]); }) + ln(14, 142, 386, 142, '#92400e', 6),
    'Bên trái là túi bi buộc kín, có dấu hỏi. Bên phải có 4 viên bi ở ngoài túi.', 'On the left is a marble bag tied shut, with a question mark. On the right are 4 marbles outside the bag.');

  var ALL = [
    q('m1-sh-name-tt7', 'explain', 'm1-shapes', 1, 'Nối 1, 2, 3 rồi quay về 1. Con được hình gì?', 'Join 1, 2, 3 and go back to 1. What shape do you get?', [
      o('Hình tam giác', 'Triangle', 'Đúng rồi! Nối ba chấm thì có ba cạnh.', 'Right! Joining three dots makes three sides.', pic(path('M80 20 L136 102 H24 Z', '#fdba74', '#9a3412'), 'Hình tam giác.', 'A triangle.')),
      o('Hình chữ nhật', 'Rectangle', 'Con dò ngón tay theo số. Có đi qua chấm xám không?', 'Follow the numbers with a finger. Do you pass the grey dot?', pic(box(18, 32, 124, 58, '#c4b5fd', '#5b21b6', 0), 'Hình chữ nhật.', 'A rectangle.')) // lỗi: thấy bốn chấm bốn góc là nghĩ hình chữ nhật
    ], 'Chấm xám không có số nên không nối vào.', 'The grey dot has no number, so it is left out.', FIG.dots),
    q('m1-sh-name-tt8', 'explain', 'm1-shapes', 1, 'Bánh đặt nghiêng này cắt bằng khuôn nào?', 'This biscuit is tilted. Which cutter made it?', [
      o('Khuôn B', 'Cutter B', 'Đúng rồi! Bánh có hai cạnh dài, hai cạnh ngắn.', 'Right! It has two long sides and two short sides.', letter('B')),
      o('Khuôn A', 'Cutter A', 'Khuôn này bốn cạnh bằng nhau. Các cạnh bánh có bằng nhau không?', 'All sides of this cutter are equal. Are the biscuit’s sides equal?', letter('A')) // lỗi: chỉ đếm bốn cạnh, không so dài ngắn
    ], 'Đặt nghiêng thì vẫn là hình chữ nhật.', 'Tilted or not, it is still a rectangle.', FIG.cutter),
    q('m1-sh-change-tt7', 'explain', 'm1-shapes', 0, 'Kéo dây chun từ A sang B. Linh nói: “Hết là tam giác.” Đúng không?', 'The band moves from A to B. Linh says, “B is not a triangle.” Is that right?', [
      o('Sai, vẫn ba cạnh', 'No, still three sides', 'Đúng rồi! Nhọn và nghiêng vẫn là tam giác.', 'Right! Pointed and leaning is still a triangle.', pic(path('M22 100 H72 L138 20 Z', 'none', '#dc2626', 8), 'Hình ba cạnh, nhọn và nghiêng.', 'A pointed, leaning shape with three sides.')),
      o('Đúng, nhọn quá rồi', 'Yes, too pointed', 'Con đếm số cạnh của hình B xem.', 'Count the sides of shape B.', pic(path('M72 100 L138 20', 'none', '#dc2626', 8), 'Một góc rất nhọn.', 'A very sharp point.')) // lỗi: chỉ nhận tam giác cân đối, đáy nằm ngang
    ], 'Hình khép kín có ba cạnh thẳng là hình tam giác.', 'A closed shape with three straight sides is a triangle.', FIG.band),
    q('m1-sh-change-tt8', 'explain', 'm1-shapes', 0, 'Bỏ hai que đỏ, đẩy khung khép lại. Con được hình gì?', 'Take away the two red sticks and close the frame. What shape is it?', [
      o('Hình vuông', 'Square', 'Đúng rồi! Mỗi cạnh còn đúng một que.', 'Right! Each side has just one stick now.', pic(box(42, 22, 76, 76, '#93c5fd', '#1e3a8a', 0), 'Hình vuông.', 'A square.')),
      o('Hình chữ nhật', 'Rectangle', 'Trước đó thì phải. Bây giờ mỗi cạnh còn mấy que?', 'It was before. How many sticks are on each side now?', pic(box(18, 32, 124, 58, '#c4b5fd', '#5b21b6', 0), 'Hình chữ nhật.', 'A rectangle.')) // lỗi: giữ tên hình lúc đầu
    ], 'Bốn cạnh dài bằng nhau thì thành hình vuông.', 'Four equal sides make a square.', FIG.squeeze),
    q('m1-ps-grid-tt7', 'explain', 'm1-position', 1, 'Tầng 1 ở dưới cùng. Con mèo ở tầng mấy?', 'Floor 1 is at the bottom. Which floor is the cat on?', [
      o('Tầng 4', 'Floor 4', 'Đúng rồi! Đếm từ dưới lên: 1, 2, 3, 4.', 'Right! From the bottom up: 1, 2, 3, 4.', floorPic(4)),
      o('Tầng 2', 'Floor 2', 'Con đang đếm từ trên xuống. Tầng 1 ở đâu?', 'That is counting from the top. Where is floor 1?', floorPic(2)) // lỗi: đếm từ trên xuống
    ], 'Trước khi đếm, con tìm chỗ bắt đầu.', 'Before you count, find where to start.', FIG.floors),
    q('m1-ps-grid-tt8', 'explain', 'm1-position', 0, 'Bình nước và quyển truyện đổi chỗ. Lúc này vật nào ở giữa?', 'The bottle and the book swap places. What is in the middle now?', [
      o('Bình nước', 'The bottle', 'Đúng rồi! Bình nước sang chỗ của quyển truyện.', 'Right! The bottle goes to the book’s place.', pic(bottle(80, 66, 0.95), 'Bình nước.', 'The bottle.')),
      o('Quyển truyện', 'The book', 'Lúc đầu thì phải. Sau khi đổi, nó sang chỗ nào?', 'It was at first. Where does it go after the swap?', pic(book(80, 60, 1), 'Quyển truyện.', 'The book.')) // lỗi: nhìn tranh lúc chưa đổi
    ], 'Hai vật đổi chỗ, vật thứ ba đứng yên.', 'Two things swap. The third one stays put.', FIG.swap),
    q('m1-ps-order-tt7', 'explain', 'm1-position', 0, 'Có mấy bạn đứng giữa bạn áo đỏ và bạn áo cam?', 'How many children are between the red shirt and the orange shirt?', [
      o('3 bạn', '3 children', 'Đúng rồi! Áo xanh, áo vàng, áo trắng.', 'Right! Blue, yellow and white.', num(3)),
      o('5 bạn', '5 children', 'Con đếm cả hai bạn ở hai đầu rồi. Bạn nào ở giữa thôi?', 'That counts both end children too. Who is only in between?', num(5)) // lỗi: đếm cả hai bạn ở hai đầu
    ], 'Ở giữa thì không tính hai bạn ở hai đầu.', 'Between means the two end children do not count.', FIG.between),
    q('m1-ps-order-tt8', 'explain', 'm1-position', 1, 'Bạn áo xanh vừa vượt bạn áo đỏ. Lúc này ai dẫn đầu?', 'Green shirt has just passed red shirt. Who is first now?', [
      o('Bạn áo vàng', 'Yellow shirt', 'Đúng rồi! Áo xanh mới lên thứ hai.', 'Right! Green is only second.', pic(shirt('#facc15', '#a16207'), 'Áo vàng.', 'A yellow shirt.')),
      o('Bạn áo xanh', 'Green shirt', 'Bạn ấy vượt áo đỏ. Phía trước còn ai nữa không?', 'They passed red. Is anyone else still ahead?', pic(shirt('#4ade80', '#166534'), 'Áo xanh.', 'A green shirt.')) // lỗi: nghĩ vượt một bạn là lên đầu
    ], 'Vượt một bạn thì chỉ lên thêm một chỗ.', 'Passing one runner moves you up just one place.', FIG.race),
    q('m1-so-identify-tt7', 'explain', 'm1-solids', 0, 'Miếng bơ là khối lập phương. Cắt theo nét đỏ, mỗi nửa là khối gì?', 'This butter is a cube. Cut along the red line. What is each half?', [
      o('Khối hộp chữ nhật', 'Cuboid', 'Đúng rồi! Mỗi nửa mỏng đi, mặt trước không còn vuông.', 'Right! Each half is thinner. Its front is no longer square.', pic(block(52, 34, 32, 72, 72, YEL), 'Khối hộp chữ nhật.', 'A cuboid.')),
      o('Khối lập phương', 'Cube', 'Con nhìn mặt trước của một nửa. Nó còn vuông không?', 'Look at the front of one half. Is it still square?', pic(block(38, 44, 60, 60, 60, BLUE), 'Khối lập phương.', 'A cube.')) // lỗi: nghĩ cắt nhỏ thì vẫn là khối cũ
    ], 'Khối lập phương phải có mọi mặt đều vuông.', 'Every face of a cube must be a square.', FIG.butter),
    q('m1-so-identify-tt8', 'explain', 'm1-solids', 1, 'Chồng 4 tấm gỗ vuông. Ngang, sâu, cao đều là 4. Thành khối gì?', 'Stack 4 square boards. Across, back and up are all 4. What solid is it?', [
      o('Khối lập phương', 'Cube', 'Đúng rồi! Ba chiều bằng nhau nên mặt nào cũng vuông.', 'Right! All three ways are equal, so every face is square.', pic(block(38, 44, 60, 60, 60, BLUE), 'Khối lập phương.', 'A cube.')),
      o('Khối hộp chữ nhật', 'Cuboid', 'Một tấm thì dẹt. Cả chồng thì cao bằng mấy?', 'One board is flat. How tall is the whole stack?', pic(block(24, 62, 88, 26, 60, YEL), 'Khối hộp chữ nhật dẹt.', 'A flat cuboid.')) // lỗi: nhìn một tấm mà không nhìn cả chồng
    ], 'Con nhìn cả chồng, đừng nhìn riêng một tấm.', 'Look at the whole stack, not one board.', FIG.slabs),
    q('m1-so-count-tt7', 'compute', 'm1-solids', 1, 'Khối to này xếp kín bên trong. Lấy khối đỏ ra, còn mấy khối?', 'This big block is full inside. Take out the red cube. How many are left?', [
      o('7 khối', '7 cubes', 'Đúng rồi! Có 8 khối, bớt 1 khối.', 'Right! There were 8 cubes, minus 1.', num(7)),
      o('6 khối', '6 cubes', 'Có một khối nấp phía sau. Con đếm nó chưa?', 'One cube hides at the back. Did you count it?', num(6)) // lỗi: quên khối bị che khuất
    ], 'Mỗi tầng có 4 khối, cả khối nấp phía sau.', 'Each layer has 4 cubes, with one hiding at the back.', FIG.solid),
    q('m1-so-count-tt8', 'compute', 'm1-solids', 0, 'Chuyển mấy khối từ tháp xanh sang tháp vàng để cao bằng nhau?', 'How many cubes must move from blue to yellow to make both the same height?', [
      o('1 khối', '1 cube', 'Đúng rồi! Mỗi tháp thành 5 khối.', 'Right! Each tower becomes 5 cubes.', num(1)),
      o('2 khối', '2 cubes', 'Con thử chuyển xem. Tháp xanh còn mấy, tháp vàng thành mấy?', 'Try it. How tall is blue now, and how tall is yellow?', num(2)) // lỗi: lấy số khối hơn để chuyển hết sang
    ], 'Chuyển 1 khối: bên này bớt 1, bên kia thêm 1.', 'Move 1 cube: one side loses 1 and the other gains 1.', FIG.move),
    q('m1-wp-choose-tt7', 'explain', 'm1-word-problems', 1, 'Lát nữa trên cành có tất cả mấy con chim? Con chọn phép tính nào?', 'How many birds will be on the branch soon? Which sum do you choose?', [
      o('7 cộng 3', '7 plus 3', 'Đúng rồi! 7 con đang đậu, 3 con bay tới.', 'Right! 7 are sitting and 3 are coming.', sum(7, '+', 3, '7 cộng 3', '7 plus 3')),
      o('7 cộng 2', '7 plus 2', 'Số 2 là số con gì? Bài hỏi con gì?', 'What does the 2 count? What does the question ask about?', sum(7, '+', 2, '7 cộng 2', '7 plus 2')) // lỗi: lấy cả số sóc vào phép tính
    ], 'Trong tranh có số không cần dùng tới.', 'Some numbers in a picture are not needed.', FIG.birds),
    q('m1-wp-choose-tt8', 'explain', 'm1-word-problems', 0, 'Phép tính 8 trừ 3 kể chuyện ở tranh nào?', 'Which picture tells the story of 8 take away 3?', [
      o('Tranh A', 'Picture A', 'Đúng rồi! Có 8 quả, lấy ra 3 quả.', 'Right! There were 8 balls and 3 came out.', letter('A')),
      o('Tranh B', 'Picture B', 'Tranh này cũng có 8 và 3. Mũi tên đi vào hay đi ra?', 'This one has 8 and 3 too. Does the arrow go in or out?', letter('B')) // lỗi: chỉ tìm hai số 8 và 3
    ], 'Lấy ra thì trừ, bỏ thêm vào thì cộng.', 'Taking out is minus. Putting in is plus.', FIG.story),
    q('m1-wp-answer-tt7', 'compute', 'm1-word-problems', 0, 'Vừa thả thêm 3 quả, giỏ có 9 quả. Trước đó giỏ có mấy quả?', '3 oranges were just added, so now there are 9. How many were there before?', [
      o('6 quả', '6 oranges', 'Đúng rồi! 9 bớt đi 3 quả vừa thả.', 'Right! 9 without the 3 just added.', orangePic(6)),
      o('12 quả', '12 oranges', 'Số 9 đã gồm 3 quả mới chưa? Trước đó nhiều hơn hay ít hơn 9?', 'Does the 9 include the 3 new ones? Were there more or fewer before?', orangePic(12)) // lỗi: nghe chữ thêm là cộng
    ], 'Hỏi lúc trước thì con bỏ ra phần mới thêm.', 'To find how many before, take away what was added.', FIG.basket),
    q('m1-wp-answer-tt8', 'explain', 'm1-word-problems', 1, 'Tính cả bi trong túi buộc kín, có tất cả mấy viên bi?', 'Counting the ones in the tied bag, how many marbles are there in all?', [
      o('Chưa biết được', 'We cannot tell', 'Đúng rồi! Phải biết trong túi có mấy viên đã.', 'Right! First we need to know how many are in the bag.', pic(sack(80, 66, 0.86), 'Túi bi có dấu hỏi.', 'The marble bag with a question mark.')),
      o('4 viên bi', 'Just 4 marbles', 'Đó là bi ở ngoài. Còn bi trong túi thì sao?', 'Those are outside. What about the ones in the bag?', pic(row(4, 32, 32, 60, function (x, y) { return marble(x, y, '#60a5fa'); }), '4 viên bi.', '4 marbles.')) // lỗi: thấy số nào thì đáp số ấy
    ], 'Thiếu một số thì chưa trả lời được. Con mở túi ra đếm.', 'With a number missing, we cannot answer yet. Open the bag and count.', FIG.sack)
  ];

  KL.toan1BaiMoi13Drills = [
    { id: 'toan1-bm-hinh-phang-4', title: { vi: 'Toán 1 · Luyện hình phẳng (phần 4)', en: 'Maths 1 · Practise flat shapes (part 4)' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình đổi thế nào', 'When shapes change')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri-4', title: { vi: 'Toán 1 · Luyện vị trí (phần 4)', en: 'Maths 1 · Practise position (part 4)' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau, ở giữa', 'In front, behind, between')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-khoi-4', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp (phần 4)', en: 'Maths 1 · Practise cubes and cuboids (part 4)' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting cubes')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-loi-van-4', title: { vi: 'Toán 1 · Luyện bài toán có lời văn (phần 4)', en: 'Maths 1 · Practise word problems (part 4)' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing the sum'), lv('m1-wp-answer', 'Trả lời đúng câu hỏi', 'Answering the question')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi13Drills };
})(typeof window !== 'undefined' ? window : globalThis);
