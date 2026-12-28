/* Lesson: b11-nosebleed — Chảy máu cam: mạch máu mũi, cúi đầu, bóp phần mềm, đông máu (Sinh học 11, tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-nosebleed/nose-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#f97316', SK = '#fed7aa', GY = '#cbd5e1';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x + 11) + ',' + (y + 15) + ' ' + (x + 8) + ',' + (y + 22) + ' Q' + x + ',' + (y + 29) + ' ' + (x - 8) + ',' + (y + 22) + ' Q' + (x - 11) + ',' + (y + 15) + ' ' + x + ',' + y + ' Z" fill="' + RD + '"/>'; }
  function nose() { return '<path d="M150,14 H122 Q112,22 114,38 Q104,56 82,68 Q78,78 92,80 L108,82 Q97,88 108,93 Q99,98 110,103 Q114,112 150,112 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/><circle cx="130" cy="40" r="4" fill="' + INK + '"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(70, 20, 68, 88, '#ffffff', 3) + path('M82,36 H126 M82,50 H126', GY, 4) + drop(104, 66) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWarm = centred(nose() + path('M58,88 H80 M72,81 L81,88 L72,95', BL, 4) + path('M98,70 Q112,64 118,54 M108,74 Q124,68 130,58', RD, 4), 96);
  var figNet = centred(nose() + path('M92,74 L104,60 M100,76 L112,62 M94,66 L106,76 M102,58 L114,70', RD, 3), 84);
  var figCrack = centred(rect(60, 54, 88, 40, SK, 4) + path('M60,76 H148', RD, 7) + path('M100,54 L106,62 L100,70', INK, 4) + drop(102, 20), 96);

  /* learning part 2 */
  var figLean = centred(ball(94, 42, 22, SK) + path('M110,64 Q136,74 136,112', INK, 6) + drop(76, 74), 97);
  var figPinch = centred(nose() + '<path d="M58,106 L95,72" fill="none" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M58,106 L95,72" fill="none" stroke="#fdba74" stroke-width="13" stroke-linecap="round"/>', 100);
  var figClot = centred(rect(60, 50, 88, 40, SK, 4) + path('M60,76 H148', RD, 7) + '<circle cx="104" cy="54" r="12" fill="#7f1d1d" stroke="' + INK + '" stroke-width="3"/>', 96);

  /* learning part 3 */
  var figMoist = centred('<path d="M90,30 H118 V48 L128,60 V104 H80 V60 L90,48 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="4"/>' + path('M104,68 V92 M92,80 H116', BL, 5), 96);
  var figHelp = centred(rect(60, 40, 58, 48, '#ffffff', 4) + '<path d="M118,54 H138 L150,70 V88 H118 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M89,52 V76 M77,64 H101', RD, 6) + ball(78, 92, 8, INK) + ball(132, 92, 8, INK), 95);

  /* questions */
  var figC1 = card(ball(104, 48, 24, SK) + path('M104,72 V112', INK, 6) + path('M84,26 Q104,8 124,26 M116,17 L125,27 L113,30', BL, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(70, 50, 68, 46, '#ffffff', 4) + path('M84,50 Q92,26 104,40 Q116,26 124,50', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(ball(104, 66, 38, '#ffffff') + path('M104,66 V40 M104,66 L122,76', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(nose() + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 40, 88, 54, '#ffffff', 14) + '<circle cx="116" cy="66" r="7" fill="' + RD + '"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(drop(86, 40) + drop(120, 56) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,44 H126 Q144,44 144,30 M60,66 H146 M60,88 H118 Q136,88 136,102', BL, 6) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(104, 44, 22, SK) + drop(104, 44) + path('M72,110 Q74,86 88,80 M136,110 Q134,86 120,80', INK, 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(56, 54, 96, 22, GN, 4) + '<path d="M104,82 Q112,94 109,100 Q104,106 99,100 Q96,94 104,82 Z" fill="' + BL + '"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(104, 46, 24, SK) + path('M68,110 Q70,78 104,78 Q138,78 140,110', INK, 5) + '<circle cx="96" cy="42" r="3" fill="' + INK + '"/><circle cx="112" cy="42" r="3" fill="' + INK + '"/>' + path('M96,58 Q104,51 112,58', INK, 3) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(nose() + path('M92,74 L104,60 M100,76 L112,62 M94,66 L106,76 M102,58 L114,70', RD, 3), 84);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-nosebleed',
    version: 1,
    minutes: 45,
    summary: q('Mặt trong mũi đầy mạch máu nhỏ để sưởi ấm không khí, nên khô hay trầy là dễ chảy máu. Cúi ra trước, bóp phần mềm mười phút.', 'The nose is lined with tiny vessels that warm the air, so dryness or a scratch makes it bleed. Lean forward and pinch the soft part for ten minutes.'),
    terms: [q('chảy máu cam', 'nosebleed'), q('niêm mạc mũi', 'nasal lining'), q('tiểu cầu', 'platelet'), q('cục máu đông', 'blood clot')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyen Hinh Vinh Long', verified: '2026-12-27', title: q('Nguyên nhân chảy máu cam và cách sơ cứu đúng', 'Nosebleed causes and proper first aid (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_BJ3bIvTHqQ' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-12-27', title: q('Vì sao ta chảy máu mũi? (tiếng Anh)', 'Why Do We Get Nosebleeds?'), url: 'https://www.youtube.com/watch?v=5OMJnGPQdcI' }
    ],
    steps: {
      hook: {
        scenario: q('Đang giờ kiểm tra, một giọt đỏ rơi xuống bài của Nam. Rồi giọt nữa. Không ai đụng vào Nam, Nam cũng không té. Trời hanh khô cả tuần nay, phòng lại bật máy lạnh.', 'In the middle of a test a red drop lands on Nam’s paper. Then another. Nobody touched him and he did not fall. The weather has been dry all week, and the air conditioning is on.'),
        prompt: q('Không va chạm, sao mũi tự chảy máu?', 'No knock at all, so why does it bleed?'),
        figure: { svg: figHook, alt: q('Giọt đỏ trên bài kiểm tra.', 'A red drop on a test paper.') },
        options: [
          { text: q('Nam học nhiều quá, máu dồn lên đầu', 'Too much study sent blood to his head') },
          { text: q('Nam dư máu nên phải chảy bớt', 'He has too much blood and must lose some') },
          { text: q('Mạch máu mỏng trong mũi bị khô và nứt', 'Thin vessels in the nose dried and cracked') }
        ],
        answer: 2,
        reveal: q('Trong mũi, mạch máu nằm ngay dưới một lớp phủ rất mỏng. Không khí khô làm lớp ấy khô, đóng vảy rồi nứt. Một cái quệt mũi hay hắt hơi là đủ rách mạch nhỏ. Nhìn thì sợ, nhưng thường nhẹ và cầm được bằng hai ngón tay.', 'Inside the nose, vessels lie right under a very thin lining. Dry air dries it until it crusts and cracks. A rub or a sneeze is enough to tear a small vessel. It looks scary but is usually mild, and two fingers can stop it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-nosebleed/nose-lab',
        tasks: [
          { id: 'b11cc-t1', auto: true, text: q('Mở Dễ hay khó chảy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less likely. Get 4 cases right on the first guess.') },
          { id: 'b11cc-t2', auto: true, text: q('Mở Sơ cứu thế nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open First aid check. Get 4 cases right on the first guess.') },
          { id: 'b11cc-t3', auto: false, text: q('Lấy hai ngón tay sờ dọc sống mũi từ trên xuống. Tìm chỗ hết xương cứng, bắt đầu phần mềm. Kể rồi đánh dấu.', 'Run two fingers down the bridge of your nose. Find where hard bone ends and the soft part begins. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao mũi dễ chảy máu', 'Why noses bleed so easily'), items: [
              { svg: figWarm, alt: q('Mũi sưởi không khí.', 'A nose warming the air.'), text: q('Mũi **sưởi ấm** và **làm ẩm** không khí trước khi vào phổi. Việc đó cần **rất nhiều mạch máu**.', 'The nose **warms** and **moistens** air before it reaches the lungs. That takes **many blood vessels**.') },
              { svg: figNet, alt: q('Lưới mạch máu phía trước mũi.', 'A net of vessels at the front.'), text: q('**Phía trước vách mũi**, nhiều mạch nhỏ gặp nhau. Cứ **mười lần** thì chừng **chín lần** chảy ở đây.', 'At the **front of the septum** many small vessels meet. About **nine in ten** nosebleeds start here.') },
              { svg: figCrack, alt: q('Lớp phủ nứt, máu chảy.', 'The lining cracks and bleeds.'), text: q('Lớp phủ ở đó **rất mỏng**. **Khô, ngoáy mũi, cảm** hay va chạm đều làm nó **nứt**.', 'The lining there is **very thin**. **Dryness, picking, colds** or knocks can **crack** it.') }
          ] },
          { type: 'check', question: mc('b11cc-c1', 'predict',
            q('Mũi đang chảy máu, Nam ngửa cổ ra sau. Khăn giấy hết đỏ. Máu đi đâu?', 'Nam’s nose is bleeding and he tips his head right back. The tissue stays clean. Where is the blood going?'),
            [
              [q('Máu ngừng rồi', 'It has stopped'), q('Không thấy máu có chắc là hết chảy không?', 'Does unseen mean stopped?')],
              [q('Chảy ngược xuống họng', 'Down the back of the throat'), q('Mũi thông với họng ở phía sau.', 'The nose opens into the throat at the back.'), true],
              [q('Chảy lên não', 'Up into the brain'), q('Mũi có lỗ thông lên não không?', 'Is there a tunnel from nose to brain?')],
              [q('Máu quay về tim xin phép, vì thấy trần nhà đẹp quá nên muốn mời cả họ hàng ra coi', 'Back to the heart to ask leave, as the ceiling is so pretty that it wants to fetch the family'), q('Máu có biết ngắm trần nhà không?', 'Can blood admire a ceiling?')]
            ],
            q('Nuốt nhiều máu dễ buồn nôn, ói. Máu còn có thể làm sặc.', 'Swallowing much blood can make you sick, and it may make you choke.'),
            { svg: figC1, alt: q('Đầu ngửa ra sau.', 'A head tipping back.') }) },
          { type: 'chain', title: q('Cầm máu bằng hai ngón tay', 'Two fingers to stop it'), items: [
              { svg: figLean, alt: q('Ngồi, đầu nghiêng ra trước.', 'Sitting with the head forward.'), text: q('**Ngồi thẳng, đầu hơi cúi ra trước**. Máu chảy ra ngoài, **không xuống họng**.', '**Sit up, head tilted slightly forward**. Blood runs out, **not down the throat**.') },
              { svg: figPinch, alt: q('Hai ngón tay bóp phần mềm.', 'Two fingers on the soft part.'), text: q('**Bóp phần mềm** ngay dưới xương, **mười phút liền**. Thở bằng miệng.', '**Pinch the soft part** just below the bone for **ten minutes straight**. Breathe by mouth.') },
              { svg: figClot, alt: q('Cục máu đông bịt chỗ nứt.', 'A clot sealing the crack.'), text: q('Ép làm máu **chảy chậm lại**. **Tiểu cầu** và **sợi fibrin** kịp bịt chỗ nứt.', 'Pressure **slows the flow**. **Platelets** and **fibrin threads** get time to seal the crack.') }
          ] },
          { type: 'check', question: mc('b11cc-c2', 'explain',
            q('Máu vừa ngừng được năm phút, Lan hỉ mũi một cái cho sạch. Máu lại chảy. Vì sao?', 'The bleeding stopped five minutes ago. Lan blows her nose to clear it, and it bleeds again. Why?'),
            [
              [q('Lan hết tiểu cầu', 'Lan ran out of platelets'), q('Vài giọt máu có dùng hết tiểu cầu cả người không?', 'Would a few drops use up all her platelets?')],
              [q('Hỉ mũi tạo thêm máu', 'Blowing makes more blood'), q('Máu được tạo ở đâu?', 'Where is blood made?')],
              [q('Cục máu đông còn non bị bật ra', 'The young clot was knocked off'), q('Nó cần thêm thời gian để chắc lại.', 'It needs more time to firm up.'), true],
              [q('Cái mũi thấy vắng khán giả nên diễn lại một lần nữa, lần này còn thêm phần chào kết thúc', 'The nose missed its audience and gave an encore, this time with a closing bow'), q('Mũi có biết diễn không?', 'Can a nose perform?')]
            ],
            q('Sau khi cầm máu, đừng hỉ, ngoáy hay chạy nhảy mạnh trong vài giờ.', 'After it stops, avoid blowing, picking or rough play for some hours.'),
            { svg: figC2, alt: q('Hộp khăn giấy.', 'A box of tissues.') }) },
          { type: 'chain', title: q('Phòng và lúc cần giúp', 'Prevention and when to get help'), items: [
              { svg: figMoist, alt: q('Lọ nước muối sinh lí.', 'A bottle of saline.'), text: q('Giữ mũi **ẩm**, cắt **móng ngắn**, đừng **ngoáy** hay hỉ quá mạnh.', 'Keep the nose **moist**, nails **short**, and do not **pick** or blow too hard.') },
              { svg: figHelp, alt: q('Xe cấp cứu.', 'An ambulance.'), text: q('**Quá nửa giờ** chưa ngừng, máu ra **ồ ạt**, khó thở hay mới **đập đầu**: gọi **115**.', 'Over **half an hour**, **pouring** out, hard to breathe, or after a **head blow**: call **115**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói chảy máu phía trước mũi. Một số ít chảy từ phía sau, thường ở người lớn tuổi, và cần bác sĩ.', 'We cover bleeds at the front. A few start at the back, mostly in older people, and need a doctor.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: máu đang chảy ra ngoài hay xuống họng, và đã ép đủ lâu chưa?', 'Ask: is blood going out or down the throat, and has it been pressed long enough?') },
        keyPoints: [
          { svg: figNet, alt: q('Mũi nhiều mạch nhỏ, lớp phủ mỏng.', 'Many small vessels under a thin lining.'), text: q('Khô là dễ nứt.', 'Dryness cracks it.') },
          { svg: figPinch, alt: q('Cúi ra trước, bóp phần mềm mười phút.', 'Lean forward, pinch the soft part ten minutes.'), text: q('Đừng mở ra coi sớm.', 'Do not peek early.') },
          { svg: figHelp, alt: q('Quá nửa giờ thì cần cấp cứu.', 'Over half an hour needs emergency help.'), text: q('Hay bị thì đi khám.', 'See a doctor if it is frequent.') }
        ],
        links: [
          { lesson: 'b11-clotting', note: q('Con đã biết tiểu cầu và fibrin bịt vết thương. Bóp mũi là cho chúng thời gian làm việc.', 'You know platelets and fibrin seal wounds. Pinching gives them time to work.') }
        ]
      },
      practice: {
        questions: [
          mc('b11cc-p1', 'find-error',
            q('Bạn nói: “Bóp mũi thì cứ mỗi phút mở tay ra coi hết chưa.” Nhầm ở đâu?', 'A friend says, “While pinching, let go every minute to see if it has stopped.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mỗi lần mở tay, chỗ rách còn được ép không?', 'Each time you let go, is the tear still pressed?')],
              [q('Phải mở ra mỗi mười giây', 'It should be every ten seconds'), q('Mở nhiều hơn thì cục đông dễ hơn hay khó hơn?', 'Does more peeking help a clot?')],
              [q('Phải mời cả lớp xếp hàng, mỗi người ngó vào mũi một lần rồi bỏ phiếu xem hết chưa', 'It should be the whole class queuing to peer in one by one, then voting on whether it has stopped'), q('Bỏ phiếu có cầm được máu không?', 'Can a vote stop blood?')],
              [q('Mở sớm thì chỗ rách lại hở; phải ép một mạch cho đủ lâu', 'Peeking reopens the tear; press without a break for long enough'), q('Nhìn đồng hồ, đừng nhìn mũi.', 'Watch the clock, not the nose.'), true]
            ],
            q('Hội Chữ thập đỏ Anh khuyên mười phút, Mayo Clinic khuyên mười tới mười lăm phút.', 'The British Red Cross says ten minutes, the Mayo Clinic ten to fifteen.'),
            { svg: figP1, alt: q('Đồng hồ.', 'A clock.') }),
          mc('b11cc-p2', 'what-if',
            q('Giả sử mặt trong mũi chẳng có mạch máu nào. Không bao giờ chảy máu cam nữa. Mất gì?', 'Suppose the inside of the nose had no blood vessels. No more nosebleeds. What would you lose?'),
            [
              [q('Không mất gì', 'Nothing at all'), q('Vậy mạch máu ở đó để làm gì?', 'Then what are the vessels there for?')],
              [q('Mắt không thấy đường', 'You could not see'), q('Mắt có nhìn bằng mũi không?', 'Do eyes see through the nose?')],
              [q('Gió lạnh, khô vào thẳng phổi', 'Cold, dry air would reach the lungs'), q('Không còn máu ấm sưởi và làm ẩm nữa.', 'No warm blood would heat and moisten it.'), true],
              [q('Mũi buồn quá, dọn hành lí lên trán ở cho gần mây, mỗi lần ngửi hoa phải trồng cây chuối', 'The sad nose would pack up and move to the forehead, and smelling flowers would need a handstand'), q('Mũi có dọn nhà được không?', 'Can a nose move house?')]
            ],
            q('Mũi còn cản bụi nhờ lông và chất nhầy. Vì vậy nên thở bằng mũi khi được.', 'Hairs and mucus also trap dust. So breathe through your nose when you can.'),
            { svg: figP2, alt: q('Cái mũi nhìn nghiêng.', 'A nose from the side.') }),
          mc('b11cc-p3', 'explain',
            q('Sáng ngủ dậy, Lan thấy gối dính vài đốm máu mũi. Tối qua chẳng ai đụng vào. Thường là do đâu?', 'Lan wakes to a few spots of nose blood on the pillow. Nobody bumped her. What is the usual reason?'),
            [
              [q('Bị ai đánh lúc ngủ', 'Someone hit her while asleep'), q('Có dấu vết va chạm nào không?', 'Is there any sign of a knock?')],
              [q('Đêm khô, tay lại quệt mũi trong lúc ngủ', 'A dry night, and a hand rubbing the nose in sleep'), q('Hai chuyện nhỏ cộng lại là đủ.', 'Two small things add up.'), true],
              [q('Máu dư nên phải xả bớt', 'Spare blood had to be let out'), q('Cơ thể có xả máu bằng mũi không?', 'Does the body drain blood by nose?')],
              [q('Mơ thấy chuyện buồn', 'A sad dream'), q('Giấc mơ có làm nứt mạch máu không?', 'Can a dream crack a vessel?')]
            ],
            q('Nếu lặp lại nhiều lần mỗi tuần, hoặc hay bầm tím, chảy máu nướu, hãy kể ba mẹ để đi khám.', 'If it happens several times a week, or you bruise easily or your gums bleed, tell your parents and see a doctor.'),
            { svg: figP3, alt: q('Gối dính đốm đỏ.', 'A pillow with a red spot.') }),
          {
            id: 'b11cc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nam nặng 35 kg. Mỗi kg cơ thể có chừng 75 mL máu. Lần này Nam mất 21 mL. Đó là bao nhiêu phần trăm máu của Nam?', 'Nam weighs 35 kg. Each kg of body holds about 75 mL of blood. This time he lost 21 mL. What percentage of his blood is that?'),
            figure: { svg: figP4, alt: q('Hai giọt máu.', 'Two drops of blood.') },
            answer: 0.8, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 60, feedback: q('Con chưa dùng tới số máu trong mỗi kg.', 'You have not used the blood per kg.') },
              { value: 28, feedback: q('Đó mới so với máu của một kg. Cả người Nam nặng bao nhiêu?', 'That compares with one kg. How heavy is all of Nam?') }
            ],
            wrongFeedback: q('Tìm tổng số máu trước.', 'Find the total blood first.'),
            hint: q('Lấy phần mất chia cho tổng rồi nhân một trăm.', 'Divide the loss by the total, then times a hundred.'),
            explain: q('Trông đỏ cả khăn mà chưa tới một phần trăm. Vì vậy cứ bình tĩnh bóp mũi.', 'The tissue looks soaked, yet it is under one percent. So stay calm and pinch.')
          },
          {
            id: 'b11cc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc chảy tới lúc lành: xếp thứ tự.', 'From the leak to healing: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mạch máu nhỏ bị nứt', 'A tiny vessel cracks') },
              { text: q('Tiểu cầu bám vào chỗ nứt', 'Platelets stick to the crack') },
              { text: q('Sợi fibrin đan lại, giữ chắc', 'Fibrin threads weave and hold') },
              { text: q('Da mới mọc, vảy bong đi', 'New lining grows and the scab falls') }
            ],
            wrongFeedback: q('Phải có chỗ nứt đã.', 'The crack comes first.'),
            hint: q('Nứt, bám, đan, lành.', 'Crack, stick, weave, heal.'),
            explain: q('Hai bước giữa chỉ mất vài phút. Bước cuối mất nhiều ngày.', 'The middle two take minutes. The last takes days.')
          },
          mc('b11cc-p6', 'compute',
            q('Mỗi giờ Lan hít vào 400 lít không khí. Mũi thêm chừng 25 mg nước vào mỗi lít. Một đêm 8 giờ, mũi dùng bao nhiêu nước?', 'Lan breathes in 400 litres of air an hour. Her nose adds about 25 mg of water to each litre. Over an 8-hour night, how much water is that?'),
            [
              [q('80 g', '80 g'), q('Nhân ba số rồi đổi miligam ra gam.', 'Multiply all three, then turn milligrams into grams.'), true],
              [q('10 g', '10 g'), q('Đó mới là một giờ.', 'That is a single hour.')],
              [q('800 g', '800 g'), q('Một gam bằng bao nhiêu miligam? Đếm lại số không.', 'How many milligrams in a gram? Recount the zeros.')],
              [q('1,25 g', '1.25 g'), q('Con chia cho số giờ. Ngủ lâu hơn thì tốn nhiều hay ít hơn?', 'You divided by the hours. Does a longer night need more or less?')]
            ],
            q('Lúc thở ra, mũi lấy lại được một phần nước. Không khí càng khô thì mũi càng vất vả.', 'Some of it is recovered as you breathe out. The drier the air, the harder the nose works.'),
            { svg: figP6, alt: q('Luồng gió.', 'Streams of air.') })
        ]
      },
      apply: {
        intro: q('Cả lớp la to, ống nước bị rỉ, và một bạn đang giấu mẹ.', 'A shouting class, a leaking hose, and a friend keeping a secret.'),
        questions: [
          mc('b11cc-a1', 'real-world',
            q('Bạn ngồi cạnh chảy máu mũi, cả lớp la: “Ngửa cổ lên!” Con làm gì?', 'The classmate beside you has a nosebleed and everyone yells, “Head back!” What do you do?'),
            [
              [q('Bảo bạn cúi nhẹ, tự bóp cánh mũi, gọi cô', 'Have them lean forward and pinch their own nostrils; call the teacher'), q('Đưa khăn cho bạn, đừng chạm tay trần vào máu, rồi bấm giờ giùm.', 'Pass a tissue, keep bare hands off the blood, and time it for them.'), true],
              [q('Làm theo cả lớp', 'Do as the class says'), q('Lúc đó máu sẽ đi đâu?', 'Where would the blood go?')],
              [q('Dẫn bạn chạy nhanh ra sân', 'Rush them out to run in the yard'), q('Chạy thì tim đập mạnh hơn hay nhẹ hơn?', 'Does running make the heart beat harder?')],
              [q('Lấy cọ ra vẽ, vì màu đỏ tươi hiếm lắm, để khô rồi đem dự thi tranh mùa thu cấp trường', 'Fetch a brush, since such bright red is rare, and enter the painting in the autumn contest'), q('Bạn đang cần gì?', 'What does your classmate need?')]
            ],
            q('Xong việc nhớ rửa tay. Khăn dính máu bỏ vào thùng rác có bọc.', 'Wash your hands afterwards. Bloody tissues go in a lined bin.'),
            { svg: figA1, alt: q('Bạn bị chảy máu mũi.', 'A classmate with a nosebleed.') }),
          mc('b11cc-a2', 'connect',
            q('Ống nước vườn rỉ, chú quấn băng keo rồi nắm chặt mười phút mới mở vòi lại. Giống điều gì trong bài?', 'The garden hose leaks. Your uncle tapes it and grips it for ten minutes before turning on the tap. What in the lesson is this like?'),
            [
              [q('Mũi làm ấm không khí', 'The nose warming air'), q('Ống nước có sưởi gì không?', 'Is the hose heating anything?')],
              [q('Nước muối giữ mũi ẩm', 'Saline keeping the nose moist'), q('Chú muốn chỗ ấy ướt hay kín?', 'Does he want it wet or sealed?')],
              [q('Không khí khô làm nứt da', 'Dry air cracking skin'), q('Đó là lí do bị rỉ, hay là cách chữa?', 'Is that the cause or the repair?')],
              [q('Giữ yên cho miếng vá kịp chắc', 'Holding still while the patch firms up'), q('Mở vòi sớm thì miếng vá bung.', 'Turn it on too soon and the patch comes off.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ống nước cần người vá, còn mạch máu tự làm ra miếng vá.', 'The picture breaks at one point: a hose needs someone to patch it; a vessel makes its own patch.'),
            { svg: figA2, alt: q('Ống nước bị rỉ.', 'A leaking hose.') }),
          {
            id: 'b11cc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn kể nhỏ: tuần nào mũi cũng chảy máu hai ba lần, có lần rất lâu, mà sợ mẹ lo nên giấu. Con nói gì?', 'A friend whispers that their nose bleeds two or three times every week, once for very long, and they hide it so Mum will not worry. What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn đang lo.', 'A worried friend.') },
            points: [
              q('Trấn an: chảy máu mũi rất hay gặp, thường nhẹ.', 'Reassure: nosebleeds are common and usually mild.'),
              q('Nhưng nhiều lần, lâu thì cần kể ba mẹ và đi khám.', 'But frequent or long ones mean telling parents and seeing a doctor.'),
              q('Giúp bạn: đi cùng lúc kể, hoặc ghi lại ngày bị.', 'Help: go along to tell them, or note the dates.')
            ],
            model: q('Con nói: “Nhiều người bị lắm, thường nhẹ thôi.” Nhưng tuần nào cũng bị, lại có lần lâu, thì nên để bác sĩ coi. Mẹ biết sớm thì đỡ lo hơn biết trễ. Tối nay bạn kể đi, mình ngồi cạnh cho. Mình ghi giùm mấy ngày bị nữa.', 'I say, “Lots of people get them, and they are usually mild.” But every week, and once for long, is worth a doctor’s look. Mum will worry less knowing early than late. Tell her tonight; I can sit with you. I will help you note the dates.'),
            explain: q('Ghi ngày, bên mũi nào, bao lâu. Bác sĩ sẽ cần những điều đó.', 'Note the date, which side and how long. A doctor will want to know.')
          }
        ],
        mission: q('Cầm cái gương nhỏ. Thở ra bằng miệng lên gương, lau khô, rồi thở ra bằng mũi. Vệt mờ nào to hơn, lâu tan hơn? Đoán trước rồi thử. Hơi ẩm ấy từ đâu ra?', 'Hold a small mirror. Breathe on it through your mouth, wipe it, then through your nose. Which patch of mist is bigger and lasts longer? Guess first, then try. Where does that moisture come from?')
      },
      review: {
        cards: [
          { id: 'b11cc-r1', front: q('Vì sao mũi nhiều mạch máu?', 'Why has the nose so many vessels?'), back: q('Để làm ấm, làm ẩm không khí.', 'To warm and moisten the air.') },
          { id: 'b11cc-r2', front: q('Chỗ hay chảy máu nhất là đâu?', 'Where do most nosebleeds start?'), back: q('Phía trước vách mũi.', 'At the front of the septum.') },
          { id: 'b11cc-r3', front: q('Cúi hay ngửa đầu?', 'Head forward or back?'), back: q('Cúi nhẹ ra trước.', 'Slightly forward.') },
          { id: 'b11cc-r4', front: q('Bóp chỗ nào, bao lâu?', 'Pinch where, and how long?'), back: q('Phần mềm, mười phút liền.', 'The soft part, ten minutes straight.') },
          { id: 'b11cc-r5', front: q('Khi nào gọi 115?', 'When to call 115?'), back: q('Quá nửa giờ, ồ ạt, hoặc mới đập đầu.', 'Over half an hour, pouring, or a head blow.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
