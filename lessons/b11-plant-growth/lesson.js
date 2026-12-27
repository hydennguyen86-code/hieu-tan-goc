/* Lesson: b11-plant-growth — Sinh trưởng và phát triển ở thực vật (Sinh học 11, Chương 3, Bài 19–20). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-plant-growth/grow-lab'].model, D = M.draw;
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

  var figHook = card(tile(62, 78, 16, 30, '#a16207') + '<ellipse cx="70" cy="64" rx="30" ry="16" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M56,94 H84', RED, 5) + go(134, 66, 176, 66, INK) + tile(226, 40, 28, 68, '#a16207') + '<ellipse cx="240" cy="32" rx="60" ry="24" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + big(344, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhat = card('<ellipse cx="40" cy="84" rx="16" ry="11" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>' + go(66, 62, 98, 62, INK) + stem(126, 76) + go(152, 62, 184, 62, INK) + stem(220, 34) + path('M220,72 L196,54 M220,60 L244,42', '#16a34a', 8) + go(262, 62, 294, 62, INK) + stem(340, 64) + flower(340, 44), 124);
  var figPlaces = card(stem(60, 34) + dot(60, 28, 11, RED) + sep(124) + stem(192, 22) + path('M180,88 H204 M180,62 H204 M180,36 H204', RED, 7) + sep(262) + rings(330, 62, 3) + '<circle cx="330" cy="62" r="42" fill="none" stroke="' + RED + '" stroke-width="5"/>', 124);
  var figWood = card(stem(40, 70) + go(66, 62, 104, 62, INK) + stem(134, 20) + sep(176) + rings(222, 62, 2) + go(258, 62, 292, 62, INK) + rings(344, 62, 4), 124);

  /* learning part 2 */
  var figGrow = card(tile(24, 34, 40, 56, '#bbf7d0') + dots([[44, 62]], '#7c3aed') + go(78, 62, 112, 62, INK) + tile(130, 16, 40, 92, '#bbf7d0') + dots([[150, 62]], '#7c3aed') + sep(196) + tile(218, 40, 44, 44, '#bbf7d0') + go(276, 62, 306, 62, INK) + tile(324, 18, 40, 40, '#bbf7d0') + tile(324, 66, 40, 40, '#bbf7d0'), 124);
  var figStop = card(banana(52, 56, '#4ade80') + dots([[104, 42], [120, 62], [104, 82]], '#f59e0b') + go(140, 62, 170, 62, INK) + banana(212, 56, '#facc15') + sep(258) + '<ellipse cx="326" cy="64" rx="30" ry="20" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>' + path('M352,30 H370 L352,46 H370', BLUE, 4), 124);
  var figTip = card(stem(66, 34) + dot(66, 26, 11, '#7c3aed') + go(100, 36, 100, 88, '#7c3aed') + go(150, 62, 190, 62, INK) + stem(264, 58) + path('M250,58 H278', RED, 6) + path('M264,96 L228,62 V34 M264,82 L302,50 V24', '#16a34a', 8), 124);

  /* learning part 3 */
  var figCue = card(stem(42, 50) + path('M42,84 L20,66 M42,72 L64,54', '#16a34a', 7) + sep(88) + path('M130,24 V84', '#94a3b8', 14) + path('M130,58 V84', '#2563eb', 8) + dot(130, 92, 13, '#2563eb') + sep(174) + sun(216, 62) + go(258, 62, 296, 62, INK) + flower(344, 62), 124);
  var figNight = card(moon(46, 62) + tile(70, 42, 116, 40, '#1e293b') + go(200, 62, 230, 62, INK) + leaf(280, 62) + go(322, 62, 346, 62, INK) + dot(370, 62, 11, '#f9a8d4'), 124);

  /* questions */
  var figC1 = card(rings(90, 64, 5) + go(196, 64, 154, 64, RED) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(path('M60,108 Q58,50 104,26', '#ca8a04', 6) + [[70, 54], [88, 36], [108, 30], [60, 74]].map(function (p) { return '<ellipse cx="' + (p[0] + 14) + '" cy="' + (p[1] + 8) + '" rx="11" ry="7" fill="#fbbf24" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + drop(170, 36) + drop(196, 64) + drop(168, 88) + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(tile(60, 12, 44, 34, '#92400e') + tile(66, 46, 32, 30, '#fef3c7') + tile(60, 76, 44, 34, '#92400e') + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(stem(70, 58) + path('M56,58 H84', RED, 6) + go(118, 34, 90, 50, '#7c3aed') + dot(136, 26, 11, '#7c3aed') + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(moon(50, 62) + lamp(104, 44) + stem(170, 60) + path('M170,92 L146,74 M170,78 L194,60', '#16a34a', 8) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(rings(66, 62, 4) + big(170, 50, '400', INK, 30) + big(170, 100, '4', '#a16207', 32) + big(320, 84, '?', RED, 54), 126);
  var figP5 = card(stem(66, 40) + path('M66,82 L36,60 M66,66 L96,44', '#16a34a', 9) + sep(130) + stem(196, 66) + flower(196, 44) + sep(262) + '<ellipse cx="326" cy="48" rx="26" ry="18" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>' + path('M326,68 V104', '#d97706', 7), 124);
  var figP6 = card('<path d="M36,108 L58,56 L80,108 Z" fill="#84cc16" stroke="' + INK + '" stroke-width="3"/>' + big(140, 73, '20', INK, 30) + big(214, 73, '+30', '#16a34a', 30) + big(320, 84, '?', RED, 54), 126);
  var figA1 = card(banana(52, 36, '#4ade80') + banana(118, 36, '#4ade80') + banana(84, 78, '#4ade80') + tile(160, 28, 70, 70, '#d6a56b') + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(tile(40, 78, 100, 28, '#cbd5e1') + tile(40, 50, 100, 28, '#cbd5e1') + tile(40, 22, 100, 28, '#fca5a5') + go(180, 96, 180, 30, INK) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(tile(36, 40, 44, 66, '#c4b5fd') + tile(48, 24, 20, 16, '#7c3aed') + dots([[104, 40], [122, 56], [104, 72]], '#7c3aed') + stem(170, 44) + path('M170,90 L146,72 M170,74 L194,56', '#16a34a', 8) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(stem(46, 38) + dot(46, 30, 11, RED) + sep(94) + rings(156, 62, 4) + sep(216) + moon(262, 62) + go(284, 62, 314, 62, INK) + flower(354, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-plant-growth',
    version: 1,
    minutes: 45,
    summary: q('Cây lớn suốt đời, nhưng chỉ lớn ở vài chỗ. Con tìm ra những chỗ đó, xem hormone ra lệnh thế nào, và vì sao đèn điện làm hoa nở trái mùa.', 'Plants grow all their lives, but just in a few places. Find those places, see how hormones give orders, and why lamps make plants bloom off season.'),
    terms: [q('mô phân sinh', 'meristem'), q('tầng sinh mạch', 'cambium'), q('hormone thực vật', 'plant hormone'), q('quang chu kì', 'photoperiod')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh trưởng và phát triển ở thực vật, Sinh học 11', 'Growth and development in plants, grade 11 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=0h6OSRyvyWY' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Cây lớn lên như thế nào (tiếng Anh)', 'Mechanisms of Plant Growth'), url: 'https://www.youtube.com/watch?v=RqCqUEu9nY4' }
    ],
    steps: {
      hook: {
        scenario: q('Hồi lớp 1, ông khắc một dấu lên thân cây phượng, cao đúng 1 m. Nay cây đã cao gấp đôi. Ông quay lại trường tìm dấu cũ.', 'In first grade, Grandpa cut a mark on a flame tree, exactly 1 m up. Now the tree is twice as tall. He goes back to find the mark.'),
        prompt: q('Dấu khắc nằm ở đâu?', 'Where is the mark?'),
        figure: { svg: figHook, alt: q('Cây nhỏ có dấu khắc, rồi cây lớn.', 'A small tree with a mark, then a big one.') },
        options: [
          { text: q('Cao gấp đôi, khoảng 2 m', 'Twice as high, about 2 m') },
          { text: q('Trên ngọn cây', 'At the top of the tree') },
          { text: q('Vẫn cao 1 m', 'Still 1 m up') }
        ],
        answer: 2,
        reveal: q('Thân đã hoá gỗ thì không dài ra nữa. Cây cao lên là nhờ ngọn đẻ thêm tế bào mới ở trên cùng. Phần gốc chỉ to ngang, nên dấu khắc rộng ra và mờ đi, chứ không lên cao.', 'A trunk that has turned to wood no longer lengthens. The tree gets taller as its tip adds new cells at the top. The lower part just widens, so the mark spreads and fades but does not climb.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-plant-growth/grow-lab',
        tasks: [
          { id: 'b11pg-t1', auto: true, text: q('Mở Lớn ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it grows. Get 4 cases right on the first guess.') },
          { id: 'b11pg-t2', auto: true, text: q('Mở Có ra hoa không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it bloom. Get 4 cases right on the first guess.') },
          { id: 'b11pg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con lớn lên khác cái cây ở chỗ nào?', 'Answer for yourself, then tick: how does your growing differ from a tree’s?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lớn lên ở đâu', 'Where growth happens'), items: [
              { svg: figWhat, alt: q('Hạt, mầm, cây có lá, cây có hoa.', 'A seed, a sprout, a leafy plant, a flowering plant.'), text: q('**Sinh trưởng** là to ra, nặng thêm. **Phát triển** gồm cả đổi loại tế bào và thêm bộ phận mới, như ra hoa.', '**Growth** is getting bigger and heavier. **Development** also includes cells changing type and new parts forming, such as flowers.') },
              { svg: figPlaces, alt: q('Đỉnh thân, các lóng, vòng bên được tô đỏ.', 'The tip, the joints and the side ring in red.'), text: q('**Mô phân sinh** là nơi tế bào còn phân chia: ở đỉnh thân và rễ, ở lóng cây một lá mầm, ở vòng bên.', '**Meristems** are where cells still divide: at tips of stems and roots, at joints in monocots, in a side ring.') },
              { svg: figWood, alt: q('Cây cao lên; thân nhiều vòng hơn.', 'A plant gets taller; a trunk gains rings.'), text: q('**Sơ cấp**: dài ra. **Thứ cấp**: to ngang nhờ **tầng sinh mạch**, gỗ mới vào trong, mạch rây mới ra ngoài.', '**Primary**: longer. **Secondary**: wider, by the **cambium**, which lays new wood inside and new phloem outside.') }
          ] },
          { type: 'check', question: mc('b11pg-c1', 'predict',
            q('Một cây bị cưa ngang, lộ các vòng gỗ. Vòng nằm sát vỏ là gỗ của năm nào?', 'A tree is sawn across, showing its rings. The ring just under the bark is wood from which year?'),
            [
              [q('Năm đầu tiên cây mọc', 'The very first year of the tree'), q('Lúc ấy thân chỉ nhỏ bằng ngón tay. Nó nằm đâu?', 'Back then the trunk was finger-thin. Where is that wood?')],
              [q('Năm gần đây nhất', 'The most recent year'), q('Tầng sinh mạch nằm ngay dưới vỏ và đẩy gỗ mới vào trong.', 'The cambium sits just under the bark and lays new wood inside it.'), true],
              [q('Các năm trộn lẫn vào nhau', 'All the years mixed together'), q('Trộn lẫn thì có thấy từng vòng không?', 'If mixed, would you see separate rings?')],
              [q('Năm nào mưa nhiều nhất', 'The year with the most rain'), q('Mưa làm vòng dày hay làm đổi chỗ vòng?', 'Does rain thicken a ring or move it?')]
            ],
            q('Năm mưa nhiều vòng dày, năm hạn vòng mỏng. Nhờ vậy người ta đọc được khí hậu mấy trăm năm trước.', 'Wet years leave thick rings, dry years thin ones. So people can read the climate of centuries ago.'),
            { svg: figC1, alt: q('Mặt cắt thân cây, mũi tên chỉ vòng ngoài.', 'A sawn trunk; an arrow points to the outer ring.') }) },
          { type: 'chain', title: q('Hormone ra lệnh', 'Hormones give orders'), items: [
              { svg: figGrow, alt: q('Tế bào dài ra; một tế bào thành hai.', 'A cell lengthens; one cell becomes two.'), text: q('Nhóm thúc lớn: **auxin**, **gibberellin** làm tế bào dài ra; **cytokinin** làm tế bào phân chia, lá lâu già.', 'Growth promoters: **auxin** and **gibberellin** lengthen cells; **cytokinin** makes cells divide and keeps leaves young.') },
              { svg: figStop, alt: q('Chuối xanh gặp khí thì chín; hạt đang ngủ.', 'Green banana meets gas and ripens; a sleeping seed.'), text: q('Nhóm kìm hãm: **ethylene** là chất khí làm quả chín, lá rụng; **abscisic acid** giữ hạt ngủ, đóng khí khổng khi hạn.', 'Inhibitors: **ethylene** is a gas that ripens fruit and drops leaves; **abscisic acid** keeps seeds asleep and shuts pores in drought.') },
              { svg: figTip, alt: q('Ngọn gửi auxin xuống; cắt ngọn thì nhánh bên mọc.', 'The tip sends auxin down; cut it and side shoots grow.'), text: q('Các hormone **cân bằng** nhau. Auxin từ ngọn giữ chồi bên ngủ; bấm ngọn thì chồi bên thức, cây rậm nhánh.', 'Hormones **balance** each other. Auxin from the tip keeps side buds asleep; pinch it off and they wake, making a bushy plant.') }
          ] },
          { type: 'check', question: mc('b11pg-c2', 'explain',
            q('Lúa chín, mưa mấy ngày liền, hạt ướt sũng mà vẫn chưa mọc mầm ngay trên bông. Vì sao?', 'Ripe rice stands in days of rain. The grains are soaked yet do not sprout on the plant. Why?'),
            [
              [q('Hạt trên bông chưa có phôi', 'Grain on the plant has no embryo'), q('Hạt giống nông dân gieo lấy từ đâu ra?', 'Where does a farmer’s seed come from?')],
              [q('Mưa lạnh quá làm hạt chết hết', 'The rain is so cold it kills them all'), q('Đem hạt ấy phơi rồi gieo thì có mọc không?', 'Dry and sow those grains: do they grow?')],
              [q('Hạt còn nhiều abscisic acid', 'They still hold much abscisic acid'), q('Hormone này giữ hạt ngủ cho tới lúc thích hợp.', 'This hormone keeps seeds asleep until the time is right.'), true],
              [q('Hạt chỉ mọc khi có đất', 'Seeds need soil in order to sprout'), q('Mẹ làm giá đỗ có cần đất không?', 'Do bean sprouts at home need soil?')]
            ],
            q('Giống lúa nào ngủ quá ngắn thì gặp mưa dễ mọc mầm trên bông, nông dân mất mùa.', 'Rice that sleeps too briefly may sprout on the plant in wet weather, and the crop is lost.'),
            { svg: figC2, alt: q('Bông lúa dưới mưa.', 'A rice head in the rain.') }) },
          { type: 'chain', title: q('Lúc nào ra hoa', 'When to flower'), items: [
              { svg: figCue, alt: q('Cây đủ lá, nhiệt kế, mặt trời, rồi hoa.', 'A leafy plant, a thermometer, the sun, then a flower.'), text: q('Cây ra hoa khi đủ **tuổi**, gặp đúng **nhiệt độ** và **ánh sáng**. Lúa mì mùa đông phải qua một đợt lạnh.', 'Plants flower at the right **age**, **temperature** and **light**. Winter wheat must first pass through a cold spell.') },
              { svg: figNight, alt: q('Trăng và đêm dài, lá nhận tín hiệu, rồi nụ hoa.', 'A moon and a long night, a leaf, then a bud.'), text: q('**Quang chu kì**: lá đo độ dài đêm bằng **phytochrome**. Cây ngày ngắn cần đêm dài, cây ngày dài cần đêm ngắn.', '**Photoperiod**: leaves time the night with **phytochrome**. Short-day plants need long nights, long-day plants need short ones.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói hormone “ra lệnh” cho dễ nhớ. Thật ra cùng một chất, liều khác hay chỗ khác thì tác dụng có thể ngược lại.', 'We say hormones “give orders” to picture it. In truth one substance can do the opposite at another dose or place.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đỉnh cây, vòng gỗ, đêm và hoa.', 'A tip, wood rings, night and a flower.') },
        keyPoints: [
          { svg: figPlaces, alt: q('Ba chỗ có mô phân sinh.', 'Three places with meristem.'), text: q('Cây chỉ lớn ở mô phân sinh: đỉnh, lóng, vòng bên.', 'Plants grow just at meristems: tips, joints, side ring.') },
          { svg: figTip, alt: q('Ngọn và nhánh bên.', 'The tip and side shoots.'), text: q('Hormone thúc và kìm cân bằng nhau.', 'Promoting and inhibiting hormones balance.') },
          { svg: figNight, alt: q('Đêm dài và nụ hoa.', 'A long night and a bud.'), text: q('Nhiều cây đo độ dài đêm để chọn lúc ra hoa.', 'Many plants time the night to choose when to flower.') }
        ],
        links: [
          { lesson: 'b11-plant-response', note: q('Auxin cũng làm cây cong về phía sáng.', 'Auxin also bends plants towards light.') },
          { lesson: 'b11-plant-water', note: q('Mạch gỗ và mạch rây do tầng sinh mạch làm ra.', 'Xylem and phloem are made by the cambium.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pg-p1', 'find-error',
            q('Hùng bóc một vòng vỏ quanh thân cây ổi: “Vỏ là áo thôi, cây không sao.” Hùng sai ở đâu?', 'Hung strips a ring of bark round a guava trunk: “Bark is just a coat, the tree is fine.” What is wrong?'),
            [
              [q('Cây sẽ bị lạnh khi trời trở gió', 'The tree gets cold in the wind'), q('Cây có giữ thân nhiệt như con không?', 'Does a tree keep warm as you do?')],
              [q('Vỏ là nơi cây hút nước từ mưa', 'Bark is where trees drink the rain'), q('Nước vào cây từ bộ phận nào?', 'Which part takes water in?')],
              [q('Lá sẽ rụng ngay trong một giờ', 'Its leaves will fall within an hour'), q('Mạch gỗ bên trong có bị cắt không?', 'Was the wood inside cut?')],
              [q('Mạch rây đi theo vỏ, rễ sẽ đói', 'Phloem goes with the bark; roots starve'), q('Đường từ lá không xuống được rễ nữa.', 'Sugar from the leaves can no longer reach the roots.'), true]
            ],
            q('Nhà vườn cố ý bóc vỏ một cành để chiết: đường ứ lại phía trên, chỗ đó ra rễ. Bóc cả thân chính thì cây chết dần.', 'Growers ring one branch on purpose: sugar collects above the cut and roots form there. Ringing the main trunk slowly kills the tree.'),
            { svg: figP1, alt: q('Thân cây mất một vòng vỏ.', 'A trunk missing a ring of bark.') }),
          mc('b11pg-p2', 'what-if',
            q('Bạn cắt ngọn cây ớt, rồi bôi ngay auxin lên vết cắt. Các chồi bên sẽ thế nào?', 'You cut the tip off a chili plant and at once put auxin on the cut. What do the side buds do?'),
            [
              [q('Mọc thành rễ dài', 'Turn into long roots'), q('Chồi bên trên thân có thành rễ không?', 'Do buds on a stem become roots?')],
              [q('Bung ra hết trong đêm', 'All burst out overnight'), q('Chồi bên bung ra khi thiếu chất gì?', 'Side buds burst when which hormone is missing?')],
              [q('Vẫn ngủ như khi còn ngọn', 'Stay asleep as if the tip were there'), q('Auxin vẫn chảy xuống, lệnh cũ còn nguyên.', 'Auxin still flows down, so the old order stands.'), true],
              [q('Chết khô hết vì vết cắt', 'All dry up because of the cut'), q('Vết cắt ở ngọn có chặn nước tới chồi không?', 'Does a cut at the top stop water to the buds?')]
            ],
            q('Thí nghiệm này chứng tỏ thứ ra lệnh là auxin, chứ không phải bản thân cái ngọn.', 'This experiment shows that auxin gives the order, not the tip itself.'),
            { svg: figP2, alt: q('Cây bị cắt ngọn, một giọt auxin.', 'A plant with its tip cut, and a drop of auxin.') }),
          mc('b11pg-p3', 'explain',
            q('Cúc cần đêm dài mới ra hoa. Người trồng cúc Tết thắp đèn ban đêm mấy tuần đầu, rồi mới tắt. Vì sao?', 'Chrysanthemums need long nights to bloom. Growers for Tet light them at night in the first weeks, then stop. Why?'),
            [
              [q('Để sâu bọ không dám tới gần', 'To keep all the insects away'), q('Vậy sao lại tắt đi khi cây đã lớn?', 'Then why stop once the plants are big?')],
              [q('Để cây cao đã, chưa vội làm nụ', 'To let plants get tall before budding'), q('Đèn làm đêm bị ngắt; tắt đèn là cho phép ra hoa.', 'Lamps break up the night; turning them off allows blooming.'), true],
              [q('Để hoa nở ngay từ tuần đầu tiên', 'To have flowers open in week one'), q('Tết còn mấy tháng nữa, nở lúc này bán cho ai?', 'Tet is months away. Who would buy them now?')],
              [q('Để đất trong chậu khô nhanh hơn', 'To dry the soil in the pots faster'), q('Đèn có thay được nắng ban ngày không?', 'Do lamps do what daytime sun cannot?')]
            ],
            q('Nhờ tính ngược từ ngày Tết, người trồng chọn đúng đêm tắt đèn để cả ruộng nở cùng lúc.', 'Counting back from Tet, growers pick the right night to switch off so the whole field opens together.'),
            { svg: figP3, alt: q('Trăng, bóng đèn, cây con.', 'A moon, a lamp, a young plant.') }),
          {
            id: 'b11pg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thân cây tròn có đường kính 400 mm. Mỗi năm thêm một vòng gỗ dày 4 mm. Bỏ qua lớp vỏ, cây khoảng bao nhiêu tuổi?', 'A round trunk is 400 mm across. Each year adds one ring of wood 4 mm thick. Ignoring the bark, about how old is the tree?'),
            figure: { svg: figP4, alt: q('Vòng gỗ; đường kính 400, mỗi vòng 4.', 'Wood rings; 400 across, each ring 4.') },
            answer: 50, tolerance: 0, unit: q('tuổi', 'years'),
            commonErrors: [
              { value: 100, feedback: q('Đi từ vỏ bên này sang vỏ bên kia, con gặp mỗi vòng mấy lần?', 'Going from bark to bark, how many times do you cross each ring?') },
              { value: 200, feedback: q('Đó là khoảng cách từ tâm ra ngoài, chưa phải số năm.', 'That is the distance from the centre out, not the number of years.') }
            ],
            wrongFeedback: q('Đếm vòng từ tâm ra tới vỏ thôi.', 'Count rings from the centre out to the bark.'),
            hint: q('Tìm bán kính trước, rồi chia cho bề dày một vòng.', 'Find the radius first, then divide by one ring.'),
            explain: q('400 : 2 : 4 = 50. Người ta khoan lấy một lõi gỗ nhỏ bằng cây bút để đếm vòng, khỏi phải đốn cây.', '400 : 2 : 4 = 50. People drill out a core as thin as a pencil to count rings, with no need to fell the tree.')
          },
          {
            id: 'b11pg-p5', type: 'order', kind: 'predict',
            prompt: q('Con gieo một hạt đậu và theo dõi hai tháng. Xếp thứ tự.', 'You sow a bean and watch for two months. Put it in order.'),
            figure: { svg: figP5, alt: q('Cây có lá, cây có hoa, hạt ra rễ.', 'A leafy plant, a flowering plant, a seed with a root.') },
            items: [
              { text: q('Hạt hút nước, trương lên', 'The seed soaks up water and swells') },
              { text: q('Rễ mầm chui ra, cắm xuống', 'A young root comes out and goes down') },
              { text: q('Lá thật mở ra, thân cao dần', 'True leaves open and the stem rises') },
              { text: q('Nụ hoa hiện ra ở nách lá', 'Flower buds appear beside the leaves') }
            ],
            wrongFeedback: q('Cây con cần uống nước trước hay cần nắng trước?', 'Does a seedling need water first or sunshine first?'),
            hint: q('Nước, rễ, lá, hoa.', 'Water, root, leaf, flower.'),
            explain: q('Trước khi có lá, cây con sống bằng đồ ăn mẹ để sẵn trong hai mảnh hạt. Con thấy hai mảnh ấy teo dần.', 'Before it has leaves, the seedling lives on food stored in the two seed halves. You can watch them shrink.')
          },
          mc('b11pg-p6', 'compute',
            q('Măng tre cao 20 cm. Mỗi ngày nó cao thêm 30 cm. Sau 6 ngày nó cao bao nhiêu?', 'A bamboo shoot is 20 cm tall. It gains 30 cm each day. How tall is it after 6 days?'),
            [
              [q('200 cm', '200 cm'), q('Phần có sẵn cộng sáu lần thêm.', 'What it had, plus six daily gains.'), true],
              [q('180 cm', '180 cm'), q('Lúc đầu nó đã cao bao nhiêu?', 'How tall was it to begin with?')],
              [q('300 cm', '300 cm'), q('Phần có sẵn có được nhân lên mỗi ngày không?', 'Is the starting height gained again each day?')],
              [q('150 cm', '150 cm'), q('Con đếm đủ số ngày chưa?', 'Did you count all the days?')]
            ],
            q('20 + 6 × 30 = 200 cm, cao hơn cả bố. Tre không có tầng sinh mạch nên cao vọt mà thân không to thêm.', '20 + 6 × 30 = 200 cm, taller than most adults. Bamboo has no cambium, so it soars without getting thicker.'),
            { svg: figP6, alt: q('Măng cao 20, thêm 30.', 'A shoot 20 tall, plus 30.') })
        ]
      },
      apply: {
        intro: q('Buồng chuối xanh, toà nhà đang xây, chai thuốc cho rau mau lớn.', 'Green bananas, a tower going up, a bottle to speed up vegetables.'),
        questions: [
          mc('b11pg-a1', 'real-world',
            q('Nhà con có buồng chuối xanh, hai hôm nữa cần chín để cúng. Làm sao cho an toàn?', 'Your family has green bananas that must be ripe in two days for an offering. What is a safe way?'),
            [
              [q('Ủ kín chung với vài quả đã chín', 'Seal them up with a few ripe fruits'), q('Quả chín toả ethylene, cả thùng chín theo.', 'Ripe fruit gives off ethylene and the rest follow.'), true],
              [q('Ngâm vào thuốc lạ không nhãn', 'Soak them in an unlabelled chemical'), q('Ai biết trong chai đó có gì?', 'Who knows what is in that bottle?')],
              [q('Cất vào ngăn mát tủ lạnh', 'Keep them in the fridge'), q('Lạnh làm quả chín nhanh hay chậm lại?', 'Does cold speed ripening or slow it?')],
              [q('Bày riêng từng quả ra trước quạt', 'Lay each one apart before a fan'), q('Gió thổi thì khí quả toả ra còn ở lại không?', 'With a breeze, does the gas from the fruit stay?')]
            ],
            q('Muốn giữ chuối lâu thì làm ngược lại: để chỗ thoáng, xa quả chín. Tàu chở chuối cũng hút bỏ khí này.', 'To keep bananas longer do the reverse: an airy place far from ripe fruit. Banana ships remove this gas too.'),
            { svg: figA1, alt: q('Ba quả chuối xanh và cái thùng.', 'Three green bananas and a box.') }),
          mc('b11pg-a2', 'connect',
            q('Thợ xây nhà cao tầng: tầng mới luôn đặt trên cùng, cửa tầng trệt vẫn ở chỗ cũ. Giống điều gì trong bài?', 'Builders raise a tower: each new floor goes on top, and the ground-floor door stays put. What is this like?'),
            [
              [q('Hạt ngủ chờ thời tiết', 'A seed asleep, waiting'), q('Hạt ngủ có cao thêm không?', 'Does a sleeping seed get taller?')],
              [q('Chuối chín lây sang nhau', 'Bananas ripening together'), q('Tầng này có làm tầng kia đổi không?', 'Does one floor change the next?')],
              [q('Cúc đợi đêm dài', 'Mums waiting for long nights'), q('Thợ xây có đợi đêm dài không?', 'Do builders wait for long nights?')],
              [q('Cây vươn cao từ ngọn', 'A tree rising from its top'), q('Phần dưới đứng yên, phần mới thêm ở trên.', 'The lower part stays, new parts go on top.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tầng trệt không tự to ra, còn gốc cây thì mỗi năm một to.', 'The picture breaks at one point: a ground floor does not widen by itself, while a trunk thickens each year.'),
            { svg: figA2, alt: q('Ngôi nhà ba tầng, tầng mới ở trên.', 'A three-floor house, the new floor on top.') }),
          {
            id: 'b11pg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con rủ: “Phun thuốc tăng trưởng thật đậm cho rau, mai cắt bán luôn.” Con khuyên bạn thế nào?', 'A friend says: “Spray the vegetables with strong growth hormone and sell them tomorrow.” What do you advise?'),
            figure: { svg: figA3, alt: q('Chai thuốc phun lên cây.', 'A bottle spraying a plant.') },
            points: [
              q('Hormone chỉ cần liều rất nhỏ; đậm quá thì cây méo mó, yếu.', 'Hormones work in tiny doses; too strong and plants grow weak and twisted.'),
              q('Phải dùng loại được phép, đúng nhãn, chờ đủ ngày mới cắt.', 'Use an approved kind, follow the label, and wait the full days to harvest.'),
              q('Đủ nắng, nước và phân thì rau cũng lớn khoẻ.', 'With sun, water and fertiliser, vegetables grow well too.')
            ],
            model: q('Đừng, hormone chỉ cần chút xíu, phun đậm thì rau dài ngoằng, mềm, dễ gãy. Thuốc nào cũng phải đúng nhãn và đợi đủ ngày cách li mới được cắt bán. Mình bón phân, tưới đủ, để rau có nắng, chờ thêm ít hôm là được.', 'Do not. Hormones need just a trace; too much makes stems long, soft and easy to snap. Any product must follow its label and the full waiting days before harvest. Feed them, water them, give them sun and wait a few days more.'),
            explain: q('Ngày cách li là số ngày từ lần phun cuối tới lúc thu hoạch, in trên nhãn. Nhà con mua rau cũng nên rửa kĩ dưới vòi nước.', 'The waiting period is the days from the last spray to harvest, printed on the label. Wash bought vegetables well under running water too.')
          }
        ],
        mission: q('Trồng một cây đậu trong cốc. Lấy bút chấm lên thân mỗi đoạn cách nhau 1 cm. Một tuần sau đo lại: khoảng nào dài ra, khoảng nào giữ nguyên?', 'Grow a bean in a cup. Mark dots on its stem 1 cm apart. A week later measure again: which gaps grew and which stayed the same?')
      },
      review: {
        cards: [
          { id: 'b11pg-r1', front: q('Mô phân sinh là gì?', 'What is a meristem?'), back: q('Nơi tế bào cây còn phân chia được.', 'A place where plant cells can still divide.') },
          { id: 'b11pg-r2', front: q('Vì sao thân cây gỗ có vòng?', 'Why does a trunk have rings?'), back: q('Mỗi năm tầng sinh mạch thêm một lớp gỗ.', 'Each year the cambium adds a layer of wood.') },
          { id: 'b11pg-r3', front: q('Vì sao bấm ngọn thì cây rậm nhánh?', 'Why does pinching the tip make a plant bushy?'), back: q('Hết auxin từ ngọn, chồi bên thức dậy.', 'With no auxin from the tip, side buds wake.') },
          { id: 'b11pg-r4', front: q('Ethylene làm gì?', 'What does ethylene do?'), back: q('Là chất khí làm quả chín và lá rụng.', 'It is a gas that ripens fruit and drops leaves.') },
          { id: 'b11pg-r5', front: q('Cây ngày ngắn cần gì để ra hoa?', 'What do short-day plants need to flower?'), back: q('Một đêm tối liền đủ dài.', 'A long enough unbroken night.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
