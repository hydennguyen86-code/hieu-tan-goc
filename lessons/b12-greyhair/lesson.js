/* Lesson: b12-greyhair — Tóc bạc: melanin, tế bào gốc hắc tố, gene và môi trường (Sinh học 12, di truyền người, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-greyhair/hair-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', DK = '#57534e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function skin(x) { return '<path d="M' + (x - 44) + ',52 H' + (x - 12) + ' Q' + (x - 14) + ',76 ' + (x - 16) + ',84 Q' + (x - 14) + ',98 ' + x + ',98 Q' + (x + 14) + ',98 ' + (x + 16) + ',84 Q' + (x + 14) + ',76 ' + (x + 12) + ',52 H' + (x + 44) + ' V104 H' + (x - 44) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function strand(x, c) { return path('M' + x + ',90 V20', INK, 11) + path('M' + x + ',89 V21', c, 6); }
  function cell(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="5" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function arrow(x, y, w) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8) + ',' + (y - 8) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + 8), INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M62,84 Q100,30 146,48', INK, 11) + path('M62,84 Q100,30 146,48', '#fff', 6) + path('M104,51 Q124,41 146,48', DK, 6) + sep(168) + ques(284, 84), 126);

  /* learning part 1 */
  var figFollicle = centred(skin(102) + strand(102, '#e7e5e4'), 98);
  var figPigment = centred(skin(102) + strand(102, DK) + cell(92, 92, '#7c2d12') + cell(112, 92, '#7c2d12'), 98);
  var figWhite = centred(skin(102) + strand(102, '#fff') + path('M124,24 L134,16 M126,38 H140 M80,24 L70,16 M78,38 H64', OR, 3.5), 98);

  /* learning part 2 */
  var figStem = centred(ball(74, 62, 14, '#c4b5fd') + arrow(94, 62, 20) + cell(134, 48, '#7c2d12') + ball(134, 78, 10, '#c4b5fd'), 98);
  var figEmpty = centred(rect(64, 34, 76, 62, '#f8fafc', 8) + path('M64,52 H140', INK, 3) + ball(84, 80, 8, '#c4b5fd') + path('M104,72 L120,88 M120,72 L104,88', RD, 4), 98);
  var figStress = centred('<path d="M104,22 L82,60 H98 L88,98 L124,52 H106 L118,22 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>', 97);

  /* learning part 3 */
  var figGene = centred(path('M84,26 Q112,44 84,62 Q56,80 84,98 M84,26 Q56,44 84,62 Q112,80 84,98', BL, 4) + path('M70,44 H98 M70,80 H98', INK, 3) + ball(130, 44, 9, '#fca5a5') + ball(130, 80, 9, '#fca5a5'), 96);
  var figLife = centred(rect(60, 62, 54, 12, '#fff', 2) + rect(114, 62, 16, 12, '#fb923c', 2) + path('M136,58 Q130,48 138,40 Q146,32 138,24', GY, 4) + path('M64,92 L132,34', RD, 5), 99);

  /* questions */
  var figC1 = card(path('M60,92 H146', INK, 4) + path('M70,90 V56 M84,90 V52 M116,90 V54 M130,90 V56', DK, 5) + path('M100,58 V24', INK, 8) + path('M100,57 V25', '#fff', 4) + sep(166) + ques(283, 84), 126);
  var figC2 = card('<path d="M112,28 Q84,34 84,62 Q84,90 112,96 Q74,102 64,62 Q74,20 112,28 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(140) + ques(270, 84), 126);
  var figP1 = card(rect(66, 44, 60, 52, '#fff', 6) + rect(74, 30, 44, 14, '#e2e8f0', 3) + sep(150) + ques(275, 84), 126);
  var figP2 = card(ball(78, 62, 14, '#c4b5fd') + arrow(98, 62, 18) + cell(132, 62, '#7c2d12') + sep(162) + ques(281, 84), 126);
  var figP3 = card(ball(78, 56, 18, SK) + ball(130, 56, 18, SK) + path('M62,48 Q78,28 94,48', DK, 8) + path('M114,48 Q130,28 146,48', INK, 9) + path('M114,48 Q130,28 146,48', '#fff', 5) + sep(168) + ques(284, 84), 126);
  var figP4 = card(path('M62,46 H144', INK, 11) + path('M63,46 H84', '#fff', 6) + path('M84,46 H143', DK, 6) + path('M62,74 H144 M62,68 V80 M84,68 V80 M144,68 V80', INK, 3) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M64,94 V36 M76,94 V34 M100,94 V34 M112,94 V36 M136,94 V38', DK, 5) + path('M88,94 V30 M124,94 V32', INK, 7) + path('M88,93 V31 M124,93 V33', '#fff', 3) + sep(158) + ques(279, 84), 126);
  var figA1 = card(rect(78, 42, 46, 54, '#c4b5fd', 8) + rect(90, 28, 22, 14, '#64748b', 3) + path('M90,64 H112 M90,78 H106', INK, 4) + sep(150) + ques(275, 84), 126);
  var figA2 = card(rect(60, 48, 84, 32, '#cbd5e1', 5) + rect(74, 26, 56, 22, '#fff', 2) + rect(74, 72, 56, 26, '#fff', 2) + path('M82,34 H120 M82,41 H110', BL, 3) + sep(166) + ques(283, 84), 126);
  var figA3 = card(ball(102, 66, 28, SK) + path('M76,56 Q102,24 128,56', INK, 13) + path('M76,56 Q102,24 128,56', DK, 8) + path('M92,42 L88,36 M104,38 V31 M116,43 L121,37', '#fff', 4) + path('M92,68 H94 M110,68 H112', INK, 5) + path('M94,82 Q102,76 110,82', INK, 3) + sep(152) + ques(276, 84), 126);
  var figSummary = centred(skin(102) + strand(102, '#fff') + path('M124,24 L134,16 M126,38 H140 M80,24 L70,16 M78,38 H64', OR, 3.5), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-greyhair',
    version: 1,
    minutes: 45,
    summary: q('Tóc có màu nhờ tế bào hắc tố ở đáy nang thêm melanin lúc sợi mọc ra. Khi kho tế bào gốc hắc tố cạn hay mắc kẹt, sợi mới mọc trắng.', 'Pigment cells at the base of the follicle add melanin as hair grows. When their stem cells run out or get stuck, new hair comes out white.'),
    terms: [q('nang tóc', 'hair follicle'), q('tế bào hắc tố', 'melanocyte'), q('melanin', 'melanin'), q('tế bào gốc', 'stem cell')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-27', title: q('Nguyên nhân khiến tóc bạc sớm', 'What makes hair go grey early (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_yiqTCGbj2g' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Tóc bạc có đen lại được không? (tiếng Anh)', 'Can grey hair be reversed?'), url: 'https://www.youtube.com/watch?v=Yi6ruj1VJ_U' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ nhổ một sợi tóc rồi đưa ra ánh đèn. Nửa phía ngọn còn đen, nửa phía gốc trắng tinh.', 'Mum pulls out a hair and holds it to the light. The half near the tip is still black; the half near the root is pure white.'),
        prompt: q('Vì sao nửa gốc lại trắng?', 'Why is the root half white?'),
        figure: { svg: figHook, alt: q('Sợi tóc nửa trắng nửa sẫm.', 'A hair part white, part dark.') },
        options: [
          { text: q('Dầu gội tẩy mất màu', 'Shampoo bleached it') },
          { text: q('Nắng làm phai màu', 'The sun faded it') },
          { text: q('Lúc mọc ra, nó không được thêm màu', 'It got no colour as it grew') }
        ],
        answer: 2,
        reveal: q('Tóc mọc ra từ gốc, nên nửa phía gốc là phần mới nhất. Ở đáy nang tóc có tế bào thêm màu vào sợi đang mọc. Khi chúng ngưng việc, sợi vẫn dài ra nhưng không có màu. Nếu do nắng hay dầu gội thì ngọn phải nhạt trước, vì ngọn ở ngoài lâu hơn.', 'Hair grows from the root, so the root half is the newest part. At the base of the follicle, cells add colour to the growing hair. When they stop, the hair still grows but has no colour. Sun or shampoo would have faded the tip first, since it has been outside longer.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-greyhair/hair-lab',
        tasks: [
          { id: 'b12tb-t1', auto: true, text: q('Mở Sợi tóc màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour is the hair. Get 4 cases right on the first guess.') },
          { id: 'b12tb-t2', auto: true, text: q('Mở Tin được tới đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How far to believe. Get 4 cases right on the first guess.') },
          { id: 'b12tb-t3', auto: false, text: q('Hỏi ba, mẹ hoặc ông bà: sợi tóc bạc đầu tiên xuất hiện năm bao nhiêu tuổi? Hỏi hai người trong nhà rồi so. Đánh dấu khi xong.', 'Ask a parent or grandparent how old they were at their first grey hair. Ask two people in the family and compare. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Màu của sợi tóc', 'The colour of a hair'), items: [
              { svg: figFollicle, alt: q('Sợi tóc mọc từ một cái túi trong da.', 'A hair growing from a pocket in the skin.'), text: q('Tóc mọc ra từ **nang tóc**, một cái túi nhỏ trong da. Phần mình thấy là **tế bào chết** đầy **keratin**.', 'Hair grows from a **follicle**, a tiny pocket in the skin. The part we see is **dead cells** packed with **keratin**.') },
              { svg: figPigment, alt: q('Hai tế bào sẫm màu ở đáy nang.', 'Two dark cells at the base.'), text: q('Ở đáy nang có **tế bào hắc tố**. Chúng đưa hạt **melanin** vào sợi tóc **lúc sợi đang mọc**.', 'At the base sit **melanocytes**. They pass grains of **melanin** into the hair **while it is growing**.') },
              { svg: figWhite, alt: q('Sợi tóc trắng, ánh sáng toả quanh.', 'A white hair with light all round.'), text: q('Không có melanin thì sợi tóc **không màu**. Ánh sáng **tán xạ** trong đó nên mình thấy **trắng**.', 'With no melanin the hair is **colourless**. Light **scatters** inside it, so we see **white**.') }
          ] },
          { type: 'check', question: mc('b12tb-c1', 'predict',
            q('Người ta hay nói: nhổ một sợi bạc thì mọc ra thêm mấy sợi bạc khác. Nhổ thử một sợi thì quanh đó sẽ ra sao?', 'People say: pull out one grey hair and several more will grow. If you do pull one, what happens around it?'),
            [
              [q('Mọc thêm ba sợi bạc', 'Three more grey ones grow'), q('Mỗi lỗ nang mọc được mấy sợi do việc nhổ sinh ra?', 'Does pulling create new follicles?')],
              [q('Không thêm sợi bạc nào, vì mỗi nang tự lo màu của mình', 'No extra grey hairs, as each follicle sees to its own colour'), q('Nang bên cạnh không biết chuyện gì vừa xảy ra.', 'The follicle next door is not affected.'), true],
              [q('Tóc quanh đó đen hơn', 'Hair nearby gets blacker'), q('Nang bên cạnh có nhận thêm melanin không?', 'Do the neighbours receive extra melanin?')],
              [q('Các sợi bên cạnh sợ quá mà bạc trắng theo cho giống bạn, vì tóc sống thành đàn nên hay bắt chước nhau', 'The hairs next to it turn white with fright to match their friend, since hairs live in herds and copy one another'), q('Phần tóc ta thấy còn sống để sợ không?', 'Is the hair we see alive, to be afraid?')]
            ],
            q('Nhưng cũng đừng nhổ: sợi mọc lại vẫn bạc, và nhổ hoài thì nang có thể hỏng, tóc thưa đi.', 'Still, do not pull: the new hair is grey too, and constant pulling can ruin follicles and thin the hair.'),
            { svg: figC1, alt: q('Một sợi trắng giữa các sợi sẫm.', 'One white hair among dark ones.') }) },
          { type: 'chain', title: q('Kho tế bào gốc', 'The store of stem cells'), items: [
              { svg: figStem, alt: q('Tế bào gốc sinh ra tế bào hắc tố và một tế bào gốc.', 'A stem cell giving a pigment cell and a stem cell.'), text: q('Mỗi lần tóc rụng và mọc lại, cần **lứa tế bào hắc tố mới**. Chúng sinh ra từ **tế bào gốc** trong nang.', 'Each time a hair falls and regrows, **new melanocytes** are needed. They come from **stem cells** in the follicle.') },
              { svg: figEmpty, alt: q('Cái hộp gần cạn.', 'A nearly empty box.'), text: q('Theo năm tháng, tế bào gốc **cạn dần**. Ở chuột già, nhiều tế bào **mắc kẹt**, không thành tế bào hắc tố.', 'Over the years the stem cells **run low**. In old mice many also get **stuck** and never become melanocytes.') },
              { svg: figStress, alt: q('Tia chớp.', 'A bolt of lightning.'), text: q('Ở **chuột** bị căng thẳng mạnh, dây thần kinh tiết **noradrenaline**. Tế bào gốc **biến đổi hết một lượt**, kho cạn luôn.', 'In badly stressed **mice**, nerves release **noradrenaline**. The stem cells **all convert at once** and the store is empty.') }
          ] },
          { type: 'check', question: mc('b12tb-c2', 'explain',
            q('Truyện kể có người lo quá, chỉ một đêm mà mái tóc dài bạc trắng từ gốc tới ngọn. Vì sao chuyện ấy khó tin?', 'In stories someone worries so much that long hair turns white from root to tip in one night. Why is that hard to believe?'),
            [
              [q('Vì ban đêm tóc không mọc', 'Hair does not grow at night'), q('Tóc có nghỉ mọc lúc con ngủ không?', 'Does hair stop growing while you sleep?')],
              [q('Vì lo lắng không liên quan gì tới tóc', 'Worry has nothing to do with hair'), q('Ở chuột người ta đã thấy điều gì?', 'What was seen in mice?')],
              [q('Phần tóc đã mọc là tế bào chết; melanin nằm sẵn trong đó không tự mất đi', 'Grown hair is dead cells, and the melanin already inside does not just vanish'), q('Chỉ phần mới mọc mới đổi màu được.', 'New growth is the part that can change.'), true],
              [q('Vì tóc phải xin phép từng sợi một, mà cả đầu có hàng trăm nghìn sợi thì một đêm không thể nào kí xong giấy', 'Every hair has to ask leave one by one, and with a hundred thousand of them the papers cannot be signed in a night'), q('Sợi tóc có cần xin phép ai không?', 'Does a hair need permission?')]
            ],
            q('Có một bệnh làm rụng nhanh tóc sẫm mà chừa lại tóc trắng. Có lẽ những chuyện kể ấy bắt đầu từ đó.', 'There is an illness in which dark hairs fall out fast and white ones stay. Perhaps the stories began there.'),
            { svg: figC2, alt: q('Mặt trăng.', 'The moon.') }) },
          { type: 'chain', title: q('Sớm hay muộn', 'Early or late'), items: [
              { svg: figGene, alt: q('Chuỗi DNA và hai chấm.', 'A DNA helix and two dots.'), text: q('Bạc sớm hay muộn phần lớn do **gene**. **Nhiều gene** cùng góp phần, nên trong một nhà cũng không ai giống ai.', 'Early or late is mostly down to **genes**. **Many genes** take part, so even in one family no two people match.') },
              { svg: figLife, alt: q('Điếu thuốc bị gạch.', 'A crossed-out cigarette.'), text: q('Môi trường cũng góp phần. Bạc sớm hay đi cùng **hút thuốc**, có khi cùng bệnh **tuyến giáp** hay **thiếu B12**.', 'Surroundings count too. Early grey often goes with **smoking**, and at times with **thyroid** illness or a **lack of B12**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Nhiều điều về tế bào gốc được thấy ở chuột. Người có thể khác, và các nhà khoa học còn đang tìm hiểu.', 'Much of what we know about these stem cells comes from mice. People may differ, and research is still going on.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đoạn tóc này mọc lúc nào, và lúc đó có ai thêm màu không?', 'Ask: when did this part of the hair grow, and was anyone adding colour then?') },
        keyPoints: [
          { svg: figPigment, alt: q('Thêm màu.', 'Adding colour.'), text: q('Melanin vào sợi tóc lúc đang mọc.', 'Melanin goes in while hair is growing.') },
          { svg: figEmpty, alt: q('Kho cạn.', 'An empty store.'), text: q('Hết tế bào gốc thì hết tế bào hắc tố.', 'No stem cells, no new melanocytes.') },
          { svg: figGene, alt: q('Gene.', 'Genes.'), text: q('Phần lớn quyết định bạc sớm hay muộn.', 'They mostly decide early or late.') }
        ],
        links: [
          { lesson: 'b12-regulation', note: q('Tế bào gốc và tế bào hắc tố có cùng bộ gene. Khác nhau ở chỗ gene nào đang bật.', 'Stem cells and melanocytes hold the same genes. What differs is which ones are switched on.') },
          { lesson: 'b12-environment', note: q('Con đã biết kiểu hình do gene và môi trường cùng tạo nên. Mái tóc là một ví dụ.', 'You know that genes and surroundings together shape a trait. Hair is one example.') }
        ]
      },
      practice: {
        questions: [
          mc('b12tb-p1', 'find-error',
            q('Bạn nói: “Tóc bạc là do cơ thể bơm chất màu trắng vào sợi tóc.” Nhầm ở đâu?', 'A friend says, “Hair goes grey because the body pumps white colouring into it.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có tế bào nào làm ra chất màu trắng ấy không?', 'Does any cell make such a white substance?')],
              [q('Phải nói là bơm nước vào', 'It should say water'), q('Tóc ướt có hoá trắng không?', 'Does wet hair turn white?')],
              [q('Phải nói là sữa uống hồi nhỏ, để dành trong người mấy chục năm rồi tới tuổi mới theo chân tóc đi ra', 'It should say the milk drunk in childhood, kept in the body for decades and coming out by the hair roots at last'), q('Sữa uống vào có còn nguyên là sữa không?', 'Does milk stay milk after you drink it?')],
              [q('Không có chất trắng nào: thiếu melanin thì sợi tóc tán xạ ánh sáng nên trông trắng', 'There is no white substance: with no melanin the hair scatters light and looks white'), q('Giống bọt nước hay tuyết.', 'Like foam or snow.'), true]
            ],
            q('Trông “xám” là do mắt trộn sợi sẫm với sợi trắng. Từng sợi xám thật thì ít.', '“Grey” is mostly your eye mixing dark hairs with white ones. Truly grey single hairs are fewer.'),
            { svg: figP1, alt: q('Một hũ màu trắng.', 'A jar of white.') }),
          mc('b12tb-p2', 'what-if',
            q('Giả sử có thuốc đánh thức được các tế bào gốc và đưa chúng về đúng chỗ. Mái tóc bạc dài sẽ đổi sao?', 'Suppose a medicine could wake the stem cells and bring them to the right place. How would long grey hair change?'),
            [
              [q('Đen cả sợi ngay hôm sau', 'Dark all along by next day'), q('Tế bào ở đâu, còn ngọn tóc ở đâu?', 'Where are the cells, and where is the tip?')],
              [q('Không đổi gì mãi mãi', 'No change, ever'), q('Sợi tóc vẫn đang mọc ra từ đâu?', 'Where does the hair keep growing from?')],
              [q('Phần mới mọc ở chân có màu, phần cũ vẫn trắng', 'New growth at the root has colour, the old part stays white'), q('Màu chỉ được thêm lúc sợi đang hình thành.', 'Colour is added just while hair is being made.'), true],
              [q('Tóc sẽ đổi sang bảy sắc cầu vồng, vì tế bào ngủ lâu quá nên quên mất ngày xưa mình từng làm màu gì', 'It would come out in all the colours of the rainbow, since cells asleep for so long forget which colour they used to make'), q('Tế bào chọn màu theo trí nhớ hay theo gene?', 'Do cells choose colour by memory, or by genes?')]
            ],
            q('Tới nay chưa có thuốc nào được chứng minh làm được việc này ở người.', 'So far no medicine has been shown to do this in people.'),
            { svg: figP2, alt: q('Tế bào gốc thành tế bào hắc tố.', 'A stem cell becoming a pigment cell.') }),
          mc('b12tb-p3', 'explain',
            q('Hai chị em sinh đôi cùng trứng. Người hút thuốc nhiều năm có tóc bạc sớm hơn hẳn. Điều đó cho thấy gì?', 'Two identical twins. The one who smoked for years went grey much earlier. What does this suggest?'),
            [
              [q('Hai người khác gene', 'Their genes differ'), q('Sinh đôi cùng trứng thì gene ra sao?', 'What about the genes of identical twins?')],
              [q('Gene không quyết định hết, môi trường sống cũng góp phần', 'Genes are not everything; how we live plays a part too'), q('Cùng gene mà kết quả khác thì phải có lí do bên ngoài.', 'Same genes, different result: something outside matters.'), true],
              [q('Khói nhuộm trắng tóc', 'Smoke paints hair white'), q('Khói để lại màu gì trên răng và ngón tay?', 'What colour does smoke leave on teeth and fingers?')],
              [q('Chỉ do may rủi', 'It is just luck'), q('Nhiều khảo sát cùng thấy một chiều thì còn là may rủi không?', 'If many surveys agree, is it still luck?')]
            ],
            q('Một cặp sinh đôi chưa đủ để kết luận. Phải xem rất nhiều người mới biết liên hệ ấy có thật không.', 'One pair proves little. It takes a great many people to know whether a link is real.'),
            { svg: figP3, alt: q('Hai gương mặt giống nhau, tóc khác màu.', 'Two like faces with different hair.') }),
          {
            id: 'b12tb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một sợi tóc dài 24 cm. Đoạn sát da đầu dài 6 cm màu trắng, còn lại màu đen. Tóc người này mọc 1,2 cm mỗi tháng. Nang tóc ngưng làm màu từ bao nhiêu tháng trước?', 'A hair is 24 cm long. The 6 cm nearest the scalp is white and the rest black. This person’s hair grows 1.2 cm a month. How many months ago did the follicle stop making colour?'),
            figure: { svg: figP4, alt: q('Sợi tóc có đoạn trắng và đoạn sẫm.', 'A hair with a white part and a dark part.') },
            answer: 5, tolerance: 0, unit: q('tháng', 'months'),
            commonErrors: [
              { value: 20, feedback: q('Đó là tuổi của cả sợi. Đoạn nào mọc sau khi hết màu?', 'That is the age of the whole hair. Which part grew after the colour stopped?') },
              { value: 15, feedback: q('Con dùng đoạn đen. Đoạn nào mới mọc gần đây?', 'You used the black part. Which part grew most recently?') }
            ],
            wrongFeedback: q('Đoạn trắng là đoạn mọc sau cùng.', 'The white part grew last.'),
            hint: q('Lấy 6 chia 1,2.', 'Divide 6 by 1.2.'),
            explain: q('Sợi tóc giống cuốn nhật kí: đọc từ ngọn về gốc là đọc từ quá khứ tới hôm nay.', 'A hair is like a diary: from tip to root you read from the past to today.')
          },
          {
            id: 'b12tb-p5', type: 'order', kind: 'predict',
            prompt: q('Sợi tóc có màu nhờ đâu: xếp thứ tự.', 'How a hair gets its colour: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tế bào gốc trong nang phân chia', 'Stem cells in the follicle divide') },
              { text: q('Tế bào con xuống đáy nang, thành tế bào hắc tố', 'Daughter cells go to the base and become pigment cells') },
              { text: q('Tế bào hắc tố làm ra hạt melanin', 'Pigment cells make grains of melanin') },
              { text: q('Sợi tóc mọc lên mang theo màu', 'The hair grows out, carrying the colour') }
            ],
            wrongFeedback: q('Phải có tế bào hắc tố rồi mới có melanin.', 'Pigment cells come before melanin.'),
            hint: q('Phân chia, xuống đáy, làm màu, mọc lên.', 'Divide, go down, make colour, grow out.'),
            explain: q('Đứt ở bước nào thì sợi tóc cũng trắng. Tuổi già thường làm đứt ngay bước đầu.', 'Break any step and the hair is white. Ageing mostly breaks the first one.')
          },
          mc('b12tb-p6', 'compute',
            q('Đếm một chòm 250 sợi tóc, thấy 20 sợi bạc. Tỉ lệ tóc bạc là bao nhiêu?', 'You count a lock of 250 hairs and find 20 grey ones. What percentage is grey?'),
            [
              [q('8%', '8%'), q('20 chia 250, nhân 100.', '20 divided by 250, times 100.'), true],
              [q('12,5%', '12.5%'), q('Con chia ngược hai số.', 'You divided the two the wrong way round.')],
              [q('0,08%', '0.08%'), q('Con quên một bước khi đổi ra phần trăm.', 'You missed a step when turning it into a percentage.')],
              [q('230%', '230%'), q('Con lấy hiệu. Một phần của chòm tóc có vượt cả chòm được không?', 'You took the difference. Can part of a lock exceed the lock?')]
            ],
            q('Muốn biết cho cả mái đầu thì nên đếm vài chòm ở chỗ khác nhau, vì tóc hay bạc ở thái dương trước.', 'For the whole head, count several locks in different places: temples often go grey first.'),
            { svg: figP6, alt: q('Chòm tóc có vài sợi trắng.', 'A lock with a few white hairs.') })
        ]
      },
      apply: {
        intro: q('Chai dầu gội, cái máy in hết mực, và một người bạn bị trêu.', 'A shampoo bottle, a printer out of ink, and a friend being teased.'),
        questions: [
          mc('b12tb-a1', 'real-world',
            q('Mẹ thấy quảng cáo: “Dầu gội thảo dược, đen tóc từ gốc sau 7 ngày, hết bạc vĩnh viễn.” Mẹ hỏi con. Con nói gì?', 'Mum sees an advert: “Herbal shampoo, black from the root in 7 days, no more grey for ever.” She asks you. What do you say?'),
            [
              [q('Khoan mua: thứ này thường chỉ là thuốc nhuộm, phải đọc kĩ thành phần', 'Wait: such things are often just dye, so read the ingredients first'), q('Nó phủ màu bên ngoài, không đánh thức được tế bào gốc.', 'It coats the hair and wakes no stem cells.'), true],
              [q('Mua liền năm chai, vì chai đầu đánh thức gốc tóc, bốn chai sau để canh không cho nó ngủ lại', 'Buy five at once, for the first bottle wakes the roots and the other four keep them from falling asleep again'), q('Có chứng cứ nào cho thấy một chai đánh thức được không?', 'Is there any proof that one bottle wakes them?')],
              [q('Uống thử một ngụm', 'Try drinking a sip'), q('Dầu gội có phải để uống không?', 'Is shampoo for drinking?')],
              [q('Gội mười lần một ngày', 'Wash ten times a day'), q('Gội nhiều có thêm tế bào hắc tố không?', 'Does more washing add pigment cells?')]
            ],
            q('Thuốc nhuộm sẫm màu có thể gây dị ứng nặng. Thử trên một chỗ da nhỏ hai ngày trước. Mặt sưng, khó thở thì gọi 115.', 'Dark dyes can cause bad allergies. Test a small patch of skin two days before. If the face swells or breathing is hard, call 115.'),
            { svg: figA1, alt: q('Chai dầu gội.', 'A shampoo bottle.') }),
          mc('b12tb-a2', 'connect',
            q('Máy in đang in thì hết mực. Giấy vẫn chạy ra đều, nhưng các trang sau trắng tinh; các trang in trước vẫn còn chữ. Giống điều gì trong bài?', 'A printer runs out of ink. Paper keeps coming out, but the later pages are blank, while the earlier ones still have words. What in the lesson is this like?'),
            [
              [q('Dây thần kinh tiết ra chất báo động', 'Nerves releasing an alarm substance'), q('Máy in có bị căng thẳng không?', 'Is the printer under stress?')],
              [q('Nhiều gene cùng góp phần', 'Many genes sharing the work'), q('Ở đây có nói gì về di truyền không?', 'Is anything inherited here?')],
              [q('Ánh sáng bị tán xạ', 'Light being scattered'), q('Trang giấy trắng vì mất mực hay vì ánh sáng đổi?', 'Is the page blank for lack of ink, or because light changed?')],
              [q('Sợi tóc vẫn dài ra, nhưng đoạn mới không còn được thêm màu', 'Hair goes on growing, but the new part gets no colour'), q('Phần làm trước giữ nguyên, phần sau mới trắng.', 'The earlier part keeps its colour, the later part is white.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy in thay hộp mực là xong. Kho tế bào gốc cạn thì nay chưa ai đổ đầy lại được.', 'The picture breaks at one point: a printer gets a new cartridge. Nobody can yet refill an empty store of stem cells.'),
            { svg: figA2, alt: q('Máy in và trang giấy.', 'A printer and a page.') }),
          {
            id: 'b12tb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn cùng lớp có nhiều tóc bạc, bị cả nhóm gọi là “ông cụ”, nên ngày nào cũng ngồi nhổ. Mấy tháng nay bạn hay mệt, da xanh, tê đầu ngón tay. Con nói gì với bạn?', 'A classmate has a lot of grey hair. The group shouts “Grandpa!” and the classmate pulls hairs out every day. For months this friend has been tired and pale, with numb fingertips. What do you say?'),
            figure: { svg: figA3, alt: q('Gương mặt buồn, tóc có vài sợi trắng.', 'A sad face with a few white hairs.') },
            points: [
              q('Nói về tóc: bạc sớm thường do gene, không có lỗi; đừng nhổ nữa.', 'The hair: early grey is mostly genes and nobody’s fault; stop pulling.'),
              q('Chú ý dấu hiệu khác: mệt, da xanh, tê tay có thể là thiếu chất.', 'The other signs: tired, pale, numb may mean something is lacking.'),
              q('Đề nghị: kể với ba mẹ và đi khám; mình sẽ nói nhóm thôi trêu.', 'Suggest: tell your parents, see a doctor; I will ask the group to stop.')
            ],
            model: q('Tóc bạc sớm thường do gene thôi, bạn không làm gì sai. Đừng nhổ nữa, nó mọc lại vẫn bạc mà da đầu thì đau. Mình lo hơn là bạn mệt, da xanh, tê tay mấy tháng nay. Có khi cơ thể thiếu chất gì đó, như vitamin B12. Bạn kể ba mẹ đưa đi khám nha. Còn chuyện trêu, để mình nói với nhóm.', 'Early grey hair is mostly down to genes, and you have done nothing wrong. Please stop pulling: it grows back grey and your scalp gets sore. I am more worried that you have been tired, pale and numb for months. Your body may be short of something, such as vitamin B12. Tell your parents and see a doctor. As for the teasing, I will talk to the group.'),
            explain: q('Đừng tự mua vitamin uống thay cho đi khám. Bác sĩ cần thử máu mới biết thiếu gì và vì sao thiếu.', 'Do not take vitamins in place of a check-up. A doctor needs a blood test to know what is missing and why.')
          }
        ],
        mission: q('Lấy một viên đá thật trong. Bọc trong khăn, nhờ người lớn đập vụn. Đoán trước: đống vụn có trong như viên đá không? Mở ra xem. Đá vụn không thêm chất gì, vậy màu ấy ở đâu ra?', 'Take a very clear ice cube. Wrap it in a cloth and ask an adult to crush it. Guess first: will the heap be as clear as the cube? Open it and look. Nothing was added, so where does that colour come from?')
      },
      review: {
        cards: [
          { id: 'b12tb-r1', front: q('Tóc có màu nhờ gì?', 'What gives hair its colour?'), back: q('Melanin do tế bào hắc tố đưa vào.', 'Melanin passed in by melanocytes.') },
          { id: 'b12tb-r2', front: q('Vì sao tóc bạc trông trắng?', 'Why does grey hair look white?'), back: q('Không có melanin, sợi tóc tán xạ ánh sáng.', 'With no melanin, it scatters light.') },
          { id: 'b12tb-r3', front: q('Tế bào hắc tố mới từ đâu ra?', 'Where do new melanocytes come from?'), back: q('Từ tế bào gốc trong nang tóc.', 'From stem cells in the follicle.') },
          { id: 'b12tb-r4', front: q('Nhổ tóc bạc có làm bạc thêm không?', 'Does pulling grey hairs bring more?'), back: q('Không, nhưng nhổ hoài có thể hỏng nang.', 'No, but pulling can ruin follicles.') },
          { id: 'b12tb-r5', front: q('Điều gì quyết định bạc sớm hay muộn?', 'What decides early or late?'), back: q('Phần lớn là gene, môi trường góp thêm.', 'Mostly genes, with surroundings adding.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
