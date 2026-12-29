/* Tự nhiên và Xã hội 1, luyện thêm cho sáu bài (đi đường; gia đình; cơ thể khoẻ; nơi em sống; bộ phận cơ thể; giác quan): 12 kĩ năng, mỗi kĩ năng thêm 2 câu (-tt5, -tt6), 24 câu, 6 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-*.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-13.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, arr = V.arr, tx = V.tx, sw = V.sw, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var moon = V.moon, star = V.star, eye = V.eye;
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += ln(x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 14) * Math.cos(a), y + (r + 14) * Math.sin(a), '#f59e0b', 5); } return '<g data-part="sun">' + s + dot(x, y, r, '#fde047', '#ca8a04') + '</g>'; }
  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function car(x, y, s, c) { return g(x, y, s, path('M-52 14 V-6 H-32 L-18 -28 H18 L32 -6 H52 V14 Z', c, INK, 3) + path('M-24 -7 L-14 -22 H14 L24 -7 Z', '#e0f2fe', INK, 2) + dot(-28, 16, 11, '#334155') + dot(28, 16, 11, '#334155'), 'car'); }
  function walker(x, y, s, c) { return g(x, y, s, dot(0, -20, 6, c, c) + path('M0 -10 V8 M0 8 L-9 24 M0 8 L9 24 M0 -6 L-10 4 M0 -6 L10 4', 'none', c, 5)); }
  function letter(c) { return pic(box(20, 26, 120, 72, '#dcfce7', '#15803d', 14) + tx(80, 78, c, 46), 'Chữ ' + c + '.', 'The letter ' + c + '.'); }
  function ground(y) { return ln(8, y, 392, y, '#64748b', 5); }
  function broom(x, y, s) { return g(x, y, s, path('M14 -50 L-4 14', 'none', '#92400e', 6) + path('M-14 10 L6 16 L2 46 L-34 36 Z', '#fde68a', '#a16207', 3) + path('M-12 16 L-24 38 M-4 18 L-10 42', 'none', '#a16207', 2.5)); }
  function towels(x, y, n, w) { var C = ['#7dd3fc', '#f9a8d4', '#fde047', '#86efac'], s = '', i; for (i = 0; i < n; i++) s += '<rect class="obj-khan" x="' + (x - w / 2) + '" y="' + (y - 13 * (i + 1)) + '" width="' + w + '" height="13" rx="5" fill="' + C[i % 4] + '" stroke="#334155" stroke-width="2"/>'; return s; }
  function tv(x, y, s) { return g(x, y, s, box(-44, -32, 88, 58, '#1e293b', INK, 5) + box(-37, -25, 74, 44, '#7dd3fc', INK, 2) + path('M-10 -15 L16 -3 L-10 9 Z', '#fff', '#0369a1') + path('M-18 34 H18 M0 26 V34', 'none', INK, 6)); }
  function tap(x, y, s) { return g(x, y, s, path('M-30 0 H6 Q18 0 18 14', 'none', '#475569', 13) + path('M-30 0 H6 Q18 0 18 14', 'none', '#cbd5e1', 8) + path('M-8 -6 V-16 M-18 -17 H2', 'none', '#475569', 6) + path('M14 24 V46 M22 24 V46', 'none', '#38bdf8', 4)); }
  function sitter(x, y, s, c) { return g(x, y, s, box(-16, 26, 34, 7, '#a16207', '#78350f', 2) + path('M-11 33 V52 M14 33 V52', 'none', '#78350f', 5) + path('M0 22 H26 V48', 'none', '#1e3a8a', 9) + box(-14, -8, 28, 34, c, '#334155', 9) + arm('M6 2 L26 8') + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="8" cy="-22" r="2" fill="' + INK + '"/>', 'ngoi'); }
  function cloud(x, y, s, c) { return g(x, y, s, path('M-34 14 Q-48 12 -44 -2 Q-38 -14 -26 -10 Q-18 -28 2 -22 Q18 -28 26 -10 Q44 -12 44 4 Q42 14 30 14 Z', c || '#94a3b8', '#475569'), 'cloud'); }
  function drops(L) { return '<g data-part="rain">' + L.map(function (p) { return ln(p[0], p[1], p[0] - 5, p[1] + 14, '#0284c7', 4); }).join('') + '</g>'; }
  function bag(x, y, s) { return g(x, y, s, path('M-14 -30 Q0 -48 14 -30', 'none', '#1e3a8a', 5) + box(-30, -30, 60, 68, '#60a5fa', '#1e3a8a', 12) + box(-20, 2, 40, 26, '#bfdbfe', '#1e3a8a', 6) + ln(-24, -10, 24, -10, '#1e3a8a', 3)); }
  function book(x, y, s) { return g(x, y, s, box(-20, -26, 40, 52, '#f87171', '#7f1d1d', 3) + ln(-12, -26, -12, 26, '#7f1d1d', 3) + dot(5, -4, 9, '#fde047', '#a16207')); }
  function pot(x, y, s, ok, soil) {
    var c = ok ? '#4ade80' : '#fde68a', e = ok ? '#15803d' : '#a16207';
    return g(x, y, s, path(ok ? 'M0 0 V-52' : 'M0 0 Q0 -30 14 -40', 'none', e, 5) + (ok ? path('M0 -20 Q-26 -40 -32 -18 Q-16 -8 0 -20 Z M0 -28 Q26 -48 32 -26 Q16 -16 0 -28 Z M0 -50 Q-22 -74 0 -84 Q22 -74 0 -50 Z', c, e, 2.5) : path('M4 -24 Q-22 -26 -26 -2 Q-8 -4 4 -24 Z M14 -40 Q34 -36 34 -10 Q18 -16 14 -40 Z', c, e, 2.5)) + path('M-28 0 H28 L20 38 H-20 Z', '#d97706', '#78350f', 3) + box(-32, -6, 64, 11, soil || '#78350f', '#451a03', 3));
  }
  function at(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function clock(cx, cy, r, h, size) {
    var s = dot(cx, cy, r, '#fff', '#334155'), n, p, t, rn = r - size * 0.78, inner = rn - size * 0.65;
    for (n = 1; n <= 12; n++) { p = at(cx, cy, r - 3, n * 30); t = at(cx, cy, r - 8, n * 30); s += ln(p[0], p[1], t[0], t[1], '#1e293b', 2.5); p = at(cx, cy, rn, n * 30); s += tx(p[0], p[1] + size * 0.35, n, size); }
    p = at(cx, cy, inner - 5, 0); t = at(cx, cy, inner * 0.6, h * 30);
    return '<g data-gio="' + h + '">' + s + ln(cx, cy, p[0], p[1], '#2563eb', 5) + ln(cx, cy, t[0], t[1], '#dc2626', 9) + dot(cx, cy, 5, INK) + '</g>';
  }
  /** Xe máy và ô tô nhìn từ trên xuống. */
  function carTop(x, y) { return g(x, y, 1, box(-34, -62, 68, 124, '#60a5fa', '#1e3a8a', 18) + box(-26, -34, 52, 24, '#e0f2fe', '#1e3a8a', 6) + box(-26, 30, 52, 16, '#e0f2fe', '#1e3a8a', 6) + path('M-34 -8 L-62 6 M34 -8 L62 6', 'none', '#1e3a8a', 8)); }
  function bikeTop(x, y) { return '<g data-part="xemay">' + g(x, y, 1, box(-6, -34, 12, 68, '#ef4444', '#7f1d1d', 5) + ln(-16, -22, 16, -22, INK, 5) + dot(0, 2, 11, '#facc15', '#a16207')) + '</g>'; }
  function coat(x, y, s, c, e, strip) { return g(x, y, s, path('M-14 -30 L-42 -8 L-38 30 L-24 30 L-21 6 V40 H21 V6 L24 30 L38 30 L42 -8 L14 -30 Q0 -20 -14 -30 Z', c, e, 3) + ln(0, -22, 0, 40, e, 3) + (strip ? box(-21, 14, 42, 9, '#f8fafc', '#94a3b8', 0) + path('M-39 12 L-25 12 M39 12 L25 12', 'none', '#f8fafc', 7) : '')); }
  function bridge(x, y) { return g(x, y, 1, path('M-130 60 L-84 -8 H84 L130 60', 'none', '#15803d', 13) + path('M-130 34 L-84 -34 H84 L130 34', 'none', '#15803d', 4) + [-84, -42, 0, 42, 84].map(function (i) { return ln(i, -34, i, -8, '#15803d', 4); }).join('') + ln(-84, 0, -84, 60, '#166534', 7) + ln(84, 0, 84, 60, '#166534', 7)); }
  function carFront(x, y, s, c) { return g(x, y, s, box(-27, 8, 12, 18, '#334155', INK, 3) + box(15, 8, 12, 18, '#334155', INK, 3) + path('M-24 -6 L-17 -28 H17 L24 -6 Z', '#e0f2fe', INK, 3) + box(-30, -8, 60, 26, c, INK, 6) + dot(-20, 4, 5, '#fef9c3', INK) + dot(20, 4, 5, '#fef9c3', INK)); }
  function tick(x, y) { return path('M' + (x - 11) + ' ' + y + ' l8 10 l15 -21', 'none', '#15803d', 6); }
  function wcan(x, y, s) { return g(x, y, s, path('M20 -6 L48 -26 L54 -18 L20 12', '#7dd3fc', '#0369a1', 3) + path('M-20 -10 Q-46 -10 -42 14 Q-38 24 -20 20', 'none', '#0369a1', 6) + box(-22, -20, 44, 46, '#7dd3fc', '#0369a1', 5)); }
  function sock(x, y, s, c) { return g(x, y, s, path('M-10 -28 H10 V4 L28 16 Q34 30 18 30 H-2 Q-10 28 -10 16 Z', c || '#f9a8d4', '#9d174d', 3) + ln(-10, -18, 10, -18, '#9d174d', 4)); }
  function spoon(x, y, s) { return g(x, y, s, ln(0, 0, 0, 34, '#64748b', 6) + '<ellipse cx="0" cy="-12" rx="10" ry="15" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>'); }
  function drawer(x, y, inner) { return box(x, y, 172, 76, '#fef3c7', '#92400e', 4) + inner + box(x - 6, y + 62, 184, 26, '#d6a36a', '#92400e', 4) + dot(x + 86, y + 75, 6, '#92400e'); }
  function chair(x, y, s) { return g(x, y, s, box(-22, 0, 44, 8, '#d97706', '#78350f', 2) + ln(-18, 8, -18, 44, '#78350f', 6) + ln(18, 8, 18, 44, '#78350f', 6) + box(-24, -46, 8, 50, '#d97706', '#78350f', 2)); }
  function windowOpen(x, y) { return box(x, y, 120, 96, '#bae6fd', '#0369a1', 2) + path('M' + x + ' ' + y + ' l-34 -14 v124 l34 -14 Z M' + (x + 120) + ' ' + y + ' l34 -14 v124 l-34 -14 Z', '#e0f2fe', '#0369a1', 4) + '<g data-part="ngoncay">' + dot(x + 30, y + 78, 15, '#4ade80', '#15803d') + dot(x + 58, y + 82, 12, '#4ade80', '#15803d') + dot(x + 88, y + 78, 15, '#4ade80', '#15803d') + '</g>'; }
  function fan(x, y, s) { return g(x, y, s, ln(0, 34, 0, 96, '#475569', 8) + box(-30, 94, 60, 12, '#64748b', '#334155', 5) + dot(0, 0, 38, '#f8fafc', '#475569') + [0, 120, 240].map(function (a) { return '<g transform="rotate(' + a + ')"><ellipse cx="0" cy="-18" rx="10" ry="16" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/></g>'; }).join('') + dot(0, 0, 7, '#0369a1')); }
  function wire(x, y, s) { return g(x, y, s, path('M-58 0 H-16 M16 0 H58', 'none', '#1e293b', 12) + path('M-16 -3 L16 -5 M-16 0 L16 0 M-16 4 L16 5', 'none', '#d97706', 2.5) + path('M-20 -9 l8 6 M20 -9 l-8 6', 'none', '#1e293b', 4)); }
  function adult(x, y, s) { return kid(x, y, s, '#a5b4fc', null, null, 'M-7 26 V56 M7 26 V56'); }
  function calling() { return pic(kid(42, 72, 1, '#fbbf24', null, 'M13 -2 L26 -8') + adult(112, 58, 1.1) + path('M62 34 q8 8 0 16 M70 28 q14 14 0 28', 'none', '#0369a1', 3), 'Con gọi người lớn.', 'You call an adult.'); }
  /** Bàn tay nhìn từ mu bàn tay; móng dài có vệt đen ở đầu. */
  function nails(x, y, s, dai) { return g(x, y, s, [[-34, -40, 60], [-12, -56, 74], [10, -52, 70], [32, -34, 54]].map(function (p) { return box(p[0] - 9, p[1], 18, p[2], SKIN, EDGE, 9) + (dai ? box(p[0] - 6, p[1] - 12, 12, 20, '#fff7ed', EDGE, 5) + box(p[0] - 6, p[1] - 13, 12, 7, '#44403c', '#44403c', 3) : box(p[0] - 6, p[1] + 3, 12, 11, '#fff7ed', EDGE, 5)); }).join('') + path('M42 34 Q62 18 66 4 Q76 -4 80 8 Q78 36 48 62 Z', SKIN, EDGE) + box(-43, 10, 86, 64, SKIN, EDGE, 20) + box(-41, 12, 82, 22, SKIN, SKIN, 8)); }
  function clippers(x, y, s) { return g(x, y, s, path('M-44 6 L34 -8 L44 2 L34 12 Z', '#cbd5e1', '#475569', 3) + path('M-40 -10 L26 -18', 'none', '#475569', 7) + dot(24, -10, 4, '#475569')); }
  function coughElbow(x, y, s) { return kid(x, y, s, '#4ade80', null, 'M13 -2 L24 -12', null, path('M14 0 L27 -7 L-6 -9', 'none', '#15803d', 15) + path('M14 0 L27 -7 L-6 -9', 'none', '#4ade80', 11) + arm('M-10 -10 L-24 -13')); }
  function coughHand(x, y, s) { return kid(x, y, s, '#4ade80', null, 'M13 -2 L24 4 L8 -12', null, dot(2, -14, 9, SKIN, EDGE)); }
  function dance(x, y, s) { return kid(x, y, s, '#f9a8d4', 'M-13 -2 L-28 -24', 'M13 -2 L30 -18', 'M-7 26 L-20 46 M7 26 L22 42'); }
  function note(x, y, s) { return g(x, y, s, ln(0, 0, 0, -30, INK, 4) + path('M0 -30 Q14 -26 14 -14', 'none', INK, 4) + '<ellipse cx="-6" cy="1" rx="8" ry="6" fill="' + INK + '"/>'); }
  function blocks(x, y, s) { return g(x, y, s, box(-40, 0, 36, 30, '#f87171', '#7f1d1d', 2) + box(0, 0, 36, 30, '#60a5fa', '#1e3a8a', 2) + box(-20, -32, 36, 30, '#fde047', '#a16207', 2)); }
  function fireman(x, y, s, hose) { return kid(x, y, s, '#dc2626', hose ? 'M-13 -2 L4 14' : null, hose ? 'M13 -2 L26 8' : null, 'M-7 26 V52 M7 26 V52', path('M-14 8 H14', 'none', '#fde047', 6) + path('M-24 -28 H24 M-17 -30 Q-18 -50 0 -50 Q18 -50 17 -30 Z', '#facc15', '#a16207', 4)); }
  function flame(x, y, s) { return g(x, y, s, path('M0 -34 Q26 -8 20 12 Q14 28 0 28 Q-18 28 -20 8 Q-20 -4 -10 -10 Q-8 -2 -2 -4 Q-6 -20 0 -34 Z', '#fb923c', '#c2410c', 3) + path('M0 -4 Q12 8 8 18 Q4 26 -2 24 Q-12 20 -8 8 Z', '#fde047', '#fde047')); }
  function truckFire(x, y, s) { return g(x, y, s, box(-66, -40, 88, 54, '#dc2626', '#7f1d1d', 4) + path('M22 -28 H46 L60 -8 V14 H22 Z', '#ef4444', '#7f1d1d', 3) + path('M29 -21 H43 L51 -8 H29 Z', '#bae6fd', '#0369a1', 2) + path('M-62 -50 H20 M-62 -42 H20 M-50 -50 V-42 M-34 -50 V-42 M-18 -50 V-42 M-2 -50 V-42', 'none', '#475569', 4) + dot(-40, 18, 13, '#334155') + dot(40, 18, 13, '#334155') + dot(-22, -12, 15, '#fef3c7', '#92400e') + dot(-22, -12, 6, '#92400e')); }
  function bread(x, y, s) { return g(x, y, s, path('M-34 10 Q-38 -14 0 -16 Q38 -14 34 10 Q0 20 -34 10 Z', '#fbbf24', '#92400e', 3) + path('M-16 -10 l8 12 M0 -12 l8 12 M16 -10 l8 12', 'none', '#92400e', 3)); }
  function shop(x, y, lit, sign) { return box(x, y, 124, 104, lit ? '#fef3c7' : '#334155', '#0f172a', 3) + path('M' + (x - 8) + ' ' + y + ' H' + (x + 132) + ' L' + (x + 118) + ' ' + (y - 26) + ' H' + (x + 6) + ' Z', lit ? '#f97316' : '#475569', '#0f172a', 3) + sign; }
  function bench(x, y, w) { return box(x, y, w, 12, '#d97706', '#78350f', 3) + box(x, y - 34, w, 10, '#d97706', '#78350f', 3) + [x + 14, x + w - 14].map(function (a) { return ln(a, y - 34, a, y + 36, '#78350f', 6); }).join(''); }
  function elder(x, y, s) { return kid(x, y, s, '#c4b5fd', null, 'M13 -2 L24 14', null, path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', '#e2e8f0', '#94a3b8', 2) + path('M24 14 V48 M24 14 Q24 6 32 8', 'none', '#78350f', 4)); }
  function strapKid(x, y, s) { return kid(x, y, s, '#fbbf24', null, null, null, path('M-19 -26 Q-20 -52 0 -52 Q20 -52 19 -26 Z', '#38bdf8', '#0369a1', 2.5) + path('M-22 -27 H22', 'none', '#0369a1', 4) + path('M-15 -26 L-6 -8 H6 L15 -26', 'none', '#1e293b', 3) + box(-5, -11, 10, 6, '#ef4444', '#7f1d1d', 1)); }
  function face(x, y, s, where) { return g(x, y, s, dot(0, 0, 40, SKIN, EDGE) + path('M-40 -6 Q-38 -46 0 -46 Q38 -46 40 -6 Q24 -30 -40 -6 Z', INK, INK) + dot(-14, -2, 4, INK) + dot(14, -2, 4, INK) + path('M-10 16 Q0 24 10 16', 'none', EDGE, 3)) + arr(x + 74 * s, y + (where === 'cam' ? 38 : -16) * s, x + (where === 'cam' ? 14 : 30) * s, y + (where === 'cam' ? 38 : -16) * s); }
  /** Chân nhìn nghiêng: cẳng chân, cổ chân, bàn chân. */
  function leg(x, y, s, mark) { return g(x, y, s, path('M-16 -70 L-12 10 Q-20 30 -8 34 H52 Q58 16 34 12 Q14 6 14 -8 L20 -70 Z', SKIN, EDGE, 3) + (mark === 'co' ? '<g data-vong="co">' + box(-17, -8, 36, 10, '#facc15', '#a16207', 5) + [-10, 1, 12].map(function (i) { return dot(i, 8, 5, '#fde047', '#a16207'); }).join('') + '</g>' : '') + (mark === 'ban' ? '<ellipse cx="28" cy="22" rx="26" ry="13" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 5"/>' : '') + (mark === 'kc' ? '<ellipse cx="1" cy="0" rx="24" ry="13" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 5"/>' : '')); }
  function ball(x, y, r) { return dot(x, y, r, '#f87171', '#7f1d1d') + path('M' + (x - r) + ' ' + y + ' Q' + x + ' ' + (y - r * 0.6) + ' ' + (x + r) + ' ' + y, 'none', '#fff', 3); }
  function cast(x, y, s, L) { return kid(x, y, s, '#4ade80', 'M-13 -2 L-20 12', L || null, null, path('M-15 0 L-20 14 L4 14', 'none', '#94a3b8', 15) + path('M-15 0 L-20 14 L4 14', 'none', '#fff', 11) + path('M-18 6 L-6 -8 L10 -8 M4 14 L10 -8', 'none', '#0369a1', 3)); }
  function openBook(x, y, s) { return g(x, y, s, path('M0 -14 Q-24 -28 -48 -16 V20 Q-24 8 0 22 Q24 8 48 20 V-16 Q24 -28 0 -14 Z', '#fff', INK, 3) + path('M0 -14 V22 M-38 -6 Q-24 -12 -10 -4 M-38 4 Q-24 -2 -10 6 M38 -6 Q24 -12 10 -4 M38 4 Q24 -2 10 6', 'none', INK, 2.5)); }
  function hatWide(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="14" rx="58" ry="15" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' + path('M-28 12 Q-28 -30 0 -30 Q28 -30 28 12 Q0 22 -28 12 Z', '#fde68a', '#a16207', 3) + path('M-28 6 Q0 18 28 6', 'none', '#dc2626', 7)); }
  function hatSmall(x, y, s) { return g(x, y, s, path('M-30 20 Q-32 -28 0 -28 Q32 -28 30 20 Z', '#a5b4fc', '#3730a3', 3) + box(-33, 14, 66, 13, '#818cf8', '#3730a3', 6)); }
  function closeRead(x, y, s) { return g(x, y, s, box(30, 16, 96, 9, '#d6a36a', '#92400e', 2) + ln(114, 25, 114, 72, '#92400e', 7) + path('M2 38 H30 V70', 'none', '#1e3a8a', 10) + box(-20, 42, 36, 7, '#a16207', '#78350f', 2) + path('M-14 49 V70 M10 49 V70', 'none', '#78350f', 5) + path('M-6 38 Q-10 6 34 -8', 'none', '#334155', 32) + path('M-6 38 Q-10 6 34 -8', 'none', '#fbbf24', 27) + dot(52, -8, 17, SKIN, EDGE) + path('M36 -10 Q34 -30 54 -28 Q70 -26 68 -14 Q54 -20 36 -10 Z', INK, INK) + dot(61, -5, 2.4, INK) + box(48, 9, 50, 7, '#f8fafc', INK, 1)); }
  function goodRead() { return pic(sitter(50, 50, 1.05, '#fbbf24') + box(78, 62, 70, 8, '#d6a36a', '#92400e', 2) + ln(140, 70, 140, 106, '#92400e', 6) + box(92, 55, 38, 7, '#f8fafc', INK, 1), 'Bạn nhỏ ngồi thẳng, sách để trên bàn.', 'A child sits up straight with the book on the desk.'); }

  var FIG = {};
  FIG.door = fig(212, box(8, 8, 254, 180, '#cbd5e1', '#64748b', 4) + ln(80, 16, 80, 182, '#fff', 5, ' stroke-dasharray="16 12"') + box(262, 8, 130, 180, '#fde68a', '#a16207', 4) + carTop(204, 98) + bikeTop(110, 130) + '<g data-cua="B,A">' + tx(152, 82, 'B', 34) + tx(292, 82, 'A', 34) + '</g>' + walker(336, 128, 1.2, '#475569') + walker(364, 60, 1.2, '#475569'),
    'Nhìn từ trên xuống: ô tô đỗ sát vỉa hè. Cửa A mở ra vỉa hè. Cửa B mở ra lòng đường, có xe máy đang tới.', 'Seen from above, a car is parked by the pavement. Door A opens onto the pavement. Door B opens onto the road, where a motorbike is coming.');
  FIG.dark = fig(190, box(4, 4, 392, 182, '#1e293b', '#1e293b', 12) + moon(350, 40, 17, '#1e293b') + star(300, 32, 7) + star(40, 40, 7) + '<g data-ao="A,B">' + coat(120, 82, 1.35, '#fde047', '#a16207', true) + coat(268, 82, 1.35, '#0f172a', '#475569') + '</g>' + tx(120, 174, 'A', 32, '#fff') + tx(268, 174, 'B', 32, '#fff'),
    'Trời tối. Áo A màu vàng có dải sáng. Áo B màu đen.', 'It is dark. Coat A is yellow with a shiny strip. Coat B is black.');
  FIG.bridge = fig(200, box(6, 60, 388, 132, '#fde68a', '#ca8a04', 4) + path('M196 60 H236 L292 192 H140 Z', '#94a3b8', '#475569', 3) + carFront(216, 76, 0.42, '#4ade80') + carFront(216, 108, 0.62, '#60a5fa') + carFront(216, 160, 0.95, '#f87171') + bridge(216, 96) + kid(28, 128, 0.84, '#fbbf24') + adult(56, 120, 0.95),
    'Con đường chạy từ xa tới gần, ô tô nối đuôi nhau. Một cây cầu bắc ngang từ vỉa hè bên này sang bên kia.', 'A road runs towards you, full of cars. A footbridge goes over it from one pavement to the other.');
  FIG.count = fig(196, box(150, 10, 100, 140, '#1e293b', INK, 12) + walker(200, 48, 1.3, '#4ade80') + '<g data-giay="3">' + tx(200, 136, '3', 46, '#4ade80') + '</g>' + ln(200, 150, 200, 184, '#475569', 9) + ground(186) + kid(60, 132, 1.05, '#f9a8d4') + adult(98, 122, 1.15) + [270, 304, 338, 372].map(function (i) { return box(i - 10, 168, 22, 14, '#f8fafc', '#64748b', 0); }).join(''),
    'Đèn hình người màu xanh, số đếm còn 3. Lan và người lớn vẫn đứng ở mép đường.', 'The green walking light shows 3 seconds left. Lan and an adult are still standing at the edge of the road.');
  FIG.chores = fig(196, box(48, 8, 304, 180, '#fff', '#92400e', 8) + ln(48, 68, 352, 68, '#92400e', 3) + ln(48, 128, 352, 128, '#92400e', 3) + ln(252, 8, 252, 188, '#92400e', 3) + broom(146, 40, 0.5) + towels(146, 112, 3, 62) + wcan(140, 158, 0.72) + '<g data-xong="quet,khan">' + tick(302, 38) + tick(302, 98) + '</g>',
    'Bảng việc nhà có ba dòng: quét nhà có dấu xong, gấp khăn có dấu xong, tưới cây chưa có dấu.', 'A chore chart with three rows: sweeping is ticked, folding towels is ticked, watering plants is not ticked.');
  FIG.drawers = fig(210, sock(180, 34, 0.95) + sock(218, 34, 0.95) + '<g data-ngan="A,B">' + drawer(18, 78, [50, 84, 118, 152].map(function (i) { return spoon(i, 110, 0.8); }).join('')) + drawer(210, 78, sock(246, 108, 0.72, '#7dd3fc') + sock(290, 108, 0.72, '#fde047') + sock(334, 108, 0.72, '#86efac')) + '</g>' + tx(104, 200, 'A', 32) + tx(296, 200, 'B', 32),
    'Có một đôi tất hồng. Ngăn A đựng thìa. Ngăn B đựng các đôi tất.', 'There is a pair of pink socks. Drawer A holds spoons. Drawer B holds socks.');
  FIG.window = fig(196, ground(182) + windowOpen(150, 26) + chair(208, 134, 1.05) + kid(62, 126, 1.12, '#fbbf24'),
    'Cửa sổ trên tầng cao đang mở, chỉ thấy ngọn cây ở dưới. Ngay dưới cửa sổ có cái ghế.', 'A high window is open, with only treetops showing below it. A chair stands right under the window.');
  FIG.fan = fig(204, ground(190) + fan(74, 58, 1.2) + path('M104 184 Q140 150 176 140', 'none', '#1e293b', 6) + '<g data-day="ho">' + dot(262, 104, 72, '#f8fafc', '#0369a1') + wire(262, 104, 1) + '</g>' + path('M176 140 L196 130', 'none', '#0369a1', 4),
    'Cái quạt đang tắt. Hình phóng to cho thấy vỏ dây điện bị rách, lộ sợi đồng bên trong.', 'The fan is off. A close-up shows the cover of its wire is torn, with copper showing inside.');
  FIG.nails = fig(196, nails(190, 92, 1.12, true),
    'Một bàn tay có móng dài. Dưới đầu móng có vệt đen.', 'A hand with long nails. There is black dirt under the tips.');
  FIG.cough = fig(184, ground(170) + coughElbow(120, 104, 1.4) + kid(290, 108, 1.3, '#f9a8d4'),
    'Hà áo xanh ho vào khuỷu tay, bàn tay không chạm miệng. Lan áo hồng đứng bên cạnh.', 'Ha, in green, coughs into an elbow. The hand does not touch the mouth. Lan, in pink, stands nearby.');
  FIG.film = fig(216, clock(108, 106, 94, 8, 26) + box(218, 18, 172, 84, '#fee2e2', '#991b1b', 8) + sw(304, 52, 'phim dài', 'film lasts', 28) + sw(304, 88, '2 giờ', '2 hours', 28) + '<g data-ngu="9" data-phim="2">' + box(218, 114, 172, 84, '#e0e7ff', '#3730a3', 8) + sw(304, 148, 'đi ngủ', 'bedtime', 28) + sw(304, 184, '9 giờ', '9 o’clock', 28) + '</g>',
    'Đồng hồ: kim ngắn chỉ số 8, kim dài chỉ số 12. Phim dài 2 giờ. Đi ngủ lúc 9 giờ.', 'A clock with the short hand on 8 and the long hand on 12. The film lasts 2 hours. Bedtime is 9 o’clock.');
  FIG.rainin = fig(190, box(6, 6, 388, 178, '#fef3c7', '#a16207', 8) + box(136, 22, 128, 92, '#cbd5e1', '#0369a1', 3) + cloud(200, 50, 0.9, '#64748b') + drops([[160, 72], [184, 80], [208, 72], [232, 82], [170, 94], [222, 98]]) + kid(68, 126, 1.05, '#f9a8d4') + kid(330, 126, 1.05, '#4ade80'),
    'Hai bạn ở trong phòng. Ngoài cửa sổ trời đang mưa.', 'Two children are in a room. Outside the window it is raining.');
  FIG.fire = fig(200, ground(184) + truckFire(94, 158, 1.05) + fireman(218, 124, 1.15, true) + path('M160 172 Q200 186 214 150 Q222 132 252 130', 'none', '#a16207', 8) + path('M250 130 L276 124', 'none', '#475569', 10),
    'Người này mặc áo đỏ, đội mũ cứng, cầm ống nước nối vào chiếc xe đỏ có thang.', 'This person wears red and a hard hat, and holds a hose joined to a red truck with a ladder.');
  FIG.street = fig(204, box(4, 4, 392, 196, '#1e293b', '#1e293b', 12) + moon(200, 34, 15, '#1e293b') + star(160, 30, 6) + star(244, 40, 6) + '<g data-den="banh">' + shop(36, 84, true, box(48, 94, 100, 34, '#fff', '#92400e', 4) + bread(98, 112, 0.8) + kid(98, 154, 0.7, '#f8fafc')) + '</g>' + shop(240, 84, false, box(252, 94, 100, 34, '#94a3b8', '#0f172a', 4) + openBook(302, 110, 0.55) + box(284, 142, 36, 46, '#1e293b', '#0f172a', 2)) + ln(4, 190, 396, 190, '#64748b', 5),
    'Ban đêm có trăng. Tiệm bánh sáng đèn, có người đang làm. Tiệm sách tối đèn, đóng cửa.', 'It is night with a moon. The bread shop is lit and someone is working. The bookshop is dark and closed.');
  FIG.bench = fig(190, ground(174) + bench(70, 136, 170) + bag(110, 106, 0.72) + bag(180, 106, 0.72) + kid(36, 120, 1.02, '#fbbf24') + elder(292, 116, 1.12),
    'Hai chiếc ba lô chiếm hết ghế công viên. Một bà cụ chống gậy đứng bên cạnh.', 'Two backpacks fill the park bench. An old lady with a stick stands beside it.');
  FIG.queue = fig(204, ground(152) + box(14, 40, 62, 112, '#fecaca', '#991b1b', 4) + box(22, 56, 46, 28, '#fde047', '#a16207', 4) + ln(54, 58, 54, 82, '#a16207', 3, ' stroke-dasharray="4 3"') + star(38, 70, 9) + '<g data-hang="3">' + kid(104, 100, 0.98, '#60a5fa') + kid(216, 100, 0.98, '#c084fc') + kid(270, 100, 0.98, '#4ade80') + '</g>' + box(138, 160, 44, 38, '#fef9c3', '#a16207', 6) + tx(160, 189, 'A', 30) + box(312, 160, 44, 38, '#fef9c3', '#a16207', 6) + tx(334, 189, 'B', 30),
    'Ba bạn xếp hàng trước quầy vé. Chỗ A là khoảng trống giữa hàng. Chỗ B ở sau bạn cuối cùng.', 'Three children queue at a ticket desk. Spot A is a gap inside the queue. Spot B is behind the last child.');
  FIG.strap = fig(190, strapKid(200, 114, 2),
    'Bạn nhỏ đội mũ bảo hiểm. Hai dây mũ vòng xuống, chỗ cài màu đỏ nằm ngay dưới miệng.', 'A child wears a helmet. Its two straps come down, and the red buckle sits just below the mouth.');
  FIG.anklet = fig(176, leg(180, 100, 1.4, 'co'),
    'Một cái chân nhìn nghiêng. Vòng chuông vàng ôm chỗ thon nhỏ, ngay trên bàn chân.', 'A leg seen from the side. A yellow band of bells goes round the narrow part, just above the foot.');
  FIG.catch = fig(186, ground(172) + kid(92, 112, 1.3, '#fbbf24', 'M-13 -2 L-28 -20', 'M13 -2 L28 -20') + ball(286, 54, 18) + path('M374 92 Q340 40 312 48', 'none', '#64748b', 4, ' stroke-dasharray="8 7"'),
    'Na giơ hai tay. Quả bóng đỏ còn ở xa, đang bay về phía Na.', 'Na holds up both hands. A red ball is still far away, flying towards Na.');
  FIG.cast = fig(186, ground(172) + cast(120, 110, 1.35) + openBook(280, 120, 1.25),
    'Một tay của Nam bó bột trắng, đeo dây vải. Trước mặt Nam là quyển sách đang mở.', 'One of Nam’s arms is in a white cast and a sling. An open book is in front of Nam.');
  FIG.hats = fig(170, '<g data-mu="A,B">' + hatWide(116, 66, 1.3) + hatSmall(288, 66, 1.3) + '</g>' + tx(116, 150, 'A', 32) + tx(288, 150, 'B', 32),
    'Mũ A có vành rộng xoè ra bốn phía. Mũ B ôm sát đầu, không có vành.', 'Hat A has a wide brim all the way round. Hat B fits close to the head and has no brim.');
  FIG.near = fig(190, ground(174) + closeRead(140, 78, 1.35),
    'Nam gập người xuống bàn, mặt gần chạm vào trang sách.', 'Nam bends right over the desk with a face almost touching the page.');
  FIG.smoke = fig(196, ground(182) + box(210, 26, 120, 156, '#fff7ed', '#92400e', 3) + [[236, 60], [276, 48], [306, 74], [250, 96], [290, 112]].map(function (p) { return cloud(p[0], p[1], 0.62, '#94a3b8'); }).join('') + cloud(190, 62, 0.6, '#94a3b8') + box(238, 142, 66, 40, '#cbd5e1', '#475569', 3) + dot(254, 154, 4, '#475569') + dot(286, 154, 4, '#475569') + kid(84, 122, 1.2, '#fbbf24', null, 'M13 -2 L20 -14 L6 -18'),
    'Khói xám bay ra từ cửa bếp. Con đứng ngoài, tay đưa lên mũi.', 'Grey smoke comes out of the kitchen door. You stand outside with a hand at your nose.');
  FIG.clay = fig(190, ground(176) + kid(150, 114, 1.45, '#fbbf24', 'M-13 -2 L-28 -4 L-22 -18', 'M13 -2 L28 10', null, dot(-22, -19, 8, '#92400e', '#78350f') + dot(29, 11, 8, '#92400e', '#78350f')) + path('M262 176 Q262 140 292 138 Q330 138 330 176 Z', '#92400e', '#78350f', 3),
    'Bạn nhỏ vừa nặn đất, hai bàn tay lấm đất nâu. Một tay đang đưa lên gần mắt.', 'A child has been playing with clay and has brown hands. One hand is going up to an eye.');

  var RS = 's1-road-safety', FH = 's1-family-home', HB = 's1-healthy-body', CM = 's1-community', BP = 's1-body-parts', SE = 's1-senses-care';
  var ALL = [
    q('s1-rs-walk-tt5', 'explain', RS, 0, 'Xe đã đỗ. Con và người lớn xuống ở cửa nào?', 'The car has parked. Which door should you and the adult use?', [
      o('Cửa A', 'Door A', 'Đúng rồi! Bước ra là tới vỉa hè.', 'Right! You step straight onto the pavement.', letter('A')),
      o('Cửa B', 'Door B', 'Con nhìn phía ngoài cửa này. Có gì đang chạy tới?', 'Look outside this door. What is coming?', letter('B')) // lỗi: xuống cửa gần mình mà không nhìn phía đường
    ], 'Xuống xe ở phía vỉa hè thì tránh được xe đang chạy.', 'Getting out on the pavement side keeps you away from traffic.', FIG.door),
    q('s1-rs-walk-tt6', 'explain', RS, 1, 'Trời tối, con đi bộ cùng người lớn. Áo nào giúp xe thấy con?', 'You are walking with an adult in the dark. Which coat helps drivers see you?', [
      o('Áo A', 'Coat A', 'Đúng rồi! Màu sáng và dải sáng nổi lên trong tối.', 'Right! Bright colours and shiny strips stand out.', letter('A')),
      o('Áo B', 'Coat B', 'Con nheo mắt nhìn tranh. Áo này có lẫn vào nền tối không?', 'Squint at the picture. Does this coat fade into the dark?', letter('B')) // lỗi: chọn áo theo ý thích
    ], 'Người lái xe thấy con sớm thì kịp dừng.', 'If drivers see you early, they have time to stop.', FIG.dark),
    q('s1-rs-cross-tt5', 'explain', RS, 1, 'Con và người lớn muốn sang bên kia. Đi lối nào?', 'You and an adult want to get across. Which way should you go?', [
      o('Lên cầu đi bộ', 'Over the bridge', 'Đúng rồi! Đi trên cầu thì không gặp xe.', 'Right! There are no cars up there.', pic(g(80, 60, 0.56, bridge(0, 0)), 'Cầu cho người đi bộ.', 'A footbridge.')),
      o('Đi thẳng cho gần', 'Straight across', 'Đi thẳng thì gần. Con nhìn xe trên đường, có chỗ trống nào không?', 'It is shorter. But look at the cars. Is there any gap?', pic(car(80, 64, 1.05, '#f87171'), 'Ô tô trên đường.', 'A car on the road.')) // lỗi: chọn đường ngắn hơn
    ], 'Có cầu đi bộ thì mình đi cầu, dù phải leo bậc.', 'If there is a footbridge, use it, even with the steps.', FIG.bridge),
    q('s1-rs-cross-tt6', 'explain', RS, 0, 'Đèn chỉ còn 3 giây. Lan nói: “Đợi lượt sau.” Đúng không?', 'Only 3 seconds are left. Lan says, “Let’s wait for the next one.” Is that right?', [
      o('Đúng, đợi thêm', 'Yes, wait', 'Đúng rồi! 3 giây không đủ để đi hết đường.', 'Right! 3 seconds is too short to get across.', pic(kid(56, 64, 1.05, '#f9a8d4') + adult(102, 56, 1.1), 'Hai người đứng đợi.', 'Two people waiting.')),
      o('Sai, chạy cho kịp', 'No, run', 'Con đếm 3, 2, 1. Đã sang tới bên kia chưa?', 'Count 3, 2, 1. Have you reached the other side?', pic(walker(84, 56, 1.75, '#16a34a') + path('M22 44 H46 M18 60 H42 M22 76 H46', 'none', '#64748b', 4), 'Người đang chạy.', 'A person running.')) // lỗi: thấy đèn xanh là đi dù sắp hết giờ
    ], 'Đèn sắp đổi thì đợi. Lượt sau sẽ tới ngay.', 'If the light is about to change, wait. Another turn comes soon.', FIG.count),
    q('s1-fh-care-tt5', 'explain', FH, 1, 'Con nhìn bảng việc nhà. Việc nào chưa ai làm?', 'Look at the chore chart. Which job is not done yet?', [
      o('Tưới cây', 'Watering plants', 'Đúng rồi! Dòng đó chưa có dấu.', 'Right! That row has no tick.', pic(wcan(76, 62, 1.15), 'Bình tưới.', 'A watering can.')),
      o('Gấp khăn', 'Folding towels', 'Con dò ngang dòng này. Cuối dòng có dấu gì?', 'Follow this row across. What is at the end?', pic(towels(80, 92, 4, 90), 'Chồng khăn.', 'A pile of towels.')) // lỗi: hiểu ngược dấu đã xong
    ], 'Đánh dấu việc xong giúp cả nhà biết còn việc gì.', 'Ticking finished jobs shows everyone what is left.', FIG.chores),
    q('s1-fh-care-tt6', 'explain', FH, 0, 'Con gấp xong đôi tất. Con cất vào ngăn nào?', 'You have folded the socks. Which drawer do they go in?', [
      o('Ngăn B', 'Drawer B', 'Đúng rồi! Cùng loại để chung thì dễ tìm.', 'Right! Things of one kind are easy to find together.', letter('B')),
      o('Ngăn A', 'Drawer A', 'Con nhìn vào trong ngăn này. Nó đang đựng gì?', 'Look inside this drawer. What does it hold?', letter('A')) // lỗi: cất vào ngăn còn chỗ mà không nhìn đồ bên trong
    ], 'Đồ nào có chỗ của đồ đó thì nhà gọn.', 'A home stays tidy when everything has its place.', FIG.drawers),
    q('s1-fh-safety-tt5', 'explain', FH, 0, 'Nhà ở tầng cao. Con muốn nhìn ra ngoài. Con làm gì?', 'Your home is high up. You want to look outside. What do you do?', [
      o('Gọi người lớn', 'Call an adult', 'Đúng rồi! Có người lớn bên cạnh rồi mới lại gần.', 'Right! Only go near with an adult beside you.', calling()),
      o('Đứng lên ghế', 'Stand on the chair', 'Đứng lên đó thì người con cao hơn mép cửa. Con có thể ngã đi đâu?', 'Up there you are higher than the ledge. Where could you fall?', pic(chair(84, 72, 1) + kid(86, 40, 0.68, '#fbbf24'), 'Bạn nhỏ đứng trên ghế.', 'A child standing on a chair.')) // lỗi: chỉ nghĩ tới chuyện nhìn cho rõ
    ], 'Ghế để dưới cửa sổ là chỗ dễ ngã. Con nhờ dời đi.', 'A chair under a window is a falling risk. Ask someone to move it.', FIG.window),
    q('s1-fh-safety-tt6', 'explain', FH, 1, 'Minh nói: “Quạt tắt rồi, sờ dây này được.” Đúng không?', 'Minh says, “The fan is off, so I can touch this wire.” Is that right?', [
      o('Sai, gọi người lớn', 'No, call an adult', 'Đúng rồi! Dây rách vẫn có thể còn điện.', 'Right! A torn wire can still have electricity in it.', calling()),
      o('Đúng, quạt đã tắt', 'Yes, the fan is off', 'Quạt không quay, nhưng dây còn nối vào đâu?', 'The fan is not turning. But what is the wire still joined to?', pic(fan(80, 42, 0.72), 'Cái quạt đang tắt.', 'A fan that is off.')) // lỗi: nghĩ máy tắt là dây hết điện
    ], 'Thấy dây điện rách, con đứng xa và báo người lớn.', 'If you see a torn wire, stay away and tell an adult.', FIG.fan),
    q('s1-hb-hygiene-tt5', 'explain', HB, 1, 'Tay này đã rửa xong. Con còn cần làm gì nữa?', 'This hand has been washed. What else is needed?', [
      o('Nhờ cắt móng tay', 'Ask for a nail trim', 'Đúng rồi! Móng ngắn thì đất khó bám vào.', 'Right! Dirt cannot hide under short nails.', pic(clippers(80, 60, 1.35), 'Cái bấm móng tay.', 'Nail clippers.')),
      o('Thế là xong rồi', 'Nothing, it is done', 'Con nhìn đầu các ngón tay. Có gì còn đọng ở đó?', 'Look at the fingertips. What is still there?', pic(nails(74, 58, 0.62, false), 'Bàn tay móng ngắn.', 'A hand with short nails.')) // lỗi: rửa rồi thì nghĩ là sạch hết
    ], 'Con nhờ người lớn cắt móng, đừng cắn móng tay.', 'Ask an adult to trim your nails. Do not bite them.', FIG.nails),
    q('s1-hb-hygiene-tt6', 'explain', HB, 0, 'Hà ho như tranh. Lan nói: “Tay Hà không bị bẩn.” Đúng không?', 'Ha coughs like this. Lan says, “Ha’s hands stay clean.” Is that right?', [
      o('Đúng, tay không chạm', 'Yes, no hand touched', 'Đúng rồi! Nước bọt dính vào tay áo, không dính bàn tay.', 'Right! The droplets land on the sleeve, not the hands.', pic(coughElbow(76, 68, 1.25), 'Ho vào khuỷu tay.', 'Coughing into an elbow.')),
      o('Sai, tay dính rồi', 'No, they got dirty', 'Con tìm bàn tay của Hà. Nó có che miệng không?', 'Find Ha’s hand. Is it over the mouth?', pic(coughHand(76, 68, 1.25), 'Ho vào bàn tay.', 'Coughing into a hand.')) // lỗi: không phân biệt khuỷu tay với bàn tay
    ], 'Bàn tay hay cầm đồ chung, nên cần giữ sạch.', 'Hands touch shared things, so keep them clean.', FIG.cough),
    q('s1-hb-habits-tt5', 'explain', HB, 0, 'Bây giờ Bi mở phim. Xem hết phim có kịp giờ ngủ không?', 'Bi starts the film now. Will it end before bedtime?', [
      o('Không kịp', 'No, too late', 'Đúng rồi! Phim hết lúc 10 giờ, muộn hơn 9 giờ.', 'Right! It ends at 10, which is after 9.', pic(tv(80, 60, 1.05), 'Ti vi.', 'A television.')),
      o('Vẫn kịp', 'Yes, in time', 'Bây giờ 8 giờ. Con đếm thêm 2 giờ nữa xem sao.', 'It is 8 now. Count on 2 more hours.', pic(moon(80, 58, 32, '#f8fafc'), 'Mặt trăng.', 'The moon.')) // lỗi: chỉ thấy bây giờ chưa tới giờ ngủ
    ], 'Bi có thể xem một nửa, mai xem tiếp.', 'Bi can watch half now and the rest tomorrow.', FIG.film),
    q('s1-hb-habits-tt6', 'explain', HB, 1, 'Mưa suốt, không ra sân được. Trò nào giúp cả người vận động?', 'It rains all day. Which game gets your whole body moving?', [
      o('Nhảy theo nhạc', 'Dancing', 'Đúng rồi! Tay, chân và cả người đều động.', 'Right! Arms, legs and body all move.', pic(dance(70, 64, 1.15) + note(126, 52, 1), 'Bạn nhỏ nhảy theo nhạc.', 'A child dancing to music.')),
      o('Xếp hình khối', 'Building blocks', 'Trò này vui. Nhưng con thử nghĩ, chân có làm gì không?', 'This is fun. But what do your legs do?', pic(blocks(82, 66, 1.05), 'Các khối gỗ.', 'Wooden blocks.')) // lỗi: nghĩ chơi trò nào cũng là vận động
    ], 'Ở trong nhà con vẫn có cách vận động mỗi ngày.', 'You can still be active indoors every day.', FIG.rainin),
    q('s1-cm-places-jobs-tt5', 'explain', CM, 0, 'Con nhìn đồ và xe của người này. Người này làm việc gì?', 'Look at the clothes and the truck. What is this person’s job?', [
      o('Chữa cháy', 'Putting out fires', 'Đúng rồi! Vòi dài phun nước dập lửa.', 'Right! The long hose sprays water on fires.', pic(flame(80, 66, 1.4), 'Ngọn lửa.', 'A fire.')),
      o('Tưới cây', 'Watering plants', 'Tưới cây có cần mũ cứng và xe có thang không?', 'Do you need a hard hat and a ladder to water plants?', pic(wcan(76, 62, 1.15), 'Bình tưới.', 'A watering can.')) // lỗi: chỉ để ý ống nước
    ], 'Đồ nghề cho mình biết người ấy làm việc gì.', 'Tools and clothes tell us what job someone does.', FIG.fire),
    q('s1-cm-places-jobs-tt6', 'explain', CM, 1, 'Cả phố còn ngủ. Ai đã dậy làm việc rồi?', 'The street is asleep. Who is already at work?', [
      o('Người làm bánh', 'The baker', 'Đúng rồi! Tiệm có hình ổ bánh đang sáng đèn.', 'Right! The shop with the loaf sign has its light on.', pic(bread(80, 62, 1.5), 'Ổ bánh mì.', 'A loaf of bread.')),
      o('Người bán sách', 'The bookseller', 'Con tìm tiệm có hình quyển sách. Đèn đang sáng hay tắt?', 'Find the shop with the book sign. Is its light on or off?', pic(openBook(80, 58, 1.15), 'Quyển sách.', 'A book.')) // lỗi: không nhìn đèn ở từng tiệm
    ], 'Nhờ người dậy sớm mà sáng ra mình có bánh ăn.', 'Someone gets up early so we can have bread in the morning.', FIG.street),
    q('s1-cm-care-customs-tt5', 'explain', CM, 1, 'Ba lô là của con và bạn. Bà cụ muốn ngồi. Con làm gì?', 'The bags belong to you and a friend. An old lady wants to sit. What do you do?', [
      o('Cất ba lô đi', 'Move the bags', 'Đúng rồi! Bà có chỗ ngồi ngay.', 'Right! Now she can sit down.', pic(ln(14, 106, 146, 106, '#64748b', 5) + bag(50, 80, 0.62) + bag(106, 80, 0.62), 'Hai ba lô để dưới đất.', 'Two bags on the ground.')),
      o('Chỉ ghế khác', 'Point away', 'Bà chống gậy. Đi tìm ghế khác có dễ cho bà không?', 'She has a stick. Is it easy for her to go and find another?', pic(kid(50, 66, 1.05, '#fbbf24', null, 'M13 -2 L36 -8') + arr(98, 58, 140, 58), 'Con chỉ tay sang chỗ khác.', 'You point somewhere else.')) // lỗi: nghĩ ghế là của người tới trước
    ], 'Ghế công viên để mọi người cùng ngồi.', 'Park benches are for everyone to sit on.', FIG.bench),
    q('s1-cm-care-customs-tt6', 'explain', CM, 0, 'Con và người lớn tới mua vé. Đứng vào chỗ nào?', 'You and an adult come to buy tickets. Where do you stand?', [
      o('Chỗ B', 'Spot B', 'Đúng rồi! Ai tới sau thì đứng sau.', 'Right! Last to come, last in line.', letter('B')),
      o('Chỗ A', 'Spot A', 'Chỗ này trống thật. Nhưng bạn áo tím tới trước hay con tới trước?', 'It is empty. But who came first, you or the child in purple?', letter('A')) // lỗi: thấy chỗ trống là đứng vào
    ], 'Hàng có khoảng trống vẫn là hàng của người tới trước.', 'A gap in a queue still belongs to those who came first.', FIG.queue),
    q('s1-bp-parts-tt5', 'explain', BP, 0, 'Quai mũ cài ở ngay dưới phần nào?', 'The helmet buckle sits just under which part?', [
      o('Cằm', 'Chin', 'Đúng rồi! Cằm ở dưới miệng.', 'Right! The chin is below the mouth.', pic(face(60, 58, 1, 'cam'), 'Mũi tên chỉ vào cằm.', 'An arrow points to the chin.')),
      o('Trán', 'Forehead', 'Con sờ trán mình. Trán ở trên hay dưới mắt?', 'Touch your forehead. Is it above or below your eyes?', pic(face(60, 58, 1, 'tran'), 'Mũi tên chỉ vào trán.', 'An arrow points to the forehead.')) // lỗi: lẫn tên các phần trên mặt
    ], 'Cài quai vừa khít dưới cằm thì mũ không tuột.', 'A strap done up under the chin keeps the helmet on.', FIG.strap),
    q('s1-bp-parts-tt6', 'explain', BP, 1, 'Vòng chuông này đeo ở phần nào?', 'Where are these bells worn?', [
      o('Cổ chân', 'Ankle', 'Đúng rồi! Chỗ thon nối cẳng chân với bàn chân.', 'Right! It is the narrow part above the foot.', pic(leg(70, 74, 0.95, 'kc'), 'Vòng đỏ khoanh cổ chân.', 'A red ring marks the ankle.')),
      o('Bàn chân', 'Foot', 'Con chỉ vào phần chạm đất. Cái vòng có ở đó không?', 'Point to the part that touches the ground. Are the bells there?', pic(leg(70, 74, 0.95, 'ban'), 'Vòng đỏ khoanh bàn chân.', 'A red ring marks the foot.')) // lỗi: gọi chung cả vùng là bàn chân
    ], 'Tay có cổ tay thì chân có cổ chân.', 'Arms have wrists, and legs have ankles.', FIG.anklet),
    q('s1-bp-team-tt5', 'explain', BP, 1, 'Na sắp bắt bóng. Lúc này phần nào giúp Na biết bóng ở đâu?', 'Na is about to catch the ball. What tells Na where it is now?', [
      o('Đôi mắt', 'Eyes', 'Đúng rồi! Mắt nhìn theo bóng, tay mới biết chỗ đón.', 'Right! Eyes follow the ball so hands know where to go.', pic(eye(46, 60, 0.88) + eye(114, 60, 0.88), 'Đôi mắt.', 'Two eyes.')),
      o('Đôi tay', 'Hands', 'Tay đã chạm vào bóng chưa? Bóng còn ở đâu?', 'Have the hands touched the ball yet? Where is it?', pic(nails(36, 58, 0.48, false) + '<g transform="translate(160 0) scale(-1 1)">' + nails(36, 58, 0.48, false) + '</g>', 'Hai bàn tay.', 'Two hands.')) // lỗi: nghĩ bắt bóng chỉ cần tay
    ], 'Mắt nhìn, tay đón. Hai phần phối hợp với nhau.', 'Eyes watch and hands catch. They work together.', FIG.catch),
    q('s1-bp-team-tt6', 'explain', BP, 0, 'Một tay Nam bó bột. Nam muốn lật trang sách thì sao?', 'One of Nam’s arms is in a cast. How can Nam turn the page?', [
      o('Dùng tay kia', 'Use the other hand', 'Đúng rồi! Tay kia vẫn làm được việc này.', 'Right! The other hand can still do this.', pic(cast(74, 66, 1.2, 'M13 -2 L32 -6'), 'Nam đưa tay kia ra.', 'Nam reaches out with the other hand.')),
      o('Chờ khỏi tay', 'Wait until it heals', 'Con đếm xem Nam còn tay nào đang rảnh.', 'Count again. Is one of Nam’s hands free?', pic(box(36, 20, 88, 82, '#fff', INK, 5) + box(36, 20, 88, 22, '#f87171', '#7f1d1d', 5) + [54, 80, 106].map(function (i) { return box(i - 7, 52, 14, 12, '#e2e8f0', '#64748b', 2) + box(i - 7, 76, 14, 12, '#e2e8f0', '#64748b', 2); }).join(''), 'Tờ lịch.', 'A calendar.')) // lỗi: nghĩ đau một tay là không làm được gì
    ], 'Một phần cần nghỉ thì phần khác giúp thêm.', 'When one part needs rest, another can help.', FIG.cast),
    q('s1-se-habits-tt5', 'explain', SE, 1, 'Trời nắng gắt. Mũ nào che được cả mắt, tai và gáy?', 'The sun is strong. Which hat shades your eyes, ears and neck?', [
      o('Mũ A', 'Hat A', 'Đúng rồi! Vành rộng che nắng ở mọi phía.', 'Right! A wide brim gives shade on every side.', letter('A')),
      o('Mũ B', 'Hat B', 'Con tìm vành của mũ này. Nắng có chiếu tới mặt không?', 'Look for a brim on this hat. Would the sun reach your face?', letter('B')) // lỗi: nghĩ mũ nào cũng che nắng như nhau
    ], 'Đội mũ rồi, con vẫn không nhìn thẳng vào mặt trời.', 'Even with a hat on, never look straight at the sun.', FIG.hats),
    q('s1-se-habits-tt6', 'explain', SE, 0, 'Nam nói: “Cúi sát mới đọc rõ.” Nam nên ngồi thế nào?', 'Nam says, “I read better close up.” How should Nam sit?', [
      o('Ngồi thẳng lên', 'Sit up straight', 'Đúng rồi! Sách xa mắt hơn thì mắt đỡ mỏi.', 'Right! Eyes tire less when the book is further away.', goodRead()),
      o('Cứ cúi như vậy', 'Stay bent over', 'Con thử đưa tay lại sát mắt mà nhìn. Mắt có mỏi không?', 'Hold your hand right up to your eyes. Do they get tired?', pic(closeRead(28, 52, 0.86), 'Bạn nhỏ cúi sát trang sách.', 'A child bent close over a book.')) // lỗi: nghĩ càng gần càng tốt cho mắt
    ], 'Ngồi thẳng mà vẫn mờ thì con nói với người lớn.', 'If it is blurry when you sit up, tell an adult.', FIG.near),
    q('s1-se-help-tt5', 'explain', SE, 1, 'Con ngửi thấy mùi khét. Con làm gì ngay?', 'You smell burning. What do you do at once?', [
      o('Gọi người lớn', 'Call an adult', 'Đúng rồi! Con đứng xa bếp và gọi thật to.', 'Right! Stay away from the kitchen and shout for help.', calling()),
      o('Vào bếp xem', 'Go in and look', 'Con nhìn cửa bếp. Trong đó đang có gì bay ra?', 'Look at the kitchen door. What is coming out?', pic(box(58, 14, 52, 94, '#fff7ed', '#92400e', 3) + cloud(88, 40, 0.5, '#94a3b8') + arr(12, 72, 50, 72), 'Mũi tên đi vào cửa bếp có khói.', 'An arrow goes into the smoky kitchen.')) // lỗi: tò mò vào xem
    ], 'Mũi báo cho mình biết có chuyện, dù chưa thấy lửa.', 'Your nose can warn you before you see any fire.', FIG.smoke),
    q('s1-se-help-tt6', 'explain', SE, 0, 'Đang nặn đất thì con ngứa mắt. Con làm gì trước?', 'Your eye itches while you are playing with clay. What comes first?', [
      o('Rửa tay sạch', 'Wash your hands', 'Đúng rồi! Tay sạch rồi mới đưa lên mặt.', 'Right! Only clean hands should go near your face.', pic(tap(80, 50, 1.4), 'Vòi nước.', 'A running tap.')),
      o('Dụi nhẹ một cái', 'Rub it gently', 'Con nhìn các ngón tay. Có gì sẽ dính vào mắt?', 'Look at the fingers. What would get into the eye?', pic(eye(80, 60, 1.5), 'Con mắt.', 'An eye.')) // lỗi: nghĩ dụi nhẹ thì không sao
    ], 'Rửa tay xong mà vẫn ngứa thì con nói với người lớn.', 'If it still itches after washing, tell an adult.', FIG.clay)
  ];

  KL.tnxh1BaiMoi10Drills = [
    { id: 'tnxh1-bm-di-bo-an-toan-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: đi đường an toàn (thêm nữa)', en: 'Nature and Society 1 · Practise: road safety (even more)' }, goal: GOAL,
      levels: [lv('s1-rs-walk', 'Đi đúng chỗ, đội mũ', 'Where to walk, helmets'), lv('s1-rs-cross', 'Qua đường', 'Crossing the road')], questions: ALL.slice(0, 4) },
    { id: 'tnxh1-bm-gia-dinh-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: gia đình và ngôi nhà (thêm nữa)', en: 'Nature and Society 1 · Practise: family and home (even more)' }, goal: GOAL,
      levels: [lv('s1-fh-care', 'Giúp việc nhà, giữ nhà gọn', 'Helping and tidying'), lv('s1-fh-safety', 'An toàn trong nhà', 'Safe at home')], questions: ALL.slice(4, 8) },
    { id: 'tnxh1-bm-co-the-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: chăm sóc cơ thể (thêm nữa)', en: 'Nature and Society 1 · Practise: caring for your body (even more)' }, goal: GOAL,
      levels: [lv('s1-hb-hygiene', 'Rửa tay, đánh răng', 'Washing hands, brushing teeth'), lv('s1-hb-habits', 'Ăn, chơi và ngủ', 'Eating, playing and sleeping')], questions: ALL.slice(8, 12) },
    { id: 'tnxh1-bm-noi-em-song-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: nơi em sống (thêm nữa)', en: 'Nature and Society 1 · Practise: where I live (even more)' }, goal: GOAL,
      levels: [lv('s1-cm-places-jobs', 'Các nơi và công việc', 'Places and jobs'), lv('s1-cm-care-customs', 'Cư xử nơi chung', 'Behaving in shared places')], questions: ALL.slice(12, 16) },
    { id: 'tnxh1-bm-bo-phan-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: các bộ phận cơ thể (thêm nữa)', en: 'Nature and Society 1 · Practise: body parts (even more)' }, goal: GOAL,
      levels: [lv('s1-bp-parts', 'Tên các bộ phận', 'Naming body parts'), lv('s1-bp-team', 'Các bộ phận cùng làm', 'Parts working together')], questions: ALL.slice(16, 20) },
    { id: 'tnxh1-bm-giac-quan-3', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: giữ gìn giác quan (thêm nữa)', en: 'Nature and Society 1 · Practise: caring for your senses (even more)' }, goal: GOAL,
      levels: [lv('s1-se-habits', 'Thói quen tốt', 'Good habits'), lv('s1-se-help', 'Khi khó chịu', 'When something feels wrong')], questions: ALL.slice(20) }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi10Drills };
})(typeof window !== 'undefined' ? window : globalThis);
