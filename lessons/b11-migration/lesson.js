/* Lesson: b11-migration — Chim di cư: tín hiệu mùa, nhiên liệu, định hướng (Sinh học 11, tập tính, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-migration/sky-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', NI = '#1e1b4b';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; }
  function bird(x, y, w, c) { return path('M' + (x - w) + ',' + (y - w * 0.5) + ' Q' + (x - w * 0.4) + ',' + (y - w * 0.8) + ' ' + x + ',' + y + ' Q' + (x + w * 0.4) + ',' + (y - w * 0.8) + ' ' + (x + w) + ',' + (y - w * 0.5), c || INK, 4); }
  /* a wading bird: body size b */
  function wader(x, b) { return '<ellipse cx="' + x + '" cy="60" rx="' + b + '" ry="' + b * 0.65 + '" fill="#d6b98c" stroke="' + INK + '" stroke-width="3"/>' + ball(x + b + 2, 48, 7, '#d6b98c') + path('M' + (x + b + 9) + ',48 H' + (x + b + 27) + ' M' + (x - 4) + ',' + (60 + b * 0.65) + ' V92 M' + (x + 5) + ',' + (60 + b * 0.65) + ' V92', INK, 3); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(wader(82, 20) + arr(140, 156, 64) + wader(178, 12) + sep(226) + big(313, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhy = centred(path('M62,88 H120 M91,88 V36 M91,66 L74,48 M91,58 L108,42 M91,76 L110,62', GY, 4) + arr(128, 142, 64) + bird(166, 68, 16), 78);
  var figDay = centred(ball(72, 56, 13, YE) + path('M100,42 H140 M100,58 H128 M100,74 H116', OR, 6), 100);
  var figFat = centred(wader(84, 23) + '<ellipse cx="82" cy="64" rx="11" ry="6" fill="' + YE + '"/>', 103);

  /* learning part 2 */
  var figSun = centred(ball(76, 52, 14, YE) + ball(130, 64, 22, '#fff') + path('M130,64 V50 M130,64 H140', INK, 3), 93);
  var figStars = centred(rect(62, 36, 84, 56, NI, 5) + dot(104, 62, 5, '#fef9c3') + dot(80, 50, 3, '#fff') + dot(128, 52, 3, '#fff') + dot(84, 80, 3, '#fff') + dot(126, 80, 3, '#fff'), 96);
  var figMag = centred(ball(98, 64, 15, BL) + path('M90,46 Q56,34 60,64 Q56,94 90,82 M106,46 Q140,34 136,64 Q140,94 106,82', RD, 3), 102);

  /* learning part 3 */
  var figLight = centred(rect(64, 34, 36, 58, NI, 2) + rect(70, 42, 8, 8, YE, 1, YE, 1) + rect(86, 42, 8, 8, YE, 1, YE, 1) + rect(70, 60, 8, 8, YE, 1, YE, 1) + rect(86, 60, 8, 8, YE, 1, YE, 1) + bird(132, 62, 16), 94);
  var figWet = centred(path('M60,82 Q74,74 88,82 Q102,90 116,82 Q130,74 144,82', BL, 4) + path('M70,76 V46 M82,78 V54 M94,82 V46 M124,78 V46', GN, 4), 98);

  /* questions */
  var figC1 = card(ball(76, 58, 15, YE) + path('M112,36 V72', RD, 7) + dot(112, 82, 9, RD) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figC2 = card(ball(88, 64, 25, '#fff') + path('M88,64 V48 M88,64 H102', INK, 4) + bird(146, 68, 16) + sep(182) + big(291, 84, '?', RED, 54), 126);
  var figP1 = card(bird(96, 46, 12) + bird(74, 66, 12) + bird(118, 66, 12) + bird(140, 88, 12) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP2 = card(bird(82, 58, 18) + arr(108, 134, 74, OR) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP3 = card(wader(84, 20) + '<ellipse cx="82" cy="62" rx="7" ry="4" fill="' + RD + '"/>' + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP4 = card(bird(84, 62, 20) + path('M60,84 H66 M76,84 H82 M92,84 H98 M108,84 H114', GY, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wader(80, 17) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 36, 40, 56, '#e0f2fe', 2) + path('M70,60 L90,44', '#fff', 4) + bird(132, 84, 15) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(rect(64, 40, 30, 52, RD, 4) + rect(70, 47, 18, 12, '#fff', 1) + path('M96,54 H106 V80 Q106,86 112,86 V60', INK, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA3 = card(path('M62,38 V92 M126,38 V92 M62,46 H126 M62,60 H126 M62,74 H126 M78,42 V84 M94,42 V84 M110,42 V84', GY, 2.5) + bird(94, 70, 14) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(72, 56, 13, YE) + arr(94, 108, 60) + wader(136, 17), 80);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-migration',
    version: 1,
    minutes: 45,
    summary: q('Ngày ngắn lại báo cho chim biết sắp tới mùa đi. Nó trữ mỡ, rồi tìm hướng nhờ Mặt Trời, sao và từ trường Trái Đất.', 'Shortening days tell birds that it is time. They store fat, then steer by the Sun, the stars and the Earth’s magnetic field.'),
    terms: [q('di cư', 'migration'), q('tập tính bẩm sinh', 'innate behaviour'), q('la bàn Mặt Trời', 'sun compass'), q('từ trường Trái Đất', 'Earth’s magnetic field')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dự án W - Khám phá', verified: '2026-12-27', title: q('Bay 12.000 km không nghỉ, chim di cư định hướng kiểu gì?', 'How do migrating birds find their way? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=OsFPBiGnq4A' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chim di cư, một hành trình hiểm nguy (tiếng Anh)', 'Bird migration, a perilous journey'), url: 'https://www.youtube.com/watch?v=Q-mMMpl_T80' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng mười năm 2022, một con choắt mỏ thẳng mới năm tháng tuổi bay từ Alaska tới Úc. Suốt 11 ngày nó không đáp xuống lần nào. Tới nơi, nó nhẹ đi chừng một nửa.', 'In October 2022 a five-month-old bar-tailed godwit flew from Alaska to Australia. For 11 days it never landed. On arrival it was about half its weight.'),
        prompt: q('Nửa kia đi đâu?', 'Where did the other half go?'),
        figure: { svg: figHook, alt: q('Con chim mập thành con chim ốm.', 'A plump bird turned thin.') },
        options: [
          { text: q('Rụng lông dọc đường', 'Feathers lost on the way') },
          { text: q('Bay hơi, vì nó khát', 'Dried away from thirst') },
          { text: q('Đốt làm nhiên liệu bay', 'Burnt as fuel for flying') }
        ],
        answer: 2,
        reveal: q('Trước khi đi, nó ăn tới khi mỡ chiếm gần nửa thân mình. Mỡ ấy là bình xăng, đốt dần suốt 13 560 km. Nó còn quá nhỏ để có ai dạy đường, vậy mà vẫn tới. Bài này xem nó biết lúc nào đi, và biết hướng bằng cách nào.', 'Before leaving it ate until fat was nearly half its body. That fat was the fuel tank, burnt bit by bit over 13 560 km. It was too young to have learnt the way, yet it arrived. This lesson shows how it knows when to go, and which way.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-migration/sky-lab',
        tasks: [
          { id: 'b11dc-t1', auto: true, text: q('Mở Trời này nhìn gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What can it see. Get 4 cases right on the first guess.') },
          { id: 'b11dc-t2', auto: true, text: q('Mở Ai dạy đường. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who teaches the way. Get 4 cases right on the first guess.') },
          { id: 'b11dc-t3', auto: false, text: q('Hỏi người lớn: quanh nhà mình có loài chim nào chỉ thấy vào một mùa không? Ghi tên và tháng thấy nó. Kể rồi đánh dấu.', 'Ask an adult: is there a bird near home that appears in just one season? Note its name and the month. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khi nào đi, và mang theo gì', 'When to go, and what to carry'), items: [
              { svg: figWhy, alt: q('Cây trụi lá và chim bay đi.', 'A bare tree and a bird leaving.'), text: q('Mùa đông phương bắc **hết thức ăn**. Chim **di cư** tới nơi còn mồi, rồi **trở lại** khi ấm để sinh sản.', 'In the northern winter **food runs out**. Birds **migrate** to where there is some, then **return** in the warm season to breed.') },
              { svg: figDay, alt: q('Mặt Trời và ba vạch ngắn dần.', 'The Sun and three shrinking bars.'), text: q('Dấu hiệu lên đường là **độ dài ngày**. Mắt và não thấy ngày **ngắn dần** thì **hormone** đổi theo.', 'The signal is **day length**. When eyes and brain notice days **shortening**, **hormones** change.') },
              { svg: figFat, alt: q('Con chim đầy mỡ.', 'A bird full of fat.'), text: q('Chim ăn không nghỉ để trữ **mỡ**. Mỗi gam mỡ cho năng lượng **hơn gấp đôi** một gam tinh bột.', 'The bird eats non-stop to store **fat**. A gram of fat holds **more than twice** the energy of a gram of starch.') }
          ] },
          { type: 'check', question: mc('b11dc-c1', 'predict',
            q('Một năm, thu tới mà trời vẫn nóng hừng hực. Chim nuôi trong vườn có bồn chồn đúng mùa không?', 'One year autumn comes but it stays very hot. Do birds kept in a garden still get restless on time?'),
            [
              [q('Không, nóng thì ở lại', 'No, they stay for the heat'), q('Chim đọc mùa bằng da hay bằng ngày dài ngắn?', 'Do birds read the season by skin or by day length?')],
              [q('Có, vì ngày vẫn ngắn lại y như mọi năm', 'Yes, because the days shorten exactly as every year'), q('Trái Đất quay quanh Mặt Trời thì không trễ hẹn.', 'The Earth’s trip round the Sun is never late.'), true],
              [q('Không, vì đói mới đi', 'No, hunger decides'), q('Chim trong vườn được cho ăn đều. Nó có đói không?', 'These birds are fed. Are they hungry?')],
              [q('Có, nhưng chỉ khi chúng nghe được tiếng một đàn khác bay ngang qua vườn và gọi chúng cùng đi', 'Yes, but just if they hear another flock flying over the garden and calling them to come along'), q('Chim nhốt một mình trong phòng kín có bồn chồn không?', 'Does a bird alone in a closed room get restless?')]
            ],
            q('Độ dài ngày là dấu hiệu chắc nhất. Khí hậu ấm lên lại gây rắc rối: chim tới đúng hẹn mà sâu bọ đã nở sớm hơn.', 'Day length is the surest sign. A warming climate causes trouble: birds arrive on time, but the insects hatched early.'),
            { svg: figC1, alt: q('Mặt Trời và nhiệt kế.', 'The Sun and a thermometer.') }) },
          { type: 'chain', title: q('Ba chiếc la bàn', 'Three compasses'), items: [
              { svg: figSun, alt: q('Mặt Trời và đồng hồ.', 'The Sun and a clock.'), text: q('Ban ngày, chim dùng **Mặt Trời** cùng với **đồng hồ sinh học**, vì Mặt Trời đổi chỗ từng giờ.', 'By day birds use the **Sun** together with an **inner clock**, as the Sun moves hour by hour.') },
              { svg: figStars, alt: q('Bầu trời quay quanh một điểm.', 'A sky turning round one point.'), text: q('Ban đêm, cả bầu trời sao **quay quanh một điểm** gần sao Bắc Cực. Chim non **học** điểm đứng yên ấy.', 'At night the stars **turn round one point** near the Pole Star. Young birds **learn** that still point.') },
              { svg: figMag, alt: q('Trái Đất và đường sức từ.', 'The Earth and its field lines.'), text: q('Che kín bầu trời, chim vẫn nhảy đúng hướng. Đổi **từ trường** quanh lồng, nó **đổi hướng theo**.', 'Hide the sky and birds still hop the right way. Change the **magnetic field** round the cage and they **turn with it**.') }
          ] },
          { type: 'check', question: mc('b11dc-c2', 'explain',
            q('Bật tắt đèn trong phòng để “đồng hồ” trong người chim lệch 6 giờ, rồi thả nó giữa trưa nắng. Nó bay thế nào?', 'Lights in a room shift a bird’s inner “clock” by 6 hours. It is then freed at sunny noon. How does it fly?'),
            [
              [q('Không bay được nữa', 'It is unable to fly'), q('Cánh của nó có hỏng gì không?', 'Is anything wrong with its wings?')],
              [q('Vẫn đúng hướng', 'Still the right way'), q('Nó tưởng lúc này là mấy giờ?', 'What time does it believe it is?')],
              [q('Sai chừng một góc vuông, vì nó hiểu nhầm chỗ của Mặt Trời', 'Off by about a right angle, as it misreads where the Sun is'), q('Nửa ngày là nửa vòng, 6 giờ là một phần tư vòng.', 'Half a day is half a turn, 6 hours a quarter.'), true],
              [q('Bay vòng tròn mãi tại chỗ cho tới khi trời tối hẳn, rồi mới ngủ một giấc và quên hết mọi chuyện', 'Round and round on the spot until it is fully dark, and then it sleeps and forgets about everything'), q('Nó mất hẳn hướng, hay có một hướng nhầm?', 'Has it no direction, or a wrong one?')]
            ],
            q('Thí nghiệm này cho thấy chim đọc Mặt Trời cùng với giờ. Vài ngày sau đồng hồ tự chỉnh lại, nó hết nhầm.', 'This experiment shows birds read the Sun together with the time. In a few days the clock resets and the error goes.'),
            { svg: figC2, alt: q('Đồng hồ và chim bay.', 'A clock and a flying bird.') }) },
          { type: 'chain', title: q('Đường bay có nhiều bẫy', 'A route full of traps'), items: [
              { svg: figLight, alt: q('Nhà cao tầng sáng đèn.', 'A lit-up tower.'), text: q('**Đèn đêm** làm chim lạc hướng, bay quanh tới kiệt sức hoặc **đâm vào kính**. Tắt đèn thừa là **cứu chim**.', '**Night lights** confuse birds, which circle until worn out or **hit the glass**. Turning off spare lights **saves birds**.') },
              { svg: figWet, alt: q('Bãi bồi ven biển.', 'A coastal mudflat.'), text: q('**Bãi bồi, rừng ngập mặn** như Xuân Thuỷ, Cần Giờ là chỗ chim đáp xuống **ăn và nghỉ** giữa đường.', '**Mudflats and mangroves** such as Xuan Thuy and Can Gio are where birds stop to **feed and rest**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài tách ba chiếc la bàn cho dễ hiểu. Thật ra chim dùng lẫn cả ba, và cách nó cảm nhận từ trường vẫn đang được tìm hiểu.', 'We list three compasses separately. Birds really blend them, and how they sense magnetism is still being worked out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó biết lúc nào đi nhờ đâu, và biết hướng nhờ đâu?', 'Ask: how does it know when to go, and which way?') },
        keyPoints: [
          { svg: figDay, alt: q('Ngày ngắn dần.', 'Shortening days.'), text: q('Ngày ngắn lại là tín hiệu lên đường.', 'Shortening days are the signal to leave.') },
          { svg: figFat, alt: q('Mỡ là nhiên liệu.', 'Fat is the fuel.'), text: q('Mỡ là bình xăng cho chuyến bay dài.', 'Fat is the fuel tank for a long flight.') },
          { svg: figMag, alt: q('Từ trường.', 'The magnetic field.'), text: q('Chim tìm hướng bằng Mặt Trời, sao, từ trường.', 'Birds steer by Sun, stars and magnetic field.') }
        ],
        links: [
          { lesson: 'b11-behavior', note: q('Con đã biết tập tính bẩm sinh và học được. Di cư cần cả hai: hướng có sẵn, bản đồ phải học.', 'You know innate and learnt behaviour. Migration needs both: an inborn heading and a learnt map.') },
          { lesson: 'b11-respiration', note: q('Con đã biết tế bào đốt chất dinh dưỡng lấy năng lượng. Chim đường dài đốt gần như toàn mỡ.', 'You know cells burn food for energy. Long-distance birds burn almost pure fat.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dc-p1', 'find-error',
            q('Bạn nói: “Đàn ngỗng bay hình chữ V là để nhìn cho đẹp đội hình.” Nhầm ở đâu?', 'A friend says, “Geese fly in a V just to look like a smart parade.” Where is the slip?'),
            [
              [q('Chim không bao giờ bay thành hàng cả, đó là do mắt mình nhìn từ dưới đất lên nên tưởng tượng ra vậy', 'Birds never really fly in lines, and it is our eyes looking up from the ground that imagine the shape'), q('Chụp hình rồi đo thì hàng ấy có thật không?', 'Would a photo show the line is real?')],
              [q('Không nhầm', 'There is no slip'), q('Bay ngàn cây số, có ai phí sức cho đẹp không?', 'Over such a distance, who wastes effort on looks?')],
              [q('Phải là chữ U', 'It should be a U'), q('Đổi chữ cái có giải thích được gì không?', 'Does another letter explain anything?')],
              [q('Con sau nương luồng khí bốc lên bên cánh con trước nên đỡ tốn sức', 'Each bird rides the rising air beside the wing in front and saves effort'), q('Con đầu mệt nhất, nên chúng thay phiên.', 'The leader tires most, so they take turns.'), true]
            ],
            q('Máy bay cũng đang thử bay nối đuôi kiểu này để bớt nhiên liệu, dĩ nhiên cách nhau rất xa cho an toàn.', 'Aircraft are testing the same trick to save fuel, very far apart for safety of course.'),
            { svg: figP1, alt: q('Đàn chim bay chữ V.', 'Birds flying in a V.') }),
          mc('b11dc-p2', 'what-if',
            q('Chim non đi lần đầu bị xe chở lệch hẳn sang phía đông rồi mới thả. Chim già thì tự sửa đường. Chim non thì sao?', 'Young birds on their first trip are driven far to the east before release. Old birds correct their route. What do the young do?'),
            [
              [q('Bay ngược về tổ', 'Fly back to the nest'), q('Lúc này bản năng đang thúc nó đi hay về?', 'Is instinct pushing it to go or to return?')],
              [q('Đứng yên chờ', 'Stand and wait'), q('Ai sẽ tới dẫn nó đi?', 'Who would come to lead it?')],
              [q('Vẫn bay theo hướng cũ, nên tới một nơi lệch về phía đông', 'Keep the old heading, so they end up too far east'), q('Nó biết hướng, chưa biết chỗ.', 'They know a direction, not yet a place.'), true],
              [q('Tự sửa đường y như chim già, vì mọi con chim sinh ra đã có sẵn tấm bản đồ cả thế giới ở trong đầu', 'Correct it just like the old birds, since each bird is born with a complete map of the world in its head'), q('Nếu vậy thì chim già hơn chim non ở chỗ nào?', 'Then what would the old birds have that the young lack?')]
            ],
            q('Các nhà khoa học Hà Lan từng làm vậy với hàng ngàn con sáo. Hướng là bẩm sinh, còn bản đồ thì phải bay mới có.', 'Dutch scientists did this with thousands of starlings. The direction is inborn; the map comes from flying it.'),
            { svg: figP2, alt: q('Chim bị dời sang phía đông.', 'A bird moved east.') }),
          mc('b11dc-p3', 'explain',
            q('Trước chuyến bay vượt biển, ruột và gan của choắt mỏ thẳng teo nhỏ lại. Vì sao như vậy lại có lợi?', 'Before crossing the ocean, a godwit’s gut and liver shrink. Why is that useful?'),
            [
              [q('Vì nó bị bệnh', 'Because it is ill'), q('Chim bệnh có vượt nổi đại dương không?', 'Could a sick bird cross an ocean?')],
              [q('Nhiều ngày tới nó không ăn gì, nên bớt phần chưa dùng cho nhẹ', 'It will eat nothing for days, so it sheds what it will not use'), q('Tới nơi, ruột lớn lại trong ít ngày.', 'After landing the gut grows back in days.'), true],
              [q('Để chừa chỗ cho trứng', 'To make room for eggs'), q('Chim trống có đẻ trứng không, mà ruột nó cũng teo?', 'Do males lay eggs? Their gut shrinks too.')],
              [q('Vì ruột và gan đã biến thành hai túi khí lớn, giúp con chim nổi lên trời như một quả bóng bay', 'Because gut and liver have turned into two large bags of gas that lift the bird up like a balloon'), q('Chim ngừng vỗ cánh thì nổi hay rơi?', 'If it stops flapping, does it float or fall?')]
            ],
            q('Tim và cơ ngực thì lại to ra. Cơ thể xếp hành lí trước chuyến đi, giống mình bỏ bớt đồ khỏi ba lô.', 'Its heart and flight muscles grow instead. The body packs for the trip, as we take things out of a rucksack.'),
            { svg: figP3, alt: q('Con choắt và bộ ruột.', 'A godwit and its gut.') }),
          {
            id: 'b11dc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con choắt bay liền 10 ngày đêm, trung bình mỗi giờ 55 km. Nó bay được bao nhiêu km?', 'A godwit flies for 10 days and nights without a stop at an average of 55 km each hour. How many km does it cover?'),
            figure: { svg: figP4, alt: q('Chim bay đường dài.', 'A long flight.') },
            answer: 13200, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 550, feedback: q('Con nhân với số ngày. Vận tốc tính theo giờ.', 'You multiplied by days. The speed is per hour.') },
              { value: 1320, feedback: q('Đó mới là một ngày đêm.', 'That is just one day and night.') }
            ],
            wrongFeedback: q('Mỗi ngày đêm có mấy giờ?', 'How many hours are in a day and night?'),
            hint: q('24 × 10 × 55.', '24 × 10 × 55.'),
            explain: q('Gần bằng một phần ba vòng quanh Trái Đất, không ăn, không uống, không đáp.', 'Nearly a third of the way round the Earth, with no food, no water and no landing.')
          },
          {
            id: 'b11dc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cuối hè tới lúc lên đường: xếp thứ tự.', 'From late summer to take-off: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngày ngắn dần', 'Days get shorter') },
              { text: q('Hormone đổi, chim ăn không nghỉ', 'Hormones change and the bird eats non-stop') },
              { text: q('Mỡ dày lên, đêm đêm bồn chồn', 'Fat builds up; it grows restless at night') },
              { text: q('Trời quang, gió xuôi, cất cánh', 'Clear sky, tail wind, take-off') }
            ],
            wrongFeedback: q('Có ăn thì mới có mỡ.', 'Fat comes after eating.'),
            hint: q('Ngày ngắn, ăn, mỡ, bay.', 'Short days, eating, fat, flight.'),
            explain: q('Chờ gió xuôi có thể tiết kiệm rất nhiều mỡ. Có con chờ cả tuần mới chịu đi.', 'Waiting for a tail wind can save a lot of fat. Some wait a week before leaving.')
          },
          mc('b11dc-p6', 'compute',
            q('Lúc cất cánh con chim nặng 360 g. Mỗi ngày bay nó nhẹ đi 15 g. Sau 8 ngày, nó còn nặng bao nhiêu gam?', 'At take-off a bird weighs 360 g. Each day of flying it loses 15 g. How many grams does it weigh after 8 days?'),
            [
              [q('240 g', '240 g'), q('8 × 15 = 120, rồi 360 – 120.', '8 × 15 = 120, then 360 – 120.'), true],
              [q('120 g', '120 g'), q('Đó là phần đã mất.', 'That is the part it lost.')],
              [q('345 g', '345 g'), q('Con mới trừ một ngày.', 'You took off just one day.')],
              [q('24 g', '24 g'), q('Con chia 360 cho 15. Câu hỏi là còn nặng bao nhiêu.', 'You did 360 ÷ 15. The question asks what weight is left.')]
            ],
            q('Phần mất đi phần lớn là mỡ, thêm một ít cơ. Đốt mỡ còn sinh ra nước, nên nó không chết khát giữa biển.', 'What goes is mostly fat, with some muscle. Burning fat also makes water, so it does not die of thirst at sea.'),
            { svg: figP6, alt: q('Con choắt trên cân.', 'A godwit being weighed.') })
        ]
      },
      apply: {
        intro: q('Con chim dưới cửa kính, trạm xăng đóng cửa, và tấm lưới của chú hàng xóm.', 'A bird under a window, a closed petrol station, and a neighbour’s net.'),
        questions: [
          mc('b11dc-a1', 'real-world',
            q('Sáng sớm tháng mười, một con chim lạ đâm vào cửa kính, nằm thở yếu dưới đất. Con làm gì?', 'One early October morning a strange bird hits a window and lies breathing weakly. What do you do?'),
            [
              [q('Nhờ người lớn đeo găng đặt vào hộp giấy thoáng, để chỗ tối và yên', 'Have an adult with gloves put it in an airy box, somewhere dark and quiet'), q('Nhiều con tỉnh lại sau một hai giờ, lúc đó mở hộp ngoài trời.', 'Many recover in an hour or two; then open the box outdoors.'), true],
              [q('Tung nó lên trời cho nó nhớ lại cách bay, càng tung cao thì nó càng mau tỉnh táo mà vỗ cánh', 'Throw it into the air to remind it how to fly, since the higher it goes the sooner it will wake up and flap'), q('Con vừa bị té đau, có ai tung con lên không?', 'If you had just had a fall, should someone throw you?')],
              [q('Đổ nước vào mỏ nó', 'Pour water into its beak'), q('Đang choáng mà bị đổ nước thì có sặc không?', 'Could it choke while stunned?')],
              [q('Nuôi luôn cho vui', 'Keep it as a pet'), q('Tới mùa đi mà bị nhốt thì nó ra sao?', 'What becomes of it caged at migration time?')]
            ],
            q('Không chạm tay trần, rồi rửa tay kĩ, vì chim trời có thể mang bệnh. Không tỉnh thì gọi kiểm lâm hay trạm cứu hộ.', 'Never use bare hands, and wash well: wild birds may carry disease. If it does not recover, call rangers or a rescue centre.'),
            { svg: figA1, alt: q('Ô kính và con chim.', 'A window and a bird.') }),
          mc('b11dc-a2', 'connect',
            q('Xe máy chạy xuyên Việt, bình xăng chỉ vừa đủ từ trạm này tới trạm kế. Một trạm giữa đường đóng cửa. Giống điều gì trong bài?', 'A motorbike crosses the country, its tank just enough to get from one petrol station to the next. One station in the middle shuts. What in the lesson is this like?'),
            [
              [q('Chim đọc Mặt Trời', 'A bird reading the Sun'), q('Xe này thiếu hướng hay thiếu xăng?', 'Does the bike lack direction or fuel?')],
              [q('Cu cu non tự biết hướng', 'A young cuckoo knowing its way'), q('Chuyện này có ai bẩm sinh biết gì không?', 'Is anyone born knowing something here?')],
              [q('Đàn ngỗng bay chữ V', 'Geese flying in a V'), q('Ở đây có ai bay nương ai không?', 'Is anyone riding behind another here?')],
              [q('Một bãi nghỉ bị lấp, chim không gom đủ mỡ cho chặng sau', 'One resting flat is filled in, and birds cannot build up fat for the next leg'), q('Xăng là mỡ, trạm xăng là bãi bồi.', 'Petrol is fat, the station is the mudflat.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hết xăng thì xe đứng lại chờ. Chim hết mỡ giữa biển thì rơi xuống nước.', 'The picture breaks at one point: a bike out of petrol just stops. A bird out of fat over the sea falls in.'),
            { svg: figA2, alt: q('Trụ bơm xăng.', 'A petrol pump.') }),
          {
            id: 'b11dc-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm giăng lưới bắt chim trời bán cho quán: “Chim trời, ai bắt được thì ăn.” Con nói gì với chú?', 'A neighbour nets wild birds to sell to a restaurant: “Birds of the sky belong to whoever catches them.” What do you say?'),
            figure: { svg: figA3, alt: q('Lưới giăng và con chim.', 'A net and a bird.') },
            points: [
              q('Nói lễ phép, kể chuyện: con chim này có thể vừa bay mấy ngàn cây số tới đây.', 'Speak politely and tell the story: this bird may have just flown thousands of kilometres.'),
              q('Nói lý do: nhiều loài sắp hết, và giăng lưới bắt chim hoang dã là trái luật.', 'Give the reason: many kinds are running out, and netting wild birds is against the law.'),
              q('Nhắc chuyện sức khoẻ: chim trời có thể mang cúm gia cầm.', 'Mention health: wild birds may carry bird flu.')
            ],
            model: q('Chú ơi, mấy con này bay từ tận phương bắc xuống, có con mấy ngàn cây số mới tới được đây. Giờ nhiều loài gần hết rồi, nên giăng lưới bắt chim trời là bị phạt đó chú. Mà chim trời còn có thể mang cúm gia cầm nữa, con lo cho chú với khách. Chú gỡ lưới nha chú.', 'These birds come from the far north, some of them thousands of kilometres, just to get here. Many kinds are nearly gone now, so netting wild birds can get you fined. They may carry bird flu too, and I worry about you and the customers. Please take the net down.'),
            explain: q('Con không cần tự đi gỡ lưới hay cãi nhau. Kể ba mẹ, người lớn sẽ gọi kiểm lâm hoặc đường dây báo vi phạm động vật hoang dã.', 'You need not pull down nets or argue. Tell your parents; adults can call the rangers or the wildlife-crime hotline.')
          }
        ],
        mission: q('Cắm một cây que thẳng ngoài sân nắng. Mỗi giờ đánh dấu đầu bóng que, làm từ sáng tới chiều. Bóng xoay bao nhiêu? Thử tưởng tượng con là chim: không biết giờ thì nhìn Mặt Trời có ra hướng không? Đừng nhìn thẳng Mặt Trời.', 'Stand a straight stick in a sunny yard. Mark the tip of its shadow each hour from morning to afternoon. How far does it turn? Imagine being a bird: without the time, would the Sun show direction? Never look straight at the Sun.')
      },
      review: {
        cards: [
          { id: 'b11dc-r1', front: q('Dấu hiệu nào báo cho chim lên đường?', 'What signal tells birds to leave?'), back: q('Ngày ngắn dần.', 'Days getting shorter.') },
          { id: 'b11dc-r2', front: q('Nhiên liệu của chuyến bay dài là gì?', 'What fuels a long flight?'), back: q('Mỡ.', 'Fat.') },
          { id: 'b11dc-r3', front: q('Vì sao la bàn Mặt Trời cần đồng hồ?', 'Why does a sun compass need a clock?'), back: q('Vì Mặt Trời đổi chỗ từng giờ.', 'Because the Sun moves hour by hour.') },
          { id: 'b11dc-r4', front: q('Đêm mây kín, chim dựa vào gì?', 'On a cloudy night, what guides birds?'), back: q('Từ trường Trái Đất.', 'The Earth’s magnetic field.') },
          { id: 'b11dc-r5', front: q('Vì sao phải giữ bãi bồi ven biển?', 'Why keep coastal mudflats?'), back: q('Đó là chỗ chim ăn và nghỉ giữa đường.', 'Birds feed and rest there on the way.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
