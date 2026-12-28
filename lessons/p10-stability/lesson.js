/* Lesson: p10-stability — Trọng tâm, mặt chân đế và các dạng cân bằng (Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-stability/tilt-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function fish(x, y) { return '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 6) + ',' + (y - 38) + ' ' + (x + 30) + ',' + y + ' L' + (x + 50) + ',' + (y - 18) + ' V' + (y + 18) + ' L' + (x + 30) + ',' + y + ' Q' + (x - 6) + ',' + (y + 38) + ' ' + (x - 44) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 28, y - 4, 4, '#fff') + path('M' + (x - 12) + ',' + (y - 13) + ' Q' + (x - 4) + ',' + y + ' ' + (x - 12) + ',' + (y + 13), '#dc2626', 4); }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + y + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + (x + 40) + ',' + (y - 8), '#f472b6', 14); }
  function lungs(x, y) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * 23) + '" cy="' + (y + 10) + '" rx="18" ry="32" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + path('M' + x + ',' + (y - 44) + ' V' + (y - 14) + ' M' + x + ',' + (y - 14) + ' L' + (x - 17) + ',' + y + ' M' + x + ',' + (y - 14) + ' L' + (x + 17) + ',' + y, INK, 5); }
  function sacs(x, y) { return [[0, -16], [-15, -2], [15, -2], [-8, 15], [9, 15]].map(function (p) { return dot(x + p[0], y + p[1], 12, '#fda4af'); }).join(''); }
  function insect(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="48" ry="22" fill="#bef264" stroke="' + INK + '" stroke-width="3"/>' + [-26, 0, 26].map(function (d) { return dot(x + d, y + 14, 4, INK) + path('M' + (x + d) + ',' + (y + 12) + ' V' + (y - 10), '#0369a1', 4); }).join(''); }

  function germ(x, y, r) { var k = r * 1.6, d = k * 0.7; return path('M' + (x - k) + ',' + y + ' H' + (x + k) + ' M' + x + ',' + (y - k) + ' V' + (y + k) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), '#7c3aed', 4) + dot(x, y, r, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 18) + ' V' + y + ' L' + (x - 12) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 12) + ',' + (y - 13), '#0369a1', 6); }
  function needle(x, y) { return tile(x, y - 11, 60, 22, '#bae6fd') + path('M' + (x + 60) + ',' + y + ' H' + (x + 92), INK, 4) + path('M' + (x - 18) + ',' + y + ' H' + x + ' M' + (x - 18) + ',' + (y - 12) + ' V' + (y + 12), INK, 5); }

  function kidney(x, y, k) { return '<path d="M' + (x - 7 * k) + ',' + (y - 34) + ' C' + (x + 27 * k) + ',' + (y - 42) + ' ' + (x + 27 * k) + ',' + (y + 42) + ' ' + (x - 7 * k) + ',' + (y + 34) + ' C' + (x - 19 * k) + ',' + (y + 22) + ' ' + x + ',' + (y + 14) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 14) + ' ' + (x - 19 * k) + ',' + (y - 22) + ' ' + (x - 7 * k) + ',' + (y - 34) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return path('M' + (x - 22) + ',' + (y - 32) + ' L' + (x - 15) + ',' + (y + 32) + ' H' + (x + 15) + ' L' + (x + 22) + ',' + (y - 32), INK, 4) + '<path d="M' + (x - 17) + ',' + (y - 6) + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 28) + ' H' + (x - 13) + ' Z" fill="' + c + '"/>'; }

  function duck(x, y, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 22 * k + '" ry="' + 14 * k + '" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 28 * k) + ',' + (y - 16 * k) + ' H' + (x + 36 * k), '#ea580c', 6) + dot(x + 18 * k, y - 16 * k, 10 * k, '#fde047'); }
  function man(x) { return dot(x, 28, 13, '#fcd9b6') + path('M' + x + ',44 V78 M' + (x - 16) + ',56 H' + (x + 16) + ' M' + x + ',78 L' + (x - 12) + ',106 M' + x + ',78 L' + (x + 12) + ',106', INK, 5); }
  function bee(x, y) { return '<ellipse cx="' + (x - 6) + '" cy="' + (y - 14) + '" rx="10" ry="8" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="12" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 6) + ',' + (y - 9) + ' V' + (y + 9) + ' M' + (x + 5) + ',' + (y - 9) + ' V' + (y + 9), INK, 4); }
  function flower(x, y) { return [[0, -13], [12, -4], [8, 11], [-8, 11], [-12, -4]].map(function (p) { return dot(x + p[0], y + p[1], 9, '#f9a8d4'); }).join('') + dot(x, y, 8, '#fde047'); }

  function rings(x, y, n) { var s = '', i; for (i = n; i > 0; i -= 1) s += '<circle cx="' + x + '" cy="' + y + '" r="' + 11 * i + '" fill="#fde68a" stroke="#a16207" stroke-width="3"/>'; return s; }
  function stem(x, top) { return path('M' + x + ',108 V' + top, '#16a34a', 10); }
  function lamp(x, y) { return dot(x, y, 14, '#fde047') + tile(x - 8, y + 14, 16, 12, '#94a3b8'); }
  function moon(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x - 38) + ',' + y + ' ' + x + ',' + (y + 24) + ' Q' + (x - 12) + ',' + y + ' ' + x + ',' + (y - 24) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function chili(x, y) { return '<path d="M' + (x - 12) + ',' + (y - 20) + ' H' + (x + 12) + ' Q' + (x + 12) + ',' + (y + 14) + ' ' + (x - 6) + ',' + (y + 30) + ' Q' + (x + 2) + ',' + (y + 4) + ' ' + (x - 12) + ',' + (y - 20) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function banana(x, y, c) { return '<path d="M' + (x - 26) + ',' + (y - 16) + ' Q' + (x - 8) + ',' + (y + 14) + ' ' + (x + 26) + ',' + (y + 10) + ' Q' + x + ',' + (y + 34) + ' ' + (x - 32) + ',' + (y + 6) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  function pot(x, y, c) { return tile(x - 34, y - 14, 68, 42, c || '#94a3b8') + path('M' + (x - 50) + ',' + (y - 6) + ' H' + (x - 36) + ' M' + (x + 36) + ',' + (y - 6) + ' H' + (x + 50), INK, 6); }
  function fire(x, y, k) { return '<path d="M' + x + ',' + (y - 26 * k) + ' Q' + (x + 18 * k) + ',' + (y - 4 * k) + ' ' + (x + 10 * k) + ',' + y + ' H' + (x - 10 * k) + ' Q' + (x - 18 * k) + ',' + (y - 4 * k) + ' ' + x + ',' + (y - 26 * k) + ' Z" fill="#f97316" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function jar(x) { return path('M' + (x - 44) + ',18 V104 H' + (x + 44) + ' V18', INK, 5); }
  function balls(list, c, r) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 8) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''); }
  function grid(x, y, c) { var l = []; [0, 1, 2].forEach(function (r) { [0, 1, 2, 3].forEach(function (k) { l.push([x + k * 17, y + r * 17]); }); }); return balls(l, c); }
  function ice(x, y) { return tile(x - 22, y - 22, 44, 44, '#bae6fd') + path('M' + (x - 10) + ',' + (y + 8) + ' L' + (x + 8) + ',' + (y - 10), '#fff', 5); }
  function steam(x, y) { return [0, 18, 36].map(function (d) { return path('M' + (x + d) + ',' + (y + 22) + ' Q' + (x + d - 12) + ',' + (y + 10) + ' ' + (x + d) + ',' + y + ' Q' + (x + d + 12) + ',' + (y - 10) + ' ' + (x + d) + ',' + (y - 22), '#64748b', 5); }).join(''); }
  function thermo(x, h) { return path('M' + x + ',20 V84', '#94a3b8', 14) + path('M' + x + ',' + h + ' V84', RED, 8) + dot(x, 92, 14, RED); }
  function gas(x, y) { return tile(x - 46, y - 18, 92, 36, '#e11d48') + tile(x + 46, y - 7, 12, 14, '#94a3b8'); }

  function piston(x, c, down) { var y = down ? 58 : 36; return tile(x - 32, y, 64, 104 - y, c || '#fdba74') + path('M' + (x - 34) + ',18 V106 H' + (x + 34) + ' V18', INK, 5) + tile(x - 30, y - 6, 60, 11, '#475569') + path('M' + x + ',' + (y - 8) + ' V10', '#475569', 6); }
  function kid(x, y, k) { return dot(x, y, 12 * k, '#fcd9b6') + path('M' + x + ',' + (y + 13 * k) + ' V' + (y + 40 * k) + ' M' + (x - 14 * k) + ',' + (y + 23 * k) + ' H' + (x + 14 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x - 11 * k) + ',' + (y + 62 * k) + ' M' + x + ',' + (y + 40 * k) + ' L' + (x + 11 * k) + ',' + (y + 62 * k), INK, 5); }
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function poly(d, c) { return '<path d="' + d + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function toy(x, y) { return ball(x, y + 14, 28, '#f87171') + ball(x, y - 22, 14, '#fed7aa') + path('M' + (x - 6) + ',' + (y - 24) + ' V' + (y - 22) + ' M' + (x + 6) + ',' + (y - 24) + ' V' + (y - 22), INK, 3); }
  function man(x, col) { return ball(x, 34, 9, '#fed7aa') + path('M' + x + ',45 V72', col || INK, 6); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(toy(90, 58) + sep(138) + big(270, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figG = centred(rect(58, 40, 50, 50, '#fcd34d') + ball(83, 65, 5, RD) + sep(128) + ball(178, 64, 32, '#fcd34d') + ball(178, 64, 18, '#f8fafc') + ball(178, 64, 5, RD), 66);
  var figBase = centred(man(88) + path('M88,72 L64,100 M88,72 L112,100', INK, 6) + sep(136) + rect(158, 40, 14, 46, '#fcd34d', 7) + rect(200, 40, 14, 46, '#fcd34d', 7) + path('M156,34 H216 V92 H156 V36', BL, 3), 61);
  var figLine = centred(path('M50,102 H138', INK, 4) + poly('M72,100 L104,100 L118,40 L86,34', '#fcd34d') + ball(95, 68, 5, RD) + path('M95,74 V98', RD, 4) + sep(158) + path('M172,102 H260', INK, 4) + poly('M176,100 L202,100 L260,34 L234,34', '#fcd34d') + ball(218, 67, 5, RD) + path('M218,74 V98', RD, 4), 45);

  /* learning part 2 */
  var figStable = centred(path('M52,46 Q96,140 140,46', INK, 5) + ball(96, 83, 9, '#60a5fa') + sep(160) + toy(206, 58), 58);
  var figUnstable = centred(path('M52,102 H124', INK, 4) + poly('M88,99 L82,84 V34 H94 V84', '#facc15') + sep(144) + path('M160,96 Q204,6 248,96', INK, 5) + ball(204, 41, 9, '#60a5fa'), 50);
  var figNeutral = centred(path('M52,98 H198', INK, 5) + ball(86, 78, 17, '#60a5fa') + '<circle cx="158" cy="78" r="17" fill="none" stroke="' + GY + '" stroke-width="3"/>', 75);

  /* learning part 3 */
  var figWide = centred(path('M50,102 H128', INK, 4) + rect(78, 28, 22, 72, '#fca5a5') + ball(89, 64, 5, RD) + sep(146) + path('M160,102 H268', INK, 4) + poly('M174,100 L254,100 L232,62 L196,62', '#86efac') + ball(214, 84, 5, RD), 41);
  var figUse = centred(rect(56, 62, 88, 22, '#f87171', 8) + ball(76, 90, 9, INK) + ball(124, 90, 9, INK) + sep(162) + rect(188, 34, 40, 10, '#60a5fa', 4) + path('M208,46 V78 M208,78 L180,98 M208,78 L236,98 M208,78 V100', INK, 5), 54);

  /* questions */
  var figC1 = card(rect(52, 26, 12, 78, '#cbd5e1') + man(80) + path('M80,72 V102', INK, 6) + path('M80,72 L104,88', INK, 6) + sep(126) + big(264, 84, '?', RED, 54), 126);
  var figC2 = card(path('M50,102 H150', GY, 4) + man(100) + path('M100,72 V100', INK, 6) + path('M54,74 Q100,46 146,74', '#a16207', 5) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP1 = card(path('M52,102 H132', INK, 4) + poly('M74,100 L104,100 L116,32 L88,28', '#e2e8f0') + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 72, 34, 6, '#a16207', 2) + path('M60,80 V102 M86,80 V102 M58,70 V40', '#a16207', 4) + ball(74, 32, 8, '#fed7aa') + path('M74,42 V66 H106 V102', INK, 6) + sep(130) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card(path('M50,92 H150', '#a16207', 6) + rect(78, 58, 48, 18, '#fb923c', 9) + ball(132, 52, 10, '#fb923c') + path('M80,62 Q56,58 60,36', '#fb923c', 6) + path('M88,76 V88 M116,76 V88', INK, 4) + sep(170) + big(286, 84, '?', RED, 54), 126);
  var figP4 = card(rect(62, 34, 48, 64, '#fcd34d') + ball(86, 66, 5, RD) + sep(134) + path('M150,102 H232', INK, 4) + '<g transform="rotate(37 210 100)">' + rect(162, 36, 48, 64, '#fcd34d') + '</g>' + sep(272) + big(332, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(54, 38, 26, 52, '#94a3b8', 4) + rect(82, 58, 72, 12, '#a16207', 4) + sep(174) + big(288, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 24, 52, 78, '#d6a36c', 4) + rect(110, 44, 18, 14, '#fcd34d', 2) + rect(110, 72, 26, 14, '#fcd34d', 2) + sep(158) + big(280, 84, '?', RED, 54), 126);
  var figA2 = card(ball(84, 64, 28, '#fff') + path('M84,46 V64 L98,72', INK, 4) + sep(130) + ball(178, 64, 28, '#fff') + path('M178,46 V64 L164,76', INK, 4) + sep(224) + big(308, 84, '?', RED, 54), 126);
  var figA3 = card(man(86) + path('M86,72 V102 M86,72 L108,84 L98,98 M62,56 H110', INK, 5) + sep(134) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M50,102 H118', INK, 4) + rect(66, 38, 36, 62, '#fcd34d') + ball(84, 68, 5, RD) + path('M84,75 V98', RD, 4) + sep(136) + tick(168, 62) + sep(200) + toy(244, 58), 39);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-stability',
    version: 1,
    minutes: 45,
    summary: q('Đường thẳng đứng từ trọng tâm còn rơi trong mặt chân đế thì đứng. Đế rộng, trọng tâm thấp thì khó đổ.', 'A thing stands while the plumb line from its centre of gravity falls inside its base. Wide base, low centre: hard to topple.'),
    terms: [q('trọng tâm', 'centre of gravity'), q('mặt chân đế', 'base of support'), q('cân bằng bền', 'stable equilibrium'), q('cân bằng không bền', 'unstable equilibrium')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV3', verified: '2026-12-27', title: q('Con lật đật là ví dụ cho loại cân bằng nào?', 'Which kind of balance is a roly-poly toy? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=lp57MvoK5XM' },
      { kind: 'video', lang: 'en', source: 'SahiTutor', verified: '2026-12-27', title: q('Vì sao vật nghiêng không phải lúc nào cũng đổ? (tiếng Anh)', 'Why don’t leaning objects always tip over?'), url: 'https://www.youtube.com/watch?v=t0YEIjDs1Mg' }
    ],
    steps: {
      hook: {
        scenario: q('Ấn con lật đật nằm xuống sàn rồi buông tay. Nó bật dậy, lắc lư vài cái rồi đứng thẳng, cười toe. Làm lại trăm lần cũng thế. Bên trong không có pin.', 'Press a roly-poly toy down flat and let go. It springs up, rocks a few times and stands there grinning. Try it a hundred times. There is no battery inside.'),
        prompt: q('Cái gì dựng nó dậy?', 'What stands it up?'),
        figure: { svg: figHook, alt: q('Con lật đật đứng.', 'A roly-poly toy standing.') },
        options: [
          { text: q('Lò xo giấu trong bụng', 'A spring hidden in its tummy') },
          { text: q('Nam châm dưới sàn nhà', 'A magnet under the floor') },
          { text: q('Cục nặng ở đáy muốn xuống thấp', 'A heavy lump at the bottom wanting to sink') }
        ],
        answer: 2,
        reveal: q('Đáy lật đật tròn và có một cục rất nặng. Khi nó nằm nghiêng, cục nặng bị nhấc lên cao hơn. Trọng lực kéo cục ấy xuống chỗ thấp nhất, mà chỗ thấp nhất chính là lúc con lật đật đứng thẳng. Trọng lực vốn làm mọi thứ ngã, ở đây lại dựng nó dậy.', 'The toy has a round bottom with a very heavy lump inside. Laid over, the lump is lifted higher. Gravity pulls it to its lowest place, and that is exactly when the toy stands upright. Gravity, which makes most things fall, here stands it up.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-stability/tilt-lab',
        tasks: [
          { id: 'p10sb-t1', auto: true, text: q('Mở Đẩy nhẹ một cái. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A little push. Get 4 cases right on the first guess.') },
          { id: 'p10sb-t2', auto: true, text: q('Mở Vững hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Firm or not. Get 4 cases right on the first guess.') },
          { id: 'p10sb-t3', auto: false, text: q('Gác cây thước nằm ngang trên hai ngón trỏ, chụm từ từ hai ngón lại. Chúng gặp nhau ở đâu? Thử xong thì đánh dấu.', 'Rest a ruler on your two pointing fingers and slowly bring them together. Where do they meet? Try, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Rơi vào trong chân hay ra ngoài', 'Inside the feet or outside'), items: [
              { svg: figG, alt: q('Hình vuông và vành khuyên, mỗi hình có chấm đỏ.', 'A square and a ring, each with a red dot.'), text: q('Trọng lực kéo mọi phần, nhưng coi như đặt tại **trọng tâm**. Ở chiếc nhẫn, điểm ấy nằm giữa **chỗ trống**.', 'Gravity pulls every part, yet acts as if at the **centre of gravity**. In a ring that is in **empty space**.') },
              { svg: figBase, alt: q('Người đứng dang chân; khung xanh bao hai bàn chân.', 'A person with feet apart; a blue frame round both feet.'), text: q('**Mặt chân đế** là vùng bao quanh mọi chỗ chạm đất, gồm cả khoảng ở giữa hai bàn chân.', 'The **base of support** is the area round all points of contact, with the gap between your feet included.') },
              { svg: figLine, alt: q('Khối nghiêng ít còn đứng, khối nghiêng nhiều bị đổ.', 'A block tilted a little stands; tilted a lot, it falls.'), text: q('Thả một đường thẳng đứng từ trọng tâm. Rơi **trong** mặt chân đế: đứng. Rơi **ra ngoài**: đổ.', 'Drop a plumb line from the centre. If it lands **inside** the base it stands. **Outside**, it falls.') }
          ] },
          { type: 'check', question: mc('p10sb-c1', 'predict',
            q('Đứng nghiêng cạnh tường, ép vai và một bàn chân sát vào tường. Giờ nhấc chân kia lên. Con đứng được không?', 'Stand sideways to a wall, shoulder and one foot pressed to it. Now lift the other foot. Can you stay up?'),
            [
              [q('Được, vì có tường giữ giúp', 'Yes, the wall helps to hold you'), q('Tường chỉ đẩy ra được. Nó có kéo con lại không?', 'A wall can just push. Can it pull you back?')],
              [q('Không, con ngã về phía xa tường', 'No, you fall away from the wall'), q('Trọng tâm không dời được lên trên bàn chân sát tường.', 'Your centre cannot shift over the foot by the wall.'), true],
              [q('Được, miễn là chân đủ khoẻ', 'Yes, if your leg is strong enough'), q('Lực sĩ thử thì có khác không? Con làm rồi xem.', 'Would a weightlifter do better? Try it.')],
              [q('Không, tường sẽ hút con dính vào', 'No, the wall sucks you in'), q('Tường gạch có hút được người không?', 'Can a brick wall suck people in?')]
            ],
            q('Bình thường nhấc một chân là hông con tự lệch sang bên kia mà con không hay. Bức tường chặn mất động tác ấy.', 'Usually when you lift a foot your hips slide the other way without you noticing. The wall blocks that move.'),
            { svg: figC1, alt: q('Người đứng sát tường, nhấc một chân.', 'A person by a wall lifting a foot.') }) },
          { type: 'chain', title: q('Ba kiểu nằm yên', 'Three ways of being at rest'), items: [
              { svg: figStable, alt: q('Viên bi trong bát và con lật đật.', 'A marble in a bowl and a roly-poly.'), text: q('**Bền**: đẩy lệch thì trọng tâm **lên cao**, trọng lực kéo nó về chỗ cũ.', '**Stable**: pushed aside, the centre **rises**, and gravity brings it back.') },
              { svg: figUnstable, alt: q('Bút chì đứng mũi và viên bi trên đỉnh dốc.', 'A pencil on its tip and a marble on a dome.'), text: q('**Không bền**: đẩy lệch thì trọng tâm **hạ xuống**, trọng lực kéo nó đi xa thêm.', '**Unstable**: pushed aside, the centre **drops**, and gravity takes it further away.') },
              { svg: figNeutral, alt: q('Quả bóng lăn sang chỗ khác trên sàn phẳng.', 'A ball rolling to another spot on a level floor.'), text: q('**Phiếm định**: đẩy đi đâu trọng tâm vẫn **cao như thế**, nên nó ở luôn chỗ mới.', '**Neutral**: wherever it goes the centre stays at **that height**, so it settles in the new spot.') }
          ] },
          { type: 'check', question: mc('p10sb-c2', 'explain',
            q('Người đi trên dây cầm cây sào dài, hai đầu trĩu xuống. Cây sào giúp gì?', 'A tightrope walker carries a long pole that droops at both ends. How does it help?'),
            [
              [q('Hai đầu sào tựa được vào không khí', 'Its ends can rest on the air'), q('Không khí có đỡ nổi một cái sào đứng yên không?', 'Can air hold up a still pole?')],
              [q('Cây sào làm người ấy nhẹ đi', 'It makes the walker lighter'), q('Cầm thêm đồ thì tổng trọng lượng tăng hay giảm?', 'Does carrying more make you heavier or lighter?')],
              [q('Người ngả chậm hơn nên kịp chỉnh', 'They tip more slowly and have time to correct'), q('Khối lượng ở xa thì khó xoay.', 'Mass far out is hard to turn.'), true],
              [q('Sào chỉ để chào khán giả', 'It is just for greeting the crowd'), q('Vậy sao bỏ sào ra thì họ khó đi hơn hẳn?', 'Then why is it so much harder without it?')]
            ],
            q('Hai đầu trĩu còn kéo trọng tâm chung xuống thấp hơn. Người biểu diễn luôn có dây bảo hộ hoặc lưới, và tập nhiều năm.', 'The drooping ends also pull the shared centre lower. Performers use a safety line or a net, and train for years.'),
            { svg: figC2, alt: q('Người đi trên dây với cây sào cong.', 'A tightrope walker with a drooping pole.') }) },
          { type: 'chain', title: q('Muốn khó đổ thì làm sao', 'How to be hard to topple'), items: [
              { svg: figWide, alt: q('Cột cao hẹp và khối thấp rộng.', 'A tall narrow post and a low wide block.'), text: q('**Đế rộng, trọng tâm thấp**: phải nghiêng nhiều mới đổ. Góc ấy: **tan α = nửa đáy : độ cao trọng tâm**.', '**Wide base, low centre**: it takes a big tilt. That angle: **tan α = half the base : height of the centre**.') },
              { svg: figUse, alt: q('Xe thấp và ghế có chân xoè.', 'A low car and a chair with splayed legs.'), text: q('Xe đua làm **thấp và rộng**. Ghế xoay xoè **năm chân**. Tàu thuỷ xếp hàng nặng ở **đáy**.', 'Racing cars are **low and wide**. Swivel chairs spread **five legs**. Ships load heavy goods at the **bottom**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi vật cứng và sàn không lún. Đất mềm hay vật cong oằn thì có thể đổ sớm hơn nhiều.', 'Here things are rigid and floors do not sink. On soft soil, or if a thing bends, it may topple much sooner.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đường thẳng đứng từ trọng tâm đang rơi trong hay ngoài mặt chân đế?', 'Ask: does the plumb line from the centre fall inside or outside the base?') },
        keyPoints: [
          { svg: figLine, alt: q('Rơi trong đế thì đứng.', 'Inside the base, it stands.'), text: q('Ra khỏi mép là đổ.', 'Past the edge, it falls.') },
          { svg: figStable, alt: q('Lệch mà lên cao thì tự về.', 'If a shift lifts it, it returns.'), text: q('Đó là cân bằng bền.', 'That is stable balance.') },
          { svg: figWide, alt: q('Đế rộng, trọng tâm thấp.', 'Wide base, low centre.'), text: q('Càng vậy càng khó đổ.', 'The more so, the harder to topple.') }
        ],
        links: [
          { lesson: 'p10-moment', note: q('Con đã biết trọng lượng cũng làm vật quay. Vật đổ chính là lúc moment của trọng lượng quay nó ra khỏi chân.', 'You know that weight can turn things too. Toppling is just the moment of the weight turning a thing off its base.') },
          { lesson: 'p10-weight-tension', note: q('Ở đó con đã đặt trọng lượng vào trọng tâm. Bài này dùng điểm ấy để đoán vật đứng hay đổ.', 'There you placed the weight at the centre of gravity. This lesson uses that point to tell standing from falling.') }
        ]
      },
      practice: {
        questions: [
          mc('p10sb-p1', 'find-error',
            q('Một bạn viết: “Vật đã nghiêng thì sớm muộn cũng đổ. Tháp Pisa còn đứng là nhờ đất dính chặt.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Whatever leans will topple. The Tower of Pisa stands because the soil glues it.” Where is the slip?'),
            [
              [q('Tháp Pisa thật ra đứng thẳng, ảnh bị méo', 'The tower is upright; photos are bent'), q('Du khách tới tận nơi có thấy nó nghiêng không?', 'Do visitors on the spot see it lean?')],
              [q('Tháp được xây bằng vật liệu rất nhẹ', 'The tower is made of very light stuff'), q('Tháp bằng đá, nặng cả vạn tấn. Đá có nhẹ không?', 'It is stone, over ten thousand tonnes. Is that light?')],
              [q('Vật nghiêng luôn vững hơn vật thẳng', 'A leaning thing is always firmer'), q('Con thử nghiêng cái ly dần dần xem.', 'Tilt a glass little by little and see.')],
              [q('Trọng tâm còn ở trên phần chân thì vẫn đứng', 'It stands while its centre is above the base'), q('Nghiêng bao nhiêu không quan trọng bằng rơi vào đâu.', 'Where the line falls matters more than the lean.'), true]
            ],
            q('Cái lo ở Pisa là đất mềm lún thêm và đá bị ép vỡ. Tháp từng nghiêng khoảng 5,5 độ; người ta móc bớt đất ở phía cao để nó ngả lại một ít.', 'The worry at Pisa is soft soil sinking further and stone being crushed. It once leaned about 5.5 degrees; soil was dug out on the high side so that it tipped back a little.'),
            { svg: figP1, alt: q('Một cái tháp nghiêng.', 'A leaning tower.') }),
          mc('p10sb-p2', 'what-if',
            q('Ngồi trên ghế, lưng thẳng, bàn chân ở phía trước ghế. Nếu không được chồm người, không rút chân về thì đứng dậy nổi không?', 'You sit upright on a chair with your feet out in front. What if you must rise without leaning forward or drawing your feet back?'),
            [
              [q('Dễ, chỉ cần đạp chân mạnh hơn', 'Easy, just push harder'), q('Đạp mạnh thì người bay về phía nào?', 'Push hard, and which way would you go?')],
              [q('Được, nhưng phải đếm tới ba', 'Yes, but you must count to three'), q('Đếm thì trọng tâm có dời đi không?', 'Does counting shift your centre?')],
              [q('Không, dù chân khoẻ tới đâu', 'No, however strong your legs are'), q('Trọng tâm nằm trên ghế, còn chỗ đỡ là bàn chân.', 'Your centre is over the chair, while the support is your feet.'), true],
              [q('Được, nếu ghế đủ nặng', 'Yes, if the chair is heavy enough'), q('Ghế có đẩy con về phía trước không?', 'Does the chair push you forward?')]
            ],
            q('Ông bà khó đứng dậy cũng hay vì vậy. Mách ông bà: rút chân về sát ghế, chồm tới trước, rồi mới đứng; ghế có tay vịn thì càng tốt.', 'That is often why grandparents struggle to rise. Tell them: draw the feet back, lean forward, then stand; a chair with arms is better still.'),
            { svg: figP2, alt: q('Người ngồi ghế, bàn chân ở phía trước.', 'A person on a chair, feet in front.') }),
          mc('p10sb-p3', 'explain',
            q('Mèo đi trên bờ rào hẹp. Thân vừa lệch sang phải thì đuôi hất ngay sang trái. Để làm gì?', 'A cat walks along a narrow fence. As its body slips right, its tail flicks left. What for?'),
            [
              [q('Để đập vào gió, lấy gió đẩy mình thẳng lại như cũ', 'To slap the wind and let the wind push it upright'), q('Trong nhà không có gió thì mèo có làm vậy không?', 'Does a cat indoors do it with no wind?')],
              [q('Để trọng tâm chung về lại trên bờ rào', 'To bring the shared centre back over the fence'), q('Đuôi nhẹ nhưng vươn xa thì cũng kéo được.', 'A tail is light, but far out it still counts.'), true],
              [q('Để báo cho con mèo khác biết đường mà tránh ra', 'To signal another cat to get out of the way'), q('Đi một mình thì đuôi nó có hất không?', 'Does the tail flick when it is alone?')],
              [q('Để đuôi khỏi bị vướng vào các thanh rào bên dưới', 'To keep the tail from catching on the bars below'), q('Sao nó luôn hất về phía ngược lại?', 'Why is it always to the opposite side?')]
            ],
            q('Con dang tay khi đi trên bờ gạch cũng là vậy. Khỉ, sóc, chuột đều dùng đuôi làm cây sào.', 'You do it too when you spread your arms on a kerb. Monkeys, squirrels and mice all use the tail as a pole.'),
            { svg: figP3, alt: q('Mèo đi trên bờ rào, đuôi vểnh.', 'A cat on a fence with its tail raised.') }),
          {
            id: 'p10sb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Khối gỗ đều đáy rộng 30 cm, cao 40 cm. Nghiêng nó quanh một cạnh đáy tới lúc sắp đổ. Khi ấy trọng tâm cách sàn bao nhiêu cm?', 'A uniform wooden block is 30 cm wide and 40 cm tall. Tilt it about a bottom edge until it is just about to topple. How many cm above the floor is its centre then?'),
            figure: { svg: figP4, alt: q('Khối gỗ đứng thẳng và khối gỗ nghiêng.', 'A block upright and a block tilted.') },
            answer: 25, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 20, feedback: q('Đó là lúc khối gỗ còn đứng thẳng. Khi nghiêng, trọng tâm lên hay xuống?', 'That is while it stands upright. Tilting, does the centre go up or down?') },
              { value: 50, feedback: q('Đó là cả đường chéo. Trọng tâm nằm ở đâu trên đường chéo ấy?', 'That is the whole diagonal. Where on it is the centre?') }
            ],
            wrongFeedback: q('Sắp đổ là khi trọng tâm nằm ngay trên cạnh đang tựa.', 'It is about to topple when the centre is right above the edge.'),
            hint: q('Nửa đáy 15, nửa cao 20: dùng Pythagoras.', 'Half the base 15, half the height 20: use Pythagoras.'),
            explain: q('15² + 20² = 625 nên khoảng cách là 25 cm. Lúc đầu trọng tâm cao 20 cm, vậy muốn lật thì phải nhấc nó lên cao hơn trước.', '15² + 20² = 625, so the distance is 25 cm. At first the centre was 20 cm up, so to topple it you must first lift it higher.')
          },
          {
            id: 'p10sb-p5', type: 'order', kind: 'predict',
            prompt: q('Tìm trọng tâm của một tấm bìa hình con cá. Xếp lại cho đúng thứ tự.', 'Find the centre of gravity of a fish-shaped card. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đục hai lỗ ở hai chỗ gần mép', 'Punch two holes near the rim') },
              { text: q('Treo ở lỗ đầu, kẻ theo dây dọi', 'Hang it by the first hole and trace the plumb line') },
              { text: q('Đổi sang lỗ kia, kẻ thêm đường nữa', 'Switch to the other hole and trace another line') },
              { text: q('Đỡ bìa bằng ngón tay ở chỗ giao', 'Balance the card on a finger where they cross') }
            ],
            wrongFeedback: q('Phải có gì rồi mới treo được? Một đường kẻ đã đủ chỉ ra một điểm chưa?', 'What do you need before hanging? Does a single line fix a point?'),
            hint: q('Đục lỗ, kẻ đường đầu, kẻ đường sau, thử.', 'Punch, trace the first, trace the second, test.'),
            explain: q('Treo yên thì trọng tâm luôn nằm ngay dưới chỗ treo. Hai đường gặp nhau ở đâu thì nó ở đó.', 'Hanging still, the centre is always right below the hook. Where the two lines meet, there it is.')
          },
          mc('p10sb-p6', 'compute',
            q('Đầu búa nặng 900 g, cán búa nặng 300 g. Tâm đầu búa và tâm cán cách nhau 24 cm. Trọng tâm cả cây búa cách tâm đầu búa bao nhiêu?', 'A hammer head has a mass of 900 g and the handle 300 g. Their centres are 24 cm apart. How far is the centre of the whole hammer from that of the head?'),
            [
              [q('6 cm', '6 cm'), q('900 × 6 bằng 300 × 18.', '900 × 6 equals 300 × 18.'), true],
              [q('12 cm', '12 cm'), q('Chính giữa chỉ đúng khi hai phần nặng bằng nhau.', 'The middle is right just for equal masses.')],
              [q('18 cm', '18 cm'), q('Trọng tâm nghiêng về phía nặng hay phía nhẹ?', 'Does it sit nearer the heavy or the light part?')],
              [q('3 cm', '3 cm'), q('900 : 300 là tỉ số khối lượng. Hai đoạn cộng lại phải bằng mấy?', '900 : 300 is the ratio of masses. What must the two parts add up to?')]
            ],
            q('Vì thế đỡ búa thăng bằng trên một ngón tay thì phải đỡ gần đầu búa.', 'So to balance a hammer on a finger you must hold it near the head.'),
            { svg: figP6, alt: q('Cây búa nằm ngang.', 'A hammer lying flat.') })
        ]
      },
      apply: {
        intro: q('Cái tủ có ngăn kéo, giờ đi ngủ, và trò đứng một chân.', 'The chest of drawers, bedtime, and standing on a single leg.'),
        questions: [
          mc('p10sb-a1', 'real-world',
            q('Bé ba tuổi kéo các ngăn tủ ra làm bậc thang, leo lấy đồ chơi trên nóc tủ. Nhà mình nên làm gì trước hết?', 'A three-year-old pulls out the drawers as steps to reach a toy on top of the chest. What should the family do first?'),
            [
              [q('Bắt chặt tủ vào tường, rồi cất đồ chơi xuống chỗ thấp', 'Fix the chest to the wall, then keep toys down low'), q('Ngăn kéo và bé cùng kéo trọng tâm ra trước chân tủ.', 'Drawers and child both pull the centre out past the feet.'), true],
              [q('Kê tủ lên mấy viên gạch để bé không với tới nữa', 'Raise the chest on bricks so the child cannot reach'), q('Tủ cao thêm thì trọng tâm lên hay xuống?', 'On bricks, does the centre go up or down?')],
              [q('Để thêm thùng nặng trên nóc cho tủ đứng đầm hơn', 'Put a heavy box on top so it stands firmer'), q('Nặng ở trên cao thì dễ đổ hay khó đổ?', 'Is weight up high steadier or tippier?')],
              [q('Thôi kệ, tủ gỗ nặng thế thì bé kéo sao nổi', 'Never mind, a child cannot pull such a heavy chest'), q('Bé có cần nhấc cả cái tủ lên không?', 'Does the child need to lift the whole chest?')]
            ],
            q('Tủ, kệ sách, tivi đổ đè trúng trẻ nhỏ là tai nạn có thật. Đồ nặng để ngăn dưới, mỗi lần mở một ngăn, và nhờ người lớn bắt vít.', 'Chests, bookcases and TVs falling on small children is a real accident. Keep heavy things in the bottom drawers, open them one at a time, and ask an adult to fix it to the wall.'),
            { svg: figA1, alt: q('Tủ có hai ngăn kéo mở ra.', 'A chest with two drawers open.') }),
          mc('p10sb-a2', 'connect',
            q('Lỡ thức khuya một hôm, An hôm sau lại ngủ đúng giờ. Bình thì lỡ một hôm là khuya dần cả tuần. Giống ý nào?', 'After staying up late just once, An is back on time the next day. Binh slips once and gets later all week. Which idea is that like?'),
            [
              [q('Trọng tâm nằm ở chỗ trống', 'A centre of gravity in empty space'), q('Có chỗ nào rỗng trong chuyện này không?', 'Is anything hollow in this story?')],
              [q('Cây sào làm người ngả chậm', 'A pole that slows the tipping'), q('Có ai cầm thêm thứ gì để giữ mình không?', 'Does anyone hold something to steady themselves?')],
              [q('Phóng to thì góc đổ y nguyên', 'Scaling up keeps the angle'), q('An và Bình có khác nhau về cỡ không?', 'Do An and Binh differ in size?')],
              [q('Cân bằng bền và không bền', 'Stable and unstable balance'), q('Một bên tự về, một bên càng lúc càng xa.', 'For the first a slip heals, for the second it grows.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: viên bi không tự đổi được cái bát, còn thói quen thì sửa được. Thiếu ngủ kéo dài thì nói với bố mẹ.', 'The picture breaks at one point: a marble cannot reshape its bowl, but habits can be mended. If you keep sleeping badly, tell your parents.'),
            { svg: figA2, alt: q('Hai chiếc đồng hồ chỉ giờ khác nhau.', 'Two clocks showing different times.') }),
          {
            id: 'p10sb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Con đứng một chân cứ ngã hoài, chắc tại chân con yếu.” Con giải thích sao?', 'Your little brother says: “I keep falling when I stand on a single leg. My leg must be weak.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Người đứng một chân, dang tay.', 'A person on a single leg, arms spread.') },
            points: [
              q('Chỗ đỡ chỉ còn một bàn chân.', 'The support is just a single foot.'),
              q('Trọng tâm phải ở ngay trên bàn chân ấy.', 'The centre must be right above that foot.'),
              q('Dang tay, lệch hông để chỉnh lại.', 'Spread the arms and shift the hips to correct.')
            ],
            model: q('Chân em đâu có yếu. Đứng hai chân thì chỗ đỡ rộng cả khoảng giữa. Co một chân, chỗ đỡ chỉ còn một bàn chân, nên trọng tâm phải ở ngay trên đó. Em lệch hông sang một chút, dang hai tay ra, mắt nhìn một điểm. Tập vài hôm là đứng được.', 'Your leg is not weak. On two feet the support covers all the space between. Lift a foot and the support is a single foot, so your centre must be right above it. Shift your hips a little, spread your arms and look at a fixed point. A few days of practice will do it.'),
            explain: q('Nhắm mắt lại thì khó hơn hẳn, vì mắt và tai trong cũng giúp giữ thăng bằng. Nhà có ông bà thì để đèn sáng lối đi ban đêm.', 'With eyes shut it is far harder, as the eyes and the inner ear help balance too. If grandparents live with you, keep the hallway lit at night.')
          }
        ],
        mission: q('Làm lật đật: rửa sạch nửa vỏ trứng, ấn một cục đất nặn vào đáy, cắm que tăm gắn cờ giấy. Đẩy nó nghiêng rồi buông. Sau đó dời đất nặn lên cao dần: tới đâu thì nó hết đứng dậy?', 'Make a roly-poly: wash half an eggshell, press a lump of modelling clay into the bottom, and stick in a toothpick with a paper flag. Tilt it and let go. Then move the clay up little by little: when does it stop standing up?')
      },
      review: {
        cards: [
          { id: 'p10sb-r1', front: q('Mặt chân đế là gì?', 'What is the base of support?'), back: q('Vùng bao quanh mọi chỗ vật chạm đất.', 'The area round all the points touching the ground.') },
          { id: 'p10sb-r2', front: q('Khi nào vật bị đổ?', 'When does a thing topple?'), back: q('Khi đường thẳng đứng từ trọng tâm ra khỏi mặt chân đế.', 'When the plumb line from its centre leaves the base.') },
          { id: 'p10sb-r3', front: q('Cân bằng bền là sao?', 'What is stable balance?'), back: q('Lệch đi thì trọng tâm lên cao, nên nó tự về.', 'A shift lifts the centre, so it comes back.') },
          { id: 'p10sb-r4', front: q('Làm sao cho vật khó đổ?', 'How do you make a thing hard to topple?'), back: q('Đế rộng ra, trọng tâm thấp xuống.', 'Widen the base and lower the centre.') },
          { id: 'p10sb-r5', front: q('Trọng tâm có thể nằm ngoài vật không?', 'Can the centre lie outside the material?'), back: q('Có, như ở giữa chiếc nhẫn.', 'Yes, as in the middle of a ring.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
