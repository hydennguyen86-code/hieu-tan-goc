/* Lesson: b11-acne — Mụn trứng cá: tuyến bã, vi khuẩn, viêm (Sinh học 11, phát triển ở người, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-acne/pore-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; }
  function face(x, mood) { return ball(x, 64, 28, SK) + dot(x - 10, 60, 3, INK) + dot(x + 10, 60, 3, INK) + path(mood ? 'M' + (x - 10) + ',73 Q' + x + ',81 ' + (x + 10) + ',73' : 'M' + (x - 9) + ',77 Q' + x + ',69 ' + (x + 9) + ',77', INK, 3); }
  /* a pore cut open: skin block with a sack; c = colour of what fills it */
  function pore(x, skin, c) { return '<rect x="' + (x - 34) + '" y="46" width="68" height="46" fill="' + skin + '"/><path d="M' + (x - 9) + ',46 V68 Q' + (x - 16) + ',88 ' + x + ',88 Q' + (x + 16) + ',88 ' + (x + 9) + ',68 V46 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 34) + ',46 H' + (x - 9) + ' M' + (x + 9) + ',46 H' + (x + 34), INK, 4); }
  function germ(x, y) { return '<rect x="' + (x - 8) + '" y="' + (y - 4) + '" width="16" height="8" rx="4" fill="#86efac" stroke="' + INK + '" stroke-width="2"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function tube(x) { return '<path d="M' + x + ',52 L' + (x + 46) + ',44 V84 L' + x + ',76 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + rect(x + 47, 54, 12, 20, '#fff', 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(face(86, 0) + dot(86, 44, 5, RD) + sep(134) + big(267, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPore = centred(pore(94, SK, '#fef9c3') + path('M94,86 V34', INK, 3), 106);
  var figHormone = centred(ball(66, 64, 9, OR) + arr(82, 98, 64) + pore(140, SK, YE), 84);
  var figPlug = centred(pore(94, SK, YE) + rect(86, 40, 16, 16, '#d6d3d1', 3), 106);

  /* learning part 2 */
  var figBugs = centred(pore(94, SK, YE) + germ(94, 62) + germ(94, 78) + rect(86, 38, 16, 13, '#d6d3d1', 3), 106);
  var figInflame = centred(pore(94, '#fca5a5', RD) + ball(66, 74, 7, '#fff') + ball(122, 74, 7, '#fff'), 106);
  var figScar = centred('<path d="M60,50 H82 Q94,76 106,50 H130 V92 H60 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>', 105);

  /* learning part 3 */
  var figCare = centred(tube(58), 113);
  var figTime = centred(rect(62, 40, 56, 50, '#fff', 4) + path('M62,54 H118 M81,54 V90 M100,54 V90 M62,72 H118', INK, 2.5), 110);

  /* questions */
  var figC1 = card('<rect x="60" y="46" width="68" height="46" fill="' + SK + '"/>' + path('M60,46 H128', INK, 4) + dot(94, 46, 8, '#292524') + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(ball(94, 66, 12, RD) + arr(58, 76, 66) + path('M130,66 H112 M119,59 L112,66 L119,73', INK, 3) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP1 = card(rect(62, 56, 44, 34, '#e0f2fe', 6) + path('M66,46 V38 H88 V48', GY, 6) + dot(118, 46, 5, '#7dd3fc') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M60,80 Q60,40 94,40 Q128,40 128,80 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M64,80 Q94,102 124,80', INK, 4) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP3 = card(face(88, 1) + face(156, 1) + dot(78, 46, 4, RD) + dot(100, 48, 4, RD) + dot(68, 68, 4, RD) + dot(108, 68, 4, RD) + sep(204) + big(302, 84, '?', RED, 54), 126);
  var figP4 = card(tube(60) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dot(80, 64, 17, '#92400e') + arr(104, 120, 64) + dot(142, 64, 17, '#fcd9b6') + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 54, 50, 36, '#fde68a', 6) + rect(58, 42, 58, 12, OR, 3) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card(path('M64,36 V64 Q64,84 84,84 Q104,84 104,64 V56 H132', GY, 13) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card(face(90, 0) + '<path d="M60,48 Q64,30 90,30 Q116,30 120,48 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M116,48 H134', INK, 5) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figSummary = centred(pore(94, SK, YE) + arr(136, 152, 64) + pore(196, '#fca5a5', RD), 55);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-acne',
    version: 1,
    minutes: 45,
    summary: q('Mụn bắt đầu khi dầu và da chết bít lỗ chân lông. Vi khuẩn đông lên phía sau, hệ miễn dịch kéo tới, và chỗ đó đỏ, sưng.', 'Acne starts when oil and dead skin block a pore. Bacteria build up behind, the immune system arrives, and the spot turns red.'),
    terms: [q('mụn trứng cá', 'acne'), q('tuyến bã nhờn', 'sebaceous gland'), q('androgen', 'androgen'), q('viêm', 'inflammation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bác sĩ Tân', verified: '2026-12-27', title: q('Quá trình hình thành mụn trứng cá như thế nào?', 'How does acne form? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=eCKsV3u3peg' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Căng thẳng có gây mụn không? (tiếng Anh)', 'Does stress cause pimples?'), url: 'https://www.youtube.com/watch?v=qz1FKi6z4Fc' }
    ],
    steps: {
      hook: {
        scenario: q('Mai chụp hình lớp. Tối nay soi gương, giữa trán có một hột đỏ. Sáng nay còn chưa thấy gì.', 'The class photo is tomorrow. Tonight the mirror shows a red spot on your forehead. This morning there was nothing.'),
        prompt: q('Hột ấy bắt đầu từ lúc nào?', 'When did that spot begin?'),
        figure: { svg: figHook, alt: q('Khuôn mặt có một hột đỏ.', 'A face with one red spot.') },
        options: [
          { text: q('Tối nay, vì lo quá', 'Tonight, from worry') },
          { text: q('Trưa nay, do bụi đường', 'At noon, from road dust') },
          { text: q('Từ mấy tuần trước, bên trong da', 'Weeks ago, inside the skin') }
        ],
        answer: 2,
        reveal: q('Hột đỏ là khúc cuối của một câu chuyện dài. Mấy tuần trước, một lỗ chân lông đã bắt đầu nghẽn mà mắt không thấy. Tới khi nó sưng lên mình mới để ý. Vì vậy bôi thuốc hôm nay không kịp cho ngày mai, nhưng giúp được cho tháng sau.', 'The red spot is the end of a long story. Weeks ago a pore began to block where no eye could see. We notice when it swells. So cream tonight is too late for tomorrow, but it helps next month.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-acne/pore-lab',
        tasks: [
          { id: 'b11ac-t1', auto: true, text: q('Mở Làm vậy có đỡ không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does that help. Get 4 cases right on the first guess.') },
          { id: 'b11ac-t2', auto: true, text: q('Mở Nhận mặt hột mụn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Name that spot. Get 4 cases right on the first guess.') },
          { id: 'b11ac-t3', auto: false, text: q('Sáng ngủ dậy, ép một miếng giấy mỏng lên trán, một miếng lên má. Soi ra sáng xem miếng nào trong hơn vì thấm dầu. Kể rồi đánh dấu.', 'On waking, press thin paper on your forehead and another on your cheek. Hold both to the light: which is clearer with oil? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lỗ chân lông bị nghẽn', 'A pore gets blocked'), items: [
              { svg: figPore, alt: q('Một lỗ chân lông cắt ngang.', 'A pore cut open.'), text: q('Mỗi **lỗ chân lông** có một sợi lông và **tuyến bã nhờn**. Dầu từ tuyến chảy lên, giữ da **mềm**.', 'Each **pore** holds a hair and an **oil gland**. Oil flows up from the gland and keeps skin **soft**.') },
              { svg: figHormone, alt: q('Hormone làm tuyến tiết nhiều dầu.', 'A hormone makes the gland oily.'), text: q('Dậy thì, hormone **androgen** tăng ở **cả nam lẫn nữ**. Tuyến bã **lớn lên** và tiết **nhiều dầu** hơn.', 'At puberty, **androgens** rise in **boys and girls alike**. Oil glands **grow** and make **more oil**.') },
              { svg: figPlug, alt: q('Miệng lỗ bị bít.', 'The mouth of the pore is sealed.'), text: q('Da luôn **rụng tế bào cũ**. Chúng dính vào dầu, thành cái **nhân** bít miệng lỗ.', 'Skin always **sheds old cells**. They stick to the oil and form a **plug** that seals the pore.') }
          ] },
          { type: 'check', question: mc('b11ac-c1', 'predict',
            q('Chấm đen ở cằm, chà xà bông mãi không trôi, vậy đâu phải đất cát. Màu đen ấy từ đâu ra?', 'A black dot on the chin will not wash off with soap, so it is not dirt. Where does the black come from?'),
            [
              [q('Mực viết dính tay rồi chùi lên mặt', 'Pen ink rubbed off a hand'), q('Mực chùi xà bông có phai không?', 'Does ink fade with soap?')],
              [q('Nhân hở miệng, melanin và dầu gặp không khí nên sẫm lại', 'The plug is open, so its melanin and oil darken in the air'), q('Cũng như lát táo cắt ra để lâu thì nâu.', 'A cut apple left out turns brown too.'), true],
              [q('Lông mọc ngược', 'A hair growing inwards'), q('Nhổ sợi lông cạnh đó thì chấm có mất không?', 'Does plucking a nearby hair remove the dot?')],
              [q('Do bụi than ngoài đường mỗi ngày bám thêm một lớp, tích lại nhiều năm mới thành chấm', 'Soot from the street, which adds a layer every day and takes many years to build up into one dot'), q('Người ở trong nhà cả ngày có bị đầu đen không?', 'Do people who stay indoors get blackheads?')]
            ],
            q('Vì vậy đầu đen không có nghĩa là ở dơ. Muốn hết thì dùng thuốc làm lỏng cái nút, không phải chà cho mạnh.', 'So a blackhead does not mean you are dirty. What helps is a medicine that loosens the plug, not harder scrubbing.'),
            { svg: figC1, alt: q('Chấm đen trên da.', 'A black dot on skin.') }) },
          { type: 'chain', title: q('Vì sao đỏ và sưng', 'Why it turns red and swells'), items: [
              { svg: figBugs, alt: q('Vi khuẩn trong lỗ bị bít.', 'Bacteria in a sealed pore.'), text: q('**Vi khuẩn** *C. acnes* có sẵn trên da **mọi người**. Chúng thích chỗ **bí hơi**, nhiều dầu.', '**Bacteria** called *C. acnes* live on **everyone’s** skin. They like places that are **airless** and oily.') },
              { svg: figInflame, alt: q('Bạch cầu kéo tới, da đỏ lên.', 'White blood cells arrive, skin reddens.'), text: q('Vi khuẩn đông lên thì **hệ miễn dịch** ra tay. Máu dồn tới, chỗ đó **đỏ, nóng, sưng, đau**: đó là **viêm**.', 'When bacteria multiply, the **immune system** acts. Blood rushes in and the spot turns **red, hot, swollen, sore**: **inflammation**.') },
              { svg: figScar, alt: q('Da lõm xuống.', 'A dent in the skin.'), text: q('Viêm **sâu** làm hỏng **collagen** đỡ da, để lại **sẹo lõm**. Sẹo khó mất hơn mụn nhiều.', '**Deep** inflammation damages the **collagen** that holds skin up and leaves a **dented scar**. Scars are far harder to remove.') }
          ] },
          { type: 'check', question: mc('b11ac-c2', 'explain',
            q('Tối qua bạn con bóp một hột mụn đỏ. Sáng nay chỗ đó sưng to gấp đôi. Vì sao?', 'Last night your friend squeezed a red spot. This morning it is twice the size. Why?'),
            [
              [q('Da đang mọc dày thêm để che đi cho đẹp', 'The skin is growing thicker to hide it nicely'), q('Da mới có mọc xong trong một đêm không?', 'Does new skin grow in a single night?')],
              [q('Vì nước rửa mặt chui vào', 'Face wash got in'), q('Ai rửa mặt cũng bị sưng vậy sao?', 'Does everyone who washes swell up?')],
              [q('Sức ép làm vỡ thành lỗ, thứ bên trong tràn sang chung quanh', 'The pressure burst the wall of the pore and its contents spilled around it'), q('Bạch cầu phải kéo tới đông hơn để dọn.', 'More white blood cells must come to clear up.'), true],
              [q('Vì ngón tay truyền sang một hột mụn khác, và hai hột ấy nhập lại với nhau thành ra một hột lớn', 'Because the finger passed on another spot, and the two of them then joined up into a single larger one'), q('Bắt tay người có mụn thì có lây mụn không?', 'Can you catch spots by shaking hands?')]
            ],
            q('Mụn không lây từ người này sang người khác. Hột đỏ cứ để yên, chườm mát cho đỡ đau, vài ngày sẽ xẹp.', 'Acne does not pass from person to person. Leave a red spot alone, cool it if it hurts, and it settles in days.'),
            { svg: figC2, alt: q('Hai ngón tay bóp một hột đỏ.', 'Two fingers squeezing a red spot.') }) },
          { type: 'chain', title: q('Chăm cho đúng', 'Looking after it'), items: [
              { svg: figCare, alt: q('Tuýp thuốc bôi.', 'A tube of cream.'), text: q('**Adapalene** làm **lỏng cái nút**. **Benzoyl peroxide** giảm **vi khuẩn**. Cả hai dễ làm khô da, nên hỏi **bác sĩ hoặc dược sĩ**.', '**Adapalene** **loosens the plug**. **Benzoyl peroxide** cuts **bacteria**. Both can dry the skin, so ask a **doctor or pharmacist**.') },
              { svg: figTime, alt: q('Tờ lịch.', 'A calendar.'), text: q('Thuốc cần **6 tới 8 tuần** mới thấy đỡ. Mụn **đau sâu, để sẹo**, hay làm mình **buồn** thì nên đi khám sớm.', 'Treatment takes **6 to 8 weeks** to show. If spots are **deep, scarring** or make you **sad**, see a doctor early.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể theo thứ tự nghẽn rồi mới viêm. Thật ra viêm nhẹ có thể có từ rất sớm, trước khi thấy nhân.', 'We tell it as block first, then inflame. In fact slight inflammation may begin very early, before any plug shows.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: việc này làm lỗ thông ra, hay làm da bị kích ứng thêm?', 'Ask: does this open the pore, or irritate the skin more?') },
        keyPoints: [
          { svg: figPlug, alt: q('Lỗ bị bít.', 'A sealed pore.'), text: q('Dầu dính với da chết thành nhân mụn.', 'Oil and dead skin stick into a plug.') },
          { svg: figInflame, alt: q('Chỗ viêm.', 'An inflamed spot.'), text: q('Đỏ và sưng là do hệ miễn dịch kéo tới.', 'Red and swollen means the immune system came.') },
          { svg: figTime, alt: q('Tờ lịch.', 'A calendar.'), text: q('Đừng nặn. Bôi thuốc đều và chờ vài tuần.', 'Do not squeeze. Treat regularly and wait weeks.') }
        ],
        links: [
          { lesson: 'b11-animal-growth', note: q('Con đã biết hormone điều khiển cơ thể lớn lên ở tuổi dậy thì. Mụn là một việc phụ của chính hormone ấy.', 'You know hormones steer growth at puberty. Acne is a side job of those same hormones.') },
          { lesson: 'b11-immunity', note: q('Con đã biết bạch cầu kéo tới chỗ có vi khuẩn. Hột mụn đỏ là một trận nhỏ như vậy.', 'You know white blood cells rush to bacteria. A red spot is a small battle of that kind.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ac-p1', 'find-error',
            q('Bạn nói: “Mặt nổi mụn là do ở dơ. Rửa sáu lần một ngày là hết.” Nhầm ở đâu?', 'A friend says, “Spots come from being dirty. Wash six times a day and they go.” Where is the slip?'),
            [
              [q('Phải rửa cho đủ mười hai lần, mỗi lần đổi một loại xà bông khác nhau thì mới sạch hết', 'It has to be twelve times, with a different soap each time, before the face is truly clean'), q('Rửa hoài thì da mềm hơn hay rát hơn?', 'Does endless washing make skin softer or sorer?')],
              [q('Không nhầm', 'There is no slip'), q('Người rất sạch có bị mụn không?', 'Do very clean people get spots?')],
              [q('Phải rửa nước đá', 'It must be ice water'), q('Nước lạnh có làm tan được dầu không?', 'Does cold water dissolve oil?')],
              [q('Chỗ nghẽn nằm sâu trong lỗ, rửa nhiều chỉ làm da rát', 'The blockage is deep in the pore, and extra washing just makes skin sore'), q('Nước và xà bông không xuống tới đó.', 'Soap and water do not reach down there.'), true]
            ],
            q('Sáng, tối, và sau khi đổ mồ hôi là đủ. Da rát có khi còn nổi mụn thêm.', 'Morning, evening and after sweating is enough. Sore skin may even get more spots.'),
            { svg: figP1, alt: q('Chậu nước và vòi.', 'A basin and a tap.') }),
          mc('b11ac-p2', 'what-if',
            q('Nam đội nón bảo hiểm chật nhiều giờ mỗi ngày, quai ướt mồ hôi. Chỗ nào trên mặt dễ nổi mụn thêm?', 'Nam wears a tight helmet for hours each day, with a sweaty strap. Where are extra spots likely?'),
            [
              [q('Chỉ trên chóp mũi, vì mũi nhô ra xa nhất nên hứng hết gió bụi của cả con đường', 'Just on the tip of the nose, since it sticks out furthest and catches the wind and dust of the whole road'), q('Nón và quai có chạm tới mũi không?', 'Do the helmet and strap touch the nose?')],
              [q('Không chỗ nào', 'Nowhere at all'), q('Da bị cọ cả ngày thì có đỏ không?', 'Does skin rubbed all day turn red?')],
              [q('Trán và dọc theo quai, nơi da bị cọ và bí', 'The forehead and along the strap, where skin is rubbed and sealed in'), q('Cọ xát và bí hơi làm lỗ dễ nghẽn hơn.', 'Rubbing and sealing make pores block more easily.'), true],
              [q('Sau gáy', 'The back of the neck'), q('Quai nón vòng qua chỗ nào?', 'Where does the strap go round?')]
            ],
            q('Nón thì vẫn phải đội. Lau khô lót nón, giặt quai, tới nơi rửa mặt nhẹ là đỡ nhiều.', 'You must still wear it. Dry the lining, wash the strap, and rinse your face when you arrive.'),
            { svg: figP2, alt: q('Nón bảo hiểm có quai.', 'A helmet with its strap.') }),
          mc('b11ac-p3', 'explain',
            q('Nam và Lan cùng 14 tuổi, ăn giống nhau, rửa mặt giống nhau. Nam đầy mụn, Lan chỉ vài hột. Vì sao?', 'Nam and Lan are both 14, eat alike and wash alike. Nam has lots of spots, Lan just a few. Why?'),
            [
              [q('Vì Nam lười hơn', 'Because Nam is lazier'), q('Đề nói hai bạn rửa mặt thế nào?', 'What does the question say about washing?')],
              [q('Tuyến dầu mỗi người phản ứng với hormone mạnh yếu khác nhau, phần lớn do di truyền', 'Oil glands react to hormones more in some people than in others, largely through genes'), q('Ba mẹ từng nhiều mụn thì con cũng dễ bị.', 'If parents had many spots, their children often do.'), true],
              [q('Lan còn nhỏ quá', 'Lan is far too young'), q('Hai bạn mấy tuổi?', 'How old are they both?')],
              [q('Vì da của Lan không có lỗ chân lông nào hết, nên dầu với vi khuẩn không có chỗ để ở', 'Because Lan’s skin has no pores at all, so there is nowhere for oil or bacteria to stay'), q('Trên tay Lan có lông tơ không? Lông mọc từ đâu?', 'Does Lan have fine arm hairs? Where do they grow from?')]
            ],
            q('Vì vậy đừng trách ai “không biết giữ da”. Căng thẳng, vài loại thuốc và mĩ phẩm nhiều dầu cũng làm mụn nặng thêm.', 'So never blame someone for “not looking after their skin”. Stress, some medicines and oily cosmetics can also make it worse.'),
            { svg: figP3, alt: q('Hai bạn cùng tuổi.', 'Two friends of the same age.') }),
          {
            id: 'b11ac-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tuýp thuốc bôi có 42 g. Mỗi tối bôi hết 0,5 g. Tuýp ấy dùng được mấy tuần?', 'A tube of cream holds 42 g. Each evening uses 0.5 g. How many weeks does it last?'),
            figure: { svg: figP4, alt: q('Tuýp thuốc bôi.', 'A tube of cream.') },
            answer: 12, tolerance: 0, unit: q('tuần', 'weeks'),
            commonErrors: [
              { value: 84, feedback: q('Đó là số ngày.', 'That is the number of days.') },
              { value: 21, feedback: q('Con nhân với 0,5. Phải chia.', 'You multiplied by 0.5. Divide instead.') }
            ],
            wrongFeedback: q('Tuýp ấy dùng được mấy ngày?', 'How many days does it last?'),
            hint: q('42 : 0,5, rồi chia cho 7.', '42 ÷ 0.5, then divide by 7.'),
            explain: q('Bôi một lớp mỏng khắp vùng hay nổi mụn. Bôi dày không nhanh hơn, chỉ rát và tốn thuốc.', 'Spread a thin layer over the whole area that breaks out. A thick one is no faster, just sore and wasteful.')
          },
          {
            id: 'b11ac-p5', type: 'order', kind: 'predict',
            prompt: q('Một hột mụn đỏ hình thành ra sao? Xếp thứ tự.', 'How does a red spot form? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tuyến bã tiết nhiều dầu', 'The gland makes a lot of oil') },
              { text: q('Dầu trộn với da chết, bít miệng lỗ', 'Oil mixes with dead skin and seals the pore') },
              { text: q('Vi khuẩn đông lên phía sau chỗ bít', 'Bacteria multiply behind the seal') },
              { text: q('Bạch cầu kéo tới, da đỏ và sưng', 'White blood cells arrive; skin turns red and swells') }
            ],
            wrongFeedback: q('Phải bít lại rồi vi khuẩn mới đông lên.', 'Bacteria multiply after the pore is sealed.'),
            hint: q('Dầu, bít, vi khuẩn, viêm.', 'Oil, seal, bacteria, inflammation.'),
            explain: q('Mỗi loại thuốc chặn một khâu: loại làm lỏng cái nút, loại giảm vi khuẩn. Vì vậy bác sĩ hay cho dùng hai loại cùng lúc.', 'Each medicine blocks one step: some loosen the plug, some cut down bacteria. That is why doctors often give two together.')
          },
          mc('b11ac-p6', 'compute',
            q('Giả sử một vết thâm cứ mỗi tháng bớt đi một nửa. Lúc đầu độ sẫm là 80 điểm. Sau 4 tháng còn mấy điểm?', 'Suppose a dark mark fades by half every month. It starts at 80 points of darkness. How many points are left after 4 months?'),
            [
              [q('5 điểm', '5 points'), q('80, 40, 20, 10, rồi 5.', '80, 40, 20, 10, then 5.'), true],
              [q('20 điểm', '20 points'), q('Con chia 80 cho 4. Mỗi tháng chia cho mấy?', 'You divided 80 by 4. What do you divide by each month?')],
              [q('40 điểm', '40 points'), q('Đó mới là một tháng.', 'That is just one month.')],
              [q('76 điểm', '76 points'), q('Con lấy 80 trừ 4. Mỗi tháng bớt một nửa kia mà.', 'You did 80 minus 4. It fades by half each month.')]
            ],
            q('Ngoài đời mỗi người mờ nhanh chậm khác nhau. Che nắng thì vết thâm mau nhạt hơn. Vết thâm không phải sẹo.', 'In real life the speed varies. Keeping the sun off helps a mark fade sooner. A dark mark is not a scar.'),
            { svg: figP6, alt: q('Vết thâm nhạt dần.', 'A mark fading.') })
        ]
      },
      apply: {
        intro: q('Hũ kem trên mạng, ống nước nghẹt, và một người bạn đội nón.', 'A jar sold online, a blocked drain, and a friend in a cap.'),
        questions: [
          mc('b11ac-a1', 'real-world',
            q('Trên mạng bán “kem gia truyền”, hết mụn sau ba ngày, hũ trơn không ghi thành phần. Bạn rủ con mua chung. Con quyết định sao?', 'Online, a “family recipe cream” clears spots in three days. The jar lists no ingredients. A friend asks you to go halves. What do you decide?'),
            [
              [q('Không mua, vì kem đỡ thần tốc hay lén trộn corticoid', 'Do not buy: creams that work like magic often hide a steroid'), q('Bôi thì đẹp nhanh, ngưng thì mụn bùng lên, da mỏng đi.', 'Skin looks great fast, then flares when you stop, and thins.'), true],
              [q('Mua, vì đã là đồ gia truyền thì ông bà dùng bao nhiêu đời nay rồi, làm sao mà hại da được', 'Buy it, since a family recipe has been used by grandparents for generations and so cannot harm skin'), q('Hũ không ghi gì thì sao biết trong đó có gì?', 'With nothing on the jar, how do you know what is in it?')],
              [q('Mua hũ nhỏ nhất', 'Buy the smallest jar'), q('Hũ nhỏ có ghi thành phần không?', 'Does the small jar list ingredients?')],
              [q('Để bạn bôi trước xem sao', 'Let your friend try it first'), q('Con có muốn da bạn mỏng đi thay mình không?', 'Would you want your friend’s skin harmed instead?')]
            ],
            q('Lỡ dùng loại đó lâu rồi thì đừng tự ngưng đột ngột mà đi khám da liễu, mang theo cả hũ kem.', 'If you have used one for long, do not just stop on your own. See a skin doctor and bring the jar.'),
            { svg: figA1, alt: q('Hũ kem không nhãn.', 'A jar with no label.') }),
          mc('b11ac-a2', 'connect',
            q('Ống thoát bồn rửa chén: mỡ nguội quyện với vụn cơm đóng cứng, nước ứ lại, vài hôm sau bốc mùi. Giống điều gì trong bài?', 'A kitchen drain: cold grease and rice crumbs set hard, water backs up, and days later it smells. What in the lesson is this like?'),
            [
              [q('Vết thâm nhạt dần', 'A dark mark fading'), q('Ở đây có thứ gì đang nhạt đi không?', 'Is anything fading here?')],
              [q('Sẹo lõm trên má', 'A dent-like scar on the cheek'), q('Ống này đã hỏng thành ống, hay chỉ bị bít?', 'Is the pipe wall broken, or just blocked?')],
              [q('Hormone tăng lúc dậy thì', 'Hormones rising at puberty'), q('Hormone giống người đổ thêm mỡ, hay giống cục nghẽn?', 'Are hormones like the person pouring grease, or the clog?')],
              [q('Dầu nhờn bện với tế bào rụng thành cái nút, phía sau vi khuẩn sinh sôi', 'Oil and shed cells knit into a stopper, and bacteria thrive behind it'), q('Dầu là mỡ, tế bào rụng là vụn cơm.', 'The oil is the grease, the shed cells are the crumbs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ống nước không sưng đỏ. Da có hệ miễn dịch nên mới viêm.', 'The picture breaks at one point: pipes do not swell and redden. Skin has an immune system, so it inflames.'),
            { svg: figA2, alt: q('Ống thoát nước cong.', 'A bent drain pipe.') }),
          {
            id: 'b11ac-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân con nổi nhiều mụn, bị gọi là “mặt cháo lòng”. Bạn đội nón cả ngày, không chịu chụp hình lớp. Con nói gì với bạn?', 'Your best friend has a lot of acne and gets called “porridge face”. They keep a cap on all day and refuse the class photo. What do you say?'),
            figure: { svg: figA3, alt: q('Bạn đội nón, mặt buồn.', 'A sad friend in a cap.') },
            points: [
              q('Nói rõ: mụn không phải lỗi của bạn, không phải do ở dơ.', 'Be clear: acne is not their fault and not from being dirty.'),
              q('Đứng về phía bạn: con sẽ nhắc mấy đứa kia thôi gọi tên đó.', 'Take their side: you will tell the others to stop that name.'),
              q('Rủ bạn kể ba mẹ để đi khám da liễu, vì có thuốc giúp được.', 'Suggest telling their parents and seeing a skin doctor, as treatment helps.')
            ],
            model: q('Mụn là do dầu với hormone, đâu phải lỗi của bạn, cũng không phải ở dơ. Mai mình nói tụi nó thôi gọi vậy. Bạn kể ba mẹ đưa đi bác sĩ da liễu nha, có thuốc, vài tháng là đỡ nhiều. Còn hình lớp thì mình đứng cạnh bạn.', 'Acne comes from oil and hormones. It is not your fault and it is not dirt. Tomorrow I will tell them to stop that name. Ask your parents to take you to a skin doctor; there is treatment, and a few months help a lot. And in the photo I will stand next to you.'),
            explain: q('Nếu bạn buồn hoài, bỏ ăn, không muốn đi học, con kể ngay cho người lớn mà con tin. Tổng đài trẻ em 111 cũng nghe con nói.', 'If your friend stays sad, stops eating or will not go to school, tell an adult you trust right away. The child helpline 111 listens too.')
          }
        ],
        mission: q('Nhỏ một giọt dầu ăn lên gương, rửa bằng nước không. Nhỏ giọt khác, rửa với chút sữa rửa mặt, xoa nhẹ. Rồi thử chà mạnh bằng nước không. Cách nào sạch? Con rút ra gì cho da mặt mình?', 'Put a drop of cooking oil on a mirror and rinse with plain water. Do another with a little face wash, rubbing gently. Then try plain water with hard rubbing. Which cleans? What does that tell you about your face?')
      },
      review: {
        cards: [
          { id: 'b11ac-r1', front: q('Nhân mụn làm từ gì?', 'What is a plug made of?'), back: q('Dầu dính với da chết.', 'Oil stuck to dead skin.') },
          { id: 'b11ac-r2', front: q('Hormone nào làm tuyến bã tiết nhiều dầu?', 'Which hormones make oil glands busier?'), back: q('Androgen, có ở cả nam và nữ.', 'Androgens, in boys and girls alike.') },
          { id: 'b11ac-r3', front: q('Vì sao đầu đen có màu đen?', 'Why is a blackhead black?'), back: q('Melanin và dầu gặp không khí nên sẫm lại.', 'Melanin and oil darken in the air.') },
          { id: 'b11ac-r4', front: q('Vì sao đừng bóp mụn đỏ?', 'Why not squeeze a red spot?'), back: q('Thành lỗ vỡ, viêm lan ra, dễ thành sẹo.', 'The pore bursts, inflammation spreads, scars follow.') },
          { id: 'b11ac-r5', front: q('Thuốc trị mụn bao lâu mới thấy đỡ?', 'How long before treatment shows?'), back: q('Khoảng 6 tới 8 tuần.', 'About 6 to 8 weeks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
