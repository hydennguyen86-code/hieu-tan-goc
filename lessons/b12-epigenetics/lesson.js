/* Lesson: b12-epigenetics — Di truyền biểu sinh: dấu methyl, histone, ong chúa (Sinh học 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-epigenetics/tag-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', LB = '#bfdbfe', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bee(x, y, len) { return '<ellipse cx="' + (x + 4) + '" cy="' + (y - 12) + '" rx="12" ry="7" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + len + '" ry="9" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 2) + ',' + (y - 8) + ' V' + (y + 8) + ' M' + (x + 8) + ',' + (y - 8) + ' V' + (y + 8), INK, 4) + ball(x - len - 4, y, 6, INK); }
  function dna(x, y, n, tags) { var s = '', i; for (i = 0; i < n; i++) s += rect(x + i * 15, y, 13, 18, LB, 2, INK, 2); (tags || []).forEach(function (i) { s += path('M' + (x + i * 15 + 6) + ',' + (y - 1) + ' V' + (y - 9), INK, 2.5) + ball(x + i * 15 + 6, y - 14, 5.5, OR); }); return s; }
  function face(x, c) { return ball(x, 62, 16, c || '#fcd9b6') + '<circle cx="' + (x - 5) + '" cy="60" r="2" fill="' + INK + '"/><circle cx="' + (x + 5) + '" cy="60" r="2" fill="' + INK + '"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bee(82, 50, 20) + bee(80, 84, 13) + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMark = centred(dna(58, 62, 6, [1, 4]), 98);
  var figCoil = centred(ball(76, 66, 13, '#d8b4fe') + ball(104, 66, 13, '#d8b4fe') + path('M58,58 Q76,44 94,60 Q104,80 122,60', BL, 4) + path('M136,78 Q150,48 164,66 Q176,84 186,56', BL, 4), 78);
  var figCopy = centred(dna(58, 46, 4, [1]) + path('M126,56 H144 M137,49 L145,56 L137,63', INK, 3) + dna(156, 46, 4, [1]), 64);

  /* learning part 2 */
  var figBee = centred(rect(58, 46, 34, 40, '#fef3c7', 8) + '<ellipse cx="75" cy="68" rx="10" ry="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + path('M100,66 H116 M109,59 L117,66 L109,73', INK, 3) + bee(152, 68, 20), 85);
  var figBlock = centred(ball(78, 66, 14, '#86efac') + path('M62,50 L94,82 M94,50 L62,82', RD, 5) + path('M104,66 H120 M113,59 L121,66 L113,73', INK, 3) + bee(156, 68, 20), 82);
  var figSmoke = centred(rect(58, 72, 44, 9, '#fff', 2) + rect(102, 72, 10, 9, OR, 2) + path('M108,64 Q100,56 108,48 Q116,42 110,36', GY, 4) + dna(130, 68, 4, [2]), 77);

  /* learning part 3 */
  var figErase = centred(dna(58, 62, 3, [1]) + path('M110,70 H126 M119,63 L127,70 L119,77', INK, 3) + dna(138, 62, 3, []), 81);
  var figDrug = centred(rect(60, 52, 40, 20, '#fff', 10) + path('M80,52 V72', INK, 3) + path('M110,62 H126 M119,55 L127,62 L119,69', INK, 3) + rect(138, 44, 34, 40, '#fff', 3) + path('M145,56 H165 M145,66 H165 M145,76 H165', GN, 3), 84);

  /* questions */
  var figC1 = card(face(76) + face(116) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(ball(78, 66, 14, '#86efac') + path('M62,50 L94,82 M94,50 L62,82', RD, 5) + sep(112) + big(256, 84, '?', RED, 54), 126);
  var figP1 = card(path('M64,66 H112', INK, 6) + rect(56, 50, 10, 32, '#475569', 2) + rect(110, 50, 10, 32, '#475569', 2) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card(dna(58, 62, 3, [1]) + path('M110,70 H126 M119,63 L127,70 L119,77', INK, 3) + dna(138, 62, 3, []) + sep(198) + big(299, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M66,48 L72,34 L82,44 H92 L102,34 L108,48 Q112,86 87,90 Q62,86 66,48 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><ellipse cx="78" cy="54" rx="8" ry="6" fill="' + OR + '"/><ellipse cx="98" cy="60" rx="7" ry="8" fill="' + INK + '"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP4 = card(bee(82, 50, 20) + bee(80, 84, 13) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bee(84, 66, 20) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA1 = card(face(76) + face(116) + path('M96,40 V32 M90,36 H102', RD, 4) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 40, 34, 48, '#fff') + path('M64,52 H86 M64,62 H86 M64,72 H86', INK, 3) + rect(106, 40, 34, 48, '#fff') + path('M112,52 H134 M112,72 H134', INK, 3) + rect(110, 57, 26, 10, OR, 2, OR, 1) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figA3 = card(face(82) + path('M75,71 Q82,66 89,71', INK, 3) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figSummary = centred(dna(58, 62, 6, [1, 4]), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-epigenetics',
    version: 1,
    minutes: 45,
    summary: q('Dấu methyl và cách cuộn DNA quyết định gene nào được đọc, chữ không đổi. Thức ăn, khói thuốc làm đổi dấu. Phôi xoá gần hết dấu cũ.', 'Methyl tags and coiling decide which genes are read; letters stay. Food and smoke alter tags. Embryos wipe nearly all old tags.'),
    terms: [q('di truyền biểu sinh', 'epigenetics'), q('dấu methyl', 'methyl tag'), q('histone', 'histone'), q('ong chúa', 'queen bee')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TRÁI ĐẤT BAO LA', verified: '2026-12-27', title: q('Di truyền học biểu sinh là gì?', 'What is epigenetics? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ls_NHCdiiNc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Biểu sinh là gì? (tiếng Anh)', 'What is epigenetics?'), url: 'https://www.youtube.com/watch?v=_aAhcNjmvhc' }
    ],
    steps: {
      hook: {
        scenario: q('Trong cùng một tổ, ong chúa to gấp rưỡi, sống mấy năm, đẻ cả nghìn trứng mỗi ngày. Ong thợ nhỏ, sống vài tuần, không đẻ như vậy.', 'In one hive the queen is half as big again, lives for years and lays a thousand or more eggs a day. A worker is small, lives a few weeks and does nothing of the kind.'),
        prompt: q('Điều gì làm một ấu trùng lớn lên thành ong chúa?', 'What makes a larva grow into a queen?'),
        figure: { svg: figHook, alt: q('Ong chúa và ong thợ.', 'A queen and a worker.') },
        options: [
          { text: q('Ong chúa có những gene riêng', 'Queens have genes of their own') },
          { text: q('Trứng nở ra ong chúa to hơn', 'Queen eggs are bigger') },
          { text: q('Thức ăn làm đổi cách dùng gene', 'Food changes how genes are used') }
        ],
        answer: 2,
        reveal: q('Ấu trùng nào cũng có thể thành ong chúa hay ong thợ, chữ trong gene như nhau. Con được nuôi bằng sữa ong chúa suốt thời ấu trùng thì các dấu trên DNA khác đi, một loạt gene chạy khác và nó thành ong chúa. Đổi chữ thì không, đổi cách đọc thì có.', 'A female larva can become either; the letters of its genes are the same. Fed on royal jelly all through, it ends up with different tags on its DNA, many genes run differently and it becomes a queen. The letters do not change; the reading does.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-epigenetics/tag-lab',
        tasks: [
          { id: 'b12eg-t1', auto: true, text: q('Mở Cái gì vừa đổi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What has changed. Get 4 cases right on the first guess.') },
          { id: 'b12eg-t2', auto: true, text: q('Mở Trang mở, trang gấp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Open page, folded page. Get 4 cases right on the first guess.') },
          { id: 'b12eg-t3', auto: false, text: q('Kể tên một cặp anh chị em sinh đôi con biết, hoặc hỏi người lớn. Họ khác nhau ở ba điểm nào? Kể rồi đánh dấu.', 'Think of twins you know, or ask an adult. Name three ways they differ. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dấu ghi bên lề', 'Marks in the margin'), items: [
              { svg: figMark, alt: q('Dãy chữ DNA có hai dấu cam.', 'DNA letters with two orange tags.'), text: q('**Nhóm methyl** gắn lên chữ C ở đầu gene. Chữ **không đổi**, nhưng gene thường **im lặng**.', 'A **methyl group** sits on a C at the start of a gene. The letter **stays**, but the gene usually **falls silent**.') },
              { svg: figCoil, alt: q('DNA quấn quanh hai hạt, rồi duỗi lỏng.', 'DNA wound on two beads, then loose.'), text: q('DNA quấn quanh hạt protein **histone**. Quấn **chặt** thì khó đọc, **lỏng** thì dễ đọc.', 'DNA winds round beads of protein called **histones**. **Tight** is hard to read, **loose** is easy.') },
              { svg: figCopy, alt: q('Dấu được chép sang DNA mới.', 'A tag copied to new DNA.'), text: q('Tế bào chia đôi thì enzyme **chép luôn dấu**. Vì vậy tế bào gan sinh ra **tế bào gan**.', 'When a cell divides, an enzyme **copies the tags too**. So liver cells make **liver cells**.') }
          ] },
          { type: 'check', question: mc('b12eg-c1', 'predict',
            q('Hai chị em sinh đôi cùng trứng. Người ta đo các dấu methyl của họ lúc 3 tuổi và lúc 50 tuổi. Kết quả thế nào?', 'Identical twin sisters have their methyl tags measured at age 3 and again at 50. What is found?'),
            [
              [q('Lúc nào cũng y hệt nhau, vì hai người có chung một bộ gene từ lúc còn trong bụng mẹ', 'Always exactly alike, because the two have shared one set of genes since before birth'), q('Chung bộ chữ thì có chắc chung bộ dấu không?', 'Do the same letters force the same tags?')],
              [q('Lúc nhỏ rất giống, lớn lên khác nhau dần', 'Very alike as children, then drifting apart'), q('Mỗi người sống một kiểu, dấu cũng lệch dần.', 'Each lives differently and the tags drift.'), true],
              [q('Càng già càng giống', 'More alike with age'), q('Hai người có ăn, ngủ, bệnh y như nhau suốt đời không?', 'Do they eat, sleep and fall ill alike all their lives?')],
              [q('Lúc nhỏ khác nhau hoàn toàn, vì mỗi người có một cái tên và một tính nết riêng biệt', 'Quite different when small, since each has her own name and her own character'), q('Tên gọi có gắn được dấu lên DNA không?', 'Can a name put tags on DNA?')]
            ],
            q('Vì vậy chị bị bệnh này mà em thì không cũng là chuyện thường, dù chữ trong DNA gần như giống hệt.', 'So it is common for one twin to fall ill and not the other, even with nearly identical DNA letters.'),
            { svg: figC1, alt: q('Hai chị em sinh đôi.', 'Twin sisters.') }) },
          { type: 'chain', title: q('Bữa ăn đổi con ong', 'A diet that remakes a bee'), items: [
              { svg: figBee, alt: q('Ô nuôi ấu trùng và ong chúa.', 'A larva’s cell and a queen.'), text: q('Ấu trùng nào cũng được ăn **sữa ong chúa** vài ngày đầu. Con được ăn **suốt** thì thành ong chúa.', 'Every larva gets **royal jelly** for the first few days. The one fed on it **throughout** becomes a queen.') },
              { svg: figBlock, alt: q('Enzyme bị gạch bỏ, ong chúa hiện ra.', 'An enzyme crossed out, then a queen.'), text: q('Các nhà khoa học **chặn enzyme gắn methyl** ở ấu trùng. Phần lớn chúng lớn lên **thành ong chúa**.', 'Scientists **blocked the enzyme that adds methyl** in larvae. Most of them grew up **as queens**.') },
              { svg: figSmoke, alt: q('Khói thuốc và một dấu trên DNA.', 'Smoke and a tag on DNA.'), text: q('Ở người, **khói thuốc** hay **đói nặng** trong bụng mẹ để lại dấu còn đo được **nhiều năm sau**.', 'In people, **smoke** or **severe hunger** before birth leaves tags still measurable **years later**.') }
          ] },
          { type: 'check', question: mc('b12eg-c2', 'explain',
            q('Đo thấy ong chúa và ong thợ có dấu khác nhau. Vì sao thí nghiệm chặn enzyme lại đáng tin hơn chỉ đo như vậy?', 'Measuring shows queens and workers carry different tags. Why does the enzyme experiment convince us more than measuring alone?'),
            [
              [q('Vì nó tốn tiền hơn', 'Because it cost more'), q('Đắt có làm cho kết luận đúng hơn không?', 'Does cost make a conclusion truer?')],
              [q('Vì nó làm sau này', 'Because it came later'), q('Mới hơn có luôn đúng hơn không?', 'Is newer always truer?')],
              [q('Vì người ta tự tay đổi dấu, rồi thấy con ong đổi theo', 'Because people changed the tags themselves and saw the bee change'), q('Đổi nguyên nhân mà kết quả đổi: đó mới là bằng chứng.', 'Change the cause and the result changes: that is evidence.'), true],
              [q('Vì ong trong phòng thí nghiệm ngoan hơn ong ngoài vườn nên các con số đo ra đẹp hơn', 'Because lab bees behave better than garden bees, so the numbers come out neater'), q('Số đẹp có nói được cái gì gây ra cái gì không?', 'Do neat numbers tell you what causes what?')]
            ],
            q('Chỉ đo thì chưa biết bên nào có trước: dấu làm ra ong chúa, hay thành ong chúa rồi dấu mới khác.', 'Measuring alone cannot tell which came first: tags making a queen, or a queen getting new tags.'),
            { svg: figC2, alt: q('Enzyme bị chặn.', 'A blocked enzyme.') }) },
          { type: 'chain', title: q('Đừng nói quá', 'Do not overclaim'), items: [
              { svg: figErase, alt: q('Dấu biến mất ở phôi.', 'A tag gone in the embryo.'), text: q('Khi tạo trứng, tinh trùng và phôi, cơ thể **xoá gần hết dấu** rồi gắn lại từ đầu.', 'In making eggs, sperm and embryos the body **wipes nearly all tags** and starts afresh.') },
              { svg: figDrug, alt: q('Viên thuốc và trang mở ra.', 'A pill and a page opened.'), text: q('Dấu **gỡ ra được**. Vài thuốc trị **ung thư máu** gỡ methyl cho gene phanh **chạy lại**.', 'Tags **can be removed**. Some **blood cancer** drugs strip methyl so brake genes **run again**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Dấu methyl chỉ là một phần. Ong chúa thành hình còn nhờ hormone và nhiều chất khác trong thức ăn; khoa học vẫn đang tìm hiểu.', 'Methyl tags are just part of it. Hormones and other things in the food shape a queen too, and scientists are still working it out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chữ đổi, hay chỉ cách đọc đổi?', 'Ask: have the letters changed, or just the reading?') },
        keyPoints: [
          { svg: figMark, alt: q('Dấu trên DNA.', 'Tags on DNA.'), text: q('Dấu methyl thường làm gene im, chữ không đổi.', 'Methyl tags usually silence a gene; letters stay.') },
          { svg: figBee, alt: q('Ấu trùng thành ong chúa.', 'A larva becoming a queen.'), text: q('Môi trường có thể làm đổi dấu.', 'Surroundings can change the tags.') },
          { svg: figErase, alt: q('Dấu bị xoá.', 'Tags wiped.'), text: q('Gần hết dấu bị xoá trước khi thành em bé.', 'Nearly all tags are wiped before a baby forms.') }
        ],
        links: [
          { lesson: 'b12-regulation', note: q('Con đã biết tế bào bật tắt gene. Bài này nói về dấu giúp tế bào nhớ gene nào đang tắt.', 'You know cells switch genes on and off. This is about the tags that help them remember which are off.') },
          { lesson: 'b12-gene', note: q('Con đã biết gene được đọc thành RNA rồi protein. Gene cuộn chặt thì bước đọc đầu tiên không xảy ra.', 'You know genes are read into RNA, then protein. In a tightly coiled gene that first reading never happens.') }
        ]
      },
      practice: {
        questions: [
          mc('b12eg-p1', 'find-error',
            q('Bạn nói: “Mình tập tạ thật nhiều, sau này con mình sinh ra đã có sẵn cơ bắp. Biểu sinh đó!” Nhầm ở đâu?', 'A friend says, “I lift lots of weights, so my children will be born with muscles. That is epigenetics!” Where is the slip?'),
            [
              [q('Tập tạ không làm thay đổi bất cứ thứ gì trong cơ thể người tập, kể cả ở trong cơ bắp', 'Lifting weights changes nothing at all in the body of the person, not even in the muscles'), q('Sao tập vài tháng thì khoẻ lên?', 'Then why do you grow stronger in months?')],
              [q('Không nhầm, dấu nào cũng truyền', 'No slip: all tags pass on'), q('Phôi có giữ hết dấu của cha mẹ không?', 'Does an embryo keep all its parents’ tags?')],
              [q('Con sẽ yếu đi', 'They will be weaker'), q('Dựa vào đâu mà nói vậy?', 'What would show that?')],
              [q('Trước khi thành em bé, gần hết dấu cũ đã bị xoá', 'Before a baby forms, nearly all old tags are wiped'), q('Đứa bé bắt đầu với trang gần như sạch.', 'A baby starts with an almost clean page.'), true]
            ],
            q('Ở cây cối và giun, dấu qua được nhiều đời hơn. Ở người, bằng chứng truyền qua nhiều đời còn yếu.', 'In plants and worms tags can last many generations. In humans the evidence for that is still weak.'),
            { svg: figP1, alt: q('Quả tạ.', 'A dumb-bell.') }),
          mc('b12eg-p2', 'what-if',
            q('Một tế bào gan chia đôi mà quên chép dấu sang tế bào mới. Chuyện gì dễ xảy ra?', 'A liver cell divides but forgets to copy its tags to the new cell. What is likely?'),
            [
              [q('Tế bào mới mất hết gene', 'The new cell has no genes'), q('Quên dấu thì chữ có mất không?', 'Do letters vanish with the tags?')],
              [q('Tế bào mới làm việc gấp đôi', 'It works twice as hard'), q('Không biết trang nào cần mở thì làm nhanh lên được không?', 'Can it speed up without knowing which page to open?')],
              [q('Nó dễ mở nhầm gene, không còn ra dáng tế bào gan', 'It may open wrong genes and stop being a proper liver cell'), q('Mất dấu là mất trí nhớ về nghề của mình.', 'Losing tags is forgetting its trade.'), true],
              [q('Không sao, vì các tế bào gan bên cạnh sẽ đọc giùm rồi truyền sang cho nó làm theo', 'No matter, since the liver cells next door will read for it and pass on what to do'), q('Tế bào bên cạnh có đọc DNA giùm được không?', 'Can a neighbour read your DNA for you?')]
            ],
            q('Trong nhiều khối u, dấu bị xáo trộn: gene phanh thì im, gene thúc thì chạy.', 'In many tumours the tags are scrambled: brake genes fall silent while growth genes run.'),
            { svg: figP2, alt: q('Tế bào mới không có dấu.', 'A new cell without tags.') }),
          mc('b12eg-p3', 'explain',
            q('Một con mèo cái tam thể được nhân bản. Mèo con có cùng bộ gene, vậy mà các mảng lông khác hẳn. Vì sao?', 'A female calico cat is cloned. The kitten has the same genes, yet its coat patches are quite different. Why?'),
            [
              [q('Vì mèo con ăn khác', 'It ate other food'), q('Mảng lông có từ lúc nào, trước hay sau khi biết ăn?', 'When do the patches form, before or after it eats?')],
              [q('Vì mỗi tế bào phôi tắt ngẫu nhiên một trong hai nhiễm sắc thể X', 'Each embryo cell shut one of its two X chromosomes at random'), q('Màu cam và màu đen nằm trên hai X khác nhau.', 'Orange and black sit on different Xs.'), true],
              [q('Vì người ta làm sai trong lúc nhân bản nên bộ gene của mèo con đã biến thành của mèo khác', 'Because the cloning went wrong, so the kitten’s genes had turned into those of another cat'), q('Đề đã nói bộ gene thế nào?', 'What does the question say about its genes?')],
              [q('Vì nắng làm phai lông', 'Sun faded its fur'), q('Nắng có vẽ ra mảng đen được không?', 'Can sun paint a black patch?')]
            ],
            q('Nhân bản chép được chữ, không chép được trò tung đồng xu. Vì vậy nhân bản thú cưng không trả lại đúng con vật cũ.', 'Cloning copies the letters, not the coin tosses. So cloning a pet does not bring back the same animal.'),
            { svg: figP3, alt: q('Con mèo tam thể.', 'A calico cat.') }),
          {
            id: 'b12eg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một đoạn DNA có 250 chỗ gắn được methyl. Ở ong thợ 40% số chỗ có dấu, ở ong chúa 28%. Ong thợ hơn mấy dấu?', 'Suppose a stretch of DNA has 250 places for a methyl tag. Workers have tags on 40% of them, queens on 28%. How many more tags does a worker have?'),
            figure: { svg: figP4, alt: q('Ong chúa và ong thợ.', 'A queen and a worker.') },
            answer: 30, tolerance: 0, unit: q('dấu', 'tags'),
            commonErrors: [
              { value: 12, feedback: q('Đó là chênh lệch phần trăm. Đổi ra số dấu.', 'That is the gap in percent. Turn it into tags.') },
              { value: 70, feedback: q('Đó là số dấu của ong chúa.', 'That is how many a queen has.') }
            ],
            wrongFeedback: q('Tìm số dấu của mỗi con trước.', 'Find the tags in each first.'),
            hint: q('40% của 250 trừ 28% của 250.', '40% of 250 minus 28% of 250.'),
            explain: q('100 − 70 = 30. Số liệu này là ví dụ để tính. Ở ong thật, dấu methyl ít hơn và nằm rải rác.', '100 − 70 = 30. These numbers are made up for practice. Real bees carry fewer tags, scattered about.')
          },
          {
            id: 'b12eg-p5', type: 'order', kind: 'predict',
            prompt: q('Một gene bị tắt bằng dấu methyl. Xếp thứ tự.', 'A gene is shut by methyl tags. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Enzyme gắn methyl vào các chữ C', 'An enzyme puts methyl on the Cs') },
              { text: q('Protein khác nhận ra dấu và bám vào', 'Other proteins spot the tags and bind') },
              { text: q('DNA chỗ đó cuộn chặt lại', 'The DNA there coils up tight') },
              { text: q('Máy đọc gene không vào được', 'The gene reader cannot get in') }
            ],
            wrongFeedback: q('Phải có dấu rồi mới có ai nhận ra dấu.', 'There must be a tag before anything can spot it.'),
            hint: q('Gắn, bám, cuộn, tắt.', 'Tag, bind, coil, shut.'),
            explain: q('Muốn mở lại thì gỡ methyl ra và nới DNA lỏng ra. Không chữ nào bị xoá.', 'To open it again, take off the methyl and loosen the DNA. No letter is lost.')
          },
          mc('b12eg-p6', 'compute',
            q('Ong chúa sống chừng 3 năm, ong thợ mùa hè chỉ chừng 40 ngày. Tính một năm là 360 ngày. Ong chúa sống lâu gấp mấy lần?', 'A queen lives about 3 years, a summer worker about 40 days. Count a year as 360 days. How many times longer does the queen live?'),
            [
              [q('27 lần', '27 times'), q('1 080 ngày chia cho 40.', '1 080 days divided by 40.'), true],
              [q('9 lần', '9 times'), q('Con mới tính một năm.', 'That is for one year.')],
              [q('1080 lần', '1080 times'), q('Đó là số ngày ong chúa sống.', 'That is the queen’s life in days.')],
              [q('13 lần', '13 times'), q('Con lấy 40 chia 3. Hai số ấy cùng đơn vị chưa?', 'You did 40 divided by 3. Do they share a unit?')]
            ],
            q('Cùng một bộ chữ mà tuổi thọ lệch nhau tới vậy. Vì thế các nhà nghiên cứu tuổi già rất chú ý tới ong.', 'The same letters, yet such different lifespans. That is why people who study ageing are keen on bees.'),
            { svg: figP6, alt: q('Con ong.', 'A bee.') })
        ]
      },
      apply: {
        intro: q('Bệnh trong gia đình, hai ban nhạc, và nỗi lo của một người bạn.', 'An illness in the family, two bands, and a friend’s worry.'),
        questions: [
          mc('b12eg-a1', 'real-world',
            q('Nhà có nhiều người bị tiểu đường type 2. Người lớn trong nhà nói: “Gene rồi, sống sao cũng vậy.” Lời khuyên nào có lí?', 'Many in a family have type 2 diabetes. A grown-up says, “It is in our genes, so how we live makes no odds.” Which advice makes sense?'),
            [
              [q('Ăn vừa phải, vận động, ngủ đủ, đi khám định kì', 'Eat sensibly, move, sleep enough, get regular check-ups'), q('Gene cho nguy cơ, cách sống kéo nguy cơ lên hay xuống.', 'Genes set the risk; living moves it up or down.'), true],
              [q('Mua viên uống quảng cáo là chỉnh được dấu trên gene cho cả nhà dùng mỗi ngày thay thuốc', 'Buy the pills advertised as fixing gene tags for the whole family to take instead of medicine'), q('Ai đã kiểm chứng viên ấy, và bỏ thuốc thì sao?', 'Who tested those pills, and what of stopping medicine?')],
              [q('Kệ, tới đâu hay tới đó', 'Leave it to fate'), q('Biết trước nguy cơ thì có lợi gì?', 'What good is knowing the risk early?')],
              [q('Nhịn ăn hẳn tinh bột', 'Cut out all starch'), q('Đang lớn mà nhịn hẳn thì sao?', 'What would that do to a growing body?')]
            ],
            q('Ai đang uống thuốc thì đừng tự bỏ. Muốn đổi cách ăn nhiều, hỏi bác sĩ trước.', 'Anyone on medicine should not stop by themselves. Ask a doctor before changing your diet a lot.'),
            { svg: figA1, alt: q('Hai người trong nhà.', 'Two family members.') }),
          mc('b12eg-a2', 'connect',
            q('Hai ban nhạc nhận bản nhạc in giống hệt. Một ban dán giấy che mấy dòng. Tối diễn, người nghe thấy hai bài khác nhau. Giống điều gì trong bài?', 'Two bands get the same printed music. One sticks paper over some lines. That night the audience hears two different pieces. What in the lesson is this like?'),
            [
              [q('Một chữ trong gene bị sai', 'A wrong letter in a gene'), q('Bản in của hai ban có khác nốt nào không?', 'Do the two printed sheets differ in any note?')],
              [q('Phôi xoá dấu cũ', 'An embryo wiping old tags'), q('Ở đây giấy che được gỡ ra hay dán vào?', 'Is paper being taken off here, or put on?')],
              [q('Tế bào chia đôi', 'A cell dividing'), q('Có ai đang chép bản nhạc không?', 'Is anyone copying the music?')],
              [q('Hai ấu trùng chung bộ gene lớn lên thành hai dáng khác nhau', 'Two larvae with the same genes grow into two different forms'), q('Cùng chữ, khác chỗ bị che, ra kết quả khác.', 'Same letters, different parts covered, different result.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: giấy do người dán có chủ ý. Còn trong tế bào thì không ai chỉ huy cả, chỉ có phản ứng hoá học.', 'The picture breaks at one point: people stick paper on purpose. In a cell nobody is in charge, just chemical reactions.'),
            { svg: figA2, alt: q('Hai bản nhạc, một bản bị che một dòng.', 'Two music sheets, one with a line covered.') }),
          {
            id: 'b12eg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân kể nhỏ: “Hồi mang thai mình, mẹ mình thiếu ăn lắm. Chắc người mình hỏng từ trong gene rồi.” Con nói gì?', 'A close friend says quietly, “My mum went hungry when she was carrying me. I must be damaged down to my genes.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn đang buồn.', 'A sad friend.') },
            points: [
              q('Lắng nghe, đừng cười, đừng gạt đi.', 'Listen; do not laugh or brush it off.'),
              q('Nói đúng: chữ trong gene không hỏng, dấu chỉ làm nguy cơ nhích lên chút.', 'Be accurate: the letters are not damaged; tags just nudge some risks.'),
              q('Nhắc: đó không phải lỗi của mẹ hay của bạn.', 'Say it is not the mother’s fault, nor theirs.')
            ],
            model: q('Nghe vậy mình thương mẹ bạn ghê, hồi đó chắc cực lắm. Mà gene của bạn không hỏng đâu. Mấy cái dấu chỉ làm nguy cơ vài bệnh nhích lên chút, còn ăn ngủ bây giờ ảnh hưởng nhiều hơn. Không phải lỗi ai hết. Bạn lo thì mình đi hỏi cô y tế cùng bạn nha.', 'That must have been so hard for your mum. But your genes are not damaged. Those tags just nudge the risk of a few illnesses, and how you eat and sleep now matters more. It is nobody’s fault. If it worries you, I will go with you to ask the school nurse.'),
            explain: q('Các nghiên cứu về nạn đói nói về nhóm rất đông người. Chúng không đoán được chuyện của một người.', 'Famine studies speak of very large groups. They cannot foretell one person’s life.')
          }
        ],
        mission: q('Chép một câu dài ra hai tờ giấy. Trên tờ thứ hai, che vài từ bằng giấy ghi chú để ra nghĩa khác hẳn. Nhờ người nhà đọc cả hai và đoán con đã đổi gì. Thử với ba câu.', 'Copy one long sentence onto two sheets. On the second, cover a few words with sticky notes so it means something else. Have someone read both and guess what you changed. Try three sentences.')
      },
      review: {
        cards: [
          { id: 'b12eg-r1', front: q('Biểu sinh làm đổi cái gì?', 'What does epigenetics change?'), back: q('Cách đọc gene, không đổi chữ.', 'How genes are read, not the letters.') },
          { id: 'b12eg-r2', front: q('Dấu methyl thường làm gì với gene?', 'What does a methyl tag usually do to a gene?'), back: q('Làm gene im lặng.', 'It silences the gene.') },
          { id: 'b12eg-r3', front: q('DNA quấn quanh gì?', 'What is DNA wound around?'), back: q('Protein histone.', 'Histone proteins.') },
          { id: 'b12eg-r4', front: q('Vì sao ấu trùng thành ong chúa?', 'Why does a larva become a queen?'), back: q('Được ăn sữa ong chúa suốt.', 'It is fed royal jelly throughout.') },
          { id: 'b12eg-r5', front: q('Vì sao phần lớn dấu không truyền cho con?', 'Why do few tags pass to children?'), back: q('Bị xoá khi tạo trứng, tinh trùng, phôi.', 'They are wiped in eggs, sperm and embryos.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
