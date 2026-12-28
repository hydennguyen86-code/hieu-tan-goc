/* Lesson: p10-elevator — Thang máy: đối trọng, công và công suất, bộ hạn tốc, nêm kẹp ray (Vật lí 10, công và năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-elevator/lift-lab'].model, D = M.draw;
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
  function lift(cy, wy) { return path('M78,18 H130', INK, 5) + path('M78,18 V' + cy + ' M130,18 V' + wy, DG, 3) + rect(60, cy, 36, 34, SB, 3) + rect(119, wy, 22, 34, DG, 2); }
  var figHook = q2(lift(34, 70));

  /* learning part 1 */
  var figPulley = mid(lift(66, 36));
  var figHeavy = mid(rect(56, 42, 40, 42, SB, 3) + ball(76, 63, 9, SK) + rect(116, 36, 34, 54, DG, 2));
  var figDiff = mid(rect(62, 64, 32, 40, SB, 2) + rect(62, 42, 32, 19, YL, 2) + rect(114, 50, 32, 54, DG, 2) + path('M114,42 H146', RD, 5));

  /* learning part 2 */
  var figRopes = mid([70, 84, 98, 112, 126, 140].map(function (x) { return path('M' + x + ',18 V72', DG, 5); }).join('') + rect(58, 74, 94, 30, SB, 3));
  var figGov = mid(ball(104, 62, 30, WH) + path('M104,62 L78,42 M104,62 L130,82', INK, 4) + ball(72, 36, 9, OR) + ball(136, 88, 9, OR));
  var figWedge = mid(rect(98, 18, 12, 90, GY, 1) + '<path d="M58,46 H90 V90 L70,90 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/><path d="M150,46 H118 V90 L138,90 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>');

  /* learning part 3 */
  var figBrake = mid(ball(104, 62, 24, GY) + rect(58, 48, 14, 28, RD, 2) + rect(136, 48, 14, 28, RD, 2));
  var figOtis = mid(rect(74, 50, 60, 44, SB, 3) + ball(104, 34, 9, SK) + path('M104,18 V8 M96,14 L112,2', RD, 4));

  /* questions */
  var figC1 = q2(lift(52, 52));
  var figC2 = q2('<path d="M112,18 L78,66 H102 L94,106 L134,54 H108 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M60,30 L150,96', RD, 6));
  var figP1 = q2(rect(66, 34, 76, 68, SB, 3) + [82, 104, 126].map(function (x) { return ball(x, 58, 8, SK) + rect(x - 7, 70, 14, 26, OR, 3); }).join(''));
  var figP2 = q2(rect(66, 24, 76, 74, SB, 3) + ball(104, 44, 9, SK) + rect(96, 56, 16, 22, OR, 3) + path('M54,30 V94 M46,86 L54,96 L62,86', RD, 5));
  var figP3 = q2(rect(58, 46, 40, 50, SB, 3) + rect(116, 40, 30, 56, DG, 2));
  var figP4 = q2(rect(70, 48, 52, 38, GY, 6) + ball(142, 67, 11, DG) + path('M70,96 H122', INK, 5));
  var figP5 = ABC;
  var figP6 = q2(path('M70,20 V104 M62,30 L70,19 L78,30', BL, 5) + rect(94, 56, 48, 46, SB, 3));
  var figA1 = q2(rect(66, 20, 76, 88, GY, 4) + path('M104,22 V106', INK, 4) + ball(130, 64, 7, RD));
  var figA2 = q2(path('M58,60 L150,60', '#92400e', 8) + '<path d="M104,66 L120,98 H88 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + ball(68, 42, 11, SK) + ball(140, 42, 11, SK));
  var figA3 = q2(rect(74, 18, 60, 88, GY, 2) + [30, 50, 70, 88].map(function (y) { return rect(82, y, 12, 10, YL, 1, INK, 2) + rect(114, y, 12, 10, YL, 1, INK, 2); }).join(''));
  var figSummary = figPulley;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-elevator',
    version: 1,
    minutes: 45,
    summary: q('Đối trọng gánh phần lớn trọng lượng cabin, nên motor chỉ kéo phần chênh. Rơi quá nhanh thì nêm tự kẹp vào ray, không cần điện.', 'A counterweight carries most of the cabin’s weight, so the motor pulls just the difference. If it falls too fast, wedges grip the rails without power.'),
    terms: [q('đối trọng', 'counterweight'), q('công suất', 'power'), q('bộ hạn tốc', 'speed governor'), q('ma sát', 'friction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kéo Búa bao', verified: '2026-12-27', title: q('Nếu đứt cáp, điều gì giữ cabin lại?', 'If the cable snaps, what holds the cabin? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=F35qg1Ro2Ik' },
      { kind: 'video', lang: 'en', source: 'How It Really Works 3D', verified: '2026-12-27', title: q('Cái gì giữ thang không rơi (tiếng Anh)', 'What stops an elevator from falling?'), url: 'https://www.youtube.com/watch?v=96tgAJ5Memk' }
    ],
    steps: {
      hook: {
        scenario: q('Thang máy ở trung tâm thương mại có vách kính. Nam đứng ngoài ngó vào: cabin chở đầy người đi lên thì một khối sắt to như cái tủ lạnh đi xuống. Cabin xuống thì khối sắt lên. Lần nào cũng vậy, không ai ngồi trong khối sắt hết.', 'The mall has a glass lift. Nam watches from outside. As the cabin full of people goes up, an iron block as big as a fridge comes down. When the cabin comes down, the block goes up. It happens each time, and nobody rides in the block.'),
        prompt: q('Khối sắt đó để làm gì?', 'What is the iron block for?'),
        figure: { svg: figHook, alt: q('Cabin và khối sắt ở hai đầu cáp.', 'A cabin and a block on one cable.') },
        options: [
          { text: q('Đè cho toà nhà khỏi lắc', 'It stops the building swaying') },
          { text: q('Nó chứa đồ của cửa hàng', 'It carries goods for the shops') },
          { text: q('Nó kéo phụ cabin từ phía bên kia', 'It helps pull the cabin from the other side') }
        ],
        answer: 2,
        reveal: q('Nó kéo phụ cabin từ phía bên kia. Khối sắt gọi là đối trọng. Sợi cáp vắt qua một bánh xe: khối sắt đi xuống thì kéo cabin đi lên. Hai bên gần cân nhau, nên motor chỉ phải lo phần chênh lệch nhỏ.', 'It helps pull the cabin from the other side. The block is called a counterweight. The cable runs over a wheel, so as the block sinks it pulls the cabin up. The sides nearly balance, so the motor handles a small difference.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-elevator/lift-lab',
        tasks: [
          { id: 'p10tm-t1', auto: true, text: q('Mở Motor nặng hay nhẹ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Light or heavy work. Get 4 cases right on the first guess.') },
          { id: 'p10tm-t2', auto: true, text: q('Mở Đi thang an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Riding safely. Get 4 cases right on the first guess.') },
          { id: 'p10tm-t3', auto: false, text: q('Vắt sợi dây qua tay nắm cửa. Một đầu buộc chai nước đầy, đầu kia buộc chai gần đầy. Kéo thử có nhẹ không? Rồi đánh dấu.', 'Hang a string over a door handle. Tie a full water bottle to one end and a nearly full one to the other. Is it easy to pull? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai đầu sợi cáp', 'Two ends of a cable'), items: [
              { svg: figPulley, alt: q('Cabin và đối trọng treo hai bên bánh xe.', 'A cabin and a counterweight on either side of a wheel.'), text: q('Sợi cáp **vắt qua bánh xe** trên nóc. Một đầu là **cabin**, đầu kia là **đối trọng**.', 'The cable **runs over a wheel** at the top. One end holds the **cabin**, the other the **counterweight**.') },
              { svg: figHeavy, alt: q('Cabin có một người, khối sắt lớn.', 'A cabin with one person and a large block.'), text: q('Đối trọng nặng bằng **cabin cộng khoảng 40–45%** số khách tối đa.', 'The counterweight equals the **cabin plus about 40–45%** of a full load.') },
              { svg: figDiff, alt: q('Hai cột gần bằng nhau, vạch đỏ chỉ phần lệch.', 'Two nearly equal columns and a red mark at the gap.'), text: q('Motor chỉ cần kéo **phần chênh lệch** giữa hai bên, cộng thêm **ma sát**.', 'The motor needs to pull just the **difference** between the sides, plus **friction**.') }
          ] },
          { type: 'check', question: mc('p10tm-c1', 'predict',
            q('Thợ thử thang: cabin trống không, đứng giữa toà nhà. Thợ nhả phanh, motor không kéo. Cabin sẽ làm gì?', 'Engineers test a lift. The cabin is empty, halfway up. They release the brake with the motor off. What does the cabin do?'),
            [
              [q('Rơi xuống', 'It drops'), q('So xem bên nào của sợi cáp nặng hơn?', 'Which side of the cable is heavier?')],
              [q('Trôi lên', 'It drifts up'), q('Khối sắt nặng hơn cabin trống nên nó đi xuống.', 'The iron block outweighs an empty cabin, so the block goes down.'), true],
              [q('Đứng yên', 'It stays put'), q('Hai bên có nặng bằng nhau không?', 'Do both sides weigh the same?')],
              [q('Nó thở phào vì được nghỉ, lôi ghế xếp ra nằm đọc báo cho tới khi có người bấm gọi', 'It sighs with relief, gets out a deckchair and reads the paper until somebody presses the button'), q('Cabin có ghế xếp không?', 'Does a cabin own a deckchair?')]
            ],
            q('Vì vậy khi sửa thang, thợ phải khoá cả hai bên.', 'That is why repair crews lock both sides.'),
            { svg: figC1, alt: q('Cabin và khối sắt hai đầu cáp.', 'A cabin and an iron block on one cable.') }) },
          { type: 'chain', title: q('Ba lớp giữ an toàn', 'Three layers of safety'), items: [
              { svg: figRopes, alt: q('Sáu sợi cáp treo một cabin.', 'Six cables holding a cabin.'), text: q('Cabin treo bằng **nhiều sợi cáp thép**. Người ta tính sao cho cáp **dư sức** nhiều lần.', 'The cabin hangs from **several steel cables**, designed with **strength to spare** many times over.') },
              { svg: figGov, alt: q('Bánh xe có hai quả nặng văng ra.', 'A wheel with two weights swinging out.'), text: q('**Bộ hạn tốc** quay theo cabin. Quá nhanh thì **quả nặng văng ra** và bộ này khoá lại.', 'A **speed governor** spins with the cabin. Too fast, and its **weights swing out** and it locks.') },
              { svg: figWedge, alt: q('Hai nêm ép vào thanh ray.', 'Two wedges pressing a rail.'), text: q('Nó kéo **hai cái nêm** dưới gầm cabin kẹp vào **thanh ray**. **Ma sát** làm cabin dừng lại.', 'It pulls **two wedges** under the cabin onto the **rail**. **Friction** brings the cabin to a stop.') }
          ] },
          { type: 'check', question: mc('p10tm-c2', 'explain',
            q('Bộ hãm khẩn cấp hoàn toàn bằng cơ khí, không dùng điện hay máy tính. Người ta cố ý làm vậy. Vì sao?', 'The emergency brake is purely mechanical, with no electricity or computer. That is on purpose. Why?'),
            [
              [q('Cho rẻ', 'To save money'), q('Rẻ có phải là điều quan trọng nhất khi có người bên trong?', 'With people inside, is price what matters most?')],
              [q('Điện làm thang nặng hơn', 'Electricity adds weight'), q('Dòng điện có làm thang nặng thêm không?', 'Does current make it heavier?')],
              [q('Lúc mất điện vẫn phải chạy được', 'It must work in a blackout too'), q('Tai nạn hay đến cùng lúc với sự cố điện.', 'Accidents often come together with power faults.'), true],
              [q('Vì máy tính bận chơi cờ với cái quạt trần ở sảnh, không ai dám làm phiền lúc đang gay cấn', 'The computer is busy playing chess with the lobby fan and nobody dares to interrupt a close game'), q('Máy tính của thang có chơi cờ không?', 'Does a lift computer play chess?')]
            ],
            q('Thiết kế an toàn luôn hỏi: khi mọi thứ hỏng thì sao?', 'Safe design keeps asking: what if everything else fails?'),
            { svg: figC2, alt: q('Tia điện bị gạch chéo.', 'A crossed-out bolt of electricity.') }) },
          { type: 'chain', title: q('Khi có chuyện', 'When things go wrong'), items: [
              { svg: figBrake, alt: q('Bánh xe bị hai má phanh ép.', 'A wheel squeezed by two pads.'), text: q('**Phanh thường** do **lò xo ép sẵn**. Có điện thì phanh mới **nhả**. Mất điện là thang **tự đứng lại**.', 'The **ordinary brake** is **pressed shut by springs**. Power **releases** it. In a blackout the lift **stops by itself**.') },
              { svg: figOtis, alt: q('Người đứng trên sàn, dây phía trên bị cắt.', 'A person on a platform whose rope is cut.'), text: q('Thập niên 1850, **Elisha Otis** đứng trên sàn nâng rồi cho **cắt dây** trước đám đông. Sàn chỉ tụt một chút.', 'In the 1850s **Elisha Otis** stood on a hoist and had the **rope cut** before a crowd. It dropped just a little.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta bỏ qua ma sát và trọng lượng của cáp. Ở toà nhà rất cao, cáp nặng hàng tấn.', 'We ignore friction and the weight of the cables. In very tall buildings those weigh tonnes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai bên dây nặng bao nhiêu, lệch về phía nào, và nếu hỏng thì cái gì giữ lại?', 'Ask: how heavy is each side, which way is it tipped, and what holds on if something fails?') },
        keyPoints: [
          { svg: figPulley, alt: q('Đối trọng giúp kéo cabin lên.', 'The counterweight helps pull the cabin up.'), text: q('Hai bên gần cân nhau.', 'The two sides nearly balance.') },
          { svg: figDiff, alt: q('Motor chỉ lo phần chênh lệch.', 'The motor handles just the difference.'), text: q('Vì vậy tốn ít điện.', 'So it uses little power.') },
          { svg: figWedge, alt: q('Rơi nhanh thì nêm kẹp ray.', 'Fall too fast and wedges grip.'), text: q('Không cần điện.', 'No power is needed.') }
        ],
        links: [
          { lesson: 'p10-work', note: q('Con đã biết công là lực nhân quãng đường, và công suất là công trong mỗi giây. Đối trọng làm lực nhỏ đi nên công của motor cũng nhỏ đi.', 'You know work is force times distance, and power is work each second. A counterweight cuts the force, so the motor’s work shrinks too.') }
        ]
      },
      practice: {
        questions: [
          mc('p10tm-p1', 'find-error',
            q('Bạn nói: “Thang chở mười người lên thì motor phải nâng nguyên cabin cộng mười người.” Nhầm ở đâu?', 'A friend says, “To take ten people up, the motor must lift the whole cabin plus ten people.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đầu dây bên kia đang treo gì?', 'What hangs on the other end?')],
              [q('Phải nói là motor không làm gì', 'It should say it does nothing'), q('Hai bên có luôn cân bằng không?', 'Are the sides always balanced?')],
              [q('Phải nói là người tự bay lên', 'It should say people float'), q('Con có tự bay được không?', 'Can you float?')],
              [q('Khối sắt đã gánh phần lớn trọng lượng, motor chỉ lo phần còn lệch và ma sát', 'The iron block carries most of the weight; the motor deals with what is left over, plus friction'), q('Nhờ vậy motor nhỏ hơn rất nhiều.', 'So a far smaller motor will do.'), true]
            ],
            q('Cần trục xây dựng cũng có khối bê tông ở đuôi, nhưng để khỏi đổ.', 'A tower crane has concrete blocks at its tail as well, but to stop it tipping.'),
            { svg: figP1, alt: q('Cabin chở nhiều người.', 'A cabin full of people.') }),
          mc('p10tm-p2', 'what-if',
            q('Giả sử một thang hỏng rơi thật nhanh. Con nhảy lên đúng lúc sắp chạm đáy thì sao?', 'Suppose a broken lift fell very fast. What if you jumped just before it hit the bottom?'),
            [
              [q('Thoát, không hề gì', 'You are quite safe'), q('Nhảy lên nhanh cỡ nào, còn thang rơi nhanh cỡ nào?', 'How fast is a jump, and how fast is the fall?')],
              [q('Bay lên lại tầng trên', 'You fly back upstairs'), q('Tốc độ của con so với mặt đất hướng về đâu?', 'Which way are you moving relative to the ground?')],
              [q('Gần như vô ích', 'It hardly helps'), q('Con chỉ bớt được vài mét mỗi giây.', 'You take off just a few metres a second.'), true],
              [q('Cả toà nhà sẽ vỗ tay, ban giám khảo giơ bảng mười điểm rồi mời con vào đội tuyển nhảy cao quốc gia', 'The whole building claps, the judges hold up tens and you are invited to join the national high-jump team'), q('Ai kịp ngồi chấm điểm?', 'Who would have time to give marks?')]
            ],
            q('Trong phim hay có cảnh này. Ngoài đời, nhiều lớp an toàn đã chặn từ trước.', 'Films love this scene. In real life several safety layers act long before.'),
            { svg: figP2, alt: q('Người trong cabin đang rơi.', 'A person in a falling cabin.') }),
          mc('p10tm-p3', 'explain',
            q('Khối sắt nặng bằng cabin cộng gần nửa số khách tối đa, không phải cộng đủ. Vì sao chọn mức giữa?', 'The block weighs as much as the cabin plus nearly half a full load, not a whole one. Why choose the middle?'),
            [
              [q('Cho đỡ tốn sắt', 'To save iron'), q('Vậy sao không bỏ luôn khối sắt?', 'Then why not drop it entirely?')],
              [q('Lúc vắng lúc đông, chọn giữa thì phần lệch không bao giờ quá lớn', 'Loads vary; in the middle the difference is never very large'), q('Trống thì lệch về một phía, đầy thì lệch về phía kia.', 'Empty tips one way, full tips the other.'), true],
              [q('Vì giếng thang hẹp', 'The shaft is narrow'), q('Khối nặng hơn có cần rộng hơn nhiều không?', 'Would a heavier block be much wider?')],
              [q('Cho dễ nhớ', 'It is easy to remember'), q('Ai cần nhớ, motor hay người?', 'Who must remember it?')]
            ],
            q('Phần lớn chuyến đi chỉ chở vài người, nên mức này rất tiết kiệm điện.', 'Most trips carry just a few people, so this saves a lot of power.'),
            { svg: figP3, alt: q('Cabin và khối sắt.', 'A cabin and an iron block.') }),
          {
            id: 'p10tm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cabin 1 200 kg chở 600 kg khách, đi lên đều 2 m/s. Khối đối trọng 1 470 kg. Lấy g = 10 m/s², bỏ qua ma sát. Motor cần công suất bao nhiêu kilôoát?', 'A 1 200 kg cabin carries 600 kg of people up at a steady 2 m/s. The counterweight is 1 470 kg. With g = 10 m/s² and no friction, how many kilowatts must the motor give?'),
            figure: { svg: figP4, alt: q('Motor điện.', 'An electric motor.') },
            answer: 6.6, tolerance: 0, unit: q('kW', 'kW'),
            commonErrors: [
              { value: 36, feedback: q('Con quên khối ở đầu dây bên kia.', 'You forgot the block on the other end.') },
              { value: 3.3, feedback: q('Đó mới là lực. Công suất còn cần gì nữa?', 'That is just the force. What else does power need?') }
            ],
            wrongFeedback: q('Hai bên dây lệch nhau bao nhiêu kilôgam?', 'By how many kilograms do the two sides differ?'),
            hint: q('Tìm phần lệch, đổi ra lực, rồi nhân với tốc độ.', 'Find the difference, turn it into a force, then multiply by the speed.'),
            explain: q('Không có đối trọng, motor phải mạnh gấp hơn năm lần.', 'Without the counterweight the motor would need to be over five times as strong.')
          },
          {
            id: 'p10tm-p5', type: 'order', kind: 'predict',
            prompt: q('Khi cabin lao xuống quá nhanh, bộ an toàn làm gì? Xếp thứ tự.', 'When a cabin rushes down too fast, what does the safety system do? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cabin vượt tốc độ cho phép', 'The cabin passes the speed limit') },
              { text: q('Hai quả nặng quay văng ra xa', 'The spinning weights swing outwards') },
              { text: q('Bộ hạn tốc giữ chặt sợi dây của nó', 'The governor grips its rope') },
              { text: q('Dây kéo nêm kẹp vào ray', 'The rope pulls the wedges onto the rails') }
            ],
            wrongFeedback: q('Cái gì phát hiện ra tốc độ?', 'What notices the speed?'),
            hint: q('Quá tốc, văng ra, giữ dây, kẹp ray.', 'Too fast, swing out, grip the rope, clamp.'),
            explain: q('Càng bị kéo xuống, nêm càng ép chặt vào ray.', 'The harder the pull down, the tighter the wedges bite.')
          },
          mc('p10tm-p6', 'compute',
            q('Cabin và khách nặng hơn đối trọng 250 kg. Thang lên cao 24 m, g = 9,8 m/s². Bỏ qua ma sát, motor làm công bao nhiêu?', 'The cabin and its people outweigh the counterweight by 250 kg. The lift rises 24 m, with g = 9.8 m/s². Ignoring friction, how much work does the motor do?'),
            [
              [q('58,8 kJ', '58.8 kJ'), q('Trọng lượng của phần lệch nhân với độ cao.', 'The weight of the difference times the height.'), true],
              [q('2,45 kJ', '2.45 kJ'), q('Con chưa dùng tới độ cao.', 'You have not used the height.')],
              [q('588 kJ', '588 kJ'), q('Một kilôjun là bao nhiêu jun?', 'How many joules are in a kilojoule?')],
              [q('5,88 kJ', '5.88 kJ'), q('Kiểm lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Chừng đó chỉ bằng năng lượng của vài hạt đậu phộng.', 'That is about the energy in a few peanuts.'),
            { svg: figP6, alt: q('Cabin đi lên.', 'A cabin going up.') })
        ]
      },
      apply: {
        intro: q('Kẹt thang với một bà cụ, chiếc bập bênh, và người bạn sợ phim.', 'Stuck with an old lady, a seesaw and a friend scared by a film.'),
        questions: [
          mc('p10tm-a1', 'real-world',
            q('Thang dừng giữa hai tầng, đèn chập chờn. Trong thang có Nam và một bà cụ đang hoảng. Nam nên làm gì?', 'The lift stops between floors and the lights flicker. Nam is inside with an old lady who is panicking. What should Nam do?'),
            [
              [q('Bấm chuông, báo số thang, trấn an bà rồi chờ thợ cứu hộ', 'Press the alarm, give the lift number, calm her and wait for the crew'), q('Trong cabin luôn có không khí. Ở yên là an toàn nhất.', 'A cabin always has air. Staying put is safest.'), true],
              [q('Cạy cửa chui ra', 'Force the doors and climb out'), q('Nếu thang chạy lại lúc con đang chui thì sao?', 'What if it moves while you are halfway?')],
              [q('Trèo lên nóc như trong phim', 'Climb on the roof as in films'), q('Trên nóc có gì để giữ con lại?', 'What would hold you up there?')],
              [q('Mở tiệc tại chỗ, thu vé vào cửa và tuyên bố đây là tầng mười hai rưỡi, thủ đô của nước Thang Máy', 'Throw a party, sell tickets and declare this to be floor twelve and a half, capital of Liftland'), q('Người ở ngoài có biết con bị kẹt không?', 'Do people outside know you are stuck?')]
            ],
            q('Có người khó thở hay đau ngực thì nói ngay với người trực hoặc gọi 115. Thang dừng gần tầng cũng đừng tự nhảy ra.', 'If anyone struggles to breathe or has chest pain, say so at once or call 115. Even close to a floor, do not jump out.'),
            { svg: figA1, alt: q('Cửa thang máy đóng kín.', 'Closed lift doors.') }),
          mc('p10tm-a2', 'connect',
            q('Hai bạn nặng gần bằng nhau ngồi bập bênh. Chỉ cần nhún chân một cái là lên cao. Giống điều gì trong bài?', 'Two friends of nearly the same weight sit on a seesaw. One little push of the feet and up you go. What in the lesson is this like?'),
            [
              [q('Nhiều sợi cáp', 'Several cables'), q('Bập bênh có mấy sợi dây?', 'How many ropes has a seesaw?')],
              [q('Nêm kẹp vào ray', 'Wedges gripping rails'), q('Có ai đang phanh không?', 'Is anyone braking?')],
              [q('Quả nặng văng ra', 'Weights swinging out'), q('Có gì đang quay nhanh không?', 'Is anything spinning fast?')],
              [q('Hai phía gần cân nhau, nên thêm một lực nhỏ là đủ để chuyển động', 'The two sides nearly balance, so a small extra force is enough to move'), q('Bạn này xuống thì giúp bạn kia lên.', 'One going down helps the other up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bập bênh quay quanh trục, còn cabin thì chạy thẳng hàng chục tầng.', 'The picture breaks at one point: a seesaw turns about a pivot, while a cabin runs straight for dozens of floors.'),
            { svg: figA2, alt: q('Bập bênh có hai người.', 'A seesaw with two people.') }),
          {
            id: 'p10tm-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà ngoại ở tầng hai mươi. Bạn con coi phim xong sợ đứt cáp, đòi leo bộ. Con nói gì?', 'Gran lives on the twentieth floor. After a film your friend fears the cable will snap and wants to climb all the stairs. What do you say?'),
            figure: { svg: figA3, alt: q('Toà nhà cao tầng.', 'A tall building.') },
            points: [
              q('Thang treo bằng nhiều sợi cáp, không phải một sợi.', 'A lift hangs from several cables, not one.'),
              q('Rơi nhanh quá thì bộ hãm tự kẹp vào ray.', 'If it falls too fast, the brake grips the rails by itself.'),
              q('Vẫn sợ thì leo vài tầng cho quen, không cười bạn.', 'Still scared? Walk a few floors first; do not laugh at them.')
            ],
            model: q('Con nói: “Phim nó cắt cáp cái phựt cho gay cấn thôi. Thang thật treo mấy sợi lận, sợi nào cũng dư sức. Mà lỡ tuột thì có cái nêm nó cắn vô thanh ray, đứng khựng liền. Mày còn sợ thì mình đi thử ba tầng trước, tao nắm tay cho.”', 'I say, “Films snap the cable just for the thrill. A real lift hangs from several, and each one is strong enough and more. And if it did slip, wedges bite the rails and it stops dead. If you are still scared, let us try three floors first. I will hold your hand.”'),
            explain: q('Leo thang bộ cũng tốt cho sức khoẻ, miễn là vì thích chứ không vì sợ.', 'Stairs are good for you too, as long as you take them for fun and not from fear.')
          }
        ],
        mission: q('Lần tới đi thang máy, tìm nút chuông, số thang và biển ghi tải trọng. Thang đó chở tối đa mấy người, bao nhiêu kilôgam?', 'Next time you ride a lift, find the alarm button, the lift number and the load plate. How many people and kilograms can it take?')
      },
      review: {
        cards: [
          { id: 'p10tm-r1', front: q('Khối sắt ở đầu cáp kia gọi là gì?', 'What is the block at the other end called?'), back: q('Đối trọng.', 'The counterweight.') },
          { id: 'p10tm-r2', front: q('Motor phải kéo bao nhiêu?', 'How much must the motor pull?'), back: q('Phần chênh giữa hai bên, cộng ma sát.', 'The difference between the sides, plus friction.') },
          { id: 'p10tm-r3', front: q('Cái gì phát hiện thang rơi quá nhanh?', 'What detects that a lift falls too fast?'), back: q('Bộ hạn tốc.', 'The speed governor.') },
          { id: 'p10tm-r4', front: q('Mất điện thì phanh thế nào?', 'What does the brake do in a blackout?'), back: q('Lò xo tự ép phanh lại.', 'Springs press it shut.') },
          { id: 'p10tm-r5', front: q('Bị kẹt trong thang thì làm gì?', 'What if you are stuck in a lift?'), back: q('Bấm chuông, ở yên trong cabin, chờ người có nghề.', 'Press the alarm, stay inside and wait for trained people.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
