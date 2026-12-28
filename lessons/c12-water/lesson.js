/* Lesson: c12-water — Xử lí nước sinh hoạt (Chuyên đề Hoá học 12). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-water/water-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', WA = '#bae6fd', MU = '#d6b98c', BR = '#a16207', PU = '#a855f7';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup(x, c) { return '<path d="M' + (x - 26) + ',28 H' + (x + 26) + ' L' + (x + 20) + ',102 H' + (x - 20) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function germ(x, y) { return rect(x - 11, y - 6, 22, 12, '#86efac', 6); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function clock(x) { return '<circle cx="' + x + '" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',52 V64 H' + (x + 9), INK, 4); }
  function pot(x) { return rect(x - 30, 56, 60, 42, '#94a3b8', 8) + path('M' + (x - 36) + ',56 H' + (x + 36), INK, 5) + path('M' + (x - 12) + ',44 Q' + (x - 18) + ',36 ' + (x - 12) + ',26 M' + (x + 12) + ',44 Q' + (x + 6) + ',36 ' + (x + 12) + ',26', RD, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup(74, WA) + sep(116) + clock(152) + sep(188) + cup(228, '#fbbf24') + sep(268) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRepel = centred(ball(66, 64, 12, MU) + path('M60,64 H72', INK, 3) + ball(136, 64, 12, MU) + path('M130,64 H142', INK, 3) + path('M94,64 H84 M90,58 L84,64 L90,70 M108,64 H118 M112,58 L118,64 L112,70', RD, 4) + sep(166) + cup(206, MU), 57);
  var figAlum = card(ball(70, 50, 9, MU) + ball(92, 44, 9, MU) + ball(74, 76, 9, MU) + ball(100, 76, 9, MU) + ball(84, 62, 9, '#fff') + sep(126) + cup(166, WA) + dot(154, 92, 6, BR) + dot(168, 92, 6, BR) + dot(180, 92, 6, BR) + sep(206) + tick(240, 62), 126);
  var figSand = card(rect(48, 24, 64, 22, MU, 2) + rect(48, 46, 64, 26, '#fde68a', 2) + rect(48, 72, 64, 30, '#cbd5e1', 2) + sep(130) + cup(170, WA) + sep(210) + tick(244, 62), 126);

  /* learning part 2 */
  var figClear = centred(cup(76, WA) + germ(76, 52) + germ(72, 82) + sep(118) + ball(146, 50, 7, PU) + ball(166, 68, 7, PU) + ball(146, 86, 7, PU) + sep(190) + path('M210,64 Q240,36 270,64 Q240,92 210,64 Z', INK, 4) + ball(240, 64, 8, BL) + path('M214,96 L266,32', RD, 6), 40);
  var figKill = centred(pot(82) + sep(134) + big(172, 78, 'Cl', GN, 38) + sep(208) + germ(242, 64) + cross(242, 64, 15), 48);
  var figMembrane = card(rect(86, 24, 14, 80, '#cbd5e1', 3) + ball(62, 42, 7, PU) + ball(62, 64, 7, PU) + ball(62, 86, 7, PU) + arr(108, 136, 64, BL) + sep(152) + rect(172, 34, 44, 64, '#475569', 6) + ball(184, 50, 6, PU) + ball(204, 66, 6, PU) + ball(186, 84, 6, PU) + sep(236) + tick(270, 62), 126);

  /* where you meet it */
  var figTap = card(path('M48,40 H88 V54', '#64748b', 10) + path('M88,62 V98', BL, 7) + sep(112) + clock(148) + sep(184) + tick(218, 62), 126);
  var figFlood = card(rect(46, 30, 58, 12, '#fff', 3) + path('M54,46 V98 H96 V46', INK, 4) + sep(122) + pot(172) + sep(222) + tick(256, 62), 126);

  /* questions */
  var figC1 = card(cup(74, MU) + sep(114) + ball(140, 48, 8, '#fff') + ball(162, 48, 8, '#fff') + ball(184, 48, 8, '#fff') + ball(150, 72, 8, '#fff') + ball(174, 72, 8, '#fff') + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(pot(82) + ball(70, 78, 6, PU) + ball(94, 78, 6, PU) + sep(134) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(cup(74, WA) + rect(42, 18, 64, 10, '#fff', 2) + sep(120) + germ(152, 64) + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rect(46, 34, 48, 62, '#e2e8f0', 4) + path('M96,82 H176 V54 H214', '#64748b', 10) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(cup(74, MU) + sep(116) + cup(158, WA) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rect(46, 40, 78, 60, MU, 4) + sep(144) + ball(172, 56, 8, '#fff') + ball(190, 74, 8, '#fff') + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(46, 40, 78, 60, WA, 4) + sep(144) + '<ellipse cx="180" cy="64" rx="18" ry="11" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M74,28 V100 M62,40 H74 M88,48 H74 M88,48 V58', '#64748b', 8) + sep(114) + cup(154, WA) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card([[52, 40], [78, 60], [56, 86], [104, 38], [110, 84]].map(function (p) { return ball(p[0], p[1], 8, '#fcd9b6'); }).join('') + sep(134) + path('M154,64 Q176,40 198,64 Q220,88 242,64', BR, 6) + sep(262) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M48,58 L84,30 L120,58 V84 H48 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M42,96 Q60,84 78,96 Q96,108 114,96 L126,94', BL, 5) + sep(144) + cup(184, WA) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cup(74, MU) + arr(110, 138, 64, INK) + cup(176, WA) + sep(216) + germ(248, 64) + cross(248, 64, 15) + sep(282) + tick(316, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-water',
    version: 1,
    minutes: 45,
    summary: q('Phèn gom hạt lơ lửng cho chìm, cát giữ phần còn lại, chlorine hay đun sôi diệt vi sinh vật. Chất đã tan như arsenic cần cách riêng.', 'Alum clumps floating grains, sand holds the rest, chlorine or boiling kills germs. Dissolved matter such as arsenic needs its own method.'),
    terms: [q('keo tụ', 'coagulation'), q('phèn chua', 'alum'), q('khử trùng', 'disinfection'), q('hấp phụ', 'adsorption')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CƯỜNG DT', verified: '2026-12-27', title: q('Chuyên đề Hoá học 12, Bài 6: Xử lí nước sinh hoạt', 'Grade 12 special topic: treating household water (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6rS7qNOT0vc' },
      { kind: 'video', lang: 'en', source: 'source of skills', verified: '2026-12-27', title: q('Keo tụ và tạo bông trong xử lí nước (tiếng Anh)', 'Coagulation and Flocculation in water treatment'), url: 'https://www.youtube.com/watch?v=f3krbjq0mb8' }
    ],
    steps: {
      hook: {
        scenario: q('Nước giếng khoan vừa bơm lên trong vắt. Để trong xô chừng nửa giờ, nó ngả vàng, rồi có cặn nâu dưới đáy. Không ai bỏ gì vào cả.', 'Water fresh from the borehole is crystal clear. After half an hour in a bucket it turns yellow, then brown grit settles. Nobody put anything in.'),
        prompt: q('Cặn nâu từ đâu ra?', 'Where did the brown grit come from?'),
        figure: { svg: figHook, alt: q('Cốc nước trong, đồng hồ, cốc nước vàng.', 'A clear glass, a clock, a yellow glass.') },
        options: [
          { text: q('Bụi trong không khí rơi vào xô', 'Dust fell into the bucket') },
          { text: q('Sắt tan sẵn gặp oxygen mà thành', 'Dissolved iron met oxygen') },
          { text: q('Vi khuẩn sinh ra và nhuộm màu', 'Germs grew and dyed it') }
        ],
        answer: 2,
        reveal: q('Dưới sâu không có oxygen, sắt nằm ở dạng Fe²⁺ tan trong nước, không màu mấy. Lên mặt đất, oxygen biến nó thành Fe(OH)₃ không tan, màu nâu đỏ. Vậy nước trong vẫn có thể chứa nhiều thứ. Người ta lợi dụng chuyện này: phun mưa cho sắt kết tủa, rồi lọc qua cát.', 'Deep down there is no oxygen, and iron stays dissolved as nearly colourless Fe²⁺. Up here oxygen turns it into Fe(OH)₃, which is brown and does not dissolve. So clear water can still hold a lot. People use this: spray the water so the iron comes out, then filter it through sand.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-water/water-lab',
        tasks: [
          { id: 'c12wt-t1', auto: true, text: q('Mở Dùng cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which method. Get 4 cases right on the first guess.') },
          { id: 'c12wt-t2', auto: true, text: q('Mở Đủ chlorine chưa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Enough chlorine?. Get 4 cases right on the first guess.') },
          { id: 'c12wt-t3', auto: false, text: q('Khuấy chút đất vườn vào chai nước, để yên. Sau 10 phút, 1 giờ, 1 ngày, nước trong tới đâu? Đừng uống nước ấy. Làm xong thì đánh dấu.', 'Stir a little garden soil into a bottle of water and leave it. How clear is it after 10 minutes, 1 hour, 1 day? Do not drink it. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Làm cho nước trong', 'Making water clear'), items: [
              { svg: figRepel, alt: q('Hai hạt mang dấu trừ đẩy nhau, cốc nước đục.', 'Two grains with minus signs pushing apart; a cloudy glass.'), text: q('Hạt đất sét mịn đều mang **điện âm** nên **đẩy nhau**. Chúng lơ lửng mãi, nước cứ **đục**.', 'Fine clay grains all carry **negative charge** and **repel**. They float on and on, and water stays **cloudy**.') },
              { svg: figAlum, alt: q('Hạt cặn dính quanh hạt phèn, rồi chìm.', 'Grains stick round alum and sink.'), text: q('**Phèn** cho ion **Al³⁺** và keo **Al(OH)₃**: hạt hết đẩy nhau, dính thành **bông cặn** rồi **chìm**.', '**Alum** gives **Al³⁺** and sticky **Al(OH)₃**: grains stop repelling, clump into **flakes** and **sink**.') },
              { svg: figSand, alt: q('Ba lớp lọc, cốc nước trong.', 'Three filter layers, a clear glass.'), text: q('Nước trong phía trên chảy qua **cát và sỏi**, giữ lại những **bông nhỏ** còn sót.', 'The clear water on top passes through **sand and gravel**, which hold the **last small flakes**.') }
          ] },
          { type: 'check', question: mc('c12wt-c1', 'explain',
            q('Sốt ruột, anh con bỏ phèn nhiều gấp mười lần cho nhanh trong. Nước lại chua và vẫn đục. Vì sao?', 'In a hurry, your brother uses ten times the alum. The water turns sour and stays cloudy. Why?'),
            [
              [q('Phèn gặp phù sa thì biến thành đất sét mới', 'Alum meets silt and turns into new clay'), q('Phèn có tự tạo ra đất được không?', 'Can alum make soil out of nothing?')],
              [q('Phèn thừa thả H⁺ và làm hạt cặn lại đẩy nhau', 'Extra alum frees H⁺; the grains repel again'), q('Hạt cặn từ thiếu điện dương thành thừa điện dương.', 'The grains go from too little positive charge to too much.'), true],
              [q('Phèn hút hết oxygen nên nước bị ôi thiu', 'Alum uses up the oxygen, so the water goes stale'), q('Al³⁺ có phản ứng với oxygen trong nước không?', 'Does Al³⁺ react with oxygen in water?')],
              [q('Phèn nhiều quá nên nước bị nóng lên', 'So much alum heats up the water'), q('Pha phèn vào, con có thấy nóng tay không?', 'Does mixing in alum feel hot?')]
            ],
            q('Nhà máy phải thử từng cốc nhỏ với các liều khác nhau, rồi mới chọn liều cho cả bể. Nước mỗi ngày mỗi khác.', 'Waterworks test small jars with different doses before choosing one for the tank. The river differs every day.'),
            { svg: figC1, alt: q('Cốc nước đục và nhiều viên phèn.', 'A cloudy glass and many bits of alum.') }) },
          { type: 'chain', title: q('Trong chưa phải là sạch', 'Clear is not yet clean'), items: [
              { svg: figClear, alt: q('Cốc nước trong có vi khuẩn, chất tan, mắt không thấy.', 'A clear glass with germs and dissolved matter; eyes miss them.'), text: q('Nước trong vẫn có thể chứa **vi sinh vật** và **chất tan**. **Mắt thường** không thấy được.', 'Clear water may still hold **germs** and **dissolved matter**. The **naked eye** cannot see them.') },
              { svg: figKill, alt: q('Nồi nước sôi, chữ Cl, vi khuẩn bị gạch.', 'A boiling pot, the letters Cl, a crossed-out germ.'), text: q('**Khử trùng** bằng **đun sôi**, **chlorine**, ozone hay tia tử ngoại: diệt **vi khuẩn và virus**.', '**Disinfect** by **boiling**, **chlorine**, ozone or ultraviolet: these kill **bacteria and viruses**.') },
              { svg: figMembrane, alt: q('Màng chặn chấm tím, than giữ chấm tím.', 'A membrane stops purple dots; a block holds them.'), text: q('Chất **đã tan** cần cách khác: **màng lọc rất mịn**, **trao đổi ion**, hoặc chất **hấp phụ** giữ nó lại.', 'What is **dissolved** needs other ways: a **very fine membrane**, **ion exchange**, or an **adsorbent** to hold it.') }
          ] },
          { type: 'check', question: mc('c12wt-c2', 'predict',
            q('Nước giếng có arsenic. Cả nhà đun sôi sùng sục nửa tiếng cho chắc. Arsenic trong mỗi lít nước còn lại sẽ thế nào?', 'Well water contains arsenic. The family boils it hard for half an hour to be sure. What happens to the arsenic in each remaining litre?'),
            [
              [q('Bay hết theo hơi nước', 'It all leaves with the steam'), q('Arsenic ở dạng ion, có bay hơi cùng nước không?', 'As ions, does arsenic boil off with water?')],
              [q('Bị nhiệt phá thành chất lành', 'Heat breaks it into something harmless'), q('Arsenic là nguyên tố. Lửa có phá được nguyên tử không?', 'Arsenic is an element. Can fire break atoms?')],
              [q('Đậm lên một chút', 'It gets a little stronger'), q('Nước bay bớt mà arsenic ở lại.', 'Some water leaves while the arsenic stays.'), true],
              [q('Lắng thành cặn đen dưới đáy', 'It sinks as black grit'), q('Có chất nào được thêm vào để kết tủa nó không?', 'Was anything added to make it settle?')]
            ],
            q('Đun sôi chỉ trị vi sinh vật. Với arsenic phải dùng vật liệu hấp phụ hoặc màng lọc phù hợp, rồi đem nước đi thử lại.', 'Boiling just deals with germs. Arsenic needs a proper adsorbent or membrane, and then the water must be tested again.'),
            { svg: figC2, alt: q('Nồi nước sôi có các chấm tím.', 'A boiling pot with purple dots.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figTap, alt: q('Vòi nước, đồng hồ, dấu tích.', 'A tap, a clock, a tick.'), text: q('Nước máy có **mùi chlorine**: hứng ra bình **để hở một lúc** là bớt. Muốn uống thì **đun sôi**.', 'Tap water smells of **chlorine**: let it **stand open a while**. To drink it, **boil it**.') },
              { svg: figFlood, alt: q('Khăn lọc trên xô, nồi nước sôi.', 'A cloth over a bucket, a boiling pot.'), text: q('Mùa lũ: **để lắng, lọc qua vải** cho bớt cặn, rồi **đun sôi** ít nhất **một phút**.', 'In floods: **settle, filter through cloth** to cut the grit, then **boil** for at least **one minute**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây chia chất bẩn thành ba nhóm cho dễ. Nước thật thường có cả ba, nên phải kết hợp nhiều bước.', 'Here dirt is split into three neat groups. Real water often has all three, so several steps are combined.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nước đục thành nước trong, vi khuẩn bị diệt.', 'Cloudy water turns clear; a germ is destroyed.') },
        keyPoints: [
          { svg: figAlum, alt: q('Phèn gom cặn.', 'Alum gathers grit.'), text: q('Hết đẩy nhau thì dính lại và chìm.', 'No more repelling, so they clump and sink.') },
          { svg: figKill, alt: q('Diệt mầm bệnh.', 'Kill the germs.'), text: q('Đun sôi hoặc chlorine đủ liều.', 'Boil, or use enough chlorine.') },
          { svg: figMembrane, alt: q('Chất tan cần cách riêng.', 'Dissolved matter is different.'), text: q('Đun sôi không bỏ được arsenic.', 'Boiling does not remove arsenic.') }
        ],
        links: [
          { lesson: 'c12-hardwater', note: q('Nước cứng cũng là chuyện chất tan: ion Ca²⁺ và Mg²⁺ được giữ lại bằng trao đổi ion.', 'Hard water is also about dissolved matter: ion exchange holds back Ca²⁺ and Mg²⁺.') },
          { lesson: 'c12-complex', note: q('Al³⁺ trong nước được các phân tử nước bao quanh, rồi nhả H⁺ làm nước hơi chua.', 'Al³⁺ in water is ringed by water molecules and lets go of H⁺, which makes it slightly sour.') }
        ]
      },
      practice: {
        questions: [
          mc('c12wt-p1', 'find-error',
            q('Một bạn viết: “Lọc nước suối qua khăn sạch là hết vi khuẩn, uống được liền.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Pour stream water through a clean cloth: germs are gone, drink away.” Where is the slip?'),
            [
              [q('Phải dùng khăn trắng thì mới lọc được', 'Just white cloth can filter germs'), q('Màu khăn có đổi kích thước lỗ vải không?', 'Does colour change the size of the holes?')],
              [q('Suối chảy nên không có vi khuẩn nào cả', 'Streams flow, so they hold no germs'), q('Phía trên suối có trâu bò, chim thú không?', 'Are there animals upstream?')],
              [q('Khăn sạch làm nước bẩn thêm chứ', 'A clean cloth makes water dirtier'), q('Khăn có giữ lại chút rác nào không?', 'Does the cloth hold back any bits?')],
              [q('Lỗ vải rộng gấp nhiều lần con vi khuẩn', 'Holes in cloth are far wider than germs'), q('Khăn giữ lá, cát; vi khuẩn chui qua dễ dàng.', 'Cloth stops leaves and sand; germs pass easily.'), true]
            ],
            q('Lọc qua khăn vẫn có ích: bớt cặn thì đun hay khử trùng mới tốt. Nhưng đó là bước đầu, chưa phải bước cuối.', 'Cloth still helps: with less grit, boiling or disinfecting works better. But it is a first step, not the last.'),
            { svg: figP1, alt: q('Cốc nước có khăn phủ và một vi khuẩn.', 'A glass covered with cloth, and a germ.') }),
          mc('c12wt-p2', 'what-if',
            q('Nhà máy diệt sạch vi khuẩn bằng tia tử ngoại, rồi cho nước chạy 20 km ống cũ. Nếu không thêm chút chlorine nào thì sao?', 'A waterworks kills all germs with ultraviolet, then sends water down 20 km of old pipes. What if no chlorine is added?'),
            [
              [q('Nước vẫn sạch, vì tia ấy theo nước đi', 'Water stays safe, as the rays travel with it'), q('Tắt đèn thì tia còn lại trong nước không?', 'With the lamp off, do rays stay in water?')],
              [q('Nước sẽ tự đục phù sa trở lại', 'The water goes muddy all by itself'), q('Phù sa đã bỏ lại ở đâu?', 'Where was the silt left behind?')],
              [q('Vi khuẩn lọt vào ống sẽ lại sinh sôi', 'Germs that slip in multiply again'), q('Chlorine dư đi theo nước để canh giữ.', 'Leftover chlorine travels along and stands guard.'), true],
              [q('Ống sắt sẽ hết gỉ vì không có chlorine', 'The iron pipes stop rusting for good'), q('Ống có nước và oxygen thì có gỉ không?', 'Do pipes with water and oxygen rust?')]
            ],
            q('Vì vậy nước máy thường có mùi chlorine nhẹ. Đó là dấu hiệu có người canh, không phải nước bẩn.', 'So tap water often smells faintly of chlorine. It is a sign of a guard on duty, not of dirt.'),
            { svg: figP2, alt: q('Nhà máy và đường ống.', 'A waterworks and a pipe.') }),
          mc('c12wt-p3', 'explain',
            q('Nhà máy nước luôn khử trùng ở bước cuối, sau khi đã làm trong. Vì sao không khử trùng ngay từ lúc nước còn đục cho xong?', 'Waterworks disinfect last, once the water is clear. Why not disinfect while it is still muddy and be done?'),
            [
              [q('Vì nước đục nặng hơn nên chlorine nổi hết lên trên mặt bể', 'Muddy water is heavier, so chlorine floats on top of the tank'), q('Chlorine tan vào nước hay nổi như dầu?', 'Does chlorine dissolve, or float like oil?')],
              [q('Vì bùn che cho vi khuẩn và dùng mất nhiều chlorine', 'Mud shelters the germs and uses up much of the chlorine'), q('Tốn nhiều hoá chất mà diệt không hết.', 'Much is spent and germs still survive.'), true],
              [q('Vì vi khuẩn chỉ xuất hiện sau khi nước đã trong hẳn', 'Germs just show up once the water has become quite clear'), q('Nước sông đục có vi khuẩn không?', 'Does muddy river water hold germs?')],
              [q('Vì làm vậy thì người ta không nhìn thấy vi khuẩn chết', 'Otherwise nobody could see the dead germs in the water'), q('Mắt thường có thấy vi khuẩn không?', 'Can the naked eye see germs?')]
            ],
            q('Chlorine gặp nhiều chất hữu cơ còn sinh ra vài chất phụ không tốt. Làm trong trước thì cần ít chlorine hơn.', 'With much organic matter chlorine also forms some unwanted by-products. Clearing first means less chlorine.'),
            { svg: figP3, alt: q('Cốc nước đục và cốc nước trong.', 'A muddy glass and a clear one.') }),
          {
            id: 'c12wt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước đục cần 50 mg phèn cho mỗi lít. Bể 200 lít cần bao nhiêu gam phèn?', 'Cloudy water needs 50 mg of alum per litre. How many grams does a 200 litre tank need?'),
            figure: { svg: figP4, alt: q('Bể nước đục và vài viên phèn.', 'A tank of cloudy water and bits of alum.') },
            answer: 10, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 10000, feedback: q('Số này tính bằng mg. Đề hỏi đơn vị nào?', 'That is in mg. Which unit is asked for?') },
              { value: 4, feedback: q('Con đang chia. Bể to hơn thì cần nhiều phèn hơn chứ?', 'You divided. Does a bigger tank not need more alum?') }
            ],
            wrongFeedback: q('Tính số mg cho cả bể trước.', 'First find the mg for the whole tank.'),
            hint: q('50 × 200, rồi đổi mg sang g.', '50 × 200, then change mg to g.'),
            explain: q('50 × 200 = 10000 (mg) = 10 (g), cỡ hai thìa cà phê. Khuấy nhanh cho đều, khuấy chậm cho bông lớn, rồi để yên.', '50 × 200 = 10000 (mg) = 10 (g), about two teaspoons. Stir fast to spread it, slowly to grow flakes, then leave it.')
          },
          {
            id: 'c12wt-p5', type: 'order', kind: 'predict',
            prompt: q('Nước sông thành nước máy qua các bước nào?', 'By what steps does river water become tap water?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Khuấy phèn vào nước sông', 'Stir alum into river water') },
              { text: q('Bông cặn chìm xuống đáy bể', 'Flakes sink to the tank floor') },
              { text: q('Nước đi qua lớp cát dày', 'Water passes through deep sand') },
              { text: q('Thêm chlorine rồi vào ống', 'Chlorine goes in, then the pipes') }
            ],
            wrongFeedback: q('Cát sẽ nhanh tắc nếu bước nào chưa làm?', 'Which step, if skipped, clogs the sand quickly?'),
            hint: q('Phèn, chìm, cát, chlorine.', 'Alum, sink, sand, chlorine.'),
            explain: q('Thứ to bỏ trước, thứ nhỏ bỏ sau. Mỗi bước làm nhẹ việc cho bước kế tiếp.', 'Big things go first, small ones after. Each step makes the next one easier.')
          },
          mc('c12wt-p6', 'compute',
            q('Sau lũ, bể 500 lít cần 2 mg chlorine cho mỗi lít. Mỗi viên khử trùng thả ra 250 mg chlorine. Cần mấy viên?', 'After a flood a 500 litre tank needs 2 mg of chlorine per litre. Each tablet releases 250 mg. How many tablets?'),
            [
              [q('4 viên', '4 tablets'), q('500 × 2 : 250 = 4.', '500 × 2 : 250 = 4.'), true],
              [q('2 viên', '2 tablets'), q('Mỗi lít cần 1 mg hay hơn?', 'Does each litre need 1 mg, or more?')],
              [q('8 viên', '8 tablets'), q('Vậy mỗi lít sẽ có mấy mg?', 'Then how many mg would each litre get?')],
              [q('1 viên', '1 tablet'), q('Một viên đủ cho bao nhiêu lít?', 'How many litres does one tablet treat?')]
            ],
            q('Luôn theo đúng nhãn của loại viên đang có, thả xong chờ ít nhất nửa giờ. Không trộn các loại hoá chất tẩy rửa với nhau.', 'Always follow the label of the tablets you have, and wait at least half an hour. Never mix cleaning chemicals.'),
            { svg: figP6, alt: q('Bể nước và viên khử trùng.', 'A tank and a disinfecting tablet.') })
        ]
      },
      apply: {
        intro: q('Giếng mới của ngoại, sợi dây của bà, và cốc nước sau lũ.', 'A new well, Grandma’s rope, and a glass of water after the flood.'),
        questions: [
          mc('c12wt-a1', 'real-world',
            q('Nhà ngoại khoan giếng mới, nước trong và mát. Xóm bên vừa phát hiện giếng có arsenic. Nhà mình nên làm gì trước?', 'Your grandparents drilled a new well; the water is clear and cool. The next hamlet has just found arsenic. What first?'),
            [
              [q('Gửi mẫu nước đi xét nghiệm, tạm uống nguồn khác trong lúc chờ', 'Send a sample to be tested and drink from another source meanwhile'), q('Arsenic không màu, không mùi, không vị.', 'Arsenic has no colour, smell or taste.'), true],
              [q('Uống thử vài tuần, nếu không ai đau bụng thì cứ thế dùng tiếp', 'Drink it for some weeks and carry on if no one has a tummy ache'), q('Arsenic gây hại sau vài ngày hay sau nhiều năm?', 'Does arsenic harm within days, or over years?')],
              [q('Mua ngay máy lọc đắt nhất, khỏi cần biết trong nước có những gì', 'Buy the dearest filter at once, no need to know what the water holds'), q('Máy lọc nào cũng giữ được mọi chất à?', 'Does every filter hold back everything?')],
              [q('Thả một nắm phèn vào giếng, thấy trong hơn là arsenic đã hết sạch', 'Throw alum down the well; once it looks clearer, arsenic is gone'), q('Nước vốn đã trong, nhìn mắt thì biết gì?', 'It was clear already. What could eyes tell you?')]
            ],
            q('Hỏi trạm y tế xã hoặc trung tâm kiểm soát bệnh tật tỉnh để biết nơi thử nước. Lắp máy lọc xong vẫn phải thử lại định kì.', 'Ask the local health station or the provincial disease control centre where to test. Even with a filter, test again regularly.'),
            { svg: figA1, alt: q('Bơm giếng và cốc nước trong.', 'A well pump and a clear glass.') }),
          mc('c12wt-a2', 'connect',
            q('Đám em họ dỗi nhau, mỗi đứa một góc sân. Bà chìa ra sợi dây to, đứa nào cũng nắm vào, thành một chùm rồi ngồi xuống. Giống ý nào?', 'Sulking cousins stand scattered round the yard. Grandma holds out a thick rope; all grab it, form a bunch and sit down. Which idea is that like?'),
            [
              [q('Đun sôi giết vi khuẩn', 'Boiling kills germs'), q('Ở đây có đứa nào bị nóng không?', 'Is anyone being heated?')],
              [q('Màng giữ lại muối tan', 'A membrane stops salt'), q('Sợi dây có chặn đứa nào lại không?', 'Does the rope block anyone?')],
              [q('Chlorine canh trong ống', 'Chlorine guards the pipes'), q('Có ai đi theo để canh chừng không?', 'Is anyone going along on guard?')],
              [q('Phèn gom hạt cho chìm', 'Alum sinks the grains'), q('Hạt đẩy nhau được kéo thành chùm, nặng thì chìm.', 'Grains that repel are pulled into clumps heavy enough to sink.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các em tự nắm dây, còn hạt cặn dính lại vì điện tích của chúng bị trung hoà.', 'The picture breaks at one point: children grab the rope themselves, while grains stick because their charge is cancelled.'),
            { svg: figA2, alt: q('Các em đứng rải rác và một sợi dây.', 'Scattered children and a rope.') }),
          {
            id: 'c12wt-a3', type: 'open', kind: 'explain',
            prompt: q('Lũ vừa rút, anh họ múc nước giếng: “Để qua đêm trong veo rồi, uống được.” Con giải thích sao?', 'The flood has just gone. A cousin draws well water: “It stood overnight and is crystal clear, so drink.” How do you explain?'),
            figure: { svg: figA3, alt: q('Nhà ngập nước và cốc nước trong.', 'A flooded house and a clear glass.') },
            points: [
              q('Lũ cuốn phân, rác, xác vật vào giếng.', 'Floods wash dung, rubbish and dead animals into wells.'),
              q('Trong chỉ là hết cặn, vi khuẩn vẫn còn.', 'Clear means no grit; germs are still there.'),
              q('Phải thau giếng, khử trùng, rồi đun sôi.', 'Pump out, disinfect the well, then boil.')
            ],
            model: q('Em nói anh ơi, nước lắng thì chỉ có bùn chìm xuống, còn vi khuẩn từ phân với xác vật vẫn lơ lửng, mắt mình không thấy. Phải bơm bỏ hết nước cũ, thau rửa, khử trùng giếng, rồi đun sôi mới uống. Giờ uống tạm nước đóng chai đã.', 'I would say only mud sinks overnight. Germs from dung and dead animals still float, and we cannot see them. We must pump out the old water, scrub, disinfect the well, then boil before drinking. For now let us drink bottled water.'),
            explain: q('Nước có mùi xăng dầu hay thuốc trừ sâu thì đun sôi cũng không uống được. Đục mắt hay trong, uống rồi tiêu chảy nhiều thì đi khám và uống oresol.', 'Water that smells of fuel or pesticide is not safe even when boiled. If anyone gets bad diarrhoea after drinking, see a doctor and take rehydration drink.')
          }
        ],
        mission: q('Hỏi bố mẹ: nước nhà mình từ đâu tới, và lần cuối thau bể hay thay lõi lọc là khi nào?', 'Ask your parents: where does our water come from, and when was the tank last cleaned or the filter changed?')
      },
      review: {
        cards: [
          { id: 'c12wt-r1', front: q('Vì sao nước đục lâu lắng?', 'Why does cloudy water settle slowly?'), back: q('Hạt sét cùng điện âm nên đẩy nhau.', 'Clay grains are all negative and repel.') },
          { id: 'c12wt-r2', front: q('Phèn làm gì?', 'What does alum do?'), back: q('Gom hạt thành bông cặn cho chìm.', 'Clumps grains into flakes that sink.') },
          { id: 'c12wt-r3', front: q('Đun sôi bỏ được gì?', 'What does boiling deal with?'), back: q('Vi sinh vật, không bỏ được arsenic hay muối.', 'Germs, but not arsenic or salt.') },
          { id: 'c12wt-r4', front: q('Vì sao phải còn chút chlorine trong ống?', 'Why keep some chlorine in the pipes?'), back: q('Để vi khuẩn không mọc lại.', 'So germs cannot grow back.') },
          { id: 'c12wt-r5', front: q('Nước giếng trong veo đã an toàn chưa?', 'Is crystal clear well water safe?'), back: q('Chưa chắc, phải xét nghiệm.', 'Not surely; it must be tested.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
