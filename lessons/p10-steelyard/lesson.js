/* Lesson: p10-steelyard — Cân đòn: quy tắc moment, quả cân nhỏ giữ hàng nặng, vạch chia đều, vì sao quả cân sai làm số đọc sai (Vật lí 10, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-steelyard/beam-lab'].model, D = M.draw;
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
  var BN = '#b45309';
  function beam(y) { return path('M58,' + y + ' H150', BN, 6) + path('M80,' + (y - 3) + ' V' + (y - 24), INK, 3); }
  function fish(x, y, k) { return path('M' + x + ',' + (y - 16) + ' V' + (y - 5), INK, 3) + '<path d="M' + (x - 13 * k) + ',' + y + ' Q' + x + ',' + (y - 10 * k) + ' ' + (x + 9 * k) + ',' + y + ' L' + (x + 16 * k) + ',' + (y - 6 * k) + ' V' + (y + 6 * k) + ' L' + (x + 9 * k) + ',' + y + ' Q' + x + ',' + (y + 10 * k) + ' ' + (x - 13 * k) + ',' + y + ' Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wt(x, y) { return path('M' + x + ',' + (y - 14) + ' V' + (y - 3), INK, 3) + '<path d="M' + (x - 6) + ',' + (y - 4) + ' H' + (x + 6) + ' L' + (x + 8) + ',' + (y + 9) + ' H' + (x - 8) + ' Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function span(x0, x1, y, c) { return path('M' + x0 + ',' + (y - 5) + ' V' + (y + 5) + ' M' + x1 + ',' + (y - 5) + ' V' + (y + 5) + ' M' + x0 + ',' + y + ' H' + x1, c, 4); }
  function sack(x, y, k) { return path('M' + x + ',' + (y - 26 * k) + ' V' + (y - 13 * k), INK, 3) + '<path d="M' + (x - 8 * k) + ',' + (y - 13 * k) + ' H' + (x + 8 * k) + ' Q' + (x + 20 * k) + ',' + (y + 14 * k) + ' ' + x + ',' + (y + 14 * k) + ' Q' + (x - 20 * k) + ',' + (y + 14 * k) + ' ' + (x - 8 * k) + ',' + (y - 13 * k) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>'; }
  var figHook = q2(beam(48) + fish(68, 68, 1.05) + wt(134, 62));

  /* learning part 1 */
  var figParts = mid(beam(46) + sack(68, 74, 0.9) + wt(130, 60));
  var figArms = mid(beam(46) + sack(68, 74, 0.9) + wt(130, 60) + span(82, 130, 90, BL) + path('M66,98 H80', RD, 4));
  var figMarks = mid(path('M58,60 H150', BN, 9) + path('M80,54 V34', INK, 3) + path('M94,52 V68 M108,52 V68 M122,52 V68 M136,52 V68', INK, 4));

  /* learning part 2 */
  var figTwo = mid(path('M58,54 H150', BN, 6) + path('M72,50 V28', RD, 4) + path('M92,50 V28', BL, 4) + sack(62, 80, 0.85) + wt(136, 68));
  var figLevel = mid(path('M60,40 L148,40', GN, 6) + path('M60,92 L148,70', RD, 6) + path('M104,37 V22 M104,78 V62', INK, 3));
  var figZero = mid(path('M58,54 H150', BN, 6) + path('M80,50 V28', INK, 3) + path('M66,58 V72 Q74,80 68,86', INK, 4) + wt(96, 68) + S.t(126, 88, '0', '0', { size: 26, weight: 800, fill: RD }));

  /* learning part 3 */
  var figCheat = mid(wt(80, 62) + '<path d="M118,58 H140 L144,80 H114 Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + path('M129,58 V42', INK, 3) + path('M72,86 H88', RD, 5));
  var figCheck = mid(rect(60, 66, 88, 24, GY, 4) + rect(66, 54, 76, 10, WH, 2) + ball(104, 78, 8, WH) + path('M104,78 L109,73', RD, 3) + path('M92,36 L101,45 L118,26', GN, 6));

  /* questions */
  var figC1 = q2(beam(48) + fish(68, 70, 1.3));
  var figC2 = q2('<circle cx="76" cy="60" r="20" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + ball(70, 54, 4, DG) + ball(82, 66, 5, DG) + path('M104,48 H152', BN, 5) + path('M118,46 V32', INK, 3) + sack(110, 70, 0.6) + wt(142, 62));
  var figP1 = q2(wt(80, 60) + path('M80,46 V34', INK, 3) + '<path d="M110,48 H142 V84 H110 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="4"/>' + path('M116,60 H136 M116,70 H130', INK, 3));
  var figP2 = q2(beam(36) + fish(68, 74, 0.9) + '<path d="M50,64 H90 V96 H50 Z" fill="none" stroke="' + BL + '" stroke-width="4"/>' + path('M68,60 V40', INK, 3) + wt(134, 50));
  var figP3 = q2(path('M58,60 H150', BN, 9) + path('M72,52 V68 M88,52 V68 M104,52 V68 M120,52 V68 M136,52 V68', INK, 4));
  var figP4 = q2(beam(48) + sack(68, 78, 0.9) + wt(140, 62));
  var figP5 = ABC;
  var figP6 = q2(wt(78, 60) + '<path d="M118,54 H140 L145,78 H113 Z" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + path('M129,54 V40', INK, 3));
  var figA1 = q2(ball(74, 68, 12, YL) + ball(92, 72, 12, YL) + ball(84, 54, 12, YL) + rect(116, 66, 36, 24, GY, 3) + rect(120, 56, 28, 8, WH, 2));
  var figA2 = q2(path('M60,34 L100,62 M60,92 L100,62', RD, 8) + path('M100,62 L122,50 M100,62 L122,74', DG, 9) + path('M136,24 V98', BN, 9) + ball(100, 62, 4, WH));
  var figA3 = q2(ball(84, 42, 11, SK) + '<path d="M66,36 L84,20 L102,36 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + rect(74, 55, 20, 26, '#7c3aed', 5) + sack(130, 74, 1));
  var figSummary = figArms;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-steelyard',
    version: 1,
    minutes: 45,
    summary: q('Cân đòn nằm ngang khi moment hai bên bằng nhau. Hàng nặng treo gần dây, quả cân nhẹ đứng xa dây. Khoảng cách của quả cân cho biết khối lượng.', 'A steelyard is level when moments match: a heavy load near the cord, a light weight far out. The distance tells the mass.'),
    terms: [q('cân đòn', 'steelyard'), q('quả cân', 'sliding weight'), q('cánh tay đòn', 'lever arm'), q('quy tắc moment', 'rule of moments')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'NGUYEN THI THUY NGA', verified: '2026-12-27', title: q('Cân đòn: đòn bẩy loại mấy?', 'Steelyard: which class of lever? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=kYokgIto9GA' },
      { kind: 'video', lang: 'en', source: 'Oddly Proven', verified: '2026-12-27', title: q('Một quả cân nhỏ giữ được nhiều vật (tiếng Anh)', 'Why one small weight can balance different loads'), url: 'https://www.youtube.com/watch?v=vGL3akjbiL0' }
    ],
    steps: {
      hook: {
        scenario: q('Ở chợ quê, bà bán cá móc con cá lóc to vào đầu đòn gỗ. Đầu kia chỉ có một quả cân bé bằng nắm tay em bé. Bà nhích quả cân ra một chút, đòn nằm ngang. “Đúng ba kí!” Nam cầm thử: con cá nặng hơn quả cân nhiều.', 'At a country market a fishmonger hooks a big fish on one end of a wooden beam. On the other side hangs a weight the size of a baby’s fist. She nudges it out a little and the beam lies level. “Three kilos!” Nam lifts both: the fish is far heavier.'),
        prompt: q('Quả cân bé xíu, sao giữ nổi con cá to?', 'How can such a tiny weight hold up a big fish?'),
        figure: { svg: figHook, alt: q('Cá treo sát dây, quả cân ở đầu xa.', 'A fish near the cord and a weight far out.') },
        options: [
          { text: q('Quả cân có phép hút cá', 'It has a pull on the fish') },
          { text: q('Bà bán cá lấy tay đỡ lên', 'The seller props it up') },
          { text: q('Nó đứng xa dây treo hơn', 'It sits further from the cord') }
        ],
        answer: 2,
        reveal: q('Nó đứng xa dây treo hơn. Tác dụng làm quay không chỉ do nặng nhẹ, mà do nặng nhẹ nhân với khoảng cách tới trục. Con cá nặng nhưng treo sát dây. Quả cân nhẹ nhưng ở xa. Hai tích bằng nhau thì đòn nằm ngang.', 'It sits further from the cord. Turning effect depends on weight multiplied by distance from the pivot. The fish is heavy but hangs close to the cord. The sliding weight is light but far away. When the two products match, the beam lies level.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-steelyard/beam-lab',
        tasks: [
          { id: 'p10sy-t1', auto: true, text: q('Mở Quả cân dời về đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the weight goes. Get 4 cases right on the first guess.') },
          { id: 'p10sy-t2', auto: true, text: q('Mở Dùng cân cho khéo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using the balance well. Get 4 cases right on the first guess.') },
          { id: 'p10sy-t3', auto: false, text: q('Buộc dây vào thước ở vạch 5 cm. Kẹp cục tẩy ở đầu ngắn, kẹp ghim giấy ở đầu dài. Dời ghim tới khi thước nằm ngang. Rồi đánh dấu.', 'Tie a string round a ruler at the 5 cm mark. Clip an eraser at the short end and paper clips on the long side. Slide them until it is level. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhỏ giữ được lớn', 'Small holds large'), items: [
              { svg: figParts, alt: q('Đòn cân, bao hàng và quả cân.', 'A beam, a bag and a sliding weight.'), text: q('**Cân đòn** có một **dây treo** làm trục, **móc hàng** ở đầu ngắn, **quả cân** ở đầu dài.', 'A **steelyard** has a **cord** as pivot, a **hook** on the short arm and a **sliding weight** on the long arm.') },
              { svg: figArms, alt: q('Khoảng cách ngắn màu đỏ, khoảng cách dài màu xanh.', 'A short red distance and a long blue one.'), text: q('Đòn **nằm ngang** khi: hàng × khoảng **ngắn** = quả cân × khoảng **dài**.', 'The beam is **level** when load × **short** distance = weight × **long** distance.') },
              { svg: figMarks, alt: q('Đòn cân có các vạch.', 'A beam with marks.'), text: q('Hàng nặng hơn thì **dời quả cân ra**. Người ta khắc **vạch** sẵn để đọc.', 'A heavier load means **sliding the weight out**. **Marks** are cut for easy reading.') }
          ] },
          { type: 'check', question: mc('p10sy-c1', 'predict',
            q('Cân con cá thứ nhất, quả cân đứng ở một vạch. Thay bằng con cá nặng gấp đôi, treo cùng chỗ. Quả cân phải đứng ở đâu?', 'For the first fish the sliding weight sits at one mark. A fish twice as heavy goes on the same hook. Where must the weight sit now?'),
            [
              [q('Bằng nửa khoảng cũ', 'At half the distance'), q('Đứng gần hơn thì giữ được nhiều hay ít?', 'Closer in, does it hold more or less?')],
              [q('Cách dây treo gấp đôi', 'Twice as far from the cord'), q('Quả cân không đổi nên khoảng cách phải gánh phần tăng.', 'The weight is the same, so distance makes up the rise.'), true],
              [q('Vẫn đúng chỗ cũ', 'Right where it was'), q('Bên cá đã nặng lên mà?', 'Has the fish side not got heavier?')],
              [q('Trong túi áo bà bán cá, vì quả cân mệt rồi, cần về nhà ngủ một giấc cho lại sức', 'In the fishmonger’s pocket, since the poor weight is tired and needs a good nap at home'), q('Quả cân có biết mệt không?', 'Can a weight get tired?')]
            ],
            q('Khoảng cách tăng đều theo khối lượng, nên vạch nào cũng đọc được ngay.', 'Distance grows in step with mass, so every mark can be read straight off.'),
            { svg: figC1, alt: q('Con cá to treo trên đòn cân.', 'A big fish hanging from the beam.') }) },
          { type: 'chain', title: q('Những mẹo khéo', 'Clever details'), items: [
              { svg: figTwo, alt: q('Đòn cân có hai dây đỏ và xanh.', 'A beam with a red and a blue cord.'), text: q('Nhiều cân có **hai dây treo**. Dây **sát móc** hơn thì cân được **hàng nặng** hơn.', 'Many have **two cords**. The one **nearer the hook** lets it weigh **heavier goods**.') },
              { svg: figZero, alt: q('Móc trống, quả cân ở vạch 0.', 'An empty hook and the weight at mark 0.'), text: q('**Vạch 0** không nằm ngay dây treo: nó đã **bù** cho sức nặng của **đòn và móc**.', '**Mark 0** is not at the cord: it already **makes up** for the **beam and hook**.') },
              { svg: figLevel, alt: q('Đòn xanh ngang, đòn đỏ nghiêng.', 'A level green beam and a tilted red one.'), text: q('Chỉ đọc khi **đòn nằm ngang** và **đứng yên**.', 'Read it just when the beam is **level** and **still**.') }
          ] },
          { type: 'check', question: mc('p10sy-c2', 'explain',
            q('Đem cân đòn và một bao gạo lên Mặt Trăng, nơi mọi vật nhẹ đi nhiều lần. Quả cân vẫn dừng đúng vạch cũ. Vì sao?', 'You take a steelyard and a bag of rice to the Moon, where everything weighs far less. The sliding weight still stops at the old mark. Why?'),
            [
              [q('Gạo không bị nhẹ đi', 'Rice does not get lighter'), q('Trọng lực trên đó có chừa hạt gạo ra không?', 'Does gravity there spare rice?')],
              [q('Trên đó không có gió', 'There is no wind there'), q('Trong nhà cũng không gió, có gì khác?', 'Indoors has no wind either; so what?')],
              [q('Hai bên cùng nhẹ đi như nhau', 'Both sides lighten alike'), q('Bao gạo và quả cân giảm cùng một tỉ lệ, nên vẫn cân bằng.', 'Bag and weight shrink by the same factor, so balance stays.'), true],
              [q('Vì quả cân sợ độ cao nên bám chặt lấy cái vạch quen thuộc, nhất định không chịu buông ra', 'The weight is afraid of heights and clings to its favourite mark, flatly refusing to let go'), q('Quả cân có biết sợ không?', 'Can a weight feel fear?')]
            ],
            q('Cân lò xo thì khác: nó đo lực, nên lên đó chỉ số nhỏ hẳn.', 'A spring scale differs: it measures force, so it would read far less there.'),
            { svg: figC2, alt: q('Mặt Trăng và cái cân đòn.', 'The Moon and a steelyard.') }) },
          { type: 'chain', title: q('Cân cho công bằng', 'Fair weighing'), items: [
              { svg: figCheat, alt: q('Hai quả cân to nhỏ khác nhau.', 'Two sliding weights of different size.'), text: q('Mỗi đòn chỉ đúng với **quả cân của nó**. Đổi quả khác là **số đọc sai** hết.', 'A beam is right just with **its own weight**. With another one every **reading is wrong**.') },
              { svg: figCheck, alt: q('Cái cân đồng hồ và dấu kiểm xanh.', 'A dial scale with a green tick.'), text: q('Ngày nay cân buôn bán phải được **kiểm định**. Nhiều chợ có **cân đối chứng**.', 'Today trade scales must be **tested**. Many markets keep a **check scale**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta bỏ qua khối lượng của đòn và móc. Cân thật có tính tới, nên vạch 0 bị dời đi.', 'We ignore the mass of the beam and hook. A real scale allows for it by shifting mark 0.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nếu quả cân đứng im mà hàng nặng lên, đòn sẽ nghiêng về đâu?', 'Ask: if the weight stays put and the load grows, which way does the beam tilt?') },
        keyPoints: [
          { svg: figArms, alt: q('Hàng × ngắn = quả cân × dài.', 'Load × short = weight × long.'), text: q('Đó là quy tắc moment.', 'That is the rule of moments.') },
          { svg: figMarks, alt: q('Khoảng cách cho biết khối lượng.', 'Distance tells the mass.'), text: q('Tăng đều nên khắc vạch được.', 'It rises evenly, so marks work.') },
          { svg: figCheat, alt: q('Phải dùng đúng quả cân của bộ.', 'Use the weight that belongs to it.'), text: q('Sai quả cân, sai mọi số đọc.', 'Wrong weight, wrong readings.') }
        ],
        links: [
          { lesson: 'p10-moment', note: q('Con đã biết moment bằng lực nhân cánh tay đòn. Cân đòn dùng đúng điều đó để biến khối lượng thành khoảng cách.', 'You know that a moment is force times lever arm. A steelyard uses just that to turn mass into distance.') }
        ]
      },
      practice: {
        questions: [
          mc('p10sy-p1', 'find-error',
            q('Bạn nói: “Người bán lén dùng quả cân nhẹ hơn thì khách có lợi, vì cân nhẹ thì hàng nhiều.” Nhầm ở đâu?', 'A friend says, “If a seller secretly uses a lighter sliding weight, buyers gain, since a light weight means more goods.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thử nghĩ xem quả cân nhẹ phải đi tới vạch nào?', 'Think: which mark must a light weight reach?')],
              [q('Quả cân nào cũng như nhau', 'All weights act alike'), q('Vậy sao phải cất nó chung một bộ?', 'Then why keep it with its set?')],
              [q('Khách nên mang theo quả cân', 'Buyers should bring one'), q('Việc đó có sửa được lời bạn không?', 'Does that mend the argument?')],
              [q('Quả nhẹ phải trượt ra xa hơn mới giữ được đòn ngang, nên vạch đọc lớn hơn thật và khách phải trả thừa tiền', 'A light one has to slide further out to level the beam, so the mark reads more than the truth and the buyer overpays'), q('Khoảng cách tăng để bù cho phần nhẹ đi.', 'Distance has to make up for the missing mass.'), true]
            ],
            q('Vì vậy quả cân thật thường được khắc dấu để khỏi tráo.', 'That is why honest weights often carry a stamp, so that no one can swap them.'),
            { svg: figP1, alt: q('Quả cân và tờ hoá đơn.', 'A sliding weight and a bill.') }),
          mc('p10sy-p2', 'what-if',
            q('Đòn cân đang nằm ngang. Người ta nhúng con cá đang treo vào xô nước, không chạm đáy. Muốn đòn ngang lại thì sao?', 'The beam is level. Then the hanging fish is lowered into a bucket of water without touching the bottom. How do you level it again?'),
            [
              [q('Không cần làm gì hết', 'Nothing needs doing'), q('Nước có đẩy con cá lên không?', 'Does the water push the fish up?')],
              [q('Dời quả cân ra xa thêm', 'Slide the weight out'), q('Móc bị kéo xuống mạnh hơn hay yếu đi?', 'Is the hook pulled down more or less?')],
              [q('Dời quả cân lại gần', 'Slide the weight in'), q('Nước nâng bớt con cá, nên móc bị kéo xuống nhẹ hơn.', 'Water holds up part of the fish, so the hook is pulled less.'), true],
              [q('Đợi con cá bơi đi mất rồi tính tiền cái xô, vì cá là của biển cả bao la', 'Wait for the fish to swim off and charge for the bucket, as all fish belong to the wide sea'), q('Cá đang mắc trên móc thì bơi đi đâu?', 'How would a hooked fish swim away?')]
            ],
            q('Archimedes cũng dùng mẹo cân trong nước để xét vàng thật, vàng giả, theo truyền thuyết.', 'Legend has it that Archimedes used weighing in water to test a gold crown.'),
            { svg: figP2, alt: q('Con cá treo trên cân, nhúng trong xô.', 'A fish on the scale dipped in a bucket.') }),
          mc('p10sy-p3', 'explain',
            q('Các vạch trên đòn cân cách nhau đều tăm tắp, dù cân nhẹ hay cân nặng. Vì sao chia được đều như vậy?', 'The marks along the beam are perfectly evenly spaced for light and heavy loads alike. Why does even spacing work?'),
            [
              [q('Vì thợ thích vạch đều', 'Makers like it neat'), q('Đẹp mà sai thì có dùng được không?', 'Pretty but wrong: is it any use?')],
              [q('Quả cân và chỗ treo hàng không đổi, nên khối lượng hàng tỉ lệ thuận với khoảng cách của quả cân', 'The sliding weight and the hook position stay fixed, so the load is directly proportional to how far out the weight sits'), q('Thêm mỗi lạng thì dời thêm đúng một khoảng như nhau.', 'Each extra bit of load means the same extra step.'), true],
              [q('Vì gỗ chỗ nào cũng cứng', 'The wood is hard'), q('Đòn bằng sắt thì chia khác à?', 'Would iron be marked differently?')],
              [q('Để dễ đếm trong bóng tối', 'To count in the dark'), q('Có liên quan tới việc cân không?', 'Does that affect weighing?')]
            ],
            q('Đồ thị của nó là một đường thẳng.', 'Its graph is a straight line.'),
            { svg: figP3, alt: q('Đòn cân có các vạch cách đều.', 'A beam with evenly spaced marks.') }),
          {
            id: 'p10sy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bao đậu treo cách dây 5 cm. Quả cân 500 g đứng cách dây 36 cm thì đòn nằm ngang. Bỏ qua khối lượng đòn. Bao đậu nặng bao nhiêu gam?', 'A bag of beans hangs 5 cm from the cord. A 500 g weight 36 cm from the cord levels the beam. Ignore the beam’s own mass. What is the mass of the beans in grams?'),
            figure: { svg: figP4, alt: q('Bao đậu và quả cân trên đòn.', 'A bag of beans and a weight on the beam.') },
            answer: 3600, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 18000, feedback: q('Con còn phải chia cho khoảng cách bên bao đậu.', 'You still have to divide by the distance on the bean side.') },
              { value: 2500, feedback: q('Quả cân đứng cách dây bao xa?', 'How far from the cord is the sliding weight?') }
            ],
            wrongFeedback: q('Hai bên có moment bằng nhau.', 'The two sides have equal moments.'),
            hint: q('Khối lượng đậu × 5 = 500 × 36.', 'Mass of beans × 5 = 500 × 36.'),
            explain: q('Bên kia xa gấp 7,2 lần nên quả cân nhỏ vẫn giữ nổi.', 'The far side is 7.2 times longer, so a small weight can hold it.')
          },
          {
            id: 'p10sy-p5', type: 'order', kind: 'predict',
            prompt: q('Dùng cân đòn: xếp thứ tự.', 'Using a steelyard: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Treo hàng vào móc', 'Hang the goods on the hook') },
              { text: q('Nhấc dây treo lên', 'Lift the cord') },
              { text: q('Dời quả cân tới khi đòn ngang', 'Slide the weight until level') },
              { text: q('Đọc vạch', 'Read the mark') }
            ],
            wrongFeedback: q('Phải có gì trên móc thì mới nhấc lên?', 'What must be on the hook before you lift?'),
            hint: q('Treo, nhấc, dời, đọc.', 'Hang, lift, slide, read.'),
            explain: q('Đọc khi đòn còn nghiêng thì con số chưa nói lên điều gì.', 'While the beam still tilts the number means nothing.')
          },
          mc('p10sy-p6', 'compute',
            q('Quả cân chuẩn 600 g bị mẻ, còn 480 g. Cân một con vịt nặng thật 2 kg thì vạch chỉ bao nhiêu?', 'A standard 600 g sliding weight is chipped and now has 480 g. A duck of true mass 2 kg is weighed. What does the mark say?'),
            [
              [q('2,5 kg', '2.5 kg'), q('Lấy 2 nhân 600 rồi chia 480.', 'Take 2 times 600, over 480.'), true],
              [q('1,6 kg', '1.6 kg'), q('Con lật ngược tỉ số rồi.', 'You turned the ratio upside down.')],
              [q('4,0 kg', '4.0 kg'), q('Quả cân có mất một nửa đâu.', 'The weight has not lost half its mass.')],
              [q('2,0 kg', '2.0 kg'), q('Quả cân đổi mà số đọc y nguyên sao?', 'Would the reading ignore the change?')]
            ],
            q('Sai lệch vì quả cân mẻ, không ai cố ý, nhưng người mua vẫn thiệt.', 'The chip may be no one’s fault, yet the buyer still loses out.'),
            { svg: figP6, alt: q('Quả cân nhỏ cạnh quả cân lớn.', 'A small weight beside a larger one.') })
        ]
      },
      apply: {
        intro: q('Túi xoài hơi nhẹ, cây kéo cắt cành, và bà cụ bán rau.', 'A light bag of mangoes, pruning shears and an old greengrocer.'),
        questions: [
          mc('p10sy-a1', 'real-world',
            q('Con mua xoài ngoài chợ, cầm thấy nhẹ hơn mọi lần. Trong chợ có cái cân đối chứng miễn phí. Con nên làm gì?', 'You buy mangoes at the market and the bag feels lighter than usual. The market has a free check scale. What should you do?'),
            [
              [q('Đem ra cân lại, rồi lễ phép nói với người bán nếu lệch', 'Weigh it again there, then politely tell the seller if it is off'), q('Có số đo rồi mới nói. Người bán cũng có thể đã nhầm.', 'Get a measurement first. The seller may just have made a mistake.'), true],
              [q('La lên là bị lừa', 'Shout that you were cheated'), q('Đã chắc chắn chưa?', 'Are you sure yet?')],
              [q('Lấy thêm hai trái cho đủ', 'Take two more mangoes'), q('Người bán có đồng ý chưa?', 'Has the seller agreed?')],
              [q('Ôm xoài nhảy lên nhảy xuống để nó tập thể dục rồi nặng thêm cho đủ số', 'Hug the mangoes and jump up and down so that they exercise and put on enough weight'), q('Xoài tập thể dục có nặng lên không?', 'Do mangoes gain weight by jumping?')]
            ],
            q('Lệch nhiều mà người bán không chịu, hãy nhờ ban quản lí chợ.', 'If it is far off and the seller refuses, ask the market office.'),
            { svg: figA1, alt: q('Mấy trái xoài và cái cân.', 'Some mangoes and a scale.') }),
          mc('p10sy-a2', 'connect',
            q('Cây kéo cắt cành có tay cầm rất dài, lưỡi rất ngắn. Bóp nhẹ mà cành to vẫn đứt. Giống điều gì trong bài?', 'Pruning shears have very long handles and very short blades. A light squeeze cuts a thick branch. What in the lesson is this like?'),
            [
              [q('Lên Mặt Trăng vẫn đúng vạch', 'Still right on the Moon'), q('Có ai đổi trọng lực không?', 'Did gravity change?')],
              [q('Tráo quả cân để ăn gian', 'Swapping the weight to cheat'), q('Cây kéo có đánh lừa ai không?', 'Are the shears fooling anyone?')],
              [q('Đọc vạch lúc đòn nằm ngang', 'Reading a level beam'), q('Kéo có vạch để đọc không?', 'Are there marks to read?')],
              [q('Một bên nhỏ mà đặt xa trục, một bên lớn mà ở sát trục, tích của mỗi bên vẫn bằng nhau', 'A small one far from the pivot and a large one close to it can still have equal products'), q('Đó là quy tắc moment.', 'That is the rule of moments.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kéo dùng để tạo lực lớn, còn cân dùng để so sánh cho ra con số.', 'The picture breaks at one point: shears are for making a big force, while a scale compares and gives a number.'),
            { svg: figA2, alt: q('Kéo cắt cành tay dài.', 'Long-handled pruning shears.') }),
          {
            id: 'p10sy-a3', type: 'open', kind: 'explain',
            prompt: q('Bà cụ bán rau dùng cân đòn cũ. Về nhà, bạn con cân lại thấy thiếu một lạng, liền định đăng hình bà lên mạng: “Kẻ ăn gian!” Con nói gì?', 'An old woman sells greens with an old steelyard. At home your friend finds the bag a little short and wants to post her photo online: “Cheat!” What do you say?'),
            figure: { svg: figA3, alt: q('Bà cụ bán rau và bao rau.', 'An old seller and a bag of greens.') },
            points: [
              q('Chưa biết chắc: cân cũ, quả cân mẻ, hay cân nhà sai.', 'Not proven: an old scale, a chip, or the home scale.'),
              q('Đăng hình người khác như vậy có thể làm hại họ.', 'Posting such a photo can really harm someone.'),
              q('Quay lại nói riêng, hoặc rủ bà cân thử.', 'Go back and speak privately, or weigh it together.')
            ],
            model: q('Con nói: “Khoan đăng đã. Cân cũ sứt một miếng là lệch ngay, bà chưa chắc biết. Cân nhà mình cũng chưa ai thử. Mai mình ghé, nhờ bà cân lại chung với cân của chợ. Nếu sai thì bà sửa, khỏi mất khách, mình cũng khỏi đổ oan.”', 'I say, “Do not post it yet. One chip makes an old scale wrong, and she may not know. No one has checked our scale either. Tomorrow let us ask her to weigh it again on the market’s scale. If it is off she can fix it, and we will not have blamed her unfairly.”'),
            explain: q('Cáo buộc trên mạng lan rất nhanh, còn lời xin lỗi thì ít người đọc.', 'Online accusations travel fast; few people read the apology.')
          }
        ],
        mission: q('Hỏi ông bà hoặc người lớn tuổi: ngày xưa đi chợ cân bằng gì? Họ có từng dùng cân đòn không?', 'Ask a grandparent or older person what markets used for weighing. Did they ever use a steelyard?')
      },
      review: {
        cards: [
          { id: 'p10sy-r1', front: q('Khi nào đòn cân nằm ngang?', 'When is the beam level?'), back: q('Khi moment hai bên bằng nhau.', 'When the moments match.') },
          { id: 'p10sy-r2', front: q('Vì sao quả cân nhẹ giữ được hàng nặng?', 'How can a light weight hold a heavy load?'), back: q('Nó đứng xa trục hơn.', 'It sits further from the pivot.') },
          { id: 'p10sy-r3', front: q('Hàng nặng thêm thì dời quả cân thế nào?', 'A heavier load: which way to slide?'), back: q('Ra xa dây treo.', 'Away from the cord.') },
          { id: 'p10sy-r4', front: q('Lên Mặt Trăng cân đòn có sai không?', 'Is a steelyard wrong on the Moon?'), back: q('Không, hai bên cùng nhẹ đi như nhau.', 'No, both sides lighten alike.') },
          { id: 'p10sy-r5', front: q('Quả cân nhẹ hơn chuẩn thì số đọc ra sao?', 'What if the weight is too light?'), back: q('Số đọc lớn hơn thật.', 'It reads more than the truth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
