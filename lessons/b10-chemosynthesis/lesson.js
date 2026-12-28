/* Lesson: b10-chemosynthesis — Hoá tổng hợp và quang khử ở vi khuẩn (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-chemosynthesis/dark-kitchen'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SF = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function worm(x) { return rect(x - 9, 56, 18, 42, '#f8fafc', 4) + '<path d="M' + (x - 9) + ',54 Q' + (x - 16) + ',34 ' + x + ',28 Q' + (x + 16) + ',34 ' + (x + 9) + ',54 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function bug(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="10" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function vent(x) { return '<path d="M' + (x - 18) + ',98 L' + (x - 8) + ',62 H' + (x + 8) + ' L' + (x + 18) + ',98 Z" fill="#57534e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 4) + ',54 Q' + (x - 12) + ',44 ' + (x - 4) + ',36 M' + (x + 6) + ',54 Q' + (x - 2) + ',44 ' + (x + 6) + ',34', '#475569', 5); }
  function sun(x) { return ball(x, 64, 16, SF) + path('M' + x + ',40 V32 M' + x + ',88 V96 M' + (x - 24) + ',64 H' + (x - 32) + ' M' + (x + 24) + ',64 H' + (x + 32), OR, 4); }
  function fish(x) { return '<path d="M' + (x - 26) + ',64 Q' + (x - 4) + ',42 ' + (x + 18) + ',64 Q' + (x - 4) + ',86 ' + (x - 26) + ',64 Z M' + (x + 16) + ',64 L' + (x + 32) + ',52 V76 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(vent(80) + worm(122) + worm(150) + sep(180) + big(290, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTwo = centred(sun(90) + sep(134) + '<path d="M152,84 Q150,42 198,40 Q200,84 152,84 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>', 72);
  var figChemo = centred(ball(70, 64, 14, SF) + ball(104, 64, 12, '#7dd3fc') + arr(124, 152, 64, INK) + bug(180, 64, '#a78bfa'), 74);
  var figWorm = centred(worm(76) + arr(94, 126, 48, RD) + bug(154, 48, '#a78bfa') + bug(154, 80, '#a78bfa'), 82);

  /* learning part 2 */
  var figGreen = centred(bug(76, 64, '#4ade80') + arr(98, 130, 64, INK) + ball(152, 64, 12, '#7dd3fc') + ball(172, 64, 12, '#7dd3fc'), 79);
  var figPurple = centred(bug(76, 64, '#c084fc') + arr(98, 130, 64, INK) + ball(152, 52, 10, SF) + ball(168, 76, 10, SF), 82);
  var figNitri = centred(ball(66, 64, 13, '#60a5fa') + arr(84, 108, 64, INK) + ball(132, 64, 13, '#60a5fa') + ball(152, 72, 9, '#f87171') + ball(132, 86, 9, '#f87171') + arr(168, 192, 64, INK) + ball(218, 64, 13, '#60a5fa') + ball(238, 72, 9, '#f87171') + ball(218, 86, 9, '#f87171') + ball(218, 42, 9, '#f87171'), 50);

  /* learning part 3 */
  var figCycle = centred(fish(82) + sep(128) + path('M150,82 Q144,44 176,40 Q208,44 202,82', GN, 5) + path('M194,74 L202,84 L210,74', GN, 5), 67);
  var figUse = centred('<path d="M54,96 L92,44 L130,96 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + sep(148) + rect(166, 54, 46, 24, '#ea580c', 4), 67);

  /* questions */
  var figC1 = card(ball(84, 64, 26, '#475569') + sep(126) + vent(156) + sep(190) + big(296, 84, '?', RED, 54), 126);
  var figC2 = card(rect(52, 36, 84, 58, '#e0f2fe', 5) + '<path d="M72,66 Q88,52 104,66 Q88,80 72,66 Z M104,66 L116,58 V74 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + sep(154) + big(278, 84, '?', RED, 54), 126);
  var figP1 = card(bug(82, 64, '#a78bfa') + sep(118) + big(260, 84, '?', RED, 54), 126);
  var figP2 = card(rect(54, 62, 72, 34, '#a16207', 3) + path('M54,50 H126', '#0ea5e9', 10) + path('M72,46 V30 M90,46 V26 M108,46 V30', GN, 5) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP3 = card(rect(54, 34, 76, 20, '#86efac', 2) + rect(54, 54, 76, 20, '#d8b4fe', 2) + rect(54, 74, 76, 20, '#57534e', 2) + sep(150) + big(276, 84, '?', RED, 54), 126);
  var figP4 = card(fish(80) + sep(126) + ball(156, 64, 22, '#fff') + path('M156,50 V64 L166,70', INK, 4) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M54,96 L92,40 L130,96 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + sep(148) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 46, 52, 34, '#fef9c3', 6) + path('M66,56 H102 M66,68 H102', GY, 4) + sep(128) + fish(168) + sep(214) + big(308, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 58, 60, 38, '#fde68a', 2) + path('M50,58 L86,32 L122,58', INK, 5) + sep(138) + ball(166, 48, 11, '#fed7aa') + rect(153, 62, 26, 34, '#fff', 6) + sep(196) + big(298, 84, '?', RED, 54), 126);
  var figA3 = card(ball(88, 64, 32, '#dbeafe') + path('M66,54 L88,64 L82,84 M88,64 L110,56', '#60a5fa', 4) + sep(138) + big(270, 84, '?', RED, 54), 126);
  var figSummary = centred(vent(80) + sep(114) + bug(146, 64, '#a78bfa') + sep(178) + worm(210), 58);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-chemosynthesis',
    version: 1,
    minutes: 45,
    summary: q('Vi khuẩn hoá tổng hợp làm đường không cần nắng: năng lượng đến từ H₂S hay ammonia gặp oxygen.', 'Chemosynthetic bacteria make sugar without sunlight: the energy comes from H₂S or ammonia meeting oxygen.'),
    terms: [q('hoá tổng hợp', 'chemosynthesis'), q('quang khử', 'anoxygenic photosynthesis'), q('tự dưỡng', 'autotroph'), q('nitrate hoá', 'nitrification')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VDS Vực Sâu', verified: '2026-12-27', title: q('Miệng phun thuỷ nhiệt: sự sống lấy năng lượng từ đâu?', 'Hydrothermal vents: where does life get its energy? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zt0gXxj0_60' },
      { kind: 'video', lang: 'en', source: 'MBARI', verified: '2026-12-27', title: q('Giun ống khổng lồ (tiếng Anh)', 'Weird and wonderful: giant tubeworms'), url: 'https://www.youtube.com/watch?v=7j_RfzhddBM' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1977, một tàu lặn xuống đáy biển tối om. Quanh khe phun nước nóng có cả rừng giun dài hơn người. Mổ ra xem: không miệng, không ruột.', 'In 1977 a submersible reached a pitch-dark seabed. Round the hot vents stood a forest of worms longer than a person. Cut open, they had no mouth and no gut.'),
        prompt: q('Chúng sống bằng gì?', 'What do they live on?'),
        figure: { svg: figHook, alt: q('Khe phun nước nóng và hai con giun ống.', 'A hot vent and two tubeworms.') },
        options: [
          { text: q('Vụn thức ăn thấm qua da', 'Crumbs that soak in through the skin') },
          { text: q('Không ăn gì, chúng ngủ suốt đời', 'Nothing; they sleep all their lives') },
          { text: q('Đồ ăn do vi khuẩn trong thân làm ra', 'Food made by bacteria inside them') }
        ],
        answer: 2,
        reveal: q('Trong thân giun có hàng tỉ vi khuẩn. Giun hút H₂S và oxygen từ nước đem vào cho chúng. Hai chất ấy phản ứng, nhả năng lượng, vi khuẩn dùng nó gắn CO₂ thành đường rồi chia cho giun. Cả khu rừng dưới đáy biển được nuôi mà không cần tia nắng nào chiếu tới.', 'Billions of bacteria live inside the worm. It takes H₂S and oxygen from the water and brings them in. The two react and release energy, which the bacteria use to build CO₂ into sugar and share it. A whole seabed forest is fed with no sunbeam reaching it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-chemosynthesis/dark-kitchen',
        tasks: [
          { id: 'b10hv-t1', auto: true, text: q('Mở Năng lượng từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the energy is from. Get 4 cases right on the first guess.') },
          { id: 'b10hv-t2', auto: true, text: q('Mở Thải ra gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is let out. Get 4 cases right on the first guess.') },
          { id: 'b10hv-t3', auto: false, text: q('Tìm quanh nhà một chỗ có sinh vật sống mà không có nắng. Đồ ăn của nó từ đâu tới? Kể rồi đánh dấu.', 'Find a place near home where something lives without sun. Where does its food come from? Say it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Làm đường không cần nắng', 'Sugar without sunlight'), items: [
              { svg: figTwo, alt: q('Mặt trời và chiếc lá.', 'The Sun and a leaf.'), text: q('Muốn biến **CO₂** thành đường phải có **năng lượng** và **electron**. Lá cây lấy từ **nắng** và **nước**.', 'Turning **CO₂** into sugar takes **energy** and **electrons**. A leaf gets them from **sunlight** and **water**.') },
              { svg: figChemo, alt: q('Hai chất gặp nhau, bên cạnh là vi khuẩn.', 'Two substances meet beside a bacterium.'), text: q('Có vi khuẩn cho **H₂S** hay **ammonia** gặp **O₂**, rồi lấy năng lượng toả ra. Đó là **hoá tổng hợp**.', 'Some bacteria let **H₂S** or **ammonia** meet **O₂** and use the energy released. This is **chemosynthesis**.') },
              { svg: figWorm, alt: q('Giun ống và vi khuẩn sống trong nó.', 'A tubeworm and the bacteria in it.'), text: q('Giun cho chỗ ở và chở chất tới; vi khuẩn trả lại **đường**. Hai bên **cộng sinh**.', 'The worm gives a home and brings supplies; the bacteria pay in **sugar**. The two live in **symbiosis**.') }
          ] },
          { type: 'check', question: mc('b10hv-c1', 'predict',
            q('Giả sử Mặt Trời tắt hẳn. Bầy sinh vật quanh khe phun dưới đáy biển sẽ ra sao?', 'Suppose the Sun went out for good. What becomes of the creatures round a seabed vent?'),
            [
              [q('Chết ngay đêm đầu tiên, y như cây trên bờ', 'They die the first night, like plants on land'), q('Chúng có đang dùng ánh sáng không?', 'Do they use light at all?')],
              [q('Sống thêm rất lâu, rồi khó dần vì oxygen cạn', 'They last a long time, then struggle as oxygen runs out'), q('Oxygen tan trong nước biển là của tảo và cây làm ra từ trước.', 'The oxygen in seawater was made earlier by algae and plants.'), true],
              [q('Sống khoẻ mãi mãi, chẳng dính dáng gì tới nắng', 'They thrive for ever; sunlight means nothing to them'), q('H₂S phải gặp chất gì thì mới nhả năng lượng? Chất đó từ đâu?', 'What must H₂S meet to release energy? Where is that from?')],
              [q('Bơi lên mặt nước để tìm nguồn sống mới', 'They swim up to the surface to find new food'), q('Giun ống gắn chặt vào đá thì bơi được không?', 'Can a tubeworm fixed to rock swim?')]
            ],
            q('Nơi ấy cũng có vi sinh vật không cần oxygen, lấy năng lượng từ H₂ và CO₂. Nhóm này thì sống tiếp được, chừng nào lòng đất còn nóng.', 'Some microbes there need no oxygen and live on H₂ and CO₂. They could go on for as long as the Earth stays hot inside.'),
            { svg: figC1, alt: q('Mặt trời tối và khe phun.', 'A dark sun and a vent.') }) },
          { type: 'chain', title: q('Ba kiểu tự làm đồ ăn', 'Three ways to make food'), items: [
              { svg: figGreen, alt: q('Tế bào xanh thả ra oxygen.', 'A green cell letting out oxygen.'), text: q('Cây, tảo, vi khuẩn lam: dùng **ánh sáng**, lấy electron của **H₂O**, thải **O₂**.', 'Plants, algae, blue-green bacteria: use **light**, take electrons from **H₂O**, let out **O₂**.') },
              { svg: figPurple, alt: q('Tế bào tía thả ra hạt lưu huỳnh.', 'A purple cell letting out sulfur grains.'), text: q('Vi khuẩn lưu huỳnh tía, lục: cũng dùng **ánh sáng** nhưng lấy electron của **H₂S**, không thải O₂. Gọi là **quang khử**.', 'Purple and green sulfur bacteria use **light** too, but take electrons from **H₂S** and give no O₂: **anoxygenic photosynthesis**.') },
              { svg: figNitri, alt: q('Một N gắn thêm hai O, rồi ba O.', 'An N gains two O atoms, then three.'), text: q('Vi khuẩn **nitrate hoá** không cần sáng: nhóm đầu đổi **ammonia** thành **nitrite**, nhóm sau đổi tiếp thành **nitrate**.', '**Nitrifying** bacteria need no light: the first group turns **ammonia** into **nitrite**, the next makes **nitrate**.') }
          ] },
          { type: 'check', question: mc('b10hv-c2', 'explain',
            q('Bể cá mới, nước trong veo. Người bán dặn chạy máy lọc mấy tuần rồi hãy thả nhiều cá. Chờ để làm gì?', 'A new fish tank has crystal-clear water. The seller says run the filter for weeks before adding many fish. Why wait?'),
            [
              [q('Chờ cho nước máy trong hơn chút nữa', 'To let the tap water get a bit clearer'), q('Đề nói nước đang thế nào rồi?', 'What did the question say about the water?')],
              [q('Chờ cho kính bể bay hết mùi keo dán còn sót lại', 'To let the last smell of the glue leave the new glass'), q('Máy lọc nước có lọc được mùi của kính không?', 'Does a water filter clean the glass?')],
              [q('Chờ vi khuẩn đổi ammonia đông đủ trong lọc', 'To let ammonia-changing bacteria fill the filter'), q('Cá thải ammonia suốt ngày. Thiếu vi khuẩn thì cá tự đầu độc mình.', 'Fish pass ammonia all day. Without the bacteria they poison themselves.'), true],
              [q('Chờ cho cá quen với tiếng máy chạy', 'To let the fish get used to the noise'), q('Lúc ấy cá đã ở trong bể chưa?', 'Are the fish in the tank yet?')]
            ],
            q('Nước trong không có nghĩa là nước lành: ammonia không màu. Tiệm cá có bộ thử nước, nhỏ vài giọt là biết.', 'Clear water is not always safe water: ammonia has no colour. Fish shops sell drop tests that show it.'),
            { svg: figC2, alt: q('Bể cá mới.', 'A new fish tank.') }) },
          { type: 'chain', title: q('Nhỏ mà gánh việc lớn', 'Small, with a big job'), items: [
              { svg: figCycle, alt: q('Con cá và mũi tên quay vòng.', 'A fish and a looping arrow.'), text: q('Chúng khép kín vòng **nitrogen** và **lưu huỳnh**: chất thải của con này thành phân bón cho cây kia.', 'They close the **nitrogen** and **sulfur** cycles: the waste of an animal becomes food for a plant.') },
              { svg: figUse, alt: q('Đống quặng và thỏi đồng.', 'A heap of ore and a copper bar.'), text: q('Người ta nhờ chúng **làm sạch nước thải** và **tách đồng** khỏi quặng nghèo.', 'People use them to **clean waste water** and to **free copper** from poor ore.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây mỗi loài chỉ có một cách sống. Ngoài đời, nhiều vi khuẩn đổi cách tuỳ lúc có nắng, có oxygen hay không.', 'Here each species has a single way of life. Many real bacteria switch, depending on light and oxygen.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi hai câu: năng lượng từ đâu, carbon từ đâu?', 'Ask two things: where is the energy from, and the carbon?') },
        keyPoints: [
          { svg: figChemo, alt: q('Hai chất gặp nhau.', 'Two substances meet.'), text: q('Hoá tổng hợp: năng lượng từ phản ứng hoá học.', 'Chemosynthesis: energy from chemical reactions.') },
          { svg: figPurple, alt: q('Tế bào tía.', 'A purple cell.'), text: q('Dùng H₂S thay nước thì không có oxygen.', 'With H₂S in place of water, no oxygen.') },
          { svg: figNitri, alt: q('N thêm dần O.', 'N gains O atoms.'), text: q('Ammonia thành nitrite, rồi thành nitrate.', 'Ammonia to nitrite, then to nitrate.') }
        ],
        links: [
          { lesson: 'b10-photosynthesis', note: q('Lá cây cất nắng vào đường. Ở đây con thấy phần sau, gắn CO₂ thành đường, vẫn chạy được khi năng lượng đến từ chỗ khác.', 'Leaves store sunlight in sugar. Here the second half, building CO₂ into sugar, still runs when the energy comes from elsewhere.') }
        ]
      },
      practice: {
        questions: [
          mc('b10hv-p1', 'find-error',
            q('Một bạn viết: “Vi khuẩn này ăn H₂S, vậy nó dị dưỡng giống nấm.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “This bacterium eats H₂S, so it is a heterotroph like a fungus.” Where is the slip?'),
            [
              [q('Nấm mới là loài sống nhờ khí H₂S dưới đáy biển', 'It is fungi, not bacteria, that live on H₂S gas from the sea'), q('Nấm rơm mọc trên đâu?', 'What do straw mushrooms grow on?')],
              [q('Vi khuẩn quá nhỏ nên không cần ăn gì', 'Bacteria are too small to need anything'), q('Nhỏ thì có tốn năng lượng không?', 'Do small things use energy?')],
              [q('H₂S là chất độc nên không ai dùng được', 'H₂S is toxic, so nothing can use it'), q('Vậy nó lấy năng lượng từ đâu?', 'Then where does its energy come from?')],
              [q('Carbon của nó lấy từ CO₂, nên là tự dưỡng', 'Its carbon comes from CO₂, so it is an autotroph'), q('H₂S chỉ cho năng lượng và electron, không cho carbon.', 'H₂S gives energy and electrons, not carbon.'), true]
            ],
            q('Muốn xếp loại thì hỏi hai câu: năng lượng từ đâu, carbon từ đâu? Trả lời xong là gọi được tên.', 'To sort living things ask two questions: where is the energy from, and where is the carbon from? The answers give the name.'),
            { svg: figP1, alt: q('Một con vi khuẩn.', 'A bacterium.') }),
          mc('b10hv-p2', 'what-if',
            q('Nếu ruộng bị ngập lâu, đất bí không còn oxygen, thì nhóm vi khuẩn đổi ammonia trong đất ra sao?', 'What if a field stays flooded and the soil runs out of oxygen? What happens to its ammonia-changing bacteria?'),
            [
              [q('Làm nhanh hơn, vì có nhiều nước để uống', 'They speed up with plenty of water to drink'), q('Chúng cho ammonia gặp chất gì để lấy năng lượng?', 'What do they make ammonia meet to get energy?')],
              [q('Chuyển sang quang hợp như cây lúa', 'They switch to photosynthesis like the rice'), q('Dưới bùn có nắng không?', 'Is there sunlight under the mud?')],
              [q('Nghỉ việc, ammonia ở lại trong bùn', 'They stop, and the ammonia stays in the mud'), q('Không có oxygen thì phản ứng nuôi chúng không chạy.', 'Without oxygen the reaction that feeds them cannot run.'), true],
              [q('Đổi ammonia thành đất sét', 'They turn ammonia into clay'), q('Đất sét có làm từ N và H không?', 'Is clay made of N and H?')]
            ],
            q('Lúc ấy nhóm khác lại nổi lên: chúng đổi nitrate thành khí N₂ bay mất. Vì vậy bón phân đạm nitrate cho ruộng ngập là phí.', 'Another group then takes over and turns nitrate into N₂ gas that drifts away. So nitrate fertiliser on a flooded field is wasted.'),
            { svg: figP2, alt: q('Ruộng ngập nước.', 'A flooded field.') }),
          mc('b10hv-p3', 'explain',
            q('Ở vài hồ nước đứng yên, dưới lớp nước xanh lục là một lớp màu tía. Sao lớp tía không nằm trên mặt?', 'In some still lakes a purple layer lies beneath the green layer. Why is the purple layer not on top?'),
            [
              [q('Vì màu tía nặng hơn màu xanh lục nên chìm xuống dưới', 'Because purple is a heavier colour than green, so it sinks'), q('Màu sắc có cân nặng không?', 'Do colours have weight?')],
              [q('Vì ở đó có H₂S từ bùn bốc lên và gần như không có oxygen', 'Because H₂S rises there from the mud and oxygen is scarce'), q('Vẫn còn chút ánh sáng lọt xuống, vừa đủ cho chúng.', 'A little light still gets down, just enough for them.'), true],
              [q('Vì chúng sợ nắng, phải trốn vào chỗ thật tối mới sống được', 'Because they fear sunlight and must hide in full darkness'), q('Chúng dùng năng lượng gì để làm đường?', 'What energy do they use to make sugar?')],
              [q('Vì cá ăn hết những con ở phía trên rồi', 'Because fish have already eaten the upper ones'), q('Vậy sao cá chừa lại lớp xanh lục?', 'Then why did the fish leave the green layer?')]
            ],
            q('Lớp xanh hút phần lớn ánh sáng đỏ. Vi khuẩn tía có sắc tố khác, bắt được thứ ánh sáng mà lớp trên bỏ lại.', 'The green layer takes most of the red light. Purple bacteria have other pigments that catch the light left over.'),
            { svg: figP3, alt: q('Ba lớp nước: xanh, tía, bùn.', 'Three layers: green, purple, mud.') }),
          {
            id: 'b10hv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bể có 8 con cá, mỗi con thải 15 mg ammonia một ngày. Vi khuẩn trong lọc dọn được 6 mg mỗi giờ. Mỗi ngày chúng cần mấy giờ để dọn hết?', 'A tank has 8 fish, each passing 15 mg of ammonia a day. The filter bacteria clear 6 mg an hour. How many hours a day do they need?'),
            figure: { svg: figP4, alt: q('Con cá và đồng hồ.', 'A fish and a clock.') },
            answer: 20, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 120, feedback: q('Đó là số mg cả đàn thải ra. Mỗi giờ dọn được mấy mg?', 'That is the mg from the whole group. How many mg go each hour?') },
              { value: 90, feedback: q('Con nhân mg mỗi con với mg mỗi giờ. Có mấy con cá?', 'You multiplied mg per fish by mg per hour. How many fish are there?') }
            ],
            wrongFeedback: q('Trước hết, cả đàn thải bao nhiêu mg một ngày?', 'First, how many mg does the whole group pass in a day?'),
            hint: q('8 × 15 = 120 mg.', '8 × 15 = 120 mg.'),
            explain: q('8 × 15 = 120 mg, 120 : 6 = 20 giờ. Còn dư vài giờ nên bể an toàn. Thả thêm vài con nữa là quá 24 giờ, ammonia sẽ dồn lại.', '8 × 15 = 120 mg, 120 : 6 = 20 hours. A few hours are to spare, so the tank is safe. Add a few more fish and it passes 24 hours; ammonia then piles up.')
          },
          {
            id: 'b10hv-p5', type: 'order', kind: 'predict',
            prompt: q('Giun ống có đường để sống nhờ các bước nào? Xếp cho đúng thứ tự.', 'How does a tubeworm end up with sugar? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mào đỏ hút H₂S và O₂ từ nước biển', 'The red plume takes H₂S and O₂ from the sea') },
              { text: q('Máu chở cả hai vào chỗ vi khuẩn ở', 'Blood carries both to where the bacteria live') },
              { text: q('Vi khuẩn cho hai chất phản ứng, lấy năng lượng', 'The bacteria react the two and gain energy') },
              { text: q('Năng lượng ấy gắn CO₂ thành đường', 'That energy builds CO₂ into sugar') }
            ],
            wrongFeedback: q('Đường là thứ làm ra sau cùng hay trước tiên? Muốn làm nó thì cần gì?', 'Is sugar made last or first? What is needed to make it?'),
            hint: q('Hút, chở, lấy năng lượng, làm đường.', 'Take in, carry, gain energy, build sugar.'),
            explain: q('Máu của nó khéo lắm: chở O₂ và H₂S cùng lúc mà không cho hai chất gặp nhau giữa đường. Với người thì H₂S lại rất độc.', 'Its blood is clever: it carries O₂ and H₂S together without letting them meet on the way. For people H₂S is very toxic.')
          },
          mc('b10hv-p6', 'compute',
            q('Đống quặng nghèo 500 tấn, chỉ 0,4% là đồng. Vi khuẩn giúp tách ra được 75% số đồng ấy. Thu được bao nhiêu tấn đồng?', 'A 500-tonne heap of poor ore is just 0.4% copper. Bacteria help free 75% of that copper. How many tonnes of copper is that?'),
            [
              [q('1,5 tấn', '1.5 tonnes'), q('0,4% của 500 là 2, rồi lấy 75% của 2.', '0.4% of 500 is 2, then 75% of 2.'), true],
              [q('2 tấn', '2 tonnes'), q('Đó là số đồng có trong đống quặng. Lấy ra hết được không?', 'That is the copper in the heap. Can all of it be freed?')],
              [q('375 tấn', '375 tonnes'), q('Con lấy 75% của cả đống. Cả đống có phải là đồng không?', 'You took 75% of the heap. Is the whole heap copper?')],
              [q('15 tấn', '15 tonnes'), q('Con xem lại dấu phẩy ở chỗ phần trăm nhé.', 'Check the decimal point in the percentage.')]
            ],
            q('Khoảng một phần năm đồng trên thế giới được lấy nhờ vi khuẩn. Đỡ phải nung, nhưng nước acid chảy ra phải giữ lại, không được để xuống sông.', 'About a fifth of the world’s copper is won with bacteria. It saves smelting, but the acid run-off must be held back from rivers.'),
            { svg: figP6, alt: q('Đống quặng.', 'A heap of ore.') })
        ]
      },
      apply: {
        intro: q('Miếng bông lọc, người đầu bếp ở nhờ, và mặt trăng phủ băng.', 'A filter pad, a live-in cook, and an icy moon.'),
        questions: [
          mc('b10hv-a1', 'real-world',
            q('Ba rửa bông lọc bể cá dưới vòi nước máy cho thật sạch, trắng tinh. Hai hôm sau cá lờ đờ, ngoi lên mặt nước. Con nói gì với ba?', 'Dad scrubs the filter pad under the tap until it is snow white. Two days later the fish are sluggish and gasp at the surface. What do you tell him?'),
            [
              [q('Mình thay bớt nước, lần sau rửa nhẹ bằng nước lấy từ bể', 'Change some water now; next time rinse it gently in tank water'), q('Nước máy có chất khử trùng, đã giết mất đám vi khuẩn dọn ammonia.', 'Tap water has disinfectant that killed the ammonia cleaners.'), true],
              [q('Lần sau ba rửa bằng nước sôi và xà phòng cho sạch hơn', 'Next time use boiling water and soap to get it even cleaner'), q('Thứ vừa mất đi là bụi hay là sinh vật sống?', 'Was it dirt that was lost, or living things?')],
              [q('Ba cho cá ăn gấp đôi để cá mau lại sức', 'Feed the fish double so they recover sooner'), q('Ăn nhiều thì cá thải nhiều hay ít?', 'If they eat more, do they pass more or less?')],
              [q('Cá buồn ngủ thôi, mình tắt đèn cho cá nghỉ', 'They are just sleepy; turn off the light'), q('Cá ngủ có ngoi lên đớp không khí không?', 'Do sleeping fish gasp for air?')]
            ],
            q('Nước máy mới thay cũng cần khử chlorine trước. Hỏi tiệm cá, hoặc để thau nước qua một hai ngày rồi hẵng đổ vào; có nơi dùng chloramine thì để lâu cũng không hết.', 'New tap water needs its chlorine removed first. Ask a fish shop, or let a basin stand a day or two; where chloramine is used, standing does not help.'),
            { svg: figA1, alt: q('Miếng bông lọc và con cá.', 'A filter pad and a fish.') }),
          mc('b10hv-a2', 'connect',
            q('Chủ nhà cho đầu bếp ở nhờ, ngày nào cũng mang gạo và củi tới tận bếp. Đầu bếp nấu, cả nhà cùng ăn. Giống ai trong bài?', 'A house owner lets a cook live in, and brings rice and firewood to the kitchen each day. The cook cooks and all eat. Who in the lesson is that like?'),
            [
              [q('Nấm rơm và đống rơm mục', 'A straw mushroom and rotting straw'), q('Rơm có được chia phần ăn không?', 'Does the straw get a share of the meal?')],
              [q('Vi khuẩn lam thả oxygen ra hồ', 'Blue-green bacteria letting oxygen into a lake'), q('Có ai đang cho chúng ở nhờ không?', 'Is anyone giving them a room?')],
              [q('Lớp tía nằm dưới lớp xanh', 'The purple layer under the green'), q('Hai lớp ấy có nấu cho nhau ăn không?', 'Do those layers cook for each other?')],
              [q('Giun ống và bầy vi khuẩn của nó', 'A tubeworm and its bacteria'), q('Gạo là CO₂, củi là H₂S và oxygen.', 'The rice is CO₂; the firewood is H₂S and oxygen.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chủ nhà còn ra quán ăn được, còn giun ống thì không, vì nó không có miệng.', 'The picture breaks at one point: the owner could eat out, but the tubeworm cannot, for it has no mouth.'),
            { svg: figA2, alt: q('Ngôi nhà và người đầu bếp.', 'A house and a cook.') }),
          {
            id: 'b10hv-a3', type: 'open', kind: 'explain',
            prompt: q('Em hỏi: “Có mặt trăng xa tít, lạnh ngắt, tối om. Sao người ta còn tới đó tìm sự sống?” Con trả lời sao?', 'Your little brother asks: “Some moons are far, freezing and dark. Why look for life there?” What do you answer?'),
            figure: { svg: figA3, alt: q('Mặt trăng phủ băng nứt.', 'A moon of cracked ice.') },
            points: [
              q('Sự sống không nhất thiết cần nắng.', 'Life does not always need sunlight.'),
              q('Vi khuẩn lấy năng lượng từ hoá chất được.', 'Bacteria can draw energy from chemicals.'),
              q('Dưới lớp băng có thể có biển.', 'There may be a sea under the ice.')
            ],
            model: q('Vì sự sống đâu phải lúc nào cũng cần nắng. Dưới đáy biển tối của mình, vi khuẩn lấy năng lượng từ hoá chất rồi nuôi cả bầy giun, cua. Vài mặt trăng của Sao Mộc, Sao Thổ có lẽ có biển dưới lớp băng, nên người ta muốn tới xem. Chưa ai tìm thấy gì đâu nhé.', 'Because life does not always need the Sun. On our own dark seabed bacteria draw energy from chemicals and feed whole crowds of worms and crabs. Some moons of Jupiter and Saturn may have seas under the ice, so people want to look. Nobody has found anything yet.'),
            explain: q('Nói “có thể có” khác với “đã tìm thấy”. Nghe tin về người ngoài Trái Đất, con hỏi thêm: ai đo, đo được gì?', '“There may be” is not “we found”. When you hear news of alien life, ask: who measured it, and what did they measure?')
          }
        ],
        mission: q('Kẻ bảng ba cột: tên, năng lượng từ đâu, carbon từ đâu. Điền cho rau muống, nấm, giun ống, vi khuẩn trong bông lọc, và chính con. Ai giống con nhất?', 'Make a table with three columns: name, energy source, carbon source. Fill it in for water spinach, a mushroom, a tubeworm, filter bacteria and yourself. Who is most like you?')
      },
      review: {
        cards: [
          { id: 'b10hv-r1', front: q('Hoá tổng hợp lấy năng lượng từ đâu?', 'Where does chemosynthesis get energy?'), back: q('Từ chất vô cơ như H₂S, ammonia gặp oxygen.', 'From inorganic substances like H₂S or ammonia meeting oxygen.') },
          { id: 'b10hv-r2', front: q('Vi khuẩn lưu huỳnh tía khác cây ở chỗ nào?', 'How do purple sulfur bacteria differ from plants?'), back: q('Lấy electron của H₂S nên không thải oxygen.', 'They take electrons from H₂S, so no oxygen comes out.') },
          { id: 'b10hv-r3', front: q('Nitrate hoá gồm mấy chặng?', 'How many stages has nitrification?'), back: q('Hai chặng: ammonia thành nitrite, rồi nitrate.', 'Two stages: ammonia to nitrite, then nitrate.') },
          { id: 'b10hv-r4', front: q('Giun ống ăn gì khi không có miệng?', 'What does a mouthless tubeworm eat?'), back: q('Đường do vi khuẩn sống trong thân làm ra.', 'Sugar made by bacteria living inside it.') },
          { id: 'b10hv-r5', front: q('Sao bể cá mới cần chạy lọc trước?', 'Why run the filter of a new tank first?'), back: q('Để vi khuẩn dọn ammonia kịp đông.', 'So that ammonia-clearing bacteria can multiply.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
