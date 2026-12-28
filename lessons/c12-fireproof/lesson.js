/* Lesson: c12-fireproof — Vải chống cháy: nhiệt phân polymer, polyester chảy, Nomex hoá than, phosphorus (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-fireproof/cloth-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', TN = '#fcd34d', BK = '#334155', WT = '#60a5fa', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flame(x, y, k) { return '<path d="M' + x + ',' + (y - 24 * k) + ' Q' + (x + 22 * k) + ',' + (y + 2 * k) + ' ' + (x + 11 * k) + ',' + (y + 20 * k) + ' Q' + x + ',' + (y + 28 * k) + ' ' + (x - 11 * k) + ',' + (y + 20 * k) + ' Q' + (x - 22 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y - 24 * k) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function coat(x, y, c) { return '<path d="M' + (x - 24) + ',' + (y - 34) + ' L' + (x - 8) + ',' + (y - 42) + ' H' + (x + 8) + ' L' + (x + 24) + ',' + (y - 34) + ' L' + (x + 34) + ',' + (y - 4) + ' L' + (x + 20) + ',' + y + ' V' + (y + 40) + ' H' + (x - 20) + ' V' + y + ' L' + (x - 34) + ',' + (y - 4) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hex(x, y, r) { var h = Math.round(r * 0.87); return '<path d="M' + x + ',' + (y - r) + ' L' + (x + h) + ',' + (y - r / 2) + ' V' + (y + r / 2) + ' L' + x + ',' + (y + r) + ' L' + (x - h) + ',' + (y + r / 2) + ' V' + (y - r / 2) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(coat(90, 64, TN) + path('M71,82 H109', WH, 6) + flame(149, 70, 0.7) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figCrack = mid(path('M56,84 H94 M114,84 H152', DG, 8) + path('M100,70 L108,98', RD, 4) + ball(72, 40, 7, YL) + ball(102, 28, 7, YL) + ball(132, 42, 7, YL) + path('M72,68 V54 M132,70 V56', GN, 4));
  var figLoop = mid(flame(72, 62, 1) + rect(122, 40, 32, 48, '#e2e8f0', 3) + path('M92,36 Q106,24 118,34 M109,37 L119,35 L118,24', RD, 4) + path('M116,96 Q102,108 90,98 M92,110 L89,97 L102,95', BL, 4));
  var figMelt = mid(rect(56, 24, 36, 34, '#bbf7d0', 3) + flame(74, 88, 0.7) + rect(116, 24, 36, 26, '#bfdbfe', 3) + path('M124,54 V70 M136,54 V84 M147,54 V66', '#60a5fa', 7));

  /* learning part 2 */
  var figRing = mid(hex(78, 62, 20) + path('M99,62 H109', INK, 5) + hex(130, 62, 20) + path('M54,62 H58 M150,62 H156', INK, 5));
  var figSwell = mid(rect(60, 44, 22, 40, TN, 3) + path('M90,64 H104 M96,55 L106,64 L96,73', DG, 4) + rect(114, 34, 40, 60, BK, 8));
  var figPhos = mid(rect(58, 58, 60, 42, BK, 4) + path('M70,50 V26 M63,35 L70,25 L77,35', BL, 4) + path('M104,50 V26 M97,35 L104,25 L111,35', BL, 4) + ball(142, 78, 13, '#fca5a5'));

  /* learning part 3 */
  var figLayers = mid(rect(60, 22, 18, 82, TN, 2) + rect(86, 22, 12, 82, '#93c5fd', 2) + rect(106, 22, 26, 82, '#f1f5f9', 2) + rect(142, 22, 14, 82, SK, 2));
  var figWash = mid(rect(58, 26, 40, 72, TN, 4) + ball(68, 44, 4, '#fca5a5') + ball(86, 62, 4, '#fca5a5') + rect(114, 26, 40, 72, TN, 4) + path('M122,38 H146 M122,54 H146 M122,70 H146 M122,86 H146', '#b45309', 4));

  /* questions */
  var figC1 = card(rect(56, 46, 42, 56, '#bfdbfe', 3) + rect(116, 46, 42, 56, '#fef3c7', 3) + [[66, 24], [86, 30], [126, 30], [146, 24]].map(function (p) { return ball(p[0], p[1], 5, OR); }).join('') + sep(172) + ques(286, 84), 126);
  var figC2 = card(coat(104, 64, TN) + '<path d="M92,50 Q108,44 116,58 Q114,74 98,72 Q86,64 92,50 Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(coat(82, 64, TN) + rect(130, 40, 24, 44, WH, 3) + path('M135,54 H149 M135,68 H149', DG, 3) + sep(172) + ques(286, 84), 126);
  var figP2 = card(coat(104, 64, TN) + rect(92, 34, 24, 56, '#bfdbfe', 3) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 44, 24, SK) + ball(94, 40, 3, INK) + ball(114, 40, 3, INK) + path('M68,86 V104 M104,82 V104 M140,86 V104', WT, 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M56,42 H84 M76,34 L86,42 L76,50 M56,82 H84 M76,74 L86,82 L76,90', RD, 5) + rect(98, 22, 22, 82, TN, 2) + rect(136, 22, 20, 82, SK, 2) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M60,48 Q80,30 104,46 Q130,30 148,50 Q160,76 136,92 Q104,104 74,92 Q50,76 60,48 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(122, 72, 14, 32, '#f9a8d4', 2) + flame(129, 46, 0.6) + ball(78, 42, 13, SK) + rect(62, 62, 32, 42, '#f472b6', 6) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,60 Q58,34 82,38 Q104,22 126,38 Q150,34 150,60 V96 H58 Z" fill="#92400e" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M72,64 Q74,52 88,54 Q104,44 120,54 Q134,52 136,64 V86 H72 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(74, 18, 60, 90, INK, 8) + rect(81, 28, 46, 66, '#e0f2fe', 3) + flame(104, 60, 0.8) + sep(172) + ques(286, 84), 126);
  var figSummary = figSwell;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-fireproof',
    version: 1,
    minutes: 45,
    summary: q('Vải cháy vì nóng làm mạch polymer gãy, nhả khí cháy được. Sợi Nomex và vải tẩm phosphorus hoá than thay vì nhả nhiều khí, nên lửa khó lan.', 'Cloth burns because heat breaks its polymer chains into burnable gas. Nomex and phosphorus-treated cotton char instead, so fire spreads poorly.'),
    terms: [q('nhiệt phân', 'pyrolysis'), q('hoá than', 'charring'), q('aramid', 'aramid'), q('chất làm chậm cháy', 'flame retardant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Textile Synex', verified: '2026-12-27', title: q('Cách đánh giá vải chống cháy', 'How flame-resistant cloth is rated (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KmNOfveSwCk' },
      { kind: 'video', lang: 'en', source: 'FireTech Engineer', verified: '2026-12-27', title: q('Bên trong bộ đồ lính cứu hoả (tiếng Anh)', 'Inside a firefighter suit: four layers explained'), url: 'https://www.youtube.com/watch?v=UFBj5Kcyp-o' }
    ],
    steps: {
      hook: {
        scenario: q('Trạm cứu hoả mở cửa đón học sinh. Nam được sờ chiếc áo khoác dày cộm. Cô lính cứu hoả kể: “Có lần lửa liếm ngang tay cô vài giây. Áo dày lên, đen đi một chút, vậy thôi.” Nam nhìn xuống cái áo thun của mình, nuốt nước miếng.', 'The fire station opens its doors to pupils. Nam gets to touch a thick, heavy coat. “Once flames licked my arm for a few seconds,” the firefighter says. “The coat swelled, went a bit black, and that was all.” Nam looks down at his own T-shirt and gulps.'),
        prompt: q('Sao áo đó gặp lửa mà không bùng cháy?', 'Why did that coat not burst into flames?'),
        figure: { svg: figHook, alt: q('Áo lính cứu hoả cạnh ngọn lửa.', 'A firefighter’s coat beside a flame.') },
        options: [
          { text: q('Áo được ngâm nước trước khi mặc', 'It is soaked in water beforehand') },
          { text: q('Áo dệt bằng sợi thép', 'It is woven from steel wire') },
          { text: q('Sợi gặp lửa thì đổi thành lớp than che chở', 'Its fibres turn into a shield of char') }
        ],
        answer: 2,
        reveal: q('Sợi gặp lửa thì đổi thành lớp than che chở. Áo thun gặp nóng thì nhả ra khí, mà khí mới là thứ cháy. Sợi Nomex giữ phần lớn chất của nó lại thành than. Lửa thiếu thứ để ăn, còn lớp than thì cản nhiệt.', 'Its fibres turn into a shield of char. A heated T-shirt gives off gas, and gas is what burns. Nomex keeps most of its stuff as char. The flame runs short of food, and the char slows the heat.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-fireproof/cloth-lab',
        tasks: [
          { id: 'c12fp-t1', auto: true, text: q('Mở Dễ hay khó cháy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard to burn. Get 4 cases right on the first guess.') },
          { id: 'c12fp-t2', auto: true, text: q('Mở Nhà mình và lửa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Home and fire. Get 4 cases right on the first guess.') },
          { id: 'c12fp-t3', auto: false, text: q('Lật nhãn ba cái áo trong tủ. Áo nào là cotton, áo nào là polyester? Ghi lại rồi đánh dấu. Chỉ đọc nhãn, không thử lửa.', 'Read the labels of three shirts in your wardrobe. Which are cotton and which polyester? Note them and tick. Just read; no fire tests.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vải cháy như thế nào?', 'How does cloth burn?'), items: [
              { svg: figCrack, alt: q('Mạch bị cắt, ba quả cầu vàng bay lên.', 'A cut chain with three yellow balls rising.'), text: q('Nóng quá, **mạch polymer gãy** thành mảnh nhỏ bay lên. Đó là **nhiệt phân**, sinh **khí cháy được**.', 'With enough heat, **polymer chains break** into small bits that fly off. This **pyrolysis** makes **burnable gas**.') },
              { svg: figLoop, alt: q('Ngọn lửa và tấm vải, hai mũi tên vòng.', 'A flame and cloth with two circling arrows.'), text: q('Khí cháy với **oxygen**, toả nhiệt. Nhiệt lại làm vải **nhả thêm khí**. Vòng này làm lửa lan.', 'The gas burns with **oxygen** and gives heat. Heat makes the cloth **release more gas**. This loop spreads fire.') },
              { svg: figMelt, alt: q('Vải bông cháy, vải nhựa chảy giọt.', 'Cotton burning, plastic cloth dripping.'), text: q('**Vải bông** bén lửa rồi cháy tiếp. **Polyester** còn **chảy nhão**, dính vào da gây phỏng sâu.', '**Cotton** catches and keeps burning. **Polyester** also **melts** and sticks to skin, burning deep.') }
          ] },
          { type: 'check', question: mc('c12fp-c1', 'predict',
            q('Hai chú thợ hàn: một chú mặc vải sợi nhựa tổng hợp, một chú mặc vải bông dày. Tia lửa li ti bắn lên cả hai. Áo nào có lỗ tròn mép cứng như nhựa?', 'Two welders: one in cloth of synthetic plastic fibre, one in thick cotton. Tiny sparks land on both. Whose shirt gets round holes with hard, plastic-like rims?'),
            [
              [q('Áo vải bông', 'The cotton one'), q('Vải bông gặp nóng thì chảy hay hoá than?', 'Does cotton melt or char with heat?')],
              [q('Áo polyester', 'The polyester one'), q('Nó nhão ra quanh tia lửa rồi đông cứng lại.', 'It softens round the spark, then sets hard.'), true],
              [q('Cả hai áo y như nhau', 'Both just the same'), q('Hai loại sợi có phải cùng một chất không?', 'Are the two fibres the same stuff?')],
              [q('Áo nào cũng né kịp vì tia lửa đi ngang phải bấm chuông xin phép trước', 'Neither, since a passing spark has to ring the bell and ask permission first'), q('Tia lửa có biết bấm chuông không?', 'Can sparks ring bells?')]
            ],
            q('Thợ hàn mặc đồ da hoặc vải dày chuyên dụng, không mặc đồ dễ chảy.', 'Welders wear leather or special thick cloth, never cloth that melts.'),
            { svg: figC1, alt: q('Hai mảnh vải và tia lửa rơi xuống.', 'Two pieces of cloth with sparks falling.') }) },
          { type: 'chain', title: q('Đổi lửa thành than', 'Trading flame for char'), items: [
              { svg: figRing, alt: q('Hai vòng sáu cạnh nối nhau.', 'Two linked six-sided rings.'), text: q('**Nomex** là một **aramid**: mạch có nhiều **vòng benzene** nối bằng nhóm **amide**, rất bền nhiệt.', '**Nomex** is an **aramid**: its chain has many **benzene rings** joined by **amide** groups, and it stands heat well.') },
              { svg: figSwell, alt: q('Mảnh vải mỏng thành khối đen dày hơn.', 'A thin strip becoming a thick black block.'), text: q('Gặp lửa, sợi **phồng lên** và **hoá than**. Nó không chảy giọt, còn chắn bớt nhiệt.', 'In a flame the fibres **swell** and **char**. They do not drip, and they hold back heat.') },
              { svg: figPhos, alt: q('Khối than nhả hơi nước, cạnh quả cầu đỏ.', 'Char giving off steam beside a red ball.'), text: q('Vải bông có thể **tẩm hợp chất phosphorus**. Khi nóng, nó sinh acid **rút nước** khỏi cellulose, để lại **than**.', 'Cotton can be **treated with phosphorus compounds**. Heated, they form acid that **pulls water** from cellulose, leaving **char**.') }
          ] },
          { type: 'check', question: mc('c12fp-c2', 'explain',
            q('Sau một trận cháy, áo của cô lính cứu hoả đen một mảng, chưa thủng. Trạm vẫn bỏ chiếc áo đó. Vì sao?', 'After a fire, a firefighter’s coat has a black patch but no hole. The station still retires it. Why?'),
            [
              [q('Vì trông xấu', 'It looks ugly'), q('Xấu có làm áo bớt an toàn không?', 'Does ugly mean less safe?')],
              [q('Vì nó nặng thêm', 'It has become heavier'), q('Mất chất bay hơi thì nặng thêm hay nhẹ đi?', 'Does losing gases add weight?')],
              [q('Mảng đó giòn rồi, lần sau dễ rách và không đỡ được nữa', 'That patch is brittle now; next time it may tear and give no cover'), q('Phần sợi đã đổi thành chất khác thì không trở lại được.', 'Fibre that has changed into something else cannot change back.'), true],
              [q('Vì chiếc áo đã lập công lớn nên được về hưu, mỗi sáng ra công viên tập dưỡng sinh với mấy cái nón bảo hộ', 'It has earned a medal and retires to the park, doing morning exercises with the old helmets'), q('Áo có tập thể dục không?', 'Do coats exercise?')]
            ],
            q('Áo lính cứu hoả được kiểm tra định kì chứ không chờ tới lúc rách.', 'Coats are checked on schedule, not left until they tear.'),
            { svg: figC2, alt: q('Áo có một mảng đen.', 'A coat with a black patch.') }) },
          { type: 'chain', title: q('Bộ đồ thật', 'The real suit'), items: [
              { svg: figLayers, alt: q('Ba lớp vải và lớp da.', 'Three layers of cloth and the skin.'), text: q('Áo có nhiều lớp: lớp ngoài **chịu lửa**, lớp giữa **ngăn nước**, lớp trong **cách nhiệt** nhờ không khí.', 'The coat is layered: the outside **resists flame**, the middle **stops water**, the inside **insulates** with trapped air.') },
              { svg: figWash, alt: q('Một miếng vải có hạt, một miếng có vân.', 'One cloth with dots, one with stripes.'), text: q('Chất tẩm có thể **trôi bớt khi giặt**. Còn tính chịu lửa của Nomex **nằm ngay trong sợi**.', 'A treatment may **wash out** in time. In Nomex, flame resistance is **part of the fibre itself**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài tả từng loại sợi riêng. Vải thật hay pha nhiều sợi nên cháy khác nhau.', 'We describe one fibre at a time. Real cloth is often a blend and burns in its own way.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khi nóng lên, vải này nhả khí, chảy ra hay hoá than?', 'Ask: when heated, does this cloth give off gas, melt or char?') },
        keyPoints: [
          { svg: figCrack, alt: q('Khí từ vải nhả ra mới bùng cháy.', 'It is gas from the cloth that flares.'), text: q('Nhiệt làm gãy mạch polymer.', 'Heat breaks polymer chains.') },
          { svg: figMelt, alt: q('Polyester chảy ra, dính vào da.', 'Polyester melts and sticks to skin.'), text: q('Đứng gần bếp nên mặc vải bông gọn.', 'Near a stove, wear close-fitting cotton.') },
          { svg: figSwell, alt: q('Hoá than thì ít khí, lửa khó lan.', 'More char, less gas, slower fire.'), text: q('Nomex, vải tẩm phosphorus.', 'Nomex and phosphorus-treated cotton.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết polymer là mạch dài gồm nhiều mắt xích. Mắt xích khác nhau thì gặp lửa cũng khác: gãy, chảy hay hoá than.', 'You know polymers are long chains of units. Different units meet fire differently: they break up, melt or char.') }
        ]
      },
      practice: {
        questions: [
          mc('c12fp-p1', 'find-error',
            q('Nhãn rèm ghi “vải chống cháy”. Bạn nói: “Vậy lửa cỡ nào cũng không sao!” Nhầm ở đâu?', 'A curtain label says “fire-resistant”. A friend says, “So no fire can hurt it!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đốt lâu trong lửa lớn thì sao?', 'What about a long time in a big fire?')],
              [q('Phải nói là vải không thấm nước', 'It should say waterproof'), q('Nước và lửa có phải cùng một phép thử không?', 'Are water and fire the same test?')],
              [q('Phải nói là vải tự dập lửa cả nhà', 'It should say it puts out house fires'), q('Tấm rèm có xịt nước không?', 'Do curtains spray water?')],
              [q('Nó bén chậm và khó lan hơn, cho mình thêm thời gian chạy ra, chứ vẫn hư', 'It catches slowly and spreads less, buying time to get out, but it can still be ruined'), q('Mỗi phút có thêm đều quý khi nhà cháy.', 'In a house fire every extra minute counts.'), true]
            ],
            q('Dù rèm loại gì, thấy cháy vẫn phải ra ngoài và gọi 114.', 'Whatever the curtain, when there is a fire get out and call 114.'),
            { svg: figP1, alt: q('Áo và tờ nhãn.', 'A coat and a label.') }),
          mc('c12fp-p2', 'what-if',
            q('Giả sử một chú lính cứu hoả mặc áo thun polyester mỏng bên trong bộ đồ bảo hộ. Gặp nóng dữ dội, chuyện gì dễ xảy ra?', 'Suppose a firefighter wears a thin polyester T-shirt under the protective suit. In fierce heat, what may happen?'),
            [
              [q('Mát hơn nhờ vải mỏng', 'It feels cooler, being thin'), q('Vải mỏng có chặn được nhiệt từ ngoài không?', 'Can thin cloth stop heat from outside?')],
              [q('Không có gì khác', 'No difference'), q('Nhiệt có thấm dần qua các lớp không?', 'Does heat creep through the layers?')],
              [q('Áo thun nhão ra, dính vào da', 'The T-shirt softens and sticks to the skin'), q('Nhiệt vẫn lọt vào từ từ, đủ làm nhựa chảy trước khi vải ngoài hư.', 'Heat still seeps in, enough to melt plastic while the outside holds.'), true],
              [q('Áo thun sợ quá chui ra ngoài đứng, nhường chỗ cho bộ đồ lớn ở trong cho ấm', 'The T-shirt takes fright, climbs outside and lets the big suit have the cosy place'), q('Áo có tự đổi chỗ được không?', 'Can shirts swap places?')]
            ],
            q('Lính cứu hoả được dặn mặc đồ lót bằng vải không chảy.', 'Firefighters are told to wear underclothes that do not melt.'),
            { svg: figP2, alt: q('Áo thun xanh trong bộ đồ bảo hộ.', 'A blue T-shirt inside a suit.') }),
          mc('c12fp-p3', 'explain',
            q('Bộ đồ lính cứu hoả phải để mồ hôi thoát ra được, dù kín hơn thì chặn lửa tốt hơn. Vì sao?', 'A firefighter’s suit must let sweat escape, even though a sealed one would block fire better. Why?'),
            [
              [q('Để áo thơm hơn', 'So the coat smells nicer'), q('Trong đám cháy ai lo chuyện mùi?', 'Who minds smells in a fire?')],
              [q('Người bên trong cũng nóng lên; bí hơi thì kiệt sức và dễ phỏng vì hơi nước', 'The person inside heats up too; sealed in, they would collapse or be scalded by steam'), q('Kẻ địch không chỉ ở ngoài: cơ thể đang làm việc cũng toả nhiệt.', 'The enemy is not just outside: a working body gives off heat too.'), true],
              [q('Để áo mau khô khi giặt', 'So it dries fast after washing'), q('Lúc giặt có ai đang mặc không?', 'Is anyone wearing it in the wash?')],
              [q('Để khói thoát ra', 'So smoke can get out'), q('Khói ở trong áo hay ngoài áo?', 'Is the smoke inside the coat?')]
            ],
            q('Vì vậy mỗi ca chữa cháy đều có lúc phải lui ra nghỉ và uống nước.', 'That is why crews take turns to step back, rest and drink.'),
            { svg: figP3, alt: q('Gương mặt đổ mồ hôi.', 'A sweating face.') }),
          {
            id: 'c12fp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi giây lửa đưa tới một mét vuông áo 80 kJ nhiệt. Áo chặn được 95%. Trong 10 giây, có bao nhiêu kJ lọt qua một mét vuông đó?', 'Each second a fire brings 80 kJ of heat to one square metre of coat. The coat blocks 95%. In 10 seconds, how many kJ get through that square metre?'),
            figure: { svg: figP4, alt: q('Nhiệt tới áo, da ở phía sau.', 'Heat reaching a coat with skin behind.') },
            answer: 40, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 760, feedback: q('Đó là phần bị chặn lại.', 'That is the part blocked.') },
              { value: 4, feedback: q('Đó là trong một giây.', 'That is for one second.') }
            ],
            wrongFeedback: q('Áo chặn 95% thì cho lọt bao nhiêu phần trăm?', 'If 95% is blocked, what per cent gets through?'),
            hint: q('Lấy phần trăm lọt qua nhân với nhiệt mỗi giây, rồi nhân số giây.', 'Multiply the per cent let through by the heat each second, then by the seconds.'),
            explain: q('Lọt ít mà đứng lâu thì cũng thành nhiều, nên phải ra vô có giờ.', 'A little for a long time adds up, so crews watch the clock.')
          },
          {
            id: 'c12fp-p5', type: 'order', kind: 'predict',
            prompt: q('Tấm rèm bông bắt lửa ra sao? Xếp thứ tự.', 'How does a cotton curtain catch fire? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhiệt làm nóng sợi vải', 'Heat warms the threads') },
              { text: q('Mạch cellulose gãy, nhả khí', 'Cellulose chains break and give off gas') },
              { text: q('Khí gặp oxygen, bùng thành lửa', 'The gas meets oxygen and flares') },
              { text: q('Lửa làm nóng chỗ vải kế bên', 'The flame heats the cloth next to it') }
            ],
            wrongFeedback: q('Lửa cần khí cháy được. Khí đó từ đâu ra?', 'A flame needs gas to burn. Where does it come from?'),
            hint: q('Nóng, gãy mạch, bùng, lan.', 'Heat, break, flare, spread.'),
            explain: q('Chặn được một bước trong vòng này là lửa yếu đi.', 'Block one step of this loop and the fire weakens.')
          },
          mc('c12fp-p6', 'compute',
            q('Đốt cháy hoàn toàn 81 g cellulose, mỗi mắt xích C₆H₁₀O₅ có M = 162. Mỗi mol mắt xích cần 6 mol O₂. Cần bao nhiêu mol O₂?', 'Burn 81 g of cellulose completely; each C₆H₁₀O₅ unit has M = 162. One mole of units needs 6 mol of O₂. How many moles of O₂ are needed?'),
            [
              [q('3 mol', '3 mol'), q('Tính số mol mắt xích trước, rồi nhân với hệ số của O₂.', 'Find the moles of units, then multiply by the O₂ coefficient.'), true],
              [q('12 mol', '12 mol'), q('Con chia ngược rồi.', 'You divided the wrong way round.')],
              [q('0,5 mol', '0.5 mol'), q('Đó là số mol mắt xích.', 'That is the moles of units.')],
              [q('18 mol', '18 mol'), q('Con nhân dư một lần.', 'You multiplied once too often.')]
            ],
            q('Thiếu oxygen thì vải cháy âm ỉ, sinh nhiều khói và CO độc.', 'Short of oxygen, cloth smoulders and makes thick smoke and poisonous CO.'),
            { svg: figP6, alt: q('Nắm bông trắng.', 'A tuft of white cotton.') })
        ]
      },
      apply: {
        intro: q('Váy bén lửa ở tiệc sinh nhật, ổ bánh mì mới ra lò, và đoạn phim rủ đốt áo.', 'A skirt on fire at a party, a fresh loaf and a clip that dares you to burn a shirt.'),
        questions: [
          mc('c12fp-a1', 'real-world',
            q('Tiệc sinh nhật, váy em họ quệt vào nến và bén lửa. Em hoảng hốt bỏ chạy. Con làm gì?', 'At a birthday party your little cousin’s skirt brushes a candle and catches fire. In panic she starts to run. What do you do?'),
            [
              [q('Hô “Dừng lại, nằm xuống, lăn!”, bảo em che mặt, la lớn gọi người lớn', 'Shout “Stop, drop and roll!”, tell her to cover her face, and yell for an adult'), q('Chạy là quạt thêm gió cho lửa; lăn thì ép lửa hết không khí.', 'Running fans the flames; rolling starves them of air.'), true],
              [q('Chạy theo quạt cho em mát', 'Run after her with a fan'), q('Gió làm lửa mạnh lên hay yếu đi?', 'Does wind feed or starve a fire?')],
              [q('Kéo váy qua đầu em thật nhanh', 'Pull the skirt off over her head'), q('Lửa đi ngang mặt thì sao?', 'What if fire passes her face?')],
              [q('Lấy điện thoại quay lại từ đầu tới cuối rồi hỏi mọi người coi nên đặt tên phim là gì', 'Film it all from start to finish, then ask everyone to vote on a title for the movie'), q('Lúc đó em cần cái gì trước?', 'What does she need first?')]
            ],
            q('Lửa tắt rồi: xả nước mát chảy nhẹ lên chỗ phỏng 20 phút, đừng gỡ vải dính vào da, gọi 115.', 'Flames out: run cool water gently over the burn for 20 minutes, leave stuck cloth alone, call 115.'),
            { svg: figA1, alt: q('Em bé đứng gần cây nến.', 'A child near a candle.') }),
          mc('c12fp-a2', 'connect',
            q('Ổ bánh mì ra lò: vỏ ngoài nâu sậm, cứng giòn, còn ruột vẫn trắng và mềm ẩm. Giống điều gì trong bài?', 'A loaf comes out of the oven: the crust is dark and hard, yet the inside is white, soft and moist. What in the lesson is this like?'),
            [
              [q('Nhựa chảy nhỏ giọt', 'Plastic dripping'), q('Ổ bánh có nhỏ giọt không?', 'Does the loaf drip?')],
              [q('Lửa lan qua chỗ kế bên', 'Fire spreading sideways'), q('Ở đây có ngọn lửa đang lan không?', 'Is a flame spreading here?')],
              [q('Giặt nhiều thì chất tẩm trôi mất', 'Treatment lost in the wash'), q('Có ai giặt bánh mì không?', 'Does anyone wash bread?')],
              [q('Mặt ngoài cháy sém thành tấm khiên, giữ cho phía trong đỡ nóng', 'The outside scorches into a shield that spares what lies within'), q('Lớp đã hoá than dẫn nhiệt kém nên che được phần sau nó.', 'A charred layer conducts heat poorly, so it guards what is behind.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vỏ bánh hình thành trong nửa tiếng, còn sợi áo phải phản ứng trong vài giây.', 'The picture breaks at one point: a crust takes half an hour, while the fibres must react within seconds.'),
            { svg: figA2, alt: q('Ổ bánh mì vỏ sậm.', 'A loaf with a dark crust.') }),
          {
            id: 'c12fp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn gửi con đoạn phim “đốt góc áo để thử vải thật hay giả” rồi rủ cả nhóm làm theo ở nhà. Con nói gì?', 'A friend sends a clip, “Burn a corner of your shirt to test the cloth,” and wants the whole group to try it at home. What do you say?'),
            figure: { svg: figA3, alt: q('Điện thoại đang chiếu ngọn lửa.', 'A phone showing a flame.') },
            points: [
              q('Vải bén rất nhanh; loại nhựa chảy ra còn dính vào tay.', 'Cloth catches in a flash, and the plastic kind drips and sticks to hands.'),
              q('Muốn biết vải gì thì đọc nhãn may bên trong áo.', 'To know the cloth, read the label sewn inside.'),
              q('Khuyên bạn đừng làm và đừng chuyển đoạn phim đi tiếp.', 'Ask your friend not to try it and not to pass the clip on.')
            ],
            model: q('Con nói: “Khoan, đừng thử nha! Vải polyester chảy ra nóng như keo, dính tay là phỏng nặng. Mà vải bông thì cháy cái vèo, dập không kịp. Muốn biết áo gì thì lật cái nhãn bên hông ra đọc, năm giây là xong. Bạn đừng gửi đoạn đó cho mấy em nhỏ nữa, tụi nó bắt chước á.”', 'I say, “Wait, do not try it! Melting polyester is like hot glue, and it burns badly if it sticks. Cotton goes up so fast you cannot put it out. To know the cloth, just read the label in the side seam; it takes five seconds. And please do not send that clip to little ones. They will copy it.”'),
            explain: q('Phòng thí nghiệm thử cháy trong tủ kín, có kính che và người trực.', 'Laboratories test burning in closed cabinets with shields and trained staff.')
          }
        ],
        mission: q('Cả nhà tập “dừng, nằm, lăn” trên nệm: hai tay che mặt, lăn qua lăn lại. Rồi cùng vẽ hai lối thoát từ phòng ngủ ra ngoài.', 'Practise “stop, drop and roll” on a mattress: hands over your face, roll back and forth. Then draw two ways out from your bedroom together.')
      },
      review: {
        cards: [
          { id: 'c12fp-r1', front: q('Cái gì của vải thật sự bùng cháy?', 'What part of cloth really flares?'), back: q('Khí sinh ra khi mạch polymer gãy.', 'Gas made when polymer chains break.') },
          { id: 'c12fp-r2', front: q('Polyester nguy hiểm ở chỗ nào?', 'Why is polyester risky near fire?'), back: q('Nó chảy ra và dính vào da.', 'It melts and sticks to skin.') },
          { id: 'c12fp-r3', front: q('Nomex làm gì khi gặp lửa?', 'What does Nomex do in a flame?'), back: q('Phồng lên, hoá than, che nhiệt.', 'It swells, chars and holds back heat.') },
          { id: 'c12fp-r4', front: q('Phosphorus giúp vải bông thế nào?', 'How does phosphorus help cotton?'), back: q('Rút nước khỏi cellulose để tạo than thay vì khí.', 'It pulls water from cellulose, giving char instead of gas.') },
          { id: 'c12fp-r5', front: q('Áo đang mặc bén lửa thì làm gì?', 'What if your clothes catch fire?'), back: q('Dừng lại, nằm xuống, lăn; rồi xả nước mát 20 phút.', 'Stop, drop, roll; then cool water for 20 minutes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
