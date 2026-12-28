/* Lesson: c10-glow — Phát quang hoá học (Hoá học 10, năng lượng hoá học, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-glow/cold-light'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LM = '#a3e635', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function fly(x) { return '<ellipse cx="' + (x + 16) + '" cy="64" rx="15" ry="10" fill="#475569" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 42) + '" cy="64" rx="13" ry="10" fill="' + LM + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 10) + ',52 L' + (x + 2) + ',42 M' + (x + 20) + ',52 L' + (x + 26) + ',38', INK, 3); }
  function levels(x) { return path('M' + x + ',88 H' + (x + 50) + ' M' + x + ',44 H' + (x + 50), INK, 4); }
  function stick(x, c) { return rect(x, 36, 14, 56, c, 7); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(fly(58) + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBond = centred(ball(66, 50, 9, BL) + ball(84, 50, 9, RD) + path('M102,56 V84 M94,76 L102,86 L110,76', INK, 4) + ball(122, 84, 9, BL) + ball(142, 84, 9, RD), 96);
  var figHeat = centred(rect(58, 48, 44, 44, '#cbd5e1', 4) + path('M68,40 V32 M80,40 V32 M92,40 V32', RD, 4), 120);
  var figLight = centred(ball(80, 66, 16, LM) + path('M80,42 V34 M100,56 L108,50 M60,56 L52,50 M100,76 L108,82 M60,76 L52,82', '#ca8a04', 4), 120);

  /* learning part 2 */
  var figPass = centred(ball(68, 64, 12, '#fdba74') + path('M86,64 H106 M99,57 L107,64 L99,71', RD, 4) + ball(126, 64, 12, LM), 103);
  var figUp = centred(levels(56) + path('M81,80 V56 M74,63 L81,54 L88,63', RD, 4), 119);
  var figDrop = centred(levels(56) + path('M81,52 V78 M74,70 L81,80 L88,70', BL, 4) + path('M112,66 Q118,56 124,66 Q130,76 136,66', GN, 4), 104);

  /* learning part 3 */
  var figLamp = centred(fly(58), 114);
  var figUse = centred(rect(58, 72, 60, 18, '#e2e8f0', 3) + ball(76, 58, 5, '#60a5fa') + ball(98, 54, 5, '#60a5fa'), 112);

  /* questions */
  var figC1 = card(stick(78, '#cbd5e1') + path('M62,50 Q56,64 62,78 M108,50 Q114,64 108,78', INK, 3) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figC2 = card(stick(58, '#4ade80') + stick(82, '#f87171') + stick(106, '#facc15') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP1 = card(rect(74, 36, 14, 56, LM, 7) + path('M108,42 V74', BL, 7) + '<circle cx="108" cy="82" r="8" fill="' + BL + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP2 = card(ball(70, 64, 14, '#fdba74') + ball(106, 64, 14, '#93c5fd') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP3 = card(rect(56, 66, 30, 26, '#e2e8f0', 3) + rect(64, 50, 12, 14, '#475569', 2) + path('M94,52 L112,46 M94,58 H114 M94,64 L112,70', '#60a5fa', 3) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP4 = card(fly(58) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(levels(56) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figA1 = card(ball(78, 60, 22, '#fed7aa') + '<circle cx="70" cy="56" r="3" fill="' + INK + '"/><circle cx="86" cy="56" r="3" fill="' + INK + '"/>' + path('M70,70 H86', INK, 3) + path('M90,82 L112,92', LM, 9) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA2 = card(path('M56,46 H78 V68 H100 V90 H122', INK, 4) + ball(67, 35, 6, '#f87171') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 46, 42, 46, '#e0f2fe', 7) + rect(68, 35, 34, 9, '#94a3b8', 2) + '<circle cx="77" cy="62" r="4" fill="#65a30d"/><circle cx="93" cy="76" r="4" fill="#65a30d"/>' + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(68, 64, 12, '#fdba74') + path('M86,64 H106 M99,57 L107,64 L99,71', RD, 4) + ball(126, 64, 12, LM), 103);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-glow',
    version: 1,
    minutes: 45,
    summary: q('Vài phản ứng nhả năng lượng ra thành ánh sáng thay vì chỉ làm nóng. Cần một chất nhận năng lượng, rồi electron của nó rơi về và phát sáng.', 'A few reactions give out light instead of just heat. Something must take the energy; its electrons then drop back and shine.'),
    terms: [q('phát quang hoá học', 'chemiluminescence'), q('phát quang sinh học', 'bioluminescence'), q('trạng thái kích thích', 'excited state'), q('chất màu huỳnh quang', 'fluorescent dye')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Siêu Phá Phách', verified: '2026-12-27', title: q('Vì sao que phát sáng tự sáng được?', 'Why can a glow stick shine by itself? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=GTgwDSeNUE0' },
      { kind: 'video', lang: 'en', source: 'BrainStuff - HowStuffWorks', verified: '2026-12-27', title: q('Khoa học về que phát sáng (tiếng Anh)', 'The science of glow sticks'), url: 'https://www.youtube.com/watch?v=uJgNTeBWhDk' }
    ],
    steps: {
      hook: {
        scenario: q('Bóng đèn dây tóc sáng thì nóng bỏng tay. Một con đom đóm đậu lên tay con, chớp sáng liên tục.', 'A filament bulb gets hot enough to burn you. A firefly lands on your hand, flashing on and off.'),
        prompt: q('Tay con thấy sao, và vì sao?', 'What does your hand feel, and why?'),
        figure: { svg: figHook, alt: q('Con đom đóm.', 'A firefly.') },
        options: [
          { text: q('Nóng ran, vì cái gì sáng thì cũng phải nóng', 'Quite hot, as whatever shines has to be hot') },
          { text: q('Ấm, vì bụng nó có một ngọn lửa nhỏ xíu', 'Warm, for its belly holds a tiny flame') },
          { text: q('Không thấy nóng, vì nó sáng mà không cần nóng', 'Not hot, since it shines without needing heat') }
        ],
        answer: 2,
        reveal: q('Dây tóc phải nóng hơn hai nghìn độ mới sáng, và phần lớn điện thành nhiệt. Đom đóm đi đường khác: hai chất trong bụng nó phản ứng, năng lượng ra thẳng thành ánh sáng. Vẫn có chút nhiệt, nhưng ít quá nên tay con không nhận ra.', 'A filament must pass two thousand degrees to shine, and most of its power ends as heat. A firefly goes another way: two substances in its belly react and energy leaves straight as light. There is a little heat, far too little for your hand to notice.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-glow/cold-light',
        tasks: [
          { id: 'c10gl-t1', auto: true, text: q('Mở Ánh sáng này từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where this light comes from. Get 4 cases right on the first guess.') },
          { id: 'c10gl-t2', auto: true, text: q('Mở Có sáng không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it glow. Get 4 cases right on the first guess.') },
          { id: 'c10gl-t3', auto: false, text: q('Rọi đèn pin một phút vào ngôi sao dạ quang hay mặt đồng hồ dạ quang, rồi tắt đèn. Bao lâu thì mờ hẳn? Kể rồi đánh dấu.', 'Shine a torch for a minute on a glow star or a luminous clock face, then go dark. How long till it fades? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Năng lượng đi ra bằng đường nào', 'Which way the energy leaves'), items: [
              { svg: figBond, alt: q('Hai chất đổi cặp.', 'Two substances changing partners.'), text: q('Nhiều phản ứng **nhả năng lượng**: chất mới ở **mức năng lượng thấp hơn** chất cũ.', 'Many reactions **give out energy**: the new substances sit at a **lower energy** than the old.') },
              { svg: figHeat, alt: q('Cốc nóng lên.', 'A beaker warming up.'), text: q('Thường năng lượng ấy làm các phân tử **chuyển động nhanh hơn**. Ta thấy **nóng**.', 'Usually that energy makes molecules **move faster**. We feel it as **heat**.') },
              { svg: figLight, alt: q('Một hạt toả sáng.', 'A particle shining.'), text: q('Vài phản ứng đi đường khác: nhả ra **ánh sáng**. Đó là **phát quang hoá học**.', 'A few take another way out: they give **light**. That is **chemiluminescence**.') }
          ] },
          { type: 'check', question: mc('c10gl-c1', 'predict',
            q('Que phát sáng đã sáng suốt đêm, giờ tắt hẳn. Con lắc thật mạnh. Chuyện gì xảy ra?', 'A glow stick shone all night and has now gone out. You shake it hard. What happens?'),
            [
              [q('Nó sáng lại như mới, vì lắc mạnh là nạp thêm năng lượng cho nó', 'It shines like new, since hard shaking loads it with energy again'), q('Lắc có tạo ra chất mới để phản ứng không?', 'Does shaking make new stuff to react?')],
              [q('Vẫn tối', 'It stays dark'), q('Chất tham gia đã dùng hết, không còn gì để phản ứng.', 'The reactants are used up; nothing is left to react.'), true],
              [q('Nó đổi màu', 'It changes colour'), q('Màu thấy được khi que còn sáng hay đã tắt?', 'Do you see its colour lit, or out?')],
              [q('Nó nóng lên rồi phồng ra, vì phản ứng quay ngược trở lại', 'It heats up and swells, because the reaction starts running backwards'), q('Tro có tự biến lại thành giấy không?', 'Does ash turn back into paper by itself?')]
            ],
            q('Que chỉ dùng một lần. Hết sáng thì bỏ vào thùng rác, đừng cắt ra: bên trong có ống thuỷ tinh vỡ.', 'A stick works just once. When it is spent, bin it and do not cut it open: there is broken glass inside.'),
            { svg: figC1, alt: q('Que đã tắt.', 'A spent stick.') }) },
          { type: 'chain', title: q('Ai làm ra ánh sáng', 'What makes the light'), items: [
              { svg: figPass, alt: q('Năng lượng trao qua chất màu.', 'Energy handed to a dye.'), text: q('Phản ứng tạo một chất **kém bền**. Nó vỡ ra và **trao năng lượng** cho phân tử đứng cạnh.', 'The reaction makes an **unstable** substance. It breaks and **hands its energy** to a molecule nearby.') },
              { svg: figUp, alt: q('Electron lên mức cao.', 'An electron going up.'), text: q('Phân tử ấy nhận năng lượng, một **electron nhảy lên mức cao**: **trạng thái kích thích**.', 'That molecule takes it, and an **electron jumps to a higher level**: an **excited state**.') },
              { svg: figDrop, alt: q('Electron rơi về, sóng ánh sáng đi ra.', 'An electron falls and a light wave leaves.'), text: q('Nó ở trên ấy rất ngắn. Khi **trở lại mức thấp**, electron thả ra **một photon**.', 'It stays up there very briefly. On **returning to the low level**, the electron lets out **one photon**.') }
          ] },
          { type: 'check', question: mc('c10gl-c2', 'explain',
            q('Que xanh, que đỏ, que vàng đều chứa cùng hai chất phản ứng. Vì sao màu lại khác nhau?', 'Green, red and yellow sticks hold the same two reactants. Why do their colours differ?'),
            [
              [q('Vì que đỏ nóng hơn', 'Because the red one is hotter'), q('Con cầm thử, que nào nóng?', 'Hold them: is any of them hot?')],
              [q('Vì que đỏ để lâu hơn', 'Because the red one is older'), q('Mua cùng ngày thì chúng có cùng màu không?', 'Bought on one day, would they match?')],
              [q('Vì mỗi que pha một chất màu khác', 'Because each holds a different dye'), q('Bậc năng lượng của chất màu quyết định màu sáng.', 'The dye’s energy steps decide the colour.'), true],
              [q('Vì vỏ nhựa nhuộm ba màu, còn ánh sáng bên trong thì que nào cũng trắng', 'Because the plastic is tinted in three colours while the light inside is white in all'), q('Que bọc nhựa trong suốt thì sáng màu gì?', 'What colour shines from a clear plastic one?')]
            ],
            q('Bậc cao thì ra ánh sáng xanh, bậc thấp thì ra ánh sáng đỏ. Vỏ nhựa màu, nếu có, chỉ làm màu đậm thêm.', 'A tall step gives blue light, a low one gives red. Tinted plastic, if any, just deepens the colour.'),
            { svg: figC2, alt: q('Ba que ba màu.', 'Three sticks in three colours.') }) },
          { type: 'chain', title: q('Trong đời thật', 'In real life'), items: [
              { svg: figLamp, alt: q('Đom đóm.', 'A firefly.'), text: q('Đom đóm dùng **luciferin**, **oxygen**, **ATP** và một **enzyme**. Nhiều sinh vật **biển sâu** cũng tự sáng.', 'Fireflies use **luciferin**, **oxygen**, **ATP** and an **enzyme**. Many **deep-sea** creatures glow too.') },
              { svg: figUse, alt: q('Vết loé xanh trên sàn.', 'Blue flashes on a floor.'), text: q('Người ta dùng cách này để **tìm vết máu**, thử **bệnh trong phòng xét nghiệm**, làm **đèn cứu hộ không tia lửa**.', 'People use it to **find blood traces**, run **medical lab tests** and make **spark-free rescue lights**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ hai mức cho dễ nhìn. Phân tử thật có rất nhiều mức sát nhau, nên màu trải thành một dải.', 'Two levels are drawn to keep it clear. Real molecules have many close levels, so the colour spreads into a band.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này sáng vì nóng, vì phản ứng, hay vì được rọi đèn?', 'Ask: does it shine from heat, from a reaction, or because a lamp lit it?') },
        keyPoints: [
          { svg: figLight, alt: q('Một hạt toả sáng.', 'A particle shining.'), text: q('Vài phản ứng nhả ánh sáng, không chỉ nhả nhiệt.', 'A few reactions give light, not just heat.') },
          { svg: figPass, alt: q('Trao năng lượng.', 'Handing over energy.'), text: q('Cần một chất đứng ra nhận năng lượng.', 'Something must be there to take the energy.') },
          { svg: figDrop, alt: q('Electron trở lại.', 'An electron returning.'), text: q('Khoảng cách giữa hai mức quyết định màu.', 'The gap between levels sets the colour.') }
        ],
        links: [
          { lesson: 'c10-enthalpy', note: q('Con đã biết phản ứng toả nhiệt nhả năng lượng. Bài này xem khi nào năng lượng ấy đi ra thành ánh sáng.', 'You know exothermic reactions release energy. This lesson asks when that energy leaves as light.') },
          { lesson: 'c10-orbitals', note: q('Con đã biết electron nằm ở các mức năng lượng. Ở đây nó nhảy lên rồi trở xuống, và ánh sáng sinh ra từ đó.', 'You know electrons sit at energy levels. Here one jumps up and comes back down, and that is where the light is born.') }
        ]
      },
      practice: {
        questions: [
          mc('c10gl-p1', 'find-error',
            q('Bạn con cầm que đang sáng, nói: “Mát rượi! Vậy là nó tạo ra năng lượng từ số không.” Bạn nhầm ở đâu?', 'Your friend holds a lit stick: “It is cool! So it makes energy out of nothing.” Where is the slip?'),
            [
              [q('Que thật ra rất nóng, nhưng vỏ nhựa dày đã che hết nên tay không thấy', 'The stick is really very hot, but thick plastic hides it all from your hand'), q('Đặt nhiệt kế sát que thì số tăng nhiều không?', 'Would a thermometer on it climb much?')],
              [q('Không nhầm, ánh sáng không phải là năng lượng', 'No slip, for light is not energy'), q('Pin mặt trời chạy được nhờ gì?', 'What does a solar panel run on?')],
              [q('Que hút nhiệt của tay', 'The stick draws heat from your hand'), q('Để que trên bàn, không ai cầm, nó có tắt không?', 'Left on a table, does it go out?')],
              [q('Năng lượng có sẵn trong các chất, giờ đổi sang ánh sáng', 'The energy was in the substances and now turns into light'), q('Phản ứng chỉ đổi dạng năng lượng, không tạo thêm.', 'A reaction changes energy’s form; it adds none.'), true]
            ],
            q('Que cũng có ấm lên chút xíu, tay khó nhận ra. Ánh sáng của nó yếu hơn bóng đèn rất nhiều.', 'The stick does warm a tiny bit, too little to feel. Its light is far weaker than a bulb’s.'),
            { svg: figP1, alt: q('Que sáng và nhiệt kế.', 'A lit stick and a thermometer.') }),
          mc('c10gl-p2', 'what-if',
            q('Nếu nhà máy quên cho chất màu, que chỉ còn hai chất phản ứng, thì sao khi con bẻ que?', 'What if the factory forgets the dye, leaving just the two reactants, and you snap the stick?'),
            [
              [q('Que sáng trắng rực', 'It shines bright white'), q('Ánh sáng trong que do chất nào nhả ra?', 'Which substance gives out the light?')],
              [q('Không có phản ứng nào', 'There is no reaction'), q('Hai chất phản ứng có cần chất màu để gặp nhau không?', 'Do the two need a dye to meet?')],
              [q('Phản ứng vẫn chạy mà gần như không sáng', 'It reacts, yet hardly glows'), q('Năng lượng không có ai nhận, đành thành nhiệt.', 'Nothing takes the energy, so it goes to heat.'), true],
              [q('Que nổ tung ngay lập tức, vì năng lượng bị nhốt lại không thoát ra được', 'It bursts at once, since the energy is trapped with no way to get out'), q('Năng lượng còn cách nào khác để ra ngoài không?', 'Has the energy another way out?')]
            ],
            q('Vì vậy muốn có ánh sáng thì cần đủ hai điều: phản ứng nhả đủ năng lượng, và có chất nhận rồi biến nó thành ánh sáng.', 'So light needs two things: a reaction that gives enough energy, and something to take it and turn it into light.'),
            { svg: figP2, alt: q('Hai chất, thiếu chất thứ ba.', 'Two substances, the third missing.') }),
          mc('c10gl-p3', 'explain',
            q('Sàn nhà đã lau sạch vết máu. Người khám nghiệm phun luminol, tắt đèn, chỗ ấy loé xanh. Vì sao?', 'A floor was wiped clean of blood. An investigator sprays luminol, turns off the light, and the spot flashes blue. Why?'),
            [
              [q('Vì máu khô tự phát sáng, chỉ là ban ngày trời sáng quá nên không ai để ý thấy', 'Because dried blood glows by itself and people just fail to notice it in bright daylight'), q('Vết đứt tay của con có sáng trong tối không?', 'Does a cut of yours glow in the dark?')],
              [q('Vì chút sắt còn sót lại làm phản ứng chạy nhanh hẳn', 'Because a trace of iron left there speeds the reaction greatly'), q('Hồng cầu có hemoglobin, mà hemoglobin thì có sắt.', 'Red cells hold haemoglobin, and that holds iron.'), true],
              [q('Vì luminol là sơn xanh', 'Because luminol is blue paint'), q('Sơn thì phải thấy cả lúc bật đèn chứ?', 'Would paint not show with the light on?')],
              [q('Vì sàn nhà còn ướt', 'Because the floor is damp'), q('Vậy cả sàn ướt có sáng hết không?', 'Then would the whole wet floor glow?')]
            ],
            q('Thuốc tẩy và vài kim loại cũng làm luminol sáng, nên người ta phải thử thêm cách khác rồi mới kết luận.', 'Bleach and some metals make luminol glow too, so other tests are needed before anyone decides.'),
            { svg: figP3, alt: q('Bình xịt.', 'A spray bottle.') }),
          {
            id: 'c10gl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đo ở đom đóm: cứ 100 phân tử luciferin phản ứng thì 41 phân tử cho ra ánh sáng. Có 2500 phân tử phản ứng. Bao nhiêu phân tử không cho ánh sáng?', 'Measured in fireflies: of every 100 luciferin molecules that react, 41 give light. If 2500 react, how many give no light?'),
            figure: { svg: figP4, alt: q('Con đom đóm.', 'A firefly.') },
            answer: 1475, tolerance: 0, unit: q('phân tử', 'molecules'),
            commonErrors: [
              { value: 1025, feedback: q('Đó là số phân tử có cho ánh sáng. Đề hỏi số nào?', 'That is how many do give light. Which number is asked for?') },
              { value: 2459, feedback: q('Con trừ thẳng 41. Trong 2500 có mấy lần 100?', 'You took away 41 just once. How many hundreds are in 2500?') }
            ],
            wrongFeedback: q('Tìm số phân tử có cho ánh sáng trước.', 'First find how many give light.'),
            hint: q('2500 : 100 × 41 = 1025.', '2500 ÷ 100 × 41 = 1025.'),
            explain: q('2500 − 1025 = 1475. Phần này thành nhiệt. Sách cũ hay ghi đom đóm đạt gần 90%; năm 2008 đo lại chỉ còn 41%, vẫn là rất cao.', '2500 − 1025 = 1475. Those give heat. Older books say nearly 90%; a new measurement in 2008 found 41%, still very high.')
          },
          {
            id: 'c10gl-p5', type: 'order', kind: 'predict',
            prompt: q('Con bẻ que nghe cái “tách”. Trong que xảy ra gì? Xếp thứ tự.', 'You snap a stick: click. What happens inside? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ống thuỷ tinh gãy, hai chất lỏng trộn vào nhau', 'The glass tube breaks and the two liquids mix') },
              { text: q('Chúng phản ứng, tạo một chất kém bền chứa nhiều năng lượng', 'They react and make an unstable, energy-rich substance') },
              { text: q('Chất ấy vỡ ra, trao năng lượng cho chất màu', 'It falls apart and hands its energy to the dye') },
              { text: q('Chất màu nhả ánh sáng', 'The dye gives out light') }
            ],
            wrongFeedback: q('Phải có phản ứng trước thì mới có năng lượng để trao.', 'There must be a reaction before there is energy to hand over.'),
            hint: q('Trộn, phản ứng, trao, sáng.', 'Mix, react, hand over, shine.'),
            explain: q('Một chất là hydrogen peroxide, chất kia là một ester. Lắc đều thì trộn nhanh nên sáng đều hơn.', 'One liquid is hydrogen peroxide, the other an ester. Shaking mixes them fast, so the glow is even.')
          },
          mc('c10gl-p6', 'compute',
            q('Một phản ứng nhả 300 kJ mỗi mol. Chất màu cần 240 kJ mỗi mol để cho ánh sáng xanh lá. Mỗi mol còn lại mấy kJ thành nhiệt?', 'A reaction gives out 300 kJ per mole. A dye needs 240 kJ per mole to give green light. How many kJ per mole are left as heat?'),
            [
              [q('60 kJ', '60 kJ'), q('300 − 240 = 60.', '300 − 240 = 60.'), true],
              [q('540 kJ', '540 kJ'), q('Con cộng. Nhiệt có lớn hơn cả phần phản ứng nhả không?', 'You added. Can the heat exceed all that was released?')],
              [q('240 kJ', '240 kJ'), q('Đó là phần đi ra thành ánh sáng.', 'That is the part that leaves as light.')],
              [q('300 kJ', '300 kJ'), q('Đó là tất cả. Phần ánh sáng lấy đi đâu rồi?', 'That is all of it. Where did the light’s share go?')]
            ],
            q('Phản ứng nhả ít hơn 240 kJ thì chỉ đủ cho ánh sáng đỏ hoặc không sáng. Vì vậy phần lớn phản ứng chỉ làm nóng.', 'With under 240 kJ there would be just enough for red light, or none. That is why most reactions merely warm things up.'),
            { svg: figP6, alt: q('Hai bậc năng lượng.', 'Two energy levels.') })
        ]
      },
      apply: {
        intro: q('Que bị cắn thủng, viên bi trên cầu thang, và lọ đom đóm.', 'A bitten stick, a marble on the stairs, and a jar of fireflies.'),
        questions: [
          mc('c10gl-a1', 'real-world',
            q('Đêm hội, em nhỏ cắn thủng que phát sáng, nước dính miệng và bắn vào mắt. Con làm gì?', 'At a night fair a small child bites through a glow stick. The liquid is on the lips and in an eye. What do you do?'),
            [
              [q('Gọi người lớn, rửa mắt bằng nước sạch 15 phút, lau miệng', 'Call an adult, rinse the eye with clean water for 15 minutes, wipe the mouth'), q('Chất ấy làm rát, rửa sớm thì đỡ.', 'The liquid stings; early rinsing helps.'), true],
              [q('Móc họng cho em nôn hết ra rồi cho em uống thật nhiều sữa để giải độc', 'Make the child throw up everything, then give lots of milk to undo the poison'), q('Nôn ra thì họng bị rát thêm mấy lần?', 'How many more times would the throat be stung?')],
              [q('Kệ, nước ấy uống được', 'Leave it, the liquid is drinkable'), q('Trên bao có ghi là để uống không?', 'Does the packet say it is a drink?')],
              [q('Dụi mắt cho nước chảy ra', 'Rub the eye to bring tears'), q('Trong nước có thể lẫn mảnh thuỷ tinh. Dụi thì sao?', 'There may be glass in it. What would rubbing do?')]
            ],
            q('Nuốt vài giọt thường chỉ rát miệng, đau bụng nhẹ. Mắt còn đỏ, đau, hay em nuốt phải mảnh vỡ, khó thở thì đi cấp cứu.', 'A few drops swallowed usually cause a sore mouth or mild tummy ache. If the eye stays red or sore, glass was swallowed or breathing is hard, go to emergency care.'),
            { svg: figA1, alt: q('Em nhỏ và que phát sáng.', 'A small child and a glow stick.') }),
          mc('c10gl-a2', 'connect',
            q('Viên bi rớt từng bậc cầu thang, mỗi lần rớt kêu một tiếng. Bậc cao thì kêu to, bậc thấp kêu nhỏ. Giống điều gì trong bài?', 'A marble drops down stairs with a sound at each fall: loud for a tall step, soft for a low one. What in the lesson is this like?'),
            [
              [q('Que hết chất thì tắt', 'A stick going out when used up'), q('Đó là lúc hết phản ứng. Ở đây bi đang làm gì?', 'That is the end of a reaction. What is the marble doing?')],
              [q('Sao dạ quang phải rọi đèn trước', 'A glow star needing a lamp first'), q('Đó là lúc được đưa lên. Còn lúc rớt xuống?', 'That is being lifted. What about falling?')],
              [q('Vôi sống gặp nước thì nóng', 'Quicklime heating up in water'), q('Ở đó có ánh sáng nào không?', 'Was there any light in that?')],
              [q('Electron về bậc dưới, bậc cách xa bao nhiêu thì ra màu ấy', 'An electron stepping down, the gap setting the colour'), q('Bậc cao như ánh sáng xanh, bậc thấp như ánh sáng đỏ.', 'A tall step is like blue light, a low one like red.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiếng kêu tan vào không khí dần dần. Còn electron thả năng lượng ra một lần, thành một hạt ánh sáng.', 'The picture breaks at one point: sound fades away bit by bit. An electron lets its energy go all at once, as a single particle of light.'),
            { svg: figA2, alt: q('Viên bi trên cầu thang.', 'A marble on stairs.') }),
          {
            id: 'c10gl-a3', type: 'open', kind: 'explain',
            prompt: q('Em con bắt mấy con đom đóm, bỏ lọ vặn chặt nắp để làm đèn ngủ. Con nói gì với em?', 'Your little sister has caught some fireflies and screwed them into a jar as a night light. What do you tell her?'),
            figure: { svg: figA3, alt: q('Lọ có đom đóm.', 'Fireflies in a jar.') },
            points: [
              q('Khen em tò mò trước, đừng la.', 'Praise her curiosity; do not scold.'),
              q('Nói lí do: đom đóm cần oxygen để sống và sáng.', 'Give the reason: they need oxygen to live and to glow.'),
              q('Rủ em thả ra và ngắm ngoài vườn.', 'Set them free together and watch outside.')
            ],
            model: q('Đẹp quá ha! Mà em biết không, đom đóm sáng được là nhờ oxygen gặp một chất trong bụng nó. Lọ kín thì hết không khí, nó tắt rồi chết. Nó chớp vậy là để gọi bạn đó. Mình ngắm thêm một phút rồi ra vườn thả, tắt đèn ngồi đếm coi có mấy con trả lời nha.', 'How lovely! You know, a firefly glows when oxygen meets something in its belly. In a tight jar the air runs out, it goes dark, and then it dies. It flashes to call a mate. Let us look one more minute, then free them in the garden, turn off the lights and count how many answer.'),
            explain: q('Đèn sáng quá và thuốc trừ sâu làm đom đóm ít dần. Tắt bớt đèn sân buổi tối là đã giúp chúng tìm thấy nhau.', 'Bright lamps and insecticides make fireflies scarcer. Turning off yard lights at night helps them find each other.')
          }
        ],
        mission: q('Buổi tối tắt hết đèn trong phòng, đi tìm mọi thứ còn sáng: đèn báo, kim đồng hồ, màn hình, sao dạ quang. Ghi mỗi thứ sáng nhờ điện, nhờ được rọi đèn, hay nhờ phản ứng. Có thứ nào nhờ phản ứng không?', 'At night turn off all the lights in a room and hunt for whatever still shines: indicator lamps, clock hands, screens, glow stars. Note whether each runs on electricity, on light soaked up earlier, or on a reaction. Is there any of the last kind?')
      },
      review: {
        cards: [
          { id: 'c10gl-r1', front: q('Phát quang hoá học là gì?', 'What is chemiluminescence?'), back: q('Phản ứng nhả năng lượng ra thành ánh sáng.', 'A reaction letting its energy out as light.') },
          { id: 'c10gl-r2', front: q('Chất màu trong que làm gì?', 'What does the dye in a stick do?'), back: q('Nhận năng lượng rồi nhả ra ánh sáng.', 'It takes the energy and gives out light.') },
          { id: 'c10gl-r3', front: q('Màu ánh sáng do đâu?', 'What sets the colour?'), back: q('Do khoảng cách giữa hai mức năng lượng.', 'The gap between two energy levels.') },
          { id: 'c10gl-r4', front: q('Sao dạ quang khác que phát sáng ở đâu?', 'How does a glow star differ from a glow stick?'), back: q('Sao phải rọi đèn trước, que thì nhờ phản ứng.', 'A star needs light first; a stick uses a reaction.') },
          { id: 'c10gl-r5', front: q('Đom đóm cần khí gì để sáng?', 'Which gas does a firefly need to glow?'), back: q('Oxygen. Hết oxygen thì nó tắt.', 'Oxygen. Without it the light goes out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
