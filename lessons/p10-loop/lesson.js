/* Lesson: p10-loop — Chuyển động tròn trong thực tế: vòng đứng, vào cua (Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-loop/ride-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function up(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 7) + ',' + (y2 + 8) + ' L' + x + ',' + y2 + ' L' + (x + 7) + ',' + (y2 + 8), c, 4); }
  function down(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 7) + ',' + (y2 - 8) + ' L' + x + ',' + y2 + ' L' + (x + 7) + ',' + (y2 - 8), c, 4); }
  function drop(x) { return path('M' + (x - 52) + ',102 Q' + (x + 22) + ',102 ' + (x + 24) + ',58 Q' + (x + 22) + ',26 ' + x + ',26 Q' + (x - 22) + ',26 ' + (x - 24) + ',58 Q' + (x - 22) + ',102 ' + (x + 52) + ',102', INK, 5); }
  function ring(x) { return path('M' + (x - 44) + ',102 H' + (x + 44) + ' M' + x + ',102 Q' + (x + 38) + ',102 ' + (x + 38) + ',64 Q' + (x + 38) + ',26 ' + x + ',26 Q' + (x - 38) + ',26 ' + (x - 38) + ',64 Q' + (x - 38) + ',102 ' + x + ',102', INK, 5); }
  function bike(x, y, d) { return path('M' + x + ',' + y + ' L' + (x + d) + ',' + (y - 40), INK, 6) + ball(x + d * 1.25, y - 51, 9, '#fdba74'); }
  function truck(x, h, c) { return rect(x - 24, 84 - h, 48, h, c, 4) + rect(x - 24, 84, 48, 8, '#64748b', 2) + ball(x - 14, 98, 6, INK) + ball(x + 14, 98, 6, INK); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(drop(102) + sep(170) + big(286, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDip = centred(path('M52,56 Q100,142 148,56', INK, 5) + ball(100, 82, 10, '#fdba74') + up(100, 66, 26, RD), 100);
  var figHump = centred(path('M52,102 Q100,18 148,102', INK, 5) + ball(100, 45, 10, '#fdba74') + up(172, 88, 68, BL), 85);
  var figTop = centred(path('M60,92 Q56,26 102,26 Q148,26 144,92', INK, 5) + ball(102, 42, 10, '#fdba74') + down(102, 58, 92, RD), 98);

  /* learning part 2 */
  var figLean = centred(path('M52,100 H146', INK, 5) + bike(84, 95, 26) + down(126, 48, 80, GY), 101);
  var figAngle = centred(path('M50,100 H118', INK, 5) + bike(74, 95, 12) + sep(134) + path('M150,100 H226', INK, 5) + bike(168, 95, 30), 62);
  var figCar = centred(rect(66, 46, 60, 36, '#60a5fa', 8) + ball(76, 90, 8, INK) + ball(116, 90, 8, INK) + down(150, 40, 96, RD) + down(48, 72, 96, BL), 101);

  /* learning part 3 */
  var figDrop = centred(drop(102), 98);
  var figRoad = centred(path('M70,102 V76 Q70,34 114,34 H148', GY, 20) + sep(166) + ball(204, 64, 26, '#fff') + path('M204,40 Q180,40 180,64 Q180,88 204,88 Q228,88 228,64 Q228,40 204,40', RD, 5) + path('M194,64 H214', INK, 6), 54);

  /* questions */
  var figC1 = card(path('M48,62 Q78,108 108,62 H150 Q180,16 210,62', INK, 5) + sep(228) + big(308, 84, '?', RED, 54), 126);
  var figC2 = card(truck(82, 56, '#fff') + sep(126) + truck(170, 18, '#94a3b8') + sep(214) + big(302, 84, '?', RED, 54), 126);
  var figP1 = card(path('M50,102 Q98,18 146,102', INK, 5) + ball(98, 45, 10, '#fdba74') + sep(166) + big(284, 84, '?', RED, 54), 126);
  var figP2 = card(path('M56,100 H124', INK, 5) + bike(90, 95, 0) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M52,70 L132,54 L146,34 L148,66 L132,78 L60,82 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>' + sep(166) + rect(186, 32, 16, 62, '#4ade80', 5) + rect(208, 32, 16, 62, '#4ade80', 5) + sep(242) + big(316, 84, '?', RED, 54), 126);
  var figP4 = card(path('M50,102 Q104,14 158,102', INK, 5) + rect(88, 34, 32, 15, '#60a5fa', 5) + sep(176) + big(290, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,26 H134 M86,28 V88 M108,28 V88', INK, 4) + rect(78, 88, 38, 8, '#a16207', 2) + ball(97, 58, 9, '#fdba74') + path('M97,68 V86', INK, 5) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 30, 66, 50, '#fef9c3', 5) + path('M72,46 H114 M72,62 H104', INK, 4) + path('M93,82 V102', INK, 5) + sep(146) + big(272, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M52,94 L136,94 L136,36 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="4"/>' + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA3 = card(path('M56,30 H140 M98,32 L72,84 M98,32 V94', INK, 4) + ball(72, 90, 8, '#cbd5e1') + ball(98, 98, 8, '#fdba74') + sep(158) + big(280, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M50,56 Q84,120 118,56', INK, 5) + up(84, 72, 30, RD) + sep(136) + drop(210), 44);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-loop',
    version: 1,
    minutes: 45,
    summary: q('Đường cong lên thì thấy nặng, cong xuống thì thấy nhẹ. Vào cua phải nghiêng, và phải giảm tốc từ trước.', 'Where the path bends up you feel heavy, where it bends down you feel light. Lean into a bend, and slow down before it.'),
    terms: [q('lực hướng tâm', 'centripetal force'), q('phản lực', 'normal force'), q('trọng tâm', 'centre of gravity'), q('bán kính cong', 'radius of curvature')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Oddly Right', verified: '2026-12-27', title: q('Vì sao vòng tàu lượn bị bẻ méo?', 'Why are coaster loops bent out of shape? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ARVQdAAlJpY' },
      { kind: 'video', lang: 'en', source: 'Flipping Physics', verified: '2026-12-27', title: q('Tốc độ nhỏ nhất để nước trong xô không đổ (tiếng Anh)', 'Minimum Speed for Water in a Bucket Revolving in a Vertical Circle'), url: 'https://www.youtube.com/watch?v=TIBcntHCxjQ' }
    ],
    steps: {
      hook: {
        scenario: q('Tàu lượn có vòng lộn đầu. Nhìn kĩ mà xem: vòng ấy không tròn. Nó cao, thon, cong gấp ở trên và thoải ở dưới, như giọt nước dốc ngược. Khó uốn sắt hơn nhiều.', 'Some coasters turn you upside down. Look closely: that loop is not round. It is tall and slim, sharply curved on top and gentle below, like an upturned teardrop. Such steel is much harder to bend.'),
        prompt: q('Sao không làm vòng tròn cho dễ?', 'Why not make an easy round loop?'),
        figure: { svg: figHook, alt: q('Vòng tàu lượn hình giọt nước.', 'A teardrop coaster loop.') },
        options: [
          { text: q('Cho trông lạ mắt, dễ bán vé', 'To look unusual and sell tickets') },
          { text: q('Vòng tròn thì tàu rơi xuống ở đỉnh', 'In a round loop the train falls at the top') },
          { text: q('Vòng tròn siết người ngồi quá đột ngột', 'A round loop squeezes riders too suddenly') }
        ],
        answer: 2,
        reveal: q('Vừa chạm vòng tròn là đường ray cong gấp ngay, đúng lúc tàu nhanh nhất. Người bị ép xuống ghế cái rụp; những vòng tròn đời đầu từng làm khách đau cổ. Vòng giọt nước cong thoải ở dưới, rồi siết dần ở trên, nơi tàu đã chậm lại.', 'The moment a train meets a round loop the track bends sharply, just when it is fastest. Riders are slammed into the seat; early round loops hurt people’s necks. A teardrop bends gently below, then tightens bit by bit on top, where the train has slowed.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-loop/ride-lab',
        tasks: [
          { id: 'p10lp-t1', auto: true, text: q('Mở Ghế đẩy cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How hard the seat pushes. Get 4 cases right on the first guess.') },
          { id: 'p10lp-t2', auto: true, text: q('Mở Vào khúc cua. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Into the bend. Get 4 cases right on the first guess.') },
          { id: 'p10lp-t3', auto: false, text: q('Nhớ lại lần con đi xe qua một cái dốc cong hay chơi xích đu. Lúc nào bụng hẫng? Kể rồi đánh dấu.', 'Recall going over a hump in a car, or a swing. When did your tummy jump? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cong lên thì nặng, cong xuống thì nhẹ', 'Bend up, feel heavy; bend down, feel light'), items: [
              { svg: figDip, alt: q('Người ở chỗ trũng, mũi tên lực dài chỉ lên.', 'A person in a dip with a long arrow up.'), text: q('Ở **chỗ trũng**, tâm vòng cong nằm trên đầu. Ghế phải đỡ và kéo lên: **N = m·g + m·v² : r**.', 'In a **dip** the centre of the curve is above you. The seat holds and pulls up: **N = m·g + m·v² : r**.') },
              { svg: figHump, alt: q('Người ở đỉnh cầu, mũi tên lực ngắn.', 'A person on a hump with a short arrow.'), text: q('Ở **đỉnh cầu**, tâm nằm dưới chân. Trọng lực kéo cong giùm: **N = m·g − m·v² : r**.', 'On a **hump** the centre is below your feet. Gravity does the bending: **N = m·g − m·v² : r**.') },
              { svg: figTop, alt: q('Người lộn ngược trong vòng, mũi tên chỉ xuống.', 'A person upside down in a loop, arrow down.'), text: q('Lộn ngược ở đỉnh vòng: **v² = g·r** là mức **thấp nhất** để còn ép vào ghế. Chậm hơn thì phải nhờ dây đai.', 'Upside down at the top, **v² = g·r** is the **lowest** that still presses you to the seat. Slower, the belt must hold you.') }
          ] },
          { type: 'check', question: mc('p10lp-c1', 'predict',
            q('Xe chạy một tốc độ qua ba chỗ: đáy võng, đoạn phẳng, đỉnh cầu cong. Lốp bị ép mạnh nhất ở đâu?', 'A car keeps its speed through a dip, a flat stretch and the top of a hump. Where are the tyres pressed hardest?'),
            [
              [q('Ở đỉnh cầu, vì xe ở trên cao', 'At the top of the hump, as it is high up'), q('Qua đỉnh cầu, trọng lực còn phải lo thêm việc gì?', 'Over the top, what else must gravity do?')],
              [q('Ở đáy võng, chỗ đường cong lên', 'In the dip, where the road bends up'), q('Mặt đường vừa đỡ xe vừa hất xe lên.', 'The road holds the car and also turns it upward.'), true],
              [q('Ở đoạn phẳng, vì xe chạm đường đều', 'On the flat, as the tyres touch evenly'), q('Đường phẳng thì lực đỡ bằng đúng thứ gì?', 'On the flat, what does the support just equal?')],
              [q('Chỗ nào cũng thế, vì xe nặng như nhau', 'Everywhere the same, as the car weighs the same'), q('Xe nặng như nhau, còn đường đi có cong như nhau không?', 'Same weight, but does the path bend the same way?')]
            ],
            q('Xe chở nặng qua ổ gà sâu dễ hỏng lốp và nhíp là vì vậy. Thấy chỗ trũng thì đi chậm lại.', 'That is why a loaded truck damages tyres and springs in deep potholes. Slow down when you see a dip.'),
            { svg: figC1, alt: q('Đường có chỗ võng, đoạn phẳng và cầu cong.', 'A road with a dip, a flat part and a hump.') }) },
          { type: 'chain', title: q('Rẽ ngang', 'Turning sideways'), items: [
              { svg: figLean, alt: q('Người đi xe đạp nghiêng vào trong.', 'A cyclist leaning inward.'), text: q('Ma sát chỉ kéo **bánh xe** vào trong. Người ở trên phải **nghiêng** để trọng lực kéo mình theo.', 'Friction pulls just the **wheels** inward. The rider above must **lean** so that gravity brings them along.') },
              { svg: figAngle, alt: q('Nghiêng ít và nghiêng nhiều.', 'A small lean and a big lean.'), text: q('Nhanh hơn hay cua gấp hơn thì nghiêng nhiều hơn: **tan α = v² : (g·r)**.', 'Faster, or a tighter bend, needs a bigger lean: **tan α = v² : (g·r)**.') },
              { svg: figCar, alt: q('Ô tô vào cua, bánh ngoài chịu mũi tên dài.', 'A car in a bend; the outer wheel has a long arrow.'), text: q('Ô tô không tự nghiêng vào được. **Bánh phía ngoài** gánh nặng hơn, tới khi bánh trong nhấc lên là xe **lật**.', 'A car cannot lean in by itself. The **outer wheels** carry more; once the inner ones lift, it **rolls over**.') }
          ] },
          { type: 'check', question: mc('p10lp-c2', 'explain',
            q('Hai xe tải nặng bằng nhau: một xe chở bông chất cao, một xe chở thép tấm. Cùng vào một khúc cua. Vì sao xe bông dễ lật hơn?', 'Two trucks weigh the same: one is piled high with cotton, one carries steel sheets. Both take the same bend. Why does the cotton truck tip more easily?'),
            [
              [q('Vì bông nhẹ hơn thép', 'Because cotton is lighter than steel'), q('Đề nói hai xe nặng thế nào?', 'What does it say about their weights?')],
              [q('Vì bông trơn hơn thép', 'Because cotton is more slippery'), q('Lốp chạm vào bông hay chạm vào đường?', 'Do the tyres touch the cotton or the road?')],
              [q('Vì phần nặng của nó nằm cao', 'Because its weight sits high up'), q('Càng cao thì đòn bẩy làm xe đổ càng dài.', 'The higher it is, the longer the lever that tips it.'), true],
              [q('Vì gió thổi bay bông đi mất', 'Because the wind blows the cotton off'), q('Trời lặng gió thì xe ấy có hết dễ lật không?', 'On a still day, would it stop tipping?')]
            ],
            q('Vì thế xe khách để vali nặng ở hầm dưới sàn, và xe bồn phải vào cua rất chậm vì chất lỏng còn sóng sánh.', 'So coaches keep heavy bags under the floor, and tankers take bends very slowly because the liquid sloshes too.'),
            { svg: figC2, alt: q('Xe chất cao và xe chất thấp.', 'A truck loaded high and one loaded low.') }) },
          { type: 'chain', title: q('Vẽ đường cho an toàn', 'Drawing a safe path'), items: [
              { svg: figDrop, alt: q('Vòng tàu lượn hình giọt nước.', 'A teardrop coaster loop.'), text: q('**Vòng giọt nước**: dưới r lớn, trên r nhỏ. Tàu càng chậm thì đường càng cong, nên lực gần đều.', '**Teardrop loop**: big r below, small r on top. The slower the train, the tighter the track, so the force stays nearly even.') },
              { svg: figRoad, alt: q('Khúc cua và biển báo giới hạn.', 'A bend and a limit sign.'), text: q('Lốp chỉ có **một phần bám**, chia cho cả phanh lẫn rẽ. Vì vậy phải **chậm lại trước** khúc cua.', 'A tyre has **one share of grip** for both braking and turning. So **slow down before** the bend.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi người như một chấm nhỏ. Thật ra đầu, tim và chân ở độ cao khác nhau nên chịu lực hơi khác nhau.', 'Here a person is a single dot. In truth head, heart and feet sit at different heights and feel slightly different forces.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tâm của đường cong nằm ở phía nào, trên đầu hay dưới chân?', 'Ask: where is the centre of the curve, above my head or below my feet?') },
        keyPoints: [
          { svg: figDip, alt: q('Cong lên: thấy nặng.', 'Bending up: you feel heavy.'), text: q('Ghế vừa đỡ vừa kéo cong.', 'The seat holds and bends.') },
          { svg: figHump, alt: q('Cong xuống: thấy nhẹ.', 'Bending down: you feel light.'), text: q('Trọng lực làm giùm một phần.', 'Gravity does part of the job.') },
          { svg: figRoad, alt: q('Chậm lại trước khúc cua.', 'Slow down before the bend.'), text: q('Nhanh gấp đôi cần lực gấp bốn.', 'Twice as fast needs four times the force.') }
        ],
        links: [
          { lesson: 'p10-circular', note: q('Bài ấy cho con công thức lực hướng tâm trên vòng nằm ngang. Ở đây vòng dựng đứng, nên trọng lực lúc giúp lúc cản.', 'That lesson gave you centripetal force on a level circle. Here the circle stands up, so gravity helps at times and hinders at others.') },
          { lesson: 'p10-weight-tension', note: q('Con đã biết cái ta cảm thấy là lực đỡ, không phải trọng lực. Nhờ vậy mới hiểu vì sao bụng hẫng ở đỉnh cầu.', 'You know that what we feel is the support, not gravity itself. That explains the jump in your tummy on a hump.') }
        ]
      },
      practice: {
        questions: [
          mc('p10lp-p1', 'find-error',
            q('Một bạn viết: “Qua đỉnh cầu con thấy nhẹ bẫng, vậy trên đó trọng lực yếu hơn.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Going over the hump I felt light, so gravity is weaker up there.” Where is the slip?'),
            [
              [q('Trên cầu trọng lực mạnh hơn hẳn', 'Gravity is much stronger on the bridge'), q('Cao thêm vài mét thì trọng lực có đổi đáng kể không?', 'Do a few metres change gravity much?')],
              [q('Không ai thấy nhẹ, chỉ tưởng tượng thôi', 'Nobody feels light, it is imagined'), q('Bụng con có thấy hẫng một cái không?', 'Did your tummy not jump?')],
              [q('Do gió dưới gầm cầu nâng người lên', 'Wind under the bridge lifts people'), q('Ngồi trong ô tô đóng kín thì gió vào bằng đường nào?', 'In a closed car, how would the wind get in?')],
              [q('Trọng lực y nguyên, chỉ có ghế đẩy ít đi', 'Gravity is unchanged; the seat pushes less'), q('Cái ta cảm thấy là sức đẩy của ghế.', 'What we feel is the push of the seat.'), true]
            ],
            q('Phi hành gia tập “không trọng lượng” ngay trong máy bay: máy bay lượn qua một đỉnh cong đúng kiểu ấy trong chừng nửa phút.', 'Astronauts practise “weightlessness” in a plane that flies over just such a hump for about half a minute.'),
            { svg: figP1, alt: q('Người ở đỉnh cầu cong.', 'A person at the top of a hump.') }),
          mc('p10lp-p2', 'what-if',
            q('Nếu người đi xe đạp vào cua nhanh mà cố giữ thân thẳng đứng thì sao?', 'What if a cyclist takes a fast bend but keeps bolt upright?'),
            [
              [q('Đổ vào phía trong khúc cua', 'They tip toward the inside'), q('Muốn đổ vào trong thì người phải đang ngả về bên nào?', 'To tip inward, which way would they already lean?')],
              [q('Xe tự chạy nhanh hơn trước', 'The bike speeds up by itself'), q('Có ai đạp thêm không?', 'Is anyone pedalling harder?')],
              [q('Đổ ra phía ngoài khúc cua', 'They tip toward the outside'), q('Bánh bị kéo vào, còn thân cứ đi thẳng.', 'The wheels are pulled in while the body goes straight on.'), true],
              [q('Không sao, xe rẽ còn gọn hơn', 'Nothing, the turn is even neater'), q('Người đua xe có ngồi thẳng khi vào cua không?', 'Do racers sit upright in a bend?')]
            ],
            q('Người đi xe giỏi nghiêng mà không cần nghĩ. Mới tập thì cứ vào cua thật chậm, đội mũ, và tập ở sân vắng.', 'Good riders lean without thinking. If you are learning, take bends very slowly, wear a helmet, and practise in an empty yard.'),
            { svg: figP2, alt: q('Người đi xe đạp giữ thẳng người.', 'A cyclist sitting upright.') }),
          mc('p10lp-p3', 'explain',
            q('Phi công lái máy bay nhào lộn mặc một chiếc quần tự phồng hơi, bóp chặt chân mỗi khi máy bay ngoặt lên. Để làm gì?', 'Aerobatic jet pilots wear trousers that inflate and squeeze the legs whenever the plane pulls up. What for?'),
            [
              [q('Để sưởi ấm đôi chân, vì trên cao trời lạnh lắm', 'To warm the legs, as it is very cold up high'), q('Sao nó chỉ phồng đúng lúc máy bay ngoặt lên?', 'Why would it inflate just when the plane pulls up?')],
              [q('Để máu khỏi dồn hết xuống chân lúc bị ép nặng', 'To keep blood from pooling in the legs'), q('Não thiếu máu vài giây là mắt tối sầm.', 'A few seconds without blood and sight goes dark.'), true],
              [q('Để phi công nổi được khi máy bay rơi xuống biển', 'To let the pilot float if the plane hits the sea'), q('Áo phao mới làm việc ấy. Ngoặt lên thì có rơi không?', 'A life jacket does that. Is pulling up a crash?')],
              [q('Để quần không bị gió thổi tuột ra khỏi người', 'To stop the wind pulling the trousers off'), q('Trong buồng lái kín có gió mạnh không?', 'Is there a gale in a closed cockpit?')]
            ],
            q('Lúc ấy cơ thể có thể nặng gấp nhiều lần bình thường. Phi công còn phải gồng chân, gồng bụng và tập thở riêng.', 'At that moment the body can feel many times heavier. Pilots also tense their legs and belly and train a special way to breathe.'),
            { svg: figP3, alt: q('Máy bay ngoặt lên và chiếc quần phồng hơi.', 'A plane pulling up and the inflating trousers.') }),
          {
            id: 'p10lp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đỉnh cầu cong có bán kính 40 m. Lấy g = 10 m/s². Xe chạy bao nhiêu m/s thì lốp vừa hết ép xuống mặt cầu?', 'The top of a humped bridge has a radius of 40 m. Take g = 10 m/s². At how many m/s do the tyres just stop pressing on it?'),
            figure: { svg: figP4, alt: q('Xe trên đỉnh cầu cong.', 'A car on top of a hump.') },
            answer: 20, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 400, feedback: q('Đó là v². Còn một bước nữa.', 'That is v². One more step.') },
              { value: 4, feedback: q('Con đã chia bán kính cho g. Lực hướng tâm có v² chia cho gì?', 'You divided the radius by g. In the centripetal force, v² is divided by what?') }
            ],
            wrongFeedback: q('Khi ấy chỉ còn trọng lực giữ xe đi cong: m·g = m·v² : r.', 'Then gravity alone bends the path: m·g = m·v² : r.'),
            hint: q('v² = 10 × 40.', 'v² = 10 × 40.'),
            explain: q('v² = 10 × 40 = 400 nên v = 20 m/s, tức 72 km/h. Chạy tới đó là mất lái, vì lốp không còn bám đường.', 'v² = 10 × 40 = 400, so v = 20 m/s, which is 72 km/h. At that speed steering is lost, as the tyres no longer grip.')
          },
          {
            id: 'p10lp-p5', type: 'order', kind: 'predict',
            prompt: q('Bác tài chạy đèo giỏi qua một khúc cua gấp. Xếp lại cho đúng thứ tự.', 'A skilled mountain driver takes a sharp bend. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhìn thấy biển báo cua', 'Spot the bend sign') },
              { text: q('Đạp phanh lúc đường còn thẳng', 'Brake while the road is still straight') },
              { text: q('Giữ ga nhẹ, đánh lái đều', 'Hold light gas and steer smoothly') },
              { text: q('Đường thẳng lại rồi mới tăng tốc', 'Speed up once the road is straight again') }
            ],
            wrongFeedback: q('Lốp vừa phanh vừa rẽ thì có đủ sức bám không?', 'Can a tyre brake and turn hard at the same time?'),
            hint: q('Thấy biển, phanh, đánh lái, tăng tốc.', 'See the sign, brake, steer, speed up.'),
            explain: q('Đổ đèo dài thì về số thấp cho máy hãm bớt, đừng rà phanh mãi kẻo phanh nóng quá mà mất tác dụng.', 'On a long descent use a low gear so the engine holds back; riding the brakes overheats them until they fail.')
          },
          mc('p10lp-p6', 'compute',
            q('Bé nặng 30 kg đu xích đu, dây dài 2 m, qua chỗ thấp nhất với tốc độ 4 m/s. Lấy g = 10 m/s². Ghế đẩy bé bao nhiêu niutơn?', 'A 30 kg child swings on ropes 2 m long and passes the lowest point at 4 m/s. Take g = 10 m/s². How many newtons does the seat push with?'),
            [
              [q('540 N', '540 N'), q('Đỡ 300 và bẻ cong thêm 240.', '300 to hold, 240 more to bend.'), true],
              [q('300 N', '300 N'), q('Đó là lúc ngồi yên. Ở đây còn phải làm thêm việc gì?', 'That is for sitting still. What else is needed here?')],
              [q('240 N', '240 N'), q('Đó là phần để đi cong. Ai đỡ bé khỏi rơi?', 'That part bends the path. What keeps the child up?')],
              [q('60 N', '60 N'), q('Con đã trừ. Ở dưới thấp, tâm vòng nằm phía nào?', 'You subtracted. At the bottom, on which side is the centre?')]
            ],
            q('Tức là nặng gần gấp đôi. Dây và móc xích đu phải chọn loại chịu được hơn thế nhiều lần.', 'That is nearly twice as heavy. Ropes and hooks for a swing must be chosen to stand many times more.'),
            { svg: figP6, alt: q('Bé ngồi trên xích đu.', 'A child on a swing.') })
        ]
      },
      apply: {
        intro: q('Tấm bảng ở trò tàu lượn, chú chỉnh loa, và chiếc xích đu.', 'The sign at the coaster, the sound man, and the swing.'),
        questions: [
          mc('p10lp-a1', 'real-world',
            q('Bảng ở trò tàu lượn ghi: người bệnh tim, đau cổ, đang mang thai không được chơi. Anh họ nói: “Ghi cho có thôi.” Con nói gì?', 'A sign at the coaster says: not for people with heart disease, neck pain or a pregnancy. Your cousin says: “That is just for show.” What do you say?'),
            [
              [q('Ghi thật đó, dưới đáy vòng tim và cổ gánh nặng gấp mấy lần', 'It is real: at the bottom, heart and neck carry several times more'), q('Cả cái đầu cũng nặng lên theo.', 'Even your head gets heavier.'), true],
              [q('Anh nói đúng, ngồi ghế êm thì có ai phải chịu lực gì đâu', 'You are right, in a soft seat nobody feels any force at all'), q('Qua chỗ trũng, ghế đẩy người thế nào?', 'In a dip, how does the seat push?')],
              [q('Cứ chơi đi, chỉ cần nhắm chặt mắt lại là hết sao cả', 'Go on, just shut your eyes tight and nothing can happen'), q('Nhắm mắt thì máu có thôi dồn xuống không?', 'Do closed eyes stop blood from sinking?')],
              [q('Chơi được hết, vì lên tới trên cao ai cũng nhẹ đi mà', 'Anyone can ride, since up at the top everybody gets lighter'), q('Tàu có chỉ ở trên cao suốt không?', 'Does the train stay at the top?')]
            ],
            q('Vạch chiều cao tối thiểu cũng là thật: thanh chắn phải vừa người mới giữ được. Chơi xong chóng mặt, đau đầu kéo dài thì báo người lớn.', 'The minimum height mark is real too: the bar must fit you to hold you. If dizziness or a headache lasts afterwards, tell an adult.'),
            { svg: figA1, alt: q('Tấm bảng trước trò chơi.', 'A sign by the ride.') }),
          mc('p10lp-a2', 'connect',
            q('Chú chỉnh nhạc vặn loa to lên từ từ, không vặn hết cỡ một phát, để không ai giật mình. Giống ý nào trong bài?', 'The sound man turns the speaker up bit by bit, not all at once, so nobody jumps. Which idea is that like?'),
            [
              [q('Xe đạp ngả vào khi rẽ', 'A bike leaning into a turn'), q('Có ai đang rẽ không?', 'Is anyone turning?')],
              [q('Người thấy nhẹ ở đỉnh cầu', 'Feeling light over a hump'), q('Chuyện này nói về nhẹ hay về đột ngột?', 'Is this about lightness or about suddenness?')],
              [q('Đường ướt nên lốp trơn', 'A wet road and slippery tyres'), q('Loa có liên quan gì tới bám đường không?', 'Does a speaker have to do with grip?')],
              [q('Vòng giọt nước siết dần', 'The teardrop loop tightening bit by bit'), q('Cái làm đau là sự thay đổi quá nhanh.', 'What hurts is too quick a change.'), true]
            ],
            q('Đường cao tốc cũng làm thế: giữa đoạn thẳng và khúc cua có một đoạn cong dần, nên tài xế xoay tay lái từ từ được.', 'Motorways do it too: between the straight and the bend the curve grows bit by bit, so drivers can turn the wheel gradually.'),
            { svg: figA2, alt: q('Hình nêm lớn dần.', 'A wedge that grows.') }),
          {
            id: 'p10lp-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Đu xích đu, xuống chỗ thấp nhất là lúc con nhẹ nhất, vì bay nhanh nhất.” Con giải thích sao?', 'Your little brother says: “On a swing I am lightest at the lowest point, because I fly fastest there.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Xích đu ở trên cao và ở dưới thấp.', 'A swing high up and low down.') },
            points: [
              q('Ở dưới thấp, đường đi đang cong lên.', 'At the lowest point the path bends upward.'),
              q('Ghế vừa đỡ vừa kéo cong nên đẩy mạnh hơn.', 'The seat holds and bends, so it pushes harder.'),
              q('Lên tới chỗ cao mới thấy nhẹ.', 'It is up high that you feel light.')
            ],
            model: q('Xuống chỗ thấp nhất em chạy nhanh nhất thật, nhưng đường đi ở đó đang cong lên. Ghế phải vừa đỡ em vừa kéo em lên theo vòng cong, nên nó đẩy mạnh nhất: em thấy nặng. Lên tới chỗ cao, gần như dừng lại, em mới thấy nhẹ.', 'You are fastest at the lowest point, true, but there the path bends upward. The seat must hold you and also pull you round the curve, so it pushes hardest: you feel heavy. Up high, when you nearly stop, you feel light.'),
            explain: q('Dây xích đu mòn cũng hay đứt đúng ở chỗ thấp nhất. Nhờ người lớn xem dây và móc trước khi đu, và đừng đi sát trước xích đu.', 'Worn swing ropes also tend to snap at the lowest point. Ask an adult to check ropes and hooks first, and never walk close in front of a swing.')
          }
        ],
        mission: q('Buộc một cục tẩy vào đầu sợi dây thun dài, cầm đầu kia cho nó đung đưa nhẹ như con lắc, cách xa mặt. Dây dài nhất lúc nào: khi tẩy ở dưới thấp hay ở hai đầu? Dây dài hơn nghĩa là lực lớn hơn.', 'Tie an eraser to a long rubber band and let it swing gently like a pendulum, away from your face. When is the band longest: at the lowest point or at the two ends? A longer band means a bigger force.')
      },
      review: {
        cards: [
          { id: 'p10lp-r1', front: q('Vì sao vòng tàu lượn hình giọt nước?', 'Why are coaster loops teardrop-shaped?'), back: q('Để lực lên người lớn dần, không đột ngột.', 'So the force on riders grows bit by bit, not suddenly.') },
          { id: 'p10lp-r2', front: q('Ở chỗ trũng, ghế đẩy ta bao nhiêu?', 'How hard does the seat push in a dip?'), back: q('N = m·g + m·v² : r, mạnh hơn lúc ngồi yên.', 'N = m·g + m·v² : r, harder than when sitting still.') },
          { id: 'p10lp-r3', front: q('Lộn ngược ở đỉnh vòng cần chạy ít nhất bao nhiêu?', 'How fast at least at the top of a loop?'), back: q('v² = g·r. Chậm hơn thì rời khỏi ghế.', 'v² = g·r. Slower, and you leave the seat.') },
          { id: 'p10lp-r4', front: q('Vì sao xe đạp phải nghiêng khi rẽ?', 'Why must a bike lean in a turn?'), back: q('Để trọng lực kéo người theo bánh xe vào trong.', 'So gravity brings the rider inward along with the wheels.') },
          { id: 'p10lp-r5', front: q('Vì sao phải phanh trước khi vào cua?', 'Why brake before the bend?'), back: q('Phanh giữa cua lấy mất phần bám dành cho việc rẽ.', 'Braking in the bend takes grip away from turning.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
