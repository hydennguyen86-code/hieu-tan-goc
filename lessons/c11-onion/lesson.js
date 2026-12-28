/* Lesson: c11-onion — Cắt hành cay mắt: hợp chất sulfur, alliinase, C₃H₆OS (Hoá học 11, sulfur, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-onion/kitchen-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', ON = '#e9d5ff', YE = '#fde047', LG = '#dcfce7', WA = '#7dd3fc', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bulb(x) { return '<path d="M' + x + ',34 Q' + (x + 4) + ',46 ' + (x + 22) + ',54 Q' + (x + 30) + ',84 ' + x + ',92 Q' + (x - 30) + ',84 ' + (x - 22) + ',54 Q' + (x - 4) + ',46 ' + x + ',34 Z" fill="' + ON + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(x, y, c) { return '<path d="M' + (x - 30) + ',' + y + ' Q' + x + ',' + (y - 26) + ' ' + (x + 30) + ',' + y + ' Q' + x + ',' + (y + 26) + ' ' + (x - 30) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y, 8, c || '#a16207'); }
  function knife(x) { return '<path d="M' + x + ',40 H' + (x + 44) + ' V54 H' + (x + 10) + ' Q' + x + ',54 ' + x + ',40 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + rect(x + 44, 40, 20, 9, '#a16207', 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bulb(84) + knife(118) + sep(198) + big(298, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSoil = centred(bulb(92) + path('M80,94 L74,102 M92,96 V104 M104,94 L110,102', '#a16207', 3) + ball(128, 88, 7, YE) + ball(143, 74, 7, YE), 91);
  var figRooms = centred(rect(60, 38, 88, 52, LG, 8) + path('M104,40 V88', INK, 3) + ball(82, 64, 11, YE) + ball(126, 64, 11, '#fca5a5'), 96);
  var figMix = centred(rect(60, 38, 88, 52, LG, 8) + path('M104,30 V46 M104,82 V98', RD, 4) + ball(94, 64, 10, YE) + ball(114, 64, 10, '#fca5a5'), 96);

  /* learning part 2 */
  var figGas = centred(eye(98, 48) + path('M76,96 Q70,88 76,80 M98,98 Q92,90 98,82 M120,96 Q114,88 120,80', OR, 3.5), 102);
  var figNerve = centred(eye(98, 52, '#fca5a5') + path('M82,74 V94 M98,78 V98 M114,74 V94', BL, 5), 102);
  var figMist = centred(rect(62, 80, 84, 12, ON, 4) + path('M104,78 V60', INK, 5) + ball(82, 60, 3.5, WA) + ball(72, 46, 3, WA) + ball(92, 42, 3, WA) + ball(118, 44, 3, WA) + ball(128, 58, 3.5, WA) + ball(138, 42, 3, WA), 96);

  /* learning part 3 */
  var figPan = centred(rect(60, 62, 60, 16, '#475569', 5) + path('M122,68 H150', INK, 6) + path('M76,54 Q70,46 76,38 M92,54 Q86,46 92,38 M108,54 Q102,46 108,38', OR, 3.5), 94);
  var figGarlic = centred('<path d="M92,34 Q96,48 116,60 Q124,86 92,92 Q60,86 68,60 Q88,48 92,34 Z" fill="#fafaf9" stroke="' + INK + '" stroke-width="3"/>' + path('M84,56 Q78,74 86,88 M100,56 Q106,74 98,88', INK, 2.5), 108);

  /* questions */
  var figC1 = card(rect(64, 56, 68, 36, '#cbd5e1', 6) + ball(98, 48, 14, ON) + path('M56,64 H63 M133,64 H142', INK, 5) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figC2 = card(knife(66) + rect(66, 70, 64, 20, ON, 8) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP1 = card(eye(98, 64) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP2 = card(bulb(86) + ball(130, 60, 13, '#fca5a5') + path('M118,48 L142,72 M142,48 L118,72', INK, 4) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP3 = card(ball(78, 58, 5, INK) + path('M78,53 Q66,36 78,30 Q90,36 78,53 M83,58 Q100,48 106,60 Q98,70 83,58 M73,60 Q58,72 52,60 M78,64 V92', INK, 3) + path('M118,48 H146 M118,64 H150 M118,80 H146', BL, 4) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP4 = card(ball(76, 60, 11, '#475569') + ball(98, 72, 11, '#475569') + ball(120, 60, 13, YE) + ball(142, 72, 9, '#fca5a5') + path('M86,65 L88,67', INK, 3) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M76,36 H120 M76,92 H120 M82,38 V46 L98,64 L82,82 V90 M114,38 V46 L98,64 L114,82 V90', INK, 4) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figA1 = card(eye(90, 52, '#fca5a5') + path('M124,92 L112,72', SK, 13) + path('M80,74 V90 M94,76 V92', BL, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,76 L98,60 L142,74', INK, 15) + path('M60,76 L98,60 L142,74', '#86efac', 9) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M72,44 Q96,30 120,44 Q126,82 96,92 Q66,82 72,44 Z" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M72,42 Q58,44 58,66 Q60,78 68,74 Q72,60 76,46 Z M120,42 Q134,44 134,66 Q132,78 124,74 Q120,60 116,46 Z" fill="#92400e" stroke="' + INK + '" stroke-width="2.5"/>' + ball(84, 58, 3, INK) + ball(108, 58, 3, INK) + ball(96, 70, 4.5, INK) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(60, 38, 88, 52, LG, 8) + path('M104,30 V46 M104,82 V98', RD, 4) + ball(94, 64, 10, YE) + ball(114, 64, 10, '#fca5a5'), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-onion',
    version: 1,
    minutes: 45,
    summary: q('Hành để riêng hợp chất sulfur và enzyme. Dao làm vỡ tế bào, hai thứ gặp nhau, tạo khí C₃H₆OS bay lên làm mắt chảy nước.', 'Onions keep a sulfur compound and an enzyme apart. A knife breaks the cells, they meet, and C₃H₆OS gas rises and makes eyes water.'),
    terms: [q('hợp chất sulfur', 'sulfur compound'), q('enzyme alliinase', 'alliinase enzyme'), q('dễ bay hơi', 'volatile'), q('tuyến lệ', 'tear gland')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Một triệu câu hỏi vì sao', verified: '2026-12-27', title: q('Vì sao cắt hành lại cay mắt?', 'Why does cutting onions sting? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bR58gvnI0Tk' },
      { kind: 'video', lang: 'en', source: 'The Comeback Chemist', verified: '2026-12-27', title: q('Vì sao hành làm con chảy nước mắt (tiếng Anh)', 'Why onions make you cry: the chemistry'), url: 'https://www.youtube.com/watch?v=fL8cpL9RKx4' }
    ],
    steps: {
      hook: {
        scenario: q('Củ hành để trên bàn cả tuần, không ai chảy nước mắt. Dao vừa cắt vài nhát, cả bếp cay xè.', 'An onion sits on the table all week and no one sheds a tear. A few cuts with a knife and the whole kitchen is stinging.'),
        prompt: q('Chất cay ở đâu trước khi cắt?', 'Where was the stinging stuff before?'),
        figure: { svg: figHook, alt: q('Củ hành và con dao.', 'An onion and a knife.') },
        options: [
          { text: q('Nằm sẵn trong nước hành', 'Waiting in the juice') },
          { text: q('Dính ở lớp vỏ khô', 'Stuck to the dry skin') },
          { text: q('Chưa có, cắt mới sinh ra', 'It did not exist yet') }
        ],
        answer: 2,
        reveal: q('Trước khi cắt, chất ấy chưa hề có. Hành cất hợp chất sulfur một nơi, enzyme một nơi. Dao làm vỡ tế bào, chúng gặp nhau và tạo ra một chất khí. Khí bay lên mắt, thần kinh báo động, nước mắt chảy ra rửa.', 'Before the cut that stuff did not exist. The onion stores a sulfur compound in one place and an enzyme in another. The knife breaks cells, they meet and make a gas. It drifts to the eyes, nerves sound the alarm and tears wash it off.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-onion/kitchen-lab',
        tasks: [
          { id: 'c11on-t1', auto: true, text: q('Mở Có cay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it sting. Get 4 cases right on the first guess.') },
          { id: 'c11on-t2', auto: true, text: q('Mở Mùi từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the smell starts. Get 4 cases right on the first guess.') },
          { id: 'c11on-t3', auto: false, text: q('Ra bếp ngửi ba thứ trước và sau khi vò hoặc đập: lá chanh, gừng, tỏi. Thứ nào khác nhiều nhất? Kể rồi đánh dấu.', 'In the kitchen, smell three things before and after crushing: a lime leaf, ginger, garlic. Which changes most? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai thứ để riêng', 'Kept apart'), items: [
              { svg: figSoil, alt: q('Rễ hành hút hạt sulfur.', 'Onion roots taking up sulfur.'), text: q('Rễ hành hút **sulfate** từ đất. Cây cất **sulfur** vào một hợp chất **không mùi**.', 'Onion roots take up **sulfate** from soil. The plant stores the **sulfur** in a compound with **no smell**.') },
              { svg: figRooms, alt: q('Hai ngăn trong tế bào.', 'Two compartments in a cell.'), text: q('Trong tế bào, hợp chất ấy ở **một ngăn**, enzyme **alliinase** ở **ngăn khác**. Chưa gặp thì chưa có gì.', 'In the cell it sits in **one compartment** and the enzyme **alliinase** in **another**. Until they meet, nothing happens.') },
              { svg: figMix, alt: q('Vách vỡ, hai thứ trộn lại.', 'The wall breaks and they mix.'), text: q('Dao làm vỡ vách. Alliinase tạo **acid sulfenic**, rồi **enzyme thứ hai** đổi nó thành khí **C₃H₆OS**.', 'A knife breaks the wall. Alliinase makes a **sulfenic acid**, then a **second enzyme** turns it into the gas **C₃H₆OS**.') }
          ] },
          { type: 'check', question: mc('c11on-c1', 'predict',
            q('Luộc nguyên củ hành cho chín tới lõi, để nguội, rồi mới cắt. Mắt con sẽ thế nào?', 'Boil a whole onion right through to the middle, let it cool, then cut it. How will your eyes feel?'),
            [
              [q('Cay hơn cả hành sống', 'Worse than raw'), q('Enzyme là protein. Đun sôi thì nó còn làm việc không?', 'Enzymes are proteins. Do they still work after boiling?')],
              [q('Hầu như không cay: enzyme đã hỏng vì nóng', 'Hardly any sting: heat has ruined the enzyme'), q('Hai chất gặp nhau cũng chẳng có phản ứng.', 'They can meet, but nothing reacts.'), true],
              [q('Cay y như cũ', 'Just the same'), q('Trong hai thứ để riêng, thứ nào sợ nóng?', 'Of the two things kept apart, which hates heat?')],
              [q('Cay muộn hơn chừng một tiếng, vì hơi nóng phải nguội hẳn rồi chất cay mới từ nồi nước chạy ngược vào củ hành', 'It stings about an hour later, as the heat has to fade before the stinging stuff runs back from the water to the onion'), q('Nước luộc có tự chui ngược lại vào củ không?', 'Does cooking water crawl back into the onion?')]
            ],
            q('Chất ban đầu vẫn còn đó. Thiếu enzyme, nó nằm yên, nên hành luộc ngọt và hiền.', 'The starting compound is still there. Without the enzyme it lies idle, so boiled onion is sweet and mild.'),
            { svg: figC1, alt: q('Củ hành trong nồi.', 'An onion in a pot.') }) },
          { type: 'chain', title: q('Từ thớt lên mắt', 'From board to eye'), items: [
              { svg: figGas, alt: q('Khí bay lên mắt.', 'Gas rising to an eye.'), text: q('Khí này **dễ bay hơi**. Nó bay lên và **tan** vào lớp nước mỏng trên mắt.', 'This gas is **volatile**. It drifts up and **dissolves** in the thin film of water on your eye.') },
              { svg: figNerve, alt: q('Mắt chảy nước.', 'An eye watering.'), text: q('**Dây thần kinh** ở giác mạc báo có chất lạ. **Tuyến lệ** tiết nước để rửa trôi.', '**Nerves** in the cornea report an irritant. **Tear glands** release water to rinse it off.') },
              { svg: figMist, alt: q('Giọt li ti bắn lên từ miếng hành.', 'Tiny drops flying off an onion.'), text: q('Năm **2025**, quay phim rất chậm cho thấy nhát cắt còn bắn lên một làn **sương nước hành**.', 'In **2025**, slow-motion film showed that a cut also throws up a fine **mist of onion juice**.') }
          ] },
          { type: 'check', question: mc('c11on-c2', 'explain',
            q('Đầu bếp khuyên: dao thật bén, cắt chậm và êm thì bớt chảy nước mắt. Vì sao?', 'Chefs say a very sharp knife and slow, gentle cuts mean fewer tears. Why?'),
            [
              [q('Dao bén làm hành sợ', 'A sharp knife scares the onion'), q('Củ hành có biết sợ không?', 'Can an onion be scared?')],
              [q('Dao bén thì lạnh hơn', 'A sharp knife is colder'), q('Mài dao có làm nó lạnh đi không?', 'Does sharpening cool a knife?')],
              [q('Ít tế bào bị dập và ít giọt bắn lên hơn', 'Fewer cells are crushed and fewer drops fly up'), q('Dao cùn ép hành phồng lên rồi mới đứt.', 'A blunt knife squeezes before it cuts.'), true],
              [q('Lưỡi dao bén có từ tính rất mạnh, hút hết chất cay vào thép nên chẳng còn chút nào bay lên tới mắt mình cả', 'A sharp blade is strongly magnetic and pulls all the stinging stuff into the steel, so none is left to reach your eyes'), q('Nam châm có hút được nước hành không?', 'Can a magnet pull onion juice?')]
            ],
            q('Dao bén còn an toàn hơn: dao cùn phải ấn mạnh, dễ trượt vào tay. Con nhỏ thì nhờ người lớn cắt.', 'A sharp knife is safer too: a blunt one needs force and slips. Small children should ask an adult to cut.'),
            { svg: figC2, alt: q('Con dao trên miếng hành.', 'A knife above a slice of onion.') }) },
          { type: 'chain', title: q('Vào chảo thì hiền', 'Tamed by the pan'), items: [
              { svg: figPan, alt: q('Chảo nóng bốc hơi.', 'A hot pan steaming.'), text: q('Nóng làm **enzyme hỏng**, khí cay **bay hết**. Vị **ngọt** của đường trong hành lộ ra.', 'Heat **ruins the enzymes** and the gas **drifts off**. The **sweetness** of the onion’s sugar comes through.') },
              { svg: figGarlic, alt: q('Củ tỏi.', 'A head of garlic.'), text: q('**Tỏi** cùng họ, cũng có alliinase. Nó tạo ra **allicin** hăng mũi, nhưng không có khí làm **cay mắt** ấy.', '**Garlic** is a cousin with alliinase too. It makes pungent **allicin**, but not the gas that **stings eyes**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một chất cay. Thật ra hành tạo ra hàng chục chất sulfur khác nhau, mỗi chất góp một chút mùi.', 'We follow one compound. A cut onion really makes dozens of sulfur compounds, each adding a little smell.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tế bào đã vỡ chưa, và enzyme còn làm việc không?', 'Ask: are the cells broken, and does the enzyme still work?') },
        keyPoints: [
          { svg: figRooms, alt: q('Để riêng.', 'Kept apart.'), text: q('Hợp chất sulfur và enzyme ở hai ngăn khác nhau.', 'The sulfur compound and enzyme sit in separate compartments.') },
          { svg: figMix, alt: q('Vỡ thì gặp.', 'Broken, they meet.'), text: q('Tế bào vỡ thì sinh ra khí làm cay mắt.', 'Broken cells make the gas that stings.') },
          { svg: figPan, alt: q('Nóng thì hiền.', 'Heat tames it.'), text: q('Nấu chín làm hỏng enzyme nên hết cay mắt.', 'Cooking ruins the enzymes, so the sting goes.') }
        ],
        links: [
          { lesson: 'c11-sulfur', note: q('Con đã biết sulfur có nhiều số oxi hoá, tạo nhiều hợp chất. Hành dùng nó để làm vũ khí.', 'You know sulfur has many oxidation states and compounds. Onions use it as a weapon.') },
          { lesson: 'c11-functional-groups', note: q('Con đã biết nhóm chức quyết định tính chất. Ở đây nguyên tử S và O làm chất khí này kích thích mắt.', 'You know functional groups set properties. Here the S and O atoms make this gas irritating.') }
        ]
      },
      practice: {
        questions: [
          mc('c11on-p1', 'find-error',
            q('Bạn nói: “Hành làm chảy nước mắt vì nước hành là acid mạnh, bắn vào ăn mòn mắt.” Nhầm ở đâu?', 'A friend says, “Onions make you cry because the juice is a strong acid that splashes in and eats your eyes.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tay cắt hành có bị phỏng như dính acid mạnh không?', 'Do hands burn from onions as from strong acid?')],
              [q('Nước hành là kiềm mạnh', 'The juice is a strong alkali'), q('Kiềm mạnh có ăn sống được không?', 'Could you eat a strong alkali raw?')],
              [q('Hành chỉ ăn mòn mắt của người chưa quen, còn người bán hành lâu năm thì mắt đã mọc thêm một lớp da dày che bên ngoài', 'Onions just eat the eyes of beginners, while people who have sold them for years grow an extra layer of thick skin outside'), q('Mắt mọc thêm lớp da dày thì có nhìn được không?', 'Could an eye with thick skin over it see?')],
              [q('Là một chất khí ít ỏi làm dây thần kinh báo động, mắt không bị ăn mòn', 'It is a trace of gas that alarms the nerves; the eye is not eaten away'), q('Rửa trôi khí đi là mắt hết cay.', 'Once it is washed off, the sting ends.'), true]
            ],
            q('Nước mắt chính là cách mắt tự rửa. Ra chỗ thoáng vài phút là đỡ. Đau kéo dài hay nhìn mờ thì đi khám.', 'Tears are how the eye rinses itself. A few minutes in fresh air is enough. If pain lasts or sight blurs, see a doctor.'),
            { svg: figP1, alt: q('Con mắt.', 'An eye.') }),
          mc('c11on-p2', 'what-if',
            q('Các nhà khoa học tạo giống hành thiếu enzyme thứ hai. Khi cắt, alliinase vẫn làm việc. Củ hành này thế nào?', 'Scientists have made onions that lack the second enzyme. When cut, alliinase still works. What is this onion like?'),
            [
              [q('Cay mắt gấp đôi', 'Twice the tears'), q('Bước tạo ra chất cay mắt còn không?', 'Does the step that makes the stinging gas still happen?')],
              [q('Không có mùi gì', 'No smell at all'), q('Acid sulfenic còn đổi thành chất khác được không?', 'Can the sulfenic acid still turn into something else?')],
              [q('Hầu như không làm chảy nước mắt, mà vẫn thơm mùi hành', 'Hardly any tears, yet it still smells of onion'), q('Chất trung gian rẽ sang tạo các chất thơm khác.', 'The halfway compound turns into other scents.'), true],
              [q('Nó không mọc được, vì cây hành cần làm người ta khóc thì mới có nước mắt để tưới cho rễ lớn lên từng ngày', 'It cannot grow, because an onion needs to make people cry so that there are tears to water its roots each day'), q('Ngoài ruộng hành có ai đứng khóc để tưới không?', 'Does anyone stand in the field crying on the onions?')]
            ],
            q('Vậy là mùi thơm và nước mắt đi theo hai ngả khác nhau, chỉ chung bước đầu.', 'So flavour and tears take two separate roads that share just the first step.'),
            { svg: figP2, alt: q('Củ hành và một enzyme bị gạch.', 'An onion and a crossed-out enzyme.') }),
          mc('c11on-p3', 'explain',
            q('Bật máy hút khói hoặc để quạt thổi ngang mặt thớt thì cắt hành đỡ cay. Vì sao?', 'Running the cooker hood, or a fan blowing across the board, makes onions sting less. Why?'),
            [
              [q('Quạt làm khô củ hành', 'A fan dries the onion'), q('Vài phút quạt có làm khô được củ hành không?', 'Would a few minutes of fan dry an onion?')],
              [q('Gió cuốn khí đi trước khi nó bay tới mắt', 'Moving air sweeps the gas off before it reaches your eyes'), q('Không tới được mắt thì không báo động.', 'If it never arrives there is no alarm.'), true],
              [q('Tiếng quạt làm con quên', 'The noise distracts you'), q('Quạt không kêu thì có bớt cay không?', 'Would a silent fan help?')],
              [q('Gió thổi làm enzyme trong hành bị cóng cứng lại như đá, kể cả khi trời đang nóng ba mươi mấy độ giữa trưa hè', 'Wind freezes the enzyme in the onion as solid as ice, even at midday in summer when it is over thirty degrees outside'), q('Quạt có làm thứ gì đông đá được không?', 'Can a fan freeze anything?')]
            ],
            q('Đừng để quạt thổi từ thớt về phía mặt. Lúc ấy nó đưa khí tới mắt nhanh hơn.', 'Do not let the fan blow from the board towards your face. Then it delivers the gas faster.'),
            { svg: figP3, alt: q('Cánh quạt và luồng gió.', 'A fan and moving air.') }),
          {
            id: 'c11on-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chất làm cay mắt có công thức C₃H₆OS. Cho C = 12, H = 1, O = 16, S = 32. Khối lượng mol là bao nhiêu g/mol?', 'The stinging compound is C₃H₆OS. Take C = 12, H = 1, O = 16, S = 32. What is its molar mass in g/mol?'),
            figure: { svg: figP4, alt: q('Phân tử có một nguyên tử sulfur.', 'A molecule with one sulfur atom.') },
            answer: 90, tolerance: 0, unit: q('g/mol', 'g/mol'),
            commonErrors: [
              { value: 61, feedback: q('Con cộng mỗi thứ một nguyên tử. Nhìn lại chỉ số dưới.', 'You took one atom of each. Look at the subscripts.') },
              { value: 58, feedback: q('Con quên sulfur.', 'You left out sulfur.') }
            ],
            wrongFeedback: q('Có mấy nguyên tử C, mấy nguyên tử H?', 'How many C atoms, how many H?'),
            hint: q('3 nhân 12, cộng 6, cộng 16, cộng 32.', '3 times 12, plus 6, plus 16, plus 32.'),
            explain: q('Phân tử nhẹ nên dễ bay hơi. Nhờ vậy nó mới bay được từ thớt lên mắt.', 'A light molecule evaporates easily. That is how it gets from board to eye.')
          },
          {
            id: 'c11on-p5', type: 'order', kind: 'predict',
            prompt: q('Từ nhát dao tới giọt nước mắt: xếp thứ tự.', 'From cut to tear: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dao làm vỡ tế bào hành', 'The knife breaks onion cells') },
              { text: q('Enzyme gặp hợp chất sulfur', 'The enzyme meets the sulfur compound') },
              { text: q('Khí bay lên, tan vào lớp nước trên mắt', 'Gas rises and dissolves in the film on the eye') },
              { text: q('Thần kinh báo động, tuyến lệ tiết nước', 'Nerves sound the alarm and tears flow') }
            ],
            wrongFeedback: q('Phải vỡ thì mới gặp.', 'They must break before they meet.'),
            hint: q('Vỡ, gặp, bay, báo.', 'Break, meet, rise, alarm.'),
            explain: q('Cả chuỗi chỉ mất chừng nửa phút.', 'The whole chain takes about half a minute.')
          },
          mc('c11on-p6', 'compute',
            q('Giả sử trên thớt có 80 μg khí cay, cứ 2 phút lại bay mất một nửa. Sau 8 phút còn bao nhiêu?', 'Suppose a board holds 80 μg of the stinging gas and half drifts off every 2 minutes. How much is left after 8 minutes?'),
            [
              [q('5 μg', '5 μg'), q('8 phút có bốn lần 2 phút: 80, 40, 20, 10, 5.', '8 minutes hold four halvings: 80, 40, 20, 10, 5.'), true],
              [q('10 μg', '10 μg'), q('Con mới chia đôi ba lần.', 'You halved just three times.')],
              [q('20 μg', '20 μg'), q('Con chia cho 4. Phải chia đôi bốn lần.', 'You divided by 4. Halve four times instead.')],
              [q('40 μg', '40 μg'), q('Đó là sau lần đầu tiên.', 'That is after the first halving.')]
            ],
            q('Vì vậy cắt xong đi ra ngoài một lát rồi quay lại là thấy dễ chịu. Rửa thớt ngay thì còn nhanh hơn.', 'So step out for a while and the kitchen feels fine again. Rinsing the board at once is faster still.'),
            { svg: figP6, alt: q('Đồng hồ cát.', 'An hourglass.') })
        ]
      },
      apply: {
        intro: q('Con dao trong tay em, que phát sáng, và tô cơm của con chó.', 'A knife in small hands, a glow stick, and the dog’s bowl.'),
        questions: [
          mc('c11on-a1', 'real-world',
            q('Em con phụ cắt hành, cay quá, tay còn cầm dao mà nhắm tịt mắt, tay kia đưa lên dụi. Con làm gì?', 'Your sibling is helping to cut onions. Their eyes sting, so they shut them, knife still in one hand, and rub with the other. What do you do?'),
            [
              [q('Bảo em đặt dao xuống, đừng dụi, rửa tay rồi rửa mắt bằng nước sạch', 'Say: put the knife down, do not rub, wash your hands, then rinse your eyes with clean water'), q('Tay đang dính nước hành, dụi vào là cay thêm.', 'Hands wet with onion juice make it worse.'), true],
              [q('Bảo em cứ cắt cho xong thật nhanh trong lúc nhắm mắt, vì nhắm mắt thì khí không vào được nên an toàn hơn', 'Tell them to finish fast with eyes shut, since gas cannot get in while they are closed and that is safer'), q('Nhắm mắt mà cầm dao thì tay có an toàn không?', 'With eyes shut, are the fingers safe from the knife?')],
              [q('Đưa khăn vừa lau thớt', 'Hand over the cloth used on the board'), q('Khăn đó đang thấm thứ gì?', 'What has that cloth soaked up?')],
              [q('Cười em yếu quá', 'Laugh at them'), q('Nước mắt này có phải vì yếu đuối không?', 'Are these tears a sign of weakness?')]
            ],
            q('Nguy hiểm lớn nhất ở đây là con dao, không phải củ hành. Đeo kính bơi khi cắt hành nghe buồn cười mà rất hiệu nghiệm.', 'The real danger here is the knife, not the onion. Swimming goggles look silly but work very well.'),
            { svg: figA1, alt: q('Mắt đỏ và ngón tay đang dụi.', 'A red eye being rubbed.') }),
          mc('c11on-a2', 'connect',
            q('Que phát sáng đang tối. Bẻ một cái, ống thuỷ tinh bên trong gãy, hai chất trộn vào nhau và sáng lên. Giống điều gì?', 'A glow stick is dark. Bend it, a glass tube inside snaps, two liquids mix and it lights up. What in the lesson is this like?'),
            [
              [q('Hơi nước bay khỏi nồi hành', 'Steam leaving a pot of onions'), q('Bay hơi có phải là hai chất gặp nhau không?', 'Is boiling off a case of two things meeting?')],
              [q('Nước mắt rửa mắt', 'Tears rinsing the eye'), q('Rửa là trộn để tạo chất mới hay để cuốn đi?', 'Does rinsing make something new or carry it away?')],
              [q('Rễ hành hút sulfur', 'Roots taking up sulfur'), q('Ở bước đó có vách nào bị vỡ không?', 'Does any wall break at that step?')],
              [q('Hai thứ ở hai ngăn, phá vách ngăn rồi mới phản ứng', 'Two things in two compartments that react once the wall is broken'), q('Để riêng thì yên, trộn là có chuyện.', 'Apart they rest; mixed, they act.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: que sáng do người làm ra. Củ hành tự có cách ấy để sâu bọ cắn vào là chừa.', 'The picture breaks at one point: people designed glow sticks. Onions evolved the trick to put off nibbling insects.'),
            { svg: figA2, alt: q('Que phát sáng bị bẻ cong.', 'A bent glow stick.') }),
          {
            id: 'c11on-a3', type: 'open', kind: 'explain',
            prompt: q('Em con đổ cơm chiên hành còn dư cho chó ăn: “Hành chín rồi, hết cay là hết độc.” Con nói gì với em?', 'Your sibling tips leftover onion fried rice into the dog’s bowl: “The onion is cooked. No sting, no poison.” What do you say?'),
            figure: { svg: figA3, alt: q('Mặt con chó.', 'A dog’s face.') },
            points: [
              q('Chỉ chỗ nhầm: hết cay mắt không có nghĩa hết độc; nấu chín vẫn hại chó mèo.', 'Point out the slip: no sting is not no poison; cooked onion still harms dogs and cats.'),
              q('Nói vì sao: chất sulfur trong hành làm hỏng hồng cầu của chó mèo.', 'Say why: sulfur compounds in onion damage the red blood cells of dogs and cats.'),
              q('Làm ngay: cất tô đi; lỡ ăn rồi thì báo ba mẹ gọi thú y, đừng chờ có dấu hiệu.', 'Act now: take it away; if eaten, tell your parents to ring a vet and do not wait for signs.')
            ],
            model: q('Khoan em, cất tô đó đi! Chín thì mình hết cay mắt thôi, chứ chất trong hành vẫn làm vỡ hồng cầu của chó. Mèo còn yếu hơn nữa. Nó ăn chưa? Ăn rồi thì kêu ba mẹ gọi bác sĩ thú y liền, nhớ nói nó ăn cỡ nào, lúc mấy giờ. Đừng chờ, có khi mấy ngày sau mới thấy nó mệt.', 'Wait, take that bowl away! Cooking just stops the sting in our eyes. What is in onion still breaks up a dog’s red blood cells, and cats are weaker still. Has it eaten any? If so, get Mum or Dad to ring the vet now and say how much and when. Do not wait: signs may take days to show.'),
            explain: q('Tỏi, hẹ, hành lá, bột hành trong đồ ăn vặt cũng vậy. Người ăn hành bình thường thì không sao.', 'The same goes for garlic, chives, spring onions and onion powder in snacks. People eating normal amounts are fine.')
          }
        ],
        mission: q('Nhờ người lớn cắt đôi hai củ hành bằng nhau: một củ để ngoài, một củ ướp lạnh 30 phút. Đứng cách một gang tay, đếm giây tới lúc cay mắt. Đoán trước: củ nào chậm hơn?', 'Ask an adult to halve two equal onions: one kept out, one chilled for 30 minutes. Stand a hand-span away and count the seconds until it stings. Guess first: which is slower?')
      },
      review: {
        cards: [
          { id: 'c11on-r1', front: q('Vì sao hành nguyên không cay mắt?', 'Why does a whole onion not sting?'), back: q('Enzyme và hợp chất sulfur còn ở hai ngăn.', 'Enzyme and sulfur compound are still apart.') },
          { id: 'c11on-r2', front: q('Chất gì làm cay mắt?', 'What stings the eyes?'), back: q('Khí C₃H₆OS, mới sinh ra khi cắt.', 'C₃H₆OS gas, made on cutting.') },
          { id: 'c11on-r3', front: q('Vì sao hành chín hết cay?', 'Why does cooked onion not sting?'), back: q('Nóng làm hỏng enzyme.', 'Heat ruins the enzymes.') },
          { id: 'c11on-r4', front: q('Cay mắt thì làm gì?', 'What if your eyes sting?'), back: q('Đặt dao xuống, đừng dụi, rửa tay, rửa mắt.', 'Knife down, no rubbing, wash hands, rinse eyes.') },
          { id: 'c11on-r5', front: q('Chó mèo ăn hành chín được không?', 'May dogs and cats eat cooked onion?'), back: q('Không, vẫn hại hồng cầu.', 'No, it still harms red blood cells.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
