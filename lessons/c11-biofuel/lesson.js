/* Lesson: c11-biofuel — Nguồn nhiên liệu: biodiesel và khí than (Chuyên đề Hoá học 11). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-biofuel/fuel-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OIL = '#fbbf24';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function tail(x, y, n, c) { var s = 'M' + x + ',' + y, i; for (i = 1; i <= n; i += 1) s += ' L' + (x + 9 * i) + ',' + (y + (i % 2 ? 7 : 0)); return path(s, c || ORANGE, 4); }
  function fat(x) { return rect(x, 32, 12, 66, '#93c5fd', 4) + tail(x + 15, 38, 6) + tail(x + 15, 60, 6) + tail(x + 15, 82, 6); }
  function drop(x, y, c) { return shape('M' + x + ',' + (y - 20) + ' Q' + (x + 16) + ',' + y + ' ' + (x + 13) + ',' + (y + 8) + ' Q' + (x + 8) + ',' + (y + 18) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 8) + ',' + (y + 18) + ' ' + (x - 13) + ',' + (y + 8) + ' Q' + (x - 16) + ',' + y + ' ' + x + ',' + (y - 20) + ' Z', c); }
  function coal(x, y) { return shape('M' + (x - 22) + ',' + (y + 14) + ' L' + (x - 16) + ',' + (y - 8) + ' L' + (x + 2) + ',' + (y - 16) + ' L' + (x + 20) + ',' + (y - 4) + ' L' + (x + 22) + ',' + (y + 14) + ' Z', '#334155') + path('M' + (x - 10) + ',' + (y + 4) + ' L' + x + ',' + (y - 4) + ' M' + (x + 4) + ',' + (y + 7) + ' L' + (x + 12) + ',' + y, '#f97316', 4); }
  function leaf(x, y) { return path('M' + x + ',' + (y + 30) + ' V' + (y - 4), '#15803d', 5) + shape('M' + x + ',' + (y + 4) + ' Q' + (x + 8) + ',' + (y - 24) + ' ' + (x + 28) + ',' + (y - 20) + ' Q' + (x + 26) + ',' + (y + 2) + ' ' + x + ',' + (y + 4) + ' Z', '#4ade80') + shape('M' + x + ',' + (y + 16) + ' Q' + (x - 8) + ',' + (y - 10) + ' ' + (x - 28) + ',' + (y - 6) + ' Q' + (x - 26) + ',' + (y + 14) + ' ' + x + ',' + (y + 16) + ' Z', '#4ade80'); }
  function bus(x, y) { return rect(x, y, 64, 34, OIL, 5) + rect(x + 8, y + 7, 13, 11, '#e0f2fe', 2) + rect(x + 26, y + 7, 13, 11, '#e0f2fe', 2) + rect(x + 44, y + 7, 13, 11, '#e0f2fe', 2) + ball(x + 15, y + 37, 7, '#334155') + ball(x + 49, y + 37, 7, '#334155'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bus(50, 46) + sep(134) + rect(154, 52, 34, 44, '#fecaca', 3) + path('M160,50 V32 M168,50 V28 M176,50 V32 M184,50 V36', OIL, 6) + sep(208) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFat = centred(fat(48) + sep(134) + drop(160, 64, OIL), 89);
  var figSwap = centred(rect(48, 32, 12, 66, '#93c5fd', 4) + path('M68,64 H84 M76,56 V72', INK, 4) + tail(102, 38, 6) + ball(98, 38, 5, RD) + tail(102, 60, 6) + ball(98, 60, 5, RD) + tail(102, 82, 6) + ball(98, 82, 5, RD), 98);
  var figLayer = centred(rect(52, 28, 60, 34, OIL, 3) + rect(52, 62, 60, 34, '#bfdbfe', 3) + sep(130) + path('M150,40 V72 M142,62 L150,74 L158,62', BL, 5), 95);

  /* learning part 2 */
  var figWet = centred(coal(74, 78) + path('M62,52 Q56,44 62,36 M78,52 Q72,44 78,36', '#60a5fa', 4) + sep(112) + big(142, 74, 'CO', RD, 30) + big(183, 74, '+', INK, 28) + big(223, 74, 'H₂', BL, 30), 55);
  var figDry = centred(coal(74, 78) + arr(50, 96, 42, '#94a3b8') + sep(112) + big(142, 74, 'CO', RD, 30) + big(183, 74, '+', INK, 28) + big(223, 74, 'N₂', '#64748b', 30), 56);
  var figSyn = centred(big(66, 74, 'CO', RD, 26) + big(112, 74, 'H₂', BL, 26) + sep(138) + arr(152, 182, 64, INK) + sep(196) + rect(214, 40, 34, 56, '#ddd6fe', 5) + rect(222, 28, 18, 12, '#94a3b8', 2), 53);

  /* choosing */
  var figLoop = centred(leaf(84, 60) + sep(128) + big(168, 60, 'CO₂', '#64748b', 28) + path('M196,80 H146 M154,73 L144,80 L154,87', GN, 4) + sep(210) + bus(228, 46), 26);
  var figPrice = centred(path('M48,96 H112 M56,96 Q62,60 54,44 M72,96 Q74,56 80,40 M88,96 Q86,60 96,46 M104,96 Q104,66 112,56', GN, 5) + sep(130) + path('M164,34 V94 M138,49 L190,79 M190,49 L138,79', '#60a5fa', 5), 81);

  /* questions */
  var figC1 = card(path('M52,56 H96 M88,49 L98,56 M98,74 H54 M62,81 L52,74', INK, 5) + sep(114) + big(174, 74, 'CH₃OH', BL, 28) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(coal(74, 78) + path('M62,52 Q56,44 62,36 M78,52 Q72,44 78,36', '#60a5fa', 4) + sep(112) + ball(140, 64, 17, '#fff') + path('M140,53 V64 H148', INK, 4) + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(bus(50, 46) + sep(134) + leaf(172, 60) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M48,96 H112 M56,96 Q62,60 54,44 M72,96 Q74,56 80,40 M88,96 Q86,60 96,46 M104,96 Q104,66 112,56', GN, 5) + sep(130) + bus(146, 46) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rect(52, 28, 60, 34, OIL, 3) + rect(52, 62, 60, 34, '#bfdbfe', 3) + sep(130) + big(334, 84, '?', RED, 54), 126);
  function pot(x) { return shape('M' + (x - 22) + ',58 H' + (x + 22) + ' L' + (x + 17) + ',96 H' + (x - 17) + ' Z', '#94a3b8') + path('M' + (x + 22) + ',62 H' + (x + 42), INK, 5); }
  var figP4 = card(pot(72) + sep(130) + drop(160, 64, OIL) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(coal(74, 70) + big(116, 76, '+', INK, 30) + big(166, 76, 'H₂O', BL, 30) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(pot(72) + sep(130) + shape('M146,58 H198 V74 Q198,86 186,86 H158 Q146,86 146,74 Z', '#e0f2fe') + path('M172,88 V104', INK, 6) + path('M186,56 V38 Q186,30 178,30 H168 V40', '#64748b', 5) + sep(210) + big(334, 84, '?', RED, 54), 126);
  function keyy(x, y) { return ball(x, y, 9, OIL) + path('M' + (x + 10) + ',' + y + ' H' + (x + 40) + ' M' + (x + 30) + ',' + y + ' V' + (y + 9) + ' M' + (x + 38) + ',' + y + ' V' + (y + 9), INK, 4); }
  var figA2 = card('<circle cx="58" cy="62" r="14" fill="none" stroke="' + INK + '" stroke-width="5"/>' + keyy(84, 34) + keyy(90, 62) + keyy(84, 90) + sep(148) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(pot(72) + path('M58,102 Q62,110 58,114 M74,102 Q78,110 74,114', ORANGE, 4) + sep(130) + rect(152, 44, 32, 52, '#ddd6fe', 5) + rect(160, 32, 16, 12, '#94a3b8', 2) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(fat(48) + sep(134) + arr(148, 178, 64, INK) + sep(192) + tail(212, 38, 6) + tail(212, 60, 6) + tail(212, 82, 6) + sep(282) + tick(314, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-biofuel',
    version: 1,
    minutes: 45,
    summary: q('Dầu ăn đổi với methanol ra ester nhỏ, loãng, gọi là biodiesel. Than gặp hơi nước ra CO và H₂. Nguồn nào cũng có cái giá.', 'Cooking oil and methanol give small, runny esters: biodiesel. Coal and steam give CO and H₂. Each source has its price.'),
    terms: [q('biodiesel', 'biodiesel'), q('khí than', 'coal gas'), q('nhiên liệu sinh học', 'biofuel'), q('nhiên liệu hoá thạch', 'fossil fuel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC14', verified: '2026-12-27', title: q('Làm biodiesel từ dầu phế thải', 'Making biodiesel from waste oil (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xW3G4da3a7E' },
      { kind: 'video', lang: 'en', source: 'LajoyDoesChemistry', verified: '2026-12-27', title: q('Phản ứng tạo biodiesel trong 8 phút (tiếng Anh)', 'Biodiesel transesterification in 8 minutes'), url: 'https://www.youtube.com/watch?v=gsULqNAYmTA' }
    ],
    steps: {
      hook: {
        scenario: q('Một chiếc xe buýt chạy bằng dầu chiên khoai bỏ đi của các quán ăn. Nhưng rót thẳng dầu ấy vào bình thì chạy ít lâu là máy tắc. Người ta phải làm một việc với dầu trước đã.', 'A bus runs on frying oil thrown out by food stalls. But pour that oil straight in and the engine soon clogs. Something must be done to the oil first.'),
        prompt: q('Phải làm gì với dầu?', 'What must be done to it?'),
        figure: { svg: figHook, alt: q('Xe buýt và gói khoai chiên.', 'A bus and a bag of chips.') },
        options: [
          { text: q('Pha nước vào cho loãng', 'Thin it with water') },
          { text: q('Cắt phân tử dầu ra thành mẩu nhỏ', 'Cut its molecules into small pieces') },
          { text: q('Đun sôi thật lâu cho trong', 'Boil it until it turns clear') }
        ],
        answer: 2,
        reveal: q('Một phân tử dầu có ba cái đuôi dài dính chung vào glycerol, to và vướng nhau nên dầu đặc. Cho dầu gặp methanol, mỗi đuôi rời ra, bắt với một methanol thành ester nhỏ. Ester ấy loãng gần như dầu diesel, phun được thành sương mịn. Đó là biodiesel.', 'An oil molecule has three long tails on one glycerol: big, tangled, so the oil is thick. With methanol, each tail comes off and joins one methanol to make a small ester. That ester is nearly as runny as diesel and sprays as a fine mist. It is biodiesel.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-biofuel/fuel-lab',
        tasks: [
          { id: 'c11fu-t1', auto: true, text: q('Mở Carbon từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the carbon is from. Get 4 cases right on the first guess.') },
          { id: 'c11fu-t2', auto: true, text: q('Mở Dùng vậy ổn không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is that all right. Get 4 cases right on the first guess.') },
          { id: 'c11fu-t3', auto: false, text: q('Hỏi ba mẹ: dầu chiên cũ nhà mình đang bỏ đi đâu? Làm xong thì đánh dấu.', 'Ask your parents: where does our old frying oil go? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ chảo dầu tới bình nhiên liệu', 'From the pan to the tank'), items: [
              { svg: figFat, alt: q('Glycerol giữ ba đuôi dài, dầu đặc.', 'Glycerol holding three long tails; thick oil.'), text: q('**Chất béo**: ba đuôi dài gắn vào một **glycerol**. Phân tử to, vướng nhau nên **đặc**.', 'A **fat**: three long tails on one **glycerol**. Big, tangled molecules make it **thick**.') },
              { svg: figSwap, alt: q('Glycerol rời ra, ba đuôi thành ba ester.', 'Glycerol comes free; three tails, three esters.'), text: q('Thêm **methanol** CH₃OH: glycerol rời ra, mỗi đuôi thành một **methyl ester**. Đó là **biodiesel**.', 'Add **methanol**, CH₃OH: glycerol comes free and each tail becomes a **methyl ester**. That is **biodiesel**.') },
              { svg: figLayer, alt: q('Hai lớp, tháo lớp dưới.', 'Two layers; drain the lower one.'), text: q('**Xúc tác** kiềm giúp phản ứng nhanh. Để yên thì **glycerol** lắng xuống đáy, tháo ra bán riêng.', 'An alkaline **catalyst** speeds it up. Left to stand, **glycerol** sinks and is drained and sold.') }
          ] },
          { type: 'check', question: mc('c11fu-c1', 'explain',
            q('Phản ứng làm biodiesel chạy được cả hai chiều. Nhà máy cho dư methanol gấp đôi mức cần. Để làm gì?', 'The biodiesel reaction runs both ways. The factory adds twice the methanol it needs. What for?'),
            [
              [q('Để dầu nặng thêm và chìm xuống đáy bồn', 'To make the oil heavier so that it sinks in the tank'), q('Dầu chìm hay nổi có đổi được phản ứng không?', 'Would sinking or floating change the reaction?')],
              [q('Để đẩy phản ứng về phía ra biodiesel', 'To push the reaction toward biodiesel'), q('Phần methanol dư được thu lại dùng tiếp.', 'The methanol left over is recovered and used again.'), true],
              [q('Để biodiesel có mùi thơm dễ chịu hơn', 'To give the biodiesel a nicer smell'), q('Methanol có phải chất tạo mùi không?', 'Is methanol a perfume?')],
              [q('Để khỏi phải dùng tới chất xúc tác', 'To do without the catalyst'), q('Xúc tác giúp nhanh hơn. Cho dư chất thì đổi điều gì?', 'A catalyst gives speed. What does excess give?')]
            ],
            q('Đó là nguyên lí Le Chatelier: thêm chất ở một bên thì cân bằng dịch sang bên kia.', 'That is Le Chatelier’s principle: add more on one side, and the balance shifts to the other.'),
            { svg: figC1, alt: q('Hai mũi tên ngược chiều và methanol.', 'Two opposite arrows and methanol.') }) },
          { type: 'chain', title: q('Biến than thành khí', 'Turning coal into gas'), items: [
              { svg: figWet, alt: q('Than đỏ gặp hơi nước ra CO và H₂.', 'Red coal and steam give CO and H₂.'), text: q('**Khí than ướt**: C + H₂O ⇌ CO + H₂, ở chừng 1000 °C. Phản ứng này **thu nhiệt**.', '**Water gas**: C + H₂O ⇌ CO + H₂, at about 1000 °C. The reaction **takes in heat**.') },
              { svg: figDry, alt: q('Than đỏ gặp không khí ra CO và N₂.', 'Red coal and air give CO and N₂.'), text: q('**Khí than khô**: thổi **không khí** qua than dày, được CO lẫn nhiều **N₂**, cháy yếu hơn.', '**Producer gas**: blow **air** through deep coal. You get CO with much **N₂**, a weaker fuel.') },
              { svg: figSyn, alt: q('CO và H₂ ghép thành chất lỏng.', 'CO and H₂ joined into a liquid.'), text: q('Có **xúc tác**, CO và H₂ ghép lại thành **methanol**, xăng, dầu. Nước nào ít dầu mỏ hay làm vậy.', 'With a **catalyst**, CO and H₂ join into **methanol**, petrol or diesel. Countries short of crude oil do this.') }
          ] },
          { type: 'check', question: mc('c11fu-c2', 'predict',
            q('Than nóng đỏ gặp hơi nước thì thu nhiệt. Thợ lò cứ thổi hơi nước vào liên tục, không làm gì thêm. Chuyện gì xảy ra?', 'Red-hot coal takes in heat as it reacts with steam. The crew keeps blowing in steam and does nothing else. What happens?'),
            [
              [q('Than càng lúc càng nóng rồi chảy ra', 'The coal gets hotter and hotter, then melts'), q('Thu nhiệt là lấy nhiệt vào hay toả nhiệt ra?', 'Does it take heat in or give heat out?')],
              [q('Khí ra đều mãi cho tới lúc hết than', 'Gas flows evenly until the coal is gone'), q('Nhiệt cho phản ứng lấy từ đâu mãi được?', 'Where would all that heat keep coming from?')],
              [q('Than nguội dần, khí ra ít rồi ngưng', 'The coal cools, and gas dwindles and stops'), q('Phải thổi xen không khí cho than cháy nóng lại.', 'Air must be blown in by turns to heat it up again.'), true],
              [q('Hơi nước biến ngược lại thành than', 'The steam turns back into coal'), q('Trong nước có carbon không?', 'Is there carbon in water?')]
            ],
            q('Vì vậy lò khí than ngày xưa chạy theo nhịp: một lượt không khí cho nóng, một lượt hơi nước lấy khí.', 'So old gasworks ran to a rhythm: a turn of air to heat up, a turn of steam to make gas.'),
            { svg: figC2, alt: q('Than đỏ, hơi nước, đồng hồ.', 'Red coal, steam, a clock.') }) },
          { type: 'chain', title: q('Cái giá của mỗi nguồn', 'What each source costs'), items: [
              { svg: figLoop, alt: q('Cây hút CO₂ do xe thải ra.', 'A plant takes up CO₂ from a bus.'), text: q('**Nhiên liệu sinh học** trả lại CO₂ cây vừa hút. **Than, dầu mỏ** đưa thêm carbon **chôn từ xưa** lên trời.', '**Biofuel** returns CO₂ a plant just took in. **Coal and crude oil** add carbon **buried long ago**.') },
              { svg: figPrice, alt: q('Ruộng cây và bông tuyết.', 'A crop field and a snowflake.'), text: q('Biodiesel cần **đất, nước**, và **đông đặc** khi lạnh. Vì vậy hay **pha** vào dầu diesel thường.', 'Biodiesel needs **land and water**, and **sets** in the cold. So it is often **blended** into ordinary diesel.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ dầu là một chất. Thật ra mỗi loại dầu là hỗn hợp nhiều chất béo, đuôi dài ngắn khác nhau.', 'Here oil is drawn as one substance. Really each oil is a mix of many fats with different tails.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: carbon này mới lên khỏi đất hay vừa từ cây?', 'Ask: is this carbon fresh from the ground, or from a plant?') },
        keyPoints: [
          { svg: figSwap, alt: q('Dầu và methanol ra ester nhỏ.', 'Oil and methanol give small esters.'), text: q('Loãng hơn nên máy phun được.', 'Runnier, so engines can spray it.') },
          { svg: figWet, alt: q('Than và hơi nước ra CO, H₂.', 'Coal and steam give CO, H₂.'), text: q('Cháy được, và CO rất độc.', 'They burn, and CO is deadly.') },
          { svg: figLoop, alt: q('Đốt gì có carbon cũng ra CO₂.', 'Burning carbon always gives CO₂.'), text: q('Khác nhau ở chỗ carbon từ đâu.', 'What differs is where it came from.') }
        ],
        links: [
          { lesson: 'c11-equilibrium', note: q('Phản ứng tạo biodiesel là cân bằng. Cho dư methanol và tháo glycerol ra đều kéo nó về phía ta muốn.', 'Making biodiesel is an equilibrium. Extra methanol and draining glycerol both pull it our way.') },
          { lesson: 'c11-alcohol', note: q('Methanol và glycerol đều là alcohol: một chất có một nhóm OH, một chất có ba. Ở đây chúng đổi chỗ cho nhau.', 'Methanol and glycerol are both alcohols, with one OH group and with three. Here they trade places.') }
        ]
      },
      practice: {
        questions: [
          mc('c11fu-p1', 'find-error',
            q('Một bạn viết: “Biodiesel làm từ cây nên đốt không thải ra CO₂.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Biodiesel comes from plants, so burning it gives off no CO₂.” Where is the slip?'),
            [
              [q('Biodiesel không cháy được trong máy', 'Biodiesel cannot burn in an engine'), q('Xe chạy bằng gì nếu nó không cháy?', 'What would drive the bus then?')],
              [q('Biodiesel không hề làm từ dầu thực vật', 'Biodiesel is not made from plant oil at all'), q('Dầu nành, dầu cọ có làm được không?', 'Can soya or palm oil be used?')],
              [q('Cây không cần CO₂ để lớn lên', 'Plants do not need CO₂ to grow'), q('Lá lấy gì để làm ra đường?', 'What do leaves use to make sugar?')],
              [q('Vẫn thải, nhưng cây đã hút phần ấy trước', 'It does, but the plant took it in earlier'), q('Nợ cũ trả lại, không phải nợ mới.', 'It gives back a loan, not a new debt.'), true]
            ],
            q('Vẫn chưa sạch hẳn: máy cày, phân bón, xe chở và nhà máy đều tốn năng lượng. Dùng dầu bỏ đi thì lợi hơn trồng cây mới.', 'It is still not fully clean: tractors, fertiliser, transport and the plant all use energy. Waste oil beats growing a new crop.'),
            { svg: figP1, alt: q('Xe buýt và cái cây.', 'A bus and a plant.') }),
          mc('c11fu-p2', 'what-if',
            q('Nếu cả nước lấy phần lớn đất lúa để trồng cây lấy dầu chạy xe thì sao?', 'What if a country turned most of its rice land over to growing oil for vehicles?'),
            [
              [q('Xe chạy khoẻ hơn vì có dầu mới', 'Vehicles run better on fresh oil'), q('Cái mất đi ở đây là gì?', 'What is lost here?')],
              [q('Không có gì đổi, đất nào cũng như nhau', 'Nothing changes; land is land'), q('Đất ấy trước đây nuôi ai?', 'Who did that land feed before?')],
              [q('Thiếu gạo, giá đồ ăn tăng, nhà nghèo khổ trước', 'Rice runs short, food prices rise, and the poor suffer first'), q('Vì vậy người ta ưu tiên dầu thải, rơm, tảo.', 'So waste oil, straw and algae come first.'), true],
              [q('Lúa sẽ tự mọc trên đường', 'Rice will come up by itself on the roads'), q('Nhựa đường có trồng lúa được không?', 'Can rice grow on tarmac?')]
            ],
            q('Chọn nhiên liệu không chỉ là chuyện hoá học. Đất, nước và bữa cơm cũng phải tính vào.', 'Choosing a fuel is more than chemistry. Land, water and dinner count too.'),
            { svg: figP2, alt: q('Cánh đồng và xe buýt.', 'A field and a bus.') }),
          mc('c11fu-p3', 'explain',
            q('Phản ứng xong, để yên một đêm, hỗn hợp tự tách hai lớp. Glycerol nằm dưới. Vì sao?', 'After the reaction the mixture is left overnight and splits into two layers. Glycerol is at the bottom. Why?'),
            [
              [q('Vì glycerol là chất rắn nên phải rơi xuống đáy như hạt cát', 'Because glycerol is a solid and must fall like grains of sand'), q('Glycerol ở hiệu thuốc là chất rắn hay chất lỏng sánh?', 'Is chemist-shop glycerol solid, or a syrupy liquid?')],
              [q('Vì glycerol nặng hơn, lại ưa nước nên không tan trong ester', 'Because it is denser, and water-loving, so it will not mix with esters'), q('Ba nhóm OH níu nhau, không chịu lẫn vào đuôi dầu.', 'Its three OH groups cling together and shun the oily tails.'), true],
              [q('Vì ester bay hơi hết lên trên', 'Because the esters all evaporate upward'), q('Nếu bay hết thì lớp trên còn gì?', 'Then what would the top layer be?')],
              [q('Vì ban đêm Trái Đất hút glycerol mạnh hơn ban ngày', 'Because at night the Earth pulls harder on glycerol'), q('Ban đêm con có nặng hơn không?', 'Are you heavier at night?')]
            ],
            q('Glycerol thu được đem làm sạch rồi dùng trong kem dưỡng, kem đánh răng, thuốc ho.', 'The glycerol is purified and used in skin cream, toothpaste and cough syrup.'),
            { svg: figP3, alt: q('Bình có hai lớp chất lỏng.', 'A vessel with two layers.') }),
          {
            id: 'c11fu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 25 quán ăn, mỗi quán gom 8 kg dầu chiên cũ. Cứ 100 kg dầu thì ra chừng 10 kg glycerol. Thu được bao nhiêu kg glycerol?', 'There are 25 food stalls and each saves 8 kg of old frying oil. Each 100 kg of oil gives about 10 kg of glycerol. How many kg of glycerol?'),
            figure: { svg: figP4, alt: q('Chảo dầu và giọt dầu.', 'A pan and a drop of oil.') },
            answer: 20, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 200, feedback: q('Đó là khối lượng dầu. Glycerol chiếm mấy phần?', 'That is the oil. What share of it is glycerol?') },
              { value: 2000, feedback: q('Con nhân với 10 rồi. Cứ 100 kg mới ra 10 kg mà?', 'You multiplied by 10. Is it not 10 kg from each 100?') }
            ],
            wrongFeedback: q('Tính khối lượng dầu trước.', 'Find the mass of oil first.'),
            hint: q('25 × 8 rồi chia cho 10.', '25 × 8, then divide by 10.'),
            explain: q('25 × 8 = 200 kg dầu. 200 : 100 × 10 = 20 kg glycerol. Phần biodiesel thì gần bằng khối lượng dầu.', '25 × 8 = 200 kg of oil. 200 : 100 × 10 = 20 kg of glycerol. The biodiesel weighs about as much as the oil did.')
          },
          {
            id: 'c11fu-p5', type: 'order', kind: 'predict',
            prompt: q('Nhà máy biến dầu chiên cũ thành biodiesel theo thứ tự nào?', 'In what order does a plant turn old frying oil into biodiesel?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lọc cặn, sấy cho hết nước', 'Filter out crumbs and dry off water') },
              { text: q('Cho phản ứng với methanol và xúc tác', 'React with methanol and a catalyst') },
              { text: q('Để lắng, tháo glycerol ở đáy', 'Let it settle and drain the glycerol') },
              { text: q('Rửa sạch, sấy khô biodiesel', 'Wash and dry the biodiesel') }
            ],
            wrongFeedback: q('Vụn khoai còn trong dầu thì làm gì tiếp được?', 'With crumbs still in the oil, could you go on?'),
            hint: q('Lọc, phản ứng, tháo, rửa.', 'Filter, react, drain, wash.'),
            explain: q('Còn nước trong dầu thì xút biến một phần dầu thành xà phòng, nổi bọt và khó tách lớp.', 'With water left in it, the alkali turns some oil to soap, which foams and spoils the layers.')
          },
          mc('c11fu-p6', 'compute',
            q('Cho 12 kg carbon phản ứng vừa hết với 18 kg hơi nước, chỉ tạo khí CO và H₂. Hỗn hợp khí nặng bao nhiêu?', 'Exactly 12 kg of carbon reacts with 18 kg of steam, giving just CO and H₂. How heavy is the gas mixture?'),
            [
              [q('30 kg', '30 kg'), q('12 + 18 = 30 (kg). Khối lượng được bảo toàn.', '12 + 18 = 30 (kg). Mass is conserved.'), true],
              [q('28 kg', '28 kg'), q('Đó là riêng CO. Còn H₂ nữa thì sao?', 'That is the CO alone. What about the H₂?')],
              [q('18 kg', '18 kg'), q('Carbon có biến mất không?', 'Did the carbon vanish?')],
              [q('6 kg', '6 kg'), q('Con trừ rồi. Hai chất gộp lại hay lấy bớt?', 'You subtracted. Do they join or cancel?')]
            ],
            q('Trong đó có 28 kg CO và chỉ 2 kg H₂, nhưng về thể tích thì hai khí bằng nhau.', 'It holds 28 kg of CO and a mere 2 kg of H₂, yet the two gases take up equal volumes.'),
            { svg: figP6, alt: q('Than cộng nước.', 'Coal plus water.') })
        ]
      },
      apply: {
        intro: q('Can dầu của dì, chùm chìa khoá, và bếp của cậu.', 'Your aunt’s can of oil, a bunch of keys, and your uncle’s kitchen.'),
        questions: [
          mc('c11fu-a1', 'real-world',
            q('Quán của dì còn cả can dầu chiên đã đen. Con khuyên dì làm gì?', 'Your aunt’s stall has a whole can of blackened frying oil. What do you advise?'),
            [
              [q('Để nguội, đậy kín, giao cho nơi thu gom có giấy tờ để làm biodiesel', 'Let it cool, seal it, and give it to a licensed collector for biodiesel'), q('Dầu bỏ đi thành nhiên liệu, cống khỏi nghẹt.', 'Waste becomes fuel, and the drains stay clear.'), true],
              [q('Bán cho người lạ trả giá cao, họ mua về làm gì thì mình không cần hỏi', 'Sell it to a stranger who pays well, and never ask what they want it for'), q('Lỡ họ lọc lại rồi bán làm dầu ăn thì sao?', 'What if they filter it and sell it as cooking oil?')],
              [q('Đổ xuống cống rồi dội nước sôi', 'Pour it down the drain with boiling water'), q('Dầu nguội lại trong ống thì thành gì?', 'What becomes of it once it cools in the pipe?')],
              [q('Lọc lại cho trong rồi chiên thêm tuần nữa', 'Strain it clear and fry with it for another week'), q('Lọc có lấy được các chất hỏng tan trong dầu không?', 'Does straining remove spoiled stuff dissolved in it?')]
            ],
            q('Nhà ít dầu thì để nguội, thấm giấy hay đổ vào chai cũ đậy kín rồi bỏ rác. Đừng bưng chảo dầu còn nóng, dễ bỏng nặng.', 'With just a little, let it cool, soak it up or seal it in an old bottle and bin it. Do not carry a pan of hot oil; the burns are severe.'),
            { svg: figA1, alt: q('Chảo dầu và cái bồn rửa.', 'A pan of oil and a sink.') }),
          mc('c11fu-a2', 'connect',
            q('Chùm chìa khoá có ba chìa to, nhét vào túi quần thì cộm. Con tháo từng chìa ra, chìa nào cũng lọt túi dễ dàng. Giống ý nào?', 'A ring with three big keys is a lump in your pocket. You take the keys off, and each one slips in easily. Which idea is that like?'),
            [
              [q('Than nguội vì hơi nước', 'Steam cooling the coal'), q('Ở đây có gì nóng rồi nguội không?', 'Is anything hot here?')],
              [q('Cây hút lại CO₂', 'Plants taking back CO₂'), q('Có thứ gì đi vòng rồi quay về không?', 'Does anything go round and come back?')],
              [q('Ghép CO với H₂ thành xăng', 'Joining CO and H₂ up to make petrol'), q('Con đang ghép lại hay tháo ra?', 'Are you joining or taking apart?')],
              [q('Tách dầu thành ba ester', 'Splitting oil into three esters'), q('Mẩu nhỏ rời nhau thì trượt dễ hơn.', 'Small loose pieces slip along easily.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tháo chìa thì vòng vẫn vậy. Còn trong dầu, mỗi đuôi phải bắt tay với một phân tử methanol mới rời được.', 'The picture breaks at one point: a key just comes off. In oil, each tail must join hands with a methanol molecule before it can leave.'),
            { svg: figA2, alt: q('Vòng và ba chìa khoá.', 'A ring and three keys.') }),
          {
            id: 'c11fu-a3', type: 'open', kind: 'explain',
            prompt: q('Cậu xem một video rồi khoe: “Tối nay cậu nấu biodiesel ngay trong bếp, có methanol với xút là xong!” Con nói gì?', 'Your uncle watched a video and boasts: “Tonight I will make biodiesel in the kitchen. All I need is methanol and caustic soda!” What do you say?'),
            figure: { svg: figA3, alt: q('Nồi trên bếp và chai methanol.', 'A pot on the stove and a bottle of methanol.') },
            points: [
              q('Methanol rất độc, có thể gây mù hay chết.', 'Methanol is very poisonous; it can blind or kill.'),
              q('Hơi methanol bắt lửa, bếp ga là mồi.', 'Its vapour catches fire, and a stove would light it.'),
              q('Xút làm bỏng da và mắt.', 'Caustic soda burns skin and eyes.')
            ],
            model: q('Con nói cậu ơi, đừng làm. Methanol uống nhầm hay hít nhiều có thể mù, có thể chết. Hơi nó gặp bếp ga là bắt lửa, mà lửa methanol rất khó thấy. Xút văng vào mắt thì bỏng nặng. Mình gom dầu cũ giao cho nơi thu mua có giấy tờ là được rồi.', 'I would say please do not. Swallowing methanol, or breathing a lot of it, can blind or kill. Its vapour catches fire from a stove, and that flame is hard to see. Caustic soda in the eye is a terrible burn. Let us save the old oil for a licensed collector instead.'),
            explain: q('Ai lỡ uống methanol hay thấy mờ mắt sau khi hít thì gọi 115 ngay. Xút vào mắt thì xả nước sạch liên tục trong lúc chờ.', 'If someone swallows methanol, or their sight blurs after breathing it, call 115 at once. For caustic soda in the eye, keep rinsing with clean water while you wait.')
          }
        ],
        mission: q('Cho một muỗng dầu ăn vào ngăn mát tủ lạnh, một muỗng để ngoài. Hôm sau nghiêng cả hai: muỗng nào chảy chậm hơn? Đoán xem xe chạy dầu ấy gặp gì khi trời lạnh.', 'Put a spoonful of cooking oil in the fridge and leave one out. Next day tilt both: which runs more slowly? Guess what trouble a vehicle on that oil would meet in the cold.')
      },
      review: {
        cards: [
          { id: 'c11fu-r1', front: q('Biodiesel là gì về mặt hoá học?', 'What is biodiesel, chemically?'), back: q('Methyl ester của acid béo.', 'Methyl esters of fatty acids.') },
          { id: 'c11fu-r2', front: q('Vì sao không rót thẳng dầu ăn vào máy?', 'Why not pour cooking oil straight in?'), back: q('Dầu quá đặc, phun không thành sương, làm tắc máy.', 'It is too thick to spray as a mist, and clogs the engine.') },
          { id: 'c11fu-r3', front: q('Khí than ướt gồm những khí nào?', 'Which gases make up water gas?'), back: q('CO và H₂.', 'CO and H₂.') },
          { id: 'c11fu-r4', front: q('Vì sao phải thổi xen không khí vào lò khí than ướt?', 'Why blow air into a water-gas furnace by turns?'), back: q('Phản ứng với hơi nước thu nhiệt, than sẽ nguội.', 'The steam reaction takes in heat and cools the coal.') },
          { id: 'c11fu-r5', front: q('Vì sao không tự làm biodiesel ở nhà?', 'Why not make biodiesel at home?'), back: q('Methanol độc và dễ cháy, xút gây bỏng.', 'Methanol is poisonous and flammable; caustic soda burns.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
