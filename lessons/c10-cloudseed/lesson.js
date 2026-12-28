/* Lesson: c10-cloudseed — Mưa nhân tạo: bạc iodide làm mầm băng (Hoá học 10, halogen, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-cloudseed/cloud-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#facc15', WA = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function flake(x, y, r) { var a = Math.round(r * 0.87), b = Math.round(r / 2); return path('M' + x + ',' + (y - r) + ' V' + (y + r) + ' M' + (x - a) + ',' + (y - b) + ' L' + (x + a) + ',' + (y + b) + ' M' + (x - a) + ',' + (y + b) + ' L' + (x + a) + ',' + (y - b), BL, 3.5); }
  function hexa(x, y, r, c) { var a = Math.round(r * 0.87), b = Math.round(r / 2); return '<path d="M' + x + ',' + (y - r) + ' L' + (x + a) + ',' + (y - b) + ' V' + (y + b) + ' L' + x + ',' + (y + r) + ' L' + (x - a) + ',' + (y + b) + ' V' + (y - b) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cloud(x, c) { return '<path d="M' + (x + 12) + ',70 Q' + x + ',70 ' + x + ',58 Q' + (x + 2) + ',47 ' + (x + 16) + ',48 Q' + (x + 24) + ',34 ' + (x + 42) + ',38 Q' + (x + 62) + ',32 ' + (x + 66) + ',48 Q' + (x + 80) + ',48 ' + (x + 80) + ',60 Q' + (x + 78) + ',70 ' + (x + 66) + ',70 Z" fill="' + (c || '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cloud(60) + ball(84, 84, 4, YE) + ball(100, 88, 4, YE) + ball(116, 84, 4, YE) + sep(164) + big(282, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSuper = centred(ball(78, 56, 9, WA) + ball(102, 46, 9, WA) + ball(100, 72, 9, WA) + rect(130, 38, 12, 54, '#fff', 6) + rect(133, 78, 6, 11, BL, 2, BL, 1), 94);
  var figNucleus = centred(hexa(92, 64, 26) + ball(92, 38, 5, WA) + ball(115, 51, 5, WA) + ball(115, 77, 5, WA) + ball(92, 90, 5, WA) + ball(69, 77, 5, WA) + ball(69, 51, 5, WA), 108);
  var figMatch = centred(hexa(82, 64, 22, YE) + big(120, 74, '≈', INK, 28) + hexa(160, 64, 22, '#bae6fd'), 79);

  /* learning part 2 */
  var figGrow = centred(ball(70, 48, 5, WA) + ball(72, 80, 5, WA) + path('M80,52 L92,58 M82,76 L92,70', INK, 3) + flake(122, 64, 25), 95);
  var figFall = centred(cloud(60) + path('M78,76 V92 M100,76 V92 M122,76 V92', BL, 5), 100);
  var figDry = centred(rect(64, 48, 32, 32, '#fff', 4) + arr(104, 120, 64) + flake(146, 64, 20), 86);

  /* learning part 3 */
  var figProof = centred(path('M64,38 V90 H140', INK, 4) + rect(76, 60, 18, 28, GY, 1) + rect(108, 54, 18, 34, BL, 1) + path('M117,42 V66 M111,42 H123 M111,66 H123', RD, 3), 98);
  var figSafe = centred(ball(82, 56, 6, YE) + ball(104, 48, 6, YE) + ball(126, 56, 6, YE) + path('M60,80 Q74,70 88,80 Q102,90 116,80 Q130,70 144,80', BL, 5), 98);

  /* questions */
  var figC1 = card(rect(66, 46, 38, 38, '#fff', 1) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figC2 = card(cloud(60, '#fde68a') + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP1 = card(path('M64,48 H128 M106,48 L90,34 M106,48 L90,62', INK, 6) + path('M60,80 H140', GY, 6) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP2 = card(cloud(60) + ball(78, 84, 3, YE) + ball(88, 88, 3, YE) + ball(98, 84, 3, YE) + ball(108, 88, 3, YE) + ball(118, 84, 3, YE) + ball(128, 88, 3, YE) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP3 = card(rect(78, 48, 30, 44, WA, 6) + rect(86, 36, 14, 11, BL, 2) + path('M118,56 L128,50 M118,68 H130', OR, 4) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP4 = card(path('M62,70 H122 M92,70 V88 M76,90 H108', INK, 5) + ball(92, 58, 9, YE) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M74,38 V90 H110 V38', INK, 4) + rect(76, 66, 32, 22, WA, 1, WA, 1) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M92,34 L104,50 V80 H80 V50 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + path('M86,86 L82,94 M98,86 L102,94', OR, 5) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA2 = card(ball(68, 50, 8, YE) + ball(90, 50, 8, YE) + ball(112, 50, 8, YE) + ball(68, 76, 8, WA) + ball(90, 76, 8, WA) + ball(134, 78, 8, WA) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA3 = card(path('M66,66 L92,44 L118,66', INK, 5) + rect(74, 66, 36, 14, '#fff', 1) + path('M58,86 Q70,78 82,86 Q94,94 106,86 Q118,78 130,86', BL, 5) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figSummary = centred(hexa(82, 64, 22, YE) + big(120, 74, '≈', INK, 28) + hexa(160, 64, 22, '#bae6fd'), 79);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-cloudseed',
    version: 1,
    minutes: 45,
    summary: q('Giọt mây có thể lạnh dưới 0 °C mà vẫn lỏng. Tinh thể AgI giống nước đá làm khuôn cho băng mọc, lớn lên rồi rơi thành mưa.', 'Cloud drops can be below 0 °C yet liquid. AgI crystals resemble ice, giving it a pattern to grow on, get heavy and fall as rain.'),
    terms: [q('bạc iodide', 'silver iodide'), q('nước chậm đông', 'supercooled water'), q('mầm tinh thể', 'crystal nucleus'), q('gieo mây', 'cloud seeding')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Giải Pháp Và Sáng Tạo', verified: '2026-12-27', title: q('Mưa nhân tạo: kĩ thuật tạo mưa', 'Artificial rain: how it is done (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DGWAaByved4' },
      { kind: 'video', lang: 'en', source: 'Science ABC', verified: '2026-12-27', title: q('Gieo mây giải thích bằng lời đơn giản (tiếng Anh)', 'Cloud seeding explained in simple words'), url: 'https://www.youtube.com/watch?v=4gVSsXHQqOU' }
    ],
    steps: {
      hook: {
        scenario: q('Máy bay nhỏ bay vào đám mây −10 °C đầy giọt nước còn lỏng. Nó đốt một ít bột vàng nhạt. Chừng nửa giờ sau, tuyết bắt đầu rơi từ mây.', 'A small plane flies into a −10 °C cloud of drops that are still liquid. It burns a little pale yellow powder. About half an hour later snow starts to fall.'),
        prompt: q('Bột ấy đã làm gì?', 'What did the powder do?'),
        figure: { svg: figHook, alt: q('Đám mây và hạt vàng.', 'A cloud and yellow grains.') },
        options: [
          { text: q('Hút nước như miếng bọt biển', 'Soaked up water like a sponge') },
          { text: q('Làm đám mây nóng lên', 'Warmed the cloud') },
          { text: q('Giả làm nước đá', 'Passed itself off as ice') }
        ],
        answer: 2,
        reveal: q('Bột là bạc iodide. Tinh thể của nó có cách xếp rất giống nước đá. Nước lạnh trong mây bám vào, xếp hàng theo và đông lại. Tinh thể băng lớn dần tới khi đủ nặng thì rơi.', 'The powder is silver iodide. Its crystal is arranged very much like ice. Cold water in the cloud settles on it, lines up and freezes. The ice crystals grow until they are heavy enough to fall.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-cloudseed/cloud-lab',
        tasks: [
          { id: 'c10cs-t1', auto: true, text: q('Mở Đông hay chưa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Frozen or not. Get 4 cases right on the first guess.') },
          { id: 'c10cs-t2', auto: true, text: q('Mở Trời này rắc được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is this sky any good. Get 4 cases right on the first guess.') },
          { id: 'c10cs-t3', auto: false, text: q('Ba ngày liền, chụp mây cùng một giờ. Mây nào thấp và dày, mây nào mỏng như tơ? Có mưa sau đó không? Kể rồi đánh dấu.', 'For three days, photograph the clouds at the same hour. Which are low and thick, which thin and wispy? Did it rain after? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lạnh mà chưa đông', 'Cold but not frozen'), items: [
              { svg: figSuper, alt: q('Giọt lỏng cạnh nhiệt kế lạnh.', 'Liquid drops by a cold thermometer.'), text: q('Giọt mây nhỏ và sạch có thể **vẫn lỏng** ở **−10 °C**. Đó là nước **chậm đông**.', 'Small, clean cloud drops can **stay liquid** at **−10 °C**. This is **supercooled** water.') },
              { svg: figNucleus, alt: q('Vòng sáu cạnh.', 'A six-sided ring.'), text: q('Muốn đông, các phân tử phải xếp thành **mầm** có vòng **sáu cạnh**. Tự xếp được như vậy **rất hiếm**.', 'To freeze, molecules must form a **nucleus** of **six-sided** rings. Doing so by chance is **rare**.') },
              { svg: figMatch, alt: q('Hai hình sáu cạnh gần giống nhau.', 'Two near-matching hexagons.'), text: q('Tinh thể **bạc iodide (AgI)** có cách xếp **gần giống nước đá**. Nước bám vào là có **sẵn khuôn**.', '**Silver iodide (AgI)** crystals are arranged **much like ice**. Water that lands on them has a **ready pattern**.') }
          ] },
          { type: 'check', question: mc('c10cs-c1', 'predict',
            q('Muối ăn NaCl cũng là tinh thể, lại rẻ. Rắc NaCl vào mây −10 °C để làm khuôn cho băng thì sao?', 'Table salt, NaCl, is a crystal too, and cheap. Could it act as the ice pattern in a −10 °C cloud?'),
            [
              [q('Tốt hơn bạc iodide', 'Better than silver iodide'), q('Tinh thể muối nhìn dưới kính lúp có mấy góc?', 'What shape is a salt grain under a magnifier?')],
              [q('Không được: nó tan trong nước, mà tinh thể lại hình lập phương', 'No: it dissolves in water, and its crystal is a cube'), q('Khuôn đã tan thì hết là khuôn.', 'A dissolved pattern is no pattern.'), true],
              [q('Muối cháy trong mây', 'Salt burns in clouds'), q('Trong mây có lửa không?', 'Is there fire in a cloud?')],
              [q('Được, vì mọi thứ màu trắng thì bên trong đều xếp giống hệt nhau nên nước nhìn vào sẽ tưởng là nước đá', 'Yes, since everything white is arranged the same way inside, so water looks at it and takes it for ice'), q('Phân tử nước nhận ra màu hay nhận ra cách xếp?', 'Do water molecules respond to colour or arrangement?')]
            ],
            q('Còn AgI gần như không tan. Vì vậy hạt vẫn nguyên hình khi nằm trong giọt nước.', 'AgI, in contrast, hardly dissolves at all. So the grain keeps its shape inside a drop.'),
            { svg: figC1, alt: q('Hạt muối hình vuông.', 'A square salt grain.') }) },
          { type: 'chain', title: q('Từ mầm thành mưa', 'From seed to rain'), items: [
              { svg: figGrow, alt: q('Băng lớn, giọt nước nhỏ.', 'Large ice, small drops.'), text: q('Hơi nước bám vào **băng** dễ hơn vào giọt lỏng. Băng **lớn lên**, giọt nước quanh đó **teo đi**.', 'Vapour settles on **ice** more readily than on liquid. Ice **grows** while drops nearby **shrink**.') },
              { svg: figFall, alt: q('Mưa rơi từ mây.', 'Rain falling from a cloud.'), text: q('Đủ **nặng** thì tinh thể rơi. Qua lớp không khí **ấm**, nó tan thành **mưa**.', 'Once **heavy** enough, crystals fall. Passing through **warm** air they melt into **rain**.') },
              { svg: figDry, alt: q('Đá khô tạo băng.', 'Dry ice makes ice.'), text: q('**Đá khô** −78 °C làm cách khác: nó lạnh tới mức giọt nước **tự đông**, khỏi cần khuôn.', '**Dry ice** at −78 °C works another way: it is so cold that drops **freeze by themselves**, no pattern needed.') }
          ] },
          { type: 'check', question: mc('c10cs-c2', 'explain',
            q('Mây nhiệt đới thấp, chỗ nào cũng trên 0 °C, toàn giọt li ti lơ lửng. Muốn giúp nó mưa thì rắc gì?', 'A low tropical cloud is above 0 °C all through, full of tiny floating drops. What could you scatter to help it rain?'),
            [
              [q('Thêm bạc iodide', 'More silver iodide'), q('Trên 0 °C thì băng có hình thành không?', 'Can ice form above 0 °C?')],
              [q('Nước nóng', 'Hot water'), q('Nóng lên thì giọt mây to ra hay bay hơi?', 'Do warm drops grow or evaporate?')],
              [q('Hạt muối hút ẩm, để giọt nước to lên rồi nhập vào nhau', 'Salt grains that draw in moisture, so drops grow and merge'), q('Mây ấm mưa nhờ giọt to, không cần băng.', 'Warm clouds rain through large drops, no ice needed.'), true],
              [q('Gương nhỏ, vì gương phản chiếu ánh nắng làm giọt nước chói mắt nên chúng tự rủ nhau rơi xuống đất', 'Tiny mirrors, as the reflected sunlight dazzles the drops until they all decide to fall to the ground'), q('Giọt nước có mắt không?', 'Do drops have eyes?')]
            ],
            q('Mỗi loại mây cần một cách. Chọn sai hạt thì chỉ tốn tiền bay.', 'Each kind of cloud needs its own method. With the wrong grains you just waste a flight.'),
            { svg: figC2, alt: q('Đám mây ấm.', 'A warm cloud.') }) },
          { type: 'chain', title: q('Được bao nhiêu, có hại không', 'How much, and is it safe?'), items: [
              { svg: figProof, alt: q('Hai cột gần bằng nhau.', 'Two nearly equal bars.'), text: q('Các nghiên cứu ước tính mưa tăng **0 tới 20%**. Khó đo, vì **không ai biết** mây đó tự mưa bao nhiêu.', 'Studies put the gain at **0 to 20%**. It is hard to measure: **nobody knows** what the cloud would have done alone.') },
              { svg: figSafe, alt: q('Hạt nhỏ trên mặt nước.', 'Small grains over water.'), text: q('AgI **gần như không tan**. Với lượng dùng hiện nay **chưa thấy hại**; dùng nhiều hơn thì phải theo dõi.', 'AgI **hardly dissolves**. At today’s amounts **no harm has been seen**; larger use would need watching.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói băng mọc nhờ khuôn giống nhau. Thật ra vết nứt và điện tích trên mặt hạt cũng góp phần.', 'We credit the matching pattern. Cracks and charges on the grain’s surface matter as well.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước ở đây đã lạnh dưới 0 °C chưa, và có mầm chưa?', 'Ask: is this water below 0 °C yet, and is there a seed?') },
        keyPoints: [
          { svg: figSuper, alt: q('Lạnh mà lỏng.', 'Cold yet liquid.'), text: q('Giọt mây có thể dưới 0 °C mà vẫn lỏng.', 'Cloud drops can be below 0 °C yet liquid.') },
          { svg: figMatch, alt: q('Khuôn giống băng.', 'An ice-like pattern.'), text: q('AgI làm khuôn cho nước xếp thành băng.', 'AgI is a pattern for water to freeze on.') },
          { svg: figProof, alt: q('Tăng ít.', 'A small gain.'), text: q('Phải có sẵn mây hợp, và chỉ thêm được ít.', 'It needs the right cloud and adds little.') }
        ],
        links: [
          { lesson: 'c10-halogens', note: q('Con đã biết AgI là kết tủa vàng đậm, không tan. Chính vì không tan mà nó giữ được hình tinh thể trong nước.', 'You know AgI is a deep yellow solid that does not dissolve. That is how it keeps its crystal shape in water.') },
          { lesson: 'c10-intermolecular', note: q('Con đã biết phân tử nước hút nhau bằng liên kết hydrogen. Trong nước đá, các liên kết ấy xếp thành vòng sáu cạnh.', 'You know water molecules attract through hydrogen bonds. In ice those bonds form six-sided rings.') }
        ]
      },
      practice: {
        questions: [
          mc('c10cs-p1', 'find-error',
            q('Bạn chỉ vệt trắng sau máy bay chở khách: “Họ đang rải hoá chất làm mưa đó.” Nhầm ở đâu?', 'A friend points at the white trail behind an airliner: “They are spraying rain chemicals.” Where is the slip?'),
            [
              [q('Máy bay chở khách bay quá thấp nên hoá chất rơi xuống đất hết trước khi kịp lên tới chỗ có mây để làm mưa', 'Airliners fly so low that all the chemicals drop to the ground before they can reach the clouds and make rain'), q('Lúc bay đường dài, con thấy mây ở trên hay ở dưới?', 'On a long flight, are the clouds above or below?')],
              [q('Không nhầm', 'There is no slip'), q('Sáng lạnh, hơi thở của con có vệt trắng không?', 'On a cold morning, does your breath leave a trail?')],
              [q('Đó là khói động cơ cháy', 'It is a burning engine'), q('Vệt màu gì, trắng hay đen?', 'Is the trail white or black?')],
              [q('Đó là hơi nước trong khí thải, gặp trời rất lạnh thì đông thành băng', 'It is water vapour in the exhaust, freezing in very cold air'), q('Đốt nhiên liệu nào cũng sinh ra nước.', 'Burning jet fuel makes water.'), true]
            ],
            q('Máy bay gieo mây là loại nhỏ, bay vào hoặc sát mây, gắn ống pháo hoặc lò đốt AgI ở cánh.', 'Seeding planes are small, fly in or beside clouds, and carry AgI flares or burners on their wings.'),
            { svg: figP1, alt: q('Máy bay và vệt trắng.', 'A plane and its trail.') }),
          mc('c10cs-p2', 'what-if',
            q('Đám mây nhỏ, ít nước. Phi công rắc gấp trăm lần lượng cần. Mưa có gấp trăm lần không?', 'A small cloud holds little water. The pilot scatters a hundred times the amount needed. A hundred times the rain?'),
            [
              [q('Có, càng nhiều càng tốt', 'Yes, more is better'), q('Nước trong mây có tăng theo không?', 'Does the cloud’s water grow too?')],
              [q('Mây nổ tung', 'The cloud explodes'), q('Phản ứng nào ở đây sinh ra khí nóng?', 'What here would make hot gas?')],
              [q('Có thể còn ít mưa hơn: quá nhiều mầm chia nhau nước, hạt nào cũng nhỏ xíu', 'Perhaps even less: too many seeds share the water and each stays tiny'), q('Hạt nhỏ thì lơ lửng, không rơi.', 'Tiny ones float and never fall.'), true],
              [q('Mây biến thành một tảng băng khổng lồ rồi rơi nguyên khối xuống cánh đồng ngay bên dưới máy bay', 'The cloud turns into one gigantic block of ice and drops in a single piece on the field below the plane'), q('Các mầm nằm rải rác thì có dính thành một khối không?', 'Would scattered seeds end up as a single block?')]
            ],
            q('Có nơi cố ý rắc thừa để mưa đá nhỏ lại. Hiệu quả tới đâu vẫn còn tranh cãi.', 'Some places overseed on purpose, hoping for smaller hail. How well that works is still debated.'),
            { svg: figP2, alt: q('Mây và rất nhiều hạt.', 'A cloud and many grains.') }),
          mc('c10cs-p3', 'explain',
            q('Chai nước tinh khiết nằm yên trong ngăn đá hai giờ, vẫn lỏng. Lấy ra gõ nhẹ, cả chai đông xốp trong vài giây. Vì sao?', 'A bottle of purified water lies still in the freezer for two hours, still liquid. One tap and it turns to slush in seconds. Why?'),
            [
              [q('Cú gõ làm nước lạnh thêm', 'The tap cooled it further'), q('Gõ bàn thì bàn có lạnh đi không?', 'Does a table cool when tapped?')],
              [q('Nước đã dưới 0 °C mà chưa có mầm; cú gõ giúp mầm đầu tiên hình thành', 'It was below 0 °C with no seed; the tap helped the first one form'), q('Có mầm rồi thì băng lan rất nhanh.', 'Once there is a seed, ice spreads fast.'), true],
              [q('Chai có pha bột đông', 'There was powder in the bottle'), q('Vậy sao trong ngăn đá nó không đông?', 'Then why did it stay liquid in the freezer?')],
              [q('Vì nước sợ tiếng động nên khi nghe gõ thì các phân tử ôm chặt lấy nhau và đứng im cho tới khi hết tiếng', 'Because water fears noise, so on hearing the tap its molecules cling together and hold still until it is over'), q('Bật nhạc cạnh ly nước thì ly nước có đông không?', 'Does music freeze a glass of water?')]
            ],
            q('Chỉ một phần nước đông thành đá xốp. Lúc đông, nước toả nhiệt nên phần còn lại ấm lên tới 0 °C.', 'Just part of it becomes slush. Freezing gives off heat, warming the rest up to 0 °C.'),
            { svg: figP3, alt: q('Chai nước bị gõ.', 'A bottle being tapped.') }),
          {
            id: 'c10cs-p4', type: 'numeric', kind: 'compute',
            prompt: q('AgI có khối lượng mol 235 g/mol. Một chuyến bay đốt 0,2 mol AgI. Đó là bao nhiêu gam?', 'AgI has a molar mass of 235 g/mol. One flight burns 0.2 mol of AgI. How many grams is that?'),
            figure: { svg: figP4, alt: q('Cái cân có hạt vàng.', 'A scale with a yellow grain.') },
            answer: 47, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1175, feedback: q('Con chia. Ít hơn 1 mol thì phải nhẹ hơn 235 g.', 'You divided. Less than 1 mol must weigh under 235 g.') },
              { value: 470, feedback: q('Sai dấu phẩy: đó là khối lượng của 2 mol.', 'Decimal slip: that is the mass of 2 mol.') }
            ],
            wrongFeedback: q('Một phần mười mol nặng bao nhiêu?', 'What does a tenth of a mole weigh?'),
            hint: q('235 nhân 0,2.', '235 times 0.2.'),
            explain: q('Chỉ chừng ấy mà tạo ra vô số hạt khói li ti. Mỗi hạt là một chỗ để băng bắt đầu.', 'That little makes a vast number of tiny smoke grains. Each is a place for ice to begin.')
          },
          {
            id: 'c10cs-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hạt vàng tới giọt mưa: xếp thứ tự.', 'From yellow grain to raindrop: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hạt AgI lọt vào giọt nước lạnh', 'An AgI grain gets into a cold drop') },
              { text: q('Nước xếp theo hạt và đông', 'Water lines up on it and freezes') },
              { text: q('Tinh thể hút hơi nước, lớn lên', 'The crystal takes in vapour and grows') },
              { text: q('Nó nặng, rơi và tan thành mưa', 'Heavy now, it falls and melts to rain') }
            ],
            wrongFeedback: q('Phải có băng rồi băng mới lớn được.', 'There must be ice before ice can grow.'),
            hint: q('Chạm, đông, lớn, rơi.', 'Touch, freeze, grow, fall.'),
            explain: q('Ngay cả ở xứ nóng, nhiều cơn mưa lớn cũng bắt đầu bằng băng ở trên cao.', 'Even in hot countries, many heavy showers start as ice high up.')
          },
          mc('c10cs-p6', 'compute',
            q('Đám mây tự nó cho 40 mm mưa. Giả sử gieo mây làm mưa tăng 15%. Được bao nhiêu mm?', 'A cloud would give 40 mm of rain on its own. Suppose seeding adds 15%. How many mm is that?'),
            [
              [q('46 mm', '46 mm'), q('40 cộng thêm 6.', '40 plus 6 more.'), true],
              [q('55 mm', '55 mm'), q('Con cộng 15 vào milimét. 15 là phần trăm.', 'You added 15 to millimetres. It is a percentage.')],
              [q('34 mm', '34 mm'), q('Con trừ đi. Đề nói tăng.', 'You subtracted. It says adds.')],
              [q('6 mm', '6 mm'), q('Đó mới là phần thêm.', 'That is just the extra.')]
            ],
            q('Mỗi trận mưa vốn đã chênh nhau hơn 6 mm rồi. Vì vậy rất khó biết phần thêm là nhờ gieo mây hay do may.', 'Showers differ by more than 6 mm anyway. So it is hard to tell seeding from luck.'),
            { svg: figP6, alt: q('Ống đo mưa.', 'A rain gauge.') })
        ]
      },
      apply: {
        intro: q('Quả pháo của người lạ, hàng mẫu giờ thể dục, và trận lụt bị đổ lỗi.', 'A stranger’s rocket, a model row in PE, and a flood in search of blame.'),
        questions: [
          mc('c10cs-a1', 'real-world',
            q('Xóm đang hạn. Một người lạ bán “pháo gọi mưa” tự chế, rủ con và bạn bè bắn lên trời. Con làm gì?', 'Your village has a drought. A stranger sells home-made “rain rockets” and asks you and your friends to fire them. What do you do?'),
            [
              [q('Không đụng vào pháo, tránh xa, báo người lớn và công an xã', 'Do not touch them, keep away, and tell adults and the local police'), q('Thuốc nổ tự chế có thể nổ ngay trên tay.', 'Home-made explosives can go off in the hand.'), true],
              [q('Bắn thử một quả ở ngoài đồng trống, vì ở đó không có nhà nên pháo có nổ sớm thì cũng chẳng làm ai bị thương', 'Fire just one in an open field, since with no houses about nobody gets hurt even if it goes off too early'), q('Ai đang cầm bật lửa?', 'Who is holding the lighter?')],
              [q('Góp tiền mua cho cả xóm', 'Collect money for the village'), q('Bằng chứng nó làm ra mưa đâu?', 'Where is the proof that it makes rain?')],
              [q('Mở pháo xem bên trong', 'Open one to look inside'), q('Cọ xát thuốc nổ thì sao?', 'What can friction do to explosives?')]
            ],
            q('Gieo mây thật thường có cơ quan khí tượng theo dõi, có phép bay, có radar chọn mây.', 'Real cloud seeding usually involves weather services, with flight permits and radar to pick the cloud.'),
            { svg: figA1, alt: q('Quả pháo.', 'A rocket.') }),
          mc('c10cs-a2', 'connect',
            q('Giờ thể dục, thầy xếp sẵn sáu bạn thành hàng ngay ngắn. Cả lớp đang lộn xộn, nhìn theo mà vào hàng rất nhanh. Giống điều gì trong bài?', 'In PE the teacher lines up six pupils neatly. The jumbled class looks at them and falls into line at once. What in the lesson is this like?'),
            [
              [q('Mưa rơi xuống đất', 'Rain falling to the ground'), q('Có ai ngã xuống không?', 'Does anybody drop?')],
              [q('Vệt trắng sau máy bay', 'The trail behind a jet'), q('Sáu bạn ấy có thở ra khói không?', 'Are the six breathing smoke?')],
              [q('Giọt nước teo đi vì bay hơi', 'A drop shrinking as it evaporates'), q('Lớp có ít người đi không?', 'Does the class get smaller?')],
              [q('Phân tử nước xếp theo mặt tinh thể AgI', 'Water molecules lining up on an AgI crystal'), q('Có hàng mẫu thì khỏi phải tự nghĩ ra.', 'With a model row, nobody has to invent one.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: học sinh vào hàng vì nghe lời. Phân tử nước xếp vậy nhờ lực hút giữa chúng.', 'The picture breaks at one point: pupils obey. Water molecules line up because of the forces between them.'),
            { svg: figA2, alt: q('Hàng mẫu và các bạn vào hàng.', 'A model row and pupils joining.') }),
          {
            id: 'c10cs-a3', type: 'open', kind: 'explain',
            prompt: q('Tỉnh bên gieo mây, hôm sau tỉnh mình lụt. Trên mạng nhiều người chửi: “Tại họ hết!” Bà con đang mất nhà. Con viết gì?', 'The next province seeds clouds; the day after, yours floods. Online many rage: “It is all their fault!” People have lost homes. What do you write?'),
            figure: { svg: figA3, alt: q('Ngôi nhà và nước lụt.', 'A house and flood water.') },
            points: [
              q('Thương người bị nạn trước, chưa cãi.', 'Care for the victims first; do not argue yet.'),
              q('Nói điều đã biết: gieo mây chỉ thêm chút ít vào mây có sẵn, không tạo ra bão.', 'Say what is known: seeding adds a little to existing cloud and makes no storm.'),
              q('Nói điều chưa biết và cách tìm: xem số liệu mưa, dự báo trước hôm đó.', 'Say what is unknown and how to check: rainfall records, forecasts from before that day.')
            ],
            model: q('Bà con cần chỗ ngủ và nước sạch trước đã, ai góp được gì thì góp nha. Còn chuyện tại ai: gieo mây chỉ thêm được chút ít từ đám mây có sẵn thôi. Mình nên coi dự báo hôm trước với số đo mưa hai tỉnh rồi hãy nói. Đừng chửi nhau lúc này.', 'People need beds and clean water first, so give what you can. As for blame: seeding adds just a little from clouds already there. Let us look at the earlier forecast and both provinces’ rain records before speaking. Now is not the time to fight.'),
            explain: q('Hỏi cho đúng thì vẫn nên hỏi: ai cho phép bay, bay lúc nào, có đo đạc không. Người dân có quyền biết.', 'Fair questions still deserve answers: who approved the flight, when, and was it measured? People have a right to know.')
          }
        ],
        mission: q('Đặt hai chai nhựa nước tinh khiết chưa mở nằm yên trong ngăn đá. Từ giờ thứ hai, 15 phút xem một lần. Chai nào còn lỏng thì lấy nhẹ ra và gõ xuống bàn. Không dùng chai thuỷ tinh hay lon. Con thấy băng bắt đầu từ đâu?', 'Lay two unopened plastic bottles of purified water still in the freezer. From the second hour, check every 15 minutes. If one is still liquid, lift it out gently and tap it on the table. No glass bottles or cans. Where does the ice begin?')
      },
      review: {
        cards: [
          { id: 'c10cs-r1', front: q('Nước chậm đông là gì?', 'What is supercooled water?'), back: q('Nước dưới 0 °C mà vẫn lỏng.', 'Water below 0 °C that is still liquid.') },
          { id: 'c10cs-r2', front: q('Vì sao AgI giúp nước đông?', 'Why does AgI help water freeze?'), back: q('Tinh thể của nó gần giống nước đá.', 'Its crystal is much like ice.') },
          { id: 'c10cs-r3', front: q('Đá khô giúp bằng cách nào?', 'How does dry ice help?'), back: q('Làm lạnh tới mức nước tự đông.', 'It chills drops until they freeze unaided.') },
          { id: 'c10cs-r4', front: q('Không có mây thì gieo được không?', 'Can you seed with no cloud?'), back: q('Không, nó không tạo ra nước.', 'No, it creates no water.') },
          { id: 'c10cs-r5', front: q('Mưa tăng chừng bao nhiêu?', 'How much more rain?'), back: q('Ước tính 0 tới 20%, khó đo chắc.', 'Estimates run 0 to 20%, hard to pin down.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
