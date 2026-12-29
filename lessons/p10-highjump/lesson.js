/* Lesson: p10-highjump — Nhảy lưng qua xà: trọng tâm ngoài cơ thể, đường parabol, năng lượng, nệm an toàn (Vật lí 10, cân bằng và năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-highjump/jump-lab'].model, D = M.draw;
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
  function arch(x, y, c) { return path('M' + (x - 40) + ',' + (y + 34) + ' Q' + (x - 30) + ',' + y + ' ' + x + ',' + y + ' Q' + (x + 28) + ',' + y + ' ' + (x + 38) + ',' + (y + 30), INK, 16) + path('M' + (x - 40) + ',' + (y + 34) + ' Q' + (x - 30) + ',' + y + ' ' + x + ',' + y + ' Q' + (x + 28) + ',' + y + ' ' + (x + 38) + ',' + (y + 30), c, 9); }
  function man(x, y) { return ball(x, y, 9, SK) + path('M' + x + ',' + (y + 11) + ' V' + (y + 38) + ' M' + x + ',' + (y + 38) + ' L' + (x - 9) + ',' + (y + 58) + ' M' + x + ',' + (y + 38) + ' L' + (x + 9) + ',' + (y + 58), INK, 5); }
  var figHook = q2(path('M58,102 V46 M150,102 V46', DG, 4) + path('M58,58 H150', RD, 5) + arch(104, 34, BL) + ball(62, 80, 8, SK));

  /* learning part 1 */
  var figRing = mid('<circle cx="104" cy="60" r="26" fill="none" stroke="' + INK + '" stroke-width="26"/><circle cx="104" cy="60" r="26" fill="none" stroke="#f59e0b" stroke-width="18"/>' + ball(104, 60, 5, RD));
  var figBend = mid(arch(104, 40, BL) + ball(64, 86, 8, SK) + ball(104, 66, 6, RD));
  var figMove = mid(man(78, 38) + path('M78,56 L66,72 M78,56 L90,72', INK, 5) + ball(78, 72, 5, RD) + man(130, 38) + path('M130,54 L116,26 M130,54 L144,26', INK, 5) + ball(130, 62, 5, RD) + path('M94,72 H114', DG, 2));

  /* learning part 2 */
  var figRise = mid(path('M56,98 Q104,-6 152,98', RD, 4) + ball(80, 60, 6, RD) + ball(104, 46, 6, RD) + ball(128, 60, 6, RD));
  var figOver = mid(ball(104, 66, 5, RD) + arch(104, 34, BL) + ball(64, 80, 8, SK) + path('M104,92 V104 M98,98 L104,105 L110,98', GN, 4));
  var figSave = mid(path('M58,40 H150', RD, 5) + path('M80,98 V32 M73,41 L80,31 L87,41', DG, 5) + path('M128,98 V54 M121,63 L128,53 L135,63', GN, 5));

  /* learning part 3 */
  var figRun = mid(path('M62,30 Q62,84 132,90 M122,82 L133,90 L122,98', BL, 5) + rect(138, 46, 12, 36, SB, 2));
  var figMat = mid(rect(56, 68, 96, 32, BL, 8) + ball(80, 50, 9, SK) + path('M90,54 Q108,64 130,46', INK, 8));

  /* questions */
  var figC1 = q2(path('M62,34 L104,92 L146,34', INK, 20) + path('M62,34 L104,92 L146,34', '#f59e0b', 12));
  var figC2 = q2(path('M60,56 H148', RD, 5) + path('M82,44 Q100,48 108,66 M108,66 L138,34', INK, 9) + ball(72, 46, 8, SK) + path('M104,76 V94 M97,86 L104,95 L111,86', OR, 4));
  var figP1 = q2(ball(104, 40, 10, SK) + path('M104,52 V76 M104,58 L82,44 M104,58 L126,44 M104,76 L90,94 M104,76 L118,94', INK, 5) + path('M68,36 Q62,44 68,52 M140,36 Q146,44 140,52', OR, 4));
  var figP2 = q2('<path d="M56,100 Q104,72 152,100 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + man(104, 24) + ball(74, 94, 4, DG) + ball(132, 94, 4, DG));
  var figP3 = q2('<path d="M58,92 Q80,74 100,92 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + rect(110, 66, 42, 26, BL, 6));
  var figP4 = q2(man(90, 30) + path('M128,88 V44 M120,54 L128,43 L136,54', GN, 5));
  var figP5 = ABC;
  var figP6 = q2(path('M66,40 H142 M66,62 H142', RD, 4) + path('M104,88 V70 M97,78 L104,69 L111,78', DG, 4));
  var figA1 = q2(path('M66,88 V42 M142,88 V42', DG, 4) + path('M66,50 H142', RD, 5) + rect(58, 90, 92, 7, BL, 2));
  var figA2 = q2('<path d="M56,98 Q104,24 152,98 Z" fill="#86efac" stroke="' + INK + '" stroke-width="4"/>' + path('M74,68 Q104,36 134,68', INK, 13) + path('M76,66 Q104,36 132,66', OR, 7));
  var figA3 = q2(ball(78, 58, 10, SK) + rect(68, 70, 20, 26, GN, 5) + ball(116, 36, 10, SK) + rect(106, 48, 20, 48, BL, 5) + ball(142, 40, 10, SK) + rect(132, 52, 20, 44, OR, 5));
  var figSummary = figBend;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-highjump',
    version: 1,
    minutes: 45,
    summary: q('Trọng tâm có thể nằm ngoài cơ thể. Nhảy lưng qua xà, người cong lại, từng phần lần lượt qua, nên trọng tâm không cần lên cao như thanh xà.', 'A centre of gravity can lie outside the body. Arched over the bar, parts cross one by one, so the centre need not rise as high as the bar.'),
    terms: [q('trọng tâm', 'centre of gravity'), q('chạy đà', 'run-up'), q('giậm nhảy', 'take-off'), q('nhảy lưng qua xà', 'Fosbury flop')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GIẢI MÃ 60S', verified: '2026-12-27', title: q('Cú nhảy lưng qua xà đã đổi môn nhảy cao ra sao?', 'How the backward jump changed the high jump (Vietnamese)'), url: 'https://www.youtube.com/watch?v=JQpxsYr-p3U' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vận động viên dùng vật lí để phá kỉ lục (tiếng Anh)', 'An athlete uses physics to shatter world records'), url: 'https://www.youtube.com/watch?v=RaGUW1d0w8g' }
    ],
    steps: {
      hook: {
        scenario: q('Lan xem lại Olympic 1968. Ai cũng nhảy úp mặt qua xà. Riêng một chàng trai tên Dick Fosbury quay lưng, ngửa người bay qua và giành huy chương vàng. Người bình luận nói: có những cú nhảy kiểu này mà trọng tâm lại đi DƯỚI thanh xà.', 'Lan watches the 1968 Olympics. Everyone rolls over the bar face down. One young man, Dick Fosbury, turns his back, sails over face up and wins gold. The commentator says that in some jumps like this the centre of gravity passes UNDER the bar.'),
        prompt: q('Người ở trên xà, sao trọng tâm lại ở dưới?', 'The body is above the bar, so how is its centre below?'),
        figure: { svg: figHook, alt: q('Người cong ngửa vắt qua thanh xà đỏ.', 'A body arched backwards over a red bar.') },
        options: [
          { text: q('Thanh xà bị võng xuống', 'The bar sagged down') },
          { text: q('Người đó nhẹ bớt đi', 'The jumper became lighter') },
          { text: q('Trọng tâm ra ngoài thân', 'It lies outside the body') }
        ],
        answer: 2,
        reveal: q('Trọng tâm ra ngoài thân. Nó là điểm cân bằng chung, không phải một bộ phận cơ thể. Khi người uốn như vầng trăng khuyết, lưng ở trên cao mà đầu, tay, chân thõng xuống. Tính trung bình lại, điểm ấy rơi vào khoảng trống bên dưới lưng.', 'It lies outside the body. It is an overall balance point, not a body part. When the body bends like a crescent, the back is high while head, arms and legs hang down. On average, the point falls in the empty space below the back.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-highjump/jump-lab',
        tasks: [
          { id: 'p10hj-t1', auto: true, text: q('Mở Dễ hay khó qua xà. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder. Get 4 cases right on the first guess.') },
          { id: 'p10hj-t2', auto: true, text: q('Mở Tập nhảy an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Jumping safely. Get 4 cases right on the first guess.') },
          { id: 'p10hj-t3', auto: false, text: q('Cắt bìa cứng hình trăng khuyết. Thử đặt nằm ngang trên một đầu ngón tay. Có chỗ nào giữ nó đứng yên được không? Rồi đánh dấu.', 'Cut a crescent out of card. Try to balance it flat on one fingertip. Is there any spot that holds it still? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Điểm cân bằng chung', 'The overall balance point'), items: [
              { svg: figRing, alt: q('Bánh vòng màu cam, chấm đỏ ở giữa lỗ.', 'An orange ring with a red dot in its hole.'), text: q('**Trọng tâm** là điểm cân bằng **chung** của cả vật. Với bánh vòng, nó nằm **giữa lỗ**, nơi không có bánh.', 'The **centre of gravity** balances the **whole** object. For a ring doughnut it is **in the hole**, where there is no dough.') },
              { svg: figMove, alt: q('Hai người, người giơ tay có chấm đỏ cao hơn.', 'Two people; the one with raised arms has a higher dot.'), text: q('Đổi tư thế thì trọng tâm **dời chỗ**. Giơ hai tay lên, nó **nhích lên** một chút.', 'Change your pose and the centre **moves**. Raise both arms and it **creeps up** a little.') },
              { svg: figBend, alt: q('Người cong ngửa, chấm đỏ nằm dưới lưng.', 'An arched body with a red dot below the back.'), text: q('**Ưỡn ngửa** thật cong, nó có thể ra **dưới lưng**, ngoài cơ thể.', '**Arch backwards** far enough and it can slip **below the back**, outside the body.') }
          ] },
          { type: 'check', question: mc('p10hj-c1', 'predict',
            q('Chiếc boomerang hình chữ V, hai cánh bằng nhau. Trọng tâm của nó nằm ở đâu?', 'A boomerang is shaped like a V with two equal arms. Where is its centre of gravity?'),
            [
              [q('Đầu một cánh', 'At one tip'), q('Vậy cánh kia nặng bao nhiêu?', 'Then what of the other arm?')],
              [q('Trong khoảng trống giữa hai cánh', 'In the gap between the arms'), q('Trung bình của hai cánh rơi vào chỗ không có gỗ.', 'The average of the two arms falls where there is no wood.'), true],
              [q('Ngay góc nhọn', 'Right at the corner'), q('Hai cánh kéo điểm đó về phía nào?', 'Which way do the arms pull it?')],
              [q('Nó đi theo người ném, về nhà ăn cơm rồi tối mới quay lại chỗ chiếc boomerang ngủ', 'It goes home with the thrower for dinner and comes back at night to where the boomerang sleeps'), q('Trọng tâm có biết ăn cơm không?', 'Does a balance point eat?')]
            ],
            q('Vì vậy khi ném, nó quay quanh một điểm lơ lửng giữa hai cánh.', 'So when thrown it turns about a point floating between its arms.'),
            { svg: figC1, alt: q('Chiếc boomerang màu cam hình chữ V.', 'An orange V-shaped boomerang.') }) },
          { type: 'chain', title: q('Lúc bay qua', 'In flight'), items: [
              { svg: figRise, alt: q('Ba chấm đỏ trên đường cong.', 'Three red dots on a curve.'), text: q('Rời đất rồi, trọng tâm bay theo **đường parabol đã định**. Tốc độ lúc **giậm nhảy** quyết định nó lên bao cao.', 'Once in the air, the centre follows a **set parabola**. Speed at **take-off** decides how high it goes.') },
              { svg: figOver, alt: q('Người cong, chấm đỏ ở dưới, mũi tên xuống.', 'An arched body, a red dot beneath and an arrow down.'), text: q('Đầu, lưng, hông, chân **lần lượt** vượt xà. Phần nào qua rồi thì **hạ xuống**.', 'Head, back, hips and legs cross **in turn**. Any part that is over then **drops**.') },
              { svg: figSave, alt: q('Vạch xà đỏ, mũi tên xám vượt xà, mũi tên xanh dừng dưới xà.', 'A red bar, a grey arrow past it, a green arrow stopping below.'), text: q('Trọng tâm **không cần lên cao** bằng kiểu nhảy cũ. **Cùng sức bật**, qua được mức xà **cao hơn**.', 'The centre **need not rise as far** as in older styles. **The same spring** clears a **higher** bar.') }
          ] },
          { type: 'check', question: mc('p10hj-c2', 'explain',
            q('Lưng đã qua xà. Vận động viên chủ động hạ hông xuống, thế là hai chân hất lên khỏi xà. Vì sao?', 'The back is over. The jumper lets the hips drop, and the legs flick up clear of the bar. Why?'),
            [
              [q('Xà đẩy chân lên', 'The bar pushes them'), q('Có chạm vào xà đâu?', 'Was the bar touched?')],
              [q('Chân nhẹ đi', 'The legs get lighter'), q('Bay lên thì mất khối lượng à?', 'Does flying remove mass?')],
              [q('Phần này xuống thì phần kia lên', 'One part down, another up'), q('Không có gì để tựa, nên các phần chỉ bù nhau.', 'With nothing to push on, body parts can just trade places.'), true],
              [q('Hai chân nghe khán giả vỗ tay thích quá nên tự nhảy lên thêm một đoạn cho mọi người coi', 'The legs love the applause so much that they hop a bit higher to please everyone'), q('Chân có tai không?', 'Do legs have ears?')]
            ],
            q('Huấn luyện viên hay hô đúng lúc này để người nhảy gập hông kịp.', 'Coaches often shout at this moment so the jumper folds in time.'),
            { svg: figC2, alt: q('Người trên xà đỏ, mũi tên cam chỉ xuống ở hông.', 'A jumper above a red bar with an orange arrow down at the hips.') }) },
          { type: 'chain', title: q('Trước và sau xà', 'Before and after'), items: [
              { svg: figRun, alt: q('Đường chạy cong màu xanh tới nệm.', 'A curved blue run-up towards a mat.'), text: q('Chạy đà **vòng cung** làm người **nghiêng vào trong**. Lúc giậm nhảy, độ nghiêng ấy giúp thân **xoay ngửa**.', 'A **curved** run-up makes you **lean inwards**. At take-off that lean helps the body **turn face up**.') },
              { svg: figMat, alt: q('Người nằm trên nệm xanh dày.', 'A person on a thick blue mat.'), text: q('Rơi bằng **vai và lưng** nên phải có **nệm dày** đúng chuẩn và **người dạy**. Thiếu một thứ thì **không nhảy**.', 'You land on **shoulders and back**, so you need a **proper thick mat** and a **coach**. Missing either, **do not jump**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Không phải cú nào trọng tâm cũng qua dưới xà. Có cú được đo thấy nó lên ngang xà.', 'Not every jump has its centre pass below the bar. In one measured jump it rose level with it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: trọng tâm đang ở đâu, và đường bay của nó do điều gì quyết định?', 'Ask: where is the centre of gravity, and what decides its path?') },
        keyPoints: [
          { svg: figRing, alt: q('Trọng tâm có thể nằm ngoài vật.', 'A centre of gravity can lie outside.'), text: q('Như ở giữa lỗ bánh vòng.', 'As in the hole of a ring.') },
          { svg: figRise, alt: q('Tốc độ giậm nhảy quyết định độ cao.', 'Take-off speed sets the height.'), text: q('Trên không thì chỉ đổi được tư thế.', 'In the air just the pose can change.') },
          { svg: figMat, alt: q('Rơi ngửa cần nệm dày, có người dạy.', 'Backward falls need a thick mat and coach.'), text: q('Không có thì đừng thử.', 'Without them, do not try.') }
        ],
        links: [
          { lesson: 'p10-stability', note: q('Con đã biết vật đứng vững khi trọng tâm rơi trong mặt chân đế. Ở đây ta theo dõi chính điểm đó lúc cả người đang bay.', 'You know a thing stands when its centre of gravity is above its base. Here we follow that same point while the body is in flight.') }
        ]
      },
      practice: {
        questions: [
          mc('p10hj-p1', 'find-error',
            q('Bạn nói: “Rời đất rồi mà vùng vẫy tay chân thật mạnh thì cả người lên cao thêm.” Nhầm ở đâu?', 'A friend says, “Once off the ground, thrash your arms and legs and your whole body rises further.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bạn thử nhảy rồi vùng vẫy xem?', 'Have you tried it?')],
              [q('Phải vùng thật đều', 'You must thrash evenly'), q('Đều hay không thì tựa vào đâu?', 'Even so, what do you push on?')],
              [q('Chỉ tay mới có ích', 'It works with arms alone'), q('Tay khác chân ở chỗ nào?', 'How do arms differ from legs?')],
              [q('Đã rời đất thì không còn gì để đạp; vùng vẫy đổi được tư thế chứ không nâng thêm điểm cân bằng chung', 'Off the ground there is nothing to kick against; thrashing changes your pose but does not lift the overall balance point'), q('Con mèo rơi cũng xoay mình được, mà không dừng rơi được.', 'A falling cat can turn over, yet it cannot stop falling.'), true]
            ],
            q('Vì vậy mọi thứ quyết định ở bước giậm cuối cùng.', 'That is why the last step on the ground decides it all.'),
            { svg: figP1, alt: q('Người giữa không trung quơ tay chân.', 'A person waving limbs in mid-air.') }),
          mc('p10hj-p2', 'what-if',
            q('Giả sử có nhà thi đấu kín, đủ không khí, xây trên Mặt Trăng. Cùng vận động viên đó giậm nhảy như cũ. Kết quả?', 'Suppose there were a sealed, airy stadium on the Moon. The same athlete takes off just as before. What happens?'),
            [
              [q('Cao y như cũ', 'The same height'), q('Trên đó trọng lực mạnh hay yếu?', 'Is gravity strong up there?')],
              [q('Không rời đất được', 'No lift-off at all'), q('Có gì giữ chân lại?', 'What holds the feet?')],
              [q('Lên cao hơn hẳn', 'Much higher'), q('Trọng lực yếu thì cùng tốc độ sẽ lên cao hơn.', 'Weaker gravity lets the same speed carry you higher.'), true],
              [q('Bay thẳng vào phòng ăn của người ngoài hành tinh, xin lỗi rồi được mời ở lại dùng bữa tối', 'Sails right into the dining room of some aliens, says sorry and is asked to stay for supper'), q('Có ai mời cơm trên đó không?', 'Is anyone cooking up there?')]
            ],
            q('Rơi xuống cũng chậm hơn, nên có nhiều thời gian xoay mình.', 'The fall is slower too, which leaves more time to turn.'),
            { svg: figP2, alt: q('Người đứng trên nền xám có đá nhỏ.', 'A person on grey ground with pebbles.') }),
          mc('p10hj-p3', 'explain',
            q('Ngày xưa chỗ rơi là hố cát, ít ai nhảy ngửa. Có nệm mút dày rồi, kiểu này lan khắp thế giới. Vì sao?', 'Jumpers once landed in sand and few went over backwards. When thick foam mats came, the style spread worldwide. Why?'),
            [
              [q('Cát làm dơ áo', 'Sand soils shirts'), q('Giặt áo có khó hơn nhảy cao không?', 'Is washing the hard part?')],
              [q('Kiểu này rơi bằng lưng và vai; trên cát thì dễ bị thương nặng, còn nệm dày kéo dài lúc dừng lại nên lực nhỏ đi', 'You land on back and shoulders; on sand that risks grave injury, while a thick mat makes the stop longer and the force smaller'), q('Kĩ thuật mới nhiều khi phải chờ đồ bảo hộ.', 'New techniques often have to wait for safer gear.'), true],
              [q('Nệm bật người lên xà', 'Mats bounce you over'), q('Nệm nằm trước hay sau xà?', 'Is the mat before the bar?')],
              [q('Nệm rẻ hơn cát', 'Mats cost less'), q('Tấm nệm to vậy có rẻ không?', 'Is such a big mat cheap?')]
            ],
            q('Nên không có nệm dày thì tuyệt đối đừng thử.', 'So without a thick mat, never try it.'),
            { svg: figP3, alt: q('Đống cát và tấm nệm xanh.', 'A heap of sand and a blue mat.') }),
          {
            id: 'p10hj-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nam giậm nhảy, rời đất với tốc độ thẳng đứng 4 m/s. Lấy g = 10 m/s². Trọng tâm lên thêm được bao nhiêu mét?', 'Nam leaves the ground at 4 m/s straight up. Take g = 10 m/s². How many metres does the centre of gravity rise?'),
            figure: { svg: figP4, alt: q('Người và mũi tên xanh lên.', 'A person and a green arrow up.') },
            answer: 0.8, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 1.6, feedback: q('Thiếu một nửa: động năng có số một phần hai ở trước.', 'A half is missing: kinetic energy has one half in front.') },
              { value: 0.2, feedback: q('Tốc độ phải bình phương.', 'The speed has to be squared.') }
            ],
            wrongFeedback: q('Động năng lúc rời đất biến thành gì khi lên tới đỉnh?', 'What does the energy of motion become at the top?'),
            hint: q('Lấy tốc độ bình phương chia cho hai lần g.', 'Speed squared, divided by twice g.'),
            explain: q('Khối lượng tự triệt tiêu, nên người nặng hay nhẹ cũng cùng công thức.', 'Mass cancels, so heavy or light the formula is the same.')
          },
          {
            id: 'p10hj-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú nhảy lưng qua xà: xếp thứ tự.', 'One backward high jump: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chạy đà theo đường cong', 'Run up along a curve') },
              { text: q('Giậm một chân bật lên', 'Spring off one foot') },
              { text: q('Ưỡn lưng trên xà', 'Arch over the bar') },
              { text: q('Rơi xuống nệm bằng vai', 'Land on the mat, shoulders first') }
            ],
            wrongFeedback: q('Lấy tốc độ trước hay ưỡn người trước?', 'Speed first, or arch first?'),
            hint: q('Chạy, giậm, ưỡn, rơi.', 'Run, spring, arch, land.'),
            explain: q('Cả bốn bước mất chưa tới vài giây.', 'All four take no more than a few seconds.')
          },
          mc('p10hj-p6', 'compute',
            q('Một người có trọng lượng 700 N. Nhờ tư thế tốt, trọng tâm phải nâng ít hơn 6 cm. Người đó đỡ tốn bao nhiêu năng lượng?', 'A jumper has a weight of 700 N. Good posture means the centre of gravity has to rise 6 cm less. How much energy is saved?'),
            [
              [q('42 J', '42 J'), q('Đổi ra mét rồi nhân với trọng lượng.', 'Change to metres, then multiply by the weight.'), true],
              [q('420 J', '420 J'), q('Con đổi 6 cm thành 0,6 m. Xem lại một mét có mấy cm.', 'You turned 6 cm into 0.6 m. How many cm in a metre?')],
              [q('117 J', '117 J'), q('Con chia thay vì nhân.', 'You divided when you should multiply.')],
              [q('706 J', '706 J'), q('Con cộng newton với cm, hai thứ khác nhau.', 'You added newtons to centimetres.')]
            ],
            q('Phần đỡ tốn đó đem dùng để vượt mức xà cao hơn.', 'What is saved can go into a higher bar.'),
            { svg: figP6, alt: q('Hai mức vạch đỏ và mũi tên lên.', 'Two red levels and an arrow up.') })
        ]
      },
      apply: {
        intro: q('Tấm nệm mỏng, đoàn tàu qua đồi, và bạn thấp nhất lớp.', 'A thin mat, a train on a hill and the shortest in class.'),
        questions: [
          mc('p10hj-a1', 'real-world',
            q('Giờ ra chơi, bạn dựng xà sau nhà thể chất, trải tấm nệm yoga mỏng, rủ cả nhóm nhảy ngửa như trên mạng. Con làm gì?', 'At break a friend sets up a bar behind the gym with a thin yoga mat and dares everyone to flop backwards like online. What do you do?'),
            [
              [q('Không nhảy, can bạn lại, xin thầy cô dạy trên nệm dày', 'Refuse, stop your friend, ask a teacher to coach you on a thick mat'), q('Rơi ngửa mà nền cứng có thể gãy cổ, liệt cả đời.', 'A backward fall on hard ground can break a neck for life.'), true],
              [q('Nhảy thử một lần thôi', 'Try it just once'), q('Gãy cổ thì cần mấy lần?', 'How many times does it take?')],
              [q('Chồng thêm vài cái áo', 'Pile on a few jackets'), q('Vài cái áo dày được bao nhiêu?', 'How thick are a few jackets?')],
              [q('Đứng quay phim, đặt tên “Siêu nhân đáp đất” rồi ngồi chờ xem có mấy ngàn lượt thích', 'Film it, call it “Superhero landing” and sit back to see how many thousand likes it gets'), q('Lượt thích có chữa được cổ không?', 'Can likes mend a neck?')]
            ],
            q('Ai ngã mà đau cổ, tê tay chân thì đừng đỡ dậy. Để nằm yên và gọi 115.', 'If someone falls and has neck pain or numb limbs, do not lift them. Keep them still and call 115.'),
            { svg: figA1, alt: q('Xà đỏ và tấm nệm rất mỏng.', 'A red bar and a very thin mat.') }),
          mc('p10hj-a2', 'connect',
            q('Đoàn tàu dài bò qua ngọn đồi nhỏ. Đầu tàu đã xuống dốc bên kia mà đuôi tàu chưa lên tới đỉnh. Giống điều gì trong bài?', 'A long train creeps over a small hill. Its engine is already going down while its tail has yet to reach the top. What in the lesson is this like?'),
            [
              [q('Nệm dày làm rơi êm', 'A mat softening the fall'), q('Đoàn tàu có đang rơi không?', 'Is the train falling?')],
              [q('Chạy đà theo vòng cung', 'The curved run-up'), q('Đường ray có uốn sang bên không?', 'Do the rails bend sideways?')],
              [q('Giơ tay thì điểm đó cao lên', 'Raised arms shifting the point up'), q('Đoàn tàu có đổi dáng tại chỗ không?', 'Is it posing on the spot?')],
              [q('Từng khúc lần lượt vượt chỗ cao nhất, nên tính trung bình cả khối chưa lúc nào lên tới mức đó', 'Piece by piece it crosses the highest place, so on average the whole never gets up to that level'), q('Lúc nào cũng có phần đang ở thấp hơn đỉnh.', 'At every moment some part is below the top.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đoàn tàu có đường ray đỡ, còn người nhảy thì đang bay tự do.', 'The picture breaks at one point: rails hold the train up, while a jumper is in free flight.'),
            { svg: figA2, alt: q('Đoàn tàu cam nằm vắt qua đỉnh đồi xanh.', 'An orange train lying across a green hilltop.') }),
          {
            id: 'p10hj-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thấp nhất lớp đăng kí đội nhảy cao. Vài bạn cười: “Lùn vậy nhảy qua cục gạch hả?” Bạn ấy định rút tên. Con nói gì?', 'The shortest in class signs up for the high-jump team. Some laugh, “At that height, will you clear a brick?” Your friend wants to withdraw. What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn thấp đứng cạnh hai bạn cao.', 'A short pupil beside two tall ones.') },
            points: [
              q('Chê chiều cao người khác là sai, nói thẳng với các bạn.', 'Mocking height is wrong; tell them so.'),
              q('Cao thì có lợi, nhưng kĩ thuật và tập luyện cũng quyết định.', 'Height helps, but technique and training count too.'),
              q('Rủ bạn tập thử với thầy, tự so với mình tuần trước.', 'Offer to train with the coach; compare with last week.')
            ],
            model: q('Con quay sang mấy bạn kia: “Cười chiều cao người ta kì lắm.” Rồi con nói với bạn: “Cao thì có lợi thiệt, mà bật khoẻ, ưỡn đúng lúc cũng ăn điểm. Mày thích thì cứ tập đi. Thứ ba tao đi chung, ghi lại mỗi tuần mày qua được mức nào.”', 'I turn to the others: “Laughing at height is mean.” Then to my friend: “Being tall helps, true, but a strong spring and good timing count as well. If you like it, train. I will come along on Tuesday and note what you clear each week.”'),
            explain: q('Nếu các bạn vẫn trêu hoài thì báo thầy cô. Đó không phải chuyện nhỏ.', 'If the teasing goes on, tell a teacher. It is not a small thing.')
          }
        ],
        mission: q('Xem lại một video nhảy cao, bấm dừng đúng lúc người ở trên xà. Vẽ dáng người ra giấy rồi đoán xem trọng tâm nằm đâu.', 'Watch a high-jump video and pause it when the jumper is over the bar. Sketch the shape and guess where the centre of gravity is.')
      },
      review: {
        cards: [
          { id: 'p10hj-r1', front: q('Trọng tâm là gì?', 'What is the centre of gravity?'), back: q('Điểm cân bằng chung của cả vật.', 'The balance point of the whole object.') },
          { id: 'p10hj-r2', front: q('Nó có thể nằm ngoài vật không?', 'Can it lie outside the object?'), back: q('Có, như ở bánh vòng.', 'Yes, as with a ring.') },
          { id: 'p10hj-r3', front: q('Trên không, vùng vẫy có lên thêm không?', 'Does thrashing in the air lift you?'), back: q('Không, chỉ đổi tư thế.', 'No, it just changes your pose.') },
          { id: 'p10hj-r4', front: q('Vì sao nhảy ngửa có lợi?', 'Why does going backwards help?'), back: q('Trọng tâm không cần lên cao bằng xà.', 'The centre need not get up to the bar.') },
          { id: 'p10hj-r5', front: q('Bạn ngã đau cổ thì làm gì?', 'A friend falls and has neck pain?'), back: q('Để nằm yên, gọi 115.', 'Keep them still and call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
