/* Tự nhiên và Xã hội 1, tìm chỗ nhầm và đổi một điều: 4 kĩ năng s1-*, mỗi kĩ năng 2 câu (-tt7, -tt8), 8 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-senses, lessons/s1-sky.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Quy ước hình như bài gốc: phía đông ở bên phải, phía tây ở bên trái. Bóng cây luôn ở phía ngược với Mặt Trời (trừ tranh cố ý vẽ nhầm ở s1-sk-sun-tt7).
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-tim-loi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, sun = V.sun, star = V.star, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con xem bạn làm đúng chưa. Rồi nghĩ xem đổi một điều thì sao nhé.', en: 'Check if a friend is right. Then think: what if one thing changes?' };
  function mouth(x, y, s) { return g(x, y, s, path('M-30 -6 Q0 -14 30 -6 Q24 26 0 28 Q-24 26 -30 -6 Z', '#7f1d1d', EDGE, 4) + '<path d="M-16 8 Q0 -2 16 8 Q14 24 0 24 Q-14 24 -16 8 Z" fill="#f472b6"/>'); }
  function nose(x, y, s) { return g(x, y, s, path('M0 -30 C-4 -10 -16 6 -18 14 C-20 24 -8 26 0 22 C8 26 20 24 18 14 C16 6 4 -10 0 -30 Z', SKIN, EDGE, 4) + '<circle cx="-7" cy="18" r="3" fill="' + EDGE + '"/><circle cx="7" cy="18" r="3" fill="' + EDGE + '"/>'); }
  function bell(x, y, s) { return g(x, y, s, path('M-20 14 Q-16 4 -16 -6 Q-14 -24 0 -26 Q14 -24 16 -6 Q16 4 20 14 Z', '#fde047', '#a16207', 3) + dot(0, 20, 5, '#a16207', '#a16207') + path('M28 -14 q8 12 0 24 M-28 -14 q-8 12 0 24', 'none', '#64748b', 4)); }
  function flower(x, y, s) { return g(x, y, s, path('M0 10 V46', 'none', '#15803d', 5) + [0, 1, 2, 3, 4].map(function (i) { var a = i * Math.PI * 2 / 5 - Math.PI / 2; return dot(Math.cos(a) * 14, Math.sin(a) * 14, 10, '#f9a8d4', '#9d174d'); }).join('') + dot(0, 0, 8, '#fde047', '#a16207') + path('M30 -26 q8 -8 0 -16 M42 -20 q8 -8 0 -16', 'none', '#64748b', 4)); }
  function lemon(x, y, r) { return dot(x, y, r, '#fde047', '#a16207') + dot(x, y, r * 0.8, '#fef9c3', '#eab308') + [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return ln(x, y, x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, '#eab308', 3); }).join(''); }
  function drop(x, y) { return path('M' + x + ' ' + (y - 14) + ' q12 16 0 22 q-12 -6 0 -22 Z', '#60a5fa', '#1d4ed8', 2); }
  function book(x, y, s) { return g(x, y, s, path('M0 -14 Q-24 -28 -48 -16 V24 Q-24 12 0 26 Q24 12 48 24 V-16 Q24 -28 0 -14 Z', '#fff', INK, 3) + path('M0 -14 V26 M-38 -6 Q-24 -12 -10 -4 M-38 6 Q-24 0 -10 8 M38 -6 Q24 -12 10 -4 M38 6 Q24 0 10 8', 'none', INK, 2.5)); }
  function lamp(x, y, s, on) { return g(x, y, s, path('M0 40 V-4', 'none', '#64748b', 6) + path('M-20 40 H20', 'none', '#64748b', 7) + path('M-16 -30 H16 L28 -2 H-28 Z', on ? '#fde047' : '#94a3b8', INK, 3) + (on ? path('M-22 10 L-30 24 M22 10 L30 24', 'none', '#f59e0b', 4) : '')); }
  /** Cái cây ở x, chân cây ở y; len dương: bóng ngả sang phải, len âm: sang trái. */
  function tree(x, y, len) { return '<ellipse data-part="shadow" data-dir="' + (len > 0 ? 'right' : 'left') + '" cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + Math.abs(len) / 2 + '" ry="6" fill="#475569" opacity="0.55"/>' + box(x - 5, y - 38, 10, 38, '#b45309', '#92400e', 2) + dot(x, y - 52, 22, '#4ade80', '#166534'); }
  function scene(x, w, fill, inner) { return box(x, 40, w, 146, fill, INK, 10) + inner; }
  /** Nửa vầng trăng mờ ban ngày, nửa sáng quay về bên phải (phía Mặt Trời trong tranh). */
  function half(x, y, r) { return '<path data-part="moon" d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + r) + ' Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>'; }

  var FIG = {};
  FIG.link = fig(220, V.ear(90, 58, 1.2) + ln(140, 58, 246, 58, '#64748b', 4) + bell(306, 58, 1.2) + V.eye(90, 156, 1.2) + ln(140, 156, 246, 156, '#64748b', 4) + flower(306, 148, 1.2), 'Cái tai nối với cái chuông đang kêu. Con mắt nối với mùi thơm của bông hoa.', 'An ear is joined to a ringing bell. An eye is joined to the smell of a flower.');
  FIG.lemon = fig(190, lemon(110, 96, 56) + arr(184, 96, 232, 96) + mouth(300, 90, 1.9), 'Nửa quả chanh và cái miệng có lưỡi.', 'Half a lemon and a mouth with a tongue.');
  FIG.clean = fig(190, box(12, 14, 182, 162, '#fff', '#94a3b8', 12) + V.palm(103, 112, 1.6) + [[46, 60], [160, 60], [40, 120], [168, 120]].map(function (p) { return drop(p[0], p[1]); }).join('') + box(206, 14, 182, 162, '#fff', '#94a3b8', 12) + V.eye(270, 96, 1.3) + V.palm(348, 100, 0.9) + path('M326 58 L372 134 M372 58 L326 134', 'none', '#dc2626', 5), 'Tranh trái: bàn tay dưới nước sạch. Tranh phải: con mắt, bàn tay bị gạch chéo.', 'Left: a hand under clean water. Right: an eye and a crossed-out hand.');
  FIG.off = fig(200, box(4, 4, 392, 192, '#475569', INK, 12) + lamp(110, 110, 1.6, false) + book(272, 116, 1.5), 'Phòng hơi tối, đèn bàn đang tắt, cuốn sách mở.', 'A dim room with the desk lamp off and an open book.');
  FIG.shadows = fig(200, tx(103, 30, 1, 28) + tx(297, 30, 2, 28) + '<g data-side="one">' + scene(12, 182, V.DAY, sun(162, 74, 13) + tree(110, 160, -84)) + '</g><g data-side="two">' + scene(206, 182, V.DAY, sun(238, 74, 13) + tree(320, 160, -96)) + '</g>', 'Tranh 1: Mặt Trời bên phải, bóng cây ngả sang trái. Tranh 2: Mặt Trời bên trái, bóng cây cũng ngả sang trái.', 'Picture 1: the Sun is on the right and the shadow falls left. Picture 2: the Sun is on the left and the shadow also falls left.');
  FIG.dawn = fig(210, box(4, 4, 392, 146, V.DAY, 'none', 12) + box(4, 140, 392, 66, '#86efac', 'none', 12) + sun(350, 108, 15) + tree(240, 158, -170) + sw(50, 196, 'Tây', 'West', 26) + sw(350, 196, 'Đông', 'East', 26), 'Sáng sớm: Mặt Trời ở phía đông, bên phải; bóng cây dài ngả về phía tây, bên trái.', 'Early morning: the Sun is in the east, on the right; the long shadow falls to the west, on the left.');
  FIG.skies = fig(200, tx(103, 30, 1, 28) + tx(297, 30, 2, 28) + '<g data-side="day">' + scene(12, 182, V.DAY, sun(154, 80, 13) + half(56, 86, 15) + V.house(100, 184, 0.8, false)) + '</g><g data-side="night">' + scene(206, 182, V.DARK, V.moon(246, 84, 17, V.DARK) + star(300, 66, 8) + star(346, 84, 8) + star(362, 128, 7) + V.house(294, 184, 0.8, true)) + '</g>', 'Tranh 1: trời xanh có Mặt Trời và nửa vầng trăng mờ. Tranh 2: trời đen có trăng và sao.', 'Picture 1: a blue sky with the Sun and a pale half Moon. Picture 2: a dark sky with the Moon and stars.');
  FIG.stars = fig(170, box(4, 4, 392, 162, V.DARK, 'none', 12) + [[50, 40], [110, 74], [160, 34], [212, 90], [262, 44], [316, 80], [356, 36], [80, 116]].map(function (p) { return star(p[0], p[1], 9); }).join('') + V.house(330, 160, 0.7, true), 'Bầu trời đêm có nhiều sao.', 'A night sky full of stars.');
  function num(n) { return pic(box(44, 24, 72, 72, '#fff', INK, 8) + tx(80, 78, n, 50), 'Số ' + n + '.', 'Number ' + n + '.'); }
  var TICK = pic(path('M56 62 L74 82 L108 38', 'none', V.SOFT, 9), 'Dấu tích màu xám.', 'A grey tick.'), CROSS = pic(path('M58 38 L102 82 M102 38 L58 82', 'none', V.SOFT, 9), 'Dấu chéo màu xám.', 'A grey cross.');

  var ALL = [
    q('s1-sn-organs-tt7', 'find-error', 's1-senses', 0, 'Bo nối tai với tiếng chuông, mắt với mùi hoa. Chỗ nào nhầm?', 'Bo joins ears to the bell sound, and eyes to the flower smell. Which is wrong?', [
      o('Chỗ con mắt', 'The eye one', 'Đúng rồi! Mùi hoa thì phải dùng mũi.', 'Right! For a smell you need your nose.', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')),
      o('Chỗ cái tai', 'The ear one', 'Con bịt nhẹ tai lại. Tiếng chuông có nhỏ đi không?', 'Gently cover your ears. Does a bell sound quieter?', pic(V.ear(80, 60, 1.5), 'Cái tai.', 'An ear.')) // lỗi: chưa gắn tai với tiếng
    ], 'Tai nghe tiếng chuông. Mũi ngửi mùi hoa. Mắt nhìn màu hoa.', 'Ears hear the bell. The nose smells the flower. Eyes see its colour.', FIG.link),
    q('s1-sn-organs-tt8', 'what-if', 's1-senses', 1, 'Con nếm chanh thấy chua. Nếu bịt mũi thì còn thấy chua không?', 'A lemon tastes sour. What if you hold your nose? Is it still sour?', [
      o('Vẫn thấy chua', 'Yes, still sour', 'Đúng rồi! Lưỡi vẫn nếm được vị chua.', 'Right! Your tongue can still taste sour.', pic(mouth(80, 54, 1.5), 'Miệng và lưỡi.', 'A mouth and tongue.')),
      o('Không còn chua', 'No, not any more', 'Con nếm bằng bộ phận nào? Bộ phận đó có bị bịt không?', 'Which part do you taste with? Is that part covered?', pic(nose(80, 60, 1.6), 'Cái mũi.', 'A nose.')) // lỗi: lẫn việc của mũi và lưỡi
    ], 'Lưỡi nếm vị chua. Bịt mũi thì con chỉ khó ngửi mùi.', 'The tongue tastes sour. Holding your nose only makes it hard to smell.', FIG.lemon),
    q('s1-sn-safe-tt7', 'find-error', 's1-senses', 1, 'Mi rửa tay sạch và không dụi mắt. Mi làm đúng hết chưa?', 'Mi washes her hands and does not rub her eyes. Is that all correct?', [
      o('Đúng hết rồi', 'All correct', 'Đúng rồi! Cả hai việc đều giữ cho mắt sạch.', 'Right! Both keep the eyes clean.', TICK),
      o('Có chỗ nhầm', 'One is wrong', 'Tay dụi vào mắt thì mắt dễ chịu hay bị đau?', 'Does rubbing make your eyes feel better or sore?', CROSS) // lỗi: tưởng dụi mắt là tốt
    ], 'Tay sạch, không dụi mắt thì mắt đỡ đau, đỡ bẩn.', 'Clean hands and no rubbing keep eyes clean and safe.', FIG.clean),
    q('s1-sn-safe-tt8', 'what-if', 's1-senses', 0, 'Con đang đọc sách. Nếu đèn bàn tắt thì con làm gì?', 'You are reading. What if the desk lamp goes off?', [
      o('Bật đèn rồi đọc', 'Turn the light on', 'Đúng rồi! Đủ sáng thì mắt đỡ mỏi.', 'Right! Good light is easier on your eyes.', pic(lamp(80, 56, 1.2, true), 'Đèn bàn đang sáng.', 'A desk lamp that is on.')),
      o('Ghé sát sách đọc', 'Hold the book close', 'Đọc chỗ tối, mắt sát vào sách thì mắt có mỏi không?', 'In the dark with the book so close, do your eyes get tired?', pic(V.eye(80, 30, 1) + book(80, 78, 1), 'Con mắt ở sát cuốn sách.', 'An eye very close to a book.')) // lỗi: cố nhìn gần cho rõ
    ], 'Đọc sách ở chỗ đủ sáng và để sách xa mắt một chút.', 'Read in good light and keep the book a little way from your eyes.', FIG.off),
    q('s1-sk-sun-tt7', 'find-error', 's1-sky', 1, 'Hai bạn vẽ Mặt Trời và bóng cây. Tranh nào vẽ nhầm?', 'Two friends draw the Sun and a tree’s shadow. Which picture is wrong?', [
      o('Tranh 2', 'Picture 2', 'Đúng rồi! Bóng phải ở phía bên kia, ngược với Mặt Trời.', 'Right! The shadow must be on the side away from the Sun.', num(2)),
      o('Tranh 1', 'Picture 1', 'Ở tranh này, Mặt Trời bên nào, bóng cây bên nào? Con chỉ tay xem.', 'Point to the Sun, then the shadow. Are they on the same side?', num(1)) // lỗi: tưởng bóng ở cùng phía với Mặt Trời
    ], 'Cây che ánh nắng nên bóng nằm ngược phía với Mặt Trời.', 'The tree blocks the sunlight, so its shadow points away from the Sun.', FIG.shadows),
    q('s1-sk-sun-tt8', 'what-if', 's1-sky', 0, 'Sáng sớm, bóng cây ngả về phía tây. Chiều muộn thì bóng ngả về đâu?', 'Early on, the shadow falls to the west. Where does it fall late in the afternoon?', [
      o('Về phía đông', 'To the east', 'Đúng rồi! Chiều muộn Mặt Trời ở phía tây.', 'Right! Late in the day the Sun is in the west.', pic(arr(40, 60, 120, 60), 'Mũi tên chỉ sang phải.', 'An arrow pointing right.')),
      o('Vẫn phía tây', 'Still the west', 'Chiều muộn Mặt Trời ở phía nào? Bóng nằm phía ngược lại.', 'Where is the Sun late in the day? The shadow is on the other side.', pic(arr(120, 60, 40, 60), 'Mũi tên chỉ sang trái.', 'An arrow pointing left.')) // lỗi: tưởng bóng không đổi phía
    ], 'Mặt Trời đổi phía thì bóng cũng đổi phía.', 'When the Sun changes sides, the shadow changes sides too.', FIG.dawn),
    q('s1-sk-night-tt7', 'find-error', 's1-sky', 0, 'Hà vẽ trời ban ngày và trời ban đêm. Hà vẽ đúng hết chưa?', 'Ha draws the sky by day and by night. Is it all correct?', [
      o('Đúng hết rồi', 'All correct', 'Đúng rồi! Có hôm ban ngày cũng thấy trăng mờ.', 'Right! Some days you can see a pale Moon.', TICK),
      o('Có chỗ nhầm', 'One is wrong', 'Con nhớ xem đã có ngày nào thấy trăng mờ trên trời xanh chưa.', 'Have you ever seen a pale Moon in a blue sky?', CROSS) // lỗi: tưởng trăng chỉ có ban đêm
    ], 'Ban ngày có Mặt Trời, có hôm thấy cả trăng. Ban đêm trời tối, thấy sao.', 'By day there is the Sun, and some days the Moon too. At night you see stars.', FIG.skies),
    q('s1-sk-night-tt8', 'what-if', 's1-sky', 1, 'Đêm nay có nhiều sao. Khi trời sáng dần thì các ngôi sao thế nào?', 'There are many stars tonight. What happens to them as it gets light?', [
      o('Vẫn còn, khó thấy hơn', 'Still there, hard to see', 'Đúng rồi! Trời sáng quá nên mắt không thấy sao.', 'Right! The sky is too bright to see them.', pic(box(8, 8, 144, 104, V.DAY, INK, 10) + '<g opacity="0.45">' + star(46, 44, 10) + star(88, 70, 10) + star(120, 38, 10) + '</g>', 'Trời xanh có mấy ngôi sao rất mờ.', 'A blue sky with very faint stars.')),
      o('Tắt hết, không còn nữa', 'Gone, they switch off', 'Tối mai trời quang, con có thấy lại sao không?', 'If tomorrow night is clear, will you see stars again?', pic(box(8, 8, 144, 104, V.DAY, INK, 10), 'Trời xanh không có sao.', 'A blue sky with no stars.')) // lỗi: tưởng ban ngày sao biến mất
    ], 'Ban ngày sao vẫn ở trên trời. Ánh Mặt Trời sáng quá nên không thấy.', 'The stars are still up there by day. Sunlight is too bright to see them.', FIG.stars)
  ];

  KL.tnxh1TimLoi1Drills = [
    { id: 'tnxh1-tl-giac-quan-bau-troi', title: { vi: 'Tự nhiên và Xã hội 1 · Bạn nhầm ở đâu? Giác quan và bầu trời', en: 'Nature and Society 1 · Find the mistake: senses and sky' }, goal: GOAL,
      levels: [lv('s1-sn-organs', 'Năm giác quan', 'The five senses'), lv('s1-sn-safe', 'Giữ an toàn cho giác quan', 'Keeping the senses safe'), lv('s1-sk-sun', 'Mặt Trời và cái bóng', 'The Sun and shadows'), lv('s1-sk-night', 'Ban ngày, ban đêm', 'Day and night')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1TimLoi1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
