/* Lesson: p10-tornado — Vòi rồng: khí cuộn, bán kính nhỏ thì xoáy nhanh, cách trú (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-tornado/spin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#64748b', BR = '#a16207', YL = '#facc15', SK = '#fed7aa', OR = '#ea580c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ring(x, y, a, b, c, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="none" stroke="' + c + '" stroke-width="' + (k || 4) + '"/>'; }
  function cloud(c) { return '<path d="M60,46 Q54,26 76,26 Q86,12 104,22 Q124,10 134,26 Q154,26 150,46 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function twist(c) { return '<path d="M84,48 H126 Q120,72 108,88 Q104,98 106,106 H96 Q98,90 92,76 Q86,62 84,48 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cloud(DG) + twist(GY) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRise = centred(cloud(GY) + path('M80,106 V62 M72,70 L80,60 L88,70 M104,106 V62 M96,70 L104,60 L112,70 M128,106 V62 M120,70 L128,60 L136,70', RD, 5), 95);
  var figShear = centred(path('M58,30 H148 M134,20 L148,30 L134,40', BL, 6) + path('M58,102 H90 M80,94 L91,102 L80,110', BL, 6) + ring(104, 66, 34, 15, OR, 5), 97);
  var figTilt = centred(ring(80, 88, 11, 16, OR, 4) + path('M66,72 H58 M66,104 H58', OR, 3) + path('M96,84 Q114,80 118,58 M108,66 L119,56 L128,68', RD, 5) + ring(136, 30, 16, 6, OR, 4) + ring(136, 44, 16, 6, OR, 4), 95);

  /* learning part 2 */
  var figThin = centred(ring(76, 44, 20, 8, BL) + ring(76, 64, 20, 8, BL) + ring(76, 84, 20, 8, BL) + path('M102,64 H118 M111,57 L119,64 L111,71', INK, 4) + ring(138, 24, 8, 4, BL) + ring(138, 44, 8, 4, BL) + ring(138, 64, 8, 4, BL) + ring(138, 84, 8, 4, BL) + ring(138, 104, 8, 4, BL), 99);
  var figSkate = centred(ball(76, 34, 9, SK) + path('M76,44 V82 M54,54 H98 M76,82 V106', INK, 5) + path('M106,64 H118 M112,57 L119,64 L112,71', INK, 4) + ball(138, 34, 9, SK) + path('M138,44 V106 M132,54 L144,62 M144,54 L132,62', INK, 5), 100);
  var figFunnel = centred(cloud(GY) + twist('#f1f5f9') + ball(76, 100, 4, BR) + ball(86, 92, 4, BR) + ball(118, 94, 4, BR) + ball(130, 102, 4, BR), 95);

  /* learning part 3 */
  var figSigns = centred(cloud(DG) + ball(72, 66, 6, '#ffffff') + ball(92, 82, 6, '#ffffff') + ball(114, 66, 6, '#ffffff') + ball(136, 84, 6, '#ffffff') + ball(76, 98, 6, '#ffffff') + ball(118, 102, 6, '#ffffff'), 95);
  var figRoom = centred(rect(58, 24, 92, 84, '#ffffff', 2, INK, 5) + path('M58,64 H150', INK, 4) + rect(88, 70, 32, 36, '#bbf7d0', 2, GN, 4) + ball(104, 92, 7, SK), 96);

  /* questions */
  var figC1 = card('<path d="M58,34 H150 Q148,82 112,84 V106 H96 V84 Q60,82 58,34 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M56,96 Q68,86 80,96 Q92,106 104,96', BL, 5) + path('M112,96 H152', BR, 9) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(64, 26, 80, 78, LB, 2, INK, 5) + path('M104,28 V102 M66,65 H142', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M58,30 H138 M126,21 L139,30 L126,39 M58,64 H138 M126,55 L139,64 L126,73 M58,98 H138 M126,89 L139,98 L126,107', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M58,70 L78,50 L98,70 V104 H58 Z M112,70 L132,50 L152,70 V104 H112 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M105,44 V108', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ring(104, 64, 44, 18, BL, 5) + ring(104, 64, 12, 5, BL, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ring(104, 64, 42, 42, GY, 4) + ball(146, 64, 6, BR) + path('M104,64 H136', DG, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(cloud(DG) + twist(GY) + ball(66, 88, 8, SK) + path('M66,98 V110', INK, 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(82, 88, 8, SK) + path('M86,82 L130,38', INK, 3) + rect(126, 24, 20, 14, '#f9a8d4', 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(78, 24, 52, 84, '#1e293b', 8) + rect(85, 34, 38, 60, LB, 2) + '<path d="M106,54 L118,64 L106,74 Z M88,54 H104 V74 H88 Z" fill="' + RD + '"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = figThin;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-tornado',
    version: 1,
    minutes: 45,
    summary: q('Gió trên dưới lệch nhau làm khí cuộn tròn. Khí bốc lên dựng nó đứng dậy, kéo nó hẹp lại, và càng hẹp càng xoáy nhanh. Thấy vòi thì trú ở phòng nhỏ tầng thấp.', 'Differing winds roll the air. Rising air tips it upright and draws it thin, and thinner means faster. If you see a funnel, shelter in a small low room.'),
    terms: [q('vòi rồng', 'tornado'), q('luồng khí lên', 'updraft'), q('bán kính', 'radius'), q('gia tốc hướng tâm', 'centripetal acceleration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Science Lab', verified: '2026-12-27', title: q('Vòi rồng hình thành như thế nào?', 'How does a tornado form? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MfR9MayGYQ8' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vòi rồng hình thành thế nào? (tiếng Anh)', 'How do tornadoes form?'), url: 'https://www.youtube.com/watch?v=lmWh9jV_1ac' }
    ],
    steps: {
      hook: {
        scenario: q('Chiều nóng hầm hập. Mây đen kéo tới trên cánh đồng miền Tây. Nam đứng trong nhà nhìn ra: từ đáy mây thò xuống một cái vòi xám, nhỏ xíu mà cuốn phăng cả tấm tôn chòi vịt.', 'A stifling afternoon. Dark clouds gather over the delta fields. From indoors Nam sees a grey trunk reach down from the cloud, so slim, yet it whips away the tin roof of the duck hut.'),
        prompt: q('Cái vòi nhỏ vậy, sao gió mạnh khủng khiếp?', 'So slim a trunk: why is its wind so fierce?'),
        figure: { svg: figHook, alt: q('Mây đen thò vòi xuống.', 'A dark cloud with a trunk.') },
        options: [
          { text: q('Mây nặng quá nên xì hơi ra', 'The cloud is too heavy and lets off steam') },
          { text: q('Đất hút mây xuống như nam châm', 'The ground pulls the cloud like a magnet') },
          { text: q('Vì nhỏ lại nên mới mạnh lên', 'It is fierce because it became slim') }
        ],
        answer: 2,
        reveal: q('Trong cơn dông có một khối khí rộng xoay chậm. Khí bốc lên kéo khối ấy dài ra, hẹp lại. Vật đang xoay mà thu về gần trục thì quay nhanh hơn, như người trượt băng khép tay. Vì vậy vòi càng hẹp, gió càng dữ.', 'Inside the storm a broad mass of air turns slowly. Rising air stretches it long and thin. A spinning thing drawn towards its axis turns faster, like a skater folding their arms. So the slimmer the trunk, the fiercer the wind.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-tornado/spin-lab',
        tasks: [
          { id: 'p10vr-t1', auto: true, text: q('Mở Nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower. Get 4 cases right on the first guess.') },
          { id: 'p10vr-t2', auto: true, text: q('Mở Trú ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where to shelter. Get 4 cases right on the first guess.') },
          { id: 'p10vr-t3', auto: false, text: q('Đi một vòng quanh nhà, tìm phòng nhỏ nhất, thấp nhất, ít cửa sổ nhất. Chỉ cho cả nhà biết rồi đánh dấu.', 'Walk round your home and find the smallest, lowest room with the fewest windows. Show your family, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khí bắt đầu xoay', 'The air starts to turn'), items: [
              { svg: figRise, alt: q('Khí ấm bốc lên mây.', 'Warm air rising into cloud.'), text: q('**Khí ấm, ẩm** ở sát đất **nhẹ hơn**, bốc lên rất nhanh thành **mây dông**.', '**Warm, damp air** near the ground is **lighter** and shoots up to build a **storm cloud**.') },
              { svg: figShear, alt: q('Gió cao mạnh, gió thấp yếu.', 'Strong high wind, weak low wind.'), text: q('Gió trên cao **mạnh hơn** gió dưới thấp. Lớp khí ở giữa bị **cuộn tròn**, nằm ngang như cây lăn sơn.', 'Wind up high is **stronger** than wind below. The air between **rolls over**, lying flat like a paint roller.') },
              { svg: figTilt, alt: q('Cuộn khí dựng đứng dậy.', 'The roll tips upright.'), text: q('**Luồng khí lên** nâng cuộn khí **đứng dậy**. Giờ cả cột khí trong mây **xoay quanh trục đứng**.', 'The **updraft** tips the roll **upright**. Now a whole column in the cloud **turns about a vertical axis**.') }
          ] },
          { type: 'check', question: mc('p10vr-c1', 'predict',
            q('Xả bồn nước đang xoáy. Hai mẩu giấy trôi vòng quanh lỗ thoát: một mẩu ở sát lỗ, một mẩu ở xa. Mẩu nào chạy nhanh hơn?', 'A swirling basin drains. Two bits of paper circle the plughole, one close in and one far out. Which travels faster?'),
            [
              [q('Cái vòng ngoài', 'The outer one'), q('Con thử nhìn nước ở mép bồn coi: nó chạy hay gần như đứng?', 'Watch the water at the rim: racing, or almost still?')],
              [q('Cái vòng trong', 'The inner one'), q('Nước càng dồn vào giữa càng xoáy lẹ.', 'Water speeds up as it crowds inwards.'), true],
              [q('Hai mẩu bằng nhau', 'Both the same'), q('Nước ở mép và ở giữa có chạy như nhau không?', 'Does rim water move like water in the middle?')],
              [q('Mẩu nào có chữ đẹp hơn, vì nước thích đọc sách nên sẽ mời nó chạy trước', 'The one with nicer handwriting, since water loves reading and lets it go first'), q('Nước có đọc chữ không?', 'Can water read?')]
            ],
            q('Vòi rồng cũng vậy, chỉ khác là khí bị hút lên chứ không chảy xuống.', 'A tornado is alike, except that air is drawn up instead of draining down.'),
            { svg: figC1, alt: q('Bồn nước có lỗ thoát.', 'A basin with a plughole.') }) },
          { type: 'chain', title: q('Hẹp lại thì dữ hơn', 'Thinner means fiercer'), items: [
              { svg: figThin, alt: q('Cột khí rộng thành cột hẹp.', 'A wide column becomes thin.'), text: q('Khí bốc lên **kéo cột dài ra**, nên nó **hẹp lại**, khí dồn về gần trục.', 'Rising air **stretches the column**, so it **narrows** and air crowds towards the axis.') },
              { svg: figSkate, alt: q('Người trượt băng khép tay.', 'A skater folds their arms.'), text: q('Đang xoay mà **bán kính nhỏ đi** thì **tốc độ tăng**. Người trượt băng khép tay cũng vậy.', 'While spinning, a **smaller radius** means **more speed**. A skater folding their arms does the same.') },
              { svg: figFunnel, alt: q('Cái vòi hiện ra.', 'The funnel appears.'), text: q('Giữa vòi **áp suất thấp**, khí nở và lạnh đi, hơi nước **đọng thành giọt**: ta thấy cái vòi.', '**Pressure is low** in the middle; air expands and cools, and vapour **forms droplets**: the visible funnel.') }
          ] },
          { type: 'check', question: mc('p10vr-c2', 'explain',
            q('Cái vòi trên biển trắng xám. Nó vào tới bờ, băng qua ruộng khô thì hoá nâu. Vì sao?', 'Over the sea the funnel is pale grey. It comes ashore, crosses a dry field and turns brown. Why?'),
            [
              [q('Nắng làm nó bị cháy', 'The sun scorched it'), q('Khí có bị rám nắng không?', 'Can air get sunburnt?')],
              [q('Nó đã già đi', 'It has grown old'), q('Màu thay đổi đúng lúc nó đi qua cái gì?', 'What was it crossing when it changed?')],
              [q('Gió cuốn đất bụi bay lên', 'Wind whipped up soil and dust'), q('Trên biển thì nó chỉ cuốn được bụi nước.', 'At sea there is just spray to lift.'), true],
              [q('Nó ghé tiệm mua áo khoác màu nâu để đi ruộng cho hợp thời trang', 'It stopped to buy a brown coat, the fashion for walking across fields'), q('Tiệm nào bán áo cho gió?', 'Which shop dresses the wind?')]
            ],
            q('Khí thì trong suốt. Thứ mình thấy là giọt nước nhỏ và bụi.', 'Air itself is clear. What we see is tiny water drops and dust.'),
            { svg: figC2, alt: q('Biển và ruộng khô.', 'Sea and dry field.') }) },
          { type: 'chain', title: q('Giữ an toàn', 'Staying safe'), items: [
              { svg: figSigns, alt: q('Mây đen và mưa đá.', 'Dark cloud and hail.'), text: q('Dấu hiệu: **mây đen thấp, xoay tròn**, **mưa đá**, **tiếng gầm** như xe lửa.', 'Signs: **low, dark, turning cloud**, **hail**, a **roar** like a train.') },
              { svg: figRoom, alt: q('Phòng nhỏ tầng dưới.', 'A small room downstairs.'), text: q('Vào **phòng nhỏ, tầng thấp nhất**, **xa cửa kính**, che đầu. Bỏ chòi lá, nhà tôn yếu.', 'Go to a **small room on the lowest floor**, **away from glass**, head covered. Leave flimsy huts.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi khí không ma sát và chỉ kể một kiểu vòi rồng. Các nhà khoa học vẫn còn tranh luận cách nó chạm đất.', 'We ignore friction and describe one kind of tornado. Scientists still debate how the spin reaches the ground.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật đang xoay thu về gần trục hay ra xa trục?', 'Ask: is the spinning thing drawing in or spreading out?') },
        keyPoints: [
          { svg: figShear, alt: q('Gió trên dưới lệch nhau làm khí cuộn.', 'Unequal winds roll the air.'), text: q('Khí lên dựng nó đứng.', 'Rising air tips it up.') },
          { svg: figThin, alt: q('Càng hẹp, càng xoáy nhanh.', 'Thinner means faster.'), text: q('Giống khép tay khi xoay.', 'Like folding arms in a spin.') },
          { svg: figRoom, alt: q('Trú phòng nhỏ, tầng thấp, xa kính.', 'Shelter small, low, away from glass.'), text: q('Đừng ra nhìn.', 'Do not go out to look.') }
        ],
        links: [
          { lesson: 'p10-circular', note: q('Con đã biết chuyển động tròn cần gia tốc hướng tâm. Khí trong vòi rồng cũng chạy vòng như vậy.', 'You know circular motion needs centripetal acceleration. Air in a tornado circles the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('p10vr-p1', 'find-error',
            q('Bạn nói: “Lốc tới thì chạy đi mở hết cửa sổ, cho áp suất cân bằng, nhà khỏi nổ.” Nhầm ở đâu?', 'A friend says, “When a tornado comes, open all the windows to even out the pressure, or the house bursts.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mở cửa rồi thì gió đi đâu?', 'With windows open, where does the wind go?')],
              [q('Phải mở cả cửa cái', 'The front door should be open too'), q('Càng nhiều lối vào thì gió trong nhà ra sao?', 'More ways in: what happens to wind indoors?')],
              [q('Phải nói là mở cửa để mời vòi rồng vô uống trà, nó vui thì sẽ bỏ qua', 'It should say open up and invite it to tea, since a happy tornado moves on'), q('Gió uống trà bằng gì?', 'What does wind drink with?')],
              [q('Gió ùa vào càng dễ hất mái, mà con thì đứng sát kính', 'Wind rushing in lifts the roof more easily, and you stand by glass'), q('Để dành mấy giây đó mà đi trú.', 'Use those seconds to take shelter.'), true]
            ],
            q('Nhà hư chủ yếu vì gió mạnh và đồ vật bay trúng, không phải vì nổ.', 'Houses are wrecked mostly by strong wind and flying things, not by bursting.'),
            { svg: figP1, alt: q('Cửa sổ.', 'A window.') }),
          mc('p10vr-p2', 'what-if',
            q('Giả sử gió ở mọi độ cao đều thổi cùng hướng, cùng tốc độ. Cơn dông khi ấy sẽ sao?', 'Suppose wind at every height blew the same way at the same speed. What would thunderstorms be like?'),
            [
              [q('Vòi rồng ngày nào cũng có', 'Tornadoes every day'), q('Khí lấy đâu ra chuyển động cuộn?', 'What would set the air rolling?')],
              [q('Không còn mưa nữa', 'No more rain'), q('Mưa cần khí ẩm bốc lên. Cái đó còn không?', 'Rain needs rising damp air. Is that gone?')],
              [q('Vẫn mưa dông, nhưng khó thành vòi rồng lớn', 'Still stormy, but big tornadoes are unlikely'), q('Thiếu lớp khí cuộn ban đầu.', 'The first roll of air is missing.'), true],
              [q('Mây sẽ xếp hàng ngay ngắn, chào cờ đầu tuần rồi mới được mưa theo thứ tự', 'Clouds would line up neatly, salute the flag and rain in turn'), q('Mây có đi học không?', 'Do clouds go to school?')]
            ],
            q('Vì vậy người dự báo đo gió ở nhiều độ cao, không chỉ ở mặt đất.', 'That is why forecasters measure wind at many heights, not just at the ground.'),
            { svg: figP2, alt: q('Gió đều ở ba độ cao.', 'Even wind at three heights.') }),
          mc('p10vr-p3', 'explain',
            q('Vòi rồng chạy dọc con đường. Nhà bên phải đường tốc mái nặng, nhà bên trái nhẹ hơn. Hai nhà xây như nhau. Vì sao?', 'A tornado runs along a road. The house on the right loses its roof; the one on the left suffers less. Both are built alike. Why?'),
            [
              [q('Vòi rồng thuận tay phải', 'It is right-handed'), q('Gió có tay không?', 'Has wind got hands?')],
              [q('Bên phải, chiều xoáy cộng thêm tốc độ di chuyển', 'On the right, the spin adds to its forward speed'), q('Bên kia hai tốc độ ngược nhau nên trừ bớt.', 'On the other side the two speeds oppose each other.'), true],
              [q('Bên phải không khí nặng hơn', 'Air on the right is heavier'), q('Hai bên đường không khí có khác nhau không?', 'Does air differ across a road?')],
              [q('Nhà bên trái đóng cửa kịp', 'The left house shut its door in time'), q('Đề nói hai nhà như nhau rồi.', 'The question says they are alike.')]
            ],
            q('Ở Bắc bán cầu, vòi rồng thường xoáy ngược chiều kim đồng hồ nên bên phải hướng đi mạnh hơn.', 'In the northern hemisphere most spin anticlockwise, so the right of their path is stronger.'),
            { svg: figP3, alt: q('Hai ngôi nhà hai bên đường.', 'Two houses beside a road.') }),
          {
            id: 'p10vr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vòng khí bán kính 800 m xoay với tốc độ 5 m/s. Nó co lại còn 100 m. Coi bán kính nhân tốc độ luôn giữ nguyên. Tốc độ mới là bao nhiêu m/s?', 'A ring of air 800 m in radius turns at 5 m/s. It shrinks to 100 m. Take radius times speed as constant. What is the new speed in m/s?'),
            figure: { svg: figP4, alt: q('Hai vòng khí lớn và nhỏ.', 'A large and a small ring of air.') },
            answer: 40, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 8, feedback: q('Đó là số lần co lại. Còn tốc độ ban đầu thì sao?', 'That is how many times it shrank. What about the first speed?') },
              { value: 4000, feedback: q('Con đã nhân xong. Còn phải chia cho gì?', 'You have multiplied. What must you still divide by?') }
            ],
            wrongFeedback: q('Bán kính nhỏ đi mấy lần thì tốc độ lớn lên bấy nhiêu lần.', 'However many times the radius shrinks, the speed grows by as many.'),
            hint: q('Tính tích ban đầu, rồi chia cho bán kính mới.', 'Work out the first product, then divide by the new radius.'),
            explain: q('Nhanh hơn 140 km/h, đủ tốc mái tôn. Thật ra ma sát với đất làm chậm bớt.', 'Over 140 km/h, enough to rip off a tin roof. In reality friction with the ground slows it a little.')
          },
          {
            id: 'p10vr-p5', type: 'order', kind: 'predict',
            prompt: q('Một vòi rồng ra đời: xếp thứ tự.', 'A tornado is born: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gió trên cao và dưới thấp lệch nhau, khí cuộn nằm ngang', 'High and low winds differ, and air rolls on its side') },
              { text: q('Luồng khí bốc lên dựng cuộn khí đứng dậy', 'Rising air tips the roll upright') },
              { text: q('Cột khí hẹp dần, xoáy nhanh dần', 'The column narrows and speeds up') },
              { text: q('Vòi chạm đất, bụi bay mù mịt', 'The funnel touches down and dust flies') }
            ],
            wrongFeedback: q('Lúc đầu cuộn khí nằm hay đứng?', 'Is the roll lying or standing at first?'),
            hint: q('Nằm, đứng, hẹp, chạm đất.', 'Lie, stand, narrow, touch.'),
            explain: q('Phần lớn cơn dông dừng ở bước đầu, không thành vòi rồng.', 'Most storms stop at the first steps and never make a tornado.')
          },
          mc('p10vr-p6', 'compute',
            q('Miếng tôn bay vòng tròn bán kính 45 m với tốc độ 30 m/s. Gia tốc hướng tâm của nó là bao nhiêu?', 'A tin sheet flies in a circle of radius 45 m at 30 m/s. What is its centripetal acceleration?'),
            [
              [q('20 m/s²', '20 m/s²'), q('Bình phương tốc độ rồi chia cho bán kính.', 'Square the speed, then divide by the radius.'), true],
              [q('0,7 m/s²', '0.7 m/s²'), q('Con quên bình phương cái gì?', 'What did you forget to square?')],
              [q('1 350 m/s²', '1 350 m/s²'), q('Bán kính nằm ở tử hay ở mẫu?', 'Is the radius on top or below?')],
              [q('67,5 m/s²', '67.5 m/s²'), q('Con bình phương nhầm số nào rồi?', 'Which number did you square by mistake?')]
            ],
            q('Gấp đôi gia tốc rơi tự do. Tay người không giữ nổi vật như vậy, nên phải tránh xa.', 'That is twice free fall. No hand could hold such a thing, so keep well away.'),
            { svg: figP6, alt: q('Miếng tôn bay vòng tròn.', 'A sheet flying in a circle.') })
        ]
      },
      apply: {
        intro: q('Cái vòi ngoài sân trường, cục tẩy buộc dây, và lời rủ quay clip.', 'A funnel by the school, an eraser on a string, and an invitation to film.'),
        questions: [
          mc('p10vr-a1', 'real-world',
            q('Đang đá banh ngoài sân trường, con thấy mây đen xoay tròn, thò một cái vòi xuống, tiếng gầm như xe lửa. Con làm gì?', 'Playing football at school, you see a dark cloud turning, a funnel hanging down, and hear a roar like a train. What do you do?'),
            [
              [q('Rủ bạn vào nhà chắc, xuống tầng trệt, xa cửa kính', 'Get friends into a sturdy building, ground floor, away from glass'), q('Phòng nhỏ giữa nhà là tốt nhất. Nhớ che đầu.', 'A small room in the middle is best. Cover your head.'), true],
              [q('Đứng dưới gốc cây lớn', 'Stand under a big tree'), q('Cây gặp gió đó thì sao? Còn sét nữa?', 'What happens to a tree in that wind? And lightning?')],
              [q('Leo lên lầu cao nhìn cho rõ', 'Go upstairs for a better view'), q('Tầng nào dễ bị tốc mái nhất?', 'Which floor loses its roof first?')],
              [q('Giơ trái banh lên thách nó vô bắt gôn, thua thì phải đi chỗ khác chơi', 'Hold up the ball and dare it to keep goal, loser goes and plays elsewhere'), q('Ai sẽ thổi còi trận này?', 'Who would referee that match?')]
            ],
            q('Không kịp vào nhà thì nằm sát chỗ trũng, che đầu, tránh xa cây và xe. Coi chừng nước dâng.', 'No time to get inside? Lie flat in a low spot, cover your head, away from trees and cars. Watch for rising water.'),
            { svg: figA1, alt: q('Vòi rồng gần một người.', 'A funnel near a person.') }),
          mc('p10vr-a2', 'connect',
            q('Lan buộc cục tẩy vào sợi dây, quay nhẹ rồi thu dây ngắn lại. Cục tẩy chạy vòng lẹ hẳn lên. Giống điều gì trong bài?', 'Lan whirls an eraser on a string, gently, then shortens the string. The eraser whizzes round. What in the lesson is this like?'),
            [
              [q('Khí ấm bốc lên cao', 'Warm air rising'), q('Cục tẩy có bay lên vì nóng không?', 'Did the eraser rise from heat?')],
              [q('Bụi làm vòi hoá nâu', 'Dust browning the funnel'), q('Màu cục tẩy có đổi không?', 'Did the eraser change colour?')],
              [q('Trú trong phòng nhỏ', 'Sheltering in a small room'), q('Ở đây có ai đi trú không?', 'Is anyone sheltering here?')],
              [q('Kéo vào gần tâm thì chạy nhanh lên', 'Drawn closer in, it goes faster'), q('Bán kính giảm thì tốc độ tăng.', 'As the radius drops, the speed climbs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay Lan kéo dây, còn khí thì bị khí xung quanh ép vào.', 'The picture breaks at one point: Lan pulls a string, while air is pushed in by the air around it.'),
            { svg: figA2, alt: q('Cục tẩy buộc dây.', 'An eraser on a string.') }),
          {
            id: 'p10vr-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thấy vòi rồng xa xa, rủ con đạp xe lại gần quay clip câu view. Con nói gì?', 'A friend spots a distant tornado and wants to cycle closer to film it for views. What do you say?'),
            figure: { svg: figA3, alt: q('Điện thoại đang quay phim.', 'A phone filming.') },
            points: [
              q('Không đi: nó đổi hướng bất ngờ, đồ vật bay theo gió.', 'No: it can turn suddenly, and things fly in the wind.'),
              q('Đi trú ngay, rủ bạn vào nhà chắc chắn.', 'Shelter at once and bring the friend inside a sturdy house.'),
              q('Báo người lớn, theo dõi tin dông lốc.', 'Tell adults and follow storm warnings.')
            ],
            model: q('Con nói: “Đừng, nguy hiểm lắm, vô nhà mình lẹ lên.” Nó đổi hướng không báo trước, chạy nhanh hơn xe đạp, tôn với cành cây bay như dao. Mình vào phòng nhỏ tầng trệt, gọi ba mẹ. Muốn coi vòi rồng thì tối nay coi phim của nhà khí tượng.', 'I say, “Do not, it is far too dangerous. Quick, into my house.” It turns without warning, outruns a bicycle, and tin and branches fly like knives. We go to a small downstairs room and call our parents. Tonight we can watch films made by weather scientists.'),
            explain: q('Không clip nào đáng giá bằng một người bạn.', 'No clip is worth as much as a friend.')
          }
        ],
        mission: q('Lấy chai nhựa trong, đổ nước gần đầy, thêm giọt nước rửa chén, vặn kín. Dốc ngược chai, xoay cổ tay vài vòng rồi giữ yên. Đoán trước giữa chai có gì. Chỗ nào xoáy nhanh nhất?', 'Nearly fill a clear plastic bottle with water, add a drop of dish soap and close it tight. Turn it over, swirl it with your wrist, then hold still. Guess first what appears in the middle. Where is the swirl fastest?')
      },
      review: {
        cards: [
          { id: 'p10vr-r1', front: q('Khí cuộn tròn nhờ đâu?', 'What makes the air roll?'), back: q('Gió trên cao và dưới thấp lệch nhau.', 'High and low winds that differ.') },
          { id: 'p10vr-r2', front: q('Cái gì dựng cuộn khí lên?', 'What tips the roll upright?'), back: q('Luồng khí ấm bốc lên.', 'The rising warm air.') },
          { id: 'p10vr-r3', front: q('Vì sao vòi hẹp thì gió mạnh?', 'Why does a thin funnel blow harder?'), back: q('Bán kính giảm thì tốc độ tăng.', 'A smaller radius means more speed.') },
          { id: 'p10vr-r4', front: q('Vì sao thấy được cái vòi?', 'Why can we see the funnel?'), back: q('Nhờ giọt nước nhỏ và bụi.', 'Because of droplets and dust.') },
          { id: 'p10vr-r5', front: q('Trú ở đâu?', 'Where to shelter?'), back: q('Phòng nhỏ, tầng thấp, xa cửa kính.', 'A small low room away from glass.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
