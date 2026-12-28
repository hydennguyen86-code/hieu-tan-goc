/* Lesson: p12-heatpump — Máy lạnh và bơm nhiệt (Vật lí 12, chuyển thể, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-heatpump/carry-heat'].model, D = M.draw;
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
  function fridge(x, open) { return rect(x, 34, 34, 60, '#e2e8f0', 4) + path('M' + x + ',54 H' + (x + 34), INK, 3) + (open ? '<path d="M' + (x + 36) + ',36 L' + (x + 54) + ',42 V92 L' + (x + 36) + ',92 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' : path('M' + (x + 28) + ',42 V48 M' + (x + 28) + ',62 V72', INK, 3)); }
  function coil(x, c) { return path('M' + x + ',42 H' + (x + 34) + ' V54 H' + x + ' V66 H' + (x + 34) + ' V78 H' + x + ' V90 H' + (x + 34), c, 5); }
  function arrow(x, c) { return path('M' + x + ',64 H' + (x + 20) + ' M' + (x + 13) + ',56 L' + (x + 21) + ',64 L' + (x + 13) + ',72', c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(fridge(58, true) + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCarry = centred(rect(56, 42, 34, 46, '#dbeafe', 4) + arrow(98, RD) + rect(126, 42, 22, 46, '#fee2e2', 4), 98);
  var figEvap = centred(coil(62, BL) + path('M104,48 L114,48 M104,64 L114,64 M104,80 L114,80', RD, 4), 112);
  var figCond = centred(coil(58, RD) + path('M102,48 H118 M102,64 H118 M102,80 H118', RD, 4), 112);

  /* learning part 2 */
  var figPump = centred(ball(84, 64, 22, '#e2e8f0') + path('M74,64 H92 M85,56 L94,64 L85,72', INK, 4), 116);
  var figValve = centred('<path d="M56,48 H78 L90,61 L102,48 H124 V80 H102 L90,67 L78,80 H56 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>', 110);
  var figRatio = centred(rect(58, 72, 18, 20, '#facc15', 2) + rect(88, 32, 18, 60, '#f87171', 2), 118);

  /* learning part 3 */
  var figWinter = centred('<path d="M56,62 L86,36 L116,62 V93 H56 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + path('M144,76 H124 M131,69 L123,76 L131,83', RD, 5), 100);
  var figCare = centred(rect(58, 46, 56, 26, '#fff', 4) + path('M64,64 H108', INK, 3) + path('M70,80 V90 M86,80 V90 M102,80 V90', '#38bdf8', 4), 114);

  /* questions */
  var figC1 = card(rect(58, 40, 58, 52, '#e2e8f0', 4) + ball(87, 66, 17, '#fff') + path('M87,52 V80 M73,66 H101', INK, 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card(rect(58, 42, 56, 24, '#fff', 4) + path('M64,59 H108', INK, 3) + '<path d="M86,72 Q94,84 86,90 Q78,84 86,72 Z" fill="#38bdf8"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 36, 52, 56, '#fff', 6) + big(82, 73, '16', INK, 22) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M56,62 L86,36 L116,62 V93 H56 Z" fill="#dbeafe" stroke="' + INK + '" stroke-width="3"/>' + path('M128,46 V54 M128,64 V72 M124,59 H118 M132,59 H138', '#38bdf8', 3) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP3 = card(ball(80, 72, 19, '#fecaca') + rect(74, 34, 12, 16, '#e2e8f0', 2) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figP4 = card(rect(60, 42, 52, 44, '#fff', 4) + path('M68,72 L78,58 L88,68 L104,50', '#eab308', 4) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M62,46 H108 L103,92 H67 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/><path d="M65,64 H105 L102,89 H69 Z" fill="#38bdf8"/>' + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card(rect(56, 34, 14, 60, '#d6b27c', 1) + rect(78, 44, 42, 46, '#e2e8f0', 4) + ball(99, 67, 13, '#fff') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M58,70 Q86,34 114,70 L102,90 H70 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + path('M124,88 V52 M117,60 L124,50 L131,60', INK, 4) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(ball(76, 48, 10, '#fed7aa') + rect(65, 62, 22, 32, '#fde68a', 7) + rect(98, 42, 16, 42, '#fff', 3) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(56, 42, 34, 46, '#dbeafe', 4) + arrow(98, RD) + rect(126, 42, 22, 46, '#fee2e2', 4), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-heatpump',
    version: 1,
    minutes: 45,
    summary: q('Máy lạnh không tạo ra cái lạnh. Nó dùng điện để chở nhiệt từ trong ra ngoài, nhờ một chất bay hơi rồi ngưng tụ xoay vòng.', 'An air conditioner makes no cold. It uses electricity to carry heat from inside to outside, by a fluid that evaporates and condenses in a loop.'),
    terms: [q('bơm nhiệt', 'heat pump'), q('chất làm lạnh', 'refrigerant'), q('máy nén', 'compressor'), q('nhiệt hoá hơi', 'heat of vaporisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KIẾN THỨC THÚ VỊ Official', verified: '2026-12-27', title: q('Máy lạnh tạo ra khí lạnh thế nào?', 'How does an air conditioner make cold air? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5Cw6NLqhz0I' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Máy lạnh thật ra hoạt động ra sao? (tiếng Anh)', 'How does an air conditioner actually work?'), url: 'https://www.youtube.com/watch?v=6sSDXurPX-s' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè nóng quá, nhà không có máy lạnh. Em con đóng kín cửa bếp, mở toang tủ lạnh ra rồi ngồi trước nó suốt buổi chiều.', 'It is a sweltering noon with no air conditioner. Your little brother shuts the kitchen, throws the fridge open and sits before it all afternoon.'),
        prompt: q('Tới chiều, cả căn bếp ra sao?', 'By evening, how is the kitchen as a whole?'),
        figure: { svg: figHook, alt: q('Tủ lạnh mở cửa.', 'An open fridge.') },
        options: [
          { text: q('Mát hơn, vì khí lạnh toả ra', 'Cooler, as cold air pours out') },
          { text: q('Y như cũ, vì lạnh với nóng bù nhau vừa khít', 'The same, as hot and cold cancel out exactly') },
          { text: q('Nóng hơn lúc đầu', 'Hotter than at first') }
        ],
        answer: 2,
        reveal: q('Tủ lạnh lấy nhiệt ở trong ngăn, nhả ra ở phía sau hoặc hai bên hông. Mở cửa thì nó lấy nhiệt của bếp rồi trả ngay lại cho bếp. Thêm vào đó, điện mà máy dùng cũng thành nhiệt. Ngồi sát thì mát một lúc, mà cả bếp nóng dần lên.', 'A fridge takes heat from inside and lets it out at its back or sides. With the door open it takes heat from the kitchen and gives it straight back. On top of that, the electricity it uses becomes heat too. Sitting close feels cool for a while, but the whole kitchen slowly warms.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-heatpump/carry-heat',
        tasks: [
          { id: 'p12bn-t1', auto: true, text: q('Mở Chỗ này hút hay nhả nhiệt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Heat in or heat out. Get 4 cases right on the first guess.') },
          { id: 'p12bn-t2', auto: true, text: q('Mở Phòng sẽ ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the room. Get 4 cases right on the first guess.') },
          { id: 'p12bn-t3', auto: false, text: q('Sờ nhẹ hai bên hông tủ lạnh nhà con, rồi sờ cửa tủ. Chỗ nào ấm hơn? Kể rồi đánh dấu.', 'Gently touch the sides of your fridge, then its door. Which is warmer? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chở nhiệt đi, không tạo ra lạnh', 'Carrying heat, not making cold'), items: [
              { svg: figCarry, alt: q('Mũi tên nhiệt từ phòng ra ngoài.', 'A heat arrow from room to outdoors.'), text: q('“Lạnh” không phải là một thứ để bơm vào. Phòng mát đi vì **nhiệt bị chở ra ngoài**.', '“Cold” is not a thing to pump in. A room cools because **heat is carried out of it**.') },
              { svg: figEvap, alt: q('Dàn ống xanh hút nhiệt.', 'A blue coil taking in heat.'), text: q('Trong phòng, **chất làm lạnh** chảy trong ống **bay hơi**. Muốn bay hơi, nó **hút nhiệt** của không khí.', 'Indoors, the **refrigerant** in the pipes **evaporates**. To do so it **takes heat** from the air.') },
              { svg: figCond, alt: q('Dàn ống đỏ toả nhiệt.', 'A red coil giving out heat.'), text: q('Ra ngoài trời, hơi ấy **ngưng tụ** thành lỏng và **nhả hết nhiệt** đã hút.', 'Outdoors the gas **condenses** back to liquid and **lets go of the heat** it took.') }
          ] },
          { type: 'check', question: mc('p12bn-c1', 'predict',
            q('Phòng kín có máy lạnh đang chạy. Con ra đứng cạnh cục nóng ngoài trời. Gió nó thổi ra thế nào?', 'An air conditioner is cooling a closed room. You stand by its outdoor unit. What is the air it blows out like?'),
            [
              [q('Lạnh như trong phòng, vì cả hai cục cùng một cái máy mà ra', 'Cold like the room, since both units belong to one machine'), q('Vậy nhiệt lấy từ phòng đã đi đâu?', 'Then where did the room’s heat go?')],
              [q('Nóng hơn không khí ngoài trời', 'Hotter than the outdoor air'), q('Nhiệt của phòng được trả ra ở đó, cộng thêm phần điện.', 'The room’s heat is let out there, plus the electricity used.'), true],
              [q('Bằng đúng không khí ngoài trời', 'Just like the outdoor air'), q('Nếu bằng thì máy có thải được nhiệt không?', 'If so, could it get rid of any heat?')],
              [q('Không có gió, vì cục đó chỉ dùng để đỡ cho máy khỏi rung', 'There is none, for that unit is just a stand to stop shaking'), q('Con đã thấy cánh quạt trong đó chưa?', 'Have you seen the fan inside it?')]
            ],
            q('Vì vậy đừng để cục nóng thổi vào cửa sổ nhà bên, và đừng chất đồ che nó. Nhiệt không thoát được thì máy chạy hoài, tốn điện.', 'So do not aim it at a neighbour’s window or pile things around it. If heat cannot escape, the machine runs on and wastes power.'),
            { svg: figC1, alt: q('Cục nóng ngoài trời.', 'An outdoor unit.') }) },
          { type: 'chain', title: q('Bắt nhiệt đi ngược', 'Making heat go the wrong way'), items: [
              { svg: figPump, alt: q('Máy nén hình tròn.', 'A round compressor.'), text: q('Nhiệt tự chảy từ **nóng sang lạnh**. Muốn ngược lại phải tốn công: **máy nén** ép hơi cho **nóng hơn ngoài trời**.', 'Heat flows by itself from **hot to cold**. The other way costs work: a **compressor** squeezes the gas until it is **hotter than outdoors**.') },
              { svg: figValve, alt: q('Ống thắt lại ở giữa.', 'A pipe pinched in the middle.'), text: q('Rồi chất lỏng phun qua **chỗ hẹp**: áp suất tụt, nó **lạnh hẳn**, sẵn sàng hút nhiệt tiếp.', 'Then the liquid sprays through a **narrow gap**: pressure drops, it turns **cold**, ready to take in heat again.') },
              { svg: figRatio, alt: q('Cột điện thấp, cột nhiệt cao gấp ba.', 'A short bar and one three times as tall.'), text: q('Dùng **một phần điện** thường chở được chừng **ba phần nhiệt**. Vì là **chở**, không phải tạo ra.', '**One part of electricity** often carries about **three parts of heat**. That is because it **moves** heat; it does not make it.') }
          ] },
          { type: 'check', question: mc('p12bn-c2', 'explain',
            q('Máy lạnh chạy một lúc thì nước nhỏ ra từ ống sau nhà. Nước ấy ở đâu ra?', 'After a while an air conditioner drips water from a pipe behind the house. Where does it come from?'),
            [
              [q('Từ bình nước giấu trong máy', 'From a tank hidden in the machine'), q('Có ai châm nước cho máy lạnh bao giờ không?', 'Has anyone ever filled it up?')],
              [q('Từ chất làm lạnh bị rò', 'From leaking refrigerant'), q('Chất ấy ra ngoài không khí thì lỏng hay thành khí ngay?', 'Out in the air, is it liquid or gas?')],
              [q('Từ hơi nước trong phòng gặp ống lạnh', 'From moisture in the room meeting the cold coil'), q('Giống li nước đá đổ mồ hôi.', 'Like a glass of iced water sweating.'), true],
              [q('Từ nước mưa đọng lâu ngày ở trên mái rồi chảy ngược vào ống', 'From rain that has sat on the roof for days and runs back into the pipe'), q('Ngày nắng ống ấy có nhỏ nước không?', 'Does it drip on dry days?')]
            ],
            q('Vì vậy phòng máy lạnh khô hơn. Nước nhỏ vào trong nhà là ống thoát bị nghẹt hoặc lưới lọc quá dơ: nhờ người lớn gọi thợ.', 'That is why such rooms feel dry. If it drips indoors, the drain is blocked or the filter is filthy: ask an adult to call a technician.'),
            { svg: figC2, alt: q('Máy lạnh nhỏ nước.', 'An air conditioner dripping.') }) },
          { type: 'chain', title: q('Dùng cho khéo', 'Using it well'), items: [
              { svg: figWinter, alt: q('Mũi tên nhiệt đi vào nhà.', 'A heat arrow going into a house.'), text: q('**Tủ lạnh, máy lạnh, bơm nhiệt** cùng một nguyên lí. Chỉ khác **lấy nhiệt ở đâu**, **trả ở đâu**.', '**Fridges, air conditioners and heat pumps** share one principle. They differ in **where heat is taken** and **where it is let go**.') },
              { svg: figCare, alt: q('Máy lạnh trong nhà.', 'An indoor unit.'), text: q('**Đóng kín cửa**, **rửa lưới lọc**, để cục nóng **chỗ thoáng**: nhiệt đi dễ, điện tốn ít.', '**Keep doors shut**, **wash the filter**, give the hot unit **open air**: heat leaves easily and power is saved.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Tỉ lệ một với ba chỉ là cỡ chừng. Nó thay đổi theo loại máy và theo trong ngoài chênh nhau mấy độ.', 'One to three is just a rough figure. It varies with the machine and with the gap between inside and outside.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nhiệt được lấy ở đâu, trả ra ở đâu, và điện biến thành gì?', 'Ask: where is heat taken, where is it let go, and what becomes of the electricity?') },
        keyPoints: [
          { svg: figCarry, alt: q('Nhiệt đi ra ngoài.', 'Heat going out.'), text: q('Máy lạnh chở nhiệt ra ngoài, không tạo ra lạnh.', 'It carries heat outside; it makes no cold.') },
          { svg: figEvap, alt: q('Dàn ống hút nhiệt.', 'A coil taking in heat.'), text: q('Bay hơi thì hút nhiệt, ngưng tụ thì nhả nhiệt.', 'Evaporating takes heat in; condensing lets it go.') },
          { svg: figPump, alt: q('Máy nén.', 'A compressor.'), text: q('Phải tốn điện thì nhiệt mới đi ngược.', 'Heat goes the wrong way just when work is paid.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã biết chất lỏng hoá hơi cần rất nhiều nhiệt, ngưng tụ thì trả lại. Bài này dùng đúng điều đó để dời nhiệt đi chỗ khác.', 'You know a liquid needs a lot of heat to vaporise and gives it back on condensing. This lesson uses just that to move heat elsewhere.') }
        ]
      },
      practice: {
        questions: [
          mc('p12bn-p1', 'find-error',
            q('Phòng đang nóng, bạn con chỉnh máy 16 độ, nói: “Để vậy phòng mau mát hơn 26 độ.” Máy loại thường. Nhầm ở đâu?', 'The room is hot. Your friend sets 16 degrees: “It cools faster than at 26.” It is an ordinary machine. Where is the slip?'),
            [
              [q('Phải chỉnh 30 độ mới mau mát, vì số càng lớn thì máy chạy càng mạnh', 'It should be 30 degrees, since a larger number means the machine works harder'), q('Phòng 32 độ mà chỉnh 30 thì máy nghỉ sớm hay muộn?', 'In a 32 degree room, would it stop early or late?')],
              [q('Không nhầm, số nhỏ thì gió thổi ra lạnh hơn hẳn', 'There is no slip, for a lower number gives far colder air'), q('Máy loại thường có mấy sức: chạy và nghỉ?', 'An ordinary machine has two states: on and off?')],
              [q('Phải tắt quạt của máy thì mới mau mát', 'The fan should be off for quicker cooling'), q('Không có gió thì khí lạnh đi khắp phòng bằng gì?', 'With no fan, how does cold air spread?')],
              [q('Máy vẫn chạy hết sức như nhau, chỉ khác lúc nào nghỉ', 'It works just as hard either way; only the stopping point differs'), q('Con số là đích đến, không phải tay ga.', 'The number is a target, not a throttle.'), true]
            ],
            q('Chỉnh thấp quá thì máy không bao giờ nghỉ, tốn điện và dễ lạnh người. Máy có biến tần thì đổi được sức chạy, nhưng đích xa vẫn tốn hơn.', 'Set too low, it never rests, wastes power and chills people. Inverter machines can vary their power, but a far target still costs more.'),
            { svg: figP1, alt: q('Cái điều khiển ghi 16.', 'A remote showing 16.') }),
          mc('p12bn-p2', 'what-if',
            q('Nếu mùa đông ta cho máy lạnh chạy ngược: hút nhiệt ngoài trời, nhả vào nhà, thì sao?', 'What if in winter we ran the machine backwards: taking heat from outdoors and letting it out inside?'),
            [
              [q('Không được, vì ngoài trời lạnh thì hết nhiệt', 'Impossible: cold air has no heat left'), q('Không khí 5 độ có còn chuyển động nhiệt không?', 'Do molecules still move at 5 degrees?')],
              [q('Máy sẽ làm nhà lạnh thêm', 'It would chill the house even more'), q('Nhiệt lấy ở đâu, trả ở đâu?', 'Heat is taken where, and released where?')],
              [q('Nhà ấm lên, tốn ít điện hơn lò sưởi', 'The house warms for less power than a heater'), q('Lò sưởi đổi điện ra nhiệt, máy này chở thêm nhiệt có sẵn.', 'A heater turns power into heat; this carries extra heat in.'), true],
              [q('Máy nổ ngay, vì chất trong ống chỉ chạy được đúng một chiều thôi', 'It would blow up at once, as the fluid in the pipes can only go one way'), q('Người ta có thể lắp van đổi chiều không?', 'Could a valve reverse the flow?')]
            ],
            q('Người ta gọi là bơm nhiệt. Máy lạnh “hai chiều” ở miền Bắc chính là nó. Máy nước nóng kiểu này cũng tốn ít điện hơn nhiều.', 'It is called a heat pump. The “two-way” units sold in northern Vietnam are just that. Water heaters of this kind also use far less power.'),
            { svg: figP2, alt: q('Ngôi nhà mùa đông.', 'A house in winter.') }),
          mc('p12bn-p3', 'explain',
            q('Bơm xe đạp một lúc, sờ đầu ống bơm thấy nóng. Trong máy lạnh, máy nén cũng làm hơi nóng lên. Cần vậy để làm gì?', 'Pump a bicycle tyre and the end of the pump gets hot. In an air conditioner the compressor heats the gas too. What for?'),
            [
              [q('Để diệt hết vi khuẩn sống trong ống đồng, giữ cho không khí trong phòng sạch', 'To kill all the germs living in the copper pipes so that the room’s air stays clean'), q('Chất trong ống có tiếp xúc không khí phòng không?', 'Does that fluid touch the room’s air?')],
              [q('Để hơi nóng hơn ngoài trời thì nhiệt mới tự chảy ra', 'To make it hotter than outdoors, so heat flows out by itself'), q('Nhiệt chỉ tự đi từ chỗ nóng sang chỗ lạnh.', 'Heat flows by itself just from hot to cold.'), true],
              [q('Để máy kêu to cho dễ biết', 'To make a noise people notice'), q('Máy càng êm có làm lạnh kém không?', 'Do quiet machines cool badly?')],
              [q('Để sưởi cho phòng', 'To heat the room'), q('Phòng đang cần nóng hay mát?', 'Does the room need heat?')]
            ],
            q('Ngoài trời 38 độ thì hơi phải nóng hơn 38 mới nhả được nhiệt. Trời càng nóng, máy càng phải nén mạnh, càng tốn điện.', 'At 38 degrees outside the gas must be hotter than 38 to lose heat. The hotter the day, the harder it must squeeze and the more power it takes.'),
            { svg: figP3, alt: q('Ống bơm nóng.', 'A hot pump.') }),
          {
            id: 'p12bn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi giờ, một máy lạnh dùng 0,9 kWh điện và lấy 2,7 kWh nhiệt khỏi phòng. Mỗi giờ cục nóng thải ra ngoài trời bao nhiêu kWh nhiệt?', 'Each hour an air conditioner uses 0.9 kWh of electricity and takes 2.7 kWh of heat from the room. How many kWh of heat does its hot unit give out each hour?'),
            figure: { svg: figP4, alt: q('Đồ thị điện.', 'A power graph.') },
            answer: 3.6, tolerance: 0, unit: q('kWh', 'kWh'),
            commonErrors: [
              { value: 1.8, feedback: q('Con trừ. Phần điện máy dùng có biến mất không?', 'You subtracted. Does the electricity used just vanish?') },
              { value: 2.7, feedback: q('Đó mới là nhiệt của phòng. Điện máy ăn vào thành gì?', 'That is just the room’s heat. What becomes of the electricity?') }
            ],
            wrongFeedback: q('Năng lượng không mất đi. Vào bao nhiêu thì ra bấy nhiêu.', 'Energy is never lost. What goes in must come out.'),
            hint: q('Vào: 2,7 từ phòng và 0,9 từ điện.', 'In: 2.7 from the room and 0.9 from the mains.'),
            explain: q('2,7 + 0,9 = 3,6 kWh. Vì vậy cả phố bật máy lạnh thì ngoài đường nóng thêm.', '2.7 + 0.9 = 3.6 kWh. So when a street runs its machines, the air outside gets hotter.')
          },
          {
            id: 'p12bn-p5', type: 'order', kind: 'predict',
            prompt: q('Chất làm lạnh vừa rời dàn ống trong phòng, đã thành hơi. Tiếp theo nó đi đâu? Xếp thứ tự.', 'The refrigerant has just left the indoor coil as gas. What happens next? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Máy nén ép hơi, hơi nóng lên', 'The compressor squeezes the gas and it heats up') },
              { text: q('Ngoài trời, hơi nhả nhiệt rồi hoá lỏng', 'Outdoors the gas gives out heat and turns liquid') },
              { text: q('Chất lỏng phun qua chỗ hẹp, lạnh hẳn đi', 'The liquid sprays through a narrow gap and turns cold') },
              { text: q('Trong phòng, nó hút nhiệt rồi lại bay hơi', 'Indoors it takes in heat and evaporates again') }
            ],
            wrongFeedback: q('Hơi phải nóng hơn ngoài trời thì mới nhả nhiệt được.', 'The gas must be hotter than outdoors to lose heat.'),
            hint: q('Nén, nhả, phun, hút.', 'Squeeze, release, spray, absorb.'),
            explain: q('Cứ vậy chạy vòng, chất trong ống không mất đi. Nếu phải châm gas hoài là ống bị rò.', 'Round and round it goes, and none is used up. If gas must be added again and again, a pipe leaks.')
          },
          mc('p12bn-p6', 'compute',
            q('Một bình nước cần 12 kWh nhiệt để nóng lên. Bơm nhiệt cứ dùng 1 phần điện thì đưa được 4 phần nhiệt vào nước. Nó cần bao nhiêu điện?', 'A tank of water needs 12 kWh of heat. For every 1 part of electricity a heat pump puts 4 parts of heat into the water. How much electricity does it need?'),
            [
              [q('3 kWh', '3 kWh'), q('12 : 4 = 3.', '12 ÷ 4 = 3.'), true],
              [q('48 kWh', '48 kWh'), q('Con nhân. Máy này cần nhiều điện hơn hay ít hơn số nhiệt?', 'You multiplied. Does it need more or less than the heat?')],
              [q('12 kWh', '12 kWh'), q('Đó là khi đun bằng dây nóng, một đổi một.', 'That is for a heating wire, one for one.')],
              [q('8 kWh', '8 kWh'), q('Con trừ. “Mỗi 1 phần được 4 phần” thì dùng phép gì?', 'You subtracted. What does “4 for every 1” call for?')]
            ],
            q('Phần còn lại, 9 kWh, là nhiệt lấy miễn phí từ không khí. Không có năng lượng nào tự sinh ra cả.', 'The other 9 kWh is heat taken free from the air. No energy came from nowhere.'),
            { svg: figP6, alt: q('Bình nước.', 'A tank of water.') })
        ]
      },
      apply: {
        intro: q('Cục nóng trong kho, chiếc ghe thấm nước, và tiền điện của mẹ.', 'A unit in the storeroom, a leaky boat, and Mum’s power bill.'),
        questions: [
          mc('p12bn-a1', 'real-world',
            q('Nhà con chật nên ba tính để cục nóng của máy lạnh vào phòng kho kín. Con nói gì?', 'Your home is small, so Dad thinks of putting the outdoor unit in a closed storeroom. What do you say?'),
            [
              [q('Phải để chỗ thoáng, kẻo nhiệt quẩn lại, máy mau hỏng', 'It needs open air, or heat builds up and it breaks sooner'), q('Kho nóng dần thì hơi hết chỗ nhả nhiệt.', 'As the store heats up, the gas has nowhere to shed heat.'), true],
              [q('Được, miễn là phòng kho sơn màu trắng để cho nó dội hết nhiệt ra', 'Fine, as long as the store is painted white so that it reflects all the heat'), q('Sơn trắng có đưa nhiệt ra khỏi phòng kín không?', 'Does paint take heat out of a closed room?')],
              [q('Được, kho sẽ mát lây', 'Fine, the store will get cool too'), q('Cục ấy thổi ra khí nóng hay khí lạnh?', 'Does it blow hot air or cold?')],
              [q('Được, để đâu cũng vậy', 'Fine, anywhere will do'), q('Nhiệt của phòng cần đi tới đâu?', 'Where must the room’s heat go?')]
            ],
            q('Chỗ tốt: ngoài trời, có mái che nắng, cách tường một khoảng, không chắn quạt. Lắp trên cao phải để thợ có dây an toàn làm.', 'A good spot is outdoors, shaded, clear of the wall, with nothing before the fan. Fitting it high up is for technicians with safety ropes.'),
            { svg: figA1, alt: q('Cục nóng sát vách.', 'An outdoor unit by a wall.') }),
          mc('p12bn-a2', 'connect',
            q('Ghe bị thấm nước. Cầm miếng xốp nhúng xuống cho hút đầy, đưa ra ngoài mạn, vắt, rồi nhúng tiếp. Giống điều gì trong bài?', 'A boat lets in water. You soak a sponge in it, hold it over the side, wring it out, then soak again. What in the lesson is this like?'),
            [
              [q('Nước đọng trên ống lạnh', 'Water gathering on the cold coil'), q('Đó là nước thật. Ở đây miếng xốp đóng vai gì?', 'That is real water. What does the sponge stand for?')],
              [q('Quạt thổi cho người mát', 'A fan cooling people'), q('Quạt có chở gì ra khỏi phòng không?', 'Does a fan carry anything out?')],
              [q('Con số trên điều khiển', 'The number on the remote'), q('Con số là đích. Ở đây có đích nào không?', 'That is a target. Is there one here?')],
              [q('Chất làm lạnh hút nhiệt chỗ này, nhả chỗ kia', 'The refrigerant soaking up heat here and dropping it there'), q('Bay hơi là lúc hút, ngưng tụ là lúc vắt.', 'Evaporating is soaking; condensing is wringing.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vắt miếng xốp thì nước tự rơi. Còn nhiệt phải bị nén cho nóng lên mới chịu ra ngoài trời.', 'The picture breaks at one point: wring a sponge and water falls. Heat must first be squeezed hotter before it will leave for the outdoors.'),
            { svg: figA2, alt: q('Miếng xốp được nhấc lên.', 'A sponge being lifted.') }),
          {
            id: 'p12bn-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ than tiền điện tháng này cao quá, mà cả nhà vẫn cần ngủ mát. Con góp ý thế nào?', 'Mum says the power bill is too high, yet the family needs to sleep cool. What do you suggest?'),
            figure: { svg: figA3, alt: q('Mẹ cầm hoá đơn.', 'Mum with a bill.') },
            points: [
              q('Hiểu mẹ lo, cả nhà cùng làm.', 'Share the worry and act together.'),
              q('Bớt nhiệt lọt vào: đóng cửa, che nắng.', 'Let less heat in: shut doors, block sun.'),
              q('Chỉnh cao vài độ kèm quạt, rửa lưới lọc.', 'Set it higher with a fan; clean the filter.')
            ],
            model: q('Mẹ ơi, để cả nhà cùng tính. Máy lạnh tốn điện vì phải chở nhiệt ra ngoài. Mình đóng kín cửa, kéo rèm lúc nắng thì có ít nhiệt để chở hơn. Tối chỉnh 27 độ rồi bật thêm quạt, vẫn mát mà đỡ tốn. Chủ nhật con phụ ba rửa lưới lọc nha.', 'Mum, let us work it out together. The machine uses power to carry heat outside. If we shut the doors and draw the curtains in the sun, there is less to carry. At night we set 27 degrees and add a fan: still cool, for less. On Sunday I will help Dad wash the filter.'),
            explain: q('Tắt điện trước khi tháo lưới lọc, và để người lớn làm phần trên cao. Trời quá nóng thì cứ bật cho em bé với ông bà, đừng nhịn.', 'Turn the power off before taking the filter out, and leave high places to adults. In great heat keep it on for babies and grandparents; do not go without.')
          }
        ],
        mission: q('Lúc máy lạnh đang chạy, đo nhiệt độ ở miệng gió trong phòng và nhiệt độ giữa phòng. Rửa lưới lọc với người lớn, rồi đo lại hôm sau cùng giờ. Khác nhau bao nhiêu? Không có máy lạnh thì đo trong tủ lạnh.', 'With an air conditioner running, measure the air at its outlet and in mid-room. Wash the filter with an adult, then measure next day at the same hour. What changed? No air conditioner? Use the fridge.')
      },
      review: {
        cards: [
          { id: 'p12bn-r1', front: q('Máy lạnh làm gì với nhiệt?', 'What does an air conditioner do with heat?'), back: q('Chở nhiệt từ trong phòng ra ngoài trời.', 'It carries heat from the room to outdoors.') },
          { id: 'p12bn-r2', front: q('Chất làm lạnh hút nhiệt lúc nào?', 'When does the refrigerant take in heat?'), back: q('Lúc nó bay hơi ở dàn trong phòng.', 'When it evaporates in the indoor coil.') },
          { id: 'p12bn-r3', front: q('Máy nén để làm gì?', 'What is the compressor for?'), back: q('Làm hơi nóng hơn ngoài trời để nhả nhiệt.', 'To make the gas hotter than outdoors so it loses heat.') },
          { id: 'p12bn-r4', front: q('Mở cửa tủ lạnh cho mát bếp?', 'Open the fridge to cool a kitchen?'), back: q('Không được, cả bếp nóng lên.', 'No, the whole kitchen gets warmer.') },
          { id: 'p12bn-r5', front: q('Bơm nhiệt khác máy lạnh ở đâu?', 'How does a heat pump differ?'), back: q('Lấy nhiệt ngoài trời, trả vào trong nhà.', 'It takes heat outdoors and lets it go indoors.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
