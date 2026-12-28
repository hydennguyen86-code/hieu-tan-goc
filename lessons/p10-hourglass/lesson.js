/* Lesson: p10-hourglass — Đồng hồ cát: ma sát nghỉ, áp suất chất lỏng, vách đỡ, lưu lượng, góc nghỉ (Vật lí 10, ma sát, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-hourglass/sand-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#b45309', SD = '#fcd34d', GL = '#e0f2fe', WT = '#60a5fa';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, c) { return '<path d="M' + (x - 26) + ',20 H' + (x + 26) + ' Q' + (x + 26) + ',48 ' + (x + 4) + ',62 Q' + (x + 26) + ',76 ' + (x + 26) + ',104 H' + (x - 26) + ' Q' + (x - 26) + ',76 ' + (x - 4) + ',62 Q' + (x - 26) + ',48 ' + (x - 26) + ',20 Z" fill="' + GL + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 21) + ',38 H' + (x + 21) + ' Q' + (x + 16) + ',52 ' + x + ',60 Q' + (x - 16) + ',52 ' + (x - 21) + ',38 Z" fill="' + c + '"/><path d="M' + (x - 21) + ',101 Q' + x + ',72 ' + (x + 21) + ',101 Z" fill="' + c + '"/>'; }
  function pile(x, y, w, h) { return '<path d="M' + (x - w) + ',' + y + ' L' + x + ',' + (y - h) + ' L' + (x + w) + ',' + y + ' Z" fill="' + SD + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(glass(76, WT) + glass(134, SD) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWater = mid(rect(56, 20, 34, 70, WT, 3) + path('M90,82 Q112,84 116,104', WT, 7) + rect(124, 60, 24, 30, WT, 3) + path('M148,84 Q156,88 156,104', WT, 4));
  var figGrip = mid([[72, 40], [104, 40], [136, 40], [88, 67], [120, 67], [104, 94]].map(function (p) { return ball(p[0], p[1], 15, SD); }).join(''));
  var figWall = mid(rect(76, 18, 56, 86, SD, 2) + path('M66,72 V34 M59,42 L66,33 L73,42', GN, 5) + path('M142,72 V34 M135,42 L142,33 L149,42', GN, 5));

  /* learning part 2 */
  var figNeck = mid(path('M58,20 L94,66 M150,20 L114,66', INK, 5) + [[104, 34], [90, 26], [118, 26], [104, 54], [104, 82], [104, 102]].map(function (p) { return ball(p[0], p[1], 6, SD); }).join('') + path('M128,78 V104 M121,96 L128,105 L135,96', GN, 4));
  var figWide = mid(path('M54,30 H70 M82,30 H98', INK, 6) + path('M76,38 V100', SD, 7) + path('M108,30 H116 M148,30 H156', INK, 6) + rect(118, 38, 28, 62, SD, 2, SD, 1));
  var figJam = mid(path('M56,22 L90,84 M152,22 L118,84', INK, 5) + ball(88, 48, 12, SD) + ball(104, 32, 12, SD) + ball(120, 48, 12, SD) + path('M97,94 L111,108 M111,94 L97,108', RD, 5));

  /* learning part 3 */
  var figPile = mid(pile(104, 100, 50, 32) + path('M80,16 V22 M104,14 V44 M97,36 L104,46 L111,36', DG, 4));
  var figSink = mid(rect(56, 50, 96, 54, SD, 3) + ball(104, 36, 11, '#fcd9b6') + path('M88,54 L78,34 M120,54 L130,34', '#fcd9b6', 7) + path('M66,64 V88 M59,80 L66,90 L73,80 M142,64 V88 M135,80 L142,90 L149,80', RD, 4));

  /* questions */
  var figC1 = card(rect(88, 14, 32, 70, SD, 2) + rect(66, 92, 76, 14, '#94a3b8', 3) + path('M62,40 H78 M130,40 H146', DG, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(glass(76, SD) + glass(134, '#d97706') + sep(172) + ques(286, 84), 126);
  var figP1 = card(ball(84, 66, 34, '#e2e8f0') + ball(74, 54, 6, GY) + ball(94, 78, 8, GY) + glass(146, SD) + sep(180) + ques(286, 84), 126);
  var figP2 = card(glass(104, '#f59e0b') + sep(172) + ques(286, 84), 126);
  var figP3 = card(pile(104, 100, 48, 32) + sep(172) + ques(286, 84), 126);
  var figP4 = card(glass(104, SD) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M54,60 H76 M84,60 H100', INK, 7) + path('M112,60 H116 M152,60 H158', INK, 7) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M54,40 H76 V104 H134 V40 H158 V110 H54 Z" fill="' + SD + '" stroke="' + INK + '" stroke-width="3"/>' + ball(105, 50, 12, '#fcd9b6') + rect(94, 66, 22, 32, '#60a5fa', 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M112,18 V46 M112,80 V108', INK, 7) + [[66, 40], [66, 64], [66, 88], [88, 52], [88, 76], [132, 63]].map(function (p) { return ball(p[0], p[1], 8, OR); }).join('') + sep(172) + ques(286, 84), 126);
  var figA3 = card(pile(104, 104, 50, 66) + ball(104, 22, 9, '#fcd9b6') + sep(172) + ques(286, 84), 126);
  var figSummary = figWall;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-hourglass',
    version: 1,
    minutes: 45,
    summary: q('Nước chảy yếu dần vì áp suất giảm theo mực nước. Cát có ma sát, tựa vào nhau và vào vách, nên chảy đều. Tốc độ do cái eo quyết định.', 'Water slows as its level and pressure drop. Sand has friction and leans on itself and the wall, so it flows steadily. The neck sets the pace.'),
    terms: [q('ma sát nghỉ', 'static friction'), q('áp suất', 'pressure'), q('lưu lượng', 'flow rate'), q('góc nghỉ', 'angle of repose')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thế giới quanh ta', verified: '2026-12-27', title: q('Vì sao đồng hồ cát chạy đều hơn đồng hồ nước?', 'Why sand clocks run steadier than water clocks (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YGwg7g9_CMQ' },
      { kind: 'video', lang: 'en', source: 'Unlatched Lab', verified: '2026-12-27', title: q('Vì sao đồng hồ cát chảy đều? (tiếng Anh)', 'Why does an hourglass keep a steady flow?'), url: 'https://www.youtube.com/watch?v=choEwcSkf5w' }
    ],
    steps: {
      hook: {
        scenario: q('Nam làm hai cái đồng hồ từ chai nhựa: một chai đựng nước, một chai đựng cát, cùng chảy qua một lỗ nhỏ. Mỗi phút Nam vạch một nét lên chai. Chai cát: các vạch cách đều nhau. Chai nước: mấy vạch đầu thưa, mấy vạch cuối sít rịt.', 'Nam makes two clocks from plastic bottles, one with water and one with sand, each running through a small hole. Every minute he marks the level. On the sand bottle the marks are evenly spaced. On the water bottle the first are far apart and the last crowd together.'),
        prompt: q('Sao cát chảy đều, còn nước thì không?', 'Why does sand run evenly and water not?'),
        figure: { svg: figHook, alt: q('Một đồng hồ nước, một đồng hồ cát.', 'A water clock and a sand clock.') },
        options: [
          { text: q('Vì cát nặng hơn nước', 'Sand is heavier than water') },
          { text: q('Vì cát khô, không làm ướt chai', 'Sand is dry and does not wet the bottle') },
          { text: q('Vì các hạt cát biết tựa vào nhau', 'Grains of sand can lean on each other') }
        ],
        answer: 2,
        reveal: q('Vì các hạt cát biết tựa vào nhau. Cột nước cao ép mạnh xuống lỗ, thấp dần thì ép yếu đi. Còn cát có ma sát: hạt này đỡ hạt kia, vách chai đỡ cả đám. Chỗ cái lỗ gần như không biết phía trên còn nhiều hay ít.', 'Grains of sand can lean on each other. A tall column of water presses hard on the hole, and a short one presses less. Sand has friction: grain props grain and the wall props them all. The hole hardly knows how much is left above.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-hourglass/sand-lab',
        tasks: [
          { id: 'p10hg-t1', auto: true, text: q('Mở Nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower. Get 4 cases right on the first guess.') },
          { id: 'p10hg-t2', auto: true, text: q('Mở Chơi cát an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe with sand. Get 4 cases right on the first guess.') },
          { id: 'p10hg-t3', auto: false, text: q('Cuộn tờ giấy thành phễu, cắt lỗ nhỏ, đổ gạo vào. Lấy tay gõ nhẹ khi gạo kẹt. Rồi đánh dấu.', 'Roll paper into a funnel with a small hole and pour in rice. Tap it when the rice jams. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nước ép, cát tựa', 'Water presses, sand leans'), items: [
              { svg: figWater, alt: q('Cột nước cao phun mạnh, cột thấp phun yếu.', 'A tall column squirting hard, a short one weakly.'), text: q('Nước càng sâu thì **áp suất** ở đáy càng lớn. Mực nước hạ xuống, dòng chảy **yếu dần**.', 'The deeper the water, the greater the **pressure** at the bottom. As the level falls, the flow **weakens**.') },
              { svg: figGrip, alt: q('Các hạt cát tròn chồng lên nhau.', 'Round grains stacked together.'), text: q('Hạt cát chạm nhau, có **ma sát nghỉ**. Chúng **chống đỡ** nhau, điều nước không làm được.', 'Sand grains touch and have **static friction**. They **prop each other up**, which water cannot do.') },
              { svg: figWall, alt: q('Ống cát với hai mũi tên lên ở vách.', 'A tube of sand with upward arrows at the walls.'), text: q('Cát còn tựa vào **vách**. Ma sát ở vách **gánh bớt** trọng lượng của cát phía trên.', 'Sand leans on the **walls** as well. Friction there **carries part** of the weight above.') }
          ] },
          { type: 'check', question: mc('p10hg-c1', 'predict',
            q('Một ống cao không đáy đứng sát trên cái cân, vách ống có giá giữ riêng. Đổ cát vào ống cao dần lên. Kim cân sẽ ra sao?', 'A tall open tube stands just above a scale, its wall held by its own stand. Sand is poured in, higher and higher. What does the scale do?'),
            [
              [q('Tăng đều mãi mãi', 'Climbs steadily for ever'), q('Có ai khác đang đỡ bớt cát không?', 'Is something else holding up some sand?')],
              [q('Tăng, rồi gần như đứng lại', 'Climbs, then nearly stops'), q('Cát ở trên tựa vào vách, nên cân không phải gánh thêm.', 'Sand higher up leans on the wall, so the scale carries no more.'), true],
              [q('Chỉ số không từ đầu tới cuối', 'Stays at zero all along'), q('Lớp cát đầu tiên nằm trên cái gì?', 'What does the first layer rest on?')],
              [q('Kim quay mấy vòng, chóng mặt quá nên cái cân xin nghỉ phép, ra biển nằm phơi nắng', 'The needle spins until the scale feels giddy, asks for a holiday and goes to lie on a beach'), q('Cái cân có biết xin nghỉ không?', 'Do scales take holidays?')]
            ],
            q('Người xây kho lúa phải tính chuyện này: vách kho chịu lực rất lớn, có khi nứt.', 'Builders of grain stores must allow for this: the walls carry huge loads and may crack.'),
            { svg: figC1, alt: q('Ống cát đứng trên cái cân.', 'A tube of sand above a scale.') }) },
          { type: 'chain', title: q('Cái eo cầm trịch', 'The neck is in charge'), items: [
              { svg: figNeck, alt: q('Hạt cát rơi qua cái eo hẹp.', 'Grains falling through a narrow neck.'), text: q('Hạt ngay miệng lỗ mất chỗ tựa thì **rơi**. Hạt kế lún xuống **thế chỗ**, đều đều như vậy.', 'Grains right at the hole lose their support and **fall**. The next ones **take their place**, at a steady pace.') },
              { svg: figWide, alt: q('Dòng cát mảnh và dòng cát rộng.', 'A thin stream and a wide stream.'), text: q('**Lưu lượng** tuỳ vào **bề rộng lỗ**. Lỗ rộng gấp đôi, cát chảy nhanh **hơn năm lần**.', '**Flow** depends on the **width of the hole**. Double the width and sand flows **over five times** faster.') },
              { svg: figJam, alt: q('Ba hạt kẹt thành vòm trên lỗ.', 'Three grains jammed in an arch.'), text: q('Lỗ chỉ rộng cỡ **vài hạt** thì hạt chống nhau thành **vòm**, cát **tắc lại**.', 'If the hole is just **a few grains** wide, they lock into an **arch** and the sand **jams**.') }
          ] },
          { type: 'check', question: mc('p10hg-c2', 'explain',
            q('Hai đồng hồ cát làm giống hệt nhau. Cái dùng nhiều năm nay chạy hết sớm hơn cái mới cất trong tủ. Vì sao?', 'Two hourglasses were made alike. The one used for years now runs out sooner than the one kept in a drawer. Why?'),
            [
              [q('Cát cũ nặng hơn', 'Old sand is heavier'), q('Hạt cát để lâu có tự nặng thêm không?', 'Do grains gain weight with age?')],
              [q('Nó quen việc rồi', 'It has had practice'), q('Thuỷ tinh có biết luyện tập không?', 'Can glass practise?')],
              [q('Cát chảy qua đã mài mòn chỗ eo', 'Passing sand has worn the neck away'), q('Eo rộng thêm một chút thôi là giờ giấc lệch ngay.', 'Even a slightly wider neck upsets the timing.'), true],
              [q('Nó lớn tuổi nên thích đi ngủ sớm, chạy lẹ cho xong rồi còn đánh răng và nghe kể chuyện', 'Being old, it likes an early night, so it hurries to finish, brush its teeth and hear a story'), q('Đồng hồ có răng để đánh không?', 'Has an hourglass got teeth?')]
            ],
            q('Hạt cát cọ nhau lâu ngày cũng mịn dần đi.', 'Over the years the grains also grind each other finer.'),
            { svg: figC2, alt: q('Hai đồng hồ cát.', 'Two hourglasses.') }) },
          { type: 'chain', title: q('Khi cát chảy như nước', 'When sand flows like water'), items: [
              { svg: figPile, alt: q('Đống cát hình nón.', 'A cone of sand.'), text: q('Cát khô đổ xuống thành hình **nón**. Độ dốc lớn nhất của nó gọi là **góc nghỉ**.', 'Dry sand poured down makes a **cone**. Its steepest slope is called the **angle of repose**.') },
              { svg: figSink, alt: q('Người chìm trong cát, mũi tên xuống.', 'A person sinking in sand, arrows down.'), text: q('Đứng yên, cát **đỡ** được người. Khi **đang chảy**, nó **không đỡ** nữa mà kéo người chìm xuống.', 'At rest, sand **holds** you up. While it is **flowing** it **cannot**, and it drags you down.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi hạt tròn, khô, đều nhau. Lúc gần hết, cát thật chảy nhanh lên một chút.', 'We take grains as round, dry and equal. Near the end, real sand speeds up a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ này là chất lỏng, hay là nhiều hạt tựa vào nhau?', 'Ask: is this a liquid, or many grains leaning on one another?') },
        keyPoints: [
          { svg: figWater, alt: q('Mực nước hạ thì nước chảy yếu dần.', 'As the level falls, water flows weaker.'), text: q('Vì áp suất giảm theo độ sâu.', 'Pressure drops with depth.') },
          { svg: figWall, alt: q('Cát tựa nhau và tựa vào vách.', 'Sand leans on itself and the wall.'), text: q('Nhờ ma sát nghỉ.', 'Thanks to static friction.') },
          { svg: figNeck, alt: q('Bề rộng cái eo quyết định lưu lượng.', 'The width of the neck sets the flow.'), text: q('Không phải cát còn nhiều hay ít.', 'Not how much sand is left.') }
        ],
        links: [
          { lesson: 'p10-friction', note: q('Con đã biết ma sát nghỉ giữ vật khỏi trượt. Trong đồng hồ cát, hàng ngàn hạt cùng giữ nhau bằng lực đó.', 'You know static friction stops things sliding. In an hourglass, thousands of grains hold one another with that force.') }
        ]
      },
      practice: {
        questions: [
          mc('p10hg-p1', 'find-error',
            q('Bạn nói: “Đem đồng hồ cát lên Mặt Trăng thì nó vẫn đo đúng như ở nhà.” Nhầm ở đâu?', 'A friend says, “Take an hourglass to the Moon and it will keep the same time as at home.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Cái gì kéo hạt cát xuống?', 'What pulls the grains down?')],
              [q('Phải nói là cát sẽ bay lên', 'It should say the sand flies up'), q('Trên đó đá có rơi xuống không?', 'Do rocks fall there?')],
              [q('Phải nói là cát chảy nhanh hơn', 'It should say it runs faster'), q('Trên đó nhảy cao hơn hay thấp hơn?', 'Do you jump higher or lower there?')],
              [q('Trên đó trọng lực yếu hơn nên cát rơi chậm, đồng hồ chạy lâu hơn', 'Gravity is weaker there, so sand falls slowly and the glass takes longer'), q('Đồng hồ cát đo giờ bằng trọng lực, đổi trọng lực là đổi giờ.', 'An hourglass keeps time by gravity; change that and you change the time.'), true]
            ],
            q('Đồng hồ pin thì không cần trọng lực nên lên đó vẫn đúng.', 'A battery watch needs no gravity, so it stays right.'),
            { svg: figP1, alt: q('Mặt Trăng và đồng hồ cát.', 'The Moon and an hourglass.') }),
          mc('p10hg-p2', 'what-if',
            q('Giả sử con đổ hết cát ra và thay bằng mật ong. Mật sẽ chảy qua cái eo thế nào?', 'Suppose you tip out the sand and fill the glass with honey. How does the honey run through the neck?'),
            [
              [q('Đều tăm tắp như cát', 'As steady as the sand'), q('Mật là hạt hay là chất lỏng?', 'Is honey grains or a liquid?')],
              [q('Càng về cuối càng nhanh', 'Faster and faster'), q('Mực mật thấp dần thì sức ép tăng hay giảm?', 'As the level falls, does the push grow or shrink?')],
              [q('Càng về cuối càng yếu', 'Weaker and weaker'), q('Chất lỏng hạ mực thì áp suất ở eo giảm theo.', 'As a liquid drops, the pressure at the neck drops too.'), true],
              [q('Chảy tới giữa thì đứng lại chờ đàn ong bay tới xin lại, hai bên cãi nhau tới tối', 'It stops halfway to wait for the bees to claim it back, and the two sides argue until dark'), q('Mật có biết đợi ai không?', 'Can honey wait for anyone?')]
            ],
            q('Đồng hồ nước thời xưa phải có bình tràn để giữ mực nước không đổi.', 'Ancient water clocks needed an overflow tank to keep the level fixed.'),
            { svg: figP2, alt: q('Đồng hồ chứa mật ong.', 'A glass filled with honey.') }),
          mc('p10hg-p3', 'explain',
            q('Đổ cát khô từ từ xuống sân, đống cát cao lên và rộng ra, mà sườn vẫn nghiêng gần như cũ. Vì sao nó không dốc đứng lên?', 'Pour dry sand slowly onto the ground. The heap grows taller and wider, yet its slope hardly changes. Why does it not get steeper?'),
            [
              [q('Vì gió thổi', 'The wind blows it'), q('Đổ trong phòng kín thì sao?', 'What about indoors?')],
              [q('Dốc hơn nữa thì ma sát không giữ nổi, hạt trượt xuống', 'Any steeper and friction cannot hold, so grains slide down'), q('Đống cát tự sửa độ dốc của nó sau mỗi lần trượt.', 'The heap corrects its own slope with every slide.'), true],
              [q('Vì cát sợ độ cao', 'Sand is afraid of heights'), q('Hạt cát có sợ được không?', 'Can sand feel fear?')],
              [q('Vì sân nghiêng', 'The ground is tilted'), q('Sân phẳng thì đống cát ra sao?', 'What about flat ground?')]
            ],
            q('Cát ẩm thì dính nhau nên con mới đắp được vách lâu đài thẳng đứng.', 'Damp sand sticks together, which is why castle walls can stand upright.'),
            { svg: figP3, alt: q('Đống cát hình nón.', 'A cone of sand.') }),
          {
            id: 'p10hg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một đồng hồ cát chứa 360 g cát. Mỗi giây có 0,4 g chảy qua eo. Sau bao nhiêu phút thì cát chảy hết?', 'An hourglass holds 360 g of sand. Each second 0.4 g passes the neck. After how many minutes is it empty?'),
            figure: { svg: figP4, alt: q('Đồng hồ cát.', 'An hourglass.') },
            answer: 15, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 900, feedback: q('Đó là số giây. Đổi ra phút nữa.', 'That is in seconds. Change it to minutes.') },
              { value: 144, feedback: q('Con nhân rồi. Muốn biết bao lâu thì làm phép gì?', 'You multiplied. Which operation tells how long?') }
            ],
            wrongFeedback: q('Tìm số giây trước.', 'Find the seconds first.'),
            hint: q('Lấy khối lượng cát chia cho lượng chảy mỗi giây, rồi đổi đơn vị.', 'Divide the mass by the flow each second, then change units.'),
            explain: q('Tính được gọn vậy là nhờ cát chảy đều.', 'The sum is this simple because sand flows steadily.')
          },
          {
            id: 'p10hg-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc lật đồng hồ cát, chuyện gì xảy ra? Xếp thứ tự.', 'You turn the hourglass over. What happens? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bầu đầy cát nằm ở trên', 'The full bulb is now on top') },
              { text: q('Hạt sát eo mất chỗ tựa, rơi xuống', 'Grains at the neck lose support and fall') },
              { text: q('Hạt phía trên lún xuống thế chỗ', 'Grains above sink to take their place') },
              { text: q('Đống cát nhọn cao dần ở dưới', 'A pointed heap grows below') }
            ],
            wrongFeedback: q('Hạt nào rơi trước: sát eo hay trên cùng?', 'Which falls first: grains at the neck or on top?'),
            hint: q('Lật, rơi, thế chỗ, chất đống.', 'Turn, fall, replace, heap.'),
            explain: q('Vì vậy mặt cát ở bầu trên lõm xuống thành cái phễu.', 'That is why the top surface dips into a funnel.')
          },
          mc('p10hg-p6', 'compute',
            q('Với cát, lưu lượng tỉ lệ với đường kính lỗ luỹ thừa 2,5. Lỗ rộng gấp 4 thì cát chảy nhanh gấp mấy lần?', 'For sand, flow grows as hole width to the power 2.5. If the hole is 4 times as wide, how many times faster does sand flow?'),
            [
              [q('32 lần', '32 times'), q('Bình phương lên, rồi nhân thêm căn bậc hai của tỉ số.', 'Square the ratio, then multiply by its square root.'), true],
              [q('10 lần', '10 times'), q('Luỹ thừa không phải là phép nhân.', 'A power is not a multiplication.')],
              [q('16 lần', '16 times'), q('Con mới tính theo diện tích.', 'You used just the area.')],
              [q('64 lần', '64 times'), q('Con dùng luỹ thừa ba rồi.', 'You used the third power.')]
            ],
            q('Lưu lượng tăng nhanh hơn cả diện tích, vì lỗ rộng thì hạt rơi cũng nhanh hơn.', 'Flow grows faster than area, since grains also fall faster through a wide hole.'),
            { svg: figP6, alt: q('Một lỗ hẹp và một lỗ rộng.', 'A narrow hole and a wide one.') })
        ]
      },
      apply: {
        intro: q('Cái hầm trên bãi biển, cổng trường giờ tan học, và đống cát ở công trường.', 'A bunker at the beach, the school gate at home time and a heap at a building site.'),
        questions: [
          mc('p10hg-a1', 'real-world',
            q('Ở bãi biển, em Nam đào hố sâu tới ngực rồi ngồi xổm dưới đáy, khoe “hầm bí mật”. Nam làm gì?', 'At the beach, Nam’s little brother digs a chest-deep hole and squats at the bottom of his “secret bunker”. What does Nam do?'),
            [
              [q('Kêu em leo ra liền, tránh giẫm mép hố, gọi người lớn tới lấp', 'Get him out at once, keep off the edge, call an adult to fill it in'), q('Vách cát sập chỉ trong vài giây và đè lên ngực.', 'A sand wall falls in seconds and presses on the chest.'), true],
              [q('Nhảy xuống chơi chung', 'Jump in and play too'), q('Thêm người thì vách hố chịu nổi không?', 'Can the wall take one more person?')],
              [q('Lấy cát lấp em lại cho vui', 'Bury him for a laugh'), q('Cát đè lên ngực thì thở bằng cách nào?', 'How do you breathe under sand?')],
              [q('Mua thêm rèm cửa, bàn ghế và cái ti vi nhỏ để trang trí hầm cho đẹp rồi mời cả nhà xuống ăn tối', 'Buy curtains, chairs and a small TV to do up the bunker, then invite the family down to dinner'), q('Trang trí có giữ được vách cát không?', 'Will furniture hold up the wall?')]
            ],
            q('Nếu lỡ sập: gọi 115 và 114, moi cát chỗ mặt và ngực trước, đừng cho ai đứng trên mép.', 'If it collapses: call 115 and 114, clear the face and chest first, and keep people off the edge.'),
            { svg: figA1, alt: q('Em bé ngồi trong hố cát.', 'A child in a sand hole.') }),
          mc('p10hg-a2', 'connect',
            q('Tan học, cả sân ùa về một cánh cổng hẹp. Sân đông thêm một lớp nữa, mà mỗi phút vẫn chừng đó bạn ra được. Giống điều gì trong bài?', 'School is out and everyone heads for one narrow gate. Another class joins the crowd, yet the same number get out each minute. What in the lesson is this like?'),
            [
              [q('Đống cát hình nón', 'A cone-shaped heap'), q('Ở đây có ai xếp thành hình nón không?', 'Is anyone piling into a cone?')],
              [q('Cát bị ẩm dính cục', 'Damp sand clumping'), q('Mấy bạn có dính vào nhau không?', 'Are the pupils stuck together?')],
              [q('Nước chảy yếu dần', 'Water slowing down'), q('Số người ra có giảm dần không?', 'Does the number leaving go down?')],
              [q('Chỗ hẹp quyết định tốc độ, chứ không phải số đang chờ phía sau', 'The narrow spot sets the pace, not the number waiting behind'), q('Muốn ra nhanh hơn thì phải mở cổng rộng hơn.', 'To speed up, open a wider gate.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hạt cát không biết đau, còn người bị xô thì có thể ngã. Đông thì đi chậm, đừng đẩy.', 'The picture breaks at one point: sand feels no pain, but people who are pushed may fall. In a crowd, slow down and do not shove.'),
            { svg: figA2, alt: q('Các bạn đi qua cổng hẹp.', 'Pupils going through a narrow gate.') }),
          {
            id: 'p10hg-a3', type: 'open', kind: 'explain',
            prompt: q('Xe ben vừa đổ một đống cát cao hơn đầu ở công trường gần nhà. Mấy bạn rủ con leo lên đỉnh nhảy xuống. Con nói gì?', 'A lorry has just tipped a sand heap taller than you at a building site. Friends want you to climb up and jump. What do you say?'),
            figure: { svg: figA3, alt: q('Bạn nhỏ trên đỉnh đống cát.', 'A child on top of a sand heap.') },
            points: [
              q('Sườn cát dễ trượt, có thể vùi người trong vài giây.', 'The slope may slide and bury someone in seconds.'),
              q('Công trường có xe lùi, đinh, sắt nhọn: không phải chỗ chơi.', 'Sites have reversing lorries, nails and sharp steel: no place to play.'),
              q('Rủ các bạn qua chỗ chơi khác, thấy ai kẹt thì gọi người lớn.', 'Suggest another place to play; fetch adults if anyone is trapped.')
            ],
            model: q('Con nói: “Thôi, đừng leo. Cát mới đổ nó tuột cái ào, vùi mình lúc nào không hay. Với lại xe ben lùi, bác tài đâu thấy tụi mình. Ra sân bóng đi, tới hố nhảy xa ở trường cũng nhảy cát đã lắm, mà cạn, có thầy coi. Ai lỡ leo rồi thì xuống từ từ nha.”', 'I say, “No, do not climb. Fresh sand goes with a whoosh and buries you before you know it. And a driver backing up cannot see us. Come to the football ground, or the long-jump pit at school: jumping there is great, it is shallow and a teacher watches. Anyone already up, come down slowly.”'),
            explain: q('Cát ở hố nhảy xa được trải mỏng và xới tơi nên vừa êm vừa an toàn.', 'Long-jump sand is spread thin and raked loose, so it is soft and safe.')
          }
        ],
        mission: q('Lấy hai chai nhựa giống nhau, đục nắp cùng một lỗ. Một chai nước, một chai muối khô. Cứ nửa phút vạch một nét. Vạch của chai nào cách đều?', 'Take two equal plastic bottles with the same hole in the caps. Fill one with water and one with dry salt. Mark the level every half minute. Whose marks are even?')
      },
      review: {
        cards: [
          { id: 'p10hg-r1', front: q('Vì sao nước chảy yếu dần?', 'Why does water slow down?'), back: q('Mực nước hạ thì áp suất ở đáy giảm.', 'As the level drops, so does the pressure.') },
          { id: 'p10hg-r2', front: q('Vì sao cát chảy đều?', 'Why does sand flow evenly?'), back: q('Hạt tựa nhau và tựa vách nhờ ma sát.', 'Grains lean on each other and the wall by friction.') },
          { id: 'p10hg-r3', front: q('Điều gì quyết định cát chảy nhanh hay chậm?', 'What sets how fast sand flows?'), back: q('Bề rộng của lỗ.', 'The width of the hole.') },
          { id: 'p10hg-r4', front: q('Góc nghỉ là gì?', 'What is the angle of repose?'), back: q('Độ dốc lớn nhất mà đống cát giữ được.', 'The steepest slope a heap can hold.') },
          { id: 'p10hg-r5', front: q('Vì sao hố cát sâu nguy hiểm?', 'Why are deep sand holes dangerous?'), back: q('Vách sập rất nhanh, đè ngực, không thở được.', 'Walls fall fast, press the chest and stop breathing.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
