/* Lesson: b12-mutation — Đột biến gene (Sinh học 12, Chương 1, Bài 4). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-mutation/slip-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', PU = '#a78bfa';
  function sickle(x) { return '<path d="M' + (x - 26) + ',84 Q' + (x - 14) + ',20 ' + (x + 30) + ',30 Q' + (x + 2) + ',50 ' + (x - 26) + ',84 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function red(x) { return dot(x, 62, 28, '#ef4444') + dot(x, 62, 12, '#fca5a5'); }
  function dna(x, w) { return path('M' + x + ',50 H' + (x + w), BL, 7) + path('M' + x + ',74 H' + (x + w), BL, 7); }
  function chn(x, y, bad) { var s = '', i; for (i = 0; i < 5; i += 1) s += dot(x + i * 24, y, 10, i === bad ? '#ef4444' : PU); return s; }
  function rod(x, y, c) { return tile(x, y, 34, 16, c); }

  var figHook = card(red(64) + go(108, 62, 146, 62, INK) + sickle(196) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKinds = card(big(70, 74, 'A T G', BL, 32) + sep(128) + big(190, 74, 'A C G', OR, 32) + sep(250) + big(320, 72, 'A T T G', OR, 26), 126);
  var figCause = card(sun(62, 62) + sep(112) + tile(136, 66, 74, 16, '#fff') + tile(196, 66, 18, 16, '#f97316') + path('M216,56 Q206,42 218,28', GREY, 5) + sep(244) + dna(270, 100), 126);
  var figRepair = card(dna(30, 46) + dna(100, 40) + go(156, 62, 200, 62, INK) + dna(224, 146), 126);

  /* learning part 2 */
  var figEffects = card(chn(26, 34, -1) + chn(26, 90, 2) + sep(154) + dot(184, 62, 10, PU) + dot(208, 62, 10, PU) + tile(224, 50, 24, 24, '#dc2626') + sep(276) + big(330, 74, 'STOP', '#dc2626', 28), 126);
  var figBody = card(tile(28, 36, 72, 52, '#fcd9b6') + path('M44,48 L84,78 M84,48 L44,78', RED, 5) + sep(126) + dot(166, 62, 20, '#fde68a') + go(196, 62, 236, 62, INK) + kid(276, 36, 0.95), 126);
  var figLuck = card(big(64, 80, '−', RED, 50) + sep(126) + big(200, 80, '=', INK, 50) + sep(268) + big(334, 80, '+', '#16a34a', 50), 126);

  /* where you meet it */
  var figSick = card(big(58, 74, 'GAG', OR, 28) + go(94, 62, 126, 62, INK) + big(166, 74, 'GUG', OR, 28) + sep(214) + red(258) + sickle(336), 126);
  var figCrop = card(dot(52, 52, 13, '#7c3aed') + dot(78, 52, 13, '#7c3aed') + dot(65, 76, 13, '#7c3aed') + path('M65,38 V22', '#16a34a', 6) + sep(116) + dot(182, 62, 32, '#fb923c') + path('M182,34 V90 M156,48 L208,76 M208,48 L156,76', '#fff7ed', 3) + sep(250) + path('M310,104 V44 M310,60 L330,44 M310,60 L290,44 M310,80 L332,64 M310,80 L288,64', '#ca8a04', 6), 126);

  /* questions */
  var figC1 = card(big(136, 48, 'ATG CCA GTA', BL, 26) + big(136, 98, 'ATG CAG TA', OR, 26) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figC1b = card(big(200, 48, 'ATG CCA GTA', BL, 28) + big(200, 100, 'ATG CAG TA', OR, 28), 126);
  var figC2 = card(big(136, 48, 'AUG GGC UUU', BL, 26) + big(136, 98, 'AUG UUU', OR, 26) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(sun(52, 62) + man(116, 40) + sep(160) + kid(206, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(30, 50, 34, 24, '#86efac') + tile(68, 50, 12, 24, '#ef4444') + tile(84, 50, 140, 24, '#bfdbfe') + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rod(34, 34, '#86efac') + rod(34, 62, '#86efac') + rod(34, 88, '#ef4444') + sep(100) + tile(126, 50, 54, 26, '#ef4444') + tile(152, 50, 28, 26, '#fff') + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(big(64, 74, 'A–T', BL, 30) + go(106, 62, 144, 62, INK) + big(188, 74, 'G–C', OR, 30) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dna(34, 80) + go(128, 62, 166, 62, INK) + path('M184,26 H244 M184,44 H244 M184,82 H244 M184,100 H244', BL, 6) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(sun(60, 62) + sep(112) + path('M132,88 Q152,74 172,88 Q192,102 212,88 Q232,74 252,88', '#0284c7', 6) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,22 V104 M112,22 V104', INK, 5) + dot(60, 36, 6, '#f59e0b') + dot(60, 60, 6, '#f59e0b') + dot(60, 84, 6, '#f59e0b') + dot(112, 48, 6, '#fff') + dot(112, 72, 6, '#fff') + dot(112, 96, 6, '#fff') + sep(150) + kid(202, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(kid(60, 36, 0.95) + sep(108) + kid(156, 36, 0.95) + kid(210, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(72, 74, 'GAG', OR, 30) + go(112, 62, 150, 62, INK) + big(194, 74, 'GUG', OR, 30) + sep(246) + chn(272, 62, 2), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-mutation',
    version: 1,
    minutes: 45,
    summary: q('Đột biến gene là thay đổi trong dãy chữ của DNA. Có cái vô hại, có cái gây bệnh, có cái giúp sinh vật sống sót.', 'A gene mutation is a change in the row of DNA letters. Some do no harm, some cause illness, some help a living thing survive.'),
    terms: [q('đột biến gene', 'gene mutation'), q('đột biến điểm', 'point mutation'), q('dịch khung', 'frameshift'), q('tác nhân đột biến', 'mutagen')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 4: Đột biến gene', 'Grade 12 biology: gene mutations (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KbjYD4Gn7PE' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Đột biến (tiếng Anh)', 'Mutations (Updated)'), url: 'https://www.youtube.com/watch?v=vl6Vlf2thvI' }
    ],
    steps: {
      hook: {
        scenario: q('Hồng cầu bình thường tròn và mềm. Ở người bệnh hồng cầu hình liềm, nó cong và cứng, kẹt lại trong mạch máu nhỏ. Cả căn bệnh ấy bắt đầu từ một chữ DNA bị đổi.', 'Normal red cells are round and soft. In sickle cell disease they are curved and stiff, and jam in small vessels. The whole illness begins with one changed DNA letter.'),
        prompt: q('Sao một chữ mà gây chuyện lớn vậy?', 'How can one letter do so much?'),
        figure: { svg: figHook, alt: q('Hồng cầu tròn và hồng cầu cong.', 'A round red cell and a curved one.') },
        options: [
          { text: q('Nó làm hỏng luôn mọi gene khác', 'It spoils all the other genes') },
          { text: q('Nó làm trong máu hết sạch iron', 'It uses up the iron in the blood') },
          { text: q('Nó đổi một mắt xích của hemoglobin', 'It changes one link of hemoglobin') }
        ],
        answer: 2,
        reveal: q('Chữ ấy đổi một bộ ba, nên hemoglobin nhận nhầm một amino acid. Mắt xích mới sợ nước, khiến các hemoglobin dính vào nhau thành sợi dài mỗi khi máu thiếu oxygen. Sợi ấy đội cong cả hồng cầu. Một chữ, một mắt xích, rồi cả tế bào.', 'That letter changes one codon, so hemoglobin gets one wrong amino acid. The new link shuns water and makes hemoglobins stick together in long fibres when oxygen is low. The fibres bend the whole cell. One letter, one link, then a whole cell.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-mutation/slip-lab',
        tasks: [
          { id: 'b12mu-t1', auto: true, text: q('Mở Đổi chữ thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What a change does. Get 4 cases right on the first guess.') },
          { id: 'b12mu-t2', auto: true, text: q('Mở Đột biến dạng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind. Get 4 cases right on the first guess.') },
          { id: 'b12mu-t3', auto: false, text: q('Chép lại một đoạn báo năm dòng thật nhanh, rồi nhờ người nhà soát. Có mấy lỗi: thay, thêm hay mất chữ? Làm xong thì đánh dấu.', 'Copy five lines of a newspaper very fast and ask someone to check. How many slips: letters swapped, added or lost? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chữ bị đổi', 'A letter changes'), items: [
              { svg: figKinds, alt: q('Dãy gốc, dãy bị thay, dãy có thêm chữ.', 'The original, one replaced and one added.'), text: q('**Đột biến gene** là thay đổi trong dãy chữ của gene. Kiểu nhỏ nhất: **thay, thêm hoặc mất một cặp**.', 'A **gene mutation** changes the letters of a gene. The smallest kinds **replace, add or lose one pair**.') },
              { svg: figCause, alt: q('Nắng, khói thuốc và DNA.', 'Sun, smoke and DNA.'), text: q('DNA có khi tự **chép sai**. **Tia UV, tia X, khói thuốc lá**, vài hoá chất và virus làm sai nhiều hơn.', 'DNA is sometimes **miscopied** on its own. **UV, X-rays, tobacco smoke**, some chemicals and viruses add more slips.') },
              { svg: figRepair, alt: q('Chỗ đứt được sửa lại.', 'A break is mended.'), text: q('Tế bào có **enzyme sửa DNA** nên phần lớn lỗi được sửa. Lỗi nào **sót lại** mới thành đột biến.', 'Cells have **repair enzymes**, so most slips are mended. The ones that **stay** become mutations.') }
          ] },
          { type: 'check', question: mc('b12mu-c1', 'explain',
            q('Một gene bị mất đúng một cặp chữ ở gần đầu. Protein thường hỏng nặng hơn khi chỉ bị thay một cặp. Vì sao?', 'A gene loses exactly one pair near its start. The protein is usually damaged far more than when one pair is replaced. Why?'),
            [
              [q('Vì mất một cặp thì hai sợi DNA rời hẳn nhau ra', 'Losing one pair makes the two strands fall apart'), q('Còn hàng trăm cặp khác vẫn đang giữ nhau mà?', 'Are hundreds of other pairs not still holding on?')],
              [q('Vì mọi bộ ba phía sau đều bị chia lệch đi', 'Every codon after it is split in the wrong place'), q('Bộ ba lệch thì gọi sai amino acid, hay gặp lệnh dừng sớm.', 'Shifted codons call wrong amino acids, or hit an early stop.'), true],
              [q('Vì gene bị mất chữ thì không thể phiên mã nữa', 'A gene missing a letter cannot be transcribed'), q('RNA polymerase có đếm số chữ trước khi chép không?', 'Does RNA polymerase count the letters before it copies?')],
              [q('Vì mất một cặp thì gene ngắn đi còn một nửa', 'Losing one pair makes the gene half as long'), q('Gene dài cả nghìn cặp, bớt một còn bao nhiêu?', 'Out of a thousand pairs, how many remain?')]
            ],
            q('Người ta gọi đó là đột biến dịch khung. Thêm một cặp cũng gây lệch y như vậy.', 'This is called a frameshift mutation. Adding one pair shifts things in just the same way.'),
            { svg: figC1, alt: q('Dãy gốc và dãy mất một chữ.', 'The original row and one with a letter lost.') }) },
          { type: 'chain', title: q('Rồi sao nữa', 'What comes next'), items: [
              { svg: figEffects, alt: q('Chuỗi y cũ, sai một mắt, dừng sớm.', 'A chain the same, one link wrong, or cut short.'), text: q('Protein có thể **không đổi**, **đổi một amino acid**, hoặc **dừng sớm**.', 'The protein may be **the same**, have **one amino acid changed**, or **stop early**.') },
              { svg: figBody, alt: q('Ở da thì thôi, ở trứng thì sang con.', 'Skin stays; an egg passes it on.'), text: q('Đột biến ở **trứng, tinh trùng** có thể sang con. Đột biến ở **tế bào cơ thể** thì không.', 'Mutations in **eggs or sperm** can pass to children. Those in **body cells** do not.') },
              { svg: figLuck, alt: q('Hại, không sao, hoặc lợi.', 'Harm, nothing, or help.'), text: q('Đột biến có thể **hại**, **vô hại** hoặc **có lợi**, tuỳ gene và **môi trường** sống.', 'A mutation may be **harmful**, **harmless** or **helpful**, depending on the gene and the **surroundings**.') }
          ] },
          { type: 'check', question: mc('b12mu-c2', 'predict',
            q('Một mRNA bắt đầu bằng AUG GGC UUU… Đột biến làm mất đúng ba chữ GGC. Chuỗi amino acid thế nào?', 'An mRNA begins AUG GGC UUU… A mutation removes exactly the three letters GGC. What about the amino acid chain?'),
            [
              [q('Sai hết từ chỗ ấy trở đi', 'All wrong from there on'), q('Con chia lại từng ba chữ xem có lệch không.', 'Split it in threes again: is anything shifted?')],
              [q('Không làm ra được chuỗi nào', 'No chain can be made at all'), q('Bộ ba mở đầu còn đó không?', 'Is the start codon still there?')],
              [q('Thiếu một mắt xích, còn lại vẫn đúng', 'One link missing, the rest still right'), q('Mất tròn một bộ ba nên các bộ ba sau không lệch.', 'A whole codon went, so later ones are not shifted.'), true],
              [q('Dài thêm một mắt xích so với trước', 'One link longer than it was before'), q('Bớt chữ thì chuỗi dài ra được không?', 'Can fewer letters give a longer chain?')]
            ],
            q('Thiếu một mắt xích đôi khi vẫn gây bệnh. Phần lớn người bệnh xơ nang thiếu đúng một amino acid ở một protein của màng tế bào.', 'Even one missing link can cause illness. Most people with cystic fibrosis lack a single amino acid in one membrane protein.'),
            { svg: figC2, alt: q('mRNA gốc và mRNA mất một bộ ba.', 'The original mRNA and one missing a codon.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSick, alt: q('GAG thành GUG, hồng cầu cong.', 'GAG becomes GUG and red cells curve.'), text: q('**Hồng cầu hình liềm**: Glu thành **Val**. Người chỉ mang **một** gene bệnh lại ít bị **sốt rét** nặng.', '**Sickle cell**: Glu becomes **Val**. People with just **one** such gene are less likely to get severe **malaria**.') },
              { svg: figCrop, alt: q('Nho không hạt, cam, lúa.', 'Seedless grapes, oranges and rice.'), text: q('Nhiều **giống cây** nhờ đột biến mà có: **nho không hạt**, cam navel, lúa thấp cây ít đổ.', 'Many **crops** come from mutations: **seedless grapes**, navel oranges, short rice that does not fall over.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói đột biến một cặp. Thật ra có khi mất, lặp hoặc đảo cả đoạn dài; đó là chuyện của nhiễm sắc thể.', 'This lesson covers one-pair changes. Long stretches can also be lost, repeated or flipped; that belongs to chromosomes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Một chữ đổi, một mắt xích đổi.', 'One letter changes, one link changes.') },
        keyPoints: [
          { svg: figKinds, alt: q('Ba dạng.', 'Three kinds.'), text: q('Đột biến điểm: thay, thêm hoặc mất một cặp.', 'A point mutation replaces, adds or loses one pair.') },
          { svg: figC1b, alt: q('Dịch khung.', 'Frameshift.'), text: q('Thêm hoặc mất một cặp làm lệch phần sau.', 'Adding or losing one pair shifts all that follows.') },
          { svg: figBody, alt: q('Có sang con không.', 'Passed on or not.'), text: q('Chỉ đột biến ở trứng, tinh trùng mới sang con.', 'Just mutations in egg or sperm pass on to children.') }
        ],
        links: [
          { lesson: 'b12-gene', note: q('Vì mã đọc theo bộ ba nên mất một chữ là lệch hết.', 'The code is read in threes, so one lost letter shifts everything.') },
          { lesson: 'b12-dna', note: q('Lỗi khi tái bản mà không sửa kịp sẽ thành đột biến.', 'A copying slip that is not mended becomes a mutation.') }
        ]
      },
      practice: {
        questions: [
          mc('b12mu-p1', 'find-error',
            q('Một bạn viết: “Ba phơi nắng nhiều, DNA ở da ba bị đột biến. Vậy em bé sắp sinh cũng mang đột biến ấy.” Bạn nhầm ở đâu?', 'A classmate writes: “Dad sunbathed a lot and his skin DNA mutated. So the baby on the way carries that mutation.” Where is the slip?'),
            [
              [q('Nắng không thể làm hỏng DNA', 'Sunlight can never harm DNA'), q('Vì sao người ta khuyên bôi kem chống nắng?', 'Why are we told to use sunscreen?')],
              [q('Đột biến chỉ có ở cây cối', 'Mutations happen just in plants'), q('Bệnh hồng cầu hình liềm là ở cây hay ở người?', 'Is sickle cell disease found in plants or people?')],
              [q('Em bé chỉ nhận gene của mẹ', 'A baby gets genes just from Mum'), q('Tinh trùng mang gì tới trứng?', 'What does a sperm bring to the egg?')],
              [q('Tế bào da không tạo ra em bé', 'Skin cells do not make a baby'), q('Chỉ đột biến ở trứng hay tinh trùng mới sang con.', 'Just mutations in egg or sperm can pass on.'), true]
            ],
            q('Đột biến ở da vẫn đáng lo cho chính ba: tích lại nhiều năm có thể thành ung thư da.', 'Skin mutations still matter for Dad himself: over many years they can add up to skin cancer.'),
            { svg: figP1, alt: q('Người phơi nắng và em bé.', 'A person in the sun, and a baby.') }),
          mc('b12mu-p2', 'what-if',
            q('Một gene có 900 cặp chữ. Đột biến thêm một cặp ngay sau bộ ba mở đầu. Chuỗi amino acid sẽ thế nào?', 'A gene has 900 pairs. A mutation adds one pair right after the start codon. What will the amino acid chain be like?'),
            [
              [q('Chỉ sai đúng một chỗ', 'Wrong in just one place'), q('Các bộ ba phía sau có giữ nguyên cách chia không?', 'Are the later codons still split the same way?')],
              [q('Đúng hết như cũ', 'All right, as before'), q('Con thử thêm một chữ rồi chia lại từng ba xem.', 'Add a letter and split it in threes again.')],
              [q('Sai gần như cả chuỗi', 'Wrong almost all along'), q('Lệch từ rất sớm nên hầu hết bộ ba đều đổi.', 'The shift comes so early that nearly all codons change.'), true],
              [q('Chỉ sai mắt xích cuối', 'Wrong in the last link'), q('Cặp thêm vào nằm ở đầu hay ở cuối?', 'Was the pair added at the start or the end?')]
            ],
            q('Cũng đột biến ấy mà nằm sát cuối gene thì chỉ sai vài amino acid. Chỗ sai quan trọng không kém kiểu sai.', 'The same mutation near the end of the gene spoils just a few amino acids. Where it happens matters as much as what it is.'),
            { svg: figP2, alt: q('Một chữ chen vào đầu gene.', 'A letter squeezed in at the start of a gene.') }),
          mc('b12mu-p3', 'explain',
            q('Dùng kháng sinh bừa bãi thì vi khuẩn kháng thuốc ngày càng nhiều. Vì sao?', 'When antibiotics are used carelessly, resistant bacteria become more and more common. Why?'),
            [
              [q('Vì thuốc dạy cho từng con vi khuẩn cách chống lại nó', 'The drug teaches each bacterium how to fight it off'), q('Vi khuẩn có học thuộc bài như người được không?', 'Can bacteria learn a lesson as people do?')],
              [q('Vì con mang đột biến chống thuốc sống sót và sinh sôi', 'Those with a resistance mutation survive and multiply'), q('Đột biến có sẵn từ trước, thuốc chỉ dọn hết đối thủ.', 'The mutation was already there; the drug clears its rivals.'), true],
              [q('Vì cơ thể người quen thuốc nên thuốc hết tác dụng', 'The human body gets used to the drug, so it fades'), q('Thứ thay đổi là người hay là vi khuẩn?', 'Which one has changed, the person or the bacteria?')],
              [q('Vì thuốc để lâu trong bụng biến thành thức ăn cho nó', 'Drugs left in the belly turn into food for them'), q('Vi khuẩn lớn được nhờ thuốc, hay sống được dù có thuốc?', 'Do they grow on the drug, or live in spite of it?')]
            ],
            q('Vì vậy chỉ dùng kháng sinh khi bác sĩ kê, uống đúng liều, đúng số ngày bác sĩ dặn, không chia thuốc cho người khác.', 'So take antibiotics just when a doctor prescribes them, at the dose and for the days you were told, and never share them.'),
            { svg: figP3, alt: q('Ba vi khuẩn và viên thuốc.', 'Three bacteria and a pill.') }),
          {
            id: 'b12mu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một gene có 2 700 liên kết hydrogen. Đột biến thay một cặp A–T bằng một cặp G–C, rồi mất thêm một cặp A–T khác. Giờ gene có bao nhiêu liên kết hydrogen?', 'A gene has 2 700 hydrogen bonds. A mutation replaces one A–T pair with a G–C pair, and then another A–T pair is lost. How many hydrogen bonds are there now?'),
            figure: { svg: figP4, alt: q('Cặp A–T thành cặp G–C.', 'An A–T pair becoming G–C.') },
            answer: 2699, tolerance: 0, unit: q('liên kết', 'bonds'),
            commonErrors: [
              { value: 2701, feedback: q('Con đã tính cặp bị mất chưa?', 'Have you counted the pair that was lost?') },
              { value: 2698, feedback: q('Còn cặp được thay thì số liên kết đổi thế nào?', 'And how did the replaced pair change the count?') }
            ],
            wrongFeedback: q('Cặp A–T có mấy liên kết, cặp G–C có mấy?', 'How many bonds in A–T, and in G–C?'),
            hint: q('Tính riêng từng đột biến rồi gộp lại.', 'Work out each mutation, then combine them.'),
            explain: q('Thay A–T bằng G–C: thêm 1. Mất một cặp A–T: bớt 2. Vậy 2 700 + 1 − 2 = 2 699.', 'A–T to G–C adds 1. Losing an A–T pair takes away 2. So 2 700 + 1 − 2 = 2 699.')
          },
          {
            id: 'b12mu-p5', type: 'order', kind: 'predict',
            prompt: q('Ra nắng lâu, DNA ở da bị hỏng một chỗ. Tế bào sửa thế nào? Xếp các bước.', 'After long sun, skin DNA is damaged at one spot. How does the cell mend it? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tia UV làm hai chữ T cạnh nhau dính lại', 'UV makes two neighbouring T letters stick together') },
              { text: q('Enzyme dò thấy chỗ DNA bị phồng', 'An enzyme finds the bulge in the DNA') },
              { text: q('Cắt bỏ một đoạn ngắn có chỗ hỏng', 'A short stretch with the damage is cut out') },
              { text: q('Chép lại theo sợi kia rồi nối liền', 'It is copied again from the other strand and sealed') }
            ],
            wrongFeedback: q('Muốn sửa thì trước hết phải làm gì?', 'What must come first before anything can be mended?'),
            hint: q('Hỏng, dò, cắt, chép bù.', 'Damage, find, cut, refill.'),
            explain: q('Người sinh ra thiếu bộ enzyme này (bệnh khô da sắc tố) phải tránh nắng gần như tuyệt đối, vì vết hỏng cứ dồn lại.', 'People born without these enzymes (xeroderma pigmentosum) must avoid sunlight almost completely, because the damage keeps piling up.')
          },
          mc('b12mu-p6', 'compute',
            q('Mỗi lần chép DNA, cứ 1 tỉ cặp chữ thì sót khoảng 0,5 lỗi. Một tế bào người chép 6,4 tỉ cặp. Trung bình sót mấy lỗi?', 'Each time DNA is copied, about 0.5 mistakes stay in every 1 billion pairs. A human cell copies 6.4 billion pairs. How many mistakes stay on average?'),
            [
              [q('Khoảng 3 lỗi', 'About 3 mistakes'), q('6,4 × 0,5 = 3,2.', '6.4 × 0.5 = 3.2.'), true],
              [q('Khoảng 13 lỗi', 'About 13 mistakes'), q('Con nhân hay chia cho 0,5?', 'Did you multiply or divide by 0.5?')],
              [q('Khoảng 6 lỗi', 'About 6 mistakes'), q('Mỗi tỉ cặp sót một lỗi hay nửa lỗi?', 'Is it one mistake per billion, or half of one?')],
              [q('Khoảng 32 lỗi', 'About 32 mistakes'), q('Con xem lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Phần lớn lỗi rơi vào đoạn DNA không mang gene nên chẳng ai thấy. Mỗi em bé sinh ra có vài chục đột biến mới so với bố mẹ.', 'Most mistakes fall in stretches without genes, so nobody notices. Every baby is born with some dozens of new mutations that neither parent had.'),
            { svg: figP6, alt: q('Một DNA thành hai DNA.', 'One DNA becoming two.') })
        ]
      },
      apply: {
        intro: q('Trưa nắng ở biển, hàng khuy áo cài lệch, và lời trêu trong lớp.', 'A hot beach, misplaced buttons, and teasing in class.'),
        questions: [
          mc('b12mu-a1', 'real-world',
            q('Cả nhà ra biển lúc 11 giờ trưa. Bạn rủ con cởi áo nằm phơi cho da nâu đẹp. Con làm gì?', 'Your family is at the beach at 11 in the morning. A friend asks you to take off your shirt and lie in the sun for a tan. What do you do?'),
            [
              [q('Vào bóng mát, mặc áo dài tay, đội nón, bôi kem chống nắng', 'Go to the shade, long sleeves, a hat and sunscreen'), q('Gần trưa tia UV mạnh nhất trong ngày.', 'UV is at its strongest around midday.'), true],
              [q('Bôi dầu dừa rồi nằm phơi mỗi ngày một ít cho da quen dần', 'Rub on coconut oil and tan a little each day to get used to it'), q('Dầu dừa có chặn được tia UV như kem chống nắng không?', 'Does coconut oil block UV as sunscreen does?')],
              [q('Phơi luôn một lần thật lâu, về nhà đắp dưa leo là khỏi hết', 'Do it once for a long time and put cucumber on it at home'), q('Dưa leo có sửa được DNA trong tế bào da không?', 'Can cucumber mend the DNA in skin cells?')],
              [q('Hôm nay trời nhiều mây nên cứ phơi, mây đã che hết tia UV', 'It is cloudy, so go ahead: clouds stop all the UV rays'), q('Ngày nhiều mây con có từng bị rát da chưa?', 'Have you ever got burnt on a cloudy day?')]
            ],
            q('Da rám nâu là dấu hiệu DNA đã bị hại và da đang chống đỡ. Kem chống nắng phải bôi lại sau khoảng hai giờ hoặc sau khi tắm biển.', 'A tan is a sign that DNA has been harmed and the skin is defending itself. Put sunscreen on again after about two hours or after a swim.'),
            { svg: figA1, alt: q('Mặt trời và sóng biển.', 'The sun and sea waves.') }),
          mc('b12mu-a2', 'connect',
            q('Sáng vội, con cài lệch khuy áo thứ hai. Từ đó xuống dưới, khuy nào cũng nằm sai lỗ. Giống ý nào trong bài?', 'In a morning rush you do up the second button in the wrong hole. From there down, every button is wrong. Which idea here is like that?'),
            [
              [q('Tia UV làm hỏng DNA ở da', 'UV harms the DNA in skin'), q('Ví dụ nói về nguyên nhân hay về hậu quả lan dần?', 'Is the example about a cause or a spreading effect?')],
              [q('Đột biến ở da không sang con', 'Skin mutations do not pass on'), q('Trong ví dụ có cha mẹ và con cái không?', 'Are there parents and children in the example?')],
              [q('Đổi một chữ, protein vẫn vậy', 'One letter new, same protein'), q('Sau chỗ cài sai, mọi thứ có còn đúng không?', 'After the wrong button, was all still right?')],
              [q('Mất một cặp chữ gần đầu gene', 'One pair lost near a gene’s start'), q('Lệch một chỗ là lệch cả phần sau.', 'One shift, and all that follows is shifted.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con cởi ra cài lại được, còn chuỗi amino acid sai thì tế bào phải bỏ đi, làm chuỗi mới cũng sai y vậy.', 'The picture breaks at one point: you can undo the buttons and start again, while a cell must throw the wrong chain away, and the next one is just as wrong.'),
            { svg: figA2, alt: q('Hàng khuy áo bị lệch.', 'A row of buttons out of line.') }),
          {
            id: 'b12mu-a3', type: 'open', kind: 'explain',
            prompt: q('Trong lớp có bạn bị bệnh tan máu bẩm sinh, phải truyền máu. Mấy bạn trêu: “Đồ đột biến!” Con sẽ nói gì?', 'A classmate has thalassemia and needs blood transfusions. Some children tease: “Mutant!” What will you say?'),
            figure: { svg: figA3, alt: q('Một bạn đứng riêng và hai bạn khác.', 'One child alone and two others.') },
            points: [
              q('Ai cũng có đột biến; mỗi người có vài chục cái mới.', 'We all have mutations; each of us has some dozens of new ones.'),
              q('Bệnh di truyền không lây và không phải lỗi của bạn.', 'A genetic illness is not catching and is not their fault.'),
              q('Rủ bạn chơi cùng; còn trêu nữa thì báo thầy cô.', 'Ask them to join in; if the teasing goes on, tell a teacher.')
            ],
            model: q('Tụi mình ai cũng có đột biến hết, mỗi người sinh ra đã có vài chục cái mới, chỉ là may nên không thấy. Bệnh của bạn ấy là do gene nhận từ bố mẹ, không lây, cũng không phải lỗi của ai. Nói vậy bạn buồn lắm. Ra chơi với tụi mình đi! Còn ai trêu nữa mình sẽ nhờ cô giúp.', 'Every one of us has mutations; we were born with some dozens of new ones and were just lucky. This illness comes from genes given by the parents. It is not catching and is nobody’s fault. Words like that really hurt. Come and play with us! If anyone goes on, I will ask our teacher for help.'),
            explain: q('Ở Việt Nam rất nhiều người mang gene tan máu bẩm sinh mà không biết. Thử máu trước khi cưới giúp họ biết trước để tính.', 'Many people in Viet Nam carry a thalassemia gene without knowing it. A blood test before marriage lets them know and plan.')
          }
        ],
        mission: q('Viết CON ONG BAY QUA, từ nào cũng ba chữ. Xoá một chữ ở từ đầu, dồn lại rồi chia từng ba chữ. Còn đọc được không? Thử xoá cả ba chữ xem.', 'Write THE CAT ATE THE RAT: every word has three letters. Rub out one letter in the first word, close up and split in threes. Can you still read it? Now try rubbing out all three.')
      },
      review: {
        cards: [
          { id: 'b12mu-r1', front: q('Đột biến gene là gì?', 'What is a gene mutation?'), back: q('Thay đổi trong dãy chữ của gene.', 'A change in the letters of a gene.') },
          { id: 'b12mu-r2', front: q('Ba dạng đột biến điểm?', 'What are the three point mutations?'), back: q('Thay, thêm, mất một cặp.', 'Replacing, adding or losing one pair.') },
          { id: 'b12mu-r3', front: q('Vì sao mất một cặp thường hại nhiều?', 'Why is losing one pair often so harmful?'), back: q('Mọi bộ ba phía sau bị lệch.', 'All later codons are shifted.') },
          { id: 'b12mu-r4', front: q('Kể ba tác nhân gây đột biến.', 'Name three mutagens.'), back: q('Tia UV, tia X, khói thuốc lá.', 'UV, X-rays and tobacco smoke.') },
          { id: 'b12mu-r5', front: q('Đột biến ở da có sang con không?', 'Do skin mutations pass to children?'), back: q('Không.', 'No.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
