/* Lesson: b10-tail — Thằn lằn mọc lại đuôi: nguyên phân, biệt hoá, tái sinh (Sinh học 10, phân bào, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-tail/tail-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', LZ = '#86efac', PK = '#fbcfe8', SK = '#bae6fd', BO = '#fef3c7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function liz(x, y) { return path('M' + x + ',' + (y + 5) + ' L' + (x - 5) + ',' + (y + 14) + ' L' + (x - 12) + ',' + (y + 15) + ' M' + (x + 18) + ',' + (y + 5) + ' L' + (x + 23) + ',' + (y + 14) + ' L' + (x + 17) + ',' + (y + 18) + ' M' + x + ',' + (y - 5) + ' L' + (x - 5) + ',' + (y - 14) + ' L' + (x - 12) + ',' + (y - 15) + ' M' + (x + 18) + ',' + (y - 5) + ' L' + (x + 23) + ',' + (y - 14) + ' L' + (x + 17) + ',' + (y - 18), INK, 3.5) + '<path d="M' + (x - 30) + ',' + y + ' Q' + (x - 20) + ',' + (y - 10) + ' ' + (x - 10) + ',' + (y - 5) + ' Q' + (x + 8) + ',' + (y - 11) + ' ' + (x + 30) + ',' + (y - 4) + ' V' + (y + 4) + ' Q' + (x + 8) + ',' + (y + 11) + ' ' + (x - 10) + ',' + (y + 5) + ' Q' + (x - 20) + ',' + (y + 10) + ' ' + (x - 30) + ',' + y + ' Z" fill="' + LZ + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 19, y - 3, 1.5, INK); }
  function tail(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 14) + ' ' + (x + 22) + ',' + y + ' Q' + (x + 32) + ',' + (y + 14) + ' ' + (x + 42) + ',' + y, c || GN, 7); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(liz(84, 62) + tail(124, 62) + sep(184) + ques(292, 84), 126);

  /* learning part 1 */
  var figPlane = centred(rect(58, 48, 26, 28, BO, 4) + rect(90, 48, 26, 28, BO, 4) + rect(122, 48, 26, 28, BO, 4) + path('M103,36 V88', RD, 4), 97);
  var figDrop = centred(liz(84, 62) + tail(124, 62), 89);
  var figSeal = centred(rect(58, 46, 60, 34, LZ, 6) + path('M126,40 V86', RD, 6), 107);

  /* learning part 2 */
  var figBud = centred(rect(58, 46, 46, 34, LZ, 6) + ball(116, 54, 7, PK) + ball(116, 72, 7, PK) + ball(131, 63, 7, PK), 102);
  var figMitosis = centred(ball(66, 62, 11, PK) + path('M82,62 H98 M91,55 L98,62 L91,69', INK, 3) + ball(114, 48, 11, PK) + ball(114, 76, 11, PK), 110);
  var figJobs = centred(rect(60, 34, 84, 14, '#fca5a5', 4) + rect(60, 55, 84, 14, SK, 4) + rect(60, 76, 84, 14, LZ, 4), 98);

  /* learning part 3 */
  var figTube = centred(rect(56, 50, 22, 26, BO, 4) + rect(82, 50, 22, 26, BO, 4) + rect(108, 54, 44, 18, SK, 8), 96);
  var figScar = centred(rect(58, 48, 84, 30, '#fcd9b6', 12) + path('M100,42 V84 M92,50 L108,54 M92,61 L108,65 M92,72 L108,76', RD, 3), 100);

  /* questions */
  var figC1 = card(liz(84, 62) + rect(130, 50, 26, 24, '#fde047', 12) + path('M126,42 L160,82', RD, 4) + sep(178) + ques(289, 84), 126);
  var figC2 = card(ball(76, 48, 8, PK) + ball(94, 48, 8, PK) + ball(76, 66, 8, PK) + ball(94, 66, 8, PK) + ball(76, 84, 8, PK) + ball(94, 84, 8, PK) + path('M126,36 V90', RD, 7) + sep(154) + ques(277, 84), 126);
  var figP1 = card(tail(62, 62) + path('M116,62 H136 M129,55 L136,62 L129,69', INK, 3) + sep(158) + ques(279, 84), 126);
  var figP2 = card(rect(56, 50, 22, 26, BO, 4) + rect(82, 54, 62, 18, SK, 8) + path('M112,34 L112,48 M106,42 L112,48 L118,42', RD, 4) + sep(164) + ques(282, 84), 126);
  var figP3 = card(rect(64, 46, 72, 32, '#fcd9b6', 15) + '<path d="M112,50 H130 Q134,62 130,74 H112 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + sep(158) + ques(279, 84), 126);
  var figP4 = card(ball(72, 62, 10, PK) + ball(116, 62, 26, '#fff') + path('M116,62 V44 M116,62 H130', INK, 4) + sep(164) + ques(282, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 40, 28, 22, LZ, 6) + rect(88, 44, 40, 14, '#d6d3d1', 6) + path('M58,84 H142 M58,76 V92 M79,80 V88 M100,76 V92 M121,80 V88 M142,76 V92', INK, 3) + sep(164) + ques(282, 84), 126);
  var figA1 = card(liz(84, 62) + tail(116, 62) + '<path d="M150,30 L172,44 L166,52 L146,40 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + sep(188) + ques(294, 84), 126);
  var figA2 = card('<path d="M58,66 H112 L102,84 H68 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + path('M84,64 V34 L104,56 H86', INK, 3) + '<path d="M128,72 H156 L150,84 H134 Z" fill="' + BO + '" stroke="' + INK + '" stroke-width="3"/>' + sep(178) + ques(289, 84), 126);
  var figA3 = card(rect(82, 42, 36, 52, '#fef9c3', 6) + rect(90, 30, 20, 12, GY, 2) + path('M92,80 Q96,62 100,72 Q104,82 108,62', GN, 5) + sep(148) + ques(274, 84), 126);
  var figSummary = centred(rect(56, 50, 22, 26, BO, 4) + rect(82, 50, 22, 26, BO, 4) + rect(108, 54, 44, 18, SK, 8), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-tail',
    version: 1,
    minutes: 45,
    summary: q('Thằn lằn tự bỏ đuôi để thoát. Tế bào ở chỗ đứt tụ thành mầm, nguyên phân rồi biệt hoá thành đuôi mới có ống sụn thay cho đốt sống.', 'A lizard drops its tail to escape. Cells at the stump form a bud, divide by mitosis and specialise into a new tail with a cartilage tube, not bones.'),
    terms: [q('tự cắt đuôi', 'autotomy'), q('mầm tái sinh', 'blastema'), q('nguyên phân', 'mitosis'), q('biệt hoá', 'differentiation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lá Lạ 3D', verified: '2026-12-27', title: q('Thằn lằn đứt đuôi có mọc lại như cũ?', 'Does a lizard’s tail grow back the same? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Zxs77m3lAD0' },
      { kind: 'video', lang: 'en', source: 'Mystery Science', verified: '2026-12-27', title: q('Thằn lằn mọc lại đuôi bằng cách nào? (tiếng Anh)', 'How do lizards regrow their tails?'), url: 'https://www.youtube.com/watch?v=rfqiMrNPa2k' }
    ],
    steps: {
      hook: {
        scenario: q('Con mèo vồ trúng đuôi con thạch sùng. Cái đuôi rụng ra, giãy đành đạch. Con thạch sùng chạy mất, và vài tháng sau nó có đuôi mới.', 'A cat pounces on a gecko’s tail. The tail comes off and thrashes about. The gecko runs away, and some months later it has a new tail.'),
        prompt: q('Đuôi mới từ đâu ra?', 'Where does the new tail come from?'),
        figure: { svg: figHook, alt: q('Thằn lằn và khúc đuôi.', 'A lizard and its tail.') },
        options: [
          { text: q('Có đuôi dự phòng gấp sẵn bên trong', 'A spare tail was folded inside') },
          { text: q('Đuôi cũ bò về gắn lại', 'The old tail crawls back') },
          { text: q('Tế bào ở chỗ đứt chia và đổi nghề', 'Cells at the stump divide and specialise') }
        ],
        answer: 2,
        reveal: q('Từ tế bào ở chỗ đứt. Chúng tụ thành một mầm nhỏ, nguyên phân liên tục rồi biệt hoá thành da, cơ và sụn. Đuôi mới khá giống, nhưng không y như cũ.', 'From cells at the stump. They gather in a small bud, keep dividing by mitosis, then specialise into skin, muscle and cartilage. The new tail is similar, but not the same.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-tail/tail-lab',
        tasks: [
          { id: 'b10gk-t1', auto: true, text: q('Mở Mọc lại tới đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much returns. Get 4 cases right on the first guess.') },
          { id: 'b10gk-t2', auto: true, text: q('Mở Đang ở chặng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which stage is it. Get 4 cases right on the first guess.') },
          { id: 'b10gk-t3', auto: false, text: q('Tối nay nhìn thạch sùng quanh đèn, đứng xa thôi. Có con nào đuôi ngắn, khác màu hay có ngấn không? Đó có thể là đuôi mới. Vẽ lại rồi đánh dấu.', 'Tonight, look at geckos near a lamp, from a distance. Does any have a short tail, another colour, or a ring mark? It may be a new one. Draw it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bỏ đuôi để chạy', 'Leaving the tail to run'), items: [
              { svg: figPlane, alt: q('Vạch gãy giữa đốt sống.', 'A break line in a tail bone.'), text: q('Nhiều **đốt sống đuôi** có sẵn một **khe gãy**. Bị nắm, **cơ** co mạnh làm đuôi rời đúng chỗ ấy.', 'Many **tail bones** have a built-in **break line**. When it is grabbed, **muscles** clench and the tail parts right there.') },
              { svg: figDrop, alt: q('Khúc đuôi còn giãy.', 'The tail still thrashes.'), text: q('Khúc đuôi còn **giãy** vài phút, đủ để kẻ thù nhìn theo. Thằn lằn **thoát**.', 'The tail **thrashes** for minutes and holds the hunter’s eye. The lizard **escapes**.') },
              { svg: figSeal, alt: q('Chỗ đứt được bịt lại.', 'The stump is sealed.'), text: q('Mạch máu **co lại** nên ít chảy máu. Nhưng nó mất luôn **mỡ dự trữ** trong đuôi.', 'Blood vessels **tighten**, so it bleeds little. But it loses the **fat stored** in the tail.') }
          ] },
          { type: 'check', question: mc('b10gk-c1', 'predict',
            q('Hai thằn lằn cùng cỡ. Một con vừa mất đuôi, một con còn nguyên. Đồ ăn như nhau. Tháng sau, con mất đuôi thường ra sao?', 'Two lizards of equal size: one has just lost its tail. Both get the same food. A month on, how is the tailless one likely to be?'),
            [
              [q('Lớn nhanh gấp đôi', 'Twice as big'), q('Mọc đuôi tốn hay sinh ra năng lượng?', 'Does growing a tail use energy or make it?')],
              [q('Lớn chậm hơn, vì mất chỗ trữ mỡ lại tốn sức dựng đuôi', 'Behind in growth, having lost its fat store while paying for a new tail'), q('Bữa ăn phải chia cho hai việc.', 'Each meal is split between two jobs.'), true],
              [q('Không khác gì', 'Just the same'), q('Đuôi có chứa gì quý không?', 'Did the tail hold anything of value?')],
              [q('Chết ngay trong ngày, vì đuôi là nơi chứa tim và phổi nên rụng rồi thì không con nào còn sống được nữa', 'Dead within the day, because the heart and lungs sit in the tail and no lizard can go on living once it drops'), q('Con đã thấy thạch sùng cụt đuôi bò trên tường chưa?', 'Have you seen a tailless gecko on a wall?')]
            ],
            q('Vì vậy nó chỉ bỏ đuôi khi thật nguy. Đừng doạ nó chơi.', 'So it gives up its tail just in real danger. Do not scare one for fun.'),
            { svg: figC1, alt: q('Thằn lằn mất kho mỡ.', 'A lizard without its fat store.') }) },
          { type: 'chain', title: q('Dựng lại từ một cái mầm', 'Rebuilding from a bud'), items: [
              { svg: figBud, alt: q('Tế bào tụ ở đầu cụt.', 'Cells gather at the stump.'), text: q('**Da** phủ kín chỗ đứt. Bên dưới, tế bào tụ thành **mầm tái sinh**.', '**Skin** covers the stump. Below it, cells gather into a **regrowth bud**.') },
              { svg: figMitosis, alt: q('Một tế bào thành hai.', 'One cell becomes two.'), text: q('Tế bào mầm **nguyên phân** liên tục. Mỗi tế bào con có **đủ bộ gene** như mẹ.', 'Bud cells keep dividing by **mitosis**. Each daughter has the **full set of genes**.') },
              { svg: figJobs, alt: q('Ba lớp mô mới.', 'Three layers of new tissue.'), text: q('Rồi chúng **biệt hoá**: nhóm thành **cơ**, nhóm thành **sụn**, nhóm thành **da**. Mỗi nhóm mở gene riêng.', 'Then they **differentiate**: some into **muscle**, some **cartilage**, some **skin**. Each group turns on its own genes.') }
          ] },
          { type: 'check', question: mc('b10gk-c2', 'explain',
            q('Tế bào mầm chia rất nhanh, y như khối u. Vậy mà ở đuôi thằn lằn nó ngừng đúng lúc. Vì sao?', 'Bud cells divide very fast, much like a tumour. Yet in a lizard’s tail they stop in time. Why?'),
            [
              [q('Vì hết máu', 'The blood runs out'), q('Đuôi mới có mạch máu không?', 'Does a new tail have vessels?')],
              [q('Vì đuôi nhỏ quá', 'The tail is too small'), q('Khối u có chịu ngừng vì chật không?', 'Does a tumour stop for lack of room?')],
              [q('Vẫn nghe tín hiệu dừng, rồi chuyển sang làm nghề riêng', 'They still obey stop signals, then turn to their own trades'), q('Ung thư là khi tế bào bỏ ngoài tai lệnh dừng.', 'Cancer is when cells ignore the order to stop.'), true],
              [q('Vì thằn lằn biết đếm, thấy đủ dài là nó ngưng ăn để cho các tế bào trong đuôi đói mà không chia được nữa', 'Because lizards can count, and once the tail is long enough they stop eating so that the cells starve and cannot divide'), q('Con vật có ngưng ăn khi đuôi dài đủ không?', 'Does the animal stop eating then?')]
            ],
            q('Hiểu cách nó dừng có thể giúp chữa ung thư. Hiểu cách nó bắt đầu có thể giúp chữa vết thương.', 'Learning how it stops may help with cancer. Learning how it starts may help with wounds.'),
            { svg: figC2, alt: q('Tế bào chia gặp vạch dừng.', 'Dividing cells meet a stop line.') }) },
          { type: 'chain', title: q('Giống mà không y hệt', 'Alike but not the same'), items: [
              { svg: figTube, alt: q('Đốt xương cũ, ống sụn mới.', 'Old bones, new cartilage tube.'), text: q('Đuôi mới có **ống sụn** liền một mạch, **không có đốt sống**. Vảy và màu cũng thường khác.', 'The new tail has one long **cartilage tube**, with **no separate bones**. Scales and colour often differ too.') },
              { svg: figScar, alt: q('Vết thương thành sẹo.', 'A wound turned to scar.'), text: q('Ở **người**, vết thương sâu thường lành thành **sẹo**. Sẹo bịt nhanh, nhưng không dựng lại được bộ phận.', 'In **people**, deep wounds mostly heal as **scars**. A scar seals fast but cannot rebuild a part.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói tế bào mầm như một loại. Thật ra trong mầm có nhiều nhóm, mỗi nhóm hay dựng lại đúng loại mô của mình.', 'We speak of bud cells as one kind. A bud really holds several groups, each tending to rebuild its own tissue.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tế bào ở đây đang chia, đang đổi nghề, hay đang làm sẹo?', 'Ask: are cells here dividing, specialising, or making a scar?') },
        keyPoints: [
          { svg: figPlane, alt: q('Khe gãy.', 'A break line.'), text: q('Đuôi rụng ở khe có sẵn trong đốt sống.', 'Tails part at a line built into the bone.') },
          { svg: figMitosis, alt: q('Chia.', 'Divide.'), text: q('Tế bào mầm nguyên phân để có đủ quân số.', 'Bud cells divide by mitosis to build numbers.') },
          { svg: figJobs, alt: q('Đổi nghề.', 'Specialise.'), text: q('Rồi biệt hoá thành cơ, sụn và da.', 'Then they become muscle, cartilage and skin.') }
        ],
        links: [
          { lesson: 'b10-cell-cycle', note: q('Con đã biết nguyên phân cho hai tế bào giống nhau. Cái mầm dùng đúng cách ấy để tăng quân số.', 'You know mitosis gives two matching cells. The bud uses just that to build its numbers.') },
          { lesson: 'b10-cell-tech', note: q('Con đã biết từ mẩu mô nhỏ nuôi được cả cây. Thằn lằn làm chuyện gần giống vậy, nhưng chỉ cho cái đuôi.', 'You know a scrap of tissue can grow a whole plant. A lizard does something similar, just for its tail.') }
        ]
      },
      practice: {
        questions: [
          mc('b10gk-p1', 'find-error',
            q('Bạn nói: “Khúc đuôi rụng còn ngoe nguẩy, vậy là nó đang sống và sẽ mọc thành con mới.” Nhầm ở đâu?', 'A friend says, “The dropped tail still wriggles, so it is alive and will grow into a new lizard.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Khúc đuôi có miệng để ăn không?', 'Does a tail have a mouth to eat with?')],
              [q('Phải nói là mọc hai con', 'It should say two lizards'), q('Một con còn chưa được, hai con thì sao?', 'If one is impossible, what about two?')],
              [q('Khúc đuôi không hề động đậy, chỉ là gió thổi làm người ta tưởng lầm là nó còn đang ngoe nguẩy trên sàn', 'The tail never moves at all; the wind blows it and people wrongly think it is wriggling on the floor'), q('Trong phòng kín không gió, nó có giãy không?', 'Does it thrash in a closed room?')],
              [q('Nó giãy nhờ thần kinh và năng lượng còn sót, không có não, tim nên hết là thôi', 'It thrashes on leftover nerves and energy; with no brain or heart, it soon ends'), q('Vài phút sau là nằm im.', 'Within minutes it lies still.'), true]
            ],
            q('Giun dẹp planaria thì khác: cắt nhỏ, mỗi mảnh mọc thành con mới. Nó có rất nhiều tế bào gốc.', 'Planarian flatworms are different: each cut piece grows into a new worm. They are packed with stem cells.'),
            { svg: figP1, alt: q('Khúc đuôi rụng.', 'A dropped tail.') }),
          mc('b10gk-p2', 'what-if',
            q('Một con đã mọc đuôi mới. Lần này rắn cắn vào giữa đoạn mới ấy. Đuôi có rụng gọn ngay chỗ đó như lần đầu không?', 'A lizard has regrown its tail. Now a snake bites the middle of the new part. Will the tail drop neatly right there, as it did before?'),
            [
              [q('Có, y như cũ', 'Yes, just as before'), q('Đoạn mới có đốt và khe gãy không?', 'Does the new part have bones with break lines?')],
              [q('Có, còn nhanh hơn', 'Yes, even faster'), q('Tập nhiều có tạo ra khe gãy không?', 'Does practice make a break line?')],
              [q('Khó, phải rụng ở đoạn cũ phía trên', 'Hardly; it must drop higher up, in the old part'), q('Khe gãy chỉ còn ở các đốt sống cũ.', 'Just the old bones still have break lines.'), true],
              [q('Không bao giờ bị cắn được nữa, vì đuôi mới làm bằng một thứ thép sinh học mà răng rắn cắn vào là gãy', 'It can never be bitten again, because the new tail is made of living steel that snaps the teeth of any snake'), q('Sụn cứng hay mềm hơn xương?', 'Is cartilage harder or softer than bone?')]
            ],
            q('Vì vậy mỗi lần rụng, phần đuôi gốc còn lại ngắn dần. Đây không phải phép màu dùng hoài.', 'So with each loss the original part gets shorter. It is not a trick to use for ever.'),
            { svg: figP2, alt: q('Cắn vào đoạn đuôi mới.', 'A bite on the new tail.') }),
          mc('b10gk-p3', 'explain',
            q('Ở trẻ nhỏ, đứt một mẩu chóp ngón tay có khi mọc lại khá đẹp. Đứt cả đốt thì không. Vì sao?', 'In young children, a lost fingertip sometimes grows back rather well. A whole joint does not. Why?'),
            [
              [q('Chóp ngón không có máu', 'The tip has no blood'), q('Đứt chóp ngón có chảy máu không?', 'Does a cut tip bleed?')],
              [q('Gần gốc móng còn tế bào gốc và tín hiệu để dựng lại', 'Near the nail base there are stem cells and signals to rebuild it'), q('Mất luôn gốc móng là mất đội thợ.', 'Lose the nail base and you lose the crew.'), true],
              [q('Vì đốt tay nặng quá', 'A joint is too heavy'), q('Nặng nhẹ có quyết định tế bào chia không?', 'Does weight decide if cells divide?')],
              [q('Vì trẻ em tin là nó sẽ mọc, còn người lớn thì không tin nên tế bào trong tay họ cũng không chịu chia', 'Because children believe that it will grow, while adults do not, and so the cells in their hands refuse to divide'), q('Tế bào có biết con đang nghĩ gì không?', 'Do cells know what you think?')]
            ],
            q('Lỡ đứt ngón: ép chặt cầm máu, tới bệnh viện ngay. Mẩu đứt gói gạc sạch, bỏ túi kín, đặt túi trên đá, đừng để chạm đá.', 'If a finger is cut off, press hard to stop the bleeding and go to hospital at once. Wrap the piece in clean gauze, seal it in a bag and set the bag on ice, never touching the ice.'),
            { svg: figP3, alt: q('Chóp ngón tay và móng.', 'A fingertip and nail.') }),
          {
            id: 'b10gk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào mầm nhân đôi đều đặn, 12 giờ một lần, và mọi tế bào con cũng vậy. Sau 84 giờ, từ nó có bao nhiêu tế bào?', 'A bud cell doubles steadily every 12 hours, and so do all its daughters. After 84 hours, how many cells have come from it?'),
            figure: { svg: figP4, alt: q('Tế bào và đồng hồ.', 'A cell and a clock.') },
            answer: 128, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 7, feedback: q('Đó là số lần nhân đôi.', 'That is how many times it doubled.') },
              { value: 14, feedback: q('Con cộng thêm mỗi lần 2. Ở đây mỗi lần gấp đôi.', 'You added 2 each time. Here it doubles each time.') }
            ],
            wrongFeedback: q('84 giờ có mấy lần nhân đôi?', 'How many doublings fit in 84 hours?'),
            hint: q('7 lần: 2, 4, 8… Cứ gấp đôi tiếp.', '7 times: 2, 4, 8… Keep doubling.'),
            explain: q('Thêm một tuần nữa cùng nhịp ấy là hơn hai triệu tế bào. Vì vậy phải có lệnh dừng.', 'One more week at that pace makes over two million. That is why a stop signal matters.')
          },
          {
            id: 'b10gk-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bị vồ tới lúc có đuôi mới: xếp thứ tự.', 'From the attack to a new tail: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cơ co mạnh, đuôi rời ở khe gãy', 'Muscles clench and the tail parts at a break line') },
              { text: q('Da non phủ kín chỗ đứt', 'New skin covers the wound') },
              { text: q('Tế bào tụ lại và nguyên phân liên tục', 'Cells gather and keep dividing by mitosis') },
              { text: q('Tế bào biệt hoá thành sụn, cơ, da', 'Cells specialise as cartilage, muscle and skin') }
            ],
            wrongFeedback: q('Phải che vết thương trước rồi mới dựng mầm.', 'The wound is covered before a bud forms.'),
            hint: q('Rụng, che, nhân lên, chia nghề.', 'Drop, cover, multiply, specialise.'),
            explain: q('Ở thú, bước hai thường kết thúc bằng sẹo, nên bước ba không tới.', 'In mammals step two usually ends in a scar, so step three never comes.')
          },
          mc('b10gk-p6', 'compute',
            q('Đuôi mới của một con thằn lằn dài thêm 2,5 mm mỗi ngày. Bao lâu thì được 45 mm?', 'A lizard’s new tail gains 2.5 mm a day. How long until it is 45 mm?'),
            [
              [q('18 ngày', '18 days'), q('45 chia 2,5.', '45 divided by 2.5.'), true],
              [q('112,5 ngày', '112.5 days'), q('Con nhân. Mỗi ngày thêm hơn 1 mm thì số ngày phải ít hơn 45.', 'You multiplied. At over 1 mm a day it takes fewer than 45 days.')],
              [q('42,5 ngày', '42.5 days'), q('Con trừ milimét cho milimét mỗi ngày.', 'You took mm per day from mm.')],
              [q('47,5 ngày', '47.5 days'), q('Con cộng hai thứ khác đơn vị.', 'You added two different units.')]
            ],
            q('Số trong bài là giả định. Ngoài đời đuôi mọc nhanh lúc đầu rồi chậm dần, tuỳ loài, tuổi và nhiệt độ.', 'These figures are made up. In life a tail grows fast at first and then slows, depending on species, age and warmth.'),
            { svg: figP6, alt: q('Đuôi mới và cây thước.', 'A new tail and a ruler.') })
        ]
      },
      apply: {
        intro: q('Em họ rượt thạch sùng, con tàu trong bão, và chai rượu ngâm.', 'A cousin chasing a gecko, a ship in a storm, and a bottle of gecko wine.'),
        questions: [
          mc('b10gk-a1', 'real-world',
            q('Em họ con rượt thạch sùng, định nắm đuôi cho rụng để “coi mọc lại”. Con làm gì?', 'Your little cousin chases a house gecko to grab its tail and “watch it grow back”. What do you do?'),
            [
              [q('Cản em, rủ em đứng xa quan sát, lỡ chạm vào thì rửa tay xà phòng', 'Stop them, watch from a distance together, and wash with soap if anyone touched it'), q('Mất đuôi làm nó yếu và khó sống qua mùa thiếu mồi.', 'Losing a tail weakens it and makes lean times harder.'), true],
              [q('Giúp em bắt, vì đuôi nào rụng rồi cũng mọc lại y như cũ nên con vật chẳng mất mát gì, có khi còn thích', 'Help catch it, since any tail returns just as it was, so the animal loses nothing and might even enjoy it'), q('Đuôi mới có giống hệt đuôi cũ không?', 'Is a new tail just like the old one?')],
              [q('Nắm chân thay vì đuôi', 'Grab a leg in place of the tail'), q('Chân thạch sùng có rụng và mọc lại không?', 'Do gecko legs drop and regrow?')],
              [q('Lấy dao cắt cho gọn', 'Cut it neatly with a knife'), q('Vết cắt có trúng khe gãy không?', 'Would a cut hit the break line?')]
            ],
            q('Bò sát hay mang vi khuẩn Salmonella trên mình. Rửa tay trước khi ăn hay dụi mắt.', 'Reptiles often carry Salmonella on their skin. Wash your hands before eating or rubbing your eyes.'),
            { svg: figA1, alt: q('Bàn tay với tới đuôi.', 'A hand reaching for a tail.') }),
          mc('b10gk-a2', 'connect',
            q('Tàu gặp bão. Thuyền trưởng ra lệnh chặt dây, bỏ chiếc xuồng đang kéo theo để tàu thoát, về bến sẽ đóng xuồng khác. Giống điều gì trong bài?', 'A ship is caught in a storm. The captain has the rope cut and leaves the towed boat so the ship escapes; a new boat can be built in port. What is this like?'),
            [
              [q('Tế bào tự biết ngừng chia', 'Cells knowing when to stop'), q('Ví dụ có nói tới chuyện ngừng lại không?', 'Does the story involve stopping?')],
              [q('Đuôi mới bằng sụn', 'A new tail of cartilage'), q('Chiếc xuồng mới có được tả là làm bằng gì không?', 'Are we told what the new boat is made of?')],
              [q('Vết thương thành sẹo', 'A wound turning to scar'), q('Con tàu có bị vá ở đâu không?', 'Is the ship patched anywhere?')],
              [q('Chịu mất một phần để giữ mạng, rồi bù lại sau', 'Giving up a part to save the whole, and making it good later'), q('Cái mất đắt, nhưng mạng còn đắt hơn.', 'The loss is costly, but a life costs more.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xuồng mới do thợ đóng. Đuôi mới do chính tế bào của con vật dựng nên.', 'The picture breaks at one point: builders make the boat. The animal’s own cells make the tail.'),
            { svg: figA2, alt: q('Con tàu và chiếc xuồng.', 'A ship and a towed boat.') }),
          {
            id: 'b10gk-a3', type: 'open', kind: 'explain',
            prompt: q('Có người rao: “Rượu ngâm tắc kè giúp mọc lại răng, lành xương gãy, khỏi đi bệnh viện.” Ông con vừa gãy tay, muốn thử. Con nói gì?', 'A seller claims, “Gecko wine regrows teeth and mends broken bones, no hospital needed.” Your grandfather has just broken his arm and wants to try it. What do you say?'),
            figure: { svg: figA3, alt: q('Chai rượu ngâm.', 'A bottle of gecko wine.') },
            points: [
              q('Nói vì sao không truyền được: tài mọc đuôi nằm trong tế bào sống của nó.', 'Why it cannot pass on: regrowth is the work of the animal’s own live cells.'),
              q('Nêu nguy hiểm: gãy xương không nắn, không bó thì lành lệch, có khi hỏng tay.', 'Name the danger: a break left unset can heal crooked and ruin the arm.'),
              q('Đề nghị: đi bệnh viện chụp X-quang ngay, đừng uống rượu với thuốc đau.', 'Suggest: go for an X-ray now, and do not mix alcohol with painkillers.')
            ],
            model: q('Ông ơi, thạch sùng mọc đuôi được là nhờ tế bào sống của nó chia ra. Ngâm rượu thì tế bào chết hết, uống vô cũng chỉ tiêu hoá thôi. Tay gãy mà không nắn, không bó là lành lệch, sau này khó cầm đồ. Mình đi chụp phim liền nha ông. Đang đau mà uống rượu với thuốc còn hại thêm.', 'Grandpa, a gecko regrows its tail because its own living cells divide. In alcohol those cells are dead, and your stomach would just digest them. A broken arm that is not set can heal crooked and leave you unable to grip. Let us go for an X-ray now. Mixing alcohol with painkillers could do more harm.'),
            explain: q('Xương người vốn tự liền được. Bác sĩ chỉ giữ cho hai đầu xương thẳng để nó liền đúng chỗ.', 'Human bone does heal itself. The doctor holds the ends straight so that it heals in the right place.')
          }
        ],
        mission: q('Cắt ngang một cọng hành lá còn rễ, chừa gốc dài 5 cm, cắm vào ly nước, thay nước mỗi ngày. Đoán trước: một tuần sau nó dài thêm mấy cm? Vạch mốc mỗi sáng. Cây cũng có vùng tế bào chuyên phân chia.', 'Cut across a rooted spring onion, leaving a 5 cm base, and stand it in water, changed daily. Guess first: how many cm will it gain in a week? Mark it each morning. Plants have zones of dividing cells too.')
      },
      review: {
        cards: [
          { id: 'b10gk-r1', front: q('Đuôi thằn lằn rụng ở đâu?', 'Where does a lizard’s tail part?'), back: q('Ở khe gãy có sẵn trong đốt sống.', 'At a break line built into the bone.') },
          { id: 'b10gk-r2', front: q('Mầm tái sinh là gì?', 'What is a regrowth bud?'), back: q('Cục tế bào tụ ở chỗ đứt.', 'A lump of cells at the stump.') },
          { id: 'b10gk-r3', front: q('Tế bào mầm tăng số bằng cách nào?', 'How do bud cells multiply?'), back: q('Nguyên phân.', 'By mitosis.') },
          { id: 'b10gk-r4', front: q('Đuôi mới khác đuôi cũ chỗ nào?', 'How does the new tail differ?'), back: q('Có ống sụn thay cho đốt sống.', 'A cartilage tube in place of bones.') },
          { id: 'b10gk-r5', front: q('Vết thương sâu ở người thường ra sao?', 'What happens to deep human wounds?'), back: q('Lành thành sẹo.', 'They heal as scars.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
