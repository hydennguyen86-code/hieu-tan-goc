/* Lesson: b10-odour — Mùi cơ thể: tuyến mồ hôi và vi khuẩn trên da (Sinh học 10, vi sinh vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-odour/skin-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', AQ = '#7dd3fc', PE = '#fdba74', PU = '#a855f7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function shirt(x, c) { return '<path d="M' + x + ',50 L' + (x + 16) + ',40 Q' + (x + 26) + ',50 ' + (x + 36) + ',40 L' + (x + 52) + ',50 L' + (x + 46) + ',64 L' + (x + 39) + ',61 V90 H' + (x + 13) + ' V61 L' + (x + 6) + ',64 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y, c) { return '<path d="M' + x + ',' + (y - 10) + ' Q' + (x + 9) + ',' + (y + 2) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 9) + ',' + (y + 2) + ' ' + x + ',' + (y - 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function stink(x) { return path('M' + x + ',82 Q' + (x - 8) + ',73 ' + x + ',64 Q' + (x + 8) + ',55 ' + x + ',46 M' + (x + 16) + ',82 Q' + (x + 8) + ',73 ' + (x + 16) + ',64 Q' + (x + 24) + ',55 ' + (x + 16) + ',46', GN, 3.5); }
  function germs(x, y) { return ball(x, y, 6, PU) + ball(x + 13, y + 3, 6, PU) + ball(x + 5, y + 14, 6, PU) + ball(x + 19, y + 15, 6, PU); }
  function skin(x, w) { return rect(x, 66, w, 26, SK, 3); }
  function bottle(x, c) { return rect(x, 52, 28, 40, c, 6) + rect(x + 7, 40, 14, 11, GY, 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shirt(60, '#bfdbfe') + arr(118, 134, 66) + stink(150) + sep(188) + big(294, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figEcc = centred(skin(62, 78) + path('M101,68 V80', AQ, 5) + drop(80, 50, AQ) + drop(101, 48, AQ) + drop(122, 50, AQ), 99);
  var figApo = centred(skin(62, 78) + path('M88,88 Q82,62 92,36', INK, 3.5) + drop(114, 50, PE) + path('M114,68 V80', PE, 6), 99);
  var figBac = centred(skin(62, 78) + germs(74, 44) + germs(108, 44), 99);

  /* learning part 2 */
  var figMol = centred(rect(62, 54, 40, 20, PE, 8) + arr(110, 126, 64) + ball(142, 50, 6, OR) + ball(158, 64, 6, OR) + ball(142, 80, 6, OR), 87);
  var figStaph = centred(ball(82, 54, 9, PU) + ball(99, 54, 9, PU) + ball(91, 69, 9, PU) + ball(108, 69, 9, PU) + ball(99, 84, 9, PU), 105);
  var figGene = centred(path('M66,36 Q96,50 66,64 Q58,78 84,92 M84,36 Q58,50 84,64 Q96,78 66,92', BL, 4), 124);

  /* learning part 3 */
  var figWash = centred(rect(62, 58, 46, 28, '#fbcfe8', 8) + ball(118, 50, 8, '#fff') + ball(134, 62, 6, '#fff') + ball(122, 74, 5, '#fff'), 99);
  var figStick = centred(bottle(72, '#a7f3d0') + ball(86, 38, 8, '#fff'), 114);

  /* questions */
  var figC1 = card(rect(66, 40, 20, 52, PE, 8) + rect(106, 40, 20, 52, PE, 8) + path('M66,30 H86 M106,30 H126', INK, 4) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figC2 = card(ball(80, 64, 19, SK) + ball(74, 60, 2, INK) + ball(86, 60, 2, INK) + ball(128, 64, 19, SK) + ball(122, 60, 2, INK) + ball(134, 60, 2, INK) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP1 = card(rect(68, 54, 34, 38, '#fbcfe8', 6) + rect(78, 40, 14, 12, GY, 2) + path('M110,44 L122,38 M112,52 H126 M110,60 L122,66', PU, 3) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP2 = card(rect(62, 54, 46, 32, '#fecaca', 8) + path('M132,52 V80 M118,66 H146', RD, 6) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP3 = card(shirt(58, '#fde68a') + shirt(118, '#bfdbfe') + sep(188) + big(294, 84, '?', RED, 54), 126);
  var figP4 = card(ball(72, 64, 8, PU) + arr(88, 104, 64) + ball(120, 56, 8, PU) + ball(120, 74, 8, PU) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bottle(78, '#a7f3d0') + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card(rect(70, 34, 36, 60, '#334155', 6) + rect(75, 41, 26, 44, '#fff', 2) + path('M80,52 H96 M80,62 H92 M80,72 H96', RD, 3.5) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M72,48 H104 L100,92 H76 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + stink(124) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(ball(80, 64, 19, SK) + ball(74, 60, 2, INK) + ball(86, 60, 2, INK) + '<path d="M108,42 H162 V66 H130 L118,78 V66 H108 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(182) + big(291, 84, '?', RED, 54), 126);
  var figSummary = centred(skin(62, 78) + germs(74, 44) + germs(108, 44), 99);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-odour',
    version: 1,
    minutes: 45,
    summary: q('Mồ hôi mới ra gần như không mùi. Vi khuẩn trên da ăn chất tiết ở nách rồi thải ra chất nặng mùi. Gene và tuổi dậy thì làm mỗi người mỗi khác.', 'Fresh sweat hardly smells. Skin bacteria eat armpit fluid and give off smelly bits. Genes and puberty make each person different.'),
    terms: [q('tuyến mồ hôi', 'sweat gland'), q('hệ vi sinh vật trên da', 'skin microbiome'), q('tuổi dậy thì', 'puberty'), q('chất bay hơi', 'volatile substance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bác Sĩ Omega', verified: '2026-12-27', title: q('Tại sao lại bị hôi nách?', 'Why do armpits smell? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PMppwBlSArk' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Mùi cơ thể từ đâu ra? (tiếng Anh)', 'What causes body odor?'), url: 'https://www.youtube.com/watch?v=g96z1P3z5yU' }
    ],
    steps: {
      hook: {
        scenario: q('Tan giờ thể dục, Lan nhét áo ướt vào bao, cột kín. Lúc đó áo gần như không mùi. Sáng mai mở bao ra: phải bịt mũi!', 'After sport Lan stuffs a wet shirt into a bag and ties it tight. It hardly smells then. Next morning the bag is opened: noses are held!'),
        prompt: q('Mùi ấy từ đâu ra?', 'Where did the smell come from?'),
        figure: { svg: figHook, alt: q('Chiếc áo và mùi bay lên.', 'A shirt and a rising smell.') },
        options: [
          { text: q('Mồ hôi khô đặc lại', 'Sweat dried and thickened') },
          { text: q('Bao ni lông tiết mùi', 'The plastic bag gives it off') },
          { text: q('Vi khuẩn đã ăn no trong đó', 'Bacteria have been feasting in there') }
        ],
        answer: 2,
        reveal: q('Mồ hôi mới ra gần như không mùi. Trên áo có sẵn vi khuẩn từ da. Trong bao vừa ẩm vừa ấm, chúng sinh sôi cả đêm, ăn chất tiết từ da rồi thải ra những mảnh nhỏ bay hơi. Mũi Lan bắt được chính những mảnh ấy.', 'Fresh sweat hardly smells. The shirt already carried bacteria from the skin. Warm and damp in the bag, they multiplied all night, ate skin fluids and gave off small volatile bits. Those bits are what reached the nose.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-odour/skin-lab',
        tasks: [
          { id: 'b10od-t1', auto: true, text: q('Mở Tuyến nào đang làm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which gland is at work. Get 4 cases right on the first guess.') },
          { id: 'b10od-t2', auto: true, text: q('Mở Mùi sẽ ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What will the smell do. Get 4 cases right on the first guess.') },
          { id: 'b10od-t3', auto: false, text: q('Đọc nhãn ba chai lăn hoặc xịt nách ở nhà hay ngoài tiệm. Chai nào ghi có muối nhôm, chai nào chỉ khử mùi? Kể rồi đánh dấu.', 'Read the labels of three roll-ons or sprays at home or in a shop. Which list an aluminium salt, and which are deodorant only? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Da và khách trọ', 'Skin and its lodgers'), items: [
              { svg: figEcc, alt: q('Mồ hôi nước trên da.', 'Watery sweat on skin.'), text: q('**Tuyến mồ hôi nước** có khắp người, tiết **nước và chút muối** để làm mát. Chất này **gần như không mùi**.', '**Watery sweat glands** cover the body, giving off **water and a little salt** to cool you. It **hardly smells**.') },
              { svg: figApo, alt: q('Tuyến cạnh sợi lông ở nách.', 'A gland beside an armpit hair.'), text: q('**Tuyến mồ hôi dầu** ở **nách, bẹn** chỉ chạy từ **dậy thì**. Chất tiết có **đạm, chất béo**, lúc đầu không mùi.', '**Armpit-type glands** sit in **armpits and groin** and start at **puberty**. Their fluid has **protein and fat**, odourless at first.') },
              { svg: figBac, alt: q('Vi khuẩn trên da.', 'Bacteria on skin.'), text: q('Nách **ấm, ẩm, kín gió** nên rất đông **vi khuẩn**. Phần lớn là **bạn hiền**, còn giúp chặn loài gây bệnh.', 'Armpits are **warm, damp and sheltered**, so **bacteria** crowd in. Most are **friendly** and help keep harmful kinds out.') }
          ] },
          { type: 'check', question: mc('b10od-c1', 'predict',
            q('Lấy chất vừa tiết ra ở nách, chia vào hai ống. Một ống để nguyên, một ống diệt sạch vi khuẩn. Hôm sau ngửi thử thì sao?', 'Take fresh armpit fluid and split it into two tubes. One is left alone, the other has every germ killed. How do they smell next day?'),
            [
              [q('Cả hai nặng mùi như nhau', 'Both smell equally strong'), q('Hai ống khác nhau ở chỗ nào?', 'How do the two tubes differ?')],
              [q('Ống để nguyên có mùi, ống kia gần như không', 'The untouched tube smells, the other hardly does'), q('Thí nghiệm này tách được “chất” ra khỏi “kẻ ăn chất”.', 'This test separates the food from the eater.'), true],
              [q('Cả hai đều thơm', 'Both smell pleasant'), q('Lúc mới tiết nó có mùi gì?', 'What did it smell of at first?')],
              [q('Ống đã diệt vi khuẩn mới nặng mùi, vì vi khuẩn chết đi thì mùi trong người nó thoát ra cùng một lúc', 'The germ-free one reeks, since dying germs let go of all the smell stored inside them at the same moment'), q('Lúc còn sống chúng thải ra gì?', 'What do they give off while alive?')]
            ],
            q('Các nhà khoa học làm đúng kiểu này từ giữa thế kỉ 20 để tìm ra ai gây mùi.', 'Scientists ran tests just like this in the mid-20th century to find out who makes the smell.'),
            { svg: figC1, alt: q('Hai ống nghiệm.', 'Two test tubes.') }) },
          { type: 'chain', title: q('Mùi được làm ra', 'How the smell is made'), items: [
              { svg: figMol, alt: q('Phân tử lớn bị cắt nhỏ.', 'A big molecule cut into bits.'), text: q('**Enzyme** của vi khuẩn cắt phân tử lớn thành **mảnh nhỏ dễ bay hơi**. Vài mảnh chứa **lưu huỳnh**, mũi rất nhạy.', 'Bacterial **enzymes** cut big molecules into **small volatile bits**. Some contain **sulfur**, to which noses are very sensitive.') },
              { svg: figStaph, alt: q('Chùm vi khuẩn hình cầu.', 'A cluster of round bacteria.'), text: q('Một thủ phạm chính là loài **Staphylococcus hominis**. Nó sống lành trên da, mà thải ra chất có mùi như **hành thiu**.', 'A chief culprit is **Staphylococcus hominis**. It lives harmlessly on skin, yet gives off a substance that smells of **stale onions**.') },
              { svg: figGene, alt: q('Đoạn DNA.', 'A stretch of DNA.'), text: q('Gene **ABCC11** quyết định tuyến ở nách tiết nhiều hay ít “thức ăn”. Đa số người **Đông Á** mang bản cho **rất ít mùi**.', 'The gene **ABCC11** sets how much “food” the armpit glands release. Most **East Asians** carry a version giving **very little smell**.') }
          ] },
          { type: 'check', question: mc('b10od-c2', 'explain',
            q('Bạn A tắm mỗi ngày mà vẫn có mùi. Bạn B hai ngày chưa tắm lại ít mùi. Kết luận nào hợp lí nhất?', 'Student A showers daily yet has a smell. Student B has not washed for two days and hardly smells. Which conclusion is fairest?'),
            [
              [q('B ở sạch hơn A', 'B is cleaner than A'), q('Ai mới là người tắm nhiều?', 'Which one showers more?')],
              [q('A nói dối', 'A is lying'), q('Hai người có cùng gene không?', 'Do they share the same genes?')],
              [q('Mùi không cho biết ai ở sạch; hai người tiết ra chất khác nhau', 'Smell does not show who is clean; their bodies make different fluids'), q('Đừng chấm điểm vệ sinh của ai bằng mũi.', 'Never grade anyone’s hygiene by nose.'), true],
              [q('Tắm nhiều làm mùi mạnh lên, vì nước chảy vào lỗ chân lông rồi đọng lại ở đó thành cái ao cho vi khuẩn bơi', 'Showering makes smell stronger, since water runs into the pores and stays there as a pond for germs to swim in'), q('Tắm xong lau khô thì nước còn đọng không?', 'Does water stay after you dry off?')]
            ],
            q('Biết vậy để bớt phán xét, chứ B vẫn nên tắm: da còn bụi, ghét và vi khuẩn khác.', 'That is a reason to judge less, though B should still wash: skin gathers dust, dead cells and other germs.'),
            { svg: figC2, alt: q('Hai bạn học sinh.', 'Two students.') }) },
          { type: 'chain', title: q('Sống dễ chịu', 'Living comfortably'), items: [
              { svg: figWash, alt: q('Cục xà phòng và bọt.', 'Soap and bubbles.'), text: q('**Tắm xà phòng, lau khô, thay áo** mỗi ngày và sau khi tập. Bớt thức ăn, bớt ẩm, bớt vi khuẩn.', '**Soap, dry well, change your shirt** daily and after sport. Less food, less damp, fewer bacteria.') },
              { svg: figStick, alt: q('Chai lăn nách.', 'A roll-on.'), text: q('**Khử mùi** kìm vi khuẩn hoặc che mùi. **Chống mồ hôi** có **muối nhôm**, bịt tạm miệng tuyến cho nách khô.', 'A **deodorant** holds bacteria down or masks smell. An **antiperspirant** has **aluminium salts** that plug glands for a while.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói một loài vi khuẩn chính. Thật ra trên da có hàng trăm loài, và thức ăn, thuốc, bệnh cũng làm đổi mùi.', 'We name one main species. Skin really hosts hundreds, and food, medicines and illness change smell as well.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thức ăn ở đâu, ai ăn, và chỗ đó có ẩm không?', 'Ask: where is the food, who eats it, and is it damp?') },
        keyPoints: [
          { svg: figApo, alt: q('Tuyến ở nách.', 'The armpit gland.'), text: q('Chất tiết ở nách lúc mới ra không mùi.', 'Fresh armpit fluid has no smell.') },
          { svg: figMol, alt: q('Cắt thành mảnh nhỏ.', 'Cut into bits.'), text: q('Vi khuẩn cắt nó ra thành chất nặng mùi.', 'Bacteria cut it into smelly bits.') },
          { svg: figWash, alt: q('Rửa và lau khô.', 'Wash and dry.'), text: q('Sạch, khô, thay áo là cách đơn giản nhất.', 'Clean, dry, fresh shirt: the simplest way.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Con đã biết vi khuẩn sinh sôi rất nhanh khi đủ ấm, ẩm và thức ăn. Nách có đủ cả ba.', 'You know bacteria multiply fast with warmth, damp and food. Armpits offer all three.') },
          { lesson: 'b10-enzyme', note: q('Con đã biết enzyme cắt phân tử lớn thành mảnh nhỏ. Vi khuẩn dùng đúng cách ấy với chất tiết của mình.', 'You know enzymes cut big molecules into small ones. Bacteria do just that with our fluids.') }
        ]
      },
      practice: {
        questions: [
          mc('b10od-p1', 'find-error',
            q('Bạn nói: “Xịt thật nhiều nước hoa là hết mùi.” Nhầm ở đâu?', 'A friend says, “Spray on lots of perfume and the smell is gone.” Where is the slip?'),
            [
              [q('Nước hoa làm mùi mạnh gấp trăm lần, vì vi khuẩn rất thích uống nước hoa và uống xong thì lớn lên thành con khổng lồ', 'Perfume makes it a hundred times worse, because germs love to drink it and then grow into giants'), q('Vi khuẩn có con nào to bằng hạt gạo không?', 'Is any germ on skin as big as a rice grain?')],
              [q('Không nhầm', 'There is no slip'), q('Vài tiếng sau thì ngửi thấy gì?', 'What do you smell hours later?')],
              [q('Phải xịt lên tóc', 'It should go on the hair'), q('Mùi đang phát ra từ đâu?', 'Where is the smell coming from?')],
              [q('Nó chỉ che đi; thứ gây mùi vẫn ở đó và làm tiếp', 'It just covers up; the smell-makers are still there and still working'), q('Hai mùi trộn lại có khi còn khó chịu hơn.', 'Mixed together they can be worse.'), true]
            ],
            q('Trong lớp học đóng cửa, nước hoa nồng còn làm bạn bị suyễn khó thở. Rửa sạch trước, thơm nhẹ sau.', 'In a closed classroom strong perfume can set off a classmate’s asthma. Wash first, light scent after.'),
            { svg: figP1, alt: q('Chai nước hoa.', 'A perfume bottle.') }),
          mc('b10od-p2', 'what-if',
            q('Sợ có mùi, một bạn kì nách năm lần mỗi ngày bằng nước sát khuẩn mạnh. Vài tuần sau thì sao?', 'Afraid of smelling, a student scrubs the armpits five times a day with strong antiseptic. What happens after a few weeks?'),
            [
              [q('Sạch vi khuẩn mãi mãi', 'Free of germs for ever'), q('Da có tiếp xúc với áo, với không khí không?', 'Does skin touch clothes and air?')],
              [q('Tuyến ngừng tiết', 'The glands shut down'), q('Nước sát khuẩn có đi tới hormone không?', 'Does antiseptic reach hormones?')],
              [q('Da khô rát, vi khuẩn lành cũng mất, còn mùi thì vẫn quay lại', 'Sore dry skin, friendly germs lost, and the smell returns anyway'), q('Hàng rào của da bị hỏng thì càng dễ viêm.', 'A damaged skin barrier gets inflamed more easily.'), true],
              [q('Nách trắng sáng và thơm như hoa, vì khi hết vi khuẩn thì da tự tiết ra nước hoa để thay cho mồ hôi', 'Bright, flower-scented armpits, since germ-free skin starts to make its own perfume in place of sweat'), q('Da có tuyến nào làm ra nước hoa không?', 'Has skin any gland for perfume?')]
            ],
            q('Mỗi ngày một hai lần với xà phòng dịu là đủ. Nếu rát, nổi đỏ, ngứa thì ngưng và hỏi bác sĩ da liễu.', 'Once or twice a day with mild soap is enough. If it stings, reddens or itches, stop and ask a skin doctor.'),
            { svg: figP2, alt: q('Chai sát khuẩn mạnh.', 'Strong antiseptic.') }),
          mc('b10od-p3', 'explain',
            q('Cùng một người, cùng buổi tập: áo polyester nặng mùi hơn áo cotton sau một ngày để đó. Vì sao?', 'Same person, same workout: a polyester shirt left for a day smells worse than a cotton one. Why?'),
            [
              [q('Polyester vốn đã hôi', 'Polyester stinks by nature'), q('Áo mới mua có mùi đó không?', 'Does a new shirt smell like that?')],
              [q('Sợi polyester giữ chất béo trên mặt sợi, hợp cho loài gây mùi sống', 'Polyester holds fats on its fibres, which suits the smell-making kinds'), q('Cotton hút nước và chất tiết vào trong sợi.', 'Cotton draws moisture and fluid inside the fibre.'), true],
              [q('Cotton giết vi khuẩn', 'Cotton kills germs'), q('Khăn cotton ẩm để lâu có mùi không?', 'Does a damp cotton towel ever smell?')],
              [q('Vì polyester làm từ dầu mỏ nên khi gặp mồ hôi nó tan ra thành xăng, ta ngửi thấy mùi của cây xăng ở trên áo', 'Because polyester comes from oil, so in sweat it dissolves back into petrol and we smell a filling station on it'), q('Áo có mòn dần sau mỗi buổi tập không?', 'Does the shirt wear away at each session?')]
            ],
            q('Áo tập nên giặt ngay, lộn trái, phơi khô hẳn. Để tới cuối tuần thì mùi bám rất dai.', 'Wash sports shirts at once, inside out, and dry them fully. Leave them to the weekend and the smell clings.'),
            { svg: figP3, alt: q('Hai chiếc áo.', 'Two shirts.') }),
          {
            id: 'b10od-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên một chấm da có 50 con vi khuẩn. Khi ấm và ẩm, cứ 2 giờ chúng tăng gấp đôi. Sau 8 giờ có bao nhiêu con?', 'A dot of skin holds 50 bacteria. When warm and damp they double every 2 hours. How many are there after 8 hours?'),
            figure: { svg: figP4, alt: q('Một con thành hai con.', 'One becomes two.') },
            answer: 800, tolerance: 0, unit: q('con', 'bacteria'),
            commonErrors: [
              { value: 200, feedback: q('Con nhân với số lần tăng. Mỗi lần tăng là một lần gấp đôi.', 'You multiplied by the number of steps. Each step is a doubling.') },
              { value: 400, feedback: q('Con nhân với số giờ. Hãy đếm xem gấp đôi mấy lần.', 'You multiplied by the hours. Count how many doublings.') }
            ],
            wrongFeedback: q('8 giờ có mấy lần gấp đôi?', 'How many doublings fit in 8 hours?'),
            hint: q('50, 100, 200…', '50, 100, 200…'),
            explain: q('Vì vậy thay áo ngay sau giờ thể dục có ích hơn đợi tới tối mới tắm thật kĩ.', 'So changing your shirt right after sport helps more than one thorough wash late that night.')
          },
          {
            id: 'b10od-p5', type: 'order', kind: 'predict',
            prompt: q('Mùi nách hình thành: xếp thứ tự.', 'How armpit smell forms: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tuyến tiết ra chất không mùi', 'The gland makes odourless fluid') },
              { text: q('Vi khuẩn ăn chất ấy', 'Bacteria feed on it') },
              { text: q('Mảnh nhỏ dễ bay được thải ra', 'Small light bits are given off') },
              { text: q('Mũi bắt được mùi', 'A nose picks up the smell') }
            ],
            wrongFeedback: q('Mũi chỉ ngửi được thứ bay tới nó.', 'A nose smells just what drifts to it.'),
            hint: q('Tiết, ăn, thải, ngửi.', 'Make, eat, give off, smell.'),
            explain: q('Chặn được bước nào thì các bước sau cũng yếu đi. Xà phòng chặn hai bước đầu.', 'Block one step and those after it weaken. Soap blocks the first two.')
          },
          mc('b10od-p6', 'compute',
            q('Lớp có 40 bạn, 14 bạn đang dùng lăn nách. Bao nhiêu phần trăm?', 'A class has 40 students; 14 use a roll-on. What percentage is that?'),
            [
              [q('35%', '35%'), q('14 chia 40.', '14 divided by 40.'), true],
              [q('14%', '14%'), q('Đó là số bạn, không phải phần trăm.', 'That is the number of students, not a percentage.')],
              [q('26%', '26%'), q('Con lấy 40 trừ 14.', 'You did 40 − 14.')],
              [q('65%', '65%'), q('Đó là phần các bạn không dùng.', 'That is the share who do not.')]
            ],
            q('Dùng hay không đều bình thường. Có người không cần, có người dùng cho yên tâm.', 'Using one or not are both normal. Some do not need it, some like the reassurance.'),
            { svg: figP6, alt: q('Chai lăn nách.', 'A roll-on bottle.') })
        ]
      },
      apply: {
        intro: q('Nhóm chat chọc ghẹo, ly sữa để quên, và lời thì thầm của bạn thân.', 'A teasing chat, forgotten milk, and a best friend’s whisper.'),
        questions: [
          mc('b10od-a1', 'real-world',
            q('Nhóm chat lớp đang chế ảnh chọc một bạn “có mùi”. Bạn ấy đọc hết mà im lặng. Con làm gì?', 'The class chat is making memes about a classmate who “smells”. They have read it all and say nothing. What do you do?'),
            [
              [q('Không hùa, viết “thôi đủ rồi”, nhắn riêng hỏi thăm, và báo cô nếu còn tiếp', 'Do not join in, write “that’s enough”, message them kindly in private, and tell a teacher if it goes on'), q('Một người lên tiếng là cả nhóm chùn lại.', 'One voice is often enough to slow a crowd.'), true],
              [q('Thả tim cho vui, vì chọc nhiều thì bạn ấy sẽ tự biết mắc cỡ mà về tắm rửa sạch sẽ hơn, coi như giúp bạn', 'Like the posts, since enough teasing will shame them into washing better, so it is really a kind of help'), q('Mùi có phải lúc nào cũng do lười tắm không?', 'Is smell always from not washing?')],
              [q('Im lặng, không phải chuyện mình', 'Stay quiet, not my business'), q('Bạn ấy sẽ hiểu sự im lặng ấy ra sao?', 'How will they read that silence?')],
              [q('Chế lại ảnh đứa đầu trò', 'Make memes of the ringleader'), q('Vậy nhóm chat có bớt độc không?', 'Does that make the chat any kinder?')]
            ],
            q('Muốn góp ý thật lòng thì nói riêng, nhẹ nhàng, một lần. Bị bắt nạt kéo dài: gọi 111.', 'Honest advice goes in private, gently, once. For bullying that goes on, call 111, the child helpline.'),
            { svg: figA1, alt: q('Điện thoại với tin nhắn chọc ghẹo.', 'A phone with teasing messages.') }),
          mc('b10od-a2', 'connect',
            q('Sữa mới khui không chua. Để trên bàn tới tối, sữa chua lè, có mùi lạ. Giống điều gì trong bài?', 'Freshly opened milk is not sour. Left on the table till evening it turns sharp and smells odd. What in the lesson is this like?'),
            [
              [q('Da khô vì kì quá nhiều', 'Skin dry from too much scrubbing'), q('Có ai kì cọ hộp sữa không?', 'Did anyone scrub the milk?')],
              [q('Mồ hôi làm mát người', 'Sweat cooling the body'), q('Sữa có đang làm mát ai không?', 'Is the milk cooling anyone?')],
              [q('Gene khiến người này khác người kia', 'Genes making people differ'), q('Cùng một hộp sữa, sáng với tối khác nhau vì gì?', 'One carton: what changed from morning to evening?')],
              [q('Thứ vô hại bị kẻ tí hon biến thành chất khác', 'Something harmless turned into other stuff by tiny diners'), q('Sữa là chất tiết, độ chua là mùi nách.', 'Milk is the fluid; the sourness is the armpit smell.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sữa hư thì phải đổ. Mùi nách không làm ai bị bệnh.', 'The picture breaks at one point: spoiled milk must be thrown out. Armpit smell makes nobody ill.'),
            { svg: figA2, alt: q('Ly sữa để lâu.', 'Milk left out.') }),
          {
            id: 'b10od-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân kéo con ra góc, nói nhỏ: “Dạo này hình như mình có mùi. Mình mắc cỡ lắm, không dám giơ tay.” Con nói gì?', 'Your best friend pulls you aside and whispers, “I think I smell lately. I’m so embarrassed I won’t raise my hand.” What do you say?'),
            figure: { svg: figA3, alt: q('Bạn thì thầm.', 'A friend whispering.') },
            points: [
              q('Trấn an: đây là chuyện thường ở tuổi dậy thì, không phải bạn ở dơ.', 'Reassure: this is common at puberty; it is not about being dirty.'),
              q('Chỉ một hai việc cụ thể: thay áo sau thể dục, xà phòng, lau khô, lăn nách.', 'Offer one or two concrete steps: a fresh shirt after sport, soap, drying well, a roll-on.'),
              q('Nhắc: nếu mùi đổi lạ, da ngứa hay ra mồ hôi quá nhiều thì đi khám.', 'Add: if the smell turns strange, the skin itches or sweating is heavy, see a doctor.')
            ],
            model: q('Cảm ơn bạn đã tin mình. Tuổi này tuyến ở nách mới bắt đầu làm việc nên nhiều bạn gặp lắm, có gì đâu mà mắc cỡ. Bạn thử đem áo thay sau giờ thể dục, tắm lau khô rồi lăn nách coi. Hai tuần mà không đỡ, hay bị ngứa, thì nhờ mẹ dẫn đi khám da.', 'Thanks for trusting me. At our age the armpit glands have just started up, so many of us meet this. Nothing to be ashamed of. Try a fresh shirt after sport, wash, dry well and use a roll-on. If it is no better in two weeks, or it itches, ask your mum to take you to a skin clinic.'),
            explain: q('Khát nhiều, tiểu nhiều, sụt cân mà hơi thở có mùi trái cây thì không phải chuyện mồ hôi: đi bệnh viện ngay.', 'Great thirst, much urine, weight loss and fruity breath are not about sweat: go to hospital at once.')
          }
        ],
        mission: q('Lấy hai miếng vải cũ lau mồ hôi sau khi chơi. Một miếng phơi nắng cho khô, một miếng cột kín trong bao. Hôm sau lấy tay phẩy cho mùi bay tới, đừng gí mũi vào. Miếng nào nặng mùi, vì sao? Xong thì giặt.', 'After play, wipe off sweat with two old cloths. Dry one in the sun and tie the other in a bag. Next day waft the smell towards you; do not press your nose to it. Which is stronger, and why? Then wash them.')
      },
      review: {
        cards: [
          { id: 'b10od-r1', front: q('Mồ hôi mới ra có mùi không?', 'Does fresh sweat smell?'), back: q('Gần như không.', 'Hardly at all.') },
          { id: 'b10od-r2', front: q('Ai làm ra mùi nách?', 'Who makes armpit smell?'), back: q('Vi khuẩn trên da ăn chất tiết.', 'Skin bacteria that eat the fluid.') },
          { id: 'b10od-r3', front: q('Vì sao tới tuổi dậy thì mới có mùi?', 'Why does it start at puberty?'), back: q('Tuyến ở nách lúc đó mới chạy.', 'The armpit glands start working then.') },
          { id: 'b10od-r4', front: q('Vì sao có người rất ít mùi?', 'Why do some people hardly smell?'), back: q('Gene làm họ tiết ít “thức ăn” cho vi khuẩn.', 'Their genes release little food for bacteria.') },
          { id: 'b10od-r5', front: q('Khử mùi khác chống mồ hôi thế nào?', 'Deodorant or antiperspirant: what differs?'), back: q('Loại sau có muối nhôm làm nách khô.', 'The latter has aluminium salts that keep you dry.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
