/* Tự nhiên và Xã hội 1, luyện thêm cho năm bài (cây và con vật; thời tiết; trường học; nơi em sống; gia đình): 10 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt9, -tt10), 20 câu, 5 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-plants-animals, s1-weather, s1-school, s1-community, s1-family-home.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-19.test.js.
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
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function adult(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56'); }
  function sportBall(x, y, r) { return dot(x, y, r, '#fff', INK) + path('M' + x + ' ' + (y - r * 0.45) + ' l' + r * 0.43 + ' ' + r * 0.31 + ' l' + -r * 0.16 + ' ' + r * 0.5 + ' h' + -r * 0.54 + ' l' + -r * 0.16 + ' ' + -r * 0.5 + ' Z', INK, INK, 1); }
  function plaster(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(-30)">' + box(-28, -10, 56, 20, '#fdba74', '#9a3412', 10) + box(-9, -10, 18, 20, '#ffedd5', '#9a3412', 0) + '</g>'; }
  function chair(x, y, s) { return g(x, y, s, box(-22, 0, 44, 8, '#d97706', '#78350f', 2) + ln(-18, 8, -18, 44, '#78350f', 6) + ln(18, 8, 18, 44, '#78350f', 6) + box(-24, -46, 8, 50, '#d97706', '#78350f', 2)); }
  function umbrella(x, y, s) { return g(x, y, s, ln(0, 0, 0, 52, '#475569', 5) + path('M-44 2 Q-40 -38 0 -40 Q40 -38 44 2 Q30 -8 22 2 Q10 -8 0 2 Q-10 -8 -22 2 Q-30 -8 -44 2 Z', '#f472b6', '#9d174d', 3)); }
  function cabbage(x, y, s) { return g(x, y, s, dot(0, 0, 20, '#86efac', '#15803d') + path('M0 16 V-10 M0 4 L-10 -6 M0 4 L10 -6', 'none', '#15803d', 3)); }
  function stall(x, y, s) { return g(x, y, s, path('M-54 -30 L-44 -54 H44 L54 -30 Z', '#f87171', '#7f1d1d', 3) + ln(-46, -30, -46, 40, '#78350f', 5) + ln(46, -30, 46, 40, '#78350f', 5) + box(-50, 8, 100, 14, '#d6a36a', '#78350f', 2) + [-28, 0, 28].map(function (i) { return cabbage(i, -4, 0.62); }).join('')); }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }
  function hen(x, y, s) { return g(x, y, s, path('M-6 26 V44 M8 26 V44 M-14 44 H-1 M0 44 H15', 'none', '#c2410c', 4) + path('M-30 -14 Q-14 0 4 -6 Q10 -34 26 -34 Q38 -32 36 -16 Q36 28 0 28 Q-28 26 -30 -14 Z', '#fcd34d', '#a16207', 3) + path('M37 -22 L50 -17 L37 -12 Z', '#fb923c', '#9a3412', 2) + path('M18 -34 q3 -12 8 -3 q5 -9 9 4', '#ef4444', '#7f1d1d', 2) + '<circle cx="29" cy="-23" r="2.6" fill="' + INK + '"/>' + path('M-14 4 Q0 18 14 2', 'none', '#a16207', 3)); }
  function towels(x, y, n, w) { var C = ['#7dd3fc', '#f9a8d4', '#fde047', '#86efac'], s = '', i; for (i = 0; i < n; i++) s += '<rect class="obj-khan" x="' + (x - w / 2) + '" y="' + (y - 13 * (i + 1)) + '" width="' + w + '" height="13" rx="5" fill="' + C[i % 4] + '" stroke="#334155" stroke-width="2"/>'; return s; }
  function wcan(x, y, s) { return g(x, y, s, path('M20 -6 L48 -26 L54 -18 L20 12', '#7dd3fc', '#0369a1', 3) + path('M-20 -10 Q-46 -10 -42 14 Q-38 24 -20 20', 'none', '#0369a1', 6) + box(-22, -20, 44, 46, '#7dd3fc', '#0369a1', 5)); }
  function hatWide(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="14" rx="58" ry="15" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' + path('M-28 12 Q-28 -30 0 -30 Q28 -30 28 12 Q0 22 -28 12 Z', '#fde68a', '#a16207', 3) + path('M-28 6 Q0 18 28 6', 'none', '#dc2626', 7)); }
  function ball(x, y, r) { return dot(x, y, r, '#f87171', '#7f1d1d') + path('M' + (x - r) + ' ' + y + ' Q' + x + ' ' + (y - r * 0.6) + ' ' + (x + r) + ' ' + y, 'none', '#fff', 3); }
  function bird2(x, y, s) { return g(x, y, s, path('M-34 8 L-62 -4 L-58 18 Z', '#60a5fa', '#1e3a8a', 3) + '<ellipse cx="0" cy="8" rx="38" ry="19" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>' + dot(36, -6, 16, '#93c5fd', '#1e3a8a') + path('M50 -10 L68 -4 L50 2 Z', '#f59e0b', '#7c2d12', 2) + dot(40, -9, 3, INK) + '<g data-part="canh">' + path('M14 4 L-22 -48 L-24 2 Z', '#60a5fa', '#1e3a8a', 3) + '</g>'); }
  function butterfly(x, y, s) { return g(x, y, s, '<g data-part="canh">' + [[-22, -14, 20, 17], [22, -14, 20, 17], [-17, 16, 15, 13], [17, 16, 15, 13]].map(function (p, i) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + (i < 2 ? '#f9a8d4' : '#fde047') + '" stroke="#9d174d" stroke-width="3"/>'; }).join('') + '</g>' + ln(0, -22, 0, 26, INK, 7) + path('M0 -22 Q-4 -38 -14 -40 M0 -22 Q4 -38 14 -40', 'none', INK, 3)); }
  function henFoot(x, y) { return '<g class="obj-chan">' + path('M' + x + ' ' + (y - 48) + ' V' + y + ' M' + (x - 14) + ' ' + (y + 6) + ' L' + x + ' ' + (y - 6) + ' L' + (x + 14) + ' ' + (y + 6) + ' M' + x + ' ' + (y - 6) + ' V' + (y + 8), 'none', '#b45309', 6) + '</g>'; }
  function henPic(n) { return pic(row(n, n === 2 ? 48 : 32, n === 2 ? 64 : 0, 56, function (x, y, i) { return n === 2 ? hen(x, y, 0.62) : hen(42 + (i % 2) * 74, 30 + Math.floor(i / 2) * 56, 0.42); }), n + ' con gà.', n + ' hens.'); }
  function potIn(x, y, s, wet) { return g(x, y, s, path('M0 -12 V-60 M0 -24 Q-24 -28 -30 -46 M0 -34 Q24 -38 30 -56', 'none', '#15803d', 5) + [[-30, -50], [30, -60], [0, -72]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="15" ry="11" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>'; }).join('') + path('M-36 -12 H36 L27 38 H-27 Z', '#fb923c', '#9a3412', 3) + '<ellipse data-dat="' + (wet ? 'uot' : 'kho') + '" cx="0" cy="-12" rx="36" ry="9" fill="' + (wet ? '#3f2a14' : '#e7cfa3') + '" stroke="#9a3412" stroke-width="2.5"/>' + (wet ? '<ellipse cx="2" cy="-12" rx="22" ry="4" fill="#7dd3fc"/>' : path('M-20 -14 l8 4 l6 -5 l8 5 l8 -4', 'none', '#78350f', 2.5))); }
  function lean(x, y, s, dir) { return g(x, y, s, path('M-7 60 Q-6 10 ' + dir * 34 + ' -34 L' + (dir * 34 + 10) + ' -28 Q8 14 9 60 Z', '#a16207', '#78350f', 3) + [[20, -44], [48, -50], [40, -24], [66, -34], [84, -44]].map(function (p) { return '<ellipse cx="' + dir * p[0] + '" cy="' + p[1] + '" rx="21" ry="12" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>'; }).join('')); }
  function shadow(x, y, w) { return '<ellipse data-part="bong" cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="7" fill="#64748b"/>'; }
  function limpFlag(x, y, s) { return g(x, y, s, ln(0, 0, 0, 130, '#475569', 6) + path('M2 6 H16 Q22 34 16 62 L4 58 Z', '#fb923c', '#9a3412', 3)); }
  function kite(x, y, s) { return g(x, y, s, path('M0 -42 L30 -6 L0 44 L-30 -6 Z', '#f472b6', '#9d174d', 3) + ln(0, -42, 0, 44, '#9d174d', 2.5) + ln(-30, -6, 30, -6, '#9d174d', 2.5) + path('M0 44 q14 10 4 20 q-12 10 2 20', 'none', '#7c3aed', 4)); }
  function tornBook(x, y, s) { return g(x, y, s, path('M0 -34 Q-34 -46 -66 -34 V34 Q-34 22 0 34 Z', '#fff', INK, 3) + '<g data-part="rach">' + path('M0 -34 Q34 -46 66 -34 V-10 L50 0 L58 10 L38 18 L42 27 Q20 24 0 34 Z', '#fff', INK, 3) + path('M70 4 L84 0 L80 34 L54 28 L66 16 Z', '#fff', INK, 3) + '</g>' + [-22, -10, 2, 14].map(function (d) { return ln(-54, d, -12, d + 1, '#94a3b8', 3); }).join('') + [-22, -10, 2].map(function (d) { return ln(12, d, 44, d - 1, '#94a3b8', 3); }).join('')); }
  function tape(x, y) { return dot(x, y, 24, '#fde68a', '#a16207') + dot(x, y, 11, '#f8fafc', '#a16207'); }
  function shelf(x, y, w) { return box(x, y, w, 8, '#d6a36a', '#92400e', 2) + ['#60a5fa', '#4ade80', '#f472b6', '#fbbf24'].map(function (c, i) { return box(x + 10 + i * 17, y - 46, 15, 46, c, INK, 2); }).join(''); }
  function shutDoor(x, y, s) { return g(x, y, s, box(-50, -76, 100, 152, '#fde68a', '#92400e', 4) + dot(36, 8, 7, '#92400e') + box(-34, -62, 68, 50, '#fff', INK, 6) + plaster(0, -37, 0.95) + path('M22 8 V26', 'none', '#475569', 0) + box(24, 14, 24, 20, '#94a3b8', '#334155', 4)); }
  function shoeT(x, y, s, tied) { return g(x, y, s, path('M-46 -34 H-8 Q0 -10 34 -4 Q54 2 54 24 H-46 Z', '#60a5fa', '#1e3a8a', 4) + box(-50, 22, 108, 12, '#fff', INK, 5) + path('M-10 -22 L6 -30 M-2 -12 L16 -20 M10 -4 L26 -13', 'none', '#fff', 5) + '<g data-day="' + (tied ? 'buoc' : 'tuot') + '">' + (tied ? path('M10 -26 q-20 -22 -26 -6 q2 12 26 6 q10 -24 24 -14 q8 14 -24 14', 'none', '#dc2626', 5) : path('M8 -26 q34 -4 40 22 q2 26 26 36 M8 -26 q-34 -12 -48 12 q-12 30 -28 46', 'none', '#dc2626', 5)) + '</g>'); }
  function gate(x, y) { return box(x, y, 14, 132, '#94a3b8', '#334155', 2) + box(x + 98, y, 14, 132, '#94a3b8', '#334155', 2) + path('M' + (x + 14) + ' ' + (y + 12) + ' L' + (x - 24) + ' ' + (y + 28) + ' V' + (y + 146) + ' L' + (x + 14) + ' ' + (y + 126) + ' Z', '#bae6fd', '#0369a1', 3); }
  function measure(x, y) { return box(x, y, 26, 128, '#fef9c3', '#a16207', 2) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return ln(x, y + 12 + i * 15, x + (i % 2 ? 10 : 16), y + 12 + i * 15, '#a16207', 3); }).join(''); }
  function envelope(x, y, s) { return g(x, y, s, box(-34, -22, 68, 44, '#fff', INK, 3) + path('M-34 -22 L0 6 L34 -22', 'none', INK, 3)); }
  function place(x, art, hour) { return '<g data-dong="' + hour + '">' + box(x, 12, 124, 74, '#fef3c7', '#92400e', 4) + art + box(x, 92, 124, 92, '#fff', INK, 6) + sw(x + 62, 122, 'Đóng', 'Closes', 28) + sw(x + 62, 164, hour + ' giờ', String(hour), 36) + '</g>'; }
  function iceCart(x, y) { return box(x - 36, y - 20, 72, 50, '#fbcfe8', '#9d174d', 5) + dot(x - 20, y + 36, 11, '#334155') + dot(x + 20, y + 36, 11, '#334155') + path('M' + (x - 10) + ' ' + (y - 38) + ' h20 l-10 34 Z', '#d6a36a', '#92400e', 3) + dot(x, y - 44, 13, '#fff', '#9d174d'); }
  function fence(x, w, y) { var s = '', i; for (i = 0; i < w; i++) s += path('M' + (x + i * 20) + ' ' + y + ' v-48 l8 -10 l8 10 v48 Z', '#fde68a', '#92400e', 2.5); return s + ln(x - 2, y - 32, x + w * 20, y - 32, '#92400e', 4); }
  function plainBowl(x, y, s) { return g(x, y, s || 1, path('M-20 -8 H20 Q18 14 0 14 Q-18 14 -20 -8 Z', '#fff', '#0369a1', 3.5), 'bat'); }
  function pots(x, y, s) { return g(x, y, s, [[0, 24, 52], [0, -4, 42], [0, -28, 32]].map(function (p) { return box(p[0] - p[2], p[1] - 10, p[2] * 2, 26, '#cbd5e1', '#334155', 6) + ln(p[2], p[1], p[2] + 24, p[1] - 4, '#334155', 7); }).join('')); }
  function toyBasket(x, y, s) { return g(x, y, s, sportBall(-14, -22, 15) + box(4, -34, 24, 24, '#f87171', '#7f1d1d', 2) + path('M-38 -14 H38 L30 24 H-30 Z', '#fcd34d', '#92400e', 4) + path('M-34 0 H34', 'none', '#92400e', 3), 'gio'); }
  function stairs(x, y, w, hh, n) { var s = 'M' + x + ' ' + y, i; for (i = 0; i < n; i++) s += ' h' + w + ' v-' + hh; return path(s + ' h60 V' + y + ' Z', '#d6a36a', '#78350f', 4); }
  function clothTable(x, y, s, off) { return g(x, y, s, ln(-60, 0, -60, 66, '#78350f', 9) + ln(60, 0, 60, 66, '#78350f', 9) + box(-78, -8, 156, 14, '#d6a36a', '#78350f', 3) + (off || path('M-80 -10 H80 L98 34 L78 28 L70 8 H-64 L-84 26 Z', '#fca5a5', '#991b1b', 3))); }
  function clock4(x, y, r, h) { var a = h * Math.PI / 6; return '<g data-gio="' + h + '">' + dot(x, y, r, '#fff', '#334155') + [[12, 0, -1], [3, 1, 0], [6, 0, 1], [9, -1, 0]].map(function (p) { return tx(x + p[1] * (r - 15), y + p[2] * (r - 15) + 9, p[0], 26); }).join('') + [1, 2, 4, 5, 7, 8, 10, 11].map(function (n) { var b = n * Math.PI / 6; return ln(x + (r - 4) * Math.sin(b), y - (r - 4) * Math.cos(b), x + (r - 12) * Math.sin(b), y - (r - 12) * Math.cos(b), '#334155', 4); }).join('') + ln(x, y, x, y - r * 0.55, '#2563eb', 5) + ln(x, y, x + r * 0.5 * Math.sin(a), y - r * 0.5 * Math.cos(a), '#dc2626', 9) + dot(x, y, 5, INK) + '</g>'; }
  function hotBowl(x, y, s, tilt) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (tilt || 0) + ')">' + path('M-34 -12 H34 Q30 20 0 20 Q-30 20 -34 -12 Z', '#fff', '#0369a1', 4) + '<ellipse cx="0" cy="-12" rx="34" ry="8" fill="#fb923c" stroke="#0369a1" stroke-width="3"/>' + (tilt ? '' : '<g data-part="hoi">' + path('M-14 -26 q-8 -10 0 -20 M10 -26 q-8 -10 0 -20', 'none', '#94a3b8', 5) + '</g>') + '</g>'; }
  function toddler(x, y, s) { return kid(x, y, s, '#86efac', null, 'M13 -2 L34 -20'); }

  var FIG = {};
  FIG.wings = fig(176, bird2(92, 88, 0.95) + butterfly(212, 86, 1.15) + hen(318, 86, 1.1) + box(10, 12, 380, 152, 'none', '#a16207', 12),
    'Trong một khung có ba con: chim xanh, bướm hồng và gà.', 'One frame holds three animals: a blue bird, a pink butterfly and a hen.');
  FIG.feet = fig(176, path('M20 16 H380 V104 Q365 116 350 104 T320 104 T290 104 T260 104 T230 104 T200 104 T170 104 T140 104 T110 104 T80 104 T50 104 T20 104 Z', '#c4b5fd', '#4c1d95', 4) + [100, 136, 262, 298].map(function (x) { return henFoot(x, 152); }).join('') + ground(164),
    'Tấm rèm tím che kín phía trên. Dưới rèm lộ ra 4 cái chân gà.', 'A purple curtain hides the top. Below it you can see 4 hen’s feet.');
  FIG.twopots = fig(216, potIn(96, 118, 1.15, false) + potIn(304, 118, 1.15, true) + wcan(200, 60, 1.1) + tx(96, 200, 'A', 34) + tx(304, 200, 'B', 34),
    'Hai chậu cây giống nhau. Đất chậu A khô và nứt. Đất chậu B ướt, còn đọng nước. Ở giữa có bình tưới.', 'Two plants that look the same. Soil A is dry and cracked. Soil B is wet with water on top. A watering can stands between them.');
  FIG.porch = fig(196, box(12, 24, 150, 160, '#e2e8f0', '#475569', 6) + potIn(87, 136, 0.95, true) + arr(176, 104, 224, 104, '#dc2626') + sun(350, 44, 20) + potIn(296, 136, 0.95, true) + ground(176),
    'Chậu cây đang ở trong phòng râm mát. Mũi tên chỉ chậu cây được dời ra hiên có nắng.', 'The plant was in a cool, shady room. An arrow shows it moved out to a sunny porch.');
  FIG.indoor = fig(196, box(150, 12, 236, 150, '#e0f2fe', '#0369a1', 6) + lean(216, 98, 0.95, 1) + ln(150, 87, 386, 87, '#0369a1', 0) + kid(72, 124, 1.15, '#fbbf24') + ground(184),
    'Bi đứng trong nhà. Qua khung cửa sổ, cành cây ngoài vườn nghiêng hẳn sang một bên.', 'Bi stands indoors. Through the window, the branches of a tree outside bend right over to one side.');
  FIG.dryroad = fig(196, box(4, 132, 392, 58, '#d6d3d1', '#78716c', 0) + [90, 200, 310].map(function (x, i) { return shadow(x + 26, 164, 40) + kid(x, 112, 1, ['#fbbf24', '#4ade80', '#f9a8d4'][i], null, 'M13 -2 L20 -14') + umbrella(x + 20, 50, 0.92); }).join(''),
    'Ba người che ô đi trên đường. Mặt đường khô, dưới chân mỗi người có bóng sẫm.', 'Three people walk with umbrellas up. The road is dry, and each person has a dark shadow at their feet.');
  FIG.hat = fig(196, lean(250, 116, 1.15, 1) + kid(110, 122, 1.35, '#f9a8d4') + hatWide(110, 56, 0.9) + ground(188),
    'Na đội chiếc mũ rộng vành, không có quai. Bên cạnh, cây nghiêng hẳn vì gió.', 'Na wears a wide hat with no strap. Beside Na a tree bends right over in the wind.');
  FIG.still = fig(186, limpFlag(110, 26, 1.1) + sun(330, 48, 20) + kid(230, 112, 1.25, '#4ade80') + ground(174),
    'Trời nắng nhẹ. Lá cờ trên cột rủ thẳng xuống, không bay.', 'Gentle sunshine. The flag on the pole hangs straight down and does not move.');
  FIG.torn = fig(176, tornBook(130, 88, 1.35) + shelf(268, 146, 108),
    'Quyển truyện mở ra, trang bên phải bị rách một góc. Bên cạnh là kệ sách của lớp.', 'An open storybook with a corner torn off the right page. Beside it is the class bookshelf.');
  FIG.clinic = fig(196, shutDoor(276, 100, 1.05) + kid(100, 118, 1.3, '#fbbf24', 'M-13 -2 L-20 12 L-4 18', 'M13 -2 L20 12 L4 18') + ground(186),
    'Bạn nhỏ ôm bụng. Trước mặt là cửa phòng y tế có hình băng dán, cửa đang khoá.', 'A child holds their tummy. In front is the first-aid room door with a plaster sign, and it is locked.');
  FIG.laces = fig(176, shoeT(96, 96, 1.3, true) + shoeT(286, 96, 1.3, false) + ln(16, 150, 384, 150, '#dc2626', 6),
    'Hai chiếc giày của Hoa đứng sát vạch xuất phát đỏ. Một chiếc buộc dây gọn, chiếc kia dây thõng xuống đất.', 'Hoa’s two shoes stand at the red start line. One lace is tied neatly. The other hangs down to the ground.');
  FIG.gate = fig(196, box(294, 108, 102, 82, '#64748b', '#334155', 0) + ln(304, 150, 392, 150, '#fff', 5, ' stroke-dasharray="16 12"') + gate(174, 34) + kid(76, 110, 1.25, '#fbbf24', null, 'M13 -2 L30 -12') + sportBall(346, 128, 18) + ln(8, 176, 286, 176, '#16a34a', 6),
    'Bạn nhỏ đứng trong sân trường. Cổng mở, quả bóng đã lăn ra giữa đường.', 'A child stands in the school yard. The gate is open and the ball has rolled out onto the road.');
  FIG.height = fig(196, measure(262, 40) + kid(210, 114, 1.4, '#4ade80') + adult(330, 104, 1.25) + box(24, 44, 110, 92, '#fff', INK, 6) + path('M79 62 V118 M51 90 H107', 'none', '#16a34a', 16) + ground(188),
    'Trong trạm y tế, Tú đứng thẳng cạnh thước đo chiều cao. Một người lớn đứng bên cạnh. Trên tường có dấu cộng xanh.', 'In the clinic, Tu stands straight beside a height chart. An adult stands next to it. A green cross is on the wall.');
  FIG.closing = fig(200, clock4(68, 96, 58, 4) + place(134, envelope(196, 49, 0.95), 5) + place(268, '<g transform="translate(0 4)">' + [296, 330, 364].map(function (x) { return cabbage(x, 45, 0.78); }).join('') + '</g>', 7),
    'Đồng hồ chỉ 4 giờ chiều. Nơi có hình phong bì đóng cửa lúc 5 giờ. Nơi có hình rau đóng cửa lúc 7 giờ.', 'The clock shows 4 in the afternoon. The place with an envelope closes at 5. The place with vegetables closes at 7.');
  FIG.queue = fig(196, iceCart(50, 122) + kid(126, 118, 1.05, '#60a5fa') + [292, 327, 362].map(function (x) { return kid(x, 118, 1.05, '#d6d3d1'); }).join('') + [186, 220].map(function (x) { return kid(x, 82, 0.95, '#f9a8d4'); }).join('') + path('M212 142 Q186 168 158 150 M158 150 l14 -4 M158 150 l6 13', 'none', '#dc2626', 5) + ground(184),
    'Nam áo xanh đứng đầu hàng mua kem. Hai bạn của Nam vừa tới, muốn vào sau lưng Nam. Phía sau còn ba người đang xếp hàng.', 'Nam, in blue, is first in the ice cream queue. Two friends have just come and want to go in behind Nam. Three people are already waiting further back.');
  FIG.kite = fig(196, kid(70, 118, 1.25, '#fbbf24', null, 'M13 -2 L30 -20') + kite(226, 104, 1) + fence(130, 13, 184) + '<g data-part="nhavuon">' + box(306, 34, 78, 88, '#fecaca', '#7f1d1d', 0) + path('M296 36 L345 6 L394 36 Z', '#f87171', '#7f1d1d', 3) + '</g>' ,
    'Con diều hồng rơi vào vườn nhà bên cạnh, phía bên kia hàng rào. Bạn nhỏ đứng ngoài hàng rào.', 'A pink kite has landed in the garden next door, on the other side of the fence. A child stands outside.');
  FIG.table = fig(206, chair(62, 76, 1.25) + kid(152, 66, 1.15, '#4ade80') + kid(242, 66, 1.15, '#f9a8d4') + adult(332, 66, 1.15) + box(16, 118, 368, 76, '#d6a36a', '#78350f', 6) + [68, 152, 242, 332].map(function (x) { return plainBowl(x, 142, 1.25); }).join(''),
    'Ba người ngồi sau bàn ăn. Bên trái còn một chiếc ghế trống. Trên bàn có bốn chiếc bát.', 'Three people sit at the table. There is one empty chair on the left. Four bowls are on the table.');
  FIG.nap = fig(186, box(20, 104, 230, 40, '#93c5fd', '#1e3a8a', 10) + box(20, 142, 230, 14, '#d97706', '#78350f', 3) + box(28, 78, 66, 32, '#fff', '#64748b', 12) + dot(66, 84, 22, '#fcd9b6', '#9a3412') + path('M46 74 Q66 46 86 74 Q70 66 46 74 Z', INK, INK, 2) + path('M54 86 q5 5 10 0 M70 86 q5 5 10 0', 'none', INK, 3) + tx(116, 62, 'z', 34) + tx(142, 44, 'z', 42) + kid(322, 104, 1.3, '#fbbf24') + ground(168),
    'Một người đang ngủ trưa trên giường. Con đứng gần đó, định làm việc nhà.', 'Someone is having a nap in bed. You stand nearby, about to do some chores.');
  FIG.steps = fig(200, stairs(120, 190, 66, 42, 3) + toyBasket(219, 125, 0.92) + kid(60, 138, 1.15, '#f9a8d4') + ln(8, 192, 392, 192, '#78350f', 4),
    'Mai đã gom hết đồ chơi vào một chiếc giỏ. Chiếc giỏ đang nằm trên một bậc cầu thang.', 'Mai has put all the toys into a basket. The basket is sitting on one of the stairs.');
  FIG.cloth = fig(200, clothTable(212, 104, 1.35) + hotBowl(230, 74, 1) + '<g transform="translate(400 0) scale(-1 1)">' + toddler(50, 136, 1) + '</g>' + ground(196),
    'Trên bàn trải khăn đỏ, góc khăn thõng xuống. Bát canh nóng đặt trên khăn. Em bé đang nắm góc khăn.', 'A red cloth covers the table and one corner hangs down. A hot bowl of soup is on the cloth. A toddler is holding the corner.');

  var ALL = [
    q('s1-pa-parts-tt9', 'explain', 's1-plants-animals', 0, 'An xếp ba con vật này vào nhóm có cánh. An xếp đúng chưa?', 'An puts these three animals in the group with wings. Is An right?', [
      o('Đúng, đều có cánh', 'Yes, all have wings', 'Đúng rồi! Gà cũng có hai cánh.', 'Right! Hens have two wings too.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, gà không bay', 'No, hens cannot fly', 'Nhóm này hỏi con nào bay giỏi, hay con nào có cánh?', 'Is this group for good flyers, or for animals with wings?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: lẫn có cánh với bay giỏi
    ], 'Có cánh chưa chắc đã bay giỏi.', 'Having wings does not mean flying well.', FIG.wings),
    q('s1-pa-parts-tt10', 'compute', 's1-plants-animals', 1, 'Sau rèm chỉ có gà. Con nhìn chân xem có mấy con gà?', 'There are only hens behind the curtain. Look at the feet. How many hens?', [
      o('2 con gà', '2 hens', 'Đúng rồi! Mỗi con gà có hai chân.', 'Right! Each hen has two feet.', henPic(2)),
      o('4 con gà', '4 hens', 'Mỗi con gà đứng bằng mấy chân?', 'How many feet does one hen stand on?', henPic(4)) // lỗi: đếm chân thay cho đếm con
    ], 'Hai chân là của một con gà.', 'Two feet belong to one hen.', FIG.feet),
    q('s1-pa-care-tt9', 'explain', 's1-plants-animals', 1, 'Bi định tưới hai chậu thật nhiều như nhau. Bi tính đúng chưa?', 'Bi plans to give both plants lots of water. Is that a good plan?', [
      o('Sai, chậu B ướt', 'No, B is wet', 'Đúng rồi! Chậu B chưa cần tưới.', 'Right! Plant B does not need water yet.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, cho đều nhau', 'Yes, to be fair', 'Con so đất ở hai chậu. Chậu nào đang cần nước?', 'Compare the soil. Which plant needs water?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: nghĩ chia đều là tốt nhất
    ], 'Nhìn đất rồi mới tưới. Tưới quá nhiều cây bị úng.', 'Check the soil first. Too much water harms a plant.', FIG.twopots),
    q('s1-pa-care-tt10', 'what-if', 's1-plants-animals', 0, 'Chậu cây vừa dời ra hiên nắng. Từ nay con chăm cây thế nào?', 'The plant has moved to a sunny porch. How will you care for it now?', [
      o('Xem đất thường hơn', 'Check soil more often', 'Đúng rồi! Ngoài nắng đất mau khô.', 'Right! Soil dries fast in the sun.', pic(potIn(64, 78, 0.95, false) + '<circle cx="110" cy="62" r="22" fill="none" stroke="#1e3a8a" stroke-width="6"/>' + ln(126, 78, 146, 100, '#1e3a8a', 9), 'Kính lúp soi vào chậu đất.', 'A magnifying glass over the soil.')),
      o('Tưới như cũ', 'Water as before', 'Khăn phơi ngoài nắng và trong nhà, khăn nào mau khô?', 'Which dries faster: a towel in the sun or one indoors?', pic(wcan(80, 62, 1.15), 'Bình tưới cây.', 'A watering can.')) // lỗi: đổi chỗ mà quên đổi cách chăm
    ], 'Đổi chỗ thì đất khô nhanh hay chậm cũng đổi.', 'A new place changes how fast the soil dries.', FIG.porch),
    q('s1-we-observe-tt9', 'explain', 's1-weather', 1, 'Bi đứng trong nhà rồi nói: “Trời lặng gió.” Bi nói đúng chưa?', 'Indoors, Bi says: “There is no wind today.” Is Bi right?', [
      o('Sai, cành cây nghiêng', 'No, branches bend', 'Đúng rồi! Gió ngoài trời làm cành cây nghiêng.', 'Right! The wind outside is bending the branches.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, trong nhà im', 'Yes, all is still', 'Bi đang đứng ở đâu? Ngoài cửa sổ có gì khác?', 'Where is Bi standing? What is different outside?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: lấy chỗ mình đứng làm thời tiết ngoài trời
    ], 'Muốn biết thời tiết, con nhìn ra ngoài trời.', 'To know the weather, look outside.', FIG.indoor),
    q('s1-we-observe-tt10', 'explain', 's1-weather', 0, 'Ai cũng che ô. Con nhìn mặt đường xem trời đang thế nào?', 'Everyone has an umbrella up. Look at the road. What is the weather like?', [
      o('Đang nắng', 'It is sunny', 'Đúng rồi! Đường khô và có bóng người.', 'Right! The road is dry and there are shadows.', pic(sun(80, 60, 27), 'Mặt trời.', 'The sun.')),
      o('Đang mưa to', 'It is raining', 'Trời mưa thì mặt đường trông thế nào?', 'What does a road look like in the rain?', pic(cloud(80, 44, 1.3) + [52, 80, 108].map(function (x) { return ln(x, 72, x - 8, 98, '#0284c7', 6); }).join(''), 'Mây và mưa.', 'A cloud and rain.')) // lỗi: thấy ô là nghĩ mưa
    ], 'Ô còn dùng để che nắng.', 'Umbrellas can also keep off the sun.', FIG.dryroad),
    q('s1-we-prepare-tt9', 'explain', 's1-weather', 0, 'Trời gió to. Na đội mũ này ra sân. Na chuẩn bị ổn chưa?', 'It is very windy. Na wears this hat outside. Is Na ready?', [
      o('Chưa, mũ dễ bay', 'No, it may blow off', 'Đúng rồi! Mũ này không có quai giữ.', 'Right! This hat has no strap to hold it.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, mũ rộng vành', 'Yes, it gives shade', 'Gió thổi vào vành mũ rộng thì mũ sẽ ra sao?', 'What happens when wind gets under a wide hat?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chỉ nghĩ che nắng, quên gió
    ], 'Ngày gió, con đội mũ có quai cài.', 'On windy days, wear a hat with a strap.', FIG.hat),
    q('s1-we-prepare-tt10', 'what-if', 's1-weather', 1, 'Con đi chơi ngoài sân. Nhìn lá cờ, món nào nên để ở nhà?', 'You are going out to play. Look at the flag. Which toy should stay home?', [
      o('Con diều', 'The kite', 'Đúng rồi! Lặng gió thì diều khó bay.', 'Right! A kite needs wind to fly.', pic(kite(80, 44, 0.78), 'Con diều hồng.', 'A pink kite.')),
      o('Quả bóng', 'The ball', 'Trời lặng gió thì món này có chơi được không?', 'Can you still play with this when there is no wind?', pic(sportBall(80, 60, 34), 'Quả bóng.', 'A ball.')) // lỗi: không để ý lá cờ rủ
    ], 'Lá cờ cho con biết trời có gió hay không.', 'A flag shows if there is wind.', FIG.still),
    q('s1-sc-places-people-tt9', 'explain', 's1-school', 0, 'An đưa quyển này cho thầy cô, không cất lên kệ. Đúng chưa?', 'An gives this book to a teacher, not back to the shelf. Is that right?', [
      o('Đúng, để dán lại', 'Yes, to mend it', 'Đúng rồi! Dán xong bạn khác đọc được.', 'Right! Once mended, others can read it.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, phải cất lên', 'No, put it back', 'Nếu cất ngay, bạn đọc sau mở ra sẽ gặp gì?', 'If it goes back now, what will the next reader find?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ cất lên kệ là xong
    ], 'Sách chung bị rách thì báo để thầy cô dán.', 'If a shared book is torn, tell a teacher.', FIG.torn),
    q('s1-sc-places-people-tt10', 'what-if', 's1-school', 1, 'Bạn đau bụng mà phòng y tế đang khoá. Con giúp bạn thế nào?', 'A friend’s tummy hurts but the first-aid room is locked. How do you help?', [
      o('Nhờ thầy cô', 'Get a teacher', 'Đúng rồi! Thầy cô nào cũng giúp được.', 'Right! Any teacher can help.', pic(adult(104, 58, 1.05) + kid(50, 68, 0.85, '#fbbf24', null, 'M13 -2 L28 -12'), 'Con gọi thầy cô.', 'You calling a teacher.')),
      o('Đợi cửa mở', 'Wait at the door', 'Con có biết bao giờ cửa mở không? Bạn đang đau mà.', 'Do you know when it will open? Your friend is in pain.', pic(shutDoor(104, 60, 0.66) + kid(38, 66, 0.9, '#fbbf24'), 'Con đứng trước cửa khoá.', 'You standing at the locked door.')) // lỗi: tưởng chỉ phòng y tế mới giúp được
    ], 'Ở trường có nhiều người lớn sẵn lòng giúp con.', 'Many adults at school are happy to help.', FIG.clinic),
    q('s1-sc-safe-play-tt9', 'explain', 's1-school', 1, 'Hoa đứng vào vạch, sắp chạy thi. Hoa đã sẵn sàng chưa?', 'Hoa is at the line, about to race. Is Hoa ready?', [
      o('Chưa, dây giày tuột', 'No, a lace is loose', 'Đúng rồi! Giẫm phải dây là ngã.', 'Right! Stepping on it could cause a fall.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Rồi, đứng đúng vạch', 'Yes, on the line', 'Con nhìn kĩ từng chiếc giày. Hai chiếc có giống nhau không?', 'Look at each shoe. Are they both the same?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: chỉ xem chỗ đứng, quên giày
    ], 'Trước khi chạy, con xem lại dây giày.', 'Before you run, check your laces.', FIG.laces),
    q('s1-sc-safe-play-tt10', 'what-if', 's1-school', 0, 'Đang chơi thì bóng lăn ra chỗ này. Con làm gì?', 'You are playing and the ball rolls out here. What do you do?', [
      o('Nhờ thầy cô lấy', 'Ask a teacher', 'Đúng rồi! Con đứng lại trong sân.', 'Right! You stay inside the yard.', pic(adult(56, 58, 1.05) + sportBall(112, 84, 18), 'Thầy cô và quả bóng.', 'A teacher and the ball.')),
      o('Nhặt nhanh rồi vào', 'Get it and run back', 'Quả bóng đang nằm ở đâu? Ở đó có gì chạy qua?', 'Where is the ball now? What drives past there?', pic(kid(62, 62, 1, '#fbbf24', null, 'M13 -2 L30 8', 'M-6 26 L-22 40 M7 26 L24 38') + sportBall(116, 90, 16), 'Con chạy tới nhặt bóng.', 'You running to pick up the ball.')) // lỗi: nghĩ nhanh thì không sao
    ], 'Bóng ra khỏi cổng thì nhờ người lớn.', 'If a ball goes out of the gate, ask an adult.', FIG.gate),
    q('s1-cm-places-jobs-tt9', 'explain', 's1-community', 0, 'Tú khoẻ mà vẫn tới trạm y tế. Tú tới đúng chỗ chưa?', 'Tu is well but still goes to the clinic. Is it the right place?', [
      o('Đúng, tới kiểm tra', 'Yes, for a check', 'Đúng rồi! Tú đang được đo chiều cao.', 'Right! Tu is being measured.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, chỉ khi ốm', 'No, only if ill', 'Con nhìn xem Tú đang làm gì ở đó?', 'What is Tu doing there?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: nghĩ trạm y tế chỉ dành cho người ốm
    ], 'Người khoẻ cũng tới để xem mình lớn thế nào.', 'Healthy people go too, to see how they are growing.', FIG.height),
    q('s1-cm-places-jobs-tt10', 'compute', 's1-community', 1, 'Con cùng người lớn cần tới cả hai nơi. Đi nơi nào trước?', 'You and an adult need both places. Which one first?', [
      o('Bưu điện', 'Post office', 'Đúng rồi! Nơi này sắp đóng cửa.', 'Right! It closes soon.', pic(envelope(80, 60, 1.5), 'Phong bì thư.', 'An envelope.')),
      o('Chợ rau', 'Veg market', 'Tới đây trước thì lúc sang nơi kia còn mở cửa không?', 'If you go here first, will the other place still be open?', pic(stall(80, 72, 1), 'Quầy rau.', 'A vegetable stall.')) // lỗi: không so giờ đóng cửa
    ], 'Nơi nào đóng cửa sớm thì mình đi trước.', 'Go first to the place that closes first.', FIG.closing),
    q('s1-cm-care-customs-tt9', 'explain', 's1-community', 1, 'Nam gọi hai bạn tới đứng cạnh mình. Nam làm thế ổn chưa?', 'Nam calls two friends over to stand at the front too. Is that all right?', [
      o('Sai, người sau chờ', 'No, others wait longer', 'Đúng rồi! Ai tới sau thì đứng cuối hàng.', 'Right! Newcomers go to the end of the line.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, bạn của Nam', 'Yes, they are friends', 'Ba người phía sau sẽ thấy thế nào?', 'How will the three people behind feel?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: nghĩ bạn mình thì được vào trước
    ], 'Xếp hàng là ai tới trước được trước.', 'In a queue, first come is first served.', FIG.queue),
    q('s1-cm-care-customs-tt10', 'what-if', 's1-community', 0, 'Diều rơi sang vườn nhà bên, cổng không khoá. Con làm gì?', 'Your kite lands next door. The gate is not locked. What do you do?', [
      o('Xin phép bác trước', 'Ask the neighbour first', 'Đúng rồi! Vườn ấy là của nhà bác.', 'Right! That garden belongs to the neighbour.', pic(kid(46, 66, 0.95, '#fbbf24', null, 'M13 -2 L26 -10') + adult(112, 60, 1.05), 'Con nói chuyện với bác hàng xóm.', 'You talking to the neighbour.')),
      o('Vào lấy thật nhanh', 'Go in and grab it', 'Nếu ai tự vào nhà con lấy đồ, con thấy sao?', 'How would you feel if someone walked into your home?', pic(kid(58, 62, 1, '#fbbf24', null, 'M13 -2 L32 -14', 'M-6 26 L-22 40 M7 26 L24 38') + kite(122, 44, 0.55), 'Con chạy tới lấy diều.', 'You running to get the kite.')) // lỗi: đồ của mình nên tự vào lấy
    ], 'Vào nhà người khác thì phải xin phép.', 'Always ask before going into someone’s home.', FIG.kite),
    q('s1-fh-care-tt9', 'explain', 's1-family-home', 1, 'Một người sắp về ăn cơm cùng. An dọn bát đúng chưa?', 'One more person is coming home to eat. Did An put out the right bowls?', [
      o('Đúng, đủ bốn phần', 'Yes, enough for four', 'Đúng rồi! Ba người và một người sắp về.', 'Right! Three people and one more coming.', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')),
      o('Sai, thừa một bát', 'No, that is too many', 'Chiếc ghế trống là để cho ai?', 'Who is the empty chair for?', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')) // lỗi: chỉ đếm người đang ngồi
    ], 'Dọn cơm, con nhớ cả người chưa về.', 'When you set the table, remember who is still to come.', FIG.table),
    q('s1-fh-care-tt10', 'what-if', 's1-family-home', 0, 'Nhà có người ngủ trưa. Việc nào con để lát nữa làm?', 'Someone is having a nap. Which job should you leave for later?', [
      o('Xếp nồi xoong', 'Stack the pans', 'Đúng rồi! Nồi chạm nhau kêu to.', 'Right! Pans clang together loudly.', pic(pots(70, 62, 1), 'Chồng nồi.', 'A stack of pans.')),
      o('Gấp chồng khăn', 'Fold some towels', 'Con thử nghĩ: gấp khăn có gây tiếng động không?', 'Think: does folding towels make a noise?', pic(towels(80, 92, 3, 84), 'Chồng khăn gấp.', 'A pile of towels.')) // lỗi: không nghĩ tới tiếng động
    ], 'Giúp việc nhà còn là giữ yên cho người đang nghỉ.', 'Helping also means keeping quiet for someone resting.', FIG.nap),
    q('s1-fh-safety-tt9', 'explain', 's1-family-home', 0, 'Mai gom hết đồ chơi rồi để ở đây. Mai dọn ổn chưa?', 'Mai picks up all the toys and leaves them here. Is that tidy enough?', [
      o('Sai, giỏ chắn lối', 'No, it’s in the way', 'Đúng rồi! Người đi xuống dễ vấp.', 'Right! Someone coming down could trip.', pic(path('M54 36 L106 88 M106 36 L54 88', 'none', '#475569', 11), 'Dấu chéo.', 'A cross.')),
      o('Đúng, gọn một chỗ', 'Yes, it is all neat', 'Ai đang bưng đồ đi xuống có nhìn thấy giỏ không?', 'Could someone carrying things down see the basket?', pic(path('M50 62 L72 84 L112 38', 'none', '#475569', 11), 'Dấu tích.', 'A tick.')) // lỗi: gọn rồi là tưởng an toàn
    ], 'Cầu thang luôn để trống.', 'Always keep the stairs clear.', FIG.steps),
    q('s1-fh-safety-tt10', 'what-if', 's1-family-home', 1, 'Em bé kéo góc khăn trải bàn. Điều gì dễ xảy ra?', 'The toddler pulls the corner of the cloth. What could happen?', [
      o('Canh đổ xuống', 'The soup spills', 'Đúng rồi! Khăn đi đâu, bát đi theo đó.', 'Right! The bowl moves with the cloth.', pic(hotBowl(76, 46, 1.05, 58) + path('M96 66 q22 8 26 40 M88 74 q10 10 10 32', 'none', '#fb923c', 8), 'Bát canh nghiêng, canh chảy ra.', 'The bowl tips and soup pours out.')),
      o('Khăn rơi thôi', 'Only the cloth falls', 'Con nhìn trên khăn xem đang có gì?', 'What is standing on the cloth?', pic(path('M20 40 Q50 22 80 40 T140 40 L130 98 Q104 86 80 98 T30 98 Z', '#fca5a5', '#991b1b', 4), 'Chiếc khăn đỏ.', 'The red cloth.')) // lỗi: quên thứ đặt trên khăn
    ], 'Con gọi người lớn ngay để dời bát canh.', 'Call an adult at once to move the soup.', FIG.cloth)
  ];

  KL.tnxh1BaiMoi13Drills = [
    { id: 'tnxh1-bm-cay-con-vat-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: cây và con vật (phần 5)', en: 'Nature and Society 1 · Practise: plants and animals (part 5)' }, goal: GOAL,
      levels: [lv('s1-pa-parts', 'Bộ phận và điều cây cần', 'Parts and what plants need'), lv('s1-pa-care', 'Chăm cây, chăm vật nuôi', 'Caring for plants and pets')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-thoi-tiet-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: thời tiết (phần 5)', en: 'Nature and Society 1 · Practise: the weather (part 5)' }, goal: GOAL,
      levels: [lv('s1-we-observe', 'Nhìn ra thời tiết', 'Spotting the weather'), lv('s1-we-prepare', 'Chọn đồ hợp thời tiết', 'Choosing gear for the weather')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-truong-hoc-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: trường học (phần 5)', en: 'Nature and Society 1 · Practise: my school (part 5)' }, goal: GOAL,
      levels: [lv('s1-sc-places-people', 'Các nơi, mọi người ở trường', 'Places and people at school'), lv('s1-sc-safe-play', 'Chơi an toàn', 'Playing safely')], questions: ALL.slice(8, 12) },
    { id: 'tnxh1-bm-noi-em-song-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: nơi em sống (phần 5)', en: 'Nature and Society 1 · Practise: where I live (part 5)' }, goal: GOAL,
      levels: [lv('s1-cm-places-jobs', 'Các nơi và công việc', 'Places and jobs'), lv('s1-cm-care-customs', 'Cư xử nơi chung', 'Behaving in shared places')], questions: ALL.slice(12, 16) },
    { id: 'tnxh1-bm-gia-dinh-5', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: gia đình và ngôi nhà (phần 5)', en: 'Nature and Society 1 · Practise: family and home (part 5)' }, goal: GOAL,
      levels: [lv('s1-fh-care', 'Giúp việc nhà, giữ nhà gọn', 'Helping and tidying'), lv('s1-fh-safety', 'An toàn trong nhà', 'Safe at home')], questions: ALL.slice(16, 20) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi13Drills };
})(typeof window !== 'undefined' ? window : globalThis);
