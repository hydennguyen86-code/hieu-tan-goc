/* Lesson: c12-cottoncandy — Kẹo bông: sucrose, tinh thể, chất rắn vô định hình, hút ẩm (Hoá học 12, carbohydrate, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-cottoncandy/floss-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PK = '#f9a8d4', WO = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function puff(x, y) { return path('M' + x + ',' + (y + 20) + ' V' + (y + 62), WO, 5) + '<circle cx="' + (x - 16) + '" cy="' + y + '" r="17" fill="' + PK + '"/><circle cx="' + (x + 16) + '" cy="' + y + '" r="17" fill="' + PK + '"/><circle cx="' + x + '" cy="' + (y - 12) + '" r="18" fill="' + PK + '"/><circle cx="' + x + '" cy="' + (y + 10) + '" r="17" fill="' + PK + '"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,92 H86 L80,104 H62 Z', INK, 3) + ball(66, 86, 4, '#ffffff') + ball(76, 84, 4, '#ffffff') + path('M94,70 H112 M105,63 L113,70 L105,77', GY, 4) + puff(144, 44) + sep(186) + ques(293, 84), 126);

  /* learning part 1 */
  var figCry = centred(ball(76, 36, 9, PK) + ball(104, 36, 9, PK) + ball(132, 36, 9, PK) + ball(76, 64, 9, PK) + ball(104, 64, 9, PK) + ball(132, 64, 9, PK) + ball(76, 92, 9, PK) + ball(104, 92, 9, PK) + ball(132, 92, 9, PK), 96);
  var figSpin = centred(rect(82, 46, 44, 36, GY, 6) + path('M126,56 H156 M126,70 H156 M82,56 H56 M82,70 H56', '#db2777', 3) + path('M84,34 Q104,20 124,34 M118,24 L125,35 L112,36', BL, 4) + path('M92,104 Q98,96 92,88 M116,104 Q122,96 116,88', OR, 4), 94);
  var figGlass = centred(ball(72, 42, 9, PK) + ball(96, 32, 9, PK) + ball(122, 44, 9, PK) + ball(142, 66, 9, PK) + ball(84, 68, 9, PK) + ball(110, 70, 9, PK) + ball(70, 94, 9, PK) + ball(100, 96, 9, PK) + ball(130, 92, 9, PK), 94);

  /* learning part 2 */
  var figAir = centred(puff(104, 46), 96);
  var figMelt = centred(path('M58,60 Q104,92 150,60 M58,60 Q104,44 150,60', INK, 5) + '<path d="M70,72 Q104,108 138,72 Q104,84 70,72 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5"/>' + path('M76,40 H132 M84,30 H124', PK, 4), 96);
  var figWet = centred(path('M56,84 Q104,60 152,84', PK, 9) + ball(78, 44, 6, '#7dd3fc') + ball(104, 34, 6, '#7dd3fc') + ball(130, 44, 6, '#7dd3fc') + path('M104,44 V58 M98,52 L104,59 L110,52', BL, 3), 96);

  /* learning part 3 */
  var figWool = centred(rect(58, 36, 92, 56, '#fef08a', 8) + path('M66,52 Q90,40 112,54 Q130,64 144,50 M66,72 Q86,60 106,74 Q126,86 144,72', '#ca8a04', 3), 96);
  var figTooth = centred('<path d="M76,36 Q104,24 132,36 Q144,60 128,100 Q116,104 112,78 H96 Q92,104 80,100 Q64,60 76,36 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + ball(94, 50, 5, OR) + ball(114, 52, 5, OR), 96);

  /* questions */
  var figC1 = card(path('M72,34 L80,104 H128 L136,34', INK, 4) + rect(80, 52, 48, 48, '#fde68a', 3) + path('M104,24 V84 M88,24 H120', INK, 3) + sep(166) + ques(283, 84), 126);
  var figC2 = card(ball(76, 50, 20, '#fecdd3') + path('M76,72 V102', WO, 4) + path('M112,40 Q130,30 148,42 M110,54 Q130,66 150,52 M114,68 Q132,56 148,70', PK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(puff(84, 46) + rect(124, 48, 30, 54, '#ef4444', 6) + sep(174) + ques(287, 84), 126);
  var figP2 = card(path('M60,94 Q104,40 148,94 Z', INK, 4) + ball(94, 82, 2, INK) + ball(108, 78, 2, INK) + ball(120, 84, 2, INK) + sep(168) + ques(284, 84), 126);
  var figP3 = card(rect(56, 60, 100, 44, '#7dd3fc', 4) + ball(82, 46, 12, PK) + rect(114, 36, 20, 20, '#ffffff', 2) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 28, 88, 78, '#ffffff', 4) + ball(104, 66, 24, PK) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(76, 60, 18, PK) + ball(108, 60, 18, '#fde68a') + path('M92,28 V94', RD, 4) + sep(166) + ques(283, 84), 126);
  var figA1 = card(path('M56,72 Q60,106 104,106 Q148,106 152,72 Z', INK, 4) + rect(92, 64, 24, 26, GY, 4) + path('M100,54 Q94,46 100,38 M112,54 Q106,46 112,38', OR, 4) + sep(170) + ques(285, 84), 126);
  var figA2 = card(path('M104,106 V72', INK, 6) + ball(104, 62, 9, GY) + path('M92,58 Q74,40 58,50 M116,58 Q134,40 150,50 M92,66 Q76,62 62,78 M116,66 Q132,62 146,78', '#38bdf8', 4) + sep(168) + ques(284, 84), 126);
  var figA3 = card(puff(84, 46) + ball(138, 66, 13, '#fcd9b6') + path('M138,80 V104', INK, 5) + sep(174) + ques(287, 84), 126);
  var figSummary = centred(puff(104, 46), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-cottoncandy',
    version: 1,
    minutes: 45,
    summary: q('Máy làm đường chảy lỏng, văng thành tia mảnh và nguội ngay nên phân tử không kịp xếp hàng. Kẹo bông là đường rắn lộn xộn, gần hết là không khí.', 'The machine melts sugar, flings it into thin jets and cools it too fast to line up. Cotton candy is a jumbled sugar solid, nearly all air.'),
    terms: [q('tinh thể', 'crystal'), q('vô định hình', 'amorphous'), q('sucrose', 'sucrose'), q('hút ẩm', 'hygroscopic')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Viện Tổng Hợp', verified: '2026-12-27', title: q('Kẹo bông gòn được tạo ra thế nào?', 'How is cotton candy made? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sq_DjU23U_U' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-12-27', title: q('Kẹo bông làm ra sao? (tiếng Anh)', 'How Is Cotton Candy Made?'), url: 'https://www.youtube.com/watch?v=9bNaBpSh0vU' }
    ],
    steps: {
      hook: {
        scenario: q('Chú bán kẹo đổ hai muỗng đường vào máy. Vài giây sau, một đám mây hồng to hơn cái đầu con cuộn quanh que. Cắn một miếng, nó tan mất.', 'The seller pours two spoons of sugar into a machine. Seconds later a pink cloud bigger than your head winds round a stick. One bite and it melts away.'),
        prompt: q('Đường đã thành cái gì?', 'What has the sugar become?'),
        figure: { svg: figHook, alt: q('Hai muỗng đường thành đám mây hồng.', 'Two spoons of sugar becoming a pink cloud.') },
        options: [
          { text: q('Thành một chất mới', 'A new substance') },
          { text: q('Thành bọt như bọt xà phòng', 'A foam like soap suds') },
          { text: q('Vẫn là đường, kéo thành sợi', 'Still sugar, drawn into threads') }
        ],
        answer: 2,
        reveal: q('Đường vẫn là đường, phần lớn không đổi chất. Máy làm nó chảy lỏng rồi văng qua lỗ nhỏ thành những sợi mảnh hơn sợi tóc. Sợi nguội trong chớp mắt, phân tử chưa kịp xếp hàng thì đã đứng yên. Hàng nghìn sợi rối vào nhau, giữ đầy không khí, nên to mà nhẹ.', 'Sugar is still sugar, mostly unchanged. The machine melts it and flings it through tiny holes into threads thinner than hair. They cool in a blink, so molecules freeze in place before lining up. Thousands of threads tangle and hold air, so it is big yet light.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-cottoncandy/floss-lab',
        tasks: [
          { id: 'c12kb-t1', auto: true, text: q('Mở Phân tử đứng thế nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How do the molecules stand. Get 4 cases right on the first guess.') },
          { id: 'c12kb-t2', auto: true, text: q('Mở Kẹo bông sẽ ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What becomes of the floss. Get 4 cases right on the first guess.') },
          { id: 'c12kb-t3', auto: false, text: q('Nhìn hạt đường cát dưới kính lúp hay camera điện thoại phóng to. Con thấy mặt phẳng, cạnh thẳng không? Kể rồi đánh dấu.', 'Look at sugar grains with a magnifier or a zoomed phone camera. Can you see flat faces and straight edges? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ hạt thành sợi', 'From grain to thread'), items: [
              { svg: figCry, alt: q('Phân tử đứng thành hàng.', 'Molecules standing in rows.'), text: q('Trong hạt đường cát, phân tử **sucrose** đứng **thành hàng ngay ngắn**: đó là **tinh thể**.', 'In a sugar grain, **sucrose** molecules stand in **neat rows**: this is a **crystal**.') },
              { svg: figSpin, alt: q('Đầu máy nóng quay, văng ra các tia.', 'A hot spinning head flinging out jets.'), text: q('Đầu máy **nóng** làm đường **chảy lỏng**, rồi **quay nhanh**, văng đường qua **lỗ nhỏ**.', 'The **hot** head **melts** the sugar, then **spins fast**, flinging it through **tiny holes**.') },
              { svg: figGlass, alt: q('Phân tử đứng lộn xộn.', 'Molecules in a jumble.'), text: q('Tia đường **nguội tức thì**. Phân tử **không kịp xếp hàng**: chất rắn **vô định hình**, giống thuỷ tinh.', 'The jets **cool at once**. Molecules **have no time to line up**: an **amorphous** solid, like glass.') }
          ] },
          { type: 'check', question: mc('c12kb-c1', 'predict',
            q('Pha nước đường thật đặc, treo một sợi chỉ vào giữa rồi để yên hơn một tuần. Trên sợi chỉ có gì?', 'Make very thick sugar water, hang a thread in it and leave it for over a week. What appears on the thread?'),
            [
              [q('Sợi kẹo bông mềm', 'Soft cotton candy'), q('Có gì kéo đường thành sợi ở đây không?', 'Is anything pulling sugar into threads here?')],
              [q('Những tinh thể đường to, có cạnh', 'Big sugar crystals with straight edges'), q('Phân tử có nhiều ngày để tìm đúng chỗ đứng.', 'Molecules had days to find their places.'), true],
              [q('Không có gì, đường biến mất', 'Nothing; the sugar vanishes'), q('Đường đã tan thì đi đâu được?', 'Where could dissolved sugar go?')],
              [q('Một hàng kiến đang tập đi trên dây, vì chúng nghe đồn dưới hồ nước ngọt ấy có một rạp xiếc mới mở cửa', 'A line of ants practising the tightrope, for they heard a new circus had opened over the sweet lake down there'), q('Kiến có đi xem xiếc không?', 'Do ants go to the circus?')]
            ],
            q('Đó là cách làm đường phèn. Chậm thì thành tinh thể, nhanh thì lộn xộn.', 'That is how rock sugar is made. Slow gives crystals, fast gives a jumble.'),
            { svg: figC1, alt: q('Sợi chỉ treo trong nước đường.', 'A thread hanging in sugar water.') }) },
          { type: 'chain', title: q('To, tan nhanh, mau xẹp', 'Big, quick to melt, quick to sag'), items: [
              { svg: figAir, alt: q('Đám mây hồng trên que.', 'A pink cloud on a stick.'), text: q('Sợi rối vào nhau, **giữ không khí** ở giữa. Vì vậy **to mà nhẹ**.', 'Tangled threads **hold air** between them. So it is **big yet light**.') },
              { svg: figMelt, alt: q('Sợi đường chạm vào miệng.', 'Sugar threads touching a mouth.'), text: q('Sợi rất mảnh nên gặp **nước miếng** ở **khắp nơi cùng lúc**, tan ngay.', 'The threads are so thin that **saliva** reaches them **everywhere at once** and they dissolve.') },
              { svg: figWet, alt: q('Hơi nước đậu xuống sợi đường.', 'Water vapour landing on a thread.'), text: q('Đường **hút ẩm**. Hơi nước làm sợi **mềm, dính, xẹp**, rồi có khi **thành hạt lại**.', 'Sugar **draws in moisture**. Vapour makes threads **soft and sticky**; they sag, and may **turn grainy again**.') }
          ] },
          { type: 'check', question: mc('c12kb-c2', 'explain',
            q('Kẹo mút trong suốt, kẹo bông lại đục, dù cả hai đều là đường rắn lộn xộn. Vì sao?', 'A lollipop is clear while cotton candy is cloudy, though both are jumbled solid sugar. Why?'),
            [
              [q('Kẹo bông bị bẩn', 'Cotton candy is dirty'), q('Đường mới tinh làm ra có đục không?', 'Is it cloudy with brand new sugar?')],
              [q('Kẹo bông là chất khác', 'Cotton candy is another substance'), q('Hai loại ngọt có giống nhau không?', 'Do both taste of sugar?')],
              [q('Vô số sợi mảnh hắt ánh sáng đi khắp nơi', 'Countless thin threads bounce light everywhere'), q('Mỗi mặt sợi làm lệch tia sáng một chút.', 'Each surface bends light a little.'), true],
              [q('Kẹo bông mắc cỡ khi bị nhìn xuyên qua nên nó quấn thêm nhiều lớp áo cho kín, còn kẹo mút thì dạn dĩ', 'Cotton candy is shy about being seen through, so it wraps up in layers, while lollipops are bold'), q('Kẹo có biết mắc cỡ không?', 'Can sweets be shy?')]
            ],
            q('Tuyết trắng dù băng trong suốt cũng vì vậy. Nghiền viên kẹo mút ra, bột của nó cũng trắng.', 'Snow is white though ice is clear, for the same reason. Crush a lollipop and its powder is white too.'),
            { svg: figC2, alt: q('Cây kẹo mút và những sợi đường.', 'A lollipop and sugar threads.') }) },
          { type: 'chain', title: q('Cùng một cách làm', 'The same trick elsewhere'), items: [
              { svg: figWool, alt: q('Tấm bông vàng có nhiều sợi.', 'A yellow pad full of fibres.'), text: q('**Bông thuỷ tinh** cách nhiệt cũng làm bằng cách **quay văng** thuỷ tinh nóng chảy. **Đừng sờ tay trần**.', '**Glass wool** insulation is also made by **spinning out** molten glass. **Do not touch it bare-handed**.') },
              { svg: figTooth, alt: q('Chiếc răng có vi khuẩn.', 'A tooth with bacteria.'), text: q('Kẹo tan, **đường vẫn còn**. Vi khuẩn miệng đổi nó thành **axit** làm **mòn men răng**.', 'The candy melts but the **sugar remains**. Mouth bacteria turn it into **acid** that **wears down enamel**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi đường chỉ chảy ra rồi đông lại. Thật ra ở nhiệt độ ấy một ít đường đã bắt đầu vỡ thành chất khác.', 'We say sugar just melts and sets. In fact at that heat a little of it starts breaking down into other substances.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phân tử có thời gian xếp hàng không? Nguội nhanh hay chậm?', 'Ask: do molecules have time to line up? Fast or slow cooling?') },
        keyPoints: [
          { svg: figGlass, alt: q('Nguội nhanh thì lộn xộn.', 'Fast cooling, a jumble.'), text: q('Không kịp xếp thành tinh thể.', 'No time to form crystals.') },
          { svg: figAir, alt: q('Gần hết là không khí.', 'Nearly all air.'), text: q('To không có nghĩa là nhiều đường.', 'Big does not mean much sugar.') },
          { svg: figWet, alt: q('Sợ hơi ẩm.', 'Damp is its enemy.'), text: q('Đường hút nước, sợi mềm rồi xẹp.', 'Sugar takes in water and sags.') }
        ],
        links: [
          { lesson: 'c12-sucrose', note: q('Con đã biết sucrose gồm glucose và fructose nối nhau. Trong máy kẹo bông, mối nối ấy phần lớn vẫn còn nguyên.', 'You know sucrose is glucose joined to fructose. In a candy floss machine that link mostly stays whole.') },
          { lesson: 'c12-glucose', note: q('Khi vào ruột, sucrose bị cắt ra, và glucose đi vào máu.', 'In the gut sucrose is cut, and glucose goes into the blood.') }
        ]
      },
      practice: {
        questions: [
          mc('c12kb-p1', 'find-error',
            q('Bạn nói: “Kẹo bông to hơn cả lon nước ngọt nên chắc chắn nhiều đường hơn.” Nhầm ở đâu?', 'A friend says, “Cotton candy is bigger than a can of soda, so it surely has more sugar.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bóp nhẹ cây kẹo lại thì nó còn bao nhiêu?', 'Squeeze it: how much is left?')],
              [q('Phải nói là kẹo bông không có đường', 'It should say cotton candy has no sugar'), q('Vậy vị ngọt ở đâu ra?', 'Then where is the sweetness from?')],
              [q('Phải nói là lon nước ngọt nặng vì nó chứa rất nhiều bong bóng, mà bong bóng thì nặng hơn mọi loại đường', 'It should say a can is heavy because it is full of bubbles, and bubbles weigh more than any kind of sugar'), q('Bong bóng chứa gì bên trong?', 'What is inside a bubble?')],
              [q('Gần hết thể tích là không khí; phải so khối lượng', 'Nearly all its volume is air; compare mass instead'), q('To và nặng là hai chuyện khác nhau.', 'Big and heavy are two things.'), true]
            ],
            q('Một cây kẹo bông thường ít đường hơn một lon nước ngọt. Nhưng cả hai đều là đường, nên đều chỉ để lâu lâu vui một lần.', 'A stick usually has less sugar than a can of soda. Yet both are sugar, so both are for a treat now and then.'),
            { svg: figP1, alt: q('Kẹo bông cạnh một lon nước.', 'Cotton candy beside a can.') }),
          mc('c12kb-p2', 'what-if',
            q('Chú bán kẹo lỡ đổ đường xay mịn như bột vào máy thay cho đường hạt. Dễ xảy ra chuyện gì?', 'The seller pours powder-fine sugar into the machine instead of grains. What is likely?'),
            [
              [q('Kẹo to gấp đôi', 'The candy is twice as big'), q('Bột có nằm lại đủ lâu để chảy không?', 'Does powder stay long enough to melt?')],
              [q('Kẹo hoá mặn', 'The candy turns salty'), q('Xay nhỏ có đổi chất không?', 'Does grinding change the substance?')],
              [q('Bột lọt qua lỗ bay ra khi chưa kịp chảy, không thành sợi', 'Powder flies out through the holes before melting, so no threads'), q('Phải lỏng thì mới kéo được thành sợi.', 'It must be liquid to be drawn into threads.'), true],
              [q('Máy hắt hơi vì bụi đường chui vào mũi, làm kẹo bay khắp hội chợ và ai cũng được ăn miễn phí tới tối', 'The machine sneezes as sugar dust gets up its nose, so candy flies all over the fair and everybody eats free'), q('Máy có mũi không?', 'Does a machine have a nose?')]
            ],
            q('Bụi đường bay mù trong phòng kín còn dễ cháy. Vì vậy máy kẹo bông dùng đường hạt to.', 'A cloud of sugar dust in a closed room can even catch fire. So these machines use coarse grains.'),
            { svg: figP2, alt: q('Đống đường xay mịn.', 'A heap of fine sugar.') }),
          mc('c12kb-p3', 'explain',
            q('Có con gấu mèo quen rửa đồ ăn, nhúng kẹo bông xuống nước và kẹo biến mất. Cục đường phèn nặng bằng vậy thì tan rất lâu. Vì sao?', 'A raccoon that dips its food put cotton candy in water and it vanished. Rock sugar of the same mass dissolves slowly. Why?'),
            [
              [q('Đường phèn không tan được', 'Rock sugar cannot dissolve'), q('Người ta có nấu chè bằng đường phèn không?', 'Do people cook sweet soup with it?')],
              [q('Sợi mảnh có diện tích chạm nước lớn hơn rất nhiều', 'Thin threads have far more surface touching water'), q('Nước bám được khắp nơi cùng một lúc.', 'Water works on it everywhere at once.'), true],
              [q('Gấu mèo ăn mất lúc không ai nhìn', 'The raccoon ate it unseen'), q('Trong nước còn vị ngọt không?', 'Is the water sweet?')],
              [q('Kẹo bông nhẹ nên bay đi', 'It is light, so it flew off'), q('Vật ướt thì bay lên hay chìm xuống?', 'Do wet things fly or sink?')]
            ],
            q('Muốn tan nhanh thì làm nhỏ, khuấy và dùng nước ấm. Viên thuốc sủi bọt cũng dựa vào ý này.', 'To dissolve fast: make it small, stir, use warm water. Fizzy tablets use the same idea.'),
            { svg: figP3, alt: q('Kẹo bông và đường phèn trên mặt nước.', 'Cotton candy and rock sugar above water.') }),
          {
            id: 'c12kb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cây kẹo bông làm từ 30 g đường, chiếm thể tích 2 500 cm³. Đường rắn có khối lượng riêng 1,5 g/cm³. Không khí chiếm bao nhiêu phần trăm thể tích cây kẹo?', 'A stick of cotton candy holds 30 g of sugar and takes up 2 500 cm³. Solid sugar has a density of 1.5 g/cm³. What percentage of its volume is air?'),
            figure: { svg: figP4, alt: q('Cây kẹo bông trong khung.', 'Cotton candy in a frame.') },
            answer: 99.2, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 0.8, feedback: q('Đó là phần của đường. Phần còn lại là gì?', 'That is the share of sugar. What is the rest?') },
              { value: 98.8, feedback: q('Con trừ thẳng số gam. Chỗ đường ấy chiếm mấy xentimét khối?', 'You subtracted the grams. How many cubic centimetres does that sugar fill?') }
            ],
            wrongFeedback: q('Tính thể tích phần đường rắn trước.', 'Find the volume of the solid sugar first.'),
            hint: q('30 chia 1,5 được 20 cm³. Lấy 2 500 trừ đi rồi chia.', '30 over 1.5 is 20 cm³. Take it from 2,500, then divide.'),
            explain: q('Vì vậy cắn một miếng to mà lưỡi chỉ gặp chút xíu đường.', 'So a big bite gives your tongue just a little sugar.')
          },
          {
            id: 'c12kb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hạt đường tới sợi kẹo: xếp thứ tự.', 'From sugar grain to candy thread: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đổ đường hạt vào đầu máy đang nóng', 'Pour grains into the hot head') },
              { text: q('Đường chảy thành chất lỏng', 'The sugar melts into a liquid') },
              { text: q('Đầu máy quay, đường văng qua lỗ nhỏ', 'The head spins and flings it through tiny holes') },
              { text: q('Gặp không khí mát, tia đường đông thành sợi', 'In cool air the jets set as threads') }
            ],
            wrongFeedback: q('Rắn thì không chui qua lỗ được.', 'A solid cannot squeeze through holes.'),
            hint: q('Đổ, chảy, văng, đông.', 'Pour, melt, fling, set.'),
            explain: q('Bước cuối xảy ra trong chớp mắt, vì sợi quá mảnh nên mất nhiệt rất nhanh.', 'The last step takes a blink, as threads so thin lose heat very quickly.')
          },
          mc('c12kb-p6', 'compute',
            q('Trong ruột: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose. Có 51,3 g sucrose (342 g/mol), nước là 18 g/mol. Thu được tổng cộng bao nhiêu gam đường đơn?', 'In the gut: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose. There are 51.3 g of sucrose (342 g/mol); water is 18 g/mol. What total mass of simple sugars forms?'),
            [
              [q('54 g', '54 g'), q('Cộng thêm 0,15 mol nước.', 'Add 0.15 mol of water.'), true],
              [q('27 g', '27 g'), q('Đó mới là glucose. Còn chất kia?', 'That is just the glucose. What about the other?')],
              [q('2,7 g', '2.7 g'), q('Đó là phần nước đã dùng.', 'That is the water used.')],
              [q('56,7 g', '56.7 g'), q('Mỗi phân tử sucrose cần mấy phân tử nước?', 'How many waters does each sucrose need?')]
            ],
            q('Khối lượng tăng nhẹ vì nước nhập vào. Cơ thể nhận hết chỗ đường đơn ấy rất nhanh.', 'The mass rises slightly as water joins in. The body takes up those simple sugars very fast.'),
            { svg: figP6, alt: q('Phân tử sucrose bị cắt đôi.', 'A sucrose molecule being cut in two.') })
        ]
      },
      apply: {
        intro: q('Chảo máy đang quay ở hội chợ, vòi tưới cỏ, và em bé mê kẹo.', 'A spinning pan at the fair, a lawn sprinkler, and a child who loves candy.'),
        questions: [
          mc('c12kb-a1', 'real-world',
            q('Ở hội chợ, em con thò tay vào chảo máy đang quay để hớt sợi kẹo. Con làm gì?', 'At a fair, your little sibling reaches into the spinning pan to grab some threads. What do you do?'),
            [
              [q('Kéo tay em ra ngay; để người bán cuốn bằng que', 'Pull the hand back at once; let the seller wind it on a stick'), q('Đầu máy ở giữa nóng hơn nước sôi nhiều.', 'The head in the middle is far hotter than boiling water.'), true],
              [q('Bảo em làm nhanh lên', 'Tell them to be quick'), q('Chạm nhanh thì có hết nóng không?', 'Does a quick touch make it cool?')],
              [q('Cho em đeo bao tay ni lông thật dày rồi cứ hớt thoải mái, vì ni lông không thấm nước nên chắc không thấm nóng', 'Put thick plastic gloves on them and let them grab away, for plastic keeps out water so it must keep out heat too'), q('Ni lông gặp đồ nóng thì sao?', 'What does plastic do near heat?')],
              [q('Thổi cho máy nguội', 'Blow on it to cool it'), q('Hơi thở có làm nguội máy đang bật không?', 'Can breath cool a running machine?')]
            ],
            q('Lỡ bỏng: xả nước mát chảy nhẹ chừng 20 phút, không bôi kem đánh răng hay chườm đá. Bỏng rộng, phồng nhiều thì đi viện.', 'If burned: run cool water gently for about 20 minutes, no toothpaste or ice. For a large or badly blistered burn, go to hospital.'),
            { svg: figA1, alt: q('Chảo máy kẹo bông có đầu nóng.', 'A candy floss pan with a hot head.') }),
          mc('c12kb-a2', 'connect',
            q('Vòi tưới cỏ quay tít, nước bắn ra thành nhiều tia khắp bốn phía. Giống điều gì trong bài?', 'A lawn sprinkler whirls and water shoots out in jets on all sides. What in the lesson is this like?'),
            [
              [q('Kẹo để lâu bị xẹp', 'Old candy going flat'), q('Vòi tưới có đang xẹp không?', 'Is the sprinkler going flat?')],
              [q('Tinh thể xếp thành hàng', 'Crystals in rows'), q('Nước có đứng yên một chỗ không?', 'Is the water staying in place?')],
              [q('Vi khuẩn làm ra axit', 'Bacteria making acid'), q('Trên bãi cỏ có răng nào không?', 'Are there teeth on the lawn?')],
              [q('Đường lỏng rời đầu máy đang quay', 'Liquid sugar leaving the whirling head'), q('Quay nhanh mà không bị giữ lại thì bay ra.', 'Whirl fast with nothing to hold it and out it goes.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tia nước vỡ thành giọt, còn đường đặc quánh nên kéo dài thành sợi rồi đông lại.', 'The picture breaks at one point: water jets break into drops, while syrupy sugar stretches into threads and sets.'),
            { svg: figA2, alt: q('Vòi tưới cỏ đang quay.', 'A whirling lawn sprinkler.') }),
          {
            id: 'c12kb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Kẹo bông tan hết trong miệng rồi, không dính răng, nên ngày nào cũng ăn được.” Con nói gì?', 'Your little sibling says, “Cotton candy melts away and does not stick to teeth, so I can have it every day.” What do you say?'),
            figure: { svg: figA3, alt: q('Kẹo bông và em bé.', 'Cotton candy and a child.') },
            points: [
              q('Tan không phải là mất: đường còn trong nước miếng, bám quanh răng.', 'Melted is not gone: the sugar stays in saliva around the teeth.'),
              q('Vi khuẩn đổi đường thành axit, ăn mòn men răng.', 'Bacteria turn sugar into acid, which wears away enamel.'),
              q('Cách hay: lâu lâu một cây, ăn xong uống nước, tối đánh răng.', 'A good way: now and then, drink water after, brush at night.')
            ],
            model: q('Con nói em là kẹo tan chứ đường đâu có mất, nó nằm trong nước miếng, len vào kẽ răng. Vi khuẩn trong miệng ăn đường rồi nhả axit làm mòn men răng. Đi hội chợ thì hai đứa chia nhau một cây cho vui, ăn xong uống nước, tối về đánh răng kĩ.', 'I say the candy melts but the sugar is not gone; it sits in saliva and slips between teeth. Mouth bacteria eat it and give off acid that wears down enamel. At the fair we share a stick for fun, drink water afterwards and brush well at night.'),
            explain: q('Không cần sợ hay cấm kẹo. Ăn chung một lần rồi thôi thì đỡ hại răng hơn nhấm nháp cả buổi.', 'No need to fear or ban sweets. Having them at one go is kinder to teeth than nibbling all afternoon.')
          }
        ],
        mission: q('Lấy hai viên kẹo cứng trong suốt. Một viên bỏ hũ khô đậy kín, một viên đặt trên đĩa trong bếp. Đoán trước: ba ngày sau viên nào dính, viên nào đục? Sờ thử rồi ghi lại. Đừng để kiến tìm thấy trước con.', 'Take two clear hard sweets. Seal one in a dry jar and leave one on a plate in the kitchen. Guess first: after three days, which is sticky, which is cloudy? Touch and note it. Do not let the ants get there before you.')
      },
      review: {
        cards: [
          { id: 'c12kb-r1', front: q('Kẹo bông làm bằng gì?', 'What is cotton candy made of?'), back: q('Đường, và rất nhiều không khí.', 'Sugar, and a lot of air.') },
          { id: 'c12kb-r2', front: q('Vì sao phân tử đứng lộn xộn?', 'Why are the molecules jumbled?'), back: q('Nguội quá nhanh, không kịp xếp hàng.', 'They cooled too fast to line up.') },
          { id: 'c12kb-r3', front: q('Vì sao nó tan nhanh?', 'Why does it dissolve fast?'), back: q('Sợi mảnh, diện tích chạm nước rất lớn.', 'Thin threads, a huge wet surface.') },
          { id: 'c12kb-r4', front: q('Vì sao phải buộc kín bịch?', 'Why tie the bag tightly?'), back: q('Đường hút ẩm rồi xẹp.', 'Sugar takes in damp and sags.') },
          { id: 'c12kb-r5', front: q('Kẹo tan rồi, đường còn không?', 'Once it melts, is the sugar gone?'), back: q('Còn, nằm quanh răng.', 'No, it stays around your teeth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
