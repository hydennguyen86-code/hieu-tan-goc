/* Lesson: b11-wrinkle — Ngón tay nhăn khi ngâm nước: thần kinh giao cảm, co mạch (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-wrinkle/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', WA = '#7dd3fc', BR = '#9a3412';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function finger(x, folds) { return '<path d="M' + x + ',92 V56 Q' + x + ',36 ' + (x + 14) + ',36 Q' + (x + 28) + ',36 ' + (x + 28) + ',56 V92 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + (folds ? path('M' + (x + 9) + ',48 V66 M' + (x + 14) + ',45 V70 M' + (x + 19) + ',48 V66', BR, 2.5) : ''); }
  function water(x, w) { return path('M' + x + ',84 Q' + (x + w / 6) + ',74 ' + (x + w / 3) + ',84 Q' + (x + w / 2) + ',94 ' + (x + 2 * w / 3) + ',84 Q' + (x + 5 * w / 6) + ',74 ' + (x + w) + ',84', BL, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(finger(62, 1) + finger(100, 0) + sep(148) + big(274, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSponge = centred(rect(64, 46, 62, 40, '#fde047', 6) + ball(80, 60, 4, '#fff') + ball(100, 72, 4, '#fff') + ball(112, 58, 4, '#fff') + path('M58,40 L132,92 M132,40 L58,92', RD, 5), 105);
  var figNerve = centred(finger(70, 0) + path('M84,92 V80 M84,72 V60', OR, 5) + path('M74,70 L94,82', RD, 5), 116);
  var figAuto = centred(ball(84, 48, 14, '#fda4af') + path('M84,64 V78 Q84,88 98,88 H140', OR, 5) + ball(144, 88, 6, SK), 90);

  /* learning part 2 */
  var figPore = centred(rect(60, 58, 84, 32, SK, 2) + path('M102,58 V72 Q94,78 102,84', BL, 5) + ball(88, 44, 6, WA) + ball(104, 38, 6, WA) + ball(118, 46, 6, WA), 98);
  var figNarrow = centred(path('M60,46 H92 Q104,58 116,58 H146 M60,84 H92 Q104,72 116,72 H146', RD, 6), 97);
  var figFold = centred(path('M60,56 Q70,42 80,56 Q86,72 92,56 Q102,42 112,56 Q118,72 124,56 Q134,42 144,56', BR, 6) + path('M86,78 V90 M118,78 V90', INK, 4), 98);

  /* learning part 3 */
  var figGrip = centred(finger(64, 1) + ball(112, 66, 14, WA), 105);
  var figTest = centred(rect(62, 56, 60, 34, WA, 4) + finger(78, 0) + ball(148, 58, 15, '#fff') + path('M148,48 V58 L155,62', INK, 3), 88);

  /* questions */
  var figC1 = card(path('M60,48 H146 M60,82 H146', RD, 6) + path('M84,65 H116 M108,58 L116,65 L108,72', INK, 3.5) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figC2 = card(finger(70, 0) + path('M66,74 L72,80 M78,74 L84,80 M90,74 L98,80', GN, 3) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP1 = card(finger(76, 1) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP2 = card(rect(62, 56, 48, 24, '#fff', 4) + rect(112, 62, 10, 12, BL, 2) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP3 = card(rect(66, 42, 58, 48, SK, 14) + ball(95, 68, 3, INK) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP4 = card(path('M60,64 H140', OR, 6) + ball(60, 64, 7, '#fda4af') + ball(142, 64, 7, SK) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(76, 74, 12, WA) + ball(102, 74, 12, WA) + ball(89, 52, 12, WA) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(finger(62, 1) + finger(100, 0) + rect(97, 74, 34, 10, '#fff', 2) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M96,36 Q124,40 118,64 Q112,82 98,84 H92 Q76,80 72,62 Q70,40 96,36 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + path('M95,86 V94 M84,50 L92,58 M104,48 L98,60 M88,70 L98,72', INK, 3) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card(finger(64, 0) + rect(66, 40, 24, 24, '#fff', 11, '#fff', 1) + path('M112,44 V84 M95,54 L129,74 M129,54 L95,74', BL, 4) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M60,46 H92 Q104,58 116,58 H146 M60,84 H92 Q104,72 116,72 H146', RD, 6), 97);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-wrinkle',
    version: 1,
    minutes: 45,
    summary: q('Tay nhăn khi ngâm nước là do dây thần kinh giao cảm làm mạch máu nhỏ co lại, đầu ngón xẹp bớt. Đứt thần kinh thì không nhăn.', 'Fingers wrinkle in water because sympathetic nerves narrow small vessels and the tips shrink. Cut the nerve and they stay smooth.'),
    terms: [q('dây thần kinh giao cảm', 'sympathetic nerve'), q('co mạch', 'vasoconstriction'), q('ống mồ hôi', 'sweat duct'), q('phản xạ', 'reflex')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Biết Thêm Một Chút', verified: '2026-12-27', title: q('Vì sao tay nhăn khi ngâm nước?', 'Why do hands wrinkle in water? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=03h5FGfdvSg' },
      { kind: 'video', lang: 'en', source: 'The Daily Why', verified: '2026-12-27', title: q('Vì sao ngón tay nhăn trong nước? (tiếng Anh)', 'Why do your fingers wrinkle in water?'), url: 'https://www.youtube.com/watch?v=uskePS851Vc' }
    ],
    steps: {
      hook: {
        scenario: q('Chú ngâm hồ bơi nửa giờ. Chín ngón tay nhăn như trái táo khô. Riêng ngón út, từng bị đứt dây thần kinh, vẫn trơn láng.', 'Your uncle spends half an hour in a pool. Nine fingers wrinkle like dried apples. The little finger, whose nerve was once cut, stays smooth.'),
        prompt: q('Vì sao ngón ấy không nhăn?', 'Why does that one not wrinkle?'),
        figure: { svg: figHook, alt: q('Một ngón nhăn, một ngón trơn.', 'One wrinkled finger, one smooth.') },
        options: [
          { text: q('Ngón út không thấm nước', 'That finger is waterproof') },
          { text: q('Nó nhỏ quá', 'It is too small') },
          { text: q('Nhăn là việc phải có lệnh', 'Wrinkling needs an order') }
        ],
        answer: 2,
        reveal: q('Da nhăn không phải vì ngấm nước như miếng bọt biển. Nước làm dây thần kinh phát lệnh, mạch máu nhỏ co lại, đầu ngón xẹp bớt và da gấp thành nếp. Ngón út mất đường truyền lệnh nên chẳng có gì xảy ra.', 'Skin does not wrinkle by soaking like a sponge. Water makes nerves send an order, small vessels narrow, the tip shrinks and skin folds. The little finger has lost its order line, so nothing happens.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-wrinkle/skin-lab',
        tasks: [
          { id: 'b11nh-t1', auto: true, text: q('Mở Nếp này do đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What made this fold. Get 4 cases right on the first guess.') },
          { id: 'b11nh-t2', auto: true, text: q('Mở Ngâm rồi sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open After the soak. Get 4 cases right on the first guess.') },
          { id: 'b11nh-t3', auto: false, text: q('Lần tắm tới, bấm giờ xem mấy phút thì đầu ngón bắt đầu nhăn. Ngón nào trước? Hỏi thêm một người trong nhà. Kể rồi đánh dấu.', 'Next bath, time how long until your fingertips begin to wrinkle. Which goes first? Ask one more person at home. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Không phải miếng bọt biển', 'Not a sponge'), items: [
              { svg: figSponge, alt: q('Miếng bọt biển bị gạch.', 'A crossed-out sponge.'), text: q('Ngày trước nhiều người nghĩ da **ngấm nước, phồng lên** rồi nhăn. Nghe hợp lí, nhưng **chưa đủ**.', 'People used to think skin **soaks up water, swells** and wrinkles. It sounds right but is **not enough**.') },
              { svg: figNerve, alt: q('Ngón tay có dây bị đứt.', 'A finger with a cut nerve.'), text: q('Từ năm **1936**, bác sĩ thấy ngón tay **mất thần kinh** thì ngâm lâu mấy cũng **không nhăn**.', 'Since **1936** doctors have known that a finger **without its nerve** will **not wrinkle**, however long it soaks.') },
              { svg: figAuto, alt: q('Dây từ não tới ngón.', 'A line from brain to finger.'), text: q('Dây ấy thuộc hệ **giao cảm**: chạy **tự động**, lo tim đập, đổ mồ hôi, co giãn mạch máu.', 'The nerve is **sympathetic**: it runs **by itself**, handling heartbeat, sweat and vessel width.') }
          ] },
          { type: 'check', question: mc('b11nh-c1', 'predict',
            q('Đo lượng máu chảy tới đầu ngón, từ lúc phẳng tới lúc nhăn. Lượng máu thay đổi thế nào?', 'Blood flow to a fingertip is measured as it goes from smooth to wrinkled. How does the flow change?'),
            [
              [q('Tăng vọt', 'It shoots up'), q('Ngón căng phồng thì da có dư ra không?', 'Would a swollen finger have spare skin?')],
              [q('Giảm đi, đầu ngón xẹp bớt nên da dư ra thành nếp', 'It drops; the tip shrinks a little and the spare skin folds'), q('Trong một thí nghiệm, dòng máu giảm hơn một phần tư.', 'In one study the flow fell by more than a quarter.'), true],
              [q('Không đổi', 'No change'), q('Vậy dây thần kinh ra lệnh cho cái gì?', 'Then what would the nerve be giving orders to?')],
              [q('Máu chảy ngược từ ngón tay về bàn tay rồi đứng yên ở đó cho tới khi con bước ra khỏi hồ bơi mới chảy tiếp', 'Blood runs backwards from finger to hand and waits there until you climb out of the pool, then starts again'), q('Máu đứng yên nửa giờ thì ngón tay ra sao?', 'What becomes of a finger with no flow for half an hour?')]
            ],
            q('Nhìn kĩ sẽ thấy ngón nhăn hơi nhạt màu. Đó là vì có ít máu hơn.', 'Look closely and a wrinkled finger is a little pale. There is less blood in it.'),
            { svg: figC1, alt: q('Mạch máu và mũi tên.', 'A blood vessel and an arrow.') }) },
          { type: 'chain', title: q('Từ giọt nước tới nếp nhăn', 'From water to wrinkle'), items: [
              { svg: figPore, alt: q('Nước vào ống mồ hôi.', 'Water entering a sweat duct.'), text: q('Nước ngấm vào **ống mồ hôi**, làm loãng muối ở đó. Có lẽ đây là thứ **khởi động** dây thần kinh.', 'Water seeps into **sweat ducts** and dilutes the salt there. This is probably what **sets off** the nerve.') },
              { svg: figNarrow, alt: q('Mạch máu hẹp lại.', 'A vessel narrowing.'), text: q('Dây giao cảm ra lệnh, các **mạch máu nhỏ** ở đầu ngón **co lại**. Máu tới ít hơn.', 'The nerve gives its order and **small vessels** in the fingertip **narrow**. Less blood arrives.') },
              { svg: figFold, alt: q('Da gấp thành nếp.', 'Skin in folds.'), text: q('Phần thịt bên dưới **xẹp bớt**. Lớp da ngoài vẫn cỡ cũ nên bị **kéo lún** thành rãnh.', 'The flesh beneath **shrinks a little**. The outer skin keeps its size and is **drawn down** into grooves.') }
          ] },
          { type: 'check', question: mc('b11nh-c2', 'explain',
            q('Bác sĩ nối lại ngón bị đứt lìa. Máu đã chảy tốt, dây thần kinh chưa mọc. Ngâm nước, máu tới còn nhiều hơn mà ngón vẫn trơn. Điều đó cho biết gì?', 'A severed finger is sewn back on. Blood flows well; the nerve has not regrown. Soaked, it gets even more blood and stays smooth. What does that tell us?'),
            [
              [q('Ngón ấy không thấm nước', 'That finger is waterproof'), q('Da của nó có khác da ngón bên cạnh không?', 'Is its skin different from the next finger’s?')],
              [q('Máu nhiều thì phải nhăn', 'More blood means wrinkles'), q('Kết quả ở trên có đúng như vậy không?', 'Is that what the result showed?')],
              [q('Có mạch máu chưa đủ, phải có dây thần kinh ra lệnh', 'Vessels are not enough; a nerve must give the order'), q('Mất lệnh thì mạch không co.', 'No order, no narrowing.'), true],
              [q('Ngón tay còn giận vì bị đứt nên không chịu làm giống các ngón khác cho tới khi được bác sĩ xin lỗi', 'The finger is still cross about being cut off and will not copy the others until the doctor apologises'), q('Ngón tay có biết giận không?', 'Can a finger be cross?')]
            ],
            q('Vì vậy khi nếp nhăn trở lại, bác sĩ mừng: dây thần kinh đang mọc tới nơi.', 'So when wrinkles return, doctors are pleased: the nerve is growing back.'),
            { svg: figC2, alt: q('Ngón tay có đường khâu.', 'A finger with stitches.') }) },
          { type: 'chain', title: q('Nhăn để làm gì?', 'What is it for?'), items: [
              { svg: figGrip, alt: q('Ngón nhăn cầm bi ướt.', 'A wrinkled finger and a wet marble.'), text: q('Có nghiên cứu thấy tay nhăn **cầm đồ ướt tốt hơn**, nghiên cứu khác **không thấy**. Chưa ngã ngũ.', 'Some studies find wrinkled hands **grip wet things better**; others **do not**. It is not settled.') },
              { svg: figTest, alt: q('Ngón trong chậu nước, đồng hồ.', 'A finger in water with a clock.'), text: q('Bác sĩ ngâm tay trong nước ấm chừng **30 phút** để thử **thần kinh**, nhất là ở em bé chưa biết nói.', 'Doctors soak a hand in warm water for about **30 minutes** to test **nerves**, above all in babies who cannot speak.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói chỉ có mạch co. Thật ra lớp sừng ngoài cùng cũng ngấm nước và mềm ra, làm nếp rõ hơn.', 'We credit vessels alone. The outer horny layer also takes up water and softens, which sharpens the folds.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có lệnh từ dây thần kinh không, và mạch đang co hay nở?', 'Ask: is there an order from the nerve, and are vessels narrow or wide?') },
        keyPoints: [
          { svg: figNerve, alt: q('Cần có dây.', 'A nerve is needed.'), text: q('Mất dây thần kinh thì ngâm lâu cũng không nhăn.', 'Without its nerve a finger never wrinkles.') },
          { svg: figNarrow, alt: q('Mạch co.', 'Vessels narrow.'), text: q('Mạch nhỏ co lại, đầu ngón xẹp bớt.', 'Small vessels narrow and the tip shrinks.') },
          { svg: figFold, alt: q('Da thành nếp.', 'Skin folds.'), text: q('Da vẫn cỡ cũ nên gấp thành rãnh.', 'The skin keeps its size and folds.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung thần kinh chạy dọc sợi trục mang lệnh đi. Ở đây lệnh ấy tới các mạch máu nhỏ.', 'You know nerve impulses run along axons carrying orders. Here the order goes to small blood vessels.') },
          { lesson: 'b11-circulation', note: q('Con đã biết mạch máu nhỏ co giãn để chia máu. Chính chúng làm đầu ngón đầy lên hay xẹp xuống.', 'You know small vessels widen and narrow to share out blood. They are what fills or empties a fingertip.') }
        ]
      },
      practice: {
        questions: [
          mc('b11nh-p1', 'find-error',
            q('Bạn nói: “Đừng bơi lâu, tay nhăn miết rồi già luôn như bà ngoại đó.” Nhầm ở đâu?', 'A friend says, “Do not swim too long. If your hands keep wrinkling they will stay old like Grandma’s.” Where is the slip?'),
            [
              [q('Tay chỉ già đi khi bơi ở biển, vì muối trong nước biển sẽ ướp bàn tay giống hệt như người ta ướp cá khô', 'Hands grow old just from the sea, since the salt in it cures them in exactly the way people make dried fish'), q('Ngư dân ngày nào cũng ra biển, tay họ ra sao khi khô?', 'Fishermen are at sea daily; how do their hands look when dry?')],
              [q('Không nhầm', 'There is no slip'), q('Vận động viên bơi lội có bàn tay của cụ già không?', 'Do swimmers have the hands of the very old?')],
              [q('Bà ngoại bơi nhiều hơn', 'Grandma swam more'), q('Nếp của bà có biến mất khi lau khô không?', 'Do her lines vanish when dry?')],
              [q('Hai loại nếp khác nhau: một loại hết khi mạch nở ra, một loại do da già đi', 'They are two kinds: one goes when vessels reopen, the other is ageing skin'), q('Tay khô, máu về, da lại căng.', 'Dry hands, blood returns, skin fills out.'), true]
            ],
            q('Ngâm nước hay rửa tay quá nhiều thì có thể làm da khô, nứt. Chuyện đó khác, và thoa kem dưỡng là đỡ.', 'Too much soaking or washing can leave skin dry and cracked. That is another matter, and hand cream helps.'),
            { svg: figP1, alt: q('Ngón tay nhăn.', 'A wrinkled finger.') }),
          mc('b11nh-p2', 'what-if',
            q('Có loại kem tê làm mạch máu ở da co lại. Thoa lên đầu ngón, không hề nhúng nước. Ngón tay sẽ ra sao?', 'A certain numbing cream makes vessels in the skin narrow. It goes on a fingertip, with no water at all. What happens?'),
            [
              [q('Không có gì', 'Nothing'), q('Mạch co thì phần thịt bên dưới to ra hay xẹp đi?', 'If vessels narrow, does the flesh beneath fill or shrink?')],
              [q('Ngón tay phồng lên', 'The finger swells'), q('Máu tới nhiều hơn hay ít hơn?', 'More blood or less?')],
              [q('Cũng nhăn, y như ngâm nước', 'It wrinkles just as if soaked'), q('Nước chỉ là cách bấm nút; mạch co mới là việc chính.', 'Water just presses the button; the narrowing does the work.'), true],
              [q('Da đầu ngón rụng xuống thành từng mảng lớn, vì không có nước thì da không còn gì để bám vào xương nữa', 'The skin drops off in large flakes, because without any water there is nothing left to hold it to the bone'), q('Tay con lúc khô có rụng da không?', 'Does your skin fall off when dry?')]
            ],
            q('Các bác sĩ thật sự dùng kem này thay cho chậu nước khi cần thử thần kinh.', 'Doctors really do use this cream in place of a bowl of water to test nerves.'),
            { svg: figP2, alt: q('Tuýp kem.', 'A tube of cream.') }),
          mc('b11nh-p3', 'explain',
            q('Cả người ngâm trong bồn, mà bụng với lưng không nhăn như đầu ngón tay, ngón chân. Vì sao?', 'Your whole body is in the bath, yet belly and back do not wrinkle like fingers and toes. Why?'),
            [
              [q('Vì bụng không có máu', 'The belly has no blood'), q('Trầy bụng có chảy máu không?', 'Does a scraped belly bleed?')],
              [q('Da đầu ngón có lớp sừng dày, nhiều tuyến mồ hôi và nhiều mạch nhỏ co được', 'Fingertip skin is thick, packed with sweat glands and small vessels that can close'), q('Chỗ có đủ đồ nghề mới có nếp nhăn rõ.', 'Clear wrinkles need all that equipment.'), true],
              [q('Vì bụng nổi trên mặt nước', 'The belly floats above the water'), q('Nằm sấp thì sao?', 'What if you lie face down?')],
              [q('Vì ngón tay ở xa tim nhất nên nước tắm phải mất cả ngày mới chui được từ tim ra tới đó rồi ở luôn lại', 'As fingers are furthest from the heart, bath water needs all day to creep there from the heart and then stays'), q('Nước tắm vào da từ phía nào?', 'From which side does bath water reach the skin?')]
            ],
            q('Những mạch nhỏ này cũng giúp tay chân giữ nhiệt. Trời lạnh chúng co lại, nên đầu ngón lạnh trước tiên.', 'Those small vessels also save heat. They close in the cold, so fingertips chill first.'),
            { svg: figP3, alt: q('Cái bụng.', 'A belly.') }),
          {
            id: 'b11nh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lệnh từ tuỷ sống đi 0,9 m tới đầu ngón, theo sợi thần kinh chậm, 1,5 m/s. Mất bao nhiêu giây?', 'An order travels 0.9 m from the spinal cord to a fingertip along a slow nerve fibre at 1.5 m/s. How many seconds does it take?'),
            figure: { svg: figP4, alt: q('Đường thần kinh.', 'A nerve path.') },
            answer: 0.6, tolerance: 0, unit: q('s', 's'),
            commonErrors: [
              { value: 1.35, feedback: q('Con nhân. Thời gian bằng quãng đường chia tốc độ.', 'You multiplied. Time is distance over speed.') },
              { value: 2.4, feedback: q('Con cộng hai số khác đơn vị.', 'You added two different quantities.') }
            ],
            wrongFeedback: q('Mỗi giây nó đi được bao xa?', 'How far does it get in a second?'),
            hint: q('0,9 chia 1,5.', '0.9 divided by 1.5.'),
            explain: q('Chưa tới một giây. Vậy phần chậm không phải là lệnh, mà là lúc nước ngấm đủ để khởi động nó.', 'Under a second. So the slow part is not the order but the time water needs to set it off.')
          },
          {
            id: 'b11nh-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc nhúng tay tới lúc nhăn: xếp thứ tự.', 'From dipping your hand to wrinkles: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước ngấm vào ống mồ hôi', 'Water seeps into sweat ducts') },
              { text: q('Dây giao cảm phát lệnh', 'Sympathetic nerves send an order') },
              { text: q('Mạch máu nhỏ co lại', 'Small vessels narrow') },
              { text: q('Đầu ngón xẹp, da gấp thành nếp', 'The tip shrinks and skin folds') }
            ],
            wrongFeedback: q('Lệnh có trước, mạch làm theo sau.', 'The order comes first, then vessels obey.'),
            hint: q('Ngấm, lệnh, co, gấp.', 'Seep, order, narrow, fold.'),
            explain: q('Lên bờ, mạch nở ra trở lại và các nếp phẳng dần.', 'Out of the water, vessels reopen and the folds fade.')
          },
          mc('b11nh-p6', 'compute',
            q('Giả sử nhặt một rổ bi ướt, tay thường mất 150 giây. Tay nhăn làm bớt được 12% thời gian. Tay nhăn mất bao lâu?', 'Suppose picking up a basket of wet marbles takes smooth hands 150 seconds. Wrinkled hands need 12% less time. How long is that?'),
            [
              [q('132 giây', '132 seconds'), q('12% của 150 là 18, lấy 150 trừ đi.', '12% of 150 is 18; take it from 150.'), true],
              [q('138 giây', '138 seconds'), q('Con trừ thẳng 12. Đó là phần trăm.', 'You took away 12. It is a percentage.')],
              [q('18 giây', '18 seconds'), q('Đó là phần bớt được.', 'That is the time saved.')],
              [q('168 giây', '168 seconds'), q('Con cộng thêm. Đề nói bớt.', 'You added. It says less.')]
            ],
            q('Có nhóm nghiên cứu đo thấy lợi như vậy, nhóm khác làm lại thì không. Khoa học hay phải làm lại cho chắc.', 'One team measured such a gain; another repeated it and saw none. Science often has to be repeated.'),
            { svg: figP6, alt: q('Mấy viên bi ướt.', 'A few wet marbles.') })
        ]
      },
      apply: {
        intro: q('Ngón út trơn láng của em, quả bóng xẹp, và ngón tay trắng bệch.', 'A sibling’s smooth finger, a limp balloon, and chalk-white fingers.'),
        questions: [
          mc('b11nh-a1', 'real-world',
            q('Em con hai tháng trước bị kính cắt sâu ở ngón út, da đã lành. Tắm xong, chín ngón nhăn, riêng ngón út trơn. Con làm gì?', 'Two months ago glass cut your little sibling’s little finger deeply. The skin has healed. After a bath nine fingers wrinkle, but not that one. What do you do?'),
            [
              [q('Kể ba mẹ nghe để đưa em đi khám, vì có thể dây thần kinh chưa lành', 'Tell your parents so a doctor can check, as the nerve may not have healed'), q('Hỏi thêm em: ngón đó có tê không?', 'Ask too: does that finger feel numb?'), true],
              [q('Ngâm riêng ngón út trong nước thật nóng cho tới lúc nó nhăn, vì nước nóng hơn thì lệnh sẽ mạnh hơn', 'Hold that finger in very hot water until it wrinkles, because hotter water is bound to send a stronger order'), q('Ngón bị tê có biết nóng mà rút ra không?', 'Would a numb finger feel the heat and pull away?')],
              [q('Mừng vì ngón đó đẹp nhất', 'Be glad it looks the nicest'), q('Trơn ở đây là tốt hay là thiếu gì?', 'Is smooth good here, or is something missing?')],
              [q('Cào nhẹ cho nó nhăn', 'Scratch it until it folds'), q('Vết cào có làm mạch co không?', 'Would a scratch narrow the vessels?')]
            ],
            q('Ngón bị mất cảm giác rất dễ bị phỏng hay đứt mà không hay. Phát hiện sớm thì còn nhiều cách chữa.', 'A finger that has lost feeling is easily burned or cut unnoticed. Found early, there is more that can be done.'),
            { svg: figA1, alt: q('Hai ngón, một ngón có băng.', 'Two fingers, one bandaged.') }),
          mc('b11nh-a2', 'connect',
            q('Quả bóng bay để qua đêm, hơi bên trong bớt đi, lớp vỏ cao su nhăn nhúm. Giống điều gì trong bài?', 'A party balloon is left overnight. It loses some air and its rubber skin goes crinkly. What in the lesson is this like?'),
            [
              [q('Lệnh chạy theo dây thần kinh', 'An order running down a nerve'), q('Có gì truyền tin trong quả bóng không?', 'Does anything send messages in a balloon?')],
              [q('Nước ngấm vào ống mồ hôi', 'Water seeping into sweat ducts'), q('Có thứ gì đi vào quả bóng không?', 'Is anything entering the balloon?')],
              [q('Nếp gập ở khớp ngón tay', 'Creases at a knuckle'), q('Nếp ở khớp có từ khi nào?', 'When did knuckle creases appear?')],
              [q('Đầu ngón bớt máu, lớp da bên ngoài thành thừa', 'The fingertip holds less blood, so its outer skin is too large'), q('Bên trong nhỏ lại, vỏ thì vẫn cỡ cũ.', 'The inside shrinks; the cover does not.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bóng xì là do rò rỉ. Đầu ngón xẹp là do cơ thể chủ động ra lệnh.', 'The picture breaks at one point: a balloon leaks. A fingertip shrinks because the body orders it to.'),
            { svg: figA2, alt: q('Quả bóng xẹp nhăn.', 'A crinkled balloon.') }),
          {
            id: 'b11nh-a3', type: 'open', kind: 'explain',
            prompt: q('Trời lạnh, vài ngón tay của bạn con bỗng trắng bệch, tê và đau. Bạn nói: “Kệ đi, như tắm lâu thôi mà.” Con nói gì?', 'On a cold day some of your friend’s fingers go chalk white, numb and sore. “Never mind,” they say, “it is just like a long bath.” What do you say?'),
            figure: { svg: figA3, alt: q('Ngón tay trắng và bông tuyết.', 'A white finger and a snowflake.') },
            points: [
              q('Chỉ ra chỗ khác: nhăn do nước thì không đau, không tê, không trắng từng ngón.', 'Point out the difference: bath wrinkles do not hurt, go numb or turn single fingers white.'),
              q('Giúp ngay: vào chỗ ấm, ủ tay dưới nách hoặc nước ấm vừa, không hơ lửa, không chà mạnh.', 'Help now: get indoors, warm hands under the arms or in lukewarm water; no fire, no hard rubbing.'),
              q('Khuyên kể ba mẹ và đi khám nếu còn bị lại.', 'Suggest telling parents and seeing a doctor if it returns.')
            ],
            model: q('Không giống đâu. Tắm lâu thì tay nhăn chứ có đau với tê vầy đâu. Vô trong nhà đi, kẹp tay vô nách cho ấm từ từ, đừng hơ lửa, tay đang tê phỏng cũng không biết. Lát nữa nói với ba mẹ nha. Bị hoài thì nên đi khám, để bác sĩ coi mạch máu ra sao.', 'It is not the same. A long bath wrinkles fingers but does not make them hurt or go numb. Come inside and warm them slowly under your arms. No fire: numb fingers will not feel a burn. Tell your parents later. If it keeps happening, let a doctor check your blood vessels.'),
            explain: q('Ngón vẫn trắng, cứng hoặc tê sau khi ủ ấm thì phải tới cơ sở y tế ngay.', 'If fingers stay white, hard or numb after warming, get medical help at once.')
          }
        ],
        mission: q('Một tay ngâm nước ấm như nước tắm em bé, tay kia nước mát. Cứ 5 phút xem một lần, tới 20 phút. Tay nào nhăn trước? Rồi nhặt 10 viên bi ướt bằng tay nhăn, hôm sau làm lại bằng tay thường.', 'Soak one hand in water as warm as a baby’s bath, the other in cool water. Look every 5 minutes, up to 20. Which wrinkles first? Then pick up 10 wet marbles with wrinkled hands, and next day with smooth ones.')
      },
      review: {
        cards: [
          { id: 'b11nh-r1', front: q('Vì sao ngón mất thần kinh không nhăn?', 'Why does a finger without its nerve stay smooth?'), back: q('Không có lệnh cho mạch co.', 'No order reaches the vessels.') },
          { id: 'b11nh-r2', front: q('Lúc nhăn, máu tới đầu ngón nhiều hay ít hơn?', 'Does a wrinkled tip get more or less blood?'), back: q('Ít hơn.', 'Less.') },
          { id: 'b11nh-r3', front: q('Hệ thần kinh nào lo việc này?', 'Which nerves handle this?'), back: q('Giao cảm, chạy tự động.', 'Sympathetic ones, by themselves.') },
          { id: 'b11nh-r4', front: q('Nhăn có giúp cầm đồ ướt không?', 'Do wrinkles help grip wet things?'), back: q('Còn tranh cãi.', 'Still debated.') },
          { id: 'b11nh-r5', front: q('Bác sĩ dùng nó để làm gì?', 'What do doctors use it for?'), back: q('Thử thần kinh ở ngón tay.', 'Testing nerves in the fingers.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
