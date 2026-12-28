/* Lesson: b11-cateye — Mắt mèo: màng phản quang, tế bào que, con ngươi, đánh đổi độ nét (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-cateye/night-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', LM = '#a3e635', YL = '#facc15', SK = '#fed7aa', LB = '#bfdbfe', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cat(c, eye) { return '<path d="M66,54 L68,22 L88,38 H120 L140,22 L142,54 Q144,102 104,104 Q64,102 66,54 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + ball(88, 64, 9, eye) + ball(120, 64, 9, eye) + path('M99,82 L104,87 L109,82', '#f9a8d4', 4); }
  function torch(x, y) { return rect(x, y - 9, 30, 18, DG, 3) + '<path d="M' + (x + 30) + ',' + (y - 9) + ' L' + (x + 42) + ',' + (y - 15) + ' V' + (y + 15) + ' L' + (x + 30) + ',' + (y + 9) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wall(c) { return rect(128, 20, 18, 88, c, 1); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(56, 20, 98, 88, '#1e293b', 4) + ball(88, 66, 9, LM) + ball(122, 66, 9, LM) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figIn = centred('<circle cx="112" cy="64" r="40" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + path('M138,34 Q152,64 138,94', RD, 6) + path('M54,64 H126 M116,55 L127,64 L116,73', YL, 6), 98);
  var figHuman = centred(path('M56,44 H122 M56,84 H122', YL, 5) + rect(104, 24, 12, 14, GY, 1) + rect(104, 56, 12, 16, GY, 1) + rect(104, 92, 12, 14, GY, 1) + wall('#1e293b'), 100);
  var figMirror = centred(path('M56,44 H122', YL, 5) + path('M122,84 H62 M73,75 L61,84 L73,93', GN, 5) + rect(104, 56, 12, 16, GY, 1) + wall(LM), 100);

  /* learning part 2 */
  var figRods = centred(rect(62, 30, 10, 74, GY, 4) + rect(80, 30, 10, 74, GY, 4) + rect(98, 30, 10, 74, GY, 4) + rect(116, 30, 10, 74, GY, 4) + '<path d="M134,104 V54 L140,30 L146,54 V104 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>', 96);
  var figPupil = centred(ball(78, 64, 22, LM) + '<ellipse cx="78" cy="64" rx="4" ry="17" fill="' + INK + '"/>' + ball(130, 64, 22, LM) + '<circle cx="130" cy="64" r="16" fill="' + INK + '"/>', 96);
  var figPrice = centred(cat(GY, LM), 96);

  /* learning part 3 */
  var figRoad = centred('<path d="M88,20 H120 L152,108 H56 Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + ball(104, 34, 4, YL) + ball(104, 56, 5, YL) + ball(104, 84, 7, YL), 96);
  var figAnimals = centred(ball(72, 40, 8, LM) + ball(94, 40, 8, LM) + ball(118, 64, 6, YL) + ball(136, 64, 6, YL) + ball(72, 90, 7, '#67e8f9') + ball(92, 90, 7, '#67e8f9'), 97);

  /* questions */
  var figC1 = card(cat(GY, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(66, 24, 76, 80, '#ffffff', 2) + path('M76,40 H132 M76,54 H124 M76,68 H132 M76,82 H112', '#94a3b8', 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(58, 20, 92, 88, '#0f172a', 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(104, 58, 34, SK) + ball(91, 54, 6, '#ffffff') + ball(117, 54, 6, '#ffffff') + path('M92,74 Q104,82 116,74', INK, 3) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 20, YL) + path('M104,34 V22 M104,94 V106 M74,64 H60 M134,64 H148 M83,43 L74,34 M125,43 L134,34 M83,85 L74,94 M125,85 L134,94', YL, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M56,36 H118 M107,27 L119,36 L107,45 M56,64 H118 M107,55 L119,64 L107,73 M56,92 H118 M107,83 L119,92 L107,101', YL, 6) + path('M136,24 V104', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(82, 64, 22, INK) + ball(132, 64, 15, INK) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(58, 22, 92, 84, '#ffffff', 2, INK, 4) + ball(104, 62, 28, SK) + ball(93, 58, 5, RD) + ball(115, 58, 5, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M104,42 Q116,60 104,72 Q92,60 104,42 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + rect(94, 74, 20, 32, '#ffffff', 2) + path('M134,28 Q150,66 134,104', '#94a3b8', 7) + sep(172) + ques(286, 84), 126);
  var figA3 = card(torch(58, 64) + path('M108,64 H146 M106,50 L138,38 M106,78 L138,90', RD, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figMirror;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-cateye',
    version: 1,
    minutes: 45,
    summary: q('Mắt mèo không tự phát sáng. Sau võng mạc có lớp gương dội ánh sáng lại, cho tế bào que thêm một cơ hội. Nhờ vậy mèo nhìn đêm giỏi, nhưng hình kém nét.', 'Cat eyes make no light. A mirror layer behind the retina sends light back, giving rods a second chance. Night sight improves, but the image is less sharp.'),
    terms: [q('màng phản quang', 'tapetum lucidum'), q('võng mạc', 'retina'), q('tế bào que', 'rod cell'), q('con ngươi', 'pupil')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khăn Đỏ Thử Giùm', verified: '2026-12-27', title: q('Vì sao mắt mèo sáng rực trong đêm?', 'Why do cat eyes shine at night? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NBwLnWSrAfM' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Vì sao mắt mèo sáng trong đêm? (tiếng Anh)', 'Why do cat eyes glow in the dark?'), url: 'https://www.youtube.com/watch?v=9xQQixUidPY' }
    ],
    steps: {
      hook: {
        scenario: q('Cúp điện. Lan cầm đèn pin rọi xuống gầm giường tìm dép. Trong bóng tối hiện ra hai đốm xanh lè, tròn xoe, nhìn thẳng vào Lan. Lan hét lên. Hai đốm kêu: “Meo!”', 'The power is out. Lan shines a torch under the bed, looking for slippers. In the dark are two round green lights, staring straight back. Lan screams. The lights say, “Miaow!”'),
        prompt: q('Hai đốm sáng ấy từ đâu ra?', 'Where do those two lights come from?'),
        figure: { svg: figHook, alt: q('Hai đốm sáng trong tối.', 'Two bright dots in the dark.') },
        options: [
          { text: q('Mắt mèo tự phát sáng như đom đóm', 'Cat eyes make light, as fireflies do') },
          { text: q('Mèo tích nắng ban ngày để dành', 'The cat stored up daytime sun') },
          { text: q('Đèn của Lan bị dội ngược ra', 'Lan’s own torchlight bounced back out') }
        ],
        answer: 2,
        reveal: q('Đèn tắt thì hai đốm cũng tắt. Ánh đèn pin chui qua con ngươi, tới võng mạc. Phần nào không bị bắt thì đụng một lớp như gương nằm phía sau và quay trở ra. Nhờ lớp ấy, mèo tận dụng ánh sáng yếu hai lần.', 'Turn off the torch and the dots go out. Torchlight enters the pupil and reaches the retina. Whatever is not caught hits a mirror-like layer behind and comes back out. Thanks to it, a cat uses faint light twice.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-cateye/night-lab',
        tasks: [
          { id: 'b11mm-t1', auto: true, text: q('Mở Mèo nhìn đêm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Cats at night. Get 4 cases right on the first guess.') },
          { id: 'b11mm-t2', auto: true, text: q('Mở Làm sao cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Staying safe. Get 4 cases right on the first guess.') },
          { id: 'b11mm-t3', auto: false, text: q('Tối nay soi gương, tắt đèn chừng một phút rồi bật lên. Con ngươi của con thay đổi ra sao? Kể rồi đánh dấu.', 'Tonight look in a mirror, switch the light off for a minute, then on. How do your pupils change? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ánh sáng đi hai lượt', 'Light passes twice'), items: [
              { svg: figIn, alt: q('Ánh sáng vào mắt.', 'Light entering the eye.'), text: q('Ánh sáng qua **con ngươi** tới **võng mạc**. Ở đó **tế bào que** bắt lấy ánh sáng yếu.', 'Light passes the **pupil** to the **retina**, where **rods** catch faint light.') },
              { svg: figHuman, alt: q('Mắt người: lớp tối phía sau.', 'Human eye: a dark layer behind.'), text: q('Một phần **lọt qua khe** mà không bị bắt. Ở mắt người, **lớp tối phía sau** nuốt luôn phần ấy.', 'Some **slips through** uncaught. In a human eye, a **dark layer behind** swallows it.') },
              { svg: figMirror, alt: q('Mắt mèo: lớp gương phía sau.', 'Cat eye: a mirror layer behind.'), text: q('Mèo có **màng phản quang**, như **tấm gương**. Nó dội ánh sáng lại cho tế bào que **bắt lần nữa**.', 'Cats have a **tapetum lucidum**, like a **mirror**. It sends light back so rods can **catch it again**.') }
          ] },
          { type: 'check', question: mc('b11mm-c1', 'predict',
            q('Nam cầm đèn sát trán, rọi mèo. Lan đứng cách Nam ba mét về bên trái, cũng nhìn mèo. Ai thấy mắt mèo sáng rõ hơn?', 'Nam holds a torch to the forehead and shines it at the cat. Lan stands three metres to the left, also watching. Who sees the eyes shine more?'),
            [
              [q('Lan, vì không bị chói', 'Lan, who is not dazzled'), q('Ánh sáng dội ra đi về hướng nào?', 'Which way does the returning light go?')],
              [q('Nam, vì ánh sáng dội về phía đèn', 'Nam, as light returns towards the torch'), q('Mắt Nam nằm ngay trên đường về ấy.', 'Nam’s eyes are right on that return path.'), true],
              [q('Hai bạn thấy y nhau', 'Both see just the same'), q('Ánh sáng dội về có toả đều khắp phòng không?', 'Does the returning light fill the room evenly?')],
              [q('Ai cho mèo ăn sáng nay thì mèo nháy mắt với người đó để cảm ơn', 'Whoever fed it this morning gets a grateful wink'), q('Ánh sáng có biết ai cho ăn không?', 'Does light know who served breakfast?')]
            ],
            q('Tài xế thấy mắt thú bên đường cũng vậy: đèn xe nằm gần tầm mắt của họ.', 'Drivers spot animals by the road the same way: the headlights are near their line of sight.'),
            { svg: figC1, alt: q('Con mèo.', 'A cat.') }) },
          { type: 'chain', title: q('Mắt để săn đêm', 'Eyes for night hunting'), items: [
              { svg: figRods, alt: q('Nhiều que, ít nón.', 'Many rods, few cones.'), text: q('Võng mạc mèo có **rất nhiều tế bào que**, **ít tế bào nón**. Nên nhìn đêm giỏi mà **thấy ít màu**.', 'A cat’s retina has **many rods** and **few cones**: good at night, but it **sees fewer colours**.') },
              { svg: figPupil, alt: q('Con ngươi khe và con ngươi tròn.', 'Slit pupil and round pupil.'), text: q('**Con ngươi** mèo đổi cỡ rất nhiều: ban đêm **mở tròn thật to**, ban ngày **nhỏ hẳn lại**.', 'A cat’s **pupils** change size a lot: **wide and round** by night, **much smaller** by day.') },
              { svg: figPrice, alt: q('Con mèo.', 'A cat.'), text: q('Đổi lại, mèo **nhìn chi tiết kém** hơn người. Mắt nào cũng có **chỗ được, chỗ mất**.', 'In return, cats **see detail less well** than we do. Every eye has its **gains and losses**.') }
          ] },
          { type: 'check', question: mc('b11mm-c2', 'explain',
            q('Ban ngày, đủ sáng, mèo vẫn nhìn chữ và chi tiết nhỏ kém hơn con. Một lí do nằm ở phía sau võng mạc. Đó là gì?', 'In good daylight a cat still sees fine detail less well than you. One reason lies behind its retina. What is it?'),
            [
              [q('Sau võng mạc có tóc', 'There is hair behind it'), q('Tóc mọc trong mắt được không?', 'Can hair grow inside an eye?')],
              [q('Mèo chưa đi học nên không biết chữ', 'Cats have not been to school'), q('Đề nói cả chi tiết nhỏ, không chỉ chữ?', 'What about small details, not just letters?')],
              [q('Tia dội về bị lệch chút ít, làm nhoè hình', 'Returning rays land slightly off and smear the image'), q('Tia lượt về không rơi đúng chỗ của lượt đi.', 'On the way back, light misses its first spot.'), true],
              [q('Phía sau có con chuột nhỏ chạy qua chạy lại làm mèo mất tập trung cả ngày', 'A tiny mouse runs about back there and distracts the cat all day'), q('Con chuột ăn gì trong đó?', 'What would the mouse eat in there?')]
            ],
            q('Mèo cũng có ít tế bào nón hơn. Đổi độ nét lấy khả năng nhìn đêm: hợp với thú săn lúc chạng vạng.', 'Cats have fewer cones too. Trading sharpness for night sight suits a hunter at dusk.'),
            { svg: figC2, alt: q('Trang chữ.', 'A page of text.') }) },
          { type: 'chain', title: q('Gương quanh ta', 'Mirrors around us'), items: [
              { svg: figAnimals, alt: q('Mắt nhiều loài thú.', 'Eyes of many animals.'), text: q('**Chó, bò, nai, cá sấu** cũng có lớp gương. **Người và khỉ** thì **không**.', '**Dogs, cows, deer and crocodiles** have the layer too. **People and monkeys** do **not**.') },
              { svg: figRoad, alt: q('Đinh phản quang trên đường.', 'Reflecting road studs.'), text: q('**Đinh phản quang** trên đường dội **đèn xe** về phía tài xế. Áo phản quang cũng vậy.', '**Road studs** send **headlights** back to the driver. Reflective vests do the same.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ lớp gương phẳng. Thật ra nó gồm nhiều lớp tế bào, và màu dội ra khác nhau ở từng con vật.', 'We draw a flat mirror. It is really many layers of cells, and the colour differs from animal to animal.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ánh sáng từ đâu tới, và phần không bị bắt sẽ đi đâu?', 'Ask: where does the light come from, and where does the uncaught part go?') },
        keyPoints: [
          { svg: figMirror, alt: q('Lớp gương cho cơ hội thứ hai.', 'The mirror gives a second chance.'), text: q('Mắt không tự phát sáng.', 'The eyes make no light.') },
          { svg: figRods, alt: q('Nhiều que: giỏi nhìn đêm.', 'Many rods: good at night.'), text: q('Ít nón: ít màu.', 'Few cones: few colours.') },
          { svg: figPrice, alt: q('Được nhìn đêm, mất độ nét.', 'Night sight gained, sharpness lost.'), text: q('Mắt nào cũng có đánh đổi.', 'Every eye is a trade-off.') }
        ],
        links: [
          { lesson: 'b11-vision', note: q('Con đã biết tế bào que lo nhìn đêm, tế bào nón lo màu. Mắt mèo dùng chính hai loại ấy, thêm một tấm gương.', 'You know rods handle night and cones handle colour. Cat eyes use the same two, plus a mirror.') }
        ]
      },
      practice: {
        questions: [
          mc('b11mm-p1', 'find-error',
            q('Bạn nói: “Mèo nhìn rõ mọi thứ, kể cả khi tối đen không chút ánh sáng.” Nhầm ở đâu?', 'A friend says, “Cats see everything, even in pitch dark with no light at all.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tế bào que cần gì để làm việc?', 'What do rods need in order to work?')],
              [q('Phải nói là mèo mù ban đêm', 'It should say cats are blind at night'), q('Ban đêm mèo bắt chuột bằng cách nào?', 'How do cats catch mice at night?')],
              [q('Phải nói là mèo có công tắc đèn dưới cằm, gãi đúng chỗ là bật', 'It should say cats have a light switch under the chin that a scratch turns on'), q('Con đã tìm thấy công tắc ấy chưa?', 'Have you ever found that switch?')],
              [q('Không có ánh sáng thì không mắt nào thấy được', 'With no light, no eye can see'), q('Mèo giỏi ở chỗ chỉ cần rất ít ánh sáng.', 'A cat’s gift is needing very little.'), true]
            ],
            q('Trong tối đen, mèo dò đường bằng ria, tai và mũi.', 'In pitch dark a cat finds its way by whiskers, ears and nose.'),
            { svg: figP1, alt: q('Bóng tối.', 'Darkness.') }),
          mc('b11mm-p2', 'what-if',
            q('Giả sử mắt người cũng có lớp gương như mèo. Cuộc sống sẽ khác thế nào?', 'Suppose human eyes had a mirror layer like a cat’s. How would life differ?'),
            [
              [q('Mắt nhìn xuyên được tường', 'We could see through walls'), q('Ánh sáng có đi qua tường tới mắt không?', 'Does light pass through walls to the eye?')],
              [q('Không khác gì', 'No different'), q('Ánh sáng lọt qua lần đầu sẽ đi đâu?', 'Where would the missed light go?')],
              [q('Đi đêm dễ hơn, đọc chữ nhỏ khó hơn', 'Easier walks at night, harder small print'), q('Được cái này thì mất cái kia.', 'You gain one thing and lose another.'), true],
              [q('Tối nào cả nhà cũng nhìn nhau sáng rực, khỏi tốn tiền điện, học bài bằng mắt em bé', 'Families would glow at each other all night and do homework by the baby’s eyes'), q('Mắt có tự làm ra ánh sáng không?', 'Do eyes make light?')]
            ],
            q('Tổ tiên loài người hoạt động ban ngày nên mắt nét có lợi hơn.', 'Our ancestors were active by day, so sharp eyes paid off more.'),
            { svg: figP2, alt: q('Khuôn mặt người.', 'A human face.') }),
          mc('b11mm-p3', 'explain',
            q('Giữa trưa, con ngươi mèo khép lại thành một khe mảnh như sợi chỉ. Vì sao?', 'At noon a cat’s pupils close to slits as thin as thread. Why?'),
            [
              [q('Mèo buồn ngủ nên mắt híp', 'It is sleepy and squinting'), q('Con ngươi khép và mí mắt khép có giống nhau không?', 'Are closing pupils the same as closing lids?')],
              [q('Để che bớt sáng cho võng mạc rất nhạy', 'To shield a very sensitive retina'), q('Khe hẹp chặn được nhiều hơn lỗ tròn.', 'A slit can shut out more than a round hole.'), true],
              [q('Vì nắng làm mắt khô đi', 'The sun dries the eye out'), q('Vào nhà mát thì con ngươi có mở ra ngay không?', 'Does the pupil open again indoors?')],
              [q('Để nhìn cho giống con rắn', 'To look like a snake'), q('Mèo có biết mình trông giống ai không?', 'Does a cat know whom it resembles?')]
            ],
            q('Con ngươi tròn của người chỉ thu nhỏ được chừng mực. Khe của mèo thì khép gần kín.', 'A round human pupil can shrink just so far. A cat’s slit closes almost completely.'),
            { svg: figP3, alt: q('Mặt trời giữa trưa.', 'The midday sun.') }),
          {
            id: 'b11mm-p4', type: 'numeric', kind: 'compute',
            prompt: q('500 hạt ánh sáng tới võng mạc. Lượt đi bắt được 40%. Phần lọt qua dội về, lượt về lại bắt được 40% của phần ấy. Bắt được tất cả mấy hạt?', '500 particles of light reach a retina. It catches 40% on the way in. The rest bounce back, and 40% of those are caught. How many are caught in all?'),
            figure: { svg: figP4, alt: q('Các tia sáng tới võng mạc.', 'Rays reaching the retina.') },
            answer: 320, tolerance: 0, unit: q('hạt', 'particles'),
            commonErrors: [
              { value: 200, feedback: q('Đó là lượt đi. Còn lượt về?', 'That is the way in. What about the way back?') },
              { value: 400, feedback: q('Lượt về có còn đủ như lượt đi không?', 'Are there as many left for the way back?') }
            ],
            wrongFeedback: q('Tính số bắt được lượt đi, rồi số còn lại.', 'Work out the first catch, then what remains.'),
            hint: q('Lấy phần trăm của số còn lại, rồi cộng hai lượt.', 'Take the percentage of the rest, then add both.'),
            explain: q('Đây là số ví dụ. Với mèo thật, có tài liệu ghi lớp gương làm mắt nhạy thêm khoảng bốn phần mười.', 'These are example numbers. For real cats, one source says the layer makes eyes about four tenths more sensitive.')
          },
          {
            id: 'b11mm-p5', type: 'order', kind: 'predict',
            prompt: q('Từ đèn pin tới hai đốm sáng: xếp thứ tự.', 'From torch to two bright dots: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh đèn chui qua con ngươi', 'Torchlight enters the pupil') },
              { text: q('Đi qua võng mạc, một phần bị bắt lại', 'It crosses the retina and some is caught') },
              { text: q('Phần còn lại đụng lớp gương, quay đầu', 'The rest hits the mirror layer and turns back') },
              { text: q('Ánh sáng ra khỏi mắt mèo, tới mắt con', 'Light leaves the cat’s eye and reaches yours') }
            ],
            wrongFeedback: q('Cửa vào của mắt là gì?', 'What is the eye’s way in?'),
            hint: q('Cửa, lưới, gương, rồi ra.', 'Door, net, mirror, then out.'),
            explain: q('Trên đường về, ánh sáng đi qua võng mạc lần nữa. Đó là cơ hội thứ hai.', 'On the way out, light crosses the retina again. That is the second chance.')
          },
          mc('b11mm-p6', 'compute',
            q('Trong tối, con ngươi mèo rộng 12 mm, của con rộng 8 mm. Coi cả hai là hình tròn. Con ngươi mèo có diện tích gấp mấy lần?', 'In the dark a cat’s pupil is 12 mm wide and yours is 8 mm. Treat both as circles. How many times the area is the cat’s?'),
            [
              [q('2,25 lần', '2.25 times'), q('Tỉ số bề rộng phải bình phương lên.', 'The ratio of widths must be squared.'), true],
              [q('1,5 lần', '1.5 times'), q('Đó là tỉ số bề rộng. Diện tích đi theo bề rộng thế nào?', 'That compares widths. How does area follow width?')],
              [q('4 lần', '4 times'), q('Con trừ hai số. Câu hỏi là hơn bao nhiêu hay gấp mấy?', 'You subtracted. Is it how much more, or how many times?')],
              [q('20 lần', '20 times'), q('Con cộng hai bề rộng. Tổng ấy nói lên điều gì?', 'You added the widths. What would that sum mean?')]
            ],
            q('Cửa rộng hơn, nhiều tế bào que hơn, lại có gương phía sau: ba thứ cộng lại.', 'A wider door, more rods and a mirror behind: three things working together.'),
            { svg: figP6, alt: q('Hai con ngươi khác cỡ.', 'Two pupils of different size.') })
        ]
      },
      apply: {
        intro: q('Đốm trắng trong ảnh em bé, nắp nồi sau cây nến, và bút laser.', 'A white spot in a baby photo, a pot lid behind a candle, and a laser pen.'),
        questions: [
          mc('b11mm-a1', 'real-world',
            q('Coi ảnh chụp có đèn flash, con thấy một mắt em bé đỏ, mắt kia lần nào cũng hiện đốm trắng trong con ngươi. Con làm gì?', 'In flash photos one of the baby’s eyes looks red, but the other shows a white spot in the pupil every time. What do you do?'),
            [
              [q('Cho ba mẹ coi ảnh, nhờ đưa em đi khám mắt ngay', 'Show your parents and ask for an eye check right away'), q('Lần nào cũng hiện thì phải khám. Có bệnh mắt nặng cần chữa sớm.', 'If it shows every time, it must be checked. Some serious eye illnesses need early care.'), true],
              [q('Xoá mấy tấm ảnh xấu đó', 'Delete the bad photos'), q('Xoá ảnh rồi thì mắt em có thay đổi không?', 'Does deleting photos change the eye?')],
              [q('Tô đỏ mắt kia cho đều', 'Colour the other one red to match'), q('Tô lên ảnh thì ai biết mà giúp em?', 'If you paint over it, who will know to help?')],
              [q('Khoe cả xóm em mình là siêu anh hùng mèo, tối nay sẽ đi tuần tra trên mái nhà', 'Tell the street the baby is a cat superhero who patrols the roofs tonight'), q('Em có tự leo lên mái nhà được không?', 'Can the baby climb a roof?')]
            ],
            q('Người không có lớp gương. Mắt đỏ trong ảnh là màu của lớp nhiều mạch máu phía sau.', 'People have no mirror layer. Red in photos is the colour of the blood-rich layer behind.'),
            { svg: figA1, alt: q('Ảnh em bé.', 'A photo of a baby.') }),
          mc('b11mm-a2', 'connect',
            q('Cúp điện, bà thắp nến rồi dựng cái nắp nồi bóng loáng phía sau. Bàn ăn sáng hơn hẳn mà vẫn một cây nến. Giống điều gì trong bài?', 'In a power cut Grandma lights a candle and stands a shiny pot lid behind it. The table is far brighter with the same candle. What in the lesson is this like?'),
            [
              [q('Con ngươi khép thành khe', 'Pupils closing to slits'), q('Cái nắp nồi có che bớt sáng không?', 'Does the lid block light from the table?')],
              [q('Mèo thấy ít màu', 'Cats seeing fewer colours'), q('Bàn ăn có mất màu không?', 'Did the table lose its colours?')],
              [q('Nhiều tế bào que', 'Having many rods'), q('Bà có thắp thêm cây nến nào không?', 'Did Grandma light more candles?')],
              [q('Đón phần sáng sắp mất rồi gửi trở lại', 'Catching light about to be lost and sending it back'), q('Không thêm nguồn sáng, chỉ bớt phí.', 'No new light, just less waste.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nắp nồi soi sáng cái bàn, còn gương trong mắt soi lại chính tế bào que.', 'The picture breaks at one point: the lid lights a table; the eye’s mirror lights its own rods.'),
            { svg: figA2, alt: q('Cây nến và tấm phản chiếu.', 'A candle and a reflector.') }),
          {
            id: 'b11mm-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thích coi mắt mèo sáng, cứ dí đèn flash và bút laser vào mặt nó mỗi tối. Con nói gì?', 'A friend loves the glow and keeps pointing a phone flash and a laser pen at the cat’s face every night. What do you say?'),
            figure: { svg: figA3, alt: q('Đèn chiếu mạnh.', 'A strong light.') },
            points: [
              q('Laser và đèn mạnh có thể làm hỏng mắt mèo, mắt người.', 'Lasers and strong lights can harm eyes, a cat’s or ours.'),
              q('Mèo bị chói sẽ sợ, có thể cào cắn.', 'A dazzled cat is scared and may scratch or bite.'),
              q('Muốn coi thì rọi xuống sàn, đèn yếu, một chút thôi.', 'To see it, use a weak light on the floor, just briefly.')
            ],
            model: q('Con nói: “Thôi bạn ơi, mắt nó nhạy hơn mắt mình nhiều.” Laser có thể đốt hỏng võng mạc, không chữa được, mà lỡ quơ trúng mắt mình cũng vậy. Mèo sợ thì nó cào. Mình rọi đèn yếu xuống sàn một chút thôi, thấy hai đốm là tắt, rồi cho nó ăn.', 'I say, “Please stop. Its eyes are far more sensitive than ours.” A laser can burn the retina for good, and ours too if it swings round. A scared cat scratches. Let us shine a weak light on the floor, see the two dots, turn it off and feed it.'),
            explain: q('Tò mò thì tốt. Tò mò mà không làm đau ai thì tốt hơn.', 'Curiosity is good. Curiosity that hurts nobody is better.')
          }
        ],
        mission: q('Buổi tối, đặt đèn pin yếu cạnh má, rọi vào miếng phản quang trên cặp hay giày. Rồi đưa đèn ra xa sang một bên. Đoán trước lúc nào miếng ấy sáng hơn. Giống mắt mèo ở chỗ nào?', 'In the evening hold a weak torch by your cheek and shine it on a reflector on a bag or shoe. Then move the torch far to one side. Guess first when it looks brighter. How is this like a cat’s eye?')
      },
      review: {
        cards: [
          { id: 'b11mm-r1', front: q('Mắt mèo có tự phát sáng không?', 'Do cat eyes make light?'), back: q('Không, chỉ dội ánh sáng lại.', 'No, they just send light back.') },
          { id: 'b11mm-r2', front: q('Lớp gương nằm ở đâu?', 'Where is the mirror layer?'), back: q('Phía sau võng mạc.', 'Behind the retina.') },
          { id: 'b11mm-r3', front: q('Lớp gương giúp gì?', 'What does it do?'), back: q('Cho tế bào que bắt sáng lần nữa.', 'Gives rods a second catch.') },
          { id: 'b11mm-r4', front: q('Mèo mất gì để đổi lấy?', 'What does the cat give up?'), back: q('Hình kém nét, ít màu.', 'Sharpness and some colour.') },
          { id: 'b11mm-r5', front: q('Đốm trắng trong mắt trên ảnh thì sao?', 'A white spot in an eye in photos?'), back: q('Báo ba mẹ, đi khám mắt ngay.', 'Tell parents and see a doctor right away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
