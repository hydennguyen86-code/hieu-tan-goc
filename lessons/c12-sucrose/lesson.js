/* Lesson: c12-sucrose — Saccharose và maltose (Hoá học 12, Chương 2, Bài 5). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-sucrose/pair-lab'].model, D = M.draw;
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
  function ring(x, y, r, n, fill) { var p = []; for (var i = 0; i < n; i += 1) { var a = (n === 5 ? -90 : 0) + i * 360 / n; p.push(Math.round(x + r * Math.cos(a * Math.PI / 180)) + ',' + Math.round(y + r * Math.sin(a * Math.PI / 180))); } return '<path d="M' + p.join(' L') + ' Z" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function vial(x, c) { return '<path d="M' + (x - 18) + ',18 V82 Q' + x + ',112 ' + (x + 18) + ',82 V18 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }

  function pair(x, y, r, n) { return ring(x, y, r, 6, '#fde68a') + path('M' + (x + r) + ',' + y + ' H' + (x + r + 40), INK, 4) + dot(x + r + 20, y, 10, '#dc2626') + ring(x + 2 * r + 40, y, r, n, n === 6 ? '#fde68a' : '#fed7aa'); }
  function cane(x, y) { return path('M' + x + ',' + (y + 44) + ' V' + (y - 30), '#a16207', 16) + path('M' + (x - 9) + ',' + (y + 20) + ' H' + (x + 9) + ' M' + (x - 9) + ',' + (y - 4) + ' H' + (x + 9), INK, 4) + path('M' + x + ',' + (y - 30) + ' L' + (x - 24) + ',' + (y - 46) + ' M' + x + ',' + (y - 30) + ' L' + (x + 24) + ',' + (y - 46), '#16a34a', 7); }
  function lemon(x, y) { return dot(x, y, 24, '#a3e635') + dot(x + 28, y, 6, '#65a30d'); }

  var figHook = card(pot(66, 74, '#d97706') + sep(130) + lemon(170, 62) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSuc = card(pair(92, 62, 36, 5) + sep(262) + cane(326, 64), 126);
  var figMal = card(pair(92, 62, 36, 6) + sep(262) + path('M326,104 V60', '#16a34a', 7) + [[318, 50], [334, 42], [318, 32], [334, 24]].map(function (p) { return dot(p[0], p[1], 8, '#eab308'); }).join(''), 126);
  var figForm = card(big(120, 74, 'C₁₂H₂₂O₁₁', INK, 34) + sep(232) + big(312, 74, '− H₂O', '#2563eb', 32), 126);

  /* learning part 2 */
  var figCut = card(pair(50, 62, 26, 5) + go(178, 62, 236, 62, INK) + ring(280, 62, 28, 6, '#86efac') + ring(350, 64, 28, 5, '#86efac'), 126);
  var figCu = card(vial(66, '#1d4ed8') + sep(126) + big(204, 74, 'Cu(OH)₂', INK, 30) + sep(280) + big(334, 74, 'OH', '#1d4ed8', 34), 126);
  var figInv = card(pot(72, 74, '#d97706') + sep(148) + ring(196, 48, 20, 6, '#fde68a') + ring(240, 80, 20, 5, '#fed7aa') + ring(292, 46, 20, 5, '#fed7aa') + ring(340, 80, 20, 6, '#fde68a'), 126);

  /* where you meet it */
  var figCane = card(cane(66, 64) + sep(134) + tile(168, 44, 34, 34, '#fff') + tile(210, 60, 34, 34, '#fff') + tile(196, 22, 28, 28, '#fff') + sep(274) + tile(304, 38, 60, 46, '#92400e'), 126);
  var figMalt = card(path('M58,104 V60', '#16a34a', 7) + [[50, 50], [66, 42], [50, 32], [66, 24]].map(function (p) { return dot(p[0], p[1], 8, '#eab308'); }).join('') + sep(120) + pot(200, 74, '#b45309') + sep(276) + tile(308, 32, 50, 66, '#fbbf24') + dot(320, 28, 9, '#fff') + dot(346, 28, 9, '#fff'), 126);

  /* questions */
  var figC1 = card(pair(36, 62, 22, 6) + sep(166) + pair(196, 62, 22, 5) + big(356, 84, '?', RED, 54), 126);
  var figC2 = card(pair(44, 62, 26, 5) + go(172, 62, 226, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(34, 36, 60, 52, '#92400e') + sep(122) + tile(150, 36, 60, 52, '#fff') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(30, 72, 90, 14, '#475569') + path('M120,78 H156', '#475569', 9) + tile(52, 50, 46, 20, '#fff') + sep(182) + fire(228, 80, 1) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M60,104 V60', '#16a34a', 7) + path('M60,72 Q36,60 34,36 M60,64 Q84,52 86,28', '#22c55e', 7) + sep(126) + pot(200, 74, '#fff') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(pair(44, 62, 26, 5) + go(172, 62, 216, 62, INK) + big(254, 74, 'Ag', '#475569', 36) + big(344, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(cane(54, 64) + go(96, 62, 146, 62, INK) + tile(170, 40, 60, 46, '#fff') + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(pot(70, 74, '#d97706') + steam(70, 28) + sep(142) + tile(172, 46, 88, 34, '#fcd9b6') + dot(214, 62, 9, '#dc2626') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(54) + man(110) + path('M66,54 H98', RED, 7) + sep(156) + man(188) + man(244) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(40, 26, 46, 78, '#dc2626') + sep(120) + man(172) + go(200, 62, 256, 62, INK) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(pair(40, 62, 24, 5) + sep(168) + pair(202, 62, 24, 6) + big(360, 72, 'Ag', '#475569', 28), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-sucrose',
    version: 1,
    minutes: 45,
    summary: q('Đường mía là glucose và fructose nắm tay nhau. Đường mạch nha là hai glucose. Cách nắm tay quyết định chúng phản ứng ra sao.', 'Cane sugar is glucose and fructose holding hands. Malt sugar is two glucose. The way they hold hands decides how they react.'),
    terms: [q('saccharose', 'sucrose'), q('maltose', 'maltose'), q('disaccharide', 'disaccharide'), q('thuỷ phân', 'hydrolysis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 5: Saccharose và maltose', 'Grade 12 chemistry: sucrose and maltose (Vietnamese)'), url: 'https://www.youtube.com/watch?v=j0kc2JWReo0' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Disaccharide: sucrose, maltose, lactose (tiếng Anh)', 'Disaccharides - Sucrose, Maltose, Lactose'), url: 'https://www.youtube.com/watch?v=eMD-gGsuGRc' }
    ],
    steps: {
      hook: {
        scenario: q('Nấu nước đường làm bánh trung thu, bà vắt vào nửa trái chanh. Hũ nước đường để cả năm vẫn sánh mịn. Hũ quên cho chanh thì đóng hạt lạo xạo.', 'Making syrup for mooncakes, Grandma squeezes in half a lemon. That jar stays smooth for a year. The jar where she forgot the lemon turns gritty.'),
        prompt: q('Chanh đã làm gì với đường?', 'What did the lemon do to the sugar?'),
        figure: { svg: figHook, alt: q('Nồi nước đường và trái chanh.', 'A pot of syrup and a lemon.') },
        options: [
          { text: q('Làm đường bay hơi bớt', 'It made some sugar evaporate') },
          { text: q('Cắt phân tử đường làm đôi', 'It cut sugar molecules in two') },
          { text: q('Giữ cho nước không bay đi', 'It kept the water from leaving') }
        ],
        answer: 2,
        reveal: q('Đường mía là hai đường đơn nối nhau. Acid của chanh và sức nóng cắt một phần thành glucose và fructose. Ba loại đường lẫn lộn thì khó xếp thành tinh thể, nên nước đường cứ sánh mịn. Người thợ bánh làm vậy từ lâu, trước khi biết hoá học.', 'Cane sugar is two single sugars joined together. Lemon acid and heat cut some of it into glucose and fructose. Three sugars jumbled together find it hard to line up as crystals, so the syrup stays smooth. Bakers did this long before the chemistry was known.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-sucrose/pair-lab',
        tasks: [
          { id: 'c12su-t1', auto: true, text: q('Mở Cắt ra được gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What pieces. Get 4 cases right on the first guess.') },
          { id: 'c12su-t2', auto: true, text: q('Mở Tráng bạc không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Mirror or not. Get 4 cases right on the first guess.') },
          { id: 'c12su-t3', auto: false, text: q('Đọc nhãn một lon nước ngọt ở nhà: bao nhiêu gam đường? Chia cho 4 để ra số muỗng cà phê. Làm xong thì đánh dấu.', 'Read the label on a soft drink at home: how many grams of sugar? Divide by 4 to get teaspoons. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai vòng nắm tay nhau', 'Two rings holding hands'), items: [
              { svg: figSuc, alt: q('Glucose nối fructose; cây mía.', 'Glucose joined to fructose; sugar cane.'), text: q('**Saccharose** (đường mía): một **glucose** nối một **fructose** qua một nguyên tử O.', '**Sucrose** (cane sugar): one **glucose** joined to one **fructose** through an O atom.') },
              { svg: figMal, alt: q('Glucose nối glucose; bông lúa.', 'Glucose joined to glucose; an ear of grain.'), text: q('**Maltose** (đường mạch nha): hai **glucose** nối nhau qua một nguyên tử O.', '**Maltose** (malt sugar): two **glucose** joined through an O atom.') },
              { svg: figForm, alt: q('C₁₂H₂₂O₁₁, mất một phân tử nước.', 'C₁₂H₂₂O₁₁, one water lost.'), text: q('Hai đường đơn nối nhau thì mất một **H₂O**. Cả hai chất đều là **C₁₂H₂₂O₁₁**, gọi là **disaccharide**.', 'Two single sugars join and lose one **H₂O**. Both substances are **C₁₂H₂₂O₁₁**, called **disaccharides**.') }
          ] },
          { type: 'check', question: mc('c12su-c1', 'explain',
            q('Maltose và saccharose đều gồm hai vòng nối nhau. Vậy mà maltose tráng bạc được ngay, saccharose thì không. Vì sao?', 'Maltose and sucrose are both two rings joined together. Yet maltose gives a silver mirror at once and sucrose does not. Why?'),
            [
              [q('Vì saccharose không có nhóm OH nào cả', 'Because sucrose has no OH group at all'), q('Saccharose tan rất nhiều trong nước. Nhờ nhóm nào?', 'Sucrose dissolves very well in water. Thanks to which group?')],
              [q('Vì maltose còn một vòng mở ra được', 'Maltose has one ring that can still open'), q('Vòng mở ra thì lộ nhóm CHO.', 'Once open, the ring shows a CHO group.'), true],
              [q('Vì trong phân tử maltose có sẵn bạc', 'Because maltose has silver in it already'), q('Công thức C₁₂H₂₂O₁₁ có chữ Ag nào không?', 'Is there any Ag in C₁₂H₂₂O₁₁?')],
              [q('Vì saccharose không tan trong thuốc thử', 'Because sucrose will not dissolve in the reagent'), q('Đường mía bỏ vào nước thì ra sao?', 'What does cane sugar do in water?')]
            ],
            q('Ở saccharose, cầu O nối đúng vào hai chỗ để mở vòng, nên cả hai vòng cùng bị khoá.', 'In sucrose, the O bridge sits right on the two places where rings open, so both are locked.'),
            { svg: figC1, alt: q('Maltose và saccharose.', 'Maltose and sucrose.') }) },
          { type: 'chain', title: q('Cắt ra và nhận biết', 'Cutting and testing'), items: [
              { svg: figCut, alt: q('Saccharose cắt thành hai đường đơn.', 'Sucrose cut into two single sugars.'), text: q('**Thuỷ phân** nhờ acid nóng hoặc enzyme cắt **cầu O**, trả lại hai đường đơn.', '**Hydrolysis** by hot acid or an enzyme cuts the **O bridge** and gives back two single sugars.') },
              { svg: figCu, alt: q('Dung dịch xanh lam nhờ nhóm OH.', 'A deep blue solution, thanks to OH.'), text: q('Cả hai có nhiều **OH** cạnh nhau, nên hoà tan **Cu(OH)₂** thành dung dịch **xanh lam**.', 'Both have **OH** groups side by side, so they dissolve **Cu(OH)₂** into a **deep blue** solution.') },
              { svg: figInv, alt: q('Các đường khác nhau lẫn lộn trong nồi.', 'Different sugars jumbled in a pot.'), text: q('Nhiều loại đường lẫn nhau thì **khó kết tinh**. Vì vậy mật ong và nước đường chanh sánh lỏng lâu.', 'Mixed sugars **crystallise poorly**. That is why honey and lemon syrup stay runny for long.') }
          ] },
          { type: 'check', question: mc('c12su-c2', 'predict',
            q('Hoà đường mía vào nước, thêm chút acid, đun cho thuỷ phân hết rồi trung hoà. Dung dịch mới ngọt thế nào so với lúc đầu?', 'Dissolve cane sugar, add a little acid, heat until all is hydrolysed, then neutralise. How sweet is it compared with the start?'),
            [
              [q('Nhạt hơn, vì đường đã mất bớt', 'Less sweet, as some sugar is gone'), q('Đường mất đi, hay tách thành hai loại đường khác?', 'Is sugar lost, or split into two other sugars?')],
              [q('Y như cũ, vì nguyên tử vẫn vậy', 'Just the same, as the atoms are the same'), q('Lưỡi nhận ra nguyên tử hay nhận ra hình dạng phân tử?', 'Does the tongue sense atoms or the shape of molecules?')],
              [q('Ngọt hơn, vì có fructose tự do', 'Sweeter, as fructose is set free'), q('Fructose ngọt nhất trong các đường quen thuộc.', 'Fructose is the sweetest of the common sugars.'), true],
              [q('Chua hẳn, vì đường hoá thành acid', 'Sour, as the sugar turned to acid'), q('Acid cho vào đã được trung hoà chưa?', 'Was the added acid neutralised?')]
            ],
            q('Nhà máy gọi đây là đường nghịch đảo. Nhân kẹo mềm và kem dùng nó để vừa ngọt vừa không bị lạo xạo.', 'Factories call it invert sugar. Soft sweets and ice cream use it to stay sweet and never gritty.'),
            { svg: figC2, alt: q('Saccharose bị cắt.', 'Sucrose being cut.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figCane, alt: q('Cây mía, đường phèn, đường thẻ.', 'Sugar cane, rock sugar, a slab of brown sugar.'), text: q('**Mía**, **thốt nốt**, **củ cải đường** đều cho saccharose. Đường phèn, đường thẻ cũng là nó.', '**Cane**, **palm** and **sugar beet** all give sucrose. Rock sugar and slab sugar are the same thing.') },
              { svg: figMalt, alt: q('Bông lúa, nồi mạch nha, ly bia.', 'An ear of grain, a pot of malt syrup, a glass of beer.'), text: q('**Mạch nha** giàu maltose: làm kẹo kéo, kẹo mè xửng, và là nguyên liệu nấu bia.', '**Malt syrup** is rich in maltose: it makes chewy sweets and is the starting point for beer.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ chỉ cho thấy hai vòng và cầu O. Các nhóm OH và chiều của liên kết không được vẽ.', 'The drawing shows just two rings and the O bridge. OH groups and the direction of the bond are left out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Saccharose và maltose.', 'Sucrose and maltose.') },
        keyPoints: [
          { svg: figSuc, alt: q('Glucose và fructose.', 'Glucose and fructose.'), text: q('Saccharose: glucose nối fructose. Maltose: hai glucose.', 'Sucrose: glucose with fructose. Maltose: two glucose.') },
          { svg: figCut, alt: q('Cắt cầu O.', 'Cutting the O bridge.'), text: q('Acid nóng hoặc enzyme cắt chúng thành đường đơn.', 'Hot acid or an enzyme cuts them into single sugars.') },
          { svg: figCu, alt: q('Xanh lam với Cu(OH)₂.', 'Deep blue with Cu(OH)₂.'), text: q('Cả hai hoà tan Cu(OH)₂; chỉ maltose tráng bạc ngay.', 'Both dissolve Cu(OH)₂; just maltose gives silver at once.') }
        ],
        links: [
          { lesson: 'c12-glucose', note: q('Vòng mở ra thì lộ nhóm CHO, tráng bạc được.', 'An open ring shows CHO and gives a silver mirror.') }
        ]
      },
      practice: {
        questions: [
          mc('c12su-p1', 'find-error',
            q('Chị nói: “Đường nâu là đồ tự nhiên, ăn thoải mái, không lo như đường trắng.” Chị nhầm ở đâu?', 'Sister says: “Brown sugar is natural, so eat freely; it is no worry, unlike white sugar.” Where is the slip?'),
            [
              [q('Đường trắng không phải làm từ cây mía', 'White sugar is not made from cane at all'), q('Đường trắng là đường gì được lọc sạch?', 'What sugar is refined to make white sugar?')],
              [q('Đường nâu hoàn toàn không có vị ngọt', 'Brown sugar has no sweet taste at all'), q('Con nếm thử đường nâu thấy sao?', 'What does brown sugar taste like?')],
              [q('Đường trắng chứa nhiều chất béo hơn', 'White sugar holds more fat than brown'), q('Trong đường có chất béo không?', 'Is there any fat in sugar?')],
              [q('Đường nâu cũng gần như toàn saccharose', 'Brown sugar is nearly all sucrose too'), q('Màu nâu chỉ là chút mật mía còn sót lại.', 'The brown is just a trace of molasses.'), true]
            ],
            q('Một muỗng cà phê đường, trắng hay nâu, nặng khoảng 4 g và cho khoảng 16 kcal.', 'A teaspoon of sugar, white or brown, weighs about 4 g and gives about 16 kcal.'),
            { svg: figP1, alt: q('Đường nâu và đường trắng.', 'Brown sugar and white sugar.') }),
          mc('c12su-p2', 'what-if',
            q('Thắng đường làm nước màu kho thịt, mẹ dừng khi đường vàng nâu. Nếu quên tắt bếp và cứ đun mãi thì đường thành gì?', 'Mum melts sugar into caramel for braised pork and stops when it is golden brown. If she forgets and keeps heating, what does it become?'),
            [
              [q('Fructose nguyên chất', 'Pure fructose'), q('Lửa lớn, lâu, có giữ nguyên được phân tử đường không?', 'Would long, fierce heat keep sugar molecules whole?')],
              [q('Nước đường trong suốt', 'A clear sugar syrup'), q('Nước trong đường đã đi đâu khi đun lâu?', 'Where does the water go on long heating?')],
              [q('Than đen, còn nước bay đi', 'Black carbon, as water leaves'), q('Lấy hết H và O dạng nước ra thì chỉ còn carbon.', 'Take out H and O as water, and carbon is left.'), true],
              [q('Tinh bột màu trắng', 'White starch'), q('Nhiệt làm phân tử nối dài ra hay vỡ ra?', 'Does heat build long chains or break them?')]
            ],
            q('Đường nóng chảy ở trên 160 °C, lại dính chặt vào da, nên bỏng nặng hơn nước sôi. Đứng xa khi thắng đường.', 'Sugar melts at over 160 °C and sticks to skin, so it burns worse than boiling water. Stand back when making caramel.'),
            { svg: figP2, alt: q('Chảo đường và lửa.', 'A pan of sugar and a flame.') }),
          mc('c12su-p3', 'explain',
            q('Nấu mạch nha, người ta giã mầm lúa, trộn với xôi nếp rồi ủ ấm qua đêm. Hôm sau xôi hoá nước ngọt. Mầm lúa giúp gì?', 'To make malt syrup, people pound sprouted grain, mix it with sticky rice and keep it warm overnight. Next day the rice is a sweet liquid. How do the sprouts help?'),
            [
              [q('Mầm lúa chứa sẵn rất nhiều đường mía bên trong', 'The sprouts are packed with cane sugar inside'), q('Nhai mầm lúa sống có ngọt như mía không?', 'Is a raw sprout as sweet as cane?')],
              [q('Mầm có enzyme cắt tinh bột thành maltose', 'Their enzymes cut starch into maltose'), q('Hạt nảy mầm vốn cần đường để nuôi cây con.', 'A sprouting seed needs sugar to feed the seedling.'), true],
              [q('Mầm hút hết nước nên xôi khô và ngọt', 'The sprouts drink the water, so the rice is sweet'), q('Xôi hôm sau khô đi hay hoá lỏng?', 'Is the rice drier next day, or runny?')],
              [q('Mầm đổi chất đạm của nếp thành đường', 'The sprouts turn rice protein into sugar'), q('Nếp có nhiều đạm hay nhiều tinh bột?', 'Is sticky rice mostly protein or starch?')]
            ],
            q('Phải ủ ấm chứ không nấu sôi ngay, vì sôi thì enzyme hỏng và nồi mạch nha không ngọt.', 'Keep it warm and do not boil it yet: boiling ruins the enzyme and the syrup will not turn sweet.'),
            { svg: figP3, alt: q('Mầm lúa và nồi xôi.', 'A sprout and a pot of sticky rice.') }),
          {
            id: 'c12su-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thuỷ phân hết 68,4 g saccharose (M = 342) rồi tráng bạc. Mỗi phân tử glucose hay fructose cho 2 Ag (M = 108). Được bao nhiêu gam bạc?', '68.4 g of sucrose (M = 342) is fully hydrolysed, then used for a silver mirror. Each glucose or fructose gives 2 Ag (M = 108). How many grams of silver form?'),
            figure: { svg: figP4, alt: q('Saccharose và bạc.', 'Sucrose and silver.') },
            answer: 86.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 43.2, feedback: q('Con mới tính một loại đường. Sau khi cắt có mấy phân tử?', 'You counted one sugar. How many molecules are there after cutting?') },
              { value: 21.6, feedback: q('Mỗi saccharose cho mấy đường đơn, mỗi đường đơn cho mấy Ag?', 'How many single sugars per sucrose, and how many Ag per sugar?') }
            ],
            wrongFeedback: q('68,4 : 342 là bao nhiêu mol?', 'How many moles is 68.4 : 342?'),
            hint: q('Mỗi saccharose cho hai đường đơn, tổng cộng 4 Ag.', 'Each sucrose gives two single sugars, so 4 Ag in all.'),
            explain: q('68,4 : 342 = 0,2 mol. 0,2 × 4 × 108 = 86,4 g bạc.', '68.4 : 342 = 0.2 mol. 0.2 × 4 × 108 = 86.4 g of silver.')
          },
          {
            id: 'c12su-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cây mía tới bịch đường trắng. Xếp thứ tự các bước ở nhà máy.', 'From sugar cane to a bag of white sugar. Put the factory steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ép mía lấy nước', 'Crush the cane for its juice') },
              { text: q('Thêm vôi cho chất bẩn lắng xuống, rồi lọc', 'Add lime so dirt settles, then filter') },
              { text: q('Cô cho nước mía thật đặc', 'Boil the juice down until thick') },
              { text: q('Để nguội cho kết tinh, quay tách mật', 'Cool to form crystals, spin off the molasses') }
            ],
            wrongFeedback: q('Lọc bẩn trước hay sau khi đã đặc quánh thì dễ hơn?', 'Is it easier to filter before or after it turns thick?'),
            hint: q('Ép, lọc, cô, kết tinh.', 'Crush, filter, thicken, crystallise.'),
            explain: q('Bã mía được đốt để chạy lò hơi, hoặc ép thành ván và hộp đựng thức ăn.', 'Leftover cane fibre fires the boilers or is pressed into boards and food boxes.')
          },
          mc('c12su-p6', 'compute',
            q('Một tấn mía chứa 12% saccharose. Nhà máy lấy ra được 80% lượng đường ấy. Thu được bao nhiêu kg đường?', 'A tonne of cane is 12% sucrose. The factory recovers 80% of that sugar. How many kg of sugar does it get?'),
            [
              [q('96 kg', '96 kg'), q('120 kg có trong mía, lấy ra được bốn phần năm.', 'The cane holds 120 kg, and four fifths comes out.'), true],
              [q('120 kg', '120 kg'), q('Đó là lượng có trong mía. Có lấy ra hết được không?', 'That is what the cane holds. Does all of it come out?')],
              [q('150 kg', '150 kg'), q('Con chia cho 80%. Lấy ra được nhiều hơn lượng có sẵn sao?', 'You divided by 80%. Can more come out than was there?')],
              [q('24 kg', '24 kg'), q('Đó là phần bị sót lại.', 'That is the part left behind.')]
            ],
            q('12% của 1000 kg là 120 kg. 80% của 120 kg là 96 kg. Phần sót nằm trong mật rỉ, dùng nấu cồn và nuôi men.', '12% of 1000 kg is 120 kg. 80% of 120 kg is 96 kg. The rest stays in molasses, used for alcohol and yeast.'),
            { svg: figP6, alt: q('Cây mía và đường.', 'Sugar cane and sugar.') })
        ]
      },
      apply: {
        intro: q('Giọt nước đường sôi, hai cặp bạn nắm tay, và lon nước ngọt.', 'A drop of boiling syrup, two pairs of friends, and a soft drink.'),
        questions: [
          mc('c12su-a1', 'real-world',
            q('Mẹ đang thắng đường, một giọt nước đường sôi bắn vào tay em con. Con làm gì trước tiên?', 'Mum is making caramel and a drop of boiling syrup lands on your sibling’s hand. What do you do first?'),
            [
              [q('Cho tay vào dòng nước mát, giữ khoảng 20 phút', 'Hold it under cool running water for about 20 minutes'), q('Nước lấy nhiệt đi và hoà tan luôn lớp đường.', 'Water takes the heat away and dissolves the sugar as well.'), true],
              [q('Thoa kem đánh răng cho mát rồi quấn băng lại', 'Rub on toothpaste to cool it, then bandage it'), q('Kem đánh răng có lấy được nhiệt bên dưới ra không?', 'Can toothpaste draw out the heat below?')],
              [q('Áp thẳng cục đá vào chỗ bỏng cho nguội thật nhanh', 'Press an ice cube on the burn to cool it fast'), q('Da đang tổn thương mà gặp đá lạnh thì sao?', 'What does ice do to skin that is already hurt?')],
              [q('Bóc ngay lớp đường đang dính ra khỏi da em', 'Peel the stuck sugar off the skin straight away'), q('Bóc mạnh thì lớp da phồng có bong theo không?', 'If you pull hard, will blistered skin come off too?')]
            ],
            q('Tháo nhẫn, đồng hồ ra sớm. Vết bỏng rộng, phồng rộp, hay ở mặt, bàn tay thì che gạc sạch và đi bệnh viện.', 'Take off rings and watches early. If the burn is large, blistered, or on the face or hand, cover it with clean gauze and go to hospital.'),
            { svg: figA1, alt: q('Nồi đường sôi và cánh tay bị bỏng.', 'A pot of boiling sugar and a burnt arm.') }),
          mc('c12su-a2', 'connect',
            q('Hai bạn cùng thuận tay phải, nắm chặt tay phải của nhau thì không ai viết được. Ở cặp khác, một bạn vẫn rảnh tay phải nên viết được. Giống ý nào?', 'Two right-handed friends clasp right hands, so neither can write. In another pair, one still has a free right hand and can write. Which idea is like that?'),
            [
              [q('Đường tan tốt trong nước', 'Sugar dissolves well in water'), q('Ví dụ có gì tan ra không?', 'Is anything dissolving?')],
              [q('Acid cắt đôi đường mía', 'Acid cuts cane sugar in two'), q('Hai bạn đang nắm tay hay đã buông ra?', 'Are the friends holding on or letting go?')],
              [q('Đun lâu thì đường cháy đen', 'Sugar chars on long heating'), q('Ví dụ có nói về lửa không?', 'Is there any fire in it?')],
              [q('Saccharose bị khoá, maltose thì không', 'Sucrose is locked, maltose is not'), q('Chỗ cần dùng đã bị giữ thì không phản ứng được.', 'If the working spot is held, it cannot react.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn tự buông tay được, còn cầu O phải có acid hoặc enzyme mới cắt ra.', 'The picture breaks at one point: friends can let go at will, while the O bridge needs an acid or enzyme to cut it.'),
            { svg: figA2, alt: q('Cặp nắm tay nhau và cặp còn rảnh tay.', 'A pair holding hands and a pair with hands free.') }),
          {
            id: 'c12su-a3', type: 'open', kind: 'explain',
            prompt: q('Một lon nước ngọt có 35 g đường. Em con nói: “Uống xong em chạy vài vòng sân là hết liền.” Con nói gì với em?', 'A can of soft drink holds 35 g of sugar. Your sibling says: “A few laps of the yard and it is all gone.” What do you say?'),
            figure: { svg: figA3, alt: q('Lon nước ngọt và người chạy.', 'A can of soft drink and a runner.') },
            points: [
              q('35 g đường cho khoảng 140 kcal.', '35 g of sugar gives about 140 kcal.'),
              q('Phải chạy liên tục khoảng 20 phút mới dùng hết.', 'It takes about 20 minutes of steady running to use up.'),
              q('Nước lọc đỡ khát mà không có đường, lại đỡ sâu răng.', 'Plain water quenches thirst with no sugar and spares your teeth.')
            ],
            model: q('Lon này có 35 g đường, chừng 9 muỗng cà phê, tức khoảng 140 kcal. Vài vòng sân chưa đủ đâu, phải chạy liên tục khoảng 20 phút. Đường còn nuôi vi khuẩn làm sâu răng nữa. Khát thì mình uống nước lọc. Nước ngọt để dành lâu lâu một lần.', 'This can has 35 g of sugar, some 9 teaspoons, about 140 kcal. A few laps will not do; it takes about 20 minutes of steady running. Sugar also feeds the germs that rot teeth. When thirsty, let us drink water. Keep soft drinks for now and then.'),
            explain: q('Đổi con số lạ ra thứ quen thuộc, như số muỗng đường hay số phút chạy, thì dễ quyết định hơn.', 'Turn a strange number into something familiar, such as teaspoons or minutes of running, and deciding is easier.')
          }
        ],
        mission: q('Nhờ người lớn pha nước đường thật đặc, để nguội rồi chia hai ly: một ly thêm mật ong, một ly không. Nhúng que vào, chờ một tuần. Ly nào đóng hạt nhiều hơn?', 'Ask an adult to make very strong sugar water, cool it and share it between two glasses: honey in one, none in the other. Hang a stick in each and wait a week. Which grows more crystals?')
      },
      review: {
        cards: [
          { id: 'c12su-r1', front: q('Saccharose gồm những đường nào?', 'Which sugars make up sucrose?'), back: q('Một glucose và một fructose.', 'One glucose and one fructose.') },
          { id: 'c12su-r2', front: q('Maltose gồm những đường nào?', 'Which sugars make up maltose?'), back: q('Hai glucose.', 'Two glucose.') },
          { id: 'c12su-r3', front: q('Vì sao saccharose không tráng bạc?', 'Why does sucrose give no silver mirror?'), back: q('Cả hai vòng bị khoá, không mở ra CHO được.', 'Both rings are locked and cannot open to CHO.') },
          { id: 'c12su-r4', front: q('Cái gì cắt được disaccharide?', 'What can cut a disaccharide?'), back: q('Acid nóng hoặc enzyme.', 'Hot acid or an enzyme.') },
          { id: 'c12su-r5', front: q('Vì sao thêm chanh khi nấu nước đường?', 'Why add lemon to sugar syrup?'), back: q('Acid cắt bớt saccharose nên khó đóng hạt.', 'Acid cuts some sucrose, so it hardly turns gritty.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
