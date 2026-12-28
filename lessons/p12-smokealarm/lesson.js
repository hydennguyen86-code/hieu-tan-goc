/* Lesson: p12-smokealarm — Máy báo khói: ion hoá bằng tia alpha, tán xạ ánh sáng, an toàn cháy (Vật lí 12, vật lí hạt nhân, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-smokealarm/alarm-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', YL = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function alarm(x, y) { return rect(x, y, 56, 18, '#ffffff', 8) + ball(x + 28, y + 9, 4, RD); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,20 H160', INK, 5) + alarm(80, 24) + path('M92,104 Q80,90 92,76 Q104,62 92,52 M124,104 Q112,90 124,76 Q136,62 124,52', GY, 5) + sep(176) + ques(288, 84), 126);

  /* learning part 1 */
  var figIon = centred(ball(66, 64, 9, OR) + path('M80,64 H142 M134,57 L143,64 L134,71', OR, 4) + ball(98, 40, 7, '#bfdbfe') + ball(126, 38, 7, '#fecaca') + ball(104, 90, 7, '#fecaca') + ball(132, 92, 7, '#bfdbfe'), 100);
  var figCur = centred(path('M62,30 V98 M148,30 V98', INK, 7) + ball(94, 46, 7, '#fecaca') + path('M86,46 H72 M78,40 L71,46 L78,52', RD, 3) + ball(114, 80, 7, '#bfdbfe') + path('M122,80 H138 M132,74 L139,80 L132,86', BL, 3), 95);
  var figStick = centred(path('M62,30 V98 M148,30 V98', INK, 7) + ball(105, 64, 20, GY) + ball(92, 44, 6, '#fecaca') + ball(126, 56, 6, '#bfdbfe') + ball(116, 84, 6, '#fecaca'), 95);

  /* learning part 2 */
  var figDark = centred(rect(56, 34, 20, 20, YL) + path('M80,44 H150', '#eab308', 4) + rect(94, 84, 24, 18, BL), 97);
  var figScat = centred(rect(56, 34, 20, 20, YL) + path('M80,44 H96', '#eab308', 4) + ball(108, 44, 10, GY) + path('M108,58 V78 M102,71 L108,79 L114,71', '#eab308', 4) + rect(96, 84, 24, 18, BL), 112);
  var figWho = centred(ball(66, 50, 11, GY) + ball(80, 76, 11, GY) + ball(118, 48, 3, OR) + ball(132, 56, 3, OR) + ball(122, 68, 3, OR) + ball(140, 74, 3, OR) + ball(128, 84, 3, OR) + ball(146, 50, 3, OR) + path('M98,34 V98', GY, 2), 98);

  /* learning part 3 */
  var figPlace = centred(path('M56,24 H156', INK, 5) + alarm(78, 28) + path('M62,102 V78 M62,92 H150 V102', INK, 5) + rect(66, 80, 24, 10, '#ffffff', 4), 94);
  var figTest = centred(alarm(76, 26) + path('M104,104 V62 M96,70 L104,60 L112,70', BL, 5), 96);

  /* questions */
  var figC1 = card(path('M56,20 H156', INK, 5) + alarm(78, 24) + rect(60, 82, 92, 16, '#bfdbfe', 4) + ball(72, 74, 8, SK) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(104, 64, 26, OR) + path('M104,28 V18 M104,100 V110 M68,64 H58 M140,64 H150', OR, 5) + sep(168) + ques(284, 84), 126);
  var figP1 = card(alarm(76, 24) + path('M66,96 H142 M76,96 V74 H132 V96', INK, 5) + ball(92, 84, 5, INK) + ball(108, 86, 5, INK) + ball(122, 84, 5, INK) + sep(170) + ques(285, 84), 126);
  var figP2 = card(alarm(76, 24) + path('M66,50 L104,104 L142,50 M80,70 H128 M92,88 H116', GY, 3) + sep(170) + ques(285, 84), 126);
  var figP3 = card(path('M78,26 H130 M78,102 H130 M84,28 Q84,52 104,64 Q124,52 124,28 M84,100 Q84,76 104,64 Q124,76 124,100', INK, 4) + sep(166) + ques(283, 84), 126);
  var figP4 = card(ball(66, 64, 9, OR) + path('M80,64 H146 M138,57 L147,64 L138,71', OR, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,24 V102 H156', INK, 4) + path('M68,34 Q88,74 150,90', OR, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(74, 22, 56, 84, '#b45309') + ball(118, 66, 4, YL) + path('M62,108 Q72,96 82,108 M92,108 Q102,96 112,108 M122,108 Q132,96 142,108', GY, 4) + sep(168) + ques(284, 84), 126);
  var figA2 = card(rect(56, 54, 24, 22, YL) + path('M86,58 L150,38 M86,72 L150,94', '#eab308', 4) + ball(112, 64, 3, GY) + ball(128, 56, 3, GY) + ball(136, 74, 3, GY) + ball(122, 76, 3, GY) + sep(172) + ques(286, 84), 126);
  var figA3 = card(alarm(76, 22) + path('M64,82 Q104,112 144,82 Z', INK, 5) + path('M144,84 H158 M88,70 Q82,62 88,54 M118,70 Q112,62 118,54', GY, 4) + sep(174) + ques(287, 84), 126);
  var figSummary = centred(path('M62,30 V98 M148,30 V98', INK, 7) + ball(105, 64, 20, GY) + ball(92, 44, 6, '#fecaca') + ball(126, 56, 6, '#bfdbfe'), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-smokealarm',
    version: 1,
    minutes: 45,
    summary: q('Máy báo khói loại alpha đo dòng ion, khói bám vào ion làm dòng sụt. Loại ánh sáng đợi hạt khói hắt sáng vào cảm biến. Cả hai cần pin và được thử đều.', 'An alpha smoke alarm watches an ion current that smoke cuts down. A light type waits for smoke to scatter light. Both need power and testing.'),
    terms: [q('phóng xạ', 'radioactivity'), q('tia alpha', 'alpha radiation'), q('ion hoá', 'ionisation'), q('tán xạ', 'scattering')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thiết Bị PCCC - Sông Xanh', verified: '2026-12-27', title: q('Đầu báo khói hoạt động như thế nào?', 'How does a smoke detector work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=cquizgzdmBM' },
      { kind: 'video', lang: 'en', source: 'AMRE Supply', verified: '2026-12-27', title: q('Máy báo khói hoạt động ra sao? (tiếng Anh)', 'How Do Smoke Detectors Work?'), url: 'https://www.youtube.com/watch?v=SQDWNdO6xE4' }
    ],
    steps: {
      hook: {
        scenario: q('Trên trần có một hộp nhựa trắng nhỏ xíu. Cả năm nó im lặng. Đêm nọ dây sạc bốc khói, nó hú lên trước khi ai kịp tỉnh dậy.', 'On the ceiling sits a small white plastic box. All year it is silent. One night a charger smokes, and it howls before anybody wakes.'),
        prompt: q('Khói làm gì mà máy biết?', 'How does it know there is smoke?'),
        figure: { svg: figHook, alt: q('Khói bay lên một hộp trắng trên trần.', 'Smoke rising to a white box on a ceiling.') },
        options: [
          { text: q('Khói làm hộp nóng lên', 'Smoke heats up the box') },
          { text: q('Máy ngửi được mùi khét', 'It smells the burning') },
          { text: q('Hạt khói phá ngang dòng ion hay tia sáng', 'Smoke bits disturb ions or a light beam') }
        ],
        answer: 2,
        reveal: q('Trong hộp có một thứ luôn chạy đều. Loại này là dòng ion nhỏ do chất phóng xạ tạo ra: khói bám vào ion, dòng sụt xuống. Loại kia là tia sáng đi lệch khỏi cảm biến: khói hắt sáng vào đó. Mạch điện thấy khác thường thì bật chuông.', 'Inside, something always runs steadily. In one type it is a tiny ion current made by a radioactive speck: smoke grabs the ions and it drops. In the other a light beam misses a sensor until smoke scatters light into it. The circuit notices and rings.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-smokealarm/alarm-lab',
        tasks: [
          { id: 'p12sm-t1', auto: true, text: q('Mở Máy nào réo trước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which alarm goes first. Get 4 cases right on the first guess.') },
          { id: 'p12sm-t2', auto: true, text: q('Mở Máy đang nói gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the alarm saying. Get 4 cases right on the first guess.') },
          { id: 'p12sm-t3', auto: false, text: q('Đi quanh nhà, tìm xem có máy báo khói không. Có thì nhờ người lớn bấm thử, chưa có thì bàn với cả nhà. Rồi đánh dấu.', 'Walk round your home and look for a smoke alarm. If there is one, ask an adult to test it; if not, talk about it. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Loại dùng tia alpha', 'The alpha type'), items: [
              { svg: figIon, alt: q('Hạt bay qua, để lại các ion.', 'A particle passing and leaving ions.'), text: q('Một mẩu **americium** bắn ra **hạt alpha**, đánh bật electron của không khí, để lại **ion**.', 'A speck of **americium** fires **alpha particles** that knock electrons off air, leaving **ions**.') },
              { svg: figCur, alt: q('Ion chạy về hai bản cực.', 'Ions moving to two plates.'), text: q('Hai bản **trái dấu** hút ion về, tạo **một dòng điện rất nhỏ**, chạy **đều đặn**.', 'Two **opposite plates** pull the ions in, giving **a tiny, steady current**.') },
              { svg: figStick, alt: q('Hạt khói giữ lấy các ion.', 'A smoke bit holding ions.'), text: q('Hạt khói **bám lấy ion**, chúng thành nặng và chậm. **Dòng điện sụt**, chuông réo.', 'Smoke bits **grab ions**, making them heavy and slow. The **current drops** and the bell rings.') }
          ] },
          { type: 'check', question: mc('p12sm-c1', 'predict',
            q('Máy loại alpha gắn trên trần phòng ngủ. Con nằm ngay bên dưới cả đêm. Bao nhiêu hạt alpha bắn tới con?', 'An alpha-type alarm hangs on the bedroom ceiling. You sleep right under it all night. How many alpha particles hit you?'),
            [
              [q('Rất nhiều, vì con ở gần', 'A great many, as you are close'), q('Tia alpha bay xa được bao nhiêu trong không khí?', 'How far does alpha travel in air?')],
              [q('Gần như không có hạt nào', 'Practically none'), q('Vài xentimét không khí và vỏ máy đã chặn hết.', 'A few centimetres of air and the case stop them.'), true],
              [q('Nhiều gấp đôi khi tắt đèn', 'Twice as many with the light off'), q('Hạt nhân có biết đèn tắt không?', 'Does a nucleus know the light is off?')],
              [q('Vừa đủ để sáng ra tóc phát sáng màu xanh lục, soi được đường vào nhà tắm mà không cần bật bóng đèn nào', 'Just enough to make your hair glow green by morning, so that you can find the bathroom without any lamp'), q('Đã ai dùng máy này mà tóc phát sáng chưa?', 'Has anyone with this alarm got glowing hair?')]
            ],
            q('Nguy hiểm chỉ có khi nuốt hay hít phải mẩu nguồn. Vì vậy đừng bao giờ cạy máy ra xem.', 'The danger is in swallowing or breathing in the source. So never prise the alarm open.'),
            { svg: figC1, alt: q('Người nằm dưới máy báo khói.', 'A sleeper below a smoke alarm.') }) },
          { type: 'chain', title: q('Loại dùng ánh sáng', 'The light type'), items: [
              { svg: figDark, alt: q('Tia sáng đi thẳng, không chạm cảm biến.', 'A beam going straight past the sensor.'), text: q('Một đèn nhỏ chiếu **thẳng qua buồng tối**. Cảm biến đặt **lệch bên**, không thấy gì.', 'A small lamp shines **straight across a dark chamber**. The sensor sits **to the side** and sees nothing.') },
              { svg: figScat, alt: q('Hạt khói hắt sáng xuống cảm biến.', 'A smoke bit sending light to the sensor.'), text: q('Có khói, ánh sáng bị **tán xạ** sang bên. Cảm biến **thấy sáng** là báo động.', 'Smoke **scatters** light sideways. Once the sensor **sees light**, it sounds the alarm.') },
              { svg: figWho, alt: q('Bên trái hạt to, bên phải hạt nhỏ.', 'Big bits on the left, tiny ones on the right.'), text: q('**Cháy âm ỉ**: hạt to, loại này nhạy hơn. **Lửa bùng**: hạt nhỏ, loại alpha nhạy hơn.', '**Smouldering** gives big bits: this type is better. **Open flames** give tiny bits: the alpha type is better.') }
          ] },
          { type: 'check', question: mc('p12sm-c2', 'explain',
            q('Có nhiều loại phóng xạ. Vì sao người ta chọn chất phát alpha mà không chọn chất phát gamma?', 'There are many kinds of radiation. Why pick an alpha source rather than a gamma one?'),
            [
              [q('Alpha rẻ hơn vì nhẹ hơn', 'Alpha is cheaper as it is lighter'), q('Alpha có nhẹ hơn gamma không?', 'Is alpha lighter than gamma?')],
              [q('Gamma làm khói đổi màu', 'Gamma changes the colour of smoke'), q('Đổi màu thì máy có cần biết không?', 'Would the alarm care about colour?')],
              [q('Alpha tạo rất nhiều ion trên quãng ngắn mà lại dễ chặn', 'Alpha makes lots of ions over a short path, yet is easily stopped'), q('Gamma đi xuyên qua cả máy lẫn người.', 'Gamma goes through both alarm and people.'), true],
              [q('Gamma hay ngủ nướng nên nửa đêm có cháy thì nó dậy không nổi, còn alpha thì chăm chỉ thức canh suốt', 'Gamma loves to sleep in and would never wake for a midnight fire, while alpha is hard-working and stays up'), q('Tia phóng xạ có ngủ không?', 'Does radiation sleep?')]
            ],
            q('Cùng một đặc điểm mà lợi hai đường: máy nhạy hơn và người ở ngoài an toàn hơn.', 'One feature helps twice: a more sensitive alarm and safer people outside.'),
            { svg: figC2, alt: q('Một nguồn phát tia ra bốn phía.', 'A source sending rays four ways.') }) },
          { type: 'chain', title: q('Để máy cứu được người', 'So that it can save lives'), items: [
              { svg: figPlace, alt: q('Máy trên trần, giường ở dưới.', 'An alarm on the ceiling above a bed.'), text: q('Gắn trên **trần**, trong và gần **phòng ngủ**, xa **bếp** và **phòng tắm**.', 'Put it on the **ceiling**, in and near **bedrooms**, away from **stove** and **shower**.') },
              { svg: figTest, alt: q('Mũi tên bấm vào máy.', 'An arrow pressing the alarm.'), text: q('**Bấm thử mỗi tháng**, thay pin khi nó kêu tít, thay máy sau chừng **mười năm**.', '**Test it monthly**, change the battery when it chirps, replace it after about **ten years**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ mỗi loại một nguyên lí. Máy thật còn có buồng so sánh, chip lọc báo nhầm, và nhiều máy gộp cả hai loại.', 'We show one principle per type. Real alarms add a comparison chamber and chips against false alarms, and many combine both.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ gì đang chạy đều trong máy? Khói phá nó thế nào?', 'Ask: what runs steadily inside? How does smoke disturb it?') },
        keyPoints: [
          { svg: figStick, alt: q('Khói bám ion.', 'Smoke grabs ions.'), text: q('Dòng ion sụt xuống thì chuông réo.', 'The ion current drops and it rings.') },
          { svg: figScat, alt: q('Khói hắt sáng.', 'Smoke scatters light.'), text: q('Cảm biến thấy sáng thì chuông réo.', 'The sensor sees light and it rings.') },
          { svg: figTest, alt: q('Thử mỗi tháng.', 'Test monthly.'), text: q('Máy hết pin thì không cứu được ai.', 'With no battery it saves nobody.') }
        ],
        links: [
          { lesson: 'p12-radioactivity', note: q('Con đã biết tia alpha bị một tờ giấy chặn và chất phóng xạ giảm một nửa theo chu kì. Máy này dùng cả hai điều đó.', 'You know paper stops alpha and that a source halves with each half-life. This alarm uses both facts.') },
          { lesson: 'p12-nucleus', note: q('Americium là hạt nhân rất nặng, không bền, nên tự bắn ra hạt alpha.', 'Americium is a very heavy, unstable nucleus, so it fires out alpha particles by itself.') }
        ]
      },
      practice: {
        questions: [
          mc('p12sm-p1', 'find-error',
            q('Trời lạnh, bác đem bếp than vào phòng kín và nói: “Có máy báo khói rồi, khỏi lo.” Nhầm ở đâu?', 'On a cold day an uncle brings a charcoal stove into a closed room and says, “We have a smoke alarm, no worries.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Than hồng có luôn bốc khói không?', 'Does glowing charcoal always smoke?')],
              [q('Phải mở nhạc to cho dễ tỉnh', 'Loud music is needed to stay awake'), q('Người ngộ độc khí có tỉnh nổi không?', 'Can someone poisoned by gas wake up?')],
              [q('Phải gắn máy ngay sát mặt bếp cho nó sưởi ấm luôn, vì máy lạnh quá thì ngại kêu và sẽ đợi tới sáng', 'The alarm should sit right at the stove to keep warm, for a chilly one is shy and waits until morning'), q('Máy có ngại không?', 'Can an alarm be shy?')],
              [q('Than hồng nhả CO, máy này không nhận ra; đừng đốt than trong phòng', 'Glowing coal gives off CO, which this alarm misses; never burn it indoors'), q('CO không màu, không mùi, rất độc.', 'CO has no colour or smell and is very poisonous.'), true]
            ],
            q('Đau đầu, buồn nôn khi ở gần bếp than: ra ngoài ngay và gọi 115. Có loại máy riêng báo khí CO.', 'Headache or nausea near a coal stove: get outside at once and call 115. There are separate CO alarms.'),
            { svg: figP1, alt: q('Máy báo khói và bếp than.', 'A smoke alarm and a charcoal stove.') }),
          mc('p12sm-p2', 'what-if',
            q('Máy loại ánh sáng nhiều năm không ai lau, bụi và mạng nhện chui đầy buồng đo. Dễ xảy ra chuyện gì?', 'A light-type alarm has not been cleaned for years, and dust and cobwebs fill its chamber. What is likely?'),
            [
              [q('Nó tốt hơn nhờ có thêm bạn', 'It works better with company'), q('Bụi có giúp phân biệt khói không?', 'Does dust help tell smoke apart?')],
              [q('Nó nhẹ hơn nên rơi xuống', 'It gets lighter and falls'), q('Thêm bụi thì nhẹ hơn hay nặng hơn?', 'Does dust make it lighter?')],
              [q('Nó kêu oan, vì bụi cũng hắt sáng vào mắt cảm biến', 'False alarms, as dust also throws light at the sensor'), q('Máy không biết hạt nào là khói.', 'It cannot tell which bits are smoke.'), true],
              [q('Mấy con nhện học được cách bấm nút thử rồi thay nhau trực đêm, nên cả nhà không cần thay pin nữa', 'The spiders learn to press the test button and take turns on night duty, so nobody needs to change batteries'), q('Nhện có biết canh lửa không?', 'Do spiders watch for fire?')]
            ],
            q('Mỗi năm vài lần, người lớn tắt điện rồi hút bụi nhẹ quanh khe máy.', 'A few times a year an adult should gently vacuum round its slots.'),
            { svg: figP2, alt: q('Máy báo khói có mạng nhện.', 'A smoke alarm with a cobweb.') }),
          mc('p12sm-p3', 'explain',
            q('Chất phóng xạ trong máy phải hơn bốn trăm năm mới giảm còn một nửa. Sao không dùng chất chỉ vài ngày là giảm một nửa?', 'The source takes over four hundred years to halve. Why not use one that halves in a few days?'),
            [
              [q('Chất đó có mùi khó chịu', 'That one smells bad'), q('Tia phóng xạ có mùi không?', 'Does radiation smell?')],
              [q('Dòng ion sẽ yếu dần, chỉ ít tuần là máy tưởng có khói', 'The ion current would fade, and within weeks it would seem like smoke'), q('Máy cần một dòng ổn định để so sánh.', 'It needs a steady current to compare with.'), true],
              [q('Chất đó nặng quá', 'It would be too heavy'), q('Một mẩu rất nhỏ thì nặng bao nhiêu?', 'How heavy is a tiny speck?')],
              [q('Luật cấm số lẻ', 'Odd numbers are banned'), q('Có luật nào như vậy không?', 'Is there such a law?')]
            ],
            q('Ngược lại, thuốc dùng để chụp hình cơ thể thì chọn chất giảm rất nhanh, để người bệnh sớm hết phóng xạ.', 'Medical imaging does the opposite: it picks fast-fading sources so that the patient is soon clear.'),
            { svg: figP3, alt: q('Đồng hồ cát.', 'An hourglass.') }),
          {
            id: 'p12sm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một hạt alpha có năng lượng 5,4 MeV. Tạo một cặp ion trong không khí tốn chừng 36 eV. Nếu dùng hết năng lượng để tạo ion, nó tạo được bao nhiêu nghìn cặp?', 'An alpha particle has an energy of 5.4 MeV. Making one ion pair in air costs about 36 eV. If all its energy goes into ions, how many thousand pairs does it make?'),
            figure: { svg: figP4, alt: q('Hạt alpha đang bay.', 'An alpha particle in flight.') },
            answer: 150, tolerance: 0, unit: q('nghìn cặp', 'thousand pairs'),
            commonErrors: [
              { value: 0.15, feedback: q('Con đang đếm theo triệu. Đề hỏi theo gì?', 'You are counting in millions. What does it ask for?') },
              { value: 194.4, feedback: q('Con đã nhân. Có bao nhiêu phần 36 eV trong tổng?', 'You multiplied. How many lots of 36 eV fit in the total?') }
            ],
            wrongFeedback: q('Đổi MeV ra eV trước.', 'Turn MeV into eV first.'),
            hint: q('5 400 000 chia 36, rồi đếm theo nghìn.', '5,400,000 divided by 36, then count in thousands.'),
            explain: q('Nhờ vậy một mẩu nguồn nhỏ hơn hạt muối cũng tạo ra dòng điện đủ để máy đo.', 'That is why a source smaller than a grain of salt gives a current the alarm can measure.')
          },
          {
            id: 'p12sm-p5', type: 'order', kind: 'predict',
            prompt: q('Đám cháy nhỏ tới tiếng chuông của máy loại alpha: xếp thứ tự.', 'From a small fire to the bell of an alpha-type alarm: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Khói nóng bay lên trần', 'Hot smoke rises to the ceiling') },
              { text: q('Hạt khói vào buồng, bám lấy ion', 'Smoke bits enter the chamber and grab ions') },
              { text: q('Dòng điện giữa hai bản sụt xuống', 'The current between the plates drops') },
              { text: q('Mạch điện bật chuông', 'The circuit sets off the bell') }
            ],
            wrongFeedback: q('Khói phải tới máy trước đã.', 'Smoke must reach the alarm first.'),
            hint: q('Bay lên, bám, sụt, réo.', 'Rise, grab, drop, ring.'),
            explain: q('Vì khói nóng bay lên nên máy gắn trên trần. Người thì cúi thấp mà ra, vì gần sàn ít khói hơn.', 'Hot smoke rises, so alarms go on ceilings. People should stay low, as there is less smoke near the floor.')
          },
          mc('p12sm-p6', 'compute',
            q('Mẩu americium-241 phát 32 nghìn hạt alpha mỗi giây. Chu kì bán rã là 432 năm. Sau 864 năm, mỗi giây còn bao nhiêu hạt?', 'A speck of americium-241 gives 32 thousand alpha particles a second. Its half-life is 432 years. How many a second are left after 864 years?'),
            [
              [q('8 nghìn', '8 thousand'), q('Hai chu kì là giảm một nửa hai lần.', 'Two half-lives mean halving twice.'), true],
              [q('16 nghìn', '16 thousand'), q('Con mới giảm một nửa một lần.', 'You halved just once.')],
              [q('Không còn hạt nào', 'None at all'), q('Giảm một nửa hai lần có về 0 không?', 'Does halving twice give zero?')],
              [q('24 nghìn', '24 thousand'), q('Đó là phần đã mất.', 'That is the part that went.')]
            ],
            q('Trong mười năm dùng máy, nguồn yếu đi chưa tới 2%. Máy cần thay là vì bụi và mạch điện già đi.', 'In ten years of use the source weakens by less than 2%. Alarms are replaced because of dust and ageing circuits.'),
            { svg: figP6, alt: q('Đường cong giảm dần.', 'A falling curve.') })
        ]
      },
      apply: {
        intro: q('Cánh cửa nóng lúc nửa đêm, đèn pha trong sương, và chảo cá chiên của ba.', 'A hot door at midnight, headlights in fog, and Dad’s fried fish.'),
        questions: [
          mc('p12sm-a1', 'real-world',
            q('Nửa đêm máy réo. Con sờ cửa phòng thấy nóng, khói luồn qua khe dưới. Con làm gì?', 'The alarm goes off at midnight. Your bedroom door feels hot and smoke curls in under it. What do you do?'),
            [
              [q('Không mở cửa; chèn khăn vào khe, ra cửa sổ kêu cứu, gọi 114', 'Keep it shut; stuff cloth in the gap, shout from the window, call 114'), q('Cửa đóng giữ lửa ở ngoài thêm nhiều phút.', 'A shut door holds fire back for minutes.'), true],
              [q('Mở cửa chạy thật nhanh ra', 'Open it and run out fast'), q('Sau cánh cửa nóng có gì?', 'What is behind a hot door?')],
              [q('Trốn vào tủ quần áo hay chui xuống gầm giường rồi nằm yên cho tới khi máy hết kêu, vì hết kêu là hết cháy', 'Hide in the wardrobe or under the bed and lie still until the alarm stops, for silence means the fire is out'), q('Lính cứu hoả có tìm thấy con trong tủ không?', 'Could firefighters find you in there?')],
              [q('Tháo pin cho đỡ ồn', 'Take out the battery'), q('Tắt chuông thì lửa có tắt không?', 'Does silence put out a fire?')]
            ],
            q('Nếu cửa nguội: bò thấp, ra ngoài, đóng cửa sau lưng, tới chỗ hẹn của cả nhà. Không quay lại lấy đồ.', 'If the door is cool: crawl low, get out, shut doors behind you and go to the family meeting point. Never go back for things.'),
            { svg: figA1, alt: q('Cánh cửa có khói ở khe dưới.', 'A door with smoke at the bottom gap.') }),
          mc('p12sm-a2', 'connect',
            q('Đứng bên lề đường đêm quang, con không thấy luồng đèn pha chiếu ngang. Có sương mù thì cả luồng sáng hiện ra. Giống điều gì trong bài?', 'Standing by the road on a clear night, you cannot see a headlight beam passing across. In fog the whole beam shows. What in the lesson is this like?'),
            [
              [q('Tia alpha bị giấy chặn', 'Alpha stopped by paper'), q('Sương có chặn hết đèn pha không?', 'Does fog stop the headlight fully?')],
              [q('Pin sắp hết', 'A battery running low'), q('Đèn pha ở đây có yếu đi không?', 'Is the headlight weaker here?')],
              [q('Ion chạy về hai bản cực', 'Ions moving to two plates'), q('Trong sương có bản cực nào không?', 'Are there plates in fog?')],
              [q('Có hạt lơ lửng thì tia sáng mới rẽ tới mắt của máy', 'Light turns aside to the alarm’s eye once bits float in its path'), q('Không khí sạch thì tia đi thẳng qua.', 'In clean air the beam goes straight past.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sương là giọt nước, còn khói là hạt rắn và giọt dầu li ti. Hơi nước phòng tắm cũng lừa được máy.', 'The picture breaks at one point: fog is water drops, smoke is solid bits and tiny oil drops. Bathroom steam can fool the alarm too.'),
            { svg: figA2, alt: q('Luồng đèn pha trong sương.', 'A headlight beam in fog.') }),
          {
            id: 'p12sm-a3', type: 'open', kind: 'explain',
            prompt: q('Mỗi lần chiên cá, máy báo khói lại réo. Ba định tháo luôn cho yên. Con góp ý gì?', 'Every time fish is fried, the smoke alarm goes off. Dad wants to take it down for good. What do you suggest?'),
            figure: { svg: figA3, alt: q('Chảo nóng và máy báo khói.', 'A hot pan and a smoke alarm.') },
            points: [
              q('Đừng tháo: đêm ngủ không ngửi thấy khói, máy mới đánh thức.', 'Keep it: asleep, you do not smell smoke; the alarm wakes you.'),
              q('Sửa: dời xa bếp, bật hút khói, đổi sang loại ánh sáng.', 'Fix: move it from the stove, use the hood, change to the light type.'),
              q('Giữ gìn: thử mỗi tháng, thay pin, cả nhà tập lối thoát.', 'Care: test monthly, change batteries, practise the way out.')
            ],
            model: q('Con nói ba đừng tháo, vì lúc ngủ mình không ngửi thấy khói, chỉ có tiếng chuông mới gọi dậy được. Mình dời máy ra hành lang gần phòng ngủ, bật máy hút lúc chiên và đổi sang loại ánh sáng cho đỡ báo nhầm. Mỗi tháng con bấm nút thử, và cả nhà tập đường thoát.', 'I ask Dad to keep it, since asleep we cannot smell smoke and just the bell can wake us. We move it to the hall by the bedrooms, run the hood when frying and switch to the light type for fewer false alarms. I press the test button each month, and we practise our way out.'),
            explain: q('Máy báo nhầm vài lần thì người ta hay tháo, rồi quên lắp lại. Nhiều vụ cháy chết người xảy ra ở nhà có máy mà không có pin.', 'After some false alarms people take it down and forget it. Many deadly fires happen in homes with an alarm that has no battery.')
          }
        ],
        mission: q('Trong phòng tối, đặt đèn pin chiếu ngang, đứng bên cạnh nhìn: có thấy luồng sáng không? Nhờ ai đó xịt sương nước vào luồng ấy, tránh ổ điện. Đoán trước điều con sẽ thấy, rồi so với máy loại ánh sáng.', 'In a dark room, shine a torch across and stand to the side: can you see the beam? Ask someone to spray water mist into it, away from sockets. Guess first what you will see, then compare with the light-type alarm.')
      },
      review: {
        cards: [
          { id: 'p12sm-r1', front: q('Loại alpha đo cái gì?', 'What does the alpha type watch?'), back: q('Dòng ion nhỏ giữa hai bản cực.', 'A tiny ion current between two plates.') },
          { id: 'p12sm-r2', front: q('Loại ánh sáng báo khi nào?', 'When does the light type sound?'), back: q('Khi khói hắt sáng vào cảm biến.', 'When smoke scatters light to its sensor.') },
          { id: 'p12sm-r3', front: q('Tia alpha có tới người nằm dưới không?', 'Does alpha reach someone below?'), back: q('Không, không khí và vỏ máy chặn hết.', 'No, air and the case stop it.') },
          { id: 'p12sm-r4', front: q('Máy báo khói có báo khí CO không?', 'Does a smoke alarm detect CO?'), back: q('Không, cần máy riêng.', 'No, that needs its own alarm.') },
          { id: 'p12sm-r5', front: q('Kêu tít mỗi phút nghĩa là gì?', 'What does a chirp each minute mean?'), back: q('Pin yếu, cần thay.', 'A weak battery; change it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
