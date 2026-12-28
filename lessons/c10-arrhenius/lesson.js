/* Lesson: c10-arrhenius — Phương trình Arrhenius (Chuyên đề Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-arrhenius/hill-lab'].model, D = M.draw;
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
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flat(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="none"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function cold(x) { return flat('M' + (x + 84) + ',102 V90 Q' + (x + 100) + ',98 ' + (x + 124) + ',99 V102 Z', ORANGE) + path('M' + x + ',100 Q' + (x + 14) + ',22 ' + (x + 34) + ',28 Q' + (x + 60) + ',36 ' + (x + 84) + ',90 Q' + (x + 100) + ',98 ' + (x + 124) + ',99', BL, 4) + axes(x); }
  function hot(x) { return flat('M' + (x + 84) + ',102 V70 Q' + (x + 104) + ',92 ' + (x + 126) + ',96 V102 Z', ORANGE) + path('M' + x + ',100 Q' + (x + 20) + ',44 ' + (x + 44) + ',46 Q' + (x + 66) + ',48 ' + (x + 84) + ',70 Q' + (x + 104) + ',92 ' + (x + 126) + ',96', RD, 4) + axes(x); }
  function axes(x) { return path('M' + (x - 4) + ',20 V103 H' + (x + 128), INK, 3) + path('M' + (x + 84) + ',30 V38 M' + (x + 84) + ',44 V52 M' + (x + 84) + ',58 V66', INK, 3); }
  function hump(x, top, c) { return path('M' + x + ',98 H' + (x + 14) + ' Q' + (x + 30) + ',' + (2 * top - 98) + ' ' + (x + 46) + ',98 H' + (x + 60), c, 5); }
  function stick(x, on) { return rect(x - 8, 30, 16, 68, on ? '#86efac' : '#d1fae5', 8) + rect(x - 5, 22, 10, 9, GY, 2); }
  function rays(x) { return path('M' + (x - 26) + ',44 H' + (x - 16) + ' M' + (x - 28) + ',64 H' + (x - 16) + ' M' + (x - 26) + ',84 H' + (x - 16) + ' M' + (x + 16) + ',44 H' + (x + 26) + ' M' + (x + 16) + ',64 H' + (x + 28) + ' M' + (x + 16) + ',84 H' + (x + 26), GN, 4); }
  function thermo(x, h) { return rect(x - 6, 24, 12, 62, '#fff', 6) + path('M' + x + ',90 V' + h, RD, 5) + ball(x, 94, 10, RD); }
  function pill(x, y) { return rect(x - 18, y - 9, 18, 18, '#fca5a5', 3) + rect(x, y - 9, 18, 18, '#fff', 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(stick(84, true) + rays(84) + thermo(136, 40) + sep(164) + stick(196, false) + thermo(236, 78) + sep(264) + big(330, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTail = centred(cold(56), 82);
  var figHot = centred(cold(54) + sep(196) + hot(214), 4);
  var figEq = card(big(196, 76, 'k = A · e^(−E/RT)', BL, 34), 126);

  /* learning part 2 */
  var figTwo = centred(rect(52, 62, 36, 40, '#bfdbfe', 5) + thermo(112, 78) + sep(136) + rect(156, 62, 36, 40, '#fdba74', 5) + thermo(216, 40), 61);
  var figLine = centred(path('M58,20 V102 H170', INK, 4) + path('M66,30 L158,92', RD, 5) + ball(80, 40, 5, '#fff') + ball(112, 61, 5, '#fff') + ball(142, 81, 5, '#fff'), 86);
  var figCat = centred(hump(52, 34, GY) + sep(132) + hump(152, 66, GN), 68);

  /* learning part 3 */
  var figDrug = centred(pill(78, 64) + thermo(122, 38) + sep(146) + rect(166, 38, 52, 52, '#fff', 4) + path('M166,54 H218', RD, 5), 61);
  var figCold = centred(rect(56, 24, 46, 82, '#e0f2fe', 5) + path('M56,52 H102 M94,34 V44 M94,60 V74', INK, 3) + sep(122) + path('M160,38 V90 M137,51 L183,77 M183,51 L137,77', BL, 5), 80);

  /* questions */
  var figC1 = card(path('M52,96 H160', INK, 5) + ball(70, 82, 9, BL) + arr(88, 116, 82, INK) + ball(138, 82, 9, ORANGE) + sep(182) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(thermo(72, 66) + thermo(112, 40) + sep(140) + rect(158, 34, 50, 62, '#e2e8f0', 6) + rect(166, 42, 34, 14, '#bbf7d0', 2) + path('M170,68 H176 M182,68 H188 M194,68 H198 M170,82 H176 M182,82 H188 M194,82 H198', INK, 5) + sep(228) + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(hump(54, 40, INK) + sep(132) + thermo(158, 78) + sep(186) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(path('M56,20 V102 H176', INK, 3) + path('M104,100 V32', BL, 9) + path('M146,28 V38 M146,46 V56 M146,64 V74 M146,82 V92', INK, 3) + sep(196) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(flat('M58,74 Q90,46 128,66 L134,80 H66 Z', '#a16207') + ball(136, 72, 10, '#a16207') + path('M142,64 L166,40 M140,62 L154,34 M74,80 L60,100 M96,80 L88,100 M116,80 L122,100', INK, 4) + sep(188) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(hump(54, 40, INK) + ball(60, 82, 7, BL) + ball(112, 82, 7, ORANGE) + sep(136) + big(320, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pill(78, 64) + sep(116) + thermo(142, 40) + sep(168) + rect(186, 38, 52, 52, '#fff', 4) + path('M186,54 H238', RD, 5) + sep(258) + big(330, 84, '?', RED, 54), 126);
  var figA1 = card(pill(78, 64) + sep(116) + ball(170, 64, 17, '#fde047') + path('M170,28 V36 M170,92 V100 M134,64 H142 M198,64 H206 M145,39 L150,44 M195,39 L190,44 M145,89 L150,84 M195,89 L190,84', ORANGE, 4) + sep(224) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(path('M66,104 V44 M126,104 V44 M66,54 H126', INK, 5) + ball(96, 24, 8, '#fcd9b6') + path('M88,34 L104,40 M104,40 L118,34 M104,40 L112,46', INK, 4) + sep(150) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(rect(52, 22, 56, 84, '#e0f2fe', 5) + path('M52,50 H108', INK, 3) + rect(66, 58, 12, 40, '#86efac', 6) + sep(128) + big(320, 84, '?', RED, 54), 126);
  var figSummary = centred(cold(54) + sep(196) + hot(214), 4);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-arrhenius',
    version: 1,
    minutes: 45,
    summary: q('Nóng thêm một chút, số hạt vượt đồi tăng vọt. Phương trình Arrhenius k = A·e^(−Eₐ/RT) tính được điều đó.', 'A little more heat and far more particles clear the hill. The Arrhenius equation k = A·e^(−Eₐ/RT) puts a number on it.'),
    terms: [q('phương trình Arrhenius', 'Arrhenius equation'), q('hằng số tốc độ', 'rate constant'), q('năng lượng hoạt hoá', 'activation energy'), q('thang kelvin', 'kelvin scale')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TRẠNG THÁI CÂN BẰNG', verified: '2026-12-27', title: q('Chuyên đề Hoá 10: Phương trình Arrhenius', 'Grade 10 special topic: the Arrhenius equation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KdO4k0XBIj4' },
      { kind: 'video', lang: 'en', source: 'Chemistry Student', verified: '2026-12-27', title: q('Phương trình Arrhenius là gì? (tiếng Anh)', 'What is the Arrhenius equation?'), url: 'https://www.youtube.com/watch?v=4VfJ0LJ79co' }
    ],
    steps: {
      hook: {
        scenario: q('Con có hai que phát sáng y hệt nhau. Que ngâm nước ấm sáng rực nhưng mau tàn. Que để ngăn đá mờ mờ mà hôm sau vẫn còn sáng. Tính từ độ không tuyệt đối, nước ấm chỉ nóng hơn ngăn đá chừng một phần tư.', 'You have two identical glow sticks. The one in warm water shines brightly but soon dies. The one in the freezer is dim yet still glows next day. Counted from absolute zero, warm water is just a quarter hotter than the freezer.'),
        prompt: q('Sao chênh nhau nhiều vậy?', 'Why such a big difference?'),
        figure: { svg: figHook, alt: q('Que sáng rực ở chỗ ấm, que mờ ở chỗ lạnh.', 'A bright stick in the warm, a dim one in the cold.') },
        options: [
          { text: q('Nước ngấm vào làm que sáng hơn', 'Water seeps in and brightens it') },
          { text: q('Ngăn đá hút bớt ánh sáng', 'The freezer soaks up the light') },
          { text: q('Số hạt đủ sức phản ứng tăng vọt', 'Far more particles can react') }
        ],
        answer: 2,
        reveal: q('Trong que, các hạt phải vượt một ngọn đồi năng lượng mới phản ứng và phát sáng. Chỉ nhóm hạt khoẻ nhất vượt nổi. Nóng lên một chút thì mức trung bình nhích nhẹ, nhưng nhóm khoẻ nhất đông lên gấp nhiều lần. Vì thế ánh sáng mạnh hẳn, và chất cũng mau hết.', 'Inside, particles must clear an energy hill before they react and glow. Just the strongest make it. With a little warmth the average edges up, but the strongest group grows many times over. So the light is far brighter, and the stuff runs out sooner.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-arrhenius/hill-lab',
        tasks: [
          { id: 'c10ar-t1', auto: true, text: q('Mở Hằng số k ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What of the constant k. Get 4 cases right on the first guess.') },
          { id: 'c10ar-t2', auto: true, text: q('Mở Ai nhạy nóng hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which feels heat more. Get 4 cases right on the first guess.') },
          { id: 'c10ar-t3', auto: false, text: q('Thả một viên sủi vào li nước nguội, một viên vào li nước ấm, có người lớn bên cạnh. Bấm giờ xem mỗi li mất bao lâu. Làm xong thì đánh dấu.', 'With an adult, drop one fizzy tablet in cool water and one in warm water. Time how long each takes. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bao nhiêu hạt vượt đồi', 'How many clear the hill'), items: [
              { svg: figTail, alt: q('Đường cong năng lượng, phần đuôi cam ở bên phải vạch.', 'An energy curve with an orange tail past the line.'), text: q('Các hạt có năng lượng **khác nhau**. Chỉ phần **đuôi cam**, bên phải vạch **Eₐ**, mới phản ứng được.', 'Particles have **different** energies. Just the **orange tail**, past the **Eₐ** line, can react.') },
              { svg: figHot, alt: q('Lạnh: đuôi nhỏ. Nóng: đuôi lớn hơn nhiều.', 'Cold: a small tail. Hot: a much larger one.'), text: q('**Nóng hơn**, đường cong bè ra. Mức trung bình chỉ nhích nhẹ, mà **phần đuôi lớn lên nhiều lần**.', '**Hotter**, the curve spreads out. The average edges up, yet the **tail grows many times over**.') },
              { svg: figEq, alt: q('Công thức Arrhenius.', 'The Arrhenius formula.'), text: q('**Phương trình Arrhenius**: phần **e mũ** là tỉ lệ hạt đủ sức. **A** tính số va chạm đúng hướng.', 'In the **Arrhenius equation** the **e** part is the share with enough energy. **A** counts well-aimed collisions.') }
          ] },
          { type: 'check', question: mc('c10ar-c1', 'what-if',
            q('Có những phản ứng mà Eₐ bằng 0: hạt cứ gặp nhau đúng hướng là dính lại. Đun nóng có làm nó nhanh lên nhiều không?', 'In some reactions Eₐ is 0: particles join whenever they meet the right way round. Would heating speed them up a lot?'),
            [
              [q('Có, nhanh gấp rất nhiều lần như mọi phản ứng khác', 'Yes, many times faster, just like any other reaction'), q('Nóng lên giúp hạt vượt cái gì? Ở đây có cái đó không?', 'What does heat help particles to clear? Is it there?')],
              [q('Hầu như không, vì hạt nào cũng đủ sức sẵn rồi', 'Hardly, as all of them have enough energy already'), q('Số mũ bằng 0 nên phần e luôn bằng 1.', 'The exponent is 0, so that part is always 1.'), true],
              [q('Không, nó sẽ đứng yên vì không có đồi', 'No, it would stop, as there is no hill'), q('Không có vật cản thì dễ đi hay khó đi hơn?', 'With nothing in the way, is it easier or harder?')],
              [q('Nó sẽ tự chạy ngược lại', 'It would run backward'), q('Đun nóng có làm sản phẩm tách ra ngay không?', 'Would warming split the product at once?')]
            ],
            q('Hai nguyên tử chlorine gặp nhau là thí dụ gần như vậy. Ngược lại, đa số phản ứng quanh ta có đồi khá cao nên rất nhạy với nóng lạnh.', 'Two chlorine atoms meeting come close to this. Most reactions around us have fairly high hills, so they respond strongly to heat and cold.'),
            { svg: figC1, alt: q('Hai hạt đi trên đường bằng, không có đồi.', 'Two particles on flat ground with no hill.') }) },
          { type: 'chain', title: q('Đo chiều cao ngọn đồi', 'Measuring the hill'), items: [
              { svg: figTwo, alt: q('Cùng một phản ứng ở hai nhiệt độ.', 'One reaction at two temperatures.'), text: q('Đo k ở **hai nhiệt độ** là tính ra Eₐ. Công thức dùng **T theo kelvin**: lấy độ C cộng **273**.', 'Measure k at **two temperatures** and you can find Eₐ. Use **T in kelvin**: Celsius plus **273**.') },
              { svg: figLine, alt: q('Các điểm nằm trên một đường dốc xuống.', 'Points along a line sloping down.'), text: q('Vẽ **ln k** theo **1/T** được **đường thẳng**. Dốc càng đứng thì Eₐ càng **lớn**.', 'Plot **ln k** against **1/T** and you get a **straight line**. The steeper it is, the **larger** Eₐ is.') },
              { svg: figCat, alt: q('Đồi cao và đồi thấp có xúc tác.', 'A high hill, and a low one with a catalyst.'), text: q('Eₐ nằm trên **số mũ**. Chất xúc tác hạ đồi một chút, k có thể tăng **hàng nghìn lần**.', 'Eₐ sits in the **exponent**. A catalyst lowers the hill a little and k may rise **thousands of times**.') }
          ] },
          { type: 'check', question: mc('c10ar-c2', 'predict',
            q('Bạn tính k ở 20 °C và 40 °C, rồi thay thẳng số 20 và 40 vào chỗ T trong công thức. Kết quả sẽ ra sao?', 'A friend finds k at 20 °C and 40 °C by putting 20 and 40 straight into T in the formula. What comes out?'),
            [
              [q('Vẫn đúng, vì độ C hay kelvin cũng là nhiệt độ', 'Still right, as both are just temperature'), q('Ở 0 °C, công thức sẽ phải chia cho số nào?', 'At 0 °C, what would you have to divide by?')],
              [q('Chỉ lệch một chút, làm tròn là xong', 'Just slightly off; rounding will fix it'), q('40 °C có nóng gấp đôi 20 °C không?', 'Is 40 °C twice as hot as 20 °C?')],
              [q('Sai rất xa, vì T phải tính bằng kelvin', 'Far off, because T has to be in kelvin'), q('Từ 293 K lên 313 K chỉ thêm một chút, không hề gấp đôi.', 'From 293 K to 313 K is a small step, not a doubling.'), true],
              [q('Ra số âm, nên phản ứng chạy ngược', 'It comes out negative, so the reaction reverses'), q('e mũ một số âm thì ra số âm hay số dương nhỏ?', 'Is e to a negative power negative, or small and positive?')]
            ],
            q('Kelvin đếm từ độ lạnh tận cùng, nên T gấp đôi thì năng lượng chuyển động cũng gấp đôi. Độ C chọn mốc 0 ở nước đá, không có ý nghĩa ấy.', 'Kelvin counts from the coldest cold, so doubling T doubles the energy of motion. Celsius puts 0 at melting ice, which means nothing of the kind.'),
            { svg: figC2, alt: q('Hai nhiệt kế và cái máy tính.', 'Two thermometers and a calculator.') }) },
          { type: 'chain', title: q('Dùng ở đâu', 'Where it is used'), items: [
              { svg: figDrug, alt: q('Thuốc để chỗ nóng và tờ lịch.', 'Medicine kept hot, and a calendar.'), text: q('Nhà máy để **thuốc** ở chỗ **nóng** vài tháng, rồi tính ra nó bền bao lâu ở **chỗ mát**.', 'Makers keep **medicine** somewhere **hot** for months, then work out how long it lasts in the **cool**.') },
              { svg: figCold, alt: q('Tủ lạnh và bông tuyết.', 'A fridge and a snowflake.'), text: q('**Vaccine**, máu và thức ăn phải giữ **lạnh**: phản ứng hỏng gần như **đứng lại**.', '**Vaccines**, blood and food are kept **cold**, so the spoiling reactions nearly **stop**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi A và Eₐ không đổi theo nhiệt độ. Enzyme thì khác: nóng quá nó hỏng và phản ứng chậm lại.', 'Here A and Eₐ stay fixed as it warms. Enzymes differ: too much heat ruins them and the reaction slows.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đồi cao bao nhiêu, và bao nhiêu phần hạt đủ sức vượt qua?', 'Ask: how high is the hill, and what share of particles can clear it?') },
        keyPoints: [
          { svg: figHot, alt: q('Nóng một chút, đuôi lớn lên nhiều.', 'A bit hotter, a far bigger tail.'), text: q('Trung bình thì chỉ nhích nhẹ.', 'The average barely moves.') },
          { svg: figEq, alt: q('T luôn tính bằng kelvin.', 'T is always in kelvin.'), text: q('Độ C cộng 273.', 'Celsius plus 273.') },
          { svg: figLine, alt: q('Đường ln k theo 1/T cho biết Eₐ.', 'The ln k line reveals Eₐ.'), text: q('Càng dốc, đồi càng cao.', 'Steeper means a higher hill.') }
        ],
        links: [
          { lesson: 'c10-rate', note: q('Bài ấy: nóng thêm 10 °C, tốc độ gấp 2 tới 4 lần. Bài này cho biết vì sao có phản ứng gấp 2, có phản ứng gấp 4: đồi cao thấp khác nhau.', 'That lesson: 10 °C more makes it 2 to 4 times faster. This one shows why some double and some go up 4 times: their hills differ.') },
          { lesson: 'c10-enthalpy', note: q('ΔH là chênh lệch giữa điểm đầu và điểm cuối. Eₐ là đỉnh đồi ở giữa. Một phản ứng toả nhiều nhiệt vẫn có thể chạy rất chậm.', 'ΔH is the gap between start and finish. Eₐ is the hilltop in between. A reaction that gives off much heat can still be very slow.') }
        ]
      },
      practice: {
        questions: [
          mc('c10ar-p1', 'find-error',
            q('Một bạn viết: “Trời lạnh làm ngọn đồi Eₐ cao lên, nên phản ứng chậm lại.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Cold makes the Eₐ hill higher, so the reaction slows down.” Where is the slip?'),
            [
              [q('Trời lạnh thì phản ứng phải nhanh lên', 'Cold should make a reaction faster'), q('Thức ăn để tủ lạnh hỏng nhanh hay chậm?', 'Does food in the fridge spoil faster or slower?')],
              [q('Trời lạnh làm ngọn đồi thấp xuống', 'Cold makes the hill lower'), q('Đồi do thứ gì quyết định: chất phản ứng hay thời tiết?', 'What sets the hill: the substances or the weather?')],
              [q('Phản ứng nào cũng không có đồi', 'No reaction has a hill at all'), q('Vậy vì sao củi phải châm lửa mới cháy?', 'Then why must wood be lit before it burns?')],
              [q('Đồi vẫn cao như cũ, chỉ ít hạt đủ sức hơn', 'The hill is the same; fewer have the energy'), q('Đồi thuộc về phản ứng, còn sức của hạt thì theo nhiệt độ.', 'The hill belongs to the reaction; energy follows temperature.'), true]
            ],
            q('Muốn hạ ngọn đồi thì phải cho phản ứng một lối đi khác, tức là dùng chất xúc tác. Nóng lạnh không làm được việc đó.', 'To lower the hill you must give the reaction another path, which means a catalyst. Heating or cooling cannot do that.'),
            { svg: figP1, alt: q('Ngọn đồi và nhiệt kế.', 'A hill and a thermometer.') }),
          mc('c10ar-p2', 'what-if',
            q('Nếu mọi hạt đều có năng lượng bằng nhau, đúng bằng mức trung bình, thì các phản ứng quanh ta sẽ thế nào?', 'What if every particle had the same energy, exactly the average? What would happen to reactions around us?'),
            [
              [q('Chạy nhanh hơn nhiều, vì hạt nào cũng như nhau', 'Run much faster, as all particles are alike'), q('Mức trung bình có cao hơn đồi Eₐ không?', 'Is the average above the Eₐ hill?')],
              [q('Vẫn y như bây giờ, vì trung bình không đổi', 'Stay as they are, since the average is the same'), q('Bây giờ những hạt nào đang vượt được đồi?', 'Which particles clear the hill now?')],
              [q('Đa số đứng im cho tới khi đủ nóng', 'Mostly stand still until it is hot enough'), q('Không còn nhóm hạt thật khoẻ thì chẳng ai qua được đồi.', 'With no very strong ones left, none gets over.'), true],
              [q('Chạy nhanh lúc lạnh, chậm lúc nóng', 'Run fast when cold and slow when hot'), q('Hạt có khoẻ hơn khi bị lạnh không?', 'Do particles get stronger in the cold?')]
            ],
            q('Khi đó đồ vật sẽ không cũ đi từ từ, nhưng nóng tới một mức thì tất cả phản ứng cùng lúc. May là năng lượng các hạt chia không đều.', 'Things would then never age slowly, yet at one certain heat all would react at once. Luckily energy is shared out unevenly.'),
            { svg: figP2, alt: q('Mọi hạt dồn vào một mức, dưới vạch Eₐ.', 'All particles at one level, below the Eₐ line.') }),
          mc('c10ar-p3', 'explain',
            q('Đêm nóng dế gáy dồn dập, đêm lạnh dế gáy thưa hẳn. Vì sao?', 'On hot nights crickets chirp fast; on cold nights they chirp slowly. Why?'),
            [
              [q('Vì trời lạnh thì không khí đặc lại, không cho tiếng dế truyền đi', 'Because cold air is so thick that chirps cannot travel'), q('Đêm lạnh con còn nghe tiếng xe từ xa không?', 'Can you still hear distant traffic on a cold night?')],
              [q('Thân dế nóng lạnh theo trời, phản ứng trong cơ cũng theo', 'Its body follows the air, and so do the reactions in its muscles'), q('Cơ co nhanh hay chậm là nhờ các phản ứng hoá học.', 'How fast muscles work depends on chemical reactions.'), true],
              [q('Vì đêm nóng dế khát nước nên gáy to lên để tìm bạn đi uống', 'Because thirsty crickets call for friends on hot nights'), q('Nhịp gáy đều theo nhiệt độ hay theo cơn khát?', 'Does the beat follow temperature or thirst?')],
              [q('Vì đêm lạnh dế đi ngủ sớm hơn hẳn so với những đêm nóng', 'Because crickets go to bed much earlier on cold nights'), q('Lúc nó còn đang gáy, nhịp có chậm hơn không?', 'While it is still chirping, is the beat slower?')]
            ],
            q('Người ta đếm số tiếng gáy để ước lượng nhiệt độ ngoài trời. Người và chim giữ thân nhiệt đều nên không bị chậm lại như vậy.', 'People count chirps to estimate the temperature outside. Humans and birds keep a steady body heat, so they do not slow down like that.'),
            { svg: figP3, alt: q('Con dế.', 'A cricket.') }),
          {
            id: 'c10ar-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở 300 K, cứ 1 tỉ va chạm có 2 cú vượt đồi. Ở 320 K có 7 cú. Mỗi giây có 90 tỉ va chạm. Nóng lên thì mỗi giây thêm bao nhiêu cú vượt đồi?', 'At 300 K, 2 in every 1 billion collisions clear the hill. At 320 K, 7 do. There are 90 billion collisions a second. How many more clear it each second when hot?'),
            figure: { svg: figP4, alt: q('Hạt bên trái và hạt đã qua đồi.', 'A particle before the hill and one past it.') },
            answer: 450, tolerance: 0, unit: q('cú', 'collisions'),
            commonErrors: [
              { value: 630, feedback: q('Đó là tổng số cú khi nóng. Đề hỏi thêm bao nhiêu?', 'That is the total when hot. How many more is asked.') },
              { value: 180, feedback: q('Đó là số cú lúc còn mát.', 'That is the number while cool.') }
            ],
            wrongFeedback: q('Tính số cú mỗi giây ở từng nhiệt độ, rồi so.', 'Work out each temperature, then compare.'),
            hint: q('Mỗi tỉ va chạm thêm 7 − 2 cú.', 'Each billion gains 7 − 2.'),
            explain: q('Mỗi tỉ va chạm thêm 7 − 2 = 5 cú, nên 90 tỉ thêm 90 × 5 = 450 cú. T chỉ tăng chừng 7%, mà số cú vượt đồi gấp 3,5 lần.', 'Each billion gains 7 − 2 = 5, so 90 billion gain 90 × 5 = 450. T rose by just 7% or so, yet successes rose 3.5 times.')
          },
          {
            id: 'c10ar-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn đo Eₐ của một phản ứng, người ta làm theo thứ tự nào?', 'In what order do you measure the Eₐ of a reaction?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cho phản ứng chạy ở vài nhiệt độ khác nhau', 'Run the reaction at several temperatures') },
              { text: q('Từ số đo, tính k ở mỗi nhiệt độ', 'From the data, find k at each one') },
              { text: q('Chấm các điểm ln k theo 1/T', 'Plot ln k against 1/T') },
              { text: q('Đo độ dốc của đường thẳng rồi tính Eₐ', 'Take the slope of the line and work out Eₐ') }
            ],
            wrongFeedback: q('Muốn vẽ được điểm thì trước đó phải có số nào?', 'What numbers must you have before you can plot?'),
            hint: q('Chạy, tính k, vẽ, đo dốc.', 'Run, find k, plot, take the slope.'),
            explain: q('Nếu các điểm không nằm trên một đường thẳng thì có thể phản ứng đã đổi lối đi khi nóng lên.', 'If the points do not lie on a line, the reaction may be switching to another path as it warms.')
          },
          mc('c10ar-p6', 'compute',
            q('Trong tủ 40 °C, một loại thuốc hỏng nhanh gấp 4 lần ở 25 °C. Để trong tủ ấy 6 tháng, thuốc vẫn đạt. Vậy ở 25 °C, đoán thuốc để được ít nhất bao lâu?', 'In a 40 °C cabinet a medicine breaks down 4 times as fast as at 25 °C. It still passes after 6 months there. How long should it last at 25 °C, at least?'),
            [
              [q('24 tháng', '24 months'), q('6 × 4 = 24 (tháng).', '6 × 4 = 24 (months).'), true],
              [q('10 tháng', '10 months'), q('Con cộng 6 với 4. Nhanh gấp mấy lần thì phải làm phép gì?', 'You added 6 and 4. What do you do with times as fast?')],
              [q('1,5 tháng', '1.5 months'), q('Ở chỗ mát thuốc bền hơn hay mau hỏng hơn?', 'Does it last longer or shorter where it is cool?')],
              [q('6 tháng', '6 months'), q('Hai nhiệt độ khác nhau mà hỏng nhanh như nhau sao?', 'Would it break down alike at two temperatures?')]
            ],
            q('Đây mới là đoán. Nhà sản xuất vẫn phải để thuốc ở nhiệt độ thường đủ thời gian thật để chắc chắn.', 'This is just an estimate. Makers must still keep the medicine at normal temperature for the full real time to be sure.'),
            { svg: figP6, alt: q('Viên thuốc, nhiệt kế và tờ lịch.', 'A pill, a thermometer and a calendar.') })
        ]
      },
      apply: {
        intro: q('Hộp thuốc bỏ quên trong xe, buổi tập nhảy cao, và que sáng của em.', 'Medicine left in a car, high jump practice, and a little brother’s glow stick.'),
        questions: [
          mc('c10ar-a1', 'real-world',
            q('Mẹ để quên hộp thuốc trên xe hơi đậu ngoài nắng cả tuần. Vỏ hộp ghi “dưới 30 °C”, hạn dùng còn một năm. Con khuyên mẹ thế nào?', 'Mum left a box of medicine in a car parked in the sun all week. The box says “below 30 °C” and has a year left. What do you advise?'),
            [
              [q('Khoan uống, mang hộp tới hỏi dược sĩ', 'Hold off, and take the box to a pharmacist'), q('Hạn trên hộp chỉ đúng khi thuốc được giữ mát.', 'The date is right as long as it is kept cool.'), true],
              [q('Cứ uống, hạn còn một năm lận mà', 'Take it, there is a whole year left'), q('Hạn ấy tính cho thuốc để ở nhiệt độ nào?', 'At what temperature was that date worked out?')],
              [q('Uống gấp đôi để bù phần đã hỏng vì nóng', 'Take double to make up for what the heat has spoiled'), q('Con có biết phần hỏng biến thành chất gì không?', 'Do you know what the spoiled part has turned into?')],
              [q('Bỏ tủ đá một đêm cho thuốc phục hồi rồi uống như thường', 'Freeze it overnight so it recovers, then take it'), q('Lạnh có làm phản ứng chạy ngược lại không?', 'Does cold make the reaction run backward?')]
            ],
            q('Xe đậu ngoài nắng có thể nóng hơn 50 °C. Insulin, thuốc xịt hen và thuốc tim càng phải giữ đúng nhiệt độ ghi trên hộp. Không tự tăng liều hay bỏ liều.', 'A car in the sun can go above 50 °C. Insulin, asthma sprays and heart medicines especially must be kept as the box says. Never raise or skip a dose on your own.'),
            { svg: figA1, alt: q('Viên thuốc và Mặt Trời.', 'A pill and the Sun.') }),
          mc('c10ar-a2', 'connect',
            q('Xà đặt cao, cả lớp chỉ hai bạn nhảy qua. Tập một tháng, ai cũng khá lên một chút, thế mà có tới bảy bạn qua xà. Giống ý nào?', 'The bar is so high that two in the class clear it. After a month of practice all improve a little, yet now seven clear it. Which idea is that like?'),
            [
              [q('Có xúc tác nên đồi thấp đi', 'A catalyst lowers the hill'), q('Cái xà có được hạ xuống không?', 'Was the bar lowered?')],
              [q('Pha loãng nên ít va chạm hơn', 'Diluting means fewer collisions'), q('Lớp có bớt người đi không?', 'Did the class get smaller?')],
              [q('Eₐ bằng 0 nên ai cũng qua', 'Eₐ is 0, so all get over'), q('Có phải cả lớp đều qua xà không?', 'Did the whole class clear it?')],
              [q('Nóng hơn, số hạt đủ sức tăng vọt', 'Warmer, and many more can make it'), q('Trung bình nhích nhẹ, nhóm giỏi nhất đông lên nhiều.', 'The average edges up; the top group swells.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sức nhảy của mỗi bạn khá ổn định. Còn hạt thì va nhau liên tục, lúc khoẻ lúc yếu.', 'The picture breaks at one point: each child’s jump is fairly steady. Particles keep bumping, strong one moment and weak the next.'),
            { svg: figA2, alt: q('Bạn nhảy qua xà cao.', 'A child jumping over a high bar.') }),
          {
            id: 'c10ar-a3', type: 'open', kind: 'explain',
            prompt: q('Em nói: “Bỏ que sáng vào ngăn đá thì nó sáng được lâu hơn, vậy là cái lạnh cho nó thêm ánh sáng.” Con giải thích sao?', 'Your little brother says: “In the freezer a glow stick lasts longer, so the cold gives it more light.” How do you explain it?'),
            figure: { svg: figA3, alt: q('Que sáng nằm trong ngăn đá.', 'A glow stick in a freezer.') },
            points: [
              q('Lạnh làm phản ứng chậm lại.', 'Cold slows the reaction.'),
              q('Mỗi giây ít ánh sáng hơn nên que mờ.', 'Less light each second, so it is dim.'),
              q('Lượng chất trong que vẫn vậy, không thêm gì.', 'The stick holds the same stuff; nothing is added.')
            ],
            model: q('Lạnh không cho thêm gì cả. Trong que có sẵn một lượng chất nhất định. Lạnh làm phản ứng chậm lại nên mỗi giây ít ánh sáng hơn, que mờ đi, nhưng chất lâu hết hơn. Giống ăn hộp kẹo từ từ thì để dành được nhiều ngày.', 'Cold adds nothing. The stick holds a fixed amount of chemicals. Cold slows the reaction, so there is less light each second and the stick is dim, but the stuff lasts longer. It is like making a box of sweets last by eating slowly.'),
            explain: q('Đừng cắt que ra xem bên trong. Chất bên trong làm rát da và mắt; lỡ dính thì rửa nhiều nước.', 'Do not cut a glow stick open to look. The liquid stings skin and eyes; if it gets on you, rinse with plenty of water.')
          }
        ],
        mission: q('Mở tủ thuốc cùng người lớn, đọc nhiệt độ bảo quản ghi trên ba hộp. Hộp nào đang để chỗ quá nóng, như gần bếp hay cửa sổ có nắng? Dời nó tới chỗ mát, rồi giải thích lí do cho cả nhà.', 'With an adult, open the medicine cupboard and read the storage temperature on three boxes. Is any kept too hot, near the stove or a sunny window? Move it somewhere cool and explain why to your family.')
      },
      review: {
        cards: [
          { id: 'c10ar-r1', front: q('Phần đuôi của đường cong năng lượng cho biết gì?', 'What does the tail of the energy curve show?'), back: q('Bao nhiêu phần hạt đủ sức vượt Eₐ.', 'What share of particles can clear Eₐ.') },
          { id: 'c10ar-r2', front: q('Vì sao nóng lên chút ít mà tốc độ tăng nhiều?', 'Why does a little heat speed things up so much?'), back: q('Phần đuôi lớn lên gấp nhiều lần.', 'The tail grows many times over.') },
          { id: 'c10ar-r3', front: q('T trong phương trình tính bằng đơn vị gì?', 'What unit is T in the equation?'), back: q('Kelvin, bằng độ C cộng 273.', 'Kelvin: Celsius plus 273.') },
          { id: 'c10ar-r4', front: q('Phản ứng nào nhạy với nhiệt độ hơn?', 'Which reactions respond more to temperature?'), back: q('Phản ứng có Eₐ lớn.', 'Those with a large Eₐ.') },
          { id: 'c10ar-r5', front: q('Muốn biết Eₐ thì vẽ đồ thị gì?', 'Which graph gives Eₐ?'), back: q('ln k theo 1/T, rồi lấy độ dốc.', 'ln k against 1/T, then the slope.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
