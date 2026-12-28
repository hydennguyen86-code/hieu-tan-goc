/* Lesson: c10-entropy — Entropy và năng lượng tự do Gibbs (Chuyên đề Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-entropy/spread-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GAS = '#7dd3fc';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function some(list, r, c) { return list.map(function (p) { return ball(p[0], p[1], r, c); }).join(''); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function fire(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 20) + ',' + y + ' ' + (x + 11) + ',' + (y + 17) + ' Q' + x + ',' + (y + 26) + ' ' + (x - 11) + ',' + (y + 17) + ' Q' + (x - 20) + ',' + y + ' ' + x + ',' + (y - 24) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>'; }
  function thermo(x, hot) { return rect(x - 7, 26, 14, 56, '#fff', 7) + ball(x, 88, 11, hot ? RD : BL) + path('M' + x + ',84 V' + (hot ? 38 : 70), hot ? RD : BL, 6); }
  function glass(x, inner) { return '<path d="M' + (x - 22) + ',36 L' + (x - 17) + ',100 H' + (x + 17) + ' L' + (x + 22) + ',36 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + inner; }
  var SOLID = [[-12, -12], [0, -12], [12, -12], [-12, 0], [0, 0], [12, 0], [-12, 12], [0, 12], [12, 12]];
  function solid(x, y) { return some(SOLID.map(function (d) { return [x + d[0], y + d[1]]; }), 6, GAS); }
  function band(x, flat) { return flat ? '<ellipse cx="' + x + '" cy="64" rx="34" ry="8" fill="none" stroke="#b45309" stroke-width="6"/>' : '<circle cx="' + x + '" cy="64" r="17" fill="none" stroke="#b45309" stroke-width="7"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(band(80, true) + sep(126) + band(158, false) + sep(190) + '<path d="M206,64 Q218,50 228,58 Q238,50 250,64 Q228,86 206,64 Z" fill="#fb7185" stroke="' + INK + '" stroke-width="3"/>' + path('M206,64 H250', INK, 3) + sep(266) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWays = card(solid(68, 64) + sep(98) + some([[122, 38], [150, 52], [124, 70], [160, 84], [136, 96], [168, 34]], 6, GAS) + sep(188) + arr(204, 236, 64, INK) + sep(252) + big(286, 82, 'S', GN, 46), 126);
  var figStates = centred(solid(66, 64) + sep(94) + some([[112, 82], [126, 72], [140, 84], [118, 96], [133, 97], [150, 95]], 6, GAS) + sep(168) + some([[188, 36], [222, 52], [192, 78], [226, 94]], 6, GAS), 60);
  var figGas = centred(rect(48, 50, 40, 30, '#cbd5e1', 4) + arr(98, 122, 64, INK) + rect(132, 72, 30, 22, '#f8fafc', 4) + some([[136, 48], [158, 36], [174, 56]], 7, GAS) + sep(194) + big(224, 80, 'S', GN, 42) + path('M264,86 V44 M255,55 L264,43 L273,55', GN, 5), 39);

  /* learning part 2 */
  var figPushes = card(fire(72, 62) + arr(92, 116, 62, GN) + sep(132) + some([[152, 48], [152, 78], [166, 63]], 6, GAS) + arr(178, 202, 63, GN) + sep(218) + tick(250, 62), 126);
  var figGibbs = centred(big(174, 78, 'ΔG = ΔH − TΔS', INK, 34), 26);
  var figHot = centred(thermo(66, false) + fire(108, 62) + sep(140) + thermo(170, true) + some([[202, 40], [226, 54], [204, 72], [230, 88]], 6, GAS), 55);

  /* where you meet it */
  var figBand = centred(path('M46,52 H118 M46,64 H118 M46,76 H118', '#b45309', 5) + sep(134) + arr(148, 170, 64, INK) + sep(184) + path('M206,46 Q246,34 236,60 Q226,84 208,70 Q196,56 226,52 Q256,52 244,82 Q230,98 212,88', '#b45309', 5), 53);
  var figSalt = centred(glass(74, solid(74, 82)) + sep(110) + glass(146, some([[136, 50], [156, 60], [138, 74], [154, 88], [140, 92]], 5, GAS)) + sep(182) + thermo(206, false), 66);

  /* questions */
  var figC1 = card(glass(74, path('M56,70 H92', BL, 3) + some([[66, 56], [80, 48], [74, 62]], 5, '#fff')) + sep(110) + thermo(136, false) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M46,98 L58,50 L82,38 L106,58 L112,98 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(130) + '<circle cx="164" cy="64" r="20" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M164,53 V64 H172', INK, 4) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(rect(46, 46, 36, 22, '#fca5a5', 3) + rect(62, 74, 40, 20, '#86efac', 3) + rect(92, 36, 22, 30, '#fde68a', 3) + sep(130) + rect(148, 38, 44, 18, '#fca5a5', 3) + rect(148, 58, 44, 18, '#86efac', 3) + rect(148, 78, 44, 18, '#fde68a', 3) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rect(48, 26, 48, 76, '#e0f2fe', 5) + path('M48,54 H96', INK, 3) + sep(112) + '<path d="M142,40 Q160,66 153,80 Q142,92 131,80 Q124,66 142,40 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + sep(174) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ball(76, 78, 19, 'none') + '<path d="M62,42 L70,32 H84 L92,42 L77,58 Z" fill="#a5f3fc" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(112) + path('M132,48 H184 M132,64 H184 M132,80 H184', '#475569', 6) + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(thermo(72, true) + sep(102) + fire(132, 62) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(46, 34, 96, 60, '#fff', 5) + path('M94,34 V94', INK, 3) + some([[60, 50], [78, 74], [62, 80], [110, 52], [126, 76]], 6, GAS) + sep(160) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M52,48 H102 L96,102 H58 Z" fill="#86efac" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + rect(48, 38, 58, 10, '#16a34a', 3) + sep(124) + rect(140, 48, 24, 32, '#fff', 2) + '<path d="M178,44 H190 V54 Q196,60 196,68 V92 H172 V68 Q172,60 178,54 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(rect(48, 36, 34, 48, '#fff', 4) + rect(62, 42, 34, 48, '#fff', 4) + rect(76, 48, 34, 48, '#fff', 4) + '<path d="M93,60 L102,72 L93,84 L84,72 Z" fill="' + RD + '"/>' + sep(128) + path('M178,46 Q146,40 146,66 M138,56 L146,68 L155,57 M150,86 Q184,92 184,66 M176,76 L184,64 L193,75', INK, 5) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(48, 42, 44, 58, '#c4b5fd', 5) + path('M60,64 H80 M60,78 H80', INK, 4) + sep(110) + path('M126,52 Q136,42 146,52 Q156,62 166,52 M126,70 Q136,60 146,70 Q156,80 166,70 M126,88 Q136,78 146,88 Q156,98 166,88', BL, 5) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(solid(64, 64) + arr(88, 110, 64, INK) + some([[128, 38], [152, 54], [128, 74], [154, 92]], 6, GAS) + sep(174) + big(230, 76, 'ΔG < 0', INK, 24) + sep(288) + tick(318, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-entropy',
    version: 1,
    minutes: 45,
    summary: q('Entropy S đo số cách các hạt sắp xếp. Phản ứng tự chạy khi ΔG = ΔH − TΔS âm: nhờ toả nhiệt, nhờ bừa thêm, hoặc cả hai.', 'Entropy S counts the ways particles can be arranged. A reaction runs by itself when ΔG = ΔH − TΔS is negative.'),
    terms: [q('entropy', 'entropy'), q('năng lượng tự do Gibbs', 'Gibbs free energy'), q('tự diễn biến', 'spontaneous'), q('biến thiên enthalpy', 'enthalpy change')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Hải - Dạy Hóa Online', verified: '2026-12-27', title: q('Chuyên đề Hoá 10, Bài 4: Entropy và năng lượng tự do Gibbs', 'Grade 10 special topic: entropy and Gibbs energy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Fl27zBqdHGE' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Entropy là gì? (tiếng Anh)', 'What is entropy?'), url: 'https://www.youtube.com/watch?v=YM-uykVfq_E' }
    ],
    steps: {
      hook: {
        scenario: q('Kéo căng nhanh một sợi dây thun rồi chạm lên môi: thấy hơi ấm. Cho nó co lại rồi chạm môi: thấy mát. Dây vừa tự co, vừa lấy nhiệt.', 'Stretch a rubber band fast and touch it to your lip: a little warm. Let it shrink and touch again: cool. It pulls back by itself while taking in heat.'),
        prompt: q('Cái gì kéo dây thun co lại?', 'What pulls the band back?'),
        figure: { svg: figHook, alt: q('Dây căng, dây co, đôi môi.', 'A stretched band, a slack band, lips.') },
        options: [
          { text: q('Không khí ép hai đầu dây lại', 'Air squeezes both ends in') },
          { text: q('Phân tử dây muốn rối trở lại', 'Its molecules tangle up again') },
          { text: q('Hơi lạnh làm cho dây rút ngắn', 'The cold makes it shorten') }
        ],
        answer: 2,
        reveal: q('Dây thun là những sợi phân tử dài. Kéo căng thì chúng phải nằm thẳng hàng, rất ít cách xếp. Buông ra, chúng ngọ nguậy và rối lại, vì có vô số cách rối. Chẳng ai ra lệnh cả, chỉ là rối dễ gặp hơn thẳng. Lúc rối lại, dây lấy chút nhiệt từ môi con.', 'A band is made of long molecules. Stretched, they must line up, with few ways to do so. Let go and they wriggle into a tangle, since there are countless ways to be tangled. Nobody orders it: tangled is just likelier. As it tangles, the band takes a little heat from your lip.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-entropy/spread-lab',
        tasks: [
          { id: 'c10en-t1', auto: true, text: q('Mở Bừa thêm hay gọn lại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Jumbled or tidier. Get 4 cases right on the first guess.') },
          { id: 'c10en-t2', auto: true, text: q('Mở Có tự chạy không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it run by itself. Get 4 cases right on the first guess.') },
          { id: 'c10en-t3', auto: false, text: q('Thử với dây thun to, còn mới: kéo nhanh, chạm môi trên; thả từ từ, chạm lại. Đừng bắn vào mặt. Làm xong thì đánh dấu.', 'Try a wide new rubber band: stretch fast, touch your lip; let it back slowly, touch again. Never flick it at a face. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đếm số cách', 'Counting the ways'), items: [
              { svg: figWays, alt: q('Hạt xếp ngay ngắn, hạt tung toé, chữ S.', 'Neat particles, scattered particles, the letter S.'), text: q('**Entropy S** cho biết các hạt có **bao nhiêu cách sắp xếp**. Càng nhiều cách, S càng lớn.', '**Entropy S** tells **how many ways** particles can be arranged. More ways, bigger S.') },
              { svg: figStates, alt: q('Rắn, lỏng, khí.', 'Solid, liquid, gas.'), text: q('**Rắn** đứng hàng nên S nhỏ. **Lỏng** lớn hơn. **Khí** bay khắp nơi, S **lớn nhất**.', 'A **solid** stands in rows: small S. A **liquid** has more. A **gas** roams freely: **largest** S.') },
              { svg: figGas, alt: q('Chất rắn tách ra, có khí bay lên.', 'A solid splits and gas rises.'), text: q('Phản ứng **sinh ra khí** thì thường **ΔS dương**. Khí **mất bớt** thì ΔS âm.', 'A reaction that **makes gas** usually has **positive ΔS**. When gas is **used up**, ΔS is negative.') }
          ] },
          { type: 'check', question: mc('c10en-c1', 'explain',
            q('Trộn giấm với baking soda: cốc lạnh đi, tức là phản ứng đang hút nhiệt. Vậy cái gì kéo nó tự chạy ào ào?', 'Mix vinegar and baking soda: the cup turns cold, so the reaction takes in heat. What pulls it along so briskly?'),
            [
              [q('Cốc lạnh nên hai chất phải ép sát vào nhau cho ấm', 'The cold cup makes them huddle together to keep warm'), q('Hạt có biết lạnh mà ôm nhau không?', 'Do particles feel cold and huddle?')],
              [q('Khí thoát ra, các hạt có thêm rất nhiều chỗ để đi', 'Gas escapes, and its particles have far more room'), q('Khí tự do hơn hẳn nước và chất rắn.', 'Gas is far freer than liquid or solid.'), true],
              [q('Giấm nặng hơn nên đè cho bột phải tan', 'Vinegar is heavier and squashes the powder'), q('Đè bột bằng nước lã nặng thì có sủi không?', 'Would heavy plain water make it fizz?')],
              [q('Có người khuấy nên phản ứng mới chạy', 'Someone stirred it, so it ran'), q('Không khuấy thì nó có sủi không?', 'Does it fizz without stirring?')]
            ],
            q('Vì vậy đừng trộn hai thứ này trong chai đậy kín. Khí không có lối ra sẽ làm chai nổ.', 'So never mix these two in a closed bottle. Gas with no way out can burst it.'),
            { svg: figC1, alt: q('Cốc sủi bọt và nhiệt kế xuống thấp.', 'A fizzing cup and a low thermometer.') }) },
          { type: 'chain', title: q('Hai lực đẩy', 'Two pushes'), items: [
              { svg: figPushes, alt: q('Ngọn lửa đẩy, hạt tản ra đẩy.', 'A flame pushes, spreading particles push.'), text: q('Phản ứng được đẩy bởi hai thứ: **toả nhiệt** (ΔH âm) và **bừa thêm** (ΔS dương).', 'Two things push a reaction: **giving out heat** (negative ΔH) and **more jumble** (positive ΔS).') },
              { svg: figGibbs, alt: q('Công thức năng lượng tự do Gibbs.', 'The Gibbs free energy formula.'), text: q('Gộp hai lực lại: **ΔG = ΔH − TΔS**. **ΔG âm** thì phản ứng **tự chạy được**.', 'Add both pushes: **ΔG = ΔH − TΔS**. If **ΔG is negative**, the reaction **can run by itself**.') },
              { svg: figHot, alt: q('Lạnh thì nhiệt quyết, nóng thì độ bừa quyết.', 'Cold: heat decides. Hot: jumble decides.'), text: q('T nhân với ΔS. **Lạnh** thì ΔH quyết định. **Càng nóng**, phần **bừa** càng nặng kí.', 'T multiplies ΔS. When **cold**, ΔH decides. The **hotter** it gets, the more the **jumble** counts.') }
          ] },
          { type: 'check', question: mc('c10en-c2', 'predict',
            q('Đá vôi nằm trên núi hàng triệu năm vẫn y nguyên. Tách nó thành vôi sống và khí CO₂ thì cần nhiệt. Muốn có vôi, người ta làm gì?', 'Limestone sits on hills for millions of years unchanged. Splitting it into quicklime and CO₂ takes heat. How do people make lime?'),
            [
              [q('Để thật lâu, thế nào rồi nó cũng tách', 'Wait long enough and it will split'), q('Hàng triệu năm chưa đủ lâu sao?', 'Are millions of years not long enough?')],
              [q('Làm thật lạnh cho đá nứt ra thành vôi', 'Chill it until it cracks into lime'), q('Đá nứt ra thì chất bên trong có đổi không?', 'Does cracked rock become a new substance?')],
              [q('Nung thật nóng cho phần khí thắng thế', 'Roast it very hot so the gas side wins'), q('Càng nóng, phần bừa càng nặng kí.', 'The hotter it is, the more jumble counts.'), true],
              [q('Nghiền mịn thành bột là có ngay vôi', 'Grind it to powder and that is lime'), q('Bột đá vôi có sủi nóng khi gặp nước không?', 'Does limestone powder boil up in water?')]
            ],
            q('Lò vôi nung tới chừng 900 °C. Khí lò có CO₂ và CO rất độc, nên không ai được ngủ cạnh lò.', 'Lime kilns reach about 900 °C. Their gas holds CO₂ and deadly CO, so nobody should sleep beside one.'),
            { svg: figC2, alt: q('Tảng đá vôi và đồng hồ.', 'A block of limestone and a clock.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBand, alt: q('Sợi thẳng hàng rồi rối lại.', 'Straight strands, then a tangle.'), text: q('**Dây thun**, cao su lốp xe co lại nhờ entropy. **Hơ nóng**, dây đang căng còn co **mạnh hơn**.', '**Rubber bands** and tyres spring back through entropy. **Warmed**, a stretched band pulls **harder**.') },
              { svg: figSalt, alt: q('Muối tan ra khắp cốc, nhiệt kế hạ.', 'Salt spreads through a glass, the thermometer dips.'), text: q('**Muối ăn** tan làm nước **lạnh đi chút xíu**, vậy mà vẫn tan: hạt được **toả khắp cốc**.', '**Table salt** cools water **very slightly**, yet it still dissolves: its particles **spread through the glass**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Chữ “bừa” ở đây chỉ là cách nói. Entropy thật ra đếm số cách các hạt chia nhau chỗ và năng lượng.', '“Jumble” is just a way of speaking. Entropy really counts how particles can share out places and energy.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Gọn thành bừa, ΔG âm thì tự chạy.', 'Tidy to jumbled; negative ΔG runs.') },
        keyPoints: [
          { svg: figStates, alt: q('Khí có S lớn nhất.', 'Gas has the largest S.'), text: q('Rồi tới lỏng, nhỏ nhất là rắn.', 'Then liquid, with solid the smallest.') },
          { svg: figGibbs, alt: q('ΔG âm thì tự chạy được.', 'Negative ΔG: it can run.'), text: q('Nhưng có thể chạy rất chậm.', 'But it may be very slow.') },
          { svg: figHot, alt: q('Càng nóng, ΔS càng nặng kí.', 'Hotter: ΔS counts more.'), text: q('Vì T nhân với ΔS.', 'Because T multiplies ΔS.') }
        ],
        links: [
          { lesson: 'c10-enthalpy', note: q('ΔH ở bài đó mới là một nửa câu chuyện. Nửa còn lại là entropy.', 'ΔH from that lesson was half the story. Entropy is the other half.') },
          { lesson: 'c10-rate', note: q('ΔG nói có chạy được không. Nhanh hay chậm thì phải hỏi năng lượng hoạt hoá.', 'ΔG says whether it can run. How fast is a matter of activation energy.') }
        ]
      },
      practice: {
        questions: [
          mc('c10en-p1', 'find-error',
            q('Một bạn viết: “Mình dọn phòng gọn gàng, tức là bừa bộn tự giảm. Vậy luật entropy sai rồi.” Bạn ấy quên gì?', 'A classmate writes: “I tidied my room, so the jumble went down by itself. The entropy law is wrong.” What was forgotten?'),
            [
              [q('Căn phòng nhỏ quá nên luật không áp dụng', 'The room is too small for the law to apply'), q('Luật này có cần căn phòng to không?', 'Does the law need a big room?')],
              [q('Dọn xong thì phòng vẫn y như lúc chưa dọn', 'A tidied room is just like an untidy one'), q('Con tìm đồ lúc nào dễ hơn?', 'When is it easier to find things?')],
              [q('Entropy chỉ có ở trong ống nghiệm thôi', 'Entropy exists just inside test tubes'), q('Đường tan trong ly trà có tính không?', 'Does sugar in tea not count?')],
              [q('Bạn tốn sức và toả nhiệt ra xung quanh', 'The tidier worked and gave off heat'), q('Tính cả phần đó thì tổng vẫn tăng.', 'Count that too and the total still rises.'), true]
            ],
            q('Một góc gọn lại được, miễn là chỗ khác bừa thêm nhiều hơn. Cơ thể con lớn lên cũng nhờ vậy: ăn vào, rồi toả nhiệt ra.', 'One corner can get tidier as long as elsewhere gets more jumbled. Your body grows that way too: food in, heat out.'),
            { svg: figP1, alt: q('Đồ bừa bộn và đồ xếp chồng.', 'Scattered things and stacked things.') }),
          mc('c10en-p2', 'what-if',
            q('Ly nước 0 °C trong ngăn đá đang đông dần. Nếu tủ hỏng, không lấy nhiệt của nước đi được nữa, thì sao?', 'A glass of water at 0 °C is slowly freezing. What if the freezer breaks and can no longer take heat from it?'),
            [
              [q('Nước đông nhanh hơn vì không ai quấy rầy', 'It freezes faster, left in peace'), q('Khi đông, nước toả nhiệt hay hút nhiệt?', 'Does freezing water give heat out or take it in?')],
              [q('Nước sôi lên ngay ở trong ngăn đá', 'It starts to boil inside the freezer'), q('Có gì đun nó tới 100 °C không?', 'Is anything heating it to 100 °C?')],
              [q('Nước dừng lại, không đông thêm nữa', 'It stops, and no more of it freezes'), q('Nhiệt không đi đâu được thì đá không thành thêm.', 'With nowhere for the heat to go, no more ice forms.'), true],
              [q('Nước biến hết thành hơi rồi bay mất', 'It all turns to steam and drifts off'), q('Từ 0 °C mà bay hết thì cần thêm gì?', 'What would it need to boil off from 0 °C?')]
            ],
            q('Nước đông thì gọn lại, nên phải trả bằng cách xả nhiệt ra ngoài. Sau lưng tủ lạnh ấm là vì vậy.', 'Freezing makes water tidier, so it must pay by giving heat away. That is why the back of a fridge is warm.'),
            { svg: figP2, alt: q('Tủ lạnh và giọt nước.', 'A fridge and a drop of water.') }),
          mc('c10en-p3', 'explain',
            q('Ở nhiệt độ phòng, kim cương hoá thành than chì có ΔG âm. Sao viên kim cương trên nhẫn của bà mãi vẫn là kim cương?', 'At room temperature diamond turning into graphite has a negative ΔG. Why is the diamond in Grandma’s ring still a diamond?'),
            [
              [q('Bà lau nhẫn mỗi ngày nên nó không kịp biến đổi gì', 'Grandma wipes the ring daily, so it never gets a chance'), q('Nhẫn cất trong tủ kính có thành than chì không?', 'Does a ring in a glass case turn to graphite?')],
              [q('Phải bẻ rất nhiều liên kết bền trước, nên chậm vô cùng', 'Many strong bonds must break first, so it is hugely slow'), q('ΔG nói có chạy được không, không nói nhanh hay chậm.', 'ΔG says whether it can go, not how fast.'), true],
              [q('Vàng ở quanh viên đá đã giữ chặt từng nguyên tử carbon lại', 'The gold around the stone holds each carbon atom in place'), q('Kim cương rời, không gắn vàng, thì sao?', 'What about a loose stone with no gold?')],
              [q('ΔG âm nghĩa là phản ứng ấy không bao giờ xảy ra được đâu', 'A negative ΔG means that such a reaction can never take place'), q('ΔG âm hay dương thì mới tự chạy?', 'Which sign lets a reaction run by itself?')]
            ],
            q('Tờ giấy trong không khí cũng vậy: nó cháy được, nhưng phải có que diêm mồi. Tự chạy được không có nghĩa là chạy ngay.', 'Paper in air is the same: it can burn, yet it needs a match. Able to run does not mean running now.'),
            { svg: figP3, alt: q('Nhẫn kim cương và các lớp than chì.', 'A diamond ring and layers of graphite.') }),
          {
            id: 'c10en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một phản ứng cần 180 kJ nhiệt. Mỗi K gánh được 0,2 kJ nhờ phần bừa thêm. Từ mấy K thì gánh đủ?', 'A reaction needs 180 kJ of heat. Each K covers 0.2 kJ thanks to the added jumble. From how many K is it all covered?'),
            figure: { svg: figP4, alt: q('Nhiệt kế và ngọn lửa.', 'A thermometer and a flame.') },
            answer: 900, tolerance: 0, unit: q('K', 'K'),
            commonErrors: [
              { value: 36, feedback: q('Con nhân rồi. 36 K còn lạnh hơn cả Bắc Cực, có hợp lí không?', 'You multiplied. 36 K is far colder than the Arctic: does that fit?') },
              { value: 627, feedback: q('Con đổi sang °C mất rồi. Đề hỏi theo đơn vị nào?', 'You changed to °C. Which unit does the question ask for?') }
            ],
            wrongFeedback: q('Cần bao nhiêu lần 0,2 để đủ 180?', 'How many lots of 0.2 make 180?'),
            hint: q('180 : 0,2.', '180 : 0.2.'),
            explain: q('180 : 0,2 = 900 (K). Nóng hơn mức đó thì TΔS lớn hơn ΔH, ΔG thành âm, phản ứng tự chạy.', '180 : 0.2 = 900 (K). Hotter than that, TΔS beats ΔH, ΔG turns negative and the reaction runs.')
          },
          {
            id: 'c10en-p5', type: 'order', kind: 'predict',
            prompt: q('Cùng một thìa nước. Xếp từ lúc gọn nhất tới lúc bừa nhất.', 'The same spoonful of water. Order it from tidiest to most jumbled.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đá trong ngăn đông', 'Ice in the freezer') },
              { text: q('Nước lạnh trong tủ mát', 'Cold water in the fridge') },
              { text: q('Nước nóng trong ấm', 'Hot water in a kettle') },
              { text: q('Hơi nước trong không khí', 'Water vapour in the air') }
            ],
            wrongFeedback: q('Lúc nào hạt nằm yên một chỗ?', 'When do particles stay in place?'),
            hint: q('Đá, nước lạnh, nước nóng, hơi.', 'Ice, cold, hot, vapour.'),
            explain: q('Nóng hơn thì hạt chạy lung tung hơn. Nhưng bước nhảy lớn nhất là khi thành hơi.', 'Hotter particles dash about more. Yet the biggest jump comes on turning to vapour.')
          },
          mc('c10en-p6', 'compute',
            q('Hộp có hai ngăn. Mỗi hạt ở ngăn nào cũng được. 5 hạt thì có mấy cách nằm?', 'A box has two halves. Each particle may sit in either. How many arrangements do 5 particles have?'),
            [
              [q('32', '32'), q('Mỗi hạt nhân đôi số cách: 2 × 2 × 2 × 2 × 2.', 'Each one doubles the ways: 2 × 2 × 2 × 2 × 2.'), true],
              [q('10', '10'), q('Thêm một hạt thì số cách cộng 2 hay nhân 2?', 'Does one more particle add 2 ways or double them?')],
              [q('25', '25'), q('Mỗi hạt có mấy chỗ để chọn?', 'How many places can each one choose?')],
              [q('7', '7'), q('Con thử đếm với 2 hạt trước xem?', 'Will you try with 2 particles first?')]
            ],
            q('Cả 5 hạt dồn về một ngăn bên trái chỉ có 1 cách. Với hàng tỉ tỉ hạt khí, chuyện ấy coi như không bao giờ gặp.', 'All 5 crowding into the left half is just 1 way. With trillions of gas particles you may as well say never.'),
            { svg: figP6, alt: q('Hộp hai ngăn và năm hạt.', 'A two-part box with five particles.') })
        ]
      },
      apply: {
        intro: q('Túi rác nhà mình, bộ bài mới, và gói bột của người lạ.', 'Our rubbish bag, a new pack of cards, and a stranger’s powder.'),
        questions: [
          mc('c10en-a1', 'real-world',
            q('Nhà con bỏ chung giấy, chai nhựa và cơm thừa vào một túi. Ba bảo: “Để nhà máy tách sau cũng được.” Con nói gì?', 'Your family puts paper, bottles and leftovers in one bag. Dad says: “The plant can sort it later.” What do you say?'),
            [
              [q('Mình tách ngay từ đầu, vì trộn thì dễ mà gỡ ra thì tốn công lắm', 'Let us sort it now: mixing is easy, but undoing it costs a lot'), q('Giấy dính canh thì khó mà tái chế được nữa.', 'Soup-soaked paper is hard to recycle.'), true],
              [q('Ba nói đúng, vì để lâu ở trong túi thì từng loại sẽ tự gom lại với nhau', 'You are right: left in the bag long enough, each kind will gather by itself'), q('Con có thấy túi rác nào tự xếp gọn chưa?', 'Have you seen a bag of rubbish tidy itself?')],
              [q('Cứ lắc túi thật mạnh vài lần thì giấy với chai sẽ rời nhau ra', 'Shake the bag hard a few times and the paper and bottles part'), q('Lắc thì trộn đều hơn hay gọn hơn?', 'Does shaking mix things more, or less?')],
              [q('Đốt cả túi ngoài sân là nhanh gọn nhất, khỏi cần ai phải tách', 'Burn the whole bag in the yard: that is quickest and nobody sorts'), q('Khói nhựa cháy có gì trong đó?', 'What is in the smoke of burning plastic?')]
            ],
            q('Rửa sơ chai, để giấy riêng cho khô, cơm thừa thì ủ phân. Mất chừng một phút, mà nhà máy đỡ được cả dây chuyền tách.', 'Rinse bottles, keep paper dry, compost leftovers. It takes a minute and spares the plant a whole sorting line.'),
            { svg: figA1, alt: q('Thùng rác, tờ giấy và chai nhựa.', 'A bin, a sheet of paper and a bottle.') }),
          mc('c10en-a2', 'connect',
            q('Bộ bài mới mua xếp đúng thứ tự. Xáo vài lần là lộn xộn, mà xáo cả đời cũng chẳng về lại như cũ. Giống ý nào?', 'A new pack of cards comes in order. A few shuffles mix it up, and a lifetime of shuffling never brings the order back. Which idea is that like?'),
            [
              [q('Cần nhiệt thì phải nung nóng', 'What needs heat must be roasted'), q('Có ai đun nóng bộ bài không?', 'Did anyone heat the cards?')],
              [q('Tự chạy được mà vẫn chậm', 'Able to run, yet slow'), q('Xáo vài lần đã lộn xộn, vậy có chậm không?', 'A few shuffles did it: is that slow?')],
              [q('Bẻ liên kết thì tốn nhiệt', 'Breaking bonds costs heat'), q('Lá bài có dính nhau không?', 'Were the cards stuck together?')],
              [q('Kiểu lộn xộn nhiều hơn hẳn', 'Jumbled ways are far more'), q('Chỉ một kiểu là đúng thứ tự, còn lại đều lộn xộn.', 'Just one order is neat; all the rest are jumbled.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bài nằm yên nếu không ai xáo, còn các hạt thì tự xáo lẫn nhau không nghỉ.', 'The picture breaks at one point: cards lie still unless shuffled, while particles shuffle themselves without rest.'),
            { svg: figA2, alt: q('Bộ bài và hai mũi tên xoay vòng.', 'A pack of cards and two circling arrows.') }),
          {
            id: 'c10en-a3', type: 'open', kind: 'explain',
            prompt: q('Mùa hạn mặn, có người bán bột: “Rắc vào là muối tự rời khỏi nước, khỏi cần điện hay nắng.” Con nói gì với bà?', 'In a salty dry season someone sells a powder: “Sprinkle it and salt leaves the water, no power or sun needed.” What do you tell Grandma?'),
            figure: { svg: figA3, alt: q('Gói bột và nước mặn.', 'A packet of powder and salty water.') },
            points: [
              q('Muối tan vào nước thì tự chạy, tách ra thì không.', 'Salt dissolves by itself; it does not leave by itself.'),
              q('Muốn tách phải tốn năng lượng.', 'Parting them costs energy.'),
              q('Rắc thêm bột, nước còn thêm chất lạ.', 'Added powder just puts more stuff in.')
            ],
            model: q('Con nói bà ơi, muối tan ra thì dễ, còn muốn gỡ nó ra lại thì phải tốn sức: nấu lên hứng hơi, hoặc bơm ép qua màng lọc. Chẳng có bột nào làm không công. Rắc vào nước còn thêm chất lạ. Bà đừng mua, mình hứng nước mưa hoặc lấy nước xã cấp.', 'I would say salt dissolves easily, but getting it out takes work: boil and catch the steam, or pump it through a filter. No powder does that for free, and it adds something strange. Do not buy it, Grandma. Let us use rainwater or the commune’s supply.'),
            explain: q('Máy lọc nước mặn vẫn có thật, nhưng máy nào cũng ăn điện. Nghe “không tốn gì cả” là phải hỏi lại ngay.', 'Real desalting machines exist, but all of them use power. When you hear “it costs nothing”, start asking questions.')
          }
        ],
        mission: q('Nhỏ một giọt màu thực phẩm vào ly nước, đừng khuấy. Mười phút xem một lần. Có lần nào màu tự gom lại không?', 'Put a drop of food colouring in still water. Look every ten minutes. Does the colour ever gather back?')
      },
      review: {
        cards: [
          { id: 'c10en-r1', front: q('Entropy S đo cái gì?', 'What does entropy S measure?'), back: q('Số cách các hạt có thể sắp xếp.', 'How many ways particles can be arranged.') },
          { id: 'c10en-r2', front: q('Rắn, lỏng, khí: S của ai lớn nhất?', 'Solid, liquid, gas: whose S is largest?'), back: q('Của khí.', 'The gas.') },
          { id: 'c10en-r3', front: q('Công thức năng lượng tự do Gibbs?', 'What is the Gibbs formula?'), back: q('ΔG = ΔH − TΔS.', 'ΔG = ΔH − TΔS.') },
          { id: 'c10en-r4', front: q('Khi nào phản ứng tự chạy được?', 'When can a reaction run by itself?'), back: q('Khi ΔG âm.', 'When ΔG is negative.') },
          { id: 'c10en-r5', front: q('ΔG âm có phải là phản ứng nhanh không?', 'Does negative ΔG mean fast?'), back: q('Không. Kim cương thành than chì chậm vô cùng.', 'No. Diamond to graphite is hugely slow.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
