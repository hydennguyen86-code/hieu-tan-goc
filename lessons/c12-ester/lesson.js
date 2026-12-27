/* Lesson: c12-ester — Ester, lipid, chất béo: cấu tạo, gọi tên, thuỷ phân, cộng hydrogen (Hoá học 12, Chương 1, Bài 1). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-ester/ester-lab'].model, D = M.draw;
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
  function fat(x, y, w, bent) { var s = tile(x, y - 40, 14, 80, '#94a3b8'); [-28, 0, 28].forEach(function (d) { s += path('M' + (x + 14) + ',' + (y + d) + (bent ? ' H' + (x + w * 0.55) + ' L' + (x + w) + ',' + (y + d + 16) : ' H' + (x + w)), bent ? '#f97316' : '#2563eb', 6); }); return s; }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }
  function lard(x, y) { return tile(x - 30, y - 18, 60, 56, '#fff') + '<path d="M' + (x - 27) + ',' + (y + 2) + ' Q' + (x - 10) + ',' + (y - 14) + ' ' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 12) + ' ' + (x + 27) + ',' + (y + 2) + ' V' + (y + 35) + ' H' + (x - 27) + ' Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cat3() { return dot(40, 62, 13, '#475569') + dot(74, 62, 13, '#475569') + dot(74, 26, 11, '#dc2626') + path('M70,49 V38 M78,49 V38 M53,62 H61', INK, 4) + dot(108, 62, 11, '#dc2626') + path('M87,62 H97', INK, 4); }
  function nose(x, y) { return dot(x, y, 26, '#fcd9b6') + path('M' + (x + 4) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 8) + ' H' + (x + 4), INK, 4); }

  var figHook = card(bottle(60, 66, '#facc15') + sep(108) + lard(168, 56) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figEster = card(cat3() + dot(142, 62, 13, '#475569') + dot(176, 62, 13, '#475569') + path('M119,62 H129 M155,62 H163', INK, 4) + path('M28,96 H86', '#16a34a', 8) + path('M130,96 H190', '#2563eb', 8) + sep(216) + big(306, 74, 'RCOOR′', INK, 32), 126);
  var figName = card(big(124, 48, 'CH₃COOC₂H₅', INK, 30) + path('M36,68 H124', '#16a34a', 8) + path('M140,68 H214', '#2563eb', 8) + sep(250) + bottle(318, 66, '#fbcfe8'), 126);
  var figSmell = card(bottle(56, 66, '#fbcfe8') + steam(104, 40) + nose(182, 62) + sep(232) + drop(276, 62) + path('M306,48 L340,82 M340,48 L306,82', RED, 7), 126);

  /* learning part 2 */
  var figCut = card(big(52, 72, 'H₂SO₄', INK, 24) + path('M100,52 H164 M152,42 L164,52 L152,62 M164,78 H100 M112,68 L100,78 L112,88', INK, 5) + sep(192) + big(244, 72, 'NaOH', INK, 24) + go(294, 64, 366, 64, '#16a34a'), 126);
  var figFat = card(fat(60, 62, 200, false) + sep(292) + big(344, 74, '3 : 1', INK, 28), 126);
  var figTails = card(fat(20, 58, 100, false) + sep(140) + fat(160, 58, 100, true) + sep(284) + big(340, 74, '+ H₂', RED, 30), 126);

  /* where you meet it */
  var figAroma = card(banana(72, 62, '#facc15') + sep(140) + '<ellipse cx="200" cy="74" rx="26" ry="34" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + path('M200,38 V16 M190,38 L178,20 M210,38 L222,20', '#16a34a', 6) + sep(260) + bottle(326, 66, '#4ade80'), 126);
  var figOmega = card(fish(80, 62) + sep(150) + [[186, 48], [210, 66], [186, 84], [226, 42]].map(function (p) { return dot(p[0], p[1], 9, '#b45309'); }).join('') + sep(260) + bottle(326, 66, '#facc15'), 126);

  /* questions */
  var figC1 = card(bottle(70, 66, '#fbcfe8') + steam(124, 40) + nose(204, 62) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(big(66, 72, 'H₂SO₄', INK, 26) + sep(128) + big(190, 72, 'NaOH', INK, 26) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(126, 74, 'CH₃COOC₂H₅', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(bottle(56, 66, '#facc15') + sep(100) + big(142, 74, 'H₂', INK, 32) + go(178, 64, 246, 64, INK) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bottle(64, 66, '#facc15') + sep(118) + lard(180, 56) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(bottle(64, 66, '#fbcfe8') + sep(110) + big(182, 74, 'NaOH', INK, 30) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(fat(24, 58, 130, true) + sep(180) + big(226, 74, 'H₂', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(pot(76, 74, '#451a03') + steam(140, 34) + sep(192) + bottle(240, 66, '#78350f') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M26,40 H134 M26,56 H134 M26,72 H134 M26,88 H134', '#b45309', 8) + sep(156) + path('M174,46 L218,30 L262,52 M174,70 L220,88 L262,72 M178,96 L216,58 L260,96', '#b45309', 8) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(dot(72, 62, 40, '#78350f') + dot(72, 62, 29, '#fff') + sep(136) + bottle(196, 66, '#f8fafc') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(92, 74, 'RCOOR′', INK, 30) + sep(174) + fat(192, 58, 80, false) + sep(284) + fat(300, 58, 80, true), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-ester',
    version: 1,
    minutes: 45,
    summary: q('Mùi chuối, chai dầu ăn và hũ mỡ có chung một nhóm nguyên tử: COO. Hình dáng của đuôi quyết định chất béo đông hay chảy.', 'The smell of banana, a bottle of oil and a jar of lard share one group of atoms: COO. The shape of the tails decides whether a fat sets or runs.'),
    terms: [q('ester', 'ester'), q('thuỷ phân', 'hydrolysis'), q('chất béo', 'fat, triglyceride'), q('acid béo không no', 'unsaturated fatty acid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 1: Ester - Lipid', 'Grade 12 chemistry: esters and lipids (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hEuHcAhAwu8' },
      { kind: 'video', lang: 'en', source: 'FranklyChemistry', verified: '2026-12-27', title: q('Ester 3: cấu tạo của chất béo và dầu (tiếng Anh)', 'Esters 3. Structure of Fats and Oils.'), url: 'https://www.youtube.com/watch?v=hXNMWj7uPXs' }
    ],
    steps: {
      hook: {
        scenario: q('Con để chai dầu ăn và hũ mỡ heo cạnh nhau trong tủ lạnh. Hôm sau, dầu vẫn rót được, còn mỡ thì trắng đục, cứng lại. Cả hai đều là chất béo.', 'You leave a bottle of cooking oil and a jar of lard side by side in the fridge. Next day the oil still pours, while the lard is white and hard. Both are fats.'),
        prompt: q('Vì sao chỉ có mỡ đông lại?', 'Why does just the lard set?'),
        figure: { svg: figHook, alt: q('Chai dầu và hũ mỡ.', 'A bottle of oil and a jar of lard.') },
        options: [
          { text: q('Dầu có pha thêm nước', 'The oil has water in it') },
          { text: q('Phân tử dầu bị gập khúc', 'The oil molecules are bent') },
          { text: q('Mỡ có lẫn muối khoáng', 'The lard has salts in it') }
        ],
        answer: 2,
        reveal: q('Hai thứ gần như cùng một kiểu phân tử: một đầu nhỏ gắn ba đuôi carbon dài. Đuôi của mỡ phần nhiều thẳng nên xếp khít, dễ đông. Đuôi của dầu có nhiều nối đôi, mỗi nối đôi làm đuôi gập một khúc nên khó xếp khít.', 'Both have nearly the same kind of molecule: a small head with three long carbon tails. Lard’s tails are mostly straight, so they pack and set. Oil’s tails have many double bonds, each one a bend, so they pack badly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-ester/ester-lab',
        tasks: [
          { id: 'c12es-t1', auto: true, text: q('Mở Đông hay chảy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Set or runny. Get 4 cases right on the first guess.') },
          { id: 'c12es-t2', auto: true, text: q('Mở Gốc acid nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which acid. Get 4 cases right on the first guess.') },
          { id: 'c12es-t3', auto: false, text: q('Đọc nhãn chai dầu ăn ở nhà: bao nhiêu chất béo no, bao nhiêu không no? Đoán xem nó có đông trong tủ lạnh không. Làm xong thì đánh dấu.', 'Read the label on your cooking oil: how much is saturated, how much is not? Guess whether it would set in the fridge. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ester là gì', 'What an ester is'), items: [
              { svg: figEster, alt: q('Nhóm COO nối hai phần carbon.', 'A COO group joins two carbon parts.'), text: q('**Ester** có nhóm **COO** nối hai gốc: **RCOOR′**. Phần có C=O đến từ **acid**, phần kia từ **alcohol**.', 'An **ester** has a **COO** group joining two parts: **RCOOR′**. The C=O part is from an **acid**, the other from an **alcohol**.') },
              { svg: figName, alt: q('CH₃COOC₂H₅ chia hai phần.', 'CH₃COOC₂H₅ in two parts.'), text: q('**Gọi tên**: gốc alcohol trước, gốc acid đuôi **-ate** sau. CH₃COOC₂H₅ là **ethyl acetate**.', '**Naming**: the alcohol part first, then the acid part ending in **-ate**. CH₃COOC₂H₅ is **ethyl acetate**.') },
              { svg: figSmell, alt: q('Mùi bay tới mũi; không tan trong nước.', 'A smell reaches a nose; not soluble in water.'), text: q('Ester thường **dễ bay hơi**, nhiều chất có **mùi thơm**, và **ít tan** trong nước.', 'Small esters **evaporate easily**, many **smell nice**, and they **hardly dissolve** in water.') }
          ] },
          { type: 'check', question: mc('c12es-c1', 'explain',
            q('Mở lọ nước chùi móng tay chứa ethyl acetate, mùi bay khắp phòng. Vì sao ester này dễ bay hơi hơn acid có cùng số carbon?', 'Open nail polish remover made with ethyl acetate and the smell fills the room. Why does this ester evaporate more easily than an acid with as many carbons?'),
            [
              [q('Vì phân tử ester nhẹ hơn hẳn phân tử acid', 'Because its molecules are far lighter'), q('Cùng số carbon và oxygen thì khối lượng có chênh nhau nhiều không?', 'With as many carbons and oxygens, does the mass differ much?')],
              [q('Vì chúng không có liên kết hydrogen níu nhau', 'No hydrogen bonds hold them together'), q('Lực níu yếu thì phân tử dễ thoát ra thành hơi.', 'With a weak grip, molecules slip off as vapour.'), true],
              [q('Vì ester tự nóng lên khi gặp không khí', 'Because an ester heats up by itself in air'), q('Sờ vào lọ vừa mở, con thấy nóng hay mát?', 'Touch the opened bottle: is it hot or cool?')],
              [q('Vì hơi ester nhẹ hơn không khí nên bay lên', 'Because its vapour is lighter than air'), q('Phân tử có bốn carbon nặng hơn hay nhẹ hơn khí oxygen?', 'Is a four-carbon molecule heavier or lighter than oxygen gas?')]
            ],
            q('Ethyl acetate sôi ở 77 °C, còn acid cùng công thức C₄H₈O₂ sôi ở 164 °C. Hơi của nó dễ cháy, nên mở cửa sổ và tránh lửa.', 'Ethyl acetate boils at 77 °C, while the acid of the same formula C₄H₈O₂ boils at 164 °C. Its vapour burns easily, so open a window and keep flames away.'),
            { svg: figC1, alt: q('Lọ nước chùi móng tay và cái mũi.', 'A bottle of nail polish remover and a nose.') }) },
          { type: 'chain', title: q('Cắt ester và chất béo', 'Cutting esters, and fats'), items: [
              { svg: figCut, alt: q('Với acid hai chiều, với kiềm một chiều.', 'Two ways with acid, one way with alkali.'), text: q('**Thuỷ phân** là dùng nước cắt ester. Có acid thì **hai chiều**. Có kiềm thì **một chiều**, cho muối và alcohol.', '**Hydrolysis** cuts an ester with water. With acid it goes **both ways**. With alkali it goes **one way**, giving a salt and an alcohol.') },
              { svg: figFat, alt: q('Một glycerol gắn ba đuôi dài.', 'One glycerol with three long tails.'), text: q('**Chất béo** là ester của một **glycerol** với ba **acid béo**, tức acid có mạch carbon dài.', 'A **fat** is an ester of one **glycerol** with three **fatty acids**, acids with long carbon chains.') },
              { svg: figTails, alt: q('Đuôi thẳng, đuôi gập và H₂.', 'Straight tails, bent tails and H₂.'), text: q('Đuôi **no** thẳng: thường rắn. Đuôi **không no** gập khúc: thường lỏng. Cộng **H₂** thì hết khúc gập.', '**Saturated** tails are straight: usually solid. **Unsaturated** tails are bent: usually liquid. Adding **H₂** removes the bends.') }
          ] },
          { type: 'check', question: mc('c12es-c2', 'explain',
            q('Đun ester với dung dịch acid thì phản ứng dừng giữa chừng. Đun với NaOH thì gần như hết sạch ester. Vì sao khác nhau?', 'Heat an ester with dilute acid and the reaction stops midway. Heat it with NaOH and nearly all the ester goes. Why the difference?'),
            [
              [q('Vì NaOH sôi nóng hơn dung dịch acid nhiều', 'Because NaOH boils far hotter than the acid'), q('Nếu đun hai cốc ở cùng nhiệt độ thì sao?', 'What if both beakers are at the same temperature?')],
              [q('Vì acid làm cho ester đông cứng lại', 'Because the acid makes the ester set hard'), q('Trong cốc acid, ester có ngừng tan ra không, hay hai chiều cùng chạy?', 'In the acid beaker, has it all stopped, or do both directions run?')],
              [q('Vì NaOH biến acid sinh ra thành muối', 'NaOH turns the acid formed into a salt'), q('Muối ấy không quay lại ghép với alcohol được.', 'That salt cannot go back and join the alcohol.'), true],
              [q('Vì NaOH làm bay hết nước ở trong cốc', 'Because NaOH drives all the water off'), q('Dung dịch NaOH có chứa nước không?', 'Does NaOH solution contain water?')]
            ],
            q('Giống cửa quay một chiều ở siêu thị: đi qua rồi thì không lui lại được. Nấu xà phòng dựa vào chính điều này.', 'It is like a one-way gate at a shop: once through, there is no way back. Soap making relies on exactly this.'),
            { svg: figC2, alt: q('Hai lọ: H₂SO₄ và NaOH.', 'Two bottles: H₂SO₄ and NaOH.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figAroma, alt: q('Chuối, dứa, chai dầu gió xanh.', 'A banana, a pineapple, a bottle of green balm oil.'), text: q('Mùi **chuối**, mùi **dứa**, mùi **dầu gió xanh**: phần lớn nhờ các ester nhỏ.', 'The smells of **banana**, **pineapple** and **green balm oil** come largely from small esters.') },
              { svg: figOmega, alt: q('Con cá, hạt và chai dầu.', 'A fish, seeds and a bottle of oil.'), text: q('**Omega-3** có trong cá béo, **omega-6** trong dầu đậu nành. Cơ thể không tự làm ra, phải ăn vào.', '**Omega-3** is in oily fish, **omega-6** in soybean oil. The body cannot make them, so we must eat them.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Luật “no thì rắn” có ngoại lệ. Dầu dừa rất no nhưng đuôi ngắn, nên chỉ hơn 24 °C là chảy.', '“Saturated means solid” has exceptions. Coconut oil is very saturated, yet its tails are short, so it melts just above 24 °C.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Công thức ester, đuôi thẳng và đuôi gập.', 'The ester formula, straight and bent tails.') },
        keyPoints: [
          { svg: figEster, alt: q('Nhóm COO nối hai gốc.', 'COO joins two parts.'), text: q('Ester RCOOR′: phần có C=O từ acid, phần kia từ alcohol.', 'Ester RCOOR′: the C=O part from an acid, the other from an alcohol.') },
          { svg: figCut, alt: q('Hai chiều và một chiều.', 'Both ways and one way.'), text: q('Thuỷ phân bằng acid có hai chiều, bằng kiềm một chiều.', 'Acid hydrolysis goes both ways; alkaline goes one way.') },
          { svg: figTails, alt: q('Đuôi thẳng và đuôi gập.', 'Straight and bent tails.'), text: q('Chất béo đuôi thẳng dễ đông, đuôi gập thì lỏng.', 'Fats with straight tails set; bent tails stay liquid.') }
        ],
        links: [
          { lesson: 'c11-carboxylic', note: q('Acid ghép với alcohol thành ester và nước.', 'An acid joins an alcohol into an ester and water.') }
        ]
      },
      practice: {
        questions: [
          mc('c12es-p1', 'find-error',
            q('Tú nói: “CH₃COOC₂H₅ có nhóm COO nên nó là acid, nếm chắc chua như giấm.” Tú nhầm chỗ nào?', 'Tu says: “CH₃COOC₂H₅ has a COO group, so it is an acid and must taste sour like vinegar.” Where is the slip?'),
            [
              [q('Chất này không hề chứa oxygen', 'There is no oxygen in it at all'), q('Trong công thức có chữ O nào không?', 'Is there any O in the formula?')],
              [q('Giấm cũng không phải là acid', 'Vinegar is not an acid either'), q('Giấm làm quỳ tím đổi màu gì?', 'What does vinegar do to litmus?')],
              [q('Acid nào cũng ngọt chứ không chua', 'Acids all taste sweet, not sour'), q('Chanh, khế, giấm có vị gì?', 'How do lemons and vinegar taste?')],
              [q('Gắn sau COO là C₂H₅, không phải H', 'What follows COO is C₂H₅, not H'), q('Không có H để nhường thì không còn là acid.', 'With no H to give away, it is no longer an acid.'), true]
            ],
            q('Nhìn chỗ ngay sau COO: H là acid, gốc carbon là ester, Na là muối.', 'Look right after COO: H means acid, a carbon group means ester, Na means salt.'),
            { svg: figP1, alt: q('Công thức CH₃COOC₂H₅.', 'The formula CH₃COOC₂H₅.') }),
          mc('c12es-p2', 'what-if',
            q('Nhà máy sục hydrogen vào dầu đậu nành nóng, có nickel, tới khi hết sạch nối đôi. Để nguội thì được gì?', 'A factory bubbles hydrogen through hot soybean oil with nickel until no double bond is left. What is there once it cools?'),
            [
              [q('Nước và khí carbonic', 'Water and carbon dioxide gas'), q('Đó là khi đốt dầu. Ở đây có oxygen không?', 'That is burning. Is there oxygen here?')],
              [q('Dầu vẫn lỏng như cũ, chỉ đổi màu', 'Oil as runny as before, another colour'), q('Hết khúc gập thì các đuôi xếp với nhau ra sao?', 'With the bends gone, how do the tails pack?')],
              [q('Khối chất béo rắn, màu trắng', 'A solid white block of fat'), q('Đuôi đã thẳng nên xếp khít với nhau.', 'The tails are straight now, so they pack tightly.'), true],
              [q('Bánh xà phòng và glycerol', 'A bar of soap and glycerol'), q('Muốn có xà phòng thì cần kiềm. Ở đây có kiềm không?', 'Soap needs an alkali. Is there any here?')]
            ],
            q('Nếu dừng giữa chừng, một phần nối đôi đổi sang dạng trans, hại tim mạch. Thấy nhãn ghi “hydro hoá một phần” thì nên tránh.', 'If stopped midway, some double bonds switch to the trans form, bad for the heart. If a label says “partially hydrogenated”, avoid it.'),
            { svg: figP2, alt: q('Chai dầu và khí H₂.', 'A bottle of oil and H₂ gas.') }),
          mc('c12es-p3', 'explain',
            q('Chai dầu ăn mở nắp để lâu có mùi hôi. Hũ mỡ bò để cùng chỗ thì chậm hôi hơn. Vì sao?', 'An opened bottle of cooking oil goes smelly after a while. A jar of beef fat beside it is slower to spoil. Why?'),
            [
              [q('Vì dầu lỏng nên bụi rơi vào nhiều hơn', 'As it is runny, more dust falls in'), q('Đậy nắp kín không có bụi, dầu cũ có hôi không?', 'With the lid on and no dust, does old oil still smell?')],
              [q('Vì dầu có nhiều nối đôi, dễ bị oxygen phá', 'Oxygen attacks its many double bonds'), q('Mạch bị cắt vụn thành những chất nhỏ có mùi.', 'The chains break into small smelly bits.'), true],
              [q('Vì mỡ bò có sẵn thuốc chống mốc ở trong', 'As beef fat has mould killer inside it'), q('Mùi hôi này do mốc, hay do không khí?', 'Is this smell from mould or from air?')],
              [q('Vì dầu tự biến trở lại thành hạt đậu', 'Because the oil turns back into beans'), q('Có phản ứng nào ghép dầu thành hạt không?', 'Can any reaction build a bean from oil?')]
            ],
            q('Vì vậy nên đậy kín, để chỗ tối và mát, mua chai vừa đủ dùng. Dầu đã hôi thì bỏ.', 'So close it well, keep it dark and cool, and buy just what you will use. Throw out oil that smells.'),
            { svg: figP3, alt: q('Chai dầu và hũ mỡ.', 'A bottle of oil and a jar of fat.') }),
          {
            id: 'c12es-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đun 17,6 g ethyl acetate (M = 88) với NaOH dư tới khi phản ứng hết. Thu được bao nhiêu gam ethanol (M = 46)?', '17.6 g of ethyl acetate (M = 88) is heated with extra NaOH until all of it reacts. How many grams of ethanol (M = 46) form?'),
            figure: { svg: figP4, alt: q('Lọ ethyl acetate và NaOH.', 'A bottle of ethyl acetate and NaOH.') },
            answer: 9.2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 17.6, feedback: q('Một phân tử ester có nặng bằng một phân tử ethanol không?', 'Does one ester molecule weigh the same as one ethanol molecule?') },
              { value: 16.4, feedback: q('Đó là gam muối CH₃COONa. Đề hỏi chất nào?', 'That is grams of the salt CH₃COONa. Which substance is asked for?') }
            ],
            wrongFeedback: q('Đổi gam ester ra mol trước.', 'Turn the grams of ester into moles first.'),
            hint: q('Mỗi mol ester cho đúng một mol ethanol.', 'Each mole of ester gives exactly one mole of ethanol.'),
            explain: q('17,6 : 88 = 0,2 mol. 0,2 × 46 = 9,2 g ethanol, kèm 16,4 g muối natri.', '17.6 : 88 = 0.2 mol. 0.2 × 46 = 9.2 g of ethanol, along with 16.4 g of sodium salt.')
          },
          {
            id: 'c12es-p5', type: 'order', kind: 'predict',
            prompt: q('Con ăn một muỗng dầu trộn salad. Xếp chặng đường của nó trong người con.', 'You eat a spoon of salad oil. Put its journey through your body in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mật tách dầu thành những giọt li ti', 'Bile splits the oil into tiny droplets') },
              { text: q('Enzyme lipase cắt chất béo ra', 'The enzyme lipase cuts the fat apart') },
              { text: q('Thành ruột hấp thu các mảnh đã cắt', 'The gut wall takes in the cut pieces') },
              { text: q('Các mảnh ghép lại, theo máu tới tế bào', 'The pieces rejoin and ride the blood to cells') }
            ],
            wrongFeedback: q('Enzyme làm việc với giọt to hay giọt nhỏ thì nhanh hơn?', 'Does an enzyme work faster on large or small drops?'),
            hint: q('Chia nhỏ, cắt, hấp thu, chở đi.', 'Split up, cut, take in, carry off.'),
            explain: q('Lipase cắt ester ở 37 °C, không cần kiềm đặc hay đun sôi. Một gam chất béo cho khoảng 9 kcal.', 'Lipase cuts esters at 37 °C with no strong alkali and no boiling. One gram of fat gives about 9 kcal.')
          },
          mc('c12es-p6', 'compute',
            q('Triolein có M = 884 g/mol, mỗi phân tử có 3 nối đôi C=C. Cần bao nhiêu gam H₂ để làm no hết 88,4 kg triolein?', 'Triolein has M = 884 g/mol and 3 C=C double bonds in each molecule. How many grams of H₂ will saturate 88.4 kg of it?'),
            [
              [q('600 g', '600 g'), q('100 mol chất béo cần 300 mol H₂.', '100 mol of fat needs 300 mol of H₂.'), true],
              [q('200 g', '200 g'), q('Mỗi phân tử có mấy nối đôi cần H₂?', 'How many double bonds in each molecule need H₂?')],
              [q('300 g', '300 g'), q('Đó là số mol H₂. Một mol H₂ nặng mấy gam?', 'That is moles of H₂. What does a mole of H₂ weigh?')],
              [q('900 g', '900 g'), q('Con nhân thêm 3 một lần nữa rồi.', 'You multiplied by 3 once too often.')]
            ],
            q('88 400 : 884 = 100 mol. 100 × 3 × 2 = 600 g. Hơn nửa kí khí đã làm đông gần một tạ dầu.', '88 400 : 884 = 100 mol. 100 × 3 × 2 = 600 g. Just over half a kilo of gas sets nearly 90 kg of oil.'),
            { svg: figP6, alt: q('Phân tử chất béo đuôi gập và H₂.', 'A fat molecule with bent tails and H₂.') })
        ]
      },
      apply: {
        intro: q('Chảo dầu cũ, bó đũa, và lời quảng cáo dầu dừa.', 'Old frying oil, a bundle of chopsticks, and a coconut oil advert.'),
        questions: [
          mc('c12es-a1', 'real-world',
            q('Dầu chiên đã sẫm đen, có mùi khét. Ba định lọc lại để dành chiên tiếp cho đỡ phí. Nên làm sao?', 'The frying oil has gone dark and smells burnt. Dad plans to strain it and fry with it again to save money. What is best?'),
            [
              [q('Để nguội, rót vào chai cũ, bỏ vào thùng rác', 'Let it cool, pour it in an old bottle, bin it'), q('Bỏ dầu ấy là đúng, và không làm nghẹt ống cống.', 'Throwing it out is right, and the drain stays clear.'), true],
              [q('Lọc qua giấy cho thật trong rồi chiên tiếp', 'Strain it through paper until clear, then reuse'), q('Giấy giữ được cặn. Chất đã tan trong dầu thì sao?', 'Paper stops crumbs. What about things dissolved in the oil?')],
              [q('Pha thêm một nửa dầu mới cho loãng mùi khét', 'Mix in half as much fresh oil to thin the smell'), q('Loãng đi rồi, chất xấu có biến mất không?', 'Once thinned, are the bad substances gone?')],
              [q('Đổ xuống bồn rửa rồi xả thêm nước nóng', 'Tip it down the sink and rinse with hot water'), q('Ra tới ống lạnh, dầu mỡ đọng lại ở đâu?', 'In the cold pipe, where does the fat end up?')]
            ],
            q('Dầu nóng lâu sinh ra chất kích ứng và chất hại. Chiên lửa vừa, đừng để dầu bốc khói, và dùng ít lần thôi.', 'Oil kept hot for long forms irritating and harmful substances. Fry at medium heat, never let it smoke, and reuse it little.'),
            { svg: figA1, alt: q('Nồi dầu sẫm màu và chai cũ.', 'A pot of dark oil and an old bottle.') }),
          mc('c12es-a2', 'connect',
            q('Bó đũa thẳng thì chặt cứng. Trộn vài cành cây cong vào thì bó lỏng ra, lắc nhẹ là tuột. Giống ý nào trong bài?', 'A bundle of straight chopsticks is firm. Mix in some crooked twigs and it goes loose and slides at a shake. Which idea here is like that?'),
            [
              [q('Ester có mùi thơm', 'Esters smell nice'), q('Ví dụ có nói gì về mùi không?', 'Is there anything about smell here?')],
              [q('Kiềm cắt ester ra', 'Alkali cuts esters'), q('Trong ví dụ có chiếc đũa nào bị cắt không?', 'Is any stick being cut?')],
              [q('Dầu không tan trong nước', 'Oil and water stay apart'), q('Ví dụ có hai thứ không chịu trộn vào nhau không?', 'Are there two things that refuse to mix?')],
              [q('Đuôi có nối đôi thì khó đông', 'Tails with double bonds hardly set'), q('Khúc cong chen vào giữa nên không xếp khít.', 'A bend gets in the way, so they cannot pack.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đũa nằm yên, còn phân tử luôn rung lắc, nóng lên là tự tuột khỏi nhau.', 'The picture breaks at one point: chopsticks lie still, while molecules always jiggle and slide apart when warmed.'),
            { svg: figA2, alt: q('Bó đũa thẳng và những cành cong.', 'Straight chopsticks and crooked twigs.') }),
          {
            id: 'c12es-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nghe quảng cáo: “Thay hết dầu trong bếp bằng dầu dừa thì mỡ máu giảm.” Con nói gì với bà?', 'Grandma hears an advert: “Swap all your cooking oil for coconut oil and your blood fats will drop.” What do you tell her?'),
            figure: { svg: figA3, alt: q('Quả dừa và chai dầu dừa.', 'A coconut and a bottle of coconut oil.') },
            points: [
              q('Dầu dừa phần lớn là chất béo no.', 'Coconut oil is mostly saturated fat.'),
              q('Nhiều chất béo no dễ làm tăng mỡ máu xấu.', 'Much saturated fat tends to raise bad cholesterol.'),
              q('Nên dùng dầu nhiều nối đôi hơn, vừa phải, và hỏi bác sĩ.', 'Prefer less saturated oils, in small amounts, and ask a doctor.')
            ],
            model: q('Bà ơi, dầu dừa có tới hơn 80% là chất béo no, ăn nhiều dễ làm mỡ máu xấu tăng chứ không giảm. Bà thích mùi thơm thì thỉnh thoảng dùng một ít. Hằng ngày mình dùng dầu đậu nành, dầu mè, vừa phải thôi. Bà đang uống thuốc mỡ máu thì hỏi bác sĩ trước khi đổi.', 'Grandma, over 80% of coconut oil is saturated fat, and a lot of it tends to raise bad cholesterol, not lower it. If you love the smell, use a little now and then. Day to day, let us use soybean or sesame oil, in small amounts. If you take medicine for this, ask the doctor first.'),
            explain: q('Nghe “dầu này tốt”, hãy hỏi: đuôi của nó no hay không no, và ăn bao nhiêu?', 'When an oil is called “healthy”, ask: are its tails saturated, and how much do you eat?')
          }
        ],
        mission: q('Rót một muỗng dầu ăn, một muỗng dầu dừa hoặc mỡ vào hai chén, để ngăn mát một đêm. Chén nào đông? Sờ thử, rồi để ra ngoài xem bao lâu thì chảy.', 'Put a spoon of cooking oil and a spoon of coconut oil or lard in two cups and chill overnight. Which one sets? Touch it, then time how long it takes to melt.')
      },
      review: {
        cards: [
          { id: 'c12es-r1', front: q('Ester có nhóm nguyên tử nào?', 'Which group of atoms does an ester have?'), back: q('Nhóm COO nối hai gốc carbon.', 'COO joining two carbon parts.') },
          { id: 'c12es-r2', front: q('CH₃COOC₂H₅ tên là gì?', 'What is CH₃COOC₂H₅ called?'), back: q('Ethyl acetate.', 'Ethyl acetate.') },
          { id: 'c12es-r3', front: q('Thuỷ phân ester trong kiềm cho ra gì?', 'What does alkaline hydrolysis of an ester give?'), back: q('Muối của acid và alcohol, một chiều.', 'The acid’s salt and an alcohol, one way.') },
          { id: 'c12es-r4', front: q('Chất béo được tạo từ gì?', 'What is a fat made from?'), back: q('Một glycerol và ba acid béo.', 'One glycerol and three fatty acids.') },
          { id: 'c12es-r5', front: q('Vì sao dầu lỏng mà mỡ đông?', 'Why is oil liquid while lard sets?'), back: q('Đuôi của dầu nhiều nối đôi nên gập khúc, khó xếp khít.', 'Oil’s tails have many double bonds, so they bend and pack badly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
