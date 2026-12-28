/* Lesson: b10-lipids — Lipid: mỡ dự trữ và cholesterol (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-lipids/fat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', FAT = '#fcd34d';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function back(x1, x2, y, c) { return path('M' + x2 + ',' + y + ' H' + x1 + ' M' + (x1 + 8) + ',' + (y - 7) + ' L' + x1 + ',' + y + ' L' + (x1 + 8) + ',' + (y + 7), c, 4); }
  function hex(x, y, k) { var a = Math.round(k * 0.87), b = k / 2; return '<path d="M' + x + ',' + (y - k) + ' L' + (x + a) + ',' + (y - b) + ' V' + (y + b) + ' L' + x + ',' + (y + k) + ' L' + (x - a) + ',' + (y + b) + ' V' + (y - b) + ' Z" fill="' + FAT + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rings(x, y) { return hex(x, y + 11, 14) + hex(x + 24, y + 11, 14) + hex(x + 36, y - 10, 14) + hex(x + 60, y - 10, 14); }
  function egg(x) { return '<ellipse cx="' + x + '" cy="64" rx="24" ry="30" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 70, 11, FAT); }
  function bird(x) { return '<ellipse cx="' + x + '" cy="66" rx="24" ry="14" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 24, 52, 9, '#93c5fd') + path('M' + (x + 33) + ',52 L' + (x + 42) + ',54 M' + (x - 8) + ',58 L' + (x - 22) + ',36 L' + (x + 8) + ',54 M' + (x - 24) + ',66 L' + (x - 36) + ',72', INK, 4); }
  function camel(x) { return '<path d="M' + (x - 38) + ',98 V66 Q' + (x - 36) + ',56 ' + (x - 22) + ',54 Q' + (x - 6) + ',14 ' + (x + 10) + ',54 Q' + (x + 26) + ',60 ' + (x + 32) + ',40 V32 H' + (x + 52) + ' V42 H' + (x + 44) + ' Q' + (x + 40) + ',72 ' + (x + 22) + ',76 V98 H' + (x + 12) + ' V78 H' + (x - 26) + ' V98 Z" fill="#d6a15c" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(camel(92) + sep(158) + big(276, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTri = centred(rect(54, 32, 14, 66, '#fb923c', 4) + path('M70,42 H82 L90,36 L100,48 L110,36 L120,48 L130,42 M70,65 H82 L90,59 L100,71 L110,59 L120,71 L130,65 M70,88 H82 L90,82 L100,94 L110,82 L120,94 L130,88', '#a16207', 4), 108);
  var figEnergy = centred(path('M52,98 H142', INK, 4) + rect(64, 34, 24, 62, '#fb923c', 2) + rect(106, 68, 24, 28, '#e0f2fe', 2), 103);
  var figWarm = centred(ball(82, 64, 30, FAT) + ball(82, 64, 17, '#fca5a5') + sep(130) + '<ellipse cx="172" cy="66" rx="24" ry="28" fill="#fb7185" stroke="' + INK + '" stroke-width="3"/>' + path('M150,96 Q172,108 194,96', '#eab308', 7), 76);

  /* learning part 2 */
  var figRing = centred(rings(66, 64), 104);
  var figMake = centred(rings(66, 64) + arr(154, 180, 64, INK) + ball(204, 40, 9, '#f9a8d4') + ball(204, 66, 9, '#fde047') + ball(204, 92, 9, '#84cc16'), 67);
  var figShip = centred('<path d="M56,60 Q80,48 100,60 Q96,92 78,94 Q58,92 56,60 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="3"/>' + arr(114, 162, 46, RD) + back(114, 162, 82, GN) + rect(174, 40, 40, 48, '#fecdd3', 8), 65);

  /* learning part 3 */
  var figPlaque = centred(path('M52,36 H124 M52,92 H124', '#be123c', 7) + sep(142) + path('M160,36 H236 M160,92 H236', '#be123c', 7) + '<path d="M176,88 Q198,48 222,88 Z" fill="' + FAT + '" stroke="' + INK + '" stroke-width="3"/>', 56);
  var figChoose = centred(rect(58, 50, 40, 26, '#fef08a', 3) + path('M116,40 V88 M108,50 L116,40 L124,50', RD, 5) + sep(142) + '<path d="M160,64 Q184,40 210,64 Q184,88 160,64 Z M206,64 L226,50 V78 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + path('M244,40 V88 M236,78 L244,88 L252,78', GN, 5), 45);

  /* questions */
  var figC1 = card(bird(92) + sep(150) + big(278, 84, '?', RED, 54), 126);
  var figC2 = card(ball(88, 64, 32, '#fff') + path('M72,74 Q78,50 88,66 Q96,46 104,70', GN, 5) + sep(140) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(rings(66, 64) + sep(158) + big(280, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M70,38 Q108,34 104,66 Q98,98 76,92 Q58,82 70,38 Z" fill="#84cc16" stroke="' + INK + '" stroke-width="3"/>' + ball(82, 80, 6, '#e2e8f0') + ball(92, 72, 6, '#e2e8f0') + sep(130) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card('<ellipse cx="96" cy="76" rx="40" ry="22" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + ball(62, 66, 14, '#a16207') + path('M54,66 H62', INK, 3) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP4 = card(bird(92) + sep(150) + ball(184, 64, 26, '#fff') + path('M184,48 V64 L196,72', INK, 4) + sep(228) + big(312, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 34, 50, 62, '#f87171', 5) + ball(85, 66, 12, FAT) + sep(132) + big(268, 84, '?', RED, 54), 126);
  var figA1 = card(ball(86, 64, 32, '#fff') + path('M76,64 H96', GY, 4) + sep(138) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card(rect(54, 50, 46, 30, '#fb923c', 3) + rect(101, 60, 18, 20, '#fde68a', 2) + ball(68, 86, 7, INK) + ball(108, 86, 7, INK) + sep(140) + rect(158, 78, 14, 10, '#b45309', 1) + rect(178, 84, 14, 10, '#b45309', 1) + rect(168, 62, 14, 10, '#b45309', 1) + sep(212) + big(302, 84, '?', RED, 54), 126);
  var figA3 = card(egg(88) + sep(134) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(54, 34, 12, 62, '#fb923c', 3) + path('M68,44 H100 M68,65 H100 M68,86 H100', '#a16207', 5) + sep(120) + rings(150, 64), 62);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-lipids',
    version: 1,
    minutes: 45,
    summary: q('Lipid sợ nước. Mỡ là kho gọn nhất, phospholipid làm màng, cholesterol làm hormone và mật.', 'Lipids avoid water. Fat is the lightest store, phospholipids make membranes, cholesterol makes hormones and bile.'),
    terms: [q('lipid', 'lipid'), q('acid béo', 'fatty acid'), q('steroid', 'steroid'), q('xơ vữa động mạch', 'atherosclerosis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Vinmec', verified: '2026-12-27', title: q('Cholesterol là gì? HDL và LDL khác nhau sao?', 'What is cholesterol? How do HDL and LDL differ? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dTGJ_H5IM0w' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chất béo là gì? (tiếng Anh)', 'What is fat?'), url: 'https://www.youtube.com/watch?v=QhUrc4BnPgg' }
    ],
    steps: {
      hook: {
        scenario: q('Lạc đà đi qua sa mạc cả tuần không uống nước. Trên lưng nó có cái bướu to. Đi lâu, bướu xẹp dần rồi ngả sang một bên.', 'A camel crosses the desert for a week without drinking. On its back is a big hump. After a long trip the hump shrinks and flops to the side.'),
        prompt: q('Trong bướu có gì?', 'What is inside the hump?'),
        figure: { svg: figHook, alt: q('Con lạc đà một bướu.', 'A camel with a single hump.') },
        options: [
          { text: q('Một túi nước để uống dần', 'A bag of water to sip from') },
          { text: q('Một khối cơ để thồ hàng', 'A lump of muscle for carrying loads') },
          { text: q('Một kho mỡ để ăn dần', 'A store of fat to live on') }
        ],
        answer: 2,
        reveal: q('Bướu là mỡ. Hết đồ ăn thì lạc đà lấy mỡ ấy ra dùng nên bướu xẹp. Dồn mỡ vào một chỗ, phần thân còn lại không bị trùm áo ấm, dễ toả nhiệt. Còn nhịn khát giỏi là nhờ chuyện khác: ít ra mồ hôi, nước tiểu rất đặc.', 'The hump is fat. With no food around, the camel uses it up and the hump sags. With the fat in a single place, the rest of the body is not wrapped in a warm coat and can lose heat. Going without water relies on other tricks: little sweat and very thick urine.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-lipids/fat-lab',
        tasks: [
          { id: 'b10li-t1', auto: true, text: q('Mở Lipid nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which lipid is it. Get 4 cases right on the first guess.') },
          { id: 'b10li-t2', auto: true, text: q('Mở Kho nào nặng năng lượng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which store packs more. Get 4 cases right on the first guess.') },
          { id: 'b10li-t3', auto: false, text: q('Xem nhãn một món ăn vặt: mỗi 100 g có mấy gam chất béo? Đọc cho người nhà nghe rồi đánh dấu.', 'Look at a snack label: how many grams of fat per 100 g? Read it to your family, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái kho nhẹ nhất', 'The lightest store'), items: [
              { svg: figTri, alt: q('Một gốc màu cam gắn ba đuôi dài.', 'An orange base with three long tails.'), text: q('**Mỡ và dầu**: một gốc **glycerol** gắn ba đuôi **acid béo**. Đuôi toàn C và H nên **sợ nước**.', '**Fats and oils**: a **glycerol** base with three **fatty acid** tails. The tails are all C and H, so they **avoid water**.') },
              { svg: figEnergy, alt: q('Cột mỡ cao hơn gấp đôi cột đường.', 'The fat bar is over twice as tall as the sugar bar.'), text: q('Mỗi gam mỡ cho hơn **gấp đôi** năng lượng của đường. Nó lại **không ngậm nước**, nên kho rất nhẹ.', 'A gram of fat gives over **twice** the energy of sugar. It also **holds no water**, so the store is very light.') },
              { svg: figWarm, alt: q('Lớp mỡ quanh thân; quả thận có đệm.', 'Fat around a body; a cushioned kidney.'), text: q('Mỡ còn **giữ ấm**, làm **đệm** cho thận, mắt, và chở các **vitamin A, D, E, K** vào người.', 'Fat also **keeps us warm**, **cushions** the kidneys and eyes, and carries **vitamins A, D, E and K** into the body.') }
          ] },
          { type: 'check', question: mc('b10li-c1', 'predict',
            q('Trước khi bay vượt biển, chim nhỏ ăn tới tròn vo. Nó dồn mỡ chứ không dồn tinh bột. Lợi ở đâu?', 'Before crossing the sea a small bird eats until it is round. It stores fat, not starch. What is the gain?'),
            [
              [q('Mỡ có màu vàng nên dễ nhìn đường hơn', 'Fat is yellow, so the way is easier to see'), q('Mỡ nằm dưới da, mắt chim có dùng tới không?', 'It sits under the skin. Do the eyes use it?')],
              [q('Cùng chừng ấy năng lượng mà nhẹ hơn hẳn', 'The same energy for far less weight'), q('Bay thì mỗi gam đều phải vác theo.', 'In flight, every gram has to be carried.'), true],
              [q('Mỡ đẩy chim nổi lên như bóng bay', 'Fat floats the bird up like a balloon'), q('Miếng mỡ thả ra có bay lên trời không?', 'Does a lump of fat rise into the sky?')],
              [q('Tinh bột chỉ có trong cây, chim không có', 'Starch is for plants; birds have nothing like it'), q('Gan chim cất đường dưới dạng gì?', 'How does a bird’s liver store sugar?')]
            ],
            q('Người cũng cất đường trong gan và cơ, nhưng kho ấy ngậm nhiều nước, chỉ đủ dùng chừng một ngày. Kho mỡ thì đủ nhiều tuần.', 'People also store sugar in liver and muscle, but that store holds much water and lasts about a day. The fat store lasts for weeks.'),
            { svg: figC1, alt: q('Con chim nhỏ tròn trịa.', 'A small round bird.') }) },
          { type: 'chain', title: q('Bốn vòng dính nhau', 'Four joined rings'), items: [
              { svg: figRing, alt: q('Bốn vòng dính nhau.', 'Four rings joined together.'), text: q('**Cholesterol** là **bốn vòng** dính nhau, chen giữa màng tế bào, giữ màng **không quá lỏng, không quá cứng**.', '**Cholesterol** is **four rings** joined up. It sits in cell membranes and keeps them **neither too runny nor too stiff**.') },
              { svg: figMake, alt: q('Từ bốn vòng ra ba chất khác màu.', 'From four rings come three coloured substances.'), text: q('Từ nó, cơ thể làm **hormone giới tính**, **vitamin D** dưới nắng, và **mật** để tiêu hoá mỡ.', 'From it the body makes **sex hormones**, **vitamin D** in sunlight, and **bile** to digest fat.') },
              { svg: figShip, alt: q('Gan gửi đi bằng mũi tên đỏ, về bằng mũi tên xanh.', 'The liver sends out on a red arrow; a green arrow returns.'), text: q('Máu là nước nên nó phải đi **thuyền** protein. **LDL** chở từ gan đi, **HDL** gom về gan.', 'Blood is water, so it travels in protein **boats**. **LDL** carries it out from the liver, **HDL** brings it back.') }
          ] },
          { type: 'check', question: mc('b10li-c2', 'explain',
            q('Cô Mai ăn chay trường, đồ ăn không có chút cholesterol nào. Thử máu, cô có cholesterol không?', 'Ms Mai eats plants alone, with no cholesterol at all. Will a blood test find any in her?'),
            [
              [q('Không có, vì cô không ăn vào thì lấy đâu ra', 'None, since she never eats any'), q('Cô có ăn hormone không? Vậy hormone của cô từ đâu?', 'Does she eat hormones? So where do hers come from?')],
              [q('Có, vì cây nào cũng đầy cholesterol', 'Yes, since plants are packed with cholesterol'), q('Đề nói đồ ăn của cô có bao nhiêu?', 'How much did the question say is in her food?')],
              [q('Có, vì cơ thể cô tự làm ra đủ dùng', 'Yes, as her body makes what she needs'), q('Tế bào nào cũng cần nên cơ thể không trông chờ vào bữa ăn.', 'Every cell needs it, so the body does not wait for a meal.'), true],
              [q('Không, chỉ người béo mới có thôi', 'None, just overweight people have it'), q('Màng tế bào của người gầy làm bằng gì?', 'What are a thin person’s cell membranes made of?')]
            ],
            q('Vì vậy người gầy hay người ăn chay vẫn có thể có mỡ máu cao do gene. Muốn biết thì phải thử máu, nhìn bề ngoài không đoán được.', 'So thin people or vegetarians can still have high blood fats through their genes. A blood test tells; looks do not.'),
            { svg: figC2, alt: q('Một đĩa rau.', 'A plate of greens.') }) },
          { type: 'chain', title: q('Khi thuyền đi nhiều quá', 'When too many boats sail'), items: [
              { svg: figPlaque, alt: q('Mạch máu thông và mạch có mảng bám.', 'A clear vessel and a vessel with a deposit.'), text: q('**LDL cao** lâu năm thì cholesterol kẹt vào thành mạch, thành **mảng xơ vữa**. Mạch hẹp dần mà không đau.', 'With **high LDL** for years, cholesterol lodges in vessel walls and forms **plaque**. The vessel narrows without pain.') },
              { svg: figChoose, alt: q('Miếng bơ với mũi tên lên; con cá với mũi tên xuống.', 'Butter with an up arrow; fish with a down arrow.'), text: q('Nhiều **mỡ no**, **mỡ trans** đẩy LDL lên. Thay bằng **dầu thực vật lỏng**, cá, hạt thì LDL xuống.', 'Much **saturated** and **trans fat** pushes LDL up. Swapping in **liquid plant oils**, fish and nuts brings it down.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Gọi LDL “xấu”, HDL “tốt” là nói gọn. Cả hai đều cần, và nguy cơ tim còn tuỳ tuổi, gene, huyết áp, thuốc lá.', '“Bad” LDL and “good” HDL is shorthand. Both are needed, and heart risk also depends on age, genes, blood pressure and tobacco.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lipid này đang làm kho, làm màng, hay làm tin nhắn?', 'Ask: is this lipid a store, a wall or a message?') },
        keyPoints: [
          { svg: figEnergy, alt: q('Cột mỡ cao hơn cột đường.', 'The fat bar beats the sugar bar.'), text: q('Mỡ là kho nhẹ mà nhiều năng lượng.', 'Fat is a light store rich in energy.') },
          { svg: figMake, alt: q('Bốn vòng thành ba chất.', 'Four rings become three things.'), text: q('Cholesterol làm hormone, vitamin D, mật.', 'Cholesterol makes hormones, vitamin D and bile.') },
          { svg: figShip, alt: q('Hai chiều đi và về.', 'Two ways, out and back.'), text: q('LDL chở đi, HDL gom về.', 'LDL carries out, HDL gathers in.') }
        ],
        links: [
          { lesson: 'b10-biomolecules', note: q('Con đã gặp phospholipid tự xếp thành màng. Nay con gặp hai người bà con của nó: mỡ dự trữ và cholesterol.', 'You have met phospholipids that line up into membranes. Now meet two relatives: stored fat and cholesterol.') }
        ]
      },
      practice: {
        questions: [
          mc('b10li-p1', 'find-error',
            q('Một bạn viết: “Cholesterol là chất độc. Cơ thể sạch hẳn cholesterol là khoẻ nhất.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Cholesterol is a poison. A body with none at all is healthiest.” Where is the slip?'),
            [
              [q('Nó chỉ độc khi ăn cùng với trái cây', 'It is just toxic when eaten with fruit'), q('Trong bài có chỗ nào nhắc tới trái cây không?', 'Did the lesson mention fruit anywhere?')],
              [q('Nó là một loại vitamin, càng nhiều càng tốt', 'It is a vitamin, so having more is always better'), q('Dư nhiều thì nó mắc lại ở đâu?', 'Where does a large excess get stuck?')],
              [q('Nó chỉ có ở người già, trẻ em không có', 'Just old people have it, children have none'), q('Em bé đang lớn có cần màng tế bào mới không?', 'Does a growing baby need new cell membranes?')],
              [q('Thiếu nó thì màng và nhiều hormone hỏng', 'Without it, membranes and many hormones fail'), q('Vấn đề là nhiều hay ít, không phải có hay không.', 'The point is how much, not whether.'), true]
            ],
            q('Não cũng chứa rất nhiều cholesterol: nó nằm trong lớp bọc quanh dây thần kinh.', 'The brain also holds a great deal of cholesterol: it sits in the sheath around the nerves.'),
            { svg: figP1, alt: q('Bốn vòng dính nhau.', 'Four joined rings.') }),
          mc('b10li-p2', 'what-if',
            q('Nếu một viên sỏi chặn ống mật, mật không xuống ruột được, thì bữa ăn nhiều dầu mỡ sẽ ra sao?', 'What if a stone blocks the bile duct and no bile reaches the gut? What happens to a greasy meal?'),
            [
              [q('Cơm và thịt nạc cũng không tiêu được chút nào', 'Rice and lean meat cannot be digested either'), q('Tinh bột và đạm có cần mật để cắt không?', 'Do starch and protein need bile to be cut?')],
              [q('Mỡ hoá thành đường rồi ngấm vào máu', 'The fat turns to sugar and enters the blood'), q('Trong ruột có ai đổi mỡ thành đường không?', 'Does anything in the gut turn fat into sugar?')],
              [q('Mỡ khó tiêu, đi ngoài ra phân nhạt màu, có váng', 'Fat stays undigested; stools turn pale and oily'), q('Mật là thứ tách mỡ thành giọt nhỏ, cũng là thứ nhuộm màu phân.', 'Bile splits fat into tiny drops, and it also colours the stool.'), true],
              [q('Dạ dày tự làm ra mật để thay thế', 'The stomach makes its own bile instead'), q('Mật do cơ quan nào làm ra?', 'Which organ makes bile?')]
            ],
            q('Đau quặn dưới sườn bên phải, vàng da vàng mắt, nước tiểu sẫm thì phải đi khám ngay, đừng đợi.', 'Cramping pain under the right ribs, yellow skin or eyes, or dark urine needs a doctor at once; do not wait.'),
            { svg: figP2, alt: q('Túi mật có hai viên sỏi.', 'A gall bladder with two stones.') }),
          mc('b10li-p3', 'explain',
            q('Gấu ngủ đông nhiều tháng, không ăn, cũng không uống ngụm nước nào. Nước của nó lấy từ đâu ra?', 'A bear sleeps through winter for months without eating or taking a sip. Where does its water come from?'),
            [
              [q('Từ tuyết tan chảy vào tai gấu trong lúc nó nằm ngủ say', 'From snow that melts and trickles into its ears while it sleeps'), q('Tai có nối vào bụng không?', 'Do ears lead to the belly?')],
              [q('Từ chính lớp mỡ, vì đốt mỡ thì sinh ra nước', 'From its own fat, because burning fat makes water'), q('H trong đuôi acid béo gặp O₂ hít vào là thành H₂O.', 'H in the fatty tails meets breathed-in O₂ and becomes H₂O.'), true],
              [q('Từ nước nó uống sẵn hồi mùa thu, cất trong bụng cả mùa', 'From water it drank in autumn and kept in its belly all season'), q('Bụng ai chứa được nước mấy tháng?', 'Whose belly can hold water for months?')],
              [q('Nó không cần nước, vì khi ngủ thì cơ thể khô ráo hẳn', 'It needs none, as a sleeping body dries out completely'), q('Tim gấu vẫn đập. Máu có cần nước không?', 'Its heart still beats. Does blood need water?')]
            ],
            q('Nó cũng gần như không đi tiểu. Mỗi gam mỡ cháy hết cho hơn một gam nước, vì có thêm oxygen từ không khí góp vào.', 'It hardly urinates either. Each gram of fat burned gives more than a gram of water, since oxygen from the air joins in.'),
            { svg: figP3, alt: q('Con gấu nằm ngủ.', 'A sleeping bear.') }),
          {
            id: 'b10li-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một gam mỡ cho 9 kcal. Con chim nhỏ tích được 8 g mỡ. Mỗi giờ bay nó tốn 2 kcal. Số mỡ ấy đủ bay bao nhiêu giờ?', 'A gram of fat gives 9 kcal. A small bird has stored 8 g of fat. Each hour of flight costs 2 kcal. How many hours can it fly on that?'),
            figure: { svg: figP4, alt: q('Con chim và đồng hồ.', 'A bird and a clock.') },
            answer: 36, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 72, feedback: q('Đó là tổng số kcal trong kho. Mỗi giờ tốn mấy?', 'That is the total kcal in store. What does each hour cost?') },
              { value: 16, feedback: q('Con nhân gam mỡ với số kcal mỗi giờ. Mỗi gam mỡ cho mấy kcal?', 'You multiplied grams by kcal per hour. How many kcal does each gram give?') }
            ],
            wrongFeedback: q('Trước hết, cả kho mỡ có bao nhiêu kcal?', 'First, how many kcal are in the whole store?'),
            hint: q('8 × 9 = 72 kcal.', '8 × 9 = 72 kcal.'),
            explain: q('8 × 9 = 72 kcal, 72 : 2 = 36 giờ. Nếu là đường khô, 4 kcal mỗi gam, thì chỉ được 16 giờ, mà đường trong người còn ngậm thêm nước.', '8 × 9 = 72 kcal, 72 : 2 = 36 hours. Dry sugar at 4 kcal a gram would give just 16 hours, and sugar in the body holds water as well.')
          },
          {
            id: 'b10li-p5', type: 'order', kind: 'predict',
            prompt: q('Miếng bơ con ăn đi vào người thế nào? Xếp cho đúng thứ tự.', 'How does a bite of butter get into your body? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mật đánh tan bơ thành giọt li ti', 'Bile breaks the butter into tiny drops') },
              { text: q('Enzyme cắt rời các đuôi acid béo', 'Enzymes snip off the fatty acid tails') },
              { text: q('Tế bào ruột hút chúng vào, ghép lại', 'Gut cells absorb them and join them again') },
              { text: q('Chúng theo bạch huyết rồi vào máu', 'They ride the lymph and then the blood') }
            ],
            wrongFeedback: q('Giọt to thì enzyme có bám được nhiều chỗ không? Phải làm gì trước?', 'Can enzymes reach much of a big drop? What must come first?'),
            hint: q('Đánh tan, cắt, hút vào, theo dòng đi.', 'Break up, cut, absorb, travel on.'),
            explain: q('Rửa chén cũng vậy: nước rửa chén tách váng mỡ thành giọt nhỏ thì nước mới cuốn đi được.', 'Washing up works alike: the soap splits the grease into small drops, and then water can carry it off.')
          },
          mc('b10li-p6', 'compute',
            q('Bịch bánh rán 50 g, nhãn ghi 30% là chất béo. Mỗi gam chất béo cho 9 kcal. Riêng chất béo cho bao nhiêu kcal?', 'A 50 g bag of fried snacks is 30% fat. Each gram of fat gives 9 kcal. How many kcal come from the fat alone?'),
            [
              [q('135 kcal', '135 kcal'), q('15 g chất béo nhân 9.', '15 g of fat times 9.'), true],
              [q('270 kcal', '270 kcal'), q('Con lấy 30 nhân 9. Nhưng 30 là phần trăm hay là gam?', 'You took 30 times 9. Is 30 a percentage or grams?')],
              [q('450 kcal', '450 kcal'), q('Con tính như cả bịch đều là mỡ. Mỡ chiếm mấy phần?', 'That treats the whole bag as fat. What share is fat?')],
              [q('60 kcal', '60 kcal'), q('Con dùng số kcal của đường. Chất béo thì mỗi gam mấy kcal?', 'You used the figure for sugar. How many kcal per gram of fat?')]
            ],
            q('Đọc nhãn thì xem thêm dòng “chất béo bão hoà” và “muối”. Lâu lâu ăn một bịch thì vui, ngày nào cũng ăn thì nên nghĩ lại.', 'On a label, also check “saturated fat” and “salt”. A bag now and then is fun; a bag every day is worth a second thought.'),
            { svg: figP6, alt: q('Bịch bánh rán.', 'A bag of fried snacks.') })
        ]
      },
      apply: {
        intro: q('Người chị sợ mập, xe chở gạch, và quả trứng của ông.', 'A cousin afraid of fat, brick trucks, and Grandpa’s eggs.'),
        questions: [
          mc('b10li-a1', 'real-world',
            q('Chị họ sợ mập nên mấy tháng nay bỏ hẳn dầu mỡ. Chị mệt, hay lạnh, kinh nguyệt thất thường. Con nói gì với chị?', 'Your cousin fears gaining weight and has cut out all fat for months. She is tired, often cold, and her periods are irregular. What do you say?'),
            [
              [q('Chị ăn đủ lại nhé, mình rủ mẹ đi khám cùng chị', 'Please eat properly again, and let us ask Mum to go with you to a doctor'), q('Cơ thể cần chất béo để làm hormone và hút vitamin A, D, E, K.', 'The body needs fat to make hormones and absorb vitamins A, D, E and K.'), true],
              [q('Chị ráng thêm vài tháng nữa đi, người nhẹ là khoẻ mà', 'Keep going a few more months, light means healthy'), q('Mệt và lạnh là dấu hiệu đủ hay thiếu?', 'Are tiredness and cold signs of plenty or of lack?')],
              [q('Chị bỏ luôn cơm nữa thì mới nhanh', 'Give up rice as well, it will be quicker'), q('Đang thiếu mà bỏ thêm thì ra sao?', 'What happens if you take away more?')],
              [q('Chị uống thuốc giảm cân trên mạng cho lẹ', 'Buy slimming pills online, they work fast'), q('Ai kiểm tra viên thuốc ấy?', 'Who has checked those pills?')]
            ],
            q('Sợ ăn, sợ cân nặng tới mức mệt là chuyện cần người lớn và bác sĩ giúp, không phải chuyện xấu hổ. Đừng chê hay khen cân nặng của ai.', 'Fearing food or weight to the point of illness needs help from adults and doctors; it is nothing to be ashamed of. Do not criticise or praise anyone’s weight.'),
            { svg: figA1, alt: q('Chiếc đĩa gần như trống.', 'A nearly empty plate.') }),
          mc('b10li-a2', 'connect',
            q('Xe chở gạch từ lò ra phố, xe khác gom gạch thừa về. Hôm nào xe chở ra nhiều quá, gạch rơi đầy lề đường. Giống chuyện nào?', 'Trucks take bricks from the kiln into town and others bring spares back. When too many go out, bricks pile up along the road. Which story is that like?'),
            [
              [q('Ba đuôi gắn vào một cái gốc', 'Three tails fixed to a single base unit'), q('Gạch có đang nối vào nhau không?', 'Are the bricks being joined together?')],
              [q('Gấu đốt mỡ để có nước uống', 'A bear burning fat to get water'), q('Có ai đốt gạch để lấy thứ khác không?', 'Is anyone burning bricks to get something?')],
              [q('Lòng đỏ giữ sốt khỏi tách lớp', 'Egg yolk keeping a sauce together'), q('Trong chuyện này có hai thứ không chịu trộn không?', 'Are there two things here that refuse to mix?')],
              [q('LDL chở đi, HDL chở về', 'LDL carrying out, HDL carrying back'), q('Lò gạch là gan, con phố là mạch máu.', 'The kiln is the liver, the road is a blood vessel.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gạch rơi thì quét là xong, còn mảng bám trong mạch lớn lên hàng chục năm mà không đau. Vì vậy người lớn nên thử máu định kì.', 'The picture breaks at one point: bricks can be swept up, while deposits in vessels grow for decades without pain. That is why adults should have regular blood tests.'),
            { svg: figA2, alt: q('Xe tải và mấy viên gạch rơi.', 'A truck and fallen bricks.') }),
          {
            id: 'b10li-a3', type: 'open', kind: 'explain',
            prompt: q('Ông nghe trứng có cholesterol nên cấm cả nhà ăn trứng. Con giải thích với ông sao?', 'Grandpa heard that eggs contain cholesterol, so he has banned them for the whole family. How do you explain it to him?'),
            figure: { svg: figA3, alt: q('Quả trứng cắt đôi.', 'An egg cut in half.') },
            points: [
              q('Phần lớn cholesterol do cơ thể tự làm.', 'The body makes most of its cholesterol.'),
              q('Người khoẻ ăn vừa phải thường không sao.', 'In moderation eggs are usually fine for healthy people.'),
              q('Mỡ no và trans đáng lo hơn.', 'Saturated and trans fats matter more.')
            ],
            model: q('Ông ơi, phần lớn cholesterol là do cơ thể mình tự làm, ăn trứng chỉ góp một ít. Người khoẻ ăn vừa phải, chừng mỗi ngày một quả, thường không sao. Đáng bớt hơn là mỡ, da, đồ chiên đi chiên lại. Còn ông có bệnh tim hay tiểu đường thì mình hỏi bác sĩ nhé.', 'Grandpa, most of our cholesterol is made by our own body, and eggs add just a little. For healthy people about an egg a day is usually fine. Better to cut down on lard, skin and reused frying oil. If you have heart disease or diabetes, let us ask your doctor.'),
            explain: q('Trứng còn cho đạm, vitamin và chất làm màng tế bào. Nhớ nấu chín, nhất là cho trẻ nhỏ, bà bầu và người già.', 'Eggs also give protein, vitamins and material for cell membranes. Cook them through, above all for small children, pregnant women and older people.')
          }
        ],
        mission: q('Lấy giấy trắng, chà lên đó một hạt đậu phộng, một lát chuối, một miếng bánh quy, mỗi thứ một ô. Đợi khô rồi soi trước đèn. Ô nào trong mờ là có dầu. Vì sao vết nước khô đi mà vết dầu thì ở lại?', 'On white paper rub a peanut, a slice of banana and a biscuit, each in its own box. Let it dry and hold it to a lamp. A see-through spot means oil. Why does a water spot dry away while the oil stays?')
      },
      review: {
        cards: [
          { id: 'b10li-r1', front: q('Vì sao cơ thể cất năng lượng bằng mỡ?', 'Why does the body store energy as fat?'), back: q('Nhiều năng lượng mỗi gam, lại không ngậm nước.', 'Much energy per gram, and no water held.') },
          { id: 'b10li-r2', front: q('Cholesterol dùng để làm gì?', 'What is cholesterol for?'), back: q('Giữ màng vừa phải, làm hormone, vitamin D, mật.', 'Steadying membranes; making hormones, vitamin D and bile.') },
          { id: 'b10li-r3', front: q('LDL và HDL khác nhau thế nào?', 'How do LDL and HDL differ?'), back: q('LDL chở từ gan đi, HDL gom về gan.', 'LDL carries out from the liver, HDL brings back.') },
          { id: 'b10li-r4', front: q('Mật giúp gì khi ăn đồ béo?', 'What does bile do with fatty food?'), back: q('Tách mỡ thành giọt nhỏ cho enzyme cắt.', 'It splits fat into tiny drops for enzymes.') },
          { id: 'b10li-r5', front: q('Bướu lạc đà đựng gì?', 'What does a camel’s hump hold?'), back: q('Mỡ, không phải nước.', 'Fat, not water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
