/* Lesson: c12-sweetener — Chất tạo ngọt: thụ thể, aspartame, sucralose, polyol (Hoá học 12, carbohydrate, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-sweetener/label-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', AQ = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function can(x, y, c) { return rect(x, y, 34, 50, c, 5) + path('M' + (x + 5) + ',' + (y + 9) + ' H' + (x + 29) + ' M' + (x + 5) + ',' + (y + 41) + ' H' + (x + 29), '#fff', 3); }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 17) + ' L' + (x + 15) + ',' + (y - 8) + ' V' + (y + 9) + ' L' + x + ',' + (y + 18) + ' L' + (x - 15) + ',' + (y + 9) + ' V' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /* receptor: a cup on the tongue */
  function cup(x) { return '<path d="M' + x + ',62 H' + (x + 12) + ' V76 H' + (x + 40) + ' V62 H' + (x + 52) + ' V92 H' + x + ' Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function tooth(x) { return '<path d="M' + x + ',44 Q' + (x + 22) + ',34 ' + (x + 44) + ',44 Q' + (x + 46) + ',66 ' + (x + 36) + ',90 L' + (x + 27) + ',70 H' + (x + 17) + ' L' + (x + 8) + ',90 Q' + (x - 2) + ',66 ' + x + ',44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(can(68, 40, GY) + sep(124) + big(262, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKey = centred(cup(62) + rect(77, 58, 22, 16, '#fff', 2) + arr(122, 140, 74) + ball(158, 74, 10, YE), 85);
  var figOther = centred(cup(62) + '<path d="M78,74 V56 L88,40 L98,56 V74 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + arr(122, 140, 74) + ball(158, 74, 10, YE), 85);
  var figDose = centred(rect(60, 44, 52, 46, '#fff', 3) + path('M122,58 H136 M122,70 H136', INK, 4) + ball(152, 64, 4, OR), 92);

  /* learning part 2 */
  var figSucr = centred(hexa(76, 64, '#fff') + path('M92,60 H102', INK, 3) + hexa(118, 64, '#fff') + ball(76, 40, 7, GN) + ball(118, 88, 7, GN) + ball(140, 48, 7, GN), 96);
  var figAsp = centred(ball(70, 64, 13, BL) + path('M84,64 H92', INK, 4) + ball(106, 64, 13, OR) + path('M120,64 H126', INK, 4) + ball(135, 64, 8, GN), 100);
  var figPol = centred(path('M62,64 H142', INK, 4) + path('M70,64 V48 M88,64 V80 M106,64 V48 M124,64 V80', INK, 3) + ball(70, 44, 6, RD) + ball(88, 84, 6, RD) + ball(106, 44, 6, RD) + ball(124, 84, 6, RD), 98);

  /* learning part 3 */
  var figLabel = centred(rect(60, 38, 58, 52, '#fff', 3) + path('M70,50 H108 M70,64 H108', GY, 4) + path('M70,78 H108', RD, 5), 111);
  var figWho = centred('<path d="M64,38 H104 L98,92 H70 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + path('M118,64 L128,76 L146,50', GN, 6), 94);

  /* questions */
  var figC1 = card('<path d="M66,52 L64,34 L80,42 H100 L116,34 L114,52 Q118,90 90,90 Q62,90 66,52 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + ball(80, 60, 3, INK) + ball(100, 60, 3, INK) + path('M84,74 Q90,80 96,74', INK, 3) + ball(140, 66, 9, RD) + path('M128,58 L122,54 M128,74 L122,78 M152,58 L158,54 M152,74 L158,78', RD, 3) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M60,62 Q62,40 92,40 Q122,40 124,62 Z" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + rect(66, 62, 52, 28, '#fef3c7', 3) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(ball(92, 64, 27, '#d6a56b') + ball(82, 56, 3, INK) + ball(102, 60, 3, INK) + ball(90, 76, 3, INK) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(tooth(64) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP3 = card(rect(58, 34, 100, 60, AQ, 4) + '<rect x="66" y="40" width="22" height="30" rx="4" fill="' + GY + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="122" y="60" width="22" height="30" rx="4" fill="' + RD + '" stroke="' + INK + '" stroke-width="2.5"/>' + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figP4 = card(can(62, 40, GY) + can(106, 40, GY) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 48, 44, 42, '#fff', 3) + arr(114, 130, 68) + ball(146, 68, 5, OR) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M66,48 L60,72 L72,66 Z M118,48 L124,72 L112,66 Z" fill="#92400e" stroke="' + INK + '" stroke-width="3"/><path d="M68,50 Q92,36 116,50 V70 Q92,98 68,70 Z" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 60, 3, INK) + ball(102, 60, 3, INK) + ball(92, 76, 4, INK) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figA2 = card(ball(74, 52, 12, YE) + path('M86,58 L122,82 M108,72 L102,82 M118,79 L112,89', INK, 5) + rect(134, 36, 24, 24, OR, 2) + path('M146,62 V90 M146,74 H156 M146,86 H156', INK, 5) + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 46, 58, 40, '#fff', 6) + path('M68,66 H110', GY, 3) + path('M62,92 L118,38', RD, 5) + can(134, 40, GY) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figSummary = centred(cup(62) + '<path d="M78,74 V56 L88,40 L98,56 V74 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + arr(122, 140, 74) + ball(158, 74, 10, YE), 85);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-sweetener',
    version: 1,
    minutes: 45,
    summary: q('Vị ngọt xuất hiện khi một phân tử khớp vào thụ thể trên lưỡi. Chất ngọt mạnh khớp rất tốt nên chỉ cần chút xíu, gần như không có calo.', 'We taste sweet when a molecule fits a receptor on the tongue. Strong sweeteners fit so well that a trace will do, with almost no calories.'),
    terms: [q('chất tạo ngọt', 'sweetener'), q('thụ thể vị ngọt', 'sweet receptor'), q('aspartame', 'aspartame'), q('polyol (đường rượu)', 'polyol (sugar alcohol)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-27', title: q('Chất tạo ngọt aspartame có gây ung thư như tin đồn?', 'Does aspartame cause cancer, as rumoured? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7vQrqKJSKKs' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Chất ngọt nhân tạo khác đường ở đâu? (tiếng Anh)', 'How artificial sweeteners affect your body'), url: 'https://www.youtube.com/watch?v=dS5TmfOwBnw' }
    ],
    steps: {
      hook: {
        scenario: q('Nhãn lon nước ghi rõ: đường 0 g. Con uống một ngụm, vẫn ngọt như thường.', 'The can says it plainly: sugar 0 g. You take a sip, and it is as sweet as ever.'),
        prompt: q('Vị ngọt ấy từ đâu ra?', 'Where does the sweetness come from?'),
        figure: { svg: figHook, alt: q('Lon nước ngọt màu xám.', 'A grey drinks can.') },
        options: [
          { text: q('Nhà máy ghi sai nhãn', 'The factory got the label wrong') },
          { text: q('Ga làm nước ngọt lên', 'The fizz makes it sweet') },
          { text: q('Một chất khác khớp được với lưỡi', 'Another substance that fits the tongue') }
        ],
        answer: 2,
        reveal: q('Trong lon là aspartame hoặc sucralose. Chúng không phải đường, nhưng hình dạng của chúng lọt vừa chỗ nhận vị ngọt trên lưỡi. Lưỡi báo “ngọt”, não tin liền. Vì khớp quá tốt, chỉ một nhúm nhỏ xíu đã đủ cho cả lon.', 'Inside is aspartame or sucralose. They are not sugar, but their shape slips into the place on the tongue that detects sweetness. The tongue reports “sweet” and the brain believes it. They fit so well that a tiny pinch does for a whole can.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-sweetener/label-lab',
        tasks: [
          { id: 'c12sw-t1', auto: true, text: q('Mở Đọc nhãn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the label. Get 4 cases right on the first guess.') },
          { id: 'c12sw-t2', auto: true, text: q('Mở Thay một muỗng đường. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Swap one spoon of sugar. Get 4 cases right on the first guess.') },
          { id: 'c12sw-t3', auto: false, text: q('Tìm trong bếp ba món ghi “không đường” hoặc “ít đường”. Đọc xem thứ gì làm nó ngọt, và 100 g có bao nhiêu năng lượng. Kể rồi đánh dấu.', 'Find three things in the kitchen marked “sugar-free” or “low sugar”. Read what sweetens them and the energy per 100 g. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ngọt là chuyện của lưỡi', 'Sweet is up to the tongue'), items: [
              { svg: figKey, alt: q('Phân tử đường nằm trong thụ thể.', 'A sugar molecule in its receptor.'), text: q('Trên lưỡi có **thụ thể vị ngọt**. **Sucrose** nằm vừa vào đó thì tế bào báo về não: **ngọt**.', 'The tongue has **sweet receptors**. When **sucrose** settles into one, the cell tells the brain: **sweet**.') },
              { svg: figOther, alt: q('Phân tử hình khác cũng nằm vừa.', 'A different shape that fits too.'), text: q('Chất **hình dạng khác** vẫn có thể **khớp** vào đó, có khi còn **bám chặt hơn** cả đường.', 'Substances of **another shape** can **fit** there too, sometimes **holding tighter** than sugar does.') },
              { svg: figDose, alt: q('Khối đường to bằng một hạt nhỏ.', 'A block of sugar equals one speck.'), text: q('**Aspartame** ngọt gấp chừng **200** lần đường, **sucralose** chừng **600** lần. Cùng độ ngọt, chúng cần ít hơn hẳn.', '**Aspartame** is about **200** times as sweet as sugar, **sucralose** about **600** times. They match it with far less.') }
          ] },
          { type: 'check', question: mc('c12sw-c1', 'predict',
            q('Mèo ngửi kẹo rồi bỏ đi. Đọc gene thì thấy chỗ làm ra thụ thể vị ngọt của mèo đã hỏng. Mèo liếm nước đường sẽ thấy gì?', 'Cats sniff sweets and walk off. Their genes show that the part for making the sweet receptor is broken. What does sugar water taste like to a cat?'),
            [
              [q('Đắng nghét', 'Very bitter'), q('Thụ thể vị đắng có liên quan tới đường không?', 'Do bitter receptors care about sugar?')],
              [q('Không thấy ngọt, vì đường không còn chỗ nào để khớp vào', 'Not sweet, because sugar has nowhere left to fit'), q('Đường vẫn vậy, chỉ có chiếc lưỡi là khác.', 'The sugar is the same; the tongue is different.'), true],
              [q('Ngọt hơn người', 'Sweeter than to us'), q('Mất thụ thể thì tín hiệu nhiều lên hay ít đi?', 'With no receptor, is there more signal or less?')],
              [q('Vẫn ngọt y như mình, vì vị ngọt nằm sẵn trong hạt đường, ai liếm vào thì cũng nếm ra cùng một vị', 'Just as sweet as to us, since sweetness sits inside the sugar and everyone who licks it tastes the same'), q('Vậy thụ thể trên lưỡi để làm gì?', 'Then what is the receptor for?')]
            ],
            q('Tổ tiên loài mèo ăn toàn thịt nên mất chỗ ấy cũng không sao. Đừng cho mèo ăn kẹo hay chocolate: chocolate độc với nó.', 'Cats descend from pure meat eaters, so losing it did no harm. Do not give a cat sweets or chocolate: chocolate is poisonous to it.'),
            { svg: figC1, alt: q('Con mèo và cái kẹo.', 'A cat and a sweet.') }) },
          { type: 'chain', title: q('Mỗi chất một tính', 'Each has its own ways'), items: [
              { svg: figSucr, alt: q('Sucralose: hai vòng và ba nguyên tử Cl.', 'Sucralose: two rings and three Cl atoms.'), text: q('**Sucralose** là sucrose đổi **ba nhóm OH** thành **ba Cl**. Enzyme không cắt được, nên phần lớn **đi thẳng ra ngoài**.', '**Sucralose** is sucrose with **three OH** groups swapped for **three Cl**. Enzymes cannot cut it, so most **passes straight out**.') },
              { svg: figAsp, alt: q('Aspartame: hai amino acid và một nhóm methyl.', 'Aspartame: two amino acids and a methyl group.'), text: q('**Aspartame** gồm **hai amino acid** nối nhau, thêm một nhóm methyl. Vào ruột nó bị **cắt ra** như protein.', '**Aspartame** is **two amino acids** joined together plus a methyl group. The gut **cuts it up** like protein.') },
              { svg: figPol, alt: q('Chuỗi carbon mang nhiều nhóm OH.', 'A carbon chain with many OH groups.'), text: q('**Xylitol, sorbitol** là **polyol**: chuỗi carbon đầy nhóm OH. Ăn nhiều thì **đau bụng, tiêu chảy**.', '**Xylitol and sorbitol** are **polyols**: carbon chains full of OH. A lot of them brings **belly ache and diarrhoea**.') }
          ] },
          { type: 'check', question: mc('c12sw-c2', 'explain',
            q('Bột bánh trộn aspartame nếm thấy ngọt. Nướng xong, bánh lạt hẳn. Chuyện gì đã xảy ra?', 'Cake batter with aspartame tastes sweet. After baking the cake is bland. What happened?'),
            [
              [q('Vị ngọt bay theo khói', 'The sweetness left with the smoke'), q('Vị là một chất riêng hay là cảm giác của lưỡi?', 'Is sweetness a substance or a feeling?')],
              [q('Bột bánh hút hết', 'The flour soaked it up'), q('Bánh nướng bằng đường thì bột có hút hết ngọt không?', 'Does flour soak up the sweetness of real sugar?')],
              [q('Nóng lâu làm phân tử vỡ, mảnh vỡ không còn khớp với lưỡi', 'Long heat breaks the molecule, and the pieces no longer fit the tongue'), q('Muốn nướng thì chọn chất bền nhiệt hơn.', 'For baking, pick one that stands heat better.'), true],
              [q('Vì lúc bánh nở ra thì những hạt ngọt bị đẩy hết xuống dưới đáy khuôn và dính luôn vào giấy lót', 'Because as the cake rises all the sweet grains are pushed down to the bottom and stick to the paper lining'), q('Vậy liếm giấy lót có ngọt không?', 'Then would the paper taste sweet?')]
            ],
            q('Vì lẽ đó nước ngọt không đường để lâu ngoài nắng cũng bớt ngọt dần. Hạn dùng của nó thường ngắn hơn loại có đường.', 'That is also why diet drinks left in the sun slowly lose sweetness. They often have a shorter use-by date than sugary ones.'),
            { svg: figC2, alt: q('Cái bánh nướng.', 'A baked cake.') }) },
          { type: 'chain', title: q('Dùng sao cho đúng', 'Using them wisely'), items: [
              { svg: figLabel, alt: q('Nhãn có dòng cảnh báo.', 'A label with a warning line.'), text: q('Người bệnh **PKU** không xử lí được **phenylalanine**, nên phải tránh aspartame. Vì vậy nhãn phải **ghi rõ**.', 'People with **PKU** cannot process **phenylalanine**, so they must avoid aspartame. That is why labels **say so**.') },
              { svg: figWho, alt: q('Ly nước lọc.', 'A glass of water.'), text: q('Năm **2023**, Tổ chức Y tế Thế giới khuyên **đừng dựa vào** chất ngọt để **giữ cân**. **Nước lọc** vẫn tốt nhất.', 'In **2023** the World Health Organization advised **against relying on** sweeteners to **control weight**. **Water** is still best.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ thụ thể như cái khuôn cứng với một chỗ khớp. Thật ra nó mềm, và mỗi chất bám vào một chỗ hơi khác nhau.', 'We draw the receptor as a stiff mould with one slot. It is really flexible, and each substance holds a slightly different spot.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ gì làm nó ngọt, cần bao nhiêu, và ai phải tránh?', 'Ask: what makes it sweet, how much is needed, and who must avoid it?') },
        keyPoints: [
          { svg: figOther, alt: q('Hình khác vẫn khớp.', 'Another shape that fits.'), text: q('Ngọt là do khớp với thụ thể, không chỉ có đường.', 'Sweet means fitting the receptor; sugar is one of many.') },
          { svg: figDose, alt: q('Một hạt thay cả khối.', 'One speck for a block.'), text: q('Chất ngọt mạnh chỉ cần lượng rất nhỏ.', 'Strong sweeteners need just a trace.') },
          { svg: figWho, alt: q('Nước lọc.', 'Plain water.'), text: q('Không đường không có nghĩa là ăn thoải mái.', 'Sugar-free does not mean eat all you like.') }
        ],
        links: [
          { lesson: 'c12-sucrose', note: q('Con đã biết sucrose là hai vòng nối nhau. Sucralose giữ khung ấy, chỉ đổi ba nhóm OH.', 'You know sucrose is two joined rings. Sucralose keeps that frame and changes just three OH groups.') },
          { lesson: 'c12-peptide', note: q('Con đã biết liên kết peptide nối các amino acid. Aspartame là một mẩu peptide rất ngắn.', 'You know peptide bonds link amino acids. Aspartame is one very short piece of peptide.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sw-p1', 'find-error',
            q('Bạn nói: “Bánh quy này không đường, nên ăn cả hộp cũng như uống nước lã.” Nhầm ở đâu?', 'A friend says, “These biscuits are sugar-free, so a whole box is like drinking water.” Where is the slip?'),
            [
              [q('Bánh ghi không đường thì thật ra lúc nào cũng có nhiều đường hơn bánh thường, vì hãng nào cũng nói dối', 'Biscuits marked sugar-free always hold more sugar than ordinary ones, since every company tells lies'), q('Nhãn ghi sai có bị phạt không?', 'Are false labels punished?')],
              [q('Không nhầm', 'There is no slip'), q('Bánh làm từ bột gì?', 'What are biscuits made of?')],
              [q('Nước lã cũng có calo', 'Water has calories too'), q('Uống nước lã có mập không?', 'Does plain water make you fat?')],
              [q('Bánh vẫn đầy tinh bột và bơ, nhiều năng lượng gần như loại thường', 'They are still full of starch and butter, with nearly as much energy as usual'), q('Không đường không có nghĩa là không năng lượng.', 'Sugar-free does not mean energy-free.'), true]
            ],
            q('Trên nhãn nên nhìn dòng năng lượng tính theo 100 gam, chứ đừng chỉ nhìn chữ to ở mặt trước.', 'On a label, look at the energy per 100 grams, not just the big words on the front.'),
            { svg: figP1, alt: q('Cái bánh quy.', 'A biscuit.') }),
          mc('c12sw-p2', 'what-if',
            q('Sau bữa ăn, con nhai kẹo cao su xylitol thay cho kẹo đường. Vi khuẩn gây sâu răng gặp chuyện gì?', 'After a meal you chew xylitol gum in place of sugary sweets. What happens to the bacteria behind tooth decay?'),
            [
              [q('Mập lên vì có thêm đường', 'They thrive on extra sugar'), q('Xylitol có phải đường thật không?', 'Is xylitol a real sugar?')],
              [q('Không có gì khác', 'Nothing changes'), q('Chúng có lên men được thứ này không?', 'Can they ferment this?')],
              [q('Không lên men được, nên không nhả acid ăn mòn men răng', 'They cannot ferment it, so they release no acid to attack the enamel'), q('Nhai còn làm nước bọt ra nhiều, rửa bớt acid cũ.', 'Chewing also brings saliva, which rinses old acid away.'), true],
              [q('Chết sạch ngay lập tức, nên từ đó về sau khỏi cần đánh răng hay đi khám nha sĩ thêm lần nào nữa', 'They all die at once, so from then on there is no need to brush or ever see a dentist again'), q('Nha sĩ có nói con bỏ bàn chải không?', 'Has a dentist ever told you to drop the brush?')]
            ],
            q('Kẹo chỉ là đồ phụ. Đánh răng hai lần mỗi ngày bằng kem có fluoride mới là việc chính.', 'Gum is just a helper. Brushing twice a day with fluoride toothpaste is the real job.'),
            { svg: figP2, alt: q('Cái răng.', 'A tooth.') }),
          mc('c12sw-p3', 'explain',
            q('Thả hai lon cùng cỡ vào xô nước: lon nước ngọt thường chìm, lon không đường lại nổi. Vì sao?', 'Drop two cans of equal size into a bucket: the ordinary one sinks, the sugar-free one floats. Why?'),
            [
              [q('Lon không đường ít ga hơn', 'The diet can has less gas'), q('Hai loại có sủi bọt khác nhau không?', 'Do the two fizz differently?')],
              [q('Lon thường tan cả mấy chục gam đường, nên nặng hơn mà to như nhau', 'The ordinary one holds tens of grams of dissolved sugar, so it is heavier at the same size'), q('Chất ngọt mạnh thì chưa tới một gam.', 'The strong sweetener weighs less than a gram.'), true],
              [q('Vỏ lon thường dày hơn', 'The ordinary can is thicker'), q('Cùng một nhà máy, vỏ lon có khác nhau không?', 'Would one factory use two kinds of can?')],
              [q('Vì chất ngọt nhân tạo đẩy nước ra xa, tạo một lớp khí mỏng quanh lon giống như cái phao cứu sinh', 'Because artificial sweetener pushes water away and makes a thin layer of air around the can like a lifebelt'), q('Chất ngọt nằm trong lon hay ngoài lon?', 'Is the sweetener inside the can or outside?')]
            ],
            q('Mẹo này giúp thấy tận mắt một lon có bao nhiêu đường. Thử được ngay với cái xô ở nhà.', 'The trick lets you see how much sugar one can holds. Try it at home with a bucket.'),
            { svg: figP3, alt: q('Một lon nổi, một lon chìm.', 'One can afloat, one sunk.') }),
          {
            id: 'c12sw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mức tối đa cho aspartame là 40 mg mỗi ngày cho mỗi kg cơ thể. Một bạn nặng 45 kg, mỗi lon có 200 mg. Mấy lon mỗi ngày thì chạm mức ấy?', 'The daily limit for aspartame is 40 mg per kg of body weight. Someone weighs 45 kg and each can holds 200 mg. How many cans a day reach the limit?'),
            figure: { svg: figP4, alt: q('Mấy lon nước.', 'Some cans.') },
            answer: 9, tolerance: 0, unit: q('lon', 'cans'),
            commonErrors: [
              { value: 1800, feedback: q('Đó là số mg tối đa.', 'That is the limit in mg.') },
              { value: 225, feedback: q('Con nhân cân nặng với 200. Mức tối đa tính theo 40.', 'You multiplied the weight by 200. The limit uses 40.') }
            ],
            wrongFeedback: q('Tính mức tối đa của bạn ấy bằng mg trước.', 'First find this person’s limit in mg.'),
            hint: q('40 × 45, rồi chia cho 200.', '40 × 45, then divide by 200.'),
            explain: q('Đó là mức không nên vượt, chứ không phải mục tiêu. Nhiều món khác cũng có aspartame, và ngần ấy lon thì hại răng vì acid.', 'That is a line not to cross, not a target. Other foods hold aspartame too, and so many cans would harm teeth with acid.')
          },
          {
            id: 'c12sw-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ngụm nước tới cảm giác ngọt: xếp thứ tự.', 'From a sip to tasting sweet: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Phân tử tan trong nước bọt', 'The molecule dissolves in saliva') },
              { text: q('Nó lọt vào thụ thể trên lưỡi', 'It settles into a receptor on the tongue') },
              { text: q('Tế bào vị giác gửi tín hiệu theo dây thần kinh', 'The taste cell sends a signal along a nerve') },
              { text: q('Não nhận ra: ngọt!', 'The brain decides: sweet!') }
            ],
            wrongFeedback: q('Phải chạm thụ thể rồi mới có tín hiệu.', 'First the receptor is touched, then comes the signal.'),
            hint: q('Tan, khớp, báo, nhận ra.', 'Dissolve, fit, signal, notice.'),
            explain: q('Kẹo khô đặt lên lưỡi khô thì chưa thấy ngọt. Có nước bọt mới bắt đầu.', 'A dry sweet on a dry tongue tastes of nothing yet. It starts with saliva.')
          },
          mc('c12sw-p6', 'compute',
            q('Một chất ngọt gấp 600 lần đường. Muốn thay 30 g đường thì cần bao nhiêu mg chất ấy?', 'A sweetener is 600 times as sweet as sugar. How many mg of it replace 30 g of sugar?'),
            [
              [q('50 mg', '50 mg'), q('30 g là 30 000 mg, chia cho 600.', '30 g is 30 000 mg; divide by 600.'), true],
              [q('20 mg', '20 mg'), q('Con chia 600 cho 30. Chia ngược rồi.', 'You did 600 ÷ 30. That is upside down.')],
              [q('570 mg', '570 mg'), q('Con lấy 600 trừ 30. Hai số ấy khác loại.', 'You did 600 minus 30. Those are different kinds of number.')],
              [q('18 000 mg', '18 000 mg'), q('Con nhân. Ngọt hơn thì cần ít hơn chứ.', 'You multiplied. Sweeter means you need less.')]
            ],
            q('Bằng vài hạt muối. Vì ít quá khó cân, nhà máy phải trộn sẵn nó với bột độn rồi mới đong.', 'That is a few grains of salt. It is too little to weigh easily, so factories first mix it into a filler.'),
            { svg: figP6, alt: q('Nắm đường và một hạt nhỏ.', 'A heap of sugar and one speck.') })
        ]
      },
      apply: {
        intro: q('Con chó và hũ kẹo, hai chiếc chìa khoá, và một người bạn bỏ cơm.', 'A dog and a tub of gum, two keys, and a friend skipping lunch.'),
        questions: [
          mc('c12sw-a1', 'real-world',
            q('Con chó nhà con vừa nhai hết nửa hũ kẹo cao su không đường có xylitol. Nó vẫn đang chạy chơi. Con làm gì?', 'Your dog has just chewed half a tub of sugar-free gum with xylitol. It is still running about. What do you do?'),
            [
              [q('Báo người lớn gọi thú y ngay, cầm theo hũ kẹo', 'Have an adult call the vet at once and take the tub along'), q('Ở chó, xylitol làm đường huyết tụt rất nhanh, có thể chết.', 'In dogs xylitol makes blood sugar crash fast and can kill.'), true],
              [q('Để yên, vì kẹo không đường thì tốt cho răng người, dĩ nhiên cũng tốt cho hàm răng của con chó', 'Leave it, since sugar-free gum is good for human teeth and so must be good for a dog’s teeth too'), q('Chocolate người ăn được, chó ăn thì sao?', 'People can eat chocolate. Can dogs?')],
              [q('Chờ tới tối xem sao', 'Wait and see tonight'), q('Chất này vào máu chó nhanh hay chậm?', 'Does it reach a dog’s blood fast or slowly?')],
              [q('Tự móc họng cho nó ói', 'Make it vomit yourself'), q('Nó sặc hay cắn thì sao?', 'What if it chokes or bites?')]
            ],
            q('Còn vui không có nghĩa là không sao. Kẹo, kem đánh răng, bánh có xylitol thì cất chỗ chó không với tới.', 'Looking happy does not mean it is fine. Keep gum, toothpaste and baking with xylitol out of a dog’s reach.'),
            { svg: figA1, alt: q('Con chó.', 'A dog.') }),
          mc('c12sw-a2', 'connect',
            q('Hai chìa khoá: một cái cán tròn, một cái cán vuông, màu cũng khác. Cả hai đều mở được cùng một cửa. Giống điều gì trong bài?', 'Two keys: one with a round head, one with a square head, in different colours. Both open the same door. What in the lesson is this like?'),
            [
              [q('Bánh lạt sau khi nướng', 'A cake bland after baking'), q('Ở đây có cái chìa nào bị gãy không?', 'Is either key broken here?')],
              [q('Lon đường chìm xuống xô', 'A sugary can sinking'), q('Chuyện này có dính gì tới nặng nhẹ không?', 'Is weight involved here?')],
              [q('Răng không bị acid ăn', 'Teeth spared from acid'), q('Cửa ấy là răng, hay là thứ khác trên lưỡi?', 'Is that door a tooth, or something on the tongue?')],
              [q('Sucralose không giống aspartame, mà lưỡi vẫn báo cùng một vị', 'Sucralose looks nothing like aspartame, yet the tongue reports the same taste'), q('Cánh cửa là thụ thể vị ngọt.', 'The door is the sweet receptor.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cửa chỉ có mở hoặc đóng. Thụ thể thì có chất bám lâu, có chất bám yếu, nên vị ngọt cũng khác nhau.', 'The picture breaks at one point: a door is open or shut. On a receptor some cling long, some weakly, so the sweetness differs.'),
            { svg: figA2, alt: q('Hai chiếc chìa khoá.', 'Two keys.') }),
          {
            id: 'c12sw-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con bỏ cơm trưa cả tuần, chỉ uống nước ngọt không đường, nói: “Vậy mới ốm được.” Con nói gì với bạn?', 'Your friend has skipped lunch all week and drinks just diet soda, saying, “It is how I will get thin.” What do you say?'),
            figure: { svg: figA3, alt: q('Phần cơm bị gạch và lon nước.', 'A crossed-out lunch and a can.') },
            points: [
              q('Không chê thân hình bạn, nói là con lo cho bạn.', 'Do not judge their body; say you are worried about them.'),
              q('Nói rõ: người đang lớn mà bỏ bữa thì mệt, học không vô, thiếu chất.', 'Be clear: skipping meals while growing brings tiredness, poor focus and missing nutrients.'),
              q('Rủ ăn cùng, uống nước lọc, và rủ bạn kể với người lớn.', 'Offer to eat together, drink water, and suggest telling an adult.')
            ],
            model: q('Mình thấy bạn bỏ cơm cả tuần nên mình lo lắm. Lon đó không có gì nuôi người hết, bụng đói thì đầu cũng mệt. Trưa nay ăn với mình nha, uống nước lọc thôi. Nếu bạn buồn chuyện ốm mập, mình đi với bạn gặp cô y tế, cô nghe rồi chỉ cách an toàn.', 'You have missed lunch all week and I am worried. There is nothing in that can to feed you, and an empty stomach tires your head too. Eat with me today, with plain water. If you feel bad about your size, I will come with you to the school nurse, who will listen and show a safe way.'),
            explain: q('Nếu bạn vẫn bỏ bữa, hoặc ăn xong đi móc ói, con kể người lớn liền, dù bạn dặn giữ kín. Đó là giúp, không phải phản bạn.', 'If your friend goes on skipping meals, or makes themselves sick after eating, tell an adult at once even if asked to keep it secret. That is helping, not betraying.')
          }
        ],
        mission: q('Mua một lon nước ngọt thường và một lon không đường cùng hãng, chưa mở. Thả cả hai vào xô nước đầy. Lon nào nổi? Đoán trước rồi hãy thả. Cân hai lon xem chênh mấy gam, so với số gam đường trên nhãn.', 'Take one ordinary and one sugar-free can of the same brand, unopened. Lower both into a full bucket. Which floats? Guess first. Weigh them: does the gap match the grams of sugar on the label?')
      },
      review: {
        cards: [
          { id: 'c12sw-r1', front: q('Khi nào lưỡi báo ngọt?', 'When does the tongue report sweet?'), back: q('Khi có phân tử khớp vào thụ thể vị ngọt.', 'When a molecule fits the sweet receptor.') },
          { id: 'c12sw-r2', front: q('Vì sao nước ngọt không đường gần như không có calo?', 'Why has diet soda almost no calories?'), back: q('Chất ngọt mạnh nên cần rất ít.', 'The sweetener is so strong that a trace will do.') },
          { id: 'c12sw-r3', front: q('Sucralose khác sucrose ở đâu?', 'How does sucralose differ from sucrose?'), back: q('Ba nhóm OH đổi thành ba Cl.', 'Three OH groups become three Cl.') },
          { id: 'c12sw-r4', front: q('Ai phải tránh aspartame?', 'Who must avoid aspartame?'), back: q('Người bệnh PKU.', 'People with PKU.') },
          { id: 'c12sw-r5', front: q('Chó ăn nhầm kẹo có xylitol thì sao?', 'A dog has eaten xylitol gum: what now?'), back: q('Gọi thú y ngay.', 'Call the vet at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
