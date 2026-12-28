/* Lesson: b11-tears — Nước mắt: màng ba lớp, phản xạ tiết lệ, khóc vì cảm xúc (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-tears/tear-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', SK = '#fed7aa', WT = '#60a5fa', YL = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(x, y) { return '<path d="M' + (x - 42) + ',' + y + ' Q' + x + ',' + (y - 38) + ' ' + (x + 42) + ',' + y + ' Q' + x + ',' + (y + 38) + ' ' + (x - 42) + ',' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + ball(x, y, 13, '#a16207') + '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + INK + '"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 14) + ' Q' + (x + 13) + ',' + (y + 3) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 13) + ',' + (y + 3) + ' ' + x + ',' + (y - 14) + ' Z" fill="' + WT + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function brain(x, y) { return '<path d="M' + (x - 24) + ',' + (y + 10) + ' Q' + (x - 32) + ',' + (y - 12) + ' ' + (x - 10) + ',' + (y - 20) + ' Q' + (x + 12) + ',' + (y - 28) + ' ' + (x + 24) + ',' + (y - 8) + ' Q' + (x + 32) + ',' + (y + 12) + ' ' + (x + 6) + ',' + (y + 16) + ' Q' + (x - 14) + ',' + (y + 22) + ' ' + (x - 24) + ',' + (y + 10) + ' Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }
  function face(x, y) { return ball(x, y, 36, SK) + '<circle cx="' + (x - 13) + '" cy="' + (y - 6) + '" r="4" fill="' + INK + '"/><circle cx="' + (x + 13) + '" cy="' + (y - 6) + '" r="4" fill="' + INK + '"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M58,34 H92 M58,64 H84 M58,94 H92', '#94a3b8', 4) + face(124, 64) + drop(137, 80) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figBlink = centred(path('M62,62 Q104,100 146,62 M74,78 L68,90 M104,84 V98 M134,78 L140,90', INK, 5) + path('M104,18 V42 M94,34 L104,46 L114,34', BL, 5), 96);
  var figLayers = centred(rect(60, 28, 88, 14, YL, 1) + rect(60, 42, 88, 38, WT, 1) + rect(60, 80, 88, 14, '#fbcfe8', 1), 96);
  var figGuard = centred('<path d="M104,20 L142,34 Q144,82 104,106 Q64,82 66,34 Z" fill="#dbeafe" stroke="' + INK + '" stroke-width="4"/>' + drop(104, 62), 96);

  /* learning part 2 */
  var figNerve = centred(ball(68, 88, 6, '#78716c') + path('M78,82 Q92,66 108,58', GN, 5) + brain(124, 40), 94);
  var figGland = centred(brain(84, 38) + path('M94,60 L112,80 M112,68 V82 H98', GN, 5) + drop(128, 92) + drop(146, 74), 95);
  var figDrain = centred(eye(110, 56) + path('M68,62 V104 M60,96 L68,106 L76,96', BL, 5), 94);

  /* learning part 3 */
  var figFeel = centred('<path d="M104,104 Q56,68 66,40 Q82,18 104,42 Q126,18 142,40 Q152,68 104,104 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="4"/>' + drop(104, 66), 96);
  var figStare = centred(rect(66, 22, 76, 50, '#bfdbfe', 4) + path('M104,74 V90 M82,92 H126', INK, 5), 96);

  /* questions */
  var figC1 = card(eye(104, 64) + sep(172) + ques(286, 84), 126);
  var figC2 = card(face(104, 64) + drop(91, 80) + drop(117, 80) + sep(172) + ques(286, 84), 126);
  var figP1 = card(face(104, 64) + drop(117, 80) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 42, 88, 38, WT, 1) + rect(60, 80, 88, 14, '#fbcfe8', 1) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(88, 38, 34, 62, '#ffffff', 5) + '<path d="M92,38 L98,18 H112 L118,38 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + drop(105, 72) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M62,62 Q104,100 146,62 M74,78 L68,90 M104,84 V98 M134,78 L140,90', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(drop(80, 66) + drop(128, 66) + sep(172) + ques(286, 84), 126);
  var figA1 = card(eye(104, 48) + '<circle cx="78" cy="96" r="4" fill="#a16207"/><circle cx="96" cy="102" r="4" fill="#a16207"/><circle cx="114" cy="96" r="4" fill="#a16207"/><circle cx="130" cy="102" r="4" fill="#a16207"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M60,98 L76,34 H132 L148,98 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>' + path('M88,96 L116,52', INK, 6) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(82, 48, 16, SK) + path('M58,106 Q60,74 82,74 Q104,74 106,106', INK, 5) + drop(134, 60) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(rect(60, 28, 88, 14, YL, 1) + rect(60, 42, 88, 38, WT, 1) + rect(60, 80, 88, 14, '#fbcfe8', 1), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-tears',
    version: 1,
    minutes: 45,
    summary: q('Mắt luôn có một màng nước mắt ba lớp. Bụi, khói hay gió gây phản xạ tiết thêm để rửa. Xúc động mạnh cũng làm tuyến lệ tiết nhiều.', 'A three-layer tear film always covers the eye. Dust, smoke or wind trigger a reflex flood, and strong feelings do too.'),
    terms: [q('tuyến lệ', 'tear gland'), q('màng nước mắt', 'tear film'), q('giác mạc', 'cornea'), q('phản xạ', 'reflex')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiểu biết mỗi ngày', verified: '2026-12-27', title: q('Tại sao chúng ta lại khóc và nước mắt đến từ đâu?', 'Why do we cry, and where do tears come from? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=T4ngzJmq8n0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao ta khóc? Ba loại nước mắt (tiếng Anh)', 'Why do we cry? The three types of tears'), url: 'https://www.youtube.com/watch?v=keMF8YzQoRM' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm Nam đạp xe xuống dốc, gió tạt vào mặt. Xuống tới nơi, hai hàng nước mắt chảy dài. Lan hoảng hốt: “Ai làm gì mà khóc?” Nam ngơ ngác: “Đâu có, đang vui mà.”', 'Early one morning Nam rides downhill with the wind in his face. At the bottom, tears are running down both cheeks. Lan is alarmed: “Who made you cry?” Nam is puzzled: “Nobody. I am happy.”'),
        prompt: q('Không buồn, sao nước mắt vẫn chảy?', 'No sadness, so why the tears?'),
        figure: { svg: figHook, alt: q('Gương mặt trong gió.', 'A face in the wind.') },
        options: [
          { text: q('Gió mang hơi nước tới đọng lại', 'The wind brought moisture that settled') },
          { text: q('Nam buồn mà không biết', 'Nam is sad without knowing it') },
          { text: q('Mắt đang tự bảo vệ', 'The eyes are protecting themselves') }
        ],
        answer: 2,
        reveal: q('Gió làm lớp nước trên mắt bay hơi nhanh và kích thích mặt mắt. Dây thần kinh báo lên não, não bảo tuyến lệ tiết thêm. Nước ra nhiều quá, chảy đi không kịp nên tràn xuống má. Đó là phản xạ, không cần buồn vui gì cả.', 'Wind dries the film on the eye and irritates its surface. Nerves tell the brain, and the brain tells the tear gland to make more. Too much comes to drain away, so it spills down the cheeks. It is a reflex and needs no feelings at all.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-tears/tear-lab',
        tasks: [
          { id: 'b11nm-t1', auto: true, text: q('Mở Nước mắt loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of tear. Get 4 cases right on the first guess.') },
          { id: 'b11nm-t2', auto: true, text: q('Mở Chăm mắt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Eye care. Get 4 cases right on the first guess.') },
          { id: 'b11nm-t3', auto: false, text: q('Soi gương chỗ sáng, tìm một chấm nhỏ ở mí dưới, sát góc trong mắt. Chỉ nhìn, đừng chạm tay. Nó để làm gì? Đoán rồi đánh dấu.', 'In a bright mirror, find a tiny dot on the lower lid near the inner corner. Look, do not touch. What is it for? Guess, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tấm màng mỏng', 'The thin film'), items: [
              { svg: figBlink, alt: q('Mí mắt khép xuống.', 'A lid closing.'), text: q('Mỗi lần **chớp**, mí mắt **trải** một màng nước mắt mới lên **giác mạc**.', 'Each **blink spreads** a fresh tear film over the **cornea**.') },
              { svg: figLayers, alt: q('Ba lớp chồng lên nhau.', 'Three stacked layers.'), text: q('Màng có ba lớp: trong là **chất nhầy** giúp bám, giữa là **nước**, ngoài là **dầu**.', 'It has three layers: **mucus** inside to cling, **water** in the middle, **oil** outside.') },
              { svg: figGuard, alt: q('Tấm khiên có giọt nước.', 'A shield with a drop.'), text: q('Dầu giữ nước **lâu bay hơi**. Trong nước có **lysozyme**, một enzyme **phá vỏ vi khuẩn**.', 'Oil **slows evaporation**. The water holds **lysozyme**, an enzyme that **breaks bacterial walls**.') }
          ] },
          { type: 'check', question: mc('b11nm-c1', 'predict',
            q('Con đang vui, mắt không vướng bụi, trời lặng gió. Lúc này trên mắt con có nước mắt không?', 'You are cheerful, with no dust in your eye and no wind. Are there tears on your eye right now?'),
            [
              [q('Không có giọt nào', 'Not a drop'), q('Mắt khô hẳn thì mí trượt có êm không?', 'Would lids glide on a bone-dry eye?')],
              [q('Có, một màng rất mỏng', 'Yes, a very thin film'), q('Nó mỏng tới nỗi con không cảm thấy.', 'It is so thin that you do not feel it.'), true],
              [q('Có, đang chảy xuống má', 'Yes, running down your cheek'), q('Sờ lên má lúc này có ướt không?', 'Is your cheek wet right now?')],
              [q('Nước mắt đang nghỉ trưa trong tai, chờ tới giờ có phim buồn mới chịu leo lên mắt làm việc', 'Tears are napping in your ear, waiting for a sad film before climbing up to work'), q('Tai có chứa nước mắt không?', 'Does an ear store tears?')]
            ],
            q('Màng ấy còn giúp ánh sáng đi vào thật êm. Mặt mắt gồ ghề thì hình sẽ nhoè.', 'That film also gives light a smooth way in. A rough surface would blur the picture.'),
            { svg: figC1, alt: q('Một con mắt.', 'An eye.') }) },
          { type: 'chain', title: q('Báo động!', 'Alarm!'), items: [
              { svg: figNerve, alt: q('Hạt bụi và não.', 'A speck and the brain.'), text: q('Bụi, khói chạm vào mắt. **Dây thần kinh** ở giác mạc **báo ngay** lên não.', 'Dust or smoke touches the eye. **Nerves** in the cornea **report at once** to the brain.') },
              { svg: figGland, alt: q('Não ra lệnh, nước mắt chảy.', 'The brain orders tears.'), text: q('Não ra lệnh cho **tuyến lệ** phía trên mắt **tiết thật nhiều** để rửa.', 'The brain orders the **tear gland** above the eye to **pour out** and wash.') },
              { svg: figDrain, alt: q('Nước chảy đi ở góc mắt.', 'Tears leaving at the corner.'), text: q('Nước thừa rút vào **lỗ nhỏ** ở góc trong mắt. Nhiều quá thì **tràn ra má**.', 'Extra tears drain into **tiny holes** at the inner corner. Too many and they **spill over**.') }
          ] },
          { type: 'check', question: mc('b11nm-c2', 'explain',
            q('Khóc một hồi thì mũi cũng chảy nước. Vì sao?', 'After a good cry your nose runs too. Why?'),
            [
              [q('Mũi khóc theo cho có bạn', 'The nose cries along for company'), q('Mũi có biết buồn không?', 'Can a nose feel sad?')],
              [q('Con bị cảm lạnh ngay lúc đó', 'You caught a cold at that very moment'), q('Nín khóc một lúc thì mũi còn chảy không?', 'Does it go on after you stop crying?')],
              [q('Có ống nhỏ dẫn nước mắt xuống mũi', 'A small tube carries tears into the nose'), q('Vì vậy khóc xong hay phải xì mũi.', 'That is why a cry ends with nose blowing.'), true],
              [q('Nước mắt chạy vòng ra sau gáy, ghé chợ mua cái khăn, rồi mới quay lại chui vào mũi nghỉ', 'Tears run round the back of your neck, stop to buy a hanky, then return to rest in the nose'), q('Đi vòng ra gáy thì gáy có ướt không?', 'Would your neck get wet?')]
            ],
            q('Ngày thường, nước mắt cũng đi đường ấy, chỉ là ít quá nên con không để ý.', 'Tears take this path every day, just too few for you to notice.'),
            { svg: figC2, alt: q('Gương mặt đang khóc.', 'A crying face.') }) },
          { type: 'chain', title: q('Buồn, vui, và màn hình', 'Sorrow, joy and screens'), items: [
              { svg: figFeel, alt: q('Trái tim và giọt nước.', 'A heart and a drop.'), text: q('**Xúc động mạnh** cũng ra lệnh cho tuyến lệ. **Khóc** còn báo cho người khác: con **cần được an ủi**.', '**Strong feelings** drive the tear gland too. **Crying** also tells others you **need comfort**.') },
              { svg: figStare, alt: q('Một màn hình.', 'A screen.'), text: q('Nhìn màn hình chăm chú, ta hay chớp **thưa** hoặc **không khép hết**. Màng khô đi, mắt **rát**.', 'Staring at a screen, we tend to blink **less** or **not fully**. The film dries and eyes **sting**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ ba lớp tách bạch. Trên mắt thật, chất nhầy và nước hoà lẫn vào nhau, không có ranh giới rõ.', 'We draw three separate layers. On a real eye the mucus and water blend, with no sharp border.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước mắt này để giữ ẩm, để rửa, hay vì xúc động?', 'Ask: are these tears for moisture, for washing, or from a feeling?') },
        keyPoints: [
          { svg: figLayers, alt: q('Màng nước mắt có ba lớp.', 'The tear film has three layers.'), text: q('Nhầy, nước, dầu.', 'Mucus, water, oil.') },
          { svg: figNerve, alt: q('Bụi, khói gây phản xạ chảy nước mắt.', 'Dust and smoke trigger reflex tears.'), text: q('Con không cần nghĩ.', 'No thinking needed.') },
          { svg: figFeel, alt: q('Khóc là chuyện bình thường.', 'Crying is normal.'), text: q('Ai cũng có lúc cần.', 'Everyone needs it at times.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết cung phản xạ: thụ thể, dây thần kinh, trung ương, cơ quan đáp ứng. Ở đây cơ quan đáp ứng là một tuyến.', 'You know the reflex arc: receptor, nerve, centre, effector. Here the effector is a gland.') }
        ]
      },
      practice: {
        questions: [
          mc('b11nm-p1', 'find-error',
            q('Bạn nói: “Nước mắt vô dụng, chỉ người yếu đuối mới có.” Nhầm ở đâu?', 'A friend says, “Tears are useless; just weak people have them.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mắt của người mạnh mẽ nhất có ướt không?', 'Are the strongest person’s eyes wet?')],
              [q('Phải nói là chỉ trẻ em mới có', 'It should say just children have them'), q('Người lớn thái hành thì sao?', 'What of a grown-up slicing onions?')],
              [q('Phải nói là nước mắt dùng để tưới cây, ai khóc nhiều thì vườn nhà người đó sai quả nhất xóm', 'It should say tears are for watering plants, and whoever cries most has the best garden in the street'), q('Vài giọt có đủ tưới một cái cây không?', 'Would a few drops water a tree?')],
              [q('Ai cũng cần nước mắt để giữ mắt khoẻ, và khóc là chuyện bình thường', 'Everyone needs tears for healthy eyes, and crying is normal'), q('Người thiếu nước mắt bị rát và nhìn mờ.', 'People short of tears get sore, blurry eyes.'), true]
            ],
            q('Khóc lúc buồn không có gì phải xấu hổ. Buồn kéo dài nhiều ngày thì kể cho người lớn.', 'There is no shame in crying when sad. If sadness lasts for days, tell an adult.'),
            { svg: figP1, alt: q('Gương mặt có một giọt nước mắt.', 'A face with one tear.') }),
          mc('b11nm-p2', 'what-if',
            q('Giả sử lớp dầu ngoài cùng biến mất, tuyến lệ vẫn làm việc như cũ. Mắt sẽ thế nào?', 'Suppose the outer oil layer vanished while the tear gland worked as before. What would happen to the eye?'),
            [
              [q('Ướt hơn hẳn', 'Much wetter'), q('Nắp nồi mở ra thì nước lâu cạn hơn hay mau cạn hơn?', 'Does a pot without a lid dry slower or faster?')],
              [q('Không khác gì', 'No different'), q('Lớp ấy đang che cho lớp nào?', 'Which layer was it covering?')],
              [q('Mau khô và rát, dù vẫn có nước', 'Quickly dry and sore, though water still comes'), q('Nước bốc hơi nhanh quá, bù không kịp.', 'Water evaporates faster than it is replaced.'), true],
              [q('Mắt tự đặt mua chai dầu ăn, nhỏ vào mỗi sáng rồi chiên luôn quả trứng ăn sáng cho tiện', 'The eye would order cooking oil, drip it in each morning and fry an egg while at it'), q('Dầu ăn có được nhỏ vào mắt không?', 'Should cooking oil go in an eye?')]
            ],
            q('Nhiều người khô mắt vì thiếu dầu ở bờ mi. Cần khám mới biết đúng nguyên nhân.', 'Many dry eyes come from too little oil at the lid edge. It takes an examination to know the cause.'),
            { svg: figP2, alt: q('Hai lớp, thiếu lớp trên.', 'Two layers without the top one.') }),
          mc('b11nm-p3', 'explain',
            q('Nhỏ thuốc vào mắt, một lát sau thấy đắng trong họng. Vì sao?', 'You put drops in your eye and soon taste something bitter in your throat. Why?'),
            [
              [q('Lưỡi nếm được qua mắt', 'The tongue tastes through the eye'), q('Trong mắt có nụ vị giác không?', 'Are there taste buds in the eye?')],
              [q('Thuốc theo nước mắt xuống mũi rồi tới họng', 'The drug follows the tears into the nose, then the throat'), q('Mũi và họng thông với nhau.', 'The nose and throat are connected.'), true],
              [q('Thuốc đã hỏng', 'The drug has gone off'), q('Thuốc mới mở có bị vậy không?', 'Would a fresh bottle do it too?')],
              [q('Do con tưởng tượng ra', 'You imagined it'), q('Vì sao nhiều người cùng thấy như vậy?', 'Then why do so many people notice it?')]
            ],
            q('Bác sĩ có khi dặn ấn nhẹ góc trong của mắt sau khi nhỏ, để thuốc ở lại lâu hơn.', 'Doctors may tell you to press gently on the inner corner afterwards, so the drug stays longer.'),
            { svg: figP3, alt: q('Lọ thuốc nhỏ mắt.', 'A bottle of eye drops.') }),
          {
            id: 'b11nm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một người chớp mắt 15 lần mỗi phút. Mỗi lần mắt nhắm 0,2 giây. Trong một giờ, mắt nhắm tổng cộng bao nhiêu giây?', 'A person blinks 15 times a minute. Each blink shuts the eyes for 0.2 seconds. In one hour, for how many seconds are the eyes shut?'),
            figure: { svg: figP4, alt: q('Con mắt đang nhắm.', 'A closed eye.') },
            answer: 180, tolerance: 0, unit: q('giây', 's'),
            commonErrors: [
              { value: 3, feedback: q('Đó mới là một phút.', 'That is just one minute.') },
              { value: 900, feedback: q('Con vừa đếm số lần chớp. Mỗi lần dài bao lâu?', 'You counted the blinks. How long does each last?') }
            ],
            wrongFeedback: q('Tính số lần chớp trong một giờ trước.', 'Find the number of blinks in an hour first.'),
            hint: q('Lấy số lần chớp nhân thời gian mỗi lần.', 'Multiply the blinks by the time of each.'),
            explain: q('Não che đi những khoảng tối ấy, nên con thấy thế giới vẫn liền mạch.', 'The brain hides those dark gaps, so the world still looks continuous.')
          },
          {
            id: 'b11nm-p5', type: 'order', kind: 'predict',
            prompt: q('Một hạt bụi bay vào mắt: xếp thứ tự.', 'A speck of dust gets in the eye: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hạt bụi chạm vào giác mạc', 'The speck touches the cornea') },
              { text: q('Dây thần kinh báo tin', 'Nerves send the news') },
              { text: q('Não ra lệnh cho tuyến lệ', 'The brain orders the tear gland') },
              { text: q('Nước tràn ra, cuốn bụi đi', 'Water floods out and carries it off') }
            ],
            wrongFeedback: q('Kích thích có trước.', 'The stimulus comes first.'),
            hint: q('Chạm, báo, lệnh, rửa.', 'Touch, report, order, wash.'),
            explain: q('Đây là một cung phản xạ. Con không cần nghĩ, và cũng khó mà nhịn được.', 'This is a reflex arc. You need not think, and can hardly stop it.')
          },
          mc('b11nm-p6', 'compute',
            q('Mỗi mắt tiết chừng 1,2 microlít nước mắt mỗi phút. Trong 10 giờ thức, hai mắt tiết tất cả bao nhiêu?', 'Each eye makes about 1.2 microlitres of tears a minute. Over 10 waking hours, how much do both eyes make?'),
            [
              [q('1 440 microlít', '1,440 microlitres'), q('Đổi giờ ra phút, rồi nhớ tính cả hai mắt.', 'Turn hours into minutes, then count both eyes.'), true],
              [q('720 microlít', '720 microlitres'), q('Con tính mấy con mắt?', 'How many eyes did you count?')],
              [q('24 microlít', '24 microlitres'), q('Số liệu cho theo phút hay theo giờ?', 'Is the rate per minute or per hour?')],
              [q('12 microlít', '12 microlitres'), q('Đã đổi đơn vị thời gian chưa?', 'Have you converted the time?')]
            ],
            q('Một thìa cà phê chứa 5 mililít. Vậy cả ngày chưa tới một phần ba thìa.', 'A teaspoon holds 5 millilitres, so a whole day fills less than a third of one.'),
            { svg: figP6, alt: q('Hai giọt nước.', 'Two drops.') })
        ]
      },
      apply: {
        intro: q('Hạt cát trong mắt, kính ô tô, và một người bạn đang khóc.', 'Sand in an eye, a car windscreen, and a friend in tears.'),
        questions: [
          mc('b11nm-a1', 'real-world',
            q('Gió thổi cát vào mắt bạn, bạn đang đưa tay dụi lia lịa. Con làm gì?', 'Wind blows sand into your friend’s eye and they are rubbing away. What do you do?'),
            [
              [q('Bảo ngừng tay, xả nước sạch, nhờ người lớn xem', 'Tell them to stop, rinse with clean water and get an adult'), q('Vẫn cộm, đau hoặc mờ sau khi rửa thì đi khám.', 'If it still hurts or blurs after rinsing, see a doctor.'), true],
              [q('Lấy tăm khều hạt cát ra', 'Pick the grain out with a toothpick'), q('Lỡ tay một chút thì sao?', 'What if your hand slips?')],
              [q('Thổi thật mạnh vào mắt', 'Blow hard into the eye'), q('Hơi thổi có mang theo vi khuẩn không?', 'Does breath carry germs?')],
              [q('Kể chuyện cười cho bạn cười tới chảy nước mắt, cát sẽ tự trôi ra rồi chạy về bãi biển', 'Tell jokes until they cry with laughter, so the sand floats out and runs back to the beach'), q('Trong lúc chờ cười, tay bạn vẫn đang làm gì?', 'What are their hands doing meanwhile?')]
            ],
            q('Hoá chất bắn vào mắt thì xả nước sạch ngay, ít nhất mười lăm phút, rồi đi cấp cứu.', 'If a chemical splashes in, rinse at once with clean water for at least fifteen minutes, then go to emergency care.'),
            { svg: figA1, alt: q('Mắt và mấy hạt cát.', 'An eye and grains of sand.') }),
          mc('b11nm-a2', 'connect',
            q('Trời bụi, kính trước ô tô có vòi phun nước và cần gạt. Giống điều gì trong bài?', 'On a dusty day a car windscreen has water jets and a wiper. What in the lesson is this like?'),
            [
              [q('Xúc động nên rơi lệ', 'Weeping from emotion'), q('Ô tô có xúc động không?', 'Does a car get emotional?')],
              [q('Dầu làm nước lâu cạn', 'Oil slowing the drying'), q('Trên kính có lớp nào giữ nước không?', 'Does any layer hold water on the glass?')],
              [q('Đọc sách lâu bị mỏi mắt', 'Eyes tired from long reading'), q('Chiếc xe có đọc sách không?', 'Is the car reading?')],
              [q('Nước mắt rửa, mí quét qua cho sạch', 'Tears wash and lids sweep it clean'), q('Cả hai giữ cho mặt trước luôn trong.', 'Both keep the front surface clear.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cần gạt chờ người bật, còn mắt tự chớp cả ngày.', 'The picture breaks at one point: a wiper waits for a switch; eyes blink by themselves all day.'),
            { svg: figA2, alt: q('Kính xe và cần gạt.', 'A windscreen and wiper.') }),
          {
            id: 'b11nm-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn trong lớp khóc vì con chó ở nhà mới mất. Mấy đứa khác trêu là “mít ướt”. Con làm gì, nói gì?', 'A classmate is crying because the family dog has just died. Others tease them as a “crybaby”. What do you do and say?'),
            figure: { svg: figA3, alt: q('Một người bạn và giọt nước mắt.', 'A friend and a tear.') },
            points: [
              q('Đứng về phía bạn, bảo các bạn khác thôi trêu.', 'Stand by them and ask the others to stop.'),
              q('Nói rằng buồn thì khóc là chuyện bình thường.', 'Say that crying when sad is normal.'),
              q('Ngồi cạnh, lắng nghe, không ép bạn nín.', 'Sit close and listen, with no pressure to stop.')
            ],
            model: q('Con nói với mấy bạn kia: “Thôi đi, bạn ấy đang buồn thật mà.” Rồi con ngồi cạnh, đưa khăn giấy và hỏi bạn có muốn kể về con chó không. Bạn cứ khóc, con không giục nín. Nếu bị trêu tiếp, con báo thầy cô.', 'I tell the others, “Stop it, they are truly sad.” Then I sit close, offer a tissue and ask if they want to talk about the dog. They can cry; I do not hurry them. If the teasing goes on, I tell a teacher.'),
            explain: q('Nhiều người thấy nhẹ lòng hơn khi có ai đó ở bên lúc mình khóc.', 'Many people feel better when someone stays with them as they cry.')
          }
        ],
        mission: q('Rủ một người trong nhà. Lén đếm số lần họ chớp mắt trong một phút trò chuyện, rồi một phút đọc trên điện thoại. Đoán trước lúc nào ít hơn. Kể kết quả cho họ nghe. Đừng thi nhau nhìn không chớp.', 'Pick someone at home. Quietly count their blinks in one minute of chat, then one minute of reading on a phone. Guess which is lower. Tell them the result. No staring contests.')
      },
      review: {
        cards: [
          { id: 'b11nm-r1', front: q('Màng nước mắt có mấy lớp?', 'How many layers has the tear film?'), back: q('Ba: nhầy, nước, dầu.', 'Three: mucus, water, oil.') },
          { id: 'b11nm-r2', front: q('Lớp dầu để làm gì?', 'What is the oil for?'), back: q('Giữ nước lâu bay hơi.', 'To slow evaporation.') },
          { id: 'b11nm-r3', front: q('Lysozyme làm gì?', 'What does lysozyme do?'), back: q('Phá vỏ vi khuẩn.', 'Breaks bacterial walls.') },
          { id: 'b11nm-r4', front: q('Nước mắt thừa đi đâu?', 'Where do extra tears go?'), back: q('Vào lỗ nhỏ góc mắt, xuống mũi.', 'Into tiny holes and down to the nose.') },
          { id: 'b11nm-r5', front: q('Có cát trong mắt thì làm gì?', 'What to do with sand in an eye?'), back: q('Đừng dụi, rửa bằng nước sạch.', 'Do not rub; rinse with clean water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
