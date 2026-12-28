/* Lesson: p11-black-hole — Lỗ đen và tốc độ thoát (Vật lí 11, trường hấp dẫn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-black-hole/escape'].model, D = M.draw;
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
  function hole(x, r) { return '<circle cx="' + x + '" cy="64" r="' + (r + 9) + '" fill="#fb923c"/><circle cx="' + x + '" cy="64" r="' + r + '" fill="#020617"/>'; }
  function orbit(x, r) { return '<circle cx="' + x + '" cy="64" r="' + r + '" fill="none" stroke="' + GY + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(hole(82, 9) + sep(118) + ball(140, 64, 9, '#3b82f6') + sep(164) + big(281, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figUp = centred(ball(82, 78, 15, '#3b82f6') + path('M82,58 V36 M74,43 L82,34 L90,43', RD, 5), 118);
  var figHeavy = centred(ball(70, 78, 11, '#cbd5e1') + path('M70,62 V50 M64,55 L70,48 L76,55', RD, 4) + ball(118, 74, 20, '#fbbf24') + path('M118,48 V34 M112,40 L118,32 L124,40', RD, 4), 102);

  /* learning part 2 */
  var figSqueeze = centred(ball(74, 64, 20, '#fbbf24') + path('M102,64 H118 M112,57 L120,64 L112,71', INK, 4) + ball(134, 64, 6, '#020617'), 103);
  var figHorizon = centred(hole(88, 18) + path('M88,64 Q100,56 100,64 Q98,76 86,74', '#fde047', 3), 112);
  var figFar = centred(orbit(88, 28) + ball(88, 64, 6, '#020617') + ball(116, 64, 7, '#3b82f6'), 109);

  /* learning part 3 */
  var figStar = centred(ball(74, 64, 19, '#60a5fa') + path('M102,64 H118 M112,57 L120,64 L112,71', INK, 4) + hole(142, 8), 94);
  var figGlow = centred('<circle cx="86" cy="64" r="29" fill="#fdba74"/><circle cx="86" cy="64" r="22" fill="#ea580c"/><circle cx="86" cy="64" r="14" fill="#020617"/>', 114);

  var figTwo = centred(hole(78, 9) + hole(120, 9), 101);

  /* questions */
  var figC1 = card(ball(74, 64, 19, '#3b82f6') + ball(116, 64, 8, '#3b82f6') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M58,64 Q60,40 88,40 Q118,42 118,64 Q116,88 88,88 Q60,88 58,64 Z" fill="none" stroke="' + GY + '" stroke-width="3"/>' + ball(118, 64, 6, '#fde047') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP1 = card(hole(82, 14) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP2 = card(rect(58, 56, 30, 16, '#64748b', 3) + path('M96,64 H124 M96,54 L118,46 M96,74 L118,82', '#eab308', 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP3 = card(ball(72, 40, 7, '#fed7aa') + path('M72,49 V72 M72,72 L64,90 M72,72 L80,90 M72,56 L60,64 M72,56 L84,64', INK, 4) + sep(106) + big(253, 84, '?', RED, 54), 126);
  var figP4 = card(hole(82, 16) + path('M66,64 H98', '#fff', 3) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,64 H112 M104,55 L114,64 L104,73', '#eab308', 5) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 32, 30, 62, '#1e293b', 5) + '<path d="M70,50 V72 L84,61 Z" fill="#fff"/>' + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M56,46 H124 Q122,82 96,84 V94 H84 V84 Q58,82 56,46 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + ball(72, 56, 3, INK) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card(ball(76, 48, 10, '#fed7aa') + rect(64, 62, 24, 32, '#86efac', 7) + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figSummary = centred(orbit(88, 28) + ball(88, 64, 6, '#020617') + ball(116, 64, 7, '#3b82f6'), 109);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-black-hole',
    version: 1,
    minutes: 45,
    summary: q('Muốn rời một thiên thể phải đủ nhanh. Ép khối lượng vào chỗ quá nhỏ thì đến ánh sáng cũng không đủ nhanh: đó là lỗ đen.', 'To leave a body in space you need enough speed. Pack mass into too small a space and not even light is fast enough: a black hole.'),
    terms: [q('lỗ đen', 'black hole'), q('tốc độ thoát', 'escape speed'), q('chân trời sự kiện', 'event horizon'), q('trường hấp dẫn', 'gravitational field')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Khoa Học', verified: '2026-12-27', title: q('Hố đen là gì?', 'What is a black hole? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=uAkXmKIQhqQ' },
      { kind: 'video', lang: 'en', source: 'NASA Space Place', verified: '2026-12-27', title: q('Lỗ đen là gì? (tiếng Anh)', 'What is a black hole?'), url: 'https://www.youtube.com/watch?v=OfMExgr_vzY' }
    ],
    steps: {
      hook: {
        scenario: q('Giả sử ngay lúc này, Mặt Trời bị ép lại thành một lỗ đen rộng có mấy cây số. Khối lượng vẫn y nguyên.', 'Suppose that this very moment the Sun were squeezed into a black hole a few kilometres wide. Its mass stays just the same.'),
        prompt: q('Trái Đất sẽ ra sao?', 'What would happen to Earth?'),
        figure: { svg: figHook, alt: q('Lỗ đen và Trái Đất.', 'A black hole and Earth.') },
        options: [
          { text: q('Bị hút tuột vào trong vài phút', 'Sucked in within minutes') },
          { text: q('Văng ra khỏi Hệ Mặt Trời', 'Flung out of the Solar System') },
          { text: q('Vẫn quay vòng như cũ, chỉ có điều tối và lạnh', 'Circling as before, but dark and cold') }
        ],
        answer: 2,
        reveal: q('Lực hấp dẫn ở chỗ Trái Đất chỉ tuỳ vào khối lượng ở giữa và khoảng cách. Cả hai không đổi thì quỹ đạo không đổi. Chừng tám phút sau trời tối đen, rồi mọi thứ đóng băng dần. Chuyện này không xảy ra đâu: Mặt Trời quá nhẹ để thành lỗ đen.', 'Gravity where we are depends just on the mass in the middle and the distance. Both are the same, so the orbit is too. About eight minutes later the sky goes dark, and slowly everything freezes. It will never happen: the Sun is too light to become one.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-black-hole/escape',
        tasks: [
          { id: 'p11ld-t1', auto: true, text: q('Mở Có thoát được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it get away. Get 4 cases right on the first guess.') },
          { id: 'p11ld-t2', auto: true, text: q('Mở Sao chết thành gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does the star become. Get 4 cases right on the first guess.') },
          { id: 'p11ld-t3', auto: false, text: q('Ném quả bóng lên thẳng đứng ba lần, lần sau mạnh hơn lần trước. Lần nào nó ở trên không lâu nhất? Kể rồi đánh dấu.', 'Throw a ball straight up three times, harder each time. Which stays up longest? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phải nhanh bao nhiêu mới thoát?', 'How fast to get away?'), items: [
              { svg: figUp, alt: q('Mũi tên bay lên khỏi Trái Đất.', 'An arrow leaving Earth.'), text: q('Ném càng nhanh thì lên càng cao. Đủ nhanh thì **không rơi lại nữa**: đó là **tốc độ thoát**.', 'The faster you throw, the higher it goes. Fast enough and it **never comes back**: that is **escape speed**.') },
              { svg: figHeavy, alt: q('Thiên thể nhẹ và thiên thể nặng.', 'A light body and a heavy one.'), text: q('Trên Mặt Trăng cần chừng **2,4 km** mỗi giây. Trái Đất **11 km**. Mặt Trời hơn **600 km**.', 'On the Moon it takes about **2.4 km** a second. Earth **11 km**. The Sun over **600 km**.') }
          ] },
          { type: 'check', question: mc('p11ld-c1', 'predict',
            q('Giữ nguyên khối lượng Trái Đất nhưng ép nó nhỏ lại. Muốn bay khỏi mặt đất của nó thì dễ hơn hay khó hơn?', 'Keep Earth’s mass but squeeze it smaller. Is it easier or harder to fly off its surface?'),
            [
              [q('Dễ hơn, vì nó nhỏ đi', 'Easier, as it is smaller'), q('Khối lượng có giảm chút nào không?', 'Has the mass dropped at all?')],
              [q('Khó hơn, vì ta đứng gần tâm hơn', 'Harder, as we now stand nearer its centre'), q('Gần tâm hơn thì lực hấp dẫn mạnh hơn nhiều.', 'Nearer the centre, gravity is far stronger.'), true],
              [q('Như cũ, vì vẫn từng đó vật chất, có đổi gì khác đâu mà lo', 'The same as before, because it is still just as much matter as it was'), q('Lực hấp dẫn chỉ tính theo khối lượng thôi sao?', 'Does gravity depend on mass alone?')],
              [q('Không ai bay lên được nữa, dù ép ít hay nhiều', 'Nobody could leave, however little it is squeezed'), q('Ép nhỏ đi chút xíu thì đã khác hẳn chưa?', 'Would a tiny squeeze change that much?')]
            ],
            q('Khoảng cách giảm một nửa thì lực mạnh gấp bốn. Cứ ép mãi, tốc độ cần để thoát sẽ tăng mãi.', 'Halve the distance and the pull is four times as strong. Keep squeezing and the speed needed to leave keeps rising.'),
            { svg: figC1, alt: q('Trái Đất cỡ thường và cỡ nhỏ.', 'Earth at full size and squeezed.') }) },
          { type: 'chain', title: q('Ép tới lúc ánh sáng thua', 'Squeezed until light loses'), items: [
              { svg: figSqueeze, alt: q('Quả cầu lớn bị ép thành chấm đen.', 'A big ball squeezed to a black dot.'), text: q('Mặt Trời ép còn bán kính **ba cây số**, Trái Đất còn **chín milimét**, thì tốc độ thoát **bằng ánh sáng**.', 'Squeeze the Sun to a radius of **three kilometres**, or Earth to **nine millimetres**, and escape speed **equals light’s**.') },
              { svg: figHorizon, alt: q('Vòng đen giữa viền sáng.', 'A black disc in a bright rim.'), text: q('Mép ấy là **chân trời sự kiện**. **Không có gì** đi từ trong ra được, kể cả ánh sáng.', 'That edge is the **event horizon**. **Nothing** gets out from inside, light included.') },
              { svg: figFar, alt: q('Trái Đất quay quanh chấm đen.', 'Earth circling a black dot.'), text: q('**Ở xa**, lỗ đen kéo **y như ngôi sao cùng khối lượng**. Nó không hút bừa mọi thứ.', '**Far away** it pulls **just like a star of the same mass**. It does not suck in everything.') }
          ] },
          { type: 'check', question: mc('p11ld-c2', 'explain',
            q('Giữa Ngân Hà có những ngôi sao chạy vòng rất nhanh quanh một điểm tối om. Người ta suy ra điều gì?', 'In the middle of the Milky Way, stars race around a point that is quite dark. What do people conclude?'),
            [
              [q('Điểm ấy trống không', 'There is nothing at that point'), q('Không có gì thì sao chạy vòng quanh cái gì?', 'Then what are the stars circling?')],
              [q('Các ngôi sao ấy có động cơ', 'Those stars have engines'), q('Sao có tự rẽ được không?', 'Can a star steer itself?')],
              [q('Có một vật rất nặng, rất nhỏ, không phát sáng', 'Something very heavy, very small and giving no light'), q('Tính ra nó nặng cỡ bốn triệu Mặt Trời.', 'It works out at about four million Suns.'), true],
              [q('Kính thiên văn bị bụi che nên không chụp được ngôi sao lớn ở đó', 'Dust on the telescope hides a big star that is really there'), q('Người ta đã nhìn bằng nhiều kính, nhiều loại sóng rồi thì sao?', 'What if many telescopes and kinds of wave all agree?')]
            ],
            q('Nhìn quỹ đạo mà đoán ra khối lượng: đúng cách con tính khối lượng Mặt Trời từ quỹ đạo Trái Đất. Hai nhà thiên văn được giải Nobel năm 2020 nhờ việc này.', 'They read the mass from the orbits, just as you find the Sun’s mass from Earth’s orbit. Two astronomers shared a Nobel Prize for this in 2020.'),
            { svg: figC2, alt: q('Ngôi sao chạy vòng quanh chỗ trống.', 'A star circling an empty spot.') }) },
          { type: 'chain', title: q('Sinh ra ở đâu, thấy bằng cách nào?', 'Where from, and how seen?'), items: [
              { svg: figStar, alt: q('Ngôi sao xanh biến thành lỗ đen.', 'A blue star becoming a black hole.'), text: q('**Sao rất nặng** hết nhiên liệu thì **lõi sụp xuống**. Lõi đủ nặng thì thành **lỗ đen**.', 'When a **very heavy star** runs out of fuel its **core falls in**. If heavy enough it becomes a **black hole**.') },
              { svg: figGlow, alt: q('Vòng khí sáng quanh vùng tối.', 'Glowing gas round a dark patch.'), text: q('Khí rơi vào nóng lên và **sáng rực**. Năm **2019**, người ta công bố **ảnh đầu tiên**: vòng sáng quanh bóng đen.', 'Gas falling in heats up and **glows**. In **2019** came the **first picture**: a bright ring round a dark shadow.') },
              { svg: figTwo, alt: q('Hai lỗ đen cạnh nhau.', 'Two black holes side by side.'), text: q('Hai lỗ đen **nhập vào nhau** làm không gian **rung lên**: **sóng hấp dẫn**, đo được lần đầu năm **2015**.', 'Two black holes **merging** make space itself **ripple**: **gravitational waves**, first measured in **2015**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Tính bằng tốc độ thoát cho ra đúng bán kính, nhưng là may. Muốn hiểu thật phải dùng thuyết tương đối rộng của Einstein.', 'Escape speed happens to give the right radius. To truly understand it you need Einstein’s general relativity.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bao nhiêu khối lượng, nằm trong chỗ nhỏ cỡ nào?', 'Ask: how much mass, in how small a space?') },
        keyPoints: [
          { svg: figUp, alt: q('Mũi tên bay lên.', 'An arrow going up.'), text: q('Tốc độ thoát: đủ nhanh để không rơi lại.', 'Escape speed: fast enough not to fall back.') },
          { svg: figHorizon, alt: q('Chân trời sự kiện.', 'An event horizon.'), text: q('Trong chân trời sự kiện, ánh sáng cũng không ra.', 'Inside the event horizon not even light escapes.') },
          { svg: figFar, alt: q('Trái Đất và chấm đen.', 'Earth and a black dot.'), text: q('Ở xa, nó kéo như sao cùng khối lượng.', 'From afar it pulls like an equal star.') }
        ],
        links: [
          { lesson: 'p11-gravity-field', note: q('Con đã biết trường hấp dẫn mạnh lên khi khối lượng lớn hơn hoặc lại gần tâm. Bài này đẩy ý ấy tới tận cùng.', 'You know a gravitational field grows with mass and with nearness to the centre. This lesson pushes that idea to its limit.') }
        ]
      },
      practice: {
        questions: [
          mc('p11ld-p1', 'find-error',
            q('Bạn con vẽ lỗ đen là cái lỗ thủng, bên trong trống rỗng. Nhầm ở đâu?', 'Your friend draws a black hole as a puncture with nothing inside. Where is the slip?'),
            [
              [q('Lỗ đen thật ra màu trắng, chụp hình lên mới ra màu đen', 'A black hole is really white, and just comes out black in a photograph'), q('Ánh sáng có ra khỏi đó được không?', 'Can light get out of there?')],
              [q('Lỗ đen chỉ có trong phim, chưa ai tìm ra cái nào', 'They exist in films alone, and none has ever been found'), q('Tấm ảnh năm 2019 chụp cái gì?', 'What does the 2019 picture show?')],
              [q('Lỗ đen là một đám mây bụi dày che hết ánh sáng', 'It is a thick cloud of dust that hides the light'), q('Bụi thì có làm sao quay vòng nhanh vậy không?', 'Could dust swing stars round so fast?')],
              [q('Đó là rất nhiều vật chất dồn vào chỗ cực nhỏ', 'It is a vast amount of matter packed very small'), q('Gọi là lỗ vì vào thì được mà ra thì không.', 'It is called a hole as things go in but not out.'), true]
            ],
            q('Cái tên dễ gây hiểu lầm. Một lỗ đen nặng bằng mười Mặt Trời chỉ rộng cỡ một thành phố lớn.', 'The name misleads. A black hole as heavy as ten Suns is just the size of a large city.'),
            { svg: figP1, alt: q('Một lỗ đen.', 'A black hole.') }),
          mc('p11ld-p2', 'what-if',
            q('Một tàu thăm dò rơi qua khỏi chân trời sự kiện, rồi bật đèn chiếu ngược ra ngoài. Ta ở xa thấy gì?', 'A probe falls past the event horizon, then shines a lamp back outward. What do we see from far away?'),
            [
              [q('Thấy đèn sáng bình thường', 'The lamp, shining as usual'), q('Bên trong đó, muốn ra thì phải nhanh hơn cái gì?', 'Inside there, what must you outrun to leave?')],
              [q('Thấy đèn sáng rực hơn trước', 'The lamp, brighter than before'), q('Có gì tiếp thêm năng lượng cho nó không?', 'Does something add energy to it?')],
              [q('Không thấy gì, ánh sáng ấy không ra tới', 'Nothing, for that light never gets out'), q('Đến ánh sáng cũng không đủ nhanh.', 'Not even light is fast enough.'), true],
              [q('Thấy ánh đèn sau vài năm, vì đường ra xa hơn đường vào', 'The light, but some years late, since the way out is longer than the way in'), q('Trễ hay là không bao giờ tới?', 'Late, or never?')]
            ],
            q('Vì vậy không ai biết chắc bên trong ra sao. Khoa học nói được tới mép, còn phía trong thì mới có giả thuyết.', 'So nobody knows for sure what lies within. Science can speak up to the edge; beyond it there are just theories.'),
            { svg: figP2, alt: q('Đèn chiếu ra ngoài.', 'A lamp shining outward.') }),
          mc('p11ld-p3', 'explain',
            q('Rơi chân trước vào một lỗ đen nhỏ thì người bị kéo dài ra như sợi mì. Vì sao?', 'Fall feet first into a small black hole and you would be drawn out like a noodle. Why?'),
            [
              [q('Vì trong đó nóng quá nên người chảy ra như sáp rồi bị kéo dài', 'Because it is so hot in there that a body melts like wax and gets drawn out'), q('Nóng thì có làm vật dài ra theo một chiều không?', 'Does heat stretch things in one direction?')],
              [q('Vì chân gần hơn nên bị hút mạnh hơn đầu rất nhiều', 'Because the feet are nearer and pulled much harder than the head'), q('Chênh lệch lực giữa hai đầu mới là thứ kéo dãn.', 'It is the difference between the ends that stretches.'), true],
              [q('Vì gió vũ trụ thổi mạnh', 'Because of strong cosmic winds'), q('Ngoài không gian có không khí để tạo gió không?', 'Is there air in space to make a wind?')],
              [q('Vì rơi quá nhanh', 'Because of falling so fast'), q('Nhảy dù rơi nhanh mà người có dài ra không?', 'Do skydivers grow longer?')]
            ],
            q('Mặt Trăng cũng làm vậy với Trái Đất, nhẹ hơn nhiều: phía gần bị kéo mạnh hơn, thành thuỷ triều.', 'The Moon does this to Earth, far more gently: the near side is pulled harder, and that gives us tides.'),
            { svg: figP3, alt: q('Một người đang rơi.', 'A falling person.') }),
          {
            id: 'p11ld-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mặt Trời mà thành lỗ đen thì bán kính 3 km. Bán kính này tăng đều theo khối lượng. Lỗ đen nặng gấp 25 lần Mặt Trời thì đường kính bao nhiêu km?', 'As a black hole the Sun would have a radius of 3 km. That radius grows in step with mass. What is the diameter, in km, of one 25 times as heavy as the Sun?'),
            figure: { svg: figP4, alt: q('Lỗ đen có vạch đường kính.', 'A black hole with its diameter marked.') },
            answer: 150, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 75, feedback: q('Đó là bán kính. Đề hỏi đường kính.', 'That is the radius. The diameter is asked.') },
              { value: 28, feedback: q('Con cộng. “Gấp” thì dùng phép gì?', 'You added. What does “times” call for?') }
            ],
            wrongFeedback: q('Tìm bán kính trước, rồi nhân đôi.', 'Find the radius first, then double it.'),
            hint: q('3 × 25 = 75 km.', '3 × 25 = 75 km.'),
            explain: q('75 × 2 = 150 km. Hai mươi lăm Mặt Trời nằm gọn trong một quãng đường chạy xe vài tiếng.', '75 × 2 = 150 km. Twenty-five Suns fit within a few hours’ drive.')
          },
          {
            id: 'p11ld-p5', type: 'order', kind: 'predict',
            prompt: q('Một ngôi sao cực nặng thành lỗ đen thế nào? Xếp thứ tự.', 'How does a very heavy star become a black hole? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Sao sáng nhờ phản ứng hạt nhân ở lõi', 'The star shines by nuclear reactions in its core') },
              { text: q('Nhiên liệu ở lõi cạn', 'Fuel in the core runs out') },
              { text: q('Không còn gì chống đỡ, lõi sụp xuống', 'With nothing to hold it up, the core falls in') },
              { text: q('Lõi nhỏ hơn chân trời sự kiện của nó', 'The core is smaller than its own event horizon') }
            ],
            wrongFeedback: q('Còn nhiên liệu thì sức nóng còn đỡ được lõi.', 'While there is fuel, heat holds the core up.'),
            hint: q('Sáng, cạn, sụp, khuất.', 'Shine, run out, fall, vanish.'),
            explain: q('Cú sụp chỉ mất chừng một giây, sau khi sao đã sáng hàng triệu năm. Lớp ngoài nhiều khi nổ tung thành siêu tân tinh.', 'The fall takes about a second, after millions of years of shining. The outer layers often blow off as a supernova.')
          },
          mc('p11ld-p6', 'compute',
            q('Lỗ đen giữa Ngân Hà có bán kính chừng 12 triệu km. Ánh sáng đi 300 nghìn km mỗi giây. Nó đi hết quãng ấy trong bao lâu?', 'The black hole in the middle of the Milky Way has a radius of about 12 million km. Light covers 300 thousand km a second. How long would it take to go that far?'),
            [
              [q('40 giây', '40 seconds'), q('12 triệu : 300 nghìn = 40.', '12 million ÷ 300 thousand = 40.'), true],
              [q('25 giây', '25 seconds'), q('Con chia ngược rồi. Quãng đường chia cho gì?', 'You divided the wrong way round. Distance over what?')],
              [q('4 giây', '4 seconds'), q('Con rớt một số không. Đổi 12 triệu ra nghìn xem.', 'You lost a zero. Write 12 million in thousands.')],
              [q('400 giây', '400 seconds'), q('Con dư một số không. Nhân lại với tốc độ thử đi.', 'One zero too many. Multiply back by the speed.')]
            ],
            q('Nặng bằng bốn triệu Mặt Trời mà nằm gọn bên trong quỹ đạo Sao Thuỷ. Nó cách mình chừng 26 nghìn năm ánh sáng.', 'As heavy as four million Suns, yet it would fit inside Mercury’s orbit. It is about 26 thousand light years from us.'),
            { svg: figP6, alt: q('Tia sáng bay.', 'A ray of light.') })
        ]
      },
      apply: {
        intro: q('Video hù doạ, bồn nước đang rút, và câu hỏi của em nhỏ.', 'A scary video, a draining basin, and a child’s question.'),
        questions: [
          mc('p11ld-a1', 'real-world',
            q('Mạng lan truyền video: “Máy gia tốc hạt sắp tạo ra lỗ đen nuốt Trái Đất!” Nhỏ em sợ không ngủ được. Con làm gì?', 'A video goes round: “A particle collider will make a black hole that eats the Earth!” Your little sister cannot sleep. What do you do?'),
            [
              [q('Tìm xem nhà khoa học nói gì, rồi giải thích cho em', 'Look up what scientists say, then explain it to her'), q('Tia vũ trụ đập vào khí quyển mạnh hơn máy ấy, suốt mấy tỉ năm nay.', 'Cosmic rays have hit our air harder than that for billions of years.'), true],
              [q('Chia sẻ tiếp để mọi người kịp chuẩn bị, lỡ có thật thì sao', 'Pass it on so that people can prepare, just in case it turns out to be true'), q('Con đã kiểm tra nguồn chưa mà chia sẻ?', 'Have you checked the source yet?')],
              [q('Cười em nhát', 'Laugh at her for being timid'), q('Em có ngủ được sau khi bị cười không?', 'Would that help her sleep?')],
              [q('Kệ em, sáng mai là em quên', 'Leave her; she will forget by morning'), q('Nếu là con đang sợ thì con muốn gì?', 'What would you want if you were afraid?')]
            ],
            q('Mẹo kiểm tra: ai đăng, họ dẫn nguồn nào, có trang khoa học nào nói giống vậy không. Tựa càng làm mình sợ thì càng nên coi kĩ.', 'To check: who posted it, what source do they give, does any science site agree? The scarier the headline, the closer you should look.'),
            { svg: figA1, alt: q('Video trên điện thoại.', 'A video on a phone.') }),
          mc('p11ld-a2', 'connect',
            q('Bồn nước đang rút. Con kiến bơi ở mép thì thoát được. Trôi vào gần lỗ, nước chảy nhanh hơn kiến bơi. Giống điều gì trong bài?', 'A basin is draining. An ant swimming at the rim can get away. Near the plughole the water runs faster than it can swim. What in the lesson is this like?'),
            [
              [q('Sao cạn nhiên liệu', 'A star running out of fuel'), q('Ở đây cái gì đang thua: nhiên liệu hay tốc độ?', 'What is losing here: fuel, or speed?')],
              [q('Trái Đất quay quanh Mặt Trời', 'Earth going round the Sun'), q('Trái Đất có bị trôi dần vào không?', 'Is Earth drifting inward?')],
              [q('Quả bóng ném lên rồi rơi xuống', 'A ball thrown up that falls down'), q('Đó là chuyện mỗi ngày. Có cái mép nào không?', 'That is everyday. Is there an edge to it?')],
              [q('Tia sáng đã lọt vào quá mép', 'A ray of light that has crossed the edge'), q('Qua mép ấy thì bơi nhanh nhất cũng không ra.', 'Past that edge even the fastest swimmer is lost.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước là thứ cuốn kiến đi. Quanh lỗ đen không có dòng nước nào, chính không gian bị bẻ cong.', 'The picture breaks at one point: water carries the ant. Around a black hole there is no water; space itself is curved.'),
            { svg: figA2, alt: q('Bồn nước có con kiến.', 'A basin with an ant.') }),
          {
            id: 'p11ld-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: “Lỗ đen có bay tới hút mình không?” Con trả lời sao cho em hiểu và hết sợ?', 'A small child asks: “Will a black hole come and suck us in?” How do you answer clearly and kindly?'),
            figure: { svg: figA3, alt: q('Em nhỏ đang hỏi.', 'A child asking.') },
            points: [
              q('Khen câu hỏi hay của em.', 'Praise the good question.'),
              q('Cái gần nhất cũng xa lắm.', 'The nearest is very far away.'),
              q('Nó kéo như ngôi sao cùng khối lượng.', 'It pulls like a star of the same mass.')
            ],
            model: q('Câu hỏi hay quá! Không đâu em. Lỗ đen gần nhất người ta tìm ra xa tới mức ánh sáng phải đi hơn một nghìn năm mới tới. Nó cũng không hút như máy hút bụi: ở xa thì nó kéo y như một ngôi sao nặng bằng nó. Mình cứ ngủ ngon, sáng mai mình cùng xem hình chụp lỗ đen nha.', 'What a good question! No, it will not. The nearest one we know is so far that its light takes over a thousand years to arrive. And it does not suck like a vacuum cleaner: from far off it pulls just like a star of the same weight. Sleep well, and tomorrow we will look at the photo of one.'),
            explain: q('Lỗ đen gần nhất đã biết cách ta chừng một nghìn năm trăm năm ánh sáng, xa tới mức chẳng ảnh hưởng gì tới mình.', 'The nearest known one is about one and a half thousand light years off, too far to affect us at all.')
          }
        ],
        mission: q('Căng một tấm vải thun, đặt hòn bi nặng ở giữa rồi lăn viên bi nhỏ quanh nó. Lăn chậm thì sao, nhanh thì sao? Thay hòn nặng hơn rồi thử lại. Đây chỉ là mô hình: vải lõm xuống vì có trọng lực kéo.', 'Stretch a piece of elastic cloth, set a heavy ball in the middle and roll a marble round it. Slow, then fast: what happens? Try a heavier ball. It is just a model: the cloth sags as gravity pulls it.')
      },
      review: {
        cards: [
          { id: 'p11ld-r1', front: q('Tốc độ thoát là gì?', 'What is escape speed?'), back: q('Tốc độ đủ để bay đi mà không rơi lại.', 'Fast enough to leave and not fall back.') },
          { id: 'p11ld-r2', front: q('Chân trời sự kiện là gì?', 'What is the event horizon?'), back: q('Mép mà bên trong ánh sáng cũng không ra được.', 'The edge from within which light cannot leave.') },
          { id: 'p11ld-r3', front: q('Mặt Trời thành lỗ đen thì quỹ đạo Trái Đất?', 'If the Sun became a black hole, Earth’s orbit?'), back: q('Không đổi, vì khối lượng không đổi.', 'Unchanged, as the mass is unchanged.') },
          { id: 'p11ld-r4', front: q('Lỗ đen sinh ra từ đâu?', 'Where do black holes come from?'), back: q('Lõi của sao rất nặng sụp xuống.', 'The falling core of a very heavy star.') },
          { id: 'p11ld-r5', front: q('Làm sao biết có lỗ đen khi nó tối?', 'How do we know, when it is dark?'), back: q('Nhìn sao quay quanh nó và khí sáng rực.', 'By stars circling it and glowing gas.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
