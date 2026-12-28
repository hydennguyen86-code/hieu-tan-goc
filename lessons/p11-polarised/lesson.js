/* Lesson: p11-polarised — Phân cực ánh sáng (Vật lí 11, sóng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-polarised/filter'].model, D = M.draw;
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
  function star(x, y, r) { var d = Math.round(r * 0.7); return path('M' + (x - r) + ',' + y + ' H' + (x + r) + ' M' + x + ',' + (y - r) + ' V' + (y + r) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x - d) + ',' + (y + d) + ' L' + (x + d) + ',' + (y - d), OR, 4); }
  function filt(x, c) { return rect(x, 40, 34, 48, c || '#e0f2fe', 3) + path('M' + (x + 9) + ',46 V82 M' + (x + 17) + ',46 V82 M' + (x + 25) + ',46 V82', GY, 2); }
  function phone(x, c) { return rect(x, 34, 32, 60, '#1e293b', 5) + rect(x + 5, 42, 22, 38, c, 2); }
  function shades(x) { return rect(x, 52, 30, 22, '#334155', 9) + rect(x + 38, 52, 30, 22, '#334155', 9) + path('M' + (x + 30) + ',58 H' + (x + 38), INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shades(56) + sep(140) + phone(156, '#020617') + sep(204) + big(301, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWave = centred(path('M56,64 Q66,34 76,64 Q86,94 96,64 Q106,34 116,64 Q126,94 136,64', OR, 5), 104);
  var figAll = centred(star(82, 64, 24), 118);
  var figFilter = centred(star(76, 64, 18) + filt(110) + path('M168,42 V86', OR, 5), 87);

  /* learning part 2 */
  var figGlare = centred(path('M56,40 L92,80 L128,40', OR, 5) + rect(56, 84, 76, 10, '#7dd3fc', 1), 107);
  var figLens = centred(path('M56,64 H92', OR, 5) + filt(104, '#cbd5e1').replace('stroke="' + GY, 'stroke="' + INK), 104);
  var figCross = centred(rect(56, 46, 46, 36, '#cbd5e1', 2) + rect(84, 38, 36, 52, '#cbd5e1', 2) + rect(84, 46, 18, 36, '#020617', 1), 112);

  /* learning part 3 */
  var figTwist = centred(path('M60,44 H84 M64,57 L80,71 M72,78 V94', BL, 6) + path('M104,64 H122 M116,57 L124,64 L116,71', INK, 4), 109);
  var figPixel = centred(rect(58, 42, 22, 44, '#fef9c3', 2) + rect(84, 42, 22, 44, '#020617', 2) + rect(110, 42, 22, 44, '#fef9c3', 2), 105);

  /* questions */
  var figC1 = card(rect(56, 42, 26, 44, '#e2e8f0', 2) + '<path d="M106,38 L128,60 L106,90 L88,68 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + rect(134, 42, 26, 44, '#e2e8f0', 2) + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M58,66 Q80,46 106,66 Q80,86 58,66 Z M106,66 L122,54 V78 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + ball(70, 63, 2, INK) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP1 = card(shades(56) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP2 = card(ball(82, 64, 24, '#fed7aa') + path('M82,46 V82', INK, 10) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP3 = card(rect(58, 50, 16, 28, '#64748b', 2) + '<path d="M74,56 L96,40 V88 L74,72 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M108,50 Q116,64 108,78', BL, 4) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figP4 = card(filt(56) + filt(104) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(56, 38, 66, 42, '#bae6fd', 3) + path('M89,82 V92 M74,93 H104', INK, 4) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 34, 44, 60, '#ef4444', 4) + rect(68, 42, 28, 18, '#020617', 1) + path('M106,50 H118 V84', INK, 4) + sep(138) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(rect(60, 36, 50, 58, '#fbbf24', 5) + path('M85,46 V84', INK, 7) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figA3 = card(shades(56) + path('M66,40 H114 M108,34 L115,40 L108,46', GN, 4) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figSummary = centred(star(76, 64, 18) + filt(110) + path('M168,42 V86', OR, 5), 87);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-polarised',
    version: 1,
    minutes: 45,
    summary: q('Ánh sáng là sóng ngang nên có chiều rung. Tấm lọc phân cực chỉ cho một chiều qua. Kính râm và màn hình LCD đều dùng điều này.', 'Light is a transverse wave, so it has a direction of swing. A polarising filter passes just one. Sunglasses and LCD screens use this.'),
    terms: [q('phân cực', 'polarisation'), q('sóng ngang', 'transverse wave'), q('tấm lọc', 'filter'), q('tinh thể lỏng', 'liquid crystal')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý Lê Tùng', verified: '2026-12-27', title: q('Sự phân cực ánh sáng. Định luật Malus', 'Polarisation of light. Malus’s law (Vietnamese)'), url: 'https://www.youtube.com/watch?v=TzaGV94AgJY' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-12-27', title: q('Ánh sáng phân cực (tiếng Anh)', 'Polarization of light'), url: 'https://www.youtube.com/watch?v=HH58VmUbOKM' }
    ],
    steps: {
      hook: {
        scenario: q('Trời nắng, chị con đeo cặp kính râm mới rồi xoay ngang máy tính bảng để coi phim. Màn hình đen thui. Tiếng phim vẫn chạy đều.', 'On a sunny day your sister puts on new sunglasses and turns her tablet sideways to watch a film. The screen is pitch black. The sound plays on.'),
        prompt: q('Màn hình bị gì vậy?', 'What is wrong with the screen?'),
        figure: { svg: figHook, alt: q('Kính râm và màn hình đen.', 'Sunglasses and a black screen.') },
        options: [
          { text: q('Máy nóng quá nên tự tắt màn hình', 'It overheated and switched the screen off') },
          { text: q('Kính tối quá nên không thấy gì hết', 'The lenses are too dark to see anything') },
          { text: q('Màn hình vẫn sáng, nhưng kính không cho qua', 'It is still lit, but the lenses let none of it by') }
        ],
        answer: 2,
        reveal: q('Tháo kính ra là thấy phim. Ánh sáng từ màn hình ấy rung theo đúng một chiều, còn kính thì chỉ nhận chiều vuông góc với nó. Xoay máy lại một phần tư vòng là sáng. Không phải máy nào cũng vậy: có máy chỉ mờ đi hay đổi màu.', 'Take the glasses off and there is the film. Light from that screen swings in one direction, while the lenses accept the one at right angles to it. Turn the tablet a quarter-turn and it is bright. Not all screens do this: some just dim or change colour.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-polarised/filter',
        tasks: [
          { id: 'p11fc-t1', auto: true, text: q('Mở Có lọt qua không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it get through. Get 4 cases right on the first guess.') },
          { id: 'p11fc-t2', auto: true, text: q('Mở Rung kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it swing. Get 4 cases right on the first guess.') },
          { id: 'p11fc-t3', auto: false, text: q('Tìm một cặp kính râm, nhìn màn hình máy tính bỏ túi hay điện thoại qua một mắt kính, rồi xoay từ từ. Có tối đi không? Kể rồi đánh dấu.', 'Find sunglasses, look at a calculator or phone screen through one lens and turn it slowly. Does it darken? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ánh sáng có chiều rung', 'Light has a direction of swing'), items: [
              { svg: figWave, alt: q('Sóng uốn lên xuống.', 'A wave bending up and down.'), text: q('Ánh sáng là **sóng ngang**: nó rung **vuông góc với đường đi**, như sợi dây được vẩy.', 'Light is a **transverse wave**: it swings **across its path**, like a flicked rope.') },
              { svg: figAll, alt: q('Nhiều vạch toả ra mọi hướng.', 'Lines pointing every way.'), text: q('Đèn và Mặt Trời phát ánh sáng rung **đủ mọi chiều**, lẫn lộn vào nhau.', 'Lamps and the Sun send out light swinging **every way** at once.') },
              { svg: figFilter, alt: q('Ánh sáng qua tấm lọc còn một vạch dọc.', 'Light leaving a filter as one upright line.'), text: q('**Tấm lọc phân cực** chỉ cho **một chiều** qua. Ra khỏi đó, ánh sáng **rung theo chiều của tấm lọc**.', 'A **polarising filter** passes just **one direction**. What comes out **swings the filter’s way**.') }
          ] },
          { type: 'check', question: mc('p11fc-c1', 'predict',
            q('Hai tấm lọc vuông góc đã chặn hết ánh sáng. Giờ luồn thêm tấm thứ ba nằm nghiêng vào giữa. Con thấy gì?', 'Two filters at right angles block all the light. Now slip a third, tilted one between them. What do you see?'),
            [
              [q('Vẫn đen, vì đã chặn hết rồi', 'Still black, as all was blocked already'), q('Tấm ở giữa đứng trước hay sau tấm cuối?', 'Is the middle sheet before or after the last one?')],
              [q('Sáng lên một phần, dù có thêm một tấm chắn', 'It brightens a little, though a sheet was added'), q('Tấm nghiêng cho ra ánh sáng rung nghiêng, nên tấm cuối cho qua một phần.', 'The tilted sheet lets out tilted light, so the last passes some of it.'), true],
              [q('Đen hơn lúc nãy, vì càng nhiều tấm chắn thì càng ít ánh sáng', 'Blacker than before, as every extra sheet always means even less light'), q('Lúc nãy còn chút ánh sáng nào để giảm nữa không?', 'Was any light left to lose?')],
              [q('Hiện ra bảy sắc cầu vồng', 'A rainbow appears'), q('Tấm lọc này tách màu hay tách chiều rung?', 'Does this filter sort colours, or directions?')]
            ],
            q('Tấm lọc không chỉ chặn: thứ lọt qua sẽ rung theo chiều của chính nó. Đo thật thì tấm giữa để nghiêng 45° là sáng nhất.', 'A filter does more than block: what gets through swings along its own direction. The view is brightest with the middle one at 45°.'),
            { svg: figC1, alt: q('Ba tấm lọc, tấm giữa nằm nghiêng.', 'Three filters, the middle one tilted.') }) },
          { type: 'chain', title: q('Kính râm chọn chiều', 'Sunglasses that choose'), items: [
              { svg: figGlare, alt: q('Tia sáng dội trên mặt nước.', 'A ray bouncing off water.'), text: q('Ánh sáng dội từ mặt nước, mặt đường ướt thì **phần lớn rung ngang**. Đó là ánh chói.', 'Light bouncing off water or a wet road swings **mostly sideways**. That is glare.') },
              { svg: figLens, alt: q('Vạch ngang gặp tấm kính có khe dọc.', 'A sideways line meeting a lens with upright slits.'), text: q('Kính phân cực có “khe” **dọc**. Ánh chói **bị chặn**, cảnh vật khác vẫn thấy.', 'Polarised lenses have **upright** “slits”. Glare is **stopped** while the rest stays visible.') },
              { svg: figCross, alt: q('Hai tấm chồng nhau, chỗ chồng đen.', 'Two overlapping sheets, black where they cross.'), text: q('Hai tấm lọc **vuông góc** nhau thì **gần như đen hẳn**.', 'Two filters **at right angles** are **almost fully black**.') }
          ] },
          { type: 'check', question: mc('p11fc-c2', 'explain',
            q('Người câu cá đeo kính phân cực thì nhìn thấy cá dưới nước rõ hơn. Vì sao?', 'Anglers wearing polarised glasses see the fish under water more clearly. Why?'),
            [
              [q('Vì kính phóng to con cá lên', 'Because the glasses enlarge the fish'), q('Kính râm có độ cong như kính lúp không?', 'Are sunglasses curved like a magnifier?')],
              [q('Vì kính làm nước trong hơn', 'Because the glasses make water clearer'), q('Tháo kính ra thì nước có đục lại không?', 'Does it go cloudy when they come off?')],
              [q('Vì kính bỏ bớt ánh chói từ mặt nước, còn ánh sáng từ cá vẫn qua', 'Because they remove much of the surface glare, while light from the fish still passes'), q('Ánh sáng từ dưới nước lên không bị nghiêng về chiều ngang như ánh chói.', 'Light from below does not lean sideways as the glare does.'), true],
              [q('Vì cá phát ra ánh sáng riêng', 'Because fish give off their own light'), q('Ban đêm có thấy cá sáng lên không?', 'Do fish glow at night?')]
            ],
            q('Nhìn rõ không có nghĩa là nước cạn. Đáy trông gần hơn thật, nên đừng thấy vậy mà bước xuống.', 'Seeing well does not mean it is shallow. The bottom looks nearer than it is, so do not step in on that account.'),
            { svg: figC2, alt: q('Con cá.', 'A fish.') }) },
          { type: 'chain', title: q('Màn hình tinh thể lỏng', 'The liquid crystal screen'), items: [
              { svg: figTwist, alt: q('Các que xoay dần từ ngang sang dọc.', 'Rods turning from flat to upright.'), text: q('Màn hình LCD kẹp **tinh thể lỏng** giữa hai tấm lọc. Các phân tử xếp xoắn, **xoay chiều rung** theo.', 'An LCD holds **liquid crystal** between two filters. Its molecules lie in a twist and **turn the swing**.') },
              { svg: figPixel, alt: q('Ba ô, ô giữa đen.', 'Three cells, the middle one black.'), text: q('**Có điện** thì chỗ xoắn duỗi ra, ánh sáng **bị chặn**: một điểm đen. Ánh sáng ra khỏi màn hình **rung một chiều**.', '**With a voltage** the twist straightens and light **is blocked**: a dark dot. Light leaving the screen **swings one way**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Tấm lọc không có khe thật. Đó là những phân tử dài xếp song song, hút ánh sáng rung dọc theo chúng.', 'The filter has no real slits. It has long parallel molecules that absorb light swinging along them.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ánh sáng này rung chiều nào, và tấm lọc nhận chiều nào?', 'Ask: which way does this light swing, and which way does the filter accept?') },
        keyPoints: [
          { svg: figFilter, alt: q('Ánh sáng qua tấm lọc.', 'Light through a filter.'), text: q('Tấm lọc chỉ cho một chiều rung qua.', 'A filter passes one direction of swing.') },
          { svg: figLens, alt: q('Vạch ngang bị kính chặn.', 'A sideways line stopped by a lens.'), text: q('Ánh chói phần lớn rung ngang, kính khe dọc chặn lại.', 'Glare swings mostly sideways; upright lenses stop it.') },
          { svg: figPixel, alt: q('Ba ô màn hình.', 'Three screen cells.'), text: q('Ánh sáng từ màn hình LCD rung một chiều.', 'Light from an LCD swings one way.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết sóng ngang rung vuông góc với đường truyền. Bài này dùng chính cái chiều rung ấy để lọc ánh sáng.', 'You know a transverse wave swings across its path. This lesson uses that very direction to filter light.') }
        ]
      },
      practice: {
        questions: [
          mc('p11fc-p1', 'find-error',
            q('Anh con khoe: “Kính này phân cực, nên khỏi lo tia UV, nhìn thẳng Mặt Trời cũng được.” Nhầm ở đâu?', 'Your brother boasts: “These are polarised, so no UV worry; I can even look at the Sun.” Where is the slip?'),
            [
              [q('Kính phân cực thì chỉ dùng được vào ban đêm thôi, không dùng ban ngày', 'Polarised glasses are for night use alone and are useless in the daytime'), q('Ban đêm mặt nước có chói không?', 'Is there glare off water at night?')],
              [q('Kính phân cực thì luôn thua kính râm thường ở mọi mặt', 'Polarised glasses are worse than plain ones in every way'), q('Lái xe trên đường ướt lúc nắng thì loại nào đỡ chói?', 'On a wet sunny road, which cuts the glare?')],
              [q('Tia UV chỉ có ở biển, trong thành phố thì không có', 'UV is found just by the sea and not in the city'), q('Đi học giữa trưa trong phố có bị cháy da không?', 'Can you get sunburnt walking home in town?')],
              [q('Lọc chiều rung và chắn UV là hai việc khác nhau', 'Sorting directions and stopping UV are two separate jobs'), q('Phải tìm nhãn UV400 riêng. Và không kính râm nào nhìn Mặt Trời được.', 'Look for a UV400 label too. And no sunglasses make the Sun safe.'), true]
            ],
            q('Nhìn Mặt Trời làm cháy võng mạc mà không thấy đau. Kính phân cực vẫn để lọt quá nhiều ánh sáng.', 'Looking at the Sun burns the retina without pain. Polarised glasses still let far too much through.'),
            { svg: figP1, alt: q('Cặp kính râm.', 'A pair of sunglasses.') }),
          mc('p11fc-p2', 'what-if',
            q('Đang đeo kính phân cực ngắm mặt hồ hết chói, con nằm nghiêng hẳn đầu sang một bên. Chuyện gì xảy ra?', 'Your polarised glasses have tamed the glare on a lake. Now you lie with your head right over on its side. What happens?'),
            [
              [q('Không đổi gì, vì kính vẫn là kính ấy', 'Nothing, as they are the same glasses'), q('Khe của kính lúc này nằm theo chiều nào?', 'Which way do the slits of the lens lie now?')],
              [q('Mặt hồ tối đen hoàn toàn', 'The lake turns completely black'), q('Ánh sáng từ hồ có rung cùng một chiều hết không?', 'Does all the light from the lake swing one way?')],
              [q('Ánh chói hiện ra trở lại', 'The glare comes back'), q('Chiều của kính giờ trùng với chiều của ánh chói.', 'The lens now lines up with the glare.'), true],
              [q('Mặt hồ đổi sang màu đỏ', 'The lake turns red'), q('Chiều rung có quyết định màu không?', 'Does the direction of swing set the colour?')]
            ],
            q('Vì vậy kính phân cực được làm để đeo thẳng. Có con ong thì khác: mắt nó đọc được chiều rung trên bầu trời để tìm đường về tổ.', 'So such glasses are made to be worn level. Bees do better: their eyes read the swing of skylight to find the way home.'),
            { svg: figP2, alt: q('Cái đầu và chiều của kính.', 'A head and the lens direction.') }),
          mc('p11fc-p3', 'explain',
            q('Có tấm lọc phân cực cho ánh sáng, nhưng không ai làm được tấm lọc phân cực cho tiếng nói trong không khí. Vì sao?', 'There are polarising filters for light, but nobody can make one for speech in air. Why?'),
            [
              [q('Vì tiếng nói đi chậm quá nên tấm lọc nào cũng bị nó vòng qua hết', 'Because speech travels so slowly that it always slips round any filter'), q('Sóng nước còn chậm hơn, nó có rung lên xuống không?', 'Water waves are slower still. Do they swing up and down?')],
              [q('Vì sóng âm rung dọc theo đường đi, không có chiều ngang nào để chọn', 'Because sound swings along its path, so there is no crosswise direction to pick'), q('Chỉ sóng ngang mới phân cực được.', 'Transverse waves alone can be polarised.'), true],
              [q('Vì tai không thấy được sóng', 'Because ears cannot see waves'), q('Mắt có thấy từng sóng ánh sáng không?', 'Can eyes see single light waves?')],
              [q('Vì tiếng nói quá nhỏ', 'Because speech is too quiet'), q('Loa thật to thì có khác không?', 'Would a very loud speaker change that?')]
            ],
            q('Đây cũng là cách người ta biết ánh sáng là sóng ngang: nó phân cực được.', 'This is also how people learnt that light is a transverse wave: it can be polarised.'),
            { svg: figP3, alt: q('Cái loa.', 'A loudspeaker.') }),
          {
            id: 'p11fc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đèn thường chiếu 880 lux qua tấm lọc thứ nhất, còn lại một nửa. Tấm thứ hai xoay lệch 60 độ, cho qua một phần tư số còn lại. Còn bao nhiêu lux?', 'A plain lamp shines 880 lux on a first filter, which passes half. A second, turned by 60 degrees, passes a quarter of what is left. How many lux remain?'),
            figure: { svg: figP4, alt: q('Hai tấm lọc đặt nối nhau.', 'Two filters in a row.') },
            answer: 110, tolerance: 0, unit: q('lux', 'lux'),
            commonErrors: [
              { value: 220, feedback: q('Con bỏ quên một tấm. Ánh sáng đi qua mấy tấm?', 'You left out a filter. How many does the light pass?') },
              { value: 440, feedback: q('Đó là sau tấm thứ nhất. Còn tấm thứ hai nữa.', 'That is after the first. There is a second one.') }
            ],
            wrongFeedback: q('Tính sau từng tấm một.', 'Work it out one filter at a time.'),
            hint: q('Sau tấm thứ nhất còn 440 lux.', 'After the first, 440 lux remain.'),
            explain: q('880 : 2 : 4 = 110 lux. Phần “một phần tư” là bình phương cosin của góc lệch: định luật Malus.', '880 ÷ 2 ÷ 4 = 110 lux. The “quarter” is the squared cosine of the angle: Malus’s law.')
          },
          {
            id: 'p11fc-p5', type: 'order', kind: 'predict',
            prompt: q('Một điểm sáng trên màn hình LCD được làm ra thế nào? Xếp thứ tự.', 'How is one bright dot on an LCD screen made? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đèn nền sáng, rung đủ mọi chiều', 'The backlight shines, swinging every way') },
              { text: q('Tấm lọc đầu giữ lại một chiều', 'The first filter keeps one direction') },
              { text: q('Tinh thể lỏng xoay chiều rung đi', 'Liquid crystal turns that direction') },
              { text: q('Tấm lọc cuối cho ánh sáng ra ngoài', 'The last filter lets the light out') }
            ],
            wrongFeedback: q('Tinh thể lỏng cần ánh sáng đã rung một chiều.', 'Liquid crystal needs light that already swings one way.'),
            hint: q('Đèn, lọc, xoay, lọc.', 'Lamp, filter, turn, filter.'),
            explain: q('Muốn điểm ấy tối thì cho điện vào: tinh thể lỏng thôi xoay, tấm cuối chặn lại. Mỗi điểm còn có kính màu đỏ, lục, lam.', 'To darken the dot, apply a voltage: the crystal stops turning and the last filter blocks. Each dot also has red, green and blue glass.')
          },
          mc('p11fc-p6', 'compute',
            q('Một màn hình đổi hình 125 lần mỗi giây. Tinh thể lỏng phải xoay xong trong bao nhiêu mili giây?', 'A screen changes its picture 125 times a second. Within how many milliseconds must the liquid crystal turn?'),
            [
              [q('8 mili giây', '8 milliseconds'), q('1000 : 125 = 8.', '1000 ÷ 125 = 8.'), true],
              [q('125 mili giây', '125 milliseconds'), q('Đó là số lần mỗi giây. Đổi càng nhiều thì mỗi lần dài hay ngắn?', 'That is times per second. More changes: is each longer or shorter?')],
              [q('80 mili giây', '80 milliseconds'), q('Con dời nhầm một chữ số. Thử nhân lại xem.', 'You slipped a digit. Multiply back to check.')],
              [q('875 mili giây', '875 milliseconds'), q('Con lấy 1000 trừ đi. Chia đều một giây thì làm phép gì?', 'You subtracted from 1000. How do you share out a second?')]
            ],
            q('Xoay không kịp thì hình cũ còn sót, quả bóng đang bay kéo theo cái đuôi mờ. Người chơi trò chơi gọi đó là bóng mờ.', 'Too slow, and the old picture lingers: a flying ball drags a blurry tail. Gamers call that ghosting.'),
            { svg: figP6, alt: q('Màn hình.', 'A screen.') })
        ]
      },
      apply: {
        intro: q('Trụ bơm xăng tối đen, thùng thư khe dọc, và cặp kính ngoài chợ.', 'A black petrol pump, a letterbox slot, and market sunglasses.'),
        questions: [
          mc('p11fc-a1', 'real-world',
            q('Ở cây xăng, ba con đeo kính râm nhìn màn hình trụ bơm thấy đen thui, tưởng máy hư. Con bảo ba làm gì?', 'At the petrol station your father, in sunglasses, finds the pump screen black and thinks it is broken. What do you suggest?'),
            [
              [q('Tháo kính ra hoặc nghiêng đầu rồi nhìn lại', 'Take the glasses off, or tilt your head, and look again'), q('Màn hình ấy phát ánh sáng rung một chiều.', 'That screen sends out light swinging one way.'), true],
              [q('Đi tìm cây xăng khác, vì máy hư thì tính tiền sai hết', 'Find another station, since a broken pump gets all the sums wrong'), q('Người không đeo kính có thấy số không?', 'Can someone without sunglasses read it?')],
              [q('Lấy điện thoại rọi vào màn hình cho sáng', 'Shine a phone at the screen to light it'), q('Rọi thêm có làm ánh sáng của nó đổi chiều không?', 'Would extra light change its direction?')],
              [q('Vỗ vào máy vài cái', 'Give the machine a few slaps'), q('Vỗ thì chiều rung có đổi không?', 'Would that change the swing?')]
            ],
            q('Phi công thường được khuyên không đeo kính phân cực vì lí do này: vài màn hình trong buồng lái có thể tối đi. Người chạy xe máy cũng nên thử trước với đồng hồ xe.', 'Pilots are usually advised against polarised glasses for this reason: some cockpit screens may go dark. Motorbike riders should test them on the dashboard first.'),
            { svg: figA1, alt: q('Trụ bơm xăng có màn hình đen.', 'A petrol pump with a black screen.') }),
          mc('p11fc-a2', 'connect',
            q('Thùng thư có khe dọc. Cầm lá thư đứng thì lọt, cầm nằm ngang thì mắc lại. Giống điều gì trong bài?', 'A letterbox has an upright slot. Hold the letter upright and it drops in; hold it flat and it sticks. What in the lesson is this like?'),
            [
              [q('Đèn nền phía sau màn hình', 'The lamp behind the screen'), q('Đèn nền có chọn chiều nào không?', 'Does the backlight choose a direction?')],
              [q('Ong tìm đường về tổ', 'Bees finding the way home'), q('Ong đọc chiều hay chặn chiều?', 'Do bees read the direction, or block it?')],
              [q('Mặt hồ hắt nắng lên mắt', 'A lake throwing sunlight at your eyes'), q('Ở đó ánh sáng dội lại hay chui qua khe?', 'Does light bounce there, or pass a slot?')],
              [q('Tấm lọc chỉ nhận đúng một chiều rung', 'A filter accepting one direction of swing'), q('Đúng chiều thì qua, vuông góc thì kẹt.', 'Lined up it passes; at right angles it sticks.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lá thư nghiêng nửa chừng thì kẹt cả lá. Ánh sáng nghiêng thì vẫn qua được một phần.', 'The picture breaks at one point: a letter held at a slant sticks altogether. Slanted light still gets partly through.'),
            { svg: figA2, alt: q('Thùng thư có khe dọc.', 'A letterbox with an upright slot.') }),
          {
            id: 'p11fc-a3', type: 'open', kind: 'explain',
            prompt: q('Người bán ngoài chợ nói cặp kính này là kính phân cực. Con có cái điện thoại trong tay. Con thử bằng cách nào?', 'A market seller says these sunglasses are polarised. You have a phone in your hand. How do you test them?'),
            figure: { svg: figA3, alt: q('Cặp kính râm đang được xoay.', 'Sunglasses being turned.') },
            points: [
              q('Nhìn màn hình qua một mắt kính.', 'Look at the screen through one lens.'),
              q('Xoay kính từ từ một phần tư vòng.', 'Slowly turn the glasses a quarter-turn.'),
              q('Có lúc tối hẳn thì là kính phân cực.', 'If it goes dark at some angle, they are.')
            ],
            model: q('Con bật màn hình sáng trắng, nhìn qua một mắt kính rồi xoay kính từ từ. Nếu có lúc màn hình tối hẳn đi, xoay tiếp lại sáng, thì đúng là kính phân cực. Kính râm thường thì xoay kiểu nào cũng tối như nhau. Nhưng thử vậy chưa biết kính có chắn UV không.', 'I show a white screen, look at it through one lens and slowly turn the glasses. If the screen goes dark at some angle and then brightens again, they are polarised. Plain sunglasses look equally dark at any angle. But this does not tell me whether they stop UV.'),
            explain: q('Có điện thoại dùng màn hình kiểu khác nên chỉ đổi màu nhẹ. Khi ấy thử với máy tính tiền hay màn hình máy tính.', 'Some phones have another kind of screen and just change colour a little. Then try a calculator or a computer screen.')
          }
        ],
        mission: q('Để một cái thước nhựa trong trước màn hình máy tính trắng, rồi nhìn qua kính phân cực và xoay kính. Con sẽ thấy các dải màu trong nhựa: đó là chỗ nhựa bị ép lúc đúc. Không có kính phân cực thì mượn của người quen.', 'Hold a clear plastic ruler in front of a white computer screen, look through polarised glasses and turn them. You will see bands of colour in the plastic, where it was squeezed in the mould. No such glasses? Borrow a pair.')
      },
      review: {
        cards: [
          { id: 'p11fc-r1', front: q('Vì sao ánh sáng phân cực được mà âm thanh thì không?', 'Why can light be polarised but not sound?'), back: q('Ánh sáng là sóng ngang, âm trong không khí là sóng dọc.', 'Light is transverse; sound in air is longitudinal.') },
          { id: 'p11fc-r2', front: q('Tấm lọc phân cực làm gì?', 'What does a polarising filter do?'), back: q('Chỉ cho một chiều rung đi qua.', 'It passes one direction of swing.') },
          { id: 'p11fc-r3', front: q('Ánh chói trên mặt nước rung chiều nào?', 'Which way does glare off water swing?'), back: q('Phần lớn rung ngang.', 'Mostly sideways.') },
          { id: 'p11fc-r4', front: q('Vì sao màn hình LCD tối đi qua kính phân cực?', 'Why does an LCD darken through polarised glasses?'), back: q('Chiều rung của nó vuông góc với chiều của kính.', 'Its swing is at right angles to the lens.') },
          { id: 'p11fc-r5', front: q('Kính phân cực có chắc chắn chắn UV không?', 'Do polarised glasses always stop UV?'), back: q('Không. Phải có nhãn UV400.', 'No. Look for a UV400 label.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
