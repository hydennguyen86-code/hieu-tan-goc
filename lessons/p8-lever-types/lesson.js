/* KHTN 8: các loại đòn bẩy, lợi lực hay lợi đường đi, đòn bẩy trong dụng cụ và trong cơ thể (nối tiếp p8-lever).
 * Scope, terms and order checked against the grade-8 curriculum topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Naming: some books make two kinds (pivot in the middle; pivot at one end, with a sub-case that does not save force), others three. The lesson
 * says so in one note; no question asks for a kind by its number.
 * Sources, read 2026-12-26:
 * - Kinds by position, examples (claw hammer, pliers, scissors; nutcracker, bottle opener; tweezers, tongs, fishing rod, broom), a lever with the
 *   pivot in the middle may give more, less or the same force, force is traded for movement: https://en.wikipedia.org/wiki/Lever
 * - Lever: force ratio = ratio of the arms, force is gained at the expense of distance: OpenStax, College Physics 2e, 9.5 Simple Machines,
 *   https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines
 * - Muscles are attached close to joints, so they pull harder than the load (biceps at 4 cm, about 7 times the weight in their example), while a small
 *   contraction gives a large, fast movement: OpenStax, College Physics 2e, 9.6 Forces and Torques in Muscles and Joints,
 *   https://openstax.org/books/college-physics-2e/pages/9-6-forces-and-torques-in-muscles-and-joints
 * Standing on tiptoe is left out on purpose: many texts call it a force-saving lever, but the calf muscle pulls with more than the body weight.
 * All numbers in the lesson are invented ("giả sử") for an ideal lever: no friction, bar without weight. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['p8-lever-types/lever-lab'].model.draw;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, same = D.same, prop = D.prop, lever = D.lever, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', LOAD = '#c2410c', STEEL = '#94a3b8', SKIN = '#fcd9b6';
  var NB = '\u00a0', N = NB + 'N', CM = NB + 'cm';
  function q(vi, en) { return { vi: vi, en: en }; }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }

  /* ---------- tools ---------- */
  /** Hinge at the left, two arms; the hand squeezes at x = hx, the nut sits at x = nx. */
  function tongs(y, hx, nx) {
    return '<g class="tongs" data-o="50" data-hand="' + hx + '" data-load="' + nx + '">' + [-1, 1].map(function (k) { return line('M50,' + y + ' C60,' + (y + 34 * k) + ' 90,' + (y + 30 * k) + ' 350,' + (y + 30 * k), STEEL, 11); }).join('') + dot(50, y, 9, '#ffffff') +
      '<ellipse cx="' + nx + '" cy="' + y + '" rx="24" ry="21" fill="#b45309" stroke="' + INK + '" stroke-width="2.5"/>' + line('M' + (nx - 22) + ',' + y + ' h44', INK, 2) +
      arrow(hx, y - 86, hx, y - 42, BLUE, 6) + arrow(hx, y + 86, hx, y + 42, BLUE, 6) + lab(hx + 40, y - 70, 'Tay', 'Hand', BLUE) + same(20, y + 8, 'O') + '</g>';
  }
  /** Two crossing blades: pivot (px, py), blade length L to the left, handle length R to the right, slope k. */
  function shears(px, py, L, R, k, ring) {
    return [-1, 1].map(function (s) { var x = px + R, y = py + s * k * R; return line('M' + (px - L) + ',' + (py - s * k * L).toFixed(1) + ' L' + px + ',' + py, STEEL, 9) + line('M' + px + ',' + py + ' L' + x + ',' + y.toFixed(1), INK, 7) + (ring ? '<circle cx="' + (x + 15) + '" cy="' + (y + s * 8).toFixed(1) + '" r="16" fill="none" stroke="' + INK + '" stroke-width="6"/>' : ''); }).join('') + dot(px, py, 6, '#ffffff');
  }
  /** A flat scheme, 40 px a mark: pivot O, hand H, load L on a bar at height y. */
  function mini(y, o, h, l) {
    var a = Math.min(o, h, l), b = Math.max(o, h, l), marks = '', oneSide = (h - o) * (l - o) > 0;
    for (var x = o - 40 * Math.floor((o - a) / 40); x <= b; x += 40) marks += ' M' + x + ',' + (y - 6) + ' v12';
    return '<g class="mini" data-hand="' + Math.abs(h - o) + '" data-load="' + Math.abs(l - o) + '">' + prop(o, y) + line('M' + a + ',' + y + ' H' + b, INK, 6) + line(marks.trim(), INK, 2.5) +
      (oneSide ? arrow(h, y - 6, h, y - 44, BLUE, 6) : arrow(h, y - 44, h, y - 8, BLUE, 6)) + rect(l - 13, y - 30, 26, 26, '#fdba74', LOAD, 3) + '</g>';
  }
  function legend(y) { return arrow(60, y - 22, 60, y + 10, BLUE, 6) + lab(110, y, 'Tay', 'Hand', BLUE) + rect(200, y - 20, 26, 26, '#fdba74', LOAD, 3) + lab(270, y, 'Vật', 'Load', LOAD); }

  var figHook = card(same(368, 98, 'A') + tongs(94, 300, 104) + line('M16,184 H384', '#cbd5e1', 2) + same(376, 226, 'B') + tongs(276, 140, 326), 370);
  var figMiddleO = card(rect(56, 99, 58, 14, '#fdba74', LOAD, 2) + shears(170, 106, 126, 140, 0.32, true) + arrow(300, 14, 300, 54, BLUE, 6) + arrow(300, 198, 300, 158, BLUE, 6) + lab(250, 30, 'Tay', 'Hand', BLUE) + same(170, 78, 'O') + lab(85, 178, 'Vật', 'Load', LOAD), 214);
  var figMiddleLoad = card(tongs(94, 300, 104) + lab(104, 158, 'Vật', 'Load', LOAD), 194);
  var figMiddleHand = card(tongs(94, 140, 326) + lab(326, 158, 'Vật', 'Load', LOAD), 194);
  var figRule = card(legend(34) + lab(200, 92, 'Tay xa O hơn: lợi lực', 'Hand farther: less force', GREEN) + mini(172, 60, 340, 140) + lab(200, 236, 'Vật xa O hơn: thiệt lực', 'Load farther: more force', RED) + mini(316, 60, 140, 340), 360);

  var figTilt = card(lever({ a: 7.5, b: 2.5 }, 12), 250);
  function bars(y, vi, en, a, b, k, unit) {
    function row(yy, w1, w2, v, c) { return lab(14, yy, w1, w2, c, 'start') + '<rect class="m" x="92" y="' + (yy - 17) + '" width="' + k * v + '" height="26" fill="' + c + '" data-v="' + v + '"/>' + same(102 + k * v, yy + 4, v + unit, INK, 'start'); }
    return lab(200, y, vi, en, INK) + row(y + 56, 'Tay', 'Hand', a, BLUE) + row(y + 104, 'Vật', 'Load', b, LOAD);
  }
  var figMeasure = card(bars(30, 'Lực', 'Force', 2, 6, 34, N) + line('M16,172 H384', '#cbd5e1', 2) + bars(202, 'Quãng đường', 'Distance moved', 30, 10, 6.8, CM), 344);
  var figFar = card(lever({ a: 2.5, b: 7.5 }, 5), 250);

  /* ---------- body ---------- */
  function limb(x1, y1, x2, y2, w) { return line('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, '#e7b98f', w + 5) + line('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, SKIN, w); }
  var figArm = card(limb(110, 40, 110, 192, 40) + limb(110, 192, 318, 192, 34) + dot(110, 192, 9, '#ffffff') + dot(318, 150, 24, '#fdba74', LOAD) + arrow(142, 186, 142, 92, BLUE, 8) + arrow(318, 216, 318, 258, LOAD, 7) +
    lab(224, 92, 'Cơ kéo', 'Muscle pull', BLUE) + lab(326, 86, 'Vật', 'Load', LOAD) + same(62, 200, 'O'), 272);
  function pol(r, deg) { var t = deg * Math.PI / 180; return (110 + r * Math.cos(t)).toFixed(1) + ',' + (200 - r * Math.sin(t)).toFixed(1); }
  var figArmFar = card(limb(110, 40, 110, 200, 40) + line('M110,200 L320,200', '#e7b98f', 5, ' stroke-dasharray="9 8"') + '<g transform="rotate(-32 110 200)">' + limb(110, 200, 300, 200, 32) + '</g>' + dot(110, 200, 9, '#ffffff') +
    line('M' + pol(216, 0) + ' A216,216 0 0 0 ' + pol(216, 32), LOAD, 6, ' class="path" data-r="216"') + line('M' + pol(34, 0) + ' A34,34 0 0 0 ' + pol(34, 32), BLUE, 6, ' class="path" data-r="34"') +
    lab(236, 34, 'Tay đi xa', 'Hand goes far', LOAD) + lab(210, 246, 'Cơ co một chút', 'Muscle shortens a little', BLUE), 282);
  function neck(x, d) {   // O at (x, 128); the weight of the head acts d in front of O
    return line('M' + x + ',128 Q' + (x - 2) + ',150 ' + (x - 12) + ',178', STEEL, 12) + '<circle cx="' + (x + d) + '" cy="82" r="36" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x + d + 20, 76, 3, INK) +
      dot(x, 128, 7, '#ffffff') + arrow(x - 24, 112, x - 34, 172, BLUE, 6) + arrow(x + d, 88, x + d, 158, LOAD, 6) + line('M' + x + ',186 H' + (x + d) + ' M' + x + ',180 v12 M' + (x + d) + ',180 v12', GREEN, 3, ' class="gap" data-d="' + d + '"');
  }
  var figNeck = card(neck(96, 14) + neck(276, 46) + lab(100, 220, 'Đầu thẳng', 'Head up', INK) + lab(292, 220, 'Đầu cúi', 'Head bent', INK), 256);

  /* ---------- choosing ---------- */
  var figChoose = card(shears(110, 66, 50, 230, 0.2, false) + lab(200, 142, 'Cần lực: cán dài, lưỡi ngắn', 'Need force: long handles', GREEN) + line('M16,184 H384', '#cbd5e1', 2) + shears(250, 240, 210, 80, 0.17, true) + lab(200, 316, 'Cần đi xa: lưỡi dài', 'Need distance: long blades', LOAD), 352);
  var figPrice = card(mini(66, 60, 220, 140) + arrow(200, 88, 200, 122, GREY, 5) + mini(176, 60, 380, 140) + lab(200, 240, 'Lực nhỏ đi, tay đi xa hơn', 'Less force, longer hand path', GREEN), 276);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function col(x, c, bg, w) { return arrow(x - 60, 80, x - 60, 126, c, 4) + lab(x + 20, 98, w[0][0], w[0][1], c) + box(x - 91, 132, 182, 62, bg, c) + lab(x, 158, w[1][0], w[1][1]) + arrow(x - 60, 198, x - 60, 244, c, 4) + lab(x + 20, 216, 'đổi lại', 'in return', c) +
    box(x - 91, 250, 182, 62, bg, c) + lab(x, 276, w[2][0], w[2][1]) + arrow(x - 60, 316, x - 60, 362, c, 4) + lab(x + 20, 334, 'như ở', 'as in', c) + box(x - 91, 368, 182, 62, bg, c) + lab(x, 394, w[3][0], w[3][1]); }
  var figSummary = card(box(12, 12, 376, 62, '#dbeafe', BLUE) + lab(200, 38, 'Tay hay vật xa O hơn?', 'Hand or load farther from O?') +
    col(103, GREEN, '#dcfce7', [['tay', 'hand'], ['Lợi lực', 'Less force'], ['Tay đi xa', 'Hand goes far'], ['Kẹp hạt', 'Nutcracker']]) + col(297, LOAD, '#ffedd5', [['vật', 'load'], ['Thiệt lực', 'More force'], ['Vật đi xa', 'Load goes far'], ['Cẳng tay', 'Forearm']]), 444);

  /* ---------- question figures ---------- */
  var figPots = card(legend(34) + same(24, 122, 'A') + mini(114, 80, 360, 200) + same(24, 222, 'B') + mini(214, 200, 320, 80) + same(24, 322, 'C') + mini(314, 280, 360, 80), 356);
  var figRod = card(line('M50,214 L290,109', '#a16207', 8) + line('M290,109 L370,74', '#ca8a04', 6, ' class="added" stroke-dasharray="12 7"') + line('M370,74 V176', GREY, 2) + '<path d="M370,176 q-20,22 0,48 q20,-26 0,-48 Z M370,222 l-12,16 h24 Z" fill="#fdba74" stroke="' + LOAD + '" stroke-width="2.5"/>' +
    dot(50, 214, 8, '#ffffff') + arrow(130, 170, 130, 116, BLUE, 6) + same(50, 250, 'O') + lab(130, 74, 'Tay', 'Hand', BLUE) + lab(262, 40, 'Đốt nối', 'New part', '#a16207'), 264);
  var figElbow = card(limb(160, 30, 160, 122, 34) + limb(122, 122, 316, 122, 26) + dot(160, 122, 9, '#ffffff') + rect(272, 138, 116, 12, '#cbd5e1', INK, 2) + arrow(124, 116, 124, 34, BLUE, 7) + arrow(316, 58, 316, 104, LOAD, 6) + lab(62, 74, 'Cơ sau', 'Triceps', BLUE) + lab(316, 24, 'Lực ấn', 'Push', LOAD) + lab(160, 172, 'Khuỷu', 'Elbow', INK), 212);
  var figBrake = card(line('M24,196 H384', STEEL, 16) + line('M70,120 L350,134', INK, 9) + line('M70,120 V188', INK, 5) + dot(70, 120, 9, '#ffffff') + same(34, 128, 'O') + line('M160,124 V24', RED, 4) + dot(160, 124, 6, RED) + dot(112, 122, 6, '#ffffff', RED) + arrow(154, 152, 118, 152, RED, 4) +
    lab(238, 78, 'Dây phanh', 'Brake cable', RED) + arrow(326, 62, 326, 120, BLUE, 6) + lab(326, 26, 'Ngón tay', 'Fingers', BLUE), 216);
  var figPedal = card('<rect x="246" y="58" width="134" height="104" rx="6" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' + line('M240,48 H386', INK, 8) + line('M60,184 H340', INK, 8, ' class="bar"') + line('M340,180 V58', LOAD, 5) + arrow(60, 112, 60, 172, BLUE, 6) + lab(60, 66, 'Chân', 'Foot', BLUE) + lab(163, 100, 'Nắp', 'Lid', INK) + arrow(196, 90, 232, 56, GREY, 3) +
    [1, 2, 3].map(function (n) { return '<g class="place" data-x="' + (60 + 70 * n) + '">' + prop(60 + 70 * n, 184) + same(60 + 70 * n, 242, String(n)) + '</g>'; }).join(''), 258);
  var figGrab = card(line('M60,92 H250', STEEL, 10) + line('M60,92 q-26,8 -26,44 M60,92 q30,14 18,52', INK, 7) + line('M250,92 L300,48 L330,58 M250,92 L300,136 L330,126', INK, 7) + '<rect x="318" y="66" width="70" height="52" rx="12" fill="#bae6fd" stroke="' + INK + '" stroke-width="2.5"/>' + lab(60, 184, 'Tay bóp', 'Squeeze', BLUE) + lab(350, 164, 'Chai', 'Bottle', INK), 220);
  var figPliers = card(shears(130, 84, 74, 210, 0.2, false) + lab(92, 146, 'Mũi', 'Jaw', LOAD) + lab(240, 146, 'Cán', 'Handle', BLUE) + same(130, 58, 'O'), 184);
  var figPump = card(rect(70, 96, 56, 128, '#93c5fd') + line('M126,150 H166 V172', INK, 9) + line('M98,96 V60', INK, 5) + line('M98,60 L262,92', INK, 9) + line('M262,92 L374,114', GREY, 6, ' stroke-dasharray="10 8"') + line('M146,70 V96 H126', INK, 5) + dot(146, 69, 8, '#ffffff') + same(150, 46, 'O') + lab(262, 134, 'Cán cũ', 'Old handle', INK) + lab(322, 56, 'Nối thêm', 'Added', GREY), 240);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altO = q('Cái kéo: chốt O ở giữa, tờ giấy ở lưỡi bên trái, tay bóp cán bên phải.', 'Scissors: rivet O in the middle, paper at the blades on the left, the hand on the handles on the right.');
  var altRule = q('Hai thanh có O ở đầu trái. Thanh trên: tay ở xa, vật ở gần O. Thanh dưới: tay ở gần, vật ở xa O.', 'Two bars with O at the left end. Upper bar: hand far, load near O. Lower bar: hand near, load far from O.');
  var altMeasure = q('Bốn thanh số liệu: lực của tay 2 N, của vật 6 N; tay đi 30 cm, vật đi 10 cm.', 'Four data bars: hand force 2 N, load 6 N; the hand moves 30 cm, the load 10 cm.');
  var altArmFar = q('Cẳng tay quay quanh khuỷu. Cung nhỏ gần khuỷu là chỗ cơ bám, cung dài là đường đi của bàn tay.', 'The forearm turns about the elbow. The short arc near the elbow is where the muscle is attached; the long arc is the path of the hand.');
  var altChoose = q('Kéo cắt cành có cán dài, lưỡi ngắn. Kéo cắt giấy có lưỡi dài, cán ngắn.', 'A pruner has long handles and short blades. Paper scissors have long blades and short handles.');

  KL.registerLesson({
    id: 'p8-lever-types', version: 1, minutes: 28,
    summary: q('Vì sao có đòn bẩy giúp nhẹ tay, có đòn bẩy lại nặng tay hơn mà người ta vẫn dùng?', 'Why do some levers make work lighter, while others make it harder and people still use them?'),
    terms: [q('điểm tựa', 'pivot (fulcrum)'), q('lực tác dụng của tay', 'effort'), q('vật (tải)', 'load'), q('lợi lực', 'saving force'), q('thiệt lực', 'costing force'), q('lợi đường đi', 'gaining distance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-26', title: q('Đòn bẩy, các loại đòn bẩy và cách dùng', 'Levers, their kinds and uses'), url: 'https://www.youtube.com/watch?v=3H0wBzZowP0' },
      { kind: 'video', lang: 'vi', source: 'PHCN Online', verified: '2026-12-26', title: q('Các loại đòn bẩy trong cơ thể người', 'Kinds of levers in the human body'), url: 'https://www.youtube.com/watch?v=r1nAOwlqRPY' },
      { kind: 'video', lang: 'en', source: 'The Open Educator', verified: '2026-12-26', title: q('Đòn bẩy trong cơ thể, có ví dụ (tiếng Anh)', 'Levers in the human body with examples'), url: 'https://www.youtube.com/watch?v=VQjaIvx5iRM' }
    ],
    steps: {
      hook: {
        scenario: q('Minh có hai cái kẹp thép dài bằng nhau, cứng như nhau. Dùng kẹp A, Minh bóp nhẹ là hạt óc chó vỡ. Dùng kẹp B, Minh bóp đỏ cả tay mà hạt vẫn nguyên.',
          'Minh has two steel tongs of the same length and stiffness. With A, a gentle squeeze cracks a walnut. With B, Minh squeezes until the hand turns red and the nut stays whole.'),
        figure: { svg: figHook, alt: q('Hai cái kẹp đều có chốt O ở đầu trái. Kẹp A: hạt ở gần O, tay bóp ở xa. Kẹp B: tay bóp ở gần O, hạt ở đầu xa.', 'Two tongs, both hinged at O on the left. A: the nut is near O and the hand far away. B: the hand is near O and the nut at the far end.') },
        prompt: q('Vì sao kẹp B khó làm vỡ hạt hơn?', 'Why is it harder to crack the nut with B?'),
        options: [{ text: q('Hạt kẹp ở B cứng hơn hạt ở A', 'The nut in B is harder than in A') }, { text: q('Tay bóp gần O, hạt lại ở xa O', 'The hand is near O, the nut far away') }, { text: q('Kẹp B không phải là đòn bẩy', 'B is not a lever, only A is one') }],
        answer: 1,
        reveal: q('Cả hai đều là đòn bẩy quay quanh O. Ở kẹp A, tay xa O hơn hạt nên lực ép lên hạt lớn hơn lực tay. Ở kẹp B thì ngược lại. Kẹp B vẫn có ích, vì nó giỏi việc khác.',
          'Both are levers turning about O. In A the hand is farther from O than the nut, so the nut is pressed harder than the hand squeezes. In B it is the other way round. B is still useful: it is good at something else.')
      },
      explore: {
        intro: q('Có hai trò. **Lợi hay thiệt lực**: con so khoảng cách của tay và của vật tới O. **Vật đi bao xa**: con đoán vật lên bao nhiêu khi tay đi một đoạn. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Less or more force**: compare how far hand and load are from O. **How far it moves**: guess how much the load rises when the hand moves. Only the first guess of each one counts.'),
        widget: 'p8-lever-types/lever-lab',
        tasks: [
          { id: 'p8lt-t1', auto: true, text: q('Trò Lợi hay thiệt lực: đoán đúng ngay lần đầu 4 thanh.', 'Less or more force: guess 4 bars right the first time.') },
          { id: 'p8lt-t2', auto: true, text: q('Trò Vật đi bao xa: đoán đúng ngay lần đầu 4 thanh.', 'How far it moves: guess 4 bars right the first time.') },
          { id: 'p8lt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: thanh nào nhẹ tay thì tay phải đi xa hay gần hơn vật?', 'Answer for yourself, then tick: when a bar is easy on the hand, does the hand move more or less than the load?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Điểm nào nằm ở giữa?', 'Which point is in the middle?'), items: [
          item(figMiddleO, altO, q('Cái kéo có điểm tựa O ở giữa. Tay ở một bên, tờ giấy ở bên kia.', 'Scissors have the pivot O in the middle. The hand is on one side, the paper on the other.')),
          item(figMiddleLoad, q('Kẹp hạt: chốt O ở đầu trái, hạt ở giữa, tay bóp ở đầu phải.', 'Nutcracker: hinge O at the left end, the nut in the middle, the hand at the right end.'), q('Kẹp hạt có vật ở giữa. Tay luôn xa O hơn vật nên luôn lợi lực.', 'A nutcracker has the load in the middle. The hand is always farther from O, so it always saves force.')),
          item(figMiddleHand, q('Kẹp gắp: chốt O ở đầu trái, tay bóp ở giữa, vật ở đầu phải.', 'Tongs: hinge O at the left end, the hand in the middle, the load at the right end.'), q('Kẹp gắp có tay ở giữa. Vật luôn xa O hơn tay nên luôn thiệt lực.', 'Tongs have the hand in the middle. The load is always farther from O, so they always cost force.')),
          item(figRule, altRule, q('Con so hai khoảng cách tới O. Tay xa hơn thì lợi lực, vật xa hơn thì thiệt lực.', 'Compare the two distances to O. Hand farther: less force. Load farther: more force.'))
        ] },
        { type: 'callout', kind: 'tip', text: q('Tên gọi các loại đòn bẩy không giống nhau ở mọi sách, có sách chia hai loại, có sách chia ba. Con cứ nhìn vị trí O, tay và vật.', 'Books do not all name the kinds of lever alike: some have two, some three. Just look at the places of O, hand and load.') },
        { type: 'chain', title: q('Lợi lực thì phải trả bằng gì?', 'What is the price of saving force?'), items: [
          item(figTilt, q('Thanh nghiêng quanh O. Đầu tay cách O 75 cm đi xuống một đoạn dài, đầu vật cách O 25 cm đi lên một đoạn ngắn.', 'A bar tilts about O. The hand end, 75 cm from O, goes down a long way; the load end, 25 cm from O, rises a little.'), q('Thanh cứng quay quanh O. Đầu nào xa O hơn thì đi quãng đường dài hơn.', 'A stiff bar turns about O. The end farther from O travels farther.')),
          item(figMeasure, altMeasure, q('Giả sử một nhóm đo được như hình. Lực của tay bằng một phần ba, nhưng tay đi dài gấp ba.', 'Suppose a group measured this. The hand force is one third, but the hand travels three times as far.')),
          item(figFar, q('Tay cách O 25 cm đi xuống một đoạn ngắn, vật cách O 75 cm được nâng lên cao.', 'The hand, 25 cm from O, moves a little; the load, 75 cm from O, is lifted high.'), q('Đổi chỗ thì ngược lại. Tay nặng hơn, nhưng chỉ nhích một chút là vật đi xa và nhanh.', 'Swap them and it reverses. The hand works harder, but a small move sends the load far and fast.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Đòn bẩy cho ta lực miễn phí? Không. Lợi lực bao nhiêu lần thì thiệt đường đi bấy nhiêu lần, còn ma sát thì làm tốn thêm chút lực.', 'Does a lever give force for free? No. The force you save, you pay for in distance by the same factor, and friction costs a little more.') },
        { type: 'check', question: mc('p8lt-c1', 'explain', q('Ba cách kê thanh gỗ để nâng cùng một chậu cây, như hình. Tay đi một đoạn như nhau thì chậu ở hình nào lên cao nhất?', 'Three ways to prop a bar to lift the same plant pot, as shown. If the hand moves equally far, on which bar does the pot rise highest?'), [
          [q('Hình A', 'Bar A'), q('Con đếm vạch từ O tới chậu và từ O tới tay. Bên nào ít vạch hơn?', 'Count the marks from O to the pot and from O to the hand. Which is fewer?')],
          [q('Hình B', 'Bar B'), q('Con đếm vạch hai bên O. Chậu có đi xa hơn tay không?', 'Count the marks on both sides of O. Does the pot travel farther than the hand?')],
          [q('Hình C', 'Bar C'), q('Chậu cách O 5 vạch, tay chỉ cách O 2 vạch.', 'The pot is 5 marks from O, the hand only 2.'), 1]
        ], q('Chậu ở C đi xa gấp 2,5 lần tay, ở B đi bằng tay, còn ở A thì đi ít hơn. Bù lại, C là cách nặng tay nhất.', 'On C the pot moves 2.5 times as far as the hand, on B just as far, and on A less. In return, C is the hardest on the hand.'),
          { svg: figPots, alt: q('Ba thanh có vạch chia đều. A: O ở đầu trái, chậu cách O 3 vạch, tay cách O 7 vạch. B: O ở giữa, chậu và tay đều cách O 3 vạch. C: chậu cách O 5 vạch, tay ở bên kia cách O 2 vạch.', 'Three bars with even marks. A: O at the left end, pot 3 marks and hand 7 marks from O. B: O in the middle, pot and hand both 3 marks away. C: pot 5 marks from O, hand 2 marks away on the other side.') }) },
        { type: 'chain', title: q('Đòn bẩy trong cơ thể', 'Levers in the body'), items: [
          item(figArm, q('Cẳng tay nằm ngang, khuỷu là điểm tựa O. Cơ kéo lên ở sát khuỷu, vật nằm trên bàn tay ở đầu xa.', 'The forearm is level, the elbow is pivot O. The muscle pulls up close to the elbow; the load is on the hand at the far end.'), q('Khuỷu là điểm tựa. Cơ bám sát khuỷu, vật ở tận bàn tay, nên cơ phải kéo mạnh hơn trọng lượng vật.', 'The elbow is the pivot. The muscle is attached close by and the load is far out, so the muscle pulls harder than the load weighs.')),
          item(figArmFar, altArmFar, q('Đổi lại, cơ chỉ co một chút là bàn tay đã đi xa. Nhờ thế con ném và vung tay được nhanh.', 'In return, the muscle shortens a little and the hand goes far. That is how you throw and swing fast.')),
          item(figNeck, q('Hai cái đầu trên cổ. Khi cúi, mũi tên trọng lượng của đầu nằm xa điểm tựa hơn khi thẳng.', 'Two heads on necks. When bent forward, the weight arrow of the head is farther from the pivot than when upright.'), q('Đầu tựa trên đỉnh cổ. Càng cúi, trọng lượng đầu càng xa điểm tựa, cơ sau gáy phải kéo càng mạnh.', 'The head rests on the neck. The more it bends, the farther its weight is from the pivot and the harder the neck muscles pull.'))
        ] },
        { type: 'check', question: mc('p8lt-c2', 'explain', q('Giả sử chỗ cơ bám đi lên 3' + CM + ' thì bàn tay đi lên 27' + CM + '. Tay nâng gói đường 10' + N + '. Bỏ qua trọng lượng cẳng tay, cơ phải kéo bao nhiêu?', 'Suppose the hand rises 27' + CM + ' when the muscle\'s attachment rises 3' + CM + '. The hand lifts 10' + N + ' of sugar. Ignoring the forearm\'s weight, how hard must the muscle pull?'), [
          [q('30' + N, '30' + N), q('Con mới dùng quãng đường của cơ. Bàn tay đi xa gấp mấy lần chỗ cơ bám?', 'You used only the muscle\'s distance. How many times farther does the hand go?')],
          [q('90' + N, '90' + N), q('27 gấp 3 chín lần, nên lực cơ cũng gấp chín.', '27 is nine times 3, so the pull is nine times too.'), 1],
          [q('270' + N, '270' + N), q('Con mới dùng quãng đường của bàn tay. Cần so nó với quãng đường của cơ.', 'You used only the hand\'s distance. Compare it with the muscle\'s distance.')]
        ], q('Lợi đường đi bao nhiêu lần thì thiệt lực bấy nhiêu lần. Bàn tay đi xa gấp 27 : 3 = 9 lần, nên cơ kéo 9 · 10 = 90' + N + '.', 'What you gain in distance you pay in force. The hand goes 27 ÷ 3 = 9 times as far, so the muscle pulls 9 · 10 = 90' + N + '.')) },
        { type: 'chain', title: q('Chọn và sửa dụng cụ', 'Choosing and changing tools'), items: [
          item(figChoose, altChoose, q('Trước hết con hỏi việc này cần lực hay cần đi xa. Cành cứng cần lực, tờ giấy dài cần lưỡi đi xa.', 'First ask whether the job needs force or distance. A tough twig needs force, a long sheet needs blades that travel far.')),
          item(figPrice, q('Thanh trên: tay cách O 4 vạch, vật cách O 2 vạch. Thanh dưới: vật vẫn chỗ cũ, tay ra xa tới 8 vạch.', 'Upper bar: hand 4 marks and load 2 marks from O. Lower bar: load in the same place, hand moved out to 8 marks.'), q('Muốn nhẹ tay, con đưa tay ra xa O hoặc đưa vật lại gần O. Cái giá là tay đi xa hơn.', 'To make it lighter, move the hand away from O or the load closer to it. The price is a longer path for the hand.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Dụng cụ thiệt lực là dụng cụ dở? Không. Khi vật nhẹ, ta cần đi xa, đi nhanh hoặc nhẹ nhàng hơn là cần lực lớn.', 'Is a tool that costs force a bad tool? No. With a light load we want reach, speed or a gentle touch more than a big force.') },
        { type: 'callout', kind: 'warning', text: q('Chỗ gần chốt và lưỡi bị ép rất mạnh. Con không để ngón tay vào đó. Dụng cụ cắt, bẩy nặng thì nhờ người lớn.', 'Near the hinge and the blades the squeeze is very strong. Keep your fingers out. Leave heavy cutting and prying tools to adults.') },
        { type: 'callout', kind: 'model', text: q('Các con số trong bài coi như không có ma sát, thanh cứng và rất nhẹ. Dụng cụ thật cần lực lớn hơn một chút.', 'The numbers here ignore friction and treat bars as stiff and very light. Real tools need a little more force.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tay hay vật xa O hơn? Nếu tay xa hơn thì lợi lực, đổi lại tay đi xa, như ở kẹp hạt. Nếu vật xa hơn thì thiệt lực, đổi lại vật đi xa, như ở cẳng tay.',
          'Question: is the hand or the load farther from O? Hand farther: less force, in return the hand goes far, as in a nutcracker. Load farther: more force, in return the load goes far, as in the forearm.') },
        keyPoints: [
          item(figRule, altRule, q('So khoảng cách từ O tới tay và tới vật.', 'Compare the distances from O to hand and load.')),
          item(figMeasure, altMeasure, q('Lợi lực mấy lần, thiệt đường đi bấy nhiêu lần.', 'Force saved is paid for in distance.')),
          item(figArmFar, altArmFar, q('Cẳng tay thiệt lực nhưng đi xa và nhanh.', 'The forearm costs force but moves far and fast.')),
          item(figChoose, altChoose, q('Chọn dụng cụ theo việc: cần lực hay cần đi xa.', 'Pick a tool by the job: force or distance.'))
        ],
        links: [
          { lesson: 'p8-lever', note: q('Con đã biết hai moment F · d bằng nhau thì đòn bẩy cân bằng. Vì vậy bên có d dài hơn chỉ cần lực nhỏ hơn.', 'You know a lever balances when the two moments F · d are equal. So the side with the longer d needs less force.') },
          { lesson: 'b8-movement', note: q('Cơ chỉ kéo được xương. Bài này cho thấy vì sao cơ phải kéo mạnh hơn trọng lượng của vật.', 'Muscles can only pull bones. This lesson shows why they pull harder than the load weighs.') }
        ]
      },
      practice: { questions: [
        { id: 'p8lt-p1', type: 'classify', kind: 'explain',
          prompt: q('Với mỗi dụng cụ, con tìm điểm tựa, chỗ tay đặt lực và vật. Điểm nào nằm ở giữa hai điểm kia?', 'For each tool, find the pivot, the hand force and the load. Which one lies between the other two?'),
          buckets: [{ id: 'o', label: q('Điểm tựa ở giữa', 'Pivot in the middle') }, { id: 'load', label: q('Vật ở giữa', 'Load in the middle') }, { id: 'hand', label: q('Tay ở giữa', 'Hand in the middle') }],
          items: [
            { text: q('Búa nhổ đinh: đầu búa tì lên gỗ, khe búa móc đinh, tay kéo cán', 'Claw hammer: its head rests on the wood, the claw grips a nail, the hand pulls the handle'), bucket: 'o', feedback: q('Búa quay quanh chỗ tì lên gỗ. Đinh ở một bên chỗ tì, cán ở bên kia.', 'It turns where the head rests on the wood. The nail is on one side, the handle on the other.') },
            { text: q('Dao bàn cắt giấy: lưỡi gắn chốt ở một đầu, tay ấn cán ở đầu kia', 'Desk paper cutter: the blade is hinged at one end, the hand presses the other end'), bucket: 'load', feedback: q('Tờ giấy bị cắt ở khoảng giữa chốt và cán.', 'The paper is cut somewhere between hinge and handle.') },
            { text: q('Chổi cán dài: tay trên giữ yên, tay dưới đẩy, đầu chổi hất rác', 'Long broom: the upper hand stays still, the lower hand pushes, the bristles sweep'), bucket: 'hand', feedback: q('Chổi quay quanh tay trên. Tay dưới đẩy ở khoảng giữa.', 'The broom turns about the upper hand. The lower hand pushes in between.') },
            { text: q('Cái mở nắp chai: đầu tì lên mặt nắp, móc kéo mép nắp, tay nâng cán', 'Bottle opener: its tip rests on top of the cap, a hook pulls the rim, the hand lifts the handle'), bucket: 'load', feedback: q('Từ đầu tì đi ra, con gặp mép nắp trước rồi mới tới tay.', 'Going out from the resting tip, you meet the rim first and then the hand.') },
            { text: q('Thanh sắt bẩy đá: kê lên viên gạch, một đầu dưới tảng đá, tay ấn đầu kia', 'Iron bar prying a rock: it rests on a brick, one end under the rock, hands press the other end'), bucket: 'o', feedback: q('Thanh quay quanh viên gạch, đá và tay ở hai bên.', 'The bar turns on the brick, with rock and hands on opposite sides.') },
            { text: q('Đôi đũa: đầu trên tựa vào bàn tay, ngón tay ép, đầu dưới gắp thức ăn', 'Chopsticks: the upper end rests in the hand, the fingers press, the lower tips hold food'), bucket: 'hand', feedback: q('Ngón tay ép ở khoảng giữa đầu tựa và đầu gắp.', 'The fingers press between the resting end and the tips.') }
          ],
          wrongFeedback: q('Con tìm chỗ đứng yên trước, đó là điểm tựa. Sau đó mới tìm chỗ tay đặt lực và chỗ vật chống lại.', 'Find the point that stays still first: that is the pivot. Then find where the hand acts and where the load resists.'),
          explain: q('Vật ở giữa thì chắc chắn lợi lực, tay ở giữa thì chắc chắn thiệt lực. Điểm tựa ở giữa thì phải so thêm hai khoảng cách.', 'Load in the middle always saves force; hand in the middle always costs force. With the pivot in the middle you must compare the two distances.') },
        { id: 'p8lt-p2', type: 'numeric', kind: 'compute',
          prompt: q('Dùng một đòn bẩy, tay ấn 50' + N + ' thì nâng được thùng hàng nặng 300' + N + '. Muốn thùng lên cao 4' + CM + ', tay phải ấn xuống bao nhiêu xăng-ti-mét? Bỏ qua ma sát.', 'With a lever, a hand pressing 50' + N + ' lifts a crate weighing 300' + N + '. To raise the crate 4' + CM + ', how many centimetres must the hand go down? Ignore friction.'),
          answer: 24, tolerance: 0, unit: q('cm', 'cm'),
          wrongFeedback: q('Con tính xem lực của tay nhỏ hơn trọng lượng thùng mấy lần. Số lần đó cho biết điều gì về quãng đường?', 'Find how many times smaller the hand force is than the crate\'s weight. What does that number say about the distances?'),
          commonErrors: [
            { value: 4, feedback: q('Hai đầu chỉ đi như nhau khi hai lực bằng nhau. Ở đây lực có bằng nhau không?', 'Both ends move equally far only when the forces are equal. Are they equal here?') },
            { value: 6, feedback: q('Con đã tìm ra số lần lợi lực. Dùng nó với quãng đường của thùng nhé.', 'You found how many times force is saved. Now use it with the crate\'s distance.') }
          ],
          explain: q('Lực nhỏ đi 300 : 50 = 6 lần nên tay đi dài gấp 6 lần, tức là 6 · 4 = 24' + CM + '.', 'The force is 300 ÷ 50 = 6 times smaller, so the hand goes 6 times as far: 6 · 4 = 24' + CM + '.') },
        mc('p8lt-p3', 'find-error', q('Chú Ba nối thêm một đốt vào cần câu như hình. Nam nói: “Đòn bẩy càng dài càng lợi lực, nên giật cá sẽ nhẹ hơn.” Coi cần rất cứng và nhẹ, Nam sai ở đâu?', 'Uncle Ba adds a section to his fishing rod, as shown. Nam says, “A longer lever saves more force, so lifting the fish will be easier.” Treat the rod as stiff and light. Where is Nam wrong?'), [
          [q('Đốt nối đưa cá ra xa O, không đưa tay ra xa', 'The new part moves the fish out, not the hand'), q('Khoảng cách của cá tăng, của tay thì giữ nguyên.', 'The fish\'s distance grows; the hand\'s stays the same.'), 1],
          [q('Cần câu chỉ có một đầu nên không là đòn bẩy', 'A rod has a single tip, so it is no lever'), q('Cần có quay quanh một điểm ở tay cầm không?', 'Does the rod turn about a point at the grip?')],
          [q('Nối dài phía nào thì lực giật cũng như cũ', 'Longer on either side, the force stays the same'), q('Thử nghĩ tới cần dài gấp mười lần. Giật lên có như cũ không?', 'Imagine a rod ten times as long. Would lifting feel the same?')]
        ], q('Phải hỏi dài thêm ở phía nào. Ở đây phía vật dài ra nên tay còn phải giật mạnh hơn. Cần dài có lợi ở chỗ khác, nó đưa cá đi xa và nhanh.', 'Ask which side got longer. Here it is the load\'s side, so the hand must pull even harder. A long rod helps in another way: it moves the fish far and fast.'),
          { svg: figRod, alt: q('Cần câu quay quanh O ở gốc, tay kéo lên ở gần gốc, con cá treo ở ngọn. Đốt mới được nối vào ngọn cần.', 'A rod turning about O at its butt, the hand pulling up near the butt, a fish hanging from the tip. The new section is added at the tip.') }),
        { id: 'p8lt-p4', type: 'order', kind: 'explain',
          prompt: q('Tay bóp bốn cái kìm mạnh như nhau. Khoảng cách đều tính từ chốt O. Xếp theo lực kẹp ở mũi kìm, từ nhỏ đến lớn.', 'A hand squeezes four pairs of pliers equally hard. Distances are measured from the rivet O. Order them by the grip force at the jaw, from smallest to largest.'),
          items: [
            { text: q('Cán 15' + CM + ', mũi 10' + CM, 'Handle 15' + CM + ', jaw 10' + CM) },
            { text: q('Cán 10' + CM + ', mũi 5' + CM, 'Handle 10' + CM + ', jaw 5' + CM) },
            { text: q('Cán 12' + CM + ', mũi 4' + CM, 'Handle 12' + CM + ', jaw 4' + CM) },
            { text: q('Cán 18' + CM + ', mũi 3' + CM, 'Handle 18' + CM + ', jaw 3' + CM) }
          ],
          wrongFeedback: q('Chỉ nhìn cán dài hay ngắn thì chưa đủ. Với mỗi kìm, con hỏi cán dài gấp mấy lần mũi.', 'The handle length alone is not enough. For each one, ask how many times the jaw length the handle is.'),
          explain: q('Cán dài gấp mũi 1,5 lần, 2 lần, 3 lần rồi 6 lần. Lực kẹp cũng lớn hơn lực tay đúng bấy nhiêu lần.', 'The handles are 1.5, 2, 3 and 6 times the jaws. The grip is larger than the hand force by the same factors.'),
          figure: { svg: figPliers, alt: q('Cái kìm có chốt O. Mũi kìm ngắn ở bên trái, cán dài ở bên phải.', 'Pliers with rivet O. The short jaw is on the left, the long handles on the right.') } },
        mc('p8lt-p5', 'connect', q('Ở bài Hệ vận động, con biết cơ chỉ kéo chứ không đẩy. Khi con ấn tay xuống bàn, cơ sau kéo mẩu xương nhô ra phía sau khuỷu, như hình. Đòn bẩy này thế nào?', 'In the lesson on movement you learned that muscles pull and never push. When you press on a table, the triceps pulls the bit of bone behind the elbow, as shown. What is true of this lever?'), [
          [q('Điểm tựa ở giữa, cơ kéo nhẹ hơn lực ấn', 'Pivot in the middle, muscle pulls less than the push'), q('Con xem hình. Từ khuỷu tới cơ và từ khuỷu tới bàn tay, đoạn nào dài hơn?', 'Look at the picture. Which is longer, elbow to muscle or elbow to hand?')],
          [q('Cơ ở giữa, cơ kéo mạnh hơn lực ấn', 'Muscle in the middle, pulls more than the push'), q('Cơ sau và bàn tay nằm cùng một bên khuỷu hay ở hai bên?', 'Are the triceps and the hand on the same side of the elbow or on opposite sides?')],
          [q('Điểm tựa ở giữa, cơ kéo mạnh hơn lực ấn', 'Pivot in the middle, muscle pulls more than the push'), q('Khuỷu nằm giữa, và cơ bám rất sát khuỷu.', 'The elbow is between them, and the muscle is attached very close to it.'), 1]
        ], q('Điểm tựa ở giữa chưa đủ để lợi lực. Cơ sau chỉ cách khuỷu một đoạn ngắn, bàn tay thì ở xa, nên cơ phải kéo mạnh hơn lực ấn nhiều lần.', 'A pivot in the middle is not enough to save force. The triceps is only a short way from the elbow and the hand is far, so it pulls many times harder than the push.'),
          { svg: figElbow, alt: q('Cánh tay thẳng đứng, cẳng tay nằm ngang, bàn tay ấn xuống mặt bàn. Cơ sau kéo lên ở mẩu xương ngắn phía bên kia khuỷu.', 'Upright upper arm, level forearm, hand pressing down on a table. The triceps pulls up on a short piece of bone on the other side of the elbow.') }),
        mc('p8lt-p6', 'what-if', q('Thợ dời chỗ móc dây trên tay phanh xe đạp lại gần trục O để bóp nhẹ hơn. Ngón tay vẫn bóp vào được một đoạn như cũ. Muốn phanh vẫn ăn, thợ phải đặt má phanh thế nào?', 'A mechanic moves the cable hook on a bicycle brake lever closer to pivot O, so squeezing is easier. The fingers still squeeze through the same distance. For the brake to work, how must the pads be set?'), [
          [q('Xa vành xe hơn trước', 'Farther from the rim than before'), q('Chỗ móc gần O hơn thì mỗi lần bóp, dây được kéo dài hay ngắn hơn?', 'With the hook nearer O, is the cable pulled more or less per squeeze?')],
          [q('Sát vành xe hơn trước', 'Closer to the rim than before'), q('Dây được kéo ít hơn nên má phanh chỉ đi một đoạn ngắn.', 'The cable is pulled less, so the pads travel only a short way.'), 1],
          [q('Cách vành y như trước', 'Same gap as before'), q('Má phanh đi được bao xa là nhờ dây. Đoạn dây kéo có còn như cũ không?', 'The cable moves the pads. Is the pulled length still the same?')]
        ], q('Chỗ móc gần O thì lợi lực nhiều hơn, nhưng đi được ít hơn. Khe hở cũ có thể quá rộng, bóp hết tay mà má phanh chưa chạm vành. Chỉnh phanh là việc của thợ.', 'A hook nearer O saves more force but moves less. The old gap may be too wide: the lever is fully squeezed before the pads touch. Brakes should be adjusted by a mechanic.'),
          { svg: figBrake, alt: q('Tay phanh quay quanh O. Dây phanh màu đỏ móc gần O, ngón tay bóp ở đầu xa. Một chấm trắng gần O hơn là chỗ móc mới.', 'A brake lever turning about O. The red cable is hooked near O, the fingers squeeze the far end. A white dot closer to O is the new hook place.') })
      ] },
      apply: {
        intro: q('Giờ con làm người thiết kế. Con hỏi trước xem việc này cần lực hay cần đi xa.', 'Now you are the designer. First ask whether the job needs force or distance.'),
        questions: [
          mc('p8lt-a1', 'real-world', q('Thùng rác mở bằng chân có thanh dài 80' + CM + ' dưới đáy, chia thành bốn đoạn bằng nhau. Chân chỉ đạp xuống được 5' + CM + ', còn đầu kia phải đẩy nắp lên 15' + CM + '. Nên đặt trục quay ở đâu?', 'A pedal bin has an 80' + CM + ' bar under it, divided into four equal parts. The foot can press down only 5' + CM + ', but the other end must push the lid up 15' + CM + '. Where should the pivot go?'), [
            [q('Chỗ số 1', 'Place 1'), q('Phía nắp dài 60' + CM + ', gấp 3 phía chân.', 'The lid side is 60' + CM + ', 3 times the foot side.'), 1],
            [q('Chỗ số 2', 'Place 2'), q('Hai phía dài bằng nhau. Chân đi 5' + CM + ' thì đầu kia lên bao nhiêu?', 'Both sides are equal. If the foot moves 5' + CM + ', how far does the other end rise?')],
            [q('Chỗ số 3', 'Place 3'), q('Đặt ở đây thì đạp rất nhẹ. Nhưng nắp có mở đủ cao không?', 'Here pressing is very light. But does the lid open far enough?')]
          ], q('Nắp phải đi gấp 15 : 5 = 3 lần chân nên phía nắp phải dài gấp 3 phía chân. Chân phải đạp mạnh gấp 3 lực đẩy nắp, nhưng nắp nhẹ nên không sao.', 'The lid end must go 15 ÷ 5 = 3 times as far as the foot, so its side must be 3 times as long. The foot presses 3 times as hard, but the lid is light, so that is fine.'),
            { svg: figPedal, alt: q('Thanh nằm dưới thùng rác. Chân đạp ở đầu trái, đầu phải đẩy que lên nắp. Ba chỗ đặt trục đánh số 1, 2, 3 từ phía chân sang.', 'A bar under a bin. The foot presses the left end, the right end pushes a rod up to the lid. Three pivot places are numbered 1, 2, 3 from the foot side.') }),
          mc('p8lt-a2', 'real-world', q('Bà đau lưng cần cây gắp để nhặt chai nhựa rộng 7' + CM + '. Muốn giữ được chai, đầu kẹp phải ép ít nhất 4' + N + '. Tay bà bóp vào được 3' + CM + ' với lực 20' + N + '. Bà nên mua loại nào?', 'Grandma has a sore back and needs a grabber for plastic bottles 7' + CM + ' wide. To hold one, the jaws must press with at least 4' + N + '. Her hand can squeeze 3' + CM + ' with 20' + N + '. Which one should she buy?'), [
            [q('Đầu kẹp mở xa gấp 2 lần tay bóp', 'Jaws open 2 times as far as the squeeze'), q('Loại này kẹp khoẻ. Con thử tính xem đầu kẹp mở rộng được mấy xăng-ti-mét.', 'This one grips well. Work out how many centimetres it opens.')],
            [q('Đầu kẹp mở xa gấp 4 lần tay bóp', 'Jaws open 4 times as far as the squeeze'), q('Mở được 12' + CM + ' và vẫn ép được 5' + N + '.', 'It opens 12' + CM + ' and still presses with 5' + N + '.'), 1],
            [q('Đầu kẹp mở xa gấp 8 lần tay bóp', 'Jaws open 8 times as far as the squeeze'), q('Loại này mở rất rộng. Con thử tính xem lực ép còn lại bao nhiêu.', 'This one opens very wide. Work out how much force is left.')]
          ], q('Gấp 2 thì mở 6' + CM + ', không vừa chai. Gấp 8 thì chỉ còn ép 2,5' + N + ', chai tuột. Dụng cụ tốt phải đủ cả đường đi lẫn lực.', 'Twice opens only 6' + CM + ', too narrow for the bottle. Eight times leaves only 2.5' + N + ', so the bottle slips. A good tool has enough of both, distance and force.'),
            { svg: figGrab, alt: q('Cây gắp dài: tay bóp ở đầu trái, hai càng ở đầu phải đang kẹp một cái chai.', 'A long grabber: the hand squeezes at the left end, two jaws at the right end hold a bottle.') }),
          { id: 'p8lt-a3', type: 'open', kind: 'explain',
            prompt: q('Ông định thay cán bơm nước bằng tay sao cho từ trục O tới tay cầm dài gấp đôi. Ông nói: “Vậy là vừa nhẹ tay, vừa mau đầy xô.” Theo con, ông đúng chỗ nào và sai chỗ nào?', 'Grandpa plans a new handle for the hand pump, twice as long from pivot O to the grip. He says, “It will be lighter and the bucket will fill faster too.” Where is he right, and where is he wrong?'),
            points: [
              q('Đúng: tay xa O gấp đôi nên chỉ cần khoảng một nửa lực.', 'Right: the hand is twice as far from O, so about half the force is enough.'),
              q('Sai: mỗi lần bơm, tay phải đi quãng đường dài gấp đôi.', 'Wrong: for each stroke the hand travels twice as far.'),
              q('Pít-tông vẫn đi như cũ, nên mỗi lần bơm nước ra không nhiều hơn.', 'The piston moves as before, so each stroke gives no more water.')
            ],
            model: q('Ông đúng là sẽ nhẹ tay hơn, lực chỉ còn khoảng một nửa. Nhưng mỗi lần bơm, tay phải đi quãng dài gấp đôi, còn nước ra vẫn như cũ. Vậy xô không đầy nhanh hơn. Cán dài hợp với người yếu tay.', 'He is right that it gets lighter: about half the force. But for each stroke the hand travels twice as far, and the same water comes out. So the bucket does not fill faster. A long handle suits weaker arms.'),
            explain: q('Cán bơm là một sự đánh đổi. Nhẹ hơn bao nhiêu lần thì tay đi xa hơn bấy nhiêu lần.', 'The pump handle is a trade. As many times lighter, so many times farther for the hand.'),
            figure: { svg: figPump, alt: q('Bơm nước bằng tay. Cán quay quanh trục O gần thân bơm, một đầu nối với pít-tông, đầu kia để cầm. Nét đứt là phần cán nối thêm.', 'A hand pump. The handle turns about O near the body, one end is joined to the piston, the other is held. The dashed part is the added length.') } }
        ],
        mission: q('Lấy một cái kẹp phơi đồ. Con bóp ở cuối cán, rồi bóp ở chỗ gần lò xo. Lần nào nặng tay hơn, lần nào ngón tay đi xa hơn? Vẽ lại và ghi điểm tựa, tay, vật.', 'Take a clothes peg. Squeeze at the end of the handles, then close to the spring. Which is harder, and when do your fingers move farther? Draw it and mark pivot, hand and load.')
      },
      review: { cards: [
        { id: 'p8lt-r1', front: q('Nhìn vào đâu để biết đòn bẩy lợi lực hay thiệt lực?', 'What tells you whether a lever saves or costs force?'), back: q('So khoảng cách tới điểm tựa. Tay xa hơn vật thì lợi lực, vật xa hơn tay thì thiệt lực.', 'Compare the distances to the pivot. Hand farther than load saves force; load farther than hand costs force.') },
        { id: 'p8lt-r2', front: q('Lợi lực thì thiệt gì?', 'What do you pay for saving force?'), back: q('Thiệt đường đi. Lực nhỏ đi bao nhiêu lần thì tay phải đi xa hơn bấy nhiêu lần.', 'Distance. As many times smaller the force, so many times farther the hand must go.') },
        { id: 'p8lt-r3', front: q('Điểm tựa ở giữa thì có chắc lợi lực không?', 'Does a pivot in the middle always save force?'), back: q('Không chắc. Phải so xem tay hay vật xa điểm tựa hơn.', 'No. You must check whether the hand or the load is farther from the pivot.') },
        { id: 'p8lt-r4', front: q('Vì sao cơ nâng cẳng tay phải kéo mạnh hơn trọng lượng vật?', 'Why must the muscle that lifts the forearm pull harder than the load weighs?'), back: q('Cơ bám sát khuỷu, vật ở xa khuỷu. Đổi lại bàn tay đi xa và nhanh.', 'It is attached close to the elbow and the load is far from it. In return the hand moves far and fast.') },
        { id: 'p8lt-r5', front: q('Khi nào người ta chọn dụng cụ thiệt lực?', 'When do people choose a tool that costs force?'), back: q('Khi vật nhẹ mà cần đi xa, đi nhanh hoặc nhẹ nhàng, như kẹp gắp, đũa.', 'When the load is light and reach, speed or a gentle touch matters, as with tongs and chopsticks.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
