/* Lesson: b11-bat — Dơi định vị bằng tiếng vang: tiếng kêu siêu âm, độ trễ, hai tai, đường thần kinh, an toàn bệnh dại (Sinh 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-bat/echo-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function bat(x, y, c) { function p(a, b) { return (x + a) + ',' + (y + b); }
    return '<path d="M' + p(0, -4) + ' Q' + p(-14, -20) + ' ' + p(-38, -12) + ' Q' + p(-30, 0) + ' ' + p(-31, 10) + ' Q' + p(-20, 4) + ' ' + p(-15, 14) + ' Q' + p(-7, 8) + ' ' + p(0, 18) + ' Q' + p(7, 8) + ' ' + p(15, 14) + ' Q' + p(20, 4) + ' ' + p(31, 10) + ' Q' + p(30, 0) + ' ' + p(38, -12) + ' Q' + p(14, -20) + ' ' + p(0, -4) + ' Z" fill="' + (c || GY) + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + p(-7, -8) + ' L' + p(-8, -20) + ' L' + p(-1, -13) + ' H' + (x + 1) + ' L' + p(8, -20) + ' L' + p(7, -8) + ' Z" fill="' + (c || GY) + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y - 5, 8, c || GY); }
  function moth(x, y) { return '<path d="M' + x + ',' + y + ' L' + (x - 13) + ',' + (y - 10) + ' V' + (y + 8) + ' Z M' + x + ',' + y + ' L' + (x + 13) + ',' + (y - 10) + ' V' + (y + 8) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wave(x, y, s, c) { return path('M' + x + ',' + (y - 12) + ' Q' + (x + s * 9) + ',' + y + ' ' + x + ',' + (y + 12), c, 4); }
  function ear(x, y) { return '<path d="M' + (x - 14) + ',' + (y + 24) + ' Q' + (x - 24) + ',' + (y - 8) + ' ' + x + ',' + (y - 26) + ' Q' + (x + 22) + ',' + (y - 6) + ' ' + (x + 12) + ',' + (y + 24) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var figHook = q2(bat(86, 72) + moth(140, 36));

  /* learning part 1 */
  var figCall = mid(bat(94, 64) + wave(138, 60, 1, BL) + wave(148, 60, 1, BL));
  var figEcho = mid(bat(94, 80) + moth(142, 32) + path('M112,58 L126,44 M117,44 L127,43 L126,53', BL, 4) + path('M134,54 L122,68 M122,58 L121,69 L131,68', RD, 4));
  var figEars = mid(ear(76, 72) + ear(134, 72) + path('M150,20 L140,34 M150,20 L92,42', RD, 4) + ball(150, 20, 5, RD));

  /* learning part 2 */
  var figBrain = mid(ear(70, 66) + path('M88,66 H108 M101,59 L109,66 L101,73', OR, 5) + '<path d="M116,68 Q114,44 134,44 Q154,46 154,66 Q152,84 134,84 Q118,84 116,68 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M126,56 Q134,64 142,56 M126,72 Q136,66 144,74', INK, 3));
  var figBuzz = mid([58, 78, 98, 112, 122, 130, 136, 142, 148, 154].map(function (x) { return path('M' + x + ',40 V84', BL, 3); }).join(''));
  var figGuard = mid(ear(84, 66) + path('M112,48 V84', GN, 7) + wave(130, 66, -1, BL) + wave(142, 66, -1, BL) + wave(152, 66, -1, BL));

  /* learning part 3 */
  var figEscape = mid(moth(76, 32) + path('M76,48 Q66,64 82,74 Q96,84 78,100 M88,94 L77,101 L73,89', OR, 4) + bat(118, 60));
  var figFlower = mid(path('M78,104 Q80,84 78,66', GN, 6) + ball(66, 54, 10, WH) + ball(90, 54, 10, WH) + ball(78, 42, 10, WH) + ball(78, 57, 7, YL) + bat(120, 74));

  /* questions */
  var figC1 = q2(path('M66,18 V104 M84,18 V104 M124,18 V104 M142,18 V104', DG, 2) + bat(104, 60));
  var figC2 = q2(path('M58,46 H92', BL, 8) + path('M58,80 H68 M80,80 H90 M102,80 H112', BL, 8) + moth(138, 80) + moth(138, 46));
  var figP1 = q2(bat(104, 76) + ball(104, 34, 13, WH) + ball(104, 34, 5, INK));
  var figP2 = q2('<path d="M104,62 L70,34 V88 Z M104,62 L138,34 V88 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M76,30 V22 M84,38 V28 M92,46 V36 M132,30 V22 M124,38 V28 M116,46 V36', DG, 3) + rect(99, 46, 10, 36, OR, 5));
  var figP3 = q2(path('M58,40 Q70,14 82,40 Q94,66 106,40 Q118,14 130,40 Q140,60 150,44', RD, 4) + path('M58,86 Q62,74 66,86 Q70,98 74,86 Q78,74 82,86 Q86,98 90,86 Q94,74 98,86 Q102,98 106,86', BL, 4) + moth(136, 86));
  var figP4 = q2(bat(94, 62) + rect(140, 20, 14, 84, OR, 1));
  var figP5 = ABC;
  var figP6 = q2(bat(94, 46) + moth(68, 92) + moth(104, 92) + moth(140, 92));
  var figA1 = q2(rect(62, 80, 84, 18, SB, 4) + rect(66, 70, 26, 12, WH, 4) + path('M62,98 V106 M146,98 V106', INK, 4) + bat(106, 38));
  var figA2 = q2(ball(92, 86, 12, OR) + rect(140, 20, 14, 84, GY, 1) + path('M56,104 H138', INK, 4) + path('M72,66 H122 M80,60 L71,66 L80,72 M114,60 L123,66 L114,72', DG, 3));
  var figA3 = q2(path('M60,54 L104,20 L148,54 Z', OR, 6) + path('M72,54 V104 M136,54 V104', INK, 5) + bat(104, 78));
  var figSummary = figEcho;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-bat',
    version: 1,
    minutes: 45,
    summary: q('Dơi kêu tiếng rất cao rồi nghe tiếng dội. Độ trễ cho biết xa gần, hai tai cho biết hướng. Não xử lí, cánh rẽ theo. Đừng chạm vào dơi.', 'A bat gives very high calls and listens for echoes. The delay tells distance and two ears tell direction. The brain works it out and the wings turn. Never touch bats.'),
    terms: [q('định vị bằng tiếng vang', 'echolocation'), q('siêu âm', 'ultrasound'), q('thụ thể', 'receptor'), q('phản xạ', 'reflex')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thích So Sánh', verified: '2026-12-27', title: q('Vì sao cá heo và dơi định vị bằng âm thanh?', 'Why do dolphins and bats find their way by sound? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=lx3Rs34ZGZ8' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-12-27', title: q('Dơi nhìn bằng âm thanh thế nào? (tiếng Anh)', 'How do bats see with sound?'), url: 'https://www.youtube.com/watch?v=fSIFU8OTwrg' }
    ],
    steps: {
      hook: {
        scenario: q('Cúp điện, cả xóm tối thui. Ngoài sân, mấy con dơi lượn vèo vèo giữa dây phơi đồ, không vướng sợi nào. Một con bướm đêm bay ngang. Con dơi quẹo gắt, bướm biến mất. Nam bật đèn pin tìm mãi mới thấy sợi dây phơi.', 'The power is out and the whole street is black. In the yard bats whizz between the washing lines without touching one. A moth flutters by. A bat swerves and the moth is gone. Nam needs a torch just to find the washing line.'),
        prompt: q('Tối vậy, dơi biết con bướm ở đâu nhờ cái gì?', 'In such darkness, how does the bat know where the moth is?'),
        figure: { svg: figHook, alt: q('Con dơi xám và con bướm vàng.', 'A grey bat and a yellow moth.') },
        options: [
          { text: q('Mắt nó phát sáng như đèn', 'Its eyes shine like lamps') },
          { text: q('Nó ngửi được mùi bướm', 'It smells the moth') },
          { text: q('Nó nghe tiếng của chính mình', 'It listens to its own voice') }
        ],
        answer: 2,
        reveal: q('Nó nghe tiếng của chính mình. Vừa bay, dơi vừa kêu liên tục. Tiếng kêu gặp con bướm thì dội về, như tiếng vọng trong hang. Mình không nghe thấy gì vì tiếng đó quá cao. Với con dơi, cái sân ấy ồn ào lắm.', 'It listens to its own voice. As it flies the bat calls all the time. The call hits the moth and bounces back, like an echo in a cave. We hear nothing as the sound is too high. To the bat, that yard is a very noisy place.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-bat/echo-lab',
        tasks: [
          { id: 'b11do-t1', auto: true, text: q('Mở Dễ hay khó bắt mồi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder. Get 4 cases right on the first guess.') },
          { id: 'b11do-t2', auto: true, text: q('Mở Gặp dơi thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Meeting a bat. Get 4 cases right on the first guess.') },
          { id: 'b11do-t3', auto: false, text: q('Nhắm mắt, nhờ ai đó vỗ tay ở một góc phòng. Chỉ về phía tiếng vỗ. Làm lại khi bịt một tai. Lần nào chỉ trúng hơn? Rồi đánh dấu.', 'Close your eyes while someone claps in a corner of the room. Point to the clap. Try again with one ear covered. Which time were you closer? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kêu rồi nghe', 'Call, then listen'), items: [
              { svg: figCall, alt: q('Con dơi phát ra hai vòng sóng xanh.', 'A bat sending out two blue waves.'), text: q('Dơi phát tiếng kêu từ **thanh quản**, qua **miệng hoặc mũi**. Phần lớn cao trên **20 kHz**, tai người không nghe được.', 'A bat calls from its **voice box**, through its **mouth or nose**. Most calls are above **20 kHz**, too high for us.') },
              { svg: figEcho, alt: q('Mũi tên xanh tới con bướm, mũi tên đỏ quay về.', 'A blue arrow to the moth and a red arrow back.'), text: q('Âm gặp vật thì **dội lại**. Tiếng dội về **càng trễ**, vật **càng xa**.', 'Sound **bounces back** off things. The **later** the echo, the **further** the object.') },
              { svg: figEars, alt: q('Hai cái tai, nguồn âm đỏ lệch bên phải.', 'Two ears with a red sound source off to the right.'), text: q('**Hai tai** nghe lệch nhau **một chút** về thời gian và độ to. Nhờ vậy dơi biết **hướng**.', 'The **two ears** hear it at **slightly** different times and loudness. That tells the bat the **direction**.') }
          ] },
          { type: 'check', question: mc('b11do-c1', 'predict',
            q('Phòng tối căng đầy dây chỉ mảnh. Nhà khoa học bịt kín hai tai con dơi, mắt vẫn để mở, rồi thả cho bay. Chuyện gì xảy ra?', 'A dark room is strung with fine threads. A scientist plugs both of a bat’s ears, leaves its eyes open and lets it fly. What happens?'),
            [
              [q('Né dây như thường', 'It dodges as usual'), q('Còn gì báo cho nó biết sợi dây ở đâu?', 'What is left to tell it where the threads are?')],
              [q('Đụng dây liên tục', 'It keeps hitting threads'), q('Kêu mà không nghe được tiếng dội thì cũng như không.', 'A call is useless if the echo cannot be heard.'), true],
              [q('Bay nhanh gấp đôi', 'It flies twice as fast'), q('Không biết phía trước có gì mà dám bay nhanh?', 'Would you speed up with no idea what is ahead?')],
              [q('Lấy cuộn chỉ đó đan một cái áo len thật ấm để dành cho mùa đông năm sau mặc', 'It gathers up the thread and knits a nice warm jumper to keep for next winter'), q('Dơi có cầm được kim đan không?', 'Can a bat hold knitting needles?')]
            ],
            q('Thí nghiệm kiểu này có từ cuối thế kỉ 18. Mãi tới thế kỉ 20 người ta mới đo được tiếng kêu.', 'Tests like this go back to the late 18th century. The calls themselves were not recorded until the 20th.'),
            { svg: figC1, alt: q('Con dơi giữa các sợi dây.', 'A bat among threads.') }) },
          { type: 'chain', title: q('Bên trong cái đầu nhỏ', 'Inside a tiny head'), items: [
              { svg: figBrain, alt: q('Cái tai, mũi tên cam và bộ não.', 'An ear, an orange arrow and a brain.'), text: q('Trong tai có **tế bào thụ thể** đổi rung động thành **xung thần kinh**. **Não** ghép chúng thành bức tranh.', '**Receptor cells** in the ear turn vibration into **nerve impulses**. The **brain** builds them into a picture.') },
              { svg: figBuzz, alt: q('Các vạch xanh càng về phải càng sát nhau.', 'Blue bars getting closer together to the right.'), text: q('Sắp bắt được mồi, dơi kêu **dồn dập**, có loài tới **200 tiếng mỗi giây**.', 'About to strike, the bat calls **faster and faster**, in some species up to **200 calls each second**.') },
              { svg: figGuard, alt: q('Cái tai sau một vạch xanh lá chắn sóng.', 'An ear behind a green bar that blocks waves.'), text: q('Tiếng nó kêu **rất to**. Ở nhiều loài, **cơ nhỏ trong tai** co lại lúc kêu để tai **khỏi bị chói**.', 'Its own voice is **very loud**. In many species **tiny ear muscles** tighten during a call to **protect hearing**.') }
          ] },
          { type: 'check', question: mc('b11do-c2', 'explain',
            q('Lúc còn xa, mỗi tiếng dơi kêu kéo khá dài. Càng tới gần con mồi, mỗi tiếng càng ngắn lại. Vì sao cần ngắn?', 'Far from its prey, each bat call is fairly long. The closer it gets, the shorter each one becomes. Why must they be short?'),
            [
              [q('Vì dơi hết hơi', 'It is out of breath'), q('Vậy sao nó còn kêu được nhiều lần hơn?', 'Then how can it call more often?')],
              [q('Để con mồi khỏi sợ', 'So the prey stays calm'), q('Con mồi có tai nghe thì ngắn hay dài cũng nghe được.', 'Prey with ears hears long and short alike.')],
              [q('Khỏi đè lên tiếng dội', 'To keep clear of the echo'), q('Ở gần, tiếng dội về rất sớm. Chưa kêu xong thì hai tiếng chồng nhau.', 'Up close the echo is back very soon. If it is still calling, they overlap.'), true],
              [q('Tiền điện thoại tính theo giây nên dơi mẹ dặn đi dặn lại là gọi gì cũng phải nói cho lẹ', 'Phone calls are charged by the second, so its mother has told it again and again to keep every call quick'), q('Dơi trả tiền điện thoại cho ai?', 'Whom does a bat pay for calls?')]
            ],
            q('Con thử hét trong hành lang dài: ngừng hét rồi mới nghe rõ tiếng vọng.', 'Try shouting in a long corridor: you hear the echo clearly just after you stop.'),
            { svg: figC2, alt: q('Vạch xanh dài và các vạch xanh ngắn.', 'One long blue bar and several short ones.') }) },
          { type: 'chain', title: q('Dơi và hàng xóm', 'Bats and their neighbours'), items: [
              { svg: figEscape, alt: q('Con bướm rơi ngoằn ngoèo tránh con dơi.', 'A moth tumbling in a zigzag away from a bat.'), text: q('Nhiều loài **bướm đêm nghe được** tiếng dơi. Nghe thấy là chúng **thả mình rơi** hoặc bay ngoằn ngoèo.', 'Many **moths can hear** bats. When they do, they **drop** or fly in zigzags.') },
              { svg: figFlower, alt: q('Bông hoa trắng, con dơi bay cạnh.', 'A white flower with a bat flying beside it.'), text: q('Dơi **ăn côn trùng**, có loài **thụ phấn** cho cây như **sầu riêng**. Nhưng dơi có thể mang **bệnh dại**: đừng chạm.', 'Bats **eat insects**, and some **pollinate** plants such as **durian**. But they can carry **rabies**, so never touch.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói chung về dơi săn côn trùng. Phần lớn dơi quạ ăn trái cây không định vị bằng tiếng kêu.', 'We speak of insect-hunting bats. Most large fruit bats do not find their way by calling.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: con vật này nhận tin bằng giác quan nào, và tin đó đi tới cơ bằng đường nào?', 'Ask: which sense brings the news to this animal, and how does it reach the muscles?') },
        keyPoints: [
          { svg: figEcho, alt: q('Tiếng dội trễ hơn là vật xa hơn.', 'A later echo means further away.'), text: q('Kêu rồi nghe.', 'Call, then listen.') },
          { svg: figBrain, alt: q('Tai đổi âm thành xung thần kinh.', 'The ear turns sound into nerve impulses.'), text: q('Não ghép thành bức tranh.', 'The brain builds the picture.') },
          { svg: figFlower, alt: q('Dơi có ích, nhưng đừng chạm vào.', 'Bats are useful, but never touch them.'), text: q('Dơi có thể mang bệnh dại.', 'Bats can carry rabies.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung thần kinh chạy từ thụ thể về não rồi ra cơ. Ở con dơi, cả chuyến đi đó xong trong chớp mắt.', 'You know impulses run from receptors to the brain and out to muscles. In a bat the whole trip is over in a blink.') }
        ]
      },
      practice: {
        questions: [
          mc('b11do-p1', 'find-error',
            q('Bạn nói: “Mù như dơi. Vì mù nên nó mới phải kêu để dò đường.” Nhầm ở đâu?', 'A friend says, “Blind as a bat. It has to call because it cannot see.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Dơi có mắt để làm gì?', 'Then what are its eyes for?')],
              [q('Dơi không hề kêu', 'Bats never call'), q('Mình không nghe thấy thì có chắc là không có không?', 'If we hear nothing, is there nothing?')],
              [q('Dơi dò bằng râu', 'Bats feel with whiskers'), q('Râu có với tới con bướm cách mấy mét không?', 'Can whiskers reach a moth metres away?')],
              [q('Dơi vẫn nhìn được, có loài nhìn đêm rất giỏi; nghe tiếng dội là thêm một giác quan cho lúc tối mịt', 'Bats can see, some very well at night; listening for echoes is an extra sense for when it is pitch dark'), q('Dơi quạ ăn trái cây phần lớn tìm đường bằng mắt và mũi.', 'Big fruit bats mostly find their way by sight and smell.'), true]
            ],
            q('Câu ví von nghe hay, mà sai về sinh học.', 'It is a catchy saying, but wrong as biology.'),
            { svg: figP1, alt: q('Con dơi và một con mắt.', 'A bat and an eye.') }),
          mc('b11do-p2', 'what-if',
            q('Giả sử một loài bướm đêm có lớp vảy xốp như nhung, nuốt bớt âm thanh chạm vào. So với loài có vảy trơn, nó được lợi gì?', 'Suppose a moth has scales as fluffy as velvet that soak up some of the sound hitting them. What does it gain over a smooth moth?'),
            [
              [q('Bay nhanh hơn', 'It flies faster'), q('Lớp nhung có đẩy nó tới trước không?', 'Does velvet push it along?')],
              [q('Kêu to hơn', 'It calls louder'), q('Vảy nuốt âm thì có phát ra âm không?', 'Do sound-soaking scales make sound?')],
              [q('Bị phát hiện trễ hơn', 'It is noticed later'), q('Tiếng dội yếu nên dơi phải tới gần mới nghe ra.', 'The echo is faint, so the bat must come close to hear it.'), true],
              [q('Được mời làm người mẫu áo nhung cho tuần lễ thời trang mùa thu của các loài bướm', 'It is invited to model velvet coats at the autumn fashion week held for moths'), q('Dơi săn mồi có đi xem thời trang không?', 'Do hunting bats go to fashion shows?')]
            ],
            q('Có loài bướm đêm thật sự như vậy. Người ta học theo để làm tấm hút âm mỏng.', 'Some real moths are like this. People study them to make thin sound-absorbing panels.'),
            { svg: figP2, alt: q('Bướm trắng có lông tơ.', 'A white moth with fluff.') }),
          mc('b11do-p3', 'explain',
            q('Vì sao dơi săn côn trùng dùng tiếng rất cao, chứ không kêu trầm như tiếng trống?', 'Why do insect-hunting bats use very high sounds and not deep ones like a drum?'),
            [
              [q('Tiếng cao đi xa hơn', 'High sounds travel further'), q('Đứng xa đám cưới, con nghe rõ tiếng trống hay tiếng hát?', 'Far from a party, do you hear the drum or the singing?')],
              [q('Tiếng cao có sóng ngắn, gặp con muỗi thì dội lại; sóng dài của tiếng trầm lượn qua luôn', 'High sound has short waves that bounce off a gnat; the long waves of a deep sound just bend round it'), q('Cái giá là tiếng cao tắt nhanh trong không khí.', 'The price is that high sound fades quickly in air.'), true],
              [q('Dơi nhỏ nên kêu nhỏ', 'Small bats are quiet'), q('Tiếng cao có giống tiếng nhỏ không?', 'Is high the same as quiet?')],
              [q('Để khỏi làm mình thức', 'So as not to wake us'), q('Dơi có biết mình ngủ lúc nào không?', 'Does a bat know when we sleep?')]
            ],
            q('Tiếng kêu của nhiều loài dơi thật ra rất to, có điều tai mình không bắt được.', 'Many bats are in fact very loud; our ears simply cannot pick it up.'),
            { svg: figP3, alt: q('Sóng đỏ dài và sóng xanh ngắn.', 'A long red wave and a short blue wave.') }),
          {
            id: 'b11do-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dơi kêu về phía bức tường và nghe tiếng dội sau 50 ms. Âm đi được 340 m mỗi giây. Bức tường cách dơi bao nhiêu mét?', 'A bat calls at a wall and hears the echo 50 ms later. Sound travels 340 m each second. How many metres away is the wall?'),
            figure: { svg: figP4, alt: q('Con dơi trước bức tường.', 'A bat facing a wall.') },
            answer: 8.5, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 17, feedback: q('Âm phải đi rồi về. Con mới tính cả hai chặng.', 'Sound goes there and back. You have counted both legs.') },
              { value: 8500, feedback: q('Mili giây phải đổi ra giây trước.', 'Turn milliseconds into seconds first.') }
            ],
            wrongFeedback: q('Trong thời gian đó âm đi mấy lượt?', 'How many legs does sound travel in that time?'),
            hint: q('d = v × t : 2, với t tính bằng giây.', 'd = v × t ÷ 2, with t in seconds.'),
            explain: q('Dơi chẳng làm phép tính nào. Não nó có tế bào nhạy với từng độ trễ.', 'The bat does no sums. Its brain has cells tuned to particular delays.')
          },
          {
            id: 'b11do-p5', type: 'order', kind: 'predict',
            prompt: q('Từ tiếng kêu tới cú rẽ: xếp thứ tự.', 'From call to swerve: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dơi phát ra tiếng kêu', 'The bat gives a call') },
              { text: q('Âm chạm con mồi và dội lại', 'Sound hits the prey and bounces') },
              { text: q('Tai đổi âm thành tín hiệu thần kinh', 'The ear turns sound into nerve signals') },
              { text: q('Não ra lệnh, cơ cánh đổi hướng', 'The brain gives orders and wing muscles turn') }
            ],
            wrongFeedback: q('Phải có gì trước thì mới có tiếng dội?', 'What must come first for an echo to exist?'),
            hint: q('Kêu, dội, tai, cơ.', 'Call, bounce, ear, muscle.'),
            explain: q('Đó là phản xạ quen thuộc: kích thích, thụ thể, thần kinh, cơ.', 'It is a familiar pathway: stimulus, receptor, nerves, muscle.')
          },
          mc('b11do-p6', 'compute',
            q('Một đàn dơi có 800 con. Mỗi đêm mỗi con ăn 5 g côn trùng. Sau 30 đêm cả đàn ăn bao nhiêu kilôgam?', 'A colony has 800 bats. Each night every bat eats 5 g of insects. How many kilograms does the colony eat in 30 nights?'),
            [
              [q('120 kg', '120 kg'), q('Nhân đủ ba số, rồi đổi gam sang kilôgam.', 'Multiply all three numbers, then turn grams into kilograms.'), true],
              [q('4 kg', '4 kg'), q('Đó là một đêm thôi.', 'That is one night’s worth.')],
              [q('1 200 kg', '1,200 kg'), q('Đếm lại số không khi đổi đơn vị.', 'Count the zeros again when converting.')],
              [q('24 kg', '24 kg'), q('Con quên mỗi con ăn mấy gam rồi.', 'You left out how many grams each one eats.')]
            ],
            q('Vì vậy có nơi nông dân treo sẵn nhà gỗ để mời dơi về ruộng.', 'That is why some farmers hang up wooden boxes to invite bats to their fields.'),
            { svg: figP6, alt: q('Con dơi và ba con bướm.', 'A bat and three moths.') })
        ]
      },
      apply: {
        intro: q('Con dơi trong phòng ngủ, quả bóng trong sân tối, và mấy hòn đá.', 'A bat in the bedroom, a ball in a dark yard and some stones.'),
        questions: [
          mc('b11do-a1', 'real-world',
            q('Lan ngủ dậy thì thấy một con dơi đang bay trong phòng mình. Lan không thấy đau, cũng không thấy vết cắn nào. Nên làm gì?', 'Lan wakes up to find a bat flying around the bedroom. Nothing hurts and there is no bite to be seen. What is best?'),
            [
              [q('Ra khỏi phòng, kể ba mẹ, đi khám trong ngày để hỏi về bệnh dại', 'Leave the room, tell your parents and see a doctor that day about rabies'), q('Răng dơi rất nhỏ, đang ngủ có thể không biết mình bị cắn.', 'Bat teeth are tiny, and a sleeper may not notice a bite.'), true],
              [q('Không đau thì thôi', 'No pain, no problem'), q('Lúc ngủ say, con có chắc biết mình bị cắn không?', 'Fast asleep, would you surely know?')],
              [q('Đợi sốt rồi hãy khám', 'Wait for a fever'), q('Bệnh dại phát ra rồi thì còn chữa kịp không?', 'Once rabies shows, is there still time?')],
              [q('Mời dơi ở lại ăn sáng, hỏi nó đêm qua ngủ có ngon không rồi tiễn ra tận cổng', 'Invite it to stay for breakfast, ask whether it slept well and walk it politely to the gate'), q('Dơi ngủ ban đêm hay ban ngày?', 'Do bats sleep at night or by day?')]
            ],
            q('Nếu có vết cắn, cào: rửa ngay bằng xà phòng dưới vòi nước thật lâu rồi đi khám liền.', 'If there is a bite or scratch, wash it at once with soap under running water for a good while, then go straight to a doctor.'),
            { svg: figA1, alt: q('Con dơi bay trên giường.', 'A bat above a bed.') }),
          mc('b11do-a2', 'connect',
            q('Sân tối thui, Nam lăn quả bóng về phía bức tường không nhìn thấy rồi đợi nó lăn về. Bước tới mấy bước, lăn lại, bóng về mau hơn. Giống điều gì trong bài?', 'In a pitch-dark yard Nam rolls a ball at an unseen wall and waits for it to roll back. A few steps forward and one more try: it returns sooner. What in the lesson is this like?'),
            [
              [q('Bướm nghe thấy dơi', 'Moths hearing bats'), q('Bức tường có biết Nam đang lăn bóng không?', 'Does the wall know Nam is there?')],
              [q('Dơi giúp cây có trái', 'Bats helping plants'), q('Ở đây có phấn hoa nào được chở đi không?', 'Is any pollen being carried?')],
              [q('Tai tự giảm âm', 'The ear turning down'), q('Có tiếng nào quá to ở đây không?', 'Is anything too loud here?')],
              [q('Gửi một thứ ra ngoài, canh lúc nó trở lại, rồi suy ra vật chắn ở xa hay gần', 'Send something out, time its return and work out whether the obstacle is far or near'), q('Tàu cá dò đáy biển cũng làm y vậy.', 'Fishing boats sound the sea bed in just this way.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: quả bóng lăn chậm dần, còn âm thanh giữ gần như nguyên tốc độ.', 'The picture breaks at one point: a ball slows as it rolls, while sound keeps almost the same speed.'),
            { svg: figA2, alt: q('Quả bóng lăn về phía tường.', 'A ball rolling towards a wall.') }),
          {
            id: 'b11do-a3', type: 'open', kind: 'explain',
            prompt: q('Mấy bạn rủ con lấy đá ném đàn dơi đang ngủ dưới mái đình cũ, vì “dơi là điềm xui”. Con nói gì?', 'Some friends want you to throw stones at bats asleep under an old temple roof, because “bats bring bad luck”. What do you say?'),
            figure: { svg: figA3, alt: q('Con dơi dưới mái nhà.', 'A bat under a roof.') },
            points: [
              q('Dơi ăn rất nhiều côn trùng và giúp cây có trái.', 'Bats eat lots of insects and help plants fruit.'),
              q('Dơi bị thương rớt xuống có thể cắn, lây bệnh dại.', 'A hurt bat that falls may bite and spread rabies.'),
              q('Rủ các bạn đứng xa coi dơi bay ra lúc chiều tối.', 'Invite them to watch from afar as bats fly out at dusk.')
            ],
            model: q('Con nói: “Xui gì đâu, tụi nó ăn muỗi giùm mình đó. Ném trúng, nó rớt xuống cắn một cái là đi chích ngừa dại, lúc đó mới xui. Bỏ đá xuống đi. Chiều nay ra sân đình, đứng ngoài xa coi cả đàn bay ra, đẹp lắm.”', 'I say, “Bad luck? They eat mosquitoes for us. Hit one, it falls, it bites you, and you need rabies jabs. That is bad luck. Put the stones down. Come this evening and stand well back to watch them all fly out. It is lovely.”'),
            explain: q('Nếu các bạn vẫn ném, đi báo người lớn, đừng đứng gần.', 'If they still throw, tell an adult and keep away.')
          }
        ],
        mission: q('Chiều tối, cùng người lớn ra sân đứng xa nhìn dơi bay. Đếm xem trong một phút có mấy lần nó quẹo gắt. Mỗi cú quẹo có thể là một con mồi.', 'At dusk, go out with an adult and watch bats from a distance. Count the sharp turns in one minute. Each turn may be a catch.')
      },
      review: {
        cards: [
          { id: 'b11do-r1', front: q('Dơi biết vật ở xa hay gần nhờ đâu?', 'How does a bat judge distance?'), back: q('Tiếng dội về trễ hay sớm.', 'By how late the echo returns.') },
          { id: 'b11do-r2', front: q('Vì sao mình không nghe dơi kêu?', 'Why can we not hear bats calling?'), back: q('Tiếng cao trên 20 kHz.', 'The calls are above 20 kHz.') },
          { id: 'b11do-r3', front: q('Hai tai giúp dơi biết gì?', 'What do two ears tell a bat?'), back: q('Hướng của con mồi.', 'The direction of its prey.') },
          { id: 'b11do-r4', front: q('Dơi có mù không?', 'Are bats blind?'), back: q('Không, dơi vẫn nhìn được.', 'No, bats can see.') },
          { id: 'b11do-r5', front: q('Thấy dơi trong phòng lúc ngủ dậy thì sao?', 'A bat in the room when you wake?'), back: q('Báo ba mẹ, đi khám trong ngày.', 'Tell your parents and see a doctor that day.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
