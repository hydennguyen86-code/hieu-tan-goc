/* Lesson: p10-glass — Kính cường lực: nén, kéo, vết nứt (Vật lí 10, biến dạng của vật rắn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-glass/pane-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', AQ = '#bae6fd', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function right(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 6) + ',' + (y - 6) + ' L' + x2 + ',' + y + ' L' + (x2 - 6) + ',' + (y + 6), c, 3.5); }
  function left(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 + 6) + ',' + (y - 6) + ' L' + x2 + ',' + y + ' L' + (x2 + 6) + ',' + (y + 6), c, 3.5); }
  function bits(x, y) { var p = [[0, 0], [15, -5], [30, 1], [7, 16], [23, 14], [38, 17]], s = '', i; for (i = 0; i < p.length; i += 1) s += rect(x + p[i][0], y + p[i][1], 9, 9, AQ, 2, INK, 2); return s; }
  function shards(x, y) { return '<path d="M' + x + ',' + (y + 40) + ' L' + (x + 12) + ',' + y + ' L' + (x + 17) + ',' + (y + 42) + ' Z M' + (x + 24) + ',' + (y + 42) + ' L' + (x + 40) + ',' + (y + 6) + ' L' + (x + 44) + ',' + (y + 38) + ' Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="2.5"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bits(60, 56) + shards(122, 42) + sep(182) + big(291, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCrack = centred(rect(82, 40, 52, 50, AQ, 3) + path('M108,40 L104,56 L110,68', INK, 3.5) + left(74, 58, 64, RD) + right(142, 158, 64, RD), 92);
  var figBend = centred('<path d="M60,58 Q106,30 152,58 L148,74 Q106,48 64,74 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + path('M84,34 L68,40 M128,34 L144,40', RD, 3.5) + path('M80,86 L94,78 M132,86 L118,78', BL, 3.5), 94);
  var figHeat = centred(rect(92, 36, 22, 56, OR, 3) + right(60, 82, 50, BL) + right(60, 82, 76, BL) + left(146, 124, 50, BL) + left(146, 124, 76, BL), 97);

  /* learning part 2 */
  var figArmor = centred(rect(66, 40, 80, 14, '#60a5fa', 2) + rect(66, 54, 80, 22, '#fecaca', 2) + rect(66, 76, 80, 14, '#60a5fa', 2), 94);
  var figStrong = centred(rect(60, 80, 18, 12, GY, 2) + rect(90, 40, 18, 52, GN, 2), 116);
  var figBurst = centred(rect(62, 38, 66, 54, AQ, 3) + path('M64,64 H80 M80,64 L96,50 L112,42 M80,64 L98,68 L124,58 M98,68 L112,84 M96,50 L118,52 M88,72 L84,88', INK, 2.5), 105);

  /* learning part 3 */
  var figLam = centred(rect(70, 36, 16, 56, AQ, 2) + rect(86, 36, 8, 56, OR, 1) + rect(94, 36, 16, 56, AQ, 2) + path('M96,46 L108,58 L97,70 L108,84', INK, 2.5), 110);
  var figCare = centred('<path d="M62,38 H112 V92 H76 L70,86 L66,78 L62,76 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + path('M126,46 L150,78 M126,78 L150,46', RD, 5), 94);

  /* questions */
  var figC1 = card(rect(64, 40, 64, 10, BL, 2) + rect(64, 50, 64, 30, OR, 2) + rect(64, 80, 64, 10, BL, 2) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(rect(62, 38, 46, 54, AQ, 3) + ball(96, 65, 6, '#fff') + path('M124,65 H146 M124,59 V71', INK, 5) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP1 = card(bits(66, 58) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M66,66 Q66,48 84,48 Q100,50 116,60 Q134,68 156,62 Q134,74 114,74 Q98,82 84,84 Q66,84 66,66 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figP3 = card(rect(72, 34, 34, 60, '#334155', 6) + rect(77, 41, 24, 43, AQ, 2) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP4 = card(rect(84, 42, 36, 46, AQ, 3) + left(76, 58, 65, RD) + right(128, 146, 65, RD) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(74, 34, 32, 60, AQ, 2) + ball(98, 65, 3, INK) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M60,82 V66 L76,64 L88,46 H122 L136,64 L150,68 V82 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + rect(94, 50, 24, 13, AQ, 2, INK, 2) + ball(82, 84, 8, INK) + ball(130, 84, 8, INK) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M72,38 Q62,64 72,92 H116 Q126,64 116,38 Z" fill="#d97706" stroke="' + INK + '" stroke-width="3"/>' + path('M68,52 H120 M68,78 H120', INK, 6) + path('M86,40 V90 M102,40 V90', BR, 2.5) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M66,34 H112 V94 H82 L78,86 L70,84 L66,78 Z" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(66, 40, 80, 14, '#60a5fa', 2) + rect(66, 54, 80, 22, '#fecaca', 2) + rect(66, 76, 80, 14, '#60a5fa', 2), 94);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-glass',
    version: 1,
    minutes: 45,
    summary: q('Thuỷ tinh sợ kéo, không sợ nén. Kính cường lực có mặt ngoài nén sẵn nên chắc; khi vết nứt chạm ruột đang căng, cả tấm vỡ vụn.', 'Glass fears pulling, not squeezing. Tempered glass has a pre-squeezed skin; once a crack meets the stretched core, the whole pane crumbles.'),
    terms: [q('kính cường lực', 'tempered glass'), q('ứng suất nén', 'compressive stress'), q('ứng suất kéo', 'tensile stress'), q('kính dán', 'laminated glass')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vì Sao Hình Vậy', verified: '2026-12-27', title: q('Vì sao kính cường lực vỡ thành hạt vụn', 'Why tempered glass breaks into crumbs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=rRKFP8eAphs' },
      { kind: 'video', lang: 'en', source: 'JaDropping Science', verified: '2026-12-27', title: q('Vì sao giọt Prince Rupert cứng tới vậy? (tiếng Anh)', 'How are Prince Rupert’s Drops so strong?'), url: 'https://www.youtube.com/watch?v=78-tN-eUuHI' }
    ],
    steps: {
      hook: {
        scenario: q('Kính hông xe hơi vỡ, trên ghế là hàng ngàn hạt nhỏ như muối hột. Tối đó, cái ly rơi trong bếp lại vỡ thành mảnh dài bén như dao.', 'A car’s side window breaks and the seat is covered in crumbs like coarse salt. That evening a dropped glass breaks into long, knife-sharp shards.'),
        prompt: q('Cùng là thuỷ tinh, sao vỡ khác nhau?', 'Both are glass. Why break so differently?'),
        figure: { svg: figHook, alt: q('Hạt vụn và mảnh nhọn.', 'Crumbs and sharp shards.') },
        options: [
          { text: q('Kính xe thật ra là nhựa', 'Car glass is really plastic') },
          { text: q('Kính xe mỏng hơn cái ly', 'Car glass is thinner than the cup') },
          { text: q('Kính xe bị ép sẵn từ trong xưởng', 'Car glass was squeezed at the factory') }
        ],
        answer: 2,
        reveal: q('Kính hông xe được nung mềm rồi thổi lạnh thật nhanh. Vì vậy mặt ngoài bị ép chặt, còn lớp giữa bị kéo căng. Tấm kính cất sẵn năng lượng như lò xo. Khi vỡ, năng lượng ấy toả ra thành vô số đường nứt, chia tấm kính thành hạt.', 'A side window is heated until soft, then chilled very fast. Its faces end up squeezed and its middle stretched. The pane stores energy like a spring. When it breaks, that energy goes into countless cracks that chop it into crumbs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-glass/pane-lab',
        tasks: [
          { id: 'p10tg-t1', auto: true, text: q('Mở Kính loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which glass. Get 4 cases right on the first guess.') },
          { id: 'p10tg-t2', auto: true, text: q('Mở Vết xước đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the scratch go. Get 4 cases right on the first guess.') },
          { id: 'p10tg-t3', auto: false, text: q('Tìm ba tấm kính trong nhà hoặc trên xe, nhìn góc xem có dấu nhỏ “tempered” hay “laminated” không. Chỉ nhìn, không gõ. Kể rồi đánh dấu.', 'Find three panes at home or in a car and look in a corner for a small “tempered” or “laminated” mark. Look, do not tap. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Thuỷ tinh sợ gì', 'What glass fears'), items: [
              { svg: figCrack, alt: q('Kéo làm vết xước toạc ra.', 'A pull tears a scratch open.'), text: q('Thuỷ tinh chịu **nén** rất giỏi, chịu **kéo** rất dở. Bị kéo, **vết xước** tí xíu cũng toạc thành đường nứt.', 'Glass stands **squeezing** well and **pulling** badly. Under a pull, even a tiny **scratch** tears into a crack.') },
              { svg: figBend, alt: q('Tấm kính bị uốn.', 'A bent pane.'), text: q('Uốn tấm kính: một mặt bị **ép**, mặt kia bị **giãn**. Kính hầu như luôn nứt từ **mặt bị giãn**.', 'Bend a pane: one face is **pressed**, the other **stretched**. Glass nearly always cracks from the **stretched face**.') },
              { svg: figHeat, alt: q('Thổi lạnh hai mặt kính nóng.', 'Cold air on both faces of hot glass.'), text: q('Muốn kính chắc, người ta nung tới hơn **600 °C** cho mềm, rồi **thổi gió lạnh** vào hai mặt.', 'To toughen it, makers heat glass past **600 °C** until soft, then **blast cold air** at both faces.') }
          ] },
          { type: 'check', question: mc('p10tg-c1', 'predict',
            q('Gió lạnh làm hai mặt cứng lại trước, ruột còn mềm. Lát sau ruột nguội và co lại. Hai mặt ngoài sẽ bị gì?', 'Cold air sets the two faces first while the core is still soft. Then the core cools and shrinks. What happens to the faces?'),
            [
              [q('Bị giãn ra', 'They are stretched'), q('Ruột co vào hay phình ra?', 'Does the core shrink or swell?')],
              [q('Bị ép lại, vì ruột co kéo chúng theo', 'They are squeezed, since the shrinking core drags them in'), q('Hai mặt đã cứng nên không co theo kịp.', 'The faces are already hard and cannot follow freely.'), true],
              [q('Không bị gì', 'Nothing at all'), q('Ruột với mặt có dính liền nhau không?', 'Are core and faces joined?')],
              [q('Mềm trở lại, vì hơi nóng từ ruột đi ra làm hai mặt chảy lần nữa rồi hai mặt với ruột cùng nguội một lúc', 'They soften again, as heat from the core melts them once more and then everything cools together'), q('Gió lạnh có còn thổi không?', 'Is cold air still blowing?')]
            ],
            q('Lực này không cần ai giữ. Nó nằm sẵn trong tấm kính suốt nhiều năm, tới khi kính vỡ.', 'Nobody has to hold this force. It stays locked in the pane for years, until the pane breaks.'),
            { svg: figC1, alt: q('Tấm kính ruột còn nóng.', 'A pane with a hot core.') }) },
          { type: 'chain', title: q('Lớp áo giáp', 'A coat of armour'), items: [
              { svg: figArmor, alt: q('Mặt ngoài nén, lớp giữa căng.', 'Squeezed faces, stretched middle.'), text: q('Mặt ngoài **nén sẵn**, lớp giữa **căng**. Lực từ ngoài phải **xoá hết phần nén** rồi mới kéo được vết xước.', 'The faces are **pre-squeezed**, the middle **stretched**. An outside force must **cancel the squeeze** before it can pull a scratch.') },
              { svg: figStrong, alt: q('Cột thấp và cột cao.', 'A short bar and a tall bar.'), text: q('Nhờ vậy, kính cường lực chắc hơn kính thường cùng bề dày chừng **bốn lần**.', 'So tempered glass is about **four times** as strong as ordinary glass of the same thickness.') },
              { svg: figBurst, alt: q('Vết nứt toả nhánh.', 'A branching crack.'), text: q('Vết nứt vào tới **lớp giữa** thì năng lượng cất sẵn **bung ra**. Nó **rẽ nhánh** khắp tấm kính trong nháy mắt.', 'Once a crack reaches the **middle**, the stored energy is **let loose**. It **branches** across the pane in a blink.') }
          ] },
          { type: 'check', question: mc('p10tg-c2', 'explain',
            q('Vách kính cường lực cần một cái lỗ để gắn tay nắm. Người thợ khoan lỗ lúc nào, vì sao?', 'A tempered screen needs a hole for its handle. When does the maker drill it, and why?'),
            [
              [q('Khoan ở nhà khách cho đúng chỗ', 'At the customer’s home, to get the spot right'), q('Lúc đó tấm kính đã được tôi chưa?', 'Has the pane been tempered by then?')],
              [q('Lúc nào cũng được', 'Any time will do'), q('Mũi khoan đi qua những lớp nào?', 'Which layers does the drill go through?')],
              [q('Trước khi tôi; khoan sau thì chạm lớp giữa đang căng, vỡ cả tấm', 'Before tempering; later the drill meets the stretched middle and the whole pane goes'), q('Cắt và mài cạnh cũng phải làm trước.', 'Cutting and edge grinding come first as well.'), true],
              [q('Lúc kính còn đỏ rực trong lò, vì kính mềm như bơ thì chỉ cần lấy ngón tay ấn một cái là có ngay lỗ tròn', 'While it glows in the furnace, since glass soft as butter just needs a finger pressed in to leave a neat round hole'), q('Ngón tay chịu được lò nung không?', 'Could a finger stand the furnace?')]
            ],
            q('Đặt làm kính cường lực phải đo thật kĩ. Làm xong rồi thì không ai cắt bớt được một phân.', 'Tempered glass must be measured with care. Once made, nobody can trim even a centimetre.'),
            { svg: figC2, alt: q('Tấm kính có lỗ và mũi khoan.', 'A pane with a hole and a drill.') }) },
          { type: 'chain', title: q('Chọn và giữ', 'Choosing and caring'), items: [
              { svg: figLam, alt: q('Hai lớp kính dán nhựa.', 'Two glass layers with plastic between.'), text: q('Kính trước xe hơi gồm **hai lớp dán** với **màng nhựa** ở giữa. Vỡ rồi, mảnh vẫn **dính lại**, che gió cho tài xế.', 'A windscreen is **two layers bonded** to a **plastic film**. When broken, the bits **stay stuck**, still shielding the driver.') },
              { svg: figCare, alt: q('Kính sứt góc thì bỏ.', 'A chipped corner means replace it.'), text: q('**Cạnh và góc** là chỗ yếu nhất. Đừng để vật cứng gõ vào đó. **Sứt góc** thì thay tấm mới.', '**Edges and corners** are weakest. Keep hard things away from them. A **chipped corner** means a new pane.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ ba lớp rõ ràng. Thật ra lực đổi dần từ nén ở mặt sang kéo ở giữa, không có ranh giới.', 'We draw three clear layers. Really the stress shifts gradually from squeeze at the face to pull in the middle.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ này đang bị nén hay bị kéo?', 'Ask: is this spot being squeezed or pulled?') },
        keyPoints: [
          { svg: figCrack, alt: q('Kéo làm nứt.', 'Pulling cracks it.'), text: q('Thuỷ tinh nứt khi bị kéo, không phải khi bị nén.', 'Glass cracks under pull, not under squeeze.') },
          { svg: figArmor, alt: q('Nén sẵn.', 'Pre-squeezed.'), text: q('Mặt ngoài nén sẵn làm kính chắc lên.', 'A pre-squeezed skin makes glass stronger.') },
          { svg: figBurst, alt: q('Vỡ vụn.', 'Crumbling.'), text: q('Vết nứt chạm lớp giữa thì cả tấm vỡ.', 'A crack in the middle breaks the whole pane.') }
        ],
        links: [
          { lesson: 'p10-deform', note: q('Con đã biết vật rắn có thể bị nén hoặc bị kéo. Tấm kính cường lực mang cả hai cùng lúc.', 'You know solids can be squeezed or stretched. A tempered pane carries both at once.') },
          { lesson: 'p10-pressure', note: q('Con đã biết lực dồn vào diện tích nhỏ thì áp suất rất lớn. Đó là việc của đầu búa nhọn.', 'You know force on a small area gives high pressure. That is what a pointed hammer does.') }
        ]
      },
      practice: {
        questions: [
          mc('p10tg-p1', 'find-error',
            q('Bạn nói: “Kính cường lực vỡ thành hạt nên lấy tay hốt cũng được.” Nhầm ở đâu?', 'A friend says, “Tempered glass breaks into crumbs, so scooping it up by hand is fine.” Where is the slip?'),
            [
              [q('Không được hốt vì các hạt kính vẫn còn nóng mấy trăm độ từ lúc nung trong lò nên sẽ làm phỏng tay', 'You must not, because the crumbs are still hundreds of degrees hot from the furnace and would burn your hand'), q('Tấm kính đã rời lò bao lâu rồi?', 'How long ago did the pane leave the furnace?')],
              [q('Không nhầm', 'There is no slip'), q('Hạt kính có cạnh không?', 'Do the crumbs have edges?')],
              [q('Hạt kính có độc', 'The crumbs are poisonous'), q('Con uống nước bằng ly gì?', 'What is your drinking glass made of?')],
              [q('Hạt ít bén hơn, nhưng vẫn cắt da và văng vào mắt được', 'Crumbs are less sharp, yet still cut skin and can fly into eyes'), q('“An toàn hơn” chưa phải là “an toàn”.', '“Safer” is not the same as “safe”.'), true]
            ],
            q('Người lớn mang giày, quét bằng chổi, rồi lấy khăn giấy ướt chấm hạt nhỏ. Em bé và thú cưng ra chỗ khác.', 'An adult in shoes sweeps up, then dabs the tiny bits with damp tissue. Small children and pets stay out.'),
            { svg: figP1, alt: q('Hạt kính vụn.', 'Glass crumbs.') }),
          mc('p10tg-p2', 'what-if',
            q('Nhỏ giọt thuỷ tinh nóng chảy vào nước lạnh, ta được viên tròn có đuôi mảnh. Búa gõ vào đầu tròn không vỡ. Bẻ gãy cái đuôi thì sao?', 'Drip molten glass into cold water and you get a bead with a thin tail. A hammer cannot break the head. What if you snap the tail?'),
            [
              [q('Chỉ gãy cái đuôi', 'Just the tail breaks off'), q('Đuôi và đầu có chung một lớp ruột không?', 'Do tail and head share one core?')],
              [q('Đầu cứng thêm', 'The head gets harder'), q('Phần ruột đang bị kéo hay ép?', 'Is the core stretched or squeezed?')],
              [q('Cả viên nổ thành bụi, vì vết nứt vào được lớp giữa', 'The whole bead bursts to powder, as the crack gets into the middle'), q('Vết nứt chạy nhanh hơn một cây số mỗi giây.', 'The crack runs faster than a kilometre a second.'), true],
              [q('Viên thuỷ tinh từ từ chảy ra qua chỗ đuôi gãy, giống như kem đánh răng bị bóp ra khỏi cái ống đã mở nắp', 'The glass slowly oozes out through the broken tail like toothpaste squeezed from a tube with its cap off'), q('Thuỷ tinh nguội còn chảy không?', 'Does cold glass still flow?')]
            ],
            q('Người ta gọi đó là giọt Prince Rupert. Chỉ xem qua video: làm thật phải có kính che mặt và thợ thổi thuỷ tinh.', 'These are called Prince Rupert’s drops. Watch on video: doing it for real takes a face shield and a glass worker.'),
            { svg: figP2, alt: q('Giọt thuỷ tinh có đuôi.', 'A glass bead with a tail.') }),
          mc('p10tg-p3', 'explain',
            q('Kính điện thoại quá mỏng để thổi gió. Người ta ngâm nó trong muối nóng: ion potassium to hơn vào thay ion sodium ở mặt ngoài. Vì sao kính chắc lên?', 'Phone glass is too thin for air jets. It is soaked in hot salt, where bigger potassium ions replace sodium ions at the surface. Why does that toughen it?'),
            [
              [q('Vì muối làm kính dày lên', 'The salt makes it thicker'), q('Màn hình có dày hơn rõ rệt không?', 'Is the screen clearly thicker?')],
              [q('Ion to chen vào chỗ nhỏ, nên mặt ngoài bị ép chật', 'Big ions crowd into small places, so the surface is packed tight'), q('Khác cách làm, cùng một ý: nén sẵn mặt ngoài.', 'A different route to the same idea.'), true],
              [q('Vì muối bít vết xước', 'The salt fills scratches'), q('Vết xước mới thì sao?', 'What about new scratches?')],
              [q('Vì potassium là kim loại nên mặt kính biến thành một lớp thép trong suốt, cứng y như vỏ của chiếc xe tăng', 'Because potassium is a metal, so the surface turns into see-through steel as hard as the hull of a tank'), q('Ion trong muối có phải là tấm kim loại không?', 'Is an ion in salt a sheet of metal?')]
            ],
            q('Kính ấy vẫn sợ rơi trúng góc và sợ cát: hạt cát cứng rạch qua được lớp ép mỏng ở ngoài.', 'It still fears corner drops and sand: hard grains can scratch through the thin packed layer.'),
            { svg: figP3, alt: q('Điện thoại.', 'A phone.') }),
          {
            id: 'p10tg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Kính thường nứt khi mặt ngoài bị kéo 35 MPa. Tấm này đã bị nén sẵn 90 MPa ở mặt ngoài. Phải kéo tới bao nhiêu MPa nó mới nứt?', 'Ordinary glass cracks when its surface is pulled at 35 MPa. This pane’s surface is already squeezed at 90 MPa. What pull, in MPa, will crack it?'),
            figure: { svg: figP4, alt: q('Tấm kính bị kéo.', 'A pane being pulled.') },
            answer: 125, tolerance: 0, unit: q('MPa', 'MPa'),
            commonErrors: [
              { value: 55, feedback: q('Con lấy hiệu. Phần nén giúp kính, nên phải cộng vào.', 'You subtracted. The squeeze helps the glass, so add it.') },
              { value: 3150, feedback: q('Con nhân hai ứng suất. Hai phần này nối tiếp nhau.', 'You multiplied two stresses. They come one after the other.') }
            ],
            wrongFeedback: q('Trước hết phải kéo cho hết phần nén.', 'First the pull must cancel the squeeze.'),
            hint: q('Bù 90, rồi thêm 35.', 'Cancel 90, then 35 more.'),
            explain: q('Tính vậy thì kính chắc hơn chừng ba lần rưỡi. Kính thật dao động quanh mức bốn lần.', 'This gives glass about three and a half times stronger. Real panes are around four times.')
          },
          {
            id: 'p10tg-p5', type: 'order', kind: 'predict',
            prompt: q('Làm kính cường lực: xếp thứ tự.', 'Making tempered glass: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cắt và khoan cho đúng cỡ', 'Cut and drill to size') },
              { text: q('Nung cho kính mềm', 'Heat until the glass softens') },
              { text: q('Thổi lạnh, hai mặt cứng trước', 'Blast with cold air, faces set first') },
              { text: q('Ruột co lại, mặt ngoài bị nén', 'The core shrinks, faces are squeezed') }
            ],
            wrongFeedback: q('Sau khi tôi thì không cắt được nữa.', 'After tempering there is no more cutting.'),
            hint: q('Cắt, nung, thổi, co.', 'Cut, heat, blast, shrink.'),
            explain: q('Cả lượt thổi lạnh chỉ mất vài giây tới vài phút, tuỳ tấm dày hay mỏng.', 'The cold blast lasts from seconds to a few minutes, depending on thickness.')
          },
          mc('p10tg-p6', 'compute',
            q('Kính dày 1 cm nặng 25 kg mỗi mét vuông. Cánh cửa kính cao 2 m, rộng 0,8 m thì nặng bao nhiêu?', 'Glass 1 cm thick weighs 25 kg per square metre. How heavy is a glass door 2 m tall and 0.8 m wide?'),
            [
              [q('40 kg', '40 kg'), q('1,6 mét vuông, mỗi mét 25 kg.', '1.6 square metres at 25 kg each.'), true],
              [q('50 kg', '50 kg'), q('Con quên bề rộng 0,8 m.', 'You left out the 0.8 m width.')],
              [q('20 kg', '20 kg'), q('Con quên chiều cao 2 m.', 'You left out the 2 m height.')],
              [q('70 kg', '70 kg'), q('Con cộng hai cạnh rồi mới nhân.', 'You added the sides, then multiplied.')]
            ],
            q('Nặng cỡ một học sinh lớp 6, nên lắp cửa kính cần hai người lớn và bản lề đúng loại.', 'About the weight of a twelve-year-old, so fitting one takes two adults and the right hinges.'),
            { svg: figP6, alt: q('Cánh cửa kính.', 'A glass door.') })
        ]
      },
      apply: {
        intro: q('Búa thoát hiểm trong xe, thùng gỗ đai sắt, và vách kính sứt góc.', 'An escape hammer, a hooped barrel, and a chipped shower screen.'),
        questions: [
          mc('p10tg-a1', 'real-world',
            q('Xe hơi gặp nạn, cửa kẹt cứng, phải ra ngay. Trong xe có cây búa thoát hiểm đầu nhọn. Đập ở đâu?', 'A car has crashed, the doors are jammed and you must get out. There is an escape hammer with a pointed tip. Where do you strike?'),
            [
              [q('Kính hông, gần góc, bằng đầu nhọn, mặt quay đi', 'A side window, near a corner, with the point, face turned away'), q('Đầu nhọn dồn lực vào một điểm nhỏ.', 'The point crowds the force into a tiny spot.'), true],
              [q('Giữa kính trước, vì đó là tấm to nhất, vỡ ra thì được cái lỗ rộng cho mọi người chui ra cùng một lượt', 'The middle of the windscreen, as it is the largest pane and would leave a wide hole for everyone at once'), q('Kính trước vỡ rồi có rơi ra không?', 'Does a broken windscreen fall away?')],
              [q('Kính hông, bằng tay không', 'A side window, bare-handed'), q('Nắm tay có dồn lực vào một điểm được không?', 'Can a fist crowd its force into one point?')],
              [q('Gương chiếu hậu', 'The wing mirror'), q('Gương có che lối ra không?', 'Does the mirror block the way out?')]
            ],
            q('Xe rơi xuống nước: tháo dây an toàn, hạ kính ngay khi xe còn nổi, cho em nhỏ ra trước. Vài xe mới dùng kính dán cả bên hông.', 'Car in water: belts off, window down at once while it still floats, children out first. Some new cars have laminated side windows too.'),
            { svg: figA1, alt: q('Xe hơi và kính hông.', 'A car and its side window.') }),
          mc('p10tg-a2', 'connect',
            q('Thùng gỗ ngày xưa có vòng sắt siết chặt quanh thân. Đổ đầy nước, nước đẩy ra mà các thanh gỗ không hở. Giống điều gì trong bài?', 'Old wooden barrels have iron hoops gripping them tightly. Full of water that pushes outward, the staves still do not gape. What in the lesson is this like?'),
            [
              [q('Kính bị nung mềm trong lò', 'Glass softening in a furnace'), q('Thùng có bị nung không?', 'Is the barrel heated?')],
              [q('Nhựa giữ mảnh vỡ', 'Plastic holding broken bits'), q('Thùng đã bể chưa?', 'Has the barrel broken?')],
              [q('Dao rạch rồi bẻ kính', 'Scoring and snapping glass'), q('Có ai đang tách thùng ra không?', 'Is anyone splitting the barrel?')],
              [q('Ép sẵn từ trước, nên lực muốn tách phải thắng phần ép đó', 'Pressed together in advance, so any parting force must beat that first'), q('Vòng sắt căng là lớp giữa, thanh gỗ bị ép là lớp mặt.', 'The taut hoops are the middle; the pressed staves are the faces.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nới vòng sắt thì thùng chỉ rỉ nước. Kính hỏng một chỗ thì cả tấm vỡ.', 'The picture breaks at one point: loosen a hoop and the barrel just leaks. Damage one spot of the glass and it all goes.'),
            { svg: figA2, alt: q('Thùng gỗ đai sắt.', 'A hooped barrel.') }),
          {
            id: 'p10tg-a3', type: 'open', kind: 'explain',
            prompt: q('Vách kính buồng tắm bị sứt một góc. Cậu nói: “Kính cường lực mà, chắc lắm, xài tới già.” Con nói gì với cậu?', 'The shower screen has a chipped corner. Your uncle says, “It’s tempered, tough as anything, good for life.” What do you say?'),
            figure: { svg: figA3, alt: q('Vách kính sứt góc.', 'A screen with a chipped corner.') },
            points: [
              q('Công nhận: đúng là nó chắc hơn kính thường.', 'Grant the point: it is indeed tougher than ordinary glass.'),
              q('Nói chỗ yếu: góc sứt sâu thêm chút nữa là chạm lớp giữa, cả tấm có thể vỡ bất ngờ.', 'Name the weak spot: a slightly deeper chip reaches the middle and the whole pane may burst.'),
              q('Đề nghị: tạm không dùng, nhờ thợ thay; không mài, không dán keo tạm.', 'Suggest: stop using it, have it replaced; no grinding, no quick glue.')
            ],
            model: q('Dạ cậu nói đúng, nó chắc hơn kính thường. Mà chắc là nhờ lớp mặt bị ép sẵn, còn góc thì yếu nhất. Sứt vậy, lỡ nứt thêm một chút vô tới lớp giữa là bung cả tấm lúc mình đang tắm. Mình tạm tắm phòng khác, kêu thợ thay tấm mới nha cậu.', 'You are right, it is tougher than plain glass. But the strength is in its squeezed skin, and corners are weakest. If that chip creeps into the middle, the whole pane could burst while someone is showering. Let us use another bathroom and have it replaced.'),
            explain: q('Dán phim trong lên vách kính giúp giữ mảnh lại khi vỡ, nhưng không làm góc sứt lành lại.', 'A clear safety film can hold the bits if it breaks, but it does not heal a chipped corner.')
          }
        ],
        mission: q('Lấy miếng mút rửa chén, kẻ năm vạch cách nhau 1 cm trên cả hai mặt. Uốn cong rồi đo lại khoảng cách các vạch ở mỗi mặt. Mặt nào giãn, mặt nào ép? Nếu là kính, nó sẽ nứt từ mặt nào?', 'Take a kitchen sponge and draw five lines 1 cm apart on both faces. Bend it and measure the gaps on each face. Which stretched, which was pressed? If it were glass, which face would crack first?')
      },
      review: {
        cards: [
          { id: 'p10tg-r1', front: q('Thuỷ tinh yếu khi bị gì?', 'When is glass weak?'), back: q('Khi bị kéo.', 'When it is pulled.') },
          { id: 'p10tg-r2', front: q('Mặt ngoài kính cường lực đang ra sao?', 'What state is a tempered pane’s surface in?'), back: q('Bị nén sẵn.', 'Already squeezed.') },
          { id: 'p10tg-r3', front: q('Vì sao kính cường lực vỡ thành hạt?', 'Why does tempered glass crumble?'), back: q('Năng lượng cất sẵn làm vết nứt rẽ nhánh khắp nơi.', 'Stored energy makes cracks branch everywhere.') },
          { id: 'p10tg-r4', front: q('Có cắt kính sau khi tôi được không?', 'Can glass be cut after tempering?'), back: q('Không, cả tấm sẽ vỡ.', 'No, the whole pane would break.') },
          { id: 'p10tg-r5', front: q('Kính trước xe hơi khác gì?', 'How is a windscreen different?'), back: q('Hai lớp dán nhựa, vỡ vẫn dính lại.', 'Two layers with plastic; bits stay stuck.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
