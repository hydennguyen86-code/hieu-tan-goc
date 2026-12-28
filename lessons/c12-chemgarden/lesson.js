/* Lesson: c12-chemgarden — Vườn hoá học: thuỷ tinh lỏng, màng silicat kim loại, thẩm thấu, màu ion chuyển tiếp (Hoá 12, kim loại chuyển tiếp, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-chemgarden/garden-lab'].model, D = M.draw;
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
  function jar(inner) { return rect(64, 18, 80, 88, SB, 4) + inner; }
  function stem(x, top, c) { return path('M' + x + ',102 V' + top, c, 8); }
  var figHook = q2(jar(stem(80, 58, BL) + stem(96, 40, GN) + stem(112, 50, OR) + stem(128, 66, BL)));

  /* learning part 1 */
  var figGlass = mid(rect(60, 24, 40, 78, WH, 4) + rect(62, 50, 36, 50, SB, 2, SB, 1) + ball(128, 62, 20, YL) + path('M118,62 H138', INK, 5));
  var figDrop = mid(jar(rect(96, 84, 18, 16, BL, 2) + path('M105,28 V58 M98,51 L105,59 L112,51', INK, 4)));
  var figSkin = mid(ball(104, 62, 38, WH) + ball(104, 62, 28, SB) + rect(92, 52, 24, 20, BL, 2));

  /* learning part 2 */
  var figIn = mid(ball(104, 62, 24, BL) + path('M56,62 H74 M67,55 L74,62 L67,69 M152,62 H134 M141,55 L134,62 L141,69', RD, 4) + path('M104,16 V30 M97,23 L104,31 L111,23 M104,108 V94 M97,101 L104,93 L111,101', RD, 4));
  var figTear = mid(ball(104, 72, 28, BL) + path('M92,46 L98,34 M116,46 L110,34', INK, 4) + path('M104,44 V20 M96,28 L104,19 L112,28', RD, 4));
  var figTube = mid(ball(104, 88, 15, BL) + rect(97, 20, 14, 58, BL, 6) + path('M104,72 V30', WH, 4));

  /* learning part 3 */
  var figUp = mid(jar(stem(88, 44, BL) + path('M122,96 V46 M114,55 L122,45 L130,55', INK, 4)));
  var figColour = mid(rect(60, 34, 18, 56, BL, 6) + rect(84, 34, 18, 56, OR, 6) + rect(108, 34, 18, 56, GN, 6) + rect(132, 34, 18, 56, '#a855f7', 6));

  /* questions */
  var figC1 = q2(jar(rect(92, 82, 22, 18, WH, 2)));
  var figC2 = q2(jar(stem(104, 66, BL) + [[76, 40], [92, 34], [118, 36], [132, 48], [78, 68], [130, 74], [74, 90], [134, 92]].map(function (p) { return ball(p[0], p[1], 3, WH); }).join('')));
  var figP1 = q2(stem(76, 40, BL) + stem(92, 56, BL) + path('M132,102 V56', GN, 6) + '<path d="M132,62 Q118,56 116,40 Q132,42 132,62 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M132,62 Q146,56 150,40 Q134,42 132,62 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP2 = q2(jar(rect(94, 26, 20, 16, BL, 2)));
  var figP3 = q2(jar(stem(92, 48, BL) + stem(116, 60, BL)) + ball(144, 24, 13, WH) + path('M144,24 V16 M144,24 H150', INK, 3));
  var figP4 = q2(rect(60, 86, 88, 12, GY, 3) + '<path d="M78,84 L92,62 H116 L130,84 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP5 = ABC;
  var figP6 = q2('<path d="M92,20 H116 V46 L142,102 H66 L92,46 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M82,72 H126 L138,99 H70 Z" fill="' + SB + '"/>');
  var figA1 = q2(rect(64, 46, 80, 60, SB, 4) + stem(84, 72, BL) + stem(124, 80, GN) + path('M104,12 V62', SK, 14));
  var figA2 = q2(path('M56,102 H152', INK, 5) + ball(82, 84, 17, DG) + ball(112, 76, 19, DG) + ball(138, 88, 12, OR));
  var figA3 = q2(rect(62, 42, 84, 58, '#ca8a04', 3) + path('M104,42 V100 M62,60 H146', INK, 3) + '<path d="M104,8 L122,36 H86 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figSummary = figTear;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-chemgarden',
    version: 1,
    minutes: 45,
    summary: q('Ion kim loại gặp silicat tạo màng không tan. Nước thấm vào làm màng căng rồi rách, dung dịch tràn ra lại tạo màng mới. Ống cứ thế dài thêm.', 'Metal ions and silicate make an insoluble skin. Water seeps in, the skin swells and tears, and what spills forms new skin. So tubes grow.'),
    terms: [q('thuỷ tinh lỏng', 'water glass'), q('kết tủa', 'precipitate'), q('thẩm thấu', 'osmosis'), q('kim loại chuyển tiếp', 'transition metal')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chemical Basic', verified: '2026-12-27', title: q('Natri silicat lỏng – thuỷ tinh lỏng', 'What is water glass? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PzBhZW65BHU' },
      { kind: 'video', lang: 'en', source: 'Apoptosis', verified: '2026-12-27', title: q('Trồng một khu vườn hoá học (tiếng Anh)', 'Growing a chemical garden'), url: 'https://www.youtube.com/watch?v=heGWs66uWis' }
    ],
    steps: {
      hook: {
        scenario: q('Cô Hoá thả mấy hạt muối nhỏ đủ màu vào một lọ chất lỏng trong veo. Chưa đầy một phút, từ mỗi hạt nhú lên một cái “chồi”. Xanh, cam, tím. Mấy cái chồi vươn cao dần như có ai kéo. Trong lọ không có đất, không có hạt giống.', 'The chemistry teacher drops tiny coloured grains into a jar of clear liquid. Within a minute a “shoot” pokes up from each one. Blue, orange, purple. They climb as if someone were pulling them. There is no soil in the jar, and there are no seeds.'),
        prompt: q('Cái gì đẩy “chồi” mọc lên?', 'What pushes the “shoots” up?'),
        figure: { svg: figHook, alt: q('Lọ nước có các ống màu mọc từ đáy.', 'A jar with coloured tubes rising from the bottom.') },
        options: [
          { text: q('Hạt giống giấu trong muối', 'Seeds hidden in the grains') },
          { text: q('Ánh đèn trong phòng kéo lên', 'The room lights pull them') },
          { text: q('Nước chui vào trong rồi phá ra', 'Water gets in, then bursts out') }
        ],
        answer: 2,
        reveal: q('Nước chui vào trong rồi phá ra. Quanh mỗi hạt có một lớp màng mỏng. Bên trong rất đậm đặc nên hút nước vào. Màng căng rồi rách, dung dịch phun ra, gặp chất lỏng bên ngoài thì lại thành màng.', 'Water gets in, then bursts out. Each grain is wrapped in a thin skin. The inside is very concentrated, so it draws water in. The skin swells and tears. Solution squirts out, meets the liquid outside and turns to skin again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-chemgarden/garden-lab',
        tasks: [
          { id: 'c12cg-t1', auto: true, text: q('Mở Khu vườn mọc ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How the garden grows. Get 4 cases right on the first guess.') },
          { id: 'c12cg-t2', auto: true, text: q('Mở An toàn phòng thí nghiệm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Lab safety. Get 4 cases right on the first guess.') },
          { id: 'c12cg-t3', auto: false, text: q('Nhỏ một giọt siro đậm vào ly nước thật yên. Giọt siro đi đâu? Rồi đánh dấu.', 'Drip a drop of thick syrup into a very still glass of water. Where does it go? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lớp màng đầu tiên', 'The first skin'), items: [
              { svg: figGlass, alt: q('Cốc chất lỏng và dấu trừ.', 'A glass of liquid and a minus sign.'), text: q('**Natri silicat** tan trong nước thành **thuỷ tinh lỏng**. Dung dịch này có **tính kiềm mạnh**.', '**Sodium silicate** dissolves in water to make **water glass**. It is **strongly alkaline**.') },
              { svg: figDrop, alt: q('Hạt muối xanh rơi xuống đáy lọ.', 'A blue grain sinking to the bottom of a jar.'), text: q('Thả vào một hạt **muối đồng, sắt hay coban**. Lớp ngoài tan, nhả ra **ion kim loại**.', 'Drop in a grain of **copper, iron or cobalt salt**. Its outside dissolves and frees **metal ions**.') },
              { svg: figSkin, alt: q('Hạt muối xanh nằm trong lớp màng tròn.', 'A blue grain inside a round skin.'), text: q('Ion kim loại gặp silicat thành **chất không tan**. Nó bọc quanh hạt như **một lớp màng**.', 'Metal ions and silicate form an **insoluble solid**. It wraps the grain like **a skin**.') }
          ] },
          { type: 'check', question: mc('c12cg-c1', 'predict',
            q('Thầy thả một hạt muối ăn vào lọ thuỷ tinh lỏng thay cho muối đồng. Natri silicat vốn tan trong nước. Điều gì xảy ra?', 'The teacher drops in a grain of table salt where a copper salt would go. Sodium silicate dissolves in water. What happens?'),
            [
              [q('Mọc ống màu trắng', 'White tubes grow'), q('Màng bọc cần một chất không tan. Ở đây có không?', 'A skin needs something insoluble. Is there any?')],
              [q('Chỉ tan ra', 'It just dissolves'), q('Ion natri không tạo kết tủa với silicat.', 'Sodium ions make no solid with silicate.'), true],
              [q('Hạt muối nổ', 'The grain explodes'), q('Muối ăn gặp nước có bao giờ nổ không?', 'Does table salt ever explode in water?')],
              [q('Hạt muối ngồi khóc nhớ biển, lọ càng lúc càng mặn, cả lớp phải vỗ về nó tới hết tiết', 'The grain cries for the sea, the jar gets saltier and the class must comfort it until the bell'), q('Hạt muối có biết khóc không?', 'Can salt cry?')]
            ],
            q('Muốn có vườn thì phải dùng muối của kim loại tạo silicat không tan.', 'For a garden you need a metal whose silicate does not dissolve.'),
            { svg: figC1, alt: q('Hạt muối trắng dưới đáy lọ.', 'A white grain at the bottom of a jar.') }) },
          { type: 'chain', title: q('Căng rồi rách', 'Swell and tear'), items: [
              { svg: figIn, alt: q('Bốn mũi tên đỏ chỉ vào quả cầu xanh.', 'Four red arrows pointing into a blue ball.'), text: q('Bên trong **đậm đặc** hơn bên ngoài. Nước **thấm qua màng** vào trong. Đó là **thẩm thấu**.', 'The inside is more **concentrated** than the outside. Water **seeps in through the skin**. That is **osmosis**.') },
              { svg: figTear, alt: q('Quả cầu nứt ở đỉnh, mũi tên đỏ đi lên.', 'A ball split at the top with a red arrow going up.'), text: q('Màng **căng dần** rồi **rách**. Dung dịch bên trong **phun ra** thành tia nhỏ.', 'The skin **swells** until it **tears**. The solution inside **squirts out** in a fine jet.') },
              { svg: figTube, alt: q('Một ống rỗng mọc từ quả cầu.', 'A hollow tube growing from a ball.'), text: q('Quanh tia nước đó lại sinh **màng mới**, thành **ống rỗng**. Cứ rách rồi bọc, ống dài thêm.', '**New skin** forms around that jet, making a **hollow tube**. Tear and wrap, and it gets longer.') }
          ] },
          { type: 'check', question: mc('c12cg-c2', 'explain',
            q('Vườn đang mọc. Thầy hoà thêm thật nhiều muối tan vào phần nước bên ngoài, cho nó đậm đặc hơn cả bên trong ống. Vườn ngừng mọc. Vì sao?', 'The garden is growing. The teacher dissolves so much salt in the outer liquid that it is more concentrated than the inside of the tubes. Growth stops. Why?'),
            [
              [q('Vườn no rồi', 'The garden is full'), q('Cái ống có dạ dày không?', 'Do tubes have stomachs?')],
              [q('Muối làm lọ tối đi', 'Salt darkens the jar'), q('Khu vườn này có cần ánh sáng không?', 'Does this garden need light?')],
              [q('Nước không vào nữa', 'Water stops going in'), q('Bên ngoài đậm hơn thì nước còn bị kéo ra.', 'With the outside stronger, water is even drawn out.'), true],
              [q('Mấy cái ống nếm thấy mặn quá, giận thầy, rủ nhau đình công cho tới khi được đổi thực đơn', 'The tubes find it far too salty, get cross with the teacher and go on strike for a better menu'), q('Ống có lưỡi để nếm không?', 'Do tubes have tongues?')]
            ],
            q('Rau ngâm nước muối bị héo cũng do nước đi ra như vậy.', 'Vegetables wilt in salty water because water leaves in the same way.'),
            { svg: figC2, alt: q('Một ống ngắn, nhiều chấm trắng xung quanh.', 'A short tube with many white dots around it.') }) },
          { type: 'chain', title: q('Hướng và màu', 'Direction and colour'), items: [
              { svg: figUp, alt: q('Ống xanh và mũi tên đi lên trong lọ.', 'A blue tube and an upward arrow in a jar.'), text: q('Tia dung dịch thường **nhẹ hơn** thuỷ tinh lỏng quanh nó, nên **nổi lên**. Vì vậy ống vươn thẳng đứng.', 'The jet is usually **lighter** than the water glass around it, so it **floats up**. That is why tubes rise.') },
              { svg: figColour, alt: q('Bốn ống xanh lam, cam, xanh lá, tím.', 'Four tubes: blue, orange, green and purple.'), text: q('Màu đến từ **ion kim loại chuyển tiếp**: đồng **xanh lam**, sắt(III) **nâu cam**, niken **xanh lá**.', 'Colour comes from **transition metal ions**: copper **blue**, iron(III) **orange-brown**, nickel **green**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Màng thật có silicat lẫn hiđroxit kim loại, và không ngăn ion hoàn toàn.', 'The real skin mixes silicate with metal hydroxide and does not block ions fully.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào không tan, nước đang đi về phía nào, và chỗ nào yếu nhất?', 'Ask: what is insoluble, which way is the water going, and where is the weak spot?') },
        keyPoints: [
          { svg: figSkin, alt: q('Ion kim loại và silicat tạo màng.', 'Metal ions and silicate make skin.'), text: q('Màng này không tan trong nước.', 'It does not dissolve in water.') },
          { svg: figIn, alt: q('Nước thấm vào làm màng căng.', 'Water seeps in and swells it.'), text: q('Bên trong đậm đặc hơn.', 'The inside is stronger.') },
          { svg: figTube, alt: q('Rách rồi bọc lại thành ống.', 'Tear and wrap: a tube.'), text: q('Nó không phải sinh vật.', 'It is not alive.') }
        ],
        links: [
          { lesson: 'c12-transition', note: q('Con đã biết ion kim loại chuyển tiếp hay có màu. Ở đây màu của ion hiện lên trên từng ống.', 'You know transition metal ions are often coloured. Here each tube shows the colour of its ion.') }
        ]
      },
      practice: {
        questions: [
          mc('c12cg-p1', 'find-error',
            q('Bạn nói: “Nó tự lớn lên, vậy nó là cây thật rồi.” Nhầm ở đâu?', 'A friend says, “It grows by itself, so it must be a real plant.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thạch nhũ trong hang cũng dài ra. Nó có sống không?', 'Stalactites get longer too. Are they alive?')],
              [q('Phải nói là nấm', 'It should say a fungus'), q('Nấm có tế bào. Còn cái này?', 'Fungi have cells. Does this?')],
              [q('Phải nói là san hô', 'It should say coral'), q('San hô do con vật nào xây?', 'Which animals build coral?')],
              [q('Nó chỉ là chất rắn kết tủa dần, không có tế bào, không trao đổi chất, không sinh sản', 'It is solid forming bit by bit, with no cells, no metabolism and no offspring'), q('Lớn lên chưa đủ để gọi là sống.', 'Getting bigger is not enough to be alive.'), true]
            ],
            q('Các nhà khoa học vẫn nghiên cứu những ống như vậy ở đáy biển để hiểu sự sống bắt đầu ra sao.', 'Scientists do study tubes like these on the sea floor to learn how life may have begun.'),
            { svg: figP1, alt: q('Hai ống xanh và một cây con có lá.', 'Two blue tubes and a leafy seedling.') }),
          mc('c12cg-p2', 'what-if',
            q('Giả sử dung dịch bên trong màng nặng hơn chất lỏng bên ngoài. Màng rách ở phía dưới. Ống sẽ mọc thế nào?', 'Suppose the solution inside the skin is denser than the liquid outside, and the skin tears at the bottom. How will the tube grow?'),
            [
              [q('Vẫn mọc lên', 'It still goes up'), q('Vật nặng hơn chất lỏng thì đi đâu?', 'Where does something denser go?')],
              [q('Mọc vòng tròn', 'It goes in circles'), q('Có gì làm nó quay tròn không?', 'Is anything turning it?')],
              [q('Mọc chúc xuống', 'It grows downwards'), q('Tia dung dịch nặng chìm xuống, màng hình thành theo nó.', 'The heavy jet sinks and skin forms along it.'), true],
              [q('Nó phân vân giữa hai hướng, tung đồng xu ba lần rồi quyết định đi ngang cho không ai buồn', 'It cannot decide, tosses a coin three times and goes sideways so that nobody is upset'), q('Ống có biết tung đồng xu không?', 'Can a tube toss a coin?')]
            ],
            q('Muốn thấy cảnh này, người ta treo hạt muối ở phía trên.', 'To see this, people hang the grain near the top.'),
            { svg: figP2, alt: q('Một hạt muối ở gần mặt nước.', 'A grain near the surface.') }),
          mc('c12cg-p3', 'explain',
            q('Ban đầu các ống dài ra rất nhanh. Sau một lúc chúng chậm dần rồi dừng hẳn, dù lọ vẫn còn nhiều thuỷ tinh lỏng. Vì sao?', 'At first the tubes shoot out. Later they slow and stop, though there is plenty of water glass left. Why?'),
            [
              [q('Lọ chật quá', 'The jar is cramped'), q('Nếu lọ còn trống phân nửa thì sao?', 'What if the jar is half empty?')],
              [q('Hạt muối cạn dần, bên trong loãng đi, sức kéo nước cũng yếu theo', 'The grain runs out, the inside gets weaker, and so does its pull on water'), q('Hết chênh lệch thì nước hết lí do để vào.', 'With no difference left, water has no reason to enter.'), true],
              [q('Nước bốc hơi hết', 'The water dries up'), q('Mới một lúc mà lọ đã cạn sao?', 'Would a jar dry out that soon?')],
              [q('Trời tối', 'It gets dark'), q('Bật đèn lên thì nó có mọc tiếp không?', 'Would a lamp start it again?')]
            ],
            q('Vỏ ống cũng dày lên theo thời gian, nên khó rách hơn.', 'The skin also thickens with time, so it tears less easily.'),
            { svg: figP3, alt: q('Khu vườn trong lọ và đồng hồ.', 'A garden in a jar and a clock.') }),
          {
            id: 'c12cg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 2,5 g CuSO₄·5H₂O, M = 250 g/mol. Coi như toàn bộ đồng thành CuSiO₃, M = 140 g/mol. Được bao nhiêu gam kết tủa?', 'You have 2.5 g of CuSO₄·5H₂O, M = 250 g/mol. Assume all the copper becomes CuSiO₃, M = 140 g/mol. How many grams of solid form?'),
            figure: { svg: figP4, alt: q('Đống bột xanh trên đĩa cân.', 'A heap of blue powder on a scale.') },
            answer: 1.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 3.5, feedback: q('Con nhân khối lượng với 1,4. Thử tìm số mol trước xem.', 'You multiplied the mass by 1.4. Try finding the moles first.') },
              { value: 0.01, feedback: q('Đó là số mol. Đề hỏi gì?', 'That is the moles. What is asked?') }
            ],
            wrongFeedback: q('Một mol muối đồng cho mấy mol kết tủa?', 'One mole of the copper salt gives how many moles of solid?'),
            hint: q('Tìm số mol muối đồng, rồi nhân với M của kết tủa.', 'Find the moles of copper salt, then multiply by M of the solid.'),
            explain: q('Kết tủa thật phức tạp hơn công thức này, còn lẫn hiđroxit và nước.', 'The real solid is messier than this formula, with hydroxide and water mixed in.')
          },
          {
            id: 'c12cg-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hạt muối tới cái ống đầu tiên: xếp thứ tự.', 'From the grain to the first tube: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lớp ngoài của hạt muối tan ra', 'The outside of the grain dissolves') },
              { text: q('Một lớp màng bọc quanh hạt', 'A skin wraps the grain') },
              { text: q('Nước thấm vào, màng căng lên', 'Water seeps in and the skin swells') },
              { text: q('Màng rách, tia dung dịch hoá thành ống', 'The skin tears and the jet becomes a tube') }
            ],
            wrongFeedback: q('Phải có ion kim loại trong nước thì mới có gì?', 'What needs metal ions in the water first?'),
            hint: q('Tan, bọc, căng, rách.', 'Dissolve, wrap, swell, tear.'),
            explain: q('Rách rồi lại bọc, cứ thế lặp lại, ống dài dần.', 'It tears and wraps again, over and over, and the tube gets longer.')
          },
          mc('c12cg-p6', 'compute',
            q('Pha 200 mL dung dịch Na₂SiO₃ nồng độ 0,5 mol/L, M = 122 g/mol. Cần bao nhiêu gam Na₂SiO₃?', 'You make 200 mL of Na₂SiO₃ solution at 0.5 mol/L, with M = 122 g/mol. How many grams of Na₂SiO₃ do you need?'),
            [
              [q('12,2 g', '12.2 g'), q('Đổi thể tích ra lít, tìm số mol, rồi nhân với M.', 'Turn the volume into litres, find the moles, then multiply by M.'), true],
              [q('24,4 g', '24.4 g'), q('Con đã dùng tới nồng độ chưa?', 'Did you use the concentration?')],
              [q('61 g', '61 g'), q('Đó là cho mấy lít?', 'How many litres is that for?')],
              [q('1,22 g', '1.22 g'), q('Kiểm lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Trong phòng thí nghiệm, người ta hay mua sẵn dung dịch đậm đặc rồi pha loãng.', 'In the lab people usually buy a strong solution and dilute it.'),
            { svg: figP6, alt: q('Bình tam giác có dung dịch.', 'A flask with some solution.') })
        ]
      },
      apply: {
        intro: q('Bàn tay sắp thò vào lọ, dung nham đáy biển, và đơn hàng hoá chất.', 'A hand about to reach in, lava on the sea floor and an online order.'),
        questions: [
          mc('c12cg-a1', 'real-world',
            q('Trong phòng thí nghiệm có lọ “vườn” rất đẹp. Bạn của Nam xắn tay áo, định thò tay không vớt một ống lên xem. Nam nên làm gì?', 'The school lab has a lovely “garden” jar. Nam’s friend rolls up a sleeve to scoop out a tube with a bare hand. What should Nam do?'),
            [
              [q('Cản bạn lại rồi gọi thầy cô, vì chất lỏng đó có tính kiềm mạnh, hại da và mắt', 'Stop them and call the teacher: that liquid is strongly alkaline and harms skin and eyes'), q('Trông như nước mà không phải nước.', 'It looks like water and it is not.'), true],
              [q('Để bạn vớt nhanh', 'Let them be quick'), q('Nhanh thì da có hết tiếp xúc không?', 'Does speed stop it touching skin?')],
              [q('Vớt giùm bạn', 'Do it for them'), q('Tay của Nam thì khác gì?', 'Is Nam’s hand any different?')],
              [q('Bán vé tham quan khu vườn, cho mượn ống nhòm và nhắc khách đừng giẫm lên cỏ dưới nước', 'Sell garden tickets, lend out binoculars and remind guests to keep off the underwater grass'), q('Bán vé rồi thì tay bạn có an toàn không?', 'Would tickets keep that hand safe?')]
            ],
            q('Lỡ dính tay thì rửa ngay dưới vòi nước. Văng vào mắt thì rửa nước sạch liên tục ít nhất 15 phút, vừa rửa vừa gọi người lớn, rồi đi bệnh viện.', 'If it gets on skin, rinse under the tap at once. If it splashes in an eye, rinse with clean water for at least 15 minutes while calling an adult, then go to hospital.'),
            { svg: figA1, alt: q('Cánh tay thò vào lọ.', 'An arm reaching into a jar.') }),
          mc('c12cg-a2', 'connect',
            q('Dưới đáy biển, dung nham trào ra gặp nước lạnh, mặt ngoài cứng lại ngay. Bên trong vẫn đẩy, vỏ nứt, dung nham lại trào ra thành cục mới. Giống điều gì trong bài?', 'On the sea floor, lava meets cold water and its outside hardens at once. The inside keeps pushing, the crust cracks and lava bulges out as a new lump. What in the lesson is this like?'),
            [
              [q('Màu của ion', 'The colour of ions'), q('Dung nham đang đổi màu hay đang đổi hình?', 'Is the lava changing colour or shape?')],
              [q('Pha loãng silicat', 'Diluting silicate'), q('Có ai pha thêm nước vào không?', 'Is anyone adding water?')],
              [q('Ghi tên lên lọ', 'Labelling jars'), q('Đáy biển có cái lọ nào không?', 'Are there jars on the sea floor?')],
              [q('Lớp vỏ mới tạo bị sức ép từ trong phá ra, phần tràn ra lại tự bọc lấy mình', 'A fresh crust is burst by pressure from within, and whatever spills out wraps itself again'), q('Cứ phá rồi bọc, hình cứ dài thêm.', 'Burst and wrap, again and again, and the shape gets longer.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dung nham cứng lại vì nguội đi, còn vỏ ống sinh ra từ phản ứng hoá học.', 'The picture breaks at one point: lava hardens by cooling, while the tube’s skin comes from a chemical reaction.'),
            { svg: figA2, alt: q('Các cục dung nham tròn dưới đáy biển.', 'Round lumps of lava on the sea floor.') }),
          {
            id: 'c12cg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn xem clip vườn hoá học, đòi đặt hoá chất trên mạng về làm trong phòng ngủ. Con nói gì?', 'After a video, your friend wants to order the chemicals online and grow a garden in the bedroom. What do you say?'),
            figure: { svg: figA3, alt: q('Thùng hàng có biển cảnh báo.', 'A parcel with a warning sign.') },
            points: [
              q('Dung dịch này hại mắt, có muối kim loại rất độc.', 'The liquid harms eyes, and some metal salts are very toxic.'),
              q('Hỏi thầy cô làm ở phòng thí nghiệm, có kính và găng.', 'Ask a teacher to do it in the lab, with goggles and gloves.'),
              q('Ở nhà thì trồng tinh thể đường hay muối ăn.', 'At home, grow sugar or table salt crystals.')
            ],
            model: q('Con nói: “Đẹp thiệt, tao cũng mê. Mà thứ nước đó văng vô mắt là đi bệnh viện, muối coban thì độc nữa. Để mai xin cô Hoá làm cho cả lớp coi đi. Còn ở nhà, qua đây tao với mày trồng tinh thể đường, xong ăn được luôn.”', 'I say, “It is gorgeous, I love it too. But get that liquid in your eye and it is off to hospital, and cobalt salts are poisonous. Tomorrow we can ask our chemistry teacher to show the class. At home, come over and we will grow sugar crystals. Those we can eat.”'),
            explain: q('Clip thường không quay cảnh đeo găng và dọn chất thải.', 'Videos often leave out the gloves and the waste.')
          }
        ],
        mission: q('Cùng người lớn hoà muối ăn vào nước ấm tới khi không tan nữa, treo một sợi chỉ vào. Đợi vài ngày. Tinh thể mọc hình gì?', 'With an adult, dissolve table salt in warm water until no more will go in. Hang a thread in it and wait a few days. What shape are the crystals?')
      },
      review: {
        cards: [
          { id: 'c12cg-r1', front: q('Thuỷ tinh lỏng là gì?', 'What is water glass?'), back: q('Dung dịch natri silicat trong nước.', 'Sodium silicate dissolved in water.') },
          { id: 'c12cg-r2', front: q('Vì sao có lớp màng?', 'Why does a skin form?'), back: q('Silicat của kim loại đó không tan.', 'That metal’s silicate is insoluble.') },
          { id: 'c12cg-r3', front: q('Vì sao màng rách?', 'Why does the skin tear?'), back: q('Nước thấm vào làm nó căng quá.', 'Water seeps in and stretches it too far.') },
          { id: 'c12cg-r4', front: q('Vì sao ống mọc lên?', 'Why do tubes rise?'), back: q('Tia dung dịch nhẹ hơn chất lỏng quanh nó.', 'The jet is lighter than the liquid around it.') },
          { id: 'c12cg-r5', front: q('Có nên tự làm ở nhà không?', 'Should you do this at home?'), back: q('Không. Làm với thầy cô ở phòng thí nghiệm.', 'No. Do it with a teacher in the lab.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
