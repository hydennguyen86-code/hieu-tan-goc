/* Lesson: c11-dried-fruit — Trái cây sấy và SO₂: hoá nâu do enzyme, chất khử, sulfite, an toàn (Hoá học 11, lưu huỳnh, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-dried-fruit/fruit-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', OR = '#fb923c', WH = '#ffffff', YL = '#facc15', BR = '#92400e', PK = '#f472b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function apri(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="13" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="' + x + '" cy="' + y + '" rx="6" ry="4" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  function so2(x, y) { return path('M' + (x - 10) + ',' + (y + 6) + ' L' + x + ',' + y + ' L' + (x + 10) + ',' + (y + 6), INK, 3) + ball(x - 10, y + 6, 5, RD) + ball(x + 10, y + 6, 5, RD) + ball(x, y, 7, YL); }
  function jar(inner) { return rect(66, 32, 76, 74, WH, 8) + rect(60, 20, 88, 12, DG, 3) + inner; }
  function flower(x, y, c) { return path('M' + x + ',' + y + ' V' + (y + 34), GN, 5) + ball(x - 9, y, 8, c) + ball(x + 9, y, 8, c) + ball(x, y - 9, 8, c) + ball(x, y + 6, 8, c) + ball(x, y - 1, 4, YL); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(apri(78, 62, OR) + apri(130, 62, BR) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figBrown = centred(apri(76, 46, OR) + path('M96,46 H112 M104,38 L113,46 L104,54', DG, 4) + apri(136, 46, BR) + ball(68, 92, 7, RD) + ball(80, 92, 7, RD) + ball(108, 92, 7, RD) + ball(120, 92, 7, RD), 94);
  var figSun = centred(ball(104, 32, 14, YL) + path('M104,8 V12 M80,32 H84 M124,32 H128 M87,15 L90,18 M121,15 L118,18', YL, 4) + apri(74, 86, BR) + apri(134, 86, BR), 96);
  var figSmoke = centred(rect(60, 20, 88, 86, WH, 4) + apri(84, 42, OR) + apri(124, 42, OR) + so2(82, 70) + so2(124, 68) + '<path d="M104,82 Q114,92 104,100 Q94,92 104,82 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="2"/>', 96);

  /* learning part 2 */
  var figAcid = centred(so2(104, 24) + path('M104,42 V56 M97,49 L104,57 L111,49', DG, 4) + '<path d="M58,70 H150 L142,106 H66 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>', 96);
  var figGrab = centred(so2(80, 50) + ball(116, 40, 7, RD) + ball(128, 40, 7, RD) + path('M112,58 H94 M102,51 L93,58 L102,65', GN, 4) + apri(104, 92, OR), 100);
  var figMould = centred(ball(80, 62, 16, GN) + ball(70, 48, 5, GN) + ball(90, 48, 5, GN) + ball(80, 82, 5, GN) + path('M108,36 V90', RD, 8) + apri(134, 62, OR), 93);

  /* learning part 3 */
  var figLabel = centred('<path d="M66,20 H142 L148,106 H60 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + apri(104, 42, OR) + path('M76,68 H132 M76,80 H120', DG, 4) + path('M76,93 H112', RD, 6), 96);
  var figHome = centred('<path d="M56,56 L104,16 L152,56 V106 H56 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + so2(82, 78) + so2(124, 84) + path('M90,44 L118,72 M118,44 L90,72', RD, 6), 96);

  /* questions */
  var figC1 = card(jar(flower(90, 62, RD) + so2(122, 60)) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(60, 78, 88, 14, WH, 6) + apri(84, 64, OR) + apri(122, 64, OR) + path('M66,32 Q76,22 86,32 Q96,42 106,32 Q116,22 126,32 Q136,42 146,32', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(62, 22, 84, 84, WH, 6) + apri(84, 48, OR) + apri(122, 56, OR) + apri(98, 84, OR) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 26, 88, 80, LB, 4) + apri(84, 54, OR) + apri(124, 54, OR) + apri(104, 84, OR) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(64, 48, 80, 50, GY, 6) + path('M54,56 H64 M144,56 H154', INK, 6) + path('M84,40 Q78,30 84,20 M104,40 Q98,30 104,20 M124,40 Q118,30 124,20', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card('<path d="M62,102 Q82,54 104,54 Q126,54 146,102 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M104,16 Q120,32 104,46 Q88,32 104,16 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 70, 80, 32, GY, 4) + apri(104, 52, OR) + path('M90,87 H118', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M56,78 H152 Q144,102 104,102 Q64,102 56,78 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + apri(82, 62, OR) + apri(124, 62, YL) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(60, 54, 58, 24, GY, 2) + rect(118, 48, 30, 36, '#94a3b8', 3) + ball(126, 34, 6, RD) + ball(142, 34, 6, RD) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 28, 88, 40, WH, 3) + path('M70,50 H138 M76,40 H130 M76,59 H130', BR, 5) + '<path d="M104,76 Q118,92 104,106 Q90,92 104,76 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = figGrab;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-dried-fruit',
    version: 1,
    minutes: 45,
    summary: q('Trái cây cắt ra bị nâu do enzyme và oxygen. SO₂ chặn cả hai và chặn mốc, nên đồ sấy giữ màu. Người hen phải coi nhãn. Đừng đốt lưu huỳnh ở nhà.', 'Cut fruit browns through an enzyme and oxygen. SO₂ blocks both, and mould too, so colour stays. With asthma, read labels. Never burn sulfur at home.'),
    terms: [q('sulfur dioxide', 'sulfur dioxide'), q('sulfite', 'sulfite'), q('chất khử', 'reducing agent'), q('hoá nâu', 'browning')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Phúc Hậu', verified: '2026-12-27', title: q('Hợp chất của lưu huỳnh: SO₂ và SO₃, Hoá học 11', 'Sulfur compounds: SO₂ and SO₃, Chemistry 11 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=o-k4vlSGeFs' },
      { kind: 'video', lang: 'en', source: 'PlanetSoane', verified: '2026-12-27', title: q('SO₂ là gì, sao lại có trong trái cây sấy? (tiếng Anh)', 'What is sulfur dioxide and why is it used on dried fruit?'), url: 'https://www.youtube.com/watch?v=UEPjZMn_V2M' }
    ],
    steps: {
      hook: {
        scenario: q('Trên kệ có hai bịch mơ sấy. Bịch bên trái cam rực, mềm mềm. Bịch bên phải nâu đen, nhăn nheo, trông như bị bỏ quên. Giá thì gần bằng nhau.', 'Two bags of dried apricots sit on a shelf. The left one is bright orange and soft. The right one is dark brown and wrinkled, as if forgotten. They cost about the same.'),
        prompt: q('Bịch nào bị hư?', 'Which bag has gone bad?'),
        figure: { svg: figHook, alt: q('Một miếng mơ cam, một miếng mơ nâu.', 'An orange apricot and a brown one.') },
        options: [
          { text: q('Bịch nâu', 'The brown one') },
          { text: q('Bịch cam', 'The orange one') },
          { text: q('Không bịch nào hư cả', 'Neither of them') }
        ],
        answer: 2,
        reveal: q('Mơ phơi nắng thì tự nhiên ngả nâu, ăn vẫn ngon, có mùi như caramel. Bịch cam đã được xông khí SO₂ để giữ màu. Lật mặt sau mà coi: chỗ thành phần ghi E220 hoặc “sulfur dioxide”. Màu không cho biết hư hay không. Phải coi mốc, mùi và hạn dùng.', 'Sun-dried apricots turn brown by themselves and still taste good, a little like caramel. The orange ones were treated with SO₂ gas to hold the colour. Look at the back: the ingredients say E220 or “sulfur dioxide”. Colour does not tell you what is spoiled. Check for mould, smell and the date.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-dried-fruit/fruit-lab',
        tasks: [
          { id: 'c11so-t1', auto: true, text: q('Mở Lát táo nâu nhanh chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow browning. Get 4 cases right on the first guess.') },
          { id: 'c11so-t2', auto: true, text: q('Mở Chọn đồ sấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Choosing dried fruit. Get 4 cases right on the first guess.') },
          { id: 'c11so-t3', auto: false, text: q('Lật mặt sau một bịch đồ sấy, bánh hay nước trái cây. Tìm chữ sulfite hoặc mã từ E220 tới E228. Có hay không cũng đánh dấu.', 'Turn over a pack of dried fruit, biscuits or juice. Look for sulfite or a code from E220 to E228. Tick whether you find one or not.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao trái cây ngả nâu', 'Why fruit turns brown'), items: [
              { svg: figBrown, alt: q('Miếng mơ cam thành nâu khi gặp oxygen.', 'An orange piece browning with oxygen.'), text: q('Cắt trái cây là làm vỡ tế bào. **Enzyme** cùng **oxygen** biến polyphenol thành **chất màu nâu**.', 'Cutting fruit breaks its cells. An **enzyme** and **oxygen** turn polyphenols into **brown pigment**.') },
              { svg: figSun, alt: q('Mơ phơi dưới nắng.', 'Apricots drying in the sun.'), text: q('Phơi nắng mất **nhiều ngày**, nên trái có thừa thời gian để **ngả nâu**. Gặp mưa còn bị **mốc**.', 'Sun-drying takes **days**, leaving plenty of time to **turn brown**. Rain brings **mould** as well.') },
              { svg: figSmoke, alt: q('Khí SO₂ trong phòng xông.', 'SO₂ gas in a treatment room.'), text: q('Từ xưa người ta **đốt lưu huỳnh**: S + O₂ → **SO₂**. Khí không màu, mùi hắc này ngấm vào trái.', 'For ages people have **burned sulfur**: S + O₂ → **SO₂**. This colourless, choking gas soaks into the fruit.') }
          ] },
          { type: 'check', question: mc('c11so-c1', 'predict',
            q('Trong phòng thí nghiệm, cô úp cành hoa hồng đỏ vào lọ kín có khí SO₂. Lát sau cánh hoa thế nào?', 'In the lab, the teacher seals a red rose in a jar of SO₂ gas. What do the petals look like after a while?'),
            [
              [q('Đỏ đậm thêm', 'Deeper red'), q('Khí này thêm màu vào hay làm mất màu?', 'Does this gas add colour or take it away?')],
              [q('Phai dần, gần như trắng', 'They fade almost to white'), q('SO₂ bám vào chất màu làm nó mất màu.', 'SO₂ clings to the pigment and hides its colour.'), true],
              [q('Hoá xanh lá', 'They turn green'), q('Trong cánh hoa có chất diệp lục nào mới sinh ra không?', 'Is any new chlorophyll being made?')],
              [q('Hoa đỏ mặt vì mắc cỡ rồi chui ra khỏi lọ đi mua nón đội cho kín', 'The rose blushes with shyness and climbs out to buy a hat'), q('Hoa có chân không?', 'Has a rose got feet?')]
            ],
            q('Để hoa ra chỗ thoáng, SO₂ bay bớt, màu có thể hồng trở lại. Khác với thuốc tẩy Javel, tẩy là mất hẳn.', 'Out in fresh air SO₂ drifts off and some pink may return. Household bleach, by contrast, destroys colour for good.'),
            { svg: figC1, alt: q('Hoa hồng trong lọ kín.', 'A rose in a sealed jar.') }) },
          { type: 'chain', title: q('SO₂ làm được ba việc', 'Three jobs for SO₂'), items: [
              { svg: figAcid, alt: q('SO₂ tan vào nước.', 'SO₂ dissolving in water.'), text: q('SO₂ **tan trong nước** của trái, thành **acid yếu** và ion **sulfite**.', 'SO₂ **dissolves in the water** of the fruit, giving a **weak acid** and **sulfite** ions.') },
              { svg: figGrab, alt: q('SO₂ kéo oxygen về phía mình.', 'SO₂ pulling oxygen to itself.'), text: q('Nó là **chất khử**: giành lấy **oxygen**, lại còn làm enzyme gây nâu **đứng máy**.', 'It is a **reducing agent**: it grabs **oxygen**, and it also **jams** the browning enzyme.') },
              { svg: figMould, alt: q('Mốc bị chặn lại.', 'Mould held back.'), text: q('**Mốc và vi khuẩn** cũng khó sống khi có SO₂. Rượu vang dùng nó vì vậy.', '**Mould and bacteria** struggle with SO₂ around. That is why winemakers use it too.') }
          ] },
          { type: 'check', question: mc('c11so-c2', 'explain',
            q('Mơ sấy có SO₂ màu cam tươi. Mở bịch để hở mấy tháng thì nó cũng nâu dần. Vì sao?', 'Dried apricots with SO₂ are bright orange. Leave the bag open for months and they slowly brown too. Why?'),
            [
              [q('Vì trái mơ còn sống và già đi', 'The apricot is alive and ageing'), q('Miếng mơ đã phơi khô còn lớn lên được không?', 'Can a dried slice still grow?')],
              [q('Vì ánh đèn nhuộm nâu', 'Lamp light dyes it brown'), q('Đèn có mang chất màu tới không?', 'Does a lamp carry dye?')],
              [q('SO₂ hao dần, hết thứ giữ màu', 'The SO₂ runs down, and nothing guards the colour'), q('Một phần bay đi, một phần đã phản ứng xong.', 'Some drifts away and some has reacted.'), true],
              [q('Mơ chán màu cam nên lén đi tắm nắng ngoài ban công cho hợp thời trang', 'It is bored with orange and sneaks out to sunbathe on the balcony'), q('Mơ sấy có biết đi không?', 'Can dried apricots walk?')]
            ],
            q('Vì vậy mở bịch rồi thì cột kín lại, để chỗ mát, ăn cho sớm.', 'So once opened, close the bag tight, keep it cool and eat it soon.'),
            { svg: figC2, alt: q('Dĩa mơ sấy để hở.', 'An open plate of dried apricots.') }) },
          { type: 'chain', title: q('Dùng sao cho an toàn', 'Staying safe with it'), items: [
              { svg: figLabel, alt: q('Bịch có dòng thành phần.', 'A pack with an ingredients line.'), text: q('Phần lớn mọi người ăn ít thì **không sao**. Một số người **hen** có thể lên cơn, nên nhãn **phải ghi**.', 'For most people a little is **fine**. Some people with **asthma** may have attacks, so labels **must say so**.') },
              { svg: figHome, alt: q('Đừng đốt lưu huỳnh trong nhà.', 'No burning sulfur at home.'), text: q('**Đừng đốt lưu huỳnh ở nhà**. SO₂ nặng hơn không khí, đọng lại, làm **co thắt đường thở**.', '**Never burn sulfur at home.** SO₂ is heavier than air, lingers and **tightens the airways**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói nâu do enzyme. Đồ sấy còn nâu vì đường phản ứng với chất đạm, chậm hơn.', 'We cover browning by enzymes. Dried food also browns, more slowly, as sugar meets protein.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có oxygen không, enzyme còn chạy không?', 'Ask: is there oxygen, and is the enzyme still working?') },
        keyPoints: [
          { svg: figBrown, alt: q('Enzyme và oxygen làm trái cây nâu.', 'Enzyme plus oxygen makes fruit brown.'), text: q('Nâu không phải là hư.', 'Brown does not mean spoiled.') },
          { svg: figGrab, alt: q('SO₂ giành oxygen và khoá enzyme.', 'SO₂ grabs oxygen and jams the enzyme.'), text: q('Nên màu còn tươi.', 'So the colour stays bright.') },
          { svg: figHome, alt: q('Người hen coi nhãn; đừng đốt lưu huỳnh.', 'Asthma: read labels. Never burn sulfur.'), text: q('Khói đó là khí độc.', 'That smoke is toxic.') }
        ],
        links: [
          { lesson: 'c11-sulfur', note: q('Con đã biết lưu huỳnh cháy cho SO₂ mùi hắc và độc. Bài này coi người ta dùng nó giữ màu trái cây ra sao.', 'You know burning sulfur gives choking, toxic SO₂. This lesson shows how it is used to keep fruit bright.') }
        ]
      },
      practice: {
        questions: [
          mc('c11so-p1', 'find-error',
            q('Bạn đứng trước quầy đồ sấy: “Lấy bịch màu tươi nhất đi, tươi là sạch, không có gì thêm vào.” Nhầm ở đâu?', 'At the dried fruit stand a friend says, “Take the brightest bag; bright means clean, nothing added.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phơi nắng nhiều ngày mà màu y như trái tươi, có lạ không?', 'Days in the sun, yet as bright as fresh: is that odd?')],
              [q('Phải nói là bịch tươi nhất thì nặng nhất', 'It should say the brightest is the heaviest'), q('Màu có liên quan tới cân nặng không?', 'Is colour linked to weight?')],
              [q('Phải nói là trái cây tự trang điểm trước khi vô bịch', 'It should say the fruit puts on make-up before packing'), q('Trái cây có gương để soi không?', 'Has fruit got a mirror?')],
              [q('Màu tươi có khi nhờ chất giữ màu; phải đọc nhãn mới biết', 'Bright colour may come from a preservative; the label tells'), q('Bịch nâu có khi lại là bịch không thêm gì.', 'The brown bag may be the one with nothing added.'), true]
            ],
            q('Có chất giữ màu không có nghĩa là độc. Nhưng người mua có quyền được biết.', 'A preservative is not the same as poison. But buyers have a right to know.'),
            { svg: figP1, alt: q('Bịch mơ sấy cam rực.', 'A bag of bright dried apricots.') }),
          mc('c11so-p2', 'what-if',
            q('Giả sử sấy trái cây trong buồng chứa toàn khí nitrogen, không xông gì hết. Màu trái cây sẽ ra sao?', 'Suppose fruit is dried in a chamber of pure nitrogen, with nothing else added. What about its colour?'),
            [
              [q('Nâu nhanh hơn', 'It browns faster'), q('Trong buồng có oxygen không?', 'Is there oxygen in the chamber?')],
              [q('Hoá xanh dương', 'It turns blue'), q('Nitrogen có màu gì?', 'What colour is nitrogen?')],
              [q('Giữ màu khá hơn vì thiếu oxygen', 'It keeps its colour better, lacking oxygen'), q('Phản ứng nâu cần oxygen mới chạy.', 'Browning needs oxygen to run.'), true],
              [q('Trái cây buồn ngủ, ngáp dài rồi xin tắt đèn để đánh một giấc tới sáng', 'The fruit yawns, asks for lights out and sleeps till morning'), q('Trái cây có biết ngáp không?', 'Can fruit yawn?')]
            ],
            q('Cách này có thật, nhưng phải có buồng kín và khí nên tốn tiền hơn.', 'It is a real method, but it needs a sealed chamber and gas, so it costs more.'),
            { svg: figP2, alt: q('Buồng kín đựng trái cây.', 'A sealed chamber of fruit.') }),
          mc('c11so-p3', 'explain',
            q('Có nơi nhúng lát táo vào nước sôi chừng hai phút rồi mới sấy. Táo cũng ít nâu. Vì sao?', 'Some places dip apple slices in boiling water for about two minutes before drying. They brown less too. Why?'),
            [
              [q('Nước sôi rửa trôi hết đường', 'Boiling water washes out all the sugar'), q('Táo trụng xong có còn ngọt không?', 'Is a blanched apple still sweet?')],
              [q('Nóng làm hỏng enzyme, nên nó hết xúc tác', 'Heat ruins the enzyme, so it stops working'), q('Enzyme là protein, gặp nóng thì biến tính.', 'Enzymes are proteins, and heat unfolds them.'), true],
              [q('Nước sôi nhuộm trắng táo', 'Boiling water dyes it white'), q('Nước có màu trắng không?', 'Is water white?')],
              [q('Nước sôi đuổi táo chín ngược', 'It un-ripens the apple'), q('Trái chín rồi có xanh lại được không?', 'Can ripe fruit turn unripe?')]
            ],
            q('Cách này gọi là chần. Rau đông lạnh cũng được chần để giữ màu xanh.', 'This is called blanching. Frozen vegetables are blanched too, to keep them green.'),
            { svg: figP3, alt: q('Nồi nước sôi.', 'A pot of boiling water.') }),
          {
            id: 'c11so-p4', type: 'numeric', kind: 'compute',
            prompt: q('Xưởng đốt hết 160 g lưu huỳnh thành SO₂. Biết S = 32, O = 16. Được bao nhiêu gam SO₂?', 'A plant burns 160 g of sulfur completely to SO₂. S = 32, O = 16. How many grams of SO₂ form?'),
            figure: { svg: figP4, alt: q('Đống lưu huỳnh cháy lửa xanh.', 'A heap of sulfur with a blue flame.') },
            answer: 320, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 240, feedback: q('Con mới tính một nguyên tử oxygen. Công thức có mấy?', 'You counted one oxygen atom. How many are in the formula?') },
              { value: 80, feedback: q('Con chia ngược rồi. Lưu huỳnh cháy có thêm oxygen thì nặng hơn hay nhẹ đi?', 'You divided the wrong way. Sulfur gains oxygen: heavier or lighter?') }
            ],
            wrongFeedback: q('Tính khối lượng mol của SO₂ trước.', 'Find the molar mass of SO₂ first.'),
            hint: q('So khối lượng mol của SO₂ với của S: gấp mấy lần?', 'Compare the molar mass of SO₂ with that of S: how many times bigger?'),
            explain: q('Phần nặng thêm lấy từ oxygen trong không khí.', 'The extra mass comes from oxygen in the air.')
          },
          {
            id: 'c11so-p5', type: 'order', kind: 'predict',
            prompt: q('Một xưởng làm mơ sấy đàng hoàng. Xếp thứ tự.', 'A careful plant makes dried apricots. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rửa, bổ đôi, bỏ hột', 'Wash, halve and stone the fruit') },
              { text: q('Xông SO₂ trong phòng kín có hút khí', 'Treat with SO₂ in a sealed room with extraction') },
              { text: q('Sấy cho khô', 'Dry it') },
              { text: q('Đo SO₂ còn lại, đóng bịch, ghi nhãn', 'Measure the SO₂ left, pack and label') }
            ],
            wrongFeedback: q('Phải xông lúc nào thì chặn được nâu trong khi sấy?', 'When must SO₂ go in to stop browning during drying?'),
            hint: q('Rửa, xông, sấy, đo.', 'Wash, treat, dry, measure.'),
            explain: q('Bước đo ở cuối là bước nhà làm tự phát hay bỏ qua.', 'That last measuring step is the one careless makers skip.')
          },
          mc('c11so-p6', 'compute',
            q('Một ký mơ sấy chứa 1 500 mg SO₂. Một miếng nặng 8 g. Trong miếng đó có bao nhiêu SO₂?', 'A kilogram of dried apricots holds 1 500 mg of SO₂. One piece weighs 8 g. How much SO₂ is in it?'),
            [
              [q('12 mg', '12 mg'), q('Mỗi gam có 1,5 mg, nhân lên là ra.', 'Each gram has 1.5 mg; multiply up.'), true],
              [q('187,5 mg', '187.5 mg'), q('Miếng mơ nặng hơn thì có nhiều hơn hay ít hơn?', 'Would a heavier piece hold more or less?')],
              [q('12 000 mg', '12 000 mg'), q('Đổi gam ra ký chưa? Miếng mơ mà chứa hơn cả ký mơ sao?', 'Did you turn grams to kilograms? Can a piece hold more than the whole kilo?')],
              [q('1,2 mg', '1.2 mg'), q('Kiểm lại chỗ dời dấu phẩy.', 'Check where you moved the decimal point.')]
            ],
            q('Em nhỏ nhẹ cân nên vài miếng đã là nhiều so với thân mình. Ăn vừa thôi.', 'A small child weighs little, so a few pieces is a lot for that body. Go easy.'),
            { svg: figP6, alt: q('Miếng mơ trên cân.', 'A piece of apricot on a scale.') })
        ]
      },
      apply: {
        intro: q('Dĩa trái cây ở tiệc sinh nhật, miếng kẽm trên vỏ tàu, và mẻ măng của bà.', 'A party plate, zinc on a ship, and Grandma’s bamboo shoots.'),
        questions: [
          mc('c11so-a1', 'real-world',
            q('Nam bị hen suyễn. Ở tiệc sinh nhật có dĩa trái cây sấy vàng óng, không thấy bịch đâu. Con khuyên gì?', 'Nam has asthma. At a birthday party there is a plate of glowing dried fruit and no packet in sight. What do you advise?'),
            [
              [q('Hỏi người lớn coi nhãn có sulfite không; không rõ thì khỏi ăn', 'Ask an adult whether the label lists sulfites; if unsure, skip it'), q('Có người hen gặp sulfite là lên cơn.', 'Sulfites set off attacks in some people with asthma.'), true],
              [q('Ăn thử một miếng coi sao', 'Try one piece and see'), q('Nếu lên cơn giữa tiệc thì sao?', 'What if an attack starts mid-party?')],
              [q('Ăn thoải mái, đồ sấy là tự nhiên', 'Eat freely, dried fruit is natural'), q('Tự nhiên thì sao vàng óng như vậy?', 'If natural, why so golden?')],
              [q('Thổi phù phù lên từng miếng cho bay hết chất lạ rồi ăn cả dĩa', 'Blow hard on each piece to chase things off, then eat the lot'), q('Thổi có lấy được thứ nằm trong miếng trái cây không?', 'Can blowing remove what is inside the fruit?')]
            ],
            q('Nam nhớ mang thuốc xịt theo. Khò khè, khó thở thì xịt thuốc, báo người lớn, không đỡ gọi 115.', 'Nam should carry the inhaler. If wheezing starts, use it and tell an adult; if it does not ease, call 115.'),
            { svg: figA1, alt: q('Dĩa trái cây sấy.', 'A plate of dried fruit.') }),
          mc('c11so-a2', 'connect',
            q('Thợ gắn miếng kẽm vào vỏ tàu sắt. Kẽm bị ăn mòn trước, sắt thì còn nguyên. Giống điều gì trong bài?', 'Workers fix zinc blocks to a steel ship. The zinc corrodes first and the steel stays sound. What in the lesson is this like?'),
            [
              [q('SO₂ tan trong nước thành acid', 'SO₂ making acid in water'), q('Kẽm có tan ra để làm acid không?', 'Does the zinc dissolve to make acid?')],
              [q('Nóng làm hỏng enzyme', 'Heat ruining the enzyme'), q('Ở vỏ tàu có gì bị nung nóng không?', 'Is anything on the hull being heated?')],
              [q('Trái cây khô vì mất nước', 'Fruit drying as water leaves'), q('Chuyện này nói về nước hay về oxygen?', 'Is this about water, or about oxygen?')],
              [q('SO₂ nhận phần phản ứng với oxygen thay cho trái cây', 'SO₂ takes the reaction with oxygen in place of the fruit'), q('Có đứa đứng ra chịu trước, đứa kia được yên.', 'One steps up and takes it, and the other is spared.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kẽm bảo vệ sắt bằng cách nhường electron qua kim loại, còn SO₂ thì khoá luôn cả enzyme.', 'The picture breaks at one point: zinc guards steel by passing electrons through metal, while SO₂ also blocks the enzyme.'),
            { svg: figA2, alt: q('Miếng kẽm gắn vào vỏ tàu.', 'A zinc block fixed to a hull.') }),
          {
            id: 'c11so-a3', type: 'open', kind: 'explain',
            prompt: q('Bà tính đốt ít lưu huỳnh trong bếp để xông măng khô cho trắng đẹp, đem biếu. Con nói gì với bà?', 'Grandma plans to burn a little sulfur in the kitchen to whiten dried bamboo shoots as gifts. What do you tell her?'),
            figure: { svg: figA3, alt: q('Măng khô và lửa lưu huỳnh.', 'Dried bamboo shoots and a sulfur flame.') },
            points: [
              q('Khói đó là SO₂, hít vào rát họng, co thắt phổi, bếp kín càng nguy.', 'The smoke is SO₂: it burns the throat and tightens the lungs, worse indoors.'),
              q('Xưởng có phòng kín, quạt hút, máy đo. Nhà mình không có thứ nào.', 'Plants have sealed rooms, fans and meters. We have none of those.'),
              q('Măng phơi nắng ngả vàng nâu vẫn ngon, mà mình biết rõ bên trong có gì.', 'Sun-dried shoots turn tan but taste good, and we know just what is in them.')
            ],
            model: q('Con nói: “Bà ơi, khói lưu huỳnh độc lắm, hít trong bếp là khó thở liền, mà con cũng đâu biết nó bám lại bao nhiêu.” Bà cháu mình phơi nắng đi, con phụ trở măng. Màu hơi nâu cũng được. Con viết cái nhãn “măng nhà phơi, không xông” dán lên, ai nhận cũng quý.', 'I say, “Grandma, sulfur smoke is poisonous; in the kitchen it will take our breath away, and we cannot tell how much stays in.” Let us sun-dry them, and I will help turn them. A bit of brown is fine. I will write a label: “Home-dried, no sulfur”. People will treasure that.'),
            explain: q('Lỡ ai hít phải khói lưu huỳnh: ra chỗ thoáng ngay, khó thở thì gọi 115.', 'If someone breathes sulfur smoke, get them to fresh air; if breathing is hard, call 115.')
          }
        ],
        mission: q('Nhờ người lớn cắt ba lát táo. Lát thứ nhất để không, lát thứ hai vắt chanh, lát thứ ba ngâm nước muối loãng rồi vớt ra. Chụp hình lúc đầu, sau nửa tiếng và sau một tiếng. Đoán trước: lát nào nâu nhất?', 'Ask an adult to cut three apple slices. Leave one plain, squeeze lemon on another, dip the last in weak salty water and take it out. Photograph them at the start, after half an hour and after an hour. Guess first: which browns most?')
      },
      review: {
        cards: [
          { id: 'c11so-r1', front: q('Hai thứ gì làm trái cây ngả nâu?', 'Which two things brown cut fruit?'), back: q('Enzyme và oxygen.', 'An enzyme and oxygen.') },
          { id: 'c11so-r2', front: q('Đốt lưu huỳnh cho khí gì?', 'What gas comes from burning sulfur?'), back: q('SO₂, mùi hắc và độc.', 'SO₂, choking and toxic.') },
          { id: 'c11so-r3', front: q('Vì sao SO₂ giữ được màu?', 'Why does SO₂ keep the colour?'), back: q('Nó giành oxygen và khoá enzyme.', 'It grabs oxygen and jams the enzyme.') },
          { id: 'c11so-r4', front: q('Ai phải coi chừng sulfite?', 'Who must watch out for sulfites?'), back: q('Một số người bị hen.', 'Some people with asthma.') },
          { id: 'c11so-r5', front: q('Mơ sấy nâu có phải là hư không?', 'Are brown apricots spoiled?'), back: q('Không, đó có thể là mơ không xông.', 'No, they may just be untreated.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
