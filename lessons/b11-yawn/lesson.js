/* Lesson: b11-yawn — Ngáp và ngáp lây: phản xạ, thí nghiệm có đối chứng, giả thuyết làm mát não (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-yawn/yawn-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', YL = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function yawn(x, y, r) { return ball(x, y, r, SK) + path('M' + (x - r * 0.6) + ',' + (y - r * 0.3) + ' L' + (x - r * 0.2) + ',' + (y - r * 0.2) + ' M' + (x + r * 0.6) + ',' + (y - r * 0.3) + ' L' + (x + r * 0.2) + ',' + (y - r * 0.2), INK, 3) + '<ellipse cx="' + x + '" cy="' + (y + r * 0.42) + '" rx="' + (r * 0.28) + '" ry="' + (r * 0.38) + '" fill="#991b1b" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function calm(x, y, r) { return ball(x, y, r, SK) + '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.15) + '" r="2.5" fill="' + INK + '"/><circle cx="' + (x + r * 0.35) + '" cy="' + (y - r * 0.15) + '" r="2.5" fill="' + INK + '"/>' + path('M' + (x - r * 0.3) + ',' + (y + r * 0.45) + ' H' + (x + r * 0.3), INK, 3); }
  function brain(c) { return '<path d="M66,76 Q54,54 74,42 Q82,22 104,28 Q130,20 138,42 Q156,52 144,74 Q138,90 116,84 Q88,96 66,76 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M104,30 Q98,48 108,58 Q114,70 106,84 M76,50 Q88,50 90,62 M134,50 Q122,52 122,64', INK, 3); }
  function thermo(x, h, c) { return rect(x - 7, 22, 14, 68, '#ffffff', 7) + rect(x - 3, 90 - h, 6, h, c, 1, c, 1) + ball(x, 98, 11, c); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(yawn(76, 44, 20) + yawn(130, 44, 20) + yawn(104, 90, 18) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWhat = centred(yawn(104, 64, 42), 96);
  var figStem = centred(brain('#fbcfe8') + rect(97, 84, 16, 26, OR, 5), 95);
  var figMany = centred(yawn(80, 64, 22) + '<path d="M114,54 L122,40 L132,48 H140 L150,40 L152,58 Q152,84 134,86 Q114,84 114,54 Z" fill="#d6a26a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="134" cy="74" rx="6" ry="8" fill="#991b1b" stroke="' + INK + '" stroke-width="2.5"/>', 95);

  /* learning part 2 */
  var figCatch = centred(yawn(76, 64, 20) + path('M101,64 H108 M104,58 L110,64 L104,70', OR, 3) + yawn(134, 64, 20), 95);
  var figAge = centred(calm(76, 84, 14) + yawn(126, 62, 24), 94);
  var figRat = centred('<path d="M66,84 Q68,52 104,52 Q132,52 148,76 Q140,90 124,88 H76 Q66,90 66,84 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + ball(118, 50, 9, '#fbcfe8') + '<circle cx="132" cy="68" r="3" fill="' + INK + '"/>' + path('M66,82 Q54,78 58,60', INK, 3), 98);

  /* learning part 3 */
  var figAwake = centred(calm(104, 64, 30) + path('M60,40 L70,46 M56,64 H66 M60,90 L70,84 M148,40 L138,46 M152,64 H142 M148,90 L138,84', OR, 4), 96);
  var figSleep = centred(rect(56, 74, 96, 22, '#bfdbfe', 6) + path('M66,62 Q82,72 98,62', INK, 4) + big(122, 48, 'Z', BL, 26), 96);

  /* questions */
  var figC1 = card(calm(78, 82, 16) + calm(128, 66, 26) + sep(172) + ques(286, 84), 126);
  var figC2 = card(thermo(80, 58, RD) + thermo(130, 34, BL) + sep(172) + ques(286, 84), 126);
  var figP1 = card(yawn(82, 64, 24) + ball(124, 44, 7, BL) + ball(137, 44, 7, BL) + ball(124, 78, 7, BL) + ball(137, 78, 7, BL) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(92, 64, 30, SK) + '<circle cx="82" cy="56" r="3" fill="' + INK + '"/><circle cx="102" cy="56" r="3" fill="' + INK + '"/><ellipse cx="92" cy="77" rx="8" ry="9" fill="#991b1b" stroke="' + INK + '" stroke-width="2.5"/>' + path('M140,74 V38 L152,44', INK, 4) + ball(135, 76, 6, INK) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 44, '#fecdd3') + yawn(94, 56, 17) + path('M98,76 Q124,78 122,94 Q110,102 98,92', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(62, 28, 84, 52, INK, 4) + rect(68, 34, 72, 40, '#ffffff', 2) + path('M104,82 V98 M84,100 H124', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(calm(78, 74, 20) + rect(60, 50, 36, 10, RD, 3) + calm(130, 74, 20) + rect(112, 50, 36, 10, BL, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(104, 64, 38, '#ffffff') + ball(104, 64, 10, INK) + path('M68,64 H92 M116,64 H140 M104,76 V100', INK, 7) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M80,96 L92,50 M128,96 L116,50', SK, 20) + path('M96,40 L100,56 M112,40 L108,56', INK, 3) + path('M88,28 L82,18 M104,26 V14 M120,28 L126,18', OR, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(yawn(84, 70, 26) + rect(120, 34, 30, 24, GN, 2) + path('M126,46 H144', '#ffffff', 3) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(yawn(76, 64, 20) + path('M101,64 H108 M104,58 L110,64 L104,70', OR, 3) + yawn(134, 64, 20), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-yawn',
    version: 1,
    minutes: 45,
    summary: q('Ngáp là phản xạ do thân não điều khiển. Nhìn, nghe hay đọc về ngáp cũng làm ta ngáp theo. Nó không do thiếu oxygen; để làm gì thì còn tranh luận.', 'Yawning is a reflex run by the brainstem. Seeing, hearing or reading of it sets us off. Lack of oxygen is not the cause; its purpose is debated.'),
    terms: [q('phản xạ', 'reflex'), q('thân não', 'brainstem'), q('ngáp lây', 'contagious yawning'), q('nhóm đối chứng', 'control group')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Khám Phá', verified: '2026-12-27', title: q('Vì sao chúng ta ngáp lây?', 'Why do we catch yawns? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=41SeDMC1-O0' },
      { kind: 'video', lang: 'en', source: 'Northeastern', verified: '2026-12-27', title: q('Vì sao ngáp lại lây? (tiếng Anh)', 'Why are yawns contagious?'), url: 'https://www.youtube.com/watch?v=rzL4L7UGiJI' }
    ],
    steps: {
      hook: {
        scenario: q('Tiết cuối, cô giáo ngáp một cái. Lan ngáp theo. Rồi Nam, rồi nguyên dãy bàn cuối. Có khi đọc tới đây con cũng muốn ngáp.', 'Last lesson of the day: the teacher yawns. Lan yawns too. Then Nam, then the whole back row. Reading this, you may feel one coming.'),
        prompt: q('Vì sao một người ngáp là nhiều người ngáp theo?', 'Why does one yawn set off so many?'),
        figure: { svg: figHook, alt: q('Ba người đang ngáp.', 'Three people yawning.') },
        options: [
          { text: q('Phòng hết oxygen', 'The room ran out of oxygen') },
          { text: q('Ai cũng chán bài', 'Everyone is bored') },
          { text: q('Não tự làm theo khi thấy người khác ngáp', 'The brain copies a yawn it sees') }
        ],
        answer: 2,
        reveal: q('Khi thấy người khác ngáp, các vùng não lo việc nhận nét mặt và bắt chước cùng hoạt động, và phản xạ ngáp dễ bật lên. Thử cho người ta thở thêm oxygen thì số lần ngáp vẫn vậy. Còn ngáp để làm gì thì khoa học chưa thống nhất.', 'When we see a yawn, brain areas for reading faces and copying become active, and the yawn reflex is easily set off. Giving people extra oxygen does not change how often they yawn. What yawning is for is not settled.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-yawn/yawn-lab',
        tasks: [
          { id: 'b11yw-t1', auto: true, text: q('Mở Thử xem có ngáp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will they yawn. Get 4 cases right on the first guess.') },
          { id: 'b11yw-t2', auto: true, text: q('Mở Ngáp này kiểu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of yawn. Get 4 cases right on the first guess.') },
          { id: 'b11yw-t3', auto: false, text: q('Ngáp giả thật to trước mặt người nhà. Trong một phút, có ai ngáp theo không? Kể rồi đánh dấu.', 'Fake a huge yawn in front of family. Does anyone follow within a minute? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái ngáp là gì', 'What a yawn is'), items: [
              { svg: figWhat, alt: q('Gương mặt đang ngáp.', 'A yawning face.'), text: q('Ngáp là **há miệng rất to**, **hít một hơi dài**, mắt nhắm, rồi **thở ra**.', 'A yawn is a **very wide mouth**, a **long breath in**, eyes shut, then a **breath out**.') },
              { svg: figStem, alt: q('Thân não ở dưới não.', 'The brainstem below the brain.'), text: q('Đó là một **phản xạ**. **Thân não** ra lệnh cho cả chuỗi, nên đã tới thì **khó nín**.', 'It is a **reflex**. The **brainstem** runs the whole sequence, so it is **hard to hold back**.') },
              { svg: figMany, alt: q('Người và mèo cùng ngáp.', 'A person and a cat yawning.'), text: q('**Chó, mèo, chim, cá sấu** cũng ngáp. Phản xạ này **rất xưa**.', '**Dogs, cats, birds and crocodiles** yawn too. The reflex is **very old**.') }
          ] },
          { type: 'check', question: mc('b11yw-c1', 'predict',
            q('Một bé 2 tuổi và một anh 9 tuổi cùng nhìn ba ngáp thật to. Ai dễ ngáp theo hơn?', 'A child of 2 and a brother of 9 both watch Dad give a huge yawn. Who is more likely to yawn along?'),
            [
              [q('Bé nhỏ, vì bé chưa biết nín', 'The little one, who cannot hold it in'), q('Bé nhỏ vậy đã quen bắt theo nét mặt người khác chưa?', 'Does one so small already follow other faces?')],
              [q('Người anh, vì đã quen đọc nét mặt', 'The older one, who is used to reading faces'), q('Ngáp lây thường tới lúc bốn, năm tuổi mới rõ.', 'Caught yawns tend to show from about four or five.'), true],
              [q('Không ai hết', 'Neither of them'), q('Con thử ngáp trước mặt người nhà xem?', 'Have you tried yawning at your family?')],
              [q('Cái ghế sô pha, vì nó ngồi gần ba nhất và há miệng nuốt luôn cái điều khiển từ hồi hôm qua tới giờ', 'The sofa, since it sits closest to Dad and has had its mouth open since swallowing the remote yesterday'), q('Cái ghế có não không?', 'Has a sofa got a brain?')]
            ],
            q('Trẻ nhỏ vẫn ngáp, nhưng ngáp vì cơ thể mình, chứ chưa vì nhìn thấy người khác.', 'Small children do yawn, but for their own reasons and not yet from watching others.'),
            { svg: figC1, alt: q('Một bé nhỏ và một bạn lớn.', 'A small child and a bigger one.') }) },
          { type: 'chain', title: q('Vì sao lại lây', 'Why it spreads'), items: [
              { svg: figCatch, alt: q('Một người ngáp, người kia ngáp theo.', 'One yawns and the other follows.'), text: q('**Nhìn, nghe, đọc** về ngáp đều có thể làm mình ngáp. Đó là **ngáp lây**.', '**Seeing, hearing or reading** about yawns can make you yawn. That is **contagious yawning**.') },
              { svg: figAge, alt: q('Bé nhỏ không ngáp, bạn lớn ngáp.', 'A small child not yawning, an older one yawning.'), text: q('Nó rõ dần từ khoảng **bốn, năm tuổi**, lúc não **để ý nét mặt** người khác giỏi hơn.', 'It grows clear from about **four or five**, as the brain gets better at **reading faces**.') },
              { svg: figRat, alt: q('Một con chuột có đầu dò.', 'A rat with a probe.'), text: q('Còn ngáp **để làm gì**? Người ta gắn **đầu dò** vào não chuột để tìm manh mối.', 'And what is it **for**? Scientists put a **probe** in rats’ brains to look for clues.') }
          ] },
          { type: 'check', question: mc('b11yw-c2', 'explain',
            q('Người ta đo não chuột: nhiệt độ tăng nhanh ngay trước cái ngáp, rồi giảm xuống ngay sau đó. Kết quả này gợi ý điều gì?', 'Scientists measured rats’ brains: the temperature climbs fast just before a yawn, then drops soon after. What does this suggest?'),
            [
              [q('Chuột đang chán', 'The rats were bored'), q('Nhiệt kế có đo được sự chán không?', 'Can a thermometer measure boredom?')],
              [q('Chuột thiếu oxygen', 'They lacked oxygen'), q('Số đo ở đây là nhiệt độ hay oxygen?', 'Was it temperature or oxygen they measured?')],
              [q('Ngáp có thể giúp não bớt nóng', 'A yawn may help cool the brain'), q('Hít một hơi lớn đưa không khí mát vào.', 'A huge breath brings in cool air.'), true],
              [q('Chuột ngáp để thổi nguội tô cháo nóng mà mấy nhà khoa học tốt bụng đã nấu cho nó ăn trước giờ thí nghiệm', 'They yawn to cool the bowl of hot porridge that the kind scientists cooked for them before the experiment'), q('Có tô cháo nào trong đề không?', 'Is there any porridge in the question?')]
            ],
            q('Gợi ý thôi, chưa phải bằng chứng cuối cùng. Vài nhóm khác nghĩ ngáp chủ yếu để giúp tỉnh táo.', 'It is a hint, not the last word. Other groups think yawning mainly helps us become alert.'),
            { svg: figC2, alt: q('Hai nhiệt kế.', 'Two thermometers.') }) },
          { type: 'chain', title: q('Ngáp nói gì với mình', 'What a yawn tells you'), items: [
              { svg: figAwake, alt: q('Người tỉnh táo.', 'An alert person.'), text: q('Có nhóm cho rằng ngáp giúp ta **tỉnh ra** khi đổi trạng thái: **vừa dậy**, sắp ngủ, hay đang chán.', 'Some say it helps us **perk up** when changing state: **just awake**, nearly asleep, or bored.') },
              { svg: figSleep, alt: q('Người đang ngủ.', 'A person sleeping.'), text: q('Ngáp hoài cả ngày thường là **thiếu ngủ**. Ngủ đủ mà vẫn vậy thì **đi khám**.', 'Yawning all day mostly means **too little sleep**. If you sleep enough and it goes on, **see a doctor**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Các vùng não lo chuyện ngáp lây còn đang được nghiên cứu. Người không ngáp lây cũng bình thường, không phải vô tâm.', 'The brain areas behind caught yawns are still being studied. People who do not catch them are normal, and not uncaring.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái ngáp này tự có hay lây? Người đó có thiếu ngủ không?', 'Ask: did this yawn start by itself or was it caught? Is the person short of sleep?') },
        keyPoints: [
          { svg: figStem, alt: q('Ngáp là phản xạ.', 'A yawn is a reflex.'), text: q('Thân não điều khiển.', 'The brainstem runs it.') },
          { svg: figCatch, alt: q('Thấy ngáp thì dễ ngáp.', 'Seeing yawns sets off yawns.'), text: q('Nghe hay đọc cũng vậy.', 'Hearing or reading does too.') },
          { svg: figSleep, alt: q('Ngáp hoài thì xem lại giấc ngủ.', 'Yawning a lot? Check your sleep.'), text: q('Đừng lái xe khi buồn ngủ.', 'Never drive when sleepy.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết phản xạ đi theo cung phản xạ, không chờ ý nghĩ. Ngáp cũng vậy, chỉ dài và phức tạp hơn.', 'You know reflexes follow an arc and do not wait for thought. A yawn is the same, just longer and more complex.') },
          { lesson: 'b11-sleep', note: q('Thiếu ngủ làm ta ngáp nhiều và lơ mơ. Cái ngáp là lời nhắc con đi ngủ.', 'Too little sleep makes us yawn and drift. The yawn is a reminder to go to bed.') }
        ]
      },
      practice: {
        questions: [
          mc('b11yw-p1', 'find-error',
            q('Bạn nói: “Ngáp là do phổi thiếu oxygen, mở cửa sổ ra là hết ngáp.” Nhầm ở đâu?', 'A friend says, “Yawning means your lungs lack oxygen, so open a window and it stops.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy sao người tập nặng không ngáp liên tục?', 'Then why do hard-training people not yawn non-stop?')],
              [q('Phải nói là do bụng thiếu nước', 'It should say the stomach lacks water'), q('Uống nước xong có hết ngáp không?', 'Does a drink end the yawning?')],
              [q('Phải nói là do mỗi ngày miệng được giao phải mở đủ một trăm lần, tối tới còn thiếu nên phải làm bù cho kịp', 'It should say the mouth must open a hundred times daily and has to catch up by evening'), q('Ai giao việc cho cái miệng vậy?', 'Who gave the mouth that job?')],
              [q('Người ta đã cho thêm oxygen để thử mà số lần ngáp chẳng giảm', 'Extra oxygen has been tested, and people yawned just as often'), q('Ý kiến nghe hợp lí vẫn phải đem đi thử.', 'An idea that sounds right still has to be tested.'), true]
            ],
            q('Mở cửa sổ vẫn tốt: không khí mát và trong lành làm con tỉnh hơn. Lí do chỉ khác thôi.', 'Opening a window is still good: cool, fresh air wakes you up. The reason is just a different one.'),
            { svg: figP1, alt: q('Người ngáp và phân tử oxygen.', 'A yawner and oxygen molecules.') }),
          mc('b11yw-p2', 'what-if',
            q('Giả sử não chỉ cần thấy một cái miệng há to là bắt ngáp theo. Chuyện gì sẽ xảy ra ở buổi hoà nhạc?', 'Suppose the brain needed just a wide-open mouth to catch a yawn. What would happen at a concert?'),
            [
              [q('Ca sĩ hết hát được', 'The singer could not sing'), q('Ai đang nhìn ai?', 'Who is looking at whom?')],
              [q('Khán giả bị điếc', 'The audience would go deaf'), q('Miệng với tai có liên quan ở đây không?', 'Do mouths and ears link up here?')],
              [q('Cả khán phòng ngáp suốt lúc ca sĩ ngân dài', 'The hall would yawn through every long note'), q('Mà ngoài đời đâu có vậy.', 'And that is not what happens.'), true],
              [q('Cây đàn dương cầm tưởng mình cũng có miệng, nên đóng mở nắp liên tục cho tới khi tan buổi diễn mới thôi', 'The piano would think it has a mouth too and keep flapping its lid until the end of the show'), q('Đàn có não để bắt chước không?', 'Has a piano a brain to copy with?')]
            ],
            q('Vậy não phải nhận ra cả gương mặt lẫn diễn tiến của cái ngáp, chứ không riêng cái miệng.', 'So the brain must recognise the whole face and how a yawn unfolds, not the mouth alone.'),
            { svg: figP2, alt: q('Một người đang hát.', 'A person singing.') }),
          mc('b11yw-p3', 'explain',
            q('Siêu âm thấy thai nhi trong bụng mẹ đã biết ngáp, dù không nhìn thấy ai. Điều đó cho biết gì?', 'Ultrasound shows babies yawning in the womb, where they can see nobody. What does this tell us?'),
            [
              [q('Thai nhi buồn ngủ vì học bài', 'They are sleepy from homework'), q('Trong bụng mẹ có bài tập không?', 'Is there homework in the womb?')],
              [q('Có kiểu ngáp sẵn có, chẳng cần bắt chước', 'Some yawning is built in and needs no copying'), q('Ngáp tự có xuất hiện sớm hơn ngáp lây nhiều.', 'Built-in yawns come long before caught ones.'), true],
              [q('Máy siêu âm bị hỏng', 'The scanner is faulty'), q('Nhiều máy, nhiều nơi đều thấy thì sao?', 'What if many machines agree?')],
              [q('Thai nhi đang đói bụng', 'They are hungry'), q('Dưỡng chất tới thai nhi bằng đường nào?', 'How does food reach a baby in the womb?')]
            ],
            q('Một nghiên cứu mới còn thấy thai nhi hay ngáp hơn khi mẹ xem video ngáp. Vì sao thì chưa rõ.', 'A recent study even found them yawning more when mothers watched yawning videos. Why is not known.'),
            { svg: figP3, alt: q('Thai nhi đang ngáp.', 'A baby yawning in the womb.') }),
          {
            id: 'b11yw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong 75 bạn xem video ngáp, có 30 bạn ngáp theo. Tỉ lệ bạn ngáp theo là bao nhiêu phần trăm?', 'Of 75 students who watch a yawning video, 30 yawn along. What percentage is that?'),
            figure: { svg: figP4, alt: q('Một màn hình.', 'A screen.') },
            answer: 40, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 60, feedback: q('Đó là phần các bạn không ngáp.', 'That is the share who did not yawn.') },
              { value: 2.5, feedback: q('Con chia ngược rồi. Phần chia cho tổng mới đúng.', 'You divided the wrong way round. Divide the part by the whole.') }
            ],
            wrongFeedback: q('Lấy số bạn ngáp chia cho tổng số bạn.', 'Divide the yawners by the total.'),
            hint: q('Đổi kết quả ra phần trăm.', 'Turn the result into a percentage.'),
            explain: q('Vậy hơn nửa lớp không ngáp theo. Không ngáp lây cũng hoàn toàn bình thường.', 'So over half did not yawn. Not catching yawns is perfectly normal too.')
          },
          {
            id: 'b11yw-p5', type: 'order', kind: 'predict',
            prompt: q('Làm thí nghiệm “ngáp có lây không”: xếp thứ tự.', 'Testing “are yawns catching?”: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chia lớp thành hai nhóm giống nhau', 'Split the class into two similar groups') },
              { text: q('Một nhóm xem video ngáp, nhóm kia xem video cười', 'One watches yawns, the other watches smiles') },
              { text: q('Đếm số bạn ngáp ở mỗi nhóm', 'Count the yawners in each group') },
              { text: q('So hai con số rồi làm lại với lớp khác', 'Compare the counts, then repeat with another class') }
            ],
            wrongFeedback: q('Phải có nhóm để so thì mới kết luận được.', 'You need a group to compare with.'),
            hint: q('Chia, xem, đếm, so.', 'Split, watch, count, compare.'),
            explain: q('Nhóm xem video cười là nhóm đối chứng. Thiếu nó, ta không biết các bạn ngáp vì video hay vì buồn ngủ sẵn.', 'The smile group is the control. Without it, we cannot tell whether the video or plain sleepiness caused the yawns.')
          },
          mc('b11yw-p6', 'compute',
            q('Xem video ngáp: nhóm chườm trán ấm có 41% ngáp, nhóm chườm lạnh có 9%. Mỗi nhóm 200 người. Nhóm ấm nhiều hơn mấy người ngáp?', 'Watching yawns, 41% yawned with a warm forehead pack and 9% with a cold one. With 200 people per group, how many more yawned in the warm group?'),
            [
              [q('64 người', '64 people'), q('32% của 200.', 'That is 32% of 200.'), true],
              [q('82 người', '82 people'), q('Đó là cả nhóm ấm. Đã trừ nhóm lạnh chưa?', 'That is the whole warm group. Did you take away the cold one?')],
              [q('100 người', '100 people'), q('Con cộng hai nhóm. Câu hỏi hỏi chênh lệch.', 'You added the groups. The question asks for the difference.')],
              [q('18 người', '18 people'), q('Đó là số người ở nhóm lạnh.', 'That is the cold group’s count.')]
            ],
            q('Chênh lệch lớn vậy khiến các nhà khoa học để ý tới nhiệt độ của đầu.', 'A gap that wide made scientists look at head temperature.'),
            { svg: figP6, alt: q('Hai người chườm trán.', 'Two people with forehead packs.') })
        ]
      },
      apply: {
        intro: q('Tài xế buồn ngủ, tràng vỗ tay, và cái ngáp trong lớp.', 'A sleepy driver, a round of applause, and a yawn in class.'),
        questions: [
          mc('b11yw-a1', 'real-world',
            q('Ba lái xe đường dài, ngáp liên tục, mắt cứ sụp xuống. Ba nói: “Ráng chút nữa tới nhà.” Con làm gì?', 'Dad is on a long drive, yawning non-stop, his eyes drooping. He says, “Just a bit more and we are home.” What do you do?'),
            [
              [q('Xin ba tấp vào chỗ an toàn, ngủ một giấc ngắn rồi đi', 'Ask him to pull over somewhere safe and take a nap first'), q('Lái xe lúc buồn ngủ có thể nguy hiểm như lúc say.', 'Drowsy driving can be as risky as drunk driving.'), true],
              [q('Mở nhạc thật to cho ba', 'Play loud music for him'), q('Nhạc có trả lại giấc ngủ đã thiếu không?', 'Can music repay lost sleep?')],
              [q('Kể chuyện ma cho ba sợ, rồi thỉnh thoảng hét vào tai ba một tiếng để mắt ba mở to suốt quãng đường còn lại', 'Tell him ghost stories and scream in his ear now and then to keep his eyes wide open the rest of the way'), q('Giật mình khi đang cầm lái thì sao?', 'What if he jumps while steering?')],
              [q('Im lặng cho ba lái', 'Keep quiet and let him drive'), q('Mắt sụp vài giây, xe đi được bao xa?', 'How far does a car go while eyes droop?')]
            ],
            q('Mở cửa sổ hay nhai kẹo chỉ đỡ vài phút. Ngủ chừng mười lăm, hai mươi phút mới có ích thật.', 'An open window or gum helps for minutes. A nap of fifteen to twenty minutes truly helps.'),
            { svg: figA1, alt: q('Một vô lăng.', 'A steering wheel.') }),
          mc('b11yw-a2', 'connect',
            q('Cuối buổi diễn, một người vỗ tay. Vài giây sau cả khán phòng vỗ theo, chẳng ai bảo ai. Giống điều gì trong bài?', 'At the end of a show one person claps. Seconds later the whole hall is clapping, with nobody told to. What in the lesson is this like?'),
            [
              [q('Chuột nóng não trước khi ngáp', 'Rats’ brains warming first'), q('Ở đây có ai đo nhiệt độ không?', 'Is anyone taking temperatures here?')],
              [q('Thai nhi ngáp một mình', 'A baby yawning alone in the womb'), q('Khán phòng có một mình ai không?', 'Is anyone alone in that hall?')],
              [q('Lái xe lúc buồn ngủ', 'Driving while sleepy'), q('Vỗ tay có làm ai buồn ngủ không?', 'Does clapping make people sleepy?')],
              [q('Thấy người khác làm, mình làm theo trước khi kịp nghĩ', 'Seeing others act, we follow before we think'), q('Một hành động lan từ người này qua người kia.', 'One action spreads from person to person.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vỗ tay thì muốn ngừng là ngừng được, còn cái ngáp đã tới thì rất khó nín.', 'The picture breaks at one point: you can stop clapping at will, but a yawn on its way is very hard to hold back.'),
            { svg: figA2, alt: q('Hai bàn tay vỗ.', 'Two hands clapping.') }),
          {
            id: 'b11yw-a3', type: 'open', kind: 'explain',
            prompt: q('Cô đang giảng bài thì Nam ngáp to. Một bạn nói Nam coi thường cô. Con nói gì?', 'The teacher is talking when Nam gives a big yawn. A classmate says he has no respect. What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn ngáp trong lớp.', 'A student yawning in class.') },
            points: [
              q('Ngáp thường không cố ý: có thể lây, có thể buồn ngủ.', 'Yawning is mostly not on purpose: it may be caught, or from sleepiness.'),
              q('Hỏi thăm Nam ngủ đủ không, thay vì trách.', 'Ask if Nam is sleeping enough, not blame him.'),
              q('Phép lịch sự: che miệng; mệt quá thì xin cô rửa mặt.', 'Good manners: cover your mouth; if worn out, ask to wash your face.')
            ],
            model: q('Con nói: “Ngáp là phản xạ, chắc Nam không cố ý đâu.” Có khi Nam ngáp lây, có khi tối qua thức khuya. Con hỏi Nam ngủ được không. Con cũng nhắc Nam che miệng cho lịch sự, mệt quá thì xin cô ra rửa mặt. Nếu ngày nào cũng vậy thì nên kể với ba mẹ.', 'I say, “Yawning is a reflex, Nam surely did not mean it.” It may be caught, or Nam was up late. I ask how he is sleeping. I also suggest covering his mouth, and asking to wash his face if he is worn out. If it happens daily, his parents should know.'),
            explain: q('Tuổi của con cần ngủ chừng tám tới mười tiếng mỗi đêm.', 'At your age, about eight to ten hours of sleep a night are needed.')
          }
        ],
        mission: q('Rủ chừng sáu người. Kể cho ba người nghe thật kĩ về chuyện ngáp, kể cho ba người kia về chuyện cười. Đếm số lần ngáp trong năm phút. Đoán trước: nhóm nào nhiều hơn? Nhóm nhỏ vậy đủ để kết luận chưa?', 'Gather about six people. Tell three of them all about yawning and the other three about smiling. Count yawns for five minutes. Guess first: which group yawns more? Is so small a group enough to be sure?')
      },
      review: {
        cards: [
          { id: 'b11yw-r1', front: q('Ngáp do phần nào của não lo?', 'Which part of the brain runs yawning?'), back: q('Thân não.', 'The brainstem.') },
          { id: 'b11yw-r2', front: q('Ngáp có phải do thiếu oxygen?', 'Is yawning due to lack of oxygen?'), back: q('Không, thí nghiệm đã thử rồi.', 'No, experiments have tested that.') },
          { id: 'b11yw-r3', front: q('Mấy tuổi thì ngáp lây rõ?', 'When does caught yawning show clearly?'), back: q('Khoảng bốn, năm tuổi.', 'At about four or five.') },
          { id: 'b11yw-r4', front: q('Ngáp có thể giúp gì?', 'What might a yawn help with?'), back: q('Làm mát não hay giúp tỉnh táo; còn tranh luận.', 'Cooling the brain or perking up; still debated.') },
          { id: 'b11yw-r5', front: q('Lái xe mà ngáp hoài thì sao?', 'Yawning on and on at the wheel?'), back: q('Tấp vào chỗ an toàn, ngủ một chút.', 'Pull over somewhere safe and nap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
