/* Lesson: p10-force-sum — Tổng hợp và phân tích lực: hợp lực, cân bằng, tách lực trên dốc (Vật lí 10, Chương III, Bài 13). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-force-sum/pull-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', K = 9;
  function ring(x, y) { return dot(x, y, 8, '#fde68a'); }
  function P(n, deg) { return M.polar(n, deg); }
  function sum(a, b) { return M.total([a, b]); }
  /** Two forces from one point with their parallelogram and total. */
  function pair(x, y, a, b, k, open) {
    var t = sum(a, b), at = function (f) { return r1(x + f[0] * k) + ',' + r1(y - f[1] * k); };
    return (open ? '' : path('M' + at(a) + ' L' + at(t) + ' L' + at(b), GREY, 2, DASH) + '<g class="sum" data-k="' + k + '">' + M.pull(x, y, t, k, RED) + '</g>') + M.pull(x, y, a, k, BLUE) + M.pull(x, y, b, k, ORANGE) + ring(x, y);
  }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function shirt(x, y) { return '<path d="M' + (x - 16) + ',' + y + ' L' + (x - 34) + ',' + (y + 16) + ' L' + (x - 24) + ',' + (y + 28) + ' L' + (x - 17) + ',' + (y + 22) + ' V' + (y + 58) + ' H' + (x + 17) + ' V' + (y + 22) + ' L' + (x + 24) + ',' + (y + 28) + ' L' + (x + 34) + ',' + (y + 16) + ' L' + (x + 16) + ',' + y + ' Q' + x + ',' + (y + 12) + ' ' + (x - 16) + ',' + y + ' Z" fill="#a5b4fc" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function posts(base) { return path('M24,24 V' + base + ' M376,24 V' + base, '#92400e', 8) + ground(base); }
  function rope(x, dy) { return path('M24,40 L' + x + ',' + (40 + dy) + ' L376,40', INK, 4, ' stroke-linejoin="round"'); }
  /** A slope rising to the right by deg, with a box in the middle; gives back the picture and the middle of the box. */
  function slope(deg, len) {
    var a = deg * Math.PI / 180, x0 = 40, y0 = 200, ux = Math.cos(a), uy = Math.sin(a), bx = x0 + ux * len * 0.55, by = y0 - uy * len * 0.55, cx = bx - uy * 20, cy = by - ux * 20;
    return { x: r1(cx), y: r1(cy), a: a, svg: '<path d="M' + x0 + ',' + y0 + ' H' + r1(x0 + ux * len) + ' V' + r1(y0 - uy * len) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><g transform="translate(' + r1(cx) + ' ' + r1(cy) + ') rotate(' + (-deg) + ')"><rect x="-28" y="-20" width="56" height="40" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/></g>' };
  }

  var figHook = card(posts(190) + rope(200, 40) + shirt(200, 82) + go(110, 128, 52, 128, RED) + go(290, 128, 348, 128, RED), 206);

  /* learning part 1: adding forces */
  var figSame = card(M.pull(70, 60, [8, 0], 14, BLUE) + M.pull(70, 90, [6, 0], 14, ORANGE) + ring(70, 60) + ring(70, 90) + same(240, 54, 'F₁', BLUE) + same(212, 110, 'F₂', ORANGE) + '<g class="sum" data-k="14">' + M.pull(70, 146, [14, 0], 14, RED) + '</g>' + same(200, 186, 'F = F₁ + F₂', RED, 26), 204);
  var figOpp = card(M.pull(200, 60, [10, 0], 14, BLUE) + M.pull(200, 60, [-6, 0], 14, ORANGE) + ring(200, 60) + same(270, 40, 'F₁', BLUE) + same(156, 40, 'F₂', ORANGE) + '<g class="sum" data-k="14">' + M.pull(200, 116, [4, 0], 14, RED) + '</g>' + same(200, 160, 'F = F₁ − F₂', RED, 26), 180);
  var figPar = card(pair(90, 170, P(17, 10), P(12, 62), K) + same(256, 164, 'F₁', BLUE) + same(130, 60, 'F₂', ORANGE) + same(330, 60, 'F', RED, 26), 196);
  var figRange = card([[0, 40], [60, 130], [120, 230], [180, 330]].map(function (o, i) {
    var a = P(5, -o[0] / 2 + 90), b = P(5, o[0] / 2 + 90), t = sum(a, b), x = o[1] + (i ? 0 : 10);
    return (Math.hypot(t[0], t[1]) > 0.1 ? M.pull(x, 140, t, 11, '#fca5a5', 11) : '') + M.pull(x - (i ? 0 : 5), 140, a, 11, BLUE, 4) + M.pull(x + (i ? 0 : 5), 140, b, 11, ORANGE, 4) + ring(x, 140) + same(x, 186, o[0] + '°');
  }).join(''), 202);

  /* learning part 2: balance */
  var figLamp = card(path('M130,20 H270', INK, 6) + path('M200,20 V96', GREY, 4) + '<path d="M170,126 L184,96 H216 L230,126 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + go(200, 96, 200, 34, BLUE) + go(200, 126, 200, 188, ORANGE) + same(230, 62, 'T', BLUE, 26) + same(230, 180, 'P', ORANGE, 26) + same(320, 120, 'T = P', INK, 26), 204);
  var A3 = P(9, 150), B3 = P(9, 30), C3 = [0, -9];
  var figThree = card(M.pull(110, 100, A3, 7, BLUE) + M.pull(110, 100, B3, 7, GREEN) + M.pull(110, 100, C3, 7, ORANGE) + ring(110, 100) + path('M220,30 V180', '#cbd5e1', 2) + (function () { var k = 11, x = 310, y = 52, s = '', c = [[C3, ORANGE], [B3, GREEN], [A3, BLUE]]; x = 268; y = 56; c.forEach(function (f) { s += '<g class="tip">' + M.pull(x, y, f[0], k, f[1]) + '</g>'; x += f[0][0] * k; y -= f[0][1] * k; }); return s; })() + lab(110, 206, 'ba lực giữ yên', 'three in balance') + lab(310, 206, 'nối đuôi', 'head to tail'), 242);
  function line(dy, T) { var a = Math.atan2(dy, 150) * 180 / Math.PI; return path('M50,30 L200,' + (30 + dy) + ' L350,30', GREY, 4) + M.pull(200, 30 + dy, P(T, 180 - a), 1, BLUE) + M.pull(200, 30 + dy, P(T, a), 1, BLUE) + M.pull(200, 30 + dy, [0, -44], 1, ORANGE) + ring(200, 30 + dy); }
  function tension(dy) { return 22 / Math.sin(Math.atan2(dy, 150)); }
  var figSag = card(line(100, tension(100)) + same(236, 176, 'P', ORANGE, 24) + same(300, 126, 'T', BLUE, 24), 196);
  var figFlat = card(line(28, tension(28)) + same(236, 104, 'P', ORANGE, 24) + same(300, 84, 'T', BLUE, 24), 124);

  /* learning part 3: splitting one force */
  var F = P(15, 37);
  var figCase = card(ground(196) + '<rect x="70" y="120" width="84" height="62" rx="8" fill="#5eead4" stroke="' + INK + '" stroke-width="3"/>' + dot(86, 188, 6, '#475569') + dot(138, 188, 6, '#475569') + M.pull(154, 126, F, 10, RED) + M.pull(154, 126, [F[0], 0], 10, BLUE) + M.pull(154, 126, [0, F[1]], 10, ORANGE) + path('M' + r1(154 + F[0] * 10) + ',120 V' + r1(126 - F[1] * 10) + ' H160', GREY, 2, DASH) + same(300, 40, 'F', RED, 26) + lab(335, 150, 'F·cos α', 'F cos α', BLUE) + lab(90, 60, 'F·sin α', 'F sin α', ORANGE), 212);
  var SL = slope(30, 350), W = 84;
  function parts(o, w) { var s = Math.sin(o.a), c = Math.cos(o.a); return { along: [-w * s * c, -w * s * s], into: [w * c * s, -w * c * c] }; }
  var PT = parts(SL, W);
  var figSlope = card(SL.svg + M.pull(SL.x, SL.y, [0, -W], 1, RED) + M.pull(SL.x, SL.y, PT.along, 1, BLUE) + M.pull(SL.x, SL.y, PT.into, 1, ORANGE) + same(SL.x - 14, 212 + 22, 'P', RED, 26) + lab(80, 60, 'P·sin α', 'P sin α', BLUE) + lab(288, 164, 'P·cos α', 'P cos α', ORANGE), 250);

  /* questions */
  var figC1 = card(M.pull(150, 160, P(11, 0), 13, BLUE) + M.pull(150, 160, P(7, 60), 13, ORANGE) + ring(150, 160) + same(328, 168, '11 N', BLUE) + same(196, 58, '7 N', ORANGE) + path('M190,160 A40,40 0 0 0 170,125.4', INK, 3) + same(216, 136, '?', RED, 30), 186);
  var figC2 = card(M.pull(200, 100, [-10, 0], 12, RED) + M.pull(200, 100, [6, 6], 12, BLUE) + M.pull(200, 100, [4, -6], 12, GREEN) + ring(200, 100) + same(120, 148, '25 N', RED) + path('M120,76 L144,124 M144,76 L120,124', INK, 5), 186);
  var figP1 = card(M.pull(110, 60, [12, 0], 12, BLUE) + ring(110, 60) + M.pull(110, 110, [5, 0], 12, ORANGE) + ring(110, 110) + same(300, 68, '12 N', BLUE) + same(212, 118, '5 N', ORANGE) + same(60, 94, '?', RED, 34), 150);
  function kids(x, dy) { return box(x, 76, 46, 34, '#fdba74') + path('M' + (x + 46) + ',93 L' + (x + 124) + ',' + (93 - dy) + ' M' + (x + 46) + ',93 L' + (x + 124) + ',' + (93 + dy), INK, 3) + dot(x + 134, 93 - dy, 10, '#f2c79b') + dot(x + 134, 93 + dy, 10, '#f2c79b'); }
  var figP2 = card(kids(20, 20) + kids(220, 64) + go(172, 93, 206, 93, GREY, 5), 186);
  var S3 = slope(25, 340);
  var figP3 = card(S3.svg + same(S3.x, S3.y - 40, '?', RED, 32), 216);
  var figP4 = card('<path d="M52,150 H140 L128,178 H64 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + M.pull(140, 150, [12, 0], 12, BLUE) + M.pull(140, 150, [0, 9], 12, ORANGE) + same(326, 158, '12 kN', BLUE) + same(140, 30, '9 kN', ORANGE) + path('M140,136 H154 V150', INK, 2) + same(280, 70, 'F = ?', RED, 26) + path('M20,186 Q50,178 80,186 Q110,194 140,186 Q170,178 200,186 Q230,194 260,186 Q290,178 320,186 Q350,194 380,186', '#38bdf8', 4), 202);
  var ANG = [['A', 90], ['B', 0], ['C', 180], ['D', 120]];
  var figP5 = card(ANG.map(function (o, i) { var x = 50 + 96 * i, a = P(20, 90 - o[1] / 2), b = P(20, 90 + o[1] / 2), d = o[1] ? 0 : 5; return M.pull(x + d, 90, a, 1.9, BLUE, 5) + M.pull(x - d, 90, b, 1.9, ORANGE, 5) + ring(x, 90) + same(x, 130, o[1] + '°') + same(x, 170, o[0], BLUE, 26); }).join(''), 186);
  var S6 = slope(30, 330);
  var figP6 = card(S6.svg + M.pull(S6.x, S6.y, [0, -84], 1, RED) + same(S6.x + 2, 234, '200 N', RED) + path('M92,200 A52,52 0 0 0 85,174', INK, 3) + same(128, 192, '30°') + go(S6.x - 34, S6.y + 4, S6.x - 88, S6.y + 35, BLUE) + same(110, 100, '?', BLUE, 32), 250);
  var figA1 = card('<path d="M20,196 L130,30 L240,196 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M56,176 L186,150 L88,126 L164,104 L112,84 L144,66', INK, 6, ' stroke-linejoin="round"') + path('M56,176 L186,150 L88,126 L164,104 L112,84 L144,66', '#fcd34d', 2, ' stroke-linejoin="round"') + '<path d="M276,196 L380,196 L380,40 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + same(300, 100, '?', RED, 34), 212);
  var figA2 = card(path('M40,20 H360', INK, 6) + path('M93.3,20 L200,100 L306.7,20', GREY, 4) + path('M84,24 V100 H188', GREY, 2, DASH) + box(140, 118, 120, 46, '#bae6fd') + path('M200,100 V118', INK, 4) + ring(200, 100) + same(200, 150, '60 N') + same(122, 80, '1 m') + same(42, 70, '60 cm') + same(320, 90, 'T = ?', RED), 180);
  var figA3 = card(box(20, 104, 74, 36, '#fca5a5') + dot(38, 144, 9, '#475569') + dot(76, 144, 9, '#475569') + path('M94,120 L226,146 L358,120', INK, 4, ' stroke-linejoin="round"') + path('M364,20 V150', '#92400e', 14) + dot(364, 34, 24, '#86efac') + go(226, 84, 226, 138, RED) + same(258, 100, 'F', RED, 26), 170);
  var figSummary = card(pair(60, 170, P(16, 8), P(11, 64), K) + same(310, 40, 'F = F₁ + F₂', RED, 22) + same(316, 140, 'F = 0', GREEN, 26) + lab(316, 172, 'đứng yên', 'at rest', GREEN), 204);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-force-sum',
    version: 1,
    minutes: 40,
    summary: q('Con thay nhiều lực bằng một lực, tách một lực thành hai, rồi dùng chúng để giải thích vì sao vật đứng yên.', 'Replace several forces with one, split one force into two, and use both to explain why things stay still.'),
    terms: [q('hợp lực', 'resultant force'), q('tổng hợp lực', 'adding forces'), q('phân tích lực', 'resolving a force'), q('cân bằng lực', 'balanced forces'), q('lực căng dây', 'tension')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Tổng hợp và phân tích lực, cân bằng lực', 'Adding, splitting and balancing forces (Vietnamese)'), url: 'https://www.youtube.com/watch?v=RwoIq6TB1rw' },
      { kind: 'video', lang: 'en', source: 'Hewitt-Drew-it!', verified: '2026-12-27', title: q('Lực căng của hai sợi dây (tiếng Anh)', 'Nellie’s Rope Tensions'), url: 'https://www.youtube.com/watch?v=zwyUjFzLsuQ' }
    ],
    steps: {
      hook: {
        scenario: q('Dây phơi trước nhà con võng xuống vì cái áo ướt. Con muốn dây thẳng băng nên kéo hai đầu thật căng.', 'The washing line outside your home sags under a wet shirt. You want it dead straight, so you pull both ends hard.'),
        prompt: q('Dây càng thẳng thì lực kéo trong dây thế nào?', 'As the line gets straighter, what happens to the pull inside it?'),
        figure: { svg: figHook, alt: q('Dây phơi giữa hai cột bị võng xuống vì cái áo, hai đầu dây được kéo ra.', 'A washing line between two posts sags under a shirt while its ends are pulled outwards.') },
        options: [
          { text: q('Nhỏ dần, vì dây gọn hơn', 'It drops, as the line is neater') },
          { text: q('Không đổi, vì cái áo vẫn thế', 'No change, as the shirt is the same') },
          { text: q('Lớn vọt lên, có khi đứt dây', 'It shoots up and may snap the line') }
        ],
        answer: 2,
        reveal: q('Lực trong dây lớn vọt lên. Dây gần nằm ngang thì chỉ còn một phần rất nhỏ của lực kéo hướng lên để đỡ cái áo. Muốn phần nhỏ ấy đủ đỡ, cả lực phải rất lớn. Bài này cho con cách tính.', 'The pull shoots up. When the line is almost level, only a tiny part of it points up to hold the shirt. For that tiny part to be enough, the whole pull must be huge. This lesson shows how to work it out.')
      },
      explore: {
        intro: q('Con đoán trước, hình vẽ trả lời sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then the drawing answers. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-force-sum/pull-lab',
        tasks: [
          { id: 'p10fs-t1', auto: true, text: q('Mở Hợp lực mạnh bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How strong is the total? Get 4 cases right on the first guess.') },
          { id: 'p10fs-t2', auto: true, text: q('Mở Giữ vòng đứng yên. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Keep the ring still. Get 4 cases right on the first guess.') },
          { id: 'p10fs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ngoài độ lớn, còn phải biết gì mới cộng được hai lực?', 'Answer for yourself, then tick: besides their sizes, what must you know to add two forces?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiều lực, một tác dụng', 'Many forces, one effect'),
            items: [
              { svg: figSame, alt: q('Hai mũi tên cùng hướng, mũi tên hợp lực dài bằng tổng hai mũi tên.', 'Two arrows the same way; the total arrow is as long as both together.'), text: q('**Hợp lực** là một lực thay được cho nhiều lực. Hai lực cùng hướng thì cộng độ lớn.', 'The **resultant** is one force that can replace several. Same direction: add the sizes.') },
              { svg: figOpp, alt: q('Hai mũi tên ngược hướng, hợp lực ngắn và chỉ theo mũi tên dài hơn.', 'Two opposite arrows; the total is short and follows the longer one.'), text: q('Ngược hướng thì lấy hiệu. Hợp lực chỉ theo lực lớn hơn.', 'Opposite directions: subtract. The resultant follows the larger force.') },
              { svg: figPar, alt: q('Hai lực chéo nhau là hai cạnh hình bình hành, hợp lực là đường chéo.', 'Two slanted forces form the sides of a parallelogram; the resultant is its diagonal.'), text: q('Hai lực chéo nhau: dựng hình bình hành. Đường chéo từ gốc chung là hợp lực.', 'Forces at an angle: draw a parallelogram. The diagonal from the common start is the resultant.') },
              { svg: figRange, alt: q('Hai lực bằng nhau hợp góc 0°, 60°, 120°, 180°. Góc càng rộng, hợp lực càng ngắn.', 'Two equal forces at 0°, 60°, 120° and 180°. The wider the angle, the shorter the resultant.'), text: q('Cùng hai lực ấy, góc càng rộng thì hợp lực càng nhỏ: từ tổng xuống dần tới hiệu.', 'With the same two forces, a wider angle gives a smaller resultant: from the sum down to the difference.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Bài này coi vật như một điểm, các lực cùng đặt vào điểm ấy. Vật có thể xoay thì phải học thêm moment lực.', 'Here an object is treated as a point where all forces act. If it can turn, you also need moments.') },
          { type: 'check', question: mc('p10fs-c1', 'predict',
            q('Hai lực 11 N và 7 N cùng kéo một cái vòng. Con xoay được chúng để góc giữa hai lực tuỳ ý. Hợp lực không thể bằng bao nhiêu?', 'Forces of 11 N and 7 N pull on one ring. You can turn them to any angle. Which size can the resultant never have?'),
            [
              [q('4 N', '4 N'), q('Cho hai lực kéo ngược nhau hẳn thì được bao nhiêu?', 'What do you get when they pull in opposite directions?')],
              [q('20 N', '20 N'), q('Cùng hướng hẳn cũng chỉ được 18 N, không lớn hơn được nữa.', 'Even fully aligned they give 18 N, and it cannot get larger.'), true],
              [q('11 N', '11 N'), q('Con thử mở góc từ từ từ 0°. Hợp lực đi từ đâu tới đâu?', 'Open the angle slowly from 0°. From where to where does the resultant go?')],
              [q('18 N', '18 N'), q('Cho hai lực quay về cùng một phía thì sao?', 'What if both point the same way?')]
            ],
            q('Hợp lực nằm từ 11 − 7 = 4 N tới 11 + 7 = 18 N. Mọi giá trị ở giữa đều có góc ứng với nó.', 'The resultant lies between 11 − 7 = 4 N and 11 + 7 = 18 N. Every value in between has its angle.'),
            { svg: figC1, alt: q('Lực 11 N và lực 7 N từ một vòng, góc giữa chúng có dấu hỏi.', 'Forces of 11 N and 7 N from one ring, with a question mark at their angle.') }) },
          {
            type: 'chain',
            title: q('Vì sao vật đứng yên?', 'Why does it stay still?'),
            items: [
              { svg: figLamp, alt: q('Đèn treo: lực căng dây T hướng lên, trọng lực P hướng xuống, dài bằng nhau.', 'A hanging lamp: tension T up and weight P down, equally long.'), text: q('Đèn treo đứng yên vì lực căng dây và trọng lực mạnh bằng nhau, ngược hướng. Hợp lực bằng 0.', 'The hanging lamp stays still: tension and weight are equal and opposite. The resultant is 0.') },
              { svg: figThree, alt: q('Ba lực giữ một vòng đứng yên. Nối đuôi nhau, ba mũi tên khép thành tam giác.', 'Three forces hold a ring still. Drawn head to tail they close into a triangle.'), text: q('Với ba lực, hai lực bất kì gộp lại phải ngược hẳn lực thứ ba. Nối đuôi nhau, chúng khép kín.', 'With three forces, any two together exactly oppose the third. Head to tail, they close up.') },
              { svg: figSag, alt: q('Dây võng nhiều: hai lực căng ngắn đủ đỡ trọng lực.', 'A deep sag: two short tension arrows hold the weight.'), text: q('Dây võng nhiều thì hai lực căng hướng lên rõ. Lực nhỏ cũng đủ đỡ cái áo.', 'With a deep sag both pulls point well upwards. Small pulls are enough to hold the shirt.') },
              { svg: figFlat, alt: q('Dây gần thẳng: hai lực căng rất dài mới đỡ được cùng trọng lực ấy.', 'An almost straight line: very long tension arrows hold the same weight.'), text: q('Dây gần thẳng thì hai lực căng gần như triệt tiêu nhau. Phải kéo rất mạnh mới còn dư đủ phần hướng lên.', 'With an almost straight line the pulls nearly cancel. They must be huge to leave enough upwards.') }
            ]
          },
          { type: 'check', question: mc('p10fs-c2', 'explain',
            q('Ba dây kéo một cái vòng mà vòng đứng yên. Dây bên trái kéo 25 N. Dây ấy vừa bị cắt. Ngay lúc đó, hợp lực của hai dây còn lại thế nào?', 'Three strings pull a ring that stays still. The left one pulls with 25 N. It is cut. At that moment, what is the resultant of the other two?'),
            [
              [q('Bằng 0, vì vòng đang đứng yên', '0, as the ring was at rest'), q('Lúc đứng yên có mấy dây cùng kéo?', 'How many strings were pulling while it was at rest?')],
              [q('25 N, hướng sang trái', '25 N, towards the left'), q('Vòng sẽ chạy về phía dây vừa đứt, hay chạy ra xa?', 'Will the ring move towards the cut string or away from it?')],
              [q('25 N, hướng sang phải', '25 N, towards the right'), q('Hai dây ấy vốn cân bằng với dây bên trái, nên gộp lại ngược hẳn với nó.', 'Those two were balancing the left one, so together they are its exact opposite.'), true],
              [q('Chưa biết được, vì thiếu số đo hai dây kia', 'Unknown, as two pulls were not measured'), q('Không cần đo từng dây. Trước khi cắt, tổng của cả ba là bao nhiêu?', 'No need to measure each one. What was the total of all three before the cut?')]
            ],
            q('Tổng ba lực bằng 0 thì tổng hai lực bằng số đối của lực thứ ba: cùng độ lớn, ngược hướng.', 'If three forces add to 0, any two add to the opposite of the third: same size, reverse direction.'),
            { svg: figC2, alt: q('Vòng có ba dây kéo, dây bên trái 25 N bị gạch chéo.', 'A ring pulled by three strings; the left one, 25 N, is crossed out.') }) },
          {
            type: 'chain',
            title: q('Tách một lực thành hai', 'Splitting one force in two'),
            items: [
              { svg: figCase, alt: q('Kéo va li chếch lên góc α: phần dọc sàn F·cos α, phần nhấc lên F·sin α.', 'Pulling a suitcase at angle α: along the floor F·cos α, upwards F·sin α.'), text: q('Kéo va li chếch lên: một phần lực kéo đi tới, một phần nhấc va li cho nhẹ bớt.', 'Pull a suitcase at a slant: one part moves it forward, the other lifts and lightens it.') },
              { svg: figSlope, alt: q('Vật trên dốc nghiêng góc α: phần P·sin α dọc dốc, phần P·cos α ép vào mặt dốc.', 'A box on a slope of angle α: P·sin α along the slope and P·cos α pressing into it.'), text: q('Trên dốc nghiêng góc α, trọng lực tách thành phần kéo xuống dốc và phần ép vào mặt dốc.', 'On a slope of angle α, weight splits into a part pulling downhill and a part pressing into the slope.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Đã tách một lực thành hai phần thì chỉ tính hai phần ấy. Cộng thêm cả lực ban đầu là tính hai lần.', 'Once a force is split, use only its two parts. Adding the original as well counts it twice.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình bình hành lực với đường chéo là hợp lực; bên cạnh ghi F = 0 thì đứng yên.', 'A force parallelogram with the resultant as diagonal; beside it, F = 0 means at rest.') },
        keyPoints: [
          { svg: figPar, alt: q('Hình bình hành lực.', 'The force parallelogram.'), text: q('Cộng lực bằng hình bình hành, không cộng thẳng số đo.', 'Add forces with a parallelogram, not just their sizes.') },
          { svg: figThree, alt: q('Ba lực khép kín.', 'Three forces closing up.'), text: q('Vật đứng yên thì hợp lực bằng 0.', 'An object at rest has a resultant of 0.') },
          { svg: figSlope, alt: q('Trọng lực trên dốc.', 'Weight on a slope.'), text: q('Một lực tách được thành hai phần vuông góc.', 'One force can be split into two parts at right angles.') }
        ],
        links: [
          { lesson: 'p10-displacement-velocity', note: q('Độ dịch chuyển và vận tốc có hướng. Lực cũng có hướng, nên cũng phải vẽ mũi tên.', 'Displacement and velocity have directions. So do forces, so draw arrows.') },
          { lesson: 'm10-vector-sum', note: q('Lực là vectơ, nên cộng lực chính là cộng vectơ.', 'A force is a vector, so adding forces is adding vectors.') },
          { lesson: 'p10-projectile', note: q('Con đã tách vận tốc thành hai phần. Tách lực làm y như vậy.', 'You split a velocity into two parts. Splitting a force works the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('p10fs-p1', 'find-error',
            q('Một vật chịu hai lực 12 N và 5 N. Lan nói ngay: “Hợp lực là 17 N.” Lan vội ở chỗ nào?', 'Two forces of 12 N and 5 N act on an object. Lan says at once: “The resultant is 17 N.” Where did Lan rush?'),
            [
              [q('Phải trừ mới đúng, được 7 N', 'You must subtract to get 7 N'), q('Phép trừ dành cho trường hợp nào? Đề có nói thế không?', 'When do we subtract? Does the question say so?')],
              [q('Phải theo Pythagore, được 13 N', 'You must use Pythagoras to get 13 N'), q('Hai lực có chắc vuông góc với nhau không?', 'Are the forces surely at right angles?')],
              [q('Hợp lực luôn bằng lực lớn hơn', 'The resultant always equals the larger force'), q('Con thử cho hai lực cùng hướng xem có đúng thế không.', 'Try both forces the same way. Does that hold?')],
              [q('Đề chưa cho góc giữa hai lực', 'The angle between them was not given'), q('Thiếu hướng thì chỉ biết hợp lực từ 7 N tới 17 N.', 'Without directions, all we know is somewhere from 7 N to 17 N.'), true]
            ],
            q('Lực có cả độ lớn lẫn hướng. Hai con số chưa đủ để biết hợp lực.', 'A force has size and direction. Two numbers are not enough to know the resultant.'),
            { svg: figP1, alt: q('Hai lực 12 N và 5 N vẽ rời nhau, kèm dấu hỏi.', 'Forces of 12 N and 5 N drawn apart, with a question mark.') }),
          mc('p10fs-p2', 'what-if',
            q('Hai bạn cùng kéo một xe đẩy bằng hai sợi dây. Hai bạn vẫn kéo mạnh như cũ nhưng đứng xa nhau ra. Xe bị kéo tới thế nào?', 'Two friends pull a cart with two ropes. They pull as hard as before but move further apart. What happens to the forward pull on the cart?'),
            [
              [q('Mạnh hơn, vì kéo được từ hai phía', 'Stronger, as it comes from two sides'), q('Con vẽ hình bình hành với góc rộng hơn xem đường chéo dài ra hay ngắn lại.', 'Draw the parallelogram with a wider angle. Does the diagonal grow or shrink?')],
              [q('Như cũ, vì mỗi bạn kéo vẫn thế', 'The same, as each pulls as before'), q('Độ lớn từng lực như cũ. Còn hướng thì sao?', 'Each size is the same. What about the directions?')],
              [q('Yếu đi, vì một phần hai lực chống nhau', 'Weaker, as parts of the two pulls fight each other'), q('Phần kéo sang hai bên lớn lên và triệt tiêu nhau.', 'The sideways parts grow and cancel each other.'), true],
              [q('Mất hẳn ngay khi góc vượt quá 90°', 'Gone as soon as the angle passes 90°'), q('Hai lực bằng nhau chỉ triệt tiêu hết ở một góc. Góc nào?', 'Equal forces cancel completely at just one angle. Which one?')]
            ],
            q('Vì vậy khi kéo chung, mọi người nên đứng sát nhau và kéo cùng một hướng.', 'So when pulling together, stand close and pull the same way.'),
            { svg: figP2, alt: q('Hai bạn kéo xe đứng gần nhau, rồi đứng xa nhau.', 'Two friends pulling a cart, first close together, then far apart.') }),
          mc('p10fs-p3', 'explain',
            q('Thùng hàng đứng yên trên tấm ván nghiêng. Trọng lực có một phần kéo thùng xuống dốc. Sao thùng không trượt?', 'A crate rests on a sloping plank. Part of its weight pulls it downhill. Why does it not slide?'),
            [
              [q('Đứng yên thì phần kéo xuống dốc không còn', 'At rest, the downhill part is gone'), q('Trọng lực có biết thùng đang đứng hay đang chạy không?', 'Does gravity know if the crate is moving?')],
              [q('Lực ma sát của ván cân bằng với phần ấy', 'Friction from the plank balances that part'), q('Ma sát hướng lên dốc và mạnh vừa bằng.', 'Friction points uphill and is exactly as strong.'), true],
              [q('Ván đỡ thùng nên triệt tiêu hết trọng lực', 'The plank holds it up and cancels all its weight'), q('Ván đẩy vuông góc với mặt ván. Lực ấy có hướng lên dốc không?', 'The plank pushes at right angles to its surface. Is that uphill?')],
              [q('Thùng nặng nên khó trượt hơn thùng nhẹ', 'Heavy crates are harder to slide than light ones'), q('Thùng nặng thì phần kéo xuống dốc cũng thế nào?', 'And what about the downhill pull on a heavier crate?')]
            ],
            q('Có ba lực: trọng lực, lực đỡ vuông góc với ván và ma sát dọc ván. Cả ba cộng lại bằng 0.', 'Three forces act: weight, the push at right angles to the plank and friction along it. They add to 0.'),
            { svg: figP3, alt: q('Thùng hàng nằm yên trên tấm ván nghiêng.', 'A crate at rest on a sloping plank.') }),
          {
            id: 'p10fs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai tàu kéo cùng kéo một sà lan theo hai hướng vuông góc nhau, một tàu 12 kN, một tàu 9 kN. Hợp lực bằng bao nhiêu kN?', 'Two tugboats pull a barge at right angles to each other, one with 12 kN and one with 9 kN. How large is the resultant in kN?'),
            figure: { svg: figP4, alt: q('Sà lan bị kéo sang phải 12 kN và lên trên 9 kN.', 'A barge pulled right with 12 kN and up the picture with 9 kN.') },
            answer: 15, tolerance: 0.05, unit: q('kN', 'kN'),
            commonErrors: [
              { value: 21, feedback: q('Cộng thẳng chỉ dùng khi hai tàu kéo cùng một hướng.', 'Plain adding works only if both boats pull the same way.') },
              { value: 3, feedback: q('Lấy hiệu là khi hai tàu kéo ngược nhau.', 'Subtracting is for boats pulling in opposite directions.') }
            ],
            wrongFeedback: q('Con vẽ hình chữ nhật có hai cạnh là hai lực. Hợp lực là đoạn nào?', 'Draw a rectangle whose sides are the two forces. Which line is the resultant?'),
            hint: q('Đường chéo hình chữ nhật cắt nó thành hai tam giác vuông.', 'The diagonal cuts the rectangle into two right triangles.'),
            explain: q('F² = 12² + 9² = 225 nên F = 15 kN. Sà lan bị kéo chếch về phía tàu mạnh hơn.', 'F² = 12² + 9² = 225, so F = 15 kN. The barge is pulled more towards the stronger boat.')
          },
          {
            id: 'p10fs-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn cặp lực, lực nào cũng 20 N, chỉ khác góc giữa hai lực. Xếp theo hợp lực, từ nhỏ tới lớn.', 'Four pairs of forces, each force 20 N, differ only in the angle between them. Order them by resultant, smallest first.'),
            figure: { svg: figP5, alt: q('Cặp A góc 90°, cặp B góc 0°, cặp C góc 180°, cặp D góc 120°.', 'Pair A at 90°, pair B at 0°, pair C at 180°, pair D at 120°.') },
            items: [
              { text: q('Cặp C', 'Pair C') },
              { text: q('Cặp D', 'Pair D') },
              { text: q('Cặp A', 'Pair A') },
              { text: q('Cặp B', 'Pair B') }
            ],
            wrongFeedback: q('Con nhìn xem ở cặp nào hai lực giúp nhau nhiều nhất.', 'Look for the pair whose forces help each other most.'),
            hint: q('Góc càng rộng, hai lực càng chống nhau.', 'The wider the angle, the more they fight.'),
            explain: q('C: 0 N. D: 20 N. A: khoảng 28 N. B: 40 N. Góc càng nhỏ, hợp lực càng lớn.', 'C: 0 N. D: 20 N. A: about 28 N. B: 40 N. The smaller the angle, the larger the resultant.')
          },
          mc('p10fs-p6', 'compute',
            q('Thùng hàng nặng 200 N nằm trên dốc nghiêng 30°. Phần trọng lực kéo thùng xuống dọc theo dốc bằng bao nhiêu?', 'A crate weighing 200 N lies on a 30° slope. How large is the part of its weight pulling it down along the slope?'),
            [
              [q('100 N', '100 N'), q('200 × sin 30° = 200 × ½.', '200 × sin 30° = 200 × ½.'), true],
              [q('173 N', '173 N'), q('Đó là phần ép vào mặt dốc. Con lấy nhầm côsin.', 'That is the part pressing into the slope. You used cosine.')],
              [q('200 N', '200 N'), q('Chỉ khi dốc dựng đứng thì cả trọng lực mới kéo dọc dốc.', 'Only on a vertical wall does the whole weight pull along it.')],
              [q('400 N', '400 N'), q('Một phần sao lại lớn hơn cả lực ban đầu?', 'Can a part be larger than the whole force here?')]
            ],
            q('Thử với dốc 0°: sin 0° = 0, không có gì kéo thùng đi. Vậy phần dọc dốc phải dùng sin.', 'Test a 0° slope: sin 0° = 0, so nothing pulls the crate. The part along the slope must use sine.'),
            { svg: figP6, alt: q('Thùng 200 N trên dốc 30°, mũi tên dọc dốc có dấu hỏi.', 'A 200 N crate on a 30° slope; the arrow along the slope has a question mark.') })
        ]
      },
      apply: {
        intro: q('Đèo núi, biển hiệu, xe sa lầy: con nhìn đâu cũng thấy lực được tách và ghép.', 'Mountain roads, shop signs, stuck cars: forces are split and combined everywhere.'),
        questions: [
          mc('p10fs-a1', 'real-world',
            q('Đường đèo ở nước ta uốn qua uốn lại rất dài thay vì đi thẳng lên đỉnh. Nhờ thế xe tải leo được. Vì sao?', 'Mountain roads in Viet Nam wind back and forth instead of going straight to the top. That lets trucks climb them. Why?'),
            [
              [q('Dốc thoải hơn nên phần trọng lực kéo xe lùi nhỏ hơn', 'A gentler slope means less of the weight pulls the truck back'), q('Góc α nhỏ thì P·sin α nhỏ. Đổi lại, xe phải đi quãng đường dài hơn.', 'A small angle α makes P·sin α small. The price is a longer road.'), true],
              [q('Đường dài thì trọng lượng xe được chia ra cho nhẹ bớt', 'On a long road the truck’s weight is shared out and gets lighter'), q('Đặt xe lên cân ở chân đèo và giữa đèo, số chỉ có khác không?', 'Weigh the truck at the foot and halfway up. Does it differ?')],
              [q('Uốn lượn giúp xe lấy đà ở mỗi khúc cua', 'Each bend gives the truck a run-up'), q('Vào khúc cua, tài xế thường tăng tốc hay giảm tốc?', 'Do drivers speed up or slow down for a bend?')],
              [q('Đường thẳng thì mặt đường không đỡ được xe', 'A straight road could not hold the truck up'), q('Mặt dốc vẫn đẩy vào xe. Lực đẩy ấy có kéo xe lên dốc không?', 'The slope still pushes on the truck. Does that push move it uphill?')]
            ],
            q('Đường cho xe lăn vào bệnh viện cũng thoải và dài vì lí do ấy.', 'Wheelchair ramps are long and gentle for the same reason.'),
            { svg: figA1, alt: q('Đường đèo uốn qua lại trên sườn núi, bên cạnh là một dốc dựng.', 'A road winding up a mountainside, next to a very steep slope.') }),
          mc('p10fs-a2', 'connect',
            q('Biển hiệu nặng 60 N treo vào nút giữa của hai dây như nhau. Mỗi dây dài 1 m, nút thấp hơn trần 60 cm. Lực căng mỗi dây bằng bao nhiêu?', 'A 60 N shop sign hangs from the knot between two identical strings. Each string is 1 m long and the knot is 60 cm below the ceiling. What is the tension in each?'),
            [
              [q('30 N', '30 N'), q('Chia đôi trọng lượng chỉ đúng khi hai dây thẳng đứng.', 'Halving the weight works only if both strings are vertical.')],
              [q('40 N', '40 N'), q('Con tính ra phần kéo ngang rồi. Phần ấy có đỡ biển không?', 'That is the sideways part. Does it hold the sign up?')],
              [q('100 N', '100 N'), q('Con tính như chỉ có một dây đỡ. Có mấy dây?', 'That is for one string doing all the work. How many are there?')],
              [q('50 N', '50 N'), q('Mỗi dây đỡ 30 N theo phương thẳng đứng, bằng 0,6 lực căng.', 'Each string holds 30 N upwards, which is 0.6 of its tension.'), true]
            ],
            q('Mỗi dây hạ xuống 0,6 m trên 1 m dài, nên phần hướng lên bằng 0,6 T. Hai dây: 2 × 0,6 T = 60, T = 50 N.', 'Each string drops 0.6 m over its 1 m, so its upward part is 0.6 T. Two strings: 2 × 0.6 T = 60, so T = 50 N.'),
            { svg: figA2, alt: q('Biển hiệu 60 N treo ở nút giữa hai dây dài 1 m, nút thấp hơn trần 60 cm.', 'A 60 N sign hung from the knot of two 1 m strings, 60 cm below the ceiling.') }),
          {
            id: 'p10fs-a3', type: 'open', kind: 'explain',
            prompt: q('Xe sa lầy. Bác tài buộc dây thật căng từ xe tới gốc cây rồi đẩy ngang vào giữa dây. Xe nhúc nhích, dù bác kéo thẳng thì không nổi. Vì sao?', 'A car is stuck in mud. The driver ties a tight rope from car to tree and pushes its middle sideways. The car moves, though a straight pull failed. Why?'),
            figure: { svg: figA3, alt: q('Dây căng từ xe tới gốc cây, bị đẩy ngang ở giữa bằng lực F nên hơi gãy góc.', 'A rope from a car to a tree, bent slightly by a sideways push F in the middle.') },
            points: [
              q('Dây chỉ gãy góc rất ít, hai nửa dây gần như thẳng hàng.', 'The rope bends only a little; its halves are almost in line.'),
              q('Hai lực căng gộp lại phải cân bằng với lực đẩy ngang.', 'The two tensions together must balance the sideways push.'),
              q('Góc gần 180° nên lực căng lớn gấp nhiều lần lực đẩy.', 'Near 180°, the tension is many times the push.')
            ],
            model: q('Dây rất căng nên chỉ hơi gãy góc ở giữa. Hai nửa dây gần thẳng hàng, hai lực căng gần triệt tiêu nhau. Phần còn dư phải cân bằng lực đẩy ngang, nên mỗi lực căng phải lớn gấp nhiều lần lực đẩy. Lực căng lớn ấy kéo xe đi.', 'The rope is tight, so it bends only a little. Its halves are almost in line and their tensions nearly cancel. What is left must balance the push, so each tension is many times larger. That large tension drags the car.'),
            explain: q('Dây phơi thẳng băng cũng vậy. Dây căng có thể đứt và văng rất mạnh, nên việc này chỉ dành cho người lớn biết cách làm.', 'A dead straight washing line is the same. A tight rope can snap and whip back, so leave this to adults who know how.')
          }
        ],
        mission: q('Con buộc một chai nước nhỏ vào giữa sợi dây dài. Con và một bạn cầm hai đầu, kéo từ từ cho dây thẳng. Kéo tới đâu thì thấy nặng hẳn lên?', 'Tie a small water bottle to the middle of a long string. With a friend, hold the ends and slowly pull it straight. When does it suddenly get hard?')
      },
      review: {
        cards: [
          { id: 'p10fs-r1', front: q('Hợp lực là gì?', 'What is the resultant?'), back: q('Một lực thay được cho nhiều lực mà tác dụng vẫn như cũ.', 'One force that replaces several with the same effect.') },
          { id: 'p10fs-r2', front: q('Cộng hai lực chéo nhau thế nào?', 'How do you add two forces at an angle?'), back: q('Dựng hình bình hành. Hợp lực là đường chéo từ gốc chung.', 'Draw a parallelogram. The resultant is the diagonal from the common start.') },
          { id: 'p10fs-r3', front: q('Ba lực giữ một vật đứng yên thì có gì đặc biệt?', 'What is special about three forces keeping an object at rest?'), back: q('Tổng bằng 0. Hai lực bất kì gộp lại ngược hẳn với lực thứ ba.', 'They add to 0. Any two together exactly oppose the third.') },
          { id: 'p10fs-r4', front: q('Trên dốc nghiêng góc α, trọng lực P tách thành gì?', 'On a slope of angle α, how does the weight P split?'), back: q('P·sin α kéo xuống dọc dốc, P·cos α ép vào mặt dốc.', 'P·sin α pulls down along the slope, P·cos α presses into it.') },
          { id: 'p10fs-r5', front: q('Vì sao dây treo gần nằm ngang dễ đứt?', 'Why does an almost level rope snap easily?'), back: q('Chỉ một phần nhỏ của lực căng hướng lên, nên lực căng phải rất lớn mới đỡ nổi vật.', 'Only a small part of the tension points up, so the tension must be huge to hold the load.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
