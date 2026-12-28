/* Lesson: p10-gyro — Con quay: giữ trục, tiến động (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-gyro/spin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function top(x) { return path('M' + x + ',46 V36', INK, 5) + '<path d="M' + (x - 28) + ',48 H' + (x + 28) + ' L' + (x + 3) + ',88 H' + (x - 3) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /* wheel seen edge-on, string at the left end of its axle */
  function hung(x) { return path('M' + x + ',34 V64', GY, 3) + path('M' + x + ',64 H' + (x + 52), INK, 5) + rect(x + 32, 40, 12, 48, OR, 5); }
  function ring(x, y, a, b) { return '<path d="M' + (x - a) + ',' + y + ' Q' + (x - a) + ',' + (y - b) + ' ' + x + ',' + (y - b) + ' Q' + (x + a) + ',' + (y - b) + ' ' + (x + a) + ',' + y + ' Q' + (x + a) + ',' + (y + b) + ' ' + x + ',' + (y + b) + ' Q' + (x - a) + ',' + (y + b) + ' ' + (x - a) + ',' + y + ' Z" fill="none" stroke="' + BL + '" stroke-width="4"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(hung(70) + sep(146) + big(273, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKeep = centred(path('M96,92 V36 M88,46 L96,36 L104,46', BL, 4) + rect(66, 58, 60, 14, OR, 3), 104);
  var figBig = centred(ball(76, 64, 12, OR) + big(110, 74, '<', INK, 28) + ball(152, 64, 25, '#fff') + ball(152, 64, 18, '#f8fafc'), 80);
  var figStill = centred('<path d="M62,86 L60,52 L118,80 L116,88 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M138,40 V70 M130,62 L138,70 L146,62', RD, 4), 97);

  /* learning part 2 */
  var figTorque = centred(hung(64) + path('M130,48 V80 M122,72 L130,80 L138,72', RD, 5), 99);
  var figSide = centred(ring(100, 64, 38, 18) + ball(100, 64, 4, INK) + path('M104,64 H132', INK, 4), 100);
  var figString = centred(path('M92,36 V62', GY, 4) + rect(70, 62, 44, 26, OR, 4) + path('M130,86 V44 M122,54 L130,44 L138,54', GN, 5), 96);

  /* learning part 3 */
  var figSat = centred(rect(88, 48, 30, 32, '#fde68a', 2) + rect(60, 56, 24, 16, BL, 1) + rect(122, 56, 24, 16, BL, 1), 97);
  var figPhone = centred(rect(80, 36, 32, 56, '#fff', 6) + path('M62,50 Q56,64 62,78 M130,50 Q136,64 130,78', RD, 4), 104);

  /* questions */
  var figC1 = card('<path d="M60,70 Q62,50 96,50 Q130,50 132,70 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figC2 = card(top(92) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(ball(76, 74, 16, '#fff') + ball(128, 74, 16, '#fff') + path('M76,74 L92,50 H118 L128,74 M92,50 L102,74 H76 M118,50 L114,40 H124', INK, 3.5) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP2 = card(rect(74, 62, 40, 8, GN, 3) + path('M94,72 V90 M80,92 H108', INK, 5) + path('M118,34 V58', INK, 4) + rect(100, 42, 36, 9, OR, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP3 = card(ball(92, 64, 22, '#7dd3fc') + path('M80,38 L104,90', INK, 4) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP4 = card(ball(90, 64, 26, '#fff') + path('M90,64 V44 M90,64 L104,72', INK, 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(hung(64) + path('M64,90 H100 M64,84 V94 M100,84 V94', RD, 3) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figA1 = card(top(92) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figA2 = card(rect(66, 56, 44, 18, OR, 8) + ball(118, 54, 9, OR) + path('M72,76 V90 M84,76 V90 M94,76 V90 M106,76 V90', INK, 4) + path('M118,44 L140,34', RD, 4) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA3 = card(rect(66, 60, 60, 28, GY, 3) + path('M96,54 V34 M88,42 L96,34 L104,42', GN, 5) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figSummary = centred(ring(100, 64, 38, 18) + ball(100, 64, 4, INK) + path('M104,64 H132', INK, 4), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-gyro',
    version: 1,
    minutes: 45,
    summary: q('Vật quay nhanh giữ hướng trục. Trọng lực không làm nó rơi ngay mà làm trục quét vòng: tiến động. Dây vẫn gánh đủ trọng lượng.', 'A fast spinner holds its axis. Gravity does not drop it at once but makes the axis sweep round: precession. The string still bears full weight.'),
    terms: [q('con quay hồi chuyển', 'gyroscope'), q('tiến động', 'precession'), q('moment lực', 'torque'), q('momen động lượng', 'angular momentum')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Biết thêm hai chút!', verified: '2026-12-27', title: q('Tại sao con quay nghiêng mà không đổ?', 'Why does a gyroscope lean but not fall? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AlZdlRnIVuw' },
      { kind: 'video', lang: 'en', source: 'Simple Physics Lab', verified: '2026-12-27', title: q('Con quay hoạt động ra sao, vì sao không đổ (tiếng Anh)', 'How does a gyroscope work, and why it doesn’t fall'), url: 'https://www.youtube.com/watch?v=JslCayfbp8U' }
    ],
    steps: {
      hook: {
        scenario: q('Buộc dây vào một đầu trục bánh xe đạp. Bánh đứng yên thì buông ra là gục xuống. Quay thật nhanh rồi buông: trục nằm ngang, đi vòng quanh sợi dây.', 'Tie a string to one end of a bicycle wheel’s axle. Let go of a still wheel and it flops. Spin it fast and let go: the axle stays level and circles the string.'),
        prompt: q('Sao nó không gục?', 'Why does it not flop?'),
        figure: { svg: figHook, alt: q('Bánh xe treo một đầu.', 'A wheel hung by one end.') },
        options: [
          { text: q('Gió từ nan hoa nâng lên', 'Wind from the spokes lifts it') },
          { text: q('Quay thì nhẹ đi', 'Spinning makes it lighter') },
          { text: q('Trọng lực chỉ bẻ được hướng trục', 'Gravity just turns its axis aside') }
        ],
        answer: 2,
        reveal: q('Trọng lực vẫn kéo như cũ. Bánh đứng yên thì cú kéo ấy làm nó gục. Bánh đang quay nhanh thì cú kéo ấy bẻ trục sang ngang, hết chút này tới chút khác. Trục cứ rẽ mãi, thành một vòng quanh sợi dây.', 'Gravity pulls just as before. On a still wheel that pull makes it flop. On a fast wheel the pull turns the axle sideways, bit after bit. The axle keeps turning aside, and that makes a circle round the string.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-gyro/spin-lab',
        tasks: [
          { id: 'p10gy-t1', auto: true, text: q('Mở Đứng nhờ gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What keeps it up. Get 4 cases right on the first guess.') },
          { id: 'p10gy-t2', auto: true, text: q('Mở Trục đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the axis go. Get 4 cases right on the first guess.') },
          { id: 'p10gy-t3', auto: false, text: q('Mở ứng dụng bản đồ hoặc trò chơi có nghiêng máy. Xoay điện thoại thật chậm rồi thật nhanh. Màn hình theo kịp không? Kể rồi đánh dấu.', 'Open a map or a tilt game on a phone. Turn the phone very slowly, then quickly. Does the screen keep up? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vật quay thì cứng đầu', 'Spinning things are stubborn'), items: [
              { svg: figKeep, alt: q('Trục chỉ một hướng.', 'An axis pointing one way.'), text: q('Vật đang quay **giữ nguyên trục và tốc độ quay**, trừ khi có **moment lực** từ bên ngoài.', 'A spinning body **keeps its axis and its rate** unless a **torque** acts from outside.') },
              { svg: figBig, alt: q('Bánh nhỏ đặc và vành lớn.', 'A small disc and a large rim.'), text: q('Quay **nhanh**, **nặng**, khối lượng nằm **xa trục** thì càng khó bẻ. Đại lượng này là **momen động lượng**.', '**Fast**, **heavy**, with mass **far from the axis**: harder to turn. The quantity is **angular momentum**.') },
              { svg: figStill, alt: q('Vật đứng yên bị đổ.', 'A still thing falls.'), text: q('Đứng yên thì momen động lượng **bằng không**. Lệch một chút là trọng lực kéo **đổ**.', 'When still, angular momentum is **zero**. Lean a little and gravity **topples** it.') }
          ] },
          { type: 'check', question: mc('p10gy-c1', 'predict',
            q('Ném đĩa bay mà cổ tay không xoáy, đĩa rời tay không hề quay. Nó bay ra sao?', 'You throw a frisbee without the wrist flick, so it leaves your hand with no spin. How does it fly?'),
            [
              [q('Bay xa hơn', 'It goes further'), q('Con đã thấy ai ném xa mà không vẩy cổ tay chưa?', 'Ever seen a long throw with no wrist flick?')],
              [q('Chao đảo rồi lật nhào, vì không có gì giữ trục', 'It wobbles and flips, with nothing to hold its axis'), q('Gió chỉ cần đẩy lệch một chút là lật.', 'The slightest uneven push of air turns it over.'), true],
              [q('Đứng yên trên không', 'It hovers'), q('Trọng lực đi đâu?', 'Where did gravity go?')],
              [q('Quay ngược về tay người ném, vì đĩa không xoáy thì gió sẽ đưa nó đi hết một vòng rồi trả lại chỗ cũ', 'It returns to the thrower, as wind carries any disc without spin round in a full circle to where it began'), q('Đó là đồ chơi nào, có quay không?', 'Which toy does that, and does it spin?')]
            ],
            q('Quả bóng bầu dục, viên đạn cũng được làm cho xoáy để mũi khỏi lộn nhào.', 'Rugby passes and bullets are spun as well, so the nose does not tumble.'),
            { svg: figC1, alt: q('Cái đĩa bay.', 'A frisbee.') }) },
          { type: 'chain', title: q('Kéo xuống mà đi ngang', 'Pulled down, goes sideways'), items: [
              { svg: figTorque, alt: q('Trọng lực kéo đầu trục.', 'Gravity pulls the axle’s end.'), text: q('Dây giữ một đầu, **trọng lực** kéo bánh xuống. Hai lực ấy tạo **moment** muốn bẻ trục.', 'The string holds one end while **gravity** pulls the wheel down. Together they make a **torque** on the axle.') },
              { svg: figSide, alt: q('Trục quét vòng nhìn từ trên.', 'The axle’s sweep, from above.'), text: q('Với bánh **đang quay**, moment ấy đẩy đầu trục **sang ngang**. Trục quét một vòng, gọi là **tiến động**.', 'On a **spinning** wheel that torque moves the axle’s end **sideways**. The axle sweeps a circle: **precession**.') },
              { svg: figString, alt: q('Dây kéo lên bằng trọng lượng.', 'The string pulls up in full.'), text: q('Nó **không nhẹ đi**. Sợi dây vẫn phải gánh **đủ trọng lượng** của bánh xe.', 'It gets **no lighter**. The string still bears the wheel’s **full weight**.') }
          ] },
          { type: 'check', question: mc('p10gy-c2', 'explain',
            q('Con vụ chạm đất nên quay chậm dần. Lúc sắp đổ, trục của nó chuyển động thế nào?', 'Rubbing on the ground, a top slowly loses spin. How does its axis move just before it falls?'),
            [
              [q('Đứng thẳng lên', 'It straightens up'), q('Con vụ sắp đổ thì nghiêng ít hay nhiều?', 'Does a dying top lean less or more?')],
              [q('Quét vòng chậm dần', 'It sweeps ever more slowly'), q('Quan sát lúc nó lảo đảo: nhanh hay chậm?', 'Watch it stagger: fast or slow?')],
              [q('Quét vòng nhanh hơn và nghiêng nhiều hơn', 'It sweeps faster and leans further'), q('Càng ít quay, trọng lực càng dễ bẻ trục.', 'The less spin, the more easily gravity turns the axis.'), true],
              [q('Dừng quét hẳn, rồi trục cắm thẳng xuống đất như cây đinh và cả con vụ bắt đầu đào thành một cái lỗ', 'It stops sweeping, then the axis drives straight down like a nail and the whole top begins to dig a hole'), q('Con vụ sắp đổ có đào lỗ không?', 'Do dying tops dig holes?')]
            ],
            q('Vì vậy nhìn cái đầu lảo đảo là biết con vụ sắp hết đà.', 'So a staggering head tells you the top is nearly done.'),
            { svg: figC2, alt: q('Con vụ.', 'A spinning top.') }) },
          { type: 'chain', title: q('Con quay quanh ta', 'Gyroscopes around us'), items: [
              { svg: figSat, alt: q('Vệ tinh có hai cánh pin.', 'A satellite with two panels.'), text: q('Nhiều vệ tinh có **bánh quay** bên trong. Bánh quay một phía thì cả vệ tinh **xoay phía kia**, khỏi tốn nhiên liệu.', 'Many satellites carry **wheels** inside. Turn a wheel one way and the craft **turns the other**, using no fuel.') },
              { svg: figPhone, alt: q('Điện thoại có vạch rung.', 'A phone with vibration marks.'), text: q('“Con quay” trong điện thoại không quay. Nó là miếng silicon **rung**, và **lệch nhịp** khi con xoay máy.', 'A phone’s “gyroscope” does not spin. It is a **vibrating** bit of silicon that **shifts** when the phone turns.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ trục quét đều và nằm ngang. Thật ra lúc mới buông nó gật nhẹ lên xuống rồi mới êm.', 'We show a smooth, level sweep. Just after release a real wheel nods up and down before it settles.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó có đang quay không, và moment lực từ đâu ra?', 'Ask: is it spinning, and where does a torque come from?') },
        keyPoints: [
          { svg: figKeep, alt: q('Giữ trục.', 'Holding the axis.'), text: q('Vật quay nhanh giữ nguyên hướng trục.', 'A fast spinner keeps its axis direction.') },
          { svg: figSide, alt: q('Quét vòng.', 'Sweeping round.'), text: q('Có moment lực thì trục quét vòng, không rơi ngay.', 'A torque makes the axis sweep, not drop at once.') },
          { svg: figString, alt: q('Vẫn nặng.', 'Still heavy.'), text: q('Quay không làm vật nhẹ đi.', 'Spinning makes nothing lighter.') }
        ],
        links: [
          { lesson: 'p10-moment', note: q('Con đã biết moment bằng lực nhân cánh tay đòn. Chính moment của trọng lực làm trục con quay đổi hướng.', 'You know torque is force times lever arm. Gravity’s torque is what turns the gyroscope’s axis.') },
          { lesson: 'p10-circular', note: q('Con đã biết lực vuông góc với vận tốc làm vật rẽ hướng mà không nhanh lên. Tiến động giống vậy, nhưng là cho trục quay.', 'You know a force at right angles to motion turns it without speeding it up. Precession is the same idea for a spin axis.') }
        ]
      },
      practice: {
        questions: [
          mc('p10gy-p1', 'find-error',
            q('Bạn giảng: “Xe đạp không đổ chỉ nhờ hai bánh quay như con quay.” Nhầm ở đâu?', 'A friend explains, “A bicycle stays up purely because its two wheels act as gyroscopes.” Where is the slip?'),
            [
              [q('Hai bánh xe quay ngược chiều nhau nên cộng lại càng mạnh, vì vậy phải nói là bốn con quay mới đúng', 'The two wheels turn in opposite ways and so add up to more, which means it should really be four gyroscopes'), q('Hai bánh xe lăn cùng chiều hay ngược chiều?', 'Do the wheels roll the same way or opposite ways?')],
              [q('Không nhầm', 'There is no slip'), q('Khoá cứng tay lái rồi chạy thử thì sao?', 'What if the handlebars were locked?')],
              [q('Bánh xe không quay', 'The wheels do not turn'), q('Vậy xe đi bằng gì?', 'Then how does it move?')],
              [q('Phần đó nhỏ; chính là nhờ lái về phía đang ngả', 'That part is small; steering into the lean does the job'), q('Có người đã chế xe triệt tiêu tác dụng con quay, vẫn chạy được.', 'A bike built to cancel the gyro effect still rode fine.'), true]
            ],
            q('Càng xe trước đặt nghiêng cũng giúp bánh tự quẹo về phía ngả. Xe không người vẫn đi được một đoạn là nhờ vậy.', 'The slanted front fork also helps the wheel turn into a lean. That is why a riderless bike can roll on for a while.'),
            { svg: figP1, alt: q('Chiếc xe đạp.', 'A bicycle.') }),
          mc('p10gy-p2', 'what-if',
            q('Ngồi trên ghế xoay đang đứng yên, cầm bánh xe quay với trục dựng đứng. Con lật ngược trục lại. Chuyện gì xảy ra?', 'You sit on a still swivel chair holding a spinning wheel, axle upright. You flip the axle over. What happens?'),
            [
              [q('Không có gì', 'Nothing'), q('Lúc lật, bánh xe có đẩy lại tay con không?', 'Did the wheel push back as you turned it?')],
              [q('Bánh xe ngừng quay', 'The wheel stops'), q('Có gì hãm nó không?', 'Did anything brake it?')],
              [q('Con và ghế bắt đầu quay', 'You and the chair start turning'), q('Tổng sự quay phải giữ nguyên, nên con nhận phần bù.', 'The total spin must stay the same, so you take up the difference.'), true],
              [q('Ghế từ từ bay lên khỏi sàn, vì bánh xe quay ngược sẽ sinh ra lực chống lại trọng lực của cả con lẫn ghế', 'The chair slowly lifts off the floor, as a wheel spinning in reverse makes a force against your weight'), q('Có bao giờ con quay làm cái cân chỉ số nhỏ đi không?', 'Has a gyroscope ever made scales read less?')]
            ],
            q('Vận động viên nhào lộn trên không cũng dùng ý này: tay quật một phía thì thân xoay phía kia.', 'Divers use the same idea in the air: throw the arms one way and the body turns the other.'),
            { svg: figP2, alt: q('Ghế xoay và bánh xe.', 'A swivel chair and a wheel.') }),
          mc('p10gy-p3', 'explain',
            q('Trục Trái Đất nay chỉ gần sao Bắc Cực. Khoảng 13 nghìn năm nữa nó sẽ chỉ gần sao Chức Nữ. Vì sao?', 'Earth’s axis now points near the North Star. In about 13 thousand years it will point near Vega. Why?'),
            [
              [q('Vì hai ngôi sao đổi chỗ', 'The two stars swap places'), q('Sao đi được bao xa trong ngần ấy năm so với khoảng cách?', 'How far can stars shift in that time, compared with their distance?')],
              [q('Mặt Trăng, Mặt Trời kéo phần phình ở xích đạo, nên trục quét vòng', 'Moon and Sun tug on the bulge at the equator, so the axis sweeps round'), q('Trái Đất cũng là một con quay.', 'Earth is a gyroscope too.'), true],
              [q('Vì Trái Đất ngừng quay', 'Earth stops spinning'), q('Ngừng quay thì còn ngày đêm như nay không?', 'Would there still be days like ours?')],
              [q('Vì con người xây quá nhiều nhà cao tầng ở nửa phía bắc nên hành tinh nặng một bên và từ từ lật úp lại', 'Because people built so many towers in the north that the planet is heavy on one side and slowly turns over'), q('So với cả Trái Đất, nhà cao tầng nặng bao nhiêu?', 'How heavy are towers compared with the Earth?')]
            ],
            q('Một vòng quét mất khoảng 26 nghìn năm. Suốt thời gian ấy, độ nghiêng của trục gần như không đổi.', 'One full sweep takes about 26 thousand years. All the while the tilt hardly changes.'),
            { svg: figP3, alt: q('Trái Đất và trục nghiêng.', 'Earth and its tilted axis.') }),
          {
            id: 'p10gy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bánh xe quay 300 vòng mỗi phút. Quay hết một vòng mất bao nhiêu giây?', 'A wheel turns 300 times a minute. How many seconds does one turn take?'),
            figure: { svg: figP4, alt: q('Đồng hồ.', 'A clock.') },
            answer: 0.2, tolerance: 0, unit: q('s', 's'),
            commonErrors: [
              { value: 5, feedback: q('Đó là số vòng trong một giây. Đề hỏi ngược lại.', 'That is turns per second. The question asks the reverse.') },
              { value: 0.02, feedback: q('Sai dấu phẩy. Mỗi giây chưa tới mười vòng.', 'Decimal slip. It makes fewer than ten turns a second.') }
            ],
            wrongFeedback: q('Một phút có 60 giây.', 'A minute has 60 seconds.'),
            hint: q('60 chia 300.', '60 divided by 300.'),
            explain: q('Chừng ấy đã đủ để thấy rõ bánh xe cưỡng lại tay mình khi con thử nghiêng trục.', 'That is quick enough to feel the wheel resist when you try to tilt it.')
          },
          {
            id: 'p10gy-p5', type: 'order', kind: 'predict',
            prompt: q('Bánh xe treo một đầu trục: xếp thứ tự.', 'A wheel hung by one end of its axle: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Quay bánh xe thật nhanh', 'Spin the wheel up') },
              { text: q('Buông đầu trục không có dây', 'Let go of the free end') },
              { text: q('Trọng lực tạo moment kéo xuống', 'Gravity’s torque pulls down') },
              { text: q('Trục rẽ ngang, đi vòng quanh dây', 'The axle turns aside and circles the string') }
            ],
            wrongFeedback: q('Buông rồi trọng lực mới có dịp bẻ trục.', 'Gravity gets its chance once you let go.'),
            hint: q('Quay, buông, kéo, rẽ.', 'Spin, release, pull, turn.'),
            explain: q('Bỏ bước đầu thì bước cuối là: rơi.', 'Skip the first step and the last one becomes: it drops.')
          },
          mc('p10gy-p6', 'compute',
            q('Bánh xe nặng 40 N, trọng tâm cách sợi dây 15 cm. Moment của trọng lực quanh chỗ buộc dây là bao nhiêu?', 'A wheel weighs 40 N and its centre of gravity is 15 cm from the string. What is gravity’s torque about the string?'),
            [
              [q('6 N·m', '6 N·m'), q('Đổi 15 cm ra 0,15 m rồi nhân với 40.', 'Turn 15 cm into 0.15 m, then times 40.'), true],
              [q('600 N·m', '600 N·m'), q('Con quên đổi centimét ra mét.', 'You forgot to turn centimetres into metres.')],
              [q('55 N·m', '55 N·m'), q('Con cộng lực với khoảng cách.', 'You added a force to a distance.')],
              [q('25 N·m', '25 N·m'), q('Con trừ. Moment là phép nhân.', 'You subtracted. Torque is a product.')]
            ],
            q('Moment này không đổi dù bánh quay hay đứng yên. Khác nhau ở chỗ bánh xe đáp lại nó thế nào.', 'This torque is the same whether the wheel spins or not. What differs is how the wheel responds.'),
            { svg: figP6, alt: q('Bánh xe và cánh tay đòn.', 'A wheel and its lever arm.') })
        ]
      },
      apply: {
        intro: q('Con vụ ở sân trường, chú chó bị giật dây, và cái máy “chống trọng lực”.', 'A top in the schoolyard, a dog on a lead, and an “anti-gravity” machine.'),
        questions: [
          mc('p10gy-a1', 'real-world',
            q('Sân trường chơi đánh vụ, con vụ gỗ có đầu đinh sắt. Mấy em lớp một ngồi sát vòng xem. Tới lượt con ném. Con làm gì?', 'At school you play with wooden tops tipped with iron nails. Some first-graders squat right by the ring to watch. It is your throw. What do you do?'),
            [
              [q('Dừng, mời các em lùi xa ra sau, rồi mới ném xuống đất', 'Stop, get the little ones well back, then throw at the ground'), q('Dây có thể quấn, con vụ văng ngược hướng.', 'The cord can snag and fling the top the wrong way.'), true],
              [q('Ném thật mạnh cho con vụ quay nhanh, vì vật quay nhanh thì trục giữ chắc nên không bao giờ văng lung tung', 'Throw as hard as you can: a fast spinner holds its axis firmly and so can never fly off in the wrong direction'), q('Trục giữ hướng, còn cả con vụ thì bay đi đâu?', 'The axis holds, but where does the whole top go?')],
              [q('Ném nhẹ hơn là được', 'Just throw more gently'), q('Đầu đinh có bớt nhọn không?', 'Is the nail any less sharp?')],
              [q('Kêu các em nhắm mắt', 'Tell them to shut their eyes'), q('Nhắm mắt thì mặt có được che không?', 'Does that shield their faces?')]
            ],
            q('Mài tròn đầu đinh, vạch vòng rộng, và không cúi xuống nhặt khi còn người đang ném.', 'Round off the nail tip, draw a wide ring, and never bend to pick up while someone is throwing.'),
            { svg: figA1, alt: q('Con vụ gỗ.', 'A wooden top.') }),
          mc('p10gy-a2', 'connect',
            q('Chú chó đang chạy thẳng, con giật dây sang bên. Nó không đứng lại mà rẽ, chạy vòng quanh con. Giống điều gì trong bài?', 'A dog is running straight and you tug the lead sideways. It does not stop; it turns and runs a circle round you. What in the lesson is this like?'),
            [
              [q('Con vụ đứng yên rồi đổ', 'A still top falling over'), q('Chú chó đang chạy hay đang đứng?', 'Is the dog running or standing?')],
              [q('Lật đật tự đứng lại', 'A roly-poly righting itself'), q('Có thứ gì đang lắc quanh chỗ cũ không?', 'Is anything rocking about one spot?')],
              [q('Cảm biến rung trong điện thoại', 'The vibrating sensor in a phone'), q('Có thứ gì đang rung không?', 'Is anything vibrating?')],
              [q('Trọng lực kéo, bánh xe đang quay thì đi vòng thay vì rơi', 'Gravity pulls, and a spinning wheel goes round instead of down'), q('Đang có đà thì bị kéo sẽ đổi hướng.', 'With motion already there, a pull changes direction.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chó rẽ về phía bị kéo. Con quay thì rẽ vuông góc với lực kéo.', 'The picture breaks at one point: a dog turns toward the pull. A gyroscope turns at right angles to it.'),
            { svg: figA2, alt: q('Chú chó có dây dắt.', 'A dog on a lead.') }),
          {
            id: 'p10gy-a3', type: 'open', kind: 'explain',
            prompt: q('Trên mạng có người bán “động cơ con quay chống trọng lực”, kêu góp vốn. Cậu của con tính góp. Con nói gì với cậu?', 'Someone online sells an “anti-gravity gyro engine” and asks for investors. Your uncle is thinking of joining. What do you say to him?'),
            figure: { svg: figA3, alt: q('Cái máy và mũi tên lên.', 'A machine and an upward arrow.') },
            points: [
              q('Nói điều con quay làm được: đổi cách trục chuyển động, không làm nhẹ đi.', 'Say what a gyroscope can do: change how the axis moves, not reduce weight.'),
              q('Đề nghị phép thử đơn giản: đặt máy lên cân, bật lên, xem số.', 'Suggest a simple test: put it on scales, switch on, read the number.'),
              q('Bảo vệ tiền: chưa có người độc lập kiểm chứng thì chưa góp.', 'Protect the money: no independent check, no investment.')
            ],
            model: q('Cậu ơi, con quay nhìn lơ lửng vậy chứ sợi dây vẫn phải gánh đủ cân nặng của nó. Cậu kêu họ để nguyên cái máy lên cân rồi bật thử, quay phim từ đầu tới cuối đi. Số không giảm thì thôi. Mà có giảm cũng nhờ thầy cô vật lí coi giùm trước khi đưa tiền nha cậu.', 'Uncle, a gyroscope looks as if it floats, but the string still carries its whole weight. Ask them to put the machine on scales, switch it on and film it without a cut. If the number stays put, drop it. Even if it falls, have a physics teacher look before you hand over money.'),
            explain: q('Máy rung mạnh có thể làm kim cân nhảy lung tung. Phải treo hoặc cân thật lâu, lấy trung bình.', 'A shaking machine can make scales jump about. Hang it, or weigh for a long time and take the average.')
          }
        ],
        mission: q('Lấy một đồng xu. Thử dựng đứng yên trên cạnh rồi buông, đếm số giây. Sau đó búng cho nó xoay tít và đếm lại, ba lần. Nghe tiếng lúc sắp nằm xuống: nhịp gõ nhanh lên hay chậm lại? Nối với bài học.', 'Take a coin. Stand it still on its edge, let go and count the seconds. Then flick it into a whirl and count again, three times. Listen as it settles: does the rattle speed up or slow down? Link it to the lesson.')
      },
      review: {
        cards: [
          { id: 'p10gy-r1', front: q('Vật quay nhanh giữ cái gì?', 'What does a fast spinner keep?'), back: q('Hướng của trục quay.', 'The direction of its axis.') },
          { id: 'p10gy-r2', front: q('Tiến động là gì?', 'What is precession?'), back: q('Trục quay quét thành một vòng.', 'The spin axis sweeping round a circle.') },
          { id: 'p10gy-r3', front: q('Con quay có nhẹ đi khi quay không?', 'Does spinning make it lighter?'), back: q('Không, dây vẫn gánh đủ.', 'No, the string bears it all.') },
          { id: 'p10gy-r4', front: q('Quay chậm lại thì trục quét thế nào?', 'As spin drops, how does the sweep change?'), back: q('Quét nhanh hơn, nghiêng hơn, rồi đổ.', 'Faster, leaning more, then it falls.') },
          { id: 'p10gy-r5', front: q('Xe đạp giữ thăng bằng chủ yếu nhờ gì?', 'What mostly balances a bicycle?'), back: q('Lái về phía đang ngả.', 'Steering into the lean.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
