/* Lesson: c10-argon — Khí hiếm (Hoá học 10, bảng tuần hoàn). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-argon/quiet-gas'].model, D = M.draw;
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
  function atom(x, n) { var s = '<circle cx="' + x + '" cy="64" r="28" fill="none" stroke="' + GY + '" stroke-width="3"/>' + ball(x, 64, 9, '#fbbf24'), i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += '<circle cx="' + Math.round(x + 28 * Math.cos(a)) + '" cy="' + Math.round(64 + 28 * Math.sin(a)) + '" r="5" fill="' + (i < n ? BL : '#fff') + '" stroke="' + INK + '" stroke-width="2"/>'; } return s; }
  function flask(x, c) { return ball(x, 72, 23, c) + rect(x - 6, 32, 12, 18, c, 2); }
  function bulb(x) { return ball(x, 56, 23, '#fef9c3') + path('M' + (x - 9) + ',62 L' + (x - 4) + ',48 L' + (x + 4) + ',62 L' + (x + 9) + ',48', OR, 3) + rect(x - 9, 80, 18, 15, '#94a3b8', 2); }
  function balloon(x, c) { return '<ellipse cx="' + x + '" cy="54" rx="20" ry="24" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',79 V100', INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(flask(80, '#bfdbfe') + sep(118) + flask(156, '#bfdbfe') + sep(194) + big(298, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figShell = centred(atom(90, 8), 110);
  var figSingle = centred(ball(66, 44, 11, '#c4b5fd') + ball(104, 82, 11, '#c4b5fd') + ball(142, 48, 11, '#c4b5fd') + sep(170) + ball(200, 64, 11, '#93c5fd') + ball(221, 64, 11, '#93c5fd'), 57);
  var figAir = centred(rect(54, 34, 100, 20, '#93c5fd', 2) + rect(54, 58, 27, 20, '#fca5a5', 2) + rect(54, 82, 5, 16, '#8b5cf6', 1), 96);

  /* learning part 2 */
  var figBulb = centred(bulb(86), 114);
  var figWeld = centred(rect(54, 82, 46, 14, '#94a3b8', 2) + rect(104, 82, 46, 14, '#94a3b8', 2) + path('M126,34 L104,66', '#475569', 9) + ball(66, 70, 7, '#c4b5fd') + ball(84, 70, 7, '#c4b5fd') + ball(122, 70, 7, '#c4b5fd') + ball(140, 70, 7, '#c4b5fd'), 98);
  var figGlow = centred(rect(54, 54, 100, 20, '#fb923c', 10) + path('M46,64 H54 M154,64 H164', INK, 4), 95);

  /* learning part 3 */
  var figHelium = centred(balloon(80, '#fca5a5') + sep(116) + rect(134, 36, 56, 58, '#e2e8f0', 8) + '<circle cx="162" cy="65" r="16" fill="#fff" stroke="' + INK + '" stroke-width="3"/>', 75);
  var figXenon = centred(ball(104, 64, 17, '#a5b4fc') + path('M86,64 H74 M122,64 H134', INK, 5) + ball(64, 64, 10, '#bef264') + ball(144, 64, 10, '#bef264'), 96);

  /* questions */
  var figC1 = card(ball(78, 58, 22, '#fed7aa') + path('M104,64 Q118,56 132,64 M104,76 Q118,68 132,76', BL, 4) + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figC2 = card(rect(54, 54, 100, 20, '#fb923c', 10) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP1 = card(ball(72, 64, 13, '#c4b5fd') + ball(106, 64, 13, '#c4b5fd') + sep(136) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(bulb(86) + sep(126) + big(264, 84, '?', RED, 54), 126);
  var figP3 = card(balloon(76, '#fca5a5') + sep(110) + '<ellipse cx="142" cy="84" rx="12" ry="13" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP4 = card('<path d="M58,56 L78,38 H142 V76 L122,94 H58 Z M58,56 H122 V94 M122,56 L142,38" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(162) + big(282, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M108,38 V90 M84,92 H132 M66,48 H150 M66,48 V62 M150,48 V62', INK, 4) + rect(54, 62, 24, 8, '#94a3b8', 2) + rect(138, 62, 24, 8, '#94a3b8', 2) + sep(182) + big(290, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 48, 32, 50, '#f87171', 8) + rect(72, 34, 12, 12, '#475569', 2) + sep(112) + balloon(146, '#93c5fd') + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 42, 24, 34, '#fde68a', 3) + rect(86, 42, 24, 34, '#bbf7d0', 3) + rect(116, 42, 24, 34, '#fbcfe8', 3) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(rect(56, 34, 12, 62, '#bae6fd', 1) + rect(92, 34, 12, 62, '#bae6fd', 1) + ball(80, 50, 5, '#c4b5fd') + ball(80, 66, 5, '#c4b5fd') + ball(80, 82, 5, '#c4b5fd') + sep(122) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(atom(90, 8) + sep(138) + rect(156, 34, 80, 20, '#93c5fd', 2) + rect(156, 58, 22, 20, '#fca5a5', 2) + rect(156, 82, 5, 16, '#8b5cf6', 1), 53);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-argon',
    version: 1,
    minutes: 45,
    summary: q('Khí hiếm có lớp ngoài đã đầy nên hầu như không phản ứng. Nhờ “lười” mà chúng làm được nhiều việc.', 'Noble gases have full outer shells, so they hardly react. That very laziness makes them useful.'),
    terms: [q('khí hiếm', 'noble gas'), q('khí trơ', 'inert gas'), q('lớp electron ngoài cùng', 'outer electron shell'), q('argon', 'argon')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoa Scientific Fact', verified: '2026-12-27', title: q('Khí argon được gọi là khí lười, có đúng không?', 'Is argon really the lazy gas? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=M_VZvhKAzvo' },
      { kind: 'video', lang: 'en', source: 'Periodic Videos', verified: '2026-12-27', title: q('Argon trong loạt phim bảng tuần hoàn (tiếng Anh)', 'Argon, from the Periodic Table of Videos'), url: 'https://www.youtube.com/watch?v=N0Gw6-xMLlo' }
    ],
    steps: {
      hook: {
        scenario: q('Ông Rayleigh cân khí nitrogen. Nitrogen lấy từ không khí lần nào cũng nặng hơn nitrogen làm từ ammonia chừng nửa phần trăm. Ông cân lại mấy năm trời, vẫn vậy.', 'Rayleigh was weighing nitrogen. Nitrogen from the air was always about half a percent heavier than nitrogen made from ammonia. He weighed it again for years, and it never changed.'),
        prompt: q('Vì sao có chỗ chênh ấy?', 'Where does the gap come from?'),
        figure: { svg: figHook, alt: q('Hai bình khí trông giống nhau.', 'Two flasks of gas that look alike.') },
        options: [
          { text: q('Cân của ông bị hỏng', 'His balance was broken') },
          { text: q('Nitrogen có loại nặng, loại nhẹ', 'Nitrogen comes in heavy and light kinds') },
          { text: q('Trong không khí lẫn một khí lạ nặng hơn', 'The air hides a heavier unknown gas') }
        ],
        answer: 2,
        reveal: q('Trong không khí có một khí chưa ai biết, nặng hơn nitrogen và không chịu phản ứng với thứ gì. Rút hết oxygen ra rồi, nó vẫn nằm lẫn trong nitrogen, làm bình khí nặng thêm. Người ta gọi nó là argon, tiếng Hy Lạp nghĩa là lười. Con đang hít nó đấy.', 'The air held a gas nobody knew, heavier than nitrogen and unwilling to react with anything. With all the oxygen taken out, it still hid among the nitrogen and made the flask heavier. They named it argon, from the Greek for lazy. You are breathing it now.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-argon/quiet-gas',
        tasks: [
          { id: 'c10he-t1', auto: true, text: q('Mở Lớp ngoài đầy chưa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the outer shell full. Get 4 cases right on the first guess.') },
          { id: 'c10he-t2', auto: true, text: q('Mở Chọn khí cho việc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick a gas for the job. Get 4 cases right on the first guess.') },
          { id: 'c10he-t3', auto: false, text: q('Tìm một chỗ có khí hiếm: biển hiệu, bóng đèn, bóng bay. Đừng nhìn thẳng vào tia hàn, hại mắt lắm. Kể rồi đánh dấu.', 'Find a noble gas at work: a sign, a bulb, a balloon. Never look straight at a welding arc, as it harms your eyes. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao nó lười?', 'Why so lazy?'), items: [
              { svg: figShell, alt: q('Nguyên tử có lớp ngoài đầy tám chấm.', 'An atom whose outer shell has eight dots.'), text: q('Argon có **8 electron** lớp ngoài: **đã đầy**. Nó khó cho đi, cũng khó nhận thêm, nên hầu như **không phản ứng**.', 'Argon has **8 electrons** in its outer shell: **full**. It hardly gives or takes any, so it barely **reacts**.') },
              { svg: figSingle, alt: q('Các hạt đi lẻ, bên cạnh là một cặp.', 'Lone balls beside a joined pair.'), text: q('Vì vậy nó **đi một mình**, từng nguyên tử rời. Còn nitrogen, oxygen thì đi **từng đôi** N₂, O₂.', 'So it goes **alone**, atom by atom, while nitrogen and oxygen go in **pairs**, N₂ and O₂.') },
              { svg: figAir, alt: q('Ba thanh dài ngắn khác nhau.', 'Three bars of different lengths.'), text: q('Trong không khí: nitrogen **78%**, oxygen **21%**, còn argon gần **1%**, đứng **thứ ba**.', 'In air: nitrogen **78%**, oxygen **21%**, and argon nearly **1%**, in **third** place.') }
          ] },
          { type: 'check', question: mc('c10he-c1', 'predict',
            q('Mỗi hơi con hít vào đều có argon. Argon ấy đi đâu?', 'Every breath you take in has argon in it. Where does that argon go?'),
            [
              [q('Tế bào dùng nó để lấy năng lượng thay cho oxygen', 'Cells use it for energy in place of oxygen'), q('Muốn dùng thì tế bào phải làm nó phản ứng được đã.', 'To use it, a cell would have to make it react.')],
              [q('Nó lại ra theo hơi thở, còn y nguyên', 'It goes back out with your breath, unchanged'), q('Cơ thể không có cách nào bắt nó phản ứng.', 'Your body has no way to make it react.'), true],
              [q('Nó bám trong phổi, càng lớn càng nhiều', 'It sticks in the lungs and builds up with age'), q('Nó có chịu bám vào thứ gì không?', 'Does it care to stick to anything?')],
              [q('Nó đổi thành CO₂ rồi mới ra ngoài', 'It turns into CO₂ and then leaves'), q('Trong CO₂ có nguyên tử argon nào không?', 'Is there any argon atom in CO₂?')]
            ],
            q('Suốt đời con hít thở argon mà chẳng ai nhắc. Cũng vì nó im lặng như vậy nên mãi tới năm 1894 loài người mới biết có nó.', 'You breathe argon all your life and nobody mentions it. Being so quiet, it stayed unknown to people until 1894.'),
            { svg: figC1, alt: q('Khuôn mặt và làn hơi thở.', 'A face and a breath.') }) },
          { type: 'chain', title: q('Việc cho kẻ lười', 'Jobs for a lazy gas'), items: [
              { svg: figBulb, alt: q('Bóng đèn dây tóc.', 'A filament bulb.'), text: q('Trong **bóng đèn dây tóc**, argon ngồi quanh sợi dây nóng rực, **chiếm chỗ của oxygen**, nên dây không cháy.', 'In a **filament bulb**, argon sits round the white-hot wire, **keeping oxygen out**, so it does not burn.') },
              { svg: figWeld, alt: q('Mỏ hàn và lớp khí phủ mối hàn.', 'A torch with gas covering the joint.'), text: q('**Thợ hàn** cho argon phủ lên chỗ kim loại đang chảy. Không khí **không chạm vào** được, mối hàn sáng đẹp.', '**Welders** let argon cover the molten metal. Air **cannot touch** it, and the joint stays bright.') },
              { svg: figGlow, alt: q('Ống thuỷ tinh sáng màu cam.', 'A glass tube glowing orange.'), text: q('Cho **điện** chạy qua ống khí loãng, khí **phát sáng**: neon **đỏ cam**, argon **tím nhạt**.', 'Pass **electricity** through thin gas and it **glows**: neon **orange-red**, argon **pale violet**.') }
          ] },
          { type: 'check', question: mc('c10he-c2', 'explain',
            q('Ống đèn neon kín mít sáng suốt nhiều năm mà không cần bơm thêm khí. Vì sao khí không cạn?', 'A sealed neon tube glows for years with no gas added. Why does the gas not run out?'),
            [
              [q('Vì ống thật ra có lỗ nhỏ để hút thêm khí ngoài vào', 'Because the tube has a tiny hole that lets in more gas'), q('Không khí lọt vào thì ống còn sáng đỏ cam không?', 'If air got in, would it still glow orange-red?')],
              [q('Vì khí ấy cháy rất chậm', 'Because the gas burns very slowly'), q('Cháy thì cần khí nào? Trong ống có khí ấy không?', 'What gas does burning need? Is it in the tube?')],
              [q('Vì nó sáng mà không cháy: electron nhảy lên rồi rơi về chỗ cũ', 'Because it glows but does not burn: electrons hop up and fall back'), q('Lúc rơi về, electron nhả ra ánh sáng. Nguyên tử vẫn là nguyên tử ấy.', 'Falling back, an electron gives off light. The atom is still the same atom.'), true],
              [q('Vì điện biến thành khí mới', 'Because electricity turns into new gas'), q('Dòng điện có tạo ra được nguyên tử không?', 'Can a current create atoms?')]
            ],
            q('Nhiều loại đèn led bẻ cong bây giờ cũng gọi là “đèn neon”, nhưng bên trong không có chút neon nào.', 'Many bendy LED strips are now called “neon” too, yet they hold no neon at all.'),
            { svg: figC2, alt: q('Ống đèn đang sáng.', 'A glowing tube.') }) },
          { type: 'chain', title: q('Họ hàng của argon', 'The rest of the family'), items: [
              { svg: figHelium, alt: q('Bóng bay và máy quét hình vòng.', 'A balloon and a ring-shaped scanner.'), text: q('**Helium** nhẹ nên nâng bóng bay. Nó hoá lỏng ở **−269 °C**, dùng làm lạnh **máy cộng hưởng từ**.', '**Helium** is light, so it lifts balloons. It turns liquid at **−269 °C** and chills **MRI scanners**.') },
              { svg: figXenon, alt: q('Một hạt lớn nối với hai hạt nhỏ.', 'A large ball joined to two small ones.'), text: q('Có lười tuyệt đối không? Năm **1962**, người ta bắt được **xenon** liên kết với **fluorine**. Sách phải sửa lại.', 'Are they lazy without exception? In **1962** chemists got **xenon** to bond with **fluorine**, and books had to be changed.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ electron như chấm trên vòng tròn. Thật ra chúng là đám mây, nhưng cách đếm lớp ngoài vẫn đúng.', 'Electrons are drawn here as dots on a ring. They are really clouds, but counting the outer shell still works.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lớp ngoài của nó đầy chưa?', 'Ask: is its outer shell full?') },
        keyPoints: [
          { svg: figShell, alt: q('Lớp ngoài đầy tám.', 'A full shell of eight.'), text: q('Lớp ngoài đầy nên hầu như không phản ứng.', 'A full outer shell hardly reacts.') },
          { svg: figAir, alt: q('Ba thanh tỉ lệ.', 'Three bars.'), text: q('Argon chiếm gần một phần trăm không khí.', 'Argon is nearly a hundredth of air.') },
          { svg: figWeld, alt: q('Khí phủ mối hàn.', 'Gas over a joint.'), text: q('Dùng để che cho thứ khác khỏi oxygen.', 'It shields other things from oxygen.') }
        ],
        links: [
          { lesson: 'c10-periodic-table', note: q('Con đã biết khí hiếm đứng ở cột cuối của bảng. Bài này cho thấy vì sao cả cột ấy có tính giống nhau, và chúng làm được việc gì.', 'You know the noble gases fill the last column. This lesson shows why that whole column behaves alike, and what it is good for.') }
        ]
      },
      practice: {
        questions: [
          mc('c10he-p1', 'find-error',
            q('Một bạn viết: “Argon là khí hiếm, nên trong không khí hầu như không có.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Argon is a rare gas, so the air has hardly any.” Where is the slip?'),
            [
              [q('Argon là kim loại, đâu phải là khí', 'Argon is a metal and not a gas'), q('Ở nhiệt độ phòng, con có thấy cục argon nào chưa?', 'Have you ever seen a lump of argon at room temperature?')],
              [q('Trong không khí chỉ có oxygen thôi', 'The air is made of oxygen and nothing else'), q('Khí nào chiếm gần bốn phần năm không khí?', 'Which gas makes up nearly four fifths of air?')],
              [q('Khí hiếm chỉ có ở ngoài vũ trụ', 'Rare gases exist just in outer space'), q('Bóng bay ở chợ được bơm khí gì?', 'What gas fills party balloons?')],
              [q('Argon còn nhiều hơn CO₂, chữ “hiếm” là tên cũ để lại', 'There is more argon than CO₂; “rare” is just an old name'), q('Nó chiếm gần một phần trăm, hơn CO₂ chừng hai mươi lần.', 'It is nearly a hundredth of the air, some twenty times the CO₂.'), true]
            ],
            q('Vì vậy nhiều người gọi nhóm này là khí trơ hoặc khí quý. Hiếm thật là xenon: chừng mười triệu phần không khí mới có một phần.', 'So many people call this group inert or noble gases. Xenon is the truly rare one: about a single part in ten million of air.'),
            { svg: figP1, alt: q('Hai nguyên tử argon.', 'Two argon atoms.') }),
          mc('c10he-p2', 'what-if',
            q('Bóng đèn dây tóc bơm argon. Nếu bơm oxygen vào thay thì khi bật lên sẽ thế nào?', 'A filament bulb is filled with argon. What if it were filled with oxygen and switched on?'),
            [
              [q('Sáng lâu hơn, vì oxygen giúp đèn thở', 'It lasts longer, as oxygen helps it breathe'), q('Dây tóc nóng hơn hai nghìn độ gặp oxygen thì ra sao?', 'What does oxygen do to a wire at over two thousand degrees?')],
              [q('Vẫn như cũ, vì khí nào cũng trong suốt như nhau', 'Just the same as before, since all these gases are clear'), q('Ngoài chuyện trong suốt, hai khí này khác nhau chỗ nào?', 'Apart from being clear, how do these gases differ?')],
              [q('Loé lên rồi tắt hẳn, vì dây tóc cháy đứt', 'It flashes and dies, as the filament burns through'), q('Argon ở đó chính là để không cho chuyện này xảy ra.', 'Argon is there to keep just this from happening.'), true],
              [q('Đèn đổi sang màu đỏ cam', 'It turns orange-red instead'), q('Màu đỏ cam ấy là của khí nào?', 'Which gas gives that orange-red?')]
            ],
            q('Vì vậy bóng đèn chỉ cần nứt một đường nhỏ là hỏng. Bóng vừa tắt rất nóng, đừng chạm tay vào.', 'That is why a small crack kills a bulb. A bulb just switched off is very hot, so do not touch it.'),
            { svg: figP2, alt: q('Bóng đèn dây tóc.', 'A filament bulb.') }),
          mc('c10he-p3', 'explain',
            q('Bóng cao su bơm helium buộc thật chặt mà sáng hôm sau đã xẹp, rơi xuống sàn. Bóng con thổi bằng miệng thì căng lâu hơn. Vì sao?', 'A rubber balloon of helium, tied tight, is limp on the floor by morning. The balloon you blew up stays firm longer. Why?'),
            [
              [q('Vì helium phản ứng với cao su nên bị ăn mất dần dần', 'Because helium reacts with the rubber and is slowly eaten up'), q('Helium có chịu phản ứng với cao su không?', 'Is helium willing to react with rubber?')],
              [q('Vì nguyên tử helium rất nhỏ, đi lẻ, lách qua được vỏ cao su', 'Because lone helium atoms are tiny enough to slip through rubber'), q('Không khí gồm phân tử to hơn nên lọt chậm hơn.', 'Air is made of bigger molecules, so it leaks more slowly.'), true],
              [q('Vì ban đêm trời lạnh làm cho helium đông lại thành nước trong bóng', 'Because the cold night turns the helium into liquid inside the balloon'), q('Helium phải lạnh tới đâu mới hoá lỏng?', 'How cold must helium be to turn liquid?')],
              [q('Vì helium bay lên phía trên đỉnh bóng rồi biến mất', 'Because helium rises to the top of the balloon and vanishes'), q('Nguyên tử có tự biến mất được không?', 'Can atoms simply vanish?')]
            ],
            q('Loại bóng tráng bạc giữ helium được cả tuần vì màng kim loại kín hơn. Đừng thả bóng lên trời: nó rơi xuống thành rác, chim và rùa nuốt phải thì chết.', 'Foil balloons hold helium for a week, as a metal film is tighter. Do not let balloons go: they come down as litter, and birds and turtles die from swallowing them.'),
            { svg: figP3, alt: q('Quả bóng căng và quả bóng xẹp.', 'A full balloon and a limp one.') }),
          {
            id: 'c10he-p4', type: 'numeric', kind: 'compute',
            prompt: q('Phòng con dài 5 m, rộng 4 m, cao 3 m. Mỗi mét khối không khí có khoảng 9 lít argon. Trong phòng có bao nhiêu lít argon?', 'Your room is 5 m long, 4 m wide and 3 m high. Each cubic metre of air has about 9 litres of argon. How many litres of argon are in the room?'),
            figure: { svg: figP4, alt: q('Căn phòng hình hộp.', 'A box-shaped room.') },
            answer: 540, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 60, feedback: q('Đó là số mét khối. Mỗi mét khối có mấy lít argon?', 'That is the number of cubic metres. How much argon is in each?') },
              { value: 180, feedback: q('Con mới tính nền nhà. Còn chiều cao?', 'You used just the floor. What about the height?') }
            ],
            wrongFeedback: q('Phòng có bao nhiêu mét khối?', 'How many cubic metres is the room?'),
            hint: q('5 × 4 × 3 = 60.', '5 × 4 × 3 = 60.'),
            explain: q('5 × 4 × 3 = 60 mét khối, 60 × 9 = 540 lít, bằng hơn hai mươi bình nước loại to. Vậy mà con chưa từng nhận ra nó.', '5 × 4 × 3 = 60 cubic metres, 60 × 9 = 540 litres, as much as over twenty big water jugs. Yet you never noticed it.')
          },
          {
            id: 'c10he-p5', type: 'order', kind: 'predict',
            prompt: q('Ông Ramsay lôi được argon ra khỏi không khí. Xếp các bước.', 'Ramsay managed to pull argon out of the air. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy không khí, rút hết oxygen ra', 'Take some air and remove all its oxygen') },
              { text: q('Cho phần còn lại chạy qua magnesium nóng để giữ nitrogen', 'Pass the rest over hot magnesium to trap the nitrogen') },
              { text: q('Còn sót một ít khí không gì bắt được', 'A little gas is left that nothing will catch') },
              { text: q('Soi ánh sáng của nó, gặp những vạch màu lạ', 'Study its light and meet lines of unknown colours') }
            ],
            wrongFeedback: q('Muốn soi ánh sáng của khí lạ thì phải có khí ấy trong tay chưa?', 'Must you have the strange gas in hand before studying its light?'),
            hint: q('Rút oxygen, giữ nitrogen, còn sót, soi.', 'Oxygen out, nitrogen trapped, leftover, light.'),
            explain: q('Mỗi nguyên tố có bộ vạch màu riêng như dấu vân tay. Vạch lạ nghĩa là nguyên tố lạ.', 'Each element has its own set of coloured lines, like a fingerprint. Unknown lines mean an unknown element.')
          },
          mc('c10he-p6', 'compute',
            q('Cùng một bình: khí lấy từ không khí nặng 2310 mg, khí làm từ ammonia nặng 2299 mg. Giả sử cân lệch nhiều nhất 1 mg. Chỗ chênh gấp mấy lần mức lệch của cân?', 'In the same flask, gas from air weighs 2310 mg and gas made from ammonia 2299 mg. Say the balance is off by 1 mg at most. How many times that is the gap?'),
            [
              [q('11 lần', '11 times'), q('2310 − 2299 = 11 mg. Chênh vậy thì không đổ cho cân được.', '2310 − 2299 = 11 mg. Such a gap cannot be blamed on the balance.'), true],
              [q('2310 lần', '2310 times'), q('Đó là cả khối khí. Đề hỏi chỗ chênh.', 'That is the whole gas. The question asks for the gap.')],
              [q('4609 lần', '4609 times'), q('Con cộng hai số. Muốn biết chênh thì làm gì?', 'You added them. How do you find a gap?')],
              [q('2299 lần', '2299 times'), q('Đó là khối khí từ ammonia. Chênh bao nhiêu mới là câu hỏi.', 'That is the gas from ammonia. The question is how far apart they are.')]
            ],
            q('Người khác có thể bỏ qua nửa phần trăm. Ông Rayleigh thì đo đi đo lại, và nhờ vậy ông cùng Ramsay được giải Nobel.', 'Others might have shrugged at half a percent. Rayleigh measured again and again, and it won him and Ramsay their Nobel prizes.'),
            { svg: figP6, alt: q('Chiếc cân đĩa.', 'A pair of scales.') })
        ]
      },
      apply: {
        intro: q('Bình helium ở tiệc sinh nhật, bộ thẻ bài, và cửa kính đắt gấp ba.', 'A helium tank at a party, a set of cards, and a window at three times the price.'),
        questions: [
          mc('c10he-a1', 'real-world',
            q('Tiệc sinh nhật có bình helium để bơm bóng. Bạn con định ngậm vòi bình, hít một hơi cho giọng the thé. Con làm gì?', 'At a birthday party there is a helium tank for balloons. Your friend wants to put the nozzle in their mouth for a squeaky voice. What do you do?'),
            [
              [q('Kéo bạn ra khỏi bình, gọi người lớn khoá van lại', 'Pull your friend away and get an adult to shut the valve'), q('Khí nén phun rất mạnh, có thể làm rách phổi và gây chết người.', 'Compressed gas bursts out and can tear the lungs and kill.'), true],
              [q('Bảo bạn hít thật nhanh một hơi thôi cho an toàn', 'Tell them to take just a quick puff to be safe'), q('Khí trong bình đang bị nén mạnh cỡ nào?', 'How hard is the gas in that tank being squeezed?')],
              [q('Để bạn làm vì helium có độc đâu', 'Let them, as helium is no poison'), q('Không độc thì có thay được oxygen không?', 'Not a poison, but can it stand in for oxygen?')],
              [q('Quay clip lại rồi tới lượt mình', 'Film it and then take your own turn'), q('Nếu bạn ngã xuống thì ai giúp?', 'If your friend falls, who will help?')]
            ],
            q('Ai đã hít mà ngất, khó thở hay đau ngực thì gọi 115 ngay. Bóng bay bán ngoài đường nhiều khi bơm hydrogen, gặp lửa hay thuốc lá là bùng cháy.', 'If someone who inhaled it faints, struggles to breathe or has chest pain, call 115 at once. Street balloons are often filled with hydrogen, which bursts into flame near fire or cigarettes.'),
            { svg: figA1, alt: q('Bình khí và bóng bay.', 'A gas tank and a balloon.') }),
          mc('c10he-a2', 'connect',
            q('Cả lớp đổi thẻ bài. Bạn Minh đã đủ bộ nên ai rủ đổi cũng lắc đầu. Minh giống nguyên tử nào?', 'The whole class is swapping cards. Minh has a full set, so Minh turns down every swap. Which atom is Minh like?'),
            [
              [q('Sodium, thừa một electron', 'Sodium, with a single electron to spare'), q('Bạn có thẻ thừa thì có muốn đổi không?', 'Would someone with a spare card want to swap?')],
              [q('Chlorine, thiếu một electron', 'Chlorine, short of a single electron'), q('Bạn thiếu đúng một thẻ thì sẽ làm gì?', 'What would someone missing a single card do?')],
              [q('Oxygen, thiếu hai electron', 'Oxygen, short of a pair of electrons'), q('Thiếu hai thẻ thì có ngồi yên không?', 'Would someone missing a pair sit still?')],
              [q('Argon, lớp ngoài đã đầy', 'Argon, with its outer shell full'), q('Đủ rồi thì chẳng cần cho ai, cũng chẳng cần lấy của ai.', 'With a full set there is no need to give or take.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: Minh có thể đổi ý vì thương bạn. Nguyên tử thì không có ý muốn, nó chỉ ở trạng thái năng lượng thấp nhất.', 'The picture breaks at one point: Minh may relent out of kindness. Atoms want nothing; they just sit at the lowest energy.'),
            { svg: figA2, alt: q('Ba tấm thẻ bài.', 'Three trading cards.') }),
          {
            id: 'c10he-a3', type: 'open', kind: 'explain',
            prompt: q('Người bán cửa sổ nói với mẹ: “Kính này bơm argon, khí quý hiếm, thở vào rất khoẻ người, nên đắt gấp ba.” Con nói gì với mẹ?', 'A window seller tells Mum: “This glass is filled with argon, a precious gas that is healthy to breathe, so it costs three times as much.” What do you tell her?'),
            figure: { svg: figA3, alt: q('Cửa kính hai lớp có khí ở giữa.', 'A double window with gas between the panes.') },
            points: [
              q('Argon có sẵn trong không khí, không hiếm.', 'Argon is in ordinary air and is not rare.'),
              q('Nó không giúp gì cho sức khoẻ.', 'It does nothing for health.'),
              q('Ích thật là bớt nóng truyền qua kính.', 'Its real use is slowing heat through glass.')
            ],
            model: q('Mẹ ơi, argon có sẵn trong không khí nhà mình, hít vào lại thở ra, không bổ gì. Nó nằm kín giữa hai lớp kính nên mình cũng đâu có thở. Ích thật của nó là làm nhiệt truyền qua chậm hơn, phòng đỡ nóng. Mình hỏi con số cách nhiệt rồi so giá vài chỗ.', 'Mum, argon is already in the air at home. We breathe it in and out and it does us no good. It is sealed between the panes, so we would not breathe it anyway. What it really does is slow the heat, so the room stays cooler. Let us ask for the insulation figure and compare prices.'),
            explain: q('Người bán nói đúng một nửa thì khó cãi nhất. Tách ra: phần nào đo được, phần nào chỉ nghe cho sang.', 'A half-true pitch is the hardest to answer. Split it: which part can be measured, and which just sounds grand?')
          }
        ],
        mission: q('Cùng người lớn: mua một bóng cao su bơm helium ở tiệm, và tự thổi một bóng bằng miệng to cỡ đó. Buộc chặt, để trong phòng. Sáng và tối lấy sợi dây đo vòng bụng của hai quả. Quả nào nhỏ đi nhanh hơn?', 'With an adult: get a rubber helium balloon from a shop and blow up another by mouth to the same size. Tie both tight and keep them indoors. Morning and night, measure round each with string. Which shrinks faster?')
      },
      review: {
        cards: [
          { id: 'c10he-r1', front: q('Vì sao khí hiếm ít phản ứng?', 'Why do noble gases hardly react?'), back: q('Vì lớp electron ngoài cùng đã đầy.', 'Their outer electron shell is full.') },
          { id: 'c10he-r2', front: q('Argon chiếm bao nhiêu không khí?', 'How much of the air is argon?'), back: q('Gần một phần trăm, đứng thứ ba.', 'Nearly a hundredth, in third place.') },
          { id: 'c10he-r3', front: q('Argon được tìm ra nhờ đâu?', 'How was argon found?'), back: q('Nhờ nitrogen lấy từ không khí nặng hơn một chút.', 'Nitrogen from air was slightly too heavy.') },
          { id: 'c10he-r4', front: q('Vì sao thợ hàn dùng argon?', 'Why do welders use argon?'), back: q('Để che kim loại nóng khỏi oxygen.', 'To keep oxygen off the hot metal.') },
          { id: 'c10he-r5', front: q('Khí hiếm có bao giờ phản ứng không?', 'Do noble gases ever react?'), back: q('Có, xenon liên kết được với fluorine.', 'Yes, xenon can bond with fluorine.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
