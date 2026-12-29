/* Lesson: p12-bikepump — Bơm xe đạp nóng lên: công nén khí, nội năng, định luật 1, nén nhanh và chậm, an toàn với khí nén (Vật lí 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-bikepump/pump-lab'].model, D = M.draw;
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
  function pump(x, h, c) { return path('M' + (x - 15) + ',' + h + ' H' + (x + 15) + ' M' + x + ',' + h + ' V60', INK, 5) + rect(x - 10, 52, 20, 44, c, 3, INK, 4) + path('M' + (x - 18) + ',99 H' + (x + 18), INK, 5); }
  function wheel(x, y, r) { return ball(x, y, r, BK) + ball(x, y, r * 0.62, WH) + ball(x, y, 3, INK); }
  function tube(x, p, c) { return rect(x - 18, p, 36, 98 - p, c, 2, INK, 4) + path('M' + (x - 18) + ',' + p + ' H' + (x + 18) + ' M' + x + ',' + p + ' V' + (p - 22), INK, 6); }
  function arrowR(x, y, c) { return path('M' + x + ',' + y + ' H' + (x + 20) + ' M' + (x + 13) + ',' + (y - 7) + ' L' + (x + 20) + ',' + y + ' L' + (x + 13) + ',' + (y + 7), c, 4); }
  function down(x, y, c) { return path('M' + x + ',' + y + ' V' + (y + 24) + ' M' + (x - 8) + ',' + (y + 16) + ' L' + x + ',' + (y + 24) + ' L' + (x + 8) + ',' + (y + 16), c, 5); }
  function heat(x, y) { return path('M' + x + ',' + (y - 14) + ' Q' + (x + 8) + ',' + (y - 7) + ' ' + x + ',' + y + ' Q' + (x - 8) + ',' + (y + 7) + ' ' + x + ',' + (y + 14), RD, 4); }
  function flame(x, y, k) { return '<path d="M' + x + ',' + (y - 20 * k) + ' Q' + (x + 18 * k) + ',' + y + ' ' + (x + 11 * k) + ',' + (y + 12 * k) + ' Q' + x + ',' + (y + 22 * k) + ' ' + (x - 11 * k) + ',' + (y + 12 * k) + ' Q' + (x - 16 * k) + ',' + (y - 2 * k) + ' ' + x + ',' + (y - 20 * k) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figHook = q2(pump(76, 28, SB) + path('M86,90 Q100,96 104,78', INK, 4) + wheel(130, 66, 26));

  /* learning part 1 */
  var figMol = mid(rect(60, 28, 92, 66, WH, 4, INK, 4) + ball(78, 46, 5, BL) + ball(104, 74, 5, BL) + ball(134, 52, 5, BL) + path('M84,51 L94,59 M109,68 L118,56 M129,58 L120,72', DG, 3));
  var figPush = mid(tube(84, 50, WH) + ball(76, 82, 5, BL) + ball(92, 72, 5, BL) + down(130, 40, RD));
  var figWork = mid(tube(82, 60, '#fecaca') + down(120, 30, GN) + rect(134, 28, 12, 50, WH, 6) + ball(140, 84, 9, RD) + path('M140,80 V44', RD, 5));

  /* learning part 2 */
  var figLaw = mid(rect(84, 40, 42, 44, '#fecaca', 4, INK, 4) + arrowR(58, 62, GN) + path('M132,62 H146 M140,56 L146,62 L140,68', RD, 4));
  var figFast = mid(tube(78, 62, '#fecaca') + path('M118,40 H150 M112,54 H144 M118,68 H150', BL, 4));
  var figHard = mid(wheel(82, 62, 28) + down(126, 34, RD) + down(146, 34, RD));

  /* learning part 3 */
  var figDiesel = mid(tube(82, 66, '#fecaca') + flame(82, 84, 0.5) + rect(116, 44, 32, 40, YL, 3) + path('M122,44 V34 H138 V44', INK, 4));
  var figPiston = mid(tube(80, 74, '#fecaca') + flame(130, 62, 1.2));

  /* questions */
  var figC1 = q2(tube(88, 64, SB) + path('M106,92 H124', INK, 6) + ball(134, 92, 9, SK));
  var figC2 = q2(wheel(86, 64, 28) + path('M116,52 Q128,46 140,52 M118,64 H144 M116,76 Q128,82 140,76', BL, 4));
  var figP1 = q2(pump(78, 28, SB) + rect(116, 50, 28, 40, YL, 4) + path('M130,50 V34 L142,28', INK, 5));
  var figP2 = q2(pump(78, 28, SB) + path('M88,90 Q104,98 116,84', INK, 4) + path('M122,76 L134,68 M126,84 H142 M122,92 L134,98', BL, 3));
  var figP3 = q2(pump(84, 28, SB) + path('M94,90 Q112,98 124,78', INK, 4) + rect(116, 62, 16, 14, GY, 2));
  var figP4 = q2(tube(84, 58, SB) + down(128, 38, GN));
  var figP5 = ABC;
  var figP6 = q2(tube(78, 42, SB) + tube(130, 70, SB));
  var figA1 = q2(pump(74, 28, SB) + ball(132, 46, 13, SK) + '<path d="M118,92 Q118,64 132,64 Q146,64 146,92 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M120,74 L100,80', INK, 4));
  var figA2 = q2('<path d="M66,44 V96 H138 V44" fill="none" stroke="' + INK + '" stroke-width="5"/>' + rect(69, 66, 66, 27, SB, 1, SB, 1) + path('M54,24 H92 V58', DG, 6) + path('M138,88 H150 V100', BL, 4));
  var figA3 = q2(rect(58, 58, 44, 34, OR, 8) + ball(70, 97, 6, BK) + ball(92, 97, 6, BK) + path('M102,70 Q124,64 122,44 H138', INK, 5) + path('M144,38 L154,32 M144,44 H156 M144,50 L154,56', BL, 3));
  var figSummary = figWork;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-bikepump',
    version: 1,
    minutes: 45,
    summary: q('Ép khí thật nhanh là thực hiện công lên khí. Nhiệt chưa kịp thoát nên nội năng và nhiệt độ tăng: vì vậy cái bơm nóng.', 'Squeezing air fast does work on it. Heat has no time to escape, so internal energy and temperature rise: that is why the pump gets hot.'),
    terms: [q('công', 'work'), q('nội năng', 'internal energy'), q('định luật 1 nhiệt động lực học', 'first law of thermodynamics'), q('nén', 'compression')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật Lý Không Khô', verified: '2026-12-27', title: q('Vì sao thân bơm xe đạp nóng lên?', 'Why does a bicycle pump warm up? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=r_vqi-bOFzc' },
      { kind: 'video', lang: 'en', source: 'Sci Fact', verified: '2026-12-27', title: q('Vì sao bơm xe đạp nóng? (tiếng Anh)', 'Why does a bike pump get hot?'), url: 'https://www.youtube.com/watch?v=Wbx9JAOj_a8' }
    ],
    steps: {
      hook: {
        scenario: q('Nam bơm xe giùm mẹ. Hì hục một hồi, lốp căng cứng. Nam cầm đầu vòi tháo ra rồi giật tay lại: nóng rát! Không có lửa. Xe để trong bóng râm. Nam chỉ đẩy không khí thôi mà.', 'Nam pumps up Mum’s bike. After a lot of puffing the tyre is rock hard. Nam grabs the hose end to take it off and jerks back: it burns! There is no fire. The bike is in the shade. All Nam did was push some air.'),
        prompt: q('Vì sao bơm xe mà cái bơm nóng lên?', 'Why does pumping a tyre make the pump hot?'),
        figure: { svg: figHook, alt: q('Cái bơm nối với bánh xe.', 'A pump joined to a wheel.') },
        options: [
          { text: q('Hơi ấm từ tay Nam truyền sang', 'Warmth came from Nam’s hands') },
          { text: q('Lốp xe nóng truyền ngược lại', 'The hot tyre sent heat back') },
          { text: q('Khí bị ép nên nóng lên', 'Air heats up when squeezed') }
        ],
        answer: 2,
        reveal: q('Khí bị ép nên nóng lên. Mỗi cú đẩy, tay Nam thực hiện công lên khí trong ống. Đẩy nhanh thì nhiệt chưa kịp thoát, năng lượng ở lại làm khí nóng. Khí nóng truyền sang vỏ và đầu vòi. Pit-tông cọ vào ống cũng góp thêm một chút.', 'Air heats up when squeezed. With each push Nam’s hands do work on the air in the barrel. A fast push leaves no time for heat to escape, so the energy stays and warms the air. The hot air warms the barrel and hose end. Rubbing adds a little too.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-bikepump/pump-lab',
        tasks: [
          { id: 'p12bk-t1', auto: true, text: q('Mở Bơm nóng hay nguội. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hot or cool pump. Get 4 cases right on the first guess.') },
          { id: 'p12bk-t2', auto: true, text: q('Mở Bơm xe an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pumping safely. Get 4 cases right on the first guess.') },
          { id: 'p12bk-t3', auto: false, text: q('Bơm bánh xe cùng người lớn. Sờ giữa thân bơm trước khi bơm. Bơm hai chục cái thật nhanh, sờ lại chỗ cũ. Đừng sờ đầu vòi. Rồi đánh dấu.', 'Pump a tyre with an adult. Feel the middle of the barrel first. Pump twenty quick strokes and feel the same spot. Do not touch the hose end. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ép khí thì sao?', 'What squeezing does'), items: [
              { svg: figMol, alt: q('Các hạt khí bay trong hộp.', 'Gas particles flying in a box.'), text: q('Khí gồm vô số **phân tử** chạy loạn. Chạy càng **nhanh**, khí càng **nóng**.', 'A gas is countless **molecules** racing about. The **faster** they go, the **hotter** the gas.') },
              { svg: figPush, alt: q('Pit-tông đi xuống các hạt khí.', 'A piston moving down on gas particles.'), text: q('Pit-tông lao tới như **cây vợt**. Phân tử đập vào thì bật ra **nhanh hơn**.', 'The piston rushes in like a **bat**. Molecules that hit it bounce off **faster**.') },
              { svg: figWork, alt: q('Khí bị ép, nhiệt kế lên cao.', 'Squeezed gas and a high thermometer.'), text: q('Tay đẩy đã **thực hiện công** lên khí. **Nội năng** tăng nên nhiệt độ tăng.', 'Your hand has **done work** on the air. Its **internal energy** rises, so its temperature rises.') }
          ] },
          { type: 'check', question: mc('p12bk-c1', 'predict',
            q('Nam bịt kín vòi, ấn pit-tông xuống thật nhanh rồi giữ yên thật lâu. Nhiệt độ khí bên trong thế nào?', 'Nam blocks the hose, slams the piston down, then holds it still for a long time. What happens to the temperature of the air inside?'),
            [
              [q('Nóng mãi không nguội', 'It stays hot for ever'), q('Vỏ bơm có giữ nhiệt kín được không?', 'Can the barrel hold heat in for ever?')],
              [q('Nóng lên rồi nguội về như cũ', 'It heats up, then cools back'), q('Hết nhận công, khí truyền nhiệt dần ra ngoài.', 'No more work comes in, and heat slowly leaks out.'), true],
              [q('Lạnh đi ngay lập tức', 'It chills at once'), q('Khí nhận năng lượng hay mất năng lượng khi bị ấn?', 'Does the air gain or lose energy when squashed?')],
              [q('Khí ngộp quá nên ngất xỉu, nằm im dưới đáy ống chờ Nam mở vòi ra cho thở', 'The air feels faint, lies down at the bottom and waits for Nam to open the hose so it can breathe'), q('Khí có cần thở không?', 'Does air need to breathe?')]
            ],
            q('Khí vẫn bị nén, áp suất vẫn cao hơn bên ngoài, chỉ là không còn nóng.', 'The air is still squeezed and its pressure still high; it is just no longer hot.'),
            { svg: figC1, alt: q('Ống khí bị ấn, ngón tay bịt vòi.', 'A squeezed tube with a finger on the hose.') }) },
          { type: 'chain', title: q('Cuốn sổ năng lượng', 'The energy account'), items: [
              { svg: figLaw, alt: q('Mũi tên xanh vào hộp khí, mũi tên đỏ đi ra.', 'A green arrow into a gas box, a red one out.'), text: q('**ΔU = A + Q**: nội năng đổi bằng **công** cộng **nhiệt** khí nhận. Nhiệt đi ra thì **Q âm**.', '**ΔU = A + Q**: the change is the **work** plus the **heat** received. If heat leaves, **Q is negative**.') },
              { svg: figFast, alt: q('Pit-tông lao nhanh xuống.', 'A piston rushing down.'), text: q('Đẩy **nhanh**: nhiệt **chưa kịp thoát**, Q gần bằng không. Hầu hết công ở lại trong khí.', 'Push **fast**: heat has **no time to escape** and Q is almost nil. Most of the work stays in the gas.') },
              { svg: figHard, alt: q('Lốp căng và hai mũi tên đẩy xuống.', 'A hard tyre and two downward arrows.'), text: q('Lốp càng **căng**, càng phải ép khí mạnh van mới mở. Mỗi cú tốn nhiều **công** hơn.', 'The **harder** the tyre, the more you must squeeze to open the valve. Each stroke takes more **work**.') }
          ] },
          { type: 'check', question: mc('p12bk-c2', 'explain',
            q('Ấn van cho lốp căng xì hơi. Luồng khí phụt ra thấy mát, dù lốp không hề lạnh. Vì sao?', 'You press the valve of a hard tyre. The jet of air feels cool, though the tyre is not cold. Why?'),
            [
              [q('Trong lốp có nước đá', 'There is ice in the tyre'), q('Lốp để ngoài nắng, đá còn không?', 'Would ice last in a sunny tyre?')],
              [q('Van làm bằng kim loại', 'The valve is metal'), q('Nắm cửa kim loại có tự phun khí mát không?', 'Does a metal door knob blow cool air?')],
              [q('Khí nở ra, hao bớt nội năng', 'It expands and loses energy'), q('Lần này khí đẩy không khí xung quanh, tức là khí tự làm việc.', 'This time the gas pushes the air around it, so it does the work.'), true],
              [q('Không khí bị nhốt lâu ngày, được thả ra thì mừng quá, vừa chạy vừa quạt cho cả xóm', 'The air has been locked up for ages and is so happy to be free that it fans the whole street'), q('Không khí có biết mừng không?', 'Can air be happy?')]
            ],
            q('Ngược hẳn với lúc bơm: bị ép thì nóng lên, tự nở ra thì nguội đi.', 'It is pumping in reverse: squeezed air warms, expanding air cools.'),
            { svg: figC2, alt: q('Bánh xe đang xì hơi.', 'A wheel letting air out.') }) },
          { type: 'chain', title: q('Dùng sức nóng đó', 'Using that heat'), items: [
              { svg: figDiesel, alt: q('Khí nén bốc cháy và can dầu.', 'Squeezed gas burning and a fuel can.'), text: q('Máy **diesel** ép không khí nóng tới mức dầu phun vào **tự bốc cháy**, khỏi cần bugi.', 'A **diesel** engine squeezes air so hot that sprayed fuel **lights by itself**, with no spark plug.') },
              { svg: figPiston, alt: q('Ống nén kín và ngọn lửa.', 'A sealed tube and a flame.'), text: q('**Ống nén lửa** cổ xưa: dập thật nhanh, mồi bông **bén lửa**. Chỉ xem, đừng tự làm.', 'The ancient **fire piston**: one sharp blow and the tinder **catches fire**. Watch it, do not make one.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi khí là khí lí tưởng và bỏ qua cọ xát. Bơm thật có cọ xát, nên nóng thêm một chút.', 'We treat air as an ideal gas and ignore rubbing. A real pump rubs, so it gets a little hotter.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng nào đi vào khí? Có kịp đi ra không?', 'Ask: what energy went into the gas? Did it have time to leave?') },
        keyPoints: [
          { svg: figWork, alt: q('Ép khí là thực hiện công lên khí.', 'Squeezing does work on the gas.'), text: q('Nội năng tăng, khí nóng lên.', 'Internal energy rises and the gas warms.') },
          { svg: figLaw, alt: q('ΔU = A + Q.', 'ΔU = A + Q.'), text: q('Nhiệt đi ra thì Q âm.', 'If heat leaves, Q is negative.') },
          { svg: figFast, alt: q('Nén càng nhanh, khí càng nóng.', 'The faster the squeeze, the hotter.'), text: q('Vì nhiệt chưa kịp thoát.', 'Heat has no time to leave.') }
        ],
        links: [
          { lesson: 'p12-internal', note: q('Con đã biết có hai cách làm đổi nội năng: thực hiện công và truyền nhiệt. Bơm xe là cách thứ nhất, vỏ bơm nguội dần là cách thứ hai.', 'You know two ways to change internal energy: doing work and passing heat. Pumping is the first; the barrel cooling down is the second.') }
        ]
      },
      practice: {
        questions: [
          mc('p12bk-p1', 'find-error',
            q('Bạn nói: “Bơm nóng chỉ vì pit-tông cọ vào ống. Tra dầu cho thật trơn là hết nóng.” Nhầm ở đâu?', 'A friend says, “A pump gets hot just because the piston rubs the tube. Oil it well and it will stay cool.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Khí trong ống có bị ép không?', 'Is the air in the tube being squeezed?')],
              [q('Dầu làm bơm nóng hơn', 'Oil makes it hotter'), q('Trơn hơn thì cọ xát nhiều hay ít đi?', 'Does oil mean more rubbing or less?')],
              [q('Pit-tông không chạm ống', 'The piston never touches'), q('Không chạm thì khí có lọt ra không?', 'Would air not leak past it?')],
              [q('Cọ xát chỉ góp thêm một phần; dù trơn tới đâu, khí bên trong vẫn nhận công khi bị ép nên vẫn nóng', 'Rubbing just adds a share; however smooth the pump, the air inside still receives work when squeezed and still heats up'), q('Muốn thử, cứ đẩy bơm khi không gắn vào lốp: vẫn cọ, mà ấm lên rất ít.', 'Test it by pumping with no tyre attached: it still rubs, yet warms very little.'), true]
            ],
            q('Khi giải thích, hãy hỏi: thứ gì đang nhận năng lượng?', 'When explaining, ask what is receiving the energy.'),
            { svg: figP1, alt: q('Cái bơm và chai dầu.', 'A pump and an oil bottle.') }),
          mc('p12bk-p2', 'what-if',
            q('Giả sử vòi bơm không gắn vào đâu, khí ra vào thoải mái. Con đẩy đúng nhịp như khi bơm lốp. Thân bơm thế nào?', 'Suppose the hose is attached to nothing, so air flows in and out freely. You pump in the same rhythm as with a tyre. What about the barrel?'),
            [
              [q('Nóng hơn hẳn lúc bơm lốp', 'Far hotter than with a tyre'), q('Lúc này tay con thấy nặng hay nhẹ?', 'Does your arm feel it as hard or easy?')],
              [q('Đóng băng ngay trên tay', 'It freezes in your hand'), q('Khí có nở ra thật mạnh không?', 'Is the air expanding hard?')],
              [q('Gần như không nóng lên', 'It hardly warms at all'), q('Khí thoát ra ngay, chẳng bị ép bao nhiêu nên nhận rất ít công.', 'The air escapes at once, is barely squeezed and receives little work.'), true],
              [q('Cái bơm buồn vì không có lốp để nuôi nên bỏ đi du lịch vòng quanh thế giới', 'The pump is so sad to have no tyre to feed that it leaves on a trip round the world'), q('Cái bơm có chân không?', 'Does a pump have legs?')]
            ],
            q('Tay thấy nhẹ tức là con thực hiện ít công.', 'An easy push means you are doing little work.'),
            { svg: figP2, alt: q('Cái bơm với vòi để hở.', 'A pump with an open hose.') }),
          mc('p12bk-p3', 'explain',
            q('Bơm xong, đáy thân bơm và đầu vòi nóng nhất, còn khúc gần tay cầm vẫn mát. Vì sao?', 'After pumping, the bottom of the barrel and the hose end are hottest, while the part near the handle stays cool. Why?'),
            [
              [q('Tay cầm sơn màu khác', 'The handle has other paint'), q('Sơn lại cùng màu thì có khác không?', 'Would the same paint change it?')],
              [q('Khí bị dồn chặt nhất ở phía đáy rồi chui qua vòi, nên nó trao nhiệt cho những chỗ đó nhiều nhất', 'The air is squeezed tightest near the bottom and then leaves by the hose, so it hands most heat to those places'), q('Chỗ nào gặp khí nóng nhiều hơn thì chỗ đó ấm hơn.', 'Whatever meets more hot air gets warmer.'), true],
              [q('Mặt đất truyền nhiệt lên', 'The ground heats it'), q('Đặt bơm lên thảm mát thì sao?', 'What if it stands on a cool mat?')],
              [q('Nhiệt luôn chảy xuống dưới', 'Heat always sinks'), q('Muỗng để trong tô canh nóng thì cán có ấm không?', 'Does a spoon handle warm up in hot soup?')]
            ],
            q('Dấu vết nóng mát cho con biết việc gì đang xảy ra bên trong ống kín.', 'Warm and cool spots tell you what goes on inside a closed tube.'),
            { svg: figP3, alt: q('Cái bơm và đầu vòi.', 'A pump and its hose end.') }),
          {
            id: 'p12bk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tay đẩy pit-tông, thực hiện công 80 J lên khí. Trong lúc đó khí truyền ra vỏ bơm 25 J nhiệt. Nội năng của khí tăng bao nhiêu?', 'A hand pushes the piston and does 80 J of work on the air. Meanwhile the air gives 25 J of heat to the barrel. By how much does its internal energy rise?'),
            figure: { svg: figP4, alt: q('Pit-tông bị ấn xuống.', 'A piston pushed down.') },
            answer: 55, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 105, feedback: q('Nhiệt đi vào khí hay đi ra?', 'Does the heat enter or leave the air?') },
              { value: 80, feedback: q('Con quên phần nhiệt thoát ra.', 'You forgot the heat that leaked out.') }
            ],
            wrongFeedback: q('Phần nào vào, phần nào ra?', 'What goes in and what comes out?'),
            hint: q('Vào 80, ra 25.', 'In 80, out 25.'),
            explain: q('Đẩy chậm hơn thì nhiệt thoát nhiều hơn, nội năng tăng ít hơn nữa.', 'Push more slowly and more heat escapes, so the rise is smaller still.')
          },
          {
            id: 'p12bk-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú bơm: xếp thứ tự, bắt đầu từ lúc kéo cán.', 'One pump stroke, starting with the pull: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Kéo cán lên, khí vào ống', 'Pull up, air enters the barrel') },
              { text: q('Ấn cán, khí bị dồn lại', 'Push down, the air is squashed') },
              { text: q('Khí ép đủ mạnh, van lốp mở', 'Pressure is high enough and the valve opens') },
              { text: q('Khí chui vào lốp', 'Air slips into the tyre') }
            ],
            wrongFeedback: q('Van chỉ mở khi khí trong bơm ép mạnh hơn khí trong lốp.', 'The valve opens when the pump air pushes harder than the tyre air.'),
            hint: q('Kéo, ấn, mở, chui.', 'Pull, push, open, in.'),
            explain: q('Vì vậy mấy cú cuối nặng tay: phải ép thật mạnh thì van mới chịu mở.', 'That is why the last strokes are heavy: you must squeeze hard before the valve opens.')
          },
          mc('p12bk-p6', 'compute',
            q('Khí trong bơm ở 300 K bị ép thật nhanh. Thể tích còn một nửa, áp suất tăng gấp 2,6 lần. Lúc đó khí ở nhiệt độ nào?', 'Air in a pump at 300 K is squeezed very fast. Its volume halves and its pressure rises 2.6 times. What is its temperature then?'),
            [
              [q('390 K', '390 K'), q('Nhân với 2,6 rồi chia đôi.', 'Multiply by 2.6, then halve.'), true],
              [q('780 K', '780 K'), q('Con quên thể tích đã giảm.', 'You forgot the volume shrank.')],
              [q('150 K', '150 K'), q('Con quên áp suất đã tăng.', 'You forgot the pressure rose.')],
              [q('115 K', '115 K'), q('Áp suất tăng thì nhân hay chia?', 'Pressure rose: multiply or divide?')]
            ],
            q('Khí nóng vậy nhưng rất ít, nên vỏ kim loại phải qua nhiều cú mới nóng theo.', 'The air is that hot but there is little of it, so the metal needs many strokes to heat up.'),
            { svg: figP6, alt: q('Hai ống khí, trước và sau khi ép.', 'Two tubes, before and after squeezing.') })
        ]
      },
      apply: {
        intro: q('Đầu vòi nóng rát, bồn nước bị rỉ, và trò đùa với vòi khí nén.', 'A burning hose end, a leaking tank and a joke with an air hose.'),
        questions: [
          mc('p12bk-a1', 'real-world',
            q('Con vừa bơm xong bốn bánh xe, đầu vòi nóng rát. Em út bò tới, chìa tay định nắm lấy. Con làm gì trước?', 'You have just pumped four tyres and the hose end is burning hot. Your baby sibling crawls up and reaches for it. What do you do first?'),
            [
              [q('Chặn tay em, dời bơm lên chỗ em không với tới', 'Stop the hand and move the pump out of reach'), q('Kim loại nóng nhìn y như kim loại nguội, em không biết được.', 'Hot metal looks just like cold metal, so a baby cannot tell.'), true],
              [q('Để em chạm thử cho biết', 'Let the baby find out'), q('Da em bé mỏng hơn da con đó.', 'Baby skin is thinner than yours.')],
              [q('Thổi phù phù vào vòi', 'Blow on the hose end'), q('Thổi vài hơi có nguội kịp không?', 'Will a few puffs cool it in time?')],
              [q('Dán lên bơm tờ giấy “Coi chừng nóng” rồi đứng chờ em út học xong lớp một để đọc', 'Stick on a “Careful, hot” sign and wait until the baby has finished first grade and can read it'), q('Em út có biết chữ chưa?', 'Can the baby read yet?')]
            ],
            q('Lỡ bị phỏng: xả nước mát đang chảy 20 phút, đừng bôi kem đánh răng. Phồng rộp thì đi khám.', 'If burned: cool running water for 20 minutes, no toothpaste. See a doctor if it blisters.'),
            { svg: figA1, alt: q('Cái bơm và em bé chìa tay.', 'A pump and a baby reaching out.') }),
          mc('p12bk-a2', 'connect',
            q('Bồn nước có vòi chảy vào ở trên, và một lỗ rỉ nhỏ ở dưới. Mực nước vẫn dâng. Giống điều gì trong bài?', 'A water tank has a tap running in at the top and a small leak at the bottom. The level still rises. What in the lesson is this like?'),
            [
              [q('Van lốp chỉ mở một chiều', 'The one-way tyre valve'), q('Bồn này có mấy đường nước?', 'How many flows does the tank have?')],
              [q('Dầu làm pit-tông trơn hơn', 'Oil easing the piston'), q('Có thứ gì cọ xát ở đây không?', 'Is anything rubbing here?')],
              [q('Luồng khí xì ra thấy mát', 'The cool jet of air'), q('Nước trong bồn có mát đi không?', 'Does the water get cooler?')],
              [q('Tay ép đưa năng lượng vào nhiều hơn phần rò qua vỏ, nên khí vẫn giàu năng lượng lên', 'The pushing hand feeds in more energy than leaks out through the wall, so the air still grows richer in energy'), q('Chỉ cần so phần vào với phần ra.', 'Just compare what comes in with what goes out.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước là chất nằm trong bồn, còn công và nhiệt chỉ là hai cách trao năng lượng, không nằm sẵn trong khí.', 'The picture breaks at one point: water is stuff inside the tank, while work and heat are two ways of passing energy, not things stored in the gas.'),
            { svg: figA2, alt: q('Bồn nước có vòi vào và lỗ rỉ.', 'A tank with an inlet and a leak.') }),
          {
            id: 'p12bk-a3', type: 'open', kind: 'explain',
            prompt: q('Ở tiệm sửa xe có máy nén khí. Mấy anh chị lớn cười, rủ chĩa vòi khí vào người em họ của con “cho nhột chơi”. Con nói gì, làm gì?', 'A bike shop has an air compressor. Some older kids laugh and want to point the air hose at your little cousin “just to tickle”. What do you say and do?'),
            figure: { svg: figA3, alt: q('Máy nén khí với vòi đang xì.', 'An air compressor with a hissing hose.') },
            points: [
              q('Kéo em ra xa, nói dừng ngay.', 'Pull your cousin away and say stop.'),
              q('Khí nén có thể làm rách màng nhĩ, vỡ ruột.', 'Compressed air can burst eardrums and bowels.'),
              q('Gọi người lớn ở tiệm tới khoá máy.', 'Call an adult in the shop to shut it off.')
            ],
            model: q('Con kéo em ra sau lưng: “Dừng lại! Cái này không nhột đâu. Khí nén mạnh lắm, chui vào người là vỡ ruột, đã có người chết vì giỡn vậy rồi.” Rồi con gọi: “Chú ơi, khoá máy giùm con!” Bị chê nhát cũng được, em con còn nguyên là được.', 'I pull my cousin behind me: “Stop! This is no tickle. That air is so strong it can burst your insides, and people have died from this joke.” Then I shout, “Please turn the machine off!” They can call me a chicken. My cousin is in one piece.'),
            explain: q('Lỡ bị xịt mà đau bụng, chướng bụng, khó thở hay đau tai: gọi 115 hoặc đi cấp cứu ngay, kể rõ là bị khí nén.', 'If someone was hit and has belly pain, swelling, trouble breathing or ear pain: call 115 or go to emergency at once, and say it was compressed air.')
          }
        ],
        mission: q('Tìm số áp suất in trên thành lốp xe nhà con. Hỏi người lớn: lốp trước và lốp sau có bơm giống nhau không?', 'Find the pressure printed on the tyre wall of a bike at home. Ask an adult: are front and back pumped the same?')
      },
      review: {
        cards: [
          { id: 'p12bk-r1', front: q('Vì sao cái bơm nóng lên?', 'Why does the pump get hot?'), back: q('Tay thực hiện công lên khí.', 'Your hand does work on the air.') },
          { id: 'p12bk-r2', front: q('ΔU = A + Q nói gì?', 'What does ΔU = A + Q say?'), back: q('Nội năng đổi do công và nhiệt.', 'Internal energy changes by work and heat.') },
          { id: 'p12bk-r3', front: q('Vì sao nén nhanh thì nóng hơn nén chậm?', 'Why is a fast squeeze hotter?'), back: q('Nhiệt chưa kịp thoát ra.', 'Heat has no time to escape.') },
          { id: 'p12bk-r4', front: q('Khí tự nở ra thì sao?', 'What if a gas expands by itself?'), back: q('Nó thực hiện công và nguội đi.', 'It does work and cools.') },
          { id: 'p12bk-r5', front: q('Có được chĩa vòi khí nén vào người không?', 'May you point an air hose at someone?'), back: q('Không bao giờ. Có thể chết người.', 'Never. It can kill.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
