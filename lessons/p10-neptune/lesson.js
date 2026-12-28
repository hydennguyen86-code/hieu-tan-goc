/* Lesson: p10-neptune — Làm quen với Vật lí: lí thuyết và thực nghiệm (Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-neptune/guess-check'].model, D = M.draw;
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
  function letter(x) { return rect(x, 46, 56, 38, '#fef9c3', 3) + path('M' + (x + 3) + ',49 L' + (x + 28) + ',68 L' + (x + 53) + ',49', INK, 3); }
  function scope(x) { return path('M' + x + ',80 L' + (x + 40) + ',50', '#475569', 14) + path('M' + (x + 18) + ',72 L' + (x + 8) + ',98 M' + (x + 22) + ',72 L' + (x + 34) + ',98', INK, 4); }
  function sheet(x) { return rect(x, 34, 48, 62, '#fff', 3) + path('M' + (x + 8) + ',48 H' + (x + 38) + ' M' + (x + 8) + ',62 H' + (x + 32) + ' M' + (x + 8) + ',76 H' + (x + 38), GY, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(letter(54) + sep(126) + scope(142) + sep(202) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOdd = centred(path('M54,88 Q110,24 176,60', GY, 4) + ball(118, 82, 12, '#67e8f9'), 85);
  var figCalc = centred(sheet(56) + sep(120) + '<circle cx="152" cy="64" r="14" fill="none" stroke="' + RD + '" stroke-width="4" stroke-dasharray="6 5"/>', 89);
  var figLook = centred(scope(58) + ball(126, 40, 9, '#3b82f6'), 106);

  /* learning part 2 */
  var figMissing = centred(ball(82, 64, 24, '#fde047') + '<circle cx="128" cy="64" r="9" fill="none" stroke="' + GY + '" stroke-width="3" stroke-dasharray="4 4"/>' + ball(162, 64, 8, '#a8a29e'), 86);
  var figNew = centred(sheet(56) + path('M112,64 H138 M130,56 L138,64 L130,72', INK, 4) + sheet(148) + path('M160,86 L168,92 L184,80', GN, 5), 74);
  var figModel = centred('<path d="M54,84 V52 Q54,46 60,46 H112 Q118,46 118,52 V84 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + rect(62, 53, 48, 12, '#e0f2fe', 2) + ball(70, 86, 8, '#1e293b') + ball(102, 86, 8, '#1e293b') + path('M130,66 H152 M144,58 L152,66 L144,74', INK, 4) + ball(170, 66, 6, '#1e293b'), 85);

  /* learning part 3 */
  var figEra = centred(rect(56, 58, 40, 30, '#78716c', 3) + rect(62, 38, 10, 20, '#78716c', 2) + sep(112) + '<path d="M146,34 L130,68 H144 L138,96 L162,58 H148 L156,34 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(178) + rect(196, 36, 28, 58, '#1e293b', 5) + rect(200, 43, 20, 40, '#bfdbfe', 2), 60);
  var figScope = centred(ball(70, 64, 6, '#f472b6') + sep(92) + ball(124, 64, 18, '#fb923c') + sep(156) + ball(204, 64, 32, '#fde047'), 50);

  /* questions */
  var figC1 = card(sheet(56) + sep(120) + scope(138) + sep(200) + big(300, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 44, 62, 42, '#dbeafe', 4) + path('M66,74 L80,60 L92,70 L108,52', BL, 4) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP1 = card(sheet(56) + sep(122) + big(262, 84, '?', RED, 54), 126);
  var figP2 = card(scope(58) + '<circle cx="126" cy="40" r="10" fill="none" stroke="' + GY + '" stroke-width="3" stroke-dasharray="4 4"/>' + sep(154) + big(276, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M72,34 Q86,48 86,72 V88 H58 V72 Q58,48 72,34 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + sep(108) + ball(144, 64, 20, '#d6d3d1') + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figP4 = card(ball(82, 64, 24, '#fde047') + path('M114,64 H196', GY, 4) + ball(212, 64, 10, '#3b82f6') + sep(240) + big(318, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<ellipse cx="112" cy="64" rx="56" ry="30" fill="none" stroke="' + GY + '" stroke-width="4"/>' + ball(112, 64, 12, '#fde047') + ball(168, 64, 8, '#3b82f6') + sep(196) + big(298, 84, '?', RED, 54), 126);
  var figA1 = card(ball(64, 64, 8, '#a8a29e') + ball(92, 64, 11, '#fb923c') + ball(128, 64, 16, '#fcd34d') + sep(162) + big(280, 84, '?', RED, 54), 126);
  var figA2 = card(rect(52, 44, 76, 10, '#b45309', 3) + path('M60,58 V96 M120,58 V96', '#b45309', 6) + ball(78, 88, 3, '#fbbf24') + ball(92, 90, 3, '#fbbf24') + ball(106, 87, 3, '#fbbf24') + sep(146) + big(274, 84, '?', RED, 54), 126);
  var figA3 = card(sheet(56) + sep(122) + rect(140, 36, 28, 58, '#1e293b', 5) + rect(144, 43, 20, 40, '#bfdbfe', 2) + sep(186) + big(292, 84, '?', RED, 54), 126);
  var figSummary = centred(sheet(56) + sep(122) + scope(138), 80);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-neptune',
    version: 1,
    minutes: 45,
    summary: q('Vật lí đi bằng hai chân: lí thuyết đoán trước, thực nghiệm kiểm lại. Đoán trật thì phải sửa lí thuyết.', 'Physics walks on two legs: theory predicts, experiment checks. If the guess fails, the theory must change.'),
    terms: [q('lí thuyết', 'theory'), q('thực nghiệm', 'experiment'), q('mô hình', 'model'), q('dự đoán', 'prediction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Khoa Học', verified: '2026-12-27', title: q('Chuyện phát hiện Hải Vương tinh', 'The story of finding Neptune (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wdNT_nSMhQs' },
      { kind: 'video', lang: 'en', source: 'Jonathan Whitmore', verified: '2026-12-27', title: q('Toán học dẫn tới Hải Vương tinh thế nào (tiếng Anh)', 'From error to discovery: how math led to Neptune'), url: 'https://www.youtube.com/watch?v=XwWRwEd-xc4' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1846, một nhà thiên văn ở Berlin mở thư ra đọc. Ngay đêm ấy ông chĩa kính vào chỗ thư dặn và gặp một hành tinh chưa ai biết. Người viết thư chưa hề nhìn thấy nó.', 'In 1846 an astronomer in Berlin opened a letter. That same night he aimed at the spot it named and met a planet nobody knew. The writer of the letter had never seen it.'),
        prompt: q('Sao người viết thư biết chỗ?', 'How did the writer know where?'),
        figure: { svg: figHook, alt: q('Bức thư và kính thiên văn.', 'A letter and a telescope.') },
        options: [
          { text: q('Đoán bừa mà trúng', 'A wild guess that came true') },
          { text: q('Có người khác thấy rồi kể lại', 'Someone else saw it and told him') },
          { text: q('Tính ra từ một hành tinh đi lệch', 'Worked it out from a planet off its path') }
        ],
        answer: 2,
        reveal: q('Sao Thiên Vương cứ đi lệch khỏi chỗ người ta tính. Ông Le Verrier nghĩ: chắc có vật nào ở xa hơn đang kéo nó. Ông ngồi tính ngược mấy tháng, ra được chỗ của vật ấy, rồi viết thư. Hành tinh nằm cách chỗ ông tính chừng một độ. Đó là Sao Hải Vương.', 'Uranus kept straying from where the sums put it. Le Verrier thought: something farther out must be tugging at it. He worked backwards for months, found where that thing should be, and wrote his letter. The planet lay about a degree from his spot. It was Neptune.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-neptune/guess-check',
        tasks: [
          { id: 'p10ef-t1', auto: true, text: q('Mở Họ đang làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What are they doing. Get 4 cases right on the first guess.') },
          { id: 'p10ef-t2', auto: true, text: q('Mở Lời đoán ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How did the guess do. Get 4 cases right on the first guess.') },
          { id: 'p10ef-t3', auto: false, text: q('Đoán xem từ nhà tới trường đi mất mấy phút, rồi bấm giờ thật. Lệch bao nhiêu, vì sao? Kể rồi đánh dấu.', 'Guess how many minutes it takes to get to school, then time it. How far off were you, and why? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai chân của vật lí', 'The two legs of physics'), items: [
              { svg: figOdd, alt: q('Hành tinh nằm lệch khỏi đường vẽ.', 'A planet sits off the drawn path.'), text: q('Bắt đầu từ **chỗ lạ**: Sao Thiên Vương **không nằm đúng chỗ** mà người ta đã tính.', 'It starts with **something odd**: Uranus was **not where** the sums had placed it.') },
              { svg: figCalc, alt: q('Tờ tính toán và vòng tròn trống.', 'A sheet of sums and an empty circle.'), text: q('**Lí thuyết**: dùng định luật và toán để **đoán trước** điều **chưa ai thấy**.', '**Theory**: use laws and maths to **predict** what **nobody has seen**.') },
              { svg: figLook, alt: q('Kính thiên văn và chấm xanh.', 'A telescope and a blue dot.'), text: q('**Thực nghiệm**: đo, thử, nhìn tận nơi để **kiểm lại**. Khớp thì lí thuyết **đứng vững thêm**.', '**Experiment**: measure, try and look, to **check**. A match makes the theory **stand firmer**.') }
          ] },
          { type: 'check', question: mc('p10ef-c1', 'predict',
            q('Hơn hai trăm năm trước bức thư, Galileo đã chấm đúng hành tinh ấy vào sổ. Vì sao người ta không nói ông tìm ra nó?', 'Over two hundred years before the letter, Galileo drew that same planet in his notebook. Why is he not called its discoverer?'),
            [
              [q('Vì kính của ông quá mờ nên chấm ấy chỉ là vết bẩn trên trang giấy', 'Because his telescope was so blurry that the dot was dirt'), q('Chấm ấy có nằm đúng chỗ hành tinh không?', 'Was the dot where the planet really was?')],
              [q('Vì ông tưởng đó là một ngôi sao như bao ngôi sao khác', 'Because he took it for a star like all the others'), q('Thấy mà không biết mình thấy gì thì chưa gọi là tìm ra.', 'Seeing without knowing what you see is not yet a discovery.'), true],
              [q('Vì ông giấu cuốn sổ, không cho ai xem', 'Because he hid the notebook from everyone'), q('Nếu ông đưa sổ ra thì mọi người đọc thấy chữ gì?', 'Had he shown it, what would people have read there?')],
              [q('Vì hồi ấy hành tinh này chưa có trên trời', 'Because the planet was not in the sky yet'), q('Hành tinh hình thành cách đây vài trăm hay vài tỉ năm?', 'Did planets form hundreds or billions of years ago?')]
            ],
            q('Con mắt cần có câu hỏi đi trước. Ông Galle nhìn thấy ngay vì ông biết mình tìm gì và tìm ở đâu.', 'Eyes need a question first. Galle saw it at once because he knew what to look for and where.'),
            { svg: figC1, alt: q('Cuốn sổ và kính thiên văn.', 'A notebook and a telescope.') }) },
          { type: 'chain', title: q('Khi lời đoán trật', 'When the guess fails'), items: [
              { svg: figMissing, alt: q('Mặt Trời, vòng trống, rồi một hành tinh nhỏ.', 'The Sun, an empty circle, a small planet.'), text: q('Sao Thuỷ cũng đi lệch. Người ta lại đoán có hành tinh ẩn, gọi là **Vulcan**. Tìm mãi **không có**.', 'Mercury strayed too. People guessed at another hidden planet, **Vulcan**. They searched and **found none**.') },
              { svg: figNew, alt: q('Tờ cũ đổi thành tờ mới.', 'An old sheet gives way to a new one.'), text: q('Lần này phải **sửa lí thuyết**: Einstein tả trọng lực theo cách mới, và Sao Thuỷ **khớp**.', 'This time the **theory had to change**: Einstein described gravity anew, and Mercury **fitted**.') },
              { svg: figModel, alt: q('Xe buýt thành một chấm.', 'A bus turns into a dot.'), text: q('Để tính được, họ dùng **mô hình**: giữ điều **quan trọng**, bỏ phần **không cần**.', 'To make sums possible they use a **model**: keep what **matters**, drop what **does not**.') }
          ] },
          { type: 'check', question: mc('p10ef-c2', 'explain',
            q('Có nhóm đo thấy một loại hạt bay nhanh hơn ánh sáng. Điều này trái với lí thuyết đã đứng vững cả trăm năm. Họ nên làm gì trước?', 'A team measures particles flying faster than light. That goes against a theory that has stood for a century. What should they do first?'),
            [
              [q('Bỏ ngay lí thuyết cũ, viết lại sách', 'Drop the old theory and rewrite the books at once'), q('Một phép đo mới so với hàng nghìn phép đo cũ thì sao?', 'How does a new reading weigh against thousands of old ones?')],
              [q('Giấu kết quả đi vì chắc chắn sẽ bị cười', 'Hide the result, as people are sure to laugh'), q('Giấu đi thì ai giúp họ tìm ra chỗ sai?', 'If they hide it, who can help find a mistake?')],
              [q('Soi lại máy đo và nhờ nhóm khác đo lại', 'Check the equipment and ask others to repeat it'), q('Họ đã làm vậy, và tìm ra một sợi cáp cắm lỏng.', 'They did just that, and found a loose cable.'), true],
              [q('Sửa con số cho khớp với lí thuyết', 'Change the number to fit the theory'), q('Sửa số rồi thì phép đo còn cho biết điều gì?', 'Once changed, what does a reading tell you?')]
            ],
            q('Đo lại thì hạt không nhanh hơn ánh sáng. Nhóm ấy đã công khai cả kết quả lạ lẫn chỗ sai của mình, và đó là việc đáng nể.', 'Measured again, the particles did not beat light. The team made public both the odd result and their own mistake, which deserves respect.'),
            { svg: figC2, alt: q('Màn hình có đường đo.', 'A screen with a reading.') }) },
          { type: 'chain', title: q('Để làm gì?', 'What is it for?'), items: [
              { svg: figEra, alt: q('Máy hơi nước, tia điện, điện thoại.', 'A steam engine, a spark, a phone.'), text: q('Hiểu **nhiệt** thì có tàu hoả. Hiểu **điện từ** thì có đèn, quạt. Hiểu **chất bán dẫn** thì có điện thoại.', 'Knowing **heat** gave trains. Knowing **electromagnetism** gave lamps and fans. Knowing **semiconductors** gave phones.') },
              { svg: figScope, alt: q('Hạt nhỏ, quả bóng, ngôi sao.', 'A tiny particle, a ball, a star.'), text: q('Vật lí học về **vật chất** và **năng lượng**, từ hạt nhỏ hơn nguyên tử tới cả **vũ trụ**.', 'Physics studies **matter** and **energy**, from bits smaller than atoms to the whole **universe**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây chuyện gọn trong hai bước. Ngoài đời, lí thuyết và thực nghiệm đi qua đi lại nhiều vòng, nhiều năm.', 'Here it takes two steps. In real life theory and experiment go back and forth for many rounds and years.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó đoán trước điều gì, và ai đã kiểm?', 'Ask: what does it predict, and who has checked?') },
        keyPoints: [
          { svg: figCalc, alt: q('Tờ tính và vòng trống.', 'Sums and an empty circle.'), text: q('Lí thuyết đoán trước điều chưa thấy.', 'Theory predicts the unseen.') },
          { svg: figLook, alt: q('Kính thiên văn.', 'A telescope.'), text: q('Thực nghiệm kiểm lại lời đoán.', 'Experiment checks the guess.') },
          { svg: figNew, alt: q('Tờ mới thay tờ cũ.', 'A new sheet for an old one.'), text: q('Trật thì sửa lí thuyết.', 'If it fails, change the theory.') }
        ],
        links: [
          { lesson: 'p10-uncertainty', note: q('Đo thì luôn có sai số. Nhờ biết sai số mà con nói được lời đoán khớp hay trật.', 'Every reading has an error. Knowing it lets you say whether a prediction fits or fails.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ef-p1', 'find-error',
            q('Một bạn nói: “Trọng lực chỉ là lí thuyết thôi, tức là người ta đoán vậy.” Bạn ấy nhầm ở đâu?', 'A classmate says: “Gravity is just a theory, so people are only guessing.” Where is the slip?'),
            [
              [q('Trọng lực không có trong sách vật lí', 'Gravity is not in physics books'), q('Mở mục lục sách Vật lí 10 ra xem.', 'Look at the contents page of your physics book.')],
              [q('Lí thuyết thì không bao giờ được sửa nữa', 'A theory can never be changed again'), q('Đã có lí thuyết nào bị thay chưa?', 'Has any theory ever been replaced?')],
              [q('Chỉ có thực nghiệm mới là vật lí thật', 'Real physics is made of experiments alone'), q('Nếu vậy thì bức thư kia có phải vật lí không?', 'Then was that letter not physics?')],
              [q('Lí thuyết đã qua rất nhiều lần thử, khác với đoán', 'A theory has passed many tests, unlike a guess'), q('Nó cho lời đoán ra số, và đã trúng vô số lần.', 'It gives predictions in numbers, and they have come true countless times.'), true]
            ],
            q('Trong lời nói hằng ngày, “lí thuyết” hay bị dùng với nghĩa “nghĩ vậy thôi”. Trong khoa học, chữ dành cho lời đoán chưa thử là “giả thuyết”.', 'In daily talk “theory” often means “a mere idea”. In science the word for an untested guess is “hypothesis”.'),
            { svg: figP1, alt: q('Tờ giấy ghi lí thuyết.', 'A sheet with a theory.') }),
          mc('p10ef-p2', 'what-if',
            q('Nếu ông Galle chĩa kính đúng chỗ, trời trong, mà nhiều đêm liền không thấy hành tinh nào thì sao?', 'What if Galle aimed at the right spot, under clear skies, night after night, and saw no planet?'),
            [
              [q('Vẫn tin là có, vì phép tính đã làm rất cẩn thận', 'Still believe in it, as the sums were done with care'), q('Tính cẩn thận từ một điều đoán sai thì ra gì?', 'What comes from careful sums on a wrong guess?')],
              [q('Kết luận ngay rằng trọng lực không hề tồn tại', 'Conclude at once that gravity does not exist'), q('Táo rụng ngoài vườn thì giải thích sao?', 'Then how do you explain apples falling?')],
              [q('Phải xem lại lời đoán hoặc phép tính', 'The guess or the sums must be looked at again'), q('Thực nghiệm có quyền nói không với lí thuyết.', 'An experiment has the right to say no to a theory.'), true],
              [q('Vẽ thêm một chấm cho giống với bức thư', 'Draw in a dot so that it matches the letter'), q('Người sau nhìn vào chỗ ấy sẽ thấy gì?', 'What will the next person see at that spot?')]
            ],
            q('Chuyện này đã xảy ra thật, với một hành tinh khác mà người ta đoán là nằm sát Mặt Trời.', 'This did happen, with another planet that people guessed lay close to the Sun.'),
            { svg: figP2, alt: q('Kính thiên văn và chỗ trống.', 'A telescope and an empty spot.') }),
          mc('p10ef-p3', 'explain',
            q('Khi tính đường bay từ Trái Đất tới Mặt Trăng, kĩ sư coi cả con tàu là một chấm. Vì sao làm vậy được?', 'To work out the flight to the Moon, engineers treat the whole ship as a dot. Why is that allowed?'),
            [
              [q('Vì ra ngoài vũ trụ thì con tàu bị co lại rất nhỏ', 'Because out in space the ship shrinks to a tiny size'), q('Phi hành gia trong tàu có bị co lại không?', 'Do the astronauts inside shrink as well?')],
              [q('Vì tàu quá nhỏ so với quãng đường, hình dáng gần như không đổi đường bay', 'Because next to the trip it is tiny, so its shape hardly matters'), q('Lúc ghép tàu với trạm thì phải tính cả hình dáng.', 'For docking, the shape has to come back in.'), true],
              [q('Vì kĩ sư chưa biết hình dáng con tàu ra sao nên đành vẽ tạm một chấm', 'Because engineers do not yet know what the ship looks like, so they draw a dot'), q('Ai là người thiết kế con tàu?', 'Who designed the ship?')],
              [q('Vì vẽ một chấm thì đỡ tốn mực và giấy hơn vẽ tàu', 'Because a dot takes less ink and paper than a ship'), q('Nếu có thừa mực thì họ có đổi cách tính không?', 'With ink to spare, would they do the sums another way?')]
            ],
            q('Mô hình tốt là mô hình bỏ đúng thứ không cần. Bỏ nhầm thứ cần thì kết quả sai.', 'A good model leaves out just what is not needed. Leave out something that matters and the answer is wrong.'),
            { svg: figP3, alt: q('Con tàu và Mặt Trăng.', 'A ship and the Moon.') }),
          {
            id: 'p10ef-p4', type: 'numeric', kind: 'compute',
            prompt: q('Con vẽ mô hình, mỗi xăng-ti-mét ứng với 50 triệu km. Sao Hải Vương cách Mặt Trời khoảng 4500 triệu km. Con đặt nó cách Mặt Trời bao nhiêu xăng-ti-mét?', 'You draw a model in which each centimetre stands for 50 million km. Neptune is about 4500 million km from the Sun. How many centimetres away do you place it?'),
            figure: { svg: figP4, alt: q('Mặt Trời và một hành tinh xa.', 'The Sun and a far planet.') },
            answer: 90, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 225000, feedback: q('Con nhân rồi. Cứ 50 triệu km thì được một xăng-ti-mét, vậy phải làm phép gì?', 'You multiplied. Each 50 million km makes a centimetre, so which operation is it?') },
              { value: 9, feedback: q('Đếm lại số 0 xem có thiếu không.', 'Count the zeros again. Is any missing?') }
            ],
            wrongFeedback: q('Trong 4500 có mấy lần 50?', 'How many times does 50 go into 4500?'),
            hint: q('4500 : 50.', '4500 : 50.'),
            explain: q('4500 : 50 = 90 cm. Trong mô hình ấy, Mặt Trời chỉ là một hạt cát chưa tới nửa mi-li-mét, và Trái Đất cách nó 3 cm.', '4500 : 50 = 90 cm. In that model the Sun is a grain of sand under half a millimetre wide, and the Earth sits 3 cm away.')
          },
          {
            id: 'p10ef-p5', type: 'order', kind: 'predict',
            prompt: q('Đèn bàn tối om. Xếp cách tìm lỗi theo kiểu nhà vật lí.', 'Your desk lamp is dead. Put the steps in order, the way a physicist would.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thấy đèn không sáng dù đã bật', 'Notice that it stays dark when switched on') },
              { text: q('Đoán: chắc là cháy bóng', 'Guess that the bulb has blown') },
              { text: q('Suy ra: thay bóng tốt thì đèn phải sáng', 'Work out that a good bulb should light up') },
              { text: q('Rút điện, thay bóng rồi bật thử', 'Unplug, change the bulb, then try it') }
            ],
            wrongFeedback: q('Phải đoán lỗi ở đâu trước thì mới biết cần thử gì chứ?', 'Must you not guess the fault before you know what to try?'),
            hint: q('Thấy, đoán, suy ra, thử.', 'Notice, guess, work out, try.'),
            explain: q('Đèn vẫn tối thì sao? Thì lời đoán thứ nhất bị loại, con đoán tiếp: ổ cắm, dây, công tắc. Việc bên trong dây và ổ điện thì để người lớn làm.', 'Still dark? Then your first guess is out and you make another: socket, cord, switch. Leave anything inside cords and sockets to an adult.')
          },
          mc('p10ef-p6', 'compute',
            q('Sao Hải Vương được tìm ra năm 1846. Nó đi hết một vòng quanh Mặt Trời mất 165 năm. Nó đi xong vòng đầu tiên kể từ ngày ấy vào năm nào?', 'Neptune was found in 1846. It takes 165 years to go round the Sun. In what year did it complete its first lap since then?'),
            [
              [q('2011', '2011'), q('1846 + 165 = 2011. Cả loài người chờ hơn một thế kỉ rưỡi mới xem trọn một vòng.', '1846 + 165 = 2011. People waited over a century and a half to see a full lap.'), true],
              [q('1681', '1681'), q('Con trừ. Vòng ấy đi xong trước hay sau khi tìm ra?', 'You subtracted. Was the lap done before or after the discovery?')],
              [q('2176', '2176'), q('Con cộng hai vòng. Đề hỏi vòng thứ mấy?', 'You added two laps. Which lap is asked for?')],
              [q('1911', '1911'), q('Con thiếu mất một thế kỉ. Cộng lại hàng trăm.', 'You lost a century. Add the hundreds again.')]
            ],
            q('Lí thuyết cho biết trước chỗ của nó suốt cả vòng, và ngày nào nhìn lên cũng thấy nó ở đúng đó.', 'The theory told in advance where it would be all the way round, and each time people looked, there it was.'),
            { svg: figP6, alt: q('Một hành tinh trên đường đi quanh Mặt Trời.', 'A planet on its path round the Sun.') })
        ]
      },
      apply: {
        intro: q('Trò nhảy lơ lửng, vệt vụn bánh, và lời than của bạn.', 'A floating jump, a trail of crumbs, and a friend who sighs.'),
        questions: [
          mc('p10ef-a1', 'real-world',
            q('Clip lan truyền: “Chín giờ tối nay các hành tinh thẳng hàng, ai nhảy lên sẽ lơ lửng!” Em con định leo lên bàn để nhảy. Con làm gì?', 'A clip is going round: “At nine tonight the planets line up, and anyone who jumps will float!” Your little brother is about to jump off a table. What do you do?'),
            [
              [q('Rủ em đứng dưới sàn nhảy, đúng giờ xem lời đoán trúng hay trật', 'Get him to jump on the floor at nine and see if the claim holds'), q('Lời đoán có giờ rõ ràng thì thử được, mà thử thì chọn cách an toàn.', 'A claim with a set hour can be tested, so test it safely.'), true],
              [q('Lên bàn nhảy cùng em cho nó khỏi sợ', 'Climb up and jump with him so he is not scared'), q('Nếu lời đoán trật thì hai anh em rơi xuống đâu?', 'If the claim is wrong, where do you both land?')],
              [q('Chia sẻ clip cho cả lớp cùng nhảy cho vui', 'Share the clip so that the whole class can jump'), q('Con đã biết nó đúng chưa mà gửi đi?', 'Do you know it is true before you pass it on?')],
              [q('Bảo em nhảy từ ghế vì ghế thấp hơn', 'Tell him to use a chair, as it is lower'), q('Có cách nào thử mà không phải leo lên gì không?', 'Is there a way to test without climbing at all?')]
            ],
            q('Các hành tinh ở quá xa: sức kéo của chúng lên con nhỏ hơn sức hút của Trái Đất hàng triệu lần. Trò đùa này cứ vài năm lại quay lại.', 'The planets are too far away: their pull on you is millions of times weaker than the Earth’s. This joke comes back every few years.'),
            { svg: figA1, alt: q('Ba hành tinh thẳng hàng.', 'Three planets in a line.') }),
          mc('p10ef-a2', 'connect',
            q('Mẹ thấy vụn bánh rơi thành vệt, liền cúi xuống đúng gầm bàn và gặp em đang ăn vụng. Vệt vụn bánh giống thứ gì?', 'Mum sees a trail of crumbs, bends down at just the right table and finds your brother with the cake. What is the trail of crumbs like?'),
            [
              [q('Chiếc kính thiên văn ở Berlin', 'The telescope in Berlin'), q('Mẹ dùng gì để nhìn thấy em?', 'What did Mum use to see him?')],
              [q('Hành tinh mới tìm ra', 'The newly found planet'), q('Trong chuyện này, ai mới là thứ được tìm ra?', 'In this story, who is the thing found?')],
              [q('Cuốn sổ của Galileo', 'Galileo’s notebook'), q('Vụn bánh có bị hiểu nhầm thành thứ khác không?', 'Were the crumbs mistaken for something else?')],
              [q('Chỗ lệch của Sao Thiên Vương', 'The odd drift of Uranus'), q('Nó là dấu vết để lại, dẫn tới thứ chưa thấy.', 'It is a trace that leads to something not yet seen.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mẹ chỉ cần nhìn theo vệt, còn bức thư phải tính ngược mấy tháng trời mới ra chỗ nấp.', 'The picture breaks at one point: Mum just follows the trail, while the letter took months of working backwards.'),
            { svg: figA2, alt: q('Gầm bàn có vụn bánh.', 'Crumbs under a table.') }),
          {
            id: 'p10ef-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con than: “Học Vật lí làm gì, toàn công thức, ra đời có ai dùng đâu.” Con nói gì với bạn?', 'Your friend sighs: “Why learn physics? It is all formulas, and nobody uses them in real life.” What do you say?'),
            figure: { svg: figA3, alt: q('Tờ công thức và chiếc điện thoại.', 'A sheet of formulas and a phone.') },
            points: [
              q('Đồ dùng quanh mình làm ra nhờ vật lí.', 'Things around us exist thanks to physics.'),
              q('Công thức cho biết trước điều sẽ xảy ra.', 'A formula tells what will happen.'),
              q('Cách nghĩ: đoán, thử, sửa dùng ở đâu cũng được.', 'Guess, test, fix works anywhere.')
            ],
            model: q('Điện thoại bạn đang cầm có pin, màn hình, sóng, đều nhờ người ta hiểu vật lí. Công thức là cách nói trước chuyện sắp xảy ra: cầu chịu được mấy xe, tàu tới lúc nào. Sau này làm nghề khác thì bạn vẫn dùng cách nghĩ ấy: đoán, thử, sai thì sửa.', 'The battery, screen and signal of your phone all came from people understanding physics. A formula says ahead of time what will happen: how many trucks a bridge can hold, when a ship arrives. Whatever job you choose, you can still use the habit: guess, test, fix.'),
            explain: q('Bạn than có khi vì đang học đuối. Hỏi xem bạn kẹt chỗ nào rồi ngồi làm chung một bài.', 'Your friend may be sighing because they are falling behind. Ask where they are stuck and do a problem together.')
          }
        ],
        mission: q('Buộc một vật nhỏ vào sợi dây, treo cho đung đưa nhẹ. Đoán trước: dây dài gấp bốn thì một lượt qua lại lâu gấp mấy? Ghi ra giấy rồi mới bấm giờ mười lượt với mỗi dây. Khớp không?', 'Tie a small object to a string and let it swing gently. Predict first: with a string four times as long, how many times longer is a swing? Write it down, then time ten swings with each string. Does it match?')
      },
      review: {
        cards: [
          { id: 'p10ef-r1', front: q('Lí thuyết dùng để làm gì?', 'What is a theory for?'), back: q('Đoán trước điều chưa thấy bằng định luật và toán.', 'To predict the unseen with laws and maths.') },
          { id: 'p10ef-r2', front: q('Thực nghiệm dùng để làm gì?', 'What is an experiment for?'), back: q('Kiểm lại lời đoán bằng cách đo, thử.', 'To check a prediction by measuring.') },
          { id: 'p10ef-r3', front: q('Sao Hải Vương được tìm ra thế nào?', 'How was Neptune found?'), back: q('Tính từ chỗ lệch của Sao Thiên Vương, rồi nhìn đúng chỗ.', 'Worked out from Uranus straying, then looked for.') },
          { id: 'p10ef-r4', front: q('Lời đoán trật thì sao?', 'What if a prediction fails?'), back: q('Xem lại phép đo, rồi sửa lời đoán hoặc lí thuyết.', 'Check the reading, then fix the guess or the theory.') },
          { id: 'p10ef-r5', front: q('Mô hình là gì?', 'What is a model?'), back: q('Bản đơn giản, giữ điều quan trọng, bỏ phần thừa.', 'A simple version that keeps what matters.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
