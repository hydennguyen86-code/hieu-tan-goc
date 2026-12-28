/* Lesson: b11-vision — Mắt thu nhận ánh sáng: tế bào que, tế bào nón (Sinh học 11, cảm ứng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-vision/retina-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function rod(x, c) { return rect(x - 5, 36, 10, 30, c || GY, 4) + ball(x, 76, 7, '#fff') + path('M' + x + ',84 V94', INK, 3); }
  function cone(x, c) { return '<path d="M' + x + ',36 L' + (x + 9) + ',66 H' + (x - 9) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 76, 7, '#fff') + path('M' + x + ',84 V94', INK, 3); }
  function eye(x, p) { return '<path d="M' + (x - 34) + ',64 Q' + x + ',30 ' + (x + 34) + ',64 Q' + x + ',98 ' + (x - 34) + ',64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 64, 15, '#a16207') + '<circle cx="' + x + '" cy="64" r="' + p + '" fill="' + INK + '"/>'; }
  function bent(x) { return ball(x, 48, 7, YE) + path('M' + (x + 8) + ',50 L' + (x + 18) + ',56 L' + (x + 14) + ',70 L' + (x + 24) + ',78', OR, 5); }
  function straight(x) { return ball(x, 64, 7, YE) + path('M' + (x + 8) + ',64 L' + (x + 20) + ',58 L' + (x + 32) + ',70 L' + (x + 44) + ',62', OR, 5); }
  function moon(x) { return '<path d="M' + x + ',40 Q' + (x - 24) + ',64 ' + x + ',88 Q' + (x - 48) + ',84 ' + (x - 44) + ',60 Q' + (x - 38) + ',38 ' + x + ',40 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(58, 38, 70, 52, '#1e293b', 4) + rect(66, 74, 12, 10, '#475569', 2) + rect(86, 74, 12, 10, '#475569', 2) + rect(106, 74, 12, 10, '#475569', 2) + sep(148) + big(274, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRods = centred(cone(68, '#f87171') + cone(92, '#4ade80') + cone(116, '#60a5fa') + rod(148) + rod(170) + rod(192), 71);
  var figBend = centred(bent(66) + path('M100,64 H116 M109,57 L117,64 L109,71', INK, 3) + straight(134), 81);
  var figSignal = centred(rod(70, YE) + path('M92,76 H108 L114,58 L122,92 L128,76 H146 M138,69 L147,76 L138,83', BL, 4), 95);

  /* learning part 2 */
  var figBleach = centred(ball(66, 64, 10, YE) + path('M66,46 V40 M66,82 V88 M50,64 H56 M53,51 L57,55 M53,77 L57,73', OR, 3) + straight(94), 106);
  var figRecover = centred(straight(66) + path('M118,64 H134 M127,57 L135,64 L127,71', INK, 3) + bent(150), 83);
  var figPupil = centred(eye(92, 4) + eye(172, 11), 68);

  /* learning part 3 */
  var figBlind = centred(path('M66,42 Q112,64 66,90', '#f87171', 7) + path('M92,64 H128 M92,58 H126 M92,70 H126', '#eab308', 4), 104);
  var figVita = centred('<path d="M66,46 L108,60 Q116,66 108,72 L66,84 Q58,64 66,46 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M112,66 L128,54 M112,66 H130 M112,66 L128,78', GN, 4), 104);

  /* questions */
  var figC1 = card(moon(104) + ball(128, 72, 8, GY) + path('M128,80 V94', GY, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figC2 = card(rect(60, 54, 40, 20, '#475569', 4) + '<path d="M100,50 L132,40 V88 L100,78 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M62,46 L104,60 Q112,66 104,72 L62,84 Q54,64 62,46 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M110,66 L126,54 M110,66 H128 M110,66 L126,78', GN, 4) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP2 = card(rod(68) + rod(92) + rod(116) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M88,38 L95,56 L114,58 L99,70 L104,88 L88,78 L72,88 L77,70 L62,58 L81,56 Z" fill="#fef9c3" stroke="' + GY + '" stroke-width="3"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP4 = card(ball(74, 64, 7, INK) + ball(116, 64, 26, INK) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M58,92 V66 Q90,20 122,66 V92 Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + rect(78, 72, 24, 14, '#fff', 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M56,80 V62 H72 L84,42 H118 L132,62 H146 V80 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 82, 9, '#475569') + ball(126, 82, 9, '#475569') + ball(101, 54, 6, YE) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 76, 72, 12, '#d6b98c', 2) + path('M66,72 Q66,42 94,42 Q122,42 122,72', INK, 4) + ball(94, 70, 5, YE) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(eye(94, 9) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figSummary = centred(cone(68, '#f87171') + cone(92, '#4ade80') + cone(116, '#60a5fa') + rod(148) + rod(170) + rod(192), 71);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-vision',
    version: 1,
    minutes: 45,
    summary: q('Ánh sáng làm retinal trong tế bào que, tế bào nón đổi dạng, sinh tín hiệu lên não. Que nhìn đêm, nón nhìn màu. Vào tối phải chờ que hồi lại.', 'Light changes retinal in rods and cones, sending signals to the brain. Rods see at night, cones see colour. In the dark, rods need time to recover.'),
    terms: [q('tế bào que, tế bào nón', 'rods and cones'), q('retinal', 'retinal'), q('thích nghi bóng tối', 'dark adaptation'), q('điểm mù', 'blind spot')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mèo Mất Não', verified: '2026-12-27', title: q('Mắt người: tế bào que nhạy hơn tế bào nón ra sao?', 'The human eye: how rods outdo cones (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4MVOsDGt9dQ' },
      { kind: 'video', lang: 'en', source: 'National Eye Institute, NIH', verified: '2026-12-27', title: q('Hệ thị giác: mắt hoạt động thế nào (tiếng Anh)', 'The visual system: how your eyes work'), url: 'https://www.youtube.com/watch?v=TY1giZgddAs' }
    ],
    steps: {
      hook: {
        scenario: q('Vào rạp trễ, phim đang chiếu. Trước mắt tối thui, con quờ quạng tìm ghế. Hai mươi phút sau nhìn lại: thấy rõ từng hàng ghế, cả mặt người.', 'You arrive late and the film is on. It is pitch dark and you grope for a seat. Twenty minutes later you look round: rows of seats, even faces, are plain to see.'),
        prompt: q('Điều gì đã thay đổi nhiều nhất?', 'What changed the most?'),
        figure: { svg: figHook, alt: q('Rạp phim tối.', 'A dark cinema.') },
        options: [
          { text: q('Rạp đã bật thêm đèn', 'They turned up the lights') },
          { text: q('Con ngươi mở to hơn', 'Your pupils opened wider') },
          { text: q('Tế bào que nạp lại chất bắt sáng', 'Rods reloaded their light-catcher') }
        ],
        answer: 2,
        reveal: q('Con ngươi mở to thật, nhưng chỉ mất vài giây và giúp được một ít. Chuyện lớn nằm ở tế bào que: ngoài nắng, chất bắt sáng của chúng đã dùng gần hết. Vào tối, cơ thể làm lại từng phân tử một, mất hai ba chục phút mới nhạy nhất.', 'Pupils do open wider, but that takes seconds and helps just a little. The big change is in the rods: in sunshine their light-catcher was nearly used up. In the dark the body rebuilds it molecule by molecule, taking twenty to thirty minutes to be at its best.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-vision/retina-lab',
        tasks: [
          { id: 'b11vs-t1', auto: true, text: q('Mở Ai đang làm việc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is at work. Get 4 cases right on the first guess.') },
          { id: 'b11vs-t2', auto: true, text: q('Mở Trộn ánh sáng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Mixing light. Get 4 cases right on the first guess.') },
          { id: 'b11vs-t3', auto: false, text: q('Tối nay tắt đèn phòng, bấm giờ xem bao lâu thì đọc được tên sách trên kệ. Kể rồi đánh dấu.', 'Tonight switch off the light and time how long before you can make out book titles on the shelf. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ ánh sáng tới tín hiệu', 'From light to signal'), items: [
              { svg: figRods, alt: q('Ba tế bào nón màu và ba tế bào que xám.', 'Three coloured cones and three grey rods.'), text: q('Võng mạc có **tế bào nón**: cần nhiều sáng, thấy **màu**. Và **tế bào que**: **rất nhạy**, chỉ thấy sáng tối.', 'The retina has **cones**, which need plenty of light and see **colour**, and **rods**, **very sensitive**, seeing just light and dark.') },
              { svg: figBend, alt: q('Phân tử cong thành phân tử thẳng.', 'A bent molecule turning straight.'), text: q('Trong tế bào có **retinal**, làm từ **vitamin A**. Bắt được ánh sáng, phân tử cong ấy **duỗi thẳng** ra.', 'Inside is **retinal**, made from **vitamin A**. When it catches light, the bent molecule **straightens**.') },
              { svg: figSignal, alt: q('Tế bào que phát tín hiệu điện.', 'A rod sending an electrical signal.'), text: q('Protein giữ retinal đổi dạng theo, làm **điện thế** tế bào thay đổi. **Dây thần kinh** đưa tin lên **não**.', 'The protein holding it changes too and the cell’s **voltage** shifts. **Nerves** carry the news to the **brain**.') }
          ] },
          { type: 'check', question: mc('b11vs-c1', 'predict',
            q('Đêm trăng mờ, con vẫn thấy lối đi trong vườn. Nhưng hoa đỏ, hoa vàng đều xám xịt. Vì sao?', 'On a night with a faint moon you can still see the garden path. But red and yellow flowers all look grey. Why?'),
            [
              [q('Vì ban đêm hoa rút hết chất màu vào trong thân, tới sáng hôm sau mới đưa trở ra cánh', 'Because at night flowers draw all their colour back into the stem and send it out next morning'), q('Rọi đèn pin vào thì hoa có màu gì?', 'What colour are they in torchlight?')],
              [q('Vì lúc này gần như chỉ còn tế bào que làm việc', 'Because just the rods are really working now'), q('Que rất nhạy nhưng chỉ có một loại, không so màu được.', 'Rods are very sensitive, but with one kind there is nothing to compare.'), true],
              [q('Vì trăng chỉ có màu xám', 'Moonlight is grey'), q('Ánh trăng là ánh sáng của ai dội lại?', 'Whose light does the Moon send back?')],
              [q('Vì trời lạnh làm cho các tế bào nón ở trong mắt co lại và tạm thời không mở ra được', 'Because the cold makes the cones in your eyes shrink so that they cannot open for a while'), q('Trong phòng tối mà ấm thì có thấy màu không?', 'In a dark, warm room do you see colour?')]
            ],
            q('Chụp đêm trăng bằng máy ảnh phơi sáng lâu, bức ảnh vẫn đầy màu. Màu có đó, mắt mình không đủ sáng để đọc.', 'A long camera exposure by moonlight shows full colour. The colour is there; our eyes lack the light to read it.'),
            { svg: figC1, alt: q('Mặt trăng và bông hoa xám.', 'A moon and a grey flower.') }) },
          { type: 'chain', title: q('Vì sao phải chờ', 'Why you must wait'), items: [
              { svg: figBleach, alt: q('Nắng và phân tử đã duỗi thẳng.', 'Sunlight and a straightened molecule.'), text: q('Ngoài nắng, gần hết retinal của tế bào que **đã duỗi**. Que coi như **tạm nghỉ**.', 'In sunshine nearly all the retinal in rods is **already straight**. The rods are **out of action**.') },
              { svg: figRecover, alt: q('Phân tử thẳng trở lại dạng cong.', 'A straight molecule bending again.'), text: q('Vào chỗ tối, cơ thể **uốn cong lại** từng phân tử. Nhạy nhất sau chừng **20 tới 30 phút**.', 'In the dark the body **bends them back** one by one. Sight is keenest after some **20 to 30 minutes**.') },
              { svg: figPupil, alt: q('Con ngươi nhỏ và con ngươi to.', 'A small pupil and a wide one.'), text: q('**Con ngươi** mở to chỉ trong **vài giây**. Nó giúp một phần nhỏ, phần lớn là nhờ **tế bào que**.', 'The **pupil** widens within **seconds**. That helps a little; most of the gain is from **rods**.') }
          ] },
          { type: 'check', question: mc('b11vs-c2', 'explain',
            q('Đi ngắm sao, người ta chỉ xài đèn pin đỏ thật mờ để xem bản đồ. Vì sao lại là đèn đỏ?', 'Stargazers use just a very dim red torch to read their maps. Why red?'),
            [
              [q('Vì đỏ làm sao sáng hơn', 'Red makes stars brighter'), q('Đèn dưới đất có làm sao xa sáng lên không?', 'Can a torch brighten a far star?')],
              [q('Vì đèn đỏ ít tốn pin', 'Red saves the battery'), q('Nếu chỉ để đỡ pin thì đèn trắng thật mờ có được không?', 'If so, would a dim white one do?')],
              [q('Vì tế bào que gần như không bắt ánh sáng đỏ nên vẫn giữ được độ nhạy', 'Because rods hardly catch red light, so they keep their sensitivity'), q('Nón đọc bản đồ, que vẫn sẵn sàng cho sao.', 'Cones read the map while rods stay ready.'), true],
              [q('Vì màu đỏ báo cho người khác biết là ở đây đang có người để không ai đi đụng vào kính', 'Because red warns others that somebody is here, so that no one bumps into the telescope'), q('Vậy lều không có kính sao cũng dùng đèn đỏ?', 'Then why use it where there is no telescope?')]
            ],
            q('Đèn phải thật mờ mới có tác dụng. Lỡ có ai bật đèn trắng thì lại chờ gần nửa tiếng nữa.', 'It must be really dim to help. If someone turns on a white light, you wait nearly half an hour again.'),
            { svg: figC2, alt: q('Đèn pin đỏ.', 'A red torch.') }) },
          { type: 'chain', title: q('Lỗ trống và bữa ăn', 'A gap, and your dinner'), items: [
              { svg: figBlind, alt: q('Dây thần kinh đi ra khỏi võng mạc.', 'The nerve leaving the retina.'), text: q('Chỗ dây thần kinh **chui ra** không có tế bào bắt sáng: **điểm mù**. Não **tô kín** nên mình không hay.', 'Where the nerve **leaves** there are no light-catching cells: the **blind spot**. The brain **fills it in** unnoticed.') },
              { svg: figVita, alt: q('Củ cà rốt.', 'A carrot.'), text: q('Thiếu **vitamin A** nặng thì thiếu retinal, sinh **quáng gà**. Ở trẻ nhỏ, để lâu có thể **mù**.', 'A severe lack of **vitamin A** means too little retinal and **night blindness**. In small children it can end in **blindness**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ngoài que và nón, võng mạc còn vài tế bào khác biết sáng tối để chỉnh giờ ngủ và con ngươi. Bài này bỏ qua.', 'Besides rods and cones a few other retinal cells sense light to set sleep and pupils. This lesson leaves them out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc này que hay nón đang làm việc, và đã đủ thời gian hồi chưa?', 'Ask: are rods or cones at work now, and have they had time to recover?') },
        keyPoints: [
          { svg: figRods, alt: q('Hai loại tế bào.', 'Two kinds of cell.'), text: q('Que nhìn trong tối, nón nhìn màu.', 'Rods see in the dark, cones see colour.') },
          { svg: figBend, alt: q('Retinal duỗi thẳng.', 'Retinal straightening.'), text: q('Ánh sáng làm retinal đổi dạng, sinh tín hiệu.', 'Light changes retinal, and that makes a signal.') },
          { svg: figRecover, alt: q('Retinal cong lại.', 'Retinal bending back.'), text: q('Vào tối phải chờ que hồi lại.', 'In the dark, wait for rods to recover.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết tín hiệu chạy theo dây thần kinh. Bài này xem tín hiệu ấy bắt đầu từ đâu.', 'You know signals run along nerves. Here you see where one of them begins.') },
          { lesson: 'b11-synapse', note: q('Con đã biết tế bào báo tin qua synapse. Que và nón cũng báo cho dây thần kinh bằng cách đó.', 'You know cells pass messages across synapses. Rods and cones tell the nerve in the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('b11vs-p1', 'find-error',
            q('Bạn nói: “Mỗi ngày ăn cả ký cà rốt thì đêm nhìn rõ như mèo.” Nhầm ở đâu?', 'A friend says, “Eat a kilo of carrots a day and you will see like a cat at night.” Where is the slip?'),
            [
              [q('Cà rốt không có gì liên quan tới mắt, chuyện đó hoàn toàn do người lớn bịa ra để dụ con nít', 'Carrots have nothing at all to do with eyes; grown-ups made it all up to coax children'), q('Cơ thể lấy gì để làm ra retinal?', 'What does the body make retinal from?')],
              [q('Không nhầm, cứ ăn nhiều', 'No slip: eat plenty'), q('Cơ thể có dùng hết cả ký cà rốt không?', 'Can the body use a whole kilo?')],
              [q('Phải uống viên vitamin mới đúng', 'It takes vitamin pills'), q('Đang đủ chất mà uống thêm viên thì được gì?', 'If you have enough, what do pills add?')],
              [q('Đã đủ vitamin A rồi thì ăn thêm cũng không nhạy hơn', 'Once you have enough vitamin A, more does not sharpen sight'), q('Đủ là đủ. Dư thì da còn ngả vàng.', 'Enough is enough. Extra may even tint skin yellow.'), true]
            ],
            q('Tự uống viên vitamin A liều cao thì hại gan. Rau lá xanh, trứng, bí đỏ, đu đủ trong bữa cơm là đủ cho hầu hết mọi người.', 'High-dose vitamin A pills taken on your own harm the liver. Greens, eggs, pumpkin and papaya at meals suffice for most people.'),
            { svg: figP1, alt: q('Củ cà rốt.', 'A carrot.') }),
          mc('b11vs-p2', 'what-if',
            q('Có người bẩm sinh chỉ có tế bào que, không có tế bào nón. Ban ngày họ thấy thế nào?', 'Some people are born with rods and no working cones. What is daytime like for them?'),
            [
              [q('Thấy rõ hơn mọi người', 'They see better'), q('Que có chịu được nắng gắt không?', 'Can rods cope with strong sun?')],
              [q('Tối đen, không thấy gì', 'All black'), q('Que có hoạt động không, dù chói?', 'Do rods still work, though dazzled?')],
              [q('Rất chói, không phân biệt màu, khó đọc chữ nhỏ', 'Dazzling, no colours, and small print is hard'), q('Họ thường đeo kính râm cả trong nhà.', 'They often wear dark glasses even indoors.'), true],
              [q('Bình thường, vì chỉ cần vài tuần là các tế bào que sẽ học được cách làm thay việc của nón', 'Normal, since within a few weeks the rods learn to do the job of the cones instead'), q('Que có mấy loại để so màu?', 'How many kinds of rod are there to compare?')]
            ],
            q('Còn mù màu thường gặp thì khác: họ có đủ que, chỉ thiếu hoặc lệch một loại nón, nên vẫn thấy nhiều màu.', 'Common colour blindness differs: rods are fine and one kind of cone is missing or shifted, so many colours remain.'),
            { svg: figP2, alt: q('Ba tế bào que.', 'Three rods.') }),
          mc('b11vs-p3', 'explain',
            q('Một ngôi sao rất mờ: nhìn thẳng vào thì nó biến mất, liếc sang bên cạnh thì lại thấy. Vì sao?', 'A very faint star vanishes when you look straight at it, yet shows when you look slightly to one side. Why?'),
            [
              [q('Vì sao nhấp nháy', 'Because stars twinkle'), q('Sao nhấp nháy có chờ lúc con liếc không?', 'Does it wait for you to look away?')],
              [q('Vì ngay giữa võng mạc hầu như không có tế bào que', 'Because the very centre of the retina has almost no rods'), q('Liếc đi một chút là ảnh rơi vào vùng nhiều que.', 'Look aside and the image lands where rods are plenty.'), true],
              [q('Vì khi nhìn thẳng thì ánh sáng của mắt mình chiếu ra làm chói mất ánh sáng của ngôi sao', 'Because looking straight at it, light coming out of our own eyes drowns the light of the star'), q('Mắt có phát ra ánh sáng không?', 'Do eyes give out light?')],
              [q('Vì mắt bị mỏi', 'Your eyes are tired'), q('Sao vừa liếc đi đã hết mỏi?', 'Would a glance aside cure that?')]
            ],
            q('Ban ngày thì ngược lại: chỗ chính giữa toàn tế bào nón, nên muốn đọc rõ thì phải nhìn thẳng.', 'By day it is the reverse: the centre is packed with cones, so to read you must look straight.'),
            { svg: figP3, alt: q('Ngôi sao mờ.', 'A faint star.') }),
          {
            id: 'b11vs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ngoài nắng, con ngươi rộng 2 mm. Trong tối nó mở ra 8 mm. Diện tích cho ánh sáng vào tăng gấp mấy lần?', 'In sunshine a pupil is 2 mm wide. In the dark it opens to 8 mm. By what factor does the area letting in light grow?'),
            figure: { svg: figP4, alt: q('Con ngươi nhỏ và to.', 'A small and a large pupil.') },
            answer: 16, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 4, feedback: q('Đó là đường kính. Diện tích hình tròn đi theo bình phương.', 'That is the width. The area of a circle goes with the square.') },
              { value: 6, feedback: q('Con lấy hiệu. Đề hỏi gấp mấy lần.', 'You took the difference. The question wants a factor.') }
            ],
            wrongFeedback: q('Đường kính tăng mấy lần trước đã.', 'First, by what factor does the width grow?'),
            hint: q('Rộng gấp 4 thì diện tích gấp 4 × 4.', '4 times as wide means 4 × 4 times the area.'),
            explain: q('Gấp 16 lần nghe nhiều, nhưng mắt trong tối nhạy hơn tới hàng trăm nghìn lần. Phần còn lại nhờ tế bào que.', '16 times sounds a lot, but eyes in the dark grow hundreds of thousands of times more sensitive. The rest is down to rods.')
          },
          {
            id: 'b11vs-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ánh sáng tới lúc “thấy”. Xếp thứ tự.', 'From light to “I see it”. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh sáng qua con ngươi, tới võng mạc', 'Light passes the pupil and reaches the retina') },
              { text: q('Phân tử retinal đổi dạng', 'Retinal molecules change form') },
              { text: q('Tín hiệu điện chạy theo dây thần kinh', 'Electrical signals run along the nerve') },
              { text: q('Não dựng thành hình ảnh', 'The brain builds a picture') }
            ],
            wrongFeedback: q('Hoá học xảy ra trước, điện chạy sau.', 'Chemistry comes first, electricity after.'),
            hint: q('Vào, đổi, chạy, dựng.', 'Enter, change, run, build.'),
            explain: q('Ảnh trên võng mạc lộn ngược và có một lỗ trống. Não lật lại và tô kín mà mình không hay.', 'The image on the retina is upside down with a hole in it. The brain turns it and fills it in without telling us.')
          },
          mc('b11vs-p6', 'compute',
            q('Xe chạy 72 km/h từ ngoài nắng vào hầm tối. Mắt người lái cần 5 giây mới bắt đầu quen. Trong lúc đó xe đi được bao xa?', 'A car at 72 km/h goes from sunshine into a dark tunnel. The driver’s eyes need 5 seconds to start adjusting. How far does the car go meanwhile?'),
            [
              [q('100 m', '100 m'), q('72 km/h là 20 m mỗi giây.', '72 km/h is 20 m each second.'), true],
              [q('360 m', '360 m'), q('Con nhân thẳng 72 với 5. Đổi đơn vị trước đã.', 'You multiplied 72 by 5. Change units first.')],
              [q('20 m', '20 m'), q('Đó là trong một giây.', 'That is in one second.')],
              [q('14,4 m', '14.4 m'), q('Con lấy 72 chia 5.', 'You divided 72 by 5.')]
            ],
            q('Vì vậy đoạn đầu hầm được gắn đèn sáng nhất, rồi mờ dần vào trong. Người lái nên giảm tốc và bật đèn trước khi vào.', 'So tunnels are lit brightest at the entrance, then more dimly further in. Drivers should slow and switch lights on before entering.'),
            { svg: figP6, alt: q('Xe vào hầm.', 'A car entering a tunnel.') })
        ]
      },
      apply: {
        intro: q('Đèn trong xe đêm, cái bẫy lò xo, và một người bạn hay vấp.', 'A light in a night car, a spring trap, and a friend who trips.'),
        questions: [
          mc('b11vs-a1', 'real-world',
            q('Ba đang lái xe đêm trên đường làng. Em con bật đèn trần trong xe sáng trưng để đọc truyện. Con nói gì với em?', 'Dad is driving at night on a village road. Your little brother turns on the bright cabin light to read. What do you tell him?'),
            [
              [q('Tắt đèn đi em, để mắt ba quen với bóng tối', 'Turn it off, so Dad’s eyes stay used to the dark'), q('Đèn trong xe còn soi lên kính, che mất đường.', 'The light also reflects off the windscreen.'), true],
              [q('Cứ để đèn, vì trong xe càng sáng thì ba nhìn ra ngoài đường lại càng thấy rõ mọi thứ hơn', 'Leave it on, since the brighter it is in here the better Dad can see all that is outside'), q('Đứng trong phòng sáng nhìn ra sân tối thì thấy gì?', 'From a bright room, what do you see in a dark yard?')],
              [q('Nhờ ba đeo kính râm', 'Ask Dad to put on sunglasses'), q('Kính râm cho vào thêm hay bớt ánh sáng?', 'Do dark glasses let in more or less?')],
              [q('Đổi sang đèn chớp', 'Use a flashing light'), q('Đèn chớp thì ba có tập trung được không?', 'Could Dad concentrate then?')]
            ],
            q('Màn hình điện thoại sáng ở ghế trước cũng gây hại y vậy. Gặp xe ngược chiều rọi pha, nhìn lệch về mép đường bên phải.', 'A bright phone in the front seat does the same harm. If an oncoming car dazzles you, look towards the edge of your own side.'),
            { svg: figA1, alt: q('Xe có đèn trong cabin.', 'A car with its cabin light on.') }),
          mc('b11vs-a2', 'connect',
            q('Bẫy chuột sập một cái là xong. Muốn bắt con kế tiếp thì phải có người giương lò xo lên lại. Giống điều gì trong bài?', 'A mousetrap snaps once and is done. To catch the next one, someone must set the spring again. What in the lesson is this like?'),
            [
              [q('Con ngươi mở to dần', 'A pupil opening wide'), q('Con ngươi có sập xuống một lần rồi thôi không?', 'Does a pupil snap once and stop?')],
              [q('Não tô lấp điểm mù', 'The brain filling the blind spot'), q('Ở đây có chỗ nào bị trống không?', 'Is there a gap here?')],
              [q('Ba loại nón so màu', 'Three cones comparing colours'), q('Có mấy cái bẫy đang so với nhau?', 'How many traps are being compared?')],
              [q('Phân tử bắt sáng xong phải trở về dạng cong mới dùng lại được', 'A light-catching molecule must bend back before it can be used again'), q('Bắt thì nhanh, giương lại thì chậm.', 'Catching is quick, resetting is slow.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mỗi tế bào que có hàng triệu cái bẫy như vậy, nên lúc nào cũng còn vài cái sẵn sàng.', 'The picture breaks at one point: each rod holds millions of such traps, so a few are nearly always ready.'),
            { svg: figA2, alt: q('Bẫy lò xo.', 'A spring trap.') }),
          {
            id: 'b11vs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân kể: “Dạo này cứ sập tối là mình không thấy đường, hay vấp. Đừng nói ai nha, quê lắm.” Con nói gì?', 'A close friend says, “Lately once it gets dark I cannot see my way and keep tripping. Do not tell anyone, it is embarrassing.” What do you say?'),
            figure: { svg: figA3, alt: q('Một con mắt.', 'An eye.') },
            points: [
              q('Không cười, cảm ơn bạn đã tin.', 'Do not laugh; thank them for trusting you.'),
              q('Nói: quáng gà có nguyên nhân, nhiều nguyên nhân chữa được nếu khám sớm.', 'Say night blindness has causes, and many can be treated if seen early.'),
              q('Rủ bạn nói với ba mẹ để đi khám mắt, tạm đừng đạp xe tối.', 'Suggest telling parents, an eye check, and no cycling at night for now.')
            ],
            model: q('Có gì đâu mà quê, mắt cũng như răng thôi, đau thì đi khám. Tối nhìn kém có thể do thiếu vitamin A, do cận, hay do bệnh trong mắt, phải bác sĩ soi mới biết. Bạn kể với mẹ tối nay nha, mình ngồi cạnh cũng được. Mấy hôm này tan học muộn thì đi bộ về chung với mình.', 'Nothing to be embarrassed about. Eyes are like teeth: if something is wrong, you get them checked. Poor night sight can come from too little vitamin A, short sight or an eye disease, and just a doctor can tell which. Tell your mum tonight; I can sit with you. Until then, walk home with me when it is late.'),
            explain: q('Đừng tự mua vitamin A uống. Mắt bỗng mờ, thấy chớp sáng hay như có tấm màn che thì đi cấp cứu ngay.', 'Do not buy vitamin A to treat yourself. Sudden blurring, flashes of light or a curtain across your sight needs emergency care.')
          }
        ],
        mission: q('Vẽ dấu cộng và chấm tròn cách nhau 8 cm trên giấy. Bịt mắt trái, mắt phải nhìn dấu cộng nằm bên trái, đưa giấy lại gần từ từ. Chấm biến mất ở khoảng cách nào? Đổi sang mắt trái thì nhìn chấm, chờ dấu cộng biến mất.', 'Draw a cross and a dot 8 cm apart. Cover your left eye, look with the right at the cross on the left, and bring the paper slowly closer. At what distance does the dot vanish? With the left eye, look at the dot and wait for the cross to vanish.')
      },
      review: {
        cards: [
          { id: 'b11vs-r1', front: q('Tế bào nào thấy màu?', 'Which cells see colour?'), back: q('Tế bào nón.', 'Cones.') },
          { id: 'b11vs-r2', front: q('Tế bào nào nhìn trong tối?', 'Which cells see in the dark?'), back: q('Tế bào que.', 'Rods.') },
          { id: 'b11vs-r3', front: q('Retinal làm từ vitamin nào?', 'Which vitamin is retinal made from?'), back: q('Vitamin A.', 'Vitamin A.') },
          { id: 'b11vs-r4', front: q('Vì sao vào chỗ tối phải chờ mới thấy?', 'Why must you wait to see in the dark?'), back: q('Chờ retinal trong tế bào que cong lại.', 'Retinal in the rods has to bend back.') },
          { id: 'b11vs-r5', front: q('Điểm mù là chỗ nào?', 'Where is the blind spot?'), back: q('Chỗ dây thần kinh ra khỏi mắt.', 'Where the nerve leaves the eye.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
