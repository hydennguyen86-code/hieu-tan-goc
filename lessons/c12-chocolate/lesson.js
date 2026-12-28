/* Lesson: c12-chocolate — Bơ ca cao và tinh thể chất béo (Hoá học 12, lipid, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-chocolate/crystals'].model, D = M.draw;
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
  var RD = '#dc2626', OR = '#ea580c', GY = '#94a3b8', BR = '#78350f', LB = '#d6a25e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bar(x, c) { return rect(x, 40, 60, 48, c || BR, 4) + path('M' + (x + 20) + ',42 V86 M' + (x + 40) + ',42 V86 M' + (x + 2) + ',64 H' + (x + 58), '#451a03', 2); }
  function neat(x) { return path('M' + x + ',44 H' + (x + 60) + ' M' + x + ',54 H' + (x + 60) + ' M' + x + ',64 H' + (x + 60) + ' M' + x + ',74 H' + (x + 60) + ' M' + x + ',84 H' + (x + 60), OR, 5); }
  function messy(x) { return path('M' + x + ',44 L' + (x + 28) + ',54 M' + (x + 36) + ',40 L' + (x + 58) + ',52 M' + (x + 4) + ',72 L' + (x + 26) + ',66 M' + (x + 36) + ',66 L' + (x + 58) + ',74 M' + (x + 8) + ',88 L' + (x + 34) + ',82', OR, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bar(56) + sep(136) + big(268, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFat = centred(rect(58, 40, 14, 48, '#93c5fd', 4) + path('M76,46 H132 M76,64 H132 M76,82 H132', OR, 5), 105);
  var figMouth = centred('<path d="M56,58 Q90,42 124,58 Q90,100 56,58 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + rect(78, 58, 24, 14, BR, 3), 110);
  var figStack = centred(neat(58), 112);

  /* learning part 2 */
  var figSix = centred(ball(66, 50, 8, LB) + ball(90, 50, 8, LB) + ball(114, 50, 8, LB) + ball(66, 78, 8, LB) + ball(90, 78, 8, LB) + ball(114, 78, 8, LB), 110);
  var figFive = centred(bar(56) + path('M126,36 V48 M120,42 H132', '#eab308', 4), 106);
  var figLoose = centred(messy(58), 113);

  /* learning part 3 */
  var figTemper = centred(path('M56,40 L82,86 L104,68 H130', RD, 5), 107);
  var figBloom = centred(bar(56) + path('M60,48 Q74,38 88,50 Q100,58 112,48 M60,76 Q76,68 90,78 Q102,84 112,74', '#e7e5e4', 5), 114);

  /* questions */
  var figC1 = card(rect(66, 46, 40, 34, BR, 4) + path('M56,36 V48 M50,42 H62 M116,80 V92 M110,86 H122', '#38bdf8', 3) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M56,56 H128 Q124,92 92,92 Q60,92 56,56 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(72, 36, 10, 10, '#92400e', 2) + rect(96, 34, 10, 10, '#92400e', 2) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 40, 60, 48, '#fef3c7', 4) + path('M76,42 V86 M96,42 V86 M58,64 H114', '#d6d3d1', 2) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP2 = card(rect(70, 48, 32, 46, '#fde047', 6) + rect(80, 34, 12, 14, '#fff', 2) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M92,32 Q104,48 92,54 Q80,48 92,32 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M56,62 H128 Q124,94 92,94 Q60,94 56,62 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP4 = card(rect(56, 40, 64, 48, '#7c2d12', 5) + rect(66, 52, 44, 24, '#fde68a', 3) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M66,46 L74,34 L84,44 H98 L108,34 L116,46 Q120,88 91,92 Q62,88 66,46 Z" fill="#d6b27c" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="82" cy="60" r="3" fill="' + INK + '"/><circle cx="100" cy="60" r="3" fill="' + INK + '"/>' + ball(91, 74, 4, INK) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA1 = card(rect(56, 50, 68, 40, '#fecaca', 5) + ball(72, 68, 7, '#d6d3d1') + ball(90, 68, 7, '#d6d3d1') + ball(108, 68, 7, '#d6d3d1') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 74, 24, 14, '#f87171') + rect(84, 74, 24, 14, '#f87171') + rect(70, 57, 24, 14, '#f87171') + rect(98, 57, 24, 14, '#f87171') + rect(56, 40, 24, 14, '#f87171') + rect(84, 40, 24, 14, '#f87171') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M58,68 Q60,42 90,42 Q120,42 122,68 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(62, 70, 56, 18, '#fde68a', 5) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figSummary = centred(neat(58), 112);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-chocolate',
    version: 1,
    minutes: 45,
    summary: q('Bơ ca cao là chất béo. Cùng những phân tử ấy, xếp khít thì bóng và giòn, xếp lộn xộn thì xỉn và mềm.', 'Cocoa butter is a fat. The same molecules packed closely make a glossy snap; packed untidily they are dull and soft.'),
    terms: [q('chất béo', 'fat'), q('bơ ca cao', 'cocoa butter'), q('tinh thể', 'crystal'), q('ủ nhiệt sô-cô-la', 'tempering')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ami\'s Playground', verified: '2026-12-27', title: q('Vì sao sô-cô-la trắng ra?', 'Why does chocolate turn white? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wQMDx8bMRP4' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Hoá học của việc ủ nhiệt sô-cô-la (tiếng Anh)', 'Tempering chocolate is chemical engineering'), url: 'https://www.youtube.com/watch?v=PJPjmql3SYc' }
    ],
    steps: {
      hook: {
        scenario: q('Thanh sô-cô-la mới mua bẻ nghe cái “tách”, mặt bóng loáng. Con nấu chảy nó, đổ khuôn, chờ nguội. Lần này nó xỉn màu, bẻ thì cong, cầm là dính tay.', 'A new bar breaks with a snap and shines. You melt it, pour it in a mould and let it cool. Now it is dull, bends when you break it and sticks to your fingers.'),
        prompt: q('Không thêm bớt gì, sao nó khác hẳn?', 'Nothing added or removed. Why so different?'),
        figure: { svg: figHook, alt: q('Thanh sô-cô-la.', 'A chocolate bar.') },
        options: [
          { text: q('Nấu lên thì đường cháy mất', 'Heating burnt the sugar away') },
          { text: q('Chất tạo độ bóng đã bay hơi hết trong lúc nấu', 'The substance that makes it shine boiled off while heating') },
          { text: q('Vẫn những phân tử ấy, nhưng xếp theo kiểu khác', 'The same molecules, arranged in another way') }
        ],
        answer: 2,
        reveal: q('Chất béo trong sô-cô-la đông lại được theo nhiều kiểu tinh thể. Nhà máy canh nhiệt độ để ra đúng kiểu bóng và giòn. Con để nguội tự do thì ra kiểu lỏng lẻo. Nấu lại, canh nhiệt cho đúng, nó lại bóng như mới: bằng chứng là chẳng mất chất gì.', 'The fat in chocolate can set in several crystal patterns. Factories control the temperature to get the glossy, snappy one. Left to cool freely it takes a loose one. Melt it again, cool it properly, and it shines like new: proof that nothing was lost.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-chocolate/crystals',
        tasks: [
          { id: 'c12cc-t1', auto: true, text: q('Mở Cứng, mềm hay chảy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hard, soft or melted. Get 4 cases right on the first guess.') },
          { id: 'c12cc-t2', auto: true, text: q('Mở Lớp trắng là gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the white layer. Get 4 cases right on the first guess.') },
          { id: 'c12cc-t3', auto: false, text: q('Đặt một mẩu sô-cô-la và một mẩu nến lên lòng bàn tay, đếm tới ba mươi. Cái nào mềm trước? Kể rồi đánh dấu.', 'Put a bit of chocolate and a bit of candle on your palm and count to thirty. Which softens first? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái gì chảy trong miệng?', 'What melts in the mouth?'), items: [
              { svg: figFat, alt: q('Một đầu nối ba đuôi dài.', 'A head with three long tails.'), text: q('Trong sô-cô-la có **bơ ca cao**: một **chất béo**, mỗi phân tử có **ba đuôi** dài gắn vào glycerol.', 'Chocolate holds **cocoa butter**: a **fat** whose molecules each have **three long tails** on glycerol.') },
              { svg: figMouth, alt: q('Miếng sô-cô-la trong miệng.', 'Chocolate in a mouth.'), text: q('Loại ngon chảy ở chừng **34 độ C**. Miệng con **37**, nên nó **rắn trên tay, chảy trên lưỡi**.', 'Good chocolate melts near **34 degrees C**. Your mouth is **37**: **solid in the hand, liquid on the tongue**.') },
              { svg: figStack, alt: q('Các đường xếp song song, khít nhau.', 'Lines packed closely side by side.'), text: q('Phần lớn phân tử **gần giống nhau** nên **xếp khít**, tới nhiệt độ ấy thì **chảy gần như cùng lúc**.', 'Most of its molecules are **nearly alike**, so they **pack closely** and **melt almost together**.') }
          ] },
          { type: 'check', question: mc('c12cc-c1', 'predict',
            q('Con ngậm một miếng sô-cô-la vừa lấy từ ngăn đá. Lúc đầu con thấy sao?', 'You put a piece of chocolate straight from the freezer in your mouth. What do you notice at first?'),
            [
              [q('Ngọt gắt hơn hẳn, vì cái lạnh dồn đường ra ngoài mặt', 'Much sweeter, since cold drives the sugar to the outside'), q('Đường trong viên rắn có tự chạy ra được không?', 'Can sugar move about inside a solid?')],
              [q('Cứng và nhạt, vì bơ ca cao chưa kịp chảy', 'Hard and bland, as the cocoa butter has not melted yet'), q('Mùi vị nằm trong chất béo, chảy ra lưỡi mới nếm được.', 'The flavour sits in the fat; it must melt to reach the tongue.'), true],
              [q('Chảy ngay như mọi khi', 'It melts at once, as ever'), q('Miếng lạnh có cần thời gian để ấm lên không?', 'Does a cold piece need time to warm?')],
              [q('Cay', 'Hot and spicy'), q('Cái lạnh có thêm chất gì vào sô-cô-la không?', 'Does cold add anything to it?')]
            ],
            q('Vì vậy nên để sô-cô-la ở chỗ mát, đừng để ngăn đá. Ngậm vài giây cho ấm thì vị mới bung ra.', 'So keep chocolate somewhere cool, not in the freezer. Hold it a few seconds and the taste opens up.'),
            { svg: figC1, alt: q('Miếng sô-cô-la lạnh.', 'A cold piece of chocolate.') }) },
          { type: 'chain', title: q('Một chất, sáu kiểu xếp', 'One fat, six patterns'), items: [
              { svg: figSix, alt: q('Sáu chấm tròn.', 'Six dots.'), text: q('Bơ ca cao đông lại được theo **sáu kiểu tinh thể**. Kiểu càng khít thì **chảy càng muộn**.', 'Cocoa butter can set in **six crystal patterns**. The closer the packing, the **higher the melting point**.') },
              { svg: figFive, alt: q('Thanh sô-cô-la bóng.', 'A glossy bar.'), text: q('Thợ muốn **kiểu thứ năm**: mặt **bóng**, bẻ **giòn**, không dính tay.', 'Makers want the **fifth pattern**: **glossy**, **snappy**, and not sticky.') },
              { svg: figLoose, alt: q('Các đường nằm lộn xộn.', 'Lines lying untidily.'), text: q('Để **nguội đại** thì ra nhiều kiểu **lỏng lẻo**: xỉn, mềm, chảy ngay trong tay.', '**Cooled anyhow**, it takes **looser** patterns: dull, soft, melting in your hand.') }
          ] },
          { type: 'check', question: mc('c12cc-c2', 'explain',
            q('Thợ hay thả vài mẩu sô-cô-la ngon, còn rắn, vào chậu vừa nấu chảy và nguội bớt. Để làm gì?', 'Makers often drop bits of good solid chocolate into a melted batch that has cooled a little. What for?'),
            [
              [q('Để chậu ngọt hơn', 'To make it sweeter'), q('Mẩu ấy khác chậu ở vị ngọt hay ở cách xếp?', 'Do the bits differ in sweetness, or in packing?')],
              [q('Để đỡ tốn tiền', 'To save money'), q('Sô-cô-la ngon thì có rẻ hơn không?', 'Is good chocolate cheaper?')],
              [q('Để làm mẫu cho phân tử khác xếp theo', 'To give the other molecules a pattern to follow'), q('Mẩu ấy đã xếp đúng kiểu, phần còn lại cứ nối theo.', 'The bits are packed the right way, and the rest builds on them.'), true],
              [q('Để hút bớt nước đang có rất nhiều trong chậu sô-cô-la', 'To soak up the large amount of water that melted chocolate holds'), q('Trong sô-cô-la chảy có nhiều nước không?', 'Is there much water in melted chocolate?')]
            ],
            q('Người ta gọi đó là gieo mầm. Làm đường phèn cũng vậy: treo một hạt đường nhỏ vào nước đường đặc.', 'This is called seeding. Rock sugar is made the same way: hang a small sugar crystal in thick syrup.'),
            { svg: figC2, alt: q('Chậu sô-cô-la và vài mẩu rắn.', 'A bowl of chocolate and solid bits.') }) },
          { type: 'chain', title: q('Canh nhiệt cho đúng', 'Getting the heat right'), items: [
              { svg: figTemper, alt: q('Đường nhiệt độ xuống rồi lên nhẹ.', 'Temperature falling, then rising a little.'), text: q('**Ủ nhiệt**: nấu chảy hết, hạ còn chừng **27 độ**, rồi nâng lên **31** cho kiểu xấu **tan đi**.', '**Tempering**: melt it all, cool to about **27 degrees**, then warm to **31** so the poor patterns **melt away**.') },
              { svg: figBloom, alt: q('Thanh sô-cô-la có vệt trắng.', 'A bar with white streaks.'), text: q('Để chỗ nóng hoặc quá lâu, bơ ca cao **trồi lên mặt** thành **lớp trắng**. Kém ngon, nhưng **không phải mốc**.', 'Kept warm or too long, cocoa butter **creeps to the surface** as a **white film**. Less tasty, but **not mould**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói sáu kiểu xếp cho gọn. Thanh thật là hỗn hợp nhiều kiểu, còn trộn đường, bột ca cao và sữa.', 'We speak of six patterns to keep it simple. A real bar mixes several, along with sugar, cocoa and milk.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất đã đổi, hay chỉ cách xếp đổi?', 'Ask: did the substance change, or just its packing?') },
        keyPoints: [
          { svg: figFat, alt: q('Phân tử chất béo.', 'A fat molecule.'), text: q('Bơ ca cao là chất béo, chảy gần 34 độ.', 'Cocoa butter is a fat that melts near 34 degrees.') },
          { svg: figStack, alt: q('Xếp khít.', 'Close packing.'), text: q('Cùng phân tử, xếp khít thì bóng và giòn.', 'Same molecules, packed closely: glossy and snappy.') },
          { svg: figBloom, alt: q('Lớp trắng.', 'A white film.'), text: q('Lớp trắng thường là bơ ca cao, không phải mốc.', 'A white film is usually cocoa butter, not mould.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Con đã biết chất béo là ester của glycerol, và đuôi thẳng thì dễ đông. Bài này xem chúng đông theo những kiểu nào.', 'You know fats are esters of glycerol, and that straight tails set easily. This lesson shows the patterns they set in.') }
        ]
      },
      practice: {
        questions: [
          mc('c12cc-p1', 'find-error',
            q('Bạn con nói: “Sô-cô-la trắng chẳng có gì từ cây ca cao cả.” Nhầm ở đâu?', 'Your friend says, “White chocolate has nothing from the cocoa tree in it.” Where is the slip?'),
            [
              [q('Nó vẫn có bột ca cao nâu, nhưng đã được tẩy trắng bằng thuốc', 'It does hold brown cocoa powder, but that has been bleached white with a chemical'), q('Tẩy trắng thì vị đắng của bột đi đâu?', 'If bleached, where did the bitter taste go?')],
              [q('Bạn không nhầm, nó chỉ là sữa đặc ép thành thanh', 'There is no slip: it is just condensed milk pressed into a bar'), q('Sữa đặc để ngoài có cứng thành thanh không?', 'Does condensed milk set into a bar?')],
              [q('Nó làm từ trái ca cao màu trắng', 'It is made from white cocoa fruit'), q('Hạt ca cao rang lên có màu gì?', 'What colour are roasted cocoa beans?')],
              [q('Nó có bơ ca cao, chỉ thiếu phần bột nâu', 'It has cocoa butter and lacks just the brown solids'), q('Chất béo của hạt vốn màu vàng nhạt.', 'The fat of the bean is pale yellow.'), true]
            ],
            q('Đọc nhãn thử xem: loại dùng bơ ca cao thật thì ghi rõ. Loại rẻ hay thay bằng dầu cọ, vị và cách chảy khác hẳn.', 'Try the label: real cocoa butter is named there. Cheap kinds often use palm oil, and taste and melt quite differently.'),
            { svg: figP1, alt: q('Thanh sô-cô-la trắng.', 'A white chocolate bar.') }),
          mc('c12cc-p2', 'what-if',
            q('Nếu thay hết bơ ca cao bằng dầu hướng dương thì thanh sô-cô-la ra sao?', 'What if all the cocoa butter were replaced by sunflower oil?'),
            [
              [q('Cứng hơn', 'Harder'), q('Chai dầu ăn để trong bếp có cứng không?', 'Is cooking oil hard in the kitchen?')],
              [q('Không khác gì, vì đều là chất béo cả', 'No different, since both are fats'), q('Cùng là chất béo mà sao thứ rắn thứ lỏng?', 'Both fats, so why is one solid and one liquid?')],
              [q('Sền sệt, không thành thanh được', 'Runny, never setting into a bar'), q('Đuôi dầu có nhiều chỗ gập, không xếp khít nổi.', 'The oil’s tails have many bends and cannot pack closely.'), true],
              [q('Tan được trong nước như đường, nên pha uống rất tiện', 'It would dissolve in water like sugar, which makes it handy for drinks'), q('Dầu có tan trong nước không?', 'Does oil dissolve in water?')]
            ],
            q('Các loại kem phết bánh mì làm gần như vậy: trộn dầu lỏng vào để lấy từ tủ ra vẫn phết được.', 'Chocolate spreads are made much like this: liquid oil is mixed in so that they stay easy to spread.'),
            { svg: figP2, alt: q('Chai dầu ăn.', 'A bottle of oil.') }),
          mc('c12cc-p3', 'explain',
            q('Một giọt nước rớt vào chậu sô-cô-la đang chảy, cả chậu vón lại sần sùi. Vì sao?', 'A drop of water falls into a bowl of melted chocolate and it all turns lumpy. Why?'),
            [
              [q('Vì giọt nước lạnh làm cả chậu đông cứng lại trong tích tắc', 'Because the cold drop freezes the entire bowl solid in the blink of an eye'), q('Một giọt có làm lạnh nổi cả chậu không?', 'Can one drop chill a full bowl?')],
              [q('Vì hạt đường bị ướt thì dính vào nhau', 'Because wet sugar grains stick together'), q('Trong chất béo chúng trôi rời, gặp nước thì bết lại.', 'In fat they slide apart; with water they clump.'), true],
              [q('Vì nước làm bơ ca cao bay hơi', 'Because water makes cocoa butter boil away'), q('Chất béo có bay hơi ở nhiệt độ ấy không?', 'Does fat boil off when just warm?')],
              [q('Vì nước có vi khuẩn', 'Because water holds bacteria'), q('Vi khuẩn có làm gì kịp trong một giây không?', 'Can bacteria act in one second?')]
            ],
            q('Lỡ rồi thì đừng vứt: đổ thêm hẳn sữa nóng vào khuấy đều, đường tan hết, con có nước xốt.', 'Do not throw it out: stir in plenty of hot milk, the sugar dissolves, and you have a sauce.'),
            { svg: figP3, alt: q('Giọt nước rớt vào chậu.', 'A drop falling into a bowl.') }),
          {
            id: 'c12cc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một thanh sô-cô-la đen nặng 80 gam ghi “65% ca cao”. Giả sử phần còn lại toàn là đường. Có bao nhiêu gam đường?', 'A dark chocolate bar weighs 80 grams and says “65% cocoa”. Suppose the rest is all sugar. How many grams of sugar?'),
            figure: { svg: figP4, alt: q('Thanh sô-cô-la có nhãn.', 'A chocolate bar with a label.') },
            answer: 28, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 52, feedback: q('Đó là phần ca cao. Đề hỏi phần đường.', 'That is the cocoa part. The sugar is asked.') },
              { value: 15, feedback: q('Con lấy gam trừ phần trăm. Hai thứ ấy trừ được không?', 'You took a percentage from grams. Can those be subtracted?') }
            ],
            wrongFeedback: q('Tìm xem đường chiếm bao nhiêu phần trăm trước.', 'First find what percentage is sugar.'),
            hint: q('100 − 65 = 35 phần trăm.', '100 − 65 = 35 percent.'),
            explain: q('80 × 35 : 100 = 28 gam, cỡ bảy muỗng cà phê. Loại sữa còn nhiều đường hơn nữa.', '80 × 35 ÷ 100 = 28 grams, about seven teaspoons. Milk chocolate has more still.')
          },
          {
            id: 'c12cc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ trái ca cao tới khối sô-cô-la lỏng phải qua các bước nào? Xếp thứ tự.', 'How does a cocoa pod become liquid chocolate? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ủ hạt còn dính cơm trái cho lên men', 'Leave the pulpy beans to ferment') },
              { text: q('Phơi hạt cho khô', 'Dry the beans in the sun') },
              { text: q('Rang hạt khô cho dậy mùi', 'Roast the dry beans until fragrant') },
              { text: q('Xay hạt rang tới khi chảy thành khối lỏng', 'Grind the roasted beans until they flow') }
            ],
            wrongFeedback: q('Hạt còn ướt cơm thì chưa rang được.', 'Beans still wet with pulp cannot be roasted.'),
            hint: q('Ủ, phơi, rang, xay.', 'Ferment, dry, roast, grind.'),
            explain: q('Hạt chưa lên men thì rang cũng không ra mùi sô-cô-la. Nông dân Bến Tre, Đắk Lắk cũng ủ hạt trong thùng gỗ như vậy.', 'Unfermented beans never smell of chocolate, however well roasted. Farmers in Ben Tre and Dak Lak ferment theirs in wooden boxes too.')
          },
          mc('c12cc-p6', 'compute',
            q('Chó có thể ngộ độc nhẹ từ 20 mg chất trong ca cao cho mỗi kg cân nặng. Sô-cô-la đen có 10 mg mỗi gam. Con chó 6 kg ăn bao nhiêu gam thì tới mức ấy?', 'Dogs can show mild poisoning from 20 mg of cocoa’s stimulants per kg of body weight. Dark chocolate holds 10 mg per gram. How many grams reach that level in a 6 kg dog?'),
            [
              [q('12 g', '12 g'), q('20 × 6 = 120, rồi 120 : 10 = 12.', '20 × 6 = 120, then 120 ÷ 10 = 12.'), true],
              [q('120 g', '120 g'), q('Đó là số mg chất ấy, chưa phải số gam sô-cô-la.', 'That is mg of the stimulant, not grams of chocolate.')],
              [q('2 g', '2 g'), q('Con quên cân nặng của chó rồi.', 'You left out the dog’s weight.')],
              [q('60 g', '60 g'), q('Con nhân cân nặng với số nào vậy?', 'Which number did you multiply the weight by?')]
            ],
            q('Chỉ hai ba ô nhỏ. Có con còn nặng hơn ở liều thấp hơn, nên chó lỡ ăn thì gọi thú y ngay, đừng chờ nó run hay ói.', 'Just two or three small squares. Some dogs fare worse on less, so ring a vet at once and do not wait for shaking or vomiting.'),
            { svg: figP6, alt: q('Con chó.', 'A dog.') })
        ]
      },
      apply: {
        intro: q('Hộp kẹo phủ trắng, đống gạch, và bánh của cô hàng xóm.', 'A white-filmed box, a heap of bricks, and a neighbour’s cakes.'),
        questions: [
          mc('c12cc-a1', 'real-world',
            q('Hộp sô-cô-la đen còn hạn, để chỗ nóng nên mặt phủ lớp trắng mờ. Mẹ tính vứt. Con làm gì?', 'A box of plain dark chocolate, in date, sat somewhere warm and is now filmed with white. Mum is about to bin it. What do you do?'),
            [
              [q('Chà thử, ngửi thử, thấy ổn thì đem nấu bánh', 'Rub it, smell it, and if all is well, bake with it'), q('Nấu chảy ra thì lớp trắng cũng tan luôn vào bánh.', 'Once melted, the white film vanishes into the cake.'), true],
              [q('Vứt hết ngay, cứ có màu trắng là có độc rồi', 'Bin it all right away, because anything white on food is always poison'), q('Có cách nào thử xem đó là gì không?', 'Is there a way to test what it is?')],
              [q('Rửa lớp trắng dưới vòi nước', 'Rinse the white off under the tap'), q('Chất béo có trôi theo nước lạnh không?', 'Does cold water wash fat off?')],
              [q('Cho con chó ăn cho đỡ phí', 'Give it to the dog so as not to waste it'), q('Ca cao với chó thì sao?', 'What does cocoa do to dogs?')]
            ],
            q('Có lông tơ, có mùi lạ, hay nhân kem trái cây đã quá hạn thì bỏ thật. Lúc nghi ngờ thì đừng nếm.', 'Fuzz, an odd smell or an out-of-date cream or fruit filling: do throw that away. When in doubt, do not taste.'),
            { svg: figA1, alt: q('Hộp kẹo có lớp trắng.', 'A box of sweets with a white film.') }),
          mc('c12cc-a2', 'connect',
            q('Cùng một đống gạch: đổ bừa thì đẩy nhẹ là sập, xây so le thì thành bức tường vững. Giống điều gì trong bài?', 'The same heap of bricks: tipped out it topples at a push, laid in courses it makes a firm wall. What in the lesson is this like?'),
            [
              [q('Đường tan trong nước đọng', 'Sugar dissolving in dew'), q('Ở đây có viên gạch nào tan đi không?', 'Does any brick dissolve here?')],
              [q('Rang hạt cho dậy mùi', 'Roasting beans for the smell'), q('Rang làm chất đổi. Gạch ở đây có đổi không?', 'Roasting changes the stuff. Do the bricks change?')],
              [q('Dầu lỏng vì đuôi gập', 'Oil staying liquid, having bent tails'), q('Đó là hai loại phân tử khác nhau. Gạch ở đây mấy loại?', 'Those are different molecules. How many kinds of brick here?')],
              [q('Một thứ chất béo mà lúc xỉn mềm, lúc bóng giòn', 'One fat, now dull and limp, now glossy and crisp'), q('Vật liệu y nguyên, chỉ khác cách sắp.', 'The material is the same; just the arrangement differs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gạch cần thợ xây. Phân tử thì tự xếp, người ta chỉ chỉnh nhiệt độ cho nó xếp đúng.', 'The picture breaks at one point: bricks need a builder. Molecules arrange themselves; people just set the temperature.'),
            { svg: figA2, alt: q('Bức tường gạch xây so le.', 'Bricks laid in courses.') }),
          {
            id: 'c12cc-a3', type: 'open', kind: 'explain',
            prompt: q('Cô hàng xóm bán bánh bọc sô-cô-la. Khách chê vỏ xỉn, cầm là dính tay. Con giúp cô thế nào?', 'A neighbour sells cakes dipped in chocolate. Buyers say the shell is dull and sticks to their fingers. How do you help?'),
            figure: { svg: figA3, alt: q('Cái bánh bọc sô-cô-la.', 'A chocolate-dipped cake.') },
            points: [
              q('Hỏi cô nấu và làm nguội ra sao.', 'Ask how it is melted and cooled.'),
              q('Nói dễ hiểu: cách xếp phân tử.', 'Explain simply: how molecules pack.'),
              q('Gợi ý một cách thử, rồi so hai mẻ.', 'Suggest one trial and compare batches.')
            ],
            model: q('Bánh cô ngon mà cô! Cô nấu chảy rồi nhúng luôn hả cô? Bơ ca cao nguội đại thì xếp lộn xộn nên xỉn với dễ chảy. Cô thử để chậu nguội bớt, thả vài mẩu sô-cô-la ngon vào khuấy tới khi tan, rồi nhúng. Mình làm một mẻ nhỏ, đặt cạnh mẻ cũ coi khác không nha cô.', 'Your cakes are lovely! Do you dip them as soon as it melts? Cocoa butter cooled anyhow packs untidily, so it is dull and melts easily. Try letting it cool a bit, stir in bits of good chocolate until they melt, then dip. Let us make a small batch and compare.'),
            explain: q('Mẻ tốt thì bóng, gõ nghe cốc cốc, cầm lâu mới chảy. Bếp nóng quá thì khó làm, nên thử lúc sáng sớm.', 'A good batch shines, sounds crisp when tapped, and melts slowly in the hand. A hot kitchen makes it hard, so try early in the morning.')
          }
        ],
        mission: q('Cùng người lớn chưng cách thuỷ vài miếng sô-cô-la, chia hai khuôn. Một khuôn đổ ngay, khuôn kia để nguội bớt rồi khuấy với vài mẩu còn rắn. Sáng mai bẻ thử: khuôn nào kêu “tách”?', 'With an adult, melt some chocolate over hot water and fill two moulds. Pour one at once; cool the rest a little, stir in some solid bits, then pour. Next day, which one snaps?')
      },
      review: {
        cards: [
          { id: 'c12cc-r1', front: q('Vì sao sô-cô-la chảy trong miệng?', 'Why does chocolate melt in the mouth?'), back: q('Bơ ca cao chảy ở gần 34 độ, miệng nóng 37 độ.', 'Cocoa butter melts near 34 degrees; a mouth is at 37.') },
          { id: 'c12cc-r2', front: q('Nấu lại thì sao nó xỉn và mềm?', 'Why is it dull and soft after melting?'), back: q('Phân tử xếp theo kiểu lỏng lẻo.', 'The molecules took a looser pattern.') },
          { id: 'c12cc-r3', front: q('Ủ nhiệt để làm gì?', 'What is tempering for?'), back: q('Để còn lại kiểu tinh thể bóng và giòn.', 'To keep just the glossy, snappy crystals.') },
          { id: 'c12cc-r4', front: q('Lớp trắng trên sô-cô-la là gì?', 'What is the white film?'), back: q('Thường là bơ ca cao, đôi khi là đường.', 'Usually cocoa butter, sometimes sugar.') },
          { id: 'c12cc-r5', front: q('Chó lỡ ăn sô-cô-la?', 'A dog has eaten chocolate?'), back: q('Gọi thú y ngay, nói cân nặng và loại đã ăn.', 'Ring a vet at once with its weight and the kind eaten.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
