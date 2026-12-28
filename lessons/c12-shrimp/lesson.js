/* Lesson: c12-shrimp — Tôm luộc chuyển đỏ: astaxanthin, biến tính protein (Hoá học 12, protein, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-shrimp/colour-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#f97316', GY = '#94a3b8', SL = '#64748b', PK = '#fda4af';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* a curled shrimp, about 80 wide and 70 high, centred on x,y */
  function shrimp(x, y, c) {
    return path('M' + (x - 34) + ',' + (y - 16) + ' Q' + (x - 52) + ',' + (y - 34) + ' ' + (x - 30) + ',' + (y - 44), INK, 2.5) +
      '<path d="M' + (x - 38) + ',' + (y - 10) + ' Q' + (x - 20) + ',' + (y - 36) + ' ' + (x + 8) + ',' + (y - 32) + ' Q' + (x + 40) + ',' + (y - 24) + ' ' + (x + 36) + ',' + (y + 8) + ' Q' + (x + 32) + ',' + (y + 30) + ' ' + (x + 8) + ',' + (y + 32) + ' L' + (x - 6) + ',' + (y + 40) + ' L' + (x - 4) + ',' + (y + 20) + ' Q' + (x + 14) + ',' + (y + 14) + ' ' + (x + 12) + ',' + (y + 2) + ' Q' + (x + 6) + ',' + (y - 6) + ' ' + (x - 12) + ',' + (y - 2) + ' Q' + (x - 26) + ',' + (y + 2) + ' ' + (x - 38) + ',' + (y - 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' +
      path('M' + (x - 8) + ',' + (y - 30) + ' L' + (x - 6) + ',' + (y - 5) + ' M' + (x + 14) + ',' + (y - 29) + ' L' + (x + 6) + ',' + (y - 5) + ' M' + (x + 34) + ',' + (y - 6) + ' L' + (x + 14) + ',' + (y + 4) + ' M' + (x + 28) + ',' + (y + 24) + ' L' + (x + 10) + ',' + (y + 14), INK, 2) + ball(x - 24, y - 12, 2.5, INK);
  }
  function pig(x, y, c) { return rect(x - 26, y - 6, 52, 12, c, 6); }
  function clamp(x, y) { return path('M' + (x - 14) + ',' + (y - 32) + ' Q' + (x - 40) + ',' + (y - 8) + ' ' + (x - 12) + ',' + (y - 14) + ' H' + (x + 12) + ' Q' + (x + 40) + ',' + (y - 8) + ' ' + (x + 14) + ',' + (y - 32), BL, 6) + path('M' + (x - 14) + ',' + (y + 32) + ' Q' + (x - 40) + ',' + (y + 8) + ' ' + (x - 12) + ',' + (y + 14) + ' H' + (x + 12) + ' Q' + (x + 40) + ',' + (y + 8) + ' ' + (x + 14) + ',' + (y + 32), BL, 6); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shrimp(108, 62, SL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFree = centred(pig(104, 62, OR), 96);
  var figHeld = centred(clamp(104, 62) + pig(104, 62, SL), 96);
  var figGrey = centred(shrimp(108, 62, SL), 95);

  /* learning part 2 */
  var figHeat = centred(path('M62,40 Q76,14 90,40 Q104,66 118,40 Q132,14 146,40', BL, 6) + path('M78,104 Q86,90 78,78 M104,104 Q112,90 104,78 M130,104 Q138,90 130,78', RD, 5), 96);
  var figOut = centred(path('M58,36 Q72,12 86,36 Q100,60 114,36 Q128,12 142,36', BL, 6) + pig(104, 88, OR), 100);
  var figRed = centred(shrimp(108, 62, OR), 95);

  /* learning part 3 */
  var figAlgae = centred(ball(68, 38, 8, GN) + ball(64, 66, 8, GN) + ball(72, 92, 8, GN) + path('M86,64 H102 M95,56 L103,64 L95,72', INK, 4) + '<g>' + ball(132, 64, 22, OR) + '</g>', 95);
  var figSalmon = centred('<path d="M62,62 Q90,30 128,54 L150,38 V88 L128,72 Q90,96 62,62 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + ball(78, 58, 3, INK), 94);

  /* questions */
  var figC1 = card(rect(64, 26, 80, 78, '#e0f2fe', 6) + rect(74, 40, 22, 22, '#ffffff', 4, BL) + rect(108, 50, 22, 22, '#ffffff', 4, BL) + rect(84, 74, 22, 22, '#ffffff', 4, BL) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(92, 52, 28, '#fde047') + path('M92,28 V76 M68,52 H116', INK, 2.5) + '<path d="M134,72 Q148,92 134,100 Q120,92 134,72 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M104,22 Q142,70 128,92 Q104,116 80,92 Q66,70 104,22 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card('<path d="M62,62 Q90,30 128,54 L150,38 V88 L128,72 Q90,96 62,62 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + ball(78, 58, 3, INK) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M62,50 H130 Q128,92 96,92 Q64,92 62,50 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M130,56 H156', INK, 8) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M60,74 L76,54 L92,74 L108,54 L124,74 L140,54', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M58,52 Q84,24 120,46 L140,32 V76 L120,62 Q84,82 58,52 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + ball(74, 48, 3, INK) + ball(72, 98, 5, GY) + ball(92, 102, 5, GY) + ball(112, 98, 5, GY) + sep(172) + ques(286, 84), 126);
  var figA1 = card(shrimp(108, 62, OR) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M60,44 H150 M60,64 H150 M60,84 H150', INK, 3) + '<ellipse cx="104" cy="64" rx="13" ry="30" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card('<path d="M58,58 H150 Q146,102 104,102 Q62,102 58,58 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + ball(86, 44, 10, PK) + ball(118, 44, 10, PK) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(clamp(104, 62) + pig(104, 62, SL), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-shrimp',
    version: 1,
    minutes: 45,
    summary: q('Vỏ tôm có sẵn sắc tố đỏ cam, bị một protein giữ chặt nên trông xám xanh. Nhiệt làm protein bung ra, sắc tố hiện đúng màu.', 'Shrimp shell already holds an orange-red pigment, gripped by a protein that makes it look grey-blue. Heat unfolds it and the true colour shows.'),
    terms: [q('astaxanthin', 'astaxanthin'), q('carotenoid', 'carotenoid'), q('biến tính protein', 'protein denaturation'), q('sắc tố', 'pigment')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'RYL Kiến Thức', verified: '2026-12-27', title: q('Vì sao tôm cua nấu chín lại chuyển đỏ?', 'Why do shrimp and crab turn red when cooked? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Zn_kgtINO5s' },
      { kind: 'video', lang: 'en', source: 'Wait, Why?', verified: '2026-12-27', title: q('Vì sao tôm chuyển hồng khi nấu? (tiếng Anh)', 'Why do prawns turn pink when cooked?'), url: 'https://www.youtube.com/watch?v=siH7GZXd-Ak' }
    ],
    steps: {
      hook: {
        scenario: q('Nam thả mớ tôm xám xanh vào nồi. Trong nồi chỉ có nước với chút muối. Mới một lát, cả nồi tôm đỏ cam.', 'Nam drops grey-blue shrimp into a pot. It holds just water and a little salt. In a moment, the whole potful is orange-red.'),
        prompt: q('Màu đỏ ấy ở đâu ra?', 'Where did the red come from?'),
        figure: { svg: figHook, alt: q('Một con tôm sống màu xám xanh.', 'A raw grey-blue shrimp.') },
        options: [
          { text: q('Muối nhuộm vào', 'The salt dyed it') },
          { text: q('Vỏ tôm bị cháy', 'The shell got burnt') },
          { text: q('Nó nằm sẵn trong vỏ', 'It was in the shell all along') }
        ],
        answer: 2,
        reveal: q('Vỏ tôm sống đã có một sắc tố đỏ cam. Nhưng một protein ôm chặt nó, làm nó trông xám xanh. Nước nóng làm protein bung ra và buông tay. Sắc tố được tự do, và con thấy đúng màu của nó.', 'Raw shrimp shell already has an orange-red pigment. But a protein hugs it tightly and makes it look grey-blue. Hot water unfolds the protein, which lets go. The pigment is free and you see its true colour.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-shrimp/colour-lab',
        tasks: [
          { id: 'c12xs-t1', auto: true, text: q('Mở Màu ấy từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the colour from. Get 4 cases right on the first guess.') },
          { id: 'c12xs-t2', auto: true, text: q('Mở Protein ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to protein. Get 4 cases right on the first guess.') },
          { id: 'c12xs-t3', auto: false, text: q('Nhìn thật kĩ một con tôm sống, hoặc ảnh chụp gần. Con có tìm được chỗ nào đã hơi cam sẵn không? Kể rồi đánh dấu.', 'Look closely at a raw shrimp or a close-up photo. Can you find any spot that is slightly orange already? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một chất, hai màu', 'One substance, two colours'), items: [
              { svg: figFree, alt: q('Sắc tố đỏ cam đứng một mình.', 'The orange-red pigment on its own.'), text: q('Vỏ tôm có sắc tố **astaxanthin**. Khi **đứng một mình**, nó màu **đỏ cam**.', 'Shrimp shell holds a pigment, **astaxanthin**. **On its own** it is **orange-red**.') },
              { svg: figHeld, alt: q('Protein kẹp chặt sắc tố.', 'A protein gripping the pigment.'), text: q('Trong tôm sống, một **protein** **kẹp chặt** lấy nó.', 'In a live shrimp, a **protein** **grips** it tightly.') },
              { svg: figGrey, alt: q('Tôm sống màu xám xanh.', 'A raw grey-blue shrimp.'), text: q('Bị kẹp, nó **hấp thụ ánh sáng khác đi**. Mắt ta thấy **xám xanh**.', 'Gripped, it **absorbs different light**. Our eyes see **grey-blue**.') }
          ] },
          { type: 'check', question: mc('c12xs-c1', 'predict',
            q('Vớt con tôm vừa luộc đỏ ra, thả ngay vào thau nước đá cho nguội hẳn. Vỏ nó sẽ có màu gì?', 'Lift out a shrimp that has just boiled red and drop it in iced water until fully cold. What colour will the shell be?'),
            [
              [q('Xám xanh trở lại', 'Grey-blue again'), q('Trứng luộc để tủ lạnh có lỏng lại không?', 'Does a boiled egg turn runny in the fridge?')],
              [q('Vẫn đỏ', 'Still red'), q('Nguội rồi mà protein không tự cuộn lại như cũ.', 'Cooling does not fold the protein back as it was.'), true],
              [q('Trắng tinh', 'Pure white'), q('Nước đá có lấy sắc tố đi không?', 'Does iced water remove the pigment?')],
              [q('Mỗi giờ đổi một màu, giống đèn nhấp nháy trên cây thông, tới sáng hôm sau thì hết pin nên mới chịu đứng yên', 'A new colour every hour, like the lights on a Christmas tree, until its battery runs out the next morning'), q('Con tôm có pin không?', 'Has a shrimp got a battery?')]
            ],
            q('Thay đổi này đi một chiều. Muốn biết vì sao, hãy xem nhiệt đã làm gì.', 'This change goes one way. To see why, look at what heat did.'),
            { svg: figC1, alt: q('Một thau nước đá.', 'A tub of iced water.') }) },
          { type: 'chain', title: q('Nhiệt gỡ cái kẹp', 'Heat opens the grip'), items: [
              { svg: figHeat, alt: q('Protein bung ra vì nóng.', 'A protein unfolding in heat.'), text: q('**Nóng** làm protein **bung ra**, mất hình dạng. Đó là **biến tính**.', '**Heat** makes the protein **unfold** and lose its shape. That is **denaturation**.') },
              { svg: figOut, alt: q('Sắc tố rời khỏi protein.', 'The pigment leaving the protein.'), text: q('Protein mất hình dạng thì **không kẹp được nữa**. Sắc tố **được thả ra**.', 'A protein without its shape **cannot grip**. The pigment is **set free**.') },
              { svg: figRed, alt: q('Con tôm màu đỏ cam.', 'An orange-red shrimp.'), text: q('Sắc tố này **chịu được nước sôi**, nên màu của nó **ở lại** trên vỏ.', 'This pigment **survives boiling water**, so its colour **stays** on the shell.') }
          ] },
          { type: 'check', question: mc('c12xs-c2', 'explain',
            q('Vắt chanh lên tôm sống, không hề đun. Một lúc sau tôm cũng ngả hồng. Vì sao?', 'Squeeze lime on raw shrimp with no heating at all. After a while it turns pink too. Why?'),
            [
              [q('Chanh có phẩm hồng', 'Limes contain pink dye'), q('Nước chanh có màu hồng không?', 'Is lime juice pink?')],
              [q('Chanh làm tôm nóng lên', 'Lime heats the shrimp up'), q('Sờ vào tô có thấy nóng không?', 'Does the bowl feel hot?')],
              [q('Acid cũng làm protein mất hình dạng, buông sắc tố ra', 'Acid makes the protein lose its shape too, so it lets go'), q('Nhiệt không phải cách duy nhất.', 'Heat is not the one way to do it.'), true],
              [q('Tôm mắc cỡ vì bị vắt chanh trước mặt cả nhà, y như lúc con bị gọi lên hát mà chưa kịp thuộc lời', 'The shrimp blushes at being squeezed on in front of the family, as you would if called up to sing without knowing the words'), q('Tôm sống có đỏ mặt không?', 'Do shrimp blush?')]
            ],
            q('Hồng lên không có nghĩa là an toàn để ăn: acid không diệt hết vi khuẩn và kí sinh trùng.', 'Pink does not mean safe to eat: acid does not kill all germs and parasites.'),
            { svg: figC2, alt: q('Nửa quả chanh và một giọt nước.', 'Half a lime and a drop of juice.') }) },
          { type: 'chain', title: q('Màu đi theo thức ăn', 'Colour travels with food'), items: [
              { svg: figAlgae, alt: q('Tảo được ăn vào.', 'Algae being eaten.'), text: q('Tôm **không tự làm ra** màu này từ đầu. Nguồn gốc là **tảo** và thức ăn của nó.', 'Shrimp **do not make** this colour from scratch. It starts in **algae** and their food.') },
              { svg: figSalmon, alt: q('Một con cá hồi.', 'A salmon.'), text: q('**Cá hồi** và **hồng hạc** ăn sinh vật nhỏ có sắc tố, nên thịt hay lông chúng **hồng**.', '**Salmon** and **flamingos** eat small creatures with the pigment, so flesh or feathers turn **pink**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ protein như cái kẹp. Thật ra màu đổi vì vài lí do cùng lúc, và các nhà khoa học còn tranh luận.', 'We draw the protein as a clip. In fact several causes shift the colour at once, and scientists still debate them.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khi một vật đổi màu, hỏi: có chất mới sinh ra, hay chất cũ thôi bị che?', 'When a thing changes colour, ask: is there a new substance, or has an old one been unmasked?') },
        keyPoints: [
          { svg: figFree, alt: q('Màu đỏ có sẵn trong vỏ.', 'The red is already in the shell.'), text: q('Tên nó là astaxanthin.', 'It is called astaxanthin.') },
          { svg: figHeat, alt: q('Nóng làm protein biến tính.', 'Heat denatures the protein.'), text: q('Nguội rồi cũng không trở lại.', 'Cooling does not undo it.') },
          { svg: figRed, alt: q('Vỏ đỏ chưa chắc ruột đã chín.', 'A red shell may hide a raw centre.'), text: q('Đợi thịt đục hẳn.', 'Wait until the meat turns opaque.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein mất hình dạng khi gặp nóng hoặc acid. Ở đây mất hình dạng nghĩa là buông sắc tố.', 'You know protein loses its shape in heat or acid. Here losing shape means letting go of a pigment.') }
        ]
      },
      practice: {
        questions: [
          mc('c12xs-p1', 'find-error',
            q('Bạn nói: “Tôm luộc đỏ là do máu của nó gặp nóng.” Nhầm ở đâu?', 'A friend says, “Boiled shrimp are red because their blood gets hot.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Máu tôm sống có đỏ không?', 'Is live shrimp blood red?')],
              [q('Phải nói là máu gặp lạnh', 'It should say the blood gets cold'), q('Nồi đang sôi mà lạnh ở đâu?', 'Where is the cold in a boiling pot?')],
              [q('Phải nói là mực trong bụng tôm tràn ra, vì con tôm nào cũng giấu sẵn một cây bút đỏ để chấm bài cho cá', 'It should say ink spilled from its belly, for every shrimp hides a red pen to mark the homework of fish'), q('Có ai mổ tôm mà thấy bút không?', 'Has anyone found a pen in a shrimp?')],
              [q('Máu tôm gần như không màu; màu đỏ là của vỏ', 'Shrimp blood is nearly colourless; the red belongs to the shell'), q('Máu tôm chở oxygen bằng đồng nên chỉ hơi xanh.', 'It carries oxygen with copper, so it is faintly blue.'), true]
            ],
            q('Lột vỏ một con tôm luộc, con thấy lớp đỏ nằm ngoài, thịt bên trong trắng.', 'Peel a boiled shrimp: the red is on the outside and the meat inside is white.'),
            { svg: figP1, alt: q('Một giọt chất lỏng.', 'A drop of liquid.') }),
          mc('c12xs-p2', 'what-if',
            q('Giả sử nuôi cá hồi bằng thức ăn không có chút sắc tố đỏ cam nào. Thịt cá sẽ ra sao?', 'Suppose salmon are raised on food with none of the orange-red pigment. What will the flesh look like?'),
            [
              [q('Đỏ hơn bình thường', 'Redder than usual'), q('Màu ấy cá lấy từ đâu?', 'Where would the fish get it?')],
              [q('Xanh lá', 'Green'), q('Cá có tự làm ra chất xanh lá không?', 'Do fish make green?')],
              [q('Nhạt, trắng xám', 'Pale and greyish white'), q('Cá không tự làm được sắc tố này.', 'Fish cannot make this pigment themselves.'), true],
              [q('Trong suốt như kính, đứng bên này bể đọc được cả tờ báo đặt ở bên kia bể, khỏi cần đeo mắt kiếng', 'Clear as glass, so you could read a newspaper on the far side of the tank with no spectacles on'), q('Thịt cá trắng có trong suốt không?', 'Is white fish see-through?')]
            ],
            q('Vì vậy trại cá hồi thường trộn sắc tố này vào thức ăn.', 'That is why salmon farms often add this pigment to the feed.'),
            { svg: figP2, alt: q('Một con cá chưa tô màu.', 'A fish with no colour.') }),
          mc('c12xs-p3', 'explain',
            q('Luộc tôm thì nồi nước chỉ hơi đục. Xào tôm với dầu thì dầu ngả màu cam. Vì sao?', 'Boil shrimp and the water just goes cloudy. Fry them and the oil turns orange. Why?'),
            [
              [q('Dầu vốn màu cam', 'Oil is orange anyway'), q('Lúc chưa bỏ tôm, dầu màu gì?', 'What colour was it before?')],
              [q('Sắc tố tan trong dầu, gần như không tan trong nước', 'The pigment dissolves in oil but hardly in water'), q('Phân tử của nó dài và ít phân cực.', 'Its molecule is long and barely polar.'), true],
              [q('Nước làm sắc tố bay hơi', 'Water makes it evaporate'), q('Vậy sao vỏ tôm luộc vẫn đỏ?', 'Then why is the boiled shell still red?')],
              [q('Chảo bị gỉ', 'The pan is rusty'), q('Xào rau bằng chảo ấy, dầu có cam không?', 'Does the oil go orange with greens?')]
            ],
            q('Beta-caroten trong cà rốt cũng vậy. Hai chất này là họ hàng: cùng nhóm carotenoid.', 'Beta-carotene in carrots does the same. The two are relatives: both are carotenoids.'),
            { svg: figP3, alt: q('Một cái chảo.', 'A frying pan.') }),
          {
            id: 'c12xs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Sắc tố trong vỏ tôm, astaxanthin, có công thức C₄₀H₅₂O₄. Lấy C = 12, H = 1, O = 16. Phân tử khối là bao nhiêu?', 'The pigment in shrimp shell, astaxanthin, is C₄₀H₅₂O₄. Take C = 12, H = 1, O = 16. What is its molecular mass?'),
            figure: { svg: figP4, alt: q('Một mạch carbon dài.', 'A long carbon chain.') },
            answer: 596, tolerance: 0, unit: q('amu', 'amu'),
            commonErrors: [
              { value: 532, feedback: q('Con quên các nguyên tử oxygen.', 'You left out the oxygen atoms.') },
              { value: 548, feedback: q('Có mấy nguyên tử oxygen trong một phân tử?', 'How many oxygen atoms are in one molecule?') }
            ],
            wrongFeedback: q('Nhân số nguyên tử với khối lượng từng loại.', 'Multiply each atom count by its mass.'),
            hint: q('Cộng ba phần lại.', 'Add the three parts.'),
            explain: q('Mạch carbon rất dài, xen kẽ liên kết đôi. Chính dãy liên kết đôi ấy tạo ra màu.', 'The long carbon chain has alternating double bonds. That row of double bonds gives the colour.')
          },
          {
            id: 'c12xs-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện xảy ra trong vỏ tôm khi luộc: xếp thứ tự.', 'What happens in the shell as shrimp boil: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Protein ôm sắc tố, vỏ xám xanh', 'Protein hugs the pigment; the shell is grey-blue') },
              { text: q('Nhiệt truyền từ nước vào vỏ', 'Heat passes from water to shell') },
              { text: q('Protein bung ra', 'The protein unfolds') },
              { text: q('Sắc tố rời ra, mắt ta thấy màu đỏ cam', 'The pigment gets loose and we see orange-red') }
            ],
            wrongFeedback: q('Màu lúc tôm còn sống đứng đầu.', 'The colour of the live shrimp comes first.'),
            hint: q('Ôm, nóng, bung, đỏ.', 'Hug, heat, unfold, red.'),
            explain: q('Không có chất màu nào được thêm vào. Nó chỉ thôi bị che.', 'No dye was added. It just stopped being masked.')
          },
          mc('c12xs-p6', 'compute',
            q('Muốn thịt hồng đẹp, mỗi kg thịt cá hồi cần 7 mg sắc tố. Cá chỉ giữ lại 10% lượng ăn vào. Con cá có 3,5 kg thịt phải ăn bao nhiêu mg?', 'For a good pink, each kg of salmon flesh needs 7 mg of pigment. The fish keeps 10% of what it eats. How many mg must a fish with 3.5 kg of flesh eat?'),
            [
              [q('245 mg', '245 mg'), q('Nhân ra lượng cần, rồi chia cho phần giữ lại.', 'Multiply for the need, then divide by the share kept.'), true],
              [q('24,5 mg', '24.5 mg'), q('Đó là lượng nằm trong thịt. Phần cá thải ra thì sao?', 'That is what stays in the flesh. What about the part lost?')],
              [q('2,45 mg', '2.45 mg'), q('Ăn vào ít hơn lượng giữ lại, có được không?', 'Could it eat less than it keeps?')],
              [q('35 mg', '35 mg'), q('Con đã dùng tới lượng cần cho mỗi kg chưa?', 'Did you use the amount needed per kg?')]
            ],
            q('Số trong bài là số ví dụ. Phần lớn sắc tố ăn vào không ở lại trong thịt.', 'The figures are examples. Most of the pigment eaten does not stay in the flesh.'),
            { svg: figP6, alt: q('Một con cá và thức ăn viên.', 'A fish and feed pellets.') })
        ]
      },
      apply: {
        intro: q('Nồi tôm vừa đỏ, dây đàn, và một tô tôm ngâm chanh.', 'A pot of shrimp just turned red, guitar strings, and a bowl of shrimp in lime.'),
        questions: [
          mc('c12xs-a1', 'real-world',
            q('Tôm mới thả vào nồi một lát, vỏ đã đỏ. Bạn nói: “Đỏ rồi là chín, vớt ra ăn thôi.” Con làm gì?', 'The shrimp have been in the pot for a moment and the shells are red. A friend says, “Red means done, let’s eat.” What do you do?'),
            [
              [q('Đợi thêm, tới khi thịt bên trong đục hẳn', 'Wait until the meat inside is no longer see-through'), q('Vỏ mỏng nằm ngoài nên nóng trước, ruột nóng sau.', 'The thin shell heats first and the centre later.'), true],
              [q('Ăn luôn, đỏ là đủ', 'Eat now, red is enough'), q('Màu ở vỏ có cho biết ruột nóng cỡ nào không?', 'Does the shell tell how hot the centre is?')],
              [q('Vớt ra ngâm nước đá cho chín tiếp', 'Move them to iced water to finish cooking'), q('Nước đá có làm chín được không?', 'Can iced water cook?')],
              [q('Hỏi con tôm to nhất xem nó thấy chín chưa, vì nó lớn tuổi nhất nồi nên chắc nhiều kinh nghiệm hơn cả', 'Ask the biggest shrimp whether it feels done, since it is the oldest in the pot and must have the most experience'), q('Tôm có trả lời được không?', 'Can a shrimp answer?')]
            ],
            q('Tôm chín tái còn vi khuẩn. Ai dị ứng tôm thì đỏ hay chưa cũng không được ăn.', 'Half-cooked shrimp still carry germs. Anyone allergic must avoid them, red or not.'),
            { svg: figA1, alt: q('Con tôm vỏ đỏ cam.', 'A shrimp with an orange-red shell.') }),
          mc('c12xs-a2', 'connect',
            q('Đặt tay lên dây đàn rồi gảy, tiếng nghe đục. Nhấc tay ra, đàn lại ngân đúng tiếng của nó. Giống điều gì trong bài?', 'Rest a hand on guitar strings and the note is dull. Lift it and the guitar rings with its own sound. What in the lesson is this like?'),
            [
              [q('Tôm lấy sắc tố từ tảo', 'Shrimp getting pigment from algae'), q('Cây đàn có ăn gì không?', 'Does a guitar eat?')],
              [q('Dầu xào ngả cam', 'Frying oil turning orange'), q('Tiếng đàn có tan vào đâu không?', 'Does the note dissolve in anything?')],
              [q('Thịt cá hồi hồng', 'Pink salmon flesh'), q('Ở đó có ai đang giữ rồi buông không?', 'Is anything held and let go there?')],
              [q('Hết bị giữ, sắc tố hiện đúng màu của nó', 'Once released, the pigment shows its true colour'), q('Vật bên trong không đổi, chỉ khác là có bị giữ hay không.', 'The thing itself is the same; what differs is the grip.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay đặt lại được lên dây, còn protein đã bung thì không ôm lại.', 'The picture breaks at one point: a hand can go back on the strings, but unfolded protein does not grip again.'),
            { svg: figA2, alt: q('Bàn tay đặt trên dây đàn.', 'A hand on guitar strings.') }),
          {
            id: 'c12xs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con ngâm tôm sống với chanh, thấy hồng lên thì định ăn: “Chín rồi nè!” Con nói gì?', 'A friend soaks raw shrimp in lime, sees it turn pink and wants to eat it: “Look, cooked!” What do you say?'),
            figure: { svg: figA3, alt: q('Tô tôm ngâm chanh.', 'A bowl of shrimp in lime.') },
            points: [
              q('Hồng lên vì acid làm protein mất hình dạng, không phải vì nóng.', 'It is pink as acid unfolded the protein, not from heat.'),
              q('Chanh không diệt hết vi khuẩn và kí sinh trùng.', 'Lime does not kill all germs and parasites.'),
              q('Đề nghị nấu chín kĩ rồi hãy ăn, nhờ người lớn giúp.', 'Suggest cooking it through first, with an adult’s help.')
            ],
            model: q('Con nói: “Khoan ăn đã.” Chanh làm protein buông sắc tố nên tôm hồng, nhìn y như chín, mà nó chưa hề nóng. Vi khuẩn và kí sinh trùng có thể còn sống. Mình nhờ người lớn luộc cho tới khi thịt đục hẳn, rồi trộn chanh sau cũng ngon.', 'I say, “Wait.” Lime made the protein drop its pigment, so the shrimp looks cooked, yet it was never hot. Germs and parasites may still be alive. Let us ask an adult to boil it until the meat is no longer see-through, then add the lime.'),
            explain: q('Màu là một manh mối, không phải bằng chứng.', 'Colour is a clue, not proof.')
          }
        ],
        mission: q('Lúc nhà nấu tôm, nhờ người lớn đứng bếp, con đứng xa nồi mà nhìn. Đoán trước: đầu, thân hay đuôi đỏ trước? Ghi lại thứ tự. Ai dị ứng tôm thì đừng đứng gần hơi nước, xem video thay.', 'When shrimp are cooked at home, let an adult do it and watch from away from the pot. Guess first: does the head, body or tail redden first? Note the order. Anyone allergic should keep clear of the steam and watch a video.')
      },
      review: {
        cards: [
          { id: 'c12xs-r1', front: q('Màu đỏ của tôm luộc từ đâu?', 'Where is boiled shrimp’s red from?'), back: q('Từ sắc tố có sẵn trong vỏ.', 'A pigment already in the shell.') },
          { id: 'c12xs-r2', front: q('Vì sao tôm sống màu xám xanh?', 'Why is raw shrimp grey-blue?'), back: q('Protein kẹp sắc tố, đổi cách nó hấp thụ ánh sáng.', 'A protein grips the pigment and changes the light it absorbs.') },
          { id: 'c12xs-r3', front: q('Nhiệt làm gì protein?', 'What does heat do to protein?'), back: q('Làm nó bung ra, mất hình dạng.', 'It unfolds and loses its shape.') },
          { id: 'c12xs-r4', front: q('Vì sao cá hồi hồng?', 'Why is salmon pink?'), back: q('Nhờ sắc tố trong thức ăn.', 'From pigment in its food.') },
          { id: 'c12xs-r5', front: q('Tôm ngâm chanh hồng lên đã an toàn chưa?', 'Is shrimp pinked by lime safe?'), back: q('Chưa. Phải nấu chín.', 'No. It has to be cooked.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
