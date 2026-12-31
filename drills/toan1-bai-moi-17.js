/* Toán 1, luyện thêm cho bốn bài (các số đến 10; so sánh; tách, gộp; cộng, trừ đến 10): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt9, -tt10), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-numbers-10, m1-compare, m1-part-whole, m1-add-sub-10.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-22.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  function block(x, y, w, h, z, c, cls) {
    var a = z * 0.45, b = z * 0.3;
    return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' data-khoi="' + w + ',' + h + ',' + z + '">' + path('M' + x + ' ' + y + ' l' + a + ' ' + (-b) + ' h' + w + ' l' + (-a) + ' ' + b + ' Z', c[1], c[3]) + path('M' + (x + w) + ' ' + y + ' l' + a + ' ' + (-b) + ' v' + h + ' l' + (-a) + ' ' + b + ' Z', c[2], c[3]) + box(x, y, w, h, c[0], c[3]) + '</g>';
  }
  function cube(x, y, u, c, cls) { return block(x, y, u, u, u, c, cls || 'khoi'); }
  function orange(x, y) { return dot(x, y, 14, '#fb923c', '#9a3412', ' class="obj-orange"') + path('M' + x + ' ' + (y - 14) + ' q5 -7 10 -4', 'none', '#166534', 3); }
  function marble(x, y) { return dot(x, y, 13, '#34d399', '#065f46', ' class="obj-marble"'); }
  function cake(x, y) { return g(x, y, 1, path('M-13 2 H13 L9 16 H-9 Z', '#93c5fd', '#1e3a8a', 2.5) + path('M-15 2 Q-14 -14 0 -15 Q14 -14 15 2 Z', '#fcd34d', '#92400e', 2.5) + dot(0, -16, 4, '#ef4444', '#7f1d1d'), 'cake'); }
  function plate(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function grid(n, cx, cy, d, draw) { var s = '', i, r = Math.ceil(n / 3); for (i = 0; i < n; i++) s += draw(cx + (i % 3 - 1) * d, cy + (Math.floor(i / 3) - (r - 1) / 2) * d); return s; }
  function card(x, y, s) { return box(x - 32, y - 28, 64, 56, '#fef9c3', '#a16207', 8, ' data-the="' + s + '"') + tx(x, y + 13, s, 38); }
  function paper(x, y) { return g(x, y, 1, path('M-13 2 H13 L9 16 H-9 Z', '#fff', '#64748b', 2.5) + path('M-6 4 L-4 14 M0 4 V14 M6 4 L4 14', 'none', '#94a3b8', 2), 'giay'); }
  function jar(x, y, s) { return g(x, y, 1, box(-26, -56, 52, 14, '#c4b5fd', '#5b21b6', 5) + box(-42, -44, 84, 96, '#a78bfa', '#5b21b6', 16) + box(-28, -20, 56, 50, '#fff', '#5b21b6', 8)) + tx(x, y + 20, s, 38); }
  function bag(x, y) { return g(x, y, 1, path('M-18 -40 Q-50 10 -38 44 H38 Q50 10 18 -40 Z', '#fdba74', '#9a3412', 3) + path('M-24 -40 Q0 -54 24 -40', '#fdba74', '#9a3412', 3) + ln(-20, -30, 20, -30, '#9a3412', 5)) + tx(x, y + 26, '?', 46); }
  function balloon(x, y, hx, hy, c) { return ln(hx, hy, x, y + 22, '#475569', 2.5) + '<ellipse class="obj-bong" cx="' + x + '" cy="' + y + '" rx="19" ry="23" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'; }
  function pips(x, y, n) { var P = n === 5 ? [[-20, -20], [20, -20], [0, 0], [-20, 20], [20, 20]] : [[-20, -20], [0, 0], [20, 20]]; return '<g data-nua="' + n + '">' + box(x - 38, y - 38, 76, 76, '#fff', INK, 8) + P.map(function (p) { return dot(x + p[0], y + p[1], 7, INK, INK, ' class="obj-cham"'); }).join('') + '</g>'; }
  function tally(a, b, y, ca, cb) { var s = '', i; for (i = 0; i < a + b; i++) s += dot(94 + i * 32 + (i < a ? 0 : 20), y, 11, i < a ? ca : cb, INK); return s; }


  var FIG = {};
  FIG.ring = fig(206, '<g data-part="vong">' + dot(130, 103, 66, 'none', '#94a3b8') + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i * Math.PI * 2 / 7 - Math.PI / 2; return dot(130 + 66 * Math.cos(a), 103 + 66 * Math.sin(a), 19, i ? '#4ade80' : '#f87171', i ? '#166534' : '#7f1d1d', ' class="obj-hat"'); }).join('') + '</g>' + card(310, 103, 8),
    'Một vòng hạt gồm 1 hạt đỏ ở trên cùng và các hạt xanh. Bên cạnh là thẻ ghi số 8.', 'A ring of beads: 1 red bead at the top and the rest green. Beside it is a card with the number 8.');
  FIG.onward = fig(140, row(7, 38, 54, 54, function (x, y) { return g(x, y, 1.4, orange(0, 0)); }) + [1, 2, 3, 4].map(function (n) { return tx(38 + (n - 1) * 54, 118, n, 34); }).join(''),
    'Một hàng cam. Bốn quả đầu có ghi số 1, 2, 3, 4. Các quả sau chưa ghi số.', 'A row of oranges. The first four are marked 1, 2, 3, 4. The rest are not marked yet.');
  FIG.track = fig(166, [5, 6, 7, 8, 9, 10].map(function (n, i) { return box(20 + i * 60, 92, 60, 56, '#fff', '#64748b', 4) + tx(50 + i * 60, 132, n, 34); }).join('') + '<g data-cho="7">' + V.rabbit(170, 64, 1.1) + '</g>',
    'Đường ô số từ 5 đến 10. Thỏ đang đứng ở ô số 7.', 'A path of squares from 5 to 10. The rabbit is on square 7.');
  FIG.jars = fig(170, jar(90, 92, '?') + marble(196, 40) + V.arr(178, 48, 146, 62, '#dc2626') + arr(196, 100, 242, 100) + jar(306, 92, '8'),
    'Lọ thứ nhất ghi dấu hỏi, một viên bi đang được bỏ vào. Mũi tên chỉ sang lọ ấy sau khi thêm, ghi số 8.', 'The first jar has a question mark and one marble is going in. An arrow points to the jar afterwards, marked 8.');
  FIG.balloons = fig(196, [[50, '#f87171'], [142, '#4ade80'], [234, '#facc15']].map(function (k) { return balloon(k[0] + 24, 36, k[0] + 15, 138, k[1]); }).join('') + balloon(312, 36, 341, 138, '#60a5fa') + balloon(364, 36, 341, 138, '#c4b5fd') + [50, 142, 234, 326].map(function (x, i) { return V.kid(x, 142, 1.25, ['#bfdbfe', '#fde68a', '#fbcfe8', '#bbf7d0'][i]) + ln(x + 11, 144, x + 15, 138, '#9a3412', 5); }).join(''),
    'Bốn bạn cầm bóng bay. Ba bạn đầu mỗi bạn một quả, bạn thứ tư cầm hai quả.', 'Four children hold balloons. The first three hold one each. The fourth holds two.');
  FIG.swap = fig(188, tx(110, 58, 8, 50) + tx(200, 58, '&gt;', 50) + tx(290, 58, 5, 50) + arr(124, 72, 272, 122, '#dc2626') + arr(276, 72, 128, 122, '#dc2626') + tx(110, 168, 5, 50) + box(176, 128, 48, 48, '#fff', '#64748b', 6) + tx(290, 168, 8, 50),
    'Dòng trên: 8 lớn hơn 5. Hai mũi tên đổi chỗ hai số. Dòng dưới: số 5, ô trống, số 8.', 'Top row: 8 is greater than 5. Two arrows swap the numbers. Bottom row: 5, an empty box, 8.');
  FIG.towers = fig(204, path('M66 134 V188 M160 134 V188', 'none', '#78350f', 8) + box(54, 124, 118, 12, '#d6a36a', '#78350f', 3) + '<g data-thap="xanh">' + row(4, 0, 0, 0, function (x, y, i) { return cube(96, 98 - i * 26, 26, BLUE, 'xanh'); }) + '</g><g data-thap="do">' + row(5, 0, 0, 0, function (x, y, i) { return cube(272, 162 - i * 26, 26, RED, 'do'); }) + '</g>' + ln(8, 190, 392, 190, '#64748b', 5),
    'Tháp khối xanh đứng trên bàn nên đỉnh cao hơn. Tháp khối đỏ đứng dưới đất.', 'A blue tower stands on a table, so its top is higher. A red tower stands on the floor.');
  FIG.between = fig(160, '<g data-nhom="trai">' + grid(6, 70, 80, 38, marble) + '</g>' + bag(200, 86) + '<g data-nhom="phai">' + grid(8, 330, 80, 38, marble) + '</g>',
    'Bên trái có 6 viên bi. Ở giữa là một cái túi ghi dấu hỏi. Bên phải có 8 viên bi.', '6 marbles on the left. A bag with a question mark in the middle. 8 marbles on the right.');
  FIG.domino = fig(120, pips(52, 60, 5) + pips(128, 60, 3) + arr(178, 60, 222, 60, '#dc2626') + pips(272, 60, 3) + pips(348, 60, 5),
    'Quân đô-mi-nô có một nửa 5 chấm, một nửa 3 chấm. Mũi tên chỉ sang quân ấy sau khi xoay ngược lại.', 'A domino with 5 dots on one half and 3 on the other. An arrow points to the same domino turned round.');
  FIG.share = fig(180, row(7, 56, 48, 36, function (x, y) { return g(x, y, 1.3, V.sweet(0, 0)); }) + plate(110, 118, 78, 44) + plate(290, 118, 78, 44),
    'Có 7 cái kẹo và hai cái đĩa trống.', '7 sweets and two empty plates.');
  FIG.hats = fig(150, row(6, 36, 50, 86, function (x, y, i) { return V.kid(x, y, 1.15, ['#f87171', '#4ade80', '#facc15', '#60a5fa', '#c4b5fd', '#fdba74'][i]) + (i === 1 || i === 4 ? V.hat(x, y - 34, 0.95) : ''); }) + card(354, 80, 8),
    'Một hàng các bạn, trong đó có 2 bạn đội mũ. Bên cạnh là thẻ ghi số 8.', 'A row of children. Two of them wear hats. Beside them is a card with the number 8.');
  FIG.coop = fig(190, path('M196 62 L294 12 L392 62 Z', '#f87171', '#7f1d1d', 3) + box(206, 62, 176, 116, '#fef3c7', '#92400e', 2) + '<g data-noi="chuong">' + [[244, 96], [298, 96], [352, 96], [268, 146], [326, 146]].map(function (p) { return V.chick(p[0], p[1], 0.85); }).join('') + '</g><g data-noi="san">' + [[42, 70], [104, 70], [72, 146]].map(function (p) { return V.chick(p[0], p[1], 0.85); }).join('') + '</g>' + arr(198, 112, 144, 112, '#dc2626') + tx(170, 98, 2, 34),
    'Trong chuồng có 5 chú gà con, ngoài sân có 3 chú. Mũi tên ghi số 2 chỉ từ chuồng ra sân.', '5 chicks in the coop and 3 in the yard. An arrow marked 2 points from the coop to the yard.');
  FIG.line = fig(150, ln(20, 92, 384, 92, INK, 4) + row(11, 30, 34, 92, function (x, y, i) { return ln(x, 83, x, 101, INK, 4) + tx(x, 132, i, 26); }) + '<g data-cho="3">' + V.frog(132, 60, 1.3) + '</g>',
    'Tia số từ 0 đến 10. Ếch đang ở số 3.', 'A number line from 0 to 10. The frog is on 3.');
  FIG.turned = fig(190, tally(5, 2, 30, '#f87171', '#60a5fa') + tx(200, 82, '5 + 2 = 7', 40) + ln(60, 98, 340, 98, '#cbd5e1', 3) + tally(2, 5, 122, '#60a5fa', '#f87171') + tx(200, 174, '2 + 5 = ?', 40),
    'Dòng trên: 5 chấm đỏ, 2 chấm xanh, 5 cộng 2 bằng 7. Dòng dưới: 2 chấm xanh, 5 chấm đỏ, 2 cộng 5 bằng mấy.', 'Top: 5 red dots, 2 blue dots, 5 plus 2 equals 7. Bottom: 2 blue dots, 5 red dots, 2 plus 5 equals what?');
  FIG.bus = fig(172, box(12, 26, 246, 104, '#facc15', '#713f12', 14) + dot(66, 132, 18, '#334155', INK) + dot(204, 132, 18, '#334155', INK) + row(6, 34, 40.4, 66, function (x, y) { return box(x - 17, y - 24, 34, 46, '#e0f2fe', '#075985', 5) + '<g class="obj-khach">' + dot(x, y + 4, 12, SKIN, EDGE) + path('M' + (x - 12) + ' ' + (y + 2) + ' q12 -18 24 0 q-8 -6 -24 0 Z', INK, INK, 2) + '</g>'; }) + '<g data-xuong="2" data-len="3">' + box(274, 28, 116, 48, '#fff', '#64748b', 8) + sw(332, 62, 'xuống 2', '2 off', 28) + box(274, 90, 116, 48, '#fff', '#64748b', 8) + sw(332, 124, 'lên 3', '3 on', 28) + '</g>',
    'Trên xe buýt có 6 bạn. Hai bảng nhỏ ghi: xuống 2, lên 3.', '6 children on a bus. Two small signs say: 2 off, 3 on.');
  FIG.eaten = fig(160, plate(126, 80, 104, 62) + [[86, 50], [166, 50], [86, 110], [166, 110]].map(function (p) { return g(p[0], p[1], 1.35, cake(0, 0)); }).join('') + [280, 324, 368].map(function (x) { return g(x, 76, 1.35, paper(0, 0)); }).join(''),
    'Đĩa còn 4 cái bánh. Bên cạnh là 3 vỏ giấy của bánh đã ăn.', '4 cakes left on the plate. Beside it are 3 empty paper cases from the cakes that were eaten.');

  var ALL = [
    q('m1-n10-count-tt9', 'find-error', 'm1-numbers-10', 1, 'Bi đếm vòng hạt này được 8 hạt. Bi đếm đúng chưa?', 'Bi counts 8 beads in this ring. Is Bi right?', [
      o('Sai, có 7 hạt', 'No, it is 7', 'Đúng rồi! Bi đếm hạt đầu tiên hai lần.', 'Right! Bi counted the first bead twice.', V.CROSS),
      o('Đúng, có 8 hạt', 'Yes, it is 8', 'Con bắt đầu từ hạt đỏ, đi hết vòng thì dừng nhé.', 'Start at the red bead. Stop when you have gone all the way round.', V.TICK) // lỗi: đi hết vòng rồi đếm lại hạt đầu
    ], 'Đếm vòng tròn, con nhớ hạt đầu để không đếm lại.', 'In a ring, remember where you started so you do not count it again.', FIG.ring),
    q('m1-n10-count-tt10', 'what-if', 'm1-numbers-10', 0, 'Bo mới đếm tới số 4. Con đếm tiếp xem có mấy quả?', 'Bo has counted up to 4. Count on. How many oranges are there?', [
      o('7 quả', '7 oranges', 'Đúng rồi! Đếm tiếp: 5, 6, 7.', 'Right! Count on: 5, 6, 7.', V.pn(7)),
      o('3 quả', '3 oranges', 'Quả ngay sau số 4 là số mấy? Con đếm tiếp từ đó.', 'What comes just after 4? Go on from there.', V.pn(3)) // lỗi: chỉ đếm phần chưa ghi số
    ], 'Đang ở số 4 thì đếm tiếp, không cần đếm lại từ đầu.', 'From 4 you can count on. No need to start again.', FIG.onward),
    q('m1-n10-apply-tt9', 'find-error', 'm1-numbers-10', 0, 'Thỏ tiến 1 ô, lùi 1 ô. Na bảo thỏ về chỗ cũ. Đúng không?', 'Rabbit goes 1 forward, then 1 back. Na says it is back where it began. Right?', [
      o('Đúng, về số 7', 'Yes, on 7', 'Đúng rồi! Tới số 8 rồi lùi lại.', 'Right! It goes to 8, then back.', V.TICK),
      o('Sai, ở số 8', 'No, on 8', 'Đó là lúc thỏ mới tiến. Còn một bước lùi nữa mà.', 'That is after going forward. There is still 1 step back.', V.CROSS) // lỗi: quên bước lùi
    ], 'Tiến 1 rồi lùi 1 thì về lại chỗ đầu.', '1 forward and 1 back brings you to the start.', FIG.track),
    q('m1-n10-apply-tt10', 'what-if', 'm1-numbers-10', 1, 'Vừa bỏ thêm 1 viên, lọ có 8 viên. Lúc đầu có mấy viên?', '1 more marble goes in and now there are 8. How many were there at first?', [
      o('7 viên', '7 marbles', 'Đúng rồi! Lấy viên mới ra thì còn 7.', 'Right! Take the new one out and 7 are left.', V.pn(7)),
      o('9 viên', '9 marbles', 'Con lấy viên vừa bỏ vào ra. Lọ nhiều lên hay ít đi?', 'Take the new marble out. Are there more or fewer?', V.pn(9)) // lỗi: nghe thêm thì đếm tới
    ], 'Số ngay trước 8 là 7.', 'The number just before 8 is 7.', FIG.jars),
    q('m1-cm-pair-tt9', 'find-error', 'm1-compare', 1, 'Bạn nào cũng có bóng. Vy nói: “Bóng bằng số bạn.” Đúng không?', 'Every child has a balloon. Vy says: “Same number of each.” Is that right?', [
      o('Sai, thừa một bóng', 'No, one too many', 'Đúng rồi! Có bạn cầm tới hai quả.', 'Right! One child is holding two.', V.CROSS),
      o('Đúng, ai cũng có', 'Yes, all have one', 'Con nhìn tay từng bạn. Mỗi bạn cầm mấy quả?', 'Look at each child’s hand. How many are they holding?', V.TICK) // lỗi: ai cũng có thì tưởng là bằng nhau
    ], 'Mỗi bạn đúng một quả thì hai bên mới bằng nhau.', 'They are equal only when each child has just one.', FIG.balloons),
    q('m1-cm-pair-tt10', 'what-if', 'm1-compare', 0, '8 lớn hơn 5. Đổi chỗ hai số thì dấu ở giữa thế nào?', '8 is greater than 5. Swap the numbers. What about the sign?', [
      o('Dấu phải đổi', 'The sign turns', 'Đúng rồi! Lúc này số bé đứng trước.', 'Right! Now the smaller number comes first.', V.pt('5 &lt; 8', 40, '5 bé hơn 8', '5 is less than 8')),
      o('Dấu giữ nguyên', 'It stays the same', 'Con đọc từ trái sang: 5 lớn hơn 8. Nghe có ổn không?', 'Read it: 5 is greater than 8. Does that sound right?', V.pt('5 &gt; 8', 40, '5 lớn hơn 8', '5 is greater than 8')) // lỗi: đổi số mà quên đổi dấu
    ], 'Miệng dấu luôn mở về phía số lớn.', 'The sign always opens towards the bigger number.', FIG.swap),
    q('m1-cm-apply-tt9', 'find-error', 'm1-compare', 0, 'Tháp xanh cao hơn. An nói: “Nó nhiều khối hơn.” An đúng không?', 'The blue tower is higher. An says, “It has more cubes.” Is An right?', [
      o('Sai, nó ít hơn', 'No, it has fewer', 'Đúng rồi! Nó cao vì đứng trên bàn.', 'Right! It is higher because it is on a table.', V.CROSS),
      o('Đúng, nó cao hơn', 'Yes, it’s taller', 'Hai tháp có đứng cùng một chỗ không? Con đếm khối nhé.', 'Do both towers stand on the floor? Count the cubes.', V.TICK) // lỗi: nhìn đỉnh cao mà không đếm
    ], 'Muốn biết bên nào nhiều hơn thì con đếm khối.', 'To see which has more, count the cubes.', FIG.towers),
    q('m1-cm-apply-tt10', 'what-if', 'm1-compare', 1, 'Túi nhiều hơn 6 viên mà ít hơn 8 viên. Túi có mấy viên?', 'The bag has more than 6 marbles but fewer than 8. How many is that?', [
      o('7 viên', '7 marbles', 'Đúng rồi! 7 nằm giữa 6 và 8.', 'Right! 7 is between 6 and 8.', V.pn(7)),
      o('9 viên', '9 marbles', '9 nhiều hơn 6 rồi. Còn điều thứ hai thì sao?', '9 is more than 6. What about the second clue?', V.pn(9)) // lỗi: chỉ nhớ điều thứ nhất
    ], 'Con thử từng số, số nào đúng cả hai điều thì chọn.', 'Try each number. Pick the one that fits both clues.', FIG.between),
    q('m1-pw-split-tt9', 'find-error', 'm1-part-whole', 0, 'Bo xoay quân đô-mi-nô rồi nói: “Vẫn có 8 chấm.” Bo đúng không?', 'Bo turns the domino round and says: “There are still 8 dots.” Is Bo right?', [
      o('Đúng, đủ 8 chấm', 'Yes, still 8 dots', 'Đúng rồi! Không thêm, không bớt chấm nào.', 'Right! No dots were added or taken away.', V.TICK),
      o('Sai, hai bên đổi', 'No, sides swapped', 'Con đếm hết chấm ở mỗi quân rồi so nhé.', 'Count all the dots on each domino, then compare.', V.CROSS) // lỗi: đổi chỗ hai phần thì tưởng đổi tổng
    ], '8 gồm 5 và 3, cũng gồm 3 và 5.', '8 is 5 and 3. It is also 3 and 5.', FIG.domino),
    q('m1-pw-split-tt10', 'what-if', 'm1-part-whole', 1, 'Có 7 cái kẹo. Chia cho hai bạn bằng nhau, được không?', 'There are 7 sweets. Can two children get the same number each?', [
      o('Không, thừa một cái', 'No, one left over', 'Đúng rồi! Mỗi bạn 3 cái, còn 1 cái.', 'Right! 3 each and 1 is left.', V.CROSS),
      o('Được, mỗi bạn bốn', 'Yes, four each', '4 cái và 4 cái gộp lại được mấy cái?', 'How many do 4 and 4 make?', V.TICK) // lỗi: nghĩ số nào cũng chia đều được
    ], '7 gồm 3 và 4, hai phần không bằng nhau.', '7 is 3 and 4. The two parts are not equal.', FIG.share),
    q('m1-pw-apply-tt9', 'find-error', 'm1-part-whole', 1, 'Vy đếm hết các bạn, rồi đếm thêm bạn đội mũ, được 8. Đúng không?', 'Vy counts everyone, then counts the children in hats again and gets 8. Is that right?', [
      o('Sai, thừa 2 bạn', 'No, 2 too many', 'Đúng rồi! Hai bạn đội mũ bị đếm hai lần.', 'Right! The two in hats were counted twice.', V.CROSS),
      o('Đúng, đủ 8 bạn', 'Yes, 8 is right', 'Lúc đếm hết các bạn, đã có bạn đội mũ trong đó chưa?', 'When everyone was counted, were the hats in there too?', V.TICK) // lỗi: cộng một phần vào cả nhóm
    ], 'Bạn đội mũ là một phần của nhóm, chỉ đếm một lần.', 'Children in hats are part of the group. Count them once.', FIG.hats),
    q('m1-pw-apply-tt10', 'what-if', 'm1-part-whole', 0, '2 chú gà đi từ chuồng ra sân. Khi đó tất cả có mấy con?', '2 chicks walk from the coop to the yard. How many chicks are there in all?', [
      o('Vẫn 8 con', '8 chicks', 'Đúng rồi! Gà chỉ đổi chỗ thôi.', 'Right! The chicks only change places.', V.pn(8)),
      o('Còn 6 con', '6 chicks', 'Ra sân rồi, hai chú gà có biến mất không?', 'Do the 2 chicks vanish when they reach the yard?', V.pn(6)) // lỗi: nghe đi ra là trừ
    ], 'Chuồng bớt 2, sân thêm 2, tất cả không đổi.', '2 fewer inside, 2 more outside. The total stays the same.', FIG.coop),
    q('m1-as-ops-tt9', 'find-error', 'm1-add-sub-10', 0, 'Ếch ở số 3, nhảy 4 bước. Na đếm “3, 4, 5, 6”. Đúng không?', 'The frog is on 3 and hops 4 times. Na counts “3, 4, 5, 6”. Is that right?', [
      o('Sai, phải tới 7', 'No, it is 7', 'Đúng rồi! Bước đầu tiên là sang số 4.', 'Right! The first hop lands on 4.', V.CROSS),
      o('Đúng, tới số 6', 'Yes, it is 6', 'Nhảy bước thứ nhất thì ếch rời số 3 sang số mấy?', 'After the first hop, which number is the frog on?', V.TICK) // lỗi: đếm cả chỗ đang đứng
    ], 'Đếm bước nhảy, không đếm chỗ đang đứng: 3 + 4 = 7.', 'Count the hops, not the start: 3 + 4 = 7.', FIG.line),
    q('m1-as-ops-tt10', 'what-if', 'm1-add-sub-10', 1, '5 + 2 = 7. Đổi chỗ thành 2 + 5 thì được mấy?', '5 + 2 = 7. What if you swap it to 2 + 5?', [
      o('Vẫn là 7', 'It is still 7', 'Đúng rồi! Hai nhóm chỉ đổi chỗ.', 'Right! The two groups only swap places.', V.pn(7)),
      o('Ít hơn 7', 'Less than 7', 'Con đếm hết chấm ở dòng dưới xem được mấy.', 'Count all the dots in the bottom row.', V.pn(6)) // lỗi: bắt đầu bằng số bé thì tưởng tổng bé đi
    ], 'Cộng thì đổi chỗ hai số vẫn được như cũ.', 'When you add, you can swap the numbers.', FIG.turned),
    q('m1-as-apply-tt9', 'find-error', 'm1-add-sub-10', 1, 'Xe có 6 bạn. Xuống 2, lên 3. Bi ghi 7. Bi đúng không?', 'There are 6 on the bus. 2 get off, 3 get on. Bi writes 7. Is that right?', [
      o('Đúng, có 7 bạn', 'Yes, 7 now', 'Đúng rồi! Còn 4 bạn, thêm 3 bạn nữa.', 'Right! 4 stay on, then 3 more.', V.TICK),
      o('Sai, chỉ 5 bạn', 'No, 5 now', 'Xuống 2 bạn thì trên xe còn mấy bạn? Rồi thêm 3.', 'When 2 get off, how many stay on? Then add 3.', V.CROSS) // lỗi: gộp 2 và 3, quên bạn trên xe
    ], 'Làm từng việc: 6 − 2 = 4, rồi 4 + 3 = 7.', 'One step at a time: 6 − 2 = 4, then 4 + 3 = 7.', FIG.bus),
    q('m1-as-apply-tt10', 'what-if', 'm1-add-sub-10', 0, 'Ăn 3 cái, đĩa còn 4 cái. Phép tính nào tìm số lúc đầu?', '3 cakes were eaten and 4 are left. Which sum finds how many at first?', [
      o('4 + 3', '4 + 3', 'Đúng rồi! Gộp bánh còn lại với bánh đã ăn.', 'Right! Put the cakes left with the cakes eaten.', V.pt('4 + 3', 40, '4 cộng 3', '4 plus 3')),
      o('4 − 3', '4 − 3', 'Lúc chưa ăn, bánh nhiều hơn hay ít hơn bây giờ?', 'Before eating, were there more cakes or fewer?', V.pt('4 − 3', 40, '4 trừ 3', '4 take away 3')) // lỗi: nghe ăn là làm phép trừ
    ], 'Lúc đầu có cả bánh còn lại và bánh đã ăn: 7 cái.', 'At first there were the cakes left and the cakes eaten: 7.', FIG.eaten)
  ];

  KL.toan1BaiMoi17Drills = [
    { id: 'toan1-bm-so-den-10', title: { vi: 'Toán 1 · Luyện các số đến 10', en: 'Maths 1 · Practice: numbers to 10' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm không sót, không lặp', 'Counting each one once'), lv('m1-n10-apply', 'Thêm 1, bớt 1', 'One more, one less')], questions: ALL.slice(0, 4) },
    { id: 'toan1-bm-nhieu-hon-it-hon', title: { vi: 'Toán 1 · Luyện nhiều hơn, ít hơn', en: 'Maths 1 · Practice: more and fewer' }, goal: GOAL,
      levels: [lv('m1-cm-pair', 'Nối cặp và dùng dấu', 'Pairing and signs'), lv('m1-cm-apply', 'So sánh các nhóm', 'Comparing groups')], questions: ALL.slice(4, 8) },
    { id: 'toan1-bm-tach-gop-10', title: { vi: 'Toán 1 · Luyện tách và gộp số', en: 'Maths 1 · Practice: parts and wholes' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách một số', 'Splitting a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things')], questions: ALL.slice(8, 12) },
    { id: 'toan1-bm-cong-tru-den-10', title: { vi: 'Toán 1 · Luyện cộng, trừ trong phạm vi 10', en: 'Maths 1 · Practice: adding and taking away to 10' }, goal: GOAL,
      levels: [lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Chuyện có phép tính', 'Stories with sums')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi17Drills };
})(typeof window !== 'undefined' ? window : globalThis);
