/* Tự nhiên và Xã hội 1, luyện thêm cho bốn bài (trường học; nơi con sống; gia đình và ngôi nhà; đi đường an toàn): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt11, -tt12), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-school, s1-community, s1-family-home, s1-road-safety.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-25.test.js.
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
  function car(x, y, s, c) { return g(x, y, s, path('M-52 14 V-6 H-32 L-18 -28 H18 L32 -6 H52 V14 Z', c, INK, 3) + path('M-24 -7 L-14 -22 H14 L24 -7 Z', '#e0f2fe', INK, 2) + dot(-28, 16, 11, '#334155') + dot(28, 16, 11, '#334155'), 'car'); }
  function tap(x, y, s) { return g(x, y, s, path('M-30 0 H6 Q18 0 18 14', 'none', '#475569', 13) + path('M-30 0 H6 Q18 0 18 14', 'none', '#cbd5e1', 8) + path('M-8 -6 V-16 M-18 -17 H2', 'none', '#475569', 6) + path('M14 24 V46 M22 24 V46', 'none', '#38bdf8', 4)); }
  function sportBall(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function baby(x, y, s) { return g(x, y, s, path('M-6 20 L-6 40 M-46 22 Q-52 40 -34 42 H-20', 'none', EDGE, 15) + path('M-6 20 L-6 40 M-46 22 Q-52 40 -34 42 H-20', 'none', SKIN, 11) + '<ellipse cx="-24" cy="12" rx="36" ry="21" fill="#86efac" stroke="#15803d" stroke-width="3"/>' + dot(26, -14, 28, SKIN, EDGE) + path('M20 -42 Q30 -54 34 -40', 'none', INK, 3) + dot(20, -18, 3, INK) + dot(38, -18, 3, INK) + dot(32, -2, 4, '#7f1d1d', EDGE) + arm('M6 12 Q30 28 42 10') + box(34, -6, 20, 18, '#60a5fa', '#1e3a8a', 3)); }
  function cabbage(x, y, s) { return g(x, y, s, dot(0, 0, 20, '#86efac', '#15803d') + path('M0 16 V-10 M0 4 L-10 -6 M0 4 L10 -6', 'none', '#15803d', 3)); }
  function stall(x, y, s) { return g(x, y, s, path('M-54 -30 L-44 -54 H44 L54 -30 Z', '#f87171', '#7f1d1d', 3) + ln(-46, -30, -46, 40, '#78350f', 5) + ln(46, -30, 46, 40, '#78350f', 5) + box(-50, 8, 100, 14, '#d6a36a', '#78350f', 2) + [-28, 0, 28].map(function (i) { return cabbage(i, -4, 0.62); }).join('')); }
  function field(y) { return [0, 1].map(function (r) { return box(12, y + r * 34, 136, 20, '#a16207', '#78350f', 8) + [32, 64, 96, 128].map(function (i) { return cabbage(i, y - 2 + r * 34, 0.6); }).join(''); }).join(''); }
  function broom(x, y, s) { return g(x, y, s, path('M14 -50 L-4 14', 'none', '#92400e', 6) + path('M-14 10 L6 16 L2 46 L-34 36 Z', '#fde68a', '#a16207', 3) + path('M-12 16 L-24 38 M-4 18 L-10 42', 'none', '#a16207', 2.5)); }
  function bread(x, y, s) { return g(x, y, s, path('M-34 10 Q-38 -14 0 -16 Q38 -14 34 10 Q0 20 -34 10 Z', '#fbbf24', '#92400e', 3) + path('M-16 -10 l8 12 M0 -12 l8 12 M16 -10 l8 12', 'none', '#92400e', 3)); }
  function bench(x, y, w) { return box(x, y, w, 12, '#d97706', '#78350f', 3) + box(x, y - 34, w, 10, '#d97706', '#78350f', 3) + [x + 14, x + w - 14].map(function (a) { return ln(a, y - 34, a, y + 36, '#78350f', 6); }).join(''); }
  function shirt(x, y, s, blown) { return g(x, y, s, blown ? path('M-14 -28 L-36 -10 L-28 4 L-18 -4 L-6 36 Q14 26 34 32 L20 -4 L30 2 L38 -12 L14 -28 Q0 -18 -14 -28 Z', '#fda4af', '#9f1239', 3) : path('M-14 -28 L-38 -10 L-30 4 L-20 -4 V36 H20 V-4 L30 4 L38 -10 L14 -28 Q0 -18 -14 -28 Z', '#fda4af', '#9f1239', 3)); }
  function plate(x, y, s) { return box(x - 27, y - 18, 54, 36, '#fff', INK, 5) + tx(x, y + 11, s, 30); }
  function doorS(x, y, w, hh, inner) { return box(x, y, w, hh, '#fde68a', '#92400e', 5) + dot(x + w - 13, y + hh * 0.58, 5, '#92400e', '#451a03') + (inner || ''); }
  function cross(x, y, s) { return g(x, y, s, box(-17, -17, 34, 34, '#fff', '#dc2626', 5) + ln(0, -10, 0, 10, '#dc2626', 8) + ln(-10, 0, 10, 0, '#dc2626', 8)); }
  function way(x, y, s, d) { return '<g data-huong="' + (d < 0 ? 'trai' : 'phai') + '">' + g(x, y, s, box(-58, -26, 116, 52, '#fff', '#334155', 7) + cross(d < 0 ? 30 : -30, 0, 0.95) + arr(d < 0 ? 4 : -4, 0, d < 0 ? -44 : 44, 0)) + '</g>'; }
  function capS(x, y, s) { return g(x, y, s, path('M-20 6 Q-20 -20 0 -20 Q20 -20 20 6 Z', '#f87171', '#7f1d1d', 3) + path('M16 4 H40 Q38 12 16 10 Z', '#f87171', '#7f1d1d', 3), 'mu'); }
  function wheat(x, y, s) { return g(x, y, s, ln(0, 34, 0, -22, '#a16207', 3) + [[-6, -8], [6, -14], [-6, -20], [6, -26], [0, -34], [-6, 4], [6, -2]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="8" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; }).join(''), 'lua'); }
  function flour(x, y, s) { return g(x, y, s, path('M-26 -26 Q-34 10 -28 34 H28 Q34 10 26 -26 Z', '#f8fafc', '#475569', 3) + path('M-28 -26 L-20 -40 H20 L28 -26 Z', '#e2e8f0', '#475569', 3) + path('M-20 22 Q0 -14 20 22 Z', '#fde68a', '#a16207', 2.5), 'bot'); }
  function oven(x, y, s) { return g(x, y, s, box(-38, -36, 76, 74, '#94a3b8', '#334155', 7) + box(-28, -10, 56, 38, '#fdba74', '#334155', 5) + [-20, 0, 20].map(function (d) { return dot(d, -23, 5, '#fff', '#334155'); }).join('')); }
  function paper(x, y) { return path('M' + (x - 13) + ' ' + y + ' l-7 -6 v12 Z M' + (x + 13) + ' ' + y + ' l7 -6 v12 Z', '#fb7185', '#9f1239', 2) + box(x - 13, y - 7, 26, 14, '#fb7185', '#9f1239', 5, ' class="obj-giay"'); }
  function bin(x, y, s) { return g(x, y, s, path('M-28 -34 H28 L22 38 H-22 Z', '#4ade80', '#166534', 3) + box(-33, -44, 66, 12, '#22c55e', '#166534', 4)); }
  function bottleS(x, y, s) { return g(x, y, s, box(-6, -30, 12, 9, '#1d4ed8', '#1e3a8a', 2) + path('M-7 -21 H7 L13 -9 V26 H-13 V-9 Z', '#bae6fd', '#0369a1', 2.5)); }
  function drops(x, y) { return [[-22, 46], [0, 50], [20, 45], [-10, 64], [12, 66]].map(function (p) { return path('M' + (x + p[0]) + ' ' + (y + p[1] - 8) + ' q7 9 0 14 q-7 -5 0 -14 Z', '#38bdf8', '#0369a1', 1.5); }).join(''); }
  function hangT(x, y, c, name, wet) { return '<g data-khan="' + name + ',' + (wet ? 'uot' : 'kho') + '">' + box(x - 34, y, 68, 82, c, '#334155', 4) + plate(x, y + 34, name) + (wet ? drops(x, y + 48) : '') + '</g>'; }
  function scissors(x, y, s) { return g(x, y, s, ln(-4, 4, 30, -14, '#64748b', 7) + ln(-4, -4, 30, 14, '#64748b', 7) + dot(-14, -10, 8, 'none', '#dc2626', ' style="stroke-width:5"') + dot(-14, 10, 8, 'none', '#dc2626', ' style="stroke-width:5"'), 'keo'); }
  function pan(x, y, dir) { return '<g data-can="' + (dir > 0 ? 'ngoai' : 'trong') + '">' + (dir > 0 ? ln(x, y + 20, x, y + 74, '#1e293b', 14) : ln(x + 28, y, x + 84, y, '#1e293b', 14)) + dot(x, y, 32, '#475569', INK) + dot(x, y, 22, '#fde68a', '#a16207') + '</g>'; }
  function truck(x, y, s) { return g(x, y, s, box(-88, -62, 108, 92, '#fb923c', '#7c2d12', 5) + path('M20 -34 H58 L76 -4 V30 H20 Z', '#fdba74', '#7c2d12', 3) + path('M30 -25 H53 L64 -6 H30 Z', '#e0f2fe', '#7c2d12', 2.5) + dot(-52, 34, 17, '#334155') + dot(44, 34, 17, '#334155'), 'taixe'); }
  function barrier(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += box(x + i * 44, y, 38, 15, i % 2 ? '#fff' : '#ef4444', '#7f1d1d', 2) + ln(x + 19 + i * 44, y + 15, x + 19 + i * 44, y + 32, '#7f1d1d', 5); return '<g class="obj-rao">' + s + '</g>'; }
  function handIn(x, y, s) { return adult(x, y, s) + kid(x + 36 * s, y + 14 * s, 0.8 * s, '#fbbf24', 'M-13 -2 L-24 -2'); }
  function flip(x, inner) { return '<g transform="translate(' + x + ' 0) scale(-1 1)">' + inner + '</g>'; }


  var FIG = {};
  FIG.classdoor = fig(190, doorS(150, 12, 118, 166) + plate(208, 44, '1A') + '<g data-lop="1B">' + kid(74, 112, 1.5, '#4ade80') + plate(74, 122, '1B').replace(/font-size="30"/, 'font-size="26"') + '</g>' + arr(108, 160, 144, 160) + doorS(286, 12, 104, 166) + plate(338, 44, '1C') + ground(182),
    'Áo Bi có thẻ ghi 1B. Bi đang bước tới cửa ghi 1A. Cửa bên cạnh ghi 1C.', 'Bi’s badge says 1B. Bi is walking up to a door marked 1A. The door beside it says 1C.');
  FIG.moved = fig(196, way(200, 38, 1.05, -1) + doorS(18, 78, 104, 110, broom(66, 128, 0.72)) + '<g data-phong="phai">' + doorS(278, 78, 104, 110, cross(326, 116, 1.3)) + '</g>' + ground(190),
    'Biển phòng y tế có mũi tên chỉ sang trái. Cửa bên trái giờ là phòng để chổi. Cửa có dấu chữ thập đỏ ở bên phải.', 'A sign for the school nurse has an arrow pointing left. The left door is now a broom cupboard. The door with the red cross is on the right.');
  FIG.halves = fig(190, box(4, 4, 392, 182, '#fef3c7', '#a16207', 10) + '<g data-vach="co">' + ln(200, 10, 200, 180, '#fff', 9) + ln(200, 10, 200, 180, '#64748b', 3, ' stroke-dasharray="12 8"') + '</g>' + path('M46 100 Q96 200 146 100', 'none', '#dc2626', 5) + kid(46, 98, 1.05, '#60a5fa') + kid(146, 98, 1.05, '#f9a8d4') + kid(96, 84, 1.05, '#4ade80') + kid(246, 98, 1.05, '#fbbf24') + kid(356, 98, 1.05, '#c4b5fd') + sportBall(302, 138, 14),
    'Sân trường có một vạch kẻ ở giữa. Bên trái ba bạn nhảy dây, bên phải hai bạn đá bóng.', 'A school yard with a line down the middle. Three children skip with a rope on the left. Two play with a ball on the right.');
  FIG.hatleft = fig(180, doorS(300, 14, 88, 152) + [92, 138, 184, 276].map(function (x, i) { return kid(x, 116, 1.0, ['#60a5fa', '#f9a8d4', '#4ade80', '#c4b5fd'][i]); }).join('') + adult(231, 100, 1.2) + capS(24, 158, 0.8) + arr(80, 40, 280, 40) + ground(170),
    'Các bạn nối nhau đi vào lớp cùng cô giáo hoặc thầy giáo. Phía sau, dưới sân còn một cái mũ đỏ.', 'Children walk into class in a line with their teacher. A red cap is lying in the yard behind them.');
  FIG.route = fig(170, [[4, '1'], [138, '2'], [272, '3']].map(function (p) { return box(p[0], 6, 124, 122, '#fff', '#94a3b8', 10) + tx(p[0] + 62, 160, p[1], 32); }).join('') + '<g data-thutu="ruong,nha,cho">' + g(2, 50, 0.8, field(0)) + V.house(200, 116, 1.05, true) + g(334, 70, 1.02, stall(0, 0)) + '</g>',
    'An xếp ba tranh: tranh 1 ruộng rau, tranh 2 ngôi nhà, tranh 3 sạp rau ở chợ.', 'An has put three pictures in order: 1 a vegetable field, 2 a home, 3 a market stall.');
  FIG.needs = fig(164, box(4, 8, 116, 146, '#ecfccb', '#4d7c0f', 10) + [34, 62, 90].map(function (x) { return wheat(x, 92, 1.3); }).join('') + ln(14, 18, 110, 144, '#dc2626', 7) + ln(110, 18, 14, 144, '#dc2626', 7) + arr(126, 80, 170, 80) + path('M180 56 L200 26 H376 L394 56 Z', '#fb923c', '#7c2d12', 3) + box(188, 56, 198, 98, '#fef3c7', '#7c2d12', 3) + bread(287, 94, 1.3) + tx(287, 142, '?', 36),
    'Bên trái là lúa mì bị gạch chéo. Mũi tên chỉ sang tiệm bánh mì có dấu hỏi.', 'On the left is wheat, crossed out. An arrow points to a baker’s shop with a question mark.');
  FIG.park = fig(180, box(4, 130, 392, 46, '#bbf7d0', '#166534', 0) + bench(30, 112, 150) + paper(76, 98) + paper(128, 98) + bin(330, 110, 1.15) + bottleS(330, 34, 0.9) + kid(256, 108, 1.2, '#60a5fa', null, 'M13 -2 L36 -34') ,
    'Minh bỏ cái chai vào thùng rác. Trên ghế đá còn hai mẩu giấy kẹo.', 'Minh drops a bottle into the bin. Two sweet wrappers are still on the bench.');
  FIG.running = fig(186, box(4, 146, 392, 36, '#bbf7d0', '#166534', 0) + ln(96, 60, 96, 158, '#64748b', 12) + tap(116, 62, 1.5) + '<ellipse cx="196" cy="160" rx="62" ry="11" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>' + kid(324, 106, 1.3, '#f9a8d4'),
    'Vòi nước ở công viên đang chảy, không có ai dùng. Dưới đất đã đọng vũng nước.', 'A park tap is running and nobody is using it. There is a puddle on the ground.');
  FIG.wetshirt = fig(190, '<g data-ao="uot">' + shirt(90, 62, 1.35) + drops(90, 66) + '</g>' + arr(158, 74, 214, 74) + box(226, 20, 162, 154, '#fde68a', '#92400e', 6) + ln(226, 72, 388, 72, '#92400e', 4) + ln(226, 124, 388, 124, '#92400e', 4) + [46, 98, 150].map(function (y) { return dot(307, y, 7, '#92400e', '#451a03'); }).join('') + kid(180, 138, 0.95, '#60a5fa'),
    'Áo hồng đang nhỏ nước. Mũi tên chỉ áo sắp được cất vào tủ ngăn kéo.', 'A pink shirt is dripping. An arrow shows it is about to go into a chest of drawers.');
  FIG.towels2 = fig(190, ln(20, 26, 380, 26, '#64748b', 7) + hangT(90, 26, '#7dd3fc', 'Bi', true) + hangT(310, 26, '#fda4af', 'Na', false) + kid(200, 120, 1.3, '#4ade80') + drops(200, 60),
    'Khăn xanh ghi tên Bi còn ướt. Khăn hồng ghi tên Na đã khô. Bi vừa rửa mặt, mặt còn nước.', 'The blue towel with Bi’s name is wet. The pink towel with Na’s name is dry. Bi has just washed and has a wet face.');
  FIG.lowtable = fig(180, box(210, 82, 176, 14, '#d6a36a', '#78350f', 3) + ln(230, 96, 230, 164, '#78350f', 9) + ln(366, 96, 366, 164, '#78350f', 9) + '<g data-ban="thap">' + scissors(248, 68, 1) + '</g>' + kid(124, 112, 1.1, '#86efac', 'M-13 -2 L-32 -14', 'M13 -2 L44 -18') + ground(168),
    'Em bé tập đi, đang giơ tay về phía cái bàn thấp. Cây kéo nằm ngay mép bàn.', 'A toddler reaches towards a low table. A pair of scissors lies right at its edge.');
  FIG.handle = fig(206, [[8, 'a', 1], [206, 'b', -1]].map(function (p) { return box(p[0], 6, 186, 118, '#e2e8f0', '#475569', 8) + pan(p[0] + 72, 66, p[2]); }).join('') + ln(8, 128, 392, 128, '#475569', 7) + kid(140, 164, 0.72, '#f9a8d4') + kid(338, 164, 0.72, '#f9a8d4') ,
    'Hai tranh bếp nhìn từ trên. Tranh trái: cán chảo chìa ra ngoài mép bếp, phía bạn nhỏ. Tranh phải: cán chảo xoay ngang vào trong.', 'Two pictures of a cooker. Left: the pan handle sticks out over the edge towards a child. Right: the handle is turned in.');
  FIG.works = fig(196, box(4, 4, 392, 78, '#cbd5e1', '#475569', 0) + box(4, 128, 392, 64, '#475569', '#1e293b', 0) + box(4, 82, 392, 46, '#fef9c3', '#a16207', 0) + '<path d="M150 74 L200 12 L250 74 Z" fill="#b45309" stroke="#451a03" stroke-width="3"/>' + barrier(16, 112, 8) + '<g data-loi="tam">' + handIn(76, 52, 0.95) + arr(140, 98, 330, 98, '#15803d') + '</g>' + car(312, 166, 0.75, '#f87171'),
    'Vỉa hè có đống đất chắn lối. Bên cạnh có lối đi tạm, rào ngăn với xe. Vy nắm tay người lớn đi trong lối ấy.', 'A heap of earth blocks the pavement. Beside it is a path fenced off from the cars. Vy holds an adult’s hand and walks along it.');
  FIG.callover = fig(190, box(4, 4, 392, 50, '#cbd5e1', '#475569', 0) + box(4, 54, 392, 74, '#475569', '#1e293b', 0) + box(4, 128, 392, 58, '#cbd5e1', '#475569', 0) + kid(310, 38, 0.72, '#4ade80', 'M-13 -2 L-26 -26') + car(150, 92, 0.85, '#f87171') + arr(212, 92, 268, 92, '#fde047') + handIn(70, 140, 0.8),
    'Con nắm tay người lớn trên vỉa hè. Bên kia đường, một bạn giơ tay gọi. Xe đang chạy ở giữa.', 'You hold an adult’s hand on the pavement. Across the road a friend is waving. A car is driving between you.');
  FIG.hidden = fig(190, box(4, 100, 392, 86, '#475569', '#1e293b', 0) + truck(104, 92, 0.98) + '<g data-cho="thoang">' + handIn(296, 47, 1.05) + '</g>' + path('M190 34 Q226 10 262 34', 'none', '#15803d', 5) + path('M250 20 L264 36 L244 40', 'none', '#15803d', 5) + [0, 1, 2, 3].map(function (i) { return box(270 + i * 28, 126, 16, 56, '#fff', '#cbd5e1', 0); }).join(''),
    'Một xe tải to đỗ sát lề. Lan và người lớn đi ra xa xe tải, tới vạch kẻ ở chỗ trống.', 'A big truck is parked at the kerb. Lan and an adult have moved away from it to a crossing in the open.');
  FIG.oneside = fig(190, box(4, 88, 392, 98, '#475569', '#1e293b', 0) + [0, 1, 2, 3, 4].map(function (i) { return box(116 + i * 26, 98, 15, 80, '#fff', '#cbd5e1', 0); }).join('') + handIn(158, 41, 0.95) + '<g data-nhin="trai">' + path('M118 22 L44 22 M58 10 L42 22 L58 34', 'none', '#15803d', 6) + '</g><g data-xe="phai">' + flip(330, car(0, 142, 0.85, '#60a5fa')) + '</g>',
    'Con nắm tay người lớn đứng trước vạch kẻ. Mũi tên xanh chỉ: đã nhìn bên trái, không có xe. Bên phải có xe đang tới.', 'You hold an adult’s hand at a crossing. A green arrow shows you have looked left and it is clear. A car is coming from the right.');

  var ALL = [
    q('s1-sc-places-people-tt11', 'find-error', 's1-school', 1, 'Bi tìm lớp của mình. Bi tới đúng cửa chưa?', 'Bi is looking for the right classroom. Is this the door?', [
      o('Chưa, đây là 1A', 'No, this is 1A', 'Đúng rồi! Thẻ của Bi ghi 1B.', 'Right! Bi’s badge says 1B.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, cửa lớp một', 'Yes, it is Year 1', 'Trường có nhiều lớp 1. Con so chữ trên thẻ với chữ trên cửa.', 'There are many Year 1 classes. Compare the badge with the door.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: thấy số 1 là đủ
    ], 'Đọc cả số và chữ để tìm đúng lớp.', 'Read both the number and the letter to find your class.', FIG.classdoor),
    q('s1-sc-places-people-tt12', 'what-if', 's1-school', 0, 'Phòng y tế dời chỗ rồi. Mũi tên trên biển phải thế nào?', 'The nurse’s room has moved. What should the arrow on the sign do?', [
      o('Chỉ sang phải', 'Point right', 'Đúng rồi! Phòng ở đâu thì mũi tên chỉ tới đó.', 'Right! The arrow must point to where the room is.', pic(way(80, 60, 1.15, 1), 'Biển có mũi tên chỉ sang phải.', 'A sign with an arrow pointing right.')),
      o('Vẫn để như cũ', 'Stay the same', 'Con đi theo mũi tên cũ thì gặp phòng nào?', 'If you follow the old arrow, which room do you reach?', pic(way(80, 60, 1.15, -1), 'Biển có mũi tên chỉ sang trái.', 'A sign with an arrow pointing left.')) // lỗi: quên rằng phòng đổi thì biển phải đổi
    ], 'Đổi chỗ phòng thì đổi luôn biển chỉ đường.', 'When a room moves, its sign has to change too.', FIG.moved),
    q('s1-sc-safe-play-tt11', 'find-error', 's1-school', 0, 'Hai nhóm kẻ vạch chia đôi sân để chơi. Làm vậy có ổn không?', 'Two groups draw a line and share the yard. Is that a good idea?', [
      o('Ổn, khỏi va nhau', 'Yes, no bumping', 'Đúng rồi! Bóng và dây không vướng nhau.', 'Right! The ball and the rope stay apart.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Không, sân nhỏ đi', 'No, less room', 'Nếu bóng lăn vào chỗ nhảy dây thì sao?', 'What if the ball rolls into the skipping rope?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: chỉ nghĩ tới chỗ rộng hay hẹp
    ], 'Chia chỗ rõ ràng thì nhóm nào cũng chơi được.', 'When the space is shared clearly, both groups can play.', FIG.halves),
    q('s1-sc-safe-play-tt12', 'what-if', 's1-school', 1, 'Cả lớp đang vào phòng. Con nhớ ra mũ còn ở sân. Con làm gì?', 'Everyone is going in. You remember your cap is still in the yard. What do you do?', [
      o('Nói với thầy cô', 'Tell the teacher', 'Đúng rồi! Thầy cô biết con đi đâu thì mới yên tâm.', 'Right! Your teacher needs to know where you are.', pic(adult(50, 56, 1) + kid(112, 68, 0.9, '#fbbf24', 'M-13 -2 L-28 -6'), 'Một bạn nói với thầy cô.', 'A child talking to a teacher.')),
      o('Một mình ra lấy', 'Run back for it', 'Con đi một mình thì có ai biết con ở đâu không?', 'If you go alone, will anyone know where you are?', pic(capS(28, 92, 0.9) + kid(112, 62, 1, '#fbbf24', 'M-13 -2 L-32 6') + arr(88, 108, 56, 108), 'Một bạn chạy về phía cái mũ.', 'A child running back to the cap.')) // lỗi: lo mất mũ mà quên báo
    ], 'Muốn rời hàng thì báo thầy cô trước.', 'Before you leave the line, tell your teacher.', FIG.hatleft),
    q('s1-cm-places-jobs-tt11', 'find-error', 's1-community', 1, 'Rau đi qua ba nơi. An xếp tranh đúng thứ tự chưa?', 'Vegetables pass through three places. Has An put them in the right order?', [
      o('Chưa, chợ trước nhà', 'No, market then home', 'Đúng rồi! Ruộng, rồi chợ, rồi mới tới nhà.', 'Right! Field, then market, then home.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đủ ba nơi', 'Yes, all three', 'Đủ tranh rồi. Nhà mình mua rau ở đâu mang về?', 'All three are there. Where do we buy vegetables to bring home?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: đủ tranh là tưởng đúng thứ tự
    ], 'Người trồng hái rau, người bán bày ở chợ, rồi nhà mình mua.', 'Growers pick them, sellers put them out, then we buy them.', FIG.route),
    q('s1-cm-places-jobs-tt12', 'what-if', 's1-community', 0, 'Lúa mì xay ra bột. Không ai trồng lúa mì thì tiệm bánh thiếu gì?', 'Wheat is ground into flour. If nobody grew wheat, what would the baker run out of?', [
      o('Bột làm bánh', 'Flour', 'Đúng rồi! Người làm bánh cần người trồng lúa mì.', 'Right! Bakers need people who grow wheat.', pic(flour(80, 62, 1.15), 'Một bao bột.', 'A bag of flour.')),
      o('Lò nướng bánh', 'Ovens', 'Lò làm bằng sắt. Lúa mì xay ra thì được gì?', 'Ovens are made of metal. What do you get from wheat?', pic(oven(80, 60, 1.15), 'Một cái lò nướng.', 'An oven.')) // lỗi: thấy tiệm bánh là nghĩ tới lò
    ], 'Người làm nghề này cần người làm nghề khác.', 'People in one job need people in other jobs.', FIG.needs),
    q('s1-cm-care-customs-tt11', 'find-error', 's1-community', 0, 'Ăn uống xong, Minh bỏ chai rồi về. Minh dọn sạch chưa?', 'After a snack, Minh bins the bottle and goes home. Is the place clean?', [
      o('Chưa, sót giấy kẹo', 'No, wrappers are left', 'Đúng rồi! Giấy nhỏ cũng là rác.', 'Right! Small bits are litter too.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đã bỏ chai', 'Yes, bottle binned', 'Con nhìn lại ghế Minh vừa ngồi. Còn gì trên đó?', 'Look at the bench again. Is anything still on it?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chỉ để ý món rác to
    ], 'Trước khi về, nhìn lại chỗ mình ngồi một lượt.', 'Before you leave, look back at where you sat.', FIG.park),
    q('s1-cm-care-customs-tt12', 'what-if', 's1-community', 1, 'Vòi nước công viên đang chảy, chẳng ai dùng. Con làm gì?', 'A park tap is running and nobody is using it. What do you do?', [
      o('Khoá vòi lại', 'Turn it off', 'Đúng rồi! Của chung thì ai cũng giữ.', 'Right! We all look after shared things.', pic(tap(74, 56, 1.4).replace(/#38bdf8/g, 'none'), 'Vòi nước đã khoá.', 'A tap that is turned off.')),
      o('Để vậy rồi đi', 'Leave it running', 'Nước ấy của mọi người. Chảy hoài thì sao?', 'That water is for everyone. What if it keeps running?', pic(tap(74, 50, 1.4), 'Vòi nước đang chảy.', 'A running tap.')) // lỗi: nghĩ không phải của mình
    ], 'Đồ dùng chung cũng cần giữ như đồ ở nhà.', 'Look after shared things as you do at home.', FIG.running),
    q('s1-fh-care-tt11', 'find-error', 's1-family-home', 1, 'An gấp chiếc áo này rồi cất vào tủ. An làm đúng chưa?', 'An folds this shirt and puts it away. Is that right?', [
      o('Chưa, áo còn ướt', 'No, it is still wet', 'Đúng rồi! Áo ướt cất tủ dễ bị mốc.', 'Right! Wet clothes in a drawer can go mouldy.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, áo giặt rồi', 'Yes, it is washed', 'Con nhìn dưới gấu áo. Có gì đang rơi xuống?', 'Look under the shirt. What is falling from it?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: giặt xong là cất
    ], 'Giặt xong thì phơi khô, sau đó mới gấp.', 'After washing, dry the clothes first, then fold them.', FIG.wetshirt),
    q('s1-fh-care-tt12', 'what-if', 's1-family-home', 0, 'Bi vừa rửa mặt xong. Bi lau bằng khăn nào?', 'Bi has just washed. Which towel should Bi use?', [
      o('Khăn của Bi', 'Bi’s towel', 'Đúng rồi! Khăn mặt thì mỗi người một cái.', 'Right! Everyone has their own face towel.', pic(box(46, 14, 68, 92, '#fff', '#334155', 4) + plate(80, 60, 'Bi'), 'Khăn ghi tên Bi.', 'A towel with the name Bi.')),
      o('Khăn của Na', 'Na’s towel', 'Khăn ấy khô thật. Nhưng trên khăn ghi tên ai?', 'It is dry, yes. But whose name is on it?', pic(box(46, 14, 68, 92, '#fff', '#334155', 4) + plate(80, 60, 'Na'), 'Khăn ghi tên Na.', 'A towel with the name Na.')) // lỗi: chọn khăn khô mà quên của ai
    ], 'Khăn mặt, bàn chải là đồ dùng riêng.', 'Face towels and toothbrushes are not for sharing.', FIG.towels2),
    q('s1-fh-safety-tt11', 'find-error', 's1-family-home', 1, 'Mai cất kéo lên bàn này. Em bé đang tập đi. Ổn chưa?', 'Mai puts the scissors on this table. The baby is learning to walk. Is that safe?', [
      o('Chưa, em với tới', 'No, baby can reach', 'Đúng rồi! Nhờ người lớn cất chỗ cao hơn.', 'Right! Ask an adult to put them somewhere higher.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, để trên bàn', 'Yes, it is on a table', 'Con nhìn tay em bé. Bàn cao hơn hay thấp hơn đầu em?', 'Look at the baby’s hand. Is the table higher or lower than the baby’s head?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: để trên bàn là tưởng cao
    ], 'Đồ sắc phải để chỗ em bé không với tới.', 'Keep sharp things where little ones cannot get them.', FIG.lowtable),
    q('s1-fh-safety-tt12', 'what-if', 's1-family-home', 0, 'Người lớn xoay cán chảo vào trong. Để làm gì?', 'An adult turns the pan handle in. What is that for?', [
      o('Khó bị va đổ', 'Harder to knock', 'Đúng rồi! Cán chìa ra thì dễ bị quơ đổ.', 'Right! A handle that sticks out is easy to knock.', pic(pan(58, 60, -1), 'Chảo có cán xoay vào trong.', 'A pan with its handle turned in.')),
      o('Mau chín hơn', 'It cooks faster', 'Lửa vẫn thế mà. Con nhìn bạn nhỏ đứng gần bếp.', 'The heat is the same. Look at the child near the cooker.', pic(pan(80, 50, 1).replace(/^<g [^>]*>/, '<g>') + path('M34 34 q-8 9 0 18 q8 9 0 18 M126 34 q-8 9 0 18 q8 9 0 18', 'none', '#64748b', 5), 'Chảo đang bốc hơi.', 'A steaming pan.')) // lỗi: không để ý chỗ cán chìa ra
    ], 'Con đứng xa bếp, chảo nóng để người lớn lo.', 'Stand well back from the cooker. Hot pans are for adults.', FIG.handle),
    q('s1-rs-walk-tt11', 'find-error', 's1-road-safety', 0, 'Vỉa hè đang sửa. Vy và người lớn đi lối này. Đúng chưa?', 'The pavement is being mended. Vy and an adult walk this way. Is that right?', [
      o('Đúng, có rào chắn', 'Yes, there’s a fence', 'Đúng rồi! Rào ngăn người với xe.', 'Right! The fence keeps people and cars apart.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, lên vỉa hè', 'No, not the pavement', 'Trên vỉa hè có gì chắn lối? Còn đi được không?', 'What is in the way on the pavement? Can you get past?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ phải đi đúng trên vỉa hè
    ], 'Lối cũ bị chắn thì theo lối tạm có rào.', 'If the way is blocked, use the fenced path.', FIG.works),
    q('s1-rs-walk-tt12', 'what-if', 's1-road-safety', 1, 'Bạn gọi con từ bên kia đường. Con làm gì?', 'A friend calls you from across the road. What do you do?', [
      o('Vẫy tay, đứng yên', 'Wave and stay put', 'Đúng rồi! Lát nữa người lớn dắt con qua.', 'Right! An adult can take you over later.', pic(adult(50, 56, 1) + kid(108, 68, 0.9, '#fbbf24', 'M-13 -2 L-28 -2', 'M13 -2 L28 -28'), 'Một bạn nắm tay người lớn và vẫy tay.', 'A child holding an adult’s hand and waving.')),
      o('Chạy sang ngay', 'Run straight over', 'Giữa con và bạn có gì đang chạy?', 'What is moving between you and your friend?', pic(kid(66, 60, 1.05, '#fbbf24', null, 'M13 -2 L30 -12') + arr(98, 100, 146, 100), 'Một bạn chạy đi một mình.', 'A child running off alone.')) // lỗi: mừng gặp bạn mà quên nhìn xe
    ], 'Thấy bạn bên kia đường, con vẫn nắm tay người lớn.', 'Even if you see a friend, keep hold of the adult’s hand.', FIG.callover),
    q('s1-rs-cross-tt11', 'find-error', 's1-road-safety', 1, 'Lan và người lớn tránh xa xe tải rồi mới qua đường. Đúng chưa?', 'Lan and an adult move away from the truck before they cross. Is that right?', [
      o('Đúng, dễ thấy xe', 'Yes, they can see', 'Đúng rồi! Xe khác cũng nhìn thấy hai người.', 'Right! Drivers can see them too.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, đi xa hơn', 'No, it is further', 'Đứng sát xe tải thì con có thấy xe đang tới không?', 'Right beside the truck, could you see a car coming?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: chỉ nghĩ tới đường ngắn
    ], 'Xe đỗ to che mắt mình và che cả mắt người lái xe.', 'A big parked truck hides you from drivers and drivers from you.', FIG.hidden),
    q('s1-rs-cross-tt12', 'what-if', 's1-road-safety', 0, 'Bên trái không có xe. Con và người lớn làm gì tiếp?', 'It is clear on the left. What do you and the adult do next?', [
      o('Nhìn bên phải', 'Look right', 'Đúng rồi! Phía ấy đang có xe tới.', 'Right! A car is coming from that side.', pic(path('M22 60 Q80 8 138 60 Q80 112 22 60 Z', '#fff', '#334155', 4) + dot(98, 60, 17, '#475569', INK) + arr(60, 112, 116, 112), 'Con mắt nhìn sang phải.', 'An eye looking right.')),
      o('Bước qua luôn', 'Cross straight away', 'Đường có hai phía. Con mới nhìn mấy phía?', 'A road has two sides. How many have you checked?', pic(adult(50, 56, 1) + kid(100, 68, 0.9, '#fbbf24', 'M-13 -2 L-28 -2') + arr(122, 100, 154, 100), 'Hai người bước đi.', 'Two people walking on.')) // lỗi: một phía vắng là đi
    ], 'Nhìn cả hai phía, xe dừng hẳn rồi mới qua.', 'Look both ways. Cross only when the cars have stopped.', FIG.oneside)
  ];

  KL.tnxh1BaiMoi16Drills = [
    { id: 'tnxh1-bm-truong-hoc-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: trường học (phần 6)', en: 'Nature and Society 1 · Practise: my school (part 6)' }, goal: GOAL,
      levels: [lv('s1-sc-places-people', 'Các nơi, mọi người ở trường', 'Places and people at school'), lv('s1-sc-safe-play', 'Chơi an toàn', 'Playing safely')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-noi-em-song-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: nơi em sống (phần 6)', en: 'Nature and Society 1 · Practise: where I live (part 6)' }, goal: GOAL,
      levels: [lv('s1-cm-places-jobs', 'Các nơi và công việc', 'Places and jobs'), lv('s1-cm-care-customs', 'Cư xử nơi chung', 'Behaving in shared places')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-gia-dinh-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: gia đình và ngôi nhà (phần 6)', en: 'Nature and Society 1 · Practise: family and home (part 6)' }, goal: GOAL,
      levels: [lv('s1-fh-care', 'Giúp việc nhà, giữ nhà gọn', 'Helping and tidying'), lv('s1-fh-safety', 'An toàn trong nhà', 'Safe at home')], questions: ALL.slice(8, 12) },
    { id: 'tnxh1-bm-di-bo-an-toan-6', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: đi đường an toàn (phần 6)', en: 'Nature and Society 1 · Practise: road safety (part 6)' }, goal: GOAL,
      levels: [lv('s1-rs-walk', 'Đi đúng chỗ, đội mũ', 'Where to walk, helmets'), lv('s1-rs-cross', 'Qua đường', 'Crossing the road')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi16Drills };
})(typeof window !== 'undefined' ? window : globalThis);
