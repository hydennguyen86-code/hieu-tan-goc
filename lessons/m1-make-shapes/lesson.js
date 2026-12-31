/* [Gemini] m1-make-shapes · Ghép hình: từ hình nhỏ thành hình mới (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Hình học và đo lường, Toán 1),
 * chưa đối chiếu tên bài, số bài và câu chữ cụ thể trong SGK Toán 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ lời song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var W = KL.widgets['m1-make-shapes/puzzle'], A = W.art;
  var INK = '#1e293b', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function numPic(n) {
    return pic('<rect x="24" y="18" width="112" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, 76, String(n), String(n), { size: 46, weight: 800, fill: INK }));
  }

  /* ---------- Exact polygon coordinates for lesson figures (verified in tests) ---------- */
  var GEOM = {
    hookSq1: [[90, 62], [170, 62], [170, 142], [90, 142]],
    hookSq2: [[230, 62], [310, 62], [310, 142], [230, 142]],
    chainJoinA: [[140, 50], [260, 50], [140, 170]],
    chainJoinB: [[260, 50], [260, 170], [140, 170]],
    chainFitA: [[120, 60], [200, 60], [200, 140], [120, 140]],
    chainFitB: [[200, 60], [280, 60], [280, 140], [200, 140]],
    /* the same two triangles: first a square, then (one turned) a big triangle */
    chainDiff1A: [[40, 62], [120, 62], [40, 142]],
    chainDiff1B: [[120, 62], [120, 142], [40, 142]],
    chainDiff2A: [[284, 62], [364, 142], [284, 142]],
    chainDiff2B: [[284, 62], [284, 142], [204, 142]],
    /* Check 1 (w-fit-gap): two pieces with an obvious 26px gap between them */
    cGapA: [[100, 64], [180, 64], [180, 144], [100, 144]],
    cGapB: [[206, 64], [286, 144], [206, 144]],
    /* Check 2 (w-missing): 160x80 rectangle frame with left square + bottom-right triangle placed; missing top-right triangle */
    cMissFrame: [[120, 62], [280, 62], [280, 142], [120, 142]],
    cMissSq: [[120, 62], [200, 62], [200, 142], [120, 142]],
    cMissTriPlaced: [[200, 62], [280, 142], [200, 142]],
    cMissHole: [[200, 62], [280, 62], [280, 142]],
    /* Practice 1 (p-count): 4-piece fish (tilted square body + 2 small fin triangles + 1 tail triangle) */
    fishBody: [[180, 60], [230, 110], [180, 160], [130, 110]],
    fishFinTop: [[180, 60], [216, 40], [230, 110]],
    fishFinBot: [[180, 160], [230, 110], [216, 180]],
    fishTail: [[230, 110], [296, 68], [296, 152]],
    /* Practice 2 (p-error): square and triangle overlapping clearly */
    errSq: [[110, 62], [200, 62], [200, 152], [110, 152]],
    errTri: [[164, 62], [274, 152], [164, 152]],
    /* Practice 3 (p-rearrange): two equal rectangles making a square */
    twoRectA: [[140, 44], [200, 44], [200, 164], [140, 164]],
    twoRectB: [[200, 44], [260, 44], [260, 164], [200, 164]],
    /* Practice 4 (p-cut): square cut along diagonal into 2 triangles */
    cutSq: [[140, 44], [260, 44], [260, 164], [140, 164]],
    cutTri1: [[140, 44], [260, 44], [140, 164]],
    cutTri2: [[260, 44], [260, 164], [140, 164]],
    /* Apply 2 (a-napkin): square cloth folded along vertical middle line into 2 rectangles */
    napSq: [[140, 44], [260, 44], [260, 164], [140, 164]],
    napHalf1: [[140, 44], [200, 44], [200, 164], [140, 164]],
    napHalf2: [[200, 44], [260, 44], [260, 164], [200, 164]]
  };

  /* ---------- Lesson figures (400 x H) ---------- */
  var figHook = card(
    A.poly(GEOM.hookSq1, '#93c5fd', '#1d4ed8', 'obj-piece') +
    arrow(176, 102, 196, 102, GREY, 4) +
    arrow(224, 102, 204, 102, GREY, 4) +
    A.poly(GEOM.hookSq2, '#fcd34d', '#b45309', 'obj-piece'),
    206
  );

  var chainJoin = card(
    A.poly(GEOM.chainJoinA, '#93c5fd', '#1d4ed8', 'obj-piece') +
    A.poly(GEOM.chainJoinB, '#fcd34d', '#b45309', 'obj-piece'),
    210
  );

  var chainFit = card(
    A.poly(GEOM.chainFitA, '#86efac', '#15803d', 'obj-piece') +
    A.poly(GEOM.chainFitB, '#fdba74', '#c2410c', 'obj-piece'),
    200
  );

  var chainDiff = card(
    A.poly(GEOM.chainDiff1A, '#c4b5fd', '#6d28d9', 'obj-piece') +
    A.poly(GEOM.chainDiff1B, '#fca5a5', '#b91c1c', 'obj-piece') +
    arrow(140, 102, 192, 102, GREY, 5) +
    A.poly(GEOM.chainDiff2A, '#c4b5fd', '#6d28d9', 'obj-piece') +
    A.poly(GEOM.chainDiff2B, '#fca5a5', '#b91c1c', 'obj-piece'),
    204
  );

  var chainCut = card(
    A.poly([[110, 60], [290, 60], [290, 150], [110, 150]], '#fef08a', '#a16207') +
    '<line x1="200" y1="54" x2="200" y2="156" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6"/>',
    204
  );

  var figGap = card(
    A.poly(GEOM.cGapA, '#fdba74', '#c2410c', 'obj-piece') +
    A.poly(GEOM.cGapB, '#93c5fd', '#1d4ed8', 'obj-piece'),
    204
  );

  var figMissing = card(
    '<polygon points="' + A.ptsAttr(GEOM.cMissFrame) + '" fill="#f1f5f9" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
    A.poly(GEOM.cMissSq, '#86efac', '#15803d', 'obj-piece') +
    A.poly(GEOM.cMissTriPlaced, '#fcd34d', '#b45309', 'obj-piece') +
    '<polygon points="' + A.ptsAttr(GEOM.cMissHole) + '" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="7 5"/>' +
    T(254, 98, '?', '?', { size: 32, weight: 800, fill: GREY }),
    204
  );

  var figSummary = (function () {
    var boxes = [
      {
        x: 14, y: 14, vi: 'Ghép hình mới', en: 'Make new',
        draw: A.poly([[64, 28], [140, 28], [64, 96]], '#93c5fd', '#1d4ed8') +
              A.poly([[140, 28], [140, 96], [64, 96]], '#fcd34d', '#b45309')
      },
      {
        x: 210, y: 14, vi: 'Ghép sát khít', en: 'Fit tightly',
        draw: A.poly([[252, 34], [298, 34], [298, 92], [252, 92]], '#86efac', '#15803d') +
              A.poly([[298, 34], [344, 34], [344, 92], [298, 92]], '#fdba74', '#c2410c')
      },
      {
        x: 14, y: 196, vi: 'Xếp cách khác', en: 'New layout',
        draw: A.poly([[28, 224], [72, 224], [28, 268]], '#c4b5fd', '#6d28d9') +
              A.poly([[72, 224], [72, 268], [28, 268]], '#fca5a5', '#b91c1c') +
              A.poly([[134, 224], [178, 268], [134, 268]], '#c4b5fd', '#6d28d9') +
              A.poly([[134, 224], [134, 268], [90, 268]], '#fca5a5', '#b91c1c')
      },
      {
        x: 210, y: 196, vi: 'Cắt hình nhỏ', en: 'Cut smaller',
        draw: A.poly([[248, 224], [348, 224], [348, 274], [248, 274]], '#fef08a', '#a16207') +
              '<line x1="298" y1="218" x2="298" y2="280" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 4"/>'
      }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 120, b.vi, b.en, { size: 22, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kp1 = card(A.poly([[150, 40], [250, 40], [150, 140]], '#93c5fd', '#1d4ed8') + A.poly([[250, 40], [250, 140], [150, 140]], '#fcd34d', '#b45309'), 180);
  var kp2 = card(A.poly([[120, 46], [200, 46], [200, 134], [120, 134]], '#86efac', '#15803d') + A.poly([[200, 46], [280, 46], [280, 134], [200, 134]], '#fdba74', '#c2410c'), 180);
  var kp3 = card(
    A.poly([[40, 50], [120, 50], [40, 130]], '#c4b5fd', '#6d28d9') +
    A.poly([[120, 50], [120, 130], [40, 130]], '#fca5a5', '#b91c1c') +
    arrow(140, 90, 192, 90, GREY, 5) +
    A.poly([[284, 50], [364, 130], [284, 130]], '#c4b5fd', '#6d28d9') +
    A.poly([[284, 50], [284, 130], [204, 130]], '#fca5a5', '#b91c1c'),
    180
  );
  var kp4 = card(A.poly([[120, 48], [280, 48], [280, 132], [120, 132]], '#fef08a', '#a16207') + '<line x1="200" y1="40" x2="200" y2="140" stroke="#dc2626" stroke-width="4" stroke-dasharray="7 5"/>', 180);

  var figFish = card(
    A.poly(GEOM.fishFinTop, '#86efac', '#15803d', 'obj-piece') +
    A.poly(GEOM.fishFinBot, '#86efac', '#15803d', 'obj-piece') +
    A.poly(GEOM.fishTail, '#fdba74', '#c2410c', 'obj-piece') +
    A.poly(GEOM.fishBody, '#fde047', '#a16207', 'obj-piece') +
    '<circle cx="158" cy="104" r="5" fill="#1e293b"/>',
    212
  );

  var figOverlap = card(
    A.poly(GEOM.errSq, '#93c5fd', '#1d4ed8', 'obj-piece') +
    '<g class="obj-piece"><polygon points="' + A.ptsAttr(GEOM.errTri) + '" fill="#fcd34d" fill-opacity="0.72" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/></g>',
    206
  );

  var figTwoRects = card(
    A.poly(GEOM.twoRectA, '#93c5fd', '#1d4ed8', 'obj-piece') +
    A.poly(GEOM.twoRectB, '#fca5a5', '#b91c1c', 'obj-piece'),
    208
  );

  var figCut = card(
    A.poly(GEOM.cutSq, '#fde68a', '#b45309') +
    '<line x1="140" y1="164" x2="260" y2="44" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6"/>',
    208
  );

  /* wall of 6 x 3 square tiles with an L-shaped hole of 3 tiles */
  var figWall = (function () {
    var s = '', c, r, x, y;
    for (r = 0; r < 3; r++) for (c = 0; c < 6; c++) {
      if ((c === 2 && r < 2) || (c === 3 && r === 1)) continue;
      x = 56 + c * 48; y = 32 + r * 48;
      s += A.poly([[x, y], [x + 48, y], [x + 48, y + 48], [x, y + 48]], (c + r) % 2 ? '#bfdbfe' : '#93c5fd', '#1d4ed8');
    }
    return card(s + '<polygon points="152,32 200,32 200,80 248,80 248,128 152,128" fill="#ffffff" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6" stroke-linejoin="round"/>', 208);
  })();

  var figNapkin = card(
    A.poly(GEOM.napSq, '#bae6fd', '#0369a1') +
    '<line x1="200" y1="40" x2="200" y2="168" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6"/>',
    208
  );

  /* ---------- Answer option pictures (160 x 120) ---------- */
  var optRect = pic(A.poly([[24, 34], [136, 34], [136, 86], [24, 86]], '#fde68a', '#b45309'));
  var optTri = pic(A.poly([[80, 22], [134, 98], [26, 98]], '#fde68a', '#b45309'));
  var optGap = pic(A.poly([[24, 36], [68, 36], [68, 84], [24, 84]], '#cbd5e1', '#475569') + A.poly([[92, 36], [136, 36], [136, 84], [92, 84]], '#cbd5e1', '#475569'));
  var optTight = pic(A.poly([[36, 36], [80, 36], [80, 84], [36, 84]], '#cbd5e1', '#475569') + A.poly([[80, 36], [124, 36], [124, 84], [80, 84]], '#cbd5e1', '#475569'));
  var optOverlap = pic(A.poly([[30, 36], [90, 36], [90, 84], [30, 84]], '#93c5fd', '#1d4ed8') + '<polygon points="68,36 128,36 128,84 68,84" fill="#fcd34d" fill-opacity="0.72" stroke="#b45309" stroke-width="3"/>');
  var optLetterL = pic(A.poly([[48, 16], [76, 16], [76, 72], [48, 72]], '#93c5fd', '#1d4ed8') + A.poly([[48, 72], [104, 72], [104, 100], [48, 100]], '#fca5a5', '#b91c1c'));
  var optLetterU = pic(A.poly([[40, 44], [68, 44], [68, 100], [40, 100]], '#93c5fd', '#1d4ed8') + A.poly([[68, 72], [96, 72], [96, 100], [68, 100]], '#fde68a', '#b45309') + A.poly([[96, 44], [124, 44], [124, 100], [96, 100]], '#fca5a5', '#b91c1c'));
  var optTwoRects = pic(A.poly([[24, 26], [70, 26], [70, 94], [24, 94]], '#fde68a', '#b45309') + A.poly([[90, 26], [136, 26], [136, 94], [90, 94]], '#fde68a', '#b45309'));
  var optTwoTris = pic(A.poly([[24, 28], [74, 28], [24, 94]], '#fde68a', '#b45309') + A.poly([[136, 28], [136, 94], [86, 94]], '#fde68a', '#b45309'));
  var lesson = {
    id: 'm1-make-shapes',
    version: 1,
    minutes: 15,
    summary: q('Ghép các hình nhỏ sát khít thành hình mới và cắt hình to thành hình nhỏ.', 'Put small shapes tightly together to make new shapes, and cut big shapes into small ones.'),
    terms: [
      { vi: 'ghép hình', en: 'make shapes' },
      { vi: 'ghép khít', en: 'fit tightly' },
      { vi: 'miếng ghép', en: 'piece' },
      { vi: 'cắt hình', en: 'cut shapes' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Thực hành lắp ghép hình Toán lớp 1', 'Making shapes for Year 1 (Vietnamese)'),
        url: searchUrl('toán lớp 1 thực hành lắp ghép xếp hình') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Ghép hình phẳng cho bé lớp 1 (tiếng Anh)', 'Composing 2D shapes for Year 1'),
        url: searchUrl('composing 2d shapes putting shapes together year 1') }
    ],
    steps: {
      hook: {
        scenario: q('Lan đặt hai hình vuông bằng nhau cạnh nhau trên bàn.', 'Lan places two equal squares side by side on a table.'),
        figure: { svg: figHook, alt: q('Hai hình vuông bằng nhau đặt cạnh nhau có mũi tên đẩy sát lại.', 'Two equal squares side by side with arrows pushing them together.') },
        prompt: q('Đẩy sát hai hình vuông lại, ra hình gì?', 'Push the two squares together. What shape?'),
        options: [
          { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect, alt: q('Hình chữ nhật dài.', 'A long rectangle.') },
          { text: q('Hình tam giác', 'A triangle'), svg: optTri, alt: q('Hình tam giác.', 'A triangle.') }
        ],
        answer: 0,
        reveal: q('Ra hình chữ nhật dài gấp đôi. Hai hình nhỏ ghép sát nhau tạo thành hình mới.', 'A rectangle twice as long. Small shapes pushed together make a new shape.')
      },
      explore: {
        intro: q('Con chọn miếng, xoay hướng cho vừa rồi đặt vào khung hình nhé.', 'Pick a piece, turn it to match and place it into the frame.'),
        widget: 'm1-make-shapes/puzzle',
        tasks: [
          { id: 'fit-one', text: q('Ghép kín một khung hình bất kì.', 'Fill any one shape frame completely.'), auto: true },
          { id: 'rotate-fit', text: q('Bấm Xoay một miếng rồi đặt vừa khung.', 'Turn a piece and fit it in.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Ghép thử.', 'Open "Predict", guess and press Try it.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ghép hình nhỏ thành hình mới', 'Making new shapes from small ones'), items: [
            { text: q('Hai hình nhỏ ghép sát thành hình mới.', 'Two small shapes join into a new shape.'), svg: chainJoin, alt: q('Hai tam giác ghép sát cạnh nhau thành một hình vuông.', 'Two triangles joined tightly to make a square.') },
            { text: q('Ghép khít là không hở, không chồng nhau.', 'A tight fit has no gap or overlap.'), svg: chainFit, alt: q('Hai hình vuông ghép sát nhau không chừa khe hở.', 'Two squares fitting edge to edge with no gap.') },
            { text: q('Cùng miếng ấy, xếp khác ra hình khác.', 'Move the same pieces to make another shape.'), svg: chainDiff, alt: q('Hai tam giác xếp thành hình vuông, rồi xếp thành tam giác to.', 'Two triangles make a square, then a big triangle.') },
            { text: q('Một hình to cắt được thành hình nhỏ.', 'One big shape can be cut into small ones.'), svg: chainCut, alt: q('Hình chữ nhật vàng có đường nét đứt chia đôi ở giữa.', 'A yellow rectangle with a dashed cutting line down the middle.') }
          ] },
          { type: 'check', question: {
            id: 'w-fit-gap', type: 'mcq',
            prompt: q('Hai miếng trong hình đã ghép khít chưa?', 'Do these two pieces fit tightly together?'),
            figure: { svg: figGap, alt: q('Một hình vuông cam và một tam giác xanh đứng cạnh nhau nhưng còn khe hở ở giữa.', 'An orange square and a blue triangle side by side with a clear gap between them.') },
            options: [
              { text: q('Chưa, còn hở', 'No, a gap'), svg: optGap, alt: q('Hai khối có khe hở ở giữa.', 'Two blocks with a gap between them.'), correct: true, feedback: q('Đúng rồi. Ở giữa hai miếng vẫn còn khe hở nên chưa gọi là ghép khít.', 'Right. There is still a gap between the pieces, so it is not tight.') },
              { text: q('Rồi, rất khít', 'Yes, snug'), svg: optTight, alt: q('Hai khối ghép sát khít không hở.', 'Two blocks joined edge to edge.'), feedback: q('Con nhìn vào khoảng trắng giữa hai miếng màu xem cạnh chúng đã chạm nhau chưa nhé.', 'Look at the white space between the two pieces. Do their edges touch?') }
            ],
            explain: q('Ghép khít thì hai cạnh phải chạm sát nhau, không còn khe hở ở giữa.', 'A tight fit means edges touch cleanly with no gap left in between.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn tưởng hình tròn ghép sát sẽ kín hết. Thật ra giữa các hình tròn luôn còn khe hở.', 'Some think circles can cover a space with no gaps. Circles always leave small gaps between them.') },
          { type: 'check', question: {
            id: 'w-missing', type: 'mcq',
            prompt: q('Khung này còn thiếu miếng hình gì?', 'Which shape is missing here?'),
            figure: { svg: figMissing, alt: q('Khung chữ nhật đã đặt một hình vuông xanh và một tam giác vàng, còn trống một ô hình tam giác có dấu hỏi.', 'A rectangle frame with a green square and yellow triangle placed, leaving one empty triangle spot with a question mark.') },
            options: [
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect, alt: q('Miếng hình chữ nhật.', 'A rectangle piece.'), feedback: q('Con đếm số cạnh thẳng của ô trống có dấu hỏi xem có mấy cạnh nhé.', 'Count the straight edges of the empty spot with the question mark.') },
              { text: q('Hình tam giác', 'A triangle'), svg: optTri, alt: q('Miếng hình tam giác.', 'A triangle piece.'), correct: true, feedback: q('Đúng rồi. Ô trống còn lại có ba cạnh thẳng nên cần một miếng tam giác.', 'Right. The empty spot has three straight edges, so it needs a triangle.') }
            ],
            explain: q('Nhìn đường viền của chỗ trống giúp con chọn đúng miếng ghép vừa khít.', 'Looking at the outline of the empty spot helps you pick the right piece.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 'm1-shapes', note: { vi: 'Nhận ra hình vuông, hình tam giác giúp con chọn đúng miếng ghép.', en: 'Knowing squares and triangles helps you pick the right piece.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: ghép thành hình mới, không hở không đè, xếp ra hình khác, cắt thành hình nhỏ.', 'Four summary boxes: make a new shape, no gap or overlap, arrange anew, cut into small parts.') },
        keyPoints: [
          { text: q('Ghép nhỏ thành hình mới.', 'Small shapes make new ones.'), svg: kp1, alt: q('Hai tam giác ghép thành hình vuông.', 'Two triangles making a square.') },
          { text: q('Khít: không hở, không chồng.', 'Tight: no gap, no overlap.'), svg: kp2, alt: q('Hai hình vuông ghép sát cạnh.', 'Two squares edge to edge.') },
          { text: q('Xếp khác ra hình khác.', 'Move pieces, get new shapes.'), svg: kp3, alt: q('Cùng hai miếng xếp thành hai hình.', 'Same two pieces in two ways.') },
          { text: q('Cắt hình to thành nhỏ.', 'Cut big shapes into small.'), svg: kp4, alt: q('Hình chữ nhật có nét cắt đôi.', 'Rectangle with a centre cut line.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-count', type: 'mcq', kind: 'compute',
            prompt: q('Con cá này ghép từ mấy miếng?', 'How many pieces make this fish?'),
            figure: { svg: figFish, alt: q('Con cá ghép từ một hình vuông vàng nằm nghiêng làm thân, hai vây tam giác xanh và một đuôi tam giác cam.', 'A fish made from one tilted yellow square body, two green triangle fins and one orange triangle tail.') },
            options: [
              { text: q('4 miếng', '4 pieces'), svg: numPic(4), alt: q('Số 4.', 'Number 4.'), correct: true, feedback: q('Đúng rồi. Thân vuông nghiêng là 1, hai vây là 2 và 3, đuôi là 4.', 'Right. One tilted square body, two fins and one tail make 4 pieces.') },
              { text: q('3 miếng', '3 pieces'), svg: numPic(3), alt: q('Số 3.', 'Number 3.'), feedback: q('Con chỉ tay đếm từng miếng màu: thân vàng, vây trên, vây dưới và đuôi cam nhé.', 'Point and count each coloured piece: body, top fin, bottom fin and tail.') }
            ],
            explain: q('Khi đếm miếng ghép, con đếm đủ cả miếng nằm nghiêng và miếng khác màu.', 'When counting pieces, include tilted pieces and pieces of every colour.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi nói đã ghép khít. Cách ghép lỗi gì?', 'Bi says the pieces fit. What is wrong?'),
            figure: { svg: figOverlap, alt: q('Một hình vuông xanh và một tam giác vàng đặt chồng đè lên nhau một góc.', 'A blue square and a yellow triangle overlapping across one corner.') },
            options: [
              { text: q('Còn khe hở', 'There is a gap'), svg: optGap, alt: q('Hai miếng có khe hở.', 'Two pieces with a gap.'), feedback: q('Con nhìn chỗ màu xanh và màu vàng gặp nhau xem chúng tách ra hay đè lên nhau nhé.', 'Look where blue and yellow meet. Are they apart or lying on top of each other?') },
              { text: q('Bị đè nhau', 'Pieces overlap'), svg: optOverlap, alt: q('Hai miếng bị đè lên nhau.', 'Two pieces overlapping.'), correct: true, feedback: q('Đúng rồi. Hai miếng đang đè lên nhau một góc nên chưa phải ghép khít.', 'Right. The two pieces overlap at one corner, so they do not fit tightly.') }
            ],
            explain: q('Ghép khít nghĩa là các miếng đặt sát cạnh nhau, không hở và cũng không đè lên nhau.', 'A tight fit means pieces meet edge to edge with no gaps and no overlap.') },
          {
            id: 'p-rearrange', kind: 'what-if', type: 'mcq',
            prompt: q('Nếu xếp lại đúng hai miếng này, được chữ nào?', 'If you move just these two pieces, which letter?'),
            figure: { svg: figTwoRects, alt: q('Hai hình chữ nhật bằng nhau, một xanh một đỏ, ghép thành hình vuông.', 'Two equal rectangles, one blue and one red, joined into a square.') },
            options: [
              { text: q('Chữ L', 'Letter L'), svg: optLetterL, alt: q('Chữ L ghép từ hai hình chữ nhật.', 'A letter L made from two rectangles.'), correct: true, feedback: q('Đúng rồi. Miếng xanh dựng đứng, miếng đỏ nằm ngang là thành chữ L.', 'Right. Stand the blue piece up and lay the red one flat to make L.') },
              { text: q('Chữ U', 'Letter U'), svg: optLetterU, alt: q('Chữ U ghép từ ba miếng.', 'A letter U made from three pieces.'), feedback: q('Con đếm số miếng trong chữ U. Có đúng hai miếng không?', 'Count the pieces in the U. Are there just two?') }
            ],
            explain: q('Hai miếng ấy lúc là hình vuông, lúc là chữ L. Số miếng vẫn là hai.', 'The same two pieces can be a square or an L. There are still two.')
          },
          { id: 'p-cut', type: 'mcq', kind: 'connect',
            prompt: q('Cắt theo nét đứt, được hai hình gì?', 'Cut along the dashed line. What two shapes?'),
            figure: { svg: figCut, alt: q('Tờ giấy hình vuông màu vàng có đường nét đứt nối hai góc đối diện.', 'A yellow square sheet with a dashed diagonal line between opposite corners.') },
            options: [
              { text: q('Hai hình chữ nhật', 'Two rectangles'), svg: optTwoRects, alt: q('Hai hình chữ nhật.', 'Two rectangles.'), feedback: q('Con nhìn một nửa bên trên đường nét đứt xem nó có mấy cạnh thẳng nhé.', 'Look at the half above the dashed line. How many straight sides does it have?') },
              { text: q('Hai hình tam giác', 'Two triangles'), svg: optTwoTris, alt: q('Hai hình tam giác.', 'Two triangles.'), correct: true, feedback: q('Đúng rồi. Đường cắt chéo chia hình vuông thành hai hình tam giác bằng nhau.', 'Right. Cutting across the corners splits the square into two equal triangles.') }
            ],
            explain: q('Một hình vuông cắt theo đường chéo tạo thành hai hình tam giác nhỏ.', 'Cutting a square from corner to corner gives two small triangles.') }
        ]
      },
      apply: {
        intro: q('Dùng cách ghép và gấp hình trong đời sống quanh con.', 'Use shape-making and folding in everyday life.'),
        questions: [
          {
            id: 'a-tile', kind: 'real-world', type: 'mcq',
            prompt: q('Cần mấy viên gạch vuông để lấp kín chỗ trống?', 'How many square tiles fill the empty space?'),
            figure: { svg: figWall, alt: q('Bức tường lát gạch vuông xanh, ở giữa trống một chỗ hình chữ L.', 'A wall of blue square tiles with an empty L-shaped space in the middle.') },
            options: [
              { text: q('3 viên', '3 tiles'), svg: numPic(3), alt: q('Số 3.', 'Number 3.'), correct: true, feedback: q('Đúng rồi. Hai viên xếp dọc, thêm một viên bên phải là kín.', 'Right. Two tiles going down and one more on the right fill it.') },
              { text: q('4 viên', '4 tiles'), svg: numPic(4), alt: q('Số 4.', 'Number 4.'), feedback: q('Con đặt thử từng viên vào chỗ trống. Viên thứ tư có đè lên gạch cũ không?', 'Try the tiles one by one. Would the fourth sit on an old tile?') }
            ],
            explain: q('Đặt từng viên sát nhau vào chỗ trống, kín rồi thì dừng và đếm lại.', 'Place tiles side by side in the space. When it is full, stop and count.')
          },
          { id: 'a-napkin', type: 'mcq', kind: 'real-world',
            prompt: q('Gấp đôi khăn vuông theo nét giữa, ra hình gì?', 'Fold the square cloth in half. What shape?'),
            figure: { svg: figNapkin, alt: q('Chiếc khăn ăn hình vuông màu xanh có đường nét đứt thẳng đứng chia đôi ở giữa.', 'A blue square napkin with a vertical dashed fold line down the middle.') },
            options: [
              { text: q('Hình tam giác', 'A triangle'), svg: optTri, alt: q('Hình tam giác.', 'A triangle.'), feedback: q('Con nhìn nửa bên trái của nét đứt thẳng đứng xem nó có mấy cạnh thẳng nhé.', 'Look at the left half of the vertical line. How many straight sides has it?') },
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect, alt: q('Hình chữ nhật.', 'A rectangle.'), correct: true, feedback: q('Đúng rồi. Gấp đôi theo nét thẳng ở giữa, khăn vuông thành hình chữ nhật.', 'Right. Folding straight down the middle turns the square into a rectangle.') }
            ],
            explain: q('Gấp đôi khăn hình vuông theo đường thẳng ở giữa cho ta hình chữ nhật.', 'Folding a square cloth straight down the middle makes a rectangle.') }
        ],
        mission: q('Ở nhà con thử gấp một tờ giấy hình vuông làm đôi để tạo thành hình tam giác hoặc hình chữ nhật nhé.', 'At home, fold a square sheet of paper in half to make a triangle or a rectangle.')
      },
      review: {
        cards: [
          { id: 'r1', front: q('Hai hình nhỏ ghép sát nhau tạo ra gì?', 'What do two small shapes pushed together make?'), back: q('Tạo thành một hình mới.', 'A new shape.'), figure: { svg: kp1, alt: q('Hai tam giác ghép thành hình vuông.', 'Two triangles making a square.') } },
          { id: 'r2', front: q('Thế nào là ghép khít?', 'What does a tight fit mean?'), back: q('Không có khe hở và không đè lên nhau.', 'No gaps and no overlap.'), figure: { svg: kp2, alt: q('Hai hình vuông ghép sát cạnh.', 'Two squares edge to edge.') } },
          { id: 'r3', front: q('Cùng các miếng ghép, xếp cách khác được không?', 'Can the same pieces make a different shape?'), back: q('Được, xếp cách khác sẽ ra hình khác.', 'Yes, arranging them differently makes a new shape.'), figure: { svg: kp3, alt: q('Cùng hai miếng xếp thành hai hình khác nhau.', 'Same two pieces in two ways.') } },
          { id: 'r4', front: q('Hình tròn có ghép kín không hở được không?', 'Can circles cover a floor with no gaps?'), back: q('Không, giữa các hình tròn luôn còn khe hở.', 'No, circles always leave gaps between them.') },
          { id: 'r5', front: q('Cắt đôi một hình to sẽ được gì?', 'What happens when you cut a big shape?'), back: q('Được các hình nhỏ hơn.', 'You get smaller shapes.'), figure: { svg: kp4, alt: q('Hình chữ nhật có nét cắt đôi.', 'Rectangle with a centre cut line.') } }
        ]
      }
    }
  };

  lesson._geom = GEOM;
  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
