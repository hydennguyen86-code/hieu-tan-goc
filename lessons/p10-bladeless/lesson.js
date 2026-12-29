/* Lesson: p10-bladeless — Quạt không cánh: cánh giấu trong đế, khe hẹp, luồng khí kéo theo không khí phòng, chia động lượng (Vật lí 10, động lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-bladeless/ring-lab'].model, D = M.draw;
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
  function ring(x, y, r) { return rect(x - 13, y + r, 26, 24, GY, 3) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="11"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + SB + '" stroke-width="5"/>'; }
  function ar(x, y, w, c, t) { var s = w < 0 ? -1 : 1; return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7 * s) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7 * s) + ',' + (y + 6), c, t || 4); }
  function side(x, y) { return rect(x, y - 34, 12, 14, SB, 4) + rect(x, y + 20, 12, 14, SB, 4); }
  var figHook = q2(ring(104, 48, 28));

  /* learning part 1 */
  var figBase = mid(rect(82, 40, 44, 58, GY, 4) + path('M90,70 L104,62 L118,70 M90,62 L104,70 L118,62', RD, 5) + path('M104,52 V24 M98,32 L104,23 L110,32', BL, 4) + ar(58, 86, 18, BL) + ar(150, 86, -18, BL));
  var figRing = mid(ring(104, 50, 28) + path('M76,30 Q88,14 100,14 M93,8 L101,14 L94,20 M132,30 Q120,14 108,14 M115,8 L107,14 L114,20', RD, 3));
  var figSlit = mid(rect(56, 34, 44, 56, SB, 2) + rect(98, 58, 12, 8, WH, 0) + ar(64, 62, 26, BL, 7) + ar(114, 62, 36, RD));

  /* learning part 2 */
  var figDrag = mid(ar(60, 62, 84, RD, 6) + ar(60, 38, 48, BL, 3) + ar(60, 86, 48, BL, 3) + ar(60, 20, 26, BL, 3) + ar(60, 104, 26, BL, 3));
  var figShare = mid(ball(62, 62, 7, RD) + ar(74, 62, 26, RD) + ball(116, 48, 7, BL) + ball(134, 48, 7, BL) + ball(116, 76, 7, BL) + ball(134, 76, 7, BL) + ball(125, 62, 7, RD) + ar(140, 62, 12, GN));
  var figCurve = mid('<path d="M60,100 Q70,58 148,52 V74 Q92,78 84,100 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + path('M56,78 Q74,44 140,40 M131,33 L141,40 L132,47', RD, 5));

  /* learning part 3 */
  var figLeaf = mid(rect(56, 40, 56, 44, OR, 4) + rect(64, 48, 14, 14, WH, 1) + rect(86, 48, 14, 14, WH, 1) + ball(70, 88, 7, INK) + ball(98, 88, 7, INK) + path('M124,60 L134,52 L142,60 L134,68 Z M136,84 L144,78 L151,84 L144,90 Z', GN, 4));
  var figPlug = mid(ring(84, 50, 24) + path('M108,88 Q124,88 124,74 V62', INK, 4) + rect(114, 44, 20, 18, WH, 3) + path('M120,44 V34 M128,44 V34', INK, 4));

  /* questions */
  var figC1 = q2(side(112, 62) + '<path d="M66,30 Q74,48 66,62 Q58,78 66,96" fill="none" stroke="' + PK + '" stroke-width="8"/>');
  var figC2 = q2(ring(80, 52, 22) + ball(130, 50, 18, WH) + path('M130,50 V34 M130,50 L144,58 M130,50 L116,58', RD, 6));
  var figP1 = q2(ring(84, 50, 24) + path('M136,30 L124,56 H138 L128,84', OR, 6));
  var figP2 = q2(rect(82, 66, 44, 34, GY, 4) + '<circle cx="72" cy="38" r="16" fill="none" stroke="' + SB + '" stroke-width="7"/>' + path('M92,54 L112,34 M112,54 L92,34', RD, 4));
  var figP3 = q2(rect(58, 18, 16, 86, OR, 1) + side(88, 62));
  var figP4 = q2(ball(70, 62, 8, RD) + ar(82, 62, 20, RD) + ball(118, 46, 8, BL) + ball(138, 46, 8, BL) + ball(118, 78, 8, BL) + ball(138, 78, 8, BL));
  var figP5 = ABC;
  var figP6 = q2(path('M58,34 H104 L118,54 H150 M58,90 H104 L118,70 H150', INK, 5) + ar(64, 62, 30, BL, 5));
  var figA1 = q2(ring(80, 52, 24) + rect(122, 56, 24, 32, PK, 4) + rect(129, 44, 10, 12, YL, 1));
  var figA2 = q2(ball(74, 42, 9, SK) + path('M74,52 V78 M74,60 L88,74 M74,78 L66,98 M74,78 L82,98', GN, 5) + rect(94, 82, 12, 12, WH, 1) + ball(132, 50, 7, SK) + ball(146, 50, 7, SK) + path('M132,58 V84 M146,58 V84', BL, 5));
  var figA3 = q2(ring(86, 50, 24) + rect(122, 40, 28, 40, YL, 3) + path('M128,52 H144 M128,62 H144 M128,72 H138', INK, 3));
  var figSummary = figDrag;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-bladeless',
    version: 1,
    minutes: 45,
    summary: q('Quạt không cánh giấu cánh trong đế. Không khí vọt ra khe hẹp quanh vòng, kéo theo không khí trong phòng. Động lượng được chia ra: gió nhiều hơn mà chậm hơn.', 'A bladeless fan hides blades in its base. Air shoots from a slit round the ring and drags room air along. Momentum is shared: more wind, but slower.'),
    terms: [q('quạt không cánh', 'bladeless fan'), q('lưu lượng', 'flow rate'), q('động lượng', 'momentum'), q('luồng khí', 'air jet')],
    videos: [
      { kind: 'video', lang: 'vi', source: '10 Vạn Câu Hỏi Vì Sao ?', verified: '2026-12-27', title: q('Nguyên lí hoạt động của quạt không cánh', 'How a bladeless fan works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=GNMxuYoqUh0' },
      { kind: 'video', lang: 'en', source: 'Stick Science', verified: '2026-12-27', title: q('Quạt không cánh hoạt động thế nào? (tiếng Anh)', 'How a bladeless fan works'), url: 'https://www.youtube.com/watch?v=gcx2mAu4NjY' }
    ],
    steps: {
      hook: {
        scenario: q('Siêu thị điện máy có một cái quạt lạ: chỉ là chiếc vòng rỗng đứng trên cái đế. Nam thò cả cánh tay qua giữa vòng, chẳng chạm vào gì. Vậy mà tóc Nam bay phấp phới.', 'The electronics store has an odd fan: just an empty hoop on a stand. Nam puts a whole arm through the middle and touches nothing. Yet Nam’s hair is streaming in the wind.'),
        prompt: q('Gió này từ đâu ra?', 'Where does this wind come from?'),
        figure: { svg: figHook, alt: q('Chiếc vòng xanh trên đế xám.', 'A blue hoop on a grey stand.') },
        options: [
          { text: q('Tĩnh điện trên vòng đẩy không khí', 'Static on the hoop pushes the air') },
          { text: q('Chiếc vòng quay nhanh quá, mắt không thấy', 'The hoop spins too fast to see') },
          { text: q('Có cánh quạt giấu ở phần dưới', 'There are blades hidden lower down') }
        ],
        answer: 2,
        reveal: q('Có cánh quạt giấu ở phần dưới. Trong đế là một motor với những cánh nhỏ quay rất nhanh, đẩy không khí lên chiếc vòng rỗng ruột. Tên gọi “không cánh” chỉ đúng với phần con nhìn thấy. Nhưng cánh nhỏ vậy, sao gió lại nhiều thế?', 'There are blades hidden lower down. Inside the stand a motor whirls small blades very fast and pushes air up into the hollow hoop. “Bladeless” is true for the part you see. But with such small blades, how is there so much wind?')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-bladeless/ring-lab',
        tasks: [
          { id: 'p10fn-t1', auto: true, text: q('Mở Mạnh hay yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker. Get 4 cases right on the first guess.') },
          { id: 'p10fn-t2', auto: true, text: q('Mở Dùng cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using it safely. Get 4 cases right on the first guess.') },
          { id: 'p10fn-t3', auto: false, text: q('Cắt một băng giấy mỏng, cầm sát môi dưới rồi thổi ngang phía trên nó. Băng giấy đi lên hay đi xuống? Rồi đánh dấu.', 'Cut a thin strip of paper, hold it under your lower lip and blow across the top. Does it go up or down? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong đế và trong vòng', 'Inside the base and the ring'), items: [
              { svg: figBase, alt: q('Đế xám có cánh đỏ, mũi tên xanh đi vào rồi đi lên.', 'A grey base with red blades, blue arrows going in and up.'), text: q('Trong **đế** có motor và **cánh nhỏ**. Chúng **hút** không khí qua các lỗ rồi **đẩy lên** trên.', 'The **base** holds a motor and **small blades**. They **suck** air through holes and **push it up**.') },
              { svg: figRing, alt: q('Vòng xanh, hai mũi tên đỏ chạy dọc vành.', 'A blue ring with two red arrows along the rim.'), text: q('Chiếc vòng **rỗng ruột**. Không khí chạy **dọc theo vành** cả hai bên.', 'The ring is **hollow**. Air runs **along the rim** on both sides.') },
              { svg: figSlit, alt: q('Mũi tên xanh to tới khe, mũi tên đỏ đi ra.', 'A thick blue arrow reaches a gap and a red one leaves.'), text: q('Lối ra là một **khe rất hẹp** quanh vành. Cùng lượng khí mà **chỗ ra hẹp** thì phải **đi nhanh**.', 'The way out is a **very narrow slit** round the rim. The same air through a **narrow exit** must **go fast**.') }
          ] },
          { type: 'check', question: mc('p10fn-c1', 'predict',
            q('Lan đứng phía SAU quạt không cánh đang chạy, cầm một dải lụa mỏng thả lơ lửng gần vòng. Dải lụa thế nào?', 'Lan stands BEHIND a running bladeless fan and dangles a thin silk ribbon near the ring. What does the ribbon do?'),
            [
              [q('Bay ra xa vòng', 'Blows away from it'), q('Phía sau có luồng nào thổi ra không?', 'Does anything blow out at the back?')],
              [q('Bị kéo về phía vòng', 'Drifts to the ring'), q('Không khí phía sau đang chạy qua lòng vòng.', 'Air from behind is flowing through the hoop.'), true],
              [q('Rủ xuống yên', 'Hangs still'), q('Không khí sau quạt có đứng im không?', 'Is the air behind the fan at rest?')],
              [q('Thắt lại thành cái nơ thật đẹp rồi cúi chào khán giả như diễn viên xiếc vừa xong tiết mục', 'Ties itself into a lovely bow and bends to greet the crowd like a circus star after the show'), q('Lụa có biết cúi chào không?', 'Can silk take a bow?')]
            ],
            q('Nghĩa là gió phía trước có phần rất lớn đến từ phía sau lưng quạt.', 'So a large share of the wind in front comes from behind the fan.'),
            { svg: figC1, alt: q('Mặt cắt vòng xanh và dải lụa hồng phía sau.', 'A cut-through blue ring with a pink ribbon behind.') }) },
          { type: 'chain', title: q('Kéo cả phòng đi theo', 'Taking the room along'), items: [
              { svg: figDrag, alt: q('Mũi tên đỏ dài, các mũi tên xanh ngắn dần hai bên.', 'A long red arrow with shorter blue arrows either side.'), text: q('Luồng khí nhanh **cọ vào không khí bên cạnh** và **kéo nó đi**. Lớp này kéo lớp kia.', 'The fast jet **rubs against the air beside it** and **drags it along**. Each layer pulls the next.') },
              { svg: figShare, alt: q('Quả đỏ, rồi nhóm bốn xanh một đỏ đi cùng.', 'A red ball, then four blue and one red moving together.'), text: q('**Động lượng** được **chia** cho nhiều không khí hơn. Cả nhóm **đông hơn** nhưng **chậm lại**.', '**Momentum** is **shared** among more air. The group is **bigger** but **slower**.') },
              { svg: figCurve, alt: q('Luồng đỏ ôm theo mặt cong xanh.', 'A red stream hugging a curved blue wall.'), text: q('Mặt trong của vòng **cong** như cánh máy bay. Luồng khí **bám theo mặt cong** nên đi đúng hướng.', 'The inside of the ring is **curved** like a plane’s wing. The jet **hugs the curve** and so heads the right way.') }
          ] },
          { type: 'check', question: mc('p10fn-c2', 'explain',
            q('Ngồi trước quạt thường, gió phả từng nhịp phần phật. Trước quạt không cánh, gió đều một mạch. Vì sao?', 'An ordinary fan hits you with wind in little beats. A bladeless one gives a smooth stream. Why?'),
            [
              [q('Không khí ấm hơn', 'Its air is warmer'), q('Ấm hay mát có làm gió ngắt quãng không?', 'Does warmth chop wind up?')],
              [q('Vòng quay rất êm', 'The ring spins smoothly'), q('Con có thấy vòng quay không?', 'Do you see the ring turn?')],
              [q('Gió ra liền suốt vành', 'Air leaves the rim nonstop'), q('Không có cánh nào đi ngang mặt con để chém gió thành từng lát.', 'No blade passes your face to chop the wind into slices.'), true],
              [q('Quạt thường hay bị nấc cụt vì ăn cơm vội, còn quạt này nhai kĩ no lâu nên thở đều đều', 'Ordinary fans bolt their rice and get hiccups, while this one chews slowly and so it breathes evenly'), q('Quạt có ăn cơm không?', 'Do fans eat rice?')]
            ],
            q('Quạt càng nhiều cánh thì nhịp càng dày, con càng khó nhận ra.', 'The more blades a fan has, the quicker the beats and the harder to notice.'),
            { svg: figC2, alt: q('Vòng xanh và quạt có ba cánh đỏ.', 'A blue ring and a fan with three red blades.') }) },
          { type: 'chain', title: q('Ngoài phố và trong nhà', 'In the street and at home'), items: [
              { svg: figLeaf, alt: q('Xe cam chạy, lá xanh bay theo sau.', 'An orange bus with green leaves flying behind.'), text: q('Xe buýt chạy vụt qua, **lá khô bay theo**. Đó cũng là **không khí bị kéo theo**.', 'A bus rushes by and **dry leaves chase it**. That too is **air being dragged along**.') },
              { svg: figPlug, alt: q('Quạt vòng và phích cắm đã rút.', 'A ring fan with its plug out.'), text: q('Không có cánh lộ ra nhưng **vẫn là đồ điện**. **Rút phích** trước khi lau, **đừng để nước** lọt vào khe.', 'No bare blades, but it is **still electrical**. **Unplug** before wiping and **keep water** out of the slit.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi mọi phần không khí đi cùng một tốc độ. Thật ra ở giữa nhanh hơn, ngoài rìa chậm hơn.', 'We say all the air moves at one speed. In truth it is faster in the middle and slower at the edge.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: không khí này lấy từ đâu, và động lượng của nó do ai chia cho?', 'Ask: where was this air taken from, and who gave it its momentum?') },
        keyPoints: [
          { svg: figBase, alt: q('Cánh quạt có thật, giấu trong đế.', 'There are blades, hidden in the base.'), text: q('Motor cung cấp năng lượng.', 'The motor supplies the energy.') },
          { svg: figSlit, alt: q('Khe hẹp làm không khí vọt nhanh.', 'A narrow slit makes air shoot out.'), text: q('Cùng lượng khí, lối ra nhỏ.', 'Same air, small exit.') },
          { svg: figShare, alt: q('Gió nhiều hơn thì chậm hơn.', 'More wind means slower wind.'), text: q('Động lượng được chia ra.', 'Momentum is shared.') }
        ],
        links: [
          { lesson: 'p10-momentum', note: q('Con đã biết động lượng của hệ được giữ nguyên khi các vật va vào nhau. Ở đây vật va là hai khối không khí.', 'You know total momentum stays the same when things collide. Here the things are two lots of air.') }
        ]
      },
      practice: {
        questions: [
          mc('p10fn-p1', 'find-error',
            q('Bạn nói: “Phun ra một phần mà thu được mười mấy phần gió. Vậy là quạt này đẻ ra năng lượng!” Nhầm ở đâu?', 'A friend says, “It shoots out one part and gets a dozen parts of wind. So this fan creates energy!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Rút điện ra thì quạt còn thổi không?', 'Does it blow when unplugged?')],
              [q('Gió không có năng lượng', 'Wind has no energy'), q('Vậy cái gì làm cối xay gió quay?', 'What turns windmills then?')],
              [q('Số đó là số bịa', 'The figure is made up'), q('Gió nhiều hơn có đo được không?', 'Can more wind be measured?')],
              [q('Lượng gió tăng nhưng tốc độ tụt xuống; động năng cả luồng vẫn không vượt quá phần mà motor đã đưa vào', 'There is more wind but it is slower; the kinetic energy of the whole stream never exceeds what the motor put in'), q('Được cái này thì mất cái kia.', 'You gain one thing and pay with another.'), true]
            ],
            q('Nhân được lượng không khí, chứ không ai nhân được năng lượng.', 'You can multiply air. Nobody can multiply energy.'),
            { svg: figP1, alt: q('Quạt vòng xanh và tia chớp cam.', 'A blue ring fan and an orange bolt.') }),
          mc('p10fn-p2', 'what-if',
            q('Nam nhấc cái vòng ra khỏi quạt, chỉ để lại phần đế rồi hỏi: “Nếu bật lên thì gió ra sao?”', 'Nam lifts the ring off, leaving just the base, and asks: “If it ran like this, what would the wind be like?”'),
            [
              [q('Mạnh gấp bội', 'Many times stronger'), q('Ai rủ không khí trong phòng đi cùng?', 'Who invites the room’s air along?')],
              [q('Không có tí gió nào', 'No wind at all'), q('Trong đế có gì đang quay?', 'What is spinning in the base?')],
              [q('Một luồng nhỏ hướng lên', 'A small jet going up'), q('Đế vẫn thổi, mà thiếu vòng thì gió ít và sai hướng.', 'The base still blows, but with no ring the wind is small and points the wrong way.'), true],
              [q('Đế buồn vì mất bạn, nằm lăn ra sàn đòi mua cho bằng được một cái vòng y hệt như cũ', 'The base misses its friend, rolls on the floor and demands a new ring exactly like the old one'), q('Cái đế có biết ăn vạ không?', 'Can a base throw a tantrum?')]
            ],
            q('Đây là câu để nghĩ. Đừng tháo quạt ra chạy thử: dưới đó có cánh quay hở.', 'This one is for thinking. Do not run it apart: the spinning blades would be bare.'),
            { svg: figP2, alt: q('Cái đế xám, vòng xanh đã bị nhấc ra.', 'A grey base with its blue ring taken off.') }),
          mc('p10fn-p3', 'explain',
            q('Đặt quạt không cánh dí lưng sát tường, gió phía trước yếu hẳn. Vì sao?', 'With its back pushed right against a wall, a bladeless fan blows much more weakly. Why?'),
            [
              [q('Tường hút mất điện', 'The wall drinks power'), q('Tường có nối với ổ điện của quạt không?', 'Is the wall wired to the fan?')],
              [q('Không khí trong phòng hết lối đi vào từ sau lưng, nên luồng phun ra chẳng còn gì để kéo cùng', 'Room air has lost its way in from the back, so the jet finds hardly anything to pull with it'), q('Kéo quạt ra vài gang tay là khác ngay.', 'Pull it out a few hand-widths and feel it change.'), true],
              [q('Tường làm gió nóng', 'The wall heats the wind'), q('Tường trong phòng nóng hơn không khí nhiều không?', 'Is the wall much hotter than the air?')],
              [q('Motor sợ tường', 'The motor fears walls'), q('Motor có biết sợ không?', 'Can a motor be afraid?')]
            ],
            q('Quạt thường cũng vậy: gió trước mặt là không khí lấy từ sau lưng.', 'Ordinary fans are the same: the wind in front is air taken from behind.'),
            { svg: figP3, alt: q('Tường cam sát sau mặt cắt vòng quạt.', 'An orange wall close behind the cut-through ring.') }),
          {
            id: 'p10fn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi giây khe phun ra 30 g không khí với tốc độ 24 m/s. Nó kéo theo 210 g không khí đang đứng yên rồi tất cả đi cùng tốc độ. Tốc độ đó là bao nhiêu?', 'Each second the slit shoots out 30 g of air at 24 m/s. It drags along 210 g of still air, and all of it moves on together. At what speed?'),
            figure: { svg: figP4, alt: q('Một quả đỏ lao tới bốn quả xanh.', 'A red ball heading for four blue ones.') },
            answer: 3, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 720, feedback: q('Con mới tính động lượng. Còn chia cho khối lượng nữa.', 'That is the momentum. Now divide by the mass.') },
              { value: 12, feedback: q('Chỉ chia đôi thì chưa đúng. Nhóm bị kéo nặng hơn nhiều.', 'Just halving is not right. The air dragged along weighs far more.') }
            ],
            wrongFeedback: q('Động lượng trước và sau bằng nhau.', 'Momentum before equals momentum after.'),
            hint: q('Khối lượng lúc sau là của cả hai nhóm.', 'Afterwards the mass is that of both groups.'),
            explain: q('Tốc độ giảm tám lần, còn lượng không khí tăng tám lần.', 'Speed falls by a factor of eight and the amount of air grows by the same factor.')
          },
          {
            id: 'p10fn-p5', type: 'order', kind: 'predict',
            prompt: q('Từ công tắc tới làn gió: xếp thứ tự.', 'From switch to breeze: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cánh trong đế hút không khí', 'Blades in the base suck in air') },
              { text: q('Không khí chạy vòng trong vành rỗng', 'Air runs round the hollow rim') },
              { text: q('Không khí vọt ra khe hẹp', 'Air shoots out of the narrow slit') },
              { text: q('Không khí trong phòng bị kéo theo', 'Room air is dragged along') }
            ],
            wrongFeedback: q('Cái gì đang quay, và nó nằm ở đâu?', 'What is spinning, and where?'),
            hint: q('Hút, chạy vòng, vọt ra, kéo theo.', 'Suck, run round, shoot out, drag.'),
            explain: q('Từ lúc bấm nút tới lúc mát chỉ mất chừng một giây.', 'From button to breeze takes about a second.')
          },
          mc('p10fn-p6', 'compute',
            q('Mỗi giây có 20 lít không khí đi qua khe. Tổng diện tích khe là 8 cm². Không khí vọt ra nhanh bao nhiêu?', 'Every second 20 litres of air pass through the slit. Its total area is 8 cm². How fast does the air shoot out?'),
            [
              [q('25 m/s', '25 m/s'), q('Đổi ra mét khối và mét vuông rồi chia.', 'Turn into cubic and square metres, then divide.'), true],
              [q('2,5 m/s', '2.5 m/s'), q('Kiểm lại cách đổi xentimét vuông.', 'Check how you changed square centimetres.')],
              [q('250 m/s', '250 m/s'), q('Dư một số không khi đổi lít.', 'One zero too many from the litres.')],
              [q('160 m/s', '160 m/s'), q('Con nhân rồi. Khe càng hẹp thì phải càng nhanh.', 'You multiplied. A narrower slit must mean faster.')]
            ],
            q('Nhanh như xe máy chạy trên đường lớn.', 'That is about as fast as traffic on a main road.'),
            { svg: figP6, alt: q('Ống thắt lại, mũi tên xanh.', 'A narrowing pipe with a blue arrow.') })
        ]
      },
      apply: {
        intro: q('Chai nước hoa, sân trường sạch bong, và tờ quảng cáo mười triệu.', 'A perfume bottle, a spotless yard and a ten-million-dong ad.'),
        questions: [
          mc('p10fn-a1', 'real-world',
            q('Em gái Lan đang rót chai nước hoa vào khe quạt không cánh cho “thơm cả nhà”. Quạt đang chạy. Lan nên làm gì?', 'Lan’s little sister is pouring perfume into the slit of a running bladeless fan to “scent the whole house”. What should Lan do?'),
            [
              [q('Cản em lại, rút phích cắm bằng tay khô rồi gọi người lớn', 'Stop her, unplug it with dry hands and call an adult'), q('Nước hoa có cồn dễ cháy, lại chảy xuống chỗ có điện.', 'Perfume holds alcohol, which burns easily, and it runs down to live parts.'), true],
              [q('Vặn quạt mạnh hơn cho mau khô', 'Turn it up to dry'), q('Cồn gặp motor đang nóng thì sao?', 'What if alcohol meets a hot motor?')],
              [q('Đổ thêm nước cho loãng', 'Add water to thin it'), q('Nước chảy vào đế có điện thì sao?', 'What if water gets to the live base?')],
              [q('Kê ghế ngồi trước quạt, nhắm mắt lại và tưởng tượng mình là hoàng hậu giữa vườn hồng', 'Pull up a chair, close your eyes and imagine being a queen in the middle of a rose garden'), q('Hoàng hậu có dập được lửa không?', 'Can a queen put out a fire?')]
            ],
            q('Quạt đã dính chất lỏng thì đừng bật lại cho tới khi người lớn cho kiểm tra.', 'A fan that got wet stays off until an adult has had it checked.'),
            { svg: figA1, alt: q('Quạt vòng và chai nước hoa hồng.', 'A ring fan and a pink perfume bottle.') }),
          mc('p10fn-a2', 'connect',
            q('Giờ chơi, Nam cúi nhặt rác. Vài bạn đứng gần thấy vậy cũng nhặt, rồi các bạn khác nhặt theo. Mười phút sau sân sạch bong. Giống điều gì trong bài?', 'At break Nam starts picking up litter. A few nearby join in, then others do too. Ten minutes later the yard is spotless. What in the lesson is this like?'),
            [
              [q('Vành quạt rỗng', 'The rim being hollow'), q('Có gì chảy bên trong không?', 'Is anything flowing inside?')],
              [q('Rút phích trước khi lau', 'Unplugging before cleaning'), q('Các bạn có đang sửa đồ điện không?', 'Are they mending appliances?')],
              [q('Khe hẹp thì nhanh', 'Narrow means quick'), q('Có ai bị ép qua chỗ hẹp không?', 'Is anyone squeezed through a gap?')],
              [q('Một nhóm nhỏ khởi động trước rồi lôi cuốn số đông đang đứng yên cùng đi về một hướng', 'A small group sets off first and then sweeps up a much larger, idle crowd in the same direction'), q('Kết quả lớn là nhờ số đông, còn khởi đầu thì nhờ nhóm nhỏ.', 'The big result is the crowd’s, but the start came from a few.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: không khí bị kéo thì luồng đầu chậm lại, còn Nam không hề yếu đi khi có bạn giúp.', 'The picture breaks at one point: a jet slows as it drags air, while Nam does not weaken when friends help.'),
            { svg: figA2, alt: q('Một bạn cúi nhặt giấy, hai bạn đứng gần.', 'A child bending for paper, two others close by.') }),
          {
            id: 'p10fn-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ định mua quạt không cánh giá mười triệu. Quảng cáo ghi: “Gió nhân lên nhiều lần, mát hơn máy lạnh”. Con góp ý gì cho mẹ?', 'Mum is about to buy a ten-million-dong bladeless fan. The ad says: “Wind multiplied many times, cooler than an air conditioner”. What do you tell her?'),
            figure: { svg: figA3, alt: q('Quạt vòng và tờ quảng cáo.', 'A ring fan and a leaflet.') },
            points: [
              q('Quạt không làm lạnh không khí, chỉ giúp mồ hôi bay hơi.', 'A fan does not chill air; it helps sweat evaporate.'),
              q('So số đo với quạt thường: lưu lượng gió, công suất, độ ồn.', 'Compare figures: air flow, power, noise.'),
              q('Nói cái được thật: dễ lau, không có cánh lộ ra.', 'Name real gains: easy to wipe, no bare blades.')
            ],
            model: q('Con nói: “Quạt nào cũng không hạ nhiệt độ phòng đâu mẹ, nó giúp mình khô mồ hôi thôi. Cái này được cái dễ lau, em khỏi thò tay vô cánh. Mẹ cho con xem số lưu lượng gió với số oát, mình so với cái quạt đứng rồi hãy quyết nha.”', 'I say, “No fan lowers the room’s temperature, Mum. It just helps our sweat dry. This one is easy to wipe, and the little one cannot reach the blades. Let me see its air flow and watts, and we can compare it with a stand fan before deciding.”'),
            explain: q('Tiền là của mẹ. Con góp số liệu, mẹ quyết định.', 'It is her money. You bring figures and she decides.')
          }
        ],
        mission: q('Thả một mẩu khăn giấy phía trước, rồi phía sau chiếc quạt có lồng ở nhà. Nó bay về đâu? Giữ xa lồng quạt và có người lớn bên cạnh.', 'Let a scrap of tissue go in front of your caged fan at home, then behind it. Where does it fly? Keep well off the cage and have an adult beside you.')
      },
      review: {
        cards: [
          { id: 'p10fn-r1', front: q('Quạt không cánh có cánh không?', 'Does a bladeless fan have blades?'), back: q('Có, giấu trong đế.', 'Yes, hidden in the base.') },
          { id: 'p10fn-r2', front: q('Vì sao khe thổi phải hẹp?', 'Why is the slit narrow?'), back: q('Để không khí vọt ra nhanh.', 'So that air shoots out fast.') },
          { id: 'p10fn-r3', front: q('Phần lớn gió từ đâu tới?', 'Where does most of the wind come from?'), back: q('Không khí trong phòng bị kéo theo.', 'Room air dragged along.') },
          { id: 'p10fn-r4', front: q('Gió nhiều lên thì tốc độ ra sao?', 'What happens to speed as the wind grows?'), back: q('Giảm xuống, vì động lượng bị chia.', 'It drops, since momentum is shared.') },
          { id: 'p10fn-r5', front: q('Quạt có tạo thêm năng lượng không?', 'Does the fan create energy?'), back: q('Không, năng lượng đến từ motor.', 'No, it comes from the motor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
