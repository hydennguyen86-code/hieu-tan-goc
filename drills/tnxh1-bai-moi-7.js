/* Tự nhiên và Xã hội 1, luyện thêm cho bốn bài (đi đường an toàn; gia đình và ngôi nhà; giữ cơ thể khoẻ; nơi em sống): 8 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt3, -tt4), 16 câu, 4 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-road-safety, s1-family-home, s1-healthy-body, s1-community.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-9.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function car(x, y, s, c) { return g(x, y, s, path('M-52 14 V-6 H-32 L-18 -28 H18 L32 -6 H52 V14 Z', c, INK, 3) + path('M-24 -7 L-14 -22 H14 L24 -7 Z', '#e0f2fe', INK, 2) + dot(-28, 16, 11, '#334155') + dot(28, 16, 11, '#334155'), 'car'); }
  function walker(x, y, s, c) { return g(x, y, s, dot(0, -20, 6, c, c) + path('M0 -10 V8 M0 8 L-9 24 M0 8 L9 24 M0 -6 L-10 4 M0 -6 L10 4', 'none', c, 5)); }
  function hand(x, y, s, back, add) {
    var F = [[-24, -44, 34], [-8, -54, 44], [8, -51, 41], [24, -40, 30]];
    return g(x, y, s, path('M30 8 L50 -16', 'none', EDGE, 19) + path('M30 8 L50 -16', 'none', SKIN, 14) + F.map(function (f) { return box(f[0] - 7, f[1], 14, f[2] + 14, SKIN, EDGE, 7); }).join('') + path('M-31 -8 H31 V18 Q30 38 16 42 V58 H-16 V42 Q-30 38 -31 18 Z', SKIN, EDGE) + '<rect x="-29" y="-10" width="58" height="8" fill="' + SKIN + '"/>' +
      (back ? F.map(function (f) { return box(f[0] - 4, f[1] + 3, 8, 9, '#ffe4e6', '#fb7185', 3); }).join('') : path('M-20 6 Q0 16 20 2 M-18 22 Q2 28 14 14', 'none', '#ea9a6a', 2.5)) + (add || ''));
  }
  function tap(x, y, s) { return g(x, y, s, path('M-30 0 H6 Q18 0 18 14', 'none', '#475569', 13) + path('M-30 0 H6 Q18 0 18 14', 'none', '#cbd5e1', 8) + path('M-8 -6 V-16 M-18 -17 H2', 'none', '#475569', 6) + path('M14 24 V46 M22 24 V46', 'none', '#38bdf8', 4)); }
  function rice(x, y, s) { return g(x, y, s, path('M-20 0 Q-14 -18 0 -16 Q14 -18 20 0 Z', '#fff', '#94a3b8') + path('M-24 0 H24 Q20 22 8 22 H-8 Q-20 22 -24 0 Z', '#93c5fd', '#1e3a8a'), 'rice'); }
  function greens(x, y, s) { return g(x, y, s, path('M0 18 Q-26 12 -20 -10 Q-8 -8 0 18 Q-10 -14 0 -22 Q10 -14 0 18 Q8 -8 20 -10 Q26 12 0 18 Z', '#4ade80', '#15803d') + path('M0 16 V-12', 'none', '#fff', 3), 'greens'); }
  function melon(x, y, s) { return g(x, y, s, path('M-25 -8 H25 Q22 18 0 18 Q-22 18 -25 -8 Z', '#16a34a', '#166534') + path('M-20 -8 H20 Q17 12 0 12 Q-17 12 -20 -8 Z', '#f87171', '#fff', 2) + [-9, 0, 9].map(function (a) { return '<circle cx="' + a + '" cy="' + (a ? 0 : 5) + '" r="2" fill="' + INK + '"/>'; }).join(''), 'melon'); }
  function tv(x, y, s) { return g(x, y, s, box(-44, -32, 88, 58, '#1e293b', INK, 5) + box(-37, -25, 74, 44, '#7dd3fc', INK, 2) + path('M-10 -15 L16 -3 L-10 9 Z', '#fff', '#0369a1') + path('M-18 34 H18 M0 26 V34', 'none', INK, 6)); }
  function post(x, y, s) { return g(x, y, s, box(-52, -20, 104, 62, '#fef9c3', '#a16207', 2) + path('M-60 -18 L-46 -42 H46 L60 -18 Z', '#facc15', '#a16207') + box(-24, -12, 48, 28, '#fff', INK, 2) + path('M-24 -12 L0 6 L24 -12', 'none', INK, 3) + box(-44, 16, 16, 26, '#7dd3fc', '#0369a1', 1) + box(28, 16, 16, 26, '#7dd3fc', '#0369a1', 1)); }
  function market(x, y, s) { return g(x, y, s, path('M-50 -18 V42 M50 -18 V42', 'none', '#92400e', 6) + [0, 1, 2, 3, 4].map(function (i) { return path('M' + (-55 + i * 22) + ' -40 h22 v18 q-11 12 -22 0 Z', i % 2 ? '#fff' : '#f87171', '#991b1b'); }).join('') + box(-52, 14, 104, 26, '#d6a36a', '#92400e', 2) + [-36, -20, -4].map(function (a) { return dot(a, 7, 9, '#ef4444', '#991b1b'); }).join('') + greens(18, 0, 0.7) + greens(38, 0, 0.7)); }
  function tree(x, y, s) { return g(x, y, s, box(-6, 6, 12, 40, '#92400e', '#78350f', 2) + dot(-14, -2, 18, '#4ade80', '#15803d') + dot(14, -2, 18, '#4ade80', '#15803d') + dot(0, -18, 20, '#4ade80', '#15803d')); }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  /** Người lớn và bé nắm tay, chân cùng ở y. */
  function pair(x, y, s) { return kid(x, y - 67 * s, 1.35 * s, '#93c5fd', null, 'M13 -2 L22 20') + kid(x + 50 * s, y - 45 * s, 0.9 * s, '#fbbf24', 'M-13 -2 L-20 -4'); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }

  /* ---------- đi đường ---------- */
  function helmet(c, e, low) { return low ? path('M-25 -19 Q-28 -56 0 -56 Q28 -56 25 -19 Z', c, e, 2.5) + path('M-29 -19 H29', 'none', e, 4) : path('M-19 -28 Q-20 -52 0 -52 Q20 -52 19 -28 Z', c, e, 2.5) + path('M-22 -28 H22', 'none', e, 4); }
  function truck(x, y, s, c, e) { return g(x, y, s, box(-46, -62, 64, 66, c, e, 3) + path('M18 -40 H36 L50 -18 V4 H18 Z', '#f1f5f9', e, 3) + path('M24 -34 H33 L42 -18 H24 Z', '#bae6fd', e, 2) + dot(-28, 8, 12, '#334155') + dot(32, 8, 12, '#334155'), 'xetai'); }
  function bike(x, y, s) { return g(x, y, s, dot(-30, 20, 15, '#334155') + dot(-30, 20, 6, '#cbd5e1') + dot(32, 20, 15, '#334155') + dot(32, 20, 6, '#cbd5e1') + path('M-42 2 H-10 L4 10 H18 L28 -22 L36 6 L24 14 H-20 Z', '#ef4444', '#7f1d1d', 3) + path('M24 -22 L36 -28', 'none', INK, 5) + path('M-14 0 L-12 -22 M-12 -18 L20 -22', 'none', '#1e3a8a', 9) + box(-24, -44, 24, 34, '#a5b4fc', '#334155', 9) + dot(-8, -58, 12, SKIN, EDGE) + path('M-22 -58 Q-22 -76 -7 -76 Q8 -76 6 -60 Z', '#facc15', '#a16207', 2.5), 'xemay'); }
  function lamp(x, y) { return ln(x, y + 34, x, y + 112, '#475569', 8) + box(x - 28, y - 34, 56, 70, '#1e293b', INK, 9) + walkerG(x, y); }
  function walkerG(x, y) { return walker(x, y, 1, '#4ade80'); }

  /* ---------- trong nhà ---------- */
  function crumbs(L) { return L.map(function (p) { return dot(p[0], p[1], 4.5, '#b45309', '#78350f'); }).join(''); }
  function table(x, y, w, h) { return box(x, y, w, 13, '#d6a36a', '#92400e', 3) + ln(x + 16, y + 13, x + 16, y + h, '#92400e', 8) + ln(x + w - 16, y + 13, x + w - 16, y + h, '#92400e', 8); }
  function cloth(x, y, s) { return g(x, y, s, path('M-32 -20 L20 -26 L32 18 L-20 26 Z', '#7dd3fc', '#0369a1', 3) + path('M-25 -8 L23 -14 M-23 0 L25 -6 M-19 14 L28 8', 'none', '#fff', 3) + path('M20 -26 L10 -10 L25 -8 Z', '#e0f2fe', '#0369a1', 2.5)); }
  function broom(x, y, s) { return g(x, y, s, path('M14 -50 L-4 14', 'none', '#92400e', 6) + path('M-14 10 L6 16 L2 46 L-34 36 Z', '#fde68a', '#a16207', 3) + path('M-12 16 L-24 38 M-4 18 L-10 42', 'none', '#a16207', 2.5)); }
  /** Chồng n chiếc khăn, đáy ở y. */
  function towels(x, y, n, w) { var C = ['#7dd3fc', '#f9a8d4', '#fde047', '#86efac'], s = '', i; for (i = 0; i < n; i++) s += '<rect class="obj-khan" x="' + (x - w / 2) + '" y="' + (y - 13 * (i + 1)) + '" width="' + w + '" height="13" rx="5" fill="' + C[i % 4] + '" stroke="#334155" stroke-width="2"/>'; return s; }
  function kettle(x, y, s, c, e, hot) { return '<g data-binh="' + (hot ? 'nong' : 'nguoi') + '">' + g(x, y, s, path('M-26 -26 Q-54 -20 -48 8 Q-44 24 -28 22', 'none', e, 7) + path('M26 6 L52 -20 L58 -14 L30 26 Z', c, e, 3) + path('M-26 -30 H26 L34 40 H-34 Z', c, e, 3) + box(-24, -40, 48, 11, c, e, 4) + dot(0, -44, 6, e, e)) + (hot ? [0, 14].map(function (d) { return path('M' + (x + 58 * s + d) + ' ' + (y - 24 * s) + ' q-9 -13 0 -25 q9 -13 0 -25', 'none', '#94a3b8', 5); }).join('') : '') + '</g>'; }
  function scissors(x, y, s, round) { return g(x, y, s, (round ? path('M-4 6 L-16 -48 Q-14 -60 -4 -54 L6 4 Z M4 6 L16 -48 Q14 -60 4 -54 L-6 4 Z', '#cbd5e1', '#334155', 2.5) : path('M-4 6 L-18 -66 L6 4 Z M4 6 L18 -66 L-6 4 Z', '#cbd5e1', '#334155', 2.5)) + ['-18', '18'].map(function (a) { return '<ellipse cx="' + a + '" cy="26" rx="13" ry="17" fill="none" stroke="' + (round ? '#16a34a' : '#7c3aed') + '" stroke-width="8"/>'; }).join('') + dot(0, 4, 4, INK, INK), round ? 'tron' : 'nhon'); }

  /* ---------- cơ thể ---------- */
  function soap(x, y, s) { return g(x, y, s, box(-24, -13, 48, 27, '#f9a8d4', '#9d174d', 11) + [[-14, -22, 7], [2, -27, 9], [18, -21, 6]].map(function (p) { return dot(p[0], p[1], p[2], '#fff', '#7dd3fc'); }).join('')); }
  function brush(x, y, s, c, e) { return g(x, y, s, box(-5, -34, 10, 84, c, e, 5) + box(5, -32, 11, 26, '#fff', '#64748b', 2) + ln(6, -23, 15, -23, '#64748b', 2) + ln(6, -15, 15, -15, '#64748b', 2)); }
  function pack(x, y, s) { return g(x, y, s, box(-26, -46, 52, 104, '#e0f2fe', '#0369a1', 8) + box(-26, -46, 52, 15, '#fb923c', '#9a3412', 5)) + brush(x - 4 * s, y + 6 * s, s * 0.9, '#86efac', '#166534'); }
  function cup(x, y, s) { return g(x, y, s, path('M-28 0 H28 L22 56 H-22 Z', '#fde68a', '#a16207', 3)); }
  function fishDish(x, y, s) { return g(x, y, s, path('M-18 0 L-34 -12 V12 Z', '#94a3b8', '#334155', 2.5) + '<ellipse cx="2" cy="0" rx="24" ry="12" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><circle cx="14" cy="-3" r="2.4" fill="' + INK + '"/>'); }
  /** Bạn ngồi ghế nhìn sang phải. */
  function sitter(x, y, s, c) { return g(x, y, s, box(-16, 26, 34, 7, '#a16207', '#78350f', 2) + path('M-11 33 V52 M14 33 V52', 'none', '#78350f', 5) + path('M0 22 H26 V48', 'none', '#1e3a8a', 9) + box(-14, -8, 28, 34, c, '#334155', 9) + arm('M6 2 L26 8') + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="8" cy="-22" r="2" fill="' + INK + '"/>', 'ngoi'); }

  /* ---------- nơi em sống ---------- */
  function letterEnv(x, y, s) { return g(x, y, s, box(-20, -14, 40, 28, '#fff', INK, 2) + path('M-20 -14 L0 3 L20 -14', 'none', INK, 2.5)); }
  function lightPole(x, y, s) { return g(x, y, s, path('M0 90 V-50 Q0 -66 18 -66 H34', 'none', '#475569', 8) + path('M22 -66 H54 L46 -50 H30 Z', '#fde047', '#a16207', 3)); }
  function sleeping(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#0369a1" stroke-width="5"/>' + dot(x, y - r * 0.12, r * 0.6, SKIN, EDGE) + '<circle cx="' + (x - r * 0.22) + '" cy="' + (y - r * 0.28) + '" r="2.5" fill="' + INK + '"/><circle cx="' + (x + r * 0.22) + '" cy="' + (y - r * 0.28) + '" r="2.5" fill="' + INK + '"/>' + path('M' + (x - 6) + ' ' + (y + r * 0.16) + ' H' + (x + 6), 'none', '#dc2626', 4) + box(x - 5, y - r * 0.02, 10, r * 0.8, SKIN, EDGE, 5); }

  var FIG = {};
  FIG.back = fig(196, box(196, 20, 196, 160, '#e2e8f0', '#64748b', 4) + path('M226 180 V70 H372 V180 Z', '#475569', '#1e293b', 3) + car(286, 150, 1.25, '#cbd5e1') + arr(196, 100, 150, 100) + dot(222, 142, 6, '#fff', '#a16207') + ground(180) + pair(48, 178, 0.95),
    'Con nắm tay người lớn đi trên vỉa hè. Phía trước, một chiếc ô tô đang lùi ra khỏi cửa nhà xe.', 'You hold an adult’s hand on the pavement. In front, a car is backing out of a garage.');
  FIG.helmets = fig(196, '<g data-mu="A,rong">' + kid(110, 122, 1.4, '#fbbf24', null, null, null, helmet('#fde047', '#a16207', true)) + '</g><g data-mu="B,vua">' + kid(290, 122, 1.4, '#fbbf24', null, null, null, helmet('#60a5fa', '#1e3a8a', false)) + '</g>' + tx(44, 100, 'A', 38) + tx(224, 100, 'B', 38),
    'Bi thử hai cái mũ. Mũ A sụp xuống che mắt. Mũ B ôm vừa đầu, hai mắt nhìn rõ.', 'Bi tries on two helmets. Helmet A slips down over the eyes. Helmet B fits the head and the eyes can see.');
  FIG.gap = fig(196, truck(62, 157, 1.2, '#fdba74', '#9a3412') + truck(250, 157, 1.2, '#86efac', '#166534') + '<g data-cho="A,152">' + box(130, 118, 56, 56, '#fff', '#475569', 10, ' stroke-dasharray="7 6"') + tx(158, 158, 'A', 36) + '</g><g data-cho="B,340">' + box(328, 118, 56, 56, '#fff', '#475569', 10, ' stroke-dasharray="7 6"') + tx(356, 158, 'B', 36) + '</g>' + ground(182),
    'Hai xe tải đỗ bên đường. Chỗ A ở khe giữa hai xe. Chỗ B ở ngoài, không có xe nào che.', 'Two lorries are parked by the road. Space A is in the gap between them. Space B is outside, with nothing in the way.');
  FIG.green = fig(210, lamp(40, 52) + pair(96, 178, 0.85) + [0, 1, 2, 3].map(function (i) { return box(170 + i * 22, 184, 13, 16, '#fff', '#475569', 1); }).join('') + bike(326, 146, 1.05).replace('scale(1.05)', 'scale(-1.05 1.05)') + path('M376 118 H392 M380 138 H394 M376 160 H392', 'none', '#0369a1', 4) + ground(182),
    'Đèn hình người màu xanh. Con nắm tay người lớn đứng trước vạch kẻ. Một chiếc xe máy vẫn đang chạy tới.', 'The walking light is green. You hold an adult’s hand at the crossing. A motorbike is still coming.');

  FIG.crumbs = fig(196, table(70, 66, 260, 112) + crumbs([[110, 60], [136, 58], [170, 61], [206, 58], [240, 60], [276, 59], [306, 60]]) + crumbs([[150, 172], [190, 175], [232, 172], [262, 175]]) + crumbs([[340, 98], [346, 128]]) + ground(182),
    'Trên mặt bàn có nhiều vụn bánh. Dưới sàn cũng có vụn bánh. Vài vụn đang rơi từ bàn xuống.', 'There are many crumbs on the table and some on the floor. A few are falling off the table.');
  FIG.stack = fig(210, kid(104, 130, 1.45, '#86efac') + table(200, 150, 150, 46) + towels(276, 150, 9, 96) + ground(198),
    'Bên cạnh con là chồng khăn đã gấp, để trên ghế. Chồng khăn cao ngang đầu con.', 'Beside you is a pile of folded towels on a bench. The pile is as high as your head.');
  FIG.kettles = fig(196, table(40, 146, 320, 40) + kettle(116, 104, 1, '#7dd3fc', '#0369a1', true) + kettle(276, 104, 1, '#fdba74', '#9a3412', false),
    'Trên bàn có hai cái bình giống nhau. Vòi bình xanh có hơi bay lên. Vòi bình cam không có hơi.', 'Two jugs of the same shape are on a table. Steam rises from the blue one. There is no steam from the orange one.');
  FIG.scissors = fig(170, scissors(120, 96, 1.2, true) + scissors(280, 96, 1.2, false),
    'Hai cái kéo. Kéo xanh lá có đầu tròn. Kéo tím có đầu dài và nhọn.', 'Two pairs of scissors. The green pair has round tips. The purple pair has long pointed tips.');

  FIG.wash = fig(150, [8, 142, 276].map(function (x) { return box(x, 14, 116, 120, '#fff', INK, 10); }).join('') + tap(56, 48, 0.8) + hand(66, 108, 0.42, true) + tx(200, 94, '?', 60) + tap(320, 40, 0.7) + hand(336, 106, 0.42, true, [[-20, 0], [6, 10], [20, -8]].map(function (p) { return dot(p[0], p[1], 11, '#fff', '#38bdf8'); }).join('')),
    'Ba ô theo thứ tự. Ô một: tay dưới vòi nước. Ô hai: dấu hỏi. Ô ba: tay đầy bọt dưới vòi nước.', 'Three boxes in order. Box one: a hand under the tap. Box two: a question mark. Box three: a soapy hand under the tap.');
  FIG.brushes = fig(196, brush(112, 72, 1.2, '#fde047', '#a16207') + cup(112, 104, 1.2) + sw(112, 148, 'Anh', 'Ti', 28) + pack(284, 90, 1.3) + ground(182),
    'Trong cốc có bàn chải của anh Tí. Bên cạnh có một bàn chải còn nguyên trong gói.', 'In the cup is the toothbrush of Ti, a cousin. Beside it is a toothbrush still sealed in its pack.');
  FIG.morning = fig(150, [8, 142, 276].map(function (x, i) { return box(x, 14, 116, 120, i % 2 ? '#fef9c3' : '#e0f2fe', INK, 10) + sitter(x + 34, 78, 0.95, '#fbbf24'); }).join('') + tv(90, 74, 0.5) + ln(90, 92, 90, 124, INK, 4) + box(206, 82, 42, 7, '#d6a36a', '#92400e', 1) + ln(240, 89, 240, 126, '#92400e', 5) + box(214, 60, 22, 21, '#fff', INK, 2) + path('M219 74 l6 -8 l6 8', 'none', '#dc2626', 3) + box(338, 80, 34, 24, '#f87171', INK, 2) + ln(355, 80, 355, 104, INK, 2.5),
    'Buổi sáng của Bi có ba ô: ngồi xem ti vi, ngồi vẽ, ngồi đọc sách.', 'Bi’s morning in three boxes: sitting and watching TV, sitting and drawing, sitting and reading.');
  FIG.tray = fig(176, box(60, 20, 280, 136, '#f1f5f9', '#64748b', 16) + ln(200, 26, 200, 150, '#94a3b8', 3) + rice(130, 84, 1.9) + fishDish(272, 88, 1.8),
    'Khay của Bi có hai ngăn: một bát cơm và một con cá.', 'Bi’s tray has two parts: a bowl of rice and a fish.');

  FIG.map = fig(210, path('M10 176 H390', 'none', '#cbd5e1', 26) + '<g data-noi="buudien">' + post(74, 116, 1) + '</g><g data-noi="congvien">' + tree(180, 116, 0.95) + tree(218, 116, 0.95) + '</g><g data-noi="cho">' + market(322, 116, 1) + '</g>' + box(148, 8, 104, 46, '#fff', INK, 12) + letterEnv(176, 31, 0.8) + greens(224, 31, 0.8),
    'Trên phố có bưu điện, công viên và chợ. Phía trên là hai việc của bà: gửi thư, mua rau.', 'On the street are a post office, a park and a market. Above are Grandma’s two jobs: post a letter, buy greens.');
  FIG.lamp = fig(214, lightPole(196, 110, 1.05) + path('M118 200 L172 62 M146 200 L188 74 M128 178 H152 M138 150 H164 M148 122 H174 M160 94 H182', 'none', '#a16207', 6) + kid(150, 84, 0.95, '#fb923c', null, 'M12 0 L46 -26', 'M-5 26 V44 M7 26 V40', path('M-16 -30 Q0 -52 16 -30 Z', '#facc15', '#a16207', 2.5) + ln(-19, -30, 19, -30, '#a16207', 4)) + box(300, 142, 56, 56, '#fef3c7', '#92400e', 2) + path('M290 144 L328 112 L366 144 Z', '#f87171', '#991b1b', 3) + box(318, 164, 20, 34, '#b45309', '#78350f', 1) + ground(200),
    'Một người đội mũ vàng đứng trên thang, đang sửa cái đèn bên đường.', 'A worker in a yellow helmet stands on a ladder, mending a street light.');
  FIG.bus = fig(210, box(150, 34, 236, 134, '#fde047', '#a16207', 12) + [226, 278, 330].map(function (x) { return box(x, 50, 42, 40, '#bae6fd', '#0369a1', 5); }).join('') + box(164, 48, 50, 116, '#475569', INK, 3) + dot(236, 170, 19, '#334155') + dot(348, 170, 19, '#334155') + kid(190, 100, 1, '#f9a8d4', null, null, 'M-7 26 V48 M7 26 V48') + kid(142, 130, 1.1, '#c4b5fd', null, null, 'M-6 26 L-14 50 M6 26 L10 50') + arr(178, 186, 130, 186) + kid(54, 122, 1.3, '#fbbf24') + ground(194),
    'Xe buýt mở cửa. Một người vừa bước xuống, một người nữa đang ở cửa để xuống. Con đứng chờ bên ngoài.', 'The bus door is open. One person has just stepped off and another is in the doorway, getting off. You wait outside.');
  FIG.reading = fig(204, sleeping(200, 56, 42) + '<g data-ban="doc">' + [[88, '#86efac'], [312, '#c4b5fd']].map(function (p) { return kid(p[0], 126, 1.15, p[1], 'M-13 0 L-8 16', 'M13 0 L8 16', 'M-7 26 V40 M7 26 V40') + box(p[0] - 22, 138, 44, 26, '#f87171', INK, 2) + ln(p[0], 138, p[0], 164, INK, 2.5); }).join('') + '</g>' + table(24, 164, 352, 34),
    'Phòng đọc sách của khu phố. Trên tường có biển hình ngón tay đặt trước miệng. Hai người đang đọc sách.', 'The reading room in your area. A sign on the wall shows a finger in front of a mouth. Two people are reading.');

  var RS = 's1-road-safety', FH = 's1-family-home', HB = 's1-healthy-body', CM = 's1-community';
  var ALL = [
    q('s1-rs-walk-tt3', 'real-world', RS, 0, 'Ô tô đang lùi ra. Con và người lớn làm gì?', 'A car is backing out. What do you and the adult do?', [
      o('Dừng chờ xe ra', 'Stop and wait', 'Đúng rồi! Chờ xe đi hẳn rồi mới bước tiếp.', 'Right! Wait until the car has gone, then walk on.', pic(pair(56, 108, 0.75) , 'Hai người đứng yên.', 'Two people standing still.')),
      o('Đi vòng sau xe', 'Walk behind it', 'Con còn thấp. Người lái xe ngồi phía trước có thấy con không?', 'You are small. Can the driver at the front see you?', pic(car(98, 62, 0.95, '#cbd5e1') + arr(34, 104, 128, 104), 'Đường đi vòng phía sau xe.', 'The way round behind the car.')) // lỗi: tưởng đi vòng phía sau xe là tránh được xe
    ], 'Người lái khó thấy phía sau xe. Đứng xa và chờ là an toàn.', 'Drivers can hardly see behind the car. Stand back and wait.', FIG.back),
    q('s1-rs-walk-tt4', 'real-world', RS, 1, 'Bi thử mũ để đi xe máy. Nên lấy mũ nào?', 'Bi tries on helmets for the motorbike. Which one is better?', [
      o('Mũ B', 'Helmet B', 'Đúng rồi! Mũ ôm vừa đầu nên không bị lệch.', 'Right! It fits the head, so it does not slip.', letter('B')),
      o('Mũ A', 'Helmet A', 'Con nhìn mắt Bi dưới cái mũ ấy. Bi có thấy đường không?', 'Look at Bi’s eyes under that helmet. Can Bi see the road?', letter('A')) // lỗi: chọn mũ rộng để sau này lớn vẫn đội được
    ], 'Mũ rộng dễ tuột và che mắt. Đội vừa rồi nhớ cài quai.', 'A big helmet slips and covers the eyes. Pick one that fits, then do up the strap.', FIG.helmets),
    q('s1-rs-cross-tt3', 'explain', RS, 1, 'Con và người lớn chờ qua đường. Đứng đâu thì thấy rõ xe tới?', 'You and an adult wait to cross. Where can you see cars coming?', [
      o('Chỗ B', 'Space B', 'Đúng rồi! Ở đó con thấy xe, người lái cũng thấy con.', 'Right! There you can see cars, and drivers can see you.', letter('B')),
      o('Chỗ A', 'Space A', 'Đứng ở đó, hai bên con là gì? Con có nhìn xuyên qua được không?', 'What is on each side of you there? Can you see through it?', letter('A')) // lỗi: tưởng đứng giữa hai xe đỗ là được che chắn
    ], 'Xe tải to che mất đường. Đứng chỗ thoáng mới nhìn được hai bên.', 'Big lorries hide the road. Stand where you can look both ways.', FIG.gap),
    q('s1-rs-cross-tt4', 'explain', RS, 0, 'Đèn người đi bộ đã xanh. Con và người lớn làm gì?', 'The walking light is green. What do you and the adult do?', [
      o('Chờ xe dừng đã', 'Wait for the bike', 'Đúng rồi! Đèn xanh vẫn phải nhìn xe hai bên.', 'Right! Even on green, look both ways for traffic.', pic(bike(80, 76, 0.85), 'Xe máy.', 'A motorbike.')),
      o('Đi ngay kẻo hết', 'Go at once', 'Con tìm trong tranh xem còn gì đang chạy tới.', 'Look for anything that is still moving towards you.', pic(box(50, 18, 60, 84, '#1e293b', INK, 9) + walker(80, 62, 1.2, '#4ade80'), 'Đèn hình người màu xanh.', 'The green walking light.')) // lỗi: đèn xanh là đi, không nhìn xe
    ], 'Có người không dừng đúng đèn. Xe dừng hẳn rồi mới qua.', 'Some drivers do not stop in time. Cross only when they have stopped.', FIG.green),

    q('s1-fh-care-tt3', 'what-if', FH, 1, 'Bàn và sàn đều có vụn bánh. Con làm việc nào trước?', 'There are crumbs on the table and the floor. What do you do first?', [
      o('Lau bàn', 'Wipe the table', 'Đúng rồi! Vụn rơi xuống thì quét một lần là hết.', 'Right! Crumbs fall down, then you sweep just once.', pic(cloth(80, 60, 1.5), 'Khăn lau bàn.', 'A cloth.')),
      o('Quét sàn', 'Sweep the floor', 'Quét xong, còn vụn bánh ở trên cao. Vụn ấy sẽ rơi xuống đâu?', 'After that, some crumbs are still up high. Where will they fall?', pic(broom(84, 62, 1), 'Cái chổi.', 'A broom.')) // lỗi: làm chỗ gần chân trước, không nghĩ vụn còn rơi
    ], 'Dọn từ trên cao xuống thấp thì không phải quét lại.', 'Clean from top to bottom, and you need not sweep again.', FIG.crumbs),
    q('s1-fh-care-tt4', 'real-world', FH, 0, 'Con cất chồng khăn này vào tủ. Con bê thế nào?', 'You put these towels away. How do you carry them?', [
      o('Chia làm hai lần', 'Make two trips', 'Đúng rồi! Bê ít thì con vẫn nhìn thấy đường đi.', 'Right! With fewer towels you can still see the way.', pic(towels(46, 84, 4, 54) + towels(114, 84, 4, 54), 'Hai chồng khăn thấp.', 'Two low piles of towels.')),
      o('Bê hết một lần', 'All in one go', 'Con thử giơ hai tay ôm chồng cao thế. Mắt con nhìn thấy gì?', 'Pretend to hug a pile that high. What can your eyes see?', pic(towels(80, 112, 8, 62), 'Một chồng khăn cao.', 'One tall pile of towels.')) // lỗi: khăn nhẹ nên bê hết cho nhanh
    ], 'Khăn nhẹ, nhưng chồng cao che mắt, con dễ vấp.', 'Towels are light, but a tall pile hides the way and you may trip.', FIG.stack),
    q('s1-fh-safety-tt3', 'explain', FH, 1, 'Con khát. Con rót nước ở bình nào?', 'You are thirsty. Which jug do you pour from?', [
      o('Bình cam', 'The orange jug', 'Đúng rồi! Không có hơi bay lên, nước đã nguội.', 'Right! There is no steam, so the water has cooled.', pic(kettle(78, 66, 0.85, '#fdba74', '#9a3412', false), 'Bình màu cam.', 'The orange jug.')),
      o('Bình xanh', 'The blue jug', 'Con nhìn đầu vòi của từng bình. Có gì đang bay lên không?', 'Look at the spout of each jug. Is anything rising from it?', pic(kettle(78, 66, 0.85, '#7dd3fc', '#0369a1', false), 'Bình màu xanh.', 'The blue jug.')) // lỗi: không để ý hơi nước ở vòi
    ], 'Có hơi bay lên là nước còn nóng, dễ bỏng. Con đừng chạm.', 'Steam means the water is still hot and can burn. Do not touch.', FIG.kettles),
    q('s1-fh-safety-tt4', 'real-world', FH, 0, 'Con ngồi cạnh người lớn, tập cắt giấy màu. Con dùng kéo nào?', 'You sit with an adult and cut coloured paper. Which scissors do you use?', [
      o('Kéo đầu tròn', 'The round-tip pair', 'Đúng rồi! Đầu tròn không đâm vào tay.', 'Right! Round tips do not poke your hand.', pic(scissors(80, 72, 0.9, true), 'Kéo đầu tròn.', 'Scissors with round tips.')),
      o('Kéo đầu nhọn', 'The sharp-tip pair', 'Lỡ tay trượt thì đầu kéo ấy chạm vào đâu?', 'If your hand slips, what could those tips touch?', pic(scissors(80, 76, 0.9, false), 'Kéo đầu nhọn.', 'Scissors with pointed tips.')) // lỗi: chọn kéo dài, nhọn vì nghĩ cắt nhanh hơn
    ], 'Kéo nhỏ đầu tròn vẫn cắt được giấy. Kéo nhọn để người lớn dùng.', 'Small round-tip scissors still cut paper. Leave pointed ones to adults.', FIG.scissors),

    q('s1-hb-hygiene-tt3', 'explain', HB, 0, 'Bi rửa tay theo ba bước. Bước ở giữa là gì?', 'Bi washes hands in three steps. What is the middle step?', [
      o('Xoa xà phòng', 'Rub with soap', 'Đúng rồi! Có xà phòng thì tay mới có bọt.', 'Right! Soap is what makes the foam.', pic(soap(80, 70, 1.6), 'Bánh xà phòng có bọt.', 'A bar of soap with foam.')),
      o('Lau khô tay', 'Dry the hands', 'Con nhìn bàn tay ở ô cuối. Bọt trắng ấy ở đâu ra?', 'Look at the hand in the last box. Where did the white foam come from?', pic(path('M46 18 H114 V100 H46 Z', '#fbcfe8', '#9d174d', 3) + path('M46 82 H114 M46 90 H114', 'none', '#9d174d', 2.5), 'Khăn lau tay.', 'A towel.')) // lỗi: thấy tay ướt là nghĩ tới lau khô
    ], 'Làm ướt, xoa xà phòng, rồi xả sạch bọt.', 'Wet your hands, rub with soap, then rinse off the foam.', FIG.wash),
    q('s1-hb-hygiene-tt4', 'real-world', HB, 1, 'Na ngủ nhà bác nhưng quên bàn chải. Na dùng cái nào?', 'Na stays at an aunt’s home and forgot a toothbrush. Which one can Na use?', [
      o('Bàn chải mới', 'The new one', 'Đúng rồi! Mỗi người một bàn chải riêng.', 'Right! Everyone needs their own toothbrush.', pic(pack(80, 56, 0.95), 'Bàn chải trong gói.', 'A toothbrush in its pack.')),
      o('Bàn chải của anh', 'The cousin’s', 'Bàn chải ấy ngày nào cũng ở trong miệng ai?', 'Whose mouth is that toothbrush in every day?', pic(brush(80, 46, 0.95, '#fde047', '#a16207') + cup(80, 68, 0.75), 'Bàn chải trong cốc.', 'A toothbrush in a cup.')) // lỗi: người nhà nên dùng chung được
    ], 'Người nhà cũng không dùng chung bàn chải. Con hỏi xin cái mới.', 'Even in a family, do not share toothbrushes. Ask for a new one.', FIG.brushes),
    q('s1-hb-habits-tt3', 'real-world', HB, 0, 'Buổi sáng Bi làm ba việc này. Chiều nay Bi nên làm gì?', 'Bi did these three things this morning. What is good for the afternoon?', [
      o('Ra sân chơi bóng', 'Play ball outside', 'Đúng rồi! Cả sáng Bi ngồi, chiều nên vận động.', 'Right! Bi sat all morning, so it is time to move.', pic(kid(62, 60, 1, '#fbbf24', 'M-13 0 L-26 -10', 'M13 0 L26 -8', 'M-6 26 L-16 46 M6 26 L24 38') + dot(122, 92, 13, '#fb923c', '#9a3412'), 'Bạn nhỏ đá bóng.', 'A child kicking a ball.')),
      o('Ngồi ghép hình', 'Do a jigsaw', 'Trong cả ba ô, Bi đứng hay ngồi?', 'In all three boxes, is Bi standing or sitting?', pic(box(40, 26, 80, 68, '#fde68a', '#a16207', 4) + path('M80 26 V50 q12 0 12 8 q0 8 -12 8 V94 M40 60 H64 q0 -10 8 -10 M92 58 H120', 'none', '#a16207', 3), 'Bộ ghép hình.', 'A jigsaw.')) // lỗi: chọn trò cũng hay mà không thấy cả buổi đều ngồi
    ], 'Ghép hình cũng hay, nhưng cơ thể cần vận động mỗi ngày.', 'A jigsaw is fun too, but your body needs to move every day.', FIG.morning),
    q('s1-hb-habits-tt4', 'real-world', HB, 1, 'Bi muốn bữa này có nhiều loại thức ăn hơn. Bi lấy thêm gì?', 'Bi wants more kinds of food on the tray. What should Bi add?', [
      o('Rau và dưa hấu', 'Greens and melon', 'Đúng rồi! Bây giờ khay có bốn loại.', 'Right! Now there are four kinds.', pic(greens(46, 62, 1.3) + melon(112, 62, 1.2), 'Rau và dưa hấu.', 'Greens and watermelon.')),
      o('Cơm và cá nữa', 'More rice and fish', 'Khay đầy hơn. Nhưng con đếm xem có thêm loại mới nào không?', 'The tray is fuller. Count again: is there any new kind?', pic(rice(42, 56, 1.3) + fishDish(116, 62, 1), 'Cơm và cá.', 'Rice and fish.')) // lỗi: nhầm nhiều thức ăn với nhiều loại
    ], 'Nhiều loại khác với nhiều thức ăn. Rau và quả là hai loại mới.', 'More kinds is not the same as more food. Greens and fruit are new.', FIG.tray),

    q('s1-cm-places-jobs-tt3', 'compute', CM, 1, 'Bà muốn gửi thư và mua rau. Bà cần đến mấy nơi?', 'Grandma wants to post a letter and buy greens. How many places does she need?', [
      o('2 nơi', '2 places', 'Đúng rồi! Gửi thư ở bưu điện, mua rau ở chợ.', 'Right! The post office for the letter, the market for greens.', pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, '2', 50), 'Số 2.', 'The number 2.')),
      o('3 nơi', '3 places', 'Con chỉ vào từng nơi. Bà có việc gì ở đó không?', 'Point to each place. Does Grandma have a job to do there?', pic(box(30, 24, 100, 72, '#fff', INK, 8) + tx(80, 78, '3', 50), 'Số 3.', 'The number 3.')) // lỗi: đếm mọi nơi thấy trong tranh
    ], 'Mỗi nơi có việc riêng. Hôm nay bà không cần tới công viên.', 'Each place has its own job. Today Grandma does not need the park.', FIG.map),
    q('s1-cm-places-jobs-tt4', 'explain', CM, 0, 'Nhờ việc của người này, buổi tối khu phố thế nào?', 'Thanks to this worker, how are the streets at night?', [
      o('Đường sáng hơn', 'Brighter streets', 'Đúng rồi! Đèn sáng thì ai cũng dễ đi.', 'Right! With the light on, everyone can see the way.', pic(path('M80 50 L40 112 H120 Z', '#fef9c3', '#fde047', 2) + path('M56 30 H104 L94 50 H66 Z', '#fde047', '#a16207', 3), 'Ngọn đèn đang sáng.', 'A light shining.')),
      o('Đường sạch hơn', 'Cleaner streets', 'Người này đang chạm tay vào vật gì?', 'What is this worker’s hand touching?', pic(broom(84, 62, 1), 'Cái chổi.', 'A broom.')) // lỗi: thấy người làm việc ngoài đường là nghĩ quét đường
    ], 'Người sửa đèn giúp đường sáng. Việc nào cũng giúp mọi người.', 'Mending lights keeps the street bright. Every job helps people.', FIG.lamp),
    q('s1-cm-care-customs-tt3', 'real-world', CM, 1, 'Xe buýt vừa mở cửa. Con và người lớn làm gì trước?', 'The bus door has just opened. What do you and the adult do first?', [
      o('Để người ta xuống', 'Let people off', 'Đúng rồi! Cửa trống thì mình lên dễ hơn.', 'Right! When the doorway is clear, it is easier to get on.', pic(box(16, 14, 62, 94, '#e2e8f0', INK, 4) + kid(48, 60, 0.95, '#f9a8d4') + arr(88, 62, 142, 62), 'Người từ cửa xe đi ra.', 'A person coming out of the door.')),
      o('Lên ngay kẻo muộn', 'Get on quickly', 'Cửa chỉ rộng thế. Ai đang đứng ở đó?', 'The doorway is narrow. Who is standing in it?', pic(box(82, 14, 62, 94, '#e2e8f0', INK, 4) + kid(36, 60, 0.95, '#fbbf24') + arr(62, 62, 116, 62), 'Bạn nhỏ đi vào cửa xe.', 'A child going in through the door.')) // lỗi: cửa mở là lên ngay
    ], 'Cửa hẹp, hai bên cùng đi sẽ va nhau. Người xuống đi trước.', 'The doorway is narrow and people would bump. Let others off first.', FIG.bus),
    q('s1-cm-care-customs-tt4', 'real-world', CM, 0, 'Ở phòng này, con thấy bạn ngồi đằng xa. Con làm gì?', 'In this room you see a friend far away. What do you do?', [
      o('Vẫy tay chào bạn', 'Wave hello', 'Đúng rồi! Bạn vẫn thấy con mà phòng vẫn yên.', 'Right! Your friend sees you, and the room stays quiet.', pic(kid(80, 64, 1.1, '#fbbf24', null, 'M13 -2 L30 -28'), 'Bạn nhỏ giơ tay vẫy.', 'A child waving.')),
      o('Gọi to tên bạn', 'Call out loudly', 'Con làm theo hình trên tường xem. Miệng con thế nào?', 'Copy the picture on the wall. What is your mouth doing?', pic(kid(62, 64, 1.1, '#fbbf24', null, null, null, dot(0, -14, 5, '#7f1d1d', '#450a0a')) + path('M96 26 Q108 40 96 54 M108 18 Q126 40 108 62', 'none', '#0369a1', 5), 'Bạn nhỏ gọi to.', 'A child calling out.')) // lỗi: chào bạn là tốt nên quên nơi cần yên lặng
    ], 'Chào bạn là tốt. Chỗ mọi người đọc sách thì chào thật khẽ.', 'It is good to greet a friend. Where people read, do it quietly.', FIG.reading)
  ];

  KL.tnxh1BaiMoi7Drills = [
    { id: 'tnxh1-bm-di-bo-an-toan-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: đi đường an toàn (thêm)', en: 'Nature and Society 1 · Practise: road safety (more)' }, goal: GOAL,
      levels: [lv('s1-rs-walk', 'Đi đúng chỗ, đội mũ', 'Where to walk, helmets'), lv('s1-rs-cross', 'Qua đường', 'Crossing the road')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-gia-dinh-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: gia đình và ngôi nhà (thêm)', en: 'Nature and Society 1 · Practise: family and home (more)' }, goal: GOAL,
      levels: [lv('s1-fh-care', 'Giúp việc nhà, giữ nhà gọn', 'Helping and tidying'), lv('s1-fh-safety', 'An toàn trong nhà', 'Safe at home')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-co-the-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: chăm sóc cơ thể (thêm)', en: 'Nature and Society 1 · Practise: caring for your body (more)' }, goal: GOAL,
      levels: [lv('s1-hb-hygiene', 'Rửa tay, đánh răng', 'Washing hands, brushing teeth'), lv('s1-hb-habits', 'Ăn, chơi và ngủ', 'Eating, playing and sleeping')], questions: ALL.slice(8, 12) },
    { id: 'tnxh1-bm-noi-em-song-2', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: nơi em sống (thêm)', en: 'Nature and Society 1 · Practise: where I live (more)' }, goal: GOAL,
      levels: [lv('s1-cm-places-jobs', 'Các nơi và công việc', 'Places and jobs'), lv('s1-cm-care-customs', 'Cư xử nơi chung', 'Behaving in shared places')], questions: ALL.slice(12) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi7Drills };
})(typeof window !== 'undefined' ? window : globalThis);
