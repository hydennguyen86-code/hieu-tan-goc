/* Lesson: b11-jellyfish — Con sứa: tế bào gai tự bắn, mạng thần kinh không có não, sơ cứu vết đốt (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-jellyfish/sting-lab'].model, D = M.draw;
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
  function jelly(x, y, c) { return '<path d="M' + (x - 30) + ',' + y + ' Q' + (x - 28) + ',' + (y - 32) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 28) + ',' + (y - 32) + ' ' + (x + 30) + ',' + y + ' Q' + (x + 20) + ',' + (y + 7) + ' ' + (x + 10) + ',' + y + ' Q' + x + ',' + (y + 7) + ' ' + (x - 10) + ',' + y + ' Q' + (x - 20) + ',' + (y + 7) + ' ' + (x - 30) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 20) + ',' + (y + 10) + ' Q' + (x - 28) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 38) + ' M' + x + ',' + (y + 10) + ' Q' + (x - 8) + ',' + (y + 24) + ' ' + x + ',' + (y + 38) + ' M' + (x + 20) + ',' + (y + 10) + ' Q' + (x + 12) + ',' + (y + 24) + ' ' + (x + 20) + ',' + (y + 38), '#db2777', 4); }
  function cap(x, y, s) { return '<path d="M' + (x - 20) + ',' + (y - 24) + ' H' + (x + 20) + ' V' + (y + 14) + ' Q' + x + ',' + (y + 34) + ' ' + (x - 20) + ',' + (y + 14) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + s; }
  var figHook = q2(jelly(104, 60, PK) + path('M58,102 H150', '#ca8a04', 5));

  /* learning part 1 */
  var figCell = mid(cap(104, 66, path('M104,48 Q92,52 104,58 Q116,64 104,70 Q92,76 104,82', INK, 4) + path('M116,42 L124,26', INK, 4)));
  var figTrigger = mid(cap(94, 70, path('M94,54 Q84,58 94,64 Q104,70 94,76', INK, 4) + path('M106,46 L114,30', INK, 4)) + '<path d="M118,34 Q134,20 144,32 L154,24 V46 L144,38 Q132,48 118,34 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figFire = mid(cap(80, 68, '') + path('M80,44 V30 Q82,20 96,20 H136 M126,13 L137,20 L126,27', RD, 5) + ball(144, 40, 5, GN) + ball(134, 52, 4, GN));

  /* learning part 2 */
  var figNet = mid(jelly(104, 58, WH) + path('M80,50 L92,36 L104,48 L116,36 L128,50 M92,36 H116 M80,50 H128', BL, 3));
  var figPulse = mid(jelly(104, 58, PK) + [76, 95, 113, 132].map(function (x) { return ball(x, 56, 5, YL); }).join(''));
  var figFood = mid(jelly(92, 52, PK) + '<path d="M124,84 Q134,74 142,82 L152,76 V94 L142,88 Q134,96 124,84 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M122,74 L112,62', INK, 4));

  /* learning part 3 */
  var figRinse = mid(rect(58, 76, 92, 16, SK, 7) + path('M70,22 Q64,34 70,42 M88,22 Q82,34 88,42 M106,22 Q100,34 106,42 M124,22 Q118,34 124,42', BL, 5) + path('M76,84 H96 M104,84 H124', RD, 4));
  var figHot = mid('<path d="M62,58 H146 L138,102 H70 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,46 Q78,36 84,26 M104,46 Q98,36 104,26 M124,46 Q118,36 124,26', RD, 4));

  /* questions */
  var figC1 = q2(rect(82, 34, 44, 50, BL, 6) + path('M82,42 L62,72 M126,42 L146,72', BL, 12) + path('M96,28 H112', SK, 9));
  var figC2 = q2(jelly(104, 60, PK) + '<path d="M118,68 L138,68 L138,48 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP1 = q2(rect(60, 72, 88, 18, SK, 8) + path('M80,80 H126', RD, 5) + path('M104,24 V52', DG, 5) + ball(104, 60, 5, YL));
  var figP2 = q2(jelly(104, 60, GY));
  var figP3 = q2(jelly(82, 56, PK) + ball(136, 40, 13, SK) + path('M128,38 Q132,30 136,38 Q140,46 144,38', RD, 3));
  var figP4 = q2(path('M62,62 H138 M128,52 L139,62 L128,72', RD, 5) + path('M62,88 H138 M62,80 V96 M138,80 V96', INK, 4));
  var figP5 = ABC;
  var figP6 = q2(jelly(82, 50, SB) + path('M116,62 H128 M122,56 L129,62 L122,68', INK, 4) + rect(136, 60, 16, 8, '#ca8a04', 2));
  var figA1 = q2(ball(82, 42, 13, SK) + rect(70, 58, 24, 40, YL, 6) + path('M94,64 L118,76', SK, 8) + path('M100,64 L112,72', RD, 5) + path('M134,34 V68 M134,80 V84', RD, 9));
  var figA2 = q2(rect(58, 72, 92, 18, '#ca8a04', 2) + path('M104,70 V38 H140 V70', INK, 5) + ball(76, 64, 6, YL));
  var figA3 = q2(ball(74, 48, 12, SK) + ball(136, 48, 12, SK) + path('M88,38 Q104,20 120,34', INK, 3) + ball(104, 72, 13, PK) + path('M96,86 V98 M104,87 V100 M112,86 V98', '#db2777', 3));
  var figSummary = figFire;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-jellyfish',
    version: 1,
    minutes: 45,
    summary: q('Sứa không có não, chỉ có mạng thần kinh khắp thân. Xúc tu đầy ô gai đã nạp sẵn, đụng vào là tự bắn. Vì vậy sứa chết vẫn đốt được.', 'A jellyfish has no brain, just a nerve net all over. Its tentacles are full of loaded stinging cells that fire on touch. So even a dead one can sting.'),
    terms: [q('sứa', 'jellyfish'), q('tế bào gai', 'stinging cell'), q('mạng thần kinh', 'nerve net'), q('xúc tu', 'tentacle')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kỳ Thú Online', verified: '2026-12-27', title: q('Bị sứa đốt: làm gì đúng, tránh gì sai?', 'Jellyfish stings: what to do and what to avoid (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Hxon3EdmYEQ' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Con sứa đốt như thế nào? (tiếng Anh)', 'How does a jellyfish sting?'), url: 'https://www.youtube.com/watch?v=Pu_ijC8HFRU' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm, sóng đánh dạt một con sứa lên bãi, nằm bẹp dí như miếng rau câu. Em của Lan định bốc lên coi. Bà bán nước la lớn: “Bỏ xuống! Nó chết rồi vẫn đốt đó!” Lan ngạc nhiên. Nó còn không có não, cũng chẳng có tim nữa mà.', 'Early one morning the waves leave a jellyfish on the beach, flat as a lump of jelly. Lan’s little sibling wants to pick it up. The drinks seller shouts, “Put it down! It is dead but it still stings!” Lan is puzzled. It has no brain, and no heart either.'),
        prompt: q('Sao con sứa chết vẫn đốt được?', 'How can a dead jellyfish sting?'),
        figure: { svg: figHook, alt: q('Con sứa hồng nằm trên cát.', 'A pink jellyfish on the sand.') },
        options: [
          { text: q('Nó chỉ giả chết để rình mồi', 'It plays dead to catch prey') },
          { text: q('Cát nóng làm da mình rát', 'The hot sand burns your skin') },
          { text: q('Ô gai đã nạp sẵn, chạm là bắn', 'Its stinging cells are loaded and go off on touch') }
        ],
        answer: 2,
        reveal: q('Ô gai đã nạp sẵn, chạm là bắn. Xúc tu có hàng nghìn ô gai, mỗi ô giữ một ống nhọn cuộn chặt, căng như lò xo. Không cần não ra lệnh. Con sứa chết rồi, ô gai còn đó, đụng vào là bung.', 'Its stinging cells are loaded and go off on touch. Tentacles hold thousands of them, each with a sharp tube coiled as tight as a spring. No brain gives the order. The animal is dead, the cells are still there, and a touch sets them off.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-jellyfish/sting-lab',
        tasks: [
          { id: 'b11su-t1', auto: true, text: q('Mở Vết đốt đỡ hay nặng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Better or worse. Get 4 cases right on the first guess.') },
          { id: 'b11su-t2', auto: true, text: q('Mở Ở bãi biển. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the beach. Get 4 cases right on the first guess.') },
          { id: 'b11su-t3', auto: false, text: q('Thổi căng một cái bong bóng, giữ miệng rồi buông tay. Năng lượng làm nó bay có từ lúc nào? Rồi đánh dấu.', 'Blow up a balloon, pinch the neck, then let go. When was the energy for its flight put in? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cây lao tí hon', 'A tiny harpoon'), items: [
              { svg: figCell, alt: q('Một ô có ống cuộn bên trong và sợi lông.', 'A cell with a coiled tube inside and a hair.'), text: q('Mỗi **tế bào gai** chứa một túi nhỏ. Trong túi là **ống rỗng cuộn chặt**, ngâm trong **nọc**.', 'Each **stinging cell** holds a tiny capsule. Inside is a **tightly coiled hollow tube** bathed in **venom**.') },
              { svg: figTrigger, alt: q('Con cá chạm vào sợi lông của ô.', 'A fish touching the hair of the cell.'), text: q('Bên ngoài có **sợi lông cảm**. Con mồi vừa **chạm vào**, nắp túi **bật mở**.', 'Outside is a **trigger hair**. The moment prey **touches it**, the capsule’s lid **flips open**.') },
              { svg: figFire, alt: q('Ống đỏ phóng ra khỏi ô.', 'A red tube shooting out of the cell.'), text: q('Áp suất trong túi rất lớn. Ống **phóng ra** chưa tới **một phần nghìn giây**, đâm thủng và **bơm nọc**.', 'The pressure inside is huge. The tube **shoots out** in under **a thousandth of a second**, pierces and **injects venom**.') }
          ] },
          { type: 'check', question: mc('b11su-c1', 'predict',
            q('Lan mặc áo bơi dài tay ôm sát. Một con sứa quệt xúc tu ngang lưng áo. Phần da dưới lớp vải sẽ thế nào?', 'Lan wears a snug long-sleeved swim top. A jellyfish drags its tentacles across the back of it. What about the skin under the cloth?'),
            [
              [q('Đau hơn da trần', 'Worse than bare skin'), q('Vải nằm giữa thì kim phải đi xa hơn hay gần hơn?', 'With cloth between, is the way longer or shorter?')],
              [q('Hầu như không sao', 'Hardly affected'), q('Ống phóng ra rất ngắn, khó xuyên hết lớp vải.', 'The tubes are very short and rarely get through cloth.'), true],
              [q('Bị nhuộm hồng', 'Dyed pink'), q('Sứa có mang phẩm màu không?', 'Does a jellyfish carry dye?')],
              [q('Con sứa khen áo đẹp quá, hỏi mua ở đâu rồi rủ mấy con khác cùng đặt một lô có in tên', 'The jellyfish loves the top, asks where it is from and gets the others to order a batch with names on'), q('Con sứa có biết mua áo không?', 'Do jellyfish buy tops?')]
            ],
            q('Nhiều cứu hộ mặc đồ dài vì lí do này. Mặt và bàn tay vẫn phải cẩn thận.', 'Many lifeguards wear long suits for this reason. Faces and hands still need care.'),
            { svg: figC1, alt: q('Áo bơi dài tay màu xanh.', 'A blue long-sleeved swim top.') }) },
          { type: 'chain', title: q('Không não vẫn sống', 'Living without a brain'), items: [
              { svg: figNet, alt: q('Lưới xanh phủ trên thân sứa.', 'A blue net spread over a jellyfish.'), text: q('Tế bào thần kinh nối nhau thành **mạng lưới** khắp thân. **Không có não**, không có trung tâm.', 'Nerve cells link into a **net** all over the body. There is **no brain** and no centre.') },
              { svg: figPulse, alt: q('Bốn chấm vàng trên vành con sứa.', 'Four yellow dots on the rim of a jellyfish.'), text: q('**Nhiều cụm nhỏ** quanh vành phát **tín hiệu**. Cơ co lại, đẩy nước ra, con sứa tiến tới.', '**Many small clusters** around the rim send **signals**. Muscles squeeze, push out water, and it moves along.') },
              { svg: figFood, alt: q('Xúc tu đưa con cá về phía miệng.', 'Tentacles bringing a fish to the mouth.'), text: q('Một xúc tu dính mồi thì **chỗ đó co lại**, đưa mồi vào **miệng** ở giữa. Phần khác vẫn bơi.', 'When a tentacle catches prey, **that part curls** and brings it to the **mouth** in the middle. The rest swims on.') }
          ] },
          { type: 'check', question: mc('b11su-c2', 'explain',
            q('Con sứa bị cá cắn mất một góc ở vành dù. Nó vẫn co bóp và bơi được. Vì sao?', 'A fish bites a corner off the rim of a jellyfish’s bell. It still pulses and swims. Why?'),
            [
              [q('Nó chưa biết mình bị cắn', 'It has not noticed'), q('Không để ý thì nhịp bóp từ đâu ra?', 'Then where does the beat come from?')],
              [q('Nó mọc não mới', 'It grew a new brain'), q('Nó có não cũ để thay không?', 'Had it an old one to replace?')],
              [q('Các cụm khác giữ nhịp', 'Other clusters keep the beat'), q('Mất một, vẫn còn nhiều cụm quanh vành.', 'Lose one and many remain around the rim.'), true],
              [q('Nó dán băng cá nhân, uống ly nước cam rồi quay lại lớp bơi cho kịp giờ thầy điểm danh', 'It put on a plaster, drank some orange juice and hurried back to swimming class for the register'), q('Con sứa có đi học bơi không?', 'Do jellyfish take lessons?')]
            ],
            q('Không có trung tâm thì cũng không có chỗ nào hỏng là hỏng hết.', 'With no centre, there is no single spot whose loss stops it all.'),
            { svg: figC2, alt: q('Con sứa bị mất một góc.', 'A jellyfish with a corner missing.') }) },
          { type: 'chain', title: q('Lỡ bị đốt', 'If you get stung'), items: [
              { svg: figRinse, alt: q('Nước chảy lên cánh tay có vết đốt.', 'Water running over a stung arm.'), text: q('Lên bờ, **rửa bằng nước biển**. **Đừng chà**, đừng dùng nước ngọt. Gỡ xúc tu bằng **nhíp**.', 'Get ashore and **rinse with sea water**. **Do not rub** or use fresh water. Lift tentacles off with **tweezers**.') },
              { svg: figHot, alt: q('Chậu nước bốc hơi.', 'A steaming basin.'), text: q('NHS khuyên ngâm **nước nóng vừa chịu được** ít nhất **30 phút**. Người lớn thử trước để **khỏi phỏng**.', 'The NHS advises soaking in **bearably hot water** for at least **30 minutes**. An adult tests it to **avoid burns**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mỗi loài sứa một khác. Có loài đốt chỉ ngứa, có loài gây chết người. Cách sơ cứu cũng khác.', 'Species differ. Some stings just itch, others kill, and first aid differs as well.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: việc này cần não ra lệnh, hay từng tế bào tự làm được?', 'Ask: does this need orders from a brain, or can single cells do it?') },
        keyPoints: [
          { svg: figFire, alt: q('Ô gai chạm là tự bắn.', 'Stinging cells fire on touch.'), text: q('Con sứa chết vẫn đốt.', 'Even a dead one stings.') },
          { svg: figNet, alt: q('Sứa có mạng thần kinh, không có não.', 'Jellyfish have a nerve net, no brain.'), text: q('Tín hiệu lan khắp thân.', 'Signals spread all over.') },
          { svg: figRinse, alt: q('Bị đốt thì rửa nước biển, đừng chà.', 'Rinse stings in sea water; never rub.'), text: q('Khó thở thì gọi 115.', 'Trouble breathing: call 115.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết thần kinh của người gom về não và tuỷ sống. Ở sứa, các tế bào thần kinh toả đều như tấm lưới.', 'You know human nerves gather in a brain and spinal cord. In jellyfish the nerve cells spread out like a net.') }
        ]
      },
      practice: {
        questions: [
          mc('b11su-p1', 'find-error',
            q('Bạn nói: “Bị sứa đốt thì tè lên là hết, phim nào cũng vậy.” Nhầm ở đâu?', 'A friend says, “Pee on a jellyfish sting and it is cured. It is in all the films.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phim có phải là bác sĩ không?', 'Is a film a doctor?')],
              [q('Phải dùng nước ngọt', 'Use fresh water'), q('Nước ngọt làm ô gai chưa bắn thì sao?', 'What does fresh water do to unfired cells?')],
              [q('Phải chà bằng cát', 'Rub it with sand'), q('Chà lên thì ô gai còn sót sẽ thế nào?', 'What will leftover cells do when rubbed?')],
              [q('Cách đó không giúp gì, còn có thể làm những ô gai còn dính trên da bắn thêm; hãy rửa bằng nước biển', 'It does no good and may make cells still stuck to the skin fire as well; rinse with sea water'), q('Y tế Anh (NHS) cũng dặn đừng làm vậy.', 'Britain’s NHS says not to do it either.'), true]
            ],
            q('Mẹo trong phim nghe vui, còn vết đốt thì là thật.', 'Film tricks are funny, but the sting is real.'),
            { svg: figP1, alt: q('Cánh tay có vết đốt.', 'An arm with a sting.') }),
          mc('b11su-p2', 'what-if',
            q('Giả sử có thuốc làm cả mạng thần kinh của sứa ngừng hoạt động, còn các tế bào khác vẫn sống. Con sứa sẽ thế nào?', 'Suppose a drug shut down a jellyfish’s whole nerve net while its other cells stayed alive. What would happen?'),
            [
              [q('Bơi nhanh hơn', 'It swims faster'), q('Ai ra lệnh cho cơ bóp nữa?', 'What would tell the muscles to squeeze?')],
              [q('Tan ngay vào nước', 'It dissolves at once'), q('Tế bào còn sống thì thân có tan không?', 'If cells live, does the body dissolve?')],
              [q('Trôi lờ đờ mà vẫn đốt', 'It drifts, yet still stings'), q('Ô gai tự bắn được, không đợi thần kinh.', 'Stinging cells can fire by themselves.'), true],
              [q('Nó dùng thời gian rảnh để viết hồi kí, đặt tên là Một Đời Trôi Dạt và bán chạy nhất biển', 'It uses the free time to write its memoirs, A Life Adrift, which becomes the sea’s best-seller'), q('Con sứa có cầm bút được không?', 'Can a jellyfish hold a pen?')]
            ],
            q('Thần kinh có thể chỉnh cho ô gai dễ bắn hay khó bắn, nhưng không bắt buộc phải có.', 'Nerves can make the cells quicker or slower to fire, but are not required.'),
            { svg: figP2, alt: q('Con sứa màu xám.', 'A grey jellyfish.') }),
          mc('b11su-p3', 'explain',
            q('Sứa không có não mà đã sống trên Trái Đất hơn nửa tỉ năm. Vì sao không có não vẫn sống tốt?', 'Jellyfish have no brain, yet have been around for over half a billion years. Why do they manage so well without one?'),
            [
              [q('Nó gặp may suốt', 'Sheer luck all along'), q('May mắn có kéo dài nửa tỉ năm không?', 'Can luck last half a billion years?')],
              [q('Nó trôi theo dòng, mồi tự chạm vào xúc tu; não tốn nhiều năng lượng mà ở đây ít khi cần tới', 'It drifts and prey bumps into its tentacles; a brain costs much energy and is seldom needed here'), q('Cơ thể hợp với cách sống là đủ.', 'A body that suits its way of life is enough.'), true],
              [q('Nó mượn não của cá', 'It borrows fish brains'), q('Ăn cá xong có thông minh hơn không?', 'Does eating fish lend you a brain?')],
              [q('Não của nó tàng hình', 'Its brain is invisible'), q('Mổ ra soi kính hiển vi có thấy không?', 'Would a microscope show one?')]
            ],
            q('Có loài sứa hộp còn học được từ kinh nghiệm, dù không có não tập trung.', 'Some box jellyfish can even learn from experience without a central brain.'),
            { svg: figP3, alt: q('Con sứa và một cái đầu có não.', 'A jellyfish and a head with a brain.') }),
          {
            id: 'b11su-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ống trong một ô gai dài 0,6 mm, phóng hết ra ngoài trong 0,03 ms. Tốc độ trung bình của đầu ống là bao nhiêu mét trên giây?', 'The tube in a stinging cell is 0.6 mm long and shoots out fully in 0.03 ms. What is the average speed of its tip in metres per second?'),
            figure: { svg: figP4, alt: q('Mũi tên và thước đo.', 'An arrow and a ruler.') },
            answer: 20, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 0.05, feedback: q('Con chia ngược rồi. Tốc độ là quãng đường chia thời gian.', 'You divided the wrong way round. Speed is distance over time.') },
              { value: 72, feedback: q('Con đã đổi sang km/h. Đề hỏi m/s.', 'That is in km/h. The question asks for m/s.') }
            ],
            wrongFeedback: q('1 mm trong 1 ms bằng bao nhiêu m/s?', 'What is 1 mm per 1 ms in m/s?'),
            hint: q('Mili chia mili thì triệt tiêu. Chỉ còn phép chia hai số.', 'Milli over milli cancels, which leaves a simple division.'),
            explain: q('Nhanh bằng xe máy chạy ngoài quốc lộ, mà chỉ trên quãng đường chưa bằng hạt cát to.', 'As fast as a motorbike on a highway, over a distance smaller than a coarse grain of sand.')
          },
          {
            id: 'b11su-p5', type: 'order', kind: 'predict',
            prompt: q('Trong một ô gai khi chân người quệt phải: xếp thứ tự.', 'In a stinging cell as a leg brushes past: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Sợi lông cảm bị chạm', 'The trigger hair is touched') },
              { text: q('Nắp túi bật mở', 'The lid of the capsule flips open') },
              { text: q('Ống cuộn phóng ra, đâm vào da', 'The coiled tube shoots out into the skin') },
              { text: q('Nọc theo ống chảy vào', 'Venom flows in along the tube') }
            ],
            wrongFeedback: q('Nắp chưa mở thì ống ra được không?', 'Can the tube leave before the lid opens?'),
            hint: q('Lông, nắp, ống, nọc.', 'Hair, lid, tube, venom.'),
            explain: q('Mỗi ô chỉ bắn một lần. Con sứa phải làm ô mới để thay.', 'Each cell fires a single time. The jellyfish must grow new ones.')
          },
          mc('b11su-p6', 'compute',
            q('Một con sứa nặng 4 kg, nước chiếm 95% khối lượng. Nếu phơi khô tới khi hết sạch nước thì còn lại bao nhiêu gam?', 'A jellyfish weighs 4 kg, and 95% of that is water. If it is dried until no water is left, how many grams remain?'),
            [
              [q('200 g', '200 g'), q('Phần không phải nước là 5% của 4 kg.', 'What is not water is 5% of 4 kg.'), true],
              [q('3 800 g', '3 800 g'), q('Đó là phần nước đã bay đi.', 'That is the water that has gone.')],
              [q('20 g', '20 g'), q('Một kilôgam có bao nhiêu gam?', 'How many grams in a kilogram?')],
              [q('950 g', '950 g'), q('Con mới lấy 95% của một kilôgam, mà lại là nước.', 'That is 95% of one kilogram, and it is water.')]
            ],
            q('Món gỏi sứa giòn sần sật là phần khung mềm này, đã được ướp muối và phèn.', 'Crunchy jellyfish salad is this soft frame, cured with salt and alum.'),
            { svg: figP6, alt: q('Con sứa và miếng khô nhỏ.', 'A jellyfish and a small dry piece.') })
        ]
      },
      apply: {
        intro: q('Vết đốt nguy hiểm, cái bẫy chuột, và trò ném sứa.', 'A dangerous sting, a mousetrap and a jellyfish-throwing game.'),
        questions: [
          mc('b11su-a1', 'real-world',
            q('Ngoài biển, em của Nam bị sứa quấn quanh tay. Mấy phút sau em khó thở, mặt tái, môi sưng. Nam nên làm gì?', 'At the seaside a jellyfish wraps round the arm of Nam’s little sibling. Minutes later the child struggles to breathe, turns pale and has swollen lips. What should Nam do?'),
            [
              [q('Gọi cứu hộ và 115 ngay, đưa em lên bờ, ở sát bên em', 'Call the lifeguard and 115 at once, get the child ashore and stay close'), q('Khó thở, tái, sưng môi là dấu hiệu nguy hiểm tính mạng.', 'Trouble breathing, paleness and swollen lips can mean life is at risk.'), true],
              [q('Chờ xem có đỡ không', 'Wait and see'), q('Khó thở thì chờ được mấy phút?', 'How long can someone wait who cannot breathe?')],
              [q('Cho em uống nước ngọt', 'Give a fizzy drink'), q('Đang khó thở mà uống thì có sặc không?', 'Could a drink choke them right now?')],
              [q('Bơi ra tìm đúng con sứa đó, bắt nó xin lỗi trước mặt cả bãi biển rồi viết bản kiểm điểm', 'Swim out to find that jellyfish and make it apologise in front of the whole beach and write lines'), q('Bơi ra tìm nó thì em ở với ai?', 'If you swim off, who stays with the child?')]
            ],
            q('Vết đốt nhẹ thì rửa nước biển, gỡ xúc tu bằng nhíp, nhờ người lớn ngâm nước nóng vừa chịu được.', 'For mild stings, rinse in sea water, lift tentacles off with tweezers and have an adult prepare bearably hot water to soak it.'),
            { svg: figA1, alt: q('Em bé bị đốt ở tay.', 'A child stung on the arm.') }),
          mc('b11su-a2', 'connect',
            q('Ông gài bẫy chuột: kéo lò xo, móc chốt lại rồi đi ngủ. Nửa đêm chuột khều nhẹ miếng mồi, “tách!”. Giống điều gì trong bài?', 'Grandad sets a mousetrap: he pulls back the spring, hooks the catch and goes to bed. At midnight a mouse nudges the bait. Snap! What in the lesson is this like?'),
            [
              [q('Mạng thần kinh toả đều', 'The spread-out nerve net'), q('Cái bẫy có thần kinh không?', 'Has the trap any nerves?')],
              [q('Vành dù co bóp để bơi', 'The bell pulsing along'), q('Cái bẫy có bơi đi đâu không?', 'Is the trap swimming anywhere?')],
              [q('Nước biển rửa vết đốt', 'Rinsing with sea water'), q('Ông có rửa cái gì không?', 'Is Grandad rinsing anything?')],
              [q('Sức đã nạp sẵn từ trước, chỉ cần đụng khẽ là bung ra, khỏi chờ ai điều khiển', 'The force is loaded in advance, and a light touch sets it free with nobody in charge'), q('Vì vậy con sứa chết rồi vẫn đốt được.', 'That is why a dead jellyfish can still sting.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bẫy chuột gài lại được, còn ô gai bắn xong là bỏ.', 'The picture breaks at one point: a trap can be set again, while a fired stinging cell is finished.'),
            { svg: figA2, alt: q('Cái bẫy chuột có mồi.', 'A mousetrap with bait.') }),
          {
            id: 'b11su-a3', type: 'open', kind: 'explain',
            prompt: q('Trên bãi biển có mấy con sứa dạt vào. Bạn con lấy que hất, ném qua ném lại cho vui, rủ con chơi. Con nói gì?', 'Some jellyfish have washed up on the beach. Your friends flick them with sticks and throw them at each other, and want you to join in. What do you say?'),
            figure: { svg: figA3, alt: q('Hai bạn ném con sứa.', 'Two children throwing a jellyfish.') },
            points: [
              q('Sứa chết vẫn đốt, trúng mắt thì rất nguy hiểm.', 'Dead ones still sting, and in the eye that is serious.'),
              q('Mảnh vụn văng ra cũng có ô gai, em nhỏ dễ đạp phải.', 'Broken bits sting too, and small children may tread on them.'),
              q('Báo cứu hộ dọn, rủ bạn chơi trò khác.', 'Tell the lifeguard to clear them and suggest another game.')
            ],
            model: q('Con nói: “Dừng lại, nó chết rồi mà vẫn đốt đó! Văng trúng mắt là đi bệnh viện luôn. Mấy đứa nhỏ đi chân không nữa kìa. Bỏ que xuống đi, để mình chạy báo chú cứu hộ. Xong rồi tụi mình đắp lâu đài cát, thi coi ai cao hơn.”', 'I say, “Stop, they still sting even when dead! One in the eye and it is off to hospital. There are little kids barefoot here too. Put the sticks down and I will tell the lifeguard. Then let us build sandcastles and see whose is tallest.”'),
            explain: q('Rửa que và tay bằng nước biển sau đó.', 'Rinse sticks and hands in sea water afterwards.')
          }
        ],
        mission: q('Hỏi người lớn: bãi biển nhà mình hay đi có sứa vào mùa nào? Viết ra ba việc cần nhớ rồi dán vào túi đồ bơi.', 'Ask an adult: in which season are there jellyfish at the beach you visit? Write down three things to remember and stick them in your swim bag.')
      },
      review: {
        cards: [
          { id: 'b11su-r1', front: q('Vì sao sứa chết vẫn đốt?', 'Why can a dead jellyfish sting?'), back: q('Ô gai tự bắn khi bị chạm.', 'Stinging cells fire when touched.') },
          { id: 'b11su-r2', front: q('Sứa có não không?', 'Does a jellyfish have a brain?'), back: q('Không, nó có mạng thần kinh.', 'No, it has a nerve net.') },
          { id: 'b11su-r3', front: q('Rửa vết sứa đốt bằng gì?', 'What do you rinse a sting with?'), back: q('Nước biển, đừng dùng nước ngọt.', 'Sea water, not fresh water.') },
          { id: 'b11su-r4', front: q('Có nên chà vết đốt không?', 'Should you rub a sting?'), back: q('Không, ô gai sẽ bắn thêm.', 'No, more cells would fire.') },
          { id: 'b11su-r5', front: q('Bị đốt mà khó thở thì sao?', 'Stung and struggling to breathe?'), back: q('Gọi cứu hộ và 115 ngay.', 'Call the lifeguard and 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
