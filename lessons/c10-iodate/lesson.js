/* Lesson: c10-iodate — Muối i-ốt: I₂, iodide, iodate, số oxi hoá và độ bền (Hoá học 10, oxi hoá – khử, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-iodate/form-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#64748b', PU = '#7e22ce', LP = '#e9d5ff', BR = '#92400e', OR = '#ea580c', YELLOW = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function iodate(x, y) { return ball(x - 26, y + 14, 12, RD) + ball(x + 26, y + 14, 12, RD) + ball(x, y - 28, 12, RD) + ball(x, y, 19, PU); }
  function bag() { return '<path d="M68,30 H140 L136,42 L144,106 H64 L72,42 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + rect(80, 62, 48, 22, LB, 3); }
  function jar(c) { return rect(76, 44, 56, 62, c, 8, INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bag() + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figForms = centred(ball(68, 50, 13, PU) + ball(90, 50, 13, PU) + ball(134, 48, 15, LP) + ball(92, 96, 7, RD) + ball(116, 96, 7, RD) + ball(104, 78, 7, RD) + ball(104, 91, 9, LP), 98);
  var figSwap = centred(ball(76, 64, 18, LP) + ball(134, 64, 18, PU) + path('M98,64 H112 M105,57 L113,64 L105,71', INK, 4) + ball(76, 30, 6, YELLOW) + path('M76,22 V12 M70,18 L76,11 L82,18', INK, 3), 95);
  var figStarch = centred('<path d="M60,58 H148 Q146,100 104,104 Q62,100 60,58 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><path d="M68,54 Q82,30 104,34 Q128,30 140,54 Z" fill="#312e81" stroke="' + INK + '" stroke-width="3"/>', 96);

  /* learning part 2 */
  var figLeak = centred(jar('#ffffff') + path('M88,36 Q80,28 88,20 M104,36 Q96,28 104,20 M120,36 Q112,28 120,20', PU, 5) + rect(84, 76, 40, 22, LP, 2), 96);
  var figStable = centred(iodate(104, 70), 96);
  var figDamp = centred(bag() + '<path d="M56,34 Q46,50 56,56 Q66,50 56,34 Z M154,34 Q144,50 154,56 Q164,50 154,34 Z" fill="' + BL + '"/>', 95);

  /* learning part 3 */
  var figTiny = centred(path('M58,96 H150', INK, 5) + '<path d="M66,94 Q104,34 142,94 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><circle cx="104" cy="80" r="4" fill="' + PU + '"/>', 96);
  var figLid = centred(jar('#ffffff') + rect(70, 28, 68, 16, GN, 4) + path('M90,76 L101,88 L120,62', GN, 6), 96);

  /* questions */
  var figC1 = card('<path d="M60,66 H148 Q146,104 104,106 Q62,104 60,66 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><path d="M104,18 Q118,38 104,46 Q90,38 104,18 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(bag() + path('M124,28 L148,46', RD, 6) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(84, 46, 40, 60, BR, 6) + rect(92, 28, 24, 18, INK, 3) + rect(90, 66, 28, 22, '#ffffff', 1) + sep(172) + ques(286, 84), 126);
  var figP2 = card(jar('#ffffff') + ball(94, 68, 7, PU) + ball(114, 74, 7, PU) + ball(98, 90, 7, PU) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(76, 44, 12, '#fed7aa') + ball(104, 44, 12, '#fed7aa') + ball(132, 44, 12, '#fed7aa') + path('M58,84 H150 M68,84 V106 M140,84 V106', BR, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card('<ellipse cx="82" cy="78" rx="24" ry="14" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M106,72 L148,48', DG, 7) + '<path d="M66,74 Q82,52 98,74 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(iodate(104, 68) + sep(172) + ques(286, 84), 126);
  var figA1 = card(jar('#ffffff') + rect(82, 74, 18, 14, GY, 4) + rect(106, 80, 18, 14, GY, 4) + '<path d="M56,106 Q46,90 58,76 Q68,90 66,106 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,104 Q80,74 104,86 Q128,70 150,104 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(jar('#fbcfe8') + rect(70, 28, 68, 16, DG, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(iodate(104, 70), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-iodate',
    version: 1,
    minutes: 45,
    summary: q('Muối i-ốt chứa ion iodate không màu, không phải I₂. Iodate đã nhường gần hết electron nên bền hơn iodide. Đậy kín, để khô thì giữ được lâu.', 'Iodised salt holds colourless iodate ions, not I₂. Iodate has already given up its electrons, so it outlasts iodide. Kept sealed and dry, it stays longer.'),
    terms: [q('potassium iodate', 'potassium iodate'), q('số oxi hoá', 'oxidation number'), q('iodide', 'iodide'), q('hồ tinh bột', 'starch')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TẠI SAO?', verified: '2026-12-27', title: q('Vì sao muối ăn có i-ốt?', 'Why does table salt have iodine? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dHUjxVIPqzA' },
      { kind: 'video', lang: 'en', source: 'Today I Found Out', verified: '2026-12-27', title: q('Vì sao người ta thêm i-ốt vào muối? (tiếng Anh)', 'Why is iodine added to salt?'), url: 'https://www.youtube.com/watch?v=v5mYDC8fyKQ' }
    ],
    steps: {
      hook: {
        scenario: q('Ở phòng thí nghiệm, Lan thấy i-ốt màu nâu tím, nhỏ lên cơm là cơm hoá xanh đen. Về nhà, Lan rắc muối i-ốt lên cơm. Cơm vẫn trắng. Rắc thêm nữa, vẫn trắng tinh.', 'In the lab Lan saw that iodine is brownish violet and turns rice blue-black. At home Lan sprinkles iodised salt on rice. It stays white. More salt, and it is still pure white.'),
        prompt: q('Muối ghi có i-ốt, vậy i-ốt trốn đâu?', 'The label says iodine, so where is it hiding?'),
        figure: { svg: figHook, alt: q('Bịch muối.', 'A bag of salt.') },
        options: [
          { text: q('Nhà máy in nhầm nhãn', 'The factory printed the wrong label') },
          { text: q('Cơm nguội quá nên không lên màu', 'The rice was too cold to colour') },
          { text: q('Nó đang ở trong một ion không màu', 'It sits inside a colourless ion') }
        ],
        answer: 2,
        reveal: q('Thứ màu nâu tím trong phòng thí nghiệm là I₂. Còn trong muối, nguyên tử iodine nắm tay ba oxygen thành ion iodate, không màu và không làm cơm đổi màu. Người ta chọn dạng này vì nó bền, khó bay mất trong khí hậu nóng ẩm.', 'The brownish violet stuff in the lab is I₂. In salt, the iodine atom holds hands with three oxygens as an iodate ion, which has no colour and does not stain rice. It was chosen because it lasts in hot, damp weather.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-iodate/form-lab',
        tasks: [
          { id: 'c10io-t1', auto: true, text: q('Mở Iodine dạng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which form of iodine. Get 4 cases right on the first guess.') },
          { id: 'c10io-t2', auto: true, text: q('Mở Giữ hũ muối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after the salt. Get 4 cases right on the first guess.') },
          { id: 'c10io-t3', auto: false, text: q('Đọc nhãn gói muối trong bếp. Tìm chữ “iodate” hoặc “i-ốt” và số mg cho mỗi kg. Đọc cho người nhà nghe rồi đánh dấu.', 'Read the salt packet at home. Find “iodate” or “iodine” and the mg per kg. Read it out to someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một nguyên tố, nhiều dạng', 'One element, many forms'), items: [
              { svg: figForms, alt: q('I₂, iodide và iodate.', 'I₂, iodide and iodate.'), text: q('Iodine có nhiều dạng: **I₂** nâu tím, **iodide I⁻** không màu, **iodate IO₃⁻** cũng không màu.', 'Iodine comes in many forms: **I₂** is brownish violet; **iodide I⁻** and **iodate IO₃⁻** are colourless.') },
              { svg: figSwap, alt: q('Mất electron thì đổi dạng.', 'Losing an electron changes the form.'), text: q('Các dạng đổi qua lại nhờ **nhường và nhận electron**: đó là **phản ứng oxi hoá – khử**.', 'The forms change into each other by **giving and taking electrons**: a **redox reaction**.') },
              { svg: figStarch, alt: q('Hồ tinh bột gặp I₂.', 'Starch meets I₂.'), text: q('Chỉ **I₂** làm **tinh bột** đổi màu. Iodide hay iodate một mình thì **không**.', 'It takes **I₂** to colour **starch**. Iodide or iodate alone does **not**.') }
          ] },
          { type: 'check', question: mc('c10io-c1', 'predict',
            q('Trộn muối i-ốt vào cơm nguội. Lan nhỏ lên đó dung dịch thử gồm giấm và potassium iodide. Con thấy gì?', 'Iodised salt is mixed into cold rice. Lan drops on a test solution of vinegar and potassium iodide. What appears?'),
            [
              [q('Cơm vẫn trắng tinh', 'The rice stays pure white'), q('Iodate gặp iodide trong acid thì có đứng yên không?', 'Do iodate and iodide sit still in acid?')],
              [q('Cơm lốm đốm màu xanh tím', 'Blue-violet spots on the rice'), q('Iodate với iodide trong acid tạo ra I₂, và I₂ gặp tinh bột.', 'Iodate and iodide in acid make I₂, which meets starch.'), true],
              [q('Cơm phát sáng', 'The rice glows'), q('Có phản ứng nào ở đây phát ra ánh sáng không?', 'Does anything here give out light?')],
              [q('Cơm đứng dậy đòi thêm chén nước mắm, vì có muối rồi mà vẫn chê lạt', 'The rice stands up asking for fish sauce, since salt alone is too bland'), q('Hạt cơm có biết chê không?', 'Can rice complain?')]
            ],
            q('Cán bộ y tế mang bộ thử như vậy đi kiểm tra muối ở chợ. Cơm thử rồi thì đừng ăn.', 'Health workers carry kits like this to check salt at markets. Do not eat the tested rice.'),
            { svg: figC1, alt: q('Chén cơm và giọt dung dịch.', 'A bowl of rice and a drop.') }) },
          { type: 'chain', title: q('Vì sao chọn iodate', 'Why choose iodate'), items: [
              { svg: figLeak, alt: q('I-ốt bay khỏi hũ.', 'Iodine leaving a jar.'), text: q('**Iodide** để trong không khí ẩm dễ **mất electron**, hoá thành I₂ rồi **bay hơi**.', 'In damp air **iodide** easily **loses electrons**, becomes I₂ and **evaporates**.') },
              { svg: figStable, alt: q('Ion iodate.', 'An iodate ion.'), text: q('**Iodate** đã **nhường electron từ trước**, không khí **khó oxi hoá** nó thêm. Vì vậy nó **bền hơn**.', '**Iodate** gave up its electrons **beforehand**, so air can **hardly oxidise** it. It **lasts longer**.') }
          ] },
          { type: 'check', question: mc('c10io-c2', 'explain',
            q('Bao muối i-ốt rách miệng, để góc bếp ẩm nửa năm. Đem thử thì màu nhạt hẳn so với bao mới. Vì sao?', 'A torn bag of iodised salt sat in a damp kitchen corner for half a year. Tested, its colour is far paler than a new bag’s. Why?'),
            [
              [q('Muối đã hết hạn nên hết mặn', 'The salt expired and lost its saltiness'), q('Con nếm thì còn mặn không?', 'Would it still taste salty?')],
              [q('Kiến tha hết i-ốt', 'Ants carried off the iodine'), q('Kiến có lựa từng ion không?', 'Do ants pick out ions?')],
              [q('Hơi nước và chất bẩn làm nó hao đi dần', 'Moisture and dirt slowly wore it away'), q('Mặt hạt muối ướt thì phản ứng dễ xảy ra hơn.', 'On a wet grain, reactions happen more easily.'), true],
              [q('I-ốt buồn vì bị bỏ quên nên dọn sang ở nhờ hũ đường, nơi có nhiều bạn hơn', 'Feeling forgotten, the iodine moved in with the sugar, where it had more friends'), q('I-ốt có dọn nhà được không?', 'Can iodine move house?')]
            ],
            q('Có nghiên cứu đo được muối để nơi nóng ẩm mất từ ba phần mười tới gần hết i-ốt.', 'One study found that salt kept hot and damp lost from three tenths to nearly all of its iodine.'),
            { svg: figC2, alt: q('Bao muối rách miệng.', 'A torn salt bag.') }) },
          { type: 'chain', title: q('Cần ít mà đều', 'A little, every day'), items: [
              { svg: figTiny, alt: q('Một chút iodine trong muối.', 'A speck of iodine in salt.'), text: q('Cơ thể chỉ cần **chút xíu mỗi ngày** để **tuyến giáp** làm hormone. Thiếu lâu thì **bướu cổ**.', 'The body needs just **a speck a day** for the **thyroid** to make its hormone. A long lack brings **goitre**.') },
              { svg: figLid, alt: q('Hũ có nắp kín.', 'A jar with a tight lid.'), text: q('Để hũ **khô, kín, xa bếp**. **Đừng ăn mặn hơn** để lấy thêm i-ốt.', 'Keep the jar **dry, closed, away from the stove**. **Do not eat saltier food** to get more iodine.') },
              { svg: figDamp, alt: q('Hơi ẩm quanh bao muối.', 'Moisture round a salt bag.'), text: q('Mua gói **bao bì kín**, còn **khô ráo**. Bao giấy thấm nước thì i-ốt **thất thoát nhiều hơn**.', 'Buy packs that are **sealed** and still **dry**. Paper sacks soak up water and **lose more iodine**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi iodate rất bền. Thật ra gặp nóng lâu, ẩm và chất bẩn nó vẫn hao bớt, chỉ chậm hơn iodide.', 'We treat iodate as very stable. Long heat, damp and dirt still wear it away, just more slowly than iodide.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: iodine đang ở dạng nào, và dạng ấy có dễ mất electron không?', 'Ask: which form is the iodine in, and does it lose electrons easily?') },
        keyPoints: [
          { svg: figForms, alt: q('Iodine có nhiều dạng khác nhau.', 'Iodine comes in many forms.'), text: q('I₂ có màu, ion thì không.', 'I₂ is coloured; the ions are not.') },
          { svg: figStable, alt: q('Iodate bền hơn iodide.', 'Iodate outlasts iodide.'), text: q('Khó bị oxi hoá thêm.', 'It hardly oxidises further.') },
          { svg: figLid, alt: q('Giữ muối khô và kín.', 'Keep salt dry and closed.'), text: q('Nêm vừa phải mỗi ngày.', 'Use a moderate amount daily.') }
        ],
        links: [
          { lesson: 'c10-redox', note: q('Con đã biết số oxi hoá cho thấy chất nào nhường, chất nào nhận electron. Nhờ nó, mình hiểu vì sao iodate bền.', 'You know oxidation numbers show who gives and who takes electrons. They explain why iodate lasts.') }
        ]
      },
      practice: {
        questions: [
          mc('c10io-p1', 'find-error',
            q('Bạn nói: “I-ốt là thuốc sát trùng, độc lắm, đừng ăn muối i-ốt.” Nhầm ở đâu?', 'A friend says, “Iodine is an antiseptic, a poison, so do not eat iodised salt.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai thứ ấy có cùng dạng và cùng lượng không?', 'Are they the same form and the same amount?')],
              [q('Phải nói là uống thuốc sát trùng cũng được', 'It should say drinking antiseptic is fine'), q('Chai đó ghi dùng ngoài da hay để uống?', 'Does that bottle say for skin or for drinking?')],
              [q('Phải nói i-ốt chỉ độc vào ngày mưa, ngày nắng thì hiền như cục bột', 'It should say iodine is poison on rainy days and sweet as pie on sunny ones'), q('Thời tiết có đổi được chất không?', 'Does weather change a substance?')],
              [q('Chai sát trùng chứa nhiều I₂, muối chỉ có chút xíu iodate', 'The antiseptic holds plenty of I₂; salt has a trace of iodate'), q('Khác dạng, khác lượng thì tác dụng khác.', 'Another form and amount, another effect.'), true]
            ],
            q('Chai sát trùng thì tuyệt đối không uống. Muối i-ốt thì ăn hằng ngày được.', 'Never drink the antiseptic. Iodised salt is fine every day.'),
            { svg: figP1, alt: q('Chai thuốc sát trùng.', 'A bottle of antiseptic.') }),
          mc('c10io-p2', 'what-if',
            q('Giả sử nhà máy trộn thẳng I₂ vào muối thay vì iodate. Bịch muối sẽ ra sao?', 'Suppose the factory mixed I₂ itself into salt in place of iodate. What would the bag be like?'),
            [
              [q('Trắng và bền hơn', 'Whiter and longer lasting'), q('I₂ có màu gì?', 'What colour is I₂?')],
              [q('Không khác gì', 'No different'), q('I₂ có dễ bay hơi không?', 'Does I₂ evaporate easily?')],
              [q('Muối ngả nâu tím, có mùi, rồi nhạt dần', 'The salt turns brownish violet, smells, then fades'), q('I₂ có màu và bay hơi ngay ở nhiệt độ phòng.', 'I₂ is coloured and evaporates even at room temperature.'), true],
              [q('Muối biến thành kẹo nho, trẻ con cả xóm xếp hàng xin mỗi đứa một muỗng', 'The salt becomes grape candy and children queue for a spoonful each'), q('Màu tím có làm muối ngọt lên không?', 'Does violet make salt sweet?')]
            ],
            q('Vì vậy người ta phải tìm một dạng vừa không màu vừa khó bay hơi.', 'That is why people looked for a form with no colour that does not evaporate.'),
            { svg: figP2, alt: q('Hũ muối có hạt tím.', 'A jar of salt with violet grains.') }),
          mc('c10io-p3', 'explain',
            q('Muốn cả nước đủ i-ốt, người ta chọn trộn vào muối mà không trộn vào kẹo hay nước ngọt. Vì sao?', 'To give a whole country enough iodine, people chose salt, not sweets or soft drinks. Why?'),
            [
              [q('Muối trắng nên nhìn sạch', 'Salt is white and looks clean'), q('Đường cũng trắng mà?', 'Sugar is white too, is it not?')],
              [q('Nhà nào cũng dùng, mỗi ngày một lượng gần như nhau', 'Every home uses it, in much the same daily amount'), q('Vậy thì tính liều cho cả nước mới được.', 'So one dose can be worked out for everyone.'), true],
              [q('Muối tự có sẵn nhiều i-ốt', 'Salt naturally holds plenty'), q('Nếu có sẵn thì cần trộn thêm làm gì?', 'If so, why add any?')],
              [q('Kẹo không tan được', 'Sweets do not dissolve'), q('Con ngậm kẹo thì nó đi đâu?', 'What happens to a sweet in your mouth?')]
            ],
            q('Kẹo mà trộn thì bạn ăn nhiều sẽ thừa, bạn không ăn sẽ thiếu.', 'With sweets, those who eat many get too much and those who eat none get too little.'),
            { svg: figP3, alt: q('Mâm cơm gia đình.', 'A family meal.') }),
          {
            id: 'c10io-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi kilôgam muối có 25 mg iodine. Cả ngày Nam ăn 4 g muối ấy. Nam nhận bao nhiêu microgam iodine? (mg bằng một nghìn microgam)', 'Each kilogram of salt holds 25 mg of iodine. Nam eats 4 g of it in a day. How many micrograms of iodine is that? (A mg is a thousand micrograms)'),
            figure: { svg: figP4, alt: q('Muỗng muối.', 'A spoon of salt.') },
            answer: 100, tolerance: 0, unit: q('microgam', 'micrograms'),
            commonErrors: [
              { value: 0.1, feedback: q('Đó là mg. Đề hỏi đơn vị nào?', 'That is in mg. Which unit does the question ask for?') },
              { value: 6.25, feedback: q('Con chia hai số cho nhau. Trong một gam muối có bao nhiêu iodine?', 'You divided one by the other. How much iodine is in one gram of salt?') }
            ],
            wrongFeedback: q('Tìm lượng iodine trong một gam muối trước.', 'Find the iodine in one gram of salt first.'),
            hint: q('Nhân với số gam, rồi đổi ra microgam.', 'Multiply by the grams, then change to micrograms.'),
            explain: q('Người lớn cần khoảng một trăm rưỡi. Phần còn lại đến từ cá, tôm, trứng, sữa, rong biển.', 'Adults need about one and a half times that. The rest comes from fish, prawns, eggs, milk and seaweed.')
          },
          {
            id: 'c10io-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của i-ốt: xếp thứ tự.', 'The journey of iodine: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhà máy phun dung dịch iodate lên muối', 'The factory sprays iodate solution on salt') },
              { text: q('Muối được nêm vào canh', 'The salt goes into the soup') },
              { text: q('Ruột hấp thu, cơ thể đổi nó thành iodide', 'The gut absorbs it and the body turns it to iodide') },
              { text: q('Tuyến giáp lấy iodide làm hormone', 'The thyroid takes iodide to build its hormone') }
            ],
            wrongFeedback: q('Trước khi vào bếp nó ở đâu?', 'Where was it before the kitchen?'),
            hint: q('Nhà máy, nồi canh, ruột, cổ.', 'Factory, soup, gut, neck.'),
            explain: q('Phần dư đi ra theo nước tiểu. Muốn biết một vùng đủ i-ốt không, người ta đo nước tiểu.', 'The surplus leaves in urine. To see if a region gets enough, people test urine.')
          },
          mc('c10io-p6', 'compute',
            q('Phân tử khối của KIO₃ là 214, riêng iodine góp 127. Nhà máy cần 635 mg iodine thì phải cân bao nhiêu mg KIO₃?', 'KIO₃ has molecular mass 214, of which iodine makes up 127. A factory needs 635 mg of iodine. How many mg of KIO₃ must it weigh?'),
            [
              [q('1 070 mg', '1 070 mg'), q('Iodine chỉ là một phần, nên phải cân nhiều hơn.', 'Iodine is just part of it, so more must be weighed.'), true],
              [q('377 mg', '377 mg'), q('Con được ít hơn cả lượng iodine cần. Có hợp lí không?', 'That is less than the iodine needed. Does it make sense?')],
              [q('722 mg', '722 mg'), q('Con cộng thêm phần K và O của một phân tử. Mà ở đây có mấy phân tử?', 'You added K and O for one molecule. Is there just one here?')],
              [q('635 mg', '635 mg'), q('Cả khối bột đó đều là iodine sao?', 'Is all that powder iodine?')]
            ],
            q('Trong KIO₃, iodine có số oxi hoá rất cao, là +5. Vì vậy nó khó nhường thêm electron.', 'In KIO₃ iodine has a very high oxidation number, +5. So it hardly gives any more electrons.'),
            { svg: figP6, alt: q('Ion iodate.', 'An iodate ion.') })
        ]
      },
      apply: {
        intro: q('Hũ muối cạnh bếp, đống tro, và lời khuyên của dì.', 'A salt jar by the stove, a heap of ash, and an aunt’s advice.'),
        questions: [
          mc('c10io-a1', 'real-world',
            q('Hũ muối i-ốt nhà Lan để hở cạnh bếp lửa, ẩm và vón cục. Con giúp Lan thế nào?', 'Lan’s iodised salt sits open beside the stove, damp and lumpy. How do you help?'),
            [
              [q('Đổi sang hũ khô có nắp kín, để xa bếp, mua gói nhỏ dùng mau hết', 'Use a dry jar with a tight lid, away from the stove, and buy small packs'), q('Nêm gần cuối lúc nấu cũng giữ được nhiều hơn.', 'Seasoning near the end of cooking keeps more too.'), true],
              [q('Ăn mặn gấp đôi để bù', 'Eat twice as much salt to make up'), q('Ăn mặn nhiều thì huyết áp ra sao?', 'What does a lot of salt do to blood pressure?')],
              [q('Đổ thêm nước cho tan cục', 'Add water to loosen the lumps'), q('Nước làm i-ốt giữ được lâu hơn hay mau mất hơn?', 'Does water help iodine stay or go?')],
              [q('Mở quạt cho hũ muối mát, chiều chiều dắt nó đi dạo cho khỏi vón cục vì buồn', 'Fan the jar to cool it and take it for evening walks so it will not lump up from sadness'), q('Hũ muối có buồn không?', 'Can a salt jar be sad?')]
            ],
            q('Muối vón cục vẫn ăn được. Chỉ là phần i-ốt trong đó có thể đã vơi.', 'Lumpy salt is still fine to eat. It may just have less iodine left.'),
            { svg: figA1, alt: q('Hũ muối hở cạnh lửa.', 'An open salt jar by a flame.') }),
          mc('c10io-a2', 'connect',
            q('Củi cháy được. Tro thì đốt hoài cũng không cháy thêm. Giống điều gì trong bài?', 'Firewood burns. Ash will not burn however long you hold a flame to it. What in the lesson is this like?'),
            [
              [q('I₂ làm tinh bột đổi màu', 'I₂ colouring starch'), q('Tro có làm cơm đổi màu không?', 'Does ash colour rice?')],
              [q('Muối để ẩm bị vón cục', 'Damp salt going lumpy'), q('Ở đây có hơi nước không?', 'Is there moisture here?')],
              [q('Trộn vào món ai cũng ăn', 'Adding it to food all people eat'), q('Có ai ăn tro không?', 'Does anyone eat ash?')],
              [q('Đã nhường gần hết electron thì khó bị oxi hoá nữa', 'Having given up its electrons, it hardly oxidises further'), q('Iodate cũng như tro: không khí hết đường làm khó nó.', 'Iodate is like ash: air can do little more to it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tro không quay lại thành củi, còn iodate vào cơ thể lại đổi về iodide.', 'The picture breaks at one point: ash never turns back to wood, but in the body iodate returns to iodide.'),
            { svg: figA2, alt: q('Đống tro.', 'A heap of ash.') }),
          {
            id: 'c10io-a3', type: 'open', kind: 'explain',
            prompt: q('Dì nói: “Muối hồng tự nhiên có đủ khoáng, nhà mình bỏ muối i-ốt đi.” Con nói gì?', 'Your aunt says, “Pink salt is natural and full of minerals. Let us stop using iodised salt.” What do you say?'),
            figure: { svg: figA3, alt: q('Hũ muối hồng.', 'A jar of pink salt.') },
            points: [
              q('Muối hồng thường không được thêm i-ốt, nên dễ thiếu.', 'Pink salt usually has no added iodine, so we may fall short.'),
              q('Khoáng trong đó rất ít; muối nào cũng nên ăn vừa phải.', 'Its minerals are tiny; any salt should be eaten in moderation.'),
              q('Đọc nhãn; ai có bệnh tuyến giáp thì hỏi bác sĩ.', 'Read the label; anyone with thyroid illness should ask a doctor.')
            ],
            model: q('Con nói: “Dì ơi, muối hồng đẹp thiệt mà thường không có thêm i-ốt.” Thiếu i-ốt lâu ngày thì dễ bướu cổ, em bé trong bụng mẹ càng cần. Mấy khoáng trong muối hồng ít lắm. Mình coi nhãn, giữ muối i-ốt để nấu hằng ngày, nêm vừa thôi. Ai có bệnh tuyến giáp thì hỏi bác sĩ.', 'I say, “Pink salt is pretty, but it usually has no added iodine.” A long lack can cause goitre, and babies in the womb need it even more. The minerals in pink salt are tiny. Let us read labels, cook with iodised salt and use little. Anyone with thyroid illness should ask a doctor.'),
            explain: q('Chữ “tự nhiên” không cho biết trong đó có đủ thứ mình cần hay không.', 'The word “natural” does not tell you whether it holds what you need.')
          }
        ],
        mission: q('Lấy hai chén nhỏ, mỗi chén một muỗng muối. Một chén đậy kín, một chén để hở qua đêm trong bếp. Đoán trước sáng mai chén nào ẩm và vón cục hơn. Vì sao chén ấy dễ mất i-ốt hơn?', 'Take two small bowls with a spoon of salt each. Cover one tightly and leave the other open in the kitchen overnight. Guess first which will be damper and lumpier. Why would that one lose iodine more easily?')
      },
      review: {
        cards: [
          { id: 'c10io-r1', front: q('Trong muối, iodine ở dạng nào?', 'What form is iodine in, in salt?'), back: q('Ion iodate, không màu.', 'The colourless iodate ion.') },
          { id: 'c10io-r2', front: q('Chất nào làm tinh bột hoá xanh?', 'What turns starch blue?'), back: q('I₂.', 'I₂.') },
          { id: 'c10io-r3', front: q('Vì sao iodate bền hơn iodide?', 'Why does iodate outlast iodide?'), back: q('Nó đã nhường electron từ trước.', 'It gave up its electrons already.') },
          { id: 'c10io-r4', front: q('Giữ muối thế nào?', 'How should salt be kept?'), back: q('Khô, kín, xa bếp.', 'Dry, closed, away from the stove.') },
          { id: 'c10io-r5', front: q('Thiếu i-ốt lâu thì sao?', 'What does a long lack cause?'), back: q('Dễ bị bướu cổ.', 'Goitre becomes likely.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
