/* Lesson: c11-titration — Chuẩn độ acid – base (Hoá học 11, cân bằng trong dung dịch). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-titration/flask'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flask(x, c) { return '<path d="M' + (x - 6) + ',36 H' + (x + 6) + ' V56 L' + (x + 23) + ',90 Q' + (x + 23) + ',96 ' + (x + 17) + ',96 H' + (x - 17) + ' Q' + (x - 23) + ',96 ' + (x - 23) + ',90 L' + (x - 6) + ',56 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 13) + ',74 H' + (x + 13) + ' L' + (x + 19) + ',89 Q' + (x + 19) + ',92 ' + (x + 16) + ',92 H' + (x - 16) + ' Q' + (x - 19) + ',92 ' + (x - 19) + ',89 Z" fill="' + c + '"/>'; }
  function burette(x) { return rect(x - 7, 32, 14, 46, '#dbeafe', 2) + path('M' + (x - 7) + ',44 H' + x + ' M' + (x - 7) + ',54 H' + x + ' M' + (x - 7) + ',64 H' + x, INK, 2) + path('M' + x + ',78 V94 M' + (x - 9) + ',85 H' + (x + 9), INK, 4); }
  function bottle(x, c) { return '<path d="M' + (x - 7) + ',34 H' + (x + 7) + ' V48 L' + (x + 16) + ',58 V96 H' + (x - 16) + ' V58 L' + (x - 7) + ',48 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bottle(76, '#fef3c7') + rect(66, 66, 20, 16, '#fff', 1) + sep(108) + big(254, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSetup = centred(burette(70) + sep(92) + flask(126, '#e0f2fe'), 95);
  var figPair = centred(ball(66, 54, 11, '#f87171') + ball(96, 54, 11, '#f87171') + ball(126, 54, 11, '#f87171') + ball(66, 80, 11, '#60a5fa') + ball(96, 80, 11, '#60a5fa') + ball(126, 80, 11, '#60a5fa'), 104);
  var figEnd = centred(flask(82, '#fce7f3') + sep(120) + path('M136,66 L148,80 L172,50', GN, 6), 84);

  /* learning part 2 */
  var figRead = centred(rect(60, 32, 40, 64, '#fff', 2) + '<path d="M62,58 Q80,72 98,58 V94 H62 Z" fill="#93c5fd"/>' + path('M62,58 Q80,72 98,58', INK, 3) + path('M106,66 H142 M114,59 L106,66 L114,73', RD, 3), 99);
  var figPink = centred(flask(80, '#e0f2fe') + sep(116) + flask(152, '#f472b6'), 84);
  var figThree = centred(flask(80, '#fce7f3') + flask(130, '#fce7f3') + flask(180, '#fce7f3'), 70);

  /* learning part 3 */
  var figMilk = centred('<path d="M62,36 H98 L94,96 H66 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(116) + bottle(144, '#b45309'), 89);
  var figMeter = centred(rect(60, 34, 40, 30, '#e2e8f0', 5) + rect(66, 40, 28, 13, '#bbf7d0', 1) + path('M80,64 V96', INK, 5), 120);

  /* questions */
  var figC1 = card(flask(82, '#e0f2fe') + '<circle cx="82" cy="83" r="7" fill="#ec4899"/>' + sep(120) + big(258, 84, '?', RED, 54), 126);
  var figC2 = card(bottle(74, '#fbcfe8') + bottle(116, '#fdba74') + sep(146) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(rect(58, 34, 46, 62, '#fff', 3) + path('M66,48 H96 M66,60 H88', GY, 4) + sep(122) + big(260, 84, '?', RED, 54), 126);
  var figP2 = card(bottle(76, '#dbeafe') + sep(106) + big(252, 84, '?', RED, 54), 126);
  var figP3 = card(rect(60, 32, 30, 50, '#dbeafe', 2) + path('M75,82 V96', INK, 5) + ball(75, 68, 5, '#fff') + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figP4 = card(burette(70) + sep(92) + flask(126, '#e0f2fe') + sep(162) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bottle(76, '#fef3c7') + sep(106) + path('M124,90 H176 M150,90 V52 M128,52 H172', INK, 4) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figA1 = card(bottle(76, '#fecaca') + path('M69,68 L83,82 M83,68 L69,82', RD, 4) + sep(106) + person(132) + sep(158) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,48 V94 M60,72 H80 V94 M96,48 V94 M96,72 H116 V94', '#a16207', 5) + sep(134) + person(162) + sep(190) + big(294, 84, '?', RED, 54), 126);
  var figA3 = card(bottle(76, '#fef3c7') + sep(106) + big(252, 84, '?', RED, 54), 126);
  var figSummary = centred(burette(70) + sep(92) + flask(126, '#fce7f3'), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-titration',
    version: 1,
    minutes: 45,
    summary: q('Muốn biết giấm chua cỡ nào, ta nhỏ base biết nồng độ tới khi vừa hết acid, rồi đếm ngược ra.', 'To learn how strong vinegar is, drip in a base of known strength until the acid just runs out, then count back.'),
    terms: [q('chuẩn độ', 'titration'), q('chất chỉ thị', 'indicator'), q('burette', 'burette'), q('điểm kết thúc', 'end point')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HÓA HỌC KỲ THÚ', verified: '2026-12-27', title: q('Thí nghiệm chuẩn độ NaOH – HCl', 'Titrating NaOH and HCl (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CdXrlJxfYNo' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Cách làm chuẩn độ (tiếng Anh)', 'How to do titrations'), url: 'https://www.youtube.com/watch?v=tIbD8MG1qMM' }
    ],
    steps: {
      hook: {
        scenario: q('Chai giấm ghi “độ acid 5%”. Acid thì trong suốt, tan lẫn trong nước, nhìn không ra.', 'A vinegar label says “acidity 5%”. The acid is clear and mixed into the water, so you cannot see it.'),
        prompt: q('Làm sao biết nhãn ghi đúng?', 'How can you tell if the label is right?'),
        figure: { svg: figHook, alt: q('Chai giấm có nhãn.', 'A labelled bottle of vinegar.') },
        options: [
          { text: q('Đun cạn nước rồi cân phần còn lại', 'Boil the water off and weigh what is left') },
          { text: q('Nếm thử rồi so với chai khác', 'Taste it and compare with another bottle') },
          { text: q('Cho nó gặp một base đã biết rõ, rồi đếm', 'Let it meet a well-known base, then count') }
        ],
        answer: 2,
        reveal: q('Đun thì acid bay theo hơi nước, còn lưỡi thì không đo được con số. Người ta nhỏ từ từ một dung dịch NaOH đã biết nồng độ. Cứ một phần NaOH lấy đi một phần acid. Nhỏ tới lúc vừa hết acid, đọc xem tốn bao nhiêu NaOH, là suy ra có bao nhiêu acid.', 'Boiling carries acid off with the steam, and a tongue gives no number. So people slowly drip in NaOH of known strength. Each part of NaOH takes away one part of acid. Stop just as the acid runs out, read how much NaOH went in, and you know how much acid there was.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-titration/flask',
        tasks: [
          { id: 'c11tt-t1', auto: true, text: q('Mở Lỗi này làm lệch về đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does this slip push. Get 4 cases right on the first guess.') },
          { id: 'c11tt-t2', auto: true, text: q('Mở Trong bình còn dư gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is left in the flask. Get 4 cases right on the first guess.') },
          { id: 'c11tt-t3', auto: false, text: q('Lấy chai giấm trong bếp, tìm dòng ghi độ acid và tên nơi sản xuất. Ghi bao nhiêu phần trăm? Kể rồi đánh dấu.', 'Take the vinegar from the kitchen and find the acidity and the maker on the label. What per cent is it? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đếm acid bằng base', 'Counting acid with a base'), items: [
              { svg: figSetup, alt: q('Burette bên trái, bình bên phải.', 'A burette on the left, a flask on the right.'), text: q('**Burette** chứa NaOH **đã biết nồng độ**. Bình chứa một lượng giấm **đo thật chính xác**, thêm vài giọt chỉ thị.', 'The **burette** holds NaOH of **known strength**. The flask holds an **exactly measured** amount of vinegar and a few drops of indicator.') },
              { svg: figPair, alt: q('Ba chấm đỏ ghép với ba chấm xanh.', 'Three red dots paired with three blue ones.'), text: q('**Một** phân tử acetic acid đi với **một** NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O.', '**One** acetic acid molecule goes with **one** NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O.') },
              { svg: figEnd, alt: q('Bình hồng nhạt và dấu đúng.', 'A faint pink flask and a tick.'), text: q('Vừa **hết acid** thì chỉ thị **đổi màu**: dừng lại. Lúc ấy **số mol acid = số mol NaOH** đã nhỏ.', 'Just as the **acid runs out** the indicator **changes colour**: stop. Then **moles of acid = moles of NaOH** added.') }
          ] },
          { type: 'check', question: mc('c11tt-c1', 'predict',
            q('Mỗi giọt NaOH rơi xuống hiện một đốm hồng, lắc thì mất ngay. Con làm gì tiếp?', 'Each drop of NaOH makes a pink spot that fades when you swirl. What do you do next?'),
            [
              [q('Mở khoá thật lớn cho nhanh xong', 'Open the tap wide to finish quickly'), q('Đốm hồng hiện ra báo là còn xa hay sắp tới?', 'Does a pink spot say you are far off or close?')],
              [q('Nhỏ thật chậm, từng giọt một, vừa nhỏ vừa lắc đều', 'Go slowly, drop by drop, swirling all the while'), q('Đốm hồng lâu tan dần là sắp tới nơi rồi.', 'The spots linger longer as you get close.'), true],
              [q('Dừng lại đọc vạch luôn, vì trong bình đã thấy có màu hồng rồi', 'Stop right there and read the scale, as pink has shown in the flask'), q('Màu ấy mất đi, vậy acid đã hết chưa?', 'The colour went away. Is the acid used up?')],
              [q('Thêm chỉ thị cho màu đậm lên', 'Add more indicator for a stronger colour'), q('Chỉ thị có làm acid hết nhanh hơn không?', 'Does the indicator use up acid any faster?')]
            ],
            q('Chỗ giọt vừa rơi có dư NaOH một chút nên hồng. Lắc lên, acid xung quanh tới xử ngay. Hồng nhạt mà cả nửa phút không mất thì dừng.', 'Where the drop lands there is a moment of extra NaOH, so it goes pink. Swirl, and nearby acid deals with it. Stop when a faint pink stays for half a minute.'),
            { svg: figC1, alt: q('Bình có một đốm hồng.', 'A flask with one pink spot.') }) },
          { type: 'chain', title: q('Làm sao cho con số đáng tin', 'Making the number trustworthy'), items: [
              { svg: figRead, alt: q('Mặt nước cong và mũi tên ngang.', 'A curved surface and a level arrow.'), text: q('Mặt nước trong ống **cong xuống**. Để mắt **ngang** với nó và đọc ở **đáy chỗ cong**.', 'Water in a tube **curves down**. Keep your eye **level** with it and read at the **bottom of the curve**.') },
              { svg: figPink, alt: q('Bình không màu và bình hồng.', 'A clear flask and a pink one.'), text: q('**Phenolphthalein** không màu trong acid, **hồng** khi pH lên quá khoảng 8.', '**Phenolphthalein** has no colour in acid and turns **pink** once the pH passes about 8.') },
              { svg: figThree, alt: q('Ba bình hồng nhạt giống nhau.', 'Three flasks of the same faint pink.'), text: q('Làm **ít nhất ba lần**. Các lần **khớp nhau** thì lấy trung bình, lần lệch xa thì bỏ và tìm lí do.', 'Do it **at least three times**. Average the runs that **agree**. Drop one that is far off, and find out why.') }
          ] },
          { type: 'check', question: mc('c11tt-c2', 'explain',
            q('Có hai chỉ thị: một thứ đổi màu quanh pH 9, một thứ quanh pH 4. Đo giấm thì dùng thứ đổi ở pH 9. Vì sao?', 'Of two indicators, one changes near pH 9 and one near pH 4. For vinegar we use the pH 9 one. Why?'),
            [
              [q('Vì giấm có pH bằng 9 từ lúc đầu', 'Because vinegar starts at pH 9'), q('Giấm chua thì pH trên hay dưới 7?', 'Vinegar is sour. Is its pH above or below 7?')],
              [q('Vì màu hồng dễ nhìn hơn màu cam', 'Because pink is easier to see than orange'), q('Dễ nhìn mà đổi màu sai lúc thì có ích không?', 'Is a clear colour useful if it changes at the wrong time?')],
              [q('Vì lúc vừa hết acid, trong bình chỉ còn muối, và muối này hơi có tính base', 'Because when the acid runs out just a salt is left, and that salt is slightly basic'), q('Thứ đổi ở pH 4 sẽ báo quá sớm, lúc acid còn nhiều.', 'The pH 4 one would call out too early, with much acid left.'), true],
              [q('Vì chỉ thị kia phản ứng với giấm', 'Because the other one reacts with vinegar'), q('Nếu vậy thì nó có dùng được cho HCl không?', 'Would it then work for HCl?')]
            ],
            q('Muối ấy là CH₃COONa. Ion acetate của nó giật lại chút H⁺ từ nước. Còn với HCl gặp NaOH, pH vọt rất cao nên cả hai chỉ thị đều dùng được.', 'That salt is CH₃COONa. Its acetate ion grabs a little H⁺ back from water. With HCl and NaOH the pH leaps so far that either indicator will do.'),
            { svg: figC2, alt: q('Hai lọ chỉ thị hồng và cam.', 'Two bottles of indicator, pink and orange.') }) },
          { type: 'chain', title: q('Dùng vào việc gì?', 'What is it for?'), items: [
              { svg: figMilk, alt: q('Ly sữa và chai nước mắm.', 'A glass of milk and a bottle of fish sauce.'), text: q('Trạm thu mua **sữa** đo độ chua để biết sữa **sắp hỏng** chưa. Nhà máy đo như vậy với **giấm**, **nước trái cây**.', '**Milk** stations measure sourness to see if milk is **about to spoil**. Factories do the same with **vinegar** and **juice**.') },
              { svg: figMeter, alt: q('Máy đo có que nhúng.', 'A meter with a dipping probe.'), text: q('Nước **có màu sẵn** như nước tương thì nhìn chỉ thị không ra. Người ta nhúng **máy đo pH** thay cho mắt.', 'In a liquid that is **already coloured**, like soy sauce, an indicator cannot be seen. A **pH meter** takes over from the eye.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi mọi acid trong giấm là acetic acid. Giấm nuôi thật ra còn chút acid khác, nên con số là “độ acid chung”.', 'We treat all the acid as acetic acid. Brewed vinegar has traces of others, so the number is “total acidity”.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đã tốn bao nhiêu mol chất biết rõ?', 'Ask: how many moles of the known one were used?') },
        keyPoints: [
          { svg: figSetup, alt: q('Burette và bình.', 'A burette and a flask.'), text: q('Dùng chất biết rõ để đếm chất chưa biết.', 'Use a known substance to count an unknown one.') },
          { svg: figEnd, alt: q('Bình hồng nhạt.', 'A faint pink flask.'), text: q('Lúc đổi màu, số mol acid bằng NaOH.', 'At the colour change, moles of acid equal NaOH.') },
          { svg: figThree, alt: q('Ba bình giống nhau.', 'Three matching flasks.'), text: q('Đọc ngang mắt, làm lại ba lần.', 'Read at eye level and do three runs.') }
        ],
        links: [
          { lesson: 'c11-ph', note: q('Con đã biết pH vọt lên khi gần đủ base. Chính cú vọt ấy làm một giọt cuối đổi màu cả bình.', 'You know the pH leaps when the base is nearly enough. That leap is why one last drop changes the whole flask.') },
          { lesson: 'c11-salts', note: q('Con đã biết muối của acid yếu có tính base nhẹ. Vì vậy lúc vừa hết giấm, pH nằm trên 7.', 'You know the salt of a weak acid is slightly basic. So when vinegar runs out, the pH sits above 7.') }
        ]
      },
      practice: {
        questions: [
          mc('c11tt-p1', 'find-error',
            q('Một bạn nói: “Tớ đọc vạch kĩ lắm, đo một lần là đủ, khỏi làm lại.” Bạn ấy nhầm ở đâu?', 'A classmate says: “I read the scale so carefully that a single run is enough.” Where is the slip?'),
            [
              [q('Phải nhờ thêm một người khác tới đọc vạch thì kết quả mới được tính', 'The result counts just when somebody else comes over to read the scale'), q('Đổi người đọc có chữa được lỗi ở bước hút giấm không?', 'Would another reader fix a slip with the pipette?')],
              [q('Phải đun nóng bình lên rồi mới được đọc vạch', 'The flask has to be heated before you can read it'), q('Vạch nằm ở bình hay ở burette?', 'Is the scale on the flask or on the burette?')],
              [q('Cần dùng burette to hơn', 'A bigger burette is needed'), q('Burette to thì vạch chia mịn hơn hay thô hơn?', 'Does a bigger one have finer or coarser marks?')],
              [q('Đọc kĩ không cứu được lỗi ở bước khác, đo lại mới lộ ra', 'Careful reading cannot fix a slip elsewhere; a repeat reveals it'), q('Hai lần lệch xa nhau là biết ngay có chuyện.', 'Two runs far apart tell you at once that something is off.'), true]
            ],
            q('Lần đầu người ta còn cố ý nhỏ nhanh, chỉ để biết khoảng nào. Những lần sau mới nhỏ chậm và lấy số.', 'The first run is often a quick rough one, just to learn the range. The later, slower runs give the numbers.'),
            { svg: figP1, alt: q('Tờ giấy ghi kết quả.', 'A results sheet.') }),
          mc('c11tt-p2', 'what-if',
            q('Lọ NaOH để hở nắp cả tuần, hút khí CO₂ trong không khí. Đem lọ ấy đi đo giấm thì sao?', 'A bottle of NaOH stood open for a week, soaking up CO₂ from the air. What if it is used to measure vinegar?'),
            [
              [q('Không đo được, vì NaOH đã hoá thành acid', 'It cannot be done, as the NaOH has turned into an acid'), q('CO₂ có biến NaOH thành acid được không?', 'Can CO₂ turn NaOH into an acid?')],
              [q('Tốn ít NaOH hơn, nên tưởng giấm nhạt hơn thật rất nhiều', 'Less NaOH is used, so the vinegar seems much weaker than it is'), q('NaOH đã phản ứng bớt với CO₂ thì còn nhiều hơn hay ít hơn?', 'Some NaOH reacted with CO₂. Is there more left or less?')],
              [q('Tốn nhiều NaOH hơn, nên tưởng giấm chua hơn thật', 'More NaOH is used, so the vinegar seems stronger than it is'), q('NaOH đã yếu đi mà mình vẫn tính theo con số trên nhãn.', 'It has grown weaker, but you still use the number on its label.'), true],
              [q('Vẫn đúng y như cũ', 'It is just as good as before'), q('Con số trên nhãn lọ có tự đổi theo không?', 'Does the number on the label update itself?')]
            ],
            q('Vì vậy trước khi đo, người ta đo lại chính lọ NaOH bằng một acid rắn cân được thật chính xác.', 'That is why labs first check the NaOH itself against a solid acid that can be weighed very exactly.'),
            { svg: figP2, alt: q('Lọ NaOH.', 'A bottle of NaOH.') }),
          mc('c11tt-p3', 'explain',
            q('Trong vòi burette có bọt khí. Giữa chừng bọt thoát ra. Vì sao con số đọc được bị sai?', 'There was an air bubble in the burette tip. Midway it escaped. Why is the reading now wrong?'),
            [
              [q('Vì khí trong bọt đã phản ứng với NaOH, làm NaOH đặc hẳn lên', 'Because air in the bubble reacted with the NaOH and made it a lot stronger'), q('Một bọt khí nhỏ có làm NaOH đặc lên được không?', 'Can a small bubble make NaOH stronger?')],
              [q('Vì dung dịch tụt xuống lấp chỗ bọt, chứ không chảy vào bình', 'Because liquid moved down to fill the gap and never reached the flask'), q('Vạch báo đã dùng nhiều hơn lượng thật sự vào bình.', 'The scale shows more used than really went in.'), true],
              [q('Vì bọt khí làm bình hồng lên quá sớm', 'Because the bubble turns the flask pink too early'), q('Màu hồng do bọt khí hay do dư NaOH?', 'Is pink caused by bubbles or by extra NaOH?')],
              [q('Vì bọt khí đẩy hết acid văng ra khỏi bình mất rồi', 'Because the bubble pushed all of the acid right out of the flask'), q('Bọt chui ra khỏi vòi rồi thì đi đâu?', 'Where does the bubble go once out of the tip?')]
            ],
            q('Trước khi bắt đầu, mở mạnh khoá cho NaOH xối vào cốc bỏ, bọt sẽ bị cuốn đi. Rồi mới ghi vạch đầu.', 'Before starting, open the tap fully into a waste beaker to sweep bubbles out. Then note the first reading.'),
            { svg: figP3, alt: q('Burette có bọt khí.', 'A burette with a bubble.') }),
          {
            id: 'c11tt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hút 8 mL giấm vào bình. Nhỏ hết 32 mL NaOH 0,2 M thì bình vừa hồng nhạt. Nồng độ acetic acid trong giấm là bao nhiêu?', '8 mL of vinegar goes in the flask. After 32 mL of 0.2 M NaOH it just turns faint pink. How strong is the acetic acid in the vinegar?'),
            figure: { svg: figP4, alt: q('Burette và bình.', 'A burette and a flask.') },
            answer: 0.8, tolerance: 0, unit: q('M', 'M'),
            commonErrors: [
              { value: 0.05, feedback: q('Con lấy ngược hai thể tích rồi. Giấm ít mà tốn nhiều NaOH thì giấm loãng hay đặc hơn?', 'You swapped the volumes. A little vinegar took a lot of NaOH. Is it weaker or stronger?') },
              { value: 6.4, feedback: q('Đó là số milimol. Còn phải chia cho gì?', 'That is the number of millimoles. What is left to divide by?') }
            ],
            wrongFeedback: q('Số mol NaOH bằng số mol acid.', 'Moles of NaOH equal moles of acid.'),
            hint: q('32 × 0,2 = 6,4 milimol.', '32 × 0.2 = 6.4 millimoles.'),
            explain: q('32 × 0,2 = 6,4 milimol acid, nằm trong 8 mL nên nồng độ là 6,4 : 8 = 0,8 M.', '32 × 0.2 = 6.4 millimoles of acid sat in 8 mL, so the strength is 6.4 : 8 = 0.8 M.')
          },
          {
            id: 'c11tt-p5', type: 'order', kind: 'predict',
            prompt: q('Burette đã sẵn sàng. Xếp các bước đo độ chua của giấm.', 'The burette is ready. Put the steps for measuring vinegar in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hút một lượng giấm chính xác vào bình', 'Pipette an exact amount of vinegar into the flask') },
              { text: q('Thêm vài giọt chỉ thị vào giấm', 'Add a few drops of indicator to the vinegar') },
              { text: q('Nhỏ NaOH, lắc, tới khi hồng nhạt không mất', 'Add NaOH, swirling, until a faint pink stays') },
              { text: q('Đọc vạch cuối rồi tính nồng độ', 'Read the final mark and work out the strength') }
            ],
            wrongFeedback: q('Không có chỉ thị thì con biết dừng lúc nào?', 'Without an indicator, how would you know when to stop?'),
            hint: q('Hút, thêm chỉ thị, nhỏ, đọc.', 'Pipette, indicator, drip, read.'),
            explain: q('Đặt tờ giấy trắng dưới bình thì thấy màu hồng nhạt sớm hơn nhiều.', 'A sheet of white paper under the flask lets you see the faint pink far sooner.')
          },
          mc('c11tt-p6', 'compute',
            q('Một chai giấm có 0,9 mol acetic acid trong mỗi lít. Một mol chất này nặng 60 g. Mỗi lít giấm có bao nhiêu gam acid?', 'A vinegar holds 0.9 mol of acetic acid per litre. One mole of it weighs 60 g. How many grams of acid are in a litre?'),
            [
              [q('54 g', '54 g'), q('0,9 × 60 = 54. Tức cỡ năm phần trăm, đúng như nhãn hay ghi.', '0.9 × 60 = 54. That is about five per cent, as labels often say.'), true],
              [q('60,9 g', '60.9 g'), q('Con cộng số mol với số gam. Cộng được không?', 'You added moles to grams. Is that allowed?')],
              [q('540 g', '540 g'), q('Hơn nửa lít là acid thì còn gọi là giấm ăn không?', 'If over half the litre were acid, would it be table vinegar?')],
              [q('60 g', '60 g'), q('Đó là khi có đủ một mol. Ở đây có mấy mol?', 'That is for one full mole. How many are there here?')]
            ],
            q('Acetic acid đậm đặc mua ở tiệm hoá chất thì khác hẳn giấm: nó làm bỏng da. Pha loãng nó để làm “giấm” ăn là rất nguy hiểm.', 'Concentrated acetic acid from a chemical shop is quite another thing: it burns skin. Thinning it down to eat as “vinegar” is very dangerous.'),
            { svg: figP6, alt: q('Chai giấm và cái cân.', 'A bottle of vinegar and a balance.') })
        ]
      },
      apply: {
        intro: q('Lọ thông cống, những cái ghế, và lời mẹ về giấm ngon.', 'Drain cleaner, some chairs, and Mum on good vinegar.'),
        questions: [
          mc('c11tt-a1', 'real-world',
            q('Bạn con rủ mua bột thông cống (NaOH) về nhà làm chuẩn độ giấm cho vui. Con làm gì?', 'Your friend wants to buy drain cleaner (NaOH) and titrate vinegar at home for fun. What do you do?'),
            [
              [q('Không làm ở nhà, xin thầy cô cho làm trong phòng thí nghiệm', 'Not at home: ask a teacher to do it in the school lab'), q('NaOH làm mù mắt được. Ở trường có kính bảo hộ và người canh.', 'NaOH can blind you. School has goggles and someone watching.'), true],
              [q('Làm, nhưng đeo găng nấu ăn', 'Do it, but wear kitchen gloves'), q('Găng che được mắt không?', 'Do gloves cover your eyes?')],
              [q('Làm ngoài sân cho thoáng', 'Do it out in the yard for fresh air'), q('Nguy hiểm là ở mùi hay ở chất văng vào mắt?', 'Is the danger the smell, or a splash in the eye?')],
              [q('Pha đặc hơn để đo cho nhanh', 'Make it stronger so it goes faster'), q('Đặc hơn thì bỏng nhẹ hơn hay nặng hơn?', 'Does stronger mean a milder or a worse burn?')]
            ],
            q('Lỡ NaOH dính mắt hay da: xả nước sạch liên tục ít nhất 15 phút rồi đi viện ngay. Đừng nhỏ giấm vào để “trung hoà”.', 'If NaOH gets in eyes or on skin: rinse with clean running water for at least 15 minutes, then go straight to hospital. Never drip vinegar on it to “neutralise”.'),
            { svg: figA1, alt: q('Lọ hoá chất và một bạn.', 'A bottle of chemical and a friend.') }),
          mc('c11tt-a2', 'connect',
            q('Muốn biết phòng tối có mấy ghế, ta cho từng người vào ngồi. Người đầu tiên phải đứng giống thứ gì khi chuẩn độ?', 'To count the chairs in a dark room, we send people in to sit, one by one. What is the first person left standing like?'),
            [
              [q('Giấm đang ở trong bình', 'The vinegar in the flask'), q('Giấm giống ghế hay giống người?', 'Is the vinegar like the chairs or the people?')],
              [q('Nước cất dùng để tráng bình', 'The water used to rinse the flask'), q('Nước có chiếm mất ghế nào không?', 'Does the water take up any chairs?')],
              [q('Cái khoá ở đầu burette', 'The tap at the end of the burette'), q('Cái khoá chỉ cho từng người vào. Còn người đứng thì sao?', 'The tap lets people in one by one. And the one standing?')],
              [q('Giọt NaOH dư đầu tiên', 'The first extra drop of NaOH'), q('Hết acid để ghép đôi nên nó làm bình hồng lên.', 'With no acid left to pair with, it turns the flask pink.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đếm người thì ra số ghế chính xác, còn giọt cuối luôn dư ra một chút xíu.', 'The picture breaks at one point: people give an exact count of chairs, while the last drop always goes a tiny bit over.'),
            { svg: figA2, alt: q('Hai cái ghế và một người đứng.', 'Two chairs and a person standing.') }),
          {
            id: 'c11tt-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ nói: “Giấm thật hay giả, nếm thử là biết, chua gắt là giấm ngon.” Con nói gì với mẹ?', 'Mum says: “Real or fake vinegar, just taste it. Sharp and sour means it is good.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai giấm.', 'A bottle of vinegar.') },
            points: [
              q('Lưỡi chỉ biết chua, không biết acid nào.', 'A tongue tastes sour, not which acid.'),
              q('Hàng lạ thì đừng nếm.', 'Do not taste a doubtful one.'),
              q('Mua chai có nhãn, nơi sản xuất rõ.', 'Buy one with a clear label and maker.')
            ],
            model: q('Mẹ ơi, lưỡi mình chỉ biết là chua thôi, không biết chua do acid nào. Có người pha acid công nghiệp với nước, nếm vẫn chua. Muốn biết chắc phải đo ở phòng thí nghiệm. Nhà mình cứ mua chai có nhãn, ghi rõ nơi làm và hạn dùng, còn chai lạ thì đừng nếm mẹ nha.', 'Mum, a tongue just says sour, not which acid. Some people mix industrial acid with water and it tastes sour too. To be sure it has to be tested in a lab. Let us buy bottles with a clear label, maker and date, and not taste the doubtful ones.'),
            explain: q('Chuẩn độ cho biết có bao nhiêu acid, nhưng cũng không nói được đó là acid nào. Việc ấy cần thêm máy khác.', 'Titration tells how much acid there is, but not which acid either. That takes other instruments.')
          }
        ],
        mission: q('Ngâm lá bắp cải tím trong nước ấm lấy nước tím. Rót giấm vào hai ly bằng nhau, một ly pha thêm nước. Nhỏ từng thìa nước baking soda, khuấy, đếm tới khi ly đổi từ đỏ sang tím. Hai ly có tốn số thìa bằng nhau không? Dùng ly để hở vì có sủi bọt.', 'Soak red cabbage in warm water to get purple juice. Put equal vinegar in two glasses and water into just one. Add baking soda water by the spoon, stir, and count until each turns from red to purple. Do both take the same number? Keep the glasses open, as they fizz.')
      },
      review: {
        cards: [
          { id: 'c11tt-r1', front: q('Chuẩn độ là gì?', 'What is titration?'), back: q('Nhỏ chất biết nồng độ vào chất chưa biết tới khi vừa đủ.', 'Dripping a known solution into an unknown one until it is just enough.') },
          { id: 'c11tt-r2', front: q('Vì sao thêm nước vào bình không sao?', 'Why is adding water to the flask fine?'), back: q('Số phân tử acid vẫn không đổi.', 'The number of acid molecules stays the same.') },
          { id: 'c11tt-r3', front: q('Đọc vạch thế nào cho đúng?', 'How do you read the scale?'), back: q('Mắt ngang mặt nước, đọc đáy chỗ cong.', 'Eye level with the liquid, at the bottom of the curve.') },
          { id: 'c11tt-r4', front: q('Khi nào thì dừng nhỏ?', 'When do you stop?'), back: q('Khi hồng nhạt mà lắc không mất.', 'When a faint pink stays after swirling.') },
          { id: 'c11tt-r5', front: q('Đo giấm sao không dùng chỉ thị đổi màu ở pH 4?', 'Why not an indicator that changes at pH 4 for vinegar?'), back: q('Nó đổi màu quá sớm, acid còn nhiều.', 'It changes too early, with much acid left.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
