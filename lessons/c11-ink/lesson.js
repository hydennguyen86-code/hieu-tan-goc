/* Lesson: c11-ink — Bút xoá được bằng nhiệt: phenol, chất màu leuco (Hoá học 11, phenol, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-ink/page-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', WX = '#fef3c7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function page(x, c) { return rect(x, 36, 44, 56, '#fff', 4) + (c ? path('M' + (x + 9) + ',50 H' + (x + 35) + ' M' + (x + 9) + ',62 H' + (x + 35) + ' M' + (x + 9) + ',74 H' + (x + 27), c, 4) : ''); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  /* capsule: on = dye (blue) and developer (orange) touching inside solid wax */
  function cap(x, on) { return ball(x, 64, 28, on ? WX : '#e0f2fe') + (on ? ball(x - 6, 64, 8, BL) + ball(x + 9, 64, 7, OR) : ball(x - 13, 54, 8, '#fff') + ball(x + 13, 76, 7, OR)); }
  function flake(x, y) { return path('M' + x + ',' + (y - 18) + ' V' + (y + 18) + ' M' + (x - 16) + ',' + (y - 9) + ' L' + (x + 16) + ',' + (y + 9) + ' M' + (x + 16) + ',' + (y - 9) + ' L' + (x - 16) + ',' + (y + 9), BL, 4); }
  function hot(x) { return path('M' + x + ',86 Q' + (x - 8) + ',76 ' + x + ',66 Q' + (x + 8) + ',56 ' + x + ',46 M' + (x + 15) + ',86 Q' + (x + 7) + ',76 ' + (x + 15) + ',66 Q' + (x + 23) + ',56 ' + (x + 15) + ',46', RD, 3.5); }
  function pen(x) { return '<path d="M' + x + ',90 L' + (x + 4) + ',76 L' + (x + 34) + ',36 L' + (x + 46) + ',45 L' + (x + 16) + ',85 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(page(62, BL) + arr(114, 134, 64) + page(142, 0) + sep(204) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCaps = centred(ball(78, 50, 12, WX) + ball(106, 54, 12, WX) + ball(134, 48, 12, WX) + ball(90, 78, 12, WX) + ball(120, 80, 12, WX), 94);
  var figThree = centred(ball(76, 64, 12, '#fff') + ball(112, 64, 11, OR) + rect(138, 52, 24, 24, WX, 5), 87);
  var figOn = centred(cap(92, 1), 108);

  /* learning part 2 */
  var figRub = centred(cap(92, 0) + hot(132), 92);
  var figCold = centred(flake(80, 64) + cap(140, 1), 84);
  var figGap = centred(rect(72, 34, 14, 48, '#fff', 7) + ball(79, 86, 9, GY) + path('M94,42 H124', RD, 4) + path('M94,74 H124', BL, 4) + path('M110,49 V67', GN, 5), 103);

  /* learning part 3 */
  var figReceipt = centred('<path d="M70,34 H112 V90 L105,84 L98,90 L91,84 L84,90 L77,84 L70,90 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M78,46 H104 M78,56 H98 M78,66 H104', INK, 3) + hot(130), 90);
  var figSign = centred(rect(62, 38, 58, 54, '#fff', 4) + path('M72,78 Q80,58 88,76 Q94,88 102,70 L110,78', BL, 3.5) + path('M132,48 L156,80 M132,80 L156,48', RD, 5), 91);

  /* questions */
  var figC1 = card(cap(92, 1) + hot(132) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figC2 = card(flake(82, 64) + page(112, 0) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figP1 = card(pen(66) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(rect(68, 44, 40, 40, WX, 8) + hot(124) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M70,34 H112 V90 L105,84 L98,90 L91,84 L84,90 L77,84 L70,90 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M78,46 H104 M78,56 H98 M78,66 H104', INK, 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP4 = card(ball(70, 64, 8, WX) + ball(88, 64, 8, WX) + ball(106, 64, 8, WX) + ball(124, 64, 8, WX) + ball(142, 64, 8, WX) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pen(62) + page(122, BL) + sep(184) + big(292, 84, '?', RED, 54), 126);
  var figA1 = card(rect(64, 36, 46, 56, '#fff', 4) + path('M73,50 H101 M73,62 H101', INK, 3) + pen(118) + sep(182) + big(291, 84, '?', RED, 54), 126);
  var figA2 = card(ball(80, 58, 11, YE) + path('M91,58 H122 M112,58 V68 M120,58 V68', INK, 5) + ball(148, 58, 12, '#fff') + path('M142,74 H154 M144,80 H152', INK, 3) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 38, 58, 54, '#fff', 4) + path('M72,78 Q80,58 88,76 Q94,88 102,70 L110,78', BL, 3.5) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figSummary = centred(cap(92, 1), 108);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-ink',
    version: 1,
    minutes: 45,
    summary: q('Mực xoá được không bị lấy đi. Nóng thì phenol rời chất màu, chữ tàng hình; thật lạnh thì hai chất gặp lại, chữ hiện ra.', 'Erasable ink is never removed. Heat parts the phenol from the dye and words vanish; deep cold brings them together and words return.'),
    terms: [q('chất màu leuco', 'leuco dye'), q('chất hiện màu', 'colour developer'), q('viên nang siêu nhỏ', 'microcapsule'), q('đổi màu theo nhiệt', 'thermochromic')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'DiChan', verified: '2026-12-27', title: q('Bút mực có thể xoá bằng nhiệt là như thế nào?', 'How does a heat-erasable pen work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VKtmHStJMAg' },
      { kind: 'video', lang: 'en', source: 'nippon.com', verified: '2026-12-27', title: q('Khoa học đằng sau bút xoá được (tiếng Anh)', 'The science behind erasable pens'), url: 'https://www.youtube.com/watch?v=zM1kn6QyZiE' }
    ],
    steps: {
      hook: {
        scenario: q('Nam chép cả chương bằng cây bút xoá được, để quên cuốn tập trên xe hơi giữa trưa nắng. Chiều mở ra: trang nào cũng trắng tinh.', 'Nam copies a whole chapter with an erasable pen and leaves the notebook in a car at noon. That afternoon every page is blank.'),
        prompt: q('Mực đi đâu rồi?', 'Where did the ink go?'),
        figure: { svg: figHook, alt: q('Trang có chữ thành trang trắng.', 'A written page becomes a blank one.') },
        options: [
          { text: q('Bay hơi vì nóng', 'It evaporated in the heat') },
          { text: q('Bị nắng làm phai', 'The sun bleached it') },
          { text: q('Vẫn trên giấy, chỉ tàng hình', 'Still on the paper, but invisible') }
        ],
        answer: 2,
        reveal: q('Mực vẫn nằm nguyên trên giấy. Cái nóng trong xe làm chảy lớp sáp bên trong những viên nang tí xíu, khiến chất màu đổi dáng và thành không màu. Bỏ cuốn tập vào ngăn đá, chữ của Nam sẽ hiện lại.', 'The ink is still on the paper. Heat in the car melted wax inside tiny capsules, so the dye changed shape and turned colourless. Put the notebook in the freezer and Nam’s words come back.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-ink/page-lab',
        tasks: [
          { id: 'c11ik-t1', auto: true, text: q('Mở Trang vở ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the page. Get 4 cases right on the first guess.') },
          { id: 'c11ik-t2', auto: true, text: q('Mở Đổi màu vì đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What changed the colour. Get 4 cases right on the first guess.') },
          { id: 'c11ik-t3', auto: false, text: q('Tìm trong nhà ba thứ đổi màu theo nóng lạnh, ánh sáng hoặc vị chua. Thứ nào trở lại màu cũ được? Kể rồi đánh dấu.', 'Find three things at home that change colour with heat, light or sourness. Which can change back? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong nét mực', 'Inside a pen stroke'), items: [
              { svg: figCaps, alt: q('Những viên nang nhỏ.', 'Tiny capsules.'), text: q('Mực này chứa vô số **viên nang** chỉ rộng **2 đến 3 µm**. Mỗi viên nhốt cùng lúc **ba chất**.', 'This ink holds countless **capsules** just **2 to 3 µm** wide. Each one locks in **three substances**.') },
              { svg: figThree, alt: q('Ba chất trong viên nang.', 'Three substances in a capsule.'), text: q('**Chất màu**, tự nó không màu. **Chất hiện màu**, thường là một **phenol**. Và một **chất sáp** giữ hai chất kia.', 'A **dye**, colourless by itself. A **developer**, often a **phenol**. And a **wax** that holds the other two.') },
              { svg: figOn, alt: q('Hai chất chạm nhau, có màu.', 'The pair touch and show colour.'), text: q('Sáp rắn giữ hai chất sát nhau. Phenol là **acid yếu**, nhường **H⁺**: chất màu **mở vòng** và **hiện màu**.', 'Solid wax holds the pair together. Phenol, a **weak acid**, lends **H⁺**: the dye **opens a ring** and **shows colour**.') }
          ] },
          { type: 'check', question: mc('c11ik-c1', 'predict',
            q('Đun nóng, chất sáp trong viên nang chảy ra. Sáp lỏng hoà tan chất hiện màu, kéo nó rời khỏi chất màu. Nét chữ sẽ ra sao?', 'Heat melts the wax in the capsule. Liquid wax dissolves the developer and pulls it off the dye. What happens to the writing?'),
            [
              [q('Đậm hơn', 'It gets darker'), q('Chất màu còn giữ được H⁺ không?', 'Does the dye still have its H⁺?')],
              [q('Mất màu, vì chất màu khép vòng trở lại', 'It turns colourless, as the dye closes its ring again'), q('Phân tử vẫn đủ, chỉ đổi dáng.', 'The molecule is all there, just reshaped.'), true],
              [q('Vẫn y nguyên', 'It stays the same'), q('Điều gì đã làm nó có màu lúc đầu?', 'What gave it colour in the first place?')],
              [q('Chảy loang ra khắp trang, vì sáp lỏng làm vỡ hết viên nang và mang theo màu chạy đi khắp các sợi giấy', 'It runs all over, since the liquid wax bursts every capsule and carries the colour off along the paper fibres'), q('Vỏ viên nang có chảy cùng sáp không?', 'Does the shell melt with the wax?')]
            ],
            q('Có màu hay không là do hệ liên kết đôi xen kẽ dài hay ngắn. Khép vòng là cắt ngắn hệ ấy.', 'Colour depends on how long the run of alternating double bonds is. Closing the ring cuts that run short.'),
            { svg: figC1, alt: q('Viên nang bị đun nóng.', 'A capsule being heated.') }) },
          { type: 'chain', title: q('Hai mốc nhiệt', 'Two temperature marks'), items: [
              { svg: figRub, alt: q('Nóng, hai chất rời nhau.', 'Hot, and the pair part.'), text: q('Chà đuôi bút sinh **nhiệt do ma sát**. Tới khoảng **60 °C**, sáp chảy và chữ **mất màu**.', 'Rubbing the tip makes **heat by friction**. At about **60 °C** the wax melts and the writing **loses colour**.') },
              { svg: figCold, alt: q('Lạnh, hai chất gặp lại.', 'Cold, and the pair meet again.'), text: q('Chữ chỉ hiện lại khi lạnh dưới khoảng **−10 °C**, lúc sáp **đông lại**.', 'The writing comes back below about **−10 °C**, when the wax **sets again**.') },
              { svg: figGap, alt: q('Khoảng giữa hai mốc.', 'The gap between two marks.'), text: q('Giữa hai mốc, trang giấy **giữ nguyên trạng thái cũ**: đang có chữ thì còn chữ, đang trắng thì vẫn trắng.', 'Between the marks a page **keeps its last state**: written stays written, blank stays blank.') }
          ] },
          { type: 'check', question: mc('c11ik-c2', 'explain',
            q('Bạn con xoá trang cũ rồi viết bài mới đè lên. Bỏ tập vào ngăn đá, chữ cũ hiện ra chồng lên chữ mới. Điều đó cho thấy gì?', 'A friend erases a page and writes over it. In the freezer the old words come back on top of the new. What does that show?'),
            [
              [q('Ngăn đá có mực', 'There is ink in the freezer'), q('Bỏ tờ giấy trắng tinh vào thì có chữ không?', 'Would a brand-new sheet gain writing?')],
              [q('Chữ mới bị nhoè', 'The new words smudged'), q('Nét cũ với nét mới có giống nhau không?', 'Do the old and new strokes match?')],
              [q('Mực cũ chưa hề rời tờ giấy, chỉ là đang tàng hình', 'The old ink never left the paper; it was just invisible'), q('Xoá kiểu này là giấu, không phải bỏ đi.', 'This erasing hides; it does not remove.'), true],
              [q('Giấy có trí nhớ, vì sợi giấy bị đầu bút ép cong nên khi lạnh nó co lại và tự nhả ra màu của cây bút', 'Paper has a memory: fibres bent by the nib shrink in the cold and let out the colour of the pen by themselves'), q('Sợi giấy có làm ra chất màu được không?', 'Can paper fibres make a dye?')]
            ],
            q('Vì vậy đừng viết bí mật rồi chà đi cho yên tâm. Ai có ngăn đá cũng đọc lại được.', 'So never write a secret and rub it out for safety. Anyone with a freezer can read it.'),
            { svg: figC2, alt: q('Bông tuyết và trang trắng.', 'A snowflake and a blank page.') }) },
          { type: 'chain', title: q('Dùng cho đúng', 'Using it wisely'), items: [
              { svg: figReceipt, alt: q('Hoá đơn in bằng nhiệt.', 'A receipt printed with heat.'), text: q('**Giấy hoá đơn** dùng cặp chất cùng họ nhưng **ngược chiều**: gặp nóng thì **hiện** chữ, để lâu thì **phai**.', '**Receipt paper** uses a pair of the same family **the other way round**: heat **brings out** print, and time **fades** it.') },
              { svg: figSign, alt: q('Không ký bằng bút này.', 'Do not sign with this pen.'), text: q('Ghi chú, lịch, nháp thì tốt. **Chữ ký, bài thi, đơn thuốc** thì **không dùng** bút này.', 'Fine for notes, planners and drafts. For **signatures, exams and prescriptions**, **never use** it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi chung là “sáp”. Thật ra mỗi hãng dùng hợp chất riêng, và công thức chất màu, chất hiện màu là bí mật.', 'We just say “wax”. Each maker uses its own compound, and the exact dye and developer are trade secrets.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai chất đang chạm nhau hay đang rời nhau?', 'Ask: are the two substances touching or apart?') },
        keyPoints: [
          { svg: figOn, alt: q('Chạm nhau.', 'Touching.'), text: q('Phenol nhường H⁺ thì chất màu hiện màu.', 'When phenol lends H⁺, the dye shows colour.') },
          { svg: figRub, alt: q('Rời nhau.', 'Apart.'), text: q('Nóng làm hai chất rời nhau, chữ tàng hình.', 'Heat parts the pair and the words vanish.') },
          { svg: figSign, alt: q('Không ký.', 'No signing.'), text: q('Đừng ký tên bằng bút xoá được.', 'Never sign with an erasable pen.') }
        ],
        links: [
          { lesson: 'c11-phenol', note: q('Con đã biết phenol là acid yếu, dễ nhường H⁺ hơn alcohol. Cây bút dùng đúng tính chất ấy.', 'You know phenol is a weak acid that gives H⁺ more easily than alcohols. The pen uses just that.') },
          { lesson: 'c11-arene', note: q('Con đã biết vòng benzene có electron chạy khắp vòng. Nối nhiều vòng với nhau thì phân tử hút được ánh sáng và có màu.', 'You know electrons roam a benzene ring. Link several rings and the molecule can absorb light and show colour.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ik-p1', 'find-error',
            q('Bạn nói: “Đầu nhựa ở đuôi bút là cục gôm, nó gọt lớp mực đi.” Nhầm ở đâu?', 'A friend says, “The rubber tip on the pen is an eraser that shaves the ink off.” Where is the slip?'),
            [
              [q('Đầu nhựa có chứa mực trắng giống như bút xoá kéo nên nó sơn một lớp trắng rất mỏng đè lên chữ cũ', 'The tip holds white ink like correction tape, so it paints a very thin white coat over the old words'), q('Xoá trên giấy màu có thấy vệt trắng không?', 'Is there a white streak on coloured paper?')],
              [q('Không nhầm', 'There is no slip'), q('Có vụn gôm trên bàn không?', 'Any eraser crumbs on the desk?')],
              [q('Đầu nhựa hút mực lại', 'The tip sucks the ink up'), q('Đầu nhựa có dính màu không?', 'Is the tip stained?')],
              [q('Nó chỉ cọ cho giấy nóng; mực không bị lấy đi', 'It just rubs to warm the paper; no ink is taken off'), q('Bằng chứng: không có vụn, giấy không mòn.', 'The proof: no crumbs and no worn paper.'), true]
            ],
            q('Nhẹ tay chà nhanh vài lượt tốt hơn đè mạnh. Đè mạnh chỉ làm rách giấy.', 'A few quick light strokes beat pressing hard, which just tears the page.'),
            { svg: figP1, alt: q('Cây bút.', 'A pen.') }),
          mc('c11ik-p2', 'what-if',
            q('Nếu hãng bút đổi sang loại sáp chảy ngay ở 35 °C thì cây bút sẽ ra sao?', 'Suppose the maker switched to a wax that melts at just 35 °C. How would the pen behave?'),
            [
              [q('Viết đậm hơn', 'It writes darker'), q('Sáp có phải là chất màu không?', 'Is the wax a dye?')],
              [q('Không xoá được nữa', 'It can no longer be erased'), q('Chà tay có tới 35 °C không?', 'Can rubbing reach 35 °C?')],
              [q('Dễ xoá, mà trưa hè chữ cũng tự biến mất', 'Easy to erase, yet words vanish by themselves on a hot day'), q('Nhiệt độ chảy được chọn cao hơn đời thường.', 'The melting point is chosen above everyday warmth.'), true],
              [q('Chữ sẽ phát sáng trong đêm, vì sáp chảy sớm thì có dư năng lượng và phải thải bớt ra ngoài thành ánh sáng', 'The words glow at night, since wax that melts early has spare energy and must let it out as light'), q('Sáp chảy là toả nhiệt hay thu nhiệt?', 'Does melting give out heat or take it in?')]
            ],
            q('Chọn mốc nhiệt là việc của nhà hoá học: đổi loại sáp là đổi mốc. Nhãn báo sữa đủ ấm cũng dùng cách này.', 'Picking the mark is the chemist’s job: change the wax and you change the mark. Labels that show warm milk use the same idea.'),
            { svg: figP2, alt: q('Miếng sáp nóng lên.', 'A lump of wax warming up.') }),
          mc('c11ik-p3', 'explain',
            q('Giấy in hoá đơn không cần mực. Đầu in chỉ nóng lên từng chấm. Vì sao chỗ nóng hoá đen?', 'Receipt paper needs no ink. The print head just heats up in dots. Why does the hot spot turn black?'),
            [
              [q('Vì giấy bị cháy', 'The paper is scorched'), q('Có mùi khét lúc tính tiền không?', 'Does the till smell of burning?')],
              [q('Hai chất nằm riêng trên giấy chảy ra, chạm nhau và sinh màu', 'Two substances kept apart on the paper melt, touch and make colour'), q('Cùng cặp chất như cây bút, chỉ ngược chiều.', 'The same pair as in the pen, run the other way.'), true],
              [q('Vì đầu in có mực đen', 'The head holds black ink'), q('Có ai phải thay mực cho máy này không?', 'Does anyone refill this machine?')],
              [q('Vì nhiệt hút bụi đen ở trong không khí chung quanh lại và ép chúng dính chặt vào mặt giấy thành ra chữ', 'Because heat draws black dust from the air around and presses it hard onto the paper to form letters'), q('Ở phòng sạch thì hoá đơn có in được không?', 'Would it still print in a dust-free room?')]
            ],
            q('Một số giấy hoá đơn dùng chất hiện màu là BPA hoặc BPS. Đừng cho em bé ngậm, và rửa tay trước khi ăn.', 'Some receipt paper uses BPA or BPS as the developer. Never let babies chew it, and wash hands before eating.'),
            { svg: figP3, alt: q('Tờ hoá đơn.', 'A receipt.') }),
          {
            id: 'c11ik-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi viên nang rộng 3 µm. Xếp sát nhau thành một hàng ngang nét chữ rộng 0,6 mm thì được bao nhiêu viên?', 'Each capsule is 3 µm wide. Packed side by side across a pen stroke 0.6 mm wide, how many fit in the row?'),
            figure: { svg: figP4, alt: q('Hàng viên nang.', 'A row of capsules.') },
            answer: 200, tolerance: 0, unit: q('viên', 'capsules'),
            commonErrors: [
              { value: 0.2, feedback: q('Con quên đổi mm ra µm.', 'You forgot to turn mm into µm.') },
              { value: 1800, feedback: q('Con nhân. Muốn biết xếp được mấy viên thì phải chia.', 'You multiplied. To see how many fit, divide.') }
            ],
            wrongFeedback: q('1 mm bằng 1000 µm.', '1 mm is 1000 µm.'),
            hint: q('600 µm chia cho 3 µm.', '600 µm divided by 3 µm.'),
            explain: q('Mắt mình không thấy từng viên, nên nét chữ trông liền một mảng.', 'Our eyes cannot pick out single capsules, so the stroke looks solid.')
          },
          {
            id: 'c11ik-p5', type: 'order', kind: 'predict',
            prompt: q('Chà đuôi bút lên chữ: xếp thứ tự.', 'Rubbing the pen’s tip over a word: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ma sát làm giấy nóng lên', 'Friction warms the paper') },
              { text: q('Sáp trong viên nang chảy', 'Wax in the capsules melts') },
              { text: q('Chất hiện màu rời chất màu', 'The developer leaves the dye') },
              { text: q('Chất màu khép vòng, chữ tàng hình', 'The dye closes its ring, words vanish') }
            ],
            wrongFeedback: q('Sáp phải lỏng thì các phân tử mới đi được.', 'Molecules can move away just when the wax is liquid.'),
            hint: q('Nóng, chảy, rời, khép.', 'Warm, melt, part, close.'),
            explain: q('Làm ngược lại: thật lạnh, sáp đông, hai chất chạm nhau, chữ hiện.', 'Run it backwards: deep cold, the wax sets, the pair touch, the words appear.')
          },
          mc('c11ik-p6', 'compute',
            q('Một ruột bút viết được 800 m nét. Mỗi trang vở tốn 16 m. Mỗi ngày con viết 5 trang. Dùng được mấy ngày?', 'One refill draws 800 m of line. A page takes 16 m. You fill 5 pages a day. How many days does it last?'),
            [
              [q('10 ngày', '10 days'), q('800 chia 16 được 50 trang, mỗi ngày 5 trang.', '800 ÷ 16 is 50 pages, at 5 a day.'), true],
              [q('50 ngày', '50 days'), q('Đó là số trang, không phải số ngày.', 'That is pages, not days.')],
              [q('160 ngày', '160 days'), q('Con chia cho 5 mà quên mỗi trang tốn 16 m.', 'You divided by 5 but forgot the 16 m a page.')],
              [q('250 ngày', '250 days'), q('Con nhân với 5 thay vì chia.', 'You multiplied by 5 instead of dividing.')]
            ],
            q('Mực viên nang mau hết hơn mực bi, vì phần lớn thể tích là vỏ và sáp chứ không phải màu.', 'Capsule ink runs out sooner than ballpoint, since most of its volume is shell and wax, not dye.'),
            { svg: figP6, alt: q('Cây bút và trang vở.', 'A pen and a page.') })
        ]
      },
      apply: {
        intro: q('Cây bút trong phòng thi, chìa khoá với bóng đèn, và chữ ký trên giấy bán xe.', 'A pen in the exam room, a key and a lamp, and a signature on a sale paper.'),
        questions: [
          mc('c11ik-a1', 'real-world',
            q('Đang thi thì bút hết mực. Bạn bàn bên được giám thị cho phép, đưa con cây bút xoá được. Con làm gì?', 'Your pen dies during an exam. With the invigilator’s leave, a neighbour offers you an erasable one. What do you do?'),
            [
              [q('Cảm ơn, rồi xin giám thị một cây bút mực thường', 'Say thanks, then ask the invigilator for an ordinary pen'), q('Bài thi có thể gặp nóng trên đường về nơi chấm.', 'The papers may meet heat on their way to be marked.'), true],
              [q('Dùng luôn, vì chữ viết bằng bút này lỡ có mất thì người chấm chỉ cần để bài vào ngăn đá là đọc được hết', 'Use it: if the words vanish, the marker just has to put the paper in a freezer to read everything again'), q('Người chấm có biết để mà làm vậy không?', 'Would the marker know to do that?')],
              [q('Dùng luôn cho kịp giờ', 'Use it to save time'), q('Mười phút đổi lấy cả bài thi, có đáng không?', 'Is saving minutes worth the whole paper?')],
              [q('Viết bằng bút chì', 'Write in pencil'), q('Quy chế thi có cho viết bài bằng chì không?', 'Do exam rules allow answers in pencil?')]
            ],
            q('Mang theo hai cây bút thường là cách rẻ nhất để khỏi lo.', 'Two ordinary pens in your bag are the cheapest insurance.'),
            { svg: figA1, alt: q('Bài thi và cây bút.', 'An exam paper and a pen.') }),
          mc('c11ik-a2', 'connect',
            q('Chìa khoá cắm trong ổ thì đèn sáng. Rút chìa ra, đèn tắt. Bóng đèn vẫn còn nguyên. Giống điều gì trong bài?', 'With the key in its lock the lamp is on. Pull it out and the lamp goes off. The bulb is still there. What in the lesson is this like?'),
            [
              [q('Đuôi bút cọ lên giấy', 'The tip rubbing on paper'), q('Chìa khoá có làm nóng bóng đèn không?', 'Does the key warm the bulb?')],
              [q('Giấy báo ngả vàng', 'Newspaper turning yellow'), q('Giấy vàng rồi có trắng lại không?', 'Does yellowed paper go white again?')],
              [q('Viên nang nhỏ quá, mắt không thấy', 'Capsules too small to see'), q('Bóng đèn có nhỏ quá không?', 'Is the bulb too small?')],
              [q('Phenol tách ra là hết màu, mà không mất phân tử nào', 'The phenol moves away and colour stops, with no molecule lost'), q('Chìa là chất hiện màu, đèn là chất màu.', 'The key is the developer; the lamp is the dye.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chìa cắm lại lúc nào cũng được. Mực thì phải chờ đủ lạnh cho sáp đông.', 'The picture breaks at one point: a key goes back any time. Ink has to wait for cold enough to set the wax.'),
            { svg: figA2, alt: q('Chìa khoá và bóng đèn.', 'A key and a lamp.') }),
          {
            id: 'c11ik-a3', type: 'open', kind: 'explain',
            prompt: q('Chú bán xe, đang ký giấy bằng cây bút xoá được của con. Chú nói: “Bút nào chẳng là bút.” Con nói gì với chú?', 'Your uncle is selling his motorbike and signing the paper with your erasable pen. “A pen is a pen,” he says. What do you tell him?'),
            figure: { svg: figA3, alt: q('Tờ giấy có chữ ký.', 'A signed paper.') },
            points: [
              q('Ngăn lại lịch sự trước khi chú ký xong.', 'Stop him politely before he finishes.'),
              q('Nói lí do: gặp nóng thì chữ ký biến mất, ai cũng xoá sửa được.', 'Give the reason: heat makes the signature vanish, and anyone could alter it.'),
              q('Đề nghị: ký lại toàn bộ bằng bút mực thường, trên bản mới.', 'Suggest: sign it all again on a fresh copy with an ordinary pen.')
            ],
            model: q('Chú ơi, khoan ký. Cây này của con là bút xoá được, để trong cốp xe nóng là chữ ký bay màu hết. Người ta cũng chà đi, sửa số tiền được nữa. Chú in tờ khác rồi ký bằng bút bi thường nha, con chạy lấy cho.', 'Uncle, please hold on. This is my erasable pen. Left in a hot storage box, your signature would vanish. Someone could also rub out the price and change it. Print a fresh copy and sign with an ordinary ballpoint. I will run and fetch one.'),
            explain: q('Hãng bút cũng in lời dặn: không dùng cho giấy tờ quan trọng, bài thi, phong bì thư.', 'The makers print the same warning: not for legal papers, exams or addressing envelopes.')
          }
        ],
        mission: q('Lấy một tờ hoá đơn siêu thị bỏ đi. Cào nhanh móng tay lên mặt bóng rồi lên mặt kia. Mặt nào hiện vệt đen? Cào chậm thì sao? Đo xem phải cào nhanh mấy lượt mới thấy. Xong nhớ rửa tay.', 'Take an old shop receipt. Scratch a fingernail quickly across the shiny side, then the other. Which side shows a dark line? What about a slow scratch? Count how many quick strokes it takes. Wash your hands after.')
      },
      review: {
        cards: [
          { id: 'c11ik-r1', front: q('Chà đuôi bút làm mất chữ nhờ gì?', 'How does rubbing remove the words?'), back: q('Nhờ nhiệt do ma sát.', 'By heat from friction.') },
          { id: 'c11ik-r2', front: q('Mực có rời tờ giấy không?', 'Does the ink leave the paper?'), back: q('Không, nó chỉ thành không màu.', 'No, it just turns colourless.') },
          { id: 'c11ik-r3', front: q('Chất nào làm chất màu hiện màu?', 'What makes the dye show colour?'), back: q('Chất hiện màu, thường là phenol nhường H⁺.', 'The developer, often a phenol lending H⁺.') },
          { id: 'c11ik-r4', front: q('Muốn chữ hiện lại thì làm sao?', 'How do you bring the words back?'), back: q('Để thật lạnh, ví dụ ngăn đá.', 'Make it very cold, as in a freezer.') },
          { id: 'c11ik-r5', front: q('Có nên ký tên bằng bút này không?', 'Should you sign with this pen?'), back: q('Không, chữ ký có thể biến mất.', 'No, the signature could vanish.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
