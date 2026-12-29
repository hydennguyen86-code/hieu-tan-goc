/* Lesson: p10-ladder — Thang dựa tường: cân bằng lực và moment, ma sát ở chân thang tăng khi trèo cao, quy tắc 4:1 (Vật lí 10, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-ladder/lean-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function lad(x0, y0, x1, y1) { var i, s = 'M' + x0 + ',' + y0 + ' L' + x1 + ',' + y1 + ' M' + (x0 + 9) + ',' + y0 + ' L' + (x1 + 9) + ',' + y1, n = 5, t; for (i = 1; i <= n; i += 1) { t = i / (n + 1); s += ' M' + (x0 + (x1 - x0) * t).toFixed(1) + ',' + (y0 + (y1 - y0) * t).toFixed(1) + ' H' + (x0 + (x1 - x0) * t + 9).toFixed(1); } return path(s, BN, 4); }
  var BN = '#b45309';
  function wall(x) { return path('M' + x + ',22 V98 H56', INK, 5); }
  function man(x, y, c) { return ball(x, y, 6, SK) + rect(x - 5, y + 7, 10, 15, c, 3); }
  function ar(x, y, dx, dy, c) { var l = Math.sqrt(dx * dx + dy * dy), u = dx / l, v = dy / l, ex = x + dx, ey = y + dy; return path('M' + x + ',' + y + ' L' + ex + ',' + ey + ' M' + (ex - 7 * u + 5 * v).toFixed(1) + ',' + (ey - 7 * v - 5 * u).toFixed(1) + ' L' + ex + ',' + ey + ' L' + (ex - 7 * u - 5 * v).toFixed(1) + ',' + (ey - 7 * v + 5 * u).toFixed(1), c, 4); }
  var figHook = q2(wall(150) + lad(92, 96, 138, 32) + man(108, 34, BL) + path('M84,86 L74,86 M84,92 L70,92', RD, 4));

  /* learning part 1 */
  var figForces = mid(wall(150) + lad(92, 96, 138, 34) + ar(138, 34, -24, 0, RD) + ar(82, 90, 22, 0, GN) + ar(74, 56, 0, 24, BL));
  var figLow = mid(wall(150) + lad(92, 96, 138, 34) + man(90, 66, BL) + ar(138, 34, -13, 0, RD));
  var figHigh = mid(wall(150) + lad(92, 96, 138, 34) + man(116, 38, BL) + ar(72, 90, 28, 0, GN));

  /* learning part 2 */
  var figFlat = mid(wall(150) + lad(62, 96, 138, 62) + ar(100, 40, -28, 0, RD));
  var figSteep = mid(wall(150) + lad(122, 96, 139, 28) + ar(100, 40, 14, 0, GN));
  var figRule = mid(wall(150) + lad(130, 96, 138, 30) + path('M66,30 V96 M60,30 H72 M60,96 H72', BL, 4) + S.t(86, 70, '4', '4', { size: 24, weight: 800, fill: BL }) + S.t(112, 90, '1', '1', { size: 24, weight: 800, fill: RD }));

  /* learning part 3 */
  var figThree = mid(path('M86,22 V98 M122,22 V98 M86,38 H122 M86,56 H122 M86,74 H122 M86,92 H122', BN, 5) + ball(90, 38, 6, SK) + ball(118, 38, 6, SK) + rect(90, 67, 12, 8, INK, 2) + rect(110, 85, 12, 8, GY, 2));
  var figWire = mid(path('M60,30 Q104,42 150,30', INK, 4) + lad(78, 98, 100, 48) + '<path d="M132,48 L120,68 H130 L122,88 L144,62 H133 L140,48 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');

  /* questions */
  var figC1 = q2(wall(150) + lad(92, 96, 138, 34));
  var figC2 = q2(wall(150) + lad(136, 96, 140, 28));
  var figP1 = q2(wall(150) + lad(64, 96, 138, 58));
  var figP2 = q2(path('M150,22 V98', '#38bdf8', 7) + path('M56,98 H150', '#38bdf8', 7) + lad(104, 94, 136, 34));
  var figP3 = q2(wall(150) + lad(102, 96, 138, 32) + man(76, 66, OR) + path('M80,76 L98,84', INK, 4));
  var figP4 = q2(wall(150) + lad(118, 96, 138, 30) + man(106, 46, BL));
  var figP5 = ABC;
  var figP6 = q2(wall(150) + lad(122, 96, 138, 30) + path('M118,106 H150', RD, 4) + S.t(80, 74, '?', '?', { size: 30, weight: 800, fill: RD }));
  var figA1 = q2(path('M60,52 L104,24 L150,52 V98 H60 Z', INK, 4) + ball(124, 32, 7, RD) + lad(66, 98, 82, 46));
  var figA2 = q2(rect(142, 26, 8, 72, BN, 1) + path('M56,98 H150', BN, 7) + '<path d="M96,92 L132,40 L141,46 L105,94 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA3 = q2(rect(66, 84, 22, 14, RD, 1) + rect(66, 70, 22, 14, OR, 1) + rect(100, 84, 22, 14, RD, 1) + path('M78,66 L88,24 M112,82 L102,24 M82,50 H106 M85,38 H104', BN, 5));
  var figSummary = figHigh;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-ladder',
    version: 1,
    minutes: 45,
    summary: q('Thang dựa đứng yên khi tường đẩy ra bằng ma sát ở chân đẩy vào. Trèo càng cao, đặt càng xoải thì cần ma sát càng lớn. Tỉ lệ tốt là 4 cao, 1 ngang.', 'A leaning ladder rests when the wall’s push equals friction at the foot. Climbing higher or a flatter slope needs more. Use 4 up, 1 out.'),
    terms: [q('ma sát nghỉ', 'static friction'), q('moment lực', 'moment of a force'), q('phản lực', 'normal force'), q('cân bằng', 'equilibrium')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Mai Linh', verified: '2026-12-27', title: q('Đặt thang dựa tường thế nào cho an toàn', 'How to lean a ladder safely (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zN_SAKlxPy0' },
      { kind: 'video', lang: 'en', source: 'HSE TRAINING GUIDE', verified: '2026-12-27', title: q('Quy tắc 4:1 và góc 75° (tiếng Anh)', 'The 4:1 rule and the 75° angle'), url: 'https://www.youtube.com/watch?v=ADPibdPq0Ys' }
    ],
    steps: {
      hook: {
        scenario: q('Ba dựng thang vào tường để hái xoài. Buông tay, thang đứng yên. Ba bước lên hai bậc, vẫn êm. Ba leo tiếp, vừa với tay tới trái xoài thì chân thang tuột ra, kêu “rẹt”. May ba kịp ôm nhánh cây. Sàn vẫn vậy, thang vẫn vậy.', 'Dad leans a ladder on the wall to pick mangoes. He lets go and it stands. Two rungs up, all is well. He climbs on, and just as he reaches a mango the foot of the ladder shoots out with a screech. Luckily he grabs a branch. Same floor, same ladder.'),
        prompt: q('Sao lúc đầu yên, lên cao lại tuột?', 'Why steady at first, yet slipping higher up?'),
        figure: { svg: figHook, alt: q('Người trèo trên thang, chân thang bị tuột.', 'A climber on a ladder whose foot is slipping.') },
        options: [
          { text: q('Càng lên cao người càng nặng', 'People get heavier up high') },
          { text: q('Bức tường bị mềm đi', 'The wall went soft') },
          { text: q('Lên cao cần nhiều ma sát hơn', 'Higher needs more friction') }
        ],
        answer: 2,
        reveal: q('Càng lên cao, chân thang càng cần nhiều ma sát. Sức nặng của ba ở trên cao có cánh tay đòn dài, ép đầu thang vào tường mạnh hơn. Tường đẩy lại mạnh hơn, và chân thang bị đẩy ra. Khi ma sát hết mức chịu được, thang tuột.', 'The higher the climber, the more friction the foot needs. Dad’s weight up high has a long lever arm and presses the top harder on the wall. The wall pushes back harder, and the foot is driven outwards. Once friction reaches its limit, the ladder goes.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-ladder/lean-lab',
        tasks: [
          { id: 'p10ld-t1', auto: true, text: q('Mở Bám hay trượt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Grip or slide. Get 4 cases right on the first guess.') },
          { id: 'p10ld-t2', auto: true, text: q('Mở An toàn quanh cái thang. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe around ladders. Get 4 cases right on the first guess.') },
          { id: 'p10ld-t3', auto: false, text: q('Dựng cây thước dựa vào chồng sách trên mặt bàn. Nhích chân thước ra từng chút. Nghiêng tới đâu thì nó tuột? Lót khăn rồi thử lại. Rồi đánh dấu.', 'Lean a ruler on a stack of books on a table. Move its foot out bit by bit. At what slope does it slip? Put a cloth under it and try again. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba lực giữ cái thang', 'The forces that hold a ladder'), items: [
              { svg: figForces, alt: q('Thang dựa tường với ba mũi tên lực.', 'A leaning ladder with three force arrows.'), text: q('**Trọng lực** kéo xuống. Tường **đẩy ra**. **Ma sát** ở chân **đẩy vào**. Hai lực ngang phải **bằng nhau**.', '**Gravity** pulls down. The wall **pushes out**. **Friction** at the foot **pushes in**. The two sideways forces must be **equal**.') },
              { svg: figLow, alt: q('Người đứng ở bậc thấp.', 'A person on a low rung.'), text: q('Lấy **moment** quanh chân thang: sức nặng ở **gần chân** có **cánh tay đòn** ngắn.', 'Take **moments** about the foot: a weight **near the foot** has a short **lever arm**.') },
              { svg: figHigh, alt: q('Người đứng gần đỉnh, mũi tên ma sát dài.', 'A person near the top with a long friction arrow.'), text: q('**Cánh tay đòn dài** hơn thì tường đẩy mạnh hơn. **Ma sát** cũng phải **lớn theo**.', 'A **longer lever arm** makes the wall push harder. **Friction** must **grow to match**.') }
          ] },
          { type: 'check', question: mc('p10ld-c1', 'predict',
            q('Thang dựa tường trên sàn hơi trơn. Lan nặng 45 kg trèo từ dưới lên từ từ. Lúc nào chân thang dễ trượt nhất?', 'A ladder leans on a wall over a slightly slick floor. Lan, 45 kg, climbs slowly from the bottom. When is its foot most likely to slip?'),
            [
              [q('Ngay bậc đầu tiên', 'On the first rung'), q('Lúc đó sức nặng ở gần chân thang, có làm thang ngả mạnh không?', 'Her weight is near the foot; does it tip the ladder much?')],
              [q('Lúc gần lên tới đỉnh', 'When near the top'), q('Sức nặng đặt cao thì tường và sàn phải đẩy mạnh hơn.', 'With weight up high, wall and floor must push harder.'), true],
              [q('Lúc nào cũng như nhau', 'The same all the way'), q('Cánh tay đòn của sức nặng có đổi không?', 'Does the lever arm of her weight change?')],
              [q('Lúc cái thang phát hiện ra chiều nay có phim hay nên vội vàng bỏ về nhà', 'When the ladder finds out there is a good film on this afternoon and rushes off home'), q('Thang có xem phim không?', 'Do ladders watch films?')]
            ],
            q('Nên “dưới thấy vững” chưa chắc là “lên trên vẫn vững”.', 'So “steady down here” does not mean “steady up there”.'),
            { svg: figC1, alt: q('Thang dựa vào tường.', 'A ladder leaning on a wall.') }) },
          { type: 'chain', title: q('Nghiêng bao nhiêu là vừa', 'How much slope is right'), items: [
              { svg: figFlat, alt: q('Thang đặt rất xoải.', 'A ladder at a very flat slope.'), text: q('Thang **quá xoải**: chân bị đẩy ra rất mạnh, **ma sát** không theo nổi.', '**Too flat**: the foot is driven out hard and **friction** cannot keep up.') },
              { svg: figSteep, alt: q('Thang đặt dốc.', 'A ladder at a steep slope.'), text: q('**Dốc hơn** thì cần **ít ma sát** hơn hẳn.', 'A **steeper** ladder needs far **less friction**.') },
              { svg: figRule, alt: q('Thang với số 4 theo chiều cao, số 1 theo chiều ngang.', 'A ladder marked 4 for height and 1 for width.'), text: q('Thợ dùng **quy tắc 4:1**: cao **4** phần thì chân cách tường **1** phần, góc khoảng **75°**.', 'Builders use the **4:1 rule**: **4** parts up, **1** part out, an angle of about **75°**.') }
          ] },
          { type: 'check', question: mc('p10ld-c2', 'explain',
            q('Có người dựng thang gần như thẳng đứng, sát tường. Chân thang khó trượt lắm. Sao vẫn nguy hiểm?', 'Someone sets a ladder almost upright against the wall. Its foot hardly slips. Why is it still dangerous?'),
            [
              [q('Thang sẽ dài ra', 'The ladder gets longer'), q('Thang có tự đổi chiều dài không?', 'Can a ladder change its length?')],
              [q('Tường sẽ bị nóng', 'The wall heats up'), q('Dựa vào có làm tường nóng không?', 'Does leaning heat a wall?')],
              [q('Dễ ngã ngửa ra sau', 'It can tip backwards'), q('Trọng tâm người trèo nằm sau chân thang là cả thang lật ra.', 'Once the climber’s weight is behind the feet, it all tips back.'), true],
              [q('Vì đứng thẳng quá lâu nên cái thang mỏi lưng, ngáp dài rồi xin phép nằm xuống ngủ trưa', 'After standing straight for so long the ladder gets a sore back, yawns and asks to lie down for a nap'), q('Thang có biết mỏi không?', 'Can a ladder get tired?')]
            ],
            q('Người ta chọn góc ở giữa: đủ dốc để không trượt, đủ nghiêng để không lật.', 'So people choose an angle in between: steep enough not to slide, sloping enough not to tip.'),
            { svg: figC2, alt: q('Thang gần như thẳng đứng sát tường.', 'A ladder almost upright by a wall.') }) },
          { type: 'chain', title: q('Ngoài công thức', 'Beyond the formula'), items: [
              { svg: figThree, alt: q('Hai tay và một chân trên bậc thang.', 'Two hands and one foot on the rungs.'), text: q('Người lớn trèo luôn giữ **ba điểm chạm**: hai tay một chân, hoặc **hai chân một tay**.', 'Adults keep **three points of contact**: two hands and a foot, or **two feet and a hand**.') },
              { svg: figWire, alt: q('Thang gần dây điện, có tia sét vàng.', 'A ladder near a power line with a yellow bolt.'), text: q('**Thang kim loại dẫn điện**. Không bao giờ dựng gần **dây điện**.', '**Metal ladders conduct**. Never set one up near **power lines**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi tường trơn hoàn toàn. Tường thật cũng có ma sát, giúp thêm một chút.', 'We treat the wall as perfectly slick. A real wall has friction too, which helps a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lực nào đẩy chân thang ra, lực nào giữ nó lại?', 'Ask: which force drives the foot out, and which holds it back?') },
        keyPoints: [
          { svg: figForces, alt: q('Tường đẩy ra, ma sát đẩy vào.', 'The wall pushes out, friction pushes in.'), text: q('Hai lực ngang phải bằng nhau.', 'The two sideways forces must match.') },
          { svg: figHigh, alt: q('Trèo càng cao càng cần ma sát.', 'Climbing higher needs more friction.'), text: q('Vì cánh tay đòn dài ra.', 'The lever arm gets longer.') },
          { svg: figRule, alt: q('Cao 4 phần, ngang 1 phần.', '4 parts up, 1 part out.'), text: q('Đủ dốc, mà không lật.', 'Steep enough, yet it will not tip.') }
        ],
        links: [
          { lesson: 'p10-moment', note: q('Con đã biết moment bằng lực nhân cánh tay đòn, và vật cân bằng thì các moment bù nhau. Ở đây ta lấy trục quay là chân thang.', 'You know that a moment is force times lever arm, and that moments cancel in balance. Here the pivot is the foot of the ladder.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ld-p1', 'find-error',
            q('Bạn nói: “Kéo chân thang ra thật xa tường cho vững, như mình đứng dạng chân vậy.” Nhầm ở đâu?', 'A friend says, “Pull the foot far out from the wall to make it steady, like standing with legs apart.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thang nằm càng xoải thì chân bị đẩy ra ít hay nhiều?', 'The flatter it lies, is the foot pushed out less or more?')],
              [q('Phải kéo xa thêm nữa', 'It must go further still'), q('Kéo mãi thì thang nằm ở đâu?', 'Keep pulling and where does it end up?')],
              [q('Đứng dạng chân cũng không vững', 'Legs apart is not steady'), q('Thử đẩy nhẹ một bạn xem?', 'Try a gentle push on a friend?')],
              [q('Thang chỉ có chân ở một phía; nằm càng xoải thì ma sát ở chân phải càng lớn mới giữ nổi, nên càng dễ trượt', 'A ladder has feet on just one side; the flatter it lies, the more friction the foot needs, so it slides more easily'), q('Người dạng chân thì có hai bên chống lại nhau.', 'A person with legs apart is propped from both sides.'), true]
            ],
            q('Thang chữ A mới giống người dạng chân: hai bên chống nhau và có thanh khoá giữ.', 'A stepladder is more like legs apart: two sides prop each other, held by a locking bar.'),
            { svg: figP1, alt: q('Thang nằm xoải.', 'A ladder lying at a flat angle.') }),
          mc('p10ld-p2', 'what-if',
            q('Giả sử sàn trơn tuyệt đối, tường cũng trơn tuyệt đối. Dựng thang nghiêng một góc 80° rồi buông tay. Thang sẽ ra sao?', 'Suppose floor and wall are both perfectly slick. You lean a ladder at 80° and let go. What happens to it?'),
            [
              [q('Vẫn đứng vì rất dốc', 'It stands, being so steep'), q('Tường đẩy ra ngang, lực nào chống lại?', 'The wall pushes sideways; what opposes it?')],
              [q('Dính chặt vào tường', 'It sticks to the wall'), q('Tường trơn thì giữ được gì?', 'What can a slick wall hold?')],
              [q('Trượt ngã ngay', 'It slides down at once'), q('Không có lực ngang nào cân bằng với lực đẩy của tường.', 'No sideways force balances the push of the wall.'), true],
              [q('Đứng một chân xoay vòng như nghệ sĩ ba lê và chờ khán giả vỗ tay', 'It spins on one foot like a ballet dancer and waits for the audience to clap'), q('Lực nào làm nó xoay?', 'What force would spin it?')]
            ],
            q('Trong đời thật luôn có chút ma sát, nên thang dốc mới đứng được.', 'In real life there is always some friction, which is why a steep ladder stands.'),
            { svg: figP2, alt: q('Thang trên sàn và tường trơn màu xanh.', 'A ladder on slick blue floor and wall.') }),
          mc('p10ld-p3', 'explain',
            q('Thợ hay nhờ một người đứng dưới, đạp chân lên bậc thấp nhất để giữ thang. Vì sao cách này giúp chân thang khó trượt hơn?', 'Builders often have a helper stand with a foot on the lowest rung. Why does that make the foot of the ladder harder to slide?'),
            [
              [q('Để đếm bậc cho đúng', 'To count the rungs'), q('Đếm có tạo ra lực không?', 'Does counting make a force?')],
              [q('Sức nặng ở ngay chân thang ép nó xuống sàn, ma sát tối đa tăng, mà hầu như không làm thang ngả thêm', 'Weight right at the foot presses it to the floor and raises the greatest possible friction, with almost no extra tipping'), q('Lực ép tăng, còn cánh tay đòn gần bằng không.', 'More pressing force, and a lever arm close to zero.'), true],
              [q('Để thang nhẹ bớt', 'To make it lighter'), q('Thêm người thì nhẹ đi sao?', 'Lighter with one more person?')],
              [q('Để che gió cho thang', 'To block the wind'), q('Trong nhà không gió thì sao?', 'What about indoors?')]
            ],
            q('Người giữ thang nên nhìn thang, đội nón bảo hộ, đừng bấm điện thoại.', 'The helper should watch the ladder, wear a hard hat and put the phone away.'),
            { svg: figP3, alt: q('Người đứng giữ chân thang.', 'A helper holding the foot of a ladder.') }),
          {
            id: 'p10ld-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đầu thang tựa tường trơn ở độ cao 4 m, chân cách tường 1 m. Một người nặng 600 N đứng đúng giữa thang. Bỏ qua trọng lượng thang. Ma sát ở chân thang bằng bao nhiêu?', 'The top rests on a slick wall 4 m up, and the foot is 1 m from the wall. A person weighing 600 N stands exactly halfway. Ignore the ladder’s weight. How large is the friction at the foot?'),
            figure: { svg: figP4, alt: q('Người đứng giữa thang.', 'A person halfway up a ladder.') },
            answer: 75, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 150, feedback: q('Đứng giữa thang thì cánh tay đòn chỉ bằng nửa thôi.', 'Halfway up, the lever arm is just half.') },
              { value: 300, feedback: q('Còn phải chia cho độ cao đầu thang.', 'You still have to divide by the height of the top.') }
            ],
            wrongFeedback: q('Lấy moment quanh chân thang.', 'Take moments about the foot.'),
            hint: q('Người: 600 × 0,5. Tường: lực × 4.', 'Person: 600 × 0.5. Wall: force × 4.'),
            explain: q('Tường đẩy ra bao nhiêu thì ma sát ở chân phải kéo vào bấy nhiêu.', 'Whatever the wall pushes out, friction at the foot must push back in.')
          },
          {
            id: 'p10ld-p5', type: 'order', kind: 'predict',
            prompt: q('Người lớn dùng thang đúng cách: xếp thứ tự.', 'An adult uses a ladder properly: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Xem thang và nền có chắc không', 'Check the ladder and the ground') },
              { text: q('Dựng thang đúng độ nghiêng', 'Set it at the proper slope') },
              { text: q('Có người giữ chân thang', 'Have someone hold the foot') },
              { text: q('Trèo lên, mặt nhìn vào thang', 'Climb, facing the ladder') }
            ],
            wrongFeedback: q('Việc nào phải làm khi thang còn nằm dưới đất?', 'What must be done while the ladder still lies on the ground?'),
            hint: q('Xem, dựng, giữ, trèo.', 'Check, set, hold, climb.'),
            explain: q('Phát hiện bậc nứt lúc đang ở trên cao thì muộn rồi.', 'Finding a cracked rung when already up high is too late.')
          },
          mc('p10ld-p6', 'compute',
            q('Đầu thang sẽ tựa vào tường ở độ cao 6 m. Theo quy tắc bốn phần cao, một phần ngang, chân thang đặt cách tường bao xa?', 'The top will rest on the wall 6 m up. By the rule of four parts up to one part out, how far from the wall does the foot go?'),
            [
              [q('1,5 m', '1.5 m'), q('Lấy độ cao chia bốn.', 'Divide the height by four.'), true],
              [q('24 m', '24 m'), q('Con nhân thay vì chia.', 'You multiplied when you should divide.')],
              [q('4,5 m', '4.5 m'), q('Đó là phần còn lại sau khi bớt một phần tư.', 'That is what is left after taking off a quarter.')],
              [q('3 m', '3 m'), q('Đó là một nửa độ cao.', 'That is half the height.')]
            ],
            q('Góc với mặt đất lúc này khoảng 76°.', 'The angle with the ground is then about 76°.'),
            { svg: figP6, alt: q('Thang dựa, khoảng cách dưới chân đánh dấu đỏ.', 'A leaning ladder with the gap at its foot marked in red.') })
        ]
      },
      apply: {
        intro: q('Trái banh trên mái, cuốn sách nghiêng, và cái bóng đèn của ông.', 'A ball on the roof, a leaning book and Grandpa’s light bulb.'),
        questions: [
          mc('p10ld-a1', 'real-world',
            q('Trái banh mắc trên mái nhà. Ngoài sân có sẵn cái thang, ba mẹ đi vắng. Nam muốn leo lên lấy. Con nên làm gì?', 'A ball is stuck on the roof. There is a ladder in the yard and the parents are out. Nam wants to climb up. What should you do?'),
            [
              [q('Giữ Nam lại, chơi trò khác, chờ người lớn về lấy', 'Stop Nam, play something else and wait for an adult'), q('Trái banh chờ được. Ngã từ mái nhà thì không làm lại được.', 'A ball can wait. A fall from a roof cannot be undone.'), true],
              [q('Giữ thang cho Nam leo', 'Hold it while Nam climbs'), q('Con có đủ sức giữ khi thang trượt không?', 'Could you hold it if it slid?')],
              [q('Leo thật nhanh cho xong', 'Climb quickly to be done'), q('Leo nhanh thì vững hơn sao?', 'Is faster any steadier?')],
              [q('Gọi điện cho trái banh, xin lỗi vì đã đá nó mạnh quá, rồi năn nỉ nó tự nhảy xuống', 'Phone the ball, apologise for kicking it so hard, and beg it to jump down by itself'), q('Banh có nghe điện thoại không?', 'Do balls answer the phone?')]
            ],
            q('Nếu có người ngã từ trên cao: đừng kéo dậy, gọi 115 và người lớn.', 'If someone falls from a height: do not pull them up; call 115 and an adult.'),
            { svg: figA1, alt: q('Mái nhà, trái banh đỏ và cái thang.', 'A roof, a red ball and a ladder.') }),
          mc('p10ld-a2', 'connect',
            q('Cuốn sách dựng nghiêng một mình trên kệ gỗ bóng. Nghiêng ít thì yên, nghiêng nhiều thì tuột dần rồi nằm bẹp. Giống điều gì trong bài?', 'A lone book leans on a glossy shelf. At a small tilt it stays; tilted more, it creeps and ends up flat. What in the lesson is this like?'),
            [
              [q('Người giữ đạp lên bậc dưới', 'A helper on the low rung'), q('Có ai ép chân cuốn sách không?', 'Is anyone pressing the book’s foot?')],
              [q('Thang dốc quá thì ngã ngửa', 'Too steep tips backwards'), q('Sách ngã ngược ra hay tuột xuống?', 'Did the book tip back or slide down?')],
              [q('Trèo lên cao dần', 'Climbing higher and higher'), q('Có vật nào đi lên cuốn sách không?', 'Is anything moving up the book?')],
              [q('Đặt càng xoải thì phía dưới càng cần bám mạnh, tới lúc mặt đỡ không giữ nổi nữa là tuột đi', 'The flatter it is set, the harder its lower edge has to hold on, until the surface can no longer cope'), q('Kệ bóng nên ma sát tối đa nhỏ.', 'A glossy shelf offers little friction.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: không ai trèo lên cuốn sách, nên lực cần để giữ nó không tăng dần theo thời gian.', 'The picture breaks at one point: no one climbs the book, so the force it needs does not grow with time.'),
            { svg: figA2, alt: q('Cuốn sách đỏ dựa nghiêng trên kệ.', 'A red book leaning on a shelf.') }),
          {
            id: 'p10ld-a3', type: 'open', kind: 'explain',
            prompt: q('Ông ngoại muốn thay bóng đèn. Thang hơi ngắn, ông kê hai viên gạch chồng lên nhau dưới một chân, một viên dưới chân kia. Con nói gì với ông?', 'Grandpa wants to change a bulb. The ladder is a little short, so he puts two stacked bricks under one leg and one under the other. What do you say?'),
            figure: { svg: figA3, alt: q('Cái thang kê trên gạch.', 'A ladder standing on bricks.') },
            points: [
              q('Kê gạch chênh nhau thì thang lật, ông té đau.', 'Uneven bricks tip the ladder and he could be hurt.'),
              q('Nêu cách khác: thang dài hơn, nhờ người trẻ.', 'Offer another way: a longer ladder, a younger adult.'),
              q('Nói nhẹ nhàng, không chê ông già yếu.', 'Speak gently, without calling him old and weak.')
            ],
            model: q('Con nói: “Ông ơi, khoan leo nha. Hai bên gạch cao thấp khác nhau, thang lật là ông té đau lắm. Chiều ba về, ba mượn thang dài của chú Tư, ông đứng dưới chỉ ba thay cho đúng. Giờ ông cháu mình lấy đèn bàn dùng đỡ.”', 'I say, “Grandpa, please wait. The bricks are uneven, and if the ladder tips you could be badly hurt. Dad is home this afternoon and can borrow a longer one, and you can tell him how to do it. Let us use the desk lamp for now.”'),
            explain: q('Trước khi thay bóng đèn, người lớn phải tắt điện và chờ bóng nguội.', 'Before changing a bulb an adult must switch off the power and let it cool.')
          }
        ],
        mission: q('Cùng người lớn nhìn cái thang ở nhà: nút cao su dưới chân còn hay mòn? Con chỉ nhìn, đừng trèo.', 'With an adult, look at the ladder at home: are its rubber feet worn? Just look, do not climb.')
      },
      review: {
        cards: [
          { id: 'p10ld-r1', front: q('Lực nào giữ chân thang khỏi trượt?', 'What keeps a ladder’s foot from sliding?'), back: q('Ma sát với sàn.', 'Friction with the floor.') },
          { id: 'p10ld-r2', front: q('Vì sao gần đỉnh lại dễ trượt?', 'Why is it easier to slip near the top?'), back: q('Cánh tay đòn dài, cần nhiều ma sát hơn.', 'A longer lever arm needs more friction.') },
          { id: 'p10ld-r3', front: q('Quy tắc 4:1 là gì?', 'What is the 4:1 rule?'), back: q('Cao 4 phần, chân cách tường 1 phần.', '4 parts up, 1 part out from the wall.') },
          { id: 'p10ld-r4', front: q('Thang quá dốc thì sao?', 'What if a ladder is too steep?'), back: q('Dễ ngã ngửa ra sau.', 'It may tip backwards.') },
          { id: 'p10ld-r5', front: q('Ba điểm chạm là gì?', 'What are three points of contact?'), back: q('Hai tay một chân, hoặc hai chân một tay.', 'Two hands and a foot, or two feet and a hand.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
