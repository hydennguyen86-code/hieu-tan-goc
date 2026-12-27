/* Lesson: c12-alkali — Nguyên tố nhóm IA (Hoá học 12, Chương 7, Bài 24). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-alkali/flame-lab'].model, D = M.draw;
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
  function blaze(x, c, h) { return '<path d="M' + x + ',98 Q' + (x - 24) + ',80 ' + x + ',' + (98 - (h || 66)) + ' Q' + (x + 24) + ',80 ' + x + ',98 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shells(x, n) { var s = dot(x, 62, 7, RED), i; for (i = 1; i <= n; i += 1) s += '<circle cx="' + x + '" cy="62" r="' + (7 + i * 9) + '" fill="none" stroke="#94a3b8" stroke-width="2.5"/>'; return s + dot(x + 7 + n * 9, 62, 5, '#2563eb'); }
  function heap(x) { return '<path d="M' + x + ',94 Q' + (x + 36) + ',36 ' + (x + 72) + ',94 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(blaze(56, '#60a5fa', 56) + sep(100) + blaze(150, '#facc15', 78) + blaze(192, '#facc15', 64) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOne = card(shells(50, 2) + sep(100) + shells(150, 3) + sep(204) + shells(258, 4) + big(350, 74, '1e⁻', '#2563eb', 30), 126);
  var figStrong = card(big(56, 74, 'Li', INK, 34) + go(86, 62, 124, 62, INK) + big(166, 74, 'Na', INK, 34) + go(204, 62, 242, 62, INK) + big(276, 74, 'K', INK, 34) + sep(312) + fire(350, 88, 1.5), 126);
  var figFlames = card(blaze(56, '#dc2626') + big(104, 80, 'Li', INK, 28) + sep(136) + blaze(176, '#facc15') + big(228, 80, 'Na', INK, 28) + sep(262) + blaze(304, '#a78bfa') + big(350, 80, 'K', INK, 28), 126);

  /* learning part 2 */
  var figSea = card(path('M26,60 Q42,44 58,60 Q74,76 90,60 Q106,44 122,60 M26,86 Q42,70 58,86 Q74,102 90,86 Q106,70 122,86', '#0284c7', 5) + go(140, 62, 180, 62, INK) + heap(198) + sep(290) + big(344, 74, 'NaCl', INK, 30), 126);
  var figBake = card(big(70, 74, 'NaHCO₃', INK, 25) + fire(146, 88, 1) + go(182, 62, 222, 62, INK) + big(290, 58, 'Na₂CO₃', INK, 25) + big(290, 100, 'CO₂', '#64748b', 25) + drop(358, 62), 126);
  var figSoda = card(big(84, 74, 'Na₂CO₃', INK, 30) + sep(162) + tile(188, 30, 40, 68, '#e0f2fe') + sep(254) + dot(300, 70, 16, '#fff') + dot(326, 54, 12, '#fff') + dot(342, 78, 14, '#fff'), 126);

  /* where you meet it */
  var figLi = card(big(56, 74, 'Li⁺', INK, 34) + sep(100) + tile(126, 24, 46, 80, '#1e293b') + tile(132, 34, 34, 54, '#bae6fd') + sep(200) + path('M226,82 V62 L250,58 L268,36 H318 L338,58 L364,66 V82 Z', INK, 4) + dot(260, 88, 11, '#475569') + dot(332, 88, 11, '#475569'), 126);
  var figK = card(big(52, 74, 'K⁺', INK, 34) + sep(94) + tile(140, 62, 12, 42, '#a16207') + dot(146, 46, 24, '#22c55e') + sep(200) + banana(244, 62, '#fde047') + sep(290) + path('M316,62 H330 L340,36 L352,90 L362,62 H376', RED, 5), 126);

  /* questions */
  var figC1 = card(shells(56, 2) + sep(110) + shells(166, 4) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(heap(36) + fire(140, 88, 1.4) + sep(182) + path('M206,92 H262 M234,92 V52 M212,52 H256', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(heap(34) + go(116, 62, 152, 62, INK) + pot(218, 74, '#f59e0b') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dot(56, 74, 14, '#fff') + dot(86, 74, 14, '#fff') + sep(126) + drop(164, 50) + drop(196, 74) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(44, 40, 34, 64, '#dc2626') + path('M61,40 V28 H92 L108,42', INK, 5) + sep(136) + fire(180, 92, 1.6) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(heap(36) + go(120, 62, 162, 62, INK) + dot(192, 74, 13, '#e2e8f0') + dot(220, 56, 11, '#e2e8f0') + dot(238, 80, 10, '#e2e8f0') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(36, 34, 74, 64, '#f97316') + path('M48,56 Q58,46 68,56 Q78,66 98,56 M48,76 Q58,66 68,76 Q78,86 98,76', '#fef9c3', 5) + sep(142) + big(204, 74, 'Na⁺', INK, 38) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(40, 44, 50, 58, '#fde68a') + dot(65, 80, 11, '#cbd5e1') + tile(46, 32, 38, 12, '#475569') + sep(122) + path('M146,64 Q162,48 178,64 Q194,80 210,64 Q226,48 242,64', '#0284c7', 5) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M84,24 L106,48 L84,72 L62,48 Z', RED, 4) + path('M84,72 Q74,84 90,104', INK, 4) + sep(140) + path('M212,16 L230,34 L212,52 L194,34 Z', RED, 4) + path('M212,52 Q170,70 182,86 Q194,98 166,106', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(pot(76, 74, '#f59e0b') + sep(144) + heap(166) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(blaze(52, '#dc2626', 58) + blaze(94, '#facc15', 58) + blaze(136, '#a78bfa', 58) + sep(176) + big(280, 74, 'M − 1e⁻', INK, 34), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-alkali',
    version: 1,
    minutes: 45,
    summary: q('Lithium, sodium, potassium chỉ có một electron ngoài cùng và rất muốn cho đi. Trong bếp, ngoài biển, trong điện thoại, ta gặp chúng dưới dạng ion hiền lành.', 'Lithium, sodium and potassium have one outer electron and are eager to give it away. In kitchens, seas and phones we meet them as gentle ions.'),
    terms: [q('kim loại kiềm', 'alkali metal'), q('nhóm IA', 'Group IA'), q('baking soda (NaHCO₃)', 'baking soda (NaHCO₃)'), q('soda (Na₂CO₃)', 'washing soda (Na₂CO₃)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 24: Nguyên tố nhóm IA', 'Grade 12 chemistry: Group IA elements (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wHfS-irc1-Y' },
      { kind: 'video', lang: 'en', source: 'OpenLearn from The Open University', verified: '2026-12-27', title: q('Kim loại kiềm trong nước (tiếng Anh)', 'Alkali metals in water'), url: 'https://www.youtube.com/watch?v=6ZY6d6jrq-0' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi phở sôi trào, nước rơi xuống bếp ga. Ngọn lửa đang xanh bỗng bùng lên vàng rực vài giây rồi xanh trở lại. Nước lọc trào thì không vàng như vậy.', 'A pot of noodle soup boils over onto the gas ring. The blue flame flares bright yellow for some seconds, then turns blue again. Plain water does not do that.'),
        prompt: q('Cái gì làm lửa hoá vàng?', 'What turned the flame yellow?'),
        figure: { svg: figHook, alt: q('Ngọn lửa xanh và ngọn lửa vàng.', 'A blue flame and yellow flames.') },
        options: [
          { text: q('Mỡ bò trong nước phở bốc cháy', 'Beef fat in the soup caught fire') },
          { text: q('Sodium trong muối ăn phát sáng', 'Sodium from the salt gave out light') },
          { text: q('Hơi nước làm bếp thiếu ga', 'Steam starved the ring of gas') }
        ],
        answer: 2,
        reveal: q('Muối trong nước phở có ion Na⁺. Lửa nóng làm electron của sodium nhảy lên cao rồi rơi xuống, mỗi lần rơi phát ra ánh sáng vàng. Đèn đường màu vàng ngày trước cũng dùng sodium. Mỗi kim loại có màu riêng, nên nhìn màu lửa là đoán được kim loại.', 'The salty soup holds Na⁺. In the hot flame, sodium’s electrons jump up and fall back, giving out yellow light each time. Old yellow street lamps used sodium too. Each metal has its own colour, so a flame can tell you which metal is there.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-alkali/flame-lab',
        tasks: [
          { id: 'c12na-t1', auto: true, text: q('Mở Lửa màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Flame colours. Get 4 cases right on the first guess.') },
          { id: 'c12na-t2', auto: true, text: q('Mở Muối nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which salt. Get 4 cases right on the first guess.') },
          { id: 'c12na-t3', auto: false, text: q('Đọc nhãn ba món trong bếp: mì gói, nước mắm, bánh quy. Món nào nhiều sodium nhất trong 100 g? Làm xong thì đánh dấu.', 'Read three labels in your kitchen: noodles, fish sauce, biscuits. Which has the most sodium per 100 g? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một electron muốn đi', 'One electron keen to leave'), items: [
              { svg: figOne, alt: q('Li, Na, K đều có một electron ngoài cùng.', 'Li, Na and K each have one outer electron.'), text: q('**Kim loại kiềm** (nhóm **IA**) có **một** electron ngoài cùng, dễ mất để thành **M⁺**.', '**Alkali metals** (**Group IA**) have **one** outer electron, easily lost to form **M⁺**.') },
              { svg: figStrong, alt: q('Li tới Na tới K, mạnh dần.', 'From Li to Na to K, more and more reactive.'), text: q('Chúng **mềm, nhẹ**, phản ứng với nước ra **H₂** và **kiềm**. Từ **Li** xuống **K** thì càng **mạnh**.', 'They are **soft and light**, and with water give **H₂** and an **alkali**. From **Li** down to **K** they get **stronger**.') },
              { svg: figFlames, alt: q('Ba ngọn lửa ba màu.', 'Three flames in three colours.'), text: q('Đốt lên, **Li** cho lửa **đỏ**, **Na** **vàng**, **K** **tím nhạt**. Vì mạnh quá nên phải cất trong **dầu**.', 'In a flame **Li** gives **red**, **Na** **yellow**, **K** **pale violet**. Being so reactive, they are kept in **oil**.') }
          ] },
          { type: 'check', question: mc('c12na-c1', 'explain',
            q('Thả lithium vào nước: sủi khí đều đều. Thả potassium: bốc cháy ngay. Cả hai đều chỉ mất một electron. Vì sao potassium dữ hơn?', 'Drop lithium in water: it fizzes steadily. Drop in potassium: it bursts into flame. Both lose just one electron. Why is potassium fiercer?'),
            [
              [q('Vì potassium có màu sáng hơn lithium nhiều', 'Potassium is a far brighter colour than lithium'), q('Màu kim loại có làm electron đi nhanh hơn không?', 'Does a metal’s colour make electrons leave faster?')],
              [q('Vì electron ấy ở xa hạt nhân, bị giữ lỏng hơn', 'That electron is far from the nucleus, held loosely'), q('Nguyên tử K to hơn, có nhiều lớp che ở giữa.', 'A K atom is bigger, with more shells in between.'), true],
              [q('Vì nước quanh lithium luôn lạnh hơn quanh potassium', 'Water round lithium is always colder than round potassium'), q('Hai cốc nước lấy từ cùng một vòi thì sao?', 'What if both beakers were filled from one tap?')],
              [q('Vì potassium nặng nên đập mạnh xuống mặt nước', 'Potassium is heavy, so it hits the water hard'), q('Hai kim loại này nổi hay chìm?', 'Do these two metals float or sink?')]
            ],
            q('Rubidium và caesium ở dưới nữa thì gặp nước là nổ. Cứ xuống một hàng, kim loại kiềm lại mạnh hơn.', 'Rubidium and caesium, lower still, explode in water. Each step down the column makes an alkali metal more reactive.'),
            { svg: figC1, alt: q('Nguyên tử nhỏ và nguyên tử lớn, electron ngoài cùng.', 'A small and a large atom with their outer electrons.') }) },
          { type: 'chain', title: q('Ba muối quen của sodium', 'Three familiar sodium salts'), items: [
              { svg: figSea, alt: q('Nước biển phơi ra muối.', 'Sea water dried into salt.'), text: q('**NaCl** lấy từ biển và mỏ muối. Nó là nguyên liệu làm **NaOH, chlorine** và soda.', '**NaCl** comes from the sea and salt mines. It is the starting point for **NaOH, chlorine** and soda.') },
              { svg: figBake, alt: q('NaHCO₃ nung ra Na₂CO₃, CO₂ và nước.', 'NaHCO₃ heated gives Na₂CO₃, CO₂ and water.'), text: q('**NaHCO₃ (baking soda)** tác dụng được với cả acid lẫn kiềm, và **không bền** khi nóng.', '**NaHCO₃ (baking soda)** reacts with both acids and alkalis, and is **unstable** when hot.') },
              { svg: figSoda, alt: q('Na₂CO₃ dùng cho thuỷ tinh, bột giặt.', 'Na₂CO₃ for glass and washing powder.'), text: q('**Na₂CO₃ (soda)** bền với nhiệt, dùng nấu **thuỷ tinh**, làm **bột giặt**, xử lí nước.', '**Na₂CO₃ (washing soda)** stands heat; it is used for **glass**, **washing powder** and water treatment.') }
          ] },
          { type: 'check', question: mc('c12na-c2', 'predict',
            q('Cân một chén baking soda (NaHCO₃). Rang trên chảo nóng nửa tiếng cho tới khi không đổi nữa, rồi cân lại. Con đoán sao?', 'Weigh a cup of baking soda (NaHCO₃). Heat it in a hot pan for half an hour until it stops changing, then weigh again. What do you expect?'),
            [
              [q('Nặng hơn, vì nó hút oxygen vào', 'Heavier, as it takes in oxygen'), q('Trong chất này có kim loại chưa bị oxi hoá không?', 'Is there any unoxidised metal in it?')],
              [q('Y như cũ, vì bột vẫn màu trắng', 'The same, as it is still white'), q('Cùng màu trắng thì có chắc là cùng một chất không?', 'Does the same white colour mean the same substance?')],
              [q('Nhẹ hơn, vì có khí và hơi nước bay đi', 'Lighter, as gas and steam escape'), q('2NaHCO₃ → Na₂CO₃ + H₂O + CO₂.', '2NaHCO₃ → Na₂CO₃ + H₂O + CO₂.'), true],
              [q('Không còn gì, vì bột đã bay hơi hết sạch', 'Nothing left, as the powder all evaporates'), q('Trong chảo còn lại thứ gì?', 'What is left in the pan?')]
            ],
            q('Chảo dầu bốc cháy nhỏ thì tắt bếp, đậy vung lại; rắc baking soda cũng giúp dập. Đừng dùng nước hay bột mì.', 'For a small pan fire, turn off the heat and put a lid on; baking soda helps too. Never use water or flour.'),
            { svg: figC2, alt: q('Bột trắng, lửa và cái cân.', 'White powder, a flame and a scale.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figLi, alt: q('Pin điện thoại, xe điện.', 'Phone batteries and electric cars.'), text: q('**Lithium** nhẹ nhất trong các kim loại, nên được chọn làm **pin** điện thoại, xe điện.', '**Lithium** is the lightest metal of all, so it is chosen for phone and car **batteries**.') },
              { svg: figK, alt: q('Cây, chuối, nhịp tim.', 'A tree, a banana, a heartbeat.'), text: q('**K⁺** có trong **phân bón** cho cây cứng cáp, và giúp **tim** ta đập đều.', '**K⁺** is in **fertiliser** that makes plants sturdy, and it keeps our **heart** beating steadily.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói kim loại kiềm “muốn” cho electron. Nguyên tử không muốn gì cả: mất electron thì cả hệ có năng lượng thấp hơn.', 'This lesson says alkali metals “want” to give electrons. Atoms want nothing: losing one leaves the whole system at lower energy.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba màu lửa và một electron mất đi.', 'Three flame colours and one lost electron.') },
        keyPoints: [
          { svg: figOne, alt: q('Một electron.', 'One electron.'), text: q('Nhóm IA có một electron ngoài cùng, dễ thành M⁺.', 'Group IA has one outer electron and easily forms M⁺.') },
          { svg: figFlames, alt: q('Màu lửa.', 'Flame colours.'), text: q('Li đỏ, Na vàng, K tím nhạt.', 'Li red, Na yellow, K pale violet.') },
          { svg: figBake, alt: q('Nung baking soda.', 'Heating baking soda.'), text: q('NaHCO₃ nóng lên cho Na₂CO₃, CO₂ và nước.', 'Hot NaHCO₃ gives Na₂CO₃, CO₂ and water.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Thế điện cực càng thấp, kim loại càng dễ nhường electron.', 'The lower the potential, the more easily a metal gives electrons.') },
          { lesson: 'c12-electrolysis', note: q('Điện phân nước muối cho NaOH, muối nóng chảy cho Na.', 'Electrolysis of brine gives NaOH; of molten salt, Na.') }
        ]
      },
      practice: {
        questions: [
          mc('c12na-p1', 'find-error',
            q('Một bạn lí luận: “Sodium gặp nước là nổ. Bỏ muối ăn vào canh không nổ. Vậy muối ăn không có sodium.” Sai ở bước nào?', 'A classmate argues: “Sodium explodes in water. Salt in soup does not explode. So salt has no sodium.” Which step is wrong?'),
            [
              [q('Canh không phải là nước nên không nổ', 'Soup is not water, so nothing explodes'), q('Trong tô canh có gì nhiều nhất?', 'What is there most of in a bowl of soup?')],
              [q('Muối ăn cho ít quá nên không thấy nổ', 'There is too little salt to see it explode'), q('Bỏ cả ký muối vào nồi nước thì có nổ không?', 'Would a whole kilo of salt explode in water?')],
              [q('Sodium gặp nước thật ra không hề nổ', 'Sodium does not in fact explode in water'), q('Phim quay cảnh thả sodium xuống nước cho thấy gì?', 'What do videos of sodium in water show?')],
              [q('Muối có ion Na⁺, đã mất electron từ trước', 'Salt has Na⁺ ions that lost their electron already'), q('Nguyên tử Na và ion Na⁺ có tính chất khác hẳn nhau.', 'An Na atom and an Na⁺ ion behave quite differently.'), true]
            ],
            q('Giống như than và khí CO₂: cùng có carbon mà một thứ cháy được, một thứ dập lửa.', 'It is like charcoal and CO₂: both hold carbon, yet one burns and the other puts out fires.'),
            { svg: figP1, alt: q('Muối bỏ vào nồi canh.', 'Salt going into a pot of soup.') }),
          mc('c12na-p2', 'what-if',
            q('Thầy để quên vài hạt NaOH trắng, khô trên đĩa kính ngoài không khí ẩm. Một tiếng sau trên đĩa có gì?', 'The teacher leaves some dry white NaOH pellets on a glass dish in humid air. What is on the dish an hour later?'),
            [
              [q('Hạt vẫn khô y nguyên', 'Pellets just as dry'), q('Vì sao lọ NaOH phải đậy nắp thật chặt?', 'Why must a jar of NaOH be shut so tightly?')],
              [q('Hạt bốc cháy thành tro', 'Pellets burnt to ash'), q('NaOH còn electron nào dễ mất nữa không?', 'Does NaOH still have an easy electron to lose?')],
              [q('Hạt hút ẩm, chảy ướt ra', 'Wet, melting pellets'), q('NaOH hút hơi nước rất mạnh, còn hút cả CO₂.', 'NaOH draws in water vapour strongly, and CO₂ too.'), true],
              [q('Hạt nở thành bông xốp', 'Fluffy, puffed pellets'), q('Có khí nào sinh ra bên trong hạt không?', 'Is any gas made inside the pellet?')]
            ],
            q('Vũng nước ấy là xút đặc, ăn da rất nhanh. Thấy hạt trắng hay vệt nước lạ trong phòng thí nghiệm thì không được chạm.', 'That puddle is strong lye and burns skin fast. Never touch unknown white pellets or wet patches in a lab.'),
            { svg: figP2, alt: q('Hạt trắng và hơi ẩm.', 'White pellets and damp air.') }),
          mc('c12na-p3', 'explain',
            q('Nhiều bình chữa cháy bột chứa NaHCO₃. Phun bột vào đám xăng cháy thì lửa tắt. Vì sao bột này dập được lửa?', 'Many powder extinguishers hold NaHCO₃. Sprayed on burning petrol, it puts the fire out. Why does this powder work?'),
            [
              [q('Vì bột trắng làm cho xăng hoá thành nước sạch', 'The white powder turns petrol into clean water'), q('Xăng gồm carbon và hydrogen. Có hoá thành nước không cần cháy được không?', 'Petrol is carbon and hydrogen. Can it become water unburnt?')],
              [q('Vì gặp nóng, bột sinh CO₂ che lửa khỏi oxygen', 'Heated, it gives CO₂ that keeps oxygen away'), q('Bột còn phủ lên và chặn phản ứng cháy.', 'The powder also blankets it and blocks the burning.'), true],
              [q('Vì bột lạnh như nước đá nên làm xăng đông lại', 'The powder is ice cold and freezes the petrol'), q('Sờ gói baking soda trong bếp có lạnh như đá không?', 'Does a pack of baking soda feel like ice?')],
              [q('Vì bột nặng quá nên đè cho lửa xẹp hẳn xuống', 'The powder is so heavy that it squashes the fire'), q('Rắc bột gỗ lên lửa thì lửa tắt hay cháy to hơn?', 'Does sawdust on a fire put it out or feed it?')]
            ],
            q('Đám cháy xăng dầu không được dội nước, vì xăng nổi lên trên và lan ra. Gọi 114 trước, chỉ dập khi lửa còn nhỏ và có lối thoát.', 'Never pour water on a petrol fire: petrol floats and spreads. Call 114 first, and fight just a small fire with a clear way out.'),
            { svg: figP3, alt: q('Bình chữa cháy và ngọn lửa.', 'A fire extinguisher and a flame.') }),
          {
            id: 'c12na-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nung 16,8 g NaHCO₃ (M = 84) tới khi hết phản ứng: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Bay ra bao nhiêu gam CO₂ (M = 44)?', 'Heat 16.8 g of NaHCO₃ (M = 84) until it stops reacting: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. How many grams of CO₂ (M = 44) escape?'),
            figure: { svg: figP4, alt: q('Bột trắng nung ra khí.', 'White powder heated to give gas.') },
            answer: 4.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 8.8, feedback: q('Mấy phân tử NaHCO₃ mới cho một CO₂?', 'How many NaHCO₃ make one CO₂?') },
              { value: 2.2, feedback: q('Con chia đôi mấy lần rồi?', 'How many times did you halve?') }
            ],
            wrongFeedback: q('Tính số mol NaHCO₃ trước.', 'Find the moles of NaHCO₃ first.'),
            hint: q('Số mol CO₂ bằng một nửa.', 'Moles of CO₂ are half of that.'),
            explain: q('16,8 : 84 = 0,2 mol, cho 0,1 mol CO₂, nặng 0,1 × 44 = 4,4 g.', '16.8 : 84 = 0.2 mol, giving 0.1 mol of CO₂, 0.1 × 44 = 4.4 g.')
          },
          {
            id: 'c12na-p5', type: 'order', kind: 'predict',
            prompt: q('Làm muối từ nước biển ở ruộng muối. Xếp các bước.', 'Making salt from sea water in salt fields. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cho nước biển vào ruộng lúc thuỷ triều lên', 'Let sea water into the field at high tide') },
              { text: q('Phơi nắng nhiều ngày cho nước mặn đặc lại', 'Leave it in the sun for days until it is strong brine') },
              { text: q('Muối kết tinh trắng, cào thành từng đống', 'White salt crystals form and are raked into heaps') },
              { text: q('Rửa, trộn thêm iodine rồi đóng gói', 'Wash it, mix in iodine and pack it') }
            ],
            wrongFeedback: q('Muối chỉ hiện ra khi nước đã vơi nhiều.', 'Salt appears just when much of the water has gone.'),
            hint: q('Lấy nước, phơi, cào, đóng gói.', 'Fill, dry, rake, pack.'),
            explain: q('Mưa trái mùa một trận là muối tan hết, công cả tuần mất trắng. Người làm muối phải xem trời mỗi ngày.', 'One shower out of season dissolves it all and a week’s work is lost. Salt makers watch the sky every day.')
          },
          mc('c12na-p6', 'compute',
            q('Nhãn gói mì ghi 1,8 g sodium. Cứ 1 g sodium ứng với khoảng 2,5 g muối. Ăn mì và húp hết nước là ăn bao nhiêu gam muối?', 'A noodle pack lists 1.8 g of sodium. Each 1 g of sodium equals about 2.5 g of salt. Eat the noodles and drink all the soup: how many grams of salt is that?'),
            [
              [q('4,5 g', '4.5 g'), q('1,8 × 2,5. Mỗi ngày chỉ nên dưới 5 g.', '1.8 × 2.5. A whole day should stay under 5 g.'), true],
              [q('1,8 g', '1.8 g'), q('Đó là sodium. Muối còn có gì nữa?', 'That is sodium. What else is in salt?')],
              [q('4,3 g', '4.3 g'), q('Con cộng hay nhân?', 'Did you add or multiply?')],
              [q('0,7 g', '0.7 g'), q('Muối nặng hơn hay nhẹ hơn phần sodium trong nó?', 'Is salt heavier or lighter than the sodium in it?')]
            ],
            q('Bỏ nửa gói gia vị, chừa lại nước, thêm rau và trứng thì đỡ mặn hẳn. Con số 5 g mỗi ngày là lời khuyên của Tổ chức Y tế Thế giới cho người lớn.', 'Use half the sachet, leave the soup, add greens and an egg, and it is far less salty. The 5 g a day is World Health Organization advice for adults.'),
            { svg: figP6, alt: q('Gói mì và ion sodium.', 'A noodle pack and a sodium ion.') })
        ]
      },
      apply: {
        intro: q('Lọ sodium mua trên mạng, con diều dây dài, và nồi canh của bà.', 'A jar of sodium bought online, a kite on a long string, and Grandma’s soup.'),
        questions: [
          mc('c12na-a1', 'real-world',
            q('Anh họ khoe một lọ sodium ngâm dầu mua trên mạng, rủ ra ao ném xuống để quay video “nổ cho đã”. Con làm gì?', 'Your cousin shows off a jar of sodium in oil bought online and wants to throw it in the pond for an exploding video. What do you do?'),
            [
              [q('Không đi, đừng mở lọ, gọi người lớn tới ngay', 'Refuse, leave the jar shut, get an adult now'), q('Sodium văng ra dính vào da ướt vẫn cháy tiếp.', 'Flying sodium keeps burning on damp skin.'), true],
              [q('Đứng xa hơn mười bước rồi quay phim giúp anh', 'Stand ten steps back and film it for him'), q('Mảnh sodium đang cháy bắn được bao xa, con có chắc không?', 'How far do burning bits fly? Are you sure?')],
              [q('Chỉ ném một mẩu nhỏ thôi cho an toàn hơn', 'Throw just a small piece so that it is safer'), q('Ai cắt mẩu nhỏ ấy, và cắt bằng tay nào?', 'Who cuts that small piece, and with whose hands?')],
              [q('Đổ cả lọ xuống bồn cầu cho mất dấu luôn', 'Empty the jar down the toilet to get rid of it'), q('Trong bồn cầu có gì?', 'What is in a toilet?')]
            ],
            q('Người lớn hỏi trường học hoặc gọi 114 để được hướng dẫn xử lí. Chữa cháy sodium phải dùng cát khô, không dùng nước hay bình CO₂.', 'Adults can ask a school or call 114 for advice. A sodium fire needs dry sand, not water or a CO₂ extinguisher.'),
            { svg: figA1, alt: q('Lọ sodium ngâm dầu và ao nước.', 'A jar of sodium in oil and a pond.') }),
          mc('c12na-a2', 'connect',
            q('Diều bay thấp, dây ngắn thì con giữ chắc. Thả dây thật dài, diều ở tít xa thì gió giật một cái là tuột. Giống ý nào trong bài?', 'A kite on a short string is easy to hold. Let out a long string and one gust snatches it away. Which idea here is like that?'),
            [
              [q('Muối ăn lấy từ nước biển', 'Table salt comes from the sea'), q('Ví dụ nói về nguồn gốc hay về khoảng cách?', 'Is it about origin or about distance?')],
              [q('Mỗi ion cho một màu lửa', 'Each ion has its flame colour'), q('Màu của con diều có quan trọng không?', 'Does the kite’s colour matter?')],
              [q('NaHCO₃ nung thì ra khí', 'NaHCO₃ gives gas when hot'), q('Có thứ gì bị nung nóng ở đây không?', 'Is anything being heated?')],
              [q('Xuống dưới nhóm, càng dễ mất electron', 'Down the group, electrons go more easily'), q('Electron càng xa hạt nhân, lực giữ càng yếu.', 'The further from the nucleus, the weaker the hold.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dây diều dài vẫn là một sợi dây, còn lực hút của hạt nhân yếu đi thật sự khi ở xa.', 'The picture breaks at one point: a long string is still a string, while the pull of the nucleus truly weakens with distance.'),
            { svg: figA2, alt: q('Diều dây ngắn và diều dây dài.', 'A kite on a short string and one on a long string.') }),
          {
            id: 'c12na-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nội bị cao huyết áp mà vẫn thích canh mặn: “Nhạt thì ăn sao nổi.” Con nói với bà thế nào?', 'Grandma has high blood pressure but still likes salty soup: “I cannot eat it bland.” What do you say to her?'),
            figure: { svg: figA3, alt: q('Nồi canh và đống muối.', 'A pot of soup and a heap of salt.') },
            points: [
              q('Ăn nhiều sodium làm cơ thể giữ nước, huyết áp tăng.', 'Much sodium makes the body hold water and raises blood pressure.'),
              q('Bớt muối từ từ, vài tuần là lưỡi quen vị nhạt hơn.', 'Cut salt bit by bit; in some weeks the tongue adapts.'),
              q('Thêm chanh, hành, tiêu; muối potassium thì phải hỏi bác sĩ.', 'Add lime, onion, pepper; ask a doctor before potassium salt.')
            ],
            model: q('Con không bắt bà ăn nhạt liền đâu. Mặn quá thì người giữ nước, huyết áp lên, bà lại chóng mặt. Mình bớt mỗi tuần một chút, thêm hành, tiêu, vắt chanh cho đậm. Chén nước mắm chỉ chấm chứ đừng chan. Muối “giảm natri” có potassium, để con hỏi bác sĩ trước đã.', 'I am not asking you to go bland at once. Too much salt makes the body hold water and pushes your pressure up. Let us use a bit less each week, with onion, pepper and lime for taste. Dip in fish sauce, do not pour it. “Low-sodium” salt has potassium, so I will ask your doctor first.'),
            explain: q('Muối potassium có hại cho người bệnh thận hoặc đang uống một số thuốc huyết áp.', 'Potassium salt can harm people with kidney disease or on some blood pressure drugs.')
          }
        ],
        mission: q('Pha một muỗng baking soda vào giấm trong ly cao: bọt trào lên. Thử lại với giấm ấm. Lần nào trào nhanh hơn? Đứng cạnh bồn rửa mà làm.', 'Put a spoon of baking soda into vinegar in a tall glass: it foams over. Try again with warm vinegar. Which is faster? Do it by the sink.')
      },
      review: {
        cards: [
          { id: 'c12na-r1', front: q('Kim loại kiềm có mấy electron ngoài cùng?', 'How many outer electrons has an alkali metal?'), back: q('Một.', 'One.') },
          { id: 'c12na-r2', front: q('Từ Li xuống K, tính khử thay đổi thế nào?', 'How does reactivity change from Li to K?'), back: q('Mạnh dần.', 'It gets stronger.') },
          { id: 'c12na-r3', front: q('Màu lửa của Li, Na, K?', 'Flame colours of Li, Na and K?'), back: q('Đỏ, vàng, tím nhạt.', 'Red, yellow, pale violet.') },
          { id: 'c12na-r4', front: q('Nung NaHCO₃ được gì?', 'What does heating NaHCO₃ give?'), back: q('Na₂CO₃, CO₂ và nước.', 'Na₂CO₃, CO₂ and water.') },
          { id: 'c12na-r5', front: q('Dập cháy sodium bằng gì?', 'What puts out a sodium fire?'), back: q('Cát khô, không dùng nước.', 'Dry sand, never water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
