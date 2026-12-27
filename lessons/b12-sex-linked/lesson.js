/* Lesson: b12-sex-linked — Di truyền liên kết với giới tính (Sinh học 12, Bài 10). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-sex-linked/x-lab'].model, D = M.draw;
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
  var OR = '#ea580c', BL = '#2563eb', RD = '#ef4444';
  function ex(x, y, k, c) { return path('M' + (x - 22 * k) + ',' + (y - 44 * k) + ' Q' + (x + 6 * k) + ',' + y + ' ' + (x - 22 * k) + ',' + (y + 44 * k) + ' M' + (x + 22 * k) + ',' + (y - 44 * k) + ' Q' + (x - 6 * k) + ',' + y + ' ' + (x + 22 * k) + ',' + (y + 44 * k), c, 18 * k); }
  function wy(x, y, k, c) { return path('M' + (x - 14 * k) + ',' + (y - 26 * k) + ' L' + x + ',' + y + ' L' + (x + 14 * k) + ',' + (y - 26 * k) + ' M' + x + ',' + y + ' V' + (y + 24 * k), c, 14 * k); }
  function cat(x, a, b) { return '<path d="M' + (x - 28) + ',52 L' + (x - 24) + ',24 L' + (x - 8) + ',38 H' + (x + 8) + ' L' + (x + 24) + ',24 L' + (x + 28) + ',52 Q' + (x + 28) + ',92 ' + x + ',92 Q' + (x - 28) + ',92 ' + (x - 28) + ',52 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 16, 46, 9, a) + dot(x + 17, 76, 8, b) + dot(x - 9, 64, 2, INK) + dot(x + 9, 64, 2, INK) + path('M' + (x - 6) + ',78 Q' + x + ',83 ' + (x + 6) + ',78', INK, 3); }
  function fly(x, y, e) { return '<path d="M' + x + ',' + (y - 2) + ' L' + (x - 24) + ',' + (y + 22) + ' Q' + (x - 10) + ',' + (y + 30) + ' ' + x + ',' + (y + 6) + ' Q' + (x + 10) + ',' + (y + 30) + ' ' + (x + 24) + ',' + (y + 22) + ' Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/>' + '<path d="M' + (x - 9) + ',' + (y - 8) + ' H' + (x + 9) + ' L' + x + ',' + (y + 32) + ' Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - 8, y - 18, 8, e) + dot(x + 8, y - 18, 8, e); }

  var WHT = '#ffffff';
  function lamp2(x, c) { return path('M' + x + ',16 V34', INK, 4) + tile(x - 9, 34, 18, 14, '#94a3b8') + dot(x, 68, 19, c); }

  var figHook = card(cat(66, '#f97316', '#1f2937') + cat(142, '#1f2937', '#f97316') + cat(218, '#f97316', '#1f2937') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figXY = card(man(44, 40) + ex(88, 62, 0.6, OR) + ex(122, 62, 0.6, OR) + sep(152) + man(192, 40) + ex(236, 62, 0.6, OR) + wy(268, 62, 0.7, BL) + sep(294) + ex(326, 62, 0.6, OR) + wy(362, 62, 0.7, BL), 126);
  var figGenes = card(ex(66, 62, 1, OR) + path('M96,30 H130 M96,46 H130 M96,62 H130 M96,78 H130 M96,94 H130', '#16a34a', 6) + sep(168) + wy(230, 62, 1, BL) + path('M260,62 H294', '#16a34a', 6) + sep(326) + man(362, 40), 126);
  var figFly = card(fly(60, 54, RD) + sep(112) + fly(170, 54, WHT) + go(212, 62, 250, 62, INK) + fly(296, 54, WHT) + wy(352, 62, 0.9, BL), 126);

  /* learning part 2 */
  var figCarrier = card(ex(56, 62, 0.8, OR) + ex(104, 62, 0.8, RD) + sep(144) + man(192, 40) + path('M226,64 L240,78 L264,46', '#16a34a', 8) + sep(290) + ex(332, 62, 0.8, RD), 126);
  var figY = card(man(48, 40) + wy(90, 62, 0.8, BL) + go(114, 62, 152, 62, INK) + kid(184, 36, 0.95) + wy(218, 62, 0.8, BL) + go(242, 62, 280, 62, INK) + kid(312, 36, 0.95) + wy(346, 62, 0.8, BL), 126);
  var figOther = card('<path d="M36,74 Q38,46 66,46 Q94,46 96,74 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + dot(66, 36, 12, '#fef3c7') + big(148, 74, 'ZW', INK, 32) + sep(196) + thermo(224, 60) + '<path d="M262,82 Q306,28 350,82 Z" fill="#65a30d" stroke="' + INK + '" stroke-width="3"/>' + dot(362, 74, 10, '#a3e635'), 126);

  /* where you meet it */
  var figBlind = card(dot(50, 44, 14, RD) + dot(50, 82, 14, '#22c55e') + go(76, 62, 112, 62, INK) + dot(140, 44, 14, '#a3a05a') + dot(140, 82, 14, '#a3a05a') + sep(178) + drop(214, 34) + path('M214,60 V102', RD, 6) + sep(250) + ex(284, 62, 0.8, RD) + wy(338, 62, 0.9, BL), 126);
  var figFarm = card(dot(50, 62, 20, '#fde047') + dot(100, 62, 20, '#78350f') + sep(140) + tile(166, 30, 66, 64, '#fde68a') + dot(199, 62, 18, '#fde047') + sep(258) + tile(284, 30, 66, 64, '#fcd9b6') + dot(317, 62, 18, '#78350f'), 126);

  /* questions */
  var figC1 = card(man(48, 40) + man(96, 40) + man(144, 40) + sep(178) + man(222, 40) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ex(48, 62, 0.75, RD) + ex(92, 62, 0.75, RD) + sep(126) + ex(162, 62, 0.75, OR) + wy(206, 62, 0.8, BL) + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(man(52, 40) + ex(98, 62, 0.65, RD) + wy(134, 62, 0.7, BL) + go(162, 62, 200, 62, INK) + kid(238, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(cat(70, '#f97316', '#1f2937') + sep(124) + ex(166, 62, 0.7, OR) + wy(208, 62, 0.8, BL) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(man(48, 40) + drop(84, 62) + go(104, 62, 134, 62, INK) + man(166, 40) + go(196, 62, 226, 62, INK) + kid(256, 36, 0.95) + drop(284, 62) + big(346, 84, '?', RED, 54), 126);
  var figP4 = card(fly(62, 54, RD) + big(112, 72, '×', INK, 30) + fly(162, 54, RD) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(kid(48, 36, 0.95) + kid(92, 36, 0.95) + kid(136, 36, 0.95) + kid(180, 36, 0.95) + kid(224, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M34,24 V102 H156', INK, 5) + path('M44,90 L80,64 L112,72 L150,34', RD, 6) + path('M44,56 L80,42 L112,50 L150,82', '#22c55e', 6) + sep(180) + man(226, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(lamp2(52, '#fde047') + lamp2(98, '#64748b') + sep(134) + lamp2(182, '#64748b') + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(dot(58, 78, 20, '#fff') + '<path d="M58,68 L67,75 L64,86 H52 L49,75 Z" fill="' + INK + '"/>' + sep(104) + kid(148, 36, 0.95) + kid(210, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ex(60, 62, 0.8, OR) + ex(110, 62, 0.8, RD) + sep(156) + ex(206, 62, 0.8, RD) + wy(254, 62, 0.9, BL) + sep(296) + drop(346, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-sex-linked',
    version: 1,
    minutes: 45,
    summary: q('Con trai nhận X từ mẹ, Y từ bố. Gene nằm trên X hay Y nên truyền cho con trai, con gái không giống nhau.', 'A son gets his X from Mum and Y from Dad. Genes on the X or Y are therefore passed differently to sons and daughters.'),
    terms: [q('nhiễm sắc thể giới tính', 'sex chromosomes'), q('di truyền liên kết giới tính', 'sex-linked inheritance'), q('người mang gene', 'carrier'), q('máu khó đông', 'haemophilia')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 10: Di truyền liên kết với giới tính', 'Grade 12 biology: sex-linked inheritance (Vietnamese)'), url: 'https://www.youtube.com/watch?v=IIj3Oj4ULaI' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Tính trạng liên kết giới tính (tiếng Anh)', 'Punnett Squares and Sex-Linked Traits (UPDATED)'), url: 'https://www.youtube.com/watch?v=dN9SZHO6Wjg' }
    ],
    steps: {
      hook: {
        scenario: q('Mèo tam thể có lông vàng, đen và trắng. Ai nuôi nhiều mèo cũng nói: mèo tam thể gần như con nào cũng là mèo cái.', 'Calico cats have orange, black and white fur. Anyone who keeps many cats will say it: nearly every calico is a female.'),
        prompt: q('Vì sao hầu hết là mèo cái?', 'Why are nearly all female?'),
        figure: { svg: figHook, alt: q('Ba con mèo tam thể.', 'Three calico cats.') },
        options: [
          { text: q('Mèo đực rụng hết lông màu', 'Males lose their coloured fur') },
          { text: q('Mèo mẹ chỉ nuôi mèo con cái', 'Mothers raise just female kittens') },
          { text: q('Muốn đủ hai màu phải có hai X', 'Two colours need two X') }
        ],
        answer: 2,
        reveal: q('Gene cho lông vàng hay đen nằm trên nhiễm sắc thể X. Mèo đực có một X nên chỉ vàng hoặc đen. Mèo cái có hai X, một chiếc vàng, một chiếc đen; mỗi tế bào da tắt bớt một chiếc, chỗ tắt chiếc này, chỗ tắt chiếc kia, thành từng mảng. Màu trắng do một gene khác.', 'The gene for orange or black fur is on the X chromosome. A male has one X, so he is one or the other. A female has two, one orange and one black; each skin cell shuts one down, here this one, there that one, giving patches. White comes from another gene.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-sex-linked/x-lab',
        tasks: [
          { id: 'b12sx-t1', auto: true, text: q('Mở Con trai nhìn màu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sons and colours. Get 4 cases right on the first guess.') },
          { id: 'b12sx-t2', auto: true, text: q('Mở Gene ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it. Get 4 cases right on the first guess.') },
          { id: 'b12sx-t3', auto: false, text: q('Cho người nhà xem một bức tranh nhiều màu đỏ và xanh lá. Hỏi mỗi người đó là màu gì. Có ai nói khác không? Làm xong thì đánh dấu.', 'Show your family a picture with many reds and greens. Ask each person to name the colours. Does anyone differ? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('X và Y mang gì', 'What X and Y carry'), items: [
              { svg: figXY, alt: q('Mẹ XX, bố XY, con trai XY.', 'Mum XX, Dad XY, son XY.'), text: q('Mẹ có **XX**, bố có **XY**. Con trai nhận **X từ mẹ**, **Y từ bố**. Con gái nhận X từ cả hai.', 'Mum is **XX** and Dad is **XY**. A son gets **X from Mum** and **Y from Dad**. A daughter gets X from both.') },
              { svg: figGenes, alt: q('X mang nhiều gene, Y mang ít.', 'X carries many genes, Y few.'), text: q('**X** mang nhiều gene, cả gene chẳng dính gì tới giới tính. **Y** ngắn, mang ít gene.', 'The **X** carries many genes, some with nothing to do with sex. The **Y** is short and has few.') },
              { svg: figFly, alt: q('Ruồi mắt trắng, phần lớn là con đực.', 'White-eyed flies, mostly males.'), text: q('Morgan thấy ruồi **mắt trắng** hầu hết là **đực**. Nhờ đó ông biết gene màu mắt nằm trên **X**.', 'Morgan saw that **white-eyed** flies were nearly all **male**. So he knew the eye gene was on the **X**.') }
          ] },
          { type: 'check', question: mc('b12sx-c1', 'explain',
            q('Mù màu đỏ lục là do gene lặn trên X. Nam bị nhiều hơn nữ hẳn. Vì sao?', 'Red-green colour blindness comes from a recessive gene on the X. Far more males have it than females. Why?'),
            [
              [q('Vì mắt của nam nhỏ hơn nên bắt được ít màu hơn', 'Male eyes are smaller, so they catch fewer colours'), q('Mắt to hay nhỏ có quyết định số loại tế bào nón không?', 'Does eye size set how many kinds of cone cells there are?')],
              [q('Vì nam chỉ có một X, một bản hỏng là đủ lộ ra', 'Males have one X, so one faulty copy is enough'), q('Nữ còn bản thứ hai đỡ cho.', 'Females have a second copy to cover for it.'), true],
              [q('Vì chất làm mù màu nằm sẵn trên nhiễm sắc thể Y', 'The Y chromosome itself carries colour blindness'), q('Đề nói gene nằm trên chiếc nào?', 'Which chromosome does the question name?')],
              [q('Vì nam hay nhìn thẳng mặt trời nên hỏng mắt sớm', 'Males look straight at the sun more and harm their eyes'), q('Người mù màu bẩm sinh có từ khi nào?', 'When does inborn colour blindness begin?')]
            ],
            q('Ở người gốc Âu, khoảng 8 trong 100 nam và 1 trong 200 nữ bị. Ở châu Á tỉ lệ thấp hơn một chút.', 'Among people of European origin, about 8 in 100 males and 1 in 200 females have it. In Asia it is a little less common.'),
            { svg: figC1, alt: q('Nhiều nam, ít nữ.', 'Many males, few females.') }) },
          { type: 'chain', title: q('Truyền cho ai', 'Who gets it'), items: [
              { svg: figCarrier, alt: q('Một X tốt, một X hỏng: vẫn khoẻ.', 'One good X, one faulty: still well.'), text: q('Nữ có **một bản hỏng** thường vẫn khoẻ, nhưng có thể truyền cho con: đó là **người mang gene**.', 'A female with **one faulty copy** is usually well but can pass it on: she is a **carrier**.') },
              { svg: figY, alt: q('Y đi từ bố sang con trai, cháu trai.', 'Y goes from father to son to grandson.'), text: q('Gene trên **Y** đi thẳng từ **bố sang mọi con trai**. Con gái không có.', 'A gene on the **Y** goes straight from **father to every son**. Daughters never have it.') },
              { svg: figOther, alt: q('Chim có ZW, rùa thì theo nhiệt độ.', 'Birds have ZW; turtles depend on heat.'), text: q('Loài khác có cách khác: **chim mái ZW**, chim trống ZZ. Ở nhiều loài **rùa**, nhiệt độ ấp quyết định.', 'Other species differ: **hens are ZW**, cocks ZZ. In many **turtles** the nest temperature decides.') }
          ] },
          { type: 'check', question: mc('b12sx-c2', 'predict',
            q('Mẹ bị mù màu đỏ lục, bố nhìn màu bình thường. Con gái của họ sẽ thế nào?', 'Mum has red-green colour blindness and Dad sees colours well. What will their daughters be like?'),
            [
              [q('Mọi con gái đều bị mù màu giống mẹ', 'All are colour-blind like Mum'), q('Chiếc X thứ hai của con gái từ ai tới?', 'Who gives a daughter her second X?')],
              [q('Một nửa con gái bị, một nửa thì không', 'Half have it and half do not'), q('Bố có mấy chiếc X để góp cho con gái?', 'How many X does Dad have to give a daughter?')],
              [q('Nhìn bình thường, nhưng đều mang gene', 'See well, but all carry the gene'), q('X tốt của bố che bản hỏng của mẹ.', 'Dad’s good X covers for the faulty one.'), true],
              [q('Nhìn bình thường và không mang gene', 'See well and do not carry the gene'), q('Mẹ có chiếc X nào tốt để cho không?', 'Has Mum any good X to give?')]
            ],
            q('Nếu các con gái ấy sinh con trai, khoảng một nửa số con trai sẽ bị mù màu.', 'If these daughters have sons, about half of the sons will be colour-blind.'),
            { svg: figC2, alt: q('Hai X của mẹ, X và Y của bố.', 'Mum’s two X, and Dad’s X and Y.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBlind, alt: q('Nhầm đỏ với xanh; máu lâu cầm.', 'Mixing up red and green; slow clotting.'), text: q('**Mù màu đỏ lục** và **máu khó đông** đều do gene lặn trên X, nên gặp ở nam nhiều hơn.', '**Red-green colour blindness** and **haemophilia** come from recessive genes on the X, so more males have them.') },
              { svg: figFarm, alt: q('Gà con hai màu, tách làm hai thùng.', 'Chicks of two colours in two boxes.'), text: q('Có giống gà mới nở đã khác **màu lông** giữa trống và mái, nhà nuôi nhìn là **tách được**.', 'In some breeds, newly hatched cocks and hens differ in **colour**, so farmers can **sort them** by eye.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói nữ mang một bản hỏng thì khoẻ. Thật ra vài người vẫn có dấu hiệu nhẹ. Giới tính ở người cũng đa dạng hơn hai kiểu XX và XY.', 'This lesson says females with one faulty copy are well. In fact some have mild signs. Human sex is also more varied than just XX and XY.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nữ có bản dự phòng, nam thì không.', 'Females have a spare copy; males do not.') },
        keyPoints: [
          { svg: figXY, alt: q('X từ mẹ.', 'X from Mum.'), text: q('Con trai nhận X từ mẹ, Y từ bố.', 'A son gets X from Mum and Y from Dad.') },
          { svg: figSummary, alt: q('Lộ ở nam.', 'Shows in males.'), text: q('Gene lặn trên X dễ lộ ra ở nam.', 'A recessive gene on X shows more in males.') },
          { svg: figY, alt: q('Trên Y.', 'On the Y.'), text: q('Gene trên Y chỉ truyền cho con trai.', 'A gene on Y goes to sons and no one else.') }
        ],
        links: [
          { lesson: 'b12-chromosome', note: q('Con trai có hai chiếc không giống nhau là X và Y.', 'Males have two unlike chromosomes, X and Y.') },
          { lesson: 'b12-mendel', note: q('Hai allele trên X vẫn tách nhau khi tạo trứng.', 'The two alleles on the X still separate when eggs form.') },
          { lesson: 'b12-gene', note: q('Gene hỏng trên X làm thiếu protein giúp máu đông.', 'A faulty gene on the X means a clotting protein is missing.') }
        ]
      },
      practice: {
        questions: [
          mc('b12sx-p1', 'find-error',
            q('Một bạn viết: “Bố bị máu khó đông, mẹ khoẻ và không mang gene. Vậy con trai sẽ nhận bệnh từ bố.” Bạn nhầm ở đâu?', 'A classmate writes: “Dad has haemophilia; Mum is healthy and does not carry it. So his son will get it from him.” Where is the slip?'),
            [
              [q('Máu khó đông là bệnh lây qua máu', 'Haemophilia is caught through blood'), q('Đứng gần người bệnh có bị lây gene không?', 'Can you catch a gene by standing near someone?')],
              [q('Con trai không nhận gì từ bố cả', 'A son gets nothing at all from Dad'), q('Con trai có Y. Chiếc Y ấy của ai?', 'A son has a Y. Whose was it?')],
              [q('Bệnh ấy chỉ gặp ở người lớn tuổi', 'Just older people have that illness'), q('Người bệnh có từ lúc sinh hay về già mới có?', 'Is it there from birth or does it come with age?')],
              [q('Bố cho con trai chiếc Y, không cho X', 'Dad gives a son his Y and not his X'), q('Gene ấy nằm trên X nên con trai không nhận từ bố.', 'The gene is on the X, so a son cannot get it from Dad.'), true]
            ],
            q('Ngược lại, con gái nào của người bố ấy cũng mang gene. Các chị nên được bác sĩ tư vấn trước khi sinh con.', 'On the other hand, every daughter of that man carries the gene. They should see a doctor before having children.'),
            { svg: figP1, alt: q('Bố và con trai.', 'A father and a son.') }),
          mc('b12sx-p2', 'what-if',
            q('Màu lông vàng hay đen ở mèo do gene trên X. Nếu gặp một con mèo đực có cả mảng vàng lẫn mảng đen thì sao?', 'Orange or black fur in cats comes from a gene on the X. What if you meet a male cat with both orange and black patches?'),
            [
              [q('Nó bị ai đó nhuộm lông', 'Somebody dyed its fur'), q('Lông mọc lại vẫn hai màu thì sao?', 'What if new fur grows in with both colours?')],
              [q('Gene của nó nằm trên Y', 'Its gene is on the Y'), q('Con mèo có mấy Y để mang hai màu?', 'How many Y would it need for two colours?')],
              [q('Nó thường có thừa một X', 'It most likely has an extra X'), q('Hai màu cần hai X, nên nó thường là XXY.', 'Two colours need two X, so it is usually XXY.'), true],
              [q('Nó sẽ hoá thành mèo cái', 'It will turn into a female'), q('Màu lông có đổi được giới tính không?', 'Can fur colour change an animal’s sex?')]
            ],
            q('Mèo đực như vậy rất hiếm, cỡ một trên vài nghìn con tam thể, và thường không sinh con được.', 'Such males are very rare, about one in some thousands of calico cats, and usually cannot have kittens.'),
            { svg: figP2, alt: q('Mèo hai màu và cặp XY.', 'A two-coloured cat and an XY pair.') }),
          mc('b12sx-p3', 'explain',
            q('Ông ngoại bị máu khó đông, mẹ khoẻ mạnh, cháu trai lại bị. Bệnh như nhảy qua một đời. Vì sao?', 'Grandpa has haemophilia, his daughter is healthy, and her son has it. The illness seems to skip a generation. Why?'),
            [
              [q('Vì gene biến mất ở đời mẹ rồi tự sinh ra lại', 'The gene vanished in the mother and then formed again'), q('Không có gene thì lấy gì truyền cho con?', 'With no gene, what would she pass on?')],
              [q('Vì mẹ mang gene ấy mà bản tốt kia che đi', 'The mother carried it, hidden by her good copy'), q('Mẹ có hai X; con trai nhận đúng chiếc mang gene.', 'She has two X; her son got the one with the gene.'), true],
              [q('Vì cháu ở chung nhà với ông nên bị lây bệnh', 'The boy lived with his grandfather and caught it from him'), q('Bệnh do gene thì có lây qua ăn chung không?', 'Can a genetic illness spread by eating together?')],
              [q('Vì gene bệnh chỉ hoạt động vào các năm chẵn', 'The gene works just in even-numbered years'), q('Tế bào có xem lịch không?', 'Does a cell read the calendar?')]
            ],
            q('Nữ hoàng Victoria mang gene này. Qua các con gái, nó đi vào nhiều hoàng tộc châu Âu.', 'Queen Victoria carried this gene. Through her daughters it reached several royal families of Europe.'),
            { svg: figP3, alt: q('Ông bệnh, mẹ khoẻ, cháu bệnh.', 'Grandpa ill, mother well, grandson ill.') }),
          {
            id: 'b12sx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở ruồi giấm, mắt trắng do gene lặn trên X. Ruồi cái mắt đỏ mang một bản trắng lai với ruồi đực mắt đỏ, được 240 con. Chờ đợi bao nhiêu ruồi mắt trắng?', 'In fruit flies white eyes come from a recessive gene on the X. A red-eyed female with one white copy is crossed with a red-eyed male, giving 240 flies. How many white-eyed ones do you expect?'),
            figure: { svg: figP4, alt: q('Hai ruồi mắt đỏ lai nhau.', 'Two red-eyed flies crossed.') },
            answer: 60, tolerance: 0, unit: q('con', 'flies'),
            commonErrors: [
              { value: 120, feedback: q('Đó là tổng số con đực. Có phải con nào cũng mắt trắng?', 'That is all the males. Are they all white-eyed?') },
              { value: 180, feedback: q('Đó là số ruồi mắt đỏ.', 'That is the red-eyed ones.') }
            ],
            wrongFeedback: q('Con cái có thể mắt trắng không? Nhìn X của bố.', 'Can a female be white-eyed? Look at her father’s X.'),
            hint: q('Bao nhiêu con là đực? Bao nhiêu trong số đó nhận X trắng?', 'How many are male? How many of those get the white X?'),
            explain: q('Một nửa là đực: 120. Một nửa số đực nhận X trắng: 120 : 2 = 60.', 'Half are male: 120. Half of those get the white X: 120 : 2 = 60.')
          },
          {
            id: 'b12sx-p5', type: 'order', kind: 'predict',
            prompt: q('Gene máu khó đông đi từ ông ngoại sang cháu trai thế nào? Xếp các bước.', 'How does the haemophilia gene travel from a grandfather to his daughter’s son? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ông mang gene trên chiếc X duy nhất', 'Grandpa has the gene on his one X') },
              { text: q('Ông truyền chiếc X ấy cho con gái', 'He passes that X to his daughter') },
              { text: q('Con gái khoẻ, nhưng mang gene ẩn', 'She is healthy but carries it hidden') },
              { text: q('Con trai của cô nhận chiếc X ấy, bị bệnh', 'Her son gets that X and has the illness') }
            ],
            wrongFeedback: q('Ông có truyền X cho con trai của ông không?', 'Does he pass an X to his own sons?'),
            hint: q('Ông, con gái, mang ẩn, cháu trai.', 'Grandpa, daughter, hidden, grandson.'),
            explain: q('Chuyện mẹ mang ẩn không phải lỗi của ai. Khoảng một phần ba số ca là do đột biến mới, trước đó nhà không ai bị.', 'Carrying it hidden is nobody’s fault. In about a third of cases it is a new mutation, with nobody ill in the family before.')
          },
          mc('b12sx-p6', 'compute',
            q('Giả sử 5% nam bị mù màu đỏ lục. Trường có 500 học sinh nam. Chờ đợi khoảng bao nhiêu bạn bị?', 'Suppose 5% of males have red-green colour blindness. A school has 500 boys. About how many would you expect to have it?'),
            [
              [q('25 bạn', '25 boys'), q('500 × 5 : 100 = 25.', '500 × 5 : 100 = 25.'), true],
              [q('100 bạn', '100 boys'), q('Đó là 1 phần 5. 5% là 5 phần mấy?', 'That is 1 in 5. What is 5% out of?')],
              [q('50 bạn', '50 boys'), q('Đó là bao nhiêu phần trăm của 500?', 'What per cent of 500 is that?')],
              [q('5 bạn', '5 boys'), q('5% nghĩa là 5 trong bao nhiêu bạn?', '5% means 5 out of how many?')]
            ],
            q('Tính ra gần như lớp nào cũng có một bạn. Nhiều bạn không biết mình bị cho tới khi cãi nhau về màu sắc.', 'That is nearly one in every class. Many do not know until they argue with someone about a colour.'),
            { svg: figP6, alt: q('Các bạn học sinh nam.', 'Schoolboys.') })
        ]
      },
      apply: {
        intro: q('Biểu đồ của nhóm, bóng đèn nhà kho, và người bạn thích thể thao.', 'A group graph, a store room bulb, and a friend who loves sport.'),
        questions: [
          mc('b12sx-a1', 'real-world',
            q('Nhóm con vẽ biểu đồ hai đường: đỏ và xanh lá. Một bạn trong nhóm bị mù màu đỏ lục, không phân biệt được. Con làm gì?', 'Your group draws a graph with two lines, red and green. One member has red-green colour blindness and cannot tell them apart. What do you do?'),
            [
              [q('Vẽ một đường liền, một đường đứt và ghi tên cạnh mỗi đường', 'Make one line solid, one dashed, and write a name by each'), q('Ai nhìn cũng hiểu, in đen trắng cũng hiểu.', 'Everyone can read it, even in black and white.'), true],
              [q('Cho bạn làm việc khác, khỏi phải xem biểu đồ nữa cho đỡ mệt', 'Give your friend another job so they need not see the graph'), q('Bạn có muốn hiểu biểu đồ như mọi người không?', 'Would your friend like to follow it as others do?')],
              [q('Tô hai đường thật đậm, đậm thế nào thì cũng sẽ nhìn ra màu', 'Draw both lines much thicker so that the colours will show'), q('Đường dày hơn có đổi được tế bào nón ở mắt không?', 'Do thicker lines change the cone cells in an eye?')],
              [q('Bảo bạn mua kính đặc biệt, đeo vào là chữa khỏi được mù màu', 'Tell them to buy special glasses that cure colour blindness'), q('Kính có sửa được gene trong tế bào mắt không?', 'Can glasses mend a gene in eye cells?')]
            ],
            q('Đèn giao thông luôn xếp đỏ ở trên, xanh ở dưới (hoặc theo thứ tự cố định), nhờ vậy người mù màu vẫn đi đường được.', 'Traffic lights keep a fixed order, with red on top and green below, so colour-blind people can still use the road.'),
            { svg: figA1, alt: q('Biểu đồ hai đường đỏ và xanh.', 'A graph with a red and a green line.') }),
          mc('b12sx-a2', 'connect',
            q('Phòng khách có hai bóng đèn, cháy một bóng vẫn sáng. Nhà kho chỉ có một bóng, cháy là tối om. Giống ý nào trong bài?', 'The living room has two bulbs: if one goes, there is still light. The store room has just one: if it goes, it is dark. Which idea here is like that?'),
            [
              [q('Chim trống có hai chiếc Z', 'Male birds have two Z'), q('Ví dụ so hai căn phòng hay nói về chim?', 'Is it comparing two rooms, or about birds?')],
              [q('Gene trên Y đi từ bố sang con trai', 'A gene on Y goes from Dad to son'), q('Có bóng đèn nào được trao tay không?', 'Is any bulb handed on?')],
              [q('Nhiệt độ quyết định rùa đực, cái', 'Heat decides the sex of turtles'), q('Phòng nóng hay lạnh có liên quan không?', 'Does it matter if the room is hot or cold?')],
              [q('Nữ có hai X, nam chỉ có một X', 'Females have two X, males one'), q('Có bản dự phòng thì hỏng một vẫn ổn.', 'With a spare, losing one is fine.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trong mỗi tế bào của nữ, một chiếc X gần như tắt. Bản tốt làm việc ở khoảng một nửa số tế bào, vậy vẫn đủ.', 'The picture breaks at one point: in each female cell one X is almost shut down. The good copy works in about half of the cells, and that is enough.'),
            { svg: figA2, alt: q('Hai bóng đèn và một bóng đèn.', 'Two bulbs and one bulb.') }),
          {
            id: 'b12sx-a3', type: 'open', kind: 'explain',
            prompt: q('Lớp có bạn bị máu khó đông. Bạn thích thể thao mà cả nhóm sợ, không cho chơi gì. Con nghĩ cách nào vừa vui vừa an toàn?', 'A classmate has haemophilia. They love sport, but the group is afraid and leaves them out of all games. How could it be both fun and safe?'),
            figure: { svg: figA3, alt: q('Quả bóng và hai bạn.', 'A ball and two children.') },
            points: [
              q('Hỏi bạn và bố mẹ bạn xem bác sĩ cho chơi môn nào.', 'Ask them and their parents what the doctor allows.'),
              q('Chọn môn ít va chạm: bơi, cầu lông, đi bộ.', 'Pick sports with few knocks: swimming, badminton, walks.'),
              q('Bạn ngã, chảy máu hay đau: ép chặt, gọi người lớn ngay.', 'If they fall, bleed or hurt: press, call an adult at once.')
            ],
            model: q('Tụi mình đừng bỏ bạn ra ngoài. Hỏi bạn với bố mẹ bạn xem bác sĩ cho chơi môn gì. Bơi, cầu lông hay đi bộ thì ít va chạm. Đá bóng tranh nhau thì bạn làm trọng tài hoặc sút vui thôi. Nếu bạn bị ngã, nhất là đập đầu, thì báo cô ngay dù nhìn không sao, và gọi cho bố mẹ bạn.', 'Let us not leave them out. We can ask them and their parents what the doctor allows. Swimming, badminton and walks have few knocks. In a rough football match they can referee or just take shots. If they fall, above all on the head, we tell the teacher at once, even if it looks fine, and call their parents.'),
            explain: q('Đập đầu, đau khớp sưng, hoặc máu không cầm là phải đi viện ngay. Không tự cho bạn uống thuốc giảm đau, vì có loại làm máu khó đông hơn.', 'A blow to the head, a swollen sore joint or bleeding that will not stop means hospital at once. Never give painkillers yourself, as some make bleeding worse.')
          }
        ],
        mission: q('Ra đường, tìm mười con mèo có cả lông vàng lẫn đen, hoặc hỏi chủ của chúng: đực hay cái? Ghi lại. Đừng bắt hay bế mèo lạ, vì nó có thể cào, cắn.', 'Look for ten cats with both orange and black fur, or ask their owners: male or female? Write it down. Do not catch or lift strange cats, as they may scratch or bite.')
      },
      review: {
        cards: [
          { id: 'b12sx-r1', front: q('Con trai nhận X từ ai?', 'Who gives a son his X?'), back: q('Từ mẹ.', 'His mother.') },
          { id: 'b12sx-r2', front: q('Vì sao nam dễ bị mù màu hơn?', 'Why are males more often colour-blind?'), back: q('Chỉ có một X nên không có bản dự phòng.', 'They have one X and so no spare copy.') },
          { id: 'b12sx-r3', front: q('Người mang gene là gì?', 'What is a carrier?'), back: q('Người khoẻ nhưng có một bản gene bệnh.', 'A healthy person with one faulty copy.') },
          { id: 'b12sx-r4', front: q('Gene trên Y truyền thế nào?', 'How is a gene on the Y passed on?'), back: q('Từ bố sang mọi con trai.', 'From father to every son.') },
          { id: 'b12sx-r5', front: q('Morgan học được gì từ ruồi mắt trắng?', 'What did Morgan learn from white-eyed flies?'), back: q('Gene nằm trên nhiễm sắc thể.', 'Genes sit on chromosomes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
