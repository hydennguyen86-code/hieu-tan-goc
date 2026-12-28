/* [Gemini] m1-position · Trái, phải, trên, dưới, trước, sau, ở giữa (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Vị trí, định hướng trong không gian".
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Mọi câu về trái, phải đều tính theo phía của con khi nhìn vào hình; mọi câu về trước, sau đều có hướng đi rõ sang phải.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-position/shelf'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  function tableArt(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 14) + '" width="10" height="' + h + '" fill="#b45309"/>' +
      '<rect x="' + (x + w - 22) + '" y="' + (y + 14) + '" width="10" height="' + h + '" fill="#b45309"/>';
  }

  function chairArt(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-chair" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-26" y="-42" width="10" height="52" rx="3" fill="#92400e"/>' +
      '<rect x="-26" y="4" width="52" height="10" rx="3" fill="#d97706" stroke="#92400e" stroke-width="2.2"/>' +
      '<rect x="-22" y="14" width="8" height="32" fill="#92400e"/>' +
      '<rect x="14" y="14" width="8" height="32" fill="#92400e"/>' +
      '</g>';
  }

  function pencilBox(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-pbox" data-x="' + x + '" data-y="' + y + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-22" y="-12" width="44" height="24" rx="6" fill="#f97316" stroke="#9a3412" stroke-width="2.4"/>' +
      '<line x1="-14" y1="-3" x2="14" y2="-3" stroke="#fed7aa" stroke-width="2.5" stroke-dasharray="5 3"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: red ball under table and on floor
  var figHook = card(
    tableArt(96, 86, 208, 60) +
    '<line x1="24" y1="160" x2="376" y2="160" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' +
    A.ball(200, 140, 1.0, '#ef4444', 'obj-ball') +
    T(344, 72, '?', '?', { size: 46, weight: 800, fill: BLUE }), 186);

  // Why Chain 1: above/below + left/right (learner's view)
  var chainAboveBelow = card(
    '<rect x="120" y="88" width="230" height="14" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.4"/>' +
    A.cup(236, 62, 0.95, 'obj-cup-top') +
    A.ball(236, 134, 0.9, '#3b82f6', 'obj-ball-bot') +
    T(66, 60, 'Trên', 'Above', { size: 24, weight: 800, fill: BLUE }) +
    T(66, 138, 'Dưới', 'Below', { size: 24, weight: 800, fill: ORANGE }), 180);

  var chainLeftRight = card(
    A.book(112, 82, 1.05, 'obj-left') +
    A.cup(288, 84, 1.1, 'obj-right') +
    T(112, 160, 'Bên trái', 'Left', { size: 26, weight: 800, fill: BLUE }) +
    T(288, 160, 'Bên phải', 'Right', { size: 26, weight: 800, fill: GREEN }), 196);

  // Check 1 (w-leftright): book on left (x=122), cup on right (x=274)
  var figCheckLR = card(
    tableArt(36, 128, 328, 40) +
    A.book(92, 102, 1.05, 'obj-book') +
    A.cup(200, 108, 1.1, 'obj-cup') +
    A.ball(308, 108, 1.05, '#ef4444', 'obj-ball') +
    T(200, 54, '?', '?', { size: 44, weight: 800, fill: BLUE }), 186);

  // Why Chain 2: front/back (queue facing right) + between
  var chainFrontBack = card(
    arrow(108, 34, 292, 34, BLUE, 5) +
    A.childRight(116, 108, 0.95, { shirt: '#16a34a', cls: 'obj-back' }) +
    A.childRight(268, 108, 0.95, { shirt: '#f59e0b', cls: 'obj-front' }) +
    T(116, 178, 'Đi sau', 'Behind', { size: 24, weight: 800, fill: GREY }) +
    T(268, 178, 'Đi trước', 'In front', { size: 24, weight: 800, fill: BLUE }), 216);

  var chainBetween = card(
    A.cup(84, 96, 1.0, 'obj-left') +
    A.duck(200, 96, 1.05, 'obj-mid') +
    A.ball(316, 96, 1.0, '#2563eb', 'obj-right') +
    T(200, 172, 'Vịt ở giữa', 'Duck between', { size: 26, weight: 800, fill: INK }), 208);

  // Check 2 (w-between): big ball (x=82), small duck (x=200), big teddy (x=318)
  var figCheckBetween = card(
    A.ball(82, 104, 1.35, '#ef4444', 'obj-ball') +
    A.duck(200, 112, 0.85, 'obj-duck') +
    A.teddy(318, 104, 1.15, 'obj-teddy') +
    T(200, 48, '?', '?', { size: 46, weight: 800, fill: BLUE }), 176);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + '<rect x="44" y="70" width="120" height="10" rx="3" fill="#d97706"/>' + A.cup(104, 52, 0.65) + A.ball(104, 102, 0.65, '#3b82f6') +
      T(104, 148, 'Trên, dưới', 'Above, below', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.book(260, 74, 0.72) + A.cup(334, 76, 0.76) +
      T(296, 148, 'Trái, phải', 'Left, right', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + arrow(46, 224, 162, 224, BLUE, 4) + A.childRight(74, 276, 0.62, { shirt: '#16a34a' }) + A.childRight(134, 276, 0.62, { shirt: '#f59e0b' }) +
      T(104, 340, 'Trước, sau', 'Front, behind', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + A.ball(244, 272, 0.65, '#ef4444') + A.duck(296, 276, 0.65) + A.cup(348, 274, 0.65) +
      T(296, 340, 'Ở giữa', 'In between', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpRef = card('<rect x="36" y="92" width="136" height="12" rx="3" fill="#d97706"/>' + A.cup(104, 68, 0.75) + A.ball(104, 126, 0.75, '#ef4444') + T(292, 92, 'Nói rõ', 'Always say', { size: 24, weight: 800, fill: BLUE }) + T(292, 146, 'so với vật', 'above what', { size: 24, weight: 800, fill: INK }), 190);
  var kpLR = card(A.book(68, 96, 0.85) + A.cup(148, 98, 0.85) + T(296, 92, 'Trái, phải', 'Left, right', { size: 24, weight: 800, fill: GREEN }) + T(296, 146, 'theo phía con', 'your view', { size: 24, weight: 800, fill: INK }), 190);
  var kpFB = card(arrow(34, 44, 174, 44, BLUE, 4) + A.childRight(68, 110, 0.72, { shirt: '#16a34a' }) + A.childRight(142, 110, 0.72, { shirt: '#f59e0b' }) + T(296, 92, 'Đi đầu', 'At the front', { size: 24, weight: 800, fill: ORANGE }) + T(296, 146, 'là đứng trước', 'means ahead', { size: 24, weight: 800, fill: INK }), 190);
  var kpMid = card(A.ball(48, 98, 0.7, '#ef4444') + A.duck(106, 102, 0.72) + A.cup(164, 100, 0.7) + T(296, 92, 'Ở giữa', 'In between', { size: 24, weight: 800, fill: RED }) + T(296, 146, 'có hai bên', 'has two sides', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (explain): cat ON TOP of chair (cat y=74 < chair y=118)
  var figP1 = card(
    chairArt(184, 122, 1.15) +
    A.cat(188, 92, 1.0, 'obj-cat') +
    '<line x1="36" y1="174" x2="364" y2="174" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' +
    T(318, 96, '?', '?', { size: 48, weight: 800, fill: BLUE }), 196);

  // Practice 2 (find-error): train going RIGHT: green carriage on left (x=118), red engine on right (x=256)
  var figP2 = card(
    arrow(104, 34, 296, 34, BLUE, 5) +
    '<line x1="28" y1="154" x2="372" y2="154" stroke="#475569" stroke-width="4"/>' +
    '<line x1="160" y1="126" x2="210" y2="126" stroke="#334155" stroke-width="5"/>' +
    A.trainCar(118, 120, 1.05, '#22c55e', 'obj-car') +
    A.trainEngine(256, 120, 1.05, 'obj-engine'), 182);

  // Practice 3 (what-if): 3 children queuing right: An (x=96), Bin (x=196), Na (x=296, leading now)
  var figP3 = card(
    arrow(104, 32, 296, 32, BLUE, 5) +
    A.childRight(96, 106, 0.92, { shirt: '#3b82f6', cls: 'obj-c1' }) +
    A.childRight(196, 106, 0.92, { shirt: '#16a34a', cls: 'obj-c2' }) +
    A.childRight(296, 106, 0.92, { shirt: '#f59e0b', cls: 'obj-c3' }), 166);

  // Practice 4 (connect): 3-tier shelf: ball top (y=46), teddy middle (y=104), book bottom (y=162)
  var figP4 = card(
    '<rect x="116" y="16" width="168" height="176" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="3.5"/>' +
    '<line x1="116" y1="74" x2="284" y2="74" stroke="#92400e" stroke-width="3.5"/>' +
    '<line x1="116" y1="132" x2="284" y2="132" stroke="#92400e" stroke-width="3.5"/>' +
    A.ball(200, 46, 0.85, '#ef4444', 'obj-ball') +
    A.teddy(200, 102, 0.72, 'obj-teddy') +
    A.book(200, 162, 0.72, 'obj-book') +
    T(340, 106, '?', '?', { size: 46, weight: 800, fill: BLUE }), 208);

  // Apply 1 (real-world): study desk with notebook in centre and '?' to the right
  var figA1 = card(
    tableArt(48, 146, 304, 32) +
    A.book(200, 120, 1.05, 'obj-book') +
    pencilBox(200, 46, 1.15) +
    T(272, 60, '?', '?', { size: 44, weight: 800, fill: BLUE }), 200);

  // Apply 2 (real-world): 3 children queuing right toward wash tap: An (84), Bin (176), Na (268)
  var figA2 = card(
    arrow(80, 28, 280, 28, BLUE, 4.5) +
    A.childRight(84, 96, 0.85, { shirt: '#3b82f6', cls: 'obj-an' }) +
    A.childRight(176, 96, 0.85, { shirt: '#16a34a', cls: 'obj-bin' }) +
    A.childRight(268, 96, 0.85, { shirt: '#f59e0b', cls: 'obj-na' }) +
    '<rect x="330" y="96" width="44" height="28" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>' +
    '<path d="M352,96 V80 H340" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
    T(84, 168, 'An', 'An', { size: 24, weight: 800, fill: INK }) +
    T(176, 168, 'Bin', 'Bin', { size: 24, weight: 800, fill: INK }) +
    T(268, 168, 'Na', 'Na', { size: 24, weight: 800, fill: INK }), 196);

  /* ---------- Option Pictures (160 x 120): identical scenes differing only in ONE object's position ---------- */
  var optOnlyBin = pic(A.childRight(80, 66, 1.05, { shirt: '#16a34a' }));
  var optBothKids = pic(A.childRight(50, 66, 1.05, { shirt: '#3b82f6' }) + A.childRight(110, 66, 1.05, { shirt: '#16a34a' }));
  var optBook = pic(A.book(80, 60, 1.4));
  var optBall = pic(A.ball(80, 60, 1.5, '#ef4444'));
  var optBigBall = pic(A.ball(80, 60, 1.45, '#ef4444'));
  var optSmallDuck = pic(A.duck(80, 62, 1.25));
  var optDown = pic(A.cat(56, 62, 1.0) + arrow(116, 32, 116, 88, GREY, 6));
  var optUp = pic(A.cat(56, 62, 1.0) + arrow(116, 88, 116, 32, GREY, 6));
  var optTick = pic('<path d="M46,62 l24,26 l46,-56" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>');
  var optCross = pic('<path d="M52,32 L108,88 M108,32 L52,88" stroke="#475569" stroke-width="11" stroke-linecap="round"/>');
  var optBlueKid = pic(A.childRight(80, 66, 1.15, { shirt: '#3b82f6' }));
  var optOrangeKid = pic(A.childRight(80, 66, 1.15, { shirt: '#f59e0b' }));
  var optTeddyBelow = pic('<rect x="42" y="6" width="76" height="108" rx="5" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/><path d="M42,42 H118 M42,78 H118" stroke="#92400e" stroke-width="2.5"/>' + A.book(80, 24, 0.56) + A.teddy(80, 61, 0.5) + A.ball(80, 96, 0.72, '#ef4444'));
  var optTeddyAbove = pic('<rect x="42" y="6" width="76" height="108" rx="5" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/><path d="M42,42 H118 M42,78 H118" stroke="#92400e" stroke-width="2.5"/>' + A.ball(80, 24, 0.72, '#ef4444') + A.teddy(80, 61, 0.5) + A.book(80, 96, 0.56));
  var optBoxRight = pic(tableArt(14, 82, 132, 24) + A.book(54, 62, 0.78, 'obj-book') + pencilBox(112, 68, 0.85));
  var optBoxLeft = pic(tableArt(14, 82, 132, 24) + pencilBox(48, 68, 0.85) + A.book(108, 62, 0.78, 'obj-book'));
  var optAn = pic(A.childRight(80, 48, 0.85, { shirt: '#3b82f6' }) + T(80, 108, 'An', 'An', { size: 26, weight: 800, fill: INK }));
  var optNa = pic(A.childRight(80, 48, 0.85, { shirt: '#f59e0b' }) + T(80, 108, 'Na', 'Na', { size: 26, weight: 800, fill: INK }));

  var lesson = {
    id: 'm1-position',
    version: 1,
    minutes: 15,
    summary: q('Nói đúng chỗ của vật bằng trái, phải, trên, dưới, trước, sau, ở giữa.', 'Tell where things are using left, right, above, below, front, behind and between.'),
    terms: [
      { vi: 'trái, phải', en: 'left, right', note: q('Trong bài này, trái và phải tính theo phía của con khi nhìn vào hình.', 'In this lesson, left and right follow your view looking at the picture.') },
      { vi: 'trên, dưới', en: 'above, below', note: q('Luôn nói rõ ở trên hay ở dưới vật nào.', 'Always say what the object is above or below.') },
      { vi: 'trước, sau, ở giữa', en: 'in front, behind, between', note: q('Cả hàng đi cùng hướng thì đầu hàng đứng trước; ở giữa có vật ở hai bên.', 'In a line going one way, the leader is in front; between has a side on each end.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Vị trí trái phải trên dưới ở giữa Toán lớp 1', 'Position left right above below Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 vị trí trái phải trên dưới ở giữa') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vị trí trong không gian cho bé lớp 1 (tiếng Anh)', 'Position words left right above below between for kids'), url: searchUrl('position words left right above below between grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('Bin và An cùng nhìn một quả bóng.', 'Bin and An are looking at the same ball.'),
        figure: { svg: figHook, alt: q('Quả bóng đỏ nằm ở dưới mặt bàn gỗ và ở ngay trên mặt sàn nhà.', 'A red ball under a wooden table and sitting on the floor.') },
        prompt: q('Bin bảo bóng ở dưới. An bảo bóng ở trên. Ai đúng?', 'Bin says the ball is below. An says it is on top. Who is right?'),
        options: [
          { text: q('Chỉ Bin đúng', 'Only Bin'), svg: optOnlyBin, alt: q('Bạn Bin mặc áo xanh lá.', 'Bin wearing a green shirt.') },
          { text: q('Cả hai bạn đúng', 'Both are right'), svg: optBothKids, alt: q('Bạn An và bạn Bin đứng cạnh nhau.', 'An and Bin side by side.') }
        ],
        answer: 1,
        reveal: q('Cả hai đúng: bóng ở dưới mặt bàn và ở trên sàn nhà. Phải nói rõ so với vật nào.', 'Both are right: the ball is under the table and on top of the floor. Say compared to what.')
      },
      explore: {
        intro: q('Con tập đặt gấu bông vào đúng ô trên kệ 3 tầng nhé.', 'Practise placing Teddy in the right space on the 3-tier shelf.'),
        widget: 'm1-position/shelf',
        tasks: [
          { id: 'place-two', text: q('Đặt gấu bông vào đúng ô theo lời đọc 2 lần.', 'Place Teddy in the matching shelf space twice.'), auto: true },
          { id: 'predict-move', text: q('Mục Đoán trước: đoán rồi bấm Xem thử.', 'Predict tab: make a guess, then tap Show.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trên, dưới và trái, phải', 'Above, below, left and right'), items: [
            { text: q('Trên, dưới luôn nói so với một vật.', 'Above and below always compare to something.'), svg: chainAboveBelow, alt: q('Cái cốc ở trên mặt kệ và quả bóng ở dưới mặt kệ.', 'A cup above the shelf and a ball below the shelf.') },
            { text: q('Trái, phải nhìn theo phía của con.', 'Left and right follow your view.'), svg: chainLeftRight, alt: q('Quyển sách ở bên trái và cái cốc ở bên phải theo hướng nhìn của con.', 'A book on the left and a cup on the right from your view.') }
          ] },
          { type: 'check', question: {
            id: 'w-leftright', type: 'mcq',
            prompt: q('Nhìn vào hình, vật nào ở bên trái cái cốc?', 'Look at the picture. What is to the left of the cup?'),
            figure: { svg: figCheckLR, alt: q('Trên bàn có quyển sách, cái cốc và quả bóng xếp thành hàng ngang.', 'A book, a cup and a ball in a row on a table.') },
            options: [
              { text: q('Quyển sách', 'The book'), svg: optBook, alt: q('Quyển sách xanh.', 'A blue book.'), correct: true, feedback: q('Đúng rồi. Quyển sách ở phía tay trái của con, bên trái cái cốc.', 'Right. The book is on your left-hand side, to the left of the cup.') },
              { text: q('Quả bóng', 'The ball'), svg: optBall, alt: q('Quả bóng đỏ.', 'A red ball.'), feedback: q('Con giơ tay trái lên. Từ cái cốc, đi về phía tay đó thì gặp vật nào?', 'Raise your left hand. From the cup, what do you meet on that side?') }
            ],
            explain: q('Trái, phải trong tranh tính theo tay trái, tay phải của con.', 'Left and right in a picture follow your own left and right hands.')
          } },
          { type: 'callout', kind: 'myth', text: q('Vật ở giữa không cần to nhất. Một vật ở giữa khi có một vật ở mỗi bên của nó.', 'The middle thing need not be biggest. Something is between when one thing is on each side.') },
          { type: 'chain', title: q('Trước, sau và ở giữa', 'In front, behind and between'), items: [
            { text: q('Đi cùng một hướng: đầu hàng đứng trước.', 'In a line, the leader is in front.'), svg: chainFrontBack, alt: q('Hai bạn nhỏ cùng đi sang phải: bạn đi đầu đứng trước, bạn còn lại đứng sau.', 'Two children walking right: the leader is in front, the other is behind.') },
            { text: q('Ở giữa có một vật ở mỗi bên.', 'Between means one object on each side.'), svg: chainBetween, alt: q('Ba đồ vật xếp hàng ngang: cái cốc bên trái, chú vịt ở giữa, quả bóng bên phải.', 'Three toys in a row: cup on left, duck in the middle, ball on right.') }
          ] },
          { type: 'check', question: {
            id: 'w-between', type: 'mcq',
            prompt: q('Trong hàng đồ chơi, vật nào nằm ở giữa hai vật kia?', 'In this row of toys, which toy is in the middle?'),
            figure: { svg: figCheckBetween, alt: q('Hàng đồ chơi gồm quả bóng to bên trái, chú vịt nhỏ ở giữa và gấu bông to bên phải.', 'A row of toys: a big ball on the left, a small duck in the middle and a big teddy on the right.') },
            options: [
              { text: q('Quả bóng to', 'The big ball'), svg: optBigBall, alt: q('Quả bóng màu đỏ to.', 'A big red ball.'), feedback: q('Quả bóng to nằm ở đầu bên trái. Vật nào có một đồ chơi ở mỗi bên của nó?', 'The big ball is on the left end. Which toy has one toy on each side?') },
              { text: q('Chú vịt nhỏ', 'The duckling'), svg: optSmallDuck, alt: q('Chú vịt màu vàng nhỏ.', 'A small yellow duckling.'), correct: true, feedback: q('Đúng rồi. Dù chú vịt nhỏ hơn, vịt có bóng bên trái và gấu bên phải nên ở giữa.', 'Right. Even though the duck is smaller, it has a toy on each side so it is between.') }
            ],
            explain: q('Vật ở giữa là vật nằm giữa hai vật hai bên, không phụ thuộc to hay nhỏ.', 'The middle object sits with one object on each side, regardless of size.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: trên dưới, trái phải, trước sau theo chiều đi và ở giữa.', 'Four boxes: above and below, left and right, in front and behind, and in between.') },
        keyPoints: [
          { text: q('Nói rõ so với vật.', 'Say compared to what.'), svg: kpRef, alt: q('Cốc trên kệ, bóng dưới kệ.', 'Cup above shelf, ball below shelf.') },
          { text: q('Trái, phải theo phía con.', 'Left, right from your view.'), svg: kpLR, alt: q('Sách bên trái, cốc bên phải.', 'Book on left, cup on right.') },
          { text: q('Đi đầu là ở trước.', 'Leader stands in front.'), svg: kpFB, alt: q('Hai bạn cùng đi sang phải.', 'Two children walking right.') },
          { text: q('Ở giữa có hai bên.', 'Between has two sides.'), svg: kpMid, alt: q('Chú vịt nằm giữa bóng và cốc.', 'Duck between ball and cup.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Nhìn rõ trái, phải và thứ tự hàng giúp con đếm lần lượt không bỏ sót.', 'Knowing left, right and order helps you count in a row without skipping.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-above-below', type: 'mcq', kind: 'explain',
            prompt: q('Mèo ở trên ghế. Ghế ở đâu so với mèo?', 'The cat is on the chair. Where is the chair from the cat?'),
            figure: { svg: figP1, alt: q('Chú mèo cam ngồi ngay trên mặt chiếc ghế gỗ.', 'An orange cat sitting on top of a wooden chair.') },
            options: [
              { text: q('Ở dưới mèo', 'Below the cat'), svg: optDown, alt: q('Chú mèo và mũi tên chỉ xuống.', 'A cat and an arrow pointing down.'), correct: true, feedback: q('Đúng rồi. Mèo ở trên ghế thì ghế ở dưới mèo.', 'Right. If the cat is above the chair, the chair is below the cat.') },
              { text: q('Ở trên mèo', 'Above the cat'), svg: optUp, alt: q('Chú mèo và mũi tên chỉ lên.', 'A cat and an arrow pointing up.'), feedback: q('Con nhìn từ chỗ mèo ngồi: muốn thấy ghế thì nhìn lên hay nhìn xuống?', 'Look from where the cat sits: do you look up or down to see the chair?') }
            ],
            explain: q('Đổi vật để so thì đổi cả từ: mèo trên ghế, ghế dưới mèo.', 'Swap what you compare and the word swaps too: cat above chair, chair below cat.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Tàu chạy sang phải. Bin nói toa xanh đi trước. Đúng không?', 'The train goes right. Bin says the green carriage leads. Is that right?'),
            figure: { svg: figP2, alt: q('Đoàn tàu và mũi tên chỉ sang phải: toa xanh ở bên trái, đầu tàu đỏ ở bên phải.', 'A train with an arrow pointing right: green carriage on the left, red engine on the right.') },
            options: [
              { text: q('Đúng, toa đi trước', 'Yes, it leads'), svg: optTick, alt: q('Dấu tích.', 'A tick.'), feedback: q('Con đưa ngón tay theo mũi tên. Phần nào của tàu tới nơi trước?', 'Slide your finger along the arrow. Which part of the train gets there first?') },
              { text: q('Sai, toa đi sau', 'No, it follows'), svg: optCross, alt: q('Dấu gạch chéo.', 'A cross.'), correct: true, feedback: q('Đúng rồi. Tàu chạy sang phải nên đầu tàu đỏ đi trước, toa xanh đi sau.', 'Right. The train moves right, so the red engine leads and the carriage follows.') }
            ],
            explain: q('Trước hay sau là theo hướng đi, không theo thứ tự con nhìn từ trái sang.', 'Front and behind follow the direction of travel, not the order you look in.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Cả hàng quay lại, đi sang trái. Bạn nào đi trước?', 'The line turns round and walks left. Who leads now?'),
            figure: { svg: figP3, alt: q('Ba bạn đang đi sang phải: áo xanh dương, áo xanh lá, áo cam.', 'Three children walking right: blue shirt, green shirt, orange shirt.') },
            options: [
              { text: q('Bạn áo xanh dương', 'Blue shirt'), svg: optBlueKid, alt: q('Bạn mặc áo xanh dương.', 'The child in the blue shirt.'), correct: true, feedback: q('Đúng rồi. Đổi hướng đi thì bạn đứng sau cùng lúc nãy thành người đi trước.', 'Right. When the line turns round, the last child becomes the first.') },
              { text: q('Bạn áo cam', 'Orange shirt'), svg: optOrangeKid, alt: q('Bạn mặc áo cam.', 'The child in the orange shirt.'), feedback: q('Con xếp ba món đồ thành hàng, cho cả hàng đi ngược lại rồi xem ai đi trước.', 'Line up three toys, make the line go the other way and see which one leads.') }
            ],
            explain: q('Hướng đi đổi thì người đi trước cũng đổi.', 'When the direction changes, the leader changes too.') },
          { id: 'p-relative', type: 'mcq', kind: 'connect',
            prompt: q('Gấu ở đâu so với quả bóng và quyển sách?', 'Where is Teddy compared with the ball and the book?'),
            figure: { svg: figP4, alt: q('Kệ 3 tầng: bóng ở tầng trên, gấu bông ở tầng giữa, quyển sách ở tầng dưới.', 'A 3-tier shelf: ball on top, teddy in the middle, book on the bottom.') },
            options: [
              { text: q('Trên bóng, dưới sách', 'Above ball, below book'), svg: optTeddyBelow, alt: q('Kệ có sách ở trên, gấu ở giữa, bóng ở dưới.', 'A shelf with the book on top, Teddy in the middle and the ball below.'), feedback: q('Từ chỗ gấu, con nhìn lên thấy vật nào, nhìn xuống thấy vật nào?', 'From Teddy, what do you see when you look up, and what when you look down?') },
              { text: q('Dưới bóng, trên sách', 'Below ball, above book'), svg: optTeddyAbove, alt: q('Kệ có bóng ở trên, gấu ở giữa, sách ở dưới.', 'A shelf with the ball on top, Teddy in the middle and the book below.'), correct: true, feedback: q('Đúng rồi. Gấu ở tầng giữa nên ở dưới quả bóng, nhưng lại ở trên quyển sách.', 'Right. On the middle shelf, Teddy is below the ball yet above the book.') }
            ],
            explain: q('Một vật ở tầng giữa sẽ ở dưới vật tầng trên và ở trên vật tầng dưới.', 'An object on the middle shelf is below the top one and above the bottom one.') }
        ]
      },
      apply: {
        intro: q('Dùng trái, phải, trước, sau trong sinh hoạt hằng ngày nhé.', 'Use left, right, in front and behind in everyday life.'),
        questions: [
          { id: 'a-desk', type: 'mcq', kind: 'real-world',
            prompt: q('Con muốn đặt hộp bút bên phải vở. Hình nào đặt đúng?', 'Put the pencil case to the right of the notebook. Which picture is right?'),
            figure: { svg: figA1, alt: q('Quyển vở ở giữa mặt bàn, hộp bút chưa đặt xuống và dấu hỏi.', 'A notebook in the middle of a desk, a pencil case not yet put down and a question mark.') },
            options: [
              { text: q('Hình A', 'Picture A'), svg: optBoxRight, alt: q('Trên bàn, quyển vở bên trái và hộp bút cam ở bên phải.', 'On the desk, notebook on the left and orange pencil case on the right.'), correct: true, feedback: q('Đúng rồi. Nhìn vào bàn học, hộp bút cam nằm bên phải quyển vở.', 'Right. Looking at the desk, the orange pencil case is to the right of the book.') },
              { text: q('Hình B', 'Picture B'), svg: optBoxLeft, alt: q('Trên bàn, hộp bút cam ở bên trái và quyển vở ở bên phải.', 'On the desk, orange pencil case on the left and notebook on the right.'), feedback: q('Con giơ tay phải lên. Từ quyển vở, đi về phía tay đó có gặp hộp bút không?', 'Raise your right hand. From the notebook, do you meet the case on that side?') }
            ],
            explain: q('Nhìn vào mặt bàn theo phía của con, hộp bút nằm về tay phải của quyển vở.', 'From your view at the desk, the pencil case sits to the right of the notebook.') },
          { id: 'a-queue', type: 'mcq', kind: 'real-world',
            prompt: q('Hàng rửa tay đi sang phải. Ai đứng ngay trước Bin?', 'The hand-washing line moves right. Who is just in front of Bin?'),
            figure: { svg: figA2, alt: q('Ba bạn An, Bin, Na xếp hàng từ trái sang phải, hướng về vòi nước bên phải.', 'An, Bin and Na in a line from left to right, facing the tap on the right.') },
            options: [
              { text: q('Bạn An', 'An'), svg: optAn, alt: q('Bạn An mặc áo xanh dương.', 'An wearing a blue shirt.'), feedback: q('Con nhìn vòi nước. An hay Na sẽ được rửa tay trước Bin?', 'Look at the tap. Will An or Na wash hands before Bin?') },
              { text: q('Bạn Na', 'Na'), svg: optNa, alt: q('Bạn Na mặc áo cam.', 'Na wearing an orange shirt.'), correct: true, feedback: q('Đúng rồi. Cả hàng hướng về vòi nước, Na gần vòi hơn nên ở trước Bin.', 'Right. The line faces the tap and Na is nearer, so Na is in front of Bin.') }
            ],
            explain: q('Bạn ở phía vòi nước là ở trước, bạn ở phía cuối hàng là ở sau.', 'The child towards the tap is in front; the child towards the end is behind.') }
        ],
        mission: q('Tối nay con nhìn lên bàn học và nói to một vật ở bên trái, một vật ở bên phải quyển vở nhé.', 'Tonight, look at your desk and name one thing on the left and one on the right of your notebook.')
      },
      review: {
        cards: [
          { id: 'c-ref', front: q('Khi nói một vật ở trên hay ở dưới, cần nói rõ điều gì?', 'When saying above or below, what must you also name?'), back: q('Cần nói rõ ở trên hay ở dưới so với vật nào.', 'Always name what object it is above or below.'), figure: { svg: kpRef, alt: q('Nói rõ so với vật.', 'Say compared to what.') } },
          { id: 'c-lr', front: q('Khi nhìn vào bức tranh, trái và phải tính theo phía nào?', 'Looking at a picture, whose left and right do we use?'), back: q('Tính theo tay trái, tay phải của con khi nhìn vào tranh.', 'Use your own left and right as you look at the picture.'), figure: { svg: kpLR, alt: q('Trái, phải theo phía con.', 'Left and right from your view.') } },
          { id: 'c-fb', front: q('Trong một hàng đi cùng hướng, ai là người đứng trước?', 'In a line moving one way, who stands in front?'), back: q('Người đi ở đầu hàng theo hướng di chuyển là người đứng trước.', 'The person leading in the direction of movement is in front.'), figure: { svg: kpFB, alt: q('Đi đầu là ở trước.', 'Leader stands in front.') } },
          { id: 'c-mid', front: q('Khi nào một vật được gọi là nằm ở giữa?', 'When is an object said to be in the middle?'), back: q('Khi có một vật ở mỗi bên của nó, không cần to nhất.', 'When there is one object on each side, regardless of size.'), figure: { svg: kpMid, alt: q('Ở giữa có hai bên.', 'Between has two sides.') } },
          { id: 'c-shelf', front: q('Một vật ở tầng giữa thì ở đâu so với tầng trên và tầng dưới?', 'Where is a middle-shelf toy compared to top and bottom?'), back: q('Ở dưới tầng trên và ở trên tầng dưới.', 'Below the top shelf and above the bottom shelf.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
