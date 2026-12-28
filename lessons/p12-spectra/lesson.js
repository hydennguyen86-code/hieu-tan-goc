/* Lesson: p12-spectra — Mức năng lượng và quang phổ vạch (Vật lí 12, chuyên đề Vật lí lượng tử). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-spectra/line-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', NV = '#0f172a';
  var RB = ['#7c3aed', '#2563eb', '#06b6d4', '#16a34a', '#facc15', '#f97316', '#dc2626'];
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function band(x, y, h, dark) { return RB.map(function (c, i) { return '<rect x="' + (x + i * 13) + '" y="' + y + '" width="13" height="' + h + '" fill="' + c + '"/>'; }).join('') + (dark || []).map(function (d) { return '<rect x="' + (x + d) + '" y="' + y + '" width="4" height="' + h + '" fill="' + NV + '"/>'; }).join(''); }
  function lines(x, y, h, list) { return '<rect x="' + x + '" y="' + y + '" width="91" height="' + h + '" fill="' + NV + '"/>' + list.map(function (d) { return '<rect x="' + (x + d) + '" y="' + y + '" width="4" height="' + h + '" fill="' + RB[Math.floor(d / 13)] + '"/>'; }).join(''); }
  function steps(x) { return path('M' + x + ',90 H' + (x + 44) + ' M' + x + ',58 H' + (x + 44) + ' M' + x + ',42 H' + (x + 44), GY, 4); }
  function wv(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 6) + ',' + (y - 12) + ' ' + (x + 12) + ',' + y + ' Q' + (x + 18) + ',' + (y + 12) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 30) + ',' + (y - 12) + ' ' + (x + 36) + ',' + y, c, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(80, 64, 24, YE) + rect(118, 44, 54, 40, NV) + '<rect x="146" y="46" width="5" height="36" fill="#facc15"/>' + sep(192) + big(296, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figStairs = centred(steps(60) + ball(74, 90, 6, BL), 118);
  var figDown = centred(steps(60) + path('M94,60 V80 M87,74 L94,84 L101,74', INK, 3) + ball(70, 90, 6, BL) + wv(114, 74, OR), 95);
  var figLine = centred(lines(60, 46, 38, [28, 44, 80]), 95);

  /* learning part 2 */
  var figPrism = centred('<path d="M92,38 L118,86 H66 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + path('M54,72 L78,64', GY, 4) + path('M108,60 L146,52', RB[6], 4) + path('M110,65 L146,64', RB[4], 4) + path('M112,70 L146,76', RB[1], 4), 100);
  var figCont = centred(band(60, 38, 22) + lines(60, 68, 22, [28, 44, 80]), 95);
  var figDark = centred(lines(60, 38, 22, [28, 44, 80]) + band(60, 68, 22, [28, 44, 80]), 95);

  /* learning part 3 */
  var figStar = centred(ball(78, 64, 18, YE) + band(110, 46, 36, [28, 44, 80]), 70);
  var figShift = centred(band(60, 38, 22, [28, 44]) + band(60, 68, 22, [40, 56]) + path('M160,64 H180 M173,57 L181,64 L173,71', RD, 3), 79);

  /* questions */
  var figC1 = card('<path d="M70,44 L84,38 H98 L112,44 L106,58 L102,56 V90 H80 V56 L76,58 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + ball(138, 46, 9, YE) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figC2 = card(lines(60, 38, 22, [44]) + band(60, 68, 22, [44]) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP1 = card(ball(78, 64, 22, YE) + '<path d="M122,64 L134,48 L146,64 V84 H122 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP2 = card(path('M60,90 L112,42', GY, 6) + ball(86, 66, 7, BL) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP3 = card(ball(92, 64, 28, '#e2e8f0') + ball(92, 64, 7, '#fff') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP4 = card(steps(66) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<ellipse cx="96" cy="64" rx="36" ry="13" fill="#c7d2fe" stroke="' + INK + '" stroke-width="3"/>' + ball(96, 64, 8, YE) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card('<circle cx="88" cy="70" r="19" fill="none" stroke="#eab308" stroke-width="8"/>' + '<path d="M80,46 L88,34 L96,46 Z" fill="#a5f3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(rect(60, 40, 18, 48, '#fff', 1) + rect(78, 40, 18, 48, '#fff', 1) + rect(96, 40, 18, 48, '#fff', 1) + rect(114, 40, 18, 48, '#fff', 1) + rect(73, 40, 10, 28, NV, 1) + rect(91, 40, 10, 28, NV, 1) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M88,36 L95,54 L114,56 L99,68 L104,88 L88,77 L72,88 L77,68 L62,56 L81,54 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figSummary = centred(lines(60, 38, 22, [28, 44, 80]) + band(60, 68, 22, [28, 44, 80]), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-spectra',
    version: 1,
    minutes: 45,
    summary: q('Electron chỉ đứng ở vài mức năng lượng. Nhảy giữa hai mức thì nhả hay nuốt đúng một màu. Vì vậy mỗi nguyên tố có bộ vạch riêng.', 'Electrons sit at just a few energy levels. A jump between two gives out or takes in one exact colour, so each element has its own lines.'),
    terms: [q('mức năng lượng', 'energy level'), q('quang phổ vạch', 'line spectrum'), q('vạch phát xạ', 'emission line'), q('vạch hấp thụ', 'absorption line')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THANH TU BOSS (THANH TÚ BOSS)', verified: '2026-12-27', title: q('Các loại quang phổ và nguồn phát, Vật lí 12', 'Kinds of spectra and their sources (Vietnamese)'), url: 'https://www.youtube.com/watch?v=R5MU1GXgcwc' },
      { kind: 'video', lang: 'en', source: 'Science Museum', verified: '2026-12-27', title: q('Máy quang phổ: helium được tìm ra thế nào (tiếng Anh)', 'The spectroscope: how helium was discovered'), url: 'https://www.youtube.com/watch?v=QTC1aKBgyUA' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1868, trong một lần nhật thực, người ta soi rìa Mặt Trời qua lăng kính. Có một vạch vàng không khớp với chất nào từng biết trên Trái Đất.', 'In 1868, during an eclipse, people viewed the Sun’s edge through a prism. One yellow line matched no substance known on Earth.'),
        prompt: q('Vạch vàng ấy là gì?', 'What was that yellow line?'),
        figure: { svg: figHook, alt: q('Mặt Trời và một vạch vàng.', 'The Sun and a yellow line.') },
        options: [
          { text: q('Lỗi của lăng kính', 'A fault in the prism') },
          { text: q('Một nguyên tố đã biết, bị nóng quá', 'A known element, overheated') },
          { text: q('Một nguyên tố chưa ai gặp', 'An element nobody had met') }
        ],
        answer: 2,
        reveal: q('Họ đặt tên nó là helium, theo tên thần Mặt Trời của Hy Lạp. Gần ba mươi năm sau, người ta mới thu được khí này trên Trái Đất, và vạch vàng của nó nằm đúng chỗ ấy. Làm sao một vạch màu lại chắc chắn tới vậy? Bài này trả lời.', 'They named it helium, after the Greek sun god. Nearly thirty years later the gas was collected on Earth, and its yellow line lay in just that place. How can a coloured line be so sure? This lesson answers that.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-spectra/line-lab',
        tasks: [
          { id: 'p12sp-t1', auto: true, text: q('Mở Nhìn qua lăng kính. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Through a prism. Get 4 cases right on the first guess.') },
          { id: 'p12sp-t2', auto: true, text: q('Mở Bậc thang hydrogen. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The hydrogen staircase. Get 4 cases right on the first guess.') },
          { id: 'p12sp-t3', auto: false, text: q('Lấy đĩa CD cũ, soi đèn LED, đèn huỳnh quang, màn hình. Tuyệt đối không soi Mặt Trời. Đèn nào có vạch rõ? Kể rồi đánh dấu.', 'Take an old CD and look at an LED, a fluorescent lamp, a screen. Never the Sun. Which shows clear lines? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bậc thang trong nguyên tử', 'A staircase in the atom'), items: [
              { svg: figStairs, alt: q('Ba bậc và một electron ở bậc dưới.', 'Three steps with an electron on the lowest.'), text: q('Electron trong nguyên tử chỉ có vài **mức năng lượng**, như **bậc thang**. Không đứng **giữa hai bậc** được.', 'Electrons in an atom have just a few **energy levels**, like **steps**. They cannot stand **between** two.') },
              { svg: figDown, alt: q('Electron rơi xuống, một sóng bay ra.', 'An electron falls and a wave flies out.'), text: q('Rơi xuống bậc thấp hơn, nguyên tử nhả **một photon**. Năng lượng của nó **bằng đúng** khoảng cách hai bậc.', 'Falling to a lower step, the atom gives out **one photon**. Its energy **exactly equals** the gap.') },
              { svg: figLine, alt: q('Ba vạch màu trên nền đen.', 'Three coloured lines on black.'), text: q('Khoảng cách cố định thì **màu cố định**. Mỗi nguyên tố có bậc thang riêng nên có **bộ vạch riêng**.', 'Fixed gaps mean **fixed colours**. Each element has its own staircase, so it has **its own set of lines**.') }
          ] },
          { type: 'check', question: mc('p12sp-c1', 'predict',
            q('Đường hầm thắp toàn đèn hơi natri, thứ đèn vàng rực. Một chiếc áo xanh dương đi vào đó trông có màu gì?', 'A tunnel is lit just by sodium lamps, the deep yellow ones. What colour does a blue shirt look in there?'),
            [
              [q('Vẫn xanh dương như thường, vì màu của áo nằm sẵn trong vải chứ đâu có dính gì tới đèn', 'Still blue as usual, since the colour is in the cloth and has nothing to do with the lamp'), q('Tắt hết đèn thì áo có màu gì?', 'What colour is it with the lamp off?')],
              [q('Gần như đen: đèn ấy không có màu xanh để áo dội lại', 'Nearly black: the lamp has no blue for it to reflect'), q('Vải nuốt mất màu vàng, không còn gì tới mắt.', 'The cloth swallows yellow, so nothing reaches you.'), true],
              [q('Vàng rực như đèn', 'Bright yellow'), q('Vải xanh dội màu vàng hay nuốt nó?', 'Does blue cloth reflect yellow or absorb it?')],
              [q('Xanh lá, vì ánh sáng vàng trộn với màu xanh dương của vải giống như lúc mình pha màu nước', 'Green, because yellow light mixes with the blue of the cloth just as paints do'), q('Đèn này có chứa chút xanh lá nào để dội lại không?', 'Has this lamp any green in it to reflect?')]
            ],
            q('Vì vậy đường phố dần thay bằng đèn LED trắng: nhìn ra màu áo, màu xe thật.', 'That is one reason streets are moving to white LEDs: you can see the true colours of clothes and cars.'),
            { svg: figC1, alt: q('Chiếc áo xanh dưới đèn vàng.', 'A blue shirt under a yellow lamp.') }) },
          { type: 'chain', title: q('Đọc ánh sáng', 'Reading light'), items: [
              { svg: figPrism, alt: q('Lăng kính tách ba màu.', 'A prism splitting three colours.'), text: q('**Lăng kính** hoặc **cách tử** trải ánh sáng ra theo **bước sóng**. Đó là **quang phổ**.', 'A **prism** or a **grating** spreads light out by **wavelength**. That is a **spectrum**.') },
              { svg: figCont, alt: q('Dải màu liền ở trên, vạch sáng ở dưới.', 'A smooth band above, bright lines below.'), text: q('Vật đặc **nung nóng** cho dải màu **liền**. **Khí loãng** phát sáng chỉ cho **vài vạch sáng**.', 'A **hot dense** body gives a **smooth** band. A **thin glowing gas** gives just **a few bright lines**.') },
              { svg: figDark, alt: q('Vạch sáng ở trên, vạch tối ở dưới, thẳng hàng.', 'Bright lines above, dark lines below, in step.'), text: q('Khí **nguội hơn** đứng chắn trước nguồn sáng thì **nuốt** đúng những màu nó phát được: hiện **vạch tối**.', 'A **cooler** gas in front of the source **swallows** just the colours it can give out: **dark lines** appear.') }
          ] },
          { type: 'check', question: mc('p12sp-c2', 'explain',
            q('Vì sao vạch tối do hơi natri nguội gây ra nằm đúng chỗ vạch sáng của hơi natri nóng?', 'Why do the dark lines made by cool sodium vapour lie exactly where hot sodium’s bright lines are?'),
            [
              [q('Vì hai bình đặt cạnh nhau', 'The flasks stood together'), q('Đặt cách nhau một cây số thì vạch có dời không?', 'A kilometre apart, would the lines move?')],
              [q('Do máy chỉnh cho khớp', 'The device lines them up'), q('Máy có biết trước khí nào trong bình không?', 'Does it know which gas is inside?')],
              [q('Vì đi lên và rơi xuống giữa hai bậc cần đúng một mức năng lượng', 'Because going up and falling down between two steps take the same energy'), q('Cùng một cầu thang, hai chiều đi.', 'One staircase, two directions.'), true],
              [q('Vì hơi natri nguội thật ra vẫn đang phát sáng, chỉ là màu của nó tối tới mức thành ra đen', 'Because cool sodium is in fact still glowing, just in a colour so dark that it comes out black'), q('Có ánh sáng nào màu đen không?', 'Is there such a thing as black light to see?')]
            ],
            q('Photon bị nuốt rồi cũng được nhả ra, nhưng theo mọi hướng. Hướng nhìn của con vì thế thiếu đúng màu ấy.', 'A swallowed photon is given out again, but in all directions. So the way you are looking is short of exactly that colour.'),
            { svg: figC2, alt: q('Vạch sáng và vạch tối thẳng hàng.', 'A bright and a dark line in step.') }) },
          { type: 'chain', title: q('Vũ trụ gửi thư', 'Letters from the universe'), items: [
              { svg: figStar, alt: q('Ngôi sao và quang phổ của nó.', 'A star and its spectrum.'), text: q('Đọc vạch của sao, người ta biết nó có **nguyên tố gì**, **nóng bao nhiêu**, mà không cần bay tới.', 'From a star’s lines we learn **which elements** it has and **how hot** it is, without going there.') },
              { svg: figShift, alt: q('Vạch tối dời về phía đỏ.', 'Dark lines moved towards red.'), text: q('Cả bộ vạch **dời về phía đỏ** nghĩa là nguồn sáng đang **đi xa** mình.', 'If the whole set **moves towards red**, the source is **going away** from us.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ bậc thang đều cho dễ nhìn. Bậc thật càng lên cao càng sát nhau, và nguyên tử nhiều electron có bậc rất rối.', 'Steps are drawn simply here. Real ones crowd together higher up, and atoms with many electrons have very tangled steps.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: electron vừa đi từ bậc nào tới bậc nào?', 'Ask: from which step to which has the electron just gone?') },
        keyPoints: [
          { svg: figDown, alt: q('Electron rơi bậc.', 'An electron falling a step.'), text: q('Rơi một bậc, nhả một photon đúng màu.', 'One fall gives one photon of an exact colour.') },
          { svg: figLine, alt: q('Bộ vạch.', 'A set of lines.'), text: q('Mỗi nguyên tố có bộ vạch riêng.', 'Each element has its own set of lines.') },
          { svg: figDark, alt: q('Vạch sáng và vạch tối.', 'Bright and dark lines.'), text: q('Khí nuốt đúng những màu nó phát được.', 'A gas swallows just the colours it can give out.') }
        ],
        links: [
          { lesson: 'p12-quantum', note: q('Con đã biết mỗi photon mang năng lượng h × f. Ở đây năng lượng ấy đến từ bước nhảy của electron.', 'You know each photon carries energy h × f. Here that energy comes from an electron’s jump.') },
          { lesson: 'p12-em-waves', note: q('Con đã biết màu ứng với bước sóng. Quang phổ là ánh sáng được xếp theo bước sóng.', 'You know colour goes with wavelength. A spectrum is light sorted by wavelength.') }
        ]
      },
      practice: {
        questions: [
          mc('p12sp-p1', 'find-error',
            q('Bạn nói: “Muốn biết Mặt Trời làm bằng gì thì phải có tàu bay tới xúc một muỗng về.” Nhầm ở đâu?', 'A friend says, “To learn what the Sun is made of, a ship must go and scoop some up.” Where is the slip?'),
            [
              [q('Mặt Trời không được làm bằng thứ gì hết, nó chỉ là một khối ánh sáng tròn và rất nóng thôi', 'The Sun is not made of anything, it is just a round and very hot ball of light'), q('Không có vật chất thì cái gì phát ra ánh sáng?', 'With no matter, what gives out the light?')],
              [q('Không nhầm, phải có mẫu', 'No slip: you need a sample'), q('Người ta biết có helium ở đó từ năm nào?', 'When did people first find helium there?')],
              [q('Phải dùng cái xô mới đủ', 'It takes a bucket'), q('Có thứ gì từ Mặt Trời tới đây sẵn rồi không?', 'What reaches us from the Sun already?')],
              [q('Ánh sáng của nó đã mang dấu của từng nguyên tố', 'Its light already carries the mark of each element'), q('Mẫu tới tận mắt mình, mỗi ngày.', 'The sample arrives daily, for free.'), true]
            ],
            q('Đọc vạch, người ta biết Mặt Trời gần ba phần tư khối lượng là hydrogen, còn lại hầu hết là helium.', 'From the lines we know that nearly three quarters of the Sun’s mass is hydrogen and most of the rest helium.'),
            { svg: figP1, alt: q('Mặt Trời và con tàu.', 'The Sun and a ship.') }),
          mc('p12sp-p2', 'what-if',
            q('Nếu electron đứng được ở độ cao năng lượng nào cũng được, như trên một con dốc trơn, đèn neon sẽ ra sao?', 'What if electrons could sit at any energy at all, as on a smooth ramp? What would a neon tube be like?'),
            [
              [q('Đèn không sáng', 'It would not light'), q('Rơi trên dốc thì có mất năng lượng không?', 'Does falling down a ramp give energy?')],
              [q('Vẫn đỏ như cũ', 'Red as before'), q('Màu đỏ ấy đến từ bước nhảy cố định nào?', 'What fixed step made that red?')],
              [q('Phát dải màu liền, khí nào cũng giống khí nào', 'A smooth band of colour, every gas alike'), q('Không còn vạch riêng để nhận mặt.', 'No private lines left to tell gases apart.'), true],
              [q('Đèn nổ ngay, vì electron trượt xuống hết và chạm mạnh vào hạt nhân ở dưới đáy dốc', 'It would blow up at once, as all electrons slide and crash into the nucleus at the bottom'), q('Đề hỏi màu ánh sáng. Dốc trơn cho những màu nào?', 'The question is about colour. Which would a ramp give?')]
            ],
            q('Chính các vạch rời rạc đã buộc các nhà vật lí tin rằng trong nguyên tử, năng lượng đi theo từng nấc.', 'It was these separate lines that forced physicists to accept that energy in atoms comes in steps.'),
            { svg: figP2, alt: q('Electron trên con dốc.', 'An electron on a ramp.') }),
          mc('p12sp-p3', 'explain',
            q('Soi đèn qua mặt đĩa CD: bóng dây tóc cho dải màu liền, ống huỳnh quang lại hiện vài vạch rõ. Vì sao?', 'Look at lamps in the surface of a CD: a filament bulb gives a smooth band, a fluorescent tube shows a few clear lines. Why?'),
            [
              [q('Vì ống dài hơn bóng', 'The tube is longer'), q('Cưa ngắn ống thì vạch có mất không?', 'Would a short tube lose the lines?')],
              [q('Vì trong ống có hơi thuỷ ngân loãng, chỉ phát vài màu riêng', 'Because the tube holds thin mercury vapour, which gives just a few colours'), q('Lớp bột trong ống thêm các màu còn lại.', 'The powder coating adds the rest.'), true],
              [q('Vì đĩa CD bị trầy, chỗ nào trầy thì ánh sáng không dội ra được nên thành ra vạch tối', 'Because the CD is scratched, and where it is scratched light cannot bounce, leaving dark lines'), q('Cùng cái đĩa đó, sao bóng dây tóc không có vạch?', 'Then why does the bulb show none on the same disc?')],
              [q('Vì ống xài ít điện', 'It uses less power'), q('Điện ít hay nhiều có chọn màu không?', 'Does power choose colours?')]
            ],
            q('Đừng bao giờ thử với Mặt Trời: ánh nắng dội từ đĩa cũng làm hỏng mắt. Ống vỡ có thuỷ ngân, đừng dùng tay nhặt.', 'Never try this with the Sun: its reflection in a disc can harm your eyes too. Broken tubes hold mercury; do not pick them up by hand.'),
            { svg: figP3, alt: q('Đĩa CD.', 'A CD.') }),
          {
            id: 'p12sp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một nguyên tử giả tưởng có ba mức: −12 eV, −7 eV và −4 eV. Electron rơi từ mức cao nhất xuống mức thấp nhất trong một bước. Photon mang mấy eV?', 'An imaginary atom has three levels: −12 eV, −7 eV and −4 eV. An electron falls from the highest to the lowest in one step. How many eV does the photon carry?'),
            figure: { svg: figP4, alt: q('Ba mức năng lượng.', 'Three energy levels.') },
            answer: 8, tolerance: 0, unit: q('eV', 'eV'),
            commonErrors: [
              { value: 16, feedback: q('Con cộng hai số. Khoảng cách giữa hai bậc là hiệu.', 'You added. The gap between steps is a difference.') },
              { value: 5, feedback: q('Đó là từ mức giữa xuống. Mức nào cao nhất?', 'That is from the middle level. Which is highest?') }
            ],
            wrongFeedback: q('Số âm nào lớn nhất thì cao nhất.', 'The least negative number is the highest.'),
            hint: q('−4 trừ cho −12.', '−4 minus −12.'),
            explain: q('−4 − (−12) = 8 eV. Rơi hai bước thì được hai photon, 3 eV rồi 5 eV, cộng lại vẫn bằng ngần ấy.', '−4 − (−12) = 8 eV. In two steps you get two photons, 3 eV then 5 eV, adding up to the same.')
          },
          {
            id: 'p12sp-p5', type: 'order', kind: 'predict',
            prompt: q('Vì sao bật điện thì ống neon sáng đỏ? Xếp thứ tự.', 'Why does a neon tube glow red when switched on? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hạt mang điện đập vào nguyên tử neon', 'Charged particles hit neon atoms') },
              { text: q('Electron của neon nhảy lên bậc cao', 'Neon’s electrons jump to a high step') },
              { text: q('Electron rơi trở xuống', 'The electrons fall back') },
              { text: q('Photon đỏ bay ra', 'Red photons fly out') }
            ],
            wrongFeedback: q('Phải lên trước rồi mới rơi được.', 'You must go up before you can fall.'),
            hint: q('Đập, lên, rơi, sáng.', 'Hit, up, fall, glow.'),
            explain: q('Đổi khí thì đổi màu: argon tím xanh, helium hồng cam. Bảng hiệu nhiều màu còn nhờ bột phủ trong ống.', 'Change the gas and the colour changes: argon violet-blue, helium peach. Many signs also use coated glass.')
          },
          mc('p12sp-p6', 'compute',
            q('Một vạch đo ở nhà là 600 nm, đo từ một thiên hà là 606 nm. Thiên hà đi xa với tốc độ bằng tỉ lệ lệch nhân 300 000 km/s. Tốc độ đó là bao nhiêu?', 'A line is 600 nm in the lab but 606 nm from a galaxy. The galaxy’s speed away is the fraction shifted times 300 000 km/s. What is it?'),
            [
              [q('3 000 km/s', '3 000 km/s'), q('Lệch 6 trên 600 là một phần trăm.', '6 in 600 is one hundredth.'), true],
              [q('1 800 000 km/s', '1 800 000 km/s'), q('Con nhân thẳng với 6. Tỉ lệ lệch là 6 trên bao nhiêu?', 'You multiplied by 6. The fraction is 6 out of what?')],
              [q('50 000 km/s', '50 000 km/s'), q('Con chia cho 6.', 'You divided by 6.')],
              [q('30 000 km/s', '30 000 km/s'), q('Một phần mười hay một phần trăm?', 'A tenth, or a hundredth?')]
            ],
            q('Thiên hà càng xa, vạch càng lệch về đỏ. Nhờ vậy ta biết không gian giữa các thiên hà đang giãn ra.', 'The farther a galaxy, the more its lines shift to red. That is how we know the space between galaxies is stretching.'),
            { svg: figP6, alt: q('Một thiên hà.', 'A galaxy.') })
        ]
      },
      apply: {
        intro: q('Chiếc nhẫn của mẹ, phím đàn, và câu hỏi của em.', 'Mum’s ring, piano keys, and a little brother’s question.'),
        questions: [
          mc('p12sp-a1', 'real-world',
            q('Ở tiệm vàng, người ta chĩa một cái máy vào nhẫn của mẹ mấy giây. Màn hình hiện: vàng 75%, đồng, bạc. Không cạo, không nung. Sao máy biết?', 'At a jeweller’s a device is pointed at Mum’s ring for a few seconds. The screen says: gold 75%, copper, silver. No scraping, no melting. How can it know?'),
            [
              [q('Nó chiếu tia X yếu rồi đọc các vạch riêng mỗi kim loại phát lại', 'It sends weak X-rays and reads the lines each metal gives back'), q('Vạch nào mạnh thì kim loại đó nhiều.', 'The stronger the lines, the more of that metal.'), true],
              [q('Nó chụp hình chiếc nhẫn rồi so màu với kho ảnh của hàng nghìn chiếc nhẫn đã bán trước đây', 'It takes a photo of the ring and compares it with pictures of thousands of rings sold before'), q('Đồng mạ vàng thì màu có giống vàng không?', 'Does gold-plated brass not look like gold?')],
              [q('Nó cân chiếc nhẫn', 'It weighs the ring'), q('Chĩa máy vào thì cân được không?', 'Can you weigh by pointing?')],
              [q('Người bán bấm sẵn số', 'The seller typed it in'), q('Đem cùng chiếc nhẫn sang tiệm khác đo thử thì sao?', 'What if another shop measured it?')]
            ],
            q('Máy chỉ thấy lớp ngoài. Nhẫn mạ dày vẫn qua mặt được, nên món lớn thì nên kiểm tra thêm cách khác.', 'It sees just the surface. Thick plating can fool it, so costly pieces deserve a second kind of test.'),
            { svg: figA1, alt: q('Chiếc nhẫn.', 'A ring.') }),
          mc('p12sp-a2', 'connect',
            q('Đàn piano chỉ có từng phím. Giữa hai phím liền nhau không bấm ra nốt nào khác được. Giống điều gì trong bài?', 'A piano has separate keys. Between two neighbouring keys there is no other note to press. What in the lesson is this like?'),
            [
              [q('Dải màu của sắt nung', 'The band from hot iron'), q('Dải liền có chỗ nào bị ngắt không?', 'Has a smooth band any breaks?')],
              [q('Lăng kính trải màu ra', 'A prism spreading colour'), q('Lăng kính tạo ra nốt hay chỉ tách nốt?', 'Does a prism make notes, or sort them?')],
              [q('Vạch lệch về đỏ', 'Lines shifted to red'), q('Ở đây có nốt nào đang trôi đi không?', 'Is any note sliding here?')],
              [q('Mỗi loại nguyên tử chỉ phát được một số màu nhất định', 'Each kind of atom can give out just certain colours'), q('Số phím có hạn, nên số màu có hạn.', 'A limited set of keys, a limited set of colours.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đàn piano nào cũng cùng một dãy phím. Còn mỗi nguyên tố là một cây đàn khác hẳn.', 'The picture breaks at one point: all pianos share the same keys. Each element is a quite different instrument.'),
            { svg: figA2, alt: q('Phím đàn piano.', 'Piano keys.') }),
          {
            id: 'p12sp-a3', type: 'open', kind: 'explain',
            prompt: q('Em con xem phim khoa học rồi nói: “Xạo! Chưa ai tới ngôi sao đó mà dám nói nó có sắt.” Con trả lời em sao?', 'After a science film your little brother says, “Liars! Nobody has been to that star, so how can they say it has iron?” How do you answer?'),
            figure: { svg: figA3, alt: q('Một ngôi sao.', 'A star.') },
            points: [
              q('Khen em biết nghi ngờ, đòi bằng chứng.', 'Praise him for doubting and asking for proof.'),
              q('Giải thích: sắt có bộ vạch riêng, thấy đúng bộ vạch ấy trong ánh sáng sao.', 'Explain: iron has its own set of lines, and that very set shows in the star’s light.'),
              q('Cho em tự thử: soi vài loại đèn qua đĩa CD.', 'Let him try: look at several lamps in a CD.')
            ],
            model: q('Em hỏi hay đó, đừng tin liền là đúng rồi. Mỗi chất khi nóng phát ra một bộ vạch màu riêng, như vân tay vậy. Người ta nung sắt ở đây, ghi lại vạch, rồi thấy y chang bộ vạch đó trong ánh sáng ngôi sao. Lấy cái đĩa CD cũ đi, chị em mình soi thử mấy cái đèn trong nhà.', 'Good question; never just believe it. Each substance gives its own set of coloured lines when hot, like a fingerprint. People heat iron here, note its lines, then find the very same set in the star’s light. Fetch an old CD and let us check the lamps at home.'),
            explain: q('Một vạch trùng có thể là tình cờ. Hàng trăm vạch cùng trùng, đúng chỗ và đúng độ mạnh, thì không.', 'One matching line could be chance. Hundreds, all in the right place and strength, could not.')
          }
        ],
        mission: q('Làm hộp quang phổ: hộp giày, một khe hẹp ở đầu này, mảnh đĩa CD đặt nghiêng ở đầu kia, khoét lỗ nhìn. Vẽ lại quang phổ của ba loại đèn trong nhà. Không chĩa về phía Mặt Trời.', 'Build a spectrum box: a shoebox, a narrow slit at one end, a piece of CD tilted at the other, and a peephole. Draw the spectra of three lamps at home. Do not point it at the Sun.')
      },
      review: {
        cards: [
          { id: 'p12sp-r1', front: q('Vì sao khí loãng chỉ phát vài màu?', 'Why does a thin gas give just a few colours?'), back: q('Electron chỉ có vài mức năng lượng.', 'Its electrons have just a few energy levels.') },
          { id: 'p12sp-r2', front: q('Năng lượng photon phát ra bằng gì?', 'What does the photon’s energy equal?'), back: q('Khoảng cách giữa hai mức.', 'The gap between the two levels.') },
          { id: 'p12sp-r3', front: q('Vạch tối sinh ra khi nào?', 'When do dark lines appear?'), back: q('Khí nguội hơn chắn trước nguồn sáng.', 'When cooler gas stands in front of the source.') },
          { id: 'p12sp-r4', front: q('Helium được thấy lần đầu ở đâu?', 'Where was helium first seen?'), back: q('Trong ánh sáng Mặt Trời, năm 1868.', 'In sunlight, in 1868.') },
          { id: 'p12sp-r5', front: q('Vạch dời về đỏ cho biết gì?', 'What does a shift to red tell us?'), back: q('Nguồn sáng đang đi xa.', 'The source is moving away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
