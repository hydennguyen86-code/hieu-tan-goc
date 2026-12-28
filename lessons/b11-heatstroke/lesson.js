/* Lesson: b11-heatstroke — Sốc nhiệt: điều hoà thân nhiệt, mồ hôi, sơ cứu (Sinh học 11, cân bằng nội môi, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-heatstroke/heat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', SK = '#fcd9b6', HOT = '#f87171', AQ = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function sun(x, y) { return ball(x, y, 11, YE) + path('M' + x + ',' + (y - 16) + ' V' + (y - 21) + ' M' + (x + 16) + ',' + y + ' H' + (x + 21) + ' M' + x + ',' + (y + 16) + ' V' + (y + 21) + ' M' + (x - 16) + ',' + y + ' H' + (x - 21), YE, 3.5); }
  function man(x, c) { return ball(x, 46, 10, c) + path('M' + x + ',57 V76 M' + x + ',76 L' + (x - 9) + ',92 M' + x + ',76 L' + (x + 9) + ',92 M' + (x - 12) + ',66 H' + (x + 12), INK, 4); }
  function lying(x, c) { return ball(x, 80, 10, c) + path('M' + (x + 11) + ',82 H' + (x + 34) + ' M' + (x + 34) + ',82 L' + (x + 52) + ',76 M' + (x + 34) + ',82 L' + (x + 52) + ',90', INK, 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 9) + ' Q' + (x + 8) + ',' + (y + 2) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 8) + ',' + (y + 2) + ' ' + x + ',' + (y - 9) + ' Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function therm(x, top, c) { return rect(x, 34, 14, 46, '#fff', 7) + ball(x + 7, 84, 10, c) + path('M' + (x + 7) + ',80 V' + top, c, 6); }
  function brain(x, y) { return '<path d="M' + (x - 22) + ',' + y + ' Q' + (x - 22) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 22) + ',' + (y - 24) + ' ' + (x + 22) + ',' + y + ' Q' + (x + 16) + ',' + (y + 8) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 16) + ',' + (y + 8) + ' ' + (x - 22) + ',' + y + ' Z" fill="#fecdd3" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sun(84, 60) + man(134, HOT) + path('M118,34 L112,28 M150,34 L156,28', RD, 3) + sep(172) + big(286, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSense = centred(brain(84, 66) + ball(84, 68, 5, RD) + therm(124, 60, OR), 99);
  var figVessel = centred(rect(60, 36, 78, 14, SK, 2) + path('M62,64 H136', RD, 5) + path('M62,84 H136', RD, 13) + path('M154,92 V46 M147,54 L154,45 L161,54', OR, 3.5), 91);
  var figSweat = centred(rect(60, 72, 80, 18, SK, 2) + drop(78, 62) + drop(100, 62) + drop(122, 62) + path('M78,46 Q72,40 78,34 M100,46 Q94,40 100,34 M122,46 Q116,40 122,34', BL, 3), 100);

  /* learning part 2 */
  var figTired = centred(man(84, OR) + drop(108, 46) + drop(112, 66) + drop(60, 48), 114);
  var figStroke = centred(therm(64, 42, RD) + lying(100, HOT), 93);
  var figCell = centred(ball(90, 64, 27, '#fecaca') + ball(90, 64, 9, RD) + path('M66,48 L76,54 M112,46 L104,54 M70,84 L78,76', RD, 4), 110);

  /* learning part 3 */
  var figAct = centred(lying(66, HOT) + drop(76, 48) + drop(94, 54) + drop(112, 48) + path('M136,40 V56 M128,48 H144', RD, 5), 99);
  var figPlan = centred(sun(80, 62) + path('M106,42 L132,82', RD, 5) + '<path d="M150,46 H182 L177,90 H155 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>', 80);

  /* questions */
  var figC1 = card(man(80, OR) + drop(112, 44) + drop(126, 58) + drop(110, 70) + drop(128, 84) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figC2 = card(ball(80, 64, 17, '#fff') + path('M65,64 H95', INK, 3) + therm(114, 42, RD) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M66,42 H110 L104,92 H72 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + path('M58,88 L118,40', RD, 5) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card(rect(62, 46, 20, 46, AQ, 4) + rect(90, 46, 20, 46, AQ, 4) + rect(118, 46, 20, 46, AQ, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP3 = card(ball(88, 64, 25, '#fff') + '<path d="M88,52 L99,60 L95,73 H81 L77,60 Z" fill="' + INK + '"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP4 = card(man(80, OR) + drop(112, 62) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(therm(66, 44, RD) + path('M94,64 H116 M109,57 L117,64 L109,71', INK, 3) + therm(126, 62, OR) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M60,82 V66 L76,64 L88,46 H122 L136,64 L150,68 V82 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 84, 8, INK) + ball(130, 84, 8, INK) + ball(106, 57, 6, HOT) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figA2 = card(rect(64, 40, 62, 38, '#e2e8f0', 4) + path('M56,86 H134', INK, 6) + path('M84,52 L96,66 M96,52 L84,66', RD, 4) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card(man(76, OR) + '<path d="M106,42 H160 V66 H128 L116,78 V66 H106 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figSummary = centred(therm(64, 42, RD) + lying(100, HOT), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-heatstroke',
    version: 1,
    minutes: 45,
    summary: q('Cơ thể giữ khoảng 37 °C nhờ mạch da và mồ hôi. Khi thải nhiệt không kịp, thân nhiệt vượt 40 °C, não rối loạn: gọi 115 và làm mát ngay.', 'The body holds about 37 °C with skin vessels and sweat. When it cannot keep up and passes 40 °C, the brain falters: call 115 and cool at once.'),
    terms: [q('điều hoà thân nhiệt', 'temperature regulation'), q('vùng dưới đồi', 'hypothalamus'), q('kiệt sức vì nóng', 'heat exhaustion'), q('sốc nhiệt', 'heatstroke')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Đa Khoa Tâm Anh', verified: '2026-12-27', title: q('Say nắng: dấu hiệu, sơ cứu và cách phòng tránh', 'Heatstroke: signs, first aid and prevention (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UCHbYZjZ4vg' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chuyện gì xảy ra khi bị sốc nhiệt? (tiếng Anh)', 'What happens when you get heat stroke?'), url: 'https://www.youtube.com/watch?v=PpHM4DfPZQU' }
    ],
    steps: {
      hook: {
        scenario: q('Đang đá banh giữa trưa, Nam loạng choạng rồi nói năng lung tung, gọi tên mình cũng sai. Da Nam nóng hầm hập.', 'In a noon football match, Nam staggers and starts talking nonsense, even getting his own name wrong. His skin is burning hot.'),
        prompt: q('Mấy phút đầu, việc nào cứu Nam?', 'In the first minutes, what will save Nam?'),
        figure: { svg: figHook, alt: q('Mặt Trời và một người nóng đỏ.', 'The Sun and an overheated person.') },
        options: [
          { text: q('Cho uống thuốc hạ sốt', 'Give a fever pill') },
          { text: q('Đắp mền cho ra mồ hôi', 'Blankets to bring on sweat') },
          { text: q('Gọi 115 và dội nước, quạt ngay', 'Call 115, pour water and fan at once') }
        ],
        answer: 2,
        reveal: q('Nói lảm nhảm cộng với người nóng rực là sốc nhiệt: não đang bị nóng quá mức. Mỗi phút nóng thêm là thêm tế bào hỏng. Vì vậy phải lấy nhiệt ra ngay tại chỗ bằng nước và gió, trong lúc chờ xe cấp cứu.', 'Nonsense talk plus burning skin means heatstroke: the brain itself is overheating. Each extra minute harms more cells. So take the heat out on the spot with water and moving air while the ambulance is coming.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-heatstroke/heat-lab',
        tasks: [
          { id: 'b11hk-t1', auto: true, text: q('Mở Nặng tới đâu rồi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How bad is it. Get 4 cases right on the first guess.') },
          { id: 'b11hk-t2', auto: true, text: q('Mở Có mát thật không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it really cool. Get 4 cases right on the first guess.') },
          { id: 'b11hk-t3', auto: false, text: q('Hỏi ba nơi con hay tập hoặc chơi: chỗ nào có bóng mát, có nước, và ai là người gọi 115? Kể rồi đánh dấu.', 'Check three places where you train or play: where is there shade, where is water, and who would call 115? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giữ quanh 37 độ', 'Staying near 37 degrees'), items: [
              { svg: figSense, alt: q('Bộ não có điểm đo nhiệt.', 'A heat sensor in the brain.'), text: q('**Vùng dưới đồi** trong não đo nhiệt độ của **máu**. Nó giữ cơ thể quanh **37 °C**, như bộ điều nhiệt.', 'The **hypothalamus** in the brain checks the **blood’s** temperature. It holds the body near **37 °C**, like a thermostat.') },
              { svg: figVessel, alt: q('Mạch máu dưới da nở to.', 'Vessels under the skin widen.'), text: q('Nóng lên, **mạch máu dưới da nở ra**. Máu mang nhiệt từ trong **ra sát da**, nên mặt đỏ.', 'When hot, **vessels under the skin widen**. Blood carries heat from inside **out to the skin**, so the face reddens.') },
              { svg: figSweat, alt: q('Mồ hôi bay hơi trên da.', 'Sweat evaporating from skin.'), text: q('**Mồ hôi bay hơi** kéo theo rất nhiều **nhiệt**. Khi trời nóng hơn da, đây là **đường thải nhiệt duy nhất**.', '**Evaporating sweat** takes much **heat** with it. When the air is hotter than skin, this is the **sole way out**.') }
          ] },
          { type: 'check', question: mc('b11hk-c1', 'predict',
            q('Cùng 34 °C, cùng quãng đường chạy. Hôm nay không khí ẩm sũng và đứng gió. Mồ hôi con sẽ ra sao?', 'The same 34 °C, the same run. Today the air is soaking damp and still. What happens to your sweat?'),
            [
              [q('Không ra mồ hôi nữa', 'You stop sweating'), q('Não vẫn thấy máu nóng hay thôi?', 'Does the brain still sense hot blood?')],
              [q('Chảy ròng ròng mà ít bay hơi, nên người khó mát', 'It runs in streams but hardly evaporates, so you cool poorly'), q('Mồ hôi rơi xuống đất thì không mang nhiệt đi được mấy.', 'Sweat that drips off takes little heat with it.'), true],
              [q('Bay hơi nhanh hơn', 'It evaporates faster'), q('Khăn ướt mau khô lúc trời nồm hay trời hanh?', 'Does a towel dry faster on a damp day or a dry one?')],
              [q('Mồ hôi mát hơn, vì trong không khí có sẵn nhiều nước nên da hút thêm nước vào và tự lạnh xuống như tủ lạnh', 'The sweat is cooler, since the damp air gives plenty of water for skin to soak up and chill itself like a fridge'), q('Da có hút nước từ không khí để làm lạnh không?', 'Does skin draw water from air to cool?')]
            ],
            q('Vì vậy bản tin thời tiết có “nhiệt độ cảm nhận”. Trời nóng vừa mà ẩm có thể nguy hơn trời nóng gắt mà khô.', 'That is why forecasts give a “feels like” figure. A moderately hot but damp day can be riskier than a hotter dry one.'),
            { svg: figC1, alt: q('Người chạy ướt đẫm mồ hôi.', 'A runner dripping with sweat.') }) },
          { type: 'chain', title: q('Khi thải không kịp', 'When cooling falls behind'), items: [
              { svg: figTired, alt: q('Người mệt, vã mồ hôi.', 'A worn-out person, sweating.'), text: q('**Kiệt sức vì nóng**: mệt lả, chóng mặt, buồn nôn, vã mồ hôi, mà vẫn **tỉnh táo**. Phải dừng ngay.', '**Heat exhaustion**: worn out, dizzy, sick, sweating, yet still **clear-headed**. Stop at once.') },
              { svg: figStroke, alt: q('Nhiệt kế lên cao, người nằm.', 'A high thermometer, a person lying down.'), text: q('**Sốc nhiệt**: thân nhiệt vượt **40 °C**, **lú lẫn**, co giật hoặc ngất. Da có thể **khô hoặc vẫn ướt**.', '**Heatstroke**: over **40 °C** with **confusion**, fits or fainting. The skin may be **dry or still wet**.') },
              { svg: figCell, alt: q('Tế bào bị hỏng vì nóng.', 'A cell harmed by heat.'), text: q('Nóng quá, **protein và màng tế bào** hỏng dần. **Não, tim, gan, thận** đều bị hại, tính bằng **phút**.', 'Too much heat ruins **proteins and cell membranes**. **Brain, heart, liver and kidneys** suffer within **minutes**.') }
          ] },
          { type: 'check', question: mc('b11hk-c2', 'explain',
            q('Bạn bị sốc nhiệt. Có người đưa viên thuốc hạ sốt. Vì sao thuốc này không giúp được?', 'Someone has heatstroke. A bystander offers a fever-reducing pill. Why will it not help?'),
            [
              [q('Vì thuốc hết hạn', 'It has expired'), q('Thuốc còn hạn thì có khác không?', 'Would a fresh one differ?')],
              [q('Vì phải uống hai viên', 'It takes two'), q('Nhiều thuốc hơn có quạt mát người không?', 'Do more pills fan the body?')],
              [q('Vì não không hề đòi nóng; nhiệt dồn từ ngoài và từ cơ, thuốc không lấy ra được', 'The brain never asked for heat; it came from outside and from muscle, and a pill cannot take it out'), q('Sốt thì não tự nâng mức đặt. Đây là chuyện khác.', 'In a fever the brain raises its own setting. This is different.'), true],
              [q('Vì viên thuốc gặp cái bụng đang nóng thì sôi lên và bay thành khói hết trước khi kịp ngấm vào trong máu', 'Because the pill meets the hot belly, boils and goes up in smoke before it can soak into the blood'), q('Bụng nóng cỡ đó có làm thứ gì sôi được không?', 'Could a belly that hot boil anything?')]
            ],
            q('Người lú lẫn còn dễ sặc khi nuốt. Lúc này nước, quạt và đá chườm có ích hơn mọi viên thuốc.', 'A confused person may also choke when swallowing. Water, a fan and ice packs beat any pill now.'),
            { svg: figC2, alt: q('Viên thuốc và nhiệt kế lên cao.', 'A pill and a high thermometer.') }) },
          { type: 'chain', title: q('Cứu, và phòng', 'Rescue, and prevention'), items: [
              { svg: figAct, alt: q('Người nằm được dội nước.', 'Water poured on a person lying down.'), text: q('Gọi **115**. Vào bóng mát, cởi bớt áo, **dội nước, quạt**, chườm lạnh cổ, nách, bẹn. **Lú lẫn thì không cho uống**.', 'Call **115**. Shade, loosen clothes, **pour water, fan**, cold packs on neck, armpits, groin. **No drinks if confused**.') },
              { svg: figPlan, alt: q('Tránh nắng trưa, uống nước.', 'Avoid noon sun, drink water.'), text: q('**Tránh tập lúc trưa**, uống nước đều, nghỉ trong mát. **Không bao giờ** để trẻ hay thú nuôi **trong xe đóng kín**.', '**Avoid noon training**, drink regularly, rest in shade. **Never** leave children or pets **in a closed car**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài lấy mốc 40 °C cho dễ nhớ. Thật ra lú lẫn khi trời nóng là đủ để cấp cứu, không cần chờ con số.', 'We use 40 °C as an easy mark. In truth, confusion in the heat is enough to call for help, whatever the number.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: người này còn tỉnh táo không, và nhiệt có đường ra không?', 'Ask: is this person clear-headed, and has the heat a way out?') },
        keyPoints: [
          { svg: figSweat, alt: q('Mồ hôi bay hơi.', 'Evaporating sweat.'), text: q('Mồ hôi phải bay hơi mới làm mát.', 'Sweat must evaporate to cool you.') },
          { svg: figStroke, alt: q('Sốc nhiệt.', 'Heatstroke.'), text: q('Nóng mà lú lẫn: gọi 115 ngay.', 'Hot and confused: call 115 at once.') },
          { svg: figAct, alt: q('Dội nước.', 'Pouring water.'), text: q('Làm mát trước, chở đi sau.', 'Cool first, transport second.') }
        ],
        links: [
          { lesson: 'b11-excretion', note: q('Con đã biết cơ thể giữ môi trường bên trong ổn định. Nhiệt độ là một trong những thứ phải giữ kĩ nhất.', 'You know the body keeps its inside steady. Temperature is one of the things it guards most closely.') },
          { lesson: 'b11-circulation', note: q('Con đã biết máu đi khắp cơ thể. Máu cũng là xe chở nhiệt từ cơ ra da.', 'You know blood goes everywhere. It is also the truck that carries heat from muscle to skin.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hk-p1', 'find-error',
            q('Bạn nói: “Mình chưa khát, nghĩa là chưa thiếu nước.” Nhầm ở đâu?', 'A friend says, “I am not thirsty yet, so I am not short of water.” Where is the slip?'),
            [
              [q('Khát là dấu hiệu dư nước, nên đúng ra lúc nào thấy khát thì phải nhịn uống cho nước trong người bớt đi', 'Thirst is a sign of too much water, so really one should stop drinking when thirsty to let the level fall'), q('Khát mà nhịn thì môi có khô thêm không?', 'If you hold off, do your lips get drier?')],
              [q('Không nhầm', 'There is no slip'), q('Lúc mải chơi con có để ý thấy khát không?', 'Do you notice thirst in the middle of a game?')],
              [q('Khát là do ăn mặn', 'Thirst comes from salty food'), q('Chạy một tiếng không ăn gì thì có khát không?', 'Would an hour’s run without food make you thirsty?')],
              [q('Cảm giác khát tới trễ; lúc khát là đã mất nước rồi', 'Thirst comes late; by then water has already been lost'), q('Nước tiểu vàng sậm cũng là một dấu hiệu.', 'Dark yellow urine is another sign.'), true]
            ],
            q('Đi nắng lâu thì uống từng ngụm đều đều, và nhắc người già, em nhỏ uống, vì họ hay không thấy khát.', 'On long hot outings take regular sips, and remind the old and the very young, who often feel no thirst.'),
            { svg: figP1, alt: q('Ly nước bị gạch.', 'A crossed-out glass.') }),
          mc('b11hk-p2', 'what-if',
            q('Một người chạy đường dài, cứ sợ thiếu nước nên uống liên tục mấy lít nước lã, không ăn gì mặn. Chuyện gì có thể xảy ra?', 'A long-distance runner fears thirst and drinks litre after litre of plain water with nothing salty. What may happen?'),
            [
              [q('Chạy khoẻ hơn hẳn', 'A much stronger run'), q('Bụng óc ách thì chạy khoẻ không?', 'Do you run well with a sloshing belly?')],
              [q('Không sao, thận lọc hết', 'Nothing; the kidneys clear it'), q('Mấy lít trong thời gian ngắn, thận có kịp không?', 'Litres in a short time: can kidneys keep up?')],
              [q('Muối trong máu loãng đi, tế bào não phồng lên, người lú lẫn', 'Blood salt is thinned, brain cells swell, and the runner gets confused'), q('Dấu hiệu dễ nhầm với sốc nhiệt, nên phải vào viện.', 'It looks much like heatstroke, so hospital is needed.'), true],
              [q('Nước dư biến hết thành mồ hôi lạnh nên người ấy có thể chạy mãi mà không bao giờ biết nóng là gì', 'The spare water all turns to cold sweat, so the runner can go on for ever and never know what heat is'), q('Mồ hôi có mang theo muối không?', 'Does sweat carry salt out?')]
            ],
            q('Uống theo nhu cầu là đủ. Vận động trên một tiếng thì thêm chút muối và đường, như nước oresol pha đúng gói.', 'Drink to need. Past an hour of exercise add some salt and sugar, such as rehydration salts mixed as the packet says.'),
            { svg: figP2, alt: q('Ba chai nước.', 'Three bottles of water.') }),
          mc('b11hk-p3', 'explain',
            q('Trước giải bóng mùa hè, đội cho tập ngoài nắng tăng dần trong một hai tuần. Vì sao không tập nặng ngay?', 'Before a summer tournament the team trains in the heat, a little more each day for a week or two. Why not go hard at once?'),
            [
              [q('Để tiết kiệm nước', 'To save water'), q('Người quen nóng ra mồ hôi nhiều hay ít hơn?', 'Do people used to heat sweat more, or less?')],
              [q('Cơ thể cần thời gian để học đổ mồ hôi sớm hơn, nhiều hơn và bớt mặn hơn', 'The body needs time to learn to sweat sooner, sweat more and lose less salt'), q('Tim cũng bơm nhẹ nhàng hơn ở cùng sức chạy.', 'The heart copes more easily with the same run, too.'), true],
              [q('Để da đen bớt nóng', 'So that tanned skin stays cool'), q('Da sẫm hút nắng nhiều hay ít?', 'Does darker skin take in more sun or less?')],
              [q('Vì tập từ từ thì Mặt Trời quen mặt các cầu thủ và sẽ chiếu nhẹ hơn vào sân bóng trong những ngày sau', 'Because in time the Sun gets to know the players and shines more gently on the pitch in the days that follow'), q('Mặt Trời có biết ai đang đá bóng không?', 'Does the Sun know who is playing?')]
            ],
            q('Phần lớn ca sốc nhiệt khi tập rơi vào mấy ngày đầu. Người mới vào đội cần được cho nghỉ nhiều hơn.', 'Most exertional heatstroke strikes in the first few days. Newcomers need extra breaks.'),
            { svg: figP3, alt: q('Trái bóng.', 'A football.') }),
          {
            id: 'b11hk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chạy bộ sinh ra 1200 kJ nhiệt mỗi giờ. Mỗi lít mồ hôi bay hơi mang đi 2400 kJ. Chạy 3 giờ thì cần bay hơi mấy lít để thải hết?', 'Running makes 1200 kJ of heat an hour. Each litre of sweat that evaporates removes 2400 kJ. After 3 hours, how many litres must evaporate to clear it all?'),
            figure: { svg: figP4, alt: q('Người chạy và giọt mồ hôi.', 'A runner and a drop of sweat.') },
            answer: 1.5, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 0.5, feedback: q('Đó mới là một giờ.', 'That is for one hour.') },
              { value: 6, feedback: q('Con chia ngược rồi nhân. Lấy nhiệt chia cho 2400.', 'You divided the wrong way. Divide the heat by 2400.') }
            ],
            wrongFeedback: q('Tính nhiệt của cả ba giờ trước.', 'First find the heat for all three hours.'),
            hint: q('3600 chia cho 2400.', '3600 divided by 2400.'),
            explain: q('Ngoài đời phải đổ nhiều hơn thế, vì một phần mồ hôi rơi xuống đất mà chưa kịp bay hơi.', 'In real life you sweat more than that, since part of it drips off before it can evaporate.')
          },
          {
            id: 'b11hk-p5', type: 'order', kind: 'predict',
            prompt: q('Cơ thể tự làm mát khi chạy: xếp thứ tự.', 'The body cools itself on a run: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cơ làm việc, máu nóng lên', 'Muscles work and warm the blood') },
              { text: q('Vùng dưới đồi nhận ra', 'The hypothalamus notices') },
              { text: q('Mạch da nở, mồ hôi túa ra', 'Skin vessels widen, sweat pours') },
              { text: q('Mồ hôi bay hơi, máu nguội bớt', 'Sweat evaporates, blood cools') }
            ],
            wrongFeedback: q('Não phải nhận ra rồi mới ra lệnh đổ mồ hôi.', 'The brain must notice before it orders sweat.'),
            hint: q('Nóng, nhận ra, đáp lại, nguội.', 'Warm, notice, respond, cool.'),
            explain: q('Đây là vòng điều hoà ngược: máu nguội rồi thì lệnh đổ mồ hôi cũng yếu dần.', 'This is negative feedback: once the blood cools, the order to sweat fades as well.')
          },
          mc('b11hk-p6', 'compute',
            q('Thân nhiệt đang 42 °C. Ngâm nước lạnh hạ được 0,2 °C mỗi phút. Muốn xuống 39 °C thì mất bao lâu?', 'Body temperature is 42 °C. A cold bath lowers it by 0.2 °C a minute. How long does it take to reach 39 °C?'),
            [
              [q('15 phút', '15 minutes'), q('Phải hạ 3 độ, mỗi phút 0,2 độ.', '3 degrees to lose, 0.2 a minute.'), true],
              [q('210 phút', '210 minutes'), q('Con lấy 42 chia 0,2. Đâu cần hạ về không độ.', 'You did 42 ÷ 0.2. There is no need to reach zero.')],
              [q('195 phút', '195 minutes'), q('Con lấy 39 chia 0,2. Hãy tính phần chênh.', 'You did 39 ÷ 0.2. Work with the difference.')],
              [q('0,6 phút', '0.6 minutes'), q('Con nhân phần chênh với 0,2.', 'You multiplied the difference by 0.2.')]
            ],
            q('Từng phút đều đáng giá, nên câu của dân cấp cứu là: làm mát trước, chở đi sau.', 'Every minute counts, hence the rescuers’ rule: cool first, transport second.'),
            { svg: figP6, alt: q('Nhiệt kế hạ xuống.', 'A thermometer going down.') })
        ]
      },
      apply: {
        intro: q('Em bé trong xe đóng kín, máy tính trên nệm, và hai vòng chạy giữa trưa.', 'A child in a closed car, a laptop on a mattress, and two laps at noon.'),
        questions: [
          mc('b11hk-a1', 'real-world',
            q('Trưa nắng ở bãi xe, con thấy một em bé ngủ trong xe hơi đóng kín, tóc ướt đẫm. Không thấy người lớn. Con làm gì?', 'At noon in a car park you see a small child asleep in a locked car, hair soaked. No adult is near. What do you do?'),
            [
              [q('Gọi người lớn gần nhất và 115 ngay, nhờ bảo vệ tìm chủ xe, ở lại canh em', 'Get the nearest adult and call 115 at once, have a guard find the owner, and stay with the child'), q('Trong xe nóng, em nhỏ có thể nguy trong ít phút.', 'In a hot car, a small child can be in danger within minutes.'), true],
              [q('Đi tiếp, vì em đang ngủ ngon chứng tỏ trong xe rất mát, mà đánh thức em dậy thì em sẽ khóc rất to', 'Walk on: a child sleeping so well proves the car is nice and cool, and waking them would cause loud crying'), q('Ngủ hay là lả đi, nhìn từ ngoài con phân biệt được không?', 'Asleep or passed out: can you tell from outside?')],
              [q('Chụp hình đăng lên mạng', 'Post a photo online'), q('Ai thấy tấm hình đó và tới kịp?', 'Who would see it and arrive in time?')],
              [q('Chờ chủ xe mua đồ xong', 'Wait for the owner'), q('Mười lăm phút nữa trong xe sẽ ra sao?', 'What will it be like in there in fifteen minutes?')]
            ],
            q('Hé cửa sổ gần như không giúp gì. Người lớn có thể phải đập kính ở phía xa em bé, theo hướng dẫn của tổng đài.', 'A window left ajar barely helps. An adult may need to break the glass furthest from the child, as the operator directs.'),
            { svg: figA1, alt: q('Xe hơi đóng kín có em bé.', 'A closed car with a child inside.') }),
          mc('b11hk-a2', 'connect',
            q('Để máy tính chạy game nặng trên nệm, nệm bít hết khe gió. Quạt gào lên, rồi máy đứng hình. Giống điều gì trong bài?', 'A laptop runs a heavy game on a mattress that blocks its vents. The fan roars, then the screen freezes. What in the lesson is this like?'),
            [
              [q('Uống nhiều nước lã quá', 'Drinking too much plain water'), q('Máy đang dư thứ gì: nước hay nhiệt?', 'What has the laptop too much of: water or heat?')],
              [q('Sốt vì nhiễm virus', 'A fever from a virus'), q('Có ai cố ý đặt cho máy nóng lên không?', 'Did anything set the laptop to run hot?')],
              [q('Tập quen dần với nắng', 'Getting used to the heat'), q('Máy có mạnh lên sau mỗi lần nóng không?', 'Does it grow stronger each time?')],
              [q('Trời ẩm: đổ mồ hôi hết sức mà nhiệt vẫn dồn, tới lúc não rối loạn', 'A muggy day: sweating flat out while heat builds until the brain falters'), q('Quạt là mồ hôi, tấm nệm là không khí ẩm.', 'The fan is sweat; the mattress is damp air.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy tự tắt để cứu mình. Người bị sốc nhiệt không có nút tắt, phải có người khác giúp.', 'The picture breaks at one point: a laptop shuts down to save itself. A person with heatstroke has no such switch and needs others.'),
            { svg: figA2, alt: q('Máy tính bị nóng.', 'An overheated laptop.') }),
          {
            id: 'b11hk-a3', type: 'open', kind: 'explain',
            prompt: q('Tập thể dục giữa trưa nóng. Bạn con chóng mặt, buồn nôn. Đội trưởng nói: “Ráng thêm hai vòng cho lì.” Con nói gì?', 'Practice at noon in the heat. Your friend feels dizzy and sick. The captain says, “Two more laps, toughen up.” What do you say?'),
            figure: { svg: figA3, alt: q('Bạn đang mệt và lời thúc ép.', 'A tired friend and an order.') },
            points: [
              q('Nói rõ và bình tĩnh: bạn cần dừng ngay.', 'Say it clearly and calmly: this person must stop now.'),
              q('Nêu dấu hiệu: chóng mặt, buồn nôn là kiệt sức vì nóng, chạy thêm có thể thành sốc nhiệt.', 'Name the signs: dizziness and nausea are heat exhaustion; more running may turn it into heatstroke.'),
              q('Làm liền: đưa vào mát, báo thầy cô, không để bạn ngồi một mình.', 'Act: into the shade, tell a teacher, never leave the friend alone.')
            ],
            model: q('Khoan đội trưởng ơi, bạn chóng mặt với buồn nôn rồi, đó là kiệt sức vì nóng, không phải nhát. Chạy nữa là sốc nhiệt, nguy tới tính mạng. Mình dìu bạn vô bóng mát, đội trưởng gọi thầy giùm nha. Cả đội nghỉ uống nước luôn đi, chiều mát mình tập bù.', 'Hold on, Captain. Dizzy and sick means heat exhaustion, not weakness. More running could bring heatstroke, and that can kill. I will help our friend into the shade; please fetch the teacher. Let us all rest and drink, and make up the laps when it is cooler.'),
            explain: q('Nếu bạn bắt đầu nói lảm nhảm hoặc lịm đi: gọi 115, dội nước và quạt ngay, không cho uống gì.', 'If your friend starts talking nonsense or goes limp: call 115, pour on water and fan at once, and give nothing to drink.')
          }
        ],
        mission: q('Lấy hai nhiệt kế thường, quấn một cái bằng khăn giấy ướt, một cái khăn giấy khô, đặt trước quạt. Sau 10 phút đọc hai số. Cái nào thấp hơn, mấy độ? Giờ bọc cái ướt trong bao ni lông rồi làm lại. Còn chênh nhiều không, vì sao?', 'Wrap one room thermometer in wet tissue and one in dry, and set both before a fan. After 10 minutes read both. Which is lower, and by how much? Now seal the wet one in a plastic bag and repeat. Is the gap still big, and why?')
      },
      review: {
        cards: [
          { id: 'b11hk-r1', front: q('Mồ hôi làm mát bằng cách nào?', 'How does sweat cool you?'), back: q('Bay hơi và mang nhiệt đi.', 'It evaporates and carries heat away.') },
          { id: 'b11hk-r2', front: q('Dấu hiệu nào cho biết đã thành sốc nhiệt?', 'What sign shows it is heatstroke?'), back: q('Nóng mà lú lẫn, co giật hoặc ngất.', 'Hot, with confusion, fits or fainting.') },
          { id: 'b11hk-r3', front: q('Việc đầu tiên khi gặp người sốc nhiệt?', 'What comes first in heatstroke?'), back: q('Gọi 115 và làm mát ngay tại chỗ.', 'Call 115 and cool them on the spot.') },
          { id: 'b11hk-r4', front: q('Vì sao thuốc hạ sốt không giúp?', 'Why do fever pills not help?'), back: q('Não không nâng mức đặt; nhiệt dồn từ ngoài và từ cơ.', 'The brain did not raise its setting; the heat came from outside and muscle.') },
          { id: 'b11hk-r5', front: q('Khi nào không được cho uống nước?', 'When should you give no drink?'), back: q('Khi người đó lú lẫn hoặc ngất.', 'When the person is confused or passed out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
