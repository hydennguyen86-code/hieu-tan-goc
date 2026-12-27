/* Lesson: b12-chromosome — Cấu trúc và chức năng của nhiễm sắc thể (Sinh học 12, Bài 7). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-chromosome/chromo-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', GR = '#16a34a';
  function ex(x, y, k, c) { return path('M' + (x - 22 * k) + ',' + (y - 44 * k) + ' Q' + (x + 6 * k) + ',' + y + ' ' + (x - 22 * k) + ',' + (y + 44 * k) + ' M' + (x + 22 * k) + ',' + (y - 44 * k) + ' Q' + (x - 6 * k) + ',' + y + ' ' + (x + 22 * k) + ',' + (y + 44 * k), c, 18 * k); }
  function bar(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y + h), c, 12); }
  function wave(x, w, y, c) { return path('M' + x + ',' + y + ' Q' + (x + w / 4) + ',' + (y - 22) + ' ' + (x + w / 2) + ',' + y + ' Q' + (x + w * 3 / 4) + ',' + (y + 22) + ' ' + (x + w) + ',' + y, c, 5); }
  function beads(x, n) { var s = path('M' + (x - 14) + ',62 H' + (x + (n - 1) * 26 + 14), BL, 5), i; for (i = 0; i < n; i += 1) s += dot(x + i * 26, 62, 10, '#fbbf24'); return s; }
  function thick(x) { var s = '', i; for (i = 0; i < 6; i += 1) s += dot(x + i * 13, i % 2 ? 72 : 52, 11, '#fbbf24'); return s; }

  function rice2(x) { return path('M' + x + ',104 V44 M' + x + ',62 L' + (x + 12) + ',46 M' + x + ',62 L' + (x - 12) + ',46 M' + x + ',82 L' + (x + 12) + ',66 M' + x + ',82 L' + (x - 12) + ',66', '#ca8a04', 5); }

  var figHook = card(wave(24, 130, 62, BL) + go(172, 62, 212, 62, INK) + dot(254, 62, 22, '#ddd6fe') + dot(254, 62, 5, '#7c3aed') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBeads = card(dot(56, 62, 26, '#fbbf24') + path('M28,48 Q56,74 84,48 M28,66 Q56,92 84,66', BL, 5) + sep(114) + beads(150, 9), 126);
  var figLevels = card(beads(36, 3) + go(114, 62, 144, 62, INK) + thick(172) + go(262, 62, 292, 62, INK) + ex(336, 62, 0.8, BL), 126);
  var figParts = card(ex(66, 62, 0.85, BL) + dot(66, 62, 9, '#fde047') + sep(124) + ex(196, 62, 0.85, BL) + dot(177, 24, 8, '#ef4444') + dot(215, 24, 8, '#ef4444') + dot(177, 100, 8, '#ef4444') + dot(215, 100, 8, '#ef4444') + sep(262) + wave(286, 90, 62, BL) + path('M312,46 H346', OR, 9), 126);

  /* learning part 2 */
  var figPair = card(man(48, 40) + bar(92, 36, 52, BL) + sep(124) + man(172, 40) + bar(216, 36, 52, OR) + sep(250) + bar(296, 36, 52, BL) + bar(328, 36, 52, OR), 126);
  var figSpecies = card(man(56, 40) + big(116, 74, '46', INK, 30) + sep(152) + dot(190, 62, 20, '#22c55e') + big(252, 74, '14', INK, 30) + sep(300) + rice2(330) + big(368, 74, '24', INK, 26), 126);
  var figSex = card(ex(70, 62, 0.75, OR) + ex(126, 62, 0.75, OR) + sep(186) + ex(238, 62, 0.75, OR) + ex(296, 72, 0.45, BL), 126);

  /* where you meet it */
  var figKaryo = card(bar(36, 22, 82, BL) + bar(56, 22, 82, OR) + bar(100, 34, 70, BL) + bar(120, 34, 70, OR) + bar(164, 50, 54, BL) + bar(184, 50, 54, OR) + bar(228, 66, 38, BL) + bar(248, 66, 38, OR) + sep(282) + man(332, 40), 126);
  var figTelo = card(bar(60, 24, 78, BL) + dot(60, 24, 8, '#ef4444') + dot(60, 102, 8, '#ef4444') + go(92, 62, 132, 62, INK) + bar(166, 32, 62, BL) + dot(166, 32, 6, '#ef4444') + dot(166, 94, 6, '#ef4444') + sep(212) + man(266, 40) + path('M296,54 V102', INK, 5) + path('M322,40 Q340,62 322,84', GREY, 5), 126);

  /* questions */
  var figC1 = card(ex(56, 62, 0.8, BL) + ex(116, 62, 0.8, OR) + sep(172) + wave(196, 92, 62, BL) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(bar(44, 36, 52, BL) + bar(70, 36, 52, OR) + sep(110) + dot(160, 62, 24, '#fde68a') + dot(216, 62, 10, '#e2e8f0') + path('M226,62 Q236,52 246,62 Q256,72 266,62', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(man(56, 40) + sep(98) + fish(156, 62, '#fbbf24') + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ex(62, 62, 0.85, BL) + path('M40,62 H84', RED, 6) + sep(124) + go(162, 48, 146, 26, INK) + go(196, 78, 212, 100, INK) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(beads(40, 4) + sep(148) + ex(196, 62, 0.85, BL) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rice2(56) + big(124, 74, '2n=24', INK, 24) + sep(184) + leaf(228, 62) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wave(24, 96, 62, BL) + go(136, 62, 172, 62, INK) + ex(208, 62, 0.7, BL) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(kid(56, 36, 0.95) + sep(102) + tile(126, 30, 100, 66, '#fff') + bar(148, 42, 42, BL) + bar(166, 42, 42, OR) + bar(196, 56, 28, BL) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M40,30 H120 M40,46 H120 M40,62 H120 M40,78 H120 M40,94 H120', OR, 6) + tile(26, 22, 14, 82, '#fcd9b6') + tile(120, 22, 14, 82, '#fcd9b6') + sep(166) + path('M196,62 Q216,36 236,62 Q256,88 276,62', OR, 6) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(kid(60, 36, 0.95) + sep(108) + kid(156, 36, 0.95) + kid(210, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(wave(20, 84, 62, BL) + go(118, 62, 146, 62, INK) + beads(172, 3) + go(250, 62, 278, 62, INK) + ex(326, 62, 0.8, BL), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-chromosome',
    version: 1,
    minutes: 45,
    summary: q('Nhiễm sắc thể là DNA quấn quanh protein, cuộn lại nhiều lần. Nhờ vậy sợi DNA rất dài nằm gọn trong nhân và được chia đều khi tế bào chia.', 'A chromosome is DNA wound on protein, coiled again and again. That way a very long DNA fits in the nucleus and is shared evenly when a cell divides.'),
    terms: [q('nhiễm sắc thể', 'chromosome'), q('nucleosome', 'nucleosome'), q('tâm động', 'centromere'), q('nhiễm sắc thể tương đồng', 'homologous chromosomes')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 7: Cấu trúc và chức năng của nhiễm sắc thể', 'Grade 12 biology: chromosomes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DxlT9VSUeGY' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Nhiễm sắc thể và nhiễm sắc thể đồ (tiếng Anh)', 'Chromosomes and Karyotypes (UPDATED)'), url: 'https://www.youtube.com/watch?v=c57rjL-30rs' }
    ],
    steps: {
      hook: {
        scenario: q('Nối hết DNA trong một tế bào của con lại, được một sợi dài khoảng 2 mét. Vậy mà cái nhân chứa nó nhỏ hơn hạt bụi, mắt thường không thấy.', 'Join up all the DNA in one of your cells and you get a thread about 2 metres long. Yet the nucleus that holds it is smaller than a speck of dust, too small to see.'),
        prompt: q('Làm sao nhét vừa mà không rối?', 'How does it fit without tangling?'),
        figure: { svg: figHook, alt: q('Sợi DNA dài và nhân tế bào.', 'A long DNA thread and a cell nucleus.') },
        options: [
          { text: q('Nó bị vo lại như tờ giấy nháp', 'It is crumpled like scrap paper') },
          { text: q('Nó bị cắt ra thành từng chữ rời', 'It is cut into single letters') },
          { text: q('Nó quấn quanh hạt protein', 'It winds round protein beads') }
        ],
        answer: 2,
        reveal: q('DNA quấn quanh những hạt protein, như chỉ quấn quanh lõi. Các hạt xếp sát lại, cuộn tiếp, rồi gấp thành vòng. Cần đọc gene nào thì nới chỗ ấy ra. Sắp chia đôi thì cuộn chặt hết cỡ, thành những hình chữ X thấy được dưới kính hiển vi.', 'DNA winds round protein beads, like thread on reels. The beads pack close, coil again and fold in loops. To read a gene, the cell loosens just that part. Before dividing, everything is wound as tight as it goes, into the X shapes seen under a microscope.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-chromosome/chromo-lab',
        tasks: [
          { id: 'b12ch-t1', auto: true, text: q('Mở Đếm nhiễm sắc thể. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count them. Get 4 cases right on the first guess.') },
          { id: 'b12ch-t2', auto: true, text: q('Mở Cuộn tới mức nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How tightly wound. Get 4 cases right on the first guess.') },
          { id: 'b12ch-t3', auto: false, text: q('Lấy một sợi chỉ dài 2 mét. Vo lại rồi gỡ ra, sau đó quấn quanh bút chì rồi gỡ ra. Cách nào nhanh hơn, ít rối hơn? Làm xong thì đánh dấu.', 'Take 2 metres of thread. Crumple it and undo it, then wind it on a pencil and undo it. Which is faster and less tangled? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cuộn sao cho gọn', 'How it is packed'), items: [
              { svg: figBeads, alt: q('DNA quấn một hạt, rồi chuỗi hạt.', 'DNA round one bead, then a string of beads.'), text: q('DNA quấn quanh khối tám protein **histone** thành một **nucleosome**. Nhiều nucleosome nối nhau như **chuỗi hạt**.', 'DNA wraps round eight **histone** proteins to form a **nucleosome**. Many in a row look like a **string of beads**.') },
              { svg: figLevels, alt: q('Chuỗi hạt, sợi dày, nhiễm sắc thể.', 'Beads, a thick fibre, a chromosome.'), text: q('Chuỗi hạt cuộn thành **sợi** dày hơn, rồi gấp thành vòng, cuối cùng co ngắn thành **nhiễm sắc thể**.', 'The beads coil into a thicker **fibre**, fold in loops, and finally pack into a **chromosome**.') },
              { svg: figParts, alt: q('Tâm động, đầu mút, gene.', 'Centromere, ends and genes.'), text: q('**Tâm động** là chỗ thoi phân bào móc vào. **Đầu mút** giữ hai đầu. **Gene** nằm nối tiếp dọc theo sợi.', 'The **centromere** is where the spindle hooks on. **Telomeres** guard the ends. **Genes** sit along the thread.') }
          ] },
          { type: 'check', question: mc('b12ch-c1', 'explain',
            q('Khi sắp chia, tế bào cuộn DNA lại thật chặt. Để làm gì?', 'Just before it divides, a cell winds its DNA up very tightly. What for?'),
            [
              [q('Để DNA nặng hơn nên tự rơi về hai đầu tế bào', 'So the DNA gets heavier and falls to the two ends'), q('Cuộn len lại thì len có nặng thêm không?', 'Does wool get heavier when you wind it into a ball?')],
              [q('Để chia đều cho hai tế bào mà không rối, không đứt', 'To share it out evenly without tangles or breaks'), q('Sợi dài hàng cm mà kéo trong tế bào thì dễ đứt lắm.', 'Pulling centimetres of thread across a cell would snap it.'), true],
              [q('Để gene chạy nhanh hơn khi tế bào đang bận chia', 'So that genes run faster while the cell is dividing'), q('DNA cuộn chặt thì dễ đọc hơn hay khó đọc hơn?', 'Is tightly wound DNA easier or harder to read?')],
              [q('Để bỏ bớt một nửa DNA cho tế bào con nhẹ hơn', 'To drop half the DNA, so daughter cells are lighter'), q('Tế bào con ở da có đủ bộ hay chỉ một nửa?', 'Do new skin cells have the full set or half?')]
            ],
            q('Vì DNA cuộn chặt khó đọc nên lúc chia, tế bào gần như ngừng làm protein mới. Chia xong nó lại duỗi ra.', 'Since tightly wound DNA is hard to read, a dividing cell nearly stops making new protein. Afterwards the DNA opens out again.'),
            { svg: figC1, alt: q('Nhiễm sắc thể và sợi DNA duỗi.', 'Chromosomes and an opened DNA thread.') }) },
          { type: 'chain', title: q('Bộ nhiễm sắc thể', 'A set of chromosomes'), items: [
              { svg: figPair, alt: q('Một chiếc từ bố, một chiếc từ mẹ.', 'One from Dad, one from Mum.'), text: q('Trong tế bào cơ thể, chúng đi từng **cặp tương đồng**: một từ **bố**, một từ **mẹ**. Người có **23 cặp**.', 'In body cells they come in **homologous pairs**: one from **Dad**, one from **Mum**. Humans have **23 pairs**.') },
              { svg: figSpecies, alt: q('Người 46, đậu Hà Lan 14, lúa 24.', 'Human 46, garden pea 14, rice 24.'), text: q('Mỗi **loài** có số lượng và hình dạng nhiễm sắc thể **riêng**: người 46, lúa 24.', 'Each **species** has its **own** number and shapes of chromosomes: 46 in humans, 24 in rice.') },
              { svg: figSex, alt: q('Hai chiếc X; một chiếc X và một chiếc Y.', 'Two X; one X and one Y.'), text: q('Ở người, phần lớn nữ có **XX**, phần lớn nam có **XY**. Đó là cặp **nhiễm sắc thể giới tính**.', 'In humans, most females have **XX** and most males **XY**. These are the **sex chromosomes**.') }
          ] },
          { type: 'check', question: mc('b12ch-c2', 'predict',
            q('Giả sử trứng và tinh trùng đều giữ đủ cặp nhiễm sắc thể thay vì một nửa. Qua mỗi đời, số nhiễm sắc thể sẽ thế nào?', 'Suppose eggs and sperm kept full pairs of chromosomes rather than half. What would happen to the number in each generation?'),
            [
              [q('Giữ nguyên mãi như cũ', 'It stays the same for ever'), q('Hai bộ đủ gộp lại thì được mấy bộ?', 'Two full sets together make how many?')],
              [q('Giảm đi còn một nửa', 'It drops to one half'), q('Gộp vào thì nhiều lên hay ít đi?', 'Does putting together give more or less?')],
              [q('Đời sau gấp đôi đời trước', 'Each time it is twice as many'), q('Vài đời là nhân không chứa nổi.', 'In a few generations the nucleus could not hold them.'), true],
              [q('Chỉ tăng thêm một chiếc', 'It goes up by one each time'), q('Tinh trùng mang tới một chiếc hay cả bộ?', 'Does a sperm bring one, or a whole set?')]
            ],
            q('Giảm phân chia đôi số nhiễm sắc thể trước, thụ tinh gộp lại sau. Nhờ vậy đời nào cũng vừa đủ bộ.', 'Meiosis halves the number first and fertilisation joins the halves. So every generation has just the right set.'),
            { svg: figC2, alt: q('Một cặp nhiễm sắc thể, trứng và tinh trùng.', 'A chromosome pair, an egg and a sperm.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figKaryo, alt: q('Các cặp xếp từ dài tới ngắn.', 'Pairs set from longest to shortest.'), text: q('**Nhiễm sắc thể đồ** giúp bác sĩ thấy chiếc **thừa**, chiếc **thiếu**, như ba chiếc số 21 ở hội chứng **Down**.', 'A **karyotype** shows doctors **extra** or **missing** ones, like three copies of 21 in **Down** syndrome.') },
              { svg: figTelo, alt: q('Đầu mút ngắn dần theo tuổi.', 'Ends get shorter with age.'), text: q('Ở nhiều loại tế bào, **đầu mút ngắn dần** sau mỗi lần chia. Đây là một phần của chuyện **già đi**.', 'In many cells the **telomeres get shorter** with each division. This is one part of **ageing**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình chữ X chỉ có lúc sắp chia. Ngày thường, nhiễm sắc thể duỗi ra, nằm từng vùng trong nhân, không thấy hình chữ X.', 'The X shape shows just before division. Most of the time chromosomes are loose, each in its own part of the nucleus.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sợi DNA, chuỗi hạt, nhiễm sắc thể.', 'A DNA thread, beads, a chromosome.') },
        keyPoints: [
          { svg: figSummary, alt: q('Cuộn gọn.', 'Packed.'), text: q('Nhiễm sắc thể là DNA cuộn quanh histone.', 'A chromosome is DNA wound on histones.') },
          { svg: figPair, alt: q('Từng cặp.', 'In pairs.'), text: q('Tế bào người có 23 cặp, bố mẹ góp đều.', 'Human cells have 23 pairs, half from each parent.') },
          { svg: figParts, alt: q('Các phần.', 'The parts.'), text: q('Tâm động để móc, đầu mút để giữ.', 'The centromere is a hook; telomeres guard the ends.') }
        ],
        links: [
          { lesson: 'b12-dna', note: q('Nhiễm sắc thể chứa phân tử DNA đã được chép làm hai trước khi chia.', 'A chromosome holds DNA that is copied in two before division.') },
          { lesson: 'b12-gene', note: q('Gene là từng đoạn nối tiếp nhau trên nhiễm sắc thể.', 'Genes are stretches lined up along a chromosome.') },
          { lesson: 'b12-regulation', note: q('Cuộn chặt hay nới lỏng là một cách tắt, mở gene.', 'Winding tight or loosening is one way to turn genes off or on.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ch-p1', 'find-error',
            q('Một bạn viết: “Cá vàng có khoảng 100 nhiễm sắc thể, người có 46. Vậy cá vàng phức tạp hơn người.” Bạn nhầm ở đâu?', 'A classmate writes: “A goldfish has about 100 chromosomes and a human 46. So goldfish are more complex than us.” Where is the slip?'),
            [
              [q('Cá vàng không có nhiễm sắc thể', 'Goldfish have no chromosomes'), q('Tế bào cá có nhân và DNA không?', 'Do fish cells have a nucleus and DNA?')],
              [q('Người thật ra có hơn 100 chiếc', 'Humans really have over 100'), q('23 cặp là bao nhiêu chiếc?', 'How many is 23 pairs?')],
              [q('Cá càng to thì số chiếc càng nhiều', 'Bigger fish have more of them'), q('Con cá vàng lớn lên thì số ấy có đổi không?', 'Does the number change as a goldfish grows?')],
              [q('Số chiếc không nói lên độ phức tạp', 'The number does not show complexity'), q('Điều đáng kể là trên đó có gene gì, chạy ra sao.', 'What counts is which genes are there and how they run.'), true]
            ],
            q('Có loài dương xỉ mang hơn một nghìn nhiễm sắc thể. Số nhiều hay ít chủ yếu do lịch sử của loài.', 'One fern has more than a thousand chromosomes. The number mostly reflects the history of the species.'),
            { svg: figP1, alt: q('Người và cá vàng.', 'A person and a goldfish.') }),
          mc('b12ch-p2', 'what-if',
            q('Một nhiễm sắc thể kép bị mất tâm động, chỗ thoi phân bào móc vào. Lúc tế bào chia, nó sẽ ra sao?', 'A doubled chromosome has lost its centromere, where the spindle hooks on. What happens to it when the cell divides?'),
            [
              [q('Được chia đều gấp hai', 'Shared out twice over'), q('Không có chỗ móc thì dây kéo bằng gì?', 'With no hook, what can the threads pull?')],
              [q('Tự mọc ra tâm động mới ngay', 'A new centromere grows at once'), q('Tâm động là một đoạn DNA. Nó có tự có trong vài phút không?', 'It is a stretch of DNA. Can that appear within minutes?')],
              [q('Bị bỏ lại, dễ lạc mất', 'Left behind and often lost'), q('Không ai kéo nó về hai đầu tế bào.', 'Nothing pulls it towards the ends of the cell.'), true],
              [q('Dính sang tế bào bên cạnh', 'It sticks to the cell next door'), q('Màng tế bào có cho nó đi qua không?', 'Would the cell membrane let it through?')]
            ],
            q('Mảnh lạc ấy hay bị gói riêng thành một nhân tí hon. Người ta đếm nhân tí hon để biết hoá chất nào làm hỏng nhiễm sắc thể.', 'Such a lost piece often ends up in a tiny nucleus of its own. Counting these tells which chemicals damage chromosomes.'),
            { svg: figP2, alt: q('Nhiễm sắc thể mất chỗ móc dây.', 'A chromosome without its hook.') }),
          mc('b12ch-p3', 'explain',
            q('Protein histone mang điện dương. Vì sao DNA quấn quanh nó rất chắc?', 'Histone proteins carry a positive charge. Why does DNA wrap round them so firmly?'),
            [
              [q('Vì DNA có chất dính như keo dán giấy ở mặt ngoài', 'DNA has a sticky layer like paper glue on its outside'), q('DNA trong ống nghiệm có dính vào thành ống như keo không?', 'Does DNA in a tube stick to the glass like glue?')],
              [q('Vì khung DNA mang điện âm, trái dấu thì hút nhau', 'The DNA frame is negative, and unlike charges attract'), q('Gốc phosphate làm cả sợi DNA mang điện âm.', 'Phosphate groups make the whole strand negative.'), true],
              [q('Vì histone là enzyme cắt DNA thành từng khúc ngắn', 'Histones are enzymes that cut DNA into short pieces'), q('Trên chuỗi hạt, sợi DNA liền hay đứt?', 'On the string of beads, is the thread whole or broken?')],
              [q('Vì DNA và histone đều được làm từ các amino acid', 'DNA and histones are both built from amino acids'), q('DNA được ghép từ amino acid hay từ nucleotide?', 'Is DNA built from amino acids or nucleotides?')]
            ],
            q('Muốn mở gene, tế bào làm giảm điện dương của histone, DNA lỏng ra và đọc được. Quấn chặt hay lỏng cũng là một công tắc.', 'To turn genes on, the cell reduces the charge on histones; the DNA loosens and can be read. Tight or loose is a switch too.'),
            { svg: figP3, alt: q('Chuỗi hạt và nhiễm sắc thể.', 'A string of beads and a chromosome.') }),
          {
            id: 'b12ch-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúa có bộ nhiễm sắc thể 2n = 24. Ở kì giữa nguyên phân, mỗi chiếc đã nhân đôi, gồm hai chromatid. Một tế bào lúa lúc ấy có bao nhiêu chromatid?', 'Rice has 2n = 24 chromosomes. At metaphase of mitosis each has been copied and has two chromatids. How many chromatids are in one rice cell then?'),
            figure: { svg: figP4, alt: q('Bông lúa và chiếc lá.', 'A rice plant and a leaf.') },
            answer: 48, tolerance: 0, unit: q('chromatid', 'chromatids'),
            commonErrors: [
              { value: 24, feedback: q('Đó là số nhiễm sắc thể kép. Mỗi chiếc có mấy chromatid?', 'That is the number of doubled chromosomes. How many chromatids in each?') },
              { value: 12, feedback: q('Đây là nguyên phân, tế bào có đủ cặp không?', 'This is mitosis: does the cell have full pairs?') }
            ],
            wrongFeedback: q('Kì giữa có bao nhiêu nhiễm sắc thể kép?', 'How many doubled chromosomes at metaphase?'),
            hint: q('Nhân với số chromatid ở mỗi chiếc.', 'Multiply by the chromatids in each.'),
            explain: q('24 chiếc kép, mỗi chiếc hai chromatid: 24 × 2 = 48.', '24 doubled chromosomes with two chromatids each: 24 × 2 = 48.')
          },
          {
            id: 'b12ch-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn chụp bộ nhiễm sắc thể của một người, xếp các bước theo thứ tự.', 'You want a picture of someone’s chromosomes. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy một ít máu, nuôi cho bạch cầu chia', 'Take a little blood and get white cells dividing') },
              { text: q('Cho chất giữ tế bào dừng ở kì giữa', 'Add a substance that stops cells at metaphase') },
              { text: q('Nhuộm màu rồi chụp qua kính hiển vi', 'Stain them and photograph through a microscope') },
              { text: q('Xếp từng cặp từ dài tới ngắn rồi đếm', 'Set the pairs from longest to shortest and count') }
            ],
            wrongFeedback: q('Muốn thấy rõ thì tế bào phải đang làm gì?', 'What must a cell be doing for them to show clearly?'),
            hint: q('Nuôi, dừng, chụp, xếp.', 'Grow, stop, photograph, sort.'),
            explain: q('Dùng bạch cầu vì hồng cầu người không có nhân. Bộ ảnh xếp xong gọi là nhiễm sắc thể đồ.', 'White cells are used because human red cells have no nucleus. The sorted picture is called a karyotype.')
          },
          mc('b12ch-p6', 'compute',
            q('DNA trong một nhiễm sắc thể duỗi ra dài khoảng 5 cm. Lúc co ngắn nó chỉ dài 5 phần triệu mét. Nó ngắn lại bao nhiêu lần?', 'The DNA in one chromosome is about 5 cm long when stretched. Packed, it is just 5 millionths of a metre. How many times shorter is it?'),
            [
              [q('10 000 lần', '10 000 times'), q('0,05 m chia cho 0,000005 m.', '0.05 m divided by 0.000005 m.'), true],
              [q('1 000 lần', '1 000 times'), q('5 cm là bao nhiêu phần triệu mét? Đếm lại số 0.', 'How many millionths of a metre in 5 cm? Recount the zeros.')],
              [q('1 000 000 lần', '1 000 000 times'), q('Con đã đổi cm ra mét chưa?', 'Have you changed cm to metres?')],
              [q('25 lần', '25 times'), q('Tỉ số là chia hay nhân?', 'Is a ratio a division or a product?')]
            ],
            q('Như gấp một sợi chỉ dài cả cây số cho gọn vào một chiếc bút chì ngắn, mà gỡ ra không rối.', 'It is like folding a kilometre of thread to fit the length of a short pencil, and opening it again without a tangle.'),
            { svg: figP6, alt: q('Sợi DNA dài và nhiễm sắc thể ngắn.', 'A long DNA thread and a short chromosome.') })
        ]
      },
      apply: {
        intro: q('Người bạn mới trong lớp, cuộn len của mẹ, và lời bà nói.', 'A new classmate, Mum’s wool, and Grandma’s words.'),
        questions: [
          mc('b12ch-a1', 'real-world',
            q('Lớp có bạn mới bị hội chứng Down, có ba nhiễm sắc thể số 21. Bạn học chậm hơn, nói chưa rõ. Giờ ra chơi con làm gì?', 'A new classmate has Down syndrome, with three copies of chromosome 21. They learn more slowly and speak less clearly. What do you do at break?'),
            [
              [q('Rủ bạn chơi cùng, nói chậm, chờ bạn trả lời', 'Ask them to play, speak slowly and wait for the answer'), q('Bạn cần thêm thời gian, không cần ai thương hại.', 'They need a bit more time, not pity.'), true],
              [q('Tránh xa một chút kẻo bị lây hội chứng ấy', 'Keep a distance so as not to catch the syndrome'), q('Nhiễm sắc thể có bay từ người này sang người kia không?', 'Can chromosomes fly from person to person?')],
              [q('Làm giúp hết mọi việc để bạn khỏi phải làm gì', 'Do everything for them so they need not do a thing'), q('Nếu ai cũng làm hết giùm con, con có học được không?', 'Would you learn if others did it all for you?')],
              [q('Nhại giọng của bạn cho cả nhóm cười thật vui', 'Copy the way they talk to make the whole group laugh'), q('Nếu là con bị nhại thì con thấy sao?', 'How would you feel if it were you?')]
            ],
            q('Thêm một chiếc số 21 thường do lúc tạo trứng hay tinh trùng chia không đều. Đó không phải lỗi của ai. Nhiều bạn học được nghề và tự chăm sóc mình.', 'An extra chromosome 21 usually comes from uneven sharing when an egg or sperm forms. It is nobody’s fault. Many people with it learn a job and look after themselves.'),
            { svg: figA1, alt: q('Một bạn nhỏ và bộ nhiễm sắc thể.', 'A child and a set of chromosomes.') }),
          mc('b12ch-a2', 'connect',
            q('Mẹ quấn cuộn len quanh lõi giấy rồi mới chuyển nhà. Tới nhà mới, sợi len vẫn nguyên, không rối. Giống ý nào trong bài?', 'Mum winds wool onto a paper core before moving house. At the new home the wool is whole and not tangled. Which idea here is like that?'),
            [
              [q('Người có 46 chiếc, lúa có 24 chiếc', 'Humans have 46, rice has 24'), q('Ví dụ có đang so hai loài không?', 'Does the example compare two species?')],
              [q('Con trai có một X và một Y', 'Boys have one X and one Y'), q('Ví dụ có nói về trai hay gái không?', 'Is it about boys or girls?')],
              [q('Trứng chỉ có một nửa số chiếc', 'An egg has half the number'), q('Tới nhà mới, cuộn len có mất một nửa không?', 'Is half the wool gone at the new home?')],
              [q('DNA quấn quanh histone trước khi chia', 'DNA winds on histones before division'), q('Cuộn gọn thì chuyển đi dễ, không rối.', 'Neatly wound, it moves without tangles.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tế bào phải chép DNA thành hai bản trước rồi mới cuộn, còn mẹ chỉ có một cuộn len.', 'The picture breaks at one point: a cell first copies its DNA in two and then winds it, while Mum has just the one ball of wool.'),
            { svg: figA2, alt: q('Cuộn len và sợi len.', 'A reel of wool and a strand.') }),
          {
            id: 'b12ch-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nội nói: “Sinh con gái là tại mẹ.” Con biết gì về nhiễm sắc thể X và Y? Con thưa với bà thế nào?', 'Your grandmother says: “It is the mother’s doing if a girl is born.” What do you know about X and Y? What do you say to her?'),
            figure: { svg: figA3, alt: q('Một bạn nhỏ và hai bạn khác.', 'One child and two others.') },
            points: [
              q('Mẹ có hai X nên trứng nào cũng mang X.', 'Mum has two X, so every egg carries an X.'),
              q('Tinh trùng mang X hoặc Y, gặp chiếc nào là ngẫu nhiên.', 'A sperm carries X or Y, and which arrives is chance.'),
              q('Trai hay gái đều quý, không phải lỗi của ai.', 'Girls and boys are equally loved; it is nobody’s fault.')
            ],
            model: q('Dạ bà ơi, con học rồi: trứng của mẹ lúc nào cũng mang X. Tinh trùng của ba thì cái mang X, cái mang Y. Gặp X thành con gái, gặp Y thành con trai, may rủi như tung đồng xu, ba cũng không chọn được. Nên không phải tại ai hết bà. Con gái hay con trai đều là cháu của bà mà.', 'Grandma, I learnt this: Mum’s eggs always carry an X. Some of Dad’s sperm carry X, some Y. X makes a girl and Y a boy, by chance, like tossing a coin; Dad cannot choose either. So it is nobody’s doing. Girl or boy, we are all your grandchildren.'),
            explain: q('Ở Việt Nam, bác sĩ không được chọn giới tính của thai nhi, vì chọn như vậy làm lệch số trai và gái và là bất công với bé gái.', 'In Viet Nam doctors may not select the sex of a baby, because it upsets the balance of boys and girls and is unfair to girls.')
          }
        ],
        mission: q('Lấy hai màu đất nặn, nặn ba cặp nhiễm sắc thể dài, vừa, ngắn. Tách mỗi cặp ra để làm một “trứng”, một “tinh trùng”, rồi gộp lại. Có đủ cặp không?', 'With two colours of clay, make three pairs of chromosomes: long, medium, short. Split each pair into an “egg” and a “sperm”, then join them. Are the pairs full again?')
      },
      review: {
        cards: [
          { id: 'b12ch-r1', front: q('Nhiễm sắc thể gồm những gì?', 'What is a chromosome made of?'), back: q('DNA và protein histone.', 'DNA and histone proteins.') },
          { id: 'b12ch-r2', front: q('Nucleosome là gì?', 'What is a nucleosome?'), back: q('DNA quấn quanh khối tám histone.', 'DNA wrapped round eight histones.') },
          { id: 'b12ch-r3', front: q('Tâm động để làm gì?', 'What is the centromere for?'), back: q('Chỗ thoi phân bào móc vào khi chia.', 'Where the spindle hooks on in division.') },
          { id: 'b12ch-r4', front: q('Cặp tương đồng là gì?', 'What is a homologous pair?'), back: q('Hai chiếc cùng loại, một từ bố, một từ mẹ.', 'Two of a kind, one from each parent.') },
          { id: 'b12ch-r5', front: q('Tinh trùng người có mấy nhiễm sắc thể?', 'How many chromosomes in a human sperm?'), back: q('23 chiếc.', '23.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
