/* Lesson: p11-fingerprint — Cảm biến vân tay điện dung: da là bản tụ thứ hai, gờ gần rãnh xa (Vật lí 11, điện trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-fingerprint/pad-lab'].model, D = M.draw;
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
  function print() { return '<ellipse cx="104" cy="64" rx="34" ry="42" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M80,82 Q78,40 104,40 Q130,40 128,82 M90,90 Q88,54 104,54 Q120,54 118,90 M102,92 Q100,68 106,68', INK, 3); }
  function skin(y) { return '<path d="M58,' + (y - 44) + ' H150 V' + (y - 12) + ' Q142,' + y + ' 134,' + (y - 4) + ' Q126,' + (y - 24) + ' 118,' + (y - 4) + ' Q108,' + (y + 4) + ' 98,' + (y - 4) + ' Q90,' + (y - 24) + ' 82,' + (y - 4) + ' Q70,' + (y + 2) + ' 58,' + (y - 12) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pads(y) { var s = '', i; for (i = 0; i < 5; i++) s += rect(58 + i * 19, y, 15, 9, YL, 2, INK, 2); return s; }
  function phone(inside) { return rect(74, 16, 60, 94, INK, 9) + rect(80, 26, 48, 74, '#ffffff', 3) + inside; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(print() + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRidge = centred(skin(88), 96);
  var figPads = centred(pads(40) + pads(58) + pads(76), 97);
  var figPair = centred(skin(76) + pads(88), 96);

  /* learning part 2 */
  var figCharge = centred(pads(72) + path('M65,60 V32 M84,60 V46 M103,60 V28 M122,60 V48 M141,60 V34', BL, 7), 97);
  var figMap = centred(rect(62, 24, 84, 80, '#ffffff', 3) + path('M70,40 H138 M70,56 H100 L112,48 H138 M100,56 L112,66 H138 M70,74 H110 M70,90 H138', INK, 5), 96);
  var figMatch = centred(rect(62, 24, 84, 80, '#ffffff', 3) + ball(80, 42, 5, RD) + ball(124, 50, 5, RD) + ball(96, 70, 5, RD) + ball(130, 86, 5, RD) + ball(76, 90, 5, RD) + path('M80,42 L124,50 L96,70 L130,86 M96,70 L76,90', BL, 2.5), 96);

  /* learning part 3 */
  var figKinds = centred(path('M84,96 L104,52 L124,96', OR, 4) + rect(70, 36, 68, 12, '#bae6fd', 2) + path('M94,84 H114', INK, 5) + ball(74, 100, 7, YL) + rect(126, 92, 18, 14, GY, 2), 94);
  var figLock = centred(path('M86,60 V44 Q86,24 104,24 Q122,24 122,44 V60', INK, 7) + rect(72, 58, 64, 46, YL, 6) + ball(104, 76, 6, INK) + path('M104,78 V92', INK, 5), 96);

  /* questions */
  var figC1 = card(rect(62, 26, 84, 78, '#ffffff', 2) + path('M88,82 Q86,48 104,48 Q122,48 120,82 M97,86 Q96,60 104,60 Q112,60 111,86', GY, 3) + sep(172) + ques(286, 84), 126);
  var figC2 = card(skin(72) + pads(92) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(60, 48, 88, 32, '#ffffff', 6) + ball(76, 64, 4, INK) + ball(94, 64, 4, INK) + ball(112, 64, 4, INK) + ball(130, 64, 4, INK) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(64, 26, 36, 36, YL, 3) + rect(106, 26, 36, 36, YL, 3) + rect(64, 68, 36, 36, YL, 3) + rect(106, 68, 36, 36, YL, 3) + sep(172) + ques(286, 84), 126);
  var figP3 = card(phone(ball(104, 62, 14, SK) + path('M96,68 Q96,54 104,54 Q112,54 112,68', INK, 2.5)) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M66,34 H142 M66,94 H142', INK, 8) + path('M104,44 V84 M97,52 L104,43 L111,52 M97,76 L104,85 L111,76', BL, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 24, 84, 80, YL, 2) + path('M76,24 V104 M90,24 V104 M104,24 V104 M118,24 V104 M132,24 V104 M62,40 H146 M62,56 H146 M62,72 H146 M62,88 H146', INK, 2) + sep(172) + ques(286, 84), 126);
  var figA1 = card(phone(path('M94,62 V54 Q94,46 104,46 Q114,46 114,54 V62', INK, 4) + rect(90, 62, 28, 20, YL, 3)) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(92, 18, 24, 34, '#d6a26a', 5) + rect(70, 52, 68, 16, GY, 3) + path('M76,72 H90 M100,72 H110 M120,72 H132', INK, 6) + path('M62,102 H146', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(66, 58, 76, 46, OR, 3) + path('M104,58 V104', YL, 8) + path('M104,56 Q84,30 80,48 Q82,58 104,56 Q126,58 128,48 Q124,30 104,56', INK, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(skin(76) + pads(88), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-fingerprint',
    version: 1,
    minutes: 45,
    summary: q('Cảm biến là hàng nghìn tụ điện nhỏ, da làm bản thứ hai. Gờ gần nên điện dung lớn, rãnh xa nên nhỏ. Máy ghép các con số thành hình vân tay.', 'A pad is thousands of tiny capacitors with skin as the second plate. Near ridges read high, far valleys low. The numbers form the print.'),
    terms: [q('điện dung', 'capacitance'), q('bản tụ', 'plate'), q('gờ và rãnh', 'ridges and valleys'), q('mẫu vân tay', 'fingerprint template')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiểu Công Nghệ', verified: '2026-12-27', title: q('Cảm biến vân tay hoạt động thế nào?', 'How does a fingerprint sensor work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VevPLgYKYuY' },
      { kind: 'video', lang: 'en', source: 'Deconstruct3D', verified: '2026-12-27', title: q('Cảm biến vân tay điện dung hoạt động ra sao (tiếng Anh)', 'How a capacitive fingerprint sensor works'), url: 'https://www.youtube.com/watch?v=H40g8LsM0vc' }
    ],
    steps: {
      hook: {
        scenario: q('Nam chạm một cái, điện thoại mở. Em gái chạm đúng chỗ đó, máy rung lên từ chối. Nam rửa tay xong, chạm lại: máy cũng từ chối luôn.', 'Nam touches the phone and it opens. His little sister touches the same spot: it buzzes and refuses. Nam washes his hands and tries again: refused too.'),
        prompt: q('Cái ô nhỏ ấy cảm nhận được gì ở ngón tay?', 'What does that little pad sense in a finger?'),
        figure: { svg: figHook, alt: q('Một dấu vân tay.', 'A fingerprint.') },
        options: [
          { text: q('Độ ấm của tay', 'The warmth of the hand') },
          { text: q('Màu của da', 'The colour of the skin') },
          { text: q('Chỗ da gần, chỗ da xa', 'Where skin is near or far') }
        ],
        answer: 2,
        reveal: q('Dưới mặt ô là hàng nghìn bản tụ điện tí hon. Ngón tay áp vào thì da thành bản tụ thứ hai. Gờ vân tay nằm sát, rãnh nằm xa, nên mỗi ô đo được một điện dung khác nhau. Máy ghép thành hình. Tay ướt thì nước lấp rãnh, hình nhoè đi.', 'Under the pad lie thousands of tiny capacitor plates. A finger pressed on it becomes the second plate. Ridges sit close and valleys sit far, so each cell reads a different capacitance. The phone builds a picture. On a wet hand, water fills the valleys and blurs it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-fingerprint/pad-lab',
        tasks: [
          { id: 'p11fp-t1', auto: true, text: q('Mở Điện dung đổi ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does capacitance change. Get 4 cases right on the first guess.') },
          { id: 'p11fp-t2', auto: true, text: q('Mở Máy có nhận không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will the phone read it. Get 4 cases right on the first guess.') },
          { id: 'p11fp-t3', auto: false, text: q('Nhìn đầu ngón trỏ dưới đèn sáng. Tìm một chỗ đường vân tách làm hai. Kể rồi đánh dấu.', 'Look at your index fingertip under bright light. Find a line that splits in two. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ngón tay là bản tụ', 'The finger as a plate'), items: [
              { svg: figRidge, alt: q('Da ngón tay có gờ và rãnh.', 'Finger skin with ridges and valleys.'), text: q('Đầu ngón tay có **gờ** nổi và **rãnh** lõm, xếp thành hình **riêng của từng người**.', 'A fingertip has raised **ridges** and sunken **valleys** in a pattern **unique to each person**.') },
              { svg: figPads, alt: q('Nhiều hàng ô nhỏ.', 'Rows of small cells.'), text: q('Mặt cảm biến có **hàng nghìn ô**. Mỗi ô là **một bản** của tụ điện.', 'The pad has **thousands of cells**. Each is **one plate** of a capacitor.') },
              { svg: figPair, alt: q('Ngón tay áp lên các ô.', 'A finger pressed on the cells.'), text: q('Da **dẫn điện**. Áp tay vào, da thành **bản thứ hai** của tất cả các tụ ấy.', 'Skin **conducts**. Press down, and it becomes the **second plate** for all of them.') }
          ] },
          { type: 'check', question: mc('p11fp-c1', 'predict',
            q('Lấy ảnh chụp ngón tay in ra giấy, áp lên cảm biến điện dung của điện thoại. Chuyện gì dễ xảy ra?', 'Print a photo of a finger on paper and press it on a phone’s capacitive pad. What is likely?'),
            [
              [q('Máy mở khoá liền', 'The phone opens at once'), q('Tờ giấy có gờ cao rãnh thấp không?', 'Does paper have high ridges and low valleys?')],
              [q('Máy gần như không thấy ngón tay nào', 'The phone hardly notices any finger'), q('Mực in phẳng, và giấy không dẫn điện như da.', 'Ink is flat, and paper does not conduct like skin.'), true],
              [q('Máy chụp lại tờ giấy', 'The phone takes a photo of the paper'), q('Ô đo điện có ống kính không?', 'Do electric pads have a lens?')],
              [q('Máy thấy ảnh đẹp quá nên xin chủ cho treo làm hình nền, rồi tự gọi cho tiệm ảnh đặt thêm một cái khung', 'The phone finds the photo so pretty that it asks to use it as wallpaper, then calls a shop to order a frame'), q('Cảm biến có biết khen đẹp không?', 'Can a sensor admire a picture?')]
            ],
            q('Loại quang học đời cũ thì dễ bị ảnh lừa hơn, vì nó nhìn sáng tối. Loại điện dung đo khoảng cách tới da.', 'Old optical readers are easier to fool with a picture, as they look at light and dark. A capacitive one senses how near skin is.'),
            { svg: figC1, alt: q('Ảnh vân tay in trên giấy.', 'A fingerprint printed on paper.') }) },
          { type: 'chain', title: q('Từ con số thành hình', 'From numbers to a picture'), items: [
              { svg: figCharge, alt: q('Các ô có mức điện khác nhau.', 'Cells with different charge.'), text: q('Máy **nạp điện** cho từng ô rồi **đo**. Ô nào cũng cho **một con số** riêng.', 'The phone **charges** each cell and **measures**. Every cell gives **its own number**.') },
              { svg: figMap, alt: q('Bản đồ các đường vân.', 'A map of skin lines.'), text: q('Số lớn tô đậm, số nhỏ để trắng: hiện ra **bản đồ đường vân**.', 'Shade the big numbers, leave the small ones white: a **map of skin lines** appears.') },
              { svg: figMatch, alt: q('Các điểm đặc biệt được nối lại.', 'Special points joined up.'), text: q('Máy tìm **chỗ rẽ đôi** và **chỗ cụt**, rồi so vị trí của chúng với **mẫu đã lưu**.', 'It finds where lines **fork** and **end**, then compares those spots with the **stored template**.') }
          ] },
          { type: 'check', question: mc('p11fp-c2', 'explain',
            q('Cùng một ngón tay: ô đo nằm dưới gờ cho số lớn, ô nằm dưới rãnh cho số nhỏ. Vì sao?', 'One finger: a cell under a ridge gives a big reading, a cell under a valley a small one. Why?'),
            [
              [q('Gờ nóng hơn rãnh', 'Ridges are hotter'), q('Ô này đo nhiệt hay đo điện?', 'Does this cell sense heat or electricity?')],
              [q('Rãnh không có da', 'Valleys have no skin'), q('Vậy đáy rãnh là gì?', 'Then what is at the bottom of a valley?')],
              [q('Dưới rãnh có lớp không khí, nên da nằm xa ô đo hơn', 'Under a valley lies air, so the skin is farther from the cell'), q('Xa hơn thì điện dung nhỏ hơn.', 'Farther means less capacitance.'), true],
              [q('Gờ hay khoe nên la lớn cho ô đo nghe, còn rãnh thì nhút nhát, chỉ dám thì thầm vài con số nho nhỏ thôi', 'Ridges like to show off and shout to the cells, while valleys are shy and just whisper a few tiny numbers'), q('Đường vân có tiếng nói không?', 'Do skin lines have voices?')]
            ],
            q('Chênh lệch chỉ cỡ sợi tóc mỏng, vậy mà đủ để vẽ ra cả bức vân tay.', 'The difference is no more than a fine hair, yet it is enough to draw the whole print.'),
            { svg: figC2, alt: q('Ngón tay trên các ô đo.', 'A finger on a row of cells.') }) },
          { type: 'chain', title: q('Loại khác và chuyện giữ kín', 'Other kinds, and keeping it private'), items: [
              { svg: figKinds, alt: q('Đèn, mặt kính và bộ thu sáng.', 'A lamp, glass and a light detector.'), text: q('Có loại **chụp bằng ánh sáng** và loại **dội siêu âm**. Loại nào gặp **tay ướt** cũng khó hơn.', 'Some **take a picture with light**, others **bounce ultrasound**. **Wet fingers** make all of them struggle.') },
              { svg: figLock, alt: q('Một ổ khoá.', 'A lock.'), text: q('Nhiều máy lưu **mã đặc điểm** đã khoá, ở **ngay trong máy**, thay vì lưu ảnh ngón tay.', 'Many phones keep a locked **code of features** **on the device** in place of a finger photo.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mỗi ô như tụ phẳng đơn giản. Cảm biến thật còn có lớp phủ bảo vệ và mạch lọc nhiễu, và mỗi hãng làm một kiểu.', 'We treat each cell as a simple flat capacitor. Real pads add a coating and noise filters, and each maker does it differently.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ này da gần hay xa? Vậy điện dung lớn hay nhỏ?', 'Ask: is the skin near or far here? So is the capacitance big or small?') },
        keyPoints: [
          { svg: figPair, alt: q('Da là bản tụ thứ hai.', 'Skin is the second plate.'), text: q('Vì da dẫn điện.', 'Because skin conducts.') },
          { svg: figCharge, alt: q('Gờ số lớn, rãnh số nhỏ.', 'Ridges high, valleys low.'), text: q('Gần thì điện dung lớn.', 'Nearer means more capacitance.') },
          { svg: figLock, alt: q('Vân tay không đổi được.', 'You cannot change a print.'), text: q('Giữ kĩ, đừng cho ai quét bừa.', 'Guard it; do not let just anyone scan it.') }
        ],
        links: [
          { lesson: 'p11-capacitor', note: q('Con đã biết điện dung tuỳ diện tích và khoảng cách hai bản. Cảm biến vân tay dùng đúng chuyện khoảng cách.', 'You know capacitance depends on plate area and gap. A fingerprint pad uses the gap.') }
        ]
      },
      practice: {
        questions: [
          mc('p11fp-p1', 'find-error',
            q('Bạn nói: “Vân tay an toàn nhất, lỡ lộ ra thì mình đổi cái khác, y như mật khẩu.” Nhầm ở đâu?', 'A friend says, “Fingerprints are safest: if one leaks, just change it, like a password.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con đổi vân ngón trỏ được mấy lần?', 'How often can you change your index print?')],
              [q('Phải nói là đổi mỗi tuần một lần', 'It should say change it weekly'), q('Tuần sau ngón tay có hoa văn mới không?', 'Will next week bring a new pattern?')],
              [q('Phải nói là muốn đổi thì ngâm tay trong nước ngọt qua đêm, sáng dậy sẽ có hoa văn mới hình con mèo', 'It should say soak your hand in soda overnight, and by morning you will have a fresh cat-shaped pattern'), q('Ngâm nước có vẽ được hình mèo lên da không?', 'Can soaking draw a cat on skin?')],
              [q('Mật khẩu lộ thì đặt lại được; vân tay thì theo mình cả đời', 'A leaked password can be reset; a fingerprint stays for life'), q('Vì vậy phải giữ kĩ chỗ lưu nó.', 'So the place that stores it must be well guarded.'), true]
            ],
            q('Nên dùng vân tay kèm mã khoá mạnh. Máy tắt mở lại vẫn hỏi mã là vì vậy.', 'Use a fingerprint along with a strong passcode. That is why a restarted phone asks for the code.'),
            { svg: figP1, alt: q('Ô nhập mật khẩu.', 'A password box.') }),
          mc('p11fp-p2', 'what-if',
            q('Giả sử cảm biến chỉ có bốn ô đo, mỗi ô to bằng hạt bắp. Chuyện gì xảy ra?', 'Suppose the pad had four cells, each as big as a corn kernel. What would happen?'),
            [
              [q('Máy nhận nhanh gấp đôi', 'It reads twice as fast'), q('Nhanh mà thấy được đường vân nào không?', 'Fast, but could it see any line?')],
              [q('Máy hết hao pin', 'It stops using power'), q('Pin có phải điều đang hỏi không?', 'Is the battery the question here?')],
              [q('Mỗi ô phủ nhiều đường vân, nên chẳng thấy hình gì', 'Each cell covers many lines, so no pattern shows'), q('Giống ảnh có đúng bốn điểm màu.', 'It is like a photo with four dots of colour.'), true],
              [q('Bốn hạt bắp nảy mầm trong máy, lá mọc ra che hết màn hình và điện thoại phải được tưới nước mỗi sáng sớm', 'The four kernels sprout inside, leaves cover the screen, and the phone has to be watered early each morning'), q('Ô đo có phải hạt bắp thật không?', 'Are the cells real kernels?')]
            ],
            q('Muốn thấy rõ, ô đo phải nhỏ hơn bề rộng một đường vân.', 'To see clearly, a cell must be narrower than one skin line.'),
            { svg: figP2, alt: q('Bốn ô đo to.', 'Four large cells.') }),
          mc('p11fp-p3', 'explain',
            q('Lúc cài vân tay, máy bắt chạm nhiều lần, mỗi lần nghiêng một chút. Vì sao?', 'When you enrol a finger, the phone wants many touches, each a little tilted. Why?'),
            [
              [q('Để máy nóng lên', 'To warm the phone up'), q('Tay có làm máy nóng tới mức cần không?', 'Would a finger warm it enough to matter?')],
              [q('Mỗi lần chỉ thấy một mảnh, phải ghép nhiều mảnh lại', 'Each touch shows a piece, and many pieces are joined'), q('Lần sau đặt lệch vẫn nhận ra.', 'Later, an off-centre touch still works.'), true],
              [q('Để lau sạch mặt kính', 'To wipe the glass clean'), q('Muốn lau thì dùng khăn có tốt hơn không?', 'Would a cloth not do better?')],
              [q('Để đếm số ngón tay', 'To count your fingers'), q('Con chạm một ngón hay nhiều ngón?', 'Are you using one finger or several?')]
            ],
            q('Vì ô cảm biến nhỏ hơn đầu ngón tay. Cài kĩ một lần thì sau này đỡ phải thử lại.', 'The pad is smaller than a fingertip. Enrol with care once and you will retry less later.'),
            { svg: figP3, alt: q('Điện thoại đang quét ngón tay.', 'A phone scanning a finger.') }),
          {
            id: 'p11fp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Điện dung tỉ lệ nghịch với khoảng cách. Da ở gờ cách ô đo 8 µm, điện dung 90 fF. Da ở rãnh cách 72 µm thì điện dung là bao nhiêu?', 'Capacitance is inversely proportional to distance. Skin at a ridge is 8 µm from the cell, giving 90 fF. What does skin in a valley, 72 µm away, give?'),
            figure: { svg: figP4, alt: q('Hai bản cách nhau.', 'Two plates with a gap.') },
            answer: 10, tolerance: 0, unit: q('fF', 'fF'),
            commonErrors: [
              { value: 810, feedback: q('Xa hơn thì điện dung phải tăng hay giảm?', 'Farther away, should capacitance rise or fall?') },
              { value: 26, feedback: q('Con lấy hiệu khoảng cách rồi trừ. Tỉ lệ nghịch thì phải nhân, chia.', 'You subtracted the difference in distance. Inverse proportion means multiply or divide.') }
            ],
            wrongFeedback: q('72 gấp mấy lần 8?', 'How many times 8 is 72?'),
            hint: q('Xa gấp chín thì điện dung còn một phần chín.', 'Nine times farther leaves a ninth.'),
            explain: q('fF đọc là femtofara, nhỏ hơn fara một triệu tỉ lần. Mạch trong máy đo được mức nhỏ như vậy.', 'fF is a femtofarad, a million billion times smaller than a farad. Phone circuits can sense that little.')
          },
          {
            id: 'p11fp-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc chạm tới lúc mở khoá: xếp thứ tự.', 'From touch to unlock: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đầu ngón tay áp lên mặt cảm biến', 'A fingertip presses on the pad') },
              { text: q('Từng ô nạp điện và báo con số', 'Each cell charges and reports a number') },
              { text: q('Các con số ghép thành bản đồ đường vân', 'The numbers become a map of skin lines') },
              { text: q('So bản đồ với mẫu đã lưu rồi mở máy', 'The map is compared with the stored one, and the phone opens') }
            ],
            wrongFeedback: q('Chưa đo thì chưa có gì để so.', 'With nothing measured there is nothing to compare.'),
            hint: q('Chạm, đo, vẽ, so.', 'Touch, measure, map, compare.'),
            explain: q('Cả bốn bước chưa tới một giây.', 'All four take less than a second.')
          },
          mc('p11fp-p6', 'compute',
            q('Một cảm biến có 160 hàng, mỗi hàng 180 ô đo. Mỗi lần quét, máy đọc bao nhiêu ô?', 'A pad has 160 rows with 180 cells in each. How many cells are read in one scan?'),
            [
              [q('28 800 ô', '28,800 cells'), q('Số hàng nhân số ô mỗi hàng.', 'Rows times cells per row.'), true],
              [q('340 ô', '340 cells'), q('Con cộng hai cạnh. Bên trong thì sao?', 'You added two sides. What about the inside?')],
              [q('680 ô', '680 cells'), q('Đó là đi vòng quanh mép.', 'That is a walk round the edge.')],
              [q('14 400 ô', '14,400 cells'), q('Hình này là chữ nhật hay tam giác?', 'Is this a rectangle or a triangle?')]
            ],
            q('Mỗi ô cho một con số, nên một lần chạm sinh ra hàng chục nghìn con số.', 'Each cell gives one number, so one touch makes tens of thousands of numbers.'),
            { svg: figP6, alt: q('Một lưới ô vuông.', 'A grid of cells.') })
        ]
      },
      apply: {
        intro: q('Ngón tay của ba, con dấu cao su, và quầy quà ở hội chợ.', 'Dad’s finger, a rubber stamp, and a gift stall at a fair.'),
        questions: [
          mc('p11fp-a1', 'real-world',
            q('Ba đang ngủ. Bạn rủ con cầm ngón tay ba chạm vào máy để mua đồ trong trò chơi. Con làm gì?', 'Dad is asleep. A friend suggests pressing his finger on the phone to buy game items. What do you do?'),
            [
              [q('Không làm; đợi ba dậy rồi hỏi thẳng', 'Do not do it; wait until he wakes and just ask'), q('Ngón tay của ba cũng như chữ kí của ba.', 'His finger is as good as his signature.'), true],
              [q('Làm nhanh cho ba khỏi biết', 'Do it fast so he never knows'), q('Tiền trong máy là của ai?', 'Whose money is on the phone?')],
              [q('Chạm nhẹ thôi rồi mua món rẻ nhất, xong viết tờ giấy cảm ơn ngón tay của ba để dưới gối cho ba vui', 'Touch gently, buy just the cheapest thing, then leave a thank-you note to his finger under the pillow'), q('Món rẻ mà chưa hỏi thì có ổn không?', 'Is cheap fine when nobody was asked?')],
              [q('Nhờ bạn cầm tay ba', 'Let the friend hold his hand'), q('Đổi người cầm thì có khác gì không?', 'Does it matter who holds the hand?')]
            ],
            q('Người lớn nên bật hỏi mật khẩu mỗi lần mua, và cất điện thoại xa chỗ ngủ.', 'Adults can require a password for each purchase and keep the phone away from the bed.'),
            { svg: figA1, alt: q('Điện thoại có ổ khoá.', 'A phone showing a lock.') }),
          mc('p11fp-a2', 'connect',
            q('Con dấu cao su: chỗ nổi chạm giấy và in mực, chỗ khoét lõm thì để trắng. Giống điều gì trong bài?', 'A rubber stamp prints where it is raised and leaves the carved parts blank. What in the lesson is this like?'),
            [
              [q('Máy so với mẫu đã lưu', 'Comparing with the stored print'), q('Con dấu có so với gì không?', 'Does a stamp compare anything?')],
              [q('Hỏi mã sau khi tắt máy', 'Asking for the code after restart'), q('Con dấu có mật khẩu không?', 'Does a stamp have a password?')],
              [q('Tăng hiệu điện thế', 'Raising the voltage'), q('Con dấu có nối với nguồn điện nào không?', 'Is a stamp wired to anything?')],
              [q('Hình hiện ra nhờ chỗ cao sát mặt, chỗ thấp hụt xuống', 'A pattern made by high parts near the surface and low parts set back'), q('Cao thấp biến thành hình.', 'Height becomes a picture.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con dấu để lại mực trên giấy, còn cảm biến chỉ đo, không cần để lại gì.', 'The picture breaks at one point: a stamp leaves ink on paper, while a sensor just measures and need leave nothing.'),
            { svg: figA2, alt: q('Một con dấu cao su.', 'A rubber stamp.') }),
          {
            id: 'p11fp-a3', type: 'open', kind: 'explain',
            prompt: q('Ở hội chợ, một quầy xin quét vân tay con để tặng quà. Con nói gì, làm gì?', 'At a fair, a stall offers a gift for scanning your fingerprint. What do you say and do?'),
            figure: { svg: figA3, alt: q('Một hộp quà.', 'A gift box.') },
            points: [
              q('Chưa cho quét; nói phải hỏi ba mẹ trước.', 'Do not scan; say you must ask your parents first.'),
              q('Lí do: vân tay không đổi được, lộ là lộ luôn.', 'Why: a fingerprint cannot be changed; once leaked, it stays leaked.'),
              q('Hỏi lại: lấy để làm gì, lưu ở đâu, bao giờ xoá.', 'Ask back: what is it for, where is it kept, when is it deleted?')
            ],
            model: q('Con nói: “Con cảm ơn, con phải hỏi ba mẹ đã.” Mật khẩu lộ thì đổi, còn vân tay thì con chỉ có mười cái cho cả đời. Con hỏi họ lấy vân tay làm gì, lưu ở đâu, khi nào xoá. Không trả lời rõ thì con bỏ qua món quà và kể ba mẹ nghe.', 'I say, “Thank you, I need to ask my parents.” A leaked password can be changed, but I have just ten prints for life. I ask what it is for, where it is kept and when it is deleted. If the answer is vague, I skip the gift and tell my parents.'),
            explain: q('Khuôn mặt và giọng nói cũng vậy. Đó là dữ liệu của cơ thể con.', 'Your face and voice are the same. They are data from your body.')
          }
        ],
        mission: q('Tô thật đậm một mảng bút chì trên giấy. Lăn ngón tay lên đó, dán băng keo trong lên ngón, gỡ ra rồi dán vào giấy trắng. Đoán trước: phần đen là gờ hay rãnh? Xong nhớ rửa tay và cất miếng dán.', 'Shade a dark pencil patch on paper. Roll a finger on it, press clear tape on the finger, peel it off and stick it on white paper. Guess first: is the dark part ridge or valley? Then wash your hands and put the tape away safely.')
      },
      review: {
        cards: [
          { id: 'p11fp-r1', front: q('Da đóng vai gì trong cảm biến?', 'What role does skin play?'), back: q('Bản thứ hai của tụ điện.', 'The second plate of a capacitor.') },
          { id: 'p11fp-r2', front: q('Gờ hay rãnh có điện dung lớn hơn?', 'Which reads higher, ridge or valley?'), back: q('Gờ, vì nằm gần hơn.', 'The ridge, as it is nearer.') },
          { id: 'p11fp-r3', front: q('Vì sao tay ướt khó nhận?', 'Why are wet hands hard to read?'), back: q('Nước lấp đầy các rãnh.', 'Water fills the valleys.') },
          { id: 'p11fp-r4', front: q('Vì sao phải chạm nhiều lần khi cài?', 'Why touch many times to enrol?'), back: q('Mỗi lần chỉ thấy một mảnh.', 'Each touch shows one piece.') },
          { id: 'p11fp-r5', front: q('Vân tay khác mật khẩu ở đâu?', 'How does a print differ from a password?'), back: q('Lộ rồi không đổi được.', 'Once leaked it cannot be changed.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
