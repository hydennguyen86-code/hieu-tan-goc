/* Lesson: b12-cuckoo — Cúc cu và tu hú đẻ nhờ: kí sinh, trứng giả, đồng tiến hoá, bản năng (Sinh học 12, quần xã, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-cuckoo/nest-lab'].model, D = M.draw;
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
  function egg(x, y, r, c) { return '<path d="M' + (x - r) + ',' + y + ' Q' + (x - r) + ',' + (y - r * 1.7) + ' ' + x + ',' + (y - r * 1.7) + ' Q' + (x + r) + ',' + (y - r * 1.7) + ' ' + (x + r) + ',' + y + ' Q' + (x + r) + ',' + (y + r) + ' ' + x + ',' + (y + r) + ' Q' + (x - r) + ',' + (y + r) + ' ' + (x - r) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function spots(x, y) { return ball(x - 4, y - 5, 2, INK) + ball(x + 4, y - 2, 2, INK) + ball(x - 1, y + 3, 2, INK); }
  function nest(x, y, w) { return '<path d="M' + (x - w) + ',' + y + ' Q' + (x - w + 6) + ',' + (y + 32) + ' ' + x + ',' + (y + 32) + ' Q' + (x + w - 6) + ',' + (y + 32) + ' ' + (x + w) + ',' + y + ' Z" fill="#a16207" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - w + 12) + ',' + (y + 12) + ' L' + (x + w - 14) + ',' + (y + 18), '#713f12', 3); }
  function bird(x, y, k, c, open) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return '<path d="M' + p(-22, 4) + ' Q' + p(-8, -12) + ' ' + p(8, -4) + ' Q' + p(16, 14) + ' ' + p(-2, 16) + ' Q' + p(-14, 14) + ' ' + p(-22, 4) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 10 * k, y - 8 * k, 8 * k, c) + ball(x + 12 * k, y - 10 * k, 1.6 * k, INK) + (open ? '<path d="M' + p(17, -10) + ' L' + p(29, -17) + ' L' + p(22, -8) + ' L' + p(29, -1) + ' L' + p(17, -5) + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2"/>' : '<path d="M' + p(17, -11) + ' L' + p(26, -7) + ' L' + p(17, -4) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>'); }
  var figHook = q2(nest(82, 74, 26) + bird(80, 62, 1.1, GY, true) + bird(132, 32, 0.7, YL));

  /* learning part 1 */
  var figLay = mid(nest(110, 66, 38) + egg(92, 58, 9, SB) + egg(112, 58, 9, SB) + egg(131, 56, 11, WH) + bird(80, 28, 0.9, GY));
  var figPair = mid(bird(82, 54, 0.9, GY) + bird(132, 56, 0.7, YL) + path('M80,86 V102 M72,94 H88', GN, 5) + path('M124,94 H140', RD, 5));
  var figEarly = mid(rect(60, 36, 58, 14, OR, 3) + rect(60, 70, 84, 14, SB, 3) + path('M60,24 V98 M60,98 H152', INK, 4));

  /* learning part 2 */
  var figMimic = mid(egg(82, 66, 16, SB) + spots(82, 62) + egg(126, 66, 19, SB) + spots(126, 62));
  var figReject = mid(nest(90, 64, 32) + egg(80, 56, 8, SB) + egg(98, 56, 8, SB) + egg(142, 88, 9, WH) + path('M112,44 Q136,40 141,66 M133,60 L142,69 L148,58', RD, 4));
  var figRace = mid(path('M62,96 V80 H84 V62 H106 V44 H128 V26 H150', DG, 6) + ball(74, 68, 6, YL) + ball(96, 50, 6, GY) + ball(118, 32, 6, YL));

  /* learning part 3 */
  var figKoel = mid(nest(104, 70, 42) + bird(82, 56, 0.75, DG, true) + bird(120, 58, 0.65, YL, true));
  var figBalance = mid(path('M60,96 Q74,30 90,66 Q106,102 122,62 Q134,34 150,60', YL, 5) + path('M60,102 Q80,64 98,84 Q116,102 132,78 Q142,66 150,76', DG, 5));

  /* questions */
  var figC1 = q2(nest(104, 68, 42) + egg(78, 60, 9, SB) + egg(130, 60, 9, SB) + '<path d="M92,68 Q90,50 104,48 Q118,50 116,68 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 44, 7, PK));
  var figC2 = q2(nest(104, 62, 42) + egg(82, 54, 9, SB) + egg(104, 54, 9, SB) + egg(127, 53, 11, WH));
  var figP1 = q2(bird(104, 62, 1.4, GY));
  var figP2 = q2(egg(76, 60, 13, SB) + path('M70,50 L82,56 M69,60 H83', INK, 3) + egg(106, 60, 13, SB) + spots(106, 56) + egg(136, 60, 13, SB) + path('M136,46 V66', INK, 3));
  var figP3 = q2(bird(88, 66, 1.5, GY, true) + path('M140,30 L150,24 M142,46 H152 M140,62 L150,68', OR, 4));
  var figP4 = q2([64, 84, 104, 124, 144].map(function (x) { return egg(x, 68, 8, WH); }).join(''));
  var figP5 = ABC;
  var figP6 = q2(nest(78, 32, 18) + nest(130, 32, 18) + nest(78, 72, 18) + nest(130, 72, 18));
  var figA1 = q2(path('M56,102 H152 M104,102 V88', INK, 5) + nest(104, 56, 36) + bird(98, 46, 0.8, DG, true));
  var figA2 = q2('<path d="M62,42 H112 V78 H62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M62,42 L87,62 L112,42', INK, 3) + '<path d="M126,38 L139,32 L152,38 V60 Q150,76 139,84 Q128,76 126,60 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>');
  var figA3 = q2(ball(70, 50, 11, SK) + rect(59, 63, 22, 30, BL, 5) + ball(110, 50, 11, SK) + rect(99, 63, 22, 30, OR, 5) + ball(142, 60, 9, SK) + rect(133, 71, 18, 22, GN, 4));
  var figSummary = figRace;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-cuckoo',
    version: 1,
    minutes: 45,
    summary: q('Cúc cu đẻ trứng vào tổ chim khác để được nuôi giùm. Trứng giả ngày càng giống, chủ nhà ngày càng tinh: hai bên cùng tiến hoá. Đó là bản năng, không phải ác ý.', 'Cuckoos lay in other birds’ nests and get their chicks raised. Fakes get better and hosts get sharper: both evolve together. It is instinct, not malice.'),
    terms: [q('kí sinh đẻ nhờ', 'brood parasitism'), q('vật chủ', 'host'), q('đồng tiến hoá', 'coevolution'), q('bản năng', 'instinct')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vườn Nhà Hùng', verified: '2026-12-27', title: q('Vì sao chim tu hú không làm tổ?', 'Why does the koel not build a nest? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=z4CiZkwbixU' },
      { kind: 'video', lang: 'en', source: 'Hidden Science', verified: '2026-12-27', title: q('Cúc cu tráo trứng trong 10 giây ra sao? (tiếng Anh)', 'How does a cuckoo swap an egg in 10 seconds or less?'), url: 'https://www.youtube.com/watch?v=lsGAlD_rhk0' }
    ],
    steps: {
      hook: {
        scenario: q('Lan xem một đoạn phim. Trong cái tổ bé xíu là một con chim non béo múp, to gấp mấy lần cái tổ. Con chim mẹ thì nhỏ như trái chanh, phải đậu lên lưng nó mới đút mồi tới miệng. Hai con chẳng giống nhau chút nào.', 'Lan watches a film clip. In a tiny nest sits a plump young bird, several times the size of the nest. The mother is as small as a lime and has to perch on its back to reach its mouth. The two look nothing like each other.'),
        prompt: q('Sao con chim nhỏ lại đi nuôi con chim to?', 'Why is the small bird feeding the big one?'),
        figure: { svg: figHook, alt: q('Chim xám to trong tổ, chim vàng nhỏ bay tới.', 'A big grey bird in a nest and a small yellow one arriving.') },
        options: [
          { text: q('Chim to đang bệnh, nó chăm giùm', 'The big one is ill and needs care') },
          { text: q('Hai con là bạn thân', 'The two are close friends') },
          { text: q('Nó bị lừa, tưởng là con mình', 'It was tricked and thinks it is its own') }
        ],
        answer: 2,
        reveal: q('Nó bị lừa, tưởng là con mình. Mấy tuần trước, một con cúc cu đã lén đẻ trứng vào tổ này. Chim chủ nhà ấp luôn quả trứng lạ. Giờ kẻ gửi trứng đang ở đâu đó, còn hai con chim bé thì làm việc từ sáng tới tối.', 'It was tricked and thinks it is its own. A few weeks ago a cuckoo slipped an egg into this nest. The owner sat on the stranger too. Now the one who left it is off somewhere, while two little birds work from dawn to dusk.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-cuckoo/nest-lab',
        tasks: [
          { id: 'b12ck-t1', auto: true, text: q('Mở Dễ hay khó bị lừa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder. Get 4 cases right on the first guess.') },
          { id: 'b12ck-t2', auto: true, text: q('Mở Gặp tổ chim. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Finding a nest. Get 4 cases right on the first guess.') },
          { id: 'b12ck-t3', auto: false, text: q('Nhờ ai đó vẽ năm quả trứng, một quả khác đi chút xíu. Nhìn mười giây rồi chỉ ra. Quả khác ít tới mức nào thì con chịu thua? Rồi đánh dấu.', 'Ask someone to draw five eggs, one of them slightly different. Look for ten seconds and point it out. How small a difference beats you? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gửi trứng nhà người ta', 'An egg at someone else’s house'), items: [
              { svg: figLay, alt: q('Chim xám đậu trên tổ có ba quả trứng.', 'A grey bird by a nest with three eggs.'), text: q('Cúc cu mẹ **đẻ rất nhanh** vào **tổ chim khác**, thường **lấy bớt một trứng** của chủ nhà.', 'A female cuckoo **lays very fast** in **another bird’s nest**, often **removing one** of the owner’s eggs.') },
              { svg: figPair, alt: q('Chim xám có dấu cộng, chim vàng có dấu trừ.', 'A grey bird with a plus, a yellow bird with a minus.'), text: q('Một bên **có lợi**, một bên **bị hại**. Quan hệ đó là **kí sinh**, ở đây gọi là **đẻ nhờ**.', 'One side **gains**, the other **loses**. That is **parasitism**, here called **brood parasitism**.') },
              { svg: figEarly, alt: q('Thanh cam ngắn hơn thanh xanh.', 'An orange bar shorter than a blue one.'), text: q('Trứng cúc cu thường **nở sớm hơn** trứng chủ nhà. Con non có **vài ngày đi trước**.', 'A cuckoo egg usually **hatches earlier** than the owner’s. The chick gets a **head start**.') }
          ] },
          { type: 'check', question: mc('b12ck-c1', 'predict',
            q('Con cúc cu non vừa nở, chưa mở mắt, chưa có lông. Quanh nó là mấy quả trứng của chủ nhà. Trong ngày đầu nó thường làm gì?', 'A cuckoo chick has just hatched, blind and bare. Around it lie the owner’s eggs. What does it often do in its first day?'),
            [
              [q('Nằm yên cho ấm', 'Lies still to keep warm'), q('Vậy vài ngày sau sao trong tổ còn có mình nó?', 'Then why is it alone a few days later?')],
              [q('Hất trứng ra ngoài', 'Heaves the eggs out'), q('Nó cõng từng quả lên lưng, đạp lùi tới mép tổ.', 'It gets each egg on its back and pushes backwards to the rim.'), true],
              [q('Ấp giùm mấy quả kia', 'Sits on them to help'), q('Nó có đủ lông để ấp chưa?', 'Has it any feathers to warm them with?')],
              [q('Viết giấy xin lỗi chủ nhà vì tới mà không báo trước, kèm lời hứa sẽ ăn ít thôi', 'Writes the owner a note to say sorry for coming unannounced and promises to eat very little'), q('Mắt còn chưa mở thì viết sao được?', 'How would it write with its eyes shut?')]
            ],
            q('Không ai dạy nó cả. Lưng con non có chỗ trũng, đụng vật gì là nó đẩy.', 'Nobody taught it. The chick has a hollow in its back and pushes at whatever touches it.'),
            { svg: figC1, alt: q('Con non giữa hai quả trứng.', 'A chick between two eggs.') }) },
          { type: 'chain', title: q('Cuộc đua không vạch đích', 'A race with no finish'), items: [
              { svg: figMimic, alt: q('Hai quả trứng xanh đốm gần giống nhau.', 'Two spotted blue eggs, almost alike.'), text: q('Trứng **giống trứng chủ nhà** thì **được ấp**. Qua nhiều đời, trứng cúc cu ngày càng **giống hơn**.', 'Eggs that **match the owner’s** get **kept**. Over generations cuckoo eggs come to **match better**.') },
              { svg: figReject, alt: q('Quả trứng trắng bị đẩy ra khỏi tổ.', 'A white egg pushed out of a nest.'), text: q('Chim chủ nhà nào **nhận ra trứng lạ** và **vứt đi** thì cứu được con mình. Tính đó **lan rộng**.', 'Owners that **spot the stranger** and **throw it out** save their own young. That trait **spreads**.') },
              { svg: figRace, alt: q('Bậc thang, chấm vàng và xám đứng xen nhau.', 'A staircase with yellow and grey dots in turn.'), text: q('Bên này giỏi lên **ép** bên kia giỏi lên. Đó là **đồng tiến hoá**, hay **chạy đua vũ trang**.', 'Each side’s gain **forces** the other to improve. That is **coevolution**, an **arms race**.') }
          ] },
          { type: 'check', question: mc('b12ck-c2', 'explain',
            q('Trên một hòn đảo chưa bao giờ có cúc cu, người ta bỏ thử trứng lạ vào tổ. Chim ở đảo thường ấp luôn. Vì sao chúng dễ tính vậy?', 'On an island that never had cuckoos, people test nests with a strange egg. The island birds usually just sit on it. Why so easy-going?'),
            [
              [q('Vì mắt chúng kém', 'Their eyes are poor'), q('Chúng vẫn tìm được con sâu bé xíu mà?', 'Yet they can spot a tiny grub?')],
              [q('Vì chúng thích trứng', 'They like eggs'), q('Chim đất liền có ghét trứng không?', 'Do mainland birds hate eggs?')],
              [q('Vì chưa từng bị hại', 'They were never harmed'), q('Không có kẻ lừa thì chim kĩ tính chẳng để lại nhiều con hơn.', 'With no cheats about, fussy birds leave no more young than others.'), true],
              [q('Dân đảo vốn hiếu khách, ai gửi gì cũng giữ giùm, có cả sổ ghi tên và phiếu lấy đồ', 'Islanders are known for being kind to guests: they mind anything you leave and even hand out tickets'), q('Chim có viết phiếu gửi đồ không?', 'Do birds write luggage tickets?')]
            ],
            q('Đã vậy, chim quá kĩ tính còn có lúc vứt nhầm trứng của chính mình.', 'Worse, a fussy bird sometimes throws out its own egg by mistake.'),
            { svg: figC2, alt: q('Tổ có hai trứng xanh và một trứng trắng.', 'A nest with two blue eggs and one white.') }) },
          { type: 'chain', title: q('Ở Việt Nam và ngoài kia', 'In Vietnam and beyond'), items: [
              { svg: figKoel, alt: q('Chim xám đậm và chim vàng há miệng chung tổ.', 'A dark grey and a yellow chick begging in one nest.'), text: q('**Tu hú** thường gửi trứng ở tổ **sáo, quạ**. Con non **hay ở chung** với con chủ nhà, và giành ăn.', 'The **koel** often uses the nests of **mynas and crows**. Its chick **often shares** the nest and competes for food.') },
              { svg: figBalance, alt: q('Đường vàng và đường xám lên xuống nối nhau.', 'A yellow and a grey line rising and falling in turn.'), text: q('**Quá nhiều** kẻ đẻ nhờ thì chủ nhà **hiếm đi**, rồi kẻ đẻ nhờ cũng **hết chỗ gửi**.', 'With **too many** cheats the hosts get **scarce**, and then the cheats **run out of nests**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như thể chim “biết” và “lừa”. Thật ra không con nào tính toán, chỉ có chọn lọc qua nhiều đời.', 'We talk as if birds “know” and “trick”. In truth none of them plans; it is selection over many generations.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ai có lợi, ai bị hại, và mỗi bên đã thay đổi ra sao vì bên kia?', 'Ask: who gains, who loses, and how has each side changed because of the other?') },
        keyPoints: [
          { svg: figPair, alt: q('Đẻ nhờ là một kiểu kí sinh.', 'Laying in other nests is parasitism.'), text: q('Một bên lợi, một bên hại.', 'One gains, one loses.') },
          { svg: figRace, alt: q('Hai bên ép nhau cùng tiến hoá.', 'Each side makes the other evolve.'), text: q('Trứng giả và mắt tinh.', 'Fake eggs and sharp eyes.') },
          { svg: figKoel, alt: q('Thấy tổ chim thì đứng xa mà nhìn.', 'See a nest? Watch from afar.'), text: q('Đừng bắt, đừng dời.', 'Do not take or move it.') }
        ],
        links: [
          { lesson: 'b12-community', note: q('Con đã gặp các kiểu quan hệ trong quần xã, trong đó có kí sinh. Bài này cho thấy một mối quan hệ như vậy làm cả hai loài thay đổi.', 'You have met relationships in a community, parasitism among them. This lesson shows one such tie changing both species.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ck-p1', 'find-error',
            q('Bạn nói: “Cúc cu mẹ vừa lười vừa ác, nó tính kế hại chim khác.” Nhầm ở đâu?', 'A friend says, “Mother cuckoos are lazy and cruel. They plot to hurt other birds.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con chim có ngồi nghĩ ra kế hoạch không?', 'Does a bird sit and make plans?')],
              [q('Cúc cu mẹ rất siêng', 'It is hard-working'), q('Siêng hay lười có phải là chuyện chính không?', 'Is hard work the real point?')],
              [q('Chim kia không sao', 'The others are fine'), q('Chủ nhà còn nuôi được con mình không?', 'Does the owner still raise its own young?')],
              [q('Nó không tính toán gì: đó là bản năng, còn lại tới nay vì tổ tiên đẻ kiểu này để lại nhiều con hơn', 'It plans nothing: it is instinct, still here since ancestors that laid this way left more young'), q('Lười hay ác là chữ dành cho người.', 'Lazy and cruel are words for people.'), true]
            ],
            q('Khoa học hỏi “vì sao tính này còn lại?”, không hỏi “ai xấu?”.', 'Science asks “why has this trait lasted?”, not “who is bad?”'),
            { svg: figP1, alt: q('Con chim xám.', 'A grey bird.') }),
          mc('b12ck-p2', 'what-if',
            q('Giả sử mỗi chim mẹ chủ nhà đẻ trứng có một kiểu hoa văn riêng, không con nào giống con nào. Điều đó giúp gì cho chúng?', 'Suppose every host mother lays eggs with her own pattern, no two mothers alike. How does that help them?'),
            [
              [q('Trứng nở nhanh hơn', 'Eggs hatch faster'), q('Hoa văn có làm ấm quả trứng không?', 'Does a pattern warm an egg?')],
              [q('Con non to hơn', 'Chicks grow bigger'), q('Màu vỏ có phải thức ăn không?', 'Is shell colour food?')],
              [q('Lộ trứng giả liền', 'Fakes stand out at once'), q('Kẻ lừa không thể chép đúng chữ kí của từng nhà.', 'The cheat cannot copy every household’s signature.'), true],
              [q('Mỗi nhà mở được một phòng tranh, bán vé vào cửa rồi lấy tiền mua sâu ăn cả năm', 'Each home could open an art gallery, sell tickets and buy enough grubs to last the whole year'), q('Chim có bán vé không?', 'Do birds sell tickets?')]
            ],
            q('Có loài chim thật sự như vậy. Các nhà khoa học ví nó với hình chìm chống tiền giả.', 'Some real birds do this. Scientists compare it to the watermark in a banknote.'),
            { svg: figP2, alt: q('Ba quả trứng, mỗi quả một kiểu vẽ.', 'Three eggs, each marked in its own way.') }),
          mc('b12ck-p3', 'explain',
            q('Cúc cu non to gấp mấy lần cha mẹ nuôi. Vậy mà hai con chim nhỏ vẫn chở mồi về không nghỉ. Điều gì thúc chúng?', 'A cuckoo chick is several times bigger than its foster parents. Still the two small birds bring food non-stop. What drives them?'),
            [
              [q('Chúng sợ bị nó ăn', 'Fear of being eaten'), q('Cúc cu non ăn sâu hay ăn chim?', 'Does the chick eat grubs or birds?')],
              [q('Cái miệng há đỏ rực và tiếng kêu dồn dập, nghe như cả một ổ con đang đói', 'A wide red mouth and a rapid call that sounds like a whole brood of hungry chicks'), q('Chim cha mẹ phản ứng với tín hiệu, không đếm đầu con.', 'Parent birds respond to signals; they do not count heads.'), true],
              [q('Chúng muốn có bạn', 'They want company'), q('Hai con chim đã có nhau rồi mà?', 'Do the two not have each other?')],
              [q('Chúng biết nó là khách', 'They know it is a guest'), q('Biết là khách thì có nuôi tới lớn không?', 'Would they raise a known guest?')]
            ],
            q('Tín hiệu mạnh hơn mức bình thường kéo theo phản ứng mạnh hơn. Quảng cáo đồ ăn cũng khai thác chuyện đó.', 'A stronger signal than normal draws a stronger response. Food adverts use the same trick.'),
            { svg: figP3, alt: q('Chim xám há miệng đỏ, vạch cam.', 'A grey bird with a red open mouth and orange lines.') }),
          {
            id: 'b12ck-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con cúc cu mẹ đẻ 25 trứng vào 25 tổ. Chủ nhà vứt bỏ 40%. Trong số còn lại, 60% lớn lên và bay đi. Có mấy con bay đi?', 'A female cuckoo lays 25 eggs in 25 nests. The owners throw out 40%. Of those left, 60% grow up and fly off. How many fly off?'),
            figure: { svg: figP4, alt: q('Một hàng trứng trắng.', 'A row of white eggs.') },
            answer: 9, tolerance: 0, unit: q('con', 'birds'),
            commonErrors: [
              { value: 15, feedback: q('Đó mới là số trứng được giữ lại.', 'That is just the eggs that were kept.') },
              { value: 6, feedback: q('Con lấy 60% của số bị vứt rồi.', 'You took 60% of the ones thrown out.') }
            ],
            wrongFeedback: q('Còn lại bao nhiêu phần trăm không bị vứt?', 'What per cent were not thrown out?'),
            hint: q('Nhân số trứng với 0,6 rồi lại nhân với 0,6.', 'Multiply the eggs by 0.6, then by 0.6 again.'),
            explain: q('Vì mất nhiều trứng như vậy, trứng nào giống hơn sẽ có lợi hơn hẳn.', 'With so many eggs lost, a better match is a big advantage.')
          },
          {
            id: 'b12ck-p5', type: 'order', kind: 'predict',
            prompt: q('Một đời cúc cu non: xếp thứ tự.', 'The young life of a cuckoo: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mẹ đẻ một trứng vào tổ lạ', 'The mother lays one egg in a strange nest') },
              { text: q('Trứng đó nở trước trứng chủ nhà', 'That egg hatches before the owner’s') },
              { text: q('Con non chiếm cả tổ', 'The chick has the nest to itself') },
              { text: q('Được nuôi lớn rồi tự bay đi', 'It is raised and flies away') }
            ],
            wrongFeedback: q('Mọi chuyện bắt đầu từ ai?', 'Who starts it all?'),
            hint: q('Đẻ, nở, chiếm, bay.', 'Lay, hatch, take over, fly.'),
            explain: q('Nó chưa từng gặp mẹ ruột, mà lớn lên vẫn biết đi đẻ nhờ. Đó là bản năng.', 'It never met its real mother, yet it will lay the same way. That is instinct.')
          },
          mc('b12ck-p6', 'compute',
            q('Người ta kiểm tra 240 tổ chim chích và thấy 36 tổ có trứng cúc cu. Tỉ lệ tổ bị đẻ nhờ là bao nhiêu?', 'People check 240 warbler nests and find a cuckoo egg in 36 of them. What share of nests was used?'),
            [
              [q('15%', '15%'), q('Lấy số tổ bị đẻ nhờ chia cho tổng số tổ.', 'Divide the used nests by all the nests.'), true],
              [q('36%', '36%'), q('Số tổ và phần trăm có phải là một không?', 'Is a count the same as a percentage?')],
              [q('1,5%', '1.5%'), q('Xem lại chỗ nhân với một trăm.', 'Check the step where you multiply by a hundred.')],
              [q('85%', '85%'), q('Đó là phần tổ yên ổn.', 'That is the share left in peace.')]
            ],
            q('Tỉ lệ này thay đổi rất nhiều theo nơi và theo năm.', 'This share varies a great deal from place to place and year to year.'),
            { svg: figP6, alt: q('Bốn cái tổ chim.', 'Four birds’ nests.') })
        ]
      },
      apply: {
        intro: q('Tu hú trong tổ sáo, thư lừa đảo, và một câu chọc ác ý.', 'A koel in a myna nest, scam emails and a cruel nickname.'),
        questions: [
          mc('b12ck-a1', 'real-world',
            q('Nam thấy trong tổ sáo ngoài vườn có một con tu hú non há miệng đòi ăn cạnh mấy con sáo non. Nam thương sáo, muốn làm gì đó. Nên làm gì?', 'In a myna nest in the garden Nam sees a young koel begging beside the myna chicks. Nam feels sorry for the mynas and wants to act. What is best?'),
            [
              [q('Để yên cái tổ, đứng xa quan sát và ghi lại mỗi ngày', 'Leave the nest alone, watch from afar and keep a daily record'), q('Tu hú cũng là chim hoang dã. Đụng vào tổ thì cả đám cùng gặp nguy.', 'Koels are wild birds too. Meddling puts every chick at risk.'), true],
              [q('Bắt tu hú con ném đi', 'Throw the koel out'), q('Con non rơi xuống đất thì sao?', 'What becomes of a chick on the ground?')],
              [q('Đem cả tổ vô nhà nuôi', 'Take the nest indoors'), q('Ai sẽ bắt sâu cho chúng suốt cả ngày?', 'Who will catch grubs all day long?')],
              [q('Mở phiên toà ngoài vườn, mời sáo làm nguyên đơn, tu hú làm bị cáo và con mèo làm quan toà', 'Hold a trial in the garden with the myna as plaintiff, the koel in the dock and the cat as judge'), q('Cho mèo làm quan toà thì ai sẽ no bụng?', 'With the cat as judge, who ends up full?')]
            ],
            q('Thấy chim bị thương thì báo người lớn và nơi cứu hộ, đừng tự nuôi.', 'If a bird is hurt, tell an adult and a rescue centre; do not raise it yourself.'),
            { svg: figA1, alt: q('Chim non há miệng trong tổ.', 'A young bird begging in a nest.') }),
          mc('b12ck-a2', 'connect',
            q('Thư điện tử lừa đảo ngày càng giống thư ngân hàng thật. Bộ lọc thư cũng ngày càng bắt được nhiều kiểu mới. Rồi thư lừa lại đổi. Giống điều gì trong bài?', 'Scam emails look more and more like real bank mail. Mail filters catch more and more new kinds. Then the scams change again. What in the lesson is this like?'),
            [
              [q('Trứng nở sớm hơn', 'An egg hatching early'), q('Có thư nào được ấp không?', 'Is any email being hatched?')],
              [q('Con non há miệng đỏ', 'A chick’s red mouth'), q('Bộ lọc có thương lá thư không?', 'Does the filter pity the email?')],
              [q('Tu hú ở chung tổ', 'Koels sharing a nest'), q('Thư lừa và thư thật có cùng lớn lên không?', 'Do scams and real mail grow up together?')],
              [q('Bên giả khéo thêm thì bên soi tinh thêm, cứ vậy không bên nào được nghỉ', 'The faker gets slicker, the checker gets sharper, and neither side can ever rest'), q('Vi khuẩn với thuốc kháng sinh cũng vậy.', 'Germs and antibiotics do the same.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kẻ lừa đảo có chủ ý, còn cúc cu thì không.', 'The picture breaks at one point: scammers mean to cheat, cuckoos do not.'),
            { svg: figA2, alt: q('Bì thư và tấm khiên xanh.', 'An envelope and a green shield.') }),
          {
            id: 'b12ck-a3', type: 'open', kind: 'explain',
            prompt: q('Học xong bài này, có bạn gọi một bạn trong lớp là “đồ tu hú” vì bạn ấy là con nuôi. Con nói gì?', 'After this lesson someone calls a classmate “the cuckoo” since that child is adopted. What do you say?'),
            figure: { svg: figA3, alt: q('Ba bạn đứng cạnh nhau.', 'Three children standing together.') },
            points: [
              q('Ba mẹ nuôi biết rõ và chọn thương con mình.', 'Adoptive parents know and choose to love their child.'),
              q('Đem chuyện chim để chọc người là sai và làm đau bạn.', 'Using birds to mock people is wrong and hurts.'),
              q('Đứng cạnh bạn; nếu còn chọc thì nói với thầy cô.', 'Stand by the classmate; if it goes on, tell a teacher.')
            ],
            model: q('Con nói: “Dừng nha. Chim sáo bị lừa, chứ ba mẹ bạn ấy có ai bị lừa đâu. Người ta chờ, người ta làm giấy tờ, người ta thương mới đón về. Mày xin lỗi đi.” Rồi con rủ bạn ấy ra chơi chung, khỏi nhắc chuyện đó nữa.', 'I say, “Stop it. The bird was tricked. Nobody tricked those parents. They waited, did the paperwork and brought home a child they wanted. Say sorry.” Then I ask our classmate to come and play, and leave it at that.'),
            explain: q('Gia đình có nhiều kiểu. Bài này nói về chim.', 'Families come in many kinds. This lesson is about birds.')
          }
        ],
        mission: q('Hỏi ông bà: ở quê mình mùa nào nghe tiếng tu hú? Ghi lại ngày đầu tiên con nghe được, năm sau so lại.', 'Ask your grandparents: in which season do koels call where they come from? Note the first day you hear one and compare next year.')
      },
      review: {
        cards: [
          { id: 'b12ck-r1', front: q('Đẻ nhờ là gì?', 'What is brood parasitism?'), back: q('Đẻ trứng vào tổ loài khác để được nuôi giùm.', 'Laying in another species’ nest to have the young raised.') },
          { id: 'b12ck-r2', front: q('Vì sao trứng cúc cu giống trứng chủ nhà?', 'Why do cuckoo eggs match the host’s?'), back: q('Trứng khác quá bị vứt đi.', 'Eggs that differ too much get thrown out.') },
          { id: 'b12ck-r3', front: q('Đồng tiến hoá là gì?', 'What is coevolution?'), back: q('Hai loài thay đổi vì nhau.', 'Two species change because of each other.') },
          { id: 'b12ck-r4', front: q('Tu hú non khác cúc cu non ở đâu?', 'How do koel chicks differ from cuckoo chicks?'), back: q('Tu hú non thường ở chung tổ với con chủ nhà.', 'They often share the nest with the host’s chicks.') },
          { id: 'b12ck-r5', front: q('Thấy tổ chim thì làm gì?', 'What do you do at a nest?'), back: q('Để yên, đứng xa quan sát.', 'Leave it alone and watch from afar.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
