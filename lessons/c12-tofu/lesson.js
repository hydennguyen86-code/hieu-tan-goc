/* Lesson: c12-tofu — Đậu hũ: protein đậu nành biến tính, ion canxi và magie bắc cầu, GDL, lưới giữ nước (Hoá 12, protein, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-tofu/curd-lab'].model, D = M.draw;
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
  function pot(fill) { return '<path d="M64,44 H144 L138,102 H70 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/>' + path('M54,48 H64 M144,48 H154', INK, 5); }
  function coil(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 14) + ',' + (y - 16) + ' ' + (x + 18) + ',' + y + ' Q' + (x + 14) + ',' + (y + 14) + ' ' + (x + 6) + ',' + (y + 4), c, 4); }
  function wave(y, c) { return path('M60,' + y + ' Q74,' + (y - 14) + ' 88,' + y + ' Q102,' + (y + 14) + ' 116,' + y + ' Q130,' + (y - 14) + ' 146,' + y, c, 5); }
  var figHook = q2(pot(WH) + path('M112,14 L126,34', DG, 5) + ball(108, 14, 7, WH));

  /* learning part 1 */
  var figMilk = mid(ball(68, 44, 9, YL) + ball(84, 60, 9, YL) + ball(66, 72, 9, YL) + path('M98,58 H112 M106,51 L113,58 L106,65', INK, 4) + rect(122, 34, 32, 56, WH, 4));
  var figMix = mid(rect(58, 22, 92, 82, SB, 4) + coil(68, 46, BL) + coil(112, 58, BL) + coil(74, 86, BL) + ball(104, 36, 6, YL) + ball(136, 86, 6, YL));
  var figRepel = mid(ball(80, 62, 17, SB) + ball(128, 62, 17, SB) + path('M73,62 H87 M121,62 H135', RD, 4) + path('M58,40 L50,34 M150,40 L158,34', INK, 4));

  /* learning part 2 */
  var figUnfold = mid(coil(64, 44, BL) + path('M104,38 V60 M97,53 L104,61 L111,53', RD, 4) + wave(86, BL));
  var figBridge = mid(wave(36, BL) + wave(90, BL) + ball(74, 60, 9, OR) + ball(130, 60, 9, OR));
  var figNet = mid(path('M58,34 H150 M58,62 H150 M58,90 H150 M74,22 V102 M104,22 V102 M134,22 V102', BL, 4) + ball(89, 48, 7, SB) + ball(119, 48, 7, SB) + ball(89, 76, 7, SB) + ball(119, 76, 7, SB));

  /* learning part 3 */
  var figSlow = mid(rect(56, 36, 42, 54, WH, 3) + rect(112, 36, 42, 54, WH, 3) + ball(122, 48, 4, GY) + ball(142, 58, 5, GY) + ball(126, 74, 5, GY) + ball(144, 80, 4, GY));
  var figBox = mid(rect(60, 44, 88, 50, WH, 6) + rect(60, 34, 88, 14, GN, 3));

  /* questions */
  var figC1 = q2('<path d="M80,40 H128 L122,104 H86 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + '<ellipse cx="104" cy="20" rx="17" ry="11" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figC2 = q2(rect(68, 66, 72, 34, WH, 3) + rect(84, 30, 40, 32, DG, 6));
  var figP1 = q2(rect(66, 44, 76, 46, WH, 3) + path('M80,16 V34 M104,12 V34 M128,16 V34', BL, 4));
  var figP2 = q2(pot(SB) + ball(88, 66, 6, YL) + ball(120, 80, 6, YL));
  var figP3 = q2(rect(62, 44, 84, 50, WH, 6) + rect(62, 32, 84, 15, GN, 3));
  var figP4 = q2(ball(76, 44, 9, YL) + ball(94, 38, 9, YL) + ball(84, 60, 9, YL) + rect(110, 58, 38, 34, WH, 3));
  var figP5 = ABC;
  var figP6 = q2(rect(60, 86, 88, 12, GY, 3) + '<path d="M76,84 Q104,40 132,84 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>');
  var figA1 = q2(pot(GY) + ball(80, 34, 10, WH) + ball(102, 28, 12, WH) + ball(126, 34, 10, WH));
  var figA2 = q2([68, 104, 140].map(function (x) { return ball(x, 32, 8, SK) + ball(x, 88, 8, SK); }).join('') + path('M78,32 H94 M114,32 H130 M78,88 H94 M114,88 H130 M68,42 V78 M140,42 V78', INK, 4) + ball(104, 60, 10, RD));
  var figA3 = q2(rect(60, 48, 40, 40, WH, 3) + rect(114, 24, 34, 74, GY, 1) + path('M114,48 H148 M114,72 H148 M131,24 V48 M131,72 V98', INK, 3));
  var figSummary = figNet;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-tofu',
    version: 1,
    minutes: 45,
    summary: q('Đun nóng làm protein đậu nành duỗi ra. Ion canxi, magie hoặc axit giúp các mạch nối thành lưới và giữ nước. Đó là đậu hũ.', 'Heat uncurls soy proteins. Calcium or magnesium ions, or acid, help the chains join into a net that holds water. That is tofu.'),
    terms: [q('đông tụ', 'coagulation'), q('biến tính', 'denaturation'), q('điện tích', 'electric charge'), q('ion canxi', 'calcium ion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vũ Trụ Bỏ Túi', verified: '2026-12-27', title: q('Sữa đậu nành biến thành đậu phụ bằng cách nào?', 'How does soy milk become tofu? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=i1vYdLhncmw' },
      { kind: 'video', lang: 'en', source: 'Mind Pop Central', verified: '2026-12-27', title: q('Đậu hũ được làm thế nào (tiếng Anh)', 'How is tofu made?'), url: 'https://www.youtube.com/watch?v=qj2SwUkr8Qc' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm, bà Tư nấu nồi sữa đậu lỏng như nước. Bà hoà một muỗng bột trắng, rót vào, khuấy hai vòng rồi đậy nắp. Lan đếm tới ba trăm. Mở nắp ra, muỗng cắm vào đứng luôn, lắc nồi thì cả khối rung rinh.', 'Early one morning Mrs Tu cooks a pot of soy milk as thin as water. She dissolves a spoonful of white powder, pours it in, stirs twice and puts the lid on. Lan counts to three hundred. When the lid comes off, a spoon stands up in it and the whole pot wobbles.'),
        prompt: q('Muỗng bột đã làm gì?', 'What did the powder do?'),
        figure: { svg: figHook, alt: q('Nồi sữa đậu và muỗng bột trắng.', 'A pot of soy milk and a spoon of white powder.') },
        options: [
          { text: q('Nó hút hết nước trong nồi', 'It soaked up all the water') },
          { text: q('Nó làm nồi lạnh đến đông cứng', 'It chilled the pot solid') },
          { text: q('Nó nối các hạt nhỏ lại với nhau', 'It joined tiny particles together') }
        ],
        answer: 2,
        reveal: q('Nó nối các hạt nhỏ lại với nhau. Trong sữa đậu có rất nhiều protein đang trôi riêng lẻ. Bột trắng nhả ra ion canxi, giúp chúng nối thành một cái lưới. Nước vẫn còn đó, chỉ là bị nhốt trong lưới.', 'It joined tiny particles together. Soy milk is full of proteins drifting on their own. The powder releases calcium ions, which help them link into a net. The water is still there, but trapped inside.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-tofu/curd-lab',
        tasks: [
          { id: 'c12tf-t1', auto: true, text: q('Mở Nồi đậu đông. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The setting pot. Get 4 cases right on the first guess.') },
          { id: 'c12tf-t2', auto: true, text: q('Mở Ăn cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Eating safely. Get 4 cases right on the first guess.') },
          { id: 'c12tf-t3', auto: false, text: q('Ra chợ hay siêu thị, đếm xem có mấy loại đậu hũ. Đọc nhãn: loại nào có nhiều đạm nhất? Rồi đánh dấu.', 'At a market or shop, count the kinds of tofu. Read the labels: which has the most protein? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sữa đậu có gì?', 'What is in soy milk?'), items: [
              { svg: figMilk, alt: q('Hạt đậu biến thành ly sữa.', 'Beans becoming a glass of milk.'), text: q('Người ta **ngâm** hạt đậu, **xay với nước** rồi **lọc bỏ bã**. Phần lỏng là **sữa đậu**.', 'People **soak** the beans, **grind them with water** and **strain** them. The liquid is **soy milk**.') },
              { svg: figMix, alt: q('Mạch protein cuộn và giọt dầu trong nước.', 'Curled proteins and oil drops in water.'), text: q('Trong đó có **protein cuộn tròn** và **giọt dầu** nhỏ xíu, trôi lơ lửng trong nước.', 'It holds **curled-up proteins** and tiny **oil drops**, drifting in water.') },
              { svg: figRepel, alt: q('Hai hạt mang dấu trừ tách xa nhau.', 'Two particles with minus signs moving apart.'), text: q('Các hạt protein đều mang **điện tích âm** nên **đẩy nhau**. Vì vậy sữa cứ lỏng.', 'The protein particles all carry **negative charge**, so they **repel**. That keeps the milk runny.') }
          ] },
          { type: 'check', question: mc('c12tf-c1', 'predict',
            q('Lan vắt nửa quả chanh vào ly sữa đậu nóng, khuấy một vòng rồi để yên. Lan sẽ thấy gì?', 'Lan squeezes half a lemon into a glass of hot soy milk, stirs once and leaves it. What will Lan see?'),
            [
              [q('Sữa trong veo', 'It turns clear'), q('Các hạt nhỏ xíu trong sữa biến đi đâu được?', 'Where could the tiny particles go?')],
              [q('Lợn cợn từng cụm', 'Lumps appear'), q('Axit làm mất điện tích âm nên chúng hết đẩy nhau.', 'Acid cancels the negative charge, so they stop pushing apart.'), true],
              [q('Không có gì', 'Nothing at all'), q('Chanh có chất gì mà nước lã không có?', 'What does lemon have that water lacks?')],
              [q('Ly sữa nhăn mặt vì chua quá, đòi thêm đường rồi mới chịu nằm yên cho người ta uống', 'The milk pulls a sour face and demands sugar before it agrees to lie still and be drunk'), q('Ly sữa có cái mặt nào không?', 'Does a glass of milk have a face?')]
            ],
            q('Pha cà phê chua với sữa đậu đôi khi cũng bị lợn cợn vì lẽ này.', 'Sour coffee sometimes curdles soy milk for the same reason.'),
            { svg: figC1, alt: q('Ly sữa đậu và nửa quả chanh.', 'A glass of soy milk and half a lemon.') }) },
          { type: 'chain', title: q('Đan thành lưới', 'Weaving a net'), items: [
              { svg: figUnfold, alt: q('Mạch cuộn duỗi thành mạch dài.', 'A curled chain opening into a long one.'), text: q('**Đun nóng** làm protein **duỗi ra**, lộ những chỗ **dễ dính** vốn giấu bên trong.', '**Heating** makes proteins **uncurl**, baring **sticky parts** that were hidden inside.') },
              { svg: figBridge, alt: q('Hai mạch dài, hai hạt cam ở giữa.', 'Two long chains with two orange dots between.'), text: q('Ion **canxi** hoặc **magie** mang điện dương, đứng giữa **bắc cầu** cho hai mạch âm.', '**Calcium** or **magnesium** ions are positive. They stand between two negative chains and **bridge** them.') },
              { svg: figNet, alt: q('Lưới ô vuông có giọt nước trong ô.', 'A square net with water drops in its cells.'), text: q('Cầu nối khắp nơi thì thành **một cái lưới** lớn. Hiện tượng này gọi là **đông tụ**.', 'With bridges all over, it becomes one big **net**. This is called **coagulation**.') }
          ] },
          { type: 'check', question: mc('c12tf-c2', 'explain',
            q('Cùng một nồi, mẻ bị đè bằng cục đá nặng ra miếng đậu chắc hơn mẻ để yên. Vì sao?', 'From the same pot, the batch pressed under a heavy stone comes out firmer than the one left alone. Why?'),
            [
              [q('Đá truyền độ cứng qua', 'Stone passes on hardness'), q('Cục đá có chui vào miếng đậu không?', 'Does the stone get into the tofu?')],
              [q('Đè thì sinh thêm protein', 'Pressing makes protein'), q('Protein mới lấy từ đâu ra?', 'Where would new protein come from?')],
              [q('Nước bị ép ra, lưới khít lại', 'Water leaves, the net tightens'), q('Cũng chừng đó protein mà nằm trong khối nhỏ hơn.', 'The same protein now sits in a smaller block.'), true],
              [q('Miếng đậu bị đè nên ngày nào cũng tập tạ, lâu dần nổi cơ bắp cuồn cuộn khắp sáu mặt', 'The squashed tofu lifts weights daily until bulging muscles appear on all six of its sides'), q('Miếng đậu có đi tập tạ không?', 'Does tofu go to the gym?')]
            ],
            q('Đậu hũ non thì ngược lại: không ép, giữ gần hết nước.', 'Silken tofu is the opposite: no pressing, so it keeps nearly all its water.'),
            { svg: figC2, alt: q('Cục đá đè lên miếng đậu.', 'A stone on a block of tofu.') }) },
          { type: 'chain', title: q('Chọn chất làm đông', 'Choosing the agent'), items: [
              { svg: figSlow, alt: q('Một miếng mịn và một miếng có lỗ.', 'One smooth block and one with holes.'), text: q('**Canxi sunfat** tan ít, nhả ion **từ từ** nên khối **mịn**. **Magie clorua** tan nhanh, dễ **rỗ** hơn.', '**Calcium sulfate** dissolves little and releases ions **slowly**: a **smooth** block. **Magnesium chloride** dissolves fast and gives **more holes**.') },
              { svg: figBox, alt: q('Hộp đậu hũ có nắp xanh.', 'A tofu box with a green lid.'), text: q('**GDL** gặp nước thì dần thành **axit**. Axit làm **mất điện tích âm**, các mạch hết đẩy nhau.', '**GDL** in water slowly turns into an **acid**. The acid **cancels the negative charge**, so chains stop repelling.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Lưới thật còn có những chỗ kị nước dính nhau và cầu nối lưu huỳnh.', 'The real net is also held by water-shy patches and sulfur bridges.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: các hạt đang đẩy hay hút nhau, và cái gì làm chúng đổi ý?', 'Ask: are the particles repelling or attracting, and what changes that?') },
        keyPoints: [
          { svg: figUnfold, alt: q('Nóng lên thì protein duỗi ra.', 'Heat uncurls proteins.'), text: q('Chỗ dễ dính lộ ra ngoài.', 'Sticky parts are bared.') },
          { svg: figBridge, alt: q('Ion dương bắc cầu hai mạch âm.', 'Positive ions bridge negative chains.'), text: q('Axit thì làm mất điện tích.', 'Acid removes the charge instead.') },
          { svg: figNet, alt: q('Lưới giữ nước thành khối mềm.', 'A net holds water as a soft block.'), text: q('Ép nhẹ thì ra đậu hũ.', 'Press it lightly for tofu.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết nhiệt và axit làm protein biến tính. Ở đây biến tính là bước đầu, sau đó các mạch mới nối thành lưới.', 'You know heat and acid denature proteins. Here that is just the first step. Then the chains join into a net.') }
        ]
      },
      practice: {
        questions: [
          mc('c12tf-p1', 'find-error',
            q('Bạn nói: “Đậu hũ đông lại vì nó nguội đi, y như rau câu.” Nhầm ở đâu?', 'A friend says, “Tofu sets because it cools down, just like jelly.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thả đậu hũ vào nồi canh sôi thì nó có chảy ra không?', 'Does tofu melt in boiling soup?')],
              [q('Phải nói là nó đông đá', 'It should say it freezes'), q('Đậu hũ mới làm nóng hay lạnh?', 'Is fresh tofu hot or cold?')],
              [q('Phải nói là nó khô đi', 'It should say it dries out'), q('Bẻ miếng đậu ra có ướt không?', 'Is it wet inside when you break it?')],
              [q('Nó đông ngay lúc còn nóng do các mạch nối vào nhau, nên nấu lại cũng không chảy', 'It sets while hot as chains link together, so cooking it again does not melt it'), q('Rau câu thì nóng lên là lỏng lại.', 'Jelly turns liquid again when heated.'), true]
            ],
            q('Trứng luộc cũng vậy: đun nữa thì càng chắc, không lỏng lại.', 'A boiled egg is the same: more heat firms it and never melts it.'),
            { svg: figP1, alt: q('Miếng đậu hũ và mấy vệt lạnh.', 'A block of tofu and streaks of cold.') }),
          mc('c12tf-p2', 'what-if',
            q('Giả sử ta lọc bỏ hết protein, sữa đậu chỉ còn nước, đường và dầu. Cho chất làm đông vào thì sao?', 'Suppose we remove all the protein, leaving water, sugar and oil. What happens when the setting agent goes in?'),
            [
              [q('Đông nhanh hơn', 'It sets faster'), q('Lấy gì đan thành lưới bây giờ?', 'What would the net be made of?')],
              [q('Đông thành đường phèn', 'Rock sugar forms'), q('Đường đang tan, có nhiều nước không?', 'The sugar is dissolved; is there much water?')],
              [q('Vẫn lỏng', 'It stays runny'), q('Ion không có mạch nào để bắc cầu.', 'The ions have no chains to bridge.'), true],
              [q('Dầu với nước giận nhau chia đôi cái nồi, mỗi bên treo một tấm bảng “cấm qua lại” tới tận chiều', 'Oil and water quarrel, split the pot in half and hang up “no crossing” signs until the evening'), q('Dầu có biết treo bảng không?', 'Can oil hang up a sign?')]
            ],
            q('Vì vậy sữa hạnh nhân ít đạm rất khó làm thành khối như đậu hũ.', 'That is why almond milk, with little protein, hardly forms a firm block.'),
            { svg: figP2, alt: q('Nồi nước có vài giọt dầu.', 'A pot of water with drops of oil.') }),
          mc('c12tf-p3', 'explain',
            q('Đậu hũ non trong hộp: người ta rót sữa đậu nguội đã trộn GDL vào hộp, dán kín rồi mới hâm nóng. Vì sao làm vậy?', 'For boxed silken tofu, cool soy milk mixed with GDL is poured in, sealed, and then warmed. Why this way?'),
            [
              [q('Cho GDL bay hơi', 'So the GDL evaporates'), q('Hộp dán kín rồi thì bay đi đâu?', 'Where could it go in a sealed box?')],
              [q('Lúc nguội nó phản ứng chậm nên kịp rót; ấm lên thì cả hộp đông cùng lúc', 'Cool, it reacts slowly, leaving time to pour; warmed, the whole box sets together'), q('Nhờ vậy mặt đậu mịn, không rỗ.', 'That gives a smooth block without holes.'), true],
              [q('Cho hộp đẹp hơn', 'To make the box pretty'), q('Hâm nóng có làm hộp đẹp lên không?', 'Does warming improve the box?')],
              [q('Để đậu khỏi có vị', 'To remove the taste'), q('Hộp kín thì mùi vị đi đâu?', 'Where does taste go in a sealed box?')]
            ],
            q('Hâm nóng trong hộp kín còn diệt bớt vi khuẩn.', 'Heating in a sealed box also kills many germs.'),
            { svg: figP3, alt: q('Một hộp đậu hũ non.', 'A box of silken tofu.') }),
          {
            id: 'c12tf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 2 kg đậu nành chứa 36% protein. Khi làm, 75% lượng protein đó vào được đậu hũ. Đậu hũ thành phẩm có 12% protein. Được bao nhiêu kilôgam đậu hũ?', 'You have 2 kg of soybeans with 36% protein. Of that protein, 75% ends up in the tofu. The finished tofu is 12% protein. How many kilograms of tofu do you get?'),
            figure: { svg: figP4, alt: q('Hạt đậu và miếng đậu hũ.', 'Beans and a block of tofu.') },
            answer: 4.5, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 6, feedback: q('Có phải toàn bộ protein đều vào được không?', 'Does all the protein get in?') },
              { value: 0.54, feedback: q('Đó mới là khối lượng protein. Cả miếng đậu còn gì nữa?', 'That is just the protein. What else is in the block?') }
            ],
            wrongFeedback: q('Có bao nhiêu kilôgam protein vào được đậu hũ?', 'How many kilograms of protein reach the tofu?'),
            hint: q('Tìm khối lượng protein, rồi chia cho phần trăm protein của đậu hũ.', 'Find the protein mass, then divide by the tofu’s protein percentage.'),
            explain: q('Đậu hũ nặng hơn cả hạt đậu ban đầu, vì phần lớn là nước.', 'The tofu outweighs the beans, since most of it is water.')
          },
          {
            id: 'c12tf-p5', type: 'order', kind: 'predict',
            prompt: q('Nhìn bằng mắt của phân tử: sữa đậu thành khối thế nào? Xếp thứ tự.', 'Seen by the molecules, how does soy milk become a block? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Protein còn cuộn tròn, đẩy nhau', 'Proteins are curled up and repel') },
              { text: q('Nhiệt làm chúng duỗi ra', 'Heat makes them uncurl') },
              { text: q('Ion canxi bắc cầu giữa các mạch', 'Calcium ions bridge the chains') },
              { text: q('Lưới lan khắp nồi, giữ nước lại', 'A net fills the pot and holds water') }
            ],
            wrongFeedback: q('Muốn bắc cầu thì mạch phải thế nào trước?', 'What must the chains be like before bridging?'),
            hint: q('Cuộn, duỗi, bắc cầu, thành lưới.', 'Curled, uncurled, bridged, netted.'),
            explain: q('Bỏ bước đun thì mạch còn cuộn, lưới rất yếu.', 'Skip the heating and the chains stay curled, so the net is weak.')
          },
          mc('c12tf-p6', 'compute',
            q('Mỗi lít sữa đậu cần 0,02 mol ion Ca²⁺. Dùng thạch cao thực phẩm CaSO₄·2H₂O, M = 172 g/mol. Nồi 10 lít cần bao nhiêu gam?', 'Each litre of soy milk needs 0.02 mol of Ca²⁺ ions. Using food-grade gypsum CaSO₄·2H₂O, M = 172 g/mol, how many grams does a 10-litre pot need?'),
            [
              [q('34,4 g', '34.4 g'), q('Tìm số mol cho cả nồi rồi nhân với M.', 'Find the moles for the whole pot, then multiply by M.'), true],
              [q('3,44 g', '3.44 g'), q('Đó là cho mấy lít?', 'How many litres is that for?')],
              [q('27,2 g', '27.2 g'), q('Con đã tính hai phân tử nước đi kèm chưa?', 'Did you count the two water molecules?')],
              [q('344 g', '344 g'), q('Kiểm lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Chỉ vài muỗng cho cả nồi lớn. Cho dư thì đậu bị chai và chát.', 'Just a few spoonfuls for a big pot. Too much makes the tofu tough and bitter.'),
            { svg: figP6, alt: q('Một nhúm bột trắng trên đĩa cân.', 'White powder on a scale.') })
        ]
      },
      apply: {
        intro: q('Nồi sữa trào bọt, trò nắm tay giờ ra chơi, và cái nhãn làm bạn hoảng.', 'A foaming pot, a hand-holding game and a label that scares a friend.'),
        questions: [
          mc('c12tf-a1', 'real-world',
            q('Lan nấu sữa đậu với chị. Bọt vừa dâng lên miệng nồi, em trai reo: “Sôi rồi, cho em uống!” Lan nên làm gì?', 'Lan is making soy milk with a grown-up sister. Foam climbs to the rim and their brother shouts, “It is boiling, give me some!” What should Lan do?'),
            [
              [q('Bảo em chờ, nhờ chị vặn nhỏ lửa rồi đun sôi thêm cho chín kỹ', 'Ask him to wait while the sister lowers the heat and boils it on until well cooked'), q('Bọt dâng sớm lắm, lúc đó bên dưới có khi chưa sôi.', 'Foam rises early, when the liquid below may not be boiling yet.'), true],
              [q('Rót cho em ngay', 'Pour him some now'), q('Bọt lên thì chắc chắn đã chín chưa?', 'Does foam prove that it is cooked?')],
              [q('Hớt bọt rồi rót', 'Skim it and pour'), q('Hớt bọt có làm phần dưới chín không?', 'Does skimming cook what is below?')],
              [q('Phong em làm giám khảo, phát cho cái mũ đầu bếp cao một mét và mời nếm thử từng cái bong bóng', 'Appoint him judge, hand him a one-metre chef’s hat and invite him to taste each bubble in turn'), q('Nếm bong bóng thì có biết sữa chín không?', 'Would tasting bubbles tell you?')]
            ],
            q('Sữa đậu sống có chất gây buồn nôn, ói, đau bụng. Lỡ uống mà ói nhiều, lừ đừ thì đi khám ngay. Coi chừng phỏng khi bọt trào.', 'Raw soy milk has substances that cause nausea, vomiting and cramps. If someone drinks it and vomits a lot or gets drowsy, see a doctor at once. Beware of burns when foam spills over.'),
            { svg: figA1, alt: q('Nồi sữa đậu đầy bọt.', 'A pot of soy milk full of foam.') }),
          mc('c12tf-a2', 'connect',
            q('Giờ ra chơi, cả lớp nắm tay nhau thành nhiều ô vuông. Mấy quả bóng nằm trong ô không lăn ra được. Giống điều gì trong bài?', 'At break the class join hands to form many squares. The balls inside cannot roll out. What in the lesson is this like?'),
            [
              [q('Xay hạt đậu', 'Grinding beans'), q('Ở đây có gì bị nghiền nhỏ không?', 'Is anything being crushed here?')],
              [q('Hai hạt đẩy nhau', 'Particles repelling'), q('Các bạn đang đẩy hay đang nắm?', 'Are they pushing or holding?')],
              [q('GDL thành axit', 'GDL becoming acid'), q('Có chất nào mới sinh ra không?', 'Is a new substance made?')],
              [q('Từng mạch riêng lẻ liên kết lại, nhốt nước ở những khoảng trống', 'Separate strands become linked and trap water in the gaps between them'), q('Mỗi bạn là một mạch, quả bóng là nước.', 'Each child is a strand and the balls are water.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lưới thật có ba chiều, lại còn nhiều kiểu liên kết khác nhau.', 'The picture breaks at one point: the real net is three-dimensional and uses several kinds of bond.'),
            { svg: figA2, alt: q('Các bạn nắm tay quanh một quả bóng.', 'Children holding hands around a ball.') }),
          {
            id: 'c12tf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn đọc nhãn đậu hũ thấy “canxi sunfat” rồi la lên: “Là thạch cao trét tường, ăn vô chết!” Con nói gì?', 'Your friend reads “calcium sulfate” on a tofu label and cries, “That is wall plaster. We will die!” What do you say?'),
            figure: { svg: figA3, alt: q('Miếng đậu hũ và bức tường gạch.', 'Tofu and a brick wall.') },
            points: [
              q('Loại dùng cho thực phẩm được làm sạch, kiểm tra riêng.', 'The food kind is purified and checked separately.'),
              q('Cả nồi chỉ cần một ít, lại thêm canxi cho mình.', 'A whole pot needs just a little, and it adds calcium.'),
              q('Đừng bao giờ lấy bột xây dựng ra nấu ăn.', 'Never cook with building plaster.')
            ],
            model: q('Con nói: “Cùng tên hoá học, mà khác loại nha. Đồ cho vô thức ăn người ta lọc sạch, kiểm tra đàng hoàng. Có chút xíu à, còn thêm canxi nữa. Nhưng mày đừng có xúc bột trét tường vô nồi, cái đó lẫn đủ thứ, không ăn được đâu.”', 'I say, “Same chemical name, different grade. What goes into food is cleaned and tested. It is just a pinch, and it even adds calcium. But do not go scooping wall plaster into a pot. That has all sorts mixed in and is not for eating.”'),
            explain: q('Tên hoá học nghe lạ chưa nói lên độc hay không. Phải xem loại nào, bao nhiêu.', 'A strange chemical name does not tell you if it is toxic. Ask which grade and how much.')
          }
        ],
        mission: q('Hâm ấm nửa ly sữa đậu hộp với người lớn, nhỏ từng giọt nước chanh, khuấy nhẹ. Tới giọt thứ mấy thì thấy lợn cợn?', 'With an adult, warm half a glass of boxed soy milk. Add lemon juice drop by drop, stirring gently. At which drop do lumps appear?')
      },
      review: {
        cards: [
          { id: 'c12tf-r1', front: q('Vì sao sữa đậu để yên vẫn lỏng?', 'Why does soy milk stay runny?'), back: q('Protein mang điện âm nên đẩy nhau.', 'Its proteins are negative and repel.') },
          { id: 'c12tf-r2', front: q('Đun nóng để làm gì?', 'What does heating do?'), back: q('Làm protein duỗi ra, lộ chỗ dễ dính.', 'It uncurls proteins and bares sticky parts.') },
          { id: 'c12tf-r3', front: q('Ion canxi làm gì?', 'What do calcium ions do?'), back: q('Bắc cầu giữa các mạch protein.', 'They bridge protein chains.') },
          { id: 'c12tf-r4', front: q('Đông tụ là gì?', 'What is coagulation?'), back: q('Các hạt nhỏ nối lại thành khối lớn.', 'Tiny particles joining into a large mass.') },
          { id: 'c12tf-r5', front: q('Thấy bọt dâng thì sữa đậu chín chưa?', 'Does rising foam mean soy milk is cooked?'), back: q('Chưa chắc. Phải đun sôi thêm cho kỹ.', 'Not for sure. Keep boiling until well cooked.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
