/* m9-radical-simplify - Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai (Toán 9 KNTT, Chương III, Bài 9).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 54-59) used only for scope, order and terminology.
 * v2: every situation and number set is self-made. a2 uses v = √(2·g·h) without friction, with g ≈ 10 m/s² (v ≈ √(20·h)).
 * a3 and the mission use the A-series ratio long : short = √2 (A4 210 × 297 mm, A5 148 × 210 mm).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', PURPLE = '#5b21b6', GREY = '#64748b';
  var R2 = Math.SQRT2, R3 = Math.sqrt(3);
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(r1(x), r1(y), vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function box(cls, x, y, w, h, fill, line) { return '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, line, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function dot(x, y, fill) { return '<circle class="pt" cx="' + r1(x) + '" cy="' + y + '" r="8" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>'; }
  function cells(cls, x, y, u, cols, rows, fill, line) { var s = ''; for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) s += box(cls, x + u * i, y + u * j, u, u, fill, line); return s; }

  /* Hook: the mats lie in two piles, 55 units for 1 m, so the length of a row cannot be measured. */
  function pile(cls, x, k, side, fill, line) { var s = ''; for (var i = k - 1; i >= 0; i--) s += box(cls, x + 12 * i, 142 - side - 12 * i, side, side, fill, line); return s; }
  var picHook = card(pile('matA', 60, 3, 55 * R2, '#dbeafe', '#1d4ed8') + same(60 + 27.5 * R2, 111, '2 m²', BLUE) + lab(110, 176, '3 tấm', '3 mats', BLUE) +
    pile('matB', 234, 2, 55 * R3, '#ffedd5', '#c2410c') + same(234 + 27.5 * R3, 102, '3 m²', AMBER) + lab(288, 176, '2 tấm', '2 mats', AMBER), 212);

  /* Out of the root 1-2, back in, and the minus sign. */
  var picOut = card(cells('c3', 40, 16, 72, 2, 2, '#dbeafe', '#1d4ed8') + same(76, 60, '3', BLUE) + same(148, 60, '3', BLUE) + same(76, 132, '3', BLUE) + same(148, 132, '3', BLUE) + same(112, 192, '2√3', BLUE) +
    same(292, 78, 'S = 4 · 3 = 12') + same(292, 124, '√12 = 2√3', GREEN, 'middle', 24), 212);
  var X0 = 150, U = 48;
  function nums(y, x0, u, from, to) { var s = path('M12,' + y + ' H388', INK, 2.5); for (var v = from; v <= to; v++) s += path('M' + (x0 + u * v) + ',' + (y - 6) + ' v12', INK, 2) + same(x0 + u * v, y + 34, v < 0 ? '−' + -v : String(v)); return s; }
  var xS = r1(X0 + U * 2 * Math.sqrt(5));
  var picAbs = card(nums(112, X0, U, -2, 3) + path('M246,102 Q' + r1((246 + xS) / 2) + ',50 ' + xS + ',102', '#1d4ed8', 3.5) + path('M54,102 Q' + r1((54 + xS) / 2) + ',-42 ' + xS + ',102', '#c2410c', 3.5) +
    dot(246, 112, '#1d4ed8') + dot(54, 112, '#c2410c') + dot(xS, 112, '#15803d') + same(xS, 146, '2√5', GREEN) + same(200, 196, '√(x² · 5) = |x|√5', GREEN, 'middle', 24), 214);
  var picIn = card(cells('matA', 20, 14, 60 * R2, 3, 1, '#dbeafe', '#1d4ed8') + same(20 + 30 * R2, 64, '√2', BLUE) + same(20 + 90 * R2, 64, '√2', BLUE) + same(20 + 150 * R2, 64, '√2', BLUE) + same(336, 64, '√18', BLUE, 'middle', 24) +
    cells('matB', 20, 112, 60 * R3, 2, 1, '#ffedd5', '#c2410c') + same(20 + 30 * R3, 172, '√3', AMBER) + same(20 + 90 * R3, 172, '√3', AMBER) + same(336, 172, '√12', AMBER, 'middle', 24), 230);
  var xN = 200 - 44 * 2 * R3, xP = 200 + 44 * 2 * R3;
  var picNeg = card(nums(92, 200, 44, -4, 4) + dot(xN, 92, '#15803d') + dot(xP, 92, '#b91c1c') + same(xN, 66, '−2√3', GREEN) + same(xP, 66, '√12', RED) + same(200, 176, '−2√3 = −√12', GREEN, 'middle', 24), 194);

  /* No root in the denominator. */
  var h2 = 84 * R2;
  var picHalf = card(box('whole', 66, 18, h2, h2, '#f1f5f9', '#64748b') + box('half', 66, 18, h2 / 2, h2, '#bbf7d0', '#15803d') + same(66 + h2 / 4, 86, '1', GREEN) + same(66 + h2 * 0.75, 86, '1', GREY) + same(54, 86, '√2', INK, 'end') + same(66 + h2 / 4, 170, '?', GREEN) +
    same(294, 60, '? = 1/√2') + same(294, 112, '? = √2/2', GREEN), 194);
  function two(y, vi, en, fill) { return '<g class="bi-svg"><text class="vi" x="200" y="' + y + '" text-anchor="middle" font-size="23" font-weight="700" fill="' + fill + '">' + vi + '</text><text class="en" x="200" y="' + (y + 26) + '" text-anchor="middle" font-size="19" font-weight="700" fill="' + fill + '">' + en + '</text></g>'; }
  var picEasy = card(box('hard', 14, 14, 372, 72, '#ffffff', '#b91c1c') + two(44, '1/√2 = 1 : 1,4142…', '1/√2 = 1 : 1.4142…', RED) + box('easy', 14, 100, 372, 72, '#ffffff', '#15803d') + two(130, '√2/2 = 1,4142… : 2', '√2/2 = 1.4142… : 2', GREEN), 186);
  var grid = '';
  for (var g = 0; g < 25; g++) grid += box(g % 5 < 3 ? 'on' : 'off', 24 + 30 * (g % 5), 16 + 30 * Math.floor(g / 5), 30, 30, g % 5 < 3 ? '#fdba74' : '#f1f5f9', '#64748b');
  var picGrid = card(grid + same(99, 198, '1') + same(286, 66, '3/5 = 15/25', AMBER) + same(286, 122, '√(3/5) = √15/5', GREEN), 214);
  var K = 70, a3 = K * R3;
  var picConj = card('<path class="ell" d="M138,14 h' + r1(a3 - K) + ' v' + K + ' h' + K + ' v' + r1(a3 - K) + ' h' + r1(-a3) + ' z" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>' + path('M' + r1(138 + a3 - K) + ',14 h' + K + ' v' + K, GREY, 2, true) + same(138 + a3 - K / 2, 56, '1', GREY) +
    same(126, 82, '√3', INK, 'end') + same(328, 82, 'S = 3 − 1', GREEN) + same(138 + K * (R3 + 1) / 2, 176, '√3 + 1', GREEN) + box('prod', 138, 188, K * (R3 + 1), K * (R3 - 1), '#bbf7d0', '#15803d') + same(126, 222, '√3 − 1', GREEN, 'end') +
    same(200, 276, '(√3 − 1)(√3 + 1) = 3 − 1 = 2', GREEN), 294);

  /* Like and unlike roots. */
  var picLike = card(cells('b12', 30, 66, 50, 2, 2, '#dbeafe', '#1d4ed8') + cells('b27', 146, 16, 50, 3, 3, '#ffedd5', '#c2410c') + same(80, 198, '2√3', BLUE) + same(221, 198, '3√3', AMBER) + same(80, 50, 'S = 12', BLUE) + same(347, 100, 'S = 27', AMBER, 'middle', 21) + same(200, 242, '2√3 + 3√3 = (2 + 3)√3', GREEN, 'middle', 24), 260);
  var picUnlike = card(path('M36,50 h' + r1(100 * R2), '#1d4ed8', 9) + path('M' + r1(36 + 100 * R2) + ',50 h' + r1(100 * R3), '#c2410c', 9) + path('M' + r1(36 + 100 * R2) + ',36 v28', INK, 3) + same(36 + 50 * R2, 34, '√2', BLUE) + same(36 + 100 * R2 + 50 * R3, 34, '√3', AMBER) +
    path('M36,112 h' + r1(100 * Math.sqrt(5)), '#b91c1c', 9) + same(36 + 50 * Math.sqrt(5), 98, '√5', RED) + same(200, 162, '√2 + √3 ≠ √5', RED, 'middle', 24), 180);

  /* Summary: four rules with their conditions. */
  function row(y, h, line, inner) { return '<rect x="12" y="' + y + '" width="376" height="' + h + '" rx="14" fill="#ffffff" stroke="' + line + '" stroke-width="2.5"/>' + inner; }
  var picSummary = card(row(12, 80, '#1d4ed8', same(200, 44, '√(A²B) = |A|√B', BLUE, 'middle', 24) + same(200, 78, 'B ≥ 0')) +
    row(104, 80, '#c2410c', same(200, 136, 'A√B = √(A²B),  A ≥ 0', AMBER) + same(200, 170, 'A√B = −√(A²B),  A < 0', AMBER)) +
    row(196, 80, '#15803d', same(200, 228, 'A/√B = A√B/B,  B > 0', GREEN) + same(200, 262, '√(A/B) = √(AB)/|B|', GREEN)) +
    row(288, 80, '#6d28d9', same(200, 320, 'C/(√A − B)', PURPLE) + same(200, 354, '= C(√A + B)/(A − B²)', PURPLE)), 380);
  var kpIn = card(same(200, 48, 'A ≥ 0:  A√B = √(A²B)', GREEN, 'middle', 24) + path('M30,74 H370', '#cbd5e1', 2) + same(200, 118, 'A < 0:  A√B = −√(A²B)', AMBER, 'middle', 24), 146);
  var kpConj = card(same(200, 46, '√A − B  ↔  √A + B', PURPLE, 'middle', 24) + path('M30,68 H370', '#cbd5e1', 2) + same(200, 108, '(√A − B)(√A + B) = A − B²', GREEN) + same(200, 146, 'A ≥ 0,  A ≠ B²'), 166);

  /* p5: a strip of 2 cm² with one side √11 − 3 cm, 40 units for 1 cm. */
  var s11 = Math.sqrt(11);
  var picStrip = card(box('strip', 128, 60, 40 * (s11 + 3), 40 * (s11 - 3), '#bbf7d0', '#15803d') + same(116, 74, '√11 − 3', INK, 'end') + same(254, 42, 'S = 2 cm²', GREEN) + same(254, 108, '? cm', PURPLE), 126);
  /* a1: frames 2.4 units for 1 cm, kept apart from the free piece of wall. */
  var picFrames = card(box('f18', 50, 12, 72 * R2, 72 * R2, '#dbeafe', '#1d4ed8') + lab(101, 144, '1 800 cm²', '1,800 cm²', BLUE) + box('f8', 252, 12 + 24 * R2, 48 * R2, 48 * R2, '#ffedd5', '#c2410c') + same(286, 144, '800 cm²', AMBER) +
    path('M116,184 v18 M284,184 v18 M116,193 H284', INK, 3) + lab(200, 230, 'Đoạn tường 70 cm', 'Free wall: 70 cm', INK), 266);
  /* a2: the slide now, and a new top whose height is not drawn. */
  var picSlide = card(path('M20,206 H380', GREY, 3) + '<path d="M90,206 V106 Q150,196 290,206 z" fill="#bae6fd" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' + path('M90,96 V24 M80,36 L90,22 L100,36', PURPLE, 3.5, false) + same(78, 164, '4 m', INK, 'end') + same(114, 52, '? m', PURPLE, 'start') + path('M300,192 h56 M344,182 l14,10 l-14,10', RED, 4) + same(328, 168, '√(20h)', RED), 222);
  /* a3: A5 sheet beside an envelope, 8 units for 1 cm. */
  var picSheet = card(box('sheet', 62, 44, 168, 168 / R2, '#ffffff', '#475569') + path('M82,74 H210 M82,94 H210 M82,114 H180', '#cbd5e1', 4) + same(146, 30, '21 cm') + same(244, 110, '? cm', PURPLE, 'start') +
    path('M314,60 h64 v88 h-64 z M314,60 l32,34 l32,-34', AMBER, 3), 182);

  function b(vi, en) { return { vi: vi, en: en === undefined ? vi : en }; }
  function ok(vi, en, fvi, fen) { return { text: b(vi, en), correct: true, feedback: b(fvi, fen) }; }
  function no(vi, en, fvi, fen) { return { text: b(vi, en), feedback: b(fvi, fen) }; }

  KL.registerLesson({
    id: 'm9-radical-simplify',
    version: 2,
    minutes: 34,
    summary: b('Không dùng máy tính, làm sao so sánh 3√2 với 2√3? Vì sao √12 + √27 gộp được mà √2 + √3 thì không? Và để dấu căn ở mẫu thì phiền ở chỗ nào?',
      'Without a calculator, how do you compare 3√2 and 2√3? Why can √12 + √27 be combined but not √2 + √3? And what is so annoying about a root in the denominator?'),

    terms: [
      { vi: 'đưa thừa số ra ngoài dấu căn', en: 'taking a factor out of the root', note: b('viết √(A²B) = |A|√B, với B ≥ 0', 'writing √(A²B) = |A|√B, for B ≥ 0') },
      { vi: 'đưa thừa số vào trong dấu căn', en: 'moving a factor inside the root', note: b('với B ≥ 0: A√B = √(A²B) nếu A ≥ 0, A√B = −√(A²B) nếu A < 0', 'for B ≥ 0: A√B = √(A²B) if A ≥ 0, A√B = −√(A²B) if A < 0') },
      { vi: 'khử mẫu của biểu thức lấy căn', en: 'clearing a denominator under the root', note: b('viết √(A/B) = √(AB)/|B|, với AB ≥ 0 và B ≠ 0', 'writing √(A/B) = √(AB)/|B|, for AB ≥ 0 and B ≠ 0') },
      { vi: 'trục căn thức ở mẫu', en: 'rationalizing the denominator', note: b('nhân cả tử và mẫu với cùng một số để mẫu không còn dấu căn', 'multiplying top and bottom by the same number so that no root is left in the denominator') },
      { vi: 'biểu thức liên hợp', en: 'conjugate', note: b('√A + B và √A − B là hai biểu thức liên hợp của nhau', '√A + B and √A − B are conjugates of each other') },
      { vi: 'căn đồng dạng', en: 'like roots', note: b('các căn có phần dưới dấu căn giống hệt nhau, như 2√3 và 5√3', 'roots with exactly the same number under the root, such as 2√3 and 5√3') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 9: Biến đổi và rút gọn căn thức (VietJack)", en: "Lesson 9: Simplifying radical expressions (VietJack)" },
        url: 'https://www.youtube.com/watch?v=gtPvuxw5q3w' },
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Phan Tiến", verified: '2026-12-17',
        title: { vi: "Bài 9: Biến đổi, rút gọn biểu thức căn (Thầy Tiến)", en: "Lesson 9: Simplifying square-root expressions (Mr. Tien)" },
        url: 'https://www.youtube.com/watch?v=ug_FQVdrPdM' },
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 9: Giải bài tập rút gọn căn thức (VietJack)", en: "Lesson 9: Radical simplification exercises (VietJack)" },
        url: 'https://www.youtube.com/watch?v=GhNdxRwsjYo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Rút gọn căn bậc hai bằng cách tách số chính phương (tiếng Anh)', en: 'Simplifying square roots by factoring perfect squares' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('simplifying square roots factoring perfect squares') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Trục căn thức ở mẫu bằng biểu thức liên hợp (tiếng Anh)', en: 'Rationalizing the denominator using conjugates' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('rationalizing the denominator with conjugates') }
    ],

    steps: {
      hook: {
        scenario: b('Phòng tập có 3 tấm thảm vuông, mỗi tấm 2 m², và 2 tấm thảm vuông, mỗi tấm 3 m². Hai bộ đều rộng 6 m². Con trải mỗi bộ thành một hàng thẳng, các tấm sát nhau.',
          'A gym has 3 square mats of 2 m² each and 2 square mats of 3 m² each. Each set covers 6 m². You lay each set out in one straight row, mat against mat.'),
        figure: { svg: picHook, alt: b('Hai chồng thảm vuông: chồng 3 tấm, mỗi tấm 2 m², và chồng 2 tấm, mỗi tấm 3 m².', 'Two piles of square mats: 3 mats of 2 m² each and 2 mats of 3 m² each.') },
        prompt: b('Con đoán hàng nào dài hơn?', 'Which row is longer? Take a guess.'),
        options: [{ text: b('Hàng 3 tấm 2 m²', 'The row of three 2 m² mats') }, { text: b('Hàng 2 tấm 3 m²', 'The row of two 3 m² mats') }, { text: b('Hai hàng dài bằng nhau', 'Both rows are equally long') }],
        answer: 0,
        reveal: b('Hàng 3 tấm dài hơn. Hai hàng dài 3√2 m và 2√3 m. Không cần máy tính, con đưa số đứng ngoài vào trong dấu căn: 3√2 = √18, còn 2√3 = √12. Cùng diện tích không có nghĩa là cùng chiều dài.',
          'The row of three is longer. The rows are 3√2 m and 2√3 m long. You need no calculator: move the outside number under the root. 3√2 = √18, while 2√3 = √12. The same area does not mean the same length.')
      },

      explore: {
        intro: b('Có bốn trò, trò nào con cũng đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì câu đó tạm khoá, con làm đúng một câu mới là nó mở lại.',
          'There are four games. In each one you guess first, then the picture shows the result. Only your first guess counts. A wrong guess locks that question until you get a new one right.'),
        widget: 'm9-radical-simplify/step-simplifier',
        tasks: [
          { id: 'out-step', auto: true, text: b('Trò Đưa ra ngoài: đoán đúng ngay lần đầu cách viết gọn nhất ở 4 câu khác nhau.', 'Take out: guess the shortest form right the first time in 4 different questions.') },
          { id: 'out-second', auto: true, text: b('Trò Đưa vào trong: đoán đúng ngay lần đầu ở 4 câu khác nhau. Con để ý câu nào nhảy sang trái.', 'Move in: guess right the first time in 4 different questions. Watch for the jumps to the left.') },
          { id: 'rat-simple', auto: true, text: b('Trò Tìm cạnh kia: đoán đúng ngay lần đầu cạnh hình chữ nhật ở 4 câu khác nhau.', 'Find the other side: guess the side of the rectangle right the first time in 4 different questions.') },
          { id: 'rat-conj', auto: true, text: b('Trò Chọn số nhân: đoán đúng ngay lần đầu ở 4 câu xem nhân với số nào thì mẫu hết căn.', 'Pick the multiplier: guess right the first time in 4 questions which number clears the root from the denominator.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: b('Con đã biết √(A · B) = √A · √B. Bài này dùng đúng quy tắc đó để viết lại một căn cho dễ so sánh, dễ cộng, dễ chia. Giá trị của nó không đổi.', 'You already know √(A · B) = √A · √B. This lesson uses that same rule to rewrite a root so that it is easier to compare, add or divide. Its value stays the same.') },
          { type: 'chain', title: b('Ra ngoài và vào trong dấu căn', 'Out of the root and back in'), items: [
            { svg: picOut, alt: b('Hình vuông diện tích 12 gồm 4 ô, mỗi ô có diện tích 3; cạnh dài 2√3.', 'A square with area 12 made of 4 cells with area 3 each; its side is 2√3.'),
              text: b('Hình vuông diện tích 12 gồm 4 ô, mỗi ô có cạnh √3. Cạnh lớn bằng hai cạnh nhỏ, nên √12 = 2√3.', 'A square of area 12 holds 4 cells, each with side √3. The big side is two small sides, so √12 = 2√3.') },
            { svg: picAbs, alt: b('Trục số: x = −2 và x = 2 đều cho cùng một điểm 2√5.', 'A number line: x = −2 and x = 2 both lead to the same point 2√5.'),
              text: b('Đưa chữ ra ngoài thì sao? x là 2 hay −2 đều ra 2√5. Vì thế **√(A²B) = |A|√B**, với B ≥ 0.', 'And a letter? Both 2 and −2 for x give 2√5. That is why **√(A²B) = |A|√B**, for B ≥ 0.') },
            { svg: picIn, alt: b('Hàng 3 hình vuông cạnh √2 dài √18; hàng 2 hình vuông cạnh √3 dài √12, ngắn hơn.', 'A row of 3 squares with side √2 is √18 long; a row of 2 squares with side √3 is √12 long, which is shorter.'),
              text: b('Đi ngược lại để so sánh. Số 3 vào trong thì phải bình phương, nên 3√2 = √(9 · 2) = √18.', 'Go backwards to compare. The 3 has to be squared as it goes in, so 3√2 = √(9 · 2) = √18.') },
            { svg: picNeg, alt: b('Trục số: −2√3 nằm bên trái số 0, còn √12 nằm bên phải.', 'A number line: −2√3 lies left of 0, while √12 lies right of it.'),
              text: b('Số âm thì chỉ đưa phần số vào, dấu trừ ở lại ngoài: −2√3 = −√12. Hai điểm này đối nhau qua 0.', 'With a negative number only the 2 goes in and the minus stays out: −2√3 = −√12. The points mirror each other at 0.') }
          ] },
          { type: 'check', question: { id: 'm9rs-c1', type: 'mcq',
            prompt: b('Không dùng máy tính, con xếp ba số −5, −3√3, −2√7 từ bé đến lớn.', 'Without a calculator, put −5, −3√3 and −2√7 in order from smallest to largest.'),
            options: [
              ok('−2√7 < −3√3 < −5', '−2√7 < −3√3 < −5', 'Ba số là −√28, −√27, −√25.', 'The numbers are −√28, −√27 and −√25.'),
              no('−5 < −3√3 < −2√7', '−5 < −3√3 < −2√7', 'Con mới nhìn các số đứng ngoài. Phần dưới dấu căn cũng làm số lớn lên.', 'You only looked at the numbers outside. The part under the root makes them bigger too.'),
              no('−5 < −2√7 < −3√3', '−5 < −2√7 < −3√3', 'Con đưa 2 và 3 vào mà quên bình phương.', 'You moved 2 and 3 inside but forgot to square them.'),
              no('−3√3 < −2√7 < −5', '−3√3 < −2√7 < −5', 'Gần đúng rồi. Con tính lại 2² · 7 và 3² · 3 xem số nào lớn hơn.', 'Close. Work out 2² · 7 and 3² · 3 again: which is larger?')
            ],
            explain: b('28 > 27 > 25 nên √28 > √27 > √25. Thêm dấu trừ thì thứ tự đảo lại.', '28 > 27 > 25, so √28 > √27 > √25. With a minus sign the order turns round.') } },
          { type: 'callout', kind: 'myth', text: b('**Ngộ nhận:** đưa được một số ra ngoài là xong. √48 = 2√12 thì đúng, nhưng √12 còn tách tiếp được. Con tìm số chính phương lớn nhất nhé.',
            '**Myth:** once one factor is out, you are done. √48 = 2√12 is true, but √12 still splits. Look for the largest perfect square.') },
          { type: 'chain', title: b('Làm mất dấu căn ở mẫu', 'Getting rid of the root below'), items: [
            { svg: picHalf, alt: b('Hình vuông cạnh √2, diện tích 2, chia đôi thành hai hình chữ nhật diện tích 1.', 'A square with side √2 and area 2, cut into two rectangles with area 1.'),
              text: b('Nửa hình vuông cạnh √2 có diện tích 1. Cạnh ngắn là 1/√2, mà cũng là nửa của √2.', 'Half of a square with side √2 has area 1. Its short side is 1/√2, but it is also half of √2.') },
            { svg: picEasy, alt: b('So sánh hai phép chia: 1 chia cho 1,4142… và 1,4142… chia cho 2.', 'Two divisions compared: 1 divided by 1.4142… and 1.4142… divided by 2.'),
              text: b('Chia cho 2 dễ hơn. Vì thế ta **trục căn thức ở mẫu**: A/√B = A√B/B, với B > 0.', 'Dividing by 2 is easier. So we **rationalize the denominator**: A/√B = A√B/B, for B > 0.') },
            { svg: picGrid, alt: b('Hình vuông cạnh 1 chia thành 25 ô nhỏ, tô 15 ô, tức là 3/5.', 'A square with side 1 cut into 25 small cells, 15 of them shaded, which is 3/5.'),
              text: b('Mẫu nằm dưới dấu căn thì đổi mẫu thành số chính phương: 3/5 = 15/25, nên √(3/5) = √15/5.', 'If the denominator is under the root, make it a perfect square: 3/5 = 15/25, so √(3/5) = √15/5.') },
            { svg: picConj, alt: b('Hình vuông diện tích 3 cắt bỏ góc diện tích 1, còn lại bằng hình chữ nhật cạnh √3 + 1 và √3 − 1.', 'A square of area 3 with a corner of area 1 cut off equals a rectangle with sides √3 + 1 and √3 − 1.'),
              text: b('Mẫu √3 − 1 thì nhân với **biểu thức liên hợp** √3 + 1, được 2. Vậy 1/(√3 − 1) = (√3 + 1)/2.', 'For √3 − 1, multiply by its **conjugate** √3 + 1. The product is 2, so 1/(√3 − 1) = (√3 + 1)/2.') }
          ] },
          { type: 'chain', title: b('Cộng, trừ các căn', 'Adding and subtracting roots'), items: [
            { svg: picLike, alt: b('Hai hình vuông diện tích 12 và 27 ghép từ những ô diện tích 3; đáy dài 2 ô và 3 ô.', 'Squares of area 12 and 27 built from cells of area 3; their bases are 2 cells and 3 cells long.'),
              text: b('Đưa thừa số ra ngoài trước: √12 = 2√3, √27 = 3√3. Hai cạnh cùng đo bằng đoạn √3 nên cộng được 5√3.', 'Take factors out first: √12 = 2√3, √27 = 3√3. Both sides are counted in lengths of √3, so they add to 5√3.') },
            { svg: picUnlike, alt: b('Đoạn √2 nối với đoạn √3 dài hơn hẳn đoạn √5.', 'A segment √2 joined to a segment √3 is clearly longer than a segment √5.'),
              text: b('√2 và √3 là hai đoạn khác cỡ, không gộp được. Nối lại cũng dài hơn hẳn √5.', '√2 and √3 are lengths of different sizes and do not combine. Joined, they are clearly longer than √5.') }
          ] },
          { type: 'check', question: { id: 'm9rs-c2', type: 'mcq',
            prompt: b('Tổng nào viết gọn được thành một số nhân với một dấu căn?', 'Which sum can be written as one number times one root?'),
            options: [
              ok('√8 + √50', '√8 + √50', 'Cả hai đều là bội của √2.', 'Both are multiples of √2.'),
              no('√8 + √12', '√8 + √12', 'Đưa ra ngoài thì cả hai có số 2 đứng trước. Nhưng phần dưới dấu căn có giống nhau không?', 'Both get a 2 in front. But is the part under the root the same?'),
              no('√5 + √10', '√5 + √10', '10 chia hết cho 5, nhưng 10 không có ước chính phương nào ngoài 1 để đưa ra ngoài.', '10 is a multiple of 5, but it has no perfect square factor besides 1 to take out.'),
              no('√20 + √50', '√20 + √50', 'Hai số đều tròn chục, nhưng đưa ra ngoài thì còn lại √5 và √2.', 'Both numbers end in 0, but after taking factors out you are left with √5 and √2.')
            ],
            explain: b('√8 viết thành 2√2, √50 viết thành 5√2, cộng lại được 7√2. Ba tổng kia đều còn hai loại căn khác nhau.', '√8 becomes 2√2 and √50 becomes 5√2, which add to 7√2. Each of the other sums keeps two different roots.') } },
          { type: 'callout', kind: 'myth', text: b('**Ngộ nhận:** √2 + √3 = √5. Đừng cộng hai số nằm dưới hai dấu căn. Con đưa thừa số ra ngoài rồi mới xem phần căn có giống nhau không.',
            '**Myth:** √2 + √3 = √5. Never add numbers that sit under two roots. Take factors out first, then check whether the roots are the same.') }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: b('Bốn khung công thức: đưa ra ngoài, đưa vào trong, hết căn ở mẫu và nhân với biểu thức liên hợp, kèm điều kiện.', 'Four boxes of formulas: taking out, moving in, clearing the denominator and using the conjugate, with conditions.'),
          caption: b('Trong khung cuối, A ≥ 0 và A ≠ B². Ở công thức √(A/B) thì AB ≥ 0 và B ≠ 0.', 'In the last box, A ≥ 0 and A ≠ B². For √(A/B) we need AB ≥ 0 and B ≠ 0.') },
        keyPoints: [
          { svg: picOut, alt: b('4 ô diện tích 3 ghép thành hình vuông cạnh 2√3.', '4 cells of area 3 make a square with side 2√3.'), text: b('√(A²B) = |A|√B khi B ≥ 0. Chọn số chính phương lớn nhất.', '√(A²B) = |A|√B when B ≥ 0. Pick the largest square.') },
          { svg: kpIn, alt: b('A ≥ 0 thì A√B = √(A²B); A < 0 thì A√B = −√(A²B).', 'For A ≥ 0, A√B = √(A²B); for A < 0, A√B = −√(A²B).'), text: b('Đưa vào trong thì bình phương, dấu trừ ở lại ngoài.', 'Moving in means squaring; a minus sign stays outside.') },
          { svg: picGrid, alt: b('3/5 hình vuông đơn vị là 15 trong 25 ô.', '3/5 of a unit square is 15 of 25 cells.'), text: b('Mẫu dưới dấu căn: đổi mẫu thành số chính phương.', 'Denominator under a root: make it a perfect square.') },
          { svg: kpConj, alt: b('(√A − B)(√A + B) = A − B², với A ≥ 0 và A ≠ B².', '(√A − B)(√A + B) = A − B², for A ≥ 0 and A ≠ B².'), text: b('Mẫu có hai số hạng: nhân tử và mẫu với liên hợp.', 'Two terms below: multiply top and bottom by the conjugate.') },
          { svg: picLike, alt: b('2 ô và 3 ô cùng cạnh √3 xếp thành 5 ô.', '2 cells and 3 cells with the same side √3 make 5 cells.'), text: b('Chỉ cộng, trừ được những căn đồng dạng.', 'Only like roots can be added or subtracted.') }
        ],
        links: [
          { lesson: 'm9-sqrt-mul-div', note: b('Đưa thừa số ra ngoài hay khử mẫu đều là tách căn của một tích, một thương. Con đã học hai quy tắc đó ở bài trước.', 'Taking a factor out and clearing a denominator both split the root of a product or quotient. You learned those two rules in the last lesson.') },
          { lesson: 'm9-square-roots', note: b('√(A²) = |A| cho con biết vì sao có dấu giá trị tuyệt đối khi đưa một chữ ra ngoài.', '√(A²) = |A| tells you why the absolute value appears when you take a letter out.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm9rs-p1', type: 'mcq', kind: 'find-error',
            prompt: b('Hà viết 2/(√7 − 3) = 2(√7 + 3)/(7 − 9) = 2(√7 + 3)/(−2) = √7 + 3. Hà sai ở đâu?', 'Ha writes 2/(√7 − 3) = 2(√7 + 3)/(7 − 9) = 2(√7 + 3)/(−2) = √7 + 3. What went wrong?'),
            options: [
              ok('Làm mất dấu trừ ở mẫu', 'Lost the minus sign below', '√7 nhỏ hơn 3 nên kết quả phải là số âm.', '√7 is less than 3, so the result has to be negative.'),
              no('Chọn nhầm số để nhân', 'Multiplied by the wrong number', 'Hà nhân với √7 + 3 và mẫu đã hết căn. Số nhân này dùng được.', 'Ha multiplied by √7 + 3 and the root below is gone. That number works.'),
              no('Tính sai (√7)² − 3²', 'Worked out (√7)² − 3² wrongly', '(√7)² là 7 và 3² là 9. Phép trừ này đúng.', '(√7)² is 7 and 3² is 9. This subtraction is right.'),
              no('Không sai ở đâu cả', 'Nothing went wrong', 'Con xét dấu thử: √7 − 3 là số âm hay dương? Kết quả của Hà thì sao?', 'Check the signs: is √7 − 3 negative or positive? What about Ha’s result?')
            ],
            explain: b('2 chia cho −2 được −1, nên kết quả là −(√7 + 3) = −√7 − 3.', '2 divided by −2 is −1, so the result is −(√7 + 3) = −√7 − 3.') },

          { id: 'm9rs-p2', type: 'numeric', kind: 'compute',
            prompt: b('Viết √180 thành a√b, trong đó a, b là số tự nhiên và b nhỏ nhất có thể. Tìm b.', 'Write √180 as a√b, where a and b are whole numbers and b is as small as possible. Find b.'),
            answer: 5, tolerance: 0,
            commonErrors: [
              { value: 45, feedback: b('Con đưa được 2 ra ngoài. Nhưng 45 còn chia hết cho một số chính phương nữa.', 'You took out a 2. But 45 still has a perfect square in it.') },
              { value: 20, feedback: b('Con đưa được 3 ra ngoài. Nhưng 20 còn chia hết cho một số chính phương nữa.', 'You took out a 3. But 20 still has a perfect square in it.') },
              { value: 6, feedback: b('Đó là a, số đứng ngoài dấu căn. Đề hỏi số nằm trong.', 'That is a, the number outside the root. The question asks for the one inside.') }
            ],
            wrongFeedback: b('Con tìm số chính phương lớn nhất mà 180 chia hết: thử 4, 9, 16, 25, 36.', 'Look for the largest perfect square that divides 180: try 4, 9, 16, 25, 36.'),
            explain: b('180 = 36 · 5 nên √180 = 6√5. Vậy b = 5.', '180 = 36 · 5, so √180 = 6√5. That makes b = 5.') },

          { id: 'm9rs-p3', type: 'mcq', kind: 'what-if',
            prompt: b('Nếu x < 0, đưa x vào trong dấu căn thì x√5 thành biểu thức nào?', 'If x < 0, what does x√5 become when x moves under the root?'),
            options: [
              ok('−√(5x²)', '−√(5x²)', 'x√5 là số âm nên phải có dấu trừ ở ngoài.', 'x√5 is negative, so a minus sign is needed outside.'),
              no('√(5x²)', '√(5x²)', 'Thử x = −1. Một bên là −√5, bên kia là √5.', 'Try x = −1. One side is −√5, the other is √5.'),
              no('√(−5x²)', '√(−5x²)', 'Thử x = −1 thì dưới dấu căn là −5. Lấy căn được không?', 'Try x = −1: there is −5 under the root. Does that root exist?'),
              no('−√(5x)', '−√(5x)', 'Thử x = −1 thì dưới dấu căn cũng là −5. Con còn quên một bước khi đưa x vào.', 'Try x = −1: again there is −5 under the root. You missed a step when moving x inside.')
            ],
            explain: b('Vì x < 0 nên x = −|x|. Khi đó x√5 = −|x|√5 = −√(5x²).', 'Since x < 0, x = −|x|. Then x√5 = −|x|√5 = −√(5x²).') },

          { id: 'm9rs-p4', type: 'numeric', kind: 'compute',
            prompt: b('Biết √245 − √45 = k√5. Tìm k.', 'Given √245 − √45 = k√5, find k.'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 40, feedback: b('Con đưa hẳn 49 và 9 ra ngoài. Ra khỏi dấu căn thì mỗi số phải lấy căn.', 'You moved 49 and 9 straight out. Each must be square-rooted as it leaves the root.') },
              { value: 10, feedback: b('Con đưa ra ngoài đúng rồi. Xem lại dấu giữa hai căn.', 'You took the factors out correctly. Check the sign between the two roots.') },
              { value: 7, feedback: b('Đó mới là số đứng trước √5 của √245. Còn √45 nữa.', 'That is only the number in front of √5 for √245. There is still √45.') }
            ],
            wrongFeedback: b('Con viết riêng từng số hạng về dạng một số nhân với √5, rồi mới trừ.', 'Write each term separately as a number times √5, then subtract.'),
            explain: b('√245 = √(49 · 5) = 7√5 và √45 = √(9 · 5) = 3√5. Trừ đi còn 4√5, vậy k = 4.', '√245 = √(49 · 5) = 7√5 and √45 = √(9 · 5) = 3√5. Subtracting leaves 4√5, so k = 4.') },

          { id: 'm9rs-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picStrip, alt: b('Dải giấy chữ nhật rất hẹp, diện tích 2 cm², một cạnh √11 − 3 cm, cạnh kia chưa biết.', 'A very thin paper strip with area 2 cm²; one side is √11 − 3 cm, the other is unknown.') },
            prompt: b('Ở lớp 8 con đã học (a − b)(a + b) = a² − b². Một dải giấy chữ nhật có diện tích 2 cm², chiều rộng √11 − 3 cm. Chiều dài là bao nhiêu?', 'In grade 8 you learned (a − b)(a + b) = a² − b². A paper strip has area 2 cm² and width √11 − 3 cm. How long is it?'),
            options: [
              ok('√11 + 3 cm', '√11 + 3 cm', 'Dài hơn 6 cm, khớp với dải giấy rất hẹp.', 'It is over 6 cm long, which fits such a thin strip.'),
              no('√11 − 3 cm', '√11 − 3 cm', 'Vậy là hình vuông, cạnh chỉ khoảng 0,3 cm. Diện tích không thể tới 2 cm².', 'That would be a square with sides of only about 0.3 cm. Its area cannot reach 2 cm².'),
              no('2√11 + 6 cm', '2√11 + 6 cm', 'Con nhân tử đúng rồi. Còn mẫu bằng bao nhiêu?', 'The top is multiplied correctly. What is the denominator?'),
              no('(√11 + 3)/10 cm', '(√11 + 3)/10 cm', 'Ở mẫu con đã cộng 11 với 9. Hằng đẳng thức cho hiệu hay tổng?', 'You added 11 and 9 in the denominator. Does the identity give a sum or a difference?')
            ],
            explain: b('2/(√11 − 3) = 2(√11 + 3)/(11 − 9) = √11 + 3 (cm), khoảng 6,3 cm.', '2/(√11 − 3) = 2(√11 + 3)/(11 − 9) = √11 + 3 (cm), about 6.3 cm.') },

          { id: 'm9rs-p6', type: 'mcq', kind: 'find-error',
            prompt: b('Tuấn viết √72 + √8 = 6√2 + 2√2 = 8√4 = 16. Tuấn sai ở bước nào?', 'Tuan writes √72 + √8 = 6√2 + 2√2 = 8√4 = 16. Which step is wrong?'),
            options: [
              ok('Gộp lại thành 8√4', 'Combining into 8√4', '6 đoạn √2 thêm 2 đoạn √2 thì vẫn là những đoạn √2.', '6 lengths of √2 plus 2 more are still lengths of √2.'),
              no('Viết √72 ra 6√2', 'Turning √72 into 6√2', '6² · 2 = 72 nên bước này đúng.', '6² · 2 = 72, so this step is fine.'),
              no('Viết √8 ra 2√2', 'Turning √8 into 2√2', '2² · 2 = 8 nên bước này đúng.', '2² · 2 = 8, so this step is fine.'),
              no('Tính 8√4 ra 16', 'Turning 8√4 into 16', '√4 là 2, mà 8 · 2 = 16. Bước này đúng, lỗi có từ trước đó.', '√4 is 2, and 8 · 2 = 16. This step is fine; the slip came earlier.')
            ],
            explain: b('Chỉ cộng số đứng ngoài: 6√2 + 2√2 = 8√2, khoảng 11,3 chứ không phải 16.', 'Only the outside numbers add: 6√2 + 2√2 = 8√2, about 11.3 and not 16.') }
        ]
      },

      apply: {
        intro: b('Viết gọn căn thì con tính sát hơn, và biết được vừa hay không vừa, đủ hay thiếu, trước khi làm thật.', 'Simplified roots let you work more exactly, so you know whether something fits before you do it.'),
        figure: { svg: picFrames, alt: b('Hai khung ảnh vuông rộng 1 800 cm² và 800 cm²; bên dưới là đoạn tường trống dài 70 cm.', 'Two square picture frames of 1,800 cm² and 800 cm²; below them a free piece of wall 70 cm long.') },
        questions: [
          { id: 'm9rs-a1', type: 'mcq', kind: 'real-world',
            prompt: b('Con muốn treo sát nhau hai khung ảnh vuông rộng 1 800 cm² và 800 cm² trên đoạn tường dài đúng 70 cm. Lấy √2 ≈ 1,41. Đoạn tường ấy có vừa không?', 'You want to hang two square frames of 1,800 cm² and 800 cm² side by side on a piece of wall exactly 70 cm long. Use √2 ≈ 1.41. Does it fit?'),
            options: [
              ok('Thiếu chưa tới 1 cm', 'Too short by under 1 cm', 'Nếu làm tròn từng cạnh từ đầu, con sẽ tưởng là vừa khít.', 'Had you rounded each side at the start, it would have looked like a perfect fit.'),
              no('Vừa khít, không thừa', 'Fits with nothing to spare', '42 + 28 đúng là 70, nhưng hai số đó đã làm tròn xuống. Con gộp căn rồi mới làm tròn xem.', '42 + 28 is 70, but both numbers were rounded down. Combine the roots first, then round.'),
              no('Còn thừa gần 20 cm', 'Nearly 20 cm to spare', 'Con lấy căn của 1 800 + 800. Đó là cạnh của một khung gộp diện tích, không phải hai khung đặt cạnh nhau.', 'You took the root of 1,800 + 800. That is one frame with the total area, not two frames side by side.'),
              no('Thiếu hơn 10 cm', 'Too short by over 10 cm', 'Con xem lại hai số đứng ngoài dấu căn: cộng chúng, đừng nhân.', 'Look at the two numbers outside the roots: add them, do not multiply.')
            ],
            explain: b('Hai cạnh là 30√2 và 20√2 (cm), cộng lại 50√2 ≈ 50 · 1,41 = 70,5 (cm). Tường chỉ dài 70 cm.', 'The sides are 30√2 and 20√2 (cm), which add to 50√2 ≈ 50 · 1.41 = 70.5 (cm). The wall is only 70 cm.') },

          { id: 'm9rs-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picSlide, alt: b('Máng trượt nước cao 4 m, mũi tên chỉ lên độ cao mới chưa biết; tốc độ ở chân máng là √(20h).', 'A water slide 4 m high, an arrow up to an unknown new height; the speed at the bottom is √(20h).') },
            prompt: b('Nếu bỏ qua ma sát, trượt từ độ cao h mét thì tới chân máng đạt khoảng √(20h) m/s. Máng cũ cao 4 m. Muốn tốc độ gấp 1,5 lần thì con vẽ máng mới cao bao nhiêu?', 'Ignoring friction, a slide h metres high gives a speed of about √(20h) m/s at the bottom. The old slide is 4 m high. How high do you draw a new one for 1.5 times the speed?'),
            options: [
              ok('9 m', '9 m', 'Số 1,5 vào trong dấu căn thì thành 2,25.', 'Under the root, 1.5 becomes 2.25.'),
              no('6 m', '6 m', 'Con nhân thẳng 1,5 với độ cao. Số 1,5 đang đứng ngoài dấu căn, vào trong thì nó thành gì?', 'You multiplied the height by 1.5. That 1.5 stands outside the root. What does it become inside?'),
              no('16 m', '16 m', 'Con đã bình phương 4 m. Số cần bình phương là số lần tăng tốc độ.', 'You squared the 4 m. The number to square is how many times the speed grows.'),
              no('5,5 m', '5.5 m', 'Con cộng thêm 1,5 m. Đề nói tốc độ gấp 1,5 lần, không phải máng cao thêm 1,5 m.', 'You added 1.5 m. The speed is 1.5 times as big; the slide does not grow by 1.5 m.')
            ],
            explain: b('1,5 · √(20 · 4) = √(1,5² · 20 · 4) = √(20 · 9). Vậy h = 9 m. Độ cao phải gấp 2,25 lần.', '1.5 · √(20 · 4) = √(1.5² · 20 · 4) = √(20 · 9). So h = 9 m. The height has to be 2.25 times as big.') },

          { id: 'm9rs-a3', type: 'mcq', kind: 'real-world',
            figure: { svg: picSheet, alt: b('Tờ giấy A5 dài 21 cm, chiều rộng chưa biết, và một phong bì.', 'An A5 sheet 21 cm long, its width unknown, and an envelope.') },
            prompt: b('Tờ A5 dài 21 cm, chiều dài gấp √2 lần chiều rộng. Lấy √2 ≈ 1,41. Con chọn phong bì hẹp nhất mà vẫn bỏ lọt tờ giấy để phẳng. Phong bì rộng bao nhiêu?', 'An A5 sheet is 21 cm long, which is √2 times its width. Use √2 ≈ 1.41. You want the narrowest envelope that still holds the sheet flat. How wide is it?'),
            options: [
              ok('15 cm', '15 cm', 'Tờ giấy rộng khoảng 14,8 cm.', 'The sheet is about 14.8 cm wide.'),
              no('14 cm', '14 cm', 'Con làm tròn √2 thành 1,5 phải không? Thử 14 · 1,41 xem đã tới 21 chưa.', 'Did you round √2 to 1.5? Check whether 14 · 1.41 reaches 21.'),
              no('11 cm', '11 cm', 'Con chia đôi 21 nhưng quên nhân tử với √2.', 'You halved 21 but forgot to multiply the top by √2.'),
              no('30 cm', '30 cm', 'Con đã nhân 21 với √2. Chiều rộng phải ngắn hơn chiều dài chứ.', 'You multiplied 21 by √2. The width has to be less than the length.')
            ],
            explain: b('Chiều rộng là 21/√2 = 21√2/2 ≈ 21 · 1,41 : 2 ≈ 14,8 (cm). Phong bì 15 cm là vừa.', 'The width is 21/√2 = 21√2/2 ≈ 21 · 1.41 : 2 ≈ 14.8 (cm). The 15 cm envelope fits.') }
        ],
        mission: b('Con đo chiều dài một tờ A4 rồi tính chiều rộng bằng cách nhân với √2 và chia đôi. Đo lại xem có đúng không. Sau đó gấp đôi tờ giấy và kiểm tra xem chiều dài mới còn gấp √2 lần chiều rộng mới không.',
          'Measure the length of an A4 sheet, then work out its width: multiply by √2 and halve. Measure to check. Then fold the sheet in half and see whether the new length is still √2 times the new width.')
      },

      review: {
        cards: [
          { id: 'm9rs-r1', front: { vi: 'Công thức đưa thừa số ra ngoài dấu căn là gì?', en: 'What is the rule for factoring out of a square root?' },
            back: { vi: '√(A²B) = |A|√B với B ≥ 0.', en: '√(A²B) = |A|√B for B ≥ 0.' } },
          { id: 'm9rs-r2', front: { vi: 'Khi đưa số âm A vào trong dấu căn A√B cần nhớ điều gì?', en: 'What must you watch when moving a negative A inside A√B?' },
            back: { vi: 'Giữ dấu trừ ở ngoài: A√B = −√(A²B) với A < 0, B ≥ 0.', en: 'Keep the minus outside: A√B = −√(A²B) for A < 0, B ≥ 0.' } },
          { id: 'm9rs-r3', front: { vi: 'Làm thế nào so sánh 3√2 và 2√3 không dùng máy tính?', en: 'How do you compare 3√2 and 2√3 without a calculator?' },
            back: { vi: 'Đưa vào trong căn: 3√2 = √18 > √12 = 2√3.', en: 'Move inside: 3√2 = √18 > √12 = 2√3.' } },
          { id: 'm9rs-r4', front: { vi: 'Khử mẫu biểu thức √(3/5) như thế nào?', en: 'How do you clear the denominator in √(3/5)?' },
            back: { vi: 'Nhân tử và mẫu trong căn với 5: √(15/25) = √15 / 5.', en: 'Multiply top and bottom inside by 5: √(15/25) = √15 / 5.' } },
          { id: 'm9rs-r5', front: { vi: 'Biểu thức liên hợp của √5 − 2 là gì?', en: 'What is the conjugate of √5 − 2?' },
            back: { vi: 'Là √5 + 2, vì (√5 − 2)(√5 + 2) = 5 − 4 = 1.', en: '√5 + 2, because (√5 − 2)(√5 + 2) = 5 − 4 = 1.' } },
          { id: 'm9rs-r6', front: { vi: 'Vì sao √12 + √27 rút gọn được còn √2 + √3 thì không?', en: 'Why does √12 + √27 simplify while √2 + √3 does not?' },
            back: { vi: '√12 + √27 = 2√3 + 3√3 = 5√3 (đồng dạng √3), còn √2 và √3 không đồng dạng.', en: '√12 + √27 = 2√3 + 3√3 = 5√3 (like radicals), whereas √2 and √3 are not like radicals.' } },
          { id: 'm9rs-r7', front: { vi: 'Lỗi hay gặp nhất khi trục căn ở mẫu là gì?', en: 'What is the most common mistake when rationalizing a denominator?' },
            back: { vi: 'Quên nhân tử số với cùng biểu thức vừa nhân vào mẫu.', en: 'Forgetting to multiply the numerator by the same factor used on the denominator.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
