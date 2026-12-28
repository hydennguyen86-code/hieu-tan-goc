/* Lesson: p10-bow — Cung tên: thế năng đàn hồi, động năng, hiệu suất (Vật lí 10, năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-bow/bow-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', BR = '#92400e', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* bow facing right; pull = how far the string is drawn to the left */
  function bow(x, pull) { return path('M' + x + ',36 Q' + (x + 22 + pull / 4) + ',48 ' + (x + 18) + ',64 Q' + (x + 22 + pull / 4) + ',80 ' + x + ',92', BR, 5) + (pull ? path('M' + x + ',36 L' + (x - pull) + ',64 L' + x + ',92', INK, 2.5) : path('M' + x + ',36 V92', INK, 2.5)); }
  function arrow(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 6) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 6) + ' M' + (x1 + 6) + ',' + y + ' L' + x1 + ',' + (y - 6) + ' M' + (x1 + 6) + ',' + y + ' L' + x1 + ',' + (y + 6), c || BL, 3); }
  function target(x, y, r) { return ball(x, y, r, '#fff') + ball(x, y, r * 0.65, RD) + ball(x, y, r * 0.3, YE); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bow(100, 32) + path('M130,48 L146,80 M146,48 L130,80', RD, 5) + sep(164) + big(282, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLoad = centred(bow(100, 34) + arrow(68, 134, 64), 100);
  var figSpring = centred(path('M62,92 V38 M62,92 H134', INK, 3) + '<path d="M62,92 L122,48 V92 Z" fill="#fed7aa" stroke="' + OR + '" stroke-width="3"/>', 102);
  var figFly = centred(bow(66, 0) + arrow(100, 158, 64), 89);

  /* learning part 2 */
  var figShare = centred(rect(62, 52, 62, 24, BL, 2) + rect(124, 52, 20, 24, GY, 2), 97);
  var figEmpty = centred(path('M66,36 Q90,46 84,62 M84,66 Q90,82 66,92', BR, 5) + path('M66,36 V92', INK, 2.5) + path('M102,46 L112,38 M104,64 H118 M102,82 L112,90', RD, 4), 108);
  var figBend = centred(path('M62,64 Q84,38 106,64 Q128,90 150,64 M142,62 L151,63 L149,73', BL, 4), 94);

  /* learning part 3 */
  var figDrop = centred(path('M62,58 Q100,28 146,84 M136,82 L147,85 L149,74', BL, 3.5) + path('M62,58 H150', GY, 2), 94);
  var figFeather = centred(path('M76,64 H146 M136,56 L147,64 L136,72', BL, 4) + '<path d="M62,46 L88,62 H70 Z M62,82 L88,66 H70 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2"/>', 95);

  /* questions */
  var figC1 = card(bow(82, 16) + bow(152, 32) + sep(196) + big(298, 84, '?', RED, 54), 126);
  var figC2 = card(path('M66,36 Q90,48 84,64 Q90,80 66,92', BR, 4) + path('M116,36 Q140,48 134,64 Q140,80 116,92', BR, 11) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP1 = card(bow(62, 0) + arrow(94, 146, 64) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP2 = card(ball(94, 64, 28, '#e2e8f0') + ball(84, 54, 5, '#cbd5e1') + ball(104, 72, 7, '#cbd5e1') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP3 = card(target(118, 64, 27) + arrow(58, 104, 64) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP4 = card(bow(100, 32) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bow(72, 0) + arrow(104, 150, 64, OR) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figA1 = card(bow(84, 24) + ball(134, 48, 10, SK) + path('M134,59 V76 M134,76 L126,92 M134,76 L142,92 M122,66 H146', INK, 4) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA2 = card(rect(100, 40, 30, 52, RD, 8) + path('M115,40 V34', INK, 4) + ball(74, 64, 11, SK) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(bow(66, 0) + '<path d="M104,66 Q118,48 132,60 L146,62 L134,68 Q130,82 114,78 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + ball(130, 62, 1.5, INK) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figSummary = centred(bow(100, 34) + arrow(68, 134, 64), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-bow',
    version: 1,
    minutes: 45,
    summary: q('Kéo cung là sinh công; hai cánh cung cất nó thành thế năng đàn hồi. Buông ra, phần lớn thành động năng của tên. Không có tên thì cung lãnh đủ.', 'Drawing a bow does work, stored in its bent limbs. On release most becomes the arrow’s kinetic energy. With no arrow, the bow takes the blow.'),
    terms: [q('thế năng đàn hồi', 'elastic potential energy'), q('động năng', 'kinetic energy'), q('công của lực kéo', 'work done by the pull'), q('hiệu suất', 'efficiency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BLV Hải Thanh History', verified: '2026-12-27', title: q('Cung nỏ thời xưa có mạnh như trên phim?', 'Were old bows as strong as in films? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bK_F_N-23SE' },
      { kind: 'video', lang: 'en', source: 'Everyday Science (JessieScience)', verified: '2026-12-27', title: q('Khoa học của môn bắn cung (tiếng Anh)', 'The science of archery'), url: 'https://www.youtube.com/watch?v=ZREM_AcXHX8' }
    ],
    steps: {
      hook: {
        scenario: q('Buổi đầu ở câu lạc bộ bắn cung, thầy dặn ngay: “Đã kéo dây mà chưa lắp tên thì cấm buông. Cung gãy như chơi.”', 'On the first day at the archery club the coach warns, “If you draw with no arrow, never let go. The bow may break.”'),
        prompt: q('Buông dây không có tên thì sao lại hỏng cung?', 'Why would letting go with no arrow harm the bow?'),
        figure: { svg: figHook, alt: q('Cây cung kéo căng, không có tên.', 'A drawn bow with no arrow.') },
        options: [
          { text: q('Vì gió lùa vào cung', 'Wind rushes into the bow') },
          { text: q('Vì dây bị nóng chảy', 'The string melts') },
          { text: q('Vì năng lượng không có ai mang đi', 'Nothing carries the energy away') }
        ],
        answer: 2,
        reveal: q('Kéo dây là con nạp năng lượng vào hai cánh cung. Bình thường mũi tên nhận phần lớn rồi bay đi. Không có tên, năng lượng vẫn phải đi đâu đó: cánh cung và dây bật thật nhanh rồi khựng lại, dồn hết cú sốc vào thân cung.', 'Drawing loads energy into the limbs. Normally the arrow takes most of it and flies off. With no arrow the energy must still go somewhere: limbs and string whip forward, stop dead, and the shock goes into the bow.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-bow/bow-lab',
        tasks: [
          { id: 'p10bw-t1', auto: true, text: q('Mở Năng lượng nằm đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the energy. Get 4 cases right on the first guess.') },
          { id: 'p10bw-t2', auto: true, text: q('Mở Tên rời dây ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Off the string. Get 4 cases right on the first guess.') },
          { id: 'p10bw-t3', auto: false, text: q('Tìm trong nhà ba món cất được năng lượng khi bị bóp, kéo hay uốn. Buông ra thì năng lượng ấy đi đâu? Kể rồi đánh dấu.', 'Find three things at home that store energy when squeezed, stretched or bent. Where does it go on release? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nạp rồi thả', 'Load, then release'), items: [
              { svg: figLoad, alt: q('Cung kéo căng, có tên.', 'A drawn bow with an arrow.'), text: q('Tay kéo dây là **sinh công**. Hai **cánh cung** bị uốn, cất công ấy thành **thế năng đàn hồi**.', 'Drawing the string **does work**. The bent **limbs** store it as **elastic potential energy**.') },
              { svg: figSpring, alt: q('Lực tăng dần theo quãng kéo.', 'The pull grows with the draw.'), text: q('Càng kéo **xa** càng thấy **nặng**. Diện tích dưới đường **lực theo quãng kéo** chính là năng lượng cất được.', 'The **further** you draw, the **heavier** it feels. The area under the **force–distance** line is the energy stored.') },
              { svg: figFly, alt: q('Dây thẳng lại, tên bay đi.', 'The string is straight, the arrow flies.'), text: q('Buông ra, cánh cung **bật thẳng**, dây đẩy tên. Thế năng đổi thành **động năng** trong chớp mắt.', 'Let go: the limbs **spring straight** and the string pushes the arrow. It turns into **kinetic energy** in a blink.') }
          ] },
          { type: 'check', question: mc('p10bw-c1', 'predict',
            q('Coi cung như một lò xo. Kéo dây xa gấp đôi thì năng lượng cất trong cung thay đổi thế nào?', 'Treat the bow as a spring. Draw the string twice as far: how does the stored energy change?'),
            [
              [q('Gấp đôi', 'It doubles'), q('Lực kéo lúc ấy có giữ nguyên không?', 'Does the pull stay the same then?')],
              [q('Gấp bốn, vì vừa kéo xa hơn vừa kéo nặng hơn', 'Four times, as you pull both further and harder'), q('Xa gấp hai, lực cũng gấp hai.', 'Twice the distance and twice the force.'), true],
              [q('Không đổi', 'No change'), q('Tay con có mỏi hơn không?', 'Do your arms tire more?')],
              [q('Giảm đi, vì dây cung bị kéo dài ra thì mỏng lại và yếu hơn, không còn giữ được nhiều năng lượng như lúc đầu', 'It falls, since a stretched string grows thin and weak and can no longer hold as much energy as at the start'), q('Năng lượng nằm ở dây hay ở hai cánh cung?', 'Is the energy in the string or in the limbs?')]
            ],
            q('Cung thật hơi khác lò xo: người ta uốn cánh cung sao cho kéo tới cuối mà lực không tăng quá gắt.', 'Real bows differ a little from springs: the limbs are shaped so the pull does not climb too steeply at the end.'),
            { svg: figC1, alt: q('Hai cây cung kéo gần và kéo xa.', 'Two bows, short draw and long draw.') }) },
          { type: 'chain', title: q('Không phải tất cả vào mũi tên', 'Not all goes to the arrow'), items: [
              { svg: figShare, alt: q('Phần lớn cho tên, phần nhỏ ở lại.', 'A big share for the arrow, a small one stays.'), text: q('Tên nhận **phần lớn**. Phần còn lại nằm ở **cánh cung, sợi dây** đang rung và **tiếng kêu**.', 'The arrow takes **most**. The rest stays in the shaking **limbs and string** and in the **sound**.') },
              { svg: figEmpty, alt: q('Cánh cung nứt khi bắn trống.', 'Limbs crack when shot empty.'), text: q('**Bắn trống**, tức buông dây khi chưa lắp tên, có thể làm **nứt cánh**, đứt dây. Mảnh vỡ **văng vào mặt**.', '**Dry firing**, loosing with no arrow, can **crack limbs** and snap the string. Bits may **fly at your face**.') },
              { svg: figBend, alt: q('Mũi tên uốn lượn.', 'The arrow wriggles.'), text: q('Bị đẩy mạnh từ đuôi, tên **uốn cong** qua lại, lách quanh thân cung. Vài nhịp sau nó **thẳng** lại.', 'Shoved hard from behind, the arrow **bends** to and fro, slipping round the bow. A few beats later it is **straight**.') }
          ] },
          { type: 'check', question: mc('p10bw-c2', 'explain',
            q('Hai cây cung kéo nặng như nhau, xa như nhau, tên y hệt. Cung cánh mảnh nhẹ bắn nhanh hơn cung cánh dày nặng. Vì sao?', 'Two bows have the same pull, the same draw and identical arrows. The one with light limbs shoots faster than the one with heavy limbs. Why?'),
            [
              [q('Vì cánh nhẹ trữ nhiều hơn', 'Light limbs store more'), q('Kéo như nhau thì công của tay có khác không?', 'With equal pulls, does your work differ?')],
              [q('Vì cánh nặng cản gió', 'Heavy limbs catch the wind'), q('Cánh cung đi được bao xa lúc bật?', 'How far do the limbs travel?')],
              [q('Cánh nặng phải giữ lại nhiều năng lượng để tự quăng mình đi', 'Heavy limbs keep more of the energy to fling themselves forward'), q('Phần dành cho tên vì vậy ít hơn.', 'So less is left for the arrow.'), true],
              [q('Vì cây cung nhẹ thì người bắn cầm lâu không mỏi tay, nên có nhiều thời gian hơn để ngắm cho mũi tên bay nhanh', 'Because a light bow can be held for long without tiring, leaving more time to aim and so make the arrow fly fast'), q('Ngắm lâu có thêm năng lượng không?', 'Does longer aiming add energy?')]
            ],
            q('Vì vậy cung thi đấu ngày nay làm cánh bằng sợi carbon: vừa cứng vừa nhẹ.', 'That is why modern competition bows have carbon-fibre limbs: stiff and light.'),
            { svg: figC2, alt: q('Cánh cung mảnh và cánh cung dày.', 'Thin limbs and thick limbs.') }) },
          { type: 'chain', title: q('Trên đường tới bia', 'On the way to the target'), items: [
              { svg: figDrop, alt: q('Đường bay cong xuống.', 'The path curves down.'), text: q('Rời dây rồi, tên **rơi** như mọi vật bị ném. Bia càng xa, càng phải **ngắm cao** hơn.', 'Once off the string, the arrow **falls** like any thrown thing. The further the target, the **higher** the aim.') },
              { svg: figFeather, alt: q('Lông ở đuôi tên.', 'Feathers at the tail.'), text: q('**Lông đuôi** hứng gió. Tên lệch đi thì không khí **đẩy đuôi về**, mũi lại hướng tới trước.', '**Tail feathers** catch the air. If the arrow tilts, air **pushes the tail back** and the tip points ahead again.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi cung như lò xo, lực tăng đều. Cung thật có đường lực cong, và một phần năng lượng mất vì ma sát trong vật liệu.', 'We treat the bow as a spring with a steady rise. Real bows have a curved force line and lose some energy inside the material.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng đang ở đâu, và ai sẽ mang nó đi?', 'Ask: where is the energy now, and who will carry it off?') },
        keyPoints: [
          { svg: figLoad, alt: q('Cung căng.', 'A drawn bow.'), text: q('Công của tay nằm trong cánh cung bị uốn.', 'Your work sits in the bent limbs.') },
          { svg: figFly, alt: q('Tên bay.', 'A flying arrow.'), text: q('Buông ra, thế năng đổi thành động năng.', 'On release it becomes kinetic energy.') },
          { svg: figEmpty, alt: q('Cung nứt.', 'A cracked bow.'), text: q('Không bao giờ buông dây khi chưa lắp tên.', 'Never loose the string with no arrow.') }
        ],
        links: [
          { lesson: 'p10-energy', note: q('Con đã biết thế năng và động năng đổi qua lại. Ở đây thế năng nằm trong vật bị uốn, không phải ở độ cao.', 'You know potential and kinetic energy trade places. Here the potential energy is in a bent thing, not in height.') },
          { lesson: 'p10-work', note: q('Con đã biết công là lực nhân quãng đường. Khi lực tăng dần, ta lấy lực trung bình.', 'You know work is force times distance. When the force grows evenly, we use its average.') }
        ]
      },
      practice: {
        questions: [
          mc('p10bw-p1', 'find-error',
            q('Bạn nói: “Tên bay xa được là nhờ lực của dây cung vẫn đẩy nó suốt đường.” Nhầm ở đâu?', 'A friend says, “The arrow flies far because the string’s force keeps pushing it all the way.” Where is the slip?'),
            [
              [q('Người đẩy tên suốt đường là luồng gió do cánh cung quạt ra, mạnh ngang với một cái quạt máy lớn', 'What pushes the arrow all the way is the wind fanned out by the limbs, as strong as a large electric fan'), q('Bắn trong phòng kín thì luồng gió ấy tới được bia không?', 'Indoors, would that wind reach the target?')],
              [q('Không nhầm', 'There is no slip'), q('Lúc tên bay, dây còn chạm vào nó không?', 'Is the string still touching it in flight?')],
              [q('Tên tự có động cơ', 'The arrow has an engine'), q('Mở mũi tên ra có thấy máy nào không?', 'Is there a motor inside?')],
              [q('Dây hết chạm là hết đẩy; tên đi tiếp do quán tính', 'Once the string lets go the push ends; inertia carries the arrow on'), q('Không ai đẩy nữa, chỉ còn trọng lực và không khí.', 'Nobody pushes now; just gravity and air act.'), true]
            ],
            q('Đây là điều Newton nói: muốn giữ vận tốc thì không cần lực, muốn đổi vận tốc mới cần.', 'This is Newton’s point: keeping a velocity needs no force; changing it does.'),
            { svg: figP1, alt: q('Mũi tên đã rời dây.', 'An arrow off the string.') }),
          mc('p10bw-p2', 'what-if',
            q('Đem cây cung ấy lên Mặt Trăng, kéo như cũ rồi bắn. So với ở nhà thì sao?', 'Take the same bow to the Moon and draw it as before. How does the shot compare?'),
            [
              [q('Tên không bay được', 'The arrow will not fly'), q('Cung có cần không khí để bật không?', 'Does a bow need air to spring?')],
              [q('Mọi thứ y như cũ', 'All the same'), q('Thứ gì kéo tên xuống đất?', 'What pulls the arrow down?')],
              [q('Rời dây nhanh như cũ, mà bay xa hơn rất nhiều', 'It leaves just as fast but goes much further'), q('Cánh cung vẫn cứng như thế, còn trọng lực thì yếu đi.', 'The limbs are as stiff as ever, but gravity is weaker.'), true],
              [q('Rời dây chậm hơn, vì trên đó mọi vật đều nhẹ đi nên cây cung cũng mất bớt sức và dây chùng hẳn ra', 'It leaves more slowly, as everything is lighter there, so the bow loses strength and its string goes slack'), q('Độ cứng của cánh cung có do trọng lực không?', 'Does gravity set how stiff a limb is?')]
            ],
            q('Trên đó lại không có không khí nên lông đuôi vô dụng. Tên bị lệch một chút là cứ xoay mãi.', 'There is no air there, so the feathers are useless. An arrow set wobbling just keeps turning.'),
            { svg: figP2, alt: q('Mặt Trăng.', 'The Moon.') }),
          mc('p10bw-p3', 'explain',
            q('Bia tập làm bằng lớp xốp hay rơm thật dày, không làm bằng gỗ cứng. Vì sao vậy tốt hơn?', 'Practice targets are thick foam or straw, not hard wood. Why is that better?'),
            [
              [q('Cho nhẹ dễ khiêng', 'They are easy to carry'), q('Dễ khiêng thì có giúp mũi tên không?', 'Does easy carrying help the arrow?')],
              [q('Tên dừng trên quãng dài hơn, nên lực hãm nhỏ và không gãy', 'The arrow stops over a longer distance, so the force is small and it does not snap'), q('Cùng động năng, đường hãm dài thì lực nhỏ.', 'Same kinetic energy, longer path, smaller force.'), true],
              [q('Vì xốp làm tên bay nhanh hơn', 'Foam speeds the arrow up'), q('Tên đã rời dây rồi, bia còn đẩy được không?', 'Can a target push an arrow on its way?')],
              [q('Vì gỗ cứng có từ tính hút mũi tên bằng sắt vào quá mạnh, làm người bắn không rút tên ra được nữa', 'Because hard wood is magnetic and pulls the iron arrowhead in so strongly that nobody can pull it out again'), q('Nam châm có hút gỗ không?', 'Does a magnet attract wood?')]
            ],
            q('Giống nệm nhảy cao và túi khí xe hơi. Tên bắn vào gỗ cứng còn có thể dội ngược lại.', 'It is like a high-jump mat or a car’s airbag. Off hard wood an arrow can even bounce back.'),
            { svg: figP3, alt: q('Mũi tên và bia.', 'An arrow and a target.') }),
          {
            id: 'p10bw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lực kéo tăng đều từ 0 tới 160 N trong khi dây lùi 0,5 m. Cung cất được bao nhiêu J?', 'The pull rises evenly from 0 to 160 N while the string moves back 0.5 m. How many J does the bow store?'),
            figure: { svg: figP4, alt: q('Cung đang kéo.', 'A drawn bow.') },
            answer: 40, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 80, feedback: q('Lúc đầu lực chưa phải 160. Hãy lấy lực trung bình.', 'The pull was not 160 at the start. Use the average.') },
              { value: 320, feedback: q('Con chia. Công là lực nhân quãng đường.', 'You divided. Work is force times distance.') }
            ],
            wrongFeedback: q('Lực trung bình là bao nhiêu?', 'What is the average force?'),
            hint: q('80 N nhân 0,5 m.', '80 N times 0.5 m.'),
            explain: q('Bằng năng lượng nhấc một bao gạo 4 kg lên cao một mét. Dồn vào mũi tên nhẹ nên nó bay rất nhanh.', 'That would lift a 4 kg bag of rice one metre. Given to a light arrow, it makes for great speed.')
          },
          {
            id: 'p10bw-p5', type: 'order', kind: 'predict',
            prompt: q('Năng lượng đi từ tay tới bia: xếp thứ tự.', 'Energy goes from arm to target: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tay kéo dây, sinh công', 'The arm draws the string and does work') },
              { text: q('Hai cánh cung cong lại, cất giữ', 'The limbs bend and store it') },
              { text: q('Dây bật về, đẩy mũi tên', 'The string springs back and pushes the arrow') },
              { text: q('Tên cắm vào bia, bia nóng lên chút xíu', 'The arrow sinks in; the target warms a little') }
            ],
            wrongFeedback: q('Phải cất rồi mới có cái để đẩy.', 'It must be stored before there is a push.'),
            hint: q('Sinh công, cất, đẩy, cắm.', 'Work, store, push, sink in.'),
            explain: q('Cuối cùng gần như tất cả thành nhiệt và tiếng động. Năng lượng không mất, nó chỉ tản ra.', 'In the end nearly all of it becomes heat and sound. Energy is not lost; it spreads out.')
          },
          mc('p10bw-p6', 'compute',
            q('Một cây cung cất 50 J. Mũi tên bay đi mang theo 35 J. Hiệu suất của cung là bao nhiêu phần trăm?', 'A bow stores 50 J. The arrow flies off with 35 J. What percentage is the efficiency?'),
            [
              [q('70%', '70%'), q('35 chia cho 50.', '35 divided by 50.'), true],
              [q('15%', '15%'), q('Con lấy 50 trừ 35. Đó là số J thất thoát.', 'You did 50 − 35. That is the J lost.')],
              [q('30%', '30%'), q('Đó là phần không tới được mũi tên.', 'That is the share that never reached the arrow.')],
              [q('85%', '85%'), q('Con cộng hai số lại.', 'You added the two numbers.')]
            ],
            q('Phần còn lại ở trong cánh cung và sợi dây đang rung, một ít thành tiếng “phựt”.', 'The rest stays in the shaking limbs and string, with a little as the twang.'),
            { svg: figP6, alt: q('Cung và mũi tên bay đi.', 'A bow and its flying arrow.') })
        ]
      },
      apply: {
        intro: q('Cung đồ chơi, bao cát, và một cây cung tre.', 'A toy bow, a sandbag, and a bamboo bow.'),
        questions: [
          mc('p10bw-a1', 'real-world',
            q('Bạn cầm cung đồ chơi, tên có đầu hút cao su, giương lên nhắm vào em nhỏ: “Đầu cao su mà, đâu có sao.” Con làm gì?', 'A friend with a toy bow and rubber-tipped arrows aims at a small child: “It’s rubber, no harm.” What do you do?'),
            [
              [q('Bảo hạ cung xuống ngay, và chỉ bắn vào bia khi phía trước không có ai', 'Tell them to lower it now, and shoot at a target, never with anyone in front'), q('Trúng mắt thì đầu cao su cũng làm hỏng mắt.', 'In the eye, even a rubber tip can do lasting harm.'), true],
              [q('Kệ, vì cao su mềm nên khi trúng vào mắt nó sẽ tự xẹp lại giống như quả bóng và không gây ra chuyện gì hết', 'Let it be: rubber is soft, so on hitting an eye it would flatten like a balloon and do nothing at all'), q('Cú búng dây thun vào mắt có đau không?', 'Does a rubber band in the eye hurt?')],
              [q('Bảo em chạy nhanh lên', 'Tell the child to run faster'), q('Em chạy có nhanh hơn mũi tên không?', 'Is the child faster than an arrow?')],
              [q('Nhắm giùm cho trúng bụng', 'Help aim at the belly'), q('Tay run một chút thì tên đi đâu?', 'If the hand shakes, where does it go?')]
            ],
            q('Luật của mọi sân bắn: không bao giờ chĩa vào người, kể cả khi chưa lắp tên. Lỡ trúng mắt thì đừng dụi, đi bệnh viện ngay.', 'The rule on every range: never point at a person, even with no arrow fitted. If an eye is hit, do not rub it; go to hospital at once.'),
            { svg: figA1, alt: q('Cung đồ chơi và em nhỏ.', 'A toy bow and a small child.') }),
          mc('p10bw-a2', 'connect',
            q('Đấm hết sức vào bao cát thì không sao. Đấm hết sức mà trượt vào khoảng không thì đau nhói khuỷu tay. Giống điều gì trong bài?', 'Punch a sandbag with all your might and you are fine. Miss it at full force and your elbow hurts. What in the lesson is this like?'),
            [
              [q('Tên uốn mình khi rời dây', 'An arrow bending as it leaves'), q('Cái gì đang bị uốn trong cú đấm?', 'What bends in the punch?')],
              [q('Kéo dây xa thêm', 'Drawing the string further'), q('Lỗi ở lúc lấy đà hay lúc không có gì để trúng?', 'Is the trouble the wind-up or the lack of a target?')],
              [q('Lông đuôi giữ hướng', 'Feathers keeping direction'), q('Có không khí nào cản ở đây không?', 'Is air drag involved here?')],
              [q('Buông dây trống, cú mạnh dội vào chính cây cung', 'Loosing an empty string, the blow falls on the bow itself'), q('Bao cát là mũi tên, khuỷu tay là cánh cung.', 'The sandbag is the arrow; your elbow is the limbs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay con có cơ để tự hãm lại. Cây cung thì không, dây chỉ dừng khi đã căng thẳng.', 'The picture breaks at one point: your arm has muscles to brake. A bow has none; the string stops just as it snaps tight.'),
            { svg: figA2, alt: q('Nắm đấm và bao cát.', 'A fist and a sandbag.') }),
          {
            id: 'p10bw-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn vót tre làm cung, chuốt tên thật nhọn, rủ con ra vườn bắn chim. Con nói gì?', 'A friend makes a bamboo bow with sharpened arrows and asks you to shoot birds in the garden. What do you say?'),
            figure: { svg: figA3, alt: q('Cung tre và con chim.', 'A bamboo bow and a bird.') },
            points: [
              q('Khen bạn khéo tay trước, rồi nói thẳng là không đi.', 'Praise the skill first, then say plainly that you will not go.'),
              q('Nói lí do: tên nhọn có thể đi trượt trúng người, và làm chim bị thương.', 'Give the reason: a sharp arrow can miss and hit a person, and it wounds birds.'),
              q('Rủ làm việc khác: bắn bia ở câu lạc bộ có thầy, hoặc đo xem cung cất bao nhiêu năng lượng.', 'Offer something else: target shooting at a club with a coach, or measuring the bow’s energy.')
            ],
            model: q('Bạn làm cây cung khéo ghê. Nhưng mình không đi bắn chim đâu, tên nhọn trượt một cái là trúng người ta, mà con chim cũng đau. Bạn bỏ mấy cái đầu nhọn đi, mình xin ba mẹ cho tới câu lạc bộ bắn cung, có thầy đứng coi. Ở đó mình thi coi ai trúng hồng tâm.', 'You made that bow so well. But I will not shoot birds: one miss with a sharp arrow hits somebody, and it hurts the bird too. Take the sharp tips off, and let us ask our parents about an archery club where a coach watches. We can see who hits the bullseye there.'),
            explain: q('Nếu bạn vẫn mang tên nhọn ra chơi, con kể người lớn. Đó là chuyện an toàn, không phải mách lẻo.', 'If your friend still takes sharp arrows out to play, tell an adult. That is safety, not telling tales.')
          }
        ],
        mission: q('Móc thun vào đầu thước, kéo lùi 2 cm, bắn một mẩu giấy vo dọc sàn trống. Đo xem nó đi bao xa. Làm lại với 4 cm và 6 cm. Kéo gấp đôi thì có xa gấp đôi không? Đeo kính, không bắn về phía ai.', 'Hook a rubber band on a ruler, draw it 2 cm and shoot a paper ball along a clear floor. Measure how far it goes. Repeat with 4 cm and 6 cm. Does twice the draw give twice the distance? Wear glasses; never aim at anyone.')
      },
      review: {
        cards: [
          { id: 'p10bw-r1', front: q('Kéo cung, năng lượng cất ở đâu?', 'Where is a drawn bow’s energy?'), back: q('Trong hai cánh cung bị uốn.', 'In the two bent limbs.') },
          { id: 'p10bw-r2', front: q('Kéo xa gấp đôi thì cất gấp mấy?', 'Twice the draw stores how much?'), back: q('Khoảng bốn lần.', 'About four times.') },
          { id: 'p10bw-r3', front: q('Vì sao không được bắn trống?', 'Why never dry fire?'), back: q('Năng lượng dồn vào cung, làm nứt cung.', 'The energy goes into the bow and cracks it.') },
          { id: 'p10bw-r4', front: q('Vì sao phải ngắm cao hơn tâm?', 'Why aim above the centre?'), back: q('Tên rơi trong lúc bay.', 'The arrow falls as it flies.') },
          { id: 'p10bw-r5', front: q('Lông đuôi để làm gì?', 'What are tail feathers for?'), back: q('Giữ mũi tên hướng về trước.', 'To keep the arrow pointing ahead.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
