/* Lesson: p12-ac — Máy phát điện xoay chiều, giá trị hiệu dụng, tần số (Vật lí 12, Chương III, Bài 17). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-ac/turn-lab'].model, D = M.draw;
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
  function pole(x, y, name) { return tile(x - 17, y - 28, 34, 56, name === 'N' ? RED : '#2563eb') + big(x, y + 9, name, '#fff', 24); }
  function sine(x, y, w, h, n, c) { var s = 'M' + x + ',' + y, i, k = w / (n * 2); for (i = 0; i < n * 2; i += 1) s += ' Q' + (x + (i + 0.5) * k) + ',' + (y + (i % 2 ? 2 : -2) * h) + ' ' + (x + (i + 1) * k) + ',' + y; return path(s, c || RED, 6); }
  function socket(x, y) { return tile(x - 34, y - 34, 68, 68, '#fff') + dot(x - 13, y, 6, INK) + dot(x + 13, y, 6, INK); }
  function bulb(x, y, on) { return dot(x, y, 22, on ? '#fde047' : '#e2e8f0') + tile(x - 10, y + 22, 20, 16, '#94a3b8'); }
  function spin(x, y) { return path('M' + (x - 22) + ',' + (y + 12) + ' Q' + (x - 22) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 22) + ',' + (y - 24) + ' ' + (x + 22) + ',' + (y + 8) + ' M' + (x + 22) + ',' + (y + 8) + ' L' + (x + 8) + ',' + (y - 4) + ' M' + (x + 22) + ',' + (y + 8) + ' L' + (x + 32) + ',' + (y - 8), INK, 6); }
  function house(x, y) { return tile(x - 34, y - 6, 68, 46, '#fef3c7') + '<path d="M' + (x - 46) + ',' + (y - 6) + ' L' + x + ',' + (y - 42) + ' L' + (x + 46) + ',' + (y - 6) + ' Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(socket(62, 62) + big(158, 52, '220 V', BLUE, 32) + big(158, 100, '311 V', RED, 32) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figGen = card(pole(36, 62, 'N') + pole(176, 62, 'S') + path('M82,34 L130,90', '#b45309', 9) + sep(216) + spin(262, 70) + sep(306) + sine(322, 62, 60, 24, 1), 124);
  var figCurve = card(path('M20,62 H380', '#94a3b8', 3) + sine(30, 62, 320, 34, 2) + path('M70,20 V104 M110,20 V104', '#94a3b8', 3) + dot(70, 28, 7, INK) + dot(110, 62, 7, INK), 124);
  var figPairs = card([['N', 36, 34], ['S', 92, 34], ['N', 92, 92], ['S', 36, 92]].map(function (p) { return dot(p[1], p[2], 22, p[0] === 'N' ? RED : '#2563eb') + big(p[1], p[2] + 9, p[0], '#fff', 24); }).join('') + sep(138) + big(264, 76, 'f = p·n', INK, 46), 126);

  /* learning part 2 */
  var figFlip = card(path('M20,62 H226', '#94a3b8', 3) + sine(24, 62, 200, 32, 2) + sep(246) + go(268, 44, 372, 44, RED) + go(372, 82, 268, 82, BLUE), 124);
  var figRms = card(path('M20,62 H186', '#94a3b8', 3) + sine(24, 62, 156, 38, 1) + path('M24,36 H186', BLUE, 5) + sep(206) + big(304, 74, 'U = U₀/√2', INK, 28), 124);
  var figHeat = card(sine(24, 62, 88, 26, 2) + go(122, 62, 146, 62, INK) + bulb(182, 50, true) + path('M218,54 H240 M218,70 H240', INK, 6) + bulb(276, 50, true) + go(338, 62, 312, 62, INK) + path('M350,62 H386', BLUE, 7), 124);

  /* learning part 3 */
  var figPlant = card('<path d="M20,20 H86 V108 H20 Z" fill="#7dd3fc"/>' + path('M90,16 V110', '#475569', 9) + go(104, 92, 140, 92, BLUE) + spin(180, 74) + sep(224) + path('M264,110 V56', '#94a3b8', 7) + path('M264,56 L264,20 M264,56 L238,74 M264,56 L290,74', INK, 7) + house(348, 66), 126);
  var figBreaker = card(tile(38, 18, 64, 88, '#f8fafc') + tile(58, 34, 24, 34, '#22c55e') + go(118, 62, 148, 62, INK) + tile(164, 18, 64, 88, '#f8fafc') + tile(184, 62, 24, 34, '#ef4444') + sep(250) + man(320), 124);

  /* questions */
  var figC1 = card(spin(56, 70) + spin(130, 70) + big(206, 74, '×2', RED, 30) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(bulb(54, 50, true) + bulb(124, 50, false) + bulb(194, 50, true) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(path('M20,36 H236', BLUE, 7) + big(80, 82, '220 V', BLUE, 30) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(spin(58, 70) + go(98, 62, 126, 62, INK) + bulb(160, 50, true) + bulb(214, 50, true) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(tile(24, 34, 56, 60, '#94a3b8') + path('M88,40 H176 M88,84 H176', INK, 4) + house(222, 64) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(socket(58, 62) + path('M94,62 H124', INK, 5) + tile(134, 40, 62, 60, '#e2e8f0') + path('M196,54 H214 V84 H196', INK, 6) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card('<path d="M20,20 H86 V108 H20 Z" fill="#7dd3fc"/>' + go(94, 92, 128, 92, BLUE) + spin(172, 74) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(man(52) + path('M76,56 H112', INK, 6) + tile(116, 34, 52, 60, '#cbd5e1') + path('M206,22 L186,60 H206 L190,102', '#eab308', 7) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(kid(66, 40, 1) + go(96, 40, 200, 40, RED) + go(200, 86, 96, 86, BLUE) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(house(68, 62) + tile(48, 74, 40, 24, '#475569') + sep(134) + [[166, 78], [190, 54], [220, 38]].map(function (p) { return dot(p[0], p[1], 15, '#cbd5e1'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(path('M20,62 H196', '#94a3b8', 3) + sine(24, 62, 168, 36, 1) + path('M24,38 H196', BLUE, 5) + sep(216) + big(308, 74, 'U = U₀/√2', INK, 26), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-ac',
    version: 1,
    minutes: 45,
    summary: q('Quay một khung dây trong từ trường thì được điện đổi chiều liên tục. Con xem nó lên xuống ra sao, và con số 220 V thật ra nói điều gì.', 'Turn a loop in a magnetic field and you get electricity that keeps reversing. See how it rises and falls, and what 220 V really tells you.'),
    terms: [q('dòng điện xoay chiều', 'alternating current'), q('giá trị hiệu dụng', 'effective (rms) value'), q('tần số', 'frequency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 17: Máy phát điện xoay chiều', 'Grade 12 physics: AC generators (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Rr6H7G_N5HQ' },
      { kind: 'video', lang: 'en', source: 'The Engineering Mindset', verified: '2026-12-27', title: q('Máy phát điện xoay chiều cơ bản (tiếng Anh)', 'AC Electrical Generator Basics'), url: 'https://www.youtube.com/watch?v=WhATjUHgzxQ' }
    ],
    steps: {
      hook: {
        scenario: q('Thợ điện nối một máy đo hiện sóng vào ổ điện nhà con. Trên màn hình, điện áp vọt lên tới 311 V rồi tụt xuống, lặp đi lặp lại. Nhưng trên ổ ghi 220 V.', 'An electrician joins an oscilloscope to your wall socket. On its screen the voltage shoots up to 311 V, drops, and repeats. Yet the socket says 220 V.'),
        prompt: q('Con số 220 V nói điều gì?', 'What does the 220 V tell us?'),
        figure: { svg: figHook, alt: q('Ổ điện với hai con số.', 'A socket with two numbers.') },
        options: [
          { text: q('Đun nóng bằng nguồn 220 V không đổi', 'It heats like a steady 220 V supply') },
          { text: q('Đó là mức thấp nhất trong ngày', 'It is the lowest level of the day') },
          { text: q('Nhà máy in nhầm con số trên ổ', 'The factory printed a wrong number') }
        ],
        answer: 2,
        reveal: q('Điện áp ở ổ lên xuống theo hình sin, đỉnh là 311 V. Nếu cắm bếp điện, nó nóng đúng bằng khi dùng một nguồn không đổi 220 V. Con số đó gọi là giá trị hiệu dụng, bằng đỉnh chia cho căn hai. Đồ điện và máy đo thường đều ghi theo giá trị này.', 'Voltage at the socket rises and falls as a sine wave with a 311 V peak. Plug in a heater and it gets just as hot as on a steady 220 V. That number is the effective value: the peak over the square root of two. Appliances and ordinary meters use it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-ac/turn-lab',
        tasks: [
          { id: 'p12ac-t1', auto: true, text: q('Mở Khung đang ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the loop. Get 4 cases right on the first guess.') },
          { id: 'p12ac-t2', auto: true, text: q('Mở Mấy héc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many hertz. Get 4 cases right on the first guess.') },
          { id: 'p12ac-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trên nhãn của quạt hay tủ lạnh nhà con, chữ Hz ghi số mấy?', 'Answer for yourself, then tick: on the label of your fan or fridge, what number stands by Hz?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Máy phát điện', 'The generator'), items: [
              { svg: figGen, alt: q('Khung dây quay giữa hai cực, điện áp hình sin.', 'A loop turning between poles; a sine voltage.'), text: q('Khung dây **quay** trong từ trường thì từ thông **thay đổi liên tục**, nên sinh ra điện áp xoay chiều.', 'A loop **turning** in a field has a **constantly changing** flux, so it makes an alternating voltage.') },
              { svg: figCurve, alt: q('Hình sin với điểm ở đỉnh và điểm ở 0.', 'A sine wave with a point at the peak and one at 0.'), text: q('Điện áp có hình **sin**: khung nằm dọc theo từ trường thì tới **đỉnh**, nằm vuông góc thì bằng **0**.', 'The voltage is a **sine** wave: at its **peak** when the loop lies along the field, **0** when square to it.') },
              { svg: figPairs, alt: q('Bốn cực xen kẽ; công thức f = p·n.', 'Four alternating poles; the formula f = p·n.'), text: q('Máy có **p cặp cực**, quay **n vòng mỗi giây** thì tần số là **f = p·n**.', 'With **p pole pairs** and **n turns per second**, the frequency is **f = p·n**.') }
          ] },
          { type: 'check', question: mc('p12ac-c1', 'predict',
            q('Con quay tay một máy phát điện nhỏ. Bây giờ con quay nhanh gấp đôi. Điện do máy tạo ra thay đổi thế nào?', 'You crank a small generator by hand. Now you turn it twice as fast. How does its electricity change?'),
            [
              [q('Chỉ điện áp tăng, tần số như cũ', 'Just the voltage grows; the frequency stays'), q('Quay nhanh thì số lần lên xuống mỗi giây có đổi không?', 'Turning faster, do the ups and downs per second change?')],
              [q('Điện áp và tần số cùng gấp đôi', 'Voltage and frequency both double'), q('Từ thông đổi nhanh gấp đôi, và mỗi giây lên xuống gấp đôi số lần.', 'Flux changes twice as fast, and cycles come twice as often.'), true],
              [q('Chỉ tần số tăng, điện áp như cũ', 'Just the frequency grows; volts stay put'), q('Từ thông đổi nhanh hơn thì điện áp ra sao?', 'If flux changes faster, what happens to the voltage?')],
              [q('Không có gì đổi, chỉ tay mỏi hơn', 'Nothing changes but your tired arm'), q('Đèn xe đạp có sáng hơn khi đạp nhanh không?', 'Does a dynamo lamp brighten as you pedal faster?')]
            ],
            q('Vì vậy nhà máy điện phải giữ tốc độ quay thật đều, để cả nước cùng một tần số 50 Hz.', 'That is why power stations hold their speed so steady: the whole country shares one 50 Hz.'),
            { svg: figC1, alt: q('Tay quay chậm, rồi nhanh gấp đôi.', 'Cranking slowly, then twice as fast.') }) },
          { type: 'chain', title: q('Điện xoay chiều trong nhà', 'Alternating current at home'), items: [
              { svg: figFlip, alt: q('Hình sin; dòng điện đổi chiều qua lại.', 'A sine wave; current going one way, then back.'), text: q('Điện nhà mình có **tần số 50 Hz**: 50 chu kì mỗi giây, dòng điện **đổi chiều 100 lần** mỗi giây.', 'Home supply runs at **50 Hz**: 50 cycles a second, with the current **reversing 100 times** a second.') },
              { svg: figRms, alt: q('Đỉnh và đường hiệu dụng; U = U₀/√2.', 'The peak and the effective line; U = U₀/√2.'), text: q('**Giá trị hiệu dụng** bằng đỉnh chia căn hai: **U = U₀/√2**. Đỉnh 311 V ứng với hiệu dụng 220 V.', 'The **effective value** is the peak over root two: **U = U₀/√2**. A 311 V peak goes with 220 V effective.') },
              { svg: figHeat, alt: q('Hai bóng sáng như nhau với hai loại điện.', 'Two lamps equally bright on two kinds of supply.'), text: q('Tính công suất hay nhiệt thì dùng **giá trị hiệu dụng**, làm y như với điện một chiều.', 'For power or heat, use **effective values** and work just as with direct current.') }
          ] },
          { type: 'check', question: mc('p12ac-c2', 'explain',
            q('Dòng điện trong nhà tắt hẳn rồi lên lại cả trăm lần mỗi giây. Vì sao con thấy bóng đèn dây tóc sáng đều?', 'The current at home dies and returns a hundred times a second. Why does a filament bulb look steady to you?'),
            [
              [q('Vì điện trong nhà không hề tắt', 'Home current never really stops'), q('Dòng đổi chiều thì có lúc nào đi qua số 0 không?', 'When a current reverses, must it pass through 0?')],
              [q('Vì trong bóng đèn có pin dự trữ', 'There is a spare battery inside it'), q('Con có thấy pin trong bóng dây tóc bao giờ chưa?', 'Have you ever seen a battery in one?')],
              [q('Vì dây tóc chưa kịp nguội đi', 'The filament has no time to cool'), q('Mỗi lần tắt chỉ khoảng vài phần nghìn giây.', 'Each gap lasts just a few thousandths of a second.'), true],
              [q('Vì ánh sáng ở lại trong phòng', 'Light lingers in the room a while'), q('Tắt đèn đi thì phòng tối ngay hay từ từ?', 'Switch off: does the room darken at once or slowly?')]
            ],
            q('Đèn LED rẻ tiền không có phần làm phẳng dòng điện nên nhấp nháy thật. Quay chậm bằng điện thoại, con sẽ thấy.', 'Cheap LED lamps without smoothing really do flicker. Film one in slow motion on a phone and you will see it.'),
            { svg: figC2, alt: q('Bóng sáng, tối, rồi sáng.', 'A bulb on, off, then on.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPlant, alt: q('Đập nước, tua bin gió, ngôi nhà.', 'A dam, a wind turbine, a house.'), text: q('**Nhà máy điện**: nước, gió hay hơi nước đều chỉ làm một việc là **quay máy phát**.', '**Power stations**: water, wind and steam all do one job, **turning a generator**.') },
              { svg: figBreaker, alt: q('Cầu dao đang bật, rồi ngắt; một người.', 'A breaker on, then tripped; a person.'), text: q('**Cầu dao chống giật** tự ngắt khi có dòng rò khoảng 30 mA. Mức đó đi qua tim đã nguy hiểm.', '**Shock-protection breakers** trip at a leak of about 30 mA. That much through the heart is already dangerous.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Công thức chia căn hai chỉ đúng với dạng hình sin. Điện áp thật ở nhà cũng dao động chút ít quanh 220 V.', 'Dividing by root two is right just for a sine wave. Real home voltage also drifts a little around 220 V.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình sin, đường hiệu dụng và công thức.', 'A sine wave, the effective line and the formula.') },
        keyPoints: [
          { svg: figGen, alt: q('Khung quay sinh điện.', 'A turning loop makes voltage.'), text: q('Quay khung dây trong từ trường thì có điện xoay chiều.', 'A loop turned in a field gives alternating voltage.') },
          { svg: figFlip, alt: q('Đổi chiều liên tục.', 'Always reversing.'), text: q('50 Hz là 50 chu kì mỗi giây.', '50 Hz is 50 cycles a second.') },
          { svg: figRms, alt: q('Hiệu dụng.', 'Effective value.'), text: q('U = U₀/√2 là giá trị dùng để tính nhiệt, công suất.', 'U = U₀/√2 is the value for heat and power.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Từ thông thay đổi thì sinh ra điện áp.', 'A changing flux makes a voltage.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ac-p1', 'find-error',
            q('Kiệt nói: “Ổ điện ghi 220 V, nghĩa là lúc nào giữa hai lỗ cũng đúng 220 V.” Kiệt nhầm ở đâu?', 'Kiet says: “The socket says 220 V, so there are exactly 220 V between the holes at every moment.” Where is the slip?'),
            [
              [q('Ổ điện chỉ có điện vào ban đêm', 'Sockets have power just at night'), q('Ban ngày con cắm quạt có chạy không?', 'Does a fan work in the daytime?')],
              [q('Con số trên ổ điện là dòng điện', 'The number is really the current'), q('V là đơn vị của đại lượng nào?', 'What quantity is measured in V?')],
              [q('Hai lỗ cắm thì không có điện áp', 'Two holes have no voltage at all'), q('Vậy vì sao cắm vào thì quạt quay?', 'Then why does a fan turn when plugged in?')],
              [q('Điện áp thật ra lên xuống liên tục', 'The voltage keeps going up and down'), q('Nó chạy từ −311 V tới 311 V, 50 lần mỗi giây.', 'It swings from −311 V to 311 V, 50 times a second.'), true]
            ],
            q('220 V là giá trị hiệu dụng: đun nước nhanh bằng đúng một nguồn 220 V không đổi.', '220 V is the effective value: it boils water just as fast as a steady 220 V would.'),
            { svg: figP1, alt: q('Đường ngang 220 V theo lời Kiệt.', 'A flat 220 V line, as Kiet imagines.') }),
          mc('p12ac-p2', 'what-if',
            q('Con đang quay tay máy phát cho một bóng đèn. Bạn con nối thêm bóng thứ hai song song. Muốn giữ tốc độ quay, tay con thấy thế nào?', 'You are cranking a generator for one lamp. A friend adds a second lamp in parallel. To hold the same speed, what does your arm feel?'),
            [
              [q('Nhẹ hơn, vì hai đèn chia nhau', 'Lighter, as two lamps share it'), q('Hai đèn cần nhiều hay ít năng lượng hơn một đèn?', 'Do two lamps need more energy or less?')],
              [q('Như cũ, vì máy vẫn là máy đó', 'The same, as the machine is the same'), q('Năng lượng thêm cho đèn thứ hai lấy từ đâu?', 'Where does the extra energy come from?')],
              [q('Nặng hơn, vì dòng điện lớn hơn', 'Heavier, as more current flows'), q('Dòng lớn thì lực từ cản khung quay cũng lớn.', 'More current means a stronger magnetic drag on the coil.'), true],
              [q('Tự quay luôn, khỏi cần dùng tay', 'It turns by itself, no hand needed'), q('Có thứ nào phát điện mà không cần ai đẩy không?', 'Does anything make power with no one pushing?')]
            ],
            q('Nhà máy điện cũng vậy: chiều nóng cả thành phố bật máy lạnh, tua bin nặng hơn, phải mở thêm nước hay hơi.', 'Power stations are the same: when a hot city turns on its coolers, turbines get heavier and need more water or steam.'),
            { svg: figP2, alt: q('Máy quay tay và hai bóng đèn.', 'A crank and two lamps.') }),
          mc('p12ac-p3', 'explain',
            q('Pin cho dòng một chiều, đơn giản hơn. Vậy vì sao lưới điện cả nước lại dùng dòng xoay chiều?', 'Batteries give direct current, which is simpler. So why does the national grid use alternating current?'),
            [
              [q('Vì nó chạy nhanh hơn trong dây', 'It travels faster down the wires'), q('Bật công tắc, đèn sáng gần như tức thì với cả hai loại?', 'Does a lamp light almost at once with either kind?')],
              [q('Vì dễ tăng và giảm điện áp hơn', 'Its voltage is easy to step up and down'), q('Máy biến áp cần từ thông thay đổi mới hoạt động.', 'Transformers need a changing flux to work.'), true],
              [q('Vì nó không bao giờ gây giật', 'It can never give anyone a shock'), q('Điện nhà mình có gây giật chết người không?', 'Can home electricity kill?')],
              [q('Vì nó không cần dây dẫn điện', 'It does not need any wires at all'), q('Cột điện ngoài đường mắc thứ gì?', 'What hangs from the poles outside?')]
            ],
            q('Truyền đi xa ở điện áp rất cao thì dây ít nóng, đỡ hao. Về gần nhà mới hạ xuống 220 V.', 'Sent far at very high voltage, less is wasted heating the wires. Near homes it is stepped down to 220 V.'),
            { svg: figP3, alt: q('Nhà máy điện, đường dây và ngôi nhà.', 'A power station, lines and a house.') }),
          {
            id: 'p12ac-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ấm điện có điện trở 22 Ω, cắm vào ổ 220 V (hiệu dụng). Công suất trung bình của ấm là bao nhiêu oát?', 'A kettle has a resistance of 22 Ω and is plugged into a 220 V (effective) socket. What is its average power in watts?'),
            figure: { svg: figP4, alt: q('Ổ điện và ấm điện.', 'A socket and a kettle.') },
            answer: 2200, tolerance: 0, unit: q('W', 'W'),
            commonErrors: [
              { value: 10, feedback: q('Đó là dòng điện. Công suất tính tiếp thế nào?', 'That is the current. How do you go on to the power?') },
              { value: 4840, feedback: q('Con nhân U với R. Phải tìm I trước chứ?', 'You multiplied U by R. Should you find I first?') }
            ],
            wrongFeedback: q('Tìm dòng điện trước, dùng 220 V như điện một chiều.', 'Find the current first, using 220 V as if it were steady.'),
            hint: q('I = U : R, rồi P = U × I.', 'I = U : R, then P = U × I.'),
            explain: q('I = 220 : 22 = 10 A, P = 220 × 10 = 2200 W. Đừng cắm chung với bếp hay lò vi sóng vào một ổ nối dài.', 'I = 220 : 22 = 10 A, P = 220 × 10 = 2200 W. Do not share one extension lead with a cooker or microwave.')
          },
          {
            id: 'p12ac-p5', type: 'order', kind: 'predict',
            prompt: q('Khung dây quay trong từ trường, bắt đầu lúc mặt khung vuông góc với đường sức. Xếp thứ tự điện áp trong một vòng quay.', 'A loop turns in a field, starting with its face square to the lines. Put the voltage in order through one turn.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vừa bắt đầu quay: điện áp bằng 0', 'Just starting: the voltage is 0') },
              { text: q('Được một phần tư vòng: lên tới đỉnh', 'A quarter turn: it reaches its peak') },
              { text: q('Được nửa vòng: về lại 0', 'Half a turn: it is back to 0') },
              { text: q('Được ba phần tư vòng: đỉnh ngược chiều', 'Three quarters: a peak the opposite way') }
            ],
            wrongFeedback: q('Lúc từ thông lớn nhất, nó đang đổi nhanh hay chững lại?', 'When flux is largest, is it changing fast or pausing?'),
            hint: q('Không, đỉnh, không, đỉnh ngược.', 'Zero, peak, zero, reversed peak.'),
            explain: q('Quay hết vòng thì điện áp về 0 và mọi thứ lặp lại. Đó là một chu kì.', 'After the full turn it is 0 again and it all repeats. That is one cycle.')
          },
          mc('p12ac-p6', 'compute',
            q('Tua bin thuỷ điện to và nặng, chỉ quay 125 vòng mỗi phút. Muốn có điện 50 Hz thì máy phát cần bao nhiêu cặp cực?', 'A big, heavy hydro turbine turns just 125 times a minute. How many pole pairs must its generator have to give 50 Hz?'),
            [
              [q('24 cặp', '24 pairs'), q('50 Hz là 3000 chu kì mỗi phút, chia cho 125 vòng.', '50 Hz is 3000 cycles a minute, over 125 turns.'), true],
              [q('48 cặp', '48 pairs'), q('Đó là số cực. Mỗi cặp có mấy cực?', 'That is the count of poles. How many in a pair?')],
              [q('12 cặp', '12 pairs'), q('Thử lại: 12 × 125 được bao nhiêu chu kì mỗi phút?', 'Check: 12 × 125 gives how many cycles a minute?')],
              [q('75 cặp', '75 pairs'), q('Con lấy hiệu hai số. Chúng có cùng đơn vị không?', 'You subtracted. Do the two share a unit?')]
            ],
            q('50 × 60 = 3000, rồi 3000 : 125 = 24. Quay chậm thì bù bằng nhiều cặp cực.', '50 × 60 = 3000, then 3000 : 125 = 24. Slow turning is made up for with many pole pairs.'),
            { svg: figP6, alt: q('Nước từ đập làm quay tua bin.', 'Water from a dam turning a turbine.') })
        ]
      },
      apply: {
        intro: q('Người bị điện giật, chạy tới chạy lui, và máy phát trong nhà kín.', 'A person being shocked, running to and fro, and a generator indoors.'),
        questions: [
          mc('p12ac-a1', 'real-world',
            q('Con thấy một người đang bị điện giật, tay dính vào vỏ máy giặt. Việc đầu tiên con làm là gì?', 'You see someone getting an electric shock, their hand stuck to a washing machine. What is the first thing you do?'),
            [
              [q('Ngắt cầu dao, không chạm vào người đó', 'Cut the main switch without touching them'), q('Chạm vào thì dòng điện chạy qua cả con.', 'Touch them and the current runs through you too.'), true],
              [q('Nắm tay người đó kéo ra thật mạnh', 'Grab their hand and pull as hard as you can'), q('Cơ thể người có dẫn điện không?', 'Does a human body conduct electricity?')],
              [q('Tạt nước lên máy cho điện mau tắt', 'Throw water over it to put the power out'), q('Nước máy có dẫn điện không?', 'Does tap water conduct?')],
              [q('Chạy đi tìm găng tay len rồi quay lại', 'Run to find some woollen gloves, then return'), q('Găng len ẩm có cách điện chắc chắn không?', 'Is damp wool a safe insulator?')]
            ],
            q('Không ngắt được thì đứng trên vật khô, dùng cây khô gạt ra. Gọi 115 ngay; nếu người đó không thở, người biết làm thì ép tim.', 'If you cannot cut it, stand on something dry and push with a dry stick. Call 115 at once; if they are not breathing, someone trained should start chest compressions.'),
            { svg: figA1, alt: q('Người chạm vào máy bị rò điện.', 'A person touching a leaking machine.') }),
          mc('p12ac-a2', 'connect',
            q('Con chạy từ đầu sân tới cuối sân rồi chạy về, lặp lại nửa giờ. Cuối cùng con đứng đúng chỗ cũ, mà vẫn mệt lả. Giống ý nào trong bài?', 'You run the length of a yard and back for half an hour. You end up exactly where you began, yet worn out. Which idea here is like that?'),
            [
              [q('Quay nhanh thì tần số tăng', 'Faster turning, higher frequency'), q('Trong ví dụ con có chạy nhanh dần lên không?', 'Do you speed up in the example?')],
              [q('Nam châm có hai cực', 'A magnet has two poles'), q('Hai đầu sân có hút hay đẩy con không?', 'Do the ends of the yard pull or push you?')],
              [q('Đỉnh cao hơn hiệu dụng', 'The peak tops the effective value'), q('Ví dụ có so sánh hai con số nào không?', 'Does the example compare two numbers?')],
              [q('Dòng đổi chiều vẫn sinh nhiệt', 'A reversing current still heats'), q('Trung bình bằng 0, nhưng công bỏ ra thì không.', 'The average is 0, but the work done is not.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con chạy cả sân, còn electron trong dây chỉ rung tới lui một đoạn cực nhỏ.', 'The picture breaks at one point: you cross the whole yard, while electrons in a wire just jiggle over a tiny distance.'),
            { svg: figA2, alt: q('Bạn nhỏ chạy tới rồi chạy về.', 'A child running there and back.') }),
          {
            id: 'p12ac-a3', type: 'open', kind: 'explain',
            prompt: q('Bão làm mất điện. Chú con định đặt máy phát chạy xăng trong nhà, đóng kín cửa cho khỏi ướt. Con nói gì với chú, và vì sao?', 'A storm cuts the power. Your uncle plans to run a petrol generator indoors with the doors shut to keep it dry. What do you tell him, and why?'),
            figure: { svg: figA3, alt: q('Máy phát trong nhà kín và khói.', 'A generator in a closed house, and fumes.') },
            points: [
              q('Khói máy có khí CO, không màu, không mùi.', 'Its fumes hold CO, with no colour or smell.'),
              q('Trong nhà kín, CO làm ngất và chết người.', 'In a closed house CO makes people faint and die.'),
              q('Đặt ngoài trời, xa cửa, có mái che thoáng.', 'Put it outdoors, far from doors, under open cover.')
            ],
            model: q('Chú đừng chạy máy trong nhà. Khói máy có khí CO, không màu, không mùi, đóng cửa kín thì cả nhà ngất đi mà không ai hay. Chú đặt máy ngoài trời, cách cửa vài mét, che mưa mà vẫn thoáng. Ai thấy nhức đầu, buồn nôn thì ra ngoài ngay và gọi 115.', 'Please do not run it indoors. Its fumes hold CO, with no colour or smell; with the doors shut we could all pass out unaware. Put it outside, several metres from doors, covered but open to the air. Anyone with a headache or nausea must get out at once and call 115.'),
            explain: q('Cũng đừng cắm máy phát ngược vào ổ điện trong nhà: điện chạy ra lưới, có thể giật chết thợ sửa.', 'Never plug a generator back into a wall socket either: power runs out to the grid and can kill repair workers.')
          }
        ],
        mission: q('Nhờ người lớn chỉ cho con cầu dao chống giật trong nhà nằm ở đâu, và bấm thử nút T (Test). Nó có nhảy không? Nút này nên thử mỗi tháng một lần.', 'Ask an adult to show you the shock-protection breaker at home and press its T (Test) button. Does it trip? This should be tried once a month.')
      },
      review: {
        cards: [
          { id: 'p12ac-r1', front: q('Máy phát điện xoay chiều hoạt động nhờ đâu?', 'What makes an AC generator work?'), back: q('Khung dây quay làm từ thông thay đổi.', 'A turning loop makes the flux change.') },
          { id: 'p12ac-r2', front: q('Giá trị hiệu dụng tính thế nào?', 'How is the effective value found?'), back: q('Lấy đỉnh chia căn hai.', 'Divide the peak by root two.') },
          { id: 'p12ac-r3', front: q('Máy có p cặp cực, quay n vòng mỗi giây thì tần số?', 'p pole pairs, n turns a second: what frequency?'), back: q('f = p·n.', 'f = p·n.') },
          { id: 'p12ac-r4', front: q('Khi khung nằm dọc theo từ trường, điện áp ra sao?', 'Loop lying along the field: what voltage?'), back: q('Đang ở đỉnh, vì từ thông đổi nhanh nhất.', 'At its peak, as flux changes fastest.') },
          { id: 'p12ac-r5', front: q('Thấy người bị điện giật thì làm gì trước?', 'Someone is being shocked: what first?'), back: q('Ngắt nguồn điện, không chạm vào người đó.', 'Cut the power without touching them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
