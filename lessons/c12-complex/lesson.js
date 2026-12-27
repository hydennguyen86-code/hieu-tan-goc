/* Lesson: c12-complex — Sơ lược về phức chất (Hoá học 12, Chương 8, Bài 28–29). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-complex/ligand-lab'].model, D = M.draw;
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
  function cup2(x, c) { return tile(x, 36, 54, 66, '#fff') + tile(x, 54, 54, 48, c); }
  function web(x, e, c) { return e.map(function (p) { return path('M' + x + ',62 L' + (x + p[0]) + ',' + (62 + p[1]), INK, 3); }).join('') + e.map(function (p) { return dot(x + p[0], 62 + p[1], 6, '#60a5fa'); }).join('') + dot(x, 62, 10, c || '#f59e0b'); }
  var E4 = [[-26, -22], [26, -22], [-26, 22], [26, 22]], E6 = [[0, -34], [0, 34], [-30, -16], [30, -16], [-30, 16], [30, 16]], E2 = [[-34, 0], [34, 0]];
  function bag(x, c) { return tile(x, 32, 76, 66, '#fff') + dot(x + 22, 54, 8, c) + dot(x + 50, 50, 8, c) + dot(x + 34, 78, 8, c) + dot(x + 60, 76, 8, c); }

  var figHook = card(bag(28, '#2563eb') + go(120, 62, 158, 62, INK) + bag(172, '#f9a8d4') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhat = card(web(70, E6) + sep(136) + big(262, 74, '[Fe(H₂O)₆]²⁺', INK, 29), 126);
  var figPair = card(big(64, 74, 'NH₃', '#2563eb', 32) + dot(108, 54, 5, '#2563eb') + dot(108, 72, 5, '#2563eb') + go(128, 62, 204, 62, '#2563eb') + big(270, 74, 'Cu²⁺', '#b45309', 32), 126);
  var figShape = card(web(66, E2) + sep(132) + web(198, E4) + sep(262) + web(330, E6), 126);

  /* learning part 2 */
  var figWet = card(cup2(50, '#f8fafc') + drop(142, 62) + go(168, 62, 214, 62, INK) + cup2(250, '#7dd3fc'), 126);
  var figSwap = card(cup2(34, '#7dd3fc') + big(142, 74, 'NH₃', INK, 28) + go(182, 62, 224, 62, INK) + cup2(256, '#1e3a8a'), 126);
  var figSilver = card(big(68, 74, 'AgCl', INK, 30) + sep(122) + big(168, 74, 'NH₃', INK, 28) + go(208, 62, 250, 62, INK) + cup2(290, '#f0f9ff'), 126);

  /* where you meet it */
  var figLife = card(web(56, E4, '#ef4444') + big(130, 74, 'Fe²⁺', INK, 28) + sep(184) + leaf(236, 62) + big(330, 74, 'Mg²⁺', INK, 28), 126);
  var figDrug = card(web(66, E4, '#cbd5e1') + big(150, 74, 'Pt²⁺', INK, 28) + sep(206) + tile(250, 22, 40, 60, '#e0f2fe') + path('M270,82 V104', INK, 4), 126);

  /* questions */
  var figC1 = card(big(66, 74, 'NH₃', INK, 32) + sep(126) + big(190, 74, 'CH₄', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(big(56, 74, 'HCl', INK, 30) + go(104, 62, 140, 62, INK) + cup2(166, '#7dd3fc') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(big(124, 74, '[PtCl₄]²⁻', INK, 34) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(pot(76, 74, '#cbd5e1') + leaf(76, 40) + sep(140) + dot(196, 62, 24, '#a3e635') + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(big(60, 74, 'CO', INK, 34) + sep(112) + web(190, E4, '#ef4444') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(tile(44, 32, 52, 70, '#e0f2fe') + tile(54, 18, 32, 14, '#94a3b8') + sep(132) + web(196, E4, '#cbd5e1') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dot(80, 62, 32, '#ef4444') + sep(148) + big(204, 74, 'O₂', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(30, 24, 84, 78, '#fff7ed') + fire(72, 92, 1.3) + sep(144) + man(182, 40) + man(238, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(dot(110, 62, 24, '#fde68a') + dot(110, 20, 8, '#60a5fa') + dot(152, 62, 8, '#f472b6') + dot(110, 104, 8, '#60a5fa') + dot(68, 62, 8, '#f472b6') + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(44, 26, 44, 76, '#22c55e') + sep(130) + man(186, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(web(80, E6) + sep(150) + big(216, 74, 'NH₃', '#2563eb', 30) + go(258, 62, 296, 62, INK) + big(344, 74, 'Cu²⁺', '#b45309', 28), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-complex',
    version: 1,
    minutes: 45,
    summary: q('Trong phức chất, ion kim loại đứng giữa, các phối tử đứng quanh và góp cặp electron. Đổi phối tử thì đổi màu, đổi tính chất.', 'In a complex, a metal ion stands in the middle while ligands around it share electron pairs. Swap the ligands and the colour and behaviour change.'),
    terms: [q('phức chất', 'complex'), q('phối tử', 'ligand'), q('nguyên tử trung tâm', 'central atom'), q('bát diện', 'octahedral')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 28: Sơ lược về phức chất', 'Grade 12 chemistry: introduction to complexes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UZkNY9PeYms' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Sự tạo thành ion phức (tiếng Anh)', 'Complex Ion Formation'), url: 'https://www.youtube.com/watch?v=QUR3DStK3Ls' }
    ],
    steps: {
      hook: {
        scenario: q('Trong hộp máy ảnh có gói hạt hút ẩm màu xanh lam. Vài tháng sau mở ra, hạt đã thành hồng nhạt. Người thợ đem sấy khô, hạt lại xanh lam như mới.', 'A camera case holds a packet of blue drying beads. Some months later they have turned pale pink. The repairer dries them in an oven and they are blue again, like new.'),
        prompt: q('Vì sao hạt đổi sang hồng?', 'Why did the beads turn pink?'),
        figure: { svg: figHook, alt: q('Gói hạt xanh lam rồi thành hồng.', 'A packet of blue beads turning pink.') },
        options: [
          { text: q('Nước bám quanh ion cobalt', 'Water gathered round cobalt ions') },
          { text: q('Hạt bị một loại mốc hồng phủ', 'Pink mould covered the beads') },
          { text: q('Thuốc nhuộm xanh bị phai dần', 'The blue dye slowly faded') }
        ],
        answer: 2,
        reveal: q('Hạt có tẩm CoCl₂. Lúc khô, quanh ion cobalt là Cl⁻, cho màu xanh lam. Khi ẩm, sáu phân tử nước vào thay, thành [Co(H₂O)₆]²⁺ màu hồng. Sấy nóng, nước bay đi, Cl⁻ quay lại. Muối cobalt độc, không cho em bé cầm chơi.', 'The beads carry CoCl₂. When dry, cobalt ions have Cl⁻ around them and look blue. In damp air, six water molecules move in to give pink [Co(H₂O)₆]²⁺. Heat drives the water off and Cl⁻ returns. Cobalt salts are toxic: keep them from small children.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-complex/ligand-lab',
        tasks: [
          { id: 'c12cx-t1', auto: true, text: q('Mở Phức hình gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What shape. Get 4 cases right on the first guess.') },
          { id: 'c12cx-t2', auto: true, text: q('Mở Ion nào ở giữa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which ion inside. Get 4 cases right on the first guess.') },
          { id: 'c12cx-t3', auto: false, text: q('Tìm gói hút ẩm trong hộp giày, hộp bánh. Đừng xé. Hạt màu gì, gói ghi gì? Làm xong thì đánh dấu.', 'Find a drying packet in a shoe or cake box. Do not open it. What colour are the beads, and what does the label say? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một ion, nhiều phối tử', 'One ion, many ligands'), items: [
              { svg: figWhat, alt: q('Ion ở giữa, sáu phối tử quanh.', 'An ion with six ligands round it.'), text: q('**Phức chất** có **nguyên tử trung tâm**, thường là ion kim loại, và các **phối tử** đứng quanh.', 'A **complex** has a **central atom**, often a metal ion, with **ligands** standing around it.') },
              { svg: figPair, alt: q('NH₃ góp cặp electron cho Cu²⁺.', 'NH₃ shares an electron pair with Cu²⁺.'), text: q('Phối tử góp **cặp electron**, ion kim loại có **orbital trống** để nhận. Đó là **liên kết cho – nhận**.', 'A ligand offers an **electron pair**; the metal ion has **empty orbitals** for it. This is a **dative bond**.') },
              { svg: figShape, alt: q('Hai, bốn và sáu phối tử.', 'Two, four and six ligands.'), text: q('Bốn phối tử tạo hình **tứ diện** hoặc **vuông phẳng**. Sáu phối tử tạo hình **bát diện**.', 'Four ligands form a **tetrahedron** or a **flat square**. Six ligands form an **octahedron**.') }
          ] },
          { type: 'check', question: mc('c12cx-c1', 'explain',
            q('NH₃ bám vào Cu²⁺ thành phức. CH₄ thì không, dù hai phân tử to gần bằng nhau. Vì sao?', 'NH₃ attaches to Cu²⁺ to form a complex. CH₄ does not, though the two molecules are about the same size. Why?'),
            [
              [q('Vì CH₄ là chất khí còn NH₃ luôn là chất rắn', 'CH₄ is a gas while NH₃ is always a solid'), q('Ở nhiệt độ phòng NH₃ là thể gì?', 'What state is NH₃ in at room temperature?')],
              [q('Vì N còn một cặp electron chưa dùng để liên kết', 'N still has a pair of electrons not used in bonds'), q('Carbon trong CH₄ đã dùng hết electron ngoài cùng.', 'The carbon in CH₄ has used all its outer electrons.'), true],
              [q('Vì NH₃ có mùi khai nên hút được các kim loại', 'NH₃ has a sharp smell, which attracts metals'), q('Mũi ta ngửi thấy có liên quan gì tới ion kim loại?', 'What does our nose have to do with metal ions?')],
              [q('Vì CH₄ mang điện tích dương nên bị Cu²⁺ đẩy ra', 'CH₄ is positively charged, so Cu²⁺ repels it'), q('CH₄ là phân tử trung hoà hay là ion?', 'Is CH₄ a neutral molecule or an ion?')]
            ],
            q('H₂O, Cl⁻, OH⁻, CN⁻ và CO cũng có cặp electron như vậy, nên đều làm phối tử được.', 'H₂O, Cl⁻, OH⁻, CN⁻ and CO have such a pair too, so all of them can be ligands.'),
            { svg: figC1, alt: q('Hai phân tử NH₃ và CH₄.', 'The molecules NH₃ and CH₄.') }) },
          { type: 'chain', title: q('Dấu hiệu tạo phức', 'Signs of a complex'), items: [
              { svg: figWet, alt: q('CuSO₄ khan trắng gặp nước hoá xanh.', 'White dry CuSO₄ turns blue in water.'), text: q('**Đổi màu**: CuSO₄ khan màu trắng, gặp nước thành **[Cu(H₂O)₆]²⁺** xanh lam.', '**A colour change**: dry CuSO₄ is white; with water it becomes blue **[Cu(H₂O)₆]²⁺**.') },
              { svg: figSwap, alt: q('Thêm NH₃, xanh nhạt thành xanh thẫm.', 'Add NH₃: light blue becomes deep blue.'), text: q('**Thay phối tử**: cho nhiều NH₃, bốn NH₃ thay bốn H₂O, nước chuyển **xanh thẫm**.', '**Ligand swap**: with plenty of NH₃, four NH₃ replace four H₂O and the water turns **deep blue**.') },
              { svg: figSilver, alt: q('AgCl tan trong NH₃.', 'AgCl dissolves in NH₃.'), text: q('**Chất rắn tan ra**: AgCl không tan trong nước nhưng tan trong NH₃, thành **[Ag(NH₃)₂]⁺**.', '**A solid dissolves**: AgCl does not dissolve in water but does in NH₃, giving **[Ag(NH₃)₂]⁺**.') }
          ] },
          { type: 'check', question: mc('c12cx-c2', 'predict',
            q('Ly CuSO₄ có màu xanh lam vì H₂O bao quanh Cu²⁺. Thầy rót thêm HCl đặc, rất nhiều Cl⁻. Màu trong ly thế nào?', 'A glass of CuSO₄ is blue because H₂O surrounds Cu²⁺. The teacher adds strong HCl, with lots of Cl⁻. What happens to the colour?'),
            [
              [q('Vẫn xanh lam vì Cu²⁺ còn đó', 'Still blue, as Cu²⁺ is still there'), q('Màu do riêng ion, hay do cả thứ bao quanh nó?', 'Is colour from the ion alone, or also from what surrounds it?')],
              [q('Mất hẳn màu vì Cu²⁺ bay hơi', 'No colour, as Cu²⁺ evaporates'), q('Ion kim loại có bay hơi khỏi nước được không?', 'Can metal ions evaporate from water?')],
              [q('Ngả sang lục rồi vàng lục', 'It shifts to green, then yellow-green'), q('Cl⁻ đã chiếm chỗ của H₂O quanh ion.', 'Cl⁻ has taken the places of H₂O round the ion.'), true],
              [q('Hoá đỏ vì đồng kim loại hiện ra', 'Red, as copper metal appears'), q('Cl⁻ có cho Cu²⁺ hai electron để thành Cu không?', 'Does Cl⁻ give Cu²⁺ two electrons to make Cu?')]
            ],
            q('Rót thêm nhiều nước, H₂O giành lại chỗ và ly xanh lam trở lại. Phản ứng này đi được cả hai chiều.', 'Pour in plenty of water and H₂O wins its places back: the glass is blue again. This reaction goes both ways.'),
            { svg: figC2, alt: q('HCl rót vào ly xanh lam.', 'HCl poured into a blue glass.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figLife, alt: q('Heme có Fe²⁺, lá có Mg²⁺.', 'Heme has Fe²⁺, leaves have Mg²⁺.'), text: q('**Heme** trong máu là phức của **Fe²⁺**. **Diệp lục** trong lá là phức của **Mg²⁺**.', '**Heme** in blood is a complex of **Fe²⁺**. **Chlorophyll** in leaves is a complex of **Mg²⁺**.') },
              { svg: figDrug, alt: q('Cisplatin là phức của Pt²⁺.', 'Cisplatin is a complex of Pt²⁺.'), text: q('**Cisplatin**, phức của **Pt²⁺**, là thuốc chữa một số **ung thư**. Phức còn dùng để **mạ** và tách kim loại.', '**Cisplatin**, a **Pt²⁺** complex, treats some **cancers**. Complexes are also used in **plating** and metal extraction.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ cho thấy phối tử là những viên tròn đứng yên. Thật ra trong nước chúng rời đi và thay nhau liên tục.', 'The pictures show ligands as still balls. In fact, in water they keep leaving and replacing one another.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phức có sáu phối tử, NH₃ góp electron cho Cu²⁺.', 'A complex of six ligands; NH₃ shares electrons with Cu²⁺.') },
        keyPoints: [
          { svg: figWhat, alt: q('Phức chất.', 'A complex.'), text: q('Phức chất: nguyên tử trung tâm và các phối tử.', 'A complex is a central atom with its ligands.') },
          { svg: figPair, alt: q('Cho – nhận.', 'A dative bond.'), text: q('Phối tử góp cặp electron vào orbital trống.', 'Ligands share an electron pair with an empty orbital.') },
          { svg: figSwap, alt: q('Thay phối tử.', 'Ligand swap.'), text: q('Đổi phối tử thì màu và tính chất đổi.', 'Swap ligands and colour and behaviour change.') }
        ],
        links: [
          { lesson: 'c12-transition', note: q('Ion kim loại chuyển tiếp hay tạo phức, nên hay có màu.', 'Transition metal ions often form complexes, so they are often coloured.') },
          { lesson: 'c12-protein', note: q('Hemoglobin là protein ôm lấy bốn heme có Fe²⁺.', 'Hemoglobin is a protein wrapped round four hemes with Fe²⁺.') }
        ]
      },
      practice: {
        questions: [
          mc('c12cx-p1', 'find-error',
            q('Một bạn viết: “Phức [PtCl₄]²⁻ mang điện tích 2−, vậy platinum ở giữa là Pt²⁻.” Bạn nhầm ở đâu?', 'A classmate writes: “The complex [PtCl₄]²⁻ has charge 2−, so the platinum in the middle is Pt²⁻.” Where is the slip?'),
            [
              [q('Phức chất thì không bao giờ có điện tích', 'Complexes never carry a charge'), q('Con nhìn góc trên bên phải của công thức xem.', 'Look at the top right of the formula.')],
              [q('Trong phức này không hề có platinum', 'There is no platinum in it at all'), q('Pt là kí hiệu của nguyên tố nào?', 'Which element does Pt stand for?')],
              [q('Phải nhân điện tích của phức với bốn', 'The charge should be multiplied by four'), q('Con thử: nếu nhân bốn thì tổng còn là 2− không?', 'Try it: times four, is the total still 2−?')],
              [q('Chưa tính điện tích của bốn ion Cl⁻', 'The charge of four Cl⁻ is left out'), q('Bốn Cl⁻ là 4−, tổng 2− nên platinum là +2.', 'Four Cl⁻ make 4−; for a total of 2−, platinum is +2.'), true]
            ],
            q('Phối tử trung hoà như NH₃, H₂O thì tính là 0. Vì vậy trong [Co(NH₃)₆]³⁺, cobalt đúng là +3.', 'Neutral ligands such as NH₃ and H₂O count as 0. So in [Co(NH₃)₆]³⁺ the cobalt really is +3.'),
            { svg: figP1, alt: q('Công thức của một phức.', 'The formula of a complex.') }),
          mc('c12cx-p2', 'what-if',
            q('Diệp lục có Mg²⁺ ở giữa. Luộc rau muống rồi vắt nhiều chanh vào nồi: H⁺ đẩy Mg²⁺ ra ngoài. Màu lá đổi thế nào?', 'Chlorophyll has Mg²⁺ in the middle. Boil water spinach and squeeze in much lime: H⁺ pushes Mg²⁺ out. How do the leaves change?'),
            [
              [q('Xanh lục tươi hơn', 'A fresher green'), q('Ion ở giữa mất rồi, màu có còn như cũ không?', 'With the middle ion gone, will the colour stay?')],
              [q('Trắng như giấy', 'White as paper'), q('Phần khung của phân tử có mất theo không?', 'Does the rest of the molecule go too?')],
              [q('Ngả màu ô liu', 'Olive brown'), q('Mất ion ở giữa, phân tử hấp thụ ánh sáng khác đi.', 'Without its middle ion, the molecule absorbs light differently.'), true],
              [q('Đỏ như gấc', 'Red as gac fruit'), q('Trong lá có thêm chất đỏ nào không?', 'Is any red substance being added?')]
            ],
            q('Muốn rau xanh: nước thật sôi, luộc nhanh, mở vung cho acid của rau bay bớt, chanh để vắt sau.', 'To keep greens green: a hard boil, a short time, lid off so the plant’s acids can escape, and lime added at the end.'),
            { svg: figP2, alt: q('Nồi rau và trái chanh.', 'A pot of greens and a lime.') }),
          mc('c12cx-p3', 'explain',
            q('Phòng có khí CO, không khí vẫn còn đủ oxygen, vậy mà người trong phòng ngất vì thiếu oxygen. Vì sao?', 'A room has CO in it. The air still holds enough oxygen, yet people faint from lack of oxygen. Why?'),
            [
              [q('Vì CO đốt cháy hết oxygen đang có ở trong phổi', 'CO burns up all the oxygen inside the lungs'), q('Trong phổi có ngọn lửa nào không?', 'Is there any flame in the lungs?')],
              [q('Vì CO bám vào Fe²⁺ của máu chặt hơn O₂ nhiều', 'CO grips the Fe²⁺ in blood far tighter than O₂'), q('CO chiếm chỗ, O₂ không còn chỗ để đi nhờ.', 'CO takes the seats, and O₂ has no ride.'), true],
              [q('Vì CO nặng nên chìm xuống bịt kín hai lá phổi', 'CO is heavy, so it sinks and blocks the lungs'), q('CO có M = 28, không khí khoảng 29. Nó có nặng hơn không?', 'CO has M = 28, air about 29. Is it heavier?')],
              [q('Vì CO có mùi hắc làm người ta không dám hít thở', 'CO smells so harsh that people hold their breath'), q('Con đã nghe nói CO có mùi gì chưa?', 'Have you ever heard what CO smells like?')]
            ],
            q('Vì thế bệnh viện cho thở oxygen đậm đặc: thật nhiều O₂ mới giành lại được chỗ trên Fe²⁺.', 'That is why hospitals give concentrated oxygen: it takes a lot of O₂ to win back the places on Fe²⁺.'),
            { svg: figP3, alt: q('Khí CO và heme.', 'CO gas and heme.') }),
          {
            id: 'c12cx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thuốc cisplatin PtCl₂(NH₃)₂ có M = 300, trong đó Pt chiếm 195. Một lọ có 60 mg cisplatin. Trong lọ có bao nhiêu mg Pt?', 'The drug cisplatin, PtCl₂(NH₃)₂, has M = 300, of which Pt is 195. A vial holds 60 mg of cisplatin. How many mg of Pt is that?'),
            figure: { svg: figP4, alt: q('Lọ thuốc truyền.', 'A vial of medicine.') },
            answer: 39, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 21, feedback: q('Đó là phần của Cl và NH₃. Đề hỏi phần nào?', 'That is the share of Cl and NH₃. Which share is asked for?') },
              { value: 0.65, feedback: q('Đó là phần của Pt trong 1 mg. Lọ có mấy mg?', 'That is the Pt in 1 mg. How many mg are in the vial?') }
            ],
            wrongFeedback: q('Pt chiếm bao nhiêu phần của phân tử?', 'What share of the molecule is Pt?'),
            hint: q('Lấy 195 chia 300 rồi nhân khối lượng thuốc.', 'Divide 195 by 300, then multiply by the mass of the drug.'),
            explain: q('195 : 300 = 0,65. Khối lượng Pt: 60 × 0,65 = 39 mg.', '195 : 300 = 0.65. Mass of Pt: 60 × 0.65 = 39 mg.')
          },
          {
            id: 'c12cx-p5', type: 'order', kind: 'predict',
            prompt: q('Thầy nhỏ dần dung dịch NH₃ vào ly CuSO₄. Xếp những gì con thấy.', 'The teacher drips NH₃ solution into a glass of CuSO₄. Put what you see in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước trong, xanh lam nhạt', 'Clear water, light blue') },
              { text: q('Vẩn đục xanh nhạt Cu(OH)₂ hiện ra', 'Cloudy pale blue Cu(OH)₂ appears') },
              { text: q('Thêm NH₃, lớp vẩn tan dần', 'With more NH₃, the cloud dissolves bit by bit') },
              { text: q('Nước trong lại, xanh thẫm như mực', 'Clear again, deep blue like ink') }
            ],
            wrongFeedback: q('Lúc mới có ít NH₃, nó tạo OH⁻ trong nước trước.', 'With just a little NH₃, it first makes OH⁻ in the water.'),
            hint: q('Trong, đục, tan, thẫm.', 'Clear, cloudy, dissolving, deep.'),
            explain: q('Ít NH₃ thì OH⁻ kéo Cu²⁺ thành Cu(OH)₂. Nhiều NH₃ thì nó bao quanh Cu²⁺, kéo ion trở lại nước. NH₃ khai và hại mắt, phải làm trong tủ hút cùng thầy cô.', 'With little NH₃, OH⁻ turns Cu²⁺ into Cu(OH)₂. With plenty, NH₃ surrounds Cu²⁺ and brings it back into the water. NH₃ is pungent and harms eyes: use a fume cupboard, with a teacher.')
          },
          mc('c12cx-p6', 'compute',
            q('Một hồng cầu có khoảng 270 triệu phân tử hemoglobin. Mỗi phân tử có 4 heme, mỗi heme chở 1 O₂. Một hồng cầu chở tối đa bao nhiêu O₂?', 'A red blood cell has about 270 million hemoglobin molecules. Each has 4 hemes, and each heme carries 1 O₂. How many O₂ can one cell carry at most?'),
            [
              [q('1 080 triệu', '1 080 million'), q('270 × 4 = 1 080, tức hơn một tỉ.', '270 × 4 = 1 080, over a billion.'), true],
              [q('270 triệu', '270 million'), q('Mỗi hemoglobin chỉ chở được một O₂ thôi sao?', 'Does each hemoglobin carry just one O₂?')],
              [q('68 triệu', '68 million'), q('Nhiều heme hơn thì chở được nhiều hay ít hơn?', 'With more hemes, does it carry more or less?')],
              [q('274 triệu', '274 million'), q('Con cộng hay nhân? Mỗi phân tử đều có bốn heme.', 'Did you add? Every molecule has its own four hemes.')]
            ],
            q('Vì vậy cơ thể cần iron đều đặn. Thiếu iron, hồng cầu nhỏ và nhạt, người mệt, da xanh.', 'That is why the body needs iron regularly. Short of iron, red cells are small and pale, and you feel tired and look pale.'),
            { svg: figP6, alt: q('Một hồng cầu và O₂.', 'A red blood cell and O₂.') })
        ]
      },
      apply: {
        intro: q('Đêm đốt than sưởi, cái bàn tròn, và chai nước diệp lục.', 'A night by the coals, a round table, and chlorophyll water.'),
        questions: [
          mc('c12cx-a1', 'real-world',
            q('Đêm lạnh, nhà con đốt than sưởi trong phòng đóng kín. Mẹ nhức đầu, em buồn nôn, ai cũng buồn ngủ. Con làm gì trước?', 'On a cold night your family burns charcoal in a closed room. Mum has a headache, your sibling feels sick and all are sleepy. What do you do first?'),
            [
              [q('Đưa mọi người ra ngoài trời, mở cửa, gọi 115', 'Get everyone outdoors at once, open up, call 115'), q('Ra khỏi chỗ có CO là việc gấp nhất.', 'Getting away from CO is the most urgent thing.'), true],
              [q('Cho cả nhà uống thuốc đau đầu rồi tắt đèn đi ngủ', 'Give everyone headache pills, lights out and sleep'), q('Ngủ trong phòng ấy thì tiếp tục hít khí gì?', 'Asleep in that room, what would they keep breathing?')],
              [q('Để thau nước cạnh lò than cho không khí bớt khô', 'Put a basin of water by the coals to moisten the air'), q('CO có tan nhiều trong nước không?', 'Does CO dissolve well in water?')],
              [q('Quạt thêm cho than cháy hồng để hết mùi khói', 'Fan the coals until they glow and the smoke is gone'), q('CO có mùi để mình biết là đã hết không?', 'Does CO have a smell to tell you it is gone?')]
            ],
            q('Không bao giờ đốt than, chạy máy phát điện hay để xe nổ máy trong nhà kín. CO không màu, không mùi, nên không đợi ngửi thấy mới chạy.', 'Never burn charcoal, run a generator or leave an engine on in a closed house. CO has no colour or smell, so do not wait to smell it.'),
            { svg: figA1, alt: q('Phòng kín có lửa than và hai người.', 'A closed room with burning coals, and two people.') }),
          mc('c12cx-a2', 'connect',
            q('Quanh cái bàn tròn, nhóm bạn này đứng dậy, nhóm khác ngồi vào. Vẫn cái bàn ấy mà không khí khác hẳn. Giống ý nào trong bài?', 'Round a table, one group of friends gets up and another sits down. The same table, yet the mood is quite different. Which idea here is like that?'),
            [
              [q('Cisplatin gắn vào DNA', 'Cisplatin grips DNA'), q('Trong ví dụ có ai rời đi, ai tới thay không?', 'In the example, does anyone leave and get replaced?')],
              [q('Mg²⁺ nằm giữa diệp lục', 'Mg²⁺ sits inside chlorophyll'), q('Ví dụ nói về cái bàn hay về người đổi chỗ?', 'Is the example about the table or the swapping?')],
              [q('Phối tử cho cặp electron', 'A ligand gives an electron pair'), q('Các bạn có đưa cho cái bàn thứ gì không?', 'Do the friends give the table anything?')],
              [q('NH₃ thay chỗ H₂O quanh Cu²⁺', 'NH₃ replaces H₂O round Cu²⁺'), q('Ion vẫn vậy, đổi phối tử là đổi màu.', 'The ion is the same; new ligands bring a new colour.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn bè tự chọn chỗ ngồi, còn phối tử nào ở lại là do liên kết bền hơn và có nhiều hơn.', 'The picture breaks at one point: friends choose their seats, while ligands stay because they bond more strongly or are there in greater number.'),
            { svg: figA2, alt: q('Cái bàn tròn và bốn chỗ ngồi.', 'A round table and four seats.') }),
          {
            id: 'c12cx-a3', type: 'open', kind: 'explain',
            prompt: q('Dì khoe chai “nước diệp lục”: “Giống máu lắm, uống vào bổ máu, thải độc, đẹp da.” Con nói với dì thế nào?', 'Your aunt shows off a bottle of “chlorophyll water”: “It is just like blood. It builds blood, detoxes and clears the skin.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai nước màu lục và dì.', 'A bottle of green water and your aunt.') },
            points: [
              q('Diệp lục có Mg²⁺, heme có Fe²⁺; giống khung, khác ion.', 'Chlorophyll has Mg²⁺, heme Fe²⁺: like frames, different ions.'),
              q('Chưa có bằng chứng tốt là nó bổ máu hay thải độc.', 'There is no good evidence that it builds blood or detoxes.'),
              q('Ăn rau xanh, thịt, đậu; mệt, xanh xao thì đi khám.', 'Eat greens, meat and beans; if tired and pale, see a doctor.')
            ],
            model: q('Dì ơi, diệp lục với chất đỏ trong máu có cái khung giống nhau thật, nhưng ở giữa một bên là magnesium, một bên là iron. Uống vào nó không tự thành máu. Con chưa thấy bằng chứng tốt nào là nó thải độc. Dì ăn rau, thịt, đậu là được rồi. Nếu dì hay mệt thì mình đi thử máu.', 'Auntie, chlorophyll and the red in blood do have a similar frame, but one has magnesium in the middle and the other iron. Drinking it does not turn it into blood. I have seen no good evidence that it detoxes. Greens, meat and beans will do. If you often feel tired, let us get a blood test.'),
            explain: q('Gan và thận mới là nơi lo việc thải chất độc của cơ thể. Ai đang uống thuốc thì hỏi bác sĩ trước khi dùng thực phẩm bổ sung.', 'The liver and kidneys are what clear waste from the body. Anyone on medicine should ask a doctor before taking supplements.')
          }
        ],
        mission: q('Thả một cây đinh rỉ vào nửa ly trà đặc, để qua đêm. Trà hoá đen như mực: chất chát trong trà bám vào ion iron. Đổ đi, không uống.', 'Drop a rusty nail into half a glass of strong tea overnight. The tea turns inky black: its tannins grip iron ions. Pour it away; do not drink it.')
      },
      review: {
        cards: [
          { id: 'c12cx-r1', front: q('Phức chất gồm những gì?', 'What makes up a complex?'), back: q('Nguyên tử trung tâm và các phối tử.', 'A central atom and its ligands.') },
          { id: 'c12cx-r2', front: q('Phối tử góp thứ gì?', 'What does a ligand offer?'), back: q('Một cặp electron.', 'A pair of electrons.') },
          { id: 'c12cx-r3', front: q('Sáu phối tử tạo hình gì?', 'What shape do six ligands make?'), back: q('Bát diện.', 'An octahedron.') },
          { id: 'c12cx-r4', front: q('Ba dấu hiệu tạo phức là gì?', 'What are three signs of a complex?'), back: q('Đổi màu, chất rắn tan ra, hoặc hiện kết tủa.', 'A colour change, a solid dissolving, or a solid forming.') },
          { id: 'c12cx-r5', front: q('Heme và diệp lục có ion nào?', 'Which ions are in heme and chlorophyll?'), back: q('Fe²⁺ và Mg²⁺.', 'Fe²⁺ and Mg²⁺.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
