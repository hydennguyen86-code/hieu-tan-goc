/* Lesson: p12-leidenfrost — Hiệu ứng Leidenfrost: hoá hơi, nệm khí, dẫn nhiệt (Vật lí 12, vật lí nhiệt, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-leidenfrost/hot-plate'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WA = '#7dd3fc', HOT = '#f87171', WM = '#fdba74', ST = '#cbd5e1';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flat(x, y, w, h) { return '<path d="M' + (x - w) + ',' + y + ' Q' + (x - w * 0.7) + ',' + (y - h) + ' ' + x + ',' + (y - h) + ' Q' + (x + w * 0.7) + ',' + (y - h) + ' ' + (x + w) + ',' + y + ' Z" fill="' + WA + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function plate(x, y, w, c) { return rect(x, y, w, 11, c, 3); }
  function puff(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 7) + ' ' + x + ',' + (y - 13) + ' Q' + (x + 6) + ',' + (y - 20) + ' ' + x + ',' + (y - 26), c || GY, 4); }
  function cushion(x, y, w) { return path('M' + x + ',' + y + ' H' + (x + w * 0.22) + ' M' + (x + w * 0.38) + ',' + y + ' H' + (x + w * 0.62) + ' M' + (x + w * 0.78) + ',' + y + ' H' + (x + w), GY, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(oval(80, 72, 13, 11, WA) + plate(58, 87, 44, WM) + oval(138, 72, 13, 11, WA) + plate(116, 87, 44, RD) + sep(176) + ques(288, 84), 126);

  /* learning part 1 */
  var figTouch = centred(flat(98, 82, 24, 18) + plate(60, 84, 76, WM) + puff(84, 58) + puff(98, 58) + puff(112, 58), 102);
  var figFilm = centred(oval(98, 56, 24, 17, WA) + cushion(70, 80, 56) + plate(60, 88, 76, HOT), 102);
  var figThin = centred(oval(98, 48, 28, 16, WA) + plate(60, 88, 76, HOT) + path('M98,82 V71 M92,77 L98,71 L104,77 M76,82 V71 M70,77 L76,71 L82,77 M120,82 V71 M114,77 L120,71 L126,77', GN, 3), 102);

  /* learning part 2 */
  var figSlow = centred(oval(98, 48, 26, 15, WA) + cushion(70, 74, 56) + plate(60, 90, 76, HOT) + path('M144,92 V60 M137,67 L144,60 L151,67', RD, 3) + path('M136,48 H152', INK, 4), 94);
  var figGlide = centred(oval(88, 60, 20, 15, WA) + plate(60, 88, 96, HOT) + path('M118,60 H148 M139,51 L148,60 L139,69', BL, 4), 92);
  var figPoint = centred(path('M62,32 V92 H150', INK, 3) + path('M66,44 Q76,84 94,86 L102,86 L108,48 Q124,52 146,64', RD, 4), 94);

  /* learning part 3 */
  var figCold = centred(oval(98, 62, 22, 15, '#e0f2fe') + plate(56, 88, 86, '#d6d3d1') + puff(80, 44) + puff(98, 44) + puff(116, 44), 101);
  var figTube = centred(rect(60, 38, 88, 9, HOT) + rect(60, 83, 88, 9, HOT) + cushion(62, 54, 84) + cushion(62, 76, 84) + path('M70,65 H136 M129,60 L136,65 L129,70', BL, 4), 96);

  /* questions */
  var figC1 = card(oval(104, 58, 22, 16, WA) + plate(76, 88, 58, HOT) + rect(56, 50, 14, 24, '#fde047') + sep(152) + ques(276, 84), 126);
  var figC2 = card(rect(60, 58, 76, 36, WA, 4) + path('M98,30 V80', RD, 9) + sep(154) + ques(277, 84), 126);
  var figP1 = card('<path d="M72,28 H92 V66 Q92,77 82,77 Q72,77 72,66 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + plate(56, 87, 72, HOT) + sep(146) + ques(273, 84), 126);
  var figP2 = card(path('M58,92 L80,74 V92 L102,74 V92 L124,74 V92 L146,74 V92 Z', INK, 3) + oval(102, 52, 17, 13, WA) + sep(164) + ques(282, 84), 126);
  var figP3 = card(oval(74, 74, 9, 9, WA) + oval(124, 73, 27, 10, WA) + plate(58, 87, 100, HOT) + sep(174) + ques(287, 84), 126);
  var figP4 = card(oval(98, 62, 17, 14, WA) + path('M98,40 V26 M91,33 L98,26 L105,33 M76,46 L66,36 M120,46 L130,36', GY, 4) + sep(150) + ques(275, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<circle cx="98" cy="66" r="25" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M98,66 V50 M98,66 L109,72', INK, 4) + path('M98,40 V32', INK, 5) + sep(150) + ques(275, 84), 126);
  var figA1 = card('<path d="M60,60 H128 L120,90 H68 Z" fill="' + ST + '" stroke="' + INK + '" stroke-width="3"/>' + rect(66, 62, 56, 9, '#fde047', 2) + path('M130,66 H150', INK, 6) + puff(78, 52) + puff(94, 52) + puff(110, 52) + sep(170) + ques(285, 84), 126);
  var figA2 = card(oval(102, 60, 26, 9, RD) + path('M62,92 H144', INK, 5) + path('M76,86 V76 M94,86 V76 M112,86 V76 M130,86 V76', BL, 3) + sep(164) + ques(282, 84), 126);
  var figA3 = card('<path d="M72,56 H120 L112,94 H80 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>' + puff(82, 48) + puff(96, 48) + puff(110, 48) + sep(148) + ques(274, 84), 126);
  var figSummary = centred(oval(98, 56, 24, 17, WA) + cushion(70, 80, 56) + plate(60, 88, 76, HOT), 102);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-leidenfrost',
    version: 1,
    minutes: 45,
    summary: q('Trên mặt rất nóng, đáy giọt nước hoá hơi ngay và tạo nệm khí. Nệm dẫn nhiệt kém nên giọt nổi, trượt và lâu cạn hơn.', 'On a very hot surface a drop’s underside turns to steam and forms a cushion. It conducts heat poorly, so the drop floats, glides and lasts longer.'),
    terms: [q('hiệu ứng Leidenfrost', 'Leidenfrost effect'), q('lớp hơi', 'vapour film'), q('hoá hơi', 'vaporise'), q('dẫn nhiệt kém', 'poor conductor of heat')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khai Sáng Tri Thức', verified: '2026-12-27', title: q('Nghịch lí của giọt nước trên chảo nóng', 'The puzzle of a drop on a hot pan (Vietnamese)'), url: 'https://www.youtube.com/watch?v=RV5iXezIKfU' },
      { kind: 'video', lang: 'en', source: 'Physics Girl', verified: '2026-12-27', title: q('Nước bay lơ lửng: hiệu ứng Leidenfrost (tiếng Anh)', 'Water levitates: the Leidenfrost effect'), url: 'https://www.youtube.com/watch?v=RPFD2QfxdDA' }
    ],
    steps: {
      hook: {
        scenario: q('Hai chảo thép khô, một cái 130 °C, một cái 250 °C. Nhỏ vào mỗi chảo một giọt nước bằng nhau.', 'Two dry steel pans, one at 130 °C and one at 250 °C. An equal drop of water falls on each.'),
        prompt: q('Giọt nào cạn trước?', 'Which drop is gone first?'),
        figure: { svg: figHook, alt: q('Hai giọt nước trên hai chảo.', 'Two drops on two pans.') },
        options: [
          { text: q('Giọt ở chảo 250 °C', 'The one at 250 °C') },
          { text: q('Hai giọt cạn cùng lúc', 'Both at the same time') },
          { text: q('Giọt ở chảo 130 °C', 'The one at 130 °C') }
        ],
        answer: 2,
        reveal: q('Giọt ở chảo 130 °C cạn trước, chỉ vài giây. Ở chảo 250 °C, đáy giọt hoá hơi ngay, làm thành tấm nệm nâng nó lên. Nệm dẫn nhiệt kém nên giọt kia lăn chơi có khi cả phút.', 'The drop at 130 °C goes first, within seconds. At 250 °C the underside turns to steam at once and makes a cushion that lifts the drop. The cushion conducts heat poorly, so that drop may roll about for a minute.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-leidenfrost/hot-plate',
        tasks: [
          { id: 'p12lf-t1', auto: true, text: q('Mở Giọt nước làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the drop does. Get 4 cases right on the first guess.') },
          { id: 'p12lf-t2', auto: true, text: q('Mở Có lớp hơi không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is there a steam film. Get 4 cases right on the first guess.') },
          { id: 'p12lf-t3', auto: false, text: q('Tìm ba món dùng lớp khí để ngăn nhiệt: áo phao, hộp xốp, ly hai lớp. Lớp khí nằm ở đâu trong món đó? Kể rồi đánh dấu.', 'Find three things that use a layer of gas to block heat: a puffer jacket, a foam box, a double-walled cup. Where is the gas in each? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hơi làm cái nệm', 'A cushion of steam'), items: [
              { svg: figTouch, alt: q('Giọt nước sôi trên chảo vừa nóng.', 'A drop boiling on a fairly hot pan.'), text: q('Chảo **vừa nóng**: giọt nước **chạm thẳng** vào chảo. Nhiệt vào ào ạt, nước **sôi xèo** rồi cạn.', 'On a **fairly hot** pan the drop **touches** the metal. Heat rushes in and it **sizzles** away.') },
              { svg: figFilm, alt: q('Giọt nước nằm trên lớp hơi.', 'A drop resting on steam.'), text: q('Chảo **thật nóng**: đáy giọt **hoá hơi ngay**. Hơi chưa kịp thoát đã dồn thành một **lớp nệm**.', 'On a **very hot** pan the underside **flashes to steam**. Before it can escape it forms a **cushion**.') },
              { svg: figThin, alt: q('Hơi đẩy giọt nước lên.', 'Steam pushing a drop up.'), text: q('Nệm chỉ dày cỡ **0,1 mm**, mà áp suất của nó đủ **nâng** cả giọt nước.', 'The cushion is just about **0.1 mm** thick, yet its pressure **lifts** the whole drop.') }
          ] },
          { type: 'check', question: mc('p12lf-c1', 'predict',
            q('Giọt nước đang lăn trên tấm thép rất nóng. Đặt đèn một bên, đứng bên kia nhìn ngang sát mặt thép. Con thấy gì?', 'A drop rolls on a very hot steel plate. Put a lamp on one side and look level with the plate from the other. What do you see?'),
            [
              [q('Giọt dính chặt vào thép', 'The drop pressed onto the steel'), q('Nếu dính chặt, nó có lăn được không?', 'If it were pressed on, could it roll?')],
              [q('Một khe sáng mảnh dưới đáy giọt', 'A thin line of light under the drop'), q('Ánh sáng lọt qua chỗ không có nước.', 'Light passes where there is no water.'), true],
              [q('Không thấy gì vì nước trong suốt nên mắt người chẳng bao giờ nhìn ra được giọt nước nào cả', 'Nothing, because water is clear and so human eyes can never make out a drop of it at all'), q('Con có nhìn thấy hạt mưa trên kính không?', 'Can you see raindrops on a window?')],
              [q('Khói đen', 'Black smoke'), q('Có thứ gì đang cháy không?', 'Is anything burning?')]
            ],
            q('Người ta đã chụp ảnh như vậy để đo bề dày của khe. Mỏng cỡ một tờ giấy thôi.', 'People have photographed this to measure the gap. It is about as thin as a sheet of paper.'),
            { svg: figC1, alt: q('Đèn chiếu ngang giọt nước.', 'A lamp shining across a drop.') }) },
          { type: 'chain', title: q('Vì sao lâu cạn', 'Why it lasts'), items: [
              { svg: figSlow, alt: q('Nhiệt khó qua lớp hơi.', 'Heat struggling through steam.'), text: q('Hơi nước **dẫn nhiệt kém** hơn nước lỏng khoảng **25 lần**. Nhiệt lọt qua nệm chậm, nên giọt **lâu cạn**.', 'Steam **conducts heat** about **25 times** worse than liquid water. Heat crosses slowly, so the drop **lasts**.') },
              { svg: figGlide, alt: q('Giọt nước trượt ngang.', 'A drop sliding sideways.'), text: q('Không chạm chảo thì gần như **không ma sát**. Hơi thoát lệch một chút là giọt **chạy đi**.', 'With no contact there is almost **no friction**. A slight sideways puff sends the drop **gliding**.') },
              { svg: figPoint, alt: q('Đường thời gian tụt rồi vọt lên.', 'A lifetime curve that dips, then jumps.'), text: q('Nhiệt độ bắt đầu có nệm là **điểm Leidenfrost**. Với nước, chừng **150–230 °C**, tuỳ mặt chảo.', 'The temperature where the cushion starts is the **Leidenfrost point**: about **150–230 °C** for water, depending on the surface.') }
          ] },
          { type: 'check', question: mc('p12lf-c2', 'explain',
            q('Thợ rèn nhúng thanh thép đỏ vào nước rồi khuấy mạnh liên tục. Để làm gì?', 'A smith plunges red-hot steel into water and keeps stirring hard. What for?'),
            [
              [q('Cho đỡ mỏi tay', 'To rest the arm'), q('Đứng yên hay khuấy mạnh mỏi hơn?', 'Which is more tiring, still or stirring?')],
              [q('Cho nước ấm đều để tắm', 'To warm the water for a bath'), q('Thợ quan tâm nước hay thanh thép?', 'Does the smith care about the water or the steel?')],
              [q('Để gạt lớp hơi bọc quanh, cho nước chạm thép', 'To sweep off the steam coat so water meets steel'), q('Chạm được thì nhiệt mới thoát nhanh.', 'Contact lets the heat out fast.'), true],
              [q('Để thép hút thêm nước vào trong ruột, vì thép nào uống được nhiều nước hơn thì sẽ dẻo và nhẹ hơn', 'So the steel soaks water up into its core, as steel that drinks more water ends up softer and lighter'), q('Thép có thấm nước như miếng xốp không?', 'Does steel soak up water like a sponge?')]
            ],
            q('Nguội nhanh và đều thì thép mới cứng đều. Nhiều xưởng dùng dầu vì dầu sôi ở nhiệt độ cao hơn, nguội êm hơn.', 'Fast, even cooling gives evenly hard steel. Many workshops use oil, which boils hotter and cools more gently.'),
            { svg: figC2, alt: q('Thanh thép đỏ trong nước.', 'A red-hot bar in water.') }) },
          { type: 'chain', title: q('Ra khỏi căn bếp', 'Beyond the kitchen'), items: [
              { svg: figCold, alt: q('Nitơ lỏng trên sàn.', 'Liquid nitrogen on a floor.'), text: q('**Nitơ lỏng** sôi ở **−196 °C**. Với nó, **sàn nhà** cũng nóng như chảo, nên nó lăn tròn y hệt.', '**Liquid nitrogen** boils at **−196 °C**. To it a **floor** is a hot pan, so it rolls in the same way.') },
              { svg: figTube, alt: q('Hơi bọc thành ống lò.', 'Steam lining a boiler tube.'), text: q('Trong **lò hơi**, lớp nệm này đáng sợ: nước hết **làm mát** được ống, ống **quá nóng** và hỏng.', 'In a **boiler** this cushion is feared: water no longer **cools** the tube, which **overheats** and fails.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ nệm hơi phẳng đều. Thật ra đáy giọt hơi lõm lên, và lớp hơi mỏng nhất ở gần mép.', 'We draw a flat, even cushion. Really the underside curves up a little, and the film is thinnest near the rim.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất lỏng có chạm mặt nóng không, hay có khí chen vào giữa?', 'Ask: does the liquid touch the hot surface, or has gas slipped in between?') },
        keyPoints: [
          { svg: figFilm, alt: q('Nệm hơi.', 'A steam cushion.'), text: q('Đáy giọt hoá hơi, tạo nệm khí nâng nó lên.', 'The underside turns to steam and lifts the drop.') },
          { svg: figSlow, alt: q('Nhiệt vào chậm.', 'Heat enters slowly.'), text: q('Hơi dẫn nhiệt kém nên giọt lâu cạn.', 'Steam conducts poorly, so the drop lasts.') },
          { svg: figTube, alt: q('Có lúc nguy hiểm.', 'Sometimes a danger.'), text: q('Cần làm nguội nhanh thì phải phá lớp hơi.', 'To cool something fast, break the film.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã biết nhiệt hoá hơi riêng. Giọt nào cũng cần đủ phần nhiệt ấy, chỉ khác vào nhanh hay chậm.', 'You know specific latent heat. Every drop needs its full share; it just arrives fast or slowly.') },
          { lesson: 'p12-states', note: q('Con đã biết sôi và bay hơi. Ở đây hơi sinh ra nhanh tới mức nâng được cả giọt nước.', 'You know boiling and evaporation. Here steam forms so fast that it lifts the drop.') }
        ]
      },
      practice: {
        questions: [
          mc('p12lf-p1', 'find-error',
            q('Bạn nói: “Giọt nước còn lăn được trên chảo nóng. Vậy nhúng tay ướt rồi chạm chảo cũng chẳng sao.” Nhầm ở đâu?', 'A friend says, “A drop can roll on a hot pan, so a wet finger can touch it safely.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Ngón tay có nhẹ như giọt nước không?', 'Is a finger as light as a drop?')],
              [q('Phải nhúng nước đá mới được', 'It must be iced water'), q('Nước lạnh hơn có đổi được sức ấn không?', 'Does colder water change how hard you press?')],
              [q('Chỉ đúng với tay trái, vì tay trái ít làm việc nên da còn mềm và giữ được nhiều nước hơn tay phải', 'It works for the left hand alone, which does less work and so has softer skin that holds more water'), q('Da tay nào chịu nổi vài trăm độ?', 'Which hand can stand a few hundred degrees?')],
              [q('Ngón tay ấn xuống là ép vỡ lớp hơi, da phỏng ngay', 'A pressing finger crushes the steam layer and burns at once'), q('Lớp hơi chỉ đỡ nổi vật rất nhẹ.', 'The layer holds up very light things.'), true]
            ],
            q('Trên mạng có người biểu diễn trò này. Đừng bắt chước. Lỡ phỏng thì xả nước mát 20 phút.', 'Some people perform this trick online. Do not copy it. For a burn, run cool water for 20 minutes.'),
            { svg: figP1, alt: q('Ngón tay trên chảo nóng.', 'A finger above a hot pan.') }),
          mc('p12lf-p2', 'what-if',
            q('Khắc lên tấm thép nóng những rãnh răng cưa nghiêng cùng một phía. Giọt nước nổi trên đó sẽ thế nào?', 'Cut slanted saw-tooth grooves, all leaning one way, into a hot steel plate. What will a floating drop do?'),
            [
              [q('Đứng yên', 'Stay put'), q('Hơi thoát đều hai bên hay lệch?', 'Does steam leave evenly or to one side?')],
              [q('Vỡ thành hơi ngay', 'Turn to steam at once'), q('Rãnh có làm nệm hơi mất hẳn không?', 'Do grooves remove the cushion entirely?')],
              [q('Tự chạy về một phía, vì rãnh lái hơi sang một bên', 'Run one way by itself, as grooves steer the steam'), q('Hơi kéo giọt nước theo hướng nó thoát.', 'The steam drags the drop along with it.'), true],
              [q('Chui xuống rãnh rồi nằm luôn ở đó, vì nước bao giờ cũng tìm chỗ thấp nhất dù tấm thép có nóng tới đâu', 'Sink into a groove and stay there, as water always finds the lowest spot however hot the steel may be'), q('Cái gì đang đỡ giọt nước lên?', 'What is holding the drop up?')]
            ],
            q('Các nhà vật lí còn làm được mê cung cho giọt nước, thậm chí cho nó leo dốc.', 'Physicists have even built mazes for drops, and made them climb slopes.'),
            { svg: figP2, alt: q('Mặt thép răng cưa và giọt nước.', 'A saw-tooth plate and a drop.') }),
          mc('p12lf-p3', 'explain',
            q('Cùng lăn trên chảo, giọt bé tròn như viên bi, còn vũng lớn dẹt như đồng xu. Vì sao?', 'On the same pan small drops are round like marbles, but a big blob is flat like a coin. Why?'),
            [
              [q('Vũng lớn nguội hơn', 'The big one is colder'), q('Lạnh hay nóng có quyết định hình dạng không?', 'Does temperature decide the shape here?')],
              [q('Vũng lớn nặng, trọng lực thắng sức căng bề mặt', 'The big one is heavy: gravity beats surface tension'), q('Giọt bé thì sức căng thắng, nên nó tròn.', 'In a small drop tension wins, so it is round.'), true],
              [q('Giọt bé là nước tinh khiết', 'The small one is pure water'), q('Hai giọt có lấy từ cùng một ly không?', 'Did both come from one glass?')],
              [q('Vì chảo hút vũng lớn xuống mạnh hơn, kim loại nóng có sức hút nước giống như nam châm hút đinh sắt', 'Because the pan pulls harder on the big one; hot metal attracts water as a magnet attracts an iron nail'), q('Nếu bị hút, sao nó lại nổi lên?', 'If it were pulled down, why does it float?')]
            ],
            q('Mưa đọng trên lá sen cũng vậy: hạt nhỏ tròn xoe, vũng to thì bẹp xuống.', 'Rain on a lotus leaf does the same: small beads are round, big puddles sag.'),
            { svg: figP3, alt: q('Giọt bé tròn, giọt lớn dẹt.', 'A round small drop, a flat big one.') }),
          {
            id: 'p12lf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một giọt nước nặng 0,05 g đang sôi. Muốn 1 g nước sôi hoá hơi hết thì cần 2260 J. Giọt này cần bao nhiêu J?', 'A drop of 0.05 g is at boiling point. Turning 1 g of boiling water to steam takes 2260 J. How many J does the drop need?'),
            figure: { svg: figP4, alt: q('Giọt nước bốc hơi.', 'A drop turning to steam.') },
            answer: 113, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 45200, feedback: q('Con chia cho 0,05. Giọt bé hơn 1 g thì cần nhiều hay ít hơn?', 'You divided by 0.05. Should less than 1 g need more or less?') },
              { value: 1130, feedback: q('Con dời dấu phẩy thiếu một hàng.', 'Your decimal point is one place off.') }
            ],
            wrongFeedback: q('Giọt này bằng mấy phần của 1 g?', 'What part of 1 g is this drop?'),
            hint: q('Lấy 2260 nhân 0,05.', 'Multiply 2260 by 0.05.'),
            explain: q('Nhiệt lượng ấy lúc nào cũng vậy. Nệm hơi chỉ làm nó vào chậm hơn, nên giọt sống lâu hơn.', 'That amount never changes. The cushion just lets it in more slowly, so the drop lives longer.')
          },
          {
            id: 'p12lf-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc rơi xuống tới lúc trượt đi: xếp thứ tự.', 'From falling to gliding: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Giọt nước rơi tới tấm thép rất nóng', 'A drop reaches a very hot plate') },
              { text: q('Phần đáy giọt hoá hơi tức thì', 'The underside flashes into steam') },
              { text: q('Hơi dồn lại, đẩy giọt lên', 'Steam gathers and lifts the drop') },
              { text: q('Giọt trượt đi, cạn chậm', 'The drop glides off and lasts') }
            ],
            wrongFeedback: q('Phải có hơi rồi mới có nệm.', 'There must be steam before a cushion.'),
            hint: q('Rơi, hoá hơi, nâng, trượt.', 'Fall, flash, lift, glide.'),
            explain: q('Tất cả xảy ra trong một phần nhỏ của giây.', 'All of it takes a small part of a second.')
          },
          mc('p12lf-p6', 'compute',
            q('Trên chảo vừa nóng, giọt nước cạn sau 6 giây. Trên chảo thật nóng, nó trụ lâu gấp 14 lần. Trụ được bao lâu?', 'On a fairly hot pan a drop is gone in 6 seconds. On a very hot one it lasts 14 times as long. How long is that?'),
            [
              [q('84 giây', '84 seconds'), q('6 nhân 14.', '6 times 14.'), true],
              [q('20 giây', '20 seconds'), q('Con cộng. Gấp nhiều lần thì làm phép gì?', 'You added. What does “times as long” ask for?')],
              [q('8 giây', '8 seconds'), q('Con trừ. Vậy lâu hơn có 2 giây thôi sao?', 'You subtracted. Is it just 2 seconds longer?')],
              [q('24 giây', '24 seconds'), q('Con mới nhân 6 với 4, còn hàng chục đâu?', 'You did 6 times 4. Where are the tens?')]
            ],
            q('Gần một phút rưỡi. Leidenfrost, một bác sĩ người Đức, đã đếm giờ như thế trên chiếc thìa sắt nung đỏ từ thế kỉ 18.', 'Nearly a minute and a half. Leidenfrost, a German doctor, timed drops this way on a red-hot iron spoon in the 18th century.'),
            { svg: figP6, alt: q('Đồng hồ bấm giờ.', 'A stopwatch.') })
        ]
      },
      apply: {
        intro: q('Chảo dầu bốc khói, bàn khúc côn cầu, và ly kem mù mịt.', 'A smoking pan, an air-hockey table, and a misty ice cream.'),
        questions: [
          mc('p12lf-a1', 'real-world',
            q('Chảo dầu đang bốc khói. Bạn con định vẩy nước vào “coi giọt nước nhảy múa”. Con làm gì?', 'A pan of oil is smoking. Your friend wants to flick water in “to see the drops dance”. What do you do?'),
            [
              [q('Cản lại, gọi người lớn tắt bếp: nước vào dầu nóng là dầu văng', 'Stop them and get an adult to turn it off: water makes hot oil spit'), q('Nước chìm xuống dầu rồi bùng thành hơi.', 'Water sinks in oil, then bursts into steam.'), true],
              [q('Cho vẩy, nhưng cả hai cầm nắp vung che trước mặt, vì đã che mặt thì dầu có văng cũng chẳng trúng ai', 'Let them, but both hold a lid in front of your faces, as spitting oil hits no one once faces are covered'), q('Còn tay, chân và em bé đứng gần thì sao?', 'What about hands, legs and a toddler nearby?')],
              [q('Vẩy ít thôi', 'Just a little water'), q('Vài giọt có đủ làm dầu văng không?', 'Can a few drops make oil spit?')],
              [q('Đổ cả ly cho nguội', 'Pour in a glassful to cool it'), q('Nhiều nước hơn thì hơi nhiều hay ít?', 'Does more water mean more or less steam?')]
            ],
            q('Dầu đã bén lửa thì không tạt nước. Người lớn tắt bếp, đậy nắp kín. Lửa lan thì ra ngoài, gọi 114.', 'If oil catches fire, never throw water. An adult turns off the heat and covers it with a lid. If it spreads, get out and call 114.'),
            { svg: figA1, alt: q('Chảo dầu bốc khói.', 'A smoking pan of oil.') }),
          mc('p12lf-a2', 'connect',
            q('Bàn khúc côn cầu ở khu trò chơi có nhiều lỗ thổi gió. Đẩy nhẹ, đĩa nhựa trượt vèo. Giống điều gì trong bài?', 'An air-hockey table blows air through tiny holes. One nudge and the puck flies. What in the lesson is this like?'),
            [
              [q('Nước chạm chảo ấm, sôi xèo xèo', 'Water sizzling on a warm pan'), q('Đĩa nhựa có dính vào mặt bàn không?', 'Does the puck stick to the table?')],
              [q('Thép cứng lên khi nguội nhanh', 'Steel hardening as it cools fast'), q('Đĩa nhựa có thay đổi độ cứng không?', 'Does the puck get harder?')],
              [q('Mặt bàn trưa hè làm khô nước', 'A summer table drying a puddle'), q('Có thứ gì đang bay hơi không?', 'Is anything evaporating?')],
              [q('Có chất khí chen vào giữa nên hai mặt không cọ nhau', 'Gas slips in between, so the two faces never rub'), q('Bỏ được chỗ cọ xát là trượt rất xa.', 'No rubbing means a long slide.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bàn cần quạt thổi, cúp điện là hết. Giọt nước tự làm ra khí cho mình.', 'The picture breaks at one point: the table needs a fan. The drop makes its own gas.'),
            { svg: figA2, alt: q('Đĩa nhựa trên lớp gió.', 'A puck on a layer of air.') }),
          {
            id: 'p12lf-a3', type: 'open', kind: 'explain',
            prompt: q('Quán làm kem bằng nitơ lỏng. Ly của em con vừa bưng ra, đáy còn chất lỏng sủi bọt, khói mù mịt. Em định húp liền. Con nói gì?', 'A shop makes ice cream with liquid nitrogen. Your sibling’s cup has just come, with fizzing liquid at the bottom and thick mist. They want to gulp it. What do you say?'),
            figure: { svg: figA3, alt: q('Ly kem bốc khói.', 'A misty cup of ice cream.') },
            points: [
              q('Nói đó là gì: nitơ lỏng còn sót, lạnh khoảng −196 °C.', 'Say what it is: leftover liquid nitrogen, about −196 °C.'),
              q('Nêu nguy hiểm: nuốt vào nó thành rất nhiều khí, có thể làm rách dạ dày.', 'Name the danger: swallowed, it makes a lot of gas and may tear the stomach.'),
              q('Nói cách làm: đặt xuống, gọi nhân viên, đổi món khác; lỡ nuốt thì gọi 115.', 'Say what to do: put it down, call staff, pick another treat; if swallowed, call 115.')
            ],
            model: q('Khoan em! Cái đang sủi dưới đáy là nitơ lỏng, lạnh âm 196 độ lận. Nuốt vô bụng là nó phình thành cả đống khí, rách dạ dày như chơi. Để xuống bàn, đừng thọc tay. Mình kêu cô chú quán tới coi, rồi đổi cây kem thường ăn cho chắc. Lỡ nuốt là phải gọi 115 liền.', 'Wait! The stuff fizzing at the bottom is liquid nitrogen, at minus 196 degrees. In your tummy it swells into loads of gas and can tear the stomach. Put it down and keep your fingers out. We call the staff over and swap it for an ordinary ice cream. If anyone swallows it, we call 115 at once.'),
            explain: q('Lăn được trên da một thoáng không có nghĩa là nuốt được. Ngay cả khi hết khói, món ấy vẫn có thể lạnh tới mức làm phỏng miệng.', 'Rolling off skin for an instant does not make it safe to swallow. Even after the mist is gone, the food may be cold enough to burn the mouth.')
          }
        ],
        mission: q('Nhờ người lớn đun chảo inox khô, không dầu, không phải loại chống dính. Cứ một lúc họ nhỏ một giọt nước, con đứng xa một sải tay và bấm giờ. Đoán trước: giọt nào sống lâu nhất?', 'Ask an adult to heat a dry steel pan, with no oil and not a non-stick one. Now and then they add one drop while you stand an arm’s length away and time it. Guess first: which drop lasts longest?')
      },
      review: {
        cards: [
          { id: 'p12lf-r1', front: q('Cái gì nâng giọt nước lên?', 'What lifts the drop?'), back: q('Nệm hơi do chính nó sinh ra.', 'A cushion of its own steam.') },
          { id: 'p12lf-r2', front: q('Vì sao giọt lâu cạn?', 'Why does it last?'), back: q('Hơi dẫn nhiệt kém.', 'Steam conducts heat poorly.') },
          { id: 'p12lf-r3', front: q('Điểm Leidenfrost là gì?', 'What is the Leidenfrost point?'), back: q('Nhiệt độ bắt đầu có nệm hơi.', 'The temperature where the cushion starts.') },
          { id: 'p12lf-r4', front: q('Vì sao phải khuấy thép đỏ trong nước?', 'Why stir red-hot steel in water?'), back: q('Để phá lớp hơi, thép nguội nhanh.', 'To break the film so it cools fast.') },
          { id: 'p12lf-r5', front: q('Có nên vẩy nước vào dầu nóng?', 'Should you flick water into hot oil?'), back: q('Không bao giờ: dầu văng, gây phỏng.', 'Never: the oil spits and burns.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
