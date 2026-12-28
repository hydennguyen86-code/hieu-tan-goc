/* Lesson: c10-electron-balance — Cân bằng phản ứng oxi hoá – khử bằng electron (Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-electron-balance/electron-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', E = '#60a5fa';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function lab(x, y, s, c, z) { return KL.svg.t(x, y, s, s, { size: z || 24, weight: 800, fill: c || INK }); }
  function lace(x, c) { var s = '', i, a; for (i = 0; i < 9; i++) { a = Math.PI * (0.1 + 0.8 * i / 8); s += ball(Math.round(x + 34 * Math.cos(a)), Math.round(34 + 46 * Math.sin(a)), 5, c); } return s + ball(x, 92, 8, c); }
  function pot(x) { return rect(x - 32, 50, 64, 46, '#cbd5e1', 6) + path('M' + (x - 42) + ',62 H' + (x - 34) + ' M' + (x + 34) + ',62 H' + (x + 42), INK, 5) + path('M' + (x - 14) + ',40 Q' + (x - 8) + ',34 ' + (x - 14) + ',26 M' + (x + 10) + ',40 Q' + (x + 16) + ',34 ' + (x + 10) + ',26', GY, 3); }
  function meter(x) { return rect(x - 20, 40, 40, 58, '#1e293b', 8) + rect(x - 13, 50, 26, 16, '#bbf7d0', 2) + rect(x - 8, 26, 16, 13, '#fff', 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(lace(92, '#334155') + sep(144) + pot(200) + sep(254) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRules = centred(lab(78, 74, 'Ag', INK) + lab(78, 100, '0', GN) + sep(114) + lab(162, 74, 'H₂O', INK) + lab(148, 42, '+1', RD, 21) + lab(182, 42, '−2', BL, 21), 72);
  var figTrack = centred(lab(88, 74, 'Ag₂S', INK) + lab(76, 42, '+1', RD, 21) + arr(128, 160, 66, INK) + lab(192, 74, 'Ag', INK) + lab(192, 42, '0', GN, 21), 66);
  var figExcept = centred(lab(84, 74, 'H₂O₂', INK) + lab(100, 42, '−1', OR, 21) + sep(134) + path('M168,96 Q156,64 168,34 M184,96 Q172,64 184,34', INK, 5) + arr(198, 226, 64, INK) + path('M248,96 Q236,64 248,34 M264,96 Q252,64 264,34', '#facc15', 5), 38);

  /* learning part 2 */
  var figHalf = centred(ball(78, 64, 22, '#e2e8f0') + arr(108, 130, 64, INK) + ball(148, 42, 7, E) + ball(148, 64, 7, E) + ball(148, 86, 7, E) + sep(174) + ball(202, 64, 7, E) + arr(216, 238, 64, INK) + ball(266, 64, 18, '#fde68a'), 30);
  var figMatch = centred(ball(78, 64, 22, '#e2e8f0') + arr(108, 146, 34, INK) + arr(108, 146, 64, INK) + arr(108, 146, 94, INK) + ball(170, 34, 12, '#fde68a') + ball(170, 64, 12, '#fde68a') + ball(170, 94, 12, '#fde68a'), 81);
  var figFinish = centred(rect(54, 36, 52, 60, '#fff', 4) + path('M64,52 H96 M64,66 H96 M64,80 H84', GY, 4) + sep(126) + lab(158, 74, 'H', INK, 30) + lab(196, 74, 'O', INK, 30) + sep(224) + path('M244,66 L256,80 L280,48', GN, 7), 32);

  /* learning part 3 */
  var figBreath = centred(path('M52,56 Q64,48 76,56 Q88,64 100,56 M52,76 Q64,68 76,76 Q88,84 100,76', GY, 4) + sep(118) + meter(156) + sep(196) + ball(222, 64, 7, E) + ball(244, 64, 7, E) + ball(266, 64, 7, E) + ball(288, 64, 7, E), 27);
  var figTube = centred(rect(58, 52, 60, 24, '#fb923c', 10) + arr(132, 158, 64, INK) + rect(172, 52, 60, 24, '#4ade80', 10), 55);

  /* questions */
  var figC1 = card(rect(64, 44, 44, 52, '#dbeafe', 5) + ball(78, 66, 5, '#fff') + ball(94, 78, 5, '#fff') + ball(88, 32, 6, '#fff') + sep(132) + big(268, 84, '?', RED, 54), 126);
  var figC2 = card(ball(64, 50, 7, E) + ball(86, 50, 7, E) + ball(64, 76, 7, E) + ball(86, 76, 7, E) + sep(110) + ball(134, 50, 7, '#fff') + ball(156, 50, 7, '#fff') + ball(178, 50, 7, '#fff') + ball(134, 76, 7, '#fff') + ball(156, 76, 7, '#fff') + ball(178, 76, 7, '#fff') + sep(202) + big(300, 84, '?', RED, 54), 126);
  var figP1 = card(rect(60, 32, 60, 64, '#fff', 4) + path('M70,50 H110 M70,66 H110 M70,82 H94', GY, 4) + sep(142) + big(272, 84, '?', RED, 54), 126);
  var figP2 = card('<ellipse cx="90" cy="72" rx="40" ry="18" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + sep(148) + big(276, 84, '?', RED, 54), 126);
  var figP3 = card(path('M66,96 Q54,64 66,34 M82,96 Q70,64 82,34 M98,96 Q86,64 98,34', INK, 5) + sep(122) + rect(146, 50, 30, 46, '#e0f2fe', 5) + rect(153, 34, 16, 13, INK, 2) + sep(200) + big(300, 84, '?', RED, 54), 126);
  var figP4 = card(meter(84) + sep(126) + rect(148, 52, 56, 24, '#fb923c', 10) + sep(226) + big(310, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(lace(92, '#334155') + sep(146) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(lace(92, '#334155') + sep(144) + rect(170, 34, 14, 48, '#fff', 7) + ball(177, 88, 10, RD) + sep(212) + big(306, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 44, 22, 22, '#f9a8d4', 2) + rect(82, 44, 22, 22, '#f9a8d4', 2) + rect(69, 70, 22, 22, '#f9a8d4', 2) + sep(126) + ball(158, 50, 12, '#fed7aa') + rect(144, 66, 28, 30, '#bfdbfe', 8) + sep(196) + big(298, 84, '?', RED, 54), 126);
  var figA3 = card(rect(58, 44, 34, 50, '#fde68a', 4) + path('M93,56 H106 V82 H93', INK, 4) + sep(126) + meter(162) + sep(200) + big(300, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(78, 64, 20, '#e2e8f0') + arr(106, 126, 64, INK) + ball(142, 64, 8, E) + arr(156, 176, 64, INK) + ball(204, 64, 20, '#fde68a'), 59);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-electron-balance',
    version: 1,
    minutes: 45,
    summary: q('Tìm nguyên tố đổi số oxi hoá, nhân cho electron cho bằng electron nhận, rồi mới đặt hệ số.', 'Find which elements change number, multiply until electrons given equal electrons taken, then put in the coefficients.'),
    terms: [q('số oxi hoá', 'oxidation number'), q('thăng bằng electron', 'electron balance'), q('chất khử', 'reducing agent'), q('chất oxi hoá', 'oxidising agent')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Manabie Vietnam', verified: '2026-12-27', title: q('Máy đo nồng độ cồn hoạt động ra sao?', 'How does a breath meter work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-XjvL_2bGXQ' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Máy thổi nồng độ cồn chạy thế nào? (tiếng Anh)', 'How do breathalyzers work?'), url: 'https://www.youtube.com/watch?v=rvVzlg26bCM' }
    ],
    steps: {
      hook: {
        scenario: q('Sợi dây bạc để lâu bị đen. Mẹ lót giấy nhôm vào tô, đặt dây lên, rắc muối nở, chế nước nóng. Vài phút sau dây sáng lại, mẹ không hề chà.', 'A silver chain left for long has gone black. Mum lines a bowl with foil, lays the chain on it, adds baking soda and hot water. Minutes later it shines, and she never rubbed it.'),
        prompt: q('Lớp đen đã đi đâu?', 'Where did the black layer go?'),
        figure: { svg: figHook, alt: q('Dây bạc đen và cái nồi nước nóng.', 'A black silver chain and a pot of hot water.') },
        options: [
          { text: q('Nước nóng làm nó tan ra', 'The hot water dissolved it') },
          { text: q('Muối nở mài nó đi', 'The baking soda ground it off') },
          { text: q('Lưu huỳnh bỏ bạc, bạc ở lại trên dây', 'Its sulfur left and the silver stayed') }
        ],
        answer: 2,
        reveal: q('Lớp đen là Ag₂S, bạc đang giữ lưu huỳnh. Nhôm dễ cho electron hơn bạc nhiều. Nhôm nhả electron, bạc nhận lại và trở thành kim loại sáng ngay trên dây. Lưu huỳnh rời đi, vì vậy nước có mùi trứng thối nhẹ.', 'The black layer is Ag₂S: silver holding on to sulfur. Aluminium gives electrons far more easily than silver. It lets them go, silver takes them back and becomes shiny metal right on the chain. The sulfur leaves, which is why the water smells faintly of rotten egg.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-electron-balance/electron-lab',
        tasks: [
          { id: 'c10ox-t1', auto: true, text: q('Mở Ai cho, ai nhận. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gives, who takes. Get 4 cases right on the first guess.') },
          { id: 'c10ox-t2', auto: true, text: q('Mở Ghép cho vừa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Make it fit. Get 4 cases right on the first guess.') },
          { id: 'c10ox-t3', auto: false, text: q('Tìm trong nhà một món bằng kim loại đã đổi màu. Nó đã mất hay được electron? Kể rồi đánh dấu.', 'Find a metal thing at home that has changed colour. Did it lose or gain electrons? Say it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai đang đổi số', 'Who is changing number'), items: [
              { svg: figRules, alt: q('Ag có số 0; trong nước, H là +1 và O là −2.', 'Ag has number 0; in water H is +1 and O is −2.'), text: q('Đơn chất: **0**. Trong hợp chất, H thường **+1**, O thường **−2**, cộng tất cả lại bằng **0**.', 'A pure element: **0**. In compounds H is usually **+1**, O usually **−2**, and everything adds up to **0**.') },
              { svg: figTrack, alt: q('Ag trong Ag₂S là +1, sau đó là 0.', 'Ag in Ag₂S is +1, later 0.'), text: q('So trước và sau mũi tên. Số **tăng** là đã **cho** electron, số **giảm** là đã **nhận**.', 'Compare before and after the arrow. A **rise** means electrons were **given**; a **drop** means they were **taken**.') },
              { svg: figExcept, alt: q('Trong H₂O₂, O là −1; tóc đen thành vàng.', 'In H₂O₂, O is −1; black hair turns blond.'), text: q('Có ngoại lệ: trong **H₂O₂**, O chỉ **−1**. Nó còn muốn nhận thêm, nên lấy electron của **chất màu**.', 'An exception: in **H₂O₂**, O is just **−1**. It still wants more, so it takes electrons from **pigments**.') }
          ] },
          { type: 'check', question: mc('c10ox-c1', 'predict',
            q('Đổ giấm vào muối nở thì sủi bọt CO₂ ào ào. Trong đó có nguyên tử nào trao electron cho nhau không?', 'Pour vinegar on baking soda and CO₂ foams up. Do any atoms hand over electrons here?'),
            [
              [q('Có, vì hễ sủi bọt khí là có trao electron', 'Yes, since any fizzing means electrons are traded'), q('Mở nắp chai nước ngọt cũng sủi. Ở đó có chất mới không?', 'Opening a soft drink fizzes too. Is anything new made?')],
              [q('Không, vì chẳng nguyên tố nào đổi số cả', 'No, as no element changes its number'), q('C của muối nở vẫn là +4 trong CO₂, O và H cũng y nguyên.', 'The C of baking soda is still +4 in CO₂; O and H are unchanged too.'), true],
              [q('Có, carbon cho electron rồi mới bay lên', 'Yes, carbon gives electrons and then floats up'), q('Con tính số của C trong hai chất xem có khác không?', 'Work out the number of C in both. Does it differ?')],
              [q('Không, vì trong giấm đâu có electron', 'No, since vinegar has no electrons'), q('Có nguyên tử nào mà không có electron không?', 'Is there an atom without electrons?')]
            ],
            q('Sủi bọt, đổi màu, toả nhiệt chưa đủ để kết luận. Chỉ có số oxi hoá mới nói chắc được.', 'Fizzing, colour changes or heat are not enough to tell. The oxidation numbers are what settle it.'),
            { svg: figC1, alt: q('Cốc sủi bọt.', 'A fizzing glass.') }) },
          { type: 'chain', title: q('Cho bao nhiêu, nhận bấy nhiêu', 'Given equals taken'), items: [
              { svg: figHalf, alt: q('Nhôm nhả ba electron; bạc đón một.', 'Aluminium drops three electrons; silver catches a single one.'), text: q('Tách làm hai: **nửa cho** Al → Al³⁺ + 3e và **nửa nhận** Ag⁺ + 1e → Ag.', 'Split it in two: the **giving half** Al → Al³⁺ + 3e and the **taking half** Ag⁺ + 1e → Ag.') },
              { svg: figMatch, alt: q('Một nhôm nối tới ba bạc.', 'A single aluminium linked to three silvers.'), text: q('Nhân mỗi nửa cho tới khi electron **bằng nhau**: 1 Al đi với **3** Ag⁺.', 'Multiply each half until the electrons are **equal**: 1 Al goes with **3** Ag⁺.') },
              { svg: figFinish, alt: q('Tờ giấy, chữ H và O, dấu tích.', 'A sheet, the letters H and O, a tick.'), text: q('Đưa hệ số vào phương trình. Rồi đếm chất **không đổi số**, cuối cùng mới tới **H và O**.', 'Put the coefficients in. Then count what **does not change**, and leave **H and O** until last.') }
          ] },
          { type: 'check', question: mc('c10ox-c2', 'explain',
            q('Bạn Nam cân bằng xong thì thấy bên cho mất bốn electron, bên nhận được sáu. Nam nên nghĩ gì?', 'Nam finishes balancing and finds four electrons given but six taken. What should Nam conclude?'),
            [
              [q('Hai electron dư là do oxygen trong không khí cho', 'The other two came from oxygen in the air'), q('Có oxygen nào được viết trong phương trình không?', 'Is any oxygen written in the equation?')],
              [q('Bình thường, electron nhỏ quá nên khỏi đếm', 'That is fine, electrons are too small to count'), q('Nhỏ, nhưng thiếu thì điện tích có khớp không?', 'Small, yes, but would the charge still match?')],
              [q('Có chỗ tính nhầm, phải nhân lại hai nửa', 'There is a slip; multiply the halves again'), q('Electron không tự sinh ra, cũng không tự mất.', 'Electrons are neither created nor lost.'), true],
              [q('Phản ứng này toả thêm điện ra ngoài', 'This reaction pours extra electricity out'), q('Bên nhận nhiều hơn bên cho. Thừa hay thiếu electron?', 'More taken than given: a surplus or a shortage?')]
            ],
            q('Số chung nhỏ nhất của 4 và 6 là 12: nửa cho nhân 3, nửa nhận nhân 2. Bội chung nhỏ nhất hồi lớp 6 nay có việc làm.', 'The smallest shared number of 4 and 6 is 12: the giving half times 3, the taking half times 2. The least common multiple from grade 6 finds a job.'),
            { svg: figC2, alt: q('Bốn electron và sáu chỗ trống.', 'Four electrons and six empty places.') }) },
          { type: 'chain', title: q('Đếm electron để đo', 'Counting electrons to measure'), items: [
              { svg: figBreath, alt: q('Hơi thở vào máy; bốn electron chạy ra.', 'Breath enters a meter; four electrons run out.'), text: q('Máy thổi cồn là một **pin nhỏ**: mỗi phân tử cồn nhả **4 electron**. Dòng điện càng lớn, cồn càng nhiều.', 'A breath meter is a **tiny cell**: each alcohol molecule drops **4 electrons**. More current means more alcohol.') },
              { svg: figTube, alt: q('Ống da cam đổi sang xanh lục.', 'An orange tube turns green.'), text: q('Kiểu cũ là ống **da cam** Cr₂O₇²⁻. Nhận electron của cồn, nó thành Cr³⁺ **xanh lục**.', 'The old kind was an **orange** Cr₂O₇²⁻ tube. Taking electrons from alcohol, it becomes **green** Cr³⁺.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Số oxi hoá là số quy ước để đếm. Trong Ag₂S hay H₂O, electron vẫn dùng chung một phần, không đi hẳn.', 'Oxidation numbers are a counting rule. In Ag₂S or H₂O the electrons are still partly shared, not fully gone.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ai đổi số, đổi bao nhiêu, và cho đã bằng nhận chưa?', 'Ask: who changed number, by how much, and does given equal taken?') },
        keyPoints: [
          { svg: figTrack, alt: q('Số của Ag đi từ +1 về 0.', 'Ag goes from +1 to 0.'), text: q('Tăng là cho, giảm là nhận.', 'Up means gave, down means took.') },
          { svg: figMatch, alt: q('Một nhôm nối tới ba bạc.', 'A single aluminium and three silvers.'), text: q('Nhân cho electron bằng nhau.', 'Multiply until electrons are equal.') },
          { svg: figBreath, alt: q('Máy đo cồn và electron.', 'A breath meter and electrons.'), text: q('Đếm electron là đo được chất.', 'Count electrons to measure a substance.') }
        ],
        links: [
          { lesson: 'c10-redox', note: q('Con đã biết chất khử cho và chất oxi hoá nhận. Nay con dùng số electron ấy để cân bằng và để đo.', 'You know that a reducing agent gives and an oxidising agent takes. Now use those electrons to balance and to measure.') }
        ]
      },
      practice: {
        questions: [
          mc('c10ox-p1', 'find-error',
            q('Một bạn viết: “Fe + Ag⁺ → Fe²⁺ + Ag. Mỗi bên một sắt, một bạc, vậy là cân bằng rồi.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Fe + Ag⁺ → Fe²⁺ + Ag. An iron and a silver on each side, so it balances.” Where is the slip?'),
            [
              [q('Sắt không bao giờ phản ứng với ion bạc', 'Iron never reacts with silver ions'), q('Kim loại nào dễ cho electron hơn, sắt hay bạc?', 'Which gives electrons more easily, iron or silver?')],
              [q('Phải viết ion bạc ở bên phải mũi tên', 'The silver ion belongs on the right'), q('Chất ban đầu nằm bên nào của mũi tên?', 'On which side do the starting things go?')],
              [q('Thiếu oxygen thì không thành phản ứng', 'Without oxygen there is no reaction'), q('Trao electron có cần oxygen mới được không?', 'Does trading electrons need oxygen?')],
              [q('Điện tích lệch: sắt cho hai, bạc mới nhận một', 'Charges differ: iron gives two, silver takes one'), q('Phải có hai Ag⁺ thì mới nhận hết.', 'Two Ag⁺ are needed to take them all.'), true]
            ],
            q('Đúng phải là Fe + 2Ag⁺ → Fe²⁺ + 2Ag. Đếm nguyên tử xong, nhớ cộng điện tích hai bên: +2 và +2.', 'It should read Fe + 2Ag⁺ → Fe²⁺ + 2Ag. After counting atoms, add up the charge on each side: +2 and +2.'),
            { svg: figP1, alt: q('Tờ giấy viết phương trình.', 'A sheet with an equation.') }),
          mc('c10ox-p2', 'what-if',
            q('Nếu thay giấy nhôm bằng cái đĩa sứ, vẫn nước nóng và muối nở, thì dây bạc đen ra sao?', 'What if a china plate replaces the foil, with the same hot water and baking soda? What happens to the black silver?'),
            [
              [q('Sáng nhanh hơn, vì sứ vừa trắng vừa sạch', 'It shines sooner, as china is white and clean'), q('Màu của cái đĩa có chạy sang bạc được không?', 'Can the plate’s colour move to the silver?')],
              [q('Sáng như cũ, vì muối nở tự làm hết việc', 'It shines all the same; baking soda does it all'), q('Trong muối nở có ai sẵn lòng cho electron không?', 'Is anything in baking soda willing to give electrons?')],
              [q('Vẫn đen, vì không ai cho bạc electron', 'It stays black, as nothing gives it electrons'), q('Nhôm mới là bên cho.', 'The aluminium was the giver.'), true],
              [q('Đĩa sứ tan dần rồi bám vào dây bạc', 'The plate dissolves and coats the silver'), q('Rửa bát bằng nước nóng, đĩa có tan không?', 'Does a plate dissolve in hot dishwater?')]
            ],
            q('Dây còn phải chạm vào giấy nhôm, vì electron đi qua chỗ chạm. Muối nở và nước nóng giúp dọn lớp oxide trên nhôm và cho ion đi lại.', 'The silver must also touch the foil, since electrons cross where they touch. Baking soda and hot water strip the oxide off the foil and let ions move.'),
            { svg: figP2, alt: q('Một cái đĩa sứ.', 'A china plate.') }),
          mc('c10ox-p3', 'explain',
            q('Thợ bôi kem có H₂O₂ để tóc đen thành vàng. Vì sao tẩy xong tóc còn hay khô và dễ gãy?', 'A hairdresser uses a cream with H₂O₂ to turn black hair blond. Why is bleached hair often dry and brittle too?'),
            [
              [q('Vì hạt màu đen vốn là thứ keo giữ cho sợi tóc khỏi đứt', 'Because the black pigment was the glue that held each hair together'), q('Tóc bạc của ông bà có tự đứt hết không?', 'Does grandparents’ white hair all snap?')],
              [q('Vì chất ấy lấy electron của cả hạt màu lẫn protein trong tóc', 'Because it takes electrons from the pigment and the hair protein'), q('Nó đâu biết chọn, gặp ai cho được thì lấy.', 'It cannot choose; it takes from whatever will give.'), true],
              [q('Vì tóc vàng hút nắng nhiều hơn tóc đen nên khô rất nhanh', 'Because blond hair soaks up more sunlight and dries out fast'), q('Áo đen với áo vàng, áo nào nóng hơn ngoài nắng?', 'Black shirt or yellow shirt: which is hotter in the sun?')],
              [q('Vì kem lạnh làm nước trong sợi tóc đóng thành đá', 'Because the cold cream freezes the water inside each hair'), q('Trong tiệm có lạnh dưới 0 °C không?', 'Is the salon colder than 0 °C?')]
            ],
            q('Loại kem này đậm đặc hơn hẳn chai sát trùng, dễ làm bỏng da đầu và hại mắt. Trẻ em không tự tẩy tóc ở nhà.', 'That cream is far stronger than the bottle for cuts and can burn the scalp or harm the eyes. Children must not bleach hair at home.'),
            { svg: figP3, alt: q('Tóc đen và chai thuốc.', 'Black hair and a bottle.') }),
          {
            id: 'c10ox-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong ống thử hơi thở kiểu cũ, mỗi phân tử cồn cho 4 electron, mỗi ion Cr₂O₇²⁻ nhận 6 electron. Cần bao nhiêu phân tử cồn để dùng hết 8 ion ấy?', 'In an old breath tube each alcohol molecule gives 4 electrons and each Cr₂O₇²⁻ ion takes 6. How many alcohol molecules use up 8 such ions?'),
            figure: { svg: figP4, alt: q('Máy đo và ống màu da cam.', 'A meter and an orange tube.') },
            answer: 12, tolerance: 0, unit: q('phân tử', 'molecules'),
            commonErrors: [
              { value: 48, feedback: q('Đó là số electron phải có. Mỗi phân tử cồn góp được mấy?', 'That is how many electrons are needed. How many does each alcohol bring?') },
              { value: 32, feedback: q('Con nhân 8 với số của cồn. Mỗi ion Cr₂O₇²⁻ nhận mấy?', 'You multiplied 8 by the alcohol number. How many does each Cr₂O₇²⁻ take?') }
            ],
            wrongFeedback: q('Trước hết, tám ion ấy cần tất cả bao nhiêu electron?', 'First, how many electrons do the eight ions need in all?'),
            hint: q('8 × 6 = 48 electron.', '8 × 6 = 48 electrons.'),
            explain: q('8 × 6 = 48 electron, 48 : 4 = 12 phân tử cồn. Tỉ lệ rút gọn là 3 cồn với 2 ion, đúng như hệ số trong phương trình.', '8 × 6 = 48 electrons, 48 : 4 = 12 alcohol molecules. The simplest ratio is 3 alcohols to 2 ions, just as in the equation.')
          },
          {
            id: 'c10ox-p5', type: 'order', kind: 'predict',
            prompt: q('Cân bằng một phản ứng bằng electron. Xếp các bước cho đúng thứ tự.', 'Balance a reaction by electrons. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ghi số, tìm xem ai đổi số', 'Write the numbers and find who changes') },
              { text: q('Viết riêng phần cho và phần nhận', 'Write the giving and taking parts apart') },
              { text: q('Nhân để số electron khớp nhau', 'Multiply until the electrons match') },
              { text: q('Đặt hệ số, rồi soát H và O', 'Put in the coefficients, then check H and O') }
            ],
            wrongFeedback: q('Chưa biết ai đổi số thì có tách được phần cho, phần nhận không?', 'Can you split giving from taking before you know who changes?'),
            hint: q('Tìm ai đổi, tách hai phần, nhân cho khớp, đặt hệ số.', 'Find who changes, split, multiply, put in coefficients.'),
            explain: q('Soát lần cuối bằng oxygen: hai bên bằng nhau thì gần như chắc đúng, vì oxygen thường nằm ở nhiều chất nhất.', 'A last check with oxygen: if both sides match you are almost surely right, as oxygen tends to sit in the most compounds.')
          },
          mc('c10ox-p6', 'compute',
            q('Lớp đen trên dây bạc có 2,48 g Ag₂S (Ag = 108, S = 32). Làm sáng lại thì giữ được bao nhiêu gam bạc?', 'The black layer on a silver chain holds 2.48 g of Ag₂S (Ag = 108, S = 32). How many grams of silver are saved when it is made bright again?'),
            [
              [q('2,16 g', '2.16 g'), q('216 phần trong 248 phần là bạc.', '216 parts in 248 are silver.'), true],
              [q('1,08 g', '1.08 g'), q('Trong Ag₂S có mấy nguyên tử bạc?', 'How many silver atoms are in Ag₂S?')],
              [q('0,32 g', '0.32 g'), q('Đó là phần của nguyên tố nào?', 'Which element’s share is that?')],
              [q('2,80 g', '2.80 g'), q('Bỏ bớt lưu huỳnh đi mà lại nặng hơn sao?', 'Can it get heavier after losing its sulfur?')]
            ],
            q('Đánh bằng kem chà thì khác: lớp đen bị mài đi, bạc trong đó mất luôn. Chà mãi, hoa văn mỏng dần.', 'Rubbing with polish is different: the black layer is scraped off along with its silver. Rub for years and the pattern wears thin.'),
            { svg: figP6, alt: q('Sợi dây bạc đen.', 'A blackened silver chain.') })
        ]
      },
      apply: {
        intro: q('Sợi dây bạc của em, bao kẹo của lớp, và ly bia của chú.', 'A little sister’s chain, the class sweets, and an uncle’s beer.'),
        questions: [
          mc('c10ox-a1', 'real-world',
            q('Sợi dây bạc trên cổ em bị đen. Bà lo: “Bạc hút chất độc trong người ra đó, cháu ốm rồi!” Con nói gì với bà?', 'Your little sister’s silver chain has turned black. Grandma worries: “It is drawing poison out, she must be ill!” What do you tell her?'),
            [
              [q('Bạc gặp lưu huỳnh trong mồ hôi, không khí thì đen', 'Silver blackens when it meets sulfur in sweat and air'), q('Muốn biết em có ốm không thì đo nhiệt độ, xem em ăn ngủ ra sao.', 'To see if she is ill, take her temperature and watch how she eats and sleeps.'), true],
              [q('Bạc đen là do em nghịch bẩn, cứ đem vứt đi', 'It is just dirt from playing, so throw it away'), q('Dây ấy có làm sáng lại được không?', 'Can that chain be made bright again?')],
              [q('Phải đeo thêm một sợi nữa để hút cho hết', 'She needs another chain to draw it all out'), q('Nếu treo dây ngoài móc áo thì nó có đen không?', 'Would it blacken on a coat hook as well?')],
              [q('Bà đúng rồi, bạc thử được mọi bệnh', 'You are right, silver can test for any illness'), q('Có bệnh viện nào khám bằng dây bạc không?', 'Does any hospital test with a silver chain?')]
            ],
            q('Tắm suối khoáng nóng hay ăn trứng bằng thìa bạc cũng làm bạc đen rất nhanh. Còn trẻ nhỏ đeo dây ở cổ thì nên tháo ra lúc ngủ, kẻo bị siết.', 'A hot spring bath or eating eggs with a silver spoon blackens it fast too. As for small children, take neck chains off at bedtime, as they can tighten.'),
            { svg: figA1, alt: q('Dây bạc đen và nhiệt kế.', 'A black silver chain and a thermometer.') }),
          mc('c10ox-a2', 'connect',
            q('Kẹo đóng bao, mỗi bao ba hộp. Mỗi bạn được phát hai hộp. Lớp muốn mua sao cho không thừa hộp nào. Giống bước nào?', 'Sweets come in bags of three boxes. Each child gets two boxes. The class wants no box left over. Which step is that like?'),
            [
              [q('Ghi số oxi hoá lên từng nguyên tố', 'Writing a number over every element'), q('Trong chuyện kẹo, có ai đổi số không?', 'Does anyone change number in the sweets story?')],
              [q('Soát lại H và O sau cùng', 'Checking H and O at the very end'), q('Lớp đang mua hay đang kiểm lại?', 'Is the class buying or double-checking?')],
              [q('Nhìn màu ống để biết nồng độ cồn', 'Reading alcohol from a tube’s colour'), q('Trong chuyện này có gì đổi màu không?', 'Does anything change colour in this story?')],
              [q('Nhân hai phần cho electron khớp', 'Multiplying both parts to match electrons'), q('Số chung là 6: mua 2 bao, đủ cho 3 bạn.', 'The shared number is 6: 2 bags serve 3 children.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kẹo thừa thì để mai ăn, còn electron thì không được thừa một hạt nào.', 'The picture breaks at one point: spare sweets can wait until tomorrow, but not a single electron may be left over.'),
            { svg: figA2, alt: q('Mấy hộp kẹo và một bạn nhỏ.', 'Sweet boxes and a child.') }),
          {
            id: 'c10ox-a3', type: 'open', kind: 'explain',
            prompt: q('Chú uống hai ly bia, định lái xe về: “Nhai kẹo bạc hà là máy hết đo ra.” Con giải thích sao?', 'Your uncle has had two beers and plans to drive: “Chew a mint and the meter reads nothing.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Ly bia và máy đo hơi thở.', 'A beer and a breath meter.') },
            points: [
              q('Máy đếm electron từ cồn, không ngửi mùi.', 'The meter counts electrons from alcohol, not smells.'),
              q('Cồn từ máu qua phổi ra hơi thở.', 'Alcohol goes from blood to lungs to breath.'),
              q('Đã uống thì không lái xe.', 'After drinking, do not drive.')
            ],
            model: q('Kẹo chỉ đổi mùi, còn máy thì không ngửi. Nó cho cồn trong hơi thở nhả electron rồi đo dòng điện. Cồn ấy từ máu qua phổi ra, kẹo không chặn được. Mà cái nguy là chú phản xạ chậm, chứ không phải máy. Chú gọi xe hoặc ngủ lại nhé.', 'A mint just changes the smell, and the meter does not smell. It makes alcohol in your breath give up electrons and measures the current. That alcohol comes from the blood through the lungs; a mint cannot stop it. And the danger is your slow reactions, not the meter. Call a ride or stay the night.'),
            explain: q('Cà phê hay tắm nước lạnh cũng không làm cồn tan nhanh hơn; gan cần nhiều giờ. Người say gọi không tỉnh, thở chậm thì gọi 115.', 'Coffee or a cold shower will not clear alcohol faster; the liver needs hours. If a drunk person cannot be woken or breathes slowly, call 115.')
          }
        ],
        mission: q('Cùng người lớn làm sáng một món bạc trơn: lót giấy nhôm vào tô, đặt món đồ chạm vào nhôm, thêm một thìa muối nở, người lớn chế nước nóng. Mở cửa cho thoáng. Đừng làm với đồ gắn đá, ngọc trai hay đồ cổ.', 'With an adult, brighten a plain silver item: line a bowl with foil, lay the item touching it, add a spoon of baking soda, and let the adult pour hot water. Open a window. Do not try it with gems, pearls or antiques.')
      },
      review: {
        cards: [
          { id: 'c10ox-r1', front: q('Số oxi hoá tăng nghĩa là gì?', 'What does a rising oxidation number mean?'), back: q('Nguyên tố ấy đã cho electron.', 'That element gave electrons.') },
          { id: 'c10ox-r2', front: q('Khi cân bằng, hai số nào phải bằng nhau?', 'Which two numbers must match when balancing?'), back: q('Số electron cho và số electron nhận.', 'Electrons given and electrons taken.') },
          { id: 'c10ox-r3', front: q('Trong H₂O₂, oxygen có số mấy?', 'What is oxygen’s number in H₂O₂?'), back: q('Là −1, không phải −2.', 'It is −1, not −2.') },
          { id: 'c10ox-r4', front: q('Vì sao giấy nhôm làm bạc sáng lại?', 'Why does foil make silver shine again?'), back: q('Nhôm cho electron, bạc trong Ag₂S nhận lại.', 'Aluminium gives electrons and the silver in Ag₂S takes them.') },
          { id: 'c10ox-r5', front: q('Máy thổi cồn đo cái gì?', 'What does a breath meter measure?'), back: q('Dòng electron do cồn nhả ra.', 'The flow of electrons given by alcohol.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
