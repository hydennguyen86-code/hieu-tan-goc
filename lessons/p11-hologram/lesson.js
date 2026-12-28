/* Lesson: p11-hologram — Toàn ảnh: ghi giao thoa, xem bằng nhiễu xạ (Vật lí 11, sóng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-hologram/fringe-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PL = '#e0f2fe';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function ship(x, y, c) { return '<path d="M' + x + ',' + (y + 28) + ' H' + (x + 48) + ' L' + (x + 40) + ',' + (y + 40) + ' H' + (x + 8) + ' Z" fill="' + (c || OR) + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M' + (x + 23) + ',' + y + ' V' + (y + 24) + ' H' + (x + 5) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function fringe(x, y, w, h) { var s = rect(x, y, w, h, '#fff'), i; for (i = x + 6; i < x + w - 4; i += 9) s += path('M' + i + ',' + (y + 4) + ' V' + (y + h - 4), INK, 3.5); return s; }
  function eye(x, y) { return '<path d="M' + (x - 20) + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 22) + ' ' + (x - 20) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y, 6, BL); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(60, 38, 76, 52, PL) + ship(74, 44) + path('M100,34 L92,54 L106,68 L98,94', RD, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPhoto = centred(rect(62, 38, 70, 54, '#fff') + ship(73, 44), 103);
  var figSplit = centred(path('M58,64 H86 L118,44 M86,64 L118,84', RD, 5) + ball(130, 40, 7, OR) + rect(124, 78, 14, 12, PL), 103);
  var figFringe = centred(fringe(64, 38, 74, 54), 99);

  /* learning part 2 */
  var figPlay = centred(arr(58, 80, 64, RD) + fringe(88, 38, 24, 54) + path('M118,56 L140,42 M118,64 H142 M118,72 L140,86', OR, 4), 100);
  var figEvery = centred(ball(72, 64, 8, OR) + path('M84,58 L122,42 M84,64 H122 M84,70 L122,86', OR, 3) + rect(128, 36, 12, 56, PL), 98);
  var figPiece = centred(rect(62, 44, 30, 40, PL) + arr(100, 116, 64) + ship(124, 44, GY), 83);

  /* learning part 3 */
  var figCard = centred(rect(60, 42, 80, 46, BL, 6) + rect(108, 58, 22, 20, '#fde68a', 3) + path('M113,62 V74 M119,62 V74 M125,62 V74', INK, 2.5), 100);
  var figStage = centred(path('M66,86 L118,38', BL, 5) + rect(82, 86, 40, 6, INK) + path('M96,82 V58 H144 M136,50 L144,58 L136,66', RD, 4), 95);

  /* questions */
  var figC1 = card(ball(92, 58, 20, PL) + path('M106,73 L122,90', INK, 7) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(ball(76, 70, 10, GY) + ball(102, 52, 14, '#fff') + eye(148, 64) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figP1 = card(ball(98, 48, 10, '#fcd9b6') + rect(86, 60, 24, 32, BL, 5) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(ball(94, 56, 19, '#fde68a') + rect(86, 76, 16, 14, GY) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP3 = card(rect(64, 44, 34, 40, '#fde68a') + arr(106, 122, 64) + rect(130, 44, 34, 40, GY) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figP4 = card(fringe(64, 38, 74, 40) + path('M64,88 H138', RD, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,64 Q72,28 84,64 Q96,100 108,64 Q120,28 132,64 Q144,100 156,64', RD, 4) + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 44, 72, 44, '#fff', 3) + path('M80,56 V76 M70,66 H90', GN, 6) + rect(104, 58, 20, 18, GY, 9) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(ball(72, 50, 9, '#fcd9b6') + ball(100, 50, 9, '#fcd9b6') + ball(128, 50, 9, '#fcd9b6') + rect(63, 64, 18, 26, BL, 4) + rect(91, 64, 18, 26, BL, 4) + rect(119, 64, 18, 26, BL, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(rect(86, 78, 40, 14, INK, 3) + path('M92,72 L78,40 M120,72 L134,40', BL, 3) + ball(106, 48, 11, OR) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figSummary = centred(fringe(64, 38, 74, 54), 99);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-hologram',
    version: 1,
    minutes: 45,
    summary: q('Toàn ảnh ghi vân giao thoa của hai tia laser. Chiếu sáng lại, vân nhiễu xạ và dựng lại sóng từ vật. Mỗi mảnh đều giữ cả cảnh.', 'A hologram records fringes from two laser beams. Lit again, they diffract and rebuild the object’s waves. Each piece keeps the whole scene.'),
    terms: [q('toàn ảnh', 'hologram'), q('tia chuẩn', 'reference beam'), q('vân giao thoa', 'interference fringes'), q('nhiễu xạ', 'diffraction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vanimiaou', verified: '2026-12-27', title: q('Làm sao để chụp ảnh 3D thật?', 'How do you take a true 3D picture? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=tqX9VdiL8-U' },
      { kind: 'video', lang: 'en', source: 'Physics Girl', verified: '2026-12-27', title: q('Toàn ảnh 3D hoạt động ra sao (tiếng Anh)', 'How 3D holograms work'), url: 'https://www.youtube.com/watch?v=0ics3RVSn9w' }
    ],
    steps: {
      hook: {
        scenario: q('Trong bảo tàng có tấm kính, chiếu đèn vào thì hiện một con tàu nổi. Lỡ tay, tấm kính vỡ đôi. Chú bảo vệ chiếu đèn vào một nửa.', 'In a museum a glass plate, once lit, shows a ship standing out in space. It drops and breaks in two. The guard lights up one half.'),
        prompt: q('Chú thấy gì?', 'What does the guard see?'),
        figure: { svg: figHook, alt: q('Tấm kính có con tàu, bị nứt.', 'A cracked plate with a ship.') },
        options: [
          { text: q('Nửa con tàu', 'Half a ship') },
          { text: q('Không thấy gì hết', 'Nothing at all') },
          { text: q('Cả con tàu', 'The whole ship') }
        ],
        answer: 2,
        reveal: q('Khi ghi, ánh sáng từ mỗi điểm của con tàu toả tới khắp tấm phim. Vì vậy chỗ nào trên phim cũng có dấu của cả con tàu. Nửa tấm giống như ô cửa sổ hẹp hơn: vẫn thấy cả tàu, chỉ kém nét và ít góc nhìn hơn.', 'While recording, light from each point of the ship spread over the entire film. So every spot holds a trace of the whole ship. Half a plate is like a narrower window: the full ship, less sharp, from fewer angles.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-hologram/fringe-lab',
        tasks: [
          { id: 'p11hg-t1', auto: true, text: q('Mở Hình nổi kiểu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of 3D. Get 4 cases right on the first guess.') },
          { id: 'p11hg-t2', auto: true, text: q('Mở Còn thấy gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is left to see. Get 4 cases right on the first guess.') },
          { id: 'p11hg-t3', auto: false, text: q('Tìm trong nhà ba thứ có tem hoặc hình lấp lánh. Nghiêng dưới đèn: thứ nào đổi hình hay đổi màu, thứ nào chỉ bóng? Kể rồi đánh dấu.', 'Find three things at home with a shiny seal or picture. Tilt them under a lamp: which change image or colour, and which are just glossy? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ghi: hai tia gặp nhau', 'Recording: two beams meet'), items: [
              { svg: figPhoto, alt: q('Tấm ảnh thường.', 'An ordinary photo.'), text: q('Ảnh thường chỉ ghi **sáng hay tối, màu gì**. Nó không ghi ánh sáng tới từ **xa hay gần**.', 'An ordinary photo records **brightness and colour**. It does not record whether light came from **near or far**.') },
              { svg: figSplit, alt: q('Một tia tách làm hai.', 'One beam becomes two.'), text: q('Tia laser **tách đôi**. Một tia chiếu vào vật rồi dội tới phim. Tia kia, **tia chuẩn**, đi thẳng tới phim.', 'A laser beam is **split**. One part bounces off the object to the film. The other, the **reference beam**, goes straight there.') },
              { svg: figFringe, alt: q('Phim đầy vân.', 'A film full of fringes.'), text: q('Hai sóng **giao thoa** ở mặt phim. Phim giữ lại các **vân sáng tối**, mảnh hơn sợi tóc rất nhiều.', 'The two waves **interfere** at the film. It keeps the **bright and dark fringes**, far finer than a hair.') }
          ] },
          { type: 'check', question: mc('p11hg-c1', 'predict',
            q('Tráng tấm phim xong, đặt dưới kính hiển vi, dùng đèn thường. Con thấy gì trên phim?', 'The film is developed and put under a microscope with an ordinary lamp. What do you see on it?'),
            [
              [q('Con tàu tí hon', 'A tiny ship'), q('Có thấu kính nào vẽ hình tàu lên phim không?', 'Did any lens draw a ship on the film?')],
              [q('Những vân li ti, chẳng giống con tàu chút nào', 'Tiny fringes that look nothing like a ship'), q('Thông tin về con tàu nằm trong cách xếp vân.', 'The ship is coded in how the fringes lie.'), true],
              [q('Phim trắng trơn', 'Blank film'), q('Hai sóng gặp nhau có để lại dấu không?', 'Do two meeting waves leave a mark?')],
              [q('Hàng ngàn con tàu giống hệt nhau xếp thành hàng, mỗi con nhỏ bằng một hạt bụi và quay về một phía', 'Thousands of identical ships in rows, each as small as a speck of dust and all facing the same way'), q('Có ai in từng con tàu lên phim không?', 'Did anyone print ships one by one?')]
            ],
            q('Muốn thấy tàu thì phải chiếu sáng đúng cách. Vân giống như một bài hát viết bằng nốt nhạc: nhìn giấy thì chưa nghe được gì.', 'To see the ship you must light it the right way. Fringes are like sheet music: looking at the page, you hear nothing yet.'),
            { svg: figC1, alt: q('Kính lúp.', 'A magnifier.') }) },
          { type: 'chain', title: q('Xem: dựng lại sóng', 'Viewing: the wave rebuilt'), items: [
              { svg: figPlay, alt: q('Ánh sáng qua các vân.', 'Light through the fringes.'), text: q('Chiếu tia chuẩn vào phim. Các vân làm ánh sáng **nhiễu xạ** thành sóng **giống hệt sóng từ vật**.', 'Shine the reference beam on the film. The fringes **diffract** it into waves **just like those from the object**.') },
              { svg: figEvery, alt: q('Một điểm toả ra khắp phim.', 'One point reaching all the film.'), text: q('Lúc ghi, **mỗi điểm** của vật gửi ánh sáng tới **khắp tấm phim**. Trên ảnh thường, mỗi điểm chỉ tới một chỗ.', 'While recording, **each point** of the object lit **all of the film**. In a normal photo each point reaches one spot.') },
              { svg: figPiece, alt: q('Mảnh nhỏ, cảnh đủ.', 'A small piece, a full scene.'), text: q('Vì vậy **mảnh vỡ** vẫn cho **cả cảnh**. Mảnh càng nhỏ, hình càng **kém nét** và ít góc nhìn.', 'So a **broken piece** still shows the **whole scene**. The smaller it is, the **less sharp**, with fewer angles.') }
          ] },
          { type: 'check', question: mc('p11hg-c2', 'explain',
            q('Toàn ảnh của bộ cờ: con tốt bị quân hậu che. Con nghiêng đầu sang bên thì thấy con tốt. Vì sao?', 'In a hologram of a chess set the queen hides a pawn. You lean sideways and the pawn appears. Why?'),
            [
              [q('Phim có hai lớp hình', 'The film has two picture layers'), q('Nghiêng thêm nữa, mọi góc đều khác nhau thì cần mấy lớp?', 'Every angle differs; how many layers would you need?')],
              [q('Quân hậu bị mờ đi', 'The queen faded'), q('Nhìn thẳng lại thì quân hậu còn không?', 'Look straight again: is the queen there?')],
              [q('Sóng ánh sáng được dựng lại theo mọi hướng, như khi bộ cờ còn ở đó', 'The light waves are rebuilt in every direction, as if the set were still there'), q('Mắt ở chỗ khác thì nhận phần sóng khác.', 'An eye elsewhere catches another part of the wave.'), true],
              [q('Trong tấm phim có gắn máy dò, nó theo dõi mắt người xem rồi đẩy con tốt chạy ra cho khỏi bị che', 'A sensor in the film follows the viewer’s eyes and slides the pawn out so that it is no longer hidden'), q('Hai người đứng hai bên cùng nhìn thì sao?', 'What if two people look from both sides at once?')]
            ],
            q('Ảnh chụp thường thì nghiêng kiểu gì cũng chỉ thấy bấy nhiêu.', 'With an ordinary photo, lean as you like: you see the same.'),
            { svg: figC2, alt: q('Con mắt và hai quân cờ.', 'An eye and two chess pieces.') }) },
          { type: 'chain', title: q('Thật và “nói cho oai”', 'Real, and just called so'), items: [
              { svg: figCard, alt: q('Thẻ có tem lấp lánh.', 'A card with a shiny seal.'), text: q('Tem trên thẻ là vân **dập lên lá kim loại**, xem được dưới **ánh sáng thường**. Nghiêng thì đổi màu, khó làm giả.', 'Seals on cards are fringes **stamped in foil**, seen in **ordinary light**. They change as you tilt and are hard to fake.') },
              { svg: figStage, alt: q('Màng nghiêng hắt hình.', 'A tilted film throws an image.'), text: q('“Hologram” ở nhiều sân khấu thật ra là **hình phẳng** hắt lại từ một **màng trong suốt** đặt nghiêng.', 'Many stage “holograms” are really **flat pictures** thrown back by a tilted **clear film**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói phim chỉ ghi vân sáng tối. Nhiều toàn ảnh ghi bằng thay đổi chiết suất, nhìn phim gần như trong suốt.', 'We say film records light and dark fringes. Many holograms store them as refractive index changes and look clear.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có hai sóng gặp nhau không, và vân có đứng yên không?', 'Ask: do two waves meet, and do the fringes hold still?') },
        keyPoints: [
          { svg: figFringe, alt: q('Vân trên phim.', 'Fringes on film.'), text: q('Phim giữ vân giao thoa, không giữ hình tàu.', 'The film keeps fringes, not a picture.') },
          { svg: figPlay, alt: q('Chiếu sáng lại.', 'Lit again.'), text: q('Vân nhiễu xạ ánh sáng, dựng lại sóng từ vật.', 'Fringes diffract light and rebuild the wave.') },
          { svg: figPiece, alt: q('Mảnh vỡ.', 'A broken piece.'), text: q('Mỗi mảnh giữ cả cảnh, chỉ kém nét hơn.', 'Every piece holds the scene, less sharply.') }
        ],
        links: [
          { lesson: 'p11-interference', note: q('Con đã biết hai sóng đều nhịp gặp nhau tạo vân đứng yên. Phim toàn ảnh chính là tấm hình của các vân đó.', 'You know two waves in step make steady fringes. A hologram is a record of those very fringes.') },
          { lesson: 'p11-diffraction', note: q('Con đã biết khe hẹp làm ánh sáng toả ra. Hàng ngàn vân mảnh làm việc đó cùng lúc.', 'You know a narrow gap spreads light. Thousands of fine fringes do so together.') }
        ]
      },
      practice: {
        questions: [
          mc('p11hg-p1', 'find-error',
            q('Bạn khoe: “Ca sĩ hologram ở buổi diễn đó, mình mà đi vòng ra sau là thấy được lưng.” Nhầm ở đâu?', 'A friend boasts, “That hologram singer at the show? Walk round the back and you would see her from behind.” Where is the slip?'),
            [
              [q('Ca sĩ hologram luôn xoay thật nhanh theo người xem, nên con chạy vòng tới đâu thì cũng chỉ gặp gương mặt', 'A hologram singer always spins quickly to follow the viewer, so wherever you run you just meet her face'), q('Hàng ngàn khán giả thì xoay theo ai?', 'With thousands watching, whom does she follow?')],
              [q('Không nhầm', 'There is no slip'), q('Hình trong gương có lưng để xem không?', 'Can you walk behind a mirror image?')],
              [q('Sân khấu không cho đi', 'Nobody may walk there'), q('Giả sử được đi thì sao?', 'And if you were allowed to?')],
              [q('Đó là một hình phẳng được hắt lại, không phải toàn ảnh', 'It is a flat picture thrown back at you, not a hologram'), q('Trò này có từ sân khấu thế kỉ 19.', 'The trick dates from 19th-century theatre.'), true]
            ],
            q('Báo chí hay gọi mọi hình nổi là “hologram”. Nghe chữ đó thì hỏi: có vân giao thoa không?', 'The news calls any 3D picture a “hologram”. When you hear the word, ask: are there interference fringes?'),
            { svg: figP1, alt: q('Ca sĩ trên sân khấu.', 'A singer on stage.') }),
          mc('p11hg-p2', 'what-if',
            q('Khi ghi, thay tia laser bằng bóng đèn bàn. Phim ghi được gì?', 'During recording the laser is swapped for a desk lamp. What does the film record?'),
            [
              [q('Vẫn rõ như cũ', 'Just as clear as before'), q('Sóng từ đèn bàn có đều nhịp không?', 'Are waves from a lamp in step?')],
              [q('Toàn ảnh nhiều màu', 'A full-colour hologram'), q('Trộn nhiều bước sóng thì vân có trùng nhau không?', 'Do fringes of many wavelengths line up?')],
              [q('Một mảng xám, vì sóng lộn xộn nên vân đổi chỗ liên tục', 'A grey patch, since jumbled waves make the fringes jump about'), q('Vân phải đứng yên suốt lúc ghi.', 'Fringes must hold still all through.'), true],
              [q('Hình bóng đèn bàn hiện ra to đùng ở giữa phim, vì phim luôn chụp lại đúng cái đèn nào đang chiếu vào nó', 'A huge picture of the lamp in the middle, since film always photographs whichever light is shining on it'), q('Không có thấu kính thì hình đèn từ đâu ra?', 'With no lens, what would form a picture of the lamp?')]
            ],
            q('Vì vậy ý tưởng có từ năm 1947, mà phải đợi có laser (1960) mới làm được toàn ảnh đẹp.', 'So the idea dates from 1947, yet fine holograms had to wait for the laser (1960).'),
            { svg: figP2, alt: q('Bóng đèn.', 'A light bulb.') }),
          mc('p11hg-p3', 'explain',
            q('Đem tem toàn ảnh đi photo màu. Bản photo chỉ có một mảng xám hoặc màu chết. Vì sao?', 'A hologram seal goes through a colour photocopier. The copy has a dull patch that never changes. Why?'),
            [
              [q('Máy photo hết mực', 'The copier ran out of ink'), q('Chữ bên cạnh có in ra không?', 'Did the words beside it print?')],
              [q('Máy chỉ chép độ sáng nhìn từ một phía, không chép được vân li ti', 'It copies brightness from one side and misses the tiny fringes'), q('Không có vân thì không có nhiễu xạ.', 'No fringes, no diffraction.'), true],
              [q('Tem tự xoá mình', 'The seal wiped itself'), q('Tem gốc còn lấp lánh không?', 'Does the original still shine?')],
              [q('Vì hãng làm tem đã trả tiền cho mọi hãng máy photo trên thế giới để máy từ chối chép đúng cái tem ấy', 'Because the seal maker has paid every copier company in the world to refuse to copy that one seal'), q('Máy có biết tem nào của hãng nào không?', 'Could a copier know whose seal it is?')]
            ],
            q('Tem khó làm giả chứ không phải không thể. Kẻ gian vẫn dập được tem na ná.', 'Seals are hard to fake, not impossible. Crooks do stamp look-alikes.'),
            { svg: figP3, alt: q('Tem và bản photo.', 'A seal and its copy.') }),
          {
            id: 'p11hg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tấm phim có 1200 vân trên mỗi milimét. Dải phim rộng 15 mm có bao nhiêu vân?', 'A film has 1200 fringes in every millimetre. How many fringes lie across a strip 15 mm wide?'),
            figure: { svg: figP4, alt: q('Các vân và bề rộng.', 'Fringes and a width.') },
            answer: 18000, tolerance: 0, unit: q('vân', 'fringes'),
            commonErrors: [
              { value: 1215, feedback: q('Con cộng. Mỗi milimét đều có chừng ấy vân.', 'You added. Every millimetre has that many.') },
              { value: 80, feedback: q('Con chia. Dải rộng hơn thì vân nhiều hơn hay ít đi?', 'You divided. Does a wider strip hold more or fewer?') }
            ],
            wrongFeedback: q('2 mm thì có bao nhiêu?', 'How many in 2 mm?'),
            hint: q('1200 nhân 15.', '1200 times 15.'),
            explain: q('Phim ảnh thường không ghi nổi nét mảnh vậy. Toàn ảnh cần loại phim hạt cực mịn.', 'Ordinary film cannot hold lines that fine. Holograms need extra fine-grained film.')
          },
          {
            id: 'p11hg-p5', type: 'order', kind: 'predict',
            prompt: q('Từ con tàu thật tới con tàu nổi: xếp thứ tự.', 'From the real ship to the floating one: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Laser tách làm hai tia', 'The laser is split in two') },
              { text: q('Tia dội từ tàu gặp tia kia ở phim', 'Light off the ship meets the other beam at the film') },
              { text: q('Phim giữ lại vân giao thoa', 'The film keeps the fringes') },
              { text: q('Chiếu sáng phim, con tàu hiện ra', 'Light the film and the ship appears') }
            ],
            wrongFeedback: q('Phải ghi xong thì mới xem được.', 'Recording comes before viewing.'),
            hint: q('Tách, gặp, giữ, xem.', 'Split, meet, keep, view.'),
            explain: q('Ba bước đầu là giao thoa. Bước cuối là nhiễu xạ.', 'The first three are interference. The last is diffraction.')
          },
          mc('p11hg-p6', 'compute',
            q('Laser đỏ có bước sóng 640 nm. Đường đi của một tia lệch nửa bước sóng là vân sáng đổi thành vân tối. Lệch bao nhiêu nm?', 'A red laser has a wavelength of 640 nm. If one path shifts by half a wavelength, bright fringes turn dark. How many nm is that?'),
            [
              [q('320 nm', '320 nm'), q('Chia đôi bước sóng.', 'Half the wavelength.'), true],
              [q('1280 nm', '1280 nm'), q('Con nhân hai. Nửa thì phải nhỏ hơn.', 'You doubled. A half should be smaller.')],
              [q('640 nm', '640 nm'), q('Đó là cả một bước sóng, vân trở về như cũ.', 'That is a full wavelength; the fringes are back as before.')],
              [q('160 nm', '160 nm'), q('Con chia cho 4.', 'You divided by 4.')]
            ],
            q('Nhỏ hơn bề dày sợi tóc khoảng 200 lần. Vì vậy phòng ghi có bàn chống rung, và mọi người nín nói chuyện.', 'About 200 times less than a hair’s width. So labs use tables that damp vibration, and everyone stops talking.'),
            { svg: figP6, alt: q('Một làn sóng.', 'A wave.') })
        ]
      },
      apply: {
        intro: q('Cái tem trên hộp thuốc, dàn đồng ca, và máy chiếu trong quảng cáo.', 'A seal on a medicine box, a choir, and a projector in an ad.'),
        questions: [
          mc('p11hg-a1', 'real-world',
            q('Con mua thuốc huyết áp giúp bà. Tem trên hộp bạc bạc, nghiêng kiểu gì cũng y nguyên, chữ nhoè. Con làm gì?', 'You bought blood pressure tablets for Grandma. The seal is silvery, looks the same at every tilt, and its print is smudged. What do you do?'),
            [
              [q('Chưa cho bà uống, giữ hộp và hoá đơn, báo người lớn hỏi lại nhà thuốc', 'Do not give them yet, keep box and receipt, and have an adult ask the pharmacy'), q('Bà vẫn cần thuốc đúng giờ, nên hỏi liền trong ngày.', 'Grandma still needs her dose on time, so ask that same day.'), true],
              [q('Cho bà uống nửa viên để thử, vì thuốc giả thì cùng lắm là không có tác dụng chứ đâu làm hại được ai', 'Give her half a tablet as a test, since a fake can at worst do nothing and could never harm anyone'), q('Trong viên giả có gì, con có biết không?', 'Do you know what a fake tablet contains?')],
              [q('Bóc tem vứt đi', 'Peel it off and throw it away'), q('Không có tem thì còn gì để đối chiếu?', 'Then what is left to compare?')],
              [q('Tự ngưng thuốc của bà', 'Stop her medicine yourself'), q('Huyết áp tăng lại thì sao?', 'What if her blood pressure climbs?')]
            ],
            q('Tem đẹp cũng chưa chắc là thuốc thật. Mua ở nhà thuốc có phép, xem số lô, hạn dùng.', 'A fine seal is still no proof. Buy from a licensed pharmacy, and check batch number and expiry date.'),
            { svg: figA1, alt: q('Hộp thuốc có tem.', 'A medicine box with a seal.') }),
          mc('p11hg-a2', 'connect',
            q('Dàn đồng ca, bạn nào cũng thuộc cả bài. Hôm nay vắng một nửa, khán giả vẫn nghe đủ bài, chỉ nhỏ tiếng hơn. Giống điều gì trong bài?', 'In a choir everyone knows the whole song. Half are away today, yet the audience still hears it all, just quieter. What in the lesson is this like?'),
            [
              [q('Laser tách làm hai', 'A laser splitting in two'), q('Có ai đang chia dàn đồng ca để hát hai bài không?', 'Is the choir split to sing two songs?')],
              [q('Ảnh thường bị xé', 'A torn ordinary photo'), q('Bài hát có mất đoạn nào không?', 'Is any verse missing?')],
              [q('Bàn rung làm nhoè vân', 'Shaking that smears fringes'), q('Có bạn nào hát lộn xộn không?', 'Is anyone out of time?')],
              [q('Mảnh toàn ảnh nào cũng giữ đủ con tàu', 'Any bit of a hologram keeps the entire ship'), q('Bớt người thì yếu đi, không mất đoạn.', 'Fewer singers: weaker, but no verse lost.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn hát giống nhau. Mỗi mảnh phim thì giữ con tàu nhìn từ một góc riêng.', 'The picture breaks at one point: singers all sing the same. Each bit of film keeps the ship seen from its own angle.'),
            { svg: figA2, alt: q('Ba bạn trong dàn đồng ca.', 'Three choir singers.') }),
          {
            id: 'p11hg-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo: “Máy chiếu hologram 300 nghìn, hình người nổi giữa phòng, đi vòng quanh xem được, khỏi màn, khỏi kính.” Em con muốn dồn tiền mua. Con nói gì?', 'An ad says: “Hologram projector, 300 thousand dong: a person floating mid-room, walk all round it, no screen, no glasses.” Your sibling wants to spend all their savings. What do you say?'),
            figure: { svg: figA3, alt: q('Máy chiếu và hình nổi.', 'A projector and a floating image.') },
            points: [
              q('Hỏi câu vật lí: ánh sáng đi ngang qua phòng thì nhờ đâu mà tới mắt mình?', 'Ask the physics question: light crossing the room, what sends it to our eyes?'),
              q('Tìm bằng chứng: phim quay thật từ nhiều phía, không cắt ghép.', 'Look for proof: uncut footage from several sides.'),
              q('Giữ tiền: hỏi đổi trả, hoặc tự làm món rẻ hơn để chơi.', 'Protect the money: ask about returns, or build something cheaper for fun.')
            ],
            model: q('Nghe đã thiệt. Mà em nghĩ coi, ánh sáng bay ngang phòng thì phải đụng cái gì mới quẹo vô mắt mình chứ. Mình tìm phim người mua tự quay, đi vòng ra sau luôn. Không thấy ai quay thì khoan mua. Chiều nay hai đứa mình cắt nhựa làm cái tháp trên điện thoại chơi trước nha.', 'Sounds amazing. But think: light crossing the room has to hit something before it turns into our eyes. Let us find a buyer’s own video that walks round the back. If nobody has one, hold off. This afternoon we can cut some plastic and build a little phone pyramid first.'),
            explain: q('Có máy thật dùng khói, màn nước hoặc quạt đèn LED quay để ánh sáng có chỗ bám. Quạt LED quay nhanh, không được thò tay vào.', 'Real devices use mist, a water screen or a spinning LED fan to give light something to work with. LED fans spin fast: keep fingers out.')
          }
        ],
        mission: q('Lấy một đĩa CD cũ hoặc tem lấp lánh. Chiếu đèn pin điện thoại, không dùng laser. Giữ đèn yên, nghiêng đĩa ba góc và ghi màu thấy được. Rồi chụp hình nó và nghiêng tấm hình: màu còn đổi không? Vì sao?', 'Take an old CD or a shiny seal. Use a phone torch, never a laser. Keep the light still, tilt the disc three ways and note the colours. Then take a photo and tilt the photo: do colours still change? Why?')
      },
      review: {
        cards: [
          { id: 'p11hg-r1', front: q('Toàn ảnh ghi lại cái gì?', 'What does a hologram record?'), back: q('Vân giao thoa của hai tia laser.', 'Fringes from two laser beams.') },
          { id: 'p11hg-r2', front: q('Hai tia đó là gì?', 'Which two beams?'), back: q('Tia dội từ vật và tia chuẩn.', 'Light off the object and the reference beam.') },
          { id: 'p11hg-r3', front: q('Xem toàn ảnh nhờ hiện tượng nào?', 'Which effect lets you view it?'), back: q('Nhiễu xạ.', 'Diffraction.') },
          { id: 'p11hg-r4', front: q('Mảnh vỡ cho thấy gì?', 'What does a broken piece show?'), back: q('Cả cảnh, kém nét hơn.', 'The whole scene, less sharp.') },
          { id: 'p11hg-r5', front: q('“Hologram” ca sĩ trên sân khấu thường là gì?', 'What is a stage “hologram” singer usually?'), back: q('Hình phẳng hắt từ màng trong.', 'A flat picture off a clear film.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
