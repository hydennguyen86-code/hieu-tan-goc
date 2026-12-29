/* Tự nhiên và Xã hội 1, nói thế có đúng không và chọn cách làm: 4 kĩ năng s1-*, mỗi kĩ năng 2 câu (-tt5, -tt6), 8 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-senses, lessons/s1-sky.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * An toàn: không chọc vật vào tai, không rọi đèn vào mắt, không nhìn thẳng Mặt Trời.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-uoc-luong.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, sun = V.sun, star = V.star, INK = V.INK;
  var GOAL = { vi: 'Bạn nói thế có đúng không? Làm cách nào thì đúng? Con nghĩ rồi chọn nhé.', en: 'Is it right? Which way works? Think, then choose.' };
  function face(x, y, s) {
    return g(x, y, s, dot(0, 0, 42, '#fcd9b6', '#9a3412') + path('M-42 -8 Q-30 -56 0 -50 Q30 -56 42 -8 Q20 -30 0 -28 Q-20 -30 -42 -8 Z', INK, INK, 2) + [-16, 16].map(function (d) { return dot(d, -5, 7, '#fff', INK) + '<circle cx="' + d + '" cy="-5" r="3.4" fill="' + INK + '"/>'; }).join('') + path('M-10 20 Q0 26 10 20', 'none', '#9a3412', 3.5) + box(-58, -14, 24, 34, '#fcd9b6', '#9a3412', 10) + box(34, -14, 24, 34, '#fcd9b6', '#9a3412', 10));
  }
  function gift(x, y) { return g(x, y, 1, box(-50, -34, 100, 74, '#f9a8d4', '#9d174d', 6) + path('M0 -34 V40 M-50 0 H50', 'none', '#9d174d', 6) + path('M0 -34 Q-26 -62 -30 -40 Q-22 -32 0 -34 Q26 -62 30 -40 Q22 -32 0 -34 Z', '#fbcfe8', '#9d174d', 3), 'gift'); }
  function bell(x, y, s) { return g(x, y, s, path('M-20 14 Q-16 4 -16 -6 Q-14 -24 0 -26 Q14 -24 16 -6 Q16 4 20 14 Z', '#fde047', '#a16207', 3) + dot(0, 20, 5, '#a16207', '#a16207')); }
  function torch(x, y, s) { return g(x, y, s, box(-46, -9, 46, 18, '#475569', INK, 4) + path('M0 -9 L18 -18 V18 L0 9 Z', '#94a3b8', INK, 3) + path('M22 -18 L74 -40 V40 L22 18 Z', '#fef08a', '#eab308', 2)); }
  function tree(x, y, len) { return '<ellipse data-part="shadow" cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + len / 2 + '" ry="6" fill="#475569" opacity="0.55"/>' + box(x - 5, y - 38, 10, 38, '#b45309', '#92400e', 2) + dot(x, y - 52, 22, '#4ade80', '#166534'); }
  function stick(x, y) { return ln(x, y, x + 44, y - 20, '#92400e', 6); }
  function lamp(x, y) { return ln(x, y, x, y - 78, '#cbd5e1', 5) + path('M' + x + ' ' + (y - 78) + ' H' + (x + 24), 'none', '#cbd5e1', 5) + dot(x + 26, y - 70, 10, '#fde047', '#a16207') + path('M' + (x + 16) + ' ' + (y - 58) + ' L' + (x + 2) + ' ' + (y - 34) + ' M' + (x + 26) + ' ' + (y - 56) + ' V' + (y - 30) + ' M' + (x + 36) + ' ' + (y - 58) + ' L' + (x + 50) + ' ' + (y - 34), 'none', '#fde047', 3); }
  function pale(x, y, r) { return '<circle data-part="pale" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>'; }
  function day(x, m) { return box(x, 36, 42, 48, V.DAY, INK, 4) + (m ? pale(x + 21, 58, 9) : ''); }

  var FIG = {};
  FIG.ears = fig(200, face(110, 108, 1.5) + dot(300, 108, 36, '#ef4444', '#7f1d1d') + path('M266 108 H334', 'none', '#7f1d1d', 3) + arr(200, 108, 252, 108), 'Bạn nhỏ lấy tay bịt hai tai và nhìn quả bóng đỏ.', 'A child with hands over both ears looks at a red ball.');
  FIG.gifts = fig(190, gift(110, 100) + gift(290, 100), 'Hai hộp quà đóng kín, giống hệt nhau.', 'Two closed gift boxes that look just the same.');
  FIG.torch = fig(190, box(4, 4, 392, 182, '#e2e8f0', 'none', 12) + V.kid(66, 100, 1.4) + torch(150, 96, 1.2) + V.kid(330, 100, 1.4, -1), 'Một bạn cầm đèn pin rọi vào mặt bạn khác.', 'One child shines a torch at another child’s face.');
  FIG.itch = fig(190, V.ear(150, 96, 2.2) + path('M218 60 q12 -12 24 0 M224 92 q12 -12 24 0 M218 124 q12 -12 24 0', 'none', '#dc2626', 4) + tx(312, 116, '?', 60), 'Cái tai bị ngứa.', 'An itchy ear.');
  FIG.morning = fig(200, box(4, 4, 392, 146, V.DAY, 'none', 12) + box(4, 140, 392, 56, '#86efac', 'none', 12) + sun(352, 110, 15) + '<g transform="translate(400 0) scale(-1 1)">' + tree(180, 158, 170) + '</g>', 'Sáng sớm, Mặt Trời xuống thấp ở bên phải, bóng cây rất dài.', 'Early morning. The Sun is low on the right and the tree has a very long shadow.');
  FIG.where = fig(200, box(4, 130, 392, 66, '#bbf7d0', 'none', 12) + V.kid(140, 104, 1.4) + tx(290, 90, '?', 60), 'Bạn nhỏ đứng ngoài sân nắng, bên cạnh là dấu hỏi.', 'A child in a sunny yard next to a question mark.');
  FIG.street = fig(200, box(4, 4, 392, 192, V.DARK, 'none', 12) + star(60, 34, 7) + star(204, 26, 7) + star(340, 40, 7) + V.house(200, 176, 1, true) + lamp(76, 176) + lamp(300, 176), 'Phố buổi tối, trời đen có sao, đèn đường sáng.', 'A street in the evening: dark sky with stars, street lamps on.');
  FIG.look = fig(190, box(4, 4, 392, 182, V.DAY, 'none', 12) + V.kid(120, 116, 1.5) + tx(280, 110, '?', 60), 'Bạn nhỏ đứng dưới trời xanh ban ngày, trên trời có dấu hỏi.', 'A child under a blue daytime sky with a question mark in it.');

  var ALL = [
    q('s1-sn-organs-tt5', 'explain', 's1-senses', 0, 'Bi bịt hai tai. Bi nói: “Mình vẫn thấy quả bóng.” Đúng không?', 'Bi covers both ears and says: “I can still see the ball.” Is that right?', [
      o('Đúng, mắt vẫn nhìn', 'Yes, eyes still see', 'Đúng rồi! Bịt tai thì mắt vẫn mở.', 'Right! Covering your ears leaves your eyes open.', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')),
      o('Sai, phải dùng tai mới thấy', 'No, you see with your ears', 'Con bịt nhẹ hai tai rồi nhìn quanh. Con có thấy đồ vật không?', 'Gently cover your ears and look around. Can you see things?', pic(V.ear(80, 60, 1.5), 'Cái tai.', 'An ear.')) // lỗi: lẫn việc của tai và mắt
    ], 'Tai để nghe, mắt để nhìn. Bịt tai thì con chỉ khó nghe.', 'Ears hear and eyes see. With covered ears it is only hard to hear.', FIG.ears),
    q('s1-sn-organs-tt6', 'real-world', 's1-senses', 1, 'Một hộp có cái chuông. Không mở hộp, tìm hộp đó thế nào?', 'One box has a bell in it. How do you find it with the boxes shut?', [
      o('Lắc nhẹ rồi nghe', 'Shake it and listen', 'Đúng rồi! Hộp nào kêu thì có chuông.', 'Right! The box that rings has the bell.', pic(bell(56, 60, 1.3) + V.ear(118, 60, 1.2), 'Cái chuông và cái tai.', 'A bell and an ear.')),
      o('Nhìn thật kĩ vỏ hộp', 'Look hard at the box', 'Hai cái hộp trông giống hệt nhau. Nhìn thì có khác gì không?', 'The two boxes look just the same. Can looking help?', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')) // lỗi: chỉ nghĩ tới mắt
    ], 'Mắt không thấy bên trong hộp, nhưng tai nghe được tiếng chuông.', 'Eyes cannot see inside, but ears can hear the bell.', FIG.gifts),
    q('s1-sn-safe-tt5', 'find-error', 's1-senses', 1, 'Tí rọi đèn pin vào mắt bạn. Tí nói: “Không sao đâu.” Đúng không?', 'Ti shines a torch in a friend’s eyes and says: “It does no harm.” Is that right?', [
      o('Sai, mắt bị chói', 'No, it is too bright', 'Đúng rồi! Ánh sáng mạnh làm mắt khó chịu, có thể hại mắt.', 'Right! Strong light is bad for the eyes.', pic(V.eye(80, 60, 1.7), 'Con mắt.', 'An eye.')),
      o('Đúng, đèn mát mà', 'Yes, it is not hot', 'Đèn không nóng nhưng sáng lắm. Mắt bạn có dễ chịu không?', 'It is not hot, but it is very bright. Do those eyes feel good?', pic(torch(66, 60, 1.1), 'Đèn pin đang sáng.', 'A torch that is on.')) // lỗi: không nóng là không hại
    ], 'Không rọi đèn vào mắt mình hay mắt bạn.', 'Never shine a light into anyone’s eyes.', FIG.torch),
    q('s1-sn-safe-tt6', 'real-world', 's1-senses', 0, 'Tai con bị ngứa bên trong. Con làm gì thì an toàn?', 'Your ear itches inside. What is the safe thing to do?', [
      o('Nhờ người lớn xem', 'Ask a grown-up to look', 'Đúng rồi! Người lớn xem giúp con thì an toàn.', 'Right! It is safe when a grown-up checks it.', pic(V.kid(48, 64, 0.8) + V.kid(108, 54, 1.25), 'Bạn nhỏ đứng cạnh người lớn.', 'A child beside a grown-up.')),
      o('Lấy que chọc vào', 'Poke it with a stick', 'Que cứng chọc vào trong tai thì tai có đau không?', 'Could a hard stick hurt the inside of your ear?', pic(V.ear(54, 60, 1.4) + stick(82, 74), 'Cái que và cái tai.', 'A stick and an ear.')) // lỗi: tự gãi bằng que
    ], 'Không cho vật gì vào tai. Ngứa hay đau thì báo người lớn.', 'Put nothing in your ear. If it itches or hurts, tell a grown-up.', FIG.itch),
    q('s1-sk-sun-tt5', 'what-if', 's1-sky', 1, 'Sáng sớm bóng cây dài. Vy nói: “Trưa cũng dài thế.” Đúng không?', 'Early on, the tree’s shadow is long. Vy says: “It will be this long at midday.” Is that right?', [
      o('Sai, trưa bóng ngắn đi', 'No, it gets shorter', 'Đúng rồi! Trưa Mặt Trời lên cao nên bóng ngắn.', 'Right! At midday the Sun is high, so the shadow is short.', pic(tree(70, 104, 30), 'Cái cây có bóng ngắn.', 'A tree with a short shadow.')),
      o('Đúng, bóng vẫn dài thế', 'Yes, it stays this long', 'Từ sáng đến trưa Mặt Trời lên cao dần. Bóng có đứng yên không?', 'The Sun climbs until midday. Does the shadow stay still?', pic(tree(34, 104, 112), 'Cái cây có bóng dài.', 'A tree with a long shadow.')) // lỗi: tưởng bóng không đổi
    ], 'Sáng và chiều bóng dài. Giữa trưa bóng ngắn nhất.', 'Shadows are long in the morning and afternoon, and shortest at midday.', FIG.morning),
    q('s1-sk-sun-tt6', 'real-world', 's1-sky', 0, 'Mặt Trời đang ở phía nào? Con xem cách nào mà không hại mắt?', 'Which side is the Sun on? How can you tell without hurting your eyes?', [
      o('Xem bóng của con', 'Look at your shadow', 'Đúng rồi! Mặt Trời ở phía bên kia, ngược với bóng.', 'Right! The Sun is on the other side from your shadow.', pic('<ellipse data-part="shadow" cx="104" cy="104" rx="44" ry="7" fill="#475569" opacity="0.55"/>' + V.kid(60, 66, 1), 'Bạn nhỏ và cái bóng trên mặt đất.', 'A child and a shadow on the ground.')),
      o('Nhìn qua kẽ tay', 'Look through your fingers', 'Nhìn thẳng Mặt Trời hại mắt lắm. Kẽ tay có che hết nắng không?', 'Looking straight at the Sun hurts eyes. Do fingers block all the light?', pic(sun(112, 40, 15) + V.palm(60, 74, 1.2), 'Bàn tay giơ lên trước Mặt Trời.', 'A hand held up in front of the Sun.')) // lỗi: tưởng kẽ tay che được
    ], 'Bóng nằm ngược phía với Mặt Trời. Xem bóng thì mắt an toàn.', 'Your shadow points away from the Sun, and it is safe to look at.', FIG.where),
    q('s1-sk-night-tt5', 'explain', 's1-sky', 1, 'Trời tối, đèn đường sáng trưng. Hà nói: “Vẫn là ban đêm.” Đúng không?', 'It is dark and the street lamps are bright. Ha says: “It is still night.” Is that right?', [
      o('Đúng, Mặt Trời lặn rồi', 'Yes, the Sun has set', 'Đúng rồi! Đèn sáng nhưng trời vẫn tối.', 'Right! The lamps are on, but the sky is dark.', pic(box(8, 8, 144, 104, V.DARK, INK, 10) + star(40, 40, 9) + star(84, 30, 9) + star(118, 60, 9) + star(62, 82, 9), 'Trời đêm có sao.', 'A night sky with stars.')),
      o('Sai, sáng là ban ngày', 'No, bright means day', 'Phố sáng là nhờ đèn hay nhờ Mặt Trời? Con nhìn bầu trời nhé.', 'Is the street bright from lamps or from the Sun? Look at the sky.', pic(box(8, 8, 144, 104, '#475569', INK, 10) + lamp(66, 102), 'Đèn đường đang sáng.', 'A street lamp that is on.')) // lỗi: cứ sáng là ban ngày
    ], 'Ban ngày có ánh sáng Mặt Trời. Ban đêm người ta phải bật đèn.', 'Daylight comes from the Sun. At night people turn on lamps.', FIG.street),
    q('s1-sk-night-tt6', 'real-world', 's1-sky', 0, 'Ban ngày có khi nào thấy trăng không? Con tìm hiểu cách nào?', 'Can you ever see the Moon in the daytime? How do you find out?', [
      o('Ngắm trời nhiều ngày', 'Watch the sky for days', 'Đúng rồi! Có hôm con thấy trăng mờ trên trời xanh.', 'Right! Some days you see a pale Moon in the blue sky.', pic(day(10, 0) + day(59, 1) + day(108, 0), 'Ba ô trời xanh, một ô có trăng mờ.', 'Three blue skies, one with a pale Moon.')),
      o('Ngắm một ngày là đủ', 'Watch for only one day', 'Hôm nay không thấy, hôm khác có thể thấy không?', 'If it is not there today, could it be there another day?', pic(day(59, 0), 'Một ô trời xanh.', 'One blue sky.')) // lỗi: xem một lần rồi kết luận
    ], 'Trăng có hôm thấy, có hôm không. Khi ngắm, con đừng nhìn Mặt Trời.', 'Some days it is there, some days not. Never look at the Sun.', FIG.look)
  ];

  KL.tnxh1UocLuong1Drills = [
    { id: 'tnxh1-ul-giac-quan-bau-troi', title: { vi: 'Tự nhiên và Xã hội 1 · Bạn nói đúng không? Giác quan và bầu trời', en: 'Nature and Society 1 · Is it right? Senses and sky' }, goal: GOAL,
      levels: [lv('s1-sn-organs', 'Năm giác quan', 'The five senses'), lv('s1-sn-safe', 'Giữ an toàn cho giác quan', 'Keeping the senses safe'), lv('s1-sk-sun', 'Mặt Trời và cái bóng', 'The Sun and shadows'), lv('s1-sk-night', 'Ban ngày, ban đêm', 'Day and night')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1UocLuong1Drills };
})(typeof window !== 'undefined' ? window : globalThis);
