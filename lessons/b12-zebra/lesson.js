/* Lesson: b12-zebra — Sọc ngựa vằn: kiểm giả thuyết thích nghi, đối chứng, chọn lọc tự nhiên (Sinh học 12, tiến hoá, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-zebra/clue-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', GS = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function hide(x, y, w, h) { var s = rect(x, y, w, h, '#fff', 6), i; for (i = 1; i < 5; i++) s += path('M' + (x + i * w / 5) + ',' + (y + 2) + ' V' + (y + h - 2), INK, w / 12); return s; }
  function fly(x, y) { return '<ellipse cx="' + (x - 6) + '" cy="' + (y - 5) + '" rx="6" ry="3.5" fill="#e2e8f0" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="' + (x + 6) + '" cy="' + (y - 5) + '" rx="6" ry="3.5" fill="#e2e8f0" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="4.5" ry="7" fill="' + INK + '"/>'; }
  function horse(x, y, c) { var s = path('M' + (x - 20) + ',' + (y + 10) + ' V' + (y + 38) + ' M' + (x - 10) + ',' + (y + 10) + ' V' + (y + 38) + ' M' + (x + 12) + ',' + (y + 10) + ' V' + (y + 38) + ' M' + (x + 21) + ',' + (y + 10) + ' V' + (y + 38), INK, 4) + '<path d="M' + (x - 26) + ',' + (y - 10) + ' Q' + x + ',' + (y - 6) + ' ' + (x + 16) + ',' + (y - 12) + ' L' + (x + 32) + ',' + (y - 38) + ' L' + (x + 37) + ',' + (y - 32) + ' L' + (x + 52) + ',' + (y - 18) + ' L' + (x + 46) + ',' + (y - 11) + ' L' + (x + 35) + ',' + (y - 16) + ' L' + (x + 26) + ',' + (y + 12) + ' Q' + x + ',' + (y + 18) + ' ' + (x - 26) + ',' + (y + 12) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; return s; }
  function bars(x, y) { return path('M' + (x - 17) + ',' + (y - 6) + ' V' + (y + 11) + ' M' + (x - 8) + ',' + (y - 5) + ' V' + (y + 12) + ' M' + (x + 1) + ',' + (y - 6) + ' V' + (y + 12) + ' M' + (x + 10) + ',' + (y - 7) + ' V' + (y + 11), INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(horse(92, 62, '#fff') + bars(92, 62) + path('M54,106 H150', '#ca8a04', 5) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figIdeas = centred(big(68, 70, '1', BL, 30) + big(98, 70, '2', GN, 30) + big(128, 70, '3', OR, 30) + big(158, 70, '4', RD, 30), 85);
  var figTest = centred(hide(58, 40, 44, 44) + path('M110,62 H128 M121,55 L129,62 L121,69', INK, 4) + rect(136, 40, 34, 44, '#fff', 3) + path('M143,62 L150,72 L163,50', GN, 4), 86);
  var figMap = centred('<path d="M66,30 Q100,16 134,32 Q142,60 122,76 Q112,106 98,106 Q88,92 84,72 Q60,60 66,30 Z" fill="' + GS + '" stroke="' + INK + '" stroke-width="3"/>' + fly(88, 50) + fly(114, 60), 99);

  /* learning part 2 */
  var figCoats = centred(rect(56, 40, 30, 46, '#1f2937', 5) + rect(94, 40, 30, 46, '#fff', 5) + hide(132, 40, 34, 46), 89);
  var figMiss = centred(hide(120, 32, 40, 62) + path('M56,34 Q84,40 106,58 Q92,78 62,90 M72,80 L61,90 L75,94', OR, 3.5), 92);
  var figBarrel = centred(hide(60, 40, 38, 54) + rect(112, 40, 38, 54, GY, 6) + path('M66,24 H92 M118,24 H144', RD, 5), 95);

  /* learning part 3 */
  var figFoal = centred(horse(92, 62, '#fff') + bars(92, 62) + fly(66, 28), 101);
  var figOpen = centred(ball(80, 60, 22, '#fff') + path('M96,76 L116,98', INK, 7) + big(142, 66, '?', BL, 34), 95);

  /* questions */
  var figC1 = card(rect(56, 42, 30, 42, '#1f2937', 5) + rect(94, 42, 30, 42, '#fff', 5) + hide(132, 42, 34, 42) + sep(186) + ques(293, 84), 126);
  var figC2 = card(horse(92, 62, '#d6a57a') + '<path d="M66,50 H106 V78 H66 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M74,52 V76 M82,52 V76 M90,52 V76 M98,52 V76', INK, 3.5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(horse(92, 62, '#fff') + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M56,96 Q100,60 146,96 Z', GN, 4) + fly(100, 40) + path('M82,24 L118,56', RD, 5) + sep(166) + ques(283, 84), 126);
  var figP3 = card(ball(78, 62, 23, '#f59e0b') + ball(78, 62, 14, '#fde68a') + ball(73, 59, 2, INK) + ball(83, 59, 2, INK) + path('M110,62 H146', GY, 4) + sep(166) + ques(283, 84), 126);
  var figP4 = card(rect(60, 36, 32, 54, '#78716c', 5) + hide(110, 36, 34, 54) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(fly(76, 62) + ball(122, 62, 22, '#fff') + path('M122,48 V62 L132,68', INK, 4) + sep(166) + ques(283, 84), 126);
  var figA1 = card(horse(88, 64, '#92400e') + fly(66, 30) + fly(92, 38) + sep(170) + ques(285, 84), 126);
  var figA2 = card(path('M60,104 L88,22 M60,104 H146 M146,104 L118,22 M88,22 H118 M81,42 H125 M74,62 H132 M67,82 H139', INK, 4) + sep(168) + ques(284, 84), 126);
  var figA3 = card(hide(66, 44, 56, 48) + path('M66,50 L54,66 M122,50 L134,66', INK, 6) + fly(152, 36) + sep(178) + ques(289, 84), 126);
  var figSummary = centred(hide(120, 32, 40, 62) + path('M56,34 Q84,40 106,58 Q92,78 62,90 M72,80 L61,90 L75,94', OR, 3.5), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-zebra',
    version: 1,
    minutes: 45,
    summary: q('Muốn biết sọc ngựa vằn để làm gì, người ta kiểm từng giả thuyết. Chứng cứ mạnh nhất tới giờ: ruồi cắn khó đậu lên mặt sọc.', 'To learn what zebra stripes are for, each hypothesis is tested. The best evidence so far: biting flies struggle to land on stripes.'),
    terms: [q('giả thuyết', 'hypothesis'), q('đối chứng', 'control'), q('chọn lọc tự nhiên', 'natural selection'), q('ruồi trâu', 'horsefly')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Người có học', verified: '2026-12-27', title: q('Vì sao ngựa vằn có sọc?', 'Why do zebras have stripes? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=jRCNiJCrFl8' },
      { kind: 'video', lang: 'en', source: 'University of California Television (UCTV)', verified: '2026-12-27', title: q('Sọc ngựa vằn cản ruồi cắn thế nào? (tiếng Anh)', 'How do zebra stripes stop biting flies?'), url: 'https://www.youtube.com/watch?v=mfxPtmoobiw' }
    ],
    steps: {
      hook: {
        scenario: q('Đồng cỏ vàng, trống trải. Một bầy thú mặc áo trắng xen đen, ai cũng thấy. Áo ấy đâu có giống cỏ.', 'A wide yellow grassland. A herd stands there in black and white stripes for all to see. That coat looks nothing like grass.'),
        prompt: q('Chứng cứ mạnh nhất nói sọc để làm gì?', 'What does the best evidence say stripes are for?'),
        figure: { svg: figHook, alt: q('Ngựa vằn đứng trên cỏ.', 'A zebra standing on grass.') },
        options: [
          { text: q('Làm sư tử hoa mắt', 'To dazzle lions') },
          { text: q('Làm mát da', 'To cool the skin') },
          { text: q('Làm ruồi khó đậu', 'To make landing hard for flies') }
        ],
        answer: 2,
        reveal: q('Làm ruồi khó đậu. Người ta quay phim và thấy ruồi trâu vẫn bay tới ngựa vằn, nhưng đáp trượt hoặc đụng rồi văng ra. Ý hoa mắt sư tử và ý làm mát thì chưa qua nổi các lần kiểm tra.', 'To make landing hard for flies. Films show horseflies still fly up to zebras but miss, or bump and bounce off. The ideas of dazzling lions and of cooling have not held up well when tested.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-zebra/clue-lab',
        tasks: [
          { id: 'b12zb-t1', auto: true, text: q('Mở Chấm chứng cứ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Weigh the clue. Get 4 cases right on the first guess.') },
          { id: 'b12zb-t2', auto: true, text: q('Mở Bộ áo để làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the outfit for. Get 4 cases right on the first guess.') },
          { id: 'b12zb-t3', auto: false, text: q('Chọn một con vật quanh nhà có hoa văn: mèo mướp, bướm, thằn lằn. Đặt hai giả thuyết xem hoa văn để làm gì, rồi nghĩ cách kiểm từng ý. Kể rồi đánh dấu.', 'Pick a patterned animal near home: a tabby cat, a butterfly, a lizard. Make two hypotheses about its pattern and think how to test each. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhiều lời giải thích', 'Many explanations'), items: [
              { svg: figIdeas, alt: q('Bốn con số cho bốn ý.', 'Four numbers for four ideas.'), text: q('Có bốn **giả thuyết** chính: trốn **thú săn**, **làm mát**, **nhận ra nhau**, tránh **ruồi cắn**.', 'There are four main **hypotheses**: fooling **hunters**, **cooling**, **knowing each other**, avoiding **biting flies**.') },
              { svg: figTest, alt: q('Da sọc và phiếu kiểm tra.', 'Striped hide and a check sheet.'), text: q('Nghe hợp lí thì chưa đủ. Mỗi ý phải **đoán trước** một điều **đo được**, rồi đem đi kiểm.', 'Sounding right is not enough. Each idea must **predict** something we can **measure**, and then be tested.') },
              { svg: figMap, alt: q('Bản đồ có ruồi.', 'A map with flies.'), text: q('Người ta chồng **bản đồ ruồi cắn** lên bản đồ các loài họ ngựa. Hai thứ khớp nhau **hơn hẳn** các ý khác.', 'Scientists laid a **map of biting flies** over a map of wild horses. The match **beat** the other ideas.') }
          ] },
          { type: 'check', question: mc('b12zb-c1', 'predict',
            q('Nhóm nghiên cứu khoác lần lượt ba tấm áo lên cùng những con ngựa nhà: đen, trắng và sọc. Áo nào ít ruồi trâu đậu nhất?', 'Researchers put three coats, one after another, on the same farm horses: black, white and striped. On which do the fewest horseflies land?'),
            [
              [q('Áo trắng', 'The white one'), q('Áo trắng cũng có cả ngàn điểm đậu trơn láng. Ruồi có thấy khó không?', 'White is one plain surface. Is that hard to land on?')],
              [q('Áo sọc', 'The striped one'), q('Ít hơn hẳn cả hai áo một màu.', 'Far fewer than on either plain coat.'), true],
              [q('Ba áo như nhau', 'All three the same'), q('Nếu vậy sọc có ích gì cho chuyện ruồi?', 'Then what would stripes do about flies?')],
              [q('Áo đen, vì ruồi sợ bóng tối nên hễ thấy vật màu đen là tưởng trời sắp tối rồi bay hết về tổ ngủ', 'The black one, because flies fear the dark and at the sight of black think night is coming and go home to sleep'), q('Ruồi trâu có tránh bò đen không?', 'Do horseflies stay away from black cattle?')]
            ],
            q('Dùng cùng những con ngựa thì mùi và dáng không đổi. Khác biệt chỉ còn ở tấm áo.', 'With the same horses, scent and shape stay the same. The coat is the difference left.'),
            { svg: figC1, alt: q('Ba tấm áo đen, trắng, sọc.', 'Three coats: black, white, striped.') }) },
          { type: 'chain', title: q('Đem ra kiểm', 'Put to the test'), items: [
              { svg: figCoats, alt: q('Ba tấm áo cho ngựa.', 'Three coats for a horse.'), text: q('Ngựa khoác áo sọc: ruồi vẫn **bay quanh** như cũ, nhưng **đậu** ít hơn hẳn so với áo đen, áo trắng.', 'On striped coats flies still **circled** as before but **landed** far less than on black or white ones.') },
              { svg: figMiss, alt: q('Đường bay chệch khỏi da sọc.', 'A flight path that turns away from stripes.'), text: q('Phim quay chậm cho thấy ruồi **không giảm tốc** khi tới gần sọc. Nó **bay vụt qua** hoặc **đụng rồi văng**.', 'Slow film shows flies **fail to brake** near stripes. They **shoot past** or **bump and bounce**.') },
              { svg: figBarrel, alt: q('Hai thùng nóng bằng nhau.', 'Two barrels equally warm.'), text: q('Thùng nước bọc **da sọc** phơi nắng không mát hơn thùng bọc **da xám**. Ý làm mát bị **yếu đi**.', 'Water barrels in **striped hide** stayed no cooler in the sun than **grey** ones. The cooling idea was **weakened**.') }
          ] },
          { type: 'check', question: mc('b12zb-c2', 'explain',
            q('Khi ngựa mặc áo sọc, đầu của nó vẫn để trần. Ruồi đậu lên đầu nhiều y như lúc nó mặc áo khác. Chi tiết này cho biết điều gì?', 'While a horse wore the striped coat, its head was bare. Flies landed on the head just as often as with other coats. What does this tell us?'),
            [
              [q('Thí nghiệm bị hỏng', 'The experiment failed'), q('Phần thân có khác nhau giữa các áo không?', 'Did the body differ between coats?')],
              [q('Ruồi thích đầu ngựa hơn', 'Flies prefer heads'), q('Câu hỏi là đầu với thân, hay áo này với áo kia?', 'Is it head against body, or coat against coat?')],
              [q('Ruồi vẫn đông như thường; chỉ chỗ có sọc là chúng khó đậu', 'There were as many flies as ever; it was the striped part they could not land on'), q('Cái đầu trần làm phần đối chứng.', 'The bare head serves as a control.'), true],
              [q('Ngựa biết mình đang mặc áo sọc nên hãnh diện, lắc mình liên tục làm ruồi phải dồn hết lên trên đầu', 'The horse knew it wore stripes, felt proud and kept shaking, so all the flies had to crowd onto its head'), q('Nếu dồn lên đầu thì số ruồi ở đầu phải ra sao?', 'If they crowded there, what would the head count do?')]
            ],
            q('Nếu hôm ấy tình cờ ít ruồi, đầu ngựa cũng phải vắng ruồi theo.', 'Had there been few flies that day by chance, the head would have been quiet too.'),
            { svg: figC2, alt: q('Ngựa mặc áo sọc, đầu để trần.', 'A horse in a striped coat, head bare.') }) },
          { type: 'chain', title: q('Từ con ruồi tới cả loài', 'From a fly to a species'), items: [
              { svg: figFoal, alt: q('Ngựa vằn và một con ruồi.', 'A zebra and a fly.'), text: q('Ruồi cắn lấy máu và **truyền bệnh**. Con ít bị cắn thì **khoẻ hơn**, để lại **nhiều con hơn**.', 'Biting flies take blood and **spread disease**. The less bitten stay **healthier** and leave **more young**.') },
              { svg: figOpen, alt: q('Kính lúp và dấu hỏi.', 'A magnifier and a question mark.'), text: q('Còn điều **chưa rõ**: vì sao mắt ruồi bị rối. Khoa học giữ ý **mạnh nhất tới nay**, và vẫn kiểm tiếp.', 'Some things are **unclear**, such as why a fly’s eye is confused. Science keeps the **best idea so far** and goes on testing.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gom chứng cứ thành “hợp” và “yếu”. Thật ra sọc có thể có nhiều việc, và các nhà khoa học còn tranh luận.', 'We sort evidence into “fits” and “weakens”. Stripes may do several jobs, and scientists still argue about it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nếu ý này đúng thì ta phải thấy điều gì? Đã ai đo chưa?', 'Ask: if this idea is right, what should we see? Has anyone measured it?') },
        keyPoints: [
          { svg: figTest, alt: q('Đoán rồi đo.', 'Predict, then measure.'), text: q('Ý hay phải đoán được điều đo được.', 'A good idea predicts something measurable.') },
          { svg: figMiss, alt: q('Cú đáp hỏng.', 'A failed landing.'), text: q('Ruồi tới gần sọc thì đáp trượt.', 'Close to stripes, flies fail to land.') },
          { svg: figFoal, alt: q('Chọn lọc.', 'Selection.'), text: q('Ít bị cắn, để lại nhiều con hơn.', 'Bitten less, leaving more young.') }
        ],
        links: [
          { lesson: 'b12-darwin', note: q('Con đã biết chọn lọc tự nhiên giữ lại biến dị có lợi. Sọc ngựa vằn là một lần đi tìm xem cái lợi ấy là gì.', 'You know natural selection keeps useful variations. Zebra stripes are a hunt for what the use is.') },
          { lesson: 'b10-methods', note: q('Con đã biết phải có đối chứng. Ở đây cái đầu trần của con ngựa chính là đối chứng.', 'You know an experiment needs a control. Here the horse’s bare head is one.') }
        ]
      },
      practice: {
        questions: [
          mc('b12zb-p1', 'find-error',
            q('Bạn nói: “Tổ tiên ngựa vằn bị ruồi cắn khổ quá nên tự mọc sọc để tránh.” Nhầm ở đâu?', 'A friend says, “Zebra ancestors were bitten so badly that they grew stripes to escape.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con muốn cao thêm thì có tự cao lên không?', 'If you wish to be taller, do you grow?')],
              [q('Phải nói là do sư tử', 'It should say lions'), q('Đổi con vật thì câu ấy hết nhầm chưa?', 'Does swapping the animal fix the sentence?')],
              [q('Tổ tiên ngựa vằn không hề bị ruồi cắn, vì ruồi chỉ mới xuất hiện trên Trái Đất sau khi có chuồng ngựa thôi', 'Zebra ancestors were never bitten, because flies came to Earth just after people began to build stables'), q('Ruồi có trước hay sau chuồng ngựa?', 'Which came first, flies or stables?')],
              [q('Con nhiều sọc, con ít sọc đã có sẵn; con ít bị cắn để lại nhiều con hơn', 'Some were already stripier than others; the less bitten left more young'), q('Biến dị có trước, chọn lọc theo sau.', 'Variation first, selection after.'), true]
            ],
            q('Không con nào đổi áo trong đời mình. Cả bầy đổi dần, qua rất nhiều thế hệ.', 'No animal changed its coat in its lifetime. The herd changed bit by bit, over many generations.'),
            { svg: figP1, alt: q('Một con ngựa chưa có sọc.', 'A horse with no stripes.') }),
          mc('b12zb-p2', 'what-if',
            q('Giả sử một bầy ngựa vằn sống rất lâu trên hòn đảo không hề có ruồi cắn. Sau hàng nghìn thế hệ, bộ sọc có thể ra sao?', 'Suppose a herd of zebras lives for ages on an island with no biting flies at all. After thousands of generations, what may happen to the stripes?'),
            [
              [q('Chắc chắn đậm hơn', 'They surely get bolder'), q('Còn điều gì thưởng cho con đậm sọc không?', 'Is anything still rewarding bold stripes?')],
              [q('Biến mất ngay đời đầu', 'Gone in one generation'), q('Gene của bầy có đổi hết trong một đời không?', 'Can a herd’s genes all change in one step?')],
              [q('Có thể nhạt dần, vì con ít sọc không còn chịu thiệt', 'They may fade, since less stripy ones no longer lose out'), q('Hết áp lực thì đột biến làm nhạt sọc được giữ lại.', 'Without the pressure, fading mutations can stay.'), true],
              [q('Chuyển thành chấm tròn, vì ở đảo thì con nào cũng phải đổi áo cho hợp với hình dạng tròn của hòn đảo', 'They turn into dots, because on an island every animal has to change its coat to match the round shape of the land'), q('Hình hòn đảo có vào được gene không?', 'Can an island’s shape get into genes?')]
            ],
            q('Nói “có thể” vì sọc có khi còn việc khác, như giúp nhận ra nhau.', 'We say “may” because stripes might have other jobs too, such as telling each other apart.'),
            { svg: figP2, alt: q('Đảo không có ruồi.', 'An island with no flies.') }),
          mc('b12zb-p3', 'explain',
            q('Người đứng xa vẫn thấy sọc. Nhưng ban ngày, xa quá 50 m là sư tử khó tách được sọc trắng khỏi sọc đen. Điều này làm yếu ý nào, vì sao?', 'People can see the stripes from afar. But by day, beyond 50 m a lion can hardly tell white stripe from black. Which idea does this weaken, and why?'),
            [
              [q('Ý tránh ruồi, vì sư tử không phải là ruồi', 'The fly idea: a lion is no fly'), q('Mắt sư tử có cho biết gì về mắt ruồi không?', 'Do lion eyes tell us about fly eyes?')],
              [q('Ý trốn sư tử, vì từ xa nó chẳng thấy sọc để mà bị đánh lừa', 'The hiding-from-lions idea: from afar it sees no stripes to be fooled by'), q('Còn khi tới gần, nó đã nghe và ngửi thấy mồi.', 'Up close, it can already hear and smell its prey.'), true],
              [q('Ý làm mát', 'The cooling idea'), q('Mắt sư tử có đổi được nhiệt độ da không?', 'Do a lion’s eyes change skin temperature?')],
              [q('Không ý nào', 'None'), q('Từ xa, một vật mờ xám có giống lùm cây không?', 'From afar, does a grey blur look like bushes?')]
            ],
            q('Người ta tính điều ấy bằng cách lọc ảnh cho giống những gì mắt sư tử thấy.', 'Scientists worked that out by filtering photos to match what a lion’s eye can see.'),
            { svg: figP3, alt: q('Mặt sư tử nhìn ra xa.', 'A lion looking into the distance.') }),
          {
            id: 'b12zb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong một lần đếm giả định, áo một màu có 120 lượt ruồi đậu. Áo sọc ít hơn 85%. Áo sọc có bao nhiêu lượt?', 'In an imagined count, flies landed 120 times on a plain coat. The striped coat had 85% fewer. How many landings did it have?'),
            figure: { svg: figP4, alt: q('Áo một màu và áo sọc.', 'A plain coat and a striped one.') },
            answer: 18, tolerance: 0, unit: q('lượt', 'landings'),
            commonErrors: [
              { value: 102, feedback: q('Đó là số lượt bớt đi. Còn lại bao nhiêu?', 'That is how many were lost. How many are left?') },
              { value: 35, feedback: q('Con lấy 120 trừ 85. Nhưng 85 là phần trăm, không phải số lượt.', 'You did 120 minus 85. But 85 is a percentage, not a count.') }
            ],
            wrongFeedback: q('Bớt 85% thì còn mấy phần trăm?', 'Take away 85%: what percentage is left?'),
            hint: q('Còn 15%. Tính 15% của 120.', '15% is left. Find 15% of 120.'),
            explain: q('Một lần đếm chưa đủ tin. Nhóm nghiên cứu phải lặp lại nhiều ngày, trên nhiều con ngựa.', 'One count is not enough. Researchers repeat it on many days with many horses.')
          },
          {
            id: 'b12zb-p5', type: 'order', kind: 'predict',
            prompt: q('Kiểm một lời giải thích về sọc: xếp thứ tự.', 'Testing an explanation for stripes: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đưa ra một lời giải thích: sọc để làm mát', 'Offer an explanation: stripes cool the body') },
              { text: q('Suy ra điều phải thấy: vật bọc da sọc sẽ mát hơn', 'Work out what we should see: striped things stay cooler') },
              { text: q('Phơi nắng thùng bọc da sọc và thùng bọc da xám, đo nhiệt độ', 'Put striped and grey barrels in the sun and measure') },
              { text: q('So kết quả với điều đã đoán, rồi giữ hay bỏ', 'Compare with the prediction, then keep or drop it') }
            ],
            wrongFeedback: q('Phải đoán trước khi đo.', 'Predict before you measure.'),
            hint: q('Ý, điều phải thấy, đo, so.', 'Idea, prediction, test, compare.'),
            explain: q('Đoán trước thì không thể sửa lời cho khớp kết quả.', 'A prediction made first cannot be bent to fit the result.')
          },
          mc('b12zb-p6', 'compute',
            q('Đếm được 36 con ruồi đậu lên một con bò trong 8 phút. Trung bình mỗi phút có bao nhiêu con?', 'You count 36 flies landing on a cow in 8 minutes. What is the average per minute?'),
            [
              [q('4,5 con', '4.5 flies'), q('36 chia 8.', '36 divided by 8.'), true],
              [q('288 con', '288 flies'), q('Con nhân. Một phút sao nhiều hơn cả 8 phút?', 'You multiplied. How can one minute hold more than all eight?')],
              [q('28 con', '28 flies'), q('Con trừ số phút khỏi số ruồi. Hai thứ khác loại.', 'You took minutes away from flies. Those are different things.')],
              [q('45 con', '45 flies'), q('Lệch một hàng. Thử nhân ngược với 8.', 'One place out. Multiply back by 8.')]
            ],
            q('Đổi ra mỗi phút thì mới so được hai lần đếm dài ngắn khác nhau.', 'Per-minute rates let you compare counts that lasted different times.'),
            { svg: figP6, alt: q('Con ruồi và đồng hồ.', 'A fly and a clock.') })
        ]
      },
      apply: {
        intro: q('Sơn sọc cho bò, tấm thảm rối mắt, và chiếc áo “chống muỗi”.', 'Stripes for cattle, a dizzy carpet, and a “mosquito-proof” shirt.'),
        questions: [
          mc('b12zb-a1', 'real-world',
            q('Nhà cậu con nuôi bò, ruồi bu đầy. Cậu nghe nói vẽ sọc trắng lên bò thì bớt ruồi, định lấy sơn tường ra vẽ. Con góp ý gì?', 'Your uncle’s cattle are covered in flies. He has heard that white stripes help and is about to use wall paint. What do you suggest?'),
            [
              [q('Hỏi thú y loại màu an toàn cho da, vẽ thử vài con rồi đếm so với con không vẽ', 'Ask a vet for a skin-safe colour, try a few cows and count against unpainted ones'), q('Vừa an toàn vừa biết có hiệu quả thật không.', 'Safe, and you learn if it truly works.'), true],
              [q('Vẽ hết cả đàn ngay hôm nay, vì đã có người làm thí nghiệm ở nước ngoài rồi thì về đây khỏi cần đếm lại nữa', 'Paint the whole herd today: someone abroad has already done the experiment, so there is no need to count again here'), q('Ruồi và bò ở đây có giống ở đó không?', 'Are the flies and cows here the same as there?')],
              [q('Mặc kệ ruồi', 'Ignore the flies'), q('Bò bị cắn nhiều thì ăn uống ra sao?', 'How well does a badly bitten cow feed?')],
              [q('Xịt thuốc muỗi vào mắt bò', 'Spray insecticide in their eyes'), q('Thuốc ấy vào mắt con thì sao?', 'What if it got into your eyes?')]
            ],
            q('Dọn phân, giữ chuồng khô và đặt bẫy ruồi vẫn là việc chính.', 'Clearing dung, keeping the shed dry and setting fly traps are still the main work.'),
            { svg: figA1, alt: q('Con bò và lũ ruồi.', 'A cow and some flies.') }),
          mc('b12zb-a2', 'connect',
            q('Cầu thang trải thảm kẻ sọc rối mắt. Người bước xuống dễ hụt chân, vì khó thấy mép bậc nằm ở đâu. Giống điều gì trong bài?', 'A staircase has a carpet of confusing stripes. People coming down miss a step, as it is hard to see where each edge is. What in the lesson is this like?'),
            [
              [q('Con công xoè đuôi cho con mái ngắm', 'A peacock on show'), q('Người đi thang có đang được mời chào không?', 'Is the carpet inviting anyone?')],
              [q('Sọc nhạt dần khi hết ruồi', 'Stripes fading on the island'), q('Tấm thảm có đổi qua các đời không?', 'Does the carpet change over generations?')],
              [q('Thùng nước phơi nắng', 'Barrels in the sun'), q('Chuyện này có ai đo nhiệt độ không?', 'Is anyone measuring heat?')],
              [q('Ruồi tới sát da sọc mà không ước lượng được chỗ đậu', 'A fly close to striped skin misjudges where to touch down'), q('Hoa văn làm hỏng cú đáp cuối cùng.', 'The pattern spoils the final approach.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ta biết khá rõ vì sao người hụt chân. Còn mắt ruồi bị rối ra sao thì vẫn đang được tìm hiểu.', 'The picture breaks at one point: we know quite well why people miss a step. How a fly’s eye is confused is still being studied.'),
            { svg: figA2, alt: q('Cầu thang nhiều vạch.', 'A staircase of many lines.') }),
          {
            id: 'b12zb-a3', type: 'open', kind: 'explain',
            prompt: q('Có quảng cáo: “Áo sọc ngựa vằn chống muỗi, mặc vào khỏi ngủ mùng, hết lo sốt xuất huyết.” Dì con định mua cho cả nhà. Con nói gì?', 'An advert says, “Zebra-striped shirts stop mosquitoes. No more nets, no more dengue.” Your aunt wants one for everyone. What do you say?'),
            figure: { svg: figA3, alt: q('Áo sọc và con muỗi.', 'A striped shirt and a mosquito.') },
            points: [
              q('Nói thí nghiệm làm với ruồi trâu trên ngựa, chưa phải muỗi trên người.', 'The tests were with horseflies on horses, not mosquitoes on people.'),
              q('Nói điều nguy hiểm: bỏ mùng là dễ bị muỗi truyền bệnh.', 'Name the danger: without a net, mosquitoes can pass on disease.'),
              q('Đề nghị: ngủ mùng cả ban ngày, đổ nước đọng, sốt cao thì đi khám.', 'Suggest: nets by day too, empty standing water, a doctor for high fever.')
            ],
            model: q('Dì ơi, thí nghiệm người ta làm với ruồi trâu đậu lên ngựa. Muỗi tìm mình nhờ hơi thở, mùi và hơi ấm, nên chưa ai chắc áo sọc cản được nó. Muỗi sốt xuất huyết lại chích ban ngày. Áo đẹp thì dì mua mặc, còn nhà mình ngủ trưa cũng giăng mùng và đổ nước đọng nha dì.', 'Auntie, those tests were on horseflies landing on horses. Mosquitoes find us by breath, smell and warmth, so nobody can be sure a striped shirt stops them. Dengue mosquitoes bite by day, too. Buy the shirt if you like the look, but let us use nets even for naps and empty any standing water.'),
            explain: q('Sốt cao liền 2 ngày, đau bụng, ói nhiều hoặc chảy máu chân răng thì phải đi khám ngay.', 'High fever for 2 days, belly pain, repeated vomiting or bleeding gums mean seeing a doctor at once.')
          }
        ],
        mission: q('Vẽ sọc đen đều nhau lên một tờ giấy, tờ kia để trắng. Đặt hai tờ xuống nền, bịt một mắt rồi đưa ngón tay chạm thật nhẹ vào giữa mỗi tờ. Đoán trước: tờ nào khó canh lúc chạm hơn? Thử 10 lần mỗi tờ và ghi lại.', 'Draw even black stripes on one sheet of paper and leave another blank. Lay both on the floor, cover one eye and lower a finger to touch the middle very lightly. Guess first: which makes the moment of touch harder to judge? Try each 10 times and keep a record.')
      },
      review: {
        cards: [
          { id: 'b12zb-r1', front: q('Giả thuyết phải làm được gì?', 'What must a hypothesis do?'), back: q('Đoán trước một điều đo được.', 'Predict something we can measure.') },
          { id: 'b12zb-r2', front: q('Ruồi làm gì khi tới sát mặt sọc?', 'What do flies do close to stripes?'), back: q('Không giảm tốc nên đáp trượt.', 'They fail to brake and miss.') },
          { id: 'b12zb-r3', front: q('Đầu ngựa để trần dùng làm gì?', 'What was the bare head for?'), back: q('Làm đối chứng.', 'It was a control.') },
          { id: 'b12zb-r4', front: q('Thùng nước cho biết gì?', 'What did the barrels show?'), back: q('Da sọc không mát hơn da xám.', 'Striped hide was no cooler than grey.') },
          { id: 'b12zb-r5', front: q('Ngựa vằn có tự mọc sọc vì muốn tránh ruồi không?', 'Did zebras grow stripes because they wanted to?'), back: q('Không. Con có sẵn nhiều sọc để lại nhiều con hơn.', 'No. Those already stripier left more young.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
