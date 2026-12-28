/* Lesson: c12-patina — Lớp gỉ xanh trên đồng: oxide, muối đồng base, lớp bảo vệ (Hoá học 12, kim loại, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-patina/coat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', CU = '#f97316', BR = '#7c4a2d', BK = '#3f2a20', PA = '#5eead4';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function plate(c) { return rect(60, 66, 88, 30, CU, 2) + rect(60, 54, 88, 13, c, 2); }
  function rain(x, y) { return path('M' + x + ',' + y + ' L' + (x - 5) + ',' + (y + 14), BL, 4); }
  function statue(x, c) { return '<path d="M' + (x - 14) + ',98 L' + (x - 9) + ',52 Q' + x + ',44 ' + (x + 9) + ',52 L' + (x + 14) + ',98 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 39, 8, c) + path('M' + (x + 8) + ',54 L' + (x + 22) + ',28', INK, 6) + '<path d="M' + (x + 17) + ',28 H' + (x + 29) + ' L' + (x + 23) + ',16 Z" fill="#fde047" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 8) + ',31 L' + (x - 12) + ',24 M' + x + ',29 V20 M' + (x + 7) + ',31 L' + (x + 10) + ',25', INK, 3); }
  function drum(x) { return '<path d="M' + (x - 36) + ',40 Q' + (x - 40) + ',58 ' + (x - 22) + ',68 L' + (x - 32) + ',98 H' + (x + 32) + ' L' + (x + 22) + ',68 Q' + (x + 40) + ',58 ' + (x + 36) + ',40 Z" fill="' + PA + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + x + '" cy="38" rx="36" ry="11" fill="#99f6e4" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 10) + ',38 H' + (x + 10) + ' M' + (x - 7) + ',33 L' + (x + 7) + ',43 M' + (x + 7) + ',33 L' + (x - 7) + ',43', INK, 2); }
  function pot(x, c) { return rect(x - 38, 48, 76, 44, CU, 8) + path('M' + (x - 44) + ',47 H' + (x + 44), INK, 5) + path('M' + (x - 24) + ',62 V80 M' + (x - 8) + ',62 V84', c, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(statue(80, CU) + path('M112,70 H128 M121,63 L128,70 L121,77', INK, 3.5) + statue(150, PA) + sep(194) + ques(297, 84), 126);

  /* learning part 1 */
  var figBrown = centred(plate(BR) + ball(82, 34, 7, '#fecaca') + ball(96, 34, 7, '#fecaca') + ball(122, 38, 7, '#fecaca') + ball(136, 38, 7, '#fecaca'), 96);
  var figBlack = centred(plate(BK) + path('M96,28 H112 M104,28 V44 M98,38 L104,45 L110,38', INK, 3.5), 96);
  var figGreen = centred(plate(PA) + rain(78, 24) + rain(96, 32) + rain(114, 24) + rain(132, 32), 96);

  /* learning part 2 */
  var figShield = centred(plate(PA) + path('M84,26 V46 L74,36 M124,26 V46 L134,36', BL, 4), 96);
  var figRust = centred(rect(60, 66, 88, 30, GY, 2) + '<path d="M60,66 Q66,46 78,54 Q88,42 100,54 Q112,42 122,54 Q136,44 148,66 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + path('M88,28 V78 M80,69 L88,79 L96,69 M122,28 V78 M114,69 L122,79 L130,69', BL, 4), 96);
  var figDrum = centred(drum(104), 96);

  /* learning part 3 */
  var figPot = centred(pot(104, PA) + '<path d="M104,14 Q116,30 104,36 Q92,30 104,14 Z" fill="#fde047" stroke="' + INK + '" stroke-width="2.5"/>', 96);
  var figKnob = centred(ball(84, 62, 22, CU) + '<ellipse cx="134" cy="50" rx="11" ry="7" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="136" cy="78" rx="11" ry="7" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5"/>' + path('M124,40 L144,60 M126,68 L146,88', RD, 4), 96);

  /* questions */
  var figC1 = card(path('M72,28 V84 Q72,98 86,98 H114 Q128,98 128,84 V28', INK, 4) + rect(76, 52, 48, 40, '#bae6fd', 4, '#bae6fd', 1) + path('M100,20 V86', CU, 6) + sep(158) + ques(279, 84), 126);
  var figC2 = card(statue(76, PA) + path('M118,44 L142,68', '#b45309', 6) + rect(134, 66, 24, 12, GY, 2) + sep(180) + ques(290, 84), 126);
  var figP1 = card(statue(96, PA) + sep(150) + ques(275, 84), 126);
  var figP2 = card(ball(118, 38, 13, '#fde047') + '<path d="M56,98 Q82,64 106,84 Q128,70 152,98 Z" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(64, 26, 80, 16, PA, 2) + rect(70, 42, 68, 56, '#e7e5e4', 1) + path('M86,44 V78 M102,44 V90 M120,44 V70', '#2dd4bf', 6) + sep(166) + ques(283, 84), 126);
  var figP4 = card(rect(60, 56, 88, 22, CU, 2) + path('M154,56 V78 M149,56 H159 M149,78 H159', INK, 3) + sep(178) + ques(289, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(74, 28, 56, 20, CU, 3) + '<path d="M102,56 Q106,68 116,66 Q126,82 118,97 H86 Q78,82 88,66 Q96,68 102,56 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>' + sep(158) + ques(279, 84), 126);
  var figA1 = card(pot(104, PA) + sep(170) + ques(285, 84), 126);
  var figA2 = card(rect(60, 40, 84, 44, '#fcd9b6', 14) + '<path d="M84,62 Q92,48 108,52 Q124,54 120,66 Q112,76 96,72 Q86,72 84,62 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="2.5"/>' + sep(166) + ques(283, 84), 126);
  var figA3 = card(drum(104) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(plate(PA) + path('M84,26 V46 L74,36 M124,26 V46 L134,36', BL, 4), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-patina',
    version: 1,
    minutes: 45,
    summary: q('Đồng gặp oxygen, nước và khí trong không khí thì có lớp muối đồng xanh lục. Lớp ấy mỏng, bám chặt, che cho đồng bên trong.', 'With oxygen, water and gases in the air, copper grows a green layer of copper salts. It is thin, clings tight and shields the metal inside.'),
    terms: [q('lớp gỉ đồng', 'patina'), q('oxide', 'oxide'), q('muối đồng base', 'basic copper salt'), q('ăn mòn', 'corrosion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vịt Hiểu Chuyện', verified: '2026-12-27', title: q('Vì sao tượng Nữ thần Tự do có màu xanh?', 'Why is the Statue of Liberty green? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=oMVS95Y_AkM' },
      { kind: 'video', lang: 'en', source: 'Chemistry Guides', verified: '2026-12-27', title: q('Vì sao đồng hoá xanh? (tiếng Anh)', 'Why does copper turn green?'), url: 'https://www.youtube.com/watch?v=e26H2i9HYjI' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1886, tượng Nữ thần Tự do màu nâu đỏ như đồng xu mới. Vài chục năm sau, cả bức tượng xanh lục.', 'In 1886 the Statue of Liberty was reddish brown like a new penny. Some decades later the whole statue was green.'),
        prompt: q('Màu xanh từ đâu ra?', 'Where did the green come from?'),
        figure: { svg: figHook, alt: q('Bức tượng trước và sau.', 'The statue before and after.') },
        options: [
          { text: q('Người ta sơn lại', 'People painted it') },
          { text: q('Rêu mọc kín', 'Moss covered it') },
          { text: q('Đồng phản ứng với không khí và mưa', 'Copper reacted with air and rain') }
        ],
        answer: 2,
        reveal: q('Không ai sơn cả. Tượng bọc bằng những tấm đồng mỏng. Oxygen làm đồng ngả nâu rồi gần đen. Sau đó nước mưa mang theo khí từ khói than và muối biển, biến lớp ngoài thành muối đồng màu xanh lục. Rêu thì ngại đồng, nên khó mọc kín như vậy được.', 'Nobody painted it. The statue is clad in thin copper sheets. Oxygen turned them brown, then nearly black. Then rain, carrying gases from coal smoke and salt from the sea, changed the outside into green copper salts. Moss does not like copper, so it could hardly cover it all.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-patina/coat-lab',
        tasks: [
          { id: 'c12dx-t1', auto: true, text: q('Mở Đồng mặc áo màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour is copper wearing. Get 4 cases right on the first guess.') },
          { id: 'c12dx-t2', auto: true, text: q('Mở Áo có che được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the coat protect. Get 4 cases right on the first guess.') },
          { id: 'c12dx-t3', auto: false, text: q('Tìm trong nhà hoặc ngoài phố ba món bằng đồng hay đồng thau: chuông, lư, tay nắm cửa. Mỗi món màu gì? Kể rồi đánh dấu.', 'Find three things of copper, bronze or brass at home or in the street: a bell, an incense burner, a door knob. What colour is each? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đồng thay áo', 'Copper changes its coat'), items: [
              { svg: figBrown, alt: q('Tấm đồng, lớp nâu, khí oxygen phía trên.', 'A copper plate, a brown layer, oxygen above.'), text: q('Đồng mới **đỏ cam**. **Oxygen** lấy electron của đồng, tạo lớp **Cu₂O** mỏng, màu **nâu**.', 'New copper is **orange-red**. **Oxygen** takes electrons from it and makes a thin **brown** layer of **Cu₂O**.') },
              { svg: figBlack, alt: q('Lớp ngoài gần đen.', 'The outer layer nearly black.'), text: q('Lâu hơn, lớp ngoài thành **CuO**, màu **gần đen**.', 'In time the outside becomes **CuO**, which is **nearly black**.') },
              { svg: figGreen, alt: q('Mưa rơi trên lớp xanh.', 'Rain on a green layer.'), text: q('**Mưa** mang theo **SO₂** hay **muối biển**. Lớp ngoài thành **muối đồng base**, màu **xanh lục**.', '**Rain** brings **SO₂** or **sea salt**. The outside turns into **basic copper salts**, which are **green**.') }
          ] },
          { type: 'check', question: mc('c12dx-c1', 'predict',
            q('Người ta đun sôi acid loãng để đuổi hết khí tan trong đó, thả dây đồng sạch vào rồi bịt kín. Vài ngày sau sợi dây ra sao?', 'Dilute acid is boiled to drive out all dissolved gas. A clean copper wire goes in and the bottle is sealed. How is the wire some days later?'),
            [
              [q('Tan hết', 'All dissolved'), q('Đồng có đẩy được hydrogen ra khỏi acid không?', 'Can copper push hydrogen out of an acid?')],
              [q('Hầu như y nguyên, vẫn đỏ sáng', 'Almost as it was, still bright red'), q('Thiếu oxygen thì đồng không chịu nhường electron cho H⁺.', 'With no oxygen, copper will not give its electrons to H⁺.'), true],
              [q('Phủ xanh lục', 'Coated in green'), q('Lớp xanh cần thứ gì trong không khí?', 'What does the green layer need from the air?')],
              [q('Sợi dây buồn chán vì bị nhốt nên cuộn tròn lại như con ốc sên rồi ngủ một giấc cho tới khi có người mở nút', 'Bored with being locked up, the wire curls round like a snail and sleeps until somebody opens the stopper'), q('Dây đồng có biết buồn không?', 'Can a wire be bored?')]
            ],
            q('Mở nút cho không khí vào, dung dịch sẽ dần ngả xanh. Oxygen mới là kẻ lấy electron của đồng.', 'Let air in and the liquid slowly turns blue. It is oxygen that takes the electrons from copper.'),
            { svg: figC1, alt: q('Sợi dây trong bình.', 'A wire in a bottle.') }) },
          { type: 'chain', title: q('Tấm áo có ích', 'A useful coat'), items: [
              { svg: figShield, alt: q('Lớp xanh hất mũi tên ra.', 'The green layer turning arrows away.'), text: q('Lớp xanh **đặc** và **bám chặt**. Nước và oxygen **khó chui qua**, nên phản ứng chậm hẳn lại.', 'The green layer is **dense** and **clings tight**. Water and oxygen **hardly get through**, so the reaction slows right down.') },
              { svg: figRust, alt: q('Lớp gỉ xốp, mũi tên xuyên qua.', 'Spongy rust with arrows going through.'), text: q('Gỉ sắt thì **xốp** và **bong ra**. Nước cứ thấm vào, sắt bị ăn **tới hết**.', 'Iron rust is **spongy** and **flakes off**. Water keeps soaking in and the iron is eaten **right through**.') },
              { svg: figDrum, alt: q('Trống đồng phủ xanh.', 'A green bronze drum.'), text: q('**Trống đồng Đông Sơn** nằm dưới đất hơn **2 000 năm**, mà nhiều cái còn rõ **hoa văn**.', '**Dong Son bronze drums** lay in the ground for over **2 000 years**, and many still show their **patterns**.') }
          ] },
          { type: 'check', question: mc('c12dx-c2', 'explain',
            q('Tượng Nữ thần Tự do được sửa lại, mà không ai cạo lớp xanh đi cho đẹp như mới. Vì sao?', 'The Statue of Liberty was repaired, yet nobody scraped the green away to make it look new. Why?'),
            [
              [q('Vì không đủ người cạo', 'There were too few workers'), q('Nếu đủ người thì có nên cạo không?', 'With enough people, would it be wise?')],
              [q('Vì lớp xanh là sơn quý', 'The green is precious paint'), q('Lớp xanh do đâu mà có?', 'Where did the green come from?')],
              [q('Cạo đi thì đồng bên dưới lộ ra, lại bị ăn thêm một lớp nữa', 'Scraping bares the copper beneath, and one more layer of it gets eaten'), q('Mỗi lần cạo là mỗi lần tượng mỏng đi.', 'Each scraping leaves the statue thinner.'), true],
              [q('Vì bà Nữ thần thích màu xanh, ai cạo thì bà sẽ giơ đuốc lên cao hơn để doạ cho người ta chạy hết', 'The lady is fond of green, and she would lift her torch higher and frighten away anybody who tried to scrape it'), q('Bức tượng có tự giơ tay lên được không?', 'Can a statue raise its arm?')]
            ],
            q('Phần được thay là khung sắt bên trong, vì chỗ sắt chạm đồng bị gỉ rất nhanh.', 'What they replaced was the iron frame inside, since iron rusts very fast where it touches copper.'),
            { svg: figC2, alt: q('Bức tượng và cái búa.', 'The statue and a hammer.') }) },
          { type: 'chain', title: q('Khi đồng tan ra', 'When copper dissolves'), items: [
              { svg: figPot, alt: q('Nồi đồng và giọt nước chanh.', 'A copper pot and a drop of lemon.'), text: q('**Chất chua** hoà tan lớp xanh thành **ion Cu²⁺**. Vì vậy nồi đồng thường **tráng thiếc** bên trong.', '**Sour things** dissolve the green into **Cu²⁺ ions**. So copper pots usually have a **tin lining**.') },
              { svg: figKnob, alt: q('Tay nắm đồng, hai con vi khuẩn bị gạch.', 'A copper knob and two crossed-out germs.'), text: q('Trên mặt đồng, **ion đồng** làm **vi khuẩn chết** sau vài giờ. Có bệnh viện dùng **tay nắm cửa** bằng đồng.', 'On copper, **ions** make **bacteria die** within hours. Some hospitals use copper **door handles**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ các lớp thẳng tắp. Lớp áo thật là hỗn hợp nhiều chất, mỗi nơi một khác tuỳ không khí.', 'We draw neat layers. A real coat is a mixture that varies from place to place with the air.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lớp ngoài kín hay xốp, và chất nào quanh đó hoà tan được nó?', 'Ask: is the layer tight or spongy, and what nearby could dissolve it?') },
        keyPoints: [
          { svg: figGreen, alt: q('Áo xanh.', 'The green coat.'), text: q('Oxygen, nước và SO₂ tạo muối đồng.', 'Oxygen, water and SO₂ make copper salts.') },
          { svg: figShield, alt: q('Che chở.', 'Shelter.'), text: q('Lớp đặc, bám chặt làm phản ứng chậm lại.', 'A dense, clinging layer slows the reaction.') },
          { svg: figPot, alt: q('Sợ chua.', 'Afraid of acid.'), text: q('Acid hoà tan lớp áo, thả ion đồng.', 'Acid dissolves the coat and frees copper ions.') }
        ],
        links: [
          { lesson: 'c12-corrosion', note: q('Con đã biết kim loại bị ăn mòn khi mất electron. Đồng cũng vậy, nhưng sản phẩm lại che cho nó.', 'You know metals corrode by losing electrons. So does copper, but what forms protects it.') },
          { lesson: 'c12-metals', note: q('Đồng đứng sau hydrogen trong dãy điện hoá. Vì vậy nó không đẩy được hydrogen ra khỏi acid loãng.', 'Copper comes after hydrogen in the series, so it cannot push hydrogen out of dilute acid.') }
        ]
      },
      practice: {
        questions: [
          mc('c12dx-p1', 'find-error',
            q('Bạn nói: “Tượng xanh lè vậy là đồng mục hết rồi, chắc sắp sập.” Nhầm ở đâu?', 'A friend says, “A statue that green must be rotten right through and about to fall.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Người ta có đo bề dày tấm đồng chưa?', 'Has anyone measured the copper?')],
              [q('Phải nói là mục một nửa', 'It should say half rotten'), q('Lớp áo dày cỡ nào so với tấm đồng?', 'How thick is the coat against the sheet?')],
              [q('Phải nói là bà Nữ thần đang say sóng, vì đứng ngoài cảng suốt ngày nhìn tàu chạy qua chạy lại nên mặt mới xanh', 'It should say she is seasick, for she stands in the harbour all day watching ships go to and fro, and so looks green'), q('Bức tượng có bị say sóng được không?', 'Can a statue be seasick?')],
              [q('Màu xanh chỉ là lớp rất mỏng ngoài mặt, phần đồng bên trong còn gần nguyên', 'The green is just a very thin skin; the copper beneath is nearly all there'), q('Hơn trăm năm mới mòn đi một chút xíu.', 'In over a century it has lost very little.'), true]
            ],
            q('Kĩ sư đo bề dày bằng siêu âm, không cần khoan lỗ nào.', 'Engineers measure the thickness with ultrasound, without drilling a hole.'),
            { svg: figP1, alt: q('Bức tượng màu xanh.', 'A green statue.') }),
          mc('c12dx-p2', 'what-if',
            q('Nếu dựng bức tượng đồng ấy giữa sa mạc khô, không khí sạch, thì trăm năm sau nó màu gì?', 'If that copper statue stood in a dry desert with clean air, what colour would it be after a century?'),
            [
              [q('Xanh còn đậm hơn', 'An even deeper green'), q('Lấy đâu ra nước và chất chua?', 'Where would water and acid gases come from?')],
              [q('Đỏ sáng như mới', 'Bright red as new'), q('Sa mạc có oxygen không?', 'Is there oxygen in a desert?')],
              [q('Nâu sẫm, có khi chưa thấy xanh', 'Dark brown, perhaps with no green yet'), q('Có oxygen nhưng thiếu nước và các khí kia.', 'Oxygen is there, but water and those gases are not.'), true],
              [q('Vàng như cát, vì đứng cạnh cát lâu quá nên nó học theo màu của cát cho hợp với hàng xóm chung quanh', 'Yellow as sand, for having stood by the sand so long it would copy its colour to get on with the neighbours'), q('Kim loại đổi màu nhờ bắt chước hay nhờ phản ứng?', 'Do metals change colour by copying, or by reacting?')]
            ],
            q('Muốn mái nhà mới có ngay màu xanh, thợ phun sẵn dung dịch muối đồng lên.', 'To get a green roof straight away, builders spray on a solution of copper salts.'),
            { svg: figP2, alt: q('Sa mạc và mặt trời.', 'A desert and the sun.') }),
          mc('c12dx-p3', 'explain',
            q('Dưới mái đồng cũ, tường đá trắng hay có những vệt xanh chảy dài xuống. Vì sao?', 'Below an old copper roof, white stone walls often have long green streaks. Why?'),
            [
              [q('Rêu mọc theo đường thẳng', 'Moss growing in lines'), q('Rêu có mọc đúng ngay dưới mép đồng không?', 'Would moss grow just under the copper edge?')],
              [q('Nước mưa hoà tan chút muối đồng rồi để lại trên tường', 'Rain dissolves a little copper salt and leaves it on the wall'), q('Lớp áo cũng mất đi từng chút theo mưa.', 'The coat too is lost bit by bit in the rain.'), true],
              [q('Thợ sơn làm đổ', 'Painters spilled some'), q('Nhà nào cũng gặp thợ vụng sao?', 'Was every house painted by clumsy workers?')],
              [q('Đá tự đổi màu', 'The stone changes by itself'), q('Đá ở chỗ xa mái có xanh không?', 'Is stone far from the roof green?')]
            ],
            q('Dưới mép mái đồng thường ít rêu, vì ion đồng làm rêu và nấm khó sống.', 'Little moss grows under a copper edge, since copper ions make life hard for moss and fungi.'),
            { svg: figP3, alt: q('Mái đồng và vệt trên tường.', 'A copper roof and streaks on a wall.') }),
          {
            id: 'c12dx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tấm đồng của bức tượng dày 2,4 mm. Giả sử cứ 100 năm nó mòn đi 0,1 mm. Bao nhiêu năm thì mòn hết?', 'The copper of the statue is 2.4 mm thick. Suppose it loses 0.1 mm every 100 years. How many years until it is all gone?'),
            figure: { svg: figP4, alt: q('Tấm đồng có thước đo bề dày.', 'A copper sheet with its thickness marked.') },
            answer: 2400, tolerance: 0, unit: q('năm', 'years'),
            commonErrors: [
              { value: 24, feedback: q('Đó là số lần mòn. Mỗi lần kéo dài bao lâu?', 'That is how many times it wears. How long does each take?') },
              { value: 240, feedback: q('Con lệch một chữ số 0. Đếm lại xem?', 'You are one zero out. Count again?') }
            ],
            wrongFeedback: q('Trong bề dày ấy có bao nhiêu lần 0,1 mm?', 'How many lots of 0.1 mm are in that thickness?'),
            hint: q('24 lần, mỗi lần 100 năm.', '24 lots, 100 years each.'),
            explain: q('Khung sắt trong tượng thì khác hẳn: gần trăm năm đã phải thay.', 'The iron frame inside is another story: it had to be replaced after about a century.')
          },
          {
            id: 'c12dx-p5', type: 'order', kind: 'predict',
            prompt: q('Màu của mái đồng theo năm tháng: xếp thứ tự.', 'The colours of a copper roof over the years: put them in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đỏ cam sáng bóng', 'Shiny orange-red') },
              { text: q('Nâu, vì có lớp Cu₂O', 'Brown, from a layer of Cu₂O') },
              { text: q('Gần đen, vì có thêm CuO', 'Nearly black, with CuO added') },
              { text: q('Xanh lục, vì có muối đồng', 'Green, from copper salts') }
            ],
            wrongFeedback: q('Oxide đến trước, muối đến sau.', 'Oxides come first, salts later.'),
            hint: q('Đỏ, nâu, đen, xanh.', 'Red, brown, black, green.'),
            explain: q('Hai bước đầu chỉ mất vài tháng tới vài năm. Bước cuối có khi mất vài chục năm.', 'The first steps take months to a few years. The last can take decades.')
          },
          mc('c12dx-p6', 'compute',
            q('Đốt 6,4 g đồng cho cháy hết thành CuO. Cho Cu = 64, O = 16. Thu được bao nhiêu gam?', '6.4 g of copper is burnt completely to CuO. Take Cu = 64, O = 16. How many grams form?'),
            [
              [q('8 g', '8 g'), q('0,1 mol đồng cho 0,1 mol CuO, mỗi mol 80 g.', '0.1 mol of copper gives 0.1 mol of CuO at 80 g each.'), true],
              [q('5,12 g', '5.12 g'), q('Nhận thêm oxygen thì nặng hơn hay nhẹ hơn ban đầu?', 'With oxygen added, is it heavier or lighter?')],
              [q('7,2 g', '7.2 g'), q('Đó là nếu tạo Cu₂O. Đề nói oxide nào?', 'That is for Cu₂O. Which oxide does it say?')],
              [q('1,6 g', '1.6 g'), q('Đó là phần oxygen thôi.', 'That is the oxygen alone.')]
            ],
            q('Khối lượng tăng thêm chính là phần oxygen lấy từ không khí.', 'The gain in mass is the oxygen taken from the air.'),
            { svg: figP6, alt: q('Miếng đồng trên lửa.', 'Copper over a flame.') })
        ]
      },
      apply: {
        intro: q('Cái nồi của bà, vết trầy ở đầu gối, và chiếc trống dưới ao.', 'Grandma’s pot, a grazed knee, and a drum under a pond.'),
        questions: [
          mc('c12dx-a1', 'real-world',
            q('Bà lấy cái nồi đồng cất lâu năm ra, lòng nồi có mảng xanh. Bà định nấu canh chua. Con nói gì?', 'Grandma takes out a copper pot from years ago, with green patches inside. She plans to cook sour soup in it. What do you say?'),
            [
              [q('Đừng nấu nồi này: đồ chua hoà tan lớp xanh, ăn vào dễ ngộ độc', 'Not in this pot: sour food dissolves the green, and it can poison us'), q('Muốn dùng lại phải làm sạch và tráng thiếc bên trong.', 'To use it again it needs cleaning and a new tin lining.'), true],
              [q('Cứ nấu, vì màu xanh cho thấy trong nồi còn nhiều rau tươi từ mùa trước nên canh sẽ càng thêm chất xơ', 'Go on, as the green shows there are still fresh vegetables in it from last season, so the soup gets extra fibre'), q('Mảng xanh ấy là rau hay là muối đồng?', 'Is that green a vegetable, or a copper salt?')],
              [q('Nấu kĩ hơn là được', 'Just cook it longer'), q('Đun lâu thì ion đồng có biến mất không?', 'Does longer boiling remove copper ions?')],
              [q('Thêm nhiều me', 'Add more tamarind'), q('Chua hơn thì đồng tan nhiều hơn hay ít hơn?', 'Does more acid dissolve more copper, or less?')]
            ],
            q('Ăn nhiều đồng thì buồn nôn, đau bụng, tiêu chảy. Lỡ ăn rồi mà nôn thì đi khám, kể rõ cái nồi.', 'Too much copper brings nausea, belly pain and diarrhoea. If someone vomits after eating, see a doctor and mention the pot.'),
            { svg: figA1, alt: q('Nồi đồng có mảng xanh.', 'A copper pot with green patches.') }),
          mc('c12dx-a2', 'connect',
            q('Con trầy đầu gối. Vết trầy đóng vảy cứng, bụi và vi khuẩn khó vào. Mẹ dặn đừng cạy. Giống điều gì trong bài?', 'You graze your knee. A hard scab forms and keeps out dust and germs. “Do not pick it,” says Mum. What in the lesson is this like?'),
            [
              [q('Đồng cháy thành CuO', 'Copper burning to CuO'), q('Vết trầy có bị đốt không?', 'Was the graze burnt?')],
              [q('Ion đồng làm vi khuẩn khó sống', 'Copper ions harming germs'), q('Vảy da có chứa đồng không?', 'Is there copper in a scab?')],
              [q('Gỉ sắt xốp để nước thấm qua', 'Spongy rust letting water through'), q('Vảy che chở hay để mọi thứ lọt vào?', 'Does a scab shield, or let things in?')],
              [q('Chính chỗ bị hại sinh ra một lớp ngoài, che cho phần bên trong', 'The damaged surface itself grows a layer that shelters what is within'), q('Cạy ra thì phải làm lại từ đầu.', 'Pick it off and it all starts again.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dưới vảy, da mới mọc lại và vảy rụng. Dưới lớp xanh, đồng không mọc lại.', 'The picture breaks at one point: under a scab new skin grows and the scab falls. Under the green, no copper grows back.'),
            { svg: figA2, alt: q('Vết trầy đóng vảy.', 'A scab on skin.') }),
          {
            id: 'c12dx-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà bạn đào ao, gặp một cái trống đồng phủ xanh, có hoa văn. Ba bạn định ngâm giấm rồi chà bóng để bán cho được giá. Con nói gì?', 'Digging a pond, a friend’s family finds a bronze drum, green all over and covered in patterns. Your friend’s dad wants to soak it in vinegar and polish it for a better price. What do you say?'),
            figure: { svg: figA3, alt: q('Cái trống đồng phủ xanh.', 'A green bronze drum.') },
            points: [
              q('Nói về lớp xanh: nó che đồng; chà đi là mất cả hoa văn.', 'The green: it shields the bronze; scrubbing takes the patterns too.'),
              q('Nói về giấm: acid hoà tan lớp áo và ăn vào đồng.', 'The vinegar: acid dissolves the coat and bites into the metal.'),
              q('Đề nghị: để yên, báo xã hoặc bảo tàng; cổ vật dưới đất thuộc về Nhà nước.', 'Suggest: leave it, tell the commune or museum; buried antiquities are the State’s.')
            ],
            model: q('Bác khoan ngâm giấm ạ. Lớp xanh đó đang che cho cái trống, chà đi là mất luôn hoa văn. Giấm chua còn ăn vào đồng nữa. Mình để nguyên, đừng rửa, chụp hình rồi báo xã hoặc bảo tàng. Đồ cổ đào được là của Nhà nước. Giao nộp thì có thể được thưởng, còn đem bán là phạm luật.', 'Please do not soak it. That green coat is shielding the drum, and if you scrub it off the patterns go as well. Vinegar also eats into bronze. Leave it as it is, unwashed, take a photo and tell the commune office or a museum. Antiquities found in the ground belong to the State: hand it in and there may be a reward, but selling it is against the law.'),
            explain: q('Nhà khảo cổ còn đọc được nhiều điều từ lớp đất bám quanh trống. Vì vậy chỗ đào cũng nên giữ nguyên.', 'Archaeologists learn a lot from the soil around a drum too. So leave the hole as it is.')
          }
        ],
        mission: q('Nhờ người lớn cắt cho một đoạn dây đồng trần, không cắm điện. Quấn khăn giấy ẩm giấm và muối, để trong hộp hé nắp. Đoán trước: mấy ngày thì thấy xanh? Xem mỗi ngày. Rửa tay sau khi cầm, đừng để gần đồ ăn.', 'Ask an adult for a piece of bare copper wire, not connected to anything. Wrap it in tissue damp with vinegar and salt, in a box with the lid ajar. Guess first: how many days until you see green? Look daily. Wash your hands after touching it and keep it away from food.')
      },
      review: {
        cards: [
          { id: 'c12dx-r1', front: q('Lớp xanh trên đồng là gì?', 'What is the green on copper?'), back: q('Muối đồng base, do phản ứng với không khí ẩm.', 'Basic copper salts, from reacting with damp air.') },
          { id: 'c12dx-r2', front: q('Thứ tự màu của đồng?', 'The order of colours?'), back: q('Đỏ, nâu, gần đen, xanh lục.', 'Red, brown, nearly black, green.') },
          { id: 'c12dx-r3', front: q('Vì sao đồng bền ngoài trời?', 'Why does copper last outdoors?'), back: q('Lớp áo đặc, bám chặt, che bên trong.', 'Its coat is dense, clings and shields.') },
          { id: 'c12dx-r4', front: q('Vì sao gỉ sắt không che được sắt?', 'Why does rust not protect iron?'), back: q('Gỉ xốp, bong ra, nước vẫn vào.', 'It is spongy and flakes, so water gets in.') },
          { id: 'c12dx-r5', front: q('Vì sao không nấu đồ chua bằng nồi đồng trần?', 'Why not cook sour food in bare copper?'), back: q('Acid làm đồng tan vào thức ăn.', 'Acid dissolves copper into the food.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
