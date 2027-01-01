/* Tự nhiên và Xã hội 1, luyện thêm cho bốn bài (đi đường an toàn; cơ thể khoẻ; các bộ phận cơ thể; giữ gìn giác quan): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt9, -tt10), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-road-safety, s1-healthy-body, s1-body-parts, s1-senses-care.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-20.test.js.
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
  function car(x, y, s, c) { return g(x, y, s, path('M-52 14 V-6 H-32 L-18 -28 H18 L32 -6 H52 V14 Z', c, INK, 3) + path('M-24 -7 L-14 -22 H14 L24 -7 Z', '#e0f2fe', INK, 2) + dot(-28, 16, 11, '#334155') + dot(28, 16, 11, '#334155'), 'car'); }
  function walker(x, y, s, c) { return g(x, y, s, dot(0, -20, 6, c, c) + path('M0 -10 V8 M0 8 L-9 24 M0 8 L9 24 M0 -6 L-10 4 M0 -6 L10 4', 'none', c, 5)); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function adult(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56'); }
  function tap(x, y, s) { return g(x, y, s, path('M-30 0 H6 Q18 0 18 14', 'none', '#475569', 13) + path('M-30 0 H6 Q18 0 18 14', 'none', '#cbd5e1', 8) + path('M-8 -6 V-16 M-18 -17 H2', 'none', '#475569', 6) + path('M14 24 V46 M22 24 V46', 'none', '#38bdf8', 4)); }
  function zebra(x0, n, y, hh) { var s = '', i; for (i = 0; i < n; i++) s += box(x0 + i * 22, y, 12, hh, '#f8fafc', '#cbd5e1', 0); return s; }
  function pedLight(x, y, go) { return '<g data-den="' + (go ? 'xanh' : 'do') + '">' + ln(x, y + 26, x, y + 74, '#334155', 6) + box(x - 21, y - 28, 42, 56, '#0f172a', '#334155', 6) + walker(x, y + 2, 0.82, go ? '#4ade80' : '#f87171') + '</g>'; }
  function specs(x, y, s) { return g(x, y, s, dot(-20, 0, 15, '#e0f2fe', INK) + dot(20, 0, 15, '#e0f2fe', INK) + path('M-5 -2 Q0 -8 5 -2 M-35 -3 L-46 -9 M35 -3 L46 -9', 'none', INK, 4)); }
  function shoes(x, y, s) { return g(x, y, s, [-44, 14].map(function (d) { return path('M' + d + ' -8 h18 q8 14 34 16 v14 h-52 Z', '#fff', INK, 3) + path('M' + (d + 14) + ' 2 l12 -4 M' + (d + 22) + ' 8 l10 -5', 'none', '#2563eb', 3) + ln(d, 22, d + 52, 22, '#94a3b8', 5); }).join('')); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function sitter(x, y, s, c) { return g(x, y, s, box(-16, 26, 34, 7, '#a16207', '#78350f', 2) + path('M-11 33 V52 M14 33 V52', 'none', '#78350f', 5) + path('M0 22 H26 V48', 'none', '#1e3a8a', 9) + box(-14, -8, 28, 34, c, '#334155', 9) + arm('M6 2 L26 8') + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="8" cy="-22" r="2" fill="' + INK + '"/>', 'ngoi'); }
  function carFront(x, y, s, c) { return g(x, y, s, box(-27, 8, 12, 18, '#334155', INK, 3) + box(15, 8, 12, 18, '#334155', INK, 3) + path('M-24 -6 L-17 -28 H17 L24 -6 Z', '#e0f2fe', INK, 3) + box(-30, -8, 60, 26, c, INK, 6) + dot(-20, 4, 5, '#fef9c3', INK) + dot(20, 4, 5, '#fef9c3', INK)); }
  function tv(x, y, s) { return g(x, y, s, box(-44, -32, 88, 58, '#1e293b', INK, 5) + box(-37, -25, 74, 44, '#7dd3fc', INK, 2) + path('M-10 -15 L16 -3 L-10 9 Z', '#fff', '#0369a1') + path('M-18 34 H18 M0 26 V34', 'none', INK, 6)); }
  function ear(x, y, s) { return g(x, y, s, path('M-12 26 Q-24 0 -14 -18 Q0 -36 16 -20 Q26 -4 10 8 Q6 14 4 22 Q-2 34 -12 26 Z', SKIN, EDGE, 3) + path('M-6 12 Q-14 -8 0 -16 Q12 -16 10 -4 Q2 0 2 8', 'none', EDGE, 3)); }
  function sportBall(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function clock4(x, y, r, h) { var a = h * Math.PI / 6; return '<g data-gio="' + h + '">' + dot(x, y, r, '#fff', '#334155') + [[12, 0, -1], [3, 1, 0], [6, 0, 1], [9, -1, 0]].map(function (p) { return tx(x + p[1] * (r - 15), y + p[2] * (r - 15) + 9, p[0], 26); }).join('') + [1, 2, 4, 5, 7, 8, 10, 11].map(function (n) { var b = n * Math.PI / 6; return ln(x + (r - 4) * Math.sin(b), y - (r - 4) * Math.cos(b), x + (r - 12) * Math.sin(b), y - (r - 12) * Math.cos(b), '#334155', 4); }).join('') + ln(x, y, x, y - r * 0.55, '#2563eb', 5) + ln(x, y, x + r * 0.5 * Math.sin(a), y - r * 0.5 * Math.cos(a), '#dc2626', 9) + dot(x, y, 5, INK) + '</g>'; }
  function waves(x, y, s) { return g(x, y, s, path('M0 -9 q9 9 0 18 M11 -18 q17 18 0 36', 'none', '#dc2626', 5)); }
  function flask(x, y, s) { return g(x, y, s, box(-8, -38, 16, 12, '#2563eb', '#1e3a8a', 3) + path('M-7 -26 H7 Q18 -18 18 -6 V34 H-18 V-6 Q-18 -18 -7 -26 Z', '#e0f2fe', '#1e3a8a', 3) + path('M-15 2 H15 V31 H-15 Z', '#38bdf8', '#38bdf8', 1), 'chai'); }
  function phones(x, y, s) { return g(x, y, s, path('M-17 -22 Q-18 -46 0 -46 Q18 -46 17 -22', 'none', '#7c3aed', 5) + box(-23, -30, 10, 18, '#7c3aed', '#4c1d95', 4) + box(13, -30, 10, 18, '#7c3aed', '#4c1d95', 4)); }
  function bus(x, y, s) { return g(x, y, s, box(-110, -62, 220, 108, '#fbbf24', '#92400e', 14) + [-98, -56, -14].map(function (d) { return box(d, -48, 36, 34, '#e0f2fe', '#92400e', 4); }).join('') + box(30, -48, 34, 88, '#e0f2fe', '#92400e', 3) + ln(47, -48, 47, 40, '#92400e', 3) + box(74, -48, 32, 40, '#e0f2fe', '#92400e', 4) + dot(-64, 48, 18, '#334155') + dot(84, 48, 18, '#334155'), 'bus'); }
  function brushT(x, y, s) { return g(x, y, s, box(-46, 4, 92, 10, '#38bdf8', '#0369a1', 5) + box(12, -10, 30, 14, '#fff', '#0369a1', 2) + path('M10 -12 q8 -14 16 -4 q10 -12 18 4 Z', '#f9a8d4', '#9d174d', 2.5)); }
  function biscuit(x, y, r) { return dot(x, y, r, '#fbbf24', '#92400e') + [[-0.4, -0.3], [0.35, -0.35], [0, 0.25], [-0.45, 0.4], [0.5, 0.3]].map(function (p) { return dot(x + p[0] * r, y + p[1] * r, 3, '#78350f', '#78350f'); }).join(''); }
  function bed(x, y, s) { return g(x, y, s, box(-50, 0, 100, 24, '#93c5fd', '#1e3a8a', 7) + box(-50, 22, 100, 9, '#d97706', '#78350f', 2) + box(-46, -14, 30, 18, '#fff', '#64748b', 7) + dot(-30, -14, 13, SKIN, EDGE) + path('M-43 -18 Q-30 -36 -17 -18 Q-28 -24 -43 -18 Z', INK, INK, 1), 'giuong'); }
  function pane(x, w, art) { return box(x, 12, w, 152, '#fff', '#94a3b8', 10) + art; }
  function tag(x, y, w, vi, en, x1, y1, x2, part) { return '<g data-nhan="' + part + '">' + box(x, y, w, 40, '#fef9c3', '#a16207', 8) + sw(x + w / 2, y + 29, vi, en, 26) + arr(x1, y1, x2, y1, '#dc2626') + '</g>'; }
  function back(x, y, s) { return g(x, y, s, path('M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm('M-13 -2 L-22 16') + arm('M13 -2 L22 16') + box(-14, -8, 28, 36, '#fbbf24', '#334155', 9) + dot(0, -24, 15, INK, INK)); }
  function hot(x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 1.1 + '" fill="none" stroke="#dc2626" stroke-width="5"/>'; }
  function flower(x, y, s) { return g(x, y, s, ln(0, 10, 0, 50, '#15803d', 7) + [0, 1, 2, 3, 4].map(function (i) { var a = i * Math.PI * 0.4 - Math.PI / 2; return dot(17 * Math.cos(a), 17 * Math.sin(a), 11, '#f472b6', '#9d174d'); }).join('') + dot(0, 0, 9, '#fde047', '#a16207')); }
  function blur(draw, x, y) { return [[-9, -5], [8, -6], [-4, 7], [6, 6]].map(function (p) { return '<g opacity="0.27">' + draw(x + p[0], y + p[1], 1.05) + '</g>'; }).join(''); }
  function curtain(x, y) { return box(x - 48, y - 40, 96, 80, '#bae6fd', '#0369a1', 3) + path('M' + (x - 54) + ' ' + (y - 42) + ' h54 v88 q-9 -8 -18 0 q-9 -8 -18 0 q-9 -8 -18 0 Z M' + x + ' ' + (y - 42) + ' h54 v88 q-9 -8 -18 0 q-9 -8 -18 0 q-9 -8 -18 0 Z', '#c4b5fd', '#4c1d95', 3) + ln(x - 62, y - 44, x + 62, y - 44, '#78350f', 6); }

  var FIG = {};
  FIG.kerb = fig(196, box(4, 150, 236, 40, '#e2e8f0', '#64748b', 0) + box(240, 150, 156, 40, '#64748b', '#334155', 0) + carFront(326, 122, 1.7, '#f87171') + adult(110, 92, 1.2) + kid(186, 104, 1.1, '#fbbf24') + arm('M136 110 L160 122'),
    'Bi áo vàng và một người lớn nắm tay nhau đi trên vỉa hè. Bi đi ở phía có xe chạy.', 'Bi, in yellow, and an adult walk hand in hand on the pavement. Bi is on the side where the cars are.');
  FIG.phones = fig(196, box(4, 138, 392, 52, '#64748b', '#334155', 0) + box(4, 104, 392, 34, '#e2e8f0', '#64748b', 0) + car(80, 150, 1.15, '#f87171') + waves(150, 140, 1) + kid(236, 70, 1.1, '#fbbf24') + phones(236, 70, 1.1) + pedLight(348, 44, false),
    'Bi đeo tai nghe đi trên vỉa hè. Phía trước có đèn đỏ. Phía sau có ô tô đang bấm còi.', 'Bi walks on the pavement with headphones on. Ahead is a red light. Behind, a car is sounding its horn.');
  FIG.red = fig(196, box(150, 118, 170, 70, '#64748b', '#334155', 0) + zebra(166, 7, 122, 62) + adult(50, 102, 1.25) + kid(112, 114, 1.15, '#fbbf24') + pedLight(362, 70, false) + ln(6, 176, 150, 176, '#94a3b8', 6) + ln(320, 146, 394, 146, '#94a3b8', 6),
    'Lan và người lớn đứng trước vạch kẻ đường. Đèn cho người đi bộ màu đỏ. Trên đường không có xe.', 'Lan and an adult stand at the crossing. The walking light is red. There are no cars on the road.');
  FIG.bus = fig(206, box(4, 104, 392, 46, '#64748b', '#334155', 0) + bus(270, 76, 1.05) + box(4, 150, 392, 50, '#e2e8f0', '#64748b', 0) + kid(50, 138, 1.05, '#fbbf24') + adult(98, 130, 1.1),
    'Xe buýt to màu vàng đỗ sát vỉa hè, che gần hết mặt đường. Con và người lớn vừa xuống, đứng trên vỉa hè.', 'A big yellow bus is parked at the pavement and hides most of the road. You and an adult have just got off.');
  FIG.night = fig(176, pane(6, 116, brushT(64, 90, 0.95)) + pane(142, 116, biscuit(180, 74, 21) + biscuit(218, 106, 21)) + pane(278, 116, moon(364, 42, 14, '#fff') + bed(336, 100, 0.95)) + arr(124, 88, 140, 88) + arr(260, 88, 276, 88),
    'Ba tranh theo thứ tự: bàn chải đánh răng, hai chiếc bánh quy, Bi nằm trên giường.', 'Three pictures in order: a toothbrush, two biscuits, then Bi in bed.');
  FIG.shoes = fig(176, pane(6, 170, tap(64, 50, 1.25) + dot(80, 118, 17, SKIN, EDGE) + dot(102, 122, 17, SKIN, EDGE) + [[66, 104], [92, 100], [118, 110], [90, 138], [122, 134]].map(function (p) { return dot(p[0], p[1], 8, '#fff', '#7dd3fc'); }).join('')) + arr(184, 88, 214, 88) + pane(222, 172, kid(272, 106, 1.05, '#f9a8d4', null, 'M13 -2 L30 2') + shoes(334, 88, 0.6) + box(300, 104, 84, 8, '#d6a36a', '#92400e', 2) + ln(306, 112, 306, 154, '#92400e', 5) + ln(378, 112, 378, 154, '#92400e', 5)),
    'Tranh trước: hai bàn tay có bọt xà phòng dưới vòi nước. Tranh sau: Na đặt đôi giày lên kệ.', 'First picture: two soapy hands under a tap. Next picture: Na puts a pair of shoes on a shelf.');
  FIG.drink = fig(196, sun(340, 50, 24) + kid(150, 112, 1.4, '#4ade80', null, 'M13 -2 L30 -8') + flask(200, 92, 0.9) + [[118, 70], [186, 60], [112, 92]].map(function (p) { return path('M' + p[0] + ' ' + (p[1] - 8) + ' q8 11 0 14 q-8 -3 0 -14 Z', '#38bdf8', '#0369a1', 1.5); }).join('') + sportBall(290, 160, 18) + ground(182),
    'Trời nắng to. An đổ mồ hôi, tay cầm chai nước. Quả bóng nằm trên sân.', 'The sun is strong. An is sweating and holds a water bottle. The ball lies on the ground.');
  FIG.sleep = fig(206, pane(6, 188, clock4(100, 82, 56, 9)) + pane(206, 188, clock4(300, 82, 56, 10)) + tx(100, 194, 'An', 32) + sw(300, 194, 'Hà', 'Ha', 32),
    'Giờ đi ngủ buổi tối. Đồng hồ của An chỉ 9 giờ. Đồng hồ của Hà chỉ 10 giờ.', 'Bedtimes at night. An’s clock shows 9. Ha’s clock shows 10.');
  FIG.labels = fig(230, kid(200, 106, 2.2, '#fbbf24') + tag(8, 78, 124, 'Vai', 'Shoulder', 134, 98, 168, 'vai') + tag(258, 166, 134, 'Khuỷu tay', 'Elbow', 256, 186, 224, 'goi'),
    'Hình một bạn nhỏ có hai nhãn. Nhãn “Vai” chỉ vào vai. Nhãn “Khuỷu tay” chỉ vào chỗ gập giữa chân.', 'A drawing of a child with two labels. “Shoulder” points to the shoulder. “Elbow” points to the bend in the leg.');
  FIG.lie = fig(176, box(30, 126, 340, 18, '#86efac', '#166534', 8) + box(150, 88, 104, 38, '#fbbf24', '#334155', 14) + path('M250 108 H336 V96', 'none', '#1e3a8a', 15) + dot(118, 100, 25, SKIN, EDGE) + path('M96 90 Q88 126 122 125 Q104 116 104 96 Z', INK, INK, 2) + path('M112 76 L118 64 L126 76', SKIN, EDGE, 3) + dot(130, 86, 2.6, INK) + path('M170 98 H226', 'none', EDGE, 13) + path('M170 98 H226', 'none', SKIN, 8) + path('M168 54 Q206 18 244 52 M244 52 l-15 -3 M244 52 l2 -15', 'none', '#dc2626', 6),
    'Bi nằm trên thảm, mặt hướng lên trời. Mũi tên cong cho thấy Bi sắp lật người lại.', 'Bi lies on a mat with face up. A curved arrow shows Bi is about to roll over.');
  FIG.rope = fig(196, path('M150 92 Q110 10 200 8 Q290 10 250 92 Q262 176 200 178 Q138 176 150 92', 'none', '#dc2626', 6) + kid(200, 100, 1.3, '#4ade80', 'M-13 -2 L-36 -4', 'M13 -2 L36 -4') + ground(186),
    'Một bạn đang nhảy dây. Hai tay cầm hai đầu dây, hai chân nhấc khỏi mặt đất.', 'A child is skipping. Both hands hold the ends of the rope, and both feet are off the ground.');
  FIG.story = fig(176, pane(6, 170, sitter(66, 88, 1.15, '#fbbf24') + path('M94 86 L122 74 L128 100 L100 108 Z', '#fff', INK, 3)) + arr(182, 88, 216, 88) + pane(222, 172, sitter(262, 94, 1.05, '#fbbf24') + adult(356, 88, 1.1) + '<g transform="translate(334 60) scale(-1 1)">' + waves(0, 0, 0.8) + '</g>'),
    'Tranh trước: Bi ngồi đọc sách. Tranh sau: Bi ngồi nghe người lớn kể chuyện, không cầm sách.', 'First: Bi sits and reads a book. Next: Bi has no book and listens to an adult telling a story.');
  FIG.lamp = fig(196, box(20, 14, 250, 168, '#fff', '#475569', 6) + [46, 72, 98, 124, 150].map(function (y) { return ln(38, y, 250, y, '#bfdbfe', 3); }).join('') + path('M44 92 q8 -14 14 0 t14 0 t14 0 t14 0 t14 0', 'none', INK, 4) + '<g data-part="bong"><path d="M216 84 L96 60 L70 142 L206 136 Z" fill="#334155" opacity="0.5"/></g>' + path('M172 96 L214 112', 'none', '#f59e0b', 8) + path('M250 164 Q236 116 206 98 Q190 104 204 120 L216 172 Z', SKIN, EDGE, 4) + path('M322 46 L372 30 L386 72 L334 86 Z', '#38bdf8', '#0369a1', 4) + dot(326, 68, 13, '#fde047', '#a16207') + path('M306 62 L284 54 M306 74 L282 80 M314 86 L300 100', 'none', '#f59e0b', 5) + path('M376 80 Q392 130 366 172', 'none', '#475569', 7) + box(338, 170, 54, 12, '#475569', INK, 4),
    'Quyển vở, bàn tay phải cầm bút và chiếc đèn ở bên phải. Bóng bàn tay đổ lên dòng chữ.', 'A notebook, a right hand holding a pencil, and a lamp on the right. The hand’s shadow falls on the writing.');
  FIG.glare = fig(196, box(14, 14, 104, 100, '#e0f2fe', '#0369a1', 4) + sun(66, 60, 19) + '<path data-part="nang" d="M118 20 L350 66 L330 112 L118 112 Z" fill="#fde68a" opacity="0.6"/>' + tv(316, 92, 1.45) + '<ellipse cx="318" cy="86" rx="40" ry="21" fill="#fffbeb" stroke="#fbbf24" stroke-width="3"/>' + kid(188, 124, 1.15, '#f9a8d4') + ground(184),
    'Nắng từ cửa sổ rọi vào màn hình, làm một mảng màn hình trắng loá.', 'Sunlight from the window falls on the screen and makes a bright white patch.');
  FIG.ear = fig(196, kid(110, 116, 1.4, '#f9a8d4', null, 'M13 -2 L28 -12 L17 -22') + adult(296, 106, 1.35) + path('M150 20 H236 Q246 20 246 30 V74 Q246 84 236 84 H176 L148 96 L156 82 Q144 80 144 70 V30 Q144 20 150 20 Z', '#fff', '#475569', 3) + ear(196, 54, 0.8) + ground(188),
    'Hà để tay lên tai và nói chuyện về tai của mình với một người lớn.', 'Ha puts a hand to one ear and tells an adult about it.');
  FIG.specs = fig(196, kid(90, 116, 1.45, '#f9a8d4', null, null, null, specs(0, -23, 0.36)) + arr(142, 96, 176, 96) + specs(212, 96, 0.72) + kid(320, 116, 1.45, '#4ade80') + ground(188),
    'Na áo hồng đeo kính. An áo xanh không đeo kính. Mũi tên chỉ chiếc kính từ Na sang An.', 'Na, in pink, wears glasses. An, in green, does not. An arrow shows the glasses going from Na to An.');

  var ALL = [
    q('s1-rs-walk-tt9', 'explain', 's1-road-safety', 1, 'Bi nắm tay người lớn đi trên vỉa hè. Đi thế này ổn chưa?', 'Bi holds an adult’s hand on the pavement. Is this a good way to walk?', [
      o('Chưa, Bi gần xe', 'No, Bi is near traffic', 'Đúng rồi! Bi nên đổi sang phía trong.', 'Right! Bi should swap to the inside.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, có nắm tay', 'Yes, they hold hands', 'Con nhìn xem ai đang đi sát lòng đường?', 'Who is walking right beside the road?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: nắm tay là tưởng đủ an toàn
    ], 'Trẻ em đi phía trong, người lớn đi phía có xe.', 'Children walk on the inside. The adult walks nearer the cars.', FIG.kerb),
    q('s1-rs-walk-tt10', 'what-if', 's1-road-safety', 0, 'Bi đeo tai nghe đi bộ. Bỏ ra thì Bi biết thêm gì?', 'Bi walks with headphones on. If they come off, what more can Bi notice?', [
      o('Có tiếng còi xe', 'A car horn', 'Đúng rồi! Xe ở sau lưng, phải nghe mới biết.', 'Right! The car is behind, so Bi has to hear it.', pic(car(64, 70, 0.95, '#f87171') + waves(124, 56, 1.1), 'Ô tô bấm còi.', 'A car sounding its horn.')),
      o('Đèn đang đỏ', 'The light is red', 'Lúc đeo tai nghe, mắt Bi có thấy đèn không?', 'With headphones on, can Bi still see the light?', pic(pedLight(80, 38, false), 'Đèn đỏ cho người đi bộ.', 'A red walking light.')) // lỗi: không tách việc của tai và mắt
    ], 'Đi đường, con để tai nghe được tiếng xe.', 'Near roads, keep your ears free to hear cars.', FIG.phones),
    q('s1-rs-cross-tt9', 'explain', 's1-road-safety', 0, 'Đường vắng mà Lan và người lớn vẫn đứng đợi. Đúng chưa?', 'The road is empty, but Lan and the adult still wait. Is that right?', [
      o('Đúng, đèn còn đỏ', 'Yes, the light is red', 'Đúng rồi! Đèn đỏ thì mình đợi.', 'Right! We wait at a red light.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, có xe đâu', 'No, there are no cars', 'Con nhìn đèn cho người đi bộ. Đèn đang màu gì?', 'Look at the walking light. What colour is it?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: thấy vắng xe là đi
    ], 'Đường vắng, xe vẫn có thể chạy tới rất nhanh.', 'Even on an empty road, a car can come fast.', FIG.red),
    q('s1-rs-cross-tt10', 'what-if', 's1-road-safety', 1, 'Con và người lớn vừa xuống xe buýt. Muốn qua đường thì làm sao?', 'You and an adult just got off the bus. How do you cross the road?', [
      o('Đợi xe buýt đi', 'Wait till it leaves', 'Đúng rồi! Lúc ấy mới nhìn rõ đường.', 'Right! Then you can see the road clearly.', pic(bus(70, 62, 0.52) + arr(132, 62, 154, 62), 'Xe buýt chạy đi.', 'The bus drives away.')),
      o('Qua trước đầu xe', 'Cross in front of it', 'Đứng sát xe to, con có thấy xe khác đang tới không?', 'Close to a big bus, can you see other cars coming?', pic(bus(46, 62, 0.38) + kid(108, 66, 0.7, '#fbbf24') + adult(134, 60, 0.75), 'Hai người đi qua trước đầu xe buýt.', 'Two people walk in front of the bus.')) // lỗi: quên xe to che mất xe khác
    ], 'Xe buýt đi rồi, con cùng người lớn nhìn hai bên.', 'When the bus has gone, look both ways with an adult.', FIG.bus),
    q('s1-hb-hygiene-tt9', 'explain', 's1-healthy-body', 0, 'Buổi tối, Bi làm lần lượt thế này. Bi làm ổn chưa?', 'This is what Bi does at night, in order. Is that all right?', [
      o('Chưa, ăn sau chải', 'No, ate after brushing', 'Đúng rồi! Vụn bánh bám răng cả đêm.', 'Right! Crumbs stay on the teeth all night.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đã chải răng', 'Yes, teeth are brushed', 'Lúc Bi lên giường, trong miệng còn gì?', 'When Bi gets into bed, what is left in the mouth?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chải răng rồi là xong, không xét thứ tự
    ], 'Chải răng là việc cuối cùng trước khi ngủ.', 'Brushing is the last thing to do before bed.', FIG.night),
    q('s1-hb-hygiene-tt10', 'what-if', 's1-healthy-body', 1, 'Na rửa tay, rồi cất giày. Tới giờ cơm, Na làm gì?', 'Na washed hands, then put shoes away. It is dinner time. What now?', [
      o('Rửa tay lại', 'Wash hands again', 'Đúng rồi! Tay vừa cầm giày.', 'Right! Those hands just held shoes.', pic(tap(64, 36, 0.95) + dot(74, 88, 14, SKIN, EDGE) + dot(94, 90, 14, SKIN, EDGE) + dot(62, 76, 6, '#fff', '#7dd3fc') + dot(108, 78, 6, '#fff', '#7dd3fc'), 'Rửa tay dưới vòi nước.', 'Hands under a tap.')),
      o('Ăn, tay sạch rồi', 'Eat, hands are clean', 'Sau khi rửa, tay Na còn chạm vào gì nữa?', 'What did Na touch after washing?', pic(path('M34 58 H126 Q118 104 80 104 Q42 104 34 58 Z', '#fff', '#0369a1', 4) + path('M40 58 Q52 34 80 36 Q108 34 120 58 Z', '#f8fafc', '#94a3b8', 3) + ln(116, 26, 138, 60, '#92400e', 5) + ln(126, 22, 146, 56, '#92400e', 5), 'Bát cơm và đôi đũa.', 'A bowl of rice and chopsticks.')) // lỗi: rửa một lần là nghĩ sạch mãi
    ], 'Rửa rồi mà chạm đồ bẩn thì con rửa lần nữa.', 'If you touch something dirty, wash once more.', FIG.shoes),
    q('s1-hb-habits-tt9', 'explain', 's1-healthy-body', 1, 'An chưa khát mà vẫn nghỉ uống nước. An làm đúng chưa?', 'An is not thirsty yet but stops to drink water. Is that right?', [
      o('Đúng, trời đang nóng', 'Yes, it is hot', 'Đúng rồi! An đang ra nhiều mồ hôi.', 'Right! An is sweating a lot.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, đợi khát đã', 'No, wait for thirst', 'Con nhìn mặt An. Người An đang mất đi thứ gì?', 'Look at An’s face. What is An’s body losing?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ khát mới cần uống
    ], 'Chơi ngoài nắng, con nghỉ và uống nước đều đều.', 'When you play in the sun, rest and drink often.', FIG.drink),
    q('s1-hb-habits-tt10', 'compute', 's1-healthy-body', 0, 'Tranh là giờ đi ngủ. Sáng, cả hai dậy 6 giờ. Ai ngủ nhiều hơn?', 'The clocks show bedtime. Both wake at 6. Who sleeps longer?', [
      o('Bạn An', 'An', 'Đúng rồi! An lên giường sớm hơn.', 'Right! An goes to bed earlier.', pic(bed(80, 62, 1.1) + tx(110, 40, 'An', 28), 'An ngủ.', 'An asleep.')),
      o('Bạn Hà', 'Ha', 'Lúc 9 giờ rưỡi tối, bạn nào đã ngủ rồi?', 'At half past nine, who is already asleep?', pic(bed(80, 62, 1.1) + sw(110, 40, 'Hà', 'Ha', 28), 'Hà ngủ.', 'Ha asleep.')) // lỗi: thấy số 10 lớn hơn nên chọn
    ], 'Cùng giờ dậy, ai ngủ sớm hơn thì được ngủ nhiều hơn.', 'Same wake-up time: the earlier to bed, the longer the sleep.', FIG.sleep),
    q('s1-bp-parts-tt9', 'explain', 's1-body-parts', 1, 'Minh dán hai nhãn vào hình. Minh dán đúng chưa?', 'Minh sticks two labels on the drawing. Are they right?', [
      o('Sai, nhầm một nhãn', 'No, one is wrong', 'Đúng rồi! Nhãn ấy dán nhầm sang chân.', 'Right! That label is on the leg by mistake.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, đều gập được', 'Yes, they bend', 'Con gập tay lại xem. Chỗ gập nằm ở đâu?', 'Bend your arm. Where is the bend?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: lẫn hai chỗ gập của tay và chân
    ], 'Khuỷu tay ở giữa cánh tay. Đầu gối ở giữa chân.', 'The elbow is on the arm. The knee is on the leg.', FIG.labels),
    q('s1-bp-parts-tt10', 'what-if', 's1-body-parts', 0, 'Bi nằm thế này rồi lật người lại. Phần nào chạm thảm?', 'Bi lies like this, then rolls over. Which part touches the mat?', [
      o('Bụng', 'Tummy', 'Đúng rồi! Lật lại thì mặt úp xuống.', 'Right! After rolling over, Bi faces down.', pic(kid(80, 60, 1.05, '#fbbf24') + hot(80, 74, 11), 'Khoanh đỏ ở phía trước, giữa người.', 'A red ring on the front, in the middle.')),
      o('Lưng', 'Back', 'Con thử nằm như Bi rồi lật lại xem.', 'Try it: lie like Bi, then roll over.', pic(back(80, 60, 1.05) + hot(80, 68, 11), 'Khoanh đỏ ở phía sau, giữa người.', 'A red ring on the back, in the middle.')) // lỗi: trả lời tư thế trong tranh, quên bước lật
    ], 'Bụng ở phía trước, lưng ở phía sau.', 'Your tummy is at the front. Your back is behind.', FIG.lie),
    q('s1-bp-team-tt9', 'explain', 's1-body-parts', 0, 'Minh nói: “Nhảy dây chỉ cần chân.” Minh nói đúng chưa?', 'Minh says: “You only need legs to skip.” Is Minh right?', [
      o('Sai, tay quay dây', 'No, hands turn it', 'Đúng rồi! Tay quay, chân nhảy, mắt nhìn.', 'Right! Hands turn, feet jump, eyes watch.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, chân đang nhảy', 'Yes, feet jump', 'Sợi dây tự quay được không?', 'Can the rope turn by itself?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chỉ thấy phần cử động rõ nhất
    ], 'Một trò chơi cần nhiều bộ phận cùng làm.', 'One game needs many body parts working together.', FIG.rope),
    q('s1-bp-team-tt10', 'what-if', 's1-body-parts', 1, 'Bi thôi đọc, ngồi nghe kể chuyện. Phần nào được nghỉ?', 'Bi stops reading and listens to a story. Which part can rest?', [
      o('Đôi mắt', 'Eyes', 'Đúng rồi! Lúc này tai làm việc.', 'Right! Now the ears do the work.', pic(eye(46, 60, 0.95) + eye(114, 60, 0.95), 'Hai con mắt.', 'Two eyes.')),
      o('Đôi tai', 'Ears', 'Bi biết chuyện kể tới đâu là nhờ phần nào?', 'Which part lets Bi follow the story?', pic('<g transform="translate(112 0) scale(-1 1)">' + ear(60, 62, 1) + '</g>' + ear(108, 62, 1), 'Hai cái tai.', 'Two ears.')) // lỗi: không nhận ra việc đổi từ mắt sang tai
    ], 'Đọc thì dùng mắt, nghe kể thì dùng tai.', 'We read with our eyes and listen with our ears.', FIG.story),
    q('s1-se-habits-tt9', 'explain', 's1-senses-care', 0, 'Na viết tay phải, để đèn bên phải. Để đèn thế ổn chưa?', 'Na writes with the right hand. The lamp is on the right. Is that good?', [
      o('Chưa, tay che sáng', 'No, the hand blocks light', 'Đúng rồi! Bóng tay làm chữ tối đi.', 'Right! The shadow makes the words dark.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đèn ở gần', 'Yes, the lamp is near', 'Con nhìn chỗ chữ vừa viết. Chỗ ấy sáng hay tối?', 'Look at the words. Are they bright or dark?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: đèn gần là đủ sáng
    ], 'Viết tay phải thì để đèn bên trái.', 'If you write with your right hand, put the lamp on the left.', FIG.lamp),
    q('s1-se-habits-tt10', 'what-if', 's1-senses-care', 1, 'Màn hình bị loá, Hoa thấy chói mắt. Hoa nên làm gì?', 'The screen is glaring and hurts Hoa’s eyes. What should Hoa do?', [
      o('Kéo rèm lại', 'Draw the curtain', 'Đúng rồi! Nắng hết rọi vào màn hình.', 'Right! The sun no longer hits the screen.', pic(curtain(80, 60), 'Cửa sổ đã kéo rèm.', 'A window with the curtain closed.')),
      o('Tăng sáng màn hình', 'Make it brighter', 'Chỗ loá trắng ấy là do ánh sáng từ đâu tới?', 'Where is the light on that white patch coming from?', pic(tv(66, 62, 1) + sun(134, 50, 11), 'Màn hình và hình mặt trời nhỏ.', 'A screen with a small sun sign.')) // lỗi: chỉnh màn hình thay vì chặn nắng
    ], 'Tìm xem ánh sáng từ đâu tới rồi che lại.', 'Find where the light comes from, then block it.', FIG.glare),
    q('s1-se-help-tt9', 'explain', 's1-senses-care', 1, 'Tai Hà nghe nhỏ dần, không đau. Hà kể người lớn. Đúng chưa?', 'Ha hears less and less, with no pain. Ha tells an adult. Is that right?', [
      o('Đúng, để đi khám', 'Yes, to get checked', 'Đúng rồi! Khám sớm thì dễ chữa hơn.', 'Right! Early checks make it easier to treat.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, đâu có đau', 'No, it does not hurt', 'Không đau, nhưng tai Hà có nghe như trước không?', 'It does not hurt, but can Ha hear as before?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ có đau mới cần nói
    ], 'Mắt hay tai khác mọi ngày là con kể ngay.', 'If your eyes or ears seem different, tell someone.', FIG.ear),
    q('s1-se-help-tt10', 'what-if', 's1-senses-care', 0, 'Kính giúp Na nhìn rõ. Mắt An tốt, đeo thử thì sao?', 'Glasses help Na see. An’s eyes are fine. What if An tries them?', [
      o('An thấy mờ hơn', 'An sees a blur', 'Đúng rồi! Kính này làm riêng cho mắt Na.', 'Right! They are made just for Na’s eyes.', pic(blur(flower, 80, 44), 'Bông hoa nhoè.', 'A blurry flower.')),
      o('An thấy rõ hơn', 'An sees better', 'Đi giày của người lớn, con có chạy nhanh hơn không?', 'Would an adult’s shoes make you run faster?', pic(flower(80, 44, 1.05), 'Bông hoa rõ nét.', 'A sharp flower.')) // lỗi: nghĩ kính giúp ai cũng nhìn rõ
    ], 'Mắt mỗi người mỗi khác, con không đeo kính của bạn.', 'Everyone’s eyes differ, so do not wear a friend’s glasses.', FIG.specs)
  ];

  KL.tnxh1BaiMoi14Drills = [
    { id: 'tnxh1-bm-di-bo-an-toan-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: đi đường an toàn (phần 5)', en: 'Nature and Society 1 · Practise: road safety (part 5)' }, goal: GOAL,
      levels: [lv('s1-rs-walk', 'Đi đúng chỗ, đội mũ', 'Where to walk, helmets'), lv('s1-rs-cross', 'Qua đường', 'Crossing the road')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-co-the-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: chăm sóc cơ thể (phần 5)', en: 'Nature and Society 1 · Practise: caring for your body (part 5)' }, goal: GOAL,
      levels: [lv('s1-hb-hygiene', 'Rửa tay, đánh răng', 'Washing hands, brushing teeth'), lv('s1-hb-habits', 'Ăn, chơi và ngủ', 'Eating, playing and sleeping')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-bo-phan-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: các bộ phận cơ thể (phần 5)', en: 'Nature and Society 1 · Practise: body parts (part 5)' }, goal: GOAL,
      levels: [lv('s1-bp-parts', 'Tên các bộ phận', 'Naming body parts'), lv('s1-bp-team', 'Các bộ phận cùng làm', 'Parts working together')], questions: ALL.slice(8, 12) },
    { id: 'tnxh1-bm-giac-quan-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: giữ gìn giác quan (phần 5)', en: 'Nature and Society 1 · Practise: caring for your senses (part 5)' }, goal: GOAL,
      levels: [lv('s1-se-habits', 'Thói quen tốt', 'Good habits'), lv('s1-se-help', 'Khi khó chịu', 'When something feels wrong')], questions: ALL.slice(12, 16) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi14Drills };
})(typeof window !== 'undefined' ? window : globalThis);
