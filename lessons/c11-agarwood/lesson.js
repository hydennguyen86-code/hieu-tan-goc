/* Lesson: c11-agarwood — Trầm hương: nhựa tự vệ của cây dó bầu, sesquiterpene, chromone, chưng cất, khói nhang (Hoá học 11, tinh dầu, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-agarwood/resin-lab'].model, D = M.draw;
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
  function log(x, y, w, h, c) { return rect(x, y, w, h, c, 6); }
  function knot(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 20) + ',' + (y - 8) + ' ' + (x + 10) + ',' + (y + 14) + ' Q' + x + ',' + (y + 28) + ' ' + (x - 11) + ',' + (y + 10) + ' Q' + (x - 16) + ',' + (y - 12) + ' ' + x + ',' + (y - 24) + ' Z" fill="#78350f" stroke="' + INK + '" stroke-width="3"/>'; }
  function steam(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 9) + ' ' + x + ',' + (y - 18), '#94a3b8', 4); }
  var figHook = q2(log(62, 74, 84, 26, '#78350f') + steam(82, 62) + steam(104, 58) + steam(126, 62));

  /* learning part 1 */
  var figWound = mid(log(78, 20, 52, 88, '#fef3c7') + path('M92,48 L118,70 M118,48 L92,70', RD, 6));
  var figResin = mid(log(66, 20, 76, 88, '#fef3c7') + knot(104, 62));
  var figYears = mid(log(54, 34, 28, 60, '#fef3c7') + ball(68, 64, 4, '#78350f') + log(90, 34, 28, 60, '#fef3c7') + ball(104, 64, 8, '#78350f') + log(126, 34, 28, 60, '#fef3c7') + '<path d="M130,42 H150 V86 H130 Z" fill="#78350f"/>');

  /* learning part 2 */
  var figSesqui = mid(ball(70, 62, 14, YL) + ball(104, 62, 14, YL) + ball(138, 62, 14, YL) + path('M85,62 H89 M119,62 H123', INK, 5));
  var figChrom = mid('<path d="M74,38 L95,50 V74 L74,86 L53,74 V50 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + path('M96,62 H112', INK, 4) + '<path d="M134,38 L155,50 V74 L134,86 L113,74 V50 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>');
  var figDistil = mid(rect(56, 56, 40, 44, SB, 6) + path('M76,54 V34 H132 V66', DG, 6) + rect(116, 74, 32, 28, YL, 4));

  /* learning part 3 */
  var figFarm = mid(log(84, 20, 40, 88, '#fef3c7') + [34, 52, 70, 88].map(function (y) { return ball(104, y, 5, '#78350f'); }).join(''));
  var figSmoke = mid(rect(98, 56, 8, 48, OR, 2) + steam(102, 48) + [[70, 34], [84, 22], [124, 26], [138, 40], [72, 60], [134, 64]].map(function (p) { return ball(p[0], p[1], 5, GY); }).join(''));

  /* questions */
  var figC1 = q2(log(74, 22, 60, 84, '#a3e635') + path('M104,14 V30', INK, 4));
  var figC2 = q2(rect(66, 78, 76, 16, DG, 3) + log(82, 52, 44, 16, '#78350f') + path('M84,106 V100 M104,106 V100 M124,106 V100', RD, 5));
  var figP1 = q2(log(84, 60, 40, 44, '#fef3c7') + ball(104, 40, 24, '#86efac'));
  var figP2 = q2(log(58, 84, 20, 18, '#fef3c7') + log(94, 84, 20, 18, '#fef3c7') + log(130, 84, 20, 18, '#fef3c7') + path('M60,40 L100,60', DG, 7));
  var figP3 = q2(ball(82, 62, 10, YL) + ball(128, 62, 20, YL));
  var figP4 = q2(log(58, 54, 44, 40, '#78350f') + '<path d="M130,40 Q150,66 130,80 Q112,66 130,40 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP5 = ABC;
  var figP6 = q2(rect(62, 36, 84, 66, SB, 4) + log(92, 18, 24, 14, '#78350f'));
  var figA1 = q2(rect(60, 28, 88, 76, WH, 4) + steam(84, 66) + steam(104, 66) + steam(124, 66) + path('M84,74 V96 M104,74 V96 M124,74 V96', OR, 5));
  var figA2 = q2('<path d="M58,70 Q104,14 150,70 Q104,106 58,70 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 66, 11, WH));
  var figA3 = q2([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var t = i * Math.PI / 4; return ball(Math.round(104 + 32 * Math.cos(t)), Math.round(62 + 32 * Math.sin(t)), 9, '#92400e'); }).join(''));
  var figSummary = figResin;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-agarwood',
    version: 1,
    minutes: 45,
    summary: q('Trầm hương là gỗ dó bầu ngấm nhựa do cây tự vệ khi bị thương. Nhựa có sesquiterpene và chromone, hơ ấm thì toả hương.', 'Agarwood is Aquilaria wood soaked in resin the tree makes when wounded. Its sesquiterpenes and chromones give off scent when warmed.'),
    terms: [q('nhựa cây', 'resin'), q('sesquiterpene', 'sesquiterpene'), q('chromone', 'chromone'), q('chưng cất', 'distillation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xưởng Trầm Hương VTP', verified: '2026-12-27', title: q('Cách tạo trầm hương tự nhiên', 'How natural agarwood forms (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ncC0JGtC1Cc' },
      { kind: 'video', lang: 'en', source: 'DiduKnow', verified: '2026-12-27', title: q('Cây bị thương tạo ra trầm thế nào (tiếng Anh)', 'How a wounded tree creates agarwood'), url: 'https://www.youtube.com/watch?v=f44wnCvBFRk' }
    ],
    steps: {
      hook: {
        scenario: q('Ngày giỗ ông cố, ngoại mở cái hộp thiếc cũ, lấy ra một miếng gỗ đen sì, xấu xí, bé bằng ngón tay. Ngoại đặt nó lên đĩa sứ ấm. Một lát sau, mùi thơm ngọt và ấm lan khắp nhà. Ngoại nói: “Cây khoẻ thì không có thứ này đâu con.”', 'On great-grandad’s memorial day, Gran opens an old tin and takes out an ugly black bit of wood, no bigger than a finger. She sets it on a warm china plate. Soon a sweet, warm scent fills the house. “A healthy tree never has this, dear,” she says.'),
        prompt: q('Vì sao cây khoẻ lại không có?', 'Why does a healthy tree not have it?'),
        figure: { svg: figHook, alt: q('Miếng gỗ đen toả hương.', 'A black piece of wood giving off scent.') },
        options: [
          { text: q('Cây khoẻ ăn hết mùi thơm', 'Healthy trees eat the scent') },
          { text: q('Mùi thơm do người ta tẩm vào', 'People soak the scent in') },
          { text: q('Cây tiết ra nó để chữa vết thương', 'The tree makes it to treat a wound') }
        ],
        answer: 2,
        reveal: q('Cây tiết ra nó để chữa vết thương. Khi cây dó bầu gãy cành hay bị nấm xâm nhập, tế bào quanh đó tạo ra nhựa sẫm màu. Nhựa bịt lối và cản kẻ lạ. Phần gỗ ngấm đầy nhựa ấy là trầm hương.', 'The tree makes it to treat a wound. When an Aquilaria tree loses a branch or fungi get in, cells nearby make a dark resin. It blocks the way and holds back intruders. The wood soaked in that resin is agarwood.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-agarwood/resin-lab',
        tasks: [
          { id: 'c11ag-t1', auto: true, text: q('Mở Cây tiết nhựa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The tree and its resin. Get 4 cases right on the first guess.') },
          { id: 'c11ag-t2', auto: true, text: q('Mở Khói và lửa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Smoke and fire. Get 4 cases right on the first guess.') },
          { id: 'c11ag-t3', auto: false, text: q('Bóp nhẹ một miếng vỏ cam, một lá sả và một lá bạc hà. Mùi nào còn trên tay lâu nhất? Đánh dấu khi có câu trả lời.', 'Pinch some orange peel, a lemongrass leaf and a mint leaf. Which scent stays on your fingers longest? Tick when you know.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vết thương của cây', 'The tree’s wound'), items: [
              { svg: figWound, alt: q('Thân cây có dấu gạch đỏ.', 'A trunk with a red cross.'), text: q('Cây **dó bầu** không chạy đi đâu được. Khi có **vết thương** hay **nấm**, nó phải tự vệ tại chỗ.', 'An **Aquilaria** tree cannot run away. Faced with a **wound** or **fungi**, it must defend itself on the spot.') },
              { svg: figResin, alt: q('Khối nhựa sẫm trong thân gỗ.', 'A dark patch of resin in a trunk.'), text: q('Tế bào sống quanh đó tạo **nhựa**. Nhựa ngấm vào gỗ, **bịt các ống dẫn**, làm chậm kẻ xâm nhập.', 'Living cells nearby make **resin**. It soaks the wood, **plugs the vessels** and slows the invaders.') },
              { svg: figYears, alt: q('Ba khúc gỗ, phần sẫm lớn dần.', 'Three logs with a growing dark part.'), text: q('Nhựa tích lại **rất chậm**. Trong rừng có khi mất **hàng chục năm** mới thành miếng trầm tốt.', 'Resin builds up **very slowly**. In the wild a good piece may take **decades**.') }
          ] },
          { type: 'check', question: mc('c11ag-c1', 'predict',
            q('Một cây dó bầu ba mươi tuổi, khoẻ mạnh, chưa từng gãy cành hay bị đục. Chẻ thân ra thì thấy gì?', 'A thirty-year-old Aquilaria tree is healthy, never broken or bored. What do you see when you split the trunk?'),
            [
              [q('Đầy trầm đen thơm nức', 'Full of dark, fragrant wood'), q('Cây có lý do gì để tiết nhựa chưa?', 'Has the tree had any reason to make resin?')],
              [q('Gỗ trắng, gần như không thơm', 'Pale wood, hardly any scent'), q('Không có vết thương thì không có nhựa.', 'No wound, no resin.'), true],
              [q('Thân rỗng ruột', 'A hollow trunk'), q('Cây khoẻ thì ruột có rỗng không?', 'Would a healthy trunk be hollow?')],
              [q('Một ông tiều phu tí hon đang ngồi uống trà, ngẩng lên hỏi ai mà chẻ nhà người ta không gõ cửa', 'A tiny woodcutter having tea, who looks up and asks who splits a person’s house without knocking first'), q('Trong thân cây có ai ở không?', 'Does anyone live in a trunk?')]
            ],
            q('Vì vậy nhìn bên ngoài rất khó biết cây có trầm hay không.', 'So it is hard to tell from outside if a tree holds agarwood.'),
            { svg: figC1, alt: q('Thân cây xanh khoẻ.', 'A healthy green trunk.') }) },
          { type: 'chain', title: q('Mùi thơm là chất gì?', 'What is the scent?'), items: [
              { svg: figSesqui, alt: q('Ba viên tròn nối nhau.', 'Three linked beads.'), text: q('**Sesquiterpene**: phân tử **15 carbon**, ghép từ **ba mảnh 5 carbon**. Chúng cho mùi gỗ ấm.', '**Sesquiterpenes**: molecules with **15 carbons**, built from **three 5-carbon pieces**. They smell warm and woody.') },
              { svg: figChrom, alt: q('Hai vòng sáu cạnh nối nhau.', 'Two linked six-sided rings.'), text: q('**Chromone**: phân tử có **vòng thơm**. Ở nhiệt độ thường gần như không mùi, **nóng lên** mới vỡ ra chất thơm.', '**Chromones**: molecules with **aromatic rings**. Almost scentless when cool, they break into fragrant bits **when heated**.') },
              { svg: figDistil, alt: q('Nồi nước, ống dẫn, bình hứng dầu vàng.', 'A pot, a pipe and a jar of yellow oil.'), text: q('Muốn lấy **tinh dầu**, người ta ngâm gỗ vụn rồi **chưng cất** với nước rất lâu.', 'To get the **essential oil**, people soak the chips and **distil** them with water for a long time.') }
          ] },
          { type: 'check', question: mc('c11ag-c2', 'explain',
            q('Miếng trầm để nguội chỉ thoang thoảng. Đặt lên đĩa ấm thì thơm khắp phòng. Vì sao?', 'A cold chip of agarwood smells faint. On a warm plate its scent fills the room. Why?'),
            [
              [q('Đĩa có mùi thơm', 'The plate is scented'), q('Đặt miếng gỗ thường lên đĩa có thơm không?', 'Would plain wood on it smell sweet?')],
              [q('Trầm nặng hơn khi nóng', 'It gets heavier when warm'), q('Mùi đi vào mũi bằng cách nào?', 'How does a scent reach the nose?')],
              [q('Nóng lên thì nhiều phân tử thoát ra không khí', 'Warmth sends more molecules into the air'), q('Phân tử chạy nhanh hơn, dễ rời khỏi miếng gỗ.', 'Faster molecules leave the chip more easily.'), true],
              [q('Miếng trầm bị nhột vì ấm quá nên cười, và mỗi lần nó cười thì hơi thở thơm lại phả khắp cả phòng', 'The warm plate tickles the chip, and each time it giggles its sweet breath goes all round the room'), q('Miếng gỗ có biết cười không?', 'Can a piece of wood giggle?')]
            ],
            q('Hơ ấm vừa phải thì thơm mà ít khói hơn là đốt cháy.', 'Gentle warming gives scent with less smoke than burning.'),
            { svg: figC2, alt: q('Miếng trầm trên đĩa ấm.', 'A chip on a warm plate.') }) },
          { type: 'chain', title: q('Trầm ngày nay', 'Agarwood today'), items: [
              { svg: figFarm, alt: q('Thân cây có bốn lỗ khoan.', 'A trunk with four drilled holes.'), text: q('Nay người ta **trồng dó bầu**, rồi **khoan lỗ** và cấy nấm để cây tiết nhựa. Nhờ vậy **bớt phá rừng**.', 'Today people **plant Aquilaria**, then **drill holes** and add fungi so it makes resin. That **spares wild forest**.') },
              { svg: figSmoke, alt: q('Cây nhang và các hạt khói.', 'An incense stick and smoke particles.'), text: q('Đốt nhang thì có mùi thơm, nhưng khói nào cũng chứa **bụi mịn** và **khí độc**. Nên **mở cửa** và thắp ít.', 'Burning incense smells nice, yet all smoke holds **fine dust** and **toxic gases**. **Open a window** and light little.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Nhựa trầm thật có hàng trăm chất. Bài chỉ kể hai nhóm chính. Vai trò của nấm còn đang được bàn.', 'Real resin has hundreds of compounds. We name two main groups. The role of fungi is still debated.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cây làm chất này để làm gì, phân tử lớn cỡ nào, cái gì đẩy nó bay ra?', 'Ask: what does the tree make it for, how big are the molecules, and what sends them into the air?') },
        keyPoints: [
          { svg: figWound, alt: q('Cây khoẻ thì không có trầm.', 'A healthy tree has no agarwood.'), text: q('Phải có vết thương trước.', 'A wound comes first.') },
          { svg: figSesqui, alt: q('Mùi đến từ sesquiterpene và chromone.', 'Scent comes from sesquiterpenes and chromones.'), text: q('Hơ ấm thì toả hương.', 'Warmth releases it.') },
          { svg: figSmoke, alt: q('Khói thơm vẫn là khói.', 'Fragrant smoke is still smoke.'), text: q('Mở cửa và thắp ít.', 'Open up and light little.') }
        ],
        links: [
          { lesson: 'c11-essential-oil', note: q('Con đã biết tinh dầu gồm các terpene dễ bay hơi, lấy ra bằng chưng cất. Ở đây là loại nặng hơn, nằm trong gỗ và khó lấy hơn nhiều.', 'You know essential oils are volatile terpenes taken out by distillation. These are heavier ones, locked in wood and far harder to get.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ag-p1', 'find-error',
            q('Bạn nói: “Trầm hương là tên một loài cây.” Nhầm ở đâu?', 'A friend says, “Agarwood is the name of a kind of tree.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trong rừng dó, cây nào cũng có trầm sao?', 'Does each tree in the forest hold it?')],
              [q('Phải nói là tên một loài hoa', 'It should say a flower'), q('Hoa có nặng và cứng như gỗ không?', 'Is a flower hard as wood?')],
              [q('Phải nói là một loại đá', 'It should say a stone'), q('Đá có cháy và toả hương không?', 'Does stone burn with a scent?')],
              [q('Cây tên là dó bầu; trầm là phần gỗ của nó đã ngấm nhựa quanh vết thương', 'The tree is called Aquilaria; agarwood is the part soaked in resin round a wound'), q('Một cây có thể có chút ít, nhiều, hoặc không có.', 'One tree may hold a little, a lot or none.'), true]
            ],
            q('Kỳ nam là tên người ta gọi loại trầm quý nhất.', 'The most prized grade is called ky nam in Vietnam.'),
            { svg: figP1, alt: q('Một cái cây.', 'A tree.') }),
          mc('c11ag-p2', 'what-if',
            q('Giả sử ai cũng vào rừng đốn mọi cây dó hoang gặp được để tìm trầm. Điều gì xảy ra?', 'Suppose people cut down each wild Aquilaria they meet in search of agarwood. What happens?'),
            [
              [q('Trầm sẽ nhiều hơn mãi', 'Agarwood grows ever more plentiful'), q('Cây con cần bao lâu mới lớn?', 'How long does a seedling need?')],
              [q('Không ảnh hưởng gì', 'No effect'), q('Cây bị đốn còn ra hạt không?', 'Does a felled tree seed?')],
              [q('Mất rừng, mà phần lớn cây chẳng có gì', 'Lost forest, and most trees hold nothing'), q('Cây chưa bị thương thì đốn xuống cũng vô ích.', 'Felling an unwounded tree is pure waste.'), true],
              [q('Cây dó họp nhau lại, đăng báo tìm luật sư rồi kiện từng cái rìu một ra toà án khu rừng', 'The trees hold a meeting, advertise for a lawyer and take each axe in turn to the forest court'), q('Cây có đi kiện được không?', 'Can trees go to court?')]
            ],
            q('Dó bầu hoang đã giảm mạnh, nên nay người ta trồng cây để lấy trầm.', 'Wild trees have fallen sharply in number, so people now plant them.'),
            { svg: figP2, alt: q('Ba gốc cây bị đốn.', 'Three stumps.') }),
          mc('c11ag-p3', 'explain',
            q('Mùi vỏ cam (phân tử 10 carbon) bay hết trong một buổi. Mùi trầm (nhiều phân tử 15 carbon) còn hoài nhiều năm. Vì sao?', 'Orange-peel scent (10-carbon molecules) is gone in an afternoon. Agarwood scent (many 15-carbon molecules) lasts for years. Why?'),
            [
              [q('Cam rẻ hơn trầm', 'Oranges are cheaper'), q('Phân tử có biết giá tiền không?', 'Do molecules know prices?')],
              [q('Phân tử lớn hút nhau mạnh hơn nên khó bay hơi hơn', 'Larger molecules attract each other more, so they evaporate less'), q('Thêm vào đó, nhựa còn nằm kín trong thớ gỗ.', 'Besides, the resin is locked in the grain.'), true],
              [q('Vỏ cam mỏng hơn', 'Peel is thinner'), q('Bóp vỏ cam ra dầu, dầu có bay nhanh không?', 'Squeeze out the oil. Does it still go fast?')],
              [q('Trầm có màu sẫm', 'Agarwood is dark'), q('Màu có giữ được mùi không?', 'Does colour hold scent?')]
            ],
            q('Người làm nước hoa dùng loại lâu bay này làm mùi nền.', 'Perfumers use such slow leavers as the base note.'),
            { svg: figP3, alt: q('Phân tử nhỏ và phân tử lớn.', 'A small molecule and a large one.') }),
          {
            id: 'c11ag-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chưng cất 20 kg gỗ trầm vụn, lượng tinh dầu thu được bằng 0,15% khối lượng gỗ. Được bao nhiêu gam tinh dầu?', 'You distil 20 kg of agarwood chips. The oil you get is 0.15% of the mass of the wood. How many grams of oil is that?'),
            figure: { svg: figP4, alt: q('Gỗ vụn và giọt dầu.', 'Wood chips and a drop of oil.') },
            answer: 30, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 3000, feedback: q('Con quên dấu phần trăm rồi.', 'You forgot the per cent sign.') },
              { value: 0.03, feedback: q('Đó là kilôgam. Đề hỏi gam.', 'That is kilograms. The question asks for grams.') }
            ],
            wrongFeedback: q('Đổi khối lượng gỗ ra gam trước.', 'Change the wood to grams first.'),
            hint: q('Nhân khối lượng gỗ với số phần trăm, rồi chia cho một trăm.', 'Multiply the mass by the per cent figure, then divide by a hundred.'),
            explain: q('Ít như vậy nên tinh dầu trầm rất đắt.', 'So little oil is why it costs so much.')
          },
          {
            id: 'c11ag-p5', type: 'order', kind: 'predict',
            prompt: q('Trầm hình thành thế nào? Xếp thứ tự.', 'How does agarwood form? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cây bị gãy cành hay bị đục', 'A branch snaps or something bores in') },
              { text: q('Tế bào sống quanh đó tiết nhựa', 'Living cells nearby make resin') },
              { text: q('Nhựa lấp dần các ống dẫn', 'Resin slowly fills the vessels') },
              { text: q('Vùng gỗ ấy sẫm màu và nặng', 'That wood turns dark and heavy') }
            ],
            wrongFeedback: q('Cây có tiết nhựa trước khi bị thương không?', 'Does the tree make resin before it is hurt?'),
            hint: q('Bị thương, tiết ra, lấp đầy, sẫm lại.', 'Hurt, make, fill, darken.'),
            explain: q('Trong tự nhiên việc này mất nhiều năm.', 'In nature this takes many years.')
          },
          mc('c11ag-p6', 'compute',
            q('Một miếng trầm nặng 75 g, thể tích 60 cm³. Khối lượng riêng là bao nhiêu, thả vào nước (1 g/cm³) thì sao?', 'A piece of agarwood has a mass of 75 g and a volume of 60 cm³. What is its density, and what does it do in water (1 g/cm³)?'),
            [
              [q('1,25 g/cm³, chìm', '1.25 g/cm³, sinks'), q('Lớn hơn của nước.', 'That is more than water.'), true],
              [q('0,8 g/cm³, nổi', '0.8 g/cm³, floats'), q('Con chia ngược rồi.', 'You divided the wrong way round.')],
              [q('15 g/cm³, chìm', '15 g/cm³, sinks'), q('Con đã trừ. Phải làm phép gì?', 'You subtracted. Which operation is it?')],
              [q('1,25 g/cm³, lơ lửng', '1.25 g/cm³, hovers'), q('Nặng hơn nước cùng thể tích thì sao?', 'What if it outweighs the same volume of water?')]
            ],
            q('Chữ “trầm” có nghĩa là chìm. Gỗ dó thường thì nhẹ và nổi.', 'The Vietnamese word “tram” means “to sink”. Plain Aquilaria wood is light and floats.'),
            { svg: figP6, alt: q('Miếng trầm trên chậu nước.', 'A piece above a tank of water.') })
        ]
      },
      apply: {
        intro: q('Khói nhang trong phòng kín, viên ngọc trai, và chiếc vòng “hết bệnh”.', 'Incense in a closed room, a pearl and a bracelet that “cures all”.'),
        questions: [
          mc('c11ag-a1', 'real-world',
            q('Ngày giỗ, cả nhà thắp nhang trong phòng đóng cửa bật máy lạnh. Em Lan bị hen, bắt đầu ho và thở khò khè. Lan làm gì?', 'On a memorial day the family lights incense in a closed, air-conditioned room. Lan’s brother has asthma and starts to cough and wheeze. What should Lan do?'),
            [
              [q('Đưa em ra chỗ thoáng, báo người lớn lấy thuốc xịt và mở cửa', 'Take him to fresh air, get an adult to bring his inhaler and open up'), q('Khói nhang có bụi mịn, dễ làm cơn hen nổi lên.', 'Incense smoke holds fine dust that can set off asthma.'), true],
              [q('Bật máy lạnh mạnh hơn', 'Turn the cooling up'), q('Máy lạnh thường có đưa khói ra ngoài không?', 'Does it usually send smoke outside?')],
              [q('Dặn em nín thở', 'Tell him to hold his breath'), q('Em đang thiếu hơi, nín thở được bao lâu?', 'He is short of breath. For how long?')],
              [q('Thắp thêm nguyên bó nữa rồi khấn thật to để khói biết điều mà tự động tránh xa em ra', 'Light another whole bundle and pray very loudly so the smoke will be polite and drift away from him'), q('Thêm nhang thì khói nhiều hay ít?', 'Does more incense mean more smoke or less?')]
            ],
            q('Xịt thuốc rồi mà em vẫn khó thở, tím môi hay không nói được trọn câu thì gọi 115.', 'If the inhaler does not help, or his lips turn blue or he cannot finish a sentence, call 115.'),
            { svg: figA1, alt: q('Phòng kín có ba cây nhang.', 'A closed room with three sticks.') }),
          mc('c11ag-a2', 'connect',
            q('Có hạt lạ lọt vào mình con trai. Nó khó chịu, bọc hạt đó hết lớp này tới lớp khác. Nhiều năm sau người ta được viên ngọc. Giống điều gì trong bài?', 'Something gets inside an oyster. Bothered, it wraps the thing in layer upon layer. Years later there is a pearl. What in the lesson is this like?'),
            [
              [q('Hơ ấm cho thơm', 'Warming for scent'), q('Có ai hơ nóng con trai không?', 'Is anyone heating the oyster?')],
              [q('Chưng cất lấy tinh dầu', 'Distilling the oil'), q('Có hơi nước nào ở đây không?', 'Is there any steam here?')],
              [q('Miếng gỗ nặng chìm xuống', 'Heavy wood sinking'), q('Câu này nói về nổi chìm hay về nguồn gốc?', 'Is this about floating or about origin?')],
              [q('Sinh vật tự vệ trước chỗ đau, lâu ngày để lại thứ con người quý', 'A living thing guards a sore spot and in time leaves something people treasure'), q('Nó làm vì mình, không phải vì chúng ta.', 'It does so for itself, not for us.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ngọc là khoáng calcium carbonate, còn trầm là gỗ ngấm nhựa hữu cơ.', 'The picture breaks at one point: pearl is the mineral calcium carbonate, while agarwood is wood soaked in organic resin.'),
            { svg: figA2, alt: q('Con trai có viên ngọc.', 'An oyster with a pearl.') }),
          {
            id: 'c11ag-a3', type: 'open', kind: 'explain',
            prompt: q('Người bán rong chào vòng trầm hai chục ngàn: “Trầm rừng thật, đeo là hết bệnh!” Bạn con móc tiền ra mua. Con nói gì?', 'A street seller offers a bracelet for the price of a snack: “Real wild agarwood, wear it and all illness goes!” Your friend reaches for the money. What do you say?'),
            figure: { svg: figA3, alt: q('Vòng tay hạt gỗ.', 'A bracelet of wooden beads.') },
            points: [
              q('Trầm thật hiếm và đắt, giá đó thường là gỗ tẩm mùi.', 'Real agarwood is rare and dear; at that price it is likely scented wood.'),
              q('Chưa có bằng chứng đeo vòng trầm chữa được bệnh.', 'There is no evidence that wearing it cures illness.'),
              q('Thích thì mua vì đẹp; có bệnh thì đi khám.', 'Buy it if it looks nice; for illness, see a doctor.')
            ],
            model: q('Con kéo tay bạn, nói nhỏ: “Trầm thật mắc lắm, cục bé xíu cũng bạc triệu, làm gì có giá này. Chắc gỗ thường ngâm mùi thôi. Còn vụ hết bệnh thì tao chịu. Mày thấy đẹp thì mua đeo chơi, chứ đừng đem về nói ngoại bỏ thuốc nha.”', 'I pull my friend aside and whisper, “Real agarwood costs a fortune, even a tiny bit. No way it is this cheap. It is probably plain wood soaked in scent. And curing illness? Come on. Buy it if you think it is pretty, but do not go home and tell your gran to stop her medicine.”'),
            explain: q('Vòng tẩm hương liệu có thể làm da ngứa; thấy ngứa thì tháo ra.', 'Scented beads can make skin itch; if so, take them off.')
          }
        ],
        mission: q('Lấy hai chén nhỏ, mỗi chén một lát vỏ cam. Rót nước ấm vào một chén, nước nguội vào chén kia. Chén nào thơm hơn?', 'Take two small bowls with a slice of orange peel in each. Add warm water to one and cool water to the other. Which smells stronger?')
      },
      review: {
        cards: [
          { id: 'c11ag-r1', front: q('Trầm hương là gì?', 'What is agarwood?'), back: q('Gỗ dó bầu ngấm nhựa quanh vết thương.', 'Aquilaria wood soaked in resin round a wound.') },
          { id: 'c11ag-r2', front: q('Cây tạo nhựa để làm gì?', 'Why does the tree make resin?'), back: q('Bịt vết thương, cản nấm.', 'To plug the wound and hold back fungi.') },
          { id: 'c11ag-r3', front: q('Sesquiterpene có mấy carbon?', 'How many carbons has a sesquiterpene?'), back: q('15 carbon.', '15 carbons.') },
          { id: 'c11ag-r4', front: q('Vì sao hơ ấm thì thơm hơn?', 'Why does warming bring out the scent?'), back: q('Nhiều phân tử thoát ra không khí hơn.', 'More molecules leave for the air.') },
          { id: 'c11ag-r5', front: q('Thắp nhang thế nào cho an toàn?', 'How do you burn incense safely?'), back: q('Thắp ít, mở cửa, cắm vào cát, xa rèm.', 'Light little, open a window, stand it in sand, away from curtains.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
