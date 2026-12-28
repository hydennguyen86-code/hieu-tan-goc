/* Lesson: b11-camel — Lạc đà: trữ nhiệt, cân bằng nước, hồng cầu bầu dục (Sinh học 11, cân bằng nội môi, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-camel/water-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', CM = '#d6a55c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function drop(x, y, k, c) { return '<path d="M' + x + ',' + (y - 12 * k) + ' Q' + (x + 10 * k) + ',' + (y + 1 * k) + ' ' + (x + 7 * k) + ',' + (y + 7 * k) + ' Q' + x + ',' + (y + 13 * k) + ' ' + (x - 7 * k) + ',' + (y + 7 * k) + ' Q' + (x - 10 * k) + ',' + (y + 1 * k) + ' ' + x + ',' + (y - 12 * k) + ' Z" fill="' + (c || '#60a5fa') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function camel(x, y) { return path('M' + (x - 24) + ',' + (y + 10) + ' V' + (y + 44) + ' M' + (x - 13) + ',' + (y + 12) + ' V' + (y + 44) + ' M' + (x + 10) + ',' + (y + 12) + ' V' + (y + 44) + ' M' + (x + 20) + ',' + (y + 10) + ' V' + (y + 44), INK, 4) + '<path d="M' + (x - 30) + ',' + (y + 14) + ' Q' + (x - 34) + ',' + (y - 6) + ' ' + (x - 18) + ',' + (y - 10) + ' Q' + (x - 4) + ',' + (y - 38) + ' ' + (x + 10) + ',' + (y - 10) + ' Q' + (x + 26) + ',' + (y + 2) + ' ' + (x + 34) + ',' + (y - 26) + ' L' + (x + 38) + ',' + (y - 34) + ' L' + (x + 56) + ',' + (y - 28) + ' L' + (x + 54) + ',' + (y - 20) + ' L' + (x + 44) + ',' + (y - 20) + ' Q' + (x + 40) + ',' + (y + 16) + ' ' + (x + 20) + ',' + (y + 16) + ' Z" fill="' + CM + '" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="' + (x + 43) + '" cy="' + (y - 27) + '" r="1.8" fill="' + INK + '"/>'; }
  function sun(x, y) { return ball(x, y, 9, '#fde047') + path('M' + x + ',' + (y - 15) + ' V' + (y - 19) + ' M' + x + ',' + (y + 15) + ' V' + (y + 19) + ' M' + (x - 15) + ',' + y + ' H' + (x - 19) + ' M' + (x + 15) + ',' + y + ' H' + (x + 19), OR, 3); }
  function moon(x, y) { return '<path d="M' + (x + 4) + ',' + (y - 13) + ' Q' + (x - 14) + ',' + (y - 8) + ' ' + (x - 10) + ',' + (y + 5) + ' Q' + (x - 4) + ',' + (y + 16) + ' ' + (x + 10) + ',' + (y + 8) + ' Q' + (x - 4) + ',' + (y + 4) + ' ' + (x + 4) + ',' + (y - 13) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function therm(x, h) { return rect(x - 6, 22, 12, 66, '#fff', 6) + ball(x, 94, 11, RD) + rect(x - 2, 88 - h, 4, h + 2, RD, 2, RD, 1); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(camel(92, 60) + sep(178) + ques(289, 84), 126);

  /* learning part 1 */
  var figSweat = centred(ball(84, 48, 20, '#fcd9b6') + drop(120, 34, 0.9) + drop(132, 62, 0.9) + drop(114, 86, 0.9), 99);
  var figWarm = centred(sun(72, 34) + therm(112, 22) + therm(146, 54), 95);
  var figNight = centred(moon(76, 44) + therm(114, 54) + therm(148, 22), 88);

  /* learning part 2 */
  var figNose = centred('<path d="M58,30 H112 Q140,34 142,56 Q142,76 112,78 H58 Z" fill="' + CM + '" stroke="' + INK + '" stroke-width="3"/>' + path('M66,44 Q80,36 94,44 Q108,52 122,46 M66,62 Q80,54 94,62 Q108,70 122,64', '#fff', 4) + drop(70, 98, 0.7) + drop(94, 98, 0.7), 100);
  var figKidney = centred('<path d="M84,28 Q124,24 124,62 Q124,100 84,96 Q66,92 74,76 Q82,62 74,48 Q66,32 84,28 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + drop(148, 62, 0.8, '#f59e0b'), 87);
  var figHump = centred(camel(92, 60) + path('M68,24 Q88,10 106,24', OR, 4), 95);

  /* learning part 3 */
  var figOval = centred(oval(74, 46, 17, 9, '#ef4444') + oval(112, 66, 17, 9, '#ef4444') + oval(74, 86, 17, 9, '#ef4444'), 107);
  var figSwell = centred(oval(72, 62, 15, 8, '#ef4444') + path('M94,62 H112 M105,55 L113,62 L105,69', INK, 4) + oval(146, 62, 24, 20, '#ef4444'), 87);

  /* questions */
  var figC1 = card(camel(88, 60) + drop(160, 60, 1) + sep(184) + ques(292, 84), 126);
  var figC2 = card(sun(70, 34) + path('M58,84 H146', INK, 5) + path('M66,82 V66 M78,82 V62 M90,82 V66 M102,82 V62 M114,82 V66 M126,82 V62 M138,82 V66', CM, 5) + sep(166) + ques(283, 84), 126);
  var figP1 = card(camel(88, 60) + path('M154,40 L172,76 M172,40 L154,76', RD, 5) + sep(190) + ques(295, 84), 126);
  var figP2 = card(moon(76, 48) + path('M110,92 Q102,80 110,68 Q118,56 110,44 M132,92 Q124,80 132,68 Q140,56 132,44', OR, 4) + sep(160) + ques(280, 84), 126);
  var figP3 = card(ball(78, 62, 14, '#ef4444') + oval(126, 62, 18, 10, '#ef4444') + drop(78, 28, 0.7) + drop(126, 28, 0.7) + sep(166) + ques(283, 84), 126);
  var figP4 = card(therm(82, 22) + path('M96,58 H114 M107,51 L115,58 L107,65', INK, 4) + therm(132, 54) + sep(160) + ques(280, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(drop(70, 60, 1.3) + path('M98,72 Q90,60 98,48 Q106,36 98,26 M120,72 Q112,60 120,48 Q128,36 120,26', OR, 4) + sep(148) + ques(274, 84), 126);
  var figA1 = card(sun(70, 34) + ball(118, 78, 20, '#fff') + '<path d="M118,68 L127,75 L124,86 H112 L109,75 Z" fill="' + INK + '"/>' + sep(158) + ques(279, 84), 126);
  var figA2 = card(rect(62, 30, 18, 70, '#c2410c', 2) + path('M62,54 H80 M62,78 H80', '#fff', 2.5) + sun(118, 40) + moon(118, 88) + sep(158) + ques(279, 84), 126);
  var figA3 = card(ball(76, 46, 17, '#fcd9b6') + path('M69,45 H73 M79,45 H83 M71,55 Q76,51 81,55', INK, 2.5) + path('M114,38 L118,94 H142 L146,38 Z', INK, 3.5) + rect(119, 62, 22, 30, '#bae6fd', 1, '#bae6fd', 1) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(sun(72, 34) + therm(112, 22) + therm(146, 54), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-camel',
    version: 1,
    minutes: 45,
    summary: q('Khi thiếu nước, lạc đà để thân ấm lên ban ngày rồi toả nhiệt ban đêm, đỡ phải đổ mồ hôi. Mũi, thận và ruột giữ lại từng giọt.', 'Short of water, a camel lets its body warm by day and sheds the heat at night, saving sweat. Nose, kidneys and gut keep every drop.'),
    terms: [q('cân bằng nước', 'water balance'), q('trữ nhiệt', 'heat storage'), q('thẩm thấu', 'osmosis'), q('hồng cầu bầu dục', 'oval red blood cells')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BLV Hải Thanh Plus', verified: '2026-12-27', title: q('Vì sao lạc đà chịu khát giỏi như vậy?', 'Why camels cope so well with thirst (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_twXImP7mfI' },
      { kind: 'video', lang: 'en', source: 'Inside Everything', verified: '2026-12-27', title: q('Lạc đà sống không có nước bằng cách nào (tiếng Anh)', 'How camels survive without water'), url: 'https://www.youtube.com/watch?v=uyVhkmhwpaE' }
    ],
    steps: {
      hook: {
        scenario: q('Giữa trưa sa mạc, người dẫn đường đổ mồ hôi ướt áo. Con lạc đà đã nhiều ngày chưa uống, da vẫn gần như khô ráo.', 'Noon in the desert. The guide’s shirt is soaked with sweat. The camel has not drunk for days, and its skin is almost dry.'),
        prompt: q('Nó chịu nóng bằng cách nào?', 'How does it bear the heat?'),
        figure: { svg: figHook, alt: q('Con lạc đà một bướu.', 'A one-humped camel.') },
        options: [
          { text: q('Lấy nước trong bướu ra dùng', 'It uses water from its hump') },
          { text: q('Da nó không thấy nóng', 'Its skin feels no heat') },
          { text: q('Để thân ấm lên, tối mới toả nhiệt', 'It warms up and cools at night') }
        ],
        answer: 2,
        reveal: q('Để thân ấm lên. Người phải giữ khoảng 37 °C nên trời nóng là đổ mồ hôi. Lạc đà khát thì cho thân ấm thêm vài độ, đợi đêm lạnh mới toả nhiệt ra. Nhờ vậy nó giữ lại được mấy lít nước mỗi ngày.', 'It lets itself warm up. People must stay near 37 °C, so they sweat in the heat. A thirsty camel lets its body gain a few degrees, then sheds that heat in the cold night. That saves it several litres of water a day.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-camel/water-lab',
        tasks: [
          { id: 'b11cm-t1', auto: true, text: q('Mở Nước còn hay mất. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Water kept or lost. Get 4 cases right on the first guess.') },
          { id: 'b11cm-t2', auto: true, text: q('Mở Chịu nóng kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it cope. Get 4 cases right on the first guess.') },
          { id: 'b11cm-t3', auto: false, text: q('Hà hơi vào gương lạnh bằng miệng, rồi thở ra bằng mũi vào gương. Lần nào mờ nhiều hơn? Đó là nước đang rời khỏi con. Kể rồi đánh dấu.', 'Breathe on a cool mirror with your mouth, then through your nose. Which fogs it more? That is water leaving you. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kho nhiệt di động', 'A walking heat store'), items: [
              { svg: figSweat, alt: q('Người đổ mồ hôi.', 'A sweating person.'), text: q('**Mồ hôi** bay hơi thì mang nhiệt đi. Làm vậy rất mát, nhưng tốn **nước**.', '**Sweat** carries heat away as it dries. That cools you well but costs **water**.') },
              { svg: figWarm, alt: q('Nhiệt kế lên cao dưới nắng.', 'A thermometer rising in the sun.'), text: q('Lạc đà khát thì **chưa đổ mồ hôi** vội. Nó để thân **ấm dần**, từ khoảng 34 °C lên gần 40 °C.', 'A thirsty camel **holds off sweating**. It lets its body **warm**, from about 34 °C to nearly 40 °C.') },
              { svg: figNight, alt: q('Nhiệt kế xuống thấp ban đêm.', 'A thermometer dropping at night.'), text: q('Đêm sa mạc **lạnh**. Nhiệt đã trữ **toả ra ngoài** mà không tốn **giọt nước nào**.', 'Desert nights are **cold**. The stored heat **flows out** without costing **a drop of water**.') }
          ] },
          { type: 'check', question: mc('b11cm-c1', 'predict',
            q('Giữa mùa nóng, một con lạc đà được uống nước thoải mái mỗi ngày. So với lúc phải nhịn khát, nhiệt độ thân nó lên xuống ra sao?', 'In the hot season, one camel gets all the water it wants every day. Compared with a thirsty time, how does its body temperature swing?'),
            [
              [q('Lên xuống nhiều hơn', 'It swings more'), q('Đủ nước thì nó còn ngại đổ mồ hôi không?', 'With plenty of water, need it avoid sweating?')],
              [q('Lên xuống ít hơn', 'It swings less'), q('Dư nước nên nó đổ mồ hôi cho mát.', 'It can afford to sweat and stay cool.'), true],
              [q('Y hệt nhau', 'Just the same'), q('Nó để thân ấm lên nhằm tiết kiệm thứ gì?', 'What was it saving by warming up?')],
              [q('Nguội dần tới khi bằng nước đá, vì nước uống vào bao nhiêu thì thân lạnh đi bấy nhiêu cho tới khi đóng băng', 'It cools until it is like ice, because every drink makes the body colder and colder until in the end it freezes'), q('Con uống ba ly nước thì có đóng băng không?', 'Do three glasses of water freeze you?')]
            ],
            q('Vậy để thân ấm lên là cách nó chọn khi thiếu nước, không phải lúc nào cũng thế.', 'So warming up is what it does when water is short, not all the time.'),
            { svg: figC1, alt: q('Lạc đà và giọt nước.', 'A camel and a drop of water.') }) },
          { type: 'chain', title: q('Giữ từng giọt', 'Keeping every drop'), items: [
              { svg: figNose, alt: q('Khoang mũi gấp nếp.', 'A folded nose passage.'), text: q('**Mũi** có nhiều nếp gấp lạnh. Lúc thở ra, một phần **hơi nước** đọng lại đó, không bay mất.', 'The **nose** has many cool folds. As it breathes out, some **water vapour** settles there instead of escaping.') },
              { svg: figKidney, alt: q('Quả thận và giọt nước tiểu sẫm.', 'A kidney and a dark drop.'), text: q('**Thận** làm nước tiểu thật **đặc**. **Ruột** hút lại nước nên phân rất khô.', 'The **kidneys** make very **concentrated** urine. The **gut** takes water back, so dung is very dry.') },
              { svg: figHump, alt: q('Bướu trên lưng.', 'The hump on its back.'), text: q('**Bướu** là kho **mỡ**. Mỡ dồn một chỗ thì phần thân còn lại **mỏng**, dễ toả nhiệt.', 'The **hump** is a store of **fat**. With fat in one place, the rest of the body stays **thin** and sheds heat.') }
          ] },
          { type: 'check', question: mc('b11cm-c2', 'explain',
            q('Cạo trụi lông một con lạc đà giữa mùa nóng thì nó lại đổ mồ hôi nhiều hơn con còn lông. Vì sao?', 'Shear a camel bare in the hot season and it sweats more than one with its coat on. Why?'),
            [
              [q('Vì nó mắc cỡ', 'It feels shy'), q('Mắc cỡ có làm nắng gắt hơn không?', 'Does shyness make the sun stronger?')],
              [q('Vì lông đã uống hết mồ hôi', 'The coat used to drink the sweat'), q('Lông giấu mồ hôi, hay làm da bớt nóng?', 'Does fur hide sweat, or keep heat off the skin?')],
              [q('Lớp lông chặn nắng và khí nóng; mất nó, da nhận nhiệt nhiều hơn', 'The coat blocked sun and hot air; without it the skin takes in more heat'), q('Trời nóng hơn thân thì áo dày thành áo chống nóng.', 'When air is hotter than the body, a coat keeps heat out.'), true],
              [q('Vì thợ cạo lông làm nó chạy trốn khắp sa mạc suốt cả tuần liền, mà chạy nhiều thì con nào chẳng ra mồ hôi', 'Because the shearer chases it round the desert for a whole week, and any animal that runs so much would sweat'), q('Nếu cả hai con cùng đứng yên thì sao?', 'What if both camels just stood still?')]
            ],
            q('Người sống ở sa mạc cũng mặc áo dài, rộng và kín thay vì cởi trần.', 'Desert people also wear long, loose robes rather than going bare.'),
            { svg: figC2, alt: q('Nắng chiếu lên lớp lông.', 'Sun on a coat of fur.') }) },
          { type: 'chain', title: q('Khi gặp giếng', 'At the well'), items: [
              { svg: figOval, alt: q('Ba hồng cầu bầu dục.', 'Three oval red cells.'), text: q('**Hồng cầu** lạc đà hình **bầu dục**. Thiếu nước, máu **đặc** lại mà chúng vẫn trôi được.', 'A camel’s **red cells** are **oval**. When it dries out and blood **thickens**, they still flow.') },
              { svg: figSwell, alt: q('Hồng cầu phồng lên.', 'A red cell swelling.'), text: q('Gặp giếng, nó uống **rất nhiều một lúc**. Hồng cầu **phồng** gần gấp đôi mà **không vỡ**.', 'At a well it drinks **a great deal at once**. Its red cells **swell** to nearly double and **do not burst**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi cả thân ấm lên đều. Thật ra não được giữ mát hơn, nhờ máu nguội đi khi chảy qua mũi.', 'We treat the body as warming evenly. The brain is kept cooler by blood that chills as it passes the nose.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước đang rời khỏi thân bằng đường nào, và con vật bịt đường ấy ra sao?', 'Ask: by which route is water leaving, and how does the animal close it?') },
        keyPoints: [
          { svg: figWarm, alt: q('Ấm lên.', 'Warm up.'), text: q('Trữ nhiệt ban ngày, khỏi tốn mồ hôi.', 'Store heat by day and save sweat.') },
          { svg: figNight, alt: q('Toả ra.', 'Let go.'), text: q('Đêm lạnh lấy nhiệt đi miễn phí.', 'The cold night takes the heat for free.') },
          { svg: figKidney, alt: q('Giữ nước.', 'Keep water.'), text: q('Mũi, thận, ruột đều thu nước lại.', 'Nose, kidneys and gut all reclaim water.') }
        ],
        links: [
          { lesson: 'b11-excretion', note: q('Con đã biết thận giữ hay thải nước tuỳ lúc. Thận lạc đà làm việc ấy tới mức rất cao.', 'You know kidneys keep or release water as needed. A camel’s kidneys push that very far.') },
          { lesson: 'b11-heatstroke', note: q('Con đã biết thân người nóng quá 40 °C là nguy hiểm. Vì vậy mẹo của lạc đà không dùng được cho người.', 'You know a human body above 40 °C is in danger. So the camel’s trick is not for us.') }
        ]
      },
      practice: {
        questions: [
          mc('b11cm-p1', 'find-error',
            q('Bạn nói: “Lạc đà chẳng cần nước, cả đời nhịn cũng được.” Nhầm ở đâu?', 'A friend says, “Camels need no water. They could go without all their lives.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy tới giếng nó uống để làm gì?', 'Then why does it drink at a well?')],
              [q('Phải nói là không cần ăn', 'It should say no food'), q('Nó lấy năng lượng ở đâu để đi?', 'Where would it get energy to walk?')],
              [q('Nó cần nước, nhưng nước ấy là do cát nóng chảy ra rồi thấm ngược từ bàn chân lên khắp thân khi nó đứng yên', 'It needs water, but gets it from hot sand that melts and seeps up through its feet whenever it stands still'), q('Cát chảy ra thì thành nước hay thuỷ tinh?', 'Does melted sand make water, or glass?')],
              [q('Nó mất nước chậm và chịu thiếu giỏi, nhưng rồi vẫn phải uống bù', 'It loses water slowly and copes well with a lack, but must still drink to catch up'), q('Tiết kiệm khác với không cần.', 'Saving is not the same as not needing.'), true]
            ],
            q('Mùa mát, cỏ tươi có sẵn nước nên nó có thể đi nhiều tuần mà không tìm giếng.', 'In cool months, fresh plants hold so much water that it may go weeks without a well.'),
            { svg: figP1, alt: q('Lạc đà và dấu gạch chéo.', 'A camel and a cross.') }),
          mc('b11cm-p2', 'what-if',
            q('Giả sử đêm sa mạc cũng nóng y như ban ngày. Mẹo để thân ấm lên của lạc đà sẽ ra sao?', 'Suppose desert nights were as hot as the days. What would become of the camel’s trick of warming up?'),
            [
              [q('Vẫn chạy tốt như cũ', 'It works just as well'), q('Ban đêm nó cần trả nhiệt cho ai?', 'Whom does it hand the heat to at night?')],
              [q('Tốt hơn trước', 'It works better'), q('Có chỗ nào nhận nhiệt nữa không?', 'Is anything left to take the heat?')],
              [q('Hỏng, vì nhiệt không thoát ra được, hôm sau phải đổ mồ hôi sớm', 'It fails: the heat cannot leave, so next day it must sweat early'), q('Kho đầy mà không dọn thì hết chỗ chứa.', 'A full store that is never emptied has no room.'), true],
              [q('Lạc đà sẽ phát sáng, vì nhiệt trữ nhiều quá thì phải biến thành ánh sáng để cho bớt chật chội ở bên trong', 'The camel would glow, as too much stored heat has to turn into light to make the inside a little less crowded'), q('Người bị sốt có phát sáng không?', 'Do people with a fever glow?')]
            ],
            q('Vì vậy mẹo này hợp với sa mạc khô, nơi đêm lạnh hẳn đi.', 'So the trick suits dry deserts, where nights turn truly cold.'),
            { svg: figP2, alt: q('Mặt trăng và hơi nóng.', 'A moon and rising heat.') }),
          mc('b11cm-p3', 'explain',
            q('Nhỏ nước tinh khiết vào hai mẫu máu. Hồng cầu người vỡ nhanh, hồng cầu lạc đà phồng to mà chưa vỡ. Điều gì đang xảy ra?', 'Pure water is dropped into two blood samples. Human red cells soon burst; camel red cells swell but hold. What is going on?'),
            [
              [q('Hồng cầu lạc đà uống nước bằng miệng', 'Camel cells drink by mouth'), q('Tế bào có miệng không?', 'Do cells have mouths?')],
              [q('Nước thẩm thấu vào cả hai, nhưng màng của lạc đà giãn được nhiều hơn', 'Water enters both by osmosis, but the camel’s membrane can stretch further'), q('Cùng một dòng nước, khác sức chứa.', 'Same inflow, different room to grow.'), true],
              [q('Máu người nóng hơn', 'Human blood is hotter'), q('Hai ống để cùng một phòng thì sao?', 'What if both tubes are in one room?')],
              [q('Hồng cầu lạc đà không có màng', 'Camel cells have no membrane'), q('Không có màng thì cái gì đang phồng?', 'Then what is swelling?')]
            ],
            q('Nhờ vậy, nó uống một lúc rất nhiều mà máu không hư. Người uống dồn dập nhiều lít nước lọc thì nguy hiểm.', 'So it can drink a great deal at once without harm. For people, gulping many litres of plain water fast is dangerous.'),
            { svg: figP3, alt: q('Hồng cầu tròn và hồng cầu bầu dục.', 'A round red cell and an oval one.') }),
          {
            id: 'b11cm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con lạc đà nặng 400 kg. Mỗi kg thân cần 3,5 kJ để ấm thêm 1 °C. Từ sáng tới chiều, thân nó ấm thêm 6 °C. Nó đã trữ bao nhiêu kilôjun?', 'A camel weighs 400 kg. Each kilogram of its body takes 3.5 kJ to warm by 1 °C. From dawn to late afternoon it warms by 6 °C. How many kilojoules has it stored?'),
            figure: { svg: figP4, alt: q('Nhiệt kế sáng và chiều.', 'Thermometers at dawn and afternoon.') },
            answer: 8400, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 1400, feedback: q('Đó mới là ấm thêm 1 °C. Cả ngày nó ấm thêm mấy độ?', 'That is for 1 °C. How many degrees did it gain all day?') },
              { value: 2400, feedback: q('Con quên con số kJ của mỗi kg.', 'You left out the kilojoules per kilogram.') }
            ],
            wrongFeedback: q('Tính cho 1 °C trước.', 'Work out 1 °C first.'),
            hint: q('400 × 3,5, rồi nhân số độ.', '400 × 3.5, then times the degrees.'),
            explain: q('Thân càng nặng thì kho càng lớn. Con chuột nhỏ xíu mà làm vậy thì quá nóng rất nhanh.', 'The heavier the body, the bigger the store. A tiny mouse doing this would overheat very quickly.')
          },
          {
            id: 'b11cm-p5', type: 'order', kind: 'predict',
            prompt: q('Một ngày của con lạc đà đang khát: xếp thứ tự.', 'One day of a thirsty camel: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rạng sáng, thân mát nhất trong ngày', 'At dawn its body is at its coolest') },
              { text: q('Buổi trưa, thân ấm dần mà chưa đổ mồ hôi', 'At midday it warms but does not sweat yet') },
              { text: q('Cuối chiều, thân nóng nhất, có thể đổ chút mồ hôi', 'Late in the day it is hottest and may sweat a little') },
              { text: q('Đêm, nhiệt toả ra trời lạnh', 'At night the heat goes out to the cold sky') }
            ],
            wrongFeedback: q('Bắt đầu từ lúc thân mát nhất.', 'Start when the body is coolest.'),
            hint: q('Mát, ấm dần, nóng nhất, toả ra.', 'Cool, warming, hottest, letting go.'),
            explain: q('Sáng hôm sau kho lại trống, sẵn sàng cho một ngày nắng nữa.', 'Next dawn the store is empty again, ready for another day of sun.')
          },
          mc('b11cm-p6', 'compute',
            q('Nhờ trữ nhiệt, một con lạc đà khỏi phải thải 7200 kJ bằng mồ hôi. Mỗi lít mồ hôi bay hơi mang đi 2400 kJ. Nó tiết kiệm được bao nhiêu nước?', 'By storing heat, a camel avoids shedding 7200 kJ through sweat. Each litre of sweat that evaporates carries off 2400 kJ. How much water does it save?'),
            [
              [q('3 lít', '3 litres'), q('7200 chia 2400.', '7200 divided by 2400.'), true],
              [q('4800 lít', '4800 litres'), q('Con trừ. Con lạc đà có chứa nổi ngần ấy nước không?', 'You subtracted. Could a camel even hold that much?')],
              [q('0,3 lít', '0.3 litres'), q('Lệch một hàng. Thử nhân ngược lại.', 'One place out. Multiply back.')],
              [q('9600 lít', '9600 litres'), q('Con cộng hai số kJ rồi gọi là lít.', 'You added two amounts of kJ and called them litres.')]
            ],
            q('Vài lít mỗi ngày nghe ít, nhưng một tuần không có giếng thì đó là chuyện sống còn.', 'A few litres a day sounds small, but over a week with no well it means life or death.'),
            { svg: figP6, alt: q('Giọt nước và hơi nóng.', 'A water drop and rising heat.') })
        ]
      },
      apply: {
        intro: q('Trận bóng trưa nắng, bức tường gạch dày, và em bé tiêu chảy.', 'A match at noon, a thick brick wall, and a small child with diarrhoea.'),
        questions: [
          mc('b11cm-a1', 'real-world',
            q('Đội bóng của con sắp đá lúc trưa nắng. Một bạn nói: “Tập nhịn nước cho quen, lạc đà nhịn được mà.” Con làm gì?', 'Your team is about to play in the midday sun. A teammate says, “Let us train without water. Camels can.” What do you do?'),
            [
              [q('Uống từng ngụm đều đặn, nghỉ trong bóng râm, xin dời giờ đá', 'Sip often, rest in the shade and ask to play at a cooler hour'), q('Người làm mát bằng mồ hôi nên phải bù nước.', 'People cool by sweating, so water must be replaced.'), true],
              [q('Nhịn chung với bạn cho có tinh thần đồng đội, vì thân người cứ tập dần thì cuối cùng cũng sẽ thành giống lạc đà', 'Go without as well, for team spirit, since with enough training a human body will end up just like a camel’s'), q('Tập có làm thận và máu đổi loại không?', 'Does training turn your kidneys and blood into another kind?')],
              [q('Mặc áo len dày', 'Wear a thick jumper'), q('Người cần cho mồ hôi bay hơi hay giữ lại?', 'Do people need sweat to dry, or to be trapped?')],
              [q('Uống năm lít một lần', 'Drink five litres at once'), q('Hồng cầu người có chịu được như lạc đà không?', 'Can human red cells take what a camel’s can?')]
            ],
            q('Bạn nào chóng mặt, nói lảm nhảm hay ngã xuống: đưa vào chỗ mát, lau và quạt cho mát, gọi 115.', 'If someone is dizzy, confused or collapses: move them to shade, wet and fan them, and call 115.'),
            { svg: figA1, alt: q('Mặt trời và quả bóng.', 'The sun and a ball.') }),
          mc('b11cm-a2', 'connect',
            q('Nhà tường gạch thật dày: ban ngày tường ấm lên từ từ, trong nhà vẫn mát. Đêm xuống, tường nhả nhiệt ra ngoài. Giống điều gì trong bài?', 'A house has very thick brick walls. By day the walls warm slowly and the rooms stay cool. At night the walls let the heat out. What in the lesson is this like?'),
            [
              [q('Hồng cầu phồng lên', 'Red cells swelling'), q('Tường có hút nước vào không?', 'Do the walls take in water?')],
              [q('Nước tiểu đặc', 'Concentrated urine'), q('Ngôi nhà có thải gì ra không?', 'Does the house pass any waste?')],
              [q('Con cáo trốn trong hang', 'A fox hiding in its den'), q('Bức tường có đi trốn nắng không?', 'Does the wall run from the sun?')],
              [q('Thân lạc đà nhận nhiệt lúc nắng rồi trả lại khi trời lạnh', 'A camel’s body takes in heat in the sun and gives it back in the cold'), q('Vật to thì ấm chậm và trữ được nhiều.', 'Big things warm slowly and store a lot.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tường nóng mấy cũng không sao. Lạc đà thì có mức chặn, quá mức ấy nó phải đổ mồ hôi.', 'The picture breaks at one point: a wall can get as hot as it likes. A camel has a ceiling; past it, it must sweat.'),
            { svg: figA2, alt: q('Tường gạch, mặt trời và mặt trăng.', 'A brick wall, a sun and a moon.') }),
          {
            id: 'b11cm-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ con 2 tuổi, tiêu chảy từ sáng, mắt trũng, ít tè. Có người nói: “Đừng cho uống, uống vào lại đi tiếp.” Con nói gì với cô chú?', 'Your cousin is 2. The child has had diarrhoea since morning, with sunken eyes and little urine. Someone says, “Give no drinks; it will just run out again.” What do you tell your aunt and uncle?'),
            figure: { svg: figA3, alt: q('Em bé và ly nước.', 'A small child and a glass of water.') },
            points: [
              q('Nói điều nguy hiểm: trẻ nhỏ mất nước rất nhanh, nhịn uống càng nặng.', 'Name the danger: small children dry out fast, and no drinks makes it worse.'),
              q('Đề nghị: cho uống oresol từng ngụm nhỏ, pha đúng theo gói.', 'Suggest: small sips of oral rehydration salts, mixed as the packet says.'),
              q('Đi khám ngay: mắt trũng, ít tè là dấu hiệu mất nước.', 'See a doctor now: sunken eyes and little urine are signs of drying out.')
            ],
            model: q('Cô chú ơi, đừng để em nhịn uống. Em còn nhỏ, mất nước nhanh lắm, đâu có dự trữ như lạc đà. Mình pha oresol đúng lượng nước ghi trên gói rồi cho em uống từng ngụm. Mắt em trũng với ít tè là mất nước rồi, mình đưa em đi khám ngay, vừa đi vừa cho uống.', 'Please do not stop the drinks. A small child dries out quickly and has no camel tricks. Let us mix oral rehydration salts with just the amount of water the packet says and give little sips. Sunken eyes and little urine mean drying out, so let us go to the doctor now and keep sipping on the way.'),
            explain: q('Bé lừ đừ, không uống nổi, co giật hoặc phân có máu thì gọi 115 hay tới cấp cứu ngay.', 'If the child is limp, cannot drink, has a fit or blood in the stool, call 115 or go to emergency at once.')
          }
        ],
        mission: q('Lấy một chai nước lớn và một ly nhỏ, cùng nước vòi. Để cả hai ngoài nắng một giờ, nhúng tay thử. Đoán trước: bên nào ấm nhanh hơn? Đó là lí do thân to của lạc đà trữ nhiệt được lâu.', 'Fill a large bottle and a small glass from the same tap. Leave both in the sun for one hour, then dip a finger in each. Guess first: which warms faster? That is why a camel’s big body can store heat for so long.')
      },
      review: {
        cards: [
          { id: 'b11cm-r1', front: q('Thiếu nước, lạc đà để thân ra sao?', 'Short of water, what does a camel’s body do?'), back: q('Ấm dần ban ngày, toả nhiệt ban đêm.', 'Warms by day and sheds heat at night.') },
          { id: 'b11cm-r2', front: q('Làm vậy để tiết kiệm gì?', 'What does that save?'), back: q('Nước trong mồ hôi.', 'The water in sweat.') },
          { id: 'b11cm-r3', front: q('Bướu chứa gì?', 'What is in the hump?'), back: q('Mỡ, không phải nước.', 'Fat, not water.') },
          { id: 'b11cm-r4', front: q('Mũi giữ nước bằng cách nào?', 'How does the nose save water?'), back: q('Hơi nước đọng lại trên các nếp lạnh.', 'Vapour settles on its cool folds.') },
          { id: 'b11cm-r5', front: q('Hồng cầu lạc đà có gì lạ?', 'What is odd about its red cells?'), back: q('Hình bầu dục, phồng nhiều mà không vỡ.', 'Oval, and they swell a lot without bursting.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
