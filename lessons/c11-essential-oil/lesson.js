/* Lesson: c11-essential-oil — Tinh dầu, chưng cất lôi cuốn hơi nước (Chuyên đề Hoá học 11). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-essential-oil/scent-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#fb923c';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function orange(x, y) { return ball(x, y, 22, OR) + ball(x, y, 15, '#fed7aa') + path('M' + x + ',' + (y - 13) + ' V' + (y + 13) + ' M' + (x - 11) + ',' + (y - 7) + ' L' + (x + 11) + ',' + (y + 7) + ' M' + (x + 11) + ',' + (y - 7) + ' L' + (x - 11) + ',' + (y + 7), OR, 2); }
  function leaf(x, y) { return shape('M' + (x - 18) + ',' + (y + 20) + ' Q' + (x - 22) + ',' + (y - 14) + ' ' + (x + 18) + ',' + (y - 24) + ' Q' + (x + 20) + ',' + (y + 14) + ' ' + (x - 18) + ',' + (y + 20) + ' Z', '#86efac') + path('M' + (x - 18) + ',' + (y + 20) + ' L' + (x + 8) + ',' + (y - 12), INK, 2); }
  function drop(x, y, c) { return shape('M' + x + ',' + (y - 16) + ' Q' + (x + 14) + ',' + (y + 4) + ' ' + (x + 8) + ',' + (y + 11) + ' Q' + x + ',' + (y + 18) + ' ' + (x - 8) + ',' + (y + 11) + ' Q' + (x - 14) + ',' + (y + 4) + ' ' + x + ',' + (y - 16) + ' Z', c); }
  function steam(x, y, c) { return path('M' + x + ',' + (y + 22) + ' Q' + (x - 7) + ',' + (y + 11) + ' ' + x + ',' + y + ' Q' + (x + 7) + ',' + (y - 11) + ' ' + x + ',' + (y - 22), c || BL, 4); }
  function bottle(x, c) { return rect(x - 7, 26, 14, 14, '#334155', 2) + shape('M' + (x - 8) + ',40 H' + (x + 8) + ' Q' + (x + 18) + ',46 ' + (x + 18) + ',58 V102 H' + (x - 18) + ' V58 Q' + (x - 18) + ',46 ' + (x - 8) + ',40 Z', c); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(orange(70, 64) + sep(104) + '<ellipse cx="144" cy="54" rx="24" ry="28" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + path('M144,83 Q138,94 146,104', INK, 3) + sep(180) + path('M216,64 L216,38 M216,64 L240,52 M216,64 L236,86 M216,64 L208,94 M216,64 L192,82 M216,64 L194,48', RD, 5) + sep(256) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSac = centred(orange(72, 64) + sep(110) + rect(126, 40, 78, 50, '#fdba74', 4) + ball(144, 58, 8, '#fde047') + ball(166, 58, 8, '#fde047') + ball(188, 58, 8, '#fde047') + path('M126,76 H204', INK, 2), 73);
  function five(x) { return path('M' + x + ',72 L' + (x + 14) + ',56 L' + (x + 28) + ',72 L' + (x + 42) + ',56 M' + (x + 14) + ',56 V38', INK, 4) + [[x, 72], [x + 14, 56], [x + 28, 72], [x + 42, 56], [x + 14, 38]].map(function (p) { return ball(p[0], p[1], 6, '#475569'); }).join(''); }
  var figTerp = centred(five(56) + sep(116) + five(134) + five(192), 55);
  var figKinds = centred(leaf(68, 64) + sep(104) + big(134, 74, 'OH', BL, 28) + sep(166) + shape('M184,30 Q198,64 184,98 H196 Q210,64 196,30 Z', '#bef264') + sep(222) + big(260, 74, 'CHO', RD, 28), 29);

  /* learning part 2 */
  var figSteam = centred(steam(58, 64) + steam(76, 64) + sep(94) + leaf(126, 64) + sep(160) + steam(178, 64) + steam(196, 64, OR), 73);
  var figPush = centred(arr(48, 74, 48, BL) + arr(48, 74, 80, OR) + rect(82, 30, 10, 70, '#94a3b8', 2) + sep(112) + rect(140, 26, 14, 54, '#fff', 7) + ball(147, 88, 11, RD) + path('M147,84 V54', RD, 6) + sep(182) + big(240, 74, '<100', INK, 28), 40);
  var figOther = centred(rect(52, 34, 52, 12, '#94a3b8') + path('M78,34 V22', INK, 5) + rect(60, 58, 36, 12, OR) + rect(52, 82, 52, 12, '#94a3b8') + sep(122) + shape('M144,34 V100 H196 V34 Z', '#fef9c3') + ball(162, 80, 8, '#fff') + ball(180, 66, 8, '#fff'), 76);

  /* safe use */
  var figStrong = centred(leaf(62, 50) + leaf(100, 50) + leaf(80, 82) + sep(132) + arr(144, 168, 64, INK) + sep(182) + drop(204, 62, OR), 71);
  var figHigh = card(rect(50, 58, 78, 8, '#b45309', 1) + rect(70, 32, 14, 25, '#86efac', 2) + rect(96, 32, 14, 25, '#86efac', 2) + ball(90, 90, 10, '#fcd9b6') + sep(148) + rect(166, 60, 36, 32, '#fde047', 3) + path('M173,58 V48 Q173,36 184,36 Q195,36 195,48 V58', INK, 5) + sep(220) + tick(252, 62), 126);

  /* questions */
  var figC1 = card(rect(48, 36, 44, 56, '#fff') + sep(108) + rect(124, 36, 44, 56, '#fff') + ball(146, 64, 13, '#fef08a') + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ball(66, 64, 14, '#fde047') + path('M66,40 V32 M66,88 V96 M42,64 H34 M90,64 H98 M49,47 L43,41 M83,47 L89,41 M49,81 L43,87 M83,81 L89,87', ORANGE, 4) + sep(116) + leaf(150, 64) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(orange(70, 64) + sep(106) + rect(132, 26, 14, 54, '#fff', 7) + ball(139, 88, 11, RD) + path('M139,84 V34', RD, 6) + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(leaf(68, 64) + sep(104) + drop(134, 62, OR) + path('M114,90 L154,36', RD, 6) + sep(166) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bottle(66, '#fde68a') + sep(100) + arr(112, 138, 64, INK) + sep(150) + bottle(184, '#a16207') + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(leaf(68, 64) + sep(104) + arr(116, 142, 64, INK) + sep(154) + bottle(188, '#fdba74') + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card([[76, 42], [96, 56], [88, 80], [64, 80], [56, 56]].map(function (p) { return ball(p[0], p[1], 13, '#fda4af'); }).join('') + ball(76, 63, 9, '#fde047') + sep(124) + bottle(158, '#fecdd3') + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(ball(70, 48, 17, '#fcd9b6') + ball(64, 45, 2, INK) + ball(76, 45, 2, INK) + path('M70,66 V96 M54,78 H86', INK, 5) + sep(108) + bottle(142, '#86efac') + sep(176) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M46,100 L118,40', INK, 5) + [[60, 70], [80, 54], [100, 38]].map(function (p) { return ball(p[0], p[1], 8, '#fcd9b6'); }).join('') + sep(136) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bottle(68, '#fdba74') + sep(102) + '<path d="M118,56 H156 L150,100 H124 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + drop(137, 32, OR) + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(leaf(68, 64) + sep(104) + steam(124, 64) + steam(142, 64, OR) + sep(160) + drop(186, 62, OR) + sep(212) + tick(244, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-essential-oil',
    version: 1,
    minutes: 45,
    summary: q('Tinh dầu là chất thơm dễ bay hơi, không tan trong nước. Có nước giúp, nó bay ra ở dưới 100 °C, rồi tách thành lớp riêng.', 'Essential oils are scented, evaporate easily and do not mix with water. With steam they come out below 100 °C, then form a layer.'),
    terms: [q('tinh dầu', 'essential oil'), q('chưng cất lôi cuốn hơi nước', 'steam distillation'), q('terpene', 'terpene'), q('limonene', 'limonene')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-27', title: q('Chưng cất lôi cuốn hơi nước tách tinh dầu bưởi', 'Getting pomelo oil by steam distillation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ao0PwPgDxxY' },
      { kind: 'video', lang: 'en', source: 'Tazeka Aromatherapy', verified: '2026-12-27', title: q('Chưng cất hơi nước hoạt động ra sao (tiếng Anh)', 'How steam distillation works'), url: 'https://www.youtube.com/watch?v=OVQC-6qIq-Y' }
    ],
    steps: {
      hook: {
        scenario: q('Con thổi căng quả bóng bay, rồi bóp gập miếng vỏ cam cho tia nước li ti bắn vào. Vài giây sau, bụp một tiếng, bóng nổ.', 'Blow up a balloon, then fold a piece of orange peel so a fine spray hits it. Seconds later: bang, it bursts.'),
        prompt: q('Cái gì làm bóng nổ?', 'What bursts the balloon?'),
        figure: { svg: figHook, alt: q('Quả cam, quả bóng bay, bóng nổ.', 'An orange, a balloon, a burst.') },
        options: [
          { text: q('Vị chua đốt thủng bóng', 'The sourness burns a hole') },
          { text: q('Dầu trong vỏ làm mềm cao su', 'Oil in the peel softens rubber') },
          { text: q('Tia nước đâm như kim', 'The jet stabs like a needle') }
        ],
        answer: 2,
        reveal: q('Tia bắn ra từ vỏ không phải nước cam mà là tinh dầu, chủ yếu là limonene. Nó giống cao su ở chỗ chỉ gồm carbon và hydrogen, nên ngấm vào và làm cao su mềm đi. Vỏ bóng đang căng, chỗ mềm rách ra liền. Nước cam chua thì nhỏ lên bóng chẳng sao.', 'The spray is not juice but essential oil, mostly limonene. Like rubber it is made of just carbon and hydrogen, so it soaks in and softens the rubber. The skin is stretched tight, so the soft spot tears at once. Sour orange juice on a balloon does nothing.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-essential-oil/scent-lab',
        tasks: [
          { id: 'c11eo-t1', auto: true, text: q('Mở Lấy dầu cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How to get the oil. Get 4 cases right on the first guess.') },
          { id: 'c11eo-t2', auto: true, text: q('Mở Dầu nằm đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the oil goes. Get 4 cases right on the first guess.') },
          { id: 'c11eo-t3', auto: false, text: q('Đưa miếng vỏ cam ra ánh sáng, tìm những chấm trong li ti. Đó là túi dầu. Làm xong thì đánh dấu.', 'Hold a piece of orange peel up to the light and look for tiny clear dots. Those are oil sacs. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mùi thơm ở đâu', 'Where the scent lives'), items: [
              { svg: figSac, alt: q('Quả cam và ba túi dầu trong vỏ.', 'An orange and three oil sacs in its peel.'), text: q('**Tinh dầu** nằm trong những **túi li ti** ở vỏ, lá, hoa. Nó **dễ bay hơi** và **không tan trong nước**.', '**Essential oil** sits in **tiny sacs** in peel, leaves and petals. It **evaporates easily** and **does not mix with water**.') },
              { svg: figTerp, alt: q('Một mảnh năm carbon, rồi hai mảnh ghép.', 'A five-carbon piece, then two joined.'), text: q('Nhiều chất thơm là **terpene**: khung ghép từ các **mảnh 5 carbon**. **Limonene** gồm hai mảnh như vậy.', 'Many scents are **terpenes**: frames built from **5-carbon pieces**. **Limonene** has two of them.') },
              { svg: figKinds, alt: q('Bạc hà có nhóm OH, sả có nhóm CHO.', 'Mint has OH, lemongrass has CHO.'), text: q('Có loại mang thêm **nhóm chức**: bạc hà có **menthol**, một alcohol; sả có **citral**, một aldehyde.', 'Some carry a **functional group**: mint has **menthol**, an alcohol; lemongrass has **citral**, an aldehyde.') }
          ] },
          { type: 'check', question: mc('c11eo-c1', 'explain',
            q('Nhỏ một giọt tinh dầu cam và một giọt dầu ăn lên hai tờ giấy. Hôm sau một tờ sạch trơn, tờ kia còn vết trong. Vì sao?', 'Put a drop of orange oil and a drop of cooking oil on two sheets. Next day one is clean, the other keeps a clear stain. Why?'),
            [
              [q('Tinh dầu ngấm xuống mặt bàn bên dưới', 'The orange oil soaked down into the table'), q('Lót tấm kính dưới giấy thì có khác không?', 'Would a sheet of glass below change it?')],
              [q('Phân tử dầu ăn quá to nên không bay lên được', 'Cooking oil molecules are too big to fly off'), q('Phân tử tinh dầu nhỏ hơn nhiều nên bay hết.', 'Those of orange oil are far smaller, so they left.'), true],
              [q('Dầu ăn nặng mùi nên bám chặt vào giấy hơn', 'Cooking oil smells stronger, so it clings'), q('Hai giọt ấy, giọt nào thơm hơn?', 'Which of the two drops smells more?')],
              [q('Tinh dầu tự biến thành giấy trắng', 'The orange oil turned itself into white paper'), q('Mùi thơm trong phòng từ đâu ra?', 'Then where did the scent in the room come from?')]
            ],
            q('Người ta thử vậy để bắt tinh dầu giả: pha thêm dầu ăn thì giấy còn vết.', 'This is a test for fake oil: if cooking oil was mixed in, the stain stays.'),
            { svg: figC1, alt: q('Một tờ giấy sạch và một tờ còn vết.', 'One clean sheet and one with a stain.') }) },
          { type: 'chain', title: q('Lấy dầu ra', 'Getting the oil out'), items: [
              { svg: figSteam, alt: q('Hơi nước qua lá, ra hơi nước và hơi dầu.', 'Steam through a leaf, out come steam and oil vapour.'), text: q('**Chưng cất lôi cuốn hơi nước**: thổi **hơi nước** qua lá, chất thơm **bay ra theo**.', '**Steam distillation**: blow **steam** through the leaves and the scent **leaves with it**.') },
              { svg: figPush, alt: q('Hai mũi tên cùng đẩy, nhiệt kế, dưới 100.', 'Two arrows push, a thermometer, below 100.'), text: q('Dầu và nước **không tan vào nhau**, nên hai loại hơi **cộng áp suất**. Vì vậy hỗn hợp sôi **dưới 100 °C**.', 'Oil and water **do not mix**, so their vapour **pressures add up**. The mixture boils **below 100 °C**.') },
              { svg: figOther, alt: q('Bàn ép và bình ngâm hoa.', 'A press, and a jar of soaking petals.'), text: q('Vỏ họ cam thì **ép lạnh**. Hoa mong manh thì ngâm **dung môi**, rồi cho dung môi bay đi.', 'Citrus peel is **cold pressed**. Delicate petals soak in a **solvent**, which is then evaporated.') }
          ] },
          { type: 'check', question: mc('c11eo-c2', 'predict',
            q('Bác Tư phơi lá bạc hà ngoài nắng gắt cả tuần rồi mới đem chưng. So với phơi trong bóng râm, lượng dầu ra thế nào?', 'Uncle Tu dries mint in blazing sun for a week before steaming it. Compared with drying in the shade, how much oil comes out?'),
            [
              [q('Nhiều hơn, vì lá khô thì nhẹ đi', 'More, because dry leaves weigh less'), q('Lá nhẹ đi có làm dầu sinh ra thêm không?', 'Does losing weight create oil?')],
              [q('Y như nhau, vì nắng chỉ lấy đi nước', 'The same, because sun takes nothing but water'), q('Đứng cạnh sân phơi, con ngửi thấy gì?', 'What do you smell beside the drying yard?')],
              [q('Ít hơn, vì chất thơm đã bay bớt', 'Less, because some of the scent has gone'), q('Mùi thơm cả sân chính là dầu đang mất.', 'That sweet-smelling yard is oil being lost.'), true],
              [q('Không ra giọt nào, vì lá đã chết', 'Not a drop, because the leaves are dead'), q('Vỏ quế khô vẫn cho dầu mà?', 'Does dry cinnamon bark not give oil?')]
            ],
            q('Vì vậy trà, bạc hà khô, vỏ quế đều phải cất trong hũ kín.', 'That is why tea, dried mint and cinnamon are kept in closed jars.'),
            { svg: figC2, alt: q('Mặt trời và lá bạc hà.', 'The sun and a mint leaf.') }) },
          { type: 'chain', title: q('Dùng cho đúng', 'Using it safely'), items: [
              { svg: figStrong, alt: q('Nhiều lá mới ra một giọt.', 'Many leaves for one drop.'), text: q('Tinh dầu **rất đậm**: cả kg lá mới được vài mL. Đừng **bôi thẳng** lên da, đừng **uống**.', 'It is **very strong**: a kg of leaves gives a few mL. Never put it **neat** on skin, never **drink** it.') },
              { svg: figHigh, alt: q('Chai dầu trên kệ cao, ổ khoá.', 'Bottles on a high shelf, a lock.'), text: q('Dầu gió, khuynh diệp, long não: trẻ nuốt **chút xíu** đã có thể **co giật**. Cất **cao và khoá**.', 'Medicated oil, eucalyptus, camphor: even **a little** swallowed can give a child **fits**. Store **high and locked**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi tinh dầu như một chất. Thật ra mỗi loại là hỗn hợp của hàng chục, có khi hàng trăm chất.', 'Here an essential oil is treated as one substance. Really each is a mix of dozens, even hundreds.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Không tan trong nước, dễ bay: đó là chìa khoá.', 'No mixing with water, easy to evaporate: that is the key.') },
        keyPoints: [
          { svg: figSac, alt: q('Dễ bay hơi, không tan trong nước.', 'Evaporates easily, shuns water.'), text: q('Nằm trong túi li ti của cây.', 'It sits in tiny sacs in plants.') },
          { svg: figPush, alt: q('Có hơi nước thì sôi dưới 100 °C.', 'With steam it boils below 100 °C.'), text: q('Hai loại hơi cộng áp suất.', 'The two vapour pressures add up.') },
          { svg: figHigh, alt: q('Để xa tầm tay trẻ nhỏ.', 'Keep it away from small children.'), text: q('Thiên nhiên vẫn có thể độc.', 'Natural things can still poison.') }
        ],
        links: [
          { lesson: 'c11-separation', note: q('Bài ấy kể ba cách tách chất. Bài này dùng cả ba để lấy mùi thơm: chưng cất, chiết, gạn lớp.', 'That lesson showed ways to separate things. Here distilling, extracting and drawing off layers all serve to catch a scent.') },
          { lesson: 'c11-unsaturated', note: q('Nối đôi dễ phản ứng, nên limonene để hở nắp thì gặp oxygen mà hỏng.', 'Double bonds react easily, so limonene left open meets oxygen and spoils.') }
        ]
      },
      practice: {
        questions: [
          mc('c11eo-p1', 'find-error',
            q('Limonene trong vỏ cam sôi ở 176 °C. Một bạn viết: “Vậy phải đun nồi vỏ cam với nước lên tới 176 °C.” Bạn ấy nhầm ở đâu?', 'Limonene in orange peel boils at 176 °C. A classmate writes: “So the pot of peel and water must reach 176 °C.” Where is the slip?'),
            [
              [q('Tinh dầu không khi nào hoá hơi được', 'The oil can never turn into vapour'), q('Vậy mùi cam tới mũi con bằng cách nào?', 'Then how does the smell reach your nose?')],
              [q('Đó là độ nóng của ngọn lửa, không phải của dầu', 'That is the heat of the flame, not of the oil'), q('Đề bài nói số đó của chất nào?', 'Whose number is it in the question?')],
              [q('Nồi nước chỉ nóng tới 50 °C là cùng', 'A pot of water gets no hotter than 50 °C'), q('Nước sôi ở bao nhiêu độ?', 'At what temperature does water boil?')],
              [q('Có nước cùng bay hơi thì chưa tới 100 °C dầu đã ra', 'With water vapour helping, oil comes out before 100 °C'), q('Hai loại hơi cùng góp sức đẩy.', 'The two vapours push together.'), true]
            ],
            q('Đun khan tới 176 °C thì vỏ cháy khét. Nhờ nước, chất thơm được lấy ra nhẹ nhàng.', 'Heated dry to 176 °C the peel would burn. Water lets the scent out gently.'),
            { svg: figP1, alt: q('Quả cam và nhiệt kế.', 'An orange and a thermometer.') }),
          mc('c11eo-p2', 'what-if',
            q('Nếu một ruộng sả bỗng mất hết tinh dầu thì chuyện gì dễ xảy ra nhất?', 'What if a field of lemongrass suddenly lost all its oil?'),
            [
              [q('Lá sả đổi sang màu đỏ', 'The leaves would turn red'), q('Màu lá do chất nào quyết định?', 'Which substance gives leaves their colour?')],
              [q('Cây ngừng quang hợp ngay', 'The plants would stop photosynthesis at once'), q('Quang hợp cần tinh dầu hay cần diệp lục?', 'Does photosynthesis need oil or chlorophyll?')],
              [q('Sâu bọ kéo tới ăn lá nhiều hơn', 'More insects would come to eat the leaves'), q('Mùi hắc vốn để xua chúng đi.', 'The strong smell is there to keep them off.'), true],
              [q('Rễ cây mọc ngược lên trời', 'The roots would grow up to the sky'), q('Rễ biết hướng xuống nhờ cái gì?', 'What tells roots which way is down?')]
            ],
            q('Cây làm ra chất thơm không phải để con ngửi. Có cây dùng để đuổi sâu, có cây dùng để gọi ong.', 'Plants do not make scent for you. Some use it to drive insects off, others to call bees.'),
            { svg: figP2, alt: q('Lá sả và giọt dầu bị gạch.', 'A leaf and a crossed-out drop of oil.') }),
          mc('c11eo-p3', 'explain',
            q('Chai tinh dầu cam mở nắp cả năm: dầu sẫm lại, đặc hơn, mùi hắc. Vì sao?', 'A bottle of orange oil left open for a year turns dark, thick and harsh. Why?'),
            [
              [q('Vì nước trong không khí làm loãng dầu ra', 'Because water from the air has thinned the oil'), q('Loãng ra thì đặc lên hay lỏng đi?', 'Does thinning make it thicker or runnier?')],
              [q('Vì oxygen phản ứng với nối đôi trong phân tử', 'Because oxygen reacts with its double bonds'), q('Limonene có hai nối đôi, rất dễ bị tấn công.', 'Limonene has two double bonds, easy targets.'), true],
              [q('Vì chai thuỷ tinh tan dần vào trong dầu cam', 'Because the glass bottle slowly dissolves in the oil'), q('Chai có mỏng đi chút nào không?', 'Did the bottle get any thinner?')],
              [q('Vì vi khuẩn ăn hết dầu rồi thải ra chất màu nâu', 'Because germs ate the oil and left brown waste behind'), q('Tinh dầu đậm đặc thì vi khuẩn có sống nổi không?', 'Can germs live in pure essential oil?')]
            ],
            q('Dầu cũ dễ làm da ngứa, đỏ. Vì vậy chai tinh dầu thường màu nâu, nút kín, để chỗ mát.', 'Old oil can make skin itch and redden. So the bottles are brown, tightly shut and kept cool.'),
            { svg: figP3, alt: q('Chai dầu vàng nhạt rồi thành nâu.', 'A pale bottle of oil, then a brown one.') }),
          {
            id: 'c11eo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 100 kg lá sả thì chưng được 400 mL tinh dầu. Muốn có 2400 mL thì cần bao nhiêu kg lá?', 'Each 100 kg of lemongrass gives 400 mL of oil. How many kg of leaves are needed for 2400 mL?'),
            figure: { svg: figP4, alt: q('Lá sả và chai tinh dầu.', 'Lemongrass and a bottle of oil.') },
            answer: 600, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 24, feedback: q('Con chia 2400 cho 100. Một trăm kg cho bao nhiêu mL?', 'You divided 2400 by 100. How many mL does 100 kg give?') },
              { value: 9600, feedback: q('Có 9600 kg lá thì ra tới mấy chục lít dầu. Con thử lại nhé?', '9600 kg of leaves would give dozens of litres. Try again?') }
            ],
            wrongFeedback: q('2400 mL gấp mấy lần 400 mL?', 'How many times 400 mL is 2400 mL?'),
            hint: q('2400 : 400 × 100.', '2400 : 400 × 100.'),
            explain: q('2400 : 400 = 6, nên cần 6 × 100 = 600 kg. Chỉ có 4 mL dầu trong mỗi kg lá.', '2400 : 400 = 6, so 6 × 100 = 600 kg. There are just 4 mL of oil in each kg of leaves.')
          },
          {
            id: 'c11eo-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn lấy tinh dầu sả, người ta làm theo thứ tự nào?', 'In what order is lemongrass oil made?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cắt lá sả thành khúc ngắn', 'Cut the leaves into short pieces') },
              { text: q('Thổi hơi nước qua đống lá', 'Blow steam through the pile') },
              { text: q('Làm lạnh cho hơi đọng thành giọt', 'Cool the vapour into drops') },
              { text: q('Gạn lấy lớp dầu bên trên', 'Draw off the oil on top') }
            ],
            wrongFeedback: q('Muốn có hai lớp thì hơi phải thành gì trước?', 'For two layers, what must the vapour become first?'),
            hint: q('Cắt, thổi, làm lạnh, gạn.', 'Cut, blow, cool, draw off.'),
            explain: q('Phần nước còn lại vẫn thơm nhẹ, người ta bán làm nước hoa hồng, nước hoa bưởi.', 'The water left behind still smells faintly and is sold as rose water or pomelo flower water.')
          },
          mc('c11eo-p6', 'compute',
            q('Làm 1 g tinh dầu hoa hồng cần chừng 4 kg hoa. Một chai 10 g cần chừng bao nhiêu hoa?', 'Making 1 g of rose oil takes about 4 kg of flowers. About how much for a 10 g bottle?'),
            [
              [q('40 kg', '40 kg'), q('4 × 10 = 40 (kg).', '4 × 10 = 40 (kg).'), true],
              [q('14 kg', '14 kg'), q('Mỗi gam đều cần 4 kg, vậy cộng hay nhân?', 'Each gram needs 4 kg: add or multiply?')],
              [q('40 g', '40 g'), q('Con xem lại đơn vị của hoa.', 'Look again at the unit for the flowers.')],
              [q('400 kg', '400 kg'), q('Con đếm lại số 0 giúp nhé?', 'Will you count the zeros again?')]
            ],
            q('Vì vậy tinh dầu hoa hồng thật rất đắt. Chai to mà giá vài chục nghìn đồng thì gần như chắc là hương pha.', 'That is why real rose oil is so dear. A big cheap bottle is almost surely made-up scent.'),
            { svg: figP6, alt: q('Hoa hồng và chai tinh dầu.', 'A rose and a bottle of oil.') })
        ]
      },
      apply: {
        intro: q('Chai dầu khuynh diệp dưới đất, bà cụ đi hội, và ly nước của anh họ.', 'A eucalyptus bottle on the floor, an old lady at a festival, and a cousin’s glass.'),
        questions: [
          mc('c11eo-a1', 'real-world',
            q('Em bé hai tuổi vừa nuốt một ngụm dầu khuynh diệp trong chai để dưới đất. Em ho, miệng nồng mùi dầu. Con làm gì?', 'A two-year-old has just swallowed a mouthful of eucalyptus oil from a bottle on the floor. They cough and smell of oil. What do you do?'),
            [
              [q('Gọi người lớn và 115 ngay, không móc họng, giữ lại chai dầu', 'Call an adult and 115 at once, do not make them vomit, keep the bottle'), q('Nôn dễ làm dầu lọt vào phổi. Chai giúp bác sĩ biết chất gì.', 'Vomiting can send oil into the lungs. The bottle tells doctors what it was.'), true],
              [q('Móc họng cho em nôn ra cho bằng hết, rồi mới gọi người lớn tới', 'Put a finger down the throat until all of it comes up, then find an adult'), q('Dầu đi ngược lên thì có thể lọt vào đâu?', 'On its way back up, where might the oil slip in?')],
              [q('Cho em uống một ly sữa thật đầy rồi dỗ em ngủ một giấc cho khoẻ', 'Give a full glass of milk and settle them down for a good long sleep'), q('Em ngủ thì làm sao con biết em đang lả đi?', 'If they sleep, how would you notice them fading?')],
              [q('Ngồi chờ, chừng nào em co giật mới gọi', 'Sit and wait, and ring if a fit starts'), q('Đợi tới lúc đó thì còn bao nhiêu thời gian?', 'How much time would be left by then?')]
            ],
            q('Nói với 115: em mấy tuổi, nuốt chất gì, chừng bao nhiêu, lúc mấy giờ. Em nào khoẻ re cũng vẫn phải đưa đi khám.', 'Tell 115 the age, what was swallowed, about how much and when. Even a child who seems fine must be checked.'),
            { svg: figA1, alt: q('Em bé và chai dầu màu xanh.', 'A small child and a green bottle of oil.') }),
          mc('c11eo-a2', 'connect',
            q('Bà cụ không tự lên dốc nổi. Đoàn người đi hội tới, bà nhập vào, mỗi người đẩy một chút, thế là bà lên tới nơi. Giống ý nào?', 'An old lady cannot climb the hill alone. A festival crowd comes, she joins in, each gives a little push, and up she goes. Which idea is that like?'),
            [
              [q('Ép vỏ cho túi dầu vỡ', 'Pressing peel to burst the sacs'), q('Có ai bị ép cho vỡ ra không?', 'Was anyone squeezed until they burst?')],
              [q('Mảnh nhỏ ghép thành khung', 'Small pieces joined in a frame'), q('Bà cụ có dính liền với ai không?', 'Is she joined to anyone for good?')],
              [q('Để lâu gặp oxygen thì hỏng', 'Spoiled by oxygen over time'), q('Bà cụ có bị hỏng đi không?', 'Did she spoil on the way?')],
              [q('Dầu đi nhờ hơi nước', 'Oil gets a lift from steam'), q('Một mình thì khó, đi chung thì nhẹ.', 'Hard alone, easy together.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hơi nước không bế phân tử dầu. Hai loại hơi chỉ cùng góp áp suất cho đủ để thoát ra.', 'The picture breaks at one point: steam does not carry oil in its arms. The two vapours just add their pressures until it is enough to escape.'),
            { svg: figA2, alt: q('Ba người đi lên dốc.', 'Three people going uphill.') }),
          {
            id: 'c11eo-a3', type: 'open', kind: 'explain',
            prompt: q('Anh họ khoe: “Tinh dầu trăm phần trăm thiên nhiên, nhỏ vài giọt vào ly nước uống mỗi ngày cho khoẻ.” Con nói gì với anh?', 'Your cousin boasts: “Pure natural essential oil. I drink a few drops in water daily for my health.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai tinh dầu và ly nước.', 'A bottle of oil and a glass of water.') },
            points: [
              q('Thiên nhiên không có nghĩa là an toàn.', 'Natural does not mean safe.'),
              q('Tinh dầu đậm hơn lá tươi rất nhiều lần.', 'The oil is far stronger than fresh leaves.'),
              q('Nó không tan trong nước, giọt dầu dính vào miệng, họng.', 'It does not mix with water, so drops stick to mouth and throat.')
            ],
            model: q('Con nói anh ơi, nấm độc cũng là thiên nhiên mà. Vài giọt này lấy từ cả nắm lá to, đậm hơn trà nhiều lắm. Nó lại không tan trong nước, cứ nổi thành giọt, dính vào họng là rát. Anh thích thì hãm lá bạc hà uống. Muốn dùng như thuốc thì hỏi bác sĩ trước đã.', 'I would say poisonous mushrooms are natural too. Those few drops come from a big handful of leaves, far stronger than tea. They do not mix with water, so they float, stick to your throat and burn. If you like the taste, brew mint leaves. To use it as medicine, ask a doctor first.'),
            explain: q('Tinh dầu cũng dễ cháy, và có loại hại chó mèo. Người đang mang thai, người bị hen cần hỏi bác sĩ trước khi xông.', 'Essential oils also catch fire, and some harm cats and dogs. Pregnant people and those with asthma should ask a doctor before using a diffuser.')
          }
        ],
        mission: q('Làm lại trò vỏ cam và bóng bay. Đeo kính, giơ bóng xa mặt, tránh xa bếp lửa. Nhặt hết mảnh bóng vỡ. Rồi thử với nước cam xem bóng có nổ không.', 'Try the peel and balloon trick. Wear glasses, hold the balloon away from faces, keep far from flames and pick up all the bits. Then try orange juice: does it burst?')
      },
      review: {
        cards: [
          { id: 'c11eo-r1', front: q('Tinh dầu khác dầu ăn ở điểm nào?', 'How does essential oil differ from cooking oil?'), back: q('Phân tử nhỏ hơn nhiều nên bay hơi, không để lại vết.', 'Its molecules are far smaller, so it evaporates and leaves no stain.') },
          { id: 'c11eo-r2', front: q('Terpene ghép từ mảnh mấy carbon?', 'How many carbons are in each terpene piece?'), back: q('Năm carbon.', 'Five.') },
          { id: 'c11eo-r3', front: q('Vì sao có hơi nước thì dầu ra ở dưới 100 °C?', 'Why does steam bring oil out below 100 °C?'), back: q('Hai chất không tan vào nhau, áp suất hơi cộng lại.', 'They do not mix, so their vapour pressures add.') },
          { id: 'c11eo-r4', front: q('Vỏ cam thường lấy dầu bằng cách nào?', 'How is oil usually taken from orange peel?'), back: q('Ép lạnh.', 'By cold pressing.') },
          { id: 'c11eo-r5', front: q('Trẻ nuốt dầu khuynh diệp thì làm gì?', 'A child swallows eucalyptus oil. What do you do?'), back: q('Gọi 115 ngay, không ép nôn.', 'Call 115 at once and do not make them vomit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
