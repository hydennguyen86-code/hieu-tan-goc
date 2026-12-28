/* Lesson: c11-secretink — Mực tàng hình: citric acid, cellulose, chất chỉ thị, phát quang (Hoá học 11, carboxylic acid, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-secretink/letter-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#92400e', YL = '#fde047', PU = '#a855f7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function lemon(x, y, r) { return ball(x, y, r, YL) + path('M' + (x - r + 5) + ',' + y + ' H' + (x + r - 5) + ' M' + x + ',' + (y - r + 5) + ' V' + (y + r - 5), '#fff', 3); }
  function heat(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 8) + ' ' + x + ',' + (y - 14) + ' M' + (x + 20) + ',' + y + ' Q' + (x + 14) + ',' + (y - 8) + ' ' + (x + 20) + ',' + (y - 14) + ' M' + (x + 40) + ',' + y + ' Q' + (x + 34) + ',' + (y - 8) + ' ' + (x + 40) + ',' + (y - 14), RD, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(62, 24, 84, 54, '#fffbeb') + heat(84, 104) + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figDry = centred(rect(58, 58, 92, 40, '#fffbeb') + ball(82, 78, 5, '#fff') + ball(104, 78, 5, '#fff') + ball(126, 78, 5, '#fff') + path('M82,48 V26 M76,33 L82,25 L88,33 M126,48 V26 M120,33 L126,25 L132,33', '#38bdf8', 4), 96);
  var figWeak = centred(path('M56,40 H152 M56,62 H90 M100,62 H112 M122,62 H152 M56,84 H84 M94,84 H124 M134,84 H152', BR, 6), 96);
  var figBrown = centred(rect(58, 22, 92, 58, '#fffbeb') + path('M72,42 H136 M72,60 H116', BR, 8) + heat(84, 106), 96);

  /* learning part 2 */
  var figTurmeric = centred(rect(58, 28, 92, 70, YL) + path('M74,52 H134 M74,74 H116', '#b91c1c', 8), 96);
  var figSwing = centred(ball(74, 64, 15, '#f472b6') + ball(134, 64, 15, '#22c55e') + path('M84,38 Q104,24 124,38 M116,30 L125,39 L113,42', INK, 3) + path('M124,90 Q104,104 84,90 M92,98 L83,89 L95,86', INK, 3), 96);
  var figUV = centred(rect(76, 18, 56, 14, PU, 6) + path('M88,38 V52 M104,38 V52 M120,38 V52', PU, 4) + rect(58, 60, 92, 42, '#312e81') + path('M74,74 H134 M74,88 H112', '#67e8f9', 5), 96);

  /* learning part 3 */
  var figNote = centred(rect(58, 38, 92, 50, '#312e81') + path('M70,54 L80,48 M96,74 L108,70 M126,52 L136,60 M74,78 L84,74 M120,80 L132,78', '#67e8f9', 4), 96);
  var figCode = centred(rect(76, 56, 56, 42, YL, 6) + path('M86,56 V42 Q86,24 104,24 Q122,24 122,42 V56', INK, 6) + ball(104, 74, 5, INK), 96);

  /* questions */
  var figC1 = card(rect(62, 22, 84, 50, '#fffbeb') + heat(84, 100) + path('M84,42 H124', '#fde68a', 6) + sep(166) + ques(283, 84), 126);
  var figC2 = card(rect(58, 28, 92, 70, '#6d28d9') + path('M74,52 H134 M74,74 H116', '#fff', 8) + sep(168) + ques(284, 84), 126);
  var figP1 = card(rect(58, 28, 92, 66, '#fffbeb') + path('M74,50 H134 M74,72 H116', BR, 8) + sep(168) + ques(284, 84), 126);
  var figP2 = card(path('M104,24 Q76,64 90,84 Q104,100 118,84 Q132,64 104,24', BL, 5) + sep(158) + ques(279, 84), 126);
  var figP3 = card(rect(60, 40, 32, 58, '#fff', 3) + path('M60,56 H92', GY, 3) + ball(126, 76, 18, '#fda4af') + path('M126,58 V44 M120,74 Q126,64 132,74 M116,82 Q126,56 136,82', BR, 2.5) + sep(166) + ques(283, 84), 126);
  var figP4 = card(lemon(82, 64, 22) + path('M124,40 V92 Q124,98 130,98 H142 Q148,98 148,92 V40 M124,68 H148', INK, 3) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 66, 34, 30, '#fff', 2) + rect(98, 66, 34, 30, '#fff', 2) + rect(80, 34, 34, 30, '#fff', 2) + sep(158) + ques(279, 84), 126);
  var figA1 = card(rect(60, 24, 56, 38, '#fffbeb') + rect(82, 82, 12, 24, '#fff') + '<path d="M88,66 Q80,74 88,80 Q96,74 88,66 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>' + path('M128,18 V104 M140,18 V104 M152,18 V104', '#f472b6', 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(58, 40, 92, 16, '#d6a76a', 8) + rect(58, 70, 92, 16, '#a8a29e', 8) + ball(80, 78, 3, INK) + ball(104, 76, 3, INK) + ball(128, 80, 3, INK) + sep(168) + ques(284, 84), 126);
  var figA3 = card(rect(58, 34, 60, 62, '#fff') + rect(130, 50, 20, 46, YL, 4) + path('M136,50 V38 H148 M136,44 H124', INK, 3) + sep(168) + ques(284, 84), 126);
  var figSummary = centred(rect(58, 22, 92, 58, '#fffbeb') + path('M72,42 H136 M72,60 H116', BR, 8) + heat(84, 106), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-secretink',
    version: 1,
    minutes: 45,
    summary: q('Nước chanh khô để lại citric acid và đường. Chỗ đó yếu hơn nên hơ nóng thì ngả nâu trước giấy. Có loại mực khác hiện nhờ đổi pH hay đèn cực tím.', 'Dried lemon juice leaves citric acid and sugar. That spot is weaker, so heat browns it first. Other inks show by pH or ultraviolet light.'),
    terms: [q('mực tàng hình', 'invisible ink'), q('citric acid', 'citric acid'), q('cellulose', 'cellulose'), q('chất chỉ thị', 'indicator')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hoá cùng cô Oanh', verified: '2026-12-27', title: q('Vì sao nước chanh viết được mật thư tàng hình?', 'Why can lemon juice write a secret letter? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=17dWWooFzNQ' },
      { kind: 'video', lang: 'en', source: 'BeardedScienceGuy', verified: '2026-12-27', title: q('Mực tàng hình từ nước chanh (tiếng Anh)', 'Lemon Juice Invisible Ink (Chemistry)'), url: 'https://www.youtube.com/watch?v=poCnU_crpjQ' }
    ],
    steps: {
      hook: {
        scenario: q('Con chấm tăm bông vào nước chanh, viết lên giấy trắng rồi để khô. Chữ biến mất. Mẹ đặt bàn ủi ấm lên, chữ nâu hiện ra rõ ràng.', 'You dip a cotton bud in lemon juice, write on white paper and let it dry. The words vanish. Mum presses a warm iron on it, and clear brown words appear.'),
        prompt: q('Vì sao chỉ nét chữ ngả nâu?', 'Why do just the words go brown?'),
        figure: { svg: figHook, alt: q('Tờ giấy trắng trên chỗ nóng.', 'White paper over heat.') },
        options: [
          { text: q('Nước chanh có sẵn mực nâu ẩn bên trong', 'Lemon juice hides brown ink inside') },
          { text: q('Bàn ủi nhuộm màu lên giấy', 'The iron dyes the paper') },
          { text: q('Chỗ có nước chanh sém trước chỗ khác', 'Where the juice was, it scorches first') }
        ],
        answer: 2,
        reveal: q('Nước bay đi, nhưng citric acid và đường ở lại trong giấy, không màu. Axit làm sợi giấy ở đó yếu đi. Khi nóng lên, đường và sợi giấy yếu mất nước, tạo ra chất màu nâu. Phần giấy còn lại bền hơn, cần nóng hơn hay lâu hơn. Vì vậy nét chữ hiện ra trước.', 'The water leaves, but citric acid and sugar stay in the paper, with no colour. The acid weakens the fibres there. When heated, the sugar and weak fibres lose water and form brown substances. The rest of the paper is tougher and needs more heat or time. So the words show first.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-secretink/letter-lab',
        tasks: [
          { id: 'c11iv-t1', auto: true, text: q('Mở Làm sao cho chữ hiện. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How to make it show. Get 4 cases right on the first guess.') },
          { id: 'c11iv-t2', auto: true, text: q('Mở Có quay lại được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Can it go back. Get 4 cases right on the first guess.') },
          { id: 'c11iv-t3', auto: false, text: q('Nhờ người lớn soi một tờ tiền trước đèn hay dưới đèn cực tím ở tiệm. Tìm một chỗ ẩn, kể rồi đánh dấu.', 'Ask an adult to hold a banknote to a lamp, or under a shop’s ultraviolet light. Find one hidden thing, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chanh, giấy và hơi nóng', 'Lemon, paper and heat'), items: [
              { svg: figDry, alt: q('Nước bay lên, chất tan ở lại trên giấy.', 'Water rises, dissolved stuff stays on the paper.'), text: q('Nước **bay đi**. **Citric acid** và **đường** ở lại, **không màu**, nên chữ như biến mất.', 'Water **leaves**. **Citric acid** and **sugar** stay, with **no colour**, so the words seem gone.') },
              { svg: figWeak, alt: q('Sợi giấy lành và sợi giấy bị đứt.', 'Whole fibres and broken ones.'), text: q('Giấy là những sợi **cellulose** dài. **Axit** cắt chúng ngắn lại, nên chỗ đó **yếu hơn**.', 'Paper is long **cellulose** fibres. **Acid** cuts them shorter, so that spot is **weaker**.') },
              { svg: figBrown, alt: q('Chữ nâu hiện khi hơ nóng.', 'Brown words showing with heat.'), text: q('Gặp nóng, đường và sợi yếu **mất nước**, thành chất **màu nâu** giàu carbon.', 'With heat, sugar and weak fibres **lose water** and form **brown** stuff rich in carbon.') }
          ] },
          { type: 'check', question: mc('c11iv-c1', 'predict',
            q('Chữ nước chanh vừa hiện nâu nhạt. Con cứ để tờ giấy trên chỗ nóng thêm thật lâu. Chuyện gì xảy ra với chữ?', 'The lemon words have just turned light brown. You leave the paper on the heat for much longer. What happens to the words?'),
            [
              [q('Chữ đậm mãi, giấy vẫn trắng tinh', 'The words keep darkening, the paper stays white'), q('Giấy nóng lâu thì có giữ màu trắng không?', 'Does paper stay white after long heating?')],
              [q('Cả tờ giấy cũng ngả nâu, khó đọc dần', 'The whole sheet browns too, and it gets hard to read'), q('Phần giấy lành chỉ chậm hơn thôi.', 'Healthy paper is just slower.'), true],
              [q('Chữ bay mất', 'The words evaporate'), q('Chất màu nâu có bay hơi được không?', 'Can the brown stuff evaporate?')],
              [q('Chữ bắt đầu tự viết thêm vài dòng nữa để kể nốt câu chuyện còn dang dở mà con chưa kịp viết ra', 'The words start adding a few more lines by themselves to finish the tale you had no time to write'), q('Tờ giấy có biết kể chuyện không?', 'Can paper tell stories?')]
            ],
            q('Vì vậy phải canh: vừa đủ nóng, vừa đủ lâu. Nóng nữa thì giấy bắt lửa.', 'So you must watch it: just hot enough, just long enough. Hotter still, and paper catches fire.'),
            { svg: figC1, alt: q('Tờ giấy trên chỗ nóng.', 'A sheet over heat.') }) },
          { type: 'chain', title: q('Hiện chữ không cần nóng', 'Showing words without heat'), items: [
              { svg: figTurmeric, alt: q('Giấy vàng nghệ, chữ đỏ nâu.', 'Turmeric-yellow paper with red-brown words.'), text: q('Viết bằng **baking soda**, xịt **nước nghệ**: chỗ có **kiềm** hoá **đỏ nâu**.', 'Write in **baking soda**, spray **turmeric water**: where there is **alkali** it turns **red-brown**.') },
              { svg: figSwing, alt: q('Màu hồng và màu xanh đổi qua lại.', 'Pink and green switching both ways.'), text: q('Đó là **chất chỉ thị**. Thêm axit hay kiềm, màu **đổi qua đổi lại** được.', 'That is an **indicator**. Add acid or alkali and the colour **swings back and forth**.') },
              { svg: figUV, alt: q('Đèn cực tím làm chữ sáng xanh.', 'An ultraviolet lamp making words glow.'), text: q('Mực khác nhận tia **cực tím** rồi **phát ánh sáng** mắt thấy được. Tắt đèn là hết.', 'Other inks take in **ultraviolet** and **give out light** we can see. Lamp off, and it stops.') }
          ] },
          { type: 'check', question: mc('c11iv-c2', 'explain',
            q('Giấy viết thường có chút tinh bột. Quét iodine loãng lên, cả tờ tím sẫm, riêng nét nước chanh vẫn trắng. Vì sao?', 'Writing paper often holds a little starch. Brush on weak iodine: the sheet goes dark purple, but lemon strokes stay white. Why?'),
            [
              [q('Nước chanh làm giấy trơn', 'Lemon makes the paper slippery'), q('Trơn thì iodine có bớt màu không?', 'Would slippery paper take away the colour?')],
              [q('Chanh có màu trắng', 'Lemon juice is white'), q('Giọt nước chanh có che được mực tím không?', 'Could a drop of juice cover purple?')],
              [q('Vitamin C đổi iodine thành ion iodide không màu', 'Vitamin C turns iodine into colourless iodide ions'), q('Hết iodine thì tinh bột không có gì để lên màu.', 'No iodine left, so the starch stays plain.'), true],
              [q('Iodine rất sợ chua, vừa nếm thử một chút đã nhăn mặt rồi chạy vòng qua chỗ khác cho đỡ ê răng', 'Iodine is so scared of sour things that one taste makes it pull a face and run round the strokes'), q('Iodine có răng để ê không?', 'Does iodine have teeth?')]
            ],
            q('Người ta cũng đo lượng vitamin C trong trái cây bằng chính phản ứng này.', 'People also measure the vitamin C in fruit with this very reaction.'),
            { svg: figC2, alt: q('Giấy tím, chữ trắng.', 'Purple paper, white words.') }) },
          { type: 'chain', title: q('Giấu và kiểm tra', 'Hiding and checking'), items: [
              { svg: figNote, alt: q('Tờ giấy tối có những sợi sáng.', 'A dark note with glowing threads.'), text: q('**Tiền** và **hộ chiếu** có hình, sợi chỉ hiện dưới đèn **cực tím**, để khó **làm giả**.', '**Banknotes** and **passports** hold marks that show just under **ultraviolet**, so they are hard to **fake**.') },
              { svg: figCode, alt: q('Ổ khoá.', 'A padlock.'), text: q('Mực ẩn chỉ **giấu** chữ. Ai biết cách là đọc được. Muốn kín hơn thì viết bằng **mật mã**.', 'Hidden ink just **hides** words. Anyone who knows how can read them. For more secrecy, use a **code**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gộp nhiều phản ứng khi giấy nóng. Phần nào do đường, phần nào do sợi giấy, các nguồn giải thích chưa giống nhau.', 'We lump together many reactions in hot paper. Sources differ on how much comes from the sugar and how much from the fibres.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất gì còn lại trên giấy? Nó hiện nhờ nóng, độ chua hay ánh sáng?', 'Ask: what stays on the paper? Does it show by heat, pH or light?') },
        keyPoints: [
          { svg: figWeak, alt: q('Chỗ yếu.', 'The weak spot.'), text: q('Axit và đường nằm lại trong giấy.', 'Acid and sugar stay in the paper.') },
          { svg: figBrown, alt: q('Nâu trước.', 'Brown first.'), text: q('Nóng lên, mất nước, thành chất mới.', 'Heated, it loses water: a new substance.') },
          { svg: figSwing, alt: q('Đổi màu theo pH.', 'Colour by pH.'), text: q('Chất chỉ thị đổi qua đổi lại được.', 'Indicators can switch both ways.') }
        ],
        links: [
          { lesson: 'c11-carboxylic', note: q('Citric acid là một carboxylic acid. Nhóm –COOH nhả H⁺, và chính H⁺ giúp cắt sợi giấy.', 'Citric acid is a carboxylic acid. Its –COOH groups give off H⁺, which helps to cut paper fibres.') },
          { lesson: 'c11-ph', note: q('Con đã biết chất chỉ thị đổi màu theo pH. Ở đây con dùng nó để viết thư.', 'You know indicators change colour with pH. Here you use one to write a letter.') }
        ]
      },
      practice: {
        questions: [
          mc('c11iv-p1', 'find-error',
            q('Bạn nói: “Cứ để tờ giấy nguội đi là chữ nước chanh lại tàng hình như cũ.” Nhầm ở đâu?', 'A friend says, “Just let the paper cool and the lemon words turn invisible again.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bánh mì cháy để nguội có trắng lại không?', 'Does burnt toast go white when it cools?')],
              [q('Phải nói là bỏ vào tủ lạnh', 'It should say put it in the fridge'), q('Lạnh hơn thì chất nâu có đổi ngược không?', 'Does more cold undo the brown?')],
              [q('Phải nói là đọc to lên ba lần thì chữ mới chịu biến, vì nó chỉ cần biết là đã có người đọc rồi', 'It should say read it aloud three times and it will vanish, as all it wants is to know that somebody has read it'), q('Chữ có nghe được không?', 'Can words hear?')],
              [q('Màu nâu ở lại, vì chỗ đó đã xảy ra phản ứng tạo chất mới', 'The brown stays, since a reaction made new substances there'), q('Đây là biến đổi hoá học, không phải chỉ nóng lên.', 'This is a chemical change, not mere warming.'), true]
            ],
            q('Bút xoá bằng nhiệt thì khác: chất màu của nó được làm để đổi qua đổi lại.', 'A heat-erasable pen differs: its dye is made to switch back and forth.'),
            { svg: figP1, alt: q('Chữ nâu trên giấy.', 'Brown words on paper.') }),
          mc('c11iv-p2', 'what-if',
            q('Con viết bằng nước lọc thay cho nước chanh, để khô, rồi hơ như thường. Sẽ thấy gì?', 'You write in plain water instead of lemon juice, let it dry and warm it as usual. What do you see?'),
            [
              [q('Chữ hiện đậm hơn', 'The words show even darker'), q('Nước khô đi thì còn lại gì trên giấy?', 'What is left once water dries?')],
              [q('Chữ màu xanh', 'Blue words'), q('Nước có chất nào màu xanh không?', 'Is there anything blue in water?')],
              [q('Gần như không thấy chữ, vì chẳng để lại gì trên giấy', 'Hardly any words, for nothing was left on the paper'), q('Hai chỗ giống nhau thì ngả nâu cùng lúc.', 'Both parts are alike, so they brown together.'), true],
              [q('Con sẽ thấy lời nhắn của những người đã uống ly nước ấy trước con, viết bằng nét chữ rất nắn nót', 'You will see notes from everyone who drank from that glass before you, in very careful handwriting'), q('Nước có nhớ ai đã uống không?', 'Does water remember who drank it?')]
            ],
            q('Có khi vẫn thấy vệt nhăn do giấy từng bị ướt. Người ta soi nghiêng đèn để tìm vệt như vậy.', 'You may still see wrinkles where paper was wet. People shine a light from the side to find them.'),
            { svg: figP2, alt: q('Giọt nước.', 'A drop of water.') }),
          mc('c11iv-p3', 'explain',
            q('Sữa và nước ép củ hành không chua gắt, vậy mà cũng viết mật thư được. Vì sao?', 'Milk and onion juice are not very sour, yet they work for secret letters too. Why?'),
            [
              [q('Vì chúng cũng có màu nâu sẵn', 'They are brown already'), q('Sữa có màu gì?', 'What colour is milk?')],
              [q('Chúng để lại đường hoặc đạm, thứ dễ ngả nâu hơn giấy', 'They leave sugar or protein, which brown more easily than paper'), q('Không chỉ axit mới làm được việc này.', 'Acid is not alone in doing this.'), true],
              [q('Vì chúng có mùi', 'They have a smell'), q('Mùi có làm giấy đổi màu không?', 'Does smell colour paper?')],
              [q('Vì chúng đặc', 'They are thick'), q('Hồ trong suốt cũng đặc, có hiện chữ đậm không?', 'Clear gel is thick; is that the point?')]
            ],
            q('Màu nâu ở vỏ bánh mì, thịt nướng cũng từ đường và đạm gặp nóng.', 'The brown of bread crust and grilled meat also comes from sugar and protein meeting heat.'),
            { svg: figP3, alt: q('Ly sữa và củ hành.', 'A glass of milk and an onion.') }),
          {
            id: 'c11iv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lít nước chanh có khoảng 48 g citric acid. Con dùng 15 mL để viết thư. Trong đó có bao nhiêu mg citric acid?', 'Each litre of lemon juice holds about 48 g of citric acid. You use 15 mL for your letter. How many mg of citric acid is that?'),
            figure: { svg: figP4, alt: q('Trái chanh và ống đong.', 'A lemon and a measuring tube.') },
            answer: 720, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 0.72, feedback: q('Đó là số gam. Đề hỏi đơn vị nào?', 'That is in grams. Which unit is asked for?') },
              { value: 7200, feedback: q('Con lệch một chữ số 0 khi đổi mL ra lít.', 'You are one zero out in turning mL into litres.') }
            ],
            wrongFeedback: q('48 g mỗi lít cũng là 48 mg mỗi mL.', '48 g per litre is the same as 48 mg per mL.'),
            hint: q('Lấy 48 nhân 15.', 'Take 48 times 15.'),
            explain: q('Chưa tới một gam, mà đủ viết cả trang giấy.', 'Less than a gram, yet enough for a whole page.')
          },
          {
            id: 'c11iv-p5', type: 'order', kind: 'predict',
            prompt: q('Đọc một mật thư nước chanh: xếp thứ tự.', 'Reading a lemon-juice letter: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nét chữ khô, nước bay hết', 'The strokes dry and the water leaves') },
              { text: q('Citric acid và đường nằm lại trong giấy', 'Citric acid and sugar stay in the paper') },
              { text: q('Giấy được làm nóng', 'The paper is heated') },
              { text: q('Nét chữ ngả nâu trước phần còn lại', 'The strokes brown before the rest') }
            ],
            wrongFeedback: q('Còn ướt thì chưa nóng lên được bao nhiêu.', 'Wet paper cannot get very hot yet.'),
            hint: q('Khô, ở lại, nóng, nâu.', 'Dry, stay, heat, brown.'),
            explain: q('Viết xong mà chưa khô đã hơ thì chữ dễ nhoè và giấy cong.', 'Heat it while wet and the words smudge and the paper curls.')
          },
          mc('c11iv-p6', 'compute',
            q('Nung 60 g đường glucose C₆H₁₂O₆ (M = 180) tới khi mất hết nước, chỉ còn carbon (M = 12). Được nhiều nhất bao nhiêu gam carbon?', 'Heat 60 g of glucose C₆H₁₂O₆ (M = 180) until all its water is lost and just carbon (M = 12) is left. What is the most carbon you can get, in grams?'),
            [
              [q('24 g', '24 g'), q('Mỗi mol đường có 6 mol carbon.', 'Each mole of sugar holds 6 moles of carbon.'), true],
              [q('36 g', '36 g'), q('Đó là phần nước đã mất.', 'That is the water that left.')],
              [q('4 g', '4 g'), q('Trong công thức có mấy nguyên tử C?', 'How many C atoms are in the formula?')],
              [q('10 g', '10 g'), q('Con chia khối lượng cho số nguyên tử C.', 'You divided the mass by the number of C atoms.')]
            ],
            q('Thực tế được ít hơn, vì một phần carbon bay đi trong khói.', 'In practice you get less, as some carbon leaves in the smoke.'),
            { svg: figP6, alt: q('Mấy viên đường.', 'Sugar cubes.') })
        ]
      },
      apply: {
        intro: q('Ngọn nến cạnh rèm, bếp củi, và trò tìm kho báu.', 'A candle by a curtain, a wood fire, and a treasure hunt.'),
        questions: [
          mc('c11iv-a1', 'real-world',
            q('Bạn rủ con vào phòng, cầm tờ mật thư hơ thẳng trên ngọn nến, sát cái rèm. Con làm gì?', 'A friend takes you to a bedroom and holds a secret letter right over a candle, next to the curtain. What do you do?'),
            [
              [q('Bảo dừng, thổi nến; nhờ người lớn dùng bàn ủi ấm trên mặt phẳng', 'Say stop, blow it out; ask an adult to use a warm iron on a flat surface'), q('Giấy khô bắt lửa chỉ trong một hai giây.', 'Dry paper catches fire in a second or two.'), true],
              [q('Cầm ly nước đứng kế bên, cứ hơ tiếp cho xong rồi tính, vì có nước là chữa được mọi đám cháy trong nhà', 'Stand by with a glass of water and let them go on, for with water at hand you can put out any fire in the house'), q('Một ly nước có dập được cái rèm đang cháy không?', 'Will one glass put out a burning curtain?')],
              [q('Đứng lùi ra xem', 'Step back and watch'), q('Lùi ra thì cái rèm có an toàn hơn không?', 'Is the curtain any safer then?')],
              [q('Mở quạt cho mát', 'Turn on the fan'), q('Gió làm ngọn lửa ra sao?', 'What does wind do to a flame?')]
            ],
            q('Lỡ cháy: bỏ đồ đạc, ra ngoài ngay, đóng cửa lại, gọi 114.', 'If something catches fire: leave your things, get out at once, shut the door, call 114.'),
            { svg: figA1, alt: q('Tờ giấy trên nến, cạnh rèm.', 'Paper over a candle beside a curtain.') }),
          mc('c11iv-a2', 'connect',
            q('Bỏ hai khúc củi vào bếp cùng lúc. Khúc đã mục cháy sém trước, khúc còn chắc thì lâu hơn. Giống điều gì trong bài?', 'Put two logs on a fire together. The rotten one chars first; the sound one takes longer. What in the lesson is this like?'),
            [
              [q('Sợi phát sáng trong tờ tiền', 'Glowing threads in a banknote'), q('Có đèn cực tím ở bếp không?', 'Is there an ultraviolet lamp in the stove?')],
              [q('Nghệ đổi màu khi gặp kiềm', 'Turmeric changing with alkali'), q('Ở đây có đổi độ chua không?', 'Is there a change of pH here?')],
              [q('Dùng mật mã để giữ bí mật', 'Using a code to keep a secret'), q('Khúc củi có giấu chữ không?', 'Do the logs hide any words?')],
              [q('Phần giấy từng thấm chanh kém bền hơn, nên đổi màu sớm', 'Paper once soaked in lemon is less sturdy, so it colours sooner'), q('Cùng nóng như nhau, chỗ yếu thua trước.', 'Same heat, and the weak part gives in first.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: củi mục là do nấm ăn mất từ lâu, còn giấy chỉ bị axit và đường tác động.', 'The picture breaks at one point: rotten wood was eaten by fungi, while the paper was just touched by acid and sugar.'),
            { svg: figA2, alt: q('Khúc củi chắc và khúc củi mục.', 'A sound log and a rotten one.') }),
          {
            id: 'c11iv-a3', type: 'open', kind: 'explain',
            prompt: q('Sinh nhật em, con muốn làm trò tìm kho báu có mật thư cho mười bạn nhỏ, không được dùng lửa. Con chuẩn bị ra sao?', 'For a birthday you plan a treasure hunt with secret letters for ten small children, and no fire is allowed. How do you prepare?'),
            figure: { svg: figA3, alt: q('Tờ giấy trắng và bình xịt.', 'White paper and a spray bottle.') },
            points: [
              q('Mực và cách hiện: viết baking soda pha nước, xịt nước nghệ hay bắp cải tím.', 'Ink and reveal: write in baking soda water, spray turmeric or red-cabbage water.'),
              q('Làm thử trước: chọn giấy, độ đậm; để khô hẳn mới phát.', 'Test first: choose paper and strength; let it dry fully.'),
              q('An toàn, gọn gàng: không xịt vào mắt; mặc áo cũ vì nghệ khó giặt.', 'Safe and tidy: no spraying at eyes; old clothes, as turmeric stains.')
            ],
            model: q('Con pha baking soda với nước, lấy tăm bông viết manh mối, để khô hẳn. Hôm trước con thử hai loại giấy, chọn loại hiện rõ hơn. Bình xịt đựng nước nghệ loãng, có dán nhãn. Con trải báo lên bàn, dặn các bạn chỉ xịt vào giấy, không xịt vào mặt, và mặc áo cũ.', 'I mix baking soda with water, write the clues with a cotton bud and let them dry well. The day before, I test two kinds of paper and keep the clearer one. The spray bottle holds weak turmeric water and has a label. I lay newspaper on the table, and ask everyone to spray just the paper, never faces, and to wear old clothes.'),
            explain: q('Bình đựng gì cũng nên dán nhãn, kể cả khi chỉ là nước nghệ, để không ai uống nhầm.', 'Label every bottle, even mere turmeric water, so that nobody drinks it by mistake.')
          }
        ],
        mission: q('Hoà một muỗng baking soda vào nửa ly nước. Lấy tăm bông viết lên giấy, để khô hẳn. Pha chút bột nghệ với nước, dùng cọ quét lên. Đoán trước: chữ sẽ màu gì? Rồi nhỏ giấm lên một chữ xem sao. Mặc áo cũ, trải báo trước.', 'Stir a spoon of baking soda into half a glass of water. Write with a cotton bud and let it dry well. Mix a little turmeric with water and brush it on. Guess first: what colour will the words be? Then drip vinegar on one word and see. Wear old clothes and lay newspaper first.')
      },
      review: {
        cards: [
          { id: 'c11iv-r1', front: q('Nước chanh khô để lại gì?', 'What does dried lemon juice leave?'), back: q('Citric acid và đường, không màu.', 'Citric acid and sugar, colourless.') },
          { id: 'c11iv-r2', front: q('Vì sao nét chữ nâu trước?', 'Why do the words brown first?'), back: q('Chỗ đó yếu hơn và có đường.', 'That spot is weaker and holds sugar.') },
          { id: 'c11iv-r3', front: q('Vì sao để nguội chữ không mất?', 'Why does cooling not hide it?'), back: q('Đã thành chất mới.', 'It has become a new substance.') },
          { id: 'c11iv-r4', front: q('Nghệ gặp kiềm thì sao?', 'Turmeric meets alkali?'), back: q('Từ vàng sang đỏ nâu.', 'Yellow turns red-brown.') },
          { id: 'c11iv-r5', front: q('Mực cực tím hiện nhờ đâu?', 'How does ultraviolet ink show?'), back: q('Nhận tia cực tím, phát ánh sáng thấy được.', 'It takes in ultraviolet and gives visible light.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
