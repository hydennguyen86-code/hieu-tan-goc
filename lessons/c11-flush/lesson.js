/* Lesson: c11-flush — Đỏ mặt khi uống bia: ethanol, ethanal, acetic acid (Hoá học 11, hợp chất carbonyl, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-flush/liver-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', CC = '#475569';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function face(x, y, c) { return ball(x, y, 21, c) + ball(x - 7, y - 4, 2, INK) + ball(x + 7, y - 4, 2, INK) + path('M' + (x - 7) + ',' + (y + 9) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 7) + ',' + (y + 9), INK, 2.5); }
  function beer(x) { return rect(x, 48, 30, 44, YE, 3) + path('M' + (x + 32) + ',58 H' + (x + 42) + ' V80 H' + (x + 32), INK, 3.5) + rect(x - 2, 40, 34, 11, '#fff', 5); }
  /* molecules: kind 0 ethanol, 1 ethanal, 2 acetic acid */
  function mol(x, kind) { var s = path('M' + x + ',72 L' + (x + 22) + ',72', INK, 4); s += kind === 0 ? path('M' + (x + 22) + ',72 L' + (x + 38) + ',56', INK, 4) : path('M' + (x + 20) + ',68 L' + (x + 34) + ',52 M' + (x + 26) + ',73 L' + (x + 40) + ',57', INK, 3); if (kind === 2) s += path('M' + (x + 22) + ',72 L' + (x + 38) + ',86', INK, 4) + ball(x + 40, 87, 7, RD); return s + ball(x, 72, 8, CC) + ball(x + 22, 72, 8, CC) + ball(x + 40, 53, 8, RD); }
  function liver(x) { return '<path d="M' + x + ',56 Q' + (x + 4) + ',42 ' + (x + 30) + ',42 Q' + (x + 62) + ',44 ' + (x + 70) + ',56 Q' + (x + 52) + ',66 ' + (x + 40) + ',78 Q' + (x + 26) + ',94 ' + (x + 8) + ',86 Q' + (x - 4) + ',74 ' + x + ',56 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(beer(64) + arr(114, 130, 68) + face(160, 64, '#f87171') + sep(196) + big(298, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figOne = centred(mol(64, 0) + arr(120, 136, 68) + mol(152, 1), 72);
  var figTwo = centred(mol(64, 1) + arr(120, 136, 68) + mol(152, 2), 72);
  var figEnd = centred(mol(64, 2) + arr(120, 136, 68) + ball(152, 62, 7, RD) + ball(166, 62, 7, CC) + ball(180, 62, 7, RD) + ball(166, 84, 6, '#7dd3fc'), 79);

  /* learning part 2 */
  var figPile = centred(mol(64, 1) + mol(126, 1) + mol(188, 1), 54);
  var figGene = centred(path('M66,36 Q96,50 66,64 Q58,78 84,92 M84,36 Q58,50 84,64 Q96,78 66,92', BL, 4) + ball(94, 78, 6, RD), 118);
  var figDna = centred(path('M62,46 H150 M62,82 H150', BL, 5) + path('M74,50 V78 M92,50 V78 M128,50 V78 M142,50 V78', GY, 4) + ball(110, 64, 10, OR), 94);

  /* learning part 3 */
  var figBreath = centred(rect(84, 48, 38, 44, '#334155', 6) + rect(91, 55, 24, 14, '#bbf7d0', 2) + path('M56,60 H78', '#7dd3fc', 7) + ball(103, 81, 4, RD), 112);
  var figLiver = centred(liver(66), 100);

  /* questions */
  var figC1 = card(liver(64) + path('M92,58 L112,74 M112,58 L92,74', RD, 5) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figC2 = card(beer(60) + beer(112) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figP1 = card(beer(60) + rect(116, 58, 50, 22, BL, 6) + ball(128, 84, 7, INK) + ball(154, 84, 7, INK) + sep(184) + big(292, 84, '?', RED, 54), 126);
  var figP2 = card(rect(66, 50, 26, 42, '#a7f3d0', 4) + rect(71, 38, 16, 10, GY, 2) + rect(112, 48, 32, 44, '#334155', 6) + rect(117, 55, 22, 13, '#bbf7d0', 2) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP3 = card(ball(84, 64, 18, '#fff') + path('M68,64 H100', INK, 3) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP4 = card(beer(64) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(88, 64, 27, '#fff') + path('M88,48 V64 L100,70', INK, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA1 = card(face(82, 64, '#fcd9b6') + ball(124, 56, 9, YE) + path('M124,66 V90 M124,80 H132 M124,88 H132', INK, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(path('M58,82 H156', INK, 5) + rect(62, 62, 14, 14, OR, 2) + rect(80, 62, 14, 14, OR, 2) + rect(98, 62, 14, 14, OR, 2) + rect(80, 44, 14, 14, OR, 2) + rect(98, 44, 14, 14, OR, 2) + rect(136, 62, 14, 14, GN, 2) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figA3 = card(face(82, 64, '#fcd9b6') + path('M142,64 H116 M123,57 L116,64 L123,71', RD, 3) + beer(150) + sep(212) + big(306, 84, '?', RED, 54), 126);
  var figSummary = centred(mol(64, 0) + arr(120, 136, 68) + mol(152, 1), 72);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-flush',
    version: 1,
    minutes: 45,
    summary: q('Gan oxi hoá ethanol thành ethanal, rồi thành acetic acid. Ai có enzyme thứ hai yếu thì ethanal độc ứ lại, mặt đỏ lên. Đó là lời cảnh báo.', 'The liver oxidises ethanol to ethanal, then to acetic acid. With a weak second enzyme, toxic ethanal builds up and the face reddens. It is a warning.'),
    terms: [q('ethanal (acetaldehyde)', 'ethanal (acetaldehyde)'), q('oxi hoá alcohol', 'oxidation of an alcohol'), q('enzyme ALDH', 'ALDH enzyme'), q('nồng độ cồn', 'blood alcohol level')],
    videos: [
      { kind: 'video', lang: 'vi', source: '5 Phút Khoa Học', verified: '2026-12-27', title: q('Uống rượu đỏ mặt vì sao? Đừng nghe lời “uống cho quen”', 'Why does drinking redden the face? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wlzH2sjC3_s' },
      { kind: 'video', lang: 'en', source: 'SingHealth', verified: '2026-12-27', title: q('Vì sao uống rượu bị đỏ mặt? (tiếng Anh)', 'Why you turn red when drinking alcohol'), url: 'https://www.youtube.com/watch?v=J3iprJPKvcI' }
    ],
    steps: {
      hook: {
        scenario: q('Đám cưới, chú con mới uống một ly bia mà mặt cổ đỏ rực. Cả bàn cười: “Đỏ mặt là máu tốt, uống tiếp đi!”', 'At a wedding your uncle has one beer and his face and neck glow red. The table laughs: “Red means good blood, have another!”'),
        prompt: q('Mặt đỏ đang báo điều gì?', 'What is the red face telling us?'),
        figure: { svg: figHook, alt: q('Ly bia và gương mặt đỏ.', 'A beer and a red face.') },
        options: [
          { text: q('Máu chú rất khoẻ', 'His blood is in fine shape') },
          { text: q('Màu của bia ngấm ra da', 'Beer’s colour is showing through') },
          { text: q('Một chất độc đang ứ lại', 'A toxic substance is building up') }
        ],
        answer: 2,
        reveal: q('Gan xử lí ethanol qua hai bước. Bước đầu tạo ra ethanal, một chất độc. Ở nhiều người châu Á, enzyme dọn ethanal làm việc rất yếu, nên nó dồn lại, làm mạch máu ở mặt giãn ra. Đỏ mặt là chuông báo: nên dừng.', 'The liver deals with ethanol in two steps. The first makes ethanal, which is toxic. In many Asian people the enzyme that clears ethanal is very weak, so it builds up and widens the vessels in the face. Red is an alarm: time to stop.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-flush/liver-lab',
        tasks: [
          { id: 'c11br-t1', auto: true, text: q('Mở Nhóm nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which group. Get 4 cases right on the first guess.') },
          { id: 'c11br-t2', auto: true, text: q('Mở Nghe vậy có đúng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is that so. Get 4 cases right on the first guess.') },
          { id: 'c11br-t3', auto: false, text: q('Cùng người lớn đọc nhãn ba món có ethanol trong nhà: nước súc miệng, nước rửa tay, rượu nấu ăn. Mỗi món mấy phần trăm? Kể rồi đánh dấu.', 'With an adult, read the labels of three things with ethanol at home: mouthwash, hand gel, cooking wine. What percentage is each? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai bước trong gan', 'Two steps in the liver'), items: [
              { svg: figOne, alt: q('Ethanol thành ethanal.', 'Ethanol becomes ethanal.'), text: q('Enzyme thứ nhất **oxi hoá** ethanol **CH₃CH₂OH** thành **ethanal CH₃CHO**: nhóm –OH thành nhóm –CHO.', 'The first enzyme **oxidises** ethanol **CH₃CH₂OH** to **ethanal CH₃CHO**: –OH becomes –CHO.') },
              { svg: figTwo, alt: q('Ethanal thành acetic acid.', 'Ethanal becomes acetic acid.'), text: q('Enzyme thứ hai, tên **ALDH**, oxi hoá tiếp thành **acetic acid CH₃COOH**, thứ có trong **giấm**.', 'The second enzyme, **ALDH**, oxidises it on to **acetic acid CH₃COOH**, the one in **vinegar**.') },
              { svg: figEnd, alt: q('Acid thành CO₂ và nước.', 'Acid becomes CO₂ and water.'), text: q('Cơ thể đốt acid ấy thành **CO₂ và nước**, lấy **năng lượng**. Ethanol cũng nhiều calo là vì vậy.', 'The body burns that acid to **CO₂ and water** for **energy**. That is why alcohol is rich in calories.') }
          ] },
          { type: 'check', question: mc('c11br-c1', 'predict',
            q('Một người sinh ra với enzyme của bước thứ hai làm việc rất chậm. Uống một ly bia, trong máu người ấy có gì khác?', 'Someone is born with a very slow second-step enzyme. After one beer, what is different in their blood?'),
            [
              [q('Không có ethanol', 'There is no ethanol'), q('Bước đầu có cần enzyme thứ hai không?', 'Does step one need the second enzyme?')],
              [q('Ethanal dồn lại, vì sinh ra nhanh mà mất đi chậm', 'Ethanal piles up, made quickly but removed slowly'), q('Bước đầu vẫn chạy như thường.', 'Step one runs as usual.'), true],
              [q('Toàn acetic acid', 'Just acetic acid'), q('Acid là sản phẩm của bước nào?', 'Which step makes the acid?')],
              [q('Không khác gì, vì cái gì gan không làm kịp thì bao tử sẽ giữ lại giùm cho tới ngày hôm sau rồi mới thả ra', 'No difference: whatever the liver cannot handle the stomach will hold until the next day and then let go'), q('Ethanol có đợi trong bao tử không?', 'Does ethanol wait in the stomach?')]
            ],
            q('Trong một chuỗi phản ứng, bước chậm quyết định chất nào ứ lại ngay trước nó.', 'In a chain of reactions, the slow step decides what piles up just before it.'),
            { svg: figC1, alt: q('Lá gan có một bước bị tắc.', 'A liver with one step blocked.') }) },
          { type: 'chain', title: q('Khi ethanal ứ lại', 'When ethanal builds up'), items: [
              { svg: figPile, alt: q('Nhiều phân tử ethanal.', 'Many ethanal molecules.'), text: q('**Ethanal** làm **mạch máu giãn**, tim đập nhanh, nhức đầu, buồn nôn. Mặt **đỏ bừng** là một dấu hiệu.', '**Ethanal** **widens blood vessels**, speeds the heart and brings headache and nausea. A **flushed** face is one sign.') },
              { svg: figGene, alt: q('Đoạn DNA có một chỗ khác.', 'A stretch of DNA with one change.'), text: q('Ở **Đông Á**, chừng **một phần ba** số người mang **gene ALDH yếu**. Do di truyền, không phải do yếu bụng.', 'In **East Asia** about **a third** of people carry a **weak ALDH gene**. It is inherited, not a weak stomach.') },
              { svg: figDna, alt: q('Ethanal bám vào DNA.', 'Ethanal stuck to DNA.'), text: q('Ethanal **bám vào DNA** và làm hỏng nó. Người đỏ mặt mà vẫn uống nhiều dễ bị **ung thư thực quản** hơn.', 'Ethanal **sticks to DNA** and damages it. People who flush yet drink a lot get **oesophageal cancer** more often.') }
          ] },
          { type: 'check', question: mc('c11br-c2', 'explain',
            q('“Cứ uống cho quen là hết đỏ mặt.” Uống nhiều, có người thấy đỡ khó chịu thật. Vậy đã an toàn chưa?', '“Keep drinking and the red face will go.” Some do feel less ill in time. Does that make it safe?'),
            [
              [q('Rồi, cơ thể đã học được', 'Yes, the body has learnt'), q('Gene của enzyme có tự sửa không?', 'Does the enzyme’s gene repair itself?')],
              [q('Rồi, nếu chỉ uống bia', 'Yes, if it is just beer'), q('Bia có cùng ethanol với rượu không?', 'Is the ethanol in beer any different?')],
              [q('Chưa: ethanal vẫn cao, chỉ là chuông báo kêu nhỏ lại', 'No: ethanal is still high; the alarm has just gone quiet'), q('Họ uống nhiều hơn, nên nguy cơ còn tăng thêm.', 'They then drink more, so the risk climbs.'), true],
              [q('Rồi, vì cứ mỗi lần đỏ mặt thì gan lại mọc thêm một lớp mới dày hơn lớp cũ nên càng ngày càng khoẻ', 'Yes, since each red face makes the liver grow a new and thicker layer, so it gets stronger every time'), q('Người nghiện rượu có lá gan khoẻ không?', 'Do heavy drinkers have healthy livers?')]
            ],
            q('Nghiên cứu cho thấy nhóm “uống cho quen” này có nguy cơ ung thư thực quản tăng cao nhất khi uống nhiều.', 'Studies find that this “got used to it” group faces a sharply raised risk of oesophageal cancer when they drink heavily.'),
            { svg: figC2, alt: q('Hai ly bia.', 'Two beers.') }) },
          { type: 'chain', title: q('Cồn trong hơi thở', 'Alcohol on the breath'), items: [
              { svg: figBreath, alt: q('Hơi thở vào máy đo.', 'Breath going into a meter.'), text: q('Ethanol từ **máu** bay vào **hơi thở**. Trong máy, điện cực **platinum** oxi hoá nó, sinh ra **dòng điện** để đo.', 'Ethanol passes from **blood** into the **breath**. Inside the meter a **platinum** electrode oxidises it, making a **current** to measure.') },
              { svg: figLiver, alt: q('Lá gan.', 'A liver.'), text: q('Gan làm việc với **tốc độ gần như cố định**. **Cà phê, tắm lạnh, ói** đều không làm nó nhanh hơn: chỉ có **chờ**.', 'The liver works at a **nearly fixed rate**. **Coffee, cold showers, vomiting** do not hurry it: there is just **waiting**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ hai enzyme thẳng hàng. Thật ra gan còn vài đường phụ, và tốc độ khác nhau tuỳ người, tuổi, giới và sức khoẻ.', 'We draw two enzymes in a line. The liver has side routes too, and speed varies with person, age, sex and health.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất đang ở nấc nào, –OH, –CHO hay –COOH, và nấc nào bị kẹt?', 'Ask: which rung is it on, –OH, –CHO or –COOH, and which rung is stuck?') },
        keyPoints: [
          { svg: figOne, alt: q('Bước một.', 'Step one.'), text: q('Alcohol bị oxi hoá thành aldehyde, rồi thành acid.', 'An alcohol is oxidised to an aldehyde, then an acid.') },
          { svg: figPile, alt: q('Ethanal dồn lại.', 'Ethanal piling up.'), text: q('Mặt đỏ là ethanal độc đang ứ.', 'A red face means toxic ethanal is building up.') },
          { svg: figLiver, alt: q('Lá gan.', 'The liver.'), text: q('Không mẹo nào làm gan xử lí cồn nhanh hơn.', 'No trick makes the liver clear alcohol faster.') }
        ],
        links: [
          { lesson: 'c11-alcohol', note: q('Con đã biết alcohol bậc một bị oxi hoá thành aldehyde. Gan làm đúng phản ứng ấy, bằng enzyme.', 'You know a primary alcohol is oxidised to an aldehyde. The liver does that very reaction, with an enzyme.') },
          { lesson: 'c11-carbonyl', note: q('Con đã biết nhóm –CHO dễ bị oxi hoá thành –COOH. Đó là bước hai, và cũng là bước dễ kẹt.', 'You know –CHO is easily oxidised to –COOH. That is step two, and the one that jams.') }
        ]
      },
      practice: {
        questions: [
          mc('c11br-p1', 'find-error',
            q('Bạn nói: “Ba uống có hai lon bia, đâu phải rượu, nên vẫn lái xe được.” Nhầm ở đâu?', 'A friend says, “Dad had just two beers, not spirits, so he can still drive.” Where is the slip?'),
            [
              [q('Bia nguy hiểm hơn rượu, vì bọt bia bay lên che mắt người lái nên không nhìn thấy đường ở phía trước', 'Beer is worse than spirits, because the foam rises and covers the driver’s eyes so the road ahead is hidden'), q('Bọt có còn sau khi đã uống xong không?', 'Is there foam left after drinking?')],
              [q('Không nhầm', 'There is no slip'), q('Máy đo có phân biệt bia với rượu không?', 'Does a breath meter tell beer from spirits?')],
              [q('Phải ba lon mới say', 'It takes three to get drunk'), q('Phản xạ có chờ tới lon thứ ba không?', 'Do reactions wait for can three?')],
              [q('Trong bia cũng là ethanol; đã uống thì không cầm lái', 'Beer holds ethanol as well; after drinking, nobody drives'), q('Luật nước ta cấm lái xe khi có cồn.', 'Our law forbids driving with alcohol in you.'), true]
            ],
            q('Hai lon bia có thể chứa nhiều ethanol hơn một ly rượu mạnh nhỏ. Điều đáng tính là số gam ethanol.', 'Two cans of beer can hold more ethanol than one small glass of spirits. What counts is the grams of ethanol.'),
            { svg: figP1, alt: q('Ly bia và chiếc xe.', 'A beer and a car.') }),
          mc('c11br-p2', 'what-if',
            q('Một chú không uống gì, chỉ mới súc miệng bằng nước có cồn, thổi vào máy thì máy báo có cồn. Đợi chừng 15 phút rồi thổi lại thì sao?', 'A man drank nothing but has just used an alcohol mouthwash. The meter shows alcohol. He waits about 15 minutes and blows again. What now?'),
            [
              [q('Số còn cao hơn', 'An even higher reading'), q('Cồn trong miệng tăng lên hay bay đi?', 'Does alcohol in the mouth grow or fade?')],
              [q('Máy hư', 'The meter breaks'), q('Máy đo đúng thứ nó gặp không?', 'Did it measure what it met?')],
              [q('Gần như bằng không, vì cồn ở miệng bay hết, máu thì không có', 'Almost zero: the mouth alcohol is gone and the blood holds none'), q('Cồn từ máu thì không hết nhanh vậy được.', 'Alcohol from the blood would not vanish so fast.'), true],
              [q('Vẫn y như cũ, vì cồn đã theo nước súc miệng ngấm qua răng đi thẳng vào phổi và ở đó tới sáng hôm sau', 'The same as before, for the alcohol soaked through his teeth straight into the lungs and stays there till morning'), q('Răng có thông với phổi không?', 'Do teeth lead to the lungs?')]
            ],
            q('Vì vậy khi có nghi ngờ người ta đợi một lúc rồi đo lại. Đo hai lần cách nhau tách được “cồn ở miệng” với “cồn từ máu”.', 'That is why a doubtful test is repeated after a wait. Two readings apart in time separate mouth alcohol from blood alcohol.'),
            { svg: figP2, alt: q('Nước súc miệng và máy đo.', 'Mouthwash and a breath meter.') }),
          mc('c11br-p3', 'explain',
            q('Có một loại thuốc cai rượu chặn enzyme của bước thứ hai. Uống thuốc rồi mà nhấp rượu thì người ta rất khó chịu. Vì sao?', 'One medicine for alcohol addiction blocks the second-step enzyme. Anyone who sips alcohol on it feels awful. Why?'),
            [
              [q('Thuốc làm rượu đắng hơn', 'It makes alcohol bitter'), q('Thuốc tác dụng ở lưỡi hay ở gan?', 'Does it act on the tongue or the liver?')],
              [q('Ethanal ứ lên cao, gây đỏ bừng, buồn nôn, tim đập nhanh', 'Ethanal shoots up, bringing flushing, nausea and a racing heart'), q('Thuốc bắt chước đúng thứ gene kia gây ra.', 'It copies just what that gene does.'), true],
              [q('Thuốc là thuốc ngủ', 'It is a sleeping pill'), q('Buồn ngủ có làm mặt đỏ không?', 'Does sleepiness redden a face?')],
              [q('Vì thuốc biến rượu ở trong bao tử thành nước đá nên bụng lạnh ngắt và người ta run cầm cập suốt cả đêm', 'Because it turns the alcohol in the stomach to ice, so the belly freezes and the person shivers all night long'), q('Trong bụng ấm thì đá có còn không?', 'Can ice last in a warm belly?')]
            ],
            q('Thuốc này phải có bác sĩ kê và theo dõi. Lén bỏ vào đồ ăn của người khác là rất nguy hiểm.', 'It must be prescribed and watched by a doctor. Slipping it into someone’s food is very dangerous.'),
            { svg: figP3, alt: q('Viên thuốc.', 'A tablet.') }),
          {
            id: 'c11br-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lon bia 500 ml có 5% thể tích là ethanol. Mỗi ml ethanol nặng 0,8 g. Trong lon có bao nhiêu gam ethanol?', 'A 500 ml can of beer is 5% ethanol by volume. Each ml of ethanol weighs 0.8 g. How many grams of ethanol are in the can?'),
            figure: { svg: figP4, alt: q('Ly bia.', 'A beer.') },
            answer: 20, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 25, feedback: q('Đó là số ml ethanol. Còn phải đổi ra gam.', 'That is ml of ethanol. Turn it into grams.') },
              { value: 400, feedback: q('Con quên lấy 5%. Phần lớn lon bia là nước.', 'You forgot the 5%. Most of the can is water.') }
            ],
            wrongFeedback: q('Tìm số ml ethanol trước.', 'First find the ml of ethanol.'),
            hint: q('25 ml, mỗi ml 0,8 g.', '25 ml at 0.8 g each.'),
            explain: q('Người ta dùng số gam này để so các loại đồ uống có cồn với nhau. Với người chưa đủ tuổi, con số nên là không.', 'Grams of ethanol are how drinks are compared. For anyone under age, the right number is none.')
          },
          {
            id: 'c11br-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của ethanol trong người: xếp thứ tự.', 'Ethanol’s path through the body: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngấm từ bao tử, ruột vào máu', 'It soaks from stomach and gut into the blood') },
              { text: q('Gan đổi nó thành ethanal', 'The liver turns it into ethanal') },
              { text: q('Ethanal thành acetic acid', 'Ethanal becomes acetic acid') },
              { text: q('Acid thành CO₂ và nước', 'The acid becomes CO₂ and water') }
            ],
            wrongFeedback: q('Aldehyde nằm giữa alcohol và acid.', 'The aldehyde sits between the alcohol and the acid.'),
            hint: q('Vào máu, ethanal, acid, CO₂.', 'Blood, ethanal, acid, CO₂.'),
            explain: q('Mỗi bước carbon bị oxi hoá thêm một nấc. Đốt cồn trong đèn cũng tới cùng đích, chỉ là nhanh hơn nhiều.', 'Each step oxidises the carbon a little more. Burning alcohol in a lamp ends at the same place, just far faster.')
          },
          mc('c11br-p6', 'compute',
            q('Trong người một chú còn 48 g ethanol. Gan xử lí chừng 8 g mỗi giờ. Phải bao lâu mới hết?', 'A man has 48 g of ethanol left in him. The liver handles about 8 g an hour. How long until it is gone?'),
            [
              [q('6 giờ', '6 hours'), q('48 chia cho 8. Uống tối, sáng ra có khi vẫn còn.', '48 ÷ 8. After an evening’s drinking some may remain by morning.'), true],
              [q('40 giờ', '40 hours'), q('Con lấy 48 trừ 8. Đó là số gam còn lại sau một giờ.', 'You did 48 − 8. That is the grams left after one hour.')],
              [q('56 giờ', '56 hours'), q('Con cộng hai số khác loại.', 'You added two different kinds of number.')],
              [q('384 giờ', '384 hours'), q('Con nhân. Mỗi giờ mất 8 g thì phải chia.', 'You multiplied. Losing 8 g an hour calls for division.')]
            ],
            q('Tốc độ này mỗi người mỗi khác, nên không ai được dùng nó để tự tính giờ lái xe.', 'The rate varies from person to person, so nobody should use it to work out when to drive.'),
            { svg: figP6, alt: q('Đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Chìa khoá xe sau bữa tiệc, chồng chén chưa tráng, và ly bia bị ép.', 'Car keys after a party, a pile of soapy bowls, and a beer pushed at you.'),
        questions: [
          mc('c11br-a1', 'real-world',
            q('Tan tiệc, chú uống mấy lon bia mà mặt không đỏ chút nào. Chú cầm chìa khoá: “Lên xe chú chở về.” Con làm gì?', 'After the party your uncle has had several beers, yet his face is not red at all. Keys in hand he says, “Hop on, I’ll take you home.” What do you do?'),
            [
              [q('Không lên xe, và nhờ người lớn khác giữ chìa khoá, gọi xe cho cả hai', 'Do not get on; ask another adult to take the keys and call a ride for both of you'), q('Không đỏ mặt không có nghĩa là không có cồn.', 'A pale face does not mean no alcohol.'), true],
              [q('Lên xe, vì mặt chú không đỏ chứng tỏ gan của chú rất tốt nên cồn vừa uống vào là đã biến mất hết rồi', 'Get on, since a face that is not red proves his liver is so good that the alcohol vanished as he drank'), q('Gan xử lí mấy lon bia mất bao lâu?', 'How long does a liver need for several cans?')],
              [q('Lên xe, dặn chú chạy chậm', 'Get on and ask him to go slowly'), q('Chạy chậm có làm phản xạ nhanh lại không?', 'Does going slowly restore reactions?')],
              [q('Pha cà phê cho chú rồi đi', 'Make him coffee, then go'), q('Cà phê có lấy cồn ra khỏi máu không?', 'Does coffee take alcohol out of blood?')]
            ],
            q('Con có quyền từ chối, dù người chở là người thân. Gọi cho ba mẹ: về nhà an toàn quan trọng hơn mọi chuyện khác.', 'You have the right to refuse, even with family. Call your parents; a safe lift matters more than anything.'),
            { svg: figA1, alt: q('Chú và chìa khoá xe.', 'An uncle and a car key.') }),
          mc('c11br-a2', 'connect',
            q('Hai người rửa chén: người đầu xát xà phòng rất nhanh, người sau tráng rất chậm. Chén đầy bọt chất cao ở giữa. Giống điều gì trong bài?', 'Two people wash up: the first soaps very fast, the second rinses very slowly. Soapy bowls pile up between them. What in the lesson is this like?'),
            [
              [q('Cồn bay từ máu ra hơi thở', 'Alcohol passing from blood to breath'), q('Chén có bay đi đâu không?', 'Do the bowls drift off?')],
              [q('Cà phê làm người tỉnh ngủ', 'Coffee keeping someone awake'), q('Ai trong hai người đang uống cà phê?', 'Is either of them drinking coffee?')],
              [q('Acid cháy thành CO₂', 'Acid turning into CO₂'), q('Chén đang kẹt ở cuối hay ở giữa?', 'Are bowls stuck at the end or in the middle?')],
              [q('Chất trung gian ứ lại vì enzyme sau yếu', 'The in-between substance piles up as the later enzyme is weak'), q('Chén đầy bọt là ethanal.', 'The soapy bowls are ethanal.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chén chất đống thì chỉ vướng chỗ. Ethanal ứ lại thì gây hại cho tế bào.', 'The picture breaks at one point: piled bowls are just in the way. Piled ethanal harms cells.'),
            { svg: figA2, alt: q('Hàng dồn lại trước trạm sau.', 'Items piling up before the second station.') }),
          {
            id: 'c11br-a3', type: 'open', kind: 'explain',
            prompt: q('Sinh nhật bạn, một anh lớn đẩy ly bia tới: “Uống một ly thôi, không uống là không nể anh.” Con trả lời sao?', 'At a birthday party an older boy pushes a beer at you: “Just one, or you’re disrespecting me.” What do you say?'),
            figure: { svg: figA3, alt: q('Ly bia bị đẩy tới.', 'A beer pushed towards someone.') },
            points: [
              q('Từ chối ngắn gọn, bình tĩnh, không cần xin lỗi nhiều.', 'Refuse briefly and calmly, with no long apology.'),
              q('Đưa một lí do hoặc món khác thay: nước ngọt, nước lọc.', 'Give one reason or another drink: juice or water.'),
              q('Nếu vẫn bị ép: đi chỗ khác, gọi ba mẹ hoặc người lớn đón.', 'If pushed again: leave, and call a parent or adult for a lift.')
            ],
            model: q('Dạ em không uống đâu. Em chưa đủ tuổi, với lại em nể anh thì em nói thật chứ không cần ly bia. Em cụng bằng nước suối nha. Anh mà ép nữa thì em về, em gọi ba em qua đón.', 'No thanks, I do not drink. I am under age, and I show respect by being honest, not with a beer. Let me clink with water. If you keep pushing I will leave and call my dad for a lift.'),
            explain: q('Bạn thật sự sẽ không giận vì con từ chối. Nếu ai uống tới mức gọi không dậy, thở chậm hoặc ói lúc mê: đặt họ nằm nghiêng, gọi 115, không để một mình.', 'Real friends will not mind. If someone has drunk so much that they will not wake, breathe slowly or vomit while out: roll them on their side, call 115, never leave them alone.')
          }
        ],
        mission: q('Làm “thử thách trạm chậm”: nhờ một người đưa con từng hột đậu, mỗi giây một hột. Con bỏ vào chén, mỗi hai giây một hột. Sau 20 giây, trên bàn dồn mấy hột? Con là enzyme nào?', 'Play “the slow station”: have someone hand you beans, one each second. You place one in a bowl every two seconds. After 20 seconds, how many beans have piled up? Which enzyme are you?')
      },
      review: {
        cards: [
          { id: 'c11br-r1', front: q('Gan đổi ethanol thành chất gì trước?', 'What does the liver turn ethanol into first?'), back: q('Ethanal, tức acetaldehyde.', 'Ethanal, or acetaldehyde.') },
          { id: 'c11br-r2', front: q('Vì sao có người uống là đỏ mặt?', 'Why do some people flush?'), back: q('Enzyme ALDH yếu nên ethanal ứ lại.', 'Weak ALDH lets ethanal build up.') },
          { id: 'c11br-r3', front: q('Uống cho quen có an toàn hơn không?', 'Is getting used to it safer?'), back: q('Không, ethanal vẫn cao.', 'No, ethanal is still high.') },
          { id: 'c11br-r4', front: q('Cà phê có làm hết cồn không?', 'Does coffee clear alcohol?'), back: q('Không, phải chờ gan làm việc.', 'No, the liver needs time.') },
          { id: 'c11br-r5', front: q('Người đã uống bia rủ chở về thì sao?', 'Someone who drank offers a ride?'), back: q('Không lên xe, gọi người lớn khác.', 'Do not get on; call another adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
