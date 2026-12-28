/* [Gemini] m1-solids · Khối lập phương, khối hộp chữ nhật (grade 1, Toán 1).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Hình học và Đo lường lớp 1.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Mọi khối vẽ bằng hàm dùng chung KL.widgets['m1-solids/sort'].art.solid3D; mặt trước khối lập phương là hình vuông thật;
 * khối hộp chữ nhật dài hẳn (tỉ lệ >= 1,5), không có hai mặt vuông; hình ghép <= 8 khối và thấy đủ mọi khối.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-solids/sort'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', AMBER = '#d97706', GREEN = '#15803d', ORANGE = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 38, weight: 800, fill: fill || INK }); }

  /** Neutral option picture cards (160 x 120) */
  function badge(vi, en) {
    return pic('<rect x="14" y="20" width="132" height="80" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, 68, vi, en || vi, { size: 30, weight: 800, fill: INK }));
  }
  function markPic(isTick) {
    var icon = isTick
      ? '<path d="M58,64 l14,16 l30,-38" fill="none" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M58,40 L102,80 M102,40 L58,80" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>';
    return pic('<rect x="20" y="18" width="120" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + icon);
  }
  function numCard(n) {
    return pic('<rect x="20" y="18" width="120" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      num(80, 78, n, 48, INK));
  }
  var optCube = pic(A.solid3D(48, 38, 50, 50, 50, { pal: 'blue' }));
  var optCuboid = pic(A.solid3D(24, 46, 86, 40, 44, { pal: 'amber' }));
  var optSame = pic(A.solid3D(24, 40, 32, 24, 52, { pal: 'milk' }) + A.solid3D(84, 56, 52, 24, 32, { pal: 'milk' }));
  var optDiff = pic(A.solid3D(20, 46, 42, 42, 42, { pal: 'blue' }) + A.solid3D(104, 42, 32, 22, 50, { pal: 'amber' }));
  var optRect = pic('<rect x="34" y="38" width="92" height="46" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3.5"/>');
  var optSquare = pic('<rect x="48" y="28" width="64" height="64" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3.5"/>');

  /** Build a 1-depth visible stack of unit cubes: rows = array of counts from bottom (row 0) upward.
   * Drawn bottom-to-top, left-to-right so every cube's front face is 100% visible (no hidden cubes). */
  function cubeStack(x0, yBase, a, rows, pal) {
    var s = '';
    for (var r = 0; r < rows.length; r++) {
      for (var c = 0; c < rows[r]; c++) {
        var cx = x0 + c * a;
        var cy = yBase - (r + 1) * a;
        s += A.solid3D(cx, cy, a, a, a, { pal: pal || 'blue', cls: 'obj-cube' });
      }
    }
    return s;
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: standing milk carton on left, lying milk carton on right (neutral, no answer label)
  var figHook = card(
    A.milkBox(76, 58, 52, 38, 96) +
    A.milkBox(222, 102, 96, 38, 52) +
    T(110, 184, 'Đặt đứng', 'Standing', { size: 26, weight: 800, fill: INK }) +
    T(280, 184, 'Đặt nằm', 'Lying flat', { size: 26, weight: 800, fill: INK }), 226);

  // Why chain 1: flat vs solid; cube with square faces; die
  var chainSolid = card(
    '<rect x="52" y="64" width="76" height="76" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    T(90, 174, 'Phẳng dẹt', 'Flat', { size: 26, weight: 800, fill: GREY }) +
    A.solid3D(232, 64, 76, 76, 76, { pal: 'blue' }) +
    T(286, 174, 'Cầm được', '3D solid', { size: 26, weight: 800, fill: BLUE }), 212);

  var chainCube = card(
    A.solid3D(142, 48, 86, 86, 86, { pal: 'blue' }) +
    T(200, 176, 'Các mặt đều vuông', 'All square faces', { size: 26, weight: 800, fill: BLUE }), 212);

  var chainDie = card(
    A.die(144, 48, 84) +
    T(200, 176, 'Con xúc xắc', 'A die', { size: 26, weight: 800, fill: INK }), 212);

  // Check 1 (w-cube-vs-flat): Shape A (flat square) vs Shape B (3D cube)
  var figFlatVsCube = card(
    '<rect x="56" y="48" width="76" height="76" fill="#fde68a" stroke="#92400e" stroke-width="3.5"/>' +
    T(94, 166, 'Hình A', 'Shape A', { size: 26, weight: 800, fill: INK }) +
    A.solid3D(236, 48, 76, 76, 76, { pal: 'green' }) +
    T(290, 166, 'Hình B', 'Shape B', { size: 26, weight: 800, fill: INK }), 204);

  // Why chain 2: cuboid; tissue box; big & small cubes
  var chainCuboid = card(
    A.solid3D(112, 68, 134, 52, 62, { pal: 'amber' }) +
    T(200, 176, 'Mặt hình chữ nhật', 'Rectangle faces', { size: 26, weight: 800, fill: AMBER }), 212);

  var chainTissue = card(
    A.tissueBox(118, 76, 132, 54, 54) +
    T(200, 176, 'Hộp khăn giấy', 'A tissue box', { size: 26, weight: 800, fill: GREEN }), 212);

  // Check 2 (w-cuboid-pick): Brick (cuboid) vs Rubber ball
  var figBrickVsBall = card(
    A.solid3D(172, 48, 52, 40, 112, { pal: { top: '#f1f5f9', front: '#cbd5e1', side: '#94a3b8', stroke: '#475569' } }), 186);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="174" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + A.solid3D(62, 48, 56, 56, 56, { pal: 'blue' }) + T(104, 142, 'Lập phương', 'Cube', { size: 24, weight: 800, fill: INK });
    s += b(206, 14) + A.solid3D(234, 58, 92, 38, 46, { pal: 'amber' }) + T(296, 142, 'Hộp chữ nhật', 'Cuboid', { size: 24, weight: 800, fill: INK });
    s += b(14, 202) + A.milkBox(38, 224, 34, 24, 62) + A.milkBox(102, 252, 62, 24, 34) + T(104, 330, 'Xoay vẫn thế', 'Same turned', { size: 24, weight: 800, fill: INK });
    s += b(206, 202) + cubeStack(248, 294, 32, [2, 1], 'green') + T(296, 330, 'Đếm đủ khối', 'Count all', { size: 24, weight: 800, fill: INK });
    return card(s, 392);
  })();

  var kpSolid = card(A.solid3D(156, 34, 68, 68, 68, { pal: 'blue' }) + T(200, 144, 'Khối cầm được', 'You can hold it', { size: 26, weight: 800, fill: INK }), 182);
  var kpCube = card(A.die(156, 34, 68) + T(200, 144, 'Mặt đều hình vuông', 'All square faces', { size: 26, weight: 800, fill: BLUE }), 182);
  var kpCuboid = card(A.brick(124, 48, 114, 44, 52) + T(200, 144, 'Mặt hình chữ nhật', 'Rectangle faces', { size: 26, weight: 800, fill: AMBER }), 182);
  var kpRotate = card(A.milkBox(112, 28, 38, 26, 70) + A.milkBox(210, 60, 70, 26, 38) + T(200, 144, 'Xoay, tên không đổi', 'Same when turned', { size: 26, weight: 800, fill: GREEN }), 182);

  // Practice 1 (find-error): big cube vs small cube (Na thinks small one is not a cube)
  var figSizeErr = card(
    A.solid3D(72, 48, 84, 84, 84, { pal: 'blue' }) +
    A.solid3D(258, 90, 42, 42, 42, { pal: 'blue' }) +
    T(124, 174, 'Khối to', 'Big', { size: 26, weight: 800, fill: INK }) +
    T(288, 174, 'Khối nhỏ', 'Small', { size: 26, weight: 800, fill: INK }), 212);

  // Practice 2 (what-if): turning a cube onto another face — what shape is the top face?
  var figTurnCube = card(
    A.solid3D(64, 60, 74, 74, 74, { pal: 'green' }) +
    arrow(174, 94, 224, 94, GREY, 5) +
    A.solid3D(248, 60, 74, 74, 74, { pal: 'green' }) +
    T(200, 176, 'Lật sang mặt khác', 'Turn to another face', { size: 26, weight: 800, fill: INK }), 212);

  // Practice 3 (compute): 5 visible unit cubes (3 bottom, 2 top)
  var figCount5 = card(
    cubeStack(116, 176, 48, [3, 2], 'blue'), 206);

  // Practice 4 (connect): 7 visible unit cubes (4 bottom, 2 middle, 1 top)
  var figCount7 = card(
    cubeStack(98, 186, 44, [4, 2, 1], 'amber'), 210);

  // Apply 1 (real-world): gift cube (all 6 square faces)
  var figGift = card(
    A.giftCube(120, 52, 86) +
    num(296, 114, '?', 46, BLUE), 192);

  // Apply 2 (real-world): choosing a box to fit long pencils — blue cube vs gold long pencil box
  var figChooseBox = card(
    '<g class="obj-pencil"><rect x="134" y="26" width="98" height="16" fill="#f87171" stroke="#991b1b" stroke-width="2.4"/>' +
    '<polygon points="232,26 254,34 232,42" fill="#fde68a" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<rect x="124" y="26" width="10" height="16" rx="3" fill="#fbcfe8" stroke="#991b1b" stroke-width="2.4"/></g>' +
    A.solid3D(56, 104, 68, 68, 68, { pal: 'blue' }) +
    A.pencilBox(196, 118, 140, 46, 54), 196);

  var lesson = {
    id: 'm1-solids',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết khối lập phương, khối hộp chữ nhật và đếm khối.', 'Recognise cubes, cuboids and count small blocks.'),
    terms: [
      { vi: 'khối lập phương', en: 'cube', note: q('Khối có các mặt đều là hình vuông bằng nhau.', 'A solid whose faces are all equal squares.') },
      { vi: 'khối hộp chữ nhật', en: 'cuboid', note: q('Khối dài như viên gạch, hộp sữa, có mặt hình chữ nhật.', 'A longer solid, like a brick or a carton, with rectangular faces.') },
      { vi: 'mặt của khối', en: 'face', note: q('Phần phẳng bên ngoài của khối, áp tay vào được.', 'A flat part on the outside of a solid that you can put your hand on.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Khối lập phương, khối hộp chữ nhật Toán lớp 1', 'Cubes and cuboids Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 khối lập phương khối hộp chữ nhật') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khối lập phương và khối hộp chữ nhật (tiếng Anh)', 'Cubes and cuboids for kids'), url: searchUrl('cubes and cuboids 3d shapes grade 1 kids') }
    ],
    steps: {
      hook: {
        scenario: q('An đặt một hộp sữa đứng và một hộp sữa nằm.', 'An places one milk carton upright and one flat.'),
        figure: { svg: figHook, alt: q('Hộp sữa đặt đứng bên trái và hộp sữa đặt nằm bên phải.', 'A standing milk carton on the left and a lying one on the right.') },
        prompt: q('Hai hộp sữa này có cùng loại khối không?', 'Are these two milk cartons the same solid type?'),
        options: [
          { text: q('Khác loại khối', 'Different shapes'), svg: optDiff, alt: q('Hai khối khác loại đặt cạnh nhau.', 'Two different solid shapes side by side.') },
          { text: q('Cùng loại khối', 'Same shape type'), svg: optSame, alt: q('Hai khối hộp chữ nhật, một đứng một nằm.', 'Two cuboids, one upright and one lying flat.') }
        ],
        answer: 1,
        reveal: q('Cùng là khối hộp chữ nhật. Đặt đứng hay đặt nằm, khối vẫn là khối ấy.', 'Both are cuboids. Standing or lying flat, the solid stays the same.')
      },
      explore: {
        intro: q('Con phân loại khối, xoay thử rồi ghép hai khối nhé.', 'Sort the blocks, turn them, then join two cubes.'),
        widget: 'm1-solids/sort',
        tasks: [
          { id: 'sort-4', text: q('Phân loại đúng 4 đồ vật.', 'Sort 4 objects correctly.'), auto: true },
          { id: 'rotate', text: q('Xoay hộp sữa hoặc viên gạch để xem.', 'Turn the milk carton or the brick.'), auto: true },
          { id: 'predict-join', text: q('Mục Đoán trước: con đoán rồi bấm Ghép.', 'Predict tab: guess, then tap Join.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khối lập phương', 'Cubes'), items: [
            { text: q('Hình vuông thì phẳng, khối thì cầm được.', 'A square is flat; you can hold a solid.'), svg: chainSolid, alt: q('Hình vuông phẳng bên trái, khối lập phương nổi bên phải.', 'A flat square on the left, a 3D cube on the right.') },
            { text: q('Khối lập phương có các mặt vuông.', 'A cube has all square faces.'), svg: chainCube, alt: q('Khối lập phương xanh có các mặt đều là hình vuông.', 'A blue cube with all square faces.') },
            { text: q('Con xúc xắc là khối lập phương.', 'A die is a cube.'), svg: chainDie, alt: q('Con xúc xắc hình khối lập phương có các chấm tròn.', 'A cubic die with dots on its faces.') }
          ] },
          { type: 'check', question: {
            id: 'w-cube-vs-flat', type: 'mcq',
            prompt: q('Trong hai hình, hình nào là khối lập phương?', 'Which of these two is a cube?'),
            figure: { svg: figFlatVsCube, alt: q('Hình A là hình vuông phẳng, Hình B là khối lập phương xanh.', 'Shape A is a flat square, Shape B is a green cube.') },
            options: [
              { text: q('Hình A', 'Shape A'), svg: badge('A'), alt: q('Thẻ chữ A.', 'Card A.'), feedback: q('Hình A phẳng dẹt trên mặt giấy. Khối cầm được phải có nhiều mặt nhé.', 'Shape A is flat on paper. A solid has faces you can hold.') },
              { text: q('Hình B', 'Shape B'), svg: badge('B'), alt: q('Thẻ chữ B.', 'Card B.'), correct: true, feedback: q('Đúng rồi. Hình B là khối lập phương, có nhiều mặt vuông và cầm được.', 'Right. Shape B is a cube with square faces you can hold.') }
            ],
            explain: q('Hình vuông chỉ phẳng trên giấy, còn khối lập phương có nhiều mặt vuông.', 'A square is flat, while a cube is a solid with square faces.')
          } },
          { type: 'callout', kind: 'myth', text: q('Hình vuông phẳng dẹt trên giấy, còn khối lập phương có nhiều mặt, cầm được trên tay.', 'A square is flat on paper, while a cube has many faces you can hold.') },
          { type: 'chain', title: q('Khối hộp chữ nhật', 'Cuboids'), items: [
            { text: q('Khối hộp chữ nhật có mặt dài.', 'A cuboid has rectangular faces.'), svg: chainCuboid, alt: q('Khối hộp chữ nhật màu vàng có mặt hình chữ nhật dài.', 'An amber cuboid with long rectangular faces.') },
            { text: q('Hộp khăn giấy là khối hộp chữ nhật.', 'A tissue box is a cuboid.'), svg: chainTissue, alt: q('Hộp khăn giấy xanh có dạng khối hộp chữ nhật.', 'A green tissue box shaped like a cuboid.') }
          ] },
          { type: 'check', question: {
            id: 'w-cuboid-pick', type: 'mcq',
            prompt: q('Vật nào cùng loại khối với khối xám này?', 'Which object is the same kind of solid as this grey one?'),
            figure: { svg: figBrickVsBall, alt: q('Một khối xám cao, đặt đứng.', 'A tall grey solid, standing up.') },
            options: [
              { text: q('Viên gạch', 'The clay brick'), svg: pic(A.brick(22, 50, 88, 40, 42)), alt: q('Viên gạch nằm.', 'A brick lying down.'), correct: true, feedback: q('Đúng rồi. Viên gạch nằm, khối xám đứng, nhưng cùng là khối hộp chữ nhật.', 'Right. The brick lies and the grey solid stands, but both are cuboids.') },
              { text: q('Ru-bích', 'A Rubik cube'), svg: pic(A.rubik(44, 38, 54)), alt: q('Khối ru-bích nhiều màu.', 'A colourful Rubik cube.'), feedback: q('Con so mặt trước: khối xám dài hay vuông? Khối ru-bích thì sao?', 'Compare the fronts: is the grey one long or square? What about the Rubik cube?') }
            ],
            explain: q('Viên gạch và khối xám đều có mặt dài hình chữ nhật; khối ru-bích thì mặt nào cũng vuông.', 'The brick and the grey solid have long rectangular faces; a Rubik cube has only square ones.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: khối lập phương, khối hộp chữ nhật, xoay khối vẫn thế, đếm đủ khối.', 'Four boxes: cube, cuboid, same when turned, count all cubes.') },
        keyPoints: [
          { text: q('Khối thì cầm được.', 'You can hold a solid.'), svg: kpSolid, alt: q('Một khối lập phương màu xanh.', 'A blue cube.') },
          { text: q('Lập phương: mặt hình vuông.', 'Cubes have square faces.'), svg: kpCube, alt: q('Con xúc xắc khối lập phương.', 'A cubic die.') },
          { text: q('Hộp chữ nhật: mặt dài.', 'Cuboids have long faces.'), svg: kpCuboid, alt: q('Viên gạch khối hộp chữ nhật.', 'A rectangular brick.') },
          { text: q('Xoay khối, tên không đổi.', 'Turning keeps the shape.'), svg: kpRotate, alt: q('Hộp sữa đứng và nằm.', 'Upright and lying milk cartons.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Đếm từng khối một, mỗi khối một lần để không đếm sót.', 'Count each small cube once so you do not miss any.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-size-err', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói khối nhỏ không phải khối lập phương. Đúng không?', 'Na says the small block is not a cube. Right?'),
            figure: { svg: figSizeErr, alt: q('Một khối lập phương to và một khối lập phương nhỏ đặt cạnh nhau.', 'A big cube and a small cube placed side by side.') },
            options: [
              { text: q('Sai rồi', 'Not right'), svg: markPic(false), alt: q('Thẻ dấu gạch chéo xám.', 'Grey cross card.'), correct: true, feedback: q('Đúng rồi. Khối nhỏ cũng có các mặt đều vuông nên vẫn là khối lập phương.', 'Right. The small block has square faces too, so it is still a cube.') },
              { text: q('Đúng rồi', 'Yes, true'), svg: markPic(true), alt: q('Thẻ dấu tích xám.', 'Grey tick card.'), feedback: q('Con nhìn các mặt của khối nhỏ xem có phải hình vuông bằng nhau không nhé.', 'Look at the faces of the small block: are they all equal squares?') }
            ],
            explain: q('To hay nhỏ không đổi tên khối; mặt đều vuông thì là khối lập phương.', 'Size does not change the solid; all square faces means a cube.') },
          { id: 'p-turn-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Lật khối lập phương sang mặt khác. Mặt trên là hình gì?', 'Turn a cube onto another face. What shape is on top?'),
            figure: { svg: figTurnCube, alt: q('Khối lập phương xanh có mũi tên lật sang mặt khác.', 'A green cube with an arrow showing it being turned.') },
            options: [
              { text: q('Hình chữ nhật', 'A rectangle'), svg: optRect, alt: q('Hình chữ nhật.', 'A rectangle.'), feedback: q('Con xem lại các mặt của khối lập phương: có mặt nào dài hơn không?', 'Look at the faces of the cube again. Is any face longer?') },
              { text: q('Hình vuông', 'A square'), svg: optSquare, alt: q('Hình vuông phẳng.', 'A flat square.'), correct: true, feedback: q('Đúng rồi. Mọi mặt của khối lập phương đều là hình vuông.', 'Right. Every face of a cube is a square.') }
            ],
            explain: q('Mọi mặt của khối lập phương đều vuông, nên lật mặt nào lên cũng vuông.', 'Every face of a cube is square, whichever way you turn it.') },
          { id: 'p-count-cubes', type: 'mcq', kind: 'compute',
            prompt: q('Hình ghép này có mấy khối lập phương nhỏ?', 'How many small cubes are in this shape?'),
            figure: { svg: figCount5, alt: q('Hình ghép gồm ba khối lập phương ở tầng dưới và hai khối ở tầng trên.', 'A shape with three cubes on the bottom row and two on top.') },
            options: [
              { text: q('5 khối', '5 cubes'), svg: numCard(5), alt: q('Thẻ số 5.', 'Card 5.'), correct: true, feedback: q('Đúng rồi. Tầng dưới có 3 khối, tầng trên có 2 khối, cả thảy 5 khối.', 'Right. 3 cubes on the bottom and 2 on top make 5 cubes.') },
              { text: q('4 khối', '4 cubes'), svg: numCard(4), alt: q('Thẻ số 4.', 'Card 4.'), feedback: q('Con chạm đếm từng khối ở tầng dưới trước rồi đếm tiếp tầng trên nhé.', 'Touch and count every cube on the bottom row first, then the top.') }
            ],
            explain: q('Đếm đủ hai tầng: 3 khối dưới và 2 khối trên là 5 khối lập phương.', 'Count both rows: 3 on the bottom and 2 on top make 5 cubes.') },
          { id: 'p-connect-count', type: 'mcq', kind: 'connect',
            prompt: q('Đếm từng tầng. Hình này có mấy khối lập phương?', 'Count each row. How many cubes are in this shape?'),
            figure: { svg: figCount7, alt: q('Tháp khối gồm bốn khối tầng dưới, hai khối tầng giữa và một khối trên cùng.', 'A cube stack with four on the bottom, two in the middle, and one on top.') },
            options: [
              { text: q('6 khối', '6 cubes'), svg: numCard(6), alt: q('Thẻ số 6.', 'Card 6.'), feedback: q('Con đếm kĩ hàng dưới cùng xem có mấy khối, rồi đếm tiếp lên trên nhé.', 'Count the bottom row carefully first, then count up to the top.') },
              { text: q('7 khối', '7 cubes'), svg: numCard(7), alt: q('Thẻ số 7.', 'Card 7.'), correct: true, feedback: q('Đúng rồi. Tầng dưới 4 khối, tầng giữa 2 khối, trên cùng 1 khối: 7 khối.', 'Right. 4 on the bottom, 2 in the middle, and 1 on top make 7 cubes.') }
            ],
            explain: q('Đếm mỗi khối một lần từ dưới lên: 4, thêm 2, thêm 1 là 7 khối.', 'Counting each cube once from bottom to top gives 7 cubes.') }
        ]
      },
      apply: {
        intro: q('Tìm khối lập phương và khối hộp chữ nhật quanh nhà nhé.', 'Spot cubes and cuboids around your home.'),
        questions: [
          { id: 'a-gift-box', type: 'mcq', kind: 'real-world',
            prompt: q('Hộp quà có các mặt đều vuông. Nó là khối gì?', 'A gift box has all square faces. What solid is it?'),
            figure: { svg: figGift, alt: q('Hộp quà tím thắt nơ vàng có các mặt đều vuông kèm dấu hỏi.', 'A purple gift box with yellow ribbon and square faces next to a question mark.') },
            options: [
              { text: q('Khối lập phương', 'A cube'), svg: optCube, alt: q('Hình khối lập phương.', 'A cube.'), correct: true, feedback: q('Đúng rồi. Hộp quà có các mặt đều là hình vuông nên là khối lập phương.', 'Right. All faces are squares, so the gift box is a cube.') },
              { text: q('Khối hộp chữ nhật', 'A cuboid'), svg: optCuboid, alt: q('Hình khối hộp chữ nhật.', 'A cuboid.'), feedback: q('Con nhìn mặt trước hộp quà xem nó vuông vức hay dài hẳn ra nhé.', 'Look at the front of the gift box: is it square or stretched long?') }
            ],
            explain: q('Hộp quà có các mặt đều hình vuông bằng nhau nên là khối lập phương.', 'The gift box has equal square faces, so it is a cube.') },
          { id: 'a-pencil-box', type: 'mcq', kind: 'real-world',
            prompt: q('Bút chì này đặt nằm vừa vào hộp nào?', 'Which box can this pencil lie down in?'),
            figure: { svg: figChooseBox, alt: q('Một bút chì dài ở trên; hộp xanh khối lập phương và hộp vàng khối hộp chữ nhật ở dưới.', 'A long pencil above; a blue cube box and a gold cuboid box below.') },
            options: [
              { text: q('Hộp xanh', 'Blue box'), svg: pic('<rect x="30" y="24" width="100" height="72" rx="14" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/>'), alt: q('Thẻ màu xanh.', 'Blue card.'), feedback: q('Con so bút chì với cạnh hộp xanh: bút dài hơn hay ngắn hơn?', 'Compare the pencil with the side of the blue box. Which is longer?') },
              { text: q('Hộp vàng', 'Gold box'), svg: pic('<rect x="30" y="24" width="100" height="72" rx="14" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>'), alt: q('Thẻ màu vàng.', 'Gold card.'), correct: true, feedback: q('Đúng rồi. Hộp vàng là khối hộp chữ nhật dài nên đựng vừa bút chì.', 'Right. The gold box is a long cuboid that fits pencils.') }
            ],
            explain: q('Bút chì dài hơn hộp xanh. Hộp vàng là khối hộp chữ nhật, dài hơn bút nên đặt vừa.', 'The pencil is longer than the blue box. The gold box is a cuboid and longer than the pencil, so it fits.') }
        ],
        mission: q('Con tìm quanh nhà một vật dạng khối lập phương và một vật dạng khối hộp chữ nhật nhé.', 'Find one cube object and one cuboid object around your home.')
      },
      review: {
        cards: [
          { id: 'c-cube', front: q('Khối lập phương có mặt hình gì?', 'What shape are a cube\'s faces?'), back: q('Các mặt đều là hình vuông bằng nhau.', 'All faces are equal squares.'), figure: { svg: kpCube, alt: q('Con xúc xắc khối lập phương.', 'A cubic die.') } },
          { id: 'c-cuboid', front: q('Hộp khăn giấy là khối gì?', 'What solid is a tissue box?'), back: q('Khối hộp chữ nhật vì có mặt chữ nhật.', 'A cuboid because it has rectangular faces.'), figure: { svg: kpCuboid, alt: q('Viên gạch khối hộp chữ nhật.', 'A rectangular brick.') } },
          { id: 'c-rotate', front: q('Xoay hộp sữa đứng thành nằm, khối có đổi không?', 'Turn a milk carton flat: does its solid change?'), back: q('Không, vẫn là khối hộp chữ nhật.', 'No, it is still a cuboid.'), figure: { svg: kpRotate, alt: q('Hộp sữa đứng và nằm.', 'Upright and lying milk cartons.') } },
          { id: 'c-flat', front: q('Khối lập phương khác hình vuông ở đâu?', 'How is a cube different from a square?'), back: q('Hình vuông phẳng dẹt, còn khối lập phương cầm được.', 'A square is flat, while a cube can be held.') },
          { id: 'c-join', front: q('Ghép 2 khối lập phương bằng nhau được khối gì?', 'Join 2 equal cubes side by side: what solid?'), back: q('Được một khối hộp chữ nhật dài hơn.', 'A longer cuboid.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
