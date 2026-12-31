/* Tự nhiên và Xã hội 1, luyện thêm cho ba bài (cây và con vật; thời tiết; trường học): 6 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt5, -tt6), 12 câu, 3 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-plants-animals, s1-weather, s1-school.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-12.test.js.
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
  function pot(x, y, s, ok, soil) {
    var c = ok ? '#4ade80' : '#fde68a', e = ok ? '#15803d' : '#a16207';
    return g(x, y, s, path(ok ? 'M0 0 V-52' : 'M0 0 Q0 -30 14 -40', 'none', e, 5) + (ok ? path('M0 -20 Q-26 -40 -32 -18 Q-16 -8 0 -20 Z M0 -28 Q26 -48 32 -26 Q16 -16 0 -28 Z M0 -50 Q-22 -74 0 -84 Q22 -74 0 -50 Z', c, e, 2.5) : path('M4 -24 Q-22 -26 -26 -2 Q-8 -4 4 -24 Z M14 -40 Q34 -36 34 -10 Q18 -16 14 -40 Z', c, e, 2.5)) + path('M-28 0 H28 L20 38 H-20 Z', '#d97706', '#78350f', 3) + box(-32, -6, 64, 11, soil || '#78350f', '#451a03', 3));
  }
  function wind(x, y) { return path('M' + x + ' ' + y + ' h50 q14 0 12 -11 q-4 -9 -13 -3 M' + (x + 12) + ' ' + (y + 16) + ' h58 q13 2 9 13 q-7 7 -13 0', 'none', '#0369a1', 5); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function scissors(x, y, s, round) { return g(x, y, s, (round ? path('M-4 6 L-16 -48 Q-14 -60 -4 -54 L6 4 Z M4 6 L16 -48 Q14 -60 4 -54 L-6 4 Z', '#cbd5e1', '#334155', 2.5) : path('M-4 6 L-18 -66 L6 4 Z M4 6 L18 -66 L-6 4 Z', '#cbd5e1', '#334155', 2.5)) + ['-18', '18'].map(function (a) { return '<ellipse cx="' + a + '" cy="26" rx="13" ry="17" fill="none" stroke="' + (round ? '#16a34a' : '#7c3aed') + '" stroke-width="8"/>'; }).join('') + dot(0, 4, 4, INK, INK), round ? 'tron' : 'nhon'); }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function clock(cx, cy, r, h, size) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t, rn = r - size * 0.78, inner = rn - size * 0.65;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - 8, n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', 2.5); p = at(cx, cy, rn, n * 30); s += tx(p[0], p[1] + size * 0.35, n, size); }
    p = at(cx, cy, inner - 5, 0); t = at(cx, cy, inner * 0.6, h * 30);
    return '<g data-gio="' + h + '">' + s + ln(cx, cy, p[0], p[1], '#2563eb', 5) + ln(cx, cy, t[0], t[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  /** Dấu chân: ga là ba ngón dài, meo là đệm tròn và bốn ngón tròn. */
  function print3(x, y, s) { return g(x, y, s, path('M0 18 V-20 M0 6 L-17 -12 M0 6 L17 -12 M0 18 V28', 'none', '#92400e', 6), 'dauga'); }
  function paw(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="8" rx="14" ry="11" fill="#92400e"/>' + [[-16, -6], [-6, -15], [6, -15], [16, -6]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="#92400e"/>'; }).join('')); }
  function hen(x, y, s) { return g(x, y, s, path('M-6 26 V44 M8 26 V44 M-14 44 H-1 M0 44 H15', 'none', '#c2410c', 4) + path('M-30 -14 Q-14 0 4 -6 Q10 -34 26 -34 Q38 -32 36 -16 Q36 28 0 28 Q-28 26 -30 -14 Z', '#fcd34d', '#a16207', 3) + path('M37 -22 L50 -17 L37 -12 Z', '#fb923c', '#9a3412', 2) + path('M18 -34 q3 -12 8 -3 q5 -9 9 4', '#ef4444', '#7f1d1d', 2) + '<circle cx="29" cy="-23" r="2.6" fill="' + INK + '"/>' + path('M-14 4 Q0 18 14 2', 'none', '#a16207', 3)); }
  function cat(x, y, s) { return g(x, y, s, path('M-28 30 Q-48 20 -40 -6', 'none', '#9a3412', 9) + path('M-28 30 Q-48 20 -40 -6', 'none', '#fdba74', 5) + '<ellipse cx="0" cy="22" rx="30" ry="22" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' + path('M-22 -14 L-20 -36 L-8 -24 H8 L20 -36 L22 -14 Q24 12 0 12 Q-24 12 -22 -14 Z', '#fdba74', '#9a3412', 3) + '<circle cx="-8" cy="-9" r="3" fill="' + INK + '"/><circle cx="8" cy="-9" r="3" fill="' + INK + '"/>' + path('M0 -2 V2 M-6 5 Q-3 7 0 2 Q3 7 6 5', 'none', '#9a3412', 2.5)); }
  function tomato(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="4" rx="32" ry="28" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>' + path('M0 -22 L-16 -30 L-10 -18 L-22 -12 L-4 -14 L0 -4 L4 -14 L22 -12 L10 -18 L16 -30 Z', '#4ade80', '#166534', 2.5)); }
  function cucumber(x, y, s) { return g(x, y, s, path('M-44 14 Q-46 -6 -28 -6 Q0 0 26 -16 Q44 -20 46 -4 Q42 14 6 20 Q-36 30 -44 14 Z', '#22c55e', '#14532d', 3) + path('M-28 6 h6 M-8 6 h6 M12 0 h6 M28 -6 h6', 'none', '#bbf7d0', 4)); }
  function pumpkin(x, y, s) { return g(x, y, s, '<ellipse cx="-18" cy="6" rx="20" ry="26" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><ellipse cx="18" cy="6" rx="20" ry="26" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><ellipse cx="0" cy="6" rx="18" ry="28" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' + path('M0 -22 Q-2 -34 8 -38', 'none', '#166534', 7)); }
  function leafPic() { return pic(path('M30 92 Q28 26 128 26 Q136 104 30 92 Z', '#4ade80', '#166534', 3) + path('M30 92 L104 44 M60 74 L58 52 M78 62 L98 74', 'none', '#166534', 3), 'Chiếc lá xanh.', 'A green leaf.'); }
  function dogFood(x, y, s) { return g(x, y, s, path('M-30 -40 H30 L34 44 H-34 Z', '#60a5fa', '#1e3a8a', 3) + path('M-30 -40 L-22 -50 H22 L30 -40 Z', '#bfdbfe', '#1e3a8a', 3) + dot(0, 0, 21, '#fff', '#1e3a8a') + path('M-10 -8 Q-20 -6 -17 10 M10 -8 Q20 -6 17 10', 'none', '#92400e', 7) + '<ellipse cx="0" cy="0" rx="11" ry="12" fill="#d6a36a" stroke="#92400e" stroke-width="2"/><circle cx="-4" cy="-3" r="1.8" fill="' + INK + '"/><circle cx="4" cy="-3" r="1.8" fill="' + INK + '"/><ellipse cx="0" cy="4" rx="3.5" ry="2.5" fill="' + INK + '"/>'); }
  function choc(x, y, s) { return g(x, y, s, box(-32, -40, 64, 82, '#78350f', '#451a03', 4) + [0, 1, 2, 3].map(function (i) { return box(-27 + (i % 2) * 29, -35 + Math.floor(i / 2) * 25, 25, 21, '#92400e', '#451a03', 2); }).join('') + path('M-36 14 L-20 8 L-4 16 L12 8 L26 16 L36 10 V46 H-36 Z', '#fca5a5', '#991b1b', 3)); }
  function dog(x, y, s) { return g(x, y, s, path('M34 20 Q54 10 50 -8', 'none', '#92400e', 9) + '<ellipse cx="8" cy="26" rx="32" ry="24" fill="#d6a36a" stroke="#92400e" stroke-width="3"/>' + dot(-14, -12, 25, '#d6a36a', '#92400e') + path('M-34 -26 Q-54 -22 -46 8 Q-34 6 -32 -14 Z M6 -26 Q24 -24 18 6 Q8 4 4 -14 Z', '#92400e', '#78350f') + '<circle cx="-22" cy="-15" r="3" fill="' + INK + '"/><circle cx="-6" cy="-15" r="3" fill="' + INK + '"/><ellipse cx="-14" cy="-4" rx="5" ry="4" fill="' + INK + '"/>' + path('M-20 3 Q-14 8 -8 3', 'none', '#78350f', 2.5)); }
  function bowl(x, y) { return path('M' + (x - 34) + ' ' + y + ' H' + (x + 34) + ' L' + (x + 24) + ' ' + (y + 24) + ' H' + (x - 24) + ' Z', '#f87171', '#7f1d1d', 3); }
  /** Sân trường: ướt hay khô. */
  function yard(x, wetIt) { return '<g data-san="' + (wetIt ? 'uot' : 'kho') + '">' + box(x, 14, 180, 138, '#e0f2fe', '#0369a1', 10) + box(x + 3, 112, 174, 37, wetIt ? '#94a3b8' : '#fde68a', wetIt ? '#94a3b8' : '#fde68a', 6) + sun(x + 34, 48, 13) + box(x + 82, 72, 76, 46, '#fff7ed', '#9a3412', 2) + path('M' + (x + 72) + ' 74 L' + (x + 120) + ' 40 L' + (x + 168) + ' 74 Z', wetIt ? '#7f1d1d' : '#ef4444', '#7f1d1d', 3) + (wetIt ? [[x + 34, 130, 22], [x + 100, 136, 30], [x + 154, 128, 14]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>'; }).join('') + path('M' + (x + 80) + ' 82 v8 M' + (x + 164) + ' 82 v8 M' + (x + 164) + ' 96 v7', 'none', '#0284c7', 5) : '') + '</g>'; }
  function rabbit(x, y, s) { return g(x, y, s, '<ellipse cx="8" cy="18" rx="26" ry="19" fill="#f8fafc" stroke="#475569" stroke-width="3"/>' + dot(34, 16, 7, '#f8fafc', '#475569') + '<ellipse cx="-20" cy="-30" rx="6" ry="20" fill="#fecaca" stroke="#475569" stroke-width="3"/><ellipse cx="-6" cy="-30" rx="6" ry="20" fill="#fecaca" stroke="#475569" stroke-width="3"/>' + dot(-14, -4, 16, '#f8fafc', '#475569') + '<circle cx="-20" cy="-6" r="2.6" fill="' + INK + '"/><circle cx="-8" cy="-6" r="2.6" fill="' + INK + '"/>' + path('M-17 2 L-14 5 L-11 2', 'none', '#be123c', 2.5)); }
  function grass(x, y, s) { return g(x, y, s, path('M-18 0 L-22 -18 L-10 -6 L-8 -26 L0 -8 L8 -26 L10 -6 L22 -18 L18 0 Z', '#4ade80', '#15803d', 2.5)); }
  /** Cây to có bóng râm dưới đất; cây nghiêng vì gió. */
  function shade(x, y, s) { return '<g data-part="bongram"><ellipse cx="' + x + '" cy="' + (y + 52 * s) + '" rx="' + 64 * s + '" ry="' + 12 * s + '" fill="#64748b"/></g>' + g(x, y, s, box(-8, -8, 16, 58, '#92400e', '#78350f', 2) + dot(-26, -22, 27, '#4ade80', '#15803d') + dot(26, -22, 27, '#4ade80', '#15803d') + dot(0, -44, 30, '#4ade80', '#15803d') + dot(0, -20, 24, '#4ade80', '#4ade80')); }
  function bent(x, y, s) { return g(x, y, s, path('M0 60 Q2 10 30 -20', 'none', '#78350f', 13) + '<g transform="rotate(38 38 -34)"><ellipse cx="38" cy="-40" rx="30" ry="44" fill="#4ade80" stroke="#15803d" stroke-width="3"/></g>'); }
  function rail(x, y, w, h) { var t = '', i; for (i = x + 10; i < x + w; i += 24) t += ln(i, y, i, y + h, '#64748b', 5); return t + box(x, y - 5, w, 11, '#94a3b8', '#475569', 3); }
  function rain(x, y, s) { return g(x, y, s, cloud(0, -8, 0.9, '#94a3b8') + ln(-18, 14, -24, 30, '#0284c7', 5) + ln(0, 14, -6, 30, '#0284c7', 5) + ln(18, 14, 12, 30, '#0284c7', 5)); }
  function leak(x, y, s) { return g(x, y, s, box(-62, -26, 14, 60, '#cbd5e1', '#475569', 3) + path('M-48 0 H6 Q20 0 20 16', 'none', '#475569', 17) + path('M-48 0 H6 Q20 0 20 16', 'none', '#cbd5e1', 11) + path('M-16 -9 V-22 M-30 -24 H-2', 'none', '#475569', 7) + path('M-14 -8 l6 5 l-6 4 l7 7', 'none', INK, 3) + path('M-10 10 L-18 30 M-8 10 L-4 34 M20 24 V62', 'none', '#38bdf8', 5) + '<ellipse cx="6" cy="70" rx="56" ry="10" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>'); }
  function fixer() { return pic(kid(66, 62, 1.15, '#f59e0b', null, 'M13 -2 L30 -8') + g(122, 46, 1, path('M-6 34 V-4 M6 34 V-4', 'none', '#475569', 3) + box(-7, -4, 14, 42, '#cbd5e1', '#475569', 4) + path('M-16 -26 Q-18 -4 0 -4 Q18 -4 16 -26 L7 -14 H-7 Z', '#cbd5e1', '#475569', 3)), 'Một người cầm cờ lê.', 'A person holding a spanner.'); }
  function librarian() { return pic(kid(62, 62, 1.15, '#a5b4fc', null, 'M13 -2 L28 6') + [['#f87171', 0], ['#60a5fa', 1], ['#4ade80', 2]].map(function (t) { return box(94, 72 - t[1] * 17, 54, 16, t[0], INK, 3); }).join(''), 'Một người ôm chồng sách.', 'A person holding a pile of books.'); }
  function give(flip) { return pic('<g transform="translate(84 60) rotate(' + (flip ? 90 : -90) + ')">' + scissors(0, 6, 0.9, true) + '</g>' + path('M2 60 H' + (flip ? 34 : 30), 'none', EDGE, 20) + path('M2 60 H' + (flip ? 34 : 30), 'none', SKIN, 14) + arr(132, 24, 156, 24), flip ? 'Bàn tay cầm phần tay cầm, mũi kéo chĩa về phía bạn.' : 'Bàn tay nắm phần lưỡi đã khép, tay cầm hướng về phía bạn.', flip ? 'A hand holds the handles. The points face the friend.' : 'A hand holds the closed blades. The handles face the friend.'); }

  var FIG = {};
  FIG.sand = fig(168, box(14, 14, 372, 140, '#fde68a', '#ca8a04', 12) + '<g data-dau="ga">' + [[60, 104], [122, 62], [184, 104], [246, 62], [308, 104], [352, 60]].map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(80)">' + print3(0, 0, 0.95) + '</g>'; }).join('') + '</g>',
    'Trên bãi cát có một hàng dấu chân. Mỗi dấu có ba vạch dài xoè ra.', 'A line of footprints on sand. Each print has three long lines spreading out.');
  FIG.veg = fig(150, '<g data-mon="ca,dua,bi">' + tomato(76, 72, 1.25) + cucumber(200, 74, 1.2) + pumpkin(324, 72, 1.25) + '</g>' + ln(14, 122, 386, 122, '#92400e', 7),
    'Trên bàn có cà chua đỏ, dưa chuột xanh và bí màu cam.', 'On the table are a red tomato, a green cucumber and an orange pumpkin.');
  FIG.dog = fig(178, ground(160) + dog(84, 104, 1.1) + bowl(178, 134) + dogFood(264, 104, 1.05) + choc(344, 108, 1.05),
    'Chú chó ngồi cạnh cái bát không. Bên phải là một túi có hình đầu chó và một thanh sô-cô-la.', 'A dog sits by an empty bowl. On the right are a bag with a dog on it and a bar of chocolate.');
  FIG.hutch = fig(200, ground(184) + sun(56, 42, 17) + '<g data-chuong="nang">' + box(66, 74, 150, 106, '#fef3c7', '#92400e', 4) + rabbit(136, 138, 1) + grass(192, 176, 0.75) + path('M74 160 H108 L103 177 H79 Z', '#60a5fa', '#1e3a8a', 3) + [90, 114, 138, 162, 186].map(function (i) { return ln(i, 76, i, 178, '#b45309', 2.5); }).join('') + '</g>' + shade(316, 122, 1.15),
    'Con thỏ ở trong chuồng ngoài nắng. Trong chuồng có cỏ và bát nước đầy. Bên phải có cây to và bóng râm.', 'A rabbit is in a hutch in the sun, with grass and a full bowl of water. On the right is a big tree with shade.');
  FIG.between = fig(200, yard(12, false) + yard(208, true) + sw(102, 188, 'lúc sáng', 'morning', 28) + sw(298, 188, 'lúc này', 'now', 28),
    'Lúc sáng có nắng, sân và mái nhà khô. Lúc này cũng có nắng, nhưng sân đầy vũng nước, mái nhà nhỏ giọt.', 'In the morning it is sunny and dry. Now it is sunny too, but there are puddles and the roof is dripping.');
  FIG.night = fig(176, box(8, 8, 384, 160, '#1e293b', '#1e293b', 12) + moon(316, 56, 24, '#1e293b') + '<g data-sao="9">' + [[46, 44], [98, 92], [130, 34], [176, 70], [214, 116], [232, 38], [272, 104], [358, 112], [64, 132]].map(function (p) { return star(p[0], p[1], 10); }).join('') + '</g>',
    'Bầu trời buổi tối có trăng sáng và nhiều ngôi sao.', 'A night sky with a bright moon and many stars.');
  FIG.wind = fig(204, ground(190) + bent(296, 128, 1) + rail(20, 104, 232, 84) + '<g data-chau="lancan">' + pot(136, 74, 0.68, true) + '</g>' + wind(20, 40) + wind(196, 26),
    'Gió thổi mạnh làm cây nghiêng hẳn. Trên mép lan can có một chậu cây nhỏ.', 'Strong wind is bending a tree. A small potted plant stands on top of the balcony railing.');
  FIG.plan = fig(180, [['sáng', 'morning', 0], ['chiều', 'afternoon', 1]].map(function (t, i) { var x = 14 + i * 190; return '<g data-buoi="' + (i ? 'mua' : 'nang') + '">' + box(x, 14, 182, 150, '#fff', INK, 10) + sw(x + 91, 48, t[0], t[1], 30) + (i ? rain(x + 91, 100, 1.2) : sun(x + 91, 106, 26)) + '</g>'; }).join(''),
    'Dự báo cho ngày mai: buổi sáng có mặt trời, buổi chiều có mây và mưa.', 'Tomorrow’s forecast: sun in the morning, cloud and rain in the afternoon.');
  FIG.library = fig(216, clock(110, 106, 94, 8, 26) + '<g data-mo="9">' + box(222, 36, 164, 132, '#fff7ed', '#9a3412', 8) + sw(304, 76, 'Thư viện', 'Library', 30) + sw(304, 116, 'mở cửa', 'opens at', 28) + sw(304, 154, '9 giờ', '9 o’clock', 30) + '</g>',
    'Đồng hồ có kim ngắn chỉ số 8, kim dài chỉ số 12. Tấm biển ghi: Thư viện mở cửa 9 giờ.', 'A clock with the short hand on 8 and the long hand on 12. A sign says: Library opens at 9 o’clock.');
  FIG.leak = fig(190, leak(208, 72, 1.35),
    'Vòi nước ở trường bị nứt. Nước phun ra và chảy lênh láng trên sàn.', 'A tap at school is cracked. Water sprays out and spreads over the floor.');
  FIG.give = fig(186, ground(168) + kid(96, 108, 1.25, '#fbbf24', null, 'M13 -2 L36 -2') + scissors(153, 90, 0.62, true) + kid(292, 108, 1.25, '#a5b4fc', 'M-13 -2 L-38 -2'),
    'Con áo vàng cầm cái kéo. Bạn áo tím chìa tay ra để mượn kéo.', 'You, in yellow, have the scissors. A friend in purple reaches out to borrow them.');
  FIG.areas = fig(206, '<g data-san="A">' + box(12, 14, 182, 142, '#e2e8f0', '#64748b', 8) + box(28, 34, 70, 14, '#d97706', '#78350f', 3) + ln(38, 48, 38, 66, '#78350f', 6) + ln(88, 48, 88, 66, '#78350f', 6) + [0, 1, 2].map(function (i) { return box(118 + i * 22, 30 + i * 18, 22, 60 - i * 18, '#94a3b8', '#475569', 0); }).join('') + g(60, 118, 0.8, box(-22, -18, 44, 36, '#f97316', '#7c2d12', 3) + ln(-22, 0, 22, 0, '#7c2d12', 3)) + g(140, 126, 0.8, path('M-26 14 Q-20 -18 4 -16 Q28 -12 28 14 Z', '#94a3b8', '#475569', 3)) + '</g><g data-san="B">' + box(206, 14, 182, 142, '#bbf7d0', '#15803d', 8) + path('M236 120 l5 -13 l5 13 M296 60 l5 -13 l5 13 M346 116 l5 -13 l5 13 M250 56 l5 -13 l5 13', 'none', '#15803d', 4) + '</g>' + tx(103, 192, 'A', 32) + tx(297, 192, 'B', 32),
    'Khoảng A lát gạch, có ghế dài, bậc thềm, thùng gỗ và tảng đá. Khoảng B là bãi cỏ trống.', 'Area A is paved, with a bench, steps, a crate and a rock. Area B is open grass.');

  var PA = 's1-plants-animals', WE = 's1-weather', SC = 's1-school';
  var ALL = [
    q('s1-pa-parts-tt5', 'explain', PA, 0, 'Con nào vừa đi qua bãi cát này?', 'Which animal has just walked across this sand?', [
      o('Con gà', 'The hen', 'Đúng rồi! Chân gà có ba ngón dài xoè ra trước.', 'Right! A hen has three long toes spread out in front.', pic(hen(76, 56, 1.15), 'Con gà.', 'A hen.')),
      o('Con mèo', 'The cat', 'Bàn chân mèo tròn và êm. Dấu này là hình tròn hay các vạch?', 'A cat’s paw is round and soft. Is this print round or made of lines?', pic(cat(86, 58, 1.15), 'Con mèo.', 'A cat.')) // lỗi: không để ý hình dấu chân
    ], 'Nhìn bàn chân là đoán được con vật nào đi qua.', 'The shape of the foot tells us who walked by.', FIG.sand),
    q('s1-pa-parts-tt6', 'explain', PA, 1, 'Cà chua, dưa chuột, bí: ta ăn phần nào của cây?', 'Tomatoes, cucumbers and pumpkins: which part of the plant do we eat?', [
      o('Phần quả', 'The fruit', 'Đúng rồi! Bổ ra bên trong có hạt.', 'Right! Cut them open and there are seeds inside.', pic(dot(80, 60, 42, '#fca5a5', '#7f1d1d') + dot(80, 60, 33, '#ef4444', '#ef4444') + [0, 72, 144, 216, 288].map(function (d) { return '<g transform="rotate(' + d + ' 80 60)"><ellipse cx="80" cy="40" rx="8" ry="10" fill="#fecaca"/><circle cx="77" cy="38" r="2.4" fill="#fde047"/><circle cx="83" cy="42" r="2.4" fill="#fde047"/></g>'; }).join(''), 'Quả cà chua bổ đôi, bên trong có hạt.', 'A tomato cut in half with seeds inside.')),
      o('Phần lá', 'The leaves', 'Lá mỏng và dẹt. Ba món này có mỏng và dẹt không?', 'Leaves are thin and flat. Are these three thin and flat?', leafPic()) // lỗi: nghĩ rau nào cũng là ăn lá
    ], 'Có rau ăn lá, có rau ăn quả, có rau ăn củ.', 'Some vegetables are leaves, some are fruits and some are roots.', FIG.veg),
    q('s1-pa-care-tt5', 'explain', PA, 1, 'Chó nhà con đói. Con lấy thứ nào cho vào bát?', 'Your dog is hungry. Which one do you put in the bowl?', [
      o('Hạt cho chó', 'Dog food', 'Đúng rồi! Đó là món làm riêng cho chó.', 'Right! That food is made for dogs.', pic(dogFood(80, 62, 1), 'Túi có hình đầu chó.', 'A bag with a dog on it.')),
      o('Thanh sô-cô-la', 'Chocolate', 'Đồ ngọt của người có hợp với chó không? Con nhìn hình trên túi.', 'Are people’s sweets good for dogs? Look at the picture on the bag.', pic(choc(80, 60, 1), 'Thanh sô-cô-la.', 'A bar of chocolate.')) // lỗi: cho vật nuôi ăn món mình thích
    ], 'Sô-cô-la có thể làm chó bị bệnh nặng.', 'Chocolate can make a dog very ill.', FIG.dog),
    q('s1-pa-care-tt6', 'explain', PA, 0, 'Trưa nắng gắt. Thỏ đã có cỏ và nước. Nhờ người lớn làm gì nữa?', 'It is hot at noon. The rabbit has grass and water. What else should an adult do?', [
      o('Dời vào bóng râm', 'Move it to shade', 'Đúng rồi! Ở chỗ mát, thỏ đỡ bị nóng.', 'Right! The rabbit stays cooler there.', pic(shade(80, 68, 0.84), 'Cây to có bóng mát.', 'A big tree with shade under it.')),
      o('Cho ăn thêm cỏ', 'Give extra grass', 'Con nhìn mặt trời và cái chuồng. Thỏ đang khó chịu vì gì?', 'Look at the sun and the hutch. What is bothering the rabbit?', pic(grass(50, 96, 1.4) + grass(108, 96, 1.4), 'Hai bụi cỏ.', 'Two clumps of grass.')) // lỗi: nghĩ chăm vật nuôi chỉ là cho ăn
    ], 'Chăm vật nuôi còn là chọn chỗ ở mát, sạch.', 'Caring for a pet also means a cool, clean home.', FIG.hutch),
    q('s1-we-observe-tt5', 'explain', WE, 0, 'Giữa lúc sáng và lúc này, trời đã thế nào?', 'What happened between the morning and now?', [
      o('Đã có mưa', 'It rained', 'Đúng rồi! Mái nhà và sân đều ướt.', 'Right! Both the roof and the yard are wet.', pic(rain(80, 56, 1.4), 'Mây và mưa.', 'Cloud and rain.')),
      o('Nắng suốt', 'It was sunny', 'Nếu nắng suốt thì mái nhà có nhỏ nước không?', 'If it stayed sunny, would the roof be dripping?', pic(sun(80, 60, 26), 'Mặt trời.', 'The sun.')) // lỗi: chỉ nhìn mặt trời ở hai tranh
    ], 'Trời nắng lại rồi, nhưng nước mưa vẫn còn.', 'The sun is back, but the rainwater is still there.', FIG.between),
    q('s1-we-observe-tt6', 'explain', WE, 1, 'Buổi tối con nhìn lên trời thấy thế này. Trời đang thế nào?', 'You look up in the evening and see this. What is the sky like?', [
      o('Ít mây', 'Few clouds', 'Đúng rồi! Không bị che nên con thấy trăng và sao.', 'Right! Nothing hides the moon and stars.', pic(box(24, 12, 112, 96, '#1e293b', '#1e293b', 10) + star(52, 40, 10) + star(86, 74, 10) + star(112, 36, 10), 'Trời tối có sao.', 'A dark sky with stars.')),
      o('Nhiều mây', 'All cloudy', 'Nếu mây che kín thì con có thấy sao không?', 'If clouds covered the sky, could you see any stars?', pic(box(24, 12, 112, 96, '#1e293b', '#1e293b', 10) + cloud(64, 46, 0.75, '#64748b') + cloud(98, 78, 0.75, '#64748b'), 'Trời tối có mây.', 'A dark sky with clouds.')) // lỗi: thấy trời tối thì nghĩ là do mây
    ], 'Trời tối vì đang là ban đêm, không phải vì mây.', 'It is dark because it is night, not because of cloud.', FIG.night),
    q('s1-we-prepare-tt5', 'explain', WE, 1, 'Gió mạnh dần. Con nhờ người lớn làm gì với chậu cây này?', 'The wind is getting stronger. What should an adult do with this plant?', [
      o('Đặt xuống sàn', 'Put it down low', 'Đúng rồi! Ở dưới sàn, chậu không rơi xuống đường.', 'Right! On the floor it cannot fall off.', pic(ln(14, 104, 146, 104, '#64748b', 5) + pot(80, 74, 0.72, true), 'Chậu cây trên sàn.', 'The plant on the floor.')),
      o('Cứ để ở đó', 'Leave it there', 'Gió đẩy mạnh thì chậu có đứng yên trên đó không?', 'Will the pot stay still up there if the wind pushes hard?', pic(rail(20, 78, 120, 38) + pot(80, 54, 0.52, true), 'Chậu cây trên lan can.', 'The plant on the railing.')) // lỗi: không nghĩ tới vật ở cao bị gió thổi rơi
    ], 'Chậu rơi từ trên cao có thể trúng người ở dưới.', 'A falling pot could hit someone below.', FIG.wind),
    q('s1-we-prepare-tt6', 'explain', WE, 0, 'Ngày mai lớp muốn trồng cây ngoài sân. Nên làm lúc nào?', 'The class wants to plant trees outside tomorrow. When is best?', [
      o('Buổi sáng', 'In the morning', 'Đúng rồi! Buổi sáng trời không mưa.', 'Right! It will be dry in the morning.', pic(sun(80, 60, 26), 'Mặt trời.', 'The sun.')),
      o('Buổi chiều', 'In the afternoon', 'Con nhìn hình buổi chiều. Ra sân lúc đó thì sao?', 'Look at the afternoon picture. What would it be like outside?', pic(rain(80, 56, 1.4), 'Mây và mưa.', 'Cloud and rain.')) // lỗi: không xem dự báo cả ngày
    ], 'Xem dự báo giúp mình chọn giờ cho hợp.', 'A forecast helps us choose a good time.', FIG.plan),
    q('s1-sc-places-people-tt5', 'explain', SC, 0, 'Bây giờ thư viện mở cửa chưa?', 'Is the library open now?', [
      o('Chưa mở', 'It is closed', 'Đúng rồi! Bây giờ mới 8 giờ.', 'Right! It is only 8 o’clock.', pic(box(46, 10, 68, 100, '#b45309', '#78350f', 3) + box(56, 20, 48, 34, '#d97706', '#78350f', 2) + dot(104, 68, 4, '#fde047'), 'Cánh cửa đóng.', 'A closed door.')),
      o('Mở rồi', 'It is open', 'Kim ngắn chỉ số mấy? So với giờ ghi trên biển nhé.', 'Where is the short hand? Compare it with the time on the sign.', pic(box(46, 10, 68, 100, '#fef9c3', '#78350f', 3) + path('M46 10 L20 22 V118 L46 110 Z', '#b45309', '#78350f', 3) + dot(26, 70, 3, '#fde047'), 'Cánh cửa mở.', 'An open door.')) // lỗi: không so giờ trên đồng hồ với giờ trên biển
    ], 'Biển ghi 9 giờ. Một giờ nữa con quay lại.', 'The sign says 9. Come back in one hour.', FIG.library),
    q('s1-sc-places-people-tt6', 'explain', SC, 1, 'Ở trường, ai sửa được chỗ này?', 'Who at school can fix this?', [
      o('Cô chú sửa chữa', 'Someone with tools', 'Đúng rồi! Cô chú có đồ nghề để sửa vòi nước.', 'Right! They have the tools to mend the tap.', fixer()),
      o('Cô chú thư viện', 'The librarian', 'Người này đang cầm gì? Thứ đó có vặn được vòi nước không?', 'What is this person holding? Can it mend a tap?', librarian()) // lỗi: không để ý đồ nghề của mỗi người
    ], 'Thấy đồ hỏng, con báo thầy cô để gọi người sửa.', 'If something is broken, tell a teacher, who will call for help.', FIG.leak),
    q('s1-sc-safe-play-tt5', 'explain', SC, 0, 'Bạn mượn kéo. Con khép kéo lại rồi đưa thế nào?', 'A friend wants the scissors. You close them. How do you pass them?', [
      o('Đưa tay cầm trước', 'Handles first', 'Đúng rồi! Bạn nắm ngay được tay cầm.', 'Right! Your friend can take the handles.', give(false)),
      o('Đưa mũi kéo trước', 'Points first', 'Lúc đó tay bạn chạm vào phần nào của kéo?', 'Which part would your friend’s hand touch?', give(true)) // lỗi: cầm cho mình tiện mà quên bạn
    ], 'Mũi kéo không được chĩa về phía ai.', 'Never point scissors at anyone.', FIG.give),
    q('s1-sc-safe-play-tt6', 'explain', SC, 1, 'Các bạn muốn chơi đuổi bắt. Chơi ở khoảng nào?', 'The children want to play tag. Which area is better?', [
      o('Khoảng B', 'Area B', 'Đúng rồi! Chỗ trống thì chạy ít bị vấp.', 'Right! There is less to trip over in an open space.', letter('B')),
      o('Khoảng A', 'Area A', 'Con thử đi ngón tay thật nhanh qua khoảng A. Có vướng gì không?', 'Run your finger fast across area A. What is in the way?', letter('A')) // lỗi: chọn chỗ có nhiều đồ cho vui
    ], 'Khoảng A có ghế, bậc thềm, thùng gỗ, tảng đá.', 'Area A has a bench, steps, a crate and a rock.', FIG.areas)
  ];

  KL.tnxh1BaiMoi9Drills = [
    { id: 'tnxh1-bm-cay-con-vat-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: cây và con vật (thêm nữa)', en: 'Nature and Society 1 · Practise: plants and animals (even more)' }, goal: GOAL,
      levels: [lv('s1-pa-parts', 'Bộ phận và điều cây cần', 'Parts and what plants need'), lv('s1-pa-care', 'Chăm cây, chăm vật nuôi', 'Caring for plants and pets')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-thoi-tiet-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: thời tiết (thêm nữa)', en: 'Nature and Society 1 · Practise: the weather (even more)' }, goal: GOAL,
      levels: [lv('s1-we-observe', 'Nhìn ra thời tiết', 'Spotting the weather'), lv('s1-we-prepare', 'Chọn đồ hợp thời tiết', 'Choosing gear for the weather')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-truong-hoc-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: trường học (thêm nữa)', en: 'Nature and Society 1 · Practise: my school (even more)' }, goal: GOAL,
      levels: [lv('s1-sc-places-people', 'Các nơi, mọi người ở trường', 'Places and people at school'), lv('s1-sc-safe-play', 'Chơi an toàn', 'Playing safely')], questions: ALL.slice(8) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi9Drills };
})(typeof window !== 'undefined' ? window : globalThis);
