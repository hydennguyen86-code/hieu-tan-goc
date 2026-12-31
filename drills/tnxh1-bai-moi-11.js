/* Tự nhiên và Xã hội 1, luyện thêm cho ba bài (cây và con vật; thời tiết; trường học): 6 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt7, -tt8), 12 câu, 3 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-plants-animals, s1-weather, s1-school.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-16.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, moon = V.moon, star = V.star, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function cloud(x, y, s, c) { return g(x, y, s, path('M-34 14 Q-48 12 -44 -2 Q-38 -14 -26 -10 Q-18 -28 2 -22 Q18 -28 26 -10 Q44 -12 44 4 Q42 14 30 14 Z', c || '#94a3b8', '#475569'), 'cloud'); }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function rain(x, y, s) { return g(x, y, s, cloud(0, -8, 0.9, '#94a3b8') + ln(-18, 14, -24, 30, '#0284c7', 5) + ln(0, 14, -6, 30, '#0284c7', 5) + ln(18, 14, 12, 30, '#0284c7', 5)); }
  function adult(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56'); }
  function flower2(x, y, s, sad) { return g(x, y, s, path(sad ? 'M0 60 Q-2 10 18 0 Q30 -4 32 14' : 'M0 60 V-6', 'none', '#15803d', 5) + (sad ? g(33, 26, 0.72, [0, 72, 144, 216, 288].map(function (d) { var a = d * Math.PI / 180; return '<ellipse cx="' + 11 * Math.sin(a) + '" cy="' + 11 * Math.cos(a) + '" rx="9" ry="9" fill="#c4a27a" stroke="#78350f" stroke-width="2.5"/>'; }).join('') + dot(0, 0, 7, '#92400e', '#78350f')) : [0, 72, 144, 216, 288].map(function (d) { var a = d * Math.PI / 180; return dot(16 * Math.sin(a), -18 - 16 * Math.cos(a), 13, '#f472b6', '#9d174d'); }).join('') + dot(0, -18, 9, '#fde047', '#a16207'))); }
  function birdBeak(x, y, s, long, c) { return g(x, y, s, path('M-30 6 L-54 -4 L-50 16 Z', c, INK, 2.5) + '<ellipse cx="0" cy="6" rx="34" ry="24" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + dot(24, -18, 17, c, INK) + '<circle cx="28" cy="-22" r="3" fill="' + INK + '"/>' + path(long ? 'M39 -20 L92 -10 L39 -12 Z' : 'M38 -26 L56 -14 L38 -6 Z', '#f59e0b', '#7c2d12', 2) + path('M-10 4 Q4 24 16 4', 'none', INK, 3) + path('M-4 30 V44 M10 30 V44', 'none', '#b45309', 4)); }
  function trumpet(x, y, s) { return g(x, y, s, path('M0 58 V84', 'none', '#15803d', 7) + path('M-46 -50 Q-20 -40 -9 0 V58 H9 V0 Q20 -40 46 -50 Q24 -62 0 -56 Q-24 -62 -46 -50 Z', '#fb7185', '#9f1239', 3) + '<g data-part="mat">' + dot(0, 46, 6, '#fde047', '#a16207') + '</g>'); }
  function longLeaf(x, y, s, r) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')">' + path('M0 -30 Q9 0 0 30 Q-9 0 0 -30 Z', '#4ade80', '#166534', 2.5) + ln(0, -20, 0, 34, '#166534', 2) + '</g>'; }
  function roundLeaf(x, y, s, r) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (r || 0) + ')">' + path('M0 -26 Q30 -20 26 6 Q18 26 0 26 Q-18 26 -26 6 Q-30 -20 0 -26 Z', '#4ade80', '#166534', 2.5) + ln(0, -16, 0, 36, '#166534', 2) + '</g>'; }
  function tree(x, y, kind, l) { return '<g data-cay="' + l + ',' + kind + '">' + path('M' + (x - 9) + ' ' + y + ' V' + (y - 60) + ' H' + (x + 9) + ' V' + y + ' Z', '#a16207', '#78350f', 3) + path('M' + x + ' ' + (y - 56) + ' L' + (x - 34) + ' ' + (y - 96) + ' M' + x + ' ' + (y - 56) + ' L' + (x + 34) + ' ' + (y - 96) + ' M' + x + ' ' + (y - 56) + ' V' + (y - 112), 'none', '#a16207', 6) + [[-40, -100, -40], [-20, -124, -20], [4, -132, 5], [26, -122, 25], [42, -98, 45], [-14, -92, -10], [16, -92, 15]].map(function (p) { return (kind === 'dai' ? longLeaf : roundLeaf)(x + p[0], y + p[1], kind === 'dai' ? 0.72 : 0.62, p[2]); }).join('') + '</g>' + tx(x, y + 34, l, 32); }
  function vine(x, y, s, stake) { return g(x, y, s, (stake ? ln(18, 38, 18, -92, '#a16207', 6) : '') + path(stake ? 'M0 36 Q26 20 18 0 Q4 -16 20 -34 Q30 -52 16 -74' : 'M0 36 Q0 -20 40 -28 Q76 -32 88 24', 'none', '#15803d', 5) + (stake ? [[30, 14], [4, -10], [32, -36], [6, -58], [18, -82]] : [[4, 0], [24, -26], [54, -30], [80, -10], [90, 26]]).map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="8" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>'; }).join('') + path('M-30 38 H34 L26 78 H-22 Z', '#fb923c', '#9a3412', 3) + '<ellipse data-dat="am" cx="2" cy="38" rx="31" ry="7" fill="#3f2a14" stroke="#9a3412" stroke-width="2.5"/>'); }
  function vase(x, y, s, sad) { return g(x, y, s, flower2(0, -34, 1, sad) + path('M-16 -6 H16 L22 50 H-22 Z', '#bae6fd', '#0369a1', 3)); }
  function flagR(x, y) { return ln(x, y, x, y + 124, '#475569', 6) + path('M' + x + ' ' + (y + 4) + ' q22 -12 44 0 t44 0 v40 q-22 12 -44 0 t-44 0 Z', '#fb923c', '#9a3412', 3); }
  function chimney(x, y) { return box(x, y, 70, 60, '#fecaca', '#7f1d1d', 0) + path('M' + (x - 10) + ' ' + y + ' L' + (x + 35) + ' ' + (y - 34) + ' L' + (x + 80) + ' ' + y + ' Z', '#f87171', '#7f1d1d') + box(x + 48, y - 48, 16, 36, '#fecaca', '#7f1d1d', 0) + path('M' + (x + 56) + ' ' + (y - 52) + ' q6 -20 28 -14 q18 6 34 -6', 'none', '#94a3b8', 11); }
  function blow(dir) { return pic((dir > 0 ? '' : '') + '<g transform="translate(80 0) scale(' + dir + ' 1) translate(-80 0)">' + path('M14 46 H86 q16 0 14 -12 q-4 -10 -15 -4 M14 66 H110 M14 86 H78 q14 2 10 14 q-7 7 -14 0', 'none', '#0369a1', 6) + path('M104 54 L120 66 L104 78', 'none', '#0369a1', 6) + '</g>', dir > 0 ? 'Gió thổi từ trái sang phải.' : 'Gió thổi từ phải sang trái.', dir > 0 ? 'Wind blowing from left to right.' : 'Wind blowing from right to left.'); }
  function boots(x, y, s) { return g(x, y, s, [-30, 14].map(function (d) { return path('M' + d + ' -40 h26 v44 q26 4 26 22 h-52 Z', '#22c55e', '#14532d', 3) + ln(d, -30, d + 26, -30, '#14532d', 4); }).join('')); }
  function shoes(x, y, s) { return g(x, y, s, [-44, 14].map(function (d) { return path('M' + d + ' -8 h18 q8 14 34 16 v14 h-52 Z', '#fff', INK, 3) + path('M' + (d + 14) + ' 2 l12 -4 M' + (d + 22) + ' 8 l10 -5', 'none', '#2563eb', 3) + ln(d, 22, d + 52, 22, '#94a3b8', 5); }).join('')); }
  function raincoat(x, y, s) { return g(x, y, s, path('M-16 -28 Q0 -52 16 -28 Z', '#fde047', '#a16207', 3) + path('M-16 -28 L-40 14 L-26 20 L-20 6 L-30 50 H30 L20 6 L26 20 L40 14 L16 -28 Z', '#fde047', '#a16207', 3) + ln(0, -26, 0, 48, '#a16207', 3)); }
  function sunHat(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="14" rx="54" ry="14" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' + path('M-26 12 Q-26 -28 0 -28 Q26 -28 26 12 Q0 20 -26 12 Z', '#fde68a', '#a16207', 3) + path('M-27 4 Q0 14 27 4', 'none', '#dc2626', 7)); }
  function paints(x, y, s) { return g(x, y, s, box(-40, -26, 80, 52, '#fff', INK, 6) + ['#f87171', '#facc15', '#4ade80', '#60a5fa', '#c084fc', '#fb923c'].map(function (c, i) { return dot(-24 + (i % 3) * 24, -11 + Math.floor(i / 3) * 23, 8, c, INK); }).join('') + path('M30 38 L58 -28', 'none', '#92400e', 6) + path('M30 38 l-9 14 l15 -7 Z', '#7c3aed', '#4c1d95', 2)); }
  function sportBall(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function brushI(x, y, s) { return g(x, y, s, path('M-22 22 L20 -20', 'none', '#92400e', 8) + path('M-22 22 l-12 14 l18 -6 Z', '#7c3aed', '#4c1d95', 2) + path('M12 -12 L24 -24', 'none', '#92400e', 8)); }
  function door(x, l, sign) { return '<g data-cua="' + l + '">' + box(x, 14, 120, 150, '#fde68a', '#92400e', 4) + dot(x + 104, 100, 6, '#92400e') + box(x + 24, 26, 72, 54, '#fff', INK, 6) + sign + '</g>' + tx(x + 60, 200, l, 32); }
  function plaster(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(-30)">' + box(-28, -10, 56, 20, '#fdba74', '#9a3412', 10) + box(-9, -10, 18, 20, '#ffedd5', '#9a3412', 0) + '</g>'; }
  function noteI(x, y, s) { return g(x, y, s, ln(0, 0, 0, -34, INK, 5) + path('M0 -34 Q16 -30 16 -16', 'none', INK, 5) + '<ellipse cx="-7" cy="1" rx="10" ry="7" fill="' + INK + '"/>'); }
  function drawKid(x, y, s, half) { return kid(x, y, s, '#4ade80', 'M-13 -2 L-20 10', 'M13 -2 L28 12') + box(x + 14, y + 22, 120, 9, '#d6a36a', '#92400e', 2) + box(x + 34, y - 26, 82, 46, '#fff', INK, 2) + dot(x + 58, y - 4, 13, '#fde047', '#a16207') + '<path d="M' + (x + 84) + ' ' + (y + 12) + ' l14 -24 l14 24 Z" fill="' + (half ? 'none' : '#f87171') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bell(x, y, s) { return g(x, y, s, path('M-24 16 Q-18 8 -18 -8 Q-16 -28 0 -28 Q16 -28 18 -8 Q18 8 24 16 Z', '#fde047', '#a16207', 3) + dot(0, 22, 6, '#a16207', '#78350f') + path('M-34 -20 Q-42 -6 -34 8 M34 -20 Q42 -6 34 8', 'none', '#dc2626', 4)); }
  function wetSign(x, y, s) { return g(x, y, s, path('M-26 44 L0 -44 L26 44 Z', '#fde047', '#a16207', 4) + dot(-2, -14, 5, INK) + path('M-2 -8 L4 10 L-12 22 M4 10 L16 24 M-2 -4 L12 -8 M-2 -4 L-12 4', 'none', INK, 4)); }
  function puddle(x, y, w) { return '<ellipse data-part="uot" cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="7" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>'; }
  function win(x, y, w, hh, inner) { return box(x, y, w, hh, '#cbd5e1', '#0369a1', 4) + inner + ln(x + w / 2, y, x + w / 2, y + hh, '#0369a1', 4); }
  function openBk(x, y) { return g(x, y, 0.8, path('M0 -14 Q-24 -28 -48 -16 V20 Q-24 8 0 22 Q24 8 48 20 V-16 Q24 -28 0 -14 Z', '#fff', INK, 3) + path('M0 -14 V22', 'none', INK, 3)); }

  var FIG = {};
  FIG.nectar = fig(200, trumpet(70, 82, 1.15) + '<g data-mo="A,ngan">' + birdBeak(206, 62, 0.92, false, '#fdba74') + '</g><g data-mo="B,dai">' + birdBeak(206, 150, 0.86, true, '#7dd3fc') + '</g>' + tx(352, 78, 'A', 34) + tx(352, 166, 'B', 34),
    'Bông hoa hình ống sâu và hẹp, mật màu vàng ở tận đáy. Chim A có mỏ ngắn. Chim B có mỏ dài và nhọn.', 'A deep, narrow flower with yellow nectar right at the bottom. Bird A has a short beak. Bird B has a long, thin beak.');
  FIG.leaf = fig(224, tree(96, 176, 'tron', 'A') + tree(304, 176, 'dai', 'B') + ln(20, 180, 380, 180, '#16a34a', 5) + '<g data-la="dai">' + longLeaf(200, 150, 1.05, 66) + '</g>',
    'Cây A có lá tròn. Cây B có lá dài và hẹp. Ở giữa có một chiếc lá rơi, dài và hẹp.', 'Tree A has round leaves. Tree B has long, narrow leaves. Between them lies a fallen leaf that is long and narrow.');
  FIG.climb = fig(190, vine(170, 98, 1.05, false) + ground(182),
    'Cây đậu mọc dài, thân mềm ngả xuống dưới. Đất trong chậu sẫm màu, còn ướt.', 'A bean plant has grown long and its soft stem flops over. The soil in the pot is dark and wet.');
  FIG.days = fig(210, box(8, 8, 186, 160, '#f0fdf4', '#15803d', 8) + box(206, 8, 186, 160, '#eff6ff', '#1d4ed8', 8) + '<g data-hoa="cay,tuoi">' + flower2(100, 88, 1.15, false) + path('M100 130 q-26 -14 -34 6 q20 14 34 -2 M100 142 q26 -14 34 6 q-20 14 -34 -2', '#4ade80', '#15803d', 2.5) + '</g><g data-hoa="lo,heo">' + vase(296, 102, 1.05, true) + '</g>' + sw(200, 200, 'sau 5 ngày', 'after 5 days', 30),
    'Sau 5 ngày, bông hoa để trên cây vẫn tươi. Bông hoa hái về cắm trong lọ đã héo.', 'After 5 days, the flower left on the plant is still fresh. The picked flower in the vase has wilted.');
  FIG.blowing = fig(180, chimney(40, 108) + '<g data-bay="phai">' + flagR(252, 40) + '</g>' + ground(168),
    'Lá cờ bay sang bên phải. Khói từ ống khói cũng bay sang bên phải.', 'The flag streams to the right. Smoke from a chimney drifts to the right too.');
  FIG.window = fig(186, '<g data-tuong="nang">' + box(26, 34, 126, 96, '#fff', '#a16207', 2) + box(34, 42, 110, 80, '#bae6fd', '#a16207', 0) + sun(89, 80, 16) + '</g>' + '<g data-ngoai="mua">' + win(208, 18, 160, 130, cloud(250, 52, 0.9, '#64748b') + cloud(322, 50, 0.9, '#64748b') + [226, 256, 286, 316, 346].map(function (x, i) { return ln(x, 84 + (i % 2) * 14, x - 6, 104 + (i % 2) * 14, '#0284c7', 5); }).join('')) + '</g>' + ln(8, 172, 392, 172, '#d6a36a', 7),
    'Trên tường treo bức tranh vẽ mặt trời. Ngoài cửa sổ, mây xám và mưa đang rơi.', 'A picture of the sun hangs on the wall. Outside the window there are grey clouds and falling rain.');
  FIG.mud = fig(182, sun(330, 36, 16) + box(4, 104, 392, 74, '#a16207', '#78350f', 6) + '<g data-duong="bun">' + [[80, 126, 44], [196, 154, 56], [318, 128, 42]].map(function (p) { return puddle(p[0], p[1], p[2]); }).join('') + '</g>' + [40, 96, 152].map(function (x) { return roundLeaf(x - 14, 82, 0.7, -35) + roundLeaf(x + 14, 82, 0.7, 35) + roundLeaf(x, 72, 0.8, 0); }).join(''),
    'Mặt trời đã ló ra. Đường đất ra vườn còn bùn và nhiều vũng nước.', 'The sun is out again. The dirt path to the garden is still muddy, with many puddles.');
  FIG.trip = fig(210, '<g data-day="nang">' + box(8, 8, 170, 130, '#e0f2fe', '#0369a1', 8) + sun(93, 66, 20) + '</g><g data-kia="mua">' + box(222, 8, 170, 130, '#cbd5e1', '#475569', 8) + rain(307, 66, 1.35) + '</g>' + arr(182, 74, 218, 74, '#dc2626') + sw(93, 176, 'nhà con', 'your home', 30) + sw(307, 176, 'nhà bà', 'Grandma’s', 30),
    'Ở nhà con trời nắng. Mũi tên chỉ con đi sang nhà bà. Ở nhà bà trời đang mưa.', 'It is sunny at your home. An arrow shows you going to Grandma’s. It is raining there.');
  FIG.table = fig(210, box(10, 8, 380, 194, '#fff', INK, 6) + ln(200, 8, 200, 202, INK, 3) + ln(10, 60, 390, 60, INK, 3) + ln(10, 130, 390, 130, '#94a3b8', 2) + sw(105, 45, 'Thứ Năm', 'Thursday', 30) + sw(295, 45, 'Thứ Sáu', 'Friday', 30) + '<g data-thu="5,ve">' + openBk(105, 96) + brushI(105, 166, 1) + '</g><g data-thu="6,bong">' + openBk(295, 96) + sportBall(295, 166, 24) + '</g>',
    'Thời khoá biểu bằng hình. Thứ Năm: quyển sách và cây cọ vẽ. Thứ Sáu: quyển sách và quả bóng.', 'A picture timetable. Thursday: a book and a paintbrush. Friday: a book and a ball.');
  FIG.doors = fig(210, door(40, 'A', noteI(104, 66, 0.9)) + door(240, 'B', plaster(300, 53, 1)),
    'Hai cánh cửa ở trường. Biển cửa A vẽ nốt nhạc. Biển cửa B vẽ miếng băng dán vết thương.', 'Two doors at school. The sign on door A shows a music note. The sign on door B shows a sticking plaster.');
  FIG.busy = fig(176, kid(68, 90, 1.25, '#fbbf24', null, 'M13 -2 L26 8', null, path('M26 8 q-4 34 16 30 q18 -4 8 -32', 'none', '#dc2626', 4)) + drawKid(206, 92, 1.25, true) + ground(158),
    'Con cầm dây nhảy. Bạn Nam ngồi tô tranh, bức tranh còn một hình chưa tô.', 'You are holding a skipping rope. Nam is colouring, and one shape is not coloured yet.');
  FIG.hall = fig(190, box(8, 8, 384, 142, '#fef3c7', '#a16207', 4) + bell(60, 50, 1) + box(292, 34, 76, 116, '#fdba74', '#92400e', 3) + dot(304, 96, 5, '#92400e') + wetSign(196, 98, 0.95) + '<g>' + puddle(130, 162, 52) + puddle(256, 168, 60) + '</g>' + ln(8, 182, 392, 182, '#64748b', 4),
    'Chuông vào lớp đang reo. Hành lang trước cửa lớp còn ướt, có biển báo trơn trượt.', 'The bell is ringing. The corridor by the classroom door is still wet, with a slippery floor sign.');

  var ALL = [
    q('s1-pa-parts-tt7', 'explain', 's1-plants-animals', 1, 'Mật hoa ở tận đáy. Chim nào hút được mật?', 'The nectar is right at the bottom. Which bird can reach it?', [
      o('Chim B', 'Bird B', 'Đúng rồi! Mỏ dài và nhọn thò tới đáy hoa.', 'Right! Its long, thin beak reaches the bottom.', letter('B')),
      o('Chim A', 'Bird A', 'Con đo thử: mỏ này có dài tới đáy hoa không?', 'Measure it: does this beak reach the bottom?', letter('A')) // lỗi: không so mỏ với độ sâu của hoa
    ], 'Mỗi loài chim có kiểu mỏ hợp với món ăn của nó.', 'Each kind of bird has a beak that suits its food.', FIG.nectar),
    q('s1-pa-parts-tt8', 'explain', 's1-plants-animals', 0, 'Chiếc lá rơi này là của cây nào?', 'Which tree did this fallen leaf come from?', [
      o('Cây B', 'Tree B', 'Đúng rồi! Lá rơi cũng dài và hẹp.', 'Right! The fallen leaf is long and narrow too.', letter('B')),
      o('Cây A', 'Tree A', 'Con so hình chiếc lá với lá trên cây này xem.', 'Compare the leaf with the leaves on this tree.', letter('A')) // lỗi: chọn cây mà không so hình lá
    ], 'Nhìn hình lá, con nhận ra được cây.', 'The shape of a leaf helps you tell the tree.', FIG.leaf),
    q('s1-pa-care-tt7', 'explain', 's1-plants-animals', 0, 'Cây đậu ngả xuống, đất còn ướt. Con giúp cây thế nào?', 'The bean plant flops over and its soil is wet. How do you help?', [
      o('Cắm que đỡ cây', 'Add a climbing stick', 'Đúng rồi! Thân mềm có que để leo.', 'Right! The soft stem has something to climb.', pic(vine(70, 72, 0.6, true), 'Cây đậu leo lên que.', 'The bean plant climbing a stick.')),
      o('Tưới thêm nước', 'Water it more', 'Con nhìn đất trong chậu. Đất khô hay ướt?', 'Look at the soil in the pot. Is it dry or wet?', pic(g(80, 60, 1.05, path('M20 -6 L48 -26 L54 -18 L20 12', '#7dd3fc', '#0369a1', 3) + path('M-20 -10 Q-46 -10 -42 14 Q-38 24 -20 20', 'none', '#0369a1', 6) + box(-22, -20, 44, 46, '#7dd3fc', '#0369a1', 4)), 'Bình tưới cây.', 'A watering can.')) // lỗi: cứ thấy cây ngả là tưới
    ], 'Cây đậu thân mềm, cần chỗ bám để leo lên.', 'Bean plants have soft stems and need something to climb.', FIG.climb),
    q('s1-pa-care-tt8', 'explain', 's1-plants-animals', 1, 'Hai bông hoa nở cùng ngày. Muốn ngắm hoa lâu, con làm gì?', 'Both flowers opened on the same day. How can you enjoy one for longer?', [
      o('Để hoa trên cây', 'Leave it on the plant', 'Đúng rồi! Hoa trên cây vẫn tươi.', 'Right! The one on the plant is still fresh.', pic(flower2(80, 52, 0.95, false), 'Bông hoa trên cây.', 'A flower on the plant.')),
      o('Hái cắm vào lọ', 'Pick it for a vase', 'Con nhìn bông hoa trong lọ. Sau 5 ngày nó thế nào?', 'Look at the one in the vase. How is it after 5 days?', pic(vase(80, 66, 0.78, false), 'Bông hoa trong lọ.', 'A flower in a vase.')) // lỗi: nghĩ cắm lọ có nước thì tươi mãi
    ], 'Trên cây, hoa còn được cây nuôi.', 'On the plant, the flower is still being fed.', FIG.days),
    q('s1-we-observe-tt7', 'explain', 's1-weather', 1, 'Nhìn cờ và khói. Gió đang thổi từ đâu tới?', 'Look at the flag and the smoke. Where is the wind coming from?', [
      o('Từ bên trái', 'From the left', 'Đúng rồi! Gió từ trái đẩy cờ sang phải.', 'Right! It pushes the flag over to the other side.', blow(1)),
      o('Từ bên phải', 'From the right', 'Cờ bay sang phải. Vậy gió đẩy cờ từ phía nào?', 'The flag streams that way. Which side pushes it?', blow(-1)) // lỗi: lẫn nơi cờ bay tới với nơi gió thổi tới
    ], 'Cờ và khói bay theo chiều gió đẩy.', 'Flags and smoke go the way the wind pushes.', FIG.blowing),
    q('s1-we-observe-tt8', 'explain', 's1-weather', 0, 'Bảo nhìn tranh trên tường rồi nói: “Trời đang nắng.” Đúng không?', 'Bao looks at the picture on the wall and says, “It is sunny.” Is that right?', [
      o('Sai, đang mưa', 'No, it is raining', 'Đúng rồi! Nhìn qua cửa sổ mới biết.', 'Right! The window tells you.', pic(rain(80, 62, 1.5), 'Mây và mưa.', 'A cloud with rain.')),
      o('Đúng, có mặt trời', 'Yes, it is sunny', 'Đó là tranh vẽ. Con nhìn ra ngoài cửa sổ xem.', 'That is a painting. Now look out of the window.', pic(sun(80, 60, 22), 'Mặt trời.', 'The sun.')) // lỗi: tin tranh vẽ thay vì nhìn trời thật
    ], 'Muốn biết trời lúc này, con nhìn ra ngoài.', 'To know the weather now, look outside.', FIG.window),
    q('s1-we-prepare-tt7', 'explain', 's1-weather', 0, 'Mưa tạnh, nắng lên rồi. Con ra vườn thì đi đôi nào?', 'The rain has stopped and the sun is out. Which pair for the garden?', [
      o('Đôi ủng', 'The boots', 'Đúng rồi! Đường còn bùn và nước.', 'Right! The path is still wet and muddy.', pic(boots(80, 66, 1.05), 'Đôi ủng xanh.', 'Green boots.')),
      o('Đôi giày vải', 'The canvas shoes', 'Trời nắng rồi, nhưng con nhìn xuống đường xem.', 'The sky is sunny, but look down at the path.', pic(shoes(80, 56, 1.1), 'Đôi giày vải trắng.', 'White canvas shoes.')) // lỗi: chỉ nhìn trời, quên nhìn đường
    ], 'Hết mưa rồi, đường vẫn có thể ướt và trơn.', 'After the rain, the ground can still be wet and slippery.', FIG.mud),
    q('s1-we-prepare-tt8', 'explain', 's1-weather', 1, 'Con sắp sang nhà bà chơi. Con cần mang gì theo?', 'You are going to Grandma’s. What do you need to take?', [
      o('Áo mưa', 'A raincoat', 'Đúng rồi! Chỗ bà đang mưa.', 'Right! It is raining where she lives.', pic(raincoat(80, 60, 1), 'Chiếc áo mưa.', 'A raincoat.')),
      o('Mũ che nắng', 'A sun hat', 'Ở nhà con thì nắng. Còn nơi con sắp tới thì sao?', 'It is sunny here. What about where you are going?', pic(sunHat(80, 62, 1.1), 'Chiếc mũ che nắng.', 'A sun hat.')) // lỗi: chỉ nhìn thời tiết nơi đang đứng
    ], 'Đi đâu thì xem thời tiết ở nơi đó.', 'Check the weather in the place you are going to.', FIG.trip),
    q('s1-sc-places-people-tt7', 'explain', 's1-school', 0, 'Ngày mai là Thứ Năm. Con mang thêm gì tới lớp?', 'Tomorrow is Thursday. What extra thing do you take to school?', [
      o('Hộp màu vẽ', 'Paint box', 'Đúng rồi! Thứ Năm có giờ vẽ.', 'Right! Thursday has art.', pic(paints(74, 58, 1.1), 'Hộp màu và cọ vẽ.', 'A paint box and brush.')),
      o('Giày thể thao', 'Sports shoes', 'Giờ có bóng nằm ở cột ngày nào?', 'Which day has the ball?', pic(shoes(80, 56, 1.1), 'Đôi giày thể thao.', 'Sports shoes.')) // lỗi: đọc nhầm cột ngày
    ], 'Tìm đúng cột ngày trước, rồi nhìn xuống dưới.', 'Find the right day first, then look down.', FIG.table),
    q('s1-sc-places-people-tt8', 'explain', 's1-school', 1, 'Bạn trầy đầu gối ở sân trường. Thầy cô đưa bạn vào cửa nào?', 'A friend scraped a knee at school. Which door will the teacher choose?', [
      o('Cửa B', 'Door B', 'Đúng rồi! Phòng này có đồ băng vết trầy.', 'Right! This room has things for scrapes.', letter('B')),
      o('Cửa A', 'Door A', 'Con nhìn biển trên cửa. Phòng này dùng để làm gì?', 'Look at the sign. What is this room for?', letter('A')) // lỗi: không đọc hình trên biển
    ], 'Biển trên cửa cho biết phòng ấy dùng làm gì.', 'The sign on a door tells you what the room is for.', FIG.doors),
    q('s1-sc-safe-play-tt7', 'explain', 's1-school', 1, 'Con muốn rủ Nam ra nhảy dây. Con làm thế nào?', 'You want Nam to come and skip with you. What do you do?', [
      o('Hỏi, rồi đợi bạn', 'Ask, then wait', 'Đúng rồi! Nam còn một hình chưa tô.', 'Right! Nam still has one shape to colour.', pic(kid(50, 66, 1.15, '#fbbf24') + path('M84 22 h58 v34 h-40 l-14 12 v-12 h-4 Z', '#fff', INK, 3) + tx(113, 50, '?', 30), 'Con hỏi bạn.', 'You ask your friend.')),
      o('Dọn tranh hộ Nam', 'Put it away for Nam', 'Con nhìn bức tranh. Nam tô xong chưa?', 'Look at the picture. Has Nam finished?', pic(kid(50, 66, 1.15, '#fbbf24', null, 'M13 -2 L30 -4') + box(84, 34, 60, 44, '#fff', INK, 2) + dot(104, 56, 11, '#fde047', '#a16207'), 'Con cầm bức tranh đi.', 'You take the picture away.')) // lỗi: nghĩ dọn đồ hộ là giúp bạn
    ], 'Bạn đang làm dở thì con hỏi trước đã.', 'If a friend is in the middle of something, ask first.', FIG.busy),
    q('s1-sc-safe-play-tt8', 'explain', 's1-school', 0, 'Chuông reo rồi. Con đi qua hành lang này thế nào?', 'The bell is ringing. How do you go along this corridor?', [
      o('Đi chậm từng bước', 'Walk slowly along', 'Đúng rồi! Sàn ướt dễ trượt ngã.', 'Right! You can slip on a wet floor.', pic(kid(80, 60, 1.05, '#fbbf24') + ln(20, 110, 140, 110, '#64748b', 5), 'Bạn nhỏ đi bộ.', 'A child walking.')),
      o('Chạy cho kịp giờ', 'Run to be on time', 'Đúng giờ là tốt. Nhưng con nhìn tấm biển vàng xem.', 'Being on time is good. But look at the yellow sign.', pic(kid(88, 58, 1.02, '#fbbf24', 'M-13 -2 L-26 8', 'M13 -2 L28 -10', 'M-6 26 L-22 40 M7 26 L24 38') + path('M16 40 H44 M10 58 H38 M18 76 H42', 'none', '#64748b', 4), 'Bạn nhỏ chạy.', 'A child running.')) // lỗi: lo muộn giờ mà quên sàn ướt
    ], 'Vào lớp muộn một chút vẫn hơn bị ngã.', 'A little late is better than a fall.', FIG.hall)
  ];

  KL.tnxh1BaiMoi11Drills = [
    { id: 'tnxh1-bm-cay-con-vat-4', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: cây và con vật (phần 4)', en: 'Nature and Society 1 · Practise: plants and animals (part 4)' }, goal: GOAL,
      levels: [lv('s1-pa-parts', 'Bộ phận và điều cây cần', 'Parts and what plants need'), lv('s1-pa-care', 'Chăm cây, chăm vật nuôi', 'Caring for plants and pets')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-thoi-tiet-4', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: thời tiết (phần 4)', en: 'Nature and Society 1 · Practise: the weather (part 4)' }, goal: GOAL,
      levels: [lv('s1-we-observe', 'Nhìn ra thời tiết', 'Spotting the weather'), lv('s1-we-prepare', 'Chọn đồ hợp thời tiết', 'Choosing gear for the weather')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-truong-hoc-4', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: trường học (phần 4)', en: 'Nature and Society 1 · Practise: my school (part 4)' }, goal: GOAL,
      levels: [lv('s1-sc-places-people', 'Các nơi, mọi người ở trường', 'Places and people at school'), lv('s1-sc-safe-play', 'Chơi an toàn', 'Playing safely')], questions: ALL.slice(8) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi11Drills };
})(typeof window !== 'undefined' ? window : globalThis);
