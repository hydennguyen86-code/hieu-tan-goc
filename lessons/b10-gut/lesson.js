/* Lesson: b10-gut — Vi khuẩn đường ruột (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-gut/town-lab'].model, D = M.draw;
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
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function bug(x, y, c) { return rect(x - 11, y - 6, 22, 12, c, 6); }
  function yam(x, y) { return '<path d="M' + (x - 34) + ',' + (y + 8) + ' Q' + (x - 18) + ',' + (y - 24) + ' ' + (x + 12) + ',' + (y - 16) + ' Q' + (x + 30) + ',' + (y - 12) + ' ' + (x + 36) + ',' + (y - 2) + ' Q' + (x + 18) + ',' + (y + 22) + ' ' + (x - 10) + ',' + (y + 20) + ' Q' + (x - 26) + ',' + (y + 18) + ' ' + (x - 34) + ',' + (y + 8) + ' Z" fill="#c2410c" stroke="' + INK + '" stroke-width="4"/>'; }
  function gut(x) { return path('M' + (x - 30) + ',96 V42 Q' + (x - 30) + ',32 ' + (x - 20) + ',32 H' + (x + 20) + ' Q' + (x + 30) + ',32 ' + (x + 30) + ',42 V84 Q' + (x + 30) + ',94 ' + (x + 18) + ',94 H' + (x + 4) + ' V102', '#fb7185', 13); }
  function pill(x, y) { return rect(x - 20, y - 9, 40, 18, '#fff', 9) + path('M' + x + ',' + (y - 8) + ' V' + (y + 8), INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(yam(90, 64) + sep(146) + ball(178, 78, 8, '#e2e8f0') + ball(202, 56, 11, '#e2e8f0') + ball(182, 38, 6, '#e2e8f0') + sep(234) + big(312, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPlace = centred(gut(92) + sep(144) + rect(160, 38, 80, 52, '#fde68a', 12) + bug(180, 54, '#4ade80') + bug(218, 58, '#60a5fa') + bug(186, 76, '#c084fc'), 52);
  var figFerment = centred(path('M52,48 Q64,38 76,48 Q88,58 100,48 M52,76 Q64,66 76,76 Q88,86 100,76', GN, 5) + sep(118) + bug(150, 64, '#4ade80') + arr(172, 198, 64, GN) + ball(220, 44, 8, '#fff') + ball(238, 58, 7, '#fff') + rect(212, 78, 12, 12, '#fb923c', 2) + rect(232, 82, 12, 12, '#fb923c', 2), 52);
  var figFeed = centred(rect(54, 52, 12, 12, '#fb923c', 2) + rect(54, 76, 12, 12, '#fb923c', 2) + arr(76, 100, 70, OR) + sep(116) + rect(134, 40, 30, 50, '#fecdd3', 6) + rect(164, 40, 30, 50, '#fecdd3', 6) + rect(194, 40, 30, 50, '#fecdd3', 6), 61);

  /* learning part 2 */
  var figSeats = centred(bug(66, 46, '#4ade80') + bug(96, 46, '#60a5fa') + bug(66, 76, '#facc15') + bug(96, 76, '#c084fc') + sep(126) + bug(160, 62, RD) + path('M146,90 L174,34', INK, 5), 85);
  var figSweep = centred(pill(78, 64) + sep(116) + bug(148, 50, '#e2e8f0') + bug(148, 78, '#e2e8f0') + bug(184, 50, '#e2e8f0') + bug(184, 78, RD) + sep(212) + bug(240, 44, RD) + bug(270, 60, RD) + bug(240, 78, RD) + bug(272, 90, RD), 30);
  var figTeam = centred(bug(66, 64, '#4ade80') + arr(84, 104, 64, GN) + rect(112, 58, 12, 12, '#fb923c', 2) + sep(138) + bug(162, 64, '#60a5fa') + arr(180, 200, 64, GN) + ball(214, 64, 7, '#facc15'), 62);

  /* learning part 3 */
  var figPlate = centred(ball(94, 64, 38, '#fff') + ball(80, 50, 8, '#4ade80') + ball(104, 46, 8, '#f97316') + ball(110, 70, 8, '#a16207') + ball(84, 78, 8, '#c084fc') + sep(150) + bug(180, 48, '#4ade80') + bug(212, 48, '#fb923c') + bug(180, 78, '#a16207') + bug(212, 78, '#c084fc'), 61);
  var figBaby = centred(ball(86, 50, 22, '#fed7aa') + path('M78,48 V50 M94,48 V50 M80,60 Q86,64 92,60', INK, 3) + rect(68, 76, 36, 24, '#bfdbfe', 10) + sep(130) + rect(152, 50, 28, 46, '#fff', 6) + rect(156, 34, 20, 13, '#fbbf24', 4) + sep(200) + bug(226, 50, '#4ade80') + bug(226, 78, '#60a5fa'), 50);

  /* questions */
  var figC1 = card(ball(82, 64, 26, '#fecdd3') + ball(82, 64, 8, '#be123c') + sep(130) + bug(162, 64, '#4ade80') + sep(194) + big(294, 84, '?', RED, 54), 126);
  var figC2 = card(gut(92) + sep(146) + ball(190, 60, 24, '#fef9c3') + path('M190,87 V102', INK, 5) + sep(232) + big(310, 84, '?', RED, 54), 126);
  var figP1 = card(bug(66, 46, '#4ade80') + bug(100, 60, '#60a5fa') + bug(70, 82, '#c084fc') + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 40, 66, 50, '#fde68a', 12) + bug(76, 58, '#4ade80') + bug(102, 74, '#60a5fa') + sep(142) + arr(156, 184, 64, INK) + sep(200) + big(296, 84, '?', RED, 54), 126);
  var figP3 = card(rect(64, 36, 38, 60, '#fff', 4) + rect(67, 56, 32, 37, '#f8fafc', 2, '#cbd5e1') + sep(124) + ball(168, 64, 26, '#fff') + path('M168,48 V64 L180,72', INK, 4) + sep(212) + big(302, 84, '?', RED, 54), 126);
  var figP4 = card(ball(76, 54, 12, '#4ade80') + ball(100, 54, 12, '#a16207') + ball(88, 76, 12, '#f97316') + sep(134) + rect(156, 38, 48, 52, '#fff', 5) + path('M157,54 H203', RD, 5) + sep(226) + big(308, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pill(82, 64) + sep(124) + bug(154, 50, '#4ade80') + bug(154, 78, '#60a5fa') + sep(186) + big(292, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 44, 46, 52, '#dcfce7', 6) + rect(68, 28, 34, 13, GN, 4) + bug(85, 70, '#4ade80') + sep(132) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(path('M52,94 H132', '#a16207', 6) + path('M64,86 V60 M78,86 V48 M92,86 V56 M106,86 V46 M120,86 V60', GN, 5) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA3 = card(ball(66, 78, 8, '#e2e8f0') + ball(92, 58, 12, '#e2e8f0') + ball(66, 42, 6, '#e2e8f0') + sep(122) + pill(156, 64) + sep(190) + big(290, 84, '?', RED, 54), 126);
  var figSummary = centred(bug(74, 64, '#4ade80') + bug(104, 50, '#60a5fa') + bug(104, 80, '#c084fc') + sep(134) + path('M160,64 L170,76 L190,50', GN, 7) + sep(212) + rect(234, 40, 30, 50, '#fecdd3', 6) + rect(264, 40, 30, 50, '#fecdd3', 6), 22);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-gut',
    version: 1,
    minutes: 45,
    summary: q('Vi khuẩn trong ruột già lên men chất xơ, nuôi thành ruột và giữ chỗ không cho loài gây bệnh chen vào.', 'Bacteria in the colon ferment fibre, feed the gut wall, and hold the space so that harmful kinds cannot squeeze in.'),
    terms: [q('hệ vi sinh vật đường ruột', 'gut microbiota'), q('ruột già', 'colon'), q('chất xơ', 'dietary fibre'), q('lên men', 'fermentation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC16', verified: '2026-12-27', title: q('Lưu ý khi bổ sung lợi khuẩn cho đường ruột', 'What to note when taking good gut bacteria (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fvqumGVrleg' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Món con ăn tác động tới ruột thế nào (tiếng Anh)', 'How the food you eat affects your gut'), url: 'https://www.youtube.com/watch?v=1sISguPDlhY' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa ăn một bụng khoai lang. Chiều ngồi học, bụng kêu ọc ọc, rồi bủm một cái. Củ khoai lúc ăn đặc ruột, đâu có hơi.', 'A belly full of sweet potato at noon. In the afternoon class it gurgles, and then: toot. The potato was solid when you ate it, with no gas at all.'),
        prompt: q('Phần lớn hơi ấy từ đâu ra?', 'Where does most of that gas come from?'),
        figure: { svg: figHook, alt: q('Củ khoai lang và mấy bóng hơi.', 'A sweet potato and some gas bubbles.') },
        options: [
          { text: q('Con nuốt không khí lúc nhai', 'Air swallowed while chewing') },
          { text: q('Khoai nở phồng ra trong dạ dày', 'The potato puffing up in the stomach') },
          { text: q('Có ai đó trong bụng ăn khoai rồi nhả ra', 'Someone in the belly eats it and lets it out') }
        ],
        answer: 2,
        reveal: q('Khoai có những chất xơ mà enzyme của con không cắt được. Chúng trôi xuống ruột già, nơi có hàng nghìn tỉ vi khuẩn đang đợi. Vi khuẩn lên men, tự nuôi mình, và nhả ra khí. Con nuốt vào ít không khí thật, nhưng phần ấy đa số ợ ra đằng miệng.', 'Sweet potato holds fibres your enzymes cannot cut. They drift down to the colon, where trillions of bacteria are waiting. The bacteria ferment them, feed themselves, and give off gas. You do swallow a little air, but most of that comes back up as burps.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-gut/town-lab',
        tasks: [
          { id: 'b10gm-t1', auto: true, text: q('Mở Ai xử lí món này. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who handles this food. Get 4 cases right on the first guess.') },
          { id: 'b10gm-t2', auto: true, text: q('Mở Khu phố trong ruột. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The town in the gut. Get 4 cases right on the first guess.') },
          { id: 'b10gm-t3', auto: false, text: q('Kể ba món hôm qua con ăn mà đến từ rau, đậu, củ hay hạt. Kể xong thì đánh dấu.', 'Name three things you ate yesterday that came from vegetables, beans, roots or seeds. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khu phố ở cuối đường', 'The town at the end of the road'), items: [
              { svg: figPlace, alt: q('Ruột già và những vi khuẩn khác màu bên trong.', 'The colon and the coloured bacteria inside.'), text: q('Dạ dày quá chua, ruột non chảy quá nhanh. **Ruột già** ấm, chậm, gần như **không có oxygen**: chúng ở đông nhất tại đây.', 'The stomach is too sour and the small intestine too fast. The **colon** is warm, slow and has almost **no oxygen**: most live here.') },
              { svg: figFerment, alt: q('Sợi chất xơ qua vi khuẩn thành khí và acid.', 'Fibre strands pass a bacterium and become gas and acids.'), text: q('Ta thiếu enzyme cắt **chất xơ**. Vi khuẩn thì có: chúng **lên men** nó thành **acid béo ngắn** và khí.', 'We lack enzymes to cut **fibre**. Bacteria have them: they **ferment** it into **short fatty acids** and gas.') },
              { svg: figFeed, alt: q('Acid béo ngắn đi vào lớp tế bào thành ruột.', 'Short fatty acids go into the cells of the gut wall.'), text: q('Tế bào **thành ruột già** ăn chính những acid ấy. Một số loài còn làm thêm **vitamin K**.', 'Cells of the **colon wall** eat those very acids. Some kinds also make **vitamin K**.') }
          ] },
          { type: 'check', question: mc('b10gm-c1', 'predict',
            q('Đếm hết tế bào của một người lớn, rồi đếm hết vi khuẩn sống trên người ấy. Bên nào đông hơn?', 'Count all the cells of an adult, then all the bacteria living on that person. Which side is larger?'),
            [
              [q('Vi khuẩn chỉ bằng một phần triệu', 'Bacteria are just a millionth as many'), q('Một gam phân đã có cả trăm tỉ con. Con đoán lại xem?', 'One gram of stool holds a hundred billion. Guess again?')],
              [q('Hai bên đông xấp xỉ nhau', 'The two sides are about equal'), q('Chừng 38 nghìn tỉ vi khuẩn và 30 nghìn tỉ tế bào.', 'Some 38 trillion bacteria and 30 trillion cells.'), true],
              [q('Vi khuẩn đông gấp một nghìn lần', 'Bacteria win by a thousand times'), q('Đông tới mức ấy thì chúng phải nặng cỡ nào?', 'With that many, how much would they weigh?')],
              [q('Người khoẻ thì không có con nào', 'A healthy person has none at all'), q('Có ai sống mà không ăn uống, không chạm vào gì không?', 'Does anyone live without eating or touching things?')]
            ],
            q('Vi khuẩn bé hơn tế bào mình rất nhiều, nên gộp cả đám lại chỉ nặng khoảng 0,2 kg. Sách cũ hay ghi “gấp mười lần”, nay đã được đếm lại.', 'Bacteria are far smaller than our cells, so all of them together weigh about 0.2 kg. Older books say “ten times more”; that has since been recounted.'),
            { svg: figC1, alt: q('Một tế bào người và một vi khuẩn.', 'A human cell and a bacterium.') }) },
          { type: 'chain', title: q('Hàng xóm giữ chỗ', 'Neighbours holding the seats'), items: [
              { svg: figSeats, alt: q('Bốn vi khuẩn ngồi kín chỗ; con màu đỏ bị chặn.', 'Four bacteria fill the seats; a red one is barred.'), text: q('Chỗ ở và đồ ăn đã có chủ, nên loài **gây bệnh** khó chen vào. Đó là một **hàng rào sống**.', 'The seats and the food are taken, so **harmful** kinds can hardly squeeze in. It is a **living fence**.') },
              { svg: figSweep, alt: q('Thuốc làm nhiều con biến mất, con đỏ đông lên.', 'A pill clears many away and the red ones multiply.'), text: q('**Kháng sinh** quét cả loài hiền. Chỗ trống có thể bị loài xấu chiếm, sinh **tiêu chảy**.', '**Antibiotics** sweep away gentle kinds too. Bad kinds may seize the space and cause **diarrhoea**.') },
              { svg: figTeam, alt: q('Hai vi khuẩn làm ra hai chất khác nhau.', 'Two bacteria making two different things.'), text: q('Mỗi loài làm một việc. Càng **nhiều loài** thì khu phố càng vững, mất vài loài vẫn có loài khác thay.', 'Each kind has its own job. The **more kinds**, the steadier the town: if a few go, others step in.') }
          ] },
          { type: 'check', question: mc('b10gm-c2', 'explain',
            q('Vi khuẩn E. coli ở trong ruột thì đa số hiền. Lọt sang bàng quang thì nó làm đau buốt. Vì sao?', 'Most E. coli are gentle in the gut. In the bladder they cause burning pain. Why?'),
            [
              [q('Vì trong ruột nó luôn ngủ say', 'Because it is always asleep in the gut'), q('Ngủ thì có lên men, có chia đôi được không?', 'Could a sleeper ferment food or divide?')],
              [q('Vì nó hoá thành loài khác khi đổi chỗ', 'Because it becomes another species there'), q('Con dọn nhà thì con có thành người khác không?', 'If you move house, do you become someone else?')],
              [q('Vì bàng quang không quen chứa vi khuẩn', 'Because the bladder is not used to housing it'), q('Ruột có lớp nhầy dày ngăn chúng với tế bào.', 'The gut has thick mucus between them and the cells.'), true],
              [q('Vì bàng quang ấm hơn ruột nhiều', 'Because the bladder is much warmer'), q('Trong bụng có chỗ nào nóng hơn hẳn chỗ khác không?', 'Is any place in the belly much hotter than the rest?')]
            ],
            q('Uống đủ nước, đừng nhịn tiểu, lau từ trước ra sau thì chúng khó đi lạc. Đi tiểu buốt thì nói với bố mẹ để đi khám.', 'Drink enough, do not hold it in, and wipe front to back, so they rarely stray. If it burns, tell your parents and see a doctor.'),
            { svg: figC2, alt: q('Ruột già và bàng quang.', 'The colon and the bladder.') }) },
          { type: 'chain', title: q('Khu phố lớn lên ra sao', 'How the town grows'), items: [
              { svg: figPlate, alt: q('Đĩa có bốn món khác màu; bốn loài cùng màu.', 'A plate of four colours and four matching kinds.'), text: q('Mỗi loài thích một thứ. **Ăn nhiều loại** rau, đậu, củ, hạt là nuôi được nhiều loài.', 'Each kind has its favourite. **Eating many sorts** of vegetables, beans, roots and seeds feeds many kinds.') },
              { svg: figBaby, alt: q('Em bé, bình sữa và vài vi khuẩn.', 'A baby, a milk bottle and a few bacteria.'), text: q('Lúc mới sinh gần như chưa có. Bé nhận từ **mẹ**, từ sữa, từ đồ vật; tới chừng **ba tuổi** thì giống người lớn.', 'A newborn has almost none. They come from **Mum**, milk and objects; by about age **three** it looks like an adult’s.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ chia loài tốt, loài xấu cho dễ nhìn. Thật ra nhiều loài đổi vai tuỳ chỗ ở và sức khoẻ của con.', 'The drawings split them into good and bad for clarity. In truth many change roles with the place and with your health.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: món này ai cắt được, enzyme của mình hay khách trọ trong ruột?', 'Ask: who can cut this food, our enzymes or the lodgers in the gut?') },
        keyPoints: [
          { svg: figFerment, alt: q('Chất xơ thành khí và acid.', 'Fibre becomes gas and acids.'), text: q('Enzyme của ta không cắt được nó.', 'Our own enzymes cannot cut it.') },
          { svg: figFeed, alt: q('Acid béo ngắn nuôi thành ruột.', 'Short fatty acids feed the gut wall.'), text: q('Ta nuôi chúng, chúng nuôi lại ta.', 'We feed them and they feed us back.') },
          { svg: figSeats, alt: q('Hàng xóm giữ chỗ.', 'Neighbours hold the seats.'), text: q('Loài xấu khó chen vào.', 'Bad kinds can hardly squeeze in.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Con đã biết vi khuẩn tăng nhanh cỡ nào và cần gì để sống. Ruột già có đủ những thứ ấy, trừ oxygen.', 'You know how fast bacteria grow and what they need. The colon has it all, except oxygen.') },
          { lesson: 'b10-ferment', note: q('Làm sữa chua là lên men trong hũ. Ở đây cùng việc ấy diễn ra ngay trong người, suốt ngày đêm.', 'Yoghurt is fermentation in a jar. Here the same thing goes on inside you, day and night.') }
        ]
      },
      practice: {
        questions: [
          mc('b10gm-p1', 'find-error',
            q('Một bạn viết: “Vi khuẩn là mầm bệnh, nên bụng càng ít vi khuẩn thì càng khoẻ.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Bacteria are germs, so the fewer in your belly, the healthier.” Where is the slip?'),
            [
              [q('Bụng người vốn không có con nào cả', 'The human belly has none to begin with'), q('Vậy hơi sau bữa khoai do ai làm ra?', 'Then who makes the gas after sweet potato?')],
              [q('Vi khuẩn chỉ sống được ở ngoài đất', 'Bacteria can live just in soil'), q('Có loài nào thích chỗ ấm và tối không?', 'Do some like warm, dark places?')],
              [q('Mầm bệnh chỉ có thể là virus', 'Germs can just be viruses'), q('Bệnh lao, bệnh tả do ai gây ra?', 'What causes TB and cholera?')],
              [q('Đa số loài trong ruột đang giúp ta', 'Most kinds in the gut are helping us'), q('Chỉ một số ít loài gây bệnh.', 'Just a small number of kinds cause illness.'), true]
            ],
            q('Người ta nuôi thử những con chuột hoàn toàn không có vi khuẩn. Chúng phải ăn nhiều hơn mới giữ được cân, và sức chống bệnh kém.', 'Scientists have raised mice with no bacteria at all. They must eat more to keep their weight, and they fight illness poorly.'),
            { svg: figP1, alt: q('Ba vi khuẩn khác màu.', 'Three bacteria of different colours.') }),
          mc('b10gm-p2', 'what-if',
            q('Nếu lấy một ít vi khuẩn ruột đặt lên đĩa để hở giữa phòng thì sao?', 'What if some gut bacteria were put on an open dish in the middle of a room?'),
            [
              [q('Chúng mọc nhanh hơn vì được thoáng khí', 'They grow faster with all that fresh air'), q('Trong ruột già có nhiều không khí không?', 'Is there much air in the colon?')],
              [q('Chúng bắt đầu quang hợp nhờ có ánh sáng', 'They start photosynthesis in the light'), q('Trong ruột tối om, chúng có cần diệp lục không?', 'In a pitch-dark gut would they need chlorophyll?')],
              [q('Nhiều loài chết, vì khí oxygen độc với chúng', 'Many die, as oxygen poisons them'), q('Chúng là loài kị khí.', 'They are anaerobes.'), true],
              [q('Chúng ghép lại thành một con giun nhỏ', 'They join up into a little worm'), q('Vi khuẩn có xây thành cơ thể nhiều tế bào không?', 'Do bacteria build many-celled bodies?')]
            ],
            q('Vì thế ngày xưa nuôi mãi không được nên ít ai biết tới chúng. Nhưng loài gây tiêu chảy thì sống ngoài vẫn khoẻ, nên phải rửa tay.', 'So for years they would not grow in labs and few knew of them. Those that cause diarrhoea do survive outside, though, so wash your hands.'),
            { svg: figP2, alt: q('Vi khuẩn từ trong ruột đem ra ngoài.', 'Bacteria taken out of the gut.') }),
          mc('b10gm-p3', 'explain',
            q('Cô Lan thiếu enzyme cắt đường sữa. Uống sữa xong cô vẫn bình thường, một hai tiếng sau mới đầy hơi. Vì sao có độ trễ ấy?', 'Ms Lan lacks the enzyme for milk sugar. After milk she feels fine, and bloating starts an hour or two later. Why the delay?'),
            [
              [q('Vì sữa phải đông thành phô mai cứng rồi mới nặng bụng', 'Because milk must first set into hard cheese inside her'), q('Phô mai có tự sinh ra hơi không?', 'Does cheese make gas by itself?')],
              [q('Vì đường sữa phải trôi tới tận ruột già đã', 'Because the milk sugar must first travel to the colon'), q('Tới đó mới có đám đông biết lên men nó.', 'That is where the crowd that ferments it lives.'), true],
              [q('Vì hơi có sẵn trong hộp sữa thoát ra rất chậm', 'Because gas from the milk carton escapes very slowly'), q('Rót sữa ra ly con có thấy bọt sủi lên không?', 'Do you see fizz when you pour milk?')],
              [q('Vì dạ dày cô phải đợi sữa nguội hẳn mới làm việc', 'Because her stomach waits for the milk to cool down'), q('Sữa trong tủ lạnh thì đợi cái gì?', 'And what would it wait for with cold milk?')]
            ],
            q('Sữa chua hay sữa tách lactose thường dễ chịu hơn. Còn uống sữa mà nổi mề đay, khó thở thì là dị ứng, chuyện khác hẳn: gọi 115.', 'Yoghurt or lactose-free milk is often easier. Hives or trouble breathing after milk is an allergy, quite a different thing: call 115.'),
            { svg: figP3, alt: q('Ly sữa và đồng hồ.', 'A glass of milk and a clock.') }),
          {
            id: 'b10gm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vi khuẩn lên men 1 g chất xơ thì cơ thể nhận được khoảng 2 kcal. An ăn 25 g chất xơ mỗi ngày. Trong 7 ngày An nhận bao nhiêu kcal từ đó?', 'When bacteria ferment 1 g of fibre, the body gains about 2 kcal. An eats 25 g of fibre a day. How many kcal does that give in 7 days?'),
            figure: { svg: figP4, alt: q('Rau củ và tờ lịch.', 'Vegetables and a calendar.') },
            answer: 350, tolerance: 0, unit: q('kcal', 'kcal'),
            commonErrors: [
              { value: 50, feedback: q('Đó mới là một ngày. Đề hỏi mấy ngày?', 'That is just a single day. How many does it ask for?') },
              { value: 175, feedback: q('Đó là số gam chất xơ cả tuần. Mỗi gam cho mấy kcal?', 'Those are the grams for the week. How many kcal per gram?') }
            ],
            wrongFeedback: q('Mỗi ngày 25 g cho bao nhiêu kcal?', 'How many kcal do 25 g give each day?'),
            hint: q('Mỗi ngày 25 × 2 = 50 kcal.', 'Each day 25 × 2 = 50 kcal.'),
            explain: q('25 × 2 = 50 kcal mỗi ngày, 50 × 7 = 350 kcal mỗi tuần. Đó là phần con không tự tiêu hoá được, nhờ chúng mới có.', '25 × 2 = 50 kcal a day, 50 × 7 = 350 kcal a week. You could not digest that part yourself; you get it thanks to them.')
          },
          {
            id: 'b10gm-p5', type: 'order', kind: 'predict',
            prompt: q('Một miếng khoai lang đi qua người con. Xếp lại cho đúng thứ tự.', 'A bite of sweet potato travels through you. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Răng nhai nát miếng khoai', 'Teeth mash the bite') },
              { text: q('Ruột non hút đường từ tinh bột', 'The small intestine absorbs sugar from the starch') },
              { text: q('Phần xơ còn lại xuống ruột già', 'The leftover fibre reaches the colon') },
              { text: q('Phần xơ được lên men, có hơi', 'The fibre is fermented and gas forms') }
            ],
            wrongFeedback: q('Ruột non đứng trước hay sau ruột già? Phần xơ gặp vi khuẩn ở đâu?', 'Is the small intestine before or after the colon? Where does fibre meet bacteria?'),
            hint: q('Nhai, hút đường, xuống ruột già, lên men.', 'Chew, absorb sugar, reach the colon, ferment.'),
            explain: q('Khoai luộc để nguội có thêm một ít tinh bột khó cắt, nên phần xuống tới ruột già cũng nhiều hơn.', 'Boiled potato left to cool holds a little more hard-to-cut starch, so more of it gets down to the colon.')
          },
          mc('b10gm-p6', 'compute',
            q('Giả sử khu phố trong ruột có 40 nghìn tỉ vi khuẩn. Một đợt kháng sinh mạnh làm mất 90%. Còn lại bao nhiêu?', 'Say the town in the gut has 40 trillion bacteria. A strong course of antibiotics removes 90%. How many are left?'),
            [
              [q('4 nghìn tỉ', '4 trillion'), q('Còn 10% của 40.', '10% of 40 is left.'), true],
              [q('36 nghìn tỉ', '36 trillion'), q('Đó là số đã mất. Đề hỏi số nào?', 'That is how many were lost. Which number is asked for?')],
              [q('9 nghìn tỉ', '9 trillion'), q('90% là 90 phần của một trăm phần. Con lấy một trăm phần của cái gì?', '90% means 90 parts in a hundred. A hundred parts of what?')],
              [q('50 nghìn tỉ', '50 trillion'), q('Mất bớt đi sao lại đông hơn lúc đầu?', 'How can there be more after a loss?')]
            ],
            q('Chỉ cần gấp đôi hơn ba lần là chúng đông như cũ. Nhưng đủ số chưa chắc đủ loài, có loài mất vài tháng mới về.', 'It takes just over three doublings to be as many as before. But the full number is not the full set of kinds: some need months to return.'),
            { svg: figP6, alt: q('Viên thuốc và vi khuẩn.', 'A pill and bacteria.') })
        ]
      },
      apply: {
        intro: q('Lọ men vi sinh của bà, vườn hoa sau bão, và một câu than của em.', 'Grandma’s probiotic, a flower bed after a storm, and a little sister’s complaint.'),
        questions: [
          mc('b10gm-a1', 'real-world',
            q('Bà nghe quảng cáo: “Uống men vi sinh này thì hết mọi bệnh, khỏi cần thuốc.” Con nói gì với bà?', 'Grandma hears an advert: “This probiotic cures every illness, no medicine needed.” What do you tell her?'),
            [
              [q('Men chỉ giúp được vài chuyện, bà hỏi bác sĩ đã nhé', 'It helps with just a few things, so ask a doctor first'), q('Bằng chứng rõ nhất là với tiêu chảy khi dùng kháng sinh.', 'The best evidence is for diarrhoea during antibiotics.'), true],
              [q('Bà mua nhiều vào, uống bao nhiêu cũng được mà', 'Buy plenty, you can take as much as you like'), q('Người đang bệnh nặng nuốt vi khuẩn sống thì có an toàn không?', 'Are live bacteria safe for someone very ill?')],
              [q('Bà bỏ thuốc huyết áp đi, có men là đủ rồi', 'Stop the blood pressure pills, this is enough'), q('Bỏ thuốc thì huyết áp của bà sẽ ra sao?', 'What would happen to her blood pressure?')],
              [q('Bà đừng đụng vào, vi khuẩn nào cũng độc', 'Do not touch it, all bacteria are poison'), q('Trong sữa chua bà ăn có gì?', 'What is in the yoghurt she eats?')]
            ],
            q('Trẻ sinh non và người sức đề kháng rất yếu có thể bị nhiễm trùng bởi chính vi khuẩn trong men. Nhãn “tự nhiên” không có nghĩa là hợp với mọi người.', 'Premature babies and people with very weak immunity can be infected by the very bacteria in it. “Natural” on a label does not mean it suits everyone.'),
            { svg: figA1, alt: q('Lọ men vi sinh.', 'A bottle of probiotic.') }),
          mc('b10gm-a2', 'connect',
            q('Sau bão, vườn hoa chỉ còn đất trống. Cỏ dại mọc kín trước khi hoa kịp nhú lại. Giống chuyện nào?', 'After a storm the flower bed is bare. Weeds cover it before the flowers can sprout. Which story is that like?'),
            [
              [q('Khoai lang vào bụng rồi sinh ra hơi', 'Sweet potato turning into gas inside'), q('Có ai đang ăn và nhả hơi ở đây không?', 'Is anyone eating and giving off gas here?')],
              [q('Tế bào ruột ăn món vi khuẩn làm ra', 'Gut cells eating what bacteria make'), q('Cỏ dại có nuôi ai trong chuyện này không?', 'Do the weeds feed anyone in this story?')],
              [q('Em bé nhận vi khuẩn từ mẹ', 'A baby getting bacteria from Mum'), q('Lúc đầu vườn trống hay đã có hoa?', 'Was the bed bare at first, or did it have flowers?')],
              [q('Loài xấu bùng lên sau kháng sinh', 'Bad kinds booming after antibiotics'), q('Đất trống thì ai nhanh chân người ấy được.', 'Bare ground goes to whoever is fastest.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cỏ dại còn giữ đất, còn loài xấu thì thải độc. Đang uống kháng sinh mà đi ngoài nhiều lần thì báo bác sĩ, đừng tự bỏ thuốc.', 'The picture breaks at one point: weeds still hold the soil, while bad kinds release poison. If you have diarrhoea many times on antibiotics, tell the doctor; do not just stop.'),
            { svg: figA2, alt: q('Bãi đất mọc đầy cỏ.', 'A patch of ground covered in weeds.') }),
          {
            id: 'b10gm-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Vi khuẩn làm mình xì hơi. Uống thuốc diệt hết chúng đi!” Con giải thích sao?', 'Your little sister says: “Bacteria make me toot. Let us take medicine and kill them all!” How do you explain it?'),
            figure: { svg: figA3, alt: q('Bóng hơi và viên thuốc.', 'Gas bubbles and a pill.') },
            points: [
              q('Hơi là dấu vết của việc lên men.', 'Gas is a trace of fermentation.'),
              q('Lên men cũng cho món nuôi thành ruột.', 'Fermenting also feeds the gut wall.'),
              q('Diệt hết thì loài xấu dễ chiếm chỗ.', 'Kill them all and bad kinds move in.')
            ],
            model: q('Có hơi là vì chúng đang lên men chất xơ. Cũng nhờ việc ấy mà thành ruột có đồ ăn và mình có thêm chút năng lượng. Chúng còn giữ chỗ, không cho loài xấu vào. Uống kháng sinh diệt hết thì dễ tiêu chảy, mà thuốc ấy chỉ dùng khi bác sĩ kê.', 'Gas means they are fermenting fibre. That same work feeds the gut wall and gives us a little energy. They also hold the seats so bad kinds stay out. Killing them all can bring diarrhoea, and that medicine is just for when a doctor prescribes it.'),
            explain: q('Xì hơi cả chục lần mỗi ngày là chuyện thường. Nhưng bụng đau dữ, nôn, hay bí hẳn thì phải đi khám ngay.', 'Tooting ten times or so a day is normal. But strong belly pain, vomiting, or passing nothing at all needs a doctor at once.')
          }
        ],
        mission: q('Trong một tuần, ghi lại mọi loại rau, đậu, củ, quả, hạt mà con ăn, mỗi loại chỉ đếm một lần. Được mấy loại? Rủ cả nhà tuần sau thử thêm hai loại mới, tăng từ từ cho bụng quen.', 'For a week, note every sort of vegetable, bean, root, fruit and seed you eat, counting each sort once. How many? Ask your family to try two new sorts next week, going slowly so your belly gets used to it.')
      },
      review: {
        cards: [
          { id: 'b10gm-r1', front: q('Hơi sau bữa khoai lang do ai làm ra?', 'Who makes the gas after sweet potato?'), back: q('Vi khuẩn ruột già, khi chúng lên men chất xơ.', 'Colon bacteria, as they ferment fibre.') },
          { id: 'b10gm-r2', front: q('Lên men chất xơ còn cho ta thứ gì có ích?', 'What useful thing does fermenting fibre give us?'), back: q('Acid béo ngắn, món ăn của tế bào thành ruột già.', 'Short fatty acids, the food of colon wall cells.') },
          { id: 'b10gm-r3', front: q('Vì sao uống kháng sinh có thể bị tiêu chảy?', 'Why can antibiotics bring diarrhoea?'), back: q('Loài hiền bị quét đi, loài xấu chiếm chỗ trống.', 'Gentle kinds are swept away and bad kinds take the space.') },
          { id: 'b10gm-r4', front: q('Vi khuẩn trên người nhiều cỡ nào?', 'How many bacteria live on us?'), back: q('Xấp xỉ số tế bào của chính mình.', 'About as many as our own cells.') },
          { id: 'b10gm-r5', front: q('Muốn khu phố ấy nhiều loài thì ăn sao?', 'How do you eat to keep many kinds?'), back: q('Nhiều loại rau, đậu, củ, hạt khác nhau.', 'Many different vegetables, beans, roots and seeds.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
