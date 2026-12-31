/* Tự nhiên và Xã hội 1, luyện thêm cho ba bài (cây và con vật; thời tiết; trường học): 6 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 12 câu, 3 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-plants-animals, s1-weather, s1-school.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-8.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function cloud(x, y, s, c) { return g(x, y, s, path('M-34 14 Q-48 12 -44 -2 Q-38 -14 -26 -10 Q-18 -28 2 -22 Q18 -28 26 -10 Q44 -12 44 4 Q42 14 30 14 Z', c || '#94a3b8', '#475569'), 'cloud'); }
  function drops(L) { return '<g data-part="rain">' + L.map(function (p) { return ln(p[0], p[1], p[0] - 5, p[1] + 14, '#0284c7', 4); }).join('') + '</g>'; }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function raincoat(x, y, s) { return g(x, y, s, path('M-18 -16 L-44 0 L-46 30 L-30 32 L-26 12 V46 H26 V12 L30 32 L46 30 L44 0 L18 -16 Z', '#facc15', '#a16207', 3) + path('M-20 -14 Q-24 -46 0 -46 Q24 -46 20 -14 Q0 -4 -20 -14 Z', '#facc15', '#a16207', 3) + path('M-11 -17 Q-12 -36 0 -36 Q12 -36 11 -17 Q0 -11 -11 -17 Z', '#fef9c3', '#a16207') + ln(0, -8, 0, 46, '#a16207', 3)); }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  function dashed(x, y, w, h, c) { return box(x, y, w, h, 'none', '#475569', 10, ' stroke-dasharray="7 6"') + tx(x + w / 2, y + h / 2 + 12, c, 36); }

  /* ---------- cây và con vật ---------- */
  /** Bàn chân chim ba ngón; web: có màng nối các ngón. */
  function foot(x, y, web) { return '<g data-chan="' + (web ? 'mang' : 'roi') + '">' + g(x, y, 1, path('M0 -70 V0', 'none', '#9a3412', 17) + path('M0 -70 V0', 'none', '#fb923c', 11) + (web ? path('M0 -6 L-56 44 Q-38 40 -28 52 Q-14 44 0 60 Q14 44 28 52 Q38 40 56 44 Z', '#fdba74', '#9a3412', 3) : '') + path('M0 0 L-54 44 M0 0 V58 M0 0 L54 44', 'none', '#9a3412', web ? 5 : 14) + (web ? '' : path('M0 0 L-54 44 M0 0 V58 M0 0 L54 44', 'none', '#fb923c', 8))) + '</g>'; }
  function pot(x, y, s, ok, soil) {
    var c = ok ? '#4ade80' : '#fde68a', e = ok ? '#15803d' : '#a16207';
    return g(x, y, s, path(ok ? 'M0 0 V-52' : 'M0 0 Q0 -30 14 -40', 'none', e, 5) + (ok ? path('M0 -20 Q-26 -40 -32 -18 Q-16 -8 0 -20 Z M0 -28 Q26 -48 32 -26 Q16 -16 0 -28 Z M0 -50 Q-22 -74 0 -84 Q22 -74 0 -50 Z', c, e, 2.5) : path('M4 -24 Q-22 -26 -26 -2 Q-8 -4 4 -24 Z M14 -40 Q34 -36 34 -10 Q18 -16 14 -40 Z', c, e, 2.5)) + path('M-28 0 H28 L20 38 H-20 Z', '#d97706', '#78350f', 3) + box(-32, -6, 64, 11, soil || '#78350f', '#451a03', 3));
  }
  function drop(x, y, s) { return g(x, y, s, path('M0 -28 Q26 6 0 26 Q-26 6 0 -28 Z', '#60a5fa', '#1d4ed8', 3)); }
  function fish(x, y, s, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s * f + ' ' + s + ')">' + path('M-14 0 L-30 -13 V13 Z', '#fb923c', '#9a3412', 2.5) + '<ellipse cx="2" cy="0" rx="19" ry="12" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/><circle cx="12" cy="-3" r="2.4" fill="' + INK + '"/></g>'; }
  /** Bể cá; n: số hạt thức ăn nổi trên mặt nước. */
  function tank(x, y, w, h, n) { var s = box(x, y, w, h, '#f8fafc', '#475569', 6) + box(x + 3, y + h * 0.26, w - 6, h * 0.74 - 3, '#bae6fd', '#38bdf8', 3), i; for (i = 0; i < n; i++) s += '<ellipse class="obj-hat" cx="' + (x + (i + 0.7) * w / (n + 0.4)) + '" cy="' + (y + h * 0.26 + (i % 2) * 5) + '" rx="6" ry="4" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>'; return s; }
  function shaker(x, y, s) { return g(x, y, s, box(-13, -26, 26, 40, '#f87171', '#7f1d1d', 4) + box(-15, 12, 30, 9, '#e2e8f0', '#475569', 2) + [[-9, 32], [2, 40], [11, 30]].map(function (p) { return dot(p[0], p[1], 4, '#b45309', '#78350f'); }).join('')); }

  /* ---------- thời tiết ---------- */
  function tree(x, y, s) { return g(x, y, s, box(-8, -8, 16, 58, '#92400e', '#78350f', 2) + dot(-20, -20, 25, '#4ade80', '#15803d') + dot(20, -20, 25, '#4ade80', '#15803d') + dot(0, -40, 28, '#4ade80', '#15803d') + dot(0, -18, 20, '#4ade80', '#4ade80')); }
  function panel(x, w, vi, en, inner) { return box(x, 14, w, 150, '#e0f2fe', '#0369a1', 10) + inner + sw(x + w / 2, 194, vi, en, 28); }
  function wet(x, y) { return cloud(x, y, 0.6, '#94a3b8') + ln(x - 14, y + 14, x - 18, y + 26, '#0284c7', 4) + ln(x, y + 14, x - 4, y + 26, '#0284c7', 4) + ln(x + 14, y + 14, x + 10, y + 26, '#0284c7', 4); }
  function wind(x, y) { return path('M' + x + ' ' + y + ' h50 q14 0 12 -11 q-4 -9 -13 -3 M' + (x + 12) + ' ' + (y + 16) + ' h58 q13 2 9 13 q-7 7 -13 0', 'none', '#0369a1', 5); }
  function tee(x, y, s, c, e) { return g(x, y, s, path('M-14 -26 L-36 -12 L-28 6 L-20 1 V32 H20 V1 L28 6 L36 -12 L14 -26 Q0 -16 -14 -26 Z', c, e, 3)); }
  function jacket(x, y, s) { return g(x, y, s, path('M-14 -28 L-38 -8 L-36 28 L-22 28 L-20 6 V36 H20 V6 L22 28 L36 28 L38 -8 L14 -28 Q0 -18 -14 -28 Z', '#a78bfa', '#4c1d95', 3) + ln(0, -20, 0, 36, '#4c1d95', 3)); }
  function jumper(x, y, s) { return g(x, y, s, path('M-15 -30 L-42 -8 L-40 32 L-22 32 L-20 8 V40 H20 V8 L22 32 L40 32 L42 -8 L15 -30 Z', '#f87171', '#7f1d1d', 4) + box(-15, -40, 30, 13, '#f87171', '#7f1d1d', 5) + path('M-18 8 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 M-18 22 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6', 'none', '#fff', 3)); }

  /* ---------- trường học ---------- */
  function book(x, y, s) { return g(x, y, s, box(-20, -26, 40, 52, '#f87171', '#7f1d1d', 3) + ln(-12, -26, -12, 26, '#7f1d1d', 3) + dot(5, -4, 9, '#fde047', '#a16207')); }
  function bag(x, y, s) { return g(x, y, s, path('M-14 -30 Q0 -48 14 -30', 'none', '#1e3a8a', 5) + box(-30, -30, 60, 68, '#60a5fa', '#1e3a8a', 12) + box(-20, 2, 40, 26, '#bfdbfe', '#1e3a8a', 6) + ln(-24, -10, 24, -10, '#1e3a8a', 3)); }
  function pencilCase(x, y, s) { return g(x, y, s, box(-46, -16, 92, 32, '#c4b5fd', '#5b21b6', 14) + ln(-34, -5, 28, -5, '#5b21b6', 3) + path('M28 -5 l12 7', 'none', '#5b21b6', 4)); }
  /** Thầy cô: người lớn, áo dài tay, đeo thẻ. */
  function teacher(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56', path('M-7 -8 L0 10 L7 -8', 'none', '#dc2626', 2.5) + box(-6, 10, 12, 10, '#fff', '#dc2626', 1)); }

  var FIG = {};
  FIG.feet = fig(196, foot(110, 90, true) + foot(290, 90, false) + tx(40, 60, 'A', 38) + tx(220, 60, 'B', 38),
    'Bàn chân A có ba ngón nối với nhau bằng lớp da mỏng. Bàn chân B có ba ngón rời nhau.', 'Foot A has three toes joined by thin skin. Foot B has three separate toes.');
  FIG.light = fig(214, box(14, 14, 176, 150, '#e0f2fe', '#0369a1', 6) + sun(52, 52, 17) + pot(126, 122, 0.95, true) + box(210, 14, 176, 150, '#475569', '#1e293b', 6) + pot(298, 122, 0.95, false) + drop(60, 188, 0.6) + drop(84, 188, 0.6) + drop(256, 188, 0.6) + drop(280, 188, 0.6) + tx(120, 202, 'A', 34) + tx(316, 202, 'B', 34),
    'Chậu A đặt bên cửa sổ có nắng, lá xanh. Chậu B đặt trong tủ tối, lá vàng rũ xuống. Mỗi chậu được tưới hai lần như nhau.', 'Pot A is by a sunny window with green leaves. Pot B is in a dark cupboard with yellow drooping leaves. Both were watered twice.');
  FIG.tank = fig(196, tank(90, 24, 220, 150, 9) + fish(160, 118, 1.2, 1) + fish(250, 142, 1.1, -1) + shaker(50, 104, 1.1),
    'Bể có hai con cá. Trên mặt nước còn nổi nhiều hạt thức ăn. Hộp thức ăn để bên cạnh.', 'A tank with two fish. Many bits of food still float on the water. A tub of food stands beside it.');
  FIG.spray = fig(206, pot(284, 142, 1.35, true, '#e7c9a0') + path('M250 140 l8 8 l6 -8 l8 8 M286 140 l7 8 l7 -8 l7 8', 'none', '#78350f', 2.5) + [[246, 98], [270, 60], [318, 88], [296, 40], [330, 106]].map(function (p) { return dot(p[0], p[1], 4.5, '#60a5fa', '#1d4ed8'); }).join('') + kid(96, 118, 1.5, '#fbbf24', null, 'M13 -2 L36 -10') + g(166, 96, 1, box(-10, -4, 22, 36, '#a7f3d0', '#047857', 4) + path('M-4 -4 V-14 H18 M6 -14 L-4 -20', 'none', '#047857', 6)) + [[192, 74], [204, 84], [194, 92]].map(function (p) { return dot(p[0], p[1], 3, '#60a5fa', '#1d4ed8'); }).join(''),
    'Nam cầm bình xịt, lá cây có mấy giọt nước. Đất trong chậu khô và nứt.', 'Nam holds a spray bottle and the leaves have a few drops on them. The soil in the pot is dry and cracked.');
  FIG.shadow = fig(210, panel(12, 180, 'Lúc nãy', 'Before', '<ellipse data-part="bong" cx="130" cy="146" rx="48" ry="10" fill="#64748b"/>' + tree(90, 94, 1)) + panel(208, 180, 'Bây giờ', 'Now', tree(286, 94, 1)),
    'Hai tranh cùng một cây. Lúc nãy dưới đất có bóng cây. Bây giờ không còn bóng cây.', 'Two pictures of the same tree. Before, it had a shadow on the ground. Now there is no shadow.');
  FIG.week = fig(120, '<g data-ngay="mua,mua,nang,mua,nang">' + [1, 1, 0, 1, 0].map(function (r, i) { var x = 14 + i * 75; return box(x, 18, 72, 84, '#fff', INK, 8) + (r ? wet(x + 36, 54) : sun(x + 36, 60, 14)); }).join('') + '</g>',
    'Năm ô xếp hàng: mưa, mưa, nắng, mưa, nắng.', 'Five boxes in a row: rain, rain, sun, rain, sun.');
  FIG.twice = fig(210, panel(12, 180, 'Sáng: lạnh', 'Morning: cold', cloud(66, 56, 0.8, '#cbd5e1') + wind(60, 108)) + panel(208, 180, 'Trưa: nóng', 'Noon: hot', sun(298, 88, 30)),
    'Buổi sáng trời lạnh, có mây và gió. Buổi trưa trời nóng, nắng to.', 'The morning is cold, with cloud and wind. Noon is hot and sunny.');
  FIG.porch = fig(210, path('M10 40 L30 14 H226 L246 40 Z', '#fca5a5', '#991b1b', 3) + ln(30, 40, 30, 196, '#92400e', 7) + box(52, 62, 180, 12, '#d6a36a', '#92400e', 3) + [80, 126, 172].map(function (x) { return path('M' + x + ' 74 v12 q0 9 9 7', 'none', '#475569', 4); }).join('') + ln(8, 196, 392, 196, '#64748b', 5) + g(316, 112, 1.25, path('M-7 40 V62 M7 40 V62', 'none', '#1e3a8a', 8)) + raincoat(316, 118, 1.15) + dot(316, 78, 20, SKIN, EDGE) + path('M294 82 Q290 48 316 48 Q342 48 338 82 Q330 62 316 62 Q302 62 294 82 Z', '#facc15', '#a16207', 3) + dot(309, 80, 2.4, INK, INK) + dot(323, 80, 2.4, INK, INK) + [[282, 178], [300, 186], [334, 184], [352, 176]].map(function (p) { return ln(p[0], p[1] - 10, p[0], p[1], '#0284c7', 4); }).join(''),
    'Bạn nhỏ mặc áo mưa đang nhỏ nước. Dưới mái hiên trước lớp có một dãy móc treo.', 'A child in a dripping raincoat. Under the porch outside the classroom is a row of hooks.');
  FIG.share = fig(206, kid(108, 118, 1.5, '#86efac', null, 'M13 -2 L30 4') + book(166, 126, 0.95) + kid(262, 118, 1.5, '#fbbf24') + dot(300, 72, 5, '#fff', INK) + dot(310, 60, 7, '#fff', INK) + '<ellipse cx="346" cy="44" rx="42" ry="34" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + book(346, 44, 0.8),
    'Con mặc áo xanh, cầm quyển truyện đỏ. Bạn áo vàng đứng bên cạnh, đang mong đọc quyển ấy.', 'You wear green and hold a red storybook. A friend in yellow stands beside you, hoping to read it.');
  FIG.found = fig(180, box(60, 106, 280, 16, '#d6a36a', '#92400e', 4) + ln(90, 122, 90, 164, '#92400e', 9) + ln(310, 122, 310, 164, '#92400e', 9) + ln(8, 166, 392, 166, '#64748b', 5) + pencilCase(200, 84, 1.3),
    'Một hộp bút tím nằm trên ghế ngoài sân, không có ai ở gần.', 'A purple pencil case lies on a bench in the playground. No one is near.');
  FIG.swing = fig(222, ln(8, 206, 392, 206, '#64748b', 5) + path('M40 204 L86 24 L132 204', 'none', '#0369a1', 8) + ln(86, 28, 178, 112, '#475569', 4) + path('M30 112 Q86 176 196 100', 'none', '#94a3b8', 4, ' stroke-dasharray="8 7"') + g(178, 104, 1.1, path('M-4 14 L26 12 L38 0', 'none', '#1e3a8a', 8) + box(-14, -18, 26, 34, '#f87171', '#334155', 9) + dot(0, -34, 14, SKIN, EDGE) + path('M-14 -37 Q0 -56 14 -37 Q5 -43 -14 -37 Z', INK, INK, 2) + '<circle cx="6" cy="-33" r="2" fill="' + INK + '"/>') + '<g data-cho="A,214">' + dashed(214, 128, 62, 70, 'A') + '</g><g data-cho="B,322">' + dashed(322, 128, 62, 70, 'B') + '</g>' + ln(300, 118, 300, 204, '#facc15', 7),
    'Một bạn đang đu lên cao. Chỗ A ở ngay trước xích đu. Chỗ B ở xa hơn, sau vạch vàng.', 'A child is swinging high. Space A is right in front of the swing. Space B is further away, behind a yellow line.');
  FIG.hurt = fig(200, ln(8, 180, 392, 180, '#64748b', 5) + g(196, 134, 1.4, path('M2 22 L26 4 L40 26', 'none', '#1e3a8a', 9) + arm('M10 0 L28 6') + box(-14, -10, 28, 36, '#93c5fd', '#334155', 9) + dot(0, -26, 15, SKIN, EDGE) + path('M-15 -29 Q0 -50 15 -29 Q5 -36 -15 -29 Z', INK, INK, 2) + path('M-8 -26 l5 2 M9 -26 l-5 2 M-4 -16 Q0 -20 4 -16', 'none', INK, 2.5)) + kid(88, 114, 1.35, '#86efac', null, 'M13 -2 L32 8') + teacher(336, 100, 1.4) + sw(88, 34, 'An', 'An', 28),
    'Một bạn ngồi dưới đất ôm chân, mặt nhăn. An đứng bên cạnh, đưa tay ra. Gần đó có thầy cô.', 'A child sits on the ground holding a leg, looking sore. An stands beside with a hand out. A teacher is nearby.');

  var PA = 's1-plants-animals', WE = 's1-weather', SC = 's1-school';
  var ALL = [
    q('s1-pa-parts-tt3', 'explain', PA, 0, 'Bàn chân của con nào bơi giỏi hơn?', 'Which foot belongs to the better swimmer?', [
      o('Chân A', 'Foot A', 'Đúng rồi! Lớp da mỏng giúp đẩy nước, như chân vịt.', 'Right! The thin skin pushes the water, like a duck’s foot.', letter('A')),
      o('Chân B', 'Foot B', 'Con quạt nước bằng bàn tay xoè, rồi bằng bàn tay khép. Cách nào đẩy khoẻ hơn?', 'Push water with open fingers, then with closed ones. Which pushes more?', letter('B')) // lỗi: tưởng ngón rời thì nhanh nhẹn hơn dưới nước
    ], 'Ngón rời thì nước lọt qua. Có màng da thì đẩy được nhiều nước.', 'Water slips between separate toes. Skin between them pushes more water.', FIG.feet),
    q('s1-pa-parts-tt4', 'explain', PA, 1, 'Hai chậu được tưới như nhau. Chậu B đang thiếu gì?', 'Both pots get the same water. What is pot B missing?', [
      o('Thiếu ánh sáng', 'It needs light', 'Đúng rồi! Trong tủ tối, cây không xanh được.', 'Right! In a dark cupboard, a plant cannot stay green.', pic(sun(80, 60, 24), 'Mặt trời.', 'The sun.')),
      o('Thiếu nước', 'It needs water', 'Con đếm số giọt nước dưới mỗi chậu. Hai chậu khác nhau ở điều gì?', 'Count the drops under each pot. What is different between the pots?', pic(drop(80, 60, 1.3), 'Một giọt nước.', 'A drop of water.')) // lỗi: thấy lá rũ là nghĩ ngay tới nước
    ], 'Nước như nhau, chỉ khác chỗ đặt. Chậu B ở trong tủ tối.', 'The water is the same. Only the place is different. Pot B is in the dark.', FIG.light),
    q('s1-pa-care-tt3', 'real-world', PA, 1, 'Con định cho cá ăn. Nhìn bể này, con làm gì?', 'You are about to feed the fish. Look at the tank. What do you do?', [
      o('Chờ cá ăn hết', 'Wait till they eat it', 'Đúng rồi! Vẫn còn nhiều thức ăn trên mặt nước.', 'Right! There is still plenty of food on the water.', pic(tank(34, 18, 92, 84, 0) + fish(80, 70, 1, 1), 'Bể cá có mặt nước sạch.', 'A tank with clear water on top.')),
      o('Rắc thêm một ít', 'Add a little more', 'Con nhìn mặt nước. Những hạt nâu ấy là gì?', 'Look at the top of the water. What are those brown bits?', pic(shaker(80, 54, 1.4), 'Hộp thức ăn đang rắc.', 'A food tub being shaken.')) // lỗi: tới giờ là cho ăn, không xem còn thức ăn không
    ], 'Thức ăn thừa rơi xuống làm nước bẩn, cá dễ ốm.', 'Leftover food sinks and makes the water dirty. That is bad for fish.', FIG.tank),
    q('s1-pa-care-tt4', 'explain', PA, 0, 'Nam xịt ướt lá rồi nói: “Tưới xong rồi.” Đúng không?', 'Nam sprays the leaves and says, “All watered.” Is that right?', [
      o('Sai, đất còn khô', 'No, the soil is dry', 'Đúng rồi! Rễ ở trong đất, nên phải tưới vào đất.', 'Right! The roots are in the soil, so water the soil.', pic(pot(80, 78, 0.8, true, '#e7c9a0'), 'Chậu cây.', 'A plant in a pot.')),
      o('Đúng, lá ướt rồi', 'Yes, leaves are wet', 'Bộ phận nào của cây hút nước? Bộ phận ấy nằm ở đâu?', 'Which part of the plant drinks water? Where is it?', pic(path('M80 104 Q30 70 80 14 Q130 70 80 104 Z', '#4ade80', '#15803d', 3) + ln(80, 100, 80, 36, '#15803d', 3) + dot(66, 60, 5, '#60a5fa', '#1d4ed8') + dot(94, 74, 5, '#60a5fa', '#1d4ed8'), 'Chiếc lá có giọt nước.', 'A leaf with drops on it.')) // lỗi: tưởng cây uống nước chủ yếu bằng lá
    ], 'Rễ hút nước từ đất. Đất khô thì cây vẫn khát.', 'Roots take water from the soil. If the soil is dry, the plant is still thirsty.', FIG.spray),

    q('s1-we-observe-tt3', 'explain', WE, 1, 'Bóng cây trên sân biến mất. Trên trời vừa có gì đổi?', 'The tree’s shadow has gone. What has changed in the sky?', [
      o('Mây che mặt trời', 'Clouds hid the sun', 'Đúng rồi! Hết nắng thì không còn bóng rõ.', 'Right! With no sunshine there is no clear shadow.', pic(sun(98, 46, 20) + cloud(74, 70, 1.1, '#94a3b8'), 'Đám mây che mặt trời.', 'A cloud covering the sun.')),
      o('Mặt trời nắng hơn', 'The sun got brighter', 'Lúc nắng to, bóng cây rõ hơn hay mờ đi?', 'When the sun is strong, is a shadow clearer or fainter?', pic(sun(80, 60, 28), 'Mặt trời to.', 'A big sun.')) // lỗi: không nối bóng cây với nắng
    ], 'Có nắng chiếu tới thì mới có bóng cây rõ.', 'A tree has a clear shadow only when the sun shines on it.', FIG.shadow),
    q('s1-we-observe-tt4', 'compute', WE, 0, 'Lớp ghi thời tiết năm ngày. Trời nào gặp nhiều hơn?', 'The class recorded five days of weather. Which was there more of?', [
      o('Trời mưa', 'Rainy days', 'Đúng rồi! Con đếm đủ cả năm ngày.', 'Right! You counted all five days.', pic(cloud(80, 52, 1.1, '#94a3b8') + drops([[58, 76], [78, 84], [98, 76]]), 'Mây và mưa.', 'A cloud with rain.')),
      o('Trời nắng', 'Sunny days', 'Ngày cuối có nắng, còn bốn ngày kia thì sao? Con đếm từng ô nhé.', 'The last day was sunny. What about the other four? Count each box.', pic(sun(80, 60, 24), 'Mặt trời.', 'The sun.')) // lỗi: chỉ nhìn ngày gần nhất
    ], 'Có 3 ngày mưa và 2 ngày nắng.', 'There were 3 rainy days and 2 sunny days.', FIG.week),
    q('s1-we-prepare-tt3', 'real-world', WE, 0, 'Con đi học cả ngày. Con mặc thế nào cho hợp?', 'You are at school all day. What is best to wear?', [
      o('Áo mỏng và khoác', 'T-shirt and jacket', 'Đúng rồi! Sáng mặc cả hai, trưa cởi áo ngoài.', 'Right! Wear both in the morning. Take one off at noon.', pic(tee(44, 58, 0.95, '#fde047', '#a16207') + jacket(116, 58, 0.95), 'Một áo mỏng và một áo khoác.', 'A thin T-shirt and a jacket.')),
      o('Một áo len dày', 'One thick jumper', 'Buổi sáng thì ấm. Đến trưa nóng, con cởi ra được không?', 'It is warm in the morning. Can you take it off when it gets hot?', pic(jumper(80, 58, 1.1), 'Một áo len dày.', 'A thick jumper.')) // lỗi: chỉ nghĩ tới lúc ra khỏi nhà
    ], 'Trời đổi trong ngày thì mặc áo dễ cởi bớt.', 'When the weather changes in a day, wear layers you can take off.', FIG.twice),
    q('s1-we-prepare-tt4', 'real-world', WE, 1, 'Tới lớp, áo mưa còn nhỏ nước. Con để áo ở đâu?', 'You reach class and your raincoat is dripping. Where does it go?', [
      o('Treo ngoài hiên', 'Hang it outside', 'Đúng rồi! Áo mau khô, sàn lớp không trơn.', 'Right! It dries fast, and the classroom floor is not slippery.', pic(path('M80 6 v10', 'none', '#475569', 5) + raincoat(80, 58, 0.9), 'Áo mưa treo trên móc.', 'A raincoat on a hook.')),
      o('Nhét vào cặp', 'Put it in the bag', 'Trong cặp có sách vở. Áo còn ướt thì sách vở thế nào?', 'Your books are in the bag. What would a wet coat do to them?', pic(bag(80, 62, 1.1), 'Chiếc cặp sách.', 'A school bag.')) // lỗi: chỉ nghĩ cất cho gọn
    ], 'Áo ướt cần chỗ thoáng để khô, xa sách vở.', 'A wet coat needs an airy place to dry, away from your books.', FIG.porch),

    q('s1-sc-places-people-tt3', 'real-world', SC, 0, 'Con đọc xong quyển truyện chung của lớp. Con làm gì?', 'You have finished the class storybook. What do you do?', [
      o('Đưa bạn đang chờ', 'Pass it to the friend', 'Đúng rồi! Sách chung thì ai cũng được đọc.', 'Right! Everyone can read a class book.', pic(kid(44, 66, 0.9, '#86efac') + book(80, 66, 0.7) + kid(116, 66, 0.9, '#fbbf24'), 'Hai bạn đưa sách cho nhau.', 'Two children passing a book.')),
      o('Cất vào ngăn bàn', 'Keep it in the desk', 'Bạn áo vàng đang nghĩ tới điều gì? Con nhìn bong bóng nhé.', 'What is the friend in yellow thinking about? Look at the bubble.', pic(box(24, 36, 112, 16, '#d6a36a', '#92400e', 3) + box(34, 52, 92, 34, '#b45309', '#78350f', 2) + box(60, 60, 40, 20, '#f87171', '#7f1d1d', 2) + ln(34, 86, 34, 110, '#92400e', 6) + ln(126, 86, 126, 110, '#92400e', 6), 'Quyển sách trong ngăn bàn.', 'A book inside a desk.')) // lỗi: coi đồ chung như đồ riêng
    ], 'Đồ dùng chung thì đọc xong chuyển cho bạn, hoặc trả về chỗ cũ.', 'Pass shared things on when you finish, or put them back.', FIG.share),
    q('s1-sc-places-people-tt4', 'real-world', SC, 1, 'Con thấy vật này ngoài sân trường. Con làm gì?', 'You find this in the school playground. What do you do?', [
      o('Đưa cho thầy cô', 'Give it to a teacher', 'Đúng rồi! Bạn mất đồ sẽ hỏi thầy cô.', 'Right! The child who lost it will ask a teacher.', pic(teacher(56, 60, 0.95) + pencilCase(112, 66, 0.7), 'Thầy cô và chiếc hộp bút.', 'A teacher and the pencil case.')),
      o('Cất trong cặp con', 'Keep it in your bag', 'Bạn làm mất sẽ đi hỏi ai? Bạn có biết con đang giữ không?', 'Who will its owner ask? Will they know you have it?', pic(bag(80, 62, 1.1), 'Chiếc cặp sách.', 'A school bag.')) // lỗi: giữ hộ mà không báo ai
    ], 'Đồ bị quên thì đưa thầy cô để trả lại đúng bạn.', 'Give lost things to a teacher, who can return them to the right child.', FIG.found),
    q('s1-sc-safe-play-tt3', 'explain', SC, 1, 'Con chờ tới lượt chơi xích đu. Con đứng ở đâu?', 'You are waiting for a turn on the swing. Where do you stand?', [
      o('Chỗ B', 'Space B', 'Đúng rồi! Xích đu bay tới cũng không chạm con.', 'Right! The swing cannot reach you there.', letter('B')),
      o('Chỗ A', 'Space A', 'Con nhìn đường nét đứt. Xích đu bay tới đâu?', 'Look at the dashed line. How far does the swing go?', letter('A')) // lỗi: đứng thật gần để tới lượt nhanh
    ], 'Xích đu bay ra phía trước. Đứng xa mới không bị va.', 'The swing flies forward. Stand well back so it does not hit you.', FIG.swing),
    q('s1-sc-safe-play-tt4', 'explain', SC, 0, 'Bạn kêu đau chân. An nói: “Để mình kéo bạn dậy.” Nên không?', 'A friend’s leg hurts. An says, “I will pull you up.” Is that a good idea?', [
      o('Không, gọi thầy cô', 'No, call a teacher', 'Đúng rồi! Người lớn xem chân bạn trước đã.', 'Right! A grown-up should look at the leg first.', pic(teacher(80, 56, 1.1), 'Thầy cô.', 'A teacher.')),
      o('Nên, kéo nhẹ thôi', 'Yes, pull gently', 'Bạn đang đau. Kéo lên, chân bạn có thể đau hơn không?', 'It hurts already. Could pulling make it worse?', pic(kid(50, 62, 1, '#86efac', null, 'M13 -2 L30 2') + kid(112, 66, 0.95, '#93c5fd', 'M-13 -2 L-30 -4'), 'Hai bạn nắm tay nhau.', 'Two children holding hands.')) // lỗi: muốn giúp ngay mà không báo người lớn
    ], 'Khi bạn kêu đau, để bạn ngồi yên và gọi thầy cô ngay.', 'If a friend is hurt, let them sit still and call a teacher at once.', FIG.hurt)
  ];

  KL.tnxh1BaiMoi6Drills = [
    { id: 'tnxh1-bm-cay-con-vat-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: cây và con vật (thêm)', en: 'Nature and Society 1 · Practise: plants and animals (more)' }, goal: GOAL,
      levels: [lv('s1-pa-parts', 'Bộ phận và điều cây cần', 'Parts and what plants need'), lv('s1-pa-care', 'Chăm cây, chăm vật nuôi', 'Caring for plants and pets')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-thoi-tiet-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: thời tiết (thêm)', en: 'Nature and Society 1 · Practise: the weather (more)' }, goal: GOAL,
      levels: [lv('s1-we-observe', 'Nhìn ra thời tiết', 'Spotting the weather'), lv('s1-we-prepare', 'Chọn đồ hợp thời tiết', 'Choosing gear for the weather')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-truong-hoc-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: trường học (thêm)', en: 'Nature and Society 1 · Practise: my school (more)' }, goal: GOAL,
      levels: [lv('s1-sc-places-people', 'Các nơi, mọi người ở trường', 'Places and people at school'), lv('s1-sc-safe-play', 'Chơi an toàn', 'Playing safely')], questions: ALL.slice(8) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi6Drills };
})(typeof window !== 'undefined' ? window : globalThis);
