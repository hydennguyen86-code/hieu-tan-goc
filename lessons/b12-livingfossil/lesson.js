/* Lesson: b12-livingfossil — Cá vây tay: hoá thạch hiếm, mất dấu 66 triệu năm, dáng ít đổi nhưng DNA vẫn đổi (Sinh học 12, bằng chứng tiến hoá, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-livingfossil/fossil-lab'].model, D = M.draw;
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
  function coel(x, y, c) { return '<path d="M' + x + ',' + y + ' Q' + (x + 20) + ',' + (y - 22) + ' ' + (x + 50) + ',' + (y - 9) + ' L' + (x + 62) + ',' + (y - 13) + ' L' + (x + 72) + ',' + y + ' L' + (x + 62) + ',' + (y + 13) + ' L' + (x + 50) + ',' + (y + 9) + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + x + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 24) + ',' + (y + 15) + ' L' + (x + 20) + ',' + (y + 28) + ' M' + (x + 40) + ',' + (y + 12) + ' L' + (x + 40) + ',' + (y + 26) + ' M' + (x + 34) + ',' + (y - 15) + ' L' + (x + 40) + ',' + (y - 26), INK, 6) + ball(x + 11, y - 3, 3, WH); }
  function rock(x, y, w, h) { return rect(x, y, w, h, '#d6b88a', 4); }
  var figHook = q2(coel(68, 62, BL));

  /* learning part 1 */
  var figYoung = mid(rect(58, 22, 92, 20, WH, 1) + rect(58, 42, 92, 20, '#fde68a', 1) + rect(58, 62, 92, 40, '#d6b88a', 1) + path('M78,82 Q90,72 104,82 Q90,92 78,82 M104,82 L114,75 V89 Z', INK, 3));
  var figDeep = mid(rect(56, 20, 96, 84, '#1e3a8a', 4) + '<path d="M56,104 V60 Q76,50 82,74 Q86,96 104,104 Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M104,72 Q118,58 136,70 L146,62 V82 L136,74 Q118,86 104,72 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>');
  var figRare = mid([0, 1, 2, 3, 4].map(function (i) { return [0, 1, 2].map(function (j) { return ball(64 + i * 20, 36 + j * 26, 6, i === 3 && j === 1 ? RD : GY); }).join(''); }).join(''));

  /* learning part 2 */
  var figShape = mid(rock(56, 18, 96, 42) + path('M76,39 Q92,27 112,37 L126,30 V48 L112,41 Q92,51 76,39', INK, 3) + '<path d="M76,84 Q92,72 112,82 L126,75 V93 L112,86 Q92,96 76,84 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figGene = mid(path('M80,20 Q120,40 80,62 Q120,84 80,104', BL, 5) + path('M112,20 Q72,40 112,62 Q72,84 112,104', GY, 5) + ball(96, 40, 5, RD) + ball(96, 84, 5, RD) + ball(138, 62, 9, YL));
  var figTwo = mid(coel(66, 38, BL).replace(/stroke-width="6"/g, 'stroke-width="4"') + coel(66, 88, '#a16207').replace(/stroke-width="6"/g, 'stroke-width="4"'));

  /* learning part 3 */
  var figFin = mid(rect(60, 52, 24, 20, BL, 3) + rect(86, 54, 22, 16, WH, 6) + ball(116, 52, 6, WH) + ball(116, 72, 6, WH) + path('M124,50 L148,36 M124,58 L152,54 M124,68 L152,72 M124,76 L146,90', INK, 4));
  var figLeaf = mid('<path d="M104,72 Q64,74 60,42 Q82,20 102,36 L104,46 L106,36 Q126,20 148,42 Q144,74 104,72 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,72 V104 M104,70 L78,40 M104,70 L130,40', INK, 3));

  /* questions */
  var figC1 = q2(rock(58, 24, 92, 78) + path('M104,64 Q96,64 98,56 Q104,46 114,54 Q122,68 108,78 Q88,82 84,62 Q86,40 108,38', INK, 4));
  var figC2 = q2(coel(68, 50, BL) + path('M58,98 H150 M66,90 V106 M142,90 V106', INK, 4));
  var figP1 = q2(coel(58, 44, BL) + ball(140, 78, 9, SK) + rect(130, 88, 20, 16, GN, 3));
  var figP2 = q2(rect(56, 22, 96, 80, '#1e3a8a', 4) + ball(136, 40, 11, YL) + path('M66,86 Q78,76 90,86 Q102,96 114,86 Q126,76 142,86', RD, 5));
  var figP3 = q2(path('M66,24 V100 M66,38 H92 M66,54 H92 M66,70 H92 M66,86 H92', BL, 5) + path('M142,24 V100 M142,38 H116 M142,54 H116 M142,70 H116 M142,86 H116', '#a16207', 5));
  var figP4 = q2(path('M58,62 H86 M86,62 L112,36 H150 M86,62 L112,88 H150', INK, 5) + ball(86, 62, 7, RD));
  var figP5 = ABC;
  var figP6 = q2(rect(58, 22, 92, 16, WH, 1) + rect(58, 38, 92, 22, '#fde68a', 1) + rect(58, 60, 92, 22, '#d6b88a', 1) + rect(58, 82, 92, 20, '#92400e', 1) + ball(104, 92, 6, WH));
  var figA1 = q2(path('M60,30 L148,98 M148,30 L60,98 M60,64 H148 M104,30 V98', GY, 3) + coel(68, 62, OR));
  var figA2 = q2('<path d="M56,92 Q74,58 112,58 H146 V92 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + rect(54, 92, 96, 9, GY, 2) + path('M90,56 Q90,32 108,32 H142 V56', INK, 9));
  var figA3 = q2(ball(82, 42, 13, SK) + rect(68, 58, 28, 40, PK, 6) + rect(116, 40, 28, 52, INK, 5) + rect(121, 48, 18, 34, SB, 2));
  var figSummary = figYoung;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-livingfossil',
    version: 1,
    minutes: 45,
    summary: q('Cá vây tay mất dấu trong đá 66 triệu năm rồi được bắt gặp năm 1938. Không thấy hoá thạch chưa phải là tuyệt chủng. Dáng ít đổi, còn DNA vẫn đổi.', 'The coelacanth left no trace in rock for 66 million years, then turned up in 1938. No fossils does not mean extinct. Its shape changed little; its DNA kept changing.'),
    terms: [q('hoá thạch', 'fossil'), q('tuyệt chủng', 'extinct'), q('đột biến', 'mutation'), q('chọn lọc tự nhiên', 'natural selection')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mỗi Ngày Khoa Học', verified: '2026-12-27', title: q('Cá vây tay: từ hoá thạch tới năm 1938', 'Coelacanth: from fossil to 1938 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MFrmQ0v8Tzg' },
      { kind: 'video', lang: 'en', source: 'Natural World Facts', verified: '2026-12-27', title: q('Cá vây tay dưới biển sâu (tiếng Anh)', 'Coelacanths, living fossils of the sea'), url: 'https://www.youtube.com/watch?v=__Woo6L1bl0' }
    ],
    steps: {
      hook: {
        scenario: q('Nam Phi, cuối năm 1938. Marjorie Courtenay-Latimer làm ở một bảo tàng nhỏ, ra bến xem mẻ cá mới về. Dưới đống cá mập thò ra một cái vây xanh rất lạ, có cuống như cánh tay. Tra sách thì chỉ thấy nó trong trang… hoá thạch, cùng thời khủng long.', 'South Africa, late 1938. Marjorie Courtenay-Latimer, from a small museum, goes to the docks to see a new catch. From under a pile of sharks sticks a strange blue fin on a stalk like an arm. In the books it appears just on the page of… fossils, from dinosaur times.'),
        prompt: q('Sao sách lại ghi loại cá này đã tuyệt chủng?', 'Why did books say this kind of fish was extinct?'),
        figure: { svg: figHook, alt: q('Con cá xanh có vây như cánh tay.', 'A blue fish with arm-like fins.') },
        options: [
          { text: q('Người viết sách đoán bừa', 'The authors made a wild guess') },
          { text: q('Con cá này vừa mới sinh ra lại', 'The fish had just come back to life') },
          { text: q('Lâu quá không ai gặp dấu vết nào', 'For ages nobody had met a trace') }
        ],
        answer: 2,
        reveal: q('Lâu quá không ai gặp dấu vết nào. Trong đá, dấu vết trẻ nhất của nhóm cá này đã 66 triệu năm. Từ đó tới nay trống trơn, nên ai cũng tưởng nó hết rồi. Thật ra nó vẫn bơi, ở chỗ mình ít xuống tìm.', 'For ages nobody had met a trace. In rock, the youngest trace of this group is 66 million years old. After that comes a blank, so people took it for gone. In truth it was still swimming, where we seldom look.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-livingfossil/fossil-lab',
        tasks: [
          { id: 'b12lf-t1', auto: true, text: q('Mở Dễ hay khó thành đá. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Likely or unlikely. Get 4 cases right on the first guess.') },
          { id: 'b12lf-t2', auto: true, text: q('Mở Đi tìm hoá thạch. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking for fossils. Get 4 cases right on the first guess.') },
          { id: 'b12lf-t3', auto: false, text: q('Ấn một chiếc lá xuống đất nặn rồi gỡ ra. Chi tiết nào còn, chi tiết nào mất? Rồi đánh dấu.', 'Press a leaf into modelling clay and peel it off. Which details stay and which are lost? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao tưởng đã mất', 'Why it seemed gone'), items: [
              { svg: figYoung, alt: q('Dấu cá nằm ở lớp đá dưới cùng.', 'A fish mark in the lowest layer of rock.'), text: q('Hoá thạch trẻ nhất của nhóm cá này đã **66 triệu năm**. Các lớp đá mới hơn **không có dấu nào**.', 'The youngest fossil of this group is **66 million years** old. Newer rocks show **no trace**.') },
              { svg: figRare, alt: q('Mười lăm chấm, chỉ một chấm đỏ.', 'Fifteen dots, just one red.'), text: q('Thành **hoá thạch** rất khó. Trong **vô số** con vật từng sống, chỉ **rất ít** để lại dấu.', 'Becoming a **fossil** is hard. Of the **countless** animals that lived, **very few** leave a mark.') },
              { svg: figDeep, alt: q('Con cá cạnh hang đá dưới biển tối.', 'A fish by a rocky cave in a dark sea.'), text: q('Cá vây tay ở **hang đá dưới biển sâu**, ban ngày nấp kĩ. **Ít người** tới đó tìm.', 'Coelacanths live in **deep rocky caves** and hide by day. **Few people** go there to look.') }
          ] },
          { type: 'check', question: mc('b12lf-c1', 'predict',
            q('Một loài ốc biển: vỏ hoá đá trẻ nhất người ta từng gặp nằm trong lớp đá 10 triệu năm. Câu nào chắc chắn đúng?', 'For one sea snail, the youngest fossil shell ever met lies in rock 10 million years old. Which statement is certain?'),
            [
              [q('Nó hết sạch vào lúc đó', 'It vanished right then'), q('Sau lúc đó, vài con còn sống mà không để lại dấu thì sao?', 'What if a few lived on without a trace?')],
              [q('Lúc đó nó còn sống', 'It was alive back then'), q('Có vỏ thì phải có con ốc sống lúc ấy.', 'A shell means a living snail at that time.'), true],
              [q('Nay nó vẫn sống', 'It is alive today'), q('Có ai gặp con nào chưa?', 'Has anyone met one?')],
              [q('Con ốc cuối cùng đã khoá cửa, tắt đèn rồi để lại mảnh giấy ghi hẹn mười triệu năm nữa gặp lại', 'The last snail locked up, put out the lights and left a note saying see you again in ten million years'), q('Con ốc có biết viết giấy không?', 'Can a snail write notes?')]
            ],
            q('Dấu vết cho biết lúc nào còn sống. Nó không cho biết chính xác lúc nào hết.', 'A trace tells you when it was alive. It does not tell you exactly when it ended.'),
            { svg: figC1, alt: q('Vỏ ốc trong khối đá.', 'A shell in a rock.') }) },
          { type: 'chain', title: q('Giống mà không đứng yên', 'Alike, but not frozen'), items: [
              { svg: figShape, alt: q('Dấu cá trong đá và con cá sống giống nhau.', 'A fish in stone and a living one look alike.'), text: q('Con cá ngày nay **trông rất giống** họ hàng trong đá. Vì vậy người ta gọi là **“hoá thạch sống”**.', 'Today’s fish **looks much like** its relatives in stone. So people call it a **“living fossil”**.') },
              { svg: figGene, alt: q('Mạch xoắn có hai chấm đỏ.', 'A twisted strand with two red dots.'), text: q('Năm 2013 người ta đọc **bộ gene** của nó: thay đổi **chậm hơn** loài khác, nhưng **vẫn thay đổi**.', 'In 2013 its **genome** was read: it changes **more slowly** than others, but it **does change**.') },
              { svg: figTwo, alt: q('Một cá xanh và một cá nâu.', 'A blue fish and a brown fish.'), text: q('Năm 1997 có thêm một đàn ở **Indonesia**, cách châu Phi **hàng nghìn kilômét**.', 'In 1997 another group turned up in **Indonesia**, **thousands of kilometres** from Africa.') }
          ] },
          { type: 'check', question: mc('b12lf-c2', 'explain',
            q('Đột biến xảy ra ở mọi loài. Vậy mà dáng cá vây tay chỉ thay đổi chút ít qua bao nhiêu triệu năm. Vì sao?', 'Mutations happen in all species. Yet the coelacanth’s shape has shifted just a little over so many millions of years. Why?'),
            [
              [q('Nó không sinh con', 'It has no young'), q('Không sinh con thì sao còn tới nay?', 'Then how is it still here?')],
              [q('Nó thích dáng cũ', 'It likes its old look'), q('Con cá có chọn dáng cho mình được không?', 'Can a fish choose its shape?')],
              [q('Dáng đó vẫn còn hợp', 'That shape still works'), q('Con nào lệch quá thì khó sống ở chỗ đó.', 'Those too different did poorly in that place.'), true],
              [q('Nó mê đồ cổ nên từ chối mọi kiểu vây mới, còn đăng kí giữ bản quyền kiểu vây của ông bà', 'It loves antiques, so it turns down each new style of fin and has even patented its grandparents’ one'), q('Con cá có đăng kí bản quyền không?', 'Can a fish take out a patent?')]
            ],
            q('Chọn lọc tự nhiên không chỉ tạo cái mới. Nó còn giữ lại cái cũ khi cái cũ đang tốt.', 'Natural selection does not just make new things. It also keeps old ones while they do well.'),
            { svg: figC2, alt: q('Con cá vây tay và thước đo.', 'A coelacanth and a ruler.') }) },
          { type: 'chain', title: q('Họ hàng và cái tên', 'Family and a name'), items: [
              { svg: figFin, alt: q('Vây có xương to ở gốc rồi toả ra.', 'A fin with a big bone at its base, then rays.'), text: q('Vây nó có **xương ở gốc**, giống khung **cánh tay** mình. Nó là họ hàng xa của động vật bốn chân.', 'Its fins have **bones at the base**, laid out like our **arms**. It is a distant relative of four-legged animals.') },
              { svg: figLeaf, alt: q('Chiếc lá bạch quả hình quạt.', 'A fan-shaped ginkgo leaf.'), text: q('**Con sam**, **ốc anh vũ**, cây **bạch quả** cũng hay bị gọi như vậy. Tên gọi vui tai mà **dễ hiểu lầm**.', '**Horseshoe crabs**, the **nautilus** and the **ginkgo** get the same label. It is catchy but **misleading**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Loài sống nay không phải đúng loài trong đá. Chúng chỉ cùng một nhóm lớn.', 'The living species are not the very ones in the rock. They just belong to the same large group.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: mình biết nó đã mất, hay chỉ là mình chưa tìm thấy?', 'Ask: do we know it is gone, or have we just not found it?') },
        keyPoints: [
          { svg: figYoung, alt: q('Mất dấu trong đá chưa phải tuyệt chủng.', 'No trace in rock is not extinction.'), text: q('Hoá thạch vốn rất hiếm.', 'Fossils are rare anyway.') },
          { svg: figShape, alt: q('Dáng ngoài ít thay đổi.', 'The outer shape changed little.'), text: q('Vì vẫn hợp với chỗ ở.', 'It still suits its home.') },
          { svg: figGene, alt: q('DNA thì vẫn thay đổi.', 'Its DNA kept changing.'), text: q('Không loài nào đứng yên.', 'No species stands still.') }
        ],
        links: [
          { lesson: 'b12-evidence', note: q('Con đã biết hoá thạch và DNA đều là bằng chứng tiến hoá. Ở đây hai bằng chứng kể hai phần khác nhau của một câu chuyện.', 'You know fossils and DNA are both evidence of evolution. Here the two tell different parts of a single story.') }
        ]
      },
      practice: {
        questions: [
          mc('b12lf-p1', 'find-error',
            q('Bạn nói: “Cá vây tay có vây như tay, vậy nó là ông tổ của loài người, còn sống tới nay.” Nhầm ở đâu?', 'A friend says, “Its fins are like arms, so the coelacanth is our ancestor, still alive today.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Anh họ con có phải là ông nội con không?', 'Is your cousin your grandfather?')],
              [q('Nó không có xương', 'It has no bones'), q('Trong vây nó có gì?', 'What is inside its fins?')],
              [q('Người có trước cá', 'People came before fish'), q('Đá cổ hơn chứa cá hay chứa người?', 'Does older rock hold fish or people?')],
              [q('Nó là họ hàng xa đang sống cùng thời với mình; hai bên có chung một tổ tiên đã mất từ rất lâu', 'It is a distant relative living in our own time; both sides share an ancestor that died out long ago'), q('Từ tổ tiên đó, nó đi đường nó, mình đi đường mình.', 'From that ancestor, it went its way and we went ours.'), true]
            ],
            q('Trong các loài cá còn sống, cá phổi còn gần với mình hơn cả cá vây tay.', 'Among living fish, lungfish are even closer to us than coelacanths are.'),
            { svg: figP1, alt: q('Con cá và một người.', 'A fish and a person.') }),
          mc('b12lf-p2', 'what-if',
            q('Giả sử vùng hang tối nơi cá ở bỗng nông dần, sáng và ấm lên, kéo dài hàng triệu năm. Điều gì có thể xảy ra với đàn cá?', 'Suppose the dark caves where the fish live slowly became shallow, bright and warm over millions of years. What might happen to the fish?'),
            [
              [q('Chắc chắn không sao', 'Nothing at all'), q('Dáng hợp chỗ tối có hợp chỗ sáng không?', 'Does a shape for the dark suit the light?')],
              [q('Mỗi con tự đổi vây', 'Each one alters its fins'), q('Một con cá có tự sửa gene mình được không?', 'Can one fish edit its genes?')],
              [q('Dáng đổi dần, hoặc mất loài', 'New shapes, or none left'), q('Môi trường mới thì con khác lạ có thể có lợi.', 'In a new place, odd ones may do better.'), true],
              [q('Cả đàn mua kính mát, thoa kem chống nắng và mở quầy cho thuê ghế nằm ngay cửa hang', 'The whole shoal buys sunglasses, puts on sun cream and rents out deckchairs at the mouth of the cave'), q('Con cá có đeo kính mát không?', 'Do fish wear sunglasses?')]
            ],
            q('Đổi kịp hay không còn tuỳ trong đàn có sẵn những khác biệt nào.', 'Whether they keep up depends on what differences the group already has.'),
            { svg: figP2, alt: q('Vùng biển có nắng và nước ấm.', 'A sea with sun and warm water.') }),
          mc('b12lf-p3', 'explain',
            q('Cá ở Indonesia trông y như cá ở châu Phi. Đọc DNA xong, nhà khoa học xếp thành hai loài. Vì sao DNA nói được điều mắt không thấy?', 'The fish in Indonesia look just like those in Africa. After reading their DNA, scientists named two species. Why can DNA tell what eyes cannot?'),
            [
              [q('DNA có ghi tên loài', 'DNA has the name on it'), q('Trong DNA có chữ viết của người không?', 'Is there human writing in DNA?')],
              [q('Hai đàn tách nhau thì mỗi bên tích luỹ những đột biến riêng, kể cả khi dáng vẫn thế', 'Once apart, each group piles up mutations of its own, even while the shape stays the same'), q('Càng xa nhau lâu, chỗ khác nhau càng nhiều.', 'The longer apart, the more differences.'), true],
              [q('Cá đổi màu khi bị bắt', 'They change colour'), q('Màu da có nằm trong câu hỏi này không?', 'Is colour the point here?')],
              [q('Người ta đếm số cá', 'They count the fish'), q('Đếm số con có ra được loài không?', 'Does counting give you a species?')]
            ],
            q('Vì vậy bảo vệ một đàn là chưa đủ. Mất đàn kia là mất hẳn một loài.', 'So protecting one group is not enough. Lose the other and a whole species is gone.'),
            { svg: figP3, alt: q('Hai đoạn DNA khác màu.', 'Two strands of DNA in two colours.') }),
          {
            id: 'b12lf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai nhóm ốc tách nhau từ một tổ tiên. Mỗi nhóm tự đổi 0,1% DNA sau mỗi triệu năm. Nay DNA hai nhóm khác nhau 4%. Chúng tách nhau bao nhiêu triệu năm rồi?', 'Two groups of snails split from a single ancestor. Each group changes 0.1% of its DNA per million years. Today their DNA differs by 4%. How many million years ago did they split?'),
            figure: { svg: figP4, alt: q('Một nhánh chia làm hai.', 'A branch splitting in two.') },
            answer: 20, tolerance: 0, unit: q('triệu năm', 'million years'),
            commonErrors: [
              { value: 40, feedback: q('Có một nhóm thay đổi hay cả hai nhóm?', 'Does one group change, or both?') },
              { value: 80, feedback: q('Hai nhóm cùng đổi thì chỗ khác nhau sinh ra nhanh hơn hay chậm hơn?', 'If both change, do differences appear faster or slower?') }
            ],
            wrongFeedback: q('Mỗi triệu năm, hai nhóm xa nhau thêm bao nhiêu phần trăm?', 'By what percentage do the two drift apart each million years?'),
            hint: q('Cộng phần đổi của cả hai nhóm, rồi lấy tổng khác biệt chia cho nó.', 'Add both groups’ changes, then divide the total difference by that.'),
            explain: q('Cách này gọi là đồng hồ phân tử. Nó chỉ cho con số ước chừng.', 'This is called a molecular clock. It gives a rough figure.')
          },
          {
            id: 'b12lf-p5', type: 'order', kind: 'predict',
            prompt: q('Từ con cá sống tới hòn đá trong bảo tàng: xếp thứ tự.', 'From a living fish to a stone in a museum: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Con cá chết, chìm xuống đáy', 'The fish dies and sinks') },
              { text: q('Bùn cát phủ kín xác', 'Mud and sand cover the body') },
              { text: q('Khoáng chất thấm vào, xương hoá đá', 'Minerals seep in and bone turns to stone') },
              { text: q('Đáy biển nâng lên, đá bị mòn, lộ ra', 'The seabed rises, rock wears off and it shows') }
            ],
            wrongFeedback: q('Nếu không được phủ kín thì xác còn lại bao lâu?', 'If nothing covers it, how long does a body last?'),
            hint: q('Chìm, phủ, hoá đá, lộ ra.', 'Sink, cover, turn to stone, show.'),
            explain: q('Chỉ cần đứt một bước là không có hoá thạch nào.', 'Miss just one step and there is no fossil.')
          },
          mc('b12lf-p6', 'compute',
            q('Ở một vùng biển, cứ mỗi năm bùn dày thêm 0,05 mm. Một bộ xương nằm sâu 120 m dưới lớp bùn đó. Nó nằm đó chừng bao lâu rồi?', 'In one sea, mud grows 0.05 mm thicker each year. A skeleton lies 120 m down in that mud. Roughly how long has it been there?'),
            [
              [q('2,4 triệu năm', '2.4 million years'), q('Đổi mét ra milimét rồi chia.', 'Turn metres into millimetres, then divide.'), true],
              [q('0,24 triệu năm', '0.24 million years'), q('Một mét có bao nhiêu milimét?', 'How many millimetres in a metre?')],
              [q('24 triệu năm', '24 million years'), q('Đếm lại số không khi đổi đơn vị.', 'Count the zeros again when converting.')],
              [q('6 triệu năm', '6 million years'), q('Con đã nhân, trong khi ở đây phải chia.', 'You multiplied, but this calls for division.')]
            ],
            q('Tính kiểu này chỉ là ước chừng, vì bùn nén lại và không dày đều mỗi năm.', 'This is just an estimate, as mud gets squeezed and does not build up evenly.'),
            { svg: figP6, alt: q('Các lớp bùn chồng lên nhau.', 'Layers of mud, one on another.') })
        ]
      },
      apply: {
        intro: q('Con cá lạ trong lưới, cái bàn ủi của bà cố, và một câu đùa làm bà buồn.', 'A strange fish in a net, Great-gran’s iron and a joke that hurt.'),
        questions: [
          mc('b12lf-a1', 'real-world',
            q('Chú của Lan kéo lưới lên một con cá to, lạ hoắc, đã chết. Cả làng chưa ai thấy bao giờ. Có người rủ xẻ thịt nướng ăn thử. Lan nên khuyên gì?', 'Lan’s uncle hauls up a big, very strange fish, already dead. Nobody in the village has seen one before. Someone suggests grilling it to try. What should Lan advise?'),
            [
              [q('Đừng ăn; chụp hình kèm thước, ghi chỗ bắt, báo cơ quan thuỷ sản', 'Do not eat it; photograph it by a ruler, note the place and tell the fisheries office'), q('Cá lạ có thể có độc, và có thể rất quý cho khoa học.', 'Strange fish may be poisonous, and may matter to science.'), true],
              [q('Nướng thật chín là được', 'Grill it very well'), q('Có chất độc nào chịu được lửa không?', 'Do some poisons survive the fire?')],
              [q('Vứt lại xuống biển cho xong', 'Just throw it back'), q('Vứt đi rồi thì ai biết nó là cá gì?', 'Then who will know what it was?')],
              [q('Mời con cá ngồi ghế danh dự, hỏi nó tên gì, mấy triệu tuổi và có cần xe đưa về không', 'Give the fish the seat of honour, ask its name and age and whether it would like a lift home'), q('Con cá có trả lời được không?', 'Can the fish reply?')]
            ],
            q('Năm 1938, nhờ một người ở bảo tàng để ý và vẽ lại con cá lạ mà cả thế giới biết tin.', 'In 1938 the world heard the news because someone at a museum paid attention and sketched the odd fish.'),
            { svg: figA1, alt: q('Con cá lạ trong lưới.', 'A strange fish in a net.') }),
          mc('b12lf-a2', 'connect',
            q('Cái bàn ủi nhà Nam nhìn y chang cái của bà cố: mũi nhọn, đáy phẳng, có tay cầm. Bên trong thì khác hẳn, có dây nóng và bộ ngắt nhiệt. Giống điều gì trong bài?', 'Nam’s iron looks just like Great-gran’s: pointed nose, flat base, handle. Inside it is all different, with a heating wire and a cut-out switch. What in the lesson is this like?'),
            [
              [q('Hoá thạch rất hiếm', 'Fossils being rare'), q('Bàn ủi có bị chôn trong bùn không?', 'Was the iron buried in mud?')],
              [q('Cá ở dưới biển sâu', 'Fish in the deep'), q('Nhà Nam có ở dưới biển không?', 'Is Nam’s house under the sea?')],
              [q('Bùn phủ lên xác cá', 'Mud over a body'), q('Ở đây có gì bị phủ lại không?', 'Is anything being covered?')],
              [q('Bề ngoài giữ kiểu cũ do vẫn tiện, còn phần không nhìn thấy thì đã thay đổi nhiều', 'The outside keeps the old style because it still does the job, while the unseen part has altered a lot'), q('Nhìn ngoài thôi thì dễ tưởng chẳng có gì mới.', 'Going by looks, you would think nothing is new.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bàn ủi do người thiết kế, còn cá thay đổi nhờ đột biến và chọn lọc, chẳng ai thiết kế.', 'The picture breaks at one point: people design irons, while fish change by mutation and selection, with no designer.'),
            { svg: figA2, alt: q('Cái bàn ủi có tay cầm.', 'An iron with a handle.') }),
          {
            id: 'b12lf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con cười bà nội vì bà không biết xài điện thoại: “Nội đúng là hoá thạch sống!” Bà im lặng. Con nói gì?', 'Your friend laughs because Gran cannot use a phone: “You are a living fossil!” Gran goes quiet. What do you say?'),
            figure: { svg: figA3, alt: q('Bà và chiếc điện thoại.', 'A gran and a phone.') },
            points: [
              q('Câu đó làm bà buồn, nên xin lỗi bà.', 'Those words hurt Gran, so say sorry.'),
              q('Bà vẫn học và đổi thay suốt đời, chỉ khác mình.', 'Gran has kept learning and changing all her life.'),
              q('Chỉ bà từng bước, rồi nhờ bà dạy lại một nghề.', 'Show Gran step by step, then ask her to teach you.')
            ],
            model: q('Con nói: “Ê, nói vậy bà buồn đó. Cá vây tay người ta gọi vậy mà nó cũng đổi hoài, có đứng yên đâu. Bà biết gói bánh, coi trời đoán mưa, tụi mình có biết đâu. Lại xin lỗi bà đi, rồi mình chỉ bà gọi video cho cô Út.”', 'I say, “Hey, that hurts Gran. People call the coelacanth that, and even it keeps changing. Gran can wrap rice cakes and read the sky for rain, and we cannot. Go and say sorry, then let us show her how to video-call our aunt.”'),
            explain: q('Ai cũng giỏi ở chỗ mình đã sống và cần tới.', 'Everyone is good at what their life has called for.')
          }
        ],
        mission: q('Tìm một món đồ trong nhà mà ông bà hồi nhỏ cũng đã dùng. Cái gì ở nó vẫn y như cũ, cái gì đã khác?', 'Find something at home that your grandparents also used as children. What about it is the same, and what is different?')
      },
      review: {
        cards: [
          { id: 'b12lf-r1', front: q('Vì sao tưởng cá vây tay tuyệt chủng?', 'Why was the coelacanth thought extinct?'), back: q('Không có hoá thạch nào trẻ hơn 66 triệu năm.', 'No fossils younger than 66 million years.') },
          { id: 'b12lf-r2', front: q('Vì sao hoá thạch hiếm?', 'Why are fossils rare?'), back: q('Xác phải được phủ kín nhanh.', 'A body must be covered quickly.') },
          { id: 'b12lf-r3', front: q('“Hoá thạch sống” có đứng yên không?', 'Is a “living fossil” frozen in time?'), back: q('Không, DNA vẫn thay đổi.', 'No, its DNA still changes.') },
          { id: 'b12lf-r4', front: q('Cá vây tay có phải tổ tiên mình không?', 'Is the coelacanth our ancestor?'), back: q('Không, nó là họ hàng xa.', 'No, it is a distant relative.') },
          { id: 'b12lf-r5', front: q('Bắt được cá lạ thì làm gì?', 'What if you catch a strange fish?'), back: q('Đừng ăn. Chụp hình và báo cơ quan thuỷ sản.', 'Do not eat it. Take photos and report it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
