/* Lesson: p12-thermalcam — Camera nhiệt: bức xạ nhiệt, hồng ngoại, ống kính gecmani, màu giả (Vật lí 12, nhiệt độ, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-thermalcam/heatview-lab'].model, D = M.draw;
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
  function cam(x, y) { return rect(x, y, 46, 34, DG, 5) + rect(x - 12, y + 8, 14, 18, GY, 2); }
  function rays(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 6) + ',' + (y - 8) + ' ' + (x + 12) + ',' + y + ' Q' + (x + 18) + ',' + (y + 8) + ' ' + (x + 24) + ',' + y, c, 4); }
  function dog(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="22" ry="12" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 24, y - 12, 9, c) + path('M' + (x - 12) + ',' + (y + 11) + ' V' + (y + 26) + ' M' + (x + 12) + ',' + (y + 11) + ' V' + (y + 26) + ' M' + (x - 21) + ',' + (y - 4) + ' L' + (x - 30) + ',' + (y - 16), INK, 4); }
  var figHook = q2(rect(56, 22, 98, 82, '#312e81', 5) + dog(98, 66, YL));

  /* learning part 1 */
  var figEmit = mid(ball(78, 62, 20, OR) + rays(106, 42, RD) + rays(106, 62, RD) + rays(106, 82, RD));
  var figMore = mid(rect(62, 72, 30, 26, SB, 3) + rays(66, 56, RD) + rect(116, 72, 30, 26, RD, 3) + rays(120, 22, RD) + rays(120, 40, RD) + rays(120, 58, RD));
  var figUnseen = mid('<path d="M58,62 Q104,18 150,62 Q104,106 58,62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(104, 62, 15, BL) + path('M66,100 L142,24', RD, 6));

  /* learning part 2 */
  var figLens = mid('<ellipse cx="104" cy="62" rx="13" ry="38" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + path('M58,40 H88 M58,62 H88 M58,84 H88 M120,44 L150,58 M120,62 H150 M120,80 L150,66', RD, 4));
  var figGrid = mid([0, 1, 2, 3].map(function (i) { return [0, 1, 2].map(function (j) { return rect(60 + i * 23, 26 + j * 25, 20, 22, (i === 1 && j === 1) || (i === 2 && j === 1) || (i === 1 && j === 2) ? OR : GY, 2, INK, 2); }).join(''); }).join(''));
  var figPaint = mid(rect(56, 28, 38, 62, WH, 3) + path('M64,42 H86 M64,58 H86 M64,74 H86', INK, 3) + path('M98,60 H110 M104,53 L111,60 L104,67', INK, 4) + rect(116, 28, 38, 22, YL, 2, INK, 2) + rect(116, 50, 38, 20, OR, 2, INK, 2) + rect(116, 70, 38, 20, '#312e81', 2, INK, 2));

  /* learning part 3 */
  var figShiny = mid('<path d="M66,46 H142 V96 H66 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M76,56 L90,56 M76,66 L84,66', WH, 4) + path('M150,18 L118,40 L150,40', RD, 4));
  var figUse = mid(cam(76, 24) + path('M58,96 H98 M110,96 H150', INK, 5) + ball(104, 96, 7, RD));

  /* questions */
  var figC1 = q2(rect(60, 20, 88, 86, GY, 2) + ball(104, 74, 15, SK) + path('M92,62 V42 M100,58 V34 M108,58 V34 M116,62 V42 M90,78 L78,68', SK, 7));
  var figC2 = q2(ball(74, 44, 10, SK) + rect(62, 58, 24, 38, BL, 5) + rect(100, 20, 9, 86, SB, 1) + cam(130, 46));
  var figP1 = q2(rect(94, 18, 18, 88, OR, 1) + ball(72, 46, 10, SK) + rect(60, 60, 24, 38, BL, 5) + cam(134, 46));
  var figP2 = q2(rect(58, 22, 92, 82, OR, 3) + ball(104, 48, 10, OR) + rect(92, 62, 24, 36, OR, 5));
  var figP3 = q2('<path d="M66,44 H142 V96 H66 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + rect(96, 60, 24, 18, INK, 1));
  var figP4 = q2(rect(62, 26, 84, 76, DG, 5) + rect(74, 48, 60, 42, OR, 3) + ball(82, 37, 4, WH) + ball(98, 37, 4, WH));
  var figP5 = ABC;
  var figP6 = q2(ball(78, 66, 16, OR) + ball(130, 66, 16, YL) + path('M130,40 V26 M106,48 L98,40 M154,48 L158,40', RD, 4));
  var figA1 = q2(rect(72, 28, 64, 68, WH, 8) + ball(92, 62, 5, INK) + ball(116, 62, 5, INK) + path('M58,30 L66,22 M150,30 L142,22 M104,20 V10', RD, 5));
  var figA2 = q2(path('M58,96 Q74,72 90,96 Q106,112 118,88 Q124,66 118,52', GN, 11) + '<path d="M104,48 L118,22 L136,48 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + ball(112, 40, 3, INK) + ball(126, 40, 3, INK));
  var figA3 = q2(cam(66, 24) + rect(118, 66, 32, 34, WH, 3) + path('M126,92 V74', RD, 6));
  var figSummary = figEmit;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-thermalcam',
    version: 1,
    minutes: 45,
    summary: q('Vật nào cũng phát tia hồng ngoại, càng nóng càng nhiều. Camera nhiệt gom tia đó, đo rồi tô màu. Nó chỉ thấy nhiệt ở mặt ngoài.', 'All objects give off infrared, and hotter ones give more. A thermal camera gathers it, measures it and adds colour. It sees surface heat.'),
    terms: [q('hồng ngoại', 'infrared'), q('bước sóng', 'wavelength'), q('kelvin', 'kelvin'), q('gecmani', 'germanium')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến thức cho con', verified: '2026-12-27', title: q('Camera nhiệt hoạt động như thế nào', 'How does a thermal camera work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=69BY4lOUFBU' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Kính nhìn nhiệt hoạt động ra sao (tiếng Anh)', 'How do thermal imaging goggles work?'), url: 'https://www.youtube.com/watch?v=ZSozrAIfigE' }
    ],
    steps: {
      hook: {
        scenario: q('Mất điện, xóm tối như mực. Con Mực, con chó đen thui, chui đâu mất. Soi đèn pin mãi không ra. Chú lính cứu hoả hàng xóm giơ lên một cái máy. Trên màn hình, sau bụi chuối, có một cục vàng chói đang vẫy đuôi.', 'The power is out and the lane is pitch black. Muc, a jet-black dog, has vanished, and the torch finds nothing. A neighbour who is a firefighter lifts up a device. On its screen, behind the banana plants, a bright yellow blob is wagging its tail.'),
        prompt: q('Tối vậy, máy thấy con Mực nhờ đâu?', 'How did it see the dog in the dark?'),
        figure: { svg: figHook, alt: q('Màn hình tối có con chó màu vàng.', 'A dark screen with a yellow dog.') },
        options: [
          { text: q('Máy chiếu một luồng đèn rất mạnh', 'It shines a very strong lamp') },
          { text: q('Lông chó phát sáng trong tối', 'Dog hair glows in the dark') },
          { text: q('Người con chó tự phát ra tia', 'The dog’s body gives off rays') }
        ],
        answer: 2,
        reveal: q('Người con chó tự phát ra tia. Đó là tia hồng ngoại, mắt mình không thấy. Vật ấm phát nhiều hơn vật mát. Con Mực ấm hơn bụi chuối, nên trên màn hình nó sáng hẳn lên.', 'The dog’s body gives off rays. They are infrared, which our eyes cannot see. Warm things give off more than cool ones. Muc is warmer than the banana plants, so the dog stands out brightly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-thermalcam/heatview-lab',
        tasks: [
          { id: 'p12tc-t1', auto: true, text: q('Mở Dễ thấy hay khó thấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard to see. Get 4 cases right on the first guess.') },
          { id: 'p12tc-t2', auto: true, text: q('Mở Nóng và tối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Heat and dark. Get 4 cases right on the first guess.') },
          { id: 'p12tc-t3', auto: false, text: q('Đưa lòng bàn tay lại gần má mà không chạm. Nhắm mắt lại, con thấy gì? Rồi đánh dấu.', 'Bring your palm close to your cheek without touching. Close your eyes. What do you feel? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vật nào cũng phát tia', 'Everything gives off rays'), items: [
              { svg: figEmit, alt: q('Quả cầu ấm phát ba tia đỏ.', 'A warm ball sending out three red waves.'), text: q('**Vật nào cũng phát tia** từ bề mặt: người, bàn ghế, cả cục đá. Đó là **bức xạ nhiệt**.', '**All objects give off rays** from their surface: people, chairs, even ice. This is **thermal radiation**.') },
              { svg: figMore, alt: q('Khối xanh phát ít tia, khối đỏ phát nhiều.', 'A blue block with few waves and a red one with many.'), text: q('**Càng nóng** thì phát **càng nhiều**. Chỉ hơn nhau **vài độ** là máy đã phân biệt được.', 'The **hotter** it is, the **more** it gives off. A few **degrees** apart is enough for the camera.') },
              { svg: figUnseen, alt: q('Con mắt bị gạch chéo.', 'A crossed-out eye.'), text: q('Ở nhiệt độ cơ thể, tia mạnh nhất dài khoảng **9–10 µm**. Đó là **hồng ngoại**, mắt không thấy.', 'At body temperature the strongest rays are about **9–10 µm** long. That is **infrared**, unseen by our eyes.') }
          ] },
          { type: 'check', question: mc('p12tc-c1', 'predict',
            q('Nam áp bàn tay lên bức tường mát chừng mười giây rồi rút tay về. Chĩa camera nhiệt vào chỗ đó, Nam thấy gì?', 'Nam presses a hand on a cool wall for ten seconds, then takes it away. Point a thermal camera at the spot. What does Nam see?'),
            [
              [q('Tường trống trơn', 'A blank wall'), q('Tay ấm chạm vào tường mát thì chuyện gì xảy ra?', 'What happens when a warm hand meets a cool wall?')],
              [q('Dấu tay sáng', 'A glowing handprint'), q('Chỗ tường được sưởi ấm phát nhiều tia hơn xung quanh.', 'The warmed patch gives off more than the wall around it.'), true],
              [q('Xương bàn tay', 'The bones of the hand'), q('Đó là máy nào chụp được?', 'Which machine shows that?')],
              [q('Bức tường giơ tay lên chào lại Nam, vì nó tưởng Nam vừa đập tay kết bạn với nó', 'The wall raises a hand of its own, thinking that Nam has just given it a high five as a friend'), q('Tường có tay để chào không?', 'Does a wall have hands?')]
            ],
            q('Vài chục giây sau dấu đó mờ dần, vì nhiệt lan ra.', 'Within a minute or so it fades as the heat spreads.'),
            { svg: figC1, alt: q('Bàn tay áp lên tường.', 'A hand pressed on a wall.') }) },
          { type: 'chain', title: q('Bên trong cái máy', 'Inside the camera'), items: [
              { svg: figLens, alt: q('Thấu kính xám gom các tia đỏ.', 'A grey lens gathering red rays.'), text: q('Ống kính làm bằng **gecmani**. Nhìn nó **đục như kim loại**, vậy mà tia hồng ngoại này đi qua dễ dàng.', 'The lens is **germanium**. It looks **as solid as metal**, yet these infrared rays pass easily.') },
              { svg: figGrid, alt: q('Lưới ô vuông, vài ô màu cam.', 'A grid of squares, some orange.'), text: q('Phía sau là **hàng nghìn ô nhỏ**. Tia rọi vào thì ô **ấm lên** một chút và **điện trở đổi**.', 'Behind it are **thousands of tiny cells**. Rays **warm** each one slightly and its **resistance changes**.') },
              { svg: figPaint, alt: q('Các con số biến thành ba dải màu.', 'Numbers turning into three bands of colour.'), text: q('Máy đổi điện trở thành **nhiệt độ**, rồi **tô màu**. Đó là **màu giả**, do người chọn.', 'It turns resistance into **temperature**, then **paints it**. These are **false colours**, chosen by people.') }
          ] },
          { type: 'check', question: mc('p12tc-c2', 'explain',
            q('Bạn đứng ngay sau cửa sổ kính, mắt thường thấy rõ mồn một. Camera nhiệt lại chỉ hiện một ô phẳng lì. Vì sao?', 'Your friend stands just behind a glass window, plain to the eye. The thermal camera shows a flat, blank panel. Why?'),
            [
              [q('Bạn lạnh quá', 'Your friend is too cold'), q('Người sống mà lạnh bằng tấm kính được sao?', 'Can a living person be as cold as the glass?')],
              [q('Máy hết pin', 'The battery is flat'), q('Hết pin thì màn hình có hiện gì không?', 'Would a dead camera show anything?')],
              [q('Kính chặn tia đó', 'Glass stops those rays'), q('Ánh sáng qua được, còn tia bước sóng dài thì không.', 'Light gets through; the long waves do not.'), true],
              [q('Tấm kính ghen vì ai cũng nhìn xuyên qua mình, nên hôm nay nó quyết định đứng ra làm người mẫu', 'The glass is jealous that everyone looks straight through it and has decided to be the model today'), q('Tấm kính có biết ghen không?', 'Can glass be jealous?')]
            ],
            q('Máy chỉ đo được nhiệt độ mặt ngoài của tấm kính.', 'The camera reads just the outer surface of the glass.'),
            { svg: figC2, alt: q('Người, tấm kính và camera.', 'A person, a glass pane and a camera.') }) },
          { type: 'chain', title: q('Khi nào máy lầm, khi nào có ích', 'When it errs, when it helps'), items: [
              { svg: figShiny, alt: q('Mặt nồi bóng dội lại một tia đỏ.', 'A shiny pot bouncing back a red ray.'), text: q('**Kim loại bóng** như tấm gương với hồng ngoại. Máy dễ **đọc sai** nhiệt độ của nó.', '**Shiny metal** acts as a mirror for infrared. The camera easily **misreads** its temperature.') },
              { svg: figUse, alt: q('Camera nhìn xuống mối nối đỏ trên dây.', 'A camera above a red joint in a wire.'), text: q('Lính cứu hoả tìm **người trong khói**. Thợ điện tìm **mối nối quá nóng** trước khi nó cháy.', 'Firefighters find **people in smoke**. Electricians find **overheated joints** before they burn.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi vật như vật đen lí tưởng. Vật thật phát ít hơn, tuỳ bề mặt.', 'We treat objects as ideal black bodies. Real ones give off less, depending on the surface.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tia đến từ bề mặt nào, và có gì chắn giữa đường không?', 'Ask: which surface do the rays come from, and is anything in the way?') },
        keyPoints: [
          { svg: figEmit, alt: q('Vật nào cũng phát tia hồng ngoại.', 'All objects give off infrared.'), text: q('Không cần đèn chiếu vào.', 'No lamp is needed.') },
          { svg: figMore, alt: q('Càng nóng thì phát càng nhiều.', 'Hotter means more rays.'), text: q('Tăng rất nhanh theo nhiệt độ.', 'It climbs fast with temperature.') },
          { svg: figPaint, alt: q('Màu trên màn hình là màu giả.', 'Screen colours are false.'), text: q('Nó thay cho con số nhiệt độ.', 'They stand for temperatures.') }
        ],
        links: [
          { lesson: 'p12-temperature', note: q('Con đã biết thang kelvin bắt đầu từ độ không tuyệt đối. Công thức bức xạ nhiệt luôn dùng kelvin, không dùng độ C.', 'You know the kelvin scale starts at absolute zero. Formulas for thermal radiation always use kelvin, not Celsius.') }
        ]
      },
      practice: {
        questions: [
          mc('p12tc-p1', 'find-error',
            q('Bạn nói: “Có camera nhiệt là nhìn xuyên tường, thấy người ở phòng bên như trong phim.” Nhầm ở đâu?', 'A friend says, “With a thermal camera you can see through walls and spot people next door, as in films.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tia từ người phòng bên phải đi qua cái gì?', 'What must rays from next door pass through?')],
              [q('Phải dùng ban đêm mới được', 'It works just at night'), q('Ban đêm tường có mỏng đi không?', 'Do walls get thinner at night?')],
              [q('Phải tắt đèn trước', 'Lights must be off'), q('Đèn có liên quan gì tới bức tường?', 'What do lamps have to do with the wall?')],
              [q('Máy chỉ đọc nhiệt ở lớp ngoài cùng; gạch giữ lại hết tia của người đứng bên kia', 'It reads heat at the outermost layer; brick swallows every ray from a person on the other side'), q('Muốn thấy, phải có đường cho tia đi thẳng tới máy.', 'To be seen, rays need a clear path to the camera.'), true]
            ],
            q('Ống nước nóng chôn trong tường thì có thể thấy, vì nó sưởi ấm mặt tường.', 'A hot pipe inside a wall can show up, because it warms the surface.'),
            { svg: figP1, alt: q('Bức tường giữa người và camera.', 'A wall between a person and a camera.') }),
          mc('p12tc-p2', 'what-if',
            q('Giả sử tường, sàn, đồ đạc trong phòng đều ấm đúng bằng da người. Nhìn qua camera nhiệt thì sao?', 'Suppose the walls, floor and furniture were all exactly as warm as skin. What would the thermal camera show?'),
            [
              [q('Người sáng rực lên', 'The person glows'), q('Người có ấm hơn xung quanh không?', 'Is the person warmer than the rest?')],
              [q('Máy bị cháy', 'The camera burns'), q('Nhiệt độ da người có làm cháy máy không?', 'Would skin temperature burn a camera?')],
              [q('Gần như một màu', 'Nearly a single colour'), q('Máy cần sự chênh lệch mới vẽ được hình.', 'It needs a difference to draw a picture.'), true],
              [q('Đồ đạc tưởng mình là người, rủ nhau xếp hàng chụp ảnh gia đình với nụ cười thật tươi', 'The furniture believes it is human and lines up for a family photo with its biggest smile'), q('Cái ghế có biết cười không?', 'Can a chair smile?')]
            ],
            q('Vì vậy máy thường kém hiệu quả vào những buổi trưa hè rất nóng.', 'That is why these cameras do less well on very hot summer afternoons.'),
            { svg: figP2, alt: q('Căn phòng và người cùng một màu cam.', 'A room and a person in the same orange.') }),
          mc('p12tc-p3', 'explain',
            q('Nồi inox bóng đang đầy nước sôi, camera báo chừng 35 °C. Người lớn dán lên nồi một miếng băng keo đen chịu nhiệt, chỗ đó báo gần 95 °C. Vì sao?', 'A shiny steel pot is full of boiling water, yet the camera says about 35 °C. An adult sticks on some black heatproof tape, and that patch reads nearly 95 °C. Why?'),
            [
              [q('Băng keo tự nóng lên', 'Tape makes heat'), q('Băng keo có lửa hay điện không?', 'Has tape any fire or current?')],
              [q('Inox bóng phát rất yếu, chủ yếu dội lại tia của phòng; băng keo thì phát mạnh', 'Shiny steel gives off little and mostly mirrors the room; tape gives off plenty'), q('Hai chỗ nóng gần như nhau, chỉ khác khả năng phát.', 'Both are about as hot; they differ in how well they give off rays.'), true],
              [q('Nước chỉ sôi ở một chỗ', 'Water boils in one spot'), q('Nước sôi có trộn đều không?', 'Does boiling water mix?')],
              [q('Màu đen luôn nóng nhất', 'Black is always hottest'), q('Áo đen trong tủ có nóng hơn áo trắng không?', 'Is a black shirt in the cupboard hotter?')]
            ],
            q('Đừng tin mắt máy với đồ sáng bóng. Coi chừng phỏng!', 'Never trust the camera with shiny things. You could get burnt!'),
            { svg: figP3, alt: q('Nồi inox có miếng băng keo đen.', 'A steel pot with a patch of black tape.') }),
          {
            id: 'p12tc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tia mạnh nhất của một vật nóng có bước sóng 2 898/T, tính ra micrômét, với T là nhiệt độ kelvin. Lò nướng đang ở 210 °C. Lấy 0 °C là 273 K. Bước sóng đó là bao nhiêu?', 'The strongest rays from a hot object have wavelength 2 898/T in micrometres, with T in kelvin. An oven is at 210 °C. Take 0 °C as 273 K. What is that wavelength?'),
            figure: { svg: figP4, alt: q('Lò nướng đang nóng.', 'A hot oven.') },
            answer: 6, tolerance: 0, unit: q('µm', 'µm'),
            commonErrors: [
              { value: 13.8, feedback: q('Con đang dùng độ C. T phải tính bằng gì?', 'You used degrees Celsius. What unit must T be in?') },
              { value: 483, feedback: q('Đó mới là nhiệt độ. Còn phép chia nữa.', 'That is just the temperature. There is a division left.') }
            ],
            wrongFeedback: q('Lò đó bao nhiêu kelvin?', 'How many kelvin is the oven?'),
            hint: q('Cộng để ra kelvin, rồi lấy hằng số chia cho T.', 'Add to get kelvin, then divide the constant by T.'),
            explain: q('Vật càng nóng thì bước sóng càng ngắn. Nóng tới cỡ dây tóc đèn thì mắt mình thấy được.', 'The hotter it is, the shorter the wave. As hot as a lamp filament, and our eyes can see it.')
          },
          {
            id: 'p12tc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ con mèo ấm tới tấm hình nhiều màu: xếp thứ tự.', 'From a warm cat to a colourful picture: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Con mèo phát tia hồng ngoại', 'The cat gives off infrared') },
              { text: q('Ống kính gom tia lại', 'The lens gathers the rays') },
              { text: q('Các ô nhỏ ấm lên, điện trở thay đổi', 'Tiny cells warm up and their resistance changes') },
              { text: q('Máy tô mỗi con số một màu', 'The camera gives each number a colour') }
            ],
            wrongFeedback: q('Tia bắt đầu từ đâu?', 'Where do the rays begin?'),
            hint: q('Phát, gom, ấm, tô.', 'Give off, gather, warm, paint.'),
            explain: q('Mỗi giây máy làm lại việc này nhiều lần, nên có phim nhiệt.', 'It repeats this many times a second, so you get a heat film.')
          },
          mc('p12tc-p6', 'compute',
            q('Năng lượng một vật đen phát ra mỗi giây tỉ lệ với T⁴, T tính bằng kelvin. Vật nóng từ 300 K lên 900 K thì năng lượng đó tăng gấp mấy lần?', 'The energy a black object gives off each second goes as T⁴, with T in kelvin. It heats from 300 K to 900 K. By how many times does that energy grow?'),
            [
              [q('81 lần', '81 times'), q('T gấp mấy, rồi luỹ thừa bậc bốn.', 'See how many times T grows, then raise to the fourth power.'), true],
              [q('3 lần', '3 times'), q('Đó là T. Còn số mũ thì sao?', 'That is T. What about the power?')],
              [q('12 lần', '12 times'), q('Luỹ thừa bốn có phải là nhân bốn không?', 'Is a fourth power the same as times four?')],
              [q('27 lần', '27 times'), q('Con đã nhân đủ bốn thừa số chưa?', 'Did you multiply all four factors?')]
            ],
            q('Vì vậy bếp than hồng rát mặt từ xa, còn ly trà nóng thì không.', 'That is why glowing coals sting your face from afar and a cup of tea does not.'),
            { svg: figP6, alt: q('Hai quả cầu, một quả rất nóng.', 'Two balls, one very hot.') })
        ]
      },
      apply: {
        intro: q('Ổ cắm sáng chói, con rắn trong đêm, và tiếng la ở cổng trường.', 'A glowing socket, a snake in the night and a shout at the school gate.'),
        questions: [
          mc('p12tc-a1', 'real-world',
            q('Thợ tới nhà Lan, đưa camera nhiệt quét một vòng. Một ổ cắm hiện sáng chói, nóng hơn hẳn mấy ổ khác. Thợ đang bận nghe điện thoại. Lan nên làm gì?', 'A repairer sweeps Lan’s home with a thermal camera. One socket shines, far hotter than the others. The repairer is busy on the phone. What should Lan do?'),
            [
              [q('Không đụng vào, gọi ngay người lớn ngắt cầu dao rồi để thợ sửa', 'Keep hands off, get an adult to cut the power at once, then let the repairer fix it'), q('Ổ nóng bất thường có thể do mối nối lỏng, dễ gây cháy.', 'A hot socket may have a loose joint and can start a fire.'), true],
              [q('Sờ thử xem nóng thật không', 'Touch it to check'), q('Máy đã báo nóng, cần tay con báo nữa không?', 'The camera said hot; do you need your finger to say it too?')],
              [q('Tạt nước cho nguội', 'Splash it with water'), q('Nước gặp điện thì sao?', 'What happens when water meets electricity?')],
              [q('Kéo ghế ngồi hơ tay cho ấm, nướng thêm củ khoai và mời hàng xóm qua sưởi chung cho vui', 'Pull up a chair, warm your hands, bake a potato and invite the neighbours to share the cosy glow'), q('Có nên ngồi gần chỗ sắp cháy không?', 'Should you sit by something about to burn?')]
            ],
            q('Thấy khói hoặc mùi khét thì cả nhà ra ngoài và gọi 114.', 'If there is smoke or a burning smell, everyone goes outside and calls 114.'),
            { svg: figA1, alt: q('Ổ cắm điện quá nóng.', 'An overheated socket.') }),
          mc('p12tc-a2', 'connect',
            q('Rắn lục có hai cái hố nhỏ trên má. Giữa đêm tối đen, nó vẫn mổ trúng con chuột. Giống điều gì trong bài?', 'A pit viper has two small pits on its cheeks. In pitch darkness it still strikes a mouse. What in the lesson is this like?'),
            [
              [q('Tô màu cho hình', 'Painting the picture'), q('Con rắn có cần tô màu không?', 'Does a snake need to paint?')],
              [q('Inox dội tia', 'Steel mirroring rays'), q('Lông chuột có bóng như inox không?', 'Is mouse fur shiny like steel?')],
              [q('Tấm kính cửa sổ', 'A window pane'), q('Ở đây có tấm kính nào không?', 'Is there any glass here?')],
              [q('Nhận ra một cơ thể sống nhờ hơi ấm nó toả ra, chẳng cần chút ánh sáng nào', 'Finding a living body by the warmth it sheds, without the slightest bit of light'), q('Hố đó có màng rất mỏng, ấm lên là nó biết.', 'The pit has a very thin membrane that senses the slightest warming.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hình của rắn rất mờ, còn máy có hàng nghìn ô nhỏ. Gặp rắn thì lùi xa, đừng lại gần xem hố.', 'The picture breaks at one point: a snake’s image is very blurry, while a camera has thousands of cells. If you meet a snake, back away; do not go looking for pits.'),
            { svg: figA2, alt: q('Con rắn lục ngẩng đầu.', 'A green snake with its head up.') }),
          {
            id: 'p12tc-a3', type: 'open', kind: 'explain',
            prompt: q('Trường có camera nhiệt ở cổng. Một bạn hiện màu đỏ, mấy bạn khác la lên: “Bệnh kìa, tránh xa ra!” Con nói gì?', 'The school has a thermal camera at the gate. One pupil shows up red and others shout, “They are ill, keep away!” What do you say?'),
            figure: { svg: figA3, alt: q('Camera nhiệt và nhiệt kế.', 'A thermal camera and a thermometer.') },
            points: [
              q('Da nóng có thể do vừa chạy hoặc đi nắng.', 'Hot skin may come from running or from the sun.'),
              q('Muốn biết có sốt thì đo lại bằng nhiệt kế.', 'To know about a fever, check with a thermometer.'),
              q('Đừng la lên. Đưa bạn tới phòng y tế, hỏi han.', 'Do not shout. Walk them to the nurse and be kind.')
            ],
            model: q('Con nói: “Thôi đừng la, người ta ngại. Bạn đó mới đạp xe ngoài nắng vô, da nóng là phải rồi. Máy chỉ nhìn ngoài da thôi. Để mình dẫn bạn qua cô y tế đo nhiệt kế cho chắc. Có sốt thì về nghỉ, không thì vô lớp.”', 'I say, “Stop shouting, you are embarrassing them. They just cycled here in the sun, so of course their skin is hot. The camera sees just the skin. I will go with them to the nurse for a proper check. If it is a fever they can rest, and if not, off to class.”'),
            explain: q('Chuyện sức khoẻ của ai là chuyện riêng của người đó.', 'A person’s health is their own private business.')
          }
        ],
        mission: q('Đặt một ly nước ấm và một ly nước lạnh cạnh nhau. Nhắm mắt, đưa tay lại gần mà không chạm. Con đoán được ly nào ấm không?', 'Set a glass of warm water beside a cold one. Close your eyes and bring a hand near without touching. Can you tell which is warm?')
      },
      review: {
        cards: [
          { id: 'p12tc-r1', front: q('Camera nhiệt có cần đèn không?', 'Does a thermal camera need a lamp?'), back: q('Không, vật tự phát tia.', 'No, objects give off their own rays.') },
          { id: 'p12tc-r2', front: q('Vì sao ống kính bằng gecmani?', 'Why a germanium lens?'), back: q('Hồng ngoại đi qua gecmani được.', 'Infrared can pass through germanium.') },
          { id: 'p12tc-r3', front: q('Màu trên màn hình có thật không?', 'Are the colours real?'), back: q('Không, đó là màu giả.', 'No, they are false colours.') },
          { id: 'p12tc-r4', front: q('Vì sao máy đọc sai nồi inox bóng?', 'Why does it misread a shiny pot?'), back: q('Nồi dội lại tia của xung quanh.', 'The pot reflects rays from around it.') },
          { id: 'p12tc-r5', front: q('Ổ cắm nóng bất thường thì làm gì?', 'What if a socket is oddly hot?'), back: q('Đừng sờ. Gọi người lớn ngắt điện.', 'Do not touch. Get an adult to cut the power.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
