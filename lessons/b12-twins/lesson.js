/* Lesson: b12-twins — Sinh đôi cùng trứng và khác trứng: hợp tử, bánh nhau, tính di truyền, khác biệt theo thời gian (Sinh học 12, di truyền người, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-twins/twin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function sperm(x, y) { return path('M' + (x - 26) + ',' + y + ' Q' + (x - 20) + ',' + (y - 8) + ' ' + (x - 14) + ',' + y + ' L' + (x - 7) + ',' + y, DG, 4) + ball(x, y, 7, WH); }
  function baby(x, y, c) { return ball(x, y - 18, 14, c) + '<path d="M' + (x - 14) + ',' + (y + 34) + ' V' + (y + 12) + ' Q' + x + ',' + (y - 4) + ' ' + (x + 14) + ',' + (y + 12) + ' V' + (y + 34) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figHook = q2(baby(78, 58, '#d6a37a') + baby(130, 58, '#fde3c8'));

  /* learning part 1 */
  var figOne = mid(sperm(82, 62) + ball(122, 62, 28, '#fecdd3'));
  var figSplit = mid(ball(74, 62, 18, SB) + path('M98,54 L114,40 M98,72 L114,86', DG, 5) + ball(136, 34, 15, SB) + ball(136, 92, 15, SB));
  var figTwo = mid(sperm(86, 34) + ball(122, 34, 18, '#fecdd3') + sperm(86, 88) + ball(122, 88, 18, '#bbf7d0'));

  /* learning part 2 */
  var figHerit = mid(ball(76, 62, 20, '#fecdd3') + ball(132, 62, 20, '#fecdd3') + path('M104,20 V34 M104,50 V66 M104,82 V98', GY, 4));
  var figRare = mid([0, 1, 2, 3, 4].map(function (i) { return ball(62 + i * 21, 42, 7, i === 2 ? PK : GY) + ball(62 + i * 21, 82, 7, GY); }).join(''));
  var figPlac = mid('<path d="M54,24 H98 V100 H54 Z" fill="#fff1f2" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 72, 12, SB) + rect(62, 28, 28, 12, RD, 5) + '<path d="M110,24 H154 V100 H110 Z" fill="#fff1f2" stroke="' + INK + '" stroke-width="3"/>' + ball(132, 72, 12, SB) + rect(118, 28, 28, 12, RD, 5));

  /* learning part 3 */
  var figPrint = mid([76, 132].map(function (x, i) { return path('M' + (x - 18) + ',92 V60 Q' + x + ',' + (i ? 14 : 22) + ' ' + (x + 18) + ',60 V92 M' + (x - 6) + ',92 V66 Q' + x + ',' + (i ? 46 : 54) + ' ' + (x + 6) + ',66 V92', BL, 4); }).join(''));
  var figLife = mid(path('M104,104 V70 M104,70 L70,36 M104,70 L138,36', GN, 6) + ball(70, 32, 11, SB) + ball(138, 32, 11, SB));

  /* questions */
  var figC1 = q2(ball(78, 62, 20, '#fecdd3') + ball(132, 62, 20, '#bbf7d0'));
  var figC2 = q2(baby(78, 58, '#fcd9b6') + ball(128, 34, 11, '#fecdd3') + ball(128, 82, 11, '#fecdd3'));
  var figP1 = q2(sperm(92, 38) + sperm(92, 86) + ball(130, 62, 20, '#fecdd3'));
  var figP2 = q2(ball(90, 62, 24, SB) + ball(120, 62, 24, SB));
  var figP3 = q2(baby(78, 58, '#fcd9b6') + baby(130, 58, '#fcd9b6'));
  var figP4 = q2(rect(66, 40, 76, 60, WH, 4) + path('M92,70 H116 M104,58 V82', RD, 7));
  var figP5 = ABC;
  var figP6 = q2(rect(58, 26, 40, 34, SB, 3) + rect(110, 26, 40, 34, PK, 3) + rect(58, 70, 40, 34, SB, 3) + rect(110, 70, 40, 34, PK, 3));
  var figA1 = q2(rect(78, 20, 52, 86, WH, 8) + ball(104, 60, 15, '#fcd9b6'));
  var figA2 = q2(rect(56, 34, 42, 60, WH, 2) + rect(110, 34, 42, 60, WH, 2) + path('M66,74 L78,54 L90,74 M120,74 L132,54 L144,74', BL, 4));
  var figA3 = q2(rect(58, 30, 42, 56, WH, 2) + rect(110, 30, 42, 56, WH, 2) + path('M68,48 H90 M68,62 H90 M120,48 H142 M120,62 H134', DG, 4));
  var figSummary = figSplit;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-twins',
    version: 1,
    minutes: 45,
    summary: q('Cùng trứng: một hợp tử tách làm hai, DNA gần như y hệt. Khác trứng: hai trứng gặp hai tinh trùng, giống nhau như anh chị em thường.', 'Identical twins: one zygote splits, so DNA nearly matches. Fraternal: two eggs meet two sperm, as alike as any siblings.'),
    terms: [q('hợp tử', 'zygote'), q('sinh đôi cùng trứng', 'identical twins'), q('sinh đôi khác trứng', 'fraternal twins'), q('bánh nhau', 'placenta')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sức khỏe Vàng TV', verified: '2026-12-27', title: q('Cùng trứng hay khác trứng: làm sao biết?', 'Identical or fraternal: how to tell (Vietnamese)'), url: 'https://www.youtube.com/watch?v=N2QEO0ONwfo' },
      { kind: 'video', lang: 'en', source: 'Henrik’s Lab', verified: '2026-12-27', title: q('Sinh đôi một hợp tử và hai hợp tử (tiếng Anh)', 'Monozygotic and dizygotic twins'), url: 'https://www.youtube.com/watch?v=hJOh4ov9x8E' }
    ],
    steps: {
      hook: {
        scenario: q('Dì của Lan vừa sinh đôi, hai bé trai. Cả nhà kéo tới coi. Một bé da ngăm, tóc xoăn tít. Bé kia da trắng, tóc thẳng lơ thơ. Bà cố đeo kính lên, tháo ra, đeo lên lại: “Sinh đôi gì mà chẳng giống nhau miếng nào vậy?”', 'Lan’s aunt has just had twin boys. The whole family comes to look. One has brown skin and tight curls. The other is pale with a few straight hairs. Great-grandma puts her glasses on, takes them off, puts them on again: “What sort of twins look nothing alike?”'),
        prompt: q('Vì sao hai bé sinh đôi mà khác nhau vậy?', 'Why are these twins so different?'),
        figure: { svg: figHook, alt: q('Hai em bé có màu da khác nhau.', 'Two babies with different skin tones.') },
        options: [
          { text: q('Bệnh viện trao nhầm một bé', 'The hospital mixed up a baby') },
          { text: q('Một bé giành hết đồ ăn trong bụng', 'One took all the food in the womb') },
          { text: q('Hai bé đến từ hai trứng khác nhau', 'They came from two different eggs') }
        ],
        answer: 2,
        reveal: q('Hai bé đến từ hai trứng khác nhau. Lần đó cơ thể dì cho rụng hai trứng, mỗi trứng gặp một tinh trùng. Vậy là hai hợp tử, hai bộ gene riêng. Hai bé chỉ như hai anh em bình thường, tình cờ ở chung bụng mẹ một lượt.', 'They came from two different eggs. That month their mother released two eggs, and each met its own sperm. So there were two zygotes with two sets of genes. They are ordinary brothers who happened to share the womb.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-twins/twin-lab',
        tasks: [
          { id: 'b12tw-t1', auto: true, text: q('Mở Manh mối sinh đôi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Twin clues. Get 4 cases right on the first guess.') },
          { id: 'b12tw-t2', auto: true, text: q('Mở Chơi với bạn sinh đôi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Friends with twins. Get 4 cases right on the first guess.') },
          { id: 'b12tw-t3', auto: false, text: q('Xin coi hình hồi nhỏ của hai anh chị em trong nhà hay nhà quen. Tìm ba điểm giống, ba điểm khác rồi đánh dấu.', 'Ask to see baby photos of two siblings you know. Find three things alike and three different, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai đường, hai kiểu', 'Two roads, two kinds'), items: [
              { svg: figOne, alt: q('Một tinh trùng tới một trứng.', 'One sperm reaching one egg.'), text: q('Thường thì **một trứng** gặp **một tinh trùng**, thành **một hợp tử**, rồi thành một em bé.', 'Usually **one egg** meets **one sperm**, making **one zygote** and then one baby.') },
              { svg: figSplit, alt: q('Một cụm tế bào tách làm hai.', 'One ball of cells splitting in two.'), text: q('Đôi khi cụm tế bào non **tách làm hai**. Đó là cặp **cùng trứng**: chung một bộ gene ban đầu.', 'At times the young ball of cells **splits in two**. That is an **identical** pair: one starting set of genes.') },
              { svg: figTwo, alt: q('Hai tinh trùng, hai trứng khác màu.', 'Two sperm and two eggs.'), text: q('Có khi **hai trứng** rụng cùng lúc, gặp **hai tinh trùng**. Đó là cặp **khác trứng**.', 'Sometimes **two eggs** are released together and meet **two sperm**. That is a **fraternal** pair.') }
          ] },
          { type: 'check', question: mc('b12tw-c1', 'predict',
            q('Hai em bé lớn lên từ hai trứng, hai tinh trùng khác nhau, nhưng nằm chung bụng mẹ. Về gene, hai bé giống nhau cỡ nào?', 'Two babies grow from two eggs and two different sperm, but share one womb. How alike are their genes?'),
            [
              [q('Y hệt nhau', 'Exactly alike'), q('Mỗi trứng có mang đúng bộ gene như trứng kia không?', 'Does each egg carry the very same genes?')],
              [q('Như anh chị em thường', 'Like any siblings'), q('Trung bình giống khoảng một nửa phần gene hay khác nhau giữa người với người.', 'On average they share about half of the genes that vary between people.'), true],
              [q('Không giống gì hết', 'Not alike at all'), q('Hai bé có chung ba mẹ không?', 'Do they have the same parents?')],
              [q('Giống nhau vì chín tháng nằm cạnh nhau, chán quá nên hai bé ngồi chép gene của nhau cho hết giờ', 'Alike, because after nine dull months side by side they copied out each other’s genes to pass the time'), q('Nằm cạnh nhau có đổi được gene không?', 'Does lying side by side change genes?')]
            ],
            q('Chung bụng mẹ chỉ là chung chỗ ở, không phải chung bộ gene.', 'Sharing a womb is sharing a home, not a set of genes.'),
            { svg: figC1, alt: q('Hai trứng khác màu.', 'Two eggs of different colours.') }) },
          { type: 'chain', title: q('Ai hay có sinh đôi?', 'Who tends to have twins?'), items: [
              { svg: figHerit, alt: q('Hai trứng cạnh nhau.', 'Two eggs side by side.'), text: q('Có người dễ rụng **hai trứng** một lần. Tính này **có phần do gene**, và tăng theo **tuổi mẹ**.', 'Some people tend to release **two eggs** at once. It is **partly genetic** and rises with the **mother’s age**.') },
              { svg: figRare, alt: q('Mười chấm, một chấm hồng.', 'Ten dots, one of them pink.'), text: q('Cặp **cùng trứng** thì **hiếm** và gần như **nơi nào cũng bằng nhau**. Chưa ai rõ **vì sao** phôi tách.', '**Identical** pairs are **rare**, at about the **same rate everywhere**. Nobody yet knows **why** an embryo splits.') },
              { svg: figPlac, alt: q('Hai phôi, mỗi phôi có bánh nhau riêng.', 'Two embryos, each with its own placenta.'), text: q('Tách **sớm** thì mỗi bé có **bánh nhau riêng**. Tách **trễ hơn** thì **dùng chung**.', 'Split **early** and each has its **own placenta**. Split **later** and they **share** one.') }
          ] },
          { type: 'check', question: mc('b12tw-c2', 'explain',
            q('Nhà kia có nhiều cặp sinh đôi khác trứng bên ngoại. Vì sao người ta để ý bên ngoại của mẹ hơn là bên nội của ba?', 'A family has many fraternal twins on the mother’s side. Why does her side matter more here than the father’s?'),
            [
              [q('Bên ngoại đông hơn', 'Her side is bigger'), q('Đông người hơn thì trứng có rụng nhiều hơn không?', 'Do more relatives mean more eggs?')],
              [q('Ba không cho con gene nào', 'Fathers give no genes'), q('Con nhận gene từ mấy người?', 'How many people does a child get genes from?')],
              [q('Số trứng rụng tuỳ cơ thể mẹ', 'Her body sets the egg count'), q('Ba có thể truyền gene đó cho con gái, rồi tới đời cháu mới thấy.', 'A father can pass the gene to a daughter, and it shows a generation later.'), true],
              [q('Bên nội đã giao hẹn từ đời ông cố là chỉ lo chuyện nấu ăn đám giỗ, không nhận thêm việc nào khác nữa', 'His side agreed back in great-grandad’s day to handle cooking for family feasts and take on no other jobs'), q('Gene có biết giao hẹn không?', 'Can genes make a deal?')]
            ],
            q('Còn cặp cùng trứng thì hầu như không theo dòng họ.', 'Identical twins, though, hardly ever run in families.'),
            { svg: figC2, alt: q('Người mẹ và hai trứng.', 'A mother and two eggs.') }) },
          { type: 'chain', title: q('Cùng gene, vẫn là hai người', 'Same genes, still two people'), items: [
              { svg: figPrint, alt: q('Hai dấu vân tay khác nhau.', 'Two different fingerprints.'), text: q('**Vân tay** hình thành trong bụng mẹ, chịu ảnh hưởng từng chỗ nằm. Vì vậy cặp cùng trứng **vẫn khác vân tay**.', '**Fingerprints** form in the womb, shaped by tiny local differences. So identical twins **still differ** there.') },
              { svg: figLife, alt: q('Một thân cây chia hai nhánh.', 'One stem with two branches.'), text: q('Mỗi lần chép DNA có thể có **lỗi nhỏ**. Thêm **cuộc sống riêng**, hai người càng lớn càng khác.', 'Each DNA copy may carry **small errors**. Add **separate lives**, and the two drift further apart.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể hai kiểu chính. Thật ra còn vài kiểu trung gian rất hiếm.', 'We describe the two main kinds. A few very rare in-between kinds also exist.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có mấy trứng, mấy tinh trùng, và tách ra lúc nào?', 'Ask: how many eggs, how many sperm, and when did the split come?') },
        keyPoints: [
          { svg: figSplit, alt: q('Cùng trứng: một hợp tử tách làm hai.', 'Identical: one zygote splits in two.'), text: q('DNA gần như y hệt.', 'DNA is almost the same.') },
          { svg: figTwo, alt: q('Khác trứng: hai trứng, hai tinh trùng.', 'Fraternal: two eggs and two sperm.'), text: q('Giống nhau như anh chị em.', 'As alike as siblings.') },
          { svg: figLife, alt: q('Cùng gene vẫn là hai con người.', 'Same genes, yet two people.'), text: q('Mỗi người một cuộc đời.', 'Each has a life of their own.') }
        ],
        links: [
          { lesson: 'b12-human-genetics', note: q('Con đã gặp các cặp sinh đôi khi người ta so sánh gene và môi trường. Bài này kể xem họ từ đâu ra.', 'You met twins when people weigh genes against surroundings. This lesson tells where twins come from.') }
        ]
      },
      practice: {
        questions: [
          mc('b12tw-p1', 'find-error',
            q('Bạn nói: “Sinh đôi khác trứng là một trứng gặp hai tinh trùng.” Nhầm ở đâu?', 'A friend says, “Fraternal twins are one egg meeting two sperm.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tên gọi “khác trứng” nói lên điều gì?', 'What does “two-egg” tell you?')],
              [q('Phải nói là không có tinh trùng', 'It should say no sperm'), q('Trứng một mình có thành em bé không?', 'Does an egg alone become a baby?')],
              [q('Phải nói là ba trứng', 'It should say three eggs'), q('Có mấy em bé?', 'How many babies are there?')],
              [q('Có hai trứng cùng rụng, mỗi trứng gặp một tinh trùng riêng, thành hai hợp tử', 'Two eggs are released, each meets a sperm of its own, and two zygotes form'), q('Một trứng nhận hai tinh trùng thì thừa nhiễm sắc thể, thường không lớn được.', 'One egg with two sperm has extra chromosomes and rarely survives.'), true]
            ],
            q('Trứng vừa thụ tinh thì vỏ đổi ngay để chặn tinh trùng tới sau.', 'Once fertilised, the egg’s coat changes at once to block latecomers.'),
            { svg: figP1, alt: q('Hai tinh trùng và một trứng.', 'Two sperm and one egg.') }),
          mc('b12tw-p2', 'what-if',
            q('Giả sử cụm tế bào bắt đầu tách rất trễ, gần hai tuần sau thụ tinh, và tách không trọn. Điều gì có thể xảy ra?', 'Suppose the ball of cells begins to split very late, nearly two weeks after fertilisation, and never finishes. What may happen?'),
            [
              [q('Hai bé thành khác trứng', 'They become fraternal'), q('Ban đầu có mấy hợp tử?', 'How many zygotes were there?')],
              [q('Thành ba bé', 'There are three babies'), q('Tách dở dang thì ra thêm người không?', 'Does half a split add a person?')],
              [q('Hai bé sinh ra dính liền nhau', 'The babies are born joined'), q('Trường hợp này rất hiếm. Có cặp được mổ tách thành công.', 'This is very rare. Some pairs are separated by surgery.'), true],
              [q('Hai bé cãi nhau giành phần, phải nhờ bà mụ đứng ra chia đều từng tế bào một cho công bằng', 'They quarrel over shares, so a fairy midwife has to deal out the cells one at a time to be fair'), q('Cụm tế bào có biết cãi nhau không?', 'Can a ball of cells quarrel?')]
            ],
            q('Càng trễ, các tế bào càng đã có vị trí riêng, nên càng khó tách trọn.', 'The later it is, the more the cells have settled into place, so a clean split is harder.'),
            { svg: figP2, alt: q('Hai cụm tế bào còn dính nhau.', 'Two groups of cells still joined.') }),
          mc('b12tw-p3', 'explain',
            q('Cặp sinh đôi cùng trứng hầu như luôn cùng là trai hoặc cùng là gái. Vì sao?', 'Identical twins are nearly always both boys or both girls. Why?'),
            [
              [q('Do mẹ chọn', 'Their mother chose'), q('Mẹ có chọn được tinh trùng không?', 'Can a mother choose the sperm?')],
              [q('Cả hai nhận cùng một cặp nhiễm sắc thể giới tính từ hợp tử đầu tiên', 'Both got the same pair of sex chromosomes from that first zygote'), q('Tách ra sau khi đã có sẵn XX hoặc XY.', 'The split came after XX or XY was set.'), true],
              [q('Do ăn uống giống nhau', 'They eat alike'), q('Giới tính sinh học có đổi theo món ăn không?', 'Does food change XX or XY?')],
              [q('Do cùng ngày sinh', 'They share a birthday'), q('Cặp khác trứng cũng cùng ngày, sao có trai có gái?', 'Fraternal twins do too, so why are some boy and girl?')]
            ],
            q('Có ngoại lệ cực hiếm, khi một bên mất một nhiễm sắc thể lúc phân bào.', 'There are extremely rare exceptions, when one side loses a chromosome in cell division.'),
            { svg: figP3, alt: q('Hai em bé giống nhau.', 'Two babies that look alike.') }),
          {
            id: 'b12tw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 1 000 ca sinh thì có khoảng 4 cặp cùng trứng. Một vùng có 45 000 ca sinh trong năm. Ước chừng có bao nhiêu cặp cùng trứng?', 'About 4 in every 1 000 births are identical twins. A region has 45 000 births in a year. Roughly how many identical pairs is that?'),
            figure: { svg: figP4, alt: q('Tờ lịch bệnh viện.', 'A hospital chart.') },
            answer: 180, tolerance: 0, unit: q('cặp', 'pairs'),
            commonErrors: [
              { value: 360, feedback: q('Con đang đếm số em bé. Đề hỏi số cặp.', 'You counted babies. The question asks for pairs.') },
              { value: 45, feedback: q('Mỗi nghìn ca có mấy cặp?', 'How many pairs per thousand?') }
            ],
            wrongFeedback: q('Có bao nhiêu nhóm một nghìn ca sinh?', 'How many groups of a thousand births are there?'),
            hint: q('Đếm số nhóm nghìn ca, rồi nhân với số cặp trong mỗi nhóm.', 'Count the thousands, then multiply by the pairs in each.'),
            explain: q('Tỉ lệ này gần như nhau ở mọi nơi trên thế giới.', 'This rate is much the same all over the world.')
          },
          {
            id: 'b12tw-p5', type: 'order', kind: 'predict',
            prompt: q('Một cặp cùng trứng ra đời thế nào? Xếp thứ tự.', 'How does an identical pair come about? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Một tinh trùng vào một trứng', 'One sperm enters one egg') },
              { text: q('Hợp tử phân chia thành cụm tế bào', 'The zygote divides into a ball of cells') },
              { text: q('Cụm tế bào tách làm hai phôi', 'The ball splits into two embryos') },
              { text: q('Hai phôi lớn lên thành hai em bé', 'The two embryos grow into two babies') }
            ],
            wrongFeedback: q('Tách trước hay thụ tinh trước?', 'Which is first: the split or the fertilisation?'),
            hint: q('Gặp nhau, phân chia, tách, lớn lên.', 'Meet, divide, split, grow.'),
            explain: q('Tới nay chưa ai biết chắc vì sao cụm tế bào lại tách.', 'To this day nobody knows for sure why the ball splits.')
          },
          mc('b12tw-p6', 'compute',
            q('Có 64 cặp khác trứng. Mỗi bé có 50% khả năng là trai, không phụ thuộc bé kia. Khoảng bao nhiêu cặp có một trai một gái?', 'There are 64 fraternal pairs. Each baby has a 50% chance of being a boy, whatever the other is. About how many pairs are one boy and one girl?'),
            [
              [q('32 cặp', '32 pairs'), q('Trai trước gái sau, hoặc ngược lại: hai trường hợp.', 'Boy then girl, or the other way round: two cases.'), true],
              [q('16 cặp', '16 pairs'), q('Con mới tính một trường hợp thôi.', 'You counted one of the cases.')],
              [q('48 cặp', '48 pairs'), q('Số này gồm cả cặp hai trai.', 'That includes pairs of two boys.')],
              [q('64 cặp', '64 pairs'), q('Có cặp nào cùng trai không?', 'Are no pairs both boys?')]
            ],
            q('Giống như tung hai đồng xu: một sấp một ngửa chiếm phân nửa.', 'It is like tossing two coins: one head and one tail turns up half the time.'),
            { svg: figP6, alt: q('Bảng bốn ô hai màu.', 'A four-box grid in two colours.') })
        ]
      },
      apply: {
        intro: q('Chiếc điện thoại nhận nhầm người, hai tờ photo, và một câu nói vô ý trong lớp.', 'A phone that knows the wrong face, two photocopies and a careless remark in class.'),
        questions: [
          mc('b12tw-a1', 'real-world',
            q('Lan cài điện thoại mở bằng khuôn mặt. Chị sinh đôi cùng trứng của Lan nhìn vào, máy cũng mở. Lan nên làm gì?', 'Lan’s phone unlocks by face. Her identical twin looks at it, and it opens too. What should Lan do?'),
            [
              [q('Đổi sang mã số riêng, và nói chuyện với chị về đồ riêng tư', 'Switch to a private code and talk with her sister about privacy'), q('Máy so nét mặt, mà hai chị em quá giống.', 'The phone compares faces, and theirs are too close.'), true],
              [q('Bỏ điện thoại luôn', 'Give up the phone'), q('Có cách khoá nào khác không?', 'Is there another way to lock it?')],
              [q('Bắt chị đeo mặt nạ suốt ngày', 'Make her sister wear a mask'), q('Chị có làm gì sai không?', 'Has her sister done wrong?')],
              [q('Làm mặt xấu lúc cài máy, rồi mỗi lần nghe điện thoại phải trợn mắt lè lưỡi đúng y như vậy giữa lớp', 'Pull a silly face at set-up, then cross her eyes and stick out her tongue just so in class for each call'), q('Có tiện khi đang ở trường không?', 'Would that be handy at school?')]
            ],
            q('Người không phải sinh đôi cũng nên có mã số đủ khó đoán.', 'People without a twin should also have a code that is hard to guess.'),
            { svg: figA1, alt: q('Điện thoại hiện khuôn mặt.', 'A phone showing a face.') }),
          mc('b12tw-a2', 'connect',
            q('Con photo một bức vẽ thành hai tờ. Con tô một tờ, tờ kia bị đổ nước. Một tháng sau, hai tờ khác nhau. Giống điều gì trong bài?', 'You photocopy a drawing onto two sheets. You colour one; the other gets wet. A month later they differ. What in the lesson is this like?'),
            [
              [q('Hai trứng cùng rụng', 'Two eggs released'), q('Có mấy bức vẽ gốc?', 'How many originals were there?')],
              [q('Bé trai và bé gái', 'A boy and a girl'), q('Hai tờ lúc đầu có khác nhau không?', 'Did the two sheets differ at first?')],
              [q('Tinh trùng vào trứng', 'Sperm entering an egg'), q('Ở đây có hai thứ nhập thành một không?', 'Do two things become one here?')],
              [q('Chung một bản gốc, rồi mỗi bên gặp chuyện riêng nên khác dần', 'One original, then separate events pull them apart'), q('Khởi đầu giống không có nghĩa là mãi giống.', 'A like start does not mean alike for ever.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tờ giấy nằm im chịu trận, còn con người tự chọn và tự thay đổi.', 'The picture breaks at one point: paper just lies there, while people choose and change themselves.'),
            { svg: figA2, alt: q('Hai tờ giấy có hình giống nhau.', 'Two sheets with the same drawing.') }),
          {
            id: 'b12tw-a3', type: 'open', kind: 'explain',
            prompt: q('Lớp có cặp sinh đôi. Một bạn nói: “Hai đứa y chang nhau mà sao đứa này học dở hơn vậy?” Con nói gì?', 'There are twins in class. Someone says, “You two are exactly the same, so why is this one worse at school?” What do you say?'),
            figure: { svg: figA3, alt: q('Hai tờ bài làm.', 'Two test papers.') },
            points: [
              q('Gene gần giống nhau không làm hai người thành một người.', 'Near-matching genes do not make two people one.'),
              q('Mỗi bạn có sở thích, cách học, chuyện vui buồn riêng.', 'Each has their own interests, ways of learning and ups and downs.'),
              q('Đem ra so trước lớp làm bạn buồn, nên dừng lại.', 'Being compared in public hurts, so stop.')
            ],
            model: q('Con nói: “Ê, đừng nói vậy. Giống mặt chứ đâu có giống người. Bạn này vẽ siêu lắm, bạn kia thì mê toán. Mày với anh mày cũng đâu có bằng điểm nhau, có ai đem ra so đâu.” Rồi con quay qua rủ bạn đang buồn ra chơi.', 'I say, “Hey, do not say that. They share a face, not a life. This one draws brilliantly, that one loves maths. You and your brother do not get the same marks either, and nobody holds that up.” Then I ask the one who looks sad to come out and play.'),
            explain: q('Nhiều cặp sinh đôi kể rằng họ thích được gọi đúng tên mình nhất.', 'Many twins say that what they like best is to be called by their own name.')
          }
        ],
        mission: q('Tung hai đồng xu 20 lần. Ngửa là trai, sấp là gái. Đếm xem có mấy lần ra một trai một gái. Có gần phân nửa không?', 'Toss two coins 20 times. Heads is a boy, tails a girl. Count how often you get one of each. Is it close to half?')
      },
      review: {
        cards: [
          { id: 'b12tw-r1', front: q('Cặp cùng trứng từ mấy hợp tử?', 'How many zygotes make identical twins?'), back: q('Một, rồi tách làm hai.', 'One, which then splits.') },
          { id: 'b12tw-r2', front: q('Cặp khác trứng từ mấy trứng?', 'How many eggs make fraternal twins?'), back: q('Hai trứng và hai tinh trùng.', 'Two eggs and two sperm.') },
          { id: 'b12tw-r3', front: q('Cặp nào có thể một trai một gái?', 'Which kind can be a boy and a girl?'), back: q('Cặp khác trứng.', 'Fraternal twins.') },
          { id: 'b12tw-r4', front: q('Vì sao phôi tách làm hai?', 'Why does an embryo split?'), back: q('Chưa ai biết chắc.', 'Nobody knows for sure.') },
          { id: 'b12tw-r5', front: q('Cặp cùng trứng có cùng vân tay không?', 'Do identical twins share fingerprints?'), back: q('Không.', 'No.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
