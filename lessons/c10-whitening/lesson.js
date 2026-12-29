/* Lesson: c10-whitening — Tẩy trắng răng: phân tử màu có dãy liên kết đôi, hydrogen peroxide là chất oxi hoá, an toàn cho người dưới 18 (Hoá 10, oxi hoá – khử, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-whitening/shade-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  var ST = '#d6a35c', CR = '#fef3c7';
  function tooth(x, y, k, c) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return '<path d="M' + p(-24, -26) + ' Q' + p(-12, -38) + ' ' + p(0, -29) + ' Q' + p(12, -38) + ' ' + p(24, -26) + ' Q' + p(30, -4) + ' ' + p(20, 12) + ' Q' + p(18, 38) + ' ' + p(10, 40) + ' Q' + p(5, 36) + ' ' + p(0, 18) + ' Q' + p(-5, 36) + ' ' + p(-10, 40) + ' Q' + p(-18, 38) + ' ' + p(-20, 12) + ' Q' + p(-30, -4) + ' ' + p(-24, -26) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ar(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7) + ',' + (y + 6), c, 4); }
  function cup(x, y) { return '<path d="M' + (x - 16) + ',' + (y - 14) + ' H' + (x + 16) + ' L' + (x + 11) + ',' + (y + 16) + ' H' + (x - 11) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="4"/>'; }
  var figHook = q2(tooth(104, 60, 1, WH) + '<path d="M82,38 Q96,30 112,40 Q104,56 88,52 Z" fill="' + ST + '"/>');

  /* learning part 1 */
  var figTooth = mid(tooth(104, 60, 1.1, WH) + tooth(104, 60, 0.68, '#fde68a') + rect(101, 50, 6, 20, RD, 3));
  var figStain = mid(cup(74, 62) + ar(96, 62, 14, INK) + tooth(134, 60, 0.7, '#ead2a4') + ball(126, 48, 3, '#92400e') + ball(138, 44, 3, '#92400e') + ball(134, 58, 3, '#92400e'));
  var figChain = mid(path('M56,72 L72,48 L88,72 L104,48 L120,72 L136,48 L152,72', '#92400e', 5) + path('M64,72 L74,58 M96,72 L106,58 M128,72 L138,58', '#92400e', 4));

  /* learning part 2 */
  var figPeroxide = mid(ball(90, 62, 14, RD) + ball(118, 62, 14, RD) + ball(74, 80, 8, WH) + ball(134, 44, 8, WH));
  var figCut = mid(path('M56,70 L70,50 L84,70 M124,70 L138,50 L152,70', GY, 5) + ball(104, 60, 10, RD) + path('M94,38 L88,28 M114,38 L120,28 M94,84 L88,94 M114,84 L120,94', OR, 4));
  var figGel = mid(rect(56, 38, 34, 50, '#a7f3d0', 6) + ar(96, 62, 12, INK) + tooth(134, 60, 0.7, WH) + ball(66, 52, 4, RD) + ball(78, 64, 4, RD) + ball(68, 76, 4, RD));

  /* learning part 3 */
  var figMade = mid(tooth(76, 60, 0.72, WH) + rect(118, 34, 22, 54, SB, 4) + path('M112,28 L148,94', RD, 7));
  var figSour = mid(ball(78, 60, 22, YL) + path('M78,42 V78 M62,52 L94,68 M62,68 L94,52', WH, 3) + tooth(130, 60, 0.62, '#fde68a') + path('M118,30 L144,30', RD, 5));

  /* questions */
  var figC1 = q2(tooth(76, 60, 0.7, '#fde68a') + tooth(130, 60, 0.7, '#fde68a') + path('M118,32 H142', OR, 5));
  var figC2 = q2(tooth(78, 60, 0.72, WH) + rect(114, 44, 32, 44, SB, 3) + rect(120, 54, 12, 12, WH, 1) + rect(130, 70, 12, 12, WH, 1));
  var figP1 = q2(rect(58, 72, 90, 10, GN, 4) + rect(62, 54, 32, 18, WH, 1) + path('M70,54 V72 M78,54 V72 M86,54 V72', INK, 2) + ball(128, 46, 8, SB));
  var figP2 = q2(tooth(76, 60, 0.72, WH) + cup(130, 62));
  var figP3 = q2(rect(74, 40, 34, 60, '#92400e', 5) + rect(80, 58, 22, 22, WH, 1) + ball(130, 92, 8, DG) + path('M84,30 L80,22 M92,30 V20 M100,30 L104,22', BL, 3));
  var figP4 = q2(rect(80, 34, 48, 66, '#a7f3d0', 8) + rect(94, 22, 20, 12, INK, 2));
  var figP5 = ABC;
  var figP6 = q2(ball(74, 62, 14, RD) + ball(100, 62, 14, RD) + path('M118,46 H142 M118,62 H142 M118,78 H142', BL, 5));
  var figA1 = q2(ball(104, 60, 38, SK) + ball(90, 48, 4, INK) + ball(118, 48, 4, INK) + rect(86, 68, 36, 14, '#a7f3d0', 6));
  var figA2 = q2(rect(66, 50, 76, 22, DG, 4) + rect(82, 22, 44, 28, WH, 1) + path('M90,32 H118 M90,40 H118', INK, 3) + path('M80,76 V100 M90,76 V96 M100,76 V100 M110,76 V96 M120,76 V100 M130,76 V96', GY, 5));
  var figA3 = q2(rect(58, 28, 92, 68, SB, 3) + ball(82, 56, 12, SK) + ball(126, 56, 12, SK) + path('M76,60 Q82,66 88,60', INK, 3) + path('M120,62 H132', INK, 3));
  var figSummary = figCut;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-whitening',
    version: 1,
    minutes: 45,
    summary: q('Tẩy trắng răng là phản ứng oxi hoá: hydrogen peroxide ngấm vào răng, cắt phân tử màu thành đoạn ngắn không màu. Trẻ dưới 18 tuổi đừng tự làm.', 'Tooth whitening is oxidation: hydrogen peroxide slips into the tooth and cuts coloured molecules into colourless bits. Under 18, do not do it yourself.'),
    terms: [q('tẩy trắng răng', 'tooth whitening'), q('chất oxi hoá', 'oxidising agent'), q('hydrogen peroxide', 'hydrogen peroxide'), q('men răng', 'enamel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-27', title: q('Miếng dán trắng răng gây hại cho răng thế nào?', 'How can whitening strips harm teeth? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yy-mJVrCqfc' },
      { kind: 'video', lang: 'en', source: 'PureChem Concept', verified: '2026-12-27', title: q('Giải thích các chất tẩy trắng răng (tiếng Anh)', 'Teeth whitening chemicals explained'), url: 'https://www.youtube.com/watch?v=VTZ_jY5lKTo' }
    ],
    steps: {
      hook: {
        scenario: q('Bà ngoại uống trà bốn chục năm, răng có vệt nâu. Nha sĩ bôi lên một lớp gel trong, chờ. Không cạo, không chà, không sơn. Lau gel đi thì vệt nâu mờ hẳn. Lan nhìn miếng gòn lau gel: sạch trơn, không dính chút nâu nào.', 'Grandma has drunk tea for forty years and her teeth have brown marks. The dentist spreads on a clear gel and waits. No scraping, no scrubbing, no paint. The gel is wiped off and the marks have faded. Lan looks at the wiping cotton: clean, with no brown on it.'),
        prompt: q('Vệt nâu đã đi đâu?', 'Where did the brown mark go?'),
        figure: { svg: figHook, alt: q('Chiếc răng trắng có vệt nâu.', 'A white tooth with a brown mark.') },
        options: [
          { text: q('Tan ra rồi trôi xuống họng', 'It dissolved and was swallowed') },
          { text: q('Bị gel trắng phủ kín lên', 'White gel covered it over') },
          { text: q('Phần lớn còn đó, mà hết màu', 'Most is still there, without colour') }
        ],
        answer: 2,
        reveal: q('Phần lớn còn đó, mà hết màu. Gel không cuốn vết ố đi. Nó đổi chính những phân tử nâu thành phân tử nhỏ hơn, không màu. Giống như tờ giấy có chữ bị xé vụn: giấy còn, chữ thì hết. Người làm việc đó là một phản ứng oxi hoá.', 'Most is still there, without colour. The gel does not carry the stain away. It turns the brown molecules into smaller, colourless ones. Think of a page torn to bits: the paper is there, the words are gone. What does it is an oxidation reaction.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-whitening/shade-lab',
        tasks: [
          { id: 'c10wt-t1', auto: true, text: q('Mở Trắng hay ố. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whiter or stained. Get 4 cases right on the first guess.') },
          { id: 'c10wt-t2', auto: true, text: q('Mở Giữ răng an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after teeth. Get 4 cases right on the first guess.') },
          { id: 'c10wt-t3', auto: false, text: q('Đọc thành phần ống kem đánh răng ở nhà. Tìm một chất mài (silica hoặc calcium carbonate) và một chất chứa fluorine. Rồi đánh dấu.', 'Read the ingredients on your toothpaste. Find a polishing agent (silica or calcium carbonate) and one with fluorine. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Màu của răng', 'The colour of teeth'), items: [
              { svg: figTooth, alt: q('Răng cắt dọc: vỏ trắng, lớp vàng, tuỷ đỏ.', 'A cut tooth: white shell, yellow layer, red pulp.'), text: q('**Men răng** hơi trong. Bên dưới là **ngà răng** màu **vàng nhạt**. Vì vậy răng khoẻ **không trắng tinh**.', '**Enamel** is slightly see-through. Beneath it **dentine** is **pale yellow**. So healthy teeth are **not pure white**.') },
              { svg: figStain, alt: q('Ly trà, mũi tên và răng có chấm nâu.', 'A cup of tea, an arrow and a tooth with brown dots.'), text: q('Trà, cà phê, thuốc lá có **phân tử màu**. Chúng **bám lên men** rồi **ngấm dần** vào trong.', 'Tea, coffee and tobacco hold **coloured molecules**. They **cling to enamel** and **slowly soak in**.') },
              { svg: figChain, alt: q('Đường gấp khúc nâu có nhiều vạch đôi.', 'A brown zigzag with several double lines.'), text: q('Phân tử màu thường có **dãy liên kết đôi** xen kẽ rất dài. Dãy đó **hấp thụ ánh sáng**, nên có màu.', 'Coloured molecules often have a long run of alternating **double bonds**. That run **absorbs light**, giving colour.') }
          ] },
          { type: 'check', question: mc('c10wt-c1', 'predict',
            q('Ông nội có một răng sứ nằm giữa mấy răng thật, tất cả cùng ngả vàng nhạt. Nha sĩ tẩy trắng cả hàm. Cái răng sứ sẽ thế nào?', 'Grandpa has one porcelain tooth among real ones, all the same pale yellow. The dentist whitens the whole row. What happens to the porcelain one?'),
            [
              [q('Trắng nhất hàm', 'Whitest of all'), q('Sứ có chứa loại phân tử màu mà gel nhắm tới không?', 'Does porcelain hold the coloured molecules that gel attacks?')],
              [q('Giữ màu cũ', 'Keeps its old shade'), q('Màu của sứ là khoáng nung sẵn, gel không cắt được.', 'Porcelain gets its shade from fired minerals, which gel cannot cut.'), true],
              [q('Mềm như sáp', 'Soft as wax'), q('Sứ có tan trong nước oxy già không?', 'Does porcelain dissolve in peroxide?')],
              [q('Ghen với mấy răng bên cạnh nên tự nhổ mình ra, xách va li đi tìm một hàm răng khác hợp màu hơn', 'Jealous of its neighbours, it pulls itself out, packs a case and goes looking for a mouth that suits it'), q('Răng sứ có va li không?', 'Does a tooth own a suitcase?')]
            ],
            q('Vì vậy nha sĩ thường tẩy răng thật trước rồi mới chọn màu răng sứ.', 'So dentists usually whiten real teeth first and match the porcelain later.'),
            { svg: figC1, alt: q('Hai răng cùng màu vàng nhạt, răng sứ có gạch cam.', 'Two pale yellow teeth; an orange bar marks the porcelain one.') }) },
          { type: 'chain', title: q('Chất oxi hoá vào cuộc', 'The oxidiser steps in'), items: [
              { svg: figPeroxide, alt: q('Hai quả đỏ dính nhau, hai quả trắng nhỏ.', 'Two red balls joined, with two small white ones.'), text: q('**Hydrogen peroxide** có oxygen ở số oxi hoá **−1**. Nó dễ **nhận electron** để về **−2**: đó là **chất oxi hoá**.', '**Hydrogen peroxide** has oxygen at **−1**. It readily **takes electrons** to reach **−2**: it is an **oxidising agent**.') },
              { svg: figCut, alt: q('Quả đỏ ở giữa, dãy gấp khúc đứt làm hai.', 'A red ball in the middle of a zigzag broken in two.'), text: q('Nó lấy electron ở chỗ **liên kết đôi**. Dãy dài **đứt thành đoạn ngắn**, không còn hấp thụ ánh sáng thấy được.', 'It takes electrons at the **double bonds**. The long run **breaks into short pieces** that absorb no visible light.') },
              { svg: figGel, alt: q('Khối gel xanh có chấm đỏ, mũi tên tới răng.', 'Green gel with red dots and an arrow to a tooth.'), text: q('Gel thường dùng **carbamide peroxide**. Nó **thả từ từ** hydrogen peroxide, chừng **một phần ba** khối lượng.', 'Gels often use **carbamide peroxide**. It **slowly releases** hydrogen peroxide, about **a third** of its mass.') }
          ] },
          { type: 'check', question: mc('c10wt-c2', 'explain',
            q('Chị của Lan tẩy trắng răng ở phòng khám. Hai ngày đầu, uống nước đá là buốt lên tới óc. Vì sao?', 'Lan’s sister had her teeth whitened at a clinic. For two days iced water made them ache sharply. Why?'),
            [
              [q('Răng bị mỏng đi', 'Teeth got thinner'), q('Gel cắt phân tử màu hay cắt khoáng của răng?', 'Does the gel cut colour or mineral?')],
              [q('Nước đá lạnh hơn', 'The ice was colder'), q('Nước đá hôm nay có lạnh hơn tuần trước không?', 'Is ice colder this week than last?')],
              [q('Gel ngấm tới tuỷ', 'Gel reached the pulp'), q('Phân tử nhỏ len qua men và ngà, làm dây thần kinh nhạy lên.', 'Small molecules slip through enamel and dentine and make the nerve touchy.'), true],
              [q('Răng vừa mặc áo mới nên khó chịu với bất kì ai dám làm ướt áo trước khi đi dự tiệc', 'The teeth have new clothes on and get cross with anyone who dares to wet them before the party'), q('Răng có mặc áo không?', 'Do teeth wear clothes?')]
            ],
            q('Thường vài ngày là hết. Còn đau hơn hoặc kéo dài thì quay lại nha sĩ.', 'It usually fades in days. If it grows worse or lasts, go back to the dentist.'),
            { svg: figC2, alt: q('Chiếc răng trắng và ly nước đá.', 'A white tooth and a glass of iced water.') }) },
          { type: 'chain', title: q('Đừng tự làm', 'Do not do it yourself'), items: [
              { svg: figMade, alt: q('Răng và ống gel bị gạch đỏ.', 'A tooth and a gel tube crossed out in red.'), text: q('**Dưới 18 tuổi đừng tự tẩy trắng**. Gel đậm có thể làm **phỏng nướu**. Muốn làm phải có **nha sĩ** khám trước.', '**Under 18, do not whiten your own teeth**. Strong gel can **burn gums**. See a **dentist** first.') },
              { svg: figSour, alt: q('Quả chanh vàng và răng bị mất đỉnh.', 'A yellow lemon and a tooth with its top worn.'), text: q('**Chanh** ăn mòn men, **bột than** mài men. Men mỏng đi, ngà vàng lộ ra: răng **càng vàng hơn**.', '**Lemon** eats enamel and **charcoal** grinds it. With thinner enamel yellow dentine shows: teeth look **yellower**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ phân tử bị cắt làm đôi gọn gàng. Thật ra peroxide phản ứng ở nhiều chỗ và tạo ra nhiều mảnh khác nhau.', 'We draw one neat cut. In truth peroxide reacts in many places and leaves many kinds of pieces.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào lấy electron, chất nào mất electron, và vì sao mất electron thì hết màu?', 'Ask: what takes electrons, what loses them, and why does losing them end the colour?') },
        keyPoints: [
          { svg: figChain, alt: q('Dãy liên kết đôi dài tạo ra màu.', 'A long run of double bonds makes colour.'), text: q('Đứt dãy thì hết màu.', 'Break it and colour goes.') },
          { svg: figPeroxide, alt: q('Hydrogen peroxide là chất oxi hoá.', 'Hydrogen peroxide is an oxidising agent.'), text: q('Oxygen từ −1 về −2.', 'Oxygen goes from −1 to −2.') },
          { svg: figMade, alt: q('Dưới 18 tuổi đừng tự tẩy trắng.', 'Under 18, do not whiten at home.'), text: q('Răng thật vốn hơi ngà.', 'Real teeth are slightly ivory.') }
        ],
        links: [
          { lesson: 'c10-redox', note: q('Con đã biết chất oxi hoá nhận electron và số oxi hoá giảm xuống. Bài này cho thấy việc đó xoá được màu.', 'You know an oxidising agent takes electrons and its oxidation number falls. Here you see that it can erase colour.') }
        ]
      },
      practice: {
        questions: [
          mc('c10wt-p1', 'find-error',
            q('Bạn nói: “Kem đánh răng làm trắng có hạt mài. Cứ chà thật mạnh là răng vàng cỡ nào cũng trắng.” Nhầm ở đâu?', 'A friend says, “Whitening toothpaste has polishing grains. Scrub hard enough and any yellow tooth turns white.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chà bàn chải lên cửa kính có đổi màu tấm rèm phía sau không?', 'Does scrubbing a window change the curtain behind it?')],
              [q('Kem không có hạt nào', 'Paste has no grains'), q('Con thử xoa kem giữa hai ngón tay chưa?', 'Have you rubbed paste between your fingers?')],
              [q('Phải chà bằng nước nóng', 'Hot water is needed'), q('Nước nóng có làm hạt mài đi sâu hơn không?', 'Does hot water take grains deeper?')],
              [q('Hạt mài chỉ lấy vết bám ngoài mặt; màu nằm bên trong thì chà không tới, chà mạnh còn làm mòn răng', 'Grains take off marks on the surface; colour lying inside is out of reach, and hard scrubbing wears teeth down'), q('Ngoài mặt và bên trong là hai chuyện khác nhau.', 'On the surface and inside are two separate matters.'), true]
            ],
            q('Chải nhẹ, đủ hai phút, bàn chải lông mềm là được rồi.', 'Brush gently for a full two minutes with soft bristles. That is enough.'),
            { svg: figP1, alt: q('Bàn chải xanh và chấm kem.', 'A green toothbrush and a dab of paste.') }),
          mc('c10wt-p2', 'what-if',
            q('Vừa tẩy trắng răng xong, anh Hai ra quán uống liền hai ly trà đen đậm. Chuyện gì dễ xảy ra?', 'Straight after whitening, an older brother goes out and drinks two glasses of strong black tea. What is likely?'),
            [
              [q('Răng sáng thêm', 'Teeth get brighter'), q('Trà có cắt được phân tử màu không?', 'Does tea cut coloured molecules?')],
              [q('Trà mất màu', 'The tea fades'), q('Trên răng còn bao nhiêu gel để làm việc đó?', 'How much gel is left to do that?')],
              [q('Mau ố trở lại', 'Stains soon return'), q('Phân tử màu mới lại ngấm vào. Tẩy trắng không phải áo giáp.', 'New coloured molecules soak in. Whitening is no armour.'), true],
              [q('Răng say trà nên cười suốt một buổi, ai kể chuyện buồn tới đâu cũng không chịu ngậm miệng lại', 'The teeth get tipsy on tea and grin all afternoon, even through the saddest of stories'), q('Răng có biết say không?', 'Can teeth get tipsy?')]
            ],
            q('Nha sĩ hay dặn kiêng trà, cà phê, nước tương vài ngày đầu.', 'Dentists often say no tea, coffee or soy sauce for the first few days.'),
            { svg: figP2, alt: q('Chiếc răng trắng và ly trà nâu.', 'A white tooth and a cup of brown tea.') }),
          mc('c10wt-p3', 'explain',
            q('Chai nước oxy già bị quên mở nắp cả năm trên bệ cửa sổ. Giờ nó hầu như không tẩy được gì. Vì sao?', 'A bottle of hydrogen peroxide stood open on a window sill for a year. Now it bleaches almost nothing. Why?'),
            [
              [q('Nó bị bụi che', 'Dust covers it'), q('Lọc bụi đi thì nó có mạnh lại không?', 'Would filtering bring it back?')],
              [q('Nó tự phân huỷ dần thành nước và khí oxygen, nên thứ còn lại trong chai gần như là nước', 'It slowly breaks down by itself into water and oxygen gas, so what is left in the bottle is nearly plain water'), q('Ánh sáng và hơi ấm làm chuyện đó nhanh thêm.', 'Light and warmth speed this up.'), true],
              [q('Nó đã đông lại', 'It has frozen'), q('Trên bệ cửa sổ ở nhà con có lạnh dưới không độ không?', 'Is your window sill below freezing?')],
              [q('Nó hết mùi', 'Its smell has gone'), q('Mùi có tẩy được màu không?', 'Can a smell bleach?')]
            ],
            q('Đó là lí do chai nước oxy già có màu nâu và nắp đậy kín.', 'That is why peroxide comes in a brown bottle with a tight cap.'),
            { svg: figP3, alt: q('Chai nâu mở nắp, hơi bay lên.', 'An open brown bottle with gas rising.') }),
          {
            id: 'c10wt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi phân tử carbamide peroxide (94 g/mol) thả ra một phân tử H₂O₂ (34 g/mol). Có 4,7 g carbamide peroxide. Thu được bao nhiêu gam H₂O₂?', 'Each molecule of carbamide peroxide (94 g/mol) lets out one molecule of H₂O₂ (34 g/mol). From 4.7 g of carbamide peroxide, how many grams of H₂O₂ do you get?'),
            figure: { svg: figP4, alt: q('Chai gel xanh nhạt.', 'A bottle of pale green gel.') },
            answer: 1.7, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.05, feedback: q('Đó là số mol. Còn đổi sang gam nữa.', 'That is in moles. Now turn it into grams.') },
              { value: 3, feedback: q('Đó là phần carbamide còn lại.', 'That is the carbamide left over.') }
            ],
            wrongFeedback: q('Tính số mol trước.', 'Find the moles first.'),
            hint: q('Số mol hai chất bằng nhau. Nhân với khối lượng mol của H₂O₂.', 'The moles are equal. Multiply by the molar mass of H₂O₂.'),
            explain: q('Tính ra chỉ hơn một phần ba khối lượng ban đầu.', 'It comes to a little over a third of the starting mass.')
          },
          {
            id: 'c10wt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bôi gel tới lúc răng sáng: xếp thứ tự.', 'From applying gel to a brighter tooth: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gel thả ra hydrogen peroxide', 'The gel lets out hydrogen peroxide') },
              { text: q('Peroxide len vào trong răng', 'Peroxide slips into the tooth') },
              { text: q('Phân tử màu bị cắt ngắn', 'Coloured molecules are cut short') },
              { text: q('Ánh sáng phản xạ lại trắng hơn', 'Light comes back whiter') }
            ],
            wrongFeedback: q('Chất tẩy phải có mặt ở đâu trước?', 'Where must the bleach be first?'),
            hint: q('Thả, len vào, cắt, phản xạ.', 'Let out, slip in, cut, reflect.'),
            explain: q('Bước cắt cần thời gian, nên gel phải nằm trên răng một lúc.', 'Cutting takes time, so the gel must sit on the teeth for a while.')
          },
          mc('c10wt-p6', 'compute',
            q('Khi tẩy màu, mỗi phân tử hydrogen peroxide nhận hai electron. Vậy 0,3 mol chất này nhận bao nhiêu mol electron?', 'When it bleaches, each hydrogen peroxide molecule takes in two electrons. How many moles of electrons does 0.3 mol take in?'),
            [
              [q('0,60 mol', '0.60 mol'), q('Số mol nhân với số electron mỗi phân tử nhận.', 'Moles times electrons per molecule.'), true],
              [q('0,15 mol', '0.15 mol'), q('Con chia rồi. Nhiều phân tử thì nhiều electron.', 'You divided. More molecules need more electrons.')],
              [q('2,30 mol', '2.30 mol'), q('Con cộng hai số khác loại với nhau.', 'You added two different kinds of number.')],
              [q('1,20 mol', '1.20 mol'), q('Con nhân dư một lần.', 'You multiplied once too often.')]
            ],
            q('Chất nhận electron là chất oxi hoá. Chất cho electron ở đây là phân tử màu.', 'The taker is the oxidising agent. Here the giver is the coloured molecule.'),
            { svg: figP6, alt: q('Hai nguyên tử đỏ và ba vạch xanh.', 'Two red atoms and three blue lines.') })
        ]
      },
      apply: {
        intro: q('Gel mua lén trên mạng, máy huỷ giấy, và tấm hình lớp.', 'Gel bought in secret, a shredder and a class photo.'),
        questions: [
          mc('c10wt-a1', 'real-world',
            q('Bạn của Nam lén mua gel tẩy trắng không nhãn trên mạng. Bôi được năm phút, nướu trắng bệch và rát dữ dội. Làm gì trước?', 'Nam’s friend secretly bought unlabelled whitening gel online. After five minutes the gums are chalk-white and burning. What comes first?'),
            [
              [q('Gỡ ra, nhổ hết gel, súc miệng thật nhiều nước, rồi báo người lớn để đi khám', 'Take it off, spit out all the gel, rinse with plenty of water, then tell an adult and get seen'), q('Rửa sớm thì vết phỏng nông hơn. Nuốt phải thì gọi 115.', 'Rinsing early keeps the burn shallow. If any was swallowed, call 115.'), true],
              [q('Ráng chịu cho đủ giờ', 'Bear it to the end'), q('Rát là cơ thể đang báo điều gì?', 'What is the burning telling you?')],
              [q('Bôi thêm kem đánh răng', 'Put toothpaste on top'), q('Lấp lên thì gel bên dưới có ngừng ăn không?', 'Does covering it stop the gel?')],
              [q('Quay phim nhảy theo nhạc với hàm răng mới rồi chờ xem có được một triệu lượt thích trước bữa tối hay không', 'Film a dance with the new teeth and wait to see whether it gets a million likes before dinner tonight'), q('Lượt thích có làm nướu hết phỏng không?', 'Do likes heal burnt gums?')]
            ],
            q('Bạn đang sợ bị la. Con đi cùng bạn để nói với người lớn, đừng để bạn giấu.', 'Your friend is afraid of a scolding. Go along to tell an adult; do not let it stay hidden.'),
            { svg: figA1, alt: q('Gương mặt có miếng gel xanh trên miệng.', 'A face with green gel on the mouth.') }),
          mc('c10wt-a2', 'connect',
            q('Cô thư kí cho lá thư mật vào máy huỷ giấy. Giấy còn đủ, mực còn đủ, vậy mà không ai đọc được nữa. Giống điều gì trong bài?', 'A secretary feeds a secret letter into a shredder. All the paper and ink are still there, yet nobody can read it. What in the lesson is this like?'),
            [
              [q('Răng sứ không đổi', 'Porcelain unchanged'), q('Lá thư có giữ nguyên như cũ không?', 'Did the letter stay as it was?')],
              [q('Răng ê khi gặp lạnh', 'Teeth aching in the cold'), q('Ở đây có dây thần kinh nào không?', 'Is there a nerve here?')],
              [q('Trà ngấm vào men', 'Tea soaking into enamel'), q('Có gì đang ngấm vào tờ giấy không?', 'Is anything soaking into the paper?')],
              [q('Chất liệu vẫn nằm đó, nhưng trật tự làm nên tín hiệu đã bị chia vụn nên tín hiệu biến mất', 'The material is still there, but the order that made the signal has been broken up, so the signal is gone'), q('Màu cũng là một tín hiệu, do cả đoạn dài tạo ra.', 'Colour is a signal too, made by a whole long stretch.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy cắt giấy dùng dao, còn ở đây electron bị lấy đi trong một phản ứng hoá học.', 'The picture breaks at one point: a shredder uses knives, while here electrons are taken in a chemical reaction.'),
            { svg: figA2, alt: q('Máy huỷ giấy, giấy vụn rơi xuống.', 'A shredder with strips falling out.') }),
          {
            id: 'c10wt-a3', type: 'open', kind: 'explain',
            prompt: q('Chụp hình lớp, bạn con mím chặt môi. Bạn kể có người gọi bạn là “răng bắp”. Bạn hỏi con có nên tự tẩy trắng không. Con nói gì?', 'For the class photo your friend keeps lips tightly shut. Someone called them “corn teeth”. They ask you if they should whiten at home. What do you say?'),
            figure: { svg: figA3, alt: q('Tấm ảnh hai bạn, một cười, một mím môi.', 'A photo of two pupils, one smiling, one not.') },
            points: [
              q('Răng thật vốn hơi ngà; trắng tinh như giấy mới lạ.', 'Real teeth are a little ivory; paper-white is the odd one.'),
              q('Dưới 18 tuổi đừng tự tẩy; hỏi nha sĩ vì sao răng ngả màu.', 'Under 18, no home whitening; ask a dentist about the colour.'),
              q('Đứng về phía bạn, bảo người kia dừng lại.', 'Take their side and tell the other person to stop.')
            ],
            model: q('Con nói: “Răng thật ai cũng hơi ngà mà, tại hình trên mạng người ta chỉnh đó. Mày đừng tự bôi gì hết, để nói mẹ dẫn đi nha sĩ coi thử sao. Còn đứa kêu mày răng bắp, để tao nói nó. Giờ chụp lại nha, tao đứng kế mày.”', 'I say, “Everyone’s real teeth are a bit ivory. The ones online are edited. Do not put anything on them; let us ask your mum about a dentist. And I will talk to whoever said that. Come on, one more photo. I will stand next to you.”'),
            explain: q('Răng đổi màu đột ngột hoặc đổi có một cái thì nên khám sớm.', 'A sudden change, or just one tooth changing, should be seen soon.')
          }
        ],
        mission: q('Nhúng một mẩu vỏ trứng trắng vào ly trà đậm qua đêm. Rửa rồi chải bằng kem đánh răng. Màu nào chải đi được, màu nào còn lại?', 'Leave a bit of white eggshell in strong tea overnight. Rinse it and brush it with toothpaste. Which colour brushes off and which stays?')
      },
      review: {
        cards: [
          { id: 'c10wt-r1', front: q('Tẩy trắng răng là loại phản ứng gì?', 'What kind of reaction is whitening?'), back: q('Phản ứng oxi hoá – khử.', 'A redox reaction.') },
          { id: 'c10wt-r2', front: q('Chất oxi hoá trong gel là gì?', 'What is the oxidiser in the gel?'), back: q('Hydrogen peroxide.', 'Hydrogen peroxide.') },
          { id: 'c10wt-r3', front: q('Vì sao phân tử bị cắt thì hết màu?', 'Why does a cut molecule lose colour?'), back: q('Dãy liên kết đôi ngắn không hấp thụ ánh sáng thấy được.', 'A short run absorbs no visible light.') },
          { id: 'c10wt-r4', front: q('Vì sao răng khoẻ vẫn hơi vàng?', 'Why are healthy teeth slightly yellow?'), back: q('Ngà răng vàng nhạt hiện qua lớp men.', 'Pale yellow dentine shows through enamel.') },
          { id: 'c10wt-r5', front: q('Vì sao đừng chà chanh lên răng?', 'Why not rub lemon on teeth?'), back: q('Acid ăn mòn men, răng càng vàng.', 'Acid eats enamel and teeth look yellower.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
