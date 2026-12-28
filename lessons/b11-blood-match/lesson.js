/* Lesson: b11-blood-match — Nhóm máu, truyền máu và ghép tạng (Sinh học 11, miễn dịch). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-blood-match/marks'].model, D = M.draw;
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
  function cell(x, m) { return (m.indexOf('A') >= 0 ? rect(x - 5, 33, 10, 10, BL, 1) : '') + (m.indexOf('B') >= 0 ? '<path d="M' + (x - 7) + ',95 H' + (x + 7) + ' L' + x + ',84 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' : '') + ball(x, 64, 17, '#f87171'); }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function kidney(x, c) { return '<path d="M' + x + ',38 Q' + (x + 28) + ',38 ' + (x + 28) + ',64 Q' + (x + 28) + ',90 ' + x + ',90 Q' + (x - 10) + ',82 ' + (x - 2) + ',64 Q' + (x - 10) + ',46 ' + x + ',38 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bag(x, c) { return rect(x - 16, 36, 32, 42, c || '#f87171', 6) + path('M' + x + ',78 V96', RD, 4); }
  function wye(x, y) { return path('M' + x + ',' + (y + 12) + ' V' + y + ' L' + (x - 8) + ',' + (y - 10) + ' M' + x + ',' + y + ' L' + (x + 8) + ',' + (y - 10), '#7c3aed', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(70, '#93c5fd') + person(104, '#93c5fd') + sep(130) + kidney(156, '#fb923c') + sep(200) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMarks = centred(cell(74, 'A') + cell(118, 'B') + cell(162, 'AB') + cell(206, ''), 60);
  var figAnti = centred(cell(74, 'A') + sep(104) + wye(126, 66) + wye(152, 66) + wye(178, 66), 78);
  var figClump = centred(cell(80, 'B') + cell(108, 'B') + cell(136, 'B'), 92);

  /* learning part 2 */
  var figTags = centred(kidney(72, '#fb923c') + rect(108, 42, 14, 10, '#a3e635', 1) + rect(108, 59, 14, 10, '#f472b6', 1) + rect(108, 76, 14, 10, '#38bdf8', 1), 106);
  var figReject = centred(kidney(94, '#94a3b8') + ball(66, 48, 10, '#c4b5fd') + ball(66, 80, 10, '#c4b5fd') + ball(142, 48, 10, '#c4b5fd') + ball(142, 80, 10, '#c4b5fd'), 96);
  var figDrug = centred(rect(56, 52, 44, 24, '#bbf7d0', 12) + path('M78,52 V76', INK, 3) + sep(120) + kidney(148, '#fb923c'), 84);

  /* learning part 3 */
  var figRh = centred(person(72, '#f9a8d4') + sep(98) + ball(136, 64, 26, '#fbcfe8') + ball(136, 58, 8, '#fed7aa'), 89);
  var figGive = centred(kidney(66, '#fb923c') + sep(108) + '<path d="M124,64 Q150,36 176,64 Q150,92 124,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(150, 64, 9, '#1e293b'), 82);

  /* questions */
  var figC1 = card(bag(74) + sep(106) + person(132) + sep(158) + big(280, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 52, 44, 24, '#bbf7d0', 12) + path('M78,52 V76', INK, 3) + path('M54,92 L102,36', RD, 5) + sep(122) + big(262, 84, '?', RED, 54), 126);
  var figP1 = card(cell(76, 'AB') + sep(106) + big(254, 84, '?', RED, 54), 126);
  var figP2 = card(person(74, '#fed7aa') + rect(86, 60, 9, 26, '#fca5a5', 4) + sep(112) + big(256, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M66,34 V84 Q66,96 76,96 Q86,96 86,84 V34" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M106,34 V84 Q106,96 116,96 Q126,96 126,84 V34" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + sep(146) + big(274, 84, '?', RED, 54), 126);
  var figP4 = card(bag(74) + bag(114) + bag(154) + sep(186) + big(292, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(person(70, '#93c5fd') + person(104, '#f9a8d4') + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA1 = card(path('M58,92 L96,48', GY, 6) + path('M96,48 L104,38', INK, 3) + ball(130, 64, 7, '#dc2626') + sep(156) + big(280, 84, '?', RED, 54), 126);
  var figA2 = card(person(70, '#475569') + sep(98) + person(126, '#fde68a') + rect(148, 62, 16, 20, '#bef264', 2) + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA3 = card(cell(76, '') + sep(106) + big(254, 84, '?', RED, 54), 126);
  var figSummary = centred(cell(74, 'A') + cell(118, 'B') + sep(148) + kidney(176, '#fb923c'), 70);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-blood-match',
    version: 1,
    minutes: 45,
    summary: q('Tế bào nào cũng mang dấu. Truyền máu, ghép tạng thành công hay không là do cơ thể thấy dấu quen hay lạ.', 'Cells carry marks. Whether blood or a graft is accepted depends on the body finding them familiar or strange.'),
    terms: [q('nhóm máu', 'blood type'), q('kháng thể', 'antibody'), q('thải ghép', 'rejection'), q('thuốc ức chế miễn dịch', 'immunosuppressant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-27', title: q('Truyền nhầm nhóm máu thì sao?', 'What if the wrong blood is given? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=liwB_WxnH7o' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao nhóm máu quan trọng? (tiếng Anh)', 'Why do blood types matter?'), url: 'https://www.youtube.com/watch?v=xfZhb6lmxjk' }
    ],
    steps: {
      hook: {
        scenario: q('Trước năm 1954, ghép thận của người này cho người kia thì ít lâu sau thận cũng hỏng. Năm ấy ở Mỹ, Richard nhận một quả thận của Ronald và sống thêm tám năm.', 'Before 1954, a kidney moved from one person to another soon failed. That year in America, Richard was given a kidney by Ronald and lived eight more years.'),
        prompt: q('Vì sao lần này thận không hỏng?', 'Why did this kidney not fail?'),
        figure: { svg: figHook, alt: q('Hai người giống nhau và một quả thận.', 'Two people who look alike, and a kidney.') },
        options: [
          { text: q('Richard còn trẻ nên khoẻ hơn', 'Richard was young and strong') },
          { text: q('Bác sĩ khâu khéo hơn mọi lần', 'The surgeon stitched better than before') },
          { text: q('Họ là anh em sinh đôi cùng trứng', 'They were identical twins') }
        ],
        answer: 2,
        reveal: q('Mọi tế bào đều mang những dấu nhận biết trên bề mặt. Hai anh em sinh đôi cùng trứng có bộ dấu giống hệt nhau. Hệ miễn dịch của Richard gặp quả thận ấy thì tưởng là thận của mình, nên để yên. Với người khác, nó thấy dấu lạ và tấn công.', 'All cells wear marks on their surface. Identical twins have the very same set. Richard’s immune system met that kidney, took it for his own, and left it alone. With anybody else it would have seen strange marks and attacked.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-blood-match/marks',
        tasks: [
          { id: 'b11bt-t1', auto: true, text: q('Mở Túi máu này hợp không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does this bag match. Get 4 cases right on the first guess.') },
          { id: 'b11bt-t2', auto: true, text: q('Mở Cơ thể đối xử với tạng ghép. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How the body treats a graft. Get 4 cases right on the first guess.') },
          { id: 'b11bt-t3', auto: false, text: q('Hỏi bố mẹ xem trong sổ khám có ghi nhóm máu của con không. Không có cũng chẳng sao, đừng tự chích thử. Kể rồi đánh dấu.', 'Ask your parents whether your health book gives your blood type. If not, never mind, and do not prick yourself. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dấu trên hồng cầu', 'Marks on red cells'), items: [
              { svg: figMarks, alt: q('Bốn hồng cầu mang dấu khác nhau.', 'Four red cells with different marks.'), text: q('Hồng cầu nhóm **A** mang dấu A, nhóm **B** mang dấu B, **AB** mang cả hai, **O** không mang dấu nào.', 'Type **A** red cells carry mark A, **B** carry mark B, **AB** both, and **O** neither.') },
              { svg: figAnti, alt: q('Hồng cầu có dấu A, bên cạnh là ba chữ Y.', 'A cell with mark A beside three Y shapes.'), text: q('Trong máu có sẵn **kháng thể** chống dấu mà **mình không có**. Người nhóm A có sẵn kháng thể chống B.', 'Blood already holds **antibodies** against the mark you **lack**. A type A person has antibodies against B.') },
              { svg: figClump, alt: q('Ba hồng cầu dính vào nhau.', 'Three red cells stuck together.'), text: q('Truyền nhầm: kháng thể làm hồng cầu lạ **dính chùm rồi vỡ**. Thận có thể hỏng, người bệnh có thể **chết**.', 'With a wrong bag, antibodies make the strange cells **clump and burst**. Kidneys can fail and the patient may **die**.') }
          ] },
          { type: 'check', question: mc('b11bt-c1', 'predict',
            q('Người bị tai nạn mất nhiều máu, chưa kịp thử nhóm. Bác sĩ truyền ngay hồng cầu nhóm nào?', 'A crash victim is losing blood and there is no time for a test. Which red cells does the doctor give at once?'),
            [
              [q('Nhóm AB, vì nó có đủ cả hai dấu', 'Type AB, as it has both of the marks'), q('Người bệnh nhóm O gặp hai dấu ấy thì sao?', 'What would a type O patient make of those marks?')],
              [q('Nhóm O, vì hồng cầu này không có dấu A hay B', 'Type O, as these cells carry neither A nor B'), q('Không có dấu lạ thì kháng thể không có gì để bám.', 'With no strange mark, antibodies have nothing to grab.'), true],
              [q('Nhóm nào cũng được, miễn là máu tươi vừa mới lấy ra', 'Any type will do, so long as it was taken that very day'), q('Tươi hay cũ có đổi được dấu trên hồng cầu không?', 'Does freshness change the marks on the cells?')],
              [q('Nhóm A, vì nhiều người có nhóm này nhất', 'Type A, as most people have it'), q('Người nhóm B nhận dấu A thì chuyện gì xảy ra?', 'What happens when a type B person meets mark A?')]
            ],
            q('Vì vậy kho máu hay thiếu nhóm O. Bác sĩ vẫn lấy mẫu thử ngay, rồi đổi sang đúng nhóm khi có kết quả.', 'That is why blood banks often run short of type O. The doctor still takes a sample at once and switches to the right type when the result comes.'),
            { svg: figC1, alt: q('Túi máu và người bệnh.', 'A bag of blood and a patient.') }) },
          { type: 'chain', title: q('Dấu trên quả thận', 'Marks on a kidney'), items: [
              { svg: figTags, alt: q('Quả thận và ba tấm thẻ màu.', 'A kidney with three coloured tags.'), text: q('Tế bào ở **thận, tim, gan** mang một bộ dấu gọi là **HLA**. Gần như **mỗi người một bộ**.', 'Cells of **kidney, heart and liver** wear a set of marks called **HLA**. Nearly **each person has their own**.') },
              { svg: figReject, alt: q('Tế bào T vây quanh quả thận xám.', 'T cells around a grey kidney.'), text: q('**Tế bào T** thấy dấu lạ thì tấn công tạng ghép. Đó là **thải ghép**.', '**T cells** see strange marks and attack the graft. This is **rejection**.') },
              { svg: figDrug, alt: q('Viên thuốc và quả thận khoẻ.', 'A pill and a healthy kidney.'), text: q('Bác sĩ tìm người có dấu **gần giống nhất**, rồi cho uống **thuốc ghìm miễn dịch** suốt đời.', 'Doctors look for the **closest match**, then give **medicine that calms immunity** for life.') }
          ] },
          { type: 'check', question: mc('b11bt-c2', 'explain',
            q('Cô ghép thận một năm rồi, khoẻ như thường, nên định bỏ thuốc. Nếu bỏ thì sao?', 'A woman has had a new kidney for a year, feels fine and plans to stop her medicine. What will happen?'),
            [
              [q('Không sao, vì cơ thể đã quen với quả thận', 'Nothing, as her body has got used to the kidney'), q('Dấu trên thận có đổi thành dấu của cô không?', 'Do the marks on the kidney turn into hers?')],
              [q('Cô chỉ hơi mệt vài ngày rồi thôi', 'She will just be tired for a few days'), q('Tế bào T gặp dấu lạ thì có bỏ qua không?', 'Do T cells let strange marks pass?')],
              [q('Hệ miễn dịch lại tấn công, quả thận có thể hỏng', 'Her immune system attacks again and the kidney may fail'), q('Dấu của thận vẫn lạ như ngày đầu.', 'The marks on that kidney are as strange as on day one.'), true],
              [q('Quả thận còn lại của cô sẽ to ra để bù', 'Her other kidney will grow to make up for it'), q('Thận cũ của cô còn làm việc được không?', 'Do her old kidneys still work?')]
            ],
            q('Thuốc này không bao giờ được tự bỏ hay tự giảm. Vì nó làm hệ miễn dịch yếu đi, người ghép tạng phải tránh đồ sống và báo bác sĩ ngay khi sốt.', 'Such medicine must never be stopped or cut without a doctor. As it weakens the immune system, people with a graft avoid raw food and report any fever at once.'),
            { svg: figC2, alt: q('Viên thuốc bị gạch bỏ.', 'A pill crossed out.') }) },
          { type: 'chain', title: q('Còn chuyện gì nữa?', 'What else?'), items: [
              { svg: figRh, alt: q('Người mẹ và em bé trong bụng.', 'A mother and an unborn baby.'), text: q('Còn dấu **Rh**. Mẹ **Rh âm** mang con **Rh dương** thì cần **tiêm phòng**, để lần sau không hại em bé.', 'There is also **Rh**. An **Rh-negative** mother with an **Rh-positive** baby needs **an injection**, to protect the next baby.') },
              { svg: figGive, alt: q('Quả thận và con mắt.', 'A kidney and an eye.'), text: q('Một người **hiến tạng** sau khi mất có thể cứu **nhiều người**. Ở Việt Nam, đủ **18 tuổi** mới được đăng kí.', 'A person who **donates organs** after death can save **several lives**. In Viet Nam you must be **18** to sign up.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây chỉ xét vài dấu cho dễ hiểu. Ngoài đời bác sĩ phải xét rất nhiều dấu, và thuốc cũng không phải lúc nào cũng ghìm nổi.', 'We look at a few marks here. Real doctors check many more, and medicine does not always hold rejection back.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cơ thể người nhận thấy dấu này quen hay lạ?', 'Ask: does the receiver’s body know this mark?') },
        keyPoints: [
          { svg: figMarks, alt: q('Các dấu trên hồng cầu.', 'Marks on red cells.'), text: q('Nhóm máu là dấu trên hồng cầu.', 'Blood type is a mark on red cells.') },
          { svg: figClump, alt: q('Hồng cầu dính chùm.', 'Clumped cells.'), text: q('Truyền dấu lạ thì hồng cầu dính chùm.', 'Strange marks make cells clump.') },
          { svg: figDrug, alt: q('Thuốc và thận ghép.', 'Medicine and a graft.'), text: q('Ghép tạng cần hợp dấu và uống thuốc suốt đời.', 'A graft needs a match and lifelong medicine.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết kháng thể và tế bào T nhận mặt kẻ lạ. Bài này là lúc “kẻ lạ” lại là thứ cứu mạng mình.', 'You know how antibodies and T cells spot strangers. Here the “stranger” is the very thing that saves you.') }
        ]
      },
      practice: {
        questions: [
          mc('b11bt-p1', 'find-error',
            q('Một bạn nói: “Người nhóm AB nhận được hồng cầu của mọi nhóm, vậy cũng cho được mọi người.” Bạn ấy nhầm ở đâu?', 'A classmate says: “Type AB people can receive red cells of any type, so they can give to anybody too.” Where is the slip?'),
            [
              [q('Người nhóm AB không được phép hiến máu', 'People with type AB may not give blood'), q('Túi máu AB trong kho từ đâu mà có?', 'Where do the AB bags in the bank come from?')],
              [q('Người nhóm AB thật ra chỉ nhận được hồng cầu của người nhóm O thôi', 'Type AB people can really receive red cells from type O people and nobody else'), q('Người quen cả hai dấu thì có chống dấu A không?', 'Would someone who knows both marks fight mark A?')],
              [q('Cho và nhận bao giờ cũng cần cùng một nhóm máu', 'Giving and receiving need the same type each time'), q('Hồng cầu O truyền cho người A có dính chùm không?', 'Do type O cells clump in a type A person?')],
              [q('Hồng cầu AB mang cả hai dấu, ba nhóm kia sẽ chống lại', 'AB cells carry both marks, and the three other types fight them'), q('Nhận thì dễ, cho thì khó. Nhóm O ngược lại.', 'Easy to receive, hard to give. Type O is the other way round.'), true]
            ],
            q('Đó là nói về hồng cầu. Khi truyền huyết tương thì ngược lại: huyết tương của người AB không có kháng thể chống A hay B nên truyền được cho mọi nhóm.', 'This is about red cells. For plasma it is the reverse: AB plasma has no antibodies against A or B, so it suits all types.'),
            { svg: figP1, alt: q('Hồng cầu có hai loại dấu.', 'A red cell with both marks.') }),
          mc('b11bt-p2', 'what-if',
            q('Một người bỏng nặng ở tay. Nếu vá bằng da của người lạ thay cho da đùi của chính người ấy thì sao?', 'Someone has a badly burned arm. What if it is patched with a stranger’s skin in place of skin from their own thigh?'),
            [
              [q('Cũng lành như nhau, da ai chẳng giống da ai', 'It heals just the same, as skin is skin'), q('Tế bào da có mang dấu riêng không?', 'Do skin cells carry marks of their own?')],
              [q('Lành nhanh hơn, vì da mới khoẻ hơn', 'It heals faster, as skin from someone healthy is stronger'), q('Tế bào T nhìn vào độ khoẻ hay nhìn vào dấu?', 'Do T cells look at strength or at marks?')],
              [q('Che được ít lâu rồi bị cơ thể đẩy ra', 'It covers the wound for a while, then the body rejects it'), q('Bác sĩ vẫn dùng cách này để che tạm, chờ da của chính người bệnh.', 'Doctors still use this as a short-term cover while waiting for the patient’s own skin.'), true],
              [q('Người ấy sẽ dần có màu da của người lạ', 'The person slowly takes on the stranger’s colour'), q('Miếng da ấy có ở lại được lâu không?', 'Does that patch stay for long?')]
            ],
            q('Bỏng thì xả nước mát sạch khoảng 20 phút, không bôi kem đánh răng hay nước mắm, rồi đi khám.', 'For a burn, run cool clean water over it for about 20 minutes, put on no toothpaste or fish sauce, then see a doctor.'),
            { svg: figP2, alt: q('Người có vết bỏng ở tay.', 'A person with a burned arm.') }),
          mc('b11bt-p3', 'explain',
            q('Đã biết người bệnh và túi máu cùng nhóm A. Bệnh viện vẫn trộn thử hai mẫu máu với nhau rồi mới truyền. Vì sao?', 'The patient and the bag are both type A. The hospital still mixes samples of the two before giving it. Why?'),
            [
              [q('Vì muốn làm cho máu ấm lên bằng nhiệt độ của cơ thể', 'Because the blood has to warm up to body heat'), q('Muốn làm ấm máu thì có cần máu người bệnh không?', 'Does warming blood need the patient’s sample?')],
              [q('Vì còn nhiều dấu khác ngoài A và B, và có thể ghi nhầm', 'Because there are other marks besides A and B, and labels can be wrong'), q('Thử trong ống mà dính chùm thì chưa ai bị hại.', 'If it clumps in a tube, nobody has been hurt.'), true],
              [q('Vì luật bắt phải đợi đủ một tiếng đồng hồ rồi mới được truyền máu', 'Because the law says you must wait for a full hour before giving any blood'), q('Nếu chỉ để chờ thì cần gì trộn?', 'If it were just waiting, why mix?')],
              [q('Vì trộn như vậy thì máu sẽ đặc hơn và tốt hơn', 'Because mixing makes the blood thicker and better'), q('Vài giọt trong ống có làm túi máu đổi không?', 'Do a few drops in a tube change the bag?')]
            ],
            q('Người ta đã biết hơn bốn mươi hệ dấu trên hồng cầu. Trước lúc truyền, y tá còn hỏi lại tên và ngày sinh, dù đã gặp con mười lần.', 'Over forty systems of marks are known on red cells. Before starting, the nurse also asks your name and birthday again, even if you have met ten times.'),
            { svg: figP3, alt: q('Hai ống nghiệm.', 'Two test tubes.') }),
          {
            id: 'b11bt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Kho có 250 túi hồng cầu: 44% nhóm O, 22% nhóm A, còn lại nhóm khác. Chỉ xét dấu A và B, bao nhiêu túi truyền được cho người nhóm A?', 'A bank holds 250 bags of red cells: 44% type O, 22% type A, the rest other types. By marks A and B alone, how many bags suit a type A person?'),
            figure: { svg: figP4, alt: q('Mấy túi máu.', 'Some bags of blood.') },
            answer: 165, tolerance: 0, unit: q('túi', 'bags'),
            commonErrors: [
              { value: 55, feedback: q('Con mới đếm túi nhóm A. Còn nhóm nào không mang dấu lạ với người này?', 'You counted just the A bags. Which other type carries no strange mark?') },
              { value: 110, feedback: q('Con mới đếm túi nhóm O. Người nhóm A có nhận được máu nhóm mình không?', 'You counted just the O bags. Can a type A person take their own type?') }
            ],
            wrongFeedback: q('Hồng cầu nhóm nào không có dấu B?', 'Which types have no B mark?'),
            hint: q('44% + 22% = 66%.', '44% + 22% = 66%.'),
            explain: q('44% + 22% = 66%, 66% của 250 là 165 túi. Còn người nhóm O thì chỉ dùng được 110 túi, dù nhóm O đông nhất ở Việt Nam.', '44% + 22% = 66%, and 66% of 250 is 165 bags. A type O person could use just 110, though O is the most common type in Viet Nam.')
          },
          {
            id: 'b11bt-p5', type: 'order', kind: 'predict',
            prompt: q('Bệnh viện chuẩn bị một lần truyền máu. Xếp các bước.', 'A hospital prepares a transfusion. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy một ống máu của người bệnh', 'Take a tube of the patient’s blood') },
              { text: q('Thử xem hồng cầu ấy mang dấu nào', 'Test which marks those red cells carry') },
              { text: q('Chọn trong kho một túi hợp nhóm', 'Pick a matching bag from the bank') },
              { text: q('Trộn thử túi ấy với máu người bệnh', 'Mix a little of that bag with the patient’s blood') }
            ],
            wrongFeedback: q('Chưa biết nhóm của người bệnh thì chọn túi nào?', 'Which bag can you pick before you know the type?'),
            hint: q('Lấy, thử, chọn, trộn.', 'Take, test, pick, mix.'),
            explain: q('Trộn mà không dính chùm thì mới treo túi máu lên, truyền chậm và ngồi canh mười lăm phút đầu.', 'If nothing clumps, the bag is hung up, run slowly, and watched closely for the first fifteen minutes.')
          },
          mc('b11bt-p6', 'compute',
            q('Có 80 người chờ ghép tuỷ, mỗi người có một anh chị em ruột. Cơ hội hai anh em ruột trùng cả bộ dấu là 25%. Trung bình bao nhiêu người gặp may?', '80 people wait for a marrow graft, each with a brother or sister. The chance that siblings share the full set of marks is 25%. On average, how many are lucky?'),
            [
              [q('20 người', '20 people'), q('25% của 80 là 20. Số còn lại phải tìm người lạ hợp dấu.', '25% of 80 is 20. The rest must look for a matching stranger.'), true],
              [q('60 người', '60 people'), q('Đó là số người không trùng. Đề hỏi phần nào?', 'That is how many do not match. Which part is asked for?')],
              [q('55 người', '55 people'), q('Con lấy số người trừ đi số phần trăm. Hai số ấy cùng loại không?', 'You took a percentage away from people. Are they the same kind of number?')],
              [q('25 người', '25 people'), q('Nếu có đúng một trăm người thì mới ra vậy.', 'That would be right for exactly a hundred people.')]
            ],
            q('Mỗi người con nhận một nửa bộ dấu từ bố, một nửa từ mẹ. Trùng cả hai nửa thì cơ hội là một phần tư.', 'Each child gets half a set from Dad and half from Mum. To share both halves, the chance is a quarter.'),
            { svg: figP6, alt: q('Hai anh em.', 'A brother and a sister.') })
        ]
      },
      apply: {
        intro: q('Cây kim dùng chung, bác bảo vệ, và nhóm máu “quý tộc”.', 'A shared needle, a school guard, and some “royal” blood.'),
        questions: [
          mc('b11bt-a1', 'real-world',
            q('Bạn con mua bộ thử nhóm máu trên mạng, rủ cả nhóm chích đầu ngón tay bằng một cây kim. Con làm gì?', 'Your friend bought a blood-type kit online and wants the whole group to prick their fingers with a single needle. What do you do?'),
            [
              [q('Không chích, giữ các bạn lại; muốn biết nhóm máu thì thử ở nơi khám bệnh', 'Refuse and stop the others; if you want to know your type, ask at a clinic'), q('Kim dùng chung có thể truyền viêm gan B, viêm gan C, HIV.', 'A shared needle can pass on hepatitis B, hepatitis C and HIV.'), true],
              [q('Lau kim bằng giấy ăn rồi chích lần lượt', 'Wipe the needle with a tissue and take turns'), q('Virus trong vệt máu bé xíu có thấy bằng mắt không?', 'Can you see a virus in a tiny smear of blood?')],
              [q('Để bạn khoẻ nhất chích trước', 'Let the healthiest friend go first'), q('Người mang virus viêm gan nhìn ngoài có biết không?', 'Can you tell by looking who carries hepatitis?')],
              [q('Nhúng kim vào nước nóng là xong', 'Dip the needle in hot water and that is that'), q('Nhúng một chút có giống luộc tiệt trùng ở bệnh viện không?', 'Is a quick dip the same as sterilising in a hospital?')]
            ],
            q('Lỡ bị kim đã dùng đâm vào: rửa dưới vòi nước với xà phòng, đừng nặn hay hút, báo người lớn và đi viện ngay trong ngày. Có thuốc phòng nhưng phải uống sớm.', 'If a used needle pricks you: wash under running water with soap, do not squeeze or suck it, tell an adult and get to hospital the same day. There is medicine to protect you, but it must be started early.'),
            { svg: figA1, alt: q('Cây kim và giọt máu.', 'A needle and a drop of blood.') }),
          mc('b11bt-a2', 'connect',
            q('Bác bảo vệ chỉ nhìn thẻ. Chú thợ tới sửa điện giúp trường, đeo thẻ công ty khác, nên bị mời ra. Chú thợ giống thứ gì?', 'The school guard looks just at badges. An electrician comes to help, wearing another company’s badge, and is sent away. What is the electrician like?'),
            [
              [q('Virus cúm', 'A flu virus'), q('Chú thợ tới để giúp hay để phá?', 'Has he come to help or to harm?')],
              [q('Hồng cầu của chính cơ thể mình', 'Red blood cells made by your own body'), q('Hồng cầu của mình mang thẻ quen hay thẻ lạ?', 'Do your own cells wear a known badge?')],
              [q('Thuốc uống sau khi ghép', 'The medicine taken after a graft'), q('Thứ nào làm bác bảo vệ bớt gắt, thứ nào bị đuổi?', 'Which makes the guard gentler, and which is sent away?')],
              [q('Quả thận ghép từ người khác', 'A kidney from another person'), q('Có ích đấy, nhưng dấu thì lạ.', 'Useful, but its marks are strange.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gọi điện hỏi là bác bảo vệ cho vào. Tế bào T thì không hỏi được, nên phải dùng thuốc ghìm suốt đời.', 'The picture breaks at one point: a phone call would settle it with the guard. T cells cannot be asked, so medicine has to hold them back for life.'),
            { svg: figA2, alt: q('Bác bảo vệ và chú thợ đeo thẻ.', 'A guard and a worker with a badge.') }),
          {
            id: 'b11bt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con khoe: “Tớ nhóm Rh âm, cả nghìn người mới có một hai người, máu quý tộc đó!” Con nói gì với bạn?', 'Your friend boasts: “I am Rh negative, just a couple in a thousand people are. Royal blood!” What do you say?'),
            figure: { svg: figA3, alt: q('Một hồng cầu trơn.', 'A bare red cell.') },
            points: [
              q('Hiếm nghĩa là khó tìm máu khi cần.', 'Rare means hard to find blood in need.'),
              q('Nên ghi lại và báo bác sĩ mỗi lần khám.', 'Write it down and tell each doctor.'),
              q('Lớn lên tham gia câu lạc bộ nhóm máu hiếm.', 'When grown, join a rare-blood club.')
            ],
            model: q('Nhóm máu không làm ai sang hơn ai. Hiếm thì có cái lo: lúc bị thương sẽ khó tìm được máu hợp. Bạn nhớ ghi vào sổ khám và báo bác sĩ mỗi lần đi viện. Đủ 18 tuổi, bạn có thể vào câu lạc bộ người nhóm máu hiếm để giúp nhau.', 'A blood type makes nobody grander. Being rare has a worry: if you are hurt, matching blood is hard to find. Write it in your health book and tell the doctor at each visit. At 18 you can join a club for rare blood types, where people help each other.'),
            explain: q('Ở châu Âu cứ khoảng bảy người thì có một người Rh âm, chẳng ai coi là lạ. Hiếm hay không còn tuỳ con đang ở đâu.', 'In Europe about a seventh of people are Rh negative and nobody finds it odd. Rare or not depends on where you are.')
          }
        ],
        mission: q('Pha ba ly nước màu: đỏ là dấu A, vàng là dấu B, nước trong là O. Trộn thử: rót ly nào vào ly nào mà màu không đổi thì coi như hợp. Con lập bảng ai cho được ai rồi so với bài.', 'Make three cups of coloured water: red for mark A, yellow for mark B, clear for O. Pour a little from cup to cup: if the colour stays the same, call it a match. Draw up a table of who can give to whom and compare it with the lesson.')
      },
      review: {
        cards: [
          { id: 'b11bt-r1', front: q('Nhóm máu O mang dấu gì?', 'What mark does type O carry?'), back: q('Không mang dấu A, cũng không mang dấu B.', 'Neither mark A nor mark B.') },
          { id: 'b11bt-r2', front: q('Vì sao truyền nhầm nhóm thì nguy?', 'Why is the wrong type dangerous?'), back: q('Kháng thể làm hồng cầu lạ dính chùm rồi vỡ.', 'Antibodies make the strange cells clump and burst.') },
          { id: 'b11bt-r3', front: q('Thải ghép là gì?', 'What is rejection?'), back: q('Tế bào T tấn công tạng ghép vì thấy dấu lạ.', 'T cells attack a graft with strange marks.') },
          { id: 'b11bt-r4', front: q('Vì sao phải uống thuốc suốt đời?', 'Why take medicine for life?'), back: q('Vì dấu của tạng ghép mãi vẫn là dấu lạ.', 'Because the marks of the graft stay strange.') },
          { id: 'b11bt-r5', front: q('Vì sao sinh đôi cùng trứng ghép dễ?', 'Why are grafts between identical twins easy?'), back: q('Vì hai người có bộ dấu giống hệt.', 'They share the very same set of marks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
