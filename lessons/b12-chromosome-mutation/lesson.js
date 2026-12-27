/* Lesson: b12-chromosome-mutation — Đột biến nhiễm sắc thể (Sinh học 12, Bài 12). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-chromosome-mutation/count-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', GN = '#16a34a', RD = '#dc2626';
  var COL = { A: '#bfdbfe', B: '#fde68a', C: '#bbf7d0', D: '#fecaca' };
  function seq(x, y, s) { var o = '', i; for (i = 0; i < s.length; i += 1) o += '<rect x="' + (x + i * 36) + '" y="' + y + '" width="36" height="46" fill="' + COL[s[i]] + '" stroke="' + INK + '" stroke-width="3"/>' + big(x + 18 + i * 36, y + 31, s[i], INK, 23); return o; }
  function rd(x, c, y1, y2) { return path('M' + x + ',' + (y1 || 34) + ' V' + (y2 || 90), c, 9); }
  function rds(x, n, c) { var o = '', i; for (i = 0; i < n; i += 1) o += rd(x + i * 14, c); return o; }
  function wheat(x) { return path('M' + x + ',104 V40 M' + x + ',54 L' + (x + 11) + ',38 M' + x + ',54 L' + (x - 11) + ',38 M' + x + ',72 L' + (x + 11) + ',56 M' + x + ',72 L' + (x - 11) + ',56 M' + x + ',90 L' + (x + 11) + ',74 M' + x + ',90 L' + (x - 11) + ',74', '#ca8a04', 5); }
  function weed(x) { return path('M' + x + ',104 V60 M' + x + ',104 Q' + (x - 4) + ',80 ' + (x - 16) + ',70 M' + x + ',104 Q' + (x + 4) + ',80 ' + (x + 16) + ',70', '#65a30d', 5); }
  function melon(x) { return '<path d="M' + (x - 46) + ',46 H' + (x + 46) + ' Q' + (x + 42) + ',96 ' + x + ',98 Q' + (x - 42) + ',96 ' + (x - 46) + ',46 Z" fill="#f87171" stroke="' + GN + '" stroke-width="7"/>'; }
  function berry(x, k) { return '<path d="M' + (x - 22 * k) + ',' + (66 - 16 * k) + ' H' + (x + 22 * k) + ' Q' + (x + 20 * k) + ',' + (66 + 16 * k) + ' ' + x + ',' + (66 + 30 * k) + ' Q' + (x - 20 * k) + ',' + (66 + 16 * k) + ' ' + (x - 22 * k) + ',' + (66 - 16 * k) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 14 * k) + ',' + (66 - 20 * k) + ' H' + (x + 14 * k), GN, 7); }
  function book(x, c) { return tile(x, 34, 18, 62, c); }

  var figHook = card(weed(58) + big(110, 76, '14', INK, 34) + sep(154) + wheat(192) + big(240, 76, '42', INK, 34) + sep(282) + big(340, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDel = card(seq(26, 40, 'ABCD') + go(184, 63, 222, 63, INK) + seq(240, 40, 'ABD'), 126);
  var figDup = card(seq(30, 40, 'ABBC') + sep(196) + seq(222, 40, 'ACBD'), 126);
  var figTrans = card(path('M36,44 H150', BL, 14) + path('M36,84 H110', OR, 14) + go(174, 62, 212, 62, INK) + path('M238,44 H320', BL, 14) + path('M320,44 H350', OR, 14) + path('M238,84 H282', OR, 14) + path('M282,84 H314', BL, 14), 126);

  /* learning part 2 */
  var figNon = card(rds(36, 2, BL) + go(72, 62, 108, 62, INK) + dot(160, 62, 36, '#fef9c3') + path('M152,42 V82 M168,42 V82', BL, 9) + sep(218) + dot(276, 62, 36, '#fef9c3'), 126);
  var figAneu = card(rds(40, 2, BL) + rds(94, 2, GN) + rds(148, 3, RD) + sep(208) + rds(238, 2, BL) + rds(292, 2, GN) + rds(350, 1, RD), 126);
  var figPoly = card(rds(40, 3, BL) + rds(108, 3, GN) + rds(176, 3, OR) + sep(228) + '<path d="M246,68 Q256,50 276,56 Q272,78 246,68 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M296,70 Q318,24 370,36 Q362,94 296,70 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>', 126);

  /* where you meet it */
  var figFruit = card(banana(60, 62, '#fde047') + sep(120) + berry(156, 0.45) + go(182, 62, 214, 62, INK) + berry(254, 1.1) + sep(298) + big(342, 74, '8n', INK, 32), 126);
  var figScreen = card(man(52, 40) + man(102, 40) + sep(136) + tile(162, 30, 74, 64, '#fff') + path('M176,48 H220 M176,62 H220 M176,76 H204', GREY, 4) + sep(262) + rds(300, 3, RD) + big(354, 74, '?', RED, 34), 126);

  /* questions */
  var figC1 = card(seq(34, 40, 'ACBD') + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(rd(50, BL, 20, 104) + rd(66, BL, 20, 104) + rd(82, BL, 20, 104) + sep(116) + rd(150, OR, 66, 88) + rd(166, OR, 66, 88) + rd(182, OR, 66, 88) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(wheat(50) + wheat(84) + wheat(118) + sep(154) + rds(184, 4, BL) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dot(74, 62, 38, '#fef9c3') + path('M60,44 V80 M74,44 V80 M88,44 V80', BL, 8) + drop(140, 58) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(big(66, 76, '64', INK, 34) + big(112, 74, '×', INK, 28) + big(158, 76, '62', INK, 34) + sep(200) + big(240, 76, '63', RED, 34) + sep(278) + big(340, 84, '?', RED, 54), 126);
  var figP4 = card(big(66, 76, '4n', INK, 36) + big(118, 74, '×', INK, 28) + big(170, 76, '2n', INK, 36) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M46,44 Q72,36 98,44 Q92,84 72,104 Q52,84 46,44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M72,38 V18 M64,38 L52,20 M80,38 L92,20', GN, 6) + big(130, 74, '×', INK, 28) + dot(190, 64, 36, '#86efac') + path('M190,98 V60 M190,76 L172,60 M190,76 L208,60', GN, 4) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M34,92 Q70,60 110,88 Q140,104 170,80', GN, 6) + flower(70, 50) + flower(134, 50) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(book(40, '#93c5fd') + book(62, '#fde68a') + book(84, '#86efac') + book(106, '#fca5a5') + sep(146) + path('M176,42 H216 M176,62 H216 M176,82 H216', INK, 5) + go(236, 90, 236, 36, RD) + sep(264) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(melon(82) + sep(156) + man(204, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(seq(24, 40, 'ABD') + sep(150) + rds(172, 2, BL) + rds(214, 3, RD) + sep(262) + rds(284, 3, BL) + rds(340, 3, GN), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-chromosome-mutation',
    version: 1,
    minutes: 45,
    summary: q('Nhiễm sắc thể có thể đổi hình dạng: mất, lặp, đảo hay chuyển đoạn. Số chiếc cũng có thể đổi: lệch vài chiếc, hoặc thêm hẳn cả bộ.', 'A chromosome can change shape: a piece is lost, repeated, turned or moved. The number can change too: a few more or fewer, or whole extra sets.'),
    terms: [q('đột biến cấu trúc', 'structural mutation'), q('lệch bội', 'aneuploidy'), q('đa bội', 'polyploidy'), q('chuyển đoạn', 'translocation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12: Đột biến nhiễm sắc thể', 'Grade 12 biology: chromosome mutation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HwdwQaD8iV0' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Thay đổi số lượng và cấu trúc nhiễm sắc thể (tiếng Anh)', 'Alteration of Chromosome Number and Structure'), url: 'https://www.youtube.com/watch?v=mKnbGnEQO8M' }
    ],
    steps: {
      hook: {
        scenario: q('Loài cỏ dại tổ tiên có 14 nhiễm sắc thể trong mỗi tế bào. Lúa mì làm bánh mì thì có tới 42.', 'A wild grass, its ancestor, has 14 chromosomes in each cell. The wheat in our bread has as many as 42.'),
        prompt: q('Số dư ra từ đâu tới?', 'Where did the extra ones come from?'),
        figure: { svg: figHook, alt: q('Cỏ dại 14, lúa mì 42.', 'Wild grass 14, wheat 42.') },
        options: [
          { text: q('Lúa mì hút thêm từ đất', 'Wheat took them up from the soil') },
          { text: q('Lúa mì được nấu chín', 'The wheat was cooked') },
          { text: q('Nhiều loài cỏ gộp lại', 'Several grasses joined') }
        ],
        answer: 2,
        reveal: q('Hai loài cỏ lai với nhau, cây con khó kết hạt vì các chiếc không có đôi. Rồi có cây tự gấp đôi cả bộ, chiếc nào cũng có đôi, lại kết hạt. Chuyện ấy xảy ra hai lần, gộp ba loài cỏ vào một cây. Người xưa thấy hạt to thì giữ lại trồng.', 'Two grasses crossed. The young plant hardly set seed, as its chromosomes had no partners. Then one doubled its whole set; each had a partner and it could seed again. This happened twice, joining three grasses in one plant. People saw big grains and kept them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-chromosome-mutation/count-lab',
        tasks: [
          { id: 'b12cm-t1', auto: true, text: q('Mở Khúc nào lạ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Odd piece. Get 4 cases right on the first guess.') },
          { id: 'b12cm-t2', auto: true, text: q('Mở Đếm chiếc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count them. Get 4 cases right on the first guess.') },
          { id: 'b12cm-t3', auto: false, text: q('Viết tên mình bằng chữ in lên giấy, cắt rời từng chữ. Xếp lại cho ra bốn kiểu: mất, lặp, đảo và chuyển sang tên bạn. Làm xong thì đánh dấu.', 'Write your name in capitals and cut out the letters. Lay them out to show four changes: lost, repeated, turned, moved to a friend’s name. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đổi hình dạng', 'A change of shape'), items: [
              { svg: figDel, alt: q('Mất khúc C.', 'The piece C is lost.'), text: q('**Mất đoạn**: một khúc đứt ra và mất. Mất nhiều gene thì thường **rất nặng**.', '**Deletion**: a piece breaks off and is lost. Losing many genes is usually **very serious**.') },
              { svg: figDup, alt: q('Khúc B lặp lại; khúc BC đảo ngược.', 'B is repeated; BC is turned round.'), text: q('**Lặp đoạn**: một khúc có hai lần. **Đảo đoạn**: một khúc đứt ra, quay ngược rồi nối lại.', '**Duplication**: a piece is there twice. **Inversion**: a piece breaks out, turns round and rejoins.') },
              { svg: figTrans, alt: q('Hai chiếc khác loại đổi khúc.', 'Two unlike chromosomes trade pieces.'), text: q('**Chuyển đoạn**: khúc của chiếc này nối sang **chiếc khác loại**. Một số bệnh ung thư máu bắt đầu như vậy.', '**Translocation**: a piece joins a chromosome of **another kind**. Some blood cancers start like this.') }
          ] },
          { type: 'check', question: mc('b12cm-c1', 'explain',
            q('Đảo đoạn không làm mất gene nào, người mang nó thường khoẻ. Vậy mà họ có thể khó sinh con. Vì sao?', 'An inversion loses no gene, and people with one are usually well. Yet they may find it hard to have children. Why?'),
            [
              [q('Vì đoạn đảo khiến họ không còn tạo được tế bào nào nữa', 'The turned piece stops them from making any cell at all'), q('Họ vẫn khoẻ, vậy tế bào của họ có chia không?', 'They are well, so do their cells divide?')],
              [q('Vì lúc giảm phân hai chiếc bắt cặp lệch, giao tử dễ thiếu gene', 'In meiosis the pair fits badly, so gametes may lack genes'), q('Phôi từ giao tử ấy thường không lớn nổi.', 'Embryos from such gametes often cannot grow.'), true],
              [q('Vì đoạn đảo lây sang vợ hoặc chồng qua đường ăn uống', 'The turned piece spreads to the partner through shared food'), q('Nhiễm sắc thể có đi theo thức ăn sang người khác không?', 'Do chromosomes pass to others in food?')],
              [q('Vì gene trong đoạn đảo luôn luôn bị hỏng hết cả', 'The genes inside the piece are always ruined'), q('Đề nói người mang nó có khoẻ không?', 'Does the question say carriers are well?')]
            ],
            q('Nhờ xem nhiễm sắc thể, bác sĩ giải thích được nhiều ca sẩy thai mà trước đây người ta đổ lỗi cho người mẹ.', 'By looking at chromosomes, doctors can explain many miscarriages that mothers used to be blamed for.'),
            { svg: figC1, alt: q('Một chiếc có khúc quay ngược.', 'A chromosome with a turned piece.') }) },
          { type: 'chain', title: q('Đổi số chiếc', 'A change of number'), items: [
              { svg: figNon, alt: q('Hai chiếc vào cùng một tế bào.', 'Both go into the same cell.'), text: q('Khi tạo giao tử, đôi lúc một cặp **không tách nhau**, cả hai chiếc về **cùng một phía**.', 'When gametes form, a pair sometimes **fails to part**, and both go to the **same side**.') },
              { svg: figAneu, alt: q('Ba chiếc; hoặc chỉ còn một.', 'Three of a kind; or just one left.'), text: q('**Lệch bội**: thừa hoặc thiếu **vài chiếc**. Ở người, thừa một chiếc số 21 gây hội chứng Down.', '**Aneuploidy**: **a few** more or fewer. In humans an extra 21 causes Down syndrome.') },
              { svg: figPoly, alt: q('Loại nào cũng ba chiếc, lá to hơn.', 'Three of every kind; a bigger leaf.'), text: q('**Đa bội**: thêm **hẳn cả bộ**. Ở cây, tế bào thường to hơn, lá và quả lớn hơn.', '**Polyploidy**: **whole extra sets**. In plants the cells, leaves and fruit are often bigger.') }
          ] },
          { type: 'check', question: mc('b12cm-c2', 'predict',
            q('Chiếc số 1 mang khoảng 2 000 gene, chiếc số 21 mang hơn 200 gene. Phôi thừa một chiếc nào thì khó sống hơn?', 'Chromosome 1 carries about 2 000 genes, chromosome 21 a little over 200. An extra copy of which one makes it harder for an embryo to live?'),
            [
              [q('Như nhau, vì đều chỉ thừa một chiếc', 'The same, as each is just one extra'), q('Một chiếc mang bao nhiêu gene, chiếc kia bao nhiêu?', 'How many genes does each one carry?')],
              [q('Chiếc 21, vì nhỏ nên len lỏi khắp nơi', '21, as it is small and gets everywhere'), q('Nhiễm sắc thể có chạy khỏi nhân đi lung tung không?', 'Do chromosomes wander out of the nucleus?')],
              [q('Chiếc 1, vì thừa nhiều gene cùng lúc', '1, as far more genes are extra at once'), q('Càng nhiều gene lệch liều thì càng khó sống.', 'The more genes at the wrong dose, the harder it is.'), true],
              [q('Không chiếc nào, thừa gene thì càng khoẻ', 'Neither, since extra genes make it stronger'), q('Thêm gấp rưỡi mọi gia vị thì món ăn có ngon hơn không?', 'Is a dish better with half as much again of some spices?')]
            ],
            q('Vì vậy trẻ sinh ra thừa một chiếc số 21 có thể sống tới tuổi già, còn thừa chiếc số 1 thì gần như không gặp ở trẻ sơ sinh.', 'So people born with an extra 21 can live to old age, while an extra chromosome 1 is almost never seen in a newborn.'),
            { svg: figC2, alt: q('Ba chiếc lớn, ba chiếc nhỏ.', 'Three big ones and three small ones.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFruit, alt: q('Chuối; dâu rừng nhỏ, dâu vườn to.', 'A banana; wild and garden strawberries.'), text: q('**Chuối nhà** có ba bộ. **Dâu tây** vườn có tám bộ, quả to hơn hẳn dâu rừng.', '**Bananas** have three sets. Garden **strawberries** have eight, with far bigger fruit than wild ones.') },
              { svg: figScreen, alt: q('Gặp bác sĩ, đọc giấy, còn dấu hỏi.', 'A doctor, a form, and a question mark.'), text: q('Khi mang thai có thể **xét nghiệm sàng lọc**. Kết quả chỉ là **ước chừng**, cần bác sĩ giải thích.', 'In pregnancy there are **screening tests**. The result is just an **estimate**, so a doctor must explain it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ mỗi chiếc là một thanh thẳng. Thật ra có người mang hai loại tế bào, loại đủ và loại lệch, nên dấu hiệu nhẹ nặng khác nhau.', 'Here each chromosome is a plain bar. In fact some people have two kinds of cells, normal and changed, so signs vary from mild to severe.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mất một khúc; thừa một chiếc; thừa cả bộ.', 'A lost piece; one extra; a whole extra set.') },
        keyPoints: [
          { svg: figDup, alt: q('Đổi khúc.', 'Pieces.'), text: q('Khúc có thể mất, lặp, đảo hoặc chuyển.', 'Pieces can be lost, repeated, turned or moved.') },
          { svg: figAneu, alt: q('Lệch bội.', 'Aneuploidy.'), text: q('Lệch bội là thừa hoặc thiếu vài chiếc.', 'Aneuploidy is a few more or fewer.') },
          { svg: figPoly, alt: q('Đa bội.', 'Polyploidy.'), text: q('Đa bội là thêm cả bộ, hay gặp ở cây.', 'Polyploidy adds whole sets, often in plants.') }
        ],
        links: [
          { lesson: 'b12-chromosome', note: q('Phải biết bộ 2n bình thường mới thấy chỗ lệch.', 'You need the normal 2n set to spot what has changed.') },
          { lesson: 'b12-mutation', note: q('Đột biến gene đổi vài chữ, ở đây đổi cả khúc dài.', 'Gene mutations change a few letters; here whole long pieces change.') },
          { lesson: 'b12-linkage', note: q('Hoán vị đổi khúc giữa hai chiếc tương đồng nên không phải đột biến.', 'Crossing over swaps matching pieces, so it is not a mutation.') }
        ]
      },
      practice: {
        questions: [
          mc('b12cm-p1', 'find-error',
            q('Một bạn viết: “Thừa một chiếc đã sinh bệnh, vậy cây thừa cả bộ thì phải yếu lắm.” Bạn quên điều gì?', 'A classmate writes: “One extra chromosome causes illness, so a plant with a whole extra set must be very weak.” What was forgotten?'),
            [
              [q('Cây không có nhiễm sắc thể', 'Plants have no chromosomes'), q('Vậy trong tế bào hành người ta đếm cái gì?', 'Then what do people count in onion cells?')],
              [q('Cây thì không bao giờ bị đột biến', 'Plants never have mutations'), q('Giống nho không hạt từ đâu mà có?', 'Where did seedless grapes come from?')],
              [q('Bộ thêm vào sẽ tự rụng đi', 'The extra set simply falls off'), q('Cây đa bội trồng nhiều đời, số chiếc có đổi không?', 'Does the number change over generations of such plants?')],
              [q('Thừa cả bộ thì gene vẫn cân nhau', 'In a whole set, genes stay in balance'), q('Mọi gene cùng tăng đều nên tỉ lệ giữa chúng giữ nguyên.', 'All genes go up together, so their proportions hold.'), true]
            ],
            q('Nhiều cây đa bội có tế bào lớn hơn, lá dày, quả to. Ở động vật thì đa bội hiếm hơn nhiều.', 'Many polyploid plants have bigger cells, thicker leaves and larger fruit. In animals it is far rarer.'),
            { svg: figP1, alt: q('Lúa mì và bốn chiếc giống nhau.', 'Wheat and four matching chromosomes.') }),
          mc('b12cm-p2', 'what-if',
            q('Trong phòng thí nghiệm, một chất chặn thoi phân bào ở ngọn cây. Nhiễm sắc thể đã nhân đôi mà không ai kéo về hai phía. Tế bào ấy sẽ thế nào?', 'In a lab, a chemical blocks the spindle in a shoot tip. The chromosomes have been copied, but nothing pulls them apart. What becomes of that cell?'),
            [
              [q('Mất hết nhiễm sắc thể', 'It loses all its chromosomes'), q('Không ai kéo đi thì chúng có biến mất không?', 'If nothing pulls them, do they vanish?')],
              [q('Tách thành bốn tế bào con', 'It splits into four new cells'), q('Không chia nhiễm sắc thể được thì có chia bốn được không?', 'If it cannot share them out, can it split in four?')],
              [q('Có gấp đôi số chiếc', 'It has twice as many'), q('Đã chép xong mà không chia ra.', 'They were copied but never shared out.'), true],
              [q('Vẫn y như trước lúc chép', 'Just as it was before copying'), q('Trước khi chép có bấy nhiêu, chép xong có bao nhiêu?', 'How many before copying, and how many after?')]
            ],
            q('Chất hay dùng là colchicine, rất độc, chỉ người có chuyên môn mới được dùng trong phòng thí nghiệm.', 'The usual chemical is colchicine. It is very poisonous and just for trained people in a laboratory.'),
            { svg: figP2, alt: q('Tế bào và giọt chất chặn thoi.', 'A cell and a drop of the blocker.') }),
          mc('b12cm-p3', 'explain',
            q('Ngựa có 64 nhiễm sắc thể, lừa có 62. Con la là con của lừa đực và ngựa cái, có 63 chiếc. La khoẻ, nhưng gần như không sinh con. Vì sao?', 'A horse has 64 chromosomes and a donkey 62. A mule, the young of a male donkey and a female horse, has 63. Mules are strong but almost never have young. Why?'),
            [
              [q('Vì la làm việc nặng quá nên không còn sức nuôi con', 'Mules work so hard that they have no strength for young'), q('Con la được nghỉ ngơi cả đời thì có sinh con không?', 'Would a mule that rests all its life have young?')],
              [q('Vì các chiếc từ ngựa và từ lừa không bắt cặp hết được', 'Those from horse and donkey cannot all find a partner'), q('Giảm phân bị rối nên hiếm có giao tử dùng được.', 'Meiosis goes wrong, so good gametes are rare.'), true],
              [q('Vì la luôn sinh ra là con đực, không có con cái nào cả', 'Mules are always born male; there are no females at all'), q('Giới tính của la do X hay Y của lừa bố quyết định?', 'Is a mule’s sex set by an X or a Y from its father?')],
              [q('Vì 63 là số lẻ, mà động vật thì không mang số lẻ được', '63 is odd, and no animal can live with an odd number'), q('Con la có 63 chiếc, nó đang sống khoẻ hay không?', 'The mule has 63. Is it alive and well?')]
            ],
            q('Hai loài khác nhau có thể sinh con, nhưng đời con thường dừng ở đó. Đây là một rào cản giữ cho các loài tách nhau.', 'Two species may have young, but the line usually stops there. It is one barrier that keeps species apart.'),
            { svg: figP3, alt: q('Ngựa 64, lừa 62, la 63.', 'Horse 64, donkey 62, mule 63.') }),
          {
            id: 'b12cm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dưa hấu thường có 22 nhiễm sắc thể (2n). Lai cây 4n với cây 2n. Mỗi hạt lai có bao nhiêu nhiễm sắc thể?', 'An ordinary watermelon has 22 chromosomes (2n). A 4n plant is crossed with a 2n plant. How many chromosomes does each hybrid seed have?'),
            figure: { svg: figP4, alt: q('Cây 4n lai cây 2n.', 'A 4n plant crossed with a 2n one.') },
            answer: 33, tolerance: 0, unit: q('chiếc', 'chromosomes'),
            commonErrors: [
              { value: 66, feedback: q('Giao tử chỉ mang một nửa số chiếc của cây.', 'A gamete carries just half of a plant’s chromosomes.') },
              { value: 44, feedback: q('Đó là số chiếc của cây 4n.', 'That is the number in the 4n plant.') }
            ],
            wrongFeedback: q('Cây 4n có bao nhiêu chiếc? Giao tử của nó mang mấy phần?', 'How many has the 4n plant? What part goes into its gametes?'),
            hint: q('Cộng số chiếc của hai giao tử.', 'Add the numbers in the two gametes.'),
            explain: q('Cây 4n có 44 chiếc, cho giao tử 22. Cây 2n cho giao tử 11. 22 + 11 = 33.', 'The 4n plant has 44 and gives gametes with 22. The 2n plant gives gametes with 11. 22 + 11 = 33.')
          },
          {
            id: 'b12cm-p5', type: 'order', kind: 'predict',
            prompt: q('Phôi thừa một nhiễm sắc thể hình thành ra sao? Xếp các bước.', 'How does an embryo come to have one extra chromosome? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Một cặp không tách nhau trong giảm phân', 'One pair fails to part in meiosis') },
              { text: q('Một trứng nhận cả hai chiếc của cặp ấy', 'One egg gets both chromosomes of that pair') },
              { text: q('Trứng gặp tinh trùng mang một chiếc', 'It meets a sperm that carries one') },
              { text: q('Phôi có ba chiếc cùng loại', 'The embryo has three of that kind') }
            ],
            wrongFeedback: q('Chuyện lạ bắt đầu trước hay sau khi thụ tinh?', 'Does it begin before or after fertilisation?'),
            hint: q('Không tách, trứng có hai, gặp một, thành ba.', 'No parting, two in the egg, one more, three.'),
            explain: q('Chuyện này xảy ra ngẫu nhiên, ở trứng hoặc tinh trùng. Không phải do bố mẹ ăn gì hay làm gì sai.', 'It happens by chance, in an egg or a sperm. It is not because of something the parents ate or did wrong.')
          },
          mc('b12cm-p6', 'compute',
            q('Củ cải có 18 nhiễm sắc thể, cải bắp cũng có 18. Người ta lai hai loài rồi làm gấp đôi bộ nhiễm sắc thể của cây lai. Cây cuối cùng có bao nhiêu chiếc?', 'A radish has 18 chromosomes, and a cabbage has 18 too. The two are crossed, and the hybrid’s set is then doubled. How many does the final plant have?'),
            [
              [q('36 chiếc', '36'), q('9 + 9 = 18, gấp đôi là 36.', '9 + 9 = 18, doubled is 36.'), true],
              [q('18 chiếc', '18'), q('Đó là lúc chưa gấp đôi.', 'That is before doubling.')],
              [q('72 chiếc', '72'), q('Giao tử mang cả bộ hay một nửa?', 'Does a gamete carry all of them or half?')],
              [q('9 chiếc', '9'), q('Đó là một giao tử.', 'That is one gamete.')]
            ],
            q('Nhà khoa học Karpechenko mong có cây rễ củ cải, lá cải bắp. Ông được cây có hạt thật, nhưng rễ như cải bắp và lá như củ cải.', 'The scientist Karpechenko hoped for radish roots with cabbage leaves. His plant did set seed, but it had cabbage roots and radish leaves.'),
            { svg: figP6, alt: q('Củ cải lai cải bắp.', 'A radish crossed with a cabbage.') })
        ]
      },
      apply: {
        intro: q('Ruộng dưa của chú, bộ truyện đóng ngược, và nỗi lo của bà.', 'Uncle’s melon field, comics bound backwards, and Grandma’s worry.'),
        questions: [
          mc('b12cm-a1', 'real-world',
            q('Chú trồng cả ruộng dưa hấu 3n không hạt. Cây tốt, hoa cái nở đầy, ong nhiều, vậy mà gần như không đậu quả. Con gợi ý gì cho chú?', 'Your uncle plants a whole field of seedless 3n watermelon. The plants are strong, female flowers open everywhere and bees are busy, yet almost no fruit sets. What do you suggest?'),
            [
              [q('Trồng xen vài hàng dưa có hạt để ong có phấn tốt mang sang', 'Plant rows of seeded melon so that bees can bring good pollen'), q('Phấn cây 3n hầu hết hỏng, nên phải mượn phấn cây 2n.', 'Most 3n pollen is bad, so it has to borrow 2n pollen.'), true],
              [q('Bón gấp đôi phân cho cây khoẻ hơn thì hoa sẽ tự thành quả', 'Double the fertiliser so stronger plants turn flowers to fruit'), q('Cây đang tốt rồi. Hoa còn thiếu thứ gì?', 'The plants are strong already. What do the flowers lack?')],
              [q('Đuổi hết ong đi cho hoa yên, ong bay nhiều làm rụng mất hoa', 'Drive away the bees, as so many of them knock the flowers off'), q('Không có ong thì phấn tới hoa cái bằng cách nào?', 'With no bees, how would pollen reach the female flowers?')],
              [q('Tưới thuốc trừ cỏ vào gốc để cây bớt lá và dồn sức nuôi quả', 'Pour weedkiller on the roots so it feeds fruit and not leaves'), q('Thuốc trừ cỏ có phân biệt được dưa với cỏ không?', 'Can weedkiller tell a melon from a weed?')]
            ],
            q('Người trồng thường xen khoảng một cây có hạt cho ba cây không hạt, chọn hai loại vỏ khác nhau để lúc hái khỏi lẫn.', 'Growers often mix in about one seeded plant for every three seedless ones, with different rinds so they do not mix them up at harvest.'),
            { svg: figA1, alt: q('Dây dưa có hoa.', 'A melon vine in flower.') }),
          mc('b12cm-a2', 'connect',
            q('Bộ truyện đủ tập, đủ trang. Nhưng tập ba có một xấp bị đóng ngược, đọc tới đó thấy trang chạy lùi. Giống dạng đột biến nào?', 'A set of comics has every book and every page. But in book three some pages were bound backwards, so the numbers run down. Which mutation is that like?'),
            [
              [q('Thừa hẳn một nhiễm sắc thể lẻ', 'One whole chromosome too many'), q('Bộ truyện có thừa hay thiếu tập nào không?', 'Is any book extra or missing?')],
              [q('Một khúc gene bị rơi mất hẳn', 'A piece of genes dropped out for good'), q('Có trang nào không còn không?', 'Is any page gone?')],
              [q('Một khúc gene có tới hai bản', 'A piece of genes that is there two times'), q('Có trang nào in hai lần không?', 'Is any page there twice?')],
              [q('Khúc gene còn đủ mà ngược đầu', 'All genes there, one piece backwards'), q('Đủ cả, chỉ ngược thứ tự.', 'All there, but in reverse order.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đọc ngược trang thì rối ngay, còn gene trong khúc đảo thường vẫn được đọc bình thường.', 'The picture breaks at one point: pages in reverse are confusing at once, while genes in a turned piece are usually still read as normal.'),
            { svg: figA2, alt: q('Bộ truyện và những trang ngược.', 'Comics, and pages in reverse.') }),
          {
            id: 'b12cm-a3', type: 'open', kind: 'explain',
            prompt: q('Bà không cho cả nhà mua dưa hấu không hạt: “Người ta tiêm thuốc cho mất hạt, ăn vào thì vô sinh.” Con nói với bà thế nào?', 'Grandma will not let the family buy seedless watermelon: “They inject it to remove the seeds, and it makes you infertile.” What would you tell her?'),
            figure: { svg: figA3, alt: q('Miếng dưa hấu và bà.', 'A slice of melon and Grandma.') },
            points: [
              q('Giống ấy do lai hai cây dưa, không ai tiêm từng quả.', 'That kind comes from crossing two melons, not injections.'),
              q('Cây 3n không tạo được hạt; chuối mình ăn cũng vậy.', 'A 3n plant cannot form seeds; our bananas are the same.'),
              q('Ăn vào thì tiêu hoá, không làm mình thành như cây.', 'We digest it; it does not make us like the plant.')
            ],
            model: q('Bà ơi, họ không tiêm từng quả đâu. Người ta lai hai cây dưa ra giống có ba bộ nhiễm sắc thể, nên nó không có hạt chắc, chỉ mấy hạt trắng non ăn được. Chuối bà hay ăn cũng ba bộ như vậy. Ăn vào bụng thì tiêu hoá như dưa thường, không làm ai vô sinh. Rửa vỏ rồi cắt là được.', 'Grandma, nobody injects each fruit. They cross two melons to get a kind with three sets of chromosomes, so it cannot form hard seeds, just a few soft white ones that you can eat. The bananas you like have three sets too. We digest it like any melon, and it makes nobody infertile. We just wash the rind before cutting.'),
            explain: q('Hạt của giống này phải mua mới mỗi vụ, vì quả không cho hạt để giống. Dưa đã cắt thì che kín, để tủ lạnh.', 'Growers must buy new seed each season, since the fruit gives none. Once cut, cover the melon and keep it in the fridge.')
          }
        ],
        mission: q('Vào bếp lấy một quả chuối, cắt ngang. Tìm mấy chấm đen li ti ở giữa: đó là hạt đã không lớn được. Nhờ người lớn cầm dao giúp nếu con chưa quen.', 'Take a banana from the kitchen and slice it across. Find the tiny dark specks in the middle: seeds that never grew. Ask an adult to cut if you are not used to knives.')
      },
      review: {
        cards: [
          { id: 'b12cm-r1', front: q('Bốn dạng đột biến cấu trúc?', 'What are the four structural mutations?'), back: q('Mất, lặp, đảo, chuyển đoạn.', 'Deletion, duplication, inversion, translocation.') },
          { id: 'b12cm-r2', front: q('Lệch bội là gì?', 'What is aneuploidy?'), back: q('Thừa hoặc thiếu vài nhiễm sắc thể.', 'A few chromosomes too many or too few.') },
          { id: 'b12cm-r3', front: q('Đa bội là gì?', 'What is polyploidy?'), back: q('Có thêm hẳn một hay nhiều bộ.', 'Having one or more whole extra sets.') },
          { id: 'b12cm-r4', front: q('Vì sao cây 3n hiếm khi có hạt?', 'Why do 3n plants rarely have seeds?'), back: q('Ba chiếc không chia đều thành cặp được.', 'Three of a kind cannot be shared evenly.') },
          { id: 'b12cm-r5', front: q('Lệch bội thường bắt đầu từ đâu?', 'Where does aneuploidy usually start?'), back: q('Một cặp không tách khi tạo giao tử.', 'A pair fails to part as gametes form.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
