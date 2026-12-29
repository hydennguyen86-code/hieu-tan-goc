/* Lesson: c12-quinine — Quinine: alkaloid từ vỏ canh ki na, tính base của N, muối dễ tan, ký sinh trùng sốt rét, kháng thuốc, an toàn thuốc (Hoá 12, amine, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-quinine/bark-lab'].model, D = M.draw;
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
  var BN = '#b45309', TB = '#38bdf8';
  function bark(x, y, k) { return '<path d="M' + (x - 14 * k) + ',' + (y - 28 * k) + ' Q' + (x - 6 * k) + ',' + y + ' ' + (x - 14 * k) + ',' + (y + 28 * k) + ' H' + (x + 14 * k) + ' Q' + (x + 6 * k) + ',' + y + ' ' + (x + 14 * k) + ',' + (y - 28 * k) + ' Z" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 3 * k) + ',' + (y - 20 * k) + ' V' + (y + 18 * k) + ' M' + (x + 5 * k) + ',' + (y - 14 * k) + ' V' + (y + 22 * k), '#fde68a', 3); }
  function mosq(x, y, k) { return path('M' + (x - 18 * k) + ',' + (y + 14 * k) + ' L' + (x - 6 * k) + ',' + y + ' M' + (x - 4 * k) + ',' + (y + 18 * k) + ' L' + x + ',' + y + ' M' + (x + 12 * k) + ',' + (y + 16 * k) + ' L' + (x + 5 * k) + ',' + y + ' M' + (x + 14 * k) + ',' + (y - 2 * k) + ' L' + (x + 26 * k) + ',' + (y + 10 * k), INK, 3) + '<ellipse cx="' + (x - 2 * k) + '" cy="' + y + '" rx="' + 14 * k + '" ry="' + 5 * k + '" fill="' + DG + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 14 * k, y - 3 * k, 5 * k, DG) + '<path d="M' + (x + 2 * k) + ',' + (y - 5 * k) + ' L' + (x - 16 * k) + ',' + (y - 20 * k) + ' L' + (x - 6 * k) + ',' + (y - 22 * k) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function glass(x, y, c) { return '<path d="M' + (x - 14) + ',' + (y - 24) + ' H' + (x + 14) + ' L' + (x + 10) + ',' + (y + 24) + ' H' + (x - 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function cell(x, y, r) { return ball(x, y, r, '#f87171'); }
  function pill(x, y, c) { return rect(x - 15, y - 7, 15, 14, c, 6) + rect(x, y - 7, 15, 14, WH, 6); }
  var figHook = q2(bark(82, 62, 1) + mosq(128, 52, 0.85));

  /* learning part 1 */
  var figPure = mid(bark(76, 60, 0.95) + path('M98,60 H114 M107,53 L114,60 L107,67', DG, 4) + '<path d="M122,82 Q136,50 150,82 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>');
  var figBase = mid(ball(80, 60, 24, TB) + S.t(80, 68, 'N', 'N', { size: 23, weight: 800, fill: INK }) + ball(111, 53, 4, INK) + ball(111, 67, 4, INK) + path('M136,60 H122 M128,54 L122,60 L128,66', RD, 4) + ball(147, 60, 7, RD));
  var figSalt = mid(glass(78, 60, '#e0f2fe') + '<path d="M68,82 Q78,70 88,82 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + path('M98,60 H112 M105,53 L112,60 L105,67', DG, 4) + glass(134, 60, '#e0f2fe') + ball(130, 52, 2.5, INK) + ball(138, 62, 2.5, INK) + ball(131, 72, 2.5, INK));

  /* learning part 2 */
  var figParasite = mid(cell(104, 60, 32) + path('M96,48 Q112,42 114,58 Q112,70 100,68', '#7c3aed', 6) + ball(100, 57, 5, '#7c3aed'));
  var figWaste = mid(cell(82, 60, 25) + ball(78, 58, 9, '#7c3aed') + rect(90, 60, 8, 8, INK, 1) + rect(82, 71, 8, 8, INK, 1) + pill(136, 60, TB));
  var figPair = mid(pill(82, 48, TB) + pill(126, 48, OR) + path('M104,58 V74 M97,67 L104,74 L111,67', DG, 4) + ball(104, 90, 9, '#7c3aed') + path('M92,80 L116,100 M116,80 L92,100', RD, 4));

  /* learning part 3 */
  var figEar = mid('<path d="M78,34 Q104,24 108,50 Q108,64 96,70 Q94,90 80,86 Q72,82 76,66 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M118,46 Q126,58 118,70 M130,38 Q144,58 130,78', RD, 4));
  var figTest = mid('<path d="M78,28 Q96,54 96,68 Q94,84 78,84 Q62,84 60,68 Q60,54 78,28 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="4"/>' + rect(112, 40, 36, 46, WH, 3) + path('M120,52 H140 M120,62 H140 M120,72 H132', INK, 3));

  /* questions */
  var figC1 = q2(glass(82, 60, '#e0f2fe') + '<path d="M72,82 Q82,68 92,82 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + ball(132, 58, 15, YL) + path('M147,58 L152,58', YL, 5));
  var figC2 = q2(rect(64, 22, 80, 10, '#7c3aed', 3) + path('M84,38 V46 M124,38 V46', '#7c3aed', 4) + glass(84, 76, TB) + glass(124, 76, WH));
  var figP1 = q2(glass(82, 62, '#e0f2fe') + path('M88,38 L98,22', RD, 4) + mosq(128, 62, 0.7));
  var figP2 = q2(glass(82, 62, '#e0f2fe') + rect(116, 44, 34, 40, WH, 4) + path('M124,56 H142 M124,68 H142', BL, 4));
  var figP3 = q2(pill(82, 60, TB) + glass(132, 62, '#e0f2fe'));
  var figP4 = q2(path('M60,88 H148 M104,88 V44 M68,46 H140', INK, 4) + '<path d="M66,44 Q76,28 88,44 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + rect(122, 28, 16, 16, GY, 2));
  var figP5 = ABC;
  var figP6 = q2(ball(77, 60, 23, TB) + S.t(77, 68, 'N', 'N', { size: 22, weight: 800, fill: INK }) + ball(131, 60, 23, TB) + S.t(131, 68, 'N', 'N', { size: 22, weight: 800, fill: INK }));
  var figA1 = q2('<path d="M56,92 L74,40 L92,92 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>' + rect(120, 28, 12, 50, WH, 6) + ball(126, 84, 10, RD) + path('M126,80 V46', RD, 5));
  var figA2 = q2(rect(74, 24, 56, 74, BN, 3) + ball(120, 48, 6, YL) + ball(120, 76, 6, GY) + path('M120,48 V54 M120,76 V82', INK, 3));
  var figA3 = q2(rect(66, 24, 40, 74, INK, 6) + rect(71, 32, 30, 56, WH, 2) + '<path d="M80,48 L94,60 L80,72 Z" fill="' + RD + '" stroke="none"/>' + path('M126,30 Q142,44 128,58 Q116,72 134,92', GN, 6));
  var figSummary = figBase;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-quinine',
    version: 1,
    minutes: 45,
    summary: q('Quinine là alkaloid trong vỏ cây canh ki na, có N mang tính base nên tạo muối dễ tan với acid. Nó từng cứu nhiều người, nhưng là thuốc phải kê đơn.', 'Quinine is an alkaloid from cinchona bark. Its N is basic, so acids turn it into soluble salts. It saved many lives but needs a prescription.'),
    terms: [q('alkaloid', 'alkaloid'), q('amine', 'amine'), q('muối ammonium', 'ammonium salt'), q('ký sinh trùng sốt rét', 'malaria parasite')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cần Nguyễn official', verified: '2026-12-27', title: q('Vỏ cây canh ki na và bệnh sốt rét', 'Cinchona bark and malaria (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fZyZl7dw8zs' },
      { kind: 'video', lang: 'en', source: 'Museum of Science', verified: '2026-12-27', title: q('Vì sao nước tonic phát sáng? (tiếng Anh)', 'Why does tonic water glow?'), url: 'https://www.youtube.com/watch?v=xUvLKXHMZqo' }
    ],
    steps: {
      hook: {
        scenario: q('Mấy trăm năm trước, sốt rét giết người khắp nơi. Ở dãy Andes, người ta dùng một thứ vỏ cây đắng nghét cho người sốt uống, và nhiều người đỡ hẳn. Tàu buôn chở vỏ cây đi khắp thế giới, đắt như vàng. Mãi sau, hai nhà hoá học Pháp mới tìm ra bí mật.', 'Centuries ago malaria killed people everywhere. In the Andes a terribly bitter tree bark was given to people with fever, and many got better. Ships carried it round the world at the price of gold. Much later two French chemists found its secret.'),
        prompt: q('Điều gì trong vỏ cây giúp người bệnh?', 'What in the bark helped the sick?'),
        figure: { svg: figHook, alt: q('Miếng vỏ cây và con muỗi.', 'A piece of bark and a mosquito.') },
        options: [
          { text: q('Vị đắng làm người bệnh sợ', 'The bitterness scares illness') },
          { text: q('Vỏ cây giữ ấm cơ thể', 'Bark keeps the body warm') },
          { text: q('Một chất diệt ký sinh trùng', 'A substance that kills parasites') }
        ],
        answer: 2,
        reveal: q('Một chất diệt ký sinh trùng. Năm 1820, người ta tách được nó từ vỏ cây và gọi là quinine. Phân tử có nitrogen mang tính base, thuộc nhóm alkaloid. Nó gây rối loạn ký sinh trùng sốt rét sống trong hồng cầu. Vị đắng chỉ đi kèm, không phải thứ chữa bệnh.', 'A substance that kills parasites. In 1820 it was isolated from the bark and named quinine. The molecule has basic nitrogen and is an alkaloid. It disrupts malaria parasites living in red blood cells. The bitterness just comes along; it is not the cure.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-quinine/bark-lab',
        tasks: [
          { id: 'c12qn-t1', auto: true, text: q('Mở Nguy cơ sốt rét. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Risk of malaria. Get 4 cases right on the first guess.') },
          { id: 'c12qn-t2', auto: true, text: q('Mở Dùng thuốc an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using medicine safely. Get 4 cases right on the first guess.') },
          { id: 'c12qn-t3', auto: false, text: q('Sau khi làm cá, ngửi tay. Rửa nước lã, ngửi lại. Rồi xoa chanh, rửa, ngửi lần nữa. Lần nào hết tanh? Amine gặp acid đó. Rồi đánh dấu.', 'After handling fish, smell your hands. Rinse with water and smell again. Then rub with lemon, rinse and smell once more. When does it fade? That is an amine meeting an acid. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bí mật trong vỏ cây', 'The secret in the bark'), items: [
              { svg: figPure, alt: q('Vỏ cây thành bột trắng.', 'Bark turning into a white powder.'), text: q('Năm **1820**, Pelletier và Caventou tách được chất tinh khiết từ **vỏ cây canh ki na**: **quinine**.', 'In **1820** Pelletier and Caventou isolated the pure substance from **cinchona bark**: **quinine**.') },
              { svg: figBase, alt: q('Nguyên tử N với cặp electron nhận H màu đỏ.', 'An N atom whose electron pair takes a red H.'), text: q('Quinine là **alkaloid**. Nguyên tử **N** còn **cặp electron**, nhận được **H⁺**: nó là **base**.', 'Quinine is an **alkaloid**. Its **N** has a **lone pair** that accepts **H⁺**: it is a **base**.') },
              { svg: figSalt, alt: q('Li có bột lắng, li có hạt tan đều.', 'A glass with settled powder and one with it dissolved.'), text: q('Dạng gốc **ít tan** trong nước. Dạng **ion** thì được các phân tử nước **kéo đi** dễ dàng.', 'The free form is **poorly soluble**. As an **ion** it is readily **carried off** by water molecules.') }
          ] },
          { type: 'check', question: mc('c12qn-c1', 'predict',
            q('Bột quinine lắng dưới đáy li nước, khuấy mãi vẫn đục. Nhỏ vào ít nước chanh rồi khuấy. Chuyện gì xảy ra?', 'Quinine powder sits at the bottom of a glass of water and stays cloudy however long you stir. Add some lemon juice and stir. What happens?'),
            [
              [q('Lắng xuống nhiều hơn', 'More of it settles'), q('Chanh có tính acid. Acid gặp base thì sao?', 'Lemon is an acid. What does acid do to a base?')],
              [q('Bột tan, nước trong dần', 'It dissolves and clears'), q('Quinine nhận H⁺, thành ion dễ tan.', 'Quinine takes H⁺ and becomes an ion that dissolves well.'), true],
              [q('Không có gì thay đổi', 'Nothing changes'), q('Trong phân tử có nhóm nào phản ứng với acid không?', 'Is there a group that reacts with acid?')],
              [q('Li nước đứng dậy cảm ơn, rồi tự rót mình sang li khác cho đỡ đắng miệng', 'The glass stands up, says thank you and pours itself into another glass to feel less bitter'), q('Li nước có biết rót mình không?', 'Can a glass pour itself?')]
            ],
            q('Đây chỉ là chuyện kể để hiểu hoá học. Đừng tự pha thuốc ở nhà.', 'This is just a story to explain the chemistry. Never mix medicines at home.'),
            { svg: figC1, alt: q('Li nước có bột trắng và trái chanh.', 'A glass with white powder and a lemon.') }) },
          { type: 'chain', title: q('Trận chiến trong hồng cầu', 'The battle in red cells'), items: [
              { svg: figParasite, alt: q('Ký sinh trùng tím trong hồng cầu đỏ.', 'A purple parasite in a red cell.'), text: q('Ký sinh trùng sốt rét **sống trong hồng cầu** và **ăn hemoglobin**.', 'Malaria parasites **live in red cells** and **eat haemoglobin**.') },
              { svg: figWaste, alt: q('Hạt chất thải đen và viên thuốc.', 'Black waste grains and a capsule.'), text: q('Ăn xong còn lại **heme độc**, chúng phải **đóng gói** lại. Quinine được cho là **phá việc đó**.', 'This leaves **toxic heme**, which they must **pack away**. Quinine is thought to **block that**.') },
              { svg: figPair, alt: q('Hai viên thuốc khác màu diệt ký sinh trùng.', 'Two capsules of different colours killing a parasite.'), text: q('Ký sinh trùng dần **kháng thuốc**. Nay WHO khuyên **phối hợp thuốc** có **artemisinin**.', 'Parasites became **resistant**. The WHO now advises **combinations** with **artemisinin**.') }
          ] },
          { type: 'check', question: mc('c12qn-c2', 'explain',
            q('Dưới đèn tử ngoại, li nước tonic (có quinine) sáng xanh lam, còn li nước suối vẫn tối. Vì sao?', 'Under an ultraviolet lamp a glass of tonic water, which has quinine, glows blue while plain water stays dark. Why?'),
            [
              [q('Tonic có bóng đèn nhỏ', 'Tonic hides tiny bulbs'), q('Có ai lắp đèn vào chai không?', 'Did anyone wire the bottle?')],
              [q('Tonic lạnh hơn nước suối', 'Tonic is colder'), q('Để hai li ấm bằng nhau thì sao?', 'What if both are equally warm?')],
              [q('Quinine nhận tia, phát ánh xanh', 'Quinine turns the rays blue'), q('Nó hấp thụ tia tử ngoại rồi phát ra ánh sáng nhìn thấy được.', 'It absorbs ultraviolet and gives out light we can see.'), true],
              [q('Li tonic thấy đèn tím nên tưởng tới giờ biểu diễn, vội mặc áo kim tuyến rồi lên sân khấu', 'Seeing the purple lamp, the tonic thinks the show is starting, puts on a sparkly shirt and goes on stage'), q('Li nước có mặc áo không?', 'Do drinks wear shirts?')]
            ],
            q('Đó là huỳnh quang, giống mực bút dạ quang. Đừng nhìn thẳng vào đèn tử ngoại.', 'That is fluorescence, like highlighter ink. Never look straight into an ultraviolet lamp.'),
            { svg: figC2, alt: q('Đèn tím chiếu hai li, một li xanh.', 'A purple lamp over two glasses, one blue.') }) },
          { type: 'chain', title: q('Thuốc quý mà dữ', 'Precious but fierce'), items: [
              { svg: figEar, alt: q('Cái tai với sóng đỏ.', 'An ear with red waves.'), text: q('Quinine hay gây **ù tai**, chóng mặt, có khi **rối loạn nhịp tim**. Chỉ dùng khi **bác sĩ kê**.', 'It often causes **ringing ears** and dizziness, sometimes **heart rhythm trouble**. **Doctors only**.') },
              { svg: figTest, alt: q('Giọt máu và tờ kết quả.', 'A drop of blood and a result sheet.'), text: q('Sốt sau khi ở **vùng có sốt rét**: đi **thử máu** ngay, **đừng tự chữa**.', 'Fever after being in a **malaria area**: get a **blood test** at once, **do not self-treat**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói quinine phá việc đóng gói heme. Đó là giả thuyết chính, các nhà khoa học vẫn đang kiểm tra.', 'We say quinine blocks heme packing. That is the leading idea, and scientists are still testing it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vì sao một chất trong cây lại có tính base? Nhìn vào nguyên tử nào?', 'Ask: why is a plant substance a base? Which atom tells you?') },
        keyPoints: [
          { svg: figBase, alt: q('N nhận H⁺ nên quinine là base.', 'N accepts H⁺, so quinine is a base.'), text: q('Giống các amine khác.', 'Just like other amines.') },
          { svg: figSalt, alt: q('Dạng ion tan trong nước tốt hơn.', 'The ion dissolves better in water.'), text: q('Nhờ vậy làm được thuốc.', 'That makes a usable drug.') },
          { svg: figTest, alt: q('Sốt sau chuyến đi rừng: thử máu.', 'Fever after a forest trip: blood test.'), text: q('Đừng tự uống thuốc.', 'Do not treat yourself.') }
        ],
        links: [
          { lesson: 'c12-amine', note: q('Con đã biết amine có tính base vì N còn cặp electron. Alkaloid là các chất có N trong cây, và phần lớn cũng mang tính ấy.', 'You know that amines are basic because N has a lone pair. Alkaloids are nitrogen compounds from plants, and most share that trait.') }
        ]
      },
      practice: {
        questions: [
          mc('c12qn-p1', 'find-error',
            q('Bạn nói: “Nước tonic có quinine, mà quinine trị sốt rét. Vậy cứ uống tonic là khỏi cần thuốc.” Nhầm ở đâu?', 'A friend says, “Tonic water has quinine, and quinine treats malaria. So drinking tonic replaces the medicine.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mỗi lon có bao nhiêu quinine?', 'How much quinine is in a can?')],
              [q('Quinine không trị sốt rét', 'It never treats malaria'), q('Người ta đã dùng nó mấy trăm năm rồi mà?', 'Was it not used for centuries?')],
              [q('Phải uống tonic thật lạnh', 'It must be ice-cold'), q('Nhiệt độ có làm tăng lượng thuốc không?', 'Does cold add more drug?')],
              [q('Có chất đó chưa đủ, còn phải đúng liều; nước ngọt chỉ có một chút để tạo vị đắng, thấp hơn liều chữa bệnh rất nhiều', 'Having the substance is not enough, the dose matters too; a soft drink holds just a trace for taste, far below a treatment dose'), q('Liều lượng quyết định nó là gia vị, là thuốc hay là chất độc.', 'Dose decides whether it is a flavour, a medicine or a poison.'), true]
            ],
            q('Sốt rét chữa trễ có thể chết người, nên phải đi khám ngay.', 'Malaria treated late can kill, so see a doctor at once.'),
            { svg: figP1, alt: q('Li nước có ống hút và con muỗi.', 'A glass with a straw and a mosquito.') }),
          mc('c12qn-p2', 'what-if',
            q('Giả sử li dung dịch muối quinine đang trong veo. Người ta thêm xút loãng vào từng giọt. Li nước sẽ thế nào?', 'Suppose a solution of a quinine salt is perfectly clear. Dilute sodium hydroxide is added drop by drop. What does the glass look like?'),
            [
              [q('Trong hơn nữa', 'Even clearer'), q('Xút lấy đi thứ gì của ion quinine?', 'What does the hydroxide take from the ion?')],
              [q('Hoá thành màu đen', 'It turns black'), q('Có chất đen nào sinh ra không?', 'Is any black substance made?')],
              [q('Vẩn đục trắng trở lại', 'Cloudy white again'), q('OH⁻ lấy mất H⁺, quinine trở về dạng khó tan.', 'OH⁻ takes the H⁺ away and quinine goes back to its poorly soluble form.'), true],
              [q('Li nước sôi sùng sục rồi hát vang bài ca chia tay mùa hè', 'It boils furiously and bursts into a farewell song for summer'), q('Vài giọt xút có làm nước biết hát không?', 'Can a few drops make water sing?')]
            ],
            q('Phản ứng acid – base này đi được cả hai chiều.', 'This acid–base reaction runs both ways.'),
            { svg: figP2, alt: q('Li dung dịch và lọ hoá chất.', 'A glass of solution and a bottle.') }),
          mc('c12qn-p3', 'explain',
            q('Trên nhãn thuốc viên thường ghi “quinine sulfate”, tức là dạng muối, chứ không ghi mỗi “quinine”. Vì sao người ta làm dạng muối?', 'The label on tablets usually says “quinine sulfate”, a salt, rather than just “quinine”. Why make the salt?'),
            [
              [q('Vì muối ăn rẻ', 'Table salt is cheap'), q('Muối ở đây có phải muối ăn không?', 'Is this the salt you eat?')],
              [q('Dạng muối tan trong nước tốt hơn, nên thuốc hoà ra trong bụng và đi vào máu dễ hơn', 'The salt dissolves better in water, so the drug spreads out in the gut and gets into the blood more easily'), q('Thuốc không tan thì khó được hấp thu.', 'A drug that does not dissolve is hard to absorb.'), true],
              [q('Để viên thuốc mặn hơn', 'To make it salty'), q('Quinine sulfate có vị gì?', 'What does quinine sulfate taste of?')],
              [q('Để tên nghe dài hơn', 'For a longer name'), q('Tên dài có chữa bệnh giỏi hơn không?', 'Do long names heal better?')]
            ],
            q('Rất nhiều thuốc có nhóm amine cũng được bán ở dạng muối, như “hydrochloride”.', 'Many amine drugs are sold as salts too, such as a “hydrochloride”.'),
            { svg: figP3, alt: q('Viên thuốc và li nước.', 'A capsule and a glass of water.') }),
          {
            id: 'c12qn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Quinine có khối lượng mol 324 g/mol. Mỗi phân tử nhận được tối đa 2 ion H⁺. Cần bao nhiêu mmol HCl cho 8,1 g quinine?', 'Quinine has a molar mass of 324 g/mol. Each molecule can take up at most 2 H⁺ ions. How many mmol of HCl does 8.1 g of quinine need?'),
            figure: { svg: figP4, alt: q('Cân có bột trắng.', 'A balance with white powder.') },
            answer: 50, tolerance: 0, unit: q('mmol', 'mmol'),
            commonErrors: [
              { value: 25, feedback: q('Mỗi phân tử nhận mấy H⁺?', 'How many H⁺ does each molecule take?') },
              { value: 12.5, feedback: q('Con chia đôi thay vì nhân đôi.', 'You halved when you should double.') }
            ],
            wrongFeedback: q('Tính số mol quinine trước.', 'First find the moles of quinine.'),
            hint: q('Có 25 mmol quinine, mỗi cái nhận hai H⁺.', 'There are 25 mmol of quinine, each taking two H⁺.'),
            explain: q('Hai nguyên tử N có tính base mạnh yếu khác nhau: N này nhận H⁺ trước, N kia nhận sau.', 'The two N atoms differ in basic strength: one takes H⁺ first, the other later.')
          },
          {
            id: 'c12qn-p5', type: 'order', kind: 'predict',
            prompt: q('Hành trình của bệnh sốt rét: xếp thứ tự.', 'The course of malaria: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Muỗi mang mầm bệnh đốt người', 'An infected mosquito bites') },
              { text: q('Ký sinh trùng vào gan', 'Parasites go to the liver') },
              { text: q('Chúng chui vào hồng cầu', 'They enter red blood cells') },
              { text: q('Hồng cầu vỡ, người bệnh sốt rét run', 'Cells burst and fever with chills begins') }
            ],
            wrongFeedback: q('Sau vết đốt, ký sinh trùng trốn ở đâu trước?', 'After the bite, where do they hide first?'),
            hint: q('Đốt, gan, hồng cầu, sốt.', 'Bite, liver, red cells, fever.'),
            explain: q('Vì có thời gian ủ bệnh nên về nhà cả tuần, có khi cả tháng sau mới sốt.', 'Because of this delay, fever may start a week or even months after coming home.')
          },
          mc('c12qn-p6', 'compute',
            q('Công thức của quinine là C₂₀H₂₄N₂O₂, khối lượng mol 324 g/mol. Nitrogen chiếm khoảng bao nhiêu phần trăm khối lượng?', 'Quinine is C₂₀H₂₄N₂O₂, molar mass 324 g/mol. About what percentage of its mass is nitrogen?'),
            [
              [q('8,6%', '8.6%'), q('Lấy 28 chia cho khối lượng mol.', 'Take 28 over the molar mass.'), true],
              [q('4,3%', '4.3%'), q('Con mới tính một nguyên tử N.', 'You counted just one N atom.')],
              [q('9,9%', '9.9%'), q('Đó là phần của oxygen.', 'That is the share of oxygen.')],
              [q('7,4%', '7.4%'), q('Đó là phần của hydrogen.', 'That is the share of hydrogen.')]
            ],
            q('Phần nhỏ đó lại quyết định tính base của cả phân tử.', 'That small part decides that the whole molecule is a base.'),
            { svg: figP6, alt: q('Hai nguyên tử N vẽ tượng trưng.', 'Two N atoms, drawn as symbols.') })
        ]
      },
      apply: {
        intro: q('Cơn sốt sau chuyến đi rừng, hai ổ khoá, và trào lưu ăn dây đắng.', 'A fever after a forest trip, two locks and a bitter-vine dare.'),
        questions: [
          mc('c12qn-a1', 'real-world',
            q('Hai tuần sau chuyến đi rừng, Nam sốt cao, rét run, hết rồi lại sốt. Hàng xóm mách sắc lá đắng cho uống. Nhà con nên làm gì?', 'Two weeks after a forest trip Nam has high fever and shivering that stops and returns. A neighbour suggests boiling bitter leaves. What should the family do?'),
            [
              [q('Đưa Nam đi khám trong ngày, kể chuyến đi rừng và xin thử máu', 'See a doctor the same day, mention the forest and ask for a blood test'), q('Thử máu mới biết có ký sinh trùng hay không, và loại nào.', 'A blood test shows whether there are parasites, and which kind.'), true],
              [q('Cho uống lá, chờ một tuần', 'Give the leaves, wait a week'), q('Bệnh này có chờ được không?', 'Can this illness wait?')],
              [q('Mua thuốc sốt rét tự uống', 'Buy malaria pills yourself'), q('Ai biết đúng loại và đúng liều?', 'Who knows the kind and dose?')],
              [q('Mời con muỗi quay lại xin lỗi đàng hoàng và hút hết bệnh ra ngoài giùm Nam', 'Invite the mosquito back to apologise properly and suck all the illness out again'), q('Muỗi có rút bệnh ra được không?', 'Can a mosquito draw illness out?')]
            ],
            q('Lơ mơ, co giật, vàng da, khó thở: gọi 115 hoặc đi cấp cứu ngay.', 'Confusion, fits, yellow skin or trouble breathing: call 115 or go to emergency at once.'),
            { svg: figA1, alt: q('Ngọn núi xanh và nhiệt kế đỏ.', 'A green hill and a red thermometer.') }),
          mc('c12qn-a2', 'connect',
            q('Cửa nhà gắn hai ổ khoá khác loại. Kẻ gian có chìa giả của ổ này vẫn không vào được. Giống điều gì trong bài?', 'A front door has two locks of different kinds. A burglar with a fake key to one still cannot get in. What in the lesson is this like?'),
            [
              [q('Quinine tan khi gặp acid', 'Quinine dissolving in acid'), q('Ổ khoá có tan không?', 'Do the locks dissolve?')],
              [q('Nước tonic phát sáng', 'Tonic water glowing'), q('Cái cửa có phát sáng không?', 'Does the door glow?')],
              [q('Lột vỏ cây lấy chất đắng', 'Getting the bitter stuff from bark'), q('Có ai tách chất gì ra không?', 'Is anything being extracted?')],
              [q('Dùng hai thứ thuốc khác cách đánh; mầm bệnh nhờn được thứ này vẫn bị thứ kia chặn lại', 'Two drugs that attack in different ways: a germ that has got used to one is still stopped by the other'), q('Nhờn cả hai cùng lúc thì hiếm hơn nhiều.', 'Being resistant to both at once is far rarer.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ổ khoá không đổi, còn ký sinh trùng tiếp tục biến đổi, nên phải theo dõi mãi.', 'The picture breaks at one point: locks never change, while parasites keep mutating, so doctors must keep watching.'),
            { svg: figA2, alt: q('Cánh cửa có hai ổ khoá.', 'A door with two locks.') }),
          {
            id: 'c12qn-a3', type: 'open', kind: 'explain',
            prompt: q('Trên mạng có trào lưu ăn thử một loại dây leo rất đắng, nói là “thải độc, khoẻ người”. Bạn con đã hái một nắm, rủ cả nhóm ăn chung cho vui. Con nói gì?', 'An online trend dares people to eat a very bitter vine that “cleans out toxins”. Your friend has picked a handful and invites the group to try it for fun. What do you say?'),
            figure: { svg: figA3, alt: q('Điện thoại và dây leo xanh.', 'A phone and a green vine.') },
            points: [
              q('Can ngay: không ai ăn, chưa biết là cây gì.', 'Stop it: no one eats an unknown plant.'),
              q('Đắng không có nghĩa là thuốc; có thể ngộ độc.', 'Bitter does not mean medicine; it may be poison.'),
              q('Nói với người lớn; ai lỡ ăn thì đi khám.', 'Tell an adult; anyone who ate some sees a doctor.')
            ],
            model: q('Con nói: “Dừng, đừng ai ăn hết. Cây này mình đâu biết là cây gì. Chất đắng nhiều khi là chất cây dùng để đuổi con vật ăn nó đó. Clip không chịu trách nhiệm khi mình ói. Bỏ nắm dây đi, rửa tay, ra căng tin mình bao nước mía.”', 'I say, “Stop, nobody eats it. We do not even know what plant it is. Bitter stuff is often what a plant uses to drive off animals. The clip will not help when we are sick. Throw it away, wash your hands, and I will buy us all sugar-cane juice.”'),
            explain: q('Nếu có bạn đã ăn và ói, đau bụng, chóng mặt: gọi 115, giữ lại mẫu cây cho bác sĩ xem.', 'If someone has eaten it and is sick or dizzy, call 115 and keep a piece of the plant for the doctor.')
          }
        ],
        mission: q('Cùng ba mẹ xem tủ thuốc: có viên nào hết hạn hoặc không rõ tên không? Để người lớn xử lí.', 'With your parents, check the medicine cupboard: is anything expired or unnamed? Let an adult deal with it.')
      },
      review: {
        cards: [
          { id: 'c12qn-r1', front: q('Quinine lấy từ đâu?', 'Where does quinine come from?'), back: q('Vỏ cây canh ki na.', 'The bark of the cinchona tree.') },
          { id: 'c12qn-r2', front: q('Vì sao quinine là base?', 'Why is quinine a base?'), back: q('N còn cặp electron, nhận được H⁺.', 'N has a lone pair and accepts H⁺.') },
          { id: 'c12qn-r3', front: q('Vì sao quinine dễ tan hơn khi có acid?', 'Why is it more soluble in acid?'), back: q('Nó thành ion.', 'It becomes an ion.') },
          { id: 'c12qn-r4', front: q('Vì sao phối hợp hai thuốc sốt rét?', 'Why combine two malaria drugs?'), back: q('Để ký sinh trùng khó kháng thuốc.', 'So that parasites can hardly resist.') },
          { id: 'c12qn-r5', front: q('Sốt sau khi đi rừng về thì làm gì?', 'Fever after a forest trip: what to do?'), back: q('Đi khám, thử máu ngay.', 'See a doctor and have a blood test at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
