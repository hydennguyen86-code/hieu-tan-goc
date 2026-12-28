/* Lesson: b10-enzyme-tech — Công nghệ enzyme (Chuyên đề Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-enzyme-tech/worker-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', EZ = '#c4b5fd';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function some(list, r, c) { return list.map(function (p) { return ball(p[0], p[1], r, c); }).join(''); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function jeans(x, c) { return '<path d="M' + (x - 22) + ',28 H' + (x + 22) + ' L' + (x + 26) + ',102 H' + (x + 6) + ' L' + x + ',56 L' + (x - 6) + ',102 H' + (x - 26) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + (x - 22) + ',38 H' + (x + 22), INK, 2); }
  function mic(x, y) { return rect(x - 13, y - 7, 26, 14, '#86efac', 7); }
  function ez(x, y, r) { return '<path d="M' + x + ',' + y + ' L' + (x + r) + ',' + (y - r * 0.7) + ' Q' + (x + r * 0.3) + ',' + (y - r * 1.5) + ' ' + (x - r * 0.7) + ',' + (y - r * 0.8) + ' Q' + (x - r * 1.4) + ',' + y + ' ' + (x - r * 0.7) + ',' + (y + r * 0.8) + ' Q' + (x + r * 0.3) + ',' + (y + r * 1.5) + ' ' + (x + r) + ',' + (y + r * 0.7) + ' Z" fill="' + EZ + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function tube(x) { return rect(x - 18, 26, 36, 66, '#e0f2fe', 6) + some([[x - 8, 42], [x + 8, 50], [x - 8, 62], [x + 8, 72], [x - 7, 82]], 5, EZ) + path('M' + x + ',93 V104', INK, 5); }
  function glass(x, c) { return '<path d="M' + (x - 20) + ',36 L' + (x - 15) + ',100 H' + (x + 15) + ' L' + (x + 20) + ',36 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function apple(x) { return ball(x, 70, 20, '#f87171') + path('M' + x + ',50 Q' + (x + 2) + ',40 ' + (x + 9) + ',36', '#92400e', 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(jeans(74, '#1d4ed8') + sep(112) + some([[132, 56], [150, 46], [144, 68], [162, 62], [136, 82], [156, 84]], 5, '#fff') + sep(180) + jeans(214, '#93c5fd') + sep(252) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhat = centred(mic(66, 50) + mic(66, 78) + sep(92) + arr(104, 128, 64, INK) + sep(140) + ez(168, 64, 18) + sep(200) + rect(218, 60, 52, 40, '#cbd5e1', 2) + '<path d="M218,60 V46 L234,60 V46 L250,60 V46 L270,60 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', 39);
  var figMake = centred(rect(48, 34, 46, 64, '#fef3c7', 8) + mic(71, 52) + mic(71, 72) + sep(110) + path('M126,40 H174 L156,68 V92 H144 V68 Z', INK, 4) + sep(188) + ez(216, 44, 11) + ez(240, 66, 11) + ez(214, 86, 11), 51);
  var figWhy = card(rect(63, 26, 14, 56, '#fff', 7) + ball(70, 88, 11, '#fb923c') + path('M70,84 V60', '#fb923c', 6) + sep(98) + ez(126, 64, 18) + ball(158, 64, 9, '#fde68a') + sep(182) + tick(214, 62), 126);

  /* learning part 2 */
  var figLoose = centred(glass(74, '#fff') + ez(68, 58, 8) + ez(78, 82, 8) + sep(108) + arr(120, 146, 64, INK) + sep(158) + cross(188, 64, 14), 71);
  var figFix = centred(ez(66, 64, 14) + sep(92) + ball(144, 64, 26, '#fef9c3') + ez(134, 56, 8) + ez(154, 58, 8) + ez(142, 78, 8), 89);
  var figColumn = card(path('M50,30 H68 V44 M61,37 L68,46 L75,37', INK, 4) + sep(92) + tube(124) + sep(156) + glass(190, '#fef9c3') + sep(224) + tick(256, 62), 126);

  /* where you meet it */
  var figStrip = centred('<path d="M66,36 Q84,62 77,78 Q66,90 55,78 Q48,62 66,36 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + sep(98) + rect(114, 52, 74, 24, '#fff', 3) + rect(120, 57, 18, 14, EZ, 2), 79);
  var figDust = card(some([[54, 40], [74, 52], [56, 68], [76, 82], [52, 92]], 4, EZ) + sep(94) + ball(132, 60, 24, '#fcd9b6') + '<path d="M112,62 H152 Q150,86 132,86 Q114,86 112,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(124, 52, 2, INK) + ball(140, 52, 2, INK) + sep(172) + tick(204, 62), 126);

  /* questions */
  var figC1 = card(apple(70) + sep(102) + glass(134, '#d6a35c') + sep(166) + glass(198, '#fde68a') + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tube(70) + sep(100) + arr(112, 136, 48, BL) + arr(124, 148, 64, BL) + arr(112, 136, 80, BL) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ez(72, 64, 20) + sep(110) + '<path d="M128,68 H180 Q176,94 154,94 Q132,94 128,68 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M134,64 Q154,44 174,64', INK, 4) + sep(198) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(some([[56, 50], [74, 50], [56, 68], [74, 68], [65, 86]], 7, '#fef9c3') + sep(98) + ball(146, 64, 32, '#fef9c3') + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M46,72 H106 Q102,100 76,100 Q50,100 46,72 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + path('M62,62 Q56,54 62,46 Q68,38 62,30 M88,62 Q82,54 88,46 Q94,38 88,30', RD, 4) + sep(124) + mic(152, 64) + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(tube(68) + sep(98) + ball(132, 64, 20, '#fde047') + path('M124,64 H140', INK, 4) + sep(166) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ez(70, 64, 18) + sep(106) + '<circle cx="142" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M142,51 V64 H151', INK, 4) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(50, 50, 38, 50, '#93c5fd', 5) + rect(58, 32, 7, 22, '#fff', 1) + rect(72, 28, 7, 26, '#fff', 1) + sep(106) + rect(124, 70, 58, 30, '#94a3b8', 3) + path('M140,60 Q134,52 140,44 Q146,36 140,28 M164,60 Q158,52 164,44 Q170,36 164,28', RD, 4) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M46,58 H110 V86 Q110,100 96,100 H60 Q46,100 46,86 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M84,56 L104,28 Q112,22 116,32 Q118,46 110,58', INK, 4) + sep(134) + some([[156, 48], [182, 48], [208, 48]], 9, '#fcd9b6') + path('M156,59 V94 M182,59 V94 M208,59 V94', INK, 5) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M50,50 L58,30 H94 L102,50 V102 H50 Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M50,50 H102', INK, 3) + sep(120) + '<path d="M150,46 Q176,42 178,58 Q178,68 146,72 Q142,56 150,46 Z M144,78 H176 Q172,92 146,90 Z" fill="#fb7185" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(198) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(mic(64, 64) + arr(84, 106, 64, INK) + ez(130, 64, 15) + sep(158) + tube(190) + sep(222) + tick(254, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-enzyme-tech',
    version: 1,
    minutes: 45,
    summary: q('Công nghệ enzyme nuôi vi sinh vật để lấy enzyme, rồi dùng chúng làm việc. Gắn enzyme vào hạt thì dùng lại được nhiều lần.', 'Enzyme technology grows microbes for their enzymes and puts them to work. Fixed on beads, they can be used many times.'),
    terms: [q('công nghệ enzyme', 'enzyme technology'), q('enzyme cố định', 'immobilised enzyme'), q('tinh sạch', 'purification'), q('cellulase', 'cellulase')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Chuyên đề Sinh học 10, Bài 5: Khái quát về công nghệ enzyme', 'Grade 10 special topic: enzyme technology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YClnAa18YrM' },
      { kind: 'video', lang: 'en', source: 'Ms Beh @behlogy', verified: '2026-12-27', title: q('Enzyme cố định (tiếng Anh)', 'Immobilised enzymes'), url: 'https://www.youtube.com/watch?v=6IbFXptKAlQ' }
    ],
    steps: {
      hook: {
        scenario: q('Quần jean mới mua mà đã bạc màu, mềm như mặc vài năm. Ngày trước thợ giặt chung với đá bọt. Nay nhiều xưởng chỉ cho vào máy chút bột.', 'New jeans come faded and soft, as if worn for years. Once they were tumbled with pumice stones. Now many laundries just add a little powder.'),
        prompt: q('Chút bột ấy làm gì?', 'What does that powder do?'),
        figure: { svg: figHook, alt: q('Quần xanh đậm, chút bột, quần bạc màu.', 'Dark jeans, a little powder, faded jeans.') },
        options: [
          { text: q('Phủ một lớp màu trắng lên vải', 'It coats the cloth in white') },
          { text: q('Cắt bớt sợi li ti ở mặt vải', 'It trims tiny surface fibres') },
          { text: q('Làm vải co lại cho dày thêm', 'It shrinks the cloth thicker') }
        ],
        answer: 2,
        reveal: q('Bột là cellulase, enzyme cắt cellulose. Vải bông chính là cellulose. Nó cắt những sợi li ti ở mặt vải, màu chàm bám trên đó bong theo khi quần cọ vào nhau. Mặt vải nhạt màu, mềm đi. Đỡ phải nhặt sỏi khỏi túi quần, máy cũng đỡ mòn. Ngâm lâu quá thì vải yếu.', 'The powder is cellulase, an enzyme that cuts cellulose, and cotton is cellulose. It trims tiny fibres on the surface, and the indigo on them rubs off as the jeans tumble. The cloth turns paler and softer. No stones to pick from pockets, less wear on machines. Left too long, the cloth weakens.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-enzyme-tech/worker-lab',
        tasks: [
          { id: 'b10et-t1', auto: true, text: q('Mở Gọi thợ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which worker to call. Get 4 cases right on the first guess.') },
          { id: 'b10et-t2', auto: true, text: q('Mở Còn dùng được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Still usable?. Get 4 cases right on the first guess.') },
          { id: 'b10et-t3', auto: false, text: q('Ở nhà, lật nhãn gói bột giặt và nước rửa chén, tìm chữ enzyme. Làm xong thì đánh dấu.', 'At home read the labels on washing powder and dish soap. Look for the word enzyme. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mượn thợ của sự sống', 'Borrowing life’s workers'), items: [
              { svg: figWhat, alt: q('Vi sinh vật, enzyme, nhà máy.', 'Microbes, an enzyme, a factory.'), text: q('**Công nghệ enzyme**: lấy enzyme từ **vi sinh vật**, cây, con vật rồi dùng trong **sản xuất**.', '**Enzyme technology**: take enzymes from **microbes**, plants or animals and use them in **industry**.') },
              { svg: figMake, alt: q('Bồn nuôi, phễu lọc, enzyme.', 'A tank, a filter funnel, enzymes.'), text: q('**Nuôi** vi sinh vật cho đông, **lọc** bỏ tế bào, rồi **làm sạch** lấy enzyme.', '**Grow** masses of microbes, **filter** off the cells, then **purify** the enzyme.') },
              { svg: figWhy, alt: q('Nhiệt độ vừa phải, enzyme khớp một thứ.', 'Mild warmth, an enzyme fitting one thing.'), text: q('Thợ này chạy ở **nhiệt độ vừa phải**, **chỉ đụng đúng thứ cần**, nên đỡ tốn chất đốt và hoá chất.', 'These workers run in **mild warmth** and **touch just their target**, saving fuel and harsh chemicals.') }
          ] },
          { type: 'check', question: mc('b10et-c1', 'explain',
            q('Ép táo ra nước đục và nhớt. Thêm chút enzyme pectinase, đợi một lúc: nước trong hẳn, lại ra được nhiều hơn. Vì sao?', 'Pressed apple juice is cloudy and slimy. Add a little pectinase and wait: it turns clear and more comes out. Why?'),
            [
              [q('Enzyme nhuộm cho nước táo sáng màu hơn', 'The enzyme dyes the whole juice a lighter colour'), q('Một chút xíu mà nhuộm được cả thùng sao?', 'Could so little dye a whole vat?')],
              [q('Nó cắt pectin, thứ keo dính các tế bào táo', 'It cuts pectin, the glue that holds apple cells'), q('Hết keo thì nước chảy ra, cặn lắng xuống.', 'Without the glue, juice flows and bits settle.'), true],
              [q('Nó biến thịt táo thành nước tinh khiết', 'It turns apple flesh into pure water'), q('Nước táo vẫn ngọt thì đường ở đâu ra?', 'The juice is still sweet: from where?')],
              [q('Nó hút hết đường nên nước loãng ra', 'It soaks up all the sugar and thins it'), q('Uống thử có thấy hết ngọt không?', 'Does it taste less sweet?')]
            ],
            q('Pectin cũng chính là chất làm mứt đông lại. Nấu mứt thì cần nó, ép nước thì muốn bỏ nó.', 'Pectin is the very stuff that sets jam. Jam makers want it, juice makers do not.'),
            { svg: figC1, alt: q('Quả táo, ly nước đục, ly nước trong.', 'An apple, a cloudy glass, a clear glass.') }) },
          { type: 'chain', title: q('Giữ thợ lại', 'Keeping the workers'), items: [
              { svg: figLoose, alt: q('Enzyme tan trong ly rồi mất.', 'Enzyme loose in a glass, then lost.'), text: q('**Enzyme tan** trộn lẫn vào sản phẩm. Muốn **tách ra** rất khó, đành dùng **một lần**.', '**Loose enzyme** mixes into the product. It is hard to **get back**, so it is used **once**.') },
              { svg: figFix, alt: q('Enzyme nằm trong một hạt gel.', 'Enzymes inside a gel bead.'), text: q('**Enzyme cố định**: gắn lên hoặc nhốt vào **hạt gel**. Chất nhỏ chui qua được, enzyme thì không.', '**Immobilised enzyme**: stuck on or shut inside **gel beads**. Small molecules pass, the enzyme cannot.') },
              { svg: figColumn, alt: q('Rót vào cột hạt, ra ly thành phẩm.', 'Pour into the column, out comes the product.'), text: q('Rót nguyên liệu **chảy qua cột hạt**. Sản phẩm **đi ra**, enzyme **ở lại** chờ mẻ sau.', 'Pour raw material **through the beads**. The product **leaves**, the enzyme **stays** for the next batch.') }
          ] },
          { type: 'check', question: mc('b10et-c2', 'predict',
            q('Sữa chảy chậm qua cột hạt thì ra hết lactose. Nhà máy muốn nhanh, cho sữa chảy gấp mười lần. Sữa ra sẽ thế nào?', 'Milk trickling through the beads comes out free of lactose. The plant wants speed and runs it ten times faster. What comes out?'),
            [
              [q('Vẫn hết lactose, vì enzyme không bị mất đi', 'Still lactose-free, as no enzyme is lost'), q('Thợ còn đủ, nhưng có đủ giờ không?', 'The workers are there, but is there time?')],
              [q('Thành sữa chua, vì chạy nhanh quá', 'It turns to yoghurt from the rush'), q('Sữa chua cần con gì làm ra?', 'What living things make yoghurt?')],
              [q('Còn sót lactose, vì chưa kịp cắt hết', 'Some lactose is left: too little time to cut'), q('Mỗi enzyme chỉ cắt được chừng đó mỗi giây.', 'Each enzyme cuts just so many a second.'), true],
              [q('Đặc quánh lại, vì hạt gel tan vào sữa', 'It goes thick, as the beads melt into it'), q('Hạt có tan trong sữa đâu, nó ở lại cột mà?', 'Do the beads not stay in the column?')]
            ],
            q('Muốn nhanh mà vẫn sạch thì làm cột dài hơn, hoặc đặt nhiều cột cạnh nhau. Kĩ sư phải cân giữa tốc độ và độ sạch.', 'For speed and purity, make the column longer or set several side by side. Engineers balance the two.'),
            { svg: figC2, alt: q('Cột hạt và các mũi tên chảy nhanh.', 'A bead column and fast arrows.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figStrip, alt: q('Giọt máu và que thử.', 'A drop of blood and a test strip.'), text: q('**Que thử đường huyết**: enzyme trên que **chỉ nhận glucose** giữa hàng trăm chất trong máu.', '**Blood sugar strip**: its enzyme **picks out glucose** among hundreds of things in blood.') },
              { svg: figDust, alt: q('Bụi enzyme và người đeo khẩu trang.', 'Enzyme dust and a masked face.'), text: q('Hít **bụi enzyme** lâu ngày dễ bị **hen**. Vì vậy thợ đeo **khẩu trang**, bột được làm thành **hạt**.', 'Breathing **enzyme dust** can bring on **asthma**. So workers wear **masks** and powder is made into **grains**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trò chơi coi enzyme cố định dùng mãi được. Thật ra nó yếu dần, sau vài tuần hay vài tháng phải thay.', 'The game lets fixed enzymes last forever. Really they weaken and need replacing after weeks or months.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vi sinh vật cho enzyme, hạt giữ enzyme lại.', 'Microbes give enzymes, beads keep them.') },
        keyPoints: [
          { svg: figMake, alt: q('Nuôi, lọc, làm sạch.', 'Grow, filter, purify.'), text: q('Vi sinh vật là xưởng làm enzyme.', 'Microbes are the enzyme workshop.') },
          { svg: figWhy, alt: q('Mỗi enzyme đụng đúng một thứ.', 'Each enzyme has one target.'), text: q('Chạy ở nhiệt độ vừa phải.', 'It runs in mild warmth.') },
          { svg: figFix, alt: q('Gắn vào hạt thì dùng lại được.', 'On beads it can be reused.'), text: q('Sản phẩm cũng sạch hơn.', 'The product is cleaner too.') }
        ],
        links: [
          { lesson: 'b10-enzyme', note: q('Khe riêng, sợ nóng, làm xong lại làm tiếp: cả ba điều ấy quyết định cách nhà máy dùng enzyme.', 'Its own slot, fear of heat, ready to work again: all three shape how factories use enzymes.') },
          { lesson: 'b10-microbes', note: q('Vi sinh vật sinh sôi nhanh, nên nuôi chúng để lấy enzyme rẻ hơn lấy từ cây hay con vật.', 'Microbes multiply fast, so growing them for enzymes is cheaper than using plants or animals.') }
        ]
      },
      practice: {
        questions: [
          mc('b10et-p1', 'find-error',
            q('Một bạn viết: “Enzyme là vật sống, nên nhà máy phải cho nó ăn mỗi ngày.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Enzymes are living things, so the factory must feed them daily.” Where is the slip?'),
            [
              [q('Enzyme sống nhưng chỉ ăn mỗi tuần một lần', 'Enzymes are alive but eat just once a week'), q('Enzyme có miệng, có tế bào không?', 'Has an enzyme a mouth, or cells?')],
              [q('Enzyme chỉ có trong cơ thể người', 'Enzymes exist in people alone'), q('Trong quả dứa có enzyme không?', 'Is there an enzyme in a pineapple?')],
              [q('Enzyme là một loại vi khuẩn rất nhỏ', 'Enzymes are a tiny sort of germ'), q('Vi khuẩn làm ra enzyme, vậy nó có phải enzyme?', 'Germs make enzymes; does that make them one?')],
              [q('Enzyme là phân tử, không phải sinh vật', 'Enzymes are molecules, not creatures'), q('Phần lớn là protein, do vật sống làm ra.', 'Mostly proteins, made by living things.'), true]
            ],
            q('Vi sinh vật trong bồn nuôi thì phải cho ăn thật. Còn enzyme đã lọc ra thì cất trong hũ như một loại bột.', 'The microbes in the tank do need feeding. The purified enzyme just sits in a jar like any powder.'),
            { svg: figP1, alt: q('Enzyme và bát cơm.', 'An enzyme and a bowl of rice.') }),
          mc('b10et-p2', 'what-if',
            q('Nếu làm hạt gel to gấp mười lần mà tổng lượng enzyme vẫn như cũ thì cột chạy ra sao?', 'What if the gel beads were ten times wider, with the same total enzyme?'),
            [
              [q('Nhanh hơn, vì hạt to thì khoẻ hơn hạt nhỏ', 'Faster, as big beads are stronger than small ones'), q('Hạt có tự chạy đâu mà khoẻ với yếu?', 'Do beads move, so that strength matters?')],
              [q('Y như cũ, vì enzyme không thêm không bớt', 'The same, as the enzyme is unchanged'), q('Sữa có chui vào tới giữa hạt to được không?', 'Can milk reach the middle of a big bead?')],
              [q('Chậm đi, vì sữa khó vào tới giữa hạt', 'Slower, as milk hardly gets to the middle'), q('Enzyme nằm sâu bên trong gần như ngồi chơi.', 'The enzyme deep inside sits almost idle.'), true],
              [q('Dừng hẳn, vì enzyme chỉ sống trong hạt nhỏ', 'It stops, as enzymes live in small beads'), q('Enzyme có sống đâu mà chọn chỗ ở?', 'Is an enzyme alive, to pick a home?')]
            ],
            q('Hạt nhỏ thì nhiều mặt ngoài. Nhưng nhỏ quá thì bít lại, sữa không chảy qua nổi. Vì vậy hạt thường cỡ vài mm.', 'Small beads have more surface. Too small and they clog and nothing flows. So beads are often a few mm wide.'),
            { svg: figP2, alt: q('Nhiều hạt nhỏ và một hạt to.', 'Many small beads and one big one.') }),
          mc('b10et-p3', 'explain',
            q('Nhà máy làm đường từ tinh bột phải nấu bột thật nóng. Họ dùng enzyme của vi khuẩn chịu nhiệt. Vì sao?', 'A plant making sugar from starch must cook it very hot. It uses an enzyme from heat-loving bacteria. Why?'),
            [
              [q('Vì vi khuẩn ấy ăn hết phần tinh bột còn thừa lại', 'Because those bacteria eat up whatever starch is left'), q('Người ta cho vi khuẩn vào hay cho enzyme vào?', 'Do they add bacteria, or an enzyme?')],
              [q('Vì enzyme của chúng giữ được dáng khi rất nóng', 'Because their enzyme keeps its shape in great heat'), q('Enzyme thường gặp nóng vậy là méo ngay.', 'An ordinary enzyme would warp at once.'), true],
              [q('Vì nước ở suối nóng làm cho đường ngọt hơn hẳn', 'Because hot spring water makes sugar taste far sweeter'), q('Họ lấy nước suối hay lấy enzyme?', 'Do they take the water or the enzyme?')],
              [q('Vì vi khuẩn ở suối nóng thì sạch, không gây bệnh cho ai', 'Because bacteria from hot springs are clean and never harm anyone'), q('Sạch hay bẩn có liên quan gì tới nấu nóng?', 'What has clean to do with cooking hot?')]
            ],
            q('Máy PCR đọc DNA cũng dùng enzyme của một loài vi khuẩn suối nước nóng, vì mỗi vòng phải đun gần sôi.', 'PCR machines that copy DNA also use an enzyme from a hot spring bacterium, as each cycle nearly boils.'),
            { svg: figP3, alt: q('Suối nước nóng và một con vi khuẩn.', 'A hot spring and a bacterium.') }),
          {
            id: 'b10et-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cột enzyme giá 1800 nghìn đồng, chạy được 150 mẻ sữa rồi mới phải thay. Mỗi mẻ tốn mấy nghìn đồng tiền enzyme?', 'An enzyme column costs 1800 thousand dong and runs 150 batches before it is replaced. How many thousand dong per batch?'),
            figure: { svg: figP4, alt: q('Cột hạt và đồng tiền.', 'A bead column and a coin.') },
            answer: 12, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 270000, feedback: q('Con nhân rồi. Một mẻ mà đắt hơn cả cột sao?', 'You multiplied. Can one batch cost more than the column?') },
              { value: 1650, feedback: q('Con trừ rồi. 150 mẻ chia nhau một cột thì làm phép gì?', 'You subtracted. If 150 batches share one column, what do you do?') }
            ],
            wrongFeedback: q('150 mẻ chia nhau giá của một cột.', '150 batches share the price of one column.'),
            hint: q('1800 : 150.', '1800 : 150.'),
            explain: q('1800 : 150 = 12 (nghìn đồng). Nếu pha thẳng vào sữa rồi mất luôn thì mẻ nào cũng phải mua enzyme mới.', '1800 : 150 = 12 (thousand dong). Stirred in and lost, each batch would need new enzyme.')
          },
          {
            id: 'b10et-p5', type: 'order', kind: 'predict',
            prompt: q('Người ta làm ra một hũ bột enzyme qua các bước nào?', 'What are the steps in making a jar of enzyme powder?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tìm chủng nấm mốc làm giỏi', 'Find a mould that makes it well') },
              { text: q('Nuôi cho thật đông trong bồn', 'Grow masses of it in a tank') },
              { text: q('Lọc bỏ tế bào, giữ phần dịch', 'Filter off cells, keep the liquid') },
              { text: q('Làm sạch rồi sấy thành bột', 'Purify and dry to a powder') }
            ],
            wrongFeedback: q('Muốn lọc thì phải có gì trước?', 'What must you have before you filter?'),
            hint: q('Tìm, nuôi, lọc, sấy.', 'Find, grow, filter, dry.'),
            explain: q('Nhiều loài đẩy enzyme ra ngoài tế bào, nên chỉ cần giữ phần dịch.', 'Many species push the enzyme out of their cells, so it is enough to keep the liquid.')
          },
          mc('b10et-p6', 'compute',
            q('Một phân tử enzyme cắt được 500 phân tử lactose mỗi giây. Một phút nó cắt được bao nhiêu?', 'One enzyme molecule cuts 500 lactose molecules a second. How many in one minute?'),
            [
              [q('30 nghìn', '30 thousand'), q('500 × 60 = 30 nghìn.', '500 × 60 = 30 thousand.'), true],
              [q('3 nghìn', '3 thousand'), q('Con đếm lại số 0 giúp nhé?', 'Will you count the zeros again?')],
              [q('50 nghìn', '50 thousand'), q('Một phút có mấy giây?', 'How many seconds are in a minute?')],
              [q('560', '560'), q('Mỗi giây đều cắt 500, vậy cộng hay nhân?', 'It cuts 500 each second: add or multiply?')]
            ],
            q('Vì cắt xong lại cắt tiếp nên chỉ cần rất ít enzyme. Đó là lí do người ta tiếc, muốn giữ nó lại.', 'It cuts again and again, so very little is needed. That is why people hate to waste it and want it back.'),
            { svg: figP6, alt: q('Enzyme và đồng hồ.', 'An enzyme and a clock.') })
        ]
      },
      apply: {
        intro: q('Hộp que thử của ông, cái vá ở quán chè, và ly sữa của bà.', 'Grandpa’s test strips, the ladle at the dessert stall, and Grandma’s milk.'),
        questions: [
          mc('b10et-a1', 'real-world',
            q('Hộp que thử đường huyết của ông mở nắp, để cạnh bếp cả tuần. Hôm nay ông đo, số cao vọt dù ông vẫn khoẻ. Làm gì?', 'Grandpa’s blood sugar strips sat open by the stove all week. Today the number leaps up though he feels fine. What now?'),
            [
              [q('Lấy hộp mới còn hạn đo lại; số vẫn lạ thì gọi bác sĩ', 'Test again with a fresh, in-date box; if still odd, ring the doctor'), q('Enzyme trên que sợ nóng và ẩm nên số có thể sai.', 'Heat and damp spoil the enzyme, so it may be wrong.'), true],
              [q('Ông uống gấp đôi thuốc ngay cho đường xuống nhanh', 'Have him take double his medicine at once to bring the sugar down'), q('Lỡ số đo sai thì đường của ông tụt tới đâu?', 'If the number is wrong, how low would he drop?')],
              [q('Đem que ra phơi nắng cho khô rồi đo lại bằng que ấy', 'Dry the strips in the sun and test again with one of them'), q('Nắng nóng làm enzyme tốt lên hay hỏng thêm?', 'Does hot sun mend an enzyme or spoil it more?')],
              [q('Kệ, máy đo nào cũng sai, từ nay ông khỏi cần đo', 'Forget it: all meters are wrong, so he can stop testing'), q('Không đo thì biết lúc nào nguy hiểm?', 'Without testing, how would he know of danger?')]
            ],
            q('Lấy que xong đậy nắp liền, để chỗ khô mát. Không tự đổi liều thuốc. Nếu ông lơ mơ, vã mồ hôi, run tay thì gọi 115.', 'Close the lid right after taking a strip and keep it cool and dry. Never change doses yourself. If he is drowsy, sweating or shaking, ring 115.'),
            { svg: figA1, alt: q('Hộp que mở nắp và bếp nóng.', 'An open box of strips and a hot stove.') }),
          mc('b10et-a2', 'connect',
            q('Quán chè buộc cái vá vào quai nồi. Khách này múc xong tới khách khác, vá vẫn ở đó. Giống ý nào?', 'A dessert stall ties its ladle to the pot. One customer after another serves themselves and the ladle stays. Which idea is that like?'),
            [
              [q('Đúng thợ, đúng việc', 'Right worker, right job'), q('Chuyện này nói về chọn vá hay giữ vá?', 'Is this about choosing a ladle or keeping it?')],
              [q('Nuôi thật đông rồi lọc', 'Grow masses, then filter'), q('Có ai nuôi hay lọc gì không?', 'Is anyone growing or filtering?')],
              [q('Nóng quá thì méo khe', 'Too hot warps the slot'), q('Cái vá có bị nóng chảy không?', 'Did the ladle melt?')],
              [q('Thợ ở lại, hàng đi qua', 'Worker stays, goods pass'), q('Enzyme gắn trên hạt cũng vậy.', 'Enzyme on beads does the same.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cái vá chỉ múc, còn enzyme thì làm thay đổi chính món đi qua nó.', 'The picture breaks at one point: a ladle just moves food, while an enzyme changes whatever passes.'),
            { svg: figA2, alt: q('Nồi chè có vá buộc dây và ba người.', 'A pot with a tied ladle and three people.') }),
          {
            id: 'b10et-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nếm sữa không lactose rồi nói: “Ngọt hơn sữa thường, chắc họ bỏ thêm đường.” Con giải thích sao?', 'Grandma tastes lactose-free milk: “Sweeter than plain milk. They must have added sugar.” How do you explain?'),
            figure: { svg: figA3, alt: q('Hộp sữa và cái miệng.', 'A milk carton and a mouth.') },
            points: [
              q('Enzyme cắt lactose thành hai đường nhỏ.', 'The enzyme cuts lactose into two small sugars.'),
              q('Hai đường ấy nếm ngọt hơn.', 'Those two taste sweeter.'),
              q('Đọc nhãn để biết có thêm đường không.', 'Read the label to see if sugar was added.')
            ],
            model: q('Con nói bà ơi, người ta cho enzyme vào cắt đường lactose ra thành hai loại đường nhỏ. Hai loại này lưỡi mình thấy ngọt hơn, chứ tổng lượng đường vẫn vậy. Bà lật hộp xem hàng “đường bổ sung” là biết. Ai hay đau bụng khi uống sữa thì hợp loại này.', 'I would say an enzyme cut the lactose into two small sugars. Our tongue finds those sweeter, but the total sugar is the same. Turn the box over and look for “added sugar”. It suits people whose tummy hurts after milk.'),
            explain: q('Người bị tiểu đường vẫn phải tính lượng đường này. Còn dị ứng đạm sữa thì sữa không lactose vẫn không uống được.', 'People with diabetes must still count this sugar. And someone allergic to milk protein cannot drink it either.')
          }
        ],
        mission: q('Lấy hai miếng trứng luộc nhỏ. Một miếng ngâm nước pha bột giặt có enzyme, một miếng ngâm nước lã. Hai ngày sau so lại, rồi bỏ đi và rửa tay.', 'Take two bits of boiled egg. Soak one in enzyme washing powder solution, one in plain water. Compare after two days, bin both and wash your hands.')
      },
      review: {
        cards: [
          { id: 'b10et-r1', front: q('Công nghệ enzyme là gì?', 'What is enzyme technology?'), back: q('Tạo ra enzyme rồi dùng chúng trong sản xuất, đời sống.', 'Making enzymes and using them in industry and daily life.') },
          { id: 'b10et-r2', front: q('Enzyme công nghiệp lấy chủ yếu từ đâu?', 'Where do most industrial enzymes come from?'), back: q('Từ vi sinh vật nuôi trong bồn.', 'From microbes grown in tanks.') },
          { id: 'b10et-r3', front: q('Enzyme cố định là gì?', 'What is an immobilised enzyme?'), back: q('Enzyme được gắn hoặc nhốt vào hạt để dùng lại.', 'One fixed on or in beads so it can be reused.') },
          { id: 'b10et-r4', front: q('Vì sao quần jean dùng cellulase?', 'Why is cellulase used on jeans?'), back: q('Vải bông là cellulose, nó cắt sợi li ti ở mặt vải.', 'Cotton is cellulose; it trims tiny surface fibres.') },
          { id: 'b10et-r5', front: q('Enzyme có phải vật sống không?', 'Is an enzyme alive?'), back: q('Không. Nó là phân tử, phần lớn là protein.', 'No. It is a molecule, mostly a protein.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
