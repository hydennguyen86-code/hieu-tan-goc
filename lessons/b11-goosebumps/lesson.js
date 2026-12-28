/* Lesson: b11-goosebumps — Nổi da gà: cơ dựng lông, hệ giao cảm, dấu vết tiến hoá (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-goosebumps/hair-muscle-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', MU = '#ef4444', FU = '#d97706';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flat() { return '<path d="M56,54 H152 V102 H56 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M92,92 L122,26', INK, 5) + path('M97,84 L136,57', MU, 5); }
  function risen() { return '<path d="M56,58 H84 Q90,44 104,44 Q118,44 122,58 H152 V102 H56 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M103,92 V18', INK, 5) + path('M106,86 L134,61', MU, 8); }
  function cat(x, y, k, up) { var s = '<path d="M' + (x - 26 * k) + ',' + (y + 22 * k) + ' V' + (y + 4 * k) + ' Q' + x + ',' + (y - 24 * k) + ' ' + (x + 26 * k) + ',' + (y + 4 * k) + ' V' + (y + 22 * k) + ' H' + (x + 18 * k) + ' V' + (y + 9 * k) + ' H' + (x - 18 * k) + ' V' + (y + 22 * k) + ' Z" fill="' + FU + '" stroke="' + INK + '" stroke-width="2.5"/>';
    s += path('M' + (x - 25 * k) + ',' + (y + 4 * k) + ' Q' + (x - 38 * k) + ',' + (y - 6 * k) + ' ' + (x - 32 * k) + ',' + (y - 24 * k), FU, up ? 9 : 5);
    s += '<path d="M' + (x + 20 * k) + ',' + (y - 6 * k) + ' L' + (x + 21 * k) + ',' + (y - 22 * k) + ' L' + (x + 28 * k) + ',' + (y - 15 * k) + ' H' + (x + 34 * k) + ' L' + (x + 41 * k) + ',' + (y - 22 * k) + ' L' + (x + 42 * k) + ',' + (y - 6 * k) + ' Q' + (x + 40 * k) + ',' + (y + 6 * k) + ' ' + (x + 31 * k) + ',' + (y + 6 * k) + ' Q' + (x + 22 * k) + ',' + (y + 6 * k) + ' ' + (x + 20 * k) + ',' + (y - 6 * k) + ' Z" fill="' + FU + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x + 27 * k) + ',' + (y - 6 * k) + ' H' + (x + 28 * k) + ' M' + (x + 35 * k) + ',' + (y - 6 * k) + ' H' + (x + 36 * k), INK, 3.5);
    if (up) s += path('M' + (x - 14 * k) + ',' + (y - 10 * k) + ' L' + (x - 18 * k) + ',' + (y - 22 * k) + ' M' + (x - 4 * k) + ',' + (y - 13 * k) + ' L' + (x - 6 * k) + ',' + (y - 26 * k) + ' M' + (x + 7 * k) + ',' + (y - 12 * k) + ' L' + (x + 8 * k) + ',' + (y - 25 * k), INK, 3);
    return s; }
  function arm(b) { return '<path d="M56,48 H150 V84 H56 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + (b ? ball(74, 60, 3, '#fff') + ball(92, 72, 3, '#fff') + ball(110, 60, 3, '#fff') + ball(128, 72, 3, '#fff') : ''); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cat(98, 72, 1.15, true) + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figMuscle = centred(flat(), 96);
  var figPull = centred(risen(), 96);
  var figNerve = centred(risen() + path('M150,20 Q152,40 140,52', BL, 5) + ball(140, 53, 5, BL) + ball(128, 82, 4, '#fde047') + ball(140, 72, 4, '#fde047') + ball(142, 86, 4, '#fde047'), 96);

  /* learning part 2 */
  var figCold = centred(rect(56, 84, 96, 16, SK, 2) + path('M64,82 V34 M78,82 V34 M92,82 V34 M106,82 V34 M120,82 V34 M134,82 V34 M146,82 V34', FU, 4) + path('M56,28 H152', '#38bdf8', 4), 96);
  var figFear = centred(cat(98, 72, 1.15, true), 99);
  var figHuman = centred(arm(true) + path('M74,56 V46 M110,56 V46', INK, 2), 97);

  /* learning part 3 */
  var figStem = centred(risen() + ball(84, 78, 7, '#c4b5fd') + path('M76,70 L68,64 M74,80 H64 M78,88 L70,94', OR, 3), 96);
  var figBald = centred(ball(104, 66, 32, SK) + path('M74,72 Q70,58 76,50 M134,72 Q138,58 132,50', INK, 7) + path('M94,64 H96 M112,64 H114', INK, 5) + path('M94,80 Q104,86 114,80', INK, 3), 96);

  /* questions */
  var figC1 = card(ball(80, 60, 24, SK) + path('M58,50 Q80,24 102,50', INK, 8) + path('M72,60 H74 M88,60 H90', INK, 5) + path('M74,72 H86', INK, 3) + path('M112,46 H128 M112,60 H134 M112,74 H128', OR, 5) + sep(160) + ques(280, 84), 126);
  var figC2 = card(path('M84,82 V34 L128,26 V74', INK, 5) + '<ellipse cx="75" cy="84" rx="11" ry="8" fill="' + INK + '"/><ellipse cx="119" cy="76" rx="11" ry="8" fill="' + INK + '"/>' + sep(158) + ques(279, 84), 126);
  var figP1 = card(rect(56, 46, 96, 40, SK, 4) + '<ellipse cx="82" cy="66" rx="17" ry="10" fill="#fda4af" stroke="' + RD + '" stroke-width="2.5"/><ellipse cx="124" cy="66" rx="17" ry="11" fill="#fda4af" stroke="' + RD + '" stroke-width="2.5"/>' + sep(174) + ques(287, 84), 126);
  var figP2 = card(arm(false) + path('M60,28 H94 M112,28 H146 M98,20 L108,36 M108,20 L98,36', BL, 4) + sep(174) + ques(287, 84), 126);
  var figP3 = card(rect(74, 60, 56, 40, SK, 12) + rect(76, 26, 11, 42, SK, 5) + rect(90, 20, 11, 48, SK, 5) + rect(104, 22, 11, 46, SK, 5) + rect(118, 30, 11, 38, SK, 5) + rect(80, 58, 46, 14, SK, 1, SK, 1) + sep(160) + ques(280, 84), 126);
  var figP4 = card(rect(66, 28, 66, 66, SK, 2) + ball(80, 42, 3, INK) + ball(100, 42, 3, INK) + ball(120, 42, 3, INK) + ball(80, 62, 3, INK) + ball(100, 62, 3, INK) + ball(120, 62, 3, INK) + ball(80, 82, 3, INK) + ball(100, 82, 3, INK) + ball(120, 82, 3, INK) + sep(158) + ques(279, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(100, 62, 32, '#fff') + path('M100,62 V40 M100,62 L116,70', INK, 5) + sep(156) + ques(278, 84), 126);
  var figA1 = card(rect(56, 62, 96, 28, '#93c5fd', 8) + ball(76, 54, 14, SK) + rect(120, 22, 10, 34, '#fff', 5) + rect(122, 32, 6, 22, RD, 2, RD, 1) + sep(174) + ques(287, 84), 126);
  var figA2 = card(rect(70, 36, 52, 52, RD, 6) + ball(96, 62, 15, '#fff') + path('M132,44 Q142,62 132,80 M60,44 Q50,62 60,80', OR, 4) + sep(164) + ques(282, 84), 126);
  var figA3 = card(ball(102, 50, 24, SK) + path('M80,40 Q102,16 124,40', INK, 8) + path('M93,48 H95 M109,48 H111', INK, 5) + path('M94,62 H110', '#6366f1', 5) + path('M56,90 Q68,80 80,90 Q92,100 104,90 Q116,80 128,90 Q140,100 150,90', '#38bdf8', 6) + sep(170) + ques(285, 84), 126);
  var figSummary = centred(risen(), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-goosebumps',
    version: 1,
    minutes: 45,
    summary: q('Mỗi nang lông có một cơ trơn nhỏ. Lạnh, sợ hay xúc động làm hệ giao cảm ra lệnh cho cơ co, lông dựng lên và da nổi sần.', 'Every hair follicle has a tiny smooth muscle. Cold, fear or strong feeling makes the sympathetic nerves tell it to pull: hair rises, skin bumps.'),
    terms: [q('cơ dựng lông', 'arrector pili muscle'), q('hệ giao cảm', 'sympathetic nervous system'), q('noradrenaline', 'noradrenaline'), q('nang lông', 'hair follicle')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tonton Thông Thái', verified: '2026-12-27', title: q('Vì sao chúng ta nổi da gà?', 'Why do we get goosebumps? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=cG2SaKwj6_s' },
      { kind: 'video', lang: 'en', source: 'Kenhub', verified: '2026-12-27', title: q('Vì sao ta nổi da gà? (tiếng Anh)', 'Why do we get goosebumps?'), url: 'https://www.youtube.com/watch?v=VZ7qgSpBYHY' }
    ],
    steps: {
      hook: {
        scenario: q('Con mèo gặp chó lạ, lông dựng đứng, trông to gấp rưỡi. Trời trở lạnh, tay con cũng lấm tấm nổi lên.', 'A cat meets a strange dog: its fur stands up and it looks half as big again. When it turns cold, your arm comes up in little bumps too.'),
        prompt: q('Cái gì đẩy chúng lên?', 'What pushes them up?'),
        figure: { svg: figHook, alt: q('Con mèo dựng lông.', 'A cat with its fur up.') },
        options: [
          { text: q('Gió lọt vào dưới da', 'Wind getting under the skin') },
          { text: q('Da bị sưng', 'The skin swelling') },
          { text: q('Những sợi cơ tí hon kéo chân lông', 'Tiny muscles pulling at the hair roots') }
        ],
        answer: 2,
        reveal: q('Mỗi chân lông có một sợi cơ tí hon bám vào. Khi lạnh hoặc sợ, dây thần kinh ra lệnh cho hàng nghìn sợi cơ ấy cùng co. Lông đang nằm nghiêng bị kéo đứng thẳng, da quanh chân lông nhô lên. Ở mèo mình thấy bộ lông xù. Ở người lông thưa quá nên chỉ thấy các nốt sần.', 'Every hair root has a tiny muscle attached. In cold or fear, nerves tell thousands of them to pull at once. Hairs that were leaning are pulled upright, and the skin round each root lifts. In a cat we see the fur puff out. People have so little hair that we just see the bumps.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-goosebumps/hair-muscle-lab',
        tasks: [
          { id: 'b11gb-t1', auto: true, text: q('Mở Có sần lên không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Bumps or not. Get 4 cases right on the first guess.') },
          { id: 'b11gb-t2', auto: true, text: q('Mở Để làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is it for. Get 4 cases right on the first guess.') },
          { id: 'b11gb-t3', auto: false, text: q('Hỏi hai người trong nhà: bài hát nào từng làm họ rợn cả tay? Nghe thử, xem con có bị không. Đánh dấu khi xong.', 'Ask two people at home which song has given them chills. Listen to it: does it work on you? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sợi cơ ở chân lông', 'The muscle at the root'), items: [
              { svg: figMuscle, alt: q('Lông nằm nghiêng, sợi cơ đỏ đang duỗi.', 'A leaning hair, its red muscle relaxed.'), text: q('Bình thường sợi lông **nằm nghiêng**. Một sợi **cơ trơn** nối chân lông với lớp da phía trên.', 'Normally a hair **leans over**. A strand of **smooth muscle** joins its root to the skin above.') },
              { svg: figPull, alt: q('Cơ co ngắn, lông đứng thẳng, da nhô lên.', 'The muscle short, hair upright, skin raised.'), text: q('Cơ **co lại** thì sợi lông bị kéo **đứng thẳng**, và da quanh đó **nhô lên**.', 'When the muscle **pulls**, the hair is drawn **upright** and the skin round it **lifts**.') },
              { svg: figNerve, alt: q('Dây thần kinh và các hạt vàng.', 'A nerve and yellow dots.'), text: q('Lệnh tới từ **dây thần kinh giao cảm**. Nó tiết **noradrenaline**, và hàng nghìn cơ **co cùng lúc**.', 'The order comes along **sympathetic nerves**. They release **noradrenaline**, and thousands of muscles **pull together**.') }
          ] },
          { type: 'check', question: mc('b11gb-c1', 'predict',
            q('Trời ấm, con đang vui. Con nhìn cánh tay và ra lệnh: “Nổi da gà đi!” Điều gì xảy ra?', 'It is warm and you are happy. You look at your arm and order, “Goosebumps, now!” What happens?'),
            [
              [q('Nổi liền, y như co bắp tay', 'At once, just like tensing your arm'), q('Bắp tay và cơ này có cùng loại không?', 'Is this the same kind of muscle as your biceps?')],
              [q('Chẳng có gì, vì cơ này không nghe lệnh của ý muốn', 'Nothing, as this muscle does not take orders from the will'), q('Cơ trơn làm việc theo hệ thần kinh tự chủ.', 'Smooth muscle follows the autonomic nerves.'), true],
              [q('Chỉ nổi ở tay phải', 'Just on the right arm'), q('Thuận tay phải có liên quan gì không?', 'Does being right-handed matter?')],
              [q('Cánh tay sẽ xin thêm năm phút vì đang bận, rồi quên luôn cho tới khi con nhắc lại lần thứ hai', 'The arm asks for five more minutes as it is busy, and then forgets until you remind it a second time'), q('Cánh tay có biết xin khất không?', 'Can an arm ask for more time?')]
            ],
            q('Có một số rất ít người làm được theo ý muốn. Các nhà khoa học còn đang tìm hiểu họ.', 'A very few people can do it at will. Scientists are still studying them.'),
            { svg: figC1, alt: q('Gương mặt đang ra lệnh.', 'A face giving an order.') }) },
          { type: 'chain', title: q('Dựng lông có ích gì', 'What raised hair is for'), items: [
              { svg: figCold, alt: q('Lông đứng, lớp không khí dày.', 'Upright fur, a thick layer of air.'), text: q('Thú lông dày: lông dựng thì **lớp không khí** bên trong **dày thêm**. Không khí **giữ ấm** rất tốt.', 'In furry animals raised hair makes the **layer of air** inside **thicker**. Air is very good at **keeping heat**.') },
              { svg: figFear, alt: q('Con mèo xù lông.', 'A cat puffed up.'), text: q('Lúc **sợ hay giận**, bộ lông xù làm con thú trông **to hơn**. Đối thủ có khi **bỏ đi**.', 'In **fear or anger** puffed fur makes an animal look **bigger**. Its rival may **walk away**.') },
              { svg: figHuman, alt: q('Cánh tay nổi sần, ít lông.', 'A bumpy arm with few hairs.'), text: q('Tổ tiên người **nhiều lông** hơn. Nay lông thưa, mà **phản xạ vẫn còn**. Đó là **dấu vết tiến hoá**.', 'Our ancestors had **more hair**. Ours is thin now, but the **reflex remains**: a **trace of evolution**.') }
          ] },
          { type: 'check', question: mc('b11gb-c2', 'explain',
            q('Nghe tới đoạn cao trào của bài hát, nhiều người rợn cả tay dù trời đang nóng. Vì sao?', 'At the peak of a song many people get bumpy arms, even in hot weather. Why?'),
            [
              [q('Âm thanh thổi lạnh da', 'The sound blows cold on the skin'), q('Mở nhỏ, đeo tai nghe thì còn bị không?', 'Would it happen with quiet earphones?')],
              [q('Vì bài hát dở quá', 'The song is bad'), q('Bài mình ghét có làm rợn vì xúc động không?', 'Do songs you dislike move you?')],
              [q('Cảm xúc mạnh cũng bật đúng nhóm dây thần kinh ấy', 'Strong feelings switch on the very same nerves'), q('Não không có dây riêng cho từng lí do.', 'The brain has no separate wire for each reason.'), true],
              [q('Vì mấy sợi lông cũng muốn đứng dậy vỗ tay khen ca sĩ, chỉ tội là chúng không có bàn tay nào cả', 'The little hairs wish to rise and clap for the singer too, and it is just a pity that they have no hands at all'), q('Sợi lông có nghe được nhạc không?', 'Can a hair hear music?')]
            ],
            q('Không phải ai cũng bị rợn khi nghe nhạc. Không bị thì cũng hoàn toàn bình thường.', 'Not everyone gets chills from music, and it is perfectly normal not to.'),
            { svg: figC2, alt: q('Nốt nhạc.', 'A musical note.') }) },
          { type: 'chain', title: q('Phát hiện mới', 'A newer finding'), items: [
              { svg: figStem, alt: q('Tế bào gốc bên cạnh chân lông.', 'A stem cell by the hair root.'), text: q('Ở **chuột**, chính dây thần kinh ấy chạm tới **tế bào gốc** của nang. Lạnh lâu ngày thì **lông mới** mọc sớm hơn.', 'In **mice** the same nerve reaches the **stem cells** of the follicle. In lasting cold, **new hair** grows sooner.') },
              { svg: figBald, alt: q('Người hói đỉnh đầu.', 'A man with a bald crown.'), text: q('Da đầu người **hói kiểu nam** thường mất sợi cơ này. Đó có phải lí do rụng tóc không thì **chưa rõ**.', 'Scalps with **male pattern baldness** often lack this muscle. Whether that is a cause of hair loss is **not yet known**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một sợi lông với một cơ. Có nơi một sợi cơ kéo cả nhóm lông, và nang lông thật còn có tuyến dầu.', 'We draw one hair with one muscle. In places one muscle serves a group of hairs, and real follicles have oil glands too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có lông không, có cơ kéo không, và ai vừa ra lệnh?', 'Ask: is there hair, is there a muscle, and who gave the order?') },
        keyPoints: [
          { svg: figPull, alt: q('Cơ co.', 'The muscle pulls.'), text: q('Lông dựng lên, da nhô thành nốt.', 'Hair stands up and skin bumps.') },
          { svg: figNerve, alt: q('Lệnh giao cảm.', 'A sympathetic order.'), text: q('Lạnh, sợ, xúc động: cùng một đường dây.', 'Cold, fear, feeling: one and the same line.') },
          { svg: figHuman, alt: q('Dấu vết.', 'A trace.'), text: q('Hữu ích cho thú, còn lại chút ít ở người.', 'Useful to furry animals, a leftover in us.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết tín hiệu thần kinh chạy ra sao. Ở đây tín hiệu ấy tới một sợi cơ tí hon ở chân lông.', 'You know how nerve signals travel. Here one reaches a tiny muscle at the root of a hair.') },
          { lesson: 'b11-muscle', note: q('Bắp tay là cơ vân, mình điều khiển được. Cơ ở chân lông là cơ trơn, tự chạy.', 'Your biceps is striated and obeys you. The muscle at a hair root is smooth and runs by itself.') }
        ]
      },
      practice: {
        questions: [
          mc('b11gb-p1', 'find-error',
            q('Bạn nói: “Nổi da gà với nổi mề đay là một, chỉ khác tên.” Nhầm ở đâu?', 'A friend says, “Goosebumps and hives are one thing with two names.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nổi da gà có ngứa không?', 'Do goosebumps itch?')],
              [q('Phải nói là giống bị muỗi đốt', 'It should say mosquito bites'), q('Muỗi có đốt đều khắp cánh tay cùng một lúc không?', 'Would mosquitoes bite evenly all over at once?')],
              [q('Phải nói là da gà chỉ có ở người hay ăn thịt gà, còn mề đay là của người thích ăn mề gà hơn', 'It should say one belongs to people who eat chicken, and the other to those who like the gizzard better'), q('Người ăn chay có bị nổi da gà không?', 'Do vegetarians get goosebumps?')],
              [q('Mề đay là sưng do dị ứng, ngứa và kéo dài; da gà do cơ co, vài phút là hết', 'Hives are an itchy, lasting allergic swelling; goosebumps are muscles, gone in minutes'), q('Hai thứ có nguyên nhân khác hẳn nhau.', 'The causes are quite different.'), true]
            ],
            q('Nổi mề đay mà môi sưng, khó thở, chóng mặt thì gọi 115 ngay.', 'If hives come with swollen lips, trouble breathing or dizziness, call 115 at once.'),
            { svg: figP1, alt: q('Hai mảng đỏ trên da.', 'Two red patches on skin.') }),
          mc('b11gb-p2', 'what-if',
            q('Một vùng da trên tay bị đứt hết dây thần kinh giao cảm. Trời lạnh, vùng đó trông ra sao?', 'One patch of skin on an arm has lost all its sympathetic nerves. In the cold, how does that patch look?'),
            [
              [q('Sần gấp đôi chỗ khác', 'Twice as bumpy'), q('Mất lệnh thì cơ co nhiều hay ít?', 'With no orders, do the muscles pull more?')],
              [q('Sần y như xung quanh', 'As bumpy as the rest'), q('Ai báo cho cơ ở đó biết là trời lạnh?', 'Who tells those muscles that it is cold?')],
              [q('Vẫn phẳng lì, còn chung quanh thì sần', 'Still smooth, with bumps all round it'), q('Cơ còn đó nhưng không nhận được tín hiệu.', 'The muscles are there but hear nothing.'), true],
              [q('Mọc ra lông gà thật, vì da tưởng mình được tự do nên muốn thử làm một con gà cho biết', 'Real chicken feathers grow there, for the skin feels free at last and wants to find out what being a chicken is like'), q('Da người có gene làm lông vũ kiểu gà không?', 'Does human skin grow chicken feathers?')]
            ],
            q('Vùng da ấy cũng ít đổ mồ hôi. Bác sĩ dựa vào đó để tìm chỗ dây thần kinh bị hỏng.', 'That patch sweats little too. Doctors use this to find where a nerve is damaged.'),
            { svg: figP2, alt: q('Cánh tay và đường dây bị đứt.', 'An arm and a cut line.') }),
          mc('b11gb-p3', 'explain',
            q('Lạnh tới đâu thì lòng bàn tay cũng không nổi da gà. Vì sao?', 'However cold it gets, your palms never get goosebumps. Why?'),
            [
              [q('Lòng bàn tay luôn ấm', 'Palms are always warm'), q('Mùa đông tay con có lạnh không?', 'Do your hands get cold in winter?')],
              [q('Ở đó không có sợi lông nào, nên cũng không có cơ kéo lông', 'No hairs grow there, so there are no hair muscles either'), q('Không nang lông thì không có chỗ để sần lên.', 'No follicle, no bump.'), true],
              [q('Da ở đó không có dây thần kinh', 'That skin has no nerves'), q('Con sờ có thấy nóng lạnh không?', 'Can you feel hot and cold there?')],
              [q('Vì hay rửa tay', 'From washing hands'), q('Người ít rửa tay thì có bị không?', 'What about people who seldom wash?')]
            ],
            q('Lòng bàn chân và môi cũng vậy. Bù lại, lòng bàn tay có rất nhiều tuyến mồ hôi.', 'Soles and lips are the same. Palms make up for it with a great many sweat glands.'),
            { svg: figP3, alt: q('Bàn tay xoè.', 'An open hand.') }),
          {
            id: 'b11gb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên cẳng tay, mỗi cm² da có 18 nang lông. Mỗi nang có một cơ dựng lông. Vùng da rộng 45 cm² có bao nhiêu cơ như vậy?', 'On the forearm each cm² of skin has 18 follicles, and each follicle has one hair muscle. How many such muscles are in 45 cm² of skin?'),
            figure: { svg: figP4, alt: q('Ô da có các chấm.', 'A square of skin with dots.') },
            answer: 810, tolerance: 0, unit: q('cơ', 'muscles'),
            commonErrors: [
              { value: 63, feedback: q('Con cộng hai số khác loại. Mỗi cm² đều có chừng ấy nang mà?', 'You added two unlike numbers. Does not every cm² have that many?') },
              { value: 2.5, feedback: q('Con chia rồi. Da rộng hơn thì nhiều cơ hơn chứ?', 'You divided. Should not more skin mean more muscles?') }
            ],
            wrongFeedback: q('Mỗi cm² có 18. Có bao nhiêu cm²?', '18 in each cm². How many cm² are there?'),
            hint: q('Lấy 45 nhân 18.', 'Multiply 45 by 18.'),
            explain: q('Từng cơ yếu xìu, dài vài milimét. Vậy mà tất cả co gần như cùng một lúc.', 'Each one is feeble and a few millimetres long, yet all pull at nearly the same time.')
          },
          {
            id: 'b11gb-p5', type: 'order', kind: 'predict',
            prompt: q('Gió lạnh thổi vào tay: xếp thứ tự.', 'A cold wind hits your arm: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thụ thể lạnh trong da bắt được gió', 'Cold sensors in the skin notice the wind') },
              { text: q('Tín hiệu chạy về não', 'The signal runs to the brain') },
              { text: q('Dây giao cảm tiết noradrenaline', 'Sympathetic nerves release noradrenaline') },
              { text: q('Cơ co, sợi lông dựng lên', 'The muscle pulls and the hair stands up') }
            ],
            wrongFeedback: q('Phải nhận ra lạnh trước đã.', 'First the cold has to be noticed.'),
            hint: q('Da, não, dây thần kinh, cơ.', 'Skin, brain, nerve, muscle.'),
            explain: q('Cảm ứng nào cũng có đủ các chặng ấy: nhận, truyền, xử lí, trả lời.', 'Every response has these stages: sense, carry, decide, answer.')
          },
          mc('b11gb-p6', 'compute',
            q('Bài hát dài 4 phút. Người nghe rợn tay 3 lần, mỗi lần 12 giây. Thời gian rợn tay chiếm bao nhiêu phần trăm bài hát?', 'A song lasts 4 minutes. A listener gets chills 3 times, 12 seconds each. What percentage of the song is that?'),
            [
              [q('15%', '15%'), q('36 giây trong 240 giây.', '36 seconds out of 240.'), true],
              [q('5%', '5%'), q('Đó là một lần. Có mấy lần?', 'That is one time. How many were there?')],
              [q('9%', '9%'), q('Con chia cho số phút. Đổi ra giây chưa?', 'You divided by minutes. Did you turn them into seconds?')],
              [q('36%', '36%'), q('Đó là số giây, chưa phải phần trăm.', 'That is seconds and not yet a percentage.')]
            ],
            q('Người ta đo bằng máy quay nhỏ áp vào cánh tay, hoặc đo độ dẫn điện của da.', 'Researchers measure this with a small camera on the arm, or by how well the skin conducts.'),
            { svg: figP6, alt: q('Đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Cơn sốt của em, nút báo cháy, và một buổi tắm suối trở lạnh.', 'A sibling’s fever, a fire alarm, and a stream that turned cold.'),
        questions: [
          mc('b11gb-a1', 'real-world',
            q('Em con sốt 39 °C, đang ớn lạnh, nổi da gà. Bà định trùm kín ba lớp mền cho ra mồ hôi. Con nói gì?', 'Your little sibling has a fever of 39 °C, with chills and goosebumps. Grandma wants to wrap the child tight in three blankets. What do you say?'),
            [
              [q('Đắp một lớp mỏng thôi, cho uống nước và đo lại; trùm kín thì nhiệt không thoát', 'One thin cover, water, and measure again; wrapped tight, the heat cannot leave'), q('Ớn lạnh là do não đang đòi nóng thêm, chứ người đã rất nóng.', 'The chill is the brain asking for more heat; the body is hot already.'), true],
              [q('Trùm thêm hai lớp nữa cho đủ năm, vì nổi da gà nghĩa là em sắp biến thành gà nên phải ấp cho khéo', 'Add two more to make five, as goosebumps mean the child is turning into a goose and must be hatched with care'), q('Người có biến thành gà được không?', 'Can a person turn into a goose?')],
              [q('Dội nước đá lên người', 'Pour iced water over the child'), q('Dội lạnh thì cơ thể run nhiều hơn hay ít đi?', 'Would iced water cause more shivering, or less?')],
              [q('Đóng kín cửa, tắt quạt', 'Shut the windows, fan off'), q('Phòng bí thì nhiệt đi đâu?', 'Where would the heat go in a stuffy room?')]
            ],
            q('Thuốc hạ sốt cho theo cân nặng, đúng tờ hướng dẫn. Bé co giật, lơ mơ, khó thở, cổ cứng, hoặc dưới ba tháng tuổi: đi cấp cứu.', 'Give fever medicine by weight, as the leaflet says. Fits, drowsiness, hard breathing, a stiff neck, or a baby under three months: go to emergency.'),
            { svg: figA1, alt: q('Em bé nằm, nhiệt kế.', 'A child in bed, a thermometer.') }),
          mc('b11gb-a2', 'connect',
            q('Có người bấm nút báo cháy. Còi hú, đèn nháy, cửa thoát hiểm mở, tất cả cùng một lúc, dù còi, đèn và cửa là ba thứ khác nhau. Giống điều gì trong bài?', 'Someone presses a fire alarm. The siren wails, lights flash and exits open all at once, though siren, light and door are three different things. What in the lesson is this like?'),
            [
              [q('Lòng bàn tay không có lông', 'Palms having no hairs'), q('Nút báo cháy có thiếu bộ phận nào không?', 'Is the alarm missing a part?')],
              [q('Lớp không khí giữ ấm', 'A layer of air keeping warm'), q('Còi báo cháy có giữ nhiệt không?', 'Does a siren hold heat?')],
              [q('Tế bào gốc mọc lông mới', 'Stem cells growing new hair'), q('Ở đây có thứ gì mọc ra không?', 'Is anything growing here?')],
              [q('Hệ giao cảm phát một báo động, nhiều cơ quan đáp lại cùng lúc', 'The sympathetic system sounds one alert and many organs answer together'), q('Lông dựng, tim nhanh, đồng tử mở.', 'Hairs rise, the heart races, pupils widen.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tắt nút là còi im ngay. Noradrenaline phải được dọn đi, nên tim còn đập nhanh thêm một lúc.', 'The picture breaks at one point: switch it off and the siren stops. Noradrenaline has to be cleared, so the heart races on a while.'),
            { svg: figA2, alt: q('Nút báo cháy đang kêu.', 'A ringing fire alarm.') }),
          {
            id: 'b11gb-a3', type: 'open', kind: 'explain',
            prompt: q('Trời trở gió, cả nhóm vẫn tắm suối. Một bạn môi tím, nổi da gà, run cầm cập, nói líu lưỡi, mà cứ bảo: “Tắm thêm chút nữa!” Con làm gì?', 'The wind turns cold, but the group is still in the stream. One friend has blue lips, goosebumps, hard shivers and slurred speech, and still says, “Just a bit longer!” What do you do?'),
            figure: { svg: figA3, alt: q('Bạn môi tím, dưới nước.', 'A friend with blue lips in the water.') },
            points: [
              q('Nhận ra: run mạnh, nói líu là thân nhiệt đang tụt, nguy hiểm.', 'Notice: hard shivering and slurred speech mean body heat is dropping.'),
              q('Làm: lên bờ ngay, thay đồ khô, quấn khăn, đội nón, tránh gió.', 'Do: out at once, dry clothes, towel, hat, out of the wind.'),
              q('Gọi người lớn; lơ mơ hoặc hết run mà vẫn lạnh thì gọi 115.', 'Call an adult; if drowsy, or shivering stops while cold, call 115.')
            ],
            model: q('Lên bờ liền, không tắm nữa. Bạn nói líu lưỡi rồi, là người đang mất nhiệt nhiều lắm. Mình lau khô, đưa áo khô cho bạn mặc, quấn khăn, đội nón, ngồi chỗ khuất gió. Bạn tỉnh thì cho uống nước ấm có đường. Mình kêu người lớn tới. Bạn mà lơ mơ thì gọi 115.', 'Out of the water now, no more swimming. Your speech is slurred, so you are losing a lot of heat. I will dry you, give you dry clothes, a towel and a hat, and sit you out of the wind. If you are wide awake you can sip something warm and sweet. I am calling an adult. If you get drowsy, I will call 115.'),
            explain: q('Đừng chà xát mạnh, đừng dội nước nóng, và đừng cho uống rượu. Rượu làm mạch dưới da giãn ra, mất nhiệt nhanh hơn.', 'Do not rub hard, do not pour hot water, and give no alcohol. Alcohol opens the vessels in the skin, and heat leaves faster.')
          }
        ],
        mission: q('Nhúng ướt một cẳng tay, để tay kia khô. Đứng trước quạt một phút. Đoán trước: tay nào nổi sần trước? Nhìn sát chân lông, hoặc chụp hình phóng to. Lau khô ngay khi thấy lạnh.', 'Wet one forearm and keep the other dry. Stand before a fan for a minute. Guess first: which arm gets bumps sooner? Look closely at the hair roots, or zoom in with a camera. Dry off as soon as you feel cold.')
      },
      review: {
        cards: [
          { id: 'b11gb-r1', front: q('Cái gì kéo sợi lông đứng lên?', 'What pulls a hair upright?'), back: q('Cơ dựng lông, một loại cơ trơn.', 'The arrector pili, a smooth muscle.') },
          { id: 'b11gb-r2', front: q('Ai ra lệnh cho cơ ấy?', 'Who gives it orders?'), back: q('Hệ thần kinh giao cảm, nhờ noradrenaline.', 'Sympathetic nerves, by noradrenaline.') },
          { id: 'b11gb-r3', front: q('Dựng lông giúp con thú gì?', 'How does it help animals?'), back: q('Giữ ấm và trông to hơn.', 'Warmth, and looking bigger.') },
          { id: 'b11gb-r4', front: q('Vì sao lòng bàn tay không nổi da gà?', 'Why do palms never bump?'), back: q('Không có lông, không có cơ dựng lông.', 'No hairs, no hair muscles.') },
          { id: 'b11gb-r5', front: q('Sốt mà ớn lạnh thì có nên trùm kín không?', 'Chills with fever: wrap up tight?'), back: q('Không. Đắp mỏng, uống nước, theo dõi.', 'No. A thin cover, water, and keep watch.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
