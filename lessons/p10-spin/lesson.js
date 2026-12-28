/* Lesson: p10-spin — Máy giặt vắt: quán tính, lực hướng tâm, tiếp tuyến, lực li tâm, máy li tâm (Vật lí 10, chuyển động tròn, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-spin/drum-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', PK = '#f472b6', ST = '#e2e8f0', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 10) + ' Q' + (x + 10) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 10) + ',' + (y + 4) + ' ' + x + ',' + (y - 10) + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>'; }
  function drum(x, y, r) { return ball(x, y, r, ST) + ball(x, y, 4, INK); }
  function washer(x, y) { return rect(x - 34, y - 42, 68, 88, WH, 6) + path('M' + (x - 34) + ',' + (y - 24) + ' H' + (x + 34), INK, 3) + ball(x, y + 10, 24, '#bae6fd') + ball(x + 22, y - 33, 4, RD); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(washer(104, 60) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figStraight = mid(ball(68, 62, 10, BL) + path('M86,62 H150 M139,52 L151,62 L139,72', DG, 5));
  var figWall = mid(drum(104, 62, 46) + rect(66, 50, 14, 24, PK, 4) + path('M86,62 H97 M91,55 L98,62 L91,69', RD, 4));
  var figHole = mid(path('M60,20 Q132,62 60,104', INK, 6) + rect(88, 54, 14, 16, '#f8fafc', 1, '#f8fafc', 1) + drop(114, 48) + path('M114,38 V20 M106,29 L114,19 L122,29', BL, 5));

  /* learning part 2 */
  var figFast = mid(drum(104, 62, 30) + path('M64,62 Q64,22 104,22 M96,14 L105,22 L96,30', RD, 5) + path('M144,62 Q144,102 104,102 M112,94 L103,102 L112,110', RD, 5));
  var figSquare = mid(rect(66, 84, 22, 20, '#fecaca', 2) + rect(116, 24, 22, 80, '#fecaca', 2) + path('M56,104 H152 M116,84 H138 M116,64 H138 M116,44 H138', INK, 3));
  var figFrame = mid(drum(104, 62, 46) + ball(76, 50, 8, SK) + path('M76,58 V74 M76,64 L66,68', INK, 4) + path('M110,38 H132 M124,30 L133,38 L124,46', '#94a3b8', 4));

  /* learning part 3 */
  var figBlood = mid(rect(74, 16, 24, 90, '#fef3c7', 10) + rect(74, 64, 24, 42, RD, 10) + path('M122,28 V94 M113,82 L122,95 L131,82', DG, 5));
  var figLeft = mid(path('M58,40 Q104,20 150,40 M58,64 Q104,44 150,64 M58,88 Q104,68 150,88', PK, 7) + ball(82, 46, 4, BL) + ball(120, 46, 4, BL) + ball(96, 68, 4, BL) + ball(134, 70, 4, BL));

  /* questions */
  var figC1 = card(drum(104, 62, 44) + sep(172) + ques(286, 84), 126);
  var figC2 = card(drum(104, 62, 44) + '<path d="M66,48 Q62,76 84,94 Q92,74 82,50 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(drum(88, 66, 34) + drop(142, 40) + sep(172) + ques(286, 84), 126);
  var figP2 = card(washer(104, 60) + ball(60, 24, 3, YL) + ball(152, 32, 3, YL) + ball(152, 96, 3, YL) + ball(58, 88, 3, YL) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M62,46 H146 L132,100 H76 Z" fill="' + ST + '" stroke="' + INK + '" stroke-width="3"/><path d="M80,44 Q86,18 104,28 Q124,18 128,44 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(drum(104, 62, 44) + path('M112,62 H140', RD, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M84,26 L62,44 L72,58 L80,52 V94 H128 V52 L136,58 L146,44 L124,26 Q104,38 84,26 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + drop(94, 110) + drop(116, 110) + sep(172) + ques(286, 84), 126);
  var figA1 = card(washer(98, 60) + path('M54,36 L46,30 M54,62 H44 M54,86 L46,94 M144,36 L152,30 M144,62 H154 M144,86 L152,94', OR, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card([[68, 80], [82, 52], [108, 40]].map(function (p) { return ball(p[0], p[1], 9, SK); }).join('') + path('M73,72 L78,61 M91,48 L99,44', INK, 4) + ball(142, 44, 9, SK) + sep(172) + ques(286, 84), 126);
  var figA3 = card('<ellipse cx="104" cy="76" rx="48" ry="16" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M72,74 V44 H136 V74 M104,44 V74', DG, 5) + path('M104,94 V108', INK, 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figHole;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-spin',
    version: 1,
    minutes: 45,
    summary: q('Vách lồng giữ quần áo đi vòng tròn bằng lực hướng tâm. Ở chỗ lỗ, không gì giữ nổi nước, nên nó đi tiếp theo tiếp tuyến ra ngoài.', 'The drum wall keeps clothes circling with a centripetal force. At the holes nothing can hold the water, so it carries on along the tangent.'),
    terms: [q('lực hướng tâm', 'centripetal force'), q('tiếp tuyến', 'tangent'), q('quán tính', 'inertia'), q('máy li tâm', 'centrifuge')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Lực quán tính trong đời sống', 'Inertial forces in daily life (Vietnamese)'), url: 'https://www.youtube.com/watch?v=eVzYORP-SxE' },
      { kind: 'video', lang: 'en', source: 'How It Actually Works', verified: '2026-12-27', title: q('Máy giặt vắt nước ra sao? (tiếng Anh)', 'How a washing machine spins water out'), url: 'https://www.youtube.com/watch?v=fzLKUBw7XGA' }
    ],
    steps: {
      hook: {
        scenario: q('Tới phiên Nam lấy đồ trong máy giặt. Mở nắp ra, Nam ngạc nhiên: quần áo dính sát vách lồng thành một vòng tròn, chính giữa trống trơn. Sờ vô chỉ còn âm ẩm. Mà máy này đâu có sấy, cũng không có bàn tay nào vắt.', 'It is Nam’s turn to empty the washing machine. He opens the lid and stares: the clothes are stuck round the wall in a ring, with nothing in the middle. They feel barely damp. Yet this machine has no dryer, and no hands to wring them.'),
        prompt: q('Nước trong quần áo thoát ra cách nào?', 'How did the water get out of the clothes?'),
        figure: { svg: figHook, alt: q('Cái máy giặt cửa tròn.', 'A washing machine with a round door.') },
        options: [
          { text: q('Lồng nóng lên làm nước bay hơi', 'The drum heated up and dried it') },
          { text: q('Lồng co lại, bóp quần áo', 'The drum shrank and squeezed them') },
          { text: q('Lồng quay, giữ được áo mà không giữ được nước', 'The spinning drum held the cloth but not the water') }
        ],
        answer: 2,
        reveal: q('Lồng quay, giữ được áo mà không giữ được nước. Mọi thứ đang chuyển động đều muốn đi thẳng. Vách lồng chặn áo lại, bắt nó đi vòng. Nhưng vách có cả ngàn cái lỗ nhỏ. Giọt nước gặp lỗ thì không còn gì chặn, thế là đi thẳng luôn ra ngoài.', 'The spinning drum held the cloth but not the water. Everything that moves tends to go straight. The wall blocks the clothes and makes them circle. But the wall has a thousand little holes. A drop that meets one finds nothing in its way, so straight on it goes.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-spin/drum-lab',
        tasks: [
          { id: 'p10ws-t1', auto: true, text: q('Mở Khô hơn hay ướt hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Drier or wetter. Get 4 cases right on the first guess.') },
          { id: 'p10ws-t2', auto: true, text: q('Mở An toàn bên máy quay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe near spinning things. Get 4 cases right on the first guess.') },
          { id: 'p10ws-t3', auto: false, text: q('Bỏ vài hột đậu vào cái tô tròn, xoay tô đều tay trên bàn. Đậu nằm ở giữa hay chạy ra sát thành? Rồi đánh dấu.', 'Put a few beans in a round bowl and swirl it steadily on the table. Do they stay in the middle or run to the side? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai giữ, ai không giữ', 'Who is held and who is not'), items: [
              { svg: figStraight, alt: q('Quả cầu xanh và mũi tên thẳng.', 'A blue ball with a straight arrow.'), text: q('Vật đang chuyển động mà **không bị lực nào** tác dụng thì cứ **đi thẳng đều**. Đó là **quán tính**.', 'A moving object with **no force** on it keeps going **straight and steady**. That is **inertia**.') },
              { svg: figWall, alt: q('Miếng vải ở vách lồng, mũi tên đỏ chỉ vào tâm.', 'Cloth at the drum wall with a red arrow to the centre.'), text: q('Vách lồng **đẩy áo vào phía tâm**. Lực đó đóng vai **lực hướng tâm**, F = mω²r, bắt áo đi vòng tròn.', 'The wall **pushes the cloth towards the centre**. That push is the **centripetal force**, F = mω²r, which keeps it circling.') },
              { svg: figHole, alt: q('Giọt nước ở chỗ hở của vách, mũi tên đi thẳng.', 'A drop at a gap in the wall with a straight arrow.'), text: q('Nước bám vào sợi vải khá yếu. Ngay chỗ **lỗ**, sức bám đó **không đủ làm lực hướng tâm**, nước rời đi.', 'Water clings to cloth weakly. At a **hole**, that grip is **not enough for the centripetal force**, so the water leaves.') }
          ] },
          { type: 'check', question: mc('p10ws-c1', 'predict',
            q('Có người lấy keo bịt kín hết các lỗ trên lồng giặt, rồi cho vắt thật lâu. Mở ra, quần áo thế nào?', 'Someone glues shut every hole in the drum, then runs a long spin. How are the clothes when it opens?'),
            [
              [q('Khô ran', 'Bone dry'), q('Nước đi ra bằng đường nào?', 'Which way would the water get out?')],
              [q('Vẫn sũng nước', 'Still soaking'), q('Nước cũng bị vách chặn lại như áo, nên không đi đâu được.', 'The wall now holds the water in just as it holds the shirt.'), true],
              [q('Biến mất', 'Gone'), q('Vải có lọt qua vách thép không?', 'Can cloth pass through a steel wall?')],
              [q('Mấy cái áo chóng mặt quá, đứng dậy đi loạng choạng rồi nằm vật ra giường', 'The shirts are so dizzy that they stagger off and flop onto the bed'), q('Áo có biết chóng mặt không?', 'Can a shirt feel dizzy?')]
            ],
            q('Vì vậy lỗ lồng giặt mà nghẹt cặn thì đồ vắt hoài vẫn ướt.', 'So if the holes clog with grime, clothes stay wet however long you spin.'),
            { svg: figC1, alt: q('Lồng giặt không có lỗ.', 'A drum with no holes.') }) },
          { type: 'chain', title: q('Quay nhanh cỡ nào?', 'How fast is fast?'), items: [
              { svg: figFast, alt: q('Lồng quay có hai mũi tên vòng.', 'A drum with two curved arrows.'), text: q('Lúc vắt, lồng quay **hàng trăm tới hơn ngàn vòng mỗi phút**. Gia tốc ở vách gấp **g hàng trăm lần**.', 'In the spin the drum makes **hundreds to over a thousand turns a minute**. At the wall the acceleration is **hundreds of times g**.') },
              { svg: figSquare, alt: q('Một ô bên trái, bốn ô chồng lên bên phải.', 'One block on the left, four stacked on the right.'), text: q('Lực cần để giữ tỉ lệ với **bình phương** tốc độ góc. Quay nhanh **gấp đôi**, cần lực **gấp bốn**.', 'The force needed grows with the **square** of the angular speed. **Double** the speed takes **four times** the force.') },
              { svg: figFrame, alt: q('Người nhỏ đứng trong lồng, mũi tên xám.', 'A tiny person in the drum with a grey arrow.'), text: q('Người tí hon đứng trong lồng thấy mình bị ép ra. Đó là **lực li tâm**, một **lực quán tính** của hệ quay.', 'A tiny rider inside feels pressed outwards. That is **centrifugal force**, an **inertial force** in the turning frame.') }
          ] },
          { type: 'check', question: mc('p10ws-c2', 'explain',
            q('Cái mền ướt dồn cục một bên lồng. Lúc vắt, cả cái máy rung đùng đùng, nhích khỏi chỗ. Vì sao?', 'A wet blanket bunches up on one side. During the spin the whole machine thumps and creeps across the floor. Why?'),
            [
              [q('Mền làm máy bị lạnh', 'The blanket chills the machine'), q('Lạnh có làm máy nhảy không?', 'Does cold make a machine jump?')],
              [q('Nước chảy ngược lên động cơ', 'Water runs back up to the motor'), q('Nước có tự chảy lên cao không?', 'Does water flow uphill by itself?')],
              [q('Bên nặng cần lực giữ lớn hơn, nên mỗi vòng lồng bị giật về phía đó', 'The heavy side needs more holding force, so each turn yanks the drum that way'), q('Đổi hướng liên tục theo vòng quay thành ra rung.', 'The pull keeps changing direction as it turns, and that is the shaking.'), true],
              [q('Cái mền sợ độ cao nên vùng vẫy đòi xuống, còn cái máy thì cố dỗ dành nó', 'The blanket is afraid of heights and struggles to get down while the machine tries to soothe it'), q('Mền có biết sợ không?', 'Can a blanket be afraid?')]
            ],
            q('Máy mới tự dò độ lệch rồi trộn đồ lại trước khi vắt.', 'Newer machines sense the imbalance and shuffle the load before spinning.'),
            { svg: figC2, alt: q('Lồng giặt có cục mền dồn một bên.', 'A drum with a blanket bunched on one side.') }) },
          { type: 'chain', title: q('Quay để tách', 'Spinning to separate'), items: [
              { svg: figBlood, alt: q('Ống nghiệm có phần đỏ ở đáy.', 'A tube with red at the bottom.'), text: q('**Máy li tâm** quay ống máu rất nhanh. **Hồng cầu nặng hơn** dồn xuống đáy, huyết tương vàng ở trên.', 'A **centrifuge** spins blood tubes very fast. **Denser red cells** pack at the bottom, with yellow plasma above.') },
              { svg: figLeft, alt: q('Các sợi vải có chấm nước xanh.', 'Cloth fibres with blue water dots.'), text: q('Vắt mấy cũng **còn ẩm**: phần nước nằm sâu trong sợi bám rất chặt. Phần đó phải nhờ **bay hơi**.', 'However long you spin, it stays **damp**: water deep in the fibres clings hard. That part must **evaporate**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi áo nằm yên trên vách. Thật ra vải còn bị ép dẹp, tự vắt bớt nước vào nhau.', 'We treat the cloth as resting on the wall. In fact it is also squashed, wringing some water out of itself.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì đang kéo vật này vào tâm, và nếu mất nó thì vật đi đâu?', 'Ask: what is pulling this towards the centre, and where would it go without it?') },
        keyPoints: [
          { svg: figWall, alt: q('Vách đẩy áo vào tâm.', 'The wall pushes cloth to the centre.'), text: q('Đó là lực hướng tâm.', 'That is the centripetal force.') },
          { svg: figHole, alt: q('Ở lỗ, nước đi tiếp theo tiếp tuyến.', 'At a hole, water goes on along the tangent.'), text: q('Không có gì đẩy nó ra.', 'Nothing pushes it out.') },
          { svg: figSquare, alt: q('Quay nhanh gấp đôi, lực gấp bốn.', 'Double the speed, four times the force.'), text: q('Vì vậy trò quay nhanh rất dễ văng.', 'So fast rides throw people off.') }
        ],
        links: [
          { lesson: 'p10-circular', note: q('Con đã biết đi vòng tròn thì cần lực hướng tâm. Máy giặt cho thấy chuyện gì xảy ra khi lực đó thiếu.', 'You know moving in a circle takes a centripetal force. A washing machine shows what happens when there is not enough.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ws-p1', 'find-error',
            q('Đứng ngoài nhìn, bạn nói: “Có một lực đẩy giọt nước từ tâm lồng bắn thẳng ra.” Nhầm ở đâu?', 'Watching from outside, a friend says, “A force shoots each drop straight out from the centre.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vật gì đang chạm vào giọt nước để đẩy nó ra?', 'What is touching the drop to push it out?')],
              [q('Phải nói là lực đó kéo xuống đất', 'It should say the force pulls to the ground'), q('Lực kéo xuống thì nước bay ngang được không?', 'Would that send water sideways?')],
              [q('Phải nói là quạt thổi nó ra', 'It should say a fan blows it out'), q('Trong lồng có quạt không?', 'Is there a fan in the drum?')],
              [q('Không ai đẩy cả; hết bị giữ, giọt nước đi tiếp theo hướng đang bay, dọc mép lồng', 'Nothing pushes it; once free, the drop keeps the way it was moving, along the rim'), q('Đó là đường tiếp tuyến với vòng tròn.', 'That line is the tangent to the circle.'), true]
            ],
            q('Bùn văng từ bánh xe đạp cũng bay theo tiếp tuyến, vì vậy xe cần vè chắn.', 'Mud leaves a bicycle wheel along the tangent too, so bikes need mudguards.'),
            { svg: figP1, alt: q('Lồng giặt và giọt nước bên ngoài.', 'A drum with a drop outside.') }),
          mc('p10ws-p2', 'what-if',
            q('Giả sử đem máy giặt lên trạm vũ trụ, nơi mọi thứ lơ lửng. Lồng có vắt được quần áo không?', 'Suppose a washing machine is taken to a space station, where everything floats. Can its drum still wring out clothes?'),
            [
              [q('Không, vì mất trọng lượng', 'No, as there is no weight'), q('Nước rời lồng nhờ trọng lượng hay nhờ quay?', 'Does water leave by weight or by spinning?')],
              [q('Không, vì không có không khí', 'No, as there is no air'), q('Trong trạm có không khí cho người thở không?', 'Is there air for people in a station?')],
              [q('Được, vì nước rời áo là nhờ lồng quay', 'Yes, since it is the spinning that parts water from cloth'), q('Giọt nước vẫn muốn đi thẳng dù có trọng lượng hay không.', 'A drop still tends to go straight, weight or no weight.'), true],
              [q('Được, nhưng quần áo sẽ bay ra ngoài đi dạo một vòng Mặt Trăng rồi mới về', 'Yes, but the clothes would pop out for a stroll round the Moon before coming home'), q('Áo có tự mở cửa máy được không?', 'Can a shirt open the door?')]
            ],
            q('Nước văng ra thì phải có chỗ hứng, nếu không nó trôi lơ lửng khắp trạm.', 'The water must be caught, though, or it would float all over the station.'),
            { svg: figP2, alt: q('Máy giặt giữa những ngôi sao.', 'A washing machine among stars.') }),
          mc('p10ws-p3', 'explain',
            q('Rổ quay rau làm rau ráo nước mà lá không dập, còn lấy tay vắt thì rau nát. Vì sao?', 'A salad spinner dries leaves without bruising them, while squeezing by hand crushes them. Why?'),
            [
              [q('Rổ quay làm rau lạnh đi', 'The spinner chills the leaves'), q('Lạnh có làm nước rời lá không?', 'Does cold make water leave?')],
              [q('Rổ chỉ tựa nhẹ vào lá, còn nước tự rời đi qua khe', 'The basket just rests against the leaves, while the water leaves through the gaps'), q('Không có bàn tay nào bóp vào lá.', 'No hand is crushing the leaves.'), true],
              [q('Rau thích đi đu quay', 'Leaves love a roundabout'), q('Rau có biết thích không?', 'Can leaves like things?')],
              [q('Tay có muối', 'Hands are salty'), q('Rửa tay sạch rồi vắt thì rau có nát không?', 'Would clean hands not crush them?')]
            ],
            q('Rau ráo nước thì nước trộn bám đều hơn, ăn ngon hơn.', 'Dry leaves hold dressing better and taste nicer.'),
            { svg: figP3, alt: q('Rổ quay rau có lá xanh.', 'A salad spinner with green leaves.') }),
          {
            id: 'p10ws-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lồng giặt bán kính 0,25 m quay với tốc độ góc 80 rad/s. Gia tốc hướng tâm ở vách gấp bao nhiêu lần g? Lấy g = 10 m/s².', 'A drum of radius 0.25 m turns at 80 rad/s. How many times g is the centripetal acceleration at its wall? Take g = 10 m/s².'),
            figure: { svg: figP4, alt: q('Lồng giặt có bán kính màu đỏ.', 'A drum with its radius in red.') },
            answer: 160, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 1600, feedback: q('Đó là gia tốc tính bằng m/s². Còn so với g nữa.', 'That is the acceleration in m/s². Now compare it with g.') },
              { value: 2, feedback: q('Con quên bình phương tốc độ góc.', 'You forgot to square the angular speed.') }
            ],
            wrongFeedback: q('Gia tốc hướng tâm bằng bình phương tốc độ góc nhân bán kính.', 'It is the angular speed squared times the radius.'),
            hint: q('Tính gia tốc trước, rồi chia cho g.', 'Find the acceleration, then divide by g.'),
            explain: q('Ở vách lồng, chiếc áo ướt “nặng” như một người lớn.', 'At the wall, a wet shirt “weighs” as much as a grown-up.')
          },
          {
            id: 'p10ws-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện gì xảy ra trong lúc vắt? Xếp thứ tự.', 'What happens during the spin? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lồng bắt đầu quay', 'The drum starts to turn') },
              { text: q('Quần áo dạt ra, ép vào vách', 'Clothes move out and press on the wall') },
              { text: q('Nước chui qua lỗ, văng vào thùng ngoài', 'Water slips through the holes into the outer tub') },
              { text: q('Máy bơm đẩy nước ra ống xả', 'A pump sends the water down the drain') }
            ],
            wrongFeedback: q('Bơm có gì để đẩy khi nước chưa ra khỏi lồng?', 'What could the pump move before water leaves the drum?'),
            hint: q('Quay, ép vách, qua lỗ, ra ống.', 'Turn, press, through, drain.'),
            explain: q('Vì vậy ống xả bị gập là máy báo lỗi.', 'That is why a kinked hose makes the machine complain.')
          },
          mc('p10ws-p6', 'compute',
            q('Cái áo khô nặng 500 g. Giặt xong nó nặng 1 400 g. Vắt lấy đi hai phần ba lượng nước. Giờ áo nặng bao nhiêu?', 'A dry shirt weighs 500 g. After washing it weighs 1,400 g. Spinning removes two thirds of the water. What does it weigh now?'),
            [
              [q('800 g', '800 g'), q('Tính lượng nước, giữ lại một phần ba, rồi cộng với áo khô.', 'Find the water, keep one third, then add the dry shirt.'), true],
              [q('300 g', '300 g'), q('Đó là phần nước còn lại. Cái áo đâu?', 'That is the water left. Where is the shirt?')],
              [q('1 100 g', '1,100 g'), q('Con giữ lại hai phần ba. Đề nói phần đó bị lấy đi.', 'You kept two thirds. That part is removed.')],
              [q('600 g', '600 g'), q('Đó là lượng nước đã bị vắt ra.', 'That is the water spun out.')]
            ],
            q('Vắt kĩ thì phơi mau khô, máy sấy cũng đỡ tốn điện.', 'A good spin means faster drying and a smaller bill for the dryer.'),
            { svg: figP6, alt: q('Cái áo đang nhỏ nước.', 'A dripping shirt.') })
        ]
      },
      apply: {
        intro: q('Cái máy giặt rung ầm ầm, trò nắm tay quay vòng, và cái đu quay chạy bằng xe máy.', 'A banging washing machine, a swinging line of friends and a roundabout driven by a motorbike.'),
        questions: [
          mc('p10ws-a1', 'real-world',
            q('Máy đang vắt thì rung ầm ầm. Em con chạy tới tính mở nắp, thò tay kéo cái mền cho cân. Con làm gì?', 'Mid-spin the machine starts banging. Your little brother runs over to lift the lid and tug the blanket straight. What do you do?'),
            [
              [q('Cản em, bấm dừng, đợi lồng đứng hẳn rồi nhờ người lớn dàn lại đồ', 'Stop him, press stop, wait until the drum is still, then get an adult to spread the load'), q('Lồng đang quay mà vướng tay là gãy tay.', 'A hand caught in a turning drum can be broken.'), true],
              [q('Để em làm cho lẹ', 'Let him, it is quicker'), q('Tay em nhanh hơn lồng quay không?', 'Is his hand faster than the drum?')],
              [q('Lấy cây chổi chọc vào lồng', 'Poke a broom into the drum'), q('Cây chổi vướng vào thì bật đi đâu?', 'Where would a caught broom fly?')],
              [q('Cả nhà leo lên ngồi trên nóc máy cho nó nặng, rồi hát chung cho đỡ ồn', 'Have the whole family sit on top to weigh it down and sing very loudly to drown the noise'), q('Máy đang rung, người ngồi trên có té không?', 'Could riders fall off a shaking machine?')]
            ],
            q('Nhiều máy tự khoá nắp khi vắt. Khoá hư thì phải sửa, đừng chèn cho máy chạy.', 'Many machines lock the lid while spinning. If the lock breaks, get it repaired; never jam it.'),
            { svg: figA1, alt: q('Máy giặt đang rung.', 'A shaking washing machine.') }),
          mc('p10ws-a2', 'connect',
            q('Cả nhóm nắm tay thành hàng, chạy quay vòng thật nhanh. Bạn cuối hàng tuột tay, chạy vọt ra bãi cỏ. Giống điều gì trong bài?', 'Friends join hands in a line and swing round fast. The last one loses their grip and goes running off across the grass. What in the lesson is this like?'),
            [
              [q('Hồng cầu dồn xuống đáy ống', 'Red cells gathering at the bottom of a tube'), q('Có ai bị dồn xuống đáy không?', 'Is anyone pushed to a bottom?')],
              [q('Quay nhanh gấp đôi, lực gấp bốn', 'Double speed, four times the force'), q('Ví dụ này có so hai tốc độ không?', 'Does this compare two speeds?')],
              [q('Mền dồn cục một bên', 'A blanket bunched to one side'), q('Có bên nào nặng hơn được nhắc tới không?', 'Is a heavier side mentioned?')],
              [q('Giọt nước gặp cái lỗ: chỗ dựa mất đi, thế là nó rời vòng tròn', 'A drop meeting a hole: its support is gone, so it leaves the circle'), q('Bàn tay bạn đóng vai vách lồng.', 'Your hand plays the part of the wall.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn tự chạy bằng chân, còn giọt nước chỉ trôi theo quán tính.', 'The picture breaks at one point: your friend runs on their own legs, while the drop just coasts.'),
            { svg: figA2, alt: q('Ba bạn nắm tay, một bạn tuột ra.', 'Three friends holding hands and one flying off.') }),
          {
            id: 'p10ws-a3', type: 'open', kind: 'explain',
            prompt: q('Ở công viên, mấy anh lớn kề bánh xe máy vào cái đu quay để nó quay cực nhanh, rủ con leo lên. Con nói gì?', 'In the park some older boys press a motorbike wheel against the roundabout to spin it madly. They invite you on. What do you say?'),
            figure: { svg: figA3, alt: q('Đu quay tròn trong công viên.', 'A playground roundabout.') },
            points: [
              q('Không lên, và rủ bạn mình đi chỗ khác.', 'Stay off, and get your friends away too.'),
              q('Quay nhanh gấp đôi thì tay phải giữ lực gấp bốn; tuột là văng, đập đầu.', 'Twice as fast needs four times the grip; slip and you fly off, head first.'),
              q('Máu dồn lên đầu hay xuống chân, có người ngất, hư mắt, tổn thương não.', 'Blood is forced to head or feet; people have fainted or hurt eyes and brain.')
            ],
            model: q('Con nói: “Em không lên đâu, mấy anh dừng lại đi! Quay nhanh gấp đôi là tay phải giữ gấp bốn, ai giữ nổi? Văng ra là đập đầu.” Con kéo bạn ra xa rồi gọi chú bảo vệ. Có ai văng ra mà nằm im thì đừng dựng dậy, gọi 115 liền.', 'I say, “I am not getting on, and please stop! Twice the speed takes four times the grip. Who could hold that? You would fly off and hit your head.” I pull my friends away and fetch the park guard. If someone is thrown off and lies still, do not sit them up; call 115 at once.'),
            explain: q('Trò quay vui là trò mình còn tự dừng được.', 'A good spin is one you can still stop yourself.')
          }
        ],
        mission: q('Cột khăn mặt ướt vào sợi dây, ra sân trống, đứng xa mọi người. Quay chậm rồi quay nhanh. Lúc nào nước văng nhiều? Vệt nước trên sân chỉ hướng nào?', 'Tie a wet face cloth to a string and stand in an empty yard, far from others. Whirl it slowly, then fast. When does more water fly? Which way do the streaks point?')
      },
      review: {
        cards: [
          { id: 'p10ws-r1', front: q('Lực nào giữ áo đi vòng trong lồng?', 'What keeps clothes circling in the drum?'), back: q('Vách lồng đẩy vào tâm: lực hướng tâm.', 'The wall pushing to the centre: the centripetal force.') },
          { id: 'p10ws-r2', front: q('Nước rời lồng theo hướng nào?', 'Which way does water leave the drum?'), back: q('Theo tiếp tuyến của vòng tròn.', 'Along the tangent to the circle.') },
          { id: 'p10ws-r3', front: q('Quay nhanh gấp đôi thì lực cần gấp mấy?', 'Double the speed: how much more force?'), back: q('Gấp bốn lần.', 'Four times.') },
          { id: 'p10ws-r4', front: q('Lực li tâm là gì?', 'What is centrifugal force?'), back: q('Lực quán tính khi đứng trong hệ quay.', 'An inertial force felt in a turning frame.') },
          { id: 'p10ws-r5', front: q('Khi nào được mở máy giặt?', 'When may you open the machine?'), back: q('Khi lồng đã đứng yên hẳn.', 'When the drum is completely still.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
