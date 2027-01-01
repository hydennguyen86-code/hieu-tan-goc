/* Toán 1, luyện thêm cho bài toán có lời văn: 2 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt11, -tt12), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/m1-word-problems.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.toan1Ve của drills/toan1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-27.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.toan1Ve;
  if (!V && typeof require === 'function') { require('./toan1-on-tap.js'); V = KL.toan1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, row = V.row, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn tranh thật kĩ rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  var RED = ['#f87171', '#fecaca', '#dc2626', '#7f1d1d'], BLUE = ['#60a5fa', '#bfdbfe', '#2563eb', '#1e3a8a'], YEL = ['#facc15', '#fef08a', '#ca8a04', '#713f12'], GREY = ['#cbd5e1', '#f1f5f9', '#94a3b8', '#334155'];
  function kid(x, y, s, shirt) { return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="0" cy="-22" r="2" fill="' + INK + '"/><circle cx="9" cy="-22" r="2" fill="' + INK + '"/>', 'kid'); }
  function saySign(x, y, w, s) { return box(x, y, w, 52, '#dcfce7', '#15803d', 10) + tx(x + w / 2, y + 38, s, 34); }
  function apple(x, y, r, c, e) { return '<g class="obj-tao">' + ln(x, y - r, x + 3, y - r - 7, '#78350f', 4) + dot(x, y, r, c, e) + path('M' + (x + 3) + ' ' + (y - r - 3) + ' q9 -8 14 -1 q-8 6 -14 1 Z', '#4ade80', '#166534', 1.5) + '</g>'; }
  function apples(n, x, dx, y, c, e, name) { return '<g data-qua="' + name + ',' + n + '">' + row(n, x, dx, y, function (a, b) { return apple(a, b, 14, c, e); }) + '</g>'; }
  function dish(x, y, w) { return '<g class="obj-dia"><ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + w * 0.42 + '" fill="#f8fafc" stroke="#475569" stroke-width="3"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w * 0.6 + '" ry="' + w * 0.24 + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/></g>'; }
  function cake(x, y, out) { return '<g class="obj-banh' + (out ? 'an' : '') + '">' + dot(x, y, 13, '#fbbf24', '#92400e') + dot(x - 4, y - 3, 2, '#92400e') + dot(x + 5, y + 2, 2, '#92400e') + (out ? path('M' + (x - 13) + ' ' + (y - 13) + ' l26 26 m0 -26 l-26 26', 'none', '#dc2626', 5) : '') + '</g>'; }
  function birdS(x, y) { return '<g class="obj-chim">' + path('M' + (x - 11) + ' ' + y + ' l-10 5 l10 3 Z', '#60a5fa', '#1e3a8a', 2) + '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="10" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5"/>' + path('M' + (x + 11) + ' ' + (y - 4) + ' l8 3 l-8 3 Z', '#fb923c', '#9a3412', 1.5) + dot(x + 5, y - 3, 1.8, INK) + '</g>'; }
  function calc(s, size, vi, en) { return pic(box(4, 28, 152, 64, '#fff', INK, 8) + tx(80, 60 + size * 0.36, s, size), 'Tấm thẻ ghi ' + vi + '.', 'A card that says ' + en + '.'); }


  var FIG = {};
  FIG.order = fig(190, apples(3, 40, 40, 34, '#f87171', '#7f1d1d', 'do') + apples(5, 176, 40, 34, '#4ade80', '#166534', 'xanh') + kid(38, 132, 1.1, '#60a5fa') + saySign(66, 88, 122, '3 + 5') + kid(238, 132, 1.1, '#f9a8d4') + saySign(266, 88, 122, '5 + 3') + tx(127, 172, 'An', 28) + tx(327, 172, 'Bi', 28),
    'Có 3 quả táo đỏ và 5 quả táo xanh. An viết 3 cộng 5, Bi viết 5 cộng 3.', 'There are 3 red apples and 5 green apples. An writes 3 plus 5. Bi writes 5 plus 3.');
  FIG.extra = fig(176, box(8, 14, 384, 150, '#fde68a', '#92400e', 14) + apples(6, 50, 38, 54, '#f87171', '#7f1d1d', 'do') + apples(3, 50, 38, 122, '#4ade80', '#166534', 'xanh') + dish(224, 124, 40) + dish(326, 124, 40),
    'Trên bàn có 6 quả táo đỏ, 3 quả táo xanh và 2 cái đĩa trống.', 'On a table are 6 red apples, 3 green apples and 2 empty plates.');
  FIG.unit = fig(196, dish(100, 88, 92) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return cake(52 + (i % 4) * 32, 58 + Math.floor(i / 4) * 30, i > 9); }).join('') + box(204, 16, 188, 164, '#fff', INK, 8) + tx(298, 66, '12 − 2 = 10', 30) + '<g data-dap="dia">' + sw(298, 112, 'Còn 10', '10 plates', 30) + sw(298, 150, 'cái đĩa', 'are left', 30) + '</g>',
    'Trên một cái đĩa có 12 cái bánh, 2 cái bị gạch vì đã ăn. Tờ giấy của Bi ghi: 12 trừ 2 bằng 10. Còn 10 cái đĩa.', 'One plate holds 12 cakes. 2 are crossed out because they were eaten. Bi’s paper says: 12 minus 2 is 10. 10 plates are left.');
  FIG.birds = fig(176, ln(8, 82, 392, 82, '#334155', 5) + ln(8, 150, 392, 150, '#334155', 5) + row(7, 62, 46, 70, birdS) + row(6, 85, 46, 138, birdS) + arr(336, 34, 384, 12, '#dc2626'),
    'Trên hai sợi dây có 13 con chim: dây trên 7 con, dây dưới 6 con. Mũi tên chỉ lên trời.', '13 birds sit on two wires: 7 on the top wire and 6 on the lower one. An arrow points up to the sky.');

  var ALL = [
    q('m1-wp-choose-tt11', 'find-error', 'm1-word-problems', 1, 'An và Bi tìm tất cả số táo. Cả hai phép tính đều đúng không?', 'An and Bi both want the number of apples altogether. Are both sums right?', [
      o('Đúng, như nhau', 'Yes, both work', 'Đúng rồi! Đổi chỗ hai số, tổng vẫn thế.', 'Right! Swap the two numbers and the total stays the same.', V.TICK),
      o('Sai, chỉ An đúng', 'No, only An’s', 'Con tính thử cả hai phép. Kết quả có khác nhau không?', 'Work out both sums. Are the answers different?', V.CROSS) // lỗi: nghĩ chỉ một thứ tự là đúng
    ], '3 cộng 5 và 5 cộng 3 đều bằng 8.', '3 plus 5 and 5 plus 3 both make 8.', FIG.order),
    q('m1-wp-choose-tt12', 'what-if', 'm1-word-problems', 0, 'Trên bàn có tất cả mấy quả táo? Con chọn phép tính nào?', 'How many apples are on the table? Which sum do you choose?', [
      o('Không cộng số đĩa', 'Leave out the plates', 'Đúng rồi! Đĩa không phải là táo.', 'Right! Plates are not apples.', calc('6 + 3', 40, '6 cộng 3', '6 plus 3')),
      o('Cộng thêm số đĩa', 'Count the plates too', 'Câu hỏi đang hỏi về cái gì? Con đọc lại nhé.', 'What is the question asking about? Read it again.', calc('6 + 3 + 2', 32, '6 cộng 3 cộng 2', '6 plus 3 plus 2')) // lỗi: thấy số nào cũng cộng
    ], 'Chỉ cộng những gì câu hỏi cần: 6 cộng 3 bằng 9.', 'Add only what the question needs: 6 plus 3 is 9.', FIG.extra),
    q('m1-wp-answer-tt11', 'find-error', 'm1-word-problems', 1, 'Đã ăn 2 cái bánh. Con đọc câu trả lời của Bi. Ổn chưa?', '2 cakes were eaten. Read Bi’s answer. Is it right?', [
      o('Chưa, còn 10 bánh', 'No, 10 cakes are left', 'Đúng rồi! Số đúng, nhưng Bi ghi nhầm tên đồ vật.', 'Right! The number is fine, but Bi wrote the wrong thing.', V.CROSS),
      o('Rồi, tính đúng số', 'Yes, 12 minus 2 is 10', 'Phép tính đúng rồi. Con đọc tiếp dòng dưới xem.', 'The sum is right. Now read the line below it.', V.TICK) // lỗi: chỉ kiểm số, không đọc lời
    ], 'Câu trả lời phải nói đúng thứ mà bài hỏi.', 'The answer has to name the thing the question asks about.', FIG.unit),
    q('m1-wp-answer-tt12', 'what-if', 'm1-word-problems', 0, 'Vài con chim bay đi. Trên dây có thể còn mấy con?', 'Some birds fly away. How many could still be on the wires?', [
      o('11 con', '11 birds', 'Đúng rồi! Bay bớt thì phải ít hơn 13.', 'Right! After some leave, there must be fewer than 13.', pic(birdS(40, 60) + tx(104, 78, 11, 48), '11 con chim.', '11 birds.')),
      o('15 con', '15 birds', 'Lúc đầu có mấy con? Bay đi thì nhiều lên hay ít đi?', 'How many were there at first? Do birds leaving make more or fewer?', pic(birdS(40, 60) + tx(104, 78, 15, 48), '15 con chim.', '15 birds.')) // lỗi: không so với số lúc đầu
    ], 'Có 13 con, bay bớt đi thì còn ít hơn 13 con.', 'There were 13. When some leave, fewer than 13 are left.', FIG.birds)
  ];

  KL.toan1BaiMoi20Drills = [
    { id: 'toan1-bm-loi-van-6', title: { vi: 'Toán 1 · Luyện bài toán có lời văn (phần 6)', en: 'Maths 1 · Practise word problems (part 6)' }, goal: GOAL,
      levels: [lv('m1-wp-choose', 'Chọn phép tính', 'Choosing the sum'), lv('m1-wp-answer', 'Trả lời đúng câu hỏi', 'Answering the question')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1BaiMoi20Drills };
})(typeof window !== 'undefined' ? window : globalThis);
