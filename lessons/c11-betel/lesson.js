/* Lesson: c11-betel — Miếng trầu: vôi tôi là base, polyphenol của cau bị oxi hoá thành chất đỏ nâu, arecoline, nguy cơ ung thư miệng (Hoá 11, phenol, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-betel/quid-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function leaf(x, y, k) { return '<path d="M' + x + ',' + (y - 24 * k) + ' Q' + (x + 28 * k) + ',' + (y - 14 * k) + ' ' + (x + 20 * k) + ',' + (y + 8 * k) + ' Q' + (x + 14 * k) + ',' + (y + 20 * k) + ' ' + x + ',' + (y + 28 * k) + ' Q' + (x - 14 * k) + ',' + (y + 20 * k) + ' ' + (x - 20 * k) + ',' + (y + 8 * k) + ' Q' + (x - 28 * k) + ',' + (y - 14 * k) + ' ' + x + ',' + (y - 24 * k) + ' Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + (y - 18 * k) + ' V' + (y + 22 * k), '#bbf7d0', 3); }
  function nut(x, y, k) { return ball(x, y, 14 * k, '#fde68a') + path('M' + (x - 7 * k) + ',' + (y - 5 * k) + ' L' + (x + 7 * k) + ',' + (y + 5 * k) + ' M' + (x + 6 * k) + ',' + (y - 6 * k) + ' L' + (x - 6 * k) + ',' + (y + 6 * k), '#92400e', 3); }
  function pot(x, y, c) { return '<path d="M' + (x - 16) + ',' + (y - 8) + ' H' + (x + 16) + ' Q' + (x + 18) + ',' + (y + 16) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 18) + ',' + (y + 16) + ' ' + (x - 16) + ',' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function hex(x, y, r, c) { return '<path d="M' + x + ',' + (y - r) + ' L' + (x + r * 0.87) + ',' + (y - r / 2) + ' V' + (y + r / 2) + ' L' + x + ',' + (y + r) + ' L' + (x - r * 0.87) + ',' + (y + r / 2) + ' V' + (y - r / 2) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function arrow(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7) + ',' + (y + 6), c, 4); }
  var figHook = q2(leaf(74, 58, 0.8) + nut(112, 46, 0.85) + pot(138, 76, WH));

  /* learning part 1 */
  var figThree = mid(leaf(74, 58, 0.72) + nut(106, 60, 0.85) + pot(138, 60, WH));
  var figPull = mid(hex(76, 60, 20, '#fde68a') + path('M94,50 L104,44', INK, 4) + ball(110, 42, 6, RD) + arrow(120, 42, 12, DG) + pot(142, 72, WH));
  var figJoin = mid(hex(74, 46, 15, '#b91c1c') + hex(104, 62, 15, '#b91c1c') + hex(134, 46, 15, '#b91c1c') + path('M87,53 L91,55 M117,55 L121,53', INK, 5) + ball(92, 94, 6, SB) + ball(106, 94, 6, SB));

  /* learning part 2 */
  var figBase = mid(rect(56, 50, 96, 22, WH, 4) + rect(58, 52, 30, 18, RD, 1) + rect(89, 52, 30, 18, GN, 1) + rect(120, 52, 30, 18, '#7c3aed', 1) + path('M140,28 V44 M133,37 L140,45 L147,37', INK, 4));
  var figDizzy = mid(ball(104, 62, 30, SK) + path('M90,54 L98,62 M98,54 L90,62 M110,54 L118,62 M118,54 L110,62', INK, 4) + path('M94,78 Q104,70 114,78', INK, 4) + path('M72,24 Q86,12 98,22 Q110,32 122,20 Q130,14 138,22', OR, 4));
  var figStain = mid(rect(66, 42, 18, 30, WH, 5) + rect(86, 42, 18, 30, WH, 5) + rect(106, 42, 18, 30, '#7f1d1d', 5) + rect(126, 42, 18, 30, '#7f1d1d', 5) + path('M58,38 Q104,24 152,38', '#fb7185', 8));

  /* learning part 3 */
  var figRisk = mid('<path d="M60,58 Q104,24 148,58 Q104,96 60,58 Z" fill="#fb7185" stroke="' + INK + '" stroke-width="4"/>' + path('M66,58 Q104,48 142,58', INK, 4) + ball(118, 70, 6, WH) + path('M134,86 L124,76', INK, 5));
  var figTray = mid('<ellipse cx="104" cy="78" rx="46" ry="14" fill="' + RD + '" stroke="' + INK + '" stroke-width="4"/>' + leaf(84, 54, 0.6) + leaf(120, 54, 0.6) + nut(102, 66, 0.65));

  /* questions */
  var figC1 = q2(leaf(80, 58, 0.85) + nut(124, 60, 1));
  var figC2 = q2('<circle cx="80" cy="60" r="20" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/>' + arrow(106, 60, 12, DG) + '<circle cx="136" cy="60" r="14" fill="#92400e" stroke="' + INK + '" stroke-width="4"/>');
  var figP1 = q2(leaf(88, 58, 1.05) + path('M130,40 Q130,30 138,30 Q148,30 146,42 Q144,50 138,54 V62', DG, 5) + ball(138, 74, 4, DG));
  var figP2 = q2('<path d="M78,34 H130 V92 Q130,98 124,98 H84 Q78,98 78,92 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + rect(74, 24, 60, 10, DG, 2) + rect(84, 72, 40, 20, '#fde68a', 4));
  var figP3 = q2('<path d="M58,58 Q92,28 126,58 Q92,92 58,58 Z" fill="#fb7185" stroke="' + INK + '" stroke-width="4"/>' + ball(98, 64, 7, WH) + '<circle cx="134" cy="74" r="12" fill="none" stroke="' + INK + '" stroke-width="4"/>' + path('M142,84 L150,94', INK, 5));
  var figP4 = q2(pot(82, 62, WH) + path('M118,34 H142 M124,34 V56 L112,92 H148 L136,56 V34', INK, 4) + path('M118,80 H142', YL, 7));
  var figP5 = ABC;
  var figP6 = q2(path('M84,24 V80 Q84,96 98,96 Q112,96 112,80 V24', INK, 4) + rect(88, 52, 20, 34, '#e0f2fe', 6) + rect(126, 34, 14, 58, '#7c3aed', 2));
  var figA1 = q2(ball(100, 58, 34, '#fca5a5') + path('M86,50 L94,56 L86,62 M114,50 L106,56 L114,62', INK, 4) + path('M90,78 Q100,70 110,78', INK, 4) + ball(142, 40, 4, SB) + ball(146, 56, 4, SB));
  var figA2 = q2(rect(60, 32, 16, 60, SB, 5) + rect(84, 32, 16, 60, YL, 5) + arrow(108, 62, 12, DG) + rect(130, 46, 20, 32, '#b45309', 2));
  var figA3 = q2(ball(82, 44, 13, SK) + '<path d="M69,40 Q82,20 95,40 Q82,32 69,40 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M77,50 Q82,54 87,50', RD, 4) + rect(67, 60, 30, 36, '#7c3aed', 6) + leaf(130, 66, 0.7));
  var figSummary = figJoin;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-betel',
    version: 1,
    minutes: 45,
    summary: q('Vôi là base, lấy H⁺ của polyphenol trong cau. Polyphenol dễ bị oxi hoá, nối lại thành phân tử đỏ nâu. Trầu cau là nét văn hoá, nhưng gây hại cho miệng.', 'Lime is a base and takes H⁺ from areca polyphenols. Oxidised, they join into red-brown molecules. Betel is part of culture but harms the mouth.'),
    terms: [q('miếng trầu', 'betel quid'), q('vôi tôi', 'slaked lime'), q('polyphenol', 'polyphenol'), q('oxi hoá', 'oxidation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa học trong ca dao tục ngữ', verified: '2026-12-27', title: q('Miếng trầu: vì sao đỏ môi, say trầu?', 'Betel: why red lips and giddiness? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fBNwVMbPVoY' },
      { kind: 'video', lang: 'en', source: 'Medicap', verified: '2026-12-27', title: q('600 triệu người nhai chất gây ung thư này (tiếng Anh)', '600 million people chew this carcinogen'), url: 'https://www.youtube.com/watch?v=AkIgiNpJ298' }
    ],
    steps: {
      hook: {
        scenario: q('Bà cố mở cơi trầu. Lá trầu xanh, miếng cau trắng ngà, chút vôi trắng tinh. Chẳng có gì đỏ. Bà gói lại, nhai một lúc, thế mà môi miệng đỏ thắm. Nam ngó vào cơi, tìm mãi không thấy phẩm màu đâu.', 'Great-grandma opens her betel box. A green leaf, a cream slice of areca nut, a dab of pure white lime. Nothing red. She folds them together, chews a while, and her lips turn deep red. Nam peers into the box and finds no dye at all.'),
        prompt: q('Ba món không đỏ, vậy màu đỏ từ đâu ra?', 'None of the three is red, so where does red come from?'),
        figure: { svg: figHook, alt: q('Lá trầu xanh, miếng cau và hũ vôi trắng.', 'A green leaf, a nut and a pot of white lime.') },
        options: [
          { text: q('Từ máu ở chân răng', 'From bleeding gums') },
          { text: q('Từ màu giấu trong lá', 'From dye hidden in leaves') },
          { text: q('Từ một phản ứng mới', 'From a new reaction') }
        ],
        answer: 2,
        reveal: q('Từ một phản ứng mới. Trong cau có nhiều polyphenol không màu hoặc rất nhạt. Vôi là base, làm chúng dễ bị oxi hoá. Các phân tử nối lại với nhau thành phân tử lớn màu đỏ nâu. Màu đỏ là chất mới, sinh ra lúc nhai.', 'From a new reaction. Areca nut is rich in polyphenols with little or no colour. Lime is a base and makes them easy to oxidise. The molecules link up into larger ones that are red-brown. The red is a new substance, born during chewing.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-betel/quid-lab',
        tasks: [
          { id: 'c11tr-t1', auto: true, text: q('Mở Đỏ nhiều hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Redder or less red. Get 4 cases right on the first guess.') },
          { id: 'c11tr-t2', auto: true, text: q('Mở An toàn quanh miếng trầu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe around betel. Get 4 cases right on the first guess.') },
          { id: 'c11tr-t3', auto: false, text: q('Cắt đôi quả táo. Một nửa để yên, một nửa thoa nước chanh. Nửa giờ sau, nửa nào nâu hơn? Rồi đánh dấu.', 'Halve an apple. Leave one half alone and rub lemon juice on the other. Half an hour later, which is browner? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba món gặp nhau', 'When three things meet'), items: [
              { svg: figThree, alt: q('Lá trầu, miếng cau, hũ vôi.', 'A betel leaf, a slice of nut and a pot of lime.'), text: q('Miếng trầu có **lá trầu**, **cau** nhiều **polyphenol**, và **vôi tôi** Ca(OH)₂.', 'A quid has a **betel leaf**, **areca nut** rich in **polyphenols**, and **slaked lime**, Ca(OH)₂.') },
              { svg: figPull, alt: q('Vòng thơm mất hạt đỏ, hạt đi về phía vôi.', 'An aromatic ring losing a red bead towards the lime.'), text: q('Vôi là **base mạnh**. Nó **lấy H⁺** từ nhóm OH của polyphenol, để lại **ion** rất dễ phản ứng.', 'Lime is a **strong base**. It **takes H⁺** from the OH groups of polyphenols, leaving **ions** that react easily.') },
              { svg: figJoin, alt: q('Ba vòng đỏ nối nhau, bên dưới là oxygen.', 'Three red rings joined, with oxygen below.'), text: q('**Oxygen** oxi hoá các ion ấy. Chúng **nối lại** thành phân tử lớn, **màu đỏ nâu**.', '**Oxygen** oxidises those ions. They **link up** into large, **red-brown** molecules.') }
          ] },
          { type: 'check', question: mc('c11tr-c1', 'predict',
            q('Bà cố têm trầu mà quên quệt vôi, chỉ nhai lá trầu với miếng cau. Màu trong miệng sẽ thế nào?', 'Great-grandma folds a quid but forgets the lime and chews just the leaf and the nut. What colour appears in her mouth?'),
            [
              [q('Đỏ hơn mọi khi', 'Redder than usual'), q('Thiếu một chất thì phản ứng mạnh lên được không?', 'Would a missing substance speed things up?')],
              [q('Hầu như không đỏ', 'Hardly any red'), q('Không có base thì phản ứng tạo màu diễn ra rất chậm.', 'With no base the colour-making reaction barely runs.'), true],
              [q('Xanh như lá trầu', 'Green like the leaf'), q('Diệp lục có đậm tới vậy không?', 'Is chlorophyll that strong?')],
              [q('Bảy sắc cầu vồng, nhai tới đâu đổi màu tới đó, đủ cho cả xóm kéo ghế ra xem', 'All the colours of the rainbow, changing with each bite, so that the whole lane brings out chairs to watch'), q('Trong cau có đủ bảy màu không?', 'Does a nut hold seven colours?')]
            ],
            q('Một chút vôi trắng là đủ quyết định màu của cả miếng trầu.', 'A dab of white lime decides the colour of the whole quid.'),
            { svg: figC1, alt: q('Lá trầu và miếng cau.', 'A betel leaf and a piece of areca nut.') }) },
          { type: 'chain', title: q('Trong miệng người nhai', 'In the mouth of a chewer'), items: [
              { svg: figBase, alt: q('Thang màu pH, mũi tên chỉ phía tím.', 'A pH colour scale with an arrow at the purple end.'), text: q('Nước vôi có **pH khoảng 12**. Quệt **quá nhiều vôi** thì rát, **phồng rộp** miệng.', 'Limewater has a **pH of about 12**. **Too much lime** stings and **blisters** the mouth.') },
              { svg: figDizzy, alt: q('Gương mặt choáng váng.', 'A dizzy face.'), text: q('Cau có **arecoline**, chất tác động lên **thần kinh**. Người không quen dễ **say trầu**: nóng mặt, chóng mặt.', 'Areca nut holds **arecoline**, which acts on **nerves**. Beginners may feel **hot and giddy**.') },
              { svg: figStain, alt: q('Hai răng trắng, hai răng nâu đỏ.', 'Two white teeth and two red-brown ones.'), text: q('Phân tử màu **bám lâu ngày** vào men răng, làm răng **sẫm đi**.', 'Over time the coloured molecules **cling to enamel** and **darken** the teeth.') }
          ] },
          { type: 'check', question: mc('c11tr-c2', 'explain',
            q('Bổ quả cau tươi để ngoài dĩa, chẳng thêm gì. Một lúc sau mặt cắt ngả nâu. Vì sao?', 'A fresh areca nut is cut and left on a plate with nothing added. After a while the cut face turns brown. Why?'),
            [
              [q('Dĩa làm dơ cau', 'The plate dirties it'), q('Phần không chạm dĩa có nâu không?', 'Does the side off the plate brown too?')],
              [q('Cau bị nắng nhuộm', 'The sun dyes it'), q('Để trong bóng râm thì sao?', 'What about in the shade?')],
              [q('Bị oxi hoá từ từ', 'It is slowly oxidised'), q('Polyphenol gặp oxygen ngoài không khí. Không có vôi nên chậm và nhạt hơn.', 'Polyphenols meet oxygen in the air. Without lime it is slower and paler.'), true],
              [q('Quả cau xấu hổ vì bị bổ đôi trước mặt đông người nên đỏ mặt rồi sạm luôn cả ngày hôm đó', 'The nut is so embarrassed at being halved in public that it blushes and stays tanned all day long'), q('Quả cau có biết xấu hổ không?', 'Can a nut feel shame?')]
            ],
            q('Táo, chuối, khoai cắt ra ngả nâu cũng cùng một họ phản ứng.', 'Cut apples, bananas and potatoes brown by the same family of reactions.'),
            { svg: figC2, alt: q('Mặt cắt trắng ngà thành nâu.', 'A cream cut face turning brown.') }) },
          { type: 'chain', title: q('Quý mà vẫn có hại', 'Cherished yet harmful'), items: [
              { svg: figTray, alt: q('Mâm đỏ có lá trầu và cau.', 'A red tray with betel leaves and nuts.'), text: q('Mâm trầu cau là **lễ vật cưới hỏi** của người Việt. Giữ **nghi lễ** không cần phải **nhai**.', 'The betel tray is a **wedding gift** in Viet Nam. One can keep the **custom** without **chewing**.') },
              { svg: figRisk, alt: q('Miệng có một đốm trắng.', 'A mouth with a white spot.'), text: q('Cơ quan ung thư của WHO xếp trầu cau vào nhóm **gây ung thư miệng**, **kể cả khi không có thuốc lá**.', 'The WHO’s cancer agency lists betel quid as a **cause of mouth cancer**, **even without tobacco**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể một phản ứng cho gọn. Thật ra có hàng chục polyphenol, và cấu trúc chính xác của chất đỏ vẫn đang được nghiên cứu.', 'We tell it as one reaction. In truth dozens of polyphenols take part, and the red substance is still being studied.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào là base, chất nào bị oxi hoá, và màu mới từ đâu ra?', 'Ask: which is the base, which is oxidised, and where does the new colour come from?') },
        keyPoints: [
          { svg: figPull, alt: q('Base lấy H⁺ của polyphenol.', 'A base takes H⁺ from polyphenols.'), text: q('Chúng dễ bị oxi hoá hơn.', 'They oxidise more easily.') },
          { svg: figJoin, alt: q('Màu đỏ là chất mới sinh ra.', 'The red is a newly made substance.'), text: q('Không có sẵn trong lá hay cau.', 'It is in neither leaf nor nut.') },
          { svg: figRisk, alt: q('Trầu cau có thể gây ung thư miệng.', 'Betel quid can cause mouth cancer.'), text: q('Có vết lạ thì đi khám.', 'Get odd patches checked.') }
        ],
        links: [
          { lesson: 'c11-phenol', note: q('Con đã biết OH gắn vào vòng thơm có tính acid yếu. Vì vậy vôi lấy được H⁺ của nó, điều mà alcohol thường không chịu.', 'You know that OH on an aromatic ring is weakly acidic. That is why lime can take its H⁺, which ordinary alcohols do not allow.') }
        ]
      },
      practice: {
        questions: [
          mc('c11tr-p1', 'find-error',
            q('Bạn nói: “Trầu cau là cây cỏ tự nhiên, ông bà nhai cả ngàn năm. Vậy là vô hại.” Nhầm ở đâu?', 'A friend says, “Betel is natural and people have chewed it for a thousand years. So it is harmless.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nấm độc có phải là tự nhiên không?', 'Are poisonous mushrooms natural?')],
              [q('Mới có trăm năm thôi', 'Just a hundred years'), q('Đổi số năm thì có đổi kết luận không?', 'Would other years change the point?')],
              [q('Trầu cau là đồ nhân tạo', 'Betel is man-made'), q('Cây cau mọc ở đâu?', 'Where do areca palms grow?')],
              [q('Tự nhiên hay lâu đời không chứng minh được là an toàn; phải so tỉ lệ bệnh giữa người nhai và người không nhai', 'Being natural or ancient does not prove safety; you have to compare illness in people who chew and people who do not'), q('Nhiều nghiên cứu đã so như vậy và thấy người nhai bị ung thư miệng nhiều hơn.', 'Many studies did so and found more mouth cancer in chewers.'), true]
            ],
            q('Ngày xưa người ta không biết, vì bệnh đến sau hàng chục năm.', 'People long ago could not tell, as the illness comes decades later.'),
            { svg: figP1, alt: q('Lá trầu và dấu hỏi.', 'A betel leaf and a question mark.') }),
          mc('c11tr-p2', 'what-if',
            q('Trong phòng thí nghiệm, người ta trộn trầu, cau, vôi trong bình kín chỉ có khí nitrogen. Màu ra sao?', 'In a laboratory, leaf, nut and lime are mixed in a sealed jar holding just nitrogen gas. What about the colour?'),
            [
              [q('Đỏ rực như thường', 'As red as ever'), q('Trong bình thiếu chất gì so với ngoài trời?', 'What is the jar missing?')],
              [q('Xanh lam', 'Blue'), q('Nitrogen có màu xanh không?', 'Is nitrogen blue?')],
              [q('Lên màu rất yếu', 'A very faint colour'), q('Bước nối các phân tử lại cần oxygen.', 'The step that joins molecules needs oxygen.'), true],
              [q('Miếng trầu nín thở được ba phút rồi gõ vào thành bình đòi ra ngoài đi dự đám cưới', 'The quid holds its breath for three minutes, then knocks on the glass and asks to go out to a wedding'), q('Miếng trầu có thở không?', 'Does a quid breathe?')]
            ],
            q('Người ta bơm nitrogen vào gói trà, cà phê cũng để ngăn oxi hoá.', 'Tea and coffee are packed under nitrogen for the same reason.'),
            { svg: figP2, alt: q('Bình kín có hỗn hợp vàng.', 'A sealed jar with a yellow mixture.') }),
          mc('c11tr-p3', 'explain',
            q('Bà cố có mảng trắng bên trong má, không đau. Bác sĩ vẫn muốn bà tới khám sớm. Vì sao?', 'Great-grandma has a white patch inside her cheek. It does not hurt, yet the doctor wants to see her soon. Why?'),
            [
              [q('Bác sĩ thích màu trắng', 'Doctors like white'), q('Khám để ngắm màu à?', 'Is the visit for the colour?')],
              [q('Mảng trắng không đau vẫn có thể là tổn thương tiền ung thư; tìm ra lúc này dễ chữa hơn nhiều so với đợi tới khi đau', 'A painless white patch may still be an early step towards cancer, and it is far easier to treat now than once it hurts'), q('Không đau chưa chắc là không sao.', 'No pain does not mean no problem.'), true],
              [q('Để cạo cho má hồng lại', 'To scrape it pink'), q('Cạo có biết nguyên nhân không?', 'Would scraping tell the cause?')],
              [q('Vì bà quên đánh răng', 'She forgot to brush'), q('Chải răng có làm hết mảng đó không?', 'Would brushing remove it?')]
            ],
            q('Vết loét trong miệng quá hai tuần không lành cũng nên đi khám.', 'A mouth sore that has not healed in two weeks needs a check as well.'),
            { svg: figP3, alt: q('Khoé miệng có đốm trắng và kính lúp.', 'A mouth with a white spot and a magnifier.') }),
          {
            id: 'c11tr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O. Có 0,37 g Ca(OH)₂ (74 g/mol). Cần bao nhiêu mmol HCl để trung hoà vừa đủ?', 'Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O. You have 0.37 g of Ca(OH)₂ (74 g/mol). How many mmol of HCl neutralise it exactly?'),
            figure: { svg: figP4, alt: q('Vôi và bình acid.', 'Lime and a flask of acid.') },
            answer: 10, tolerance: 0, unit: q('mmol', 'mmol'),
            commonErrors: [
              { value: 5, feedback: q('Mỗi Ca(OH)₂ có mấy nhóm OH?', 'How many OH groups are in each Ca(OH)₂?') },
              { value: 2.5, feedback: q('Con chia đôi thay vì nhân đôi.', 'You halved when you should double.') }
            ],
            wrongFeedback: q('Đổi khối lượng ra mol, rồi ra mmol.', 'Turn mass into moles, then into mmol.'),
            hint: q('Một phần Ca(OH)₂ cần hai phần HCl.', 'One part of Ca(OH)₂ needs two of HCl.'),
            explain: q('Đây là phép tính trên giấy. Đừng bao giờ dùng acid để “chữa” khi bị dính vôi.', 'This is a paper exercise. Never use acid to “treat” lime on skin.')
          },
          {
            id: 'c11tr-p5', type: 'order', kind: 'predict',
            prompt: q('Màu đỏ xuất hiện: xếp thứ tự.', 'The red appears: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trầu, cau, vôi được nghiền nát', 'Leaf, nut and lime are crushed') },
              { text: q('Vôi lấy H⁺ của polyphenol', 'Lime takes H⁺ from polyphenols') },
              { text: q('Oxygen nối chúng lại với nhau', 'Oxygen links them together') },
              { text: q('Phân tử lớn màu đỏ nâu hiện ra', 'Large red-brown molecules appear') }
            ],
            wrongFeedback: q('Các chất phải gặp nhau trước đã, bằng cách nào?', 'The substances must meet first; how?'),
            hint: q('Nghiền, lấy H⁺, nối, hiện màu.', 'Crush, take H⁺, link, colour.'),
            explain: q('Mất H⁺ rồi thì polyphenol bị oxi hoá dễ hơn hẳn.', 'Once H⁺ is gone, polyphenols are oxidised far more easily.')
          },
          mc('c11tr-p6', 'compute',
            q('Một mẫu nước vôi trong có nồng độ OH⁻ là 0,01 mol/L ở 25 °C. pH của nó bằng bao nhiêu?', 'A sample of limewater has an OH⁻ concentration of 0.01 mol/L at 25 °C. What is its pH?'),
            [
              [q('pH 12', 'pH 12'), q('pOH bằng 2, lấy 14 trừ đi.', 'The pOH is 2; subtract from 14.'), true],
              [q('pH 2', 'pH 2'), q('Đó là pOH. Nước vôi là acid hay base?', 'That is the pOH. Is limewater an acid or a base?')],
              [q('pH 16', 'pH 16'), q('Con cộng thay vì trừ.', 'You added when you should subtract.')],
              [q('pH 7', 'pH 7'), q('Số đó là của nước tinh khiết.', 'That belongs to pure water.')]
            ],
            q('Base mạnh như vậy đủ làm rát niêm mạc miệng nếu quệt nhiều vôi.', 'A base that strong can sting the lining of the mouth if too much is used.'),
            { svg: figP6, alt: q('Ống nghiệm nước vôi và ô màu tím.', 'A tube of limewater and a purple strip.') })
        ]
      },
      apply: {
        intro: q('Lời thách ở đám cưới, tuýp keo, và cơi trầu của bà cố.', 'A dare at a wedding, tubes of glue and Great-grandma’s betel box.'),
        questions: [
          mc('c11tr-a1', 'real-world',
            q('Đám cưới, các bạn thách nhau nhai thử miếng cau. Lan nhai xong thì mặt nóng bừng, chóng mặt, vã mồ hôi, buồn nôn. Làm gì?', 'At a wedding, friends dare each other to chew areca nut. Lan tries it and at once feels hot, giddy, sweaty and sick. What do you do?'),
            [
              [q('Bảo Lan nhổ ra, súc miệng, ngồi nghỉ, và gọi người lớn ngay', 'Have Lan spit it out, rinse, sit down, and fetch an adult at once'), q('Chất trong cau tác động lên thần kinh và tim. Phải có người lớn theo dõi.', 'A substance in the nut acts on nerves and heart. An adult must keep watch.'), true],
              [q('Nhai thêm cho quen dần', 'Chew more to get used to it'), q('Thêm chất đó thì triệu chứng giảm hay tăng?', 'Would more of it ease the symptoms?')],
              [q('Uống ly bia cho tỉnh táo', 'Drink beer to wake up'), q('Bia có làm người ta tỉnh không?', 'Does beer wake anyone up?')],
              [q('Mời Lan lên sân khấu xoay vòng vòng, vì chóng mặt sẵn rồi nên múa điệu này sẽ rất tự nhiên', 'Invite Lan on stage to spin round and round, as someone giddy already will look so natural in this dance'), q('Xoay thêm thì có hết chóng mặt không?', 'Does spinning cure giddiness?')]
            ],
            q('Khó thở, đau ngực, ngất hoặc co giật thì gọi 115.', 'Trouble breathing, chest pain, fainting or a fit: call 115.'),
            { svg: figA1, alt: q('Gương mặt đỏ, nhăn nhó, đổ mồ hôi.', 'A red, screwed-up face with sweat.') }),
          mc('c11tr-a2', 'connect',
            q('Keo dán hai thành phần: để riêng trong từng tuýp thì vẫn lỏng và trong. Bóp ra trộn lại, nó cứng và ngả màu. Giống điều gì trong bài?', 'Two-part glue stays runny and clear in its separate tubes. Squeeze both out, mix them, and it hardens and takes on colour. What in the lesson is this like?'),
            [
              [q('Nhai cau thấy nóng mặt', 'Feeling hot from areca nut'), q('Tuýp keo có thần kinh không?', 'Do glue tubes have nerves?')],
              [q('Mâm trầu cau ngày cưới', 'The betel tray at a wedding'), q('Có ai đang làm lễ không?', 'Is there a ceremony?')],
              [q('Lá trầu có diệp lục', 'Chlorophyll in the leaf'), q('Keo có sẵn màu từ đầu không?', 'Was the colour there at first?')],
              [q('Để riêng thì yên ổn, gặp nhau mới phản ứng và sinh ra thứ mới, có tính chất không món nào có sẵn', 'Apart they are quiet; together they react and make something new, with a quality neither one had before'), q('Màu mới là dấu hiệu có chất mới.', 'A new colour is a sign of a new substance.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: keo cứng lại nhờ mạch phân tử đan nhau, còn miếng trầu chủ yếu là bị oxi hoá.', 'The picture breaks at one point: glue sets as chains knit together, while a quid is mostly being oxidised.'),
            { svg: figA2, alt: q('Hai tuýp keo và miếng keo nâu.', 'Two tubes of glue and a brown set piece.') }),
          {
            id: 'c11tr-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ thấy bà cố nhai trầu thì bịt mũi, la lên: “Miệng bà ghê quá, như ma!” Bà lặng thinh, cất cơi trầu đi. Con nói gì với em, và với bà?', 'A young cousin sees Great-grandma chewing betel, holds their nose and shouts, “Your mouth is scary, like a ghost!” She falls silent and puts the box away. What do you say to each of them?'),
            figure: { svg: figA3, alt: q('Bà cố và lá trầu.', 'Great-grandma and a betel leaf.') },
            points: [
              q('Dặn em không chê bà; màu đỏ là phản ứng hoá học.', 'Tell the child not to mock; the red is chemistry.'),
              q('Xin lỗi và hỏi chuyện để bà vui lại.', 'Say sorry to her and ask for a story to cheer her up.'),
              q('Lúc khác, nhẹ nhàng rủ bà đi khám miệng.', 'Another time, gently invite her for a mouth check.')
            ],
            model: q('Con kéo em ra: “Đỏ là do vôi với cau gặp nhau thôi. Em nói vậy bà buồn đó, ra xin lỗi bà đi.” Rồi con ngồi cạnh bà: “Bà kể con nghe hồi cưới, mâm trầu của bà ra sao?” Cuối tuần, con rủ bà: “Bà cháu mình đi khám răng miệng nha.”', 'I take the child aside: “It is red because lime met the nut. That hurt her, so go and say sorry.” Then I sit beside her: “Tell me about the betel tray at your wedding.” At the weekend I ask, “Shall we both go for a mouth check?”'),
            explain: q('Bà nhai mấy chục năm, bỏ ngay rất khó. Bác sĩ có cách giúp giảm dần.', 'After decades it is very hard to stop at once. Doctors can help her cut down.')
          }
        ],
        mission: q('Hỏi người lớn tuổi trong nhà: ngày xưa mâm trầu cau trong lễ cưới có ý nghĩa gì? Ghi lại một câu chuyện.', 'Ask an older person at home what the betel tray meant at weddings in the old days. Write down one story.')
      },
      review: {
        cards: [
          { id: 'c11tr-r1', front: q('Màu đỏ của miếng trầu từ đâu ra?', 'Where does the red of a quid come from?'), back: q('Polyphenol bị oxi hoá khi có vôi.', 'Polyphenols oxidised in the presence of lime.') },
          { id: 'c11tr-r2', front: q('Vôi tôi đóng vai trò gì?', 'What does slaked lime do?'), back: q('Là base, lấy H⁺ của polyphenol.', 'As a base it takes H⁺ from polyphenols.') },
          { id: 'c11tr-r3', front: q('Vì sao quả táo cắt ra bị nâu?', 'Why does a cut apple brown?'), back: q('Polyphenol gặp oxygen trong không khí.', 'Polyphenols meet oxygen in the air.') },
          { id: 'c11tr-r4', front: q('Vì sao người mới nhai dễ chóng mặt?', 'Why do beginners get giddy?'), back: q('Arecoline tác động lên thần kinh.', 'Arecoline acts on the nerves.') },
          { id: 'c11tr-r5', front: q('Trầu cau tự nhiên có an toàn không?', 'Natural betel: is it safe?'), back: q('Không, có thể gây ung thư miệng.', 'No, it can cause mouth cancer.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
