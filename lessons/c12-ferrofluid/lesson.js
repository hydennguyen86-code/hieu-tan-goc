/* Lesson: c12-ferrofluid — Chất lỏng từ tính: hạt nano Fe3O4, chất hoạt động bề mặt, hệ keo, gai từ trường (Hoá học 12, kim loại chuyển tiếp, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-ferrofluid/fluid-lab'].model, D = M.draw;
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
  var SPK = '<path d="M56,100 V84 L68,56 L78,82 L92,36 L104,82 L118,36 L130,82 L142,56 L154,84 V100 Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="3"/>';
  function grain(x, y) { var s = path('M' + x + ',' + (y - 12) + ' V' + (y - 24) + ' M' + x + ',' + (y + 12) + ' V' + (y + 24) + ' M' + (x - 12) + ',' + y + ' H' + (x - 24) + ' M' + (x + 12) + ',' + y + ' H' + (x + 24), OR, 4); return s + ball(x, y, 12, BK); }
  var figHook = q2(SPK);

  /* learning part 1 */
  var figGrain = mid([[70, 38], [104, 30], [138, 42], [84, 66], [120, 68], [68, 92], [104, 98], [140, 92]].map(function (p) { return ball(p[0], p[1], 8, BK); }).join(''));
  var figCoat = mid(grain(78, 62) + grain(132, 62));
  var figJig = mid(ball(104, 62, 13, BK) + path('M56,30 L82,50 M71,49 L83,51 L81,39 M154,40 L128,54 M130,43 L127,55 L139,56 M96,106 L101,84 M91,91 L101,83 L109,94', BL, 4));

  /* learning part 2 */
  var figLine = mid(path('M58,40 Q104,14 150,40 M58,84 Q104,110 150,84', BL, 4) + ball(72, 62, 9, BK) + ball(93, 62, 9, BK) + ball(114, 62, 9, BK) + ball(135, 62, 9, BK));
  var figSpike = mid(SPK);
  var figFlat = mid('<path d="M56,78 H154 V102 H56 Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M80,34 V62 M71,53 L80,63 L89,53 M128,34 V62 M119,53 L128,63 L137,53', GN, 5));

  /* learning part 3 */
  var figRocket = mid('<path d="M104,16 Q130,40 126,84 H82 Q78,40 104,16 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + rect(90, 58, 28, 20, BK, 3) + '<path d="M92,90 H116 L104,110 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>');
  var figSeal = mid(rect(94, 20, 20, 86, GY, 3) + rect(56, 50, 24, 26, '#f87171', 3) + rect(128, 50, 24, 26, '#f87171', 3) + rect(83, 52, 8, 22, BK, 2) + rect(117, 52, 8, 22, BK, 2));

  /* questions */
  var figC1 = q2(rect(78, 34, 52, 66, WH, 6) + rect(82, 58, 44, 38, BK, 3) + rect(76, 22, 56, 12, YL, 3));
  var figC2 = q2(rect(56, 80, 44, 20, BK, 3) + '<path d="M112,100 L118,76 L124,88 L131,66 L138,88 L145,74 L152,100 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP1 = q2('<path d="M66,36 H142 L132,96 H76 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + rect(78, 44, 52, 16, OR, 3));
  var figP2 = q2(rect(62, 30, 84, 66, WH, 14) + ball(84, 50, 8, BK) + ball(118, 46, 10, BK) + ball(104, 76, 9, BK));
  var figP3 = q2(ball(82, 62, 18, BK) + rect(116, 40, 32, 46, YL, 6));
  var figP4 = q2('<path d="M94,24 H114 V52 L142,98 H66 L94,52 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/><path d="M86,72 H122 L134,94 H74 Z" fill="' + BK + '"/>');
  var figP5 = ABC;
  var figP6 = q2(rect(82, 24, 44, 78, WH, 4) + rect(86, 40, 36, 58, BK, 2));
  var figA1 = q2(ball(82, 62, 13, GY) + ball(126, 62, 13, GY));
  var figA2 = q2(ball(104, 62, 22, YL) + [[104, 28], [104, 96], [70, 62], [138, 62], [80, 38], [128, 38], [80, 86], [128, 86]].map(function (p) { return ball(p[0], p[1], 6, SB); }).join(''));
  var figA3 = q2(rect(62, 34, 50, 62, BK, 4) + rect(122, 50, 26, 46, YL, 4));
  var figSummary = figCoat;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-ferrofluid',
    version: 1,
    minutes: 45,
    summary: q('Ferrofluid là dầu chứa hạt Fe₃O₄ cỡ nano, mỗi hạt có lớp áo chống dính. Gặp nam châm, hạt kéo theo cả dầu và dựng thành gai.', 'Ferrofluid is oil holding nano-sized Fe₃O₄ grains, each coated so they do not stick. Near a magnet the grains drag the oil up into spikes.'),
    terms: [q('chất lỏng từ tính', 'ferrofluid'), q('hạt nano', 'nanoparticle'), q('chất hoạt động bề mặt', 'surfactant'), q('hệ keo', 'colloid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Trái Đất Mở Khoá', verified: '2026-12-27', title: q('Chất lỏng của NASA biến thành gai nhọn', 'The NASA liquid that turns into spikes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6WFQ5OwDCd8' },
      { kind: 'video', lang: 'en', source: 'FlinnScientific', verified: '2026-12-27', title: q('Tất cả về ferrofluid (tiếng Anh)', 'Ferrofluid: everything you need to know'), url: 'https://www.youtube.com/watch?v=xBCVC-bvaFg' }
    ],
    steps: {
      hook: {
        scenario: q('Ở triển lãm khoa học, Lan thấy một đĩa chất lỏng đen thui, phẳng lì như nước tương. Chị hướng dẫn đưa nam châm vào dưới đĩa. Phụt! Mặt đĩa mọc lên cả trăm cái gai nhọn, bóng loáng như con nhím. Rút nam châm ra, nhím biến mất.', 'At a science fair, Lan sees a dish of liquid, black and flat as soy sauce. The guide brings a magnet under the dish. Whoosh! A hundred sharp, shiny spikes shoot up like a hedgehog. Take the magnet away and the hedgehog is gone.'),
        prompt: q('Vì sao chất lỏng mọc được gai?', 'How can a liquid grow spikes?'),
        figure: { svg: figHook, alt: q('Chất lỏng đen dựng thành gai.', 'Black liquid standing in spikes.') },
        options: [
          { text: q('Dưới đĩa giấu kim nhỏ', 'Tiny needles hide in the dish') },
          { text: q('Nam châm làm nó đông cứng', 'The magnet freezes it solid') },
          { text: q('Hạt từ tính tí hon kéo cả chất lỏng theo', 'Tiny magnetic grains drag the liquid along') }
        ],
        answer: 2,
        reveal: q('Hạt từ tính tí hon kéo cả chất lỏng theo. Trong đĩa là dầu, có vô số hạt oxide sắt nhỏ tới mức không thấy được. Nam châm hút hạt, hạt lôi dầu đi cùng, thế là mặt chất lỏng dựng lên. Nó vẫn lỏng, chưa bao giờ đông.', 'Tiny magnetic grains drag the liquid along. The dish holds oil with countless iron oxide grains too small to see. The magnet pulls the grains, the grains tug the oil, and the surface rises. It is liquid all the time and never freezes.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-ferrofluid/fluid-lab',
        tasks: [
          { id: 'c12fx-t1', auto: true, text: q('Mở Lọ chất lỏng đen. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The black jar. Get 4 cases right on the first guess.') },
          { id: 'c12fx-t2', auto: true, text: q('Mở Nghịch cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Playing safely. Get 4 cases right on the first guess.') },
          { id: 'c12fx-t3', auto: false, text: q('Bọc nam châm trong túi ni lông, rà qua cát khô rồi lật túi trên giấy. Có hạt đen nào rơi ra không? Đếm rồi đánh dấu.', 'Wrap a magnet in a plastic bag, sweep it through dry sand, then turn the bag out over paper. Do any black grains fall? Count and tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong giọt đen có gì?', 'What is in a black drop?'), items: [
              { svg: figGrain, alt: q('Nhiều hạt đen rất nhỏ.', 'Many tiny black grains.'), text: q('**Hạt từ** thường là **Fe₃O₄** (magnetite), cỡ **nano**: nhỏ hơn bề dày sợi tóc hàng nghìn lần.', 'The **magnetic grains** are usually **Fe₃O₄** (magnetite), **nano**-sized: thousands of times thinner than a hair.') },
              { svg: figCoat, alt: q('Hai hạt đen, mỗi hạt có các sợi bao quanh.', 'Two grains with strands all round.'), text: q('Mỗi hạt khoác **lớp áo** là **chất hoạt động bề mặt**. Áo giữ các hạt **không dính nhau**.', 'Each grain wears a **coat** of **surfactant**. It stops the grains **sticking together**.') },
              { svg: figJig, alt: q('Các mũi tên xô vào một hạt.', 'Arrows bumping into a grain.'), text: q('**Phân tử dầu** va vào hạt liên tục từ mọi phía. Đó là **chuyển động Brown**.', '**Oil molecules** knock the grain without pause from every side. This is **Brownian motion**.') }
          ] },
          { type: 'check', question: mc('c12fx-c1', 'predict',
            q('Lọ chất lỏng đậy kín, để yên trên kệ một tháng, không có nam châm gần đó. Các hạt sẽ thế nào?', 'A sealed jar of the liquid stands on a shelf for a month with no magnet nearby. What do the grains do?'),
            [
              [q('Chìm hết xuống đáy', 'They all sink'), q('Hạt cát chìm, vậy hạt nhỏ hơn cát cả vạn lần thì sao?', 'Sand sinks. What about grains ten thousand times smaller?')],
              [q('Vẫn lơ lửng, đen đều', 'Still afloat, evenly black'), q('Các phân tử dầu xô đẩy không ngừng, đủ giữ hạt tí hon.', 'Oil molecules never stop jostling, enough for such tiny grains.'), true],
              [q('Tan mất, lọ thành trong', 'They dissolve and the jar clears'), q('Hạt rắn này có tan vào dầu không?', 'Does this solid dissolve in oil?')],
              [q('Rủ nhau bám lên nắp, đục một lỗ rồi trốn đi tìm cái nam châm mà chúng nhớ thương suốt cả tháng trời', 'They gather under the lid, drill a hole and run off to find the magnet they have been missing all month long'), q('Hạt có biết nhớ ai không?', 'Can grains miss anyone?')]
            ],
            q('Hỗn hợp có hạt rất nhỏ lơ lửng như vậy gọi là hệ keo.', 'A mixture with tiny floating grains like this is a colloid.'),
            { svg: figC1, alt: q('Lọ đậy kín chứa chất lỏng đen.', 'A sealed jar of black liquid.') }) },
          { type: 'chain', title: q('Gai mọc thế nào?', 'How do spikes rise?'), items: [
              { svg: figLine, alt: q('Bốn hạt xếp hàng theo từ trường.', 'Four grains lined up along a field.'), text: q('Gần **nam châm**, các hạt **quay cùng chiều** và bị hút. Chúng **kéo dầu** đi theo.', 'Near a **magnet**, the grains **turn the same way** and are pulled. They **drag the oil** along.') },
              { svg: figSpike, alt: q('Chất lỏng đen có gai.', 'Black liquid with spikes.'), text: q('Từ trường đủ mạnh thì mặt phẳng **không bền nữa**: nó dựng thành **gai** cách đều.', 'When the field is strong enough, a flat surface is **no longer stable**: it rises in evenly spaced **spikes**.') },
              { svg: figFlat, alt: q('Mặt chất lỏng phẳng, hai mũi tên hướng xuống.', 'A flat surface with two arrows down.'), text: q('**Trọng lực** và **sức căng bề mặt** luôn kéo phẳng lại. Rút nam châm, hai lực này **thắng**.', '**Gravity** and **surface tension** always pull it flat. Take the magnet away and they **win**.') }
          ] },
          { type: 'check', question: mc('c12fx-c2', 'explain',
            q('Mạt sắt cũng dựng tua tủa trên nam châm. Vậy vì sao gai của chất lỏng này lại bóng láng như giọt nước?', 'Iron filings also stand up on a magnet. So why are the spikes of this liquid as smooth and shiny as water drops?'),
            [
              [q('Có người đánh bóng', 'Someone polished them'), q('Gai vừa mọc trong một giây, ai kịp đánh bóng?', 'They rose in a second. Who had time?')],
              [q('Gai làm bằng nhựa', 'They are plastic'), q('Rút nam châm thì nhựa có xẹp không?', 'Does plastic collapse when the magnet goes?')],
              [q('Nó còn là chất lỏng, mặt ngoài luôn bị kéo căng', 'It is still a liquid, with its surface pulled taut'), q('Mỗi gai có hàng tỉ tỉ hạt và cả dầu bọc quanh.', 'Each spike holds countless grains plus the oil round them.'), true],
              [q('Đêm nào gai cũng thoa kem dưỡng da, đắp mặt nạ dưa leo rồi đi ngủ đúng chín giờ tối', 'Every night the spikes put on face cream and cucumber slices, then go to bed at nine o’clock sharp'), q('Gai có da để thoa kem không?', 'Have spikes got skin for cream?')]
            ],
            q('Mạt sắt là hạt khô, to, nên nhìn lởm chởm.', 'Filings are dry, coarse bits, so they look jagged.'),
            { svg: figC2, alt: q('Chất lỏng đen và đám mạt sắt.', 'Black liquid and a heap of filings.') }) },
          { type: 'chain', title: q('Để làm gì?', 'What is it for?'), items: [
              { svg: figRocket, alt: q('Tên lửa có khoang chất lỏng đen.', 'A rocket with a black tank.'), text: q('Ferrofluid ra đời ở **NASA** những năm 1960, khi người ta tìm cách **điều khiển nhiên liệu**.', 'Ferrofluid was born at **NASA** in the 1960s, in the search for a way to **steer fuel**.') },
              { svg: figSeal, alt: q('Trục quay giữa hai nam châm, có vòng đen bịt khe.', 'A shaft between magnets with black rings.'), text: q('Nay nó làm **vòng bịt** quanh **trục quay**: nam châm giữ chất lỏng trong khe. Nó còn **làm mát loa**.', 'Today it makes a **seal** round a **spinning shaft**: magnets hold it in the gap. It also **cools loudspeakers**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ hạt to và ít. Một giọt thật có vô số hạt, và gai còn tuỳ hình dạng nam châm.', 'We draw few, large grains. A real drop holds countless ones, and spikes depend on the magnet’s shape.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hạt nào bị hút, cái gì giữ hạt không dính, lực nào kéo mặt nước phẳng lại?', 'Ask: what is attracted, what stops the clumping, and which forces flatten the surface?') },
        keyPoints: [
          { svg: figGrain, alt: q('Hạt Fe₃O₄ cỡ nano lơ lửng trong dầu.', 'Nano grains of Fe₃O₄ float in oil.'), text: q('Đó là một hệ keo.', 'This is a colloid.') },
          { svg: figCoat, alt: q('Lớp áo giữ hạt không vón cục.', 'A coat keeps the grains from clumping.'), text: q('Mất áo là hỏng.', 'Lose the coat and it spoils.') },
          { svg: figSpike, alt: q('Nam châm mạnh dựng mặt lỏng thành gai.', 'A strong magnet raises spikes.'), text: q('Rút ra thì phẳng lại.', 'Remove it and all is flat.') }
        ],
        links: [
          { lesson: 'c12-soap', note: q('Con đã biết phân tử xà phòng có đầu ưa nước và đuôi kị nước. Lớp áo của hạt từ cũng là loại phân tử hai đầu như vậy.', 'You know soap molecules have a water-loving head and a water-hating tail. The coat on these grains is a two-ended molecule of the same sort.') }
        ]
      },
      practice: {
        questions: [
          mc('c12fx-p1', 'find-error',
            q('Bạn nói: “Ferrofluid là sắt nung chảy.” Nhầm ở đâu?', 'A friend says, “Ferrofluid is molten iron.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sắt chảy ở bao nhiêu độ? Lọ này có nóng không?', 'How hot is molten iron? Is the jar hot?')],
              [q('Phải nói là nam châm nung chảy', 'It should say molten magnet'), q('Nam châm nung nóng thì còn hút không?', 'Does a very hot magnet still pull?')],
              [q('Phải nói là mực viết', 'It should say ink'), q('Mực thường có mọc gai không?', 'Does plain ink grow spikes?')],
              [q('Trong lọ là dầu nguội, có hạt rắn rất nhỏ của một oxide sắt lơ lửng bên trong', 'The jar holds cool oil with very small solid grains of an iron oxide floating in it'), q('Sắt lỏng nóng hơn 1 500 °C và không còn bị hút mạnh.', 'Liquid iron is above 1 500 °C and no longer strongly magnetic.'), true]
            ],
            q('Đun nóng quá thì sắt và nam châm đều mất từ tính mạnh.', 'Enough heat robs both iron and magnets of their strong magnetism.'),
            { svg: figP1, alt: q('Nồi kim loại nóng chảy.', 'A pot of molten metal.') }),
          mc('c12fx-p2', 'what-if',
            q('Trên tàu vũ trụ, nhiên liệu trôi lơ lửng trong bình, không chịu nằm gần ống hút. Nếu trộn hạt từ vào và đặt nam châm ở miệng ống thì sao?', 'In orbit, fuel drifts about the tank and will not stay by the outlet. Suppose you mix in magnetic grains and put a magnet at the outlet. What then?'),
            [
              [q('Nhiên liệu bốc cháy ngay', 'The fuel catches fire'), q('Nam châm có tạo ra lửa không?', 'Does a magnet make fire?')],
              [q('Không có gì khác', 'No difference'), q('Hạt bị kéo thì dầu quanh hạt có đi theo không?', 'If grains are pulled, does the oil follow?')],
              [q('Nhiên liệu dồn về miệng ống', 'Fuel gathers at the outlet'), q('Từ trường làm thay việc của trọng lực.', 'The field does the job of gravity.'), true],
              [q('Nhiên liệu xếp hàng một, điểm danh từng giọt, giọt nào đi trễ phải đứng góc bình chép phạt', 'The fuel lines up for roll call, drop by drop, and any late drop stands in the corner writing lines'), q('Giọt nhiên liệu có tên để điểm danh không?', 'Do drops have names to call?')]
            ],
            q('Đó chính là ý tưởng ban đầu của một kĩ sư NASA vào năm 1963.', 'That was the first idea of a NASA engineer in 1963.'),
            { svg: figP2, alt: q('Các giọt trôi trong bình.', 'Drops drifting in a tank.') }),
          mc('c12fx-p3', 'explain',
            q('Phân tử chất áo có một đầu ưa oxide sắt và một đuôi. Muốn hạt nằm yên trong dầu, đuôi phải là loại nào? Vì sao?', 'A coat molecule has a head that likes iron oxide, and a tail. To keep grains happy in oil, what kind of tail is needed, and why?'),
            [
              [q('Đuôi thật nặng', 'A very heavy tail'), q('Hạt cần nổi hay cần chìm?', 'Should the grain float or sink?')],
              [q('Đuôi giống dầu, vì dầu hoà lẫn với thứ giống nó', 'An oil-like tail, since oil mixes with what resembles it'), q('Đuôi xoè ra trong dầu, đẩy các hạt khác ra xa.', 'The tails spread in the oil and keep other grains away.'), true],
              [q('Đuôi ưa nước', 'A water-loving tail'), q('Trong lọ có nước không?', 'Is there water in the jar?')],
              [q('Đuôi có từ tính', 'A magnetic tail'), q('Đuôi hút nhau thì hạt gần lại hay xa ra?', 'If tails attract, do grains part or meet?')]
            ],
            q('Muốn làm loại pha trong nước thì phải đổi sang chất áo khác.', 'A water-based kind needs a different coat.'),
            { svg: figP3, alt: q('Hạt đen và cốc dầu vàng.', 'A black grain and some yellow oil.') }),
          {
            id: 'c12fx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Muốn có 4,64 g hạt Fe₃O₄ (M = 232) thì cần bao nhiêu gam NaOH (M = 40)? Fe²⁺ + 2Fe³⁺ + 8OH⁻ → Fe₃O₄ + 4H₂O', 'To make 4.64 g of Fe₃O₄ grains (M = 232), how many grams of NaOH (M = 40) are needed? Fe²⁺ + 2Fe³⁺ + 8OH⁻ → Fe₃O₄ + 4H₂O'),
            figure: { svg: figP4, alt: q('Bình tam giác có chất đen.', 'A flask with a black solid.') },
            answer: 6.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.8, feedback: q('Nhìn lại hệ số của ion hydroxide.', 'Look again at the number before hydroxide.') },
              { value: 0.16, feedback: q('Đó là số mol. Đề hỏi gam.', 'That is moles. The question asks for grams.') }
            ],
            wrongFeedback: q('Tính số mol Fe₃O₄ trước.', 'Find the moles of Fe₃O₄ first.'),
            hint: q('Nhân số mol với hệ số của OH⁻, rồi nhân với khối lượng mol của NaOH.', 'Multiply the moles by the coefficient of OH⁻, then by the molar mass of NaOH.'),
            explain: q('Mỗi ion OH⁻ đến từ một NaOH.', 'Each OH⁻ ion comes from one NaOH.')
          },
          {
            id: 'c12fx-p5', type: 'order', kind: 'predict',
            prompt: q('Trong phòng thí nghiệm, người ta làm chất lỏng này thế nào? Xếp thứ tự.', 'How is this liquid made in a laboratory? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hoà muối sắt(II) và muối sắt(III)', 'Dissolve iron(II) and iron(III) salts') },
              { text: q('Thêm kiềm, kết tủa đen hiện ra', 'Add alkali; a black solid appears') },
              { text: q('Trộn chất áo cho bọc quanh hạt', 'Stir in the coat molecules') },
              { text: q('Đưa hạt đã bọc vào dầu', 'Move the coated grains into oil') }
            ],
            wrongFeedback: q('Phải có hạt rồi mới làm gì được tiếp?', 'What can you do once there are grains?'),
            hint: q('Muối, kiềm, áo, dầu.', 'Salts, alkali, coat, oil.'),
            explain: q('Kiềm đặc và amoniac gây hại cho mắt và da, nên đây là việc của phòng thí nghiệm.', 'Strong alkali and ammonia harm eyes and skin, so this is laboratory work.')
          },
          mc('c12fx-p6', 'compute',
            q('Một lọ 60 mL gồm 5% thể tích là hạt, 10% là chất áo, còn lại là dầu. Có bao nhiêu mililít dầu?', 'A 60 mL jar is 5% grains and 10% coat by volume; the rest is oil. How many millilitres are oil?'),
            [
              [q('51 mL', '51 mL'), q('Trừ cả hai phần rồi mới tính.', 'Take away both parts first.'), true],
              [q('57 mL', '57 mL'), q('Con mới trừ phần hạt.', 'You took away just the grains.')],
              [q('54 mL', '54 mL'), q('Con mới trừ phần chất áo.', 'You took away just the coat.')],
              [q('9 mL', '9 mL'), q('Đó là hạt và chất áo cộng lại.', 'That is the grains and coat together.')]
            ],
            q('Phần từ tính rất ít mà kéo được cả lọ.', 'So little magnetic stuff pulls the whole jar along.'),
            { svg: figP6, alt: q('Ống đong chứa chất lỏng đen.', 'A cylinder of black liquid.') })
        ]
      },
      apply: {
        intro: q('Em bé nuốt bi nam châm, chén sốt trứng, và lời rủ trộn bột mực.', 'A child who swallowed magnets, an egg sauce and a plan to mix toner.'),
        questions: [
          mc('c12fx-a1', 'real-world',
            q('Em ba tuổi của Lan vừa nuốt mấy viên bi nam châm. Bé vẫn cười, không đau. Lan nên làm gì?', 'Lan’s three-year-old cousin has just swallowed some magnet balls. The child is smiling and not in pain. What should Lan do?'),
            [
              [q('Báo người lớn đưa bé đi cấp cứu ngay, dù bé vẫn khoẻ', 'Tell an adult to take the child to emergency now, even if well'), q('Ruột bị kẹp có thể thủng trong vài giờ, lúc đầu không có dấu hiệu.', 'Pinched gut can tear within hours, with no sign at first.'), true],
              [q('Đợi bé đi ngoài ra', 'Wait for them to come out'), q('Nếu chúng dính nhau trong ruột thì có ra được không?', 'What if they have stuck together inside?')],
              [q('Cho bé ăn nhiều cơm', 'Feed the child lots of rice'), q('Cơm có tách được hai nam châm không?', 'Can rice pull magnets apart?')],
              [q('Lấy cục nam châm to rà quanh bụng bé, vừa rà vừa đọc thần chú cho mấy viên bi tự chui ra ngoài', 'Sweep a big magnet round the tummy while chanting a spell until the balls find their own way out'), q('Kéo như vậy ruột có bị kẹp thêm không?', 'Could pulling pinch the gut even more?')]
            ],
            q('Gọi 115 nếu không có xe. Đừng cho bé ăn uống hay móc họng, và nhớ mang theo viên bi còn lại.', 'Call 115 if you have no transport. Give no food or drink, do not make the child vomit, and bring any balls that are left.'),
            { svg: figA1, alt: q('Hai viên bi kim loại.', 'Two metal balls.') }),
          mc('c12fx-a2', 'connect',
            q('Đánh dầu ăn với giấm thì tách lớp. Thêm lòng đỏ trứng, chất trong trứng bám quanh từng giọt dầu, thế là sốt mịn mãi. Giống điều gì trong bài?', 'Oil and vinegar separate. Add egg yolk, and something in it clings round each oil drop, so the sauce stays smooth. What in the lesson is this like?'),
            [
              [q('Nam châm dựng gai', 'A magnet raising spikes'), q('Sốt có cần nam châm không?', 'Does the sauce need a magnet?')],
              [q('Dầu dồn về ống hút trong tàu vũ trụ', 'Fuel gathering in a spacecraft'), q('Ở đây có thứ gì bị kéo đi không?', 'Is anything being pulled along here?')],
              [q('Sắt nóng thì hết bị hút', 'Hot iron losing its pull'), q('Có ai đun sốt không?', 'Is anyone heating the sauce?')],
              [q('Mỗi hạt nhỏ được khoác một lớp áo nên không nhập lại thành cục', 'Every tiny bit wears a coat, so they never merge into lumps'), q('Không có áo thì cả hai đều hỏng.', 'Without the coat both would spoil.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trong sốt là giọt lỏng, còn trong lọ đen là hạt rắn có từ tính.', 'The picture breaks at one point: the sauce has liquid drops, while the black jar has solid magnetic grains.'),
            { svg: figA2, alt: q('Giọt dầu có nhiều chấm bám quanh.', 'An oil drop with dots all round it.') }),
          {
            id: 'c12fx-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con xem clip rồi rủ: “Lấy bột mực máy in trộn dầu ăn là có chất lỏng gai liền, đổ ra bàn chơi đi!” Con nói gì?', 'After a clip, your friend says, “Mix printer toner with cooking oil and you get spiky liquid. Let us pour it on the table!” What do you say?'),
            figure: { svg: figA3, alt: q('Hộp bột đen và chai dầu.', 'A box of black powder and a bottle of oil.') },
            points: [
              q('Bột mực mịn dễ bay, không nên hít vào phổi.', 'Fine toner floats up and should not be breathed in.'),
              q('Hạt không có lớp áo phù hợp nên dễ vón, khó ra gai đẹp.', 'The grains lack the right coat, so they clump and spike poorly.'),
              q('Có cách khác: xem lọ kín bán sẵn, hoặc hỏi thầy cô.', 'Another way: use a sealed ready-made jar or ask a teacher.')
            ],
            model: q('Con nói: “Khoan, bột đó mịn lắm, đổ ra là bay vô mũi hết. Với lại nó vón cục à, đâu có đẹp như clip. Mẹ tao mà thấy cái bàn đen thui chắc cho hai đứa ra đường. Hay mình hỏi cô Hoá coi trường có lọ kín không, rồi lấy nam châm rà bên ngoài.”', 'I say, “Hold on, that powder is so fine it will go right up our noses. And it just clumps, nothing like the clip. If Mum sees the table all black, we are both out on the street. Let us ask our chemistry teacher for a sealed jar, then move a magnet round the outside.”'),
            explain: q('Lỡ đổ bột mực thì báo người lớn, lau bằng khăn ẩm, đừng thổi.', 'If toner spills, tell an adult and wipe with a damp cloth; do not blow.')
          }
        ],
        mission: q('Đổ một lớp dầu ăn mỏng ra đĩa, nhỏ vào vài giọt nước rồi nghiêng đĩa. Giọt nào cũng tự co tròn. Đó là sức căng bề mặt.', 'Pour a thin layer of cooking oil on a plate, add a few drops of water and tilt it. Each drop pulls itself round. That is surface tension.')
      },
      review: {
        cards: [
          { id: 'c12fx-r1', front: q('Hạt trong ferrofluid thường là chất gì?', 'What are the grains usually made of?'), back: q('Fe₃O₄, tức magnetite.', 'Fe₃O₄, or magnetite.') },
          { id: 'c12fx-r2', front: q('Lớp áo của hạt để làm gì?', 'What is the coat for?'), back: q('Giữ các hạt không dính thành cục.', 'It keeps the grains from clumping.') },
          { id: 'c12fx-r3', front: q('Vì sao hạt không lắng xuống?', 'Why do the grains not settle?'), back: q('Hạt rất nhỏ, bị phân tử dầu xô liên tục.', 'They are tiny and oil molecules keep knocking them.') },
          { id: 'c12fx-r4', front: q('Rút nam châm thì gai đi đâu?', 'Where do the spikes go without the magnet?'), back: q('Trọng lực và sức căng bề mặt kéo phẳng.', 'Gravity and surface tension flatten them.') },
          { id: 'c12fx-r5', front: q('Có người nuốt nam châm thì làm gì?', 'What if someone swallows magnets?'), back: q('Đi cấp cứu ngay, dù chưa thấy đau.', 'Go to emergency at once, even without pain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
