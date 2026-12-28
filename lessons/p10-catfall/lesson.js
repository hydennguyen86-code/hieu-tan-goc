/* Lesson: p10-catfall — Mèo rơi lật người: bảo toàn momen động lượng, co chân dễ xoay (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-catfall/flip-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', FU = '#fdba74', SY = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* side view of a cat; f = 1 legs down, f = -1 legs up */
  function cat(x, y, f) {
    return path('M' + (x - 26) + ',' + y + ' Q' + (x - 44) + ',' + (y - 4 * f) + ' ' + (x - 42) + ',' + (y - 22 * f), INK, 5) +
      path('M' + (x - 18) + ',' + (y + 6 * f) + ' V' + (y + 28 * f) + ' M' + (x - 8) + ',' + (y + 6 * f) + ' V' + (y + 28 * f) + ' M' + (x + 10) + ',' + (y + 6 * f) + ' V' + (y + 28 * f) + ' M' + (x + 20) + ',' + (y + 6 * f) + ' V' + (y + 28 * f), INK, 5) +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="28" ry="12" fill="' + FU + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (x + 24) + ',' + (y - 8 * f) + ' L' + (x + 26) + ',' + (y - 24 * f) + ' L' + (x + 33) + ',' + (y - 17 * f) + ' H' + (x + 39) + ' L' + (x + 46) + ',' + (y - 24 * f) + ' L' + (x + 48) + ',' + (y - 6 * f) + ' Q' + (x + 36) + ',' + (y + 10 * f) + ' ' + (x + 24) + ',' + (y - 8 * f) + ' Z" fill="' + FU + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  function halves(a, b) { return rect(60, 50, 40, 28, FU, 9) + rect(108, 50, 40, 28, SY, 9) + (a ? path('M64,40 Q80,18 96,40 M86,38 L97,42 L99,30', RD, 4) : '') + (b ? path('M144,88 Q128,110 112,88 M122,90 L111,86 L109,98', BL, 4) : ''); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cat(100, 62, -1) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFall = centred(cat(98, 46, -1) + path('M104,72 V104 M96,95 L104,106 L112,95', RD, 5), 100);
  var figZero = centred(halves(1, 1), 96);
  var figTuck = centred(path('M62,40 H146', INK, 6) + ball(66, 40, 10, RD) + ball(142, 40, 10, RD) + path('M88,90 H120', INK, 6) + ball(90, 90, 10, GN) + ball(118, 90, 10, GN), 96);

  /* learning part 2 */
  var figEar = centred('<path d="M84,64 Q76,22 108,22 Q140,24 134,54 Q130,70 120,78 Q114,104 98,102 Q86,98 88,84" fill="' + FU + '" stroke="' + INK + '" stroke-width="4"/>' + path('M98,58 Q96,40 110,40 Q122,42 118,56', INK, 3.5) + ball(108, 58, 6, SY), 91);
  var figFront = centred(rect(108, 50, 40, 28, FU, 9) + rect(60, 50, 40, 28, SY, 9) + path('M70,78 V104 M88,78 V104', INK, 5) + path('M118,78 V86 M136,78 V86', INK, 5) + path('M110,40 Q128,12 146,40 M136,37 L147,42 L149,29', RD, 5) + path('M88,42 Q80,34 72,42', BL, 3), 95);
  var figBack = centred(rect(108, 50, 40, 28, FU, 9) + rect(60, 50, 40, 28, SY, 9) + path('M118,78 V104 M136,78 V104', INK, 5) + path('M70,78 V86 M88,78 V86', INK, 5) + path('M62,40 Q80,12 98,40 M88,37 L99,42 L101,29', RD, 5) + path('M136,42 Q128,34 120,42', BL, 3), 96);

  /* learning part 3 */
  var figLand = centred(cat(98, 72, 1) + path('M56,103 H152', GN, 5), 96);
  var figNet = centred(rect(58, 22, 92, 82, '#ffffff', 2) + path('M74,22 V104 M90,22 V104 M106,22 V104 M122,22 V104 M138,22 V104 M58,38 H150 M58,54 H150 M58,70 H150 M58,86 H150', GY, 2), 96);

  /* questions */
  var figC1 = card(ball(104, 26, 11, FU) + rect(90, 40, 28, 26, SY, 6) + rect(80, 70, 48, 9, GY, 4) + path('M104,80 V96 M84,104 L104,96 L124,104', INK, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(84, 46, 40, 32, FU, 10) + path('M94,78 V86 M114,78 V86', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M64,100 Q60,56 92,48 Q124,42 124,68 Q122,82 108,78', INK, 11) + path('M64,100 Q60,56 92,48 Q124,42 124,68 Q122,82 108,78', FU, 6) + sep(172) + ques(286, 84), 126);
  var figP2 = card(cat(98, 66, -1) + path('M66,20 Q104,4 142,20 M132,12 L143,21 L130,25', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(66, 74, 76, 12, '#d6a26a', 3) + path('M74,88 V104 M134,88 V104', INK, 6) + cat(98, 42, 1) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(76, 32, 9, FU) + path('M76,46 V92 M69,83 L76,94 L83,83', RD, 4) + ball(128, 66, 20, '#ffffff') + path('M128,54 V66 H138 M128,40 V46', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(halves(0, 0) + sep(172) + ques(286, 84), 126);
  var figA1 = card(path('M56,84 H152 M66,84 V106 M86,84 V106 M106,84 V106 M126,84 V106 M146,84 V106', INK, 5) + cat(98, 52, 1) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(60, 68, 56, 14, GY, 3) + ball(72, 92, 8, INK) + ball(104, 92, 8, INK) + ball(86, 34, 10, FU) + path('M86,46 V66 M88,52 L108,48', INK, 5) + rect(130, 38, 20, 24, OR, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(78, 18, 52, 92, INK, 8) + rect(84, 28, 40, 66, '#ffffff', 2) + '<path d="M97,46 V76 L116,61 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = centred(halves(1, 1), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-catfall',
    version: 1,
    minutes: 45,
    summary: q('Mèo rơi không có gì để đẩy vào. Nó gập người, co chân nửa này, duỗi chân nửa kia, xoay từng nửa. Tổng lượng quay luôn bằng không.', 'A falling cat has nothing to push on. It bends, tucks one half, stretches the other and turns each in turn. Total turning stays zero.'),
    terms: [q('momen động lượng', 'angular momentum'), q('bảo toàn', 'conservation'), q('trục xoay', 'axis of rotation'), q('phản xạ lật người', 'righting reflex')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bon Hỏi Ngố', verified: '2026-12-27', title: q('Vì sao mèo luôn tiếp đất bằng chân?', 'Why do cats always land on their feet? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=1uO_0HR0d6g' },
      { kind: 'video', lang: 'en', source: 'Vox', verified: '2026-12-27', title: q('Vì sao mèo luôn đáp bằng chân (tiếng Anh)', 'Why a cat always lands on its feet'), url: 'https://www.youtube.com/watch?v=Xs87FijgVaA' }
    ],
    steps: {
      hook: {
        scenario: q('Con mèo nhà Lan ngủ quên trên kệ, trượt xuống, lưng đi trước. Lan chưa kịp la thì nó đã đứng trên bốn chân, mặt tỉnh bơ.', 'Lan’s cat dozes off on a shelf and slips, back first. Before Lan can shout, it is standing on four paws as if nothing happened.'),
        prompt: q('Giữa không trung chẳng có gì để đạp, mèo xoay bằng cách nào?', 'With nothing to push on in mid-air, how does a cat turn?'),
        figure: { svg: figHook, alt: q('Một con mèo rơi ngửa.', 'A cat falling on its back.') },
        options: [
          { text: q('Đạp vào không khí', 'Kicking the air') },
          { text: q('Quạt đuôi thật nhanh', 'Whirling its tail') },
          { text: q('Xoay từng nửa thân', 'Turning half its body at a time') }
        ],
        answer: 2,
        reveal: q('Mèo gập người lại để hai nửa xoay riêng. Nó co chân trước, duỗi chân sau: nửa trước quay nhiều, nửa sau quay ngược chút ít. Rồi nó làm ngược lại. Cộng hết thì lượng quay vẫn bằng không, đúng luật vật lí, mà cả con mèo đã úp xuống.', 'The cat bends so its halves can turn separately. Front legs in, back legs out: the front turns a lot, the back turns against it a little. Then it swaps. Add it up and total turning is still zero, as physics demands, yet the whole cat now faces down.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-catfall/flip-lab',
        tasks: [
          { id: 'p10cf-t1', auto: true, text: q('Mở Dễ xoay hay khó xoay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard to turn. Get 4 cases right on the first guess.') },
          { id: 'p10cf-t2', auto: true, text: q('Mở Xoay bằng cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it turn. Get 4 cases right on the first guess.') },
          { id: 'p10cf-t3', auto: false, text: q('Cầm hai chai nước nhỏ, đứng yên và vặn người qua lại: một lần dang tay, một lần khép tay. Lần nào nặng hơn? Kể rồi đánh dấu.', 'Hold two small water bottles and twist from side to side: once with arms out, once with arms in. Which feels heavier? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Luật chơi giữa không trung', 'The rules in mid-air'), items: [
              { svg: figFall, alt: q('Mèo rơi, trọng lực kéo xuống.', 'A cat falling, pulled by gravity.'), text: q('**Trọng lực** kéo cả con mèo **đi xuống**. Nó **không làm mèo xoay**.', '**Gravity** pulls the whole cat **down**. It does **not make the cat turn**.') },
              { svg: figZero, alt: q('Hai nửa xoay ngược nhau.', 'Two halves turning opposite ways.'), text: q('Không có gì đẩy thì **tổng lượng quay** giữ nguyên. Đầu là **không** thì sau vẫn **không**.', 'With nothing pushing, **total turning** is kept. Start at **zero** and it stays **zero**.') },
              { svg: figTuck, alt: q('Vật dang rộng và vật co gọn.', 'A spread-out shape and a compact one.'), text: q('**Dang ra** thì khó xoay. **Co gọn** thì dễ xoay. Khối lượng không đổi, chỉ đổi **chỗ nằm**.', '**Spread out** is hard to turn. **Tucked in** is easy. The mass is the same; just its **place** changes.') }
          ] },
          { type: 'check', question: mc('p10cf-c1', 'predict',
            q('Ngồi trên ghế xoay đang đứng yên, nhấc chân khỏi sàn, vặn mạnh thân trên sang trái. Phần ghế và chân con sẽ sao?', 'Sit on a still swivel chair, lift your feet, and twist your upper body hard to the left. What do the seat and your legs do?'),
            [
              [q('Đứng yên', 'They stay still'), q('Nếu vậy tổng lượng quay có còn bằng không?', 'Would the total turning still be zero?')],
              [q('Quay sang phải', 'They turn to the right'), q('Phần trên quay bên này, phần dưới quay bên kia.', 'The top goes one way and the bottom the other.'), true],
              [q('Cũng quay sang trái', 'They turn left as well'), q('Ai đẩy cả hai phần cùng một phía?', 'What pushed both parts the same way?')],
              [q('Bay lên khỏi mặt đất rồi đậu xuống ngay trên nóc tủ, làm con mèo đang nằm trên đó phải dọn đi chỗ khác', 'They lift off and land on top of the wardrobe, so the cat lying there has to move somewhere else'), q('Có lực nào nâng cái ghế lên không?', 'Does any force lift the chair?')]
            ],
            q('Trục ghế trơn nên gần như không có gì để đẩy vào. Hai phần chỉ còn cách đẩy lẫn nhau.', 'The chair’s bearing is slippery, so there is almost nothing to push on. The two parts can just push each other.'),
            { svg: figC1, alt: q('Người ngồi trên ghế xoay.', 'A person on a swivel chair.') }) },
          { type: 'chain', title: q('Ba bước của mèo', 'The cat’s three steps'), items: [
              { svg: figEar, alt: q('Tai có bộ phận thăng bằng.', 'An ear with its balance organ.'), text: q('**Tai trong** báo cho não biết đâu là **phía dưới**. Mèo **gập bụng** lại.', 'The **inner ear** tells the brain which way is **down**. The cat **bends** its belly.') },
              { svg: figFront, alt: q('Nửa trước quay nhiều.', 'The front half turning a lot.'), text: q('**Co chân trước, duỗi chân sau**: nửa trước quay **nhiều**, nửa sau quay ngược **chút ít**.', '**Front legs in, back legs out**: the front turns **a lot**, the back turns against it **a little**.') },
              { svg: figBack, alt: q('Nửa sau quay theo.', 'The back half following.'), text: q('Rồi **đổi vai**: duỗi chân trước, co chân sau. Nửa sau quay theo cho **thẳng hàng**.', 'Then it **swaps**: front legs out, back legs in. The back half turns **into line**.') }
          ] },
          { type: 'check', question: mc('p10cf-c2', 'explain',
            q('Lúc xoay nửa trước, mèo co chân trước lại mà vẫn duỗi chân sau. Vì sao phải làm khác nhau?', 'When it turns its front half, a cat tucks the front legs but keeps the back legs stretched. Why treat them differently?'),
            [
              [q('Chân trước bị lạnh', 'The front paws are cold'), q('Lạnh thì có giúp nó lật người không?', 'Would cold help it flip?')],
              [q('Để đếm cho dễ', 'To make counting easier'), q('Mèo có đếm chân mình không?', 'Do cats count legs?')],
              [q('Để nửa trước quay được nhiều, còn nửa sau chỉ quay ngược chút xíu', 'So the front turns a lot while the back turns against it just a little'), q('Hai nửa giống nhau thì quay ngược bằng nhau, hoà vốn.', 'Equal halves would cancel out exactly.'), true],
              [q('Vì chân trước đang bận che mắt cho đỡ sợ độ cao, còn chân sau thì thích hóng gió mát nên cứ thò ra ngoài', 'The front paws are busy covering its eyes from the height, while the back ones enjoy the breeze and stick out'), q('Mèo có che mắt khi rơi không?', 'Do cats cover their eyes when falling?')]
            ],
            q('Xong nửa trước, mèo đổi vai: duỗi chân trước, co chân sau, xoay nốt nửa còn lại.', 'Then it swaps roles: front legs out, back legs in, and turns the other half.'),
            { svg: figC2, alt: q('Nửa trước của mèo với chân co.', 'The front half of a cat with tucked legs.') }) },
          { type: 'chain', title: q('Lúc chạm đất', 'Touching down'), items: [
              { svg: figLand, alt: q('Mèo đứng trên bốn chân.', 'A cat on four paws.'), text: q('Chân **gập lại** khi chạm đất. Cú dừng **kéo dài** hơn nên **lực nhỏ** hơn.', 'The legs **fold** on landing. A **longer** stop means a **smaller force**.') },
              { svg: figNet, alt: q('Một tấm lưới ban công.', 'A balcony net.'), text: q('Lật được **không có nghĩa là an toàn**. Rơi từ **lầu cao**, mèo vẫn **bị thương nặng**.', 'Flipping **does not mean safe**. From a **high floor** a cat is still **badly hurt**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chia mèo thành hai nửa xoay lần lượt. Mèo thật vừa gập vừa vặn cùng lúc, và đuôi có góp thêm chút ít.', 'We split the cat into two halves turning in turn. A real cat bends and twists at once, and the tail helps a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có gì để đẩy vào không? Nếu không, phần nào đang xoay ngược lại?', 'Ask: is there anything to push on? If not, which part is turning the other way?') },
        keyPoints: [
          { svg: figZero, alt: q('Tổng lượng quay giữ nguyên.', 'Total turning is kept.'), text: q('Khi không có gì bên ngoài đẩy.', 'When nothing outside pushes.') },
          { svg: figTuck, alt: q('Co gọn thì dễ xoay.', 'Tucked in turns easily.'), text: q('Duỗi ra thì khó xoay.', 'Stretched out turns hard.') },
          { svg: figNet, alt: q('Lật được vẫn có thể bị thương.', 'A cat that flips can still be hurt.'), text: q('Giăng lưới ban công.', 'Put a net on the balcony.') }
        ],
        links: [
          { lesson: 'p10-momentum', note: q('Con đã biết động lượng được bảo toàn khi không có lực ngoài. Lượng quay cũng có luật bảo toàn giống vậy.', 'You know momentum is conserved with no outside force. Turning has a conservation law just like it.') },
          { lesson: 'p10-circular', note: q('Càng xa trục thì đi càng nhanh khi quay. Vì vậy khối lượng ở xa làm vật khó xoay hơn.', 'Farther from the axis means moving faster in a turn. So mass far out makes a thing harder to turn.') }
        ]
      },
      practice: {
        questions: [
          mc('p10cf-p1', 'find-error',
            q('Bạn nói: “Mèo xoay được là nhờ quạt cái đuôi như chong chóng.” Nhầm ở đâu?', 'A friend says, “Cats turn over by whirling the tail like a propeller.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Giống mèo cụt đuôi rơi thì sao?', 'What about breeds with no tail?')],
              [q('Phải nói là quạt hai tai', 'It should say whirl the ears'), q('Tai nhẹ vậy có xoay nổi cả thân không?', 'Could light ears turn a whole body?')],
              [q('Phải nói là quạt bộ ria, vì ria càng dài thì gió càng mạnh, đủ thổi bay cả mấy tờ báo để trên bàn', 'It should say whirl the whiskers, for longer ones make a wind that blows the newspapers off the table'), q('Ria mèo có tạo ra gió không?', 'Do whiskers make wind?')],
              [q('Mèo cụt đuôi vẫn lật được; việc chính là do thân mình', 'Tailless cats flip too; the body does the main work'), q('Đuôi có giúp thêm, nhưng không bắt buộc.', 'A tail helps but is not needed.'), true]
            ],
            q('Muốn biết bộ phận nào quan trọng, hãy hỏi: không có nó thì chuyện ấy còn xảy ra không?', 'To learn which part matters, ask: does it still happen without it?'),
            { svg: figP1, alt: q('Một cái đuôi mèo.', 'A cat’s tail.') }),
          mc('p10cf-p2', 'what-if',
            q('Giả sử lúc trượt chân, mèo đã đang quay chậm theo một chiều. Trong lúc rơi, chuyện quay đó ra sao?', 'Suppose the cat was already spinning slowly when it slipped. What happens to that spin as it falls?'),
            [
              [q('Tự hết ngay', 'It stops at once'), q('Có gì đẩy ngược để nó hết không?', 'Does anything push back to stop it?')],
              [q('Đổi chiều liên tục', 'It keeps reversing'), q('Ai đổi chiều cho nó?', 'What would reverse it?')],
              [q('Còn đó suốt; mèo duỗi chân thì quay chậm lại chứ không hết', 'It stays; stretching the legs slows the spin but does not end it'), q('Lượng quay được giữ nguyên khi không ai đẩy.', 'Turning is kept when nothing pushes.'), true],
              [q('Nó dồn hết vào cái đuôi, đuôi quay tít tạo ra điện, đủ để thắp sáng đèn phòng khách tới tận sáng hôm sau', 'It all runs into the tail, which whirls and makes enough electricity to light the living room until morning'), q('Đuôi mèo có phải máy phát điện không?', 'Is a tail a generator?')]
            ],
            q('Vì vậy cú trượt mạnh, người quay tít thì mèo khó đáp đẹp hơn nhiều.', 'So after a hard slip with a fast spin, a neat landing is far harder.'),
            { svg: figP2, alt: q('Mèo rơi và đang quay.', 'A cat falling and spinning.') }),
          mc('p10cf-p3', 'explain',
            q('Lăn khỏi chiếc ghế thấp, có khi mèo lại rớt bằng lưng. Vì sao?', 'Rolling off a low stool, a cat may land on its back. Why?'),
            [
              [q('Ghế thấp hút mèo xuống', 'Low stools pull cats down'), q('Ghế có lực hút nào đặc biệt không?', 'Has a stool some special pull?')],
              [q('Chạm đất rồi mà chưa kịp lật xong', 'It hit the floor before finishing the flip'), q('Lật người cũng tốn thời gian.', 'Flipping takes time.'), true],
              [q('Mèo quên cách lật', 'It forgot how'), q('Rơi từ kệ cao nó vẫn nhớ mà?', 'Yet from a high shelf it remembers?')],
              [q('Sàn nhà cứng quá', 'The floor is too hard'), q('Sàn mềm thì nó có thêm thời gian không?', 'Would a soft floor give more time?')]
            ],
            q('Mèo con mới sinh cũng chưa lật được. Phản xạ này rõ dần trong vài tuần đầu.', 'Newborn kittens cannot do it either. The reflex develops over the first weeks.'),
            { svg: figP3, alt: q('Mèo trên chiếc ghế thấp.', 'A cat on a low stool.') }),
          {
            id: 'p10cf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mèo cần 0,3 giây để lật xong. Lấy g = 10 m/s², bỏ qua sức cản không khí. Trong thời gian đó nó rơi được bao nhiêu xentimét?', 'Suppose a cat needs 0.3 s to flip. Take g = 10 m/s² and ignore air drag. How many centimetres does it fall in that time?'),
            figure: { svg: figP4, alt: q('Vật rơi và đồng hồ.', 'A falling object and a clock.') },
            answer: 45, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 90, feedback: q('Con quên nhân một phần hai trong công thức quãng đường rơi.', 'You forgot the half in the falling distance formula.') },
              { value: 150, feedback: q('Thời gian phải bình phương.', 'The time has to be squared.') }
            ],
            wrongFeedback: q('Quãng đường rơi bằng một nửa g nhân t bình phương.', 'The distance is half of g times t squared.'),
            hint: q('Tính ra mét rồi đổi sang xentimét.', 'Work in metres, then change to centimetres.'),
            explain: q('Cỡ chiều cao mặt ghế ngồi. Thấp hơn thế thì mèo dễ không kịp.', 'That is about the height of a chair seat. Lower than that, a cat may run out of time.')
          },
          {
            id: 'p10cf-p5', type: 'order', kind: 'predict',
            prompt: q('Mèo lật người khi rơi: xếp thứ tự.', 'How a cat flips in a fall: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tai trong báo: lưng đang ở dưới', 'The inner ear reports: back is down') },
              { text: q('Nửa trước quay cho mặt nhìn xuống đất', 'The front half turns until the face looks down') },
              { text: q('Nửa sau quay theo cho thẳng hàng', 'The back half follows into line') },
              { text: q('Bốn chân chạm đất, khớp gập lại', 'Four paws touch down and the joints fold') }
            ],
            wrongFeedback: q('Phải biết đâu là phía dưới rồi mới xoay.', 'It must know which way is down before turning.'),
            hint: q('Biết, trước, sau, đáp.', 'Know, front, back, land.'),
            explain: q('Cả màn diễn chưa tới nửa giây. Khớp gập giúp cú chạm kéo dài ra nên lực nhỏ lại.', 'The whole act takes under half a second. Folding joints stretch out the impact and lower the force.')
          },
          mc('p10cf-p6', 'compute',
            q('Nửa trước co gọn. Nửa sau duỗi chân nên khó xoay gấp 7,5 lần. Nửa trước quay được 150° thì nửa sau quay ngược bao nhiêu độ?', 'The front half is tucked. The back half, legs out, is 7.5 times harder to turn. If the front turns 150°, how many degrees does the back turn the other way?'),
            [
              [q('20°', '20°'), q('Khó gấp bao nhiêu thì quay ít đi bấy nhiêu.', 'As many times harder, so many times less turn.'), true],
              [q('1 125°', '1,125°'), q('Khó xoay hơn mà quay được nhiều hơn à?', 'Harder to turn, yet it turned more?')],
              [q('142,5°', '142.5°'), q('“Gấp mấy lần” thì trừ hay chia?', 'Does “times” call for subtracting or dividing?')],
              [q('157,5°', '157.5°'), q('Con cộng hai số khác loại rồi.', 'You added two different kinds of number.')]
            ],
            q('Lời được rất nhiều góc mà tổng lượng quay vẫn bằng không. Đó là mẹo của mèo.', 'A big gain in angle, while total turning stays zero. That is the cat’s trick.'),
            { svg: figP6, alt: q('Hai nửa thân mèo.', 'The two halves of a cat.') })
        ]
      },
      apply: {
        intro: q('Con mèo trên lan can, chiếc xe đẩy, và một clip không nên quay.', 'A cat on a railing, a trolley, and a clip that should not be filmed.'),
        questions: [
          mc('p10cf-a1', 'real-world',
            q('Nhà ở lầu tám, mèo hay nằm trên lan can. Bạn nói: “Kệ nó, mèo rơi đâu có sao.” Con làm gì?', 'You live on the eighth floor and your cat naps on the railing. A friend says, “Let it be, cats fall safely.” What do you do?'),
            [
              [q('Nhờ người lớn giăng lưới hoặc đóng cửa ban công', 'Ask an adult to put up netting or keep the balcony shut'), q('Đáp bằng chân từ lầu cao vẫn gãy xương, giập phổi.', 'Even on its feet, a high fall breaks bones and bruises lungs.'), true],
              [q('Lót cái gối dưới sân', 'Lay a pillow in the yard'), q('Mèo có nhắm trúng cái gối không?', 'Would the cat aim for the pillow?')],
              [q('Tập cho mèo rơi từ từ, hôm nay lầu một, mai lầu hai, tới khi quen rồi thì khỏi cần lo chuyện lan can nữa', 'Train it bit by bit, first floor today and second tomorrow, until it is used to it and the railing is no worry'), q('Mỗi lần tập mèo có đau không?', 'Would each lesson hurt the cat?')],
              [q('Để nó tự lo', 'Leave it to the cat'), q('Chim bay ngang, mèo có còn nhớ lan can không?', 'When a bird flies by, will it recall the railing?')]
            ],
            q('Mèo rơi lầu cao thì đưa đi thú y ngay dù nó vẫn đi được. Em nhỏ trong nhà cũng cần tấm lưới đó.', 'A cat that falls from a high floor needs a vet at once, even if it walks. Small children need that net too.'),
            { svg: figA1, alt: q('Mèo trên lan can.', 'A cat on a railing.') }),
          mc('p10cf-a2', 'connect',
            q('Ngồi trên xe đẩy trơn, ném mạnh ba lô ra trước, xe lùi về sau. Giống điều gì trong bài?', 'On a smooth trolley you throw a backpack forward, and the trolley rolls back. What in the lesson is this like?'),
            [
              [q('Tai trong báo phía dưới', 'The inner ear sensing down'), q('Xe đẩy có tai trong không?', 'Has a trolley an inner ear?')],
              [q('Mèo con chưa lật được', 'Kittens that cannot flip yet'), q('Ở đây có ai chưa đủ lớn không?', 'Is anyone too young here?')],
              [q('Khớp gập lúc chạm đất', 'Joints folding on landing'), q('Ba lô đã chạm đất chưa?', 'Has the bag landed yet?')],
              [q('Phần này đi một chiều thì phần kia đi chiều ngược, tổng giữ nguyên', 'One part goes one way, the rest goes the other, and the total stays the same'), q('Không có gì bên ngoài đẩy vào.', 'Nothing outside does the pushing.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ba lô bay đi luôn, còn hai nửa con mèo vẫn dính nhau nên xoay xong là dừng.', 'The picture breaks at one point: the bag is gone for good, while a cat’s halves stay joined, so turning ends when they stop.'),
            { svg: figA2, alt: q('Người trên xe đẩy ném ba lô.', 'A person on a trolley throwing a bag.') }),
          {
            id: 'p10cf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con muốn thả mèo từ gác xuống để quay clip chậm cho đẹp. Con nói gì?', 'A friend wants to drop a cat from the loft to film it in slow motion. What do you say?'),
            figure: { svg: figA3, alt: q('Điện thoại đang phát video.', 'A phone playing a video.') },
            points: [
              q('Ngăn lại: mèo có thể đau, gãy xương, và nó rất sợ.', 'Stop it: the cat may be hurt or break bones, and it is terrified.'),
              q('Giải thích: biết lật người không có nghĩa là không bị thương.', 'Explain: being able to flip does not mean it cannot be injured.'),
              q('Đưa cách khác: xem video có sẵn, hay thử bằng ghế xoay.', 'Offer another way: watch existing videos or try a swivel chair.')
            ],
            model: q('Con nói: “Đừng thả, nó đau thật đó.” Mèo lật được là nhờ hai nửa thân xoay ngược nhau, nhưng cú đáp vẫn dồn lên chân và ngực. Trên mạng có sẵn clip quay chậm của các nhà khoa học. Muốn tự làm thì mình ngồi ghế xoay thử vặn người, vui mà không ai bị thương.', 'I say, “Do not drop it, that really hurts.” A cat flips by turning its halves opposite ways, but the landing still hits its legs and chest. Scientists’ slow-motion clips are online. To try it ourselves, we can twist on a swivel chair: fun, and nobody gets hurt.'),
            explain: q('Làm đau con vật để lấy lượt xem là điều con có quyền từ chối.', 'Hurting an animal for views is something you have every right to refuse.')
          }
        ],
        mission: q('Ngồi ghế xoay, nhấc chân, có người lớn đứng cạnh. Dang tay rồi vặn người sang trái, khép tay rồi vặn về. Lặp lại vài lần. Đoán trước: ghế có đổi hướng dần không? Thấy chóng mặt thì dừng.', 'Sit on a swivel chair with feet up and an adult beside you. Arms out, twist left; arms in, twist back. Repeat a few times. Guess first: does the chair slowly change direction? Stop if you feel dizzy.')
      },
      review: {
        cards: [
          { id: 'p10cf-r1', front: q('Trọng lực có làm mèo xoay không?', 'Does gravity turn the cat?'), back: q('Không, nó chỉ kéo xuống.', 'No, it just pulls down.') },
          { id: 'p10cf-r2', front: q('Tổng lượng quay lúc rơi là bao nhiêu?', 'What is the total turning in the fall?'), back: q('Bằng không, nếu lúc đầu không quay.', 'Zero, if it started without spin.') },
          { id: 'p10cf-r3', front: q('Co chân để làm gì?', 'Why tuck the legs?'), back: q('Để nửa đó dễ xoay hơn.', 'So that half turns more easily.') },
          { id: 'p10cf-r4', front: q('Vì sao rơi thấp quá lại đáp bằng lưng?', 'Why land on its back from a low fall?'), back: q('Chưa đủ thời gian lật xong.', 'Not enough time to finish.') },
          { id: 'p10cf-r5', front: q('Mèo rơi lầu cao có an toàn không?', 'Is a high fall safe for a cat?'), back: q('Không. Phải giăng lưới ban công.', 'No. Put a net on the balcony.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
