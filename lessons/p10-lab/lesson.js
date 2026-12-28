/* Lesson: p10-lab — An toàn trong phòng thực hành Vật lí (Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-lab/safe-meter'].model, D = M.draw;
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
  function cell(x, y) { return rect(x, y, 34, 18, '#fb923c', 3) + rect(x + 35, y + 5, 5, 8, INK, 1); }
  function meter(x, c) { return rect(x, 34, 40, 60, '#facc15', 6) + rect(x + 7, 41, 26, 16, c, 2) + ball(x + 20, 75, 9, '#fff'); }
  function bulb(x, y) { return ball(x, y, 12, '#fef08a'); }
  function bolt(x) { return '<path d="M' + x + ',34 L' + (x - 16) + ',68 H' + (x - 4) + ' L' + (x - 12) + ',96 L' + (x + 14) + ',58 H' + (x + 2) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(x) { return '<path d="M' + (x - 22) + ',64 Q' + x + ',42 ' + (x + 22) + ',64 Q' + x + ',86 ' + (x - 22) + ',64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 64, 7, '#1e293b'); }
  function person(x, c) { return ball(x, 42, 10, '#fed7aa') + rect(x - 12, 55, 24, 38, c || '#93c5fd', 8); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(meter(60, '#1e293b') + sep(116) + cell(132, 56) + sep(190) + big(296, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSeries = centred(path('M64,44 H176 V90 H64 Z', INK, 4) + cell(100, 81) + bulb(120, 44) + ball(176, 67, 15, '#93c5fd'), 73);
  var figParallel = centred(path('M64,60 H176 V92 H64 Z M90,60 V32 H150 V60', INK, 4) + cell(100, 83) + bulb(120, 60) + ball(120, 32, 13, '#86efac'), 80);
  var figRange = centred(ball(92, 64, 32, '#fff') + path('M92,64 L112,46', RD, 5) + path('M68,42 L62,36 M92,30 V24 M116,86 L122,92', INK, 4), 108);

  /* learning part 2 */
  var figHot = centred(rect(58, 50, 40, 44, '#cbd5e1', 4) + sep(116) + rect(132, 50, 40, 44, '#cbd5e1', 4) + path('M142,40 Q136,34 142,28 M160,40 Q154,34 160,28', RD, 4), 85);
  var figLaser = centred(rect(56, 56, 40, 16, '#475569', 3) + path('M98,64 H140', RD, 4) + eye(168), 77);
  var figGlass = centred('<path d="M66,34 L112,72 L102,84 L56,46 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/><path d="M112,98 Q104,104 112,110 Q120,104 112,98 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>', 114);

  /* learning part 3 */
  var figOff = centred(rect(60, 34, 34, 60, '#fff', 4) + path('M77,82 V52', RD, 8) + sep(112) + person(146, '#fca5a5'), 91);
  var figFire = centred(rect(64, 46, 26, 50, '#ef4444', 8) + path('M77,44 V34 H98', INK, 5) + sep(118) + '<path d="M148,40 Q134,64 148,84 Q162,64 148,40 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + path('M128,38 L168,90', RD, 6), 83);

  /* questions */
  var figC1 = card(path('M64,48 H176 V90 H64 Z', INK, 4) + cell(100, 81) + bulb(120, 48) + ball(176, 69, 14, '#86efac') + sep(208) + big(306, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 56, 36, 16, '#475569', 3) + path('M94,64 H128', RD, 4) + path('M122,86 L146,42', INK, 6) + sep(166) + big(284, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 52, 34, 22, '#1e293b', 8) + rect(102, 52, 34, 22, '#1e293b', 8) + path('M90,58 H102', INK, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP2 = card(ball(92, 64, 32, '#fff') + path('M92,64 L70,46', RD, 5) + sep(146) + big(272, 84, '?', RED, 54), 126);
  var figP3 = card(ball(80, 66, 20, '#fde047') + ball(80, 66, 12, '#f8fafc') + sep(118) + cell(134, 56) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figP4 = card(bulb(66, 46) + bulb(104, 46) + bulb(66, 84) + bulb(104, 84) + sep(134) + meter(150, '#bbf7d0') + sep(206) + big(304, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M54,88 Q92,20 130,88 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M92,86 L104,60', RD, 4) + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(rect(56, 42, 60, 46, '#e2e8f0', 4) + rect(63, 49, 32, 32, '#475569', 2) + sep(134) + bolt(162) + sep(190) + big(296, 84, '?', RED, 54), 126);
  var figA2 = card(path('M54,64 H142', '#64748b', 14) + ball(98, 64, 24, '#e0f2fe') + path('M98,64 L110,52', RD, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(cell(60, 58) + path('M58,67 H50 V34 H110 V67 H102', OR, 4) + sep(130) + big(266, 84, '?', RED, 54), 126);
  var figSummary = centred(meter(60, '#93c5fd') + sep(118) + bolt(148) + sep(176) + eye(214), 52);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-lab',
    version: 1,
    minutes: 45,
    summary: q('Ampe kế chen vào mạch, vôn kế kẹp hai bên. Thứ nguy hiểm thường không nhìn thấy: điện, đồ nóng, laser.', 'Ammeters go inside the loop, voltmeters across. The dangers are often unseen: electricity, heat, lasers.'),
    terms: [q('ampe kế', 'ammeter'), q('vôn kế', 'voltmeter'), q('đoản mạch', 'short circuit'), q('thang đo', 'range')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'OLM', verified: '2026-12-27', title: q('Các quy tắc an toàn trong phòng thực hành Vật lí', 'Safety rules in the physics lab (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PmbSpyezE4s' },
      { kind: 'video', lang: 'en', source: 'Ratchets And Wrenches', verified: '2026-12-27', title: q('Dùng đồng hồ vạn năng cho người mới (tiếng Anh)', 'How to use a multimeter for beginners'), url: 'https://www.youtube.com/watch?v=TdUK6RPdIrA' }
    ],
    steps: {
      hook: {
        scenario: q('Nhóm bạn muốn biết viên pin còn khoẻ không. Các bạn lấy ampe kế, chạm hai que vào hai đầu pin. “Tách” một cái, màn hình tắt ngóm.', 'A group wants to know whether a battery is still good. They take an ammeter and touch its probes to both ends. “Snap”, and the screen goes dark.'),
        prompt: q('Vì sao máy hỏng?', 'Why did the meter fail?'),
        figure: { svg: figHook, alt: q('Máy đo tắt màn hình và viên pin.', 'A dead meter and a battery.') },
        options: [
          { text: q('Viên pin đã quá cũ', 'The battery was too old') },
          { text: q('Các bạn cắm ngược hai que đo', 'They swapped the two probes') },
          { text: q('Máy ấy gần như chỉ là một đoạn dây', 'That meter is little more than a wire') }
        ],
        answer: 2,
        reveal: q('Ampe kế được làm để dòng chạy qua dễ dàng, nên nó gần như một đoạn dây. Chạm vào hai đầu pin là nối tắt viên pin: dòng vọt lên và cầu chì bên trong đứt. Muốn thử pin thì dùng vôn kế. Cắm ngược que chỉ làm hiện dấu trừ.', 'An ammeter is built to let current through easily, so it is almost a plain wire. Touching both ends shorts the battery: the current leaps and the fuse inside blows. To test a battery, use a voltmeter. Swapped probes just show a minus sign.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-lab/safe-meter',
        tasks: [
          { id: 'p10la-t1', auto: true, text: q('Mở Nối cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How to connect. Get 4 cases right on the first guess.') },
          { id: 'p10la-t2', auto: true, text: q('Mở Vặn thang nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which range. Get 4 cases right on the first guess.') },
          { id: 'p10la-t3', auto: false, text: q('Tìm dưới đáy một món đồ điện: nó ghi mấy V, mấy A? Đọc cho người nhà nghe rồi đánh dấu.', 'Look under an electrical item: how many V and A does it say? Read it to your family, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đo điện cho đúng', 'Measuring electricity right'), items: [
              { svg: figSeries, alt: q('Ampe kế màu xanh nằm trong vòng mạch cùng pin và bóng đèn.', 'The blue ammeter sits in the loop with the battery and bulb.'), text: q('**Ampe kế** gần như không cản dòng, nên phải **chen vào mạch**, có bóng đèn đi cùng. Không nối thẳng vào nguồn.', 'An **ammeter** hardly resists, so it goes **inside the loop** together with a bulb. Never connect it straight to a source.') },
              { svg: figParallel, alt: q('Vôn kế kẹp hai bên bóng đèn.', 'The voltmeter bridges the bulb.'), text: q('**Vôn kế** cản dòng rất mạnh, nên **kẹp song song** hai đầu thứ cần đo.', 'A **voltmeter** resists strongly, so it goes **in parallel**, across both ends of what you test.') },
              { svg: figRange, alt: q('Núm vặn thang đo.', 'A range knob.'), text: q('Chưa biết số cỡ nào thì để **thang lớn nhất** rồi vặn xuống. Xem kĩ **DC** hay **AC**, que đỏ vào cực dương.', 'Not sure of the size? Begin at the **largest range** and turn down. Check **DC** or **AC**; red goes to plus.') }
          ] },
          { type: 'check', question: mc('p10la-c1', 'predict',
            q('Mạch có pin và bóng đèn đang sáng. Bạn cầm nhầm vôn kế, đem chen vào giữa mạch. Đèn sẽ thế nào?', 'A battery is lighting a bulb. By mistake a friend puts a voltmeter inside the loop. What does the bulb do?'),
            [
              [q('Sáng hơn, vì có thêm một cái máy giúp sức', 'It gets brighter with a machine to help'), q('Vôn kế có phải là pin không?', 'Is a voltmeter a battery?')],
              [q('Tắt ngóm, vì dòng gần như không qua được', 'It goes out, as hardly any current gets by'), q('Vôn kế cản lớn tới mức gần như cắt đứt mạch.', 'A voltmeter resists so much that it all but cuts the loop.'), true],
              [q('Nổ ngay, vì hai thứ kị nhau', 'It bursts at once, as the two clash'), q('Dòng trong mạch lúc này lớn hơn hay nhỏ đi?', 'Is the current now larger or smaller?')],
              [q('Vẫn sáng y như lúc chưa có máy', 'It shines just as it did without the meter'), q('Dòng có phải đi xuyên qua máy không?', 'Must the current go through the meter?')]
            ],
            q('Nhầm chiều này thì không hỏng gì, chỉ mất công. Nhầm chiều kia, đem ampe kế kẹp hai đầu pin, mới là chuyện lớn.', 'This mix-up breaks nothing; it just wastes time. The other one, an ammeter across a battery, is the serious case.'),
            { svg: figC1, alt: q('Mạch có đèn và một máy đo.', 'A loop with a bulb and a meter.') }) },
          { type: 'chain', title: q('Thứ mắt không thấy', 'What the eye misses'), items: [
              { svg: figHot, alt: q('Hai khối kim loại giống nhau, một khối nóng.', 'Two like blocks, one of them hot.'), text: q('Đồ **vừa đun** trông y như đồ nguội. Đưa **mu bàn tay** lại gần dò thử, dùng **kẹp** để gắp.', 'Things **just heated** look like cold ones. Bring the **back of your hand** near to test, and lift with **tongs**.') },
              { svg: figLaser, alt: q('Tia laser đi vào mắt.', 'A laser beam entering an eye.'), text: q('**Laser** vào mắt bị gom thành **một chấm** trên võng mạc, đốt hỏng chỗ đó. Không bao giờ nhìn thẳng.', 'A **laser** in the eye is focused to **a dot** on the retina and burns that spot. Never look into it.') },
              { svg: figGlass, alt: q('Ống nghiệm nghiêng trên ngọn lửa.', 'A tilted test tube over a flame.'), text: q('Đun ống nghiệm thì hơ đều, **quay miệng ống** ra chỗ trống. Thuỷ tinh nóng gặp nước lạnh dễ **nứt**.', 'Heat a test tube evenly and **point its mouth** at empty space. Hot glass meeting cold water may **crack**.') }
          ] },
          { type: 'check', question: mc('p10la-c2', 'explain',
            q('Thầy cho chiếu laser vào gương. Thầy dựng thêm tấm bìa đen phía sau và bắt mọi người đứng, đừng ngồi. Vì sao?', 'The class shines a laser at a mirror. The teacher sets black card behind it and has everyone stand, not sit. Why?'),
            [
              [q('Vì laser nóng, đứng xa sàn thì mát hơn', 'As lasers are hot and standing is cooler'), q('Tia laser nhỏ của trường có làm nóng phòng không?', 'Does a small school laser warm the room?')],
              [q('Vì bìa đen làm cho tia laser đi thẳng hơn', 'As black card makes the beam run straighter'), q('Bìa đen giữ ánh sáng lại hay nắn nó?', 'Does black card stop light or steer it?')],
              [q('Vì tia lệch ra có thể trúng mắt ai đang ngồi', 'As a stray beam could hit a seated person’s eye'), q('Tia chạy ngang mặt bàn, đúng tầm mắt lúc ngồi.', 'The beam runs at table height, level with seated eyes.'), true],
              [q('Vì đứng thì nhìn vào gương thấy rõ hơn', 'As the mirror is easier to look into standing'), q('Có nên nhìn vào gương lúc ấy không?', 'Should anyone be looking into it then?')]
            ],
            q('Đồng hồ, nhẫn, thước kim loại cũng là gương. Trước khi bật laser thì cất chúng đi.', 'Watches, rings and metal rulers are mirrors too. Put them away before the laser goes on.'),
            { svg: figC2, alt: q('Laser chiếu vào gương nghiêng.', 'A laser pointing at a tilted mirror.') }) },
          { type: 'chain', title: q('Khi lỡ có chuyện', 'If something goes wrong'), items: [
              { svg: figOff, alt: q('Cầu dao và người bị nạn.', 'A breaker and a casualty.'), text: q('Có người bị điện giật: **ngắt điện trước**, đừng chạm vào người ấy, rồi gọi người lớn và **115**.', 'Someone gets a shock: **cut the power first**, do not touch them, then call an adult and **115**.') },
              { svg: figFire, alt: q('Bình chữa cháy; giọt nước bị gạch chéo.', 'An extinguisher; a crossed-out water drop.'), text: q('Đồ điện cháy: ngắt điện, dùng bình **CO₂** hoặc **bột**. **Không tạt nước** khi còn điện.', 'Electrical fire: cut the power, use a **CO₂** or **powder** extinguisher. **No water** while the power is on.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi ampe kế không cản chút nào, vôn kế chặn hết dòng. Máy thật vẫn cản hoặc rò một ít.', 'Here an ammeter resists nothing and a voltmeter blocks everything. Real meters do a little of each.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi trước khi bật: điện, nhiệt, ánh sáng, chỗ nào có thể gây hại?', 'Before switching on, ask: electricity, heat, light, which could do harm?') },
        keyPoints: [
          { svg: figSeries, alt: q('Ampe kế trong vòng mạch.', 'The ammeter in the loop.'), text: q('Ampe kế chen vào, vôn kế kẹp hai bên.', 'Ammeter inside, voltmeter across.') },
          { svg: figRange, alt: q('Núm vặn thang đo.', 'A range knob.'), text: q('Bắt đầu từ thang lớn, vặn nhỏ dần.', 'Start on the large range and turn down.') },
          { svg: figOff, alt: q('Cầu dao đã gạt.', 'A breaker thrown.'), text: q('Ngắt điện trước, cứu người sau.', 'Cut the power first, then help.') }
        ],
        links: [
          { lesson: 'p10-uncertainty', note: q('Bài ấy dạy con ghi số đo kèm sai số. Bài này lo chuyện trước đó: nối máy cho đúng để có số mà ghi, và để ai cũng về nhà lành lặn.', 'That lesson taught you to write readings with their uncertainty. This one comes before: connect the meter right, so there is a reading, and everyone goes home safe.') }
        ]
      },
      practice: {
        questions: [
          mc('p10la-p1', 'find-error',
            q('Một bạn nói: “Tớ đeo kính râm rồi, nhìn thẳng vào laser không sao đâu.” Bạn ấy nhầm ở đâu?', 'A classmate says: “I have sunglasses on, so looking straight at a laser is fine.” Where is the slip?'),
            [
              [q('Kính râm làm cho laser đổi sang màu khác', 'Sunglasses turn the laser another colour'), q('Màu có phải là thứ làm hỏng mắt ở đây không?', 'Is colour what harms the eye here?')],
              [q('Phải đeo hai cặp kính râm chồng lên nhau', 'You need two pairs, one over the other'), q('Thêm một lớp kính thường có đủ chặn không?', 'Would one more ordinary layer be enough?')],
              [q('Laser chỉ làm hại da chứ không hại mắt', 'Lasers harm skin and never eyes'), q('Bộ phận nào gom ánh sáng lại thành một chấm?', 'Which part of you gathers light to a dot?')],
              [q('Tia vẫn gom thành một chấm ở đáy mắt', 'The beam still gathers to a dot inside the eye'), q('Kính râm chỉ bớt sáng cho dễ chịu, không phải đồ bảo hộ.', 'Sunglasses just dim things; they are no safety gear.'), true]
            ],
            q('Đeo kính râm còn làm con ngươi mở to hơn, đón thêm ánh sáng. Bút laser mua trôi nổi có khi mạnh hơn số ghi trên vỏ nhiều lần.', 'Sunglasses also let the pupils open wider and take in more light. Cheap laser pens may be many times stronger than the label says.'),
            { svg: figP1, alt: q('Cặp kính râm.', 'A pair of sunglasses.') }),
          mc('p10la-p2', 'what-if',
            q('Nếu con để thang quá lớn để đo một viên pin nhỏ thì sao?', 'What if you leave the meter on a far too large range and test a small battery?'),
            [
              [q('Máy cháy, vì thang lớn thì dòng cũng lớn', 'The meter burns, as large ranges draw large currents'), q('Thang lớn là chịu được nhiều hay ít?', 'Does a large range withstand more or less?')],
              [q('Viên pin mạnh lên cho vừa với thang', 'The battery grows stronger to suit the range'), q('Núm vặn có nối gì vào bên trong viên pin không?', 'Does the dial change the inside of the battery?')],
              [q('Không hỏng gì, nhưng số đọc rất thô', 'Nothing breaks, but the reading is very coarse'), q('Vì vậy bắt đầu từ thang lớn là an toàn, rồi mới vặn xuống.', 'So starting large is safe; then turn it down.'), true],
              [q('Máy tự báo số âm cho con biết mà sửa', 'It shows a negative number to warn you'), q('Số âm hiện ra khi nào: sai thang hay cắm ngược que?', 'When does a minus show: wrong range or swapped probes?')]
            ],
            q('Giống cân con mèo bằng cân xe tải: cân không hỏng, nhưng kim chẳng nhúc nhích.', 'It is like weighing a cat on a lorry scale: nothing breaks, but the needle hardly stirs.'),
            { svg: figP2, alt: q('Núm vặn.', 'A dial.') }),
          mc('p10la-p3', 'explain',
            q('Nội quy ghi: tháo nhẫn, vòng kim loại khi làm việc với pin và ắc quy. Điện có mấy vôn, sao phải tháo?', 'A rule says: take off metal rings and bracelets near batteries. It is just a few volts, so why?'),
            [
              [q('Vì kim loại hút hết điện làm cho pin mau cạn sạch', 'Because metal soaks up all the power and drains the battery'), q('Có thứ gì chạy qua chiếc nhẫn khi nó chạm hai cực không?', 'Does anything flow when a ring touches both poles?')],
              [q('Vì nhẫn chạm hai cực thì dòng rất lớn, nhẫn nóng bỏng tay', 'Because a ring across both poles carries a huge current and burns'), q('Ít vôn không giật được con, nhưng kim loại nóng thì vẫn bỏng.', 'Few volts will not shock you, but hot metal still burns.'), true],
              [q('Vì vài vôn cũng đủ sức làm cho tim người ngừng đập', 'Because a few volts are enough to stop a person’s heart'), q('Con cầm viên pin bằng tay trần có sao không?', 'Does holding a battery bare-handed hurt?')],
              [q('Vì nhẫn dễ rơi mất trong lúc đang nối dây', 'Because rings slip off and get lost while wiring'), q('Vậy nhẫn chật khít thì được đeo à?', 'So would a tight ring be fine?')]
            ],
            q('Thợ sửa xe nào cũng thuộc điều này: ắc quy xe chỉ 12 V mà làm chiếc cờ lê nóng đỏ được.', 'Every car mechanic knows this: a car battery is just 12 V, yet it can turn a spanner red hot.'),
            { svg: figP3, alt: q('Chiếc nhẫn và viên pin.', 'A ring and a battery.') }),
          {
            id: 'p10la-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cầu chì trong máy đo chịu được 500 mA. Con đo dòng nuôi 4 bóng đèn, mỗi bóng lấy 150 mA. Dòng vượt mức chịu bao nhiêu mA?', 'The fuse in a meter stands 500 mA. You measure the current feeding 4 bulbs, each taking 150 mA. By how many mA is the fuse overloaded?'),
            figure: { svg: figP4, alt: q('Bốn bóng đèn và máy đo.', 'Four bulbs and a meter.') },
            answer: 100, tolerance: 0, unit: q('mA', 'mA'),
            commonErrors: [
              { value: 600, feedback: q('Đó là dòng tổng. Nó hơn mức cầu chì chịu được bao nhiêu?', 'That is the total current. How far above the fuse limit is it?') },
              { value: 350, feedback: q('Con mới tính một bóng. Có mấy bóng?', 'That counts a single bulb. How many are there?') }
            ],
            wrongFeedback: q('Trước hết, cả nhóm bóng lấy bao nhiêu mA?', 'First, how many mA do all the bulbs take?'),
            hint: q('4 × 150 = 600 mA.', '4 × 150 = 600 mA.'),
            explain: q('4 × 150 = 600 mA, 600 − 500 = 100 mA. Phải chuyển que đỏ sang lỗ ghi 10 A. Cầu chì đứt là nó đã làm đúng việc: chết thay cho cái máy.', '4 × 150 = 600 mA, 600 − 500 = 100 mA. Move the red lead to the socket marked 10 A. A blown fuse has done its job: it died to save the meter.')
          },
          {
            id: 'p10la-p5', type: 'order', kind: 'predict',
            prompt: q('Nhóm con lắp một mạch điện. Xếp các bước cho an toàn.', 'Your group builds a circuit. Put the steps in a safe order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vẽ sơ đồ mạch ra giấy', 'Draw the circuit on paper') },
              { text: q('Lắp theo sơ đồ, công tắc để mở', 'Build it with the switch open') },
              { text: q('Nhờ thầy cô soát lại', 'Ask the teacher to check it') },
              { text: q('Đóng công tắc rồi đọc số', 'Close the switch and read') }
            ],
            wrongFeedback: q('Lúc tay còn đang cầm dây thì có nên cho điện chạy không?', 'Should current be flowing while your hands are on the wires?'),
            hint: q('Vẽ, lắp, soát, đóng điện.', 'Draw, build, check, switch on.'),
            explain: q('Làm xong thì đi ngược lại: mở công tắc trước, tháo dây sau.', 'To finish, go backwards: open the switch first, then take the wires off.')
          },
          mc('p10la-p6', 'compute',
            q('Mặt máy có vạch chia từ 0 tới 5. Núm đang để thang 25 V. Kim chỉ số 3. Điện áp thật là bao nhiêu?', 'The dial face runs from 0 to 5. The knob is set to the 25 V range. The needle points at 3. What is the real voltage?'),
            [
              [q('15 V', '15 V'), q('Hết mặt số là 25 V, nên mỗi vạch là 5 V.', 'Full scale is 25 V, so each mark is worth 5 V.'), true],
              [q('3 V', '3 V'), q('Con đọc thẳng số trên mặt. Núm đang để ở đâu?', 'You read the face directly. Where is the knob?')],
              [q('75 V', '75 V'), q('Số này vượt cả thang. Kim còn nằm trong mặt số mà.', 'That is beyond the range. The needle is still on the face.')],
              [q('28 V', '28 V'), q('Con cộng hai số. Mỗi vạch ứng với mấy vôn?', 'You added the two. How many volts is each mark worth?')]
            ],
            q('Đọc nhầm thang là lỗi hay gặp nhất với đồng hồ kim. Vì vậy ghi số đo thì ghi luôn thang đã dùng.', 'Misreading the range is the commonest slip with needle meters. So write down the range next to every reading.'),
            { svg: figP6, alt: q('Mặt đồng hồ kim.', 'The face of a needle meter.') })
        ]
      },
      apply: {
        intro: q('Clip đốt gỗ, đồng hồ nước, và viên pin của bạn.', 'A wood-burning clip, a water meter, and a friend’s battery.'),
        questions: [
          mc('p10la-a1', 'real-world',
            q('Trên mạng có clip tháo cục biến áp trong lò vi sóng cũ, dùng nó đốt hoa văn lên gỗ. Anh họ rủ con làm thử. Con làm gì?', 'A clip shows people taking the transformer from an old microwave and burning patterns into wood. Your cousin wants to try. What do you do?'),
            [
              [q('Can anh, không đụng vào, và báo người lớn ngay', 'Stop him, touch nothing, and tell an adult at once'), q('Cục ấy cho ra hàng nghìn vôn. Đã có nhiều người chết vì trò này.', 'It gives thousands of volts. This trick has killed many people.'), true],
              [q('Mang găng cao su rửa chén rồi làm cùng anh', 'Wear washing-up gloves and join in'), q('Găng rửa chén có làm ra để chặn hàng nghìn vôn không?', 'Are washing-up gloves made to stop thousands of volts?')],
              [q('Đứng xa quay phim, để một mình anh làm', 'Stand back and film while he does it'), q('Nếu anh ngã xuống thì ai ngắt điện?', 'If he falls, who cuts the power?')],
              [q('Rút phích lò ra, vậy là tháo thoải mái', 'Unplug the oven, then take it apart freely'), q('Trong lò có bộ phận nào giữ điện cả khi đã rút phích không?', 'Does any part hold charge after unplugging?')]
            ],
            q('Trong lò có tụ điện, rút phích rồi vẫn có thể còn giữ điện đủ chết người. Lò hỏng thì đưa thợ, đừng mở nắp.', 'The oven has a capacitor that can hold a deadly charge even when unplugged. Take a broken oven to a technician; never open it.'),
            { svg: figA1, alt: q('Lò vi sóng và tia sét.', 'A microwave oven and a lightning bolt.') }),
          mc('p10la-a2', 'connect',
            q('Đồng hồ nước nhà con được gắn vào giữa đường ống. Nước vào nhà phải chảy xuyên qua nó thì nó mới đếm được. Giống chuyện nào?', 'Your water meter is fitted into the middle of the pipe. Water must run through it to be counted. Which story is that like?'),
            [
              [q('Vôn kế kẹp hai bên bóng đèn', 'A voltmeter across both sides of a bulb'), q('Kẹp hai bên thì dòng chính có đi xuyên qua máy không?', 'Across the sides, does the main flow go through?')],
              [q('Tấm bìa đen chặn tia laser', 'Black card stopping a laser beam'), q('Đồng hồ nước có chặn nước lại không?', 'Does a water meter stop the water?')],
              [q('Cầu dao cắt điện cả nhà', 'A breaker cutting power to the house'), q('Cắt dòng và đếm dòng có giống nhau không?', 'Is cutting a flow the same as counting it?')],
              [q('Ampe kế chen vào giữa mạch', 'An ammeter fitted inside the loop'), q('Muốn đếm dòng chảy thì phải để dòng chảy qua mình.', 'To count a flow, let the flow pass through you.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gắn đồng hồ nước sai chỗ thì chỉ ướt sàn, còn ampe kế nối sai thì chập điện.', 'The picture breaks at one point: a misplaced water meter just wets the floor, while a misplaced ammeter makes a short circuit.'),
            { svg: figA2, alt: q('Đồng hồ gắn trên đường ống.', 'A meter fitted in a pipe.') }),
          {
            id: 'p10la-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân nối thẳng hai đầu pin bằng sợi dây: “Có 1,5 V thôi, sợ gì.” Con nói sao với bạn?', 'Your best friend joins both ends of a battery with a wire: “It is just 1.5 V, so what?” What do you say?'),
            figure: { svg: figA3, alt: q('Viên pin bị nối tắt.', 'A battery with a wire across it.') },
            points: [
              q('Ít vôn thì không giật mình.', 'So few volts will not shock you.'),
              q('Nối tắt thì dòng lớn, dây và pin nóng.', 'A short means a large current and hot wire.'),
              q('Pin sạc lithium có thể cháy.', 'Lithium cells can catch fire.')
            ],
            model: q('Cậu nói đúng một nửa: 1,5 V không giật được mình. Nhưng nối tắt thì không có gì cản, dòng rất lớn, dây và pin nóng lên, bỏng tay như chơi. Gặp pin sạc lithium thì có thể bốc cháy. Muốn chơi thì gắn thêm cái bóng đèn vào giữa.', 'You are half right: 1.5 V cannot shock us. But with nothing in the way the current is huge, the wire and the battery heat up, and you can burn your fingers. A lithium cell may even catch fire. If you want to play, put a small bulb in between.'),
            explain: q('Pin cũ cất chung với chìa khoá, đồng xu trong túi cũng bị nối tắt kiểu ấy. Dán băng dính lên hai cực rồi đem tới chỗ thu pin.', 'Old batteries kept with keys or coins get shorted the same way. Tape over the ends and take them to a collection point.')
          }
        ],
        mission: q('Vẽ sơ đồ nhà con: cầu dao tổng ở đâu, bình chữa cháy ở đâu, lối ra ở đâu? Nhờ người lớn chỉ cách gạt cầu dao. Rồi đố cả nhà: tối om mà có mùi khét thì ai làm gì trước?', 'Draw a plan of your home: where are the main breaker, the extinguisher and the way out? Ask an adult to show you how to throw the breaker. Then quiz the family: it is dark and something smells burnt; who does what first?')
      },
      review: {
        cards: [
          { id: 'p10la-r1', front: q('Ampe kế nối thế nào?', 'How is an ammeter connected?'), back: q('Chen vào mạch, không nối thẳng vào nguồn.', 'Inside the loop, never straight to a source.') },
          { id: 'p10la-r2', front: q('Vôn kế nối thế nào?', 'How is a voltmeter connected?'), back: q('Kẹp song song hai đầu thứ cần đo.', 'In parallel, across what you test.') },
          { id: 'p10la-r3', front: q('Chưa biết độ lớn thì chọn thang nào?', 'Unsure of the size, which range?'), back: q('Thang lớn nhất, rồi vặn xuống dần.', 'The largest, then turn down.') },
          { id: 'p10la-r4', front: q('Vì sao không nhìn vào laser?', 'Why never look into a laser?'), back: q('Mắt gom tia thành một chấm, đốt võng mạc.', 'The eye focuses it to a dot and burns the retina.') },
          { id: 'p10la-r5', front: q('Thấy người bị điện giật, làm gì trước?', 'Someone is being shocked: what first?'), back: q('Ngắt điện, không chạm vào người ấy.', 'Cut the power; do not touch them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
