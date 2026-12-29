/* Tự nhiên và Xã hội 1, luyện cho hai bài mới (chăm sóc cơ thể; nơi em sống): 4 kĩ năng s1-hb-*, s1-cm-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 8 câu, 2 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-healthy-body, lessons/s1-community.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-3.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function person(x, y, s, shirt, hair, extra) {
    var h = hair || INK;
    return g(x, y, s, path('M-6 24 V44 M6 24 V44', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', h, h, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + (extra || ''), 'person');
  }
  function bits(cls, L, r, f, e) { return '<g data-part="' + cls + '">' + L.map(function (p, i) { return dot(p[0], p[1], r - (i % 3), f, e); }).join('') + '</g>'; }
  /** Bàn tay xoè, cổ tay ở dưới. back: mu tay có móng; add: bọt hoặc vệt bẩn. */
  function hand(x, y, s, back, add) {
    var F = [[-24, -44, 34], [-8, -54, 44], [8, -51, 41], [24, -40, 30]];
    return g(x, y, s, path('M30 8 L50 -16', 'none', EDGE, 19) + path('M30 8 L50 -16', 'none', SKIN, 14) + F.map(function (f) { return box(f[0] - 7, f[1], 14, f[2] + 14, SKIN, EDGE, 7); }).join('') + path('M-31 -8 H31 V18 Q30 38 16 42 V58 H-16 V42 Q-30 38 -31 18 Z', SKIN, EDGE) + '<rect x="-29" y="-10" width="58" height="8" fill="' + SKIN + '"/>' +
      (back ? F.map(function (f) { return box(f[0] - 4, f[1] + 3, 8, 9, '#ffe4e6', '#fb7185', 3); }).join('') : path('M-20 6 Q0 16 20 2 M-18 22 Q2 28 14 14', 'none', '#ea9a6a', 2.5)) + (add || ''));
  }
  var FOAM = bits('foam', [[-16, 4], [-4, -2], [8, 6], [18, 0], [-10, 18], [4, 20], [16, 16], [-2, 10]], 9, '#fff', '#7dd3fc'), MUD = bits('mud', [[-16, -14], [0, -18], [16, -12], [-14, 10], [4, 4], [14, 20], [-6, 24]], 6, '#92400e', '#78350f');
  function cat(x, y, s) { return g(x, y, s, path('M30 26 Q56 20 48 -8', 'none', '#c2410c', 9) + '<ellipse cx="4" cy="22" rx="32" ry="20" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' + path('M-40 -18 L-38 -40 L-24 -28 Z M-6 -18 L-6 -40 L-20 -28 Z', '#fdba74', '#c2410c') + dot(-22, -8, 21, '#fdba74', '#c2410c') + '<circle cx="-30" cy="-11" r="2.6" fill="' + INK + '"/><circle cx="-14" cy="-11" r="2.6" fill="' + INK + '"/>' + path('M-25 -3 H-19 L-22 1 Z', '#fb7185', '#9f1239', 1.5) + path('M-22 1 V5 M-38 -2 H-50 M-37 4 L-49 8 M-7 -2 H5 M-8 4 L4 8 M6 4 L10 14 M18 6 L21 16', 'none', '#c2410c', 2)); }
  function cake(x, y, s, bite) { return g(x, y, s, '<ellipse cx="0" cy="20" rx="40" ry="9" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + path(bite ? 'M-28 16 V-10 Q-14 -24 0 -16 Q-2 -6 8 -6 Q8 4 18 4 Q18 12 26 12 V16 Z' : 'M-28 16 V-10 Q0 -28 28 -10 V16 Z', '#fcd34d', '#92400e') + (bite ? '' : dot(0, -21, 5, '#ef4444', '#991b1b')) + path('M-26 4 H' + (bite ? 6 : 26), 'none', '#fff', 5)); }
  function tap(x, y, s) { return g(x, y, s, path('M-30 0 H6 Q18 0 18 14', 'none', '#475569', 13) + path('M-30 0 H6 Q18 0 18 14', 'none', '#cbd5e1', 8) + path('M-8 -6 V-16 M-18 -17 H2', 'none', '#475569', 6) + path('M14 24 V46 M22 24 V46', 'none', '#38bdf8', 4)); }

  function rice(x, y, s) { return g(x, y, s, path('M-20 0 Q-14 -18 0 -16 Q14 -18 20 0 Z', '#fff', '#94a3b8') + path('M-24 0 H24 Q20 22 8 22 H-8 Q-20 22 -24 0 Z', '#93c5fd', '#1e3a8a'), 'rice'); }
  function egg(x, y, s) { return g(x, y, s, path('M-24 2 Q-26 -14 -8 -14 Q8 -20 18 -8 Q30 2 18 12 Q0 20 -14 14 Q-22 12 -24 2 Z', '#fff', '#94a3b8') + dot(0, -1, 9, '#fbbf24', '#d97706'), 'egg'); }
  function greens(x, y, s) { return g(x, y, s, path('M0 18 Q-26 12 -20 -10 Q-8 -8 0 18 Q-10 -14 0 -22 Q10 -14 0 18 Q8 -8 20 -10 Q26 12 0 18 Z', '#4ade80', '#15803d') + path('M0 16 V-12', 'none', '#fff', 3), 'greens'); }
  function drum(x, y, s) { return g(x, y, s, path('M6 6 L24 20', 'none', '#78716c', 11) + path('M6 6 L24 20', 'none', '#fff', 7) + dot(24, 16, 5, '#fff', '#78716c') + dot(20, 23, 5, '#fff', '#78716c') + '<ellipse cx="-6" cy="-3" rx="20" ry="15" transform="rotate(35 -6 -3)" fill="#c2703d" stroke="#7c2d12" stroke-width="2.5"/>', 'drum'); }
  function melon(x, y, s) { return g(x, y, s, path('M-25 -8 H25 Q22 18 0 18 Q-22 18 -25 -8 Z', '#16a34a', '#166534') + path('M-20 -8 H20 Q17 12 0 12 Q-17 12 -20 -8 Z', '#f87171', '#fff', 2) + [-9, 0, 9].map(function (a) { return '<circle cx="' + a + '" cy="' + (a ? 0 : 5) + '" r="2" fill="' + INK + '"/>'; }).join(''), 'melon'); }
  function tray(x, ch, inner) { return '<g data-khay="' + ch + '">' + box(x, 46, 180, 134, '#f1f5f9', '#64748b', 14) + V.tx(x + 90, 34, ch, 32) + inner + '</g>'; }
  function letter(c) { return pic(box(14, 28, 132, 72, '#f1f5f9', '#64748b', 14) + V.tx(80, 80, c, 46), 'Khay ghi chữ ' + c + '.', 'The tray marked ' + c + '.'); }

  function tv(x, y, s) { return g(x, y, s, box(-44, -32, 88, 58, '#1e293b', INK, 5) + box(-37, -25, 74, 44, '#7dd3fc', INK, 2) + path('M-10 -15 L16 -3 L-10 9 Z', '#fff', '#0369a1') + path('M-18 34 H18 M0 26 V34', 'none', INK, 6)); }
  function bed(x, y, s, asleep) { return g(x, y, s, path('M-62 -30 V34 M62 0 V34', 'none', '#92400e', 8) + box(-58, 4, 118, 18, '#fff', '#92400e', 3) + '<ellipse cx="-40" cy="-2" rx="17" ry="9" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' + (asleep ? dot(-34, -9, 13, SKIN, EDGE) + path('M-46 -12 Q-36 -30 -22 -14 Q-32 -20 -46 -12 Z', INK, INK, 2) + path('M-41 -7 h5 M-32 -7 h5', 'none', INK, 2.5) : '') + path('M-22 4 Q-20 -14 8 -14 H50 Q60 -14 60 4 V14 H-22 Z', '#a78bfa', '#5b21b6')); }
  function moon(x, y, s) { return g(x, y, s, path('M6 -20 A20 20 0 1 0 18 8 A17 17 0 0 1 6 -20 Z', '#fde047', '#ca8a04')); }

  function parcel(x, y, s) { return g(x, y, s, box(-24, -18, 48, 38, '#d6a36a', '#92400e', 2) + path('M0 -18 V20 M-24 1 H24', 'none', '#dc2626', 5) + path('M0 -18 Q-16 -34 -14 -20 Q-10 -16 0 -18 Q16 -34 14 -20 Q10 -16 0 -18', 'none', '#dc2626', 4), 'parcel'); }
  function house(x, y, s) { return g(x, y, s, box(-22, -8, 44, 34, '#fef3c7', '#92400e', 1) + path('M-30 -6 L0 -32 L30 -6 Z', '#f87171', '#991b1b') + box(-6, 8, 13, 18, '#b45309', '#78350f', 1)); }
  function post(x, y, s) { return g(x, y, s, box(-52, -20, 104, 62, '#fef9c3', '#a16207', 2) + path('M-60 -18 L-46 -42 H46 L60 -18 Z', '#facc15', '#a16207') + box(-24, -12, 48, 28, '#fff', INK, 2) + path('M-24 -12 L0 6 L24 -12', 'none', INK, 3) + box(-44, 16, 16, 26, '#7dd3fc', '#0369a1', 1) + box(28, 16, 16, 26, '#7dd3fc', '#0369a1', 1)); }
  function market(x, y, s) { return g(x, y, s, path('M-50 -18 V42 M50 -18 V42', 'none', '#92400e', 6) + [0, 1, 2, 3, 4].map(function (i) { return path('M' + (-55 + i * 22) + ' -40 h22 v18 q-11 12 -22 0 Z', i % 2 ? '#fff' : '#f87171', '#991b1b'); }).join('') + box(-52, 14, 104, 26, '#d6a36a', '#92400e', 2) + [-36, -20, -4].map(function (a) { return dot(a, 7, 9, '#ef4444', '#991b1b'); }).join('') + greens(18, 0, 0.7) + greens(38, 0, 0.7)); }
  function broom(x, y, s) { return g(x, y, s, path('M10 -52 L-6 12', 'none', '#92400e', 6) + path('M-14 8 L4 14 L0 44 L-34 34 Z', '#fde68a', '#a16207') + path('M-12 14 L-24 36 M-6 16 L-12 40', 'none', '#a16207', 2.5)); }
  function tree(x, y, s) { return g(x, y, s, box(-6, 6, 12, 40, '#92400e', '#78350f', 2) + dot(-14, -2, 18, '#4ade80', '#15803d') + dot(14, -2, 18, '#4ade80', '#15803d') + dot(0, -18, 20, '#4ade80', '#15803d')); }
  function leaf(x, y, c) { return path('M' + x + ' ' + y + ' q8 -12 18 -4 q-4 12 -18 4 Z', c, '#92400e', 1.5); }
  function chung(x, y, s) { return g(x, y, s, box(-30, -30, 60, 60, '#4d9e4a', '#14532d', 5) + path('M-10 -30 V30 M10 -30 V30 M-30 -10 H30 M-30 10 H30', 'none', '#fef3c7', 3.5)); }
  function tet(x, y, s) { return g(x, y, s, box(-50, -18, 100, 36, '#4d9e4a', '#14532d', 16) + path('M-30 -18 V18 M-10 -18 V18 M10 -18 V18 M30 -18 V18', 'none', '#fef3c7', 3.5)); }
  function bubble(x, y, inner) { return path('M' + (x - 14) + ' ' + (y + 16) + ' L' + (x - 20) + ' ' + (y + 32) + ' L' + x + ' ' + (y + 20), '#fff', INK) + '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="22" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + inner; }
  function milk(x, y, s) { return g(x, y, s, box(-14, -18, 28, 42, '#fff', '#1d4ed8', 2) + path('M-14 -18 L-8 -28 H8 L14 -18 Z', '#93c5fd', '#1d4ed8') + box(-14, -4, 28, 14, '#60a5fa', '#1d4ed8', 1) + path('M5 -28 L10 -42', 'none', '#dc2626', 4), 'milk'); }
  function bin(x, y, s, full) { return g(x, y, s, (full ? '<g data-part="full">' + dot(-18, -34, 11, '#e2e8f0', '#475569') + dot(16, -36, 12, '#fde68a', '#a16207') + box(-10, -50, 20, 22, '#fca5a5', '#991b1b', 2) + '</g>' : '') + path('M-32 -26 H32 L25 44 H-25 Z', '#22c55e', '#166534', 3) + path('M-36 -26 H36', 'none', '#166534', 8) + path('M-14 -10 L-11 32 M0 -10 V32 M14 -10 L11 32', 'none', '#166534', 4)); }

  var FIG = {};
  FIG.hands = fig(210, hand(112, 120, 1.35, false, FOAM) + hand(282, 120, 1.35, true, MUD), 'Bên trái: lòng bàn tay đầy bọt xà phòng. Bên phải: mu bàn tay và kẽ ngón còn vệt bẩn.', 'On the left, a palm covered in soap foam. On the right, the back of the hand still has dirt on it and between the fingers.');
  FIG.cat = fig(190, ln(8, 172, 392, 172, '#92400e', 5) + person(72, 105, 1.5, '#fbbf24', '', path('M12 0 L32 14', 'none', SKIN, 7)) + cat(176, 126, 1.1) + box(270, 128, 116, 12, '#d6a36a', '#92400e', 3) + path('M284 140 V170 M372 140 V170', 'none', '#92400e', 7) + cake(328, 104, 1.05), 'Bạn nhỏ đang vuốt chú mèo. Bên phải là bàn có đĩa bánh.', 'A child is stroking a cat. On the right is a table with a cake.');
  FIG.trays = fig(196, tray(12, 'A', rice(56, 78, 1) + greens(146, 82, 1.1) + drum(56, 144, 1.1) + melon(146, 144, 1.1)) + tray(208, 'B', rice(238, 78, 0.95) + rice(298, 78, 0.95) + rice(358, 78, 0.95) + egg(264, 146, 1.1) + egg(334, 146, 1.1)), 'Khay A có cơm, rau xanh, đùi gà và dưa hấu. Khay B có ba bát cơm và hai quả trứng.', 'Tray A has rice, greens, a chicken leg and watermelon. Tray B has three bowls of rice and two eggs.');
  FIG.night = fig(200, box(20, 20, 92, 84, '#1e3a8a', '#334155', 4) + moon(66, 60, 1.2) + dot(36, 36, 2, '#fff', '#fff') + dot(94, 84, 2, '#fff', '#fff') + ln(8, 182, 392, 182, '#92400e', 5) + tv(190, 104, 1.1) + box(140, 144, 100, 36, '#d6a36a', '#92400e', 3) + bed(318, 144, 1.05), 'Ngoài cửa sổ trời tối, có trăng. Trong phòng, ti vi còn bật, bên cạnh là chiếc giường.', 'It is dark outside, with a moon. In the room the television is still on, and there is a bed beside it.');
  FIG.parcel = fig(200, path('M200 184 Q270 90 330 130 Q366 100 396 140 V184 Z', '#bbf7d0', '#4ade80', 2) + ln(8, 184, 392, 184, '#16a34a', 5) + house(336, 100, 1) + person(66, 112, 1.6, '#c4b5fd', '#cbd5e1') + parcel(142, 156, 1.2) + '<g stroke-dasharray="4 12">' + path('M186 142 Q230 50 294 74', 'none', '#475569', 5) + '</g>' + path('M280 60 L296 75 L276 84', 'none', '#475569', 5), 'Bà đứng cạnh hộp quà buộc dây. Đường nét đứt dẫn từ hộp quà tới ngôi nhà ở xa, trên đồi.', 'Grandma stands beside a parcel tied with ribbon. A dashed line leads from it to a house far away on a hill.');
  FIG.sweep = fig(200, '<rect x="4" y="150" width="392" height="46" rx="10" fill="#cbd5e1"/>' + tree(48, 104, 1.1) + person(172, 100, 1.5, '#fb923c', '', path('M-14 8 H14 M-14 18 H14', 'none', '#fef08a', 4) + path('M12 -2 L28 6', 'none', SKIN, 7)) + broom(226, 118, 1.2) + leaf(256, 172, '#f59e0b') + leaf(274, 164, '#ef4444') + leaf(284, 178, '#facc15') + leaf(300, 168, '#f59e0b') + leaf(268, 182, '#facc15') + person(356, 116, 1.1, '#93c5fd'), 'Một người mặc áo cam đang quét lá trên đường. Một bạn nhỏ đứng nhìn.', 'A worker in an orange vest is sweeping leaves on the street. A child is watching.');
  FIG.tet = fig(200, person(66, 106, 1.45, '#fbbf24') + person(334, 106, 1.45, '#f9a8d4', '', path('M-15 -28 Q-26 -14 -20 0 M15 -28 Q26 -14 20 0', 'none', INK, 7)) + box(20, 144, 360, 44, '#d6a36a', '#92400e', 5) + chung(144, 111, 1.1) + tet(240, 125, 0.95), 'Trên bàn có bánh chưng vuông của bạn áo vàng và bánh tét dài của Lan, áo hồng.', 'On the table are a square rice cake, from the child in yellow, and a long round one, from Lan in pink.');
  FIG.bin = fig(200, '<rect x="4" y="160" width="392" height="36" rx="10" fill="#bbf7d0"/>' + tree(350, 116, 1.1) + bin(214, 122, 1.25, true) + person(88, 106, 1.5, '#fbbf24', '', path('M12 0 L28 -8', 'none', SKIN, 7) + milk(36, -12, 0.55)), 'Trong công viên, bạn nhỏ cầm vỏ hộp sữa. Thùng rác bên cạnh đã đầy tràn.', 'In the park a child is holding an empty milk carton. The bin beside them is overflowing.');

  var ALL = [
    q('s1-hb-hygiene-tt1', 'real-world', 's1-healthy-body', 0, 'Lòng bàn tay có bọt rồi. Con còn chà xà phòng ở đâu nữa?', 'The palms are soapy. Where else should you scrub?', [
      o('Cả mu bàn tay', 'The backs too', 'Đúng rồi! Nhớ chà cả kẽ ngón tay nữa.', 'Right! Remember between the fingers as well.', pic(hand(80, 66, 0.78, true, FOAM), 'Mu bàn tay có bọt xà phòng.', 'The back of a hand with soap foam.')),
      o('Thế là sạch rồi', 'They are done', 'Con nhìn bàn tay bên phải xem. Còn vệt gì không?', 'Look at the hand on the right. What is still on it?', pic(hand(80, 66, 0.78, false), 'Lòng bàn tay không có bọt.', 'A palm with no foam.')) // lỗi: chỉ rửa lòng bàn tay
    ], 'Chất bẩn bám cả ở mu bàn tay và kẽ ngón tay.', 'Dirt sticks to the backs of your hands and between your fingers too.', FIG.hands),
    q('s1-hb-hygiene-tt2', 'real-world', 's1-healthy-body', 1, 'Vuốt mèo xong, tay nhìn vẫn sạch. Con muốn ăn bánh. Con làm gì?', 'You stroked the cat. Your hands look clean. You want some cake. What do you do?', [
      o('Rửa tay đã', 'Wash hands first', 'Đúng rồi! Có những chất bẩn mắt không thấy.', 'Right! Some dirt is too small to see.', pic(tap(70, 34, 0.9) + hand(92, 88, 0.45, false, FOAM), 'Bàn tay có bọt dưới vòi nước.', 'A soapy hand under a tap.')),
      o('Ăn luôn đi', 'Eat it right now', 'Lông mèo có dính bụi đất không? Tay con vừa chạm vào đâu?', 'Could there be dust in the cat’s fur? What did your hand just touch?', pic(cake(80, 64, 1.3, true), 'Miếng bánh đã cắn một miếng.', 'A cake with a bite taken out.')) // lỗi: tay nhìn sạch là sạch
    ], 'Chạm vào con vật xong, con rửa tay bằng xà phòng rồi mới ăn.', 'After touching animals, wash with soap before you eat.', FIG.cat),
    q('s1-hb-habits-tt1', 'explain', 's1-healthy-body', 0, 'Khay nào có nhiều loại thức ăn hơn?', 'Which tray has more kinds of food?', [
      o('Khay A', 'Tray A', 'Đúng rồi! Mỗi món ở đây là một loại khác nhau.', 'Right! Everything on it is a different kind.', letter('A')),
      o('Khay B', 'Tray B', 'Ba bát cơm là mấy loại thức ăn? Con đếm loại, đừng đếm món.', 'How many kinds are three bowls of rice? Count kinds, not dishes.', letter('B')) // lỗi: đếm số món thay vì số loại
    ], 'Khay A có 4 loại. Khay B chỉ có cơm và trứng.', 'Tray A has 4 kinds. Tray B only has rice and eggs.', FIG.trays),
    q('s1-hb-habits-tt2', 'real-world', 's1-healthy-body', 1, 'Khuya rồi mà phim chưa hết. Mai con đi học. Con làm gì?', 'It is late and the film is not over. You have school tomorrow. What do you do?', [
      o('Tắt phim, đi ngủ', 'Turn it off, sleep', 'Đúng rồi! Phim để hôm khác xem tiếp.', 'Right! You can watch the rest another day.', pic(bed(80, 70, 1.05, true) + moon(130, 28, 0.6), 'Bạn nhỏ ngủ trên giường.', 'A child asleep in bed.')),
      o('Xem xong mới ngủ', 'Finish, then sleep', 'Xem xong thì trời khuya lắm. Sáng mai con dậy có thấy khoẻ không?', 'It will be very late by then. How will you feel in the morning?', pic(tv(80, 58, 1.3), 'Ti vi đang bật.', 'A television that is on.')) // lỗi: tưởng ngủ muộn một chút không sao
    ], 'Ngủ đủ thì sáng mai con khoẻ và học vui.', 'With enough sleep, you will feel well and enjoy school.', FIG.night),
    q('s1-cm-places-jobs-tt1', 'real-world', 's1-community', 1, 'Bà muốn gửi hộp quà cho cô ở xa. Bà đến đâu?', 'Grandma wants to send a parcel to your aunt far away. Where does she go?', [
      o('Ra bưu điện', 'The post office', 'Đúng rồi! Ở đó nhận thư và quà để chuyển đi xa.', 'Right! They take letters and parcels to faraway places.', pic(post(80, 64, 1.15), 'Ngôi nhà có biển hình phong bì.', 'A building with an envelope sign.')),
      o('Ra chợ nhỏ', 'The small market', 'Ở đó bà mua được quà. Còn ai chuyển quà tới nhà cô?', 'Grandma can buy a present there. But who will take it to your aunt?', pic(market(80, 60, 1.1), 'Gian chợ bán rau và cà chua.', 'A market stall with greens and tomatoes.')) // lỗi: lẫn nơi mua với nơi gửi
    ], 'Bưu điện nhận quà, rồi bưu tá mang tới tận nhà.', 'The post office takes the parcel, then a postal worker delivers it.', FIG.parcel),
    q('s1-cm-places-jobs-tt2', 'explain', 's1-community', 0, 'Bạn nhỏ nói: “Quét đường không quan trọng.” Đúng không?', 'The child says, “Sweeping streets does not matter.” Is that right?', [
      o('Sai, việc rất cần', 'No, it is needed', 'Đúng rồi! Nhờ vậy mà đường sạch cho mọi người đi.', 'Right! It keeps the street clean for everyone.', pic(box(8, 84, 144, 24, '#cbd5e1', '#64748b', 5) + tree(40, 46, 0.8) + tree(118, 46, 0.8), 'Con đường sạch, có hàng cây.', 'A clean street with trees.')),
      o('Đúng, việc nhỏ thôi', 'Yes, it is minor', 'Nếu mấy ngày liền không ai quét thì đường này ra sao?', 'What would this street look like if nobody swept it for days?', pic(broom(84, 62, 1), 'Cái chổi.', 'A broom.')) // lỗi: coi thường việc quét dọn
    ], 'Việc nào giúp mọi người cũng đáng quý.', 'Every job that helps people is worth our thanks.', FIG.sweep),
    q('s1-cm-care-customs-tt1', 'real-world', 's1-community', 1, 'Tết, nhà con gói bánh chưng, nhà Lan gói bánh tét. Con làm gì?', 'At Tet your family makes square cakes and Lan’s makes long ones. What do you do?', [
      o('Hỏi Lan cách gói', 'Ask how it is made', 'Đúng rồi! Con biết thêm một món Tết nữa.', 'Right! You learn about one more Tet food.', pic(person(36, 72, 0.85, '#fbbf24') + bubble(82, 32, V.tx(82, 43, '?', 32)) + tet(108, 88, 0.72), 'Bạn nhỏ hỏi về chiếc bánh tét.', 'A child asking about the long rice cake.')),
      o('Bảo Lan gói sai', 'Say it is wrong', 'Nhà nào cũng phải đón Tết giống nhà mình không?', 'Does every family have to celebrate the way yours does?', pic(person(36, 72, 0.85, '#fbbf24') + bubble(82, 32, path('M72 23 L92 41 M92 23 L72 41', 'none', '#475569', 5)) + tet(108, 88, 0.72), 'Bạn nhỏ chê chiếc bánh tét.', 'A child finding fault with the long rice cake.')) // lỗi: chỉ cách nhà mình mới đúng
    ], 'Mỗi nơi có món Tết riêng. Bánh nào cũng ngon.', 'Each place has its own Tet food, and all of it is good.', FIG.tet),
    q('s1-cm-care-customs-tt2', 'what-if', 's1-community', 0, 'Thùng rác công viên đầy rồi. Con làm gì với vỏ hộp sữa?', 'The park bin is full. What do you do with your empty milk carton?', [
      o('Cầm về nhà bỏ', 'Take it home', 'Đúng rồi! Hoặc con tìm một thùng rác khác.', 'Right! Or look for another bin.', pic(milk(34, 70, 1) + arr(56, 68, 82, 68) + house(118, 70, 1.05), 'Vỏ hộp sữa được mang về nhà.', 'The milk carton being taken home.')),
      o('Đặt cạnh thùng', 'Leave it there', 'Gió thổi thì vỏ hộp bay đi đâu? Con nghĩ thử xem.', 'Where will it go when the wind blows? Think about it.', pic(bin(56, 62, 0.95) + milk(118, 84, 0.85) + ln(8, 106, 152, 106, '#16a34a', 4), 'Vỏ hộp sữa nằm dưới đất, cạnh thùng rác.', 'The milk carton on the ground beside the bin.')) // lỗi: để gần thùng là được
    ], 'Rác để dưới đất vẫn làm bẩn nơi mọi người cùng chơi.', 'Rubbish on the ground still spoils a place that everyone shares.', FIG.bin)
  ];

  KL.tnxh1BaiMoi3Drills = [
    { id: 'tnxh1-bm-co-the', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: chăm sóc cơ thể', en: 'Nature and Society 1 · Practise: caring for your body' }, goal: GOAL,
      levels: [lv('s1-hb-hygiene', 'Rửa tay sạch', 'Washing hands well'), lv('s1-hb-habits', 'Ăn và ngủ', 'Eating and sleeping')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-noi-em-song', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: nơi em sống', en: 'Nature and Society 1 · Practise: where I live' }, goal: GOAL,
      levels: [lv('s1-cm-places-jobs', 'Các nơi và công việc', 'Places and jobs'), lv('s1-cm-care-customs', 'Giữ sạch, đón Tết', 'Keeping clean, celebrating Tet')], questions: ALL.slice(4) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi3Drills };
})(typeof window !== 'undefined' ? window : globalThis);
