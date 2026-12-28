/* Lesson: b11-stress — Căng thẳng, adrenaline và cortisol (Sinh học 11, cảm ứng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-stress/pedals'].model, D = M.draw;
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
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function beat(x, c, n) { var d = 'M' + x + ',66', i; for (i = 0; i < n; i++) d += ' h' + 6; return path('M' + x + ',66 H' + (x + 8) + ' L' + (x + 15) + ',40 L' + (x + 23) + ',90 L' + (x + 30) + ',66 H' + (x + 38) + (n > 1 ? ' L' + (x + 45) + ',40 L' + (x + 53) + ',90 L' + (x + 60) + ',66 H' + (x + 68) : ' H' + (x + 68)), c, 4); }
  function brain(x) { return '<path d="M' + (x - 24) + ',66 Q' + (x - 26) + ',38 ' + (x + 4) + ',38 Q' + (x + 28) + ',38 ' + (x + 28) + ',62 Q' + (x + 28) + ',82 ' + (x + 8) + ',82 H' + (x - 10) + ' Q' + (x - 24) + ',82 ' + (x - 24) + ',66 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(72) + sep(98) + beat(114, RD, 2) + sep(198) + big(298, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figAlarm = centred(brain(82) + ball(76, 72, 5, '#ef4444'), 116);
  var figFast = centred(beat(60, RD, 2), 106);
  var figSlow = centred('<path d="M58,90 Q74,88 84,58 Q90,44 100,46 H150 V90 Z" fill="#fde68a"/>' + path('M56,92 H152', INK, 3) + path('M58,90 Q74,88 84,58 Q90,44 100,46 H150', OR, 4), 96);

  /* learning part 2 */
  var figBrake = centred(beat(60, GN, 1), 106);
  var figStuck = centred(rect(60, 46, 40, 36, '#fecaca', 8) + ball(80, 64, 9, '#ef4444') + path('M108,46 L118,38 M110,64 H122 M108,82 L118,90', RD, 4), 109);
  var figCost = centred(path('M80,34 Q58,44 62,68 Q70,92 98,86 Q74,76 80,34 Z', INK, 3) + path('M106,42 L124,60 M124,42 L106,60', RD, 5), 107);

  /* learning part 3 */
  var figMove = centred(ball(84, 42, 8, '#fed7aa') + path('M82,52 L78,72 L92,82 L88,95 M78,72 L64,86 M82,56 L98,64 M81,57 L68,66', INK, 5), 119);
  var figTalk = centred(person(70, '#93c5fd') + person(116, '#fca5a5') + path('M86,44 H100 M86,52 H100', GY, 3), 107);

  /* questions */
  var figC1 = card(rect(56, 78, 60, 14, '#a16207', 2) + ball(86, 44, 7, '#fed7aa') + rect(78, 53, 16, 25, '#c4b5fd', 5) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figC2 = card(ball(78, 64, 22, '#fed7aa') + path('M106,58 Q122,54 138,60 M106,70 Q122,76 138,70', BL, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP1 = card(person(72, '#fca5a5') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figP2 = card(path('M60,92 L88,40 L116,92 Z', INK, 4) + path('M88,58 V72 M88,79 V84', RD, 6) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card(rect(58, 48, 30, 40, '#bfdbfe', 2) + rect(88, 48, 30, 40, '#bfdbfe', 2) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP4 = card(beat(60, BL, 2) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(82, 64, 26, '#fff') + path('M82,64 V46 M82,64 L95,71', INK, 4) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 32, 30, 62, '#1e293b', 5) + rect(65, 40, 20, 40, '#bae6fd', 2) + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M58,82 Q64,78 64,60 Q64,40 82,40 Q100,40 100,60 Q100,78 106,82 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 89, 4, INK) + path('M112,48 Q118,58 112,68', GY, 4) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#86efac') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figSummary = centred(beat(60, RD, 2) + sep(144) + beat(160, GN, 1), 56);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-stress',
    version: 1,
    minutes: 45,
    summary: q('Gặp chuyện lo, cơ thể bật báo động: adrenaline trong vài giây, cortisol sau vài phút. Bật rồi tắt thì tốt, kêu hoài thì hại.', 'Worry sets off an alarm: adrenaline in seconds, cortisol in minutes. On and then off is good; ringing on and on does harm.'),
    terms: [q('căng thẳng', 'stress'), q('tuyến trên thận', 'adrenal glands'), q('cortisol', 'cortisol'), q('hệ thần kinh', 'nervous system')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bác sĩ là Doctor', verified: '2026-12-27', title: q('Stress ảnh hưởng đến cơ thể thế nào?', 'How does stress affect the body? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=R208Ym8YAVw' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Căng thẳng ảnh hưởng tới cơ thể ra sao (tiếng Anh)', 'How stress affects your body'), url: 'https://www.youtube.com/watch?v=v-t1Z5-oPtU' }
    ],
    steps: {
      hook: {
        scenario: q('Ngồi chờ phát đề, tim con đập thình thịch, tay lạnh ngắt, bụng quặn lên. Mà con có chạy đi đâu đâu.', 'You sit waiting for the test paper. Your heart pounds, your hands are icy, your stomach knots. Yet you are not running anywhere.'),
        prompt: q('Cơ thể đang làm gì vậy?', 'What is the body up to?'),
        figure: { svg: figHook, alt: q('Một bạn và nhịp tim nhanh.', 'A student and a fast heartbeat.') },
        options: [
          { text: q('Nó bị ốm nên báo cho con biết', 'It is ill and letting you know') },
          { text: q('Nó bị lạnh nên run cho ấm', 'It is cold and shivering to warm up') },
          { text: q('Nó chuẩn bị như sắp phải chạy trốn hay đánh nhau', 'It is getting ready as if to run away or fight') }
        ],
        answer: 2,
        reveal: q('Bộ máy này có từ thời tổ tiên gặp thú dữ. Não không phân biệt giỏi giữa con cọp và tờ đề thi: cứ thấy nguy là bật báo động. Máu dồn về tim, cơ bắp và rút bớt khỏi da, ruột, nên tay lạnh, bụng quặn. Khó chịu, nhưng nó đang cố giúp con.', 'This machinery dates from when our ancestors met wild beasts. The brain is not good at telling a tiger from a test paper: it senses danger and sounds the alarm. Blood rushes to heart and muscles and away from skin and gut, so hands go cold and the stomach knots. It feels bad, but it is trying to help.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-stress/pedals',
        tasks: [
          { id: 'b11cg-t1', auto: true, text: q('Mở Ga hay phanh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Gas or brake. Get 4 cases right on the first guess.') },
          { id: 'b11cg-t2', auto: true, text: q('Mở Cần giúp tới mức nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much help is needed. Get 4 cases right on the first guess.') },
          { id: 'b11cg-t3', auto: false, text: q('Đếm nhịp tim trong nửa phút. Thở ra thật chậm mười lần rồi đếm lại. Có khác không? Kể rồi đánh dấu.', 'Count your pulse for half a minute. Breathe out very slowly ten times and count again. Any change? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai đợt báo động', 'Two waves of alarm'), items: [
              { svg: figAlarm, alt: q('Bộ não có đốm đỏ.', 'A brain with a red spot.'), text: q('Một vùng sâu trong **não** thấy nguy thì **báo động ngay**, trước cả khi con kịp nghĩ.', 'A region deep in the **brain** senses danger and **sounds the alarm** before you can think.') },
              { svg: figFast, alt: q('Nhịp tim dồn dập màu đỏ.', 'A rapid red heartbeat.'), text: q('Vài **giây**: **adrenaline** từ tuyến trên thận làm **tim nhanh, thở gấp**, đường vào máu.', 'In **seconds**: **adrenaline** from the adrenal glands makes **heart and breath race** and sugar enter the blood.') },
              { svg: figSlow, alt: q('Đường cong màu cam lên chậm rồi giữ cao.', 'An orange curve rising slowly and staying up.'), text: q('Vài **phút** sau: **cortisol** giữ đường huyết cao, để cơ thể **gắng được lâu hơn**.', '**Minutes** later: **cortisol** keeps blood sugar up, so the body can **keep going longer**.') }
          ] },
          { type: 'check', question: mc('b11cg-c1', 'predict',
            q('Trước giờ lên sân khấu, hồi hộp vừa phải và hồi hộp quá mức thì ảnh hưởng tới phần diễn khác nhau ra sao?', 'Before going on stage, how does being a little nervous differ from being far too nervous?'),
            [
              [q('Hồi hộp bao nhiêu cũng làm diễn dở', 'Any nerves at all spoil the show'), q('Vận động viên giỏi có hồi hộp không?', 'Do great athletes get nervous?')],
              [q('Vừa phải thì tập trung hơn, quá mức thì đầu óc trống rỗng', 'A little sharpens you; too much makes your mind go blank'), q('Báo động là để giúp, miễn là đừng kêu quá to.', 'The alarm is there to help, if it is not too loud.'), true],
              [q('Càng hồi hộp thì diễn càng hay, không có giới hạn nào hết cả', 'The more nervous you are the better you perform, with no limit whatsoever'), q('Con đã bao giờ run tới mức quên hết chưa?', 'Have you ever shaken so much that you forgot it all?')],
              [q('Hồi hộp không ảnh hưởng gì', 'Nerves make no difference'), q('Tim đập nhanh có làm giọng run không?', 'Does a racing heart shake your voice?')]
            ],
            q('Tự nói “mình đang hào hứng” giúp nhiều người diễn tốt hơn là cố ép mình “bình tĩnh đi”.', 'Telling yourself “I am excited” helps many people more than ordering yourself to “calm down”.'),
            { svg: figC1, alt: q('Một bạn trên sân khấu.', 'Someone on a stage.') }) },
          { type: 'chain', title: q('Khi chuông không chịu tắt', 'When the alarm will not stop'), items: [
              { svg: figBrake, alt: q('Nhịp tim chậm lại màu xanh.', 'A calmer green heartbeat.'), text: q('Hết nguy, **nhánh thần kinh làm dịu** đạp phanh. Tim chậm, ruột làm việc lại.', 'Danger over, the **calming branch of the nerves** hits the brake. The heart slows and the gut gets back to work.') },
              { svg: figStuck, alt: q('Hộp chuông báo động kêu.', 'An alarm box ringing.'), text: q('Lo **nhiều tuần, nhiều tháng** thì báo động **bật hoài**, cortisol không chịu xuống.', 'Worry for **weeks and months** keeps the alarm **on**, and cortisol will not come down.') },
              { svg: figCost, alt: q('Mặt trăng và dấu gạch.', 'A moon and a cross.'), text: q('Lâu ngày: **ngủ kém, dễ ốm, huyết áp tăng**, khó tập trung, dễ cáu.', 'In time: **poor sleep, more colds, higher blood pressure**, trouble focusing, a short temper.') }
          ] },
          { type: 'check', question: mc('b11cg-c2', 'explain',
            q('Thở ra thật chậm và dài thì tim đập chậm lại. Vì sao cách đơn giản vậy mà có tác dụng?', 'A slow, long breath out makes the heart slow down. Why does such a simple thing work?'),
            [
              [q('Vì thở chậm làm hết sạch adrenaline trong máu ngay', 'Because slow breathing clears all adrenaline at once'), q('Hormone trong máu mất đi trong một hơi thở được không?', 'Can a hormone vanish in one breath?')],
              [q('Vì tim mệt nên tự nghỉ', 'Because the heart is tired and rests'), q('Tim có được nghỉ hẳn không?', 'Does the heart ever take time off?')],
              [q('Vì nhịp thở ra gửi tín hiệu theo dây thần kinh tới tim, báo là đang an toàn', 'Because breathing out sends a signal along a nerve to the heart: all is safe'), q('Hơi thở là cái phanh hiếm hoi con tự đạp được.', 'Breath is one of the few brakes you can press yourself.'), true],
              [q('Vì con quên chuyện đang lo', 'Because you forget the worry'), q('Máy đo nhịp tim có đổi cả khi con vẫn còn lo không?', 'Does the pulse change even while you still worry?')]
            ],
            q('Thử hít vào bốn nhịp, thở ra sáu nhịp, vài phút. Thấy chóng mặt thì thở lại bình thường.', 'Try breathing in for four counts and out for six, for a few minutes. If you feel dizzy, go back to normal breathing.'),
            { svg: figC2, alt: q('Người đang thở ra.', 'Someone breathing out.') }) },
          { type: 'chain', title: q('Tắt chuông', 'Turning it off'), items: [
              { svg: figMove, alt: q('Một người đang chạy.', 'Someone running.'), text: q('**Vận động** xài đúng thứ cơ thể vừa chuẩn bị. Thêm **ngủ đủ**, **thở chậm**, ra ngoài trời.', '**Moving** uses just what the body got ready. Add **enough sleep**, **slow breathing** and time outdoors.') },
              { svg: figTalk, alt: q('Hai người nói chuyện.', 'Two people talking.'), text: q('**Kể cho người mình tin.** Không biết kể với ai thì gọi **111**, miễn phí, ngày đêm.', '**Tell someone you trust.** If you cannot think of anyone, call **111**: free, day and night.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta ví như ga và phanh. Thật ra hai nhánh thần kinh luôn cùng làm việc, chỉ khác bên nào mạnh hơn lúc ấy.', 'We spoke of gas and brake. Really both branches always work together, and one is just stronger at a time.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chuông này bật rồi tắt, hay đang kêu hoài?', 'Ask: did this alarm stop, or does it ring on?') },
        keyPoints: [
          { svg: figFast, alt: q('Nhịp tim nhanh.', 'A fast heartbeat.'), text: q('Adrenaline: vài giây. Cortisol: vài phút.', 'Adrenaline: seconds. Cortisol: minutes.') },
          { svg: figStuck, alt: q('Chuông kêu hoài.', 'An alarm that rings on.'), text: q('Báo động kéo dài nhiều tháng thì hại.', 'An alarm that lasts months does harm.') },
          { svg: figTalk, alt: q('Hai người nói chuyện.', 'Two people talking.'), text: q('Kể cho người tin cậy, hoặc gọi 111.', 'Tell someone you trust, or call 111.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết tín hiệu chạy theo dây thần kinh. Bài này xem khi tín hiệu là “nguy hiểm” thì cả cơ thể đổi ra sao.', 'You know signals run along nerves. This lesson shows how the whole body changes when the signal is “danger”.') }
        ]
      },
      practice: {
        questions: [
          mc('b11cg-p1', 'find-error',
            q('Anh họ con nói: “Con trai mạnh mẽ thì không biết căng thẳng là gì. Ai run là yếu đuối.” Nhầm ở đâu?', 'Your cousin says: “Tough boys do not know stress. Whoever trembles is weak.” Where is the slip?'),
            [
              [q('Con trai thì yếu hơn con gái nên mới hay căng thẳng', 'Boys are weaker than girls and so get stressed more'), q('Có cần so ai yếu hơn ai không?', 'Is there any need to rank who is weaker?')],
              [q('Căng thẳng là bệnh, ai mắc thì phải uống thuốc', 'Stress is an illness, and all who have it need medicine'), q('Hồi hộp trước giờ thi có phải bệnh không?', 'Are nerves before a test an illness?')],
              [q('Người mạnh mẽ có căng thẳng nhưng phải giấu thật kĩ', 'Tough people do feel it but must hide it well'), q('Giấu đi thì tim có đập chậm lại không?', 'Does hiding it slow the heart?')],
              [q('Ai cũng có phản ứng này; nó có sẵn trong cơ thể', 'We all have this reaction; it is built into the body'), q('Không có nó thì tổ tiên mình khó sống sót.', 'Without it our ancestors would hardly have survived.'), true]
            ],
            q('Nói ra được là mình đang sợ thì cần nhiều can đảm. Con trai cũng được khóc và được nhờ giúp.', 'It takes courage to say you are afraid. Boys may cry and ask for help too.'),
            { svg: figP1, alt: q('Một người anh họ.', 'A cousin.') }),
          mc('b11cg-p2', 'what-if',
            q('Nếu cơ thể hoàn toàn không có phản ứng báo động này thì sao?', 'What if the body had no such alarm at all?'),
            [
              [q('Sống thảnh thơi và an toàn hơn', 'Life would be easy and safer'), q('Xe lao tới mà người cứ thong thả thì sao?', 'A car rushes at you and you stay at ease. Then what?')],
              [q('Học giỏi hơn', 'You would learn better'), q('Mai thi mà không thấy chút lo nào thì con có ôn bài không?', 'With a test tomorrow and not a flicker of worry, would you study?')],
              [q('Gặp nguy hiểm thì phản ứng chậm, khó thoát', 'In danger you would react too slowly to escape'), q('Nửa giây nhanh hơn cũng có thể cứu mạng.', 'Being half a second faster can save a life.'), true],
              [q('Tim sẽ ngừng đập', 'The heart would stop'), q('Lúc con ngủ thì ai giữ nhịp tim?', 'What keeps the beat while you sleep?')]
            ],
            q('Có người bị hỏng tuyến trên thận, thiếu cortisol. Với họ, một cơn sốt cũng có thể nguy hiểm, nên phải uống thuốc bù hằng ngày.', 'Some people have damaged adrenal glands and lack cortisol. For them even a fever can be dangerous, so they take a daily replacement.'),
            { svg: figP2, alt: q('Biển báo nguy hiểm.', 'A danger sign.') }),
          mc('b11cg-p3', 'explain',
            q('Bạn con thức tới hai giờ sáng để học vì lo thi. Sao hôm sau lại nhớ kém hơn?', 'Your friend stays up until two to study, worried about the test. Why is their memory worse the next day?'),
            [
              [q('Vì đầu óc chỉ chứa được một số chữ nhất định, học thêm là tràn ra', 'Because a brain can hold just so many words, and any extra study spills out'), q('Người biết ba thứ tiếng có bị tràn không?', 'Does it spill in people who speak three languages?')],
              [q('Vì não cất bài vào trí nhớ trong lúc ngủ, mà lo lắng còn cản thêm', 'Because the brain files lessons away during sleep, and worry gets in the way too'), q('Ngủ cũng là một phần của việc học.', 'Sleep is part of studying.'), true],
              [q('Vì đèn học làm mờ mắt', 'Because the desk lamp blurs the eyes'), q('Mắt đỡ mỏi rồi thì có nhớ lại được không?', 'Once the eyes have rested, does it come back?')],
              [q('Vì ban đêm chữ khó thuộc hơn', 'Because words are harder at night'), q('Học lúc bảy giờ tối thì sao?', 'What about seven in the evening?')]
            ],
            q('Chia bài ra nhiều buổi ngắn, tối trước ngày thi ngủ đủ. Học cách này nhớ lâu hơn hẳn nhồi một đêm.', 'Spread it over short sessions and sleep well before the test. You remember far longer than by cramming in one night.'),
            { svg: figP3, alt: q('Quyển sách mở.', 'An open book.') }),
          {
            id: 'b11cg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong 15 giây, lúc ngồi yên con đếm được 19 nhịp tim, trước giờ thuyết trình đếm được 29. Mỗi phút tim nhanh hơn bao nhiêu nhịp?', 'In 15 seconds you count 19 beats sitting still, and 29 just before a talk. How many more beats a minute is that?'),
            figure: { svg: figP4, alt: q('Đường nhịp tim.', 'A heartbeat line.') },
            answer: 40, tolerance: 0, unit: q('nhịp', 'beats'),
            commonErrors: [
              { value: 10, feedback: q('Đó là trong 15 giây. Một phút có mấy lần 15 giây?', 'That is for 15 seconds. How many of those in a minute?') },
              { value: 116, feedback: q('Đó là nhịp trước giờ thuyết trình. Đề hỏi hơn bao nhiêu.', 'That is the rate before the talk. How many more is asked.') }
            ],
            wrongFeedback: q('Mỗi phút có bốn lần 15 giây.', 'A minute has four lots of 15 seconds.'),
            hint: q('29 − 19 = 10 trong 15 giây.', '29 − 19 = 10 in 15 seconds.'),
            explain: q('(29 − 19) × 4 = 40 nhịp mỗi phút. Cơ thể chưa hề chạy bước nào, vậy mà tim đã chuẩn bị sẵn.', '(29 − 19) × 4 = 40 beats a minute. You have not run a step, yet the heart is ready.')
          },
          {
            id: 'b11cg-p5', type: 'order', kind: 'predict',
            prompt: q('Có tiếng còi xe sát bên. Xếp thứ tự những gì xảy ra.', 'A horn blares right beside you. Put what happens in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tai gửi tín hiệu lên não', 'The ears send a signal to the brain') },
              { text: q('Não báo động cho tuyến trên thận', 'The brain alerts the adrenal glands') },
              { text: q('Adrenaline đổ vào máu', 'Adrenaline pours into the blood') },
              { text: q('Tim đập nhanh, cơ nhận thêm máu', 'The heart races and muscles get more blood') }
            ],
            wrongFeedback: q('Hormone phải vào máu rồi mới tới được tim.', 'A hormone has to be in the blood before it reaches the heart.'),
            hint: q('Tai, não, tuyến, tim.', 'Ears, brain, gland, heart.'),
            explain: q('Tất cả chỉ mất vài giây. Còn có dây thần kinh đi thẳng tới tim, nên con giật mình gần như tức thì.', 'It all takes seconds. Nerves also run straight to the heart, so the jolt is almost instant.')
          },
          mc('b11cg-p6', 'compute',
            q('Con hít vào 4 giây rồi thở ra 8 giây. Làm vậy trong 4 phút thì được bao nhiêu hơi?', 'You breathe in for 4 seconds and out for 8. How many breaths is that in 4 minutes?'),
            [
              [q('20 hơi', '20 breaths'), q('Mỗi hơi 12 giây, 240 : 12 = 20.', 'Each breath takes 12 seconds, 240 ÷ 12 = 20.'), true],
              [q('60 hơi', '60 breaths'), q('Con mới tính lúc hít vào. Còn lúc thở ra?', 'You counted the breath in. What about out?')],
              [q('30 hơi', '30 breaths'), q('Con mới tính lúc thở ra. Còn lúc hít vào?', 'You counted the breath out. What about in?')],
              [q('128 hơi', '128 breaths'), q('Con nhân cả ba số. Thở chậm mà được nhiều hơi vậy sao?', 'You multiplied all three. So many, when breathing slowly?')]
            ],
            q('Tức là năm hơi mỗi phút, chậm hơn lúc bình thường nhiều. Thấy hụt hơi thì rút ngắn lại, đừng cố.', 'That is five a minute, far slower than usual. If you feel short of air, shorten it and do not force it.'),
            { svg: figP6, alt: q('Đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Tin nhắn nửa đêm, cái chuông kẹt, và em nhỏ trước ngày thi.', 'A midnight text, a stuck alarm, and a child before a test.'),
        questions: [
          mc('b11cg-a1', 'real-world',
            q('Gần nửa đêm, bạn thân nhắn: “Tớ mệt lắm rồi, không muốn thức dậy nữa. Đừng kể ai nha.” Con làm gì?', 'Near midnight your best friend texts: “I am so tired. I do not want to wake up any more. Do not tell anyone.” What do you do?'),
            [
              [q('Báo người lớn ngay, và nhắn cho bạn: “Tớ ở đây”', 'Tell an adult right away, and text: “I am here”'), q('Lời hứa giữ kín không quan trọng bằng mạng sống của bạn.', 'A promise of secrecy matters less than a life.'), true],
              [q('Giữ kín vì đã hứa, mai lên lớp rồi tính tiếp', 'Keep it secret as promised, and sort it out in class tomorrow'), q('Nếu đêm nay bạn cần giúp thì sao?', 'What if your friend needs help tonight?')],
              [q('Nhắn: “Có gì đâu mà buồn”', 'Text: “That is nothing to be sad about”'), q('Nghe vậy bạn có muốn kể tiếp không?', 'Would that make your friend want to go on?')],
              [q('Chụp màn hình hỏi cả lớp', 'Post a screenshot to the class'), q('Bạn sẽ thấy sao khi cả lớp biết?', 'How would your friend feel if all the class knew?')]
            ],
            q('Tổng đài 111 nghe trẻ em ngày đêm, miễn phí. Nếu bạn đang gặp nguy hiểm thì gọi 115. Con không phải tự mình gánh chuyện này.', 'The 111 child helpline answers day and night, free. If your friend is in danger, call 115. You do not have to carry this by yourself.'),
            { svg: figA1, alt: q('Tin nhắn trên điện thoại.', 'A message on a phone.') }),
          mc('b11cg-a2', 'connect',
            q('Chuông báo cháy ở chung cư bị kẹt, kêu suốt ngày đêm. Ai cũng mệt, mất ngủ, và lúc có khói thật thì chẳng ai để ý. Giống điều gì trong bài?', 'A block’s fire alarm is stuck and rings day and night. People are worn out and sleepless, and when real smoke comes nobody notices. What in the lesson is this like?'),
            [
              [q('Tim đập nhanh lúc bị chó đuổi', 'A racing heart when a dog chases you'), q('Chuông ấy kêu đúng lúc hay kêu hoài?', 'Did that alarm ring at the right time, or endlessly?')],
              [q('Thở ra chậm cho tim dịu lại', 'Breathing out slowly to calm the heart'), q('Đó là tắt chuông hay để chuông kêu?', 'Is that silencing the alarm, or letting it ring?')],
              [q('Hồi hộp vừa phải trước khi diễn', 'Being a little nervous before a show'), q('Diễn xong thì chuông có tắt không?', 'After the show, does the alarm stop?')],
              [q('Cortisol cao suốt vì lo kéo dài', 'Cortisol staying high from long worry'), q('Thứ cứu mạng trong vài phút thì bào mòn trong vài tháng.', 'What saves you for minutes wears you down over months.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thợ tới là chuông tắt. Với người thì cần thời gian, có người đi cùng, và đôi khi cần bác sĩ tâm lí.', 'The picture breaks at one point: a repairer can stop the bell. People need time, company and sometimes a psychologist.'),
            { svg: figA2, alt: q('Chuông đang reo.', 'A ringing bell.') }),
          {
            id: 'b11cg-a3', type: 'open', kind: 'explain',
            prompt: q('Em con khóc: “Mai thi mà em run quá. Điểm kém là đời em hết rồi.” Con nói gì với em?', 'Your little brother is crying: “The test is tomorrow and I am shaking. A bad mark and my life is over.” What do you say?'),
            figure: { svg: figA3, alt: q('Em nhỏ đang lo.', 'A worried child.') },
            points: [
              q('Nghe em, công nhận là em đang lo.', 'Listen, and say that the worry is real.'),
              q('Run là cơ thể đang chuẩn bị giúp em.', 'Shaking is the body getting ready to help.'),
              q('Cùng làm một việc nhỏ: thở, ngủ sớm.', 'Do one small thing together: breathe, sleep early.')
            ],
            model: q('Anh hiểu, hồi trước anh cũng run vậy. Run là cơ thể đang lên dây cót giúp mình đó, không phải em kém đâu. Một bài kiểm tra không quyết định được đời ai hết. Mình thở chậm với nhau vài phút, soạn cặp, rồi đi ngủ sớm nha. Mai về kể anh nghe.', 'I understand. I used to shake like that too. It is your body winding itself up to help, not a sign that you are bad at this. One test does not decide a life. Let us breathe slowly for a few minutes, pack your bag and go to bed early. Tell me all about it tomorrow.'),
            explain: q('Nếu em lo như vậy nhiều tuần liền, đau bụng, không chịu đi học thì nói với ba mẹ để đưa em đi gặp chuyên gia.', 'If the worry goes on for weeks, with tummy aches or refusing school, tell your parents so that he can see a specialist.')
          }
        ],
        mission: q('Viết ra ba người con có thể gọi khi thấy quá sức, kèm số điện thoại, và số 111. Cất ở chỗ dễ thấy. Rồi hỏi một người thân: “Lúc căng thẳng, ba mẹ làm gì cho nhẹ bớt?” Thử cách ấy cùng nhau một lần.', 'Write down three people you could call when things get too much, with their numbers, and 111. Keep it where you can see it. Then ask someone at home: “What do you do when you are stressed?” Try it together once.')
      },
      review: {
        cards: [
          { id: 'b11cg-r1', front: q('Vì sao tay lạnh khi hồi hộp?', 'Why do hands go cold with nerves?'), back: q('Máu dồn về cơ bắp, rút bớt khỏi da.', 'Blood goes to the muscles and away from the skin.') },
          { id: 'b11cg-r2', front: q('Hormone nào tới trước?', 'Which hormone comes first?'), back: q('Adrenaline, chỉ sau vài giây.', 'Adrenaline, within seconds.') },
          { id: 'b11cg-r3', front: q('Cortisol làm gì?', 'What does cortisol do?'), back: q('Giữ đường huyết cao để gắng được lâu hơn.', 'It keeps blood sugar up so you can last longer.') },
          { id: 'b11cg-r4', front: q('Cái phanh con tự đạp được?', 'Which brake can you press yourself?'), back: q('Thở ra thật chậm và dài.', 'A slow, long breath out.') },
          { id: 'b11cg-r5', front: q('Bạn nói không muốn sống nữa thì sao?', 'A friend says they no longer want to live?'), back: q('Ở cạnh bạn và báo người lớn ngay; 111, 115.', 'Stay close and tell an adult at once; 111, 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
