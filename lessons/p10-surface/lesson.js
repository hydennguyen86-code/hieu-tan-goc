/* Lesson: p10-surface — Sức căng bề mặt và mao dẫn (Vật lí 10, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-surface/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', WT = '#bfdbfe';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flat(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="none"/>'; }
  function arr(x1, x2, y, c) { var k = x2 > x1 ? 1 : -1; return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8 * k) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8 * k) + ',' + (y + 7), c, 4); }
  function va(x, y1, y2, c) { var k = y2 > y1 ? 1 : -1; return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 7) + ',' + (y2 - 8 * k) + ' L' + x + ',' + y2 + ' L' + (x + 7) + ',' + (y2 - 8 * k), c, 4); }
  function clip(x, y) { return path('M' + (x - 16) + ',' + (y + 6) + ' H' + (x + 12) + ' Q' + (x + 20) + ',' + y + ' ' + (x + 12) + ',' + (y - 6) + ' H' + (x - 12) + ' Q' + (x - 18) + ',' + (y - 2) + ' ' + (x - 12) + ',' + (y + 1) + ' H' + (x + 8), '#475569', 3); }
  function man(x, y) { return ball(x, y, 9, '#fcd9b6') + path('M' + x + ',' + (y + 11) + ' V' + (y + 30) + ' M' + x + ',' + (y + 30) + ' L' + (x - 7) + ',' + (y + 44) + ' M' + x + ',' + (y + 30) + ' L' + (x + 7) + ',' + (y + 44), INK, 4); }
  /* tube in a dish: x centre, w half width, top level inside, bend >0 hollow, <0 bulging */
  function pipe(x, w, top, bend, c) { return flat('M' + (x - 34) + ',84 H' + (x + 34) + ' V108 H' + (x - 34) + ' Z', c) + '<rect x="' + (x - w) + '" y="20" width="' + (2 * w) + '" height="80" fill="#fff"/>' + flat('M' + (x - w) + ',' + (top - bend) + ' Q' + x + ',' + (top + bend) + ' ' + (x + w) + ',' + (top - bend) + ' V100 H' + (x - w) + ' Z', c) + path('M' + (x - w) + ',20 V100 M' + (x + w) + ',20 V100', INK, 3) + path('M' + (x - 36) + ',72 V109 H' + (x + 36) + ' V72', INK, 3); }
  function glass(x) { return flat('M' + (x - 34) + ',44 Q' + x + ',26 ' + (x + 34) + ',44 L' + (x + 28) + ',106 H' + (x - 28) + ' Z', WT) + path('M' + (x - 34) + ',44 Q' + x + ',26 ' + (x + 34) + ',44', BL, 4) + path('M' + (x - 34) + ',44 L' + (x - 28) + ',107 H' + (x + 28) + ' L' + (x + 34) + ',44', INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(glass(92) + clip(84, 96) + clip(98, 80) + clip(88, 64) + sep(148) + clip(190, 52) + va(190, 68, 96, RD) + sep(232) + big(320, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPull = centred(flat('M46,40 H186 V108 H46 Z', WT) + ball(82, 40, 9, BL) + arr(94, 114, 40, RD) + arr(70, 50, 40, RD) + va(82, 52, 72, RD) + ball(148, 80, 9, BL) + arr(160, 178, 80, GN) + arr(136, 118, 80, GN) + va(148, 68, 50, GN) + va(148, 92, 106, GN), 84);
  var figDrop = centred(rect(50, 46, 60, 36, WT, 2) + arr(124, 152, 64, INK) + ball(192, 64, 25, WT), 67);
  var figForce = card(flat('M46,20 H194 V108 H46 Z', WT) + path('M62,64 H178', INK, 7) + va(84, 54, 28, RD) + va(120, 54, 28, RD) + va(156, 54, 28, RD) + va(84, 74, 100, RD) + va(120, 74, 100, RD) + va(156, 74, 100, RD) + sep(212) + big(304, 76, 'F = σ·l', BL, 32), 126);

  /* learning part 2 */
  var figWet = centred(pipe(90, 13, 48, 6, '#93c5fd') + sep(144) + va(176, 92, 40, GN), 81);
  var figMerc = centred(pipe(90, 13, 94, -5, '#94a3b8') + sep(144) + va(176, 40, 92, ORANGE), 81);
  var figThin = centred(pipe(90, 20, 68, 5, '#93c5fd') + sep(140) + pipe(190, 7, 36, 4, '#93c5fd'), 60);

  /* learning part 3 */
  var figSoap = centred(flat('M50,64 H190 V106 H50 Z', WT) + ball(64, 62, 7, ORANGE) + path('M64,70 V88', ORANGE, 4) + ball(96, 62, 7, ORANGE) + path('M96,70 V88', ORANGE, 4) + ball(128, 62, 7, ORANGE) + path('M128,70 V88', ORANGE, 4) + ball(160, 62, 7, ORANGE) + path('M160,70 V88', ORANGE, 4), 80);
  var figLung = centred(path('M90,22 V44 M90,44 L70,58 M90,44 L110,58', INK, 5) + ball(64, 76, 19, '#fecaca') + ball(116, 76, 19, '#fecaca') + sep(154) + ball(196, 64, 24, '#fecaca') + '<circle cx="196" cy="64" r="16" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', 68);

  /* questions */
  var figC1 = card(rect(50, 32, 86, 64, '#1e293b', 10) + ball(80, 64, 3, '#fde68a') + ball(110, 48, 3, '#fde68a') + ball(118, 80, 3, '#fde68a') + sep(156) + man(188, 42) + sep(220) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(rect(50, 34, 46, 60, '#fff', 2) + rect(96, 34, 46, 60, '#fef3c7', 2) + sep(162) + path('M184,96 L206,56', INK, 6) + ball(210, 46, 9, BL) + sep(236) + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(flat('M50,66 H170 V106 H50 Z', WT) + path('M50,66 H72 Q110,80 148,66 H170', BL, 4) + path('M80,64 H140', '#475569', 5) + sep(190) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(flat('M50,92 H120 V106 H50 Z', '#93c5fd') + path('M66,24 H104 V92 H66 Z', INK, 3) + path('M76,36 V84 M85,36 V84 M94,36 V84', '#94a3b8', 2) + sep(140) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(path('M50,72 Q96,8 142,72 Z', INK, 4) + path('M96,40 V98 Q96,108 106,106', INK, 4) + path('M60,18 V28 M130,18 V28 M44,38 V48 M148,38 V48', BL, 4) + sep(168) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(flat('M50,60 H190 V106 H50 Z', WT) + path('M66,60 H174', INK, 8) + path('M66,34 H174 M66,26 V42 M174,26 V42', RD, 3) + sep(210) + big(320, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pipe(90, 20, 68, 5, '#93c5fd') + sep(140) + path('M187,20 V104 M193,20 V104', INK, 3) + sep(224) + big(320, 84, '?', RED, 54), 126);
  var figA1 = card(flat('M46,68 H98 V108 H46 Z', '#a8a29e') + man(70, 20) + path('M46,68 H98 V108', INK, 4) + flat('M100,92 H184 V108 H100 Z', '#93c5fd') + path('M100,92 H184', BL, 4) + path('M88,36 Q126,28 140,58', '#94a3b8', 3) + ball(142, 70, 6, '#64748b') + sep(200) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(ball(96, 34, 9, '#fcd9b6') + ball(124, 50, 9, '#fcd9b6') + ball(124, 80, 9, '#fcd9b6') + ball(96, 96, 9, '#fcd9b6') + ball(68, 80, 9, '#fcd9b6') + ball(68, 50, 9, '#fcd9b6') + path('M105,39 L115,45 M124,60 V70 M115,85 L105,91 M87,91 L77,85 M68,70 V60 M77,45 L87,39', INK, 4) + sep(156) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(rect(88, 58, 14, 46, '#a16207', 2) + ball(95, 40, 21, '#4ade80') + path('M46,106 H146', '#78716c', 5) + sep(166) + path('M188,24 V104 M196,24 V104', INK, 3) + sep(222) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(ball(76, 64, 22, WT) + sep(118) + pipe(166, 9, 44, 4, '#93c5fd') + sep(214) + tick(250, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-surface',
    version: 1,
    minutes: 45,
    summary: q('Phân tử ở mặt nước bị kéo vào trong nên mặt nước co lại như tấm màng. Trong ống hẹp, chất lỏng leo lên hay tụt xuống.', 'Surface molecules are pulled inward, so the surface tightens like a skin. In narrow tubes a liquid climbs or sinks.'),
    terms: [q('sức căng bề mặt', 'surface tension'), q('mao dẫn', 'capillary action'), q('dính ướt', 'wetting'), q('chất hoạt động bề mặt', 'surfactant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Toppy', verified: '2026-12-27', title: q('Các hiện tượng bề mặt của chất lỏng', 'Surface effects in liquids (Vietnamese)'), url: 'https://www.youtube.com/watch?v=coCiKt5LYWA' },
      { kind: 'video', lang: 'en', source: 'BBC Earth Science', verified: '2026-12-27', title: q('Sức căng bề mặt là gì? (tiếng Anh)', 'What is surface tension?'), url: 'https://www.youtube.com/watch?v=5NCOnr3VSAY' }
    ],
    steps: {
      hook: {
        scenario: q('Ly nước đã đầy tới miệng. Con thả nhẹ từng chiếc kẹp giấy xuống. Mười chiếc, hai mươi chiếc, nước nhô cao hơn cả miệng ly mà vẫn chưa tràn.', 'A glass is full to the brim. You gently drop in paper clips, one by one. Ten, then twenty, and the water stands higher than the rim yet does not spill.'),
        prompt: q('Cái gì giữ nước lại?', 'What holds the water back?'),
        figure: { svg: figHook, alt: q('Ly đầy nước, trong có kẹp giấy.', 'A full glass with paper clips inside.') },
        options: [
          { text: q('Kẹp giấy hút bớt nước', 'The clips soak up some water') },
          { text: q('Gờ thuỷ tinh cao hơn mình tưởng', 'The glass rim is higher than it looks') },
          { text: q('Mặt nước co lại như tấm màng', 'The surface tightens like a skin') }
        ],
        answer: 2,
        reveal: q('Các phân tử nước luôn níu nhau. Ở mặt nước, phía trên không có ai níu, nên chúng bị kéo vào trong. Cả mặt nước co lại như một tấm màng căng, ôm lấy phần nước nhô lên. Thả thêm nữa, sức nặng thắng tấm màng và nước tràn.', 'Water molecules always hold on to each other. At the surface nobody pulls from above, so they are drawn inward. The whole surface tightens like a stretched skin and hugs the bulge. Add still more and weight beats the skin, and it spills.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-surface/skin-lab',
        tasks: [
          { id: 'p10vt-t1', auto: true, text: q('Mở Leo hay tụt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Climb or sink. Get 4 cases right on the first guess.') },
          { id: 'p10vt-t2', auto: true, text: q('Mở Căng thêm hay yếu đi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Tighter or weaker. Get 4 cases right on the first guess.') },
          { id: 'p10vt-t3', auto: false, text: q('Rắc tiêu lên tô nước, rồi chạm đầu ngón tay dính chút nước rửa chén vào giữa. Tiêu chạy đi đâu? Làm xong thì đánh dấu.', 'Sprinkle pepper on a bowl of water, then touch the middle with a fingertip dabbed in dish soap. Where does the pepper go? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tấm màng của nước', 'The skin of water'), items: [
              { svg: figPull, alt: q('Phân tử ở mặt nước và phân tử trong lòng nước.', 'A molecule at the surface and one deep inside.'), text: q('Trong lòng nước, phân tử bị kéo **đều mọi phía**. Ở **mặt nước**, nó bị kéo **vào trong**.', 'Deep inside, a molecule is pulled **evenly all round**. At the **surface** it is pulled **inward**.') },
              { svg: figDrop, alt: q('Khối nước vuông co lại thành tròn.', 'A square lump of water rounding off.'), text: q('Vì vậy mặt nước luôn **co lại** cho **nhỏ nhất**. Giọt sương nhỏ gần như **tròn**.', 'So a surface always **shrinks** to be **as small** as it can. A small dewdrop is nearly **round**.') },
              { svg: figForce, alt: q('Nhìn từ trên xuống: mặt nước kéo cọng dây về hai bên.', 'Seen from above: water pulls the wire from both sides.'), text: q('**Sức căng bề mặt** σ là lực kéo trên **mỗi mét viền**. Lực F bằng σ nhân độ dài l của viền.', '**Surface tension** σ is the pull on **each metre of edge**. The force F is σ times the edge length l.') }
          ] },
          { type: 'check', question: mc('p10vt-c1', 'predict',
            q('Trong trạm vũ trụ, phi hành gia bóp ra một cục nước to bằng quả cam. Nó lơ lửng, không chạm vào đâu. Nó có hình gì?', 'On a space station an astronaut squeezes out a blob of water as big as an orange. It floats, touching nothing. What shape is it?'),
            [
              [q('Nhọn một đầu, giống giọt mưa trong tranh vẽ', 'Pointed at one end, like raindrops in drawings'), q('Cái gì sẽ kéo nhọn nó về một phía?', 'What would pull it to a point on one side?')],
              [q('Một quả cầu, hơi rung rinh', 'A ball, wobbling a little'), q('Mặt nước co đều về mọi phía và không bị sức nặng ép bẹp.', 'The skin tightens evenly and no weight presses it flat.'), true],
              [q('Một tấm mỏng, trải rộng như cái bánh tráng', 'A thin sheet, spread out like a pancake'), q('Tấm mỏng có mặt ngoài rộng hay hẹp?', 'Does a thin sheet have a large or a small surface?')],
              [q('Vỡ tan thành bụi nước li ti', 'Shattered into fine mist'), q('Các phân tử nước đang níu nhau hay đẩy nhau?', 'Are the water molecules pulling together or pushing apart?')]
            ],
            q('Trên bàn ở nhà, vũng nước to thì bẹp vì sức nặng thắng. Giọt thật nhỏ thì ngược lại: sức nặng bé quá nên nó vẫn gần tròn.', 'On a table at home a big puddle lies flat because weight wins. In a tiny drop it is the other way round: weight is so small that it stays nearly round.'),
            { svg: figC1, alt: q('Cửa sổ nhìn ra vũ trụ và một người.', 'A window onto space and a person.') }) },
          { type: 'chain', title: q('Dính thành hay không', 'To cling or not to cling'), items: [
              { svg: figWet, alt: q('Nước leo lên trong ống thuỷ tinh.', 'Water climbing in a glass tube.'), text: q('Nước **dính** thuỷ tinh hơn níu nhau. Nó bám thành ống mà **leo lên**, mặt nước **lõm**.', 'Water **clings** to glass more than to itself. It **climbs** the wall and its surface is **hollow**.') },
              { svg: figMerc, alt: q('Thuỷ ngân tụt xuống trong ống.', 'Mercury sinking in a tube.'), text: q('**Thuỷ ngân** thì ngược lại: níu nhau mạnh hơn, nên **tụt xuống**, mặt **lồi**.', '**Mercury** is the opposite: it holds itself more, so it **sinks** and its surface **bulges**.') },
              { svg: figThin, alt: q('Ống hẹp có nước leo cao hơn ống rộng.', 'Water stands higher in the narrow tube.'), text: q('Ống càng **hẹp**, nước leo càng **cao**. Đó là hiện tượng **mao dẫn**.', 'The **narrower** the tube, the **higher** water climbs. This is **capillary action**.') }
          ] },
          { type: 'check', question: mc('p10vt-c2', 'predict',
            q('Con tô sáp nến lên nửa tờ giấy, rồi quét nước màu lên cả tờ. Nửa có sáp sẽ thế nào?', 'You rub candle wax on half a sheet of paper, then brush watercolour over it all. What happens on the waxed half?'),
            [
              [q('Màu thấm đều y như nửa bên kia', 'Colour soaks in evenly, just like the other half'), q('Nước có dính sáp như dính giấy không?', 'Does water cling to wax as it does to paper?')],
              [q('Màu đậm hơn, vì sáp hút nước', 'The colour is darker, as wax sucks up water'), q('Con nhỏ nước lên cây nến thì nước có chui vào không?', 'If you drip water on a candle, does it go in?')],
              [q('Nước co lại thành hạt, giấy vẫn trắng', 'Water pulls into beads and the paper stays white'), q('Nước níu nhau mạnh hơn dính sáp, nên tự co lại.', 'Water holds itself more than it clings to wax, so it gathers up.'), true],
              [q('Sáp tan ra và trôi theo nước', 'The wax dissolves and washes off'), q('Nến để ngoài mưa có tan không?', 'Does a candle dissolve in the rain?')]
            ],
            q('Vẽ hình bằng nến trắng rồi quét màu, hình sẽ hiện ra. Lá sen và lông vịt cũng có lớp sáp hay dầu nên nước lăn đi thành hạt.', 'Draw with a white candle, brush on colour and the drawing appears. Lotus leaves and duck feathers have a waxy or oily coat too, so water rolls off in beads.'),
            { svg: figC2, alt: q('Tờ giấy một nửa có sáp và cây cọ.', 'Paper with one waxed half, and a brush.') }) },
          { type: 'chain', title: q('Làm yếu tấm màng', 'Weakening the skin'), items: [
              { svg: figSoap, alt: q('Phân tử xà phòng xếp hàng trên mặt nước.', 'Soap molecules lined up on the water.'), text: q('**Xà phòng** xếp kín mặt nước, làm sức căng còn **chưa tới một nửa**. Nước dễ **len vào** sợi vải.', '**Soap** packs the surface and cuts the tension to **less than half**. Water slips **into** cloth more easily.') },
              { svg: figLung, alt: q('Túi phổi có lớp lót chống xẹp.', 'Air sacs of the lung with a lining.'), text: q('Trong **phổi** cũng có chất như thế, giữ các **túi khí** khỏi xẹp. Em bé **sinh quá sớm** có thể thiếu nó.', '**Lungs** make such a stuff too, which keeps **air sacs** from collapsing. Babies born **too early** may lack it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây nước sạch và ống tròn đều. Ống bẩn, nước lẫn dầu hay nóng lạnh khác nhau thì số đo sẽ khác.', 'Here the water is clean and the tube even. Dirt, oil or a different temperature changes the numbers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất lỏng níu nhau mạnh hơn, hay dính vào vật kia mạnh hơn?', 'Ask: does the liquid hold itself more, or cling to the other thing more?') },
        keyPoints: [
          { svg: figDrop, alt: q('Mặt nước luôn co cho nhỏ nhất.', 'A surface shrinks as small as it can.'), text: q('Nhỏ thì tròn, to thì bẹp.', 'Small drops are round, big ones flat.') },
          { svg: figThin, alt: q('Ống càng hẹp, nước leo càng cao.', 'Narrower tube, higher climb.'), text: q('Khăn giấy, bấc đèn đều nhờ vậy.', 'Towels and wicks work this way.') },
          { svg: figSoap, alt: q('Xà phòng làm mặt nước bớt căng.', 'Soap loosens the surface.'), text: q('Nên nước len được vào vải.', 'So water gets into cloth.') }
        ],
        links: [
          { lesson: 'p10-pressure', note: q('Bài ấy: cột chất lỏng cao gây áp suất lớn. Trong ống hẹp, viền nước phải kéo lên vừa đủ để giữ sức nặng của cột nước ấy.', 'That lesson: a tall column presses hard. In a narrow tube the edge of the water must pull up just enough to hold that column.') },
          { lesson: 'p10-force-sum', note: q('Bài ấy cộng các lực theo hướng. Phân tử trong lòng nước có tổng lực bằng không, còn ở mặt nước thì tổng lực hướng vào trong.', 'That lesson adds forces with direction. Deep inside, the forces on a molecule cancel; at the surface their sum points inward.') }
        ]
      },
      practice: {
        questions: [
          mc('p10vt-p1', 'find-error',
            q('Một bạn đặt nhẹ cây kim nằm trên mặt nước rồi viết: “Kim nổi, vậy thép nhẹ hơn nước.” Bạn ấy nhầm ở đâu?', 'A classmate gently lays a needle on water and writes: “It floats, so steel is lighter than water.” Where is the slip?'),
            [
              [q('Kim không hề nổi, chỉ là nhìn nhầm', 'The needle is not floating; it just looks so'), q('Bạn ấy chụp được ảnh rồi. Kim đang ở đâu?', 'There is a photo of it. Where is the needle?')],
              [q('Kim rỗng ruột nên mới nổi như thuyền', 'The needle is hollow, so it floats like a boat'), q('Bẻ cây kim ra thì bên trong có rỗng không?', 'If you snap a needle, is it empty inside?')],
              [q('Nước trong tô bị đông lại dưới cây kim', 'The water froze solid under the needle'), q('Chạm tay vào chỗ đó thì thấy rắn hay lỏng?', 'Is it solid or liquid to the touch there?')],
              [q('Mặt nước căng đỡ kim, thép vẫn nặng hơn', 'The tight surface holds it; steel is still heavier'), q('Ấn kim lọt qua mặt nước là nó chìm thẳng xuống đáy.', 'Push it through the surface and it goes straight down.'), true]
            ],
            q('Muốn biết một chất nặng hay nhẹ hơn nước, phải nhúng ngập nó rồi mới thả tay. Lúc đó mặt nước không còn giúp được nữa.', 'To tell whether a stuff is heavier than water, push it right under before letting go. Then the surface can no longer help.'),
            { svg: figP1, alt: q('Cây kim nằm trên mặt nước lõm xuống.', 'A needle lying on a dented water surface.') }),
          mc('p10vt-p2', 'what-if',
            q('Nếu nước mất sạch sức căng bề mặt, con lấy khăn giấy chấm vũng nước trên bàn thì sao?', 'What if water lost all its surface tension, and you dabbed a puddle with a paper towel?'),
            [
              [q('Khăn hút nhanh gấp bội, vì nước hết níu nhau', 'It soaks up far faster, as water no longer holds together'), q('Cái gì kéo nước vào các khe nhỏ của khăn?', 'What pulls water into the small gaps of the towel?')],
              [q('Khăn vẫn hút như mọi ngày, chẳng khác gì', 'It soaks up as on any other day'), q('Khe giấy giống những ống hẹp. Ống hẹp nhờ gì mà có nước?', 'Gaps in paper are like narrow tubes. How do those fill?')],
              [q('Nước hầu như không tự leo vào khăn nữa', 'Water would hardly climb into the towel at all'), q('Không còn viền nào kéo thì nước nằm yên một chỗ.', 'With no edge pulling, the water just stays put.'), true],
              [q('Khăn giấy sẽ cháy khi chạm vào nước', 'The towel would catch fire on touching water'), q('Nước có thành chất khác không?', 'Has the water become another substance?')]
            ],
            q('Bấc đèn dầu, khăn lau và cả ngòi bút dạ đều nhờ các khe hẹp như thế. Đất tơi cũng giữ nước cho rễ cây bằng cách này.', 'Lamp wicks, towels and felt-tip pens all rely on narrow gaps like these. Loose soil also holds water for roots this way.'),
            { svg: figP2, alt: q('Khăn giấy chạm vào vũng nước.', 'A paper towel touching a puddle.') }),
          mc('p10vt-p3', 'explain',
            q('Vải ô có vô số lỗ li ti giữa các sợi, không khí lọt qua được. Vì sao mưa rơi lên mà không lọt xuống?', 'Umbrella cloth has countless tiny holes between threads, and air gets through. Why does rain not?'),
            [
              [q('Vì hạt mưa rơi lên ô là bốc hơi hết ngay lập tức', 'Because raindrops turn to vapour the moment they land'), q('Con rũ ô thì có nước văng ra không?', 'Does water fly off when you shake it?')],
              [q('Vì vải không dính nước, mặt nước căng ngang qua lỗ', 'The cloth sheds water, and its skin spans each hole'), q('Lỗ càng nhỏ, mặt nước càng khó bị ép chui qua.', 'The smaller the hole, the harder it is to push water through.'), true],
              [q('Vì không khí dưới ô thổi ngược nước lên', 'Because air under the umbrella blows the water back'), q('Dưới ô có gió thổi lên không?', 'Is there a wind blowing up under it?')],
              [q('Vì các lỗ tự khép kín lại mỗi khi trời bắt đầu mưa', 'Because the holes shut themselves whenever rain begins'), q('Sợi vải có biết trời mưa không?', 'Do threads know it is raining?')]
            ],
            q('Giặt ô hay lều bằng nhiều xà phòng dễ làm hỏng lớp chống thấm. Lúc đó vải dính nước và nước bắt đầu thấm qua.', 'Washing an umbrella or tent with lots of soap can spoil its water-repellent coat. Then the cloth gets wet and water starts to seep in.'),
            { svg: figP3, alt: q('Chiếc ô dưới mưa.', 'An umbrella in the rain.') }),
          {
            id: 'p10vt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cọng dây thẳng dài 10 cm nằm trên mặt nước. Nước kéo dọc theo cả hai bên dây. Mỗi mét viền kéo được 70 mN. Lực kéo lớn nhất là bao nhiêu mN?', 'A straight wire 10 cm long lies on water. Water pulls along both sides of the wire. Each metre of edge can pull 70 mN. What is the biggest pull in mN?'),
            figure: { svg: figP4, alt: q('Cọng dây trên mặt nước, có vạch đo độ dài.', 'A wire on water with its length marked.') },
            answer: 14, tolerance: 0, unit: q('mN', 'mN'),
            commonErrors: [
              { value: 7, feedback: q('Con mới tính một bên dây. Còn bên kia?', 'You counted one side. What about the other?') },
              { value: 1400, feedback: q('Con nhân thẳng với xăng-ti-mét. Lực cho theo mỗi mét mà?', 'You used centimetres. Is the pull not given per metre?') }
            ],
            wrongFeedback: q('Đổi độ dài ra mét, rồi đếm số bên.', 'Change the length to metres, then count the sides.'),
            hint: q('10 cm = 0,1 m, và có 2 bên.', '10 cm = 0.1 m, and there are 2 sides.'),
            explain: q('Tổng viền là 2 × 0,1 = 0,2 m. Lực kéo là 70 × 0,2 = 14 mN, đủ đỡ vật nặng chừng 1,4 g. Bởi vậy chỉ vật nhẹ mới nằm được trên mặt nước.', 'The edge is 2 × 0.1 = 0.2 m in all. The pull is 70 × 0.2 = 14 mN, enough to hold about 1.4 g. That is why only light things can lie on water.')
          },
          {
            id: 'p10vt-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn chiếc kẹp giấy bằng thép nằm được trên mặt nước, con làm theo thứ tự nào?', 'In what order do you make a steel paper clip lie on water?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đổ nước sạch vào tô, chờ mặt nước yên', 'Pour clean water in a bowl and let it settle') },
              { text: q('Thả một mẩu khăn giấy nằm trên mặt nước', 'Float a scrap of paper towel on it') },
              { text: q('Đặt chiếc kẹp nằm ngang trên mẩu giấy', 'Lay the clip flat on the paper') },
              { text: q('Lấy que ấn nhẹ cho mẩu giấy chìm xuống', 'Gently push the paper down with a stick') }
            ],
            wrongFeedback: q('Mẩu giấy làm cái giường cho chiếc kẹp. Giường phải có lúc nào?', 'The paper is a bed for the clip. When must the bed be there?'),
            hint: q('Nước, giấy, kẹp, ấn giấy.', 'Water, paper, clip, push.'),
            explain: q('Giấy chìm từ từ nên chiếc kẹp chạm nước rất êm, không chọc thủng mặt nước. Nhỏ một giọt xà phòng vào là nó rớt ngay.', 'The paper sinks slowly, so the clip meets the water softly and does not pierce it. Add one drop of soap and down it goes.')
          },
          mc('p10vt-p6', 'compute',
            q('Ống thuỷ tinh bán kính 1 mm thì nước leo được 15 mm. Bán kính nhỏ đi bao nhiêu lần thì nước leo cao thêm bấy nhiêu lần. Ống bán kính 0,1 mm thì sao?', 'In a glass tube of radius 1 mm, water climbs 15 mm. Make the radius so many times smaller and it climbs that many times higher. What about radius 0.1 mm?'),
            [
              [q('150 mm', '150 mm'), q('1 : 0,1 = 10 lần, nên 15 × 10 = 150 (mm).', '1 : 0.1 = 10 times, so 15 × 10 = 150 (mm).'), true],
              [q('1,5 mm', '1.5 mm'), q('Ống hẹp lại thì nước leo cao hơn hay thấp hơn?', 'Does a narrower tube lift water more or less?')],
              [q('15 mm', '15 mm'), q('Ống đã hẹp lại rồi, nước có đứng yên không?', 'The tube is narrower now. Does the water stay where it was?')],
              [q('16,5 mm', '16.5 mm'), q('Con cộng thêm một phần mười. Đề nói gấp mấy lần?', 'You added a tenth. Did the question not say how many times?')]
            ],
            q('Viền nước kéo lên theo chu vi, còn sức nặng cột nước theo diện tích. Ống hẹp lại thì sức nặng giảm nhanh hơn, nên nước leo cao hơn.', 'The edge pulls up in line with the rim, while the weight goes with the area. In a narrower tube the weight shrinks faster, so water climbs higher.'),
            { svg: figP6, alt: q('Ống rộng có nước leo và một ống rất hẹp.', 'A wide tube with water climbing, and a very narrow one.') })
        ]
      },
      apply: {
        intro: q('Lời khoe của anh họ, một vòng nắm tay, và cây cao trước nhà.', 'A cousin’s boast, a ring of joined hands, and a tall tree outside.'),
        questions: [
          mc('p10vt-a1', 'real-world',
            q('Anh họ khoe: “Trên mỏm đá cao, ném viên đá xuống hồ trước cho vỡ mặt nước, rồi nhảy theo là êm, khỏi lo.” Con nói gì?', 'Your cousin boasts: “From a high rock, throw a stone in first to break the surface, then jump. It is soft and safe.” What do you say?'),
            [
              [q('Đừng nhảy: nước đau vì nó nặng, không kịp dạt ra', 'Do not jump: water hurts as it is heavy and cannot move aside in time'), q('Sức căng chỉ đỡ nổi vài gam, so với người thì chẳng đáng gì.', 'Surface tension holds just a few grams, nothing beside a person.'), true],
              [q('Nghe được đó, nhưng phải ném viên đá thật to rồi mới nhảy', 'Good idea, but throw a really big stone before you jump'), q('Viên đá có làm nước nhẹ đi không?', 'Does a stone make the water any lighter?')],
              [q('Đổ xà phòng xuống hồ cho mặt nước yếu đi rồi hẵng nhảy', 'Pour soap in the lake to weaken it, then jump'), q('Xà phòng có dời được khối nước dưới chân không?', 'Would soap shift the mass of water below you?')],
              [q('Cứ nhảy, nhưng nhớ nằm ngang người cho mặt nước đỡ', 'Go ahead, but land flat so the surface holds you'), q('Bụng đập xuống nước ở bể bơi có đau không?', 'Does a belly flop at the pool hurt?')]
            ],
            q('Dưới hồ còn có đá ngầm, chỗ cạn và nước lạnh. Chỉ bơi ở nơi có người lớn trông. Thấy ai gặp nạn dưới nước thì kêu to, ném phao hoặc vật nổi, gọi 114, đừng tự nhảy xuống.', 'Lakes also hide rocks, shallows and cold water. Swim just where an adult is watching. If someone is in trouble in the water, shout, throw a float, call 114, and do not jump in yourself.'),
            { svg: figA1, alt: q('Một người đứng trên mỏm đá ném viên đá xuống hồ.', 'A person on a rock throwing a stone into a lake.') }),
          mc('p10vt-a2', 'connect',
            q('Cả nhóm nắm tay thành vòng. Ai cũng kéo hai bạn bên cạnh lại gần, thế là vòng người thu nhỏ và tròn dần. Giống ý nào?', 'A group joins hands in a ring. Each person pulls both neighbours closer, so the ring shrinks and grows rounder. Which idea is that like?'),
            [
              [q('Nước leo trong khe giấy', 'Water climbing through paper'), q('Vòng người có bám vào bức tường nào không?', 'Is the ring clinging to any wall?')],
              [q('Thuỷ ngân tụt trong ống', 'Mercury sinking in a tube'), q('Có ai bị đẩy xuống không?', 'Is anyone pushed down?')],
              [q('Xà phòng làm nước bớt căng', 'Soap loosening the water'), q('Các bạn kéo chặt hơn hay buông tay ra?', 'Are they pulling harder or letting go?')],
              [q('Giọt sương tự co tròn lại', 'A dewdrop drawing itself in'), q('Ai cũng kéo người bên cạnh nên cả vòng gọn lại.', 'Each one pulls a neighbour, so the whole ring tightens.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn đứng nguyên một chỗ trong vòng. Còn phân tử nước thì đổi chỗ liên tục, lúc ở mặt, lúc chìm vào trong.', 'The picture breaks at one point: the children keep their places in the ring. Water molecules swap all the time, now at the surface, now deep inside.'),
            { svg: figA2, alt: q('Sáu bạn nắm tay thành vòng.', 'Six children holding hands in a ring.') }),
          {
            id: 'p10vt-a3', type: 'open', kind: 'explain',
            prompt: q('Chị nói: “Cây cao mấy chục mét vẫn đưa nước lên ngọn được, chỉ vì mạch gỗ là ống hẹp.” Con thấy đủ chưa?', 'Your sister says: “A tree tens of metres tall lifts water to the top just because its wood has narrow tubes.” Is that enough?'),
            figure: { svg: figA3, alt: q('Một cái cây và một ống hẹp.', 'A tree and a narrow tube.') },
            points: [
              q('Ống hẹp giúp nước leo, chị nói đúng một phần.', 'Narrow tubes do help water climb, so she is partly right.'),
              q('Mạch gỗ chỉ đủ hẹp để leo chừng một mét.', 'Wood tubes are narrow enough for about a metre.'),
              q('Lá thoát hơi nước, kéo cả cột nước lên.', 'Leaves give off vapour and pull the whole column up.')
            ],
            model: q('Chị đúng một phần: ống hẹp giúp nước leo. Nhưng mạch gỗ chỉ đủ cho chừng một mét, còn cây cao hơn nhiều. Phần còn lại nhờ lá: lá thoát hơi nước, các phân tử nước níu nhau nên cả cột nước bị kéo lên theo.', 'She is partly right: narrow tubes help water climb. But wood tubes are good for about a metre, and trees are far taller. Leaves do the rest: they give off vapour, water molecules hold on to each other, and the whole column is pulled up.'),
            explain: q('Bọc túi ni lông quanh một cành lá ngoài nắng vài giờ, con sẽ thấy nước đọng trong túi. Đó là nước vừa đi từ rễ lên.', 'Tie a plastic bag round a leafy twig in the sun for a few hours and you will find water in it. That water has just come up from the roots.')
          }
        ],
        mission: q('Đếm xem một đồng xu chứa được bao nhiêu giọt nước trước khi tràn, nhỏ bằng ống nhỏ giọt. Làm lại với nước có pha chút nước rửa chén. Đoán trước lần nào nhiều hơn, rồi giải thích cho cả nhà.', 'Count how many drops of water sit on a coin before it spills, using a dropper. Repeat with water that has a little dish soap. Guess first which holds more, then explain it to your family.')
      },
      review: {
        cards: [
          { id: 'p10vt-r1', front: q('Vì sao mặt nước co lại?', 'Why does a water surface tighten?'), back: q('Phân tử ở mặt bị kéo vào trong, phía trên không có ai níu.', 'Surface molecules are pulled inward, with none pulling from above.') },
          { id: 'p10vt-r2', front: q('Sức căng bề mặt cho biết gì?', 'What does surface tension tell you?'), back: q('Lực kéo trên mỗi mét viền.', 'The pull on each metre of edge.') },
          { id: 'p10vt-r3', front: q('Khi nào chất lỏng leo lên trong ống hẹp?', 'When does a liquid climb a narrow tube?'), back: q('Khi nó dính thành ống mạnh hơn níu nhau.', 'When it clings to the wall more than to itself.') },
          { id: 'p10vt-r4', front: q('Vì sao thuỷ ngân tụt xuống trong ống thuỷ tinh?', 'Why does mercury sink in a glass tube?'), back: q('Nó níu nhau mạnh hơn dính thuỷ tinh.', 'It holds itself more than it clings to glass.') },
          { id: 'p10vt-r5', front: q('Chiếc kẹp đang nằm trên nước, nhỏ xà phòng vào thì sao?', 'A clip lies on water. What if you add soap?'), back: q('Mặt nước yếu đi, chiếc kẹp chìm.', 'The surface weakens and the clip sinks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
