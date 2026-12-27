/* Tự nhiên và Xã hội 1 trong đời thực, phần 2: 4 kĩ năng s1-*, mỗi kĩ năng 2 câu (-tt3, -tt4), 8 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-senses, lessons/s1-sky.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-ket-hop.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, sun = V.sun, star = V.star, INK = V.INK;
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu mới, dùng điều đã học vào việc thật.', en: 'Two new questions per skill, using it in real life.' };
  function face(x, y, s, shut) {
    var e = function (dx) { return shut ? path('M' + (dx - 9) + ' -6 Q' + dx + ' 4 ' + (dx + 9) + ' -6', 'none', INK, 3.5) : dot(dx, -5, 7, '#fff', INK) + '<circle cx="' + dx + '" cy="-5" r="3.4" fill="' + INK + '"/>'; };
    return g(x, y, s, dot(0, 0, 42, '#fcd9b6', '#9a3412') + path('M-42 -8 Q-30 -56 0 -50 Q30 -56 42 -8 Q20 -30 0 -28 Q-20 -30 -42 -8 Z', INK, INK, 2) + e(-16) + e(16) + path('M-10 20 Q0 26 10 20', 'none', '#9a3412', 3.5));
  }
  function nose(x, y, s) { return g(x, y, s, path('M0 -30 C-4 -10 -16 6 -18 14 C-20 24 -8 26 0 22 C8 26 20 24 18 14 C16 6 4 -10 0 -30 Z', '#fcd9b6', '#9a3412', 4) + '<circle cx="-7" cy="18" r="3" fill="#9a3412"/><circle cx="7" cy="18" r="3" fill="#9a3412"/>'); }
  function towel(x, y, s) { return g(x, y, s, box(-46, -30, 92, 60, '#a7f3d0', '#065f46', 14) + path('M-46 -8 H46 M-46 12 H46', 'none', '#065f46', 3)); }
  function bottle(x, y, s) { return g(x, y, s, box(-10, -48, 20, 16, '#475569', INK, 3) + path('M-10 -32 H10 V-20 Q28 -12 28 4 V44 H-28 V4 Q-28 -12 -10 -20 Z', '#e0f2fe', INK, 3) + path('M-28 10 H28 V44 H-28 Z', '#a3e635', INK, 2)); }
  function book(x, y, s) { return g(x, y, s, path('M0 -14 Q-20 -26 -42 -18 V20 Q-20 12 0 24 Q20 12 42 20 V-18 Q20 -26 0 -14 Z', '#fff', INK, 3) + path('M0 -14 V24 M-32 -6 L-10 -4 M-32 4 L-10 6 M32 -6 L10 -4 M32 4 L10 6', 'none', '#475569', 2.5)); }
  function cloud(x, y, s) { return g(x, y, s, path('M-46 18 Q-66 14 -58 -6 Q-50 -24 -30 -18 Q-20 -42 6 -32 Q28 -40 36 -16 Q60 -16 58 4 Q56 20 38 18 Z', '#cbd5e1', '#475569', 3)); }
  function pole(x, y, len, k) { return '<g data-pole="' + k + '">' + '<ellipse data-part="shadow" cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + len / 2 + '" ry="5" fill="#475569" opacity="0.55"/>' + ln(x, y, x, y - 82, '#92400e', 6) + path('M' + x + ' ' + (y - 82) + ' H' + (x + 34) + ' V' + (y - 58) + ' H' + x + ' Z', '#ef4444', '#7f1d1d', 2.5) + '</g>'; }
  function num(n) { return pic(tx(80, 82, n, 64), 'Số ' + n + '.', 'The number ' + n + '.'); }

  var FIG = {};
  FIG.touch = fig(200, face(96, 108, 1.4, true) + V.palm(236, 128, 1.2) + towel(330, 118, 1) + arr(264, 60, 312, 78), 'Bạn nhỏ nhắm mắt, đưa tay sờ vào cái khăn.', 'A child with eyes closed reaches out to touch a towel.');
  FIG.rain = fig(200, box(4, 4, 392, 192, '#334155', 'none', 12) + V.kid(90, 120, 1.3) + sw(270, 80, 'tí tách', 'pit pat', 30).replace(/fill="#0f172a"/g, 'fill="#fff"') + sw(290, 136, 'tí tách', 'pit pat', 30).replace(/fill="#0f172a"/g, 'fill="#fff"'), 'Bạn nhỏ trong phòng tối, bên ngoài có tiếng tí tách.', 'A child in a dark room. There is a pit-pat sound outside.');
  FIG.bottle = fig(200, box(40, 156, 320, 16, '#b45309', '#92400e', 3) + bottle(200, 108, 1.05) + tx(200, 142, '?', 30), 'Một cái lọ đựng nước màu xanh trên bàn, không có nhãn.', 'A bottle of green liquid on a table. It has no label.');
  FIG.read = fig(190, V.kid(130, 100, 1.4) + book(260, 104, 1.3), 'Bạn nhỏ và một quyển sách đang mở.', 'A child and an open book.');
  FIG.poles = fig(200, box(4, 130, 392, 66, '#bbf7d0', 'none', 12) + pole(72, 146, 22, 1) + pole(232, 146, 130, 2) + sw(84, 184, 'Tranh 1', 'Picture 1', 24) + sw(296, 184, 'Tranh 2', 'Picture 2', 24), 'Cùng một cột cờ ở hai lúc. Tranh 1 bóng ngắn, Tranh 2 bóng dài.', 'The same flagpole at two times. Its shadow is short in Picture 1 and long in Picture 2.');
  FIG.sunset = fig(200, box(4, 4, 392, 140, '#fdba74', 'none', 12) + box(4, 136, 392, 60, '#86efac', 'none', 12) + sun(78, 116, 18) + V.house(220, 142, 0.9) + sw(78, 180, 'phía tây', 'west', 24), 'Chiều muộn, Mặt Trời xuống thấp ở phía tây ngôi nhà.', 'Late afternoon. The Sun is low, to the west of a house.');
  FIG.day = fig(190, box(4, 4, 392, 182, V.DAY, 'none', 12) + '<circle data-part="pale" cx="280" cy="66" r="26" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><circle cx="272" cy="60" r="5" fill="#cbd5e1"/><circle cx="288" cy="74" r="4" fill="#cbd5e1"/>' + V.house(110, 176, 1.1), 'Ban ngày trời xanh, trên cao có một hình tròn trắng mờ.', 'A blue daytime sky with a pale white circle high up.');

  var ALL = [
    q('s1-sn-organs-tt3', 'real-world', 's1-senses', 0, 'Nhắm mắt sờ khăn. Con biết khăn mềm nhờ gì?', 'Eyes closed, you touch a towel. What tells you it is soft?', [
      o('Da', 'Skin', 'Đúng rồi! Da cho con biết mềm hay cứng.', 'Right! Skin tells you soft or hard.', pic(V.palm(80, 66, 1.3), 'Bàn tay.', 'A hand.')),
      o('Mũi', 'Nose', 'Mũi để ngửi mùi. Con vừa ngửi khăn hay vừa chạm vào khăn?', 'Noses are for smells. Did you smell the towel or touch it?', pic(nose(80, 60, 1.5), 'Cái mũi.', 'A nose.')) // lỗi: lẫn ngửi với chạm
    ], 'Da biết ấm, lạnh, mềm, cứng khi con chạm vào.', 'Skin feels warm, cold, soft and hard when you touch.', FIG.touch),
    q('s1-sn-organs-tt4', 'real-world', 's1-senses', 1, 'Phòng tối, con vẫn biết trời đang mưa. Nhờ gì?', 'The room is dark, but you know it is raining. What tells you?', [
      o('Tai', 'Ears', 'Đúng rồi! Tai nghe tiếng mưa rơi tí tách.', 'Right! Ears hear the rain going pit pat.', pic(V.ear(80, 60, 1.5), 'Cái tai.', 'An ear.')),
      o('Mắt', 'Eyes', 'Mắt cần có ánh sáng mới thấy. Trong tranh có gì để nghe không?', 'Eyes need light to see. Is there something to hear in the picture?', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')) // lỗi: tưởng tối vẫn nhìn được
    ], 'Tối thì mắt không thấy, nhưng tai vẫn nghe được.', 'Eyes cannot see in the dark, but ears still hear.', FIG.rain),
    q('s1-sn-safe-tt3', 'real-world', 's1-senses', 1, 'Lọ nước này lạ lắm. Con làm gì?', 'You do not know what is in this bottle. What do you do?', [
      o('Hỏi người lớn', 'Ask a grown-up', 'Đúng rồi! Người lớn xem giúp con thì an toàn.', 'Right! It is safe when a grown-up checks it.', pic(V.kid(48, 64, 0.8) + V.kid(108, 54, 1.25), 'Bạn nhỏ đứng cạnh người lớn.', 'A child beside a grown-up.')),
      o('Ngửi thử xem', 'Have a sniff', 'Mùi lạ có thể làm hại mũi con. Ai giúp con xem lọ này được nhỉ?', 'A strange smell could hurt your nose. Who could check it for you?', pic(nose(80, 60, 1.5), 'Cái mũi.', 'A nose.')) // lỗi: tưởng ngửi thì không sao
    ], 'Đồ lạ thì con không ngửi, không nếm, không chạm.', 'Do not smell, taste or touch things you do not know.', FIG.bottle),
    q('s1-sn-safe-tt4', 'real-world', 's1-senses', 0, 'Con đọc sách ở đâu thì mắt đỡ mỏi?', 'Where can you read so your eyes do not get tired?', [
      o('Chỗ đủ sáng', 'A bright spot', 'Đúng rồi! Đủ sáng thì mắt nhìn chữ dễ dàng.', 'Right! With enough light, words are easy to see.', pic(book(80, 78, 0.9) + dot(80, 28, 13, '#fde047', '#a16207') + path('M52 28 H60 M100 28 H108 M60 10 L66 15 M100 10 L94 15', 'none', '#a16207', 3), 'Quyển sách dưới đèn sáng.', 'A book under a bright lamp.')),
      o('Chỗ hơi tối', 'A dim spot', 'Ở đó con có thấy rõ chữ không? Mắt cần gì để nhìn nhỉ?', 'Can you see the words well there? What do eyes need to see?', pic(box(8, 8, 144, 104, '#64748b', INK, 10) + book(80, 66, 0.9), 'Quyển sách ở chỗ tối.', 'A book in a dim place.')) // lỗi: thấy lờ mờ là đủ
    ], 'Mắt cần ánh sáng. Đọc chỗ tối thì mắt nhanh mỏi.', 'Eyes need light. Reading in dim light tires them quickly.', FIG.read),
    q('s1-sk-sun-tt3', 'explain', 's1-sky', 1, 'Tranh nào là buổi trưa?', 'Which picture is midday?', [
      o('Tranh 1', 'Picture 1', 'Đúng rồi! Trưa Mặt Trời lên cao nên bóng ngắn.', 'Right! At midday the Sun is high, so the shadow is short.', num(1)),
      o('Tranh 2', 'Picture 2', 'Bóng ở đây dài lắm. Con nhớ xem bóng dài khi Mặt Trời cao hay thấp.', 'This shadow is very long. Is the Sun high or low when shadows are long?', num(2)) // lỗi: tưởng nắng to thì bóng dài
    ], 'Buổi trưa bóng ngắn nhất. Sáng và chiều bóng dài.', 'Shadows are shortest at midday and long in the morning and afternoon.', FIG.poles),
    q('s1-sk-sun-tt4', 'what-if', 's1-sky', 0, 'Mặt Trời đang lặn. Sáng mai Mặt Trời mọc ở phía nào?', 'The Sun is setting. On which side will it rise tomorrow morning?', [
      o('Phía đông', 'East side', 'Đúng rồi! Sáng nào Mặt Trời cũng mọc ở phía này.', 'Right! The Sun rises on this side every morning.', pic(V.house(80, 104, 0.95) + sun(134, 72, 12) + sw(80, 24, 'đông', 'east', 24), 'Mặt Trời ở phía đông ngôi nhà.', 'The Sun to the east of a house.')),
      o('Phía tây', 'West side', 'Đây là chỗ Mặt Trời đang lặn. Mọc và lặn có ở cùng một phía không?', 'This is where it is setting. Does it rise and set on the same side?', pic(V.house(80, 104, 0.95) + sun(26, 72, 12) + sw(80, 24, 'tây', 'west', 24), 'Mặt Trời ở phía tây ngôi nhà.', 'The Sun to the west of a house.')) // lỗi: tưởng mọc lại ở chỗ vừa lặn
    ], 'Chiều lặn đằng tây, sáng hôm sau lại mọc đằng đông.', 'It sets in the west and rises in the east the next morning.', FIG.sunset),
    q('s1-sk-night-tt3', 'real-world', 's1-sky', 1, 'Con muốn ngắm sao. Đêm nào dễ thấy hơn?', 'You want to see stars. Which night is better?', [
      o('Đêm quang mây', 'A clear night', 'Đúng rồi! Không có mây che thì con thấy nhiều sao.', 'Right! With no clouds in the way, you see many stars.', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + star(40, 40, 9) + star(84, 30, 9) + star(122, 52, 9) + star(58, 82, 9) + star(104, 90, 9), 'Trời đêm không mây.', 'A night sky without clouds.')),
      o('Đêm nhiều mây', 'A cloudy night', 'Mây ở giữa con và các ngôi sao. Con có nhìn xuyên qua mây được không?', 'Clouds are between you and the stars. Can you see through them?', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + cloud(58, 50, 0.7) + cloud(104, 82, 0.7), 'Trời đêm đầy mây.', 'A night sky full of clouds.')) // lỗi: tưởng cứ đêm là thấy sao
    ], 'Sao vẫn ở trên trời, nhưng mây che thì con không thấy.', 'The stars are still there, but clouds hide them.'),
    q('s1-sk-night-tt4', 'explain', 's1-sky', 0, 'Ban ngày có hình tròn mờ trên trời. Đó là gì?', 'There is a pale circle in the daytime sky. What is it?', [
      o('Mặt Trăng', 'The Moon', 'Đúng rồi! Có hôm con thấy trăng cả ban ngày.', 'Right! Some days you can see it in the daytime too.', pic('<circle cx="80" cy="60" r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/><circle cx="70" cy="52" r="6" fill="#cbd5e1"/><circle cx="92" cy="70" r="5" fill="#cbd5e1"/>', 'Mặt Trăng tròn.', 'A round Moon.')),
      o('Mặt Trời', 'The Sun', 'Mặt Trời rất chói. Hình tròn trong tranh chói hay mờ?', 'The Sun is very bright. Is the circle in the picture bright or pale?', pic(sun(80, 60, 24), 'Mặt Trời.', 'The Sun.')) // lỗi: tưởng ban ngày chỉ có Mặt Trời
    ], 'Có hôm trăng hiện mờ trên trời xanh.', 'On some days the Moon shows faintly in a blue sky.', FIG.day)
  ];

  KL.tnxh1UngDung2Drills = [
    { id: 'tnxh1-ud2-giac-quan-bau-troi', title: { vi: 'Tự nhiên và Xã hội 1 · Giác quan và bầu trời trong đời thực, phần 2', en: 'Nature and Society 1 · Senses and sky in real life, part 2' }, goal: GOAL,
      levels: [lv('s1-sn-organs', 'Năm giác quan', 'The five senses'), lv('s1-sn-safe', 'Giữ an toàn cho giác quan', 'Keeping the senses safe'), lv('s1-sk-sun', 'Mặt Trời và cái bóng', 'The Sun and shadows'), lv('s1-sk-night', 'Ban ngày, ban đêm', 'Day and night')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1UngDung2Drills };
})(typeof window !== 'undefined' ? window : globalThis);
