/* Lesson: b11-allergy — Dị ứng và phản vệ (Sinh học 11, miễn dịch). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-allergy/first-time'].model, D = M.draw;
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
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function wye(x, y) { return path('M' + x + ',' + (y + 10) + ' V' + y + ' L' + (x - 7) + ',' + (y - 9) + ' M' + x + ',' + y + ' L' + (x + 7) + ',' + (y - 9), '#7c3aed', 4); }
  function shrimp(x) { return path('M' + (x + 20) + ',46 Q' + (x - 22) + ',40 ' + (x - 18) + ',68 Q' + (x - 12) + ',92 ' + (x + 12) + ',88', '#f97316', 13) + path('M' + (x + 24) + ',42 L' + (x + 34) + ',34 M' + (x + 26) + ',48 L' + (x + 38) + ',46', '#f97316', 3); }
  function mast(x) { return ball(x, 64, 24, '#fbcfe8') + ball(x - 9, 58, 4, '#fb923c') + ball(x + 8, 56, 4, '#fb923c') + ball(x, 72, 4, '#fb923c'); }
  function pen(x) { return rect(x, 54, 58, 18, '#fde047', 6) + rect(x + 58, 59, 12, 8, '#f97316', 2) + path('M' + (x + 72) + ',63 H' + (x + 84), INK, 3); }
  function cat(x) { return '<path d="M' + (x - 20) + ',50 L' + (x - 16) + ',34 L' + (x - 6) + ',44 H' + (x + 6) + ' L' + (x + 16) + ',34 L' + (x + 20) + ',50 Q' + (x + 24) + ',84 ' + x + ',86 Q' + (x - 24) + ',84 ' + (x - 20) + ',50 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 8, 60, 2, INK) + ball(x + 8, 60, 2, INK); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shrimp(84) + sep(136) + person(162) + sep(188) + big(294, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTag = centred(ball(70, 64, 10, '#facc15') + sep(94) + wye(118, 66) + wye(146, 66) + wye(174, 66), 79);
  var figMast = centred(mast(96) + wye(62, 64) + wye(130, 64), 104);
  var figBurst = centred(ball(84, 64, 18, '#fbcfe8') + ball(52, 46, 4, '#fb923c') + ball(114, 42, 4, '#fb923c') + ball(120, 68, 4, '#fb923c') + ball(110, 90, 4, '#fb923c') + ball(56, 88, 4, '#fb923c'), 114);

  /* learning part 2 */
  var figMild = centred(ball(82, 60, 24, '#fed7aa') + path('M82,60 V70 H76', INK, 3) + path('M78,78 V90 M86,78 V92', BL, 4) + sep(126) + rect(146, 46, 50, 36, '#fed7aa', 8) + ball(160, 58, 4, '#f87171') + ball(178, 66, 4, '#f87171'), 73);
  var figShock = centred(path('M56,40 H84 V62 M112,40 H84', GY, 4) + path('M56,84 Q90,66 124,84', RD, 5) + path('M116,72 L124,84 L110,88', RD, 4) + sep(146) + person(172, '#fca5a5'), 81);
  var figPen = centred(pen(56), 102);

  /* learning part 3 */
  var figNot = centred('<path d="M64,38 H100 L95,94 H69 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(122) + wye(150, 66) + path('M134,92 L168,38', RD, 5), 84);
  var figCauses = centred(shrimp(84) + sep(136) + ball(158, 54, 12, '#d6a15c') + ball(158, 75, 14, '#d6a15c') + sep(186) + rect(204, 53, 48, 22, '#fff', 11) + path('M228,53 V75', INK, 3), 44);

  /* questions */
  var figC1 = card(cat(82) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 53, 48, 22, '#fff', 11) + path('M80,53 V75', INK, 3) + sep(122) + person(148, '#fca5a5') + sep(174) + big(286, 84, '?', RED, 54), 126);
  var figP1 = card(rect(58, 42, 40, 54, '#bbf7d0', 6) + rect(64, 32, 28, 10, '#475569', 2) + sep(116) + big(260, 84, '?', RED, 54), 126);
  var figP2 = card(ball(76, 52, 12, '#d6a15c') + ball(76, 74, 14, '#d6a15c') + sep(108) + big(256, 84, '?', RED, 54), 126);
  var figP3 = card(ball(64, 80, 9, '#fed7aa') + rect(76, 70, 62, 20, '#93c5fd', 8) + sep(156) + big(280, 84, '?', RED, 54), 126);
  var figP4 = card(person(66) + person(94) + person(122) + sep(148) + shrimp(178) + sep(230) + big(314, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(person(66, '#c4b5fd') + person(94, '#c4b5fd') + sep(120) + rect(138, 34, 48, 62, '#fff', 3) + path('M146,48 H178 M146,62 H172 M146,76 H178', GY, 4) + sep(204) + big(302, 84, '?', RED, 54), 126);
  var figA1 = card(person(70, '#fca5a5') + sep(96) + pen(112) + sep(214) + big(306, 84, '?', RED, 54), 126);
  var figA2 = card(rect(60, 58, 50, 34, '#94a3b8', 6) + path('M72,50 Q66,42 72,34 M88,50 Q82,42 88,34', GY, 4) + sep(130) + ball(162, 64, 18, '#f87171') + ball(162, 64, 6, '#fff') + sep(198) + big(298, 84, '?', RED, 54), 126);
  var figA3 = card(shrimp(84) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(mast(80) + sep(118) + pen(134), 63);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-allergy',
    version: 1,
    minutes: 45,
    summary: q('Dị ứng là hệ miễn dịch đánh nhầm thứ vô hại. Lần đầu nó âm thầm ghi sổ, lần sau mới nổ ra, có khi nguy tới tính mạng.', 'An allergy is immunity attacking something harmless. It takes note in silence the first time and erupts later, sometimes dangerously.'),
    terms: [q('dị ứng', 'allergy'), q('tế bào mast', 'mast cell'), q('histamine', 'histamine'), q('phản vệ', 'anaphylaxis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Đa Khoa Tâm Anh', verified: '2026-12-27', title: q('Sốc phản vệ và cách xử trí', 'Anaphylactic shock and what to do (Vietnamese)'), url: 'https://www.youtube.com/watch?v=rczB7jgddS0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao có người dị ứng theo mùa? (tiếng Anh)', 'Why do people have seasonal allergies?'), url: 'https://www.youtube.com/watch?v=-q7Fz7NIMWM' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng trước bạn ăn một đĩa tôm, chẳng sao cả. Hôm nay bạn ăn đúng một con. Mười phút sau môi sưng, ngứa khắp người.', 'Last month your friend ate a plate of shrimp and was fine. Today they ate just a single one. Ten minutes later their lips swelled and they itched all over.'),
        prompt: q('Vì sao lần trước không sao?', 'Why was last time fine?'),
        figure: { svg: figHook, alt: q('Con tôm và một người.', 'A shrimp and a person.') },
        options: [
          { text: q('Tôm hôm nay bị hỏng', 'Today’s shrimp had gone bad') },
          { text: q('Hôm nay bạn ấy mệt hơn', 'Your friend was more tired today') },
          { text: q('Lần trước cơ thể mới ghi tên tôm vào sổ', 'Last time the body was just taking notes') }
        ],
        answer: 2,
        reveal: q('Lần đầu gặp, hệ miễn dịch lỡ coi một protein của tôm là kẻ địch và làm sẵn kháng thể chống nó. Việc ấy mất vài tuần và bạn không cảm thấy gì. Lần sau, kháng thể đã chờ sẵn, nên chỉ một con tôm cũng đủ nổ ra. Không phải ai ăn tôm cũng bị ghi sổ như vậy.', 'At the first meeting, the immune system mistook a shrimp protein for an enemy and made antibodies against it. That took weeks and your friend felt nothing. By the next time the antibodies were waiting, so a single shrimp was enough. Not all shrimp eaters get primed like this.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-allergy/first-time',
        tasks: [
          { id: 'b11al-t1', auto: true, text: q('Mở Có phải dị ứng không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is it an allergy. Get 4 cases right on the first guess.') },
          { id: 'b11al-t2', auto: true, text: q('Mở Lần này có sao không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What about this time. Get 4 cases right on the first guess.') },
          { id: 'b11al-t3', auto: false, text: q('Lấy một gói bánh kẹo trong nhà, đọc nhãn, tìm dòng ghi chất dễ gây dị ứng. Có đậu, sữa, trứng không? Kể rồi đánh dấu.', 'Take a pack of sweets or biscuits and find the allergy line on the label. Any nuts, milk or egg? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lần đầu ghi sổ, lần sau nổ ra', 'First it takes notes, then it erupts'), items: [
              { svg: figTag, alt: q('Hạt vàng, rồi ba chữ Y.', 'A yellow grain, then three Y shapes.'), text: q('Lần đầu gặp, cơ thể **nhận nhầm** một protein vô hại, rồi làm kháng thể loại **IgE**. Con **không thấy gì**.', 'At the first meeting the body **mistakes** a harmless protein and makes **IgE** antibodies. You **feel nothing**.') },
              { svg: figMast, alt: q('Tế bào mast có chữ Y cắm hai bên.', 'A mast cell with Y shapes on both sides.'), text: q('IgE cắm lên **tế bào mast**, loại tế bào chứa đầy túi **histamine**, nằm ở da, mũi, ruột, đường thở.', 'IgE plugs into **mast cells**, packed with bags of **histamine**, in skin, nose, gut and airways.') },
              { svg: figBurst, alt: q('Tế bào bung ra nhiều hạt cam.', 'A cell bursting out orange grains.'), text: q('Lần sau protein ấy tới, nó **chạm vào IgE**. Tế bào mast **xả histamine**: ngứa, sưng, sổ mũi, hắt hơi.', 'Next time the protein **touches the IgE**. Mast cells **dump histamine**: itching, swelling, runny nose, sneezing.') }
          ] },
          { type: 'check', question: mc('b11al-c1', 'predict',
            q('Con mèo nhà bạn được tắm sạch sẽ, vậy mà con tới chơi vẫn hắt hơi, ngứa mắt. Vì sao?', 'Your friend’s cat is washed and clean, yet you sneeze and your eyes itch when you visit. Why?'),
            [
              [q('Vì lông mèo vừa dài vừa mịn nên chui vào mũi gây nhột', 'Because the hairs are so long and fine that they get up your nose and tickle'), q('Mèo không lông có làm người dị ứng hắt hơi không?', 'Do hairless cats make allergic people sneeze?')],
              [q('Vì protein trong nước bọt và vảy da mèo bay theo bụi', 'Because protein from its spit and skin flakes floats in the dust'), q('Mèo liếm lông, nước bọt khô rồi bay lên. Mắt không thấy được.', 'Cats lick their fur, the spit dries and drifts. You cannot see it.'), true],
              [q('Vì mèo lây bệnh cảm cho con', 'Because the cat gives you its cold'), q('Hắt hơi mà ra về là hết thì có giống cảm không?', 'Does a cold stop the moment you leave the house?')],
              [q('Vì mèo có mùi mà mũi con không ưa', 'Because the cat has a smell your nose dislikes'), q('Mùi khó chịu có làm mắt ngứa đỏ lên không?', 'Does a bad smell turn eyes red and itchy?')]
            ],
            q('Vì vậy không có giống mèo nào chắc chắn “không gây dị ứng”. Trước khi nuôi, tới chơi với chính con mèo ấy vài lần đã.', 'So no breed of cat is surely “allergy-free”. Before getting a cat, visit that very cat a few times.'),
            { svg: figC1, alt: q('Con mèo.', 'A cat.') }) },
          { type: 'chain', title: q('Khi nó lan khắp người', 'When it spreads through the body'), items: [
              { svg: figMild, alt: q('Mũi chảy nước, da nổi nốt.', 'A runny nose and spots on skin.'), text: q('Xả ở **một chỗ** thì khó chịu thôi: mũi, mắt, vài mảng da.', 'Dumped in **a single place** it is a nuisance: nose, eyes, patches of skin.') },
              { svg: figShock, alt: q('Mũi tên đi xuống và một người.', 'A falling arrow and a person.'), text: q('Xả **khắp người** là **phản vệ**: mạch giãn, **huyết áp tụt**, đường thở hẹp lại. Có thể **chết trong ít phút**.', 'Dumped **all over** it is **anaphylaxis**: vessels widen, **blood pressure drops**, airways narrow. It can **kill in minutes**.') },
              { svg: figPen, alt: q('Bút tiêm màu vàng.', 'A yellow injection pen.'), text: q('**Adrenaline** co mạch máu lại và mở đường thở. **Tiêm ngay vào đùi, gọi 115**, cho người bệnh **nằm**.', '**Adrenaline** tightens vessels and opens airways. **Inject the thigh at once, call 115**, keep the person **lying down**.') }
          ] },
          { type: 'check', question: mc('b11al-c2', 'explain',
            q('Nhà có sẵn thuốc viên chống dị ứng. Vì sao khi bị phản vệ thì không được chỉ uống viên ấy rồi chờ?', 'There are allergy tablets at home. Why must you not just take a tablet and wait during anaphylaxis?'),
            [
              [q('Vì viên thuốc ấy đắng quá, khó nuốt', 'Because the tablet is bitter and hard to swallow'), q('Nếu nuốt được dễ dàng thì có kịp không?', 'If it went down easily, would it work in time?')],
              [q('Vì uống thuốc vào thì dị ứng nặng thêm', 'Because the tablet makes the allergy worse'), q('Thuốc ấy chặn cái gì?', 'What does that tablet block?')],
              [q('Vì nó ngấm chậm và không kéo huyết áp lên, không mở đường thở', 'Because it is slow, and does not raise blood pressure or open the airways'), q('Lúc ấy từng phút đều quý. Chỉ adrenaline làm được những việc đó.', 'Minutes count then, and adrenaline is what does those jobs.'), true],
              [q('Vì thuốc chỉ dành cho người lớn', 'Because the tablets are for adults'), q('Ở hiệu thuốc có loại cho trẻ em không?', 'Do chemists sell ones for children?')]
            ],
            q('Thuốc viên hợp với ngứa, mề đay nhẹ, sổ mũi. Khó thở, sưng lưỡi, choáng, nôn liên tục sau khi ăn hay bị đốt là chuyện khác hẳn.', 'Tablets suit mild itching, hives or a runny nose. Trouble breathing, a swollen tongue, faintness or repeated vomiting after food or a sting is quite another matter.'),
            { svg: figC2, alt: q('Viên thuốc và người bệnh.', 'A tablet and a patient.') }) },
          { type: 'chain', title: q('Đúng là dị ứng không?', 'Is it really an allergy?'), items: [
              { svg: figNot, alt: q('Ly sữa và chữ Y bị gạch.', 'A glass of milk and a crossed-out Y.'), text: q('Uống sữa **sôi bụng** thường là **thiếu enzyme**, không có IgE. Khó chịu nhưng **không gây phản vệ**.', 'A **rumbling belly** after milk is mostly a **missing enzyme**, with no IgE. Unpleasant, but it **does not cause anaphylaxis**.') },
              { svg: figCauses, alt: q('Tôm, đậu phộng, viên thuốc.', 'Shrimp, a peanut and a pill.'), text: q('Hay gặp: **tôm cua, đậu phộng, sữa, trứng, nọc ong, thuốc**. Muốn chắc phải **thử ở bệnh viện**.', 'Common causes: **shellfish, peanuts, milk, egg, bee venom, medicines**. To be sure, **test at a hospital**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đây là kiểu dị ứng nhanh, nhờ IgE. Còn có kiểu chậm, vài ngày mới nổi, như ngứa do khoá thắt lưng nickel.', 'This is the fast, IgE kind. There is a slow kind too, showing after days, like a rash from a nickel buckle.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hệ miễn dịch có dính vào chuyện này không?', 'Ask: is the immune system part of this?') },
        keyPoints: [
          { svg: figTag, alt: q('Protein và kháng thể.', 'A protein and antibodies.'), text: q('Lần đầu ghi sổ, không triệu chứng.', 'The first time it takes notes, with no symptoms.') },
          { svg: figBurst, alt: q('Tế bào mast xả histamine.', 'A mast cell dumping histamine.'), text: q('Lần sau tế bào mast xả histamine.', 'Next time mast cells dump histamine.') },
          { svg: figPen, alt: q('Bút tiêm.', 'An injection pen.'), text: q('Phản vệ: adrenaline, 115, nằm xuống.', 'Anaphylaxis: adrenaline, 115, lie down.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết lần sau miễn dịch phản ứng nhanh hơn lần đầu. Ở đây, chính cái giỏi nhớ ấy lại nhắm nhầm chỗ.', 'You know immunity is faster the second time. Here that same good memory is aimed at the wrong thing.') }
        ]
      },
      practice: {
        questions: [
          mc('b11al-p1', 'find-error',
            q('Một người bán hàng nói: “Dị ứng là do sức đề kháng yếu. Uống viên tăng đề kháng này là hết.” Sai ở đâu?', 'A seller says: “Allergy comes from weak immunity. Take these immune boosters and it is gone.” Where is the slip?'),
            [
              [q('Dị ứng là do ăn uống thiếu chất', 'Allergy comes from a poor diet'), q('Người ăn đủ chất có ai bị dị ứng không?', 'Do well-fed people get allergies?')],
              [q('Dị ứng do vi khuẩn gây ra nên phải uống kháng sinh', 'Allergy is caused by bacteria, so what it really needs is antibiotics'), q('Phấn hoa có phải là vi khuẩn không?', 'Is pollen a kind of bacteria?')],
              [q('Viên ấy phải uống gấp đôi mới đủ', 'You need double the dose for it to work'), q('Nếu lí do đã sai thì uống nhiều có đúng ra không?', 'If the reason is wrong, does more of it help?')],
              [q('Dị ứng là miễn dịch đánh nhầm, không phải yếu', 'Allergy is immunity hitting the wrong target, not a weak one'), q('Nó đang phản ứng quá mạnh với thứ vô hại.', 'It is overreacting to something harmless.'), true]
            ],
            q('Người dị ứng mà “tăng” miễn dịch bừa bãi thì chẳng được gì. Cần biết đúng chất gây dị ứng, và việc ấy phải thử ở bệnh viện.', 'For someone with an allergy, blindly “boosting” immunity gains nothing. What matters is finding the exact cause, which is tested at a hospital.'),
            { svg: figP1, alt: q('Lọ thuốc viên.', 'A bottle of pills.') }),
          mc('b11al-p2', 'what-if',
            q('Nếu cơ thể một người chưa hề có kháng thể IgE với đậu phộng thì lần này ăn sẽ thế nào?', 'What if someone’s body has no IgE antibodies against peanuts at all, and they eat some now?'),
            [
              [q('Vẫn sưng môi, vì đậu phộng vốn độc', 'Their lips swell anyway, as peanuts are toxic'), q('Phần lớn mọi người ăn đậu phộng có sao không?', 'Are most people harmed by peanuts?')],
              [q('Lần này không sao, nhưng chắc chắn lần sau sẽ bị nặng', 'Fine this time, but it will surely be a bad reaction the next time'), q('Có phải ai ăn đậu phộng rồi cũng thành dị ứng không?', 'Does each person who eats peanuts become allergic?')],
              [q('Không bị dị ứng, vì chưa có gì để kích tế bào mast', 'No allergy, as nothing is there to set off the mast cells'), q('Thiếu kháng thể ấy thì chuỗi phản ứng đứt ngay từ đầu.', 'Without that antibody the chain breaks at the start.'), true],
              [q('Bị sốt mấy hôm rồi mới khỏi', 'A fever for a few days, and then recovery'), q('Sốt có nằm trong chuỗi phản ứng dị ứng không?', 'Is fever part of the allergic chain?')]
            ],
            q('Khó ở chỗ mình không nhìn thấy kháng thể. Có người lỡ được “ghi sổ” qua da hay bụi mà không hay, nên lần ăn đầu tiên đã phản ứng.', 'The trouble is that you cannot see antibodies. Some people were primed through skin or dust without knowing, and react the first time they eat it.'),
            { svg: figP2, alt: q('Củ đậu phộng.', 'A peanut.') }),
          mc('b11al-p3', 'explain',
            q('Bạn bị phản vệ đang nằm. Có người định đỡ bạn đứng dậy, dìu đi bộ ra cổng đón xe. Vì sao không được?', 'A friend with anaphylaxis is lying down. Someone wants to get them up and walk them to the gate. Why not?'),
            [
              [q('Vì đi ra ngoài nắng thì người sẽ bị ngứa nhiều hơn', 'Because out in the sun the itching will be worse'), q('Ngứa có phải là điều đáng sợ nhất lúc này không?', 'Is itching the worst danger right now?')],
              [q('Vì huyết áp đang tụt, đứng lên thì máu không về đủ tim', 'Because blood pressure is falling, and standing leaves the heart short of blood'), q('Đã có người ngã xuống và mất chỉ vì đứng dậy.', 'People have collapsed and died just from standing up.'), true],
              [q('Vì đi bộ thì thức ăn trong bụng bị xóc lên, làm bạn nôn ra', 'Because walking shakes up the food in the stomach, and that will make your friend throw up'), q('Nguy nhất lúc này là bụng hay là máu lên não?', 'Which is the greater danger, the stomach or blood to the brain?')],
              [q('Vì xe cấp cứu không đón người đang đi đứng được', 'Because an ambulance will not take someone who can still walk'), q('Nhân viên cấp cứu có vào tận nơi được không?', 'Can the ambulance crew come to the patient?')]
            ],
            q('Cho bạn nằm. Nếu khó thở thì cho ngồi, duỗi chân. Kể cả khi tiêm xong thấy đỡ cũng không đứng dậy, chờ nhân viên cấp cứu.', 'Keep them lying down. If breathing is hard, let them sit with legs out. Even if they feel better after the injection, no standing up: wait for the crew.'),
            { svg: figP3, alt: q('Người đang nằm.', 'A person lying down.') }),
          {
            id: 'b11al-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trường có 900 học sinh, 4% bị dị ứng thức ăn. Cứ ba bạn dị ứng thì một bạn dị ứng tôm cua. Có bao nhiêu bạn dị ứng tôm cua?', 'A school has 900 pupils and 4% have a food allergy. A third of those are allergic to shellfish. How many pupils is that?'),
            figure: { svg: figP4, alt: q('Các bạn học sinh và con tôm.', 'Pupils and a shrimp.') },
            answer: 12, tolerance: 0, unit: q('bạn', 'pupils'),
            commonErrors: [
              { value: 36, feedback: q('Đó là số bạn dị ứng thức ăn nói chung. Bao nhiêu phần trong đó là tôm cua?', 'That is all food allergies. What part of them is shellfish?') },
              { value: 300, feedback: q('Con chia ba cả trường. Có phải ai cũng dị ứng không?', 'You split the whole school by three. Does the whole school have allergies?') }
            ],
            wrongFeedback: q('4% của cả trường là mấy bạn?', 'How many pupils is 4% of the school?'),
            hint: q('4% của 900 là 36.', '4% of 900 is 36.'),
            explain: q('4% của 900 là 36, 36 : 3 = 12 bạn. Mỗi khối lớp có vài bạn như vậy, nên trước khi mời đồ ăn, hỏi một câu là quý lắm.', '4% of 900 is 36, and 36 : 3 = 12 pupils. That is a few in each year, so asking before you share food is a real kindness.')
          },
          {
            id: 'b11al-p5', type: 'order', kind: 'predict',
            prompt: q('Dị ứng hình thành thế nào? Xếp theo thứ tự.', 'How does an allergy come about? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Protein lạ lọt vào người lần đầu', 'A strange protein gets in for the first time') },
              { text: q('Cơ thể làm kháng thể IgE nhắm vào nó', 'The body makes IgE antibodies against it') },
              { text: q('IgE cắm lên mặt tế bào mast', 'IgE plugs into the surface of mast cells') },
              { text: q('Gặp lại protein ấy, tế bào mast xả histamine', 'Meeting it again, mast cells dump histamine') }
            ],
            wrongFeedback: q('Chưa gặp protein ấy thì cơ thể biết làm kháng thể chống cái gì?', 'Before meeting it, how would the body know what to aim at?'),
            hint: q('Lọt vào, làm IgE, cắm, xả.', 'Gets in, makes IgE, plugs in, dumps.'),
            explain: q('Ba bước đầu không gây khó chịu gì. Vì vậy người ta hay nói: lần trước ăn có sao đâu.', 'The first three steps cause no discomfort at all. That is why people say: last time it was fine.')
          },
          mc('b11al-p6', 'compute',
            q('Có 200 người tự cho là mình dị ứng thức ăn. Bác sĩ thử kĩ thì chỉ 35% đúng là dị ứng. Bao nhiêu người đang kiêng oan?', '200 people believe they have a food allergy. Careful tests show that just 35% do. How many are avoiding food for nothing?'),
            [
              [q('130 người', '130 people'), q('35% là 70 người. 200 − 70 = 130.', '35% is 70 people. 200 − 70 = 130.'), true],
              [q('70 người', '70 people'), q('Đó là số người dị ứng thật. Đề hỏi ai?', 'Those are the truly allergic ones. Who is asked about?')],
              [q('165 người', '165 people'), q('Con lấy số người trừ số phần trăm. Hai thứ ấy có trừ nhau được không?', 'You took a percentage from people. Can those be subtracted?')],
              [q('270 người', '270 people'), q('Nhiều hơn cả số người tới khám rồi. Cộng hay trừ?', 'That is more than came to be tested. Add or subtract?')]
            ],
            q('Kiêng oan thì thiếu chất, nhất là trẻ nhỏ. Nhưng cũng đừng tự ăn thử ở nhà: việc thử phải có bác sĩ đứng cạnh.', 'Avoiding food for nothing can leave you short of nutrients, above all small children. Yet never test it yourself at home: a doctor must be there.'),
            { svg: figP6, alt: q('Người tới khám và tờ kết quả.', 'Patients and a result sheet.') })
        ]
      },
      apply: {
        intro: q('Viên kẹo có đậu phộng, bánh mì cháy, và lời khuyên của bà.', 'A sweet with peanuts, burnt toast, and a tip from Grandma.'),
        questions: [
          mc('b11al-a1', 'real-world',
            q('Bạn cùng lớp dị ứng đậu phộng, lỡ ăn kẹo. Môi sưng, thở khò khè, choáng. Cặp bạn có bút tiêm adrenaline. Con làm gì?', 'A classmate allergic to peanuts ate a sweet by mistake. Lips swell, breath wheezes, they feel faint. There is an adrenaline pen in their bag. What do you do?'),
            [
              [q('Gọi thầy cô tới tiêm bút ngay, gọi 115, cho bạn nằm yên', 'Get a teacher to use the pen at once, call 115, keep them lying still'), q('Tiêm sớm cứu mạng. Bút tiêm vào mặt ngoài đùi, qua quần cũng được.', 'Early use saves lives. The pen goes into the outer thigh, even through clothes.'), true],
              [q('Cho bạn uống nhiều nước rồi chờ xem có đỡ không', 'Give them lots of water and wait to see'), q('Đường thở đang hẹp dần, chờ được bao lâu?', 'The airway is narrowing. How long can you wait?')],
              [q('Dìu bạn đi bộ xuống phòng y tế ở tầng dưới', 'Walk them down to the sick room on the floor below'), q('Đang choáng mà đứng dậy thì máu lên não ra sao?', 'Faint and standing up, what happens to blood to the brain?')],
              [q('Móc họng cho bạn nôn hết kẹo ra', 'Make them throw up the sweet'), q('Protein đã vào máu rồi thì nôn có lấy lại được không?', 'Once the protein is in the blood, can vomiting get it back?')]
            ],
            q('Không có bút thì gọi 115 ngay và cho nằm. Sau 5 phút chưa đỡ mà có bút thứ hai, người lớn có thể tiêm tiếp. Dù đỡ rồi vẫn phải vào viện, vì cơn thứ hai có thể tới sau vài giờ.', 'With no pen, call 115 at once and lie them down. If there is no improvement after 5 minutes and there is another pen, an adult may use it. Even if they recover they must go to hospital, as a second wave can come hours later.'),
            { svg: figA1, alt: q('Bạn bị phản vệ và bút tiêm.', 'A friend in trouble and an adrenaline pen.') }),
          mc('b11al-a2', 'connect',
            q('Bố nướng bánh hơi cháy. Chuông báo cháy hú vang, vòi trên trần xối nước ướt cả nhà. Chuyện này giống điều gì trong bài?', 'Dad burns some toast. The fire alarm howls and the ceiling sprinklers soak the house. What in the lesson is this like?'),
            [
              [q('Sốt khi bị cúm', 'A fever with the flu'), q('Lúc bị cúm có kẻ địch thật không?', 'With flu, is there a real enemy?')],
              [q('Da chặn vi khuẩn', 'Skin keeping bacteria out'), q('Da có làm hại mình khi chặn không?', 'Does skin hurt you while doing its job?')],
              [q('Không tiêu hoá được đường sữa', 'Being unable to digest milk sugar'), q('Thiếu enzyme thì có chuông báo nào kêu không?', 'Does lacking an enzyme set off any alarm?')],
              [q('Dị ứng với phấn hoa', 'Being allergic to pollen'), q('Chẳng có cháy, mà cái hại là do hệ thống báo động gây ra.', 'There was no fire: the damage came from the alarm system.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tắt chuông là xong. Còn chuỗi phản ứng trong người thì tự lan, phải có thuốc mới dừng kịp.', 'The picture breaks at one point: you can switch an alarm off. The chain in the body spreads by itself and needs medicine to stop it in time.'),
            { svg: figA2, alt: q('Lò nướng bốc khói và chuông báo cháy.', 'A smoking toaster and a fire alarm.') }),
          {
            id: 'b11al-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nói: “Dị ứng tôm thì ngày nào cũng ăn một chút cho quen, ngày xưa ai cũng vậy.” Con nói gì với bà?', 'Grandma says: “With a shrimp allergy, eat a little each day to get used to it. That is what we did.” What do you say?'),
            figure: { svg: figA3, alt: q('Con tôm.', 'A shrimp.') },
            points: [
              q('Lần sau có thể nặng hơn nhiều, không đoán được.', 'Next time may be far worse, with no warning.'),
              q('Tập quen dần chỉ làm với bác sĩ.', 'Getting used to it is done with doctors.'),
              q('Đi khám để biết đúng dị ứng gì.', 'See a doctor to learn the exact cause.')
            ],
            model: q('Bà ơi, cách tập quen dần có thật, nhưng bác sĩ làm ở bệnh viện, đong từng chút và có sẵn thuốc cấp cứu. Ở nhà mình không đo được. Lần trước chỉ ngứa, lần sau có thể khó thở. Mình đi khám xem đúng là dị ứng gì đã nha bà.', 'Grandma, getting used to it bit by bit is real, but doctors do it in hospital, measuring each tiny dose with emergency medicine at hand. We cannot do that at home. Last time it was an itch, next time it could be breathing. Let us see a doctor first to find the exact cause.'),
            explain: q('Ngày xưa cũng có người mất vì chuyện này, chỉ là ít ai biết gọi tên. Bà thương cháu nên mới bày cách, con cứ nói nhẹ nhàng.', 'In the old days people died of this too, but few could name it. Grandma means well, so speak gently.')
          }
        ],
        mission: q('Hỏi cả nhà: có ai từng nổi mẩn, sưng môi hay khó thở sau khi ăn, uống thuốc hoặc bị đốt không? Ghi thành một tờ giấy, dán ở tủ thuốc, và chép vào sổ khám. Lần sau đi viện, đưa tờ ấy cho bác sĩ.', 'Ask the family: has anybody had a rash, swollen lips or trouble breathing after food, medicine or a sting? Write it on a sheet, stick it on the medicine cupboard and copy it into the health book. Show it at your next hospital visit.')
      },
      review: {
        cards: [
          { id: 'b11al-r1', front: q('Dị ứng là gì?', 'What is an allergy?'), back: q('Hệ miễn dịch phản ứng quá mạnh với thứ vô hại.', 'Immunity overreacting to something harmless.') },
          { id: 'b11al-r2', front: q('Vì sao lần đầu thường không sao?', 'Why is the first time mostly fine?'), back: q('Lúc ấy cơ thể mới bắt đầu làm kháng thể IgE.', 'The body is just starting to make IgE.') },
          { id: 'b11al-r3', front: q('Chất nào gây ngứa, sưng?', 'What causes itching and swelling?'), back: q('Histamine do tế bào mast xả ra.', 'Histamine dumped by mast cells.') },
          { id: 'b11al-r4', front: q('Phản vệ thì làm gì?', 'What do you do in anaphylaxis?'), back: q('Tiêm adrenaline ngay, gọi 115, cho nằm.', 'Adrenaline at once, call 115, lie them down.') },
          { id: 'b11al-r5', front: q('Sôi bụng vì sữa có phải dị ứng không?', 'Is a rumbling belly from milk an allergy?'), back: q('Thường là do thiếu enzyme, không phải dị ứng.', 'Mostly a missing enzyme, not an allergy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
