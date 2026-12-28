/* Lesson: p10-drone — Drone bốn cánh: lực và phản lực, lực nâng cân trọng lượng, hai cặp cánh ngược chiều (Vật lí 10, định luật III Newton, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-drone/rotor-lab'].model, D = M.draw;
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
  function quad(x, y, s) { return path('M' + (x - 32) + ',' + y + ' H' + (x + 32), INK, 6) + rect(x - 13, y - 7, 26, 18, GY, 5) + path('M' + (x - 32) + ',' + y + ' V' + (y - 9) + ' M' + (x + 32) + ',' + y + ' V' + (y - 9), INK, 4) + path('M' + (x - 46) + ',' + (y - 12) + ' H' + (x - 18) + ' M' + (x + 18) + ',' + (y - 12) + ' H' + (x + 46), BL, 5) + (s || ''); }
  function up(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y - h) + ' M' + (x - 6) + ',' + (y - h + 8) + ' L' + x + ',' + (y - h) + ' L' + (x + 6) + ',' + (y - h + 8), c, 4); }
  function down(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y + h) + ' M' + (x - 6) + ',' + (y + h - 8) + ' L' + x + ',' + (y + h) + ' L' + (x + 6) + ',' + (y + h - 8), c, 4); }
  function top4(a, b) { return path('M78,36 L130,88 M130,36 L78,88', INK, 6) + rect(92, 50, 24, 24, GY, 4) + ball(78, 36, 13, a) + ball(130, 36, 13, b) + ball(78, 88, 13, b) + ball(130, 88, 13, a); }
  var figHook = q2(quad(104, 62));

  /* learning part 1 */
  var figPush = mid(quad(104, 52) + down(72, 60, 30, SB) + down(136, 60, 30, SB) + up(104, 38, 18, RD));
  var figHover = mid(quad(104, 62) + up(104, 48, 28, RD) + down(104, 76, 28, GN));
  var figMore = mid(quad(104, 74) + up(72, 56, 34, RD) + up(136, 56, 34, RD));

  /* learning part 2 */
  var figTwist = mid(ball(104, 62, 15, GY) + path('M104,34 Q132,36 132,62 M125,55 L132,64 L139,55', BL, 5) + path('M76,62 Q76,88 104,90 M96,83 L105,90 L96,97', RD, 5));
  var figPairs = mid(top4(BL, RD));
  var figLean = mid(path('M74,46 L134,74', INK, 6) + path('M62,32 L88,44 M122,60 L148,72', BL, 5) + '<path d="M96,48 L118,58 L112,72 L90,62 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M108,92 H146 M138,85 L147,92 L138,99', RD, 5));

  /* learning part 3 */
  var figSense = mid(rect(82, 40, 44, 44, GN, 4) + rect(94, 52, 20, 20, DG, 2) + path('M72,50 H82 M72,62 H82 M72,74 H82 M126,50 H136 M126,62 H136 M126,74 H136 M92,30 V40 M104,30 V40 M116,30 V40', INK, 3));
  var figHeli = mid('<path d="M66,66 Q68,46 90,46 Q110,46 112,60 L148,58 V66 L112,74 Q104,84 86,84 Q66,84 66,66 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M90,46 V34 M56,34 H124', INK, 4) + path('M148,48 V76', BL, 5));

  /* questions */
  var figC1 = q2(quad(104, 72) + path('M104,46 V22 M97,30 L104,21 L111,30', DG, 4));
  var figC2 = q2(rect(92, 50, 24, 24, GY, 4) + path('M78,36 L130,88 M130,36 L78,88', INK, 5) + path('M104,20 Q66,20 64,58 M57,50 L64,60 L71,50', OR, 5));
  var figP1 = q2(ball(104, 78, 26, GY) + ball(96, 72, 4, DG) + ball(114, 84, 5, DG) + path('M84,34 H124 M74,26 H94 M114,26 H134', INK, 4));
  var figP2 = q2(path('M78,36 L130,88 M130,36 L78,88', INK, 5) + ball(78, 36, 13, BL) + ball(130, 36, 13, BL) + ball(78, 88, 13, BL) + ball(130, 88, 13, WH) + path('M122,80 L138,96 M138,80 L122,96', RD, 4));
  var figP3 = q2(quad(104, 40) + rect(84, 72, 40, 22, WH, 3) + rect(124, 78, 5, 10, INK, 1) + rect(87, 75, 10, 16, RD, 1, RD, 1));
  var figP4 = q2(quad(104, 66) + path('M56,98 H152', DG, 4));
  var figP5 = ABC;
  var figP6 = q2(rect(66, 42, 70, 40, WH, 4) + rect(136, 54, 9, 16, INK, 2) + rect(71, 47, 38, 30, GN, 2));
  var figA1 = q2(path('M56,34 H152 M56,46 H152', INK, 3) + quad(104, 60) + path('M104,78 V104', DG, 7));
  var figA2 = q2(rect(82, 62, 44, 10, BL, 3) + path('M104,72 V92 M84,100 L104,90 L124,100', INK, 5) + ball(104, 32, 11, SK) + rect(94, 44, 20, 18, OR, 3));
  var figA3 = q2(quad(104, 40) + '<path d="M80,78 L104,60 L128,78 V104 H80 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + rect(96, 84, 16, 12, SB, 1));
  var figSummary = figHover;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-drone',
    version: 1,
    minutes: 45,
    summary: q('Cánh drone đẩy không khí xuống, không khí đẩy lại lên. Hai cánh quay thuận, hai cánh quay ngược để thân khỏi xoay. Đổi tốc độ từng cánh là lái được.', 'A drone’s rotors push air down and air pushes back up. Two spin one way and two the other, so the body does not turn. Changing their speeds steers it.'),
    terms: [q('lực nâng', 'lift'), q('phản lực', 'reaction force'), q('hợp lực', 'net force'), q('cánh quạt', 'rotor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HIỂU MỌI THỨ', verified: '2026-12-27', title: q('Vì sao drone có đúng bốn cánh quạt?', 'Why does a drone have exactly four rotors? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AoZfPbC9BzI' },
      { kind: 'video', lang: 'en', source: 'Applied Pi', verified: '2026-12-27', title: q('Drone bay và lượn như thế nào (tiếng Anh)', 'How drones fly and maneuver'), url: 'https://www.youtube.com/watch?v=J4RkNxjpKy0' }
    ],
    steps: {
      hook: {
        scenario: q('Đám cưới chị Hai, có chú thợ quay phim thả drone. Nó đứng im phăng phắc trên đầu mọi người, rồi lướt sang trái, xoay mặt lại, lùi ra. Nam ngó kĩ: không đuôi, không bánh lái, cánh cũng không bẻ qua lại. Có đúng bốn cái chong chóng.', 'At a big sister’s wedding the photographer sends up a drone. It hangs perfectly still above everyone, slides left, turns its face, backs away. Nam looks closely: no tail, no rudder, and the blades do not tilt. There are just four little propellers.'),
        prompt: q('Không có bánh lái, nó rẽ bằng cách nào?', 'With no rudder, how does it steer?'),
        figure: { svg: figHook, alt: q('Chiếc drone có cánh xanh.', 'A drone with blue rotors.') },
        options: [
          { text: q('Nó phụt khí ra hai bên', 'It squirts air out sideways') },
          { text: q('Gió thổi thì nó đi theo', 'It goes where the wind blows') },
          { text: q('Mỗi cánh quay nhanh chậm khác nhau', 'Each rotor spins at its own speed') }
        ],
        answer: 2,
        reveal: q('Mỗi cánh quay nhanh chậm khác nhau. Bốn cánh, bốn motor, mỗi motor một tốc độ. Muốn sang trái thì cánh bên phải quay nhanh hơn, thân nghiêng đi, lực đẩy cũng nghiêng theo. Máy tính nhỏ trong bụng nó lo việc chia tốc độ.', 'Each rotor spins at its own speed. There are four rotors and four motors, each with its own pace. To go left, the right ones speed up, the body leans and the push leans with it. A small computer in its belly shares out the speeds.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-drone/rotor-lab',
        tasks: [
          { id: 'p10dn-t1', auto: true, text: q('Mở Bay lâu hay mau hết pin. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Longer or shorter. Get 4 cases right on the first guess.') },
          { id: 'p10dn-t2', auto: true, text: q('Mở Lái cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fly it safely. Get 4 cases right on the first guess.') },
          { id: 'p10dn-t3', auto: false, text: q('Bật quạt máy, đứng ra phía sau rồi ra phía trước. Bên nào có gió mạnh? Không khí bị đẩy về phía nào? Rồi đánh dấu.', 'Turn on a fan and stand behind it, then in front. Which side is windy? Which way is the air pushed? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đứng được trên không', 'Standing on air'), items: [
              { svg: figPush, alt: q('Mũi tên xanh đi xuống, mũi tên đỏ đi lên.', 'Blue arrows down and a red arrow up.'), text: q('Cánh **đẩy không khí xuống**. Theo **định luật III Newton**, không khí **đẩy lại cánh lên**.', 'The rotors **push air down**. By **Newton’s third law**, the air **pushes the rotors up**.') },
              { svg: figHover, alt: q('Mũi tên đỏ lên và xanh lá xuống dài bằng nhau.', 'A red arrow up and a green arrow down, equally long.'), text: q('Khi **lực nâng bằng trọng lượng**, hợp lực bằng không. Drone **đứng yên** được trên không.', 'When **lift equals weight**, the net force is zero. The drone can **hang still** in the air.') },
              { svg: figMore, alt: q('Hai mũi tên đỏ dài đi lên.', 'Two long red arrows pointing up.'), text: q('Bốn cánh cùng **quay nhanh hơn** thì drone **bắt đầu lên**. Cùng **chậm lại** thì nó bắt đầu xuống.', 'All four **spin faster** and it **starts to rise**. All **slow down** and it starts to sink.') }
          ] },
          { type: 'check', question: mc('p10dn-c1', 'predict',
            q('Drone đang đi thẳng lên với tốc độ đều, không nhanh dần. Bỏ qua sức cản không khí. Lực nâng so với trọng lượng thế nào?', 'A drone is moving straight up at a steady speed, not speeding up. Ignore air resistance. How does its lift compare with its weight?'),
            [
              [q('Lớn hơn', 'Greater'), q('Lớn hơn thì tốc độ có giữ nguyên được không?', 'If it were greater, could the speed stay the same?')],
              [q('Vừa đúng ngang nhau', 'Exactly level'), q('Tốc độ không đổi thì hợp lực bằng không.', 'Steady speed means zero net force.'), true],
              [q('Nhỏ hơn', 'Smaller'), q('Nhỏ hơn thì drone sẽ chậm lại hay nhanh lên?', 'Would it slow down or speed up?')],
              [q('Hai lực thay phiên nhau, lực này làm buổi sáng, lực kia trực ca chiều và Chủ nhật thì nghỉ', 'The two take turns, with lift on mornings, weight on afternoons and both of them off on Sundays'), q('Lực có chia ca làm việc không?', 'Do forces work shifts?')]
            ],
            q('Chỉ lúc bắt đầu vọt lên, lực nâng mới phải lớn hơn.', 'Lift must be greater just at the moment it starts to rise.'),
            { svg: figC1, alt: q('Drone và mũi tên đi lên.', 'A drone and an arrow going up.') }) },
          { type: 'chain', title: q('Không đuôi mà không xoay', 'No tail, no spinning'), items: [
              { svg: figTwist, alt: q('Mũi tên xanh và đỏ xoay ngược chiều.', 'Blue and red arrows turning opposite ways.'), text: q('Motor vặn cánh **theo chiều kim đồng hồ** thì thân drone bị vặn **ngược lại**.', 'When a motor twists a rotor **clockwise**, the body is twisted **the other way**.') },
              { svg: figPairs, alt: q('Bốn cánh, hai xanh hai đỏ chéo nhau.', 'Four rotors, two blue and two red on the diagonals.'), text: q('Vì vậy có **hai cánh quay thuận**, **hai cánh quay ngược**. Các cú vặn **triệt tiêu** nhau.', 'So **two rotors go clockwise** and **two go anticlockwise**. The twists **cancel out**.') },
              { svg: figLean, alt: q('Drone nghiêng, mũi tên đỏ chỉ sang phải.', 'A leaning drone and a red arrow pointing right.'), text: q('Muốn **đi tới**, hai cánh sau quay **nhanh hơn**. Thân **nghiêng**, lực có thêm phần đẩy tới.', 'To **go ahead**, the back two spin **faster**. The body **leans**, and part of the force points ahead.') }
          ] },
          { type: 'check', question: mc('p10dn-c2', 'explain',
            q('Drone đứng nguyên một chỗ trên không, rồi từ từ xoay mặt sang trái, không lên cũng không xuống. Người lái đã làm gì với bốn cánh?', 'A drone stays at one spot in the air and slowly turns to face left, neither rising nor sinking. What did the pilot do with the four rotors?'),
            [
              [q('Tắt hẳn một cánh', 'Stop one rotor'), q('Mất một góc lực nâng thì thân có thăng bằng không?', 'Would it balance with one corner unsupported?')],
              [q('Bẻ cánh sang trái', 'Bend them to the left'), q('Cánh drone có bẻ qua lại được không?', 'Can these rotors be tilted?')],
              [q('Cặp nhanh, cặp chậm', 'One pair fast, one slow'), q('Tổng lực nâng giữ nguyên, còn hai chiều xoắn hết cân nhau.', 'Total lift stays, but the twists no longer balance.'), true],
              [q('Thì thầm vào tai drone rằng bên trái có tiệm kem đang giảm giá, thế là nó tự quay qua', 'Whispered into its ear that the ice cream shop on the left has a sale, so it turned by itself'), q('Drone có tai không?', 'Has a drone got ears?')]
            ],
            q('Hai cánh chéo nhau thuộc cùng một cặp, quay cùng chiều.', 'Rotors at opposite corners form a pair and spin the same way.'),
            { svg: figC2, alt: q('Drone nhìn từ trên và mũi tên xoay trái.', 'A drone from above with an arrow turning left.') }) },
          { type: 'chain', title: q('Ai giữ cho nó đứng?', 'Who keeps it steady?'), items: [
              { svg: figSense, alt: q('Con chip xanh có nhiều chân.', 'A green chip with many legs.'), text: q('**Cảm biến** đo độ nghiêng. **Máy tính** sửa tốc độ bốn motor **rất nhiều lần mỗi giây**.', '**Sensors** measure the tilt. A **computer** corrects the four motors **many times each second**.') },
              { svg: figHeli, alt: q('Trực thăng cam có cánh nhỏ ở đuôi.', 'An orange helicopter with a small tail rotor.'), text: q('**Trực thăng** thường có **một cánh lớn**, nên cần thêm **cánh đuôi** để thân khỏi xoay tròn.', 'A **helicopter** usually has **one big rotor**, so it needs a **tail rotor** to stop its body spinning.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta bỏ qua gió và sức cản. Ngoài trời, drone phải nghiêng liên tục mới đứng yên được.', 'We ignore wind and drag. Outdoors a drone has to keep leaning just to stay put.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó đang đẩy cái gì, và cái đó đẩy lại nó về phía nào?', 'Ask: what is it pushing, and which way does that push it back?') },
        keyPoints: [
          { svg: figPush, alt: q('Đẩy khí xuống thì được đẩy lên.', 'Push air down, get pushed up.'), text: q('Lực và phản lực.', 'Action and reaction.') },
          { svg: figPairs, alt: q('Hai cặp cánh quay ngược chiều nhau.', 'Two pairs spin opposite ways.'), text: q('Để thân khỏi xoay.', 'So the body does not turn.') },
          { svg: figLean, alt: q('Đổi tốc độ cánh là lái drone.', 'Rotor speeds steer the drone.'), text: q('Nghiêng bên nào đi bên đó.', 'It goes the way it leans.') }
        ],
        links: [
          { lesson: 'p10-action-reaction', note: q('Con đã biết lực và phản lực luôn đi thành cặp, đặt lên hai vật. Ở đây hai vật là cánh quạt và không khí.', 'You know action and reaction come as a pair on two objects. Here the two are the rotor and the air.') }
        ]
      },
      practice: {
        questions: [
          mc('p10dn-p1', 'find-error',
            q('Bạn nói: “Mặt Trăng hút yếu hơn, vậy drone lên đó bay còn khoẻ hơn.” Nhầm ở đâu?', 'A friend says, “The Moon pulls less, so a drone would fly even better there.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trên Mặt Trăng, cánh quạt quạt vào cái gì?', 'On the Moon, what do the blades push on?')],
              [q('Mặt Trăng hút mạnh hơn', 'The Moon pulls harder'), q('Phi hành gia trên đó nhảy cao hay thấp?', 'Do astronauts jump higher or lower there?')],
              [q('Trên đó lạnh quá', 'It is too cold there'), q('Nếu sưởi ấm drone thì nó bay được không?', 'If you warmed it, would it fly?')],
              [q('Nhẹ hơn thật, nhưng ở đó gần như không có không khí, cánh quay mấy cũng chẳng có gì để tì vào', 'Lighter, yes, but there is almost no air, so however fast the blades spin there is nothing to lean on'), q('Trên Sao Hoả có khí loãng, nên trực thăng Ingenuity bay được.', 'Mars has thin air, so the Ingenuity helicopter could fly.'), true]
            ],
            q('Ở Mặt Trăng người ta phải dùng tên lửa: nó tự mang theo khí để phụt ra.', 'On the Moon you need rockets, which carry their own gas to throw out.'),
            { svg: figP1, alt: q('Drone phía trên Mặt Trăng.', 'A drone above the Moon.') }),
          mc('p10dn-p2', 'what-if',
            q('Giả sử đang bay thì một trong bốn motor chết hẳn, và máy tính trên drone không biết cách xử lý. Chuyện gì xảy ra?', 'Suppose one of the four motors dies in mid-air and the on-board computer has no plan for it. What happens?'),
            [
              [q('Bay chậm hơn chút', 'Flies a little slower'), q('Góc đó còn gì đỡ lên không?', 'Is anything holding up that corner?')],
              [q('Đứng yên chờ sửa', 'Waits for repair'), q('Lực còn cân bằng không mà đứng yên?', 'Are the forces still balanced?')],
              [q('Nghiêng rồi lộn nhào', 'Tips and tumbles'), q('Một góc hết lực nâng, ba góc kia vẫn đẩy.', 'One corner loses lift while three still push.'), true],
              [q('Ba motor kia họp khẩn, bầu ra trưởng nhóm rồi viết thư chia buồn gửi về cho nhà máy', 'The other three hold an emergency meeting, elect a leader and write a letter of sympathy to the factory'), q('Motor có biết viết thư không?', 'Can motors write letters?')]
            ],
            q('Drone sáu hay tám cánh chịu được chuyện hỏng một motor tốt hơn, nên hay được dùng chở máy quay đắt tiền.', 'Drones with six or eight rotors cope better with a dead motor, so they often carry costly cameras.'),
            { svg: figP2, alt: q('Drone có một cánh bị hỏng.', 'A drone with one dead rotor.') }),
          mc('p10dn-p3', 'explain',
            q('Drone chỉ đứng yên trên không, chẳng đi đâu, vậy mà pin vẫn tụt nhanh. Vì sao?', 'A drone just hangs in the air going nowhere, and still the battery drains fast. Why?'),
            [
              [q('Pin bị gió thổi bay', 'Wind blows charge away'), q('Gió có lấy được điện trong pin không?', 'Can wind take charge from a battery?')],
              [q('Lúc nào cũng phải lấy không khí mới đang đứng yên rồi hất nó xuống, tốn năng lượng không ngừng', 'It must keep taking fresh, still air and flinging it downwards, which costs energy without a break'), q('Cái bàn đỡ quyển sách thì không tốn gì, còn drone thì có.', 'A table holds a book for free; a drone cannot.'), true],
              [q('Đèn trên drone tốn điện nhất', 'Its lights use most'), q('Đèn nhỏ xíu so với bốn motor thì sao?', 'How do tiny lights compare with four motors?')],
              [q('Đứng yên thì lạnh pin', 'Standing still cools it'), q('Bay nhanh trong gió thì có ấm hơn không?', 'Is it warmer when racing through the wind?')]
            ],
            q('Chim ruồi cũng vậy: đứng yên trước bông hoa mà phải ăn suốt ngày.', 'Hummingbirds are the same: hovering at a flower means feeding all day.'),
            { svg: figP3, alt: q('Drone và cục pin gần cạn.', 'A drone and a nearly flat battery.') }),
          {
            id: 'p10dn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Drone nặng 1,2 kg vọt thẳng lên với gia tốc 2 m/s². Lấy g = 10 m/s², bỏ qua sức cản. Mỗi cánh trong bốn cánh phải đẩy bao nhiêu niutơn?', 'A 1.2 kg drone shoots straight up with an acceleration of 2 m/s². Take g = 10 m/s² and ignore drag. How many newtons must each of its four rotors give?'),
            figure: { svg: figP4, alt: q('Drone sắp vọt lên.', 'A drone about to shoot up.') },
            answer: 3.6, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 3, feedback: q('Đó là lúc đứng yên. Đang nhanh dần thì cần thêm gì?', 'That is for hovering. What more is needed to speed up?') },
              { value: 14.4, feedback: q('Đó là tổng của cả bốn cánh.', 'That is all four rotors together.') }
            ],
            wrongFeedback: q('Hợp lực F − P bằng gì?', 'What does the net force F − P equal?'),
            hint: q('F = m(g + a). Xong chia đều cho số cánh.', 'F = m(g + a). Then share it among the rotors.'),
            explain: q('Muốn đứng yên thì mỗi cánh chỉ cần đẩy ít hơn vậy một chút.', 'To hover, each rotor needs slightly less than that.')
          },
          {
            id: 'p10dn-p5', type: 'order', kind: 'predict',
            prompt: q('Drone đang đứng yên bắt đầu bay tới: xếp thứ tự.', 'A hovering drone starts to move ahead: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hai cánh phía sau quay nhanh lên', 'The two back rotors spin faster') },
              { text: q('Phía sau được nâng nhiều hơn', 'The back is lifted more') },
              { text: q('Thân chúi mũi xuống', 'The body tips nose down') },
              { text: q('Lực có phần đẩy tới, drone đi', 'Part of the force points ahead and it goes') }
            ],
            wrongFeedback: q('Người lái chỉnh được cái gì trước tiên?', 'What can the pilot change first?'),
            hint: q('Quay, nâng, chúi, đi.', 'Spin, lift, tip, go.'),
            explain: q('Muốn dừng thì làm ngược lại: ngửa mũi lên.', 'To stop, do the reverse: tip the nose up.')
          },
          mc('p10dn-p6', 'compute',
            q('Viên pin chứa 60 Wh. Lúc đứng yên trên không, drone dùng công suất 150 W. Pin đầy thì đứng được bao lâu?', 'A battery holds 60 Wh. While hovering, the drone uses 150 W. How long can it hover on a full battery?'),
            [
              [q('24 phút', '24 minutes'), q('Tính ra giờ trước, rồi nhân với số phút trong một giờ.', 'Get hours first, then multiply by the minutes in an hour.'), true],
              [q('40 phút', '40 minutes'), q('0,4 giờ có phải là bốn mươi phút không?', 'Is 0.4 hours the same as forty minutes?')],
              [q('90 phút', '90 minutes'), q('Hai số này trừ nhau được không? Xem đơn vị.', 'Can you subtract these two? Look at the units.')],
              [q('150 phút', '150 minutes'), q('Con chia ngược rồi.', 'You divided the wrong way round.')]
            ],
            q('Người lái giỏi hạ cánh khi pin còn chừng một phần tư, đề phòng gió ngược.', 'Good pilots land with about a quarter left, in case of a headwind.'),
            { svg: figP6, alt: q('Viên pin màu xanh.', 'A green battery.') })
        ]
      },
      apply: {
        intro: q('Drone mắc dây điện, chiếc ghế xoay, và trò quay lén.', 'A drone on a power line, a swivel chair and some secret filming.'),
        questions: [
          mc('p10dn-a1', 'real-world',
            q('Drone của Nam mắc trên dây điện ngoài đường. Nam kiếm được cây sào nhôm dài. Nam nên làm gì?', 'Nam’s drone is caught on a power line in the street. Nam has found a long aluminium pole. What should Nam do?'),
            [
              [q('Đứng xa ra, đừng đụng gì, nhờ người lớn gọi điện lực', 'Stay well back, touch nothing and have an adult ring the power company'), q('Nhôm dẫn điện. Lại gần dây cao áp cũng đã nguy hiểm.', 'Aluminium conducts. Just getting near a high-voltage line is dangerous.'), true],
              [q('Chọc thật nhanh rồi buông', 'Poke fast and let go'), q('Điện chạy nhanh hơn hay tay mình nhanh hơn?', 'Which is faster, electricity or your hand?')],
              [q('Leo cột lên lấy', 'Climb the pole'), q('Trên cột có gì ngay cạnh dây?', 'What is right beside the wires up there?')],
              [q('Mở nhạc thật vui cho drone nhảy, nhảy một hồi nó tự tuột xuống rồi về nhà ăn cơm', 'Play a lively tune so that it dances itself loose, slides down and comes home in time for dinner'), q('Drone hết pin có nhảy được không?', 'Can a drone with no power dance?')]
            ],
            q('Drone mua lại được. Dây điện đứt rơi xuống đất thì cả khu phải tránh xa.', 'A drone can be replaced. If a wire falls to the ground, everyone must keep far away.'),
            { svg: figA1, alt: q('Drone mắc trên dây điện.', 'A drone caught on wires.') }),
          mc('p10dn-a2', 'connect',
            q('Lan ngồi ghế xoay, chân hổng khỏi đất, cầm bánh xe đạp nằm ngang rồi quay mạnh nó sang phải. Cái ghế từ từ xoay sang trái. Giống điều gì trong bài?', 'Lan sits on a swivel chair, feet off the floor, holds a bicycle wheel flat and spins it hard to the right. The chair slowly turns left. What in the lesson is this like?'),
            [
              [q('Không khí đẩy cánh lên', 'Air pushing blades up'), q('Lan có bay lên khỏi ghế không?', 'Did Lan rise off the chair?')],
              [q('Trọng lượng kéo xuống', 'Weight pulling down'), q('Cái ghế có rơi không?', 'Did the chair fall?')],
              [q('Thân nghiêng để đi tới', 'Leaning to move on'), q('Ghế có chạy tới trước không?', 'Did the chair roll ahead?')],
              [q('Bắt một vật xoay theo chiều này thì phần còn lại nhận một cú vặn theo chiều kia', 'Make something turn one way and whatever is left gets a twist the other way'), q('Vì vậy drone cần đủ hai loại cánh.', 'That is why a drone needs both kinds of rotor.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: Lan chỉ có một bánh xe nên bị xoay, còn drone có đủ cặp nên đứng yên.', 'The picture breaks at one point: Lan has a single wheel and turns, while a drone has matching pairs and stays still.'),
            { svg: figA2, alt: q('Người ngồi trên ghế xoay.', 'A person on a swivel chair.') }),
          {
            id: 'p10dn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mới có drone gắn máy quay. Bạn cho nó bay sát cửa sổ nhà hàng xóm để quay lén cho vui. Con nói gì?', 'Your friend has a new camera drone and flies it up to a neighbour’s window to film in secret for fun. What do you say?'),
            figure: { svg: figA3, alt: q('Drone bay gần cửa sổ.', 'A drone near a window.') },
            points: [
              q('Quay lén là xâm phạm chỗ riêng của người ta.', 'Secret filming invades someone’s privacy.'),
              q('Bay sát nhà dễ rớt trúng người, cánh cắt đau.', 'Close to houses it may fall on someone and cut them.'),
              q('Xoá đoạn đã quay, ra bãi trống bay.', 'Delete the clip and go and fly in an open field.')
            ],
            model: q('Con nói: “Cho nó về đi. Ai thò máy quay vô phòng mày thì mày chịu không? Với lại rớt trúng em bé nhà người ta là to chuyện đó. Xoá đoạn kia đi. Chiều nay rủ ba mày ra bãi cỏ, tụi mình tập bay vòng số tám.”', 'I say, “Bring it back. How would you like a camera at your window? And if it drops on their baby we are in real trouble. Delete that clip. This afternoon let us ask your dad to take us to the field and practise figures of eight.”'),
            explain: q('Nếu bạn không chịu dừng, nói cho người lớn biết.', 'If they will not stop, tell an adult.')
          }
        ],
        mission: q('Gấp một cái chong chóng giấy thả từ trên cao. Nó xoay chiều nào? Bẻ cánh ngược lại rồi thả tiếp, chiều xoay có đổi không?', 'Fold a paper spinner and drop it from a height. Which way does it turn? Fold the blades the other way and drop it again. Does it change?')
      },
      review: {
        cards: [
          { id: 'p10dn-r1', front: q('Vì sao drone bay lên được?', 'Why can a drone rise?'), back: q('Cánh đẩy khí xuống, khí đẩy lại lên.', 'Rotors push air down; air pushes back up.') },
          { id: 'p10dn-r2', front: q('Drone đứng yên thì lực thế nào?', 'What about the forces in a hover?'), back: q('Lực nâng bằng trọng lượng.', 'Lift equals weight.') },
          { id: 'p10dn-r3', front: q('Vì sao có hai cánh thuận, hai cánh ngược?', 'Why two each way?'), back: q('Để các cú vặn triệt tiêu.', 'So that the twists cancel.') },
          { id: 'p10dn-r4', front: q('Drone đi tới bằng cách nào?', 'How does it move ahead?'), back: q('Cánh sau nhanh hơn, thân nghiêng.', 'Back rotors speed up and it leans.') },
          { id: 'p10dn-r5', front: q('Drone mắc dây điện thì làm gì?', 'A drone on a power line?'), back: q('Tránh xa, nhờ người lớn gọi điện lực.', 'Keep away; an adult rings the power company.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
