/* Lesson: c12-amine — Amine (Hoá học 12, Chương 3, Bài 8). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-amine/nitrogen-lab'].model, D = M.draw;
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

  function amine(x, k, pair) { var s = path('M' + (x - 22) + ',50 H' + (x - 40) + ' M' + (x + 22) + ',50 H' + (x + 40) + ' M' + x + ',72 V88', INK, 4) + big(x, 61, 'N', '#2563eb', 32); [[x - 48, 50], [x + 48, 50], [x, 98]].forEach(function (p, i) { s += dot(p[0], p[1], 10, i < k ? '#fb923c' : '#fff'); }); return s + (pair ? dot(x - 8, 24, 4, '#dc2626') + dot(x + 8, 24, 4, '#dc2626') : ''); }
  function catch1(x, y) { return path('M' + (x - 34) + ',' + y + ' L' + x + ',' + (y - 16) + ' L' + x + ',' + (y + 16) + ' Z', INK, 3) + '<path d="M' + (x - 34) + ',' + (y - 16) + ' L' + (x - 14) + ',' + y + ' L' + (x - 34) + ',' + (y + 16) + ' Z M' + (x - 18) + ',' + y + ' Q' + (x + 12) + ',' + (y - 34) + ' ' + (x + 44) + ',' + y + ' Q' + (x + 12) + ',' + (y + 34) + ' ' + (x - 18) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 28, y - 5, 4, INK); }
  function oil(x, down) { return vial(x, '#e0f2fe') + (down ? dot(x, 82, 11, '#b45309') : ''); }
  function lemon(x, y) { return dot(x, y, 24, '#a3e635') + dot(x + 28, y, 6, '#65a30d'); }

  var figHook = card(catch1(66, 62) + sep(136) + lemon(180, 62) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSwap = card(amine(80, 0) + go(154, 50, 204, 50, INK) + amine(290, 1), 126);
  var figClass = card(amine(70, 1) + amine(200, 2) + amine(330, 3), 126);
  var figSmell = card(catch1(66, 62) + sep(136) + amine(212, 3) + sep(286) + drop(338, 62), 126);

  /* learning part 2 */
  var figBase = card(amine(70, 1, 1) + sep(144) + big(200, 74, 'H⁺', RED, 36) + sep(258) + tile(312, 20, 24, 44, '#a78bfa') + tile(312, 60, 24, 44, '#2563eb'), 126);
  var figRing = card(ring(70, 62, 34, 6, '#fde68a') + path('M108,62 H132', INK, 4) + big(178, 73, 'NH₂', '#2563eb', 32) + sep(250) + tile(312, 20, 24, 84, '#a78bfa'), 126);
  var figBr = card(vial(58, '#e0f2fe') + dot(58, 88, 7, '#fff') + dot(48, 80, 6, '#fff') + dot(68, 80, 6, '#fff') + sep(112) + ring(250, 44, 24, 6, '#fde68a') + big(186, 54, 'Br', '#b45309', 28) + big(314, 54, 'Br', '#b45309', 28) + big(250, 104, 'Br', '#b45309', 28), 126);

  /* where you meet it */
  var figDye = card(ring(56, 62, 30, 6, '#fde68a') + go(100, 62, 144, 62, INK) + tile(164, 34, 34, 56, '#dc2626') + tile(204, 34, 34, 56, '#2563eb') + tile(244, 34, 34, 56, '#eab308') + sep(300) + tile(322, 48, 52, 28, '#fff') + path('M348,48 V76', INK, 3), 126);
  var figBody = card(man(56) + sep(104) + tile(134, 44, 46, 46, '#78350f') + path('M180,54 Q200,66 180,78', INK, 4) + steam(156, 34) + sep(226) + leaf(280, 62) + sep(334) + big(366, 74, 'N', '#2563eb', 34), 126);

  /* questions */
  var figC1 = card(amine(70, 1) + sep(144) + amine(218, 3) + big(344, 84, '?', RED, 54), 126);
  var figC2 = card(oil(56, 1) + sep(104) + big(164, 74, 'HCl', INK, 36) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(130, 74, '(CH₃)₃C–NH₂', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(vial(56, '#e0f2fe') + sep(104) + big(172, 74, 'NaOH', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(34, 34, 110, 58, '#fff') + tile(46, 46, 86, 12, '#2563eb') + sep(172) + drop(212, 62) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ring(52, 62, 28, 6, '#fde68a') + sep(96) + big(142, 74, 'Br₂', '#b45309', 28) + go(184, 62, 224, 62, INK) + vial(258, '#e0f2fe') + big(344, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(vial(56, '#bfdbfe') + sep(104) + vial(156, '#fecaca') + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(40, 48, 92, 22, '#0f766e') + tile(132, 53, 18, 12, '#e2e8f0') + steam(172, 50) + sep(226) + man(266) + big(344, 84, '?', RED, 54), 126);
  var figA2 = card(man(60) + dot(116, 62, 10, '#f97316') + sep(148) + man(196) + tile(214, 34, 16, 28, '#334155') + dot(258, 62, 10, '#f97316') + big(344, 84, '?', RED, 54), 126);
  var figA3 = card(catch1(66, 62) + sep(136) + sun(184, 56) + sep(228) + pot(292, 74, '#64748b') + big(366, 84, '?', RED, 46), 126);
  var figSummary = card(amine(66, 1, 1) + sep(136) + tile(162, 20, 24, 44, '#a78bfa') + tile(162, 60, 24, 44, '#2563eb') + sep(214) + ring(262, 62, 28, 6, '#fde68a') + big(342, 74, 'NH₂', '#2563eb', 30), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-amine',
    version: 1,
    minutes: 45,
    summary: q('Lấy ammonia, thay H bằng gốc hydrocarbon thì được amine. Cặp electron còn lại trên N quyết định gần hết tính chất của nó.', 'Take ammonia and swap H for a hydrocarbon group: you get an amine. The electron pair left on N decides nearly all it does.'),
    terms: [q('amine', 'amine'), q('bậc của amine', 'class of an amine'), q('aniline', 'aniline'), q('tính base', 'basicity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 8: Amine', 'Grade 12 chemistry: amines (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5nPfKxoNEGE' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Gọi tên amine (tiếng Anh)', 'Naming Amines - IUPAC Nomenclature & Common Names'), url: 'https://www.youtube.com/watch?v=Y6AzMr0Fn3Y' }
    ],
    steps: {
      hook: {
        scenario: q('Bà làm cá xong, tay tanh rửa xà phòng mãi không hết. Bà vắt miếng chanh chà lên tay, xả nước một cái là hết mùi.', 'Grandma has cleaned a fish, and soap will not shift the smell from her hands. She rubs on some lemon, rinses once, and it is gone.'),
        prompt: q('Chanh đã làm gì với mùi tanh?', 'What did the lemon do to the fishy smell?'),
        figure: { svg: figHook, alt: q('Con cá và trái chanh.', 'A fish and a lemon.') },
        options: [
          { text: q('Lấn át bằng mùi thơm', 'Its scent covered the smell') },
          { text: q('Biến chất tanh thành muối', 'It turned the smell into a salt') },
          { text: q('Lột đi một lớp da', 'It peeled off a layer of skin') }
        ],
        answer: 2,
        reveal: q('Mùi tanh do các amine dễ bay hơi, nhất là trimethylamine. Amine có tính base. Acid trong chanh cho nó H⁺, biến nó thành muối. Muối không bay hơi nên mũi không ngửi thấy, lại tan trong nước nên xả là trôi. Tay có vết xước thì đừng chà chanh, rát lắm.', 'The smell comes from amines that evaporate easily, above all trimethylamine. Amines are bases. Lemon acid gives them H⁺ and makes a salt. A salt does not evaporate, so you smell nothing, and it dissolves, so water carries it off. Skip lemon if your skin is scratched: it stings.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-amine/nitrogen-lab',
        tasks: [
          { id: 'c12am-t1', auto: true, text: q('Mở Bậc mấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which class. Get 4 cases right on the first guess.') },
          { id: 'c12am-t2', auto: true, text: q('Mở Quỳ đổi màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Litmus colour. Get 4 cases right on the first guess.') },
          { id: 'c12am-t3', auto: false, text: q('Lần tới nhà nấu cá, chia hai miếng: một miếng xát chanh hoặc giấm rồi rửa, một miếng chỉ rửa nước. Ngửi so sánh. Làm xong thì đánh dấu.', 'Next time fish is cooked at home, take two pieces: rub one with lemon or vinegar and rinse, just rinse the other. Compare the smell. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ ammonia tới amine', 'From ammonia to amines'), items: [
              { svg: figSwap, alt: q('Một H của NH₃ được thay bằng gốc hydrocarbon.', 'One H of NH₃ is swapped for a hydrocarbon group.'), text: q('Thay H trong **ammonia** bằng gốc hydrocarbon thì được **amine**. Ví dụ CH₃NH₂ là **methylamine**.', 'Swap H in **ammonia** for a hydrocarbon group and you get an **amine**. CH₃NH₂, for one, is **methylamine**.') },
              { svg: figClass, alt: q('N gắn một, hai, ba gốc.', 'N with one, two, three groups.'), text: q('**Bậc của amine** là số C gắn thẳng vào **N**: bậc một, bậc hai, bậc ba.', 'The **class of an amine** is the number of C bonded straight to **N**: primary, secondary, tertiary.') },
              { svg: figSmell, alt: q('Cá, trimethylamine và nước.', 'Fish, trimethylamine and water.'), text: q('Amine nhỏ là chất khí **mùi khai, tanh**, tan nhiều trong nước. Chúng có trong mùi **cá ươn**.', 'Small amines are gases with a **sharp, fishy smell** and dissolve well in water. **Stale fish** smells of them.') }
          ] },
          { type: 'check', question: mc('c12am-c1', 'explain',
            q('Propylamine và trimethylamine đều là C₃H₉N, nặng như nhau. Vậy mà trimethylamine sôi ở nhiệt độ thấp hơn nhiều. Vì sao?', 'Propylamine and trimethylamine are both C₃H₉N and weigh the same. Yet trimethylamine boils at a much lower temperature. Why?'),
            [
              [q('Vì trimethylamine có ít nguyên tử hơn', 'Because trimethylamine has fewer atoms'), q('Hai chất có chung công thức phân tử nào?', 'What molecular formula do the two share?')],
              [q('Vì N của nó không còn H để níu nhau', 'Its N has no H left for them to cling with'), q('Không có N–H thì không có liên kết hydrogen giữa chúng.', 'With no N–H, there are no hydrogen bonds between them.'), true],
              [q('Vì nó không có nguyên tử nitrogen nào', 'Because it has no nitrogen atom in it'), q('Chữ N trong công thức là gì?', 'What does the N in the formula stand for?')],
              [q('Vì liên kết C–H trong nó tự đứt khi ấm', 'Because its C–H bonds break when warmed'), q('Khi sôi, phân tử bị vỡ hay chỉ tách xa nhau?', 'On boiling, do molecules break or just move apart?')]
            ],
            q('Dễ bay hơi nên trimethylamine mau bay tới mũi. Vì vậy mùi cá tanh lan rất nhanh.', 'It evaporates easily, so trimethylamine soon reaches your nose. That is why a fishy smell spreads so fast.'),
            { svg: figC1, alt: q('Hai amine cùng công thức.', 'Two amines with one formula.') }) },
          { type: 'chain', title: q('Cặp electron trên N', 'The electron pair on N'), items: [
              { svg: figBase, alt: q('Cặp electron trên N nhận H⁺; quỳ hoá xanh.', 'The pair on N takes H⁺; litmus turns blue.'), text: q('N còn một **cặp electron tự do**, nhận được **H⁺**. Vì vậy amine có **tính base**; methylamine làm quỳ hoá xanh.', 'N has a **lone electron pair** that can take **H⁺**. So amines are **bases**; methylamine turns litmus blue.') },
              { svg: figRing, alt: q('Vòng benzene nối NH₂; quỳ không đổi.', 'A benzene ring with NH₂; litmus unchanged.'), text: q('Ở **aniline**, C₆H₅NH₂, vòng benzene kéo bớt cặp electron. Tính base yếu, quỳ không đổi màu.', 'In **aniline**, C₆H₅NH₂, the benzene ring draws on the pair. It is a weak base and litmus does not change.') },
              { svg: figBr, alt: q('Ba nguyên tử Br gắn vào vòng, kết tủa trắng.', 'Three Br atoms join the ring; a white solid.'), text: q('NH₂ làm vòng dễ phản ứng: aniline với **nước bromine** cho ngay **kết tủa trắng**.', 'NH₂ makes the ring reactive: aniline with **bromine water** gives a **white solid** at once.') }
          ] },
          { type: 'check', question: mc('c12am-c2', 'predict',
            q('Aniline là chất lỏng như dầu, gần như không tan, chìm dưới đáy ống nước. Nhỏ dư hydrochloric acid rồi lắc đều. Sẽ thấy gì?', 'Aniline is an oily liquid that hardly dissolves and sinks in a tube of water. Add plenty of hydrochloric acid and shake. What will you see?'),
            [
              [q('Lớp dầu nổi hẳn lên mặt nước', 'The oil floats up to the top'), q('Aniline có nhẹ đi không, hay nó biến thành chất khác?', 'Does aniline get lighter, or turn into something else?')],
              [q('Cả ống đông cứng lại như thạch', 'The whole tube sets like jelly'), q('Có mạch dài nào được tạo ra để giữ nước không?', 'Is any long chain made that could hold the water?')],
              [q('Lớp dầu tan hết, ống trong suốt', 'The oil goes, leaving a clear tube'), q('N nhận H⁺ thành ion, mà ion thì ưa nước.', 'N takes H⁺ to become an ion, and ions like water.'), true],
              [q('Lớp dầu còn nguyên, không đổi gì', 'The oil stays just as it was'), q('Cặp electron của N gặp H⁺ thì làm gì?', 'What does the electron pair on N do when it meets H⁺?')]
            ],
            q('Muối tạo thành là phenylammonium chloride, C₆H₅NH₃Cl. Thợ phòng thí nghiệm dùng cách này để rửa ống dính aniline.', 'The salt formed is phenylammonium chloride, C₆H₅NH₃Cl. Lab staff use this to clean tubes that held aniline.'),
            { svg: figC2, alt: q('Ống có giọt dầu ở đáy và acid.', 'A tube with an oily drop at the bottom, and acid.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figDye, alt: q('Aniline, các màu nhuộm và viên thuốc.', 'Aniline, dyes and a tablet.'), text: q('Aniline tác dụng với **HNO₂** ở nhiệt độ thấp cho muối **diazonium**, từ đó làm **phẩm nhuộm** và nhiều loại thuốc.', 'Aniline with **HNO₂** in the cold gives a **diazonium** salt, the route to **dyes** and many medicines.') },
              { svg: figBody, alt: q('Người, ly cà phê, lá thuốc lá.', 'A person, a cup of coffee, a tobacco leaf.'), text: q('**Adrenaline** làm tim đập nhanh khi sợ là một amine. **Nicotine** trong lá thuốc lá cũng vậy.', '**Adrenaline**, which makes your heart race in fear, is an amine. So is **nicotine** in tobacco leaves.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ N phẳng với ba nhánh. Thật ra ba nhánh ấy chụm lại như chân kiềng, cặp electron ở phía trên.', 'The drawing shows N flat with three arms. In truth the arms bend down like a tripod, with the pair on top.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Amine, quỳ tím và aniline.', 'An amine, litmus and aniline.') },
        keyPoints: [
          { svg: figClass, alt: q('N gắn một, hai, ba C.', 'N with one, two, three C.'), text: q('Amine là ammonia có H được thay; bậc đếm trên N.', 'An amine is ammonia with H swapped; count its class on N.') },
          { svg: figBase, alt: q('N nhận H⁺.', 'N takes H⁺.'), text: q('Cặp electron trên N nhận H⁺, nên amine là base.', 'The pair on N takes H⁺, so amines are bases.') },
          { svg: figRing, alt: q('Aniline.', 'Aniline.'), text: q('Aniline base rất yếu, cho kết tủa trắng với bromine.', 'Aniline is a very weak base and gives a white solid with bromine.') }
        ],
        links: [
          { lesson: 'c12-starch', note: q('Từ các đường chỉ có C, H, O, ta sang những chất có thêm N.', 'From sugars with just C, H and O, we move to substances with N as well.') }
        ]
      },
      practice: {
        questions: [
          mc('c12am-p1', 'find-error',
            q('Một bạn viết: “(CH₃)₃C–NH₂ có ba nhóm CH₃ nên là amine bậc ba.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “(CH₃)₃C–NH₂ has three CH₃ groups, so it is a tertiary amine.” Where is the slip?'),
            [
              [q('Chất này không phải là amine', 'This substance is not an amine'), q('Có nhóm NH₂ gắn vào C thì gọi là gì?', 'What do we call an NH₂ group joined to C?')],
              [q('Nó phải là amine bậc hai mới đúng', 'It should be a secondary amine'), q('N còn mấy H?', 'How many H does N still have?')],
              [q('Nó có bốn nhóm CH₃ chứ không phải ba', 'It has four CH₃ groups, not three'), q('Đọc lại chỉ số ngoài ngoặc xem.', 'Read the number outside the bracket again.')],
              [q('Phải đếm C gắn vào N, ở đây có một', 'Count C on N: here there is one'), q('Ba nhóm CH₃ gắn vào C, không gắn vào N.', 'The three CH₃ groups sit on C, not on N.'), true]
            ],
            q('Với alcohol thì khác: bậc tính theo C mang nhóm OH. Nên (CH₃)₃C–OH lại là alcohol bậc ba.', 'Alcohols differ: the class follows the C that carries OH. So (CH₃)₃C–OH is a tertiary alcohol.'),
            { svg: figP1, alt: q('Công thức một amine.', 'The formula of an amine.') }),
          mc('c12am-p2', 'what-if',
            q('Aniline đã tan hết trong acid, ống trong suốt. Giờ thêm thật dư dung dịch NaOH vào. Điều gì xảy ra?', 'Aniline has all dissolved in acid and the tube is clear. Now add plenty of NaOH solution. What happens?'),
            [
              [q('Ống vẫn trong, vì muối rất bền', 'It stays clear, as the salt is stable'), q('OH⁻ gặp ion đang giữ H⁺ thì làm gì?', 'What does OH⁻ do on meeting an ion that holds H⁺?')],
              [q('Khí hydrogen sủi lên ào ạt', 'Hydrogen gas bubbles up strongly'), q('Có kim loại nào phản ứng ở đây không?', 'Is any metal reacting here?')],
              [q('Nước đục lại, những giọt dầu trở về', 'It clouds and oily drops come back'), q('NaOH lấy lại H⁺, aniline trở về như cũ.', 'NaOH takes the H⁺ back and aniline returns.'), true],
              [q('Dung dịch hoá xanh lam đậm', 'The solution turns deep blue'), q('Màu xanh lam cần ion kim loại nào?', 'Which metal ion gives a deep blue?')]
            ],
            q('Cho H⁺ thì tan, lấy H⁺ lại thì tách ra. Người ta dùng cách này để tách amine ra khỏi hỗn hợp.', 'Give H⁺ and it dissolves; take H⁺ back and it separates. This is how amines are pulled out of a mixture.'),
            { svg: figP2, alt: q('Ống trong suốt và NaOH.', 'A clear tube and NaOH.') }),
          mc('c12am-p3', 'explain',
            q('Trên nhiều vỉ thuốc có chữ “hydrochloride” sau tên hoạt chất. Hoạt chất ấy là một amine. Vì sao nhà máy đổi nó thành muối với HCl?', 'Many medicine packs show “hydrochloride” after the drug name. The drug is an amine. Why do factories turn it into a salt with HCl?'),
            [
              [q('Để viên thuốc có vị ngọt cho trẻ em dễ uống', 'So the tablet tastes sweet and children like it'), q('Muối của amine thường có vị ngọt không?', 'Do amine salts usually taste sweet?')],
              [q('Để thuốc dễ tan trong nước và cơ thể dễ hấp thu', 'The salt form dissolves better and is easier to absorb'), q('Dạng ion ưa nước, lại bền hơn khi cất giữ.', 'The ion form likes water and also keeps longer.'), true],
              [q('Để thuốc có thêm chlorine diệt vi khuẩn trong bụng', 'So that chlorine in it kills germs in the belly'), q('Ion Cl⁻ trong muối ăn có diệt vi khuẩn không?', 'Does Cl⁻ in table salt kill germs?')],
              [q('Để thuốc bay hơi nhanh, chỉ cần ngửi là đủ', 'So the drug evaporates and one sniff is enough'), q('Muối ion có dễ bay hơi không?', 'Do ionic salts evaporate easily?')]
            ],
            q('Tên trên hộp giúp nhận ra hoạt chất. Hai hộp khác nhãn mà cùng hoạt chất thì uống chung dễ quá liều.', 'The name on the box tells you the drug. Two brands with the same drug taken together can be an overdose.'),
            { svg: figP3, alt: q('Hộp thuốc và giọt nước.', 'A medicine box and a drop of water.') }),
          {
            id: 'c12am-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cho 18,6 g aniline (M = 93) tác dụng với nước bromine dư. Mỗi phân tử aniline cho một phân tử kết tủa trắng (M = 330). Được bao nhiêu gam kết tủa?', '18.6 g of aniline (M = 93) reacts with excess bromine water. Each aniline molecule gives one molecule of white solid (M = 330). How many grams of solid form?'),
            figure: { svg: figP4, alt: q('Aniline và nước bromine.', 'Aniline and bromine water.') },
            answer: 66, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 198, feedback: q('Ba nguyên tử Br cùng nằm trên một phân tử. Vậy có mấy phân tử kết tủa?', 'Three Br atoms sit on one molecule. So how many molecules of solid?') },
              { value: 33, feedback: q('Con xem lại số mol aniline: 18,6 gấp mấy lần 93?', 'Check the moles of aniline: how does 18.6 compare with 93?') }
            ],
            wrongFeedback: q('18,6 : 93 là bao nhiêu mol?', 'How many moles is 18.6 : 93?'),
            hint: q('Số mol kết tủa bằng số mol aniline. Nhân với 330.', 'Moles of solid equal moles of aniline. Multiply by 330.'),
            explain: q('18,6 : 93 = 0,2 mol. 0,2 × 330 = 66 g.', '18.6 : 93 = 0.2 mol. 0.2 × 330 = 66 g.')
          },
          {
            id: 'c12am-p5', type: 'order', kind: 'predict',
            prompt: q('Làm xong thí nghiệm, ống nghiệm còn dính aniline. Xếp các bước rửa ống cho sạch và an toàn.', 'After the experiment, a tube still has aniline in it. Put the steps for cleaning it safely in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đeo găng, đổ phần aniline thừa vào bình thu gom', 'Wear gloves; pour leftover aniline into the waste bottle') },
              { text: q('Tráng ống bằng dung dịch HCl loãng', 'Rinse the tube with dilute HCl') },
              { text: q('Tráng lại nhiều lần bằng nước sạch', 'Rinse again and again with clean water') },
              { text: q('Úp ống lên giá cho khô', 'Stand the tube upside down to dry') }
            ],
            wrongFeedback: q('Vệt dầu phải thành muối tan thì nước mới cuốn đi được.', 'The oily film must become a soluble salt before water can carry it off.'),
            hint: q('Thu gom, acid, nước, úp khô.', 'Collect, acid, water, dry.'),
            explain: q('Aniline độc, ngấm được qua da. Vì vậy luôn mang găng và làm trong tủ hút.', 'Aniline is toxic and can pass through skin. So always wear gloves and work in a fume hood.')
          },
          mc('c12am-p6', 'compute',
            q('Cần bao nhiêu mL dung dịch HCl 0,1M để phản ứng vừa đủ với 150 mL dung dịch methylamine 0,2M?', 'How many mL of 0.1M HCl react exactly with 150 mL of 0.2M methylamine?'),
            [
              [q('300 mL', '300 mL'), q('Acid loãng bằng nửa nên cần gấp đôi thể tích.', 'The acid is half as strong, so twice the volume is needed.'), true],
              [q('150 mL', '150 mL'), q('Hai dung dịch có cùng nồng độ không?', 'Do the two solutions have the same concentration?')],
              [q('75 mL', '75 mL'), q('Acid loãng hơn thì cần nhiều hơn hay ít hơn?', 'If the acid is weaker, do you need more or less?')],
              [q('450 mL', '450 mL'), q('Mỗi N nhận mấy H⁺?', 'How many H⁺ does each N take?')]
            ],
            q('Một N nhận một H⁺: 0,1 × V = 0,2 × 150, nên V = 300 mL.', 'One N takes one H⁺: 0.1 × V = 0.2 × 150, so V = 300 mL.'),
            { svg: figP6, alt: q('Dung dịch amine và dung dịch acid.', 'An amine solution and an acid solution.') })
        ]
      },
      apply: {
        intro: q('Thuốc lá điện tử, bạn bắt bóng, và con cá để ngoài nắng.', 'An e-cigarette, a friend catching a ball, and a fish left in the sun.'),
        questions: [
          mc('c12am-a1', 'real-world',
            q('Một bạn đưa con cây thuốc lá điện tử vị xoài: “Có mùi trái cây thôi, không hại đâu, thử đi.” Con làm gì?', 'A friend offers you a mango-flavoured e-cigarette: “It is just fruit flavour, harmless, try it.” What do you do?'),
            [
              [q('Từ chối, rời đi, rồi kể với người lớn con tin', 'Say no, walk away, and tell an adult you trust'), q('Mùi trái cây không cho biết bên trong có nicotine hay không.', 'A fruity smell does not tell you if nicotine is inside.'), true],
              [q('Thử một hơi cho biết, vì một hơi chưa gây nghiện', 'Try one puff to see, as one puff is not addictive'), q('Con có biết chắc trong ống ấy có những gì không?', 'Do you know for sure what is in that tube?')],
              [q('Ngửi khói thôi, vì ngửi thì không vào cơ thể', 'Just smell the vapour, as smelling does no harm'), q('Hít vào thì hơi đi tới đâu trong người?', 'When you breathe in, where does the vapour go?')],
              [q('Cầm về cất kĩ, để dành khi nào lớn thì dùng', 'Take it home and keep it until you are older'), q('Giữ nó trong cặp thì chuyện gì có thể xảy ra?', 'What could happen with it in your school bag?')]
            ],
            q('Nicotine là một amine gây nghiện mạnh, hại não đang lớn. Việt Nam đã cấm thuốc lá điện tử từ năm 2025.', 'Nicotine is a highly addictive amine that harms a growing brain. Viet Nam has banned e-cigarettes since 2025.'),
            { svg: figA1, alt: q('Thuốc lá điện tử và một bạn.', 'An e-cigarette and a young person.') }),
          mc('c12am-a2', 'connect',
            q('Bạn rảnh hai tay thì bắt bóng dễ. Bạn đang bận cầm điện thoại bấm trả lời thì vẫn bắt được, nhưng hụt nhiều hơn. Giống ý nào trong bài?', 'A friend with both hands free catches a ball easily. One busy texting can still catch, but misses more. Which idea here is like that?'),
            [
              [q('Amine nhỏ có mùi tanh', 'Small amines smell fishy'), q('Ví dụ có nói về mùi không?', 'Is there any smell in it?')],
              [q('Trimethylamine dễ sôi', 'Trimethylamine boils easily'), q('Ví dụ có gì bay hơi không?', 'Does anything evaporate?')],
              [q('Muối của amine tan tốt', 'Amine salts dissolve well'), q('Có gì hoà tan ở đây không?', 'Is anything dissolving here?')],
              [q('Aniline nhận H⁺ kém hơn methylamine', 'Aniline takes H⁺ less well than methylamine'), q('Cặp electron bị vòng kéo bớt nên kém rảnh.', 'The ring draws on the electron pair, so it is less free.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn cất điện thoại là rảnh tay, còn vòng benzene thì gắn luôn ở đó.', 'The picture breaks at one point: a friend can put the phone away, but the benzene ring is there to stay.'),
            { svg: figA2, alt: q('Một bạn rảnh tay và một bạn cầm điện thoại.', 'One friend with free hands and one with a phone.') }),
          {
            id: 'c12am-a3', type: 'open', kind: 'explain',
            prompt: q('Con cá ngừ mua về bị bỏ quên ngoài nắng cả buổi. Em con nói: “Nấu thật sôi là ăn được, vi khuẩn chết hết mà.” Con nói gì với em?', 'A tuna from the market was left in the sun all morning. Your sibling says: “Boil it hard and it is fine, the germs all die.” What do you say?'),
            figure: { svg: figA3, alt: q('Con cá, mặt trời và nồi nấu.', 'A fish, the Sun and a pot.') },
            points: [
              q('Vi khuẩn đã biến amino acid của cá thành histamine, một amine.', 'Germs have turned an amino acid in the fish into histamine, an amine.'),
              q('Nấu sôi giết vi khuẩn nhưng không phá được histamine.', 'Boiling kills germs but does not destroy histamine.'),
              q('Ăn vào có thể đỏ mặt, nổi mẩn, nhức đầu, nên bỏ đi.', 'Eating it can cause flushing, rash and headache, so throw it out.')
            ],
            model: q('Vi khuẩn chết, nhưng chất chúng để lại thì còn. Cá ngừ, cá thu để ngoài nắng sẽ sinh histamine, nấu sôi cũng không hết. Ăn vào có thể đỏ mặt, nổi mẩn, nhức đầu, khó thở. Mình bỏ con cá này đi. Lần sau mua về là ướp đá liền nhé.', 'The germs die, but what they left behind stays. Tuna and mackerel in the sun build up histamine, and boiling will not remove it. It can cause flushing, rash, headache and trouble breathing. Let us throw it out, and ice the next one straight away.'),
            explain: q('Lỡ ăn mà khó thở, sưng môi hay choáng thì gọi 115 ngay.', 'If someone who ate it has trouble breathing, swollen lips or feels faint, call 115 at once.')
          }
        ],
        mission: q('Ngửi thử một con cá tươi, rồi ngửi cá đã để ngăn mát hai ngày. Mùi nào tanh hơn? Vi khuẩn sinh thêm amine theo thời gian, nên mũi con chính là máy đo độ tươi.', 'Smell a fresh fish, then one kept in the fridge for two days. Which is fishier? Germs make more amines as time goes by, so your nose is a freshness meter.')
      },
      review: {
        cards: [
          { id: 'c12am-r1', front: q('Amine là gì?', 'What is an amine?'), back: q('Ammonia có H được thay bằng gốc hydrocarbon.', 'Ammonia with H swapped for a hydrocarbon group.') },
          { id: 'c12am-r2', front: q('Đếm bậc của amine ở đâu?', 'Where do you count the class of an amine?'), back: q('Số C gắn thẳng vào N.', 'The C atoms bonded straight to N.') },
          { id: 'c12am-r3', front: q('Vì sao amine có tính base?', 'Why are amines bases?'), back: q('Cặp electron trên N nhận được H⁺.', 'The electron pair on N can take H⁺.') },
          { id: 'c12am-r4', front: q('Nhận ra aniline bằng gì?', 'What reveals aniline?'), back: q('Nước bromine, cho kết tủa trắng.', 'Bromine water, which gives a white solid.') },
          { id: 'c12am-r5', front: q('Vì sao chanh khử mùi tanh?', 'Why does lemon remove a fishy smell?'), back: q('Acid biến amine thành muối không bay hơi.', 'Acid turns the amine into a salt that does not evaporate.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
