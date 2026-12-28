/* Lesson: p11-diffraction — Nhiễu xạ và giới hạn phân giải (Vật lí 11, sóng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-diffraction/gap-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function blob(x, r, c) { return '<circle cx="' + x + '" cy="65" r="' + r + '" fill="' + c + '" fill-opacity="0.75"/>'; }
  function wall(x, g) { return path('M' + x + ',32 V' + (65 - g) + ' M' + x + ',' + (65 + g) + ' V98', INK, 5); }
  function fan(x) { return path('M' + x + ',56 Q' + (x + 8) + ',65 ' + x + ',74 M' + (x + 8) + ',46 Q' + (x + 26) + ',65 ' + (x + 8) + ',84', BL, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(84, 65, 27, '#e2e8f0') + path('M84,58 V42', INK, 3) + '<path d="M85,42 H98 V51 H85 Z" fill="' + RD + '"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSlit = centred(path('M58,46 V84 M70,46 V84', BL, 4) + wall(86, 8) + fan(98), 114);
  var figRatio = centred(wall(66, 6) + fan(78) + wall(138, 18) + path('M152,50 V80 M164,50 V80 M176,50 V80', BL, 4), 79);
  var figDoor = centred(rect(62, 36, 28, 56, '#fde68a', 1) + path('M106,50 Q114,64 106,78 M118,42 Q132,64 118,86', BL, 4), 106);

  /* learning part 2 */
  var figBlob = centred('<circle cx="66" cy="65" r="4" fill="' + OR + '"/>' + path('M80,65 H102 M95,58 L103,65 L95,72', INK, 4) + blob(130, 18, OR), 95);
  var figMerge = centred(blob(80, 21, OR) + blob(102, 21, OR), 109);
  var figWide = centred(path('M58,46 Q66,65 58,84', INK, 5) + blob(88, 17, OR) + path('M126,34 Q142,65 126,96', INK, 5) + blob(156, 6, OR), 91);

  /* learning part 3 */
  var figEarth = centred(ball(86, 65, 27, '#bfdbfe') + '<circle cx="70" cy="50" r="5" fill="' + RD + '"/><circle cx="102" cy="58" r="5" fill="' + RD + '"/><circle cx="82" cy="82" r="5" fill="' + RD + '"/>', 114);
  var figTiny = centred(path('M56,65 Q68,40 80,65 Q92,90 104,65', OR, 5) + ball(124, 65, 6, GN), 108);

  /* questions */
  var figC1 = card(rect(62, 36, 28, 56, '#fde68a', 1) + path('M106,36 V92', INK, 5) + ball(128, 52, 9, '#fed7aa') + rect(119, 64, 18, 28, '#86efac', 6) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figC2 = card(path('M60,92 L84,40 M112,92 L88,40', GY, 4) + '<circle cx="86" cy="50" r="6" fill="' + OR + '"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP1 = card(rect(62, 34, 34, 58, '#1e293b', 6) + rect(68, 42, 22, 36, '#e0f2fe', 1) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figP2 = card(path('M58,92 V46 H92 V92', INK, 5) + path('M108,58 Q120,38 132,58 Q144,78 156,58', OR, 5) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figP3 = card(path('M60,40 V90 M74,40 V90 M88,40 V90 M102,40 V90 M54,46 H108 M54,60 H108 M54,74 H108 M54,88 H108', GY, 3) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP4 = card(rect(60, 36, 36, 56, '#334155', 4) + ball(78, 54, 7, GY) + ball(78, 76, 11, GY) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M62,40 Q86,65 62,90', INK, 6) + ball(124, 65, 17, '#e2e8f0') + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA1 = card(path('M60,74 L112,50', '#334155', 13) + path('M84,68 L70,96 M86,68 L102,96', INK, 4) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(path('M62,40 L74,66', '#334155', 11) + blob(94, 12, BL) + blob(108, 12, BL) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA3 = card(ball(84, 65, 27, '#e2e8f0') + '<circle cx="76" cy="56" r="5" fill="' + GY + '"/><circle cx="94" cy="74" r="6" fill="' + GY + '"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M58,46 V84 M70,46 V84', BL, 4) + wall(86, 8) + fan(98), 114);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-diffraction',
    version: 1,
    minutes: 45,
    summary: q('Sóng qua khe thì toả ra, khe càng hẹp so với bước sóng càng toả rộng. Ánh sáng qua kính cũng vậy, nên kính nào cũng có giới hạn nét.', 'Waves fan out through a gap, more so when it is narrow beside the wavelength. Light does too, so any telescope has a sharpness limit.'),
    terms: [q('nhiễu xạ', 'diffraction'), q('bước sóng', 'wavelength'), q('độ phân giải', 'resolution'), q('khe hẹp', 'narrow slit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tinh Vân Optics', verified: '2026-12-27', title: q('Kính thiên văn có thấy được lá cờ trên Mặt Trăng?', 'Can a telescope see the flag on the Moon? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4z1x1ST1zTw' },
      { kind: 'video', lang: 'en', source: 'Bozeman Science', verified: '2026-12-27', title: q('Nhiễu xạ sóng (tiếng Anh)', 'Wave Diffraction'), url: 'https://www.youtube.com/watch?v=1bHipDSHVG4' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1969, người ta cắm một lá cờ trên Mặt Trăng. Từ đó tới nay, kính thiên văn mạnh nhất trên Trái Đất vẫn không chụp được nó.', 'In 1969 people planted a flag on the Moon. To this day, the strongest telescope on Earth cannot photograph it.'),
        prompt: q('Vướng ở đâu?', 'What stands in the way?'),
        figure: { svg: figHook, alt: q('Lá cờ trên Mặt Trăng.', 'A flag on the Moon.') },
        options: [
          { text: q('Lá cờ đã bay mất rồi', 'The flag has blown away') },
          { text: q('Chưa ai chịu hướng kính về phía đó', 'Nobody has pointed one that way') },
          { text: q('Ánh sáng tự nhoè khi vào kính', 'Light blurs as it enters the telescope') }
        ],
        answer: 2,
        reveal: q('Trên Mặt Trăng không có gió, và người ta ngắm nó suốt. Cái khó nằm ở ánh sáng: nó là sóng, lọt qua miệng kính thì toả ra một chút. Mỗi điểm thành một đốm nhoè. Lá cờ ở xa quá, nhỏ hơn đốm nhoè ấy cả trăm lần nên chìm mất.', 'The Moon has no wind, and people watch it all the time. The trouble is light itself: it is a wave, and it fans out a little on entering a telescope. Each point turns into a blurred spot. The flag is so far away, about a hundred times smaller than that spot, that it is lost.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-diffraction/gap-lab',
        tasks: [
          { id: 'p11df-t1', auto: true, text: q('Mở Lọt qua khe. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Through the gap. Get 4 cases right on the first guess.') },
          { id: 'p11df-t2', auto: true, text: q('Mở Nét hay nhoè. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sharp or blurry. Get 4 cases right on the first guess.') },
          { id: 'p11df-t3', auto: false, text: q('Đặt hai cục gạch trong thau nước, chừa khe hẹp. Lấy thước đẩy nhẹ cho sóng chạy vào khe. Sau khe, sóng thẳng hay cong? Kể rồi đánh dấu.', 'Stand two bricks in a basin of water with a narrow gap between. Push gently with a ruler to send waves in. Beyond the gap, are they straight or curved? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sóng qua một khe hẹp', 'A wave through a narrow gap'), items: [
              { svg: figSlit, alt: q('Sóng thẳng, bức tường có khe, sóng cong.', 'Straight waves, a wall with a gap, curved waves.'), text: q('Sóng lọt qua khe thì **toả ra hai bên**, thành những vòng cong. Đó là **nhiễu xạ**.', 'A wave passing a gap **fans out sideways** in curves. That is **diffraction**.') },
              { svg: figRatio, alt: q('Khe hẹp và khe rộng.', 'A narrow gap and a wide gap.'), text: q('Khe **cỡ bước sóng** hay hẹp hơn: toả **rất rộng**. Khe **lớn hơn nhiều**: sóng **đi thẳng**.', 'A gap **about one wavelength** or less: it spreads **very widely**. A **far larger** gap: it goes **straight on**.') },
              { svg: figDoor, alt: q('Ô cửa và những vòng sóng.', 'A doorway and curved waves.'), text: q('Tiếng nói dài **cả mét**. Ánh sáng ngắn hơn **hàng triệu lần**. Vì vậy con **nghe** mà không **thấy** người khuất sau tường.', 'Voices are **a metre or so** long. Light is **millions of times** shorter. So you **hear** but cannot **see** round a corner.') }
          ] },
          { type: 'check', question: mc('p11df-c1', 'predict',
            q('Trong phòng đang mở nhạc, cửa hé. Con đứng ngoài hành lang, khuất sau bức tường. Con nghe rõ nhất tiếng gì?', 'Music plays in a room with the door ajar. You stand in the corridor, hidden by the wall. What do you hear best?'),
            [
              [q('Tiếng chũm choẹ leng keng, vì những âm cao vút thì bao giờ cũng bay đi xa hơn cả', 'The jingling cymbals, because high notes are always the ones that fly the furthest'), q('Âm cao có bước sóng dài hay ngắn so với khe cửa?', 'Is a high note’s wavelength long or short beside the gap?')],
              [q('Tiếng trống trầm', 'The deep drum'), q('Bước sóng dài hơn khe cửa nên loang ra hành lang.', 'Its wavelength is longer than the gap, so it fans out.'), true],
              [q('Mọi thứ đều nhau', 'All the same'), q('Con đứng ngoài quán karaoke nghe thấy gì trước?', 'What do you hear first outside a karaoke bar?')],
              [q('Không nghe được gì cả vì con không nhìn thấy cái loa, mà không thấy thì không nghe', 'Nothing at all, since you cannot see the speaker, and what you cannot see is silent'), q('Mẹ gọi từ phòng bên con có nghe không?', 'Can you hear Mum call from the next room?')]
            ],
            q('Âm trầm còn xuyên tường tốt hơn. Vì vậy hàng xóm mở nhạc thì con chỉ nghe tiếng bùm bùm.', 'Deep notes also pass through walls better. So all you get of the neighbours’ music is the thump.'),
            { svg: figC1, alt: q('Người đứng khuất sau tường.', 'Someone hidden behind a wall.') }) },
          { type: 'chain', title: q('Ánh sáng qua miệng kính', 'Light through a telescope’s mouth'), items: [
              { svg: figBlob, alt: q('Một điểm thành một đốm.', 'A point becomes a spot.'), text: q('Miệng kính cũng là một **cái khe tròn**. Một điểm sáng đi qua, ra thành một **đốm nhỏ**.', 'A telescope’s mouth is a **round gap** too. A point of light comes out as a **small spot**.') },
              { svg: figMerge, alt: q('Hai đốm chồng nhau.', 'Two spots overlapping.'), text: q('Hai điểm sát nhau cho hai đốm **đè lên nhau**: không còn **phân biệt** được. Đó là giới hạn **độ phân giải**.', 'Two close points give spots that **overlap** and cannot be **told apart**. That is the limit of **resolution**.') },
              { svg: figWide, alt: q('Gương nhỏ đốm to, gương lớn đốm nhỏ.', 'Small mirror, big spot; large mirror, small spot.'), text: q('**Gương càng rộng**, đốm **càng nhỏ**. Bước sóng **càng ngắn**, đốm cũng càng nhỏ.', 'The **wider the mirror**, the **smaller** the spot. A **shorter wavelength** shrinks it too.') }
          ] },
          { type: 'check', question: mc('p11df-c2', 'explain',
            q('Đêm, một chiếc xe hơi ở rất xa. Con thấy một đốm sáng. Xe tới gần, đốm tách thành hai đèn. Vì sao?', 'At night a car is very far off. You see one spot of light. As it nears, the spot splits into two lamps. Why?'),
            [
              [q('Tài xế bật thêm đèn', 'The driver turns on another lamp'), q('Xe nào cũng vậy thì có phải do tài xế không?', 'It happens with every car. Is it the driver?')],
              [q('Mắt con mỏi', 'Your eyes are tired'), q('Mắt mỏi thì sao xe tới gần lại hết?', 'Then why does it stop as the car nears?')],
              [q('Lúc xa, hai đốm trong mắt chồng lên nhau', 'Far off, the two spots in your eye overlap'), q('Hai đèn quá sát thì mắt không tách nổi.', 'Lamps too close together cannot be told apart.'), true],
              [q('Ánh sáng từ hai đèn hút nhau lúc ở xa, tới gần thì chúng đẩy nhau nên mới tách ra', 'Light from the two lamps attracts while far away, and then repels once it is close'), q('Hai tia đèn pin cắt nhau có hút nhau không?', 'Do two crossing torch beams pull on each other?')]
            ],
            q('Mắt người tốt tách được hai đèn xe ở cỡ vài cây số. Diều hâu có mắt sắc hơn nhiều nên thấy con chuột từ trên cao.', 'Good eyes separate two car lamps a few kilometres off. A hawk’s sharper eyes spot a mouse from high up.'),
            { svg: figC2, alt: q('Con đường đêm và một đốm sáng.', 'A night road and a spot of light.') }) },
          { type: 'chain', title: q('Lách qua giới hạn', 'Getting round the limit'), items: [
              { svg: figEarth, alt: q('Ba chấm đỏ trên Trái Đất.', 'Three red dots on the Earth.'), text: q('Ghép nhiều **chảo thu sóng** khắp Trái Đất, người ta được một cái kính **rộng bằng cả địa cầu**: chụp được **lỗ đen**.', 'Joining **radio dishes** round the world makes a telescope **as wide as the Earth**: it photographed a **black hole**.') },
              { svg: figTiny, alt: q('Sóng ánh sáng to hơn con virus.', 'A light wave larger than a virus.'), text: q('Virus **nhỏ hơn bước sóng ánh sáng**. Muốn thấy phải dùng **chùm electron**, có bước sóng **ngắn hơn nhiều**.', 'Viruses are **smaller than a light wavelength**. To see them we use **electron beams**, whose waves are **far shorter**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Từ mặt đất, không khí lung linh còn làm hình nhoè thêm. Bài chỉ kể phần nhoè do ánh sáng là sóng.', 'From the ground, shimmering air blurs the view further. This tells just the blur due to light being a wave.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khe rộng gấp mấy lần bước sóng?', 'Ask: how many wavelengths wide is the gap?') },
        keyPoints: [
          { svg: figSlit, alt: q('Sóng qua khe.', 'A wave through a gap.'), text: q('Sóng qua khe hẹp thì toả ra.', 'A wave fans out through a narrow gap.') },
          { svg: figRatio, alt: q('Khe hẹp, khe rộng.', 'Narrow and wide gaps.'), text: q('So khe với bước sóng để biết toả nhiều hay ít.', 'Compare gap and wavelength to judge the spread.') },
          { svg: figWide, alt: q('Gương nhỏ, gương lớn.', 'Small and large mirrors.'), text: q('Kính rộng hơn thì hình nét hơn.', 'A wider telescope gives a sharper picture.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết tốc độ bằng bước sóng nhân tần số. Bài này lấy bước sóng ra so với cái khe.', 'You know speed is wavelength times frequency. This lesson sets the wavelength beside a gap.') },
          { lesson: 'p11-interference', note: q('Con đã biết ánh sáng qua hai khe cho vân sáng, tối. Chính vì mỗi khe làm ánh sáng toả ra nên chúng mới gặp nhau.', 'You know light through two slits makes bright and dark bands. They meet just because each slit makes light fan out.') }
        ]
      },
      practice: {
        questions: [
          mc('p11df-p1', 'find-error',
            q('Bạn con khoe: “Điện thoại mình zoom một trăm lần, chữ nhỏ cỡ nào ở xa cũng đọc được!” Nhầm ở đâu?', 'Your friend boasts, “My phone zooms a hundred times, so I can read any tiny writing far away!” Where is the slip?'),
            [
              [q('Điện thoại nào cũng chỉ được zoom tối đa mười lần, quá nữa là ống kính bị cháy ngay', 'No phone may zoom more than ten times, and beyond that the lens burns out right away'), q('Zoom trên màn hình có làm nóng ống kính không?', 'Does zooming on a screen heat the lens?')],
              [q('Không nhầm, zoom càng lớn càng nét', 'No slip: more zoom, more detail'), q('Kéo to một tấm hình mờ thì nó nét lên không?', 'Does a blurry photo sharpen when stretched?')],
              [q('Zoom chỉ dùng được ban ngày', 'Zoom works just by day'), q('Ban ngày thì chữ xa có rõ hết không?', 'Is all far writing clear by day?')],
              [q('Ống kính nhỏ nên hình nhoè sẵn, phóng lên vẫn nhoè', 'A small lens blurs from the start; bigger is still blurry'), q('Phần mềm có thể đoán thêm nét, nhưng đó là đoán.', 'Software may guess extra detail, but it is a guess.'), true]
            ],
            q('Vì vậy máy chụp chim, chụp thể thao có ống kính to như cái ly bia. To để gom sáng và để nét.', 'That is why cameras for birds and sport have lenses as big as mugs: to gather light and to stay sharp.'),
            { svg: figP1, alt: q('Một chiếc điện thoại.', 'A phone.') }),
          mc('p11df-p2', 'what-if',
            q('Nếu ánh sáng có bước sóng dài cỡ một mét như tiếng nói thì sao?', 'What if light had a wavelength of about a metre, like a voice?'),
            [
              [q('Mọi vật sẽ có màu đỏ rực', 'Everything would glow red'), q('Mắt có bắt được sóng dài như vậy không?', 'Could an eye catch waves so long?')],
              [q('Trời sẽ tối đen', 'The sky would go black'), q('Mặt Trời có ngừng gửi sóng tới không?', 'Would the Sun stop sending waves?')],
              [q('Nó vòng qua góc nhà, hình thì nhoè nhoẹt', 'It would bend round corners, but images would be a blur'), q('Mất bóng rõ nét, mất luôn chữ trên trang giấy.', 'Gone are sharp shadows, and print on a page too.'), true],
              [q('Ánh sáng sẽ đi nhanh hơn nhiều lần nên đèn vừa bật là cả thành phố cùng sáng một lúc', 'Light would go many times faster, so one lamp switched on would light up the whole city'), q('Bước sóng dài hơn có làm sóng nhanh hơn không?', 'Does a longer wave travel faster in empty space?')]
            ],
            q('Sóng radio chính là ánh sáng có bước sóng dài như thế. Nhờ vậy con ngồi sau nhà cao tầng vẫn bắt được đài.', 'Radio waves are just such long-wave light. That is why you still get a station behind a tall building.'),
            { svg: figP2, alt: q('Góc nhà và một sóng dài.', 'A corner and a long wave.') }),
          mc('p11df-p3', 'explain',
            q('Con nhìn ngọn đèn đường ở xa xuyên qua tấm màn voan mỏng. Quanh ngọn đèn hiện thêm nhiều đốm sáng xếp thành chữ thập. Vì sao?', 'You look at a distant street lamp through a thin voile curtain. More spots of light appear round it in a cross. Why?'),
            [
              [q('Vì trên màn có dính bụi và mỗi hạt bụi là một cái gương nhỏ phản chiếu lại ngọn đèn', 'Because dust sits on the curtain, and each speck is a small mirror that shows the lamp'), q('Giặt màn sạch rồi nhìn lại, chữ thập còn không?', 'Wash the curtain. Does the cross remain?')],
              [q('Vì ánh sáng lọt giữa các sợi vải rồi toả ra', 'Because light passes between the threads and fans out'), q('Sợi dệt dọc và ngang nên đốm xếp chữ thập.', 'Threads run two ways, so the spots form a cross.'), true],
              [q('Vì đèn sắp hỏng', 'Because the lamp is failing'), q('Bỏ màn ra thì đèn trông thế nào?', 'How does it look without the curtain?')],
              [q('Vì mắt bị cận', 'Because of short sight'), q('Người mắt tốt nhìn có thấy không?', 'Do people with good eyes see it?')]
            ],
            q('Xoay tấm màn, chữ thập xoay theo. Nhìn đèn xa thôi, đừng bao giờ làm vậy với Mặt Trời.', 'Turn the curtain and the cross turns with it. Use a distant lamp, never the Sun.'),
            { svg: figP3, alt: q('Tấm vải dệt thưa.', 'A loosely woven cloth.') }),
          {
            id: 'p11df-p4', type: 'numeric', kind: 'compute',
            prompt: q('Âm thanh đi 340 m mỗi giây. Một chiếc loa trầm rung 170 lần mỗi giây. Bước sóng của tiếng ấy dài mấy mét?', 'Sound travels 340 m each second. A bass speaker shakes 170 times each second. How many metres long is that sound’s wavelength?'),
            figure: { svg: figP4, alt: q('Chiếc loa.', 'A speaker.') },
            answer: 2, tolerance: 0, unit: q('mét', 'metres'),
            commonErrors: [
              { value: 0.5, feedback: q('Con chia ngược rồi. Lấy quãng đường chia cho số sóng.', 'You divided the wrong way round. Share the distance among the waves.') },
              { value: 170, feedback: q('Con đã trừ. Trong một giây có mấy sóng xếp trên quãng đường ấy?', 'You subtracted. How many waves share that distance in a second?') }
            ],
            wrongFeedback: q('Một giây, bấy nhiêu sóng nối đuôi nhau trên quãng đường ấy.', 'In one second, that many waves line up along that distance.'),
            hint: q('Lấy 340 chia cho 170.', 'Divide 340 by 170.'),
            explain: q('340 : 170 = 2 m. Cửa phòng rộng chưa tới 1 m, nên tiếng này loang gần như khắp phía.', '340 ÷ 170 = 2 m. A door is under 1 m wide, so this sound fans out almost every way.')
          },
          {
            id: 'p11df-p5', type: 'order', kind: 'predict',
            prompt: q('Vì sao hai ngôi sao sát nhau lại ra một chấm trong ảnh? Xếp thứ tự.', 'How do two close stars become one dot in a photo? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh sáng hai ngôi sao cùng tới gương kính', 'Light from both stars reaches the mirror') },
              { text: q('Gương nhỏ làm mỗi ngôi sao nhoè thành một đốm', 'The small mirror smears each star into a spot') },
              { text: q('Hai đốm nhoè đè lên nhau', 'The two smeared spots overlap') },
              { text: q('Máy ảnh chỉ ghi được một chấm', 'The camera records just one dot') }
            ],
            wrongFeedback: q('Phải nhoè ra trước thì mới đè lên nhau.', 'They must smear before they overlap.'),
            hint: q('Tới, nhoè, đè, ghi.', 'Arrive, smear, overlap, record.'),
            explain: q('Nhiều “ngôi sao” hoá ra là hai, ba sao quay quanh nhau. Kính to hơn mới tách được chúng.', 'Many a “star” turns out to be two or three circling each other. It takes a larger telescope to split them.')
          },
          mc('p11df-p6', 'compute',
            q('Gương Hubble rộng 2,4 m. Trong điều kiện lí tưởng, trên Mặt Trăng nó chỉ thấy vật từ 100 m trở lên. Muốn thấy vật 1 m thì gương phải rộng bao nhiêu?', 'Hubble’s mirror is 2.4 m wide. At its ideal best it sees things on the Moon from 100 m up. How wide must a mirror be to see something 1 m across?'),
            [
              [q('240 m', '240 m'), q('Vật nhỏ đi 100 lần thì gương phải rộng gấp 100.', 'A hundred times smaller needs a hundred times wider.'), true],
              [q('100 m', '100 m'), q('Đó là cỡ vật thấy được, chưa phải cỡ gương.', 'That is the size it can see, not the mirror.')],
              [q('24 m', '24 m'), q('Con mới nhân 10. Từ 100 xuống 1 là mấy lần?', 'You multiplied by 10. How many times is 100 down to 1?')],
              [q('97,6 m', '97.6 m'), q('Con đã trừ. Ở đây gấp bao nhiêu lần mới đúng.', 'You subtracted. Think in how many times instead.')]
            ],
            q('Gương lớn nhất đang xây rộng 39 m. Chưa ai làm nổi tấm gương to hơn hai sân bóng đá.', 'The largest mirror being built is 39 m wide. Nobody can yet make one longer than two football pitches.'),
            { svg: figP6, alt: q('Tấm gương và Mặt Trăng.', 'A mirror and the Moon.') })
        ]
      },
      apply: {
        intro: q('Kính rao trên mạng, đầu bút lông, và câu hỏi của ông.', 'A telescope ad, a marker tip, and Grandpa’s question.'),
        questions: [
          mc('p11df-a1', 'real-world',
            q('Trên mạng rao kính thiên văn 300 nghìn: “Phóng to 1000 lần, thấy rõ mọi hành tinh!” Con đang để dành tiền mua. Con làm gì?', 'Online, a telescope for 300 thousand dong claims “1000 times zoom, see every planet clearly!” You are saving up for one. What do you do?'),
            [
              [q('Hỏi ống kính rộng mấy phân trước khi tin', 'Ask how many centimetres wide the lens is'), q('Độ rộng quyết định độ nét, số lần phóng thì không.', 'Width decides sharpness; the zoom number does not.'), true],
              [q('Mua ngay, vì phóng to 1000 lần thì chắc chắn phải nhìn rõ hơn loại chỉ có 50 lần rồi', 'Buy it at once, as 1000 times is sure to show more than one that has just 50 times'), q('Kéo to một hình nhoè thì được gì?', 'What do you gain by stretching a blur?')],
              [q('Mua hai cái cho chắc', 'Buy two to be safe'), q('Hai cái cùng kém thì có nét hơn không?', 'Are two poor ones any sharper?')],
              [q('Để ngắm Mặt Trời ban ngày', 'Get it to watch the Sun by day'), q('Chuyện gì xảy ra với mắt?', 'What would happen to your eyes?')]
            ],
            q('Muốn bắt đầu, một ống nhòm tốt cũng thấy được mặt trăng của sao Mộc. Tuyệt đối không hướng ống nhòm hay kính về phía Mặt Trời.', 'To begin with, good binoculars already show Jupiter’s moons. Never point binoculars or a telescope at the Sun.'),
            { svg: figA1, alt: q('Chiếc kính thiên văn.', 'A telescope.') }),
          mc('p11df-a2', 'connect',
            q('Con chấm hai chấm sát nhau bằng bút lông dầu đầu to, chúng dính thành một vết. Đổi sang bút kim thì ra hai chấm rời. Giống điều gì trong bài?', 'You make two dots close together with a fat marker and they merge into one blot. With a fine pen they stay apart. What in the lesson is this like?'),
            [
              [q('Tiếng nhạc vọng ra hành lang', 'Music reaching the corridor'), q('Ở đây có sóng nào đi vòng không?', 'Is any wave going round a corner here?')],
              [q('Sóng biển vào cảng', 'Waves entering a harbour'), q('Con đang nói chuyện khe hẹp hay chuyện đầu bút?', 'Is this about a gap, or a pen tip?')],
              [q('Chữ thập sau màn', 'The cross behind a curtain'), q('Có tấm vải nào ở đây không?', 'Is there any cloth here?')],
              [q('Kính rộng cho đốm sáng nhỏ nên hai điểm sát nhau vẫn tách ra', 'A wide mirror gives small spots, so two close points still show apart'), q('Đốm nhỏ thì mới vẽ được chi tiết nhỏ.', 'Small spots are what draw small details.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mực loang ra vì giấy hút. Còn ánh sáng nhoè vì nó là sóng, kính hoàn hảo tới đâu cũng vậy.', 'The picture breaks at one point: ink spreads because paper soaks it up. Light blurs because it is a wave, however perfect the glass.'),
            { svg: figA2, alt: q('Đầu bút và hai chấm mực.', 'A pen tip and two ink dots.') }),
          {
            id: 'p11df-a3', type: 'open', kind: 'explain',
            prompt: q('Ông xem phim rồi bảo: “Kính to vậy mà không chụp nổi lá cờ. Chắc người ta có lên Mặt Trăng đâu!” Con nói gì với ông?', 'After a film Grandpa says, “Such huge telescopes, yet no photo of the flag. I bet they never went to the Moon!” What do you say?'),
            figure: { svg: figA3, alt: q('Mặt Trăng.', 'The Moon.') },
            points: [
              q('Khen câu hỏi của ông hợp lí.', 'Say that Grandpa’s question is a fair one.'),
              q('Giải thích: gương phải rộng cả trăm mét mới đủ.', 'Explain that it needs a mirror hundreds of metres wide.'),
              q('Kể: tàu bay quanh Mặt Trăng đã chụp được.', 'Tell of the craft circling the Moon that did photograph it.')
            ],
            model: q('Ông hỏi hay thiệt, con cũng từng thắc mắc y vậy. Lá cờ ở xa quá, muốn thấy từ đây thì gương phải rộng cỡ hai sân bóng, chưa ai làm nổi. Nhưng có con tàu bay sát Mặt Trăng chụp được chỗ hạ cánh rồi. Để con mở hình, hai ông cháu mình tìm vết chân nha.', 'Good question, Grandpa; I wondered that too. The flag is so far away that a mirror here would need to be about two football pitches wide. But a craft flying close to the Moon has photographed the landing sites. Let me find the pictures and we can look for the tracks together.'),
            explain: q('Lại gần thì khỏi cần kính to. Tàu ấy bay cách mặt đất Mặt Trăng vài chục cây số, chụp được cả lối mòn do phi hành gia đi.', 'Get close and you need no giant mirror. That craft flew a few dozen kilometres up and caught even the paths the astronauts walked.')
          }
        ],
        mission: q('Mở nhạc trong phòng, khép cửa còn hé một gang tay. Đi dọc hành lang, ghi lại chỗ nào hết nghe tiếng hát, chỗ nào hết nghe tiếng trống. Vẽ thành sơ đồ.', 'Play music in a room with the door a hand’s width open. Walk along the corridor and note where the singing fades and where the drum fades. Draw a map of it.')
      },
      review: {
        cards: [
          { id: 'p11df-r1', front: q('Nhiễu xạ là gì?', 'What is diffraction?'), back: q('Sóng toả ra khi qua khe hay qua mép vật.', 'Waves fanning out past a gap or an edge.') },
          { id: 'p11df-r2', front: q('Khi nào sóng toả rộng nhất?', 'When does a wave spread most?'), back: q('Khi khe cỡ bước sóng hay hẹp hơn.', 'When the gap is about one wavelength or less.') },
          { id: 'p11df-r3', front: q('Vì sao nghe mà không thấy người sau góc tường?', 'Why can you hear but not see someone round a corner?'), back: q('Âm có bước sóng dài, ánh sáng rất ngắn.', 'Sound has long waves; light’s are tiny.') },
          { id: 'p11df-r4', front: q('Muốn hình nét hơn thì làm gì?', 'How do you get a sharper picture?'), back: q('Dùng gương rộng hơn hay bước sóng ngắn hơn.', 'Use a wider mirror or a shorter wavelength.') },
          { id: 'p11df-r5', front: q('Vì sao kính hiển vi thường không thấy virus?', 'Why can an ordinary microscope not show viruses?'), back: q('Virus nhỏ hơn bước sóng ánh sáng.', 'They are smaller than light’s wavelength.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
