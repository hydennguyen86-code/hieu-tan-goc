/* Lesson: c10-fireworks — Màu pháo hoa và quang phổ vạch (Hoá học 10, cấu tạo nguyên tử, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-fireworks/light-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', YL = '#eab308', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function burst(x, y, c) { return path('M' + x + ',' + (y - 9) + ' V' + (y - 25) + ' M' + x + ',' + (y + 9) + ' V' + (y + 25) + ' M' + (x - 9) + ',' + y + ' H' + (x - 25) + ' M' + (x + 9) + ',' + y + ' H' + (x + 25) + ' M' + (x - 7) + ',' + (y - 7) + ' L' + (x - 18) + ',' + (y - 18) + ' M' + (x + 7) + ',' + (y - 7) + ' L' + (x + 18) + ',' + (y - 18) + ' M' + (x - 7) + ',' + (y + 7) + ' L' + (x - 18) + ',' + (y + 18) + ' M' + (x + 7) + ',' + (y + 7) + ' L' + (x + 18) + ',' + (y + 18), c, 5); }
  function flame(x, c) { return '<path d="M' + x + ',34 Q' + (x + 26) + ',66 ' + (x + 14) + ',84 Q' + x + ',98 ' + (x - 14) + ',84 Q' + (x - 26) + ',66 ' + x + ',34 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rungs(a, b) { return path('M58,' + a + ' H116 M58,' + b + ' H116', INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(burst(82, 65, RD) + burst(140, 65, YL) + sep(178) + big(289, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figUp = centred(rungs(88, 42) + '<circle cx="72" cy="76" r="6" fill="' + BL + '"/>' + path('M96,82 V52 M89,59 L96,51 L103,59', RD, 4), 113);
  var figDown = centred(rungs(88, 42) + '<circle cx="72" cy="76" r="6" fill="' + BL + '"/>' + path('M72,48 V64', BL, 4) + path('M122,65 Q128,53 134,65 Q140,77 146,65 Q152,53 158,65', OR, 5), 92);
  var figGap = centred(path('M58,88 H92 M58,64 H92', INK, 4) + path('M75,68 V84', RD, 6) + path('M108,88 H142 M108,40 H142', INK, 4) + path('M125,44 V84', BL, 6), 100);

  /* learning part 2 */
  var figOwn = centred(path('M58,90 H88 M58,70 H88 M58,48 H88', INK, 4) + path('M108,90 H138 M108,60 H138 M108,38 H138', INK, 4), 102);
  var figSalts = centred(burst(80, 65, RD) + burst(136, 65, GN) + burst(192, 65, YL), 64);
  var figSpark = centred(ball(86, 65, 10, '#f8fafc') + path('M86,48 V38 M86,82 V92 M69,65 H59 M103,65 H113 M74,53 L67,46 M98,53 L105,46 M74,77 L67,84 M98,77 L105,84', GY, 5), 114);

  /* learning part 3 */
  var figLines = centred(rect(56, 46, 92, 38, INK, 3) + path('M76,50 V80', RD, 4) + path('M104,50 V80', GN, 4) + path('M128,50 V80', '#60a5fa', 4), 98);
  var figLamp = centred('<path d="M70,44 Q90,70 70,84 Q50,70 70,44 Z" fill="#38bdf8"/>' + rect(98, 48, 58, 34, INK, 3) + path('M116,52 V78', '#a78bfa', 4) + path('M138,52 V78', '#60a5fa', 4), 91);

  /* questions */
  var figC1 = card(flame(76, '#60a5fa') + rect(106, 58, 26, 34, '#fff', 4) + path('M112,70 H126 M112,80 H126', GY, 3) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figC2 = card(ball(86, 65, 29, '#e2e8f0') + ball(86, 65, 7, '#fff') + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP1 = card(burst(84, 65, BL) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(flame(78, '#fca5a5') + rect(106, 60, 30, 32, '#fff', 4) + big(121, 84, '+', INK, 24) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP3 = card(ball(72, 65, 15, YL) + rect(98, 48, 52, 34, INK, 3) + path('M126,52 V78', YL, 4) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP4 = card(path('M58,92 H110 M58,60 H110 M58,40 H110', INK, 4) + path('M84,44 V56 M84,64 V88', OR, 5) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,65 Q66,43 76,65 Q86,87 96,65 Q106,43 116,65 Q126,87 136,65', OR, 5) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 34, 38, 58, '#1e293b', 6) + '<path d="M74,52 L92,63 L74,74 Z" fill="#fff"/>' + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 44, 76, 46, '#fff', 3) + path('M77,46 V88 M96,46 V88 M115,46 V88', INK, 3) + rect(72, 46, 10, 24, INK, 1) + rect(110, 46, 10, 24, INK, 1) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 46, 40, 46, '#fca5a5', 4) + path('M84,42 Q86,32 98,34', INK, 4) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figSummary = centred(rungs(88, 42) + '<circle cx="72" cy="76" r="6" fill="' + BL + '"/>' + path('M72,48 V64', BL, 4) + path('M122,65 Q128,53 134,65 Q140,77 146,65 Q152,53 158,65', OR, 5), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-fireworks',
    version: 1,
    minutes: 45,
    summary: q('Nóng lên, electron nhảy lên bậc cao rồi rơi xuống, nhả ánh sáng. Bậc của mỗi nguyên tố khác nhau nên màu khác nhau.', 'Heated electrons jump up, then fall and give out light. Each element has its own steps, so its own colours.'),
    terms: [q('trạng thái kích thích', 'excited state'), q('mức năng lượng', 'energy level'), q('quang phổ vạch', 'line spectrum'), q('thử màu ngọn lửa', 'flame test')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GIẢI MÃ TỰ NHIÊN', verified: '2026-12-27', title: q('Màu của pháo hoa đến từ đâu?', 'Where do firework colours come from? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_E7oXmQl_4o' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Hoá học của pháo hoa (tiếng Anh)', 'The Chemistry of Fireworks'), url: 'https://www.youtube.com/watch?v=nPHegSulI_M' }
    ],
    steps: {
      hook: {
        scenario: q('Đêm giao thừa, cả nhà đứng bờ sông xem pháo hoa. Đỏ, vàng, xanh lá nối nhau nở rực. Có một màu ba bảo thợ pháo rất sợ, vì hay ra nhợt nhạt.', 'On New Year’s Eve your family watches fireworks by the river. Red, yellow and green bloom one after another. Dad says one colour is dreaded by the makers, as it often comes out pale.'),
        prompt: q('Màu nào khó làm nhất?', 'Which colour is the hardest to make?'),
        figure: { svg: figHook, alt: q('Hai chùm pháo và dấu hỏi.', 'Two bursts and a question mark.') },
        options: [
          { text: q('Đỏ, vì đỏ cần nóng nhất', 'Red, as it needs the most heat') },
          { text: q('Vàng, vì phải dùng vàng thật', 'Yellow, as it needs real gold') },
          { text: q('Xanh lam', 'Blue') }
        ],
        answer: 2,
        reveal: q('Ánh xanh lam đến từ một hợp chất của đồng. Lửa nóng quá thì hợp chất ấy vỡ ra, mất màu. Lửa nguội quá thì mờ, chìm vào trời đêm. Thợ pháo phải giữ độ nóng trong một khoảng rất hẹp. Lần tới xem pháo hoa, con để ý chùm nào xanh lam thật đậm nhé.', 'Blue light comes from a copper compound. Too hot a flame breaks it apart and the colour is lost. Too cool, and it is faint against the night. Makers must keep the heat within a narrow range. At the next display, look out for a truly deep blue.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-fireworks/light-lab',
        tasks: [
          { id: 'c10fw-t1', auto: true, text: q('Mở Sáng nhờ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What makes it bright. Get 4 cases right on the first guess.') },
          { id: 'c10fw-t2', auto: true, text: q('Mở Rơi mấy bậc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How far it falls. Get 4 cases right on the first guess.') },
          { id: 'c10fw-t3', auto: false, text: q('Tối nay, nghiêng mặt sau đĩa CD dưới bóng đèn trong nhà. Con thấy dải màu liền hay từng vệt rời? Tuyệt đối đừng soi Mặt Trời. Kể rồi đánh dấu.', 'Tonight, tilt the shiny side of a CD under a lamp at home. Is the colour band smooth, or in separate streaks? Never use the Sun. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một cú nhảy, một cú rơi', 'One jump, one fall'), items: [
              { svg: figUp, alt: q('Electron và mũi tên đi lên.', 'An electron and an arrow going up.'), text: q('Sức nóng **truyền năng lượng** cho nguyên tử. Electron **nhảy lên** một bậc cao hơn: trạng thái **kích thích**.', 'Heat **passes energy** to an atom. An electron **jumps up** to a higher step: an **excited** state.') },
              { svg: figDown, alt: q('Electron rơi và một sóng sáng.', 'An electron falling and a light wave.'), text: q('Ở trên cao không bền. Nó **rơi xuống** gần như ngay, phần năng lượng dư **bay ra thành ánh sáng**.', 'Up there is unstable. It **falls back** almost at once, and the spare energy **flies off as light**.') },
              { svg: figGap, alt: q('Khoảng rơi ngắn và dài.', 'A short fall and a long fall.'), text: q('**Rơi xa** thì ánh sáng ngả **xanh, tím**. **Rơi gần** thì ngả **đỏ**.', 'A **long fall** gives light nearer **blue and violet**. A **short fall** gives **red**.') }
          ] },
          { type: 'check', question: mc('c10fw-c1', 'predict',
            q('Muối ăn, bột nở và bột ngọt đều chứa sodium. Thầy cô rắc từng thứ vào ngọn lửa xanh trong phòng thí nghiệm. Lửa ra màu gì?', 'Table salt, baking soda and MSG all contain sodium. A teacher sprinkles each into a blue lab flame. What colour does it turn?'),
            [
              [q('Ba thứ ra ba màu khác nhau, vì mỗi loại bột có một vị và một công thức riêng của nó', 'Three different colours, because each powder has its own taste and its own formula'), q('Ba công thức có chung nguyên tố nào?', 'Which element do the three share?')],
              [q('Lần nào cũng vàng', 'Yellow every time'), q('Màu đi theo sodium, chứ không theo tên chất bột.', 'The colour follows sodium, not the name of the powder.'), true],
              [q('Trắng, theo màu bột', 'White, like the powders'), q('Bột trắng trong hũ có tự phát sáng không?', 'Does white powder glow in its jar?')],
              [q('Lửa không đổi màu vì mấy thứ này là đồ ăn, mà đồ ăn thì không có kim loại ở trong', 'No change, because these are foods, and there is never any metal inside foods'), q('Tên sodium nằm ở ô nào trong bảng tuần hoàn?', 'Where does sodium sit in the periodic table?')]
            ],
            q('Nhờ vậy người ta thử lửa để tìm kim loại trong một chất lạ. Việc này để thầy cô làm, con đứng xem.', 'So a flame test can find the metal in an unknown powder. Leave that to the teacher and watch.'),
            { svg: figC1, alt: q('Ngọn lửa xanh và gói bột.', 'A blue flame and a powder.') }) },
          { type: 'chain', title: q('Mỗi nguyên tố một chiếc thang', 'Each element has its own ladder'), items: [
              { svg: figOwn, alt: q('Hai chiếc thang khác nhau.', 'Two different ladders.'), text: q('Số proton khác nhau thì **khoảng cách các bậc** khác nhau. Không nguyên tố nào có **thang giống hệt** nguyên tố khác.', 'Different proton counts give **different gaps**. No two elements have **exactly the same ladder**.') },
              { svg: figSalts, alt: q('Ba chùm đỏ, lục, vàng.', 'Red, green and yellow bursts.'), text: q('Trong pháo hoa: **strontium** cho **đỏ**, **barium** cho **lục**, **sodium** cho **vàng**.', 'In fireworks **strontium** gives **red**, **barium** gives **green** and **sodium** gives **yellow**.') },
              { svg: figSpark, alt: q('Một tia lửa trắng.', 'A white spark.'), text: q('**Tia trắng** thì khác: bụi **kim loại** cháy **nóng chói**, phát ra **mọi màu** cùng lúc.', '**White sparks** are different: burning **metal** dust gets **dazzling hot** and gives **all colours** at once.') }
          ] },
          { type: 'check', question: mc('c10fw-c2', 'explain',
            q('Mảnh đĩa CD tách ánh sáng thành từng màu. Soi đèn sodium áp suất thấp, loại vàng chóe, qua đó thì con thấy gì?', 'A piece of CD splits light into its colours. What do you see when you look at a low-pressure sodium lamp, the bright yellow kind, with it?'),
            [
              [q('Đủ bảy màu cầu vồng', 'A full rainbow'), q('Dải đủ màu đến từ vật nóng sáng. Đèn này có thế không?', 'Full bands come from hot glowing bodies. Is this one?')],
              [q('Tối đen hết', 'All black'), q('Ánh vàng đi đâu mất rồi?', 'Then where did the yellow go?')],
              [q('Hầu như chỉ có một vệt vàng', 'Almost nothing but a yellow streak'), q('Electron của sodium hay rơi đúng một khoảng ấy.', 'Sodium’s electrons mostly fall by that one gap.'), true],
              [q('Bảy màu đủ cả nhưng màu nào cũng bị nhuốm vàng do ánh đèn phủ lên trên các màu ấy', 'All seven colours, but each is tinted yellow as the lamp spreads its light over them'), q('Đĩa CD tạo thêm màu hay chỉ tách màu có sẵn?', 'Does a CD add colours, or just split what is there?')]
            ],
            q('Vì vậy dưới đèn ấy, áo đỏ hay áo xanh đều ngả xám: không có ánh đỏ, ánh xanh nào để hắt lại mắt con.', 'That is why red and blue shirts both look greyish under it: there is no red or blue light to bounce back.'),
            { svg: figC2, alt: q('Chiếc đĩa CD.', 'A CD.') }) },
          { type: 'chain', title: q('Đọc ánh sáng như đọc tên', 'Reading light like a name'), items: [
              { svg: figLines, alt: q('Ba vạch màu trên nền tối.', 'Three coloured lines on black.'), text: q('Tách ánh sáng ấy ra, con được **vài vạch màu**: **quang phổ vạch**. Nhờ nó, ta biết **ngôi sao** chứa gì.', 'Split that light and you get **a few lines**: a **line spectrum**. It tells us what **stars** contain.') },
              { svg: figLamp, alt: q('Giọt nước và hai vạch màu.', 'A water drop and two coloured lines.'), text: q('Phòng thí nghiệm cũng dùng cách này để tìm **chì trong nước**, **kim loại nặng** trong đất.', 'Laboratories use this too, to find **lead in water** and **heavy metals** in soil.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trong pháo hoa, nhiều màu do phân tử nhỏ phát ra chứ không phải nguyên tử lẻ. Ý chính vẫn vậy: rơi bậc thì nhả sáng.', 'In fireworks many colours come from small molecules, not lone atoms. The idea is the same: a fall gives light.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó sáng vì nóng, vì electron rơi, hay chỉ hắt lại ánh sáng?', 'Ask: is it bright from heat, from falling electrons, or just reflecting?') },
        keyPoints: [
          { svg: figDown, alt: q('Cú rơi và ánh sáng.', 'A fall and light.'), text: q('Electron rơi bậc thì nhả ra ánh sáng.', 'An electron falling a step gives out light.') },
          { svg: figGap, alt: q('Rơi ngắn, rơi dài.', 'Short and long falls.'), text: q('Khoảng rơi quyết định màu.', 'The size of the fall sets the colour.') },
          { svg: figOwn, alt: q('Hai chiếc thang.', 'Two ladders.'), text: q('Mỗi nguyên tố có bộ màu riêng.', 'Each element has its own set of colours.') }
        ],
        links: [
          { lesson: 'c10-orbitals', note: q('Con đã biết electron ở trên những bậc năng lượng. Bài này xem chuyện gì xảy ra khi nó đổi bậc.', 'You know electrons sit on energy steps. This lesson watches what happens when they change step.') },
          { lesson: 'c10-isotopes', note: q('Con đã biết số proton làm nên một nguyên tố. Chính số proton ấy quyết định chiếc thang và màu sắc.', 'You know the number of protons makes an element. That same number sets its ladder and its colours.') }
        ]
      },
      practice: {
        questions: [
          mc('c10fw-p1', 'find-error',
            q('Bạn con nói: “Người ta trộn phẩm màu vào thuốc pháo nên pháo hoa mới có màu.” Nhầm ở đâu?', 'Your friend says, “They mix dye into the powder, and that is why fireworks are coloured.” Where is the slip?'),
            [
              [q('Người ta không trộn mà sơn phẩm màu lên vỏ ngoài, lúc nổ thì lớp sơn đó văng ra', 'They do not mix it in but paint dye on the shell, and the paint flies off in the blast'), q('Sơn văng ra giữa trời đêm thì có tự sáng không?', 'Would flying paint shine at night?')],
              [q('Không nhầm, y như pha màu nước', 'No slip: just like watercolours'), q('Màu nước để trong phòng tối con có thấy không?', 'Can you see watercolours in a dark room?')],
              [q('Pháo hoa chỉ có màu trên phim', 'They are coloured just on film'), q('Con đã xem tận mắt chưa?', 'Have you ever seen one for real?')],
              [q('Phẩm màu cháy mất; nguyên tử kim loại mới tạo màu', 'Dye would burn away; metal atoms make the colour'), q('Phẩm màu chỉ hắt sáng, còn ở đây nguyên tử tự phát.', 'Dye just reflects; here atoms give out light.'), true]
            ],
            q('Nguyên tử không cháy mất như phẩm màu. Nóng tới đâu nó vẫn là strontium hay barium, và vẫn cho đúng màu ấy.', 'Atoms do not burn away as dye does. However hot, they are still strontium or barium and still give that colour.'),
            { svg: figP1, alt: q('Một chùm pháo hoa.', 'A firework burst.') }),
          mc('c10fw-p2', 'what-if',
            q('Một mẻ pháo hoa đỏ lỡ lẫn chút xíu muối ăn. Khi bắn lên, màu sẽ thế nào?', 'A batch of red fireworks gets a pinch of table salt in it by mistake. What happens to the colour?'),
            [
              [q('Đỏ thắm hơn', 'A deeper red'), q('Muối ăn đem nguyên tố nào tới?', 'Which element does salt bring?')],
              [q('Không nổ được', 'It fails to burst'), q('Chút muối có dập được lửa không?', 'Can a pinch of salt put it out?')],
              [q('Đỏ bị ngả sang cam', 'The red turns orangey'), q('Ánh vàng của sodium rất mạnh, chen vào ngay.', 'Sodium’s yellow is so strong it barges in.'), true],
              [q('Pháo sẽ nổ thành hai chùm riêng, một chùm màu đỏ và một chùm màu trắng như hạt muối', 'It bursts into two separate balls, one red and one as white as the grains of salt'), q('Muối ăn trong lửa có ra màu trắng không?', 'Does salt turn a flame white?')]
            ],
            q('Vì vậy xưởng làm pháo màu phải giữ nguyên liệu rất sạch. Mồ hôi tay cũng có sodium.', 'So makers of coloured fireworks keep their materials very clean. Even sweat carries sodium.'),
            { svg: figP2, alt: q('Ngọn lửa đỏ thêm một chút bột.', 'A red flame plus a little powder.') }),
          mc('c10fw-p3', 'explain',
            q('Năm 1868, soi ánh Mặt Trời lúc nhật thực, người ta thấy một vạch vàng không khớp nguyên tố nào đã biết. Nó cho biết điều gì?', 'In 1868, studying sunlight during an eclipse, people saw a yellow line matching no known element. What did it reveal?'),
            [
              [q('Máy soi bị hỏng vì ánh sáng của Mặt Trời quá mạnh đã làm cháy mất lớp kính ở bên trong', 'The device was broken, as sunlight was so strong that it had burnt the glass within'), q('Nhiều người ở nhiều nơi cùng thấy thì máy hỏng cả sao?', 'Many people saw it. Were all their devices broken?')],
              [q('Có một nguyên tố chưa ai tìm ra', 'There was an element nobody had found'), q('Vạch lạ thì phải có thang bậc lạ sinh ra nó.', 'A strange line needs a strange ladder.'), true],
              [q('Mặt Trời làm bằng vàng', 'The Sun is made of gold'), q('Vạch màu vàng có nghĩa là kim loại vàng không?', 'Does a yellow line mean the metal gold?')],
              [q('Mặt Trời sắp tắt', 'The Sun was dying'), q('Một vạch màu nói được gì về tuổi?', 'What would one line say about age?')]
            ],
            q('Họ đặt tên nó là helium, theo Helios, thần Mặt Trời. Gần ba mươi năm sau mới tìm thấy nó trên Trái Đất.', 'They named it helium after Helios, the Sun god. Nearly thirty years passed before it was found on Earth.'),
            { svg: figP3, alt: q('Mặt Trời và một vạch vàng.', 'The Sun and a yellow line.') }),
          {
            id: 'c10fw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một nguyên tử sodium nhận 3,2 eV. Electron rơi về đáy qua hai chặng. Chặng đầu nhả 1,1 eV, mắt không thấy. Chặng sau nhả ánh vàng mang mấy eV?', 'A sodium atom takes in 3.2 eV. Its electron falls to the bottom in two stages. The first gives out 1.1 eV, unseen by the eye. How many eV does the yellow light of the second carry?'),
            figure: { svg: figP4, alt: q('Ba bậc và hai lần rơi.', 'Three steps and two falls.') },
            answer: 2.1, tolerance: 0, unit: q('eV', 'eV'),
            commonErrors: [
              { value: 4.3, feedback: q('Nhả ra có nhiều hơn nhận vào được không?', 'Can it give out more than it took in?') },
              { value: 3.2, feedback: q('Đó là cả hai chặng. Chặng đầu đã nhả bao nhiêu?', 'That is both stages. How much went in the first?') }
            ],
            wrongFeedback: q('Nhận bao nhiêu thì rơi hết sẽ nhả bấy nhiêu.', 'What it took in, it gives back over the whole fall.'),
            hint: q('Lấy phần nhận trừ chặng đầu.', 'Take the first stage away from the total.'),
            explain: q('3,2 − 1,1 = 2,1 eV. eV là đơn vị năng lượng rất nhỏ, vừa cỡ một nguyên tử.', '3.2 − 1.1 = 2.1 eV. The eV is a tiny unit of energy, just right for one atom.')
          },
          {
            id: 'c10fw-p5', type: 'order', kind: 'predict',
            prompt: q('Một chấm sáng đỏ của pháo hoa sinh ra như thế nào? Xếp thứ tự.', 'How is one red dot of a firework born? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thuốc cháy, sức nóng tràn tới strontium', 'The powder burns and heat reaches the strontium') },
              { text: q('Electron nhận năng lượng, nhảy lên bậc cao', 'An electron takes in energy and jumps to a higher step') },
              { text: q('Electron rơi về bậc thấp, nhả ra ánh sáng', 'The electron drops to a lower step and gives out light') },
              { text: q('Ánh đỏ bay tới mắt con', 'Red light reaches your eye') }
            ],
            wrongFeedback: q('Phải lên cao rồi mới rơi được.', 'It must go up before it can fall.'),
            hint: q('Nóng, nhảy, rơi, nhìn thấy.', 'Heat, jump, fall, see.'),
            explain: q('Ở mỗi nguyên tử, cú rơi thường xong trong chớp mắt. Một chùm pháo có vô số cú rơi nối nhau nên con thấy sáng liên tục.', 'In each atom the fall is usually over in a flash. A burst holds countless falls one after another, so it seems to glow steadily.')
          },
          mc('c10fw-p6', 'compute',
            q('Bước sóng ánh sáng (nm) tính gần đúng bằng 1240 chia cho năng lượng (eV). Một hạt sáng mang 2 eV có bước sóng bao nhiêu?', 'The wavelength of light (nm) is roughly 1240 divided by its energy (eV). What is the wavelength of a particle of light carrying 2 eV?'),
            [
              [q('620 nm', '620 nm'), q('Đó là ánh đỏ cam, gần màu của strontium.', 'That is orange-red, close to strontium’s colour.'), true],
              [q('2480 nm', '2480 nm'), q('Con đã nhân. Đề bảo làm phép gì?', 'You multiplied. What does the rule say to do?')],
              [q('1238 nm', '1238 nm'), q('Con đã trừ. Đọc lại công thức xem.', 'You subtracted. Read the rule again.')],
              [q('310 nm', '310 nm'), q('Con đã chia hai lần. Chia cho 2 mấy lần?', 'You halved twice. How many times should you?')]
            ],
            q('Mắt người thấy chừng 400 tới 700 nm. Năng lượng càng lớn thì bước sóng càng ngắn, màu càng về phía xanh tím.', 'Our eyes see about 400 to 700 nm. The more energy, the shorter the wavelength and the nearer to violet.'),
            { svg: figP6, alt: q('Một sóng ánh sáng.', 'A light wave.') })
        ]
      },
      apply: {
        intro: q('Đoạn phim nguy hiểm, phím đàn piano, và gầm giường của cậu.', 'A dangerous clip, piano keys, and what is under your uncle’s bed.'),
        questions: [
          mc('c10fw-a1', 'real-world',
            q('Bạn gửi con đoạn phim dạy tự trộn thuốc làm pháo: “Tụi mình làm thử nha!” Con làm gì?', 'A friend sends you a clip on mixing your own firework powder: “Let us try it!” What do you do?'),
            [
              [q('Từ chối, nói với người lớn ngay', 'Refuse and tell an adult at once'), q('Thuốc pháo có thể nổ ngay khi đang trộn.', 'The powder can go off while being mixed.'), true],
              [q('Làm một lượng thật nhỏ ở ngoài sân thôi, đeo kính râm và đứng cách xa là an toàn rồi', 'Make a tiny amount out in the yard; with sunglasses on and standing back it is safe'), q('Lúc đang trộn thì tay con ở cách bao xa?', 'While mixing, how far away are your hands?')],
              [q('Xem cho kĩ rồi làm', 'Watch it closely, then do it'), q('Người quay phim có kể lần nào họ bị nổ không?', 'Would the clip show the times it blew up?')],
              [q('Rủ thêm bạn cho vui', 'Invite more friends along'), q('Lỡ nổ thì mấy người bị thương?', 'If it blew up, how many would be hurt?')]
            ],
            q('Mỗi dịp gần Tết đều có học sinh mất ngón tay, hỏng mắt vì tự làm pháo. Làm pháo ở nhà cũng là phạm luật.', 'Before each Tet, students lose fingers or eyesight making fireworks. Making them at home is also against the law.'),
            { svg: figA1, alt: q('Đoạn phim trên điện thoại.', 'A clip on a phone.') }),
          mc('c10fw-a2', 'connect',
            q('Trên đàn piano, mỗi phím cho đúng một nốt. Con không thể bấm ra nốt nằm giữa hai phím liền nhau. Giống điều gì trong bài?', 'On a piano each key gives one exact note. You cannot press a note that lies between two neighbouring keys. What in the lesson is this like?'),
            [
              [q('Than nóng thì đỏ lên', 'A coal reddening with heat'), q('Than nóng dần có đổi màu từ từ không?', 'Does a warming coal change bit by bit?')],
              [q('Đèn đường sáng về đêm', 'Street lamps at night'), q('Con đang nói về giờ giấc hay về nốt?', 'Is this about time, or about notes?')],
              [q('Tia lửa trắng của kim loại', 'White sparks from metal'), q('Ánh trắng chứa ít màu hay nhiều màu?', 'Does white hold few colours or many?')],
              [q('Electron chỉ đứng ở những mức nhất định, nên một nguyên tố chỉ phát vài màu', 'Electrons sit just at certain levels, so an element gives a few set colours'), q('Có bậc hẳn hoi thì mới có màu rõ ràng.', 'Definite steps make definite colours.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: phím đàn cách đều, còn các bậc trong nguyên tử thì càng lên cao càng sát nhau.', 'The picture breaks at one point: piano keys are evenly spaced, while the steps in an atom crowd together higher up.'),
            { svg: figA2, alt: q('Mấy phím đàn piano.', 'Some piano keys.') }),
          {
            id: 'c10fw-a3', type: 'open', kind: 'explain',
            prompt: q('Gần Tết, cậu mua pháo lậu về giấu dưới gầm giường: “Có mấy trái thôi, đốt cho vui nhà!” Con nói gì với cậu?', 'Near Tet your uncle hides smuggled fireworks under the bed: “Just a few, for some family fun!” What do you say?'),
            figure: { svg: figA3, alt: q('Một trái pháo.', 'A firework.') },
            points: [
              q('Hiểu cậu muốn nhà vui Tết.', 'See that he wants a happy Tet.'),
              q('Nói rõ: nó có thể nổ trong nhà lúc cả nhà ngủ.', 'Say it could go off indoors while you all sleep.'),
              q('Rủ đi xem bắn pháo hoa của thành phố.', 'Suggest watching the city’s display.')
            ],
            model: q('Con cũng mê pháo hoa lắm cậu ơi, Tết không có pháo thấy thiếu thiếu. Mà để dưới giường con sợ, lỡ tàn thuốc rớt trúng là cháy cả nhà, em bé ngủ ngay đó. Cậu nói với ba con rồi gọi công an phường hỏi cách nộp nha. Giao thừa cậu chở con đi coi bắn pháo ngoài sông.', 'I love fireworks too, and Tet feels bare without them. But under the bed scares me: one dropped cigarette and the house is on fire, with the baby asleep right there. Please talk to Dad and ask the local police how to hand them in. On New Year’s Eve, take me to the river display.'),
            explain: q('Đừng tự ngâm, tháo hay vứt pháo. Có cháy thì chạy ra ngoài, gọi 114. Bị bỏng thì xả nước mát sạch chừng 20 phút, gọi 115 nếu nặng.', 'Never soak, open or dump fireworks yourself. If there is a fire, get out and call 114. Cool a burn under clean running water for about 20 minutes, and call 115 if it is serious.')
          }
        ],
        mission: q('Đi một vòng khu phố buổi tối cùng người lớn, ghi lại mười nguồn sáng. Xếp chúng vào ba nhóm: vật nóng sáng, electron rơi bậc, chỉ hắt lại ánh sáng.', 'Walk round your neighbourhood one evening with an adult and list ten bright things. Sort them into three groups: hot glowing bodies, falling electrons, and mere reflection.')
      },
      review: {
        cards: [
          { id: 'c10fw-r1', front: q('Ánh sáng màu của pháo hoa sinh ra khi nào?', 'When is a firework’s coloured light made?'), back: q('Khi electron rơi từ bậc cao xuống bậc thấp.', 'When electrons fall from a high step to a low one.') },
          { id: 'c10fw-r2', front: q('Rơi xa hơn thì màu ngả về đâu?', 'Which way does colour shift with a longer fall?'), back: q('Về phía xanh, tím.', 'Towards blue and violet.') },
          { id: 'c10fw-r3', front: q('Strontium, barium, sodium cho màu gì?', 'What colours do strontium, barium and sodium give?'), back: q('Đỏ, lục, vàng.', 'Red, green, yellow.') },
          { id: 'c10fw-r4', front: q('Vì sao xanh lam khó làm?', 'Why is blue hard to make?'), back: q('Hợp chất đồng vỡ khi lửa quá nóng.', 'The copper compound breaks up if too hot.') },
          { id: 'c10fw-r5', front: q('Nhìn đâu biết ngôi sao có nguyên tố gì?', 'How do we know which elements a star has?'), back: q('Nhìn các vạch trong ánh sáng của nó.', 'From the lines in its light.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
