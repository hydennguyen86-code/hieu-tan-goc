/* Toán 1, luyện thêm cho bốn bài (hình phẳng; vị trí; khối lập phương, khối hộp chữ nhật; bài toán có lời văn): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-shapes, m1-position, m1-solids, m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-7.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function num(n) { return pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Tấm thẻ ghi số ' + n + '.', 'A card with the number ' + n + '.'); }
  function sum(a, d, b, vi, en) { return pic(box(8, 28, 144, 64, '#fff', INK, 8) + tx(80, 74, a + ' ' + d + ' ' + b, 40), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }
  function letter(c) { return pic(box(30, 24, 100, 72, 'none', '#475569', 10, ' stroke-dasharray="7 6"') + tx(80, 78, c, 50), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  function poly(P, c, e) { return '<path data-dinh="' + P.map(function (p) { return p.join(','); }).join(' ') + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + ' Z" fill="' + c + '" stroke="' + e + '" stroke-width="3" stroke-linejoin="round"/>'; }
  /** Que gỗ tròn đầu từ (x1, y1) tới (x2, y2). */
  function twig(x1, y1, x2, y2) { return '<g class="obj-que">' + ln(x1, y1, x2, y2, '#92400e', 12) + ln(x1, y1, x2, y2, '#fbbf24', 7) + '</g>'; }

  /* ---------- đồ vật, vẽ quanh gốc, vừa ô 84×66 ---------- */
  var STAR = path('M0 -28 L8 -9 L28 -8 L12 5 L18 25 L0 13 L-18 25 L-12 5 L-28 -8 L-8 -9 Z', '#fde047', '#a16207');
  var CUP = path('M20 -12 Q38 -12 34 4 Q30 16 17 13', 'none', '#1d4ed8', 5) + path('M-22 -22 H22 L17 24 H-17 Z', '#93c5fd', '#1d4ed8');
  var CAR = path('M-34 14 V-2 H-20 L-10 -18 H12 L22 -2 H34 V14 Z', '#f87171', '#7f1d1d') + dot(-17, 15, 8, '#334155') + dot(17, 15, 8, '#334155');
  var BALL = dot(0, 0, 25, '#a7f3d0', '#047857') + path('M-25 0 Q0 -13 25 0 M0 -25 Q13 0 0 25', 'none', '#047857', 2.5);
  var LEAF = path('M-26 18 Q-22 -26 26 -22 Q28 22 -26 18 Z', '#4ade80', '#166534') + path('M-26 18 L14 -12', 'none', '#166534', 2.5);
  var HAT = path('M-19 12 Q-19 -22 0 -22 Q19 -22 19 12 Z', '#d8b4fe', '#6b21a8') + '<ellipse cx="0" cy="14" rx="34" ry="8" fill="#d8b4fe" stroke="#6b21a8" stroke-width="2.5"/>';
  function item(c, r, name, inner) { var x = 86 + c * 114, y = 54 + r * 82; return '<g data-do="' + name + '" data-o="' + c + ',' + r + '">' + box(x - 54, y - 38, 108, 76, '#fffbeb', '#92400e', 3) + g(x, y, 1, inner) + '</g>'; }
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function head(x, y, s, shirt, hat) { return g(x, y, s, path('M-17 34 Q-17 13 0 13 Q17 13 17 34 Z', shirt, '#334155') + dot(0, 0, 14, SKIN, EDGE) + path('M-14 -3 Q0 -24 14 -3 Q5 -9 -14 -3 Z', INK, INK, 2) + '<circle cx="-5" cy="2" r="1.8" fill="' + INK + '"/><circle cx="5" cy="2" r="1.8" fill="' + INK + '"/>' + path('M-4 7 Q0 10 4 7', 'none', EDGE, 2) + (hat ? '<g class="obj-mu">' + path('M-14 -6 Q-14 -25 0 -25 Q14 -25 14 -6 Z', '#dc2626', '#7f1d1d') + ln(-20, -6, 20, -6, '#7f1d1d', 5) + '</g>' : ''), 'ban'); }
  function win(x, y, c, flower) { return box(x, y, 78, 64, '#e0f2fe', '#1e3a8a', 3) + (c ? tx(x + 39, y + 46, c, 38) : '') + (flower ? '<g class="obj-hoa">' + row(3, x + 18, 21, y + 24, function (a, b) { return ln(a, b + 18, a, b, '#16a34a', 3) + dot(a, b, 8, '#f472b6', '#9d174d') + dot(a, b, 3, '#fde047', '#a16207'); }) + box(x + 6, y + 42, 66, 20, '#d97706', '#78350f', 3) + '</g>' : ''); }

  /* ---------- khối ---------- */
  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  /** Một khối: mặt trước w×h có góc trên trái (x, y), sâu z. */
  function block(x, y, w, h, z, c, cls) {
    var a = z * 0.45, b = z * 0.3;
    return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + '</g>';
  }
  function cube(x, y, u, c, cls) { return block(x, y, u, u, u, c, cls || 'khoi'); }
  /** Bậc thang: cột i cao i + 1 khối, vẽ từ trái sang phải, dưới lên trên. */
  function stairs(x, y, u, n, c) { var s = '', i, j; for (i = 0; i < n; i++) for (j = 0; j < i + 1; j++) s += cube(x + i * u, y - (j + 1) * u, u, c); return s; }

  function star(x, y, s, cls) { return g(x, y, s, STAR, cls || 'sao'); }
  function hat(x, y, c, e, cls) { return g(x, y, 1, path('M-20 6 Q-20 -20 0 -20 Q20 -20 20 6 Z', c, e) + ln(-20, 6, 31, 6, e, 6), cls); }
  function scarf(x, y) { return g(x, y, 1, path('M-12 -20 H12 V20 H-12 Z', '#fde047', '#a16207') + ln(-12, -8, 12, -8, '#a16207', 4) + ln(-12, 6, 12, 6, '#a16207', 4) + row(4, -9, 6, 20, function (a, b) { return ln(a, b, a, b + 8, '#a16207', 2.5); }), 'khan'); }

  var FIG = {};
  FIG.sides = fig(190, poly([[42, 138], [70, 24], [92, 24], [124, 138]], '#93c5fd', '#1e3a8a') + poly([[180, 118], [384, 138], [250, 84]], '#fdba74', '#9a3412') + tx(83, 174, 'A', 34) + tx(282, 174, 'B', 34),
    'Hình A xanh, cao, phần trên có một cạnh rất ngắn. Hình B cam, dẹt và dài, nằm nghiêng.', 'Shape A is blue and tall, with a very short side at the top. Shape B is orange, long and flat.');
  FIG.tin = fig(196, box(40, 128, 320, 54, '#fff', '#94a3b8', 4) + path('M130 46 V138 A60 16 0 0 0 250 138 V46', '#86efac', '#166534', 3) + '<ellipse cx="190" cy="46" rx="60" ry="16" fill="#dcfce7" stroke="#166534" stroke-width="3"/>' + path('M124 140 A67 21 0 0 0 256 140', 'none', '#dc2626', 4) + g(268, 134, 1, path('M-8 10 L-2 -4 L42 -56 L54 -46 L10 6 Z', '#fde047', '#a16207') + path('M-8 10 L-2 -4 L10 6 Z', '#fcd9b6', '#a16207', 2)),
    'Một chiếc lon đứng trên tờ giấy. Bút chì đang vẽ quanh đáy lon.', 'A tin stands on a sheet of paper. A pencil is drawing round the bottom of it.');
  FIG.stretch = fig(166, box(40, 28, 110, 110, '#fde047', '#a16207', 0, ' data-hinh="truoc"') + box(150, 28, 130, 110, 'none', '#475569', 0, ' stroke-dasharray="8 6"') + arr(296, 83, 372, 83),
    'Một hình vuông màu vàng. Nét đứt cho thấy hai cạnh trên và dưới được kéo dài sang phải.', 'A yellow square. Dashed lines show its top and bottom sides being pulled out to the right.');
  FIG.twigs = fig(176, twig(146, 34, 254, 34) + twig(260, 40, 260, 136) + twig(254, 142, 146, 142) + twig(140, 136, 140, 40),
    'Mấy que gỗ bằng nhau xếp thành một hình vuông, mỗi cạnh một que.', 'Equal wooden sticks make a square, one stick for each side.');
  FIG.shelf = fig(190, item(0, 0, 'Ô tô', CAR) + item(1, 0, 'Ngôi sao', STAR) + item(2, 0, 'Quả bóng', BALL) + item(0, 1, 'Chiếc lá', LEAF) + item(1, 1, 'Cái cốc', CUP) + item(2, 1, 'Cái mũ', HAT),
    'Kệ có 6 ô. Hàng trên từ trái sang phải: ô tô, ngôi sao, quả bóng. Hàng dưới: chiếc lá, cái cốc, cái mũ.', 'A shelf with 6 boxes. Top row, left to right: car, star, ball. Bottom row: leaf, cup, hat.');
  FIG.house = fig(214, box(44, 44, 312, 160, '#fed7aa', '#9a3412', 2) + path('M30 46 L200 8 L370 46 Z', '#b91c1c', '#7f1d1d') + '<g data-hang="A,hoa,B">' + win(62, 56, 'A') + win(161, 56, '', true) + win(260, 56, 'B') + '</g>' + win(62, 134, '') + win(260, 134, '') + box(174, 134, 52, 70, '#92400e', '#78350f', 2) + dot(216, 170, 3, '#fde047'),
    'Tầng trên có ba cửa sổ. Từ trái sang phải: cửa sổ A, cửa sổ có chậu hoa, cửa sổ B.', 'There are three windows upstairs. Left to right: window A, a window with flowers, window B.');
  FIG.line = fig(214, '<g data-hang="A,An,B,Mai">' + box(16, 40, 76, 118, 'none', '#475569', 10, ' stroke-dasharray="7 6"') + tx(54, 114, 'A', 40, '#475569') + kid(146, 94, 1.25, '#86efac') + box(200, 40, 76, 118, 'none', '#475569', 10, ' stroke-dasharray="7 6"') + tx(238, 114, 'B', 40, '#475569') + kid(330, 94, 1.25, '#fbbf24') + '</g>' + sw(146, 184, 'An', 'An', 28) + sw(330, 184, 'Mai', 'Mai', 28) + arr(170, 22, 260, 22),
    'Mũi tên chỉ sang phải. Từ trái sang phải: chỗ trống A, bạn An, chỗ trống B, bạn Mai.', 'An arrow points right. Left to right: empty space A, An, empty space B, Mai.');
  FIG.queue = fig(200, ln(8, 160, 392, 160, '#64748b', 5) + '<g data-hang="ban,An,ban,ban,cua">' + kid(46, 104, 1.25, '#d9f99d') + kid(128, 104, 1.25, '#86efac') + kid(210, 104, 1.25, '#fed7aa') + kid(284, 104, 1.25, '#e9d5ff') + '</g>' + box(326, 26, 62, 134, '#b45309', '#78350f', 3) + dot(337, 98, 4, '#fde047') + sw(128, 190, 'An', 'An', 28),
    'Cửa lớp ở bên phải. Bốn bạn xếp hàng quay về phía cửa. Từ trái sang phải, An ở vị trí thứ hai.', 'The classroom door is on the right. Four children queue facing it. Counting from the left, An is second.');
  FIG.print = fig(176, box(70, 18, 260, 140, '#fff', '#94a3b8', 4) + '<rect data-in="148,62" x="126" y="57" width="148" height="62" fill="#60a5fa"/>',
    'Tờ giấy có một dấu in màu xanh, hai cạnh dài, hai cạnh ngắn.', 'A sheet of paper with one blue print. It has two long sides and two short sides.');
  FIG.pair = fig(166, ln(8, 148, 392, 148, '#92400e', 5) + cube(90, 56, 90, YEL) + cube(180, 56, 90, YEL),
    'Hai khối lập phương vàng bằng nhau đặt sát nhau trên bàn.', 'Two equal yellow cubes touching each other on a table.');
  FIG.stairs = fig(196, ln(8, 180, 392, 180, '#92400e', 5) + stairs(100, 178, 52, 3, BLUE),
    'Các khối xếp thành bậc thang. Cột thứ nhất cao một khối, cột thứ hai cao hai khối, cột thứ ba cao ba khối.', 'Cubes make some stairs. The first column is one cube high, the second is two and the third is three.');
  FIG.tower = fig(212, ln(8, 196, 392, 196, '#92400e', 5) + '<g data-ben="do">' + [0, 1, 2, 3].map(function (i) { return cube(36, 152 - i * 42, 42, RED); }).join('') + '</g><g data-ben="xanh">' + row(5, 130, 46, 148, function (x, y) { return cube(x, y, 46, BLUE); }) + '</g>',
    'Bên trái là tháp đỏ xếp cao. Bên phải là hàng khối xanh xếp dài.', 'On the left is a tall red tower. On the right is a long row of blue cubes.');
  FIG.stars = fig(184, '<g data-ben="hop">' + box(20, 40, 210, 128, '#e0f2fe', '#0369a1', 12) + [[58, 76], [104, 76], [150, 76], [196, 76], [80, 130], [126, 130], [172, 130]].map(function (p) { return star(p[0], p[1], 0.7); }).join('') + '</g><g data-ben="ban">' + [[272, 54], [272, 100]].map(function (p) { return star(p[0], p[1], 0.7); }).join('') + '</g>' + head(344, 96, 1.7, '#86efac'),
    'Hộp của An còn 7 ngôi sao. Bạn của An cầm 2 ngôi sao.', 'An’s box has 7 stars left. An’s friend has 2 stars.');
  FIG.hooks = fig(186, box(14, 14, 372, 14, '#b45309', '#78350f', 3) + box(14, 100, 372, 14, '#b45309', '#78350f', 3) + row(5, 48, 72, 60, function (x, y) { return ln(x, 28, x, y - 20, '#475569', 3) + hat(x, y, '#f87171', '#7f1d1d', 'mudo'); }) + row(2, 48, 72, 148, function (x, y) { return ln(x, 114, x, y - 20, '#475569', 3) + hat(x, y, '#60a5fa', '#1e3a8a', 'muxanh'); }) + row(4, 196, 48, 144, function (x, y) { return ln(x, 114, x, y - 20, '#475569', 3) + scarf(x, y); }),
    'Trên giá có 5 cái mũ đỏ, 2 cái mũ xanh và 4 cái khăn vàng.', 'On the rack are 5 red caps, 2 blue caps and 4 yellow scarves.');
  FIG.group = fig(196, head(90, 90, 2.4, '#f9a8d4') + path('M150 96 L178 76 L178 104 Z', '#fff', INK, 2.5) + box(176, 28, 208, 104, '#fff', INK, 16) + ln(178, 80, 178, 100, '#fff', 5) + sw(280, 72, 'Mình chơi', 'I am playing', 30) + sw(280, 112, 'với 5 bạn.', 'with 5 friends.', 28),
    'Na nói: “Mình chơi với 5 bạn.”', 'Na says, “I am playing with 5 friends.”');
  FIG.caps = fig(180, row(14, 0, 1, 0, function (a, b, i) { return head(38 + (i % 7) * 54, i < 7 ? 44 : 124, 1.1, ['#fbbf24', '#86efac', '#a5b4fc'][i % 3], [1, 4, 8, 12].indexOf(i) >= 0); }),
    'Hai hàng, mỗi hàng 7 bạn. Trong đó có 4 bạn đội mũ đỏ.', 'Two rows of 7 children. 4 of them are wearing red caps.');

  var CUBOID = pic(block(20, 52, 88, 40, 46, GREY), 'Một khối hộp chữ nhật.', 'A cuboid.'), CUBE = pic(cube(44, 42, 54, GREY), 'Một khối lập phương.', 'A cube.');
  function thing(inner, vi, en) { return pic(g(80, 60, 1.4, inner), vi, en); }

  var ALL = [
    q('m1-sh-name-tt3', 'explain', 'm1-shapes', 1, 'Chỉ một hình là hình tam giác. Đó là hình nào?', 'Only one of these is a triangle. Which one?', [
      o('Hình B', 'Shape B', 'Đúng rồi! Dẹt và dài nhưng vẫn đúng 3 cạnh.', 'Right! It is long and flat, but it still has 3 sides.', letter('B')),
      o('Hình A', 'Shape A', 'Con đếm từng cạnh nhé. Nhớ nhìn cả cạnh nhỏ ở trên cùng.', 'Count every side. Look at the small one at the top too.', letter('A')) // lỗi: nhìn dáng nhọn, bỏ sót cạnh ngắn
    ], 'Hình tam giác có đúng 3 cạnh. Hình A có 4 cạnh.', 'A triangle has exactly 3 sides. Shape A has 4.', FIG.sides),
    q('m1-sh-name-tt4', 'real-world', 'm1-shapes', 0, 'Vẽ quanh đáy cái lon. Trên giấy hiện ra hình gì?', 'Draw round the bottom of the tin. What shape is on the paper?', [
      o('Hình tròn', 'A circle', 'Đúng rồi! Đáy lon cong đều, không có cạnh thẳng.', 'Right! The bottom is curved all the way round.', pic(dot(80, 60, 38, '#fff', INK), 'Một hình tròn.', 'A circle.')),
      o('Hình chữ nhật', 'A rectangle', 'Bút đi quanh đáy lon hay quanh thân lon? Đáy lon có cạnh thẳng không?', 'Is the pencil going round the bottom or the side? Is the bottom straight?', pic(box(26, 34, 108, 52, '#fff', INK), 'Một hình chữ nhật.', 'A rectangle.')) // lỗi: nhìn thân lon từ bên cạnh
    ], 'Bút đi theo đáy lon, mà đáy lon thì tròn.', 'The pencil follows the bottom, and the bottom is round.', FIG.tin),
    q('m1-sh-change-tt3', 'what-if', 'm1-shapes', 1, 'Kéo hình vuông dài ra theo mũi tên. Con được hình gì?', 'Pull the square longer, as the arrow shows. What shape do you get?', [
      o('Hình chữ nhật', 'A rectangle', 'Đúng rồi! Bây giờ có hai cạnh dài, hai cạnh ngắn.', 'Right! Now two sides are long and two are short.', pic(box(20, 36, 120, 52, '#fde047', '#a16207'), 'Một hình chữ nhật màu vàng.', 'A yellow rectangle.')),
      o('Vẫn hình vuông', 'Still a square', 'Bốn cạnh có dài ra như nhau không? Con nhìn nét đứt nhé.', 'Did all four sides grow the same? Look at the dashed lines.', pic(box(44, 24, 72, 72, '#fde047', '#a16207'), 'Một hình vuông màu vàng.', 'A yellow square.')) // lỗi: tưởng kéo dài cũng như phóng to
    ], 'Chỉ hai cạnh dài ra nên bốn cạnh không còn bằng nhau.', 'Only two sides grew, so the four sides are not equal now.', FIG.stretch),
    q('m1-sh-change-tt4', 'compute', 'm1-shapes', 0, 'Đây là hình vuông. Muốn xếp hình tam giác, con cần mấy que?', 'This is a square. How many sticks do you need for a triangle?', [
      o('3 que', '3 sticks', 'Đúng rồi! Mỗi cạnh một que.', 'Right! One stick for each side.', pic(row(3, 50, 30, 24, function (x, y) { return twig(x, y, x, y + 72); }), '3 que gỗ.', '3 wooden sticks.')),
      o('4 que', '4 sticks', 'Con lấy ngón tay vẽ hình tam giác. Có mấy cạnh?', 'Draw a triangle with your finger. How many sides?', pic(row(4, 35, 30, 24, function (x, y) { return twig(x, y, x, y + 72); }), '4 que gỗ.', '4 wooden sticks.')) // lỗi: đếm que của hình vuông trong tranh
    ], 'Hình tam giác có 3 cạnh nên bớt đi một que.', 'A triangle has 3 sides, so you need one stick fewer.', FIG.twigs),

    q('m1-ps-grid-tt3', 'compute', 'm1-position', 1, 'Từ ô tô, sang phải 1 ô rồi xuống 1 ô. Con gặp gì?', 'From the car, go right 1 box, then down 1. What do you find?', [
      o('Cái cốc', 'The cup', 'Đúng rồi! Con đi đủ cả hai bước.', 'Right! You took both steps.', thing(CUP, 'Cái cốc xanh.', 'A blue cup.')),
      o('Ngôi sao', 'The star', 'Con mới sang phải thôi. Còn một bước nữa, đi về phía nào?', 'You have only gone right. Which way is the next step?', thing(STAR, 'Ngôi sao vàng.', 'A yellow star.')) // lỗi: dừng lại sau bước thứ nhất
    ], 'Sang phải gặp ngôi sao, rồi xuống dưới gặp cái cốc.', 'Right takes you to the star, then down to the cup.', FIG.shelf),
    q('m1-ps-grid-tt4', 'real-world', 'm1-position', 0, 'Phòng Na ở ngay bên trái phòng có hoa. Đó là cửa sổ nào?', 'Na’s room is just left of the room with flowers. Which window is it?', [
      o('Cửa sổ A', 'Window A', 'Đúng rồi! Tìm chậu hoa trước rồi nhìn sang trái.', 'Right! Find the flowers first, then look left.', pic(win(41, 28, 'A'), 'Cửa sổ có chữ A.', 'A window with the letter A.')),
      o('Cửa sổ B', 'Window B', 'Con đặt ngón tay lên chậu hoa. Bên trái là phía nào?', 'Put your finger on the flowers. Which way is left?', pic(win(41, 28, 'B'), 'Cửa sổ có chữ B.', 'A window with the letter B.')) // lỗi: lẫn trái với phải
    ], 'Chậu hoa ở giữa. A ở bên trái, B ở bên phải.', 'The flowers are in the middle. A is on the left, B on the right.', FIG.house),
    q('m1-ps-order-tt3', 'what-if', 'm1-position', 1, 'Hàng đi sang phải. Bi đứng sau Mai, trước An. Chỗ nào đúng?', 'The line walks right. Bi goes behind Mai and in front of An. Which space?', [
      o('Chỗ B', 'Space B', 'Đúng rồi! Bi đứng giữa hai bạn.', 'Right! Bi stands between the two.', letter('B')),
      o('Chỗ A', 'Space A', 'Đứng ở đây thì An ở trước hay ở sau Bi?', 'From here, is An in front of Bi or behind?', letter('A')) // lỗi: chỉ nhớ “sau Mai”, quên “trước An”
    ], 'Mai đi đầu, rồi tới Bi, An đi cuối.', 'Mai goes first, then Bi, and An is last.', FIG.line),
    q('m1-ps-order-tt4', 'real-world', 'm1-position', 0, 'Các bạn xếp hàng chờ vào cửa. Trước An có mấy bạn?', 'The children queue for the door. How many are in front of An?', [
      o('2 bạn', '2 children', 'Đúng rồi! Phía trước là phía có cửa.', 'Right! In front means nearer the door.', pic(row(2, 50, 60, 54, function (x, y) { return head(x, y, 1.4, '#cbd5e1'); }), '2 bạn.', '2 children.')),
      o('1 bạn', '1 child', 'Cửa ở phía nào? Con đếm các bạn đứng gần cửa hơn An.', 'Where is the door? Count the children nearer to it than An.', pic(head(80, 54, 1.4, '#cbd5e1'), '1 bạn.', '1 child.')) // lỗi: đếm bạn đứng sau An
    ], 'Hai bạn gần cửa hơn nên ở trước An. Một bạn ở sau.', 'Two are nearer the door, so they are in front. One is behind.', FIG.queue),

    q('m1-so-identify-tt3', 'explain', 'm1-solids', 0, 'Chấm một mặt của khối vào màu rồi in. Khối nào in ra hình này?', 'Dip one face of a solid in paint and print. Which solid makes this shape?', [
      o('Khối hộp chữ nhật', 'A cuboid', 'Đúng rồi! Khối này có mặt dài.', 'Right! This solid has long faces.', CUBOID),
      o('Khối lập phương', 'A cube', 'Các mặt của khối này hình gì? Có in ra hình dài được không?', 'What shape are the faces of this one? Can they print a long shape?', CUBE) // lỗi: không nối mặt của khối với hình phẳng
    ], 'Mặt nào của khối lập phương cũng vuông, không in ra hình dài.', 'Every face of a cube is a square, so it cannot print a long shape.', FIG.print),
    q('m1-so-identify-tt4', 'explain', 'm1-solids', 1, 'An ghép hai khối rồi nói: “Thành khối lập phương to.” Đúng không?', 'An joins two cubes and says, “It is a big cube.” Is that right?', [
      o('Sai, có mặt dài', 'No, it is long now', 'Đúng rồi! Mặt trước bây giờ không vuông nữa.', 'Right! The front is not a square any more.', pic(block(14, 54, 104, 52, 40, YEL), 'Một khối dài màu vàng.', 'A long yellow solid.')),
      o('Đúng, chỉ to hơn', 'Yes, just bigger', 'Con nhìn mặt trước của khối đã ghép. Bốn cạnh có bằng nhau không?', 'Look at the front of the joined solid. Are its four sides equal?', pic(cube(40, 38, 64, YEL), 'Một khối vàng có các mặt vuông.', 'A yellow solid with square faces.')) // lỗi: tưởng ghép khối lập phương luôn ra khối lập phương
    ], 'Hai khối lập phương sát nhau thành một khối hộp chữ nhật.', 'Two cubes side by side make a cuboid.', FIG.pair),
    q('m1-so-count-tt3', 'compute', 'm1-solids', 0, 'Bậc thang này xếp bằng mấy khối?', 'How many cubes make these stairs?', [
      o('6 khối', '6 cubes', 'Đúng rồi! Con đếm đủ khối trong từng cột.', 'Right! You counted every cube in each column.', num(6)),
      o('3 khối', '3 cubes', 'Có 3 cột. Mỗi cột có mấy khối? Con đếm từng cột nhé.', 'There are 3 columns. How many cubes are in each one?', num(3)) // lỗi: đếm số bậc thay vì số khối
    ], 'Ba cột có 1, 2 và 3 khối. 1 cộng 2 cộng 3 bằng 6.', 'The columns have 1, 2 and 3 cubes. 1 add 2 add 3 is 6.', FIG.stairs),
    q('m1-so-count-tt4', 'explain', 'm1-solids', 1, 'Tháp đỏ và hàng xanh. Bên nào xếp bằng nhiều khối hơn?', 'The red tower and the blue row. Which one has more cubes?', [
      o('Hàng xanh', 'Blue row', 'Đúng rồi! Thấp hơn nhưng nhiều khối hơn.', 'Right! It is lower, but it has more cubes.', pic(row(3, 14, 38, 44, function (x, y) { return cube(x, y, 38, BLUE); }), 'Một hàng khối xanh.', 'A row of blue cubes.')),
      o('Tháp đỏ', 'Red tower', 'Cao hơn có chắc là nhiều hơn không? Con đếm cả hai bên nhé.', 'Does taller always mean more? Count both sides.', pic([0, 1, 2].map(function (i) { return cube(60, 80 - i * 30, 30, RED); }).join(''), 'Một tháp khối đỏ.', 'A tower of red cubes.')) // lỗi: thấy cao hơn thì cho là nhiều hơn
    ], 'Tháp đỏ có 4 khối, hàng xanh có 5 khối.', 'The red tower has 4 cubes and the blue row has 5.', FIG.tower),

    q('m1-wp-choose-tt3', 'what-if', 'm1-word-problems', 0, 'An tặng bạn 2 ngôi sao. Lúc đầu An có mấy? Phép tính nào?', 'An gave a friend 2 stars. How many at the start? Which sum?', [
      o('7 cộng 2', '7 add 2', 'Đúng rồi! Gộp sao còn lại với sao đã tặng.', 'Right! Put the stars left and the stars given together.', sum(7, '+', 2, '7 cộng 2', '7 add 2')),
      o('7 trừ 2', '7 take away 2', 'Trước khi tặng, An có nhiều sao hơn hay ít sao hơn bây giờ?', 'Before the gift, did An have more stars or fewer than now?', sum(7, '−', 2, '7 trừ 2', '7 take away 2')) // lỗi: thấy chữ “tặng” là trừ
    ], 'Trong hộp còn 7, bạn cầm 2. Lúc đầu là cả hai phần.', '7 are left in the box and 2 were given. The start is both parts.', FIG.stars),
    q('m1-wp-choose-tt4', 'explain', 'm1-word-problems', 1, 'Có tất cả mấy cái mũ? Con chọn phép tính nào?', 'How many caps are there in all? Which sum do you choose?', [
      o('5 cộng 2', '5 add 2', 'Đúng rồi! Chỉ đếm mũ, không đếm khăn.', 'Right! Count the caps, not the scarves.', sum(5, '+', 2, '5 cộng 2', '5 add 2')),
      o('5 cộng 4', '5 add 4', 'Số 4 trong tranh là số của đồ gì? Bài hỏi đồ gì?', 'What are there 4 of in the picture? What does the question ask about?', sum(5, '+', 4, '5 cộng 4', '5 add 4')) // lỗi: lấy cả số không cần dùng
    ], 'Có 5 mũ đỏ và 2 mũ xanh. Khăn không phải là mũ.', 'There are 5 red caps and 2 blue caps. Scarves are not caps.', FIG.hooks),
    q('m1-wp-answer-tt3', 'explain', 'm1-word-problems', 0, 'Con đọc lời Na nói. Cả nhóm có mấy bạn?', 'Read what Na says. How many children are in the group?', [
      o('6 bạn', '6 children', 'Đúng rồi! Nhớ tính cả Na nữa.', 'Right! Na counts too.', num(6)),
      o('5 bạn', '5 children', 'Na có chơi trong nhóm không? Con tính Na chưa?', 'Is Na in the group? Have you counted Na?', num(5)) // lỗi: quên tính chính người nói
    ], '5 bạn thêm Na nữa. 5 cộng 1 bằng 6.', '5 friends and Na. 5 add 1 is 6.', FIG.group),
    q('m1-wp-answer-tt4', 'real-world', 'm1-word-problems', 1, 'Có 14 bạn sắp ra nắng. Mấy bạn chưa đội mũ?', '14 children are going out in the sun. How many have no cap yet?', [
      o('10 bạn', '10 children', 'Đúng rồi! Con trả lời đúng điều bài hỏi.', 'Right! You answered what was asked.', num(10)),
      o('4 bạn', '4 children', 'Đây là số bạn đã có mũ hay chưa có mũ? Con nghe lại câu hỏi nhé.', 'Is that the number with a cap or without one? Listen again.', num(4)) // lỗi: trả lời số bạn đã đội mũ
    ], '14 bạn, 4 bạn đã đội mũ. 14 trừ 4 bằng 10.', '14 children, 4 with caps. 14 take away 4 is 10.', FIG.caps)
  ];

  KL.toan1BaiMoi7Drills = [
    { id: 'toan1-bm-hinh-phang-2', title: { vi: 'Toán 1 · Luyện hình phẳng (thêm)', en: 'Maths 1 · Practise flat shapes (more)' }, goal: GOAL,
      levels: [lv('m1-sh-name', 'Gọi tên hình', 'Naming shapes'), lv('m1-sh-change', 'Hình đổi thế nào', 'When shapes change')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-vi-tri-2', title: { vi: 'Toán 1 · Luyện vị trí (thêm)', en: 'Maths 1 · Practise position (more)' }, goal: GOAL,
      levels: [lv('m1-ps-grid', 'Trên, dưới, trái, phải', 'Above, below, left, right'), lv('m1-ps-order', 'Trước, sau, ở giữa', 'In front, behind, between')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-khoi-2', title: { vi: 'Toán 1 · Luyện khối lập phương, khối hộp (thêm)', en: 'Maths 1 · Practise cubes and cuboids (more)' }, goal: GOAL,
      levels: [lv('m1-so-identify', 'Nhận ra khối', 'Spotting solids'), lv('m1-so-count', 'Đếm khối', 'Counting cubes')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-loi-van-2', title: { vi: 'Toán 1 · Luyện bài toán có lời văn (thêm)', en: 'Maths 1 · Practise word problems (more)' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing the sum'), lv('m1-wp-answer', 'Trả lời đúng câu hỏi', 'Answering the question')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi7Drills };
})(typeof window !== 'undefined' ? window : globalThis);
