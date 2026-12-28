/* Lesson: p10-uncertainty — Sai số phép đo và cách ghi kết quả (Vật lí 10, Bài 3). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-uncertainty/error-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', SL = '#cbd5e1', YE = '#fde047';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function no(x, y) { return path('M' + (x - 11) + ',' + (y - 11) + ' L' + (x + 11) + ',' + (y + 11) + ' M' + (x + 11) + ',' + (y - 11) + ' L' + (x - 11) + ',' + (y + 11), RD, 7); }
  function ruler(x, y, w) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="30" rx="3" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>', i; for (i = x + 12; i < x + w - 6; i += 12) s += path('M' + i + ',' + (y + 2) + ' v0 V' + (y + ((i - x) % 36 === 0 ? 18 : 11)), INK, 2.5).replace(' v0', ''); return s; }
  function watch(x, y, r) { return '<rect x="' + (x - 5) + '" y="' + (y - r - 11) + '" width="10" height="10" fill="' + INK + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + y + ' L' + (x + r * 0.45) + ',' + (y - r * 0.5), RD, 4); }
  function scale(x) { return '<rect x="' + (x - 34) + '" y="54" width="68" height="8" rx="3" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 24) + ',64 H' + (x + 24) + ' L' + (x + 32) + ',104 H' + (x - 32) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="84" r="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',84 L' + (x + 6) + ',77', RD, 4); }
  function target(x, y, pts) { return '<circle cx="' + x + '" cy="' + y + '" r="40" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="25" fill="#fecaca" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + x + '" cy="' + y + '" r="9" fill="#ef4444"/>' + dots(pts, '#1d4ed8'); }
  function swim(x, y, c) { return dot(x + 26, y, 9, c) + path('M' + (x + 16) + ',' + (y + 2) + ' H' + (x - 12), c, 7); }
  function pend(x) { return path('M' + (x - 26) + ',24 H' + (x + 26), INK, 6) + path('M' + x + ',26 L' + (x + 20) + ',80', INK, 3) + dot(x + 22, 88, 11, '#a78bfa'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M40,28 H146 M40,62 H146 M40,96 H146', BL, 4) + swim(66, 45, '#fca5a5') + swim(66, 79, '#fcd34d') + path('M118,30 V94', INK, 5) + sep(160) + watch(194, 66, 24) + sep(228) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTool = card(ruler(40, 58, 170) + path('M52,46 V28 M64,46 V28', RD, 4) + sep(228) + big(276, 80, '±', INK, 46), 126);
  var figRandom = card(watch(70, 66, 24) + sep(110) + path('M128,92 H258', INK, 5) + path('M192,80 V104', GN, 7) + dots([[146, 62], [178, 44], [208, 62], [240, 46]], BL) + sep(276) + tick(312, 62), 126);
  var figSystem = card(scale(82) + sep(132) + path('M148,92 H268', INK, 5) + path('M178,80 V104', GN, 7) + dots([[232, 64], [246, 48], [250, 70], [236, 34]], BL) + sep(284) + no(318, 62), 126);

  /* learning part 2 */
  var figWrite = card(path('M44,84 H176', INK, 5) + path('M82,64 V52 H138 V64', RD, 5) + dot(110, 84, 10, GN) + sep(196) + big(264, 78, '52±1', INK, 38), 126);
  var figRel = centred(ruler(44, 58, 48) + path('M80,46 H92', RD, 7) + sep(110) + ruler(126, 58, 176) + path('M290,46 H302', RD, 7), 26);
  var figCombine = card(big(72, 78, 'A+B', INK, 30) + go(110, 66, 132, 66, INK) + big(168, 80, '±', BL, 42) + sep(196) + big(246, 78, 'A×B', INK, 30) + go(284, 66, 306, 66, INK) + big(342, 78, '%', RD, 32), 126);

  /* where you meet it */
  var figShop = card(scale(82) + sep(132) + '<rect x="152" y="38" width="54" height="50" rx="6" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + tick(178, 62) + sep(226) + balls([[262, 88], [284, 88], [273, 70]], '#fb923c', 12), 126);
  var figBody = card(man(66) + thermo(110, 58) + sep(136) + dots([[158, 44], [158, 66], [158, 88]], BL) + go(176, 66, 200, 66, INK) + dot(222, 66, 13, GN) + sep(248) + tick(284, 62), 126);

  /* questions */
  var figC1 = card(scale(82) + sep(132) + dots([[156, 40], [176, 40], [196, 40], [156, 62], [176, 62], [196, 62], [156, 84], [176, 84], [196, 84]], BL) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(pend(76) + sep(122) + watch(156, 66, 24) + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ruler(40, 58, 110) + sep(164) + path('M180,84 H234 M180,64 H234 M180,44 H234', INK, 4) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M44,56 L56,66 L44,76 L56,90', RD, 4) + ruler(62, 58, 110) + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M42,84 H72', RD, 8) + sep(88) + path('M104,84 Q140,34 176,84 Q206,110 236,64', RD, 8) + sep(254) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(scale(82) + '<rect x="62" y="24" width="40" height="28" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + sep(132) + big(166, 78, '±', INK, 42) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<rect x="40" y="54" width="46" height="22" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/><rect x="88" y="54" width="46" height="22" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/><rect x="136" y="54" width="46" height="22" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/><rect x="184" y="54" width="46" height="22" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(scale(82) + sep(132) + '<rect x="150" y="50" width="34" height="54" rx="6" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><rect x="159" y="34" width="16" height="16" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(target(86, 64, [[60, 44], [66, 56], [54, 58]]) + sep(144) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<rect x="42" y="36" width="106" height="56" rx="8" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/>' + dots([[64, 64], [84, 64], [104, 64], [124, 64]], '#166534') + sep(166) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(target(86, 64, [[74, 52], [98, 58], [84, 78]]) + sep(144) + ruler(160, 58, 100) + sep(276) + big(316, 80, '±', INK, 44), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-uncertainty',
    version: 1,
    minutes: 45,
    summary: q('Phép đo nào cũng có sai số. Lệch lúc thừa lúc thiếu thì đo nhiều lần lấy trung bình; lệch đều một phía thì sửa dụng cụ. Viết kết quả kèm ±.', 'Every measurement has an error. Average out random ones; fix the tool for constant ones. Write the result with ±.'),
    terms: [q('sai số hệ thống', 'systematic error'), q('sai số ngẫu nhiên', 'random error'), q('sai số tuyệt đối', 'absolute error'), q('sai số tỉ đối', 'relative error')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 10, Bài 3: Sai số trong phép đo, ghi kết quả đo', 'Grade 10 physics: errors in measurement (Vietnamese)'), url: 'https://www.youtube.com/watch?v=U5cI8oVBifI' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Độ đúng và độ chụm khác nhau thế nào? (tiếng Anh)', 'What’s the difference between accuracy and precision?'), url: 'https://www.youtube.com/watch?v=hRAFPdDppzs' }
    ],
    steps: {
      hook: {
        scenario: q('Olympic 1972, hai người bơi về đích chỉ cách nhau hai phần nghìn giây. Người ta trao vàng cho người nhanh hơn. Sau đó môn bơi bỏ luôn việc đo tới phần nghìn giây.', 'At the 1972 Olympics two swimmers finished two thousandths of a second apart. Gold went to the faster. After that, swimming gave up timing to the thousandth.'),
        prompt: q('Vì sao lại bỏ?', 'Why give it up?'),
        figure: { svg: figHook, alt: q('Hai người bơi sát nhau và đồng hồ.', 'Two swimmers side by side and a stopwatch.') },
        options: [
          { text: q('Làn bơi không dài bằng nhau tới mức ấy', 'Lanes are not equal to that degree') },
          { text: q('Không đồng hồ nào đo nổi', 'No clock can measure it') },
          { text: q('Khán giả đọc số không kịp', 'Spectators cannot read so fast') }
        ],
        answer: 2,
        reveal: q('Trong hai phần nghìn giây, người bơi chỉ đi được vài milimét. Mà hai làn bơi của cùng một bể có thể dài ngắn khác nhau hơn thế. Đồng hồ thì đo được, nhưng cái bể không đủ đều để con số ấy có nghĩa. Nay về cùng phần trăm giây thì hai người cùng nhận huy chương.', 'In two thousandths of a second a swimmer moves just a few millimetres. Two lanes of one pool can differ by more than that. The clock can do it, but the pool is not even enough for the figure to mean anything. Now a tie to the hundredth gives both a medal.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-uncertainty/error-lab',
        tasks: [
          { id: 'p10un-t1', auto: true, text: q('Mở Lệch kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What sort of error. Get 4 cases right on the first guess.') },
          { id: 'p10un-t2', auto: true, text: q('Mở Bên nào đúng hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is closer. Get 4 cases right on the first guess.') },
          { id: 'p10un-t3', auto: false, text: q('Nhờ ba người trong nhà lần lượt đo chiều dài bàn ăn, không nói số cho nhau. Ba số có giống nhau không? Làm xong thì đánh dấu.', 'Ask three people at home to measure the dinner table without telling each other. Are the three numbers the same? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đo là lúc nào cũng lệch một chút', 'Measuring is always a little off'), items: [
              { svg: figTool, alt: q('Cái thước với hai vạch sát nhau.', 'A ruler with two neighbouring marks.'), text: q('**Sai số dụng cụ**: thường lấy bằng **một** hoặc **nửa vạch nhỏ nhất** của dụng cụ.', '**Instrument error**: usually taken as **one** or **half of the smallest mark** on the tool.') },
              { svg: figRandom, alt: q('Các chấm nằm hai bên vạch xanh.', 'Dots on both sides of the green mark.'), text: q('**Sai số ngẫu nhiên**: lúc thừa, lúc thiếu. **Đo nhiều lần, lấy trung bình** thì bớt đi.', '**Random error**: now over, now under. **Repeat and average** to shrink it.') },
              { svg: figSystem, alt: q('Cân lệch, các chấm dồn một bên.', 'An uneven scale; dots all on one side.'), text: q('**Sai số hệ thống**: lần nào cũng lệch **một phía**. Phải **chỉnh dụng cụ** hay đổi cách đo.', '**Systematic error**: always off to **one side**. **Adjust the tool** or change the method.') }
          ] },
          { type: 'check', question: mc('p10un-c1', 'explain',
            q('Cái cân lúc nào cũng chỉ thừa 200 g. Cân túi gạo mười lần rồi lấy trung bình, kết quả vẫn sai. Vì sao?', 'A scale always reads 200 g too much. Weigh a rice bag ten times and average, and it is still wrong. Why?'),
            [
              [q('Vì mười lần là quá ít, phải cân tới một nghìn lần', 'Ten times is too few; it takes a full thousand'), q('Cân nghìn lần thì mỗi lần có hết thừa không?', 'Would any of a thousand readings stop being too big?')],
              [q('Vì lần nào cũng thừa như nhau nên không bù trừ được', 'Each reading is over by as much, so nothing cancels'), q('Phải chỉnh cân, đo thêm không cứu được.', 'Fix the scale; more readings cannot help.'), true],
              [q('Vì lấy trung bình chỉ đúng với chiều dài thôi', 'Averages work for lengths and nothing else'), q('Điểm trung bình môn có phải là chiều dài không?', 'Is a grade average a length?')],
              [q('Vì gạo tự nặng thêm sau mỗi lần được nhấc lên', 'The rice grows heavier each time it is picked up'), q('Nhấc lên đặt xuống thì gạo thêm vào từ đâu?', 'Where would the extra rice come from?')]
            ],
            q('Trung bình chỉ trị được kiểu lệch lúc thừa lúc thiếu. Lệch đều một phía thì phải tìm ra và sửa dụng cụ.', 'Averaging just cures errors that are now over, now under. A constant shift must be found and the tool put right.'),
            { svg: figC1, alt: q('Cái cân và chín lần đo.', 'A scale and nine readings.') }) },
          { type: 'chain', title: q('Viết sao cho thật', 'Write it honestly'), items: [
              { svg: figWrite, alt: q('Khoảng quanh số 52.', 'A span around 52.'), text: q('**52 ± 1 cm** nghĩa là giá trị thật nằm đâu đó từ **51 tới 53**. Số 1 là **sai số tuyệt đối**.', '**52 ± 1 cm** means the true value lies between **51 and 53**. The 1 is the **absolute error**.') },
              { svg: figRel, alt: q('Cùng một đoạn đỏ trên thước ngắn và thước dài.', 'The same red bit on a short and a long ruler.'), text: q('**Sai số tỉ đối** = sai số tuyệt đối **chia** số đo. Càng nhỏ, phép đo càng **chính xác**.', '**Relative error** = absolute error **over** the value. The smaller, the more **precise**.') },
              { svg: figCombine, alt: q('Cộng thì dùng dấu ±, nhân thì dùng phần trăm.', 'Adding uses ±, multiplying uses per cent.'), text: q('**Cộng, trừ**: cộng các sai số **tuyệt đối**. **Nhân, chia**: cộng các sai số **tỉ đối**.', '**Add or subtract**: add **absolute** errors. **Multiply or divide**: add **relative** errors.') }
          ] },
          { type: 'check', question: mc('p10un-c2', 'predict',
            q('Tay bấm đồng hồ lệch chừng 0,2 s. Muốn biết một lần đung đưa của con lắc mất bao lâu thì đo cách nào đúng hơn?', 'Your thumb is off by about 0.2 s. You want the time of one swing of a pendulum. Which way is better?'),
            [
              [q('Đo đúng một lần đung đưa, bấm thật nhanh', 'Time a single swing and press very fast'), q('Bấm nhanh thì có hết lệch không?', 'Does pressing fast remove the error?')],
              [q('Nhìn bằng mắt rồi đoán, khỏi cần đồng hồ', 'Watch it and guess, with no stopwatch at all'), q('Mắt đoán lệch ít hơn hay nhiều hơn tay bấm?', 'Is a guess closer than a stopwatch?')],
              [q('Đo 20 lần đung đưa liền nhau rồi chia cho 20', 'Time 20 swings in a row, then divide by 20'), q('Chỗ lệch của tay cũng bị chia cho 20.', 'The thumb’s error is divided by 20 too.'), true],
              [q('Đo 20 lần rồi nhân kết quả đó với 20', 'Time 20 swings, then multiply that by 20'), q('Một lần phải ngắn hơn hay dài hơn cả 20 lần?', 'Is one swing shorter or longer than 20?')]
            ],
            q('Đo gộp thật nhiều rồi chia ra là mẹo rất hay. Đo bề dày một tờ giấy hay khối lượng một hạt gạo cũng làm vậy.', 'Measuring many at once and dividing is a fine trick. It works for the thickness of paper or the mass of a rice grain.'),
            { svg: figC2, alt: q('Con lắc và đồng hồ bấm giây.', 'A pendulum and a stopwatch.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figShop, alt: q('Cái cân, con tem xanh, mấy quả cam.', 'A scale, a green sticker, oranges.'), text: q('Cân chợ, cột xăng, đồng hồ điện phải được **kiểm định** định kì để không lệch một phía.', 'Market scales, petrol pumps and power meters are **inspected** regularly so none leans one way.') },
              { svg: figBody, alt: q('Người, nhiệt kế, ba lần đo thành một số.', 'A person, a thermometer, three readings made one.'), text: q('Đo huyết áp thì ngồi nghỉ rồi **đo vài lần**, vì mỗi lần mỗi khác.', 'For blood pressure, rest first and **take a few readings**, as each one differs.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đây là cách cộng sai số đơn giản, luôn tính trường hợp xấu nhất. Nhà khoa học còn có cách tính sát hơn.', 'This simple way of adding errors assumes the worst case. Scientists also have finer methods.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tấm bia, cái thước và dấu cộng trừ.', 'A target, a ruler and a plus-minus sign.') },
        keyPoints: [
          { svg: figRandom, alt: q('Lệch lung tung.', 'Scattered.'), text: q('Đo nhiều lần, lấy trung bình.', 'Repeat and average.') },
          { svg: figSystem, alt: q('Lệch một phía.', 'One-sided.'), text: q('Sửa dụng cụ, đo thêm không giúp.', 'Fix the tool; repeating will not help.') },
          { svg: figRel, alt: q('So với cả số đo.', 'Set against the value.'), text: q('Sai số tỉ đối cho biết phép đo tốt hay không.', 'Relative error tells how good a reading is.') }
        ],
        links: [
          { lesson: 'p7-methods', note: q('Lớp 7 con đã tập đo và ghi số liệu, nay biết số ấy tin được tới đâu.', 'In grade 7 you learned to measure and record; now see how far to trust the figures.') }
        ]
      },
      practice: {
        questions: [
          mc('p10un-p1', 'find-error',
            q('Bạn đo dây bằng thước có vạch milimét, chia bảy rồi ghi: “Mỗi đoạn dài 14,2857143 cm.” Bạn nhầm ở đâu?', 'A classmate measures string with a millimetre ruler, divides by seven and writes: “Each piece is 14.2857143 cm.” Where is the slip?'),
            [
              [q('Không được chia một sợi dây cho số bảy', 'String must not be divided by seven'), q('Bảy bạn chia nhau một sợi dây có được không?', 'Can seven friends share a piece of string?')],
              [q('Phải ghi thêm nhiều số lẻ nữa mới đủ', 'Even more decimals are needed there'), q('Thước ấy thấy được tới vạch nào?', 'What is the finest mark on that ruler?')],
              [q('Thước milimét không dùng để đo dây', 'A millimetre ruler cannot measure string'), q('Kéo thẳng dây ra thì đo được không?', 'What if you pull the string straight?')],
              [q('Ghi nhiều số lẻ hơn mức thước đo được', 'More decimals than that ruler can see'), q('Thước chỉ tin được tới khoảng một milimét.', 'The ruler is good to about one millimetre.'), true]
            ],
            q('Máy tính cho ra bao nhiêu số lẻ cũng được, nhưng nó không biết thước của con. Ở đây ghi 14,3 cm là hợp lí.', 'A calculator gives as many decimals as you like, but it knows nothing of your ruler. Here 14.3 cm is sensible.'),
            { svg: figP1, alt: q('Cái thước và mấy dòng ghi.', 'A ruler and some written lines.') }),
          mc('p10un-p2', 'what-if',
            q('Thước gỗ bị gãy mất đúng 1 cm ở đầu. Nếu con vẫn đặt đầu gãy sát mép bàn rồi đọc số thì kết quả ra sao?', 'A wooden ruler has lost exactly 1 cm at its end. What if you still put the broken end at the table edge and read off?'),
            [
              [q('Lần nào cũng nhỏ hơn thật 1 cm', 'Always 1 cm less than the truth'), q('Ngay mép bàn, thước chỉ số mấy?', 'What does the ruler read right at the edge?')],
              [q('Lúc lớn hơn, lúc nhỏ hơn', 'Now too big, now too small'), q('Chỗ gãy có thay đổi giữa các lần đo không?', 'Does the break change between readings?')],
              [q('Lần nào cũng lớn hơn thật 1 cm', 'Always 1 cm more than the truth'), q('Đầu gãy ứng với vạch số một, không phải số không.', 'The broken end is at mark one, not zero.'), true],
              [q('Vẫn đúng như thước lành', 'Just as good as a whole ruler'), q('Thước lành bắt đầu từ vạch nào?', 'At which mark does a whole ruler start?')]
            ],
            q('Vẫn dùng được thước ấy: đặt mép bàn vào vạch số một rồi lấy số đọc trừ đi một.', 'That ruler still works: line the edge up with mark one, then take one off the reading.'),
            { svg: figP2, alt: q('Đầu thước bị gãy.', 'A ruler with a broken end.') }),
          mc('p10un-p3', 'explain',
            q('Đo đường từ Hà Nội vào Huế lệch 1 km thì rất giỏi. Đo đường từ nhà tới trường lệch 1 km thì hỏng. Vì sao?', 'Measure the road from Ha Noi to Hue to within 1 km and that is superb. Be 1 km off on the way to school and it is useless. Why?'),
            [
              [q('Vì đường vào Huế đẹp hơn nên người ta dễ bỏ qua', 'The road to Hue is prettier, so people forgive it'), q('Đường đẹp có làm số đo đúng hơn không?', 'Does a pretty road make a reading truer?')],
              [q('Vì phải so chỗ lệch với cả quãng đường cần đo', 'The error must be set against the whole distance'), q('Một trên mấy trăm thì nhỏ, một trên hai thì lớn.', 'One in hundreds is tiny; one in two is huge.'), true],
              [q('Vì cây số ở miền Trung ngắn hơn cây số ở nhà', 'A kilometre in central Viet Nam is shorter than here'), q('Một cây số có thay đổi theo vùng không?', 'Does a kilometre change from place to place?')],
              [q('Vì đường tới trường thì không ai được phép đo cả', 'Nobody is ever allowed to measure the way to school'), q('Con đếm bước tới trường có ai cấm không?', 'Would anyone stop you counting your steps?')]
            ],
            q('Người ta gọi đó là sai số tỉ đối: phần lệch chia cho số đo, thường viết bằng phần trăm.', 'This is the relative error: the error divided by the value, usually as a percentage.'),
            { svg: figP3, alt: q('Quãng đường ngắn, quãng đường dài.', 'A short road and a long one.') }),
          {
            id: 'p10un-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cân gói bột được 400 g, sai số 28 g. Sai số tỉ đối là bao nhiêu phần trăm?', 'A bag of flour weighs 400 g with an error of 28 g. What is the relative error in per cent?'),
            figure: { svg: figP4, alt: q('Gói bột trên cân.', 'A bag of flour on a scale.') },
            answer: 7, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 28, feedback: q('Đó là sai số tính bằng gam. So với cả gói thì sao?', 'That is the error in grams. How does it compare with the bag?') },
              { value: 372, feedback: q('Con đang trừ. Muốn biết phần trăm thì làm phép gì?', 'You subtracted. What gives a percentage?') }
            ],
            wrongFeedback: q('28 là mấy phần của 400?', 'What part of 400 is 28?'),
            hint: q('28 chia 400, nhân 100.', '28 divided by 400, times 100.'),
            explain: q('28 : 400 = 0,07, tức 7%. Làm bánh thì ổn, pha thuốc thì không được.', '28 : 400 = 0.07, that is 7%. Fine for a cake, not for medicine.')
          },
          {
            id: 'p10un-p5', type: 'order', kind: 'predict',
            prompt: q('Con đo đường kính một viên bi cho thật đúng. Xếp các bước.', 'You want the width of a marble as truly as you can. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Xem dụng cụ có chỉ số không chưa', 'Check that the tool reads zero') },
              { text: q('Đo vài lần ở các phía khác nhau', 'Measure a few times on different sides') },
              { text: q('Cộng lại, chia ra lấy trung bình', 'Add up and divide for the average') },
              { text: q('Viết số trung bình kèm ± sai số', 'Write the average with its ± error') }
            ],
            wrongFeedback: q('Chưa đo xong thì lấy gì tính trung bình?', 'What is there to average before measuring?'),
            hint: q('Chỉnh, đo, tính, viết.', 'Zero, measure, average, write.'),
            explain: q('Xoay viên bi đo nhiều phía vì chẳng viên nào tròn hẳn. Ghi số ngay sau mỗi lần đo, đừng để nhớ lại sau.', 'Turn the marble, as none is perfectly round. Note each reading at once; never trust it to memory.')
          },
          mc('p10un-p6', 'compute',
            q('Nối 4 đoạn ống, mỗi đoạn dài 150 ± 2 cm. Cả đường ống dài nhất có thể là bao nhiêu cm?', 'Join 4 pipes, each 150 ± 2 cm long. What is the greatest possible length of the whole, in cm?'),
            [
              [q('608', '608'), q('Mỗi đoạn dài nhất 152, bốn đoạn là 608.', 'Each is at most 152, and four make 608.'), true],
              [q('602', '602'), q('Con mới cho một đoạn bị lệch. Có mấy đoạn?', 'You let just one pipe be off. How many are there?')],
              [q('592', '592'), q('Đó là khi mọi đoạn đều ngắn nhất.', 'That is when every pipe is at its shortest.')],
              [q('600', '600'), q('Đó là khi không đoạn nào lệch.', 'That is with no pipe off at all.')]
            ],
            q('Viết gọn là 600 ± 8 cm. Khi cộng các số đo, các sai số cũng cộng lại, nên thợ luôn mua dư một chút.', 'In short, 600 ± 8 cm. When readings add, their errors add too, so builders always buy a little extra.'),
            { svg: figP6, alt: q('Bốn đoạn ống nối nhau.', 'Four pipes joined.') })
        ]
      },
      apply: {
        intro: q('Túi cam thiếu cân, ba mũi tên, và cái cân điện tử.', 'Oranges that weigh short, three arrows, and a digital scale.'),
        questions: [
          mc('p10un-a1', 'real-world',
            q('Mẹ mua 2 kg cam, về cân ở nhà chỉ thấy 1,8 kg. Mẹ định ra chợ mắng người bán. Con làm gì trước?', 'Mum buys 2 kg of oranges, and the home scale shows just 1.8 kg. She is about to scold the seller. What do you do first?'),
            [
              [q('Cân thử một chai nước đầy 1 lít xem cân nhà có đúng không', 'Weigh a full 1 litre water bottle to test the home scale'), q('Nước ấy nặng khoảng 1 kg, vỏ chai thêm chút xíu.', 'That water is about 1 kg, plus a little for the bottle.'), true],
              [q('Cân lại túi cam mười lần trên cái cân ấy rồi lấy trung bình', 'Weigh the oranges ten times on that scale and take the average'), q('Nếu cân nhà bị lệch thì mười lần có hết lệch không?', 'If the home scale is off, do ten readings cure it?')],
              [q('Tin ngay cân nhà, vì đồ nhà mình thì chắc chắn phải đúng rồi', 'Trust the home scale at once, since our own things must be right'), q('Cân nhà mình đã kiểm tra lần nào chưa?', 'Has the home scale ever been tested?')],
              [q('Lấy trung bình hai cái cân, coi như là 1,9 kg cho hoà cả làng', 'Take the mean of the two scales, 1.9 kg, and keep the peace'), q('Nếu một cái cân hỏng thì trộn vào có đúng hơn không?', 'If one scale is broken, does mixing it in help?')]
            ],
            q('Nhiều chợ có cân đối chứng để khách cân lại. Cân của người bán phải có tem kiểm định còn hạn.', 'Many markets have a check scale for shoppers. A seller’s scale must carry a valid inspection sticker.'),
            { svg: figA1, alt: q('Cái cân và chai nước.', 'A scale and a bottle of water.') }),
          mc('p10un-a2', 'connect',
            q('Ba mũi tên cắm sát nhau, nhưng cả ba đều lệch hẳn sang một bên tâm bia. Giống ý nào trong bài?', 'Three arrows land close together, yet all well to one side of the centre. Which idea here is that like?'),
            [
              [q('Gió lúc mạnh lúc nhẹ', 'A breeze that comes and goes'), q('Gió đổi thì các mũi tên có chụm vậy không?', 'With a changing wind, would they land so close?')],
              [q('Chia ra quá nhiều số lẻ', 'Writing far too many decimals'), q('Ở đây có phép chia nào không?', 'Is there any division here?')],
              [q('Nối bốn đoạn ống nước', 'Joining four pipes'), q('Có thứ gì đang được cộng lại không?', 'Is anything being added up?')],
              [q('Cái cân luôn chỉ thừa', 'A scale that always reads over'), q('Rất đều tay mà vẫn sai, cùng một phía.', 'Very steady, yet wrong, on the same side.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nhìn bia là thấy ngay tâm, còn khi đo, ta không biết giá trị thật nằm ở đâu.', 'The picture breaks at one point: on a target you see the centre, but when measuring, nobody knows where the true value lies.'),
            { svg: figA2, alt: q('Ba mũi tên lệch một bên bia.', 'Three arrows to one side of a target.') }),
          {
            id: 'p10un-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn khoe: “Cân điện tử hiện 52,37 kg, vậy mình nặng đúng 52,37 kg, chính xác tuyệt đối.” Con nói gì?', 'A friend boasts: “The digital scale shows 52.37 kg, so I weigh exactly 52.37 kg, spot on.” What do you say?'),
            figure: { svg: figA3, alt: q('Màn hình cân điện tử.', 'The screen of a digital scale.') },
            points: [
              q('Không phép đo nào chính xác tuyệt đối.', 'No measurement is perfectly exact.'),
              q('Nhiều số lẻ không có nghĩa là đúng hơn.', 'More decimals does not mean more truth.'),
              q('Uống nước hay đổi chỗ đặt cân là số đã khác.', 'A drink or a new spot changes the reading.')
            ],
            model: q('Con nói cân nào cũng có sai số, ghi trong tờ hướng dẫn, có khi tới 100 g. Vậy hai số lẻ cuối chưa chắc đúng. Bước xuống, bước lên lại có thể ra số khác. Uống một cốc nước là nặng thêm rồi. Nói “khoảng 52 kg” là đủ và thật hơn.', 'I would say every scale has an error, given in its leaflet, perhaps 100 g. So the last two decimals may be wrong. Step off and on again and it may differ. One glass of water adds weight. “About 52 kg” is enough, and more honest.'),
            explain: q('Cân nặng lên xuống trong ngày là chuyện bình thường. Tuổi đang lớn, đừng lo vì vài trăm gam.', 'Weight goes up and down within a day, and that is normal. While growing, never worry over a few hundred grams.')
          }
        ],
        mission: q('Tìm nhãn hay sách hướng dẫn của cái cân hoặc nhiệt kế ở nhà. Người ta ghi sai số bao nhiêu?', 'Find the label or leaflet of a scale or thermometer at home. What error does it state?')
      },
      review: {
        cards: [
          { id: 'p10un-r1', front: q('Sai số ngẫu nhiên là gì?', 'What is random error?'), back: q('Lệch mỗi lần một kiểu, lúc thừa lúc thiếu.', 'A different shift each time, over or under.') },
          { id: 'p10un-r2', front: q('Sai số hệ thống là gì?', 'What is systematic error?'), back: q('Lần nào cũng lệch về cùng một phía.', 'A shift to the same side every time.') },
          { id: 'p10un-r3', front: q('Đo nhiều lần giúp được gì?', 'What does repeating do?'), back: q('Bớt sai số ngẫu nhiên, không bớt sai số hệ thống.', 'It cuts random error, not systematic.') },
          { id: 'p10un-r4', front: q('Sai số tỉ đối tính thế nào?', 'How do you get relative error?'), back: q('Sai số tuyệt đối chia cho số đo.', 'Absolute error over the value.') },
          { id: 'p10un-r5', front: q('Nhân hai số đo thì sai số ra sao?', 'Errors when multiplying two readings?'), back: q('Cộng hai sai số tỉ đối.', 'Add the two relative errors.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
