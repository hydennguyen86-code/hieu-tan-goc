/* Tự nhiên và Xã hội 1 trong đời thực, phần 1: 4 kĩ năng s1-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-senses, lessons/s1-sky.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-ung-dung.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, sun = V.sun, star = V.star, INK = V.INK;
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu, dùng điều đã học vào việc thật.', en: 'Two questions per skill, using it in real life.' };
  function face(x, y, s, shut) {
    var e = function (dx) { return shut ? path('M' + (dx - 9) + ' -6 Q' + dx + ' 4 ' + (dx + 9) + ' -6', 'none', INK, 3.5) : dot(dx, -5, 7, '#fff', INK) + '<circle cx="' + dx + '" cy="-5" r="3.4" fill="' + INK + '"/>'; };
    return g(x, y, s, dot(0, 0, 42, '#fcd9b6', '#9a3412') + path('M-42 -8 Q-30 -56 0 -50 Q30 -56 42 -8 Q20 -30 0 -28 Q-20 -30 -42 -8 Z', INK, INK, 2) + e(-16) + e(16) + path('M-10 20 Q0 26 10 20', 'none', '#9a3412', 3.5));
  }
  function cup(x, y, s, hot) { return g(x, y, s, path('M-26 -18 H26 L20 30 H-20 Z', '#93c5fd', '#1e3a8a', 3) + path('M25 -8 Q44 -4 22 16', 'none', '#1e3a8a', 4) + (hot ? [-14, 0, 14].map(function (d) { return path('M' + d + ' -26 q-7 -8 0 -16 q7 -8 0 -16', 'none', '#64748b', 3.5); }).join('') : '')); }
  function cloud(x, y, s) { return g(x, y, s, path('M-46 18 Q-66 14 -58 -6 Q-50 -24 -30 -18 Q-20 -42 6 -32 Q28 -40 36 -16 Q60 -16 58 4 Q56 20 38 18 Z', '#cbd5e1', '#475569', 3)); }
  function light(x, y, s, on) { return g(x, y, s, box(-22, -50, 44, 100, '#334155', INK, 10) + dot(0, -30, 11, on === 0 ? '#ef4444' : '#64748b') + dot(0, 0, 11, '#64748b') + dot(0, 30, 11, on === 2 ? '#22c55e' : '#64748b')); }
  function shadow(x, y, len) { return '<ellipse data-part="shadow" cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + len / 2 + '" ry="6" fill="#475569" opacity="0.55"/>'; }

  var FIG = {};
  FIG.traffic = fig(200, light(110, 102, 1.4, 0) + light(200, 102, 1.4, 2) + tx(310, 122, '?', 64), 'Hai cột đèn giao thông, một đèn đỏ, một đèn xanh, bên cạnh có dấu hỏi.', 'Two traffic lights, one red and one green, with a question mark beside them.');
  FIG.shut = fig(200, face(110, 108, 1.5, true) + arr(184, 104, 236, 104) + path('M272 66 L296 54 Q312 66 328 54 L352 66 L342 94 L332 90 V146 H292 V90 L282 94 Z', '#fca5a5', '#991b1b', 3), 'Bạn nhỏ nhắm mắt, trước mặt là một cái áo.', 'A child with eyes closed, a shirt in front.');
  FIG.cup = fig(200, cup(200, 124, 1.6, true), 'Cốc nước đang bốc hơi.', 'A steaming cup.');
  FIG.dust = fig(200, face(240, 106, 1.5) + [[70, 70], [98, 92], [60, 112], [112, 60], [130, 104], [90, 130]].map(function (p) { return dot(p[0], p[1], 4, '#a16207', '#713f12'); }).join('') + path('M36 84 H140 M30 104 H120 M44 142 H132', 'none', '#94a3b8', 3), 'Gió thổi bụi bay tới mặt một bạn nhỏ.', 'Wind blows dust towards a child\'s face.');
  FIG.later = (function () {
    var panel = function (x, vi, en, sx, sy, k, len) { return '<g data-panel="' + k + '">' + box(x, 48, 182, 128, V.DAY, INK, 0) + box(x, 142, 182, 34, '#86efac', INK, 0) + sun(sx, sy, 14) + (len ? shadow(x + 91, 164, len) : tx(x + 132, 138, '?', 40)) + V.kid(x + 91, 128, 0.85) + sw(x + 91, 34, vi, en, 26) + '</g>'; };
    return fig(190, panel(12, 'Buổi trưa', 'Midday', 62, 78, 'noon', 24) + panel(206, 'Buổi chiều', 'Afternoon', 238, 120, 'late', 0), 'Hai tranh. Buổi trưa: Mặt Trời ở cao, bóng bạn nhỏ ngắn. Buổi chiều: Mặt Trời xuống thấp, chỗ cái bóng ghi dấu hỏi.', 'Two pictures. Midday: the Sun is high and the shadow is short. Afternoon: the Sun is low and the shadow is a question mark.');
  })();
  FIG.window = fig(210, box(4, 4, 392, 202, '#fef3c7', 'none', 12) + box(120, 26, 160, 124, V.DAY, '#92400e', 4) + sun(200, 112, 20) + box(108, 150, 184, 14, '#b45309', '#92400e', 3) + sw(200, 194, 'Sáng sớm', 'Early morning', 26), 'Sáng sớm, nhìn qua cửa sổ thấy Mặt Trời vừa lên.', 'Early morning. The Sun has just come up outside the window.');
  FIG.cloud = fig(200, box(4, 4, 392, 192, V.DARK, 'none', 12) + star(60, 52, 9) + star(338, 46, 9) + star(350, 140, 9) + star(48, 150, 9) + '<circle cx="176" cy="82" r="34" fill="#fde68a"/>' + cloud(208, 108, 1.5), 'Trời đêm, một đám mây lớn đang che dần Mặt Trăng.', 'A night sky. A big cloud is covering the Moon.');
  FIG.dusk = (function () {
    var panel = function (x, vi, en, sky, inner) { return box(x, 48, 182, 124, sky, INK, 0) + inner + sw(x + 91, 34, vi, en, 26); };
    return fig(186, panel(12, 'Chập tối', 'Dusk', '#6d5a9c', star(92, 92, 12)) + panel(206, 'Tối hẳn', 'Fully dark', V.DARK, tx(297, 130, '?', 56, '#fff')), 'Hai tranh bầu trời: chập tối có một ngôi sao, tối hẳn ghi dấu hỏi.', 'Two skies: one star at dusk, a question mark when it is fully dark.');
  })();

  var ALL = [
    q('s1-sn-organs-tt1', 'real-world', 's1-senses', 1, 'Con biết đèn đang đỏ hay xanh nhờ gì?', 'What tells you if the light is red or green?', [
      o('Mắt', 'Eyes', 'Đúng rồi! Mắt nhìn thấy màu sắc.', 'Right! Eyes see colours.', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')),
      o('Tai', 'Ears', 'Tai nghe được tiếng xe. Màu đèn là thứ để nhìn hay để nghe?', 'Ears hear the cars. Is a colour something to see or to hear?', pic(V.ear(80, 60, 1.5), 'Cái tai.', 'An ear.')) // lỗi: lẫn nhìn với nghe
    ], 'Mắt nhìn màu. Qua đường, con đi cùng người lớn nhé.', 'Eyes see colours. Always cross the road with a grown-up.', FIG.traffic),
    q('s1-sn-organs-tt2', 'real-world', 's1-senses', 0, 'Nam nhắm mắt lại. Nam có nhìn thấy màu áo không?', 'Nam closes both eyes. Can Nam see the colour of the shirt?', [
      o('Không thấy', 'No', 'Đúng rồi! Nhắm mắt thì ánh sáng không vào mắt được.', 'Right! With eyes closed, light cannot get in.', pic(face(80, 62, 1, true), 'Bạn nhỏ nhắm mắt.', 'A child with eyes closed.')),
      o('Vẫn thấy', 'Yes', 'Con thử nhắm mắt rồi xem còn thấy áo của mình không nhé.', 'Try closing your eyes. Do you still see your own shirt?', pic(face(80, 62, 1), 'Bạn nhỏ mở mắt.', 'A child with eyes open.')) // lỗi: tưởng nhớ màu là nhìn thấy
    ], 'Muốn nhìn thấy, con mở mắt và cần có ánh sáng.', 'To see, you need open eyes and some light.', FIG.shut),
    q('s1-sn-safe-tt1', 'real-world', 's1-senses', 1, 'Cốc nước còn bốc hơi nóng. Con làm gì?', 'The cup is still steaming hot. What do you do?', [
      o('Chờ nguội', 'Let it cool', 'Đúng rồi! Nước nguội bớt thì không làm bỏng lưỡi.', 'Right! Cooler water will not burn your tongue.', pic(cup(80, 62, 1.3), 'Cốc nước không còn bốc hơi.', 'A cup with no steam.')),
      o('Uống ngay', 'Drink now', 'Nước nóng làm bỏng lưỡi, bỏng miệng. Con nên đợi điều gì trước?', 'Hot water burns your tongue and mouth. What should happen first?', pic(cup(80, 78, 1, true), 'Cốc nước đang bốc hơi.', 'A steaming cup.')) // lỗi: không để ý hơi nóng
    ], 'Thấy bốc hơi là còn nóng. Con nhờ người lớn thử giúp.', 'Steam means it is hot. Ask a grown-up to check it.', FIG.cup),
    q('s1-sn-safe-tt2', 'real-world', 's1-senses', 0, 'Bụi bay vào mắt. Con làm gì?', 'Dust blows into your eye. What do you do?', [
      o('Gọi người lớn', 'Call a grown-up', 'Đúng rồi! Người lớn sẽ giúp con rửa mắt bằng nước sạch.', 'Right! A grown-up will help you rinse it with clean water.', pic(V.kid(48, 64, 0.8) + V.kid(108, 54, 1.25), 'Bạn nhỏ đứng cạnh người lớn.', 'A child beside a grown-up.')),
      o('Lấy tay dụi', 'Rub it by hand', 'Dụi thì mắt càng đau và đỏ. Con nghĩ xem ai giúp được con nhé.', 'Rubbing makes it sore and red. Who could help you?', pic(V.palm(80, 66, 1.3), 'Bàn tay.', 'A hand.')) // lỗi: dụi cho bụi ra
    ], 'Không dụi mắt. Mắt rất dễ bị xước.', 'Do not rub. Eyes scratch easily.', FIG.dust),
    q('s1-sk-sun-tt1', 'what-if', 's1-sky', 0, 'Trưa bóng con ngắn. Chiều muộn bóng con thế nào?', 'Your shadow is short at midday. What about late afternoon?', [
      o('Dài ra', 'Longer', 'Đúng rồi! Mặt Trời xuống thấp thì bóng dài.', 'Right! A low Sun makes a long shadow.', pic(V.kid(44, 62, 0.9) + shadow(44, 100, 96), 'Bạn nhỏ có bóng dài.', 'A child with a long shadow.')),
      o('Vẫn ngắn', 'Still short', 'Bóng ngắn khi Mặt Trời ở trên cao. Chiều muộn Mặt Trời ở đâu nhỉ?', 'Shadows are short when the Sun is high. Where is it late in the day?', pic(V.kid(76, 62, 0.9) + shadow(76, 100, 24), 'Bạn nhỏ có bóng ngắn.', 'A child with a short shadow.')) // lỗi: tưởng bóng không đổi
    ], 'Mặt Trời ở cao thì bóng ngắn, xuống thấp thì bóng dài.', 'High Sun, short shadow. Low Sun, long shadow.', FIG.later),
    q('s1-sk-sun-tt2', 'real-world', 's1-sky', 1, 'Sáng sớm, cửa sổ này đón nắng. Cửa sổ ở phía nào?', 'Early sunshine comes in this window. Which side is it on?', [
      o('Phía đông', 'East side', 'Đúng rồi! Buổi sáng Mặt Trời mọc ở phía này.', 'Right! The Sun rises on this side in the morning.', pic(V.house(80, 104, 0.95) + sun(134, 72, 12) + sw(80, 24, 'đông', 'east', 24), 'Mặt Trời ở phía đông ngôi nhà.', 'The Sun to the east of a house.')),
      o('Phía tây', 'West side', 'Phía này có nắng lúc chiều muộn. Con nhớ xem buổi sáng Mặt Trời mọc ở đâu.', 'This side gets late afternoon sun. Where does the Sun rise in the morning?', pic(V.house(80, 104, 0.95) + sun(26, 72, 12) + sw(80, 24, 'tây', 'west', 24), 'Mặt Trời ở phía tây ngôi nhà.', 'The Sun to the west of a house.')) // lỗi: lẫn mọc với lặn
    ], 'Sáng mọc đằng đông, chiều lặn đằng tây.', 'The Sun rises in the east and sets in the west.', FIG.window),
    q('s1-sk-night-tt1', 'real-world', 's1-sky', 1, 'Đang ngắm trăng thì mây che kín. Trăng ở đâu?', 'You are watching the Moon and clouds cover it. Where is the Moon?', [
      o('Sau đám mây', 'Behind the cloud', 'Đúng rồi! Mây trôi qua, con lại thấy trăng.', 'Right! When the cloud drifts away you see it again.', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + '<circle cx="66" cy="44" r="20" fill="#fde68a"/>' + cloud(86, 68, 0.9), 'Mây che một phần Mặt Trăng.', 'A cloud partly over the Moon.')),
      o('Biến mất rồi', 'It has vanished', 'Không thấy chưa chắc là hết. Con nghĩ xem cái gì đang che trăng nhé.', 'Not seeing it does not mean it is gone. What is in the way?', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + star(48, 42, 9) + star(108, 70, 9), 'Trời đêm chỉ có sao.', 'A night sky with stars only.')) // lỗi: không thấy là không còn
    ], 'Trăng vẫn ở trên trời, chỉ bị mây che.', 'The Moon is still in the sky, just hidden by cloud.', FIG.cloud),
    q('s1-sk-night-tt2', 'what-if', 's1-sky', 0, 'Chập tối có một ngôi sao. Trời tối hẳn, con thấy sao thế nào?', 'One star shows at dusk. When it is fully dark, what do you see?', [
      o('Nhiều sao hơn', 'More stars', 'Đúng rồi! Trời càng tối, sao càng dễ thấy.', 'Right! The darker the sky, the easier stars are to see.', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + star(40, 40, 9) + star(84, 30, 9) + star(122, 52, 9) + star(58, 82, 9) + star(104, 90, 9), 'Trời tối có nhiều sao.', 'A dark sky with many stars.')),
      o('Không còn sao', 'No stars', 'Con nhớ xem ban ngày hay ban đêm mới dễ thấy sao nhé.', 'Think. When is it easier to see stars, by day or by night?', pic(box(8, 8, 144, 104, V.DARK, INK, 10), 'Trời tối trống trơn.', 'An empty dark sky.')) // lỗi: tưởng tối thì không nhìn thấy gì
    ], 'Trời quang và tối hẳn thì con thấy nhiều sao.', 'When it is clear and fully dark, many stars show.', FIG.dusk)
  ];

  KL.tnxh1UngDung1Drills = [
    { id: 'tnxh1-ud-giac-quan-bau-troi', title: { vi: 'Tự nhiên và Xã hội 1 · Giác quan và bầu trời trong đời thực', en: 'Nature and Society 1 · Senses and sky in real life' }, goal: GOAL,
      levels: [lv('s1-sn-organs', 'Năm giác quan', 'The five senses'), lv('s1-sn-safe', 'Giữ an toàn cho giác quan', 'Keeping the senses safe'), lv('s1-sk-sun', 'Mặt Trời và cái bóng', 'The Sun and shadows'), lv('s1-sk-night', 'Ban ngày, ban đêm', 'Day and night')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1UngDung1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
