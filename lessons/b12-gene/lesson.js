/* Lesson: b12-gene — Gene, phiên mã, dịch mã, hệ gene (Sinh học 12, Chương 1, Bài 2). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-gene/code-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', PU = '#a78bfa';
  function dna(x, w) { return path('M' + x + ',50 H' + (x + w), BL, 7) + path('M' + x + ',74 H' + (x + w), BL, 7); }
  function chn(x, y) { return dot(x, y, 11, PU) + dot(x + 24, y, 11, '#fde047') + dot(x + 48, y, 11, '#86efac') + dot(x + 72, y, 11, '#fca5a5'); }
  function ribo(x, y) { return '<path d="M' + (x - 32) + ',' + (y - 2) + ' Q' + x + ',' + (y - 58) + ' ' + (x + 32) + ',' + (y - 2) + ' Z" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + (x - 26) + ',' + (y + 8) + ' H' + (x + 26) + ' Q' + x + ',' + (y + 34) + ' ' + (x - 26) + ',' + (y + 8) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>'; }
  function rod(x, y, c) { return tile(x, y, 72, 30, c) + path('M' + (x + 14) + ',' + (y + 15) + ' H' + (x + 58), BL, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rod(36, 48, '#bbf7d0') + go(122, 62, 160, 62, INK) + tile(190, 34, 40, 64, '#e0f2fe') + tile(198, 20, 24, 14, '#94a3b8') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figGene = card(dna(30, 340) + path('M130,62 H250', '#f59e0b', 34) + path('M130,50 H250 M130,74 H250', BL, 7), 126);
  var figRna = card(path('M34,62 H124', OR, 7) + sep(150) + path('M180,96 V58 Q180,28 202,28 Q224,28 224,58 V96', OR, 7) + dot(202, 28, 8, PU) + sep(254) + ribo(320, 68), 126);
  var figCode = card(big(64, 74, 'AUG', OR, 32) + go(106, 62, 142, 62, INK) + dot(172, 62, 16, PU) + sep(212) + big(264, 74, 'UAA', OR, 32) + go(306, 62, 336, 62, INK) + tile(348, 48, 28, 28, '#dc2626'), 126);

  /* learning part 2 */
  var figCopy = card(dna(30, 130) + dot(96, 62, 18, '#86efac') + go(176, 62, 214, 62, INK) + path('M236,62 H366', OR, 8), 126);
  var figCut = card(tile(24, 48, 34, 28, OR) + tile(58, 54, 34, 16, '#e2e8f0') + tile(92, 48, 34, 28, OR) + tile(126, 54, 34, 16, '#e2e8f0') + tile(160, 48, 34, 28, OR) + go(210, 62, 248, 62, INK) + tile(264, 48, 34, 28, OR) + tile(298, 48, 34, 28, OR) + tile(332, 48, 34, 28, OR), 126);
  var figRead = card(path('M24,84 H196', OR, 7) + ribo(110, 82) + go(214, 62, 252, 62, INK) + chn(280, 62), 126);

  /* where you meet it */
  var figGenome = card(dna(30, 90) + go(136, 62, 172, 62, INK) + tile(188, 28, 96, 66, '#1e293b') + path('M200,46 H270 M200,62 H256 M200,78 H266', '#86efac', 5) + sep(306) + man(346, 40), 126);
  var figVac = card(dot(66, 62, 28, '#fef9c3') + path('M48,62 H84', OR, 6) + go(106, 62, 146, 62, INK) + ribo(196, 66) + go(240, 62, 276, 62, INK) + path('M320,94 V44 M306,44 H334 M310,30 V44 M330,30 V44', '#dc2626', 7), 126);

  /* questions */
  var figC1 = card(big(66, 74, 'A U', OR, 32) + big(136, 74, 'G C', OR, 32) + sep(174) + dot(200, 48, 9, PU) + dot(226, 48, 9, '#fde047') + dot(252, 48, 9, '#86efac') + dot(200, 78, 9, '#fca5a5') + dot(226, 78, 9, '#93c5fd') + dot(252, 78, 9, '#fdba74') + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(big(142, 50, 'AUG GAA', OR, 28) + big(142, 98, 'UAA GGC', OR, 28) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(136, 50, 'TAC GGA CTT', BL, 26) + big(136, 98, 'ATG CCT GAA', OR, 26) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(big(66, 74, 'GAA', OR, 32) + go(108, 62, 148, 62, INK) + big(196, 74, 'GAG', OR, 32) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M24,84 H176', OR, 7) + ribo(96, 82) + tile(206, 48, 52, 26, '#ef4444') + big(334, 84, '?', RED, 54), 126);
  var figP4 = centred(path('M30,62 H230', OR, 8) + big(334, 84, '?', RED, 54), 11);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(chn(38, 62) + sep(144) + dot(200, 62, 32, '#fff') + path('M200,62 V40 M200,62 L216,70', INK, 5) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(46, 18, 54, 90, '#1e293b') + tile(52, 28, 42, 66, '#e0f2fe') + path('M60,44 H86 M60,58 H86 M60,72 H78', INK, 4) + sep(136) + kid(186, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(34, 32, 60, 66, '#b45309') + path('M46,48 H82 M46,64 H82', '#fff', 4) + go(108, 62, 146, 62, INK) + tile(164, 40, 44, 52, '#fff') + path('M174,56 H198 M174,72 H198', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(path('M40,38 Q56,96 118,80', INK, 26) + path('M40,38 Q56,96 118,80', '#fde047', 20) + sep(150) + man(200, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(dna(26, 76) + go(114, 62, 146, 62, INK) + path('M160,62 H240', OR, 8) + go(252, 62, 280, 62, INK) + chn(300, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-gene',
    version: 1,
    minutes: 45,
    summary: q('Gene là đoạn DNA mang công thức. Phiên mã chép nó thành RNA, dịch mã đọc từng bộ ba để ráp protein.', 'A gene is a stretch of DNA that carries a recipe. Transcription copies it into RNA; translation reads it codon by codon to build a protein.'),
    terms: [q('phiên mã', 'transcription'), q('dịch mã', 'translation'), q('mã di truyền', 'genetic code'), q('hệ gene', 'genome')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Phan Khắc Nghệ', verified: '2026-12-27', title: q('Bài 2, Sinh 12: Phiên mã, dịch mã', 'Grade 12 biology: transcription and translation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nbDrJxr533s' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Tổng hợp protein: phiên mã và dịch mã (tiếng Anh)', 'Protein Synthesis: Transcription and Translation (Updated)'), url: 'https://www.youtube.com/watch?v=oefAI2x2CQM' }
    ],
    steps: {
      hook: {
        scenario: q('Nhiều người bệnh tiểu đường tiêm insulin người mỗi ngày. Số insulin ấy phần lớn do vi khuẩn và nấm men trong bồn nuôi làm ra, sau khi được cài gene insulin của người.', 'Many people with diabetes inject human insulin each day. Most of it is made by bacteria and yeast in tanks, after they are given the human insulin gene.'),
        prompt: q('Sao vi khuẩn đọc được gene người?', 'How can bacteria read a human gene?'),
        figure: { svg: figHook, alt: q('Vi khuẩn mang gene và lọ thuốc.', 'A bacterium with a gene, and a vial.') },
        options: [
          { text: q('Mọi sinh vật dùng chung bảng mã', 'All living things use one code') },
          { text: q('Vi khuẩn học dần từ tế bào người', 'Bacteria learned it from human cells') },
          { text: q('Gene biến vi khuẩn thành tế bào người', 'The gene turns them into human cells') }
        ],
        answer: 2,
        reveal: q('Bộ ba GAA ở người là glutamic acid, ở vi khuẩn, cây lúa, con cá cũng vậy. Bảng mã gần như giống nhau ở mọi sinh vật, chỉ có vài ngoại lệ nhỏ. Vì thế ribosome của vi khuẩn cứ đọc là ra đúng chuỗi amino acid của insulin người.', 'GAA means glutamic acid in humans, and also in bacteria, rice and fish. The code is almost the same in all living things, with just a few small exceptions. So a bacterial ribosome reads the gene and makes the right chain for human insulin.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-gene/code-lab',
        tasks: [
          { id: 'b12ge-t1', auto: true, text: q('Mở Bộ ba nói gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the codon says. Get 4 cases right on the first guess.') },
          { id: 'b12ge-t2', auto: true, text: q('Mở Đang ở bước nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which step is it. Get 4 cases right on the first guess.') },
          { id: 'b12ge-t3', auto: false, text: q('Kể cho người nhà nghe đường đi từ gene tới protein, chỉ dùng ba vật trong bếp để làm mẫu. Làm xong thì đánh dấu.', 'Tell someone at home the way from gene to protein, with just three kitchen objects as models. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gene, RNA và bảng mã', 'Gene, RNA and the code'), items: [
              { svg: figGene, alt: q('Một đoạn trên sợi DNA dài.', 'One stretch on a long DNA.'), text: q('**Gene** là đoạn DNA mang thông tin để làm ra **RNA** hoặc **protein**.', 'A **gene** is a stretch of DNA with the information for making an **RNA** or a **protein**.') },
              { svg: figRna, alt: q('mRNA, tRNA, ribosome có rRNA.', 'mRNA, tRNA and a ribosome with rRNA.'), text: q('**RNA** một sợi, có **U** thay cho T. **mRNA** mang công thức, **tRNA** chở amino acid, **rRNA** làm nên ribosome.', '**RNA** has one strand and **U** instead of T. **mRNA** carries the recipe, **tRNA** brings amino acids, **rRNA** builds ribosomes.') },
              { svg: figCode, alt: q('AUG mở đầu, UAA kết thúc.', 'AUG starts, UAA stops.'), text: q('**Mã di truyền** đọc theo **bộ ba**. **AUG** mở đầu; **UAA, UAG, UGA** kết thúc.', 'The **genetic code** is read in **threes**. **AUG** starts; **UAA, UAG and UGA** stop.') }
          ] },
          { type: 'check', question: mc('b12ge-c1', 'explain',
            q('RNA có bốn chữ, còn protein có 20 loại amino acid. Vì sao mỗi “từ” phải dài ba chữ, hai chữ không đủ?', 'RNA has four letters, and proteins use 20 kinds of amino acid. Why must each “word” be three letters long, not two?'),
            [
              [q('Vì ribosome có ba chân nên mỗi lần bước ba chữ', 'A ribosome has three legs, so it steps by three'), q('Trước khi hỏi ribosome, con đếm số từ hai chữ thử xem.', 'Before the ribosome, try counting the two-letter words.')],
              [q('Vì hai chữ chỉ ghép được 16 từ, chưa đủ cho 20', 'Two letters can make just 16 words, and we need 20'), q('Ba chữ thì được 4 × 4 × 4 = 64 từ, dư dùng.', 'Three letters give 4 × 4 × 4 = 64 words, more than enough.'), true],
              [q('Vì ba chữ thì mRNA ngắn hơn là dùng hai chữ', 'With three letters the mRNA is shorter than with two'), q('Cùng số từ, từ ba chữ thì tổng dài hơn hay ngắn hơn?', 'For the same number of words, are longer words shorter in all?')],
              [q('Vì mỗi amino acid được làm từ đúng ba nguyên tử', 'Each amino acid is built from exactly three atoms'), q('Glycine, loại nhỏ nhất, có tới 10 nguyên tử.', 'Glycine, the smallest, already has 10 atoms.')]
            ],
            q('Dư từ nên nhiều bộ ba cùng chỉ một amino acid. Người ta gọi đó là tính thoái hoá của mã di truyền.', 'With words to spare, several codons stand for the same amino acid. This is called the degeneracy of the code.'),
            { svg: figC1, alt: q('Bốn chữ và các viên amino acid.', 'Four letters and amino acid beads.') }) },
          { type: 'chain', title: q('Từ gene tới protein', 'From gene to protein'), items: [
              { svg: figCopy, alt: q('Gene được chép thành RNA.', 'A gene is copied into RNA.'), text: q('**Phiên mã**: **RNA polymerase** dùng **một sợi** DNA làm khuôn để chép ra RNA.', '**Transcription**: **RNA polymerase** uses **one strand** of DNA as the template to make RNA.') },
              { svg: figCut, alt: q('Cắt intron, nối exon.', 'Cutting introns, joining exons.'), text: q('Ở người, RNA mới chép phải **cắt intron, nối exon** rồi mới ra khỏi nhân.', 'In humans, fresh RNA must have its **introns cut out and exons joined** before leaving the nucleus.') },
              { svg: figRead, alt: q('Ribosome đọc mRNA, ráp chuỗi.', 'A ribosome reads mRNA and builds a chain.'), text: q('**Dịch mã**: **ribosome** trượt trên mRNA, **tRNA** đem đúng amino acid tới cho từng bộ ba.', '**Translation**: a **ribosome** slides along the mRNA, and **tRNA** brings the right amino acid for each codon.') }
          ] },
          { type: 'check', question: mc('b12ge-c2', 'predict',
            q('Ribosome đọc mRNA này từ trái sang: AUG GAA UAA GGC. Nó làm ra chuỗi có mấy amino acid?', 'A ribosome reads this mRNA from the left: AUG GAA UAA GGC. How many amino acids will be in the chain?'),
            [
              [q('Bốn, vì có bốn bộ ba', 'Four, as there are four codons'), q('Bộ ba nào cũng gọi một amino acid sao?', 'Does every codon call for an amino acid?')],
              [q('Ba, vì AUG không được tính', 'Three, as AUG does not count'), q('AUG gọi amino acid nào?', 'Which amino acid does AUG call for?')],
              [q('Hai, vì gặp UAA thì dừng', 'Two, since UAA signals a stop'), q('AUG cho Met, GAA cho glutamic acid, rồi chuỗi rời ra.', 'AUG gives Met, GAA gives glutamic acid, then the chain is let go.'), true],
              [q('Một, vì chỉ đọc bộ ba đầu', 'One, as just the first is read'), q('Sau bộ ba mở đầu, ribosome có bước tiếp không?', 'After the start codon, does the ribosome move on?')]
            ],
            q('GGC nằm sau chỗ dừng nên không ai đọc tới. Mỗi mRNA thật đều có những đoạn đầu và cuối không được dịch như vậy.', 'GGC lies past the stop, so it is never read. Every real mRNA has such untranslated parts at both ends.'),
            { svg: figC2, alt: q('Một mRNA có bốn bộ ba.', 'An mRNA with four codons.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figGenome, alt: q('Đọc hệ gene bằng máy.', 'Reading a genome by machine.'), text: q('**Hệ gene** là toàn bộ DNA của một sinh vật. **Giải trình tự** nó giúp tìm bệnh và tìm họ hàng.', 'A **genome** is all the DNA of an organism. **Sequencing** it helps find diseases and relatives.') },
              { svg: figVac, alt: q('mRNA vaccine làm ra mẩu protein.', 'Vaccine mRNA makes a piece of protein.'), text: q('**Vaccine mRNA** đưa công thức một mẩu protein của virus. Tế bào làm ra nó để cơ thể **tập nhận mặt**.', 'An **mRNA vaccine** brings the recipe for a piece of virus protein. Cells make it so the body **learns to spot it**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một gene cho một protein. Ở người, cắt nối theo nhiều cách, nên một gene có thể cho nhiều protein khác nhau.', 'This lesson draws one gene for one protein. In humans, RNA can be cut and joined in several ways, so one gene may give several proteins.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('DNA, RNA rồi chuỗi amino acid.', 'DNA, then RNA, then an amino acid chain.') },
        keyPoints: [
          { svg: figCopy, alt: q('Phiên mã.', 'Transcription.'), text: q('Phiên mã: từ gene chép ra RNA, T đổi thành U.', 'Transcription copies a gene into RNA, with U for T.') },
          { svg: figRead, alt: q('Dịch mã.', 'Translation.'), text: q('Dịch mã: ribosome đọc từng bộ ba, ráp amino acid.', 'Translation: a ribosome reads codons and joins amino acids.') },
          { svg: figCode, alt: q('Bảng mã.', 'The code.'), text: q('AUG mở đầu; UAA, UAG, UGA kết thúc.', 'AUG starts; UAA, UAG and UGA stop.') }
        ],
        links: [
          { lesson: 'b12-dna', note: q('Phiên mã và tái bản đều dựa vào ghép cặp bổ sung.', 'Transcription and replication both rely on matching pairs.') },
          { lesson: 'c12-protein', note: q('Dịch mã ráp nên chính những chuỗi protein ấy.', 'Translation builds those very protein chains.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ge-p1', 'find-error',
            q('Khuôn DNA có 9 chữ: 3′-TAC GGA CTT-5′. Một bạn viết mRNA là 5′-ATG CCT GAA-3′. Bạn nhầm ở đâu?', 'The DNA template has 9 letters: 3′-TAC GGA CTT-5′. A classmate writes the mRNA as 5′-ATG CCT GAA-3′. Where is the slip?'),
            [
              [q('G phải ghép với A, không phải C', 'G must pair with A, not with C'), q('Con nhớ lại hai cặp chữ của DNA.', 'Recall the two letter pairs of DNA.')],
              [q('mRNA phải có hai sợi giống như DNA', 'mRNA must have two strands like DNA'), q('Khi phiên mã, mấy sợi DNA làm khuôn?', 'In transcription, how many DNA strands act as templates?')],
              [q('Bản chép phải ngắn hơn khuôn một nửa', 'The copy must be half as long'), q('Mỗi chữ của khuôn cho mấy chữ mới?', 'How many new letters does each template letter give?')],
              [q('RNA dùng chữ U chứ không có chữ T', 'RNA uses U and has no T'), q('Bản đúng là 5′-AUG CCU GAA-3′.', 'The right copy is 5′-AUG CCU GAA-3′.'), true]
            ],
            q('Một số virus như HIV làm ngược lại: chép RNA của mình thành DNA rồi cài vào tế bào. Đó là phiên mã ngược.', 'Some viruses, such as HIV, go backwards: they copy their RNA into DNA and slip it into the cell. That is reverse transcription.'),
            { svg: figP1, alt: q('Khuôn DNA và bản chép.', 'A DNA template and a copy.') }),
          mc('b12ge-p2', 'what-if',
            q('Trên mRNA, GAA và GAG đều chỉ glutamic acid. Một lỗi chép đổi GAA thành GAG. Protein làm ra sẽ thế nào?', 'On mRNA, GAA and GAG both stand for glutamic acid. A copying slip turns GAA into GAG. What about the protein?'),
            [
              [q('Ngắn lại vì dừng sớm', 'Shorter: it stops early'), q('GAG có phải bộ ba kết thúc không?', 'Is GAG a stop codon?')],
              [q('Sai từ chỗ ấy trở đi', 'Wrong from there on'), q('Số chữ có thêm hay bớt đi không?', 'Were any letters added or lost?')],
              [q('Y như lúc chưa có lỗi', 'Just as it was before'), q('Hai bộ ba khác nhau, cùng một amino acid.', 'Two codons, one and the same amino acid.'), true],
              [q('Dài thêm một mắt xích', 'One link longer'), q('Số bộ ba có tăng không?', 'Are there more codons now?')]
            ],
            q('Vì mã có dư, nhiều lỗi nhỏ trong DNA trôi qua mà không ai thấy gì. Nhưng cũng có lỗi một chữ gây bệnh nặng.', 'Because the code has spares, many small slips in DNA pass unnoticed. Yet some one-letter slips cause serious illness.'),
            { svg: figP2, alt: q('Một bộ ba bị đổi chữ cuối.', 'A codon whose last letter changed.') }),
          mc('b12ge-p3', 'explain',
            q('Một số thuốc kháng sinh chỉ bám vào ribosome của vi khuẩn. DNA của vi khuẩn vẫn nguyên. Vì sao vi khuẩn không lớn được nữa?', 'Some antibiotics just stick to bacterial ribosomes. The DNA is untouched. Why can the bacteria no longer grow?'),
            [
              [q('Vì thuốc làm mọi amino acid trong đó bay hơi hết', 'The drug makes all their amino acids evaporate'), q('Thuốc bám vào đâu, theo đề bài?', 'According to the question, where does the drug stick?')],
              [q('Vì ribosome kẹt thì không còn protein mới để dùng', 'With jammed ribosomes there are no new proteins'), q('Còn công thức mà không ai nấu.', 'The recipe is there, but nobody can cook.'), true],
              [q('Vì ribosome là chỗ vi khuẩn cất giữ toàn bộ gene', 'Ribosomes are where bacteria store all their genes'), q('Gene nằm ở phân tử nào?', 'In which molecule are the genes?')],
              [q('Vì thuốc bám nặng quá nên vi khuẩn không bơi nổi', 'The drug is so heavy that bacteria cannot swim'), q('Không bơi thì có lớn lên được không?', 'Can something grow without swimming?')]
            ],
            q('Ribosome của người có hình khác nên ít bị thuốc bám. Virus không có ribosome riêng, vì vậy loại thuốc này không chữa được cảm cúm.', 'Human ribosomes have a different shape, so the drug hardly sticks to them. Viruses have none of their own, so such drugs do not cure colds or flu.'),
            { svg: figP3, alt: q('Ribosome trên mRNA và viên thuốc.', 'A ribosome on mRNA and a pill.') }),
          {
            id: 'b12ge-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đoạn mRNA từ AUG tới hết bộ ba kết thúc dài 333 nucleotide. Chuỗi vừa làm ra có bao nhiêu amino acid, kể cả Met đầu?', 'From AUG to the end of the stop codon, an mRNA is 333 nucleotides long. How many amino acids are in the new chain, counting the first Met?'),
            figure: { svg: figP4, alt: q('Một sợi mRNA.', 'A strand of mRNA.') },
            answer: 110, tolerance: 0, unit: q('amino acid', 'amino acids'),
            commonErrors: [
              { value: 111, feedback: q('Bộ ba cuối có gọi amino acid không?', 'Does the last codon call for an amino acid?') },
              { value: 999, feedback: q('Mỗi amino acid cần ba chữ. Vậy nhân hay chia?', 'Each amino acid needs three letters. Multiply or divide?') }
            ],
            wrongFeedback: q('Đếm số bộ ba trước.', 'Count the codons first.'),
            hint: q('Rồi bỏ bộ ba kết thúc ra.', 'Then leave out the stop codon.'),
            explain: q('333 : 3 = 111 bộ ba. Bỏ bộ ba kết thúc: 111 − 1 = 110 amino acid.', '333 : 3 = 111 codons. Leave out the stop codon: 111 − 1 = 110 amino acids.')
          },
          {
            id: 'b12ge-p5', type: 'order', kind: 'predict',
            prompt: q('Từ gene tới protein trong tế bào người. Xếp các bước.', 'From gene to protein in a human cell. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('RNA polymerase chép gene thành RNA', 'RNA polymerase copies the gene into RNA') },
              { text: q('Cắt bỏ intron, nối các exon lại', 'Introns are cut out and exons joined') },
              { text: q('mRNA ra khỏi nhân, gặp ribosome', 'mRNA leaves the nucleus and meets a ribosome') },
              { text: q('Chuỗi amino acid gập thành protein', 'The amino acid chain folds into a protein') }
            ],
            wrongFeedback: q('Việc cắt nối làm trong nhân hay ngoài nhân?', 'Is the cutting and joining done inside the nucleus or outside?'),
            hint: q('Chép, cắt, ra ngoài, gập.', 'Copy, cut, leave, fold.'),
            explain: q('Vi khuẩn không có nhân, nên ribosome bám vào đọc ngay khi mRNA còn đang được chép. Ở người thì hai việc tách riêng.', 'Bacteria have no nucleus, so ribosomes start reading while the mRNA is still being copied. In humans the two jobs are kept apart.')
          },
          mc('b12ge-p6', 'compute',
            q('Một ribosome nối được 5 amino acid mỗi giây. Chuỗi 600 amino acid cần bao lâu?', 'A ribosome joins 5 amino acids each second. How long does a chain of 600 amino acids take?'),
            [
              [q('2 phút', '2 minutes'), q('600 : 5 = 120 giây, tức 2 phút.', '600 : 5 = 120 seconds, which is 2 minutes.'), true],
              [q('1 phút 20 giây', '1 minute 20 seconds'), q('120 giây đổi ra phút, chia cho 100 hay cho 60?', 'To turn 120 seconds into minutes, divide by 100 or by 60?')],
              [q('50 phút', '50 minutes'), q('Con nhân hay chia? Làm nhanh hơn thì tốn nhiều giờ hơn sao?', 'Did you multiply? Does faster work take longer?')],
              [q('10 phút', '10 minutes'), q('Đó là khi mỗi giây chỉ nối một amino acid.', 'That would be one amino acid a second.')]
            ],
            q('Một mRNA có cả chục ribosome cùng chạy, nên chỉ vài phút tế bào đã có hàng chục protein giống nhau.', 'A dozen or so ribosomes run along one mRNA together, so within minutes the cell has dozens of the same protein.'),
            { svg: figP6, alt: q('Chuỗi amino acid và đồng hồ.', 'An amino acid chain and a clock.') })
        ]
      },
      apply: {
        intro: q('Tin nhắn trong nhóm họ hàng, trang sách chép tay, và trái chuối.', 'A message in the family chat, a copied page, and a banana.'),
        questions: [
          mc('b12ge-a1', 'real-world',
            q('Nhóm chat họ hàng có tin: “Vaccine mRNA chui vào nhân, sửa DNA của mình. Chia sẻ gấp!” Con làm gì?', 'The family chat has a message: “mRNA vaccines enter the nucleus and rewrite our DNA. Share now!” What do you do?'),
            [
              [q('Không chuyển tiếp, tìm nguồn y tế rồi nói lại nhẹ nhàng', 'Do not forward it, check a health source and reply kindly'), q('mRNA ở ngoài nhân, dùng xong vài ngày là bị cắt nhỏ.', 'mRNA stays outside the nucleus and is cut up within days.'), true],
              [q('Chuyển tiếp ngay cho mọi người, lỡ đúng thì còn kịp tránh', 'Forward it to everybody at once, just in case it is true'), q('Lỡ sai thì ai chịu thiệt?', 'And if it is wrong, who gets hurt?')],
              [q('Tin luôn, vì tin này đã có hơn mười nghìn lượt chia sẻ rồi', 'Believe it, since it has over ten thousand shares by now'), q('Nhiều người chia sẻ có làm một câu thành đúng không?', 'Do many shares make a statement true?')],
              [q('Viết ngay một tin mắng người gửi trước mặt cả nhà cho chừa', 'Tell the sender off in front of everyone to teach a lesson'), q('Bị mắng thì người ta có muốn nghe con giải thích không?', 'Once told off, will they want to hear you explain?')]
            ],
            q('Vaccine nào cũng có thể gây đau tay, sốt nhẹ, và hiếm khi có phản ứng nặng. Thắc mắc của riêng mình thì hỏi bác sĩ tiêm chủng.', 'Any vaccine can cause a sore arm or mild fever, and in rare cases a serious reaction. Take your own questions to the vaccinating doctor.'),
            { svg: figA1, alt: q('Điện thoại có tin nhắn và em nhỏ.', 'A phone with a message, and a child.') }),
          mc('b12ge-a2', 'connect',
            q('Cuốn sách nấu ăn quý không được mang ra khỏi thư viện. Con chép tay một trang rồi đem về bếp nấu. Giống ý nào trong bài?', 'A precious cookbook may not leave the library. You copy one page by hand and take it to the kitchen. Which idea here is like that?'),
            [
              [q('Ba bộ ba báo kết thúc', 'Three codons mean stop'), q('Trong ví dụ có dấu hiệu dừng nào không?', 'Is there any stop sign in the example?')],
              [q('tRNA chở amino acid tới', 'tRNA brings amino acids'), q('Con mang nguyên liệu hay mang công thức?', 'Are you carrying ingredients or a recipe?')],
              [q('Một amino acid có nhiều bộ ba', 'One amino acid, many codons'), q('Ví dụ có nói hai cách viết cùng một món không?', 'Does the example show two ways to write one dish?')],
              [q('mRNA mang bản chép ra khỏi nhân', 'mRNA takes a copy out of the nucleus'), q('DNA ở lại trong nhân, bản chép đi ra ribosome.', 'DNA stays in the nucleus; the copy goes to a ribosome.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trang giấy con chép giữ được nhiều năm, còn mRNA thường chỉ dùng vài phút tới vài ngày rồi bị cắt nhỏ.', 'The picture breaks at one point: your copied page lasts for years, while mRNA is mostly used for minutes to days and then cut up.'),
            { svg: figA2, alt: q('Cuốn sách và một trang chép.', 'A book and one copied page.') }),
          {
            id: 'b12ge-a3', type: 'open', kind: 'explain',
            prompt: q('Anh họ đọc trên mạng: “Người giống chuối tới một nửa gene. Vậy em là nửa trái chuối!” Con trả lời anh thế nào?', 'Your cousin read online: “Humans share half their genes with bananas. So you are half a banana!” What do you answer?'),
            figure: { svg: figA3, alt: q('Trái chuối và anh họ.', 'A banana and a cousin.') },
            points: [
              q('Gene giống là gene lo việc chung: thở, chép DNA, làm protein.', 'Shared genes do shared jobs: respiring, copying DNA, making protein.'),
              q('“Giống” là tương tự nhau, không phải y hệt từng chữ.', '“Shared” means similar, not the same letter by letter.'),
              q('Người và chuối có chung tổ tiên từ rất xa xưa.', 'Humans and bananas have a common ancestor from long, long ago.')
            ],
            model: q('Anh ơi, tế bào nào cũng phải lấy năng lượng, chép DNA, làm protein, nên người với chuối có nhiều gene lo mấy việc đó giống nhau. Giống là tương tự, không phải y hệt. Mình với chuối có chung tổ tiên từ hơn một tỉ năm trước. Em là người trọn vẹn, chỉ là bà con rất xa của chuối.', 'Every cell must get energy, copy DNA and make protein, so people and bananas have many similar genes for those jobs. Similar, not identical. We had a common ancestor over a billion years ago. I am fully human, just a very distant cousin of the banana.'),
            explain: q('Con số “một nửa” tuỳ cách người ta so. Gặp một con số lạ, hãy hỏi: họ đếm cái gì?', 'The figure “half” depends on how the comparison is done. When you meet a surprising number, ask: what did they count?')
          }
        ],
        mission: q('Xâu một mRNA bằng hạt bốn màu: AUG, thêm bốn bộ ba tuỳ con, rồi UAA. Đố người nhà: chuỗi có mấy amino acid?', 'String an mRNA from beads of four colours: AUG, any four codons you like, then UAA. Ask your family: how many amino acids are in the chain?')
      },
      review: {
        cards: [
          { id: 'b12ge-r1', front: q('Gene là gì?', 'What is a gene?'), back: q('Đoạn DNA mang thông tin làm ra RNA hoặc protein.', 'A stretch of DNA with the information for an RNA or a protein.') },
          { id: 'b12ge-r2', front: q('Ba bộ ba kết thúc là gì?', 'What are the three stop codons?'), back: q('UAA, UAG, UGA.', 'UAA, UAG and UGA.') },
          { id: 'b12ge-r3', front: q('Phiên mã làm ra gì?', 'What does transcription make?'), back: q('RNA.', 'RNA.') },
          { id: 'b12ge-r4', front: q('tRNA làm việc gì?', 'What does tRNA do?'), back: q('Chở amino acid tới đúng bộ ba.', 'It brings an amino acid to its codon.') },
          { id: 'b12ge-r5', front: q('Vì sao vi khuẩn làm được insulin người?', 'Why can bacteria make human insulin?'), back: q('Vì bảng mã gần như chung cho mọi sinh vật.', 'Because the code is nearly the same in all living things.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
