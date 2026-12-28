/* Lesson: c11-vanilla — Vani: vanillin, ba nhóm chức, nguồn tự nhiên và tổng hợp (Hoá học 11, hợp chất carbonyl, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-vanilla/group-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', BR = '#78350f', YL = '#facc15', CR = '#fef3c7', SK = '#fed7aa', LG = '#86efac';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hexa(x, y, c) { return '<path d="M' + x + ',' + (y - 22) + ' L' + (x + 19) + ',' + (y - 11) + ' V' + (y + 11) + ' L' + x + ',' + (y + 22) + ' L' + (x - 19) + ',' + (y + 11) + ' V' + (y - 11) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="10" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
  function mole(x, y) { return path('M' + x + ',' + (y - 22) + ' V' + (y - 36) + ' M' + (x - 19) + ',' + (y + 11) + ' L' + (x - 31) + ',' + (y + 18) + ' M' + (x + 19) + ',' + (y + 11) + ' L' + (x + 31) + ',' + (y + 18), INK, 4) + hexa(x, y, CR) + ball(x, y - 40, 7, RD) + ball(x - 34, y + 20, 7, BL) + ball(x + 34, y + 20, 7, GN); }
  function pod(x, c) { return '<path d="M' + x + ',20 Q' + (x + 14) + ',62 ' + x + ',106 Q' + (x - 12) + ',62 ' + x + ',20 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup() { return '<path d="M74,60 H134 L126,106 H82 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="4"/><path d="M72,58 Q72,22 104,22 Q136,22 136,58 Z" fill="' + CR + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup() + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figMole = centred(mole(104, 68), 96);
  var figNose = centred('<path d="M62,20 Q70,50 60,74 Q56,96 82,96 Q92,96 96,86" fill="none" stroke="' + INK + '" stroke-width="5"/>' + ball(84, 78, 6, RD) + ball(110, 60, 6, RD) + ball(126, 80, 6, RD) + ball(140, 54, 6, RD), 98);

  /* learning part 2 */
  var figFlower = centred('<path d="M104,62 Q84,20 104,16 Q124,20 104,62 Q146,38 150,58 Q146,74 104,62 Q128,104 104,110 Q80,104 104,62 Q62,74 58,58 Q62,38 104,62 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 62, 9, '#fde047'), 96);
  var figCure = centred(pod(74, LG) + path('M92,64 H116 M108,56 L117,64 L108,72', INK, 4) + pod(136, BR), 95);
  var figFactory = centred('<path d="M60,104 V66 L82,50 V66 L104,50 V66 H122 V24 H138 V66 H148 V104 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + rect(70, 78, 14, 12, YL, 1) + rect(96, 78, 14, 12, YL, 1) + rect(122, 78, 14, 12, YL, 1), 96);

  /* learning part 3 */
  var figMany = centred(ball(72, 34, 9, RD) + ball(100, 30, 7, BL) + ball(130, 38, 8, GN) + ball(82, 62, 7, YL) + ball(112, 60, 9, '#a855f7') + ball(140, 70, 6, RD) + ball(70, 92, 8, GN) + ball(100, 92, 7, SK) + ball(128, 98, 8, BL), 96);
  var figLabel = centred(rect(66, 22, 76, 84, '#ffffff', 4) + path('M78,40 H130 M78,56 H122 M78,72 H130 M78,88 H110', INK, 4), 96);
  var figPinch = centred(path('M64,30 H124 Q140,30 140,46 M140,46 Q142,60 128,60 H64', '#94a3b8', 5) + ball(84, 48, 4, CR) + ball(96, 50, 4, CR) + ball(90, 86, 4, CR) + path('M90,68 V76', INK, 3), 98);

  /* questions */
  var figC1 = card(rect(66, 46, 30, 58, CR, 4) + rect(114, 46, 30, 58, CR, 4) + rect(72, 32, 18, 14, INK, 2) + rect(120, 32, 18, 14, INK, 2) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(62, 34, 84, 66, '#92400e', 3) + rect(72, 40, 70, 54, '#fde68a', 1) + path('M107,42 V92', BR, 3) + sep(172) + ques(286, 84), 126);
  var figP1 = card(hexa(80, 64, CR) + hexa(130, 64, CR) + sep(172) + ques(286, 84), 126);
  var figP2 = card(hexa(104, 70, CR) + path('M104,48 V36', INK, 4) + ball(104, 28, 9, RD) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M62,62 H146 Q144,104 116,106 H92 Q64,104 62,62 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,50 Q76,40 84,30 Q92,20 84,12 M106,50 Q98,40 106,30 Q114,20 106,12 M128,50 Q120,40 128,30 Q136,20 128,12', '#94a3b8', 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(pod(78, BR) + pod(104, BR) + pod(130, BR) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M104,26 V104 M84,104 H124 M66,38 H142', INK, 5) + path('M66,38 L56,66 H78 Z M142,38 L130,66 H152 Z', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(88, 22, 32, 84, CR, 14) + rect(88, 22, 32, 18, RD, 6) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(74, 42, 13, YL) + path('M88,42 H142 M126,42 V54 M138,42 V54', '#a16207', 6) + ball(74, 88, 13, GY) + path('M88,88 H142 M126,88 V100 M138,88 V100', '#64748b', 6) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(64, 40, 80, 62, '#fbcfe8', 6) + path('M64,62 H144', RD, 5) + path('M104,40 V28', INK, 4) + ball(104, 22, 5, RD) + sep(172) + ques(286, 84), 126);
  var figSummary = figMole;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-vanilla',
    version: 1,
    minutes: 45,
    summary: q('Mùi vani chủ yếu do vanillin: vòng thơm mang nhóm aldehyde, phenol và ether. Lấy từ trái hay làm ở nhà máy thì vẫn là cùng một phân tử.', 'Vanilla scent is mostly vanillin: a ring with aldehyde, phenol and ether groups. From a pod or a factory, it is the same molecule.'),
    terms: [q('vanillin', 'vanillin'), q('nhóm chức', 'functional group'), q('tổng hợp', 'synthetic'), q('lignin', 'lignin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thế Giới Su Kem', verified: '2026-12-27', title: q('Vanillin có phải là toàn bộ hương vani?', 'Is vanillin the whole of vanilla? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=JbfWZvbkMZU' },
      { kind: 'video', lang: 'en', source: 'PBS Food', verified: '2026-12-27', title: q('Nguồn gốc bất ngờ của vani (tiếng Anh)', 'The surprising origins of vanilla'), url: 'https://www.youtube.com/watch?v=rfwe5weNpLw' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè, Nam ăn cây kem vani, vừa ăn vừa đọc vỏ. Đường, sữa, hương vanillin. Tìm hoài không thấy chữ “trái vani”. Vậy mà cây kem thơm lừng, y như ống vani bà hay cho vào chè.', 'One summer noon Nam reads the wrapper of his vanilla ice cream. Sugar, milk, vanillin. Nowhere does it say vanilla pods. Yet it smells lovely, just like the vanilla Grandma puts in sweet soup.'),
        prompt: q('Không có trái vani, sao kem vẫn thơm mùi vani?', 'No pods in it, so why does it smell of vanilla?'),
        figure: { svg: figHook, alt: q('Ly kem vani.', 'A cup of vanilla ice cream.') },
        options: [
          { text: q('Vì sữa để lạnh thì tự có mùi ấy', 'Chilled milk smells that way by itself') },
          { text: q('Vì vỏ kem được in bằng mực thơm', 'The wrapper is printed with scented ink') },
          { text: q('Vì chất tạo mùi có thể làm ra được', 'The scent substance can be manufactured') }
        ],
        answer: 2,
        reveal: q('Mùi vani chủ yếu đến từ một phân tử nhỏ tên là vanillin. Trái vani có nó, mà nhà máy cũng ghép được nó từ chất khác. Nguyên tử giống, cách nối giống, nên mũi nhận y như nhau. Trái thật còn thêm nhiều chất thơm khác, mùi đầy đặn hơn.', 'Vanilla scent comes mostly from one small molecule, vanillin. Pods contain it, and factories can build it from other things. Same atoms, same links, so the nose reads it the same. Real pods add many more scents and smell fuller.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-vanilla/group-lab',
        tasks: [
          { id: 'c11vn-t1', auto: true, text: q('Mở Nhóm nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which group is it. Get 4 cases right on the first guess.') },
          { id: 'c11vn-t2', auto: true, text: q('Mở Dùng vani. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using vanilla. Get 4 cases right on the first guess.') },
          { id: 'c11vn-t3', auto: false, text: q('Tìm trong bếp hai món có chữ “vanillin”, “vani” hay “hương vani” trên vỏ. Kể tên rồi đánh dấu.', 'Find two things in the kitchen whose label says vanillin, vanilla or vanilla flavour. Name them, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một phân tử, ba nhóm', 'One molecule, three groups'), items: [
              { svg: figMole, alt: q('Vòng thơm gắn ba nhóm.', 'A ring with three groups.'), text: q('**Vanillin** là một **vòng benzene** gắn ba nhóm: **–CHO**, **–OH** và **–OCH₃**.', '**Vanillin** is a **benzene ring** with three groups: **–CHO**, **–OH** and **–OCH₃**.') },
              { svg: figNose, alt: q('Phân tử bay vào mũi.', 'Molecules entering the nose.'), text: q('Phân tử nhỏ nên **bay hơi** được. Mũi nhận ra nó nhờ **hình dạng** và các **nhóm chức**.', 'Being small, it can **evaporate**. The nose knows it by its **shape** and **functional groups**.') }
          ] },
          { type: 'check', question: mc('c11vn-c1', 'predict',
            q('Hai lọ vanillin tinh khiết: một lọ lấy từ trái vani, một lọ làm ở nhà máy. Bịt mắt ngửi, con phân biệt được không?', 'Two jars of pure vanillin, one from pods, one from a factory. Blindfolded, can you tell them apart by smell?'),
            [
              [q('Được, lọ nhà máy hăng hơn', 'Yes, the factory jar is sharper'), q('Hai lọ tinh khiết chứa chất gì?', 'What is in each pure jar?')],
              [q('Không, hai lọ thơm y nhau', 'No, both smell alike'), q('Cùng một phân tử thì khớp cùng những chỗ nhận mùi.', 'The same molecule fits the same smell receptors.'), true],
              [q('Được, lọ từ trái không mùi', 'Yes, the pod jar has no smell'), q('Vậy mùi vani trong trái là do đâu?', 'Then what scents the pod?')],
              [q('Được, vì phân tử từ trái cây biết kể chuyện quê nhà cho cái mũi nghe tới khuya', 'Yes, for pod molecules tell the nose tales of home till late at night'), q('Phân tử có biết nói không?', 'Can molecules talk?')]
            ],
            q('Phòng thí nghiệm phải đo tỉ lệ đồng vị carbon mới đoán được nguồn gốc.', 'Labs must measure carbon isotopes to work out where it came from.'),
            { svg: figC1, alt: q('Hai lọ giống nhau.', 'Two jars alike.') }) },
          { type: 'chain', title: q('Vani từ đâu tới', 'Where vanilla comes from'), items: [
              { svg: figFlower, alt: q('Hoa lan vani.', 'A vanilla orchid flower.'), text: q('Vani là **trái của một loài lan**. Ở phần lớn nơi trồng, hoa phải **thụ phấn bằng tay**.', 'Vanilla is the **fruit of an orchid**. In most places it is grown, flowers are **pollinated by hand**.') },
              { svg: figCure, alt: q('Trái xanh thành trái nâu.', 'Green pod turning brown.'), text: q('Trái xanh **hầu như không thơm**. Khi **ủ**, **enzyme** cắt phần đường ra, **vanillin** mới thoát ra.', 'Green pods have **almost no scent**. During **curing**, **enzymes** cut off a sugar and free the **vanillin**.') },
              { svg: figFactory, alt: q('Nhà máy.', 'A factory.'), text: q('Phần lớn vanillin nay làm từ **guaiacol** lấy từ **dầu mỏ**. Một phần nhỏ làm từ **gỗ**.', 'Most vanillin today is made from **guaiacol**, which comes from **petroleum**. A small part comes from **wood**.') }
          ] },
          { type: 'check', question: mc('c11vn-c2', 'explain',
            q('Mở cuốn sách rất cũ, Nam nghe thoang thoảng mùi giống vani. Không ai xịt gì lên sách. Mùi ấy từ đâu?', 'Opening a very old book, Nam catches a faint vanilla-like scent. Nobody sprayed it. Where does it come from?'),
            [
              [q('Người đọc trước ăn kem làm rớt', 'An earlier reader dropped ice cream'), q('Sách cũ nào cũng bị rớt kem sao?', 'Did every old book get ice cream?')],
              [q('Mực in làm từ hoa', 'The ink was made of flowers'), q('Trang trống không có mực thì sao?', 'What about pages with no ink?')],
              [q('Lignin trong giấy vỡ dần thành chất thơm', 'Lignin in the paper slowly breaks into scented bits'), q('Giấy làm từ gỗ, mà gỗ có lignin.', 'Paper comes from wood, and wood has lignin.'), true],
              [q('Sách già rồi nên thích điệu, tối tối lén xức nước hoa đi dự tiệc với mấy cuốn từ điển', 'Old books turn vain and dab on scent for evening parties with the dictionaries'), q('Sách có tay để xức không?', 'Has a book hands to dab with?')]
            ],
            q('Lignin cũng làm giấy ngả vàng. Giấy tốt được lọc bớt lignin nên bền hơn.', 'Lignin also turns paper yellow. Good paper has it removed, so it lasts longer.'),
            { svg: figC2, alt: q('Cuốn sách cũ.', 'An old book.') }) },
          { type: 'chain', title: q('Dùng cho khéo', 'Using it well'), items: [
              { svg: figMany, alt: q('Nhiều chất thơm khác nhau.', 'Many different scents.'), text: q('Trái vani thật có **hàng trăm chất thơm**, nên mùi **đầy đặn hơn** vanillin một mình.', 'A real pod has **hundreds of scent substances**, so it smells **fuller** than vanillin alone.') },
              { svg: figLabel, alt: q('Đọc nhãn.', 'Read the label.'), text: q('Đọc nhãn: **vani** hay **hương vanillin**. Cả hai dùng được, khác nhau ở **giá và độ đậm đà**.', 'Read the label: **vanilla** or **vanillin flavour**. Both are usable; they differ in **price and richness**.') },
              { svg: figPinch, alt: q('Một nhúm nhỏ.', 'Just a pinch.'), text: q('Chỉ cần **một nhúm nhỏ** cho cả nồi. Nhiều quá thì **đắng**, và không ai nên **nuốt cả ống**.', '**A pinch** does a whole pot. Too much is **bitter**, and nobody should **swallow a tubeful**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mùi vani là một chất. Thật ra mùi mình cảm thấy là do não gộp nhiều chất lại.', 'We treat vanilla as one substance. What you smell is really many, blended by the brain.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai chất có cùng nguyên tử và cùng cách nối không?', 'Ask: do both have the same atoms joined the same way?') },
        keyPoints: [
          { svg: figMole, alt: q('Vanillin có nhóm aldehyde, phenol, ether.', 'Vanillin has aldehyde, phenol and ether groups.'), text: q('Cả ba gắn trên một vòng.', 'All three on one ring.') },
          { svg: figFactory, alt: q('Nguồn khác, phân tử vẫn vậy.', 'Different source, same molecule.'), text: q('Tự nhiên hay tổng hợp đều thế.', 'Natural or synthetic alike.') },
          { svg: figPinch, alt: q('Lành hay hại còn tuỳ lượng.', 'Safe or not depends on the amount.'), text: q('Thơm chưa chắc ăn được.', 'Nice smells are not always food.') }
        ],
        links: [
          { lesson: 'c11-carbonyl', note: q('Con đã gặp nhóm –CHO của aldehyde. Vanillin là một aldehyde có thêm hai nhóm khác.', 'You have met the –CHO group of aldehydes. Vanillin is an aldehyde with two more groups.') }
        ]
      },
      practice: {
        questions: [
          mc('c11vn-p1', 'find-error',
            q('Bạn nói: “Vanillin tổng hợp là phân tử giả, khác hẳn phân tử thật.” Nhầm ở đâu?', 'A friend says, “Synthetic vanillin is a fake molecule, quite unlike the real one.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai chất có công thức và cấu tạo khác nhau chỗ nào?', 'Where do the formula or structure differ?')],
              [q('Phải nói là phân tử lớn hơn', 'It should say a bigger molecule'), q('Đếm nguyên tử trong hai phân tử coi có khác không?', 'Count the atoms: any difference?')],
              [q('Phải nói đó là phân tử thật đang đeo mặt nạ đi dự lễ hội hoá trang', 'It should say a real molecule in a mask on its way to a costume party'), q('Mặt nạ nhỏ cỡ nào mới vừa?', 'How small would that mask be?')],
              [q('Cùng nguyên tử, cùng cách nối thì là cùng một chất', 'Same atoms joined the same way are the same substance'), q('Chỉ có con đường làm ra là khác.', 'Just the route to it differs.'), true]
            ],
            q('“Tổng hợp” nói về cách làm ra, không nói về bản thân phân tử.', '“Synthetic” tells how it was made, not what the molecule is.'),
            { svg: figP1, alt: q('Hai phân tử đặt cạnh nhau.', 'Two molecules side by side.') }),
          mc('c11vn-p2', 'what-if',
            q('Giả sử để hở lâu, nhóm –CHO của vanillin bị oxi hoá thành –COOH. Mùi sẽ ra sao?', 'Suppose that in an open jar the –CHO group of vanillin is oxidised to –COOH. What happens to the smell?'),
            [
              [q('Thơm gấp đôi', 'Twice as strong'), q('Phân tử có còn là vanillin nữa không?', 'Is it still vanillin?')],
              [q('Y như cũ', 'Just the same'), q('Mũi nhận ra phân tử nhờ cái gì?', 'How does the nose recognise a molecule?')],
              [q('Gần như mất mùi vani, vì đã thành chất khác', 'The vanilla smell nearly goes, as it is now another substance'), q('Đổi một nhóm là đổi hình dạng và đổi mùi.', 'Change one group and you change shape and smell.'), true],
              [q('Mùi sẽ hoá thành mùi nước mắm, rồi tự đi tìm chén cơm để làm quen', 'It would turn to fish sauce and set off to befriend a bowl of rice'), q('Oxi hoá một nhóm có thành nước mắm được không?', 'Can oxidising one group make fish sauce?')]
            ],
            q('Nhóm acid làm phân tử hút nhau mạnh hơn, khó bay hơi, nên khó tới được mũi.', 'The acid group makes molecules hold together more, so fewer evaporate and reach your nose.'),
            { svg: figP2, alt: q('Một nhóm trên vòng thơm.', 'One group on the ring.') }),
          mc('c11vn-p3', 'explain',
            q('Nấu chè, bà luôn tắt bếp rồi mới cho vani vào. Vì sao không cho từ đầu?', 'Making sweet soup, Grandma turns off the stove before adding vanilla. Why not at the start?'),
            [
              [q('Vani làm nước lâu sôi', 'Vanilla stops water boiling'), q('Một nhúm nhỏ có cản nổi cả nồi không?', 'Can a pinch hold back a whole pot?')],
              [q('Chất thơm bay theo hơi nước hết', 'The scent would leave with the steam'), q('Bay ra bếp thì trong chén chè còn ít.', 'If it fills the kitchen, less stays in the bowl.'), true],
              [q('Vani gặp nóng thì hoá đắng ngắt', 'Heat makes it horribly bitter'), q('Bánh nướng có vani vẫn ngon mà?', 'Yet baked cakes with vanilla taste fine?')],
              [q('Để tiết kiệm gas', 'To save gas'), q('Cho lúc nào thì tốn gas có khác không?', 'Does timing change the gas used?')]
            ],
            q('Bánh nướng giữ được mùi khá hơn vì chất thơm nằm trong bột và bơ.', 'Baked cakes keep more scent because it is held in the dough and butter.'),
            { svg: figP3, alt: q('Nồi chè bốc hơi.', 'A steaming pot.') }),
          {
            id: 'c11vn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trái vani khô chứa chừng 2% vanillin. Muốn lấy 7 kg vanillin thì cần bao nhiêu kg trái khô?', 'Dried vanilla pods hold about 2% vanillin. How many kg of dried pods give 7 kg of vanillin?'),
            figure: { svg: figP4, alt: q('Mấy trái vani khô.', 'Some dried pods.') },
            answer: 350, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 0.14, feedback: q('Con lấy phần trăm của 7 kg. Số trái phải nhiều hơn hay ít hơn 7 kg?', 'You took a percentage of 7 kg. Should the pods weigh more or less than 7 kg?') },
              { value: 14, feedback: q('Con nhân mà quên phần trăm. Trong 100 kg trái có mấy kg vanillin?', 'You multiplied and forgot the percent. How much vanillin is in 100 kg of pods?') }
            ],
            wrongFeedback: q('Trong 100 kg trái khô có mấy kg vanillin?', 'How many kg of vanillin are in 100 kg of pods?'),
            hint: q('Lấy khối lượng vanillin chia cho tỉ lệ.', 'Divide the mass of vanillin by the fraction.'),
            explain: q('Lại còn phải thụ phấn bằng tay từng bông. Vì vậy vani thật rất đắt.', 'And each flower is pollinated by hand. That is why real vanilla is so dear.')
          },
          {
            id: 'c11vn-p5', type: 'order', kind: 'predict',
            prompt: q('Từ bông hoa tới trái vani thơm: xếp thứ tự.', 'From flower to fragrant pod: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hoa nở, người ta thụ phấn bằng tay', 'The flower opens and is pollinated by hand') },
              { text: q('Trái xanh lớn dần trên dây', 'The green pod grows on the vine') },
              { text: q('Hái xuống, ủ ấm cho enzyme làm việc', 'It is picked and kept warm so enzymes work') },
              { text: q('Phơi khô, trái nâu và thơm', 'It is dried, turning brown and fragrant') }
            ],
            wrongFeedback: q('Chưa thụ phấn thì có trái không?', 'No pollination, any pod?'),
            hint: q('Hoa, trái xanh, ủ, phơi.', 'Flower, green pod, curing, drying.'),
            explain: q('Từ lúc hoa nở tới lúc trái thơm mất hơn một năm.', 'From flower to fragrant pod takes over a year.')
          },
          mc('c11vn-p6', 'compute',
            q('Vanillin là C₈H₈O₃. Cho C bằng 12, H bằng 1, O bằng 16. Phân tử khối của nó là bao nhiêu?', 'Vanillin is C₈H₈O₃. Take C as 12, H as 1 and O as 16. What is its molecular mass?'),
            [
              [q('152', '152'), q('Cộng đủ tám carbon, tám hydrogen, ba oxygen.', 'Eight carbons, eight hydrogens and three oxygens, all added.'), true],
              [q('29', '29'), q('Con mới cộng mỗi thứ mấy nguyên tử?', 'How many atoms of each did you add?')],
              [q('144', '144'), q('Con quên loại nguyên tử nhẹ nhất rồi?', 'Did you leave out the lightest kind?')],
              [q('19', '19'), q('Đó là số nguyên tử. Mỗi nguyên tử nặng khác nhau mà?', 'That counts atoms. Do they all weigh the same?')]
            ],
            q('Phân tử nhỏ như vậy mới bay hơi tới mũi được. Phân tử đường nặng gấp đôi, không có mùi.', 'A molecule this small can drift to your nose. Sugar is twice as heavy and has no smell.'),
            { svg: figP6, alt: q('Cái cân.', 'A pair of scales.') })
        ]
      },
      apply: {
        intro: q('Ống bột thơm của em, hai chiếc chìa khoá, và lời cô bán bánh.', 'A tube of scented powder, two keys, and a cake seller’s claim.'),
        questions: [
          mc('c11vn-a1', 'real-world',
            q('Em con ngửi ống bột vani thấy thơm quá, tính đổ cả ống vào miệng. Con làm gì?', 'Your little sibling loves the smell of a tube of vanilla powder and is about to tip it all in their mouth. What do you do?'),
            [
              [q('Lấy lại, cất cao; lỡ nuốt nhiều thì báo người lớn ngay', 'Take it back and store it high; if much is swallowed, tell an adult at once'), q('Giữ lại ống để người lớn đọc nhãn.', 'Keep the tube so an adult can read the label.'), true],
              [q('Kệ, đồ thơm thì ăn được', 'Let them, sweet smells are edible'), q('Nước hoa cũng thơm, uống được không?', 'Perfume smells nice too. Is it a drink?')],
              [q('Cho em ăn nửa ống', 'Let them have half'), q('Một nồi chè dùng cỡ nào, nửa ống có nhiều không?', 'How much goes in a whole pot? Is half a tube a lot?')],
              [q('Rắc luôn lên đầu em cho cả người thơm như cây kem, rồi dẫn đi khoe khắp xóm', 'Sprinkle it on their hair so they smell like a cone and show them off to the street'), q('Kiến có thích em không?', 'Would the ants like that?')]
            ],
            q('Mùi thơm không cho biết ăn được hay không, hay ăn bao nhiêu thì vừa.', 'A nice smell does not tell you whether something is food, or how much is fine.'),
            { svg: figA1, alt: q('Ống bột vani.', 'A tube of vanilla powder.') }),
          mc('c11vn-a2', 'connect',
            q('Ổ khoá nhà Lan có hai chìa: một của hãng, một do chú thợ đầu hẻm làm. Răng y nhau, chìa nào cũng mở được. Giống điều gì trong bài?', 'Lan’s door has two keys, one from the maker, one cut by the locksmith down the lane. The teeth match, so both open it. What in the lesson is this like?'),
            [
              [q('Ủ trái cho enzyme làm việc', 'Curing pods with enzymes'), q('Chìa khoá có phải ủ không?', 'Do keys need curing?')],
              [q('Hoa thụ phấn bằng tay', 'Pollinating by hand'), q('Có bông hoa nào ở đây không?', 'Any flower here?')],
              [q('Đậy kín để giữ mùi', 'Closing the jar to keep scent'), q('Chìa có bay hơi không?', 'Do keys evaporate?')],
              [q('Hình dạng giống thì tác dụng giống, ai làm cũng vậy', 'Same shape, same effect, whoever made it'), q('Mũi cũng nhận phân tử theo hình dạng.', 'The nose, too, goes by a molecule’s shape.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: một mùi khớp với nhiều loại ổ trong mũi cùng lúc, không chỉ một.', 'The picture breaks at one point: one scent fits several kinds of lock in the nose at once.'),
            { svg: figA2, alt: q('Hai chiếc chìa khoá.', 'Two keys.') }),
          {
            id: 'c11vn-a3', type: 'open', kind: 'explain',
            prompt: q('Cô bán bánh nói: “Hương tự nhiên thì ăn bao nhiêu cũng lành, hương tổng hợp là độc.” Con nghĩ sao?', 'A cake seller says, “Natural flavour is safe in any amount; synthetic is poison.” What do you think?'),
            figure: { svg: figA3, alt: q('Miếng bánh kem.', 'A slice of cake.') },
            points: [
              q('Lành hay độc tuỳ chất gì và lượng bao nhiêu.', 'Safe or harmful depends on which substance and how much.'),
              q('Nấm độc cũng tự nhiên; vanillin nguồn nào cũng như nhau.', 'Poison mushrooms are natural; vanillin is alike from any source.'),
              q('Đọc nhãn, chọn chỗ uy tín, ăn ngọt vừa phải.', 'Read labels, buy from trusted shops, go easy on sweets.')
            ],
            model: q('Con nói: “Dạ, con nghĩ còn tuỳ chất và tuỳ lượng.” Nấm độc mọc tự nhiên mà ăn chết người. Vanillin lấy từ trái hay làm ở nhà máy thì cũng một phân tử. Con coi nhãn, coi chỗ bán có sạch không. Bánh thì đáng lo nhất là nhiều đường, nên con ăn vừa thôi.', 'I say, “I think it depends on the substance and the amount.” Poison mushrooms are natural and can kill. Vanillin from pods or a factory is one molecule. I check the label and whether the shop is clean. In cake the bigger worry is sugar, so I eat a little.'),
            explain: q('Phẩm màu, hương liệu ngoài danh mục cho phép thì vẫn nên tránh.', 'Colours and flavours outside the permitted list should still be avoided.')
          }
        ],
        mission: q('Pha hai ly sữa ấm giống nhau. Một ly cho nhúm nhỏ vani rồi đậy, một ly cho y vậy mà để hở. Mười phút sau ngửi thử. Đoán trước ly nào thơm hơn. Vì sao?', 'Warm two equal cups of milk. Put the same pinch of vanilla in each, cover one and leave the other open. Smell them after ten minutes. Guess first which is stronger. Why?')
      },
      review: {
        cards: [
          { id: 'c11vn-r1', front: q('Chất chính tạo mùi vani là gì?', 'What mainly makes vanilla scent?'), back: q('Vanillin.', 'Vanillin.') },
          { id: 'c11vn-r2', front: q('Vanillin có ba nhóm nào?', 'Which three groups has vanillin?'), back: q('Aldehyde, phenol, ether.', 'Aldehyde, phenol, ether.') },
          { id: 'c11vn-r3', front: q('Trái xanh thơm lên nhờ đâu?', 'What makes green pods fragrant?'), back: q('Ủ cho enzyme làm việc.', 'Curing, which lets enzymes work.') },
          { id: 'c11vn-r4', front: q('Vanillin nhà máy có khác không?', 'Is factory vanillin different?'), back: q('Không, cùng một phân tử.', 'No, it is the same molecule.') },
          { id: 'c11vn-r5', front: q('Sao cho vani lúc tắt bếp?', 'Why add vanilla off the heat?'), back: q('Để chất thơm khỏi bay hết.', 'So the scent does not all evaporate.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
