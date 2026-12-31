/* Toán 1, luyện thêm cho bốn bài (hình phẳng; vị trí; khối lập phương, khối hộp chữ nhật; bài toán có lời văn): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt5, -tt6), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, m1-position, m1-solids, m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-11.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function sum(a, d, b, vi, en) { return pic(box(8, 28, 144, 64, '#fff', INK, 8) + tx(80, 74, a + ' ' + d + ' ' + b, 40), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }
  function poly(P, c, e) { return '<path data-dinh="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function twig(x1, y1, x2, y2) { return '<g class="obj-que">' + ln(x1, y1, x2, y2, '#92400e', 12) + ln(x1, y1, x2, y2, '#fbbf24', 7) + '</g>'; }
  var STAR = path('M0 -28 L8 -9 L28 -8 L12 5 L18 25 L0 13 L-18 25 L-12 5 L-28 -8 L-8 -9 Z', '#fde047', '#a16207');
  var CUP = path('M20 -12 Q38 -12 34 4 Q30 16 17 13', 'none', '#1d4ed8', 5) + path('M-22 -22 H22 L17 24 H-17 Z', '#93c5fd', '#1d4ed8');
  var CAR = path('M-34 14 V-2 H-20 L-10 -18 H12 L22 -2 H34 V14 Z', '#f87171', '#7f1d1d') + dot(-17, 15, 8, '#334155') + dot(17, 15, 8, '#334155');
  var BALL = dot(0, 0, 25, '#a7f3d0', '#047857') + path('M-25 0 Q0 -13 25 0 M0 -25 Q13 0 0 25', 'none', '#047857', 2.5);
  var LEAF = path('M-26 18 Q-22 -26 26 -22 Q28 22 -26 18 Z', '#4ade80', '#166534') + path('M-26 18 L14 -12', 'none', '#166534', 2.5);
  var HAT = path('M-19 12 Q-19 -22 0 -22 Q19 -22 19 12 Z', '#d8b4fe', '#6b21a8') + '<ellipse cx="0" cy="14" rx="34" ry="8" fill="#d8b4fe" stroke="#6b21a8" stroke-width="2.5"/>';
  function item(c, r, name, inner) { var x = 86 + c * 114, y = 54 + r * 82; return '<g data-do="' + name + '" data-o="' + c + ',' + r + '">' + box(x - 54, y - 38, 108, 76, '#fffbeb', '#92400e', 3) + g(x, y, 1, inner) + '</g>'; }
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function head(x, y, s, shirt, hat) { return g(x, y, s, path('M-17 34 Q-17 13 0 13 Q17 13 17 34 Z', shirt, '#334155') + dot(0, 0, 14, SKIN, EDGE) + path('M-14 -3 Q0 -24 14 -3 Q5 -9 -14 -3 Z', INK, INK, 2) + '<circle cx="-5" cy="2" r="1.8" fill="' + INK + '"/><circle cx="5" cy="2" r="1.8" fill="' + INK + '"/>' + path('M-4 7 Q0 10 4 7', 'none', EDGE, 2) + (hat ? '<g class="obj-mu">' + path('M-14 -6 Q-14 -25 0 -25 Q14 -25 14 -6 Z', '#dc2626', '#7f1d1d') + ln(-20, -6, 20, -6, '#7f1d1d', 5) + '</g>' : ''), 'ban'); }
  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  function block(x, y, w, h, z, c, cls) {
    var a = z * 0.45, b = z * 0.3;
    return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + '</g>';
  }
  function cube(x, y, u, c, cls) { return block(x, y, u, u, u, c, cls || 'khoi'); }
  function letter(l) { return pic(box(20, 24, 120, 72, '#dbeafe', '#1e3a8a', 12) + tx(80, 78, l, 50), 'Tấm thẻ ghi chữ ' + l + '.', 'A card with the letter ' + l + '.'); }
  /** Hình phẳng: loai là tên để phép thử đếm lại. */
  function flat(loai, inner) { return '<g data-loai="' + loai + '">' + inner + '</g>'; }
  function sq(x, y, a, c, e, deg) { return flat('vuong', '<g transform="translate(' + x + ' ' + y + ') rotate(' + (deg || 0) + ')">' + box(-a / 2, -a / 2, a, a, c, e, 0) + '</g>'); }
  function shapePic(inner, vi, en) { return pic(inner, vi, en); }
  function route(dir) { return pic(path('M80 104 V44', 'none', '#dc2626', 8) + arr(80, 40, dir > 0 ? 134 : 26, 40, '#dc2626'), dir > 0 ? 'Mũi tên đi lên rồi sang phải.' : 'Mũi tên đi lên rồi sang trái.', dir > 0 ? 'An arrow goes up, then right.' : 'An arrow goes up, then left.'); }
  var CAT = path('M-22 -14 L-20 -32 L-8 -22 H8 L20 -32 L22 -14 Q24 14 0 16 Q-24 14 -22 -14 Z', '#fdba74', '#9a3412') + '<circle cx="-8" cy="-7" r="3" fill="#0f172a"/><circle cx="8" cy="-7" r="3" fill="#0f172a"/>' + path('M-3 1 H3 L0 5 Z', '#f472b6', '#9d174d', 1.5) + path('M-6 9 Q-3 11 0 5 Q3 11 6 9', 'none', '#9a3412', 2);
  var FISH = path('M-26 0 Q-6 -22 16 0 Q-6 22 -26 0 Z M14 0 L32 -13 V13 Z', '#7dd3fc', '#0369a1') + '<circle cx="-13" cy="-3" r="2.6" fill="#0f172a"/>';
  var YARN = dot(0, 0, 23, '#c4b5fd', '#5b21b6') + path('M-20 -8 Q0 6 20 -8 M-22 5 Q0 18 22 5 M-8 -21 Q8 0 -6 21', 'none', '#5b21b6', 2.5);
  /** Bạn quay mặt sang trái. */
  function left(x, y, s, c) { return g(x, y, 1, '<g transform="scale(-1 1)">' + kid(0, 0, s, c) + '</g>'); }
  function shirt(c, e) { return g(80, 58, 1.5, path('M-16 -26 L-34 -14 L-26 4 L-18 -2 V28 H18 V-2 L26 4 L34 -14 L16 -26 Q0 -14 -16 -26 Z', c, e)); }
  function carAt(x, y, name, c) { return '<g data-xe="' + name + '">' + g(x, y, 0.92, path('M-34 14 V-2 H-20 L-10 -18 H12 L22 -2 H34 V14 Z', c, INK) + dot(-17, 15, 8, '#334155') + dot(17, 15, 8, '#334155')) + '</g>'; }
  function flower(x, y) { return g(x, y, 1, ln(0, 12, 0, 40, '#16a34a', 4) + [0, 72, 144, 216, 288].map(function (d) { var a = d * Math.PI / 180; return dot(9 * Math.sin(a), -9 * Math.cos(a), 7.5, '#fb923c', '#9a3412'); }).join('') + dot(0, 0, 5.5, '#fde047', '#a16207'), 'hoa'); }
  function fly(x, y) { return g(x, y, 0.72, '<ellipse cx="-14" cy="-8" rx="14" ry="12" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="14" cy="-8" rx="14" ry="12" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="-10" cy="10" rx="10" ry="9" fill="#f9a8d4" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="10" cy="10" rx="10" ry="9" fill="#f9a8d4" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="3.5" ry="16" fill="#0f172a"/>', 'buom'); }
  function chair(x, y) { return g(x, y, 1, path('M-18 34 V-32 M18 34 V6 M-18 6 H18', 'none', '#1d4ed8', 7) + box(-20, 0, 42, 10, '#60a5fa', '#1e3a8a', 3), 'ghe'); }

  var FIG = {};
  FIG.count = fig(178, sq(58, 54, 62, '#93c5fd', '#1e3a8a') + sq(172, 60, 62, '#fde047', '#a16207', 45) + sq(276, 54, 40, '#f9a8d4', '#9d174d') + flat('tron', dot(350, 56, 27, '#86efac', '#166534')) + flat('tamgiac', path('M66 104 L108 162 H26 Z', '#fdba74', '#9a3412')) + flat('chunhat', box(180, 112, 170, 46, '#c4b5fd', '#5b21b6', 0)),
    'Trên bảng có một hình xanh bốn cạnh, một hình vàng đặt nghiêng, một hình hồng nhỏ, một hình tròn, một hình tam giác và một hình dài màu tím.', 'On the board are a blue four-sided shape, a tilted yellow one, a small pink one, a circle, a triangle and a long purple shape.');
  FIG.trays = fig(208, flat('tron', dot(200, 34, 20, '#60a5fa', '#1e3a8a')) + arr(168, 48, 130, 74) + arr(232, 48, 270, 74) + '<g data-khay="A">' + box(18, 82, 172, 80, '#fff', '#64748b', 10) + flat('tron', dot(64, 122, 28, '#f87171', '#7f1d1d')) + flat('tron', dot(142, 122, 22, '#facc15', '#a16207')) + '</g><g data-khay="B">' + box(210, 82, 172, 80, '#fff', '#64748b', 10) + sq(256, 122, 48, '#60a5fa', '#1e3a8a') + sq(334, 122, 36, '#60a5fa', '#1e3a8a') + '</g>' + tx(104, 196, 'A', 32) + tx(296, 196, 'B', 32),
    'Phía trên là một nắp tròn màu xanh. Khay A có nắp tròn đỏ và nắp tròn vàng. Khay B có hai nắp vuông màu xanh.', 'At the top is a round blue lid. Tray A has a red round lid and a yellow round lid. Tray B has two square blue lids.');
  FIG.lift = fig(170, twig(84, 34, 192, 34) + twig(84, 140, 192, 140) + twig(208, 34, 316, 34) + twig(208, 140, 316, 140) + twig(76, 42, 76, 132) + twig(324, 42, 324, 132) + '<g class="obj-bo">' + ln(200, 42, 200, 132, '#7f1d1d', 12) + ln(200, 42, 200, 132, '#f87171', 7) + '</g>',
    'Bảy que bằng nhau xếp thành hai ô vuông cạnh nhau. Que ở giữa màu đỏ.', 'Seven equal sticks make two square boxes side by side. The stick in the middle is red.');
  FIG.fold = fig(176, '<g data-khan="vuong">' + box(130, 18, 140, 140, '#93c5fd', '#1e3a8a', 0) + '</g>' + ln(134, 22, 266, 154, '#fff', 4, ' stroke-dasharray="9 7"') + path('M254 34 Q238 112 158 136 M176 118 L156 137 L182 142', 'none', '#dc2626', 6),
    'Chiếc khăn vuông màu xanh có nếp gấp nét đứt nối hai góc. Mũi tên chỉ gấp nửa này úp lên nửa kia.', 'A square blue cloth has a dashed fold line from corner to corner. An arrow shows one half folding onto the other.');
  FIG.maze = fig(190, item(0, 0, 'Cuộn len', YARN) + item(1, 0, 'Quả bóng', BALL) + item(2, 0, 'Con cá', FISH) + item(0, 1, 'Cái cốc', CUP) + item(1, 1, 'Con mèo', CAT) + item(2, 1, 'Chiếc lá', LEAF),
    'Sáu ô. Hàng trên từ trái sang phải: cuộn len, quả bóng, con cá. Hàng dưới: cái cốc, con mèo, chiếc lá.', 'Six boxes. Top row, left to right: wool, ball, fish. Bottom row: cup, cat, leaf.');
  FIG.walk = fig(124, '<g data-hang="Ngôi sao,Cái cốc,Cái mũ,Ô tô">' + [STAR, CUP, HAT, CAR].map(function (s, i) { return box(12 + i * 94, 20, 94, 84, '#fffbeb', '#92400e', 3) + g(59 + i * 94, 62, 1, s); }).join('') + '</g>',
    'Một hàng bốn ô, từ trái sang phải: ngôi sao, cái cốc, cái mũ, ô tô.', 'A row of four boxes, left to right: star, cup, hat, car.');
  FIG.leave = fig(196, ln(8, 168, 392, 168, '#64748b', 5) + box(14, 30, 62, 138, '#b45309', '#78350f', 3) + dot(66, 104, 4, '#fde047') + '<g data-hang="cua,do,xanh,vang,tim">' + left(122, 112, 1.25, '#ef4444') + left(200, 112, 1.25, '#3b82f6') + left(278, 112, 1.25, '#facc15') + left(352, 112, 1.25, '#a855f7') + '</g>' + arr(320, 24, 220, 24) + path('M200 44 V22 M193 32 L200 22 L207 32', 'none', '#dc2626', 5),
    'Cửa lớp ở bên trái, hàng đi về phía cửa. Từ cửa trở ra: bạn áo đỏ, áo xanh, áo vàng, áo tím. Bạn áo xanh sắp bước ra khỏi hàng.', 'The door is on the left and the line moves towards it. From the door: red shirt, blue shirt, yellow shirt, purple shirt. The child in blue is about to leave.');
  FIG.cars = fig(136, box(0, 58, 400, 62, '#cbd5e1', '#64748b', 0) + '<g>' + [['trang', '#fff'], ['tim', '#c084fc'], ['xanh', '#4ade80'], ['cam', '#fb923c'], ['duong', '#60a5fa']].map(function (t, i) { return carAt(42 + i * 78, 82, t[0], t[1]); }).join('') + '</g>' + arr(150, 26, 250, 26),
    'Năm ô tô chạy sang phải. Từ trái sang phải: xe trắng, xe tím, xe xanh lá, xe cam, xe xanh dương.', 'Five cars drive to the right. Left to right: white, purple, green, orange, blue.');
  FIG.tops = fig(236, sw(38, 46, 'trên', 'top', 26) + sq(136, 40, 56, '#fecaca', '#7f1d1d') + sq(296, 40, 56, '#bfdbfe', '#1e3a8a') + ln(14, 80, 386, 80, '#cbd5e1', 3) + '<g data-hop="A">' + block(108, 108, 56, 84, 56, RED) + '</g><g data-hop="B">' + block(268, 136, 56, 56, 56, BLUE) + '</g>' + tx(136, 226, 'A', 30) + tx(296, 226, 'B', 30),
    'Hai chiếc hộp. Nhìn từ trên xuống, mặt nào cũng vuông. Hộp A đỏ, cao hơn. Hộp B xanh, thấp hơn.', 'Two boxes. From above, both look square. Box A is red and taller. Box B is blue and shorter.');
  FIG.net = fig(188, row(4, 18, 72, 22, function (x, y) { return '<rect data-bia="dai" x="' + x + '" y="' + y + '" width="58" height="140" fill="#5eead4" stroke="#0f766e" stroke-width="3"/>'; }) + [22, 104].map(function (y) { return '<rect data-bia="vuong" x="316" y="' + y + '" width="58" height="58" fill="#5eead4" stroke="#0f766e" stroke-width="3"/>'; }).join(''),
    'Sáu tấm bìa rời: bốn tấm dài bằng nhau và hai tấm vuông nhỏ.', 'Six separate cards: four equal long ones and two small square ones.');
  FIG.two = fig(176, ln(8, 160, 392, 160, '#92400e', 5) + row(3, 128, 58, 82.6, function (x, y) { return cube(x, y, 58, YEL, 'sau'); }) + row(3, 101.9, 58, 100, function (x, y) { return cube(x, y, 58, BLUE, 'truoc'); }),
    'Hàng trước có 3 khối xanh. Sát phía sau là một hàng khối vàng cũng dài như thế, nhìn thấy mặt trên và mặt bên.', 'The front row has 3 blue cubes. Right behind is a yellow row just as long. We see its tops and one side.');
  FIG.model = fig(176, '<g data-ben="mau">' + sw(96, 34, 'mẫu', 'model', 28) + row(4, 18, 38, 122, function (x, y) { return cube(x, y, 38, BLUE); }) + row(2, 56, 38, 84, function (x, y) { return cube(x, y, 38, BLUE); }) + '</g>' + ln(204, 14, 204, 162, '#cbd5e1', 3) + '<g data-ben="khay">' + sw(300, 34, 'khay', 'tray', 28) + box(218, 52, 168, 112, '#fef3c7', '#a16207', 8) + [[230, 76], [282, 76], [334, 76], [256, 124], [308, 124]].map(function (p) { return cube(p[0], p[1], 32, BLUE); }).join('') + '</g>',
    'Hình mẫu có tầng dưới 4 khối, tầng trên 2 khối. Trong khay có 5 khối rời.', 'The model has 4 cubes at the bottom and 2 on top. The tray has 5 loose cubes.');
  FIG.bus = fig(200, ln(8, 180, 392, 180, '#64748b', 5) + box(14, 40, 246, 118, '#fbbf24', '#92400e', 14) + '<g data-ben="xe">' + row(5, 28, 44, 78, function (x, y) { return box(x, y, 40, 40, '#e0f2fe', '#0369a1', 4) + head(x + 20, y + 20, 0.72, '#86efac'); }) + '</g>' + dot(70, 160, 18, '#334155') + dot(204, 160, 18, '#334155') + '<g data-so="8">' + box(100, 14, 74, 42, '#fff', INK, 6) + tx(137, 47, 8, 34) + '</g><g data-ben="cho">' + [292, 328, 364].map(function (x, i) { return left(x, 142, 0.85, ['#f9a8d4', '#a5b4fc', '#86efac'][i]); }).join('') + '</g>' + arr(330, 84, 274, 84),
    'Xe buýt mang số 8. Trên xe có 5 bạn. Có 3 bạn đứng ở ngoài, sắp lên xe.', 'The bus is number 8. There are 5 children on it. 3 children outside are about to get on.');
  FIG.tray = fig(180, box(110, 10, 180, 160, '#cbd5e1', '#475569', 12) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var x = 150 + (i % 3) * 50, y = 42 + Math.floor(i / 3) * 48; return i < 2 ? '<g class="obj-banh">' + dot(x, y, 19, '#d97706', '#78350f') + dot(x, y, 6, '#fde68a', '#78350f') + '</g>' : '<circle class="obj-trong" cx="' + x + '" cy="' + y + '" r="19" fill="#f8fafc" stroke="#475569" stroke-width="2.5" stroke-dasharray="5 4"/>'; }).join(''),
    'Khay có 9 chỗ. 2 chỗ đã có bánh, các chỗ khác còn trống.', 'A tray has 9 spaces. 2 spaces have cakes and the rest are empty.');
  FIG.fly = fig(156, row(10, 30, 37.6, 96, function (x, y) { return flower(x, y); }) + row(4, 30, 37.6, 46, function (x, y) { return fly(x, y); }) + ln(8, 138, 392, 138, '#15803d', 6),
    'Một hàng hoa cam. Phía trên có mấy con bướm tím, mỗi con ở trên một bông.', 'A row of orange flowers. Above are some purple butterflies, each over one flower.');
  FIG.seats = fig(168, box(16, 22, 170, 122, '#7c3aed', '#4c1d95', 8) + row(6, 36, 26, 24, function (x, y) { return ln(x, y, x, y + 118, '#a78bfa', 4); }) + '<g data-ghe="15">' + box(40, 54, 122, 58, '#fff', INK, 8) + sw(101, 94, '15 ghế', '15 seats', 28) + '</g>' + sw(296, 46, 'ghế trống', 'empty', 30) + [236, 298, 360].map(function (x) { return chair(x, 104); }).join(''),
    'Bên trái là rèm tím che các ghế ngồi, trên rèm có biển 15 ghế. Bên phải là những ghế trống.', 'On the left a purple curtain hides the seats. Its sign says 15 seats. On the right are the empty seats.');

  var ALL = [
    q('m1-sh-name-tt5', 'compute', 'm1-shapes', 0, 'Trên bảng có mấy hình vuông?', 'How many squares are on the board?', [
      o('3 hình', '3 squares', 'Đúng rồi! Đặt nghiêng vẫn là hình vuông.', 'Right! A tilted square is still a square.', num(3)),
      o('2 hình', '2 squares', 'Con nghiêng đầu nhìn hình vàng. Bốn cạnh của nó thế nào?', 'Tilt your head at the yellow shape. What are its four sides like?', num(2)) // lỗi: bỏ sót hình vuông đặt nghiêng
    ], 'Hình xanh, hình vàng và hình hồng đều có bốn cạnh bằng nhau.', 'The blue, yellow and pink ones have four equal sides.', FIG.count),
    q('m1-sh-name-tt6', 'explain', 'm1-shapes', 1, 'Con xếp nắp theo hình. Nắp ở trên bỏ vào khay nào?', 'You sort lids by shape. Which tray does the top lid go in?', [
      o('Khay A', 'Tray A', 'Đúng rồi! Nắp này tròn như các nắp ở khay A.', 'Right! It is round, like the lids in tray A.', letter('A')),
      o('Khay B', 'Tray B', 'Hôm nay xếp theo màu hay theo hình? Con sờ viền nắp xem.', 'Are we sorting by colour or shape? Feel round the edge.', letter('B')) // lỗi: xếp theo màu xanh
    ], 'Khay A toàn nắp tròn. Màu gì cũng được.', 'Tray A has only round lids. The colour does not matter.', FIG.trays),
    q('m1-sh-change-tt5', 'what-if', 'm1-shapes', 0, 'Nhấc que đỏ ở giữa ra. Khung còn lại là hình gì?', 'Take away the red stick in the middle. What shape is left?', [
      o('Hình chữ nhật', 'A rectangle', 'Đúng rồi! Khung có hai cạnh dài, hai cạnh ngắn.', 'Right! It has two long sides and two short sides.', pic(twig(30, 34, 130, 34) + twig(30, 86, 130, 86) + twig(24, 40, 24, 80) + twig(136, 40, 136, 80), 'Khung que dài.', 'A long frame of sticks.')),
      o('Hình vuông', 'A square', 'Con đi ngón tay quanh khung. Mỗi cạnh có mấy que?', 'Run a finger round the frame. How many sticks on each side?', pic(twig(56, 32, 104, 32) + twig(56, 88, 104, 88) + twig(50, 38, 50, 82) + twig(110, 38, 110, 82), 'Khung que vuông.', 'A square frame of sticks.')) // lỗi: vẫn nhìn từng ô vuông nhỏ
    ], 'Cạnh trên và dưới có 2 que, cạnh bên có 1 que.', 'The top and bottom have 2 sticks. Each end has 1.', FIG.lift),
    q('m1-sh-change-tt6', 'explain', 'm1-shapes', 1, 'Gấp khăn theo nét đứt. Vy nói: “Khăn vẫn là hình vuông.” Đúng không?', 'Fold the cloth on the dashed line. Vy says, “It is still a square.” Is that right?', [
      o('Sai, thành tam giác', 'No, a triangle', 'Đúng rồi! Khăn gấp xong còn ba cạnh.', 'Right! The folded cloth has three sides.', pic(path('M34 20 V106 H120 Z', '#93c5fd', '#1e3a8a'), 'Một hình ba cạnh.', 'A shape with three sides.')),
      o('Đúng, vẫn hình vuông', 'Yes, still a square', 'Con lấy tờ giấy vuông gấp thử, rồi đếm số cạnh.', 'Fold a square piece of paper like this and count the sides.', pic(box(48, 28, 64, 64, '#93c5fd', '#1e3a8a', 0), 'Một hình vuông nhỏ.', 'A small square.')) // lỗi: nghĩ gấp đôi lúc nào cũng ra hình vuông nhỏ hơn
    ], 'Nếp gấp nối hai góc, mỗi nửa là một hình tam giác.', 'The fold joins two corners. Each half is a triangle.', FIG.fold),
    q('m1-ps-grid-tt5', 'compute', 'm1-position', 1, 'Mèo muốn tới con cá. Mèo đi thế nào?', 'The cat wants to reach the fish. Which way should it go?', [
      o('Lên, rồi sang phải', 'Up, then right', 'Đúng rồi! Lên gặp quả bóng, sang phải gặp cá.', 'Right! Up to the ball, then right to the fish.', route(1)),
      o('Lên, rồi sang trái', 'Up, then left', 'Con đặt ngón tay lên mèo rồi đi thử. Gặp gì?', 'Put a finger on the cat and try it. What do you meet?', route(-1)) // lỗi: lẫn trái với phải
    ], 'Cá ở hàng trên, bên phải quả bóng.', 'The fish is in the top row, to the right of the ball.', FIG.maze),
    q('m1-ps-grid-tt6', 'explain', 'm1-position', 0, 'Nam nói: “Từ ngôi sao, sang phải 2 ô là tới cái mũ.” Đúng không?', 'Nam says, “From the star, go right 2 boxes to reach the hat.” Is that right?', [
      o('Đúng, tới cái mũ', 'Yes, the hat', 'Đúng rồi! Bước một tới cốc, bước hai tới mũ.', 'Right! One step to the cup, two steps to the hat.', pic(g(80, 60, 1.4, HAT), 'Cái mũ.', 'The hat.')),
      o('Sai, tới cái cốc', 'No, it is the cup', 'Con bắt đầu đếm khi đã rời ngôi sao nhé.', 'Start counting only when you leave the star.', pic(g(74, 60, 1.4, CUP), 'Cái cốc.', 'The cup.')) // lỗi: đếm cả ô đang đứng là 1
    ], 'Ô đang đứng không tính là một bước.', 'The box you start in does not count as a step.', FIG.walk),
    q('m1-ps-order-tt5', 'what-if', 'm1-position', 1, 'Bạn áo xanh ra khỏi hàng. Ai đứng ngay trước bạn áo vàng?', 'The child in blue leaves the line. Who is now just in front of the child in yellow?', [
      o('Bạn áo đỏ', 'Red shirt', 'Đúng rồi! Chỗ áo xanh trống, trước áo vàng là áo đỏ.', 'Right! With blue gone, red is just in front of yellow.', pic(shirt('#ef4444', '#7f1d1d'), 'Chiếc áo đỏ.', 'A red shirt.')),
      o('Bạn áo tím', 'Purple shirt', 'Hàng đi về phía cửa. Con chỉ xem phía trước là bên nào.', 'The line moves to the door. Point to the front.', pic(shirt('#a855f7', '#581c87'), 'Chiếc áo tím.', 'A purple shirt.')) // lỗi: lẫn phía trước với phía sau
    ], 'Phía trước là phía gần cửa hơn.', 'The front is the side nearer the door.', FIG.leave),
    q('m1-ps-order-tt6', 'compute', 'm1-position', 0, 'Các xe chạy theo mũi tên. Sau xe cam có mấy xe?', 'The cars follow the arrow. How many cars are behind the orange one?', [
      o('3 xe', '3 cars', 'Đúng rồi! Xe trắng, xe tím và xe xanh lá.', 'Right! White, purple and green.', num(3)),
      o('4 xe', '4 cars', 'Xe cam có đứng sau chính nó không? Con đếm lại nhé.', 'Is the orange car behind itself? Count again.', num(4)) // lỗi: đếm cả xe cam
    ], 'Xe chạy sang phải nên phía sau là bên trái.', 'The cars go right, so behind is on the left.', FIG.cars),
    q('m1-so-identify-tt5', 'explain', 'm1-solids', 1, 'Nhìn từ trên, hai hộp đều vuông. Hộp nào là khối lập phương?', 'From above, both boxes look square. Which one is a cube?', [
      o('Hộp B', 'Box B', 'Đúng rồi! Mặt nào của hộp B cũng vuông.', 'Right! Every face of box B is a square.', letter('B')),
      o('Hộp A', 'Box A', 'Con nhìn mặt trước của hộp A. Các cạnh có dài bằng nhau không?', 'Look at the front of box A. Are its sides all the same length?', letter('A')) // lỗi: thấy một mặt vuông là đủ
    ], 'Khối lập phương có tất cả các mặt đều vuông.', 'All the faces of a cube are squares.', FIG.tops),
    q('m1-so-identify-tt6', 'explain', 'm1-solids', 0, 'Dán 6 tấm bìa thành hộp. Minh nói: “Ra khối lập phương.” Đúng không?', 'Tape the 6 cards into a box. Minh says, “It will be a cube.” Is that right?', [
      o('Sai, hộp chữ nhật', 'No, a cuboid', 'Đúng rồi! Có bốn mặt dài nên hộp dài ra.', 'Right! Four long faces make a long box.', pic(block(20, 52, 88, 40, 46, GREY), 'Một chiếc hộp dài.', 'A long box.')),
      o('Đúng, lập phương', 'Yes, a cube', 'Khối lập phương cần mấy tấm vuông? Con đếm tấm vuông nhé.', 'How many square cards does a cube need? Count the squares here.', pic(cube(44, 42, 54, GREY), 'Một chiếc hộp vuông.', 'A square box.')) // lỗi: cứ đủ 6 mặt là khối lập phương
    ], 'Khối lập phương cần cả 6 tấm đều vuông.', 'A cube needs all 6 cards to be squares.', FIG.net),
    q('m1-so-count-tt5', 'compute', 'm1-solids', 1, 'Hai hàng dài bằng nhau. Có tất cả mấy khối?', 'The two rows are the same length. How many cubes are there altogether?', [
      o('6 khối', '6 cubes', 'Đúng rồi! Hàng trước 3 khối, hàng sau cũng 3 khối.', 'Right! 3 in the front row and 3 in the back row.', num(6)),
      o('3 khối', '3 cubes', 'Phía sau hàng xanh còn gì nữa? Con chỉ vào mặt trên màu vàng.', 'What is behind the blue row? Point to the yellow tops.', num(3)) // lỗi: chỉ đếm khối ở phía trước
    ], '3 cộng 3 bằng 6.', '3 add 3 is 6.', FIG.two),
    q('m1-so-count-tt6', 'explain', 'm1-solids', 0, 'Con muốn xếp giống hình mẫu. Khối trong khay có đủ không?', 'You want to copy the model. Are there enough cubes in the tray?', [
      o('Thiếu 1 khối', '1 too few', 'Đúng rồi! Mẫu có 6 khối, khay chỉ có 5.', 'Right! The model has 6 cubes and the tray has only 5.', pic(box(48, 28, 64, 64, 'none', '#475569', 4, ' stroke-dasharray="8 6"') + tx(80, 76, '?', 44), 'Một chỗ còn trống.', 'One empty space.')),
      o('Vừa đủ', 'Just enough', 'Con đếm từng tầng của mẫu, rồi đếm khối trong khay.', 'Count each layer of the model, then count the tray.', pic(row(5, 14, 26, 56, function (x, y) { return cube(x, y, 22, BLUE); }), 'Năm khối xanh.', 'Five blue cubes.')) // lỗi: ước chừng, không đếm cả hai tầng
    ], '4 khối dưới cộng 2 khối trên là 6 khối.', '4 below and 2 on top make 6 cubes.', FIG.model),
    q('m1-wp-choose-tt5', 'explain', 'm1-word-problems', 0, 'Các bạn ở ngoài lên xe. Trên xe có mấy bạn? Phép tính nào?', 'The children outside get on. How many are on the bus now? Which sum fits?', [
      o('5 cộng 3', '5 add 3', 'Đúng rồi! Số bạn trên xe gộp với số bạn lên thêm.', 'Right! Add the children getting on to those on the bus.', sum(5, '+', 3, '5 cộng 3', '5 add 3')),
      o('8 cộng 3', '8 add 3', 'Số 8 trên nóc xe cho biết điều gì? Đó có phải số bạn không?', 'What does the 8 on the bus tell you? Is it children?', sum(8, '+', 3, '8 cộng 3', '8 add 3')) // lỗi: dùng số hiệu xe làm số bạn
    ], 'Số 8 là tên chuyến xe, bài này không cần dùng.', 'The 8 is the bus number. We do not need it here.', FIG.bus),
    q('m1-wp-choose-tt6', 'explain', 'm1-word-problems', 1, 'Thêm mấy cái bánh nữa thì đầy khay? Con chọn phép tính nào?', 'How many more cakes will fill the tray? Which sum fits?', [
      o('9 trừ 2', '9 take away 2', 'Đúng rồi! Lấy tất cả chỗ bớt đi chỗ đã có bánh.', 'Right! Take the filled spaces from all the spaces.', sum(9, '−', 2, '9 trừ 2', '9 take away 2')),
      o('9 cộng 2', '9 add 2', 'Khay chỉ có 9 chỗ. Bánh thêm có nhiều hơn 9 được không?', 'The tray has only 9 spaces. Could you add more than 9 cakes?', sum(9, '+', 2, '9 cộng 2', '9 add 2')) // lỗi: nghe chữ “thêm” là cộng
    ], '9 trừ 2 bằng 7, đúng bằng số chỗ trống.', '9 take away 2 is 7, the same as the empty spaces.', FIG.tray),
    q('m1-wp-answer-tt5', 'compute', 'm1-word-problems', 1, 'Số bướm ít hơn số hoa mấy con?', 'How many fewer butterflies than flowers are there?', [
      o('6 con', '6 fewer', 'Đúng rồi! Có 6 bông hoa không có bướm ở trên.', 'Right! 6 flowers have no butterfly above them.', num(6)),
      o('4 con', '4 fewer', 'Đó là số bướm. Con đếm những bông không có bướm nhé.', 'That is how many butterflies. Count the flowers without one.', num(4)) // lỗi: trả lời số bướm, không phải phần chênh nhau
    ], '10 bông hoa, 4 con bướm. 10 trừ 4 bằng 6.', '10 flowers and 4 butterflies. 10 take away 4 is 6.', FIG.fly),
    q('m1-wp-answer-tt6', 'compute', 'm1-word-problems', 0, 'Rạp có 15 ghế, mỗi bạn ngồi một ghế. Có mấy bạn đang ngồi?', 'The theatre has 15 seats, one for each child. How many children are sitting down?', [
      o('12 bạn', '12 children', 'Đúng rồi! Bớt các ghế trống là ra số bạn.', 'Right! Take away the empty seats to find the children.', num(12)),
      o('3 bạn', '3 children', 'Đó là ghế có người hay ghế trống? Con đọc lại câu hỏi.', 'Are those seats taken or empty? Listen to the question again.', num(3)) // lỗi: trả lời số ghế trống
    ], '15 ghế, trống 3 ghế. 15 trừ 3 bằng 12.', '15 seats, 3 empty. 15 take away 3 is 12.', FIG.seats)
  ];

  KL.toan1BaiMoi10Drills = [
    { id: 'toan1-bm-hinh-phang-3', title: { vi: 'Toán 1 · Luyện hình phẳng (thêm nữa)', en: 'Maths 1 · Practise flat shapes (even more)' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình đổi thế nào', 'When shapes change')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri-3', title: { vi: 'Toán 1 · Luyện vị trí (thêm nữa)', en: 'Maths 1 · Practise position (even more)' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau, ở giữa', 'In front, behind, between')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-khoi-3', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp (thêm nữa)', en: 'Maths 1 · Practise cubes and cuboids (even more)' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting cubes')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-loi-van-3', title: { vi: 'Toán 1 · Luyện bài toán có lời văn (thêm nữa)', en: 'Maths 1 · Practise word problems (even more)' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing the sum'), lv('m1-wp-answer', 'Trả lời đúng câu hỏi', 'Answering the question')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi10Drills };
})(typeof window !== 'undefined' ? window : globalThis);
