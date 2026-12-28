/* Lesson: b10-wart — Mụn cóc: virus HPV trên da, tế bào chia nhiều, miễn dịch (Sinh học 10, virus, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-wart/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', VR = '#a855f7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function skin(d) { return '<path d="' + d + '" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var WART = 'M54,74 H78 Q74,54 86,50 Q88,34 100,40 Q108,28 118,40 Q130,36 130,52 Q140,58 136,74 H156 V106 H54 Z';
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  function virus(x, y, r) { return ball(x, y, r, VR); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(skin('M64,110 V44 Q64,20 84,20 Q104,20 104,44 V110 Z') + skin('M100,72 Q98,62 106,60 Q108,52 116,56 Q124,54 124,62 Q132,66 126,74 Q128,84 118,82 Q108,88 104,80 Q98,80 100,72 Z') + sep(160) + ques(280, 84), 126);

  /* learning part 1 */
  var figEnter = centred(rect(56, 34, 40, 20, SK) + rect(116, 34, 40, 20, SK) + rect(56, 54, 100, 20, SK) + rect(56, 76, 100, 24, '#fdba74') + virus(106, 24, 6) + virus(106, 44, 6), 94);
  var figCopy = centred(rect(58, 48, 34, 34, '#fdba74', 6) + ball(75, 65, 7, VR) + path('M98,65 H112 M106,58 L113,65 L106,72', INK, 3) + rect(120, 26, 34, 34, '#fdba74', 6) + rect(120, 68, 34, 34, '#fdba74', 6) + ball(137, 43, 7, VR) + ball(137, 85, 7, VR), 94);
  var figShed = centred(skin(WART) + virus(94, 54, 5) + virus(108, 50, 5) + virus(122, 56, 5) + rect(136, 24, 12, 8, SK, 1) + rect(66, 30, 12, 8, SK, 1), 95);

  /* learning part 2 */
  var figHide = centred(rect(56, 32, 100, 30, SK) + virus(76, 47, 6) + virus(106, 47, 6) + virus(136, 47, 6) + path('M56,86 H156', RD, 12) + ball(106, 86, 9, '#fff'), 94);
  var figFind = centred(rect(58, 50, 34, 34, '#fdba74', 6) + ball(75, 67, 7, VR) + ball(128, 67, 19, '#dbeafe') + big(128, 75, 'T', BL, 24), 98);
  var figGone = centred(skin('M58,40 Q56,24 70,26 Q78,14 88,26 Q100,26 96,40 Z') + path('M104,34 H124 M116,26 L125,34 L116,42', INK, 3) + skin('M132,40 H156 V34 H132 Z') + big(106, 88, '2', GN, 34) + path('M60,78 H88 M124,78 H152', GN, 4), 93);

  /* learning part 3 */
  var figAcid = centred(skin(WART) + path('M108,8 Q100,18 108,24 Q116,18 108,8', BL, 3) + path('M66,40 L56,30 M148,40 L156,30', OR, 4), 95);
  var figCold = centred(skin('M54,84 H78 Q76,66 90,66 Q106,54 120,66 Q134,66 132,84 H156 V108 H54 Z') + path('M106,12 V46 M91,20 L121,38 M121,20 L91,38', '#38bdf8', 4), 95);

  /* questions */
  var figC1 = card(skin('M64,110 V44 Q64,20 84,20 Q104,20 104,44 V110 Z') + ball(132, 50, 19, '#fff') + path('M132,50 V38 M132,50 L141,55', INK, 3) + sep(168) + ques(284, 84), 126);
  var figC2 = card(skin(WART) + ball(96, 58, 3, INK) + ball(108, 50, 3, INK) + ball(120, 60, 3, INK) + sep(172) + ques(286, 84), 126);
  var figP1 = card(skin(WART) + path('M62,30 L78,42 M62,42 L78,30', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(62, 40, 44, 44, '#fdba74', 8) + virus(84, 62, 8) + path('M116,40 L134,58 M134,40 L116,58', RD, 4) + sep(166) + ques(283, 84), 126);
  var figP3 = card('<rect x="56" y="58" width="96" height="42" fill="#7dd3fc"/>' + path('M56,58 Q68,50 80,58 Q92,66 104,58 Q116,50 128,58 Q140,66 152,58', BL, 3) + path('M116,82 V24 Q116,16 126,16 M138,82 V24 Q138,16 148,16 M116,40 H138', INK, 3) + sep(170) + ques(285, 84), 126);
  var figP4 = card(rect(56, 46, 96, 42, '#fdba74', 6) + path('M56,30 H152 M63,24 L56,30 L63,36 M145,24 L152,30 L145,36', INK, 3) + virus(70, 67, 4) + virus(80, 67, 4) + virus(90, 67, 4) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 40, 88, 60, '#fef3c7') + path('M54,42 L104,16 L154,42', INK, 4) + rect(94, 70, 20, 30, '#92400e') + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(60, 46, 56, 52, '#475569', 4) + rect(68, 38, 10, 8, RD, 1) + rect(98, 38, 10, 8, BL, 1) + path('M136,40 Q124,56 136,64 Q148,56 136,40', OR, 3) + sep(168) + ques(284, 84), 126);
  var figA2 = card(rect(60, 48, 88, 34, '#e2e8f0', 4) + rect(78, 26, 52, 22, '#fff', 1) + rect(78, 72, 52, 28, '#fff', 1) + path('M88,82 H120 M88,91 H120', GY, 3) + sep(168) + ques(284, 84), 126);
  var figA3 = card(skin('M62,28 H86 V66 Q112,68 136,84 Q144,98 130,100 H62 Z') + ball(112, 92, 4, OR) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(skin(WART) + virus(94, 54, 5) + virus(108, 50, 5) + virus(122, 56, 5), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-wart',
    version: 1,
    minutes: 45,
    summary: q('Mụn cóc do virus HPV chui qua vết trầy, làm tế bào da chia nhiều và lớp sừng dày lên. Virus nằm im nên lâu mới bị phát hiện, nhưng thường tự hết.', 'Warts come from HPV entering a scratch. Skin cells divide more and the horny layer thickens. It hides well, yet mostly clears by itself.'),
    terms: [q('mụn cóc', 'wart'), q('virus HPV', 'human papillomavirus'), q('lớp sừng', 'horny layer'), q('miễn dịch', 'immunity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dr. Wynn Tran Official', verified: '2026-12-27', title: q('Mụn cóc từ đâu ra?', 'Where do warts come from? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EiMELhFjmhc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Mụn cóc là gì và làm sao cho hết? (tiếng Anh)', 'What are warts — and how do you get rid of them?'), url: 'https://www.youtube.com/watch?v=6keLhobjwbU' }
    ],
    steps: {
      hook: {
        scenario: q('Nam có một cục sần nhỏ trên ngón tay. Bà bảo: “Chắc tại con sờ con cóc hôm trước.” Con cóc thì vẫn ngồi trong góc vườn.', 'Nam has a small rough bump on one finger. Grandma says, “It must be from touching that toad the other day.” The toad is still sitting in a corner of the garden.'),
        prompt: q('Cục sần này từ đâu ra?', 'Where did this bump come from?'),
        figure: { svg: figHook, alt: q('Ngón tay có một cục sần.', 'A finger with a rough bump.') },
        options: [
          { text: q('Nhựa trên da con cóc', 'Juice from the toad’s skin') },
          { text: q('Bụi bẩn lâu ngày', 'Dirt building up') },
          { text: q('Một loại virus lây từ da người', 'A virus caught from human skin') }
        ],
        answer: 2,
        reveal: q('Con cóc bị oan. Mụn cóc do virus HPV sống trên da người. Virus chui qua một vết trầy rất nhỏ, xuống lớp tế bào dưới đáy da. Ở đó nó làm tế bào chia nhiều hơn bình thường. Lớp sừng trên cùng dày lên thành cục sần.', 'The toad is innocent. Warts come from HPV, a virus that lives on human skin. It slips through a tiny scratch to the bottom layer of skin cells. There it makes cells divide more than usual. The horny layer on top thickens into a rough bump.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-wart/skin-lab',
        tasks: [
          { id: 'b10wa-t1', auto: true, text: q('Mở Có lây không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it spread. Get 4 cases right on the first guess.') },
          { id: 'b10wa-t2', auto: true, text: q('Mở Cục này là gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is this bump. Get 4 cases right on the first guess.') },
          { id: 'b10wa-t3', auto: false, text: q('Hỏi ba người lớn: hồi nhỏ có ai từng bị mụn cóc, rồi nó hết bằng cách nào? Ghi lại, kể rồi đánh dấu.', 'Ask three adults: did they have a wart as a child, and how did it go away? Note it, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Virus xây cục sần', 'How a virus builds a bump'), items: [
              { svg: figEnter, alt: q('Virus lọt qua khe hở trên da.', 'Viruses passing a gap in the skin.'), text: q('HPV cần một **vết trầy nhỏ** để xuống tới **lớp tế bào đáy**, nơi da sinh tế bào mới.', 'HPV needs a **small scratch** to reach the **bottom layer**, where skin makes new cells.') },
              { svg: figCopy, alt: q('Một tế bào nhiễm thành hai.', 'One infected cell becomes two.'), text: q('Gene của virus làm tế bào **chia nhiều hơn**. Mỗi tế bào mới lại **mang theo virus**.', 'Virus genes make the cell **divide more**. Each new cell **carries the virus** too.') },
              { svg: figShed, alt: q('Virus ở mặt trên cục sần, vảy da rơi ra.', 'Viruses near the top, flakes coming off.'), text: q('**Lớp sừng dày lên**. Virus hoàn chỉnh nằm ở trên cùng, theo **vảy da** rơi ra ngoài.', 'The **horny layer thickens**. Finished viruses sit at the top and leave with **skin flakes**.') }
          ] },
          { type: 'check', question: mc('b10wa-c1', 'predict',
            q('Lan trầy tay rồi dùng chung khăn với người có mụn cóc. Hai tuần sau tay vẫn nhẵn. Chắc chắn không bị chưa?', 'Lan had a scratch and shared a towel with someone who has a wart. Two weeks on, the hand is still smooth. Is it certain that nothing was caught?'),
            [
              [q('Chắc rồi', 'Yes, certain'), q('Tế bào cần thời gian để dày lên không?', 'Do cells need time to pile up?')],
              [q('Chưa chắc, có khi vài tháng sau mới nổi lên', 'Not yet; it may take months to show'), q('Từ lúc nhiễm tới lúc thấy cục là một quãng dài.', 'There is a long gap between catching it and seeing a bump.'), true],
              [q('Chắc, vì khăn không lây được', 'Yes, as towels cannot pass it on'), q('Vảy da có bám vào khăn không?', 'Can skin flakes cling to a towel?')],
              [q('Chưa chắc, vì virus còn đang ngồi trên khăn chờ ngày đẹp trời mới chịu dọn đồ đạc sang nhà mới trên tay Lan', 'Not yet, for the virus is still sitting on the towel, waiting for a fine day to pack up and move to its new home on Lan’s hand'), q('Virus có biết chọn ngày không?', 'Does a virus pick its day?')]
            ],
            q('Vì chậm như vậy nên thường không ai biết mình lây từ đâu.', 'It is so slow that people seldom know where they caught it.'),
            { svg: figC1, alt: q('Ngón tay nhẵn và đồng hồ.', 'A smooth finger and a clock.') }) },
          { type: 'chain', title: q('Vì sao nó ở lâu', 'Why it stays so long'), items: [
              { svg: figHide, alt: q('Virus ở trên, mạch máu ở dưới.', 'Viruses above, a blood vessel below.'), text: q('Virus **không vào máu** và ít làm tế bào vỡ, nên **hệ miễn dịch** khó nhận ra.', 'It **stays out of the blood** and seldom bursts cells, so the **immune system** hardly notices.') },
              { svg: figFind, alt: q('Tế bào T gặp tế bào nhiễm.', 'A T cell meets an infected cell.'), text: q('Khi **tế bào T** nhận ra, chúng diệt tế bào nhiễm. Có khi **cả đám** cùng lặn.', 'Once **T cells** notice, they kill the infected cells. Sometimes **the whole group** fades together.') },
              { svg: figGone, alt: q('Cục sần biến mất sau khoảng hai năm.', 'A bump gone after about two years.'), text: q('Ở **trẻ em**, phần lớn mụn cóc **tự hết** trong khoảng **2 năm**, không để sẹo.', 'In **children** most warts **clear by themselves** within about **2 years**, with no scar.') }
          ] },
          { type: 'check', question: mc('b10wa-c2', 'explain',
            q('Nhìn gần, nhiều mụn cóc có mấy chấm đen li ti. Người ta hay gọi là “hạt giống”. Thật ra đó là gì?', 'Seen up close, many warts have tiny black dots. People often call them “seeds”. What are they really?'),
            [
              [q('Bụi dính vào', 'Dirt stuck on it'), q('Rửa tay kĩ thì chấm có mất không?', 'Do they wash off?')],
              [q('Trứng của virus', 'Virus eggs'), q('Virus có đẻ trứng không? Mắt thường thấy được virus không?', 'Does a virus lay eggs? Could you see one by eye?')],
              [q('Mạch máu rất nhỏ bị đông máu bên trong', 'Very small blood vessels with clotted blood inside'), q('Vì vậy gọt vào là dễ chảy máu.', 'That is why it bleeds easily if cut.'), true],
              [q('Hạt đen thật, gieo xuống đất rồi tưới nước mỗi ngày thì sẽ mọc lên một cây mụn cóc có hoa màu tím rất đẹp', 'Real seeds: sow them, water them each day, and up comes a wart tree with very pretty purple flowers'), q('Da người có làm ra hạt cây không?', 'Can human skin make plant seeds?')]
            ],
            q('Mụn cóc lôi mạch máu nhỏ lên gần mặt da, nên chúng dễ bị vỡ và đông lại.', 'A wart draws small vessels up near the surface, where they easily break and clot.'),
            { svg: figC2, alt: q('Mụn cóc có chấm đen.', 'A wart with black dots.') }) },
          { type: 'chain', title: q('Muốn hết nhanh hơn', 'To clear it sooner'), items: [
              { svg: figAcid, alt: q('Giọt thuốc làm lớp sừng bong ra.', 'A drop of medicine peeling the horny layer.'), text: q('**Salicylic acid** ở tiệm thuốc làm **bong lớp sừng** từng chút. Phải bôi đều **nhiều tuần**.', '**Salicylic acid** from a pharmacy **peels the horny layer** bit by bit. It takes **many weeks**.') },
              { svg: figCold, alt: q('Bông tuyết trên cục sần.', 'A snowflake over a bump.'), text: q('Bác sĩ có thể **áp lạnh**: tế bào nhiễm chết, và **miễn dịch** được đánh thức.', 'A doctor can **freeze** it: infected cells die and the **immune system** is woken up.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói về mụn cóc thường ở tay chân. HPV có rất nhiều loại; vài loại khác có thể gây ung thư và đã có vaccine ngừa.', 'This is about common warts on hands and feet. HPV has many types; a few others can cause cancer, and there is a vaccine.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: virus vào bằng cửa nào, ở lớp nào, và ra ngoài bằng cách nào?', 'Ask: which door does the virus use, which layer does it live in, and how does it get out?') },
        keyPoints: [
          { svg: figEnter, alt: q('Cửa vào.', 'The way in.'), text: q('Một vết trầy nhỏ, da ướt mềm.', 'A small scratch, soft wet skin.') },
          { svg: figCopy, alt: q('Chia quá nhiều.', 'Too much dividing.'), text: q('Virus xúi tế bào da chia thêm.', 'The virus makes skin cells divide more.') },
          { svg: figFind, alt: q('Miễn dịch dọn.', 'Immunity clears it.'), text: q('Nhận ra chậm, nhưng thường tự hết.', 'Slow to notice, but it mostly clears.') }
        ],
        links: [
          { lesson: 'b10-virus', note: q('Con đã biết virus phải nhờ tế bào mới nhân lên được. Mụn cóc là một ví dụ con sờ thấy được.', 'You know a virus needs a cell to multiply. A wart is an example you can feel.') },
          { lesson: 'b10-cell-cycle', note: q('Tế bào bình thường chia có kiểm soát. HPV đẩy cho chu kì ấy chạy thêm vòng.', 'Normal cells divide under control. HPV pushes that cycle to run extra rounds.') }
        ]
      },
      practice: {
        questions: [
          mc('b10wa-p1', 'find-error',
            q('Bạn nói: “Mụn cóc có rễ ăn sâu tới xương, phải đào hết rễ mới khỏi.” Nhầm ở đâu?', 'A friend says, “A wart has roots down to the bone; you must dig out every root to cure it.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mụn cóc có phải cái cây không?', 'Is a wart a plant?')],
              [q('Phải nói là rễ chỉ tới cơ', 'It should say the roots just reach the muscle'), q('Vậy vẫn là có rễ sao?', 'So it would still have roots?')],
              [q('Phải nói là rễ mọc ngược lên trời để hứng nắng, nên ai có mụn cóc thì đừng đội nón khi ra đường', 'It should say the roots grow up to the sky for sunlight, so people with warts must never wear a hat outdoors'), q('Da có hứng nắng để sống như lá không?', 'Does skin live on sunlight like a leaf?')],
              [q('Nó không có rễ, chỉ nằm trong lớp da ngoài cùng', 'It has no roots and sits just in the outer layer of skin'), q('Đào sâu chỉ thêm sẹo và dễ lan.', 'Digging just adds scars and helps it spread.'), true]
            ],
            q('Dưới bàn chân, sức nặng ép cục vào trong nên trông như có rễ.', 'Under the foot your weight presses it inward, so it seems rooted.'),
            { svg: figP1, alt: q('Mụn cóc và dấu gạch.', 'A wart and a cross.') }),
          mc('b10wa-p2', 'what-if',
            q('Giả sử virus này vừa vào da là phá vỡ tế bào ngay, làm da viêm đỏ. Khi đó thì sao?', 'Suppose this virus burst skin cells the moment it got in, leaving the skin red and sore. What then?'),
            [
              [q('Mụn cóc sẽ to hơn', 'Warts would be bigger'), q('Tế bào vỡ hết thì lấy gì chồng lên?', 'If the cells burst, what would pile up?')],
              [q('Không có gì khác', 'No difference'), q('Viêm đỏ có báo động cho cơ thể không?', 'Does soreness alert the body?')],
              [q('Cơ thể được báo động sớm, virus khó ở lâu', 'The body would be alerted early and the virus could not stay long'), q('Im lặng mới là cách nó sống dai.', 'Staying quiet is how it lasts.'), true],
              [q('Virus sẽ bị bắt đền tiền tế bào, trả góp mỗi tháng một ít cho tới khi nào da đồng ý tha thì mới được đi', 'The virus would have to pay for the broken cells in monthly parts until the skin agreed to let it go'), q('Ai đi thu tiền của virus?', 'Who collects money from a virus?')]
            ],
            q('Cúm thì ngược lại: phá nhanh, sốt sớm, và cơ thể thường dẹp xong trong một hai tuần.', 'Flu is the opposite: quick damage, early fever, and the body mostly clears it in a week or two.'),
            { svg: figP2, alt: q('Tế bào có virus.', 'A cell with a virus.') }),
          mc('b10wa-p3', 'explain',
            q('Quanh hồ bơi và phòng thay đồ, người ta khuyên mang dép. Việc đó liên quan gì tới mụn cóc bàn chân?', 'Around pools and changing rooms you are told to wear flip-flops. What has that to do with warts on the feet?'),
            [
              [q('Dép làm chân đẹp hơn', 'They make feet look nicer'), q('Đẹp hơn thì virus có tránh không?', 'Does a virus avoid pretty feet?')],
              [q('Da ngâm nước mềm, dễ trầy; sàn ướt lại có vảy da mang virus', 'Wet skin is soft and easily scratched, and the damp floor holds flakes with the virus'), q('Có cửa mở lại có sẵn virus.', 'An open door, with the virus waiting.'), true],
              [q('Nước hồ bơi làm da mọc sừng', 'Pool water makes skin grow horn'), q('Vậy ai bơi cũng bị sao?', 'Would every swimmer get it, then?')],
              [q('Để khỏi ướt sàn', 'To keep the floor dry'), q('Đi dép thì sàn có khô không?', 'Do flip-flops dry a floor?')]
            ],
            q('Bơi xong lau khô kẽ chân. Da khô và lành là hàng rào tốt nhất.', 'Dry between your toes after a swim. Dry, unbroken skin is the best barrier.'),
            { svg: figP3, alt: q('Hồ bơi có thang.', 'A pool with a ladder.') }),
          {
            id: 'b10wa-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào da rộng 33 µm, mỗi µm bằng 1 000 nm. Virus HPV có đường kính 55 nm. Xếp virus thành một hàng ngang hết bề rộng tế bào thì được bao nhiêu con?', 'A skin cell is 33 µm wide, and each µm is 1 000 nm. An HPV particle is 55 nm across. How many fit in a row right across the cell?'),
            figure: { svg: figP4, alt: q('Tế bào và hàng virus.', 'A cell and a row of viruses.') },
            answer: 600, tolerance: 0, unit: q('con', 'particles'),
            commonErrors: [
              { value: 0.6, feedback: q('Con chia mà chưa đổi µm ra nm.', 'You divided before turning µm into nm.') },
              { value: 60, feedback: q('Con lệch một chữ số 0.', 'You are one zero out.') }
            ],
            wrongFeedback: q('Đổi bề rộng tế bào ra nm trước.', 'Turn the cell width into nm first.'),
            hint: q('33 nghìn chia cho 55.', '33 thousand divided by 55.'),
            explain: q('Virus nhỏ tới mức kính hiển vi thường không thấy được, phải dùng kính hiển vi điện tử.', 'They are too small for an ordinary microscope; it takes an electron microscope.')
          },
          {
            id: 'b10wa-p5', type: 'order', kind: 'predict',
            prompt: q('Một mụn cóc hình thành: xếp thứ tự.', 'How a wart comes about: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Da bị trầy một vết nhỏ', 'The skin gets a small scratch') },
              { text: q('Virus tới lớp tế bào dưới đáy', 'The virus reaches the bottom layer of cells') },
              { text: q('Tế bào nhiễm chia nhiều hơn', 'Infected cells divide more') },
              { text: q('Lớp sừng dày lên thành cục sần', 'The horny layer thickens into a rough bump') }
            ],
            wrongFeedback: q('Virus cần một chỗ hở để đi vào.', 'The virus needs a gap to get in.'),
            hint: q('Trầy, vào, chia, dày.', 'Scratch, enter, divide, thicken.'),
            explain: q('Dán kín vết trầy là chặn ngay từ bước đầu.', 'Covering a scratch stops it at the first step.')
          },
          mc('b10wa-p6', 'compute',
            q('Một trường có 500 em, 8% bị mụn cóc. Giả sử hai năm sau, 75% số em đó tự hết và không ai lây thêm. Còn mấy em bị?', 'A school has 500 pupils and 8% have warts. Suppose that two years later 75% of those have cleared by themselves and nobody new has caught it. How many still have warts?'),
            [
              [q('10 em', '10 pupils'), q('40 em bị, một phần tư còn lại.', '40 had them, and a quarter are left.'), true],
              [q('30 em', '30 pupils'), q('Đó là số em đã hết.', 'That is how many have cleared.')],
              [q('125 em', '125 pupils'), q('Con quên lấy phần trăm bị bệnh trước.', 'You skipped the share who had warts.')],
              [q('40 em', '40 pupils'), q('Đó là lúc đầu, chưa trừ ai.', 'That is the start, before anyone cleared.')]
            ],
            q('Vì nhiều em tự hết nên khó biết mẹo dân gian có công thật không. Phải so với nhóm không làm gì.', 'As many clear by themselves, it is hard to tell if a folk cure did it. You must compare with a group that did nothing.'),
            { svg: figP6, alt: q('Trường học.', 'A school.') })
        ]
      },
      apply: {
        intro: q('Nước bình ắc quy, cái máy in, và chuyến đi hồ bơi.', 'Battery acid, a copier, and a trip to the pool.'),
        questions: [
          mc('b10wa-a1', 'real-world',
            q('Anh họ định nhỏ nước bình ắc quy lên mụn cóc cho nó cháy đi, vì nghe trên mạng nói một lần là hết. Con nói gì?', 'An older cousin plans to drip battery acid on a wart to burn it off, having read online that once is enough. What do you say?'),
            [
              [q('Đừng làm: axit đó gây bỏng sâu, để sẹo; hỏi dược sĩ hay bác sĩ', 'Do not: that acid burns deep and scars; ask a pharmacist or doctor'), q('Thuốc bán ở tiệm nhẹ hơn và có hướng dẫn.', 'Pharmacy products are milder and come with directions.'), true],
              [q('Pha thêm chút nước đá cho mát rồi hãy nhỏ, vừa nhỏ vừa thổi nhè nhẹ thì sẽ không thấy đau chút nào đâu', 'Add a little iced water to cool it first, and blow on it gently while dripping, so that it will not hurt one bit'), q('Mát hơn thì axit có hết ăn da không?', 'Does cooling stop acid from eating skin?')],
              [q('Nhỏ ít thôi', 'Use just a drop'), q('Một giọt axit đặc có gây bỏng không?', 'Can one drop of strong acid burn?')],
              [q('Lấy nhang đốt cho nhanh', 'Burn it with incense'), q('Bỏng có dễ nhiễm trùng không?', 'Can a burn get infected?')]
            ],
            q('Lỡ dính axit: xả nước sạch liên tục ít nhất 15 phút rồi đi khám ngay.', 'If acid gets on the skin: rinse with clean water for at least 15 minutes, then see a doctor at once.'),
            { svg: figA1, alt: q('Bình ắc quy.', 'A car battery.') }),
          mc('b10wa-a2', 'connect',
            q('Có người lạ lẻn vào văn phòng, bỏ một tờ giấy vào máy in. Máy cứ thế in ra cả chồng tờ rơi của người đó. Giống điều gì trong bài?', 'A stranger slips into an office and puts one sheet in the copier. The machine goes on to print a whole pile of their leaflets. What in the lesson is this like?'),
            [
              [q('Mạch máu nhỏ bị đông', 'Small vessels clotting'), q('Có ai bị chảy máu trong chuyện này không?', 'Does anybody bleed in this story?')],
              [q('Da dày lên vì cọ xát', 'Skin thickened by rubbing'), q('Cái gì đang được in ra nhiều?', 'What is being made in large numbers?')],
              [q('Thuốc làm bong da', 'Medicine peeling the skin'), q('Người lạ đang gỡ bớt hay làm thêm?', 'Is the stranger taking away or adding?')],
              [q('Virus không tự nhân lên được, nó mượn đồ nghề của tế bào', 'A virus cannot multiply alone; it borrows the tools of the cell'), q('Tờ giấy là bộ gene, máy in là tế bào.', 'The sheet is the genes, the copier is the cell.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy in vẫn là một cái máy, còn tế bào nhiễm thì chia ra thêm nhiều tế bào nữa.', 'The picture breaks at one point: a copier stays one machine, while an infected cell divides into more cells.'),
            { svg: figA2, alt: q('Máy in và tờ giấy.', 'A copier and a sheet of paper.') }),
          {
            id: 'b10wa-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ con có mụn cóc dưới bàn chân, tuần sau cả nhà đi hồ bơi. Em sợ bị bạn chê. Con giúp em thế nào?', 'Your younger cousin has a wart under one foot, and the family goes to the pool next week. The child fears being teased. How do you help?'),
            figure: { svg: figA3, alt: q('Bàn chân có một nốt.', 'A foot with one spot.') },
            points: [
              q('Tránh lây: dán băng chống nước, mang dép, khăn riêng.', 'No spreading: waterproof plaster, flip-flops, own towel.'),
              q('Chăm da: không cạy, rửa tay sau khi chạm, nhờ người lớn hỏi dược sĩ hay bác sĩ.', 'Skin care: no picking, wash hands after touching, an adult asks a pharmacist or doctor.'),
              q('Tâm lí: nói em biết nhiều người bị, không phải do ở dơ, thường sẽ hết.', 'Feelings: many people get them, it is not about being dirty, and they mostly clear.')
            ],
            model: q('Con nói với em là rất nhiều bạn từng bị, không phải do ở dơ, và thường sẽ hết. Con dán miếng băng chống nước lên chỗ đó, cho em mang dép khi đi quanh hồ và dùng khăn riêng. Con nhắc em đừng cạy, chạm vào thì rửa tay. Mẹ em sẽ hỏi dược sĩ nên bôi thuốc nào.', 'I tell my cousin that lots of children have had one, that it is not about being dirty and that it will most likely clear. I put a waterproof plaster on it, bring flip-flops to wear around the pool and a separate towel. I remind them not to pick it and to wash their hands after touching it. Their mother will ask a pharmacist what to use.'),
            explain: q('Người bị tiểu đường hay suy giảm miễn dịch thì đừng tự chữa ở chân, hãy đi khám trước.', 'Anyone with diabetes or a weak immune system should not treat a foot themselves; see a doctor first.')
          }
        ],
        mission: q('Lấy chút bột mì xoa lên tay, coi như vảy da có virus. Làm việc bình thường 10 phút: mở cửa, lau khăn, cầm bút. Đoán trước: bột sẽ dính ở đâu? Đi tìm rồi rửa tay, xem còn sót chỗ nào.', 'Rub a little flour on your hands and call it flakes with virus. Carry on as usual for 10 minutes: open doors, use a towel, hold a pen. Guess first: where will it end up? Go and look, then wash your hands and see what is left.')
      },
      review: {
        cards: [
          { id: 'b10wa-r1', front: q('Mụn cóc do đâu?', 'What causes warts?'), back: q('Virus HPV, lây từ da người.', 'HPV, caught from human skin.') },
          { id: 'b10wa-r2', front: q('Virus vào da bằng cách nào?', 'How does it get into the skin?'), back: q('Qua vết trầy nhỏ.', 'Through a small scratch.') },
          { id: 'b10wa-r3', front: q('Vì sao cơ thể nhận ra chậm?', 'Why is the body slow to notice?'), back: q('Virus nằm trong da, không vào máu.', 'It stays in the skin, out of the blood.') },
          { id: 'b10wa-r4', front: q('Mụn cóc có rễ không?', 'Does a wart have roots?'), back: q('Không, nó nằm ở lớp da ngoài.', 'No, it sits in the outer skin.') },
          { id: 'b10wa-r5', front: q('Sao không nên cạy?', 'Why not pick at it?'), back: q('Dễ lan sang chỗ khác và người khác.', 'It can spread to other places and people.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
