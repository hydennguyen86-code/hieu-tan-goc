/* Lesson: b10-prokaryote — Tế bào nhân sơ và nhuộm Gram (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-prokaryote/stain-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', PU = '#a855f7', PK = '#f9a8d4', GY = '#94a3b8';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function dna(x, y) { return path('M' + (x - 16) + ',' + y + ' Q' + (x - 20) + ',' + (y - 14) + ' ' + (x - 6) + ',' + (y - 10) + ' Q' + x + ',' + (y - 20) + ' ' + (x + 7) + ',' + (y - 10) + ' Q' + (x + 21) + ',' + (y - 12) + ' ' + (x + 15) + ',' + y + ' Q' + (x + 20) + ',' + (y + 13) + ' ' + (x + 6) + ',' + (y + 10) + ' Q' + x + ',' + (y + 19) + ' ' + (x - 7) + ',' + (y + 10) + ' Q' + (x - 21) + ',' + (y + 12) + ' ' + (x - 16) + ',' + y + ' Z', INK, 3); }
  function thick(x, c) { return rect(x, 40, 76, 50, c, 25, '#475569', 11); }
  function thin(x, c) { return rect(x - 7, 33, 90, 64, 'none', 32, GY, 3) + rect(x, 40, 76, 50, c, 25, '#475569', 4); }
  function dropper(x, c) { return '<path d="M' + x + ',26 Q' + (x + 15) + ',52 ' + (x + 9) + ',64 Q' + x + ',74 ' + (x - 9) + ',64 Q' + (x - 15) + ',52 ' + x + ',26 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(52, 28, 40, 24, PU, 12) + rect(66, 70, 40, 24, PU, 12) + rect(116, 34, 40, 24, '#fff', 12) + rect(126, 76, 40, 24, '#fff', 12) + sep(190) + big(300, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figParts = centred(rect(52, 28, 130, 74, '#dbeafe', 37, INK, 5) + dna(98, 65) + '<circle cx="146" cy="56" r="8" fill="none" stroke="' + GN + '" stroke-width="4"/>' + ball(132, 84, 3, RD) + ball(150, 82, 3, RD) + ball(76, 42, 3, RD), 83);
  var figWall = centred(path('M56,30 H176 M56,52 H176 M56,74 H176 M56,96 H176', '#475569', 5) + path('M72,30 V52 M112,30 V52 M152,30 V52 M92,52 V74 M132,52 V74 M168,52 V74 M72,74 V96 M112,74 V96 M152,74 V96', GN, 4), 84);
  var figGram = centred(thick(56, '#fff') + sep(156) + thin(184, '#fff'), 41);

  /* learning part 2 */
  var figViolet = centred(dropper(72, PU) + sep(100) + thick(122, PU) + sep(218) + thin(244, PU), 6);
  var figAlcohol = centred(dropper(72, '#e0f2fe') + sep(100) + thick(122, PU) + sep(218) + thin(244, '#fff'), 6);
  var figPink = centred(dropper(72, PK) + sep(100) + thick(122, PU) + sep(218) + thin(244, PK), 6);

  /* learning part 3 */
  var figCapsule = centred(rect(48, 26, 112, 78, '#bbf7d0', 39, GN, 3) + rect(66, 42, 76, 46, '#dbeafe', 23, INK, 5) + sep(184) + ball(230, 64, 26, '#fef3c7') + ball(222, 60, 6, PU) + ball(236, 68, 6, PU), 48);
  var figFlag = centred(rect(56, 42, 76, 46, '#dbeafe', 23, INK, 5) + path('M136,65 Q148,44 160,65 Q172,86 184,65 Q190,54 198,56', GN, 5) + path('M74,40 V28 M88,38 V26 M102,38 V26 M116,40 V28 M74,92 V104 M88,94 V106 M102,94 V106 M116,92 V104', INK, 3), 73);

  /* questions */
  var figC1 = card(rect(56, 40, 76, 50, '#dbeafe', 25, BL, 3) + dna(94, 65) + sep(156) + '<path d="M186,34 V98 H236 V34" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + sep(262) + big(322, 84, '?', RED, 54), 126);
  var figC2 = card(dropper(72, '#e0f2fe') + sep(100) + ball(130, 64, 18, '#fff') + path('M130,53 V64 H139', INK, 4) + sep(160) + thick(182, '#fff') + sep(278) + big(330, 84, '?', RED, 54), 126);
  var figP1 = card(big(76, 80, '+', INK, 46) + sep(112) + big(148, 80, '−', INK, 46) + sep(184) + big(300, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 40, 76, 50, '#fff', 25, '#475569', 4) + sep(160) + rect(180, 54, 22, 20, '#fca5a5', 4) + rect(202, 54, 22, 20, '#fff', 4) + sep(244) + big(316, 84, '?', RED, 54), 126);
  var figP3 = card(rect(52, 82, 60, 12, GY, 2) + path('M96,82 V36 H72 M72,28 V66', INK, 7) + sep(130) + ball(166, 64, 20, '#fff') + path('M166,52 V64 H176', INK, 4) + sep(204) + big(300, 84, '?', RED, 54), 126);
  var figP4 = card(rect(56, 34, 96, 60, '#fff', 30, '#475569', 11) + sep(176) + path('M196,64 H250 M196,54 V74 M250,54 V74', RD, 3) + sep(270) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(50, 26, 26, 16, PU, 8) + rect(84, 26, 26, 16, PU, 8) + rect(118, 26, 26, 16, PU, 8) + rect(50, 56, 26, 16, PU, 8) + rect(84, 56, 26, 16, PU, 8) + rect(118, 56, 26, 16, PK, 8) + rect(50, 86, 26, 16, PK, 8) + rect(84, 86, 26, 16, PK, 8) + sep(166) + big(300, 84, '?', RED, 54), 126);
  var figA1 = card(rect(56, 22, 66, 84, '#fff', 3) + path('M66,40 H112 M66,54 H102 M66,86 H108', GY, 4) + rect(66, 64, 30, 13, PK, 6) + sep(144) + big(300, 84, '?', RED, 54), 126);
  var figA2 = card(rect(52, 30, 46, 68, '#c4b5fd', 6, INK, 9) + sep(120) + rect(142, 30, 46, 68, '#fff', 3) + sep(210) + big(306, 84, '?', RED, 54), 126);
  var figA3 = card(rect(52, 30, 120, 70, '#dbeafe', 35, INK, 5) + sep(196) + big(300, 84, '?', RED, 54), 126);
  var figSummary = card(thick(56, PU) + sep(156) + thin(184, PK) + sep(290) + tick(330, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-prokaryote',
    version: 1,
    minutes: 45,
    summary: q('Vi khuẩn không có nhân, nhưng có vài lớp áo. Nhuộm Gram cho biết áo dày hay mỏng, giúp bác sĩ chọn thuốc sớm.', 'Bacteria have no nucleus but wear several coats. A Gram stain shows if the coat is thick or thin, which helps doctors choose early.'),
    terms: [q('tế bào nhân sơ', 'prokaryotic cell'), q('nhuộm Gram', 'Gram stain'), q('peptidoglycan', 'peptidoglycan'), q('plasmid', 'plasmid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh học 10: Tế bào nhân sơ', 'Grade 10 biology: prokaryotic cells (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Crw5jZ7ZHJ4' },
      { kind: 'video', lang: 'en', source: 'Henrik’s Lab', verified: '2026-12-27', title: q('Vi khuẩn Gram dương và Gram âm (tiếng Anh)', 'Gram-positive and Gram-negative bacteria'), url: 'https://www.youtube.com/watch?v=PJmtkQpqJxE' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1884, bác sĩ Gram soi vi khuẩn từ phổi người bệnh. Ông nhỏ thuốc tím, con nào cũng tím. Ông rửa bằng cồn: có loài vẫn tím, có loài mất sạch màu. Tới nay bệnh viện vẫn làm phép thử ấy.', 'In 1884 Dr Gram looked at bacteria from sick lungs. He added violet dye and all turned purple. He rinsed with alcohol: some kinds stayed purple, others lost it all. Hospitals still use his test today.'),
        prompt: q('Màu tím ở lại cho biết gì?', 'What does the purple tell us?'),
        figure: { svg: figHook, alt: q('Vài vi khuẩn tím và vài vi khuẩn không màu.', 'Some purple bacteria and some colourless ones.') },
        options: [
          { text: q('Con nào còn sống, con nào đã chết', 'Which are alive and which are dead') },
          { text: q('Con nào độc hơn', 'Which are more poisonous') },
          { text: q('Áo ngoài của nó dày hay mỏng', 'Whether its coat is thick or thin') }
        ],
        answer: 2,
        reveal: q('Mỗi vi khuẩn mặc một lớp áo cứng gọi là thành tế bào. Áo dày thì nhốt được thuốc tím, cồn không kéo ra nổi. Áo mỏng thì màu trôi mất. Hai kiểu áo ấy hợp với những loại thuốc khác nhau, nên chỉ một màu cũng giúp bác sĩ chọn thuốc sớm.', 'Every bacterium wears a stiff coat called a cell wall. A thick coat traps the violet, and alcohol cannot pull it out. From a thin coat it washes away. The two coats call for different drugs, so a single colour helps the doctor choose early.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-prokaryote/stain-lab',
        tasks: [
          { id: 'b10gr-t1', auto: true, text: q('Mở Ra màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which colour. Get 4 cases right on the first guess.') },
          { id: 'b10gr-t2', auto: true, text: q('Mở Bộ phận nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part. Get 4 cases right on the first guess.') },
          { id: 'b10gr-t3', auto: false, text: q('Cùng người lớn đọc tờ hướng dẫn của một hộp kháng sinh. Có chữ “Gram dương” hay “Gram âm” không? Đọc xong thì cất lại và đánh dấu.', 'With an adult, read the leaflet of a box of antibiotics. Does it say “Gram-positive” or “Gram-negative”? Put it back, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một phòng, vài lớp áo', 'One room, a few coats'), items: [
              { svg: figParts, alt: q('Vi khuẩn có vòng DNA lớn, plasmid và ribosome.', 'A germ with a large DNA ring, a plasmid and ribosomes.'), text: q('Vi khuẩn không có nhân. **DNA vòng** nằm ở **vùng nhân**. Có thể có thêm **plasmid**, vòng DNA nhỏ.', 'Bacteria have no nucleus. A **DNA ring** lies in the **nucleoid**. There may be **plasmids**, small DNA rings.') },
              { svg: figWall, alt: q('Tấm lưới peptidoglycan.', 'The peptidoglycan net.'), text: q('Bên ngoài màng là **thành tế bào**: tấm lưới **peptidoglycan** chắc, giữ cho vi khuẩn có hình dạng.', 'Outside the membrane is the **cell wall**: a tough **peptidoglycan** net that gives a bacterium its shape.') },
              { svg: figGram, alt: q('Trái: thành dày. Phải: thành mỏng có thêm màng ngoài.', 'Left: thick wall. Right: thin wall plus an outer membrane.'), text: q('**Gram dương**: thành **dày**. **Gram âm**: thành **mỏng**, ngoài nó còn một **màng ngoài**.', '**Gram-positive**: a **thick** wall. **Gram-negative**: a **thin** wall with an **outer membrane** beyond it.') }
          ] },
          { type: 'check', question: mc('b10gr-c1', 'predict',
            q('Lysozyme trong nước mắt cắt nát tấm lưới peptidoglycan. Một vi khuẩn mất lưới rơi vào nước tinh khiết. Nó ra sao?', 'Lysozyme in tears cuts up the peptidoglycan net. A bacterium that has lost its net falls into pure water. What happens to it?'),
            [
              [q('Teo lại, vì nước trong tế bào chạy ra ngoài', 'It shrivels, as water runs out of the cell'), q('Bên nào nhiều chất tan hơn: trong tế bào hay nước tinh khiết?', 'Which side holds more dissolved stuff: the cell or pure water?')],
              [q('Phồng lên rồi vỡ, vì nước tràn vào', 'It swells and bursts, as water floods in'), q('Màng mỏng một mình không chịu nổi sức ép ấy.', 'A thin membrane alone cannot stand that pressure.'), true],
              [q('Vẫn bình thường, vì còn màng tế bào', 'Nothing changes, as it still has a membrane'), q('Màng có cứng như tấm lưới không?', 'Is the membrane as strong as the net?')],
              [q('Tự mọc ra một cái nhân để thay', 'It grows a nucleus instead'), q('Lưới bên ngoài và nhân có làm cùng việc không?', 'Do an outer net and a nucleus do the same job?')]
            ],
            q('Nước mắt, nước bọt và lòng trắng trứng đều có lysozyme. Nó là một trong những hàng rào đầu tiên của cơ thể.', 'Tears, saliva and egg white all contain lysozyme. It is one of the body’s first barriers.'),
            { svg: figC1, alt: q('Vi khuẩn không còn thành và một cốc nước.', 'A bacterium without its wall and a beaker of water.') }) },
          { type: 'chain', title: q('Bốn bước nhuộm', 'Four steps of the stain'), items: [
              { svg: figViolet, alt: q('Thuốc tím làm cả hai cùng tím.', 'Violet turns both purple.'), text: q('**Thuốc tím** nhuộm cả hai. **Iodine** làm màu kết thành **hạt to**, khó chui ra.', '**Violet** colours both. **Iodine** makes the dye form **big grains** that struggle to get out.') },
              { svg: figAlcohol, alt: q('Rửa cồn: áo dày còn tím, áo mỏng mất màu.', 'After alcohol: thick stays purple, thin turns clear.'), text: q('**Cồn** làm thành dày **co khít**, nhốt màu lại. Màng ngoài thì bị **thủng**, thành mỏng để màu **trôi đi**.', '**Alcohol** makes a thick wall **close up** and trap the dye. It **breaks** the outer membrane, and dye **runs out** of the thin wall.') },
              { svg: figPink, alt: q('Thuốc hồng nhuộm con đã mất màu.', 'Pink colours the one that went clear.'), text: q('**Thuốc hồng** nhuộm con đã mất màu. Kết quả: **dương tím, âm hồng**.', '**Pink dye** colours those that lost the violet. The result: **positive purple, negative pink**.') }
          ] },
          { type: 'check', question: mc('b10gr-c2', 'what-if',
            q('Bạn thực tập rửa cồn quá lâu. Vi khuẩn áo dày trên lam kính có thể cho kết quả thế nào?', 'A trainee rinses with alcohol for far too long. What might thick-coated bacteria on the slide look like?'),
            [
              [q('Tím đậm hơn, vì cồn làm màu tươi lên', 'Deeper purple, as alcohol brightens the dye'), q('Cồn đang đưa màu vào hay lấy màu ra?', 'Is alcohol putting colour in or taking it out?')],
              [q('Vẫn tím, vì áo dày không bao giờ nhả màu', 'Still purple, as a thick coat never lets go'), q('Giặt mãi thì vải bền màu có phai không?', 'Wash it again and again: does fast colour never fade?')],
              [q('Màu hồng, dễ bị đọc nhầm là áo mỏng', 'Pink, and easily mistaken for thin-coated'), q('Tím bị rửa sạch thì thuốc hồng sẽ hiện ra.', 'Once the violet is gone the pink shows.'), true],
              [q('Màu xanh lá, vì cồn trộn với thuốc tím', 'Green, as alcohol mixes with the violet'), q('Cồn có phải thuốc màu không?', 'Is alcohol a dye?')]
            ],
            q('Vì vậy mỗi lần nhuộm, người ta làm kèm hai mẫu đã biết trước: một mẫu phải ra tím, một mẫu phải ra hồng.', 'So each time, two known samples are stained as well: one must come out purple and the other pink.'),
            { svg: figC2, alt: q('Lọ cồn, đồng hồ và vi khuẩn áo dày.', 'Alcohol, a clock and a thick-coated germ.') }) },
          { type: 'chain', title: q('Đồ nghề mang thêm', 'Extra gear'), items: [
              { svg: figCapsule, alt: q('Lớp vỏ nhầy và một bạch cầu.', 'A slimy capsule and a white blood cell.'), text: q('Vài loài khoác thêm **vỏ nhầy**, bạch cầu khó nuốt. **Vaccine phế cầu** dạy cơ thể nhận ra lớp vỏ ấy.', 'Some wear a **slimy capsule** that white cells find hard to swallow. The **pneumococcal vaccine** teaches the body to spot it.') },
              { svg: figFlag, alt: q('Vi khuẩn có roi dài và lông ngắn.', 'A germ with a long flagellum and short hairs.'), text: q('**Roi** quay để bơi. **Lông** ngắn giúp bám vào tế bào. Không phải loài nào cũng có.', 'A **flagellum** spins for swimming. Short **pili** help it cling to cells. Not every kind has them.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hai nhóm này gồm phần lớn vi khuẩn. Vài loài nhuộm Gram không rõ, như vi khuẩn lao, phải dùng cách nhuộm khác.', 'These two groups cover most bacteria. A few, such as the tuberculosis germ, stain poorly and need another method.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lớp áo của nó gồm những gì, và thuốc phải đi qua mấy lớp?', 'Ask: what layers does it wear, and how many must a drug cross?') },
        keyPoints: [
          { svg: figParts, alt: q('Không có nhân, vẫn có DNA.', 'No nucleus, but it has DNA.'), text: q('Vòng lớn, đôi khi thêm plasmid.', 'A large ring, sometimes plasmids.') },
          { svg: figPink, alt: q('Gram dương tím, Gram âm hồng.', 'Positive purple, negative pink.'), text: q('Dày giữ màu, mỏng mất màu.', 'Thick keeps dye, thin loses it.') },
          { svg: figCapsule, alt: q('Vỏ nhầy giúp trốn bạch cầu.', 'Slime helps dodge white cells.'), text: q('Vaccine giúp cơ thể nhận ra.', 'Vaccines help the body spot it.') }
        ],
        links: [
          { lesson: 'b10-cell', note: q('Bài ấy so tế bào nhân sơ với nhân thực. Bài này đi sâu vào lớp áo của vi khuẩn, chính là chỗ penicillin nhắm tới.', 'That lesson compared prokaryotic and eukaryotic cells. This one looks closely at the bacterial coat, the very thing penicillin aims at.') },
          { lesson: 'b10-biomolecules', note: q('Peptidoglycan là mạch đường nối ngang bằng những chuỗi amino acid ngắn, làm từ các đơn phân con đã học.', 'Peptidoglycan is sugar chains cross-linked by short strings of amino acids, built from the units you have met.') }
        ]
      },
      practice: {
        questions: [
          mc('b10gr-p1', 'find-error',
            q('Một bạn viết: “Vi khuẩn Gram dương thì tốt, Gram âm thì xấu.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Gram-positive bacteria are good; Gram-negative ones are bad.” Where is the slip?'),
            [
              [q('Phải viết ngược lại: âm tốt, dương xấu', 'It is the other way round: negative is good'), q('Vi khuẩn gây viêm phổi có loại Gram dương mà?', 'Are some pneumonia germs not Gram-positive?')],
              [q('Vi khuẩn nào cũng xấu như nhau', 'All bacteria are equally bad'), q('Vi khuẩn làm sữa chua thì sao?', 'What about the ones that make yoghurt?')],
              [q('Dương, âm là điện tích của vi khuẩn', 'Positive and negative are electric charges'), q('Người ta phân loại bằng cục pin hay bằng thuốc nhuộm?', 'Are they sorted with a battery or with dyes?')],
              [q('Đó chỉ là kết quả nhuộm, không nói tốt xấu', 'That is just a staining result, not good or bad'), q('Nhóm nào cũng có loài lành và loài gây bệnh.', 'Both groups have harmless kinds and harmful ones.'), true]
            ],
            q('Vi khuẩn sữa chua là Gram dương, phế cầu gây viêm phổi cũng Gram dương. E. coli là Gram âm, và đa số E. coli trong ruột con đều hiền.', 'Yoghurt bacteria are Gram-positive, and so is the pneumococcus that causes pneumonia. E. coli is Gram-negative, and most E. coli in your gut are harmless.'),
            { svg: figP1, alt: q('Dấu cộng và dấu trừ.', 'A plus sign and a minus sign.') }),
          mc('b10gr-p2', 'what-if',
            q('Nếu vi khuẩn Gram âm bị lột mất lớp màng ngoài, việc chữa bệnh sẽ đổi thế nào?', 'What if Gram-negative bacteria lost their outer membrane? How would treatment change?'),
            [
              [q('Khó hơn, vì thuốc không còn chỗ bám', 'Harder, as drugs have nothing to stick to'), q('Thuốc cần bám vào màng ngoài hay cần lọt vào trong?', 'Does a drug need to stick outside or to get inside?')],
              [q('Không đổi, vì màng ngoài chỉ để giữ màu', 'No change, as that membrane just holds colour'), q('Vi khuẩn có cần được nhuộm màu để sống không?', 'Do bacteria need dye in order to live?')],
              [q('Dễ hơn, nhiều thuốc sẽ lọt được vào', 'Easier, as many more drugs could get in'), q('Lớp ấy vốn là một hàng rào chặn thuốc.', 'That layer is a barrier that keeps drugs out.'), true],
              [q('Vi khuẩn sẽ lập tức biến thành virus', 'They would turn into viruses at once'), q('Virus có tế bào không?', 'Do viruses have cells?')]
            ],
            q('Vì hàng rào này mà bệnh do vi khuẩn Gram âm thường khó chữa hơn. Các nhà khoa học đang tìm chất chọc thủng nó để đưa thuốc cũ vào.', 'This barrier is why infections by Gram-negative bacteria are often harder to treat. Scientists are looking for ways to pierce it and let older drugs in.'),
            { svg: figP2, alt: q('Vi khuẩn chỉ còn lớp thành mỏng, và viên thuốc.', 'A germ left with a thin wall, and a pill.') }),
          mc('b10gr-p3', 'explain',
            q('Nuôi cấy vi khuẩn để biết đúng loài mất vài ngày. Vì sao bệnh viện vẫn nhuộm Gram ngay từ đầu?', 'Growing bacteria to name the exact kind takes days. Why do hospitals still do a Gram stain right away?'),
            [
              [q('Vì thuốc nhuộm giết hết vi khuẩn ngay trong người bệnh', 'Because the dye kills all the bacteria inside the patient'), q('Thuốc nhuộm nhỏ lên lam kính hay lên người?', 'Does the dye go on a slide or on the patient?')],
              [q('Vài phút là biết nhóm, để chọn thuốc dùng tạm', 'It tells the group in minutes, to guide the first drug'), q('Người bệnh nặng không thể chờ mấy ngày mới có thuốc.', 'Very sick patients cannot wait days for a drug.'), true],
              [q('Vì nhuộm xong là biết chính xác tên loài vi khuẩn gây bệnh', 'Because it names the exact species causing the illness'), q('Có bao nhiêu loài cùng ra màu tím?', 'How many species come out purple?')],
              [q('Vì màu đẹp giúp bác sĩ chụp ảnh gửi cho người nhà bệnh nhân', 'Because the colours make nice photos for the family'), q('Kết quả này giúp ích gì cho việc chữa bệnh?', 'How does this result help the treatment?')]
            ],
            q('Khi có kết quả nuôi cấy, bác sĩ có thể đổi sang thuốc nhắm trúng loài ấy hơn. Vì vậy đôi khi thuốc bị đổi giữa đợt điều trị.', 'When the culture is ready, the doctor may switch to a drug aimed more closely at that kind. That is why a medicine is sometimes changed midway.'),
            { svg: figP3, alt: q('Kính hiển vi và đồng hồ.', 'A microscope and a clock.') }),
          {
            id: 'b10gr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Con làm mô hình vi khuẩn. Con thật rộng 1000 nm, mô hình rộng 500 mm. Thành của con thật dày 40 nm. Trong mô hình, thành phải dày bao nhiêu mm?', 'You build a model bacterium. The real one is 1000 nm wide; the model is 500 mm wide. The real wall is 40 nm thick. How thick is the model wall, in mm?'),
            figure: { svg: figP4, alt: q('Vi khuẩn thành dày và vạch đo.', 'A thick-walled germ and a measuring line.') },
            answer: 20, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 80, feedback: q('Con chia ngược rồi. 1 nm ứng với mấy mm trong mô hình?', 'You divided the wrong way. How many mm stand for 1 nm?') },
              { value: 40, feedback: q('Con giữ nguyên số. Mô hình có cùng tỉ lệ 1 nm thành 1 mm không?', 'You kept the number. Does 1 nm become 1 mm here?') }
            ],
            wrongFeedback: q('Tìm xem 1 nm thật ứng với bao nhiêu mm.', 'Find how many mm stand for 1 real nm.'),
            hint: q('500 : 1000 = 0,5.', '500 : 1000 = 0.5.'),
            explain: q('Cứ 1 nm thành 500 : 1000 = 0,5 mm. Thành dày 40 × 0,5 = 20 mm, bằng bề ngang ngón tay cái. Thành của nhóm áo mỏng chỉ còn vài mi-li-mét.', 'Each nm becomes 500 : 1000 = 0.5 mm. The wall is 40 × 0.5 = 20 mm, a thumb’s width. For the thin-coated group it would be just a few millimetres.')
          },
          {
            id: 'b10gr-p5', type: 'order', kind: 'predict',
            prompt: q('Nhuộm Gram gồm bốn bước. Xếp lại cho đúng thứ tự.', 'A Gram stain has four steps. Put them in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhỏ thuốc tím cho mọi vi khuẩn bắt màu', 'Add violet so that all the bacteria take colour') },
              { text: q('Nhỏ iodine để màu kết thành hạt to', 'Add iodine so the dye clumps into big grains') },
              { text: q('Rửa bằng cồn trong chốc lát', 'Rinse with alcohol for a moment') },
              { text: q('Nhỏ thuốc hồng cho con đã mất màu', 'Add pink for those that lost their colour') }
            ],
            wrongFeedback: q('Phải có màu và hạt to rồi mới thử rửa. Màu hồng để dành cho ai?', 'There must be colour, in big grains, before you test it by rinsing. Whom is the pink for?'),
            hint: q('Tím, iodine, cồn, hồng.', 'Violet, iodine, alcohol, pink.'),
            explain: q('Cồn là bước quyết định: nó tách hai nhóm ra. Ba bước kia giúp mắt mình nhìn thấy sự khác nhau ấy.', 'Alcohol is the deciding step: it splits the two groups. The other three let our eyes see the difference.')
          },
          mc('b10gr-p6', 'compute',
            q('Soi 240 vi khuẩn sau khi nhuộm Gram. Cứ 8 con thì có 5 con tím, còn lại hồng. Có bao nhiêu con Gram âm?', 'You look at 240 bacteria after a Gram stain. In every 8, 5 are purple and the rest pink. How many are Gram-negative?'),
            [
              [q('90 con', '90'), q('8 − 5 = 3, rồi 240 : 8 × 3 = 90.', '8 − 5 = 3, then 240 : 8 × 3 = 90.'), true],
              [q('150 con', '150'), q('Đó là số con tím. Gram âm ra màu gì?', 'Those are the purple ones. Which colour is Gram-negative?')],
              [q('30 con', '30'), q('Đó mới là số nhóm 8 con. Mỗi nhóm có mấy con hồng?', 'That is the number of groups of 8. How many pink in each?')],
              [q('80 con', '80'), q('Con chia cho 3. Đề nói cứ mấy con thì có 3 con hồng?', 'You divided by 3. In every how many are 3 pink?')]
            ],
            q('Mẫu lấy từ họng hay ruột thường lẫn cả hai nhóm. Máu và dịch não của người khoẻ thì phải không có vi khuẩn nào.', 'Samples from the throat or gut usually mix both groups. Blood and brain fluid of a healthy person should hold none at all.'),
            { svg: figP6, alt: q('Năm vi khuẩn tím và ba vi khuẩn hồng.', 'Five purple bacteria and three pink ones.') })
        ]
      },
      apply: {
        intro: q('Tờ phiếu của ông, hai chiếc khăn của mẹ, và một câu hỏi của em.', 'Grandpa’s test sheet, Mum’s two cloths, and a little sister’s question.'),
        questions: [
          mc('b10gr-a1', 'real-world',
            q('Phiếu xét nghiệm của ông ghi “có trực khuẩn Gram âm”. Ông mừng: “Âm tính rồi, ông ngưng thuốc nhé!” Con nói gì?', 'Grandpa’s test says “Gram-negative rods seen”. He is glad: “Negative! I can stop my medicine.” What do you say?'),
            [
              [q('Đó là tên nhóm vi khuẩn, ông uống tiếp và hỏi bác sĩ', 'That names a group of germs; keep taking it and ask the doctor'), q('Phiếu ghi “có” trực khuẩn, tức là đã thấy vi khuẩn.', 'The sheet says rods were seen, so germs are there.'), true],
              [q('Đúng rồi, âm tính là hết bệnh, ông nghỉ thuốc đi', 'Right, negative means cured, so stop the medicine'), q('Trên phiếu có chữ “có trực khuẩn” không?', 'Does the sheet say that rods were seen?')],
              [q('Ông uống gấp đôi cho Gram âm chuyển thành Gram dương', 'Take double so that negative turns to positive'), q('Thuốc có làm vi khuẩn mọc thêm áo dày không?', 'Does medicine give germs a thick coat?')],
              [q('Ông lấy thuốc cũ của bà uống thêm cho chắc', 'Add some of Grandma’s old medicine to be safe'), q('Thuốc của bà được chọn cho loại vi khuẩn nào?', 'For which germs was that medicine chosen?')]
            ],
            q('“Gram âm” khác hẳn “âm tính”. Không tự ngưng, tự đổi hay tự thêm kháng sinh. Nếu ông sốt cao, lơ mơ, khó thở thì gọi 115.', '“Gram-negative” is not a “negative result”. Never stop, swap or add antibiotics on your own. If he has a high fever, is confused or short of breath, call 115.'),
            { svg: figA1, alt: q('Tờ phiếu xét nghiệm có hình vi khuẩn hồng.', 'A test sheet with a pink germ on it.') }),
          mc('b10gr-a2', 'connect',
            q('Mẹ ngâm khăn bông dày và khăn voan mỏng trong màu nhuộm, rồi xả nhanh. Khăn dày còn đậm màu, khăn voan gần như trắng. Giống ý nào?', 'Mum soaks a thick towel and a thin veil in dye, then rinses fast. The towel stays dark, the veil is almost white. Which idea is that like?'),
            [
              [q('Roi đẩy vi khuẩn đi', 'A flagellum driving a germ'), q('Có cái khăn nào tự bơi đi không?', 'Is either cloth swimming?')],
              [q('Plasmid chuyền gene', 'Plasmids passing genes'), q('Khăn dày có đưa gì cho khăn mỏng không?', 'Does the towel hand anything over?')],
              [q('Vỏ nhầy tránh bạch cầu', 'Slime dodging white cells'), q('Ở đây có ai đang đi săn không?', 'Is anyone hunting here?')],
              [q('Thành dày khó phai màu', 'A thick wall holding dye'), q('Lớp càng dày, màu càng khó thoát ra.', 'The thicker the layer, the harder it is for dye to leave.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gặp cồn, thành vi khuẩn mất nước và co khít lại, nhốt màu bên trong. Khăn thì không co lại như thế.', 'The picture breaks at one point: alcohol dries the wall and closes it up, trapping the dye. A towel does not close up like that.'),
            { svg: figA2, alt: q('Chiếc khăn dày còn màu và khăn mỏng trắng.', 'A thick coloured towel and a thin white one.') }),
          {
            id: 'b10gr-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Vi khuẩn không có nhân, vậy là nó không có gene.” Con giải thích sao?', 'Your little sister says: “Bacteria have no nucleus, so they have no genes.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Một tế bào vi khuẩn.', 'A bacterial cell.') },
            points: [
              q('Vi khuẩn có DNA, là một vòng lớn.', 'Bacteria have DNA, in one large ring.'),
              q('DNA nằm ở vùng nhân, chỉ thiếu màng bọc.', 'It lies in the nucleoid, with no membrane round it.'),
              q('Nhiều con còn có thêm plasmid.', 'Many have plasmids as well.')
            ],
            model: q('Vi khuẩn vẫn có gene. Gene nằm trên một vòng DNA lớn ở vùng nhân, chỉ là không có màng bọc quanh nên không gọi là nhân. Nhiều con còn có plasmid, là vòng DNA nhỏ mang thêm vài gene. Không có gene thì nó không sinh sôi được.', 'Bacteria do have genes. They sit on one large DNA ring in the nucleoid; with no membrane round it, we do not call it a nucleus. Many also have plasmids, small DNA rings with a few extra genes. Without genes they could not multiply.'),
            explain: q('Giống như nhà không có phòng sách riêng: sách vẫn còn đó, chỉ để ngay giữa phòng khách.', 'It is like a home with no study: the books are still there, just kept in the middle of the living room.')
          }
        ],
        mission: q('Gấp một khăn giấy thành tám lớp, để một khăn chỉ một lớp. Nhỏ vào mỗi cái ba giọt màu thực phẩm, chờ một phút rồi nhúng nhanh vào nước. Cái nào còn đậm màu? Kể cho cả nhà vì sao bác sĩ cần phép thử này.', 'Fold one paper towel into eight layers and leave another single. Put three drops of food colouring on each, wait a minute, then dip quickly in water. Which stays darker? Tell your family why doctors need this test.')
      },
      review: {
        cards: [
          { id: 'b10gr-r1', front: q('Gene của vi khuẩn nằm ở đâu?', 'Where are a bacterium’s genes?'), back: q('Ở vòng DNA trong vùng nhân, đôi khi thêm ở plasmid.', 'On a DNA ring in the nucleoid, and sometimes on plasmids.') },
          { id: 'b10gr-r2', front: q('Gram dương và Gram âm khác nhau ở chỗ nào?', 'How do Gram-positive and Gram-negative differ?'), back: q('Dương: thành dày. Âm: thành mỏng và có màng ngoài.', 'Positive: thick wall. Negative: thin wall and an outer membrane.') },
          { id: 'b10gr-r3', front: q('Bước nào tách hai nhóm ra?', 'Which step splits the two groups?'), back: q('Rửa bằng cồn.', 'The alcohol rinse.') },
          { id: 'b10gr-r4', front: q('“Gram âm” có phải là “âm tính” không?', 'Is “Gram-negative” a “negative result”?'), back: q('Không. Đó là tên một nhóm vi khuẩn.', 'No. It is the name of a group of bacteria.') },
          { id: 'b10gr-r5', front: q('Vỏ nhầy giúp gì cho vi khuẩn?', 'What does a capsule do for a germ?'), back: q('Bạch cầu khó nuốt, và tế bào đỡ khô.', 'White cells struggle to swallow it, and it dries out less.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
