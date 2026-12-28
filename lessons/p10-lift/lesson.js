/* Lesson: p10-lift — Lực nâng của cánh (Vật lí 10, động lực học, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-lift/wing-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wing(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x + 6) + ',' + (y - 14) + ' ' + (x + 26) + ',' + (y - 10) + ' L' + (x + 62) + ',' + (y + 12) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>'; }
  function plane(x) { return '<path d="M' + x + ',66 Q' + (x + 6) + ',56 ' + (x + 24) + ',56 H' + (x + 68) + ' Q' + (x + 78) + ',62 ' + (x + 78) + ',68 Q' + (x + 76) + ',76 ' + (x + 62) + ',76 H' + (x + 18) + ' Q' + (x + 4) + ',76 ' + x + ',66 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 36) + ',76 L' + (x + 22) + ',92 M' + (x + 6) + ',56 L' + x + ',40', INK, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,46 H72 Q98,48 104,88', '#64748b', 5) + path('M60,34 H98 M90,28 L99,34 L90,40', BL, 3) + sep(126) + big(263, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTurn = centred(wing(66, 56) + path('M56,82 Q100,82 124,96 M116,97 L125,97 L122,88', BL, 4), 108);
  var figReact = centred(wing(60, 66) + path('M90,48 V32 M83,39 L90,31 L97,39', GN, 4) + path('M90,82 V96 M83,89 L90,97 L97,89', BL, 4), 109);
  var figPress = centred(wing(60, 60) + '<circle cx="74" cy="36" r="3" fill="' + BL + '"/><circle cx="100" cy="36" r="3" fill="' + BL + '"/><circle cx="66" cy="78" r="3" fill="' + BL + '"/><circle cx="78" cy="78" r="3" fill="' + BL + '"/><circle cx="90" cy="82" r="3" fill="' + BL + '"/><circle cx="102" cy="86" r="3" fill="' + BL + '"/><circle cx="70" cy="90" r="3" fill="' + BL + '"/><circle cx="84" cy="93" r="3" fill="' + BL + '"/>', 109);

  /* learning part 2 */
  var figSpeed = centred(rect(58, 80, 16, 12, '#93c5fd', 2) + rect(88, 44, 16, 48, '#2563eb', 2), 119);
  var figAngle = centred(path('M56,70 H112', GY, 3) + path('M60,58 L108,80', INK, 6), 116);
  var figStall = centred(path('M62,46 L104,90', INK, 6) + path('M80,40 Q92,36 90,46 Q86,52 82,46 M100,54 Q114,50 112,62 Q106,70 102,62 M116,78 Q130,74 128,86 Q122,94 118,86', RD, 3), 106);

  /* learning part 3 */
  var figBird = centred(path('M56,58 Q74,38 88,62 Q102,38 120,58', INK, 5), 112);
  var figCar = centred('<path d="M56,84 L64,70 L88,66 L104,78 H128 V88 H56 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + ball(72, 88, 6, INK) + ball(114, 88, 6, INK) + path('M58,68 V52 M52,50 H70', INK, 5), 111);

  /* questions */
  var figC1 = card(path('M60,56 L104,72', '#fdba74', 13) + path('M124,56 H138 M124,68 H138 M124,80 H138', BL, 3) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figC2 = card(plane(56) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP1 = card(wing(60, 68) + '<circle cx="66" cy="40" r="5" fill="' + RD + '"/><circle cx="66" cy="90" r="5" fill="' + BL + '"/>' + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP2 = card(ball(84, 64, 24, '#e2e8f0') + '<circle cx="76" cy="56" r="5" fill="#94a3b8"/><circle cx="94" cy="72" r="6" fill="#94a3b8"/>' + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M56,62 Q60,54 76,54 H124 Q134,60 134,66 Q132,74 118,74 H72 Q58,74 56,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M62,74 L56,90 M92,54 L80,38', INK, 5) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP4 = card(ball(84, 66, 25, '#fff') + path('M84,66 L98,52 M66,66 H70 M84,48 V52 M98,66 H102', INK, 3) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(plane(56) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 36, 34, 40, '#93c5fd', 5) + rect(56, 76, 44, 14, '#60a5fa', 4) + path('M60,68 H94', INK, 5) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figA2 = card(ball(84, 46, 11, '#fed7aa') + path('M56,72 Q66,66 76,72 Q86,78 96,72 Q106,66 116,72', BL, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA3 = card(ball(74, 48, 10, '#fed7aa') + rect(63, 62, 22, 32, '#fde68a', 7) + ball(116, 60, 14, '#e0f2fe') + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figSummary = centred(wing(60, 66) + path('M90,48 V32 M83,39 L90,31 L97,39', GN, 4) + path('M90,82 V96 M83,89 L90,97 L97,89', BL, 4), 109);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-lift',
    version: 1,
    minutes: 45,
    summary: q('Cánh nghiêng hắt không khí xuống, không khí đẩy trả cánh lên: đó là lực nâng. Bay nhanh thì nâng mạnh. Nghiêng quá thì gió bong ra, mất nâng.', 'A tilted wing throws air down and the air pushes the wing up: that is lift. Faster means more. Tilt too far and the air breaks away.'),
    terms: [q('lực nâng', 'lift'), q('góc tới', 'angle of attack'), q('thất tốc', 'stall'), q('áp suất', 'pressure')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa ra là vậy', verified: '2026-12-27', title: q('Vì sao máy bay nặng 400 tấn vẫn bay được?', 'Why can a 400-tonne plane fly? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Hn6ShMlWiUY' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Máy bay thật ra bay bằng cách nào? (tiếng Anh)', 'How do airplanes actually fly?'), url: 'https://www.youtube.com/watch?v=p4VHMsIuPmk' }
    ],
    steps: {
      hook: {
        scenario: q('Con cầm một mép tờ giấy, đưa sát dưới môi. Tờ giấy rũ xuống. Con thổi mạnh, cho gió lướt ngay phía trên tờ giấy.', 'Hold one edge of a sheet of paper just below your lips. It droops. Now blow hard, so the air runs just over the top of it.'),
        prompt: q('Phần giấy đang rũ sẽ ra sao?', 'What happens to the drooping part?'),
        figure: { svg: figHook, alt: q('Tờ giấy rũ và luồng gió.', 'A drooping sheet and a stream of air.') },
        options: [
          { text: q('Bị gió ép rũ xuống thêm', 'The air presses it down further') },
          { text: q('Đứng im, vì con thổi ở trên chứ không thổi dưới', 'It stays put, since you blew above and not below') },
          { text: q('Nhấc lên theo luồng gió', 'It rises along the stream') }
        ],
        answer: 2,
        reveal: q('Luồng gió bám theo mặt giấy cong nên bị bẻ xuống dưới. Giấy kéo gió xuống thì gió kéo giấy lên. Nói cách khác, áp suất ngay trên mặt giấy tụt đi, không khí bên dưới đẩy giấy lên. Cánh máy bay làm đúng việc ấy, chỉ là to hơn nhiều.', 'The stream clings to the curved paper and is turned downward. The paper pulls air down, so the air pulls the paper up. Put another way, pressure just above it drops and the air beneath pushes it up. A plane’s wing does the same on a far larger scale.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-lift/wing-lab',
        tasks: [
          { id: 'p10lf-t1', auto: true, text: q('Mở Lực nâng đổi thế nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What lift does. Get 4 cases right on the first guess.') },
          { id: 'p10lf-t2', auto: true, text: q('Mở Gió đẩy đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way the push goes. Get 4 cases right on the first guess.') },
          { id: 'p10lf-t3', auto: false, text: q('Gấp hai máy bay giấy giống nhau. Một chiếc bẻ mép sau cánh lên chút xíu, chiếc kia để phẳng. Phóng thử. Khác gì? Kể rồi đánh dấu.', 'Fold two identical paper planes. Bend the back edge of one plane’s wings up slightly, leave the other flat. Throw both. What differs? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hắt gió xuống để được đẩy lên', 'Throw air down to be pushed up'), items: [
              { svg: figTurn, alt: q('Gió bị cánh bẻ xuống.', 'Air turned downward by a wing.'), text: q('Cánh hơi **nghiêng** và cong. Gió đi qua thì **bị bẻ xuống**, cả ở mặt dưới lẫn **mặt trên**.', 'A wing is slightly **tilted** and curved. Air passing it is **turned downward**, below and **above** alike.') },
              { svg: figReact, alt: q('Cánh đi lên, khí đi xuống.', 'Wing up, air down.'), text: q('**Định luật ba Newton**: cánh đẩy khí **xuống** thì khí đẩy cánh **lên**. Đó là **lực nâng**.', '**Newton’s third law**: the wing pushes air **down**, so air pushes the wing **up**. That is **lift**.') },
              { svg: figPress, alt: q('Ít chấm phía trên, nhiều chấm phía dưới.', 'Few dots above, many below.'), text: q('Nhìn theo áp suất: phía trên khí **nhanh**, áp suất **thấp**; phía dưới áp suất **cao hơn**. Hai cách kể **cùng một chuyện**.', 'Seen as pressure: air above is **fast** at **low** pressure; pressure below is **higher**. Two ways to tell **one story**.') }
          ] },
          { type: 'check', question: mc('p10lf-c1', 'predict',
            q('Đứng trước quạt máy, con xoè bàn tay nằm ngang rồi nghiêng cho mép phía quạt cao hơn một chút. Tay con thấy sao?', 'Before a fan, hold your hand flat, then tilt it so the edge facing the fan is a little higher. What does your hand feel?'),
            [
              [q('Bị ấn xuống, vì gió đè lên lưng bàn tay từ phía trên', 'Pressed down, as the wind bears on the back of the hand from above'), q('Mặt nào của bàn tay đang hứng gió?', 'Which side of the hand faces the wind?')],
              [q('Bị nhấc lên', 'Lifted up'), q('Lòng bàn tay hắt gió xuống, gió đẩy tay lên.', 'The palm throws air down, and air pushes the hand up.'), true],
              [q('Không có gì', 'Nothing'), q('Con thử chưa? Gió có đổi hướng khi gặp tay không?', 'Have you tried? Does the wind turn at your hand?')],
              [q('Bị hút thẳng về phía cái quạt vì gió quay ngược trở lại', 'Sucked straight towards the fan because the wind turns back on itself'), q('Gió thổi tới con hay thổi về quạt?', 'Does the wind blow at you or at the fan?')]
            ],
            q('Nghiêng ngược lại thì tay bị ấn xuống. Thử với quạt có lồng, đứng xa một chút. Đừng thò tay ra cửa xe đang chạy.', 'Tilt it the other way and it is pressed down. Try with a caged fan, standing back a little. Never put a hand out of a moving car.'),
            { svg: figC1, alt: q('Bàn tay nghiêng trước gió.', 'A tilted hand in the wind.') }) },
          { type: 'chain', title: q('Nâng nhiều hay ít', 'More lift or less'), items: [
              { svg: figSpeed, alt: q('Hai cột, cột sau cao gấp bốn.', 'Two bars, the second four times taller.'), text: q('Lực nâng tỉ lệ với **bình phương tốc độ**: nhanh **gấp đôi** thì nâng **gấp bốn**.', 'Lift goes with the **square of speed**: **twice** as fast gives **four times** the lift.') },
              { svg: figAngle, alt: q('Cánh nghiêng so với gió.', 'A wing tilted to the wind.'), text: q('**Góc tới** là góc giữa cánh và luồng gió. Góc **lớn thêm một chút** thì nâng **mạnh hơn**.', 'The **angle of attack** is between wing and wind. A **slightly larger** angle gives **more** lift.') },
              { svg: figStall, alt: q('Gió xoáy sau cánh nghiêng gắt.', 'Swirls behind a steep wing.'), text: q('Quá chừng **15 độ**, gió **bong khỏi** mặt trên và xoáy lung tung: **thất tốc**, lực nâng tụt hẳn.', 'Beyond about **15 degrees**, air **breaks away** from the top and swirls: a **stall**, and lift collapses.') }
          ] },
          { type: 'check', question: mc('p10lf-c2', 'explain',
            q('Sắp đáp, máy bay bay chậm lại. Con nhìn ra cánh thấy những tấm lớn xoè ra phía sau và cụp xuống. Để làm gì?', 'About to land, the plane slows. Out on the wing, large panels slide back and droop. What are they for?'),
            [
              [q('Để khách ngắm cho vui', 'For passengers to admire'), q('Máy phức tạp như vậy mà để ngắm thôi sao?', 'All that machinery for a view?')],
              [q('Để cánh bớt nóng', 'To cool the wing'), q('Bay chậm thì cánh có nóng hơn không?', 'Does flying slowly heat a wing?')],
              [q('Để bay chậm mà vẫn đủ lực nâng', 'To keep enough lift at low speed'), q('Cánh rộng và cong hơn thì bẻ gió nhiều hơn.', 'A larger, more curved wing turns more air.'), true],
              [q('Để nước mưa đọng ở trên mặt cánh chảy hết xuống trước khi chạm đất', 'To let the rain that has gathered on top of the wing run off before touching down'), q('Ngày nắng người ta có xoè chúng ra không?', 'Are they used on sunny days?')]
            ],
            q('Chúng cũng làm tăng lực cản, giúp máy bay chậm lại. Vì vậy lúc bay đường dài người ta thu hết vào.', 'They add drag as well, which helps the plane slow. So on a long cruise they are tucked away.'),
            { svg: figC2, alt: q('Máy bay sắp đáp.', 'A plane about to land.') }) },
          { type: 'chain', title: q('Cánh ở khắp nơi', 'Wings everywhere'), items: [
              { svg: figBird, alt: q('Con chim.', 'A bird.'), text: q('**Chim, diều, trực thăng, cánh quạt gió** đều sống nhờ **bẻ hướng không khí**.', '**Birds, kites, helicopters and wind turbines** all live by **turning the air**.') },
              { svg: figCar, alt: q('Xe đua có cánh sau.', 'A racing car with a rear wing.'), text: q('**Xe đua** lắp cánh **lật ngược**: gió ép xe **xuống**, bánh bám đường khi vào cua.', '**Racing cars** carry **upside-down** wings: air presses them **down**, so tyres grip in bends.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Con số 15 độ thay đổi theo loại cánh. Tính thật chính xác luồng khí quanh cánh vẫn cần ống gió và máy tính mạnh.', 'The 15 degree figure varies with the wing. Working out the airflow exactly still takes wind tunnels and powerful computers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này đang hắt không khí về hướng nào?', 'Ask: which way is this thing throwing the air?') },
        keyPoints: [
          { svg: figReact, alt: q('Cánh lên, khí xuống.', 'Wing up, air down.'), text: q('Hắt khí xuống thì được khí đẩy lên.', 'Throw air down and it pushes you up.') },
          { svg: figSpeed, alt: q('Hai cột.', 'Two bars.'), text: q('Nhanh gấp đôi, nâng gấp bốn.', 'Twice the speed, four times the lift.') },
          { svg: figStall, alt: q('Gió xoáy.', 'Swirling air.'), text: q('Nghiêng quá, gió bong ra, mất lực nâng.', 'Tilt too far, air breaks away, lift is lost.') }
        ],
        links: [
          { lesson: 'p10-action-reaction', note: q('Con đã biết A đẩy B thì B đẩy trả A. Ở đây A là cánh, B là không khí.', 'You know that if A pushes B, B pushes back on A. Here A is the wing and B is the air.') },
          { lesson: 'p10-drag', note: q('Con đã biết không khí cản vật chuyển động. Bài này xem cũng không khí ấy, bẻ đúng hướng, lại nâng được vật.', 'You know air resists motion. This lesson shows how the same air, turned the right way, can hold things up.') }
        ]
      },
      practice: {
        questions: [
          mc('p10lf-p1', 'find-error',
            q('Bạn con giải thích: “Mặt trên cánh cong nên dài hơn. Khí phía trên phải chạy nhanh để gặp lại khí phía dưới ở đuôi cánh.” Nhầm ở đâu?', 'Your friend explains: “The top of a wing is curved, so longer. Air above must hurry to meet the air below again at the back.” Where is the slip?'),
            [
              [q('Mặt dưới của cánh mới là mặt cong, còn mặt trên bao giờ cũng phẳng lì', 'It is the underside of a wing that curves; the top is always perfectly flat'), q('Con nhìn cánh máy bay thật bao giờ chưa?', 'Have you looked at a real wing?')],
              [q('Không nhầm, sách nào cũng viết vậy', 'No slip: every book says so'), q('Máy bay giấy cánh phẳng thì bay bằng gì?', 'How does a flat paper plane fly, then?')],
              [q('Khí phía trên chạy chậm hơn', 'The air above is slower'), q('Đo trong ống gió thì phía nào nhanh hơn?', 'Which side is faster in a wind tunnel?')],
              [q('Hai phần khí chẳng có hẹn nhau, và phần trên tới trước', 'The two lots of air have no date; the top one gets there first'), q('Phần trên nhanh hơn nhiều so với cần để gặp lại.', 'The upper air is far quicker than a meeting would need.'), true]
            ],
            q('NASA xếp đây vào những lời giải thích sai phổ biến nhất. Khí phía trên đúng là nhanh hơn, nhưng không phải vì phải đuổi cho kịp.', 'NASA lists it among the most common wrong explanations. The upper air is indeed faster, but not because it must catch up.'),
            { svg: figP1, alt: q('Hai chấm khí trên và dưới cánh.', 'Two dots of air, above and below a wing.') }),
          mc('p10lf-p2', 'what-if',
            q('Nếu đem một chiếc máy bay chở khách lên Mặt Trăng, cho chạy thật nhanh trên đường băng thì sao?', 'What if an airliner were taken to the Moon and driven very fast along a runway?'),
            [
              [q('Nó bay lên dễ hơn', 'It takes off more easily'), q('Trọng lực yếu thì tốt, còn cái gì nâng nó?', 'Weak gravity helps, but what lifts it?')],
              [q('Nó bay y như ở nhà', 'It flies as it does at home'), q('Quanh Mặt Trăng có không khí không?', 'Is there air around the Moon?')],
              [q('Cánh không nâng được chút nào', 'The wings give no lift at all'), q('Không có khí thì không có gì để hắt xuống.', 'No air, so nothing to throw down.'), true],
              [q('Nó bay lên được nhưng chỉ bay được ở nơi có nắng, vì chỗ tối thì lạnh quá', 'It rises, but can fly just where the Sun shines because the dark side is too cold'), q('Nắng có thay được không khí không?', 'Can sunlight stand in for air?')]
            ],
            q('Động cơ cũng tắt vì không có oxygen. Muốn bay ở đó phải dùng tên lửa: nó mang theo khí của mình để phụt ra.', 'Its engines would stop too, with no oxygen. To fly there you need a rocket: it carries its own gas to throw out.'),
            { svg: figP2, alt: q('Mặt Trăng.', 'The Moon.') }),
          mc('p10lf-p3', 'explain',
            q('Máy bay nhào lộn bay ngửa bụng lên trời được cả phút mà không rớt. Vì sao?', 'Stunt planes can fly belly up for a whole minute without falling. Why?'),
            [
              [q('Vì lúc lật ngửa thì trọng lực đổi chiều, kéo nó ngược lên trời', 'Because once it is upside down gravity changes direction and pulls it up at the sky'), q('Phi công lúc ấy bị kéo về phía nào?', 'Which way is the pilot pulled then?')],
              [q('Vì phi công chếch mũi sao cho cánh vẫn hắt gió xuống', 'Because the pilot angles the nose so the wings still throw air down'), q('Độ nghiêng quan trọng hơn hình cong của cánh.', 'The tilt matters more than the curve.'), true],
              [q('Vì nó bay nhanh quá, chưa kịp rớt', 'Because it is too fast to fall'), q('Một phút có đủ để vật rơi không?', 'Is a minute long enough to fall?')],
              [q('Vì động cơ kéo nó lên', 'Because the engine pulls it up'), q('Động cơ đẩy về trước hay lên trên?', 'Does the engine push forward or up?')]
            ],
            q('Vậy hình cong chỉ giúp cánh làm việc nhẹ nhàng hơn. Cánh phẳng như máy bay giấy, nghiêng đúng độ, vẫn bay được.', 'So the curve just makes a wing work more smoothly. A flat wing, like a paper plane’s, flies too at the right tilt.'),
            { svg: figP3, alt: q('Máy bay lật ngửa.', 'A plane upside down.') }),
          {
            id: 'p10lf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở 60 m/s, cánh tạo lực nâng 180 kN. Độ nghiêng giữ nguyên, lực nâng tỉ lệ với bình phương tốc độ. Ở 90 m/s lực nâng là bao nhiêu kN?', 'At 60 m/s a wing gives 180 kN of lift. At the same tilt, lift goes with the square of speed. How many kN does it give at 90 m/s?'),
            figure: { svg: figP4, alt: q('Đồng hồ tốc độ.', 'A speed dial.') },
            answer: 405, tolerance: 0, unit: q('kN', 'kN'),
            commonErrors: [
              { value: 270, feedback: q('Con nhân một lần. “Bình phương” nghĩa là nhân mấy lần?', 'You multiplied once. How many times does “square” ask for?') },
              { value: 80, feedback: q('Con chia. Bay nhanh hơn thì nâng mạnh hơn hay yếu hơn?', 'You divided. Does going faster lift more, or less?') }
            ],
            wrongFeedback: q('Tốc độ gấp mấy lần lúc đầu?', 'How many times the first speed is it?'),
            hint: q('90 : 60 = 1,5 rồi 1,5 × 1,5 = 2,25.', '90 ÷ 60 = 1.5, then 1.5 × 1.5 = 2.25.'),
            explain: q('180 × 2,25 = 405 kN. Vì vậy máy bay phải chạy lấy đà: đủ nhanh thì mới đủ lực nâng để rời đất.', '180 × 2.25 = 405 kN. That is why a plane needs a run-up: at enough speed, there is enough lift to leave the ground.')
          },
          {
            id: 'p10lf-p5', type: 'order', kind: 'predict',
            prompt: q('Phi công lỡ kéo mũi lên quá cao. Chuyện gì xảy ra rồi gỡ thế nào? Xếp thứ tự.', 'A pilot pulls the nose too high. What happens, and how is it put right? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gió không bám nổi mặt trên cánh nữa', 'Air can no longer follow the top of the wing') },
              { text: q('Lực nâng tụt, máy bay chìm xuống', 'Lift drops and the plane sinks') },
              { text: q('Phi công chúi mũi xuống cho cánh bớt nghiêng', 'The pilot lowers the nose to lessen the tilt') },
              { text: q('Gió bám lại, lực nâng trở về', 'The air follows again and lift returns') }
            ],
            wrongFeedback: q('Bớt nghiêng trước thì gió mới bám lại được.', 'The tilt must be lessened before air can follow again.'),
            hint: q('Bong, chìm, chúi, hồi.', 'Break away, sink, dip, recover.'),
            explain: q('Nghe ngược đời: đang chìm mà lại chúi xuống. Vì vậy phi công nào cũng phải tập đi tập lại chuyện này.', 'It sounds backwards to dip while sinking. That is why every pilot practises it again and again.')
          },
          mc('p10lf-p6', 'compute',
            q('Một máy bay nặng 75 tấn, tức 75 000 kg, đang bay ngang đều. Lấy g = 10 m/s². Lực nâng là bao nhiêu kN?', 'A plane of 75 tonnes, that is 75 000 kg, is cruising level and steady. Take g = 10 m/s². What is the lift in kN?'),
            [
              [q('750 kN', '750 kN'), q('Bay ngang đều thì lực nâng bằng trọng lượng.', 'Level and steady means lift equals weight.'), true],
              [q('75 kN', '75 kN'), q('Đó là số tấn. Con đã nhân với g chưa?', 'That is the tonnes. Did you multiply by g?')],
              [q('7500 kN', '7500 kN'), q('Đổi từ N sang kN thì chia cho mấy?', 'What do you divide by to go from N to kN?')],
              [q('85 kN', '85 kN'), q('Con cộng. Trọng lượng tính bằng phép gì?', 'You added. What gives a weight?')]
            ],
            q('Bay ngang đều thì hai lực cân bằng. Muốn lên cao, phi công tăng sức đẩy và ngóc mũi, chứ không cần lực nâng to hơn mãi.', 'Level and steady means the two forces balance. To climb, a pilot adds thrust and raises the nose; lift need not stay larger.'),
            { svg: figP6, alt: q('Máy bay bay ngang.', 'A plane in level flight.') })
        ]
      },
      apply: {
        intro: q('Chuyến bay bị xóc, hồ nước, và em nhỏ sợ đi máy bay.', 'A bumpy flight, a pool, and a child afraid of flying.'),
        questions: [
          mc('p10lf-a1', 'real-world',
            q('Con đang ngồi máy bay thì nó xóc mạnh, ly nước nhảy lên. Đèn dây an toàn sáng. Con làm gì?', 'On a plane there is a hard jolt and your cup jumps. The seat belt sign lights up. What do you do?'),
            [
              [q('Cài dây thật khít, ngồi yên, cất đồ nóng đi', 'Fasten the belt snugly, stay seated, put hot things away'), q('Người bị thương thường là người không cài dây.', 'Those hurt are mostly people without a belt.'), true],
              [q('Đứng dậy lấy hành lí ở ngăn trên xuống ôm vào người, phòng khi phải ra gấp', 'Get up and take your bag from the locker to hug it, in case you have to leave quickly'), q('Đang xóc mà đứng thì con sẽ đi đâu?', 'Where would you go, standing in a jolt?')],
              [q('Chạy xuống cuối khoang', 'Run to the back'), q('Chỗ nào trên máy bay khỏi bị xóc?', 'Is any part of the plane free of jolts?')],
              [q('Tháo dây để dễ thoát', 'Undo the belt to escape faster'), q('Ngã đập đầu vào trần thì thoát sao được?', 'Could you escape after hitting the ceiling?')]
            ],
            q('Xóc là do luồng khí lên xuống, giống xe qua ổ gà. Máy bay được chế tạo chịu mạnh hơn thế nhiều. Ngồi là nên cài dây suốt chuyến.', 'Jolts come from air moving up and down, like potholes. Planes are built for far worse. Keep the belt on whenever seated.'),
            { svg: figA1, alt: q('Ghế có dây an toàn.', 'A seat with a belt.') }),
          mc('p10lf-a2', 'connect',
            q('Đứng dưới hồ nước ngập ngực, con gạt hai tay đè nước xuống. Người con nhô lên một chút. Giống điều gì trong bài?', 'Standing chest-deep in a pool, you sweep both arms down on the water. Your body rises a little. What in the lesson is this like?'),
            [
              [q('Xe đua bị ép xuống đường', 'A racing car pressed to the road'), q('Ở đây người con đi lên hay đi xuống?', 'Do you go up or down here?')],
              [q('Gió bong ra khỏi cánh', 'Air breaking away from the wing'), q('Lúc ấy lực nâng mất. Ở đây có mất không?', 'Lift is lost then. Is it lost here?')],
              [q('Lên cao thì khí loãng', 'Air thinning with height'), q('Nước trong hồ có loãng đi không?', 'Does the pool thin out?')],
              [q('Cánh hắt khí xuống và được khí đẩy trả lên', 'A wing sends air down, and the air pushes it back up'), q('Tay là cánh, nước là không khí.', 'Your arms are the wing, the water is the air.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con phải quạt tay hoài. Cánh máy bay đứng yên trên thân máy, chỉ cần lao tới là gió tự đổi hướng.', 'The picture breaks at one point: you must keep sweeping. A plane’s wing is fixed; it just rushes forward and the air turns.'),
            { svg: figA2, alt: q('Người đứng dưới nước.', 'Someone in the water.') }),
          {
            id: 'p10lf-a3', type: 'open', kind: 'explain',
            prompt: q('Lần đầu đi máy bay, em con bấu chặt ghế: “Nó nặng vậy, lỡ tắt máy là rớt cái bịch!” Con trấn an em thế nào?', 'On a first flight your little brother grips his seat: “It is so heavy, if the engines stop we drop like a stone!” How do you calm him?'),
            figure: { svg: figA3, alt: q('Em nhỏ cạnh cửa sổ.', 'A child by the window.') },
            points: [
              q('Nắm tay em, không chê em nhát.', 'Hold his hand; do not call him a coward.'),
              q('Giải thích: cánh nâng, không phải động cơ.', 'Explain: wings lift, not engines.'),
              q('Tắt máy vẫn lượn được, như máy bay giấy.', 'With no engine it still glides, like a paper plane.')
            ],
            model: q('Đưa tay đây nào. Em nhớ máy bay giấy không? Nó đâu có động cơ mà vẫn lượn một đoạn dài. Máy bay thật cũng vậy: còn lao tới thì cánh còn hắt gió xuống, gió còn đỡ mình. Động cơ để giữ tốc độ thôi. Phi công tập chuyện này nhiều lắm rồi. Mình đếm mây nha.', 'Give me your hand. Remember our paper planes? They have no engine, yet they glide a long way. A real plane is the same: while it rushes forward, the wings throw air down and the air holds us up. Engines just keep the speed. Pilots have practised this many times. Let us count clouds.'),
            explain: q('Máy bay lớn mất hết sức đẩy ở độ cao hành trình vẫn lượn được chừng trăm cây số trở lên. Năm 1983 và 2001 đã có chuyến như vậy, mọi người đều sống.', 'A large plane that loses all thrust at cruising height can still glide about a hundred kilometres or more. It happened in 1983 and 2001, and everyone lived.')
          }
        ],
        mission: q('Gấp máy bay giấy, kẹp ghim giấy vào mũi, rồi vào giữa, rồi vào đuôi. Mỗi kiểu phóng năm lần, đo xem lượn được bao xa. Kiểu nào ngóc lên rồi rớt? Nói xem lúc ấy gió quanh cánh ra sao.', 'Make a paper plane and clip a paper clip on the nose, then the middle, then the tail. Throw each five times and measure the glide. Which one rears up and drops? Say what the air round the wing was doing.')
      },
      review: {
        cards: [
          { id: 'p10lf-r1', front: q('Lực nâng từ đâu ra?', 'Where does lift come from?'), back: q('Cánh hắt khí xuống, khí đẩy cánh lên.', 'The wing throws air down; air pushes it up.') },
          { id: 'p10lf-r2', front: q('Tốc độ gấp đôi thì lực nâng ra sao?', 'What does double speed do to lift?'), back: q('Lực nâng gấp bốn.', 'Lift becomes four times as large.') },
          { id: 'p10lf-r3', front: q('Thất tốc là gì?', 'What is a stall?'), back: q('Cánh nghiêng quá, gió bong ra, lực nâng tụt.', 'Too much tilt: air breaks away and lift drops.') },
          { id: 'p10lf-r4', front: q('Khí trên và dưới cánh có gặp lại cùng lúc không?', 'Does air above and below meet again at once?'), back: q('Không. Khí phía trên tới đuôi cánh trước.', 'No. The upper air gets there first.') },
          { id: 'p10lf-r5', front: q('Vì sao xe đua có cánh lật ngược?', 'Why do racing cars have upside-down wings?'), back: q('Để gió ép xe xuống, bám đường hơn.', 'So air presses them down for more grip.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
