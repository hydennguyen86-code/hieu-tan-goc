/* Lesson: c12-aspirin — Aspirin: ester của salicylic acid, thuỷ phân, enzyme COX (Hoá học 12, ester, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-aspirin/tablet-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', AQ = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 17) + ' L' + (x + 15) + ',' + (y - 8) + ' V' + (y + 9) + ' L' + x + ',' + (y + 18) + ' L' + (x - 15) + ',' + (y + 9) + ' V' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="7" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function pill(x, y) { return ball(x, y, 15, '#fff') + path('M' + (x - 9) + ',' + y + ' H' + (x + 9), GY, 3); }
  function jar(x, c) { return rect(x, 52, 40, 40, c || '#fde68a', 6) + rect(x + 4, 38, 32, 13, '#fff', 2); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function enz(x, c) { return '<path d="M' + x + ',40 H' + (x + 52) + ' V56 H' + (x + 32) + ' V74 H' + (x + 52) + ' V90 H' + x + ' Z" fill="' + (c || '#ddd6fe') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /* salicylic acid: ring, OH (orange) above, acid (red) at the side; aspirin: the OH carries a green piece */
  function sal(x) { return hexa(x, 68, '#e0f2fe') + path('M' + (x + 15) + ',60 L' + (x + 24) + ',52 M' + (x + 15) + ',77 L' + (x + 24) + ',84', INK, 3) + ball(x + 29, 48, 7, OR) + ball(x + 29, 88, 7, RD); }
  function asp(x) { return sal(x) + path('M' + (x + 37) + ',48 H' + (x + 44), INK, 3) + rect(x + 45, 39, 18, 18, GN, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(jar(66) + path('M118,52 Q126,44 118,36 M132,52 Q140,44 132,36', GN, 3) + sep(156) + big(278, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTree = centred(path('M94,92 V44', '#92400e', 8) + path('M94,42 Q70,40 66,72 M94,42 Q80,44 80,78 M94,42 Q118,40 122,72 M94,42 Q108,44 108,78', GN, 4), 106);
  var figHarsh = centred(sal(76), 114);
  var figJoin = centred(asp(76), 100);

  /* learning part 2 */
  var figCox = centred(enz(60) + ball(103, 65, 6, BL) + arr(122, 138, 65) + ball(152, 65, 7, RD), 91);
  var figLock = centred(enz(60) + rect(94, 58, 14, 14, GN, 3) + path('M122,56 L140,74 M140,56 L122,74', RD, 5), 100);
  var figPlate = centred(ball(68, 52, 9, '#fecaca') + ball(86, 58, 9, '#fecaca') + ball(72, 72, 9, '#fecaca') + ball(92, 78, 9, '#fecaca') + arr(110, 124, 65) + ball(142, 46, 9, '#fecaca') + ball(172, 58, 9, '#fecaca') + ball(144, 82, 9, '#fecaca'), 80);

  /* learning part 3 */
  var figFever = centred(rect(64, 58, 60, 12, '#fff', 6) + '<rect x="68" y="61" width="40" height="6" rx="3" fill="' + RD + '"/>' + ball(128, 64, 9, RD), 100);
  var figKid = centred(ball(84, 64, 24, '#fcd9b6') + ball(76, 60, 2.5, INK) + ball(92, 60, 2.5, INK) + path('M76,77 Q84,70 92,77', INK, 3) + pill(140, 64) + path('M126,78 L154,50', RD, 5), 92);

  /* questions */
  var figC1 = card(sal(76) + rect(122, 56, 18, 18, GN, 4) + path('M142,65 H150', INK, 3) + rect(152, 56, 18, 18, GN, 4) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figC2 = card(ball(74, 54, 11, '#fecaca') + ball(102, 62, 11, '#fecaca') + ball(80, 80, 11, '#fecaca') + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP1 = card(path('M94,92 V44', '#92400e', 8) + path('M94,42 Q70,40 66,72 M94,42 Q118,40 122,72', GN, 4) + pill(146, 72) + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M62,40 V80 Q62,92 74,92 H106 Q118,92 118,80 V40" fill="' + AQ + '" stroke="' + INK + '" stroke-width="3"/>' + pill(90, 72) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP3 = card(rect(64, 38, 20, 54, '#fef9c3', 8) + rect(102, 38, 20, 54, '#a855f7', 8) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP4 = card(sal(76) + arr(118, 134, 66) + pill(156, 66) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M60,44 H124 L98,68 V92 H86 V68 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 58, 60, 12, '#fff', 6) + '<rect x="64" y="61" width="44" height="6" rx="3" fill="' + RD + '"/>' + ball(124, 64, 9, RD) + pill(158, 64) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figA2 = card(rect(64, 56, 46, 36, YE, 6) + path('M72,54 V46 Q72,36 87,36 Q102,36 102,46 V54', GY, 6) + ball(87, 74, 7, '#f9a8d4') + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA3 = card(path('M94,86 Q58,62 74,44 Q88,34 94,52 Q100,34 114,44 Q130,62 94,86', RD, 5) + pill(154, 64) + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figSummary = centred(asp(76) + arr(150, 166, 65) + enz(180) + rect(214, 58, 14, 14, GN, 3), 54);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-aspirin',
    version: 1,
    minutes: 45,
    summary: q('Aspirin là ester của salicylic acid. Nó gắn mảnh acetyl vào enzyme COX nên bớt đau, và cũng làm máu khó đông.', 'Aspirin is an ester of salicylic acid. It puts its acetyl piece on the enzyme COX, easing pain and also slowing clotting.'),
    terms: [q('aspirin', 'aspirin'), q('salicylic acid', 'salicylic acid'), q('nhóm acetyl', 'acetyl group'), q('thuỷ phân ester', 'ester hydrolysis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thiên Khôi', verified: '2026-12-27', title: q('Thí nghiệm hoá hữu cơ: tổng hợp aspirin', 'Organic lab: making aspirin (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sPzRaOw6CTw' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Aspirin được tìm ra thế nào? (tiếng Anh)', 'How was aspirin discovered?'), url: 'https://www.youtube.com/watch?v=uRhkDN2WjzI' }
    ],
    steps: {
      hook: {
        scenario: q('Dọn tủ thuốc, con mở một lọ aspirin cũ để trong phòng tắm. Mùi giấm bay lên, mà không ai đổ giấm vào.', 'Tidying the medicine box, you open an old aspirin bottle kept in the bathroom. It smells of vinegar, yet nobody put any in.'),
        prompt: q('Mùi giấm từ đâu ra?', 'Where does the vinegar smell come from?'),
        figure: { svg: figHook, alt: q('Lọ thuốc bốc mùi.', 'A smelly medicine bottle.') },
        options: [
          { text: q('Thuốc lên men như rượu', 'The tablets fermented like wine') },
          { text: q('Mùi giấm từ bếp bay vào', 'It drifted in from the kitchen') },
          { text: q('Thuốc gặp hơi ẩm, vỡ ra acid của giấm', 'Damp split the drug, giving vinegar’s acid') }
        ],
        answer: 2,
        reveal: q('Phân tử aspirin là một ester, gồm hai mảnh nối nhau. Hơi nước trong phòng tắm cắt chỗ nối ấy. Một mảnh rời ra là acetic acid, chính là chất chua trong giấm. Mũi mình rất nhạy với nó nên chỉ cần chút xíu đã ngửi thấy. Thuốc như vậy đã yếu đi, nên thay lọ mới.', 'An aspirin molecule is an ester: two pieces joined. Bathroom steam cuts the join. One piece that comes off is acetic acid, the sour stuff in vinegar. Our noses are so keen that a trace is enough. Such tablets have weakened, so replace them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-aspirin/tablet-lab',
        tasks: [
          { id: 'c12as-t1', auto: true, text: q('Mở Cất thuốc ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where to keep tablets. Get 4 cases right on the first guess.') },
          { id: 'c12as-t2', auto: true, text: q('Mở Tìm nhóm chức. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Find the group. Get 4 cases right on the first guess.') },
          { id: 'c12as-t3', auto: false, text: q('Cùng người lớn đọc hộp ba loại thuốc giảm đau, hạ sốt. Tìm tên hoạt chất in nhỏ dưới tên hãng. Hai hộp khác tên có khi nào cùng một chất? Kể rồi đánh dấu.', 'With an adult, read the boxes of three pain or fever medicines. Find the active ingredient in small print. Do two brands ever hold the same drug? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ vỏ cây tới viên thuốc', 'From bark to tablet'), items: [
              { svg: figTree, alt: q('Cây liễu.', 'A willow tree.'), text: q('Người xưa nhai **vỏ cây liễu** cho bớt đau. Trong đó có **salicin**, vào cơ thể thì đổi thành **salicylic acid**.', 'People long ago chewed **willow bark** for pain. It holds **salicin**, which the body turns into **salicylic acid**.') },
              { svg: figHarsh, alt: q('Salicylic acid có OH và nhóm acid.', 'Salicylic acid with an OH and an acid group.'), text: q('**Salicylic acid** bớt đau thật, nhưng **rát bao tử** dữ. Trên vòng của nó có nhóm **OH** và nhóm **COOH**.', '**Salicylic acid** does ease pain, but it is **harsh on the stomach**. Its ring carries an **OH** and a **COOH** group.') },
              { svg: figJoin, alt: q('Aspirin: OH đã gắn thêm mảnh acetyl.', 'Aspirin: the OH now carries an acetyl piece.'), text: q('Người ta gắn thêm mảnh **acetyl** vào nhóm **OH**, thành một **ester**: **acetylsalicylic acid**, tức **aspirin**.', 'Chemists put an **acetyl** piece on the **OH**, making an **ester**: **acetylsalicylic acid**, or **aspirin**.') }
          ] },
          { type: 'check', question: mc('c12as-c1', 'predict',
            q('Gắn mảnh acetyl vào salicylic acid, nhà máy dùng acetic anhydride chứ không dùng acetic acid. Vì sao?', 'To put the acetyl piece on salicylic acid, factories use acetic anhydride, not acetic acid. Why?'),
            [
              [q('Anhydride thơm hơn', 'The anhydride smells nicer'), q('Ngửi thử nó thì cay mắt. Có ai chọn vì mùi không?', 'It stings the eyes. Would anyone choose it for its smell?')],
              [q('OH của phenol phản ứng rất chậm với acid thường, nên cần chất mạnh tay hơn', 'A phenol OH reacts very poorly with a plain acid, so something keener is needed'), q('Anhydride còn không sinh ra nước để phản ứng chạy ngược.', 'The anhydride also makes no water to push it back.'), true],
              [q('Acetic acid thì quá đắt', 'Acetic acid costs too much'), q('Giấm trong bếp nhà con giá bao nhiêu?', 'What does kitchen vinegar cost?')],
              [q('Vì acetic acid có vị chua, uống viên thuốc vào sẽ chua tới mức không ai nuốt nổi', 'Because acetic acid is sour, and the tablet would be so sharp that nobody could ever swallow it'), q('Phần dư có được rửa đi trước khi dập viên không?', 'Is the leftover washed away before tablets are pressed?')]
            ],
            q('Acetic anhydride ăn da và cay mắt, nên đây là việc của phòng thí nghiệm có tủ hút, không phải của nhà bếp.', 'Acetic anhydride burns skin and eyes, so this belongs in a lab with a fume hood, never in a kitchen.'),
            { svg: figC1, alt: q('Salicylic acid và phân tử anhydride.', 'Salicylic acid and an anhydride molecule.') }) },
          { type: 'chain', title: q('Vào cơ thể nó làm gì', 'What it does in the body'), items: [
              { svg: figCox, alt: q('Enzyme COX làm ra chất báo đau.', 'The enzyme COX makes a pain messenger.'), text: q('Chỗ bị thương, enzyme **COX** làm ra **prostaglandin**. Chất này khiến mình **đau**, **sốt** và **sưng**.', 'Where you are hurt, the enzyme **COX** makes **prostaglandins**. They bring **pain**, **fever** and **swelling**.') },
              { svg: figLock, alt: q('Mảnh acetyl nằm trong enzyme.', 'The acetyl piece inside the enzyme.'), text: q('Aspirin **chuyển mảnh acetyl** của mình sang COX. Enzyme ấy **bị khoá hẳn**, không làm ra prostaglandin nữa.', 'Aspirin **hands its acetyl piece** to COX. That enzyme is **locked for good** and makes no more prostaglandin.') },
              { svg: figPlate, alt: q('Tiểu cầu không dính lại.', 'Platelets that do not stick.'), text: q('**Tiểu cầu** cũng cần COX để **dính nhau** khi cầm máu. Bị khoá thì **máu khó đông hơn**.', '**Platelets** need COX too, to **stick together** when you bleed. Once it is locked, **blood clots less easily**.') }
          ] },
          { type: 'check', question: mc('c12as-c2', 'explain',
            q('Tiểu cầu không có nhân nên không làm được enzyme mới. Uống một viên aspirin, máu khó đông hơn trong bao lâu?', 'Platelets have no nucleus, so they cannot make new enzyme. After one aspirin, how long does blood clot less easily?'),
            [
              [q('Vài phút', 'A few minutes'), q('Viên thuốc tan trong bao tử đã mất bao lâu?', 'How long does a tablet take just to dissolve?')],
              [q('Suốt đời', 'For life'), q('Tiểu cầu có sống suốt đời mình không?', 'Do platelets live as long as we do?')],
              [q('Chừng một tuần, tới khi lứa tiểu cầu mới thay dần', 'About a week, until new platelets gradually take over'), q('Tuỷ xương mỗi ngày thả ra một lứa mới.', 'Bone marrow releases a new batch every day.'), true],
              [q('Đúng tới lúc cơn đau hết hẳn, vì enzyme chỉ bị khoá khi trong người còn đang đau ở chỗ nào đó', 'Exactly until the pain is gone, since the enzyme stays locked just while something still hurts'), q('Tiểu cầu có biết mình đang đau ở đâu không?', 'Do platelets know where you hurt?')]
            ],
            q('Vì vậy trước khi nhổ răng hay mổ, phải khai với bác sĩ là đã uống aspirin mấy ngày trước.', 'So before a tooth is pulled or an operation, tell the doctor about any aspirin taken in the days before.'),
            { svg: figC2, alt: q('Ba tiểu cầu.', 'Three platelets.') }) },
          { type: 'chain', title: q('Ai không nên uống', 'Who should not take it'), items: [
              { svg: figFever, alt: q('Nhiệt kế chỉ sốt cao.', 'A thermometer showing high fever.'), text: q('Sốt mà nghi **sốt xuất huyết**: **không uống** aspirin hay ibuprofen, vì cả hai làm **dễ chảy máu**.', 'If a fever may be **dengue**, **take no** aspirin or ibuprofen: both make **bleeding likelier**.') },
              { svg: figKid, alt: q('Em bé và viên thuốc bị gạch.', 'A child and a crossed-out tablet.'), text: q('**Trẻ em, thiếu niên** đang cúm hay thuỷ đậu uống aspirin có thể bị **hội chứng Reye**: hiếm mà **hại gan, não**.', '**Children and teenagers** with flu or chickenpox who take aspirin risk **Reye’s syndrome**: rare, but it **harms liver and brain**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gom COX thành một enzyme. Thật ra có hai loại chính, và aspirin khoá loại ở tiểu cầu mạnh hơn.', 'We treat COX as one enzyme. There are two main kinds, and aspirin locks the one in platelets more strongly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ nối ester ở đâu, và ai được phép uống viên này?', 'Ask: where is the ester join, and who may take this tablet?') },
        keyPoints: [
          { svg: figJoin, alt: q('Phân tử aspirin.', 'An aspirin molecule.'), text: q('Aspirin là salicylic acid gắn thêm mảnh acetyl.', 'Aspirin is salicylic acid plus an acetyl piece.') },
          { svg: figLock, alt: q('Enzyme bị khoá.', 'A locked enzyme.'), text: q('Nó khoá COX: bớt đau, mà máu khó đông.', 'It locks COX: less pain, but slower clotting.') },
          { svg: figFever, alt: q('Nhiệt kế.', 'A thermometer.'), text: q('Nghi sốt xuất huyết thì không uống aspirin.', 'If it may be dengue, take no aspirin.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Con đã biết ester bị nước cắt thành acid và phần kia. Aspirin để chỗ ẩm cũng bị đúng như vậy.', 'You know water cuts an ester into an acid and the other part. That is what damp does to aspirin.') },
          { lesson: 'c12-soap', note: q('Con đã biết kiềm cắt ester của chất béo ra muối. Aspirin gặp kiềm cũng bị cắt kiểu đó.', 'You know a base cuts the esters in fat into salts. It cuts aspirin in the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('c12as-p1', 'find-error',
            q('Bạn nói: “Aspirin gốc từ cây liễu, tức là thuốc thiên nhiên, uống bao nhiêu cũng không hại.” Nhầm ở đâu?', 'A friend says, “Aspirin began with willow trees, so it is natural and any amount is harmless.” Where is the slip?'),
            [
              [q('Aspirin không dính gì tới cây liễu, chuyện đó do hãng thuốc bịa ra để bán cho được nhiều hơn', 'Aspirin has nothing to do with willows, and drug firms made the story up so as to sell more of it'), q('Bài kể ai đã nhai vỏ cây ấy?', 'Who did the lesson say chewed the bark?')],
              [q('Không nhầm', 'There is no slip'), q('Lá ngón mọc trong rừng, ăn vào có sao không?', 'Poison ivy grows wild. Is it safe to eat?')],
              [q('Cây liễu mới độc', 'The willow is the poison'), q('Người xưa nhai vỏ liễu để làm gì?', 'Why did people long ago chew the bark?')],
              [q('Hại hay không là do chất và liều, chứ không do nó tới từ cây hay nhà máy', 'Harm depends on the substance and dose, not on whether it came from a tree or a factory'), q('Quá liều aspirin là ngộ độc thật sự.', 'An aspirin overdose is real poisoning.'), true]
            ],
            q('Lỡ ai uống quá liều, dù chưa thấy gì, cũng gọi 115 hoặc tới bệnh viện ngay, mang theo vỏ thuốc.', 'If anyone takes too much, even feeling fine, call 115 or go to hospital at once and bring the packet.'),
            { svg: figP1, alt: q('Cây liễu và viên thuốc.', 'A willow and a tablet.') }),
          mc('c12as-p2', 'what-if',
            q('Trong phòng thí nghiệm, đun nhẹ aspirin với dung dịch NaOH dư. Cuối cùng trong cốc có những gì?', 'In the lab, aspirin is warmed with extra NaOH solution. What is in the beaker at the end?'),
            [
              [q('Aspirin còn nguyên, vì thuốc đã dập thành viên rồi thì bền tới mức không chất nào làm gì được nó', 'Unchanged aspirin, since a drug pressed into a tablet is so tough that no other substance can touch it'), q('Trong bao tử thì viên thuốc có còn nguyên không?', 'Does a tablet stay whole in your stomach?')],
              [q('Dầu chuối', 'Banana oil'), q('Dầu chuối cần một mảnh 5 carbon. Ở đây có không?', 'Banana oil needs a 5-carbon piece. Is there one?')],
              [q('Muối của salicylic acid và muối của acetic acid', 'The salts of salicylic acid and acetic acid'), q('Ester bị cắt đôi, cả hai mảnh acid gặp kiềm thành muối.', 'The ester is cut in two, and the base turns both acids into salts.'), true],
              [q('Chỉ có nước', 'Just water'), q('Vòng thơm có tự biến mất được không?', 'Can the ring simply vanish?')]
            ],
            q('Đây là phản ứng xà phòng hoá mà con đã gặp ở chất béo. Ester nào cũng bị kiềm cắt kiểu này.', 'This is the saponification you met with fats. A base cuts every ester in this way.'),
            { svg: figP2, alt: q('Viên thuốc trong cốc.', 'A tablet in a beaker.') }),
          mc('c12as-p3', 'explain',
            q('FeCl₃ gặp OH gắn vòng thơm thì hoá tím. Nhỏ vào aspirin mới: không tím. Nhỏ vào lọ cũ mùi giấm: tím đậm. Vì sao?', 'FeCl₃ turns purple with an OH on a ring. On fresh aspirin: no purple. On the old vinegary bottle: deep purple. Why?'),
            [
              [q('Vì lọ cũ bám bụi', 'The old bottle is dusty'), q('Bụi có làm FeCl₃ hoá tím không?', 'Does dust turn FeCl₃ purple?')],
              [q('Mảnh acetyl đã rời ra, để lộ nhóm OH của salicylic acid', 'The acetyl piece has come off, baring the OH of salicylic acid'), q('Mảnh rời ra chính là phần có mùi giấm.', 'The piece that left is what smells of vinegar.'), true],
              [q('Vì giấm có màu tím', 'Vinegar is purple'), q('Giấm trắng nhà con màu gì?', 'What colour is white vinegar?')],
              [q('Vì aspirin để lâu ngày tự hút sắt ở trong không khí vào, rồi sắt ấy gỉ dần mà ra màu tím', 'Because aspirin slowly soaks up iron from the air as it ages, and that iron rusts and turns purple'), q('Gỉ sắt có màu gì?', 'What colour is rust?')]
            ],
            q('Nhà máy dùng đúng cách thử này để biết mẻ aspirin đã sạch salicylic acid chưa.', 'Factories use this same test to see whether a batch is free of leftover salicylic acid.'),
            { svg: figP3, alt: q('Hai ống thử màu.', 'Two test tubes.') }),
          {
            id: 'c12as-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 69 g salicylic acid (M = 138). Mỗi phân tử cho một phân tử aspirin (M = 180). Thu được nhiều nhất bao nhiêu gam aspirin?', 'You have 69 g of salicylic acid (M = 138). Each molecule gives one of aspirin (M = 180). What is the most aspirin you can get, in grams?'),
            figure: { svg: figP4, alt: q('Từ salicylic acid ra viên thuốc.', 'From salicylic acid to tablet.') },
            answer: 90, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 69, feedback: q('Phân tử đã nặng thêm một mảnh rồi.', 'Each molecule has gained a piece.') },
              { value: 111, feedback: q('Con cộng thẳng 42 vào khối lượng. Có mấy mol?', 'You added 42 straight to the mass. How many moles are there?') }
            ],
            wrongFeedback: q('69 g là bao nhiêu mol?', 'How many moles is 69 g?'),
            hint: q('Số mol ấy nhân với 180.', 'Multiply those moles by 180.'),
            explain: q('Mỗi mol nặng thêm 42 g, đúng bằng mảnh acetyl trừ đi một H.', 'Every mole gains 42 g: the acetyl piece minus one H.')
          },
          {
            id: 'c12as-p5', type: 'order', kind: 'predict',
            prompt: q('Làm aspirin trong phòng thí nghiệm: xếp thứ tự.', 'Making aspirin in the lab: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trộn salicylic acid, acetic anhydride, vài giọt acid xúc tác', 'Mix salicylic acid, acetic anhydride and a few drops of acid catalyst') },
              { text: q('Đun cách thuỷ cho phản ứng chạy', 'Warm in a water bath so it reacts') },
              { text: q('Thêm nước lạnh cho tinh thể hiện ra', 'Add cold water so crystals appear') },
              { text: q('Lọc, rửa, sấy khô tinh thể', 'Filter, wash and dry the crystals') }
            ],
            wrongFeedback: q('Phải có tinh thể rồi mới lọc được.', 'You need crystals before you can filter.'),
            hint: q('Trộn, đun, làm lạnh, lọc.', 'Mix, warm, chill, filter.'),
            explain: q('Nước lạnh có hai việc: phá phần anhydride còn dư, và làm aspirin kết tinh vì nó tan kém trong nước lạnh.', 'Cold water does two jobs: it destroys leftover anhydride, and it makes aspirin crystallise, as it dissolves poorly in the cold.')
          },
          mc('c12as-p6', 'compute',
            q('Tính trên giấy thì được 45 g aspirin. Lọc, sấy xong cân được 36 g. Hiệu suất là bao nhiêu?', 'On paper you should get 45 g of aspirin. After filtering and drying, the scale shows 36 g. What is the yield?'),
            [
              [q('80%', '80%'), q('36 : 45 = 0,8.', '36 ÷ 45 = 0.8.'), true],
              [q('125%', '125%'), q('Con chia ngược. Có thể thu nhiều hơn tính toán không?', 'You divided the wrong way. Can you get more than calculated?')],
              [q('9%', '9%'), q('Đó là số gam bị hụt.', 'That is the number of grams missing.')],
              [q('81%', '81%'), q('Con cộng hai khối lượng. Hiệu suất là một tỉ lệ.', 'You added the masses. A yield is a ratio.')]
            ],
            q('Phần hụt nằm lại trong nước lọc và trên giấy. Nếu cân ra hơn 100% thì thường là tinh thể còn ướt.', 'The missing part stays in the filtrate and on the paper. If it weighs over 100%, the crystals are usually still wet.'),
            { svg: figP6, alt: q('Cái phễu lọc.', 'A filter funnel.') })
        ]
      },
      apply: {
        intro: q('Viên thuốc của bà, cục kẹo trong ổ khoá, và đơn thuốc của ông.', 'Grandma’s tablet, gum in a lock, and Grandpa’s prescription.'),
        questions: [
          mc('c12as-a1', 'real-world',
            q('Em con sốt cao ngày thứ hai, người đau nhức, xóm đang có dịch sốt xuất huyết. Bà đưa viên aspirin. Con làm gì?', 'Your little brother has had a high fever for two days and aches all over. There is dengue on your street. Grandma holds out an aspirin. What do you do?'),
            [
              [q('Xin bà khoan cho uống, báo ba mẹ đưa em đi khám', 'Ask Grandma to wait, and tell your parents he needs a doctor'), q('Aspirin làm bệnh ấy dễ chảy máu hơn.', 'Aspirin makes bleeding likelier in that illness.'), true],
              [q('Cho uống nửa viên thôi, vì em còn nhỏ, thuốc nào chia đôi ra thì cũng thành thuốc của trẻ em', 'Give just half, since he is small and any medicine cut in two turns into a medicine for children'), q('Chia đôi thì chất trong đó có đổi không?', 'Does halving change what is in it?')],
              [q('Đợi hết sốt rồi tính', 'Wait until the fever ends'), q('Bệnh này trở nặng lúc nào?', 'When does this illness turn dangerous?')],
              [q('Cho uống ibuprofen', 'Give ibuprofen'), q('Ibuprofen có đụng tới việc đông máu không?', 'Does ibuprofen touch clotting as well?')]
            ],
            q('Hạ sốt thì dùng paracetamol đúng cân nặng. Đau bụng dữ, nôn hoài, chảy máu, lừ đừ, nhất là lúc vừa hết sốt: vào viện ngay.', 'For the fever, paracetamol by body weight. Bad belly pain, constant vomiting, bleeding or drowsiness, above all as the fever drops: hospital at once.'),
            { svg: figA1, alt: q('Nhiệt kế và viên thuốc.', 'A thermometer and a tablet.') }),
          mc('c12as-a2', 'connect',
            q('Kẻ nghịch nhét cục kẹo cao su vào ổ khoá. Chìa vẫn tốt mà không cắm vào được nữa. Giống điều gì trong bài?', 'A prankster pushes chewing gum into a lock. The key is fine but no longer goes in. What in the lesson is this like?'),
            [
              [q('Lọ thuốc có mùi giấm', 'The bottle that smells of vinegar'), q('Ở đó có thứ gì bị nhét vào hay tách ra?', 'Was something pushed in there, or did it come off?')],
              [q('Tinh thể lọc ra từ nước', 'Crystals filtered from water'), q('Có ổ khoá nào ở đó không?', 'Is there any lock in that?')],
              [q('Salicylic acid làm rát bao tử', 'Salicylic acid stinging the stomach'), q('Rát là do nghẽn chỗ, hay do acid?', 'Is the sting from blocking, or from acid?')],
              [q('Mảnh acetyl kẹt lại trong COX, chất nền hết chỗ chui vô', 'The acetyl piece is stuck in COX, and the substrate has no room to enter'), q('Ổ khoá là enzyme, kẹo là mảnh acetyl.', 'The lock is the enzyme, the gum is the acetyl piece.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ổ khoá cạy kẹo ra là xài lại. Enzyme bị aspirin gắn thì hỏng luôn, phải làm cái mới.', 'The picture breaks at one point: you can pick gum out of a lock. An enzyme hit by aspirin is done for; a new one must be made.'),
            { svg: figA2, alt: q('Ổ khoá dính kẹo cao su.', 'A lock with gum in it.') }),
          {
            id: 'c12as-a3', type: 'open', kind: 'explain',
            prompt: q('Ông uống aspirin liều thấp do bác sĩ kê để ngừa cục máu đông. Nghe nói hại bao tử, ông tính tự bỏ. Con nói gì với ông?', 'Grandpa takes low-dose aspirin, prescribed to prevent clots. He has heard it harms the stomach and plans to stop on his own. What do you say?'),
            figure: { svg: figA3, alt: q('Trái tim và viên thuốc.', 'A heart and a tablet.') },
            points: [
              q('Nói ông lo vậy là đúng: aspirin có thể gây loét, chảy máu bao tử.', 'Agree his worry is fair: aspirin can cause ulcers and stomach bleeding.'),
              q('Xin ông đừng tự bỏ: ngưng đột ngột có thể làm dễ bị cục máu đông trở lại.', 'Ask him not to stop alone: a sudden stop can bring the clot risk back.'),
              q('Rủ ông gọi bác sĩ hỏi, dặn đi phân đen hay ói ra máu thì vào viện ngay.', 'Offer to call the doctor, and say black stools or vomiting blood mean hospital at once.')
            ],
            model: q('Ông lo đúng đó ông, aspirin hại bao tử thiệt. Nhưng ông đang uống để máu khỏi vón cục, tự bỏ ngang thì nguy hơn. Mai con với ba gọi bác sĩ hỏi có thêm thuốc che bao tử hay đổi thuốc không. Còn khi nào ông đi phân đen thì ông nói con liền nha.', 'You are right to worry, Grandpa, it can hurt the stomach. But you take it to stop clots, and quitting suddenly is riskier. Tomorrow Dad and I will call the doctor about something to protect your stomach, or a different medicine. And if your stools ever turn black, tell me straight away.'),
            explain: q('Ngược lại, người chưa được bác sĩ kê thì cũng đừng tự uống aspirin mỗi ngày để phòng bệnh tim.', 'The other way round too: nobody should start daily aspirin for the heart unless a doctor has prescribed it.')
          }
        ],
        mission: q('Cùng người lớn dọn tủ thuốc: xem hạn, bỏ riêng thuốc hết hạn hay đổi màu, đổi mùi. Tìm chỗ khô, mát, em nhỏ không với tới, đừng để trong phòng tắm. Hỏi nhà thuốc xem có nhận lại thuốc cũ không.', 'With an adult, sort the medicine box: check dates and set aside anything expired or changed in colour or smell. Find a cool, dry place out of small children’s reach, not the bathroom. Ask a pharmacy if it takes old medicine back.')
      },
      review: {
        cards: [
          { id: 'c12as-r1', front: q('Aspirin là ester của acid nào?', 'Aspirin is an ester made from which acid?'), back: q('Salicylic acid.', 'Salicylic acid.') },
          { id: 'c12as-r2', front: q('Vì sao aspirin cũ có mùi giấm?', 'Why does old aspirin smell of vinegar?'), back: q('Hơi ẩm cắt ester, sinh ra acetic acid.', 'Damp cuts the ester, giving acetic acid.') },
          { id: 'c12as-r3', front: q('Aspirin khoá enzyme nào?', 'Which enzyme does aspirin lock?'), back: q('COX.', 'COX.') },
          { id: 'c12as-r4', front: q('Vì sao aspirin làm máu khó đông?', 'Why does aspirin slow clotting?'), back: q('Tiểu cầu thiếu COX nên khó dính nhau.', 'Without COX, platelets hardly stick.') },
          { id: 'c12as-r5', front: q('Sốt nghi sốt xuất huyết thì tránh thuốc nào?', 'Which drugs to avoid if a fever may be dengue?'), back: q('Aspirin và ibuprofen.', 'Aspirin and ibuprofen.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
