/* Lesson: p12-transformer — Máy biến áp, dòng điện xoáy, truyền tải điện (Vật lí 12, Chương III, Bài 18). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-transformer/coil-lab'].model, D = M.draw;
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
  function core(x, y) { return '<path d="M' + (x - 50) + ',' + (y - 40) + ' H' + (x + 50) + ' V' + (y + 40) + ' H' + (x - 50) + ' Z M' + (x - 32) + ',' + (y - 24) + ' V' + (y + 24) + ' H' + (x + 32) + ' V' + (y - 24) + ' Z" fill="#94a3b8" fill-rule="evenodd" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function turns(x, y, n, c) { var s = '', i; for (i = 0; i < n; i += 1) { var v = y + (i - (n - 1) / 2) * 9; s += path('M' + (x - 14) + ',' + (v + 2) + ' L' + (x + 14) + ',' + (v - 2), c, 4); } return s; }
  function trafo(x, y, a, b) { return core(x, y) + turns(x - 41, y, a, '#b45309') + turns(x + 41, y, b, '#0f766e'); }
  function ac(x, y, h) { return path('M' + (x - 20) + ',' + y + ' Q' + (x - 10) + ',' + (y - 2 * h) + ' ' + x + ',' + y + ' Q' + (x + 10) + ',' + (y + 2 * h) + ' ' + (x + 20) + ',' + y, RED, 5); }
  function cell(x, y) { return path('M' + (x - 7) + ',' + (y - 22) + ' V' + (y + 22) + ' M' + (x + 7) + ',' + (y - 11) + ' V' + (y + 11), INK, 5); }
  function pan(x, y, c) { return tile(x - 36, y - 30, 72, 34, c || '#94a3b8') + path('M' + (x + 38) + ',' + (y - 18) + ' H' + (x + 62), INK, 7); }
  function hob(x, y) { return tile(x - 58, y, 116, 12, '#1e293b') + [-36, -12, 12, 36].map(function (d) { return dot(x + d, y + 24, 6, '#b45309'); }).join(''); }
  function pylon(x, y) { return path('M' + (x - 16) + ',' + (y + 44) + ' L' + x + ',' + (y - 40) + ' L' + (x + 16) + ',' + (y + 44) + ' M' + (x - 24) + ',' + (y - 22) + ' H' + (x + 24), '#475569', 5); }
  function swirl(x, y) { return path('M' + (x - 22) + ',' + y + ' Q' + (x - 22) + ',' + (y - 13) + ' ' + x + ',' + (y - 13) + ' Q' + (x + 22) + ',' + (y - 13) + ' ' + (x + 22) + ',' + y + ' Q' + (x + 22) + ',' + (y + 13) + ' ' + x + ',' + (y + 13) + ' Q' + (x - 22) + ',' + (y + 13) + ' ' + (x - 22) + ',' + y, RED, 5); }
  function guitar(x, y) { return dot(x, y + 14, 26, '#f59e0b') + dot(x + 4, y - 16, 18, '#f59e0b') + tile(x - 12, y + 10, 24, 10, '#1e293b') + path('M' + (x + 22) + ',' + (y - 14) + ' H' + (x + 92), '#7c2d12', 9); }

  var figHook = card(pan(78, 58) + hob(78, 72) + path('M20,68 H136', '#f8fafc', 5) + sep(172) + tile(196, 40, 52, 60, '#f8fafc') + path('M206,56 H238 M206,70 H238 M206,84 H228', '#94a3b8', 4) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTrafo = card(ac(44, 62, 20) + go(76, 62, 104, 62, INK) + trafo(182, 62, 4, 7) + go(260, 62, 288, 62, INK) + ac(330, 62, 32), 124);
  var figRatio = card(trafo(78, 62, 3, 6) + sep(156) + big(276, 74, 'U₂/U₁ = N₂/N₁', INK, 27), 124);
  var figPower = card(big(98, 58, 'U ×10', RED, 34) + big(98, 102, 'I :10', BLUE, 34) + sep(190) + big(294, 74, 'U₁I₁ = U₂I₂', INK, 26), 126);

  /* learning part 2 */
  var figEddy = card(pan(78, 52, '#cbd5e1') + hob(78, 68) + sep(174) + tile(196, 24, 80, 76, '#cbd5e1') + swirl(236, 62) + sep(296) + fire(346, 72, 1), 126);
  var figLoss = card(pylon(48, 62) + pylon(164, 62) + path('M48,40 Q106,60 164,40', INK, 4) + sep(210) + big(306, 77, 'P = I²R', INK, 40), 126);
  var figLine = card(tile(20, 40, 44, 52, '#94a3b8') + go(72, 66, 98, 66, INK) + trafo(156, 62, 3, 7) + pylon(238, 62) + trafo(320, 62, 7, 3), 126);

  /* learning part 3 */
  var figGuitar = card(guitar(56, 62) + sep(176) + turns(222, 62, 6, '#b45309') + go(248, 62, 288, 62, INK) + '<path d="M304,46 H322 L348,22 V102 L322,78 H304 Z" fill="#475569"/>', 124);
  var figGate = card(path('M34,108 V20 H110 V108', '#475569', 9) + kid(72, 44, 1) + sep(140) + tile(166, 28, 64, 34, '#1e293b') + tile(158, 82, 80, 14, '#64748b') + path('M178,68 V76 M198,68 V76 M218,68 V76', RED, 4) + sep(262) + swirl(326, 62), 124);

  /* questions */
  var figC1 = card(pan(84, 42, '#e2e8f0') + tile(44, 52, 80, 9, '#475569') + hob(84, 72) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(big(62, 76, '×10', RED, 38) + trafo(182, 62, 2, 8) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(cell(40, 62) + path('M56,62 H84', INK, 5) + trafo(158, 62, 2, 8) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(guitar(60, 62) + path('M176,44 H250', '#94a3b8', 3) + path('M176,82 H250', '#f0abfc', 7) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(pylon(48, 62) + path('M72,40 H176', INK, 4) + tile(188, 58, 60, 44, '#fef3c7') + '<path d="M178,58 L218,26 L258,58 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(tile(22, 36, 54, 54, '#f8fafc') + path('M4,52 H20 M4,74 H20', INK, 5).replace(/M4/g, 'M8') + sep(98) + trafo(172, 62, 8, 2) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(pylon(48, 62) + pylon(148, 62) + pylon(248, 62) + path('M48,40 Q98,60 148,40 Q198,60 248,40', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(36, 40, 56, 56, '#f8fafc') + path('M14,56 H34 M14,78 H34', INK, 5) + [[118, 74], [144, 50], [176, 32]].map(function (p) { return dot(p[0], p[1], 14, '#94a3b8'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(tile(20, 40, 86, 44, '#86efac') + go(118, 62, 148, 62, INK) + [24, 42, 60, 78].map(function (y) { return tile(162, y, 60, 24, '#fde68a'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(pan(74, 52) + hob(74, 68) + man(186) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(trafo(78, 62, 3, 6) + sep(156) + big(276, 74, 'U₂/U₁ = N₂/N₁', INK, 27), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-transformer',
    version: 1,
    minutes: 45,
    summary: q('Một cuộn dây có dòng xoay chiều, đặt gần một vật kim loại. Từ đó mà có bếp từ, máy biến áp, guitar điện và cả đường dây 500 kV.', 'One coil with alternating current, placed near some metal. Out of that come induction hobs, transformers, electric guitars and even 500 kV lines.'),
    terms: [q('máy biến áp', 'transformer'), q('dòng điện xoáy', 'eddy current'), q('truyền tải điện', 'power transmission')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 18: Ứng dụng cảm ứng điện từ', 'Grade 12 physics: uses of induction (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yjwuDaMF54A' },
      { kind: 'video', lang: 'en', source: 'AK Knowledge', verified: '2026-12-27', title: q('Máy biến áp hoạt động thế nào (tiếng Anh)', 'How a Transformer Works'), url: 'https://www.youtube.com/watch?v=KZ1s-keMRyQ' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ lót một tờ giấy giữa nồi và mặt bếp từ rồi nấu mì. Nước sôi sùng sục mà tờ giấy không cháy, mặt kính chỗ không có nồi vẫn mát.', 'Mum puts a sheet of paper between the pot and the induction hob and cooks noodles. The water boils hard, yet the paper does not burn, and the bare glass stays cool.'),
        prompt: q('Nhiệt sinh ra ở đâu?', 'Where is the heat made?'),
        figure: { svg: figHook, alt: q('Nồi trên bếp từ, có tờ giấy lót.', 'A pot on an induction hob with paper between.') },
        options: [
          { text: q('Ở dây nung đỏ dưới mặt kính', 'In a glowing wire under the glass') },
          { text: q('Ngay trong đáy nồi', 'Right in the base of the pot') },
          { text: q('Ở lớp không khí dưới nồi', 'In the air under the pot') }
        ],
        answer: 2,
        reveal: q('Dưới mặt kính là một cuộn dây có dòng đổi chiều hàng chục nghìn lần mỗi giây. Từ trường xuyên qua giấy, qua kính, rồi làm sinh dòng điện chạy vòng trong đáy nồi. Chính đáy nồi nóng lên. Con đừng tự thử với giấy: nồi khô quá nóng thì giấy vẫn cháy.', 'Under the glass is a coil whose current flips tens of thousands of times a second. Its field passes through paper and glass and drives currents round inside the pot base. The base itself heats up. Do not try the paper yourself: under a dry, overheated pot it can still burn.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-transformer/coil-lab',
        tasks: [
          { id: 'p12tf-t1', auto: true, text: q('Mở Đầu ra bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What comes out. Get 4 cases right on the first guess.') },
          { id: 'p12tf-t2', auto: true, text: q('Mở Đỡ hao mấy lần. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much is saved. Get 4 cases right on the first guess.') },
          { id: 'p12tf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: lấy nam châm tủ lạnh thử đáy các nồi trong nhà. Mấy cái hút, tức là dùng được bếp từ?', 'Answer for yourself, then tick: test your pot bases with a fridge magnet. How many attract it, and so suit an induction hob?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Máy biến áp', 'The transformer'), items: [
              { svg: figTrafo, alt: q('Điện xoay chiều vào, lõi sắt, điện áp cao hơn ra.', 'AC in, an iron core, a higher voltage out.'), text: q('Hai cuộn dây quấn chung **lõi sắt**. Dòng xoay chiều ở cuộn này làm từ thông đổi, cuộn kia **sinh ra điện áp**.', 'Two coils share an **iron core**. Alternating current in one changes the flux, and the other **gains a voltage**.') },
              { svg: figRatio, alt: q('Công thức tỉ số vòng dây.', 'The turns-ratio formula.'), text: q('Điện áp tỉ lệ với số vòng: **U₂/U₁ = N₂/N₁**. Nhiều vòng hơn là **tăng áp**, ít vòng hơn là **hạ áp**.', 'Voltage goes with turns: **U₂/U₁ = N₂/N₁**. More turns **step up**, fewer turns **step down**.') },
              { svg: figPower, alt: q('Áp nhân 10, dòng chia 10.', 'Voltage times 10, current over 10.'), text: q('Công suất vào và ra gần bằng nhau: **U₁I₁ = U₂I₂**. Áp tăng 10 lần thì dòng **giảm 10 lần**.', 'Power in and out are nearly equal: **U₁I₁ = U₂I₂**. Voltage up 10 times, current **down 10 times**.') }
          ] },
          { type: 'check', question: mc('p12tf-c1', 'predict',
            q('Nồi nhôm đặt lên bếp từ thường thì bếp báo lỗi. Con lót một tấm sắt mỏng xuống dưới nồi rồi bật lại. Nước trong nồi thế nào?', 'An aluminium pot makes an ordinary induction hob show an error. You slide a thin iron plate under it and switch on. What happens to the water?'),
            [
              [q('Vẫn lạnh, vì nồi vẫn là nhôm', 'Still cold, as the pot is still aluminium'), q('Tấm sắt có nhận được từ trường của bếp không?', 'Does the iron plate receive the hob’s field?')],
              [q('Nước nóng, nhờ tấm sắt nóng lên', 'It heats, because the plate gets hot'), q('Tấm sắt thành cái bếp nhỏ, truyền nhiệt sang nồi.', 'The plate becomes a small stove and passes heat to the pot.'), true],
              [q('Nước lạnh đi vì sắt hút hết nhiệt', 'It cools, as iron takes the heat away'), q('Sắt lấy nhiệt từ đâu ra để mà hút?', 'Where would the iron be taking heat from?')],
              [q('Nồi nhôm bị hút dính xuống bếp', 'The pot gets stuck down on the hob'), q('Nam châm có hút nhôm không?', 'Does a magnet pull aluminium?')]
            ],
            q('Người ta bán sẵn đĩa lót như vậy. Tiện nhưng chậm và tốn điện hơn, vì nhiệt phải đi thêm một chặng.', 'Such plates are sold in shops. Handy, but slower and more wasteful, since heat has one more stage to cross.'),
            { svg: figC1, alt: q('Nồi nhôm, tấm lót và bếp từ.', 'An aluminium pot, a plate and a hob.') }) },
          { type: 'chain', title: q('Hai việc lớn', 'Two big jobs'), items: [
              { svg: figEddy, alt: q('Nồi trên bếp; dòng xoáy; nhiệt.', 'A pot on a hob; swirling current; heat.'), text: q('Từ trường đổi qua khối kim loại sinh **dòng điện xoáy** (dòng Foucault), làm kim loại **nóng lên**.', 'A changing field through solid metal drives **eddy currents** (Foucault currents), which **heat the metal**.') },
              { svg: figLoss, alt: q('Đường dây và công thức hao phí.', 'A line and the loss formula.'), text: q('Dây tải điện nào cũng nóng, hao phí **P = I²R**. Dòng **nhỏ đi** thì hao phí **giảm rất nhanh**.', 'Every power line warms up, losing **P = I²R**. A **smaller** current cuts the loss **very fast**.') },
              { svg: figLine, alt: q('Nhà máy, tăng áp, đường dây, hạ áp.', 'Power station, step-up, line, step-down.'), text: q('Vì vậy điện được **tăng áp** trước khi đi xa, rồi **hạ áp** dần khi về gần nhà.', 'So electricity is **stepped up** before its long trip, then **stepped down** in stages near homes.') }
          ] },
          { type: 'check', question: mc('p12tf-c2', 'explain',
            q('Một máy biến áp nâng điện áp lên gấp 10. Vì sao nó không hề tạo thêm năng lượng?', 'A transformer raises the voltage 10 times over. Why does it create no extra energy at all?'),
            [
              [q('Vì năng lượng thêm lấy từ lõi sắt', 'The extra is taken out of the iron'), q('Lõi sắt có mòn hay nguội dần đi không?', 'Does the iron wear away or grow cold?')],
              [q('Vì điện áp không dính tới năng lượng', 'Voltage has no link with energy'), q('Công suất tính bằng gì nhân với gì?', 'Power is what times what?')],
              [q('Vì dòng điện ra nhỏ đi chừng ấy lần', 'The output current shrinks just as much'), q('Tích của điện áp và dòng điện giữ nguyên.', 'Voltage times current stays the same.'), true],
              [q('Vì nó chỉ chạy một lúc rồi phải nghỉ', 'It runs a while and then has to rest'), q('Trạm biến áp đầu ngõ có nghỉ buổi nào không?', 'Does the one on your street ever take a break?')]
            ],
            q('Máy thật còn mất chừng vài phần trăm thành nhiệt, nên trạm biến áp lớn có cánh tản nhiệt và dầu làm mát.', 'Real ones even lose a few percent as heat, so large ones have cooling fins and oil.'),
            { svg: figC2, alt: q('Máy biến áp với chữ nhân 10.', 'A transformer with a times 10 sign.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figGuitar, alt: q('Guitar điện, cuộn dây, loa.', 'An electric guitar, a coil, a speaker.'), text: q('**Guitar điện**: dây thép rung trên nam châm, từ thông rung theo, cuộn dây đưa tín hiệu ra **loa**.', '**Electric guitar**: steel strings shake over a magnet, the flux shakes too, and a coil feeds the **speaker**.') },
              { svg: figGate, alt: q('Cổng an ninh, sạc không dây, dòng xoáy.', 'A security gate, a wireless charger, a swirl.'), text: q('**Cổng dò kim loại** nhận ra dòng xoáy trong chìa khoá. **Sạc không dây** là hai cuộn dây đặt sát nhau.', '**Metal detectors** sense eddy currents in your keys. A **wireless charger** is two coils set close together.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Các công thức ở đây coi máy biến áp là lí tưởng. Máy thật hao khoảng 1 đến 5 phần trăm.', 'The formulas here treat the transformer as ideal. Real ones lose about 1 to 5 percent.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Máy biến áp và công thức vòng dây.', 'A transformer and the turns formula.') },
        keyPoints: [
          { svg: figTrafo, alt: q('Hai cuộn, một lõi.', 'Two coils, one core.'), text: q('Máy biến áp chỉ chạy với điện xoay chiều.', 'A transformer works with alternating current alone.') },
          { svg: figEddy, alt: q('Dòng xoáy sinh nhiệt.', 'Eddy currents make heat.'), text: q('Bếp từ làm nóng ngay đáy nồi bằng dòng điện xoáy.', 'An induction hob heats the pot base itself with eddy currents.') },
          { svg: figLoss, alt: q('Hao phí trên dây.', 'Loss in the line.'), text: q('Tăng áp để giảm dòng, nhờ đó giảm hao phí I²R.', 'Step up to cut the current, and with it the I²R loss.') }
        ],
        links: [
          { lesson: 'p12-ac', note: q('Điện xoay chiều đổi chiều liên tục.', 'Alternating current keeps reversing.') }
        ]
      },
      practice: {
        questions: [
          mc('p12tf-p1', 'find-error',
            q('Phong nối pin 1,5 V vào cuộn 100 vòng, mong cuộn 1000 vòng cho ra 15 V để thắp đèn mãi. Đèn không sáng. Phong quên điều gì?', 'Phong joins a 1.5 V battery to a 100-turn coil and hopes the 1000-turn coil gives 15 V to run a lamp for good. The lamp stays dark. What was forgotten?'),
            [
              [q('Đèn phải nối vào cả hai cuộn dây', 'A lamp must be joined to both coils'), q('Trong máy biến áp, đèn nối với cuộn nào?', 'Which coil does a lamp join in a transformer?')],
              [q('Cuộn ra phải ít vòng hơn cuộn vào', 'The output coil needs fewer turns'), q('Muốn tăng điện áp thì cuộn nào nhiều vòng hơn?', 'To raise the voltage, which coil has more turns?')],
              [q('Lõi phải làm bằng đồng cho dẫn điện', 'The core must be copper to conduct'), q('Lõi dùng để dẫn điện hay dẫn từ thông?', 'Is the core there to carry current or flux?')],
              [q('Pin cho dòng không đổi theo thời gian', 'A battery’s current does not vary'), q('Từ thông đứng yên nên cuộn kia không có gì.', 'The flux stands still, so the other coil gets nothing.'), true]
            ],
            q('Muốn dùng pin thì phải bật tắt dòng thật nhanh. Mạch trong cục sạc và vợt muỗi làm đúng việc đó.', 'With a battery you must switch the current on and off very fast. Chargers and bug-zapper rackets do just that.'),
            { svg: figP1, alt: q('Pin nối vào máy biến áp.', 'A battery joined to a transformer.') }),
          mc('p12tf-p2', 'what-if',
            q('Dưới dây đàn guitar điện có nam châm quấn dây đồng. Con thay dây đàn thép bằng dây nylon rồi gảy. Loa kêu thế nào?', 'Under an electric guitar’s strings sits a magnet wound with copper wire. You swap the steel strings for nylon and pluck. What does the speaker do?'),
            [
              [q('Kêu to hơn vì nylon nhẹ hơn thép', 'It is louder, as nylon is lighter'), q('Nylon có làm từ trường của nam châm đổi không?', 'Does nylon alter the magnet’s field?')],
              [q('Kêu như cũ vì dây vẫn rung đều', 'It is the same, as strings still shake'), q('Cuộn dây cảm nhận sự rung bằng cách nào?', 'How does the coil sense the shaking?')],
              [q('Gần như im, vì từ thông không đổi', 'It is near silent, as flux is steady'), q('Nylon không nhiễm từ, rung mấy cũng vô ích.', 'Nylon is not magnetised, so shaking does nothing.'), true],
              [q('Kêu rè rè vì nylon bị nhiễm điện', 'It buzzes, as nylon gets charged'), q('Loa lấy tín hiệu từ dây đàn hay từ cuộn dây?', 'Does the speaker take its signal from string or coil?')]
            ],
            q('Guitar dây nylon muốn ra loa phải dùng micro hoặc cảm biến áp lực gắn ở ngựa đàn.', 'A nylon-string guitar needs a microphone or a pressure sensor at the bridge to reach a speaker.'),
            { svg: figP2, alt: q('Đàn guitar và hai loại dây.', 'A guitar and two kinds of string.') }),
          mc('p12tf-p3', 'explain',
            q('Điện áp cao thì đỡ hao trên đường dây. Vậy sao không đưa thẳng 500 kV vào tới ổ cắm trong nhà?', 'High voltage wastes less in the lines. So why not bring 500 kV straight to the sockets at home?'),
            [
              [q('Vì dòng điện sẽ chạy quá chậm', 'The current would run too slowly'), q('Điện áp cao làm điện chậm đi sao?', 'Does higher voltage slow it down?')],
              [q('Vì điện phóng qua cả không khí', 'It would leap even through air'), q('Ở 500 kV, đứng cách vài mét vẫn chưa chắc an toàn.', 'At 500 kV even a few metres away may not be safe.'), true],
              [q('Vì nhà mình ở xa nhà máy điện', 'Homes are far from power stations'), q('Ở xa thì càng cần điện áp cao hay thấp?', 'Does distance call for higher or lower voltage?')],
              [q('Vì nó làm đồng hồ điện quay lùi', 'It makes the meter turn backwards'), q('Đồng hồ đo điện năng, có liên quan gì không?', 'A meter counts energy. Is there any link?')]
            ],
            q('Vì vậy trạm hạ áp đặt gần khu dân cư, và ai cũng phải tránh xa hàng rào của trạm.', 'So step-down stations sit near homes, and everyone must keep well away from their fences.'),
            { svg: figP3, alt: q('Cột điện cao thế nối thẳng vào nhà.', 'A high-voltage pylon wired straight into a house.') }),
          {
            id: 'p12tf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cục sạc đời cũ có máy biến áp: cuộn vào 1100 vòng cắm điện 220 V, cuộn ra 45 vòng. Điện áp đầu ra là bao nhiêu vôn?', 'An old-style charger holds a transformer: 1100 turns on the 220 V side and 45 turns on the output. What is the output voltage?'),
            figure: { svg: figP4, alt: q('Cục sạc và máy biến áp bên trong.', 'A charger and the transformer inside.') },
            answer: 9, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 5, feedback: q('Đó là số vòng cho mỗi vôn. Cuộn ra 45 vòng thì được mấy vôn?', 'That is turns per volt. How many volts do 45 turns give?') },
              { value: 225, feedback: q('Cuộn ra ít vòng hơn hẳn, sao điện áp lại cao hơn?', 'The output has far fewer turns, so why more volts?') }
            ],
            wrongFeedback: q('Mỗi vôn ứng với bao nhiêu vòng dây?', 'How many turns go with each volt?'),
            hint: q('1100 : 220 rồi lấy 45 chia cho số đó.', '1100 : 220, then divide 45 by that.'),
            explain: q('1100 : 220 = 5 vòng mỗi vôn, 45 : 5 = 9 V. Cục sạc đời mới đổi điện rất nhanh nên biến áp bé xíu.', '1100 : 220 = 5 turns per volt, 45 : 5 = 9 V. New chargers switch very fast, so their transformers are tiny.')
          },
          {
            id: 'p12tf-p5', type: 'order', kind: 'predict',
            prompt: q('Con bấm nút bếp từ để nấu canh. Xếp thứ tự những việc xảy ra.', 'You switch on an induction hob to cook soup. Put what happens in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dòng xoay chiều chạy trong cuộn dây dưới mặt kính', 'Alternating current runs in the coil under the glass') },
              { text: q('Từ trường xuyên qua đáy nồi đổi rất nhanh', 'The field through the pot base changes very fast') },
              { text: q('Dòng điện xoáy chạy trong đáy nồi', 'Swirling currents run in the pot base') },
              { text: q('Đáy nồi nóng lên rồi làm nóng canh', 'The base heats up, then heats the soup') }
            ],
            wrongFeedback: q('Cái gì có trước: từ trường hay dòng điện trong đáy nồi?', 'Which comes first: the field or the current in the base?'),
            hint: q('Cuộn dây, từ trường, dòng trong nồi, nhiệt.', 'Coil, field, current in the pot, heat.'),
            explain: q('Mặt kính nóng là do nồi truyền ngược xuống. Nấu xong đừng chạm tay vào.', 'The glass gets hot from the pot above it. Do not touch it after cooking.')
          },
          mc('p12tf-p6', 'compute',
            q('Một xã nhận điện qua đường dây có điện trở 5 Ω. Dòng điện trên dây là 40 A. Mỗi giây đường dây toả ra bao nhiêu nhiệt, tính theo công suất?', 'A village is fed by a line with a resistance of 5 Ω. The current in it is 40 A. At what power does the line give off heat?'),
            [
              [q('8 kW', '8 kW'), q('40 × 40 × 5 = 8000 W.', '40 × 40 × 5 = 8000 W.'), true],
              [q('200 W', '200 W'), q('Con mới nhân dòng với điện trở. Đó là vôn hay oát?', 'You multiplied current by resistance. Volts or watts?')],
              [q('16 kW', '16 kW'), q('Kiểm lại phép nhân với điện trở nhé.', 'Check how you multiplied by the resistance.')],
              [q('1 kW', '1 kW'), q('Con bình phương nhầm số nào?', 'Which number did you square by mistake?')]
            ],
            q('8 kW đủ chạy cả chục máy lạnh nhỏ, mà chỉ để làm nóng dây. Vì vậy phải nâng điện áp để hạ dòng.', '8 kW could run about ten small coolers, and here it just warms wire. Hence the voltage is raised to cut the current.'),
            { svg: figP6, alt: q('Đường dây trên ba cột điện.', 'A line across three pylons.') })
        ]
      },
      apply: {
        intro: q('Cục sạc khét, đổi tiền lẻ, và nỗi lo của bà.', 'A burning charger, small change, and Grandma’s worry.'),
        questions: [
          mc('p12tf-a1', 'real-world',
            q('Cục sạc mua ngoài chợ kêu xẹt xẹt, bốc mùi khét, vỏ phồng lên. Con làm gì?', 'A charger from a street stall crackles, smells of burning, and its case swells. What do you do?'),
            [
              [q('Báo người lớn, ngắt điện, bỏ hẳn cục sạc', 'Tell an adult, cut the power, throw it out'), q('Lớp cách điện hỏng thì 220 V có thể ra tới dây sạc.', 'Once the insulation fails, 220 V can reach the cable.'), true],
              [q('Sạc nốt cho đầy pin rồi mới rút ra', 'Let the battery fill up first, then unplug it'), q('Đang có mùi khét, chờ thêm thì chuyện gì có thể xảy ra?', 'It smells of burning. What could waiting lead to?')],
              [q('Quấn thêm băng keo quanh vỏ rồi dùng tiếp', 'Wrap some tape round the case and keep using it'), q('Băng keo có sửa được phần bên trong không?', 'Does tape mend what is inside?')],
              [q('Lấy khăn ướt đắp lên cho nó nguội bớt', 'Lay a wet cloth over it until it cools down'), q('Nước gặp điện 220 V thì sao?', 'What happens when water meets 220 V?')]
            ],
            q('Sạc tốt có cuộn vào và cuộn ra tách hẳn nhau, nên dây sạc an toàn khi chạm. Đồ quá rẻ hay bỏ bớt phần này.', 'A good charger keeps its two coils fully apart, so the cable is safe to touch. Very cheap ones often skimp on this.'),
            { svg: figA1, alt: q('Cục sạc bốc khói.', 'A charger giving off smoke.') }),
          mc('p12tf-a2', 'connect',
            q('Con đổi một tờ 200 nghìn lấy mười tờ 20 nghìn. Tờ tiền nhỏ đi, số tờ nhiều lên, tổng vẫn vậy. Giống điều gì trong bài?', 'You change one 200-thousand note into ten 20-thousand notes. Each note is worth less, there are more of them, and the total is the same. What here is like that?'),
            [
              [q('Bếp làm nóng đáy nồi', 'A hob heats the pot base'), q('Tiền có biến thành thứ khác như điện thành nhiệt không?', 'Does the money turn into something else, as here?')],
              [q('Pin không chạy được máy', 'A battery cannot run it'), q('Ví dụ có thứ gì bị kẹt, không hoạt động không?', 'Is anything stuck or not working in the example?')],
              [q('Lá thép ngăn dòng xoáy', 'Thin sheets stop swirls'), q('Ví dụ có vật gì chặn đường không?', 'Is anything blocking a path?')],
              [q('Hạ áp thì dòng tăng lên', 'Fewer volts give more amps'), q('Tích của hai thứ giữ nguyên.', 'The product of the two is unchanged.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đổi tiền không mất đồng nào, còn máy biến áp thật luôn hao một ít thành nhiệt.', 'The picture breaks at one point: changing money costs nothing, while a real transformer always loses a little as heat.'),
            { svg: figA2, alt: q('Một tờ tiền lớn đổi ra nhiều tờ nhỏ.', 'One large note changed into many small ones.') }),
          {
            id: 'p12tf-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nội không dám dùng bếp từ vì nghe nói nó “phát phóng xạ như chụp X-quang”. Con giải thích cho bà thế nào?', 'Grandma will not use an induction hob because she heard it “gives off radiation like an X-ray”. How do you explain it to her?'),
            figure: { svg: figA3, alt: q('Bếp từ và một người lớn tuổi.', 'An induction hob and an older person.') },
            points: [
              q('Bếp chỉ tạo từ trường đổi chiều, không có tia X.', 'The hob makes just a changing magnetic field, no X-rays.'),
              q('Từ trường đó yếu đi rất nhanh khi ra xa bếp.', 'That field weakens very fast away from the hob.'),
              q('Ai mang máy tạo nhịp tim thì hỏi bác sĩ trước.', 'Anyone with a pacemaker should ask a doctor first.')
            ],
            model: q('Bà ơi, bếp từ chỉ có cuộn dây tạo từ trường đổi chiều thật nhanh, làm đáy nồi nóng lên. Nó không phát tia X, tắt bếp là hết. Ra xa vài gang tay thì từ trường yếu hẳn. Bà dùng nồi vừa vùng nấu là được. Nếu bà có máy tạo nhịp tim thì mình hỏi bác sĩ trước.', 'Grandma, the hob has just a coil whose field flips very fast and heats the pot base. It gives no X-rays, and stops when switched off. A few hand-widths away the field is weak. Use a pot that covers the cooking zone. If you have a pacemaker, we will ask your doctor first.'),
            explain: q('Bếp từ còn đỡ khói và lửa hở so với bếp ga. Nhưng nồi nước sôi trên bếp nào cũng gây bỏng như nhau.', 'It also has no flame or fumes, unlike gas. But boiling water scalds just the same on any hob.')
          }
        ],
        mission: q('Tìm trong nhà ba thứ có cuộn dây và lõi sắt hay nam châm: quạt, chuông cửa, loa, tủ lạnh… Con đoán xem cái nào dùng máy biến áp?', 'Find three things at home with a coil and an iron core or magnet: a fan, a doorbell, a speaker, a fridge… Which of them do you think use a transformer?')
      },
      review: {
        cards: [
          { id: 'p12tf-r1', front: q('Máy biến áp đổi điện áp theo gì?', 'What sets a transformer’s output voltage?'), back: q('Theo tỉ số số vòng dây hai cuộn.', 'The ratio of turns on its two coils.') },
          { id: 'p12tf-r2', front: q('Vì sao máy biến áp không chạy với pin?', 'Why does a transformer not work on a battery?'), back: q('Dòng không đổi thì từ thông không đổi.', 'A steady current gives a steady flux.') },
          { id: 'p12tf-r3', front: q('Dòng điện xoáy là gì?', 'What is an eddy current?'), back: q('Dòng chạy vòng trong khối kim loại khi từ trường đổi.', 'A current looping inside solid metal as the field changes.') },
          { id: 'p12tf-r4', front: q('Tăng áp 10 lần thì hao phí trên dây giảm mấy lần?', 'Voltage up 10 times: how much less loss?'), back: q('Giảm 100 lần, vì theo bình phương dòng.', '100 times less, as it goes with current squared.') },
          { id: 'p12tf-r5', front: q('Nồi nào dùng được bếp từ?', 'Which pots suit an induction hob?'), back: q('Nồi có đáy hút nam châm.', 'Those whose base attracts a magnet.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
