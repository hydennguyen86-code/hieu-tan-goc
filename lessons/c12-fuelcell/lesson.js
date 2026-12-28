/* Lesson: c12-fuelcell — Pin nhiên liệu hydrogen (Hoá học 12). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-fuelcell/cell-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', EL = '#94a3b8', MB = '#fde68a';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, x2, y, c) { var k = x2 > x1 ? 1 : -1; return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8 * k) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8 * k) + ',' + (y + 7), c, 4); }
  function cell(x) { return rect(x, 34, 15, 68, EL, 2) + rect(x + 15, 34, 12, 68, MB, 1) + rect(x + 27, 34, 15, 68, EL, 2); }
  function bolt(x, y) { return shape('M' + (x + 4) + ',' + (y - 24) + ' L' + (x - 12) + ',' + (y + 4) + ' H' + (x - 1) + ' L' + (x - 6) + ',' + (y + 24) + ' L' + (x + 13) + ',' + (y - 6) + ' H' + (x + 2) + ' Z', '#fde047'); }
  function drop(x, y) { return shape('M' + x + ',' + (y - 22) + ' Q' + (x + 18) + ',' + (y + 2) + ' ' + (x + 11) + ',' + (y + 14) + ' Q' + x + ',' + (y + 24) + ' ' + (x - 11) + ',' + (y + 14) + ' Q' + (x - 18) + ',' + (y + 2) + ' ' + x + ',' + (y - 22) + ' Z', '#93c5fd'); }
  function car(x, y) { return shape('M' + x + ',' + (y + 20) + ' V' + (y + 6) + ' L' + (x + 14) + ',' + (y + 4) + ' L' + (x + 24) + ',' + (y - 10) + ' H' + (x + 48) + ' L' + (x + 58) + ',' + (y + 4) + ' L' + (x + 72) + ',' + (y + 8) + ' V' + (y + 20) + ' Z', '#bfdbfe') + ball(x + 18, y + 21, 8, '#334155') + ball(x + 54, y + 21, 8, '#334155'); }
  function bulb(x, on) { return ball(x, 54, 20, on ? '#fde047' : '#e2e8f0') + rect(x - 9, 75, 18, 17, EL, 2); }
  function tank(x) { return rect(x, 40, 40, 62, '#e2e8f0', 10) + rect(x + 14, 28, 12, 12, EL, 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shape('M84,22 L112,74 Q84,86 56,74 Z', '#e2e8f0') + ball(84, 56, 8, '#93c5fd') + path('M66,86 V100 M84,90 V106 M102,86 V100', ORANGE, 4) + sep(134) + shape('M160,40 H198 L193,98 H165 Z', '#fff') + shape('M162,58 H196 L193,98 H165 Z', '#93c5fd') + sep(222) + big(310, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFeed = centred(arr(48, 78, 68, BL) + cell(88) + arr(170, 140, 68, RD) + sep(190) + bolt(220, 66), 60);
  var figAnode = card(big(64, 76, 'H₂', BL, 26) + arr(98, 119, 68, BL) + cell(126) + path('M133,32 V18 H180', GN, 4) + arr(136, 162, 84, ORANGE) + sep(192) + big(226, 76, 'H⁺', ORANGE, 28) + sep(258) + big(294, 76, 'e⁻', GN, 28), 126);
  var figCathode = centred(cell(52) + arr(132, 102, 68, RD) + big(162, 76, 'O₂', RD, 28) + sep(192) + drop(222, 66), 57);

  /* learning part 2 */
  var figVolt = centred(cell(56) + sep(120) + KL.svg.t(182, 76, '0,7 V', '0.7 V', { size: 30, weight: 800, fill: BL }), 62);
  var figStack = centred(cell(50) + cell(98) + cell(146) + path('M50,68 H42 V18 H196 V68 H188', INK, 3) + sep(212) + bolt(244, 66), 51);
  var figHeat = centred(rect(50, 44, 56, 40, '#fde047', 2) + rect(106, 44, 56, 40, '#fdba74', 2) + sep(182) + bolt(212, 66) + sep(240) + path('M262,92 Q254,78 262,64 Q270,50 262,36 M282,92 Q274,78 282,64 Q290,50 282,36', ORANGE, 5), 32);

  /* learning part 3 */
  var figSource = centred(rect(50, 64, 52, 38, EL, 2) + rect(58, 40, 12, 24, '#64748b', 1) + ball(72, 26, 7, '#cbd5e1') + ball(88, 20, 8, '#cbd5e1') + sep(122) + path('M160,104 V56', INK, 5) + path('M160,56 V24 M160,56 L186,72 M160,56 L134,72', BL, 6) + ball(160, 56, 5, '#fff'), 81);
  var figTank = centred(tank(60) + sep(122) + ball(156, 64, 17, '#fff') + path('M156,64 L166,53', RD, 4) + sep(190) + path('M216,100 Q196,78 214,58 Q218,70 224,66 Q222,42 236,28 Q236,50 248,66 Q258,86 238,100 Z', ORANGE, 4), 44);

  /* questions */
  var figC1 = card(arr(48, 78, 68, BL) + cell(88) + path('M150,68 H176', '#94a3b8', 4) + cross(188, 68, 8) + sep(212) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(cell(52) + sep(112) + rect(130, 20, 18, 88, EL, 2) + rect(148, 20, 14, 88, MB, 1) + rect(162, 20, 18, 88, EL, 2) + sep(200) + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(path('M66,100 Q46,78 64,58 Q68,70 74,66 Q72,42 86,28 Q86,50 98,66 Q108,86 88,100 Z', ORANGE, 4) + sep(126) + bulb(160, true) + sep(194) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(cell(64) + arr(52, 118, 20, GN) + sep(140) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(car(50, 58) + sep(140) + ball(172, 64, 18, '#fff') + path('M172,52 V64 H181', INK, 4) + sep(206) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(cell(50) + cell(98) + path('M150,68 H156 M164,68 H170 M178,68 H184', INK, 5) + sep(204) + big(320, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tank(56) + sep(116) + drop(148, 66) + sep(180) + big(320, 84, '?', RED, 54), 126);
  var figA1 = card(drop(70, 66) + arr(94, 118, 66, INK) + rect(128, 44, 46, 48, '#fca5a5', 4) + ball(151, 68, 11, '#fff') + sep(192) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(path('M50,46 H150 M50,82 H150', BL, 4) + rect(76, 40, 14, 48, '#d6d3d1', 1) + path('M64,104 H172 V24 H112', GN, 4) + path('M120,17 L111,24 L120,31', GN, 4) + sep(192) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(car(66, 58) + sep(156) + drop(186, 66) + sep(218) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(arr(48, 78, 68, BL) + cell(88) + arr(170, 140, 68, RD) + sep(190) + bolt(220, 66) + sep(250) + drop(278, 66) + sep(308) + tick(338, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-fuelcell',
    version: 1,
    minutes: 45,
    summary: q('Pin nhiên liệu ghép hydrogen với oxygen thành nước mà không cần lửa. Electron phải đi vòng qua dây nên ta có điện.', 'A fuel cell joins hydrogen and oxygen into water without a flame. Electrons must go round by wire, which gives us electricity.'),
    terms: [q('pin nhiên liệu', 'fuel cell'), q('màng trao đổi proton', 'proton exchange membrane'), q('chất xúc tác', 'catalyst'), q('hydrogen xanh', 'green hydrogen')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BK Linh', verified: '2026-12-27', title: q('Nguyên lí hoạt động của pin nhiên liệu hydrogen', 'How a hydrogen fuel cell works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ThEW-_Q7EkI' },
      { kind: 'video', lang: 'en', source: 'Enginuity Explained', verified: '2026-12-27', title: q('Pin nhiên liệu hoạt động thế nào (tiếng Anh)', 'Hydrogen fuel cell: how it works'), url: 'https://www.youtube.com/watch?v=bFb5TKVPSiY' }
    ],
    steps: {
      hook: {
        scenario: q('Tàu Apollo bay nhiều ngày tới Mặt Trăng rồi quay về. Chở nước theo thì nặng lắm. Vậy mà phi hành gia vẫn có nước mới để uống mỗi ngày.', 'Apollo flew for days to the Moon and back. Water is very heavy to carry. Yet the astronauts had fresh water to drink every day.'),
        prompt: q('Nước uống ấy từ đâu ra?', 'Where did that water come from?'),
        figure: { svg: figHook, alt: q('Con tàu vũ trụ và một ly nước.', 'A spacecraft and a glass of water.') },
        options: [
          { text: q('Từ băng lấy trên Mặt Trăng', 'From ice dug up on the Moon') },
          { text: q('Từ hơi nước bên ngoài tàu', 'From vapour outside the craft') },
          { text: q('Từ bộ pin phát điện của tàu', 'From the cells that power it') }
        ],
        answer: 2,
        reveal: q('Tàu mang theo hydrogen và oxygen lỏng. Bộ pin nhiên liệu ghép hai chất ấy lại, vừa cho điện chạy máy, vừa tạo ra nước sạch. Phi hành gia uống chính phần nước đó. Dọc đường, nước cứ được làm thêm miễn là tàu còn dùng điện.', 'The craft carried liquid hydrogen and oxygen. Its fuel cells joined the two, giving electricity for the machines and clean water as well. The crew drank that very water. On the way, more was made as long as the craft used power.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-fuelcell/cell-lab',
        tasks: [
          { id: 'c12fc-t1', auto: true, text: q('Mở Việc này ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it happen. Get 4 cases right on the first guess.') },
          { id: 'c12fc-t2', auto: true, text: q('Mở Điện áp đổi sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What of the voltage. Get 4 cases right on the first guess.') },
          { id: 'c12fc-t3', auto: false, text: q('Hỏi người lớn: đổ đầy bình xăng xe máy mất mấy phút, sạc đầy điện thoại mất mấy giờ? Ghi lại hai con số rồi đánh dấu.', 'Ask an adult: how many minutes to fill a motorbike tank, how many hours to charge a phone? Write both down, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai con đường', 'Two roads'), items: [
              { svg: figFeed, alt: q('Hydrogen vào một bên, oxygen vào bên kia.', 'Hydrogen enters one side, oxygen the other.'), text: q('Pin thường chứa sẵn chất, dùng hết là cạn. **Pin nhiên liệu** được **nạp liên tục** hydrogen và oxygen.', 'An ordinary battery holds its stuff inside and runs out. A **fuel cell** is **fed non-stop** with hydrogen and oxygen.') },
              { svg: figAnode, alt: q('Hydrogen tách thành H⁺ và electron.', 'Hydrogen splits into H⁺ and electrons.'), text: q('Ở **cực âm**, H₂ tách thành **H⁺** và **electron**. H⁺ qua **màng**. Electron phải chạy **vòng theo dây**.', 'At the **negative** side H₂ splits into **H⁺** and **electrons**. H⁺ crosses the **membrane**. Electrons must go **round by wire**.') },
              { svg: figCathode, alt: q('Oxygen vào cực dương và nước đi ra.', 'Oxygen enters the positive side; water leaves.'), text: q('Ở **cực dương**, oxygen gặp H⁺ và electron thành **nước**: O₂ + 4H⁺ + 4e⁻ → 2H₂O.', 'At the **positive** side oxygen meets H⁺ and electrons to form **water**: O₂ + 4H⁺ + 4e⁻ → 2H₂O.') }
          ] },
          { type: 'check', question: mc('c12fc-c1', 'predict',
            q('Pin nhiên liệu đang thắp sáng bóng đèn. Con bịt kín ống dẫn không khí, còn bình hydrogen vẫn đầy. Đèn sẽ ra sao?', 'A fuel cell is lighting a bulb. You block the air pipe while the hydrogen tank stays full. What happens to the bulb?'),
            [
              [q('Sáng mạnh hơn, vì không còn gì cản hydrogen', 'It gets brighter, as nothing now holds hydrogen back'), q('Electron chạy tới bên kia rồi thì ai nhận?', 'When electrons reach the far side, who takes them?')],
              [q('Mờ dần rồi tắt, vì electron không còn ai nhận', 'It fades and goes out, with nothing to take the electrons'), q('Phản ứng cần cả hai phía cùng chạy.', 'The reaction needs both sides going at once.'), true],
              [q('Vẫn sáng như cũ cho tới khi hết hydrogen trong bình', 'It stays the same until all the hydrogen in the tank is gone'), q('Chỉ một phía có chất thì phản ứng có trọn vẹn không?', 'Is the reaction complete with just one side fed?')],
              [q('Đổi sang màu xanh lam', 'It turns blue'), q('Pin có làm đổi loại bóng đèn được không?', 'Can a cell change what kind of bulb it is?')]
            ],
            q('Vì vậy xe chạy pin nhiên liệu cần hút không khí liên tục và phải lọc bụi rất kĩ. Bụi và khí bẩn làm hỏng lớp xúc tác bạch kim.', 'So a fuel cell car must draw in air all the time and filter it carefully. Dust and dirty gases spoil the platinum catalyst.'),
            { svg: figC1, alt: q('Pin nhiên liệu có ống không khí bị bịt.', 'A fuel cell with its air pipe blocked.') }) },
          { type: 'chain', title: q('Được bao nhiêu điện', 'How much electricity'), items: [
              { svg: figVolt, alt: q('Một ô cho khoảng 0,7 V.', 'One cell gives about 0.7 V.'), text: q('Tính theo thế điện cực, một ô được **1,23 V**. Khi chạy thật, hao dọc đường nên còn chừng **0,7 V**.', 'Electrode potentials promise **1.23 V** per cell. In real use, losses on the way leave about **0.7 V**.') },
              { svg: figStack, alt: q('Nhiều ô ghép thành chồng.', 'Cells piled into a stack.'), text: q('Người ta **ghép nối tiếp** hàng trăm ô thành một **chồng pin** để có điện áp cao.', 'Hundreds of cells are **joined in a row** into a **stack** to reach a high voltage.') },
              { svg: figHeat, alt: q('Một nửa thành điện, một nửa thành nhiệt.', 'Half becomes electricity, half heat.'), text: q('Khoảng **một nửa** năng lượng thành **điện**, phần còn lại thành **nhiệt**. Động cơ xăng thường được ít hơn.', 'About **half** the energy becomes **electricity** and the rest **heat**. Petrol engines usually manage less.') }
          ] },
          { type: 'check', question: mc('c12fc-c2', 'predict',
            q('Giữ nguyên số ô, nhưng làm mỗi ô rộng gấp đôi. Bộ pin nhiên liệu thay đổi thế nào?', 'Keep the number of cells but make each one twice as wide. How does the fuel cell stack change?'),
            [
              [q('Điện áp gấp đôi, còn dòng điện không đổi', 'The voltage doubles while the current stays as it was'), q('Rộng ra có làm phản ứng mạnh hơn cho từng electron không?', 'Does more width give each electron a bigger push?')],
              [q('Điện áp giảm một nửa, vì khí bị chia ra', 'The voltage halves, as the gas gets shared out'), q('Hai viên pin cùng loại, viên to có ít vôn hơn viên nhỏ không?', 'Does a fat battery have fewer volts than a thin one?')],
              [q('Điện áp gần như cũ, dòng cho ra được lớn hơn', 'About the same voltage, but it can give more current'), q('Nhiều chỗ hơn cho phản ứng, nên mỗi giây nhiều electron hơn.', 'More room for the reaction, so more electrons each second.'), true],
              [q('Không có gì thay đổi, chỉ nặng thêm', 'Nothing changes; it is just heavier'), q('Rộng hơn thì mỗi giây có thêm phân tử phản ứng không?', 'With more area, can more molecules react each second?')]
            ],
            q('Viên pin tiểu và viên pin đại cũng vậy: cùng 1,5 V, nhưng viên to cấp được dòng lớn hơn và dùng lâu hơn.', 'Small and large torch batteries are the same: both 1.5 V, but the big one can give more current and lasts longer.'),
            { svg: figC2, alt: q('Một ô nhỏ và một ô rộng hơn.', 'A small cell and a wider one.') }) },
          { type: 'chain', title: q('Sạch tới đâu', 'How clean is it'), items: [
              { svg: figSource, alt: q('Nhà máy có khói và tuabin gió.', 'A smoking plant and a wind turbine.'), text: q('Hydrogen phải **làm ra**. Đi từ **khí thiên nhiên** thì thải CO₂. Tách nước bằng **điện gió, mặt trời** thì sạch hơn.', 'Hydrogen has to be **made**. From **natural gas** it releases CO₂. Splitting water with **wind or solar** is cleaner.') },
              { svg: figTank, alt: q('Bình khí, đồng hồ áp suất, ngọn lửa.', 'A gas tank, a pressure dial, a flame.'), text: q('Hydrogen rất **nhẹ** nên phải **nén thật mạnh**. Nó dễ **cháy**, bình phải rất chắc và có báo rò.', 'Hydrogen is very **light**, so it is **squeezed hard**. It **burns** easily, so tanks must be tough and fitted with leak alarms.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây chỉ nói loại pin dùng màng cho H⁺ đi qua. Pin trên tàu Apollo dùng dung dịch kiềm, nhưng vẫn ra điện và nước.', 'This is the type whose membrane passes H⁺. Apollo’s cells used an alkaline liquid instead, yet still gave power and water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: electron đang đi đường nào, và ai chờ nó ở cuối đường?', 'Ask: which road is the electron on, and who waits at the end?') },
        keyPoints: [
          { svg: figAnode, alt: q('Hydrogen tách ra, mỗi phần đi một đường.', 'Hydrogen splits; each part takes its own road.'), text: q('Electron đi vòng nên có điện.', 'The long way round gives power.') },
          { svg: figFeed, alt: q('Còn nạp khí là còn điện.', 'Fed with gas, it keeps going.'), text: q('Thứ thải ra là nước.', 'What comes out is water.') },
          { svg: figSource, alt: q('Sạch hay không tuỳ nơi làm hydrogen.', 'How clean depends on the source.'), text: q('Điện gió, mặt trời là tốt nhất.', 'Wind and solar are best.') }
        ],
        links: [
          { lesson: 'c12-battery', note: q('Bài ấy: pin nào cũng có cực âm nhường electron, cực dương nhận. Pin nhiên liệu y như vậy, chỉ khác là chất phản ứng được bơm vào liên tục.', 'That lesson: every cell has a side that gives electrons and one that takes them. A fuel cell is the same, but its chemicals are piped in non-stop.') },
          { lesson: 'c12-electrolysis', note: q('Điện phân nước dùng điện để tách nước. Pin nhiên liệu chạy ngược lại: ghép thành nước và trả điện ra, nhưng trả ít hơn.', 'Electrolysis uses electricity to split water. A fuel cell runs the other way: it makes water and gives power back, though less.') }
        ]
      },
      practice: {
        questions: [
          mc('c12fc-p1', 'find-error',
            q('Một bạn viết: “Pin nhiên liệu đốt hydrogen cho nước sôi, hơi nước quay máy phát điện.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A fuel cell burns hydrogen to boil water, and steam turns a generator.” Where is the slip?'),
            [
              [q('Hydrogen không cháy được trong không khí', 'Hydrogen cannot burn in air'), q('Tiếng “póc” khi thử hydrogen bằng que diêm là gì?', 'What is the pop when you test hydrogen with a match?')],
              [q('Phải dùng xăng thì mới làm nước sôi được', 'It takes petrol to make water boil'), q('Bếp điện có cần xăng để nấu nước không?', 'Does an electric stove need petrol to boil water?')],
              [q('Hơi nước quá nhẹ, không quay nổi máy phát', 'Steam is too light to turn a generator'), q('Nhà máy nhiệt điện dùng gì để quay máy?', 'What turns the machines in a thermal power plant?')],
              [q('Pin không có lửa, electron ra thẳng dây dẫn', 'There is no flame; electrons go straight to the wire'), q('Hoá năng đổi thẳng thành điện, bỏ qua lửa và hơi nước.', 'Chemical energy turns straight into electricity, with no fire or steam.'), true]
            ],
            q('Đi thẳng thì bớt hao dọc đường, máy cũng êm vì không có gì quay. Vì vậy người ta còn dùng pin nhiên liệu cho tàu ngầm.', 'Going straight wastes less on the way, and with nothing spinning it is quiet too. That is why some submarines use fuel cells.'),
            { svg: figP1, alt: q('Ngọn lửa và bóng đèn sáng.', 'A flame and a lit bulb.') }),
          mc('c12fc-p2', 'what-if',
            q('Nếu màng ngăn bị hỏng, cho cả electron chui thẳng qua thì bóng đèn mắc ngoài dây sẽ thế nào?', 'What if the membrane broke and let electrons slip straight through? What of the bulb out on the wire?'),
            [
              [q('Sáng gấp đôi, vì electron có thêm một lối đi', 'Twice as bright, as electrons have a second path'), q('Electron chọn lối tắt thì còn đi qua đèn không?', 'If electrons take the shortcut, do they still pass the bulb?')],
              [q('Vẫn sáng y như cũ, vì màng chỉ để cho đẹp', 'Just as bright, as the membrane is for looks'), q('Vậy vì sao người ta phải tốn tiền làm lớp màng?', 'Then why spend money on a membrane?')],
              [q('Hầu như tắt, pin chỉ nóng lên', 'Almost out, and the cell just heats up'), q('Electron đi tắt thì không ai chạy qua đèn nữa.', 'With a shortcut, none go through the bulb.'), true],
              [q('Đèn sáng theo nhịp, lúc tắt lúc bật', 'It blinks on and off'), q('Có cái gì đóng ngắt theo nhịp ở đây không?', 'Is anything here switching in a rhythm?')]
            ],
            q('Đó là chập mạch bên trong pin. Pin điện thoại bị ép thủng cũng thế: hai cực chạm nhau, nóng rất nhanh và có thể bốc cháy.', 'That is a short circuit inside the cell. A pierced phone battery does the same: its two sides touch, it heats up fast and may catch fire.'),
            { svg: figP2, alt: q('Electron chui thẳng qua màng ngăn.', 'Electrons slipping straight through the membrane.') }),
          mc('c12fc-p3', 'explain',
            q('Xe dùng pin sạc phải cắm điện khá lâu. Xe dùng pin nhiên liệu chỉ dừng vài phút là chạy tiếp. Vì sao?', 'A battery car must stay plugged in quite a while. A fuel cell car stops for a few minutes and drives on. Why?'),
            [
              [q('Vì xe pin nhiên liệu nhẹ tới mức chẳng tốn mấy năng lượng để chạy', 'Because a fuel cell car is so light it needs hardly any energy'), q('Xe chở thêm bình khí và dãy pin thì có nhẹ không?', 'Is a car with a gas tank and a stack really light?')],
              [q('Vì chỉ cần bơm thêm khí, không phải đẩy phản ứng chạy ngược', 'It just needs more gas, with no reaction to push backward'), q('Giống đổ xăng: chất mới vào là dùng được ngay.', 'Like filling with petrol: fresh stuff is ready at once.'), true],
              [q('Vì trạm hydrogen dùng dòng điện mạnh gấp nhiều lần trạm sạc', 'Because hydrogen stations use far stronger current'), q('Ở trạm hydrogen, thứ gì được đưa vào xe?', 'At a hydrogen station, what goes into the car?')],
              [q('Vì xe tự lấy hydrogen có sẵn trong không khí khi chạy', 'Because the car takes hydrogen from the air as it drives'), q('Trong không khí có nhiều hydrogen không?', 'Is there much hydrogen in air?')]
            ],
            q('Bù lại, trạm hydrogen còn rất hiếm và đắt. Xe con thường hợp với pin sạc hơn, còn xe tải đường dài là chỗ nhiều hãng đang thử pin nhiên liệu.', 'On the other hand, hydrogen stations are rare and costly. Batteries often suit cars better, while many firms are trying fuel cells in long-haul trucks.'),
            { svg: figP3, alt: q('Chiếc xe và đồng hồ.', 'A car and a clock.') }),
          {
            id: 'c12fc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi ô pin nhiên liệu khi chạy cho 0,7 V. Động cơ xe cần 280 V. Phải ghép nối tiếp bao nhiêu ô?', 'Each fuel cell gives 0.7 V when running. The car’s motor needs 280 V. How many cells must be joined in a row?'),
            figure: { svg: figP4, alt: q('Nhiều ô pin ghép thành dãy.', 'Many cells joined in a row.') },
            answer: 400, tolerance: 0, unit: q('ô', 'cells'),
            commonErrors: [
              { value: 196, feedback: q('Con nhân hai số. Một ô chưa tới 1 V, vậy cần nhiều hơn hay ít hơn 280 ô?', 'You multiplied. One cell gives under 1 V, so do you need more or fewer than 280?') },
              { value: 280, feedback: q('Con coi mỗi ô là 1 V. Đề cho bao nhiêu?', 'You took 1 V per cell. What does the question say?') }
            ],
            wrongFeedback: q('Các ô nối tiếp thì điện áp cộng lại.', 'Voltages add up for cells in a row.'),
            hint: q('280 : 0,7.', '280 : 0.7.'),
            explain: q('280 : 0,7 = 400 ô. Mỗi ô chỉ mỏng cỡ một, hai mi-li-mét nên cả chồng vẫn nằm gọn dưới nắp xe.', '280 : 0.7 = 400 cells. Each is just a millimetre or two thick, so the whole stack still fits under the bonnet.')
          },
          {
            id: 'c12fc-p5', type: 'order', kind: 'predict',
            prompt: q('Một electron trong bình hydrogen đi tới giọt nước theo thứ tự nào?', 'In what order does an electron travel from the hydrogen tank to a drop of water?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cùng phân tử hydrogen vào cực âm', 'Enter the negative side inside hydrogen') },
              { text: q('Rời khỏi hydrogen, để lại H⁺', 'Leave the hydrogen, with H⁺ left behind') },
              { text: q('Chạy theo dây, qua động cơ', 'Run along the wire, through the motor') },
              { text: q('Gặp oxygen và H⁺ thành nước', 'Meet oxygen and H⁺ to form water') }
            ],
            wrongFeedback: q('Electron phải rời hydrogen thì mới ra dây được. Nước có ở đầu hay cuối đường?', 'It must leave the hydrogen before it can reach the wire. Is water at the start or the end?'),
            hint: q('Vào, tách, chạy, thành nước.', 'Enter, split, run, become water.'),
            explain: q('H⁺ đi lối tắt qua màng, còn electron đi đường vòng và làm việc cho ta. Cả hai gặp lại nhau trong giọt nước.', 'H⁺ takes the shortcut through the membrane; the electron goes the long way and works for us. They meet again in the drop of water.')
          },
          mc('c12fc-p6', 'compute',
            q('Cứ 2 g hydrogen đi qua pin nhiên liệu thì tạo ra 18 g nước. Một con tàu dùng hết 500 g hydrogen. Phi hành đoàn được bao nhiêu nước?', 'Every 2 g of hydrogen through a fuel cell makes 18 g of water. A spacecraft uses 500 g of hydrogen. How much water does the crew get?'),
            [
              [q('4500 g', '4500 g'), q('500 : 2 × 18 = 4500 (g).', '500 : 2 × 18 = 4500 (g).'), true],
              [q('9000 g', '9000 g'), q('Con quên chia cho phần hydrogen. 18 g nước ứng với mấy gam?', 'You forgot to divide. How many grams of hydrogen give 18 g?')],
              [q('1000 g', '1000 g'), q('Con nhân với phần hydrogen. Nước nặng gấp mấy lần?', 'You used the hydrogen part. How many times heavier is the water?')],
              [q('518 g', '518 g'), q('Con cộng hai số. Đây là tỉ lệ mà?', 'You added. Is this not a ratio?')]
            ],
            q('Khoảng bốn lít rưỡi. Nước nặng gấp chín lần hydrogen vì phần lớn khối lượng của nó là oxygen.', 'About four and a half litres. Water weighs nine times the hydrogen because most of its mass is oxygen.'),
            { svg: figP6, alt: q('Bình hydrogen và giọt nước.', 'A hydrogen tank and a drop of water.') })
        ]
      },
      apply: {
        intro: q('Một lời rao bán máy, cây cầu trong xóm, và một câu quảng cáo xe.', 'A sales pitch, a village bridge, and a car advert.'),
        questions: [
          mc('c12fc-a1', 'real-world',
            q('Có người rao bán máy phát điện: “Chỉ cần đổ nước. Máy tách nước lấy hydrogen, rồi pin nhiên liệu cho điện chạy cả nhà mãi mãi.” Con khuyên bố mẹ sao?', 'Someone sells a generator: “Just add water. It splits water for hydrogen, and a fuel cell powers your home for ever.” What do you tell your parents?'),
            [
              [q('Đừng mua: tách nước tốn nhiều điện hơn số pin trả lại', 'Do not buy: splitting water takes more than the cell gives back'), q('Đi một vòng về lại nước thì không dư ra chút năng lượng nào.', 'Going round from water to water leaves no energy to spare.'), true],
              [q('Mua liền, vì nước rẻ mà điện thì đắt', 'Buy it now, as water is cheap and power is dear'), q('Năng lượng để tách nước lấy ở đâu ra?', 'Where does the energy to split water come from?')],
              [q('Nên mua, nhưng phải đổ nước tinh khiết thì máy mới chạy mãi', 'Buy it, but use pure water so it can run for ever'), q('Nước sạch hơn thì có chứa thêm năng lượng không?', 'Does cleaner water hold more energy?')],
              [q('Mua hai máy, máy này nuôi máy kia', 'Buy two, so that each can feed the other'), q('Hai máy cùng hao thì ghép lại có hết hao không?', 'If both lose energy, does pairing them stop the loss?')]
            ],
            q('Tách nước rồi ghép lại, giỏi lắm cũng chỉ còn chừng một phần ba tới một nửa số điện ban đầu. Cách này có ích khi trời nắng to, điện mặt trời dư ra cần cất đi.', 'Split water and join it again and at best a third to a half of the electricity is left. It is useful when strong sun gives spare solar power to store.'),
            { svg: figA1, alt: q('Đổ nước vào một cái máy lạ.', 'Water going into a strange machine.') }),
          mc('c12fc-a2', 'connect',
            q('Cây cầu hẹp chỉ cho người đi bộ qua. Xe máy phải chạy đường vòng ngang qua chợ, rồi hai bên gặp nhau ở bờ kia. Giống ý nào?', 'A narrow bridge takes walkers alone. Motorbikes go the long way past the market, and all meet on the far bank. Which idea is that like?'),
            [
              [q('Ghép nhiều ô cho đủ vôn', 'Joining cells to get enough volts'), q('Ở đây có mấy cây cầu nối tiếp nhau?', 'How many bridges are there in a row?')],
              [q('Nén khí vào bình cho gọn', 'Squeezing gas into a tank'), q('Có ai bị ép chặt lại không?', 'Is anyone being squeezed?')],
              [q('Tách nước ra hai khí bằng điện gió', 'Splitting water into gases with wind'), q('Người đi bộ có bị tách ra làm hai không?', 'Are the walkers being split in two?')],
              [q('H⁺ qua màng, electron qua dây', 'H⁺ by membrane, electrons by wire'), q('Hai đường khác nhau, nhưng cùng tới một chỗ.', 'Two different roads, but one meeting place.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe máy có thể dừng lại ở chợ. Còn electron không dừng được, vì phản ứng ở hai đầu luôn đẩy và kéo.', 'The picture breaks at one point: a motorbike can stop at the market. Electrons cannot, as the reactions at both ends keep pushing and pulling.'),
            { svg: figA2, alt: q('Cây cầu nhỏ và con đường vòng.', 'A small bridge and a long way round.') }),
          {
            id: 'c12fc-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo viết: “Xe hydrogen chỉ thải ra nước, vậy là hoàn toàn không gây ô nhiễm.” Con thấy đủ chưa?', 'An advert says: “A hydrogen car gives off water alone, so it causes no pollution at all.” Is that the whole story?'),
            figure: { svg: figA3, alt: q('Chiếc xe và giọt nước.', 'A car and a drop of water.') },
            points: [
              q('Lúc chạy, xe thải ra nước: đúng.', 'While driving it gives off water: true.'),
              q('Phải xem hydrogen được làm ra bằng cách nào.', 'We must ask how the hydrogen was made.'),
              q('Làm từ khí thiên nhiên thì vẫn thải CO₂.', 'Made from natural gas, it still releases CO₂.')
            ],
            model: q('Lúc chạy thì xe chỉ thải nước, đúng rồi. Nhưng hydrogen phải do nhà máy làm ra. Nếu làm từ khí thiên nhiên thì nhà máy đã thải CO₂ trước đó. Nếu tách nước bằng điện gió, điện mặt trời thì mới sạch hơn nhiều.', 'While driving it does give off just water. But hydrogen has to be made in a plant. If it comes from natural gas, CO₂ was released there first. If water is split with wind or solar power, it is far cleaner.'),
            explain: q('Xe điện dùng pin sạc cũng phải hỏi y như vậy: điện sạc cho xe đến từ than, từ thuỷ điện hay từ gió?', 'Ask the same about battery cars: does their electricity come from coal, from dams or from wind?')
          }
        ],
        mission: q('Rủ hai người trong nhà đóng vai. Một người là H⁺, đi thẳng qua cửa phòng. Một người là electron, phải đi vòng và bật công tắc đèn trên đường. Con là oxygen, đứng chờ ở cuối. Kể lại cho cả nhà vì sao đèn sáng.', 'Get two people at home to act it out. One is H⁺ and walks straight through a door. One is the electron and must go round, switching on a lamp on the way. You are oxygen, waiting at the end. Explain why the lamp came on.')
      },
      review: {
        cards: [
          { id: 'c12fc-r1', front: q('Pin nhiên liệu khác pin thường ở điểm nào?', 'How does a fuel cell differ from an ordinary battery?'), back: q('Chất phản ứng được bơm vào liên tục.', 'Its chemicals are piped in all the time.') },
          { id: 'c12fc-r2', front: q('Màng ngăn cho cái gì đi qua?', 'What does the membrane let through?'), back: q('H⁺. Electron phải đi theo dây.', 'H⁺. Electrons must take the wire.') },
          { id: 'c12fc-r3', front: q('Nước sinh ra ở cực nào?', 'At which side is water made?'), back: q('Cực dương, nơi có oxygen.', 'The positive side, where oxygen is.') },
          { id: 'c12fc-r4', front: q('Vì sao phải ghép hàng trăm ô?', 'Why join hundreds of cells?'), back: q('Mỗi ô chỉ cho chừng 0,7 V.', 'Each one gives just about 0.7 V.') },
          { id: 'c12fc-r5', front: q('Khi nào hydrogen thật sự sạch?', 'When is hydrogen really clean?'), back: q('Khi tách nước bằng điện gió, điện mặt trời.', 'When water is split with wind or solar power.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
