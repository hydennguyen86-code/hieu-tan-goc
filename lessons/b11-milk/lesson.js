/* Lesson: b11-milk — Sữa non và sữa mẹ: IgA, prolactin, oxytocin, điều hoà ngược dương tính, miễn dịch thụ động (Sinh học 11, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-milk/baby-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', CR = '#fef3c7', SK = '#fcd9b6', PK = '#fda4af';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y, k, c) { return '<path d="M' + x + ',' + (y - 16 * k) + ' Q' + (x + 16 * k) + ',' + (y + 6 * k) + ' ' + x + ',' + (y + 12 * k) + ' Q' + (x - 16 * k) + ',' + (y + 6 * k) + ' ' + x + ',' + (y - 16 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function baby(x, y) { return ball(x, y, 19, SK) + path('M' + (x - 9) + ',' + (y - 2) + ' H' + (x - 5) + ' M' + (x + 5) + ',' + (y - 2) + ' H' + (x + 9) + ' M' + (x - 5) + ',' + (y + 8) + ' Q' + x + ',' + (y + 12) + ' ' + (x + 5) + ',' + (y + 8), INK, 3); }
  function anti(x, y, c) { return path('M' + x + ',' + (y + 12) + ' V' + y + ' L' + (x - 8) + ',' + (y - 10) + ' M' + x + ',' + y + ' L' + (x + 8) + ',' + (y - 10), c || BL, 5); }
  function germ(x, y) { return path('M' + (x - 14) + ',' + y + ' H' + (x + 14) + ' M' + x + ',' + (y - 14) + ' V' + (y + 14), GN, 4) + ball(x, y, 9, '#86efac'); }
  function bottle(x, y) { return rect(x - 6, y - 40, 12, 12, SK, 5) + rect(x - 13, y - 28, 26, 9, '#93c5fd', 2) + rect(x - 16, y - 19, 32, 58, WH, 6) + path('M' + (x - 8) + ',' + (y - 6) + ' H' + (x + 2) + ' M' + (x - 8) + ',' + (y + 8) + ' H' + (x + 2) + ' M' + (x - 8) + ',' + (y + 22) + ' H' + (x + 2), DG, 3); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(path('M68,62 Q104,122 140,62', INK, 5) + drop(104, 50, 1.2, YL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figDrop = mid(drop(78, 64, 1.7, YL) + drop(132, 64, 1.7, WH));
  var figSmall = mid(baby(76, 62) + ball(134, 66, 11, YL));
  var figCoat = mid(path('M54,96 Q66,80 78,96 Q90,110 102,96 Q114,80 126,96 Q138,110 152,96', '#f87171', 8) + anti(72, 66) + anti(104, 70) + anti(136, 66) + germ(88, 26) + germ(124, 26));

  /* learning part 2 */
  var figSignal = mid(baby(72, 88) + ball(136, 32, 17, '#ddd6fe') + ball(136, 58, 6, RD) + path('M94,76 L114,52 M103,53 L115,51 L115,63', OR, 5));
  var figTwo = mid(ball(104, 24, 10, RD) + path('M96,36 L78,56 M112,36 L130,56', DG, 4) + drop(74, 86, 1.3, CR) + path('M118,84 H146 M136,74 L147,84 L136,94', BL, 6));
  var figLoop = mid(path('M74,38 Q104,10 134,38 M122,36 L135,40 L137,26', GN, 5) + path('M134,90 Q104,118 74,90 M86,92 L73,88 L71,102', GN, 5) + ball(70, 64, 14, SK) + drop(138, 66, 1.1, CR));

  /* learning part 3 */
  var figFade = mid(path('M56,22 V102 H156', INK, 4) + path('M62,34 Q84,86 146,92', BL, 5) + path('M66,94 Q112,90 146,36', GN, 5));
  var figBottle = mid(bottle(84, 66) + path('M116,64 L128,78 L150,48', GN, 7));

  /* questions */
  var figC1 = card(rect(66, 56, 66, 44, '#94a3b8', 6) + path('M132,66 H152', INK, 7) + path('M82,46 Q76,36 82,26 M100,46 Q94,36 100,26 M118,46 Q112,36 118,26', DG, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(104, 62, 36, WH) + path('M104,62 V38 M104,62 H122', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(74, 50, 50, 20, '#bfdbfe', 3) + path('M124,60 H152 M74,60 H58 M58,48 V72', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(74, 62, 14, GN) + ball(132, 62, 14, GY) + path('M118,48 L146,76 M146,48 L118,76', RD, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 58, 32, SK) + path('M92,48 H96 M112,48 H116', INK, 4) + rect(84, 60, 40, 22, '#bae6fd', 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card(bottle(82, 66) + baby(134, 66) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card([58, 80, 102, 124, 146].map(function (x) { return anti(x, 44) + anti(x, 88); }).join('') + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(66, 46, 42, 54, OR, 8) + rect(64, 34, 46, 12, YL, 2) + baby(138, 80) + sep(172) + ques(286, 84), 126);
  var figA2 = card([28, 54, 80].map(function (y) { return rect(66, y, 76, 20, '#fed7aa', 4) + path('M96,' + (y + 10) + ' H112', INK, 4); }).join('') + sep(172) + ques(286, 84), 126);
  var figA3 = card(bottle(74, 66) + path('M100,38 H150 V74 H126 L114,88 V74 H100 V38', INK, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figCoat;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-milk',
    version: 1,
    minutes: 45,
    summary: q('Sữa non ít, đặc, giàu kháng thể IgA. Bé mút thì não mẹ tiết prolactin để làm sữa, oxytocin để đẩy sữa. Kháng thể mẹ cho chỉ là tạm thời.', 'Colostrum is scant, thick and rich in IgA. Sucking makes the brain release prolactin to make milk and oxytocin to push it. Lent antibodies fade.'),
    terms: [q('sữa non', 'colostrum'), q('kháng thể IgA', 'IgA antibody'), q('prolactin', 'prolactin'), q('oxytocin', 'oxytocin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dr Trung Lê', verified: '2026-12-27', title: q('4 điều cần biết về sữa non', 'Four things to know about colostrum (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Js0GX-hdFa0' },
      { kind: 'video', lang: 'en', source: 'InfinityMind', verified: '2026-12-27', title: q('Khoa học trong sữa mẹ (tiếng Anh)', 'The hidden science inside breast milk'), url: 'https://www.youtube.com/watch?v=VSDfa319W0Q' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ Lan vừa sinh em. Sữa đầu ra được vài giọt, vàng sậm, sệt sệt. Bà cố nhăn mặt: “Sữa cũ đó, nặn bỏ đi, chờ sữa trắng!” Cô nữ hộ sinh chạy tới cản: “Đừng bỏ bà ơi, từng giọt đều quý lắm!”', 'Lan’s mum has just had a baby. The first milk is a few drops, deep yellow and sticky. “That is stale. Squeeze it out and wait for white milk!” frowns Great-grandma. The midwife rushes over: “Please do not waste it. Every drop is precious!”'),
        prompt: q('Mấy giọt vàng này quý ở chỗ nào?', 'Why are these yellow drops precious?'),
        figure: { svg: figHook, alt: q('Một giọt sữa màu vàng trên cái muỗng.', 'A yellow drop of milk above a spoon.') },
        options: [
          { text: q('Nó có nhiều nước hơn', 'It has more water') },
          { text: q('Nó ngọt hơn sữa trắng', 'It is sweeter than white milk') },
          { text: q('Nó đặc kháng thể che chở cho bé', 'It is packed with antibodies that protect the baby') }
        ],
        answer: 2,
        reveal: q('Nó đặc kháng thể che chở cho bé. Đây là sữa non, chỉ có trong mấy ngày đầu. Bé vừa rời bụng mẹ, lần đầu gặp vi khuẩn, mà chưa kịp tự làm lá chắn. Mẹ gửi lá chắn của mình qua từng giọt sữa.', 'It is packed with antibodies that protect the baby. This is colostrum, made just in the first few days. Fresh from the womb, the baby is meeting germs for the first time with no shield of its own yet. Mum sends hers in every drop.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-milk/baby-lab',
        tasks: [
          { id: 'b11bm-t1', auto: true, text: q('Mở Ai cho tấm khiên này. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who made this shield. Get 4 cases right on the first guess.') },
          { id: 'b11bm-t2', auto: true, text: q('Mở Chăm em bé. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for a baby. Get 4 cases right on the first guess.') },
          { id: 'b11bm-t3', auto: false, text: q('Hỏi mẹ hoặc bà: hồi con mới sinh, nhà mình cho con uống gì đầu tiên? Có tục nào lạ không? Rồi đánh dấu.', 'Ask Mum or Grandma: what was I first fed as a newborn? Were there any curious customs? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mấy giọt đầu tiên', 'The very first drops'), items: [
              { svg: figDrop, alt: q('Một giọt vàng và một giọt trắng.', 'A yellow drop and a white drop.'), text: q('**Sữa non** có trong vài ngày đầu. Nó **vàng** vì có nhiều tiền vitamin A, và đặc vì nhiều **protein**.', '**Colostrum** comes in the first few days. It is **yellow** from a form of vitamin A, and thick with **protein**.') },
              { svg: figSmall, alt: q('Em bé và một viên tròn nhỏ.', 'A baby and a small ball.'), text: q('Ít vậy có đủ không? Đủ. **Dạ dày** trẻ mới sinh **rất nhỏ**, nên bé bú ít mà **nhiều lần**.', 'Is so little enough? Yes. A newborn’s **stomach is tiny**, so it feeds little but **often**.') },
              { svg: figCoat, alt: q('Các chữ Y nằm trên thành ruột, vi khuẩn ở ngoài.', 'Y shapes on the gut wall, with germs outside.'), text: q('**Kháng thể IgA** nằm khắp mặt ruột của bé. Vi khuẩn bị giữ lại, **khó bám** vào thành ruột.', '**IgA antibodies** line the baby’s gut. Germs are held off and **can hardly cling** to the wall.') }
          ] },
          { type: 'check', question: mc('b11bm-c1', 'predict',
            q('Có người đem sữa mẹ đun sôi thật lâu “cho sạch” rồi mới cho bé uống. Các kháng thể trong sữa sẽ ra sao?', 'Someone boils breast milk for ages “to clean it” before feeding the baby. What happens to its antibodies?'),
            [
              [q('Nhiều thêm', 'There are more'), q('Nồi nước có tế bào nào làm ra kháng thể không?', 'Has a pot got cells that make antibodies?')],
              [q('Phần lớn hỏng', 'Most are ruined'), q('Kháng thể là protein. Nóng quá thì nó mất hình dạng, hết bám được.', 'Antibodies are proteins. Great heat ruins their shape, so they cannot grip.'), true],
              [q('Y nguyên', 'Unchanged'), q('Lòng trắng trứng gặp nóng thì sao?', 'What does heat do to egg white?')],
              [q('Kháng thể thấy nóng nên bơi ra ngoài, quấn khăn ngồi hóng gió cho mát', 'They feel hot, climb out, wrap themselves in towels and sit in the breeze to cool off'), q('Protein có biết nóng không?', 'Can a protein feel hot?')]
            ],
            q('Sữa mẹ vắt ra để lạnh thì chỉ cần ngâm bình trong nước ấm, không nấu, không bỏ lò vi sóng.', 'Chilled breast milk just needs its bottle stood in warm water: no boiling, no microwave.'),
            { svg: figC1, alt: q('Nồi đang bốc hơi.', 'A steaming pot.') }) },
          { type: 'chain', title: q('Bé gọi, mẹ trả lời', 'Baby calls, body answers'), items: [
              { svg: figSignal, alt: q('Mũi tên từ em bé tới não.', 'An arrow from the baby to the brain.'), text: q('Bé **mút** thì dây thần kinh báo lên não. **Tuyến yên** dưới não thả **hormone** vào máu.', 'When the baby **sucks**, nerves tell the brain. The **pituitary** beneath it releases **hormones** into the blood.') },
              { svg: figTwo, alt: q('Một chấm đỏ chia hai nhánh: giọt sữa và mũi tên.', 'A red dot with two branches: a milk drop and an arrow.'), text: q('**Prolactin** bảo tuyến **làm ra sữa**. **Oxytocin** bảo cơ quanh tuyến **co lại, đẩy sữa ra**.', '**Prolactin** tells the glands to **make milk**. **Oxytocin** tells the muscle around them to **squeeze it out**.') },
              { svg: figLoop, alt: q('Vòng tròn mũi tên giữa em bé và giọt sữa.', 'Arrows circling between a baby and a milk drop.'), text: q('Bé **bú càng đều**, hormone càng tiết, **sữa càng nhiều**. Đây là một vòng **điều hoà ngược dương tính**.', 'The **more regularly** a baby feeds, the more hormone and the **more milk**. This is a **positive feedback** loop.') }
          ] },
          { type: 'check', question: mc('b11bm-c2', 'explain',
            q('Một người mẹ ít sữa, bèn giãn các cữ bú ra thật xa để “dồn sữa”. Vài tuần sau sữa còn ít hơn. Vì sao?', 'A mother with little milk spaces feeds far apart to “save it up”. Weeks later she has even less. Why?'),
            [
              [q('Sữa bị bay hơi', 'The milk evaporated'), q('Sữa ở trong cơ thể thì bay hơi đi đâu?', 'Where could it evaporate to inside the body?')],
              [q('Bé uống trộm ban đêm', 'The baby sneaks some at night'), q('Nếu bé bú đêm thì sữa nhiều lên hay ít đi?', 'Would night feeds raise or lower the supply?')],
              [q('Ít tín hiệu lên não, sữa đọng lại, nên cơ thể giảm sản xuất', 'Fewer signals reach the brain and milk sits there, so the body cuts production'), q('Tuyến sữa coi như không ai cần nữa.', 'The glands act as if nobody needs it.'), true],
              [q('Sữa giận vì bị bỏ quên nên xách vali về quê ngoại ở cho tới Tết', 'The milk feels forgotten, packs a suitcase and goes to stay with its grandparents until Tet'), q('Sữa có biết giận không?', 'Can milk sulk?')]
            ],
            q('Mẹ lo ít sữa thì hỏi bác sĩ hay nữ hộ sinh. Bé bú kém, lừ đừ, ít tiểu thì đi khám ngay.', 'A worried mother can ask a doctor or midwife. A baby that feeds poorly, is drowsy or wets few nappies needs a doctor at once.'),
            { svg: figC2, alt: q('Cái đồng hồ chỉ giờ.', 'A clock.') }) },
          { type: 'chain', title: q('Lá chắn cho mượn', 'A shield on loan'), items: [
              { svg: figFade, alt: q('Đường xanh dương đi xuống, đường xanh lá đi lên.', 'A blue line falling and a green line rising.'), text: q('Kháng thể mẹ cho là **miễn dịch thụ động**: có ngay, nhưng **giảm dần** qua mấy tháng. Bé phải tự xây phần của mình.', 'Mum’s antibodies give **passive immunity**: instant, but **fading** over months. The baby must build its own.') },
              { svg: figBottle, alt: q('Bình sữa và dấu tích xanh.', 'A bottle and a green tick.'), text: q('WHO khuyên **bú mẹ hoàn toàn 6 tháng đầu**. Khi không bú được, **sữa công thức pha đúng** vẫn nuôi bé tốt.', 'WHO advises **breast milk alone for 6 months**. When that is not possible, **well-mixed formula** still feeds a baby well.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ kể hai hormone và một loại kháng thể. Sữa thật có hàng trăm thành phần, thay đổi theo ngày.', 'We name two hormones and one kind of antibody. Real milk has hundreds of parts and changes by the day.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lá chắn này bé tự làm hay được cho, và nó giữ được bao lâu?', 'Ask: did the baby make this shield or was it given, and how long will it last?') },
        keyPoints: [
          { svg: figCoat, alt: q('Sữa non giàu kháng thể IgA.', 'Colostrum is rich in IgA.'), text: q('Ít giọt mà rất đáng giá.', 'Few drops, great value.') },
          { svg: figTwo, alt: q('Prolactin làm sữa, oxytocin đẩy sữa.', 'Prolactin makes milk; oxytocin pushes it.'), text: q('Cả hai cần bé mút.', 'Both need the baby to suck.') },
          { svg: figFade, alt: q('Kháng thể mẹ cho rồi sẽ hết.', 'Mum’s antibodies run out.'), text: q('Vaccine giúp bé tự lo về sau.', 'Vaccines help the baby later on.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết kháng thể bám vào mầm bệnh, và tế bào nhớ giúp lần sau phản ứng nhanh. Bé mới sinh chưa có tế bào nhớ, nên phải mượn kháng thể.', 'You know antibodies grip germs and memory cells speed the next response. A newborn has no such memory, so it borrows antibodies.') }
        ]
      },
      practice: {
        questions: [
          mc('b11bm-p1', 'find-error',
            q('Bạn nói: “Em mình bú mẹ, có kháng thể rồi, khỏi cần tiêm vaccine.” Nhầm ở đâu?', 'A friend says, “My baby sister is breastfed, so she has antibodies and needs no vaccines.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đồ mượn thì có giữ mãi được không?', 'Can you keep borrowed things for ever?')],
              [q('Phải nói là em cần bú sữa bò tươi', 'It should say she needs fresh cow’s milk'), q('Bé dưới một tuổi có uống sữa bò tươi thay sữa mẹ được không?', 'Can fresh cow’s milk replace breast milk before age one?')],
              [q('Phải nói là vaccine làm từ sữa', 'It should say vaccines are made of milk'), q('Vaccine tập cho cơ thể nhận ra cái gì?', 'What does a vaccine teach the body to spot?')],
              [q('Kháng thể đi mượn sẽ hết dần, mà em chưa có tế bào nhớ của riêng mình', 'Borrowed antibodies fade, and she has no memory cells of her own yet'), q('Vaccine giúp em tự làm ra lá chắn lâu dài.', 'A vaccine helps her build a lasting shield herself.'), true]
            ],
            q('Hai thứ bổ sung cho nhau: sữa che trước mắt, vaccine lo về sau. Tiêm theo lịch của trạm y tế.', 'They work as a team: milk covers now, vaccines cover later. Follow the clinic’s schedule.'),
            { svg: figP1, alt: q('Một ống tiêm.', 'A syringe.') }),
          mc('b11bm-p2', 'what-if',
            q('Giả sử tuyến yên của người mẹ vẫn tiết đủ prolactin, nhưng không tiết được oxytocin. Bé sẽ gặp chuyện gì?', 'Suppose a mother’s pituitary makes enough prolactin but no oxytocin. What would her baby find?'),
            [
              [q('Không có giọt sữa nào được tạo ra', 'No milk is made at all'), q('Hormone nào lo việc làm ra sữa?', 'Which hormone handles making milk?')],
              [q('Sữa phun mạnh hơn', 'Milk gushes out faster'), q('Ai ra lệnh cho cơ quanh tuyến sữa co lại?', 'What tells the muscle round the glands to squeeze?')],
              [q('Sữa có trong tuyến mà rất khó chảy ra', 'Milk is in the glands but hardly flows'), q('Làm ra và đẩy ra là hai việc của hai hormone.', 'Making and pushing out are two jobs for two hormones.'), true],
              [q('Sữa đổi thành vị dâu, có thêm trân châu và một cái ống hút màu hồng', 'The milk turns strawberry flavoured and comes with tapioca pearls and a big pink straw'), q('Hormone có pha trà sữa không?', 'Do hormones make bubble tea?')]
            ],
            q('Mẹ quá đau hay quá căng thẳng thì oxytocin cũng tiết kém. Được nghỉ, được giúp việc nhà là rất quý.', 'Pain and stress also hold oxytocin back. Rest and help at home matter a lot.'),
            { svg: figP2, alt: q('Một chấm xanh, một chấm xám bị gạch.', 'A green dot and a crossed-out grey dot.') }),
          mc('b11bm-p3', 'explain',
            q('Mẹ bị cảm nhẹ. Bác sĩ dặn: rửa tay, đeo khẩu trang và cứ cho em bú tiếp. Bú lúc này có lợi gì cho em?', 'Mum has a mild cold. The doctor says: wash hands, wear a mask and keep breastfeeding. How does feeding help the baby now?'),
            [
              [q('Sữa lúc này ngọt hơn', 'The milk is sweeter now'), q('Vị ngọt có chặn được virus không?', 'Does sweetness stop viruses?')],
              [q('Cơ thể mẹ đang làm kháng thể chống đúng virus đó, và chúng vào sữa', 'Her body is making antibodies against that very virus, and they enter the milk'), q('Em nhận được đúng loại lá chắn đang cần.', 'The baby gets just the shield it needs.'), true],
              [q('Em bị lây cho quen', 'The baby gets used to being ill'), q('Để trẻ sơ sinh bệnh có an toàn không?', 'Is it safe to let a newborn fall ill?')],
              [q('Sữa làm mẹ hết cảm ngay', 'Feeding cures Mum at once'), q('Kháng thể trong sữa đi vào ai?', 'Whose body do milk antibodies go into?')]
            ],
            q('Mẹ uống thuốc gì cũng nên hỏi bác sĩ trước. Trẻ dưới 3 tháng bị sốt thì phải đi khám ngay.', 'Ask a doctor before taking any medicine. A baby under 3 months with a fever must see a doctor at once.'),
            { svg: figP3, alt: q('Người đeo khẩu trang.', 'A person in a mask.') }),
          {
            id: 'b11bm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bé nặng 5 kg. Tính thử mỗi ngày bé cần 150 ml sữa cho mỗi kilôgam, chia đều 6 cữ. Mỗi cữ bao nhiêu mililít?', 'A baby weighs 5 kg. Say it needs 150 ml of milk per kilogram a day, split evenly into 6 feeds. How many millilitres is each feed?'),
            figure: { svg: figP4, alt: q('Bình sữa và em bé.', 'A bottle and a baby.') },
            answer: 125, tolerance: 0, unit: q('ml', 'ml'),
            commonErrors: [
              { value: 750, feedback: q('Đó là lượng cho cả ngày. Còn chia cho các cữ nữa.', 'That is a whole day. It still has to be split into feeds.') },
              { value: 25, feedback: q('Con mới tính cho một kilôgam. Bé nặng bao nhiêu?', 'That is for one kilogram. How much does the baby weigh?') }
            ],
            wrongFeedback: q('Tính lượng sữa cả ngày trước.', 'Find the milk for the whole day first.'),
            hint: q('Nhân cân nặng với lượng cho mỗi kilôgam, rồi chia cho số cữ.', 'Multiply weight by the amount per kilogram, then divide by the feeds.'),
            explain: q('Đây là bài tính thôi. Bé thật ăn theo nhu cầu, lượng bao nhiêu thì hỏi bác sĩ.', 'This is just a sum. Real babies feed when hungry; ask a doctor about amounts.')
          },
          {
            id: 'b11bm-p5', type: 'order', kind: 'predict',
            prompt: q('Một cữ bú diễn ra trong cơ thể mẹ. Xếp thứ tự.', 'What happens in the mother during a feed. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bé ngậm và mút', 'The baby latches on and sucks') },
              { text: q('Tín hiệu theo dây thần kinh lên não', 'A signal runs along nerves to the brain') },
              { text: q('Tuyến yên thả hormone vào máu', 'The pituitary releases hormones into the blood') },
              { text: q('Cơ quanh tuyến sữa co, sữa chảy ra', 'Muscle round the milk glands squeezes and milk flows') }
            ],
            wrongFeedback: q('Não có biết bé đang bú trước khi nhận tín hiệu không?', 'Does the brain know before the signal arrives?'),
            hint: q('Mút, tín hiệu, hormone, sữa chảy.', 'Suck, signal, hormone, flow.'),
            explain: q('Có mẹ chỉ nghe con khóc là sữa đã chảy. Não học được mối liên hệ đó.', 'Some mothers leak milk just hearing a baby cry. The brain has learned the link.')
          },
          mc('b11bm-p6', 'compute',
            q('Kháng thể em nhận từ mẹ trước khi sinh cứ 28 ngày lại giảm còn một nửa. Sau 84 ngày, còn bao nhiêu phần trăm so với lúc đầu?', 'Antibodies a baby got before birth halve every 28 days. After 84 days, what per cent of the original is left?'),
            [
              [q('12,5%', '12.5%'), q('Đếm số lần giảm một nửa, rồi chia đôi bấy nhiêu lần.', 'Count the halvings, then halve that many times.'), true],
              [q('25%', '25%'), q('Con chia đôi thiếu một lần.', 'You are one halving short.')],
              [q('6,25%', '6.25%'), q('Con chia đôi dư một lần.', 'You halved one time too many.')],
              [q('0%', '0%'), q('Mỗi lần mất một nửa, vậy có lần nào mất sạch không?', 'Each time half goes. Does it ever all go at once?')]
            ],
            q('Vì vậy nhiều mũi vaccine đầu tiên được tiêm khi bé mới khoảng hai tháng tuổi.', 'That is why many first vaccines are given at about two months old.'),
            { svg: figP6, alt: q('Nhiều kháng thể hình chữ Y.', 'Many Y-shaped antibodies.') })
        ]
      },
      apply: {
        intro: q('Hũ mật ong của bà ngoại, thúng xôi buổi sáng, và chuyện buồn của dì Út.', 'Grandma’s honey jar, a morning rice basket and Aunt Ut’s sadness.'),
        questions: [
          mc('b11bm-a1', 'real-world',
            q('Em bé 4 tháng không chịu bú bình. Bà ngoại tính chấm chút mật ong lên núm vú cho em thích. Con nói sao?', 'A 4-month-old will not take a bottle. Grandma plans to dab honey on the teat to tempt the baby. What do you say?'),
            [
              [q('Đừng ạ: dưới một tuổi không dùng mật ong, vì có thể có bào tử gây liệt cơ', 'Please do not: no honey before age one, as it may carry spores that cause paralysis'), q('Ruột em chưa đủ sức chặn bào tử đó nảy mầm.', 'A baby’s gut cannot yet stop those spores growing.'), true],
              [q('Chấm chút xíu thôi thì được', 'Just a tiny dab is fine'), q('Bào tử nhỏ cỡ nào, mắt có thấy không?', 'How small is a spore? Can you see it?')],
              [q('Đun nóng mật ong rồi chấm', 'Warm the honey first'), q('Bào tử này chịu nóng giỏi hay dở?', 'Do these spores stand heat well or badly?')],
              [q('Để con nếm thử hết sạch cả hũ trước coi có ngon không, rồi bà cháu mình tính tiếp ạ', 'Let me taste the whole jar first to see if it is nice, and then we can talk about it'), q('Vậy có giúp gì cho em không?', 'Would that help the baby?')]
            ],
            q('Em lỡ ăn mật ong mà táo bón, bú yếu, khóc yếu, người mềm thì đưa đi cấp cứu ngay.', 'If a baby has had honey and is constipated, sucks or cries weakly or goes floppy, go to emergency care at once.'),
            { svg: figA1, alt: q('Hũ mật ong và em bé.', 'A honey jar and a baby.') }),
          mc('b11bm-a2', 'connect',
            q('Cô bán xôi mỗi sáng nhìn thúng: hôm nào hết sớm thì mai nấu thêm, hôm nào ế thì mai nấu bớt. Giống điều gì trong bài?', 'A sticky-rice seller checks her basket daily. Sold out early? She cooks more tomorrow. Leftovers? She cooks less. What in the lesson is this like?'),
            [
              [q('Kháng thể bám vào vi khuẩn', 'Antibodies gripping bacteria'), q('Ở đây có ai bị chặn lại không?', 'Is anyone being blocked here?')],
              [q('Kháng thể mượn hết dần', 'Borrowed antibodies fading'), q('Thúng xôi tự hết hay được mua hết?', 'Does the rice fade away or get bought?')],
              [q('Sữa đầu có màu vàng', 'The first milk being yellow'), q('Màu của xôi có làm cô nấu nhiều hơn không?', 'Does its colour make her cook more?')],
              [q('Mẹ làm nhiều hay ít sữa tuỳ vào phần bé đã lấy đi', 'How much a mother makes depends on what the baby has taken'), q('Lượng lấy ra quyết định lượng làm thêm.', 'What is taken out sets what is made.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cô bán xôi tự tính, còn cơ thể mẹ làm bằng hormone, không cần nghĩ.', 'The picture breaks at one point: the seller plans, while the body uses hormones without thinking.'),
            { svg: figA2, alt: q('Ba hộp xôi xếp chồng.', 'Three stacked rice boxes.') }),
          {
            id: 'b11bm-a3', type: 'open', kind: 'explain',
            prompt: q('Dì Út mới sinh, bệnh nên không cho bú được, phải dùng sữa bột. Hàng xóm chê: “Mẹ gì mà kì!” Dì buồn. Con nói gì với dì?', 'Aunt Ut has a new baby. Illness means she cannot breastfeed, so she uses formula. A neighbour sneers, “What sort of mother is that?” She is sad. What do you tell her?'),
            figure: { svg: figA3, alt: q('Bình sữa và một lời nói.', 'A bottle and a speech bubble.') },
            points: [
              q('Không cho bú được không phải là lỗi của dì.', 'Not being able to breastfeed is not her fault.'),
              q('Sữa bột pha đúng hướng dẫn, nước và bình sạch thì bé vẫn lớn khoẻ.', 'Formula mixed as the label says, with clean water and bottles, helps babies grow well.'),
              q('Buồn hoài, mất ngủ thì nên nói với người thân và bác sĩ.', 'If sadness or sleeplessness goes on, tell family and a doctor.')
            ],
            model: q('Con nói: “Dì đâu có lỗi. Dì bệnh thì phải lo khoẻ trước chứ. Bé uống sữa bột pha đúng vẫn lớn, vẫn được dì ôm, dì hát cho nghe. Để con rửa bình phụ dì nha. Dì mà buồn hoài, ngủ không được thì nói với cả nhà, rồi mình đi bác sĩ.”', 'I say, “It is not your fault. You are ill, so getting well comes first. A baby on properly mixed formula still grows, and still gets your hugs and songs. Let me help wash the bottles. If you keep feeling sad or cannot sleep, tell us and we will see a doctor together.”'),
            explain: q('Sữa mẹ có nhiều cái hay, nhưng một em bé được no và được thương là điều quan trọng nhất.', 'Breast milk has many gifts, but a fed and loved baby matters most.')
          }
        ],
        mission: q('Rắc chút tiêu lên hai cái đĩa, một đĩa khô, một đĩa thoa lớp dầu ăn mỏng. Nghiêng cả hai rồi gõ nhẹ. Đĩa nào giữ tiêu lại? Lớp phủ mỏng cũng đổi được chuyện bám dính.', 'Sprinkle pepper on two plates, one dry and one with a thin film of cooking oil. Tilt both and tap gently. Which one holds the pepper? Even a thin coating changes what sticks.')
      },
      review: {
        cards: [
          { id: 'b11bm-r1', front: q('Sữa non là gì?', 'What is colostrum?'), back: q('Sữa mấy ngày đầu, đặc, giàu kháng thể.', 'The first days’ milk, thick and rich in antibodies.') },
          { id: 'b11bm-r2', front: q('IgA trong sữa làm gì?', 'What does IgA in milk do?'), back: q('Giữ vi khuẩn khó bám vào thành ruột.', 'It keeps germs from clinging to the gut.') },
          { id: 'b11bm-r3', front: q('Prolactin và oxytocin khác nhau thế nào?', 'How do prolactin and oxytocin differ?'), back: q('Một cái làm sữa, một cái đẩy sữa ra.', 'One makes milk; the other pushes it out.') },
          { id: 'b11bm-r4', front: q('Miễn dịch mẹ cho có lâu không?', 'Does immunity from Mum last?'), back: q('Không, nó giảm dần sau mấy tháng.', 'No, it fades over some months.') },
          { id: 'b11bm-r5', front: q('Mấy tuổi mới được ăn mật ong?', 'At what age is honey allowed?'), back: q('Từ một tuổi trở lên.', 'From one year old.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
