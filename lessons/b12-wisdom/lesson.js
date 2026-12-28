/* Lesson: b12-wisdom — Răng khôn: dấu vết tiến hoá, hàm ngắn lại, răng mọc kẹt, biến dị và chọn lọc (Sinh học 12, bằng chứng tiến hoá, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-wisdom/trace-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', GU = '#fda4af', IV = '#fffbeb', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tooth(x, y, c) { return '<path d="M' + (x - 11) + ',' + (y - 14) + ' Q' + (x - 5) + ',' + (y - 20) + ' ' + x + ',' + (y - 15) + ' Q' + (x + 5) + ',' + (y - 20) + ' ' + (x + 11) + ',' + (y - 14) + ' V' + (y + 2) + ' L' + (x + 7) + ',' + (y + 22) + ' L' + x + ',' + (y + 6) + ' L' + (x - 7) + ',' + (y + 22) + ' L' + (x - 11) + ',' + (y + 2) + ' Z" fill="' + (c || IV) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lying(x, y, c) { return '<path d="M' + (x - 14) + ',' + (y - 11) + ' Q' + (x - 20) + ',' + (y - 5) + ' ' + (x - 15) + ',' + y + ' Q' + (x - 20) + ',' + (y + 5) + ' ' + (x - 14) + ',' + (y + 11) + ' H' + (x + 2) + ' L' + (x + 22) + ',' + (y + 7) + ' L' + (x + 6) + ',' + y + ' L' + (x + 22) + ',' + (y - 7) + ' L' + (x + 2) + ',' + (y - 11) + ' Z" fill="' + (c || YL) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function gum(y) { return rect(52, y, 104, 126 - y - 14, GU, 6); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(ball(104, 56, 38, SK) + ball(90, 48, 4, INK) + ball(116, 48, 4, INK) + path('M88,72 Q104,64 120,72', INK, 4) + ball(136, 76, 11, GU) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRow = mid(gum(62) + tooth(72, 56) + tooth(100, 56) + tooth(130, 56, YL));
  var figOld = mid('<path d="M56,30 V72 Q58,98 88,100 H146 Q156,98 154,86 V74 H82 V30 Z" fill="' + IV + '" stroke="' + INK + '" stroke-width="3"/>' + [90, 104, 118, 132, 146].map(function (x) { return rect(x - 6, 60, 12, 13, WH, 2); }).join(''));
  var figSoft = mid(path('M58,60 H150 Q148,96 104,96 Q60,96 58,60', INK, 4) + rect(74, 98, 60, 9, OR, 3) + path('M84,48 Q78,38 84,28 M104,48 Q98,38 104,28 M124,48 Q118,38 124,28', GY, 4));

  /* learning part 2 */
  var figJam = mid(gum(62) + tooth(70, 56) + tooth(96, 56) + lying(130, 66));
  var figFlap = mid(gum(62) + tooth(78, 56) + tooth(122, 66, YL) + '<path d="M118,48 Q132,34 146,52 V72 H134 V56 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + ball(112, 40, 5, GN) + ball(126, 32, 5, GN));
  var figLack = mid([[66, 40], [92, 40], [118, 40], [144, 40]].map(function (p) { return ball(p[0], p[1], 9, SK) + path('M' + p[0] + ',' + (p[1] + 11) + ' V' + (p[1] + 40), p[0] === 144 ? BL : DG, 9); }).join('') + path('M134,100 H154', BL, 5));

  /* learning part 3 */
  var figKeep = mid(tooth(88, 62) + path('M118,62 L130,76 L150,46', GN, 7));
  var figAsk = mid(rect(60, 24, 62, 76, '#1e293b', 4) + tooth(90, 58, '#e2e8f0') + path('M70,90 Q90,82 112,90', YL, 4) + path('M132,40 H152 M132,60 H152 M132,80 H146', DG, 5));

  /* questions */
  var figC1 = card(ball(78, 40, 13, SK) + ball(130, 40, 13, SK) + path('M78,54 V84 M130,54 V84', DG, 9) + rect(64, 94, 28, 12, BR, 5) + '<path d="M114,94 H146 Q144,110 130,110 Q116,110 114,94 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(72, 38, 12, SK) + path('M72,51 V82', DG, 9) + tooth(104, 60) + ball(138, 48, 10, SK) + path('M138,60 V82', BL, 8) + sep(172) + ques(286, 84), 126);
  var figP1 = card(tooth(104, 58) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(88, 22, 60, 84, '#dbeafe', 4) + path('M118,44 V76 M102,60 H134', RD, 6) + tooth(68, 74) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(62, 20, 84, 88, '#1e293b', 5) + tooth(104, 58, '#e2e8f0') + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 26, 88, 72, '#1e293b', 5) + [76, 104, 132].map(function (x) { return tooth(x, 60, '#e2e8f0'); }).join('') + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card([[66, 38], [90, 38], [114, 38], [138, 38], [66, 84], [90, 84], [114, 84], [138, 84]].map(function (p) { return ball(p[0], p[1], 9, SK); }).join('') + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(100, 58, 38, SK) + ball(88, 50, 4, INK) + ball(112, 50, 4, INK) + path('M90,76 H110', INK, 5) + oval(134, 78, 15, 13, '#f87171') + path('M58,22 V34 M50,28 H66', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(56, 30, 24, 46, '#93c5fd', 5) + rect(86, 30, 24, 46, '#93c5fd', 5) + path('M52,22 V84 H156 V22', DG, 4) + '<path d="M114,62 L142,32 L154,46 L126,78 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(tooth(72, 42) + tooth(104, 42) + tooth(72, 88) + tooth(104, 88) + path('M134,30 V96 M124,86 L134,97 L144,86', RD, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = figJam;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-wisdom',
    version: 1,
    minutes: 45,
    summary: q('Răng khôn là răng hàm mọc sau cùng. Tổ tiên hàm to cần nó. Hàm người nay ngắn hơn nên nó dễ kẹt. Có người không có, nhờ biến dị gene.', 'Wisdom teeth are the last molars. Ancestors with bigger jaws needed them. Our shorter jaws often jam them. Some people have none, through gene variation.'),
    terms: [q('răng khôn', 'wisdom tooth'), q('dấu vết tiến hoá', 'evolutionary trace'), q('răng mọc kẹt', 'impacted tooth'), q('biến dị', 'variation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khai Sáng Tri Thức', verified: '2026-12-27', title: q('Răng khôn, dấu tích tiến hoá', 'Wisdom teeth, a trace of evolution (Vietnamese)'), url: 'https://www.youtube.com/watch?v=i7O7i2ExKwY' },
      { kind: 'video', lang: 'en', source: 'Insider Science', verified: '2026-12-27', title: q('Vì sao răng khôn hay gây chuyện? (tiếng Anh)', 'Why do wisdom teeth cause trouble?'), url: 'https://www.youtube.com/watch?v=oCiwgBUNvzQ' }
    ],
    steps: {
      hook: {
        scenario: q('Anh Hai hai mươi tuổi, sáng nay ôm má nhăn nhó: “Anh đang mọc răng!” Lan cười ngất: “Lớn chừng này còn mọc răng, có cần em mua núm vú giả không?” Anh há miệng, chỉ tuốt vào góc trong cùng.', 'Big brother is twenty. This morning he holds his cheek: “I am teething!” Lan bursts out laughing: “At your age? Shall I buy you a dummy?” He opens wide and points to the far back corner.'),
        prompt: q('Vì sao chiếc răng này hay mọc kẹt?', 'Why does this tooth so often get stuck?'),
        figure: { svg: figHook, alt: q('Anh Hai nhăn mặt, một bên má ửng đỏ.', 'Big brother frowning, one cheek flushed.') },
        options: [
          { text: q('Vì hồi nhỏ ăn nhiều kẹo', 'Too many childhood sweets') },
          { text: q('Vì răng này không có chân', 'This tooth has no root') },
          { text: q('Vì hàm người nay ngắn, hết chỗ', 'Our jaws are short and out of room') }
        ],
        answer: 2,
        reveal: q('Vì hàm người nay ngắn, hết chỗ. Chiếc răng này là răng khôn, mọc sau cùng, khi các răng khác đã ngồi kín hàm. Tổ tiên ăn đồ thô, hàm to nên đủ chỗ. Đồ ăn mềm dần, hàm cũng ngắn dần, mà mầm răng thì vẫn còn ở nhiều người.', 'Our jaws are short and out of room. This is a wisdom tooth, the last to arrive, when the others have filled the jaw. Ancestors ate coarse food and had big jaws, so it fitted. Food grew softer and jaws shorter, yet many people still have the tooth bud.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-wisdom/trace-lab',
        tasks: [
          { id: 'b12wt-t1', auto: true, text: q('Mở Từ đâu mà có. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it came from. Get 4 cases right on the first guess.') },
          { id: 'b12wt-t2', auto: true, text: q('Mở Giữ mấy cái răng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for teeth. Get 4 cases right on the first guess.') },
          { id: 'b12wt-t3', auto: false, text: q('Soi gương, đếm răng của con. Rồi hỏi ba, má, ông, bà: mỗi người có mấy chiếc răng khôn, đã nhổ chưa? Rồi đánh dấu.', 'Look in a mirror and count your teeth. Then ask parents and grandparents: how many wisdom teeth did each have, and were any taken out? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chiếc răng đến trễ', 'The late tooth'), items: [
              { svg: figRow, alt: q('Ba răng hàm, chiếc vàng ở trong cùng.', 'Three molars, the yellow one at the very back.'), text: q('**Răng khôn** là răng hàm **thứ ba**, trong cùng. Nó thường mọc khi đã lớn, cỡ **17 tới 25 tuổi**.', '**Wisdom teeth** are the **third** molars, at the very back. They usually arrive when we are grown, at about **17 to 25**.') },
              { svg: figOld, alt: q('Hàm dưới dài, răng to.', 'A long lower jaw with big teeth.'), text: q('**Tổ tiên** ăn rễ củ, thịt dai. Hàm **to và dài**, thêm một chiếc răng nghiền là thêm lợi.', 'Our **ancestors** ate roots and tough meat. Their jaws were **big and long**, and one more grinding tooth helped.') },
              { svg: figSoft, alt: q('Nồi đồ ăn đang nấu.', 'A pot of food cooking.'), text: q('Rồi người ta biết **nấu chín, xay mịn, trồng trọt**. Đồ ăn mềm đi, hàm **ngắn lại** qua nhiều đời.', 'Then people learned to **cook, grind and farm**. Food softened, and jaws **grew shorter** over many generations.') }
          ] },
          { type: 'check', question: mc('b12wt-c1', 'predict',
            q('Hai chị em sinh đôi cùng trứng, gene y như nhau. Từ nhỏ một chị thích gặm mía, nhai đồ dai; một chị toàn ăn cháo xay. Lớn lên hàm ai dễ rộng hơn?', 'Identical twin sisters share the same genes. From childhood one gnaws sugar cane and chews tough food; the other lives on blended porridge. Whose jaw is likely to be roomier?'),
            [
              [q('Y hệt nhau, vì chung gene', 'Just the same, as genes match'), q('Gene giống nhau, vậy lực nhai có giống nhau không?', 'Same genes, but is the chewing force the same?')],
              [q('Chị nhai đồ dai', 'The one who chews tough food'), q('Xương hàm trẻ em lớn thêm khi phải làm việc nhiều.', 'A child’s jaw bone grows more when it works more.'), true],
              [q('Chị ăn cháo', 'The one on porridge'), q('Xương lớn lên nhờ được dùng hay được nghỉ?', 'Does bone grow from use or rest?')],
              [q('Chị nào hay cãi hơn, vì hàm được tập thể dục mỗi ngày từ sáng tới tối', 'Whichever argues more, since her jaw gets exercise from morning till night'), q('Nói nhiều có cần lực mạnh như nhai không?', 'Does talking need as much force as chewing?')]
            ],
            q('Thử nghiệm trên thú non cũng cho thấy vậy. Nhưng gene vẫn góp phần lớn, nên đừng tập nhai đồ quá cứng, dễ mẻ răng.', 'Tests on young animals show this too. Genes still matter a lot, so do not train on very hard things: teeth can chip.'),
            { svg: figC1, alt: q('Hai chị em, một cây mía và một tô cháo.', 'Two sisters, a sugar cane stick and a bowl of porridge.') }) },
          { type: 'chain', title: q('Hết chỗ thì sao?', 'What if there is no room?'), items: [
              { svg: figJam, alt: q('Chiếc răng vàng nằm ngang, húc răng kế.', 'The yellow tooth lying flat against its neighbour.'), text: q('Không đủ chỗ, răng **nằm nghiêng hoặc nằm ngang** trong hàm. Người ta gọi là **răng mọc kẹt**.', 'Without room, the tooth lies **tilted or flat** in the jaw. It is called an **impacted tooth**.') },
              { svg: figFlap, alt: q('Vạt nướu đỏ trùm răng, có vi khuẩn.', 'A red gum flap over the tooth, with germs.'), text: q('Răng nhú một nửa thì **vạt nướu** trùm lên. Đồ ăn đọng lại, vi khuẩn làm **sưng đau**.', 'If it comes half through, a **flap of gum** covers it. Food gets trapped and germs make it **swell and hurt**.') },
              { svg: figLack, alt: q('Bốn người, một người khác màu.', 'Four people, one in a different colour.'), text: q('Có chừng **một phần năm** số người **thiếu ít nhất một** răng khôn từ khi sinh ra.', 'About **one person in five** is **missing at least one** wisdom tooth from birth.') }
          ] },
          { type: 'check', question: mc('b12wt-c2', 'explain',
            q('Ông bà ngoại đều nhổ hết răng khôn từ trẻ. Cháu Minh sinh ra lại không có răng khôn. Cả nhà nói: “Nhờ ông bà nhổ đó!” Đúng không?', 'Both grandparents had all their wisdom teeth out when young. Their grandchild Minh was born without any. The family says, “It is thanks to their extractions!” Is that so?'),
            [
              [q('Đúng, nhổ rồi thì cháu khỏi mọc', 'Yes, once pulled, none for the kids'), q('Người xỏ lỗ tai có sinh con có sẵn lỗ tai không?', 'Do people with pierced ears have pierced babies?')],
              [q('Đúng, nhưng phải nhổ đủ bốn cái', 'Yes, if all four came out'), q('Số răng nhổ có đổi gì trong trứng và tinh trùng không?', 'Does the number pulled change eggs or sperm?')],
              [q('Không: nhổ răng không sửa gene trong trứng và tinh trùng', 'No: pulling teeth does not edit genes in eggs or sperm'), q('Minh thiếu răng khôn là do biến dị có sẵn trong gene.', 'Minh lacks them because of variation already in the genes.'), true],
              [q('Không, tại Minh cho chuột mượn răng khôn mà quên đòi lại', 'No, Minh lent the wisdom teeth to a mouse and forgot to ask for them back'), q('Có ai cho mượn răng chưa mọc không?', 'Can you lend teeth that never grew?')]
            ],
            q('Đặc điểm có được trong đời một người thì không truyền qua gene cho con cháu.', 'Changes gained during one life are not passed on through genes.'),
            { svg: figC2, alt: q('Ông, chiếc răng và cháu.', 'A grandparent, a tooth and a grandchild.') }) },
          { type: 'chain', title: q('Giữ hay nhổ?', 'Keep or remove?'), items: [
              { svg: figKeep, alt: q('Răng thẳng và dấu tích xanh.', 'A straight tooth and a green tick.'), text: q('Răng khôn **mọc thẳng, chải sạch được, không đau** thì thường **để yên** và khám định kì.', 'A wisdom tooth that is **straight, cleanable and painless** is usually **left alone** and checked regularly.') },
              { svg: figAsk, alt: q('Phim chụp răng và vài dòng ghi chép.', 'A tooth X-ray and some notes.'), text: q('Nếu **sưng hoài, sâu, hay húc răng kế**, nha sĩ sẽ **chụp phim** rồi cân nhắc lợi và hại của việc nhổ.', 'If it **keeps swelling, decays or harms its neighbour**, the dentist takes an **X-ray** and weighs up removal.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể đồ ăn mềm làm hàm ngắn lại. Các nhà khoa học còn bàn: bao nhiêu phần do gene, bao nhiêu phần do ít nhai từ nhỏ.', 'We say soft food shortened jaws. Scientists still debate how much is genes and how much is chewing less as children.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đặc điểm này giúp gì cho tổ tiên, và ngày nay còn cần không?', 'Ask: how did this feature help our ancestors, and is it still needed?') },
        keyPoints: [
          { svg: figOld, alt: q('Răng khôn từng có ích cho tổ tiên hàm to.', 'Wisdom teeth once served big-jawed ancestors.'), text: q('Nay là dấu vết tiến hoá.', 'Now they are an evolutionary trace.') },
          { svg: figJam, alt: q('Hàm ngắn, răng tới trễ thì dễ kẹt.', 'Short jaw plus late tooth: easily jammed.'), text: q('Khoảng một phần tư số người bị.', 'About a quarter of people have one.') },
          { svg: figKeep, alt: q('Không phải răng khôn nào cũng phải nhổ.', 'Not every wisdom tooth must come out.'), text: q('Sốt, cứng hàm, khó nuốt thì đi gấp.', 'Fever, locked jaw, trouble swallowing: go at once.') }
        ],
        links: [
          { lesson: 'b12-evidence', note: q('Con đã biết cơ quan thoái hoá kể chuyện tổ tiên. Răng khôn là một dấu vết như vậy, nằm ngay trong miệng mình.', 'You know vestigial organs tell of ancestors. The wisdom tooth is one such trace, right inside our mouths.') }
        ]
      },
      practice: {
        questions: [
          mc('b12wt-p1', 'find-error',
            q('Bạn nói: “Loài người không cần răng khôn nữa, nên mỗi đời nó tự teo đi một chút cho tới khi hết.” Nhầm ở đâu?', 'A friend says, “Humans no longer need wisdom teeth, so they shrink a bit by themselves each generation until they are gone.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Cơ thể có biết nó “không cần” cái gì không?', 'Does a body know what it “does not need”?')],
              [q('Phải nói là mỗi đời nó to ra', 'It should say they grow each generation'), q('Đổi chiều có sửa được lí do sai không?', 'Does flipping direction mend a wrong reason?')],
              [q('Phải nói là răng khôn đủ khôn để tự biết lúc nào mình nên làm đơn nghỉ hưu', 'It should say wisdom teeth are wise enough to know when to retire'), q('Răng có biết suy nghĩ không?', 'Can teeth think?')],
              [q('Không dùng thì không tự mất; phải có biến dị và sự sàng lọc qua nhiều đời', 'Disuse alone erases nothing; it takes variation and many generations of sorting'), q('Tiến hoá không có mục đích định trước.', 'Evolution has no goal set in advance.'), true]
            ],
            q('Hết cần thì chọn lọc thôi giữ nó, nên đột biến làm mất răng mới có cơ hội còn lại.', 'Once unneeded, selection stops protecting it, so mutations that remove it can linger.'),
            { svg: figP1, alt: q('Một chiếc răng hàm.', 'A molar.') }),
          mc('b12wt-p2', 'what-if',
            q('Giả sử từ nay ai cũng được chữa răng khôn dễ dàng, an toàn. Vài nghìn năm sau, răng khôn có chắc chắn biến mất không?', 'Suppose everyone can now have wisdom teeth treated easily and safely. In a few thousand years, are they sure to vanish?'),
            [
              [q('Chắc chắn mất, vì ai cũng nhổ', 'Sure to vanish, as all are pulled'), q('Con của người đã nhổ có mầm răng không?', 'Do children of treated people still have tooth buds?')],
              [q('Chắc chắn mọc nhiều gấp đôi', 'Sure to double in number'), q('Cái gì làm chúng tăng gấp đôi?', 'What would double them?')],
              [q('Không chắc: có hay không có răng khôn đều sống và sinh con như nhau', 'Not sure: with or without them, people live and have children equally well'), q('Chọn lọc gần như không phân biệt hai nhóm nữa.', 'Selection can hardly tell the two groups apart.'), true],
              [q('Chắc chắn mất, vì răng khôn sẽ rủ nhau xin việc làm ở hành tinh khác', 'Sure to vanish, since wisdom teeth will apply for jobs on another planet and move away'), q('Răng có viết đơn xin việc được không?', 'Can teeth write job applications?')]
            ],
            q('Khi đó tỉ lệ chỉ lên xuống phần lớn do may rủi, gọi là trôi dạt di truyền.', 'Then the share drifts up and down mostly by chance, which is called genetic drift.'),
            { svg: figP2, alt: q('Chiếc răng bên cạnh phòng khám.', 'A tooth beside a clinic.') }),
          mc('b12wt-p3', 'explain',
            q('Trước khi nhổ răng khôn hàm dưới, nha sĩ luôn bắt chụp phim. Vì sao?', 'Before taking out a lower wisdom tooth, dentists always ask for an X-ray. Why?'),
            [
              [q('Để lấy hình kỉ niệm', 'To have a souvenir'), q('Phim cho thấy gì mà mắt không thấy?', 'What does film show that eyes cannot?')],
              [q('Để coi chân răng có nằm sát dây thần kinh của môi và cằm không', 'To see whether the roots lie close to the nerve of the lip and chin'), q('Chạm vào dây đó thì môi có thể bị tê.', 'Touching that nerve can leave the lip numb.'), true],
              [q('Để răng yếu đi, dễ nhổ', 'To weaken the tooth'), q('Tia X liều nhỏ có làm răng lung lay không?', 'Does a small X-ray dose loosen teeth?')],
              [q('Để diệt hết vi khuẩn', 'To kill all the germs'), q('Muốn diệt khuẩn thì người ta làm gì?', 'What do people do to kill germs?')]
            ],
            q('Phần lớn trường hợp tê là tạm thời, rất ít khi kéo dài mãi.', 'Most numbness is temporary and very rarely permanent.'),
            { svg: figP3, alt: q('Phim chụp một chiếc răng.', 'An X-ray of a tooth.') }),
          {
            id: 'b12wt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một phòng khám chụp phim cho 250 người, thấy 24% có răng khôn bị kẹt. Đó là bao nhiêu người?', 'A clinic X-rays 250 people and finds that 24% have an impacted wisdom tooth. How many people is that?'),
            figure: { svg: figP4, alt: q('Phim chụp hàm răng.', 'An X-ray of teeth.') },
            answer: 60, tolerance: 0, unit: q('người', 'people'),
            commonErrors: [
              { value: 190, feedback: q('Đó là số người không bị kẹt.', 'That is the number without one.') },
              { value: 226, feedback: q('Con lấy số người trừ số phần trăm. Trừ như vậy được không?', 'You took the per cent from the people. Can those be subtracted?') }
            ],
            wrongFeedback: q('Phần trăm nghĩa là mấy phần trong một trăm phần.', 'Per cent means parts in every hundred.'),
            hint: q('Lấy số người nhân số phần trăm rồi chia cho một trăm.', 'Multiply the people by the per cent, then divide by a hundred.'),
            explain: q('Tỉ lệ này gần với con số trung bình của nhiều nghiên cứu trên thế giới.', 'This share is close to the average of many studies worldwide.')
          },
          {
            id: 'b12wt-p5', type: 'order', kind: 'predict',
            prompt: q('Một chiếc răng khôn mọc kẹt. Xếp thứ tự.', 'A wisdom tooth gets stuck. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mầm răng hình thành trong xương hàm', 'A tooth bud forms in the jaw bone') },
              { text: q('Răng cứng dần, nhích về phía nướu', 'The tooth hardens and moves towards the gum') },
              { text: q('Đụng răng bên cạnh, chỉ nhú lên một phần', 'It hits its neighbour and just partly comes through') },
              { text: q('Đồ ăn đọng dưới nướu, sưng đau', 'Food collects under the gum; it swells and hurts') }
            ],
            wrongFeedback: q('Đồ ăn chui xuống nướu được khi răng đã làm gì?', 'What must the tooth have done before food gets under the gum?'),
            hint: q('Mầm, nhích, đụng, sưng.', 'Bud, move, hit, swell.'),
            explain: q('Có chiếc kẹt mà nằm im cả đời, không gây chuyện gì.', 'Some stuck teeth lie quietly for life and cause no trouble.')
          },
          mc('b12wt-p6', 'compute',
            q('Giả sử chuyện thiếu răng khôn do một allele lặn a quyết định, và 9% dân số có kiểu gene aa. Nếu quần thể cân bằng thì tần số allele a là bao nhiêu?', 'Suppose lacking wisdom teeth is set by one recessive allele a, and 9% of people are aa. If the population is in equilibrium, what is the frequency of allele a?'),
            [
              [q('0,3', '0.3'), q('Tần số aa bằng bình phương tần số a.', 'The frequency of aa is the square of that of a.'), true],
              [q('0,7', '0.7'), q('Đó là tần số của allele kia.', 'That is the frequency of the other allele.')],
              [q('0,91', '0.91'), q('Đó là phần dân số có răng khôn.', 'That is the share of people with wisdom teeth.')],
              [q('0,18', '0.18'), q('Con nhân đôi rồi. Từ bình phương muốn quay về thì làm gì?', 'You doubled it. How do you undo a square?')]
            ],
            q('Thật ra nhiều gene cùng tham gia, nên đây chỉ là bài tập với mô hình gọn.', 'Really many genes take part, so this is just practice with a tidy model.'),
            { svg: figP6, alt: q('Một nhóm người.', 'A group of people.') })
        ]
      },
      apply: {
        intro: q('Cái hàm sưng của chị Hai, bãi xe chật, và lời khuyên của bạn.', 'A swollen jaw, a tight car park and a friend’s advice.'),
        questions: [
          mc('b12wt-a1', 'real-world',
            q('Chị Hai 20 tuổi sưng góc hàm, sốt, há miệng không nổi, nuốt nước cũng khó. Chị nói: “Răng khôn thôi mà, ráng vài bữa là hết.” Con nói gì?', 'Your 20-year-old sister has a swollen jaw, a fever, cannot open her mouth and struggles even to swallow water. She says, “It is just a wisdom tooth, it will pass.” What do you say?'),
            [
              [q('Đi cấp cứu ngay: nhiễm trùng có thể lan xuống cổ, chặn đường thở', 'Go to emergency now: the infection can spread down the neck and block breathing'), q('Khó thở, thở rít hay chảy nước miếng vì không nuốt được thì gọi 115.', 'Trouble breathing, noisy breath or drooling: call 115.'), true],
              [q('Súc nước muối rồi chờ', 'Rinse with salt water and wait'), q('Nước muối có tới được chỗ sưng sâu trong hàm không?', 'Can salt water reach swelling deep in the jaw?')],
              [q('Nhờ con lấy kìm nhổ giùm', 'Let me pull it with pliers'), q('Đang nhiễm trùng mà nhổ ở nhà thì sao?', 'Pulling at home during an infection?')],
              [q('Chị ráng nhịn đi, chịu đau giỏi thì mai mốt mới thành người khôn ngoan', 'Bear it, sister, because those who put up with pain grow up to be the wise ones'), q('Chịu đau có làm hết nhiễm trùng không?', 'Does bearing pain cure infection?')]
            ],
            q('Đau nhẹ quanh răng khôn thì hẹn nha sĩ sớm. Còn sốt, cứng hàm, khó nuốt là chuyện gấp.', 'For mild soreness, book a dentist soon. Fever, a locked jaw and trouble swallowing are urgent.'),
            { svg: figA1, alt: q('Khuôn mặt sưng một bên hàm.', 'A face swollen on one side of the jaw.') }),
          mc('b12wt-a2', 'connect',
            q('Bãi xe nhỏ đã đầy. Một chiếc tới trễ vẫn ráng lách vào, đành đậu chéo, cản xe bên cạnh. Giống điều gì trong bài?', 'A small car park is full. One late car squeezes in anyway, ends up at an angle and blocks its neighbour. What in the lesson is this like?'),
            [
              [q('Người sinh ra đã thiếu răng khôn', 'A person born without wisdom teeth'), q('Trong bãi có chiếc nào vắng mặt không?', 'Is any car missing here?')],
              [q('Tổ tiên hàm to nhai đồ cứng', 'Ancestors with big jaws chewing tough food'), q('Bãi xe này rộng hay chật?', 'Is this car park roomy or tight?')],
              [q('Gene không đổi dù đã nhổ răng', 'Genes unchanged after teeth are pulled'), q('Có ai dời xe đi chưa?', 'Has any car been taken away?')],
              [q('Chiếc răng tới sau cùng không đủ chỗ, nằm nghiêng và húc răng kế', 'The last tooth to arrive lacks room, tilts and pushes the next one'), q('Tới trễ thì chỉ còn chỗ thừa.', 'Come late and just scraps of space are left.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe có thể lùi ra, còn răng kẹt thì không tự quay lại cho thẳng.', 'The picture breaks at one point: a car can back out, but a stuck tooth will not straighten itself.'),
            { svg: figA2, alt: q('Chiếc xe vàng đậu chéo trong bãi.', 'A yellow car parked at an angle.') }),
          {
            id: 'b12wt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Răng khôn là đồ thừa. Ai 18 tuổi cũng nên nhổ hết bốn cái cho chắc.” Con nói gì?', 'A friend says, “Wisdom teeth are junk. Everyone should have all four out at 18 to be safe.” What do you say?'),
            figure: { svg: figA3, alt: q('Bốn chiếc răng khôn.', 'Four wisdom teeth.') },
            points: [
              q('Không phải ai cũng đủ bốn cái, và nhiều cái mọc thẳng, dùng tốt.', 'Not everyone has four, and many come in straight and work well.'),
              q('Nhổ là phẫu thuật nhỏ: có thể đau, chảy máu, nhiễm trùng, tê môi.', 'Removal is minor surgery: pain, bleeding, infection or a numb lip can follow.'),
              q('Đi khám, chụp phim rồi nghe nha sĩ khuyên cho từng người.', 'Get examined and X-rayed, then follow the dentist’s advice for that person.')
            ],
            model: q('Con nói: “Răng nào mọc thẳng, chải sạch được, không đau thì thường cứ để đó và khám định kì. Nhổ cũng có rủi ro mà. Cái nào kẹt, hay sưng, làm sâu răng bên cạnh thì mới tính. Bạn đi chụp phim rồi hỏi nha sĩ cho chắc.”', 'I say, “A tooth that is straight, easy to clean and painless is usually left alone and checked regularly. Removal has risks too. If one is stuck, keeps swelling or harms its neighbour, that is different. Have an X-ray and ask the dentist.”'),
            explain: q('“Dấu vết tổ tiên” không có nghĩa là phải bỏ đi.', '“An ancestral trace” does not mean it must go.')
          }
        ],
        mission: q('Cắt một dải giấy dài 10 cm làm “hàm”. Nặn tám viên đất nặn thành răng, mỗi viên rộng cỡ 1 cm, xếp từ trước ra sau. Rồi thay bằng dải giấy ngắn hơn, vừa đủ bảy viên. Viên thứ tám phải nằm thế nào?', 'Cut a paper strip 10 cm long as a “jaw”. Roll eight clay teeth about 1 cm wide and set them front to back. Then use a shorter strip that fits just seven. How must the eighth one lie?')
      },
      review: {
        cards: [
          { id: 'b12wt-r1', front: q('Răng khôn là răng nào?', 'Which teeth are wisdom teeth?'), back: q('Răng hàm thứ ba, trong cùng, mọc sau cùng.', 'Third molars, at the back, last to arrive.') },
          { id: 'b12wt-r2', front: q('Vì sao răng khôn hay bị kẹt?', 'Why do they so often get stuck?'), back: q('Hàm ngắn, các răng kia chiếm hết chỗ.', 'Short jaws, and the others took the space.') },
          { id: 'b12wt-r3', front: q('Nhổ răng khôn thì con cháu có khỏi mọc không?', 'If you have yours out, will your children have none?'), back: q('Không, gene trong trứng và tinh trùng không đổi.', 'No, genes in eggs and sperm stay the same.') },
          { id: 'b12wt-r4', front: q('Có phải ai cũng cần nhổ răng khôn?', 'Must everyone have them out?'), back: q('Không, tuỳ từng chiếc, hỏi nha sĩ.', 'No, it depends on the tooth; ask a dentist.') },
          { id: 'b12wt-r5', front: q('Dấu hiệu nào phải đi cấp cứu?', 'Which signs mean emergency?'), back: q('Sốt, há miệng không nổi, khó nuốt, khó thở.', 'Fever, a locked jaw, trouble swallowing or breathing.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
