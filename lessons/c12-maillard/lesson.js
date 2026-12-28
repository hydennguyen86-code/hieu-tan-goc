/* Lesson: c12-maillard — Phản ứng Maillard (Hoá học 12, protein và carbohydrate, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-maillard/brown-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', BR = '#b45309';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 14) + ' L' + (x + 12) + ',' + (y - 7) + ' V' + (y + 7) + ' L' + x + ',' + (y + 14) + ' L' + (x - 12) + ',' + (y + 7) + ' V' + (y - 7) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function heat(x) { return path('M' + x + ',94 V86 M' + (x + 14) + ',94 V86 M' + (x + 28) + ',94 V86', RD, 4); }
  function meat(x, y, c) { return '<path d="M' + x + ',' + (y + 14) + ' Q' + (x + 4) + ',' + (y - 6) + ' ' + (x + 28) + ',' + (y - 4) + ' Q' + (x + 56) + ',' + (y - 2) + ' ' + (x + 54) + ',' + (y + 16) + ' Q' + (x + 28) + ',' + (y + 26) + ' ' + x + ',' + (y + 14) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(meat(56, 50, '#fecaca') + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMeet = centred(ball(70, 60, 13, BL) + hexa(108, 60, '#fff') + heat(75), 112);
  var figMany = centred(ball(64, 50, 7, BR) + ball(86, 44, 6, '#f59e0b') + ball(108, 52, 8, '#92400e') + ball(72, 74, 6, '#fbbf24') + ball(94, 72, 8, BR) + ball(116, 78, 6, '#f59e0b'), 111);
  var figTemp = centred(rect(60, 72, 16, 20, '#93c5fd', 2) + rect(90, 38, 16, 54, '#f87171', 2), 117);

  /* learning part 2 */
  var figCaramel = centred(hexa(70, 54, '#fff') + hexa(102, 54, '#fff') + heat(72), 114);
  var figPretzel = centred(path('M86,90 Q50,72 62,48 Q76,34 86,58 Q96,34 110,48 Q122,72 86,90 M68,82 L98,62 M104,82 L74,62', BR, 6), 114);
  var figBurn = centred(rect(58, 42, 46, 44, '#1c1917', 7), 119);

  /* learning part 3 */
  var figGold = centred(rect(58, 42, 46, 44, '#fbbf24', 7) + path('M116,64 L124,73 L138,54', GN, 6), 101);
  var figBlood = centred(ball(84, 64, 24, '#ef4444') + hexa(120, 64, '#fff'), 104);

  /* questions */
  var figC1 = card('<path d="M56,80 Q58,46 92,46 Q126,46 128,80 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M74,34 L88,44', INK, 5) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figC2 = card(meat(56, 60, '#fca5a5') + '<path d="M84,30 Q92,40 84,46 Q76,40 84,30 Z" fill="#38bdf8"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP1 = card(meat(56, 50, BR) + heat(68) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(ball(84, 62, 24, '#fff') + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M58,66 Q58,42 86,42 Q116,44 114,68 Q110,90 84,90 Q60,88 58,66 Z" fill="#d6b27c" stroke="' + INK + '" stroke-width="3"/><circle cx="78" cy="60" r="3" fill="' + INK + '"/><circle cx="96" cy="72" r="3" fill="' + INK + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP4 = card(rect(66, 34, 36, 58, '#fff', 4) + path('M74,50 H94 M74,62 H94 M74,74 H88', INK, 3) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 40, 48, 50, '#fde68a', 8) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figA1 = card(meat(56, 48, '#292524') + heat(68) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 52, 58, 38, '#e2e8f0', 8) + path('M54,50 H120 M87,44 V38', INK, 5) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA3 = card(ball(74, 48, 10, '#fed7aa') + rect(63, 62, 22, 32, '#ddd6fe', 7) + '<path d="M112,46 Q126,66 112,76 Q98,66 112,46 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(66, 60, 11, BL) + hexa(96, 60, '#fff') + path('M116,60 H134 M127,53 L135,60 L127,67', RD, 4) + rect(146, 44, 32, 32, BR, 7), 84);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-maillard',
    version: 1,
    minutes: 45,
    summary: q('Nóng quá chừng 140 độ, nhóm amino của đạm phản ứng với đường, ra màu nâu và hàng trăm mùi thơm. Còn nước thì chưa vàng. Quá tay thì cháy đen.', 'Past about 140 degrees, amino groups in protein react with sugar, giving brown colour and hundreds of aromas. Wet food will not brown. Too far and it chars.'),
    terms: [q('phản ứng Maillard', 'Maillard reaction'), q('đường khử', 'reducing sugar'), q('nhóm amino', 'amino group'), q('caramel hoá', 'caramelisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Amazing Science', verified: '2026-12-27', title: q('Vì sao thịt nướng có màu vàng nâu và mùi thơm?', 'Why is grilled meat brown and fragrant? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HvnbRXtkGPk' },
      { kind: 'video', lang: 'en', source: 'MinuteFood', verified: '2026-12-27', title: q('Hiểu phản ứng Maillard (tiếng Anh)', 'Understanding the Maillard reaction'), url: 'https://www.youtube.com/watch?v=5lKzZc_OO7U' }
    ],
    steps: {
      hook: {
        scenario: q('Hai miếng thịt cắt từ cùng một tảng. Một miếng luộc sôi suốt một tiếng. Miếng kia áp chảo năm phút.', 'Two slices from the same piece of meat. One boils for a whole hour. The other sits on a hot pan for five minutes.'),
        prompt: q('Miếng nào vàng nâu và thơm lừng, vì sao?', 'Which turns brown and smells wonderful, and why?'),
        figure: { svg: figHook, alt: q('Miếng thịt.', 'A slice of meat.') },
        options: [
          { text: q('Miếng luộc, vì được nấu lâu hơn gấp nhiều lần', 'The boiled one, as it cooked many times longer') },
          { text: q('Cả hai như nhau, vì cùng một tảng thịt mà ra', 'Both alike, as they came from one piece') },
          { text: q('Miếng áp chảo, vì mặt nó nóng hơn hẳn', 'The fried one, as its surface gets much hotter') }
        ],
        answer: 2,
        reveal: q('Nước sôi giữ miếng thịt ở chừng 100 độ, luộc cả ngày cũng vậy. Mặt chảo thì nóng gần gấp đôi. Nóng tới đó, đạm và đường trên mặt thịt mới phản ứng thật nhanh với nhau. Màu nâu và mùi thơm là những chất mới sinh ra, lúc thịt còn sống chưa hề có.', 'Boiling water keeps meat at about 100 degrees, even all day. A pan is nearly twice as hot. At that heat, protein and sugar on the surface react together fast. The brown and the aroma are new substances that raw meat never had.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-maillard/brown-lab',
        tasks: [
          { id: 'c12nu-t1', auto: true, text: q('Mở Màu này do đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where this colour comes from. Get 4 cases right on the first guess.') },
          { id: 'c12nu-t2', auto: true, text: q('Mở Nấu vậy ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it turns out. Get 4 cases right on the first guess.') },
          { id: 'c12nu-t3', auto: false, text: q('Cùng người lớn nướng ba lát bánh mì: một phút, hai phút, ba phút. Ngửi và nếm từng lát. Lát nào thơm nhất? Kể rồi đánh dấu.', 'With an adult, toast three slices: one, two and three minutes. Smell and taste each. Which is the most fragrant? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai chất gặp nhau trên mặt bánh', 'Two things meet on a crust'), items: [
              { svg: figMeet, alt: q('Viên xanh và hình sáu cạnh trên lửa.', 'A blue ball and a hexagon over heat.'), text: q('**Protein** có **nhóm amino** NH₂. Đun nóng, nhóm ấy bám vào **đường khử** như glucose.', '**Protein** carries **amino groups**, NH₂. When heated they grab a **reducing sugar** such as glucose.') },
              { svg: figMany, alt: q('Nhiều hạt nâu vàng khác nhau.', 'Many different brown and gold dots.'), text: q('Chúng đổi tiếp thành **hàng trăm chất**: chất thì **thơm**, chất thì **nâu**. Đó là **phản ứng Maillard**.', 'They go on to form **hundreds of substances**: some **fragrant**, some **brown**. That is the **Maillard reaction**.') },
              { svg: figTemp, alt: q('Cột nóng cao hơn nhiều.', 'A much taller hot bar.'), text: q('Nó chạy nhanh từ chừng **140 độ**. Nguội hơn thì vẫn chạy, nhưng **rất chậm**.', 'It runs fast from about **140 degrees**. When cooler it still goes on, but **very slowly**.') }
          ] },
          { type: 'check', question: mc('c12nu-c1', 'predict',
            q('Nặn hai ổ bánh giống nhau. Một ổ quét sữa lên mặt, ổ kia để không. Nướng cùng lò, cùng giờ. Ra lò thế nào?', 'Two identical loaves. One is brushed with milk, the other left bare. Same oven, same time. How do they come out?'),
            [
              [q('Ổ quét sữa nhạt màu hơn, vì sữa trắng che mất màu vàng của vỏ bánh', 'The brushed one is paler, since the white milk hides the gold of the crust'), q('Nướng xong thì sữa còn trắng không?', 'Is the milk still white after baking?')],
              [q('Ổ quét sữa vàng đậm hơn', 'The brushed one is a deeper gold'), q('Sữa góp thêm cả đạm lẫn đường.', 'Milk brings extra protein and extra sugar.'), true],
              [q('Hai ổ y như nhau', 'Both the same'), q('Trong sữa có chất gì mà phản ứng cần không?', 'Does milk hold anything the reaction needs?')],
              [q('Ổ quét sữa không chín được vì sữa lạnh ngăn hết hơi nóng ở bên ngoài', 'The brushed one stays raw because cold milk keeps out all the heat of the oven'), q('Lớp sữa ấy dày bao nhiêu?', 'How thick is that layer?')]
            ],
            q('Quét trứng cũng vậy. Bánh có sữa, có trứng phải canh lò kĩ hơn vì mau sậm màu.', 'Egg wash works too. Bakes with milk or egg need closer watching, for they darken fast.'),
            { svg: figC1, alt: q('Ổ bánh được quét mặt.', 'A loaf being brushed.') }) },
          { type: 'chain', title: q('Đừng lẫn với chuyện khác', 'Do not mix it up'), items: [
              { svg: figCaramel, alt: q('Hai hình sáu cạnh trên lửa.', 'Two hexagons over heat.'), text: q('**Caramel hoá** là đường **tự phân huỷ** khi nóng, **không cần protein**. Trong bếp hai chuyện hay xảy ra cùng lúc.', '**Caramelisation** is sugar **breaking down by itself**, with **no protein needed**. In a kitchen both often happen together.') },
              { svg: figPretzel, alt: q('Bánh xoắn nâu bóng.', 'A shiny brown pretzel.'), text: q('Môi trường **kiềm** làm phản ứng **nhanh hơn**. Bánh xoắn nhúng nước kiềm nên **nâu bóng**.', '**Alkali** makes it go **faster**. Pretzels are dipped in alkaline water, so they turn **glossy brown**.') },
              { svg: figBurn, alt: q('Lát bánh cháy đen.', 'A slice burnt black.'), text: q('Để quá lâu, các chất nâu vỡ tiếp thành **than**: **đen và đắng**, mất hết mùi thơm.', 'Left too long, the brown stuff breaks down to **char**: **black and bitter**, all aroma gone.') }
          ] },
          { type: 'check', question: mc('c12nu-c2', 'explain',
            q('Trước khi áp chảo, đầu bếp lấy giấy thấm thật khô mặt miếng thịt. Để làm gì?', 'Before frying, a cook pats the surface of the meat quite dry with paper. What for?'),
            [
              [q('Để thịt bớt mặn', 'To make it less salty'), q('Giấy thấm lấy đi muối hay nước?', 'Does paper take up salt or water?')],
              [q('Để thịt nhẹ đi', 'To make it lighter'), q('Nhẹ đi chút thì có ngon hơn không?', 'Does a little less weight taste better?')],
              [q('Để mặt thịt mau vượt 100 độ mà vàng', 'So the surface soon passes 100 degrees and browns'), q('Còn nước thì nhiệt lo làm bay hơi nước đã.', 'While wet, the heat goes into boiling water off.'), true],
              [q('Để giết hết vi khuẩn trên miếng thịt trước khi bỏ vào chảo', 'To kill every germ on the meat before it goes into the pan'), q('Lau bằng giấy khô có giết được vi khuẩn không?', 'Does dry paper kill germs?')]
            ],
            q('Cũng vì vậy đừng xếp thịt chật chảo: nước ra nhiều, thịt thành luộc. Lau xong thì bỏ giấy, rửa tay ngay.', 'For the same reason, do not crowd the pan: so much water comes out that the meat boils. Then bin the paper and wash your hands.'),
            { svg: figC2, alt: q('Miếng thịt và giọt nước.', 'Meat and a drop of water.') }) },
          { type: 'chain', title: q('Vàng thôi, đừng đen', 'Gold, not black'), items: [
              { svg: figGold, alt: q('Lát bánh vàng được chọn.', 'A golden slice, approved.'), text: q('Đồ nhiều tinh bột nướng sậm quá sinh ra **acrylamide**, nên **tránh ăn nhiều**. Hãy nướng, chiên tới **vàng nhạt**.', 'Starchy food cooked too dark forms **acrylamide**, best **not eaten often**. Toast and fry to a **light gold**.') },
              { svg: figBlood, alt: q('Đường gắn vào hồng cầu.', 'Sugar on a red blood cell.'), text: q('Trong máu, **glucose** cũng bám từ từ vào **hemoglobin**. Đo phần bám ấy là xét nghiệm **HbA1c**.', 'In blood, **glucose** also slowly sticks to **haemoglobin**. Measuring that is the **HbA1c** test.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Phản ứng thật là cả một mạng nhiều nhánh, các nhà hoá học chưa vẽ hết. Bài này chỉ kể bước đầu và kết quả.', 'The real reaction is a web of many branches that chemists have not fully mapped. This tells just the first step and the outcome.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có đạm không, có đường không, mặt đã khô và đủ nóng chưa?', 'Ask: is there protein, is there sugar, is the surface dry and hot enough?') },
        keyPoints: [
          { svg: figMeet, alt: q('Đạm gặp đường.', 'Protein meets sugar.'), text: q('Nhóm amino gặp đường, nóng lên thì nâu và thơm.', 'Amino groups and sugar, once hot, turn brown and fragrant.') },
          { svg: figTemp, alt: q('Cột nóng.', 'A hot bar.'), text: q('Cần nóng quá mức nước sôi.', 'It needs more heat than boiling water.') },
          { svg: figGold, alt: q('Vàng là đủ.', 'Gold is enough.'), text: q('Nướng tới vàng nhạt, bỏ chỗ cháy đen.', 'Toast to light gold; discard black bits.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein là chuỗi amino acid có nhóm NH₂. Bài này xem nhóm ấy làm gì khi gặp đường nóng.', 'You know protein is a chain of amino acids with NH₂ groups. This lesson sees what those do with hot sugar.') },
          { lesson: 'c12-glucose', note: q('Con đã biết glucose có nhóm CHO nên dễ phản ứng. Chính nhóm ấy nối với nhóm amino ở bước đầu.', 'You know glucose has a reactive CHO group. That very group joins the amino group in the first step.') }
        ]
      },
      practice: {
        questions: [
          mc('c12nu-p1', 'find-error',
            q('Trên mạng nói: “Áp chảo lửa lớn để tạo lớp vỏ khoá nước lại, thịt mới mềm.” Nhầm ở đâu?', 'Online they say: “Sear on high heat to form a crust that locks the water in and keeps meat tender.” Where is the slip?'),
            [
              [q('Phải ướp thật nhiều đường ở bên ngoài thì lớp vỏ mới khoá được hết nước', 'You need plenty of sugar on the outside before the crust can lock all the water in'), q('Đường có làm miếng thịt kín nước không?', 'Does sugar make meat watertight?')],
              [q('Không nhầm, vỏ cứng thì nước không ra được', 'No slip, water cannot pass a hard crust'), q('Vậy tiếng xèo xèo trong chảo là gì?', 'Then what is that sizzling?')],
              [q('Phải áp chảo bằng lửa nhỏ', 'Low heat should be used'), q('Lửa nhỏ thì vỏ có kín hơn không?', 'Would a low flame seal it better?')],
              [q('Lớp vỏ cho mùi thơm chứ không giữ được nước', 'The crust gives aroma; it does not hold water in'), q('Còn nghe xèo là nước vẫn đang thoát ra.', 'While it sizzles, water is still leaving.'), true]
            ],
            q('Muốn thịt mềm, mọng thì đừng nấu quá lâu, và để thịt nghỉ vài phút rồi mới cắt. Nhưng phải chín tới bên trong.', 'For tender, juicy meat, do not overcook, and let it rest a few minutes before cutting. But do cook it through.'),
            { svg: figP1, alt: q('Thịt trên chảo.', 'Meat on a pan.') }),
          mc('c12nu-p2', 'what-if',
            q('Nặn một viên chỉ có tinh bột với nước, không đạm, không đường, rồi nướng như bánh mì thì sao?', 'What if you shape a ball of just starch and water, with no protein and no sugar, and bake it like bread?'),
            [
              [q('Nó vàng và thơm hơn bánh mì', 'It is browner and tastier than bread'), q('Phản ứng cần hai thứ gì?', 'Which two things does the reaction need?')],
              [q('Nó tan ra thành nước', 'It melts into water'), q('Tinh bột nóng lên thì chảy như đá không?', 'Does hot starch melt like ice?')],
              [q('Nó khô cứng, nhạt màu, ít mùi', 'It turns hard, pale and nearly scentless'), q('Thiếu cả đạm lẫn đường.', 'Both protein and sugar are missing.'), true],
              [q('Nó ngọt như đường, vì cả viên tinh bột đã biến hết thành đường trong lò', 'It is as sweet as sugar since all the starch in the ball turns to sugar in the oven'), q('Con nhai bánh tráng nướng có ngọt lịm không?', 'Is toasted rice paper syrupy sweet?')]
            ],
            q('Vì vậy bánh tráng nướng, làm gần như toàn tinh bột, thường trắng phồng. Phết trứng lên nướng thì vàng thơm ngay.', 'That is why toasted rice paper, almost pure starch, puffs up white. Spread egg on it and it turns gold and fragrant.'),
            { svg: figP2, alt: q('Viên bột trắng.', 'A ball of white dough.') }),
          mc('c12nu-p3', 'explain',
            q('Khoai tây để tủ lạnh cả tuần rồi đem chiên. Cùng dầu, cùng giờ mà sậm màu hơn hẳn khoai để ngoài. Vì sao?', 'Potatoes kept in the fridge for a week are fried. Same oil, same time, yet they go much darker than ones kept out. Why?'),
            [
              [q('Vì khoai lạnh hút hết dầu trong chảo nên bị nhuộm thành màu của dầu', 'Because cold potatoes soak up all the oil in the pan and get stained by its colour'), q('Dầu trong chảo màu gì?', 'What colour is the oil?')],
              [q('Vì trong tủ lạnh, một phần tinh bột đã đổi thành đường', 'Because in the cold some of the starch turned into sugar'), q('Thêm đường thì phản ứng mạnh hơn.', 'More sugar, stronger reaction.'), true],
              [q('Vì khoai lạnh bị mốc', 'Because cold potatoes go mouldy'), q('Mốc thì có làm sậm đều cả miếng không?', 'Would mould darken it so evenly?')],
              [q('Vì ánh đèn trong tủ lạnh', 'Because of the fridge light'), q('Đóng cửa rồi thì đèn còn sáng không?', 'Is the light on with the door shut?')]
            ],
            q('Cơ quan an toàn thực phẩm châu Âu khuyên đừng để khoai tây sống trong tủ lạnh nếu định chiên. Cất chỗ tối, mát, thoáng.', 'Europe’s food safety agency advises against keeping raw potatoes in the fridge if you mean to fry them. Store them somewhere dark, cool and airy.'),
            { svg: figP3, alt: q('Củ khoai tây.', 'A potato.') }),
          {
            id: 'c12nu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong phòng thí nghiệm, trộn glycine với glucose theo tỉ lệ 1 mol : 1 mol. M của glycine là 75 g/mol, của glucose là 180 g/mol. Có 3 g glycine thì cần bao nhiêu gam glucose?', 'In a lab, glycine and glucose are mixed 1 mol : 1 mol. Molar masses: glycine 75 g/mol, glucose 180 g/mol. For 3 g of glycine, how many grams of glucose are needed?'),
            figure: { svg: figP4, alt: q('Phiếu thí nghiệm.', 'A lab sheet.') },
            answer: 7.2, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 3, feedback: q('Cùng số mol thì khối lượng có bằng nhau không?', 'Do equal moles weigh the same?') },
              { value: 1.25, feedback: q('Con đảo ngược hai số M. Chất nào nặng hơn?', 'You swapped the molar masses. Which one is heavier?') }
            ],
            wrongFeedback: q('Tìm số mol glycine trước.', 'Find the moles of glycine first.'),
            hint: q('3 : 75 = 0,04 mol.', '3 ÷ 75 = 0.04 mol.'),
            explain: q('0,04 × 180 = 7,2 gam. Đun khô hỗn hợp này, người ta được màu nâu và mùi như bánh nướng.', '0.04 × 180 = 7.2 grams. Heated dry, this mix turns brown and smells like baking.')
          },
          {
            id: 'c12nu-p5', type: 'order', kind: 'predict',
            prompt: q('Đặt miếng thịt lên chảo nóng. Mặt dưới miếng thịt trải qua gì? Xếp thứ tự.', 'A piece of meat goes onto a hot pan. What does its underside go through? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước trên mặt bay hơi, nghe xèo xèo', 'Surface water boils away, sizzling') },
              { text: q('Mặt thịt khô, nóng lên quá 140 độ', 'The dry surface heats past 140 degrees') },
              { text: q('Đạm và đường phản ứng, ra màu nâu và mùi thơm', 'Protein and sugar react, giving colour and aroma') },
              { text: q('Để lâu quá thì hoá đen và đắng', 'Left too long, it goes black and bitter') }
            ],
            wrongFeedback: q('Còn nước thì chưa nóng thêm được.', 'While water remains it cannot get hotter.'),
            hint: q('Xèo, khô, vàng, cháy.', 'Sizzle, dry, brown, burn.'),
            explain: q('Đầu bếp lật thịt ở giữa bước ba và bước bốn. Nghe tiếng xèo nhỏ dần là biết sắp tới lúc.', 'Cooks flip between the third step and the fourth. When the sizzle fades, the moment is near.')
          },
          mc('c12nu-p6', 'compute',
            q('Lát bánh mì nặng 30 g, trong đó có 12 g nước. Nướng xong cân lại còn 22 g. Coi như chỉ mất nước. Trong lát bánh còn bao nhiêu gam nước?', 'A slice of bread weighs 30 g, 12 g of it water. After toasting it weighs 22 g. Assume just water was lost. How many grams of water are left in it?'),
            [
              [q('4 gam', '4 grams'), q('Mất 8, còn 12 − 8 = 4.', '8 lost, so 12 − 8 = 4 left.'), true],
              [q('8 gam', '8 grams'), q('Đó là phần nước đã mất.', 'That is the water that was lost.')],
              [q('9 gam', '9 grams'), q('Con tính lại xem: lát bánh nhẹ đi mấy gam?', 'Check again: how many grams lighter is the slice?')],
              [q('18 gam', '18 grams'), q('Đó là phần khô của lát bánh.', 'That is the dry part of the slice.')]
            ],
            q('Nước còn lại nằm ở ruột nên ruột mềm. Vỏ khô trước nên vỏ vàng trước.', 'What is left is in the crumb, so the crumb is soft. The crust dries first, so it browns first.'),
            { svg: figP6, alt: q('Lát bánh mì.', 'A slice of bread.') })
        ]
      },
      apply: {
        intro: q('Vỉ nướng ngoài sân, nồi cơm điện, và tờ xét nghiệm của bà.', 'A backyard grill, a rice cooker, and Grandma’s blood test.'),
        questions: [
          mc('c12nu-a1', 'real-world',
            q('Nhà con nướng thịt ngoài sân. Mấy miếng cháy đen sì. Em nói: “Đen mới thơm!” rồi đòi ăn. Con làm gì?', 'Your family is barbecuing. Some pieces are burnt black. A little one says, “Black tastes best!” and wants them. What do you do?'),
            [
              [q('Cắt bỏ chỗ đen, cho em ăn chỗ vàng, đưa vỉ xa than hơn', 'Cut off the black, give them the golden part, raise the grill'), q('Thơm là nhờ chỗ vàng nâu, chỗ đen chỉ đắng.', 'The aroma is in the brown part; the black is just bitter.'), true],
              [q('Cho em ăn hết, vì cháy đen tức là thịt đã chín kĩ và sạch hết vi khuẩn rồi', 'Let them eat it all, since black means well cooked with every germ gone'), q('Bên ngoài đen thì bên trong chắc chín chưa?', 'Black outside: is the inside surely cooked?')],
              [q('Đổ thêm mỡ vào lửa cho mau', 'Pour fat on the fire to speed up'), q('Mỡ rơi vào than thì chuyện gì xảy ra?', 'What happens when fat hits coals?')],
              [q('Rửa miếng thịt dưới vòi nước', 'Rinse the meat under the tap'), q('Nước có rửa trôi được lớp cháy không?', 'Can water wash char away?')]
            ],
            q('Phần cháy đen có thể chứa chất không tốt cho sức khoẻ nếu ăn thường xuyên. Lỡ ăn một lần thì đừng lo. Đừng nướng than trong nhà kín: khí CO gây chết người.', 'Char can hold substances that are bad for health if eaten often. Once by accident is no cause for worry. Never burn charcoal in a closed house: carbon monoxide kills.'),
            { svg: figA1, alt: q('Thịt cháy trên lửa.', 'Burnt meat over a fire.') }),
          mc('c12nu-a2', 'connect',
            q('Nồi cơm điện: còn nước thì nồi cứ chừng 100 độ. Cạn nước, nồi nóng vọt lên và nút tự nhảy. Giống điều gì trong bài?', 'In a rice cooker the pot stays near 100 degrees while there is water. When it runs dry the heat shoots up and the switch jumps. What in the lesson is this like?'),
            [
              [q('Đường gắn vào hồng cầu', 'Sugar sticking to red cells'), q('Trong máu có sôi cạn nước không?', 'Does blood boil dry?')],
              [q('Khoai để tủ lạnh', 'Potatoes in the fridge'), q('Chuyện ấy cần nóng hay cần lạnh?', 'Did that need heat or cold?')],
              [q('Táo cắt ra bị thâm', 'A cut apple browning'), q('Ở đó có ai đun nóng không?', 'Was anything heated there?')],
              [q('Thịt phải hết ướt bề mặt rồi mới nóng tới mức vàng', 'Meat must lose its wet surface before it gets hot enough to brown'), q('Nước giữ nhiệt độ lại, hết nước thì nhiệt tăng.', 'Water holds the temperature down; once it goes, heat climbs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nồi cơm tự ngắt khi nóng quá. Cái chảo thì không, con phải tự canh.', 'The picture breaks at one point: a rice cooker switches itself off. A pan does not, so you must watch it.'),
            { svg: figA2, alt: q('Nồi cơm điện.', 'A rice cooker.') }),
          {
            id: 'c12nu-a3', type: 'open', kind: 'explain',
            prompt: q('Bà bị tiểu đường, thắc mắc: “Sáng nay bà nhịn ăn, đường huyết đẹp rồi, sao bác sĩ còn thử HbA1c?” Con giải thích sao?', 'Grandma has diabetes and asks, “I fasted and my sugar was fine this morning, so why test HbA1c as well?” How do you explain?'),
            figure: { svg: figA3, alt: q('Bà và giọt máu.', 'Grandma and a drop of blood.') },
            points: [
              q('Khen bà nhịn ăn đúng lời dặn.', 'Praise her for fasting as told.'),
              q('Nói: đường gắn từ từ vào hồng cầu.', 'Say sugar slowly sticks to red cells.'),
              q('Số ấy kể lại chừng ba tháng vừa rồi.', 'The number tells of about three months.')
            ],
            model: q('Bà giỏi quá, đường sáng nay đẹp thật. Mà đó là chuyện của một buổi sáng thôi. Đường trong máu cứ từ từ dính vào hồng cầu, giống vỏ bánh vàng dần, chỉ là rất chậm. Hồng cầu sống mấy tháng nên đo chỗ dính là biết cả ba tháng qua. Con đi khám với bà nha.', 'Well done, Grandma, this morning’s sugar was good. But that is the story of one morning. Sugar in the blood slowly sticks to red cells, a bit like a crust turning gold, just far slower. Red cells live for months, so what has stuck tells of the last three months. I will come to the clinic with you.'),
            explain: q('Kết quả để bác sĩ đọc. Bà đừng tự bỏ hay tăng thuốc, kể cả khi thấy số đẹp.', 'Let the doctor read the result. She should not stop or raise her medicine by herself, even when a number looks good.')
          }
        ],
        mission: q('Hỏi người nấu ăn trong nhà: món nào cần vàng cạnh, món nào không được vàng? Lập hai cột. Với mỗi món, ghi: có đạm không, có đường không, mặt khô hay ướt. Đoán xem vì sao.', 'Ask whoever cooks at home which dishes should brown and which must not. Make two columns. For each dish note: protein or not, sugar or not, dry surface or wet. Work out why.')
      },
      review: {
        cards: [
          { id: 'c12nu-r1', front: q('Phản ứng Maillard cần gì?', 'What does the Maillard reaction need?'), back: q('Đạm, đường khử và đủ nóng.', 'Protein, a reducing sugar and enough heat.') },
          { id: 'c12nu-r2', front: q('Vì sao đồ luộc không vàng?', 'Why does boiled food not brown?'), back: q('Nước sôi giữ nó ở chừng 100 độ.', 'Boiling water keeps it at about 100 degrees.') },
          { id: 'c12nu-r3', front: q('Caramel hoá khác ở đâu?', 'How is caramelisation different?'), back: q('Chỉ có đường, không cần đạm.', 'It is sugar alone, with no protein.') },
          { id: 'c12nu-r4', front: q('Áp chảo có khoá nước không?', 'Does searing lock water in?'), back: q('Không, chỉ cho màu và mùi thơm.', 'No, it just gives colour and aroma.') },
          { id: 'c12nu-r5', front: q('HbA1c đo gì?', 'What does HbA1c measure?'), back: q('Phần đường bám vào hemoglobin, chừng ba tháng qua.', 'Sugar stuck to haemoglobin, over about three months.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
