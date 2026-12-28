/* Lesson: c10-catalyst — Chất xúc tác và bộ xúc tác khí thải (Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-catalyst/fizz-lab'].model, D = M.draw;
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
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function comb(x) { var s = ball(x, 64, 32, '#e7e5e4'), i, k; for (i = -1; i < 2; i++) for (k = -1; k < 2; k++) s += '<rect x="' + (x + i * 15 - 5) + '" y="' + (64 + k * 15 - 5) + '" width="10" height="10" fill="#57534e"/>'; return s; }
  function car(x) { return '<path d="M' + (x - 38) + ',80 V64 L' + (x - 24) + ',62 L' + (x - 12) + ',46 H' + (x + 14) + ' L' + (x + 26) + ',62 L' + (x + 38) + ',66 V80 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 20, 82, 9, '#1e293b') + ball(x + 20, 82, 9, '#1e293b'); }
  function cloud(x, c) { return '<ellipse cx="' + x + '" cy="64" rx="22" ry="14" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function slab(x, w, c) { return rect(x, 78, w, 16, c || '#94a3b8', 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(car(94) + sep(148) + comb(192) + sep(238) + big(318, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figHill = centred(path('M54,86 H72 Q98,-8 124,92 H150', GY, 5) + path('M72,86 Q98,38 124,92', GN, 5), 98);
  var figSurface = centred(slab(54, 110) + ball(74, 66, 10, '#7dd3fc') + ball(100, 66, 10, '#fda4af') + ball(142, 50, 10, '#7dd3fc') + ball(156, 42, 10, '#fda4af'), 90);
  var figHoles = centred(rect(56, 46, 36, 36, '#94a3b8', 3) + sep(110) + comb(156), 78);

  /* learning part 2 */
  var figThree = centred(cloud(78, '#78716c') + arr(104, 124, 64, INK) + comb(162) + arr(200, 220, 64, INK) + cloud(248, '#e0f2fe'), 37);
  var figPoison = centred(slab(54, 110) + ball(68, 66, 10, '#475569') + ball(90, 66, 10, '#475569') + ball(112, 66, 10, '#475569') + ball(134, 66, 10, '#475569') + ball(153, 66, 10, '#475569'), 91);
  var figSelect = centred(ball(66, 64, 12, '#fde047') + path('M82,58 L112,40 M82,70 L112,88', INK, 4) + ball(130, 38, 11, '#4ade80') + ball(130, 90, 11, '#c084fc'), 103);

  /* learning part 3 */
  var figFactory = centred('<path d="M54,96 V58 L76,70 V58 L98,70 V34 H112 V96 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + rect(148, 50, 34, 46, '#fef3c7', 6), 82);
  var figClean = centred(rect(58, 34, 52, 62, '#e0f2fe', 2) + path('M84,34 V96 M58,65 H110', INK, 3) + sep(128) + ball(160, 64, 15, '#fde047') + path('M160,40 V33 M160,88 V95 M136,64 H129 M184,64 H191', OR, 4), 75);

  /* questions */
  var figC1 = card(rect(56, 52, 26, 14, '#94a3b8', 2) + arr(88, 112, 59, BL) + rect(118, 42, 26, 34, '#cbd5e1', 4) + sep(162) + big(282, 84, '?', RED, 54), 126);
  var figC2 = card(car(94) + sep(148) + ball(186, 64, 24, '#7dd3fc') + sep(224) + big(312, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M66,34 L74,96 H112 L120,34" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(138) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(comb(90) + sep(138) + rect(158, 54, 22, 22, '#94a3b8', 3) + sep(200) + big(300, 84, '?', RED, 54), 126);
  var figP3 = card(car(94) + sep(148) + '<path d="M176,38 Q158,66 170,82 Q184,94 192,76 Q198,60 186,54 Q186,44 176,38 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + sep(210) + big(306, 84, '?', RED, 54), 126);
  var figP4 = card(ball(88, 64, 30, '#fde047') + ball(88, 64, 20, '#fef08a') + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(car(94) + sep(148) + path('M166,86 H226 M172,78 V94 M196,78 V94 M220,78 V94', INK, 4) + sep(244) + big(320, 84, '?', RED, 54), 126);
  var figA1 = card(path('M52,96 V52 L98,30 L144,52 V96 Z', INK, 4) + rect(74, 64, 48, 20, '#60a5fa', 6) + ball(84, 86, 6, '#1e293b') + ball(112, 86, 6, '#1e293b') + sep(162) + big(282, 84, '?', RED, 54), 126);
  var figA2 = card(ball(66, 44, 9, '#fed7aa') + rect(55, 56, 22, 38, '#93c5fd', 6) + ball(100, 44, 9, '#fed7aa') + rect(89, 56, 22, 38, '#c4b5fd', 6) + ball(134, 44, 9, '#fed7aa') + rect(123, 56, 22, 38, '#fda4af', 6) + sep(162) + big(282, 84, '?', RED, 54), 126);
  var figA3 = card(path('M56,64 H84 M132,64 H150', '#64748b', 10) + '<ellipse cx="108" cy="64" rx="26" ry="18" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figSummary = centred(comb(90) + sep(136) + path('M152,86 H164 Q184,8 204,92 H218', GY, 5) + path('M164,86 Q184,44 204,92', GN, 5), 62);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-catalyst',
    version: 1,
    minutes: 45,
    summary: q('Chất xúc tác mở lối thấp hơn, xong việc vẫn còn nguyên. Việc xảy ra trên mặt, nên mặt càng rộng càng tốt.', 'A catalyst opens a lower path and is not used up. The work happens on its surface, so more surface is better.'),
    terms: [q('chất xúc tác', 'catalyst'), q('hấp phụ', 'adsorption'), q('nhiễm độc xúc tác', 'catalyst poisoning'), q('bộ xúc tác khí thải', 'catalytic converter')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-27', title: q('Oxy già sủi bọt khi gặp MnO₂', 'Peroxide fizzing with MnO₂ (Vietnamese)'), url: 'https://www.youtube.com/watch?v=584r3CtX80s' },
      { kind: 'video', lang: 'en', source: 'BM Catalysts', verified: '2026-12-27', title: q('Bộ xúc tác khí thải chạy thế nào? (tiếng Anh)', 'How does an exhaust catalytic converter work?'), url: 'https://www.youtube.com/watch?v=PG7NI-bAt-8' }
    ],
    steps: {
      hook: {
        scenario: q('Ban đêm, kẻ trộm chui xuống gầm ô tô, cưa lấy một khúc ống xả cũ. Trong khúc ống chỉ có cục gốm đầy lỗ nhỏ.', 'At night a thief crawls under a car and saws off a piece of old exhaust pipe. Inside it is just a lump of ceramic full of tiny holes.'),
        prompt: q('Vì sao cục gốm ấy đáng tiền?', 'Why is that ceramic worth money?'),
        figure: { svg: figHook, alt: q('Ô tô và cục gốm nhiều lỗ.', 'A car and a lump of ceramic with holes.') },
        options: [
          { text: q('Gốm ấy là đồ cổ quý hiếm', 'The ceramic is a rare antique') },
          { text: q('Trong lỗ còn đọng xăng', 'Petrol is left in the holes') },
          { text: q('Mặt lỗ phủ kim loại quý', 'Precious metal coats the holes') }
        ],
        answer: 2,
        reveal: q('Mặt các lỗ được phủ platinum, palladium, rhodium, có loại đắt hơn vàng. Lớp ấy mỏng tới mức mắt không thấy. Khói xe chui qua, chạm vào nó rồi đổi thành khí ít độc hơn. Chạy hàng trăm nghìn cây số, kim loại vẫn còn đó, nên cục gốm cũ vẫn bán được.', 'The holes are coated with platinum, palladium and rhodium, some dearer than gold. The coat is too thin to see. Fumes pass through, touch it and turn into less toxic gases. After hundreds of thousands of kilometres the metal is still there, so even an old lump sells.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-catalyst/fizz-lab',
        tasks: [
          { id: 'c10ct-t1', auto: true, text: q('Mở Ai là thợ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is the worker. Get 4 cases right on the first guess.') },
          { id: 'c10ct-t2', auto: true, text: q('Mở Sủi nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow fizz. Get 4 cases right on the first guess.') },
          { id: 'c10ct-t3', auto: false, text: q('Tìm trong nhà một thứ giúp việc khác chạy mà không hao đi. Nó có phải chất xúc tác không? Nói rồi đánh dấu.', 'Find something at home that helps a job along without being used up. Is it a catalyst? Say it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Làm nhanh mà còn nguyên', 'Fast and still whole'), items: [
              { svg: figHill, alt: q('Lối cao màu xám, lối thấp màu xanh.', 'A high grey path and a low green path.'), text: q('**Chất xúc tác** mở một **lối đi khác, thấp hơn**. Phản ứng nhanh lên, còn nó thì **không bị dùng hết**.', 'A **catalyst** opens **another, lower path**. The reaction speeds up, and the catalyst is **not used up**.') },
              { svg: figSurface, alt: q('Phân tử đậu trên mặt, rồi cặp mới bay lên.', 'Molecules land on a surface; a new pair flies off.'), text: q('Với xúc tác **rắn**, phân tử **đậu lên mặt**, liên kết lỏng ra, ghép lại kiểu mới rồi **bay đi**.', 'On a **solid** catalyst, molecules **land on the surface**, their bonds loosen, they pair up anew and **leave**.') },
              { svg: figHoles, alt: q('Khối đặc và khối nhiều lỗ.', 'A solid block and a block with many holes.'), text: q('Chỉ **mặt ngoài** làm việc. Vì vậy người ta làm **bột mịn**, hoặc trải thật mỏng lên gốm **nhiều lỗ**.', 'Just the **surface** works. So it is made into **fine powder** or spread thinly over ceramic **full of holes**.') }
          ] },
          { type: 'check', question: mc('c10ct-c1', 'predict',
            q('Năm 1823 có chiếc bật lửa lạ: khí hydrogen phun vào miếng platinum nguội, thế là tự bén lửa. Vì sao không cần tia lửa?', 'An odd lighter of 1823 blew hydrogen onto a cold piece of platinum, and it caught fire. Why was no spark needed?'),
            [
              [q('Platinum cháy trước rồi truyền lửa sang khí', 'The platinum burns first and passes the flame on'), q('Dùng hoài miếng platinum có hết không?', 'Does the platinum get used up?')],
              [q('Trên mặt platinum, ngọn đồi thấp tới mức hơi ấm đủ vượt', 'On platinum the hill is low enough for room warmth'), q('Phản ứng chạy, toả nhiệt, miếng kim loại nóng đỏ rồi mồi lửa.', 'It runs, gives heat, the metal glows and lights the gas.'), true],
              [q('Platinum lúc nào cũng nóng sẵn, chỉ là mắt mình không nhìn thấy', 'Platinum is always hot, though our eyes can never see that'), q('Đeo nhẫn bạch kim có bỏng tay không?', 'Does a platinum ring burn your finger?')],
              [q('Hydrogen gặp không khí ở đâu cũng tự cháy', 'Hydrogen catches fire by itself in any air'), q('Vậy cần gì tới miếng kim loại?', 'Then what is the metal for?')]
            ],
            q('Một nhà hoá học người Đức nghĩ ra nó, bán rất chạy hồi chưa có diêm. Khí hydrogen dễ nổ nên ngày nay không ai dùng nữa.', 'It was a German chemist’s invention and sold very well before matches. Hydrogen explodes easily, so nobody uses it today.'),
            { svg: figC1, alt: q('Khí phun vào miếng kim loại.', 'Gas blown at a piece of metal.') }) },
          { type: 'chain', title: q('Trong ống xả', 'Inside the exhaust'), items: [
              { svg: figThree, alt: q('Khói xám qua cục gốm thành khói nhạt.', 'Grey fumes pass the ceramic and come out pale.'), text: q('Khói xe có **CO**, **NO**, **xăng cháy dở**. Qua cục gốm, phần lớn thành **CO₂, N₂, H₂O**.', 'Fumes hold **CO**, **NO** and **half-burnt petrol**. Past the ceramic, most become **CO₂, N₂ and H₂O**.') },
              { svg: figPoison, alt: q('Mặt kim loại bị hạt xám phủ kín.', 'A metal surface covered by grey balls.'), text: q('**Chì** đậu xuống rồi ở lì, chiếm hết chỗ: xúc tác bị **nhiễm độc**. Vì vậy xăng nay **không pha chì**.', '**Lead** lands and stays, taking every place: the catalyst is **poisoned**. So petrol is now **lead-free**.') },
              { svg: figSelect, alt: q('Một chất đi theo hai lối.', 'A substance takes two paths.'), text: q('Xúc tác còn **chọn đường**: hơi cồn qua **Al₂O₃** nóng cho **ethylene**, qua **đồng** nóng cho **aldehyde**.', 'Catalysts also **choose the path**: alcohol vapour over hot **Al₂O₃** gives **ethylene**, over hot **copper** an **aldehyde**.') }
          ] },
          { type: 'check', question: mc('c10ct-c2', 'explain',
            q('Xe của cô Lan có bộ lọc khói loại xịn, còn tốt nguyên. Khói gần như không mùi. Vậy xe ấy còn góp phần làm Trái Đất nóng lên không?', 'Ms Lan’s car has a fine exhaust cleaner in perfect order. The fumes hardly smell. Does the car still warm the planet?'),
            [
              [q('Không, vì khói đã được lọc sạch hết rồi', 'No, as the fumes have all been filtered out'), q('Carbon trong xăng đi đâu mất?', 'Where did the carbon in the petrol go?')],
              [q('Không, vì khí không có mùi thì vô hại', 'No, as a gas with no smell does no harm'), q('Hơi con thở ra có mùi không? Đó là khí gì?', 'Does your breath smell? What gas is in it?')],
              [q('Còn, vì carbon trong xăng vẫn ra thành CO₂', 'Yes, as the carbon in petrol still leaves as CO₂'), q('Nó đổi khí độc thành khí ít độc, chứ không làm carbon biến mất.', 'It swaps toxic gases for milder ones; carbon does not vanish.'), true],
              [q('Còn, vì cục gốm ấy nóng quá làm ấm cả khu phố', 'Yes, as the hot ceramic warms the whole street'), q('Trái Đất nóng lên do hơi nóng của xe hay do khí giữ nhiệt?', 'Is it the heat of cars or heat-trapping gas?')]
            ],
            q('Mỗi lít xăng cháy hết cho hơn 2 kg CO₂, xe sạch hay bẩn cũng vậy. Muốn bớt thì đi ít hơn, đi chung, hoặc đổi loại xe.', 'Each litre of petrol burned gives over 2 kg of CO₂, clean car or dirty. To cut it, drive less, share rides or change the kind of car.'),
            { svg: figC2, alt: q('Ô tô và Trái Đất.', 'A car and the Earth.') }) },
          { type: 'chain', title: q('Thợ giấu mặt quanh con', 'Hidden workers around you'), items: [
              { svg: figFactory, alt: q('Nhà máy và bao phân.', 'A factory and a sack.'), text: q('**Phân đạm**, nhựa, xăng, thuốc: phần lớn hoá chất nhà máy đều **nhờ xúc tác** ở một khâu nào đó.', '**Fertiliser**, plastics, petrol, medicines: most factory chemicals **need a catalyst** at some stage.') },
              { svg: figClean, alt: q('Ô cửa kính dưới nắng.', 'A window in the sun.'), text: q('Có loại **kính tự sạch** phủ **TiO₂**: gặp nắng, nó giúp phá vết bẩn, mưa xuống là trôi.', 'Some **self-cleaning glass** has a **TiO₂** coat: in sunlight it helps break down dirt, and rain washes it off.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây xúc tác bền mãi. Ngoài đời nó cũng mòn, dính bẩn, vón lại vì nóng, nên lâu lâu phải thay.', 'Here a catalyst lasts for ever. Real ones wear, get dirty and clump with heat, so they are replaced at times.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ này còn nguyên sau phản ứng không, và mặt nó rộng cỡ nào?', 'Ask: is it still there afterwards, and how much surface has it?') },
        keyPoints: [
          { svg: figHill, alt: q('Lối thấp màu xanh.', 'The low green path.'), text: q('Xúc tác mở lối thấp hơn, không bị dùng hết.', 'A catalyst opens a lower path, unused.') },
          { svg: figHoles, alt: q('Khối nhiều lỗ.', 'A block with many holes.'), text: q('Mặt càng rộng, việc càng nhanh.', 'More surface, faster work.') },
          { svg: figPoison, alt: q('Mặt bị phủ kín.', 'A covered surface.'), text: q('Chất đậu rồi ở lì làm xúc tác nhiễm độc.', 'What lands and stays poisons the catalyst.') }
        ],
        links: [
          { lesson: 'c10-rate', note: q('Con đã biết xúc tác hạ ngọn đồi năng lượng. Bài này cho thấy việc ấy diễn ra ở đâu: ngay trên bề mặt, từng phân tử một.', 'You know a catalyst lowers the energy hill. This lesson shows where that happens: right on the surface, molecule by molecule.') }
        ]
      },
      practice: {
        questions: [
          mc('c10ct-p1', 'find-error',
            q('Một bạn viết: “Muốn được nhiều oxygen hơn từ một ly oxy già, cho thêm bột đen MnO₂.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “To get more oxygen from a cup of peroxide, add extra black MnO₂.” Where is the slip?'),
            [
              [q('Phải thêm nước thì mới có thêm oxygen', 'You need to add water to get more oxygen'), q('Pha loãng thì số phân tử H₂O₂ có tăng không?', 'Does diluting add any H₂O₂ molecules?')],
              [q('Bột đen ấy hút hết oxygen vừa mới được sinh ra', 'The black powder soaks up all of the oxygen that was just made'), q('Lọc ra cân lại thì nó có nặng thêm không?', 'Does it weigh more when filtered out?')],
              [q('Phải cho bột trắng thì mới sủi được', 'It takes a white powder to make it fizz'), q('Màu bột có quyết định gì không?', 'Does the colour of a powder decide anything?')],
              [q('Bột chỉ làm xong sớm, tổng số bọt vẫn thế', 'It just finishes sooner; the total gas is the same'), q('Oxygen nằm sẵn trong H₂O₂. Muốn thêm thì phải thêm H₂O₂.', 'The oxygen is in the H₂O₂. For more, add H₂O₂.'), true]
            ],
            q('Đi thang máy hay leo bộ thì cũng tới cùng một tầng. Thang máy chỉ đỡ mệt và đỡ lâu.', 'By lift or by stairs you reach the same floor. The lift just saves time and effort.'),
            { svg: figP1, alt: q('Ly oxy già.', 'A cup of peroxide.') }),
          mc('c10ct-p2', 'what-if',
            q('Nếu gom hết lớp kim loại quý trên cục gốm, đúc thành một viên đặc rồi đặt vào ống xả, thì sao?', 'What if you scraped the precious metal off the ceramic, cast it into a solid lump and put that in the exhaust?'),
            [
              [q('Sạch y như cũ, vì số gam kim loại không đổi', 'Just as clean, as the grams are the same'), q('Phân tử khói chạm được vào chỗ nào của viên?', 'Which part of the lump can fumes touch?')],
              [q('Sạch hơn, vì viên đặc thì chắc và khoẻ hơn', 'Cleaner, as a solid lump is stronger'), q('Việc xảy ra trong ruột viên hay ở mặt ngoài?', 'Is the work done inside or at the surface?')],
              [q('Khói bẩn hơn nhiều, vì mặt chạm còn quá ít', 'Much dirtier, as too little surface is left'), q('Kim loại nằm trong ruột viên chẳng gặp được phân tử nào.', 'Metal inside the lump never meets a molecule.'), true],
              [q('Viên ấy tan vào khói rồi bay ra hết', 'The lump dissolves in the fumes and flies away'), q('Kim loại quý có tan trong khói xe không?', 'Do precious metals dissolve in fumes?')]
            ],
            q('Vì vậy cả một chiếc xe chỉ cần vài gam kim loại quý, trải mỏng hơn sợi tóc rất nhiều lần.', 'That is why a whole car needs just a few grams of it, spread far thinner than a hair.'),
            { svg: figP2, alt: q('Cục gốm nhiều lỗ và một viên đặc.', 'A holed ceramic and a solid lump.') }),
          mc('c10ct-p3', 'explain',
            q('Thợ dặn: máy xe bị bỏ lửa, giật cục thì phải sửa liền, để lâu là hỏng luôn cục gốm trong ống xả. Vì sao?', 'A mechanic says: if the engine misfires, fix it at once, or the ceramic in the exhaust is ruined. Why?'),
            [
              [q('Vì xe giật mạnh làm cho cục gốm rơi xuống đường', 'Because the jerking shakes the ceramic loose onto the road'), q('Cục gốm nằm ngoài hay nằm kín trong ống?', 'Is the ceramic outside or sealed in the pipe?')],
              [q('Vì xăng sống tràn tới đó mới cháy, nóng chảy cả gốm', 'Because raw petrol reaches it and burns there, melting it'), q('Mặt kim loại làm xăng cháy dữ ngay trong lỗ gốm.', 'The metal makes the petrol burn fiercely in the holes.'), true],
              [q('Vì máy tắt thì cục gốm bị lạnh quá nên nứt đôi ra', 'Because the ceramic freezes and splits when the engine stops'), q('Ống xả lúc ấy đang nóng hay lạnh?', 'Is the exhaust hot or cold at that time?')],
              [q('Vì bỏ lửa sinh ra chì bám đầy lên mặt cục gốm', 'Because misfires make lead that coats the ceramic'), q('Xăng bây giờ có pha chì không?', 'Does petrol contain lead these days?')]
            ],
            q('Ống xả lúc chạy rất nóng. Đừng đỗ xe trên cỏ khô, và đừng để em nhỏ chạm vào bô xe máy vừa tắt.', 'An exhaust runs very hot. Do not park on dry grass, and keep small children off a motorbike pipe that has just stopped.'),
            { svg: figP3, alt: q('Ô tô và ngọn lửa.', 'A car and a flame.') }),
          {
            id: 'c10ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bộ xúc tác cần 150 m² mặt kim loại. Mỗi gam bột kim loại trải ra được 50 m². Giá mỗi gam là 2 triệu đồng. Tiền kim loại hết mấy triệu đồng?', 'A converter needs 150 m² of metal surface. Each gram of the powder spreads to 50 m². A gram costs 2 million dong. How many million dong of metal is that?'),
            figure: { svg: figP4, alt: q('Đồng tiền vàng.', 'A gold coin.') },
            answer: 6, tolerance: 0, unit: q('triệu đồng', 'million dong'),
            commonErrors: [
              { value: 3, feedback: q('Đó là số gam. Mỗi gam giá mấy triệu?', 'That is the number of grams. What does each cost?') },
              { value: 300, feedback: q('Con nhân mét vuông với giá tiền. Một gam trải ra mấy mét vuông?', 'You multiplied square metres by the price. How far does a gram spread?') }
            ],
            wrongFeedback: q('Trước hết, cần mấy gam kim loại?', 'First, how many grams of metal are needed?'),
            hint: q('150 : 50 = 3 gam.', '150 : 50 = 3 grams.'),
            explain: q('150 : 50 = 3 gam, 3 × 2 = 6 triệu đồng. Nếu để nguyên cục đặc, mặt ngoài của một gam chỉ cỡ móng tay, tốn kém vô cùng.', '150 : 50 = 3 grams, 3 × 2 = 6 million dong. As a solid lump, a gram has an outer surface about the size of a fingernail, and the cost would be enormous.')
          },
          {
            id: 'c10ct-p5', type: 'order', kind: 'predict',
            prompt: q('Một phân tử khí gặp mặt kim loại xúc tác. Xếp cho đúng thứ tự.', 'A gas molecule meets a catalyst surface. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Phân tử đậu xuống mặt kim loại', 'The molecule lands on the metal') },
              { text: q('Liên kết cũ lỏng ra rồi đứt', 'Its old bonds loosen and break') },
              { text: q('Các mảnh nối nhau thành chất mới', 'The pieces join into something new') },
              { text: q('Chất mới bay đi, để lại chỗ trống', 'The new molecule leaves, freeing the place') }
            ],
            wrongFeedback: q('Muốn nối thành chất mới thì liên kết cũ phải thế nào trước đã?', 'Before new bonds form, what must happen to the old ones?'),
            hint: q('Đậu, đứt, nối, bay đi.', 'Land, break, join, leave.'),
            explain: q('Bước cuối quan trọng không kém: chất nào đậu rồi không chịu đi thì thành thứ phá xúc tác.', 'The last step matters as much: whatever lands and will not leave becomes a catalyst killer.')
          },
          mc('c10ct-p6', 'compute',
            q('Chưa lọc, xe thải 8 g khí CO mỗi km. Bộ xúc tác xử lí được 95% số đó. Chạy 25 km thì còn bao nhiêu gam CO bay ra?', 'Unfiltered, a car emits 8 g of CO per km. The converter treats 95% of it. Over 25 km, how many grams of CO still get out?'),
            [
              [q('10 g', '10 g'), q('8 × 25 = 200 g, còn lại 5% là 10 g.', '8 × 25 = 200 g, and the 5% left is 10 g.'), true],
              [q('200 g', '200 g'), q('Đó là lúc chưa lọc. Bao nhiêu phần trăm lọt qua?', 'That is before treatment. What percentage slips through?')],
              [q('190 g', '190 g'), q('Đó là phần đã xử lí. Đề hỏi phần bay ra.', 'That is the part treated. The question asks what gets out.')],
              [q('40 g', '40 g'), q('Con nhân 8 với 5. Quãng đường đâu rồi?', 'You multiplied 8 by 5. Where did the distance go?')]
            ],
            q('Năm phần trăm nghe nhỏ, nhưng trong chỗ kín thì vẫn đủ hại người.', 'Five percent sounds small, but in a closed space it is still enough to hurt people.'),
            { svg: figP6, alt: q('Ô tô và quãng đường.', 'A car and a distance.') })
        ]
      },
      apply: {
        intro: q('Gara đóng kín, bà mai, và chiếc xe muốn bốc hơn.', 'A shut garage, a matchmaker, and a car that wants to go faster.'),
        questions: [
          mc('c10ct-a1', 'real-world',
            q('Trời lạnh, chú nổ máy ô tô trong gara đóng kín cho ấm máy: “Xe đời mới có bộ lọc, không sao.” Con làm gì?', 'It is cold, and your uncle runs the car in a shut garage to warm it up: “New cars have filters, it is fine.” What do you do?'),
            [
              [q('Bảo chú tắt máy, mở toang cửa, rồi mọi người ra ngoài', 'Tell him to switch off, open the door wide, and all go outside'), q('Trong gara kín, CO dồn lại rất nhanh mà không ai ngửi thấy.', 'In a shut garage CO builds up fast and nobody smells it.'), true],
              [q('Vào ngồi trong xe đóng kính lại để khỏi hít khói', 'Sit in the car with the windows up to avoid the fumes'), q('Xe hút không khí từ đâu vào?', 'Where does the car draw its air from?')],
              [q('Mở hé cửa sổ nhỏ một chút là đủ thoáng', 'Open a small window a crack, that is airy enough'), q('Con có thấy được CO còn nhiều hay ít không?', 'Can you see how much CO is left?')],
              [q('Kệ, đợi ngửi thấy mùi khét thì hãy chạy ra', 'Leave it and run out when it smells burnt'), q('CO có mùi không?', 'Does CO have a smell?')]
            ],
            q('Nhức đầu, chóng mặt, buồn nôn khi ở gần máy nổ: ra chỗ thoáng ngay và gọi 115. Người đã ngất thì đừng lao vào chỗ kín một mình; mở cửa từ ngoài và gọi 114.', 'Headache, dizziness or nausea near an engine: get to fresh air and call 115. If someone has collapsed, do not rush into a closed space alone; open it from outside and call 114.'),
            { svg: figA1, alt: q('Ô tô trong gara kín.', 'A car in a shut garage.') }),
          mc('c10ct-a2', 'connect',
            q('Bà mai giới thiệu hai người, họ cưới nhau rồi dọn đi. Bà vẫn ngồi đó, mai lại giới thiệu đôi khác. Bà giống thứ gì?', 'A matchmaker introduces two people; they marry and move out. She stays, and tomorrow introduces another pair. What is she like?'),
            [
              [q('Lớp chì phủ kín mặt kim loại', 'The lead that coats the metal'), q('Chì có nhường chỗ cho ai không?', 'Does lead give up its place?')],
              [q('Khí CO₂ bay ra khỏi ống xả', 'The CO₂ leaving the exhaust'), q('CO₂ ở lại hay đi luôn?', 'Does the CO₂ stay or go?')],
              [q('Xăng cháy trong máy xe', 'The petrol burning in the engine'), q('Xăng còn lại sau khi cháy không?', 'Is there petrol left after it burns?')],
              [q('Mặt kim loại trên cục gốm', 'The metal surface on the ceramic'), q('Ghép xong thì trống chỗ, đón cặp tiếp theo.', 'Once a pair is joined, the place is free for the next.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bà mai chọn người theo ý mình, còn mặt kim loại chỉ hợp với vài loại phân tử nhất định.', 'The picture breaks at one point: a matchmaker picks by taste, while a metal surface simply suits certain molecules.'),
            { svg: figA2, alt: q('Ba người đứng cạnh nhau.', 'Three people side by side.') }),
          {
            id: 'c10ct-a3', type: 'open', kind: 'explain',
            prompt: q('Anh định tháo bộ xúc tác khỏi ô tô: “Cho xe bốc hơn, khói ra ngoài đường chứ có vào nhà đâu.” Con nói gì với anh?', 'Your brother wants to take the converter off his car: “It will go faster, and the fumes stay out in the street.” What do you say?'),
            figure: { svg: figA3, alt: q('Bộ xúc tác trên ống xả.', 'A converter on an exhaust pipe.') },
            points: [
              q('Khói độc phun thẳng ra phố.', 'Toxic fumes go straight into the street.'),
              q('Người đi đường và nhà mình đều hít.', 'Passers-by and our family breathe it.'),
              q('Xe khó qua đăng kiểm.', 'The car may fail its inspection.')
            ],
            model: q('Anh ơi, tháo ra thì CO, NO và xăng cháy dở phun thẳng ra phố. Người đi xe máy phía sau hít trước, rồi tới nhà mình. Xe khoẻ thêm chẳng bao nhiêu mà lại khó qua đăng kiểm. Nếu xe ì thì anh nhờ thợ xem nó có bị nghẹt không.', 'If you take it off, CO, NO and half-burnt petrol go straight into the street. Riders behind breathe it first, then our own family. The car gains very little and may fail its inspection. If it feels sluggish, ask a mechanic whether the converter is clogged.'),
            explain: q('Bộ xúc tác bị nghẹt thường là do máy hỏng chỗ khác. Thay nó mà không sửa máy thì cái mới lại hỏng.', 'A clogged converter usually means a fault elsewhere in the engine. Replace it without fixing that, and the new one fails too.')
          }
        ],
        mission: q('Cùng người lớn: rót chút oxy già sát trùng vào hai ly. Thả vào một ly lát khoai tây sống, ly kia thả lát khoai đã luộc chín. Ly nào sủi? Khoai sống có một chất xúc tác, nấu chín thì hỏng. Đừng để oxy già dính mắt.', 'With an adult: pour a little first-aid peroxide into two cups. Put a slice of raw potato in the first and boiled potato in the other. Which fizzes? Raw potato holds a catalyst that cooking ruins. Keep peroxide out of eyes.')
      },
      review: {
        cards: [
          { id: 'c10ct-r1', front: q('Chất xúc tác làm gì?', 'What does a catalyst do?'), back: q('Mở lối đi thấp hơn, xong việc vẫn còn.', 'Opens a lower path and is still there after.') },
          { id: 'c10ct-r2', front: q('Vì sao cục gốm có nhiều lỗ?', 'Why has the ceramic so many holes?'), back: q('Để mặt chạm thật rộng mà tốn ít kim loại.', 'For a huge surface with little metal.') },
          { id: 'c10ct-r3', front: q('Bộ xúc tác đổi khói thành gì?', 'What does the converter turn fumes into?'), back: q('Phần lớn thành CO₂, N₂, H₂O.', 'Mostly CO₂, N₂ and H₂O.') },
          { id: 'c10ct-r4', front: q('Nhiễm độc xúc tác là gì?', 'What is catalyst poisoning?'), back: q('Chất lạ bám chặt, chiếm hết chỗ trên mặt.', 'A foreign substance sticks and fills the surface.') },
          { id: 'c10ct-r5', front: q('Thêm xúc tác có thêm sản phẩm không?', 'Does more catalyst give more product?'), back: q('Không, chỉ xong sớm hơn.', 'No, it just finishes sooner.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
