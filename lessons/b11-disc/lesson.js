/* Lesson: b11-disc — Đĩa đệm: nhân nhầy, vòng sợi, thoát vị, rễ thần kinh, giữ lưng (Sinh học 11, xương, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-disc/disc-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BO = '#fef3c7', DI = '#7dd3fc', BR = '#92400e', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function oval(x, y, a, b, c, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (k || 3) + '"/>'; }
  function stack(x, c) { return rect(x, 14, 60, 22, BO, 5) + rect(x + 3, 37, 54, 12, c, 6) + rect(x, 50, 60, 22, BO, 5) + rect(x + 3, 73, 54, 12, c, 6) + rect(x, 86, 60, 22, BO, 5); }
  function drip(x, y) { return '<path d="M' + x + ',' + (y - 9) + ' Q' + (x + 10) + ',' + (y + 5) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 10) + ',' + (y + 5) + ' ' + x + ',' + (y - 9) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function walker(x, y, c) { return ball(x, y, 11, SK) + path('M' + x + ',' + (y + 12) + ' V' + (y + 46), c, 8) + path('M' + x + ',' + (y + 22) + ' L' + (x - 16) + ',' + (y + 34) + ' M' + x + ',' + (y + 22) + ' L' + (x + 16) + ',' + (y + 32) + ' M' + x + ',' + (y + 46) + ' L' + (x - 14) + ',' + (y + 74) + ' M' + x + ',' + (y + 46) + ' L' + (x + 14) + ',' + (y + 74), INK, 5); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(path('M104,14 V110 M96,14 H112 M96,110 H112', BR, 4) + path('M104,34 H132', OR, 5) + path('M104,50 H76', BL, 5) + ball(146, 34, 10, YL) + ball(62, 50, 10, '#94a3b8') + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figStack = mid(stack(74, DI));
  var figCut = mid(oval(104, 62, 48, 38, '#e0f2fe') + oval(104, 62, 39, 30, '#e0f2fe', 2) + oval(104, 62, 30, 22, '#e0f2fe', 2) + oval(104, 62, 19, 14, BL));
  var figFeed = mid(rect(64, 16, 60, 26, BO, 5) + rect(67, 44, 54, 36, DI, 14) + rect(64, 82, 60, 26, BO, 5) + drip(82, 63) + drip(104, 63) + path('M156,16 V46 Q156,62 146,62 M156,108 V78 Q156,62 146,62', RD, 5));

  /* learning part 2 */
  var figTear = mid(oval(98, 60, 42, 36, '#e0f2fe') + oval(98, 60, 31, 25, '#e0f2fe', 2) + '<path d="M86,52 Q98,44 110,54 L142,76 Q154,86 144,96 Q132,100 126,88 L100,72 Q80,66 86,52 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figNerve = mid(rect(58, 16, 54, 30, BO, 5) + rect(58, 80, 54, 30, BO, 5) + '<path d="M62,50 H112 Q134,52 134,63 Q134,74 112,76 H62 Z" fill="' + DI + '" stroke="' + INK + '" stroke-width="3"/>' + path('M124,14 V38 Q126,50 140,56 Q150,64 148,84 V110', '#ca8a04', 7));
  var figHeal = mid(ball(74, 50, 18, '#e0f2fe') + ball(74, 82, 13, BL) + path('M98,62 H116 M109,55 L117,62 L109,69', DG, 4) + ball(138, 50, 18, '#e0f2fe') + ball(138, 73, 5, BL));

  /* learning part 3 */
  var figWalk = mid(walker(92, 26, GN) + path('M126,62 H150 M141,53 L151,62 L141,71', GN, 5));
  var figRed = mid(ball(84, 26, 11, SK) + path('M84,38 V70', INK, 8) + path('M84,70 L68,106 M84,70 L100,106', RD, 7) + rect(118, 44, 36, 36, WH, 4, RD) + path('M136,51 V73 M125,62 H147', RD, 6));

  /* questions */
  var figC1 = card(ball(92, 34, 16, '#e0f2fe') + rect(76, 52, 32, 34, WH, 6) + path('M84,88 V106 M100,88 V106', INK, 6) + path('M138,16 V110 M130,16 H146 M130,40 H142 M130,63 H142 M130,87 H142 M130,110 H146', BR, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(104, 24, 11, SK) + path('M104,36 V70', INK, 8) + path('M104,70 L92,104 H82 M104,70 L118,104', INK, 5) + ball(104, 62, 7, OR) + ball(124, 104, 7, RD) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(64, 20, 80, 30, BO, 5) + rect(67, 52, 74, 18, DI, 8) + rect(64, 72, 80, 30, BO, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(stack(74, '#64748b') + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 40, 90, 32, SK, 15) + rect(92, 38, 26, 36, '#fda4af', 3) + path('M99,56 H111 M105,50 V62', WH, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(stack(60, DI) + path('M144,14 V108 M136,14 H152 M136,108 H152', BR, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M104,14 V54 M93,43 L104,55 L115,43', RD, 6) + rect(68, 64, 72, 22, DI, 10) + rect(62, 88, 84, 20, BO, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(74, 44, 60, 62, '#a16207', 8) + rect(80, 28, 48, 14, DG, 3) + rect(82, 62, 44, 28, BO, 2) + path('M90,72 H118 M90,81 H110', BR, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M62,62 Q66,26 104,26 Q142,26 146,62 Z" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M66,84 H142 Q138,106 104,106 Q70,106 66,84 Z" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + rect(62, 64, 84, 18, '#fffbeb', 9) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M58,34 V108 M152,66 V108', BR, 6) + rect(62, 74, 87, 20, '#bfdbfe', 5) + ball(76, 60, 11, SK) + rect(92, 54, 54, 18, '#93c5fd', 8) + sep(172) + ques(286, 84), 126);
  var figSummary = figCut;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-disc',
    version: 1,
    minutes: 45,
    summary: q('Giữa các đốt sống có miếng đệm: vòng sợi dai bọc nhân nhầy ngậm nước. Vòng nứt thì nhân lòi ra, có thể đè rễ thần kinh. Đa số đỡ dần.', 'Between vertebrae lie pads: a tough ring round a watery gel. If the ring cracks, gel bulges out and may press a nerve root. Most cases ease with time.'),
    terms: [q('đĩa đệm', 'intervertebral disc'), q('nhân nhầy', 'nucleus pulposus'), q('vòng sợi', 'annulus fibrosus'), q('rễ thần kinh', 'nerve root')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-27', title: q('Thoát vị đĩa đệm', 'Herniated discs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=40H4cT36x54' },
      { kind: 'video', lang: 'en', source: 'Viz Medical', verified: '2026-12-27', title: q('Thoát vị đĩa đệm (tiếng Anh)', 'Herniated discs'), url: 'https://www.youtube.com/watch?v=UB14wNIVqAw' }
    ],
    steps: {
      hook: {
        scenario: q('Nam đo chiều cao ở khung cửa. Sáng vừa ngủ dậy, ba gạch một vạch. Tối đó đo lại, cũng ba gạch, cũng khung cửa đó, vạch mới nằm thấp hơn cả phân. Nam hoảng: “Con bị lùn đi rồi hả ba?”', 'Nam checks his height on the door frame. Just after waking, Dad draws a mark. That evening, same Dad, same door, the new mark is a good centimetre lower. Nam panics: “Am I shrinking, Dad?”'),
        prompt: q('Vì sao buổi tối Nam thấp hơn?', 'Why is Nam shorter in the evening?'),
        figure: { svg: figHook, alt: q('Hai vạch trên khung cửa, sáng và tối.', 'Two marks on a door frame, morning and evening.') },
        options: [
          { text: q('Khung cửa phồng lên', 'The door frame swelled') },
          { text: q('Xương chân mòn bớt trong ngày', 'Leg bones wore down in the day') },
          { text: q('Miếng đệm giữa các đốt sống bị ép xẹp bớt', 'Pads between vertebrae were squashed thinner') }
        ],
        answer: 2,
        reveal: q('Miếng đệm giữa các đốt sống bị ép xẹp bớt. Cả ngày đi đứng, sức nặng của thân mình ép một ít nước ra khỏi các miếng đệm, mỗi miếng mỏng đi một chút xíu. Cộng lại thì mất chừng một hai phân. Đêm nằm ngủ, chúng hút nước vào, sáng mai Nam lại cao như cũ.', 'Pads between vertebrae were squashed thinner. All day the weight of the body presses a little water out of them, and each gets a tiny bit thinner. Together that is a centimetre or two. Asleep at night, they draw water back in, and by morning Nam is as tall as before.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-disc/disc-lab',
        tasks: [
          { id: 'b11dk-t1', auto: true, text: q('Mở Nước ra hay vào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Water in or out. Get 4 cases right on the first guess.') },
          { id: 'b11dk-t2', auto: true, text: q('Mở Giữ cái lưng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for your back. Get 4 cases right on the first guess.') },
          { id: 'b11dk-t3', auto: false, text: q('Đo chiều cao của con lúc vừa ngủ dậy và lúc sắp đi ngủ, cùng một chỗ, gót chân sát tường. Hai số chênh nhau mấy milimét? Rồi đánh dấu.', 'Measure your height just after waking and just before bed, same spot, heels to the wall. How many millimetres apart are they? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Miếng đệm giữa hai đốt xương', 'The pad between two bones'), items: [
              { svg: figStack, alt: q('Đốt xương và miếng đệm xen kẽ.', 'Vertebrae and pads in turn.'), text: q('Cột sống là một chồng **đốt xương**. Giữa hai đốt có một miếng **đĩa đệm**, vừa đỡ vừa cho lưng cong.', 'The spine is a stack of **vertebrae**. Between two of them sits a **disc**, which cushions and lets the back bend.') },
              { svg: figCut, alt: q('Nhân ở giữa, nhiều lớp sợi bao quanh.', 'A core with layers of fibre round it.'), text: q('Ở giữa là **nhân nhầy**, mềm và nhiều nước. Bao quanh là **vòng sợi** dai, nhiều lớp như củ hành.', 'In the middle is the **nucleus**, soft and watery. Round it is a tough **fibrous ring**, layered like an onion.') },
              { svg: figFeed, alt: q('Mạch máu dừng ở ngoài, nước thấm vào.', 'Vessels stop outside; water seeps in.'), text: q('Đĩa đệm người lớn gần như **không có mạch máu**. Thức ăn **thấm** vào từ xương bên cạnh.', 'Adult discs have almost **no blood vessels**. Food **seeps in** from the bone beside them.') }
          ] },
          { type: 'check', question: mc('b11dk-c1', 'predict',
            q('Phi hành gia sống nhiều tháng trên trạm vũ trụ, nơi thân mình không còn đè nặng xuống cột sống. Đo chiều cao của họ thì sao?', 'An astronaut lives for months on a space station, where the body no longer weighs down on the spine. What does a height check show?'),
            [
              [q('Vẫn y như lúc bay', 'The same as at launch'), q('Lò xo hết bị đè thì có giữ nguyên không?', 'Does a spring stay the same once the load is off?')],
              [q('Cao thêm vài cm', 'A few cm taller'), q('Các miếng đệm hút nước, dày lên. Về Trái Đất thì trở lại như cũ.', 'The pads take in water and thicken. Back on Earth it goes away.'), true],
              [q('Lùn đi vài cm', 'A few cm shorter'), q('Cái gì ép cho lùn đi khi không còn sức đè?', 'With no load, what would squash them?')],
              [q('Dài ra như sợi bún rồi phải cuộn tròn lại mới chui lọt cửa', 'Stretched like a noodle, needing to be coiled up to fit the door'), q('Bộ xương có biến thành bún không?', 'Can a skeleton turn into noodles?')]
            ],
            q('Nhưng lưng họ hay đau, và mới về thì dễ bị thoát vị hơn. Cao thêm kiểu này không phải là khoẻ thêm.', 'But their backs often ache, and herniation is more likely just after landing. This extra height is not extra health.'),
            { svg: figC1, alt: q('Phi hành gia đứng cạnh thước.', 'An astronaut beside a ruler.') }) },
          { type: 'chain', title: q('Khi vòng sợi nứt', 'When the ring cracks'), items: [
              { svg: figTear, alt: q('Nhân lòi qua chỗ nứt.', 'The core bulging through a crack.'), text: q('Vòng sợi yếu dần theo tuổi. Khi nó nứt, nhân nhầy **lòi ra**: đó là **thoát vị đĩa đệm**.', 'The ring weakens with age. When it cracks, the gel **bulges out**: a **herniated disc**.') },
              { svg: figNerve, alt: q('Chỗ lồi chạm vào sợi vàng.', 'The bulge touching a yellow strand.'), text: q('Sát phía sau là **rễ thần kinh**. Phần lòi ra **đè** lên, và làm nó sưng, thì mới đau.', 'Just behind lie the **nerve roots**. Pain comes when the bulge **presses** on one and inflames it.') },
              { svg: figHeal, alt: q('Phần lòi nhỏ lại theo thời gian.', 'The bulge shrinking with time.'), text: q('Đa số người bệnh **đỡ dần** sau vài tuần tới vài tháng. **Ít người** phải mổ.', 'Most people **get better** over weeks to months. **Few** need surgery.') }
          ] },
          { type: 'check', question: mc('b11dk-c2', 'explain',
            q('Chú Ba bị thoát vị ở thắt lưng. Lạ là chú kêu tê và đau xuống tận bàn chân, dù bàn chân không hề bị gì. Vì sao?', 'Uncle Ba has a herniated disc low in his back. Oddly, he feels numbness and pain right down in a foot that is not hurt. Why?'),
            [
              [q('Nhân nhầy chảy xuống bàn chân', 'The gel ran down to the foot'), q('Có cái ống nào dẫn nhân xuống đó không?', 'Is there a pipe for it to run through?')],
              [q('Bàn chân thương cái lưng', 'The foot feels sorry'), q('Bàn chân có suy nghĩ riêng không?', 'Does a foot have thoughts?')],
              [q('Dây thần kinh của bàn chân bắt đầu từ chính chỗ bị ép', 'The foot’s nerve starts at the very spot being pressed'), q('Não tưởng tin báo tới từ đầu dây bên kia.', 'The brain thinks the message came from the far end.'), true],
              [q('Chú mang nhầm đôi giày của người khác, đôi giày đó đang bị đau', 'He put on another person’s shoes by mistake and it is the shoes that are aching'), q('Giày có biết đau không?', 'Can shoes ache?')]
            ],
            q('Bác sĩ dựa vào chỗ bị tê để đoán rễ thần kinh nào đang bị ép.', 'Doctors use the place that is numb to guess which nerve root is pressed.'),
            { svg: figC2, alt: q('Chấm cam ở lưng, chấm đỏ ở bàn chân.', 'An orange dot on the back, a red dot on the foot.') }) },
          { type: 'chain', title: q('Nên làm gì', 'What to do'), items: [
              { svg: figWalk, alt: q('Người đang đi bộ.', 'A person walking.'), text: q('Lưng thích **cử động**. Đau lưng thông thường thì **đi lại nhẹ**, đừng khuân nặng, và đi khám.', 'Backs like **movement**. With ordinary back pain, **walk gently**, lift nothing heavy and see a doctor.') },
              { svg: figRed, alt: q('Hai chân tô đỏ và dấu bệnh viện.', 'Two red legs and a hospital cross.'), text: q('**Yếu hai chân**, tê vùng ngồi, **bí hoặc són tiểu**: đi **cấp cứu ngay**, đừng chờ.', '**Weak legs**, a numb seat area, **trouble holding or passing urine**: go to **emergency now**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ đĩa đệm như cái bánh tròn. Đĩa thật hơi giống hạt đậu, dày mỏng khác nhau từ cổ xuống lưng.', 'We draw discs as round cakes. Real ones are slightly bean-shaped and vary in thickness from neck to lower back.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước đang bị ép ra hay hút vào, và chỗ lòi ra có chạm dây thần kinh không?', 'Ask: is water going out or in, and does the bulge touch a nerve?') },
        keyPoints: [
          { svg: figCut, alt: q('Nhân mềm nhiều nước, vòng sợi dai bọc ngoài.', 'A soft watery core in a tough ring.'), text: q('Bị ép thì nước ra bớt.', 'Under load, water leaves.') },
          { svg: figNerve, alt: q('Đau vì rễ thần kinh bị đè.', 'It hurts because a nerve root is pressed.'), text: q('Lòi mà không chạm thì có khi không đau.', 'A bulge that touches nothing may not hurt.') },
          { svg: figWalk, alt: q('Cử động nhẹ, đừng nằm lì.', 'Move gently; do not stay in bed.'), text: q('Yếu hai chân, bí tiểu thì cấp cứu.', 'Weak legs or no urine: emergency.') }
        ],
        links: [
          { lesson: 'b11-bone', note: q('Con đã biết xương được nuôi bằng máu và luôn được sửa mới. Đĩa đệm nằm sát xương mà gần như không có mạch máu.', 'You know bone is fed by blood and always being renewed. Discs sit right beside bone yet have almost no vessels.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dk-p1', 'find-error',
            q('Bạn nói: “Thoát vị là cả miếng đệm trượt văng ra ngoài, như đồng xu rơi khỏi chồng. Đẩy vô lại là xong.” Nhầm ở đâu?', 'A friend says, “Herniation is when the whole pad slides out, like a coin falling off a pile. Push it back and it is fixed.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Miếng đệm có nằm rời trên xương không?', 'Does the pad lie loose on the bone?')],
              [q('Phải nói là hai miếng cùng văng ra', 'It should say two pads slide out'), q('Đếm số miếng có sửa được ý sai không?', 'Does counting pads mend the wrong idea?')],
              [q('Phải nói là đồng xu đó phải bỏ vào ống heo thì lưng mới hết đau', 'It should say the coin must go into a piggy bank before the back feels better'), q('Ống heo có chữa được lưng không?', 'Can a piggy bank heal a back?')],
              [q('Miếng đệm dính chặt vào xương; chỉ phần mềm bên trong lòi ra', 'The pad is stuck firmly to bone; just its soft inside bulges out'), q('Vì vậy không ai dùng tay đẩy nó vào lại được.', 'So nobody can push it back in by hand.'), true]
            ],
            q('Đừng để ai nắn, bẻ mạnh cái lưng đang đau khi chưa được khám.', 'Do not let anyone force or crack a painful back before it has been examined.'),
            { svg: figP1, alt: q('Miếng đệm nằm giữa hai đốt xương.', 'A pad between two vertebrae.') }),
          mc('b11dk-p2', 'what-if',
            q('Giả sử mọi miếng đệm trong lưng con biến thành đá cứng. Con nhảy từ bậc thềm xuống sân. Chuyện gì xảy ra?', 'Suppose all the pads in your back turned to hard stone. You hop off a step into the yard. What happens?'),
            [
              [q('Êm hơn vì đá chắc', 'Softer, as stone is firm'), q('Ngồi ghế đá hay ghế nệm thì êm hơn?', 'Which is softer, a stone bench or a cushion?')],
              [q('Không khác gì', 'No difference'), q('Khi chạm đất, cái gì đang lún để đỡ con?', 'What gives way to protect you as you land?')],
              [q('Cú dội truyền thẳng lên đầu, và lưng không cúi được', 'The jolt goes straight up to your head, and you cannot bend'), q('Đệm vừa chịu lún vừa cho lưng uốn cong.', 'Pads both squash and let the back bend.'), true],
              [q('Con nặng quá nên lọt xuyên qua sân, tới tận nhà bà ngoại', 'You get so heavy that you drop through the yard to Grandma’s house'), q('Vài miếng nhỏ có nặng tới vậy không?', 'Would a few small pieces weigh that much?')]
            ],
            q('Đầu gối gập lại lúc chạm đất cũng góp phần làm êm.', 'Bending your knees as you land helps too.'),
            { svg: figP2, alt: q('Các đốt xương xen với miếng đá xám.', 'Vertebrae with grey stone between them.') }),
          mc('b11dk-p3', 'explain',
            q('Nam đứt tay, một tuần là liền da. Còn miếng đệm bị rách thì lành rất lâu. Vì sao?', 'Nam cuts a finger and it closes in a week. A torn pad takes far longer to mend. Why?'),
            [
              [q('Miếng đệm lười', 'The pad is lazy'), q('Mô nào cũng cần vật liệu để sửa. Ai chở tới?', 'Every tissue needs supplies to repair. Who brings them?')],
              [q('Máu không chảy vào trong, nên đồ sửa chữa tới rất chậm', 'Blood does not flow inside, so repair supplies arrive slowly'), q('Chúng phải thấm từng chút từ xương bên cạnh.', 'They must seep in bit by bit from the bone next door.'), true],
              [q('Vì lưng ở phía sau', 'Because it is behind you'), q('Vết trầy ở lưng có lành không?', 'Does a scrape on your back heal?')],
              [q('Vì không dán băng', 'Because it has no plaster'), q('Băng cá nhân có làm ra da mới không?', 'Does a plaster make new skin?')]
            ],
            q('Vì vậy giữ gìn từ sớm vẫn dễ hơn là chờ nó lành.', 'So caring for it early is easier than waiting for it to heal.'),
            { svg: figP3, alt: q('Ngón tay có dán băng.', 'A finger with a plaster.') }),
          {
            id: 'b11dk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cột sống có 23 đĩa đệm. Sau một ngày, giả sử mỗi đĩa xẹp đi 0,5 mm. Người đó thấp đi bao nhiêu?', 'A spine has 23 discs. Suppose each one thins by 0.5 mm over a day. How much shorter is the person?'),
            figure: { svg: figP4, alt: q('Chồng đốt xương cạnh cây thước.', 'A stack of vertebrae beside a ruler.') },
            answer: 11.5, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 46, feedback: q('Con chia rồi. Nhiều miếng cùng xẹp thì gộp lại bằng phép gì?', 'You divided. Many pads thin together: which operation gathers them?') },
              { value: 23.5, feedback: q('Con cộng số miếng với số milimét. Hai thứ đó cộng được không?', 'You added pads to millimetres. Can those be added?') }
            ],
            wrongFeedback: q('Miếng nào cũng xẹp một chút như nhau.', 'Every pad thins by the same small amount.'),
            hint: q('Lấy số miếng nhân với phần xẹp của một miếng.', 'Multiply the number of pads by the change in one.'),
            explain: q('Hơn một phân. Ngủ một đêm là lấy lại gần hết.', 'Over a centimetre. A night’s sleep gives most of it back.')
          },
          {
            id: 'b11dk-p5', type: 'order', kind: 'predict',
            prompt: q('Một ca thoát vị đè dây thần kinh. Xếp thứ tự.', 'A herniation that presses a nerve. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vòng sợi yếu dần, có vết nứt nhỏ', 'The ring weakens and gets a small crack') },
              { text: q('Nhân nhầy chui ra theo vết nứt', 'The gel pushes out through the crack') },
              { text: q('Phần lòi ra chạm vào rễ thần kinh', 'The bulge touches a nerve root') },
              { text: q('Não nhận tin báo đau', 'The brain receives a pain message') }
            ],
            wrongFeedback: q('Nhân muốn chui ra thì cần có gì trước?', 'What must exist before the gel can get out?'),
            hint: q('Nứt, chui, chạm, đau.', 'Crack, push, touch, pain.'),
            explain: q('Có người bị lòi nhân mà không chạm dây thần kinh, nên không thấy đau.', 'Some people have a bulge that touches no nerve, so they feel nothing.')
          },
          mc('b11dk-p6', 'compute',
            q('Một đĩa đệm có diện tích 15 cm² chịu lực 600 N từ phần thân bên trên. Áp suất lên nó là bao nhiêu? (1 m² = 10 000 cm²)', 'A disc of area 15 cm² carries a force of 600 N from the body above. What is the pressure on it? (1 m² = 10 000 cm²)'),
            [
              [q('400 kPa', '400 kPa'), q('Lực chia cho diện tích đã đổi ra m².', 'Force divided by the area in m².'), true],
              [q('40 kPa', '40 kPa'), q('Hụt một số không lúc đổi đơn vị.', 'A zero went missing in the conversion.')],
              [q('9000 kPa', '9000 kPa'), q('Con nhân rồi. Diện tích rộng hơn thì áp suất tăng hay giảm?', 'You multiplied. Does a wider area raise or lower pressure?')],
              [q('4000 kPa', '4000 kPa'), q('Dư một số không lúc đổi đơn vị.', 'One zero too many in the conversion.')]
            ],
            q('Mỗi miếng đệm nhỏ xíu phải chịu như vậy suốt lúc con đứng.', 'Each little pad bears this for as long as you stand.'),
            { svg: figP6, alt: q('Lực ép xuống miếng đệm.', 'A force pressing on a pad.') })
        ]
      },
      apply: {
        intro: q('Hũ cao trên mạng, cái bánh su kem, và bà ngoại nằm trên giường.', 'An online paste, a cream puff and Grandma in bed.'),
        questions: [
          mc('b11dk-a1', 'real-world',
            q('Trên mạng rao: “Cao đắp gia truyền làm tan thoát vị trong 3 ngày, khỏi cần đi khám!” Bà ngoại định mua hai hũ. Con nói gì?', 'An online advert says, “Family herbal paste dissolves herniated discs in 3 days, no doctor needed!” Grandma wants two jars. What do you say?'),
            [
              [q('Khoan mua, mình đi khám trước: cao trên da không vào tới đĩa đệm', 'Wait, let us see a doctor first: paste on skin does not reach the disc'), q('Đau lưng có nhiều nguyên nhân, phải biết đúng bệnh đã.', 'Back pain has many causes, so find the right one first.'), true],
              [q('Mua một hũ thử thôi', 'Try just one jar'), q('Một hũ thì có thấm sâu hơn không?', 'Does one jar soak in any deeper?')],
              [q('Mua, vì có nhiều người khen', 'Buy it, plenty of people praise it'), q('Lời khen trên mạng có thể do ai viết?', 'Who might write praise online?')],
              [q('Mua cả thùng rồi đắp luôn cho cái ghế, vì cái ghế cũng có lưng', 'Buy a whole crate and plaster the chair too, since chairs have backs as well'), q('Lưng ghế có đĩa đệm không?', 'Does a chair back have discs?')]
            ],
            q('Nhiều loại cao đắp còn làm phỏng hoặc dị ứng da.', 'Some pastes also burn the skin or cause allergy.'),
            { svg: figA1, alt: q('Hũ cao không rõ nguồn gốc.', 'A jar of paste of unknown origin.') }),
          mc('b11dk-a2', 'connect',
            q('Lan cắn mạnh một bên bánh su kem. Kem phòi ra ở mép bên kia, chỗ vỏ bánh bị mỏng. Giống điều gì trong bài?', 'Lan bites hard on one side of a cream puff. Cream squirts out at the far edge, where the pastry is thin. What in the lesson is this like?'),
            [
              [q('Đĩa đệm no nước vào ban đêm', 'A disc filling up overnight'), q('Chuyện này kể về lúc no lên hay lúc bị ép?', 'Is this about filling up or being pressed?')],
              [q('Dây thần kinh báo tin lên não', 'A nerve reporting to the brain'), q('Trong bánh có cái gì đang báo tin không?', 'Is anything in the bun sending news?')],
              [q('Các đốt xương xếp chồng lên nhau thành một cột dài', 'Vertebrae piled up into a long column'), q('Có bao nhiêu cái bánh ở đây?', 'How many buns are there?')],
              [q('Lưng cúi gập, phần mềm bị dồn về phía vỏ yếu rồi thoát ra', 'A bent back drives the soft core towards the weak side until it escapes'), q('Cúi mà bưng nặng thì càng dồn mạnh.', 'Bending with a heavy load drives it harder.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vỏ bánh rách ngay một lần, còn vòng sợi thường yếu đi qua nhiều năm.', 'The picture breaks at one point: pastry tears in one bite, but the ring usually weakens over many years.'),
            { svg: figA2, alt: q('Bánh su kem.', 'A cream puff.') }),
          {
            id: 'b11dk-a3', type: 'open', kind: 'explain',
            prompt: q('Bà ngoại bị đau lưng, đã nằm trên giường hai tuần: “Bà mà đứng dậy là nó lòi thêm!” Con nói gì với bà?', 'Grandma has back pain and has been in bed for two weeks: “If I get up, it will bulge more!” What do you say?'),
            figure: { svg: figA3, alt: q('Người nằm trên giường.', 'A person lying in bed.') },
            points: [
              q('Nằm lì làm cơ yếu đi; đi lại nhẹ trong sức chịu được thường mau đỡ hơn.', 'Staying in bed weakens muscles; gentle walking within comfort often helps recovery.'),
              q('Đi khám để biết đúng bệnh và hỏi nên tập động tác nào.', 'See a doctor to learn the cause and ask which exercises suit.'),
              q('Yếu hai chân, tê vùng ngồi hay bí tiểu thì đi cấp cứu ngay.', 'Weak legs, a numb seat area or trouble passing urine: go to emergency at once.')
            ],
            model: q('Con hỏi trước: “Bà có tê hai chân hay khó đi tiểu không?” Có thì đi cấp cứu liền. Nếu không, con nhờ ba má đưa bà đi khám. Rồi con nói: “Nằm hoài thì cơ lưng yếu đó bà. Bác sĩ cho phép thì con dìu bà đi vài vòng trong nhà nha.”', 'First I ask, “Are your legs numb, or is it hard to pass urine?” If so, we go to emergency at once. If not, I ask my parents to take her to a doctor. Then I say, “Lying down for long weakens your back. If the doctor agrees, I will walk you round the house.”'),
            explain: q('Ít cử động không phải lúc nào cũng an toàn hơn.', 'Moving less is not always safer.')
          }
        ],
        mission: q('Lấy hai miếng xốp rửa chén ướt, chồng xen kẽ với ba hộp giấy nhỏ thành “cột sống”. Đặt quyển sách lên trên, để trong khay. Nước chảy ra, cột thấp đi bao nhiêu? Bỏ sách ra, rưới nước lại thì sao?', 'Stack two wet kitchen sponges between three small cartons to make a “spine” in a tray. Put a book on top. Water runs out: how much shorter is it? Take the book off and add water: what now?')
      },
      review: {
        cards: [
          { id: 'b11dk-r1', front: q('Trong đĩa đệm có gì?', 'What is inside a disc?'), back: q('Nhân nhầy ở giữa, vòng sợi bọc ngoài.', 'A gel core with a fibrous ring.') },
          { id: 'b11dk-r2', front: q('Vì sao tối thấp hơn sáng?', 'Why are you shorter at night?'), back: q('Đĩa đệm bị ép ra bớt nước.', 'Discs lost some water under load.') },
          { id: 'b11dk-r3', front: q('Thoát vị đĩa đệm là gì?', 'What is a herniated disc?'), back: q('Vòng sợi nứt, nhân lòi ra.', 'The ring cracks and gel bulges out.') },
          { id: 'b11dk-r4', front: q('Vì sao lưng bị mà chân lại tê?', 'Why does a back problem numb a foot?'), back: q('Rễ thần kinh của chân bị ép ở lưng.', 'The foot’s nerve root is pressed in the back.') },
          { id: 'b11dk-r5', front: q('Dấu hiệu nào phải đi cấp cứu?', 'Which signs mean emergency?'), back: q('Yếu hai chân, tê vùng ngồi, bí hoặc són tiểu.', 'Weak legs, numb seat area, urine trouble.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
