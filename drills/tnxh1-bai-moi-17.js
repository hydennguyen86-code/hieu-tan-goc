/* Tự nhiên và Xã hội 1, luyện thêm cho ba bài (chăm sóc cơ thể; các bộ phận cơ thể; giữ gìn giác quan): 6 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt11, -tt12), 12 câu, 3 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-healthy-body, s1-body-parts, s1-senses-care.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-28.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var moon = V.moon, star = V.star, eye = V.eye;
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function adult(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56'); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function sitter(x, y, s, c) { return g(x, y, s, box(-16, 26, 34, 7, '#a16207', '#78350f', 2) + path('M-11 33 V52 M14 33 V52', 'none', '#78350f', 5) + path('M0 22 H26 V48', 'none', '#1e3a8a', 9) + box(-14, -8, 28, 34, c, '#334155', 9) + arm('M6 2 L26 8') + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="8" cy="-22" r="2" fill="' + INK + '"/>', 'ngoi'); }
  function sportBall(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function specs(x, y, s) { return g(x, y, s, dot(-20, 0, 15, '#e0f2fe', INK) + dot(20, 0, 15, '#e0f2fe', INK) + path('M-5 -2 Q0 -8 5 -2 M-35 -3 L-46 -9 M35 -3 L46 -9', 'none', INK, 4)); }
  function chair(x, y, s) { return g(x, y, s, box(-22, 0, 44, 8, '#d97706', '#78350f', 2) + ln(-18, 8, -18, 44, '#78350f', 6) + ln(18, 8, 18, 44, '#78350f', 6) + box(-24, -46, 8, 50, '#d97706', '#78350f', 2)); }
  function cabbage(x, y, s) { return g(x, y, s, dot(0, 0, 20, '#86efac', '#15803d') + path('M0 16 V-10 M0 4 L-10 -6 M0 4 L10 -6', 'none', '#15803d', 3)); }
  function bread(x, y, s) { return g(x, y, s, path('M-34 10 Q-38 -14 0 -16 Q38 -14 34 10 Q0 20 -34 10 Z', '#fbbf24', '#92400e', 3) + path('M-16 -10 l8 12 M0 -12 l8 12 M16 -10 l8 12', 'none', '#92400e', 3)); }
  function hand(x, y, s) { return g(x, y, s, [-21, -7, 7, 21].map(function (f, i) { return box(f - 6, 20, 12, [24, 32, 30, 22][i], SKIN, EDGE, 6); }).join('') + path('M-26 4 Q-44 14 -38 32', 'none', EDGE, 13) + path('M-26 4 Q-44 14 -38 32', 'none', SKIN, 8) + box(-28, -20, 56, 50, SKIN, EDGE, 12)); }
  function face(x, y, s, extra, mouth) { return g(x, y, s, dot(-58, 6, 11, SKIN, EDGE) + dot(58, 6, 11, SKIN, EDGE) + dot(0, 0, 58, SKIN, EDGE) + path('M-58 -8 Q-54 -66 0 -66 Q54 -66 58 -8 Q36 -44 0 -42 Q-36 -44 -58 -8 Z', INK, INK, 2) + dot(-21, 2, 5, INK) + dot(21, 2, 5, INK) + path('M-4 8 Q-9 20 2 20', 'none', EDGE, 3) + (mouth || path('M-15 32 Q0 44 15 32', 'none', EDGE, 4)) + (extra || '')); }
  function goggles(y) { return '<g data-kinh="' + (y < -10 ? 'tran' : 'mat') + '">' + ln(-60, y, 60, y, '#0369a1', 7) + '<ellipse cx="-22" cy="' + y + '" rx="19" ry="13" fill="#bae6fd" fill-opacity="0.85" stroke="#0369a1" stroke-width="5"/><ellipse cx="22" cy="' + y + '" rx="19" ry="13" fill="#bae6fd" fill-opacity="0.85" stroke="#0369a1" stroke-width="5"/></g>'; }
  function dirt(P) { return P.map(function (p) { return '<ellipse class="obj-ban" cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[2] * 0.6 + '" fill="#92400e" stroke="#451a03" stroke-width="1.5"/>'; }).join(''); }
  function nails(x, y, s, black) { return g(x, y, s, [-21, -7, 7, 21].map(function (f, i) { var b = [24, 32, 30, 22][i] + 14; return '<path d="M' + (f - 5) + ' ' + b + ' V' + (b + 14) + ' Q' + f + ' ' + (b + 21) + ' ' + (f + 5) + ' ' + (b + 14) + ' V' + b + ' Z" fill="#fff1f2" stroke="#9a3412" stroke-width="1.5"/>' + (black ? '<path class="obj-dat" d="M' + (f - 4) + ' ' + (b + 11) + ' Q' + f + ' ' + (b + 19) + ' ' + (f + 4) + ' ' + (b + 11) + ' Z" fill="#292524"/>' : ''); }).join('')); }
  function clipper(x, y, s) { return g(x, y, s, path('M-34 0 L28 -14 L34 -6 L-30 10 Z', '#cbd5e1', '#334155', 3) + path('M-34 10 L30 8 L34 0', 'none', '#334155', 5) + dot(-22, 5, 4, '#334155')); }
  function spray(x, y, s) { return g(x, y, s, box(-16, -6, 32, 42, '#f9a8d4', '#9d174d', 7) + box(-8, -20, 16, 15, '#e2e8f0', '#475569', 3) + [[-30, -20], [-42, -28], [-42, -12]].map(function (p) { return dot(p[0], p[1], 3.5, '#f472b6'); }).join('')); }
  function runKid(x, y, s, shirt, extra) { return kid(x, y, s, shirt, 'M-13 -2 L-27 8', 'M13 -2 L22 -12', 'M-7 26 L-22 40 M7 26 L20 34 L16 48', extra); }
  function tablet(x, y, w, hh) { return box(x - w / 2, y - hh / 2, w, hh, '#1e293b', INK, 6) + box(x - w / 2 + 6, y - hh / 2 + 6, w - 12, hh - 12, '#7dd3fc', '#0369a1', 2) + path('M' + (x - 6) + ' ' + (y - 9) + ' l15 9 l-15 9 Z', '#fff', '#0369a1', 2); }
  function treeFar(x, y, s) { return g(x, y, s, box(-5, 10, 10, 26, '#92400e', '#451a03', 1) + dot(0, -4, 22, '#4ade80', '#166534')); }
  function shades(x, y, s) { return g(x, y, s, box(-32, -9, 28, 20, INK, INK, 7) + box(4, -9, 28, 20, INK, INK, 7) + ln(-32, -5, 32, -5, INK, 5)); }
  function stiff(x, y, s) { return kid(x, y, s, '#4ade80', null, null, 'M-7 26 V56 M7 26 V56', '<g data-goi="thang">' + [-7, 7].map(function (d) { return box(d - 7, 36, 14, 12, '#fdba74', '#9a3412', 2); }).join('') + '</g>'); }
  function noseKid(x, y, s, tilt) { return g(x, y, s, '<g data-dau="' + (tilt < 0 ? 'ngua' : 'cui') + '" transform="rotate(' + tilt + ')">' + box(-12, 26, 24, 24, SKIN, EDGE, 0) + dot(0, 0, 36, SKIN, EDGE) + path('M-36 6 Q-44 -40 0 -42 Q30 -42 34 -14 Q8 -26 -12 -12 Q-16 6 -36 6 Z', INK, INK, 2) + path('M33 -6 L48 6 L33 11 Z', SKIN, EDGE, 3) + dot(19, -8, 3.5, INK) + '<path class="obj-mau" d="M40 11 q6 8 0 12 q-6 -4 0 -12 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>' + ln(22, 21, 31, 20, EDGE, 3) + '</g>' + path('M-34 74 Q-34 44 0 44 Q34 44 34 74 Z', '#60a5fa', '#1e3a8a', 3)); }


  var FIG = {};
  FIG.wipe = fig(190, hand(82, 62, 1.45) + '<g data-tay="sach"></g>' + arr(152, 90, 206, 90) + g(302, 92, 1.9, path('M-22 -36 L-46 -20 L-37 -2 L-26 -8 V38 H26 V-8 L37 -2 L46 -20 L22 -36 Q0 -24 -22 -36 Z', '#fef08a', '#a16207', 2.5) + dirt([[-10, 4, 9], [12, 18, 11], [8, -10, 7], [-13, 27, 8]])),
    'Bàn tay vừa rửa sạch. Mũi tên chỉ sang cái áo dính nhiều vết bùn.', 'A freshly washed hand. An arrow points to a shirt with lots of mud on it.');
  FIG.nails = fig(200, '<g data-mong="dai">' + nails(130, 52, 2.05, true) + hand(130, 52, 2.05) + nails(130, 52, 2.05, true) + '</g>' + arr(222, 90, 258, 90) + box(270, 40, 118, 96, '#fff', '#64748b', 10, ' stroke-dasharray="8 6"') + tx(329, 106, '?', 50),
    'Bàn tay có móng dài. Dưới móng còn đất đen.', 'A hand with long nails. There is black dirt under the nails.');
  FIG.taste = fig(190, box(20, 128, 360, 16, '#d6a36a', '#78350f', 3) + '<ellipse cx="250" cy="116" rx="88" ry="15" fill="#fff" stroke="#475569" stroke-width="3"/>' + '<g data-mon="moi">' + cabbage(222, 94, 0.9) + cabbage(274, 94, 0.9) + '</g>' + kid(96, 92, 1.5, '#f9a8d4', null, 'M13 -2 L30 -14') + g(152, 66, 1, ln(-10, 10, 14, -10, '#475569', 5) + dot(17, -13, 8, '#4ade80', '#166534')),
    'Trên bàn có đĩa rau. Hà cầm nĩa có một miếng rau nhỏ.', 'A plate of greens is on the table. Ha holds a fork with one small piece.');
  FIG.runeat = fig(190, '<g data-na="chay">' + runKid(150, 96, 1.7, '#60a5fa') + bread(194, 58, 0.62) + '</g>' + path('M60 60 H100 M48 90 H92 M60 120 H100', 'none', '#94a3b8', 5) + sportBall(330, 152, 18) + ground(178),
    'Na vừa chạy theo quả bóng vừa cầm bánh mì ăn.', 'Na is running after a ball and eating bread at the same time.');
  FIG.swim = fig(190, face(120, 92, 1.25, goggles(-34)) + arr(212, 96, 250, 96) + box(262, 44, 128, 108, '#38bdf8', '#0369a1', 8) + path('M270 74 q14 -12 28 0 t28 0 t28 0 t28 0 M270 104 q14 -12 28 0 t28 0 t28 0 t28 0 M270 134 q14 -12 28 0 t28 0 t28 0 t28 0', 'none', '#e0f2fe', 5),
    'Nam đeo kính bơi ở phía trên lông mày. Mũi tên chỉ xuống hồ bơi.', 'Nam wears swimming goggles high up, above the eyebrows. An arrow points to the pool.');
  FIG.leftfoot = fig(206, '<g data-nhin="lung">' + g(200, 88, 2, path('M-8 26 V46 M8 26 V46', 'none', '#1e3a8a', 9) + arm('M-13 -2 L-28 16') + arm('M13 -2 L28 16') + box(-14, -8, 28, 36, '#fbbf24', '#334155', 9) + dot(0, -24, 15, INK, INK)) + '</g><g data-day="trai">' + ln(138, 108, 154, 124, '#dc2626', 9) + '</g>' + dot(184, 188, 13, '#fff', '#334155') + dot(216, 188, 13, '#fff', '#334155') + sw(70, 76, 'tay trái', 'left hand', 28) + arr(96, 88, 132, 108, '#dc2626'),
    'Bi đứng quay lưng lại. Tay trái của Bi buộc dây đỏ. Hai bàn chân chưa đánh dấu.', 'Bi is standing with their back to you. A red band is tied on Bi’s left wrist. Neither foot is marked.');
  FIG.dark = fig(190, box(4, 4, 392, 182, '#334155', INK, 8) + path('M346 20 A22 22 0 1 0 366 56 A19 19 0 0 1 346 20 Z', '#fde68a', '#a16207', 2) + '<g data-phong="toi">' + kid(130, 104, 1.6, '#64748b', null, 'M13 -2 L42 4') + box(192, 128, 180, 14, '#78350f', '#451a03', 2) + ln(214, 142, 214, 182, '#451a03', 8) + ln(352, 142, 352, 182, '#451a03', 8) + '</g><g class="obj-denpin">' + box(262, 110, 44, 16, '#64748b', '#94a3b8', 4) + path('M306 106 h12 v24 h-12 Z', '#94a3b8', '#cbd5e1', 2) + '</g>',
    'Mất điện, phòng tối. Bi đưa tay sờ mặt bàn. Trên bàn có cái đèn pin.', 'The power is off and the room is dark. Bi feels along the table. There is a torch on it.');
  FIG.knees = fig(206, stiff(130, 82, 1.9) + arr(184, 160, 160, 160, '#dc2626') + tx(270, 116, '?', 60) + ground(194),
    'Bạn nhỏ đứng thẳng. Hai đầu gối quấn băng cam, chân không gập được.', 'A child stands up straight. Orange bands round both knees keep the legs from bending.');
  FIG.sunlook = fig(190, sun(334, 48, 26) + kid(110, 108, 1.9, '#f9a8d4', null, null, null, '') + shades(120, 66, 0.72) + '<path d="M152 62 L286 50" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="10 8"/>' + ground(184),
    'Na đeo kính râm. Đường nét đứt cho thấy Na đang nhìn thẳng vào mặt trời.', 'Na wears sunglasses. A dashed line shows Na looking straight at the sun.');
  FIG.longtablet = fig(190, sitter(110, 84, 1.7, '#60a5fa') + tablet(186, 96, 58, 42) + '<g data-lau="co">' + dot(312, 88, 52, '#fff', '#334155') + path('M312 88 L312 46 A42 42 0 1 1 270 88 Z', '#fca5a5', '#991b1b', 2) + ln(312, 88, 312, 50, INK, 5) + ln(312, 88, 276, 88, INK, 5) + '</g>' + ground(182),
    'Con ngồi xem máy tính bảng. Phần tô đỏ trên đồng hồ cho thấy đã xem rất lâu.', 'You are sitting with a tablet. The red part of the clock shows it has been a very long time.');
  FIG.nosebleed = fig(190, noseKid(200, 84, 1.35, -32) + arr(120, 58, 96, 96, '#dc2626'),
    'Mũi Bi chảy một giọt máu. Bi đang ngửa đầu ra sau.', 'A drop of blood is coming from Bi’s nose. Bi is tipping their head back.');
  FIG.glassball = fig(180, '<g data-kinh2="co">' + kid(300, 104, 1.5, '#4ade80', 'M-13 -2 L-30 -4', null) + specs(300, 71, 0.52) + '</g>' + kid(92, 104, 1.5, '#fbbf24', null, 'M13 -2 L30 -4') + sportBall(152, 92, 15) + ground(172),
    'Con cầm bóng. Bạn đứng đối diện đeo kính, giơ tay chờ bắt bóng.', 'You hold a ball. Your friend facing you wears glasses and is ready to catch.');

  var ALL = [
    q('s1-hb-hygiene-tt11', 'find-error', 's1-healthy-body', 1, 'Rửa tay xong, An lau vào áo này. Tay còn sạch không?', 'An has washed, then wipes both hands on this shirt. Are they still clean?', [
      o('Không, bẩn lại', 'No, dirty again', 'Đúng rồi! Con lau bằng khăn sạch nhé.', 'Right! Use a clean towel instead.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Còn, đã rửa rồi', 'Yes, just washed', 'Con nhìn cái áo. Trên áo có gì?', 'Look at the shirt. What is on it?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: rửa rồi là sạch mãi
    ], 'Rửa tay xong phải lau bằng khăn sạch.', 'After washing, dry your hands on a clean towel.', FIG.wipe),
    q('s1-hb-hygiene-tt12', 'what-if', 's1-healthy-body', 0, 'Rửa tay rồi mà móng vẫn thế này. Con làm gì thêm?', 'You have washed, but your nails still look like this. What else do you do?', [
      o('Nhờ cắt móng', 'Ask for a trim', 'Đúng rồi! Móng ngắn thì đất khó bám.', 'Right! Dirt cannot hide so easily under short nails.', pic(clipper(80, 60, 1.5), 'Cái bấm móng tay.', 'Nail clippers.')),
      o('Xịt nước thơm', 'Spray on perfume', 'Thơm lên thì đất dưới móng có đi mất không?', 'It smells nice, but does the dirt go away?', pic(spray(90, 56, 1.4), 'Chai nước thơm.', 'A bottle of perfume.')) // lỗi: thơm là tưởng sạch
    ], 'Móng dài giữ đất, nên cắt ngắn và chà sạch.', 'Long nails trap dirt. Keep them short and scrub them.', FIG.nails),
    q('s1-hb-habits-tt11', 'find-error', 's1-healthy-body', 1, 'Nhà nấu món rau mới. Hà nếm thử một miếng nhỏ. Vậy có được không?', 'There is a new vegetable dish at home. Ha tries one small bite. Is that a good idea?', [
      o('Được, thử xem sao', 'Yes, give it a try', 'Đúng rồi! Nếm vài lần có khi lại thích.', 'Right! After a few tries you may even like it.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Không, món lạ lắm', 'No, leave new food', 'Chưa nếm thì làm sao biết ngon hay không?', 'How can you tell if you like it before you try?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: thấy món lạ là chê
    ], 'Ăn nhiều loại rau giúp cơ thể khoẻ.', 'Eating many kinds of vegetables helps you stay healthy.', FIG.taste),
    q('s1-hb-habits-tt12', 'what-if', 's1-healthy-body', 0, 'Na vừa chạy vừa ăn. Na nên đổi thế nào?', 'Na is running and eating. What should Na change?', [
      o('Ngồi yên rồi ăn', 'Sit still to eat', 'Đúng rồi! Chạy nhảy khi nhai thì dễ bị nghẹn.', 'Right! You can choke if you run while chewing.', pic(sitter(62, 58, 1.05, '#60a5fa') + bread(108, 50, 0.6), 'Bạn nhỏ ngồi ghế ăn bánh mì.', 'A child sitting down to eat bread.')),
      o('Ăn thật nhanh', 'Eat much faster', 'Nuốt vội khi đang chạy thì cổ họng có sao không?', 'What could happen in your throat if you gulp and run?', pic(runKid(70, 58, 1.05, '#60a5fa') + bread(108, 34, 0.7) + path('M14 40 H36 M8 60 H32 M14 80 H36', 'none', '#94a3b8', 4), 'Bạn nhỏ chạy và ăn bánh mì.', 'A child running with bread.')) // lỗi: nghĩ ăn nhanh cho xong
    ], 'Ngồi yên, nhai kĩ, ăn xong mới chơi.', 'Sit still, chew well, and play after you finish.', FIG.runeat),
    q('s1-bp-parts-tt11', 'find-error', 's1-body-parts', 0, 'Nam sắp xuống nước. Kính bơi đã che mắt chưa?', 'Nam is about to swim. Are the goggles over the eyes yet?', [
      o('Chưa, còn ở trán', 'No, on the forehead', 'Đúng rồi! Kéo xuống một chút là vừa.', 'Right! Just pull them down a little.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đã đeo kính', 'Yes, they are on', 'Con chỉ vào mắt Nam. Kính ở trên hay ở ngay mắt?', 'Point to Nam’s eyes. Are the goggles above them or on them?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: thấy đeo kính là đủ
    ], 'Trán ở phía trên lông mày, mắt ở phía dưới.', 'The forehead is above the eyebrows. The eyes are below.', FIG.swim),
    q('s1-bp-parts-tt12', 'what-if', 's1-body-parts', 1, 'Tay trái Bi buộc dây đỏ. Chân nào là chân trái?', 'The red band is on Bi’s left wrist. Which foot is the left foot?', [
      o('Cùng bên dây đỏ', 'Same side as the band', 'Đúng rồi! Tay trái và chân trái ở cùng một bên.', 'Right! The left hand and left foot are on the same side.', pic(ln(56, 6, 56, 62, '#1e3a8a', 20) + ln(104, 6, 104, 62, '#1e3a8a', 20) + dot(56, 82, 21, '#f87171', '#334155') + dot(104, 82, 21, '#fff', '#334155'), 'Hai chân nhìn từ sau lưng, chân bên trái tô đỏ.', 'Two feet seen from behind, the left one red.')),
      o('Khác bên dây đỏ', 'Other side', 'Con đứng lên, vỗ tay trái vào đùi. Đùi ấy bên nào?', 'Stand up and pat your leg with your left hand. Which side is it?', pic(ln(56, 6, 56, 62, '#1e3a8a', 20) + ln(104, 6, 104, 62, '#1e3a8a', 20) + dot(56, 82, 21, '#fff', '#334155') + dot(104, 82, 21, '#f87171', '#334155'), 'Hai chân nhìn từ sau lưng, chân bên phải tô đỏ.', 'Two feet seen from behind, the right one red.')) // lỗi: lẫn bên trái, bên phải
    ], 'Cơ thể có hai bên. Tay trái, chân trái, tai trái cùng một bên.', 'Your left hand, left foot and left ear are all on one side.', FIG.leftfoot),
    q('s1-bp-team-tt11', 'find-error', 's1-body-parts', 0, 'Mất điện, Bi sờ tay tìm đèn pin. Cách ấy có được không?', 'The power is off. Bi feels about for the torch. Can that work?', [
      o('Được, tay sờ ra', 'Yes, hands can feel', 'Đúng rồi! Mắt khó thấy thì tay giúp mắt.', 'Right! When eyes cannot see well, hands help.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Không, phải nhìn chứ', 'No, you have to see', 'Con nhắm mắt sờ cái bút chì. Con có biết là gì không?', 'Close your eyes and feel a pencil. Can you tell what it is?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ chỉ mắt mới tìm được
    ], 'Phần này khó làm thì phần khác giúp.', 'When one part cannot do the job, another part helps.', FIG.dark),
    q('s1-bp-team-tt12', 'what-if', 's1-body-parts', 1, 'Nếu đầu gối không gập được thì việc nào khó hơn?', 'If your knees could not bend, which would be harder?', [
      o('Ngồi xuống ghế', 'Sitting down', 'Đúng rồi! Ngồi xuống thì chân phải gập ở đầu gối.', 'Right! To sit, your legs bend at the knees.', pic(sitter(74, 54, 1.15, '#4ade80'), 'Bạn nhỏ ngồi trên ghế.', 'A child sitting on a chair.')),
      o('Vẫy tay chào', 'Waving hello', 'Con đứng thẳng chân rồi vẫy tay thử. Có khó không?', 'Stand with straight legs and wave. Is it hard?', pic(kid(80, 60, 1.1, '#4ade80', null, 'M13 -2 L30 -26'), 'Bạn nhỏ đứng vẫy tay.', 'A child standing and waving.')) // lỗi: không để ý chỗ gập của chân
    ], 'Đầu gối là chỗ chân gập lại để ngồi, đi và chạy.', 'Knees let your legs bend so you can sit, walk and run.', FIG.knees),
    q('s1-se-habits-tt11', 'find-error', 's1-senses-care', 0, 'Đeo kính râm rồi, Na nhìn thẳng mặt trời. Vậy có được không?', 'Na has sunglasses on and looks straight at the sun. Is that all right?', [
      o('Không, vẫn hại mắt', 'No, it still hurts', 'Đúng rồi! Không nhìn thẳng mặt trời, dù đeo kính.', 'Right! Never look straight at the sun, even with sunglasses.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Được, kính che rồi', 'Yes, shades are on', 'Kính râm chỉ đỡ chói. Mặt trời sáng mạnh cỡ nào?', 'Sunglasses only cut the glare. How strong is the sun?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: tưởng kính râm che được hết
    ], 'Ánh mặt trời rất mạnh, nhìn thẳng làm hỏng mắt.', 'Sunlight is very strong. Looking straight at it harms your eyes.', FIG.sunlook),
    q('s1-se-habits-tt12', 'what-if', 's1-senses-care', 1, 'Con xem máy lâu quá rồi. Cho mắt nghỉ thế nào?', 'You have watched the screen for too long. How do you rest your eyes?', [
      o('Nhìn ra xa', 'Look far away', 'Đúng rồi! Nhìn ra xa thì mắt đỡ mỏi.', 'Right! Looking far away lets your eyes relax.', pic(box(26, 10, 108, 96, '#bae6fd', '#78350f', 4) + path('M28 86 Q80 62 132 86 V104 H28 Z', '#86efac', '#166534', 2) + treeFar(92, 58, 0.7), 'Cửa sổ nhìn ra cái cây ở xa.', 'A window with a tree far away.')),
      o('Đổi sang điện thoại', 'Switch to a phone', 'Màn hình nhỏ hơn thì mắt có được nghỉ không?', 'If the screen is smaller, do your eyes get a rest?', pic(tablet(80, 60, 50, 92), 'Điện thoại đang chiếu phim.', 'A phone playing a film.')) // lỗi: đổi máy là tưởng được nghỉ
    ], 'Mắt nghỉ khi rời màn hình và nhìn ra xa.', 'Eyes rest when you leave the screen and look far away.', FIG.longtablet),
    q('s1-se-help-tt11', 'find-error', 's1-senses-care', 1, 'Mũi Bi chảy máu. Bi ngửa đầu thế này. Đúng chưa?', 'Bi has a nosebleed and tips back like this. Is that right?', [
      o('Chưa, hơi cúi xuống', 'No, lean forward', 'Đúng rồi! Cúi ra trước và gọi người lớn ngay.', 'Right! Lean forward and call an adult at once.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, khỏi chảy ra', 'Yes, so it won’t drip', 'Ngửa ra thì máu chảy đi đâu? Có xuống cổ họng không?', 'Tipping back, where does the blood go? Down your throat?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: ngửa đầu cho máu khỏi rơi
    ], 'Ngửa đầu thì máu chảy xuống họng. Cúi ra trước tốt hơn.', 'Tipping back sends blood down your throat. Leaning forward is better.', FIG.nosebleed),
    q('s1-se-help-tt12', 'what-if', 's1-senses-care', 0, 'Bạn đeo kính muốn chơi bóng cùng. Con làm thế nào?', 'A friend with glasses wants to play ball with you. What do you do?', [
      o('Chuyền nhẹ, thấp', 'Throw low and soft', 'Đúng rồi! Bóng nhẹ và thấp thì khó trúng mặt.', 'Right! A low, soft ball is less likely to hit a face.', pic(kid(34, 62, 0.95, '#fbbf24', null, 'M13 -2 L26 10') + '<path d="M66 82 Q96 74 124 88" fill="none" stroke="#15803d" stroke-width="5" stroke-dasharray="8 6"/>' + sportBall(136, 92, 11), 'Bóng được chuyền nhẹ, ở dưới thấp.', 'A ball thrown gently and low.')),
      o('Bảo bạn bỏ kính', 'Say: no glasses', 'Không có kính thì bạn có nhìn rõ quả bóng không?', 'Without glasses, can your friend see the ball well?', pic(specs(80, 52, 1.2) + path('M44 22 L116 96', 'none', '#dc2626', 7), 'Cặp kính bị gạch chéo.', 'A pair of glasses crossed out.')) // lỗi: quên rằng kính giúp bạn nhìn
    ], 'Bạn cần kính để nhìn rõ. Mình đổi cách chơi cho hợp.', 'Your friend needs glasses to see. Change how you play instead.', FIG.glassball)
  ];

  KL.tnxh1BaiMoi17Drills = [
    { id: 'tnxh1-bm-co-the-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: chăm sóc cơ thể (phần 6)', en: 'Nature and Society 1 · Practise: caring for your body (part 6)' }, goal: GOAL,
      levels: [lv('s1-hb-hygiene', 'Rửa tay, đánh răng', 'Washing hands, brushing teeth'), lv('s1-hb-habits', 'Ăn, chơi và ngủ', 'Eating, playing and sleeping')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-bo-phan-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: các bộ phận cơ thể (phần 6)', en: 'Nature and Society 1 · Practise: body parts (part 6)' }, goal: GOAL,
      levels: [lv('s1-bp-parts', 'Tên các bộ phận', 'Naming body parts'), lv('s1-bp-team', 'Các bộ phận cùng làm', 'Parts working together')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-giac-quan-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: giữ gìn giác quan (phần 6)', en: 'Nature and Society 1 · Practise: caring for your senses (part 6)' }, goal: GOAL,
      levels: [lv('s1-se-habits', 'Thói quen tốt', 'Good habits'), lv('s1-se-help', 'Khi khó chịu', 'When something feels wrong')], questions: ALL.slice(8, 12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi17Drills };
})(typeof window !== 'undefined' ? window : globalThis);
