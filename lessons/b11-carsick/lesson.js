/* Lesson: b11-carsick — Tai trong, thăng bằng và say tàu xe (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-carsick/eyes-ears'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#64748b';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ring(x, y, r, c, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + (k || 5) + '"/>'; }
  function eye(x, y) { return '<path d="M' + (x - 20) + ',' + y + ' Q' + x + ',' + (y - 20) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 20) + ' ' + (x - 20) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="' + BL + '"/>'; }
  function ear(x, y) { return path('M' + (x - 4) + ',' + (y + 20) + ' Q' + (x - 16) + ',' + (y - 4) + ' ' + (x - 9) + ',' + (y - 13) + ' Q' + x + ',' + (y - 24) + ' ' + (x + 11) + ',' + (y - 12) + ' Q' + (x + 14) + ',' + (y + 2) + ' ' + (x + 2) + ',' + (y + 9) + ' Q' + x + ',' + (y + 20) + ' ' + (x - 4) + ',' + (y + 20), OR, 4); }
  function car(x) { return '<path d="M' + x + ',80 V66 L' + (x + 12) + ',64 L' + (x + 22) + ',50 H' + (x + 46) + ' L' + (x + 56) + ',64 L' + (x + 66) + ',68 V80 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 16, 82, 8, '#334155') + ball(x + 50, 82, 8, '#334155'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(car(58) + sep(146) + big(273, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRings = centred(ring(74, 50, 14, BL) + ring(108, 50, 14, GN) + ring(91, 78, 14, OR), 109);
  var figStones = centred(rect(58, 66, 60, 20, '#fbcfe8', 8) + '<circle cx="70" cy="56" r="4" fill="' + INK + '"/><circle cx="82" cy="54" r="4" fill="' + INK + '"/><circle cx="94" cy="56" r="4" fill="' + INK + '"/><circle cx="106" cy="54" r="4" fill="' + INK + '"/>', 112);
  var figJoin = centred(eye(78, 48) + ear(74, 82) + path('M104,48 L124,60 M98,84 L124,70', INK, 3) + ball(142, 64, 14, '#fbcfe8'), 93);

  /* learning part 2 */
  var figClash = centred(eye(78, 64) + ear(150, 64) + path('M110,48 L104,62 H116 L108,80', RD, 4), 90);
  var figSick = centred(ball(84, 62, 25, '#bbf7d0') + path('M74,56 H78 M90,56 H94 M74,76 Q84,68 94,76', INK, 3) + '<path d="M118,44 Q126,54 118,60 Q110,54 118,44 Z" fill="#38bdf8"/>', 110);
  var figDriver = centred(ring(84, 64, 25, INK, 6) + path('M62,64 H106 M84,64 V88', INK, 5), 116);

  /* learning part 3 */
  var figGetUsed = centred('<path d="M58,66 H118 L106,84 H70 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + path('M88,66 V36 L106,58 H88', INK, 3) + path('M56,94 Q66,88 76,94 Q86,100 96,94 Q106,88 118,94', BL, 3), 113);
  var figGoggles = centred(ball(86, 66, 25, '#fed7aa') + rect(66, 52, 40, 17, '#334155', 5), 114);

  /* questions */
  var figC1 = card(rect(66, 58, 40, 9, '#60a5fa', 3) + rect(98, 34, 8, 26, '#60a5fa', 3) + path('M86,67 V82 M70,92 L86,82 L102,92', INK, 4) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figC2 = card(ball(76, 56, 14, '#fed7aa') + path('M56,88 Q66,82 76,88 Q86,94 96,88 Q106,82 116,88', BL, 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP1 = card(ball(84, 64, 24, '#fde68a') + path('M72,64 Q78,54 84,64 Q90,74 96,64', INK, 4) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP2 = card(ear(76, 64) + path('M56,40 L98,90', RD, 4) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP3 = card(ball(86, 62, 24, '#fff') + rect(72, 52, 28, 18, '#93c5fd', 7) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP4 = card('<path d="M58,62 H128 L114,86 H72 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + rect(78, 44, 30, 16, '#fff', 2) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(eye(82, 48) + rect(62, 72, 40, 22, '#fff', 2) + path('M68,80 H96 M68,87 H88', INK, 2) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 40, 70, 40, '#fbbf24', 6) + rect(66, 48, 14, 14, '#e0f2fe', 2) + rect(86, 48, 14, 14, '#e0f2fe', 2) + rect(106, 48, 14, 14, '#e0f2fe', 2) + ball(74, 84, 7, '#334155') + ball(112, 84, 7, '#334155') + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA2 = card(ball(80, 62, 22, '#fff') + path('M80,48 V62 H92', INK, 3) + rect(116, 42, 26, 42, '#fff', 5) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA3 = card(ball(74, 48, 10, '#fed7aa') + rect(63, 62, 22, 32, '#ddd6fe', 7) + rect(100, 66, 30, 14, '#fff', 7) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figSummary = centred(eye(78, 64) + ear(150, 64) + path('M110,48 L104,62 H116 L108,80', RD, 4), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-carsick',
    version: 1,
    minutes: 45,
    summary: q('Tai trong báo đang chuyển động, mắt nhìn trang sách lại báo đứng yên. Não nhận hai tin trái nhau nên nôn nao. Nhìn ra xa cho hai tin khớp lại.', 'The inner ear reports motion while eyes on a page report stillness. The brain gets clashing news and turns queasy. Look far ahead so they agree.'),
    terms: [q('tiền đình', 'vestibular system'), q('ống bán khuyên', 'semicircular canals'), q('sỏi tai', 'otoliths'), q('thăng bằng', 'balance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-27', title: q('Vì sao bị say xe? Ai dễ say?', 'Why do people get car sick, and who does? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dYuF67ol4WA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Bí ẩn của chứng say tàu xe (tiếng Anh)', 'The mystery of motion sickness'), url: 'https://www.youtube.com/watch?v=gKhE3CMz7Sk' }
    ],
    steps: {
      hook: {
        scenario: q('Xe chạy đường đèo quanh co. Ba lái xe. Con ngồi ghế sau, cúi đọc truyện tranh. Cả hai ngồi chung một chiếc xe.', 'The car winds up a mountain road. Dad is driving. You sit in the back, bent over a comic. Both of you ride in the same car.'),
        prompt: q('Ai dễ nôn nao hơn, vì sao?', 'Who is likelier to feel sick, and why?'),
        figure: { svg: figHook, alt: q('Chiếc xe trên đường đèo.', 'A car on a mountain road.') },
        options: [
          { text: q('Ba, vì lái xe mệt hơn ngồi chơi', 'Dad, since driving is more tiring than sitting') },
          { text: q('Hai người như nhau, vì xe xóc như nhau', 'Both alike, as the car shakes them the same') },
          { text: q('Con, vì mắt con đang nhìn trang sách', 'You, because your eyes are on a page') }
        ],
        answer: 2,
        reveal: q('Xe lắc hai người gần như nhau. Khác ở chỗ mắt nhìn đi đâu. Ba nhìn con đường, thấy khúc cua trước khi xe nghiêng. Con nhìn trang sách nằm yên, trong khi người con bị kéo qua kéo lại. Chính cặp tin trái nhau ấy làm con nôn nao, chứ không phải tại xe xóc.', 'The car shakes both nearly alike. What differs is where the eyes look. Dad watches the road and sees each bend before the car leans. You watch a page that stays still while your body is pulled to and fro. That pair of clashing messages makes you queasy, not the shaking itself.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-carsick/eyes-ears',
        tasks: [
          { id: 'b11tz-t1', auto: true, text: q('Mở Ai báo chuyện này. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part reports it. Get 4 cases right on the first guess.') },
          { id: 'b11tz-t2', auto: true, text: q('Mở Mắt với tai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Eyes against ears. Get 4 cases right on the first guess.') },
          { id: 'b11tz-t3', auto: false, text: q('Đứng một chân cạnh tường, mở mắt, đếm giây. Làm lại, nhắm mắt, có người lớn đứng cạnh. Lần nào lâu hơn? Kể rồi đánh dấu.', 'Stand on one leg by a wall with your eyes open and count seconds. Repeat with eyes shut, an adult beside you. Which lasts longer? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tai không chỉ để nghe', 'Ears are not just for hearing'), items: [
              { svg: figRings, alt: q('Ba ống vòng.', 'Three rings.'), text: q('Trong tai có **ba ống vòng** chứa nước. Đầu quay, **nước ì lại**, đẩy lông cảm biến: đó là **ống bán khuyên**.', 'Inside the ear are **three rings** of fluid. When the head turns, the **fluid lags** and bends sensing hairs: the **semicircular canals**.') },
              { svg: figStones, alt: q('Hạt đá nhỏ trên lớp gel.', 'Tiny stones on a gel.'), text: q('Cạnh đó là **sỏi tai**: hạt đá vôi li ti trên lớp gel. **Nghiêng đầu** hay **tăng tốc** thì chúng trượt.', 'Beside them are **otoliths**: minute chalky stones on a gel. **Tilting** or **speeding up** makes them slide.') },
              { svg: figJoin, alt: q('Mắt và tai cùng báo về não.', 'Eye and ear both reporting to the brain.'), text: q('Não ghép tin từ **tai trong**, **mắt** và **bắp thịt** để biết mình **đang ở tư thế nào**.', 'The brain joins news from the **inner ear**, **eyes** and **muscles** to know **how you are placed**.') }
          ] },
          { type: 'check', question: mc('b11tz-c1', 'predict',
            q('Ngồi ghế xoay, bạn quay con mười vòng rồi giữ ghế đứng im. Con thấy gì?', 'On an office chair a friend spins you ten times, then holds it still. What do you notice?'),
            [
              [q('Mọi thứ đứng yên ngay lập tức, vì ghế đã dừng thì tai cũng dừng báo cùng một lúc', 'Everything is still at once, since the ears stop reporting the moment the chair does'), q('Con xoay thử rồi nhìn vào một chỗ xem sao?', 'Try it, then stare at one spot. Is it still?')],
              [q('Căn phòng như vẫn đang quay', 'The room seems to go on spinning'), q('Nước trong tai chưa kịp dừng.', 'The fluid in your ears has not stopped yet.'), true],
              [q('Tai không nghe được nữa', 'You cannot hear'), q('Lúc chóng mặt con còn nghe bạn cười không?', 'Can you still hear your friend laugh?')],
              [q('Người nhẹ đi, vì quay mười vòng đã làm mất bớt một phần sức nặng của cơ thể', 'You are lighter, because ten turns have taken away some of your body’s weight'), q('Đứng lên cân thì số có đổi không?', 'Would the scales show a change?')]
            ],
            q('Giống khuấy ly nước rồi nhấc muỗng ra: nước còn xoay thêm một lúc. Chơi thì chọn chỗ trống, dừng rồi ngồi yên cho hết chóng mặt.', 'Like stirring a glass and lifting out the spoon: the water swirls on. Play in a clear space and stay seated until it passes.'),
            { svg: figC1, alt: q('Ghế xoay.', 'An office chair.') }) },
          { type: 'chain', title: q('Khi hai tin trái nhau', 'When the news clashes'), items: [
              { svg: figClash, alt: q('Mắt và tai mâu thuẫn.', 'Eye and ear in conflict.'), text: q('Đọc sách trên xe: mắt báo **đứng yên**, tai trong báo **đang chạy**. Não **so không khớp**.', 'Reading in a car: the eyes report **stillness**, the inner ear reports **motion**. The brain finds **no match**.') },
              { svg: figSick, alt: q('Mặt xanh, toát mồ hôi.', 'A green, sweating face.'), text: q('Nó phản ứng bằng **ngáp, toát mồ hôi, buồn nôn**. Vì sao lại là buồn nôn thì khoa học **còn tranh cãi**.', 'It responds with **yawning, sweating and nausea**. Why nausea of all things is **still debated**.') },
              { svg: figDriver, alt: q('Vô lăng.', 'A steering wheel.'), text: q('**Người lái** ít say vì biết trước xe sắp rẽ. Não **đoán được** thì lời báo của tai không còn lạ.', '**Drivers** are rarely sick because they know the turn is coming. When the brain **can predict**, the ear’s report is no surprise.') }
          ] },
          { type: 'check', question: mc('b11tz-c2', 'explain',
            q('Đi tàu, con bắt đầu nôn nao. Người trên tàu bảo: “Ra boong, nhìn đường chân trời đi.” Để làm gì?', 'On a boat you begin to feel queasy. The crew say, “Come on deck and look at the horizon.” What for?'),
            [
              [q('Để quên cơn đói', 'To forget being hungry'), q('Nôn nao lúc này có phải do đói không?', 'Is this queasiness from hunger?')],
              [q('Để tàu bớt lắc', 'To make the boat rock less'), q('Con nhìn đi đâu thì sóng có nhỏ lại không?', 'Do waves shrink when you look away?')],
              [q('Để mắt cũng thấy tàu đang lắc như tai thấy', 'So the eyes see the rocking that the ears feel'), q('Hai bên báo giống nhau thì não yên tâm.', 'When both agree, the brain settles.'), true],
              [q('Để gió biển thổi khô hết nước ở trong tai, tai khô rồi thì sẽ hết chóng mặt', 'So the sea wind dries up all the fluid inside the ears, which then ends the dizziness'), q('Nước ấy nằm sâu trong xương, gió có tới không?', 'It lies deep in bone. Can wind reach it?')]
            ],
            q('Gió mát cũng dễ chịu. Nhớ mặc áo phao, bám chắc tay vịn và đi cùng người lớn.', 'The fresh air is pleasant too. Wear a life jacket, hold the rail, and go with an adult.'),
            { svg: figC2, alt: q('Người trên sóng.', 'Someone on the waves.') }) },
          { type: 'chain', title: q('Não học được', 'The brain can learn'), items: [
              { svg: figGetUsed, alt: q('Thuyền trên sóng.', 'A boat on waves.'), text: q('Vài ngày trên biển, **não quen dần**. Lên bờ lại thấy **đất như đang lắc**, một lúc mới hết.', 'After days at sea **the brain adapts**. Back ashore, the **ground seems to sway** for a while.') },
              { svg: figGoggles, alt: q('Người đeo kính thực tế ảo.', 'Someone in a headset.'), text: q('**Kính thực tế ảo** gây say theo chiều ngược lại: mắt **thấy lao đi**, tai báo **ngồi yên**. Mệt thì **tháo ra nghỉ**.', 'A **headset** does it the other way round: eyes **see rushing**, ears report **sitting still**. Feeling off? **Take it off and rest**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hai tin trái nhau là cách giải thích được nhiều người theo nhất. Có nhóm cho rằng cơ thể mất vững mới là gốc.', 'Clashing news is the most widely held explanation. Some researchers think losing steady posture is the root.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: mắt đang nói gì, tai trong đang nói gì?', 'Ask: what are the eyes saying, and what is the inner ear saying?') },
        keyPoints: [
          { svg: figRings, alt: q('Ba ống vòng.', 'Three rings.'), text: q('Tai trong cảm nhận quay, nghiêng, tăng tốc.', 'The inner ear senses turning, tilting and speeding up.') },
          { svg: figClash, alt: q('Mắt và tai trái nhau.', 'Eye and ear clash.'), text: q('Mắt và tai báo trái nhau thì nôn nao.', 'Clashing eyes and ears make you queasy.') },
          { svg: figDriver, alt: q('Vô lăng.', 'A steering wheel.'), text: q('Nhìn ra xa phía trước thì đỡ say.', 'Looking far ahead helps.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết cảm biến báo tin về não qua dây thần kinh. Bài này xem chuyện gì xảy ra khi hai dòng tin không khớp.', 'You know sensors report to the brain along nerves. This lesson sees what happens when two streams disagree.') }
        ]
      },
      practice: {
        questions: [
          mc('b11tz-p1', 'find-error',
            q('Bạn con khuyên: “Say xe là do bụng yếu. Ăn thật no trước khi đi cho chắc bụng là hết.” Nhầm ở đâu?', 'Your friend advises: “Car sickness comes from a weak stomach. Eat until you are stuffed first.” Where is the slip?'),
            [
              [q('Phải nhịn đói cả ngày hôm trước thì bụng mới khoẻ lên và chịu được xe lắc', 'You must fast the whole day before, so the stomach grows strong and can take the shaking'), q('Đói lả thì đi đường xa có dễ chịu không?', 'Would a long ride feel good while starving?')],
              [q('Không nhầm, bụng no thì khó nôn', 'No slip: a full stomach is hard to empty'), q('Con nhớ lần nào ăn no rồi chạy nhảy chưa?', 'Ever run about after a huge meal?')],
              [q('Say xe là do lạnh bụng', 'It comes from a cold belly'), q('Mùa hè nóng có ai say xe không?', 'Does nobody get sick in summer?')],
              [q('Rắc rối bắt đầu ở đầu, bụng chỉ chịu trận', 'The trouble starts in the head; the belly just suffers'), q('Người bụng khoẻ vẫn say như thường.', 'People with strong stomachs get sick too.'), true]
            ],
            q('Trước khi đi nên ăn nhẹ, tránh món nhiều dầu mỡ. No quá hay đói quá đều dễ nôn hơn.', 'Eat something light beforehand and skip greasy food. Too full or too empty both make it easier to be sick.'),
            { svg: figP1, alt: q('Cái bụng nôn nao.', 'A queasy belly.') }),
          mc('b11tz-p2', 'what-if',
            q('Có người mất hẳn chức năng của tai trong ở cả hai bên. Họ lên tàu gặp sóng lớn thì sao?', 'Some people have lost all function of both inner ears. What happens to them on a ship in heavy seas?'),
            [
              [q('Họ say nặng gấp đôi', 'They are twice as sick'), q('Tai không báo gì thì còn cãi nhau với mắt không?', 'With silent ears, is there still an argument?')],
              [q('Họ say như mọi người', 'They are as sick as anyone'), q('Ở họ còn thiếu tín hiệu nào?', 'Which message is missing in them?')],
              [q('Họ hầu như không say', 'They are hardly ever sick'), q('Không có lời báo thứ hai thì không có cãi nhau.', 'Without the second report there is no quarrel.'), true],
              [q('Họ chỉ say lúc trời tối vì lúc ấy mắt cũng không còn thấy gì ở chung quanh nữa', 'They are sick just in the dark, since then the eyes can see nothing around them either'), q('Tối thì mắt có nói ngược lại điều gì không?', 'In the dark, do the eyes contradict anything?')]
            ],
            q('Nhờ những người ấy mà khoa học biết tai trong là mắt xích bắt buộc. Đổi lại, họ rất khó giữ thăng bằng trong bóng tối.', 'They showed science that the inner ear is a necessary link. The price is that they balance very poorly in the dark.'),
            { svg: figP2, alt: q('Tai trong không hoạt động.', 'An inner ear that does not work.') }),
          mc('b11tz-p3', 'explain',
            q('Phi hành gia khoẻ mạnh, đã tập nhiều năm, vậy mà mấy ngày đầu trên trạm vũ trụ nhiều người vẫn nôn nao. Vì sao?', 'Astronauts are fit and train for years, yet many feel queasy in their first days on a space station. Why?'),
            [
              [q('Vì trạm bay nhanh quá nên gió từ bên ngoài lọt vào làm họ chóng mặt cả ngày', 'Because the station flies so fast that wind from outside gets in and makes them dizzy all day'), q('Ngoài trạm có không khí để thành gió không?', 'Is there air outside to make a wind?')],
              [q('Vì hạt đá trong tai không còn đè xuống như ở nhà', 'Because the ear’s tiny stones no longer press down as at home'), q('Tai mất chỗ dựa “bên dưới”, còn mắt vẫn thấy sàn.', 'The ears lose “down”, while the eyes still see a floor.'), true],
              [q('Vì họ nhớ nhà', 'Because they are homesick'), q('Vì sao vài ngày sau lại hết?', 'Why would it pass in a few days?')],
              [q('Vì thức ăn ở đó nguội', 'Because the food there is cold'), q('Ăn cơm nguội ở nhà có chóng mặt không?', 'Does cold rice make you dizzy?')]
            ],
            q('Chừng vài ngày thì não học cách bỏ qua lời báo ấy. Về tới Trái Đất, não lại phải học lại từ đầu.', 'In a few days the brain learns to ignore that report. Back on Earth, it has to learn all over again.'),
            { svg: figP3, alt: q('Mũ phi hành gia.', 'An astronaut’s helmet.') }),
          {
            id: 'b11tz-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một chuyến tàu có 120 khách, 45 người say. Khu giữa tàu có 60 khách, chỉ 12 người say. Ở phần còn lại, bao nhiêu phần trăm khách bị say?', 'Suppose a ship has 120 passengers and 45 are sick. Of the 60 in the middle, just 12 are sick. What percentage of the others are sick?'),
            figure: { svg: figP4, alt: q('Con tàu.', 'A ship.') },
            answer: 55, tolerance: 0, unit: q('phần trăm', 'percent'),
            commonErrors: [
              { value: 37.5, feedback: q('Đó là tính cả tàu. Đề hỏi nhóm nào?', 'That is for the whole ship. Which group is asked about?') },
              { value: 20, feedback: q('Đó là khu giữa tàu. Còn những người khác?', 'That is the middle. What about the others?') }
            ],
            wrongFeedback: q('Phần còn lại có mấy khách, mấy người say?', 'How many are in the rest, and how many of them are sick?'),
            hint: q('Còn 60 khách, 45 − 12 = 33 người say.', '60 people are left, and 45 − 12 = 33 are sick.'),
            explain: q('33 : 60 = 0,55, tức 55 phần trăm. Tàu lắc như cái bập bênh: ở giữa nhấp nhô ít hơn hai đầu. Say sóng thì xin ngồi giữa.', '33 ÷ 60 = 0.55, that is 55 percent. A ship rocks like a seesaw: the middle moves least. If you get seasick, ask to sit there.')
          },
          {
            id: 'b11tz-p5', type: 'order', kind: 'predict',
            prompt: q('Bên trong ống vòng của tai, chuyện gì xảy ra khi con xoay tròn rồi dừng? Xếp thứ tự.', 'Inside the ear’s rings, what happens as you spin and then stop? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đầu bắt đầu quay, nước trong ống còn ì lại', 'The head starts to turn while the fluid lags') },
              { text: q('Quay một lúc, nước chạy theo kịp đầu', 'After a while the fluid catches up with the head') },
              { text: q('Đầu dừng, nước vẫn chạy tiếp', 'The head stops but the fluid runs on') },
              { text: q('Nước đứng lại, hết chóng mặt', 'The fluid settles and the dizziness ends') }
            ],
            wrongFeedback: q('Nước luôn đi sau cái đầu một nhịp.', 'The fluid is always one beat behind the head.'),
            hint: q('Ì lại, theo kịp, chạy quá, đứng lại.', 'Lag, catch up, overrun, settle.'),
            explain: q('Người múa ba lê giữ mắt nhìn một điểm rồi quay phắt đầu thật nhanh. Đầu đỡ quay đều nên đỡ chóng mặt.', 'Ballet dancers fix their eyes on one spot and whip the head round. The head does not turn steadily, so they get less dizzy.')
          },
          mc('b11tz-p6', 'compute',
            q('Con vừa quay đầu vừa đọc chữ. Đầu quay 80 độ mỗi giây, trong 0,5 giây. Để chữ khỏi nhoè, mắt phải quay ngược lại bao nhiêu độ?', 'You read while turning your head at 80 degrees a second for 0.5 seconds. To keep the words sharp, how many degrees must your eyes turn the other way?'),
            [
              [q('40 độ', '40 degrees'), q('Đầu quay bao nhiêu, mắt bù đúng bấy nhiêu.', 'The eyes make up exactly what the head turned.'), true],
              [q('160 độ', '160 degrees'), q('Con chia cho 0,5. Nửa giây thì quay ít hơn hay nhiều hơn?', 'You divided by 0.5. Is half a second less turning, or more?')],
              [q('80 độ', '80 degrees'), q('Đó là quay trong cả một giây.', 'That is for a whole second.')],
              [q('85 độ', '85 degrees'), q('Con cộng hai số khác loại rồi.', 'You added two different kinds of number.')]
            ],
            q('Tai trong ra lệnh thẳng cho mắt, nhanh hơn con kịp nghĩ. Thử đi: lắc đầu thì vẫn đọc được, lắc quyển sách thì chữ nhoè.', 'The inner ear steers the eyes directly, faster than thought. Try it: shake your head and you can still read; shake the book and it blurs.'),
            { svg: figP6, alt: q('Mắt đọc chữ.', 'An eye reading.') })
        ]
      },
      apply: {
        intro: q('Bạn say xe, hai cái đồng hồ, và bà sắp đi đường xa.', 'A carsick friend, two clocks, and Grandma’s long ride.'),
        questions: [
          mc('b11tz-a1', 'real-world',
            q('Trên xe đi dã ngoại, bạn bên cạnh tự nhiên im lặng, mặt tái, toát mồ hôi, ngáp liên tục. Con làm gì?', 'On a school trip your neighbour goes quiet and pale, sweats and keeps yawning. What do you do?'),
            [
              [q('Báo thầy cô, đổi bạn lên ghế trước, đưa sẵn cái túi', 'Tell the teacher, move them to the front, hand over a bag'), q('Đó là dấu hiệu sắp nôn, giúp sớm thì đỡ.', 'These are signs before vomiting; early help works best.'), true],
              [q('Mở phim trên điện thoại cho bạn xem, vì đang vui thì sẽ quên mất cơn khó chịu', 'Play them a film on your phone, since having fun makes people forget they feel bad'), q('Nhìn màn hình thì mắt thấy xe chạy hay đứng?', 'With a screen, do the eyes see any motion?')],
              [q('Cho bạn ăn thật nhiều bánh ngọt', 'Give them lots of cake'), q('Bụng đang nôn nao có cần thêm bánh không?', 'Does a queasy belly want cake?')],
              [q('Chọc cho bạn cười to lên', 'Tease them until they laugh'), q('Bạn đang mệt, chọc thì bạn thấy sao?', 'How would teasing feel to them?')]
            ],
            q('Mở hé cửa sổ cho thoáng, bảo bạn dựa đầu yên vào ghế, nhìn ra xa phía trước. Nôn xong thì súc miệng, uống từng ngụm nước nhỏ.', 'Let in some air, have them rest the head against the seat and look far ahead. After vomiting, rinse and take small sips of water.'),
            { svg: figA1, alt: q('Xe đi dã ngoại.', 'A school trip bus.') }),
          mc('b11tz-a2', 'connect',
            q('Đồng hồ treo tường chỉ 7 giờ, điện thoại lại chỉ 9 giờ. Con đứng ngẩn ra, không biết nên đi học hay chưa. Giống điều gì trong bài?', 'The wall clock says 7, the phone says 9. You stand there, unsure whether to leave for school. What in the lesson is this like?'),
            [
              [q('Hạt đá trượt trên lớp gel', 'Stones sliding on the gel'), q('Ở đây có vật nào trượt không?', 'Is anything sliding here?')],
              [q('Thuỷ thủ quen dần với sóng', 'Sailors getting used to waves'), q('Con đã quen với hai cái đồng hồ lệch chưa?', 'Are you used to the mismatch yet?')],
              [q('Nước trong ống còn xoay', 'Fluid still swirling in a ring'), q('Kim đồng hồ có chạy quá đà không?', 'Did the clock hands overrun?')],
              [q('Não nhận hai lời báo ngược nhau, không biết tin bên nào', 'The brain gets two opposite reports and cannot tell which to trust'), q('Hai nguồn tin, một việc, hai đáp án.', 'Two sources, one matter, two answers.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con có thể gọi hỏi giờ người khác. Não thì không hỏi được ai, nó cứ rối cho tới khi hai bên khớp lại.', 'The picture breaks at one point: you can ask someone the time. The brain has nobody to ask, and stays muddled until the two agree.'),
            { svg: figA2, alt: q('Hai đồng hồ khác giờ.', 'Two clocks that disagree.') }),
          {
            id: 'b11tz-a3', type: 'open', kind: 'explain',
            prompt: q('Bà sợ say xe, định nhịn ăn và uống gấp đôi thuốc chống say cho chắc. Con nói gì với bà?', 'Grandma dreads car sickness. She plans to eat nothing and take a double dose of tablets to be safe. What do you say?'),
            figure: { svg: figA3, alt: q('Bà và viên thuốc.', 'Grandma and a tablet.') },
            points: [
              q('Thương bà: say xe khổ thật.', 'Show you care: car sickness is miserable.'),
              q('Can bà: uống đúng liều, hỏi dược sĩ.', 'Stop her: the right dose, and ask a pharmacist.'),
              q('Bày cách: ngồi trước, nhìn xa, ăn nhẹ.', 'Suggest the front seat, looking far, a light meal.')
            ],
            model: q('Con biết say xe khổ lắm. Mà bà đừng uống gấp đôi nha, thuốc này dễ làm bà lơ mơ, té ngã đó. Mình ra hỏi cô dược sĩ, bà đang uống thuốc huyết áp thì nói luôn cho cô biết. Bà ăn chén cháo nhẹ, ngồi ghế trước, nhìn đường xa. Con ngồi sau nói chuyện với bà.', 'I know how miserable it is. But please do not double the dose: these tablets can make you drowsy, and you might fall. Let us ask the pharmacist and mention your blood pressure pills. Have some light porridge, sit in front and look far down the road. I will chat with you from behind.'),
            explain: q('Đang ngồi yên mà bỗng chóng mặt dữ dội, méo miệng, yếu tay chân hay nói khó thì đó không phải say xe: gọi 115 ngay.', 'Sudden severe dizziness while sitting still, with a drooping face, weak limbs or slurred speech is not car sickness: call 115 at once.')
          }
        ],
        mission: q('Lần tới đi xe, ghi lại ai ngồi đâu, nhìn gì, có nôn nao không, từ phút thứ mấy. Đổi chỗ, đổi chỗ nhìn ở lượt về. Có khác không? Nhà con rút ra mẹo gì?', 'On your next ride, note who sits where, what they look at, whether they feel sick and from which minute. Swap seats and views on the way back. Any difference? What tip did your family find?')
      },
      review: {
        cards: [
          { id: 'b11tz-r1', front: q('Ống bán khuyên cảm nhận gì?', 'What do the semicircular canals sense?'), back: q('Đầu quay, nhờ nước ì lại.', 'The head turning, by lagging fluid.') },
          { id: 'b11tz-r2', front: q('Sỏi tai cảm nhận gì?', 'What do otoliths sense?'), back: q('Nghiêng đầu và tăng, giảm tốc.', 'Tilting, speeding up and slowing.') },
          { id: 'b11tz-r3', front: q('Vì sao đọc sách trên xe dễ say?', 'Why does reading in a car make you sick?'), back: q('Mắt báo yên, tai trong báo chạy.', 'Eyes say still, inner ear says moving.') },
          { id: 'b11tz-r4', front: q('Vì sao tài xế ít say?', 'Why are drivers rarely sick?'), back: q('Họ biết trước xe sắp rẽ.', 'They know the turn is coming.') },
          { id: 'b11tz-r5', front: q('Bắt đầu nôn nao thì làm gì?', 'What helps when queasiness starts?'), back: q('Cất sách, nhìn xa phía trước, hít gió mát.', 'Put the book away, look far ahead, get fresh air.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
