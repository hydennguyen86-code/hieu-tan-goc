/* Lesson: p10-woodpecker — Chim gõ kiến: gia tốc khi dừng gấp, F = ma, áp suất theo kích thước (Vật lí 10, động lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-woodpecker/knock-lab'].model, D = M.draw;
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
  var HB = '<path d="M60,58 Q62,32 90,30 Q118,32 120,56 L156,64 L120,74 Q112,96 88,94 Q60,90 60,58 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>';
  var EYE = '<circle cx="100" cy="54" r="5" fill="' + INK + '"/>';
  var figHook = q2('<g transform="translate(-6 0)">' + HB + EYE + '</g>' + rect(154, 20, 12, 88, '#92400e', 2));

  /* learning part 1 */
  var figSwing = mid('<g transform="translate(0 6)">' + HB + EYE + '</g>' + path('M58,16 H140 M130,7 L141,16 L130,25', BL, 5));
  var figStop = mid(path('M58,20 V104 H154', INK, 4) + path('M58,36 H112 L118,100 H152', RD, 6));
  var figForce = mid(ball(82, 62, 26, '#f9a8d4') + path('M116,62 H154 M145,52 L155,62 L145,72', RD, 7));

  /* learning part 2 */
  var figFoam = mid(rect(60, 34, 34, 56, GY, 3) + rect(98, 34, 26, 56, YL, 10) + rect(128, 24, 22, 78, '#92400e', 2));
  var figDots = mid('<g transform="translate(0 0)">' + HB + '</g>' + ball(98, 54, 7, GN) + ball(140, 64, 7, BL));

  /* learning part 3 */
  var figSame = mid(path('M58,20 V104 H154', INK, 4) + path('M62,36 H110 L116,98 H150', GN, 9) + path('M62,36 H110 L116,98 H150', BL, 3));
  var figBrain = mid(ball(76, 60, 8, '#f9a8d4') + '<path d="M104,60 Q104,26 132,28 Q158,32 154,62 Q152,92 128,92 Q104,90 104,60 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>');
  var figScale = mid(rect(64, 72, 22, 22, SB, 2) + rect(108, 50, 44, 44, SB, 2) + path('M130,50 V94 M108,72 H152', INK, 3));

  /* questions */
  var figC1 = q2(rect(72, 36, 44, 24, GY, 3) + rect(86, 60, 14, 46, '#92400e', 2) + rect(116, 34, 18, 28, YL, 7));
  var figC2 = q2(rect(60, 36, 58, 46, GY, 5) + ball(136, 58, 15, SB) + path('M66,92 L58,106 M112,92 L120,106', DG, 5));
  var figP1 = q2('<g transform="translate(0 0)">' + HB + EYE + '</g>');
  var figP2 = q2(ball(74, 84, 14, '#fca5a5') + ball(126, 66, 28, '#fca5a5'));
  var figP3 = q2('<path d="M62,78 Q62,32 104,32 Q146,32 146,78 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>' + rect(56, 78, 98, 12, DG, 4));
  var figP4 = q2(ball(104, 64, 34, WH) + path('M104,64 V42 M104,64 L120,74', INK, 5) + rect(97, 16, 14, 10, DG, 2));
  var figP5 = ABC;
  var figP6 = q2(ball(104, 62, 18, '#f9a8d4') + path('M130,62 H154 M146,53 L155,62 L146,71', RD, 6));
  var figA1 = q2(ball(82, 84, 17, WH) + ball(130, 84, 17, WH) + path('M82,84 L98,56 H124 L130,84 M98,56 L106,84 M94,48 H104', BL, 4));
  var figA2 = q2('<path d="M58,82 H78 L74,102 H62 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/><path d="M98,34 H146 L136,102 H108 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA3 = q2(rect(110, 20, 40, 88, '#92400e', 2) + ball(76, 58, 16, SK));
  var figSummary = figBrain;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-woodpecker',
    version: 1,
    minutes: 45,
    summary: q('Đầu gõ kiến dừng gấp như cây búa cứng, không có đệm. Não nó nhỏ và nhẹ nên lực trên mỗi phần diện tích vẫn nhỏ.', 'A woodpecker’s head stops like a stiff hammer, with no cushion. Its brain is so small and light that the force per area stays low.'),
    terms: [q('gia tốc', 'acceleration'), q('lực', 'force'), q('áp suất', 'pressure'), q('chấn động não', 'concussion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghĩa Miền Tây', verified: '2026-12-27', title: q('Vì sao gõ kiến không nhức đầu? (có thể theo cách giải thích cũ)', 'Why no headache? (Vietnamese; may give the older explanation)'), url: 'https://www.youtube.com/watch?v=IbEtOGJf7n4' },
      { kind: 'video', lang: 'en', source: 'Hidden Science', verified: '2026-12-27', title: q('Không phải nhờ miếng đệm (tiếng Anh)', 'Why woodpeckers do not get concussions: it is not a cushion'), url: 'https://www.youtube.com/watch?v=92L-PSEEt5I' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay Nam cụng trán vào cạnh tủ, nổ đom đóm mắt, sưng một cục. Ngồi chườm đá ngoài hiên, Nam nghe “cốc cốc cốc”. Trên cây, một con gõ kiến đập mỏ vào thân gỗ như máy khoan. Nó đập xong, rỉa lông, rồi đập tiếp.', 'This morning Nam bumped his forehead on a cupboard, saw stars and grew a lump. Sitting on the porch with an ice pack, Nam hears “knock-knock-knock”. Up a tree, a woodpecker drums on the trunk like a drill. It stops, preens, and starts again.'),
        prompt: q('Vì sao con chim không bị chấn động não?', 'Why does the bird not get concussion?'),
        figure: { svg: figHook, alt: q('Chim gõ kiến bên thân cây.', 'A woodpecker by a trunk.') },
        options: [
          { text: q('Sọ nó có lớp đệm xốp', 'Its skull has a spongy cushion') },
          { text: q('Thật ra nó gõ rất nhẹ', 'It really taps very softly') },
          { text: q('Não nó nhỏ xíu và nhẹ hều', 'Its brain is tiny and very light') }
        ],
        answer: 2,
        reveal: q('Não nó nhỏ xíu và nhẹ hều. Nhiều người từng tin rằng sọ gõ kiến là miếng đệm. Năm 2022, các nhà khoa học quay phim thật chậm và thấy không phải vậy: đầu chim cứng như cây búa. Cái cứu nó là kích thước của bộ não.', 'Its brain is tiny and very light. Many people believed the skull was a cushion. In 2022 scientists filmed it in extreme slow motion and found otherwise: the head is as stiff as a hammer. What saves the bird is the size of its brain.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-woodpecker/knock-lab',
        tasks: [
          { id: 'p10gk-t1', auto: true, text: q('Mở Cụng nhẹ hay nặng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Soft or hard knock. Get 4 cases right on the first guess.') },
          { id: 'p10gk-t2', auto: true, text: q('Mở Giữ cái đầu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Look after your head. Get 4 cases right on the first guess.') },
          { id: 'p10gk-t3', auto: false, text: q('Thả một quả trứng luộc xuống gối, rồi xuống đĩa từ cùng độ cao một gang tay. Lần nào vỏ nứt? Ghi lại rồi đánh dấu.', 'Drop a boiled egg on a pillow, then on a plate, from one hand-span up each time. When does the shell crack? Note it and tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một cú gõ', 'One peck'), items: [
              { svg: figSwing, alt: q('Đầu chim lao tới.', 'A head rushing forward.'), text: q('**Cơ cổ** vung cái đầu tới trước, đạt vài mét mỗi giây ngay trước khi chạm.', '**Neck muscles** swing the head forward, reaching several metres a second just before contact.') },
              { svg: figStop, alt: q('Đồ thị tốc độ rơi thẳng xuống.', 'A speed graph dropping sharply.'), text: q('Mỏ chạm gỗ, tốc độ về 0 trong **vài phần nghìn giây**. Đó là một **gia tốc** cực lớn.', 'The beak meets wood and speed drops to 0 in **a few thousandths of a second**. That is a huge **acceleration**.') },
              { svg: figForce, alt: q('Một bộ não và mũi tên lực.', 'A brain and a force arrow.'), text: q('Muốn não dừng theo, sọ phải **đẩy** nó một lực **F = ma**. Lực ấy ép mô não.', 'To stop the brain too, the skull must **push** it with a force **F = ma**. That force squeezes brain tissue.') }
          ] },
          { type: 'check', question: mc('p10gk-c1', 'predict',
            q('Chú thợ bọc miếng mút dày lên đầu búa cho “êm tay”, rồi đóng đinh như thường. Cây đinh sẽ thế nào?', 'A carpenter wraps thick foam round the hammer head to make it “comfy”, then hits a nail as usual. What does the nail do?'),
            [
              [q('Vào nhanh hơn', 'Goes in faster'), q('Mút lún thì búa dừng gấp hay từ từ?', 'Foam sinks. Is the stop sudden or slow?')],
              [q('Vào ít hơn hẳn', 'Goes in much less'), q('Búa dừng từ từ nên lực lên đinh nhỏ.', 'A slow stop gives a small force on the nail.'), true],
              [q('Vào y như cũ', 'Goes in just the same'), q('Năng lượng làm mút lún lấy ở đâu ra?', 'Where does the energy that squashes foam come from?')],
              [q('Cây đinh ngủ quên trên miếng mút êm quá, chú phải pha cà phê bưng tới tận nơi để đánh thức', 'The nail dozes off on the lovely soft foam and has to be woken with a cup of coffee brought to its bed'), q('Đinh có biết ngủ không?', 'Can nails fall asleep?')]
            ],
            q('Dụng cụ dùng để đập thì cần cứng.', 'A tool made for striking should be stiff.'),
            { svg: figC1, alt: q('Cây búa có miếng mút ở đầu.', 'A hammer with foam on its head.') }) },
          { type: 'chain', title: q('Kiểm tra một niềm tin cũ', 'Testing an old belief'), items: [
              { svg: figFoam, alt: q('Khối đệm vàng giữa hai vật.', 'A yellow pad between two things.'), text: q('Trước đây người ta nghĩ có **xương xốp** giữa mỏ và não **lún xuống**, làm cú dừng dài ra.', 'People used to think **spongy bone** between beak and brain **sank in** and stretched out the stop.') },
              { svg: figDots, alt: q('Đầu chim có hai chấm màu.', 'A bird’s head with two dots.'), text: q('Các nhà khoa học **quay phim thật chậm**, theo dõi một điểm trên **mỏ** và một điểm gần **mắt**.', 'Scientists **filmed in extreme slow motion**, tracking one point on the **beak** and one near the **eye**.') }
          ] },
          { type: 'check', question: mc('p10gk-c2', 'explain',
            q('Nếu hộp sọ chim đúng là một miếng đệm, thì trên phim quay chậm, hai chấm ở mỏ và ở mắt phải thế nào? Vì sao?', 'If the bird’s skull really were a cushion, what should slow-motion film show for the dots on the beak and by the eye, and why?'),
            [
              [q('Cả hai biến mất', 'Both vanish'), q('Cú gõ có xoá được mực không?', 'Does a peck wipe off ink?')],
              [q('Chấm ở mỏ bay lên trời', 'The beak dot flies up'), q('Chấm được dán vào đâu?', 'What is that dot stuck to?')],
              [q('Mắt dừng trễ hơn mỏ, vì đệm phải lún', 'The eye stops later, as a cushion must sink'), q('Lún xuống thì phần phía sau còn đi thêm một đoạn.', 'As it sinks, the part behind travels a little more.'), true],
              [q('Hai chấm cãi nhau xem ai nổi tiếng hơn trên phim, rồi mỗi chấm đòi một chiếc xe hơi riêng', 'The dots argue over who is the bigger film star, and each demands a private car with a driver'), q('Chấm mực có đòi xe không?', 'Do ink dots ask for cars?')]
            ],
            q('Một ý hay là ý có thể kiểm tra được như vậy.', 'A good idea is one you can test like this.'),
            { svg: figC2, alt: q('Máy quay phim.', 'A film camera.') }) },
          { type: 'chain', title: q('Kết quả bất ngờ', 'A surprising result'), items: [
              { svg: figSame, alt: q('Hai đường đồ thị trùng nhau.', 'Two graph lines that overlap.'), text: q('Hai điểm **dừng gần như cùng lúc**. Không có miếng đệm nào: đầu chim là **cây búa cứng**.', 'The two points **stop almost together**. There is no cushion: the head is a **stiff hammer**.') },
              { svg: figBrain, alt: q('Bộ não nhỏ xíu cạnh bộ não lớn.', 'A tiny brain beside a large one.'), text: q('Não chim **nhỏ hơn não người khoảng 700 lần**. Khối lượng ít nên **lực cần để dừng cũng ít**.', 'The brain is **about 700 times smaller than ours**. With little mass, **little force is needed** to stop it.') },
              { svg: figScale, alt: q('Ô vuông nhỏ và ô vuông gấp đôi.', 'A small square and one twice as wide.'), text: q('Vật nhỏ đi thì **khối lượng giảm nhanh hơn diện tích**. Vì vậy **áp suất** trong não nhỏ cũng nhỏ.', 'As things shrink, **mass falls faster than area**. So the **pressure** inside a small brain is small.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi não như một khối đều. Não thật còn bị xoay và kéo, nên chấn thương phức tạp hơn.', 'We treat the brain as a uniform block. Real brains also twist and stretch, so injury is more complex.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tốc độ mất đi bao nhiêu, trong bao lâu, khối lượng nào phải dừng, trên diện tích nào?', 'Ask: how much speed is lost, in what time, which mass must stop, and over what area?') },
        keyPoints: [
          { svg: figStop, alt: q('Dừng càng gấp, gia tốc càng lớn.', 'The sharper the stop, the larger the acceleration.'), text: q('Vì vậy nệm và xốp đỡ được đầu.', 'That is why mats and foam help.') },
          { svg: figSame, alt: q('Đầu gõ kiến cứng, không có đệm.', 'The head is stiff, with no cushion.'), text: q('Nhờ vậy nó khoét gỗ giỏi.', 'That makes it a fine chisel.') },
          { svg: figBrain, alt: q('Não nhỏ thì áp suất nhỏ.', 'A small brain feels little pressure.'), text: q('Não người thì không như vậy.', 'Ours is another story.') }
        ],
        links: [
          { lesson: 'p10-momentum', note: q('Con đã biết dừng nhanh hay chậm thì lực khác nhau, như túi khí trong xe. Ở đây có thêm một yếu tố: kích thước của vật phải dừng.', 'You know that a quick or slow stop changes the force, as with airbags. Here one more thing matters: the size of what must stop.') }
        ]
      },
      practice: {
        questions: [
          mc('p10gk-p1', 'find-error',
            q('Bạn nói: “Chim gõ kiến không sao vì sọ nó mềm như mút.” Nhầm ở đâu?', 'A friend says, “Woodpeckers are fine because their skulls are soft as foam.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mút có đóng được đinh không?', 'Can foam drive a nail?')],
              [q('Phải nói là sọ nó rỗng, không có não', 'It should say the skull is empty'), q('Không não thì ai điều khiển cái cổ?', 'Then what steers the neck?')],
              [q('Phải nói là nó gõ nhẹ', 'It should say it taps softly'), q('Gõ nhẹ thì gỗ có vỡ không?', 'Would a soft tap chip wood?')],
              [q('Phần đầu chim khá cứng, dừng gần như cùng lúc với mỏ; não nhỏ mới là điều giúp nó', 'The head is quite stiff and stops almost with the beak; it is the small brain that helps'), q('Đệm mềm thì mỏ khoét gỗ dở đi.', 'A soft cushion would make it a poor chisel.'), true]
            ],
            q('Ý “sọ là đệm” từng có trong nhiều sách, tới khi có người đo lại.', 'The cushion idea was in many books until someone measured.'),
            { svg: figP1, alt: q('Đầu chim gõ kiến.', 'A woodpecker’s head.') }),
          mc('p10gk-p2', 'what-if',
            q('Giả sử có con gõ kiến to gấp đôi về mọi chiều, dừng gấp y như vậy. Áp suất trong não nó ra sao?', 'Suppose a woodpecker were twice as big in every direction and stopped just as sharply. What about the pressure in its brain?'),
            [
              [q('Giảm một nửa', 'Halved'), q('Khối lượng não tăng hay giảm?', 'Is there more brain or less?')],
              [q('Không đổi', 'Unchanged'), q('Khối lượng và diện tích có tăng bằng nhau không?', 'Do mass and area grow equally?')],
              [q('Tăng gấp đôi', 'Doubled'), q('Khối lượng gấp 8, diện tích đỡ mới gấp 4.', 'Eight times the mass on four times the area.'), true],
              [q('Con chim to quá, không cây nào chịu nổi, nên nó phải xin vào làm máy khoan ở công trường', 'It is so big that no tree can bear it, so it applies for a job as a drill on a building site'), q('Câu này hỏi về não hay về việc làm?', 'Is this about brains or jobs?')]
            ],
            q('Vì vậy không thể có con gõ kiến to bằng con người.', 'So a woodpecker the size of a person could not work.'),
            { svg: figP2, alt: q('Một con nhỏ và một con to.', 'A small one and a big one.') }),
          mc('p10gk-p3', 'explain',
            q('Nón bảo hiểm có lớp xốp dày, còn đầu gõ kiến thì không có gì giống vậy. Vì sao hai bên khác nhau?', 'A helmet has thick foam, while a woodpecker’s head has nothing like it. Why the difference?'),
            [
              [q('Chim không có tiền mua', 'Birds cannot afford it'), q('Đầu chim lớn lên hay đi mua?', 'Is a head grown or bought?')],
              [q('Nón cần làm cú dừng dài ra, mỏ thì cần dừng thật gấp để làm vỡ gỗ', 'A helmet must stretch out the stop; a beak must stop sharply to break wood'), q('Hai việc ngược nhau nên cấu tạo ngược nhau.', 'Opposite jobs call for opposite designs.'), true],
              [q('Xốp làm chim bị nóng', 'Foam would be too hot'), q('Nóng có phải điều quyết định cú gõ không?', 'Does heat decide how it pecks?')],
              [q('Chim bay nên không cần', 'It flies, so no need'), q('Lúc gõ nó có đang bay không?', 'Is it flying while it pecks?')]
            ],
            q('Xốp trong nón bị bẹp để đổi lấy cái đầu, nên chỉ dùng được một lần va.', 'Helmet foam is crushed to save the head, so it works for one crash.'),
            { svg: figP3, alt: q('Nón bảo hiểm.', 'A helmet.') }),
          {
            id: 'p10gk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đầu chim đang lao tới với tốc độ 7 m/s thì dừng hẳn trong 2 ms. Độ lớn gia tốc gấp bao nhiêu lần g? Lấy g = 10 m/s².', 'The head is moving at 7 m/s and stops dead in 2 ms. How many times g is the size of the acceleration? Take g = 10 m/s².'),
            figure: { svg: figP4, alt: q('Đồng hồ bấm giờ.', 'A stopwatch.') },
            answer: 350, tolerance: 0, unit: q('lần g', 'times g'),
            commonErrors: [
              { value: 3500, feedback: q('Đó là gia tốc. Đề hỏi gấp mấy lần g.', 'That is the acceleration. The question asks how many g.') },
              { value: 3.5, feedback: q('Một giây có bao nhiêu mili giây?', 'How many milliseconds are in a second?') }
            ],
            wrongFeedback: q('Đổi mili giây ra giây trước.', 'Change milliseconds to seconds first.'),
            hint: q('Lấy tốc độ chia cho thời gian, rồi chia tiếp cho g.', 'Divide speed by time, then divide by g.'),
            explain: q('Phi công lái máy bay chiến đấu chịu cỡ 9 lần g, nhưng kéo dài nhiều giây.', 'A fighter pilot bears about 9 g, though for many seconds.')
          },
          {
            id: 'p10gk-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú gõ diễn ra thế nào? Xếp thứ tự.', 'How does one peck go? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cơ cổ vung đầu tới trước', 'Neck muscles swing the head forward') },
              { text: q('Mũi mỏ chạm vào gỗ', 'The beak tip meets the wood') },
              { text: q('Đầu dừng gấp, dăm gỗ văng ra', 'The head stops dead and chips fly') },
              { text: q('Chim ngửa đầu ra lấy đà', 'It draws its head back for the next') }
            ],
            wrongFeedback: q('Phải chạm rồi mới dừng, đúng không?', 'It must touch before it stops, right?'),
            hint: q('Vung, chạm, dừng, lùi.', 'Swing, touch, stop, back.'),
            explain: q('Chim lặp lại vòng này hàng nghìn lần mỗi ngày.', 'The bird repeats this thousands of times a day.')
          },
          mc('p10gk-p6', 'compute',
            q('Não chim nặng 2,5 g. Khi dừng, gia tốc của não là 4 000 m/s². Hộp sọ phải đẩy não một lực bao nhiêu?', 'A bird’s brain has a mass of 2.5 g. As it stops, its acceleration is 4 000 m/s². With what force must the skull push on it?'),
            [
              [q('10 N', '10 N'), q('Con đã đổi gam ra kilôgam.', 'You changed grams to kilograms.'), true],
              [q('10 000 N', '10 000 N'), q('Khối lượng đang tính bằng đơn vị gì?', 'What unit is the mass in?')],
              [q('100 N', '100 N'), q('Một gam bằng mấy phần của kilôgam?', 'What fraction of a kilogram is one gram?')],
              [q('1 N', '1 N'), q('Kiểm lại một chữ số không.', 'Check one of the zeros.')]
            ],
            q('Não người nặng cỡ 1,4 kg, cùng cú dừng ấy lực sẽ lên tới hàng nghìn niutơn.', 'A human brain is about 1.4 kg; the same stop would need thousands of newtons.'),
            { svg: figP6, alt: q('Bộ não nhỏ và mũi tên lực.', 'A small brain and a force arrow.') })
        ]
      },
      apply: {
        intro: q('Một cú té xe, cái ly tí hon, và lời thách húc đầu vào cửa.', 'A bicycle fall, a tiny cup and a dare to head-butt a door.'),
        questions: [
          mc('p10gk-a1', 'real-world',
            q('Em Nam té xe đạp, nón bảo hiểm nứt. Lát sau em ói hai lần, nói lộn xộn, chỉ muốn ngủ. Nam làm gì?', 'Nam’s little brother falls off his bike and cracks his helmet. Soon he vomits twice, talks muddled and wants to sleep. What should Nam do?'),
            [
              [q('Gọi người lớn và 115 ngay, để em nằm yên, ở cạnh em', 'Call an adult and 115 now, keep him still and stay with him'), q('Ói, lú lẫn, buồn ngủ lạ thường là dấu hiệu não bị tổn thương.', 'Vomiting, confusion and odd sleepiness can mean brain injury.'), true],
              [q('Cho em ngủ một giấc', 'Let him sleep it off'), q('Nếu em nặng dần lên thì ai biết?', 'Who would notice if he got worse?')],
              [q('Cho uống thuốc đau đầu rồi đạp tiếp', 'Give a painkiller and ride on'), q('Thuốc có chữa được chảy máu trong đầu không?', 'Can a pill stop bleeding in the skull?')],
              [q('Bảo em ra gốc cây học hỏi kinh nghiệm của chim gõ kiến, học xong thì viết một bài thu hoạch', 'Send him to a tree to learn from a woodpecker and then write a full report on what he found out'), q('Đầu em với đầu chim có giống nhau không?', 'Is his head like a bird’s?')]
            ],
            q('Dù không có dấu hiệu gì, cụng đầu mạnh vẫn phải nói cho người lớn biết và để ý suốt ngày hôm đó.', 'Even with no signs, tell an adult about any hard knock and keep watch that day.'),
            { svg: figA1, alt: q('Chiếc xe đạp.', 'A bicycle.') }),
          mc('p10gk-a2', 'connect',
            q('Cái ly đồ chơi tí hon bằng sứ rớt khỏi bàn thì không sao. Bình hoa lớn cũng bằng sứ, rớt cùng độ cao, thì vỡ. Giống điều gì trong bài?', 'A tiny china toy cup falls off the table and is fine. A big china vase falls from the same height and smashes. What in the lesson is this like?'),
            [
              [q('Bọc mút vào đầu búa', 'Foam on a hammer'), q('Có miếng đệm nào ở đây không?', 'Is there any padding here?')],
              [q('Quay phim chậm', 'Slow-motion film'), q('Đây là cách đo hay là nguyên nhân?', 'Is that a way to measure or a cause?')],
              [q('Cơ cổ vung đầu', 'Neck muscles swinging'), q('Có ai ném cái ly không?', 'Did anyone throw the cup?')],
              [q('Thứ nhỏ có ít khối lượng dồn lên mỗi chỗ, nên chịu va đập giỏi hơn', 'Small things put less mass on each spot, so they take knocks better'), q('Kích thước tự nó đã là một sự bảo vệ.', 'Size itself is a kind of protection.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đồ sứ vỡ vì vết nứt lan ra, còn não thì mềm và bị kéo, bị ép.', 'The picture breaks at one point: china fails as cracks spread, while a brain is soft and gets stretched and squeezed.'),
            { svg: figA2, alt: q('Ly nhỏ và bình lớn.', 'A tiny cup and a big vase.') }),
          {
            id: 'p10gk-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thách: “Gõ kiến gõ cả ngày có sao đâu. Đố mày húc đầu vào cửa mười cái!” Con nói gì?', 'A friend dares you: “Woodpeckers do it all day and they are fine. I dare you to head-butt the door ten times!” What do you say?'),
            figure: { svg: figA3, alt: q('Cánh cửa gỗ.', 'A wooden door.') },
            points: [
              q('Não mình nặng hơn não chim hàng trăm lần, chịu va kém hơn nhiều.', 'Our brains are hundreds of times heavier and cope far worse.'),
              q('Chấn động não có thể gây đau đầu, quên, học khó cả tháng trời.', 'Concussion can bring headaches and trouble learning for weeks.'),
              q('Từ chối lời thách không phải là hèn.', 'Saying no to a dare is not cowardly.')
            ],
            model: q('Con nói: “Con chim đó não bằng hột đậu. Não tao nặng hơn cả ký, đập vô là nó dội trong sọ, có khi nhức đầu cả tháng, thi rớt luôn. Mày thích thì mình lấy búa cao su gõ thử miếng gỗ, coi ai đục nhanh hơn. Đầu thì để dành.”', 'I say, “That bird has a brain like a bean. Mine weighs over a kilo; it would slosh in my skull and I might have headaches for a month and flunk my tests. If you like, let us get a mallet and see who chips wood faster. Heads are for keeping.”'),
            explain: q('Bạn nào cứ ép con làm trò nguy hiểm thì con nên kể với người lớn.', 'If someone keeps pushing you into risky dares, tell an adult.')
          }
        ],
        mission: q('Gập một miếng xốp cũ, bóp nhẹ rồi bóp mạnh tới khi nó bẹp luôn. Nó có phồng lại không? Đó là lý do nón đã va mạnh thì phải thay.', 'Take an old piece of packing foam. Squeeze gently, then hard until it stays flat. Does it spring back? That is why a crashed helmet must be replaced.')
      },
      review: {
        cards: [
          { id: 'p10gk-r1', front: q('Sọ gõ kiến có phải là đệm không?', 'Is a woodpecker’s skull a cushion?'), back: q('Không, nó cứng như búa.', 'No, it is stiff like a hammer.') },
          { id: 'p10gk-r2', front: q('Điều gì bảo vệ não gõ kiến?', 'What protects its brain?'), back: q('Não nhỏ và nhẹ.', 'Being small and light.') },
          { id: 'p10gk-r3', front: q('Vì sao nệm làm cú ngã đỡ đau?', 'Why does a mattress soften a fall?'), back: q('Nó kéo dài thời gian dừng.', 'It makes the stop last longer.') },
          { id: 'p10gk-r4', front: q('Công thức nào cho lực cần để não dừng?', 'Which formula gives the force to stop the brain?'), back: q('F = ma.', 'F = ma.') },
          { id: 'p10gk-r5', front: q('Cụng đầu rồi ói, lú lẫn thì làm gì?', 'A knock, then vomiting and confusion: what now?'), back: q('Gọi 115 ngay.', 'Call 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
