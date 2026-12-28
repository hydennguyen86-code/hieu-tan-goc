/* Lesson: b11-blood-pressure — Huyết áp và đột quỵ (Sinh học 11, tuần hoàn). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-blood-pressure/cuff'].model, D = M.draw;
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
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function heart(x, k) { return '<path d="M' + x + ',' + (64 + 26 * k) + ' C' + (x - 44 * k) + ',' + (64 - 2 * k) + ' ' + (x - 24 * k) + ',' + (64 - 34 * k) + ' ' + x + ',' + (64 - 12 * k) + ' C' + (x + 24 * k) + ',' + (64 - 34 * k) + ' ' + (x + 44 * k) + ',' + (64 - 2 * k) + ' ' + x + ',' + (64 + 26 * k) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function arm(x) { return rect(x, 54, 84, 22, '#fed7aa', 11) + rect(x + 22, 46, 34, 38, '#475569', 5); }
  function tube(x, w, h, c) { return rect(x, 64 - h / 2, w, h, c || '#fecaca', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(arm(56) + sep(158) + big(280, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTop = centred(heart(80, 0.8) + sep(116) + tube(132, 60, 38, '#f87171'), 74);
  var figLow = centred(heart(80, 1) + sep(120) + tube(136, 60, 20, '#fca5a5'), 75);
  var figUnit = centred(rect(66, 32, 18, 64, '#fff', 3) + rect(69, 54, 12, 39, '#94a3b8', 1, '#94a3b8') + path('M84,44 H94 M84,54 H100 M84,64 H94 M84,74 H94', INK, 2), 117);

  /* learning part 2 */
  var figHard = centred(tube(56, 70, 44, '#fecaca') + '<path d="M56,46 Q90,66 126,46 Z M56,82 Q90,62 126,82 Z" fill="#facc15"/>', 109);
  var figThick = centred(heart(84, 1.1) + path('M64,60 Q84,46 104,60', '#7f1d1d', 5), 116);
  var figQuiet = centred(person(74, '#93c5fd') + path('M94,48 L106,38 M96,60 H112', GY, 3) + path('M90,74 L124,40', RD, 4), 106);

  /* learning part 3 */
  var figClot = centred('<path d="M56,66 Q54,38 84,38 Q116,38 116,64 Q116,84 92,84 H72 Q56,84 56,66 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>' + path('M66,66 Q78,52 88,62', RD, 4) + ball(94, 62, 5, '#7f1d1d'), 114);
  var figFast = centred(ball(80, 64, 24, '#fed7aa') + ball(72, 58, 2, INK) + ball(88, 58, 2, INK) + path('M70,74 Q82,76 92,68', INK, 3) + sep(122) + ball(152, 64, 20, '#fff') + path('M152,64 V50 M152,64 L162,70', INK, 3), 86);

  /* questions */
  var figC1 = card(rect(56, 54, 60, 20, '#fed7aa', 9) + path('M86,54 L94,42 M92,54 L104,46', RD, 4) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figC2 = card(tube(56, 40, 40) + tube(106, 40, 20) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP1 = card(rect(58, 38, 48, 54, '#e2e8f0', 6) + rect(65, 45, 34, 26, '#bbf7d0', 2) + ball(82, 82, 4, '#ef4444') + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 52, 64, 24, '#94a3b8', 2) + sep(138) + big(268, 84, '?', RED, 54), 126);
  var figP3 = card(person(72) + rect(50, 58, 9, 12, '#475569', 2) + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figP4 = card(rect(58, 38, 48, 54, '#e2e8f0', 6) + rect(65, 45, 34, 26, '#bbf7d0', 2) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 72, 44, 16, '#fbbf24', 6) + path('M66,88 V98 M98,88 V98', INK, 4) + '<path d="M92,72 L104,34 H112 L104,72 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + rect(104, 32, 20, 9, '#fbbf24', 3) + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#d8b4fe') + path('M94,88 L122,78 M94,94 L124,90', '#a16207', 4) + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 36, 88, 56, '#cbd5e1', 2) + rect(62, 40, 76, 18, '#f97316', 2) + rect(68, 68, 24, 14, '#93c5fd', 4) + rect(104, 68, 24, 14, '#f87171', 4) + sep(162) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#86efac') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figSummary = centred(heart(82, 0.9) + sep(120) + arm(136), 61);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-blood-pressure',
    version: 1,
    minutes: 45,
    summary: q('Huyết áp có hai số: lúc tim bóp và lúc tim nghỉ. Cao hoài thì không đau, mà lặng lẽ làm hại mạch, tim và não.', 'Blood pressure has two numbers: heart squeezing and heart resting. Staying high does not hurt, yet harms vessels, heart and brain.'),
    terms: [q('huyết áp', 'blood pressure'), q('tâm thu', 'systolic'), q('tâm trương', 'diastolic'), q('đột quỵ', 'stroke')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-27', title: q('Cao huyết áp là gì?', 'What is high blood pressure? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=tLveYXedZb4' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Huyết áp hoạt động ra sao (tiếng Anh)', 'How blood pressure works'), url: 'https://www.youtube.com/watch?v=Ab9OZsDECZw' }
    ],
    steps: {
      hook: {
        scenario: q('Đi khám, y tá quấn băng quanh cánh tay con rồi bơm. Băng siết chặt tới tê tay, sau đó mới xì hơi từ từ.', 'At the clinic the nurse wraps a cuff round your arm and pumps. It squeezes until your hand tingles, then slowly lets go.'),
        prompt: q('Bóp chặt như vậy để làm gì?', 'What is the squeeze for?'),
        figure: { svg: figHook, alt: q('Cánh tay quấn băng.', 'An arm in a cuff.') },
        options: [
          { text: q('Để giữ tay đứng yên', 'To hold the arm still') },
          { text: q('Để dồn máu xuống bàn tay', 'To push blood into the hand') },
          { text: q('Để chặn máu lại, rồi xem lúc nào nó lọt qua', 'To stop the blood, then see when it gets through') }
        ],
        answer: 2,
        reveal: q('Băng bơm phồng ép bẹp động mạch, máu ngừng chảy. Xả hơi dần, tới lúc sức ép của băng vừa thua sức đẩy của tim thì máu phụt qua. Con số lúc ấy chính là áp lực khi tim bóp. Tay hơi tê vài giây, không hại gì.', 'The puffed-up cuff squashes the artery flat and blood stops. As the air is let out, the moment the cuff is just weaker than the heart’s push, blood squirts through. The number then is the pressure as the heart squeezes. Your hand tingles for seconds, with no harm done.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-blood-pressure/cuff',
        tasks: [
          { id: 'b11bp-t1', auto: true, text: q('Mở Đo kiểu này lệch về đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way is this reading off. Get 4 cases right on the first guess.') },
          { id: 'b11bp-t2', auto: true, text: q('Mở Áp lực trong động mạch. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pressure in the arteries. Get 4 cases right on the first guess.') },
          { id: 'b11bp-t3', auto: false, text: q('Đặt hai ngón tay lên cổ tay, phía ngón cái, tìm chỗ mạch đập. Đếm trong nửa phút lúc ngồi yên. Kể rồi đánh dấu.', 'Put two fingers on your wrist, on the thumb side, and find the pulse. Count for half a minute sitting still. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai con số nói gì?', 'What do the two numbers say?'), items: [
              { svg: figTop, alt: q('Tim nhỏ lại, ống máu phồng to.', 'The heart squeezed small, the tube bulging.'), text: q('**Tim bóp**: máu ùa vào, động mạch **phồng lên**. Đó là **số trên**, gọi là tâm thu, khoảng 120 lúc nghỉ.', '**Heart squeezes**: blood rushes in and the artery **bulges**. That is the **upper number**, systolic, about 120 at rest.') },
              { svg: figLow, alt: q('Tim to ra, ống máu hẹp lại.', 'The heart relaxed, the tube narrower.'), text: q('**Tim nghỉ**: thành mạch **co lại**, đẩy máu đi tiếp. Đó là **số dưới**, gọi là tâm trương, khoảng 80.', '**Heart rests**: the walls **spring back** and push blood on. That is the **lower number**, diastolic, about 80.') },
              { svg: figUnit, alt: q('Ống thuỷ ngân có vạch.', 'A marked tube of mercury.'), text: q('Đơn vị là **mmHg**: áp lực đủ **đội cột thuỷ ngân** cao chừng ấy mi-li-mét.', 'The unit is **mmHg**: enough pressure to **hold up a column of mercury** that many millimetres high.') }
          ] },
          { type: 'check', question: mc('b11bp-c1', 'predict',
            q('Đứt động mạch thì máu phun thành từng đợt, đứt tĩnh mạch thì chảy đều. Vì sao động mạch phun từng đợt?', 'A cut artery spurts, a cut vein just flows. Why does the artery spurt?'),
            [
              [q('Vì động mạch nằm nông hơn', 'Because arteries lie nearer the skin'), q('Mạch nào nổi xanh dưới da tay con?', 'Which vessels show under the skin of your hand?')],
              [q('Vì mỗi nhịp tim bóp, áp lực ở đó lại vọt lên rồi hạ', 'Because with each heartbeat the pressure there leaps, then falls'), q('Đi xa tới tĩnh mạch thì nhịp ấy đã phẳng ra.', 'By the time blood reaches the veins, that beat has smoothed out.'), true],
              [q('Vì máu trong động mạch đặc và nặng hơn máu trong tĩnh mạch', 'Because blood in arteries is much thicker and heavier than blood in veins'), q('Cùng một dòng máu chạy vòng, sao lại đặc loãng khác nhau?', 'It is the same blood going round. Why would it be thicker?')],
              [q('Vì tĩnh mạch không có máu chảy qua', 'Because no blood flows through veins'), q('Vậy khi đứt tĩnh mạch thì cái gì chảy ra?', 'Then what flows from a cut vein?')]
            ],
            q('Máu phun từng đợt là cấp cứu: ép thật chặt ngay lên vết thương bằng khăn sạch, không nhấc ra xem, và gọi 115.', 'Spurting blood is an emergency: press hard right on the wound with a clean cloth, do not lift it to look, and call 115.'),
            { svg: figC1, alt: q('Vết thương ở cánh tay.', 'A wound on an arm.') }) },
          { type: 'chain', title: q('Khi số cao mãi không xuống', 'When it stays high'), items: [
              { svg: figHard, alt: q('Ống máu có mảng vàng ở hai bên.', 'A vessel with yellow patches on both sides.'), text: q('Bị ép mạnh lâu ngày, thành mạch **chai cứng**. Mỡ bám vào chỗ xước, lòng mạch **hẹp dần**.', 'Pressed hard for years, the walls **stiffen**. Fat settles where they are scratched, and the way **narrows**.') },
              { svg: figThick, alt: q('Quả tim to có vệt sẫm.', 'A large heart with a dark band.'), text: q('**Tim** phải gắng sức nên thành tim **dày lên** rồi yếu đi. **Thận** và **mắt** cũng hỏng theo.', 'The **heart** strains, so its wall **thickens**, then weakens. **Kidneys** and **eyes** suffer too.') },
              { svg: figQuiet, alt: q('Người bình thường, dấu đau bị gạch.', 'A calm person, the pain marks crossed out.'), text: q('Vậy mà thường **không đau** gì. Trên thế giới, gần **một nửa** người lớn bị cao huyết áp **không hề biết**.', 'Yet it mostly **does not hurt**. Worldwide, nearly **half** of adults who have it **do not know**.') }
          ] },
          { type: 'check', question: mc('b11bp-c2', 'explain',
            q('Mảng mỡ làm lòng mạch hẹp còn một nửa. Muốn đưa đủ máu như cũ thì tim phải làm sao, và vì sao?', 'Fatty patches narrow a vessel to half its width. To deliver as much blood, what must the heart do, and why?'),
            [
              [q('Đập chậm lại, để máu có thời gian đi qua chỗ hẹp', 'Beat slower, giving blood time to pass the narrow spot'), q('Bơm ít lần hơn thì máu tới nơi nhiều hơn hay ít hơn?', 'Fewer pumps: does more blood arrive, or less?')],
              [q('Không cần làm gì, máu tự lách qua', 'Nothing: blood slips through by itself'), q('Bóp hẹp vòi nước thì nước ra có còn nhiều như cũ không?', 'Pinch a hose: does as much water come out?')],
              [q('Bơm với áp lực cao hơn nhiều, vì ống hẹp cản dòng rất mạnh', 'Pump at a much higher pressure, as a narrow tube resists strongly'), q('Hẹp đi chút thôi mà cản tăng rất nhanh.', 'A little narrower, and resistance climbs very fast.'), true],
              [q('Bơm ít máu lại vì mạch đã đầy', 'Pump less, as the vessel is already full'), q('Vậy các cơ quan phía sau có đủ oxygen không?', 'Then do the organs beyond get enough oxygen?')]
            ],
            q('Ống hẹp còn nửa bề ngang thì cản tăng tới mười sáu lần. May là nhiều chỗ khác trong cơ thể vẫn còn đường vòng.', 'Half the width means sixteen times the resistance. Luckily many parts of the body have side roads.'),
            { svg: figC2, alt: q('Ống rộng và ống hẹp.', 'A wide tube and a narrow one.') }) },
          { type: 'chain', title: q('Đột quỵ là gì?', 'What is a stroke?'), items: [
              { svg: figClot, alt: q('Bộ não có một mạch bị tắc.', 'A brain with one blocked vessel.'), text: q('Một mạch trong **não** bị **tắc** hoặc **vỡ**. Phần não phía sau thiếu oxygen, chết dần **từng phút**.', 'A vessel in the **brain** is **blocked** or **bursts**. The part beyond it lacks oxygen and dies **minute by minute**.') },
              { svg: figFast, alt: q('Khuôn mặt méo miệng và đồng hồ.', 'A face with a drooping mouth, and a clock.'), text: q('**Méo miệng, yếu một tay, nói đớ**: một dấu hiệu thôi cũng **gọi 115 ngay**, dù người ấy không đau.', '**Drooping mouth, a weak arm, slurred words**: even one sign means **call 115 at once**, though it does not hurt.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi huyết áp như một con số. Thật ra nó lên xuống cả ngày: ngủ thì thấp, lo lắng thì cao.', 'We treat it as one number. Really it rises and falls all day: low in sleep, high with worry.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tim đang đẩy mạnh hơn, hay đường ra hẹp hơn?', 'Ask: is the heart pushing harder, or the way narrower?') },
        keyPoints: [
          { svg: figTop, alt: q('Tim bóp.', 'The heart squeezing.'), text: q('Số trên: tim bóp. Số dưới: tim nghỉ.', 'Upper: heart squeezes. Lower: heart rests.') },
          { svg: figHard, alt: q('Mạch hẹp vì mảng mỡ.', 'A vessel narrowed by fat.'), text: q('Huyết áp cao không đau mà hại mạch.', 'High pressure is painless but harms vessels.') },
          { svg: figFast, alt: q('Miệng méo và đồng hồ.', 'A drooping mouth and a clock.'), text: q('Méo miệng, yếu tay, nói đớ: gọi 115.', 'Drooping mouth, weak arm, slurring: call 115.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết máu chạy vòng nào và nhanh chậm ở đâu. Bài này đo xem nó bị đẩy mạnh cỡ nào.', 'You know the route blood takes and where it is fast or slow. This lesson measures how hard it is pushed.') }
        ]
      },
      practice: {
        questions: [
          mc('b11bp-p1', 'find-error',
            q('Bạn con đá bóng xong, đo được 145 trên 85 rồi lo: “Tớ bị cao huyết áp rồi.” Bạn ấy nhầm ở đâu?', 'After football your friend reads 145 over 85 and worries: “I have high blood pressure.” Where is the slip?'),
            [
              [q('Người trẻ như bạn ấy thì không bao giờ bị cao huyết áp được cả', 'Young people like your friend can never have high blood pressure at all'), q('Có bệnh thận hay thừa cân thì người trẻ có bị không?', 'Could kidney disease or extra weight cause it in the young?')],
              [q('Con số dưới mới đáng lo, số trên thì kệ', 'Just the lower number matters; ignore the upper one'), q('Số trên cao hoài có hại mạch không?', 'Does an upper number that stays high harm vessels?')],
              [q('Máy đo điện tử lúc nào cũng cho ra số sai', 'Electronic monitors give wrong numbers each time'), q('Vậy sao nhiều bệnh viện vẫn dùng?', 'Then why do many hospitals use them?')],
              [q('Vừa vận động thì số phải cao, cần đo lúc nghỉ, vào nhiều ngày', 'Exercise raises it. Measure at rest, on several days'), q('Một lần đo chưa nói lên bệnh.', 'A single reading does not make an illness.'), true]
            ],
            q('Với người lớn, bác sĩ thường nghĩ tới cao huyết áp khi đo lúc nghỉ, nhiều lần khác ngày, vẫn từ 140 trên 90 trở lên. Trẻ em có bảng riêng.', 'For adults, doctors mostly think of high blood pressure when resting readings on different days stay at 140 over 90 or more. Children have charts of their own.'),
            { svg: figP1, alt: q('Máy đo huyết áp.', 'A blood pressure monitor.') }),
          mc('b11bp-p2', 'what-if',
            q('Nếu động mạch lớn cứng như ống sắt, không phồng ra được chút nào thì sao?', 'What if the big arteries were as stiff as iron pipes and could not bulge at all?'),
            [
              [q('Máu chảy êm hơn vì ống không lắc', 'Blood would flow more smoothly, as the pipe is steady'), q('Lúc tim nghỉ thì cái gì đẩy máu đi tiếp?', 'What pushes the blood on while the heart rests?')],
              [q('Tim được nghỉ nhiều hơn', 'The heart would get more rest'), q('Đẩy vào ống không co giãn thì nhẹ hơn hay nặng hơn?', 'Is pushing into a pipe that will not give easier or harder?')],
              [q('Số trên vọt cao, số dưới tụt thấp, máu chạy giật cục', 'The upper number would leap, the lower one drop, and blood would jerk along'), q('Thành mạch đàn hồi giữ áp lực giúp tim giữa hai nhịp.', 'Springy walls hold the pressure for the heart between beats.'), true],
              [q('Không đổi, vì tim quyết định hết', 'No change, as the heart decides it all'), q('Vậy vì sao người già động mạch cứng lại hay có số trên cao?', 'Then why do older people with stiff arteries often have a high upper number?')]
            ],
            q('Tuổi càng cao, động mạch càng cứng. Vận động đều, ăn nhạt và không hút thuốc giúp nó mềm lâu hơn.', 'Arteries stiffen with age. Regular exercise, less salt and no smoking keep them springy for longer.'),
            { svg: figP2, alt: q('Một ống sắt.', 'An iron pipe.') }),
          mc('b11bp-p3', 'explain',
            q('Vì sao người ta đo ở cánh tay, để tay ngang ngực, mà không đo ở cổ chân khi đang ngồi?', 'Why do we measure at the upper arm, held at chest height, and not at the ankle while sitting?'),
            [
              [q('Vì ở cổ chân chỉ có tĩnh mạch, không có động mạch nào để mà đo cả', 'Because the ankle has veins and nothing else, with no artery at all that could be measured'), q('Con thử bắt mạch ở mu bàn chân xem.', 'Try to feel a pulse on top of your foot.')],
              [q('Vì ở ngang tim thì sức nặng của cột máu không làm lệch số', 'Because level with the heart, the weight of the blood column does not shift the number'), q('Ở cổ chân thì cộng thêm cả cột máu từ tim xuống.', 'At the ankle, the whole column from the heart down is added.'), true],
              [q('Vì máu ở tay sạch hơn máu ở chân', 'Because blood in the arm is cleaner than in the leg'), q('Máu có dừng lại riêng ở tay không?', 'Does blood stay put in the arm?')],
              [q('Vì cánh tay gần não hơn nên máy đọc được nhanh hơn', 'Because the arm is closer to the brain, so it reads faster'), q('Máy đo áp lực hay đọc tín hiệu từ não?', 'Does it measure pressure or read signals from the brain?')]
            ],
            q('Nằm xuống thì tay, chân và tim gần ngang nhau, nên bác sĩ có khi đo cả ở chân để so và tìm chỗ mạch bị hẹp.', 'Lying down, arms, legs and heart are nearly level, so doctors sometimes measure the leg too, to compare and find a narrowed artery.'),
            { svg: figP3, alt: q('Người quấn băng ở cánh tay.', 'A person with a cuff on the arm.') }),
          {
            id: 'b11bp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Huyết áp 126 trên 81. Áp lực trung bình tính bằng số dưới cộng một phần ba khoảng chênh giữa hai số. Bằng bao nhiêu mmHg?', 'A reading is 126 over 81. The mean pressure is the lower number plus a third of the gap between the two. What is it in mmHg?'),
            figure: { svg: figP4, alt: q('Máy đo hiện hai số.', 'A monitor with two numbers.') },
            answer: 96, tolerance: 0, unit: q('mmHg', 'mmHg'),
            commonErrors: [
              { value: 103.5, feedback: q('Con lấy chính giữa hai số. Đề nói cộng mấy phần của khoảng chênh?', 'You took the halfway point. What part of the gap does it say?') },
              { value: 15, feedback: q('Đó mới là một phần ba khoảng chênh. Còn phải cộng với gì?', 'That is a third of the gap. What is it added to?') }
            ],
            wrongFeedback: q('Tính khoảng chênh trước.', 'Work out the gap first.'),
            hint: q('126 − 81 = 45.', '126 − 81 = 45.'),
            explain: q('126 − 81 = 45, một phần ba là 15, 81 + 15 = 96. Trung bình nằm gần số dưới vì tim nghỉ lâu hơn tim bóp.', '126 − 81 = 45, a third is 15, and 81 + 15 = 96. The mean sits near the lower number, as the heart rests longer than it squeezes.')
          },
          {
            id: 'b11bp-p5', type: 'order', kind: 'predict',
            prompt: q('Đo bằng ống nghe. Xếp các bước theo thứ tự.', 'Measuring with a stethoscope. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bơm băng tới khi máu ngừng chảy qua tay', 'Pump the cuff until no blood passes down the arm') },
              { text: q('Xả hơi thật từ từ', 'Let the air out very slowly') },
              { text: q('Nghe tiếng gõ đầu tiên: ghi số trên', 'Hear the first tap: note the upper number') },
              { text: q('Tiếng gõ mất hẳn: ghi số dưới', 'The taps vanish: note the lower number') }
            ],
            wrongFeedback: q('Lúc băng còn siết chặt, trong ống nghe có tiếng gì không?', 'While the cuff is tight, is there any sound?'),
            hint: q('Bơm, xả, gõ, im.', 'Pump, release, tap, silence.'),
            explain: q('Tiếng gõ là máu phụt qua chỗ mạch bị ép hẹp. Khi băng lỏng hẳn, máu chảy êm nên lại im.', 'The tap is blood squirting through the squeezed vessel. Once the cuff is loose the blood runs smoothly, so it is quiet again.')
          },
          mc('b11bp-p6', 'compute',
            q('Cứ lên cao 10 cm, máu mất khoảng 8 mmHg. Đầu hươu cao cổ cao hơn tim 2 m. Máu lên tới đầu mất bao nhiêu?', 'For each 10 cm it climbs, blood loses about 8 mmHg. A giraffe’s head is 2 m above its heart. How much is lost on the way up?'),
            [
              [q('160 mmHg', '160 mmHg'), q('2 m là 20 lần 10 cm. 20 × 8 = 160.', '2 m is 20 lots of 10 cm. 20 × 8 = 160.'), true],
              [q('16 mmHg', '16 mmHg'), q('Con nhân 2 với 8. Số 2 ấy là mét hay là số lần 10 cm?', 'You did 2 times 8. Is that 2 in metres or in lots of 10 cm?')],
              [q('20 mmHg', '20 mmHg'), q('Đó là số lần 10 cm. Mỗi lần mất bao nhiêu?', 'That is the number of 10 cm steps. How much is lost in each?')],
              [q('208 mmHg', '208 mmHg'), q('Con cộng xăng-ti-mét với mmHg. Cộng được không?', 'You added centimetres to mmHg. Is that allowed?')]
            ],
            q('Vì vậy tim hươu cao cổ phải bơm mạnh gần gấp đôi tim người. Khi nó cúi xuống uống nước, có mạng mạch đặc biệt đỡ cho não khỏi bị dội.', 'So its heart must pump at nearly twice our pressure. When it bends to drink, a special net of vessels shields the brain from the surge.'),
            { svg: figP6, alt: q('Con hươu cao cổ.', 'A giraffe.') })
        ]
      },
      apply: {
        intro: q('Đôi đũa rơi giữa bữa cơm, con phố bị rào, và gói mì.', 'Chopsticks dropped at dinner, a fenced street, and a noodle pack.'),
        questions: [
          mc('b11bp-a1', 'real-world',
            q('Đang ăn cơm, bà bỗng rơi đũa, miệng méo một bên, nói đớ. Bà xua tay: “Chắc trúng gió, nằm chút là khỏi.” Con làm gì?', 'At dinner Grandma suddenly drops her chopsticks, one side of her mouth droops and her words slur. She waves it off: “Just a draught, I will lie down.” What do you do?'),
            [
              [q('Gọi 115 ngay và nhớ giờ lúc bà bắt đầu bị', 'Call 115 at once and note the time it started'), q('Có thuốc tan cục máu đông, nhưng chỉ dùng được trong vài giờ đầu.', 'There is medicine to dissolve a clot, but just in the first few hours.'), true],
              [q('Để bà nằm nghỉ, sáng mai chưa đỡ thì đi khám', 'Let her rest and see a doctor if it is no better tomorrow'), q('Não thiếu máu chờ được tới sáng không?', 'Can a brain without blood wait until morning?')],
              [q('Cạo gió và chích máu đầu ngón tay', 'Scrape her skin and prick her fingertips'), q('Cục máu đông nằm ở não hay ở ngón tay?', 'Is the clot in the brain or in the finger?')],
              [q('Cho bà uống nước gừng và thuốc huyết áp của ông', 'Give her ginger tea and Grandpa’s blood pressure pills'), q('Miệng méo thì nuốt có dễ sặc không?', 'With a drooping mouth, might she choke?')]
            ],
            q('Trong lúc chờ: không cho ăn uống hay uống thuốc gì. Bà nôn hay lơ mơ thì cho nằm nghiêng. Dấu hiệu tự hết cũng vẫn phải đi viện.', 'While waiting: give no food, drink or medicine. If she vomits or gets drowsy, lay her on her side. Even if it passes by itself, she must go to hospital.'),
            { svg: figA1, alt: q('Người bà và đôi đũa rơi.', 'A grandmother and fallen chopsticks.') }),
          mc('b11bp-a2', 'connect',
            q('Phố bị rào mất nửa lòng đường, mà giờ tan trường xe vẫn đông như cũ. Xe chen sát, thúc nhau, vẫn tới trễ. Giống điều gì trong bài?', 'Half the street is fenced off, yet just as much traffic comes at home time. Cars squeeze and shove and still arrive late. What in the lesson is this like?'),
            [
              [q('Tim đang nghỉ giữa hai nhịp', 'The heart resting between two beats'), q('Lúc ấy lòng mạch có bị chặn bớt không?', 'Is any vessel blocked then?')],
              [q('Băng quấn đã xả hết hơi', 'A cuff with all its air let out'), q('Băng lỏng thì đường rộng hay hẹp?', 'With a loose cuff, is the road wide or narrow?')],
              [q('Mạch giãn ra khi ngâm nước ấm', 'Vessels widening in a warm bath'), q('Ở phố này đường rộng ra hay hẹp lại?', 'Did this street get wider or narrower?')],
              [q('Động mạch bị mảng mỡ lấn vào', 'An artery with fatty patches inside'), q('Lối hẹp đi mà vẫn phải đưa đủ, nên áp lực dồn lên.', 'The way narrows but the load does not, so pressure builds.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rào chắn dỡ một buổi là xong. Mảng mỡ dày lên suốt nhiều năm và khó mà dỡ hết.', 'The picture breaks at one point: a fence comes down in an afternoon. Fatty patches build up over years and are hard to clear.'),
            { svg: figA2, alt: q('Đường bị rào một nửa và hai xe.', 'A half-fenced road and two cars.') }),
          {
            id: 'b11bp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Huyết áp là chuyện của ông bà. Tuổi mình cứ mì gói, khoai tây chiên thoải mái.” Con nói gì?', 'Your friend says: “Blood pressure is for grandparents. At our age, instant noodles and crisps all you like.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn học sinh.', 'A student.') },
            points: [
              q('Mạch máu bắt đầu cứng dần từ trẻ.', 'Vessels start stiffening while young.'),
              q('Mì gói, khoai chiên rất mặn.', 'Instant noodles and crisps are very salty.'),
              q('Ăn ít hơn, bỏ bớt gói muối, vận động.', 'Have less, skip some seasoning, move more.')
            ],
            model: q('Đúng là ông bà hay bị hơn, nhưng mạch máu cứng dần từ lúc mình còn trẻ, chỉ là chưa thấy. Mì gói với khoai chiên mặn lắm. Tớ không bắt cậu bỏ hẳn. Mình ăn ít lần hơn, cho nửa gói muối thôi, rồi chiều đi đá bóng. Giữ từ giờ dễ hơn chữa sau này.', 'It is true grandparents have it more, but vessels start to stiffen while we are young, unseen. Noodles and crisps are very salty. I am not saying never. Have them less often, use half the seasoning, and come and play football. Keeping vessels healthy now is easier than fixing them later.'),
            explain: q('Một gói mì có thể chứa gần hết lượng muối nên ăn trong cả ngày. Lật mặt sau gói, tìm chữ natri là thấy.', 'One pack can hold nearly a whole day’s salt. Turn it over and look for sodium.')
          }
        ],
        mission: q('Nếu nhà có máy đo, cùng đo cho cả nhà vào buổi sáng, ba ngày liền, ngồi nghỉ 5 phút trước. Ghi thành bảng. Ai là người lớn mà nhiều lần từ 140 trên 90 trở lên thì rủ đi khám. Không có máy thì trạm y tế đo được.', 'If there is a monitor at home, measure the family on three mornings, resting 5 minutes first. Make a table. If an adult is at 140 over 90 or more several times, get them to a doctor. With no monitor, the local clinic can do it.')
      },
      review: {
        cards: [
          { id: 'b11bp-r1', front: q('Số trên là gì?', 'What is the upper number?'), back: q('Áp lực trong động mạch lúc tim bóp.', 'Pressure in the arteries as the heart squeezes.') },
          { id: 'b11bp-r2', front: q('Số dưới là gì?', 'What is the lower number?'), back: q('Áp lực lúc tim nghỉ, nhờ thành mạch đàn hồi giữ lại.', 'Pressure as the heart rests, held up by springy walls.') },
          { id: 'b11bp-r3', front: q('Đo sao cho đúng?', 'How do you measure properly?'), back: q('Ngồi nghỉ 5 phút, tay ngang tim, không nói chuyện.', 'Rest 5 minutes, arm at heart level, no talking.') },
          { id: 'b11bp-r4', front: q('Vì sao cao huyết áp nguy hiểm?', 'Why is high blood pressure dangerous?'), back: q('Nó hại mạch, tim, thận, não mà không gây đau.', 'It harms vessels, heart, kidneys and brain without pain.') },
          { id: 'b11bp-r5', front: q('Ba dấu hiệu đột quỵ?', 'Three signs of a stroke?'), back: q('Méo miệng, yếu một tay, nói đớ.', 'A drooping mouth, a weak arm, slurred speech.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
