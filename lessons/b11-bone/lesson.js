/* Lesson: b11-bone — Xương, calcium và cân bằng nội môi (Sinh học 11). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-bone/bank'].model, D = M.draw;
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
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function bone(x, y, c) { return '<path d="M' + (x + 8) + ',' + (y - 7) + ' Q' + (x - 2) + ',' + (y - 20) + ' ' + (x - 8) + ',' + (y - 8) + ' Q' + (x - 16) + ',' + y + ' ' + (x - 8) + ',' + (y + 8) + ' Q' + (x - 2) + ',' + (y + 20) + ' ' + (x + 8) + ',' + (y + 7) + ' H' + (x + 48) + ' Q' + (x + 58) + ',' + (y + 20) + ' ' + (x + 64) + ',' + (y + 8) + ' Q' + (x + 72) + ',' + y + ' ' + (x + 64) + ',' + (y - 8) + ' Q' + (x + 58) + ',' + (y - 20) + ' ' + (x + 48) + ',' + (y - 7) + ' Z" fill="' + (c || '#fef3c7') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tube(x, k) { return rect(x, 36, 44, 58, '#fda4af', 2) + rect(x, 36, k, 58, '#fef3c7', 1) + rect(x + 44 - k, 36, k, 58, '#fef3c7', 1); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(78, 48, 15, '#e0f2fe') + rect(62, 66, 32, 28, '#f8fafc', 8) + sep(116) + big(258, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCrew = centred(ball(66, 58, 11, '#f87171') + ball(118, 58, 11, '#60a5fa') + rect(56, 78, 24, 14, '#fff', 2) + rect(104, 78, 28, 14, '#fef3c7', 2), 107);
  var figLoad = centred(path('M82,34 V52 M74,46 L82,54 L90,46', RD, 5) + bone(54, 76), 118);
  var figPeak = centred('<path d="M56,92 Q74,50 92,42 Q104,40 116,48 L148,72 V92 Z" fill="#fde68a"/>' + path('M56,92 Q74,50 92,42 Q104,40 116,48 L148,72', OR, 5) + path('M54,93 H152', INK, 3), 97);

  /* learning part 2 */
  var figBlood = centred(rect(56, 50, 84, 28, '#fecaca', 12) + ball(74, 64, 6, '#fef3c7') + ball(98, 64, 6, '#fef3c7') + ball(122, 64, 6, '#fef3c7'), 102);
  var figOut = centred(bone(68, 50) + path('M100,66 V84 M92,78 L100,86 L108,78', RD, 5), 104);
  var figGut = centred(ball(76, 60, 15, '#fbbf24') + path('M76,36 V38 M76,82 V86 M50,60 H54 M98,60 H102', OR, 4) + path('M112,60 H132 M126,53 L134,60 L126,67', INK, 4), 108);

  /* learning part 3 */
  var figPlate = centred(ball(86, 64, 28, '#fff') + '<path d="M70,64 Q82,52 94,64 Q82,76 70,64 Z M94,64 L104,56 V72 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>', 114);
  var figJump = centred(ball(82, 40, 8, '#fed7aa') + path('M82,50 V68 M82,68 L72,80 M82,68 L92,80 M82,54 L66,62 M82,54 L98,62', INK, 5) + path('M58,93 H106', GY, 4), 118);

  /* questions */
  var figC1 = card('<circle cx="80" cy="54" r="19" fill="#fff" stroke="' + RD + '" stroke-width="5"/>' + path('M80,76 V94', INK, 6) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figC2 = card(ball(76, 56, 9, '#fb923c') + ball(98, 56, 9, '#fb923c') + ball(76, 78, 9, '#fb923c') + ball(100, 78, 13, '#dc2626') + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP1 = card(person(72, '#86efac') + person(104, '#d8b4fe') + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 36, 50, 58, '#fef3c7', 2) + path('M78,38 L88,56 L78,70 L90,92', INK, 3) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP3 = card(ball(72, 54, 8, '#fed7aa') + path('M82,60 L122,66 M88,62 L100,46', INK, 5) + path('M54,82 Q66,74 78,82 Q90,90 102,82 Q114,74 126,82', BL, 5) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP4 = card(rect(58, 38, 28, 56, '#fff', 3) + rect(98, 38, 28, 56, '#fff', 3) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(74, 48, 34, 32, '#e2e8f0', 4) + rect(54, 54, 14, 20, '#60a5fa', 1) + rect(114, 54, 14, 20, '#60a5fa', 1) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figA1 = card(ball(66, 74, 9, '#fed7aa') + rect(80, 66, 34, 18, '#d8b4fe', 7) + path('M116,74 H142', INK, 6) + path('M54,92 H148', GY, 4) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 60, 84, 30, '#64748b', 2) + path('M64,75 H80 M116,75 H132', '#fff', 4) + ball(98, 75, 9, '#1e293b') + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 50, 40, 44, '#fff', 5) + rect(68, 36, 32, 12, '#60a5fa', 3) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(tube(58, 14) + sep(120) + tube(138, 6), 80);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-bone',
    version: 1,
    minutes: 45,
    summary: q('Xương luôn bị phá và xây lại. Nó cũng là kho calcium cho máu. Lực đè, thức ăn và tuổi tác quyết định kho đầy hay vơi.', 'Bone is always being removed and rebuilt. It is also the blood’s calcium store. Load, food and age decide how full it is.'),
    terms: [q('loãng xương', 'osteoporosis'), q('tuyến cận giáp', 'parathyroid glands'), q('cân bằng nội môi', 'homeostasis'), q('vitamin D', 'vitamin D')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ANTV - Truyền hình Công an Nhân dân', verified: '2026-12-27', title: q('Bệnh loãng xương: nguyên nhân, triệu chứng', 'Osteoporosis: causes and signs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XwYN46eQPnk' },
      { kind: 'video', lang: 'en', source: 'NASA Video', verified: '2026-12-27', title: q('Bay vào vũ trụ ảnh hưởng tới xương ra sao (tiếng Anh)', 'How space exploration affects astronauts’ bones'), url: 'https://www.youtube.com/watch?v=NMZDhJiKw3k' }
    ],
    steps: {
      hook: {
        scenario: q('Một phi hành gia khoẻ mạnh lên trạm vũ trụ sáu tháng. Ăn đủ chất, uống đủ calcium. Về Trái Đất đo lại, xương hông và chân nhẹ đi thấy rõ.', 'A healthy astronaut spends six months on the space station, eating well, with plenty of calcium. Back on Earth, scans show hips and legs have clearly lost bone.'),
        prompt: q('Xương biến đi đâu, và vì sao?', 'Where did the bone go, and why?'),
        figure: { svg: figHook, alt: q('Một phi hành gia.', 'An astronaut.') },
        options: [
          { text: q('Thức ăn trên trạm vẫn thiếu calcium', 'The station food was short of calcium after all') },
          { text: q('Tia vũ trụ đốt cháy xương', 'Cosmic rays burnt the bone away') },
          { text: q('Không còn gì đè lên nên xương bị gỡ bớt', 'With no load on it, bone was taken apart') }
        ],
        answer: 2,
        reveal: q('Ở đó người trôi lơ lửng, chân không phải đỡ gì. Cơ thể thấy xương dày là thừa nên cho tháo bớt, calcium vào máu rồi theo nước tiểu ra ngoài. Xương không phải cái cột đá: nó sống, và thay đổi theo việc con làm mỗi ngày.', 'Up there you float and your legs hold up nothing. The body finds thick bone wasteful and has it taken apart; calcium enters the blood and leaves in urine. Bone is no stone pillar: it is alive and changes with what you do each day.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-bone/bank',
        tasks: [
          { id: 'b11xg-t1', auto: true, text: q('Mở Gửi vào hay rút ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Paid in or taken out. Get 4 cases right on the first guess.') },
          { id: 'b11xg-t2', auto: true, text: q('Mở Món nào nhiều calcium. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which food has calcium. Get 4 cases right on the first guess.') },
          { id: 'b11xg-t3', auto: false, text: q('Ghi lại các món con ăn hôm qua. Khoanh những món có nhiều calcium. Được mấy món? Kể rồi đánh dấu.', 'List what you ate yesterday. Circle the foods with plenty of calcium. How many? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Xương luôn được làm lại', 'Bone is always being remade'), items: [
              { svg: figCrew, alt: q('Hai loại tế bào, một phá một xây.', 'Two kinds of cell, one removing, one building.'), text: q('Trong xương có **tế bào phá** và **tế bào xây**. Sau chừng **mười năm** thì gần cả bộ xương đã mới.', 'Bone holds cells that **remove** and cells that **build**. In about **ten years** nearly the whole skeleton is new.') },
              { svg: figLoad, alt: q('Mũi tên đè lên khúc xương.', 'An arrow pressing on a bone.'), text: q('**Lực đè** báo chỗ nào cần chắc. Chạy, nhảy thì **xây thêm**; nằm lâu thì **gỡ bớt**.', '**Load** shows where strength is needed. Running and jumping mean **more building**; long rest means **less bone**.') },
              { svg: figPeak, alt: q('Đường cong lên cao rồi xuống dần.', 'A curve that rises and then slowly falls.'), text: q('Khối xương **cao nhất ở tuổi hai mươi mấy**, rồi giảm dần. Phụ nữ **sau mãn kinh** giảm nhanh hơn.', 'Bone mass **peaks in the twenties**, then slowly falls. It falls faster in women **after menopause**.') }
          ] },
          { type: 'check', question: mc('b11xg-c1', 'predict',
            q('Người chơi quần vợt chuyên nghiệp từ nhỏ. So xương cánh tay cầm vợt với tay kia thì sao?', 'Someone has played tennis at a high level since childhood. How does the bone of the racket arm compare with the other?'),
            [
              [q('Mỏng hơn, vì bị mài mòn', 'Thinner, as it wears away'), q('Cái đinh thì mòn. Xương có tự sửa được không?', 'A nail wears out. Can bone repair itself?')],
              [q('Dày hơn, vì chịu lực đập nhiều năm', 'Thicker, after years of heavy blows'), q('Chỗ nào bị đè nhiều thì được xây thêm.', 'Where the load is greater, more is built.'), true],
              [q('Y như nhau, vì cả hai tay cùng ăn chung một nguồn calcium', 'Just the same, because both arms are fed from one supply of calcium'), q('Chung nguyên liệu, nhưng lời nhắc xây có giống nhau không?', 'Same materials, but is the call to build the same?')],
              [q('Dài gấp đôi', 'Twice as long'), q('Con thấy vận động viên nào tay dài tay ngắn vậy chưa?', 'Have you ever seen a player like that?')]
            ],
            q('Tập từ nhỏ thì khác biệt rõ hơn tập lúc đã lớn. Xương đang lớn nghe lời nhắc nhất.', 'The gap is larger in those who began as children. Growing bone listens best.'),
            { svg: figC1, alt: q('Cây vợt.', 'A racket.') }) },
          { type: 'chain', title: q('Kho calcium của máu', 'The blood’s calcium store'), items: [
              { svg: figBlood, alt: q('Mạch máu có hạt calcium.', 'A blood vessel with calcium.'), text: q('Tim đập, cơ co, máu đông đều cần **calcium trong máu**. Mức ấy được giữ **rất sát**.', 'Heartbeat, muscles and clotting all need **calcium in the blood**. Its level is held **very steady**.') },
              { svg: figOut, alt: q('Calcium đi ra khỏi xương.', 'Calcium leaving a bone.'), text: q('Máu vừa thiếu, **tuyến cận giáp** tiết hormone: **rút calcium từ xương**, thận giữ lại nhiều hơn.', 'When it dips, the **parathyroid glands** release hormone: calcium is **drawn from bone** and the kidneys save more.') },
              { svg: figGut, alt: q('Mặt Trời và mũi tên.', 'The Sun and an arrow.'), text: q('**Vitamin D** giúp **ruột hút calcium**. Da tự làm ra nó khi có **nắng**.', '**Vitamin D** helps the **gut take in calcium**. Skin makes it in **sunshine**.') }
          ] },
          { type: 'check', question: mc('b11xg-c2', 'explain',
            q('Một chú có bướu nhỏ ở tuyến cận giáp, làm hormone tiết ra quá nhiều suốt mấy năm. Chuyện gì xảy ra?', 'A man has a small growth on a parathyroid gland, so for years far too much hormone is released. What happens?'),
            [
              [q('Xương dày lên, máu thiếu calcium', 'Bones thicken and blood runs short of calcium'), q('Hormone này rút khỏi xương hay gửi vào?', 'Does this hormone take from bone, or pay in?')],
              [q('Không sao, vì ruột tự bù lại', 'Nothing, as the gut makes up for it'), q('Ruột có biết là đang thừa không?', 'Does the gut know there is too much?')],
              [q('Máu thừa calcium, xương mỏng dần, dễ có sỏi thận', 'Too much calcium in blood, thinning bone, and a risk of kidney stones'), q('Chuông báo “thiếu” kêu hoài dù không thiếu.', 'The “shortage” bell rings on with no shortage.'), true],
              [q('Chú ấy cao thêm mấy phân dù đã ngoài bốn mươi tuổi rồi', 'He grows several centimetres taller, although he is over forty'), q('Người lớn còn sụn tăng trưởng ở đầu xương không?', 'Do adults still have growth plates?')]
            ],
            q('Bệnh này thường được phát hiện nhờ xét nghiệm máu thông thường, và chữa được bằng cách mổ lấy cái bướu.', 'It is often found by an ordinary blood test, and removing the growth cures it.'),
            { svg: figC2, alt: q('Bốn tuyến nhỏ, một cái to hơn.', 'Four small glands, one of them larger.') }) },
          { type: 'chain', title: q('Giữ kho cho đầy', 'Keeping the store full'), items: [
              { svg: figPlate, alt: q('Đĩa có con cá.', 'A plate with a fish.'), text: q('Ăn **cá nhỏ cả xương, sữa, đậu hũ, rau xanh**. Đừng bỏ bữa để ốm đi: xương mất trước khi con hay.', 'Eat **small fish with bones, milk, tofu, greens**. Do not skip meals to get thin: bone goes before you notice.') },
              { svg: figJump, alt: q('Một người đang nhảy.', 'Someone jumping.'), text: q('**Chạy, nhảy** mỗi ngày, ra nắng sớm, **không hút thuốc**. Người lớn tuổi nên **đo mật độ xương**.', '**Run and jump** daily, get morning sun, **do not smoke**. Older people should have a **bone scan**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta ví xương như ngân hàng. Thật ra xương còn có sợi collagen, tuỷ tạo máu, và nhiều hormone khác cùng tham gia.', 'We compared bone to a bank. Bone also has collagen fibres and blood-making marrow, and more hormones take part.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc này đang gửi vào nhiều hơn, hay rút ra nhiều hơn?', 'Ask: right now, is more being paid in or taken out?') },
        keyPoints: [
          { svg: figLoad, alt: q('Lực đè lên xương.', 'A load on a bone.'), text: q('Xương được xây ở chỗ chịu lực.', 'Bone is built where it carries load.') },
          { svg: figOut, alt: q('Calcium rời xương.', 'Calcium leaving bone.'), text: q('Máu thiếu calcium thì rút từ xương.', 'When blood runs short, bone pays.') },
          { svg: figPeak, alt: q('Đường cong khối xương.', 'A curve of bone mass.'), text: q('Gửi nhiều nhất là lúc còn trẻ.', 'Youth is when most is saved.') }
        ],
        links: [
          { lesson: 'b11-excretion', note: q('Con đã biết cơ thể giữ nước, muối, đường trong máu ở mức đều. Bài này xem calcium được giữ đều ra sao, và ai phải trả giá.', 'You know the body keeps water, salt and sugar in the blood steady. This lesson shows how calcium is kept steady, and who pays for it.') }
        ]
      },
      practice: {
        questions: [
          mc('b11xg-p1', 'find-error',
            q('Bạn con nói: “Loãng xương là chuyện của bà nội. Tụi mình còn trẻ, lo làm gì.” Nhầm ở đâu?', 'Your friend says: “Weak bones are Grandma’s problem. We are young, so why worry?” Where is the slip?'),
            [
              [q('Trẻ con mới là người hay bị loãng xương nhất, chứ không phải người già', 'Children are the ones who get it most of all, and not older people'), q('Ai hay gãy cổ xương đùi khi té nhẹ?', 'Who breaks a hip in a light fall?')],
              [q('Loãng xương là bệnh lây, nên ai cũng phải tránh', 'It is catching, so all should keep away from it'), q('Có vi khuẩn nào trong chuyện này không?', 'Is there any germ in this story?')],
              [q('Bà nội thì không cần lo nữa, vì đã quá trễ', 'Grandma need not bother, as it is far too late'), q('Bà đi bộ mỗi ngày thì có ích gì không?', 'Would a daily walk do her any good?')],
              [q('Tuổi này chính là lúc gửi vào nhiều nhất', 'These are the very years when most is paid in'), q('Phần lớn khối xương cả đời được xây trước tuổi hai mươi mấy.', 'Most of a lifetime’s bone is laid down by the early twenties.'), true]
            ],
            q('Về già ai cũng rút dần. Ai gửi nhiều lúc trẻ thì còn lâu mới cạn.', 'All of us draw it down with age. Those who saved more when young take far longer to run low.'),
            { svg: figP1, alt: q('Bạn nhỏ và bà.', 'A child and a grandmother.') }),
          mc('b11xg-p2', 'what-if',
            q('Nếu tế bào phá xương ngừng hẳn, chỉ còn tế bào xây, thì xương ra sao?', 'What if the cells that remove bone stopped for good and just the builders were left?'),
            [
              [q('Bền mãi, không bao giờ gãy', 'Strong for ever, never breaking'), q('Vết nứt cũ thì ai dọn đi?', 'Then who clears away old cracks?')],
              [q('Tan ra trong máu', 'It dissolves in the blood'), q('Ai mới là người đưa calcium vào máu?', 'Who is it that sends calcium into the blood?')],
              [q('Đặc hơn nhưng giòn, vì vết nứt cũ không được dọn', 'Denser yet brittle, as old cracks are never cleared'), q('Có một bệnh hiếm đúng như vậy: xương đá.', 'A rare illness is just like this: marble bone disease.'), true],
              [q('Xương mềm ra và uốn cong được như cọng thun', 'It turns soft and can be bent about like a rubber band'), q('Mềm là do thiếu khoáng. Ở đây khoáng thiếu hay thừa?', 'Softness means too little mineral. Is it short here?')]
            ],
            q('Phá không phải là kẻ xấu. Muốn sửa đường thì phải đào chỗ hư lên trước.', 'Removing is not the villain. To mend a road you must first dig up the bad part.'),
            { svg: figP2, alt: q('Khối xương có vết nứt.', 'A block of bone with a crack.') }),
          mc('b11xg-p3', 'explain',
            q('Bơi rất tốt cho tim và phổi. Sao nó giúp xương ít hơn nhảy dây?', 'Swimming is excellent for heart and lungs. Why does it help bones less than skipping?'),
            [
              [q('Vì nước hồ bơi ngấm qua da rồi hoà tan bớt calcium ở trong xương', 'Because pool water soaks through the skin and dissolves calcium from the bones'), q('Nếu vậy thì tắm lâu có gãy xương không?', 'Would long baths break bones, then?')],
              [q('Vì nước nâng người lên, xương ít bị đè', 'Because water holds you up, so bones carry little load'), q('Phi hành gia mất xương cũng vì lẽ đó.', 'That is just why astronauts lose bone.'), true],
              [q('Vì bơi không tốn sức', 'Because swimming takes no effort'), q('Bơi mười vòng xong con có mệt không?', 'Are you not tired after ten lengths?')],
              [q('Vì hồ bơi lạnh', 'Because pools are cold'), q('Bơi ở hồ nước ấm thì xương có dày lên không?', 'Would a warm pool thicken them?')]
            ],
            q('Không cần bỏ bơi. Mỗi tuần thêm vài buổi chạy, nhảy, đá bóng là đủ cả hai.', 'No need to give up swimming. Add a few sessions of running, jumping or football each week and you have both.'),
            { svg: figP3, alt: q('Người đang bơi.', 'A swimmer.') }),
          {
            id: 'b11xg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bạn cần 1300 mg calcium mỗi ngày. Hôm nay bạn uống 2 ly sữa, mỗi ly 290 mg, và ăn cá nhỏ được 340 mg. Còn thiếu bao nhiêu miligam?', 'A teenager needs 1300 mg of calcium a day. Today they had 2 glasses of milk, 290 mg each, and small fish worth 340 mg. How many milligrams short are they?'),
            figure: { svg: figP4, alt: q('Hai ly sữa.', 'Two glasses of milk.') },
            answer: 380, tolerance: 0, unit: q('miligam', 'milligrams'),
            commonErrors: [
              { value: 670, feedback: q('Con mới tính một ly sữa. Bạn uống mấy ly?', 'You counted one glass. How many were there?') },
              { value: 920, feedback: q('Đó là phần đã ăn được. Đề hỏi phần còn thiếu.', 'That is what they have had. The shortfall is asked.') }
            ],
            wrongFeedback: q('Cộng hết phần đã ăn trước.', 'First add up what was eaten.'),
            hint: q('2 × 290 + 340 = 920 mg.', '2 × 290 + 340 = 920 mg.'),
            explain: q('1300 − 920 = 380 miligam. Thêm miếng đậu hũ, đĩa rau và hũ sữa chua là gần đủ. Mức này theo khuyến nghị của Mỹ; bảng của Việt Nam có thể hơi khác.', '1300 − 920 = 380 milligrams. Tofu, a plate of greens and a yoghurt nearly cover it. This is the US figure; Viet Nam’s table may differ a little.')
          },
          {
            id: 'b11xg-p5', type: 'order', kind: 'predict',
            prompt: q('Con bỏ bữa cả ngày, calcium trong máu vừa tụt. Cơ thể làm gì? Xếp thứ tự.', 'You skip meals all day and calcium in your blood dips. What does the body do? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tuyến cận giáp nhận ra máu thiếu calcium', 'The parathyroids notice the dip') },
              { text: q('Hormone được tiết vào máu', 'Hormone is released into the blood') },
              { text: q('Tế bào phá xương làm việc mạnh hơn', 'Bone-removing cells work harder') },
              { text: q('Calcium từ xương vào máu, về lại mức cũ', 'Calcium leaves bone and blood is back to normal') }
            ],
            wrongFeedback: q('Hormone phải tới nơi thì tế bào mới làm.', 'The hormone must arrive before the cells act.'),
            hint: q('Nhận ra, tiết, gỡ, đủ lại.', 'Notice, release, remove, restore.'),
            explain: q('Đủ rồi thì tuyến giảm tiết. Đây là một vòng cân bằng nội môi, giống đường huyết.', 'Once restored, the glands ease off. It is a loop of homeostasis, like blood sugar.')
          },
          mc('b11xg-p6', 'compute',
            q('Xương hông của một phi hành gia đo được 900 điểm. Mỗi tháng trên trạm mất 1% của số ban đầu. Sau 6 tháng còn bao nhiêu?', 'An astronaut’s hip bone scores 900 points. Each month on the station it loses 1% of the starting value. What is left after 6 months?'),
            [
              [q('846 điểm', '846 points'), q('1% là 9 điểm, sáu tháng mất 54.', '1% is 9 points; six months take 54.'), true],
              [q('891 điểm', '891 points'), q('Đó là sau một tháng. Bay mấy tháng?', 'That is after one month. How long was the flight?')],
              [q('894 điểm', '894 points'), q('Con trừ 6 điểm. 1% của 900 là bao nhiêu?', 'You took away 6 points. What is 1% of 900?')],
              [q('54 điểm', '54 points'), q('Đó là phần đã mất. Đề hỏi phần còn lại.', 'That is what was lost. What is left?')]
            ],
            q('Vì vậy trên trạm họ phải tập nặng khoảng hai giờ mỗi ngày, có dây ghì xuống máy chạy. Về đất rồi, xương hồi lại chậm hơn lúc mất.', 'So up there they train hard for about two hours a day, strapped down on a treadmill. Back on Earth, bone returns more slowly than it went.'),
            { svg: figP6, alt: q('Trạm vũ trụ.', 'A space station.') })
        ]
      },
      apply: {
        intro: q('Bà té trong nhà tắm, con đường đầy ổ gà, và hộp calcium.', 'Grandma’s fall, a road full of holes, and a tub of calcium.'),
        questions: [
          mc('b11xg-a1', 'real-world',
            q('Bà trượt chân té nhẹ trong nhà tắm. Bà đau ở háng, không đứng lên được, một chân trông ngắn hơn và xoay ra ngoài. Con làm gì?', 'Grandma slips gently in the bathroom. Her groin hurts, she cannot stand, and one leg looks shorter and turned outward. What do you do?'),
            [
              [q('Để bà nằm yên, đắp ấm, gọi 115 và người lớn', 'Keep her still and warm, call 115 and an adult'), q('Dấu hiệu ấy có thể là gãy xương vùng hông.', 'Those signs may mean a broken hip.'), true],
              [q('Đỡ bà đứng dậy tập đi vài bước cho máu lưu thông', 'Help her up to walk a few steps and get the blood moving'), q('Nếu xương đã gãy thì đứng lên sẽ ra sao?', 'If the bone is broken, what would standing do?')],
              [q('Kéo chân cho hai bên dài bằng nhau', 'Pull the leg until both are the same length'), q('Đầu xương gãy có thể cắt trúng thứ gì?', 'What might a broken end cut into?')],
              [q('Xoa dầu rồi mai tính', 'Rub on balm and wait till tomorrow'), q('Bà không đứng được, chờ tới mai có ổn không?', 'She cannot stand. Can this wait?')]
            ],
            q('Đừng cho bà ăn uống, vì có thể phải mổ. Sau này: gắn tay vịn, trải thảm chống trượt, để đèn đêm trong nhà tắm.', 'Give no food or drink, as she may need surgery. Later: fit grab rails, a non-slip mat and a night light in the bathroom.'),
            { svg: figA1, alt: q('Người nằm trên sàn.', 'A person lying on the floor.') }),
          mc('b11xg-a2', 'connect',
            q('Thành phố sửa đường: đội đào đi trước, đội trải nhựa theo sau. Năm nay đội đào vẫn đông, đội trải nhựa nghỉ bớt. Giống điều gì trong bài?', 'A city mends roads: diggers go first and pavers follow. This year the diggers are as many as ever but some pavers are off. What in the lesson is this like?'),
            [
              [q('Phi hành gia bay lơ lửng', 'Astronauts floating about'), q('Ở đó thiếu lực đè. Ở đây thiếu gì?', 'There the load is missing. What is missing here?')],
              [q('Ruột hút calcium nhờ vitamin D', 'The gut taking in calcium with vitamin D'), q('Đó là đưa nguyên liệu vào. Còn đây là ai nghỉ?', 'That is bringing in materials. Who is off work here?')],
              [q('Tuổi dậy thì cao vọt lên', 'Shooting up at puberty'), q('Lúc ấy bên nào làm mạnh hơn?', 'Which side works harder then?')],
              [q('Xương mỏng dần khi có tuổi', 'Bones thinning with age'), q('Xây không kịp phá thì đường đầy ổ gà.', 'When paving lags behind digging, holes appear.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đường không tự dày lên khi nhiều xe chạy. Xương thì có, càng chịu lực càng được xây.', 'The picture breaks at one point: a road does not thicken under traffic. Bone does: the more load, the more is built.'),
            { svg: figA2, alt: q('Con đường có ổ gà.', 'A road with a pothole.') }),
          {
            id: 'b11xg-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nghe quảng cáo rồi mua viên calcium về, uống gấp đôi cho “mau chắc xương”. Con nói gì với bà?', 'Grandma saw an advert, bought calcium tablets and takes double “to get strong bones faster”. What do you say?'),
            figure: { svg: figA3, alt: q('Hộp thuốc viên.', 'A tub of tablets.') },
            points: [
              q('Khen bà biết lo cho xương.', 'Praise her for looking after her bones.'),
              q('Uống nhiều quá cũng hại, như sỏi thận.', 'Too much does harm too, such as kidney stones.'),
              q('Rủ bà đi khám, ăn đủ, đi bộ cùng.', 'Offer a check-up, good food and walks together.')
            ],
            model: q('Bà lo cho xương là đúng lắm. Nhưng cô con dạy uống calcium nhiều quá thì phần thừa có thể thành sỏi thận, mà xương cũng không chắc nhanh hơn. Bà uống đúng liều thôi, để mẹ con mình đưa bà đi đo xương, hỏi bác sĩ. Chiều nào con cũng đi bộ với bà nha.', 'You are right to care for your bones, Grandma. But my teacher says that with too much calcium the extra can turn into kidney stones, and bones get no stronger for it. Please keep to the proper dose. We will take you for a bone scan and ask the doctor. And I will walk with you each afternoon.'),
            explain: q('Mang hết các hộp thuốc đang uống theo khi đi khám, vì calcium có thể cản vài thuốc khác.', 'Take all her tablets along to the doctor, as calcium can hinder some other medicines.')
          }
        ],
        mission: q('Rửa sạch một khúc xương đùi gà đã ăn, ngâm ngập trong giấm bốn, năm ngày, thay giấm một lần. Vớt ra rửa rồi bẻ thử: nó mềm và cong được, vì giấm đã lấy calcium đi. So với một khúc không ngâm.', 'Clean an eaten chicken leg bone and soak it in vinegar for four or five days, changing it once. Rinse and try to bend it: it is soft and flexible, as the vinegar took the calcium. Compare with one left dry.')
      },
      review: {
        cards: [
          { id: 'b11xg-r1', front: q('Vì sao phi hành gia mất xương?', 'Why do astronauts lose bone?'), back: q('Xương không bị đè nên bị gỡ bớt.', 'With no load, bone is taken apart.') },
          { id: 'b11xg-r2', front: q('Máu thiếu calcium thì lấy ở đâu?', 'Where does blood get calcium in a shortage?'), back: q('Rút từ xương, nhờ hormone tuyến cận giáp.', 'From bone, through parathyroid hormone.') },
          { id: 'b11xg-r3', front: q('Vitamin D làm gì?', 'What does vitamin D do?'), back: q('Giúp ruột hút calcium.', 'It helps the gut take in calcium.') },
          { id: 'b11xg-r4', front: q('Lúc nào xương được gửi vào nhiều nhất?', 'When is most bone saved?'), back: q('Tuổi thiếu niên, tới hai mươi mấy.', 'In the teens, up to the early twenties.') },
          { id: 'b11xg-r5', front: q('Người già té, chân ngắn và xoay ra ngoài?', 'An older person falls; leg short and turned out?'), back: q('Để nằm yên, gọi 115.', 'Keep them still and call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
