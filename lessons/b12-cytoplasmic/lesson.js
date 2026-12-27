/* Lesson: b12-cytoplasmic — Di truyền gene ngoài nhân (Sinh học 12, Bài 15). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-cytoplasmic/leaf-lab'].model, D = M.draw;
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
  function mito(x, y, c, k) { k = k || 1; return '<rect x="' + (x - 20 * k) + '" y="' + (y - 11 * k) + '" width="' + 40 * k + '" height="' + 22 * k + '" rx="' + 11 * k + '" fill="' + (c || '#f87171') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cell(x, r) { return dot(x, 62, r, '#fef9c3') + dot(x - r * 0.2, 62, r * 0.42, '#c7d2fe'); }
  function sperm(x, y) { return dot(x, y, 7, '#93c5fd') + path('M' + (x + 8) + ',' + y + ' Q' + (x + 18) + ',' + (y - 9) + ' ' + (x + 26) + ',' + y + ' Q' + (x + 34) + ',' + (y + 9) + ' ' + (x + 42) + ',' + y, BL, 3); }
  function lf(x, y, k, c) { var o = '<path d="M' + (x - 34 * k) + ',' + y + ' Q' + x + ',' + (y - 34 * k) + ' ' + (x + 34 * k) + ',' + y + ' Q' + x + ',' + (y + 34 * k) + ' ' + (x - 34 * k) + ',' + y + ' Z" fill="' + (c === 1 ? '#22c55e' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; return c === 2 ? o + '<circle cx="' + (x - 11 * k) + '" cy="' + (y - 2 * k) + '" r="' + 8 * k + '" fill="#22c55e"/><circle cx="' + (x + 10 * k) + '" cy="' + (y + 3 * k) + '" r="' + 7 * k + '" fill="#22c55e"/>' : o; }
  function helmet(x) { return '<path d="M' + (x - 38) + ',70 Q' + (x - 34) + ',28 ' + x + ',28 Q' + (x + 34) + ',28 ' + (x + 38) + ',70 Z" fill="#4d7c0f" stroke="' + INK + '" stroke-width="3"/>' + tile(x - 46, 68, 92, 12, '#65a30d'); }
  function rice(x) { return path('M' + x + ',104 V40 M' + x + ',54 L' + (x + 11) + ',38 M' + x + ',54 L' + (x - 11) + ',38 M' + x + ',72 L' + (x + 11) + ',56 M' + x + ',72 L' + (x - 11) + ',56', '#ca8a04', 5); }
  function wool(x, c) { return '<path d="M' + (x - 24) + ',66 Q' + (x - 26) + ',44 ' + (x - 6) + ',42 Q' + (x + 18) + ',36 ' + (x + 22) + ',56 Q' + (x + 26) + ',76 ' + (x + 6) + ',78 H' + (x - 12) + ' Q' + (x - 24) + ',78 ' + (x - 24) + ',66 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 12) + ',80 V98 M' + (x + 10) + ',80 V98', INK, 4) + dot(x + 26, 48, 9, '#475569'); }
  function jar2(x) { return tile(x - 24, 38, 48, 60, '#fdba74') + tile(x - 28, 26, 56, 12, '#92400e'); }

  var figHook = card(helmet(76) + sep(142) + man(184, 40) + drop(216, 62) + sep(246) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOwn = card(cell(64, 38) + mito(83, 44, '', 0.42) + mito(83, 80, '', 0.42) + go(116, 62, 150, 62, INK) + mito(224, 62, '', 2.6) + '<circle cx="224" cy="62" r="15" fill="none" stroke="' + BL + '" stroke-width="6"/>' + sep(300) + lf(346, 62, 0.8, 1), 126);
  var figMum = card(man(48, 40) + mito(88, 62, RD, 0.8) + go(114, 62, 148, 62, INK) + kid(172, 36, 0.95) + mito(206, 62, RD, 0.75) + kid(244, 36, 0.95) + mito(278, 62, RD, 0.75) + kid(316, 36, 0.95) + mito(350, 62, RD, 0.75), 126);
  var figLine = card(man(44, 40) + go(70, 62, 98, 62, INK) + man(126, 40) + go(152, 62, 180, 62, INK) + kid(206, 36, 0.95) + path('M228,64 L240,78 L260,46', GN, 7) + sep(280) + man(310, 40) + path('M340,48 L364,76 M364,48 L340,76', RD, 7), 126);

  /* learning part 2 */
  var figLeaf = card(lf(66, 62, 1.1, 2) + sep(116) + lf(158, 40, 0.7, 1) + lf(158, 86, 0.7, 0) + sep(196) + dot(226, 62, 12, '#f9a8d4') + go(248, 62, 284, 62, INK) + lf(334, 62, 1, 2), 126);
  var figSwap = card(man(48, 40) + big(82, 70, '×', INK, 26) + man(116, 40) + go(142, 62, 172, 62, INK) + mito(202, 62, RD, 0.8) + sep(230) + man(256, 40) + big(288, 70, '×', INK, 26) + man(320, 40) + mito(360, 62, '#38bdf8', 0.7), 126);
  var figNeed = card(man(48, 40) + fire(92, 86, 0.8) + sep(124) + '<path d="M146,62 Q150,34 184,36 Q218,34 220,62 Q214,90 184,86 Q150,90 146,62 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>' + path('M160,58 Q174,46 184,60 Q194,74 208,60', INK, 3) + sep(244) + mito(280, 62, '', 1.1) + path('M318,46 L346,78 M346,46 L318,78', RD, 7), 126);

  /* where you meet it */
  var figRice = card(rice(48) + rice(84) + big(120, 72, '×', INK, 26) + rice(156) + sep(190) + dot(222, 62, 9, '#facc15') + path('M242,46 L268,78 M268,46 L242,78', RD, 7) + sep(290) + rice(320) + rice(354), 126);
  var figTrace = card(helmet(70) + sep(128) + mito(170, 62, RD, 1.1) + big(212, 74, '=', INK, 32) + mito(254, 62, RD, 1.1) + sep(292) + man(336, 40), 126);

  /* questions */
  var figC1 = card(dot(74, 62, 40, '#fef9c3') + mito(58, 44, '', 0.45) + mito(92, 52, '', 0.45) + mito(62, 80, '', 0.45) + mito(92, 78, '', 0.45) + sperm(138, 62) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(dot(86, 62, 44, '#fef9c3') + mito(70, 40, '', 0.45) + mito(104, 44, '', 0.45) + mito(64, 64, '#475569', 0.45) + mito(102, 68, '', 0.45) + mito(82, 88, '#475569', 0.45) + sep(156) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(man(48, 40) + mito(88, 62, RD, 0.8) + go(114, 62, 148, 62, INK) + kid(180, 36, 0.95) + kid(222, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(wool(58, '#fff') + sep(102) + wool(142, '#fde68a') + sep(186) + wool(226, '#cbd5e1') + big(340, 84, '?', RED, 54), 126);
  var figP3 = card(path('M94,104 V30', GN, 6) + lf(60, 44, 0.8, 0) + lf(60, 82, 0.8, 0) + lf(130, 44, 0.8, 1) + lf(130, 82, 0.8, 1) + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(kid(48, 60, 0.6) + go(70, 62, 98, 62, INK) + man(122, 40) + man(154, 40) + go(178, 62, 206, 62, INK) + big(226, 74, '…', INK, 30) + sep(258) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(mito(74, 62, '', 1.8) + '<circle cx="58" cy="62" r="8" fill="none" stroke="' + BL + '" stroke-width="4"/><circle cx="90" cy="62" r="8" fill="none" stroke="' + BL + '" stroke-width="4"/>' + sep(136) + dot(182, 62, 30, '#c7d2fe') + path('M174,46 V78 M192,46 V78', OR, 7) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M60,100 V34', GN, 5) + lf(84, 44, 0.65, 2) + lf(84, 76, 0.65, 2) + '<path d="M38,96 H82 L76,110 H44 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + man(172, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(jar2(62) + sep(104) + man(138, 40) + go(162, 62, 190, 62, INK) + kid(214, 36, 0.95) + kid(250, 36, 0.95) + big(340, 84, '?', RED, 54), 126);
  var figA3 = card(man(56, 40) + kid(100, 36, 0.95) + sep(140) + kid(184, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(mito(74, 62, '', 1.5) + '<circle cx="74" cy="62" r="9" fill="none" stroke="' + BL + '" stroke-width="5"/>' + sep(126) + man(160, 40) + go(186, 62, 216, 62, INK) + kid(244, 36, 0.95) + sep(274) + lf(330, 62, 1, 2), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-cytoplasmic',
    version: 1,
    minutes: 45,
    summary: q('Ti thể và lục lạp có DNA riêng nằm ngoài nhân. Con nhận chúng qua trứng, nên những tính trạng này đi theo dòng mẹ.', 'Mitochondria and chloroplasts have DNA of their own, outside the nucleus. The young get them through the egg, so such traits follow the mother’s line.'),
    terms: [q('gene ngoài nhân', 'extranuclear gene'), q('DNA ti thể', 'mitochondrial DNA'), q('di truyền theo dòng mẹ', 'maternal inheritance'), q('lai thuận nghịch', 'reciprocal cross')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 15: Di truyền gene ngoài nhân', 'Grade 12 biology: genes outside the nucleus (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9MggflA2gzc' },
      { kind: 'video', lang: 'en', source: 'Dr. Dipendra Kandel', verified: '2026-12-27', title: q('Di truyền qua ti thể (tiếng Anh)', 'Mitochondrial inheritance'), url: 'https://www.youtube.com/watch?v=0hLBEOKNm08' }
    ],
    steps: {
      hook: {
        scenario: q('Người ta tìm thấy hài cốt một liệt sĩ. Để biết tên chú, họ xin mẫu máu của con người chị gái chú, chứ không phải con trai của chú.', 'The remains of a fallen soldier are found. To learn his name, they ask for blood from his sister’s child, and not from his own son.'),
        prompt: q('Sao lại là cháu bên chị?', 'Why the sister’s child?'),
        figure: { svg: figHook, alt: q('Mũ bộ đội và giọt máu của người thân.', 'A soldier’s helmet and a relative’s drop of blood.') },
        options: [
          { text: q('Con trai chú không có gene của chú', 'His son has none of his genes') },
          { text: q('Máu của cháu để lâu không hỏng', 'Her blood keeps longer') },
          { text: q('Có loại DNA chỉ đi theo mẹ', 'One kind of DNA follows mothers') }
        ],
        answer: 2,
        reveal: q('Trong ti thể có một vòng DNA nhỏ. Chú, chị gái và các con của chị đều nhận nó từ bà ngoại của các cháu. Con trai chú thì mang ti thể của mẹ mình. Sau nhiều chục năm dưới đất, DNA trong nhân thường nát, còn DNA ti thể có rất nhiều bản nên hay còn đọc được.', 'Mitochondria hold a small ring of DNA. The soldier, his sister and her children all got it from the same woman, his mother. His own son has his wife’s. After decades in the ground nuclear DNA has often crumbled, but there are so many copies of this one that it can often still be read.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-cytoplasmic/leaf-lab',
        tasks: [
          { id: 'b12cy-t1', auto: true, text: q('Mở Cây lá loang. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Patchy leaves. Get 4 cases right on the first guess.') },
          { id: 'b12cy-t2', auto: true, text: q('Mở Gene ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it. Get 4 cases right on the first guess.') },
          { id: 'b12cy-t3', auto: false, text: q('Vẽ dòng mẹ của con: con, mẹ, bà ngoại, mẹ của bà ngoại… Hỏi người nhà xem lùi được mấy đời có tên. Làm xong thì đánh dấu.', 'Draw your mother’s line: you, Mum, her mother, her mother’s mother… Ask how many generations back your family knows the names. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('DNA nằm ngoài nhân', 'DNA outside the nucleus'), items: [
              { svg: figOwn, alt: q('Ti thể có vòng DNA; lục lạp cũng vậy.', 'A mitochondrion’s DNA ring; chloroplasts too.'), text: q('**Ti thể** và **lục lạp** có **DNA riêng**, là vòng nhỏ mang ít gene, nằm ngoài nhân.', '**Mitochondria** and **chloroplasts** have **their own DNA**: small rings with few genes, outside the nucleus.') },
              { svg: figMum, alt: q('Con nào cũng mang ti thể của mẹ.', 'Every child has the mother’s.'), text: q('Con trai hay con gái đều mang **ti thể của mẹ**. Đây là **di truyền theo dòng mẹ**.', 'Sons and daughters all have **the mother’s mitochondria**. This is **maternal inheritance**.') },
              { svg: figLine, alt: q('Bà sang mẹ, sang con; bố thì dừng.', 'Grandma to Mum to child; Dad stops.'), text: q('Bà ngoại truyền cho mẹ, mẹ truyền cho con. **Bố không truyền** ti thể cho con mình.', 'Grandma to Mum, Mum to child. **Fathers do not pass** theirs on.') }
          ] },
          { type: 'check', question: mc('b12cy-c1', 'explain',
            q('Tinh trùng cũng có ti thể để bơi. Vậy vì sao con hầu như chỉ mang ti thể của mẹ?', 'A sperm has mitochondria too, to swim with. So why does a child carry almost none but the mother’s?'),
            [
              [q('Vì ti thể của bố nhỏ quá nên tự tan trong nước bọt của bé', 'Dad’s are so small that they dissolve in the baby’s saliva'), q('Lúc mới thụ tinh thì bé đã có nước bọt chưa?', 'Is there any saliva at fertilisation?')],
              [q('Vì trứng có rất nhiều, vài chiếc của tinh trùng lại bị phá bỏ', 'The egg has so many, and the sperm’s few are broken down'), q('Trứng góp gần hết phần chất quanh nhân.', 'The egg gives nearly all that lies around the nucleus.'), true],
              [q('Vì ti thể của bố chỉ truyền sang cho các con trai mà thôi', 'Dad’s mitochondria are passed on, but just to his sons'), q('Đề nói con nào cũng vậy, hay chỉ con gái?', 'Does the question speak of all children, or just girls?')],
              [q('Vì ti thể của bố nằm trong nhân nên bị lẫn vào gene khác', 'Dad’s are in the nucleus, where they mix with other genes'), q('Ti thể nằm ở trong hay ngoài nhân?', 'Are mitochondria inside or outside the nucleus?')]
            ],
            q('Một trứng người có khoảng một trăm nghìn ti thể trở lên, còn tinh trùng chỉ có vài chục.', 'A human egg has around a hundred thousand or more, while a sperm has just some tens.'),
            { svg: figC1, alt: q('Trứng nhiều ti thể và một tinh trùng.', 'An egg full of mitochondria, and one sperm.') }) },
          { type: 'chain', title: q('Nhận ra bằng cách nào', 'How to spot it'), items: [
              { svg: figLeaf, alt: q('Lá loang có mảng xanh và mảng trắng.', 'A patchy leaf has green and white parts.'), text: q('Cây có **lục lạp tốt** lẫn **lục lạp hỏng** thì lá loang. Màu của cây con tuỳ **nhánh mang hoa**.', 'With both **good** and **faulty chloroplasts**, leaves are patchy. The young depend on **the branch with the flower**.') },
              { svg: figSwap, alt: q('Đổi vai bố mẹ, con đổi theo mẹ.', 'Swap parents; the young follow Mum.'), text: q('**Lai thuận nghịch**: đổi vai bố và mẹ. Con luôn **giống mẹ** thì gene nằm ngoài nhân.', 'A **reciprocal cross** swaps the parents’ roles. If the young are always **like the mother**, the gene is outside.') },
              { svg: figNeed, alt: q('Cơ và não cần nhiều năng lượng.', 'Muscle and brain need much energy.'), text: q('Ti thể hỏng thì thiếu năng lượng. **Cơ, não, mắt, tim** cần nhiều nhất nên bị trước.', 'Faulty mitochondria mean too little energy. **Muscles, brain, eyes and heart** need most and suffer first.') }
          ] },
          { type: 'check', question: mc('b12cy-c2', 'predict',
            q('Tế bào mẹ của trứng có cả ti thể tốt lẫn ti thể hỏng. Khi chia, chúng rơi vào mỗi bên một cách ngẫu nhiên. Các trứng tạo ra sẽ thế nào?', 'The cell that makes eggs has both good and faulty mitochondria. At division they fall to either side by chance. What will the eggs be like?'),
            [
              [q('Trứng nào cũng y hệt nhau, đúng nửa nọ nửa kia', 'All just alike, exactly half and half'), q('Rải ngẫu nhiên thì có đều tăm tắp được không?', 'If scattered by chance, can it be perfectly even?')],
              [q('Trứng nào cũng toàn ti thể tốt vì cái hỏng tự biến mất', 'All have good ones, as faulty ones vanish'), q('Có gì báo cho ti thể hỏng phải đi ra không?', 'Does anything tell the faulty ones to leave?')],
              [q('Có trứng nhiều ti thể hỏng, có trứng rất ít', 'Some have many faulty ones, some very few'), q('Vì vậy anh em cùng mẹ có thể nặng nhẹ khác nhau.', 'So children of one mother may be affected very differently.'), true],
              [q('Không tạo được trứng nào vì hai loại không ở chung', 'No eggs form, since the two cannot share a cell'), q('Tế bào ban đầu đang có mấy loại?', 'How many kinds does the first cell hold?')]
            ],
            q('Vì vậy bệnh ti thể rất khó đoán trước: cùng một mẹ, chị có thể khoẻ mà em lại bệnh nặng.', 'That is why such illnesses are hard to foresee: with the same mother, one child may be well and another very ill.'),
            { svg: figC2, alt: q('Tế bào có hai loại ti thể.', 'A cell with two kinds of mitochondria.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figRice, alt: q('Dòng mẹ phấn hỏng, cho ra lúa lai.', 'A mother line with bad pollen; hybrid rice.'), text: q('Lúa làm mẹ có **phấn hỏng do gene ti thể**, không tự thụ phấn được. Nhờ vậy dễ làm **lúa lai**.', 'A mother rice has **bad pollen from a mitochondrial gene** and cannot pollinate itself. That makes **hybrid rice** easy.') },
              { svg: figTrace, alt: q('So ti thể với người bên họ mẹ.', 'Comparing with a maternal relative.'), text: q('Đọc **DNA ti thể** giúp tìm tên **liệt sĩ**, và lần theo đường di cư của người xưa.', 'Reading **mitochondrial DNA** helps to name **fallen soldiers** and to trace how ancient people moved.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói bố không truyền ti thể. Có vài báo cáo về ngoại lệ ở người, còn tranh cãi. Ở cây như thông, lục lạp lại theo phấn.', 'We say fathers pass on none. A few reports claim human exceptions, still argued over. In pines, chloroplasts come through pollen.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ti thể có DNA; mẹ truyền con; lá loang.', 'Mitochondrial DNA; mother to child; a patchy leaf.') },
        keyPoints: [
          { svg: figOwn, alt: q('DNA riêng.', 'Own DNA.'), text: q('Ti thể, lục lạp có DNA riêng.', 'Mitochondria and chloroplasts have their own DNA.') },
          { svg: figMum, alt: q('Theo mẹ.', 'From Mum.'), text: q('Mọi con nhận ti thể từ mẹ.', 'All children get mitochondria from the mother.') },
          { svg: figSwap, alt: q('Đổi vai.', 'Swap roles.'), text: q('Đổi vai bố mẹ, con luôn giống mẹ.', 'Swap the parents: the young stay like the mother.') }
        ],
        links: [
          { lesson: 'b12-sex-linked', note: q('Cũng đổi vai bố mẹ mà kết quả đổi, nhưng ở đó hai giới khác nhau.', 'There too swapping parents changes the result, but the sexes differ.') },
          { lesson: 'b12-mendel', note: q('Tỉ lệ 3 : 1 của Mendel không dùng được cho gene ngoài nhân.', 'Mendel’s 3 : 1 ratio does not work for genes outside the nucleus.') },
          { lesson: 'b12-human-genetics', note: q('Phả hệ bệnh ti thể có dấu hiệu riêng: chỉ mẹ truyền.', 'A mitochondrial family tree has its own sign: just mothers pass it on.') }
        ]
      },
      practice: {
        questions: [
          mc('b12cy-p1', 'find-error',
            q('Một bạn viết: “Ti thể đi theo dòng mẹ, vậy con trai không có ti thể của mẹ.” Bạn nhầm ở đâu?', 'A classmate writes: “Mitochondria follow the mother’s line, so sons do not have hers.” Where is the slip?'),
            [
              [q('Con trai không cần ti thể', 'Sons need no mitochondria'), q('Cơ bắp con trai lấy năng lượng từ đâu?', 'Where do a boy’s muscles get energy?')],
              [q('Con trai lấy ti thể từ bố', 'Sons take them from Dad'), q('Mọi bé đều bắt đầu từ trứng của ai?', 'Whose egg does every child start from?')],
              [q('Con trai có ti thể của cả hai', 'Sons have both kinds'), q('Ti thể của tinh trùng còn lại không?', 'Do the sperm’s mitochondria survive?')],
              [q('Con trai có mà không truyền', 'Sons have them, but pass none on'), q('Con của người ấy sẽ mang ti thể của vợ.', 'His children will carry his wife’s.'), true]
            ],
            q('Vậy hai anh em trai cùng mẹ có ti thể như nhau, nhưng con của họ thì khác nhau.', 'So two brothers have the same mitochondria, but their children do not.'),
            { svg: figP1, alt: q('Mẹ và các con.', 'A mother and her children.') }),
          mc('b12cy-p2', 'what-if',
            q('Lấy nhân từ tế bào cừu trắng, đặt vào trứng đã bỏ nhân của cừu vàng, rồi nhờ cừu xám mang thai. Ti thể của cừu con chủ yếu là của ai?', 'A nucleus from a white sheep is put into an egg of a yellow sheep that has lost its own nucleus. A grey sheep carries the lamb. Whose mitochondria does the lamb mostly have?'),
            [
              [q('Của cừu trắng, nơi lấy nhân', 'The white one’s, source of the nucleus'), q('Trong nhân có ti thể không?', 'Are there mitochondria in a nucleus?')],
              [q('Của cừu xám, nơi mang thai', 'The grey one’s, which carried it'), q('Con ở trong bụng thì nhận chất nuôi hay nhận tế bào?', 'Does a lamb in the womb get food, or cells?')],
              [q('Của cừu vàng, chủ quả trứng', 'The yellow one’s, owner of the egg'), q('Phần chất quanh nhân là của trứng ấy.', 'What lies around the nucleus came with that egg.'), true],
              [q('Của cả ba con, mỗi con một ít', 'All three, a little from each'), q('Cừu xám góp tế bào nào vào phôi?', 'Which cell did the grey one add?')]
            ],
            q('Cừu Dolly cũng vậy: gene trong nhân là của con cho nhân, còn ti thể là của con cho trứng.', 'It was so with Dolly the sheep: her nuclear genes came from one animal, and her mitochondria from the egg donor.'),
            { svg: figP2, alt: q('Ba con cừu ba màu.', 'Three sheep of three colours.') }),
          mc('b12cy-p3', 'explain',
            q('Cây cảnh lá loang mọc ra một nhánh trắng tinh. Nhánh ấy vẫn sống, nhưng cắt riêng ra giâm thì chết. Vì sao?', 'A patchy-leaved pot plant grows one pure white branch. It lives on the plant, but dies if cut off and planted alone. Why?'),
            [
              [q('Vì lá trắng sợ nước, giâm xuống đất ẩm là thối ngay', 'White leaves fear water and rot at once in damp soil'), q('Lúc còn trên cây nó có nhận nước không?', 'Did it get water while on the plant?')],
              [q('Vì nó không tự làm được đường, trước giờ nhờ lá xanh nuôi', 'It makes no sugar; the green leaves had been feeding it'), q('Lục lạp hỏng thì không quang hợp.', 'With faulty chloroplasts there is no photosynthesis.'), true],
              [q('Vì nhánh trắng đã già, cắt lúc nào thì cũng phải chết', 'The white branch is old and would die whenever it is cut'), q('Nhánh non mà trắng thì có giâm được không?', 'Would a young white one take root?')],
              [q('Vì cắt ra thì ti thể chảy hết ra ngoài theo nhựa cây', 'When cut, all its mitochondria run out with the sap'), q('Nhánh xanh cũng bị cắt thì sao vẫn sống?', 'Then why does a cut green branch live?')]
            ],
            q('Vì vậy cây lá loang cần chỗ sáng hơn cây xanh hẳn, do phần lá làm được đường ít hơn.', 'That is why patchy plants need a brighter spot than fully green ones: less of the leaf makes sugar.'),
            { svg: figP3, alt: q('Cây một bên trắng, một bên xanh.', 'A plant, white on one side and green on the other.') }),
          {
            id: 'b12cy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lùi một đời là bố và mẹ, lùi hai đời là bốn ông bà. Cứ vậy lùi 7 đời. Ở đời ấy, bao nhiêu người không truyền ti thể cho con?', 'One generation back are your two parents, two back your four grandparents. Go on to 7 back. In that generation, how many people did not give you mitochondria?'),
            figure: { svg: figP4, alt: q('Một bé, bố mẹ, rồi lùi mãi.', 'A child, two parents, and so on back.') },
            answer: 127, tolerance: 0, unit: q('người', 'people'),
            commonErrors: [
              { value: 128, feedback: q('Đó là tất cả tổ tiên ở đời ấy. Trừ ai ra?', 'That is everyone in that generation. Whom do you leave out?') },
              { value: 64, feedback: q('Cả 64 người nữ đều truyền tới con sao?', 'Did all 64 women reach you?') }
            ],
            wrongFeedback: q('Mỗi lần lùi một đời, số người gấp đôi.', 'Each step back doubles the number.'),
            hint: q('Mẹ của mẹ của mẹ… là mấy người?', 'Mother of the mother of the mother… how many is that?'),
            explain: q('Nhân đôi bảy lần được 128 người. Chỉ một người truyền ti thể: 128 − 1 = 127.', 'Doubling seven times gives 128 people. Just one passed on mitochondria: 128 − 1 = 127.')
          },
          {
            id: 'b12cy-p5', type: 'order', kind: 'predict',
            prompt: q('Người ta dùng DNA ti thể để tìm tên một liệt sĩ thế nào? Xếp các bước.', 'How is mitochondrial DNA used to find a fallen soldier’s name? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy một mẩu răng hoặc xương', 'Take a small piece of tooth or bone') },
              { text: q('Tách DNA ti thể ra khỏi mẩu ấy', 'Separate the mitochondrial DNA from it') },
              { text: q('Đọc thứ tự các chữ trên DNA', 'Read the order of its letters') },
              { text: q('So với người thân bên họ mẹ', 'Compare with a relative on the mother’s side') }
            ],
            wrongFeedback: q('Muốn đọc DNA thì trước hết phải có gì?', 'What do you need before you can read DNA?'),
            hint: q('Lấy mẫu, tách, đọc, so.', 'Sample, separate, read, compare.'),
            explain: q('Trùng DNA ti thể chưa đủ, vì nhiều người cùng dòng mẹ xa cũng trùng. Phải ghép thêm hồ sơ, nơi chôn, đồ vật.', 'A match alone is not enough, since distant maternal relatives match too. Records, the burial place and belongings are needed as well.')
          },
          mc('b12cy-p6', 'compute',
            q('Giả sử một tế bào có 1 000 ti thể, mỗi ti thể có 5 bản DNA. Một gene trong nhân chỉ có 2 bản. DNA ti thể nhiều gấp bao nhiêu lần?', 'Suppose a cell has 1 000 mitochondria, each with 5 copies of its DNA. A gene in the nucleus has just 2 copies. How many times as many copies are there of mitochondrial DNA?'),
            [
              [q('2 500 lần', '2 500 times'), q('1 000 × 5 : 2 = 2 500.', '1 000 × 5 : 2 = 2 500.'), true],
              [q('5 000 lần', '5 000 times'), q('Đó là số bản. Còn phải so với mấy bản trong nhân?', 'That is the number of copies. Compared with how many?')],
              [q('10 000 lần', '10 000 times'), q('Muốn biết gấp mấy lần thì nhân hay chia?', 'To find how many times, do you multiply or divide?')],
              [q('200 lần', '200 times'), q('Mỗi ti thể có 5 bản, vậy nhân hay chia cho 5?', 'With 5 copies in each, do you multiply or divide by 5?')]
            ],
            q('Nhiều bản như vậy nên trong xương cũ, DNA trong nhân đã nát hết mà DNA ti thể có khi vẫn còn đọc được.', 'With so many copies, old bones may still give readable mitochondrial DNA when the nuclear DNA has crumbled.'),
            { svg: figP6, alt: q('Ti thể nhiều vòng DNA; nhân hai bản.', 'A mitochondrion with DNA rings; a nucleus with two copies.') })
        ]
      },
      apply: {
        intro: q('Chậu cây của bà, hũ dưa của một nhà, và người bạn đang buồn.', 'Grandma’s pot plant, a family’s pickles, and a sad friend.'),
        questions: [
          mc('b12cy-a1', 'real-world',
            q('Bạn con mê chậu cây lá loang của bà, muốn có một chậu y như vậy. Nên làm thế nào?', 'Your friend loves Grandma’s patchy-leaved plant and wants one just like it. What is the best way?'),
            [
              [q('Cắt một nhánh còn đủ cả xanh lẫn trắng rồi đem giâm', 'Take a cutting that has both green and white, and plant it'), q('Nhánh mang sẵn hai loại lục lạp nên lá mới vẫn loang.', 'It holds both kinds of chloroplast, so new leaves stay patchy.'), true],
              [q('Chọn nhánh trắng nhất trong chậu, giâm riêng cho đẹp', 'Pick the whitest branch in the pot and plant it alone'), q('Nhánh trắng tinh lấy đường ở đâu mà sống?', 'Where would a pure white branch get sugar?')],
              [q('Gieo hạt của cây ấy, hạt nào cũng ra cây loang như mẹ', 'Sow its seeds: each one grows as patchy as its parent'), q('Noãn trên cây loang có cùng một kiểu không?', 'Are all the eggs on a patchy plant of one kind?')],
              [q('Lấy cây xanh thường rồi pha nước tẩy tưới cho lá trắng', 'Take a green plant and water it with bleach to whiten it'), q('Nước tẩy sửa được lục lạp hay giết cả cây?', 'Does bleach change chloroplasts, or kill the plant?')]
            ],
            q('Thỉnh thoảng cây mọc ra nhánh xanh hẳn, lớn rất nhanh. Tỉa nhánh ấy đi thì cây mới giữ được vẻ loang.', 'Now and then a fully green shoot appears and grows fast. Prune it off to keep the plant patchy.'),
            { svg: figA1, alt: q('Chậu cây lá loang.', 'A pot plant with patchy leaves.') }),
          mc('b12cy-a2', 'connect',
            q('Nhà nọ có bí quyết muối dưa. Mẹ dạy hết cho cả con trai lẫn con gái. Con gái lớn lên dạy tiếp, con trai thì không dạy ai. Giống ý nào trong bài?', 'A family has a secret pickle recipe. Mothers teach it to sons and daughters alike. Daughters teach it on; sons teach nobody. Which idea here is like that?'),
            [
              [q('Trứng đã bỏ nhân của con cừu', 'A sheep’s egg without a nucleus'), q('Có cái gì bị lấy ra khỏi chỗ cũ không?', 'Is anything taken out of its place?')],
              [q('Nhánh lá trắng sống nhờ lá xanh', 'White leaves living off green ones'), q('Có ai trong nhà được nuôi nhờ người khác không?', 'Is anyone in the story being fed by others?')],
              [q('Phân li độc lập của hai cặp gene', 'Independent assortment of genes'), q('Ví dụ có mấy thứ được truyền?', 'How many things are passed on?')],
              [q('Ti thể được truyền theo dòng mẹ', 'Mitochondria in the mother’s line'), q('Ai cũng nhận, nhưng chỉ con gái truyền tiếp.', 'All receive, but just daughters pass on.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con trai có thể đổi ý mà dạy lại bí quyết, còn ti thể thì không ai chọn được.', 'The picture breaks at one point: a son could decide to teach the recipe, but nobody can choose with mitochondria.'),
            { svg: figA2, alt: q('Hũ dưa, mẹ và hai con.', 'A pickle jar, a mother and two children.') }),
          {
            id: 'b12cy-a3', type: 'open', kind: 'explain',
            prompt: q('Em của bạn con bị bệnh ti thể. Có người trong xóm nói: “Tại mẹ nó truyền bệnh cho nó.” Bạn buồn lắm. Con nói gì với bạn?', 'Your friend’s little brother has a mitochondrial illness. A neighbour says: “His mother gave it to him, it is her fault.” Your friend is very sad. What do you say?'),
            figure: { svg: figA3, alt: q('Mẹ, em bé và người bạn.', 'A mother, a small child and a friend.') },
            points: [
              q('Không ai chọn được ti thể của mình, mẹ cũng vậy.', 'Nobody can choose their mitochondria, not even Mum.'),
              q('Mẹ có thể khoẻ và không hề biết; đó không phải lỗi.', 'Mum may be well and never have known; it is no fault.'),
              q('Điều giúp được em là khám đều và cả nhà cùng chăm.', 'What helps is regular check-ups and care from everyone.')
            ],
            model: q('Bạn đừng buồn vì câu đó. Ti thể truyền từ mẹ, nhưng có ai chọn được đâu, chắc mẹ bạn khoẻ nên cũng không hề biết. Có khi còn do đột biến mới. Người ta nói vậy là không hiểu. Giờ em cần nhất là đi khám đều với được chơi vừa sức. Chiều nay mình qua chơi xếp hình với em nha.', 'Please do not let that hurt you. Mitochondria come from the mother, but nobody chooses them, and your mum was probably well and never knew. It may even be a new mutation. They say that because they do not understand. What your brother needs is check-ups and play that does not tire him. Shall I come and do a puzzle with him today?'),
            explain: q('Nhà nào muốn sinh thêm con thì nên gặp bác sĩ di truyền để được giải thích các lựa chọn.', 'A family that wants another child should see a genetics doctor, who can explain the choices.')
          }
        ],
        mission: q('Ra vườn hay tiệm cây, tìm một cây lá loang. Nhìn xem có nhánh nào xanh hẳn hay trắng hẳn không. Đừng bẻ hay nếm lá, vì nhiều cây cảnh lá loang có độc.', 'In a garden or plant shop find a patchy-leaved plant. Is any branch all green or all white? Do not break or taste the leaves, since many such plants are poisonous.')
      },
      review: {
        cards: [
          { id: 'b12cy-r1', front: q('Bào quan nào có DNA riêng?', 'Which organelles have their own DNA?'), back: q('Ti thể và lục lạp.', 'Mitochondria and chloroplasts.') },
          { id: 'b12cy-r2', front: q('Ti thể của con tới từ ai?', 'Where do your mitochondria come from?'), back: q('Từ mẹ, qua trứng.', 'From the mother, through the egg.') },
          { id: 'b12cy-r3', front: q('Bố có truyền ti thể không?', 'Do fathers pass on mitochondria?'), back: q('Hầu như không.', 'Almost never.') },
          { id: 'b12cy-r4', front: q('Lai thuận nghịch là gì?', 'What is a reciprocal cross?'), back: q('Đổi vai bố và mẹ rồi so đời con.', 'Swapping the parents and comparing the young.') },
          { id: 'b12cy-r5', front: q('Vì sao bệnh ti thể hay hại cơ và não?', 'Why do such illnesses harm muscle and brain?'), back: q('Hai nơi ấy cần nhiều năng lượng.', 'They need a lot of energy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
