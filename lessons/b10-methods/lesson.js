/* Lesson: b10-methods — Phương pháp nghiên cứu Sinh học (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-methods/fair-test'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function pill(x, a, b) { return rect(x - 24, 53, 48, 22, a, 11) + '<path d="M' + x + ',55 H' + (x + 13) + ' Q' + (x + 22) + ',57 ' + (x + 22) + ',64 Q' + (x + 22) + ',71 ' + (x + 13) + ',73 H' + x + ' Z" fill="' + b + '"/>'; }
  function pot(x, h) { return path('M' + x + ',74 V' + (74 - h), GN, 5) + ball(x, 74 - h, 7, '#4ade80') + '<path d="M' + (x - 16) + ',74 H' + (x + 16) + ' L' + (x + 11) + ',98 H' + (x - 11) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>'; }
  function orange(x) { return ball(x, 66, 20, '#fb923c') + path('M' + x + ',46 Q' + (x + 6) + ',36 ' + (x + 16) + ',38', GN, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(pill(88, '#fff', '#fff') + sep(130) + person(156) + sep(182) + big(292, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figAsk = centred('<path d="M54,64 Q78,36 102,64 Q78,92 54,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(78, 64, 9, '#1e293b') + arr(110, 134, 64, INK) + ball(162, 58, 16, '#fde047') + rect(155, 77, 14, 12, '#94a3b8', 2), 84);
  var figControl = centred(pot(80, 40) + pot(126, 18), 97);
  var figMany = centred(person(66) + person(94) + person(122) + person(150) + person(178), 78);

  /* learning part 2 */
  var figPlacebo = centred(pill(84, '#ef4444', '#fff') + sep(122) + pill(160, '#ef4444', '#fff'), 78);
  var figBlind = centred(ball(86, 58, 26, '#fed7aa') + rect(58, 48, 56, 16, '#1e293b', 3) + sep(130) + ball(174, 58, 26, '#fed7aa') + rect(146, 48, 56, 16, '#1e293b', 3), 70);
  var figBoth = centred(ball(110, 42, 13, '#fde047') + path('M98,52 L80,70 M122,52 L140,70', INK, 4) + ball(72, 84, 12, '#93c5fd') + ball(148, 84, 12, '#fda4af'), 90);

  /* learning part 3 */
  var figField = centred(rect(54, 50, 30, 38, '#475569', 6) + rect(92, 50, 30, 38, '#475569', 6) + path('M84,60 H92', INK, 6) + sep(140) + path('M158,90 L178,70 L196,78 L220,42', BL, 5), 63);
  var figModel = centred(rect(56, 38, 60, 40, '#dbeafe', 4) + path('M74,92 H98 M86,80 V92', INK, 4) + sep(134) + '<ellipse cx="180" cy="68" rx="30" ry="14" fill="#fecdd3" stroke="' + INK + '" stroke-width="3"/>', 67);

  /* questions */
  var figC1 = card(person(66) + person(94) + sep(118) + orange(152) + sep(188) + big(296, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M66,58 H102 L84,98 Z" fill="#d6a15c" stroke="' + INK + '" stroke-width="3"/>' + ball(84, 46, 16, '#fbcfe8') + sep(120) + path('M136,60 Q146,50 156,60 Q166,70 176,60 M136,78 Q146,68 156,78 Q166,88 176,78', BL, 5) + sep(194) + big(300, 84, '?', RED, 54), 126);
  var figP1 = card(person(74, '#d8b4fe') + sep(102) + rect(116, 58, 44, 11, '#fff', 2) + rect(160, 58, 10, 11, '#fb923c', 2) + sep(188) + big(296, 84, '?', RED, 54), 126);
  var figP2 = card(pill(84, '#60a5fa', '#fff') + sep(122) + pill(160, '#4ade80', '#fff') + sep(198) + big(300, 84, '?', RED, 54), 126);
  var figP3 = card(rect(56, 34, 50, 62, '#fff', 3) + path('M64,48 H98 M64,62 H98 M64,76 H86', GY, 5) + sep(124) + big(264, 84, '?', RED, 54), 126);
  var figP4 = card(pill(84, '#ef4444', '#fff') + sep(122) + person(150) + sep(178) + big(290, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 40, 40, 56, '#bbf7d0', 6) + rect(64, 30, 28, 10, '#475569', 2) + sep(116) + big(260, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 34, 34, 62, '#1e293b', 6) + rect(63, 41, 24, 44, '#fef9c3', 2) + sep(110) + '<path d="M126,88 Q124,46 172,44 Q174,88 126,88 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + sep(190) + big(296, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 52, 44, 36, '#94a3b8', 6) + rect(112, 52, 44, 36, '#94a3b8', 6) + path('M72,44 Q66,38 72,32 M128,44 Q122,38 128,32', GY, 4) + sep(174) + big(288, 84, '?', RED, 54), 126);
  var figA3 = card(pot(84, 40) + sep(116) + big(260, 84, '?', RED, 54), 126);
  var figSummary = centred(pot(76, 40) + pot(118, 18) + sep(148) + pill(186, '#ef4444', '#fff'), 65);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-methods',
    version: 1,
    minutes: 45,
    summary: q('Muốn biết điều gì gây ra điều gì thì phải so hai nhóm chỉ khác nhau một điều, rồi làm lại nhiều lần.', 'To know what causes what, compare two groups that differ in just a single way, and repeat it many times.'),
    terms: [q('giả thuyết', 'hypothesis'), q('nhóm đối chứng', 'control group'), q('giả dược', 'placebo'), q('tương quan', 'correlation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Explain Nation', verified: '2026-12-27', title: q('Hiệu ứng giả dược', 'The placebo effect (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ST0FS6TGNbA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Sức mạnh của giả dược (tiếng Anh)', 'The power of the placebo effect'), url: 'https://www.youtube.com/watch?v=z03FQGlGgo0' }
    ],
    steps: {
      hook: {
        scenario: q('Một nhóm người đau lưng được phát mỗi người một vỉ thuốc. Trong viên chỉ có bột đường. Hai tuần sau, nhiều người nói đỡ đau hẳn.', 'People with back pain are each given a strip of pills. The pills hold nothing but sugar. Two weeks later many say the pain is much better.'),
        prompt: q('Vì sao họ thấy đỡ?', 'Why did they feel better?'),
        figure: { svg: figHook, alt: q('Viên thuốc trắng và một người.', 'A white pill and a person.') },
        options: [
          { text: q('Bột đường chữa được đau lưng', 'Sugar cures back pain') },
          { text: q('Họ nói dối để bác sĩ vui lòng', 'They lied to please the doctor') },
          { text: q('Đau vốn tự giảm, lại tin là có thuốc', 'Pain eases by itself, and they believed in the pill') }
        ],
        answer: 2,
        reveal: q('Đau lưng thường tự giảm sau vài tuần. Thêm vào đó, được chăm sóc và tin là mình có thuốc cũng làm não bớt để ý cơn đau. Vì vậy, nghe “tôi uống rồi, đỡ lắm” vẫn chưa biết thuốc có tác dụng hay không. Phải có người khác uống viên giống hệt mà không có thuốc để so.', 'Back pain often eases within weeks. Being cared for and trusting a pill also makes the brain dwell less on pain. So “I took it and felt better” does not show that a medicine works. Someone else must take a look-alike pill with nothing in it, to compare.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-methods/fair-test',
        tasks: [
          { id: 'b10mt-t1', auto: true, text: q('Mở So như vậy được chưa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is it a fair test. Get 4 cases right on the first guess.') },
          { id: 'b10mt-t2', auto: true, text: q('Mở Ai gây ra ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What causes what. Get 4 cases right on the first guess.') },
          { id: 'b10mt-t3', auto: false, text: q('Tìm một câu quảng cáo có chữ “đã được chứng minh”. Họ có nói so với cái gì không? Kể rồi đánh dấu.', 'Find an advert that says “proven”. Does it say compared with what? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ thắc mắc tới thí nghiệm', 'From question to test'), items: [
              { svg: figAsk, alt: q('Con mắt, rồi bóng đèn.', 'An eye, then a light bulb.'), text: q('Nhìn thấy điều lạ thì đặt câu hỏi, rồi đưa ra **giả thuyết**: một lời đoán **thử được**, và **có thể sai**.', 'Seeing something odd, you ask, then make a **hypothesis**: a guess you **can test**, and that **may be wrong**.') },
              { svg: figControl, alt: q('Hai chậu cây, một cao một thấp.', 'Two pots, a tall plant and a short one.'), text: q('So hai nhóm **chỉ khác một điều**. Nhóm để nguyên, không thêm gì, là **nhóm đối chứng**.', 'Compare two groups that **differ in a single thing**. The group left as it was is the **control group**.') },
              { svg: figMany, alt: q('Năm người đứng cạnh nhau.', 'Five people side by side.'), text: q('Thử trên **nhiều** người, nhiều cây, rồi **làm lại**. Một lần thì có thể chỉ là hên xui.', 'Test **many** people or plants, then **repeat**. A single go may be mere luck.') }
          ] },
          { type: 'check', question: mc('b10mt-c1', 'predict',
            q('Năm 1747, trên tàu có 12 thuỷ thủ bị chảy máu lợi. Bác sĩ chia họ thành 6 cặp, mỗi cặp thử một món. Sao không cho cả nhóm ăn cam luôn?', 'In 1747 a ship had 12 sailors with bleeding gums. The doctor made 6 pairs, each trying a different item. Why not give everyone oranges?'),
            [
              [q('Vì cam chua quá nên hầu hết thuỷ thủ nhất định không chịu ăn', 'Because oranges were too sour and most sailors refused them'), q('Nếu ai cũng chịu ăn thì chia cặp còn ích gì không?', 'If everyone agreed to eat them, would pairs still be useful?')],
              [q('Vì hết bệnh cũng không biết là nhờ cam hay nhờ thứ khác', 'Because if they got well nobody could say it was the oranges'), q('Cặp ăn cam chanh khoẻ lại nhanh nhất, bỏ xa các cặp kia.', 'The citrus pair recovered fastest, far ahead of the others.'), true],
              [q('Vì chia cặp thì các thuỷ thủ đỡ buồn hơn', 'Because sailors are less lonely in pairs'), q('Bác sĩ đang muốn biết điều gì?', 'What did the doctor want to find out?')],
              [q('Vì bác sĩ đã biết sẵn là cam chữa được', 'Because the doctor already knew oranges cured it'), q('Biết rồi thì cần thử năm món kia không?', 'If he knew, why test the other items?')]
            ],
            q('Đó là bệnh thiếu vitamin C. Vậy mà hơn bốn mươi năm sau, hải quân mới phát nước chanh cho cả hạm đội. Có bằng chứng rồi còn phải có người chịu nghe.', 'It was a lack of vitamin C. Yet it took the navy over forty years to issue lemon juice to the fleet. Evidence also needs someone willing to listen.'),
            { svg: figC1, alt: q('Hai thuỷ thủ và quả cam.', 'Two sailors and an orange.') }) },
          { type: 'chain', title: q('Chỗ dễ bị lừa', 'Where we get fooled'), items: [
              { svg: figPlacebo, alt: q('Hai viên thuốc trông giống hệt nhau.', 'Two pills that look just alike.'), text: q('**Giả dược** trông y như thuốc mà không có thuốc. So với nó mới biết thuốc **thật sự** giúp được bao nhiêu.', 'A **placebo** looks like the medicine with none inside. Against it we see how much the medicine **really** helps.') },
              { svg: figBlind, alt: q('Hai khuôn mặt bị bịt mắt.', 'Two blindfolded faces.'), text: q('**Bốc thăm** chia nhóm. Người uống và người phát đều **không biết** ai uống loại nào: **mù đôi**.', '**Lots** sort the groups. Neither takers nor givers **know** who has which: **double-blind**.') },
              { svg: figBoth, alt: q('Một chấm vàng kéo hai chấm kia.', 'A yellow dot drives the other two.'), text: q('Hai thứ **cùng tăng** chưa chắc cái này **gây ra** cái kia. Có khi **thứ thứ ba** đứng sau cả hai.', 'Two things **rising together** need not mean one **causes** the other. A **third thing** may be behind both.') }
          ] },
          { type: 'check', question: mc('b10mt-c2', 'explain',
            q('Tháng nào bán được nhiều kem thì tháng ấy cũng nhiều người đuối nước. Có nên cấm bán kem không?', 'In months when much ice cream is sold, more people drown too. Should ice cream be banned?'),
            [
              [q('Nên, vì ăn kem xong là chìm', 'Yes, since ice cream makes you sink'), q('Thử nghĩ: mùa đông ăn kem rồi ngồi nhà thì sao?', 'What about eating it at home in winter?')],
              [q('Nên cấm thử một tháng cho chắc ăn', 'Yes, ban it for a month to be safe'), q('Cấm kem rồi thì trời có bớt nóng không?', 'Would a ban make the weather cooler?')],
              [q('Không, vì trời nóng làm cả hai cùng tăng', 'No, as hot weather drives both up'), q('Nóng thì người ta mua kem và cũng đi bơi nhiều hơn.', 'In the heat people buy ice cream and also swim more.'), true],
              [q('Không, vì số liệu ấy chắc chắn là bịa', 'No, as those numbers must be invented'), q('Hai con số có thể đều thật mà kết luận vẫn sai không?', 'Can both numbers be true and the conclusion still wrong?')]
            ],
            q('Muốn bớt đuối nước thì làm đúng chỗ: học bơi, có người lớn trông, mặc áo phao, không bơi ở chỗ lạ.', 'To cut drownings, act on the real cause: swimming lessons, an adult watching, life jackets, no swimming in strange waters.'),
            { svg: figC2, alt: q('Cây kem và mặt nước.', 'An ice cream and water.') }) },
          { type: 'chain', title: q('Khi không được phép thử', 'When you may not experiment'), items: [
              { svg: figField, alt: q('Ống nhòm và đường biểu diễn.', 'Binoculars and a graph line.'), text: q('Voi trong rừng, người hút thuốc: chỉ **quan sát**, đếm, **theo dõi nhiều năm**. Không ai được bắt người khác hút để thử.', 'Elephants, or people who smoke: just **watch**, count and **follow for years**. Nobody may make others smoke for a test.') },
              { svg: figModel, alt: q('Máy tính và đĩa nuôi cấy.', 'A computer and a culture dish.'), text: q('Thử trên **máy tính**, trên **tế bào nuôi** trước. An toàn rồi mới xin người **tình nguyện**.', 'Try it first on a **computer** and on **cultured cells**. Once it seems safe, ask for **volunteers**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ngoài đời không bao giờ giữ được mọi thứ giống hệt nhau. Vì vậy cần nhiều người, bốc thăm và làm lại.', 'In real life nothing can be kept exactly the same. That is why we need many people, lots and repeats.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi trước khi tin: so với cái gì?', 'Before you believe, ask: compared with what?') },
        keyPoints: [
          { svg: figControl, alt: q('Hai chậu cây để so.', 'Two pots to compare.'), text: q('Chỉ đổi một điều, có nhóm để so.', 'Change a single thing, keep a control.') },
          { svg: figPlacebo, alt: q('Hai viên giống hệt.', 'Two like pills.'), text: q('Thấy đỡ chưa chắc là nhờ thuốc.', 'Feeling better may not be the medicine.') },
          { svg: figBoth, alt: q('Thứ thứ ba kéo cả hai.', 'A third thing drives both.'), text: q('Cùng tăng chưa phải là gây ra.', 'Rising together is not causing.') }
        ],
        links: [
          { lesson: 'b10-levels', note: q('Bài ấy cho con thấy sự sống xếp thành nhiều tầng, tầng trên có tính chất mới. Bài này chỉ cách hỏi và thử để biết điều gì xảy ra ở mỗi tầng.', 'That lesson showed life built in levels, each with new properties. This one shows how to ask and test what happens at each level.') }
        ]
      },
      practice: {
        questions: [
          mc('b10mt-p1', 'find-error',
            q('Một bạn nói: “Ông tớ hút thuốc mà sống tới 90 tuổi, vậy thuốc lá đâu có hại.” Bạn ấy nhầm ở đâu?', 'A classmate says: “My grandpa smokes and lived to 90, so tobacco is harmless.” Where is the slip?'),
            [
              [q('Ông bạn ấy chắc chắn đã khai gian tuổi của mình', 'Grandpa must have lied about his real age'), q('Nếu tuổi ông là thật thì lập luận có đúng không?', 'If his age is true, is the argument right?')],
              [q('Thuốc lá chỉ hại phụ nữ và trẻ nhỏ mà thôi', 'Tobacco harms just women and small children'), q('Phổi của ông có khác phổi mọi người không?', 'Are his lungs unlike everybody else’s?')],
              [q('Sống lâu là nhờ thuốc lá giúp cho khoẻ ra', 'Smoking is what made him live so long'), q('So với ai mà nói là nhờ thuốc?', 'Compared with whom can you say that?')],
              [q('Một người thì chưa nói được cho số đông', 'A single person cannot speak for the many'), q('Phải so hàng nghìn người hút với hàng nghìn người không hút.', 'You must compare thousands of smokers with thousands who do not.'), true]
            ],
            q('Người ta đã theo dõi như vậy hàng chục năm: khoảng một nửa số người hút lâu dài chết vì thuốc lá. Ông là người may mắn, không phải là bằng chứng.', 'People have done so for decades: about half of long-term smokers are killed by tobacco. Grandpa is lucky; he is not evidence.'),
            { svg: figP1, alt: q('Ông cụ và điếu thuốc.', 'An old person and a cigarette.') }),
          mc('b10mt-p2', 'what-if',
            q('Nếu không bốc thăm mà để bệnh nhân tự chọn uống thuốc mới hay thuốc cũ thì sao?', 'What if patients pick the new or the old medicine themselves, with no drawing of lots?'),
            [
              [q('Kết quả chính xác hơn vì ai cũng được uống thứ mình thích', 'Results get more exact as everyone takes what they like best'), q('Vui thì hai nhóm có giống nhau hơn không?', 'Does being happy make the groups more alike?')],
              [q('Không sao, miễn là có đủ hai nhóm', 'No matter, so long as there are two groups'), q('Hai nhóm phải thế nào thì mới so được?', 'What must two groups be like to compare?')],
              [q('Hai nhóm khác nhau từ đầu, so ra sẽ lệch', 'The groups differ from the start and skew the result'), q('Người nặng hơn hoặc lo hơn hay chọn thuốc mới.', 'Sicker or more worried people may pick the new one.'), true],
              [q('Thuốc mới sẽ mất tác dụng', 'The new medicine will stop working'), q('Bốc thăm có đổi gì trong viên thuốc không?', 'Does drawing lots change the pill?')]
            ],
            q('Bốc thăm chia đều cả những thứ mình không nghĩ tới: tuổi, thói quen, gene. Người càng đông thì chia càng đều.', 'Lots spread out even what nobody thought of: age, habits, genes. The more people, the more even the split.'),
            { svg: figP2, alt: q('Hai viên thuốc khác màu.', 'Two pills of different colours.') }),
          mc('b10mt-p3', 'explain',
            q('Một nhóm vừa công bố kết quả rất hay. Báo đăng rầm rộ, còn các nhà khoa học bảo: chờ nhóm khác làm lại đã. Vì sao?', 'A team has just announced a thrilling result. The papers love it, but scientists say: wait until others repeat it. Why?'),
            [
              [q('Vì các nhà khoa học hay ganh tị với nhau nên không muốn tin', 'Because scientists envy each other and do not want to believe it'), q('Nếu chính nhóm ấy cũng muốn làm lại thì sao?', 'What if that same team also wants to repeat it?')],
              [q('Vì một lần có thể do may rủi hoặc do lỗi chưa ai thấy', 'Because a single result may be luck or an unseen mistake'), q('Nhiều nơi làm mà vẫn ra vậy thì mới yên tâm.', 'When many places find the same, we can trust it.'), true],
              [q('Vì luật bắt thí nghiệm nào cũng phải làm đúng hai lần', 'Because the law demands every test be done exactly twice'), q('Hai lần đã đủ chắc chưa? Ai ra luật ấy?', 'Is twice always enough? Who made such a law?')],
              [q('Vì báo chí lúc nào cũng đăng tin sai sự thật', 'Because newspapers always print untrue stories'), q('Báo có thể chép đúng một kết quả chưa chắc không?', 'Can a paper correctly report an uncertain result?')]
            ],
            q('Khoa học không phải là không bao giờ sai. Nó là cách để cái sai bị phát hiện.', 'Science is not a thing that never errs. It is a way for errors to be found.'),
            { svg: figP3, alt: q('Tờ báo.', 'A newspaper.') }),
          {
            id: 'b10mt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nhóm uống thuốc có 200 người, 120 người đỡ. Nhóm uống giả dược cũng 200 người, 90 người đỡ. Thuốc giúp thêm bao nhiêu phần trăm số người?', 'In the medicine group, 120 of 200 people improve. In the placebo group, 90 of 200 improve. What extra percentage does the medicine help?'),
            figure: { svg: figP4, alt: q('Viên thuốc và một người.', 'A pill and a person.') },
            answer: 15, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 60, feedback: q('Đó là phần đỡ khi uống thuốc. Không có thuốc thì bao nhiêu phần cũng đỡ?', 'That is the share who improve on the medicine. How many improve without it?') },
              { value: 30, feedback: q('Đó là số người. Đề hỏi phần trăm của cả nhóm.', 'That is a number of people. The question asks for a percentage of the group.') }
            ],
            wrongFeedback: q('Mỗi nhóm có bao nhiêu phần trăm người đỡ?', 'What percentage improves in each group?'),
            hint: q('120 : 200 = 60%.', '120 : 200 = 60%.'),
            explain: q('60% trừ 45% còn 15%. Nói “60% người dùng thấy đỡ” thì không sai, nhưng giấu mất chuyện 45% cũng đỡ nhờ viên thuốc không có thuốc.', '60% minus 45% leaves 15%. Saying “60% of users felt better” is true but hides that 45% also did on a pill with nothing in it.')
          },
          {
            id: 'b10mt-p5', type: 'order', kind: 'predict',
            prompt: q('Con muốn biết cây có thích nghe nhạc không. Xếp các bước.', 'You want to know whether plants like music. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đặt câu hỏi từ điều mình thấy', 'Ask a question about what you saw') },
              { text: q('Đưa ra lời đoán kiểm tra được', 'Make a guess that can be tested') },
              { text: q('Trồng hai nhóm, chỉ một nhóm nghe nhạc', 'Grow two groups, with music for just one') },
              { text: q('Đo, so, rồi giữ hoặc bỏ lời đoán', 'Measure, compare, keep or drop the guess') }
            ],
            wrongFeedback: q('Đã biết mình đoán gì chưa mà bắt tay vào trồng?', 'Do you know what you are guessing before you plant?'),
            hint: q('Hỏi, đoán, thử, so.', 'Ask, guess, test, compare.'),
            explain: q('Bỏ một lời đoán sai không phải là thua. Con vừa biết thêm một điều mà hôm qua chưa biết.', 'Dropping a wrong guess is no defeat. You now know something you did not know yesterday.')
          },
          mc('b10mt-p6', 'compute',
            q('Cứ 1000 người thì 4 người mắc bệnh. Uống thuốc bổ thì còn 2. Quảng cáo ghi “giảm 50%”. Cho 5000 người uống, bớt được mấy người bệnh?', 'Out of 1000 people, 4 fall ill. With a tonic it is 2. The advert says “50% less”. If 5000 people take it, how many illnesses are avoided?'),
            [
              [q('10 người', '10 people'), q('Mỗi nghìn bớt 2 người, năm nghìn bớt 10.', '2 fewer per thousand, so 10 in five thousand.'), true],
              [q('2500 người', '2500 people'), q('Con lấy 50% của tất cả. Có phải ai cũng sẽ bệnh không?', 'You took 50% of everyone. Would everyone fall ill?')],
              [q('20 người', '20 people'), q('Đó là số người bệnh nếu không ai uống.', 'That is how many fall ill if nobody takes it.')],
              [q('30 người', '30 people'), q('Con cộng hai nhóm lại. Muốn biết bớt bao nhiêu thì làm gì?', 'You added the groups. How do you find how many fewer?')]
            ],
            q('“Giảm 50%” nghe to, nhưng 4990 người uống mà chẳng được lợi gì. Gặp quảng cáo, con hỏi: từ mấy xuống mấy?', '“50% less” sounds big, yet 4990 people took it for nothing. When you see an advert, ask: from how many to how many?'),
            { svg: figP6, alt: q('Lọ thuốc bổ.', 'A bottle of tonic.') })
        ]
      },
      apply: {
        intro: q('Clip nước lá, hai nồi canh, và chậu cây của em.', 'A leaf-juice clip, two pots of soup, and your sister’s plant.'),
        questions: [
          mc('b10mt-a1', 'real-world',
            q('Clip quảng cáo: “Uống nước lá này 7 ngày là khỏi cảm!” Cả trăm người khen. Mẹ định mua một thùng. Con nói gì?', 'An advert says: “Drink this leaf juice for 7 days and your cold is gone!” A hundred people praise it. Mum wants a whole crate. What do you say?'),
            [
              [q('Cảm thường tự khỏi trong chừng ấy ngày, mình hỏi dược sĩ đã', 'Colds usually pass in that time; let us ask a pharmacist first'), q('Muốn biết nước lá có ích thì phải so với người không uống.', 'To know if it helps, compare with people who did not drink it.'), true],
              [q('Cả trăm người khen thì chắc là đúng, mình mua liền', 'A hundred people cannot be wrong, buy it now'), q('Người uống mà không khỏi có lên bình luận không?', 'Would those it failed bother to comment?')],
              [q('Mình mua hai thùng, uống gấp đôi cho mau', 'Buy two crates and drink double for speed'), q('Uống nhiều thứ chưa rõ là gì có an toàn không?', 'Is it safe to drink more of something unknown?')],
              [q('Cây lá thì lành, có uống nhầm cũng vô hại', 'It is a plant, so it can do no harm'), q('Lá ngón có phải là lá cây không?', 'Is poison ivy not a plant too?')]
            ],
            q('Cảm mà sốt cao lâu, khó thở, li bì thì đi khám, đừng đợi đủ 7 ngày. Có nhiều loại lá gây hại cho gan, thận.', 'With a cold, a long high fever, hard breathing or unusual drowsiness means see a doctor; do not wait 7 days. Some leaves harm the liver or kidneys.'),
            { svg: figA1, alt: q('Điện thoại và chiếc lá.', 'A phone and a leaf.') }),
          mc('b10mt-a2', 'connect',
            q('Bà nấu hai nồi canh y hệt, chỉ một nồi thêm chút tiêu, rồi cho cả nhà nếm thử. Nồi không tiêu giống thứ gì?', 'Grandma cooks two like pots of soup, adds pepper to just one, and has the family taste. What is the pot without pepper like?'),
            [
              [q('Việc bốc thăm chia người vào nhóm', 'Drawing lots to sort people'), q('Có ai được chia ngẫu nhiên ở đây không?', 'Is anyone being sorted by chance here?')],
              [q('Việc theo dõi voi trong rừng', 'Watching elephants in a forest'), q('Bà chỉ đứng nhìn hay có thay đổi gì?', 'Did Grandma just watch, or change something?')],
              [q('Chương trình thử trên máy tính', 'A test run on a computer'), q('Có máy tính nào trong bếp không?', 'Is there a computer in the kitchen?')],
              [q('Nhóm được để nguyên để so', 'The group left alone to compare'), q('Không có nó thì không biết vị mới là do tiêu hay do nồi canh.', 'Without it you cannot say the new taste is from the pepper.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cả nhà nhìn thấy hạt tiêu nên dễ bị lừa bởi chính mình. Muốn chắc thì bịt mắt khi nếm.', 'The picture breaks at one point: the family can see the pepper and may fool themselves. To be sure, taste blindfolded.'),
            { svg: figA2, alt: q('Hai nồi canh.', 'Two pots of soup.') }),
          {
            id: 'b10mt-a3', type: 'open', kind: 'explain',
            prompt: q('Em khoe: “Em tưới nước vo gạo, cây lớn vù vù. Nước vo gạo là phân thần kì!” Con góp ý cho em sao?', 'Your little sister boasts: “I water my plant with rice water and it shoots up. It is magic plant food!” What do you suggest?'),
            figure: { svg: figA3, alt: q('Một chậu cây.', 'A single pot plant.') },
            points: [
              q('Cần thêm chậu chỉ tưới nước thường.', 'Add a pot given plain water.'),
              q('Các chậu phải giống nhau mọi thứ khác.', 'Keep everything else the same.'),
              q('Làm vài chậu, đo rồi mới kết luận.', 'Use several pots and measure first.')
            ],
            model: q('Hay đó em! Mà không tưới nước vo gạo thì cây có lớn vậy không, mình chưa biết. Mình trồng sáu chậu cùng loại, để cùng chỗ, tưới cùng lượng. Ba chậu nước vo gạo, ba chậu nước thường. Hai tuần sau đo chiều cao rồi so. Khác nhiều thì mới tin.', 'Nice! But would it grow as fast without rice water? We do not know yet. Let us plant six pots of the same kind, in the same place, with the same amount of water. Three get rice water, three plain. After two weeks we measure and compare. If they differ a lot, we can believe it.'),
            explain: q('Con vừa giúp em mà không dập mất cái vui của em. Khen câu hỏi trước, rồi cùng tìm cách thử.', 'You helped her without spoiling the fun. Praise the question first, then find a test together.')
          }
        ],
        mission: q('Lấy sáu ly, bông gòn và hạt đậu. Tự chọn một điều để thử: tối hay sáng, nước lạnh hay nước thường. Ba ly mỗi bên, mọi thứ khác giữ y nhau. Ghi trước con đoán gì, rồi đo sau năm ngày. Con đoán đúng không?', 'Take six cups, cotton wool and beans. Pick a single thing to test: dark or light, chilled or plain water. Three cups each side, all else the same. Write your guess first and measure after five days. Were you right?')
      },
      review: {
        cards: [
          { id: 'b10mt-r1', front: q('Giả thuyết là gì?', 'What is a hypothesis?'), back: q('Lời đoán thử được và có thể sai.', 'A guess you can test that may be wrong.') },
          { id: 'b10mt-r2', front: q('Nhóm đối chứng để làm gì?', 'What is a control group for?'), back: q('Để có cái mà so, chỉ khác một điều.', 'To compare with; just a single thing differs.') },
          { id: 'b10mt-r3', front: q('Vì sao cần giả dược?', 'Why use a placebo?'), back: q('Vì nhiều người thấy đỡ dù không có thuốc.', 'Because many feel better with no medicine.') },
          { id: 'b10mt-r4', front: q('Mù đôi nghĩa là gì?', 'What does double-blind mean?'), back: q('Người uống và người phát đều không biết loại nào.', 'Neither takers nor givers know which is which.') },
          { id: 'b10mt-r5', front: q('Hai thứ cùng tăng thì kết luận được gì?', 'Two things rise together: what follows?'), back: q('Chưa được gì; có thể thứ thứ ba gây ra cả hai.', 'Nothing yet; a third thing may cause both.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
