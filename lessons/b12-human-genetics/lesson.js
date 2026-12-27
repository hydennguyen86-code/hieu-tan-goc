/* Lesson: b12-human-genetics — Di truyền học người và di truyền y học (Sinh học 12, Bài 13). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-human-genetics/tree-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', GN = '#16a34a', RD = '#dc2626';
  function sq(x, y, on) { return '<rect x="' + (x - 11) + '" y="' + (y - 11) + '" width="22" height="22" fill="' + (on ? INK : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ci(x, y, on) { return dot(x, y, 12, on ? INK : '#fff'); }
  function ped(x, d, m, k) { var o = path('M' + (x - 28) + ',36 H' + (x + 28) + ' M' + x + ',36 V62', INK, 3), x0 = x - (k.length - 1) * 18, i; o += path('M' + x0 + ',62 H' + (2 * x - x0), INK, 3); for (i = 0; i < k.length; i += 1) o += path('M' + (x0 + i * 36) + ',62 V84', INK, 3) + (i % 2 ? sq(x0 + i * 36, 90, k[i]) : ci(x0 + i * 36, 90, k[i])); return o + sq(x - 28, 36, d) + ci(x + 28, 36, m); }
  function foot(x) { return '<path d="M' + (x - 14) + ',26 Q' + (x + 4) + ',18 ' + (x + 14) + ',34 Q' + (x + 18) + ',64 ' + (x + 12) + ',88 Q' + x + ',104 ' + (x - 12) + ',88 Q' + (x - 10) + ',58 ' + (x - 14) + ',26 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + dot(x, 88, 5, RD); }
  function form(x) { return tile(x, 28, 60, 68, '#fff') + path('M' + (x + 14) + ',46 H' + (x + 46) + ' M' + (x + 14) + ',62 H' + (x + 46) + ' M' + (x + 14) + ',78 H' + (x + 34), GREY, 4); }
  function pill(x, c) { return tile(x, 50, 44, 24, c); }
  function bars(x, n, c) { var o = '', i; for (i = 0; i < n; i += 1) o += path('M' + (x + i * 14) + ',34 V90', c, 8); return o; }
  function pipe(x, c) { return path('M' + x + ',42 H' + (x + 90), c, 18); }

  var figHook = card(foot(56) + sep(100) + tile(126, 34, 92, 56, '#fff') + dot(152, 62, 11, RD) + dot(192, 62, 11, RD) + sep(246) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPed = card(sq(44, 40, 0) + ci(44, 86, 0) + sep(78) + sq(112, 40, 1) + ci(112, 86, 1) + sep(148) + ped(260, 0, 0, [0, 1, 0]), 126);
  var figTwin = card(dot(38, 62, 16, '#fde68a') + go(62, 62, 92, 62, INK) + kid(120, 36, 0.95) + kid(162, 36, 0.95) + sep(194) + dot(222, 40, 14, '#fde68a') + dot(222, 86, 14, '#bfdbfe') + go(246, 62, 276, 62, INK) + kid(306, 36, 0.95) + man(350, 40), 126);
  var figKaryo = card(drop(48, 62) + go(72, 62, 108, 62, INK) + bars(136, 2, BL) + bars(186, 2, GN) + bars(236, 3, RD) + sep(296) + form(316), 126);

  /* learning part 2 */
  var figTalk = card(man(50, 40) + man(98, 40) + sep(132) + ped(208, 0, 1, [1, 0]) + sep(278) + man(334, 40), 126);
  var figHeel = card(foot(52) + sep(90) + form(116) + go(192, 62, 228, 62, INK) + pill(250, '#93c5fd') + sep(314) + kid(352, 36, 0.95), 126);
  var figTherapy = card(path('M40,62 H78', RD, 14) + go(98, 62, 134, 62, INK) + path('M156,62 H194', GN, 14) + sep(224) + dot(264, 62, 24, '#fef9c3') + path('M252,62 H276', GN, 10) + go(300, 62, 326, 62, INK) + man(356, 40), 126);

  /* where you meet it */
  var figFamily = card(ped(84, 0, 1, [1, 1]) + sep(164) + form(192) + sep(280) + path('M306,64 L328,88 L368,38', GN, 9), 126);
  var figDrug = card(man(46, 40) + man(92, 40) + sep(124) + pill(150, '#fca5a5') + go(208, 62, 242, 62, INK) + path('M262,48 L276,64 L300,34', GN, 8) + path('M326,72 L352,98 M352,72 L326,98', RD, 8), 126);

  /* questions */
  var figC1 = card(kid(48, 36, 0.95) + kid(92, 36, 0.95) + sep(128) + path('M156,94 V44 M184,94 V54 M212,94 V74', BL, 16) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(dot(66, 62, 28, '#fef9c3') + path('M52,62 H80', GN, 12) + sep(118) + man(156, 40) + go(184, 62, 216, 62, INK) + kid(246, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ped(80, 0, 0, [1]) + sep(144) + kid(180, 36, 0.95) + kid(220, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(foot(52) + sep(92) + '<path d="M118,58 H196 Q192,96 157,96 Q122,96 118,58 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ped(72, 1, 0, [1, 0]) + sep(134) + ped(204, 0, 0, [0, 1]) + sep(268) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(foot(48) + foot(96) + foot(144) + foot(192) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(kid(48, 36, 0.95) + kid(88, 36, 0.95) + sep(120) + kid(152, 36, 0.95) + kid(192, 36, 0.95) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(ped(84, 0, 1, [1, 0, 0]) + sep(164) + man(206, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(pipe(36, BL) + drop(80, 74) + sep(156) + pipe(182, BL) + path('M212,42 H244', GN, 22) + sep(296) + big(344, 84, '?', RED, 50), 126);
  var figA3 = card(tile(40, 28, 72, 68, '#fff') + drop(76, 62) + sep(144) + kid(186, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ped(72, 0, 0, [0, 1]) + sep(136) + foot(172) + sep(210) + path('M234,62 H262', RD, 14) + go(276, 62, 304, 62, INK) + path('M322,62 H350', GN, 14), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-human-genetics',
    version: 1,
    minutes: 45,
    summary: q('Người ta đọc gene của một nhà qua phả hệ, qua các cặp sinh đôi và qua xét nghiệm. Biết sớm thì có thể tư vấn, chữa sớm, và có bệnh đã sửa được gene.', 'People study a family’s genes through family trees, twins and tests. Knowing early allows advice and early treatment, and for some illnesses the gene itself can be mended.'),
    terms: [q('phả hệ', 'pedigree (family tree)'), q('di truyền y học', 'medical genetics'), q('sàng lọc sơ sinh', 'newborn screening'), q('liệu pháp gene', 'gene therapy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12: Di truyền học người và di truyền y học', 'Grade 12 biology: human and medical genetics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MVZFAiuyWHY' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Phả hệ (tiếng Anh)', 'Pedigrees'), url: 'https://www.youtube.com/watch?v=Gd09V2AkZv4' }
    ],
    steps: {
      hook: {
        scenario: q('Em bé mới sinh được hai ngày, bú khoẻ, ngủ ngon. Vậy mà cô y tá vẫn chích gót chân bé, thấm vài giọt máu lên một tấm giấy.', 'A baby is two days old, feeding and sleeping well. Yet the nurse still pricks the heel and lets a few drops of blood soak into a paper card.'),
        prompt: q('Lấy máu để làm gì?', 'What is the blood for?'),
        figure: { svg: figHook, alt: q('Gót chân bé và tấm giấy thấm máu.', 'A baby’s heel and a card with blood spots.') },
        options: [
          { text: q('Để giữ làm kỉ niệm', 'To keep as a souvenir') },
          { text: q('Để bé quen với đau', 'To get the baby used to pain') },
          { text: q('Để tìm bệnh chưa lộ', 'To find a hidden illness') }
        ],
        answer: 2,
        reveal: q('Có những bệnh lúc mới sinh nhìn không ra, ví dụ suy giáp bẩm sinh. Để vài tháng mới biết thì não đã bị hại. Vài giọt máu đủ để phòng thí nghiệm tìm ra, và bé được uống thuốc ngay từ tuần đầu, lớn lên bình thường.', 'Some illnesses cannot be seen at birth, such as an underactive thyroid. If found months later, the brain has already been harmed. A few drops of blood let a laboratory find it, and with medicine from the first weeks the baby grows up normally.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-human-genetics/tree-lab',
        tasks: [
          { id: 'b12hg-t1', auto: true, text: q('Mở Đọc phả hệ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the tree. Get 4 cases right on the first guess.') },
          { id: 'b12hg-t2', auto: true, text: q('Mở Khả năng bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What chance. Get 4 cases right on the first guess.') },
          { id: 'b12hg-t3', auto: false, text: q('Vẽ phả hệ ba đời nhà con cho một chuyện vui: ai thuận tay trái. Nam vẽ ô vuông, nữ vẽ hình tròn, tô đậm người thuận tay trái. Làm xong thì đánh dấu.', 'Draw three generations of your family for something light: who is left-handed. Squares for males, circles for females, fill in the left-handers. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tìm hiểu gene người', 'Studying human genes'), items: [
              { svg: figPed, alt: q('Vuông nam, tròn nữ, tô đậm là bệnh.', 'Square male, circle female, filled is ill.'), text: q('**Phả hệ** là sơ đồ nhiều đời. Vuông là nam, tròn là nữ, **tô đậm** là người mang tính trạng.', 'A **pedigree** maps generations. Squares are male, circles female, and **filled** means they have the trait.') },
              { svg: figTwin, alt: q('Một trứng tách đôi; hoặc hai trứng.', 'One egg splits; or two eggs.'), text: q('**Sinh đôi cùng trứng** có gene như nhau. Khác nhau ở đâu thì chỗ ấy do **môi trường** góp vào.', '**Identical twins** have the same genes. Where they differ, their **surroundings** played a part.') },
              { svg: figKaryo, alt: q('Từ giọt máu xếp ra các cặp.', 'Pairs laid out from a drop of blood.'), text: q('Từ một ít máu, người ta nuôi tế bào rồi chụp và **xếp nhiễm sắc thể** để tìm chỗ thừa, thiếu.', 'From a little blood, cells are grown and their **chromosomes laid out** to look for extra or missing ones.') }
          ] },
          { type: 'check', question: mc('b12hg-c1', 'explain',
            q('Cặp sinh đôi cùng trứng luôn trùng nhóm máu, chiều cao rất sát nhau, còn cân nặng thì lệch nhiều hơn. Điều đó cho biết gì?', 'Identical twins always share a blood group and are very close in height, but their weights differ more. What does this tell us?'),
            [
              [q('Cân nặng không dính gì tới gene, chỉ do mỗi người ăn thôi', 'Genes have nothing to do with weight; it is all down to food'), q('Vậy cặp cùng trứng có giống cân nặng hơn hai anh em thường không?', 'Then are twins closer in weight than other brothers and sisters?')],
              [q('Cân nặng chịu ảnh hưởng của lối sống nhiều hơn nhóm máu', 'Weight is shaped by how we live more than blood group is'), q('Gene như nhau mà vẫn lệch, vậy phần lệch do sống khác nhau.', 'With the same genes, the difference comes from daily life.'), true],
              [q('Hai bạn ấy thật ra có gene khác hẳn nhau ngay từ đầu', 'The two really had quite different genes from the start'), q('Cùng một hợp tử tách ra thì gene thế nào?', 'If one zygote splits in two, what are the genes like?')],
              [q('Nhóm máu thay đổi theo món ăn nên hai bạn mới trùng', 'Blood group follows what we eat, so theirs are the same'), q('Ăn món khác thì nhóm máu có đổi không?', 'Does a new diet change your blood group?')]
            ],
            q('So cặp cùng trứng với cặp khác trứng, người ta ước lượng được một tính trạng do gene bao nhiêu, do môi trường bao nhiêu.', 'By comparing identical and non-identical twins, people can estimate how far genes and surroundings each shape a trait.'),
            { svg: figC1, alt: q('Hai bạn sinh đôi, ba cột cao dần thấp.', 'Twins, and three bars getting shorter.') }) },
          { type: 'chain', title: q('Giúp được gì', 'How it helps'), items: [
              { svg: figTalk, alt: q('Nói chuyện, đọc phả hệ, có người giúp.', 'Talking, a family tree, a helper.'), text: q('**Tư vấn di truyền**: người có chuyên môn đọc phả hệ, giải thích nguy cơ. **Quyết định là của gia đình**.', '**Genetic counselling**: a trained person reads the tree and explains the risk. **The family decides**.') },
              { svg: figHeel, alt: q('Lấy máu, có kết quả, chữa sớm.', 'A drop of blood, a result, early care.'), text: q('**Sàng lọc sơ sinh**: vài giọt máu gót chân giúp tìm một số bệnh **trước khi lộ ra**.', '**Newborn screening**: a few drops from the heel find some illnesses **before they show**.') },
              { svg: figTherapy, alt: q('Thay đoạn hỏng rồi đưa vào người bệnh.', 'A good piece goes into the patient’s cells.'), text: q('**Liệu pháp gene**: đưa gene tốt vào tế bào người bệnh, hoặc sửa gene hỏng. Đã dùng cho **vài bệnh**.', '**Gene therapy**: bring a good gene into a patient’s cells, or mend the bad one. It is in use for **a few** illnesses.') }
          ] },
          { type: 'check', question: mc('b12hg-c2', 'predict',
            q('Bác sĩ sửa gene trong tế bào tuỷ xương của một người bệnh máu. Người ấy khoẻ lại rồi sinh con. Con có được hưởng gene đã sửa không?', 'Doctors mend a gene in the bone marrow cells of someone with a blood illness. They recover and then have a child. Does the child get the mended gene?'),
            [
              [q('Có, vì gene mới theo máu tới mọi tế bào', 'Yes, the blood takes the new gene to every cell'), q('Máu có chép gene vào nhân tế bào khác không?', 'Does blood copy genes into other nuclei?')],
              [q('Có, nhưng chỉ con trai mới nhận được thôi', 'Yes, but just the sons can receive it'), q('Tuỷ xương có tạo ra tinh trùng không?', 'Does bone marrow make sperm?')],
              [q('Không, vì trứng và tinh trùng chưa được sửa', 'No, as egg and sperm cells were not mended'), q('Con chỉ nhận gene qua hai loại tế bào ấy.', 'A child receives genes just through those cells.'), true],
              [q('Không, vì gene đã sửa sẽ mất sau một ngày', 'No, a mended gene is lost after one day'), q('Vậy làm sao người bệnh khoẻ lại lâu dài?', 'Then how did the patient stay well?')]
            ],
            q('Sửa gene ở trứng, tinh trùng hay phôi thì ảnh hưởng mọi đời sau. Hầu hết các nước cấm dùng cách ấy để sinh em bé.', 'Editing eggs, sperm or embryos would affect all later generations. Most countries forbid using it to make a baby.'),
            { svg: figC2, alt: q('Tế bào đã sửa, người bệnh và con.', 'A mended cell, the patient and a child.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFamily, alt: q('Mẹ và các con cùng mang gene.', 'A mother and children with the gene.'), text: q('Phần lớn ung thư không do gene bố mẹ truyền. **Một số ít** thì có, nên nhà nhiều người bị cần **đi khám**.', 'Most cancers are not inherited. **A few** are, so a family with many cases should **see a doctor**.') },
              { svg: figDrug, alt: q('Cùng viên thuốc, người hợp, người không.', 'One pill suits one person, not another.'), text: q('Cùng một thuốc, người này hợp, người kia **phản ứng nặng** vì gene khác. Có thuốc phải **thử gene trước**.', 'One medicine suits some people but gives others a **bad reaction** because of genes. Some need a **gene test first**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài này nói mỗi bệnh do một gene. Thật ra bệnh hay gặp như tiểu đường, cao huyết áp do nhiều gene cùng lối sống, phả hệ khó đọc hơn nhiều.', 'This lesson has one gene per illness. In fact common ones such as diabetes and high blood pressure involve many genes and daily life, and their trees are far harder to read.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phả hệ; gót chân bé; gene hỏng thành gene tốt.', 'A family tree; a baby’s heel; a bad gene made good.') },
        keyPoints: [
          { svg: figPed, alt: q('Phả hệ.', 'Pedigree.'), text: q('Bố mẹ khoẻ, con bệnh: gene lặn.', 'Well parents with an ill child: a recessive gene.') },
          { svg: figHeel, alt: q('Biết sớm.', 'Early.'), text: q('Biết sớm thì chữa được nhiều bệnh.', 'Knowing early makes many illnesses treatable.') },
          { svg: figTherapy, alt: q('Sửa gene.', 'Mending.'), text: q('Sửa gene ở tế bào cơ thể không truyền cho con.', 'Genes mended in body cells are not passed on.') }
        ],
        links: [
          { lesson: 'b12-chromosome-mutation', note: q('Xem bộ nhiễm sắc thể giúp tìm ra lệch bội.', 'Looking at the chromosome set reveals aneuploidy.') },
          { lesson: 'b12-mendel', note: q('Quy luật phân li cho ra khả năng một phần tư.', 'The law of segregation gives the one in four chance.') },
          { lesson: 'b12-genetech', note: q('Virus đã làm vô hại và cắt gene là công cụ của liệu pháp gene.', 'Harmless viruses and gene cutting are the tools of gene therapy.') }
        ]
      },
      practice: {
        questions: [
          mc('b12hg-p1', 'find-error',
            q('Bố mẹ đều mang gene lặn, nguy cơ con bệnh là một phần tư. Con đầu bị bệnh. Chú nói: “Vậy là xui một lần rồi, ba đứa sau chắc chắn khoẻ.” Chú nhầm ở đâu?', 'Both parents carry a recessive gene, so the risk is one in four. Their first child is ill. Uncle says: “The bad luck is used up; the next three will surely be well.” Where is the slip?'),
            [
              [q('Con sau thì luôn bệnh nặng hơn', 'Later children are always worse'), q('Gene bố mẹ có đổi sau mỗi lần sinh không?', 'Do the parents’ genes change after each birth?')],
              [q('Bệnh gene chỉ gặp ở con đầu lòng', 'It strikes first children and no others'), q('Trứng có biết mình là đứa thứ mấy không?', 'Does an egg know its place in line?')],
              [q('Một phần tư nghĩa là không ai bệnh', 'One in four means nobody is ill'), q('Đứa con đầu đang thế nào?', 'How is the first child?')],
              [q('Lần nào sinh cũng cùng một nguy cơ', 'The risk is the same at every birth'), q('Trứng và tinh trùng không nhớ lần trước.', 'Eggs and sperm do not remember last time.'), true]
            ],
            q('Giống như tung đồng xu: vừa ra mặt sấp thì lần sau vẫn có thể ra sấp nữa.', 'It is like tossing a coin: after tails, the next toss can still be tails.'),
            { svg: figP1, alt: q('Con đầu bệnh, hai con sau chưa biết.', 'The first child is ill; two more are unknown.') }),
          mc('b12hg-p2', 'what-if',
            q('PKU là bệnh do gene hỏng nên cơ thể không xử lí được một chất trong thịt, sữa; chất ấy tích lại làm hại não. Nếu bé được ăn riêng từ tuần đầu thì sao?', 'In PKU a faulty gene leaves the body unable to handle a substance in meat and milk; it builds up and harms the brain. What if a baby gets a special diet from the first weeks?'),
            [
              [q('Gene hỏng dần dần tự lành', 'The faulty gene slowly heals'), q('Thức ăn có viết lại được DNA không?', 'Can food rewrite DNA?')],
              [q('Bé vẫn bị hại y như không ăn riêng', 'The harm is just the same'), q('Chất ấy không vào thì lấy gì tích lại?', 'If it does not come in, what builds up?')],
              [q('Não bé phát triển bình thường', 'The brain grows normally'), q('Gene vẫn hỏng, nhưng chất hại không tích lại.', 'The gene is still faulty, but nothing harmful builds up.'), true],
              [q('Bé truyền gene lành cho con', 'The child passes on a good gene'), q('Ăn uống có đổi gene trong trứng, tinh trùng không?', 'Does diet change genes in egg or sperm?')]
            ],
            q('Vậy bệnh do gene không có nghĩa là hết cách. Biết sớm và đổi môi trường có khi là đủ.', 'So a genetic illness does not mean nothing can be done. Knowing early and changing the surroundings can be enough.'),
            { svg: figP2, alt: q('Gót chân bé và bát ăn riêng.', 'A baby’s heel and a special bowl.') }),
          mc('b12hg-p3', 'explain',
            q('Nhìn phả hệ, bệnh do gene trội thường đời nào cũng gặp, còn bệnh do gene lặn hay cách đời. Vì sao gene trội ít nhảy đời?', 'In family trees a dominant illness tends to show in every generation, while a recessive one often skips. Why does the dominant one rarely skip?'),
            [
              [q('Vì gene trội tự nhân lên nhiều hơn trong mỗi đời con cháu', 'A dominant gene makes more copies of itself in each generation'), q('Mỗi gene truyền cho con với cơ hội bao nhiêu?', 'What chance has each gene of being passed on?')],
              [q('Vì chỉ một bản đã lộ bệnh, khó mà giấu trong người khoẻ', 'One copy is enough to show, so it can hardly hide'), q('Gene lặn thì nấp được sau bản tốt.', 'A recessive one can hide behind a good copy.'), true],
              [q('Vì gene trội lây được giữa những người sống chung nhà', 'A dominant gene spreads between people who share a house'), q('Dâu, rể trong nhà có tự nhiên bị bệnh ấy không?', 'Do people who marry in catch it?')],
              [q('Vì gene trội chỉ nằm trong máu của người lớn tuổi nhất', 'A dominant gene is just in the blood of the oldest person'), q('Vậy con cháu nhận nó bằng cách nào?', 'Then how do the children receive it?')]
            ],
            q('Cũng có ngoại lệ: vài bệnh trội tới tuổi trung niên mới lộ, như bệnh Huntington, nên nhìn phả hệ dễ tưởng là khoẻ.', 'There are exceptions: some dominant illnesses such as Huntington’s show in middle age, so a family tree may look healthy for years.'),
            { svg: figP3, alt: q('Hai phả hệ nhỏ.', 'Two small family trees.') }),
          {
            id: 'b12hg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Suy giáp bẩm sinh gặp ở khoảng 1 trong 2 000 bé mới sinh. Một tỉnh có 40 000 bé chào đời mỗi năm. Sàng lọc hết thì chờ đợi tìm ra khoảng bao nhiêu bé?', 'About 1 newborn in 2 000 has an underactive thyroid. A province has 40 000 births a year. If all are screened, about how many such babies would you expect to find?'),
            figure: { svg: figP4, alt: q('Nhiều gót chân em bé.', 'Many baby heels.') },
            answer: 20, tolerance: 0, unit: q('bé', 'babies'),
            commonErrors: [
              { value: 200, feedback: q('Con xem lại số chữ số 0.', 'Check the number of zeros.') },
              { value: 2, feedback: q('Con xem lại số chữ số 0.', 'Check the number of zeros.') }
            ],
            wrongFeedback: q('Chia các bé thành từng nhóm 2 000.', 'Split the babies into groups of 2 000.'),
            hint: q('Có bao nhiêu nhóm? Mỗi nhóm chờ đợi mấy bé?', 'How many groups? How many babies in each?'),
            explain: q('40 000 : 2 000 = 20 nhóm, mỗi nhóm khoảng một bé, vậy khoảng 20 bé.', '40 000 : 2 000 = 20 groups with about one baby in each, so about 20.')
          },
          {
            id: 'b12hg-p5', type: 'order', kind: 'predict',
            prompt: q('Một kiểu chữa bệnh máu bằng cách thêm gene diễn ra thế nào? Xếp các bước.', 'How does one kind of gene treatment for a blood illness go? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy tế bào gốc tạo máu của người bệnh', 'Take blood stem cells from the patient') },
              { text: q('Đưa gene tốt vào nhờ virus đã làm vô hại', 'Bring in the good gene with a harmless virus') },
              { text: q('Kiểm tra xem tế bào có chạy đúng không', 'Check that the cells work as they should') },
              { text: q('Truyền các tế bào ấy trở lại cơ thể', 'Return those cells to the body') }
            ],
            wrongFeedback: q('Tế bào được sửa ở trong hay ở ngoài cơ thể?', 'Are the cells mended inside or outside the body?'),
            hint: q('Lấy ra, thêm gene, thử, truyền về.', 'Take out, add the gene, test, give back.'),
            explain: q('Dùng tế bào của chính người bệnh nên ít lo bị thải bỏ. Hiện nay cách này còn rất đắt và phải theo dõi nhiều năm.', 'They are the patient’s own cells, so rejection is less of a worry. For now it is very costly and needs years of follow-up.')
          },
          mc('b12hg-p6', 'compute',
            q('Theo dõi 40 cặp sinh đôi cùng trứng, thấy 32 cặp cùng bị cận thị hoặc cùng không bị. Bao nhiêu phần trăm số cặp giống nhau?', 'Of 40 pairs of identical twins, 32 pairs are either both short-sighted or both not. In what per cent of pairs do the twins match?'),
            [
              [q('80%', '80%'), q('32 : 40 = 80%.', '32 : 40 = 80%.'), true],
              [q('32%', '32%'), q('Đó là số cặp. Trên tổng bao nhiêu?', 'That is a number of pairs. Out of how many?')],
              [q('8%', '8%'), q('40 − 32 là số cặp khác nhau.', '40 − 32 is the pairs that differ.')],
              [q('72%', '72%'), q('Con đang cộng hai số. Cần chia thì sao?', 'You added them. What if you divide?')]
            ],
            q('Không phải tất cả đều giống, nên cận thị không chỉ do gene. Đọc sát mắt nhiều và ít ra ngoài trời cũng góp phần.', 'Not all of them match, so short sight is not just genes. Much close reading and little time outdoors play a part too.'),
            { svg: figP6, alt: q('Hai cặp sinh đôi.', 'Two pairs of twins.') })
        ]
      },
      apply: {
        intro: q('Nỗi lo của một người mẹ, ống nước nứt, và hộp thử “năng khiếu”.', 'A mother’s worry, a cracked pipe, and a “talent” test kit.'),
        questions: [
          mc('b12hg-a1', 'real-world',
            q('Bà ngoại và dì của bạn con đều bị ung thư vú khi còn trẻ. Mẹ bạn ấy rất lo mà không biết bắt đầu từ đâu. Con khuyên gì?', 'Your friend’s grandmother and aunt both had breast cancer when young. Your friend’s mum is very worried and does not know where to start. What do you advise?'),
            [
              [q('Ghi lại ai bị, lúc mấy tuổi, rồi mang tới bác sĩ tư vấn gene', 'Write down who had it and at what age, then see a gene doctor'), q('Bác sĩ đọc phả hệ rồi mới biết có cần xét nghiệm không.', 'The doctor reads the tree and decides whether a test is needed.'), true],
              [q('Đừng nói ra với ai, vì nhắc tới bệnh là rước bệnh vào nhà', 'Tell nobody, since speaking of an illness brings it home'), q('Nói hay im thì gene trong người có đổi không?', 'Do the genes change if you speak or stay silent?')],
              [q('Cứ yên tâm, bệnh của bà với dì thì không truyền được đâu', 'Do not worry, as nothing can pass from a grandmother or aunt'), q('Hai người ruột thịt cùng bị khi trẻ là điều đáng để ý không?', 'Is it worth noticing when two close relatives had it young?')],
              [q('Mua một loại lá được đồn chữa ung thư về uống cho chắc ăn', 'Buy leaves that are rumoured to cure cancer, and drink them'), q('Lời đồn ấy đã được bác sĩ kiểm chứng chưa?', 'Have doctors checked that rumour?')]
            ],
            q('Mang gene nguy cơ không có nghĩa là chắc chắn bệnh. Biết sớm thì được khám đều hơn, và phát hiện sớm thì dễ chữa hơn nhiều.', 'Carrying a risk gene does not mean you will surely be ill. Knowing early means regular check-ups, and early cancer is far easier to treat.'),
            { svg: figA1, alt: q('Phả hệ và người mẹ.', 'A family tree and the mother.') }),
          mc('b12hg-a2', 'connect',
            q('Ống nước bị nứt. Cách một: ngày nào cũng đặt xô hứng. Cách hai: thay đúng đoạn nứt. Hai cách ấy giống ý nào trong bài?', 'A water pipe is cracked. One way: put a bucket under it every day. The other: replace the cracked part. Which idea here is like that?'),
            [
              [q('Cặp cùng trứng và cặp khác trứng', 'Identical and non-identical twins'), q('Có hai ống nước sinh đôi nào không?', 'Are there any twin pipes?')],
              [q('Ô vuông là nam, hình tròn là nữ', 'Squares for male, circles for female'), q('Ví dụ có hình vẽ kí hiệu nào không?', 'Are there any symbols in the example?')],
              [q('Bệnh trội và bệnh lặn trong nhà', 'Dominant and recessive in a family'), q('Có gì trong ví dụ đang bị giấu đi không?', 'Is anything hidden in the example?')],
              [q('Uống thuốc mỗi ngày hay sửa gene', 'Daily medicine, or mending the gene'), q('Một bên đỡ hậu quả, một bên sửa tận gốc.', 'One deals with the results, the other with the cause.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thay ống thì xong trong một giờ, còn sửa gene phải tới được hàng triệu tế bào và có rủi ro riêng.', 'The picture breaks at one point: a pipe takes an hour, while mending a gene must reach millions of cells and has its own risks.'),
            { svg: figA2, alt: q('Ống rò và ống đã thay đoạn.', 'A leaking pipe and a mended one.') }),
          {
            id: 'b12hg-a3', type: 'open', kind: 'explain',
            prompt: q('Một nơi quảng cáo: “Gửi một chút nước bọt của bé, chúng tôi đọc gene và cho biết bé có năng khiếu gì.” Cô định mua. Con nói gì?', 'An advert says: “Send a little of your child’s saliva; we read the genes and tell you their talents.” Your aunt wants to buy it. What do you say?'),
            figure: { svg: figA3, alt: q('Hộp lấy mẫu và em bé.', 'A sample kit and a child.') },
            points: [
              q('Năng khiếu dính tới rất nhiều gene, lại còn do tập luyện.', 'Talent involves very many genes, and practice too.'),
              q('Chưa có xét nghiệm nào đoán chắc được chuyện ấy.', 'No test can tell that for sure.'),
              q('Gene của bé là chuyện riêng, đừng gửi đi vội.', 'A child’s genes are private; do not rush to send them.')
            ],
            model: q('Cô khoan mua đã. Vẽ đẹp hay đá bóng giỏi dính tới rất nhiều gene, mà còn do em thích và tập nữa, nên chưa xét nghiệm nào đoán chắc được. Gửi mẫu đi rồi thì gene của em nằm ở công ty đó, mình khó lấy lại. Cô để tiền cho em thử vài lớp, em thích gì thì mình thấy liền.', 'Please wait before buying. Drawing or football involves very many genes, and also what they enjoy and practise, so no test can tell for sure. Once the sample is sent, their genes sit with that company and are hard to get back. Use the money to let them try a few classes; you will soon see what they like.'),
            explain: q('Nếu nhà lo về một bệnh cụ thể thì khác: hãy hỏi bác sĩ di truyền, nơi có người giải thích kết quả.', 'A worry about a certain illness is different: ask a genetics doctor, where someone will explain the result.')
          }
        ],
        mission: q('Mở sổ khám của con, hoặc hỏi bố mẹ: lúc mới sinh con có được lấy máu gót chân không, kết quả ghi ở đâu? Đọc cùng người lớn.', 'Open your health record or ask your parents: was your heel pricked when you were born, and where is the result? Read it with an adult.')
      },
      review: {
        cards: [
          { id: 'b12hg-r1', front: q('Trong phả hệ, tô đậm nghĩa là gì?', 'What does a filled shape mean in a pedigree?'), back: q('Người có tính trạng đang xét.', 'A person with the trait.') },
          { id: 'b12hg-r2', front: q('Bố mẹ khoẻ sinh con bệnh thì gene gì?', 'Well parents have an ill child: which kind of gene?'), back: q('Gene lặn.', 'A recessive one.') },
          { id: 'b12hg-r3', front: q('Vì sao nghiên cứu cặp cùng trứng?', 'Why study identical twins?'), back: q('Để tách phần gene và phần môi trường.', 'To separate genes from surroundings.') },
          { id: 'b12hg-r4', front: q('Sàng lọc sơ sinh để làm gì?', 'What is newborn screening for?'), back: q('Tìm bệnh trước khi lộ ra.', 'To find illness before it shows.') },
          { id: 'b12hg-r5', front: q('Liệu pháp gene là gì?', 'What is gene therapy?'), back: q('Đưa gene tốt vào tế bào, hoặc sửa gene hỏng.', 'Adding a good gene to cells, or mending a bad one.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
