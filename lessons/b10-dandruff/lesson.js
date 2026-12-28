/* Lesson: b10-dandruff — Gàu: nấm men Malassezia, lipase, oleic acid, da thay lớp nhanh (Sinh học 10, vi sinh vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-dandruff/scalp-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', PU = '#7c3aed', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function yeast(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="7" fill="' + PU + '" stroke="' + INK + '" stroke-width="2"/>' + '<ellipse cx="' + (x + 9) + '" cy="' + (y - 6) + '" rx="4" ry="4" fill="' + PU + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function skin(y) { return rect(56, y, 96, 112 - y, SK, 3); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 13) + ',' + (y + 4) + ' ' + x + ',' + (y + 9) + ' Q' + (x - 13) + ',' + (y + 4) + ' ' + x + ',' + (y - 13) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y) { return rect(x - 15, y + 14, 30, 58, BL, 5) + rect(x - 8, y, 16, 14, DG, 2) + rect(x - 10, y + 32, 20, 18, WH, 2); }
  function face(x, y, c) { return ball(x, y, 17, SK) + path('M' + (x - 17) + ',' + (y - 4) + ' Q' + x + ',' + (y - 30) + ' ' + (x + 17) + ',' + (y - 4), INK, 8) + path(c ? 'M' + (x - 7) + ',' + (y + 8) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 7) + ',' + (y + 8) : 'M' + (x - 7) + ',' + (y + 11) + ' Q' + x + ',' + (y + 5) + ' ' + (x + 7) + ',' + (y + 11), INK, 3); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<path d="M56,106 Q60,58 104,54 Q148,58 152,106 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="4"/>' + rect(74, 74, 7, 5, WH, 1, WH, 1) + rect(92, 68, 6, 5, WH, 1, WH, 1) + rect(116, 70, 7, 5, WH, 1, WH, 1) + rect(130, 82, 6, 5, WH, 1, WH, 1) + rect(84, 90, 6, 5, WH, 1, WH, 1) + ball(104, 34, 16, SK) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figShed = centred(skin(70) + rect(62, 54, 20, 8, WH, 2) + rect(90, 54, 20, 8, WH, 2) + rect(118, 54, 20, 8, WH, 2) + rect(72, 32, 14, 6, WH, 2) + rect(108, 26, 14, 6, WH, 2) + path('M142,46 V22 M135,30 L142,21 L149,30', DG, 4), 96);
  var figOil = centred(skin(62) + path('M84,106 V18 M124,106 V18', INK, 6) + ball(104, 88, 11, YL) + drop(104, 48), 96);
  var figYeast = centred(skin(74) + yeast(72, 60) + yeast(100, 58) + yeast(128, 60) + yeast(86, 36) + yeast(116, 34), 96);

  /* learning part 2 */
  var figCut = centred(drop(74, 44) + path('M94,40 H112 M104,32 L113,40 L104,48', DG, 4) + path('M122,26 H150 M122,40 H150', BL, 5) + path('M122,54 L136,62 L150,54', RD, 5) + yeast(100, 92), 91);
  var figIrritate = centred(skin(66) + path('M68,24 L80,32 L92,24 M116,24 L128,32 L140,24', RD, 5) + path('M80,42 V56 M73,49 L80,57 L87,49 M128,42 V56 M121,49 L128,57 L135,49', RD, 4) + path('M66,88 Q76,78 86,88 Q96,98 106,88 Q116,78 126,88 Q136,98 144,88', RD, 4), 96);
  var figFlake = centred(skin(78) + '<path d="M66,50 L104,40 L140,48 L132,64 L92,68 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,48 L90,66 M104,42 L110,66 M122,46 L124,64', GY, 3), 96);

  /* learning part 3 */
  var figFriends = centred(face(78, 50, true) + face(130, 50, true) + path('M70,96 L78,104 L92,88 M122,96 L130,104 L144,88', GN, 5), 96);
  var figCare = centred(bottle(78, 24) + rect(110, 34, 36, 62, WH, 3) + path('M128,48 V82 M111,65 H145', RD, 8), 95);

  /* questions */
  var figC1 = card(ball(104, 26, 13, SK) + path('M104,40 V78 L90,108 M104,78 L118,108 M80,56 H128', INK, 6) + sep(172) + ques(286, 84), 126);
  var figC2 = card(bottle(80, 26) + ball(128, 62, 22, WH) + path('M128,62 V48 M128,62 L138,68', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(face(94, 66, false) + path('M120,30 L132,46 M130,26 L142,42 M140,24 L150,38', RD, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(skin(78) + bottle(104, 6) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(78, 56, 13, SK) + path('M78,70 V92 L70,106 M78,92 L86,106', INK, 5) + ball(130, 32, 14, SK) + path('M130,48 V82 L120,106 M130,82 L140,106', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(yeast(98, 64) + path('M60,20 H146 V104 H60 Z', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bottle(82, 26) + '<path d="M116,70 H146 L140,98 H122 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(face(78, 60, true) + rect(112, 42, 34, 60, YL, 3) + path('M129,54 Q140,72 129,86 Q118,72 129,54', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M56,64 H152 M68,64 V106 M140,64 V106', BR, 7) + '<ellipse cx="104" cy="56" rx="24" ry="5" fill="' + YL + '" stroke="' + INK + '" stroke-width="2"/>' + ball(72, 40, 4, INK) + ball(88, 30, 4, INK) + ball(120, 30, 4, INK) + ball(138, 42, 4, INK) + sep(172) + ques(286, 84), 126);
  var figA3 = card(face(72, 66, false) + face(136, 46, true) + sep(172) + ques(286, 84), 126);
  var figSummary = figFlake;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-dandruff',
    version: 1,
    minutes: 45,
    summary: q('Một loài nấm men sống trên da đầu, ăn dầu của da và thải ra oleic acid. Da nhạy cảm bị rát, thay lớp quá nhanh, tróc thành mảng: đó là gàu.', 'A yeast lives on the scalp, eats skin oil and leaves oleic acid. Touchy skin gets sore, renews too fast and comes off in flakes: dandruff.'),
    terms: [q('nấm men', 'yeast'), q('bã nhờn', 'sebum'), q('lipase', 'lipase'), q('gàu', 'dandruff')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Những điều thú vị', verified: '2026-12-27', title: q('Gội đầu thường xuyên mà vẫn có gàu, tại sao?', 'Why dandruff even with regular washing? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Rbw8dVLUfwE' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Gàu do đâu, làm sao cho hết? (tiếng Anh)', 'What causes dandruff, and how do you get rid of it?'), url: 'https://www.youtube.com/watch?v=x6DUOokXZAo' }
    ],
    steps: {
      hook: {
        scenario: q('Nam gội đầu đều đặn, tóc thơm phức. Vậy mà mặc áo đen một buổi là hai vai lấm tấm trắng, phủi rồi lại có. Có bạn nói nhỏ: “Chắc ở dơ.”', 'Nam washes regularly and smells of shampoo. Yet after one morning in a black shirt, both shoulders are dotted with white. Brush it off and more appears. Someone whispers, “Must be dirty.”'),
        prompt: q('Mấy vụn trắng đó từ đâu ra?', 'Where do those white bits come from?'),
        figure: { svg: figHook, alt: q('Vai áo đen có vụn trắng.', 'A black shirt with white flakes.') },
        options: [
          { text: q('Dầu gội xả chưa sạch', 'Shampoo left in the hair') },
          { text: q('Bụi trong lớp bay vào', 'Dust from the classroom') },
          { text: q('Da đầu bong ra quá nhanh', 'Scalp skin coming off too fast') }
        ],
        answer: 2,
        reveal: q('Đó là da chết, dính thành mảng. Thủ phạm chính là một loài nấm men nhỏ xíu sống nhờ dầu trên da đầu. Gần như ai cũng có nó, sạch hay dơ gì cũng vậy. Có người da chịu được, có người da phản ứng, và người đó có gàu.', 'They are dead skin, stuck in flakes. The main culprit is a tiny yeast that lives on scalp oil. Nearly everyone has it, clean or not. Some people’s skin puts up with it, some people’s skin reacts, and those people get dandruff.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-dandruff/scalp-lab',
        tasks: [
          { id: 'b10gu-t1', auto: true, text: q('Mở Gàu đỡ hay nặng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Better or worse dandruff. Get 4 cases right on the first guess.') },
          { id: 'b10gu-t2', auto: true, text: q('Mở Ở nhà hay đi khám. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Home or doctor. Get 4 cases right on the first guess.') },
          { id: 'b10gu-t3', auto: false, text: q('Đọc nhãn chai dầu gội ở nhà. Tìm coi phải để trên đầu bao lâu, có ghi trị gàu không, rồi đánh dấu.', 'Read the shampoo label at home. Find how long to leave it on and whether it treats dandruff, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Da đầu và một vị khách', 'The scalp and a guest'), items: [
              { svg: figShed, alt: q('Tế bào da chết rời ra từng hạt.', 'Dead skin cells leaving one by one.'), text: q('Da **luôn thay lớp**. Tế bào chết rời ra **từng hạt li ti**, mắt không thấy.', 'Skin **renews itself all the time**. Dead cells leave **one tiny speck at a time**, too small to see.') },
              { svg: figOil, alt: q('Tuyến dầu cạnh chân tóc.', 'An oil gland by a hair root.'), text: q('Cạnh chân tóc có **tuyến bã nhờn** tiết **dầu**, giữ da và tóc khỏi khô.', 'Beside each hair root an **oil gland** makes **sebum**, which keeps skin and hair from drying out.') },
              { svg: figYeast, alt: q('Nấm men trên da.', 'Yeast cells on skin.'), text: q('Trên da hầu hết mọi người có nấm men **Malassezia**. Nó sống nhờ **dầu của da**.', 'On nearly everyone’s skin lives a yeast called **Malassezia**. It feeds on **skin oil**.') }
          ] },
          { type: 'check', question: mc('b10gu-c1', 'predict',
            q('Loài nấm này không tự làm được chất béo, phải lấy từ da mình. Vậy trên người nó đông nhất ở đâu?', 'This yeast cannot make its own fat; it takes it from our skin. So where on the body is it most crowded?'),
            [
              [q('Lòng bàn tay', 'The palms'), q('Lòng bàn tay có tuyến dầu không?', 'Have palms got oil glands?')],
              [q('Da đầu, mặt và lưng trên', 'The scalp, face and upper back'), q('Đó là mấy chỗ da tiết nhiều dầu.', 'Those are the oilier patches of skin.'), true],
              [q('Móng chân', 'The toenails'), q('Móng có tiết dầu không?', 'Do nails make oil?')],
              [q('Trong túi quần, vì ở đó có tiền để đi mua đồ ăn vặt', 'In your trouser pocket, where there is money for snacks'), q('Nấm có đi mua đồ không?', 'Do yeasts go shopping?')]
            ],
            q('Vì vậy gàu hay thấy ở da đầu, có khi ở cả lông mày và cánh mũi.', 'That is why flakes show on the scalp, and sometimes in eyebrows and beside the nose.'),
            { svg: figC1, alt: q('Hình một người.', 'A person.') }) },
          { type: 'chain', title: q('Từ dầu tới vụn trắng', 'From oil to white flakes'), items: [
              { svg: figCut, alt: q('Giọt dầu bị cắt thành các mảnh.', 'An oil drop cut into pieces.'), text: q('Nấm tiết **lipase** cắt dầu ra **acid béo**. Nó ăn vài loại, bỏ lại **oleic acid**.', 'The yeast’s **lipase** cuts oil into **fatty acids**. It eats some and leaves **oleic acid** behind.') },
              { svg: figIrritate, alt: q('Acid ngấm vào da, da đỏ rát.', 'Acid sinking into sore skin.'), text: q('Ở **một số người**, oleic acid ngấm vào làm da **rát, ngứa**. Da vội vàng **thay lớp mới**.', 'In **some people** oleic acid sinks in and makes skin **sore and itchy**. The skin rushes to **replace itself**.') },
              { svg: figFlake, alt: q('Một mảng da bong lên.', 'A flake of skin lifting off.'), text: q('Thay nhanh quá, tế bào **chưa kịp rời nhau**, bong ra cả **mảng**. Bây giờ thì mắt thấy: **gàu**.', 'Renewed too fast, cells **have no time to separate** and lift off in **flakes** you can see: **dandruff**.') }
          ] },
          { type: 'check', question: mc('b10gu-c2', 'explain',
            q('Nhãn dầu gội trị gàu dặn: thoa lên, để yên khoảng năm phút rồi hãy xả. Vì sao phải đợi?', 'A dandruff shampoo says: lather, leave for about five minutes, then rinse. Why wait?'),
            [
              [q('Để tóc kịp mọc dài', 'To let hair grow'), q('Năm phút thì tóc dài thêm được bao nhiêu?', 'How much does hair grow in five minutes?')],
              [q('Để tốn nước hơn', 'To use more water'), q('Đợi thì có xả thêm nước không?', 'Does waiting use water?')],
              [q('Để thuốc kịp chạm tới nấm trên da', 'To let the medicine reach the yeast on the skin'), q('Xả liền thì thuốc trôi hết xuống cống.', 'Rinse at once and it all goes down the drain.'), true],
              [q('Để dầu gội kể cho tóc nghe hết một câu chuyện cổ tích', 'So the shampoo can finish telling the hair a fairy tale'), q('Dầu gội có biết kể chuyện không?', 'Can shampoo tell stories?')]
            ],
            q('Mỗi loại dặn một kiểu, nên đọc nhãn chai của mình. Đừng để bọt vào mắt.', 'Each kind differs, so read your own bottle. Keep the foam out of your eyes.'),
            { svg: figC2, alt: q('Chai dầu gội và đồng hồ.', 'A shampoo bottle and a clock.') }) },
          { type: 'chain', title: q('Sống yên với nó', 'Getting along with it'), items: [
              { svg: figFriends, alt: q('Hai bạn vui vẻ bên nhau.', 'Two happy friends.'), text: q('Gàu **không lây** và **không phải do ở dơ**. Ít gội thì dễ thấy hơn. **Căng thẳng**, trời lạnh làm nó nặng thêm.', 'Dandruff is **not catching** and **not caused by being dirty**. It shows more if you seldom wash. **Stress** and cold make it worse.') },
              { svg: figCare, alt: q('Chai dầu gội và dấu y tế.', 'Shampoo and a medical cross.'), text: q('Dùng **dầu gội trị gàu** đều một tháng. Không đỡ, hoặc da **đỏ, sưng**, thì **đi khám**.', 'Use **dandruff shampoo** regularly for a month. If it does not ease, or skin is **red and swollen**, **see a doctor**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói về nấm, dầu và da nhạy cảm. Thời tiết, di truyền, bệnh da khác cũng góp phần.', 'We cover yeast, oil and touchy skin. Weather, genes and other skin conditions matter too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thức ăn của nấm là gì, và da phản ứng ra sao?', 'Ask: what does the yeast eat, and how does the skin react?') },
        keyPoints: [
          { svg: figYeast, alt: q('Hầu như ai cũng có loài nấm này.', 'Nearly everyone has this yeast.'), text: q('Có nó chưa chắc có gàu.', 'Having it need not mean dandruff.') },
          { svg: figCut, alt: q('Nấm cắt dầu, để lại oleic acid.', 'It cuts oil and leaves oleic acid.'), text: q('Chất này làm da nhạy bị rát.', 'That makes touchy skin sore.') },
          { svg: figFlake, alt: q('Da thay quá nhanh thì bong thành mảng.', 'Skin renewed too fast comes off in flakes.'), text: q('Không lây, không phải ở dơ.', 'Not catching, not about dirt.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Con đã biết vi sinh vật cần thức ăn mới đông lên được. Trên da đầu, thức ăn đó là dầu của chính mình.', 'You know microbes need food to multiply. On the scalp that food is your own oil.') }
        ]
      },
      practice: {
        questions: [
          mc('b10gu-p1', 'find-error',
            q('Bạn nói: “Có gàu là do lười gội. Cứ chà thật mạnh, cào cho tróc hết là xong.” Nhầm ở đâu?', 'A friend says, “Dandruff comes from lazy washing. Scrub hard, scrape it all off, and that’s it.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sao có người gội mỗi ngày mà vẫn có gàu?', 'Then why do some daily washers have it?')],
              [q('Phải nói là đừng bao giờ gội', 'It should say never wash at all'), q('Dầu và keo đọng lại thì da có dễ chịu không?', 'Does skin like a build-up of oil and spray?')],
              [q('Phải nói là nhờ chim sẻ tới mổ từng hạt cho sạch', 'It should say to ask sparrows to peck off each flake'), q('Chim sẻ có ăn gàu không?', 'Do sparrows eat dandruff?')],
              [q('Gốc là nấm và da nhạy; cào chỉ làm xước da', 'The root is yeast and touchy skin; scraping just hurts it'), q('Mảng tróc rồi lại có mảng mới.', 'Scrape one flake off and a new one forms.'), true]
            ],
            q('Gội nhẹ bằng đầu ngón tay, đúng loại dầu gội, đều đặn. Vậy hiệu quả hơn chà mạnh.', 'Wash gently with fingertips, the right shampoo and a regular habit. That beats hard scrubbing.'),
            { svg: figP1, alt: q('Bạn đang cào đầu.', 'Someone scratching their head.') }),
          mc('b10gu-p2', 'what-if',
            q('Giả sử Lan dùng dầu gội trị gàu một tháng, hết hẳn, rồi ngưng luôn. Chuyện gì dễ xảy ra?', 'Suppose Lan uses dandruff shampoo for a month, gets quite clear, then stops for good. What is likely?'),
            [
              [q('Hết gàu suốt đời', 'No dandruff for life'), q('Da đầu Lan có ngưng tiết dầu không?', 'Has Lan’s scalp stopped making oil?')],
              [q('Tóc rụng sạch', 'All the hair falls out'), q('Ngưng dầu gội thì tóc có mất chân không?', 'Does stopping a shampoo uproot hair?')],
              [q('Sau một thời gian gàu quay lại', 'After a while the dandruff returns'), q('Nấm vẫn còn đó, dầu vẫn có mỗi ngày.', 'The yeast is still there, and so is the daily oil.'), true],
              [q('Chai dầu gội nhớ Lan quá nên nửa đêm nhảy lò cò vào phòng tìm', 'The bottle misses Lan and hops into the bedroom at midnight'), q('Chai có chân để nhảy không?', 'Can a bottle hop?')]
            ],
            q('Nhiều người vẫn gội loại đó thưa thưa, chừng một tuần một lần, để giữ cho êm.', 'Many people keep using it now and then, perhaps once a week, to keep things calm.'),
            { svg: figP2, alt: q('Chai dầu gội trên da đầu.', 'Shampoo above the scalp.') }),
          mc('b10gu-p3', 'explain',
            q('Con nít tiểu học ít có gàu. Tới tuổi dậy thì mới hay gặp. Vì sao?', 'Primary school children seldom have dandruff. It shows up more at puberty. Why?'),
            [
              [q('Vì tuổi đó học nhiều hơn', 'Teens study more'), q('Học bài có tạo ra dầu trên da không?', 'Does homework put oil on skin?')],
              [q('Hormone làm da đầu tiết nhiều dầu hơn', 'Hormones make the scalp oilier'), q('Thêm dầu là thêm thức ăn cho nấm.', 'More oil means more food for the yeast.'), true],
              [q('Vì tóc dài hơn', 'Their hair is longer'), q('Con nít tóc dài thì sao?', 'What about long-haired children?')],
              [q('Vì đội nón bảo hiểm', 'They wear helmets'), q('Người không đội nón có bị không?', 'Do people without helmets get it?')]
            ],
            q('Đó là chuyện bình thường của tuổi lớn, cũng như mụn vậy, không có gì xấu hổ.', 'It is a normal part of growing up, like spots, and nothing to be ashamed of.'),
            { svg: figP3, alt: q('Trẻ nhỏ và thiếu niên.', 'A small child and a teenager.') }),
          {
            id: 'b10gu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong đĩa nuôi có 500 tế bào nấm. Giả sử cứ 8 giờ số tế bào tăng gấp đôi. Sau 24 giờ có bao nhiêu tế bào?', 'A dish holds 500 yeast cells. Suppose the number doubles every 8 hours. How many cells after 24 hours?'),
            figure: { svg: figP4, alt: q('Đĩa nuôi có nấm.', 'A dish with yeast.') },
            answer: 4000, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 1500, feedback: q('Con nhân với số lần tăng. Mỗi lần gấp đôi thì phép tính nào lặp lại?', 'You multiplied by the number of rounds. Which step repeats when things double?') },
              { value: 1000, feedback: q('Đó mới là một lần tăng. Trong thời gian đó có mấy lần?', 'That is one round. How many rounds fit in?') }
            ],
            wrongFeedback: q('Đếm xem có mấy lần tăng trong khoảng thời gian đó.', 'Count the rounds that fit in that time.'),
            hint: q('Mỗi lần nhân với hai, làm liên tiếp.', 'Multiply by two each round, one after another.'),
            explain: q('Trên da thật thì chậm hơn nhiều, vì dầu có hạn và nấm bị rửa trôi. Nhưng bỏ gội lâu thì chúng vẫn đông lên.', 'On real skin it is far slower: oil is limited and washing carries yeast off. Yet leave it long enough and numbers climb.')
          },
          {
            id: 'b10gu-p5', type: 'order', kind: 'predict',
            prompt: q('Từ một giọt dầu tới vụn trắng trên vai. Xếp thứ tự.', 'From a drop of oil to white flakes on a shoulder. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Da đầu tiết dầu', 'The scalp makes oil') },
              { text: q('Nấm cắt dầu, thải ra oleic acid', 'Yeast cuts the oil and leaves oleic acid') },
              { text: q('Da nhạy cảm bị rát, vội thay lớp mới', 'Touchy skin gets sore and hurries to renew itself') },
              { text: q('Tế bào chết dính mảng rồi rơi xuống', 'Dead cells stick in flakes and drop') }
            ],
            wrongFeedback: q('Nấm ăn cái gì? Thứ đó phải có trước.', 'What does the yeast eat? That must come first.'),
            hint: q('Dầu, cắt, rát, rơi.', 'Oil, cut, sore, drop.'),
            explain: q('Dầu gội trị gàu chủ yếu chen vào bước thứ hai: bớt nấm.', 'Dandruff shampoo mostly steps in at stage two: fewer yeasts.')
          },
          mc('b10gu-p6', 'compute',
            q('Chai dầu gội trị gàu 240 ml. Mỗi lần dùng 8 ml, mỗi tuần gội 2 lần. Chai đó dùng được bao lâu?', 'A dandruff shampoo bottle holds 240 ml. Each wash takes 8 ml, with 2 washes a week. How long will it last?'),
            [
              [q('15 tuần', '15 weeks'), q('Tìm số lần gội trước, rồi chia cho số lần mỗi tuần.', 'Find the number of washes, then divide by washes per week.'), true],
              [q('30 tuần', '30 weeks'), q('Đó là số lần gội. Mỗi tuần gội mấy lần?', 'That is the number of washes. How many per week?')],
              [q('60 tuần', '60 weeks'), q('Gội nhiều hơn thì chai mau hết hay lâu hết?', 'Does washing more make it last longer?')],
              [q('120 tuần', '120 weeks'), q('Con quên mất mỗi lần dùng bao nhiêu rồi.', 'You forgot how much each wash takes.')]
            ],
            q('Đủ lâu để biết nó có hợp với mình không. Thường thử chừng một tháng là thấy.', 'Long enough to know whether it suits you. A month is usually a fair test.'),
            { svg: figP6, alt: q('Chai dầu gội và ly đong.', 'A shampoo bottle and a measuring cup.') })
        ]
      },
      apply: {
        intro: q('Chai dầu hoả của Nam, cái bàn dính mật, và lời chọc ghẹo trong lớp.', 'Nam’s kerosene, a sticky table, and teasing in class.'),
        questions: [
          mc('b10gu-a1', 'real-world',
            q('Nam nghe mách: gội đầu bằng dầu hoả là hết gàu lẫn chí. Nam đã lấy chai dầu ra rồi. Con nói gì?', 'Nam has heard that washing hair in kerosene cures dandruff and lice, and has already fetched the bottle. What do you say?'),
            [
              [q('Cất đi, dầu hoả làm rát bỏng da và rất dễ cháy; ra nhà thuốc hỏi', 'Put it away: kerosene burns skin and catches fire easily; ask at a pharmacy'), q('Hơi dầu bốc lên gần bếp là bén lửa.', 'Its fumes can catch fire near a stove.'), true],
              [q('Pha loãng với nước rồi gội', 'Mix it with water first'), q('Dầu hoả có tan trong nước không?', 'Does kerosene mix with water?')],
              [q('Gội rồi xả thật kỹ', 'Use it, then rinse well'), q('Lúc còn trên đầu thì nó đã chạm vào đâu?', 'What has it touched before you rinse?')],
              [q('Gội xong xức thêm nước hoa cho thơm rồi đi thi hoa hậu của xóm', 'Use it, add perfume and enter the village beauty contest'), q('Thơm thì da có hết rát không?', 'Would perfume soothe burnt skin?')]
            ],
            q('Lỡ đổ lên đầu: tránh xa lửa, xả nhiều nước với xà phòng, thay áo. Da rát hay khó thở thì đi khám.', 'If it is already on: stay clear of flames, wash with plenty of soap and water, change clothes. See a doctor if skin burns or breathing is hard.'),
            { svg: figA1, alt: q('Bạn Nam và can dầu hoả.', 'Nam and a can of kerosene.') }),
          mc('b10gu-a2', 'connect',
            q('Bàn quán dính mật, kiến bu đầy. Cô chủ quét kiến đi mà mật vẫn chảy ra mỗi ngày, mai kiến lại tới. Giống điều gì trong bài?', 'Honey drips on a snack-bar table and ants swarm. The owner sweeps them off, but honey drips every day, so next day they are back. What in the lesson is this like?'),
            [
              [q('Da đầu bị rát rồi đỏ', 'The scalp getting sore'), q('Cái bàn có biết rát không?', 'Can a table feel sore?')],
              [q('Tế bào chết dính thành mảng', 'Dead cells sticking together'), q('Kiến có dính nhau thành mảng không?', 'Do ants stick in flakes?')],
              [q('Gàu không lây', 'Dandruff not being catching'), q('Chuyện này nói về lây hay về thức ăn?', 'Is this about catching, or about food?')],
              [q('Còn dầu làm thức ăn thì nấm còn trở lại', 'While there is oil to eat, the yeast comes back'), q('Dọn khách mà chưa dọn tiệc thì khách lại tới.', 'Clear the guests but not the feast, and they return.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mật thì khoá lại được, còn dầu trên da là thứ mình cần, giữ da khỏi khô nứt.', 'The picture breaks at one point: you can stop the honey, but skin needs its oil to keep from cracking.'),
            { svg: figA2, alt: q('Bàn dính mật và kiến.', 'A sticky table and ants.') }),
          {
            id: 'b10gu-a3', type: 'open', kind: 'explain',
            prompt: q('Mấy bạn chọc Lan: “Tuyết rơi kìa!”, rồi né không ngồi gần vì sợ lây. Con làm gì, nói gì?', 'Some classmates tease Lan: “Look, it’s snowing!” and shift away, afraid of catching it. What do you do and say?'),
            figure: { svg: figA3, alt: q('Một bạn buồn, một bạn cười.', 'A sad child and a smiling one.') },
            points: [
              q('Gàu không lây: ngồi gần hay chung bàn đều không sao.', 'Dandruff is not catching; sitting close is perfectly fine.'),
              q('Không phải ở dơ. Rất nhiều người có, nhất là tuổi mới lớn.', 'It is not about being dirty. Lots of people have it, teens above all.'),
              q('Đem cơ thể người khác ra giễu là làm bạn đau. Mình ngồi cạnh Lan.', 'Mocking someone’s body hurts. I go and sit beside Lan.')
            ],
            model: q('Con nói với mấy bạn: “Gàu không có lây, mà cũng không phải ở dơ. Mai mốt tụi mình ai cũng có thể bị.” Rồi con ngồi xuống cạnh Lan, nói chuyện khác cho vui. Lúc chỉ có hai đứa, nếu Lan muốn nghe thì con kể về dầu gội trị gàu. Còn bị chọc hoài thì tụi con báo cô.', 'I tell them, “Dandruff is not catching, and it is not about being dirty. Any of us could have it next.” Then I sit down by Lan and chat about something else. When it is just us, and if Lan wants, I mention dandruff shampoo. If the teasing goes on, we tell the teacher.'),
            explain: q('Biết đúng về một bệnh cũng là cách bảo vệ bạn mình.', 'Knowing the facts about a condition is one way to stand up for a friend.')
          }
        ],
        mission: q('Dán một miếng băng keo trong lên mu bàn tay, gỡ ra thật nhẹ rồi dán lên giấy đen. Soi dưới đèn, có kính lúp càng hay. Những hạt mờ mờ là tế bào da chết. Đoán trước: mu bàn tay hay khuỷu tay cho nhiều hơn? Da đang trầy thì đừng dán.', 'Press clear tape on the back of your hand, lift it very gently and stick it on black paper. Look under a lamp, with a magnifier if you have one. The faint specks are dead skin. Guess first: will hand or elbow give more? Do not try it on broken skin.')
      },
      review: {
        cards: [
          { id: 'b10gu-r1', front: q('Nấm gây gàu ăn gì?', 'What does the dandruff yeast eat?'), back: q('Dầu của da.', 'Skin oil.') },
          { id: 'b10gu-r2', front: q('Nó để lại chất gì làm da rát?', 'What does it leave that irritates skin?'), back: q('Oleic acid.', 'Oleic acid.') },
          { id: 'b10gu-r3', front: q('Vì sao thấy được gàu bằng mắt?', 'Why can you see dandruff?'), back: q('Tế bào chết dính thành mảng.', 'Dead cells stick in flakes.') },
          { id: 'b10gu-r4', front: q('Gàu có lây không?', 'Is dandruff catching?'), back: q('Không lây.', 'No, it is not.') },
          { id: 'b10gu-r5', front: q('Khi nào thì đi khám?', 'When should you see a doctor?'), back: q('Một tháng không đỡ, hoặc da đỏ sưng.', 'No better in a month, or red, swollen skin.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
