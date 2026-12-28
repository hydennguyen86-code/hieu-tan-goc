/* Lesson: c10-hydrohalic — Hydrogen halide và muối halide (Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-hydrohalic/drop-lab'].model, D = M.draw;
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
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function hx(x, y, r, c) { return ball(x + r + 4, y - 3, 7, '#fff') + ball(x, y, r, c); }
  function jar(x, c) { return '<path d="M' + (x - 12) + ',28 V44 Q' + (x - 28) + ',50 ' + (x - 28) + ',64 V100 H' + (x + 28) + ' V64 Q' + (x + 28) + ',50 ' + (x + 12) + ',44 V28 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function cloud(x, y) { return '<path d="M' + (x - 26) + ',' + (y + 10) + ' Q' + (x - 36) + ',' + (y - 6) + ' ' + (x - 18) + ',' + (y - 10) + ' Q' + (x - 8) + ',' + (y - 26) + ' ' + (x + 8) + ',' + (y - 14) + ' Q' + (x + 28) + ',' + (y - 16) + ' ' + (x + 27) + ',' + y + ' Q' + (x + 34) + ',' + (y + 10) + ' ' + (x + 20) + ',' + (y + 12) + ' Z" fill="#fff" stroke="' + GY + '" stroke-width="4"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(jar(86, '#ecfeff') + sep(136) + cloud(184, 64) + sep(236) + big(312, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPolar = centred(hx(70, 64, 13, '#fde047') + hx(124, 64, 17, '#86efac') + hx(188, 64, 20, '#fb923c') + hx(258, 64, 24, '#a78bfa'), 25);
  var figFog = centred(hx(72, 46, 14, '#86efac') + hx(72, 90, 14, '#86efac') + sep(116) + ball(146, 50, 9, '#7dd3fc') + ball(168, 80, 9, '#7dd3fc') + arr(188, 212, 64, GN) + ball(232, 46, 7, '#cffafe') + ball(252, 60, 7, '#cffafe') + ball(234, 78, 7, '#cffafe') + ball(256, 92, 7, '#cffafe'), 40);
  var figHbond = centred(hx(66, 74, 14, '#fde047') + path('M93,67 L103,64', RD, 4) + hx(120, 60, 14, '#fde047') + path('M147,60 L156,65', RD, 4) + hx(174, 74, 14, '#fde047'), 75);

  /* learning part 2 */
  var figEat = centred(rect(54, 82, 52, 12, '#94a3b8', 4) + ball(66, 62, 5, '#fff') + ball(82, 46, 5, '#fff') + ball(96, 60, 5, '#fff') + sep(126) + rect(146, 82, 52, 12, '#b45309', 4) + path('M160,58 L172,70 L172,40', BL, 4), 74);
  var figSkip = centred(path('M54,64 Q64,44 74,64 Q84,84 94,64 Q104,44 114,64', '#b45309', 7) + sep(136) + path('M154,34 V98 H204 V34', INK, 5) + sep(226) + path('M250,44 L290,84 M290,44 L250,84', RD, 7), 28);
  var figGive = centred(ball(78, 64, 18, '#86efac') + ball(104, 64, 4, BL) + sep(124) + ball(172, 64, 30, '#a78bfa') + ball(210, 64, 4, BL) + arr(222, 246, 64, BL), 47);

  /* learning part 3 */
  var figGut = centred('<path d="M66,28 V46 Q56,60 60,80 Q72,104 104,98 Q138,90 136,58 Q132,40 112,46 Q92,56 84,44 V28 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + sep(160) + path('M180,44 H232 M180,84 H232', INK, 5) + path('M180,54 Q193,62 206,54 Q219,46 232,54 M180,74 Q193,82 206,74 Q219,66 232,74', GN, 4), 54);
  var figSalt = centred(rect(56, 42, 50, 56, '#fff', 6) + path('M66,62 H96 M66,76 H88', INK, 3) + sep(128) + rect(150, 26, 44, 60, '#e0f2fe', 8) + path('M172,86 V102', INK, 4) + sep(214) + ball(248, 64, 18, '#a78bfa'), 39);

  /* questions */
  var figC1 = card('<path d="M66,26 H118 V60 L98,72 V84 H86 V72 L66,60 Z" fill="#ecfeff" stroke="' + INK + '" stroke-width="4"/>' + path('M92,84 V104 M48,96 H136', INK, 4) + sep(158) + big(280, 84, '?', RED, 54), 126);
  var figC2 = card(rect(52, 58, 42, 36, '#fff', 5) + sep(114) + rect(134, 58, 42, 36, '#fff', 5) + sep(196) + cloud(238, 64).replace('#fff', '#c4b5fd') + sep(288) + big(338, 84, '?', RED, 54), 126);
  var figP1 = card(rect(52, 42, 60, 16, '#94a3b8', 4) + rect(52, 72, 60, 16, '#fbbf24', 4) + sep(134) + jar(182, '#ecfeff') + sep(230) + big(310, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M66,28 V46 Q56,60 60,80 Q72,104 104,98 Q138,90 136,58 Q132,40 112,46 Q92,56 84,44 V28 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP3 = card(jar(82, '#ecfeff') + sep(130) + jar(180, '#fef9c3') + sep(228) + big(308, 84, '?', RED, 54), 126);
  var figP4 = card(path('M56,40 H72 M64,40 V92 L70,100 M84,40 H100 M92,40 V92 L98,100 M112,40 H128 M120,40 V92 L126,100', '#64748b', 6) + sep(150) + jar(196, '#ecfeff') + sep(244) + big(316, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(82, 64, 22, '#fff') + path('M66,64 H98', GY, 4) + sep(126) + big(264, 84, '?', RED, 54), 126);
  var figA1 = card(rect(52, 34, 40, 40, '#fff', 2) + rect(92, 34, 40, 40, '#e2e8f0', 2) + path('M58,60 Q68,46 76,58 M100,46 Q110,62 126,50', GY, 3) + rect(52, 80, 80, 12, '#cbd5e1', 2) + sep(152) + jar(200, '#ecfeff') + sep(248) + big(318, 84, '?', RED, 54), 126);
  var figA2 = card(ball(72, 46, 18, '#f87171') + path('M72,66 V82', INK, 3) + rect(62, 84, 20, 14, '#fed7aa', 6) + sep(108) + ball(150, 34, 14, '#f87171') + path('M150,50 Q160,64 150,76 V86', INK, 3) + rect(140, 88, 20, 14, '#fed7aa', 6) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 44, 44, 52, '#fff', 8) + rect(66, 28, 32, 14, '#94a3b8', 4) + ball(76, 34, 1, INK) + ball(88, 34, 1, INK) + sep(130) + big(268, 84, '?', RED, 54), 126);
  var figSummary = card(cloud(90, 64) + sep(144) + ball(176, 64, 14, '#86efac') + arr(196, 216, 64, BL) + ball(226, 64, 4, BL) + sep(246) + tick(292, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-hydrohalic',
    version: 1,
    minutes: 45,
    summary: q('HCl, HBr, HI, HF là khí tan rất mạnh trong nước thành acid. Ion càng to càng dễ nhường electron.', 'HF, HCl, HBr and HI are gases that dissolve hugely in water to give acids. Bigger ions give up electrons more easily.'),
    terms: [q('hydrogen halide', 'hydrogen halide'), q('hydrohalic acid', 'hydrohalic acid'), q('muối halide', 'halide salt'), q('tính khử', 'reducing power')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Hoá 10: Hydrogen halide, muối halide', 'Grade 10 chemistry: hydrogen halides and halide salts (Vietnamese)'), url: 'https://www.youtube.com/watch?v=b70NmQcXzJA' },
      { kind: 'video', lang: 'en', source: 'Awesome Chemistry', verified: '2026-12-27', title: q('HCl, HBr hay HI sôi ở nhiệt độ cao hơn? (tiếng Anh)', 'Which Has the Higher Boiling Point: HCl, HBr, or HI?'), url: 'https://www.youtube.com/watch?v=NhQxe8z1k8E' }
    ],
    steps: {
      hook: {
        scenario: q('Trong tủ hút, cô mở lọ HCl đặc. Khí HCl không màu, trong lọ cũng trong veo, vậy mà miệng lọ bốc khói trắng. Hôm trời hanh khô thì khói ít hẳn.', 'In the fume hood the teacher opens a jar of concentrated HCl. HCl gas has no colour and the liquid is clear, yet white smoke curls from the mouth. On a dry day there is much less.'),
        prompt: q('Khói trắng ấy là gì?', 'What is that white smoke?'),
        figure: { svg: figHook, alt: q('Lọ trong suốt và một đám khói trắng.', 'A clear jar and a white cloud.') },
        options: [
          { text: q('Khí HCl đang cháy', 'HCl gas burning') },
          { text: q('Bụi trong lọ bay lên', 'Dust rising from the jar') },
          { text: q('Hơi nước trong phòng hoá thành giọt acid', 'Moisture in the air turning into acid drops') }
        ],
        answer: 2,
        reveal: q('Khí HCl bay ra gặp hơi nước trong không khí. Nó mê nước tới mức kéo hơi nước lại thành vô số giọt acid nhỏ xíu, mắt mình thấy như khói. Trời hanh thì ít hơi nước nên ít khói. Hít vào thì nó cũng tan ngay trong mũi và phổi, nên rất rát.', 'HCl gas meets moisture in the air. It loves water so much that it gathers the vapour into countless tiny acid drops, which look like smoke. Dry air has little moisture, so little smoke. Breathed in, it dissolves at once in nose and lungs, and that burns.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-hydrohalic/drop-lab',
        tasks: [
          { id: 'c10hx-t1', auto: true, text: q('Mở Ai sôi muộn hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which boils later. Get 4 cases right on the first guess.') },
          { id: 'c10hx-t2', auto: true, text: q('Mở Nhỏ HCl vào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Add a drop of HCl. Get 4 cases right on the first guess.') },
          { id: 'c10hx-t3', auto: false, text: q('Tìm trong bếp hai lọ có chữ “chloride” hoặc “iodide” hay “iodate” trên nhãn. Kể tên rồi đánh dấu.', 'Find two jars in the kitchen with “chloride”, “iodide” or “iodate” on the label. Name them, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn khí mê nước', 'Four gases that love water'), items: [
              { svg: figPolar, alt: q('Bốn phân tử HF, HCl, HBr, HI, to dần.', 'Four molecules, HF, HCl, HBr, HI, growing in size.'), text: q('H nối với một halogen thành **hydrogen halide**. Ở phòng, cả bốn là **khí không màu**, mùi xốc, độc.', 'H joined to a halogen makes a **hydrogen halide**. At room temperature all four are **colourless gases**, sharp and poisonous.') },
              { svg: figFog, alt: q('Khí gặp hơi nước thành những giọt nhỏ.', 'Gas and water vapour become small drops.'), text: q('Phân tử **phân cực** nên **tan rất mạnh** trong nước. Dung dịch là **hydrohalic acid**, có đầy H⁺.', 'The molecules are **polar**, so they **dissolve hugely** in water. The solution is a **hydrohalic acid**, full of H⁺.') },
              { svg: figHbond, alt: q('Các phân tử HF nối nhau bằng nét đỏ.', 'HF molecules joined by red links.'), text: q('HF nhỏ nhất mà sôi muộn nhất, ở **20 °C**: chúng níu nhau bằng **liên kết hydrogen**.', 'HF is the smallest yet boils last, at **20 °C**: its molecules cling by **hydrogen bonds**.') }
          ] },
          { type: 'check', question: mc('c10hx-c1', 'predict',
            q('Úp ngược một bình đầy khí HCl khô, chỉ thò ống nhỏ xuống chậu nước có quỳ tím. Chuyện gì xảy ra?', 'A flask of dry HCl gas is turned upside down, with a thin tube dipping into water with litmus. What happens?'),
            [
              [q('Khí HCl đẩy nước trong chậu dạt ra', 'The HCl gas pushes the water away'), q('HCl thích ở lại thể khí hay thích vào nước?', 'Does HCl prefer to stay a gas or go into water?')],
              [q('Nước phun ngược lên bình và hoá đỏ', 'Water shoots up the flask and turns red'), q('Khí tan gần hết nên trong bình gần như trống rỗng.', 'Nearly all the gas dissolves, leaving the flask almost empty.'), true],
              [q('Không có gì, vì khí nhẹ hơn nước nhiều', 'Nothing, as gas is much lighter than water'), q('Khí tan mất thì áp suất trong bình ra sao?', 'If the gas dissolves, what about the pressure inside?')],
              [q('Nước đông thành đá vì HCl lạnh', 'The water freezes, as HCl is cold'), q('Khí HCl ở phòng có lạnh hơn phòng không?', 'Is HCl in the room colder than the room?')]
            ],
            q('Một lít nước ở nhiệt độ phòng nuốt được chừng 450 lít khí HCl. Thầy cô làm thí nghiệm này trong tủ hút.', 'A litre of water at room temperature swallows about 450 litres of HCl gas. Teachers do this one in a fume hood.'),
            { svg: figC1, alt: q('Bình úp ngược có ống nhỏ xuống nước.', 'An upturned flask with a tube into water.') }) },
          { type: 'chain', title: q('Acid ăn gì, ion nhường gì', 'What acid eats, what ions give'), items: [
              { svg: figEat, alt: q('Sắt sủi bọt; gỉ sắt tan ra.', 'Iron fizzing; rust dissolving.'), text: q('**HCl** ăn sắt, kẽm, nhôm và nhả **H₂**. Nó hoà tan **gỉ**, vôi, đá vôi.', '**HCl** eats iron, zinc and aluminium, giving **H₂**. It dissolves **rust**, lime and limestone.') },
              { svg: figSkip, alt: q('Dây đồng và cốc thuỷ tinh không bị gì.', 'Copper wire and a glass beaker unharmed.'), text: q('Nó bỏ qua **đồng, bạc, vàng** và thuỷ tinh. Riêng **HF** thì gặm được thuỷ tinh.', 'It leaves **copper, silver, gold** and glass alone. **HF**, though, can eat glass.') },
              { svg: figGive, alt: q('Ion nhỏ giữ electron; ion to để electron đi.', 'A small ion keeps its electron; a big one lets it go.'), text: q('Ion càng **to**, electron ngoài cùng càng xa, càng dễ **nhường**. **I⁻** dễ nhất, F⁻ gần như không bao giờ.', 'The **bigger** the ion, the farther its outer electron and the easier it **gives**. **I⁻** is easiest, F⁻ almost never.') }
          ] },
          { type: 'check', question: mc('c10hx-c2', 'explain',
            q('Nhỏ H₂SO₄ đặc lên muối NaI thì có hơi tím I₂. Nhỏ lên NaCl thì không có Cl₂. Vì sao?', 'Drip concentrated H₂SO₄ on NaI and violet I₂ vapour rises. On NaCl no Cl₂ appears. Why?'),
            [
              [q('Vì NaCl không tan được trong bất cứ thứ gì', 'Because NaCl cannot dissolve in anything at all'), q('Muối ăn có tan trong nước không?', 'Does table salt dissolve in water?')],
              [q('Vì muối NaI có sẵn màu tím bên trong', 'Because NaI is violet inside already'), q('Muối NaI trong lọ có màu gì?', 'What colour is NaI in its jar?')],
              [q('Vì ion Cl⁻ giữ electron chặt hơn ion I⁻', 'Because Cl⁻ holds its electron tighter than I⁻'), q('Cl⁻ nhỏ, electron ngoài cùng ở gần hạt nhân.', 'Cl⁻ is small, so its outer electron is near the nucleus.'), true],
              [q('Vì acid sợ muối ăn', 'Because the acid is afraid of table salt'), q('Acid có biết sợ không?', 'Can an acid be afraid?')]
            ],
            q('Với NaCl, thứ bay ra là khí HCl. Người ta từng làm HCl theo cách đó. H₂SO₄ đặc rất nguy hiểm, chỉ thầy cô mới làm.', 'From NaCl what comes off is HCl gas, and it was once made this way. Concentrated H₂SO₄ is very dangerous; just teachers may use it.'),
            { svg: figC2, alt: q('Hai ô muối trắng và đám hơi tím.', 'Two white salts and a violet cloud.') }) },
          { type: 'chain', title: q('Trong người và trong nhà', 'In the body and at home'), items: [
              { svg: figGut, alt: q('Dạ dày; lớp nhầy che thành trong.', 'A stomach; mucus lining its wall.'), text: q('**Dạ dày** tiết HCl để giết vi khuẩn và bật enzyme. Lớp **nhầy** che cho thành khỏi bị ăn.', 'The **stomach** makes HCl to kill germs and switch enzymes on. A layer of **mucus** keeps its wall from being eaten.') },
              { svg: figSalt, alt: q('Gói muối, chai truyền và hạt iodide.', 'A salt packet, a drip bag and an iodide ion.'), text: q('Nhiều **muối halide** hiền: NaCl để ăn và pha nước truyền. Muối trộn **iodine** ngừa bướu cổ.', 'Many **halide salts** are mild: NaCl for food and drips. Salt with added **iodine** prevents goitre.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Nói “kim loại tan trong acid” là nói gọn. Thật ra nó phản ứng thành ion, đun cạn nước không lấy lại được kim loại.', '“Metal dissolves in acid” is shorthand. It reacts and becomes ions; boiling off the water does not bring the metal back.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ở đây thứ đang làm việc là H⁺ hay là ion halide?', 'Ask: which is at work here, H⁺ or the halide ion?') },
        keyPoints: [
          { svg: figFog, alt: q('Khí mê nước, tan ra acid.', 'Water-loving gases make acids.'), text: q('Khói trắng là giọt acid.', 'White smoke is acid drops.') },
          { svg: figHbond, alt: q('HF sôi muộn nhất.', 'HF boils last.'), text: q('Nhờ liên kết hydrogen.', 'Thanks to hydrogen bonds.') },
          { svg: figGive, alt: q('Ion to dễ nhường electron.', 'Big ions give electrons easily.'), text: q('I⁻ dễ nhất, F⁻ khó nhất.', 'I⁻ easiest, F⁻ hardest.') }
        ],
        links: [
          { lesson: 'c10-halogens', note: q('Bài ấy xem các đơn chất halogen giành electron. Bài này xem điều ngược lại: khi đã có đủ electron, ion nào chịu nhường ra.', 'That lesson watched halogens grab electrons. This one looks at the reverse: once an ion has them, which one will give them up.') },
          { lesson: 'c10-intermolecular', note: q('Con đã biết liên kết hydrogen và lực hút giữa các phân tử. Bốn chất này cho thấy cả hai lực trong cùng một dãy.', 'You know hydrogen bonds and the pull between molecules. These four show both forces in a single series.') }
        ]
      },
      practice: {
        questions: [
          mc('c10hx-p1', 'find-error',
            q('Một bạn viết: “Đã là acid mạnh thì kim loại nào cũng hoà tan được, kể cả vàng.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A strong acid can dissolve any metal, even gold.” Where is the slip?'),
            [
              [q('HCl không phải là acid mạnh', 'HCl is not a strong acid'), q('Trong nước, HCl tách ra gần hết hay chỉ một ít?', 'In water does HCl split almost fully or just a little?')],
              [q('Kim loại nào cũng không tan trong acid', 'No metal ever dissolves in acid'), q('Đinh sắt bỏ vào HCl thì thấy gì?', 'What do you see when an iron nail meets HCl?')],
              [q('Vàng tan được, còn sắt thì không', 'Gold dissolves but iron does not'), q('Nhẫn vàng hay đinh sắt dễ bị hỏng hơn?', 'Which spoils more easily, a gold ring or an iron nail?')],
              [q('Kim loại phải đẩy được H ra thì mới tan', 'A metal must be able to push H out'), q('Đồng, bạc, vàng đứng sau H nên HCl chịu thua.', 'Copper, silver and gold come after H, so HCl fails.'), true]
            ],
            q('Muốn hoà tan vàng, người ta trộn HCl đặc với HNO₃ đặc, gọi là nước cường toan. Hỗn hợp này sinh khí độc.', 'To dissolve gold, people mix concentrated HCl with concentrated HNO₃, called aqua regia. The mixture gives off poisonous gas.'),
            { svg: figP1, alt: q('Thanh sắt, thanh vàng và lọ acid.', 'An iron bar, a gold bar and a jar of acid.') }),
          mc('c10hx-p2', 'what-if',
            q('Nếu dạ dày ngừng hẳn việc tiết HCl thì chuyện gì dễ xảy ra nhất?', 'What if your stomach stopped making HCl altogether? What is most likely?'),
            [
              [q('Thức ăn tiêu nhanh hơn, vì đỡ bị acid cản', 'Food digests faster, with no acid in the way'), q('Enzyme pepsin chạy tốt ở chỗ chua hay chỗ trung tính?', 'Does the enzyme pepsin work in acid or in neutral?')],
              [q('Dạ dày sẽ tự tiết ra HF để thay', 'The stomach would make HF instead'), q('HF có gặm được thuỷ tinh không? Nó có hợp với cơ thể không?', 'HF eats glass. Would it suit your body?')],
              [q('Vi khuẩn trong đồ ăn dễ sống sót đi tiếp', 'More germs in food would survive and pass on'), q('Acid là hàng rào đầu tiên của đường ruột.', 'Acid is the gut’s first barrier.'), true],
              [q('Bụng nhẹ đi vài kí', 'You would lose a few kilos'), q('Dịch dạ dày mỗi lúc chỉ có chừng bao nhiêu?', 'How much stomach juice is there at any one time?')]
            ],
            q('Protein cũng khó tiêu hơn. Vì vậy thuốc giảm acid uống dài ngày phải do bác sĩ kê và theo dõi, không tự mua uống mãi.', 'Protein would digest poorly too. So long courses of acid-reducing medicine need a doctor’s eye, not endless buying on your own.'),
            { svg: figP2, alt: q('Dạ dày.', 'A stomach.') }),
          mc('c10hx-p3', 'explain',
            q('Đặt lọ HCl đặc mở nắp cạnh lọ NH₃ đặc mở nắp. Hai lọ không chạm nhau mà khói trắng dày hẳn lên. Vì sao?', 'An open jar of concentrated HCl stands by an open jar of concentrated NH₃. They do not touch, yet thick white smoke forms. Why?'),
            [
              [q('Vì thuỷ tinh của hai lọ cọ vào nhau nên bốc khói', 'Because the glass of the two jars rubs and smokes'), q('Đề nói hai lọ có chạm nhau không?', 'Does the question say that the jars touch?')],
              [q('Vì hai khí gặp nhau tạo hạt muối rắn li ti', 'Because the two gases meet and form tiny salt grains'), q('HCl + NH₃ → NH₄Cl, một chất rắn màu trắng.', 'HCl + NH₃ → NH₄Cl, a white solid.'), true],
              [q('Vì hai lọ nóng lên làm nước trong đó sôi thành hơi', 'Because both jars heat up and their water boils away'), q('Có ai đun nóng hai lọ không?', 'Is anyone heating the jars?')],
              [q('Vì không khí giữa hai lọ bị cháy và sinh ra tro trắng', 'Because the air between them burns and leaves white ash'), q('Có ngọn lửa nào trong hình không?', 'Is there any flame in the picture?')]
            ],
            q('Người ta dùng cách này để dò chỗ rò khí: đưa đũa tẩm NH₃ lại gần, chỗ nào bốc khói trắng là có HCl rò.', 'People use this to find leaks: bring a rod wet with NH₃ close, and white smoke shows where HCl escapes.'),
            { svg: figP3, alt: q('Hai lọ mở nắp đặt cạnh nhau.', 'Two open jars side by side.') }),
          {
            id: 'c10hx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 56 g sắt cần 2 mol HCl để tan hết. Có 14 g đinh sắt và dung dịch HCl 2 mol/L. Cần bao nhiêu mL dung dịch?', 'Every 56 g of iron needs 2 mol of HCl to dissolve fully. You have 14 g of nails and HCl solution of 2 mol/L. How many mL are needed?'),
            figure: { svg: figP4, alt: q('Ba cây đinh và lọ acid.', 'Three nails and a jar of acid.') },
            answer: 250, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 125, feedback: q('Con tính như mỗi phần sắt chỉ cần 1 mol HCl. Đề cho mấy mol?', 'You used just 1 mol of HCl per share of iron. How many does it say?') },
              { value: 500, feedback: q('Đó là số mol HCl đổi thẳng ra mL. Mỗi lít chứa mấy mol?', 'You turned moles of HCl straight into mL. How many moles are in a litre?') }
            ],
            wrongFeedback: q('14 g là một phần mấy của 56 g?', 'What fraction of 56 g is 14 g?'),
            hint: q('Cần 2 : 4 = 0,5 mol HCl.', 'You need 2 : 4 = 0.5 mol of HCl.'),
            explain: q('14 g là một phần tư của 56 g, nên cần 2 : 4 = 0,5 mol HCl. Thể tích là 0,5 : 2 = 0,25 L = 250 mL. Khí H₂ bay ra dễ cháy, phải làm nơi thoáng.', '14 g is a quarter of 56 g, so 2 : 4 = 0.5 mol of HCl is needed. The volume is 0.5 : 2 = 0.25 L = 250 mL. The H₂ given off burns easily, so ventilate well.')
          },
          {
            id: 'c10hx-p5', type: 'order', kind: 'predict',
            prompt: q('Nhà máy mạ kẽm một tấm thép đã gỉ. Xếp lại cho đúng thứ tự.', 'A factory coats a rusty steel sheet with zinc. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rửa cho sạch dầu mỡ', 'Wash off all the grease') },
              { text: q('Ngâm HCl cho tan hết gỉ', 'Soak in HCl until the rust is gone') },
              { text: q('Xả nước cho sạch acid', 'Rinse away the acid') },
              { text: q('Nhúng vào kẽm nóng chảy', 'Dip it in molten zinc') }
            ],
            wrongFeedback: q('Acid có thấm qua lớp mỡ được không? Kẽm có bám được lên gỉ không?', 'Can acid get through grease? Can zinc stick to rust?'),
            hint: q('Rửa mỡ, ngâm acid, xả, nhúng.', 'Degrease, soak, rinse, dip.'),
            explain: q('Ngâm quá lâu thì acid ăn sang cả thép. Vì vậy người ta canh giờ và pha thêm chất kìm acid lại.', 'Soak too long and the acid eats the steel as well. So the time is watched, and something is added to hold the acid back.')
          },
          mc('c10hx-p6', 'compute',
            q('Cứ 100 mg CaCO₃ làm mất 73 mg HCl. Một viên nhai chống ợ chua có 500 mg CaCO₃. Nó làm mất bao nhiêu mg HCl?', 'Every 100 mg of CaCO₃ removes 73 mg of HCl. A chewable heartburn tablet holds 500 mg of CaCO₃. How many mg of HCl does it remove?'),
            [
              [q('365 mg', '365'), q('500 : 100 = 5 phần, 5 × 73 = 365.', '500 : 100 = 5 shares, 5 × 73 = 365.'), true],
              [q('500 mg', '500'), q('Hai chất có mất đi theo khối lượng bằng nhau không?', 'Do the two vanish in equal masses?')],
              [q('73 mg', '73'), q('Đó mới là phần của 100 mg. Viên thuốc có mấy phần?', 'That is the share for 100 mg. How many shares in a tablet?')],
              [q('573 mg', '573'), q('Con đã cộng. Có 5 phần thì nhân hay cộng?', 'You added. With 5 shares, multiply or add?')]
            ],
            q('Phản ứng nhả CO₂ nên hay ợ hơi. Ợ chua nhiều lần mỗi tuần, nuốt nghẹn hay sụt cân thì phải đi khám.', 'It gives off CO₂, so people burp. Heartburn several times a week, trouble swallowing or weight loss needs a doctor.'),
            { svg: figP6, alt: q('Một viên thuốc.', 'One tablet.') })
        ]
      },
      apply: {
        intro: q('Thềm đá hoa của nhà, hai quả bóng bay, và lọ muối trong bếp.', 'The marble doorstep, two balloons, and the salt in the kitchen.'),
        questions: [
          mc('c10hx-a1', 'real-world',
            q('Thềm nhà lát đá hoa dính xi măng. Chú thợ định đổ acid HCl lên cho mau sạch. Con nói gì?', 'The marble doorstep has cement stuck to it. The builder plans to pour HCl on it to clean fast. What do you say?'),
            [
              [q('Đừng, đá hoa cũng là CaCO₃ nên sẽ bị ăn rỗ', 'Do not: marble is CaCO₃ too and will be eaten into pits'), q('Acid không phân biệt xi măng với đá hoa.', 'The acid cannot tell cement from marble.'), true],
              [q('Cứ đổ, vì đá cứng thì không sợ acid', 'Go ahead, as hard stone does not fear acid'), q('Vỏ trứng cũng cứng, gặp acid thì sao?', 'Eggshell is hard as well. What does acid do to it?')],
              [q('Đổ thêm nước Javel vào cho sạch hơn', 'Add some bleach to clean even better'), q('Acid gặp Javel sinh ra khí gì?', 'Which gas comes from acid and bleach?')],
              [q('Đổ xong đóng kín cửa cho khỏi bay mùi', 'Pour it, then shut the doors to keep the smell in'), q('Người trong nhà sẽ hít phải thứ gì?', 'What would people indoors breathe in?')]
            ],
            q('Gạch men chịu được acid loãng, nhưng mạch vữa thì không. Đừng bao giờ trộn acid với Javel: khí Cl₂ sinh ra làm bỏng phổi. Lỡ hít phải thì ra chỗ thoáng, gọi 115.', 'Glazed tiles stand weak acid, but the grout does not. Never mix acid with bleach: the Cl₂ burns the lungs. If breathed in, get to fresh air and call 115.'),
            { svg: figA1, alt: q('Thềm đá hoa và lọ acid.', 'A marble step and a jar of acid.') }),
          mc('c10hx-a2', 'connect',
            q('Bé Na nắm bóng bay sát tay thì khó bị giật. Bé Tí thả dây thật dài, một cơn gió là tuột mất. Giống ý nào?', 'Na holds a balloon close to the hand and it is hard to snatch. Ti lets out a very long string and one gust takes it. Which idea is that like?'),
            [
              [q('HCl tan rất nhiều trong nước', 'HCl dissolving hugely in water'), q('Có gì đang tan không?', 'Is anything dissolving?')],
              [q('HF níu nhau nên khó sôi', 'HF molecules clinging and so boiling late'), q('Hai quả bóng có níu lấy nhau không?', 'Are the two balloons holding each other?')],
              [q('Chất nhầy che thành dạ dày', 'Mucus guarding the stomach wall'), q('Có lớp áo nào che ở đây không?', 'Is there any coat here?')],
              [q('Ion to dễ mất electron hơn', 'A big ion losing electrons more easily'), q('Electron ở xa hạt nhân thì dễ bị lấy đi.', 'An electron far from the nucleus is easily taken.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hạt nhân iodine mạnh hơn hạt nhân chlorine nhiều, nhưng các lớp electron bên trong che bớt.', 'The picture breaks at one point: iodine’s nucleus is far stronger than chlorine’s, but the inner electron shells screen it.'),
            { svg: figA2, alt: q('Bóng bay dây ngắn và bóng bay dây dài.', 'A balloon on a short string and one on a long string.') }),
          {
            id: 'c10hx-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “HCl ăn thủng được sắt. Muối ăn cũng có chlorine, vậy muối cũng ăn thủng bụng.” Con giải thích sao?', 'Your little brother says: “HCl eats through iron. Salt has chlorine too, so salt eats your belly.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Lọ muối ăn.', 'A salt shaker.') },
            points: [
              q('Thứ ăn mòn trong HCl là H⁺.', 'What bites in HCl is H⁺.'),
              q('Muối ăn có Na⁺ và Cl⁻, không có H⁺.', 'Salt has Na⁺ and Cl⁻, with no H⁺.'),
              q('Cl⁻ là ion hiền, có sẵn trong máu.', 'Cl⁻ is a mild ion, already in the blood.')
            ],
            model: q('Trong HCl, thứ gặm sắt là H⁺. Muối ăn không có H⁺, chỉ có Na⁺ và Cl⁻. Ion Cl⁻ đã đủ electron nên rất hiền, máu của em lúc nào cũng có. Nó cũng khác hẳn khí Cl₂ độc. Vì vậy ăn muối không thủng bụng, nhưng ăn mặn quá thì hại tim và thận.', 'In HCl it is H⁺ that bites iron. Table salt has no H⁺, just Na⁺ and Cl⁻. The Cl⁻ ion has all the electrons it wants, so it is mild and always in your blood. It is nothing like poisonous Cl₂ gas. So salt will not hole your belly, though too much harms heart and kidneys.'),
            explain: q('Cùng một nguyên tố mà tính nết đổi hẳn khi nhận hay mất một electron.', 'The same element behaves quite differently once it gains or loses one electron.')
          }
        ],
        mission: q('Cùng người lớn, nhỏ giấm ăn lên ba thứ: vỏ trứng, một đồng xu hay dây đồng, và một cái cốc thuỷ tinh. Cái nào sủi bọt? Giấm là acid yếu nên nó làm chậm hơn HCl. Kể cho cả nhà vì sao không lau đá hoa bằng giấm.', 'With an adult, drip kitchen vinegar on three things: eggshell, a copper coin or wire, and a glass cup. Which one fizzes? Vinegar is a weak acid, so it works more slowly than HCl. Tell your family why marble should not be wiped with vinegar.')
      },
      review: {
        cards: [
          { id: 'c10hx-r1', front: q('Khói trắng ở miệng lọ HCl đặc là gì?', 'What is the white smoke over concentrated HCl?'), back: q('Những giọt acid nhỏ xíu, do HCl gặp hơi nước.', 'Tiny acid drops from HCl meeting moisture.') },
          { id: 'c10hx-r2', front: q('Vì sao HF sôi muộn hơn HI?', 'Why does HF boil later than HI?'), back: q('Các phân tử HF níu nhau bằng liên kết hydrogen.', 'HF molecules cling by hydrogen bonds.') },
          { id: 'c10hx-r3', front: q('HCl không ăn được những kim loại nào?', 'Which metals can HCl not eat?'), back: q('Đồng, bạc, vàng: chúng không đẩy được H ra.', 'Copper, silver, gold: they cannot push H out.') },
          { id: 'c10hx-r4', front: q('Ion halide nào dễ nhường electron nhất?', 'Which halide ion gives electrons most easily?'), back: q('I⁻, vì nó to nhất trong bốn ion quen thuộc.', 'I⁻, as it is the biggest of the four common ones.') },
          { id: 'c10hx-r5', front: q('Vì sao dạ dày không tự bị ăn?', 'Why does the stomach not eat itself?'), back: q('Có lớp nhầy che, và tế bào lót được thay liên tục.', 'Mucus covers it, and its lining cells are replaced constantly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
