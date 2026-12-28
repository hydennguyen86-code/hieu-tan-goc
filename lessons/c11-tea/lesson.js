/* Lesson: c11-tea — Trà xanh và trà đen: polyphenol, oxi hoá có enzyme (Hoá học 11, phenol, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-tea/leaf-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#92400e', LG = '#4ade80';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function leaf(x, y, k, c) { return '<path d="M' + (x - 26 * k) + ',' + (y + 14 * k) + ' Q' + (x - 22 * k) + ',' + (y - 18 * k) + ' ' + (x + 28 * k) + ',' + (y - 18 * k) + ' Q' + (x + 26 * k) + ',' + (y + 22 * k) + ' ' + (x - 26 * k) + ',' + (y + 14 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 34 * k) + ',' + (y + 20 * k) + ' Q' + (x - 6 * k) + ',' + (y + 4 * k) + ' ' + (x + 16 * k) + ',' + (y - 9 * k), INK, 2.5); }
  function cup(x, y, c) { return path('M' + (x + 21) + ',' + (y - 10) + ' Q' + (x + 36) + ',' + (y - 9) + ' ' + (x + 31) + ',' + (y + 3) + ' Q' + (x + 27) + ',' + (y + 9) + ' ' + (x + 17) + ',' + (y + 8), INK, 3) + '<path d="M' + (x - 22) + ',' + (y - 16) + ' H' + (x + 22) + ' Q' + (x + 21) + ',' + (y + 15) + ' ' + (x + 8) + ',' + (y + 17) + ' H' + (x - 8) + ' Q' + (x - 21) + ',' + (y + 15) + ' ' + (x - 22) + ',' + (y - 16) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 14) + ' Q' + (x + 12) + ',' + y + ' ' + (x + 6) + ',' + (y + 8) + ' Q' + x + ',' + (y + 13) + ' ' + (x - 6) + ',' + (y + 8) + ' Q' + (x - 12) + ',' + y + ' ' + x + ',' + (y - 14) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 15) + ' L' + (x + 13) + ',' + (y - 8) + ' V' + (y + 8) + ' L' + x + ',' + (y + 15) + ' L' + (x - 13) + ',' + (y + 8) + ' V' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup(82, 64, '#d9f99d') + cup(150, 64, '#c2410c') + sep(196) + ques(298, 84), 126);

  /* learning part 1 */
  var figCat = centred(hexa(76, 64, '#fef9c3') + path('M89,56 L98,50 M89,72 L98,78', INK, 3) + big(128, 50, 'OH', RD, 21) + big(128, 94, 'OH', RD, 21), 97);
  var figRooms = centred(rect(56, 30, 96, 66, '#dcfce7', 8) + path('M104,30 V96', INK, 4) + ball(72, 52, 7, '#fef9c3') + ball(88, 72, 7, '#fef9c3') + ball(70, 82, 7, '#fef9c3') + rect(116, 44, 14, 14, '#c4b5fd', 4) + rect(126, 72, 14, 14, '#c4b5fd', 4), 96);
  var figCrush = centred(rect(56, 30, 96, 66, '#fde68a', 8) + path('M104,30 V42 M104,84 V96', INK, 4) + ball(80, 56, 7, '#fef9c3') + rect(90, 50, 14, 14, '#c4b5fd', 4) + ball(118, 74, 7, '#fef9c3') + rect(128, 68, 14, 14, '#c4b5fd', 4) + ball(74, 82, 5, '#f87171') + ball(83, 82, 5, '#f87171'), 96);

  /* learning part 2 */
  var figBlack = centred(hexa(70, 62, '#fb923c') + path('M83,62 H93', INK, 4) + hexa(106, 62, '#fb923c') + path('M119,62 H129', INK, 4) + hexa(142, 62, '#fb923c'), 94);
  var figGreen = centred(leaf(92, 46, 0.9, LG) + flame(74, 90) + flame(110, 90), 110);
  var figOolong = centred(leaf(92, 62, 1.1, '#a3a635') + path('M112,50 Q120,60 112,74', BR, 6), 111);

  /* learning part 3 */
  var figMouth = centred('<path d="M58,60 Q82,38 104,50 Q126,38 150,60 Q126,92 104,92 Q82,92 58,60 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M70,62 Q104,54 138,62 Q120,80 104,80 Q88,80 70,62 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="2.5"/>', 96);
  var figIron = centred(ball(114, 62, 29, '#cbd5e1') + big(114, 70, 'Fe', INK, 21) + hexa(70, 62, '#fef9c3') + hexa(158, 62, '#fef9c3'), 86);

  /* questions */
  var figC1 = card(rect(60, 26, 84, 70, '#e0f2fe', 10, GY) + leaf(102, 62, 0.9, LG) + sep(162) + ques(281, 84), 126);
  var figC2 = card(ball(84, 62, 20, '#fef3c7') + path('M76,58 H80 M88,66 H92 M84,52 V56', BR, 4) + leaf(134, 64, 0.7, BR) + sep(176) + ques(288, 84), 126);
  var figP1 = card(cup(94, 64, '#451a03') + sep(150) + ques(275, 84), 126);
  var figP2 = card('<path d="M58,56 H134 Q130,88 96,88 Q62,88 58,56 Z" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + path('M134,60 H156', INK, 5) + leaf(96, 44, 0.6, LG) + sep(174) + ques(287, 84), 126);
  var figP3 = card(cup(94, 72, '#d9f99d') + path('M84,46 Q78,38 84,30 M100,46 Q94,38 100,30', GY, 3.5) + sep(150) + ques(275, 84), 126);
  var figP4 = card('<path d="M74,30 H126 L118,96 H82 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + ball(92, 86, 5, INK) + ball(106, 86, 5, INK) + ball(99, 76, 5, INK) + sep(148) + ques(274, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(hexa(76, 62, '#fef9c3') + path('M89,62 H99', INK, 4) + hexa(112, 62, '#fef9c3') + sep(148) + ques(274, 84), 126);
  var figA1 = card(cup(82, 66, '#c2410c') + ball(140, 66, 11, '#b91c1c') + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,42 Q76,92 144,80 Q152,72 146,66 Q100,70 74,36 Q64,30 58,42 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M92,68 Q104,64 114,72 Q106,82 94,78 Z" fill="' + BR + '" stroke="' + BR + '" stroke-width="2"/>' + sep(168) + ques(284, 84), 126);
  var figA3 = card(rect(70, 28, 60, 68, '#bbf7d0', 6) + leaf(100, 52, 0.6, GN) + path('M82,82 H118 M108,74 L118,82 L108,90', RD, 4) + sep(150) + ques(275, 84), 126);
  var figSummary = centred(leaf(86, 62, 0.8, LG) + path('M116,62 H138 M130,54 L138,62 L130,70', INK, 4) + leaf(178, 62, 0.8, BR), 70);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-tea',
    version: 1,
    minutes: 45,
    summary: q('Lá trà có catechin và enzyme. Vò dập lá trong không khí thì catechin bị oxi hoá thành chất nâu đỏ; làm nóng sớm thì enzyme ngưng, lá giữ màu xanh.', 'Tea leaves hold catechins and an enzyme. Crushed in air, catechins oxidise to red-brown; heated early, the enzyme stops and the leaf stays green.'),
    terms: [q('polyphenol', 'polyphenol'), q('catechin', 'catechin'), q('oxi hoá có enzyme', 'enzymatic oxidation'), q('theaflavin', 'theaflavin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Đồ Uống', verified: '2026-12-27', title: q('Trà xanh và trà đen: cùng một loại lá, khác ở đâu?', 'Green tea and black tea: one leaf, what differs? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=k3e-SydmUrw' },
      { kind: 'video', lang: 'en', source: 'Teanomix', verified: '2026-12-27', title: q('Lá trà bị oxi hoá: trà xanh và trà đen (tiếng Anh)', 'Understanding tea oxidation: green and black tea'), url: 'https://www.youtube.com/watch?v=f9R6Xktt5zM' }
    ],
    steps: {
      hook: {
        scenario: q('Hai ấm trà, một ấm vàng xanh, một ấm đỏ nâu. Lá của cả hai đều hái từ cùng một loài cây.', 'Two pots of tea, one yellow-green, one reddish brown. The leaves of both come from the same kind of plant.'),
        prompt: q('Màu đỏ nâu ở đâu ra?', 'Where does the red-brown come from?'),
        figure: { svg: figHook, alt: q('Hai chén trà khác màu.', 'Two cups of different colours.') },
        options: [
          { text: q('Người ta nhuộm lá trà', 'The leaves are dyed') },
          { text: q('Lá bị rang cháy', 'The leaves are roasted black') },
          { text: q('Lá bị vò dập rồi gặp oxygen', 'The leaves are crushed and meet oxygen') }
        ],
        answer: 2,
        reveal: q('Lá bị vò dập nên tế bào vỡ. Một enzyme trong lá gặp catechin, cùng với oxygen của không khí biến chúng thành những phân tử lớn màu cam, nâu đỏ. Trà xanh thì được hấp hay sao nóng ngay khi mới hái. Enzyme hỏng trước khi kịp làm việc, nên lá vẫn xanh.', 'Crushing breaks the cells. An enzyme in the leaf meets the catechins and, with oxygen from the air, turns them into large orange and red-brown molecules. Leaves for green tea are steamed or pan-heated right after picking. The enzyme is ruined before it can work, so the leaf stays green.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-tea/leaf-lab',
        tasks: [
          { id: 'c11tp-t1', auto: true, text: q('Mở Số phận chiếc lá. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fate of a leaf. Get 4 cases right on the first guess.') },
          { id: 'c11tp-t2', auto: true, text: q('Mở Chén trà đen. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A cup of black tea. Get 4 cases right on the first guess.') },
          { id: 'c11tp-t3', auto: false, text: q('Mở một gói trà ở nhà ra xem lá khô và ngửi. Con đoán nó đi con đường trà xanh hay trà đen? Đọc nhãn để kiểm tra, kể rồi đánh dấu.', 'Open a packet of tea at home, look at the dry leaves and smell them. Did they go the green way or the black way? Check the label, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong một chiếc lá trà', 'Inside a tea leaf'), items: [
              { svg: figCat, alt: q('Vòng thơm mang hai nhóm OH.', 'An aromatic ring with two OH groups.'), text: q('Lá trà nhiều **catechin**, thuộc họ **polyphenol**: vòng thơm mang **nhiều nhóm OH**. Chúng **không màu** và chát.', 'Tea leaves are rich in **catechins**, a kind of **polyphenol**: aromatic rings with **many OH groups**. They are **colourless** and dry the mouth.') },
              { svg: figRooms, alt: q('Tế bào có hai ngăn.', 'A cell with two rooms.'), text: q('Lá còn có một **enzyme** làm catechin bị oxi hoá. Bình thường, hai bên ở **hai ngăn riêng** của tế bào.', 'The leaf also has an **enzyme** that oxidises catechins. Normally the two are kept in **separate rooms** of the cell.') },
              { svg: figCrush, alt: q('Vách ngăn vỡ, hai bên trộn lẫn.', 'The wall broken, both sides mixed.'), text: q('**Vò** lá thì vách ngăn **vỡ**. Enzyme, catechin và **oxygen** gặp nhau, phản ứng bắt đầu.', '**Rolling** the leaf **breaks** the walls. Enzyme, catechins and **oxygen** meet, and the reaction starts.') }
          ] },
          { type: 'check', question: mc('c11tp-c1', 'predict',
            q('Thợ vò dập lá trà, nhưng trong một túi đã hút hết không khí. Lá có hoá nâu không?', 'A worker crushes tea leaves, but inside a bag with all the air pumped out. Do the leaves turn brown?'),
            [
              [q('Nâu nhanh hơn', 'They brown faster'), q('Bớt đi một thứ cần cho phản ứng thì nhanh hơn được sao?', 'Can a reaction speed up when it loses something it needs?')],
              [q('Hầu như không, vì thiếu oxygen', 'Hardly, for lack of oxygen'), q('Chất và enzyme đã gặp nhau, còn thiếu thứ thứ ba.', 'Substance and enzyme have met; the third partner is missing.'), true],
              [q('Nâu như thường', 'They brown as usual'), q('Không khí mang tới thứ gì cho lá?', 'What does air bring to the leaf?')],
              [q('Lá hoá trong suốt, vì không khí bị hút ra thì kéo hết màu của lá đi theo, giống như hút nước cam bằng ống hút', 'They turn clear, as the air that is pumped out drags all the colour along with it, like orange juice up a straw'), q('Màu của lá là chất khí hay chất nằm trong tế bào?', 'Is leaf colour a gas, or something inside the cells?')]
            ],
            q('Nhiều loại trái cây cắt sẵn cũng được gói kín ít oxygen để lâu bị thâm.', 'Many ready-cut fruits are packed with little oxygen, so that they brown later.'),
            { svg: figC1, alt: q('Lá trà trong túi kín.', 'A tea leaf in a sealed bag.') }) },
          { type: 'chain', title: q('Một lá, ba con đường', 'One leaf, three roads'), items: [
              { svg: figBlack, alt: q('Ba vòng nối nhau, màu cam.', 'Three rings joined, orange.'), text: q('**Trà đen**: cho phản ứng chạy tới cùng. Catechin **nối lại** thành **theaflavin** màu cam và những chất nâu đỏ.', '**Black tea**: let it run to the end. Catechins **join up** into orange **theaflavins** and red-brown substances.') },
              { svg: figGreen, alt: q('Lá xanh trên lửa.', 'A green leaf over flames.'), text: q('**Trà xanh**: **hấp** hoặc **sao nóng** ngay. Enzyme bị **biến tính**, phản ứng không chạy được.', '**Green tea**: **steam** or **pan-heat** at once. The enzyme is **denatured** and the reaction cannot run.') },
              { svg: figOolong, alt: q('Lá nửa xanh nửa nâu.', 'A leaf half green, half brown.'), text: q('**Trà ô long**: cho chạy **một phần**, rồi làm nóng để **dừng giữa chừng**.', '**Oolong**: let it run **part of the way**, then heat it to **stop halfway**.') }
          ] },
          { type: 'check', question: mc('c11tp-c2', 'explain',
            q('Nghề trà hay gọi bước ủ cho lá nâu đi là “lên men”. Vì sao với trà đen, gọi vậy chưa đúng?', 'Tea makers often call the browning step “fermentation”. Why is that not quite right for black tea?'),
            [
              [q('Vì lá trà không có đường', 'There is no sugar in tea leaves'), q('Lá cây quang hợp tạo ra gì?', 'What do leaves make by photosynthesis?')],
              [q('Vì bước ấy quá ngắn', 'The step is too short'), q('Thời gian ngắn dài có quyết định đó là lên men không?', 'Does the time taken decide whether it is fermentation?')],
              [q('Vì lá tự đổi nhờ enzyme của nó, không cần vi sinh vật', 'The leaf changes by its own enzyme, with no microbes needed'), q('Đây là phản ứng oxi hoá có enzyme giúp.', 'It is oxidation helped by an enzyme.'), true],
              [q('Vì lên men thì phải có bọt và tiếng sôi lục bục, còn lá trà vốn nhút nhát nên chỉ nằm im không dám làm ồn', 'Fermenting has to froth and bubble noisily, while tea leaves are shy by nature and lie still without a sound'), q('Tiếng ồn có phải là dấu hiệu quyết định không?', 'Is noise what decides it?')]
            ],
            q('Có loại trà lên men thật: trà phổ nhĩ được ủ với vi sinh vật nhiều tháng tới nhiều năm.', 'Some teas truly are fermented: pu-erh is aged with microbes for months or years.'),
            { svg: figC2, alt: q('Vi sinh vật và lá trà nâu.', 'Microbes and a brown tea leaf.') }) },
          { type: 'chain', title: q('Trong miệng và trong ruột', 'In the mouth and the gut'), items: [
              { svg: figMouth, alt: q('Cái miệng.', 'A mouth.'), text: q('Polyphenol bám vào **protein** trong **nước bọt**. Miệng bớt trơn, nên con thấy **chát**.', 'Polyphenols cling to **proteins** in **saliva**. The mouth gets less slippery, so tea feels **dry**.') },
              { svg: figIron, alt: q('Ion sắt bị hai vòng giữ.', 'An iron ion held by two rings.'), text: q('Chúng cũng giữ chặt **sắt** trong rau, đậu. Uống trà **ngay trong bữa** thì cơ thể **nhận ít sắt hơn**.', 'They also hold on to **iron** from vegetables and beans. Tea **with a meal** means you **take in less iron**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi chung là một enzyme và vài chất màu. Lá trà thật có hàng trăm chất, thơm và vị đều do chúng góp lại.', 'We speak of one enzyme and a few colours. Real tea has hundreds of substances that together make its smell and taste.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: enzyme trong lá còn làm việc không, và nó có gặp oxygen không?', 'Ask: is the enzyme in the leaf still working, and does it meet oxygen?') },
        keyPoints: [
          { svg: figCrush, alt: q('Vò dập.', 'Crushing.'), text: q('Enzyme, catechin và oxygen gặp nhau.', 'Enzyme, catechins and oxygen meet.') },
          { svg: figBlack, alt: q('Trà đen.', 'Black tea.'), text: q('Catechin nối lại thành chất cam, nâu đỏ.', 'Catechins join into orange and red-brown substances.') },
          { svg: figGreen, alt: q('Trà xanh.', 'Green tea.'), text: q('Nhiệt làm enzyme ngưng, lá giữ màu.', 'Heat stops the enzyme; the leaf keeps its colour.') }
        ],
        links: [
          { lesson: 'c11-phenol', note: q('Con đã biết OH gắn vào vòng thơm. Polyphenol có nhiều nhóm như vậy nên rất dễ bị oxi hoá.', 'You know OH on an aromatic ring. Polyphenols have many of these, so they oxidise easily.') }
        ]
      },
      practice: {
        questions: [
          mc('c11tp-p1', 'find-error',
            q('Bạn nói: “Nước trà càng nâu thì càng nhiều caffeine, vì caffeine màu nâu.” Nhầm ở đâu?', 'A friend says, “The browner the tea, the more caffeine, since caffeine is brown.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bột caffeine tinh khiết có màu gì?', 'What colour is pure caffeine powder?')],
              [q('Phải nói caffeine màu xanh', 'It should say caffeine is green'), q('Màu xanh của lá là của chất nào?', 'Which substance makes a leaf green?')],
              [q('Phải nói càng nâu thì càng ít, vì caffeine sợ màu nâu nên cứ thấy nước ngả màu là trốn hết xuống đáy ấm', 'It should say less, for caffeine is afraid of brown and hides at the bottom of the pot as soon as the water darkens'), q('Một phân tử có biết sợ màu không?', 'Can a molecule be afraid of a colour?')],
              [q('Caffeine không màu; màu nâu là do catechin bị oxi hoá nối lại', 'Caffeine is colourless; the brown is catechins that were oxidised and joined up'), q('Nhìn màu thì không đoán được caffeine.', 'Colour does not tell you the caffeine.'), true]
            ],
            q('Trà xanh cũng có caffeine. Uống buổi tối, loại nào cũng có thể làm mất ngủ.', 'Green tea has caffeine too. In the evening either kind may keep you awake.'),
            { svg: figP1, alt: q('Chén trà rất sẫm.', 'A very dark cup of tea.') }),
          mc('c11tp-p2', 'what-if',
            q('Thợ vội, chảo sao chưa đủ nóng đã vò lá, rồi để lá còn ẩm qua đêm. Mẻ trà xanh ấy sáng ra thế nào?', 'In a hurry, a worker rolls the leaves before the pan was hot enough and leaves them damp overnight. What becomes of that green tea?'),
            [
              [q('Vẫn xanh tươi', 'Still fresh and green'), q('Chưa đủ nóng thì enzyme đã ngưng chưa?', 'If the pan was too cool, has the enzyme stopped?')],
              [q('Xanh đậm hơn', 'A deeper green'), q('Có gì làm thêm chất xanh sau khi hái không?', 'Does anything make more green after picking?')],
              [q('Lá ngả nâu đỏ, mất vị trà xanh', 'The leaves go reddish brown and lose the green tea taste'), q('Enzyme còn hoạt động nên làm tiếp suốt đêm.', 'The enzyme was still active and worked all night.'), true],
              [q('Lá mọc rễ ra khỏi chảo, vì được để ẩm qua đêm thì lá nào cũng tưởng mình là hạt giống mới gieo', 'The leaves grow roots out of the pan, since after a damp night every leaf believes it is a freshly sown seed'), q('Lá đã vò nát có mọc thành cây được không?', 'Can a crushed leaf grow into a plant?')]
            ],
            q('Vì vậy người thợ rất để ý lửa ở mẻ sao đầu tiên.', 'This is why makers watch the heat of the first pan so closely.'),
            { svg: figP2, alt: q('Lá trà trong chảo.', 'Tea leaves in a pan.') }),
          mc('c11tp-p3', 'explain',
            q('Trà xanh pha bằng nước đang sôi thì chát, đắng hơn pha bằng nước đã để nguội bớt. Vì sao?', 'Green tea made with boiling water is more bitter and mouth-drying than with water left to cool a little. Why?'),
            [
              [q('Nước sôi tự có vị đắng', 'Boiling water tastes bitter'), q('Con uống nước đun sôi để nguội có thấy đắng không?', 'Is boiled water bitter once it has cooled?')],
              [q('Nước càng nóng càng kéo ra nhanh nhiều catechin và caffeine', 'Hotter water draws out more catechins and caffeine, and faster'), q('Hai chất ấy làm nên vị chát và đắng.', 'Those two give the dry and bitter tastes.'), true],
              [q('Lá bị cháy', 'The leaves are burnt'), q('Nằm trong nước thì lá nóng tối đa tới đâu?', 'How hot can a leaf get inside water?')],
              [q('Trà bị giật mình', 'The tea is startled'), q('Lá trà có dây thần kinh không?', 'Does a tea leaf have nerves?')]
            ],
            q('Để nguội bớt vài phút rồi pha, chén trà dịu hơn mà không cần thêm đường.', 'Let the water stand a few minutes and the cup is milder, with no need for sugar.'),
            { svg: figP3, alt: q('Chén trà bốc hơi.', 'A steaming cup.') }),
          {
            id: 'c11tp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một loại nước trà có 20 mg caffeine trong mỗi 100 mL. Ly trà sữa cỡ lớn dùng 700 mL nước trà ấy. Có bao nhiêu miligam caffeine?', 'A certain tea has 20 mg of caffeine in every 100 mL. A large milk tea uses 700 mL of it. How many milligrams of caffeine is that?'),
            figure: { svg: figP4, alt: q('Ly trà sữa trân châu.', 'A cup of bubble tea.') },
            answer: 140, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 14000, feedback: q('Con nhân hai số rồi dừng. Lượng caffeine đã cho là của bao nhiêu mililít?', 'You multiplied and stopped. The amount given is for how many millilitres?') },
              { value: 35, feedback: q('Con chia hai thể tích cho nhầm chỗ. Ly lớn gấp mấy lần phần đã cho?', 'You divided the wrong way. How many times bigger is the large cup?') }
            ],
            wrongFeedback: q('Ly lớn gấp mấy lần 100 mL?', 'How many lots of 100 mL are there?'),
            hint: q('Gấp 7 lần, nhân với 20.', 'Seven lots, times 20.'),
            explain: q('Nhiều bác sĩ nhi khuyên tuổi thiếu niên dừng ở khoảng 100 mg mỗi ngày. Riêng ly này đã vượt.', 'Many children’s doctors advise teenagers to stop at about 100 mg a day. This one cup is already over.')
          },
          {
            id: 'c11tp-p5', type: 'order', kind: 'predict',
            prompt: q('Làm trà đen: xếp thứ tự.', 'Making black tea: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Để lá héo cho mềm', 'Let the leaves wilt and soften') },
              { text: q('Vò cho lá dập', 'Roll and bruise them') },
              { text: q('Ủ ngoài không khí cho nâu đỏ', 'Leave them in air to turn reddish brown') },
              { text: q('Sấy thật nóng cho khô', 'Dry them with strong heat') }
            ],
            wrongFeedback: q('Lá còn cứng mà vò thì gãy vụn.', 'Stiff leaves would just snap when rolled.'),
            hint: q('Héo, vò, ủ, sấy.', 'Wilt, roll, brown, dry.'),
            explain: q('Bước sấy làm hai việc: lấy nước ra và làm enzyme ngưng hẳn, giữ đúng màu đã chọn.', 'Drying does two jobs: it removes water and stops the enzyme for good, fixing the colour.')
          },
          mc('c11tp-p6', 'compute',
            q('Một loại catechin có khối lượng mol 290 g/mol. Trong chén trà có 58 mg chất ấy. Đó là bao nhiêu milimol?', 'One catechin has a molar mass of 290 g/mol. A cup of tea holds 58 mg of it. How many millimoles is that?'),
            [
              [q('0,2 mmol', '0.2 mmol'), q('58 chia 290.', '58 divided by 290.'), true],
              [q('5 mmol', '5 mmol'), q('Con chia ngược. Khối lượng nằm ở trên hay ở dưới?', 'Upside down. Does the mass go on top or below?')],
              [q('2 mmol', '2 mmol'), q('Lệch một hàng. Chừng ấy milimol nặng bao nhiêu miligam?', 'One place out. What would that many millimoles weigh?')],
              [q('232 mmol', '232 mmol'), q('Con trừ hai số. Số mol tính bằng phép gì?', 'You subtracted. Which operation gives moles?')]
            ],
            q('Miligam chia cho gam trên mol thì ra thẳng milimol, khỏi đổi đơn vị.', 'Milligrams divided by grams per mole give millimoles directly, with no conversion.'),
            { svg: figP6, alt: q('Hai vòng của một phân tử.', 'Two rings of a molecule.') })
        ]
      },
      apply: {
        intro: q('Viên sắt của bà, quả chuối bị rơi, và gói trà giảm cân.', 'Grandma’s iron tablets, a dropped banana, and a packet of slimming tea.'),
        questions: [
          mc('c11tp-a1', 'real-world',
            q('Bà bị thiếu máu do thiếu sắt, đang uống viên sắt theo toa. Bà quen uống thuốc bằng chén trà đặc. Con nhắc bà sao?', 'Grandma lacks iron and takes iron tablets on prescription. She swallows them with a cup of strong tea. What do you suggest?'),
            [
              [q('Uống thuốc với nước lọc; trà thì để tới giữa hai bữa ăn', 'Take the tablet with water, and keep the tea for between meals'), q('Sắt không bị trà giữ lại nên ruột hút được nhiều hơn.', 'The iron is not held back by tea, so more gets in.'), true],
              [q('Bỏ viên sắt đi vì trà cũng có màu nâu đỏ giống sắt gỉ, nên uống trà thôi là đủ sắt cho cả ngày rồi', 'Drop the tablets, since tea is as reddish brown as rust, and so tea alone gives all the iron she needs for a day'), q('Trà có màu nâu là do sắt sao?', 'Is iron what makes tea brown?')],
              [q('Pha trà đặc hơn nữa', 'Make the tea stronger'), q('Trà đặc thì polyphenol nhiều hơn hay ít hơn?', 'Does stronger tea hold more polyphenol, or less?')],
              [q('Uống gấp đôi viên sắt', 'Take twice the tablets'), q('Tự tăng thuốc có an toàn không?', 'Is it safe to raise a dose yourself?')]
            ],
            q('Bà nên hỏi bác sĩ về giờ uống, và đừng tự ngưng hay tự tăng thuốc. Viên sắt rất độc với trẻ nhỏ: cất thật cao.', 'She should ask the doctor about timing, and not stop or raise the dose herself. Iron tablets are very poisonous to small children: keep them out of reach.'),
            { svg: figA1, alt: q('Chén trà và viên thuốc.', 'A cup of tea and a tablet.') }),
          mc('c11tp-a2', 'connect',
            q('Quả chuối rơi xuống sàn. Lát sau, đúng chỗ bị va thâm nâu, chỗ khác vẫn vàng. Giống điều gì trong bài?', 'A banana falls on the floor. Soon the bruised spot is brown while the rest is still yellow. What in the lesson is this like?'),
            [
              [q('Hấp nóng lá trà vừa hái', 'Steaming fresh tea leaves'), q('Hấp nóng làm lá nâu hay giữ lá xanh?', 'Does steaming brown a leaf or keep it green?')],
              [q('Trà làm miệng khô chát', 'Tea drying the mouth'), q('Chỗ va của quả chuối có liên quan tới nước bọt không?', 'Is saliva involved in the bruise?')],
              [q('Trà giữ chặt sắt', 'Tea holding on to iron'), q('Ở đây có thêm sắt vào không?', 'Was any iron added here?')],
              [q('Lá bị vò dập, enzyme và polyphenol tràn vào nhau', 'Rolling bruises the leaf, and enzyme and polyphenol spill together'), q('Vỡ chỗ nào thì nâu chỗ ấy.', 'It browns just where it is broken.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chuối thâm thì mình tiếc, còn lá trà nâu lại là điều người thợ muốn.', 'The picture breaks at one point: a brown banana is a pity, while brown leaves are just what the tea maker wants.'),
            { svg: figA2, alt: q('Quả chuối có một chỗ thâm.', 'A banana with a bruise.') }),
          {
            id: 'c11tp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con khoe gói “trà xanh cô đặc giảm cân” mua trên mạng: uống thay bữa tối, 7 ngày giảm 4 kg. Bạn nói: “Trà thôi mà, thiên nhiên hết.” Con nói gì?', 'A friend shows you “concentrated green tea for slimming”, bought online: drink it in place of dinner and lose 4 kg in 7 days. “It is just tea, all natural,” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Gói trà giảm cân.', 'A packet of slimming tea.') },
            points: [
              q('Phân biệt: chén trà thường khác với chiết xuất cô đặc.', 'Tell them apart: a normal cup of tea is not a concentrated extract.'),
              q('Nói nguy hiểm: loại cô đặc có thể hại gan; hàng mạng từng bị trộn chất cấm.', 'The danger: extracts can harm the liver; online ones have held banned drugs.'),
              q('Đề nghị: ngưng uống, đừng bỏ bữa, kể với ba mẹ hoặc bác sĩ.', 'Suggest: stop, do not skip meals, tell a parent or a doctor.')
            ],
            model: q('Chén trà thường thì được, chứ loại cô đặc này khác hẳn. Có người uống mà hư gan, nhất là khi nhịn ăn. Nhiều gói giảm cân trên mạng còn bị phát hiện trộn chất cấm hại tim. Bạn ngưng uống đi, tối cứ ăn cơm. Mình đi cùng bạn nói với ba mẹ nha. Bạn lo về cân nặng thì hỏi bác sĩ.', 'An ordinary cup of tea is fine, but this concentrate is something else. Some people’s livers were badly hurt by it, above all when they were not eating. Slimming packets sold online have also been found to hide a banned drug that harms the heart. Please stop, and have your dinner. I will come with you to tell your parents. If weight worries you, a doctor can help.'),
            explain: q('Uống rồi mà vàng da, vàng mắt, nước tiểu sẫm, đau bụng, tim đập loạn hay ngất: đi bệnh viện ngay và mang theo gói ấy.', 'If yellow skin or eyes, dark urine, belly pain, a racing heart or fainting follow, go to hospital at once and take the packet along.')
          }
        ],
        mission: q('Nhờ người lớn rót một ly nước nóng, con rót một ly nước lạnh. Thả vào mỗi ly một túi trà giống nhau, đừng khuấy. Đoán trước: ly nào đổi màu trước, ly kia chậm hơn mấy phút? Xem đồng hồ rồi so.', 'Ask an adult to pour a glass of hot water and pour a cold one yourself. Drop the same kind of tea bag in each and do not stir. Guess first: which colours first, and how many minutes later is the other? Time it and compare.')
      },
      review: {
        cards: [
          { id: 'c11tp-r1', front: q('Màu nâu đỏ của trà đen từ đâu?', 'Where does black tea get its colour?'), back: q('Catechin bị oxi hoá và nối lại.', 'Catechins oxidise and join up.') },
          { id: 'c11tp-r2', front: q('Ba thứ nào phải gặp nhau?', 'Which three things must meet?'), back: q('Catechin, enzyme và oxygen.', 'Catechins, the enzyme and oxygen.') },
          { id: 'c11tp-r3', front: q('Vì sao trà xanh giữ màu?', 'Why does green tea keep its colour?'), back: q('Hấp hay sao nóng làm enzyme ngưng.', 'Steaming or pan-heating stops the enzyme.') },
          { id: 'c11tp-r4', front: q('Vì sao trà chát?', 'Why does tea dry the mouth?'), back: q('Polyphenol bám vào protein nước bọt.', 'Polyphenols cling to proteins in saliva.') },
          { id: 'c11tp-r5', front: q('Vì sao đừng uống trà ngay trong bữa ăn?', 'Why not drink tea with a meal?'), back: q('Nó giữ sắt, cơ thể nhận ít hơn.', 'It holds on to iron, so you take in less.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
