/* Lesson: b11-plant-repro — Sinh sản ở thực vật (Sinh học 11, Chương 4, Bài 24–25). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-plant-repro/flower-lab'].model, D = M.draw;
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

  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function sprout(x, y) { return path('M' + x + ',' + y + ' V' + (y - 44) + ' M' + x + ',' + (y - 16) + ' L' + (x - 18) + ',' + (y - 32) + ' M' + x + ',' + (y - 24) + ' L' + (x + 18) + ',' + (y - 40), '#16a34a', 7); }
  function pistil(x) { return path('M' + x + ',26 V66', '#65a30d', 9) + dot(x, 22, 9, '#bef264') + oval(x, 84, 20, 24, '#bef264') + oval(x, 86, 8, 11, '#fff'); }
  function stamen(x) { return path('M' + x + ',106 V36', '#ca8a04', 5) + oval(x, 28, 8, 14, '#fde047'); }
  function pot(x, y) { return '<path d="M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' L' + (x + 19) + ',' + (y + 34) + ' H' + (x - 19) + ' Z" fill="#c2410c" stroke="' + INK + '" stroke-width="3"/>'; }
  function flask(x) { return tile(x - 24, 22, 48, 84, '#e0f2fe') + tile(x - 22, 82, 44, 22, '#fde68a') + sprout(x, 84); }
  function papaya(x, y) { return oval(x, y, 44, 34, '#fb923c') + oval(x, y, 22, 14, '#fed7aa') + dots([[x - 11, y], [x + 11, y]], INK); }

  var figHook = card(oval(56, 62, 32, 40, '#a3e635') + dot(42, 50, 5, '#fff') + dot(66, 42, 5, '#fff') + dot(58, 72, 5, '#fff') + go(104, 62, 142, 62, INK) + sprout(186, 100) + banana(252, 56, '#facc15') + big(336, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figClone = card(tuber(44, 66) + go(82, 62, 112, 62, INK) + sprout(148, 96) + sprout(200, 96) + sep(236) + pot(290, 72) + sprout(290, 70) + go(330, 56, 366, 56, INK), 124);
  var figHuman = card(path('M20,90 L70,44', '#a16207', 12) + pot(112, 70) + path('M112,70 V36', '#16a34a', 8) + sep(150) + path('M196,108 V72', '#a16207', 16) + path('M196,66 V24', '#16a34a', 12) + path('M180,66 H212', RED, 8) + sep(242) + flask(312), 124);
  var figSame = card([40, 84, 128].map(function (x) { return sprout(x, 96); }).join('') + go(158, 62, 190, 62, INK) + path('M214,82 L232,96 M250,82 L268,96 M286,82 L304,96', '#a16207', 9) + germ(352, 60, 12), 124);

  /* learning part 2 */
  var figFlower = card(stamen(56) + pistil(110) + stamen(164) + sep(204) + dot(246, 62, 12, '#fde047') + go(268, 62, 300, 62, INK) + dot(328, 62, 9, '#fff') + dot(362, 62, 9, '#fff'), 124);
  var figPollen = card(stamen(40) + go(62, 34, 100, 34, '#ca8a04') + pistil(134) + sep(180) + stamen(208) + bee(258, 40) + go(288, 34, 316, 34, INK) + pistil(352), 124);
  var figDouble = card(dot(52, 20, 8, '#fde047') + path('M52,30 V62', '#ca8a04', 6) + oval(52, 84, 26, 25, '#bef264') + go(92, 62, 122, 62, INK) + dot(152, 34, 9, '#fff') + big(182, 43, '+', INK, 26) + dot(212, 34, 12, '#f9a8d4') + go(232, 34, 268, 34, INK) + sprout(304, 58) + dot(152, 90, 9, '#fff') + big(182, 99, '+', INK, 26) + dot(210, 90, 10, '#93c5fd') + dot(226, 90, 10, '#93c5fd') + go(246, 90, 276, 90, INK) + oval(312, 92, 24, 14, '#fef3c7'), 124);

  /* learning part 3 */
  var figFruit = card(pistil(48) + go(82, 62, 116, 62, INK) + papaya(172, 62) + sep(232) + oval(270, 62, 24, 17, '#d6a76a') + go(302, 62, 330, 62, INK) + sprout(360, 90), 124);
  var figSpread = card(duck(48, 56, 1) + dot(56, 98, 6, '#78350f') + sep(108) + path('M130,40 H176 M146,62 H206 M130,84 H176', '#38bdf8', 5) + sep(226) + path('M246,70 Q266,52 286,70 Q306,88 326,70 Q346,52 372,70', '#0284c7', 6) + oval(306, 48, 22, 17, '#a16207'), 124);

  /* questions */
  var figC1 = card([40, 84, 128, 172].map(function (x) { return sprout(x, 98); }).join('') + germ(224, 46, 11) + big(328, 84, '?', RED, 54), 126);
  var figC2 = card(drop(30, 28) + drop(64, 40) + drop(98, 28) + drop(46, 74) + drop(84, 84) + flower(150, 62) + flower(204, 62) + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(oval(70, 62, 40, 30, '#fb923c') + oval(70, 62, 22, 11, '#fef3c7') + go(126, 62, 158, 62, INK) + sprout(196, 98) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(flower(54, 62) + tile(100, 20, 74, 84, '#e0f2fe') + flower(137, 62) + bee(220, 40) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(path('M60,108 V74', '#a16207', 18) + path('M60,68 V24', '#16a34a', 12) + path('M42,70 H78', RED, 7) + oval(130, 60, 20, 24, '#fbbf24') + oval(180, 60, 20, 24, '#fbbf24') + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(flower(36, 62) + big(98, 73, '20', INK, 30) + big(166, 73, '×50', '#16a34a', 30) + big(240, 73, '4/5', BLUE, 30) + big(336, 84, '?', RED, 54), 126);
  var figP5 = card(papaya(66, 62) + sep(130) + dot(196, 26, 8, '#fde047') + path('M196,36 V64', '#ca8a04', 6) + oval(196, 86, 22, 23, '#bef264') + sep(262) + bee(326, 62), 124);
  var figP6 = card(flask(52) + go(86, 62, 116, 62, INK) + big(162, 73, '×3', '#16a34a', 30) + big(238, 73, '4×', INK, 30) + big(336, 84, '?', RED, 54), 126);
  var figA1 = card(flower(48, 62) + flower(112, 62) + oval(172, 90, 12, 18, '#d9f99d') + oval(216, 90, 12, 18, '#d9f99d') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(tile(24, 28, 54, 70, '#fff') + path('M34,46 H68 M34,62 H68 M34,78 H56', INK, 4) + go(92, 62, 122, 62, INK) + tile(136, 28, 40, 54, '#fff') + tile(152, 38, 40, 54, '#fff') + tile(168, 48, 40, 54, '#fff') + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(flower(44, 62) + tile(90, 44, 40, 62, '#c4b5fd') + tile(100, 28, 20, 16, '#7c3aed') + go(142, 62, 172, 62, '#7c3aed') + bee(212, 62) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(tuber(36, 66) + go(70, 62, 92, 62, INK) + sprout(120, 94) + sep(156) + bee(190, 62) + flower(248, 62) + go(272, 62, 296, 62, INK) + papaya(348, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-plant-repro',
    version: 1,
    minutes: 45,
    summary: q('Có cây con giống hệt mẹ, có cây con mỗi đứa một khác. Con xem hai con đường ấy, và theo một hạt phấn đi tới lúc thành quả.', 'Some young plants copy their parent; others all differ. See both paths, and follow one pollen grain until it becomes a fruit.'),
    terms: [q('sinh sản sinh dưỡng', 'vegetative reproduction'), q('thụ phấn', 'pollination'), q('thụ tinh kép', 'double fertilisation'), q('nuôi cấy mô', 'tissue culture')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh sản ở thực vật, Sinh học 11 Bài 25', 'Reproduction in plants, grade 11 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=tjCrqCZF87Q' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Sinh sản ở thực vật có hoa (tiếng Anh)', 'Plant Reproduction: Anatomy and Pollination'), url: 'https://www.youtube.com/watch?v=g2Y_IlEWXyE' }
    ],
    steps: {
      hook: {
        scenario: q('Quả ổi có mấy trăm hạt. Quả chuối con ăn hằng ngày thì không có hạt nào, chỉ vài chấm đen li ti. Vậy mà chuối vẫn mọc khắp nơi.', 'A guava has hundreds of seeds. The banana you eat has none, just a few tiny black specks. Yet bananas grow everywhere.'),
        prompt: q('Chuối sinh con bằng cách nào?', 'How do bananas make young plants?'),
        figure: { svg: figHook, alt: q('Quả ổi có hạt mọc thành cây; còn quả chuối?', 'A guava with seeds makes a plant; what about a banana?') },
        options: [
          { text: q('Các chấm đen vẫn mọc được', 'The black specks can still sprout') },
          { text: q('Vỏ chuối rơi xuống thì ra rễ', 'Fallen peel takes root') },
          { text: q('Chồi con mọc lên từ gốc mẹ', 'Shoots rise from the mother’s base') }
        ],
        answer: 2,
        reveal: q('Dưới đất, gốc chuối là một thân ngầm, quanh nó mọc ra nhiều chồi con. Người ta tách chồi đem trồng. Chuối nhà không hạt vì có ba bộ nhiễm sắc thể, không chia đều được để tạo giao tử.', 'Underground, a banana’s base is a stem that sends up shoots. People split them off and plant them. Our bananas are seedless because they have three sets of chromosomes, which cannot split evenly into sex cells.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-plant-repro/flower-lab',
        tasks: [
          { id: 'b11pf-t1', auto: true, text: q('Mở Cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way. Get 4 cases right on the first guess.') },
          { id: 'b11pf-t2', auto: true, text: q('Mở Rồi ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What becomes of it. Get 4 cases right on the first guess.') },
          { id: 'b11pf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong bếp nhà con có những phần nào mọc được thành cây?', 'Answer for yourself, then tick: which things in your kitchen could grow into plants?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một mẹ, con giống hệt', 'One parent, exact copies'), items: [
              { svg: figClone, alt: q('Củ mọc thành hai cây; chậu cây tách chồi.', 'A tuber gives two plants; a potted plant is split.'), text: q('**Sinh sản vô tính**: không cần giao tử. Cây con mọc từ **rễ, thân, lá, củ**; rêu và dương xỉ dùng **bào tử**.', '**Asexual reproduction** needs no sex cells. New plants grow from **roots, stems, leaves, tubers**; mosses and ferns use **spores**.') },
              { svg: figHuman, alt: q('Giâm cành, ghép cành, nuôi trong lọ.', 'A cutting, a graft, a culture jar.'), text: q('Người trồng dựa vào đó để **giâm**, **chiết**, **ghép** và **nuôi cấy mô**: nhanh, sạch bệnh, giữ đúng giống ngon.', 'Growers use this to take **cuttings**, **layer**, **graft** and do **tissue culture**: fast, clean and true to type.') },
              { svg: figSame, alt: q('Ba cây giống nhau cùng đổ vì một mầm bệnh.', 'Three identical plants fall to one germ.'), text: q('Lợi: không cần bạn tình, nhân nhanh. Hại: **con giống hệt nhau**, môi trường đổi thì dễ mất cả đám.', 'Gain: no partner needed, fast. Cost: **all are alike**, so when conditions change the whole lot can be lost.') }
          ] },
          { type: 'check', question: mc('b11pf-c1', 'predict',
            q('Cả vùng trồng một giống chuối, cây nào cũng tách từ một cây mẹ. Có loại nấm mới giết được cây mẹ. Cả vùng sẽ sao?', 'A whole region grows bananas split from one mother plant. A new fungus can kill that mother. What happens to the region?'),
            [
              [q('Mỗi cây chống nấm một kiểu khác nhau', 'Each plant fights the fungus in its own way'), q('Các cây này có gene khác nhau không?', 'Do these plants have different genes?')],
              [q('Cây nào cũng có thể chết', 'Every plant may die'), q('Giống hệt gene thì cũng giống hệt điểm yếu.', 'The same genes mean the same weak point.'), true],
              [q('Chỉ cây già chết, cây non thì khoẻ', 'Just old plants die; the young stay well'), q('Cây non có gene khác cây già không?', 'Do the young have other genes than the old?')],
              [q('Nấm tự bỏ đi vì chán ăn chuối', 'The fungus gets bored of bananas and leaves'), q('Nhiều món hợp khẩu vị thì nấm bớt hay tăng?', 'With so much to eat, would it shrink or spread?')]
            ],
            q('Chuyện có thật: giống chuối Gros Michel gần như biến mất khỏi các đồn điền vì một loại nấm giữa thế kỉ 20.', 'This happened: a fungus nearly wiped the Gros Michel banana from plantations in the mid 20th century.'),
            { svg: figC1, alt: q('Bốn cây chuối giống nhau và mầm bệnh.', 'Four identical plants and a germ.') }) },
          { type: 'chain', title: q('Hoa: hai giao tử gặp nhau', 'Flowers: two sex cells meet'), items: [
              { svg: figFlower, alt: q('Nhị, nhuỵ; hạt phấn có hai giao tử đực.', 'Stamens, a pistil; a grain with two male cells.'), text: q('**Nhị** làm hạt phấn, mỗi hạt cho hai giao tử đực. **Nhuỵ** có bầu, trong bầu là **noãn** chứa trứng.', '**Stamens** make pollen; each grain gives two male cells. The **pistil** has an ovary, holding **ovules** with an egg.') },
              { svg: figPollen, alt: q('Phấn tới nhuỵ cùng hoa; ong chở phấn sang hoa khác.', 'Pollen to the same flower; a bee takes pollen to another.'), text: q('**Thụ phấn**: phấn tới đầu nhuỵ. Cùng một cây là **tự thụ phấn**; khác cây là **thụ phấn chéo**, nhờ gió, ong, người.', '**Pollination**: pollen reaches a stigma. Same plant: **self-pollination**. Another plant: **cross-pollination**, by wind, bees or people.') },
              { svg: figDouble, alt: q('Một giao tử đực với trứng cho phôi; một cho nội nhũ.', 'One male cell with the egg makes the embryo; one makes endosperm.'), text: q('**Thụ tinh kép**: một giao tử đực nhập trứng thành phôi; cái kia nhập tế bào trung tâm thành **nội nhũ** nuôi phôi.', '**Double fertilisation**: one male cell joins the egg, making the embryo; the other makes the **endosperm** that feeds it.') }
          ] },
          { type: 'check', question: mc('b11pf-c2', 'explain',
            q('Vườn vải nở hoa đúng đợt mưa dầm hai tuần. Hoa vẫn đẹp mà năm đó rất ít quả. Vì sao?', 'A lychee orchard blooms during two weeks of steady rain. The flowers look fine, yet little fruit forms. Why?'),
            [
              [q('Mưa làm cây quên cách ra quả', 'Rain makes trees forget how to fruit'), q('Cây có trí nhớ kiểu đó không?', 'Do trees have that kind of memory?')],
              [q('Nước mưa làm rễ hút quá nhanh', 'Rain makes the roots drink too fast'), q('Đủ nước thì quả nhiều hay ít hơn?', 'Does enough water mean more or less fruit?')],
              [q('Phấn bị rửa trôi, ong lại nằm nhà', 'Pollen washes off and bees stay home'), q('Không hạt phấn nào tới thì noãn không được thụ tinh.', 'With no pollen arriving, ovules are not fertilised.'), true],
              [q('Hoa nở trong mưa là hoa đã chết', 'Flowers that open in rain are dead'), q('Hoa đã chết thì có còn đẹp không?', 'Would dead flowers look fine?')]
            ],
            q('Nhà vườn cầu cho lúc hoa nở được khô ráo, và thuê thùng ong đặt trong vườn.', 'Growers hope for dry days at bloom time, and rent beehives to place in the orchard.'),
            { svg: figC2, alt: q('Mưa rơi trên hai bông hoa.', 'Rain falling on two flowers.') }) },
          { type: 'chain', title: q('Quả và hạt', 'Fruit and seed'), items: [
              { svg: figFruit, alt: q('Bầu nhuỵ thành quả; hạt nảy mầm.', 'An ovary becomes a fruit; a seed sprouts.'), text: q('Noãn thành **hạt**, bầu thành **quả** che chở hạt. Quả chín đổi màu, thơm, ngọt để mời con vật tới ăn.', 'Ovules become **seeds**; the ovary becomes the **fruit** that guards them. Ripe fruit turns bright, fragrant and sweet to invite animals.') },
              { svg: figSpread, alt: q('Chim thả hạt, gió thổi, dừa trôi trên nước.', 'A bird drops a seed, wind blows, a coconut floats.'), text: q('Hạt đi xa nhờ chim, gió, nước. **Con khác nhau** nên khi môi trường đổi, thường có cây chịu được.', 'Seeds travel by bird, wind and water. **Offspring differ**, so when conditions change some may cope.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể “hoa mời ong” cho dễ hình dung. Cây không có ý định; hoa nào được ong ghé nhiều thì để lại nhiều hạt hơn.', 'We say “flowers invite bees” to picture it. Plants intend nothing; flowers visited more simply leave more seeds.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Củ mọc cây; ong, hoa rồi quả.', 'A tuber sprouts; a bee, a flower, then a fruit.') },
        keyPoints: [
          { svg: figClone, alt: q('Cây con từ củ.', 'A plant from a tuber.'), text: q('Vô tính: nhanh, con giống hệt mẹ, dễ mất cả đám.', 'Asexual: fast, exact copies, easily lost all at once.') },
          { svg: figDouble, alt: q('Hai lần thụ tinh.', 'Two fertilisations.'), text: q('Hữu tính: phấn, ống phấn, thụ tinh kép, con khác nhau.', 'Sexual: pollen, tube, double fertilisation, varied young.') },
          { svg: figFruit, alt: q('Bầu thành quả.', 'The ovary becomes a fruit.'), text: q('Noãn thành hạt, bầu nhuỵ thành quả.', 'Ovules become seeds; the ovary becomes the fruit.') }
        ],
        links: [
          { lesson: 'b11-plant-growth', note: q('Hormone và độ dài đêm quyết định lúc ra hoa.', 'Hormones and night length decide when to flower.') },
          { lesson: 'b11-behavior', note: q('Ong múa để chỉ đường tới hoa.', 'Bees dance to show the way to flowers.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pf-p1', 'find-error',
            q('Bà ăn quả xoài cực ngon, đem hạt gieo: “Chắc chắn cây này cho quả y hệt.” Bà nhầm ở đâu?', 'Grandma eats a superb mango and sows its seed: “This tree will surely give the very same fruit.” What is wrong?'),
            [
              [q('Hạt xoài không bao giờ nảy mầm', 'Mango seeds never sprout'), q('Con thấy hạt xoài mọc mầm trong vườn chưa?', 'Have you seen one sprout in a garden?')],
              [q('Cây mọc từ hạt không có quả', 'Trees grown from seed bear no fruit'), q('Xoài rừng mọc từ đâu ra?', 'Where do wild mangoes come from?')],
              [q('Quả ngon là do đất, không do gene', 'Good fruit comes from soil, not genes'), q('Hai giống trồng cùng vườn có giống vị không?', 'Do two kinds in one garden taste the same?')],
              [q('Hạt có thể mang gene của cây khác', 'It may carry another tree’s genes'), q('Phấn có thể từ cây bên cạnh bay sang.', 'The pollen may have come from the tree next door.'), true]
            ],
            q('Vì vậy muốn giữ đúng vị thì ghép cành của cây mẹ. Vài giống xoài có hạt nhiều phôi, cây con giống mẹ, nhưng không phải giống nào cũng vậy.', 'So to keep the taste, graft a branch of the parent. Some mangoes have many-embryo seeds that copy the parent, but not all do.'),
            { svg: figP1, alt: q('Quả bổ đôi và cây con.', 'A halved fruit and a young tree.') }),
          mc('b11pf-p2', 'what-if',
            q('Con trùm túi giấy kín một bông mướp cái từ lúc còn nụ tới lúc tàn. Bông đó sẽ thế nào?', 'You keep a female gourd flower sealed in a paper bag from bud until it fades. What becomes of it?'),
            [
              [q('Cho quả to hơn vì được che kĩ', 'It gives bigger fruit, being sheltered'), q('Che kín thì con gì không vào được?', 'When sealed, who cannot get in?')],
              [q('Tự mọc ra nhị để có phấn riêng', 'It grows its own stamens for pollen'), q('Hoa cái có đổi thành hoa đực được không?', 'Can a female flower turn male?')],
              [q('Quả non vàng rồi rụng', 'The baby fruit yellows and drops'), q('Thiếu phấn từ hoa đực thì cây bỏ quả ấy.', 'With no pollen from a male flower, the plant gives up on it.'), true],
              [q('Vẫn đậu quả y như bông bên cạnh', 'It sets fruit just like the next one'), q('Bông bên cạnh có thứ gì tới thăm?', 'What came to visit the next one?')]
            ],
            q('Người lai giống cũng trùm túi, rồi tự tay quét phấn của cây họ chọn. Nhờ vậy biết chắc bố mẹ là ai.', 'Breeders bag flowers too, then brush on pollen from the plant they choose, so they know both parents.'),
            { svg: figP2, alt: q('Một bông hoa trong túi, con ong ở ngoài.', 'A flower in a bag, a bee outside.') }),
          mc('b11pf-p3', 'explain',
            q('Nhà vườn lấy cành cam ngọt ghép lên gốc bưởi khoẻ. Quả mọc trên cành ghép là cam hay bưởi?', 'A grower grafts a sweet orange branch onto a strong pomelo root. Is the fruit on that branch orange or pomelo?'),
            [
              [q('Bưởi, vì gốc nuôi cả cây', 'Pomelo, since the root feeds the whole tree'), q('Gốc đưa lên nước và khoáng, hay đưa lên gene?', 'Does the root send up water and minerals, or genes?')],
              [q('Cam, vì cành giữ gene của nó', 'Orange; the branch keeps its genes'), q('Gốc chỉ cho nước, khoáng và sức chống bệnh.', 'The root gives just water, minerals and toughness.'), true],
              [q('Nửa cam nửa bưởi trong một quả', 'Half orange, half pomelo in each'), q('Hai bên có trộn gene ở chỗ ghép không?', 'Do genes mix at the join?')],
              [q('Không có quả, vì khác loài', 'No fruit, since the species differ'), q('Cây họ hàng gần có dính mạch với nhau được không?', 'Can close relatives join their vessels?')]
            ],
            q('Ghép phải áp sát hai tầng sinh mạch rồi buộc chặt. Cắt bớt lá để cành đỡ mất nước lúc chưa liền.', 'Press the two cambium layers together and tie them tightly. Trim leaves so the branch loses less water until it heals.'),
            { svg: figP3, alt: q('Cành ghép trên gốc và hai quả.', 'A branch grafted on a root, and two fruits.') }),
          {
            id: 'b11pf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cây ớt có 20 hoa. Mỗi hoa có 50 noãn. Chỉ 4/5 số noãn được thụ tinh. Cây cho bao nhiêu hạt?', 'A chili plant has 20 flowers. Each has 50 ovules. Just 4/5 of the ovules are fertilised. How many seeds does it make?'),
            figure: { svg: figP4, alt: q('20 hoa, nhân 50, lấy 4/5.', '20 flowers, times 50, take 4/5.') },
            answer: 800, tolerance: 0, unit: q('hạt', 'seeds'),
            commonErrors: [
              { value: 1000, feedback: q('Noãn nào cũng thụ tinh hết sao?', 'Was every ovule fertilised?') },
              { value: 200, feedback: q('Đó là số noãn không thành hạt.', 'Those are the ovules that failed.') }
            ],
            wrongFeedback: q('Tìm tổng số noãn, rồi mới lấy phần được thụ tinh.', 'Find all the ovules, then take the fertilised share.'),
            hint: q('Hai bước: nhân, rồi lấy phân số.', 'Two steps: multiply, then take the fraction.'),
            explain: q('20 × 50 × 4/5 = 800 hạt. Mỗi hạt cần một hạt phấn riêng, nên một quả ớt là mấy chục lần gặp gỡ.', '20 × 50 × 4/5 = 800 seeds. Each needs its own pollen grain, so one chili holds dozens of meetings.')
          },
          {
            id: 'b11pf-p5', type: 'order', kind: 'predict',
            prompt: q('Từ bông hoa đu đủ tới quả đu đủ. Xếp thứ tự.', 'From papaya flower to papaya fruit. Put it in order.'),
            figure: { svg: figP5, alt: q('Quả bổ đôi, ống phấn, con ong.', 'A halved fruit, a pollen tube, a bee.') },
            items: [
              { text: q('Hạt phấn rơi lên đầu nhuỵ', 'A pollen grain lands on the stigma') },
              { text: q('Ống phấn mọc xuyên xuống tới noãn', 'A pollen tube grows down to the ovule') },
              { text: q('Giao tử đực nhập với trứng', 'A male sex cell joins the egg') },
              { text: q('Phôi lớn dần, vách bầu dày lên', 'The embryo grows and the ovary wall thickens') }
            ],
            wrongFeedback: q('Giao tử đực không tự bơi. Cái gì đưa nó đi?', 'The male cell cannot swim. What carries it?'),
            hint: q('Phấn, ống, trứng, quả.', 'Pollen, tube, egg, fruit.'),
            explain: q('Thụ phấn và thụ tinh là hai việc khác nhau. Ở ngô, ống phấn phải mọc dài cả gang tay dọc theo sợi râu.', 'Pollination and fertilisation are two different events. In maize the tube grows a hand’s length down a silk.')
          },
          mc('b11pf-p6', 'compute',
            q('Phòng nuôi cấy có 10 chồi lan. Mỗi tháng, mỗi chồi được tách thành 3 chồi mới. Sau 4 tháng có bao nhiêu chồi?', 'A culture lab has 10 orchid shoots. Each month every shoot is split into 3. How many shoots are there after 4 months?'),
            [
              [q('810 chồi', '810 shoots'), q('Bốn lần nhân ba liên tiếp.', 'Four times-threes in a row.'), true],
              [q('640 chồi', '640 shoots'), q('Con đang nhân số nào với chính nó?', 'Which number did you multiply by itself?')],
              [q('120 chồi', '120 shoots'), q('Tháng sau, các chồi mới có được tách tiếp không?', 'Next month, are the new shoots split too?')],
              [q('270 chồi', '270 shoots'), q('Con đếm mấy tháng?', 'How many months did you count?')]
            ],
            q('10 × 3 × 3 × 3 × 3 = 810. Nhờ vậy lan từng rất đắt nay ai cũng mua được, khỏi vào rừng hái.', '10 × 3 × 3 × 3 × 3 = 810. So orchids once very costly are now affordable, with no need to strip the forest.'),
            { svg: figP6, alt: q('Lọ nuôi cấy, nhân 3, bốn lần.', 'A culture jar, times 3, four times.') })
        ]
      },
      apply: {
        intro: q('Mướp trên sân thượng, tờ đề photo, vườn nhãn đang nở.', 'Gourds on a roof, a photocopied test, a longan orchard in bloom.'),
        questions: [
          mc('b11pf-a1', 'real-world',
            q('Mướp trên sân thượng ra nhiều hoa cái mà quả non rụng hết. Trên đó không thấy con ong nào. Con giúp cây thế nào?', 'Gourds on your roof have many female flowers, but the baby fruits all drop. There are no bees up there. How can you help?'),
            [
              [q('Sáng sớm lấy hoa đực quệt lên nhuỵ hoa cái', 'Early on, rub a male flower on the female one'), q('Con làm thay việc của ong; phấn tươi nhất lúc sáng.', 'You do the bee’s job; pollen is freshest in the morning.'), true],
              [q('Ngắt bỏ hoa đực cho cây đỡ mệt vì nuôi hoa', 'Pick off male flowers to spare the plant the work'), q('Vậy phấn lấy ở đâu ra?', 'Then where would the pollen come from?')],
              [q('Bón thật nhiều phân để quả bám chắc hơn', 'Add a lot of fertiliser so fruits hold on tight'), q('Cây có đang thiếu chất không, hay thiếu thứ khác?', 'Is the plant short of food, or of something else?')],
              [q('Phun thuốc trừ sâu lên từng bông hoa', 'Spray insecticide onto every single flower'), q('Con vật nào sẽ sợ mà không tới nữa?', 'Which animals would that keep away?')]
            ],
            q('Nhận ra hoa cái: dưới cánh có sẵn quả tí hon. Trồng thêm cúc, húng quế thì ong sẽ tìm tới.', 'To spot a female flower, look for a tiny fruit under the petals. Plant daisies or basil and bees will find you.'),
            { svg: figA1, alt: q('Hai bông hoa và hai quả non rụng.', 'Two flowers and two fallen baby fruits.') }),
          mc('b11pf-a2', 'connect',
            q('Cô giáo photo một tờ đề thành 40 bản. Tờ gốc sai một chữ thì cả 40 bản sai y chữ đó. Giống điều gì trong bài?', 'A teacher photocopies a test 40 times. One wrong word on the original appears in all 40. What is this like?'),
            [
              [q('Ong mang phấn đi', 'Bees carrying pollen'), q('Ong có tạo ra bản sao y hệt không?', 'Do bees make exact copies?')],
              [q('Gieo hạt bưởi', 'Sowing pomelo seeds'), q('Các cây từ hạt có giống hệt nhau không?', 'Are seedlings all identical?')],
              [q('Quả chín đỏ dần', 'Fruit turning red'), q('Ở đó có gì được sao ra không?', 'Is anything copied there?')],
              [q('Giâm cành hoa hồng', 'Rooting rose cuttings'), q('Cành nào cũng mang đúng bộ gene của cây mẹ.', 'Every cutting carries exactly its parent’s genes.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: giấy không thay đổi, còn cây con đôi khi có đột biến nên khác đi một chút.', 'The picture breaks at one point: paper stays the same, while a cutting sometimes mutates and differs a little.'),
            { svg: figA2, alt: q('Một tờ giấy thành nhiều bản sao.', 'One sheet becoming many copies.') }),
          {
            id: 'b11pf-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm phun thuốc trừ sâu vào buổi sáng, đúng lúc vườn nhãn nở rộ. Con nói gì với chú?', 'A neighbour sprays insecticide in the morning, just as the longan orchard is in full bloom. What do you say?'),
            figure: { svg: figA3, alt: q('Hoa, bình thuốc và con ong.', 'A flower, a spray bottle and a bee.') },
            points: [
              q('Ong đi lấy mật buổi sáng nên sẽ chết theo sâu.', 'Bees forage in the morning and will die with the pests.'),
              q('Không có ong thì ít thụ phấn, nhãn đậu ít quả.', 'Without bees there is less pollination and less fruit.'),
              q('Tránh phun lúc hoa nở; nếu phải phun thì chờ chiều tối.', 'Avoid spraying at bloom; if you must, wait until evening.')
            ],
            model: q('Chú ơi, hoa nhãn đang cần ong. Phun buổi sáng thì ong chết, phấn không ai chở, cuối vụ ít quả. Chú đợi hoa tàn hãy phun, còn gấp quá thì chọn loại ít hại ong, phun lúc chiều tối khi ong đã về tổ, và báo cho người nuôi ong gần đây nhé.', 'Uncle, longan flowers need bees now. Spraying in the morning kills them, nobody carries pollen, and the crop is small. Please wait until the bloom is over. If it is urgent, pick a product safer for bees, spray at dusk when they are home, and warn the beekeepers nearby.'),
            explain: q('Khoảng ba phần tư loại cây lương thực trên thế giới có nhờ côn trùng hoặc con vật thụ phấn, ít hay nhiều.', 'About three quarters of the kinds of food crops in the world rely at least partly on animals for pollination.')
          }
        ],
        mission: q('Cắt vài đoạn rau muống, húng lủi hoặc rau tần, cắm vào cốc nước. Mỗi ngày xem đoạn nào ra rễ trước, rễ mọc từ chỗ nào của thân.', 'Cut some stems of water spinach, mint or Cuban oregano and stand them in water. Check daily: which roots first, and from which part of the stem?')
      },
      review: {
        cards: [
          { id: 'b11pf-r1', front: q('Sinh sản vô tính ở cây có điểm yếu gì?', 'What is the weak point of asexual reproduction?'), back: q('Con giống hệt nhau nên dễ chết cả đám.', 'All are alike, so all can die at once.') },
          { id: 'b11pf-r2', front: q('Thụ phấn khác thụ tinh ở đâu?', 'How does pollination differ from fertilisation?'), back: q('Thụ phấn: phấn tới nhuỵ. Thụ tinh: giao tử nhập nhau.', 'Pollination: pollen reaches the stigma. Fertilisation: sex cells join.') },
          { id: 'b11pf-r3', front: q('Thụ tinh kép tạo ra gì?', 'What does double fertilisation make?'), back: q('Phôi và nội nhũ.', 'An embryo and endosperm.') },
          { id: 'b11pf-r4', front: q('Quả do phần nào của hoa tạo thành?', 'Which part of a flower becomes the fruit?'), back: q('Bầu nhuỵ.', 'The ovary.') },
          { id: 'b11pf-r5', front: q('Vì sao nhà vườn hay ghép cành?', 'Why do growers graft branches?'), back: q('Giữ đúng quả ngon, lại có gốc khoẻ.', 'To keep the good fruit and gain a strong root.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
