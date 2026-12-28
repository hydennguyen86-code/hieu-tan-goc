/* Lesson: b12-human-ecology — Sinh thái nhân văn (Chuyên đề Sinh học 12). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-human-ecology/city-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function block(x, h) { return rect(x - 13, 100 - h, 26, h, '#cbd5e1', 2) + path('M' + (x - 5) + ',' + (112 - h) + ' V' + (118 - h) + ' M' + (x + 5) + ',' + (112 - h) + ' V' + (118 - h) + ' M' + (x - 5) + ',' + (126 - h) + ' V' + (132 - h) + ' M' + (x + 5) + ',' + (126 - h) + ' V' + (132 - h), INK, 3); }
  function tree(x) { return path('M' + x + ',100 V76', '#92400e', 6) + ball(x, 60, 18, '#4ade80'); }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 16 * k) + ' Q' + (x + 13 * k) + ',' + (y + 2 * k) + ' ' + (x + 8 * k) + ',' + (y + 11 * k) + ' Q' + x + ',' + (y + 19 * k) + ' ' + (x - 8 * k) + ',' + (y + 11 * k) + ' Q' + (x - 13 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y - 16 * k) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>'; }
  function wave(x, c) { return path('M' + x + ',58 Q' + (x - 7) + ',50 ' + x + ',42 Q' + (x + 7) + ',34 ' + x + ',26', c, 4); }
  function man(x) { return ball(x, 42, 10, '#fcd9b6') + path('M' + x + ',53 V78 M' + (x - 13) + ',64 H' + (x + 13) + ' M' + x + ',78 L' + (x - 10) + ',98 M' + x + ',78 L' + (x + 10) + ',98', INK, 5); }
  function rain(x) { return path('M' + x + ',34 L' + (x - 5) + ',48 M' + (x + 16) + ',34 L' + (x + 11) + ',48 M' + (x + 32) + ',34 L' + (x + 27) + ',48', BL, 4); }
  function moon(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 16) + ' Q' + (x - 18) + ',' + (y - 12) + ' ' + (x - 14) + ',' + (y + 6) + ' Q' + (x - 6) + ',' + (y + 20) + ' ' + (x + 12) + ',' + (y + 10) + ' Q' + (x - 6) + ',' + (y + 4) + ' ' + (x + 6) + ',' + (y - 16) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(block(62, 56) + block(92, 40) + wave(114, RD) + wave(130, RD) + sep(148) + path('M166,100 V78 M178,100 V72 M190,100 V78', GN, 5) + moon(178, 44) + sep(212) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTwo = centred(man(66) + sep(92) + arr(106, 138, 48, INK) + path('M138,82 H106 M114,75 L106,82 L114,89', INK, 4) + sep(152) + tree(182), 74);
  var figEat = centred(drop(60, 42, 0.9) + path('M56,102 V74 M66,102 V70 M76,102 V74', GN, 5) + arr(88, 108, 64, INK) + sep(118) + block(146, 60) + sep(172) + arr(184, 204, 64, INK) + rect(216, 58, 34, 40, '#94a3b8', 5) + path('M212,56 H254', INK, 5), 47);
  var figFoot = centred('<path d="M66,30 Q86,34 82,60 Q78,74 80,88 Q78,104 64,102 Q52,98 56,82 Q58,68 52,54 Q50,32 66,30 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + sep(102) + rect(118, 34, 36, 28, '#86efac') + rect(118, 70, 36, 28, '#fde68a') + rect(164, 34, 36, 28, '#7dd3fc') + rect(164, 70, 36, 28, '#d9a066'), 74);

  /* learning part 2 */
  var figShade = card('<circle cx="60" cy="38" r="12" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M74,48 L86,58', '#eab308', 5) + tree(116) + wave(148, '#38bdf8') + wave(162, '#38bdf8') + sep(182) + tick(214, 62), 126);
  var figPark = card(rain(58) + '<path d="M46,70 Q56,102 76,102 Q96,102 106,70 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(124) + tree(156) + sep(184) + tick(216, 62), 126);
  var figVac = centred(path('M52,100 V74 M62,100 V68 M72,100 V74', GN, 5) + arr(84, 102, 64, INK) + sep(114) + '<ellipse cx="146" cy="68" rx="20" ry="14" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + path('M136,82 V94 M154,82 V94', INK, 4) + arr(174, 192, 64, INK) + sep(204) + '<path d="M222,64 Q236,48 252,64 L264,54 V76 L252,66 Q236,82 222,64 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', 43);

  /* where you meet it */
  var figNoise = centred(rect(46, 60, 50, 26, '#fbbf24', 5) + ball(58, 90, 7, '#475569') + ball(84, 90, 7, '#475569') + path('M106,54 Q114,64 106,76 M116,46 Q128,64 116,84', RD, 4) + sep(138) + '<ellipse cx="174" cy="70" rx="18" ry="13" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + ball(192, 54, 9, '#7dd3fc') + path('M202,54 L212,57 M170,83 V96 M180,82 V96', INK, 4), 71);
  var figBus = card(rect(46, 44, 82, 42, '#fbbf24', 5) + rect(54, 52, 14, 14, '#fff', 2) + rect(74, 52, 14, 14, '#fff', 2) + rect(94, 52, 14, 14, '#fff', 2) + ball(66, 90, 8, '#475569') + ball(108, 90, 8, '#475569') + sep(146) + [168, 192, 216].map(function (x) { return ball(x, 46, 8, '#fcd9b6') + path('M' + x + ',56 V88', INK, 5); }).join('') + sep(238) + tick(270, 62), 126);

  /* questions */
  var figC1 = card(rain(58) + rect(46, 70, 60, 30, '#94a3b8', 2) + sep(124) + block(150, 58) + path('M170,92 Q178,84 186,92 Q194,100 202,92', BL, 5) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(rect(46, 40, 62, 30, '#fff', 4) + path('M54,60 H100 M58,80 V90 M76,80 V90 M94,80 V90', BL, 4) + sep(126) + block(152, 60) + block(182, 44) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(block(62, 60) + block(92, 44) + sep(120) + '<path d="M138,72 H190 Q186,98 164,98 Q142,98 138,72 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M144,68 Q164,46 184,68', INK, 4) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tree(62) + tree(100) + sep(132) + man(160) + cross(192, 64, 10) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<ellipse cx="78" cy="70" rx="24" ry="16" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + ball(108, 66, 8, '#86efac') + path('M62,82 L54,94 M90,84 L98,95', INK, 5) + sep(130) + path('M162,102 V44 H180', INK, 6) + ball(186, 50, 10, '#fde047') + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rain(58) + rect(46, 78, 62, 20, '#94a3b8', 2) + sep(126) + rect(146, 44, 44, 50, '#7dd3fc', 2) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M46,64 H102 Q98,96 74,96 Q50,96 46,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M58,60 Q74,46 90,60', INK, 4) + sep(120) + rect(142, 56, 40, 44, '#94a3b8', 5) + path('M136,54 H188', INK, 5) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card('<circle cx="60" cy="36" r="12" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M54,76 L92,50 L130,76 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + rect(66, 76, 52, 26, '#fff', 2) + sep(148) + '<rect x="169" y="28" width="14" height="54" rx="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(176, 88, 11, RD) + path('M176,84 V40', RD, 6) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M46,84 H112 M54,84 V102 M104,84 V102', INK, 5) + rect(56, 62, 26, 18, '#fca5a5', 2) + rect(74, 44, 24, 16, '#86efac', 2) + rect(90, 64, 18, 16, '#fde68a', 2) + sep(130) + path('M178,46 Q146,40 146,66 M138,56 L146,68 L155,57 M150,86 Q184,92 184,66 M176,76 L184,64 L193,75', INK, 5) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tree(66) + sep(98) + '<path d="M116,88 V72 H128 L138,54 H166 L176,72 H190 V88 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ball(134, 90, 8, '#475569') + ball(172, 90, 8, '#475569') + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(man(66) + sep(92) + arr(104, 130, 48, INK) + path('M130,82 H104 M112,75 L104,82 L112,89', INK, 4) + sep(142) + block(170, 60) + tree(210) + sep(240) + tick(272, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-human-ecology',
    version: 1,
    minutes: 45,
    summary: q('Sinh thái nhân văn xem con người và môi trường là một hệ. Ta đổi môi trường, môi trường đổi lại đời sống của ta.', 'Human ecology sees people and environment as one system. We change it, and it changes our lives in turn.'),
    terms: [q('sinh thái nhân văn', 'human ecology'), q('dấu chân sinh thái', 'ecological footprint'), q('đảo nhiệt đô thị', 'urban heat island'), q('phát triển bền vững', 'sustainable development')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Chuyên đề Sinh học 12, Bài 8: Sinh thái nhân văn', 'Grade 12 special topic: human ecology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VgOt0rMTIzQ' },
      { kind: 'video', lang: 'en', source: 'NPR', verified: '2026-12-27', title: q('Vì sao trong phố thường nóng hơn? (tiếng Anh)', 'Why it’s usually hotter in a city'), url: 'https://www.youtube.com/watch?v=Y-bVwPRy_no' }
    ],
    steps: {
      hook: {
        scenario: q('Mười giờ đêm mùa hè. Ngoài đồng gió đã mát. Đi xe vào giữa phố thì không khí vẫn hầm hập, có khi nóng hơn vài độ.', 'Ten on a summer night. Out in the fields the breeze is cool. Ride into town and the air is still stuffy, sometimes a few degrees hotter.'),
        prompt: q('Mặt Trời lặn rồi, phố lấy đâu ra nóng?', 'With the Sun gone, why is the town hot?'),
        figure: { svg: figHook, alt: q('Nhà phố toả nhiệt, đồng lúa dưới trăng.', 'Town buildings giving off heat, fields under the Moon.') },
        options: [
          { text: q('Đèn đường sưởi nóng không khí', 'Street lamps warm up the air') },
          { text: q('Bê tông nhả nhiệt đã cất ban ngày', 'Concrete lets out the day’s heat') },
          { text: q('Phố gần Mặt Trời hơn ngoài đồng', 'Town is nearer to the Sun') }
        ],
        answer: 2,
        reveal: q('Bê tông và nhựa đường phơi nắng cả ngày, cất nhiệt vào trong. Đêm xuống chúng nhả ra từ từ. Phố lại ít cây, ít nước để làm mát, nhà cao chắn gió. Thêm hơi nóng từ xe cộ và máy lạnh. Người xây phố, rồi phố làm người nóng.', 'Concrete and tar bake all day and store heat. At night they slowly let it out. Towns also have few trees and little water to cool them, and tall buildings block the wind. Traffic and air conditioners add more. People build the town, then the town heats the people.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-human-ecology/city-lab',
        tasks: [
          { id: 'b12ne-t1', auto: true, text: q('Mở Phố nóng hay mát. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter or cooler street. Get 4 cases right on the first guess.') },
          { id: 'b12ne-t2', auto: true, text: q('Mở Chuyến đi nào nhẹ hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which trip is lighter. Get 4 cases right on the first guess.') },
          { id: 'b12ne-t3', auto: false, text: q('Chiều tối, chạm tay vào bức tường phơi nắng rồi chạm vào lá cây. Cái nào còn ấm? Làm xong thì đánh dấu.', 'At dusk touch a sunlit wall, then a leaf. Which is still warm? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Người là một phần', 'People are part of it'), items: [
              { svg: figTwo, alt: q('Người và cây, hai mũi tên ngược chiều.', 'A person and a tree, two opposite arrows.'), text: q('**Sinh thái nhân văn** xem người và môi trường là **một hệ**: ta đổi nó, nó đổi lại ta.', '**Human ecology** sees people and environment as **one system**: we change it, it changes us.') },
              { svg: figEat, alt: q('Nước, lúa đi vào phố; rác đi ra.', 'Water and grain enter a town; rubbish leaves.'), text: q('Thành phố giống một **cơ thể**: ăn vào **nước, thức ăn, điện**; thải ra **rác, nước bẩn, nhiệt**.', 'A city is like a **body**: in go **water, food, power**; out come **rubbish, dirty water, heat**.') },
              { svg: figFoot, alt: q('Bàn chân và bốn ô đất.', 'A foot and four patches of land.'), text: q('**Dấu chân sinh thái**: tổng **đất và nước** cần để nuôi cách sống của mình.', '**Ecological footprint**: all the **land and water** needed to feed the way we live.') }
          ] },
          { type: 'check', question: mc('b12ne-c1', 'explain',
            q('Một khu phố đổ bê tông kín các bãi đất trống. Mưa vẫn như mọi năm, mà giờ mưa xuống là ngập. Vì sao?', 'A district paves over all its bare ground. It rains as much as ever, yet now every shower floods it. Why?'),
            [
              [q('Bê tông hút thêm mây về nên mưa nhiều hẳn lên', 'Concrete pulls in clouds, so far more rain falls'), q('Đề nói lượng mưa có đổi không?', 'Does the question say the rain changed?')],
              [q('Nước không thấm xuống được, dồn hết ra cống', 'Water cannot soak in, so all of it runs to the drains'), q('Cống cũ vốn xây cho lượng nước nhỏ hơn.', 'The old drains were built for less water.'), true],
              [q('Bê tông nóng quá làm cho nước mưa nở to ra', 'Hot concrete makes the rain swell up'), q('Nước ấm lên vài độ thì nở nhiều hay ít?', 'Does slightly warmer water swell much?')],
              [q('Bê tông tự tiết nước ra khi trời mưa', 'Concrete gives out water when it rains'), q('Trong bê tông khô có sẵn nhiều nước không?', 'Is there much water in dry concrete?')]
            ],
            q('Vì vậy nhiều nơi lát gạch có khe, làm công viên trũng, chừa đất trống. Gọi là làm “thành phố bọt biển”.', 'So many places use gapped paving, sunken parks and bare soil. The idea is called a “sponge city”.'),
            { svg: figC1, alt: q('Mưa rơi trên bê tông, nhà bên dòng nước.', 'Rain on concrete, a building beside running water.') }) },
          { type: 'chain', title: q('Sửa cho hợp nhau', 'Making it fit'), items: [
              { svg: figShade, alt: q('Cây che nắng và toả hơi nước.', 'A tree shades and gives off vapour.'), text: q('**Cây** làm mát hai lần: **che nắng**, và lá **toả hơi nước** mang nhiệt đi.', '**Trees** cool twice: they **shade**, and their leaves **give off vapour** that carries heat away.') },
              { svg: figPark, alt: q('Mưa rơi xuống hồ, cây bên cạnh.', 'Rain into a pond, a tree beside it.'), text: q('**Hồ và công viên trũng** giữ nước mưa lại, rồi thả ra **từ từ**.', '**Ponds and sunken parks** hold rain, then let it go **slowly**.') },
              { svg: figVac, alt: q('Vườn, heo, cá nối nhau.', 'Garden, pig and fish in a line.'), text: q('**Vườn, ao, chuồng**: thứ bỏ đi của chỗ này là **thức ăn** của chỗ kia.', '**Garden, pond and pigsty**: the waste of one is **food** for the next.') }
          ] },
          { type: 'check', question: mc('b12ne-c2', 'predict',
            q('Cả con phố lắp thêm máy lạnh và bật suốt chiều. Trong nhà mát hẳn. Còn không khí ngoài đường thì sao?', 'A whole street adds air conditioners and runs them all afternoon. Indoors it is cool. What about the air in the street?'),
            [
              [q('Cũng mát hơn, vì hơi lạnh lọt ra ngoài', 'Cooler too, as cold air leaks out'), q('Cục nóng ngoài ban công thổi ra gì?', 'What does the unit on the balcony blow out?')],
              [q('Không đổi gì, vì trong nhà và ngoài đường tách biệt', 'No change, since indoors and outdoors are separate'), q('Nhiệt trong nhà bị đưa đi đâu?', 'Where did the indoor heat go?')],
              [q('Nóng thêm, vì nhiệt bị bơm ra ngoài đường', 'Hotter, since heat is pumped out into it'), q('Lại cộng thêm nhiệt từ điện mà máy dùng.', 'Plus the heat of the power it uses.'), true],
              [q('Mát hơn hẳn, vì máy làm nhiệt biến mất', 'Much cooler, as the machine destroys heat'), q('Nhiệt có tự biến mất được không?', 'Can heat simply vanish?')]
            ],
            q('Càng nóng thì càng bật máy, càng bật thì phố càng nóng. Muốn thoát vòng này phải che nắng và trồng cây trước.', 'The hotter it gets, the more we switch on, and the hotter the street. Shade and trees come first if we want out.'),
            { svg: figC2, alt: q('Máy lạnh và các toà nhà.', 'An air conditioner and buildings.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figNoise, alt: q('Xe ồn, con chim hót.', 'A noisy vehicle and a singing bird.'), text: q('**Tiếng ồn** làm người ngủ kém. Có loài chim trong phố phải **hót cao hơn** để nghe thấy nhau.', '**Noise** spoils sleep. Some town birds must **sing higher** to hear each other.') },
              { svg: figBus, alt: q('Xe buýt và ba người.', 'A bus and three people.'), text: q('**Đi bộ, xe đạp, xe buýt**: bớt khói, bớt nóng, mà **đường cũng thoáng**.', '**Walking, cycling, the bus**: less smoke, less heat, and **clearer roads**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trò chơi chỉ đếm xăng. Dấu chân thật còn tính cả làm xe, làm đường, đồ ăn và nhà ở.', 'The game counts fuel alone. A real footprint also counts making vehicles, roads, food and homes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Người và nơi ở đổi lẫn nhau.', 'People and place shape each other.') },
        keyPoints: [
          { svg: figTwo, alt: q('Người, môi trường là một hệ.', 'People and nature: one system.'), text: q('Tác động có đi có về.', 'Effects go out and come back.') },
          { svg: figFoot, alt: q('Dấu chân là đất nước ta dùng.', 'Footprint: land and water used.'), text: q('Kể cả đất ở rất xa.', 'Even land far away.') },
          { svg: figShade, alt: q('Cây làm mát hai lần.', 'Trees cool twice.'), text: q('Che nắng và toả hơi nước.', 'Shade and water vapour.') }
        ],
        links: [
          { lesson: 'b12-ecosystem', note: q('Thành phố cũng là hệ sinh thái, nhưng phần lớn thức ăn phải chở từ nơi khác tới.', 'A city is an ecosystem too, but most of its food is trucked in.') },
          { lesson: 'b12-conservation', note: q('Giữ rừng mà quên người sống cạnh rừng thì khó giữ lâu.', 'Protecting a forest while forgetting its neighbours seldom lasts.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ne-p1', 'find-error',
            q('Một bạn viết: “Thành phố không có ruộng, nên người thành phố chẳng dùng tới đất trồng.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “A city has no fields, so city people use no farmland.” Where is the slip?'),
            [
              [q('Thành phố nào cũng có ruộng ở ngay trung tâm', 'Each city has rice fields right in its centre'), q('Con thấy ruộng lúa giữa phố bao giờ chưa?', 'Have you seen rice fields downtown?')],
              [q('Người thành phố không ăn cơm với rau', 'City people eat no rice or vegetables'), q('Trưa nay con ăn gì?', 'What did you have for lunch?')],
              [q('Cơm gạo ngày nay làm hết trong nhà máy', 'Rice is all made in factories now'), q('Nhà máy xay gạo lấy lúa từ đâu?', 'Where does a rice mill get its grain?')],
              [q('Gạo, rau của họ mọc trên đất ở nơi khác', 'Their rice and greens grow on land elsewhere'), q('Đất ấy vẫn tính vào phần của họ.', 'That land still counts as theirs.'), true]
            ],
            q('Đổ bỏ một bát cơm là đổ cả đất, nước, phân bón và công cấy ở một nơi rất xa.', 'Throwing out a bowl of rice throws out land, water, fertiliser and work from far away.'),
            { svg: figP1, alt: q('Toà nhà và bát cơm.', 'Buildings and a bowl of rice.') }),
          mc('b12ne-p2', 'what-if',
            q('Một khu rừng quý bị rào lại. Nếu cấm hẳn dân làng vào mà không giúp họ có nghề khác thì dễ xảy ra chuyện gì?', 'A precious forest is fenced off. What if villagers are shut out and given no other way to earn a living?'),
            [
              [q('Rừng an toàn hẳn vì đã có hàng rào', 'The forest is quite safe behind its fence'), q('Hàng rào dài hàng chục km thì ai canh?', 'Who guards tens of km of fence?')],
              [q('Thú trong rừng sẽ tự ra làng làm việc', 'Forest animals come to work in the village'), q('Con hổ có biết cày ruộng không?', 'Can a tiger plough a field?')],
              [q('Có người lén vào rừng, rừng càng khó giữ', 'Some slip in, and guarding gets harder'), q('Không có cơm ăn thì khó mà giữ lời.', 'It is hard to keep a promise on an empty stomach.'), true],
              [q('Dân làng quên luôn rằng có khu rừng ấy', 'Villagers forget the forest was ever there'), q('Nhà ngay bìa rừng thì có quên được không?', 'Living at its edge, could they forget?')]
            ],
            q('Nhiều nơi trả tiền cho dân giữ rừng, mời họ dẫn khách. Rừng còn thì họ còn thu nhập, nên họ canh giúp.', 'Many places pay villagers to guard the forest or guide visitors. While it stands they earn, so they watch over it.'),
            { svg: figP2, alt: q('Rừng cây và người bị cấm vào.', 'Trees and a person kept out.') }),
          mc('b12ne-p3', 'explain',
            q('Rùa biển con vừa nở lúc nửa đêm. Chúng bò ngược lên phía đường có đèn thay vì ra biển. Vì sao?', 'Baby sea turtles hatch at midnight and crawl up toward a lamplit road instead of the sea. Why?'),
            [
              [q('Chúng đói nên đi tìm quán ăn ở trên đường', 'They are hungry and look for food stalls up on the road'), q('Rùa mới nở có biết quán ăn là gì không?', 'Does a hatchling know what a food stall is?')],
              [q('Chúng tìm nơi sáng nhất, mà xưa nay đó là mặt biển', 'They seek the brightest side, which used to be the sea'), q('Đèn đường sáng hơn nên chúng bị lừa.', 'Street lamps outshine the sea and fool them.'), true],
              [q('Chúng sợ nước mặn nên phải chạy thật xa bờ biển', 'They fear salt water and run far away from the shore'), q('Rùa biển sống cả đời ở đâu?', 'Where do sea turtles spend their lives?')],
              [q('Mặt đường ban đêm lạnh hơn cát nên chúng thích lên đó nằm', 'The road is colder than sand at night, so they like lying there'), q('Nhựa đường buổi tối nguội hơn hay nóng hơn cát?', 'Is tar cooler or warmer than sand in the evening?')]
            ],
            q('Ở bãi rùa đẻ, người ta tắt đèn, che đèn hoặc dùng đèn đỏ. Gặp rùa con thì đừng chiếu đèn pin, đừng bế, hãy báo người canh bãi.', 'On nesting beaches lamps are shut off, shielded or red. If you meet hatchlings, no torch, no lifting: tell the beach warden.'),
            { svg: figP3, alt: q('Rùa con và cột đèn.', 'A baby turtle and a street lamp.') }),
          {
            id: 'b12ne-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một khu phố có 6000 m² mặt bê tông. Trận mưa đổ xuống 50 mm nước. Bao nhiêu m³ nước chảy ra cống?', 'A district has 6000 m² of concrete. A storm drops 50 mm of water. How many m³ run to the drains?'),
            figure: { svg: figP4, alt: q('Mưa trên bê tông và khối nước.', 'Rain on concrete and a block of water.') },
            answer: 300, tolerance: 0, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 300000, feedback: q('Con đổi mm ra m chưa? Chừng ấy nước là hơn một trăm hồ bơi rồi đó.', 'Did you turn mm into m? That is over a hundred swimming pools.') },
              { value: 120, feedback: q('Con chia rồi. Nước phủ lên cả mặt đất thì nhân hay chia?', 'You divided. Water covers the whole surface: multiply or divide?') }
            ],
            wrongFeedback: q('50 mm là mấy mét?', 'How many metres is 50 mm?'),
            hint: q('6000 × 0,05.', '6000 × 0.05.'),
            explain: q('6000 × 0,05 = 300 (m³), bằng khoảng sáu chục xe bồn loại 5 m³. Nếu là đất trống thì một phần đã thấm xuống.', '6000 × 0.05 = 300 (m³), about sixty 5 m³ tankers. On bare soil part of it would have soaked in.')
          },
          {
            id: 'b12ne-p5', type: 'order', kind: 'predict',
            prompt: q('Một nhà làm vườn, nuôi heo, đào ao cá. Xếp đường đi của mớ rau thừa.', 'A family keeps a garden, pigs and a fish pond. Order the journey of the spare greens.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Heo ăn rau thừa', 'Pigs eat the spare greens') },
              { text: q('Phân heo được ủ thật kĩ', 'The manure is well composted') },
              { text: q('Bón xuống ao, tảo mọc lên', 'It feeds the pond and algae grow') },
              { text: q('Cá ăn tảo rồi lớn', 'Fish eat the algae and grow') }
            ],
            wrongFeedback: q('Muốn có phân thì con gì phải ăn trước?', 'Who must eat before there is manure?'),
            hint: q('Heo ăn, ủ phân, tảo, cá.', 'Pigs, compost, algae, fish.'),
            explain: q('Bùn ao lại đem bón vườn, vòng khép kín. Phải ủ kĩ vì phân tươi có trứng giun sán.', 'Pond mud goes back on the garden and closes the loop. Composting matters: fresh manure carries worm eggs.')
          },
          mc('b12ne-p6', 'compute',
            q('Mỗi bạn đổ bỏ 50 g cơm một ngày. Lớp có 40 bạn. Sau 30 ngày đi học thì cả lớp bỏ bao nhiêu kg?', 'Each pupil throws out 50 g of rice a day. There are 40 in the class. How many kg in 30 school days?'),
            [
              [q('60 kg', '60 kg'), q('50 × 40 = 2000 g một ngày, 30 ngày là 60 kg.', '50 × 40 = 2000 g a day, so 60 kg in 30 days.'), true],
              [q('6 kg', '6 kg'), q('Một ngày cả lớp bỏ mấy kg?', 'How many kg does the class waste in one day?')],
              [q('600 kg', '600 kg'), q('2000 g là mấy kg?', 'How many kg is 2000 g?')],
              [q('120 kg', '120 kg'), q('Con có nhân đôi ở đâu không?', 'Did you double something somewhere?')]
            ],
            q('Lấy vừa đủ, còn đói thì lấy thêm. Đó là cách giảm dấu chân dễ nhất mà con tự làm được.', 'Take just enough and come back if still hungry. It is the easiest way to shrink your footprint by yourself.'),
            { svg: figP6, alt: q('Bát cơm và thùng rác.', 'A bowl of rice and a bin.') })
        ]
      },
      apply: {
        intro: q('Căn phòng mái tôn, bàn học bừa, và hàng cây của xóm.', 'The tin-roof room, the messy desk, and the trees on our street.'),
        questions: [
          mc('b12ne-a1', 'real-world',
            q('Phòng con ngay dưới mái tôn, trưa nóng hầm hập. Nhà đang bàn cách. Nên làm gì trước?', 'Your room sits under a tin roof and bakes at noon. The family is discussing what to do. What comes first?'),
            [
              [q('Nhờ thợ che nắng từ bên ngoài: căng lưới, làm giàn dây leo, sơn mái màu sáng', 'Have a worker shade it from outside: netting, climbing plants, pale paint'), q('Chặn nắng trước khi nó vào thì nhẹ nhất.', 'Stopping the sun before it gets in is easiest.'), true],
              [q('Mua ngay hai máy lạnh thật lớn và bật suốt ngày đêm cho phòng mát', 'Buy two huge air conditioners and run them day and night to cool it'), q('Mái vẫn nóng thì máy phải chạy bao lâu?', 'With the roof still hot, how long must they run?')],
              [q('Đóng kín hết cửa suốt cả ngày lẫn đêm để cho hơi nóng không lọt vào được nữa', 'Keep all windows shut day and night so that the heat has no way at all to get in'), q('Nhiệt đang vào qua cửa hay qua mái?', 'Is heat coming by the window or the roof?')],
              [q('Sơn mái tôn thành màu đen cho nắng khỏi chói rồi phòng sẽ tự mát', 'Paint the roof black to stop the glare, and the room will cool down'), q('Áo đen với áo trắng, áo nào nóng hơn ngoài nắng?', 'Black shirt or white: which is hotter in the sun?')]
            ],
            q('Leo mái tôn rất dễ ngã, việc đó để thợ có dây an toàn. Trưa nóng quá thì xuống tầng dưới, uống nước đều.', 'Tin roofs are easy to fall from: leave them to workers with harnesses. On very hot noons go downstairs and keep drinking.'),
            { svg: figA1, alt: q('Nhà mái tôn dưới nắng và nhiệt kế.', 'A tin-roofed house in the sun, and a thermometer.') }),
          mc('b12ne-a2', 'connect',
            q('Con bày bừa bàn học. Bàn bừa thì học mau chán, chán thì lại bày thêm. Giống ý nào?', 'You mess up your desk. A messy desk makes study dull, and when bored you mess it up more. Which idea is that like?'),
            [
              [q('Cây cho bóng râm nên mát', 'Trees cool us with shade'), q('Có gì che nắng trong chuyện này không?', 'Does anything give shade here?')],
              [q('Đi chung xe thì nhẹ phần', 'Sharing a ride is lighter'), q('Có ai chia nhau cái gì không?', 'Is anyone sharing anything?')],
              [q('Mưa phải có chỗ để thấm', 'Rain needs a place to soak'), q('Có gì bị tràn ra ngoài không?', 'Is anything overflowing?')],
              [q('Tác động đi rồi lại về', 'What we do comes back'), q('Mình sửa cái bàn, cái bàn lại sửa mình.', 'We change the desk and the desk changes us.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cái bàn dọn mười phút là xong, còn con sông bẩn có khi mấy chục năm mới sạch lại.', 'The picture breaks at one point: a desk takes ten minutes to tidy, while a dirty river may take decades.'),
            { svg: figA2, alt: q('Bàn học bừa và hai mũi tên xoay vòng.', 'A messy desk and two circling arrows.') }),
          {
            id: 'b12ne-a3', type: 'open', kind: 'explain',
            prompt: q('Xóm con họp, định đốn hàng cây già để có chỗ đỗ ô tô. Con được mời phát biểu. Con nói gì?', 'Your street meets to discuss felling its old trees for car parking. You are asked to speak. What do you say?'),
            figure: { svg: figA3, alt: q('Cây to và ô tô.', 'A big tree and a car.') },
            points: [
              q('Mất cây thì đường nóng hơn hẳn.', 'Without trees the street gets much hotter.'),
              q('Đất có cây còn giữ bớt nước mưa.', 'Ground with trees also holds some rain.'),
              q('Đề nghị cách khác cho chỗ đỗ xe.', 'Suggest another way to park.')
            ],
            model: q('Con nói hàng cây này che nắng cho cả xóm, lại uống bớt nước mưa. Đốn đi thì trưa nóng, mưa ngập, mà trồng lại phải mấy chục năm. Xóm mình thử mượn sân bãi trống gần đây, hoặc chia giờ đỗ. Cây nào mục thì mời thợ xem rồi hãy cắt.', 'I would say these trees shade us all and drink up rain. Without them noon is hotter and storms flood, and new ones take decades. Let us borrow the empty lot nearby or share parking hours. If a tree is rotten, have an expert look before cutting.'),
            explain: q('Cây to mục gốc thì nguy hiểm thật khi bão. Giữ cây không có nghĩa là bỏ mặc: phải khám và tỉa trước mùa mưa.', 'A big tree with a rotten base is truly dangerous in a storm. Keeping trees means checking and pruning them before the rains.')
          }
        ],
        mission: q('Một tuần, ghi lại nhà mình đi đâu bằng xe gì, mấy người. Có chuyến nào đi chung hoặc đi bộ được không?', 'For a week, note your family’s trips: which vehicle, how many people. Could any be shared or walked?')
      },
      review: {
        cards: [
          { id: 'b12ne-r1', front: q('Sinh thái nhân văn nói về điều gì?', 'What is human ecology about?'), back: q('Con người và môi trường tác động qua lại.', 'How people and environment shape each other.') },
          { id: 'b12ne-r2', front: q('Dấu chân sinh thái là gì?', 'What is an ecological footprint?'), back: q('Đất và nước cần để nuôi cách sống của ta.', 'The land and water our way of life needs.') },
          { id: 'b12ne-r3', front: q('Vì sao phố đêm hè vẫn nóng?', 'Why are towns hot on summer nights?'), back: q('Bê tông nhả nhiệt đã cất, lại ít cây ít nước.', 'Concrete lets out stored heat; few trees, little water.') },
          { id: 'b12ne-r4', front: q('Cây làm mát bằng mấy cách?', 'In how many ways do trees cool?'), back: q('Hai: che nắng và toả hơi nước.', 'Two: shade and water vapour.') },
          { id: 'b12ne-r5', front: q('Vì sao bê tông hoá dễ gây ngập?', 'Why does paving bring floods?'), back: q('Nước không thấm xuống đất được.', 'Water can no longer soak in.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
