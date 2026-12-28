/* Lesson: b11-pain — Cảm giác đau (Sinh học 11, cảm ứng ở động vật). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-pain/volume'].model, D = M.draw;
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
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function brain(x) { return '<path d="M' + (x - 24) + ',66 Q' + (x - 26) + ',38 ' + (x + 4) + ',38 Q' + (x + 28) + ',38 ' + (x + 28) + ',62 Q' + (x + 28) + ',82 ' + (x + 8) + ',82 H' + (x - 10) + ' Q' + (x - 24) + ',82 ' + (x - 24) + ',66 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>'; }
  function bolt(x, y, c) { return path('M' + (x + 6) + ',' + (y - 14) + ' L' + (x - 5) + ',' + (y + 2) + ' H' + (x + 5) + ' L' + (x - 6) + ',' + (y + 16), c || RD, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(76, 44, 9, '#fed7aa') + rect(64, 56, 24, 38, '#86efac', 7) + path('M94,62 L112,76', INK, 5) + sep(134) + big(266, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSensor = centred(rect(56, 54, 84, 40, '#fed7aa', 4) + path('M72,92 V72 M72,72 L64,62 M72,72 L80,62 M98,92 V72 M98,72 L90,62 M98,72 L106,62 M124,92 V72 M124,72 L116,62 M124,72 L132,62', OR, 3), 102);
  var figRoads = centred(path('M58,50 H128 M118,42 L130,50 L118,58', RD, 7) + path('M58,84 H100 M94,78 L102,84 L94,90', BL, 4), 106);
  var figBuild = centred(brain(82) + bolt(82, 60), 116);

  /* learning part 2 */
  var figGate = centred(rect(62, 38, 10, 56, '#a8a29e', 2) + rect(118, 38, 10, 56, '#a8a29e', 2) + path('M74,66 H92 M116,66 H100', GN, 7), 105);
  var figShare = centred(ball(66, 46, 8, '#ef4444') + ball(66, 84, 8, '#fdba74') + path('M76,48 L104,64 M76,82 L104,66 M104,65 H136', INK, 4), 103);
  var figMap = centred(brain(82) + path('M74,70 V56 M80,70 V50 M86,70 V50 M92,70 V56', BL, 4), 116);

  /* learning part 3 */
  var figBell = centred('<path d="M58,82 Q64,78 64,60 Q64,40 82,40 Q100,40 100,60 Q100,78 106,82 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 89, 4, INK), 118);
  var figLong = centred(rect(56, 38, 54, 52, '#fff', 4) + rect(56, 38, 54, 12, '#ef4444', 4) + path('M64,62 H102 M64,72 H102 M64,82 H102', GY, 4), 117);

  /* questions */
  var figC1 = card(person(72, '#fcd34d') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M68,62 H100 L84,94 Z" fill="#d97706" stroke="' + INK + '" stroke-width="3"/>' + ball(84, 50, 14, '#fbcfe8') + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP1 = card(rect(58, 36, 46, 58, '#1e293b', 3) + path('M81,44 V86 M70,54 H92 M70,65 H92 M72,76 H90', '#e2e8f0', 4) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP2 = card(rect(92, 34, 8, 60, '#bae6fd', 1) + path('M80,64 H58 M112,64 H134', INK, 6) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP3 = card(ball(84, 64, 22, '#fff') + path('M84,54 L94,62 L90,74 H78 L74,62 Z', INK, 4) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP4 = card(path('M64,38 V78 Q64,90 76,90 H104', INK, 8) + bolt(118, 72) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 40, 16, 54, '#fca5a5', 2) + rect(92, 54, 16, 40, '#86efac', 2) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#d8b4fe') + path('M88,34 L100,28 M90,46 H104', RD, 4) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 34, 36, 26, '#fde68a', 2) + rect(58, 66, 36, 26, '#fdba74', 2) + path('M96,47 H112 V79 H96 M112,63 H128', INK, 4) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figA3 = card(rect(74, 50, 48, 18, '#e0f2fe', 3) + path('M72,59 H58 M58,50 V68 M124,59 H146', INK, 4) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figSummary = centred(brain(82) + bolt(82, 60), 116);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-pain',
    version: 1,
    minutes: 45,
    summary: q('Da chỉ gửi tin báo; não mới dựng nên cảm giác đau. Vì vậy đau có thể to lên, nhỏ đi, sai chỗ, hay còn mãi dù đã lành.', 'Skin only sends signals; the brain builds the pain. So pain can grow, shrink, be misplaced, or outlast the wound.'),
    terms: [q('cảm giác đau', 'pain'), q('tuỷ sống', 'spinal cord'), q('chi ma', 'phantom limb'), q('đau lan', 'referred pain')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-27', title: q('Cơ chế gây đau và mức chịu đau của mỗi người', 'How pain arises and why people differ (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-HHKj_hwYVU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Còn cảm thấy cánh tay đã mất không? (tiếng Anh)', 'Can you still feel a limb that is gone?'), url: 'https://www.youtube.com/watch?v=KdihphPp1Q0' }
    ],
    steps: {
      hook: {
        scenario: q('Chú hàng xóm mất bàn tay phải đã mười năm. Vậy mà có đêm chú vẫn thấy bàn tay ấy nắm chặt, đau tới toát mồ hôi.', 'A neighbour lost his right hand ten years ago. Yet some nights he feels that hand clenched so tight that he sweats with pain.'),
        prompt: q('Bàn tay không còn, vậy cơn đau từ đâu ra?', 'The hand is gone, so where does the pain come from?'),
        figure: { svg: figHook, alt: q('Một người đàn ông mất bàn tay.', 'A man without a hand.') },
        options: [
          { text: q('Chú nhớ lại rồi tưởng tượng ra', 'He remembers it and imagines things') },
          { text: q('Vết sẹo bị nhiễm trùng', 'The scar is infected') },
          { text: q('Não vẫn dựng nên bàn tay ấy', 'His brain still builds that hand') }
        ],
        answer: 2,
        reveal: q('Đó là chi ma, rất nhiều người mất tay chân từng gặp. Trong não vẫn còn vùng lo cho bàn tay cũ. Không nhận được tin thật, lại thêm tin lộn xộn từ đầu dây bị cắt, nó tự dựng cảm giác. Cơn đau này là thật, không phải chú yếu đuối.', 'This is a phantom limb, and very many people who lose a limb have felt it. The brain keeps a region for the old hand. With no true signals, and jumbled ones from the cut nerves, it builds a feeling by itself. The pain is real, not weakness.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-pain/volume',
        tasks: [
          { id: 'b11pn-t1', auto: true, text: q('Mở Vặn to hay vặn nhỏ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Louder or softer. Get 4 cases right on the first guess.') },
          { id: 'b11pn-t2', auto: true, text: q('Mở Hỏng ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the damage. Get 4 cases right on the first guess.') },
          { id: 'b11pn-t3', auto: false, text: q('Nhờ người nhà bóp nhẹ cẳng tay con, rồi vừa bóp vừa xoa chỗ bên cạnh. Lúc nào thấy rõ hơn? Kể rồi đánh dấu.', 'Ask someone to squeeze your forearm lightly, then squeeze while rubbing next to it. When did you feel it more? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đau được làm ra ở đâu?', 'Where is pain made?'), items: [
              { svg: figSensor, alt: q('Lớp da có nhiều đầu dây.', 'Skin with many nerve endings.'), text: q('Trong da có những **đầu dây trần**. Chúng báo khi gặp **nóng quá, bị ép mạnh, hoá chất**.', 'Skin holds **bare nerve endings**. They fire when met by **too much heat, hard pressure, chemicals**.') },
              { svg: figRoads, alt: q('Mũi tên đỏ dài và mũi tên xanh ngắn.', 'A long red arrow and a short blue one.'), text: q('Tin đi **hai đường**: đường nhanh cho cơn **nhói**, đường chậm cho cơn **âm ỉ**.', 'Signals take **two roads**: a fast one for the **sharp** pain, a slow one for the **dull ache**.') },
              { svg: figBuild, alt: q('Bộ não có tia sét.', 'A brain with a lightning bolt.'), text: q('Tới **não**, tin mới **thành đau**. Não còn xét thêm: có nguy không, đang lo hay đang vui.', 'In the **brain** the signal **becomes pain**. The brain also weighs danger, worry and mood.') }
          ] },
          { type: 'check', question: mc('b11pn-c1', 'predict',
            q('Vài người sinh ra đã không biết đau, vì một cửa ion ở dây báo đau bị hỏng. Tuổi thơ của họ thế nào?', 'A few people are born unable to feel pain, because one ion gate in their pain nerves is broken. What is childhood like for them?'),
            [
              [q('Vui hơn hẳn, vì chẳng có gì phải sợ', 'Far happier, with nothing at all to fear'), q('Lấy gì nhắc họ rụt tay khỏi bếp?', 'What tells them to pull back from a stove?')],
              [q('Đầy sẹo bỏng, vết cắn lưỡi, gãy xương mà không hay', 'Full of burns, bitten tongues and unnoticed fractures'), q('Không có chuông thì phải nhìn, phải kiểm tra từng chút.', 'With no alarm, everything must be checked by eye.'), true],
              [q('Không khác gì ai, vì mắt nhìn được là đủ để tránh hết nguy hiểm', 'Like anyone else’s, as sight alone is enough to avoid every danger'), q('Lúc ngủ, hay lúc quay lưng, thì mắt có thấy không?', 'Do eyes help when you sleep or turn your back?')],
              [q('Khoẻ hơn vì vết thương mau lành', 'Healthier, as wounds heal faster'), q('Không biết mình bị thương thì có giữ gìn chỗ ấy không?', 'Would you protect a wound you did not know of?')]
            ],
            q('Bệnh này rất hiếm. Ba mẹ phải soi khắp người con mỗi ngày xem có vết thương mới nào không.', 'This is very rare. Parents have to look the child over every day for new wounds.'),
            { svg: figC1, alt: q('Một em bé.', 'A child.') }) },
          { type: 'chain', title: q('Tin đau bị chỉnh, bị nhầm', 'Signals adjusted and mixed up'), items: [
              { svg: figGate, alt: q('Hai cột cổng khép gần kín.', 'A gate almost closed.'), text: q('Tuỷ sống như **cánh cổng**. Tin **chạm** đi vào làm cổng **khép bớt** với tin đau.', 'The spinal cord is like a **gate**. **Touch** signals coming in **partly close** it to pain.') },
              { svg: figShare, alt: q('Hai đường nhập thành một.', 'Two lines joining into one.'), text: q('Nội tạng và da nhiều khi **chung đường** vào tuỷ, nên não **đoán sai nơi gửi**: **đau lan**.', 'Organs and skin often **share a path** into the cord, so the brain **misjudges the sender**: **referred pain**.') },
              { svg: figMap, alt: q('Bộ não có hình bàn tay.', 'A brain with a hand drawn in it.'), text: q('Não có **bản đồ cơ thể**. Mất tay rồi, phần bản đồ ấy **vẫn còn**: **chi ma**.', 'The brain keeps a **map of the body**. When a hand is lost its patch **remains**: a **phantom limb**.') }
          ] },
          { type: 'check', question: mc('b11pn-c2', 'explain',
            q('Ăn kem quá nhanh thì buốt trán, mà trán đâu có chạm kem. Vì sao?', 'Eat ice cream too fast and your forehead aches, though no ice cream touched it. Why?'),
            [
              [q('Vì hơi lạnh bay từ miệng lên trán', 'Because cold air rises from mouth to forehead'), q('Hơi lạnh nặng hay nhẹ hơn không khí quanh nó?', 'Is cold air heavier or lighter than the air around?')],
              [q('Vì não bị đông lạnh một lúc', 'Because the brain freezes for a moment'), q('Não mà đông thật thì con còn ngồi đó được không?', 'Would you still be sitting there?')],
              [q('Vì vòm miệng và trán báo tin chung dây, não đoán nhầm chỗ', 'Because palate and forehead share a nerve, and the brain picks the wrong place'), q('Vòm miệng mới là chỗ bị lạnh đột ngột.', 'It is the palate that was chilled so suddenly.'), true],
              [q('Vì đường trong kem ngấm lên trán rất nhanh, rồi làm da co lại', 'Because sugar from the ice cream seeps up to the forehead and tightens the skin'), q('Uống nước đá không đường có bị vậy không?', 'Does iced water without sugar do it too?')]
            ],
            q('Áp lưỡi ấm lên vòm miệng một lúc là dịu. Lần sau ăn từng miếng nhỏ.', 'Press a warm tongue to the roof of your mouth and it eases. Next time take small bites.'),
            { svg: figC2, alt: q('Cây kem.', 'An ice cream.') }) },
          { type: 'chain', title: q('Đau mới và đau lâu', 'New pain and long pain'), items: [
              { svg: figBell, alt: q('Cái chuông.', 'A bell.'), text: q('Đau **mới** là **chuông báo**: dừng lại, tìm chỗ hỏng, giữ cho nó lành.', '**New** pain is an **alarm**: stop, find the damage and let it heal.') },
              { svg: figLong, alt: q('Tờ lịch.', 'A calendar.'), text: q('Đau **quá ba tháng** thì nhiều khi chính cái chuông **nhạy quá mức**. Cần bác sĩ, **vận động nhẹ**, ngủ đủ.', 'Pain **beyond three months** often means the alarm is **too touchy**. It needs a doctor, **gentle movement** and sleep.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Cổng ở tuỷ sống là cách nói cho dễ hiểu. Thật ra đó là nhiều tế bào thần kinh, có loại kích thích, có loại ức chế.', 'The gate is a way of speaking. Really it is many nerve cells, some exciting and some calming.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tin này gửi từ đâu, và não đang vặn to hay vặn nhỏ?', 'Ask: where was this sent from, and is the brain turning it up or down?') },
        keyPoints: [
          { svg: figBuild, alt: q('Bộ não có tia sét.', 'A brain with a bolt.'), text: q('Da gửi tin, não dựng nên cơn đau.', 'Skin sends word; the brain builds the pain.') },
          { svg: figShare, alt: q('Hai đường nhập một.', 'Two lines joining.'), text: q('Chung đường nên não có thể đoán sai chỗ.', 'Shared paths can fool the brain.') },
          { svg: figLong, alt: q('Tờ lịch.', 'A calendar.'), text: q('Đau quá ba tháng: đi khám, đừng chịu một mình.', 'Pain beyond three months: see a doctor.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung chạy trên dây và rụt tay không cần hỏi não. Bài này theo bản tin thứ hai, bản tin đi lên não.', 'You know impulses run along nerves, and that a hand pulls back without asking the brain. This lesson follows the second message, the one that goes up.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pn-p1', 'find-error',
            q('Bà đau lưng đã hai năm. Phim chụp không thấy gì, chú con bảo: “Vậy là má giả bộ rồi.” Nhầm ở đâu?', 'Grandma’s back has hurt for two years. The scan shows nothing, and your uncle says: “Then she is making it up.” Where is the slip?'),
            [
              [q('Phim chụp xương thì lúc nào cũng sai, bác sĩ giỏi không ai dùng nữa', 'Bone scans are always wrong, and no good doctor uses them any longer'), q('Gãy xương thì người ta tìm ra bằng gì?', 'How do they find a broken bone?')],
              [q('Người già ai cũng đau nên không cần đi khám', 'All old people hurt, so there is no need for a doctor'), q('Bà của bạn con có ai không đau lưng không?', 'Does every grandmother you know have a bad back?')],
              [q('Đau lưng thì phải nằm yên trên giường mới hết được', 'A sore back gets better just by lying still in bed'), q('Nằm hoài thì cơ lưng khoẻ lên hay yếu đi?', 'Do back muscles grow stronger or weaker in bed?')],
              [q('Phim chụp xương, không chụp được cơn đau; đau vẫn là thật', 'A scan shows bones, not pain; the pain is still real'), q('Đường báo đau có thể tự nhạy lên dù xương lành.', 'The pathway can grow touchy though the bones are sound.'), true]
            ],
            q('Nói “con tin má đau” đã là giúp rồi. Sau đó cùng bà đi khám, tập nhẹ theo hướng dẫn, ngủ cho đủ.', 'Saying “I believe you” already helps. Then see a doctor together, exercise gently as advised, and sleep enough.'),
            { svg: figP1, alt: q('Tấm phim chụp lưng.', 'A scan of a back.') }),
          mc('b11pn-p2', 'what-if',
            q('Người mất tay trái đặt gương sao cho hình tay phải hiện đúng chỗ tay trái, rồi mở nắm tay ra. Có thể xảy ra gì?', 'Someone without a left hand sets a mirror so the right hand appears where the left would be, then opens the fist. What may happen?'),
            [
              [q('Tay trái mọc lại dần dần', 'The left hand slowly grows back'), q('Gương có làm tế bào mọc ra không?', 'Can a mirror grow cells?')],
              [q('Không gì cả, vì đau thì không dính tới mắt', 'Nothing, as pain has no link with sight'), q('Nhìn chằm chằm vào mũi tiêm thì thấy sao?', 'How does it feel to stare at a needle?')],
              [q('Não thấy “tay trái” duỗi ra, có người bớt đau', 'The brain sees the “left hand” relax, and some feel relief'), q('Mắt cũng góp tin cho cái bản đồ trong não.', 'Eyes feed the map in the brain as well.'), true],
              [q('Tay phải sẽ bắt đầu đau thay cho tay trái đã mất', 'The right hand starts to hurt in place of the lost left one'), q('Soi gương mỗi sáng con có đau tay không?', 'Does your hand hurt when you look in a mirror?')]
            ],
            q('Cách này rẻ và an toàn, nhưng không phải ai cũng đỡ. Người bệnh nên tập cùng chuyên viên phục hồi chức năng.', 'It is cheap and safe, but does not help all. It is best done with a rehabilitation therapist.'),
            { svg: figP2, alt: q('Tấm gương và hai cánh tay.', 'A mirror and two arms.') }),
          mc('b11pn-p3', 'explain',
            q('Một cầu thủ đá hết trận mới biết mình bị rách chân. Sao lúc đang đá không thấy đau?', 'A player finishes the match before noticing a cut leg. Why was there no pain while playing?'),
            [
              [q('Vì chạy nhanh thì dây thần kinh ở chân ngừng gửi tin đi khắp cơ thể', 'Because running fast stops the leg nerves from sending signals round the body'), q('Vậy sao chân vẫn điều khiển được bóng?', 'Then how could the foot still control the ball?')],
              [q('Vì lúc nguy cấp, não gửi lệnh xuống vặn nhỏ tin đau', 'Because in a crisis the brain sends orders down to quieten pain'), q('Đang chạy thoát thân thì ngồi xuống xoa chân là chết.', 'Stopping to rub your leg could be fatal when fleeing.'), true],
              [q('Vì vết rách lúc ấy chưa có thật', 'Because the cut was not yet there'), q('Vậy máu trên vớ ở đâu ra?', 'Then where did the blood on the sock come from?')],
              [q('Vì cầu thủ đã quen chịu đau', 'Because players are used to pain'), q('Lúc nghỉ, người ấy có thấy đau không?', 'Did it hurt once they rested?')]
            ],
            q('Bởi vậy sau va chạm mạnh phải dừng lại kiểm tra, nhất là khi đập đầu. Không thấy đau chưa chắc là không sao.', 'So stop and check after a hard knock, above all to the head. No pain does not prove no harm.'),
            { svg: figP3, alt: q('Quả bóng đá.', 'A football.') }),
          {
            id: 'b11pn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Từ ngón chân tới tuỷ sống dài 80 cm. Tin nhói chạy 20 mét mỗi giây, tin âm ỉ chạy 1 mét mỗi giây. Tin âm ỉ tới trễ hơn bao nhiêu mili giây?', 'Toe to spinal cord is 80 cm. The sharp signal runs 20 metres a second, the dull one 1 metre a second. How many milliseconds later does the dull one arrive?'),
            figure: { svg: figP4, alt: q('Bàn chân bị va.', 'A stubbed foot.') },
            answer: 760, tolerance: 0, unit: q('mili giây', 'milliseconds'),
            commonErrors: [
              { value: 800, feedback: q('Đó là thời gian của tin âm ỉ. Tin nhói cũng mất một chút.', 'That is the dull signal’s time. The sharp one takes a little too.') },
              { value: 840, feedback: q('Con cộng hai thời gian. Trễ hơn thì làm phép gì?', 'You added the two times. What do you do for “how much later”?') }
            ],
            wrongFeedback: q('Đổi 80 cm ra mét rồi chia cho từng tốc độ.', 'Turn 80 cm into metres, then divide by each speed.'),
            hint: q('0,8 : 1 = 0,8 giây; 0,8 : 20 = 0,04 giây.', '0.8 ÷ 1 = 0.8 seconds; 0.8 ÷ 20 = 0.04 seconds.'),
            explain: q('800 − 40 = 760 mili giây. Vì vậy vấp chân thì nhói lên một cái, gần một giây sau mới tới cơn nhức.', '800 − 40 = 760 milliseconds. So a stubbed toe gives a sharp jab, and the ache follows almost a second later.')
          },
          {
            id: 'b11pn-p5', type: 'order', kind: 'predict',
            prompt: q('Con vấp ngón chân vào chân giường. Xếp thứ tự.', 'You stub a toe on the bed leg. Put these in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đầu dây ở ngón chân bị ép', 'Nerve endings in the toe are squeezed') },
              { text: q('Tin chạy vào tuỷ sống', 'The signal runs into the spinal cord') },
              { text: q('Não nhận tin và dựng cảm giác đau', 'The brain gets it and builds the pain') },
              { text: q('Con cúi xuống ôm ngón chân mà xoa', 'You bend down and rub the toe') }
            ],
            wrongFeedback: q('Phải có cảm giác đau rồi mới xoa.', 'You rub only after you feel it.'),
            hint: q('Da, tuỷ, não, tay.', 'Skin, cord, brain, hand.'),
            explain: q('Xoa không chỉ là thói quen: tin chạm đi vào tuỷ sống và làm tin đau yếu bớt.', 'Rubbing is no mere habit: touch signals enter the cord and weaken the pain signal.')
          },
          mc('b11pn-p6', 'compute',
            q('Trước khi tập đi bộ, bà chấm cơn đau lưng 8 điểm. Sau vài tháng còn 6 điểm. Cơn đau giảm bao nhiêu phần trăm?', 'Before taking up walking, Grandma scored her back pain 8. Some months later it is 6. By what percentage has it dropped?'),
            [
              [q('25%', '25%'), q('(8 − 6) : 8 = 0,25.', '(8 − 6) ÷ 8 = 0.25.'), true],
              [q('33%', '33%'), q('Con chia cho điểm lúc sau. Phải so với lúc nào?', 'You divided by the later score. Which should you compare with?')],
              [q('75%', '75%'), q('Đó là phần còn lại. Đề hỏi phần đã giảm.', 'That is the part that remains. The drop is asked.')],
              [q('2%', '2%'), q('Đó là số điểm giảm, chưa phải phần trăm.', 'That is the drop in points, not a percentage.')]
            ],
            q('Điểm đau do chính người bệnh chấm, vì không máy nào đo thay được. Ghi mỗi ngày thì bác sĩ thấy rõ bài tập có giúp không.', 'Only the patient can score it, as no machine measures pain. A daily note shows the doctor whether the exercise helps.'),
            { svg: figP6, alt: q('Hai cột cao thấp.', 'Two bars, one lower.') })
        ]
      },
      apply: {
        intro: q('Bà mỏi hàm, cái chuông chung dây, và mũi tiêm của em.', 'Grandma’s sore jaw, a shared doorbell, and a vaccine.'),
        questions: [
          mc('b11pn-a1', 'real-world',
            q('Bà đang ngồi thì kêu mỏi hàm, nặng vai trái, vã mồ hôi, buồn nôn. Bà nói: “Chắc đau răng.” Con làm gì?', 'Grandma is sitting down when her jaw aches, her left shoulder feels heavy, she sweats and feels sick. She says: “Just toothache.” What do you do?'),
            [
              [q('Gọi 115 ngay, cho bà ngồi nghỉ, ở cạnh bà', 'Call 115 now, let her sit and rest, and stay with her'), q('Đau hàm kèm vã mồ hôi có thể là tim.', 'A sore jaw with sweating may be the heart.'), true],
              [q('Lấy thuốc đau răng cho bà uống rồi chờ xem sao', 'Give her some toothache medicine and wait to see how it goes'), q('Đau răng có làm vã mồ hôi, nặng vai không?', 'Does toothache make a shoulder heavy?')],
              [q('Xoa dầu nóng lên vai cho bà', 'Rub hot balm on her shoulder'), q('Lỡ chỗ hỏng không nằm ở vai thì sao?', 'What if the shoulder is not where the damage is?')],
              [q('Hẹn nha sĩ sáng mai', 'Book a dentist for the morning'), q('Nếu là tim thì chờ tới sáng được không?', 'If it is the heart, can it wait until morning?')]
            ],
            q('Phụ nữ, người lớn tuổi, người tiểu đường lên cơn đau tim có khi không đau ngực. Nhớ giờ bắt đầu để báo cho cấp cứu.', 'Women, older people and those with diabetes may have a heart attack without chest pain. Note when it began, to tell the crew.'),
            { svg: figA1, alt: q('Người bị đau ở hàm.', 'A person with a sore jaw.') }),
          mc('b11pn-a2', 'connect',
            q('Hai căn hộ mắc chung một dây chuông cửa. Khách bấm ở tầng trên mà người tầng dưới chạy ra mở. Giống điều gì trong bài?', 'Two flats share one doorbell wire. A visitor rings upstairs and the people downstairs run to the door. What in the lesson is this like?'),
            [
              [q('Xoa chỗ va cho bớt đau', 'Rubbing a bump to ease it'), q('Xoa là làm tin yếu đi hay là nghe nhầm nơi gửi?', 'Is that weakening a signal, or mistaking its sender?')],
              [q('Người sinh ra đã không biết đau', 'People born without pain'), q('Ở đây chuông có kêu không?', 'Does the bell ring here?')],
              [q('Tin nhói tới trước, tin âm ỉ tới sau', 'Sharp first, dull later'), q('Đó là chuyện nhanh chậm. Ở đây sai cái gì?', 'That is about speed. What goes wrong here?')],
              [q('Tim gửi tin, não lại tưởng tay gửi', 'The heart sends word and the brain blames the arm'), q('Chung dây thì người nghe khó biết ai bấm.', 'On a shared wire it is hard to tell who rang.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mở cửa ra là biết nhầm liền. Với cơn đau thì con không tự nhìn vào trong được, phải nhờ bác sĩ.', 'The picture breaks at one point: open the door and you see the mistake. With pain you cannot look inside; you need a doctor.'),
            { svg: figA2, alt: q('Hai căn hộ chung dây chuông.', 'Two flats on one bell wire.') }),
          {
            id: 'b11pn-a3', type: 'open', kind: 'explain',
            prompt: q('Em con sắp tiêm ngừa, nó khóc: “Đau lắm, em không tiêm đâu.” Con nói gì với em?', 'Your little sister is about to have a vaccine and cries: “It hurts! I will not have it.” What do you say?'),
            figure: { svg: figA3, alt: q('Ống tiêm.', 'A syringe.') },
            points: [
              q('Nói thật: có nhói, nhưng rất nhanh.', 'Be honest: it stings, but not for long.'),
              q('Cho em một việc để não bận.', 'Give her something to keep her brain busy.'),
              q('Ở bên em, không chê em nhát.', 'Stay with her and do not call her a coward.')
            ],
            model: q('Ừ, có nhói một cái thật, như kiến cắn, đếm tới ba là qua. Anh ngồi sát em nè. Em đừng nhìn kim, kể anh nghe con mèo nhà mình hôm qua làm gì đi. Lát xong hai đứa mình đi ăn chè. Sợ là bình thường mà.', 'Yes, it does sting, like an ant bite, and it is over by the time you count to three. I am right beside you. Do not look at the needle; tell me what our cat did yesterday. Afterwards we will go for something sweet. Being scared is perfectly normal.'),
            explain: q('Đừng nói “không đau đâu”: em sẽ hết tin mình. Tiêm xong ngồi lại chỗ tiêm nửa tiếng để cô y tá theo dõi.', 'Do not say “it will not hurt”: she will stop trusting you. Stay for half an hour afterwards so the nurse can watch her.')
          }
        ],
        mission: q('Hỏi người lớn trong nhà ai đang bị đau lâu ngày. Xin họ chấm điểm từ không tới mười mỗi tối trong một tuần, ghi thêm hôm đó ngủ ra sao, có đi bộ không. Cuối tuần cùng xem: ngày nào nhẹ nhất?', 'Ask whether an adult at home has had pain for a long time. Have them score it from zero to ten each evening for a week, noting sleep and walking too. At the end look together: which day was mildest?')
      },
      review: {
        cards: [
          { id: 'b11pn-r1', front: q('Cảm giác đau được dựng ở đâu?', 'Where is pain built?'), back: q('Ở não; da chỉ gửi tin.', 'In the brain; skin only sends signals.') },
          { id: 'b11pn-r2', front: q('Vì sao xoa thì bớt đau?', 'Why does rubbing help?'), back: q('Tin chạm làm cổng ở tuỷ sống khép bớt.', 'Touch signals partly close the gate in the cord.') },
          { id: 'b11pn-r3', front: q('Đau lan là gì?', 'What is referred pain?'), back: q('Hỏng một nơi mà thấy đau nơi khác.', 'Damage in one place, felt in another.') },
          { id: 'b11pn-r4', front: q('Chi ma là gì?', 'What is a phantom limb?'), back: q('Cảm giác về tay chân không còn nữa, do não dựng.', 'Feeling a limb that is gone, built by the brain.') },
          { id: 'b11pn-r5', front: q('Mỏi hàm, vã mồ hôi, nặng vai trái?', 'Sore jaw, sweating, heavy left shoulder?'), back: q('Có thể là tim. Gọi 115 ngay.', 'It may be the heart. Call 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
