/* Lesson: c12-titanium — Titan cấy ghép: lớp oxit TiO₂ tự lành, xương bám vào titan, độ cứng, hợp kim (Hoá 12, kim loại, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-titanium/screw-lab'].model, D = M.draw;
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
  function screw(x, y, c) { return '<path d="M' + (x - 13) + ',' + y + ' H' + (x + 13) + ' V' + (y + 10) + ' H' + (x + 7) + ' V' + (y + 56) + ' L' + x + ',' + (y + 68) + ' L' + (x - 7) + ',' + (y + 56) + ' V' + (y + 10) + ' H' + (x - 13) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 9) + ',' + (y + 24) + ' L' + (x + 9) + ',' + (y + 18) + ' M' + (x - 9) + ',' + (y + 38) + ' L' + (x + 9) + ',' + (y + 32) + ' M' + (x - 9) + ',' + (y + 52) + ' L' + (x + 9) + ',' + (y + 46), INK, 3); }
  function bone(x, y, w) { return ball(x, y - 8, 9, WH) + ball(x, y + 8, 9, WH) + ball(x + w, y - 8, 9, WH) + ball(x + w, y + 8, 9, WH) + rect(x, y - 9, w, 18, WH, 2, WH, 2) + path('M' + (x + 8) + ',' + (y - 9) + ' H' + (x + w - 8) + ' M' + (x + 8) + ',' + (y + 9) + ' H' + (x + w - 8), INK, 3); }
  var figHook = q2(screw(84, 28, GY) + screw(124, 28, '#b45309'));

  /* learning part 1 */
  var figReact = mid(rect(62, 66, 84, 34, GY, 2) + ball(74, 30, 9, RD) + ball(94, 30, 9, RD) + ball(122, 30, 9, RD) + ball(142, 30, 9, RD) + path('M84,44 V58 M78,51 L84,59 L90,51 M132,44 V58 M126,51 L132,59 L138,51', INK, 4));
  var figFilm = mid(rect(60, 52, 88, 48, GY, 2) + rect(60, 38, 88, 14, SB, 2) + path('M104,16 V30 M98,24 L104,31 L110,24', INK, 4));
  var figHeal = mid(rect(56, 56, 38, 42, GY, 2) + rect(56, 46, 12, 10, SB, 1) + rect(82, 46, 12, 10, SB, 1) + path('M99,72 H109 M104,66 L110,72 L104,78', INK, 4) + rect(114, 56, 38, 42, GY, 2) + rect(114, 46, 38, 10, SB, 1));

  /* learning part 2 */
  var figGrow = mid(rect(56, 28, 96, 74, WH, 4) + screw(104, 28, GY) + ball(86, 52, 5, PK) + ball(122, 52, 5, PK) + ball(88, 74, 5, PK) + ball(120, 74, 5, PK) + ball(92, 92, 5, PK) + ball(116, 92, 5, PK));
  var figStory = mid(bone(66, 66, 76) + rect(96, 34, 16, 32, GY, 2) + path('M128,48 V22 M121,30 L128,21 L135,30', RD, 4));
  var figStiff = mid(rect(60, 90, 20, 10, WH, 1) + rect(94, 58, 20, 42, GY, 1) + rect(128, 24, 20, 76, BL, 1) + path('M54,102 H154', INK, 4));

  /* learning part 3 */
  var figMix = mid(rect(60, 30, 88, 64, WH, 3) + [72, 92, 112, 132].map(function (x, i) { return ball(x, 44, 7, i === 1 ? YL : GY) + ball(x + 5, 62, 7, i === 2 ? RD : GY) + ball(x, 80, 7, i === 3 ? YL : GY); }).join(''));
  var figScan = mid(ball(104, 62, 40, GY) + ball(104, 62, 24, WH) + rect(66, 66, 76, 9, BL, 2) + ball(104, 56, 8, SK));

  /* questions */
  var figC1 = q2(rect(58, 22, 92, 82, WH, 8) + screw(104, 28, GY) + path('M84,66 L122,58', RD, 4));
  var figC2 = q2(bone(66, 78, 76) + rect(68, 46, 72, 12, BL, 3) + ball(80, 52, 3, INK) + ball(104, 52, 3, INK) + ball(128, 52, 3, INK));
  var figP1 = q2(screw(80, 28, GY) + ball(128, 62, 18, YL));
  var figP2 = q2(rect(60, 58, 88, 40, GY, 2) + rect(60, 44, 14, 14, SB, 1) + rect(84, 44, 10, 14, SB, 1) + rect(104, 44, 16, 14, SB, 1) + rect(134, 44, 14, 14, SB, 1));
  var figP3 = q2(path('M60,40 H148', INK, 5) + path('M60,88 L71,74 L82,88 L93,74 L104,88 L115,74 L126,88 L137,74 L148,88', INK, 5));
  var figP4 = q2(rect(70, 30, 68, 72, WH, 5) + rect(70, 62, 68, 40, YL, 5) + rect(82, 20, 44, 12, GY, 3));
  var figP5 = ABC;
  var figP6 = q2(path('M104,28 V98 M66,42 H142 M84,100 H124', INK, 5) + rect(54, 50, 26, 18, GY, 2) + rect(128, 50, 26, 18, BL, 2));
  var figA1 = q2('<path d="M58,48 L146,40 L150,82 L58,78 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M80,62 H130 M88,54 V70 M102,54 V70 M116,54 V70', RD, 4));
  var figA2 = q2('<path d="M60,46 H148 L138,102 H70 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + rect(64, 46, 80, 9, YL, 3) + path('M84,34 Q78,26 84,18 M104,34 Q98,26 104,18 M124,34 Q118,26 124,18', DG, 4));
  var figA3 = q2(ball(104, 34, 13, SK) + rect(88, 50, 32, 28, BL, 5) + path('M96,80 V104 M112,80 V104', INK, 8) + rect(109, 86, 6, 12, GY, 1));
  var figSummary = figFilm;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-titanium',
    version: 1,
    minutes: 45,
    summary: q('Titan phản ứng ngay với oxygen, tạo lớp oxit mỏng, kín, tự lành. Nhờ vậy nó không bị ăn mòn trong cơ thể, và xương bám sát được vào nó.', 'Titanium reacts at once with oxygen to form a thin, sealed, self-healing oxide. So it does not corrode in the body, and bone can grow right up to it.'),
    terms: [q('titan', 'titanium'), q('lớp oxit', 'oxide layer'), q('ăn mòn', 'corrosion'), q('hợp kim', 'alloy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Răng Hàm Nhỏ', verified: '2026-12-27', title: q('Vì sao titan hợp với cơ thể người?', 'Why does the body accept titanium? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Nyu0aFtfwMk' },
      { kind: 'video', lang: 'en', source: 'Chemistry Why', verified: '2026-12-27', title: q('Titan: kim loại nhẹ và bền (tiếng Anh)', 'Titanium: the strong, lightweight metal'), url: 'https://www.youtube.com/watch?v=0d7c-Fh5NUc' }
    ],
    steps: {
      hook: {
        scenario: q('Chú Tư bị gãy chân mười năm trước, trong xương còn mấy cây vít. Hôm nay chú chụp phim lại: vít vẫn y nguyên. Nam nhìn cây đinh sắt bỏ quên ngoài sân có một tuần, đã đỏ quạch. Mà trong người chú thì lúc nào cũng ướt, lại mặn như nước muối.', 'Uncle Tu broke a leg ten years ago and still has screws in the bone. Today’s X-ray shows them just as they were. Nam looks at an iron nail left in the yard for a week, already red with rust. And inside a body it is always wet, and salty as well.'),
        prompt: q('Sao vít trong chân chú không gỉ?', 'Why did the screws not rust?'),
        figure: { svg: figHook, alt: q('Một vít xám và một vít nâu gỉ.', 'A grey screw and a rusty brown one.') },
        options: [
          { text: q('Trong người không có oxygen', 'There is no oxygen in the body') },
          { text: q('Máu rửa vít sạch mỗi ngày', 'Blood washes them daily') },
          { text: q('Vít tự khoác một lớp áo rất mỏng', 'They wear a very thin coat of their own') }
        ],
        answer: 2,
        reveal: q('Vít tự khoác một lớp áo rất mỏng. Vít làm bằng titan. Vừa gặp oxygen, mặt titan biến thành oxit, bám chặt và kín mít. Nước muối không lọt qua được nữa. Gỉ sắt thì khác: xốp, bong ra, để lộ sắt mới.', 'They wear a very thin coat of their own. The screws are titanium. On meeting oxygen, the surface turns to oxide that clings and seals. Salt water cannot get past. Rust differs: it is spongy and flakes off, baring fresh iron.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-titanium/screw-lab',
        tasks: [
          { id: 'c12ti-t1', auto: true, text: q('Mở Vít chắc hay lỏng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Firm or loose. Get 4 cases right on the first guess.') },
          { id: 'c12ti-t2', auto: true, text: q('Mở Sau khi mổ xương. Đoán đúng ngay lần đầu ở 4 câu.', 'Open After bone surgery. Get 4 cases right on the first guess.') },
          { id: 'c12ti-t3', auto: false, text: q('Tìm trong nhà một món bị gỉ và một món kim loại không gỉ. Lấy mắt nhìn, mặt chúng khác gì? Rồi đánh dấu.', 'Find something rusty at home and a metal thing that is not. Just look: how do their surfaces differ? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lớp áo tự mọc', 'A coat that grows itself'), items: [
              { svg: figReact, alt: q('Các chấm đỏ lao xuống mặt kim loại.', 'Red dots rushing down onto metal.'), text: q('Titan là kim loại **khá hoạt động**. Mặt titan sạch gặp **oxygen** là **phản ứng ngay**.', 'Titanium is a **fairly reactive** metal. A clean surface **reacts at once** with **oxygen**.') },
              { svg: figFilm, alt: q('Lớp xanh mỏng phủ trên khối xám.', 'A thin blue layer on a grey block.'), text: q('Nó tạo **TiO₂**, dày chỉ khoảng **5–10 nm**, mà **kín và bám chặt**. Bên dưới được che hết.', 'It makes **TiO₂**, just about **5–10 nm** thick, yet **sealed and firmly stuck**. All beneath is covered.') },
              { svg: figHeal, alt: q('Lớp xanh bị hở, sau đó liền lại.', 'A gap in the blue layer, then closed.'), text: q('Bị trầy trong cơ thể, chỗ hở lấy oxygen từ **nước và máu** rồi **tự vá lại**.', 'Scratched inside the body, the gap takes oxygen from **water and blood** and **mends itself**.') }
          ] },
          { type: 'check', question: mc('c12ti-c1', 'predict',
            q('Trong một buồng kín không có oxygen, không có nước, robot cào một đường lên vít titan. Vết cào sẽ ra sao?', 'In a sealed chamber with no oxygen and no water, a robot scratches a titanium screw. What happens to the scratch?'),
            [
              [q('Liền lại ngay', 'It heals at once'), q('Muốn có áo mới thì cần chất gì tới?', 'What must arrive to make a new coat?')],
              [q('Vẫn để trần', 'It stays bare'), q('Không có oxygen thì không tạo được oxit.', 'Without oxygen no oxide can form.'), true],
              [q('Gỉ đỏ lên', 'It rusts red'), q('Gỉ đỏ là của kim loại nào?', 'Which metal makes red rust?')],
              [q('Cây vít la lên một tiếng rồi thò tay che chỗ trầy, nhờ robot lấy giùm miếng băng cá nhân', 'The screw yelps, covers the scrape with one hand and asks the robot to fetch it a sticking plaster'), q('Cây vít có tay không?', 'Has a screw got hands?')]
            ],
            q('Mở cửa buồng cho không khí vào thì chỗ đó được che lại gần như tức thì.', 'Let air in and the spot is covered almost at once.'),
            { svg: figC1, alt: q('Cây vít bị cào trong buồng kín.', 'A scratched screw in a sealed chamber.') }) },
          { type: 'chain', title: q('Xương chịu làm bạn', 'Bone makes friends'), items: [
              { svg: figStory, alt: q('Ống xám gắn vào xương, mũi tên kéo lên.', 'A grey tube in bone and an arrow pulling up.'), text: q('**Per-Ingvar Brånemark** gắn ống titan vào xương thỏ để quan sát. Xong việc, ông **gỡ không ra**.', '**Per-Ingvar Branemark** fixed titanium tubes in rabbit bone to study it. Afterwards they **would not come out**.') },
              { svg: figGrow, alt: q('Các chấm hồng bám quanh cây vít.', 'Pink dots clustered around a screw.'), text: q('**Tế bào xương** bám được lên lớp oxit rồi xây xương mới **sát tận mặt vít**.', '**Bone cells** can settle on the oxide and build new bone **right up to the screw**.') },
              { svg: figStiff, alt: q('Ba cột: xương thấp, titan vừa, thép cao.', 'Three bars: bone low, titanium middle, steel high.'), text: q('Độ cứng: xương khoảng **20 GPa**, titan **110**, thép **200**. Titan **gần xương hơn** thép.', 'Stiffness: bone about **20 GPa**, titanium **110**, steel **200**. Titanium is **closer to bone** than steel.') }
          ] },
          { type: 'check', question: mc('c12ti-c2', 'explain',
            q('Bắt một thanh đỡ rất cứng bằng thép dọc theo xương đùi. Nhiều năm sau, đoạn xương bên cạnh mỏng đi. Vì sao?', 'A very stiff steel bar is fixed along a thigh bone. Years later the bone beside it has grown thin. Why?'),
            [
              [q('Thép ăn mất xương', 'Steel eats bone'), q('Thép có tiết enzyme không?', 'Does steel release enzymes?')],
              [q('Xương ghét thép', 'Bone hates steel'), q('Xương có biết yêu ghét không?', 'Can bone hate?')],
              [q('Thép gánh hết việc', 'Steel does all the work'), q('Ít phải chịu lực, xương bớt xây thêm.', 'With little load, bone builds less.'), true],
              [q('Xương thấy có người làm thay nên xin nghỉ hưu sớm, ra biển nằm võng và uống nước dừa', 'The bone sees someone else on the job, retires early and goes to lie in a hammock by the sea with a coconut'), q('Khúc xương có đi biển được không?', 'Can a bone go to the beach?')]
            ],
            q('Phi hành gia cũng gặp chuyện này: ngoài không gian chân ít chịu lực, xương yếu dần.', 'Astronauts meet this as well: legs carry little load in space and bones weaken.'),
            { svg: figC2, alt: q('Thanh thép cạnh khúc xương.', 'A steel bar beside a bone.') }) },
          { type: 'chain', title: q('Dùng cho đúng', 'Using it well'), items: [
              { svg: figMix, alt: q('Các quả cầu xám, xen vài quả vàng và đỏ.', 'Grey balls with a few yellow and red ones.'), text: q('Muốn bền hơn, người ta pha thêm chút **nhôm** và **vanadi** thành **hợp kim**.', 'To make it stronger, people add a little **aluminium** and **vanadium** to form an **alloy**.') },
              { svg: figScan, alt: q('Người nằm trong máy chụp hình tròn.', 'A person lying in a round scanner.'), text: q('Titan **không bị nam châm hút** như sắt. Dù vậy, trước khi **chụp MRI** vẫn phải **báo bác sĩ**.', 'Titanium is **not pulled by magnets** like iron. Even so, **tell the doctor** before an **MRI scan**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Không phải ai đặt vít titan cũng ổn. Vít có thể lỏng, nhiễm trùng, đôi khi phải lấy ra.', 'Titanium screws do not always go well. They can loosen or get infected, and some must be removed.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lớp trên mặt kim loại này kín hay xốp, và có tự lành không?', 'Ask: is the layer on this metal sealed or spongy, and can it heal itself?') },
        keyPoints: [
          { svg: figFilm, alt: q('Titan có lớp oxit mỏng và kín.', 'Titanium has a thin, sealed oxide.'), text: q('Nó chặn nước muối.', 'It keeps salt water out.') },
          { svg: figHeal, alt: q('Trầy thì lớp oxit tự vá.', 'Scratched, the oxide mends itself.'), text: q('Cần có oxygen.', 'It needs oxygen.') },
          { svg: figGrow, alt: q('Xương mọc sát vào mặt titan.', 'Bone grows right up to titanium.'), text: q('Nên vít rất chắc.', 'So the screw holds firm.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Con đã biết kim loại dễ nhường electron cho oxygen. Titan cũng vậy, chỉ khác là sản phẩm ở lại làm áo che.', 'You know metals readily give electrons to oxygen. Titanium does too, but its product stays on as a shield.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ti-p1', 'find-error',
            q('Bạn nói: “Titan không gỉ vì nó trơ, chẳng thèm phản ứng với ai, giống vàng.” Nhầm ở đâu?', 'A friend says, “Titanium does not rust because it is lazy and reacts with nobody, like gold.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vàng có lớp oxit nào trên mặt không?', 'Has gold any oxide on it?')],
              [q('Titan cũng gỉ đỏ', 'It does rust red'), q('Con thấy gỉ đỏ trên kim loại nào?', 'On which metal do you see red rust?')],
              [q('Vàng mới là chất gỉ', 'Gold is the one that rusts'), q('Nhẫn vàng của bà có gỉ không?', 'Does Gran’s gold ring rust?')],
              [q('Titan phản ứng rất hăng; chính sản phẩm của phản ứng đó bám chặt và chặn không cho phản ứng đi tiếp', 'Titanium reacts eagerly; the very product of that reaction clings on and stops it going further'), q('Nhôm cũng tự bảo vệ kiểu này.', 'Aluminium protects itself like this too.'), true]
            ],
            q('Bột titan mịn còn cháy được. Khối đặc thì an toàn nhờ lớp áo.', 'Fine titanium powder can even burn. A solid piece is safe thanks to its coat.'),
            { svg: figP1, alt: q('Cây vít titan và cục vàng.', 'A titanium screw and a lump of gold.') }),
          mc('c12ti-p2', 'what-if',
            q('Giả sử oxit của titan xốp và bong từng mảng như gỉ sắt. Cây vít trong xương sẽ thế nào?', 'Suppose titanium’s oxide were spongy and flaked off like rust. What would happen to a screw in bone?'),
            [
              [q('Càng ngày càng sáng', 'It gets shinier'), q('Bong mảng thì mặt có nhẵn không?', 'Is a flaking surface smooth?')],
              [q('Không khác gì', 'No difference'), q('Lớp áo thủng thì oxygen có vào được không?', 'Can oxygen pass a coat with holes?')],
              [q('Mòn dần từng lớp', 'It wears away in layers'), q('Bong lớp này thì lớp dưới lại bị ăn.', 'As each layer drops, the next is attacked.'), true],
              [q('Vít rủ xương mở tiệm bánh ngàn lớp, ngày nào cũng bán hết veo trước giờ tan trường', 'Screw and bone open a layer-cake shop together and sell out each day before school is over'), q('Oxit có ăn được như bánh không?', 'Is oxide a cake?')]
            ],
            q('Sắt gặp đúng chuyện này, nên đinh sắt ngoài mưa cứ mỏng đi hoài.', 'That is iron’s fate, so nails in the rain keep getting thinner.'),
            { svg: figP2, alt: q('Lớp oxit bị thủng nhiều chỗ.', 'An oxide layer full of gaps.') }),
          mc('c12ti-p3', 'explain',
            q('Vít cấy vào xương thường được làm nhám li ti chứ không đánh bóng như gương. Vì sao?', 'Screws for bone are usually given a finely roughened surface and not a mirror polish. Why?'),
            [
              [q('Cho rẻ tiền', 'To save money'), q('Làm nhám thêm một công đoạn, có rẻ hơn không?', 'Is an extra step cheaper?')],
              [q('Mặt nhám có nhiều chỗ lồi lõm, tế bào xương có thêm diện tích để bám và len vào', 'A rough face is full of bumps and dips, giving bone cells more area to hold and grow into'), q('Giống sơn bám tốt hơn trên tường nhám.', 'Paint also sticks better to a rough wall.'), true],
              [q('Cho bác sĩ dễ cầm', 'So doctors can grip it'), q('Bác sĩ vặn vít bằng tay không hay bằng dụng cụ?', 'By hand or with a tool?')],
              [q('Để vít nhẹ hơn', 'To make it lighter'), q('Vài vết lõm li ti bớt được bao nhiêu?', 'How much do tiny dips weigh?')]
            ],
            q('Ngược lại, chỗ khớp phải trượt lên nhau thì được đánh thật bóng.', 'By contrast, joint parts that must slide are polished very smooth.'),
            { svg: figP3, alt: q('Một mặt phẳng và một mặt lởm chởm.', 'A smooth surface and a jagged one.') }),
          {
            id: 'c12ti-p4', type: 'numeric', kind: 'compute',
            prompt: q('TiCl₄ + 2Mg → Ti + 2MgCl₂. Nhà máy dùng 95 kg TiCl₄ (M = 190). Cho Ti = 48, hiệu suất 75%. Thu được bao nhiêu kilôgam titan?', 'TiCl₄ + 2Mg → Ti + 2MgCl₂. A factory uses 95 kg of TiCl₄ (M = 190). Take Ti = 48 and a yield of 75%. How many kilograms of titanium are made?'),
            figure: { svg: figP4, alt: q('Bình chất lỏng màu vàng.', 'A flask of yellow liquid.') },
            answer: 18, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 24, feedback: q('Đó là khi không hao hụt gì. Còn hiệu suất?', 'That is with no losses. What about the yield?') },
              { value: 32, feedback: q('Có hao hụt thì thu được nhiều hơn hay ít hơn?', 'With losses, do you get more or less?') }
            ],
            wrongFeedback: q('Một mol TiCl₄ cho mấy mol Ti?', 'How many moles of Ti from one of TiCl₄?'),
            hint: q('Tính khối lượng Ti theo lí thuyết, rồi nhân với hiệu suất.', 'Find the theoretical mass of Ti, then multiply by the yield.'),
            explain: q('Quặng titan có nhiều, nhưng tách ra tốn công và năng lượng nên titan đắt.', 'Titanium ore is common, but extraction takes work and energy, so the metal is dear.')
          },
          {
            id: 'c12ti-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc đặt vít tới lúc vít chắc như một phần của xương: xếp thứ tự.', 'From placing a screw to a screw as firm as the bone: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bác sĩ khoan lỗ, vặn vít vào', 'The surgeon drills and screws it in') },
              { text: q('Cục máu đông lấp quanh vít', 'A blood clot fills the space around it') },
              { text: q('Tế bào xương bò tới, bám lên vít', 'Bone cells crawl in and settle on it') },
              { text: q('Xương mới cứng lại, ôm sát vít', 'New bone hardens, hugging the screw') }
            ],
            wrongFeedback: q('Vừa khoan xong thì trong lỗ có gì?', 'Just after drilling, what fills the hole?'),
            hint: q('Vặn, máu đông, tế bào, xương cứng.', 'Screw, clot, cells, hard bone.'),
            explain: q('Mất vài tháng. Vì vậy bác sĩ dặn đừng vội chạy nhảy.', 'It takes months. That is why doctors say not to rush back to sport.')
          },
          mc('c12ti-p6', 'compute',
            q('Một thanh đỡ có thể tích 20 cm³. Titan nặng 4,5 g/cm³, thép nặng 7,9 g/cm³. Làm bằng titan thì nhẹ hơn thép bao nhiêu gam?', 'A support bar has a volume of 20 cm³. Titanium is 4.5 g/cm³ and steel 7.9 g/cm³. How many grams lighter is it in titanium than in steel?'),
            [
              [q('68 g', '68 g'), q('Lấy hiệu hai khối lượng riêng rồi nhân thể tích.', 'Subtract the densities, then multiply by the volume.'), true],
              [q('90 g', '90 g'), q('Đó là khối lượng của thanh titan.', 'That is the mass of the titanium bar.')],
              [q('158 g', '158 g'), q('Đó là khối lượng của thanh thép.', 'That is the mass of the steel bar.')],
              [q('248 g', '248 g'), q('Con cộng hai thanh lại rồi.', 'You added the two bars together.')]
            ],
            q('Nhẹ gần một nửa mà vẫn bền, nên máy bay cũng dùng nhiều titan.', 'Nearly half the weight and still strong, so aircraft use plenty of it as well.'),
            { svg: figP6, alt: q('Cái cân có hai khối.', 'A balance with two blocks.') })
        ]
      },
      apply: {
        intro: q('Vết mổ sưng đỏ, nồi sữa của bà, và tiếng gọi “người máy”.', 'A swollen wound, Gran’s soy milk and the name “robot”.'),
        questions: [
          mc('c12ti-a1', 'real-world',
            q('Bạn của Lan mới mổ đặt nẹp ở tay. Hôm nay chỗ mổ đỏ, sưng nóng, rỉ mủ và bạn thấy ớn lạnh. Bạn nhờ Lan giấu giùm vì mai có trận bóng. Lan nên làm gì?', 'Lan’s friend recently had a plate put in an arm. Today the wound is red, hot, swollen and oozing, and the friend has chills. They ask Lan to keep quiet because of tomorrow’s match. What should Lan do?'),
            [
              [q('Nói ngay với người lớn để đưa bạn tới bệnh viện hôm nay', 'Tell an adult right away so that they get to hospital today'), q('Đó là dấu hiệu nhiễm trùng. Để lâu có thể hỏng xương.', 'These are signs of infection. Waiting can ruin the bone.'), true],
              [q('Giữ bí mật cho bạn', 'Keep the secret'), q('Bí mật này có làm bạn đau thêm không?', 'Could this secret hurt your friend?')],
              [q('Tự nặn mủ ra', 'Squeeze it out'), q('Tay mình có sạch như phòng mổ không?', 'Are your hands as clean as an operating room?')],
              [q('Dán hình siêu nhân lên chỗ mổ để vi khuẩn sợ quá, xách vali bỏ chạy hết ngay trong đêm', 'Put a superhero sticker on it so that the germs take fright, pack their bags and flee overnight'), q('Vi khuẩn có biết sợ siêu nhân không?', 'Do germs fear superheroes?')]
            ],
            q('Bạn có thể giận một lúc. Nhưng giữ được cánh tay thì còn nhiều trận khác.', 'Your friend may sulk for a bit. But with a healthy arm there will be many more matches.'),
            { svg: figA1, alt: q('Vết mổ trên cánh tay.', 'A wound on an arm.') }),
          mc('c12ti-a2', 'connect',
            q('Bà nấu sữa đậu nành, trên mặt nổi một lớp váng. Bà vớt lên, lát sau lại có lớp váng khác. Giống điều gì trong bài?', 'Gran heats soy milk and a skin forms on top. She lifts it off, and soon there is another. What in the lesson is this like?'),
            [
              [q('Xương cần chịu lực', 'Bone needing load'), q('Nồi sữa có gánh vật gì không?', 'Is the pot carrying a load?')],
              [q('Trộn thêm nhôm', 'Adding aluminium'), q('Bà có bỏ thêm kim loại vào không?', 'Does she add any metal?')],
              [q('Vít bám vào xương', 'A screw gripping bone'), q('Ở đây có gì mọc bám vào nhau không?', 'Is anything growing together here?')],
              [q('Vừa mất lớp phủ thì phần bên dưới gặp không khí lại sinh ra lớp mới thay vào', 'As soon as the cover is gone, what lies beneath meets the air and forms a fresh one'), q('Lớp mới sinh ra ngay tại chỗ bị hở.', 'The new one forms right where it was exposed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: váng sữa hình thành vì mặt sữa nóng và mất nước, còn lớp áo của titan là phản ứng với oxygen.', 'The picture breaks at one point: milk skin forms by heat and drying, while titanium’s coat is a reaction with oxygen.'),
            { svg: figA2, alt: q('Nồi sữa đậu nành có lớp váng.', 'A pot of soy milk with a skin.') }),
          {
            id: 'c12ti-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con có vít trong chân sau tai nạn. Mấy đứa gọi bạn là “người máy” và cười. Bạn cúi mặt. Con nói gì, làm gì?', 'Your friend has screws in one leg after an accident. Some kids call them “robot” and laugh. Your friend looks down. What do you say and do?'),
            figure: { svg: figA3, alt: q('Một bạn có vít trong chân.', 'A child with a screw in the leg.') },
            points: [
              q('Nói thẳng: bạn không vui, dừng lại đi.', 'Say plainly: this is not funny for them, so stop.'),
              q('Vít giúp xương lành, chuyện rất bình thường.', 'The screws helped the bone heal. It is quite normal.'),
              q('Hỏi bạn cần gì, rủ chơi trò không phải chạy.', 'Ask what they need and pick a game without running.')
            ],
            model: q('Con nói: “Thôi nha, bạn không thích đâu. Bị xe đụng gãy chân mà ráng tập đi lại được là giỏi lắm rồi. Vít đó giữ xương cho nó lành thôi, ông nội mình cũng có.” Rồi con quay qua bạn: “Đi, chơi cờ với mình.”', 'I say, “Stop it, my friend does not like it. Breaking a leg and learning to walk again takes guts. The screws just hold the bone while it heals. My grandad has some too.” Then I turn to my friend: “Come on, let us play chess.”'),
            explain: q('Nếu họ vẫn trêu, kể cho thầy cô biết.', 'If they keep on, tell a teacher.')
          }
        ],
        mission: q('Hỏi người lớn trong nhà: có ai từng đặt vít, nẹp hay răng cấy không? Bác sĩ đã dặn họ kiêng gì, bao lâu?', 'Ask the adults at home: has anyone had a screw, a plate or an implanted tooth? What did the doctor tell them to avoid, and for how long?')
      },
      review: {
        cards: [
          { id: 'c12ti-r1', front: q('Vì sao titan không gỉ trong cơ thể?', 'Why does titanium not corrode in the body?'), back: q('Có lớp oxit kín che bên ngoài.', 'A sealed oxide covers it.') },
          { id: 'c12ti-r2', front: q('Titan có trơ như vàng không?', 'Is titanium as inert as gold?'), back: q('Không, nó phản ứng rồi tự che.', 'No, it reacts and so shields itself.') },
          { id: 'c12ti-r3', front: q('Gỉ sắt khác oxit titan chỗ nào?', 'How does rust differ from titanium oxide?'), back: q('Gỉ sắt xốp và bong ra.', 'Rust is spongy and flakes off.') },
          { id: 'c12ti-r4', front: q('Vì sao xương cần chịu lực?', 'Why does bone need load?'), back: q('Ít chịu lực thì xương mỏng đi.', 'With little load, bone thins.') },
          { id: 'c12ti-r5', front: q('Chỗ mổ sưng đỏ, rỉ mủ thì sao?', 'A wound that is red and oozing?'), back: q('Đi bệnh viện ngay trong ngày.', 'Go to hospital that same day.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
