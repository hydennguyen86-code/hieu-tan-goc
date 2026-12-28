/* Lesson: c12-silk — Tơ nhện: protein, phiến β, đoạn vô định hình (Hoá học 12, protein, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-silk/thread-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WA = '#7dd3fc', YE = '#fde047', BR = '#78350f', PK = '#fbcfe8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function web(x, y) { return path('M' + x + ',' + (y - 32) + ' V' + (y + 32) + ' M' + (x - 32) + ',' + y + ' H' + (x + 32) + ' M' + (x - 23) + ',' + (y - 23) + ' L' + (x + 23) + ',' + (y + 23) + ' M' + (x + 23) + ',' + (y - 23) + ' L' + (x - 23) + ',' + (y + 23), GY, 2.5) + path('M' + x + ',' + (y - 24) + ' L' + (x + 17) + ',' + (y - 17) + ' L' + (x + 24) + ',' + y + ' L' + (x + 17) + ',' + (y + 17) + ' L' + x + ',' + (y + 24) + ' L' + (x - 17) + ',' + (y + 17) + ' L' + (x - 24) + ',' + y + ' L' + (x - 17) + ',' + (y - 17) + ' Z M' + x + ',' + (y - 13) + ' L' + (x + 9) + ',' + (y - 9) + ' L' + (x + 13) + ',' + y + ' L' + (x + 9) + ',' + (y + 9) + ' L' + x + ',' + (y + 13) + ' L' + (x - 9) + ',' + (y + 9) + ' L' + (x - 13) + ',' + y + ' L' + (x - 9) + ',' + (y - 9) + ' Z', GY, 2.5); }
  function spider(x, y) { return path('M' + (x - 8) + ',' + (y - 2) + ' L' + (x - 22) + ',' + (y - 14) + ' M' + (x - 9) + ',' + (y + 3) + ' L' + (x - 25) + ',' + (y + 2) + ' M' + (x - 8) + ',' + (y + 8) + ' L' + (x - 21) + ',' + (y + 18) + ' M' + (x + 8) + ',' + (y - 2) + ' L' + (x + 22) + ',' + (y - 14) + ' M' + (x + 9) + ',' + (y + 3) + ' L' + (x + 25) + ',' + (y + 2) + ' M' + (x + 8) + ',' + (y + 8) + ' L' + (x + 21) + ',' + (y + 18), INK, 3) + ball(x, y + 5, 11, BR) + ball(x, y - 9, 6, BR); }
  function bricks(x, y) { return rect(x, y, 34, 34, '#dbeafe', 3) + path('M' + (x + 6) + ',' + (y + 9) + ' H' + (x + 28) + ' M' + (x + 6) + ',' + (y + 17) + ' H' + (x + 28) + ' M' + (x + 6) + ',' + (y + 25) + ' H' + (x + 28), BL, 3); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(web(96, 64) + path('M64,64 H56 M128,64 H140', GY, 3) + '<ellipse cx="104" cy="66" rx="12" ry="8" fill="' + YE + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M101,59 V73 M107,59 V73', INK, 3) + sep(158) + ques(279, 84), 126);

  /* learning part 1 */
  var figChain = centred(path('M62,64 H146', INK, 4) + ball(66, 64, 8, WA) + ball(86, 64, 8, YE) + ball(106, 64, 8, WA) + ball(126, 64, 8, PK) + ball(146, 64, 8, YE), 94);
  var figCryst = centred(bricks(80, 46), 103);
  var figLoose = centred(bricks(58, 46) + path('M94,62 Q102,34 110,60 Q116,88 124,64 Q130,44 134,62', OR, 4) + bricks(136, 46), 86);

  /* learning part 2 */
  var figSac = centred('<path d="M66,64 Q66,36 98,36 Q130,36 130,64 Q130,92 98,92 Q66,92 66,64 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + path('M80,56 Q86,46 92,56 Q98,66 104,56 M90,76 Q96,66 102,76 Q108,86 114,76', OR, 3), 102);
  var figDuct = centred(path('M58,44 Q100,50 146,60 M58,88 Q100,82 146,72', INK, 4) + path('M66,60 Q74,54 82,62 Q92,72 104,66 H140', OR, 4) + path('M96,40 V26 M89,33 L96,26 L103,33', BL, 4), 98);
  var figPull = centred(path('M58,54 H128 M58,64 H128 M58,74 H128', OR, 4) + path('M134,64 H154 M146,55 L155,64 L146,73', RD, 4), 94);

  /* learning part 3 */
  var figWeigh = centred(path('M102,40 V90 M84,92 H120 M66,48 H138', INK, 4) + path('M66,48 L58,70 H76 Z M138,48 L130,70 H148 Z', INK, 2.5), 97);
  var figFarm = centred(ball(84, 64, 24, '#dcfce7') + path('M74,60 Q80,52 86,60 Q92,68 96,58 M74,72 Q80,64 86,72 Q92,80 96,70', BL, 3) + path('M116,64 H146 M137,55 L146,64 L137,73', INK, 4), 97);

  /* questions */
  var figC1 = card(bricks(60, 30) + bricks(98, 30) + bricks(60, 66) + bricks(98, 66) + sep(156) + ques(278, 84), 126);
  var figC2 = card(path('M94,24 V50', GY, 3) + spider(94, 66) + path('M136,40 V84 M128,75 L136,84 L144,75', RD, 4) + sep(166) + ques(283, 84), 126);
  var figP1 = card(path('M104,24 V44', GY, 3) + rect(66, 46, 44, 32, '#fca5a5', 3) + rect(112, 56, 26, 22, WA, 3) + ball(82, 84, 7, INK) + ball(124, 84, 7, INK) + sep(156) + ques(278, 84), 126);
  var figP2 = card('<path d="M74,34 H122 V88 Q122,94 116,94 H80 Q74,94 74,88 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + path('M84,64 Q92,52 98,66 Q104,80 112,66', OR, 4) + sep(146) + ques(273, 84), 126);
  var figP3 = card(web(90, 64) + spider(140, 62) + sep(184) + ques(292, 84), 126);
  var figP4 = card(ball(70, 64, 13, WA) + ball(104, 64, 13, WA) + ball(138, 64, 13, WA) + sep(170) + ques(285, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,48 H146', GY, 11) + path('M60,80 H146', OR, 11) + sep(168) + ques(284, 84), 126);
  var figA1 = card('<path d="M58,56 H128 Q140,56 140,66 Q140,76 128,76 H58 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M88,60 L98,72', RD, 5) + sep(160) + ques(280, 84), 126);
  var figA2 = card(path('M62,92 L62,34 L96,34', '#78716c', 7) + path('M92,38 V62', OR, 4) + ball(92, 70, 7, '#fcd9b6') + path('M92,78 V88', INK, 5) + path('M92,80 L80,72 M92,80 L104,72', INK, 4) + sep(128) + ques(264, 84), 126);
  var figA3 = card('<path d="M66,42 L84,34 Q96,44 108,34 L126,42 L138,60 L124,66 V94 H68 V66 L54,60 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(158) + ques(279, 84), 126);
  var figSummary = centred(bricks(58, 46) + path('M94,62 Q102,34 110,60 Q116,88 124,64 Q130,44 134,62', OR, 4) + bricks(136, 46), 86);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-silk',
    version: 1,
    minutes: 45,
    summary: q('Tơ nhện là protein. Khối tinh thể giữ cho sợi chắc, đoạn rối cho sợi giãn. Nhờ có cả hai, sợi đỡ được cú va mà không đứt.', 'Spider silk is protein. Crystal blocks make it strong and loose stretches let it give. With both, a thread takes a blow without breaking.'),
    terms: [q('tơ nhện', 'spider silk'), q('phiến β', 'β-sheet'), q('liên kết peptide', 'peptide bond'), q('độ dai', 'toughness')],
    videos: [
      { kind: 'video', lang: 'vi', source: '60s Biết Tuốt', verified: '2026-12-27', title: q('Tơ nhện bền hơn thép thật sao?', 'Is spider silk really stronger than steel? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Lqp5ePPaP7M' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2026-12-27', title: q('Mạng nhện có thật sự bền hơn thép? (tiếng Anh)', 'Is spider web really stronger than steel?'), url: 'https://www.youtube.com/watch?v=wt4p2oalmRY' }
    ],
    steps: {
      hook: {
        scenario: q('Con ong bay hết tốc lực đâm vào một sợi mảnh hơn tóc rất nhiều. Sợi giãn ra, giữ con ong lại, không đứt.', 'A bee at full speed hits a thread far thinner than a hair. The thread stretches, holds the bee, and does not break.'),
        prompt: q('Sợi ấy làm bằng gì?', 'What is the thread made of?'),
        figure: { svg: figHook, alt: q('Con ong vướng lưới.', 'A bee caught in a web.') },
        options: [
          { text: q('Kim loại kéo thật mảnh', 'Metal drawn very thin') },
          { text: q('Nhựa cây nhện nhặt về', 'Resin gathered from trees') },
          { text: q('Protein, như tóc của con', 'Protein, like your hair') }
        ],
        answer: 2,
        reveal: q('Tơ nhện là protein. Trong sợi có những khối xếp khít giữ cho chắc, xen với những đoạn rối duỗi ra được. Vừa chắc vừa giãn nên nó đỡ êm cú đâm.', 'Spider silk is protein. Tightly packed blocks keep it strong, and between them lie loose stretches that can uncoil. Strong and stretchy, it catches the crash softly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-silk/thread-lab',
        tasks: [
          { id: 'c12sk-t1', auto: true, text: q('Mở Phần nào lo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part does it. Get 4 cases right on the first guess.') },
          { id: 'c12sk-t2', auto: true, text: q('Mở Tơ đấu thép. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Silk against steel. Get 4 cases right on the first guess.') },
          { id: 'c12sk-t3', auto: false, text: q('Tìm ba mạng nhện quanh nhà, chỉ nhìn, không chạm. Cái nào tròn, cái nào rối, cái nào hình phễu? Vẽ lại rồi đánh dấu.', 'Find three webs around your home; look, do not touch. Which is round, which is tangled, which is a funnel? Draw them, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một mạch, hai kiểu xếp', 'One chain, two ways to pack'), items: [
              { svg: figChain, alt: q('Chuỗi amino acid.', 'A string of amino acids.'), text: q('Tơ nhện là **protein**: hàng nghìn **amino acid** nối nhau bằng **liên kết peptide**.', 'Spider silk is **protein**: thousands of **amino acids** joined by **peptide bonds**.') },
              { svg: figCryst, alt: q('Các mạch xếp khít.', 'Chains packed closely.'), text: q('Đoạn nhiều **alanine** xếp khít thành **phiến β**, giữ nhau bằng **liên kết hydrogen**. Đó là các **khối tinh thể** tí hon.', 'Stretches rich in **alanine** pack into **β-sheets**, held by **hydrogen bonds**. These are tiny **crystal blocks**.') },
              { svg: figLoose, alt: q('Đoạn rối nối hai khối.', 'A loose stretch between blocks.'), text: q('Đoạn nhiều **glycine** thì **rối và mềm**, nối các khối lại. Bị kéo, chúng **duỗi ra**.', 'Stretches rich in **glycine** are **loose and soft** and link the blocks. When pulled, they **uncoil**.') }
          ] },
          { type: 'check', question: mc('c12sk-c1', 'predict',
            q('Tưởng tượng một sợi tơ toàn khối tinh thể, không có đoạn rối nào. Con ong đâm vào thì sao?', 'Imagine a thread made of crystal blocks alone, with no loose stretches. A bee crashes into it. What happens?'),
            [
              [q('Sợi dài ra gấp đôi', 'It doubles in length'), q('Phần nào mới duỗi ra được?', 'Which part is able to straighten?')],
              [q('Sợi cứng, không nhún được nên dễ gãy', 'It is stiff, cannot give, and snaps easily'), q('Thiếu chỗ duỗi thì cú va dồn hết một lúc.', 'With nothing to uncoil, the blow lands all at once.'), true],
              [q('Con ong dính vào keo', 'The bee sticks to glue'), q('Tinh thể có dính tay không?', 'Are crystals sticky?')],
              [q('Sợi tan ra thành nước, vì các khối tinh thể của tơ nhện là một loại đường nên gặp cánh ong là chảy liền', 'It melts to water, since the crystals in spider silk are a kind of sugar that runs as soon as wings touch it'), q('Tơ làm bằng đường hay bằng amino acid?', 'Is silk made of sugar or of amino acids?')]
            ],
            q('Mì sống cứng mà giòn, mì chín thì mềm mà dai. Tơ nhện khéo ở chỗ có cả hai trong một sợi.', 'Dry noodles are stiff but brittle, cooked ones soft and bendy. Silk is clever because one thread has both.'),
            { svg: figC1, alt: q('Bốn khối tinh thể.', 'Four crystal blocks.') }) },
          { type: 'chain', title: q('Từ giọt lỏng thành sợi', 'From liquid to thread'), items: [
              { svg: figSac, alt: q('Protein lỏng trong tuyến tơ.', 'Liquid protein in the gland.'), text: q('Trong bụng nhện, protein tơ **tan trong nước**, đặc sệt như **mật ong**.', 'Inside the spider, silk protein is **dissolved in water**, as thick as **honey**.') },
              { svg: figDuct, alt: q('Nước ra khỏi ống.', 'Water leaving the duct.'), text: q('Trên đường ra, **nước bị rút bớt** và môi trường **acid hơn**. Các mạch bắt đầu bám nhau.', 'On the way out **water is removed** and it gets more **acidic**. The chains start to cling.') },
              { svg: figPull, alt: q('Lực kéo làm mạch thẳng.', 'A pull straightens the chains.'), text: q('Chân nhện **kéo**, các mạch **thẳng hàng** và xếp thành tinh thể. Sợi **rắn lại** ngay.', 'The spider’s legs **pull**, the chains **line up** and form crystals. The thread turns **solid** at once.') }
          ] },
          { type: 'check', question: mc('c12sk-c2', 'explain',
            q('Sợi tơ nhện nhả ra lúc rơi nhanh thường chắc hơn sợi nhả lúc bò thong thả. Vì sao?', 'Silk let out in a fast fall is often stronger than silk let out in a slow crawl. Why?'),
            [
              [q('Vì gió thổi khô hơn', 'The wind dries it more'), q('Khô có làm mạch thẳng hàng không?', 'Does drying alone line the chains up?')],
              [q('Vì nhện sợ nên cố hơn', 'The spider is scared and tries harder'), q('Cái gì thay đổi trong chính sợi tơ?', 'What changes inside the thread itself?')],
              [q('Kéo nhanh thì mạch protein nằm song song nhiều hơn', 'A fast pull lays more protein chains side by side'), q('Càng đều hàng, càng nhiều liên kết cùng gánh.', 'The neater the rows, the more bonds share the load.'), true],
              [q('Vì rơi nhanh thì trọng lực nặng lên gấp nhiều lần, nén sợi tơ đặc lại giống như người ta ép gạch', 'Because a fast fall makes gravity many times heavier, pressing the thread solid the way bricks are pressed'), q('Trọng lực có đổi khi vật rơi nhanh không?', 'Does gravity change when things fall fast?')]
            ],
            q('Nhà máy kéo sợi nylon cũng làm vậy: kéo căng sợi vừa ra lò để nó chắc hơn.', 'Nylon factories do the same: they stretch each new fibre to make it stronger.'),
            { svg: figC2, alt: q('Nhện rơi trên sợi tơ.', 'A spider dropping on a thread.') }) },
          { type: 'chain', title: q('Bền tới đâu?', 'How strong is it?'), items: [
              { svg: figWeigh, alt: q('Cân hai bên.', 'A balance.'), text: q('Cùng **cân nặng**, tơ chịu kéo gấp chừng **5 lần** thép. Cùng **bề dày**, nó chỉ **ngang cỡ** thép.', 'For equal **mass** silk stands about **5 times** the pull of steel. For equal **thickness** it is just **similar**.') },
              { svg: figFarm, alt: q('Tế bào làm ra protein tơ.', 'A cell making silk protein.'), text: q('Nhện nhốt chung hay **ăn thịt nhau**. Người ta đưa **gene tơ** vào **vi khuẩn** hoặc **nấm men** để chúng làm protein.', 'Spiders kept together **eat each other**. So people put **silk genes** into **bacteria** or **yeast** to make the protein.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một loại tơ. Thật ra một con nhện có thể làm tới bảy loại, mỗi loại lo một việc.', 'We follow one silk. A single spider may make up to seven kinds, each for its own job.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ nào xếp khít để chịu lực, chỗ nào còn rối để giãn ra?', 'Ask: which part is packed to bear the load, and which is loose to stretch?') },
        keyPoints: [
          { svg: figCryst, alt: q('Khối giữ chắc.', 'Blocks for strength.'), text: q('Phiến β xếp khít giữ cho sợi chắc.', 'Packed β-sheets keep the thread strong.') },
          { svg: figLoose, alt: q('Đoạn rối để giãn.', 'Loose parts to stretch.'), text: q('Đoạn rối duỗi ra, nuốt cú va.', 'Loose stretches uncoil and take the blow.') },
          { svg: figPull, alt: q('Kéo thành sợi.', 'Pulled into thread.'), text: q('Rút nước, thêm acid, kéo: chất lỏng thành sợi.', 'Less water, more acid, a pull: liquid becomes thread.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein xếp thành xoắn α và phiến β. Tơ nhện dùng phiến β làm phần chịu lực.', 'You know proteins fold into α-helices and β-sheets. Silk uses β-sheets to bear the load.') },
          { lesson: 'c12-peptide', note: q('Con đã biết mỗi liên kết peptide tách ra một phân tử nước. Mạch tơ được nối đúng cách ấy.', 'You know each peptide bond releases one water. Silk chains are joined in just that way.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sk-p1', 'find-error',
            q('Bạn đọc “tơ nhện bền hơn thép” rồi nói: “Vậy một sợi mạng nhện treo được chiếc xe tải.” Nhầm ở đâu?', 'A friend reads “spider silk is stronger than steel” and says, “So one thread can hold up a lorry.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sao tay mình phủi nhẹ là đứt?', 'Then why does a light brush of your hand break it?')],
              [q('Phải nói là xe đạp', 'It should be a bicycle'), q('Một chiếc xe đạp nặng bao nhiêu?', 'How heavy is a bicycle?')],
              [q('Tơ nhện chỉ bền ở nước lạnh, đem về xứ nóng như nước mình thì mọi sợi đều mềm nhũn ra hết', 'Silk is strong in cold countries alone, and in a hot place like ours every thread goes limp'), q('Nhện nhà con có giăng lưới được không?', 'Can spiders at your home spin webs?')],
              [q('Câu ấy so cùng cân nặng, còn sợi thật thì quá mảnh', 'That compares equal masses; a real thread is far too thin'), q('Bện rất nhiều sợi mới treo được vật nặng.', 'You would need a great many threads twisted together.'), true]
            ],
            q('Nghe “bền gấp mấy lần”, nhớ hỏi: so cùng bề dày hay cùng cân nặng?', 'When you hear “so many times stronger”, ask: for equal thickness or for equal mass?'),
            { svg: figP1, alt: q('Xe tải treo trên sợi tơ.', 'A lorry hung on a thread.') }),
          mc('c12sk-p2', 'what-if',
            q('Đun nóng một nhúm tơ trong dung dịch NaOH đặc thì chuyện gì xảy ra với các mạch protein?', 'A tuft of silk is heated in strong NaOH solution. What happens to its protein chains?'),
            [
              [q('Chúng dài thêm', 'They grow longer'), q('Kiềm nối mạch hay cắt mạch?', 'Does alkali join chains or cut them?')],
              [q('Không có gì cả', 'Nothing at all'), q('Vì sao nhãn len, lụa dặn tránh chất tẩy mạnh?', 'Why do wool and silk labels warn against harsh cleaners?')],
              [q('Liên kết peptide bị cắt, mạch vụn ra', 'Peptide bonds are cut and chains fall apart'), q('Đó là thuỷ phân protein.', 'That is protein hydrolysis.'), true],
              [q('Mạch biến thành thép, vì NaOH có kim loại natri nên truyền tính kim loại cho mọi thứ được đun chung', 'They turn into steel, as NaOH holds the metal sodium and passes its metal nature to anything boiled with it'), q('Ion Na⁺ trong muối ăn có làm món canh hoá kim loại không?', 'Does the Na⁺ in table salt turn soup to metal?')]
            ],
            q('Vì vậy áo lụa, áo len phải giặt bằng loại dịu nhẹ. NaOH đặc cũng ăn da, đừng tự làm thử.', 'So silk and wool need a gentle wash. Strong NaOH eats skin too; do not try this yourself.'),
            { svg: figP2, alt: q('Sợi tơ trong cốc.', 'A thread in a beaker.') }),
          mc('c12sk-p3', 'explain',
            q('Nhiều loài nhện lưới tròn, đêm nào cũng ăn lưới cũ rồi mới giăng lưới mới. Được lợi gì?', 'Many orb spiders eat the old web each night before spinning a new one. What do they gain?'),
            [
              [q('Lưới ngọt nên ăn cho vui', 'It is sweet, a treat'), q('Lưới làm từ đường hay protein?', 'Is a web made of sugar or protein?')],
              [q('Lấy lại amino acid để dệt tiếp', 'They get amino acids back to spin again'), q('Tiêu hoá cắt protein cũ, rồi ráp thành protein mới.', 'Digestion cuts the old protein; new protein is built.'), true],
              [q('Để giấu nhà', 'To hide their home'), q('Sao nó lại giăng cái mới ngay chỗ đó?', 'Then why spin a new one right there?')],
              [q('Vì tơ cũ tự biến thành độc nên phải nuốt cho mau, để lâu tới sáng thì cả vườn sẽ bị nhiễm độc', 'Because old silk turns to poison and must be gulped quickly, or by morning the whole garden is poisoned'), q('Con chạm mạng nhện cũ có bị sao không?', 'Has touching an old web ever hurt you?')]
            ],
            q('Làm protein rất tốn công. Tái chế như vậy giúp nhện đỡ phải bắt thêm mồi.', 'Protein is costly to make. Recycling saves the spider from catching extra prey.'),
            { svg: figP3, alt: q('Nhện bên chiếc lưới.', 'A spider beside its web.') }),
          {
            id: 'c12sk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ba phân tử alanine, mỗi phân tử 89 g/mol, nối thành mạch Ala–Ala–Ala. Mỗi liên kết peptide tách ra một H₂O, 18 g/mol. Khối lượng mol của mạch là bao nhiêu?', 'Three alanine molecules, 89 g/mol each, join as Ala–Ala–Ala. Each peptide bond releases one H₂O, 18 g/mol. What is the molar mass of the chain?'),
            figure: { svg: figP4, alt: q('Ba amino acid sắp nối.', 'Three amino acids about to join.') },
            answer: 231, tolerance: 0, unit: q('g/mol', 'g/mol'),
            commonErrors: [
              { value: 267, feedback: q('Con quên trừ nước tách ra.', 'You forgot the water that leaves.') },
              { value: 213, feedback: q('Con trừ ba phân tử nước. Đếm lại số chỗ nối.', 'You took off three waters. Count the joins again.') }
            ],
            wrongFeedback: q('Ba hạt xâu thành chuỗi có mấy chỗ nối?', 'How many joins are there between three beads in a row?'),
            hint: q('Lấy 3 × 89 rồi trừ 2 × 18.', 'Work out 3 × 89, then take off 2 × 18.'),
            explain: q('Protein tơ thật dài hàng nghìn amino acid, nặng tới vài trăm nghìn g/mol.', 'Real silk proteins run to thousands of amino acids and a few hundred thousand g/mol.')
          },
          {
            id: 'c12sk-p5', type: 'order', kind: 'predict',
            prompt: q('Từ bụng nhện tới chiếc lưới: xếp thứ tự.', 'From spider’s belly to web: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Protein tan trong nước, nằm chờ trong tuyến', 'Protein waits in the gland, dissolved in water') },
              { text: q('Đi qua ống, nước bị rút bớt', 'Water is drawn off along the duct') },
              { text: q('Chân kéo, mạch duỗi thẳng hàng', 'Legs pull and the chains line up') },
              { text: q('Sợi rắn được gắn vào khung lưới', 'The solid thread is fixed to the web') }
            ],
            wrongFeedback: q('Lúc đầu tơ còn là chất lỏng.', 'Silk starts as a liquid.'),
            hint: q('Chứa, rút nước, kéo, giăng.', 'Store, dry, pull, spin.'),
            explain: q('Tất cả làm ở nhiệt độ thường, trong nước, không cần dung môi độc. Nhà máy sợi rất muốn học theo.', 'All of it happens at everyday temperature, in water, with no toxic solvent. Fibre factories would love to copy that.')
          },
          mc('c12sk-p6', 'compute',
            q('Thép nặng 7,8 g mỗi cm³, tơ nhện 1,3 g mỗi cm³. Sợi thép và sợi tơ dài bằng nhau, dày bằng nhau. Sợi thép nặng gấp mấy lần?', 'Steel is 7.8 g per cm³ and spider silk 1.3 g per cm³. Two threads have equal length and thickness. How many times heavier is the steel one?'),
            [
              [q('6 lần', '6 times'), q('7,8 chia 1,3.', '7.8 divided by 1.3.'), true],
              [q('6,5 lần', '6.5 times'), q('Con trừ. “Gấp mấy lần” thì làm phép gì?', 'You subtracted. What does “how many times” ask for?')],
              [q('9,1 lần', '9.1 times'), q('Con cộng hai khối lượng.', 'You added the two masses.')],
              [q('10,14 lần', '10.14 times'), q('Con nhân. Thử lại: nó có gấp chừng ấy không?', 'You multiplied. Check: is it really that many?')]
            ],
            q('Nhẹ hơn nhiều mà chịu kéo cùng cỡ. Vì vậy so theo cân nặng thì tơ thắng.', 'Much lighter, yet it stands a similar pull. That is why silk wins when compared by mass.'),
            { svg: figP6, alt: q('Hai sợi dày bằng nhau.', 'Two threads of equal thickness.') })
        ]
      },
      apply: {
        intro: q('Vết đứt tay, sợi dây leo núi, và chiếc áo “tơ nhện”.', 'A cut finger, a climbing rope, and a “spider silk” shirt.'),
        questions: [
          mc('c12sk-a1', 'real-world',
            q('Em con đứt tay chảy máu. Có người bảo: “Lấy mạng nhện góc nhà đắp vô là cầm liền.” Con làm gì?', 'Your sibling has a bleeding cut. Someone says, “Put a cobweb from the corner on it; it stops at once.” What do you do?'),
            [
              [q('Không đắp: rửa nước sạch, ép gạc sạch, báo người lớn', 'Do not: rinse in clean water, press with clean gauze, tell an adult'), q('Mạng nhện ở góc nhà đầy bụi và vi khuẩn.', 'Cobwebs in corners are full of dust and germs.'), true],
              [q('Đắp mạng nhện nhưng thổi sạch bụi trước, vì thổi vài cái là vi khuẩn bay hết ra khỏi sợi tơ rồi', 'Use the cobweb but blow the dust off first, since a few puffs send every germ flying off the threads'), q('Hơi thở của mình có sạch vi khuẩn không?', 'Is your breath free of germs?')],
              [q('Đắp thật dày', 'Pile on a thick layer'), q('Dày hơn thì bụi ít đi hay nhiều thêm?', 'Does thicker mean less dust or more?')],
              [q('Để máu tự khô', 'Just let it dry up'), q('Ép vết thương có giúp máu ngưng nhanh hơn không?', 'Would pressing help it stop sooner?')]
            ],
            q('Ép liền 10 phút mà máu chưa ngưng, hoặc vết sâu, bẩn thì đi khám và hỏi bác sĩ về mũi uốn ván.', 'If it still bleeds after 10 minutes of pressing, or is deep or dirty, see a doctor and ask about a tetanus jab.'),
            { svg: figA1, alt: q('Ngón tay bị đứt.', 'A cut finger.') }),
          mc('c12sk-a2', 'connect',
            q('Dây leo núi được làm cho giãn ra một chút khi người leo trượt chân, nhờ vậy lưng không bị giật mạnh. Giống điều gì trong bài?', 'A climbing rope is made to stretch a little when the climber slips, so the back takes no hard jerk. What in the lesson is this like?'),
            [
              [q('Keo dính trên vòng xoắn', 'Glue on the spiral'), q('Sợi dây leo núi có dính tay không?', 'Is a climbing rope sticky?')],
              [q('Nước bị rút trong ống tơ', 'Water drawn off in the duct'), q('Dây leo núi đỡ người nhờ khô đi à?', 'Does the rope catch you by drying?')],
              [q('Nhện ăn lại lưới cũ', 'A spider eating its old web'), q('Có thứ gì được tái chế không?', 'Is anything being recycled?')],
              [q('Phần cuộn lộn xộn trải ra dần, nên cú va kéo dài và nhẹ đi', 'Jumbled parts unroll bit by bit, so the blow is spread out and gentler'), q('Cùng cách: thêm thời gian thì bớt lực.', 'Same trick: more time means less force.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dây leo núi giãn nhờ cách bện sợi. Tơ giãn từ trong từng phân tử.', 'The picture breaks at one point: rope stretches through its weave. Silk stretches within each molecule.'),
            { svg: figA2, alt: q('Người treo trên dây.', 'A person hanging on a rope.') }),
          {
            id: 'c12sk-a3', type: 'open', kind: 'explain',
            prompt: q('Trên mạng rao: “Áo 100% tơ nhện, chống đạn, chỉ 300 nghìn.” Chú của con định đặt mua. Con nói gì với chú?', 'An online ad says, “100% spider silk shirt, bulletproof, just 300 thousand dong.” Your uncle is about to order. What do you tell him?'),
            figure: { svg: figA3, alt: q('Chiếc áo rao bán.', 'The shirt for sale.') },
            points: [
              q('Nêu chỗ khó tin: nhện khó nuôi chung, tơ thật rất hiếm nên giá ấy vô lí.', 'Point out the doubt: spiders are hard to farm and real silk is rare, so the price is odd.'),
              q('Nói về “chống đạn”: một lớp vải mỏng không cản nổi, đừng tin mà gặp nguy.', 'On “bulletproof”: one thin layer stops nothing, and trusting it is dangerous.'),
              q('Khuyên kiểm tra: nhãn thành phần, người bán, giấy thử nghiệm, khoan trả tiền.', 'Advise checking the label, the seller and test papers, and not paying yet.')
            ],
            model: q('Chú khoan mua nha. Nhện nhốt chung là ăn thịt nhau, tơ thật hiếm lắm, đâu có giá đó. Chắc là vải polyester thôi. Còn chống đạn thì một lớp vải mỏng không cản được gì, tin vô là nguy. Chú hỏi họ nhãn thành phần với giấy thử nghiệm đi, chưa có thì đừng chuyển tiền.', 'Please wait. Spiders kept together eat each other, so real silk is very rare and never that cheap. It is probably polyester. And one thin layer of cloth stops no bullet; trusting it is dangerous. Ask for the fibre label and test papers, and send no money until you see them.'),
            explain: q('Vài món dệt từ tơ nhện thật đã có, nhưng phải gom tơ của hơn một triệu con nhện, mất nhiều năm.', 'A few real spider-silk cloths exist, but they took silk from over a million spiders and several years.')
          }
        ],
        mission: q('Tóc cũng là protein. Lấy một sợi tóc rụng dài, dán một đầu vào mép bàn, đầu kia dán vào túi giấy nhỏ. Bỏ từng đồng xu vào. Đoán trước: mấy đồng thì đứt? Nhìn kĩ xem tóc có dài ra không.', 'Hair is protein too. Tape one end of a long fallen hair to a table edge and the other to a small paper bag. Add coins one by one. Guess first: how many until it snaps? Watch whether the hair gets longer.')
      },
      review: {
        cards: [
          { id: 'c12sk-r1', front: q('Tơ nhện là chất gì?', 'What is spider silk?'), back: q('Protein.', 'Protein.') },
          { id: 'c12sk-r2', front: q('Phần nào làm sợi chắc?', 'What makes it strong?'), back: q('Khối tinh thể phiến β.', 'Crystal blocks of β-sheet.') },
          { id: 'c12sk-r3', front: q('Phần nào làm sợi giãn?', 'What lets it stretch?'), back: q('Đoạn rối nhiều glycine.', 'Loose stretches rich in glycine.') },
          { id: 'c12sk-r4', front: q('Bền gấp 5 lần thép khi nào?', 'When is it 5 times as strong as steel?'), back: q('Khi so cùng cân nặng.', 'When compared at equal mass.') },
          { id: 'c12sk-r5', front: q('Đứt tay có đắp mạng nhện không?', 'Cobweb on a cut?'), back: q('Không: rửa sạch, ép gạc sạch.', 'No: rinse and press with clean gauze.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
