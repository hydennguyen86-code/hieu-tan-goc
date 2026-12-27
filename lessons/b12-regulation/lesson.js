/* Lesson: b12-regulation — Điều hoà biểu hiện gene (Sinh học 12, Chương 1, Bài 3). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-regulation/switch-lab'].model, D = M.draw;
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
  function op(x, blocked) { return tile(x, 56, 34, 34, '#fde68a') + tile(x + 34, 56, 34, 34, '#fecaca') + tile(x + 74, 56, 34, 34, '#bfdbfe') + tile(x + 108, 56, 34, 34, '#bfdbfe') + tile(x + 142, 56, 34, 34, '#bfdbfe') + (blocked ? '<path d="M' + (x + 36) + ',52 V38 Q' + (x + 51) + ',18 ' + (x + 66) + ',38 V52 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>' : ''); }
  function eye(x) { return '<path d="M' + (x - 40) + ',62 Q' + x + ',22 ' + (x + 40) + ',62 Q' + x + ',102 ' + (x - 40) + ',62 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + dot(x, 62, 13, '#2563eb'); }
  function sw(x, on) { return tile(x, 28, 44, 70, '#fff') + tile(x + 11, on ? 38 : 64, 22, 24, on ? '#22c55e' : '#94a3b8'); }
  function lacs(x) { return dot(x, 48, 8, '#f0abfc') + dot(x + 24, 60, 8, '#f0abfc') + dot(x + 6, 80, 8, '#f0abfc'); }
  function sprout(x, c) { return path('M' + x + ',102 V56', c, 7) + '<path d="M' + x + ',58 Q' + (x - 34) + ',52 ' + (x - 30) + ',28 Q' + (x - 4) + ',30 ' + x + ',58 Q' + (x + 4) + ',30 ' + (x + 30) + ',28 Q' + (x + 34) + ',52 ' + x + ',58 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(eye(76) + sep(146) + tile(172, 34, 84, 56, '#fcd9b6') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSwitch = card(sw(52, true) + sw(128, false) + sep(202) + dot(246, 62, 24, '#fcd34d') + dot(338, 62, 24, '#ef4444'), 126);
  var figOp = card(op(24, false) + sep(228) + big(274, 60, 'P', INK, 28) + big(320, 60, 'O', INK, 28) + big(312, 104, 'Z Y A', INK, 28), 126);
  var figOff = card(op(24, true) + sep(228) + sw(290, false), 126);

  /* learning part 2 */
  var figSave = card(op(24, true) + sep(228) + '<path d="M312,18 L276,68 H304 L292,106 L334,52 H306 L322,18 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>', 126);
  var figCoil = card(dot(58, 62, 22, '#c4b5fd') + dot(100, 62, 22, '#c4b5fd') + dot(142, 62, 22, '#c4b5fd') + sep(192) + path('M214,62 H374', '#2563eb', 7) + dot(260, 62, 14, '#86efac'), 126);
  var figSun = card(sun(66, 62) + go(110, 62, 150, 62, INK) + tile(172, 34, 70, 56, '#fcd9b6') + go(256, 62, 292, 62, INK) + tile(310, 34, 70, 56, '#b45309'), 126);

  /* where you meet it */
  var figCancer = card(dot(60, 62, 20, '#fee2e2') + go(92, 62, 128, 62, INK) + dot(156, 42, 16, '#fca5a5') + dot(190, 42, 16, '#fca5a5') + dot(224, 42, 16, '#fca5a5') + dot(156, 82, 16, '#fca5a5') + dot(190, 82, 16, '#fca5a5') + dot(224, 82, 16, '#fca5a5') + sep(258) + sw(306, true), 126);
  var figTank = card(tile(40, 26, 76, 76, '#dcfce7') + dot(64, 50, 6, '#22c55e') + dot(92, 60, 6, '#22c55e') + dot(66, 82, 6, '#22c55e') + sep(142) + lacs(170) + go(212, 62, 252, 62, INK) + tile(284, 34, 40, 66, '#e0f2fe') + tile(292, 20, 24, 14, '#94a3b8'), 126);

  /* questions */
  var figC1 = card(op(20, true) + lacs(222) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(lacs(40) + path('M28,100 L78,28', RED, 6) + sep(104) + sw(150, true) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M34,58 Q40,28 100,32 Q150,36 148,56 Q120,88 74,90 Q36,92 34,58 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + sep(176) + path('M196,50 H246 M196,74 H246', '#2563eb', 7) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(op(20, true) + path('M212,34 L244,90 M244,34 L212,90', RED, 6) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(sprout(70, '#fde047') + sep(130) + sun(196, 62) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(dot(38, 62, 11, '#a78bfa') + dot(62, 62, 11, '#fde047') + dot(86, 62, 11, '#86efac') + dot(110, 62, 11, '#fca5a5') + sep(144) + '<path d="M206,18 L170,68 H198 L186,106 L228,52 H200 L216,18 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(sw(48, true) + sep(120) + path('M142,40 H246 M142,62 H246 M142,84 H246', '#2563eb', 7) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(40, 38, 60, 62, '#fef08a') + tile(48, 24, 44, 14, '#dc2626') + sep(130) + man(176, 40) + go(222, 96, 222, 34, INK) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M28,102 H64 V80 H100 V58 H136', INK, 6) + dot(100, 26, 13, '#fde047') + sep(164) + man(206, 40) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(66, 40) + man(136, 40) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(op(24, true) + sep(228) + lacs(256) + go(296, 62, 326, 62, INK) + sw(340, true), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-regulation',
    version: 1,
    minutes: 45,
    summary: q('Tế bào không dùng hết mọi gene cùng lúc. Nó bật gene nào cần, tắt gene chưa cần, nên cùng bộ gene mà làm việc khác nhau.', 'A cell does not use all its genes at once. It turns on what it needs and keeps the rest off, so the same genes can do different jobs.'),
    terms: [q('biểu hiện gene', 'gene expression'), q('operon', 'operon'), q('protein ức chế', 'repressor'), q('vùng vận hành (O)', 'operator (O)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 3: Điều hoà biểu hiện gene', 'Grade 12 biology: gene regulation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=RckGsHfw6hg' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Điều hoà gene và operon (tiếng Anh)', 'Gene Regulation and the Operon'), url: 'https://www.youtube.com/watch?v=h_1QLdtF8d0' }
    ],
    steps: {
      hook: {
        scenario: q('Tế bào mắt và tế bào da của con đều sinh ra từ một trứng đã thụ tinh, nên có bộ gene như nhau. Vậy mà mắt nhìn được, còn da thì không.', 'Your eye cells and skin cells all came from one fertilised egg, so their genes are the same. Yet eyes can see and skin cannot.'),
        prompt: q('Vì sao chúng làm việc khác nhau?', 'Why do they do different jobs?'),
        figure: { svg: figHook, alt: q('Con mắt và miếng da.', 'An eye and a patch of skin.') },
        options: [
          { text: q('Mỗi nơi chỉ giữ lại vài gene', 'Each place kept just some genes') },
          { text: q('Mỗi nơi bật những gene khác', 'Each place turns on different genes') },
          { text: q('Mắt được cho thêm gene mới', 'Eyes were given extra genes') }
        ],
        answer: 2,
        reveal: q('Bộ gene giống như một cuốn sách dạy đủ nghề. Tế bào mắt mở trang làm sắc tố bắt sáng, tế bào da mở trang làm lớp sừng che chở. Các trang khác vẫn còn, chỉ là đang gấp lại. Mở nhầm trang có thể sinh bệnh.', 'A set of genes is like one book that teaches every trade. Eye cells open the page on light-catching pigment, skin cells the page on tough covering. The other pages are still there, just folded. Opening the wrong page can cause illness.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-regulation/switch-lab',
        tasks: [
          { id: 'b12rg-t1', auto: true, text: q('Mở Công tắc lactose. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The lactose switch. Get 4 cases right on the first guess.') },
          { id: 'b12rg-t2', auto: true, text: q('Mở Gene bật ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it on. Get 4 cases right on the first guess.') },
          { id: 'b12rg-t3', auto: false, text: q('Đi một vòng trong nhà, tìm ba thứ chỉ chạy khi cần: đèn cảm biến, tủ lạnh, quạt hẹn giờ… Cái gì bật nó, cái gì tắt nó? Làm xong thì đánh dấu.', 'Walk round the house and find three things that run just when needed: a sensor light, the fridge, a fan on a timer… What turns each on and off? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gene cũng có công tắc', 'Genes have switches too'), items: [
              { svg: figSwitch, alt: q('Công tắc mở, đóng ở hai tế bào.', 'Switches on and off in two cells.'), text: q('**Điều hoà biểu hiện gene**: gene được mở **đúng lúc, đúng chỗ, đúng lượng**.', '**Gene regulation**: genes are on at the **right time, in the right place, in the right amount**.') },
              { svg: figOp, alt: q('Vùng P, vùng O và ba gene Z, Y, A.', 'The P site, the O site and genes Z, Y and A.'), text: q('Ở vi khuẩn, ba gene **Z, Y, A** đứng chung một cụm với vùng **P** và vùng **O**: đó là **operon lac**.', 'In bacteria, genes **Z, Y and A** share one group with a **P** site and an **O** site: the **lac operon**.') },
              { svg: figOff, alt: q('Protein ức chế chặn ở O.', 'A repressor blocks at O.'), text: q('Khi không có lactose, **protein ức chế** bám vào **O**, chặn RNA polymerase. Ba gene **đóng**.', 'Without lactose, a **repressor** sits on **O** and blocks RNA polymerase. The three genes are **off**.') }
          ] },
          { type: 'check', question: mc('b12rg-c1', 'explain',
            q('Protein ức chế đang ngồi trên vùng O, ba gene đóng. Lactose vào tế bào thì ba gene mở. Vì sao?', 'The repressor sits on the O site and the three genes are off. When lactose enters the cell, they turn on. Why?'),
            [
              [q('Vì lactose cắt vùng O ra khỏi sợi DNA của vi khuẩn', 'Lactose cuts the O site out of the bacterial DNA'), q('Hết lactose thì gene còn đóng lại được không?', 'Could the genes switch off again when lactose runs out?')],
              [q('Vì lactose bám vào protein ức chế, làm nó buông vùng O', 'Lactose sticks to the repressor, which lets go of O'), q('Đường trống rồi, RNA polymerase chạy qua được.', 'The way is clear and RNA polymerase can pass.'), true],
              [q('Vì lactose là khuôn để RNA polymerase chép ra RNA mới', 'Lactose is the template for making the new RNA'), q('Khuôn để chép RNA là phân tử nào?', 'Which molecule is the template for RNA?')],
              [q('Vì lactose làm tế bào nóng lên nên mọi gene cùng chạy hết', 'Lactose warms the cell up, so every gene starts to run'), q('Chỉ ba gene mở, hay mọi gene đều mở?', 'Do just three genes turn on, or all of them?')]
            ],
            q('Chính món cần tiêu hoá lại là chìa khoá mở gene làm enzyme tiêu hoá nó. Có việc mới gọi thợ.', 'The very thing to be digested is the key to the genes that digest it. The workers are called when there is work.'),
            { svg: figC1, alt: q('Protein ức chế chặn gene, lactose tới.', 'A repressor blocks the genes; lactose arrives.') }) },
          { type: 'chain', title: q('Vì sao phải tắt bớt', 'Why turn genes off'), items: [
              { svg: figSave, alt: q('Gene đóng thì đỡ tốn năng lượng.', 'Genes off means energy saved.'), text: q('Làm protein rất tốn **năng lượng**. Tắt gene chưa cần giúp tế bào **tiết kiệm** và đổi việc nhanh.', 'Making protein costs a lot of **energy**. Turning off what is not needed **saves** it and lets the cell change jobs fast.') },
              { svg: figCoil, alt: q('DNA cuộn chặt và DNA duỗi ra.', 'Tightly wound DNA and opened DNA.'), text: q('Ở người có nhiều chỗ để điều chỉnh: **DNA cuộn chặt thì tắt**, rồi phiên mã, cắt nối, dịch mã.', 'Humans have many control points: **tightly wound DNA is off**, then come transcription, splicing and translation.') },
              { svg: figSun, alt: q('Nắng làm da sạm đi.', 'Sunlight makes skin darker.'), text: q('**Môi trường** cũng bật gene: ra nắng nhiều, da mở gene làm **melanin** nên sạm đi.', '**Surroundings** switch genes too: in strong sun, skin turns on genes for **melanin** and gets darker.') }
          ] },
          { type: 'check', question: mc('b12rg-c2', 'predict',
            q('Vi khuẩn đang dùng lactose, ba gene mở. Rồi lactose cạn hết. Chuyện gì xảy ra với ba gene?', 'Bacteria are using lactose and the three genes are on. Then the lactose runs out. What happens to the three genes?'),
            [
              [q('Mở mãi như công tắc bị kẹt', 'They stay on, like a stuck switch'), q('Protein ức chế không còn lactose bám vào thì làm gì?', 'With no lactose on it, what will the repressor do?')],
              [q('Bị cắt bỏ khỏi DNA luôn', 'They are cut out of the DNA for good'), q('Mai mốt lại có lactose thì vi khuẩn làm sao?', 'What if lactose comes back tomorrow?')],
              [q('Đóng lại, enzyme vơi dần', 'They go off and the enzyme dwindles'), q('Protein ức chế quay về vùng O.', 'The repressor goes back to the O site.'), true],
              [q('Quay ra tự làm lactose', 'They start making lactose'), q('Ba gene ấy là công thức làm đường hay làm enzyme?', 'Are those genes recipes for sugar or for enzymes?')]
            ],
            q('mRNA của vi khuẩn chỉ sống vài phút. Gene vừa đóng là việc làm enzyme dừng gần như ngay, không cần ai ra lệnh.', 'Bacterial mRNA lasts just minutes. Once the genes are off, enzyme making stops almost at once, with nobody giving orders.'),
            { svg: figC2, alt: q('Lactose cạn, công tắc đang mở.', 'Lactose is gone; the switch is on.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figCancer, alt: q('Gene chia tế bào bật mãi.', 'Division genes stuck on.'), text: q('Trong **ung thư**, gene thúc tế bào chia bật quá mức, hoặc gene **hãm** lại bị tắt.', 'In **cancer**, genes that push cells to divide are too active, or genes that **hold them back** are off.') },
              { svg: figTank, alt: q('Thêm chất mở gene vào bồn nuôi.', 'Adding a switch-on substance to the tank.'), text: q('Nhà máy nuôi vi khuẩn thật đông rồi mới **thêm chất mở gene**, để chúng làm **thuốc** cùng lúc.', 'Factories grow plenty of bacteria first, then **add a substance that turns the gene on**, so all make the **drug** together.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói lactose bám vào protein ức chế. Chính xác hơn, đó là allolactose, một dạng do lactose đổi thành.', 'This lesson says lactose sticks to the repressor. More exactly it is allolactose, a form that lactose turns into.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Protein ức chế chặn, lactose tới thì mở.', 'A repressor blocks; lactose comes and the genes turn on.') },
        keyPoints: [
          { svg: figSwitch, alt: q('Bật và tắt.', 'On and off.'), text: q('Mọi tế bào cùng gene, mỗi nơi bật khác.', 'Cells share the same genes but turn on different ones.') },
          { svg: figOff, alt: q('Đóng.', 'Off.'), text: q('Protein ức chế bám vùng O thì gene đóng.', 'A repressor on the O site keeps genes off.') },
          { svg: figSummary, alt: q('Mở.', 'On.'), text: q('Lactose kéo protein ức chế ra, gene mở.', 'Lactose pulls the repressor away and the genes turn on.') }
        ],
        links: [
          { lesson: 'b12-gene', note: q('Điều hoà là chọn gene nào được phiên mã và dịch mã.', 'Regulation chooses which genes are transcribed and translated.') },
          { lesson: 'b12-dna', note: q('Protein ức chế nhận ra một đoạn chữ riêng trên DNA.', 'A repressor recognises its own stretch of DNA letters.') }
        ]
      },
      practice: {
        questions: [
          mc('b12rg-p1', 'find-error',
            q('Một bạn viết: “Tế bào gan không làm insulin. Vậy trong tế bào gan không có gene insulin.” Bạn nhầm ở đâu?', 'A classmate writes: “Liver cells do not make insulin. So liver cells have no insulin gene.” Where is the slip?'),
            [
              [q('Thật ra gan là nơi làm ra insulin', 'The liver is in fact what makes insulin'), q('Con nhớ lại trò chơi: insulin ở tế bào nào?', 'Think of the game: which cell makes insulin?')],
              [q('Gene insulin chỉ trôi ở trong máu', 'The insulin gene just floats in blood'), q('Gene nằm trên phân tử nào, ở đâu trong tế bào?', 'On which molecule are genes, and where in the cell?')],
              [q('Tế bào gan không có chút DNA nào', 'Liver cells have no DNA at all'), q('Tế bào gan có nhân không?', 'Do liver cells have a nucleus?')],
              [q('Gene vẫn có đó nhưng đang tắt', 'The gene is there, just switched off'), q('Mọi tế bào có nhân đều nhận bộ gene như nhau.', 'All cells with a nucleus get the same set of genes.'), true]
            ],
            q('Vì vậy người ta nhân bản được cừu Dolly từ một tế bào tuyến vú: đủ mọi gene để làm cả con cừu.', 'That is why Dolly the sheep could be cloned from an udder cell: it held all the genes for a whole sheep.'),
            { svg: figP1, alt: q('Lá gan và một đoạn DNA.', 'A liver and a stretch of DNA.') }),
          mc('b12rg-p2', 'what-if',
            q('Một vi khuẩn bị đột biến: protein ức chế vẫn bám vùng O nhưng lactose không bám vào nó được. Cho lactose vào thì ba gene ra sao?', 'In a mutant bacterium the repressor still sits on O, but lactose cannot stick to it. Add lactose. What about the three genes?'),
            [
              [q('Mở mạnh gấp đôi', 'They run twice as hard'), q('Đường đang bị chặn hay đang trống?', 'Is the way blocked or clear?')],
              [q('Mở rồi tắt ngay', 'On, then off at once'), q('Có lúc nào protein ức chế buông ra không?', 'Is there ever a moment when the repressor lets go?')],
              [q('Đóng, dù có lactose', 'Off, even with lactose'), q('Chìa khoá không vừa ổ nữa.', 'The key no longer fits the lock.'), true],
              [q('Mở suốt cả ngày lẫn đêm', 'They stay on day and night'), q('Đó là khi protein ức chế bị mất hẳn.', 'That would be with no repressor at all.')]
            ],
            q('Vi khuẩn ấy đói giữa một bể lactose, trừ khi còn món khác để ăn. Bộ phận hỏng nhỏ xíu mà cả tế bào chịu.', 'That bacterium starves in a pool of lactose, unless there is other food. One tiny faulty part, and the whole cell pays.'),
            { svg: figP2, alt: q('Protein ức chế vẫn chặn gene.', 'The repressor still blocks the genes.') }),
          mc('b12rg-p3', 'explain',
            q('Mầm đậu ủ trong tối có màu vàng. Đem ra chỗ sáng vài giờ, mầm xanh dần. Vì sao?', 'Bean sprouts kept in the dark are yellow. In the light, they turn green within hours. Why?'),
            [
              [q('Vì ánh sáng có màu xanh nhuộm vào lá non', 'Light is green and dyes the young leaves'), q('Đem miếng đậu hũ ra nắng, nó có xanh lên không?', 'Does tofu turn green in sunlight?')],
              [q('Vì ánh sáng bật các gene lo việc làm diệp lục', 'Light turns on the genes for making chlorophyll'), q('Trong tối, làm diệp lục chỉ phí sức.', 'In the dark, making chlorophyll is a waste.'), true],
              [q('Vì ở trong tối thì mầm cây không có DNA', 'In the dark, sprouts do not have any DNA'), q('DNA có mất đi khi tắt đèn không?', 'Does DNA vanish when the lights go out?')],
              [q('Vì mầm hút được chất diệp lục có sẵn ở đất', 'Sprouts take up chlorophyll from the soil'), q('Giá đỗ ủ trong rổ có đất không?', 'Is there any soil in a basket of sprouts?')]
            ],
            q('Người làm giá đỗ che tối chính là để giữ các gene ấy tắt: giá trắng, mập và giòn.', 'Growers keep sprouts in the dark to hold those genes off: the sprouts stay white, plump and crisp.'),
            { svg: figP3, alt: q('Mầm vàng và mặt trời.', 'A yellow sprout and the sun.') }),
          {
            id: 'b12rg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Gắn một amino acid vào chuỗi tốn 4 ATP. Enzyme có 1 000 amino acid. Tắt gene, vi khuẩn khỏi làm 3 000 enzyme thừa. Nó tiết kiệm mấy triệu ATP?', 'Adding one amino acid costs 4 ATP. An enzyme has 1 000 amino acids. By turning a gene off, a bacterium avoids 3 000 useless enzymes. How many million ATP does it save?'),
            figure: { svg: figP4, alt: q('Chuỗi amino acid và năng lượng.', 'An amino acid chain and energy.') },
            answer: 12, tolerance: 0, unit: q('triệu ATP', 'million ATP'),
            commonErrors: [
              { value: 3, feedback: q('Mỗi amino acid tốn mấy ATP?', 'How many ATP does each amino acid cost?') },
              { value: 12000, feedback: q('Đề hỏi theo đơn vị triệu. Con đổi lại nhé.', 'The question asks for millions. Convert again.') }
            ],
            wrongFeedback: q('Tính số ATP cho một enzyme trước.', 'Work out the ATP for one enzyme first.'),
            hint: q('Nhân với số enzyme rồi chia cho một triệu.', 'Multiply by the number of enzymes, then divide by a million.'),
            explain: q('Một enzyme: 1 000 × 4 = 4 000 ATP. Cả thảy: 4 000 × 3 000 = 12 000 000 ATP, tức 12 triệu.', 'One enzyme: 1 000 × 4 = 4 000 ATP. In all: 4 000 × 3 000 = 12 000 000 ATP, or 12 million.')
          },
          {
            id: 'b12rg-p5', type: 'order', kind: 'predict',
            prompt: q('Đổ lactose vào ly nuôi vi khuẩn. Xếp những việc xảy ra trong tế bào.', 'Lactose is added to a glass of bacteria. Put what happens in the cell in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lactose vào tới bên trong tế bào', 'Lactose gets inside the cell') },
              { text: q('Protein ức chế đổi dạng, rời DNA', 'The repressor changes shape and leaves the DNA') },
              { text: q('RNA polymerase chép ba gene thành mRNA', 'RNA polymerase copies the three genes into mRNA') },
              { text: q('Ribosome làm ra enzyme cắt lactose', 'Ribosomes make the enzyme that cuts lactose') }
            ],
            wrongFeedback: q('Muốn chép gene thì đường trên DNA phải thế nào?', 'What must the way along the DNA be like before copying?'),
            hint: q('Vào, buông, chép, làm.', 'In, let go, copy, make.'),
            explain: q('Trước đó ba gene vẫn rỉ ra vài enzyme, nhờ vậy những phân tử lactose đầu tiên mới lọt vào được. Công tắc của sự sống ít khi đóng kín hẳn.', 'Even before that, the genes leak a few enzymes, which lets the first lactose in. Switches in living things are rarely shut tight.')
          },
          mc('b12rg-p6', 'compute',
            q('Người có khoảng 20 000 gene làm protein. Giả sử một tế bào đang bật 55% số đó. Nó bật bao nhiêu gene?', 'Humans have about 20 000 protein genes. Suppose a cell has 55% of them on. How many genes is that?'),
            [
              [q('11 000 gene', '11 000 genes'), q('20 000 × 0,55 = 11 000.', '20 000 × 0.55 = 11 000.'), true],
              [q('9 000 gene', '9 000 genes'), q('Đó là số gene đang tắt.', 'That is how many are off.')],
              [q('1 100 gene', '1 100 genes'), q('Con tính thử một nửa của 20 000 xem.', 'Try half of 20 000 first.')],
              [q('5 500 gene', '5 500 genes'), q('55% là hơn hay kém một nửa?', 'Is 55% more or less than a half?')]
            ],
            q('Phần lớn gene đang bật là gene lo việc nhà: lấy năng lượng, sửa DNA, làm protein. Chỉ một phần nhỏ làm nên chỗ khác nhau giữa các tế bào.', 'Most of the active genes do the housekeeping: getting energy, mending DNA, making protein. A small share makes cells differ.'),
            { svg: figP6, alt: q('Công tắc và ba dòng gene.', 'A switch and three rows of genes.') })
        ]
      },
      apply: {
        intro: q('Viên uống “bật gene cao”, đèn cầu thang, và hai chị em sinh đôi.', 'A “height gene” pill, a stair light, and twin sisters.'),
        questions: [
          mc('b12rg-a1', 'real-world',
            q('Trên mạng quảng cáo: “Viên uống bật gene chiều cao, tăng 10 cm trong một tháng, chuyển khoản trước.” Con đang muốn cao thêm. Con làm gì?', 'An online ad says: “A pill that turns on your height genes: 10 cm in a month. Pay first.” You would like to be taller. What do you do?'),
            [
              [q('Không mua, kể bố mẹ; muốn biết thì đi khám bác sĩ nhi', 'Do not buy, tell my parents, and ask a children’s doctor'), q('Chưa có viên uống nào bật được gene chiều cao như vậy.', 'No pill can turn on height genes like that.'), true],
              [q('Mua một hộp uống thử, một tháng không thấy cao thì thôi', 'Buy one box to try, and stop if nothing happens in a month'), q('Trong viên có gì, con có biết không?', 'Do you know what is in the pill?')],
              [q('Nhịn ăn sáng để dành tiền mua dần từng hộp cho đủ liều', 'Skip breakfast to save up and buy it one box at a time'), q('Đang lớn mà nhịn ăn thì cao lên hay chậm lại?', 'Does skipping meals help a growing body?')],
              [q('Rủ cả nhóm bạn mua chung một lần để được giá rẻ hơn', 'Get all my friends to buy together for a better price'), q('Rẻ hơn có làm lời quảng cáo thành thật không?', 'Does a lower price make the claim true?')]
            ],
            q('Chiều cao do hàng nghìn gene cùng với ăn, ngủ, vận động và sức khoẻ. Hormone tăng trưởng là thuốc phải có bác sĩ chuyên khoa chỉ định.', 'Height comes from thousands of genes together with food, sleep, exercise and health. Growth hormone is a medicine that needs a specialist.'),
            { svg: figA1, alt: q('Hộp thuốc và người muốn cao.', 'A box of pills and someone wanting to be taller.') }),
          mc('b12rg-a2', 'connect',
            q('Đèn cầu thang chung cư có cảm biến: ai bước vào thì sáng, vắng người thì tắt. Giống ý nào trong bài?', 'The stair light in a block of flats has a sensor: it comes on when someone walks in and goes off when empty. Which idea here is like that?'),
            [
              [q('Mọi tế bào có cùng một bộ gene', 'All cells have the same genes'), q('Ví dụ nói về thứ giống nhau hay về lúc bật tắt?', 'Is the example about sameness or about switching?')],
              [q('DNA cuộn chặt quanh protein', 'DNA is wound tightly on protein'), q('Có gì đang cuộn lại trong ví dụ không?', 'Is anything winding up in the example?')],
              [q('Ba gene đứng cạnh nhau', 'Three genes stand side by side'), q('Ví dụ có ba bóng đèn không?', 'Are there three lamps in the example?')],
              [q('Lactose tới thì ba gene mới mở', 'Genes turn on when lactose comes'), q('Có khách mới sáng, vắng khách thì đỡ tốn.', 'It lights for a visitor and saves power when empty.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đèn sáng tức thì, còn vi khuẩn cần vài phút mới có enzyme sau khi gene mở.', 'The picture breaks at one point: a lamp lights at once, while bacteria need some minutes to have the enzyme after the genes turn on.'),
            { svg: figA2, alt: q('Cầu thang, bóng đèn, người đi tới.', 'Stairs, a lamp and someone coming.') }),
          {
            id: 'b12rg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thắc mắc: “Hai chị em sinh đôi cùng trứng có cùng bộ gene, sao một người dị ứng, một người không?” Con giải thích thế nào?', 'A friend wonders: “Identical twins have the same genes. Why does one have an allergy and the other not?” How do you explain?'),
            figure: { svg: figA3, alt: q('Hai chị em sinh đôi.', 'Two twin sisters.') },
            points: [
              q('Cùng bộ gene, nhưng gene bật hay tắt có thể khác nhau.', 'The genes are the same, but which are on can differ.'),
              q('Ăn uống, khói thuốc, nhiễm trùng làm đổi việc bật tắt.', 'Food, smoke and infections change what is on or off.'),
              q('Càng lớn, sống càng khác, hai người càng khác nhau.', 'The older they get and the more lives differ, the more they do.')
            ],
            model: q('Hai chị em có bộ gene gần như y hệt, giống hai cây đàn giống nhau. Nhưng mỗi người ăn khác, bệnh khác, hít thở không khí khác, nên có gene bật ở người này mà tắt ở người kia. Từ trong bụng mẹ hai người đã khác chút ít rồi. Vì vậy sinh đôi vẫn là hai con người riêng.', 'The sisters have almost the same genes, like two identical pianos. But they eat differently, catch different illnesses and breathe different air, so some genes are on in one and off in the other. Small differences began even before birth. Twins are still two separate people.'),
            explain: q('Dị ứng do nhiều gene và môi trường cùng góp phần. Ai từng bị nặng, khó thở thì nhà phải có kế hoạch của bác sĩ và gọi 115 khi cần.', 'Allergies come from many genes plus surroundings. Anyone who has had a severe one, with trouble breathing, needs a doctor’s plan, and 115 when it happens.')
          }
        ],
        mission: q('Gieo hai khay đậu xanh, một để chỗ sáng, một che tối năm ngày. So màu và chiều cao. Đem khay tối ra sáng: mấy giờ thì xanh?', 'Sow two trays of mung beans, one in the light, one covered for five days. Compare colour and height. Then uncover the dark one: how many hours until it is green?')
      },
      review: {
        cards: [
          { id: 'b12rg-r1', front: q('Điều hoà biểu hiện gene là gì?', 'What is gene regulation?'), back: q('Mở gene đúng lúc, đúng chỗ, đúng lượng.', 'Turning genes on at the right time, place and amount.') },
          { id: 'b12rg-r2', front: q('Operon lac có những phần nào?', 'What are the parts of the lac operon?'), back: q('Vùng P, vùng O và ba gene Z, Y, A.', 'The P site, the O site and genes Z, Y and A.') },
          { id: 'b12rg-r3', front: q('Không có lactose thì sao?', 'What happens without lactose?'), back: q('Protein ức chế bám vùng O, gene đóng.', 'The repressor sits on O and the genes are off.') },
          { id: 'b12rg-r4', front: q('Có lactose thì sao?', 'What happens with lactose?'), back: q('Protein ức chế buông ra, gene mở.', 'The repressor lets go and the genes turn on.') },
          { id: 'b12rg-r5', front: q('Vì sao tế bào gan không làm insulin?', 'Why do liver cells not make insulin?'), back: q('Có gene nhưng gene đang tắt.', 'The gene is there but switched off.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
