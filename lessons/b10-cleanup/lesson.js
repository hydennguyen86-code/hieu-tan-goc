/* Lesson: b10-cleanup — Vi sinh vật xử lí ô nhiễm môi trường (Chuyên đề Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-cleanup/clean-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OL = '#292524', SEA = '#7dd3fc', BRN = '#a16207';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mic(x, y, c) { return rect(x - 13, y - 7, 26, 14, c || '#86efac', 7); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function sea(x, w) { return rect(x, 62, w, 40, SEA, 2); }
  function slick(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="7" fill="' + OL + '"/>'; }
  function pit(x, c, shut) { return '<path d="M' + (x - 30) + ',50 V102 H' + (x + 30) + ' V50" fill="' + c + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + (shut ? path('M' + (x - 36) + ',46 H' + (x + 36), INK, 7) : ''); }
  function flame(x) { return '<path d="M' + x + ',34 Q' + (x + 22) + ',66 ' + (x + 13) + ',88 Q' + x + ',102 ' + (x - 13) + ',88 Q' + (x - 22) + ',66 ' + x + ',34 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x) { return '<path d="M' + (x - 6) + ',26 H' + (x + 6) + ' V40 Q' + (x + 14) + ',46 ' + (x + 14) + ',56 V102 H' + (x - 14) + ' V56 Q' + (x - 14) + ',46 ' + (x - 6) + ',40 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function leaf(x, y) { return '<path d="M' + (x - 16) + ',' + (y + 8) + ' Q' + (x - 10) + ',' + (y - 14) + ' ' + (x + 16) + ',' + (y - 10) + ' Q' + (x + 10) + ',' + (y + 12) + ' ' + (x - 16) + ',' + (y + 8) + ' Z" fill="#ca8a04" stroke="' + INK + '" stroke-width="3"/>'; }
  function fish(x, y, c) { return '<path d="M' + (x - 18) + ',' + y + ' Q' + x + ',' + (y - 18) + ' ' + (x + 14) + ',' + y + ' Q' + x + ',' + (y + 18) + ' ' + (x - 18) + ',' + y + ' Z M' + (x + 12) + ',' + y + ' L' + (x + 26) + ',' + (y - 10) + ' V' + (y + 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sea(46, 76) + slick(84, 60, 32) + sep(140) + sea(158, 76) + sep(252) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFood = centred(rect(48, 40, 40, 40, '#fde68a', 4) + mic(78, 44) + mic(62, 78) + sep(110) + rect(126, 38, 12, 12, '#fde68a', 2) + rect(148, 52, 12, 12, '#fde68a', 2) + rect(128, 72, 12, 12, '#fde68a', 2) + rect(150, 84, 12, 12, '#fde68a', 2) + sep(178) + mic(212, 48) + mic(212, 80), 64);
  var figAir = card(pit(82, '#bae6fd') + ball(66, 90, 4, '#fff') + ball(82, 74, 4, '#fff') + ball(98, 88, 4, '#fff') + mic(82, 60) + sep(126) + arr(140, 168, 64, INK) + sep(182) + big(224, 78, 'CO₂', INK, 30) + sep(266) + tick(300, 62), 126);
  var figSeal = centred(pit(82, BRN, true) + mic(70, 72, '#fca5a5') + mic(94, 88, '#fca5a5') + sep(130) + big(166, 78, 'CH₄', INK, 30) + sep(202) + flame(236), 52);

  /* learning part 2 */
  var figNeed = centred(rect(54, 28, 14, 56, '#fff', 7) + ball(61, 90, 10, RD) + path('M61,84 V48', RD, 5) + sep(92) + '<path d="M124,32 Q150,70 138,90 Q124,104 110,90 Q98,70 124,32 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + sep(160) + big(188, 78, 'N', GN, 38) + sep(214) + big(240, 78, 'P', GN, 38), 49);
  var figMetal = centred(rect(50, 40, 20, 20, '#475569') + rect(80, 62, 20, 20, '#475569') + mic(66, 88) + sep(118) + arr(132, 158, 64, INK) + sep(172) + rect(190, 44, 20, 20, '#475569') + rect(210, 44, 20, 20, '#475569') + rect(190, 64, 20, 20, '#475569') + rect(210, 64, 20, 20, '#475569'), 60);
  var figPlastic = centred(bottle(70) + sep(100) + mic(130, 46) + mic(130, 82) + cross(168, 64, 13) + sep(196) + bottle(226), 52);

  /* where you meet it */
  var figBin = centred('<path d="M48,42 H108 L102,102 H54 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + leaf(78, 36) + sep(124) + path('M144,50 Q160,30 178,48 M178,48 L180,36 M178,48 L166,48 M178,80 Q160,100 144,82 M144,82 L142,94 M144,82 L156,82', INK, 4) + sep(196) + '<path d="M212,100 Q236,60 260,100 Z" fill="#78350f" stroke="' + INK + '" stroke-width="3"/>' + path('M236,78 V48 M236,60 Q224,56 222,46 M236,56 Q248,52 250,42', GN, 4), 46);
  var figPit = centred(pit(82, BRN, true) + sep(130) + '<path d="M168,30 L204,98 H132 Z" transform="translate(12 0)" fill="#fde047" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + path('M180,52 V76 M180,84 V90', INK, 6) + sep(230) + cross(264, 64, 16), 37);

  /* questions */
  var figC1 = card(pit(82, '#bae6fd') + path('M66,96 V84 M82,96 V84 M98,96 V84', '#fff', 5) + sep(126) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(sea(46, 70) + slick(81, 60, 32) + sep(134) + sea(152, 70) + [164, 178, 192, 208].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (72 + (i % 2) * 14) + '" r="4" fill="' + OL + '"/>'; }).join('') + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(rect(44, 38, 82, 64, '#a3a35c', 3) + mic(66, 56) + mic(102, 62) + mic(74, 86) + sep(144) + fish(178, 64, '#fdba74') + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(leaf(70, 50) + leaf(100, 66) + leaf(66, 86) + sep(134) + mic(164, 36) + mic(164, 56) + cross(164, 88, 12) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ball(60, 82, 15, '#94a3b8') + ball(90, 86, 13, '#94a3b8') + ball(76, 58, 13, '#94a3b8') + '<ellipse cx="76" cy="70" rx="28" ry="6" fill="' + OL + '"/>' + sep(124) + big(152, 78, 'N', GN, 38) + big(192, 78, 'P', GN, 38) + sep(220) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rect(48, 34, 20, 68, BRN, 2) + rect(78, 68, 20, 34, BRN, 2) + sep(116) + '<circle cx="152" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M152,52 V64 H161', INK, 4) + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M48,42 H108 L102,102 H54 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(124) + '<path d="M140,100 Q164,60 188,100 Z" fill="#78350f" stroke="' + INK + '" stroke-width="3"/>' + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(pit(82, BRN) + path('M66,96 H92 M96,92 L100,96', INK, 0) + ball(64, 88, 7, '#fcd9b6') + path('M72,92 H100', INK, 6) + sep(126) + path('M150,56 V80 M150,80 L140,100 M150,80 L162,98 M136,62 L150,64 L166,50', INK, 5) + ball(150, 44, 10, '#fcd9b6') + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<ellipse cx="78" cy="86" rx="32" ry="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M58,82 L98,82 L98,58 L58,68 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(128) + '<ellipse cx="172" cy="80" rx="28" ry="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M48,44 Q56,98 112,88 Q74,82 66,40 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(130) + '<path d="M144,50 L158,58 H186 L200,50 V78 L186,70 H158 L144,78 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(48, 44, 40, 40, '#fde68a', 4) + mic(78, 48) + mic(62, 82) + sep(108) + big(146, 78, 'CO₂', INK, 30) + sep(184) + rect(202, 54, 20, 20, '#475569') + mic(216, 90) + cross(212, 64, 16), 61);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-cleanup',
    version: 1,
    minutes: 45,
    summary: q('Chất hữu cơ là thức ăn của vi sinh vật: có khí thì ra CO₂, ủ kín thì ra methane. Kim loại nặng, nhựa thì chúng chịu thua.', 'Organic waste is food for microbes: with air it becomes CO₂, sealed it gives methane. Heavy metals and plastics beat them.'),
    terms: [q('phân giải', 'breakdown'), q('hiếu khí', 'aerobic'), q('kị khí', 'anaerobic'), q('khí sinh học', 'biogas')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHO KIẾN THỨC PHỔ THÔNG', verified: '2026-12-27', title: q('Chuyên đề Sinh học 10, Bài 11: Vi sinh vật xử lí ô nhiễm môi trường', 'Grade 10 special topic: microbes against pollution (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fiMQ9DLUDuk' },
      { kind: 'video', lang: 'en', source: 'National Geographic', verified: '2026-12-27', title: q('Vi khuẩn ăn dầu có thể giúp dọn sự cố tràn dầu (tiếng Anh)', 'Oil-Eating Bacteria Could Be a Solution to Spill Cleanups'), url: 'https://www.youtube.com/watch?v=sPgLJrk0sGQ' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 2010, một giàn khoan ở vịnh Mexico nổ. Dầu phun dưới đáy biển gần ba tháng. Người ta vớt và đốt được một phần. Vài tháng sau, nhiều dầu trong nước sâu không tìm thấy nữa.', 'In 2010 an oil rig in the Gulf of Mexico blew up. Oil gushed from the sea floor for nearly three months. Crews skimmed and burnt some. Months later, much of the oil in the deep water could not be found.'),
        prompt: q('Dầu ấy đi đâu?', 'Where did that oil go?'),
        figure: { svg: figHook, alt: q('Mặt biển có dầu, rồi không còn.', 'Sea with oil, then without.') },
        options: [
          { text: q('Chìm xuống rồi hoá thành đá', 'It sank and turned to stone') },
          { text: q('Vi khuẩn dưới biển đã ăn', 'Sea microbes had eaten it') },
          { text: q('Bay hết lên trời thành mây', 'It all rose up as cloud') }
        ],
        answer: 2,
        reveal: q('Đáy vịnh vốn rỉ dầu tự nhiên, nên ở đó có sẵn vi khuẩn sống nhờ dầu. Gặp bữa tiệc lớn, chúng sinh sôi rất nhanh. Một phần dầu cũng loãng ra theo dòng nước. Nhưng chúng không ăn được hết: phần đặc quánh vẫn nằm dưới đáy và dạt vào bờ nhiều năm sau.', 'The Gulf floor has always leaked a little oil, so microbes that live on it were already there. Given a feast, they multiplied fast. Some oil was also thinned out by currents. Yet they could not finish it: thick tar stayed on the bottom and washed ashore for years.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-cleanup/clean-lab',
        tasks: [
          { id: 'b10cu-t1', auto: true, text: q('Mở Giao việc cho ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way to treat it. Get 4 cases right on the first guess.') },
          { id: 'b10cu-t2', auto: true, text: q('Mở Nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow. Get 4 cases right on the first guess.') },
          { id: 'b10cu-t3', auto: false, text: q('Chôn một mẩu vỏ chuối và một mẩu túi ni lông vào chậu đất ẩm. Ba tuần sau đào lên xem. Làm xong thì đánh dấu.', 'Bury a bit of banana skin and a bit of plastic bag in damp soil. Dig them up in three weeks. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chất bẩn là bữa ăn', 'Waste is a meal'), items: [
              { svg: figFood, alt: q('Vi khuẩn bám khối thức ăn, khối vỡ nhỏ.', 'Microbes on a block of food, which breaks up.'), text: q('Phân, cơm thừa, cả dầu mỏ: vi sinh vật tiết **enzyme cắt nhỏ** rồi **hấp thụ** để sống.', 'Manure, leftovers, even crude oil: microbes release **enzymes that cut** it, then **absorb** it to live.') },
              { svg: figAir, alt: q('Bể có bọt khí, ra CO₂.', 'A tank with bubbles gives CO₂.'), text: q('**Hiếu khí**, tức là có oxygen: ăn **nhanh**, chất bẩn thành **CO₂ và nước**.', '**Aerobic**, with oxygen: they eat **fast** and turn waste into **CO₂ and water**.') },
              { svg: figSeal, alt: q('Hầm kín, CH₄, ngọn lửa.', 'A sealed pit, CH₄, a flame.'), text: q('**Kị khí**, tức là thiếu oxygen: **chậm hơn**, sinh ra **methane**, dùng nấu ăn được.', '**Anaerobic**, without oxygen: **slower**, but it gives **methane** you can cook with.') }
          ] },
          { type: 'check', question: mc('b10cu-c1', 'explain',
            q('Nhà máy xử lí nước thải tốn rất nhiều điện để sục khí suốt ngày đêm vào bể nước bẩn. Để làm gì?', 'A sewage works spends a lot of electricity blowing air into dirty water day and night. What for?'),
            [
              [q('Để thổi cho rác nổi lên mặt nước rồi bay hết đi', 'To make the rubbish float up and blow away'), q('Chất bẩn đã tan thì có bay theo gió không?', 'Can dissolved dirt blow away?')],
              [q('Để vi khuẩn hiếu khí đủ oxygen mà ăn nhanh', 'To give the microbes oxygen to eat fast'), q('Hết oxygen thì chúng ăn chậm và nước bốc mùi.', 'Without oxygen they slow down and it stinks.'), true],
              [q('Để làm nguội nước cho cá vào bể ở', 'To cool the water so that fish can live there'), q('Có ai nuôi cá trong bể nước thải không?', 'Does anyone keep fish in sewage?')],
              [q('Để không khí giết sạch mọi vi khuẩn', 'To let the air kill every microbe'), q('Không khí quanh mình có giết vi khuẩn không?', 'Does ordinary air kill microbes?')]
            ],
            q('Bể sục khí là nơi nuôi vi sinh vật có chủ ý. Bùn đầy vi khuẩn lắng xuống lại được bơm ngược lên để dùng tiếp.', 'An aeration tank is a farm for microbes. The germ-rich sludge that settles is pumped back to work again.'),
            { svg: figC1, alt: q('Bể nước có dòng khí sủi lên.', 'A tank with air bubbling up.') }) },
          { type: 'chain', title: q('Khi nào chúng chịu thua', 'When they give up'), items: [
              { svg: figNeed, alt: q('Nhiệt kế, giọt nước, chữ N và P.', 'A thermometer, a drop, the letters N and P.'), text: q('Muốn ăn khoẻ, chúng cần **ấm, ẩm**, và thêm **nitrogen, phosphorus** để xây tế bào.', 'To eat well they need **warmth, damp**, and also **nitrogen and phosphorus** to build cells.') },
              { svg: figMetal, alt: q('Các khối kim loại rời, rồi gom lại.', 'Loose metal blocks, then gathered.'), text: q('**Kim loại nặng** là nguyên tố, không ai phân giải được. Vi sinh vật chỉ giúp **gom lại** để đem đi.', '**Heavy metals** are elements; nothing can break them down. Microbes can just **gather** them for removal.') },
              { svg: figPlastic, alt: q('Chai nhựa, vi khuẩn, chai còn nguyên.', 'A plastic bottle, microbes, the bottle unchanged.'), text: q('**Nhựa** mới có chừng trăm năm. Rất ít loài có **enzyme cắt được** nó, nên nó nằm lại rất lâu.', '**Plastic** is just a century old. Very few microbes have **enzymes that cut** it, so it stays for ages.') }
          ] },
          { type: 'check', question: mc('b10cu-c2', 'predict',
            q('Cùng một lượng dầu tràn. Một nơi sóng đánh dầu tan thành giọt li ti, một nơi dầu nằm thành mảng dày. Vi khuẩn dọn nơi nào xong trước?', 'The same amount of oil spills twice. In one place waves break it into tiny drops; in the other it lies in thick mats. Where do microbes finish first?'),
            [
              [q('Nơi mảng dày, vì thức ăn dồn một chỗ', 'The mats, as all the food sits in one place'), q('Vi khuẩn chui được vào giữa mảng dầu không?', 'Can microbes get inside a mat?')],
              [q('Hai nơi như nhau, vì lượng dầu bằng nhau', 'Both alike, as the oil is equal'), q('Chúng ăn từ đâu: từ mặt ngoài hay từ giữa?', 'Do they eat from the surface or the middle?')],
              [q('Nơi giọt nhỏ, vì có nhiều mặt để bám', 'The drops, with more surface to cling to'), q('Càng vụn thì càng nhiều chỗ ăn cùng lúc.', 'The finer the oil, the more can eat at once.'), true],
              [q('Không nơi nào, vì dầu vốn là chất độc', 'Neither, since oil is poisonous'), q('Đáy biển vẫn rỉ dầu tự nhiên. Vậy ai ăn nó?', 'Sea floors leak oil naturally. Who eats that?')]
            ],
            q('Người ta có khi phun chất làm dầu vỡ nhỏ. Nhưng chất ấy cũng có hại cho san hô, tôm cá, nên phải cân nhắc.', 'Sometimes chemicals are sprayed to break oil up. They can harm coral, shrimp and fish too, so it is a hard choice.'),
            { svg: figC2, alt: q('Mảng dầu dày và các giọt dầu nhỏ.', 'A thick oil mat and small oil drops.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBin, alt: q('Thùng ủ, đảo, đất có cây non.', 'A bin, turning, soil with a seedling.'), text: q('**Ủ phân ở nhà**: vỏ rau, lá khô, giữ **ẩm**, đảo **mỗi tuần**. Chừng hai, ba tháng là dùng được.', '**Home compost**: peelings and dry leaves, kept **damp**, turned **weekly**. In two or three months it is ready.') },
              { svg: figPit, alt: q('Hầm kín, biển cảnh báo, dấu cấm.', 'A sealed pit, a warning sign, a cross.'), text: q('**Hầm biogas, bể phốt, giếng cạn** có thể đầy **khí độc**. **Tuyệt đối không chui xuống**.', '**Biogas pits, septic tanks and dry wells** may hold **toxic gas**. **Never climb in**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây chia có khí và không có khí cho rõ. Trong một đống ủ thật, ngoài có khí, giữa thì thiếu.', 'Here air and no air are kept apart. In a real heap the outside has air while the middle lacks it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vi khuẩn ăn chất hữu cơ, kim loại thì chịu thua.', 'Microbes eat organic matter; metal beats them.') },
        keyPoints: [
          { svg: figFood, alt: q('Chất hữu cơ là thức ăn.', 'Organic waste is food.'), text: q('Enzyme cắt nhỏ, tế bào hấp thụ.', 'Enzymes cut it, cells absorb it.') },
          { svg: figAir, alt: q('Có khí thì nhanh.', 'Air makes it fast.'), text: q('Thiếu khí thì chậm, ra methane.', 'Without air it is slow and gives methane.') },
          { svg: figMetal, alt: q('Nguyên tố thì không mất.', 'Elements never vanish.'), text: q('Kim loại nặng chỉ gom lại được.', 'Heavy metals can just be gathered.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Bài ấy kể vi sinh vật kiếm ăn và sinh sôi ra sao. Ở đây chúng dùng chính cách ấy để ăn chất bẩn.', 'That lesson told how microbes feed and multiply. Here they use the same skills on waste.') },
          { lesson: 'b10-ferment', note: q('Men, sữa chua, biogas ở đó cũng là vi sinh vật kiếm ăn. Ở đây ta mượn bữa ăn ấy để dọn dẹp.', 'Yeast, yoghurt and biogas there are microbes feeding too. Here we borrow the meal for cleaning up.') },
          { lesson: 'b10-enzyme', note: q('Mỗi enzyme chỉ cắt đúng một kiểu liên kết. Vì vậy nhựa lạ quá thì không ai cắt được.', 'Each enzyme cuts one kind of bond. That is why plastic, so unfamiliar, goes uncut.') }
        ]
      },
      practice: {
        questions: [
          mc('b10cu-p1', 'find-error',
            q('Một bạn viết: “Hồ bẩn thì cứ thả thật nhiều vi khuẩn ăn rác, cá tha hồ sống khoẻ.” Bạn ấy quên điều gì?', 'A classmate writes: “For a dirty pond, just add masses of waste-eating microbes and the fish will thrive.” What was forgotten?'),
            [
              [q('Vi khuẩn sẽ quay ra săn và ăn thịt hết cá trong hồ', 'Microbes would hunt down and eat all the fish'), q('Vi khuẩn ăn rác có săn cá sống không?', 'Do waste-eaters hunt live fish?')],
              [q('Hồ nào cũng quá lạnh cho vi khuẩn', 'Ponds are always too cold for them'), q('Hồ mùa hè ở mình có lạnh không?', 'Is a summer pond here cold?')],
              [q('Vi khuẩn không sống được ở trong nước', 'Microbes cannot live in water'), q('Nước hồ có sẵn vi khuẩn không?', 'Does pond water already hold microbes?')],
              [q('Vi khuẩn ăn nhiều sẽ thở hết oxygen của cá', 'Feasting microbes use up the fish’s oxygen'), q('Cá chết ngạt trước khi hồ kịp sạch.', 'Fish suffocate before the pond is clean.'), true]
            ],
            q('Vì vậy cá chết hàng loạt hay xảy ra sau khi hồ nhận nhiều nước thải, nhất là lúc gần sáng, khi oxygen thấp nhất.', 'That is why mass fish deaths often follow a gush of sewage, above all near dawn when oxygen is lowest.'),
            { svg: figP1, alt: q('Hồ bẩn đầy vi khuẩn và con cá.', 'A dirty pond full of microbes, and a fish.') }),
          mc('b10cu-p2', 'what-if',
            q('Nếu suốt một năm mọi vi sinh vật trên Trái Đất ngừng phân giải thì chuyện gì xảy ra?', 'What if all microbes on Earth stopped breaking things down for a year?'),
            [
              [q('Cây lớn nhanh hơn, vì không bị ai ăn', 'Plants grow faster, with nothing eating them'), q('Cây lấy lại nitrogen, phosphorus từ đâu?', 'Where do plants get nitrogen and phosphorus back?')],
              [q('Chẳng có gì khác cả, vì chúng quá nhỏ bé', 'Nothing changes, as they are so tiny'), q('Lá rụng mọi năm biến đi đâu?', 'Where do leaves go every year?')],
              [q('Lá và xác chất đống, đất thì nghèo dần', 'Leaves and bodies pile up; soil gets poor'), q('Chất dinh dưỡng bị khoá lại trong xác.', 'Nutrients stay locked in the dead.'), true],
              [q('Biển sẽ cạn bớt, vì không còn ai thở', 'Seas shrink, as nobody breathes'), q('Hơi thở của vi khuẩn có giữ nước biển không?', 'Does microbe breath hold up the sea?')]
            ],
            q('Vi sinh vật không chỉ dọn dẹp. Chúng trả nguyên liệu về cho cây, để vòng tuần hoàn chạy tiếp.', 'Microbes do more than tidy up. They return raw materials to plants, so the cycle keeps turning.'),
            { svg: figP2, alt: q('Đống lá và vi khuẩn bị gạch.', 'A pile of leaves and a crossed-out microbe.') }),
          mc('b10cu-p3', 'explain',
            q('Dầu dạt vào bãi đá. Người ta rải phân bón chứa nitrogen và phosphorus lên. Phân đâu có rửa được dầu, vậy rải làm gì?', 'Oil washes onto a rocky beach. Crews spread fertiliser with nitrogen and phosphorus. It cannot wash oil, so why?'),
            [
              [q('Để phân dính vào dầu rồi kéo dầu chìm hết xuống đáy biển', 'So that it sticks to the oil and drags it to the sea floor'), q('Chìm xuống đáy thì dầu đã hết chưa?', 'Is sunken oil gone?')],
              [q('Dầu chỉ cho carbon, vi khuẩn còn thiếu hai chất kia', 'Oil gives just carbon; microbes lack those two'), q('Đủ chất thì chúng mới sinh sôi mà ăn dầu.', 'With all they need, they multiply and eat oil.'), true],
              [q('Để cỏ mọc thật nhanh trên đá, che mất vết dầu đen', 'To grow grass on the rocks and hide the black stains'), q('Che đi thì chim đậu vào có còn dính dầu không?', 'If hidden, would birds still get oily?')],
              [q('Phân bón làm dầu bốc cháy và tự tan đi trong nắng', 'Fertiliser sets the oil alight and it melts in the sun'), q('Người ta có đốt gì ở bãi đá đó không?', 'Did anyone burn anything on that beach?')]
            ],
            q('Cách này đã dùng thật ở Alaska sau vụ tàu Exxon Valdez năm 1989. Rải quá tay thì tảo lại nở hoa, nên phải tính liều.', 'This was really done in Alaska after the Exxon Valdez spill of 1989. Too much makes algae bloom, so the dose matters.'),
            { svg: figP3, alt: q('Đá dính dầu và hai chữ N, P.', 'Oily rocks and the letters N, P.') }),
          {
            id: 'b10cu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 5 ngày, vi khuẩn ăn hết một nửa chất bẩn trong bể. Lúc đầu mỗi lít có 320 mg. Sau 15 ngày còn mấy mg?', 'Every 5 days microbes eat half the dirt in a tank. At first each litre holds 320 mg. How many mg after 15 days?'),
            figure: { svg: figP4, alt: q('Hai cột bẩn cao thấp và đồng hồ.', 'A tall and a short bar of dirt, and a clock.') },
            answer: 40, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 160, feedback: q('Đó là sau một lần chia đôi. 15 ngày có mấy lần?', 'That is after one halving. How many in 15 days?') },
              { value: 80, feedback: q('Đó là sau 10 ngày. Còn 5 ngày nữa mà?', 'That is after 10 days. Are 5 days not left?') }
            ],
            wrongFeedback: q('15 ngày gồm mấy lần 5 ngày?', 'How many lots of 5 days are in 15?'),
            hint: q('Chia đôi 320 đúng ba lần.', 'Halve 320 three times.'),
            explain: q('320 : 2 : 2 : 2 = 40 (mg). Càng về sau càng chậm, vì thức ăn loãng dần. Vì vậy ít khi nước thải sạch tuyệt đối.', '320 : 2 : 2 : 2 = 40 (mg). It slows down as food thins out, so sewage is seldom perfectly clean.')
          },
          {
            id: 'b10cu-p5', type: 'order', kind: 'predict',
            prompt: q('Nước thải đi qua các bước nào rồi mới ra sông?', 'What steps does sewage pass through before the river?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lưới chặn rác to', 'A screen stops big rubbish') },
              { text: q('Cát, cặn nặng chìm xuống', 'Sand and heavy grit sink') },
              { text: q('Vi khuẩn ăn chất đã tan', 'Microbes eat what is dissolved') },
              { text: q('Khử trùng rồi xả ra', 'Disinfect, then release') }
            ],
            wrongFeedback: q('Thứ nào to nhất? Khử trùng sớm thì ai chết oan?', 'What is biggest? Disinfect early and who dies by mistake?'),
            hint: q('Lưới, chìm, vi khuẩn, khử trùng.', 'Screen, sink, microbes, disinfect.'),
            explain: q('Khử trùng sớm quá thì giết luôn đàn vi khuẩn đang làm việc cho mình.', 'Disinfect too early and you kill the very microbes working for you.')
          },
          mc('b10cu-p6', 'compute',
            q('Nhà con ủ 3 kg rác bếp mỗi ngày. Ủ xong chỉ còn một phần năm khối lượng. Rác của 30 ngày cho mấy kg phân?', 'Your home composts 3 kg of scraps a day. After rotting, one fifth of the mass is left. How much compost from 30 days of scraps?'),
            [
              [q('18 kg', '18 kg'), q('3 × 30 : 5 = 18.', '3 × 30 : 5 = 18.'), true],
              [q('90 kg', '90 kg'), q('Đó là rác tươi. Ủ xong có nhẹ đi không?', 'That is fresh scraps. Is nothing lost?')],
              [q('6 kg', '6 kg'), q('Con chia cho 5 hay cho 15?', 'Did you divide by 5, or by 15?')],
              [q('72 kg', '72 kg'), q('Đó là phần đã bay đi. Phần còn lại thì sao?', 'That is the part that left. And what remains?')]
            ],
            q('Phần mất đi thành CO₂ và hơi nước, bay vào không khí. Vi khuẩn cũng thở như mình.', 'The missing part became CO₂ and water vapour. Microbes breathe too.'),
            { svg: figP6, alt: q('Thùng ủ và đống phân.', 'A compost bin and a heap of compost.') })
        ]
      },
      apply: {
        intro: q('Miệng hầm biogas, bữa tiệc của xóm, và cái vỏ kẹo ở công viên.', 'The mouth of a biogas pit, a village party, and a wrapper in the park.'),
        questions: [
          mc('b10cu-a1', 'real-world',
            q('Một chú xuống hầm biogas để vét cặn, vừa xuống đã ngã gục. Con đứng ngay miệng hầm. Làm gì trước?', 'A man climbs into a biogas pit to scrape it out and collapses at once. You stand at the edge. What first?'),
            [
              [q('Đứng xa ra, hô to gọi người lớn, gọi 114 và cản mọi người nhảy xuống', 'Move back, shout for adults, ring 114, and stop anyone jumping in'), q('Dưới đó có khí độc, ai xuống cũng ngã.', 'Toxic gas is down there: whoever enters falls.'), true],
              [q('Nín thở nhảy xuống kéo chú lên ngay, vì cứu người thì phải thật nhanh tay', 'Hold your breath and jump in to pull him out, as speed matters most'), q('Con kéo nổi một người lớn trong một hơi thở không?', 'Could you lift an adult in one breath?')],
              [q('Bật lửa soi xem dưới hầm có gì, để biết mà báo cho mọi người', 'Light a flame to see what is down there and tell everyone'), q('Khí biogas gặp lửa thì sao?', 'What does biogas do with a flame?')],
              [q('Đổ thật nhiều nước xuống hầm cho chú tỉnh lại rồi tự trèo lên', 'Pour lots of water into the pit so he wakes up and climbs out'), q('Người bất tỉnh gặp nước dâng thì thế nào?', 'What happens to an unconscious man as water rises?')]
            ],
            q('Khí H₂S trong hầm có thể làm người ngất chỉ sau vài hơi thở. Nhiều vụ chết thêm chính là người nhảy xuống cứu. Phải đợi đội cứu hộ có bình thở.', 'H₂S in a pit can knock a person out within a few breaths. In many accidents the extra deaths are would-be rescuers. Wait for crews with breathing gear.'),
            { svg: figA1, alt: q('Người ngã dưới hầm, một người đứng trên.', 'A person down in a pit, another standing above.') }),
          mc('b10cu-a2', 'connect',
            q('Tiệc xong, cả xóm xúm vào ăn bánh thừa, loáng cái hết veo. Riêng cái đĩa sứ thì ai cũng chịu, phải đem cất. Giống ý nào?', 'After a party neighbours finish the leftover cake in no time. But nobody can eat the china plate; it must be put away. Which idea is that like?'),
            [
              [q('Sục khí thì vi khuẩn ăn nhanh', 'Air speeds up eating'), q('Có ai thổi thêm gì vào bàn tiệc không?', 'Did anyone blow air at the table?')],
              [q('Ủ kín thì ra methane', 'Sealed heaps give methane'), q('Có ai đậy kín cái bánh lại không?', 'Did anyone seal the cake?')],
              [q('Lạnh và khô thì chậm', 'Cold and dry are slow'), q('Bữa tiệc nhanh hay chậm?', 'Was the party fast or slow?')],
              [q('Kim loại phải gom riêng', 'Metals need collecting'), q('Ăn được thì hết, không ăn được thì phải cất riêng.', 'Food vanishes; what is not food must be stored apart.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đĩa sứ cất đi thì vô hại, còn kim loại nặng cất rồi vẫn phải canh giữ rất lâu.', 'The picture breaks at one point: a stored plate is harmless, while stored heavy metal must be guarded for ages.'),
            { svg: figA2, alt: q('Đĩa bánh và cái đĩa không.', 'A plate of cake and an empty plate.') }),
          {
            id: 'b10cu-a3', type: 'open', kind: 'explain',
            prompt: q('Ở công viên, bạn vứt vỏ chuối cạnh vỏ kẹo ni lông: “Gì rồi đất cũng ăn hết thôi.” Con nói với bạn thế nào?', 'In a park a friend drops a banana skin beside a plastic wrapper: “The soil will eat it all in the end.” What do you say?'),
            figure: { svg: figA3, alt: q('Vỏ chuối và vỏ kẹo.', 'A banana skin and a sweet wrapper.') },
            points: [
              q('Vỏ chuối: vi sinh vật ăn, vài tuần là mục.', 'Banana skin: microbes eat it within weeks.'),
              q('Ni lông: gần như không ai có enzyme cắt.', 'Plastic: almost nobody has an enzyme to cut it.'),
              q('Cả hai vẫn nên bỏ đúng thùng.', 'Both still belong in the right bin.')
            ],
            model: q('Mình nói vỏ chuối thì đúng, vi khuẩn với nấm ăn được, vài tuần là mục. Còn vỏ kẹo là nhựa, gần như không con nào có enzyme cắt nổi, nó chỉ vụn ra rồi nằm đó rất lâu. Mà vỏ chuối vứt đây có người trượt ngã. Thôi bỏ cả hai vào thùng đi.', 'I would say yes for the banana skin: bacteria and fungi rot it in weeks. The wrapper is plastic. Hardly anything has an enzyme to cut it, so it crumbles and stays for ages. And someone may slip on the skin. Let us bin both.'),
            explain: q('Túi ghi “tự huỷ” cũng chưa chắc. Có loại chỉ vụn thành mảnh nhỏ, có loại chỉ mục trong nhà máy ủ nóng.', 'Bags marked “degradable” are no sure thing. Some just crumble into bits, others rot just in hot industrial composters.')
          }
        ],
        mission: q('Cân túi rác nhà mình một ngày. Tách riêng vỏ rau, cơm thừa: phần vi khuẩn ăn được chiếm mấy phần?', 'Weigh one day’s rubbish. Set aside peelings and leftovers: what share could microbes eat?')
      },
      review: {
        cards: [
          { id: 'b10cu-r1', front: q('Vi sinh vật phân giải chất bẩn thế nào?', 'How do microbes break waste down?'), back: q('Tiết enzyme cắt nhỏ rồi hấp thụ.', 'They release enzymes, then absorb the bits.') },
          { id: 'b10cu-r2', front: q('Có oxygen thì sản phẩm là gì?', 'With oxygen, what is produced?'), back: q('CO₂ và nước, làm nhanh.', 'CO₂ and water, quickly.') },
          { id: 'b10cu-r3', front: q('Không có oxygen thì sao?', 'And without oxygen?'), back: q('Chậm hơn, sinh ra methane.', 'Slower, giving methane.') },
          { id: 'b10cu-r4', front: q('Vì sao chúng không xử lí hết được chì?', 'Why can they not get rid of lead?'), back: q('Chì là nguyên tố, chỉ gom lại được.', 'Lead is an element; it can just be gathered.') },
          { id: 'b10cu-r5', front: q('Thấy người ngã dưới hầm biogas thì làm gì?', 'Someone collapses in a biogas pit: what do you do?'), back: q('Không xuống. Hô to, gọi 114.', 'Do not go in. Shout and ring 114.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
