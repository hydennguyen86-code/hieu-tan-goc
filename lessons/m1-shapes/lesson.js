/* [Gemini] m1-shapes · Hình vuông, tròn, tam giác, chữ nhật (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT). Tên bài, số bài và thuật ngữ
 * chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Chính xác hình học: hình vuông 4 cạnh bằng nhau góc 90 độ kể cả khi xoay; hình chữ nhật dài >= 1.5 lần rộng;
 * không dùng chữ "góc vuông", "đỉnh", "song song"; không viết hay gợi ý "hình vuông không phải hình chữ nhật".
 * Quy ước đếm trong test: mỗi hình có class obj-square, obj-triangle, obj-rectangle, obj-circle.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var W = KL.widgets['m1-shapes/sort'], M = W.model, A = W.art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', RED = '#dc2626';

  function q(vi, en, say) {
    var o = { vi: vi, en: en };
    if (say) o.say = say;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function optCircle(fill, stroke) { return pic(A.circle(80, 60, 36, fill || '#dbeafe', stroke || '#2563eb', 'obj-circle')); }
  function optTri(fill, stroke) { return pic(A.poly(M.triPts(80, 66, 40), fill || '#dcfce7', stroke || '#15803d', 'obj-triangle')); }
  function optSquare(fill, stroke, deg) {
    var pts = M.rectPts(80, 60, 62, 62);
    if (deg) pts = M.rotate(pts, deg, 80, 60);
    return pic(A.poly(pts, fill || '#ffedd5', stroke || '#c2410c', 'obj-square'));
  }
  function optRect(fill, stroke) { return pic(A.poly(M.rectPts(80, 60, 96, 54), fill || '#f3e8ff', stroke || '#7e22ce', 'obj-rectangle')); }
  function numPic(n) {
    return pic('<rect x="20" y="18" width="120" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, 76, String(n), String(n), { size: 46, weight: 800, fill: INK }));
  }
  function markPic(isTick) {
    var icon = isTick
      ? '<path d="M56,64 l16,18 l34,-44" fill="none" stroke="' + GREY + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M56,38 L104,82 M104,38 L56,82" stroke="' + GREY + '" stroke-width="9" stroke-linecap="round"/>';
    return pic('<rect x="20" y="16" width="120" height="88" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + icon);
  }

  /* ---------- Figures (400 x H) ---------- */
  // Hook: square handkerchief rotated 45 degrees (exact equal sides and 90-degree corners)
  var hookSqPts = M.rotate(M.rectPts(200, 108, 100, 100), 45, 200, 108);
  var figHook = card(
    A.poly(hookSqPts, '#fef3c7', '#b45309', 'obj-square') +
    '<circle cx="200" cy="108" r="10" fill="#f59e0b" opacity="0.5"/>', 216);

  // Why chain 1: four flat shapes
  var chainCircle = card(
    A.circle(200, 86, 56, '#dbeafe', '#2563eb', 'obj-circle') +
    T(200, 174, 'Hình tròn', 'Circle', { size: 26, weight: 800, fill: INK }), 214);

  var chainTri = card(
    A.poly(M.triPts(200, 96, 62), '#dcfce7', '#15803d', 'obj-triangle') +
    T(200, 174, '3 cạnh thẳng', '3 straight sides', { size: 26, weight: 800, fill: INK }), 214);

  var chainSquare = card(
    A.poly(M.rectPts(200, 84, 102, 102), '#ffedd5', '#c2410c', 'obj-square') +
    T(200, 174, '4 cạnh bằng nhau', '4 equal sides', { size: 26, weight: 800, fill: INK }), 214);

  var chainRect = card(
    A.poly(M.rectPts(200, 84, 168, 92), '#f3e8ff', '#7e22ce', 'obj-rectangle') +
    T(200, 174, '2 dài, 2 ngắn', '2 long, 2 short', { size: 26, weight: 800, fill: INK }), 214);

  // Check 1 (w-sides): tilted triangle rotated 28 deg
  var figCheckTri = card(
    A.poly(M.rotate(M.triPts(200, 106, 72), 28, 200, 106), '#dbeafe', '#1d4ed8', 'obj-triangle'), 210);

  // Why chain 2: turning or resizing keeps the same shape
  var chainTurn = card(
    A.poly(M.triPts(100, 102, 50), '#dcfce7', '#15803d', 'obj-triangle') +
    arrow(168, 94, 224, 94, GREY, 5) +
    A.poly(M.rotate(M.triPts(296, 94, 50), 180, 296, 94), '#dcfce7', '#15803d', 'obj-triangle') +
    T(200, 178, 'Xoay vẫn giữ tên', 'Still a triangle', { size: 26, weight: 800, fill: INK }), 218);

  var chainSize = card(
    A.poly(M.rectPts(96, 96, 52, 52), '#bfdbfe', '#1d4ed8', 'obj-square') +
    arrow(146, 96, 206, 96, GREY, 5) +
    A.poly(M.rectPts(286, 96, 92, 92), '#fecaca', '#dc2626', 'obj-square') +
    T(200, 178, 'To, nhỏ vẫn vậy', 'Still a square', { size: 26, weight: 800, fill: INK }), 218);

  // Check 2 (w-rect): vertical rectangle 72 x 144 (ratio 2:1)
  var figCheckRect = card(
    A.poly(M.rectPts(200, 104, 72, 144), '#fef08a', '#a16207', 'obj-rectangle'), 208);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + A.circle(104, 72, 34, '#dbeafe', '#2563eb', 'obj-circle') + T(104, 142, 'Hình tròn', 'Circle', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.poly(M.triPts(296, 78, 38), '#dcfce7', '#15803d', 'obj-triangle') + T(296, 142, 'Tam giác', 'Triangle', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + A.poly(M.rectPts(104, 262, 62, 62), '#ffedd5', '#c2410c', 'obj-square') + T(104, 336, 'Hình vuông', 'Square', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + A.poly(M.rectPts(296, 262, 102, 56), '#f3e8ff', '#7e22ce', 'obj-rectangle') + T(296, 336, 'Chữ nhật', 'Rectangle', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpCircle = card(A.circle(200, 74, 46, '#dbeafe', '#2563eb', 'obj-circle') + T(200, 148, 'Không cạnh thẳng', 'No straight sides', { size: 26, weight: 800, fill: INK }), 186);
  var kpTri = card(A.poly(M.triPts(200, 82, 48), '#dcfce7', '#15803d', 'obj-triangle') + T(200, 148, '3 cạnh thẳng', '3 straight sides', { size: 26, weight: 800, fill: INK }), 186);
  var kpSquare = card(A.poly(M.rectPts(200, 72, 76, 76), '#ffedd5', '#c2410c', 'obj-square') + T(200, 148, '4 cạnh bằng nhau', '4 equal sides', { size: 26, weight: 800, fill: INK }), 186);
  var kpRect = card(A.poly(M.rectPts(200, 72, 132, 70), '#f3e8ff', '#7e22ce', 'obj-rectangle') + T(200, 148, '2 dài, 2 ngắn', '2 long, 2 short', { size: 26, weight: 800, fill: INK }), 186);

  // Practice 1 (find-error): watermelon slice with curved bottom edge (NOT a triangle)
  var figCurve = card(
    '<path d="M126,48 L54,144 Q126,182 198,144 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M54,144 Q126,182 198,144" fill="none" stroke="#15803d" stroke-width="9" stroke-linecap="round"/>' +
    '<circle cx="114" cy="112" r="4" fill="#1e293b"/><circle cx="138" cy="116" r="4" fill="#1e293b"/><circle cx="126" cy="134" r="4" fill="#1e293b"/>' +
    '<rect x="224" y="54" width="152" height="92" rx="16" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    T(300, 96, 'Tam giác?', 'Triangle?', { size: 26, weight: 800, fill: GREY }), 206);

  // Practice 2 (what-if): small blue circle -> big red circle
  var figResize = card(
    A.circle(86, 104, 28, '#bfdbfe', '#1d4ed8', 'obj-circle') +
    arrow(132, 104, 198, 104, GREY, 5) +
    A.circle(294, 104, 68, '#fecaca', '#dc2626', 'obj-circle'), 208);

  // Practice 3 (compute — composite house): 1 triangle roof, 1 rect wall (200x104), 2 separate square windows (36x36), 1 rect door (36x62), 1 round sun
  var figHouse = card(
    A.circle(344, 48, 22, '#fde047', '#ca8a04', 'obj-circle') +
    A.poly([[88, 92], [200, 24], [312, 92]], '#fca5a5', '#b91c1c', 'obj-triangle') +
    A.poly(M.rectPts(200, 144, 200, 104), '#fef3c7', '#b45309', 'obj-rectangle') +
    A.poly(M.rectPts(136, 134, 36, 36), '#bae6fd', '#0369a1', 'obj-square') +
    A.poly(M.rectPts(264, 134, 36, 36), '#bae6fd', '#0369a1', 'obj-square') +
    A.poly(M.rectPts(200, 165, 36, 62), '#d6a77a', '#78350f', 'obj-rectangle'), 214);

  // Practice 4 (connect): front-facing round wall clock (circle, no straight sides)
  var figClock = (function () {
    var dots = '';
    for (var i = 0; i < 12; i++) {
      var ang = (i * 30 - 90) * Math.PI / 180;
      dots += '<circle cx="' + (200 + 54 * Math.cos(ang)).toFixed(1) + '" cy="' + (106 + 54 * Math.sin(ang)).toFixed(1) + '" r="3.5" fill="#92400e"/>';
    }
    return card(
      A.circle(200, 106, 70, '#fef3c7', '#b45309', 'obj-circle') +
      dots +
      '<line x1="200" y1="106" x2="200" y2="68" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="200" y1="106" x2="234" y2="106" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="200" cy="106" r="6" fill="#b45309"/>', 212);
  })();

  // Apply 1 (real-world): front-facing classroom door (84 x 156 rectangle, ratio 1.85:1)
  var figDoor = card(
    A.poly(M.rectPts(200, 106, 84, 156), '#fed7aa', '#9a3412', 'obj-rectangle') +
    '<circle cx="228" cy="112" r="6" fill="#7c2d12"/>', 212);

  // Apply 2 (real-world): front-facing triangular road sign
  var figSign = card(
    A.poly(M.triPts(200, 120, 82), '#fef08a', '#dc2626', 'obj-triangle') +
    '<rect x="195" y="88" width="10" height="36" rx="4" fill="#1e293b"/>' +
    '<circle cx="200" cy="138" r="6" fill="#1e293b"/>', 210);

  var lesson = {
    id: 'm1-shapes',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết hình tròn, tam giác, vuông, chữ nhật dù xoay hay đổi cỡ.', 'Spot circles, triangles, squares and rectangles even when turned or resized.'),
    terms: [
      { vi: 'hình tròn', en: 'circle', note: q('Hình cong khép kín, không có cạnh thẳng.', 'A round shape with no straight sides.') },
      { vi: 'hình tam giác', en: 'triangle', note: q('Hình có đúng 3 cạnh thẳng.', 'A flat shape with 3 straight sides.') },
      { vi: 'hình vuông', en: 'square', note: q('Hình có 4 cạnh thẳng dài bằng nhau.', 'A flat shape with 4 equal straight sides.') },
      { vi: 'hình chữ nhật', en: 'rectangle', note: q('Hình có 4 cạnh thẳng: 2 cạnh dài, 2 cạnh ngắn.', 'A flat shape with 2 long and 2 short sides.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Hình vuông tròn tam giác chữ nhật lớp 1', 'Flat shapes Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 hình vuông hình tròn hình tam giác hình chữ nhật') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bốn hình phẳng cơ bản (tiếng Anh)', '2D shapes for kids grade 1'), url: searchUrl('2d shapes circle triangle square rectangle for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Na xoay nghiêng một khăn tay hình vuông.', 'Na turns a square handkerchief.'),
        figure: { svg: figHook, alt: q('Một chiếc khăn tay hình vuông được đặt xoay nghiêng.', 'A square handkerchief placed tilted sideways.') },
        prompt: q('Khăn tay có còn là hình vuông không?', 'Is the handkerchief still a square?'),
        options: [
          { text: q('Vẫn hình vuông', 'Still a square'), svg: optSquare('#fef3c7', '#b45309', 45), alt: q('Hình vuông xoay nghiêng.', 'Tilted square.') },
          { text: q('Không còn nữa', 'Not a square'), svg: optTri('#fef3c7', '#b45309'), alt: q('Hình tam giác.', 'Triangle.') }
        ],
        answer: 0,
        reveal: q('Vẫn là hình vuông. Xoay nghiêng không làm đổi 4 cạnh bằng nhau của khăn.', 'It is still a square. Turning never changes its 4 equal sides.')
      },
      explore: {
        intro: q('Con xếp các hình vào đúng hộp rồi thử xoay hình tam giác.', 'Sort the shapes into boxes, then test turning a triangle.'),
        widget: 'm1-shapes/sort',
        tasks: [
          { id: 'sort-all', text: q('Mục Xếp hình: xếp đúng cả 4 hình vào hộp.', 'Sort tab: put all 4 shapes in their boxes.'), auto: true },
          { id: 'predict-rotate', text: q('Mục Xoay hình: đoán trước rồi bấm Xoay.', 'Turn tab: guess first, then tap Turn.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn hình phẳng quen thuộc', 'Four familiar flat shapes'), items: [
            { text: q('Hình tròn không có cạnh thẳng.', 'A circle has no straight sides.'), svg: chainCircle, alt: q('Hình tròn màu xanh dương.', 'A blue circle.') },
            { text: q('Hình tam giác có 3 cạnh thẳng.', 'A triangle has 3 straight sides.'), svg: chainTri, alt: q('Hình tam giác màu xanh lá.', 'A green triangle.') },
            { text: q('Hình vuông có 4 cạnh bằng nhau.', 'A square has 4 equal sides.'), svg: chainSquare, alt: q('Hình vuông màu cam.', 'An orange square.') },
            { text: q('Chữ nhật: 2 cạnh dài, 2 cạnh ngắn.', 'Rectangle: 2 long, 2 short sides.'), svg: chainRect, alt: q('Hình chữ nhật màu tím.', 'A purple rectangle.') }
          ] },
          { type: 'check', question: {
            id: 'w-sides', type: 'mcq',
            prompt: q('Đếm cạnh thẳng. Đây là hình gì?', 'Count the straight sides. What shape?'),
            figure: { svg: figCheckTri, alt: q('Một hình màu xanh xoay nghiêng có 3 cạnh thẳng.', 'A tilted blue shape with 3 straight sides.') },
            options: [
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect(), alt: q('Hình chữ nhật.', 'A rectangle.'), feedback: q('Con chỉ tay đếm từng cạnh thẳng của hình xem có mấy cạnh nhé.', 'Point and count each straight side of the shape.') },
              { text: q('Hình tam giác', 'A triangle'), svg: optTri(), alt: q('Hình tam giác.', 'A triangle.'), correct: true, feedback: q('Đúng rồi. Hình có 3 cạnh thẳng nên là hình tam giác.', 'Right. It has 3 straight sides, so it is a triangle.') }
            ],
            explain: q('Hình có 3 cạnh thẳng là hình tam giác, dù đặt nghiêng.', 'A shape with 3 straight sides is a triangle, even when tilted.')
          } },
          { type: 'callout', kind: 'myth', text: q('Xoay hình, phóng to hay đổi màu không làm đổi tên hình. Đừng gọi tên theo màu sắc.', 'Turning, resizing or recolouring never changes a shape. Do not name shapes by colour.') },
          { type: 'chain', title: q('Xoay hay đổi cỡ vẫn giữ tên', 'Turning or resizing keeps the name'), items: [
            { text: q('Tam giác lộn ngược vẫn là tam giác.', 'An upside-down triangle stays a triangle.'), svg: chainTurn, alt: q('Tam giác đứng thẳng mũi tên sang tam giác lộn ngược.', 'Upright triangle with arrow to upside-down triangle.') },
            { text: q('Phóng to, đổi màu vẫn giữ tên hình.', 'Bigger and recoloured keeps the same name.'), svg: chainSize, alt: q('Hình vuông nhỏ xanh mũi tên sang hình vuông to đỏ.', 'Small blue square with arrow to big red square.') }
          ] },
          { type: 'check', question: {
            id: 'w-rect', type: 'mcq',
            prompt: q('Hình màu vàng này là hình gì?', 'What shape is this yellow one?'),
            figure: { svg: figCheckRect, alt: q('Hình màu vàng đặt đứng có 2 cạnh dài và 2 cạnh ngắn.', 'An upright yellow shape with 2 long and 2 short sides.') },
            options: [
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect(), alt: q('Hình chữ nhật.', 'A rectangle.'), correct: true, feedback: q('Đúng rồi. 2 cạnh dài và 2 cạnh ngắn là hình chữ nhật.', 'Right. Two long and two short sides make a rectangle.') },
              { text: q('Hình vuông', 'A square'), svg: optSquare(), alt: q('Hình vuông.', 'A square.'), feedback: q('Con so cạnh đứng với cạnh nằm xem có dài bằng nhau không.', 'Compare the upright side with the flat side. Are they equal?') }
            ],
            explain: q('Hình có 4 cạnh thẳng gồm 2 cạnh dài và 2 cạnh ngắn là hình chữ nhật.', 'A shape with 2 long and 2 short straight sides is a rectangle.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: hình tròn, hình tam giác, hình vuông và hình chữ nhật.', 'Four boxes: circle, triangle, square and rectangle.') },
        keyPoints: [
          { text: q('Hình tròn không cạnh thẳng.', 'Circles have no straight sides.'), svg: kpCircle, alt: q('Hình tròn không có cạnh thẳng.', 'Circle with no straight sides.') },
          { text: q('Tam giác có 3 cạnh.', 'Triangles have 3 straight sides.'), svg: kpTri, alt: q('Hình tam giác 3 cạnh thẳng.', 'Triangle with 3 straight sides.') },
          { text: q('Vuông: 4 cạnh bằng nhau.', 'Squares have 4 equal sides.'), svg: kpSquare, alt: q('Hình vuông 4 cạnh bằng nhau.', 'Square with 4 equal sides.') },
          { text: q('Chữ nhật có 4 cạnh.', 'Rectangles have 4 sides.'), svg: kpRect, alt: q('Hình chữ nhật 2 cạnh dài 2 cạnh ngắn.', 'Rectangle with 2 long and 2 short sides.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Đếm đủ số cạnh thẳng giúp con gọi đúng tên hình.', 'Counting straight sides carefully helps you name each shape.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-curve', type: 'mcq', kind: 'find-error',
            prompt: q('Bi gọi lát dưa là tam giác. Đúng không?', 'Bi calls this slice a triangle. Is Bi right?'),
            figure: { svg: figCurve, alt: q('Lát dưa có 2 cạnh thẳng và 1 viền cong bên dưới, cạnh ô chữ Tam giác?.', 'Watermelon slice with 2 straight edges and 1 curved rim beside a Triangle? box.') },
            options: [
              { text: q('Đúng, tam giác', 'Yes, a triangle'), svg: markPic(true), alt: q('Dấu tích xám.', 'Grey tick.'), feedback: q('Con nhìn viền xanh bên dưới lát dưa: nó thẳng hay cong?', 'Look at the green bottom rim: is it straight or curved?') },
              { text: q('Sai, có cạnh cong', 'No, one side bends'), svg: markPic(false), alt: q('Dấu chéo xám.', 'Grey cross.'), correct: true, feedback: q('Đúng rồi. Tam giác phải có 3 cạnh thẳng, còn lát dưa có viền cong.', 'Right. A triangle needs 3 straight sides, not a curved edge.') }
            ],
            explain: q('Hình tam giác phải có đủ 3 cạnh thẳng; có cạnh cong thì không phải tam giác.', 'A triangle needs 3 straight sides; a curved edge means it is not a triangle.') },
          { id: 'p-size', type: 'mcq', kind: 'what-if',
            prompt: q('Phóng to và tô đỏ hình tròn. Thành hình gì?', 'Make a circle bigger and red. What shape now?'),
            figure: { svg: figResize, alt: q('Hình tròn nhỏ màu xanh, mũi tên chỉ sang hình tròn to màu đỏ.', 'Small blue circle with an arrow to a big red circle.') },
            options: [
              { text: q('Vẫn hình tròn', 'Still a circle'), svg: optCircle('#fecaca', '#dc2626'), alt: q('Hình tròn đỏ.', 'Red circle.'), correct: true, feedback: q('Đúng rồi. To hơn hay đổi màu thì hình tròn vẫn là hình tròn.', 'Right. Bigger or red, a circle is still a circle.') },
              { text: q('Hình tam giác', 'A triangle'), svg: optTri('#fecaca', '#dc2626'), alt: q('Hình tam giác đỏ.', 'Red triangle.'), feedback: q('Con nhìn viền của hình đỏ xem nó tròn đều hay có 3 cạnh thẳng?', 'Look at the red shape: is it round all over or 3 straight sides?') }
            ],
            explain: q('Phóng to hay đổi màu không làm thay đổi hình dạng, nên vẫn là hình tròn.', 'Resizing or recolouring never changes the shape, so it stays a circle.') },
          { id: 'p-house', type: 'mcq', kind: 'compute',
            prompt: q('Bức tranh ngôi nhà có mấy hình vuông?', 'How many squares are in this house?'),
            figure: { svg: figHouse, alt: q('Ngôi nhà gồm mái tam giác, tường chữ nhật, hai cửa sổ vuông rời nhau, cửa ra vào chữ nhật và mặt trời tròn.', 'A house with a triangle roof, rectangular wall, two separate square windows, rectangular door and round sun.') },
            options: [
              { text: q('3 hình', '3 squares'), svg: numPic(3), alt: q('Số 3.', 'Number 3.'), feedback: q('Con nhìn kĩ cửa ra vào: nó cao hơn hay có 4 cạnh bằng nhau?', 'Look closely at the door: is it taller, or are all 4 sides equal?') },
              { text: q('2 hình', '2 squares'), svg: numPic(2), alt: q('Số 2.', 'Number 2.'), correct: true, feedback: q('Đúng rồi. Hai ô cửa sổ có 4 cạnh bằng nhau là 2 hình vuông.', 'Right. The two windows have 4 equal sides, making 2 squares.') }
            ],
            explain: q('Hai ô cửa sổ là hình vuông. Tường và cửa ra vào có cạnh dài, cạnh ngắn.', 'The house has 2 square windows; the wall and door have unequal sides.') },
          { id: 'p-clock', type: 'mcq', kind: 'connect',
            prompt: q('Mặt đồng hồ này là hình gì?', 'What shape is this clock face?'),
            figure: { svg: figClock, alt: q('Mặt đồng hồ treo tường nhìn thẳng từ trước, viền tròn đều.', 'A front-facing round wall clock with a circular rim.') },
            options: [
              { text: q('Hình tròn', 'A circle'), svg: optCircle('#fef3c7', '#b45309'), alt: q('Hình tròn.', 'A circle.'), correct: true, feedback: q('Đúng rồi. Mặt đồng hồ tròn đều, không có cạnh thẳng nên là hình tròn.', 'Right. The clock face is round with no straight sides: a circle.') },
              { text: q('Hình vuông', 'A square'), svg: optSquare('#fef3c7', '#b45309'), alt: q('Hình vuông.', 'A square.'), feedback: q('Con nhìn viền đồng hồ xem nó cong tròn hay có cạnh thẳng nhé.', 'Look at the clock rim: is it round or does it have straight sides?') }
            ],
            explain: q('Mặt đồng hồ cong tròn khép kín, không có cạnh thẳng nên có dạng hình tròn.', 'The clock face is round with no straight sides, so it is a circle.') }
        ]
      },
      apply: {
        intro: q('Tìm bốn hình quen thuộc ở đồ vật quanh con.', 'Spot the four shapes in everyday objects.'),
        questions: [
          { id: 'a-door', type: 'mcq', kind: 'real-world',
            prompt: q('Cánh cửa lớp học có dạng hình gì?', 'What shape is this classroom door?'),
            figure: { svg: figDoor, alt: q('Cánh cửa nhìn thẳng từ trước, cao hơn rộng rõ rệt.', 'A front-facing door, clearly taller than it is wide.') },
            options: [
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect('#fed7aa', '#9a3412'), alt: q('Hình chữ nhật.', 'A rectangle.'), correct: true, feedback: q('Đúng rồi. Cánh cửa có 2 cạnh dài và 2 cạnh ngắn nên là hình chữ nhật.', 'Right. The door has 2 long and 2 short sides: a rectangle.') },
              { text: q('Hình vuông', 'A square'), svg: optSquare('#fed7aa', '#9a3412'), alt: q('Hình vuông.', 'A square.'), feedback: q('Con so chiều cao và chiều rộng cánh cửa xem 4 cạnh có bằng nhau không.', 'Compare the height and width of the door: are all 4 sides equal?') }
            ],
            explain: q('Cánh cửa có 2 cạnh dài và 2 cạnh ngắn, nên có dạng hình chữ nhật.', 'The door has 2 long and 2 short sides, so it is a rectangle.') },
          { id: 'a-sign', type: 'mcq', kind: 'real-world',
            prompt: q('Biển báo này có dạng hình gì?', 'What shape is this road sign?'),
            figure: { svg: figSign, alt: q('Biển báo giao thông nhìn thẳng từ trước có 3 cạnh thẳng viền đỏ.', 'A front-facing red-bordered traffic sign with 3 straight sides.') },
            options: [
              { text: q('Hình vuông', 'A square'), svg: optSquare('#fef08a', '#dc2626'), alt: q('Hình vuông.', 'A square.'), feedback: q('Con chỉ tay đếm số cạnh thẳng của biển báo xem có mấy cạnh nhé.', 'Point and count how many straight sides the road sign has.') },
              { text: q('Hình tam giác', 'A triangle'), svg: optTri('#fef08a', '#dc2626'), alt: q('Hình tam giác.', 'A triangle.'), correct: true, feedback: q('Đúng rồi. Biển báo có 3 cạnh thẳng nên có dạng hình tam giác.', 'Right. The sign has 3 straight sides, so it is a triangle.') }
            ],
            explain: q('Biển báo có đúng 3 cạnh thẳng nên có dạng hình tam giác.', 'The road sign has 3 straight sides, so it is a triangle.') }
        ],
        mission: q('Con nhìn quanh phòng và gọi tên một đồ vật hình tròn, một đồ vật hình chữ nhật.', 'Look around your room and name one round object and one rectangular object.')
      },
      review: {
        cards: [
          { id: 'c-circle', front: q('Hình tròn có cạnh thẳng nào không?', 'Does a circle have any straight sides?'), back: q('Không có cạnh thẳng nào.', 'No straight sides at all.'), figure: { svg: kpCircle, alt: q('Hình tròn.', 'A circle.') } },
          { id: 'c-tri', front: q('Hình tam giác có mấy cạnh thẳng?', 'How many straight sides does a triangle have?'), back: q('Có đúng 3 cạnh thẳng.', 'Exactly 3 straight sides.'), figure: { svg: kpTri, alt: q('Hình tam giác.', 'A triangle.') } },
          { id: 'c-sq', front: q('Bốn cạnh của hình vuông thế nào?', 'What are the 4 sides of a square like?'), back: q('Cả 4 cạnh thẳng dài bằng nhau.', 'All 4 straight sides are equal.'), figure: { svg: kpSquare, alt: q('Hình vuông.', 'A square.') } },
          { id: 'c-rect', front: q('Bốn cạnh của hình chữ nhật dài thế nào?', 'What are the sides of a rectangle like?'), back: q('Có 2 cạnh dài và 2 cạnh ngắn.', 'Two long sides and two short sides.'), figure: { svg: kpRect, alt: q('Hình chữ nhật.', 'A rectangle.') } },
          { id: 'c-turn', front: q('Xoay nghiêng hay phóng to hình thì tên hình có đổi không?', 'Does turning or resizing a shape change its name?'), back: q('Không đổi.', 'No, it stays the same.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
