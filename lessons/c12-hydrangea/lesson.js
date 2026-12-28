/* Lesson: c12-hydrangea — Cẩm tú cầu đổi màu: ion nhôm, phức chất, kết tủa (Hoá học 12, phức chất, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-hydrangea/soil-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#60a5fa', OR = '#ea580c', GY = '#94a3b8', PK = '#f9a8d4', SO = '#a16207';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bloom(x, y, c) { return ball(x, y - 13, 10, c) + ball(x + 12, y - 4, 10, c) + ball(x + 8, y + 10, 10, c) + ball(x - 8, y + 10, 10, c) + ball(x - 12, y - 4, 10, c) + ball(x, y, 4, '#fde047'); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M80,56 V96 M136,56 V96', GN, 5) + bloom(80, 40, PK) + bloom(136, 40, BL) + rect(56, 94, 104, 14, SO) + sep(176) + ques(288, 84), 126);

  /* learning part 1 */
  var figAcid = centred(rect(56, 28, 100, 74, SO, 4) + ball(76, 48, 8, OR) + ball(108, 44, 8, OR) + ball(136, 56, 8, OR) + ball(84, 80, 8, OR) + ball(120, 82, 8, OR), 94);
  var figLime = centred(rect(56, 28, 100, 74, SO, 4) + rect(58, 78, 96, 22, '#ffffff', 2), 94);
  var figRoot = centred(bloom(104, 32, PK) + path('M104,48 V92 M104,76 Q92,88 84,104 M104,76 Q116,88 124,104', GN, 4) + ball(66, 96, 7, OR) + ball(142, 96, 7, OR) + path('M130,72 V38 M124,45 L130,37 L136,45', OR, 4), 96);

  /* learning part 2 */
  var figPig = centred(ball(104, 64, 34, PK), 96);
  var figPlex = centred(ball(80, 46, 18, BL) + ball(128, 46, 18, BL) + ball(104, 88, 18, BL) + path('M92,54 L98,58 M116,54 L110,58 M104,75 V70', INK, 4) + ball(104, 62, 8, OR), 96);
  var figCop = centred(rect(64, 32, 80, 14, BL, 4) + rect(64, 57, 80, 14, '#fde68a', 4) + rect(64, 82, 80, 14, BL, 4), 96);

  /* learning part 3 */
  var figSepal = centred(bloom(104, 60, BL) + path('M104,84 V108', GN, 5), 96);
  var figTea = centred(path('M104,106 V66', GN, 5) + path('M104,76 Q62,76 64,40 Q102,40 104,76 Z', GN, 4) + path('M104,66 Q144,66 144,30 Q106,32 104,66 Z', GN, 4) + ball(80, 56, 5, OR) + ball(128, 46, 5, OR), 96);

  /* questions */
  var figC1 = card(bloom(104, 38, '#ffffff') + path('M104,56 V90', GN, 5) + rect(66, 90, 76, 18, SO) + sep(166) + ques(283, 84), 126);
  var figC2 = card(rect(60, 34, 24, 62, PK, 2) + bloom(130, 64, BL) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M58,64 Q82,36 112,56 Q118,64 112,72 Q82,92 58,64 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M128,64 Q120,78 128,82 Q136,78 128,64 Z M150,64 Q142,78 150,82 Q158,78 150,64 Z', '#ca8a04', 4) + sep(174) + ques(287, 84), 126);
  var figP2 = card(path('M106,28 V62 M106,58 Q86,70 74,84 M106,58 Q126,70 138,84', GN, 5) + rect(56, 86, 50, 20, SO) + rect(106, 86, 50, 20, '#e7e5e4') + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M104,24 V58 M104,56 Q84,72 74,100 M104,56 V102 M104,56 Q124,72 134,100', '#92400e', 5) + ball(62, 76, 6, OR) + ball(146, 76, 6, OR) + sep(170) + ques(285, 84), 126);
  var figP4 = card(path('M104,64 V104', GN, 5) + bloom(104, 44, PK) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M78,28 H130 M84,28 V92 Q84,102 104,102 Q124,102 124,92 V28', INK, 4) + rect(88, 80, 32, 14, '#ffffff', 4, GY, 2) + sep(166) + ques(283, 84), 126);
  var figA1 = card(ball(82, 46, 20, '#fcd9b6') + path('M82,68 V100', INK, 6) + path('M112,56 Q126,34 152,40 Q146,66 112,56 Z', GN, 5) + sep(174) + ques(287, 84), 126);
  var figA2 = card(path('M56,56 L104,26 L152,56', INK, 5) + rect(64, 56, 80, 48, '#fde68a') + rect(92, 70, 24, 22, GY, 3) + ball(104, 82, 3, INK) + sep(172) + ques(286, 84), 126);
  var figA3 = card(bloom(104, 36, PK) + path('M104,54 V74', GN, 5) + '<path d="M70,76 H138 L130,108 H78 Z" fill="#c2410c" stroke="' + INK + '" stroke-width="3"/>' + sep(166) + ques(283, 84), 126);
  var figSummary = centred(bloom(76, 56, BL) + ball(134, 60, 10, OR) + path('M120,60 H104 M110,54 L103,60 L110,66', OR, 4), 101);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-hydrangea',
    version: 1,
    minutes: 45,
    summary: q('Cẩm tú cầu có sắc tố hồng. Đất chua làm nhôm tan, rễ hút lên cánh, nhôm gắn với sắc tố thành phức màu xanh. Đất kiềm khoá nhôm lại nên hoa hồng.', 'Hydrangeas hold a pink pigment. Acidic soil dissolves aluminium; it reaches the petals and forms a blue complex. Alkaline soil locks it up.'),
    terms: [q('sắc tố', 'pigment'), q('ion nhôm', 'aluminium ion'), q('phức chất', 'complex'), q('kết tủa', 'precipitate')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kỹ thuật trồng cây - KTTC', verified: '2026-12-27', title: q('Độ pH của đất đổi màu cẩm tú cầu', 'How soil pH changes hydrangea colour (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wyw4wYLdVFQ' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Vì sao cẩm tú cầu đổi màu? (tiếng Anh)', 'How Do Hydrangeas Change Colors?'), url: 'https://www.youtube.com/watch?v=tmCxU8XY_pE' }
    ],
    steps: {
      hook: {
        scenario: q('Hai nhà cạnh nhau cùng giâm cành từ một bụi cẩm tú cầu. Nhà này nở hồng, nhà kia nở xanh. Không ai nhuộm hoa.', 'Two neighbours grow cuttings from one hydrangea bush. One gets pink blooms, the other blue. Nobody dyed them.'),
        prompt: q('Màu xanh từ đâu ra?', 'Where does the blue come from?'),
        figure: { svg: figHook, alt: q('Một bông hồng, một bông xanh trên đất.', 'One pink and one blue bloom on soil.') },
        options: [
          { text: q('Nhà kia tưới nhiều nước hơn', 'The other home waters more') },
          { text: q('Hoa xanh là một giống khác', 'The blue one is another kind') },
          { text: q('Một kim loại trong đất đi lên cánh hoa', 'A metal in the soil climbs into the petals') }
        ],
        answer: 2,
        reveal: q('Hai cây có cùng một sắc tố, vốn màu hồng. Đất nhà kia chua nên nhôm trong đất tan ra, theo rễ lên tới cánh. Ở đó ion nhôm gắn vào sắc tố, tạo thành phức chất màu xanh. Đất nhà này ít chua, nhôm nằm im ở dạng rắn, nên hoa vẫn hồng.', 'Both plants have the same pigment, pink by nature. Next door the soil is acidic, so aluminium dissolves and climbs through the roots to the petals. There the ions bind the pigment into a blue complex. Here the soil is less acidic, aluminium stays solid and the bloom stays pink.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-hydrangea/soil-lab',
        tasks: [
          { id: 'c12hg-t1', auto: true, text: q('Mở Hoa màu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour is the bloom. Get 4 cases right on the first guess.') },
          { id: 'c12hg-t2', auto: true, text: q('Mở Nhôm ở dạng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What form is the aluminium in. Get 4 cases right on the first guess.') },
          { id: 'c12hg-t3', auto: false, text: q('Tìm trong nhà hay ngoài đường ba bông hoa xanh, hồng, tím. Đoán xem màu ấy có đổi theo đất không, kể rồi đánh dấu.', 'Find three flowers, blue, pink or purple, at home or outside. Guess whether soil changes their colour, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đất mở khoá hay khoá lại', 'Soil unlocks or locks'), items: [
              { svg: figAcid, alt: q('Đất nâu có các ion rải khắp.', 'Brown soil with ions spread through it.'), text: q('Đất vườn hầu như đều có **nhôm**. Đất **chua** thì nhôm **tan ra** thành ion **Al³⁺**.', 'Nearly all garden soil has **aluminium**. In **acidic** soil it **dissolves** as **Al³⁺** ions.') },
              { svg: figLime, alt: q('Lớp rắn màu trắng trong đất.', 'A white solid layer in the soil.'), text: q('Đất **ít chua** hay **kiềm nhẹ**: nhôm gặp OH⁻ thành **Al(OH)₃ rắn**, rễ **không hút được**.', 'In **less acidic** or **mildly alkaline** soil, aluminium meets OH⁻ as **solid Al(OH)₃**; roots **cannot take it**.') },
              { svg: figRoot, alt: q('Ion đi từ rễ lên hoa.', 'Ions climbing from root to bloom.'), text: q('Ion tan đi vào **rễ**, theo dòng nước lên **tới cánh hoa**.', 'Dissolved ions enter the **roots** and ride the sap **up to the petals**.') }
          ] },
          { type: 'check', question: mc('c12hg-c1', 'predict',
            q('Chậu đất trồng rất chua nhưng hoàn toàn không có nhôm. Cẩm tú cầu có sắc tố trồng ở đó nở màu gì?', 'A pot of very acidic compost holds no aluminium at all. What colour does a pigmented hydrangea bloom there?'),
            [
              [q('Xanh, vì đất chua', 'Blue, as the soil is acidic'), q('Độ chua làm việc gì trong chuyện này?', 'What job does acidity do here?')],
              [q('Hồng, vì thiếu thứ gắn vào sắc tố', 'Pink, as nothing is there to bind the pigment'), q('Chua chỉ mở khoá; phải có nhôm để mở.', 'Acid just unlocks; there must be aluminium to unlock.'), true],
              [q('Không nở được', 'It cannot bloom'), q('Cây có cần nhôm để sống không?', 'Does it need aluminium to live?')],
              [q('Mỗi bông chờ xem áo của chủ nhà hôm đó màu gì, rồi nở đúng màu ấy cho hợp với cả vườn lẫn bữa tiệc', 'Each bloom waits to see what colour the owner wears that day, then opens to match both garden and party'), q('Hoa có mắt nhìn áo không?', 'Can a flower see clothes?')]
            ],
            q('Vì vậy người trồng trong chậu hay phải thêm phèn nhôm, dù đất đã chua sẵn.', 'So people growing them in pots often have to add aluminium sulfate, even if the compost is acidic.'),
            { svg: figC1, alt: q('Hoa chưa tô màu trên chậu đất.', 'An uncoloured bloom on a pot of soil.') }) },
          { type: 'chain', title: q('Trong cánh hoa', 'Inside the petals'), items: [
              { svg: figPig, alt: q('Sắc tố màu hồng.', 'A pink pigment.'), text: q('Cánh hoa có sẵn một **anthocyanin**. Đứng một mình, nó có **màu hồng đỏ**.', 'Petals hold an **anthocyanin**. On its own it is **pinkish red**.') },
              { svg: figPlex, alt: q('Một ion ở giữa, các phân tử xanh quanh nó.', 'An ion in the middle with blue molecules round it.'), text: q('**Al³⁺** đứng giữa, nhận các **cặp electron** từ oxygen của sắc tố: một **phức chất** màu **xanh**.', '**Al³⁺** sits in the middle and takes **electron pairs** from the pigment’s oxygens: a **blue complex**.') },
              { svg: figCop, alt: q('Các lớp xếp chồng.', 'Layers stacked up.'), text: q('Cánh còn có **chất phụ trợ** không màu. Thiếu nó, màu xanh **không bền**.', 'Petals also hold a colourless **helper**. Without it the blue is **not stable**.') }
          ] },
          { type: 'check', question: mc('c12hg-c2', 'explain',
            q('Giấy quỳ gặp axit thì đỏ. Cẩm tú cầu mọc ở đất axit lại xanh. Vì sao ngược nhau?', 'Litmus turns red in acid. Hydrangeas on acidic soil turn blue. Why the opposite?'),
            [
              [q('Axit trong đất là loại axit xanh', 'Soil acid is a blue kind of acid'), q('Axit có chia theo màu không?', 'Do acids come in colours?')],
              [q('Giấy quỳ bị hỏng', 'The litmus is faulty'), q('Mọi tờ quỳ đều hỏng sao?', 'Is every strip faulty?')],
              [q('Hoa không đo độ chua; nó xanh vì có kim loại gắn vào', 'The flower is not testing acid; it is blue as a metal is bound in it'), q('Đất chua chỉ giúp kim loại tan ra.', 'Acidic soil just helps the metal dissolve.'), true],
              [q('Hoa thích làm ngược lời giấy quỳ, vì hai bên cãi nhau từ hồi còn học chung một lớp hoá và chưa ai xin lỗi', 'The flower loves to contradict litmus, since the two fell out back in chemistry class and nobody has said sorry'), q('Hoa có đi học hoá không?', 'Do flowers take chemistry?')]
            ],
            q('Dịch trong tế bào cánh hoa vẫn hơi chua, dù đất ngoài kia chua hay kiềm.', 'The sap in petal cells stays slightly acidic, whatever the soil outside is like.'),
            { svg: figC2, alt: q('Giấy quỳ đỏ cạnh bông hoa xanh.', 'Red litmus beside a blue bloom.') }) },
          { type: 'chain', title: q('Vài điều ít ai để ý', 'Things few people notice'), items: [
              { svg: figSepal, alt: q('Bông hoa xanh nhiều cánh.', 'A blue bloom with many petals.'), text: q('Phần “cánh” to đẹp thật ra là **lá đài**. **Hoa thật** nhỏ xíu, nằm ở giữa.', 'The showy “petals” are really **sepals**. The **true flower** is tiny, in the middle.') },
              { svg: figTea, alt: q('Lá có chứa ion nhôm.', 'Leaves holding aluminium ions.'), text: q('**Cây trà** cũng ưa đất chua và chứa **nhiều nhôm**, nhất là ở **lá già**.', 'The **tea plant** also likes acidic soil and holds **much aluminium**, most of all in **old leaves**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi phức gồm nhôm, sắc tố và chất phụ trợ. Tỉ lệ chính xác còn đang được nghiên cứu, và mỗi giống cần lượng nhôm khác nhau.', 'We take the complex as aluminium, pigment and helper. The exact ratio is still studied, and each kind needs a different amount.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có sắc tố không? Có nhôm không? Nhôm có tan không?', 'Ask: is there pigment? Aluminium? Is it dissolved?') },
        keyPoints: [
          { svg: figAcid, alt: q('Đất chua, nhôm tan.', 'Acidic soil, dissolved aluminium.'), text: q('Rễ hút được ion, không hút được chất rắn.', 'Roots take ions, not solids.') },
          { svg: figPlex, alt: q('Phức màu xanh.', 'A blue complex.'), text: q('Ion kim loại gắn vào sắc tố làm đổi màu.', 'A metal ion bound to pigment changes colour.') },
          { svg: figLime, alt: q('Kiềm khoá nhôm.', 'Alkali locks aluminium.'), text: q('Nhôm thành chất rắn, hoa giữ màu hồng.', 'It turns solid and the bloom stays pink.') }
        ],
        links: [
          { lesson: 'c12-complex', note: q('Con đã biết ion kim loại ở giữa, phối tử vây quanh. Trong bông cẩm tú cầu, phối tử chính là sắc tố hoa.', 'You know a metal ion sits in the middle with ligands round it. In a hydrangea, the ligand is the flower pigment itself.') },
          { lesson: 'c12-metals', note: q('Nhôm là kim loại hay gặp. Ở đây nó làm việc dưới dạng ion hoà tan, không phải miếng kim loại.', 'Aluminium is a common metal. Here it works as a dissolved ion, not as a piece of metal.') }
        ]
      },
      practice: {
        questions: [
          mc('c12hg-p1', 'find-error',
            q('Bạn nói: “Muốn hoa hồng đổi xanh thì xịt nước chanh lên cánh, sáng mai là xong.” Nhầm ở đâu?', 'A friend says, “To turn pink blooms blue, spray lemon juice on the petals and it is done by morning.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chanh có chứa thứ kim loại cần thiết không?', 'Does lemon hold the metal needed?')],
              [q('Phải xịt giấm mới đủ chua', 'It needs vinegar to be sour enough'), q('Chua hơn có tạo ra nhôm không?', 'Does more acid create aluminium?')],
              [q('Phải xịt lúc nửa đêm, vì ban ngày hoa thức nên sẽ kịp giơ lá lên che và nước chanh không thấm vào cánh', 'It must be done at midnight, for by day the flower is awake, lifts its leaves as a shield and no juice gets in'), q('Lá có giơ lên che được không?', 'Can leaves shield themselves?')],
              [q('Nhôm phải đi từ rễ lên, mất nhiều tuần tới nhiều tháng', 'Aluminium must climb from the roots, over weeks to months'), q('Xịt axit còn làm cháy cánh hoa.', 'Spraying acid just burns the petals.'), true]
            ],
            q('Bông đã nở thường không đổi hẳn nữa. Người trồng chuẩn bị đất từ trước mùa hoa khá lâu.', 'Open blooms rarely change fully. Growers prepare the soil long before flowering.'),
            { svg: figP1, alt: q('Quả chanh và giọt nước.', 'A lemon and drops.') }),
          mc('c12hg-p2', 'what-if',
            q('Rễ một bụi cẩm tú cầu mọc sang hai phía: một bên đất chua, một bên đất rắc vôi. Có thể thấy gì?', 'The roots of one bush spread two ways: acidic soil on one side, limed soil on the other. What might you see?'),
            [
              [q('Cả bụi trắng', 'The whole bush white'), q('Sắc tố có biến mất không?', 'Does the pigment vanish?')],
              [q('Bụi hoa chết ngay', 'The bush dies at once'), q('Loài này sống được ở cả hai loại đất không?', 'Can this plant live in both soils?')],
              [q('Hoa xanh, hoa hồng và hoa tím trên cùng một bụi', 'Blue, pink and purple blooms on the same bush'), q('Mỗi cành nhận một lượng nhôm khác nhau.', 'Each branch gets a different amount of aluminium.'), true],
              [q('Hai bên rễ kéo co với nhau suốt mùa, bên nào thắng thì cả bụi phải nở theo màu của bên đó tới hết năm', 'The two root sides play tug-of-war all season, and the whole bush must bloom in the winner’s colour until year end'), q('Mỗi cành có nhận nước từ mọi rễ như nhau không?', 'Does each branch draw equally from every root?')]
            ],
            q('Màu tím là lúc trong cánh có cả sắc tố đã gắn nhôm lẫn sắc tố chưa gắn.', 'Purple means a petal has both pigment bound to aluminium and pigment that is not.'),
            { svg: figP2, alt: q('Rễ đi vào hai loại đất.', 'Roots going into two soils.') }),
          mc('c12hg-p3', 'explain',
            q('Nhôm tan trong đất chua làm hư rễ nhiều loại cây. Cẩm tú cầu hút nhiều mà vẫn khoẻ. Vì sao?', 'Dissolved aluminium in acidic soil harms the roots of many plants. Hydrangeas take up plenty and stay well. Why?'),
            [
              [q('Nó có rễ bằng thép', 'Its roots are steel'), q('Rễ cây làm bằng gì?', 'What are roots made of?')],
              [q('Nó giữ nhôm trong các hợp chất bền rồi cất vào không bào', 'It holds aluminium in stable compounds and stores it in vacuoles'), q('Bị giữ chặt thì ion không còn phá tế bào.', 'Held tight, the ion cannot harm the cell.'), true],
              [q('Nó đổi nhôm thành sắt', 'It turns aluminium into iron'), q('Phản ứng hoá học đổi được nguyên tố không?', 'Can a chemical reaction change an element?')],
              [q('Nó thở nhôm ra ngoài', 'It breathes aluminium out'), q('Nhôm có thành khí ở nhiệt độ vườn không?', 'Is aluminium a gas in the garden?')]
            ],
            q('Đất phèn ở miền Tây cũng có vấn đề này: nhà nông rải vôi để khoá bớt nhôm trước khi trồng lúa.', 'Acid sulfate soils in the Mekong Delta share this problem: farmers add lime to lock up aluminium before planting rice.'),
            { svg: figP3, alt: q('Bộ rễ và các ion trong đất.', 'Roots and ions in the soil.') }),
          {
            id: 'c12hg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một giống cẩm tú cầu cần khoảng 40 µg nhôm cho mỗi gam cánh tươi thì mới xanh. Cây có 5 bông, mỗi bông 18 g cánh. Cánh hoa phải nhận ít nhất bao nhiêu miligam nhôm?', 'One kind of hydrangea needs about 40 µg of aluminium per gram of fresh petal to turn blue. A plant has 5 blooms, each with 18 g of petals. How many milligrams of aluminium at least must the petals receive?'),
            figure: { svg: figP4, alt: q('Một bông hoa hồng.', 'A pink bloom.') },
            answer: 3.6, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 3600, feedback: q('Đó là microgam. Một miligam bằng bao nhiêu microgam?', 'That is micrograms. How many are in a milligram?') },
              { value: 0.72, feedback: q('Đó mới là một bông.', 'That is just one bloom.') }
            ],
            wrongFeedback: q('Tính tổng khối lượng cánh trước.', 'Find the total mass of petals first.'),
            hint: q('90 g cánh, nhân 40 µg, rồi đổi đơn vị.', '90 g of petals, times 40 µg, then change units.'),
            explain: q('Chỉ vài miligam, nhẹ hơn một hạt gạo nhiều. Khó là làm sao để rễ hút được.', 'A few milligrams, far lighter than a grain of rice. The hard part is getting roots to take it up.')
          },
          {
            id: 'c12hg-p5', type: 'order', kind: 'predict',
            prompt: q('Nhôm trong đất tới màu xanh trên hoa: xếp thứ tự.', 'From aluminium in soil to blue in the bloom: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đất chua làm khoáng nhôm tan ra ion', 'Acidic soil dissolves aluminium minerals into ions') },
              { text: q('Rễ hút ion nhôm', 'Roots take up aluminium ions') },
              { text: q('Nhôm theo dòng nước lên tới cánh', 'Aluminium rides the sap up to the petals') },
              { text: q('Nhôm gắn với sắc tố, cánh hoá xanh', 'Aluminium binds the pigment and petals go blue') }
            ],
            wrongFeedback: q('Rễ hút được dạng nào?', 'Which form can roots take up?'),
            hint: q('Tan, hút, lên, gắn.', 'Dissolve, absorb, climb, bind.'),
            explain: q('Rắc vôi là chặn ngay mắt xích đầu tiên, nên các bước sau không xảy ra.', 'Lime blocks the very first link, so the later steps never happen.')
          },
          mc('c12hg-p6', 'compute',
            q('Al³⁺ + 3OH⁻ → Al(OH)₃. Đất chứa 0,2 mol Al³⁺ tan. Cần bao nhiêu gam vôi tôi Ca(OH)₂ (74 g/mol) để kết tủa vừa hết?', 'Al³⁺ + 3OH⁻ → Al(OH)₃. Some soil holds 0.2 mol of dissolved Al³⁺. How many grams of slaked lime Ca(OH)₂ (74 g/mol) just precipitate it all?'),
            [
              [q('22,2 g', '22.2 g'), q('Cần 0,6 mol OH⁻, tức 0,3 mol vôi.', 'It takes 0.6 mol OH⁻, so 0.3 mol of lime.'), true],
              [q('44,4 g', '44.4 g'), q('Mỗi Ca(OH)₂ cho mấy OH⁻?', 'How many OH⁻ does each Ca(OH)₂ give?')],
              [q('14,8 g', '14.8 g'), q('Con lấy một vôi cho một nhôm. Đếm lại OH⁻ xem?', 'You took one lime per aluminium. Count the OH⁻?')],
              [q('7,4 g', '7.4 g'), q('Con quên số 3 trước OH⁻.', 'You missed the 3 before OH⁻.')]
            ],
            q('Ngoài đồng phải dùng nhiều hơn, vì vôi còn trung hoà axit có sẵn trong đất.', 'Real fields need more, as lime also neutralises acid already in the soil.'),
            { svg: figP6, alt: q('Ống nghiệm có kết tủa trắng.', 'A test tube with a white solid.') })
        ]
      },
      apply: {
        intro: q('Em bé nhai lá, chiếc két quên mật mã, và chậu hoa của mẹ.', 'A child chewing a leaf, a safe with a lost code, and Mum’s potted plant.'),
        questions: [
          mc('c12hg-a1', 'real-world',
            q('Em hai tuổi hái lá cẩm tú cầu trong vườn, bỏ vào miệng nhai. Con làm gì?', 'A two-year-old picks a hydrangea leaf in the garden and chews it. What do you do?'),
            [
              [q('Lấy lá ra khỏi miệng, gọi người lớn, giữ chiếc lá và gọi hỏi bác sĩ', 'Take the leaf out of the mouth, call an adult, keep the leaf and phone a doctor'), q('Co giật, khó thở, lơ mơ thì gọi 115 ngay.', 'Fits, trouble breathing or drowsiness: call 115 at once.'), true],
              [q('Cho em nuốt luôn', 'Let the child swallow it'), q('Lá này có phải rau không?', 'Is this leaf a vegetable?')],
              [q('Móc họng cho em ói hết ra, rồi bắt uống thật nhiều sữa và nước chanh để rửa sạch ruột trước khi mẹ về', 'Make the child vomit it all, then give lots of milk and lime juice to wash the gut before Mum comes home'), q('Trẻ nhỏ bị móc họng có dễ sặc không?', 'Can a small child choke when made to vomit?')],
              [q('Đợi tới mai xem sao', 'Wait until tomorrow'), q('Nếu em bị nặng lên trong đêm thì sao?', 'What if it gets worse at night?')]
            ],
            q('Cây chứa chất có thể sinh ra xyanua. Thường chỉ đau bụng, ói, nhưng trẻ nhỏ thì đừng đoán. Chó mèo cũng không nên gặm.', 'The plant holds a substance that can release cyanide. It mostly causes stomach upset, but do not guess with a small child. Pets should not chew it either.'),
            { svg: figA1, alt: q('Em bé và chiếc lá.', 'A small child and a leaf.') }),
          mc('c12hg-a2', 'connect',
            q('Tiền để trong két khoá kín, chủ nhà quên mật mã nên vẫn không mua được ổ bánh mì. Giống điều gì trong bài?', 'Money sits in a locked safe, and the owner, who forgot the code, still cannot buy a loaf. What in the lesson is this like?'),
            [
              [q('Giống hoa không có sắc tố', 'A bloom with no pigment'), q('Người này thiếu tiền hay không lấy được tiền?', 'Is the money missing or out of reach?')],
              [q('Lá chứa chất độc', 'Poison in the leaves'), q('Trong chuyện có ai bị hại không?', 'Is anybody harmed in the story?')],
              [q('Sắc tố xếp chồng lên nhau', 'Pigments stacked up'), q('Con đang nhìn đất hay nhìn cánh hoa?', 'Are you looking at soil or petals?')],
              [q('Đất vôi có sẵn nhôm mà cây vẫn thiếu', 'Limed soil has aluminium, yet the plant goes short'), q('Có mà ở dạng không dùng được.', 'It is there in a form that cannot be used.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: không ai khoá nhôm bằng cửa; nó tự kết tủa thành chất rắn, và đất chua lên thì nó lại tan.', 'The picture breaks at one point: no door shuts aluminium in; it turned solid by itself, and dissolves again if the soil gets acidic.'),
            { svg: figA2, alt: q('Ngôi nhà có chiếc két.', 'A house with a safe.') }),
          {
            id: 'c12hg-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà con có chậu cẩm tú cầu hồng. Mẹ muốn năm sau hoa xanh. Con lên kế hoạch thế nào?', 'Your home has a potted pink hydrangea. Mum wants blue blooms next year. What is your plan?'),
            figure: { svg: figA3, alt: q('Chậu cẩm tú cầu hồng.', 'A potted pink hydrangea.') },
            points: [
              q('Kiểm tra: giống có sắc tố không, đất chua hay kiềm.', 'Check: does this kind have pigment, is the soil acidic or alkaline.'),
              q('Làm: bón ít phèn nhôm theo nhãn, giữ đất chua, không rắc vôi.', 'Do: a little aluminium sulfate as labelled, keep soil acidic, no lime.'),
              q('An toàn, kiên nhẫn: người lớn làm, đeo găng; đợi nhiều tháng.', 'Safety and patience: an adult does it with gloves; wait months.')
            ],
            model: q('Con xem giống hoa: loại trắng thì chịu. Con thử độ chua của đất bằng giấy thử. Mẹ đeo găng, pha phèn nhôm đúng liều trên nhãn, tưới vào gốc trước mùa hoa vài tháng; con không rắc vôi hay vỏ trứng. Bón quá tay thì cháy rễ, nên tụi con làm từ từ và ghi lại màu hoa.', 'I check the kind: a white one cannot change. I test the soil with test paper. Mum wears gloves, mixes aluminium sulfate as labelled and waters the roots some months before flowering; no lime or eggshells. Too much burns roots, so we go slowly and note the colours.'),
            explain: q('Để một chậu y như cũ bên cạnh mà so. Có chậu so sánh mới biết màu đổi là nhờ mình hay do thời tiết.', 'Keep one pot unchanged beside it. With that to compare, you know whether you or the weather changed the colour.')
          }
        ],
        mission: q('Nấu bắp cải tím với nước cùng người lớn, để nguội. Rót ra ba ly: một ly thêm giấm, một ly thêm baking soda, một ly để yên. Đoán trước màu từng ly. Ở đây màu đổi vì axit và kiềm, khác với cẩm tú cầu ở chỗ nào? Không uống.', 'With an adult, boil red cabbage in water and let it cool. Pour three glasses: vinegar in one, baking soda in one, nothing in the third. Guess each colour first. Here acid and alkali change it; how does a hydrangea differ? Do not drink it.')
      },
      review: {
        cards: [
          { id: 'c12hg-r1', front: q('Màu xanh của cẩm tú cầu do đâu?', 'What makes a hydrangea blue?'), back: q('Nhôm gắn với sắc tố.', 'Aluminium bound to its pigment.') },
          { id: 'c12hg-r2', front: q('Đất chua làm gì?', 'What does acidic soil do?'), back: q('Làm nhôm tan ra cho rễ hút.', 'It dissolves aluminium for the roots.') },
          { id: 'c12hg-r3', front: q('Rắc vôi thì sao?', 'What does lime do?'), back: q('Nhôm kết tủa, hoa giữ màu hồng.', 'Aluminium turns solid; blooms stay pink.') },
          { id: 'c12hg-r4', front: q('Giống trắng có đổi xanh không?', 'Can a white kind turn blue?'), back: q('Không, vì thiếu sắc tố.', 'No, it lacks the pigment.') },
          { id: 'c12hg-r5', front: q('Có nên nếm lá không?', 'Should you taste the leaves?'), back: q('Không, lá có chất độc.', 'No, they hold a poison.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
