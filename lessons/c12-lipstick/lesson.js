/* Lesson: c12-lipstick — Son môi: sáp (ester), dầu, hạt màu, thuốc nhuộm acid yếu đổi màu theo pH (Hoá học 12, ester và lipid, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-lipstick/stick-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', GO = '#fbbf24', CR = '#e11d48', PK = '#f472b6', WX = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function stick(x, y, c) { return '<path d="M' + (x - 12) + ',' + (y + 4) + ' V' + (y - 24) + ' L' + (x + 12) + ',' + (y - 38) + ' V' + (y + 4) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x - 16, y + 4, 32, 38, GO, 3); }
  function lips(x, y, c) { return '<path d="M' + (x - 36) + ',' + y + ' Q' + (x - 16) + ',' + (y - 20) + ' ' + x + ',' + (y - 10) + ' Q' + (x + 16) + ',' + (y - 20) + ' ' + (x + 36) + ',' + y + ' Q' + x + ',' + (y + 32) + ' ' + (x - 36) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y + 6) + ' ' + (x + 34) + ',' + y, INK, 3); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(stick(66, 62, WH) + lips(127, 62, PK) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWax = mid(path('M58,24 V102 M82,24 V102 M106,24 V102 M130,24 V102 M154,24 V102 M58,36 H154 M58,63 H154 M58,90 H154', GO, 7));
  var figOil = mid(rect(56, 22, 96, 82, WX, 6) + [[76, 42], [106, 42], [134, 42], [76, 72], [106, 72], [134, 72]].map(function (p) { return ball(p[0], p[1], 10, '#fef9c3'); }).join(''));
  var figPig = mid(rect(56, 22, 96, 82, WX, 6) + [[70, 38], [96, 34], [122, 42], [140, 34], [80, 62], [108, 64], [136, 66], [70, 88], [98, 90], [126, 88]].map(function (p) { return ball(p[0], p[1], 5, CR); }).join(''));

  /* learning part 2 */
  var figHide = mid(stick(104, 62, WH));
  var figShow = mid(ball(72, 62, 16, WH) + ball(94, 44, 7, GY) + path('M104,66 H122 M113,57 L123,66 L113,75', GN, 5) + ball(144, 62, 16, PK));
  var figStain = mid(rect(54, 74, 100, 30, '#fcd9b6', 4) + [66, 85, 104, 123, 142].map(function (x) { return ball(x, 66, 7, PK); }).join(''));

  /* learning part 3 */
  var figSeal = mid(lips(104, 76, '#fda4af') + path('M62,48 Q104,22 146,48', GO, 7));
  var figLabel = mid(rect(66, 18, 76, 88, WH, 5) + path('M78,38 H130 M78,54 H130 M78,70 H130 M78,86 H110', DG, 4));

  /* questions */
  var figC1 = card(lips(104, 66, CR) + '<path d="M140,14 Q152,32 140,36 Q128,32 140,14 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(76, 60, 21, '#fcd9b6') + ball(132, 60, 21, '#a16207') + path('M67,68 Q76,74 85,68 M123,68 Q132,74 141,68', PK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(stick(76, 62, CR) + '<circle cx="132" cy="64" r="20" fill="none" stroke="' + GO + '" stroke-width="7"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card(stick(80, 62, WH) + '<path d="M134,40 Q154,70 134,80 Q114,70 134,40 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP3 = card(stick(76, 62, CR) + stick(132, 62, '#9f1239') + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 28, 34, 72, WX, 4) + rect(114, 72, 34, 28, GO, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 56, 92, 20, WH, 3) + rect(60, 56, 18, 20, '#ef4444', 1) + rect(78, 56, 18, 20, '#fb923c', 1) + rect(96, 56, 18, 20, YL, 1) + rect(114, 56, 18, 20, '#4ade80', 1) + rect(132, 56, 20, 20, '#60a5fa', 1) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(84, 62, 28, '#fcd9b6') + ball(74, 56, 3, INK) + ball(94, 56, 3, INK) + path('M74,74 Q84,80 94,74', CR, 6) + stick(138, 62, CR) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(58, 40, 24, 60, '#f87171', 4) + rect(92, 40, 24, 60, '#a78bfa', 4) + rect(126, 40, 24, 60, '#4ade80', 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(76, 48, 15, '#fcd9b6') + ball(134, 48, 15, '#fcd9b6') + stick(105, 72, CR) + sep(172) + ques(286, 84), 126);
  var figSummary = figShow;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-lipstick',
    version: 1,
    minutes: 45,
    summary: q('Son môi là khung sáp chứa dầu và hạt màu. Son đổi màu có thuốc nhuộm acid yếu: khô thì không màu, gặp môi ẩm thì nhường H⁺ và hoá hồng.', 'Lipstick is a wax frame holding oil and colour. Colour-changing kinds use weak-acid dyes: clear when dry, pink once moist lips take their H⁺.'),
    terms: [q('sáp', 'wax'), q('ester', 'ester'), q('acid yếu', 'weak acid'), q('hạt màu', 'pigment')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Phổ Biến', verified: '2026-12-27', title: q('Son môi được làm từ gì?', 'What lipstick is made of (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NaBJgR5k9LI' },
      { kind: 'video', lang: 'en', source: 'National Geographic', verified: '2026-12-27', title: q('Trong thỏi son có gì? (tiếng Anh)', 'Lipstick: Ingredients with George Zaidan'), url: 'https://www.youtube.com/watch?v=kfKrPGfwgkI' }
    ],
    steps: {
      hook: {
        scenario: q('Dì Út khoe cây son mới: trong veo như thạch, chẳng có chút màu nào. Lan bĩu môi: “Son gì mà như nến trắng.” Dì cười, thoa một lượt. Vài giây sau, môi dì hồng rực. Lan ngó lại thỏi son: vẫn trong veo.', 'Aunt Ut shows off a new lipstick, clear as jelly with no colour at all. “It looks like a candle,” Lan sniffs. Her aunt smiles and puts it on. Seconds later her lips are bright pink. Lan checks the stick: still clear.'),
        prompt: q('Màu hồng ở đâu ra?', 'Where did the pink come from?'),
        figure: { svg: figHook, alt: q('Thỏi son trắng và đôi môi hồng.', 'A white stick and pink lips.') },
        options: [
          { text: q('Dì cắn môi cho máu dồn lên', 'She bit her lips to bring up the blood') },
          { text: q('Màu giấu trong vỏ son phun ra', 'Colour sprayed out of the case') },
          { text: q('Một chất không màu đổi thành hồng khi chạm môi', 'A clear substance turned pink on her lips') }
        ],
        answer: 2,
        reveal: q('Một chất không màu đổi thành hồng khi chạm môi. Trong thỏi son khô, thuốc nhuộm ở dạng không màu. Môi thì luôn ẩm và ít chua hơn. Gặp chỗ đó, phân tử nhường đi H⁺, và dạng mới của nó có màu hồng.', 'A clear substance turned pink on her lips. In the dry stick the dye is in its clear form. Lips are always moist and less sour. There the molecule gives up H⁺, and its new form is pink.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-lipstick/stick-lab',
        tasks: [
          { id: 'c12ls-t1', auto: true, text: q('Mở Cứng hay mềm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harder or softer. Get 4 cases right on the first guess.') },
          { id: 'c12ls-t2', auto: true, text: q('Mở Chăm môi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after lips. Get 4 cases right on the first guess.') },
          { id: 'c12ls-t3', auto: false, text: q('Nhỏ một giọt nước và một giọt dầu ăn lên giấy nến. Giọt nào tròn lên, giọt nào loang ra? Rồi đánh dấu.', 'Put a drop of water and a drop of cooking oil on wax paper. Which beads up and which spreads? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong thỏi son có gì?', 'What is in a stick?'), items: [
              { svg: figWax, alt: q('Khung lưới màu vàng.', 'A yellow lattice.'), text: q('**Sáp** giữ thỏi son đứng thẳng. Sáp ong chứa nhiều **ester** của **acid béo** với **alcohol mạch dài**.', '**Wax** keeps the stick upright. Beeswax is rich in **esters** of **fatty acids** and **long-chain alcohols**.') },
              { svg: figOil, alt: q('Khung sáp với các giọt dầu tròn.', 'Wax holding round drops of oil.'), text: q('**Dầu thầu dầu** nằm trong khung sáp. Nó là **chất béo lỏng**, giúp son **trơn và bóng**.', '**Castor oil** sits in the wax frame. It is a **liquid fat** that makes lipstick **slippery and shiny**.') },
              { svg: figPig, alt: q('Khung sáp với nhiều hạt đỏ nhỏ.', 'Wax dotted with small red grains.'), text: q('Son thường có **hạt màu không tan**, như **oxide sắt** đỏ nâu, rải đều trong sáp.', 'Ordinary lipstick has **insoluble pigments**, such as red-brown **iron oxide**, spread through the wax.') }
          ] },
          { type: 'check', question: mc('c12ls-c1', 'predict',
            q('Lan thoa thử chút son sáp đỏ lên mu bàn tay rồi xả bằng nước lã, không xà phòng. Vệt son sẽ ra sao?', 'Lan dabs a waxy red lipstick on the back of her hand, then rinses with plain water, no soap. What happens to the mark?'),
            [
              [q('Trôi sạch trong một giây', 'Gone in a second'), q('Đổ nước lên chảo dính mỡ thì mỡ có trôi hết không?', 'Does water alone clean a greasy pan?')],
              [q('Hầu như còn nguyên', 'It hardly budges'), q('Sáp và dầu không tan trong nước, nên nước lướt qua.', 'Wax and oil do not dissolve in water, so it slides off.'), true],
              [q('Nổi bọt trắng', 'White foam appears'), q('Muốn có bọt thì cần thêm gì?', 'What do you need for foam?')],
              [q('Vệt son sợ nước nên leo dần lên khuỷu tay, chui vô tay áo rồi trốn luôn trong đó', 'The mark is afraid of water, climbs to the elbow, slips into the sleeve and hides there for good'), q('Son có chân không?', 'Has lipstick got legs?')]
            ],
            q('Muốn chùi sạch thì dùng dầu tẩy trang hoặc xà phòng dịu.', 'To clean it off, use a cleansing oil or mild soap.'),
            { svg: figC1, alt: q('Đôi môi đỏ và giọt nước.', 'Red lips and a drop of water.') }) },
          { type: 'chain', title: q('Bí mật của son đổi màu', 'The secret of the clear stick'), items: [
              { svg: figHide, alt: q('Thỏi son màu trắng.', 'A white lipstick.'), text: q('Loại này dùng **thuốc nhuộm acid yếu**. Trong sáp khô, **không có nước**, nó ở dạng **không màu**.', 'This kind uses a **weak-acid dye**. In dry wax, with **no water**, it stays in its **clear** form.') },
              { svg: figShow, alt: q('Quả cầu trắng, mũi tên, quả cầu hồng.', 'A white ball, an arrow, a pink ball.'), text: q('Lên môi ẩm, phân tử **nhường H⁺**. Các electron sắp xếp lại, nó nuốt ánh sáng xanh lục và hiện **màu hồng**.', 'On moist lips the molecule **gives up H⁺**. Its electrons rearrange, it absorbs green light and looks **pink**.') },
              { svg: figStain, alt: q('Các chấm hồng bám trên lớp da.', 'Pink dots stuck to skin.'), text: q('Dạng hồng **bám vào da môi**, nên chùi lớp sáp đi rồi vẫn còn **màu lưu lại**.', 'The pink form **clings to lip skin**, so a **stain** remains even after the wax is wiped away.') }
          ] },
          { type: 'check', question: mc('c12ls-c2', 'explain',
            q('Quảng cáo nói: “Màu hồng riêng của bạn, không ai giống ai!” Vậy mà cả nhà Lan thử, ai cũng ra hồng gần như nhau. Vì sao?', 'An advert says, “A pink that is yours alone!” Yet all of Lan’s family try it and get nearly the same pink. Why?'),
            [
              [q('Cả nhà có cùng tâm trạng', 'They are all in the same mood'), q('Tâm trạng có làm đổi phân tử thuốc nhuộm không?', 'Do moods change dye molecules?')],
              [q('Son bị hỏng', 'The stick is spoiled'), q('Hỏng thì sao vẫn lên màu đẹp?', 'If so, why does it colour so well?')],
              [q('Môi ai cũng đủ ẩm và đủ kém chua để thuốc nhuộm đổi hết', 'Everyone’s lips are moist enough and far from sour enough to turn all the dye'), q('Ngưỡng đổi màu nằm rất xa pH của da người.', 'The switching point is far from the pH of human skin.'), true],
              [q('Cây son lười quá, học thuộc đúng một màu rồi ai hỏi cũng trả lời y như vậy cho xong chuyện', 'The stick is so lazy that it learned a single colour by heart and gives that answer to everyone who asks'), q('Cây son có đi học không?', 'Do lipsticks go to school?')]
            ],
            q('Khác nhau chút ít là do màu môi sẵn có và thoa dày hay mỏng.', 'Small differences come from your own lip colour and how thickly you apply it.'),
            { svg: figC2, alt: q('Hai người, môi cùng màu hồng.', 'Two people with the same pink lips.') }) },
          { type: 'chain', title: q('Son và môi mình', 'Lipstick and your lips'), items: [
              { svg: figSeal, alt: q('Đôi môi dưới một vòm vàng.', 'Lips under a golden arch.'), text: q('Da môi **mỏng**, hầu như **không có tuyến dầu**. Lớp sáp giúp nước **bay hơi chậm lại**.', 'Lip skin is **thin** with almost **no oil glands**. A wax layer **slows water loss**.') },
              { svg: figLabel, alt: q('Tờ nhãn có nhiều dòng chữ.', 'A label with lines of text.'), text: q('Nhãn ghi **thành phần** và **hạn dùng sau khi mở**. Mã **CI** là số hiệu của chất màu.', 'The label lists **ingredients** and **how long it keeps once open**. **CI** numbers name the colours.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể công thức kiểu mẫu. Mỗi hãng pha khác nhau, và nhiều cây son dùng cả hạt màu lẫn thuốc nhuộm.', 'We describe a typical recipe. Brands differ, and many lipsticks use both pigments and dyes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này không tan, hay nó đang đổi dạng?', 'Ask: does this substance just not dissolve, or is it changing form?') },
        keyPoints: [
          { svg: figWax, alt: q('Sáp dựng khung, dầu làm trơn.', 'Wax frames it; oil makes it slippery.'), text: q('Sáp ong chứa nhiều ester mạch dài.', 'Beeswax is rich in long-chain esters.') },
          { svg: figShow, alt: q('Nhường H⁺, thuốc nhuộm hoá hồng.', 'Giving up H⁺, the dye turns pink.'), text: q('Cần môi ẩm và ít chua.', 'It needs moist, less sour lips.') },
          { svg: figLabel, alt: q('Đọc nhãn, không dùng chung son.', 'Read labels; do not share lipstick.'), text: q('Virus lây qua đồ chạm môi.', 'Viruses spread on things that touch lips.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Con đã biết ester sinh ra từ acid và alcohol. Sáp ong cũng là ester, chỉ khác là hai mạch đều rất dài.', 'You know esters form from an acid and an alcohol. Beeswax is made of esters too, but both chains are very long.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ls-p1', 'find-error',
            q('Bà bán hàng chà nhẫn vàng lên vệt son, thấy vệt sẫm liền nói: “Đó, son này có chì!” Nhầm ở đâu?', 'A seller rubs a gold ring on a smear of lipstick, sees a dark streak and says, “See, this one has lead!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chà nhẫn lên cây nến trắng thử, có vệt không?', 'Try the ring on a white candle: is there a streak?')],
              [q('Phải nói là có thuỷ ngân', 'It should say mercury'), q('Vệt sẫm có ghi tên chất nào không?', 'Does a dark streak carry a name tag?')],
              [q('Phải dùng nhẫn bạc mới đúng', 'It needs a silver ring'), q('Đổi nhẫn có biến nó thành máy đo không?', 'Does another ring make it a meter?')],
              [q('Kim loại cọ lên sáp nào cũng có thể để vệt; muốn biết có chì phải đo ở phòng thí nghiệm', 'Metal rubbed on any wax may leave a streak; to find lead you need a laboratory'), q('Một phép thử tốt phải cho kết quả khác khi không có chì.', 'A good test must give a different result when there is no lead.'), true]
            ],
            q('Mua hàng có nhãn, có nơi chịu trách nhiệm thì yên tâm hơn trò thử nhẫn.', 'A proper label and a known maker protect you better than a ring trick.'),
            { svg: figP1, alt: q('Thỏi son và chiếc nhẫn vàng.', 'A lipstick and a gold ring.') }),
          mc('c12ls-p2', 'what-if',
            q('Giả sử lúc nấu mẻ son đổi màu, có người lỡ tay đổ vô một ca nước máy. Chuyện gì dễ xảy ra?', 'Suppose someone spills a jug of tap water into a batch of colour-changing lipstick as it cooks. What is likely?'),
            [
              [q('Son thơm hơn', 'It smells nicer'), q('Nước máy có mùi thơm không?', 'Does tap water smell sweet?')],
              [q('Sáp tan hết vào nước', 'All the wax dissolves in the water'), q('Sáp có tan trong nước không?', 'Does wax dissolve in water?')],
              [q('Son hoá hồng sẵn, chưa kịp thoa', 'It goes pink before anyone wears it'), q('Nước máy gần trung tính, đủ cho thuốc nhuộm đổi dạng.', 'Tap water is near neutral, enough to switch the dye.'), true],
              [q('Mẻ son uống no nước rồi buồn ngủ, ngáy khò khò, cả xưởng phải đi nhón chân cho nó ngủ', 'The batch drinks its fill, dozes off and snores, so the whole workshop has to tiptoe around it'), q('Son có biết ngủ không?', 'Can lipstick sleep?')]
            ],
            q('Nên người ta giữ loại son này thật khô khi sản xuất.', 'So makers keep this kind of lipstick very dry.'),
            { svg: figP2, alt: q('Thỏi son trắng cạnh giọt nước.', 'A white stick by a drop of water.') }),
          mc('c12ls-p3', 'explain',
            q('Hai thỏi cùng màu đỏ: một thỏi lên môi bóng loáng, thỏi kia lì như nhung. Thỏi lì khác ở chỗ nào?', 'Two sticks of the same red: one looks glossy on lips, the other as matt as velvet. How is the matt one different?'),
            [
              [q('Nó có nhiều nước hơn', 'It has more water'), q('Son sáp có chứa nhiều nước không?', 'Does waxy lipstick hold much water?')],
              [q('Ít dầu, nhiều bột, mặt nhám nên ánh sáng tản đi khắp phía', 'Less oil and more powder, so its rough surface scatters light every way'), q('Mặt phẳng bóng thì dội ánh sáng gọn về một hướng.', 'A smooth, oily surface sends light back in one direction.'), true],
              [q('Nó cũ hơn', 'It is older'), q('Để lâu có làm son nào cũng lì đi không?', 'Does age turn every lipstick matt?')],
              [q('Nó được đánh bóng kĩ hơn', 'It has been polished more'), q('Đánh bóng thì bóng lên hay lì đi?', 'Does polishing add shine or remove it?')]
            ],
            q('Ít dầu nên son lì cũng dễ làm môi thấy khô.', 'With less oil, matt lipstick can also feel drying.'),
            { svg: figP3, alt: q('Hai thỏi son đỏ.', 'Two red lipsticks.') }),
          {
            id: 'c12ls-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một thỏi son nặng 3,5 g, gồm 65% dầu thầu dầu và 15% sáp ong, còn lại là chất khác. Dầu nhiều hơn sáp ong bao nhiêu miligam?', 'A stick weighs 3.5 g: 65% castor oil, 15% beeswax and the rest other things. How many milligrams more oil than beeswax is there?'),
            figure: { svg: figP4, alt: q('Cột dầu cao, cột sáp thấp.', 'A tall oil bar and a short wax bar.') },
            answer: 1750, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 2275, feedback: q('Đó là lượng dầu. Còn trừ sáp ong nữa.', 'That is the oil. Now take away the wax.') },
              { value: 525, feedback: q('Đó là lượng sáp ong.', 'That is the beeswax.') }
            ],
            wrongFeedback: q('Hai phần trăm chênh nhau bao nhiêu?', 'How far apart are the two percentages?'),
            hint: q('Lấy phần chênh đó nhân với khối lượng thỏi son, nhớ đổi ra miligam.', 'Multiply that gap by the mass of the stick, in milligrams.'),
            explain: q('Phần lớn thỏi son là chất béo, chứ không phải màu.', 'Most of a lipstick is fat, not colour.')
          },
          {
            id: 'c12ls-p5', type: 'order', kind: 'predict',
            prompt: q('Một thỏi son ra đời thế nào? Xếp thứ tự.', 'How is a lipstick made? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đun sáp và dầu cho chảy lỏng', 'Melt the waxes and oil together') },
              { text: q('Khuấy bột màu vào cho đều', 'Stir in the colour until even') },
              { text: q('Rót vào khuôn hình viên đạn', 'Pour into bullet-shaped moulds') },
              { text: q('Để nguội, gắn vào vỏ', 'Let it cool and fit the case') }
            ],
            wrongFeedback: q('Muốn trộn bột màu cho đều thì sáp phải đặc hay lỏng?', 'To mix colour evenly, should the wax be solid or liquid?'),
            hint: q('Chảy, trộn, rót, nguội.', 'Melt, mix, pour, cool.'),
            explain: q('Nhiều nơi còn lướt thỏi son qua lửa rất nhanh cho mặt láng.', 'Many makers flash the stick through a flame to smooth it.')
          },
          mc('c12ls-p6', 'compute',
            q('Một thuốc nhuộm bắt đầu lên màu khi pH vượt 2,5. Môi có pH khoảng 5,5. Nồng độ H⁺ trên môi nhỏ hơn mức ở ngưỡng đó bao nhiêu lần?', 'A dye starts to colour when pH rises above 2.5. Lips are at about pH 5.5. How many times lower is the H⁺ concentration on lips than at that threshold?'),
            [
              [q('1 000 lần', '1,000 times'), q('Cứ hơn một đơn vị pH là nồng độ H⁺ nhỏ đi mười lần.', 'Each step of pH makes H⁺ ten times lower.'), true],
              [q('3 lần', '3 times'), q('pH là thang lôgarit, không trừ rồi thôi được.', 'pH is a log scale; subtracting is not the end.')],
              [q('30 lần', '30 times'), q('Mỗi bậc là nhân mười, chứ không cộng mười.', 'Each step multiplies by ten; it does not add ten.')],
              [q('10 000 lần', '10,000 times'), q('Con đếm dư một bậc.', 'You counted one step too many.')]
            ],
            q('Vượt xa như vậy nên thuốc nhuộm đổi gần như trọn vẹn.', 'That is so far past the point that nearly all the dye switches.'),
            { svg: figP6, alt: q('Dải màu đo pH.', 'A pH colour strip.') })
        ]
      },
      apply: {
        intro: q('Em gái cắn son, nước bắp cải tím, và cây son chuyền tay trước giờ diễn.', 'A sister who bites a lipstick, red-cabbage juice and a lipstick passed round before a show.'),
        questions: [
          mc('c12ls-a1', 'real-world',
            q('Em gái ba tuổi cắn một miếng son của mẹ, vẫn chạy chơi bình thường. Con làm gì?', 'Your three-year-old sister bites off a piece of Mum’s lipstick and goes on playing as usual. What do you do?'),
            [
              [q('Lấy phần còn lại ra, báo người lớn liền, giữ vỏ son để hỏi bác sĩ', 'Take the rest away, tell an adult at once and keep the case to show a doctor'), q('Vỏ son cho biết em đã nuốt chất gì.', 'The case shows what she has swallowed.'), true],
              [q('Móc họng cho em ói', 'Make her vomit'), q('Bác sĩ có dặn làm vậy không?', 'Did a doctor tell you to?')],
              [q('Giấu mẹ kẻo bị la', 'Hide it so Mum will not be cross'), q('Lỡ lát nữa em mệt thì ai biết đường mà lo?', 'If she feels ill later, who would know why?')],
              [q('Cho em ăn thêm một thỏi màu cam cho đủ cặp, rồi chụp hình coi bụng em đổi sang màu gì', 'Give her an orange one to make a pair, then take photos to see what colour her tummy goes'), q('Son có phải kẹo không?', 'Is lipstick a sweet?')]
            ],
            q('Một miếng nhỏ thường ít hại, nhưng khó thở, sưng môi, ói nhiều hay lừ đừ thì gọi 115.', 'A small bite is usually low risk, but call 115 for trouble breathing, swelling, repeated vomiting or drowsiness.'),
            { svg: figA1, alt: q('Em bé miệng dính son.', 'A small child with a red mouth.') }),
          mc('c12ls-a2', 'connect',
            q('Nhỏ chanh vô nước bắp cải tím thì ra đỏ, khuấy xà phòng vô thì ra xanh. Giống điều gì trong bài?', 'Lemon turns red-cabbage juice red; soap turns it green. What in the lesson is this like?'),
            [
              [q('Sáp làm khung cho thỏi son', 'Wax framing the stick'), q('Ở đây có cái gì đứng thành khung không?', 'Is anything holding a shape here?')],
              [q('Hạt màu không tan', 'Colour grains that do not dissolve'), q('Nước bắp cải có hạt lơ lửng không?', 'Are there grains in the juice?')],
              [q('Sáp giữ nước cho môi', 'Wax keeping lips moist'), q('Ở đây có gì che cho khỏi khô không?', 'Is anything being kept from drying?')],
              [q('Phân tử nhận hay nhường H⁺ thì màu khác đi', 'A molecule takes or gives up H⁺ and its colour shifts'), q('Cùng một chất, hai dạng, hai màu.', 'One substance, two forms, two colours.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bắp cải đổi qua nhiều màu, còn thuốc nhuộm trong son chỉ có hai dạng, không màu và hồng.', 'The picture breaks at one point: cabbage runs through many colours, while this dye has just two forms, clear and pink.'),
            { svg: figA2, alt: q('Ba ống màu đỏ, tím, xanh.', 'Three tubes: red, purple, green.') }),
          {
            id: 'c12ls-a3', type: 'open', kind: 'explain',
            prompt: q('Sắp diễn văn nghệ. Cả nhóm chuyền nhau một cây son. Một bạn đang có mụn nước ở mép. Con nói gì?', 'The school show is about to start. Your group passes one lipstick around. One friend has blisters by the mouth. What do you say?'),
            figure: { svg: figA3, alt: q('Hai bạn và một cây son.', 'Two friends and one lipstick.') },
            points: [
              q('Đừng chuyền nhau: virus gây mụn nước lây qua đồ chạm môi.', 'Do not share: the virus behind such blisters spreads on things that touch lips.'),
              q('Không chê bạn; người không có mụn cũng có thể mang virus.', 'Do not shame the friend; people without blisters can carry it too.'),
              q('Mỗi bạn một cây, hoặc lấy son bằng tăm bông mới cho từng người.', 'One each, or take colour with a fresh cotton bud for every person.')
            ],
            model: q('Con nói: “Khoan, mình đừng chuyền son nha, ai cũng có thể có virus mà không biết. Mình lấy tăm bông sạch, mỗi đứa một cây, quẹt một lần rồi bỏ. Bạn đang đau mép thì khỏi thoa, để cô vẽ cho cái má hồng, đẹp mà không rát. Mấy bữa chưa hết thì nói mẹ dẫn đi khám.”', 'I say, “Wait, let us not pass it round; anyone may carry a virus without knowing. Take clean cotton buds, one each, one dip, then bin it. If your mouth is sore, skip the lipstick and let Miss paint rosy cheeks instead. If it does not heal in a few days, ask your mum to take you to a doctor.”'),
            explain: q('Nhớ đừng chấm lại tăm bông đã chạm môi vào thỏi son.', 'Never dip a used bud back into the lipstick.')
          }
        ],
        mission: q('Xin mẹ cho coi nhãn một cây son hay sáp dưỡng. Tìm chữ “cera” hoặc “wax” (sáp), “ricinus” (thầu dầu) và mã CI. Con thấy được mấy thứ?', 'Ask to see the label of a lipstick or balm. Look for “cera” or “wax”, “ricinus” (castor) and CI numbers. How many can you find?')
      },
      review: {
        cards: [
          { id: 'c12ls-r1', front: q('Sáp trong thỏi son làm gì?', 'What does wax do in lipstick?'), back: q('Dựng khung cho son đứng vững.', 'It frames the stick so it stands firm.') },
          { id: 'c12ls-r2', front: q('Vì sao nước lã khó rửa son?', 'Why does plain water not wash it off?'), back: q('Sáp và dầu không tan trong nước.', 'Wax and oil do not dissolve in water.') },
          { id: 'c12ls-r3', front: q('Son đổi màu dùng chất gì?', 'What does colour-changing lipstick use?'), back: q('Thuốc nhuộm acid yếu, khô thì không màu.', 'A weak-acid dye, clear when dry.') },
          { id: 'c12ls-r4', front: q('Điều gì làm nó hoá hồng?', 'What turns it pink?'), back: q('Môi ẩm lấy đi H⁺ của nó.', 'Moist lips take its H⁺.') },
          { id: 'c12ls-r5', front: q('Vì sao không dùng chung son?', 'Why not share lipstick?'), back: q('Virus có thể lây qua, kể cả khi không thấy mụn.', 'Viruses can pass on, even with no blister in sight.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
