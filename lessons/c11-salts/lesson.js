/* Lesson: c11-salts — Thuyết Brønsted–Lowry, thuỷ phân muối, hệ đệm (Hoá học 11). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-salts/lean-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', WT = '#bae6fd';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shape(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function cup(x, c) { return shape('M' + (x - 22) + ',52 L' + (x - 17) + ',100 H' + (x + 17) + ' L' + (x + 22) + ',52 Z', c) + path('M' + (x - 25) + ',30 L' + (x - 17) + ',100 M' + (x + 25) + ',30 L' + (x + 17) + ',100', INK, 3); }
  function fish(x, y, c) { return shape('M' + (x - 16) + ',' + y + ' Q' + x + ',' + (y - 15) + ' ' + (x + 16) + ',' + y + ' L' + (x + 27) + ',' + (y - 9) + ' V' + (y + 9) + ' L' + (x + 16) + ',' + y + ' Q' + x + ',' + (y + 15) + ' ' + (x - 16) + ',' + y + ' Z', c) + ball(x - 7, y - 2, 1, INK); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<rect x="44" y="50" width="104" height="48" fill="#e0f2fe"/>' + path('M44,48 Q57,40 70,48 Q83,56 96,48 Q109,40 122,48 Q135,56 148,48', BL, 4) + path('M44,100 H148', '#92400e', 7) + sep(168) + fish(204, 64, '#fdba74') + path('M186,90 L232,38', RD, 6) + sep(252) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figGive = centred(ball(66, 64, 17, '#fecaca') + arr(88, 126, 64, INK) + ball(148, 64, 17, '#bfdbfe') + sep(180) + big(212, 74, 'H⁺', RD, 30), 62);
  var figPair = centred(big(82, 74, 'NH₄⁺', RD, 28) + sep(126) + arr(140, 166, 52, INK) + path('M166,78 H140 M148,71 L140,78 L148,85', INK, 4) + sep(180) + big(218, 74, 'NH₃', BL, 28), 53);
  var figWeak = centred(big(76, 74, 'Cl⁻', INK, 28) + sep(112) + path('M130,64 H160', '#94a3b8', 6) + sep(178) + big(233, 74, 'CO₃²⁻', BL, 28) + sep(290) + big(324, 74, 'H⁺', RD, 28), 2);

  /* learning part 2 */
  var figBase = centred(big(82, 74, 'CO₃²⁻', BL, 28) + sep(140) + cup(178, '#86efac') + sep(216) + big(256, 74, 'OH⁻', BL, 28), 37);
  var figAcid = centred(big(76, 74, 'Al³⁺', RD, 28) + sep(126) + cup(164, '#fca5a5') + sep(202) + big(238, 74, 'H⁺', RD, 28), 49);
  var figCalm = centred(big(76, 74, 'Na⁺', INK, 28) + sep(114) + big(152, 74, 'Cl⁻', INK, 28) + sep(190) + cup(228, '#c4b5fd'), 47);

  /* where you meet it */
  var figAlum = centred(cup(74, '#d6a35c') + sep(110) + ball(136, 52, 9, '#fff') + ball(152, 60, 9, '#fff') + ball(138, 70, 9, '#fff') + ball(154, 78, 4, '#92400e') + ball(126, 84, 4, '#92400e') + sep(176) + cup(214, WT) + path('M200,97 H228', '#92400e', 5), 56);
  var figBuffer = card('<path d="M66,34 Q84,62 77,78 Q66,90 55,78 Q48,62 66,34 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + sep(100) + path('M124,64 H196 M160,64 V98 M144,98 H176', INK, 5) + ball(130, 50, 11, '#fecaca') + ball(190, 50, 11, '#bfdbfe') + sep(218) + tick(250, 62), 126);

  /* questions */
  var figC1 = card(cup(76, '#c4b5fd') + sep(114) + cup(152, '#86efac') + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(cup(74, '#fca5a5') + sep(110) + path('M124,64 H144 M134,54 V74', INK, 5) + sep(158) + cup(194, '#86efac') + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(cup(74, '#c4b5fd') + sep(110) + cup(146, '#c4b5fd') + sep(182) + cup(218, '#c4b5fd') + sep(254) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ball(78, 34, 9, '#fcd9b6') + path('M78,44 L70,70 L84,82 L76,102 M70,70 L52,84 M76,52 L94,60 M76,52 L58,58', INK, 5) + sep(114) + '<path d="M142,34 Q160,62 153,78 Q142,90 131,78 Q124,62 142,34 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(shape('M44,98 Q72,40 100,98 Z', '#cbd5e1') + ball(64, 86, 2, INK) + ball(80, 80, 2, INK) + sep(118) + '<ellipse cx="158" cy="72" rx="26" ry="18" fill="#fff" stroke="' + INK + '" stroke-width="3"/><ellipse cx="158" cy="72" rx="14" ry="9" fill="#fde047"/>' + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(shape('M44,60 H122 L112,98 H54 Z', WT) + sep(140) + shape('M158,44 H194 L200,100 H152 Z', '#fff') + path('M162,44 L168,32 H184 L190,44', INK, 3) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(big(76, 74, 'Al³⁺', RD, 28) + sep(126) + arr(138, 164, 64, INK) + sep(176) + big(212, 74, 'H⁺', RD, 28) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M50,102 V48 H88 V62', '#475569', 9) + '<path d="M88,70 Q95,82 88,88 Q81,82 88,70 Z" fill="' + BL + '"/>' + sep(112) + cup(150, '#e0f2fe') + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(rect(48, 44, 66, 38, '#86efac', 3) + ball(81, 63, 10, '#fff') + sep(132) + ball(156, 50, 10, '#fde047') + ball(182, 50, 10, '#fde047') + ball(156, 78, 10, '#fde047') + ball(182, 78, 10, '#fde047') + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(56, 26, 20, 12, '#334155', 2) + shape('M56,38 H76 Q86,44 86,54 V102 H46 V54 Q46,44 56,38 Z', '#93c5fd') + sep(106) + '<path d="M138,34 Q156,62 149,78 Q138,90 127,78 Q120,62 138,34 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(76, 74, 'H⁺', RD, 28) + sep(110) + path('M126,64 H198 M162,64 V98 M146,98 H178', INK, 5) + ball(132, 50, 11, '#fecaca') + ball(192, 50, 11, '#bfdbfe') + sep(218) + tick(250, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-salts',
    version: 1,
    minutes: 45,
    summary: q('Muối sinh từ một bên yếu thì ion của nó phản ứng với nước, làm nước chua hay kiềm. Hệ đệm giữ cho pH gần như không đổi.', 'When a salt has a weak parent, its ions react with water and tip it acidic or alkaline. A buffer keeps pH almost steady.'),
    terms: [q('thuyết Brønsted–Lowry', 'Brønsted–Lowry theory'), q('sự thuỷ phân', 'hydrolysis'), q('base liên hợp', 'conjugate base'), q('hệ đệm', 'buffer')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Tuyền hoá L.A', verified: '2026-12-27', title: q('Hoá 11: Sự thuỷ phân của muối', 'Grade 11: hydrolysis of salts (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dIFn6cXt878' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-12-27', title: q('Muối làm nước chua hay kiềm (tiếng Anh)', 'Acid–base properties of salts'), url: 'https://www.youtube.com/watch?v=EDvtwQLJzEg' }
    ],
    steps: {
      hook: {
        scenario: q('Đầu mùa mưa, có những con kênh miền Tây nước trong vắt, nhìn thấy tận đáy. Vậy mà cá tôm gần như không còn con nào.', 'As the rains begin, some canals in the Mekong Delta run crystal clear, right to the bottom. Yet hardly a fish or shrimp is left.'),
        prompt: q('Nước trong thế, sao cá bỏ đi?', 'The water is so clear. Why did the fish go?'),
        figure: { svg: figHook, alt: q('Dòng kênh trong và con cá bị gạch.', 'A clear canal and a crossed-out fish.') },
        options: [
          { text: q('Nước sạch quá nên không có gì ăn', 'Too clean, with nothing to eat') },
          { text: q('Nước chua vì muối trong đất phèn', 'Sour, from salts in the soil') },
          { text: q('Nước mưa lạnh làm cá sợ', 'Cold rain scares fish off') }
        ],
        answer: 2,
        reveal: q('Mưa rửa acid và muối nhôm từ đất phèn xuống kênh. Ion nhôm giành OH của nước, để lại H⁺, nên nước càng chua, có lúc pH dưới 5. Cũng chính nhôm làm bùn dính lại thành cục rồi chìm. Vì vậy nước mới trong. Trong mà cá không sống nổi.', 'Rain washes acid and aluminium salts out of the soil into the canal. Aluminium ions grab OH from water and leave H⁺, so it grows more sour, at times below pH 5. The same aluminium clumps the mud and sinks it. That is why it is clear. Clear, yet fish cannot live there.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-salts/lean-lab',
        tasks: [
          { id: 'c11sa-t1', auto: true, text: q('Mở Nước nghiêng bên nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way water leans. Get 4 cases right on the first guess.') },
          { id: 'c11sa-t2', auto: true, text: q('Mở Ai cho, ai nhận. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gives, who takes. Get 4 cases right on the first guess.') },
          { id: 'c11sa-t3', auto: false, text: q('Tìm trong bếp ba thứ: một thứ chua, một thứ trung tính, một thứ kiềm. Làm xong thì đánh dấu.', 'Find three things in the kitchen: one sour, one neutral, one alkaline. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cho và nhận H⁺', 'Giving and taking H⁺'), items: [
              { svg: figGive, alt: q('Một bên cho, một bên nhận H⁺.', 'One gives, one takes H⁺.'), text: q('**Thuyết Brønsted–Lowry**: **acid** là chất **cho H⁺**, **base** là chất **nhận H⁺**.', '**Brønsted–Lowry**: an **acid gives H⁺**, a **base takes H⁺**.') },
              { svg: figPair, alt: q('NH₄⁺ và NH₃ đổi qua lại.', 'NH₄⁺ and NH₃ changing back and forth.'), text: q('Cho H⁺ xong, acid thành **base liên hợp**. NH₄⁺ mất H⁺ thành **NH₃**, và có thể **lấy lại**.', 'After giving H⁺, an acid becomes its **conjugate base**. NH₄⁺ turns into **NH₃**, which can **take it back**.') },
              { svg: figWeak, alt: q('Cl⁻ dửng dưng, CO₃²⁻ muốn H⁺.', 'Cl⁻ does not care, CO₃²⁻ wants H⁺.'), text: q('Acid **mạnh** cho luôn, nên Cl⁻ **không đòi lại**. Acid **yếu** thì tiếc, nên CO₃²⁻ **giành H⁺**.', 'A **strong** acid gives for good, so Cl⁻ **wants nothing back**. A **weak** one holds on, so CO₃²⁻ **grabs H⁺**.') }
          ] },
          { type: 'check', question: mc('c11sa-c1', 'explain',
            q('Nước muối ăn trung tính. Natri acetate cũng là muối, sinh từ giấm và xút, vậy mà nước của nó kiềm nhẹ. Vì sao?', 'Salt water is neutral. Sodium acetate is a salt too, made from vinegar and caustic soda, yet its water is slightly alkaline. Why?'),
            [
              [q('Trong muối ấy còn sót lại một ít xút', 'Some caustic soda is left over inside the salt'), q('Muối tinh khiết hoàn toàn mà vẫn kiềm thì sao?', 'What if the salt is perfectly pure and still alkaline?')],
              [q('Acetate lấy bớt H⁺ của nước, để lại OH⁻', 'Acetate takes some H⁺ from water, leaving OH⁻'), q('Giấm là acid yếu nên phần còn lại vẫn thèm H⁺.', 'Vinegar is a weak acid, so what is left still wants H⁺.'), true],
              [q('Ion natri tự nhả ra OH⁻ khi gặp nước', 'Sodium ions let out OH⁻ when they meet water'), q('Muối ăn cũng có natri, sao nó không kiềm?', 'Table salt has sodium too. Is it alkaline?')],
              [q('Giấm bay hơi hết, chỉ còn xút ở lại trong nước', 'The vinegar evaporates and leaves caustic soda behind in the water'), q('Vừa pha xong đã kiềm rồi, giấm kịp bay chưa?', 'It is alkaline at once: had vinegar time to leave?')]
            ],
            q('Chỉ một phần rất nhỏ acetate làm việc này. Vậy cũng đủ cho giấy chỉ thị đổi màu.', 'Just a tiny share of the acetate does this. Even so, indicator paper changes colour.'),
            { svg: figC1, alt: q('Hai ly nước khác màu chỉ thị.', 'Two cups with different indicator colours.') }) },
          { type: 'chain', title: q('Muối làm đổi nước', 'Salts tip water'), items: [
              { svg: figBase, alt: q('CO₃²⁻, ly xanh, OH⁻.', 'CO₃²⁻, a green cup, OH⁻.'), text: q('CO₃²⁻ lấy H⁺ của nước, **để lại OH⁻**. Nước soda, nước tro vì vậy **kiềm**.', 'CO₃²⁻ takes H⁺ from water and **leaves OH⁻**. So soda water and ash water are **alkaline**.') },
              { svg: figAcid, alt: q('Al³⁺, ly đỏ, H⁺.', 'Al³⁺, a red cup, H⁺.'), text: q('Al³⁺, Fe³⁺ giữ lấy OH của nước, **để lại H⁺**. Nước phèn vì vậy **chua**.', 'Al³⁺ and Fe³⁺ hold on to OH from water and **leave H⁺**. So alum water is **acidic**.') },
              { svg: figCalm, alt: q('Na⁺, Cl⁻, ly tím.', 'Na⁺, Cl⁻, a purple cup.'), text: q('Na⁺ và Cl⁻ **không đụng tới nước**, nên nước muối ăn **trung tính**.', 'Na⁺ and Cl⁻ **leave water alone**, so salt water is **neutral**.') }
          ] },
          { type: 'check', question: mc('c11sa-c2', 'predict',
            q('Nước phèn nhôm thì chua. Nước soda Na₂CO₃ thì kiềm. Rót hai ly vào nhau, con thấy gì?', 'Alum water is acidic. Washing soda (Na₂CO₃) water is alkaline. You pour the two together. What do you see?'),
            [
              [q('Không có gì, vì hai muối không phản ứng', 'Nothing, as the two salts do not react'), q('Một bên thừa H⁺, một bên thừa OH⁻, chúng để yên nhau sao?', 'One has spare H⁺, the other spare OH⁻. Do they ignore each other?')],
              [q('Nước đỏ như máu và nóng rực lên', 'It turns blood red and burning hot'), q('Trong hai ly có chất nào màu đỏ không?', 'Is there anything red in either cup?')],
              [q('Sủi bọt, và nổi cợn trắng như thạch', 'Fizzing, and white jelly-like flakes'), q('Bọt là CO₂, cợn trắng là Al(OH)₃.', 'The bubbles are CO₂, the flakes Al(OH)₃.'), true],
              [q('Nước đông cứng lại thành đá lạnh', 'It freezes into a block of cold ice'), q('Có cái gì lấy nhiệt đi nhiều đến vậy không?', 'Would anything take away so much heat?')]
            ],
            q('Bình chữa cháy bọt đời cũ làm đúng như vậy: phèn nhôm gặp NaHCO₃, bọt dính trùm lên lửa.', 'Old foam extinguishers worked just so: alum met NaHCO₃, and sticky foam smothered the fire.'),
            { svg: figC2, alt: q('Ly màu đỏ cộng ly màu xanh.', 'A red cup plus a green cup.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figAlum, alt: q('Nước đục, cục keo trắng, nước trong.', 'Muddy water, white jelly, clear water.'), text: q('**Phèn chua**: Al³⁺ gặp nước thành **keo Al(OH)₃**, dính lấy bùn mà chìm.', '**Alum**: Al³⁺ and water make **Al(OH)₃ jelly**, which sticks to mud and sinks.') },
              { svg: figBuffer, alt: q('Giọt máu và cái cân thăng bằng.', 'A drop of blood and a level balance.'), text: q('**Hệ đệm** trong máu: H₂CO₃ sẵn sàng **cho**, HCO₃⁻ sẵn sàng **nhận**, nên pH **gần như đứng yên**.', 'The **buffer** in blood: H₂CO₃ ready to **give**, HCO₃⁻ ready to **take**, so pH **hardly moves**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ ion nhôm đứng một mình. Thật ra nó ôm sáu phân tử nước, nhả H⁺ từng bước, và phần lớn chưa nhả.', 'Aluminium ions are shown alone. Really each hugs six water molecules and lets H⁺ go in steps; most have not yet.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ion này cho H⁺, nhận H⁺, hay đứng yên?', 'Ask: does this ion give H⁺, take it, or do nothing?') },
        keyPoints: [
          { svg: figGive, alt: q('Acid cho H⁺, base nhận H⁺.', 'Acids give H⁺, bases take it.'), text: q('Ion cũng làm acid, base được.', 'Ions can be acids or bases too.') },
          { svg: figBase, alt: q('Muối cũng làm nước đổi pH.', 'Salts can shift pH too.'), text: q('Bên yếu phản ứng với nước.', 'The weak side reacts with water.') },
          { svg: figBuffer, alt: q('Hệ đệm giữ pH gần như đứng yên.', 'Buffers keep pH almost steady.'), text: q('Máu của con đang dùng một hệ như vậy.', 'Your blood is using one right now.') }
        ],
        links: [
          { lesson: 'c11-ph', note: q('Bài ấy đọc con số pH. Bài này nói vì sao một muối cũng đẩy được con số ấy lên xuống.', 'That lesson read the pH number. This one says why a salt can push it up or down.') },
          { lesson: 'c11-equilibrium', note: q('Ion phản ứng với nước rồi dừng ở cân bằng. Trộn phèn với soda là kéo cả hai cân bằng chạy tới cùng.', 'Ions react with water and stop at equilibrium. Mixing alum with soda drags both equilibria to the end.') }
        ]
      },
      practice: {
        questions: [
          mc('c11sa-p1', 'find-error',
            q('Một bạn viết: “Acid với base đã triệt nhau hết rồi, nên muối nào tan ra nước cũng trung tính.” Bạn ấy bỏ sót điều gì?', 'A classmate writes: “Acid and base have cancelled out, so all salts give neutral water.” What was missed?'),
            [
              [q('Muối nào tan ra cũng làm nước chua', 'All salts make water acidic'), q('Nước muối ăn có chua không?', 'Is salt water acidic?')],
              [q('Muối không tan được trong nước', 'Salts cannot dissolve in water'), q('Muối ăn trong canh đi đâu?', 'Where does the salt in soup go?')],
              [q('Acid với base không phản ứng được với nhau đâu', 'Acids and bases do not react with one another at all'), q('Đổ giấm vào nước vôi thì sao?', 'What of vinegar in limewater?')],
              [q('Ion của bên yếu vẫn phản ứng tiếp với nước', 'Ions from the weak side still react with water'), q('Vì vậy nước nghiêng về phía bên mạnh.', 'So the water leans to the strong side.'), true]
            ],
            q('Phản ứng của ion với nước gọi là sự thuỷ phân. Chữ “thuỷ” là nước, “phân” là tách.', 'The reaction of ions with water is called hydrolysis: hydro is water, lysis is splitting.'),
            { svg: figP1, alt: q('Ba ly nước cùng một màu.', 'Three cups, all one colour.') }),
          mc('c11sa-p2', 'what-if',
            q('Chạy nhanh thì cơ thải ra acid. Nếu máu không có hệ đệm thì sau vài vòng sân, cơ thể sẽ ra sao?', 'Muscles release acid when you sprint. What if blood had no buffer, after a few laps?'),
            [
              [q('Máu ngọt hơn nên chạy càng khoẻ', 'Blood gets sweeter, so you run better'), q('Acid có làm máu ngọt lên không?', 'Does acid make blood sweet?')],
              [q('Không sao, acid theo mồ hôi ra ngoài hết', 'No problem, as all the acid leaves your body in the sweat'), q('Vài phút chạy thì đổ được bao nhiêu mồ hôi?', 'How much do you sweat in a few minutes?')],
              [q('pH máu tụt mạnh, tim và cơ rối loạn', 'Blood pH falls sharply, upsetting heart and muscles'), q('pH máu chỉ lệch vài phần mười đã nguy hiểm.', 'A shift of a few tenths is already dangerous.'), true],
              [q('Máu đông thành đá trong mạch', 'Blood freezes into ice in the vessels'), q('Đang chạy thì người nóng lên hay lạnh đi?', 'Does running warm you or chill you?')]
            ],
            q('Hệ đệm giữ tạm, rồi con thở gấp để tống CO₂ ra, thận thải phần còn lại. Vì vậy chạy xong mới thở hổn hển.', 'The buffer holds things for a while, then you pant to blow out CO₂ and the kidneys clear the rest. That is one reason you pant after a race.'),
            { svg: figP2, alt: q('Người chạy và giọt máu.', 'A runner and a drop of blood.') }),
          mc('c11sa-p3', 'explain',
            q('Ngày xưa, người ta lấy nước tro bếp để rửa chén dính mỡ. Nước ấy sờ thấy nhớt. Vì sao nó tẩy được mỡ?', 'People once washed greasy dishes with water from wood ash. It feels slippery. Why does it shift grease?'),
            [
              [q('Vì hạt tro cứng và sắc nên cạo được mỡ bong ra khỏi chén', 'Because ash grains are hard and sharp and scrape the grease off'), q('Gạn lấy nước trong, bỏ tro đi, sao vẫn sạch?', 'With the ash strained out, why does the water still work?')],
              [q('Vì muối trong tro làm nước kiềm, biến mỡ thành xà phòng', 'Because its salt makes water alkaline and turns fat to soap'), q('Tro có K₂CO₃. Da tay con cũng hơi thành xà phòng nên nhớt.', 'Ash has K₂CO₃. Even your skin turns slightly to soap, hence slippery.'), true],
              [q('Vì tro vẫn còn nóng nên mỡ chảy ra', 'Because the ash is still hot and melts the fat'), q('Nước tro để nguội cả đêm có còn rửa được không?', 'Does it still work after a night of cooling?')],
              [q('Vì nước tro có vị chua giống chanh nên cắt được mỡ', 'Because ash water is sour like lemon juice and so cuts the grease'), q('Chất chua thì sờ có nhớt không?', 'Do sour things feel slippery?')]
            ],
            q('Bánh ú tro cũng dùng nước này: nước kiềm làm nếp trong và dẻo. Đừng để nước tro đậm dính vào mắt.', 'Vietnamese ash rice cakes use this water too: it makes the rice clear and chewy. Keep strong ash water out of your eyes.'),
            { svg: figP3, alt: q('Đống tro và cái đĩa dính mỡ.', 'A heap of ash and a greasy plate.') }),
          {
            id: 'c11sa-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ao nhà bác Bảy bị phèn. Cán bộ dặn rải 75 g vôi cho mỗi mét vuông. Ao rộng 120 mét vuông thì cần bao nhiêu kg vôi?', 'Uncle Bay’s pond is acid. The adviser says 75 g of lime for each square metre. The pond is 120 square metres. How many kg of lime?'),
            figure: { svg: figP4, alt: q('Cái ao và bao vôi.', 'A pond and a sack of lime.') },
            answer: 9, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9000, feedback: q('Con tính ra gam rồi. Đổi sang kg nhé?', 'That is in grams. Will you turn it into kg?') },
              { value: 90, feedback: q('Con chia cho 100. Một kg có mấy gam?', 'You divided by 100. How many grams are in a kg?') }
            ],
            wrongFeedback: q('Tính số gam trước, rồi đổi sang kg.', 'Find the grams first, then change to kg.'),
            hint: q('75 × 120 : 1000.', '75 × 120 : 1000.'),
            explain: q('75 × 120 = 9000 g = 9 kg. Vôi hút ẩm và làm rát da: người lớn rải, đeo găng, khẩu trang, kính.', '75 × 120 = 9000 g = 9 kg. Lime burns skin and eyes: an adult spreads it with gloves, mask and goggles.')
          },
          {
            id: 'c11sa-p5', type: 'order', kind: 'predict',
            prompt: q('Một nhúm phèn chua làm lu nước đục trong lại. Chuyện xảy ra theo thứ tự nào?', 'A pinch of alum clears a jar of muddy water. In what order do things happen?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Phèn tan, thả Al³⁺ ra', 'Alum dissolves, freeing Al³⁺') },
              { text: q('Al³⁺ gặp nước, thành cục keo', 'Al³⁺ meets water and makes jelly') },
              { text: q('Cục keo dính lấy hạt bùn', 'The jelly sticks to bits of mud') },
              { text: q('Cả cục nặng dần, chìm xuống', 'The clumps grow heavy and sink') }
            ],
            wrongFeedback: q('Muốn dính bùn thì phải có keo trước.', 'To catch mud, you need the jelly first.'),
            hint: q('Tan, thành keo, dính, chìm.', 'Dissolve, gel, stick, sink.'),
            explain: q('Nước trong rồi vẫn còn vi khuẩn. Phải gạn ra, đun sôi rồi mới uống.', 'Clear water still holds germs. Pour it off and boil it before drinking.')
          },
          mc('c11sa-p6', 'compute',
            q('Mỗi ion Al³⁺ phản ứng tới cùng thì để lại 3 ion H⁺. Vậy 20 ion Al³⁺ để lại bao nhiêu ion H⁺?', 'Each Al³⁺ that reacts all the way leaves 3 H⁺ ions. How many H⁺ do 20 of them leave?'),
            [
              [q('60', '60'), q('20 × 3 = 60.', '20 × 3 = 60.'), true],
              [q('23', '23'), q('Mỗi ion đều cho 3, vậy cộng hay nhân?', 'Each one gives 3: add or multiply?')],
              [q('17', '17'), q('Phản ứng thêm thì H⁺ ít đi hay nhiều lên?', 'With more reacting, is there less H⁺ or more?')],
              [q('80', '80'), q('Con đếm thử 5 ion trước xem.', 'Try counting for 5 ions first.')]
            ],
            q('Vì vậy rải vôi: OH⁻ của vôi bắt H⁺ lại, còn nhôm thì đóng cặn, hết hại cá.', 'That is why lime helps: its OH⁻ catches the H⁺, and the aluminium settles out and stops harming fish.'),
            { svg: figP6, alt: q('Al³⁺ và H⁺.', 'Al³⁺ and H⁺.') })
        ]
      },
      apply: {
        intro: q('Nước giếng nhà dì, quầy bánh mì, và máy lọc nước của ông.', 'Your aunt’s well, a bread stall, and Grandpa’s water machine.'),
        questions: [
          mc('c11sa-a1', 'real-world',
            q('Nhà dì ở vùng phèn. Nước giếng bơm lên trong vắt nhưng chua, rửa chén bị ố vàng. Dì định nấu ăn bằng nước đó. Con khuyên sao?', 'Your aunt lives on acid soil. Her well water is clear but sour and stains the bowls yellow. She plans to cook with it. What do you advise?'),
            [
              [q('Đừng nấu vội: dùng nước máy, đem nước giếng đi xét nghiệm', 'Hold off: use tap water and have the well water tested'), q('Trong chỉ nghĩa là hết bùn, chưa chắc đã hết kim loại.', 'Clear just means no mud. Metals may still be there.'), true],
              [q('Cứ nấu bình thường, nước trong thấy đáy như vậy là sạch nhất rồi', 'Go ahead, water that clear is about as clean as it ever gets'), q('Muối tan trong nước thì mắt có thấy được không?', 'Can you see a dissolved salt?')],
              [q('Đun thật sôi cho chất chua bay hết đi rồi hãy nấu', 'Boil it hard so the sour stuff flies off'), q('Muối nhôm, muối sắt có bay hơi được không?', 'Can aluminium and iron salts evaporate?')],
              [q('Tự đổ xút vào tới khi hết vị chua rồi nấu', 'Pour in caustic soda until it stops tasting sour'), q('Lỡ tay thừa xút thì uống vào sẽ ra sao?', 'What if you add a bit too much?')]
            ],
            q('Trung tâm y tế dự phòng hay công ty cấp nước có nhận xét nghiệm. Kết quả sẽ cho biết phải lọc bằng cách nào.', 'The local preventive health centre or water company can test it. The result tells you what kind of filter is needed.'),
            { svg: figA1, alt: q('Vòi nước và ly nước trong.', 'A tap and a glass of clear water.') }),
          mc('c11sa-a2', 'connect',
            q('Cô bán bánh mì để sẵn cả tiền lẻ lẫn tiền chẵn. Khách đưa tờ to hay cần đổi tờ to, quầy vẫn chạy đều. Giống ý nào?', 'A bread seller keeps both small change and big notes. Whether a customer brings a big note or wants one, the stall runs smoothly. Which idea is that like?'),
            [
              [q('Acid mạnh thì cho hết sạch', 'A strong acid gives it all'), q('Cô ấy có đưa hết tiền đi không?', 'Does the seller give all the money away?')],
              [q('Keo nhôm kéo bùn chìm xuống', 'Alum jelly drags mud down'), q('Có gì bị kéo chìm không?', 'Is anything dragged down?')],
              [q('Ion natri đứng ngoài cuộc', 'Sodium ions stay out of it'), q('Cô bán hàng có đứng ngoài không?', 'Does the seller stay out of it?')],
              [q('Có sẵn cả bên cho lẫn bên nhận', 'Giver and taker both at hand'), q('Hệ đệm có cả acid yếu lẫn base của nó.', 'A buffer holds a weak acid and its base.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiền lẻ hết thì cô đi đổi thêm. Hệ đệm trong ly nước mà dùng hết thì pH nhảy vọt.', 'The picture breaks at one point: a seller can fetch more change. When a buffer in a glass runs out, the pH leaps.'),
            { svg: figA2, alt: q('Một tờ tiền và mấy đồng xu.', 'A banknote and some coins.') }),
          {
            id: 'c11sa-a3', type: 'open', kind: 'explain',
            prompt: q('Người ta rao: “Uống nước kiềm thì máu thành kiềm, hết bệnh.” Máy lọc giá mấy chục triệu. Ông hỏi con có nên mua không?', 'A seller says: “Drink alkaline water and your blood turns alkaline and heals you.” The machine costs a fortune. Grandpa asks if he should buy it.'),
            figure: { svg: figA3, alt: q('Chai nước và giọt máu.', 'A bottle of water and a drop of blood.') },
            points: [
              q('Nước xuống dạ dày gặp acid, tính kiềm mất.', 'In the stomach it meets acid and the alkalinity is gone.'),
              q('Máu có hệ đệm, phổi và thận giữ pH.', 'A buffer, the lungs and the kidneys hold blood pH.'),
              q('Không có chuyện nước kiềm chữa hết bệnh.', 'Alkaline water does not cure illness.')
            ],
            model: q('Con nói ông ơi, nước kiềm xuống dạ dày gặp acid là hết kiềm. Máu mình có hệ đệm, thêm phổi và thận giữ cho pH gần như không đổi. Nếu một ly nước mà đổi được pH máu thì mình đã nguy rồi. Ông uống nước sạch, thuốc bác sĩ cho thì uống đều, đừng bỏ.', 'I would say: in the stomach the water meets acid and is no longer alkaline. Your blood has a buffer, and lungs and kidneys keep its pH almost fixed. If one glass could shift it, we would be in danger. Drink clean water, Grandpa, and keep taking the medicine your doctor gave you.'),
            explain: q('Ông có bệnh thận hay đang uống thuốc thì hỏi bác sĩ trước khi đổi loại nước uống hằng ngày.', 'With kidney disease or regular medicine, he should ask a doctor before changing his daily water.')
          }
        ],
        mission: q('Pha nước bắp cải tím vào ba ly. Ly thứ nhất thêm muối ăn, ly thứ hai baking soda, ly thứ ba chút phèn chua. So màu, rồi đổ đi, đừng uống.', 'Put purple cabbage water in three cups. Add table salt to the first, baking soda to the second, a little alum to the third. Compare, then pour away. Do not drink.')
      },
      review: {
        cards: [
          { id: 'c11sa-r1', front: q('Theo Brønsted–Lowry, base là gì?', 'What is a base, by Brønsted–Lowry?'), back: q('Chất nhận H⁺.', 'Something that takes H⁺.') },
          { id: 'c11sa-r2', front: q('Vì sao nước soda Na₂CO₃ kiềm?', 'Why is Na₂CO₃ solution alkaline?'), back: q('CO₃²⁻ lấy H⁺ của nước, để lại OH⁻.', 'CO₃²⁻ takes H⁺ from water and leaves OH⁻.') },
          { id: 'c11sa-r3', front: q('Vì sao nước phèn chua?', 'Why is alum water acidic?'), back: q('Al³⁺ giữ lấy OH của nước, để lại H⁺.', 'Al³⁺ holds OH from water and leaves H⁺.') },
          { id: 'c11sa-r4', front: q('Vì sao nước muối ăn trung tính?', 'Why is salt water neutral?'), back: q('Na⁺ và Cl⁻ không phản ứng với nước.', 'Na⁺ and Cl⁻ do not react with water.') },
          { id: 'c11sa-r5', front: q('Hệ đệm là gì?', 'What is a buffer?'), back: q('Cặp acid yếu và base liên hợp, giữ pH gần như đứng yên.', 'A weak acid with its conjugate base, keeping pH almost steady.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
