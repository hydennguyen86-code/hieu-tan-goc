/* Lesson: p10-coriolis — Lực Coriolis và chiều xoáy của bão (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-coriolis/spin-lab'].model, D = M.draw;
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
  function globe(x) { return ball(x, 65, 27, '#bfdbfe') + path('M' + (x - 26) + ',65 H' + (x + 26), INK, 2); }
  function storm(x, c) { return '<circle cx="' + x + '" cy="65" r="5" fill="' + INK + '"/>' + path('M' + (x + 24) + ',62 Q' + (x + 18) + ',40 ' + (x - 4) + ',46 M' + (x - 24) + ',68 Q' + (x - 18) + ',90 ' + (x + 4) + ',84', c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(globe(86) + '<circle cx="90" cy="52" r="5" fill="' + RD + '"/><circle cx="96" cy="78" r="5" fill="' + OR + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSpeed = centred(globe(86) + path('M122,65 H150 M142,57 L151,65 L142,73', RD, 4) + path('M112,45 H124 M118,39 L125,45 L118,51', OR, 3), 95);
  var figCarry = centred(path('M86,94 V38', GY, 3) + path('M86,94 Q88,62 112,46 M100,43 L114,45 L108,58', OR, 5), 100);
  var figHalves = centred(globe(86) + path('M84,58 Q86,49 94,47', RD, 4) + path('M84,72 Q86,82 94,84', BL, 4), 114);

  /* learning part 2 */
  var figLow = centred('<circle cx="88" cy="65" r="6" fill="' + INK + '"/>' + path('M56,65 H74 M68,59 L75,65 L68,71 M120,65 H102 M108,59 L101,65 L108,71 M88,36 V51 M82,45 L88,52 L94,45 M88,94 V79 M82,85 L88,78 L94,85', BL, 3), 112);
  var figSwirl = centred(storm(86, BL) + path('M88,40 L81,46 L88,53 M84,78 L91,84 L84,91', BL, 4), 114);
  var figZero = centred(globe(86) + path('M58,56 H114 M58,74 H114', RD, 2), 114);

  /* learning part 3 */
  var figSea = centred(path('M60,65 Q60,42 88,42 Q116,42 116,65 Q116,88 88,88 Q70,88 63,76 M58,86 L62,75 L73,79', BL, 5), 113);
  var figRocket = centred('<path d="M74,74 L60,90 H108 L94,74 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/><path d="M74,88 V50 L84,32 L94,50 V88 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><circle cx="84" cy="60" r="4" fill="' + BL + '"/>' + path('M84,92 V98', OR, 6), 116);

  /* questions */
  var figC1 = card(ball(86, 65, 28, '#fde68a') + '<circle cx="86" cy="45" r="5" fill="' + INK + '"/><circle cx="86" cy="85" r="5" fill="' + INK + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card(ball(74, 46, 10, '#fed7aa') + rect(63, 60, 22, 34, '#86efac', 7) + path('M108,56 H132 M100,68 H132 M108,80 H132', BL, 3) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M58,54 H118 Q114,88 88,88 Q62,88 58,54 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card(globe(86) + path('M60,38 L112,92', RD, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP3 = card(path('M58,36 H116 M87,36 L104,80', INK, 3) + ball(106, 85, 8, '#fbbf24') + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP4 = card(ball(86, 65, 28, '#fde68a') + '<circle cx="86" cy="65" r="6" fill="' + OR + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(storm(86, BL) + rect(128, 60, 24, 24, '#fde68a', 1) + path('M124,60 L140,44 L156,60', INK, 3) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figA1 = card(ball(86, 65, 28, '#cbd5e1') + ball(86, 65, 9, '#e0f2fe') + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 72, 70, 16, '#94a3b8', 7) + path('M66,60 H92 M85,53 L93,60 L85,67', INK, 3) + ball(110, 50, 9, '#fed7aa') + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 62, 44, 32, '#fde68a', 1) + path('M56,62 L86,38 L116,62', '#b45309', 6) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(storm(86, BL) + path('M88,40 L81,46 L88,53 M84,78 L91,84 L84,91', BL, 4), 114);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-coriolis',
    version: 1,
    minutes: 45,
    summary: q('Trái Đất quay nên gió đi xa bị lệch: nửa cầu Bắc lệch phải, nửa cầu Nam lệch trái. Gió đổ về vùng áp thấp vì vậy cuộn thành vòng xoáy.', 'The Earth turns, so far-travelling wind drifts right in the north and left in the south. Air rushing to a low therefore coils.'),
    terms: [q('lực Coriolis', 'Coriolis force'), q('hệ quy chiếu quay', 'rotating frame'), q('áp thấp', 'low pressure'), q('mắt bão', 'eye of the storm')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bản Đồ Khoa Học', verified: '2026-12-27', title: q('Vì sao bão gần như không bao giờ vượt xích đạo?', 'Why do typhoons almost never cross the equator? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=M3CxckQS7pY' },
      { kind: 'video', lang: 'en', source: 'Atlas Pro', verified: '2026-12-27', title: q('Giải thích hiệu ứng Coriolis (tiếng Anh)', 'The Coriolis Effect Explained'), url: 'https://www.youtube.com/watch?v=HIyBpi7B-dE' }
    ],
    steps: {
      hook: {
        scenario: q('Ảnh vệ tinh chụp cơn bão sắp vào Việt Nam: mây cuộn ngược chiều kim đồng hồ. Cùng năm đó có một cơn bão vào nước Úc.', 'A satellite photo shows a typhoon nearing Vietnam: its clouds coil anticlockwise. The same year a cyclone strikes Australia.'),
        prompt: q('Cơn bão bên Úc xoáy chiều nào?', 'Which way does Australia’s spin?'),
        figure: { svg: figHook, alt: q('Hai chấm trên địa cầu: Việt Nam và Úc.', 'Two dots on a globe: Vietnam and Australia.') },
        options: [
          { text: q('Y như bên mình, bão nào cũng giống nhau', 'Just like ours; all storms are alike') },
          { text: q('Lúc thế này, lúc thế khác, tuỳ cơn', 'Now one way, now the other') },
          { text: q('Luôn cùng chiều kim đồng hồ', 'Always clockwise') }
        ],
        answer: 2,
        reveal: q('Việt Nam nằm trên xích đạo, Úc nằm dưới. Cùng một Trái Đất quay, nhưng nhìn từ phía bắc thì thấy nó quay ngược chiều kim đồng hồ, nhìn từ phía nam lại thấy cùng chiều. Gió hai bên vì vậy bị bẻ về hai phía khác nhau, và bão cũng cuộn ngược nhau.', 'Vietnam is above the equator and Australia below. It is one spinning Earth, but seen from the north it turns anticlockwise, and from the south clockwise. So wind is bent opposite ways on the two sides, and storms coil opposite ways too.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-coriolis/spin-lab',
        tasks: [
          { id: 'p10cr-t1', auto: true, text: q('Mở Xoáy chiều nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way it spins. Get 4 cases right on the first guess.') },
          { id: 'p10cr-t2', auto: true, text: q('Mở Lệch về đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way it drifts. Get 4 cases right on the first guess.') },
          { id: 'p10cr-t3', auto: false, text: q('Đặt tờ giấy tròn lên mâm xoay hay ghế xoay. Một người quay chậm, con kẻ một đường thẳng từ tâm ra bằng bút. Đường ấy ra hình gì? Kể rồi đánh dấu.', 'Put a paper disc on a turntable or swivel chair. While someone turns it slowly, draw a straight line outward from the centre. What shape appears? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đi thẳng trên mặt đất đang quay', 'Straight across turning ground'), items: [
              { svg: figSpeed, alt: q('Xích đạo chạy nhanh, gần cực chạy chậm.', 'Fast at the equator, slow near the pole.'), text: q('Trái Đất quay một vòng mỗi ngày. Ở **xích đạo** mặt đất chạy chừng **1670 km/h**, càng gần **cực** càng **chậm**.', 'The Earth turns once a day. At the **equator** the ground moves at about **1670 km/h**; nearer the **poles** it is **slower**.') },
              { svg: figCarry, alt: q('Đường đi cong sang phải.', 'A path curving right.'), text: q('Khí từ xích đạo lên phía bắc **mang theo** tốc độ ấy. Tới chỗ đất chậm, nó **vượt lên trước**: **lệch phải**.', 'Air going north from the equator **carries** that high speed. Over slower ground it **runs ahead**: it **drifts right**.') },
              { svg: figHalves, alt: q('Hai nửa cầu lệch ngược nhau.', 'The two halves drift opposite ways.'), text: q('Đứng trên đất, con thấy như có **lực** đẩy ngang: **lực Coriolis**. Nửa cầu **Bắc: phải**. Nửa cầu **Nam: trái**.', 'From the ground it looks like a sideways **force**: the **Coriolis force**. **North: right**. **South: left**.') }
          ] },
          { type: 'check', question: mc('p10cr-c1', 'predict',
            q('Con và bạn đứng đối diện nhau trên một vòng xoay đang quay đều. Con ném bóng thẳng về phía bạn. Bóng đi đâu?', 'You and a friend face each other on a steadily turning roundabout. You throw a ball straight at them. Where does it go?'),
            [
              [q('Tới đúng tay bạn như khi đứng dưới đất, vì cả hai cùng quay với một tốc độ', 'Right into their hands as on the ground, since you are both turning at one speed'), q('Lúc bóng đang bay thì bạn có đứng chờ không?', 'While the ball flies, does your friend wait there?')],
              [q('Lệch sang một bên', 'Off to one side'), q('Bóng bay thẳng, còn bạn đã bị vòng xoay chở đi chỗ khác.', 'The ball goes straight, but the roundabout has moved your friend.'), true],
              [q('Dừng lại giữa chừng', 'It stops halfway'), q('Cái gì chặn bóng lại?', 'What would stop it?')],
              [q('Bay vòng trở lại tay con như chiếc boomerang, vì vòng xoay kéo bóng quay theo', 'It loops back to your hand like a boomerang, because the roundabout drags it round'), q('Rời tay rồi thì bóng còn chạm vòng xoay không?', 'Once thrown, does it still touch the roundabout?')]
            ],
            q('Người đứng dưới đất thấy bóng bay thẳng. Người trên vòng xoay lại thấy bóng cong. Cả hai đều nói thật.', 'Someone on the ground sees it fly straight. Those on the roundabout see it curve. Both are telling the truth.'),
            { svg: figC1, alt: q('Hai người trên vòng xoay.', 'Two people on a roundabout.') }) },
          { type: 'chain', title: q('Từ gió lệch tới bão', 'From bent wind to typhoon'), items: [
              { svg: figLow, alt: q('Bốn mũi tên hướng vào tâm.', 'Four arrows pointing in.'), text: q('Biển ấm làm khí bốc lên, để lại **áp thấp**. Khí chung quanh **tràn vào** từ mọi phía.', 'A warm sea makes air rise, leaving **low pressure**. Air **rushes in** from every side.') },
              { svg: figSwirl, alt: q('Vòng xoáy.', 'A swirl.'), text: q('Luồng nào cũng **lệch phải**, không đâm trúng tâm mà **vòng quanh** nó. Cả khối **xoáy ngược chiều kim đồng hồ**.', 'Each stream **drifts right**, misses the centre and **circles** it. The whole mass turns **anticlockwise**.') },
              { svg: figZero, alt: q('Dải hẹp quanh xích đạo.', 'A narrow band round the equator.'), text: q('Ngay **xích đạo**, lực này **bằng 0**. Trong khoảng **5 độ** hai bên, bão **rất hiếm** khi hình thành.', 'Right at the **equator** this force is **zero**. Within about **5 degrees** either side, typhoons **very rarely** form.') }
          ] },
          { type: 'check', question: mc('p10cr-c2', 'explain',
            q('Bão đang ở ngoài khơi Việt Nam. Con đứng quay lưng về phía gió thổi tới. Tâm bão nằm phía nào?', 'A typhoon is off the coast of Vietnam. You stand with your back to the wind. Where is its centre?'),
            [
              [q('Sau lưng', 'Behind you'), q('Vậy thì gió phải thổi thẳng từ tâm ra. Có đúng không?', 'Then wind would blow straight out of the centre. Does it?')],
              [q('Trước mặt', 'In front'), q('Vậy thì gió phải lao thẳng vào tâm. Nó có bị lệch không?', 'Then wind would rush straight in. Is it not bent?')],
              [q('Bên tay trái', 'On your left'), q('Gió vòng quanh tâm ngược chiều kim đồng hồ.', 'The wind circles the centre anticlockwise.'), true],
              [q('Ở ngay trên đầu con, vì hễ thấy có gió bão thì tức là tâm bão đã tới nơi rồi', 'Right over your head, because feeling storm wind means that the centre has arrived'), q('Gió bão lan rộng bao nhiêu cây số?', 'How many kilometres wide are storm winds?')]
            ],
            q('Thuỷ thủ dùng mẹo này từ thế kỉ 19. Bây giờ con nghe bản tin thời tiết vẫn chắc hơn, đừng ra ngoài thử.', 'Sailors have used this trick since the 1800s. Today the forecast is surer, so do not go outside to test it.'),
            { svg: figC2, alt: q('Người quay lưng về phía gió.', 'Someone with their back to the wind.') }) },
          { type: 'chain', title: q('Ai phải tính tới nó', 'Who must allow for it'), items: [
              { svg: figSea, alt: q('Dòng biển đi vòng.', 'A current going round.'), text: q('**Dòng biển** lớn cũng bị bẻ, chạy thành **vòng khổng lồ** quanh các đại dương. Rác nhựa **dồn vào giữa** vòng.', 'Great **ocean currents** are bent too and run in **huge loops**. Plastic waste **gathers in the middle**.') },
              { svg: figRocket, alt: q('Tên lửa.', 'A rocket.'), text: q('**Tên lửa, máy bay đường dài** phải tính bù. Thứ gì đi **xa và lâu** mới lệch **thấy rõ**.', '**Rockets and long flights** must allow for it. Things drift **noticeably** when they go **far and for long**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ kể gió đi theo hướng bắc nam. Gió thổi hướng đông tây cũng bị lệch, cách giải thích khó hơn một chút.', 'This tells of wind going north or south. Wind blowing east or west drifts too, which is a little harder to explain.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó đi xa cỡ nào, mất bao lâu, ở nửa cầu nào?', 'Ask: how far does it go, how long does it take, and in which half?') },
        keyPoints: [
          { svg: figHalves, alt: q('Hai nửa cầu.', 'Two halves.'), text: q('Bắc lệch phải, Nam lệch trái.', 'North drifts right, south drifts left.') },
          { svg: figSwirl, alt: q('Vòng xoáy.', 'A swirl.'), text: q('Gió lệch quanh áp thấp thì thành bão xoáy.', 'Bent wind round a low makes a typhoon.') },
          { svg: figZero, alt: q('Dải quanh xích đạo.', 'A band at the equator.'), text: q('Sát xích đạo hầu như không có bão.', 'Next to the equator there are almost no typhoons.') }
        ],
        links: [
          { lesson: 'p10-circular', note: q('Con đã biết vật chuyển động tròn thì hướng vận tốc đổi liên tục. Bài này đứng ngay trên một vật đang quay mà nhìn ra.', 'You know that in circular motion the velocity keeps turning. This lesson looks out from on top of a turning body.') },
          { lesson: 'p10-newton-laws', note: q('Con đã biết không có lực thì vật đi thẳng đều. Chính vì gió cứ muốn đi thẳng nên người trên đất thấy nó lệch.', 'You know a body with no force goes straight on. It is because wind tries to go straight that people on the ground see it drift.') }
        ]
      },
      practice: {
        questions: [
          mc('p10cr-p1', 'find-error',
            q('Bạn con nói: “Nước bồn rửa xoáy vì Trái Đất quay. Sang Úc nó sẽ xoáy ngược lại.” Nhầm ở đâu?', 'Your friend says, “Water in a sink swirls because the Earth turns. In Australia it swirls the other way.” Where is the slip?'),
            [
              [q('Ở Úc thì nước trong bồn rửa không bao giờ xoáy, nó cứ rơi thẳng một mạch xuống ống', 'In Australia the water in a sink never swirls at all, it just drops straight down the pipe'), q('Bồn bên đó khác bồn nhà mình chỗ nào?', 'How would their sinks differ from ours?')],
              [q('Không nhầm, phim nào cũng quay vậy', 'No slip: films show it'), q('Người quay phim có thể khuấy nước trước không?', 'Could the film crew stir it first?')],
              [q('Chỉ đúng với nước nóng', 'It is true just for hot water'), q('Trái Đất có phân biệt nước nóng lạnh không?', 'Does the Earth care how hot it is?')],
              [q('Bồn nhỏ quá, chiều xoáy do hình bồn và cách xả', 'A sink is too small; its shape and filling decide'), q('Trong vài giây, đất xoay chưa tới một phần mười độ.', 'In a few seconds the ground turns under a tenth of a degree.'), true]
            ],
            q('Thử ở nhà: xả bồn mười lần, ghi chiều xoáy. Rồi lấy tay khuấy ngược lại trước khi xả. Con sẽ đổi được chiều.', 'Try it: drain a sink ten times and note the swirl. Then stir the other way first. You can change it.'),
            { svg: figP1, alt: q('Bồn rửa.', 'A sink.') }),
          mc('p10cr-p2', 'what-if',
            q('Nếu Trái Đất không tự quay quanh mình thì những cơn bão sẽ ra sao?', 'What if the Earth did not spin on its axis? What would become of typhoons?'),
            [
              [q('Bão xoáy mạnh gấp đôi', 'They would spin twice as hard'), q('Mất cái làm lệch thì cái gì tạo ra vòng xoáy?', 'With nothing bending the wind, what makes a swirl?')],
              [q('Không có gì khác', 'No difference'), q('Gió có còn bị bẻ sang bên không?', 'Would wind still be turned aside?')],
              [q('Gió lao thẳng vào tâm, không cuộn thành bão', 'Wind would rush straight in and not coil into a typhoon'), q('Vùng áp thấp mau bị lấp đầy rồi tan.', 'The low would soon fill up and vanish.'), true],
              [q('Bão sẽ xoáy theo chiều ngược lại với bây giờ ở tất cả mọi nơi trên thế giới', 'They would spin the opposite way from today in each and every place in the world'), q('Không quay thì có chiều nào để ngược lại không?', 'With no spin, is there any way to reverse?')]
            ],
            q('Khi ấy ngày sẽ dài cả nửa năm, một bên cháy nắng, một bên đóng băng. Trái Đất quay đều là chuyện may cho mình.', 'A day would then last half a year, one side baking, the other freezing. A steady spin is lucky for us.'),
            { svg: figP2, alt: q('Trái Đất ngừng quay.', 'An Earth that does not spin.') }),
          mc('p10cr-p3', 'explain',
            q('Trong bảo tàng có quả nặng treo dây rất dài, đung đưa giữa một vòng cọc gỗ. Cứ một lúc nó lại đánh đổ thêm một cọc kế bên. Vì sao?', 'In a museum a heavy ball swings on a very long wire inside a ring of pegs. Every so often it knocks over the next peg along. Why?'),
            [
              [q('Vì có người trốn dưới sàn dùng nam châm kéo quả nặng đi lệch dần từng chút một', 'Because someone hidden under the floor uses a magnet to drag the ball round bit by bit'), q('Quả nặng bằng đồng thì nam châm có hút không?', 'Would a magnet pull a brass ball?')],
              [q('Vì sàn nhà xoay theo Trái Đất, còn hướng đung đưa thì giữ nguyên', 'Because the floor turns with the Earth while the swing keeps its direction'), q('Không có lực ngang nào đổi hướng đung đưa cả.', 'No sideways force turns the swing.'), true],
              [q('Vì dây bị mòn', 'Because the wire wears out'), q('Dây mòn thì có lệch đều đặn vậy không?', 'Would wear shift it so evenly?')],
              [q('Vì gió máy lạnh', 'Because of the air conditioning'), q('Gió thổi thì quả nặng chục kí có lệch đều không?', 'Would a draught move such a weight so evenly?')]
            ],
            q('Năm 1851, Foucault treo con lắc như vậy ở Paris. Lần đầu tiên người ta thấy tận mắt Trái Đất quay mà không cần nhìn trời.', 'In 1851 Foucault hung such a pendulum in Paris. For the first time people saw the Earth turn without looking at the sky.'),
            { svg: figP3, alt: q('Con lắc dài.', 'A long pendulum.') }),
          {
            id: 'p10cr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên vòng xoay, bạn đứng cách con 6 m. Con ném bóng 12 m/s. Trong lúc bóng bay, chỗ bạn đứng bị chở ngang với tốc độ 3 m/s. Bóng lệch khỏi bạn chừng mấy mét?', 'On a roundabout your friend is 6 m away. You throw at 12 m/s. While the ball flies, their spot is carried sideways at 3 m/s. By about how many metres does it miss?'),
            figure: { svg: figP4, alt: q('Vòng xoay nhìn từ trên.', 'A roundabout from above.') },
            answer: 1.5, tolerance: 0, unit: q('mét', 'metres'),
            commonErrors: [
              { value: 2, feedback: q('Con lấy 6 chia 3. Bóng bay mất bao lâu đã?', 'You divided 6 by 3. How long is the flight first?') },
              { value: 6, feedback: q('Bóng có bay tới hai giây không?', 'Does the ball fly for two whole seconds?') }
            ],
            wrongFeedback: q('Tìm thời gian bóng bay trước.', 'Find the flight time first.'),
            hint: q('6 : 12 = 0,5 giây.', '6 ÷ 12 = 0.5 seconds.'),
            explain: q('3 × 0,5 = 1,5 mét. Ném nhanh hơn thì lệch ít hơn. Gió bay cả nghìn cây số, mất nhiều giờ, nên lệch rất xa.', '3 × 0.5 = 1.5 metres. A faster throw misses by less. Wind takes many hours over thousands of kilometres, so it goes far off.')
          },
          {
            id: 'p10cr-p5', type: 'order', kind: 'predict',
            prompt: q('Một cơn bão ở nửa cầu Bắc hình thành ra sao? Xếp thứ tự.', 'How does a typhoon form in the northern half? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Biển ấm làm khí nóng ẩm bốc lên', 'A warm sea sends hot moist air upward') },
              { text: q('Bên dưới còn lại vùng áp suất thấp', 'Low pressure is left underneath') },
              { text: q('Khí chung quanh tràn vào và bị lệch sang phải', 'Air rushes in from around and is bent to the right') },
              { text: q('Cả khối cuộn thành vòng xoáy ngược chiều kim đồng hồ', 'The whole mass coils anticlockwise') }
            ],
            wrongFeedback: q('Phải có chỗ trống thì khí mới tràn vào.', 'Air needs a low to rush into.'),
            hint: q('Bốc, thấp, lệch, xoáy.', 'Rise, low, bend, coil.'),
            explain: q('Biển phải ấm chừng 26 độ trở lên. Vì vậy mùa bão của mình rơi vào nửa cuối năm, khi biển đã ấm.', 'The sea must be about 26 degrees or warmer. So our typhoon season is the second half of the year, once the sea has warmed.')
          },
          mc('p10cr-p6', 'compute',
            q('Tâm bão cách nhà con 300 km, đang tiến thẳng tới với tốc độ 15 km/h. Vùng gió mạnh rộng 60 km tính từ tâm. Mấy giờ nữa gió mạnh tới nhà?', 'A typhoon’s centre is 300 km from your home, heading straight for it at 15 km/h. Strong winds reach 60 km out from the centre. In how many hours do they arrive?'),
            [
              [q('16 giờ', '16 hours'), q('Gió mạnh chỉ còn phải đi 240 km.', 'The strong winds have just 240 km to go.'), true],
              [q('20 giờ', '20 hours'), q('Đó là lúc tâm bão tới. Gió mạnh tới trước hay sau?', 'That is the centre. Do strong winds come sooner?')],
              [q('24 giờ', '24 hours'), q('Con cộng thêm 60. Gió mạnh ở gần nhà hơn hay xa hơn tâm?', 'You added 60. Are the winds nearer than the centre, or further?')],
              [q('4 giờ', '4 hours'), q('Đó là thời gian đi hết 60 km thôi.', 'That is the time for just 60 km.')]
            ],
            q('Vì vậy phải chằng chống xong trước khi tâm bão tới cả nửa ngày. Bão còn hay đổi tốc độ, nên chuẩn bị càng sớm càng tốt.', 'So be ready half a day before the centre arrives. Typhoons also change speed, so the earlier the better.'),
            { svg: figP6, alt: q('Cơn bão và ngôi nhà.', 'A typhoon and a house.') })
        ]
      },
      apply: {
        intro: q('Mắt bão, băng chuyền sân bay, và ông không chịu chằng mái.', 'The eye of a storm, an airport walkway, and Grandpa’s roof.'),
        questions: [
          mc('p10cr-a1', 'real-world',
            q('Bão đang gào rú thì bỗng lặng gió, trời sáng ra. Mấy đứa nhỏ hàng xóm chạy ra sân chơi. Con làm gì?', 'The typhoon is howling when suddenly the wind drops and the sky brightens. The neighbours’ children run out to play. What do you do?'),
            [
              [q('Gọi các em vào nhà, chờ đài báo bão tan', 'Call them indoors and wait for the all-clear'), q('Đang ở giữa mắt bão, gió sẽ quay lại rất nhanh.', 'You are inside the eye; the wind will soon be back.'), true],
              [q('Ra sân chơi luôn, vì trời đã lặng gió thì có nghĩa là cơn bão đã tan hoàn toàn rồi', 'Go out to play too, since no wind means that the typhoon has completely gone away'), q('Vòng xoáy có cái gì ở chính giữa?', 'What sits in the very middle of a swirl?')],
              [q('Leo lên mái sửa tôn', 'Climb up to fix the roof'), q('Đang trên mái mà gió nổi lại thì sao?', 'What if the wind returns while you are up there?')],
              [q('Chạy ra biển xem sóng', 'Run to the beach to see the waves'), q('Sóng trong bão có lặng theo gió không?', 'Do the waves calm down with the wind?')]
            ],
            q('Mắt bão qua thì gió thổi lại, còn đổi ngược hướng, dễ giật đổ những thứ đã lung lay. Thấy dây điện đứt thì tránh xa, báo người lớn.', 'After the eye the wind returns from the opposite side and brings down whatever was loosened. Stay well away from fallen wires and tell an adult.'),
            { svg: figA1, alt: q('Mắt bão nhìn từ trên.', 'The eye from above.') }),
          mc('p10cr-a2', 'connect',
            q('Ở sân bay, con bước ngang qua một băng chuyền đi bộ đang chạy. Con nhắm thẳng cái ghế đối diện mà bước xuống lại lệch mất hai mét. Giống điều gì trong bài?', 'At an airport you step across a moving walkway. You aim straight at the chair opposite, yet step off two metres away. What in the lesson is this like?'),
            [
              [q('Khí nóng bốc lên từ biển', 'Hot air rising from the sea'), q('Con có bay lên cao không?', 'Did you rise?')],
              [q('Mắt bão lặng gió', 'The calm eye'), q('Chuyện này có liên quan tới gió không?', 'Is there wind involved?')],
              [q('Con lắc giữ hướng đung đưa', 'A pendulum keeping its swing'), q('Con đang đung đưa hay đang bước?', 'Are you swinging, or stepping?')],
              [q('Luồng khí nhắm thẳng mà tới nơi thì mặt đất đã xê dịch', 'Air heads straight, but by the time it arrives the ground has shifted'), q('Đi thẳng trên một thứ đang chuyển động thì tới chỗ khác.', 'Go straight on something moving and you land elsewhere.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: băng chuyền chạy thẳng, đẩy chân con. Trái Đất thì quay tròn, và không đẩy gì vào luồng khí cả.', 'The picture breaks at one point: a walkway runs straight and pushes your feet. The Earth turns, and gives the air no push at all.'),
            { svg: figA2, alt: q('Người trên băng chuyền.', 'Someone on a moving walkway.') }),
          {
            id: 'p10cr-a3', type: 'open', kind: 'explain',
            prompt: q('Đài báo bão, ông xua tay: “Tháng trước cũng báo rầm rộ mà có thấy gì đâu. Khỏi chằng mái!” Con nói gì với ông?', 'A typhoon warning is out. Grandpa waves it off: “Last month they made a fuss and nothing came. Leave the roof!” What do you say?'),
            figure: { svg: figA3, alt: q('Mái nhà trước bão.', 'A roof before the storm.') },
            points: [
              q('Nhận là lần trước bão không vào thật.', 'Admit that last time it did miss us.'),
              q('Giải thích: bão hay đổi hướng, khó đoán đúng từng nhà.', 'Explain that typhoons swerve and are hard to pin down.'),
              q('Xin làm sớm, làm cùng ông.', 'Offer to prepare early, together.')
            ],
            model: q('Đúng là tháng trước mình chằng mái uổng công thật ông ha. Mà bão nó hay đổi hướng, lệch vài chục cây số là khác liền. Lần đó mình may thôi. Giờ con vác dây với bao cát, ông chỉ con cột nha. Không vào thì mình mừng, có vào thì nhà mình vẫn còn mái.', 'It is true, Grandpa, last month we did it all for nothing. But typhoons swerve, and a few dozen kilometres change everything. We were lucky. Let me carry the rope and sandbags while you show me how to tie them. If it misses, we are glad; if it comes, we still have a roof.'),
            explain: q('Chằng mái phải xong khi trời còn lặng gió, việc trên cao để người lớn làm. Có lệnh sơ tán thì đi ngay, đừng ở lại giữ nhà.', 'Finish the roof while it is still calm, and leave the climbing to adults. If told to evacuate, go at once; do not stay to guard the house.')
          }
        ],
        mission: q('Tìm ảnh vệ tinh năm cơn bão ở nhiều nơi trên thế giới. Che tên đi, chỉ nhìn chiều xoáy rồi đoán nó ở nửa cầu nào. Mở ra xem đúng mấy cơn.', 'Find satellite photos of five storms around the world. Cover the names, look just at the swirl, and guess which half of the globe each is in. Then check.')
      },
      review: {
        cards: [
          { id: 'p10cr-r1', front: q('Ở nửa cầu Bắc, gió đi xa lệch về đâu?', 'In the northern half, which way does far-travelling wind drift?'), back: q('Sang phải so với hướng đi.', 'To the right of its path.') },
          { id: 'p10cr-r2', front: q('Bão vào Việt Nam xoáy chiều nào?', 'Which way do Vietnam’s typhoons spin?'), back: q('Ngược chiều kim đồng hồ.', 'Anticlockwise.') },
          { id: 'p10cr-r3', front: q('Vì sao sát xích đạo hầu như không có bão?', 'Why almost no typhoons next to the equator?'), back: q('Ở đó lực Coriolis gần bằng 0.', 'The Coriolis force is nearly zero there.') },
          { id: 'p10cr-r4', front: q('Cái gì quyết định chiều xoáy của bồn rửa?', 'What decides how a sink swirls?'), back: q('Hình bồn và cách xả nước.', 'The sink’s shape and how it was filled.') },
          { id: 'p10cr-r5', front: q('Mắt bão là gì?', 'What is the eye of a storm?'), back: q('Vùng lặng gió ở giữa, gió sẽ quay lại.', 'The calm middle; the wind will return.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
