/* Lesson: b12-fingerprint — Giám định DNA: đoạn lặp STR, PCR, DNA ti thể (Sinh học 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-fingerprint/repeat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', LB = '#bfdbfe', YE = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function face(x, y, r, c) { return ball(x, y, r, c || '#fcd9b6') + '<circle cx="' + (x - r / 3) + '" cy="' + (y - 1) + '" r="1.8" fill="' + INK + '"/><circle cx="' + (x + r / 3) + '" cy="' + (y - 1) + '" r="1.8" fill="' + INK + '"/>'; }
  function lane(x, ys, c) { return rect(x, 36, 28, 58, '#fff', 3) + ys.map(function (y) { return rect(x + 5, y, 18, 4, c || BL, 1, c || BL, 1); }).join(''); }
  function rep(x, y, n, c) { var s = '', i; for (i = 0; i < n; i++) s += rect(x + i * 14, y, 12, 14, c, 2, INK, 2); return s; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(face(76, 62, 17) + face(118, 62, 17) + sep(152) + big(276, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRepeat = centred(path('M56,52 H64 M122,52 H134 M56,80 H64 M150,80 H160', INK, 4) + rep(66, 45, 4, '#86efac') + rep(66, 73, 6, '#86efac'), 92);
  var figTwo = centred(face(72, 46, 12) + face(124, 46, 12) + face(98, 80, 12, YE) + path('M80,58 L88,68 M116,58 L108,68', INK, 3), 102);
  var figMany = centred(path('M58,46 H140 M58,64 H140 M58,82 H140', GY, 4) + [66, 84, 102, 120].map(function (x) { return rect(x, 41, 8, 10, GN, 1, INK, 2) + rect(x + 5, 59, 8, 10, GN, 1, INK, 2) + rect(x, 77, 8, 10, GN, 1, INK, 2); }).join(''), 101);

  /* learning part 2 */
  var figPcr = centred(rect(58, 58, 18, 12, '#86efac') + path('M84,64 H100 M93,57 L101,64 L93,71', INK, 3) + rect(110, 40, 18, 12, '#86efac') + rect(132, 40, 18, 12, '#86efac') + rect(110, 58, 18, 12, '#86efac') + rect(132, 58, 18, 12, '#86efac') + rect(110, 76, 18, 12, '#86efac') + rect(132, 76, 18, 12, '#86efac'), 96);
  var figRun = centred(lane(62, [44, 74]) + path('M104,42 V86 M97,78 L104,88 L111,78', INK, 3), 114);
  var figCompare = centred(lane(60, [44, 74]) + lane(100, [44, 74]) + lane(140, [52, 82], RD), 86);

  /* learning part 3 */
  var figMt = centred('<ellipse cx="90" cy="66" rx="32" ry="20" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + path('M68,66 Q74,52 80,66 Q86,80 92,66 Q98,52 104,66 Q108,76 112,66', OR, 3), 110);
  var figLimit = centred(path('M66,40 L72,92 H100 L106,40 Z', INK, 4) + '<circle cx="78" cy="56" r="3" fill="' + RD + '"/><circle cx="90" cy="64" r="3" fill="' + RD + '"/><circle cx="84" cy="76" r="3" fill="' + RD + '"/>', 114);

  /* questions */
  var figC1 = card(lane(76, [48, 78]) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figC2 = card(face(84, 60, 20) + rect(70, 62, 28, 16, '#bae6fd', 4) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP1 = card(path('M66,40 L72,92 H100 L106,40 Z', INK, 4) + '<circle cx="78" cy="56" r="3" fill="' + RD + '"/><circle cx="90" cy="64" r="3" fill="' + RD + '"/>' + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP2 = card(face(76, 62, 17) + face(118, 62, 17) + path('M66,46 Q76,34 86,46 M108,46 Q118,34 128,46', INK, 5) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP3 = card(path('M66,82 L108,48', '#d6d3d1', 9) + ball(64, 78, 6, '#d6d3d1') + ball(70, 88, 6, '#d6d3d1') + ball(104, 44, 6, '#d6d3d1') + ball(112, 52, 6, '#d6d3d1') + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP4 = card(rep(60, 57, 3, '#86efac') + rep(114, 57, 3, '#fde68a') + rep(168, 57, 3, '#bfdbfe') + sep(224) + big(312, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M72,40 V76 Q82,96 92,76 V40 M66,40 H98', INK, 4) + rect(75, 64, 14, 10, '#86efac', 1, GN, 1) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 46, 56, 38, '#fff', 3) + path('M60,48 L88,68 L116,48', INK, 3) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(rect(70, 36, 32, 58, '#fff', 6) + [[79, 50], [93, 50], [79, 64], [93, 64], [79, 78], [93, 78]].map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="4" fill="' + BL + '"/>'; }).join('') + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figA3 = card(face(84, 62, 20) + path('M76,74 Q84,68 92,74', INK, 3) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(lane(60, [44, 74]) + lane(100, [44, 74]) + lane(140, [52, 82], RD), 86);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-fingerprint',
    version: 1,
    minutes: 45,
    summary: q('Người ta đếm số lần lặp ở chừng 20 chỗ trên DNA. Trùng hết thì gần như chắc cùng một người, nhưng chưa nói được ai làm gì.', 'Labs count repeats at about 20 places. If all agree it is almost surely one person, but that does not say who did what.'),
    terms: [q('đoạn lặp STR', 'STR'), q('giám định DNA', 'DNA profiling'), q('PCR', 'PCR'), q('DNA ti thể', 'mitochondrial DNA')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thông tin Chính phủ', verified: '2026-12-27', title: q('Hướng dẫn về giám định ADN xác định danh tính liệt sĩ', 'DNA testing to identify fallen soldiers (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9kw1nYRWcB8' },
      { kind: 'video', lang: 'en', source: 'Bozeman Science', verified: '2026-12-27', title: q('Dấu vân tay DNA (tiếng Anh)', 'DNA fingerprinting'), url: 'https://www.youtube.com/watch?v=DbR9xMXuK7c' }
    ],
    steps: {
      hook: {
        scenario: q('Đêm mưa, bệnh viện mất điện, hai em bé vừa sinh nằm cạnh nhau mà vòng tay bị tuột. Quệt chút nước bọt, hôm sau biết chắc bé nào con ai.', 'A rainy night, a power cut, two newborns side by side with their wristbands off. A little saliva, and next day it is certain whose baby is whose.'),
        prompt: q('Người ta đã xem gì trong DNA?', 'What did they look at in the DNA?'),
        figure: { svg: figHook, alt: q('Hai em bé.', 'Two babies.') },
        options: [
          { text: q('Đọc hết ba tỉ chữ', 'They read all three billion letters') },
          { text: q('Tìm gene khuôn mặt', 'They found the genes for faces') },
          { text: q('Đếm số lần lặp ở vài chục chỗ', 'They counted repeats at a few dozen places') }
        ],
        answer: 2,
        reveal: q('Người ta không đọc hết DNA. Có những chỗ mà một cụm chữ ngắn lặp lại, người lặp ít, người lặp nhiều. Mỗi bé nhận một số từ mẹ, một số từ cha. Bé nào có cặp số khớp với cha mẹ nào ở tất cả các chỗ thì là con của họ.', 'They did not read it all. At certain places a short run of letters repeats, few times in some people, many in others. Each baby gets one number from its mother and one from its father. The baby whose pairs fit a couple at each place is theirs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-fingerprint/repeat-lab',
        tasks: [
          { id: 'b12fp-t1', auto: true, text: q('Mở Tìm cha. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Finding the father. Get 4 cases right on the first guess.') },
          { id: 'b12fp-t2', auto: true, text: q('Mở Dùng DNA nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which DNA to use. Get 4 cases right on the first guess.') },
          { id: 'b12fp-t3', auto: false, text: q('Hỏi ông bà tên mẹ của bà ngoại, rồi vẽ dòng mẹ đi xa nhất có thể. Kể rồi đánh dấu.', 'Ask for the name of your mother’s mother’s mother and draw the maternal line as far back as you can. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đếm chỗ lặp', 'Counting repeats'), items: [
              { svg: figRepeat, alt: q('Một dòng lặp ít, một dòng lặp nhiều.', 'One line with few repeats, one with many.'), text: q('DNA hai người giống nhau **hơn 99%**. Người ta nhìn vào **đoạn lặp STR**: cụm vài chữ **lặp lại**, mỗi người một khác.', 'Any two people share **over 99%** of DNA. Labs look at **STRs**: a few letters **repeated**, more in some, fewer in others.') },
              { svg: figTwo, alt: q('Hai người lớn và một em bé.', 'Two adults and a baby.'), text: q('Ở mỗi chỗ, con có **hai con số**: một từ **mẹ**, một từ **cha**.', 'At each place you have **two numbers**: one from your **mother**, one from your **father**.') },
              { svg: figMany, alt: q('Nhiều chỗ được đánh dấu.', 'Many marked places.'), text: q('Trùng một chỗ là **chuyện thường**. Người ta xét chừng **20 chỗ** nằm xa nhau, rồi nhân xác suất.', 'Agreeing at one place is **common**. Labs check about **20 places** far apart and multiply the chances.') }
          ] },
          { type: 'check', question: mc('b12fp-c1', 'predict',
            q('Phòng xét nghiệm có bảng 20 cặp số của con. Người nhặt được bảng ấy biết được gì về con?', 'A lab holds a table of your 20 pairs of numbers. What could someone who picks it up learn about you?'),
            [
              [q('Biết hết: khuôn mặt, tính tình, con sẽ mắc bệnh gì và sống được tới bao nhiêu tuổi', 'All of it: your face, your character, which illnesses you will get and how long you will live'), q('Số lần lặp có phải là công thức làm protein không?', 'Is a repeat count a recipe for a protein?')],
              [q('Rất ít: chủ yếu để so xem có trùng với ai không', 'Very little: it is mostly for checking whether it matches somebody'), q('Giống số căn cước: để nhận ra, không để mô tả.', 'Like an ID number: it identifies, not describes.'), true],
              [q('Biết con thích ăn món gì', 'Which food you like'), q('Sở thích có nằm trong số lần lặp không?', 'Are tastes stored in a repeat count?')],
              [q('Biết con đang ở đâu, vì trong mỗi con số đều có ghi nơi người đó sinh ra và lớn lên', 'Where you are, because each number records where a person was born and grew up'), q('DNA có biết địa chỉ nhà không?', 'Does DNA know your address?')]
            ],
            q('Còn mẫu nước bọt thì khác: trong đó có cả bộ gene. Vì vậy phải hỏi rõ mẫu được giữ hay huỷ sau khi xét nghiệm.', 'The saliva itself is another matter: it holds your whole genome. So always ask whether the sample is kept or destroyed.'),
            { svg: figC1, alt: q('Bảng vạch của một người.', 'One person’s pattern of bands.') }) },
          { type: 'chain', title: q('Từ vết nhỏ tới bảng số', 'From a trace to numbers'), items: [
              { svg: figPcr, alt: q('Một đoạn thành nhiều đoạn.', 'One piece becoming many.'), text: q('**PCR** chép đoạn lặp thành **hàng triệu bản**. Vì vậy chỉ cần **vài chục tế bào**.', '**PCR** copies the repeats into **millions**. So **a few dozen cells** are enough.') },
              { svg: figRun, alt: q('Các vạch chạy xuống.', 'Bands moving down.'), text: q('Cho các bản **chạy trong điện trường**. Đoạn **ngắn chạy nhanh** hơn. Độ dài cho biết số lần lặp.', 'The copies **run in an electric field**. **Short ones go faster**. Length gives the number of repeats.') },
              { svg: figCompare, alt: q('Hai cột giống nhau, cột thứ ba lệch.', 'Two columns alike, a third off.'), text: q('Đặt hai bảng cạnh nhau. **Lệch nhiều chỗ** thì loại. **Trùng** thì tính xem tình cờ trùng **hiếm tới đâu**.', 'Set two tables side by side. **Many differences** rule someone out. If they **agree**, work out **how rare** that is by chance.') }
          ] },
          { type: 'check', question: mc('b12fp-c2', 'explain',
            q('Người lấy mẫu ở hiện trường phải đeo găng và khẩu trang, dù không sợ bẩn. Vì sao?', 'People collecting samples at a scene wear gloves and masks, though they do not mind dirt. Why?'),
            [
              [q('Để không ai nhận ra', 'So nobody knows them'), q('Vậy sao trong phòng thí nghiệm cũng phải đeo?', 'Then why wear them in the lab too?')],
              [q('Để DNA khỏi bay hơi', 'To stop DNA evaporating'), q('DNA có bay hơi được không?', 'Can DNA evaporate?')],
              [q('Để tế bào của chính họ không rơi vào mẫu và bị chép theo', 'So their own cells do not fall in and get copied as well'), q('Máy không biết DNA nào là của ai.', 'The machine cannot tell whose DNA is whose.'), true],
              [q('Vì DNA của người khác mà chạm vào da mình thì sẽ dần dần làm thay đổi gene của mình', 'Because other people’s DNA on your skin would slowly change your own genes'), q('Bắt tay bạn bè có làm đổi gene không?', 'Does a handshake change your genes?')]
            ],
            q('Phòng thí nghiệm luôn chạy kèm một ống không có mẫu. Ống ấy mà hiện vạch thì biết ngay là có lẫn.', 'Labs always run a tube with no sample alongside. If bands show up there, something got in.'),
            { svg: figC2, alt: q('Người đeo khẩu trang.', 'A person in a mask.') }) },
          { type: 'chain', title: q('Khi không đủ, và khi nói quá', 'Too little, or too much'), items: [
              { svg: figMt, alt: q('Một ti thể.', 'A mitochondrion.'), text: q('Xương cũ, DNA nhân nát hết. **DNA ti thể** có **hàng trăm bản** mỗi tế bào, chỉ theo **dòng mẹ**.', 'In old bone nuclear DNA is in bits. **Mitochondrial DNA** has **hundreds of copies** a cell and follows the **mother’s line**.') },
              { svg: figLimit, alt: q('Cái ly có vài vết.', 'A glass with traces.'), text: q('DNA cho biết tế bào **của ai**. Nó **không nói** người đó tới lúc nào, làm gì.', 'DNA tells **whose** cells these are. It **does not say** when they came or what they did.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đôi khi một chỗ lặp tự đổi khi truyền từ cha mẹ sang con. Vì vậy lệch đúng một chỗ thì chưa kết luận, phải xét thêm.', 'Now and then a repeat changes on its way from parent to child. So one mismatch alone settles nothing; more places are checked.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: trùng mấy chỗ, và tình cờ trùng thì hiếm tới đâu?', 'Ask: how many places agree, and how rare is that by chance?') },
        keyPoints: [
          { svg: figRepeat, alt: q('Đoạn lặp.', 'Repeats.'), text: q('Số lần lặp STR khác nhau ở mỗi người.', 'The number of STR repeats differs between people.') },
          { svg: figCompare, alt: q('So các vạch.', 'Comparing bands.'), text: q('So chừng 20 chỗ, rồi tính xác suất.', 'Compare about 20 places, then work out the chance.') },
          { svg: figLimit, alt: q('Cái ly.', 'A glass.'), text: q('DNA nói của ai, không nói đã làm gì.', 'DNA says whose, not what they did.') }
        ],
        links: [
          { lesson: 'b12-genetech', note: q('Con đã gặp các công cụ cắt, chép DNA. PCR ở đây là máy chép dùng nhiều nhất.', 'You met tools that cut and copy DNA. PCR here is the most used copier.') },
          { lesson: 'b12-cytoplasmic', note: q('Con đã biết ti thể chỉ truyền từ mẹ. Nhờ vậy mới tìm được tên cho những bộ hài cốt cũ.', 'You know mitochondria pass just from mothers. That is how very old bones can be named.') }
        ]
      },
      practice: {
        questions: [
          mc('b12fp-p1', 'find-error',
            q('Có tiền bị mất. DNA trên cái ly cạnh két trùng với chú Tư. Bạn nói: “Vậy chú Tư là kẻ trộm!” Nhầm ở đâu?', 'Money is missing. DNA on a glass by the safe matches Uncle Tu. A friend says, “So he is the thief!” Where is the slip?'),
            [
              [q('DNA trên ly không thể nào lấy ra được, vì thuỷ tinh đã làm cho nó hỏng hết ngay lập tức', 'DNA can never be taken off a glass, because glass ruins it all straight away'), q('Vậy bảng số lấy ở đâu ra?', 'Then where did the numbers come from?')],
              [q('Không nhầm: khớp là có tội', 'No slip: a match means guilt'), q('Chú Tư có thể uống nước ở đó hôm trước không?', 'Could he have had a drink there the day before?')],
              [q('Phải xem vân tay trước', 'Check fingerprints first'), q('Có vân tay thì có chắc là trộm chưa?', 'Would a fingerprint prove theft?')],
              [q('Khớp chỉ cho biết trên ly có tế bào của chú Tư', 'A match just shows some of his cells are on it'), q('Còn ai lấy tiền thì phải có bằng chứng khác.', 'Who took the money needs other evidence.'), true]
            ],
            q('Tế bào còn có thể đi nhờ: con bắt tay ai đó, họ cầm nắm cửa, DNA của con nằm trên nắm cửa.', 'Cells can even hitch a ride: you shake a hand, that hand turns a doorknob, and your DNA is on the knob.'),
            { svg: figP1, alt: q('Cái ly có vết.', 'A glass with traces.') }),
          mc('b12fp-p2', 'what-if',
            q('Vết máu ở hiện trường trùng cả 20 chỗ với một người. Người ấy lại có anh em sinh đôi cùng trứng. Thì sao?', 'Blood at a scene matches one person at all 20 places. That person has an identical twin. What then?'),
            [
              [q('Hai người đều có tội', 'Both are guilty'), q('Một vết máu do mấy người để lại?', 'How many people left one bloodstain?')],
              [q('Kết quả bị sai', 'The result is wrong'), q('Máy đo sai, hay đo đúng mà không đủ để phân biệt?', 'Is it wrong, or right but not enough?')],
              [q('Bảng số không tách được hai anh em, phải tìm bằng chứng khác', 'The numbers cannot separate them; other evidence is needed'), q('Vân tay của hai người sinh đôi thì vẫn khác nhau.', 'Twins’ fingerprints still differ.'), true],
              [q('Người anh có số lớn hơn người em, nên chỉ cần xem ai có nhiều lần lặp hơn là biết ngay', 'The elder has bigger numbers, so just see who has more repeats and you know at once'), q('Số lần lặp có tăng theo thứ tự sinh ra không?', 'Do repeats grow with birth order?')]
            ],
            q('Đọc cả bộ gene thì đôi khi thấy vài chữ khác nhau giữa hai anh em, nhưng tốn kém và ít nơi làm.', 'Reading the whole genome sometimes shows a few letters that differ between twins, but it is costly and rarely done.'),
            { svg: figP2, alt: q('Hai người sinh đôi.', 'A pair of twins.') }),
          mc('b12fp-p3', 'explain',
            q('Tìm tên cho hài cốt một người lính bằng DNA ti thể. Người ta lấy mẫu con của chị ruột, không lấy con của anh ruột. Vì sao?', 'Mitochondrial DNA is used to name a fallen soldier’s bones. The sister’s child is sampled, not the brother’s. Why?'),
            [
              [q('Vì con của chị lớn tuổi hơn', 'The sister’s child is older'), q('Tuổi có làm đổi DNA ti thể không?', 'Does age change mitochondrial DNA?')],
              [q('Vì ti thể đi từ bà ngoại qua chị, tới con của chị', 'The grandmother’s mitochondria pass through the sister to her child'), q('Con của anh ruột nhận ti thể từ mẹ của nó.', 'The brother’s child got them from its own mother.'), true],
              [q('Vì đàn ông không có ti thể ở bất cứ tế bào nào, nên con của anh ruột cũng không có luôn', 'Because men have no mitochondria in any cell at all, so the brother’s child has none either'), q('Cơ của đàn ông lấy năng lượng ở đâu?', 'Where do men’s muscles get energy?')],
              [q('Vì luật quy định vậy', 'It is the law'), q('Luật ấy dựa trên lí do sinh học nào?', 'What biology is behind such a rule?')]
            ],
            q('Ở Việt Nam còn rất nhiều liệt sĩ chưa biết tên. Ngân hàng gene của thân nhân được lập để làm việc này.', 'Many of Viet Nam’s fallen are still unnamed. A gene bank of their relatives is being built for this work.'),
            { svg: figP3, alt: q('Mẩu xương cũ.', 'An old bone.') }),
          {
            id: 'b12fp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở mỗi chỗ, cứ 20 người thì có một người tình cờ trùng số với con. Xét ba chỗ độc lập nhau. Bao nhiêu người mới có một người trùng cả ba?', 'Suppose at each place one person in 20 happens to share your numbers. Take three independent places. One person in how many matches at all three?'),
            figure: { svg: figP4, alt: q('Ba chỗ lặp.', 'Three repeat places.') },
            answer: 8000, tolerance: 0, unit: q('người', 'people'),
            commonErrors: [
              { value: 60, feedback: q('Con cộng, hay nhân với ba. Trùng cả ba thì phải nhân xác suất.', 'You added, or multiplied by three. For all three, multiply the chances.') },
              { value: 400, feedback: q('Đó mới là hai chỗ.', 'That is for two places.') }
            ],
            wrongFeedback: q('Trùng chỗ đầu rồi, trong số đó lại lọc tiếp.', 'After the first match, filter those again.'),
            hint: q('20 × 20 × 20.', '20 × 20 × 20.'),
            explain: q('Mới ba chỗ đã là một trên 8 000. Xét đủ các chỗ thì số người cần có lớn hơn dân số Trái Đất rất nhiều lần.', 'Three places already give one in 8 000. With all of them you would need many times more people than live on Earth.')
          },
          {
            id: 'b12fp-p5', type: 'order', kind: 'predict',
            prompt: q('Từ que quệt má tới bảng số. Xếp thứ tự.', 'From a cheek swab to a table of numbers. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Quệt lấy tế bào trong má', 'Swab cells from inside the cheek') },
              { text: q('Phá tế bào, tách DNA', 'Break the cells and take out DNA') },
              { text: q('Dùng PCR chép các đoạn lặp', 'Copy the repeats by PCR') },
              { text: q('Cho chạy điện để đo độ dài', 'Run them by electricity to measure length') }
            ],
            wrongFeedback: q('Phải có đủ bản sao thì mới đo thấy.', 'It takes plenty of copies to see anything.'),
            hint: q('Quệt, tách, chép, đo.', 'Swab, extract, copy, measure.'),
            explain: q('Cả quy trình có thể xong trong một ngày. Chờ lâu thường do phải xếp hàng và kiểm tra lại.', 'The whole thing can be done in a day. Long waits are mostly queues and double-checking.')
          },
          mc('b12fp-p6', 'compute',
            q('Trong ống có 50 bản DNA. Mỗi vòng PCR, số bản tăng gấp đôi và mất 90 giây. Sau 15 phút có bao nhiêu bản?', 'A tube holds 50 copies of DNA. Each PCR round doubles them and takes 90 seconds. How many copies are there after 15 minutes?'),
            [
              [q('51 200 bản', '51 200 copies'), q('Mười vòng: 50 × 1 024.', 'Ten rounds: 50 × 1 024.'), true],
              [q('1 000 bản', '1 000 copies'), q('Con nhân 2 với mười. Gấp đôi mười lần thì khác.', 'You used 2 times ten. Doubling ten times is different.')],
              [q('1 024 bản', '1 024 copies'), q('Con quên lúc đầu đã có sẵn mấy bản.', 'You forgot how many were there at the start.')],
              [q('500 bản', '500 copies'), q('Con chỉ nhân số bản với số vòng.', 'You just multiplied copies by rounds.')]
            ],
            q('Thật ra mỗi vòng không gấp đôi hoàn hảo. Chừng ba mươi vòng là đủ để một vết nhỏ xíu hiện rõ.', 'In truth doubling is never perfect. Around thirty rounds make even a tiny trace show clearly.'),
            { svg: figP6, alt: q('Ống PCR.', 'A PCR tube.') })
        ]
      },
      apply: {
        intro: q('Lời quảng cáo đọc tài năng, số điện thoại, và một bí mật của bạn.', 'An advert reading talents, a phone number, and a friend’s secret.'),
        questions: [
          mc('b12fp-a1', 'real-world',
            q('Có trang quảng cáo: “Gửi vài sợi tóc của con, chúng tôi đọc DNA để tìm tài năng bẩm sinh.” Nhà con nên làm gì?', 'An advert says, “Send a few of your child’s hairs and we will read the DNA to find inborn talents.” What should your family do?'),
            [
              [q('Không gửi: DNA là thông tin riêng, lời hứa thì không có cơ sở', 'Do not send: DNA is private and the promise has no basis'), q('Gửi đi rồi thì khó đòi lại.', 'Once sent, it is hard to get back.'), true],
              [q('Gửi cho cả nhà luôn, vì biết sớm tài năng của từng người thì sau này đỡ phải học nhiều', 'Send the whole family’s, since knowing talents early means less studying later on'), q('Có gene nào tên là giỏi đàn không?', 'Is there a gene called good at piano?')],
              [q('Gửi tóc của bạn thay', 'Send a friend’s hair'), q('Bạn ấy có đồng ý không?', 'Did your friend agree?')],
              [q('Gửi, miễn là rẻ', 'Send, if it is cheap'), q('Rẻ thì họ kiếm lời từ đâu?', 'If cheap, where is their profit?')]
            ],
            q('Xét nghiệm gene có ích là loại do bác sĩ chỉ định, làm ở nơi được cấp phép, có người giải thích kết quả.', 'Useful gene tests are ordered by a doctor, done at a licensed lab, with someone to explain the result.'),
            { svg: figA1, alt: q('Phong bì gửi tóc.', 'An envelope for hair.') }),
          mc('b12fp-a2', 'connect',
            q('Hai người có số điện thoại cùng tận cùng là 7: gặp hoài. Nhưng trùng từ số đầu tới số cuối thì chỉ có thể là một máy. Giống điều gì trong bài?', 'Two people whose phone numbers both end in 7: common. But if every digit agrees it must be the same phone. What in the lesson is this like?'),
            [
              [q('PCR chép ra nhiều bản', 'PCR making many copies'), q('Ở đây có gì được chép thêm không?', 'Is anything being copied here?')],
              [q('DNA ti thể từ mẹ', 'Mitochondrial DNA from mum'), q('Số điện thoại có truyền từ mẹ không?', 'Is a phone number handed down by a mother?')],
              [q('Đoạn ngắn chạy nhanh', 'Short pieces running fast'), q('Có con số nào chạy đua không?', 'Are any digits racing?')],
              [q('Khớp một chỗ lặp thì chưa nói gì, khớp hết mới chỉ ra một người', 'One repeat agreeing says little; all agreeing points to one person'), q('Càng nhiều chỗ khớp, càng khó là tình cờ.', 'The more that agree, the less it can be chance.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nhà mạng cố ý không phát trùng số. Còn DNA thì không ai canh, chỉ là xác suất rất nhỏ.', 'The picture breaks at one point: phone companies make sure numbers never repeat. Nobody checks DNA; the chance is just very small.'),
            { svg: figA2, alt: q('Bàn phím điện thoại.', 'A phone keypad.') }),
          {
            id: 'b12fp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con thì thầm: “Mình chẳng giống ba mẹ. Mình định lén lấy tóc ba đi xét nghiệm.” Con nói gì?', 'A friend whispers, “I look nothing like my parents. I am going to take some of Dad’s hair in secret and have it tested.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn đang lo.', 'A worried friend.') },
            points: [
              q('Nghe bạn nói hết, giữ kín chuyện.', 'Hear them out and keep it private.'),
              q('Nói: không giống mặt chưa nói lên gì, anh em ruột cũng có thể rất khác.', 'Say looks prove little; even brothers and sisters can differ a lot.'),
              q('Khuyên hỏi người lớn mình tin, đừng lén lấy mẫu của ai.', 'Suggest asking a trusted adult, not taking samples in secret.')
            ],
            model: q('Bạn giữ trong lòng chắc nặng lắm. Mà không giống mặt đâu có nghĩa gì, mình với chị mình ai cũng tưởng hàng xóm. Lén lấy tóc ba thì ba buồn, mà kết quả ra sao bạn cũng phải ôm một mình. Hay bạn nói với bà hoặc cô chủ nhiệm trước? Mình đi cùng nha.', 'That must be heavy to carry. But looks do not mean much: people think my sister and I are just neighbours. If you took Dad’s hair in secret it would hurt him, and you would face the result alone. How about talking to your gran or our teacher first? I will come with you.'),
            explain: q('Con nuôi hay con ruột thì tình thương vẫn vậy. Buồn lo kéo dài thì gọi 111, tổng đài bảo vệ trẻ em, miễn phí.', 'Adopted or not, love is the same. If the worry goes on, a child helpline can help; in Viet Nam it is 111, free.')
          }
        ],
        mission: q('Mỗi người trong nhà rút ngẫu nhiên năm lá bài, chỉ ghi số. So từng vị trí: có mấy vị trí trùng? Làm mười lần rồi vẽ biểu đồ. Có lần nào trùng cả năm không?', 'Each person draws five cards at random and notes the numbers. Compare place by place: how many agree? Do it ten times and draw a chart. Did all five ever agree?')
      },
      review: {
        cards: [
          { id: 'b12fp-r1', front: q('STR là gì?', 'What is an STR?'), back: q('Cụm vài chữ DNA lặp lại nhiều lần.', 'A few DNA letters repeated many times.') },
          { id: 'b12fp-r2', front: q('Ở mỗi chỗ STR, một người có mấy con số?', 'How many numbers does a person have at an STR?'), back: q('Hai: một từ mẹ, một từ cha.', 'Two: one from each parent.') },
          { id: 'b12fp-r3', front: q('PCR dùng để làm gì?', 'What is PCR for?'), back: q('Chép DNA thành rất nhiều bản.', 'Copying DNA many times over.') },
          { id: 'b12fp-r4', front: q('Khi nào dùng DNA ti thể?', 'When is mitochondrial DNA used?'), back: q('Khi DNA nhân hỏng, còn họ hàng dòng mẹ.', 'When nuclear DNA is ruined and maternal kin exist.') },
          { id: 'b12fp-r5', front: q('DNA trùng có chứng minh ai phạm tội không?', 'Does a DNA match prove a crime?'), back: q('Không, chỉ cho biết tế bào của ai.', 'No, it just shows whose cells they are.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
