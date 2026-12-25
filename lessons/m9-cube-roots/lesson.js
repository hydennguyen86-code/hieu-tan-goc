/* m9-cube-roots - Căn bậc ba và căn thức bậc ba (Toán 9 KNTT, Chương III, Bài 10).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 60-62) used only for scope, order and terminology.
 * Nâng cấp v2: đoán trước rồi mới xem; sửa điều kiện xác định của căn thức bậc ba (∛A tính được khi A tính được, ví dụ ∛(1/(x − 2)) không tính được tại x = 2).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', VIOLET = '#6d28d9', GREY = '#475569';
  var C30 = Math.sqrt(3) / 2;

  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(r1(x), r1(y), vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function dot(x, y, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="8" fill="' + color + '"/>'; }

  /** Isometric cube round its middle corner (cx, cy); every edge is `s` long. */
  function cubeOf(cx, cy, s, cls) {
    var a = s * C30, b = s / 2;
    function face(p, fill) {
      return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (q) { return r1(cx + q[0]) + ',' + r1(cy + q[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + VIOLET +
        '" stroke-width="' + (s < 20 ? 1.5 : 2.4) + '" stroke-linejoin="round"/>';
    }
    return face([[0, -s], [a, -b], [0, 0], [-a, -b]], '#ede9fe') + face([[-a, -b], [0, 0], [0, s], [-a, b]], '#c4b5fd') + face([[0, 0], [a, -b], [a, b], [0, s]], '#a78bfa');
  }

  /* Hook: a heap of small cubes and a big cube of unknown size (not to scale on purpose: its size is the question). */
  var heap = [[52, 132], [86, 138], [120, 130], [152, 138], [68, 108], [104, 106], [138, 110], [86, 82], [122, 84], [104, 58]];
  var picHook = card(heap.map(function (p) { return cubeOf(p[0], p[1], 13, 'small'); }).join('') + arrow(186, 100, 232, 100, GREY) + line('M312,40 L364,70 V130 L312,160 L260,130 V70 Z M260,70 L312,100 L364,70 M312,100 V160', GREY, 2.4, ' stroke-dasharray="7 5"') +
    lab(102, 186, '1 000 khối', '1 000 cubes') + same(312, 198, '? cm', RED), 224);

  /* Definition: volume a, edge x. */
  var picDef = card(cubeOf(112, 104, 70) + same(82, 130, 'a', BLUE, 26) + same(158, 184, 'x', GREEN, 26) + same(290, 60, 'x³ = a', BLUE, 26) + arrow(290, 78, 290, 122, GREY) + same(290, 160, 'x = ∛a', GREEN, 26), 206);

  /* Three equal negative factors, two steps. */
  var picNeg = card([66, 200, 334].map(function (x) { return box(x - 46, 16, 92, 46, VIOLET) + same(x, 47, '(−2)', GREEN); }).join('') + '<circle cx="133" cy="40" r="4" fill="' + INK + '"/><circle cx="267" cy="40" r="4" fill="' + INK + '"/>' +
    line('M66,64 V78 H200 V64') + same(133, 106, '+4', RED) + line('M133,114 V126 H334 V64') + same(200, 156, '−8', BLUE) + same(200, 200, '∛(−8) = −2', GREEN, 26), 218);

  /* x on the upper line (72 units for 1), x³ on the lower line (18 units for 1). */
  var picOne = (function () {
    var s = line('M44,54 H354 M44,160 H354', INK, 3) + same(376, 62, 'x') + same(376, 168, 'x³');
    [-2, -1, 0, 1, 2].forEach(function (v) {
      var a = 200 + 72 * v, b = 200 + 18 * v * v * v;
      s += line('M' + a + ',46 V62 M' + b + ',152 V168', INK, 2.5) + '<g class="map">' + arrow(a, 66, b, 146, v < 0 ? RED : v ? GREEN : GREY, 3) + '</g>' + same(a, 36, String(v).replace('-', '−'));
      if (v % 2 === 0) s += same(b, 196, String(v * v * v).replace('-', '−'));
    });
    return card(s, 212);
  })();

  /* There and back: cube then cube root; square then square root. */
  function trip(y, a, b, c, up, down, color) {
    return box(16, y, 72, 46, GREY) + same(52, y + 31, a) + box(164, y, 72, 46, GREY) + same(200, y + 31, b) + box(312, y, 72, 46, color) + same(348, y + 31, c, color) +
      arrow(94, y + 34, 156, y + 34, GREY, 4) + arrow(242, y + 34, 304, y + 34, GREY, 4) + same(125, y + 17, up, BLUE) + same(273, y + 17, down, BLUE);
  }
  var picBack = card(trip(20, '−2', '−8', '−2', 'x³', '∛', GREEN) + trip(100, '−2', '+4', '2', 'x²', '√', RED), 166);

  /* Substitute first, then take the root. */
  var picExpr = card(same(200, 42, '∛(3x + 7)', VIOLET, 26) + arrow(200, 54, 200, 86, GREY, 4) + same(222, 79, 'x = −5', INK, 23, 'start') + same(200, 116, '3 · (−5) + 7 = −8', BLUE) +
    arrow(200, 128, 200, 160, GREY, 4) + same(200, 192, '∛(−8) = −2', GREEN, 26), 210);

  /* Where each expression can be worked out: the whole line, or the line without one point (40 units for 1). */
  var picCond = card(same(200, 40, '∛(x + 6)', GREEN) + line('M30,62 H370', GREEN, 7, ' class="all"') + line('M200,54 V70', INK) + same(200, 94, '0') +
    same(200, 138, '∛(1/(x − 2))', RED) + line('M30,162 H269 M291,162 H370', RED, 7, ' class="cut"') + '<circle class="gap" cx="280" cy="162" r="10" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + line('M200,154 V170', INK) + same(200, 194, '0') + same(280, 194, '2', RED), 210);

  /* ∛2 between 1 and 2, 280 units for 1. */
  var picEst = card(line('M36,98 H364 M60,88 V108 M340,88 V108', INK, 3) + dot(60 + 280 * (Math.cbrt(2) - 1), 98, VIOLET, 'pt') + lab(132.8, 46, '∛2 ≈ 1,26', '∛2 ≈ 1.26', VIOLET) +
    same(60, 134, '1') + same(340, 134, '2') + same(62, 170, '1³ → 1', BLUE) + same(338, 170, '2³ → 8', BLUE), 186);

  /* p5: the gap between −3 and −2. */
  var picGap = (function () {
    var s = line('M24,78 H376', INK, 3) + line('M120,78 H200', '#c2410c', 9, ' class="gap"') + same(160, 54, '?', '#c2410c', 26);
    [-4, -3, -2, -1, 0].forEach(function (v) { var x = 360 + 80 * v; s += line('M' + x + ',66 V90', INK, 3) + same(x, 118, v ? '−' + -v : '0'); });
    return card(s, 134);
  })();

  /* a1: a cubic tank with water up to exactly half of its height. */
  var picTank = (function () {
    var cx = 130, cy = 108, s = 80, a = s * C30, b = s / 2;
    function P(p) { return p.map(function (q) { return r1(cx + q[0]) + ',' + r1(cy + q[1]); }).join(' '); }
    function pg(p, fill, cls) { return '<polygon class="' + cls + '" points="' + P(p) + '" fill="' + fill + '" stroke="#0369a1" stroke-width="2.4" stroke-linejoin="round"/>'; }
    return card(pg([[0, -s], [a, -b], [0, 0], [-a, -b]], 'none', 'rim') + pg([[-a, -b], [0, 0], [0, s], [-a, b]], '#f0f9ff', 'wall') + pg([[0, 0], [a, -b], [a, b], [0, s]], '#e0f2fe', 'wall') +
      pg([[-a, 0], [0, b], [0, s], [-a, b]], '#7dd3fc', 'water') + pg([[0, b], [a, 0], [a, b], [0, s]], '#38bdf8', 'water') +
      lab(302, 122, '32 lít', '32 litres', BLUE) + arrow(250, 124, 210, 136, GREY, 4) + lab(66, 204, 'cạnh ?', 'edge ?', RED), 240);
  })();

  /* Summary: two opposite journeys, then three rules. */
  function rule(k, f, vi, en, color) { var y = 236 + 72 * k; return box(14, y, 372, 64, color) + same(98, y + 40, f, color) + lab(286, y + 29, vi, en, INK, 22); }
  var picMap = card(box(100, 14, 200, 48, GREEN) + same(200, 46, 'x', GREEN, 26) + box(100, 136, 200, 48, BLUE) + same(200, 168, 'a', BLUE, 26) +
    arrow(172, 68, 172, 128, GREY, 4) + arrow(228, 130, 228, 70, GREY, 4) + lab(156, 92, 'lập phương', 'cube it', BLUE, 22, 'end') + lab(244, 92, 'căn bậc ba', 'cube root', GREEN, 22, 'start') + same(200, 216, 'x³ = a ⇔ x = ∛a') +
    rule(0, '∛(−8) = −2', 'số âm cũng có', 'negatives too', RED) + rule(1, '∛(a³) = a', 'giữ dấu của a', 'keeps the sign', GREEN) + rule(2, '∛A', 'A tính được', 'A is defined', VIOLET), 458);

  KL.registerLesson({
    id: 'm9-cube-roots',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Vì sao số âm không có căn bậc hai nhưng lại có căn bậc ba? Biết thể tích một khối lập phương, con tìm cạnh bằng cách nào?',
      en: 'Why do negative numbers have a cube root but no square root? If you know the volume of a cube, how do you find its edge?'
    },

    terms: [
      { vi: 'căn bậc ba', en: 'cube root', note: { vi: 'căn bậc ba của số thực a là số thực x sao cho x³ = a, kí hiệu ∛a', en: 'the unique real number x with x³ = a, written ∛a' } },
      { vi: 'chỉ số của căn', en: 'index of a root', note: { vi: 'số 3 trong kí hiệu ∛a gọi là chỉ số của căn', en: 'the 3 in ∛a is the index of the root' } },
      { vi: 'căn thức bậc ba', en: 'cube root expression', note: { vi: 'biểu thức dạng ∛A, trong đó A là một biểu thức đại số', en: 'an expression ∛A, where A is an algebraic expression' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Phan Tiến", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba và căn thức bậc ba (Thầy Tiến)", en: "Lesson 10: Cube roots & expressions (Mr. Tien)" },
        url: 'https://www.youtube.com/watch?v=Rr7nm9OtBm4' },
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba và căn thức bậc ba (VietJack)", en: "Lesson 10: Cube roots & expressions (VietJack)" },
        url: 'https://www.youtube.com/watch?v=mmu-3k-Iu3M' },
      { kind: 'video', lang: 'vi', source: "THẦY QUANG", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba - Tiết 1 (Thầy Quang)", en: "Lesson 10: Cube roots - Part 1 (Mr. Quang)" },
        url: 'https://www.youtube.com/watch?v=Fq0mq7dRW4U' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giới thiệu căn bậc ba và số âm (tiếng Anh)', en: 'Introduction to cube roots and negative numbers' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('introduction to cube roots including negative numbers') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'So sánh căn bậc hai và căn bậc ba (tiếng Anh)', en: 'Square roots vs cube roots explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('square roots vs cube roots difference') }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con có 1 000 khối gỗ nhỏ, khối nào cũng là hình lập phương cạnh 1 cm. Con xếp tất cả thành một khối lập phương lớn, đặc ruột.',
          en: 'You have 1 000 small wooden cubes, each with a 1 cm edge. You stack them all into one big solid cube.'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Một đống khối gỗ nhỏ, mũi tên chỉ sang khối lập phương lớn vẽ nét đứt, cạnh ghi dấu hỏi.', en: 'A heap of small cubes and an arrow to a big dashed cube whose edge is marked with a question mark.' }
        },
        prompt: { vi: 'Khối lớn cao khoảng bằng nào?', en: 'About how tall is the big cube?' },
        options: [
          { text: { vi: '10 cm, cỡ một chiếc cốc uống nước', en: '10 cm, like a drinking glass' } },
          { text: { vi: '50 cm, cỡ ngang đầu gối người lớn', en: '50 cm, up to an adult’s knee' } },
          { text: { vi: '100 cm, cỡ ngang bụng người lớn', en: '100 cm, up to an adult’s belly' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khối lớn chỉ cao 10 cm. Một tầng có 10 hàng, mỗi hàng 10 khối, tức là 100 khối, nên 10 tầng là đủ 1 000. Muốn cao 100 cm phải có tới 1 000 000 khối. Đi ngược từ 1 000 về 10 là tìm **căn bậc ba**.',
          en: 'It is only 10 cm tall. One layer has 10 rows of 10 cubes, so 100 cubes, and 10 layers make 1 000. To reach 100 cm you would need 1 000 000 cubes. Going back from 1 000 to 10 is finding a **cube root**.'
        }
      },

      explore: {
        intro: {
          vi: 'Con chọn trò, chọn một số, **đoán** rồi mới bấm Kiểm tra. Mỗi số chỉ tính lần đoán đầu tiên.',
          en: 'Pick a game, pick a number, **guess**, then press Check. Only your first guess for each number counts.'
        },
        widget: 'm9-cube-roots/cube-builder',
        tasks: [
          { id: 'build-3', auto: true, text: { vi: 'Trò Đếm khối: đoán đúng ngay lần đầu ở 3 số khác nhau.', en: 'Count cubes: guess right the first time for 3 different numbers.' } },
          { id: 'build-other', auto: true, text: { vi: 'Trò Cạnh lẻ: đoán đúng ngay lần đầu ở 3 hộp khác nhau.', en: 'Decimal edges: guess right the first time for 3 different boxes.' } },
          { id: 'find-neg', auto: true, text: { vi: 'Trò Số âm: đoán đúng ngay lần đầu ở 3 số khác nhau.', en: 'Negatives: guess right the first time for 3 different numbers.' } },
          { id: 'find-noncube', auto: true, text: { vi: 'Trò Ước lượng: đoán đúng ngay lần đầu ở 3 số khác nhau.', en: 'Estimate: guess right the first time for 3 different numbers.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Biết cạnh thì lấy cạnh · cạnh · cạnh là ra thể tích. Biết thể tích thì phải đi ngược lại để tìm cạnh.',
            en: 'If you know the edge, edge · edge · edge gives the volume. If you know the volume, go backwards to find the edge.'
          } },
          { type: 'chain', title: { vi: 'Căn bậc ba của mọi số thực', en: 'Cube roots of every real number' }, items: [
            { svg: picDef, alt: { vi: 'Khối lập phương thể tích a, cạnh x: x³ = a nên x = ∛a.', en: 'A cube of volume a and edge x: x³ = a, so x = ∛a.' },
              text: { vi: '**Căn bậc ba** của số a là số x sao cho x³ = a, kí hiệu là **∛a**.', en: 'The **cube root** of a number a is the number x with x³ = a, written **∛a**.' } },
            { svg: picNeg, alt: { vi: 'Ba thừa số −2: hai thừa số đầu cho +4, nhân tiếp −2 được −8.', en: 'Three factors of −2: the first two give +4, and times −2 again gives −8.' },
              text: { vi: 'Hai số âm nhân nhau ra số dương, nhân thêm một số âm nữa lại ra âm. Vậy ∛(−8) = −2.', en: 'Two negatives multiply to a positive; one more negative makes it negative again. So ∛(−8) = −2.' } },
            { svg: picOne, alt: { vi: 'Các số −2, −1, 0, 1, 2 nối sang lập phương của chúng trên trục số bên dưới; các mũi tên không gặp nhau.', en: 'The numbers −2, −1, 0, 1, 2 joined to their cubes on a line below; the arrows never meet.' },
              text: { vi: 'x lớn lên thì x³ cũng lớn lên, không số nào trùng nhau. Vì thế mỗi số thực có **đúng một** căn bậc ba.', en: 'As x grows, x³ grows too, and no two results are the same. So every real number has **exactly one** cube root.' } },
            { svg: picBack, alt: { vi: '−2 lập phương ra −8, lấy căn bậc ba về −2. −2 bình phương ra +4, lấy căn bậc hai ra 2.', en: '−2 cubed is −8, and the cube root returns −2. −2 squared is +4, and the square root gives 2.' },
              text: { vi: 'Lập phương giữ dấu nên quay về đúng số cũ: **∛(a³) = (∛a)³ = a**. Bình phương thì làm mất dấu.', en: 'Cubing keeps the sign, so you return to the same number: **∛(a³) = (∛a)³ = a**. Squaring loses the sign.' } }
          ] },
          { type: 'check', question: { id: 'm9cr-c1', type: 'mcq',
            prompt: { vi: 'Giá trị của ∛(−125) là bao nhiêu?', en: 'What is the value of ∛(−125)?' },
            options: [
              { text: { vi: '−5', en: '−5' }, correct: true, feedback: { vi: 'Đúng. Ba thừa số âm cho tích âm.', en: 'Right. Three negative factors give a negative product.' } },
              { text: { vi: '5', en: '5' }, feedback: { vi: 'Con thử lập phương số này xem ra số dương hay số âm.', en: 'Cube this number: is the result positive or negative?' } },
              { text: { vi: '−25', en: '−25' }, feedback: { vi: 'Con thử nhân hai số −25 trước. Kết quả đã vượt quá 125 chưa?', en: 'Multiply −25 by −25 first. Is that already past 125?' } },
              { text: { vi: 'Không có', en: 'None' }, feedback: { vi: 'Con nghĩ tới căn bậc hai rồi. Ba số âm nhân nhau thì ra dấu gì?', en: 'That is about square roots. What sign do three negative factors give?' } }
            ],
            explain: { vi: '(−5) · (−5) = 25, rồi 25 · (−5) = −125. Vậy ∛(−125) = −5.', en: '(−5) · (−5) = 25, then 25 · (−5) = −125. So ∛(−125) = −5.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '“Số âm không có căn bậc ba.” Điều đó chỉ đúng với căn bậc hai, vì bình phương không bao giờ âm. Lập phương thì có thể âm: (−1)³ = −1.',
            en: '“Negative numbers have no cube root.” That is only true for square roots, because a square is never negative. A cube can be: (−1)³ = −1.'
          } },
          { type: 'callout', kind: 'myth', text: {
            vi: '“∛(a³) = |a|.” Dấu | | chỉ cần cho √(a²). Con thử a = −1: ∛((−1)³) = −1, còn |−1| = 1.',
            en: '“∛(a³) = |a|.” The | | bars are only needed for √(a²). Try a = −1: ∛((−1)³) = −1, but |−1| = 1.'
          } },
          { type: 'chain', title: { vi: 'Căn thức bậc ba và giá trị gần đúng', en: 'Cube-root expressions and estimates' }, items: [
            { svg: picExpr, alt: { vi: 'Thay x = −5 vào 3x + 7 được −8, rồi ∛(−8) = −2.', en: 'Put x = −5 into 3x + 7 to get −8, then ∛(−8) = −2.' },
              text: { vi: '**Căn thức bậc ba** có dạng ∛A, với A là một biểu thức. Con thay số vào A trước rồi mới lấy căn.', en: 'A **cube-root expression** has the form ∛A, where A is an expression. Put the number into A first, then take the root.' } },
            { svg: picCond, alt: { vi: '∛(x + 6) tính được trên cả trục số; ∛(1/(x − 2)) bị hở một điểm tại x = 2.', en: '∛(x + 6) works on the whole number line; ∛(1/(x − 2)) has a hole at x = 2.' },
              text: { vi: '∛A **xác định** (tính được) khi A tính được, A âm cũng không sao. Nếu A có mẫu thì mẫu phải khác 0.', en: '∛A is **defined** when A itself can be worked out, even if A is negative. If A has a denominator, it must not be 0.' } },
            { svg: picEst, alt: { vi: 'Trục số từ 1 đến 2, lập phương của hai đầu là 1 và 8, ∛2 ở khoảng 1,26.', en: 'A number line from 1 to 2; the cubes of the ends are 1 and 8, and ∛2 is at about 1.26.' },
              text: { vi: '∛2 không phải số nguyên. Kẹp 2 giữa hai lập phương liên tiếp: 1³ < 2 < 2³, nên 1 < ∛2 < 2.', en: '∛2 is not a whole number. Trap 2 between two neighbouring cubes: 1³ < 2 < 2³, so 1 < ∛2 < 2.' } }
          ] },
          { type: 'callout', kind: 'tip', text: {
            vi: 'Trên nhiều máy tính cầm tay, con bấm SHIFT rồi bấm phím √ để hiện ∛, nhập số rồi bấm dấu bằng. Con thử với ∛2, máy phải ra khoảng 1,26.',
            en: 'On many calculators, press SHIFT then the √ key to get ∛, type the number and press equals. Try ∛2: you should get about 1.26.'
          } },
          { type: 'check', question: { id: 'm9cr-c2', type: 'mcq',
            prompt: { vi: 'Con thay x = −4 vào bốn biểu thức dưới đây. Biểu thức nào tính được?', en: 'Put x = −4 into the four expressions below. Which one can be worked out?' },
            options: [
              { text: { vi: '∛(x − 5)', en: '∛(x − 5)' }, correct: true, feedback: { vi: 'Đúng. Trong căn bậc ba là số âm vẫn được.', en: 'Right. A negative number is fine inside a cube root.' } },
              { text: { vi: '√(x − 5)', en: '√(x − 5)' }, feedback: { vi: 'Con thay x vào rồi xem dấu của số nằm dưới căn bậc hai.', en: 'Put x in and look at the sign of the number under the square root.' } },
              { text: { vi: '√(x + 1)', en: '√(x + 1)' }, feedback: { vi: 'Con tính x + 1 trước. Số đó có căn bậc hai không?', en: 'Work out x + 1 first. Does that number have a square root?' } },
              { text: { vi: '∛(8/(x + 4))', en: '∛(8/(x + 4))' }, feedback: { vi: 'Con tính riêng mẫu x + 4 xem ra bao nhiêu.', en: 'Work out the denominator x + 4 on its own.' } }
            ],
            explain: { vi: 'Tại x = −4, x − 5 = −9 nên ∛(−9) có giá trị. Hai căn bậc hai gặp số âm là −9 và −3. Biểu thức còn lại có mẫu bằng không.', en: 'At x = −4, x − 5 = −9 and ∛(−9) has a value. The two square roots meet the negative numbers −9 and −3. The last one has a zero denominator.' } } }
        ]
      },

      summary: {
        figure: {
          svg: picMap,
          alt: { vi: 'x lập phương thành a, a lấy căn bậc ba về x. Bên dưới: ∛(−8) = −2; ∛(a³) = a; ∛A tính được khi A tính được.', en: 'x is cubed to a, and the cube root takes a back to x. Below: ∛(−8) = −2; ∛(a³) = a; ∛A is defined when A is defined.' },
          caption: { vi: 'Lập phương và căn bậc ba là hai chiều ngược nhau.', en: 'Cubing and taking a cube root go in opposite directions.' }
        },
        keyPoints: [
          { svg: picDef, alt: { vi: 'Khối lập phương thể tích a, cạnh ∛a', en: 'A cube of volume a and edge ∛a' },
            text: { vi: 'Căn bậc ba của a là số x duy nhất mà x³ = a.', en: 'The cube root of a is the only x with x³ = a.' } },
          { svg: picNeg, alt: { vi: 'Ba thừa số −2 nhân nhau ra −8', en: 'Three factors of −2 give −8' },
            text: { vi: 'Số âm có căn bậc ba, và căn đó cũng âm.', en: 'A negative number has a cube root, and it is negative too.' } },
          { svg: picBack, alt: { vi: 'Lập phương rồi lấy căn bậc ba thì về số cũ', en: 'Cube, then cube root: back to the same number' },
            text: { vi: '∛(a³) = (∛a)³ = a với mọi số thực a.', en: '∛(a³) = (∛a)³ = a for every real number a.' } },
          { svg: picCond, alt: { vi: 'Một trục số liền và một trục số hở một điểm', en: 'One full number line and one with a hole' },
            text: { vi: '∛A xác định khi A xác định, không cần A ≥ 0.', en: '∛A is defined when A is defined; A ≥ 0 is not needed.' } },
          { svg: picEst, alt: { vi: '∛2 nằm giữa 1 và 2', en: '∛2 lies between 1 and 2' },
            text: { vi: 'Ước lượng ∛a: kẹp a giữa hai lập phương liên tiếp.', en: 'To estimate ∛a, trap a between two neighbouring cubes.' } }
        ],
        links: [
          { lesson: 'm9-square-roots', note: { vi: '√a cần a ≥ 0 và √(a²) = |a|. Còn ∛a dùng được cho mọi số thực và ∛(a³) = a.', en: '√a needs a ≥ 0, and √(a²) = |a|. But ∛a works for every real number, and ∛(a³) = a.' } },
          { lesson: 'm6-powers', note: { vi: 'Ở lớp 6 con đã tính lập phương a³. Lấy căn bậc ba là đi ngược lại phép tính đó.', en: 'In grade 6 you worked out cubes a³. Taking a cube root undoes that.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'm9cr-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Khánh viết: ∛216 = 216 : 3 = 72. Khánh sai ở đâu?', en: 'Khanh writes: ∛216 = 216 : 3 = 72. Where is the mistake?' },
            options: [
              { text: { vi: 'Ba số 72 cộng lại mới ra 216, nhân thì không', en: 'Three 72s add up to 216, they do not multiply to it' }, correct: true, feedback: { vi: 'Đúng. Căn bậc ba hỏi về phép nhân ba thừa số bằng nhau.', en: 'Right. A cube root is about multiplying three equal factors.' } },
              { text: { vi: 'Chia sai, vì 216 : 3 không bằng 72', en: 'The division is wrong, since 216 : 3 is not 72' }, feedback: { vi: 'Con chia lại 216 cho 3 xem.', en: 'Divide 216 by 3 again.' } },
              { text: { vi: 'Thiếu dấu ±, vì 216 có hai căn bậc ba trái dấu', en: 'The ± sign is missing, since 216 has two cube roots' }, feedback: { vi: 'Con thử lập phương một số âm. Kết quả có thể là 216 không?', en: 'Cube a negative number. Can the result be 216?' } },
              { text: { vi: 'Không sai, vì số 3 trên dấu căn là chia cho 3', en: 'No mistake, since the 3 on the root means divide by 3' }, feedback: { vi: 'Con tính 72 · 72 rồi nhân tiếp với 72 xem có về 216 không.', en: 'Work out 72 · 72, then times 72 again. Do you get back to 216?' } }
            ],
            explain: { vi: '6 · 6 · 6 = 216 nên ∛216 = 6. Chia cho 3 là tìm ba số bằng nhau có tổng 216, một câu hỏi khác.', en: '6 · 6 · 6 = 216, so ∛216 = 6. Dividing by 3 finds three equal numbers with sum 216, which is a different question.' } },

          { id: 'm9cr-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tìm số thực x, biết 2x³ = 54.', en: 'Find the real number x if 2x³ = 54.' },
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 27, feedback: { vi: 'Con mới chia hai vế cho 2. Số này là x³, chưa phải x.', en: 'You have only divided both sides by 2. This is x³, not x yet.' } },
              { value: 9, feedback: { vi: 'Con thử lại: lập phương của 9 rồi nhân 2 có ra 54 không?', en: 'Check it: cube 9, then double it. Do you get 54?' } }
            ],
            wrongFeedback: { vi: 'Con tìm x³ trước, rồi hỏi số nào có lập phương bằng số đó.', en: 'Find x³ first, then ask which number has that cube.' },
            explain: { vi: 'Chia hai vế cho 2 được x³ = 27. Vì 3 · 3 · 3 = 27 nên x = ∛27 = 3.', en: 'Divide both sides by 2 to get x³ = 27. Since 3 · 3 · 3 = 27, x = ∛27 = 3.' } },

          { id: 'm9cr-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu a < 0 thì biểu thức ∛(a³) + √(a²) có giá trị thế nào?', en: 'If a < 0, what is the value of ∛(a³) + √(a²)?' },
            options: [
              { text: { vi: 'Bằng 0', en: 'It is 0' }, correct: true, feedback: { vi: 'Đúng. Hai căn cho hai số đối nhau.', en: 'Right. The two roots give opposite numbers.' } },
              { text: { vi: 'Bằng 2a', en: 'It is 2a' }, feedback: { vi: 'Con thử a = −2. Số √((−2)²) mang dấu gì?', en: 'Try a = −2. What is the sign of √((−2)²)?' } },
              { text: { vi: 'Bằng −2a', en: 'It is −2a' }, feedback: { vi: 'Con thử a = −2. Số ∛((−2)³) mang dấu gì?', en: 'Try a = −2. What is the sign of ∛((−2)³)?' } },
              { text: { vi: 'Không tính được', en: 'It is not defined' }, feedback: { vi: 'Con xem số dưới căn bậc hai là a hay a². Số đó có âm không?', en: 'Is the number under the square root a or a²? Can it be negative?' } }
            ],
            explain: { vi: 'Căn bậc ba giữ dấu nên ∛(a³) = a. Căn bậc hai không âm nên √(a²) = |a| = −a. Tổng là a + (−a) = 0.', en: 'The cube root keeps the sign: ∛(a³) = a. A square root is never negative: √(a²) = |a| = −a. The sum is a + (−a) = 0.' } },

          { id: 'm9cr-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của căn thức ∛(2x − 9) tại x = −9.', en: 'Find the value of ∛(2x − 9) at x = −9.' },
            answer: -3, tolerance: 0,
            commonErrors: [
              { value: 3, feedback: { vi: 'Con xem lại dấu của số nằm trong căn.', en: 'Check the sign of the number inside the root.' } },
              { value: -27, feedback: { vi: 'Đây mới là số nằm trong căn. Con còn một bước nữa.', en: 'This is only the number inside the root. One more step.' } }
            ],
            wrongFeedback: { vi: 'Con thay x = −9 vào 2x − 9 trước, rồi tìm số có lập phương bằng kết quả đó.', en: 'Put x = −9 into 2x − 9 first, then find the number whose cube is that result.' },
            explain: { vi: '2 · (−9) − 9 = −18 − 9 = −27. Vì (−3)³ = −27 nên ∛(−27) = −3.', en: '2 · (−9) − 9 = −18 − 9 = −27. Since (−3)³ = −27, ∛(−27) = −3.' } },

          { id: 'm9cr-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picGap,
              alt: { vi: 'Trục số từ −4 đến 0, đoạn từ −3 đến −2 được tô đậm và ghi dấu hỏi.', en: 'A number line from −4 to 0; the part from −3 to −2 is thick and marked with a question mark.' }
            },
            prompt: { vi: 'Trên trục số con đã học từ lớp 6, số nào nằm giữa −3 và −2?', en: 'On the number line you know from grade 6, which number lies between −3 and −2?' },
            options: [
              { text: { vi: '∛(−20)', en: '∛(−20)' }, correct: true, feedback: { vi: 'Đúng. Con đã so sánh với hai lập phương ở hai đầu.', en: 'Right. You compared it with the cubes at the two ends.' } },
              { text: { vi: '∛(−30)', en: '∛(−30)' }, feedback: { vi: 'Con lập phương −3 rồi so với −30. Số nào nằm bên trái?', en: 'Cube −3 and compare it with −30. Which is further left?' } },
              { text: { vi: '∛(−6)', en: '∛(−6)' }, feedback: { vi: 'Con lập phương −2 rồi so với −6. Số nào nằm bên trái?', en: 'Cube −2 and compare it with −6. Which is further left?' } },
              { text: { vi: '∛20', en: '∛20' }, feedback: { vi: 'Con xem số này nằm bên nào của số 0.', en: 'Which side of 0 is this number on?' } }
            ],
            explain: { vi: '(−3)³ = −27 và (−2)³ = −8. Vì −27 < −20 < −8 nên −3 < ∛(−20) < −2.', en: '(−3)³ = −27 and (−2)³ = −8. Since −27 < −20 < −8, we get −3 < ∛(−20) < −2.' } },

          { id: 'm9cr-p6', type: 'classify', kind: 'explain',
            prompt: { vi: 'Biểu thức nào tính được với mọi số thực x? Con xếp vào đúng ô.', en: 'Which expressions can be worked out for every real x? Sort them.' },
            buckets: [
              { id: 'def', label: { vi: 'Tính được với mọi x', en: 'Works for every x' } },
              { id: 'undef', label: { vi: 'Có x không tính được', en: 'Fails for some x' } }
            ],
            items: [
              { text: { vi: '∛(x − 7)', en: '∛(x − 7)' }, bucket: 'def', feedback: { vi: 'x − 7 âm, dương hay bằng không đều có căn bậc ba.', en: 'x − 7 has a cube root whether it is negative, positive or zero.' } },
              { text: { vi: '∛(5 − 2x)', en: '∛(5 − 2x)' }, bucket: 'def', feedback: { vi: '5 − 2x luôn là một số thực nên luôn có căn bậc ba.', en: '5 − 2x is always a real number, so it always has a cube root.' } },
              { text: { vi: '√(x² + 1)', en: '√(x² + 1)' }, bucket: 'def', feedback: { vi: 'x² không âm nên x² + 1 luôn dương, căn bậc hai luôn tính được.', en: 'x² is never negative, so x² + 1 is always positive and the square root always works.' } },
              { text: { vi: '√(x − 7)', en: '√(x − 7)' }, bucket: 'undef', feedback: { vi: 'Con thử x = 1: dưới căn bậc hai là số âm.', en: 'Try x = 1: the number under the square root is negative.' } },
              { text: { vi: '∛(3/(x + 1))', en: '∛(3/(x + 1))' }, bucket: 'undef', feedback: { vi: 'Con thử x = −1: mẫu bằng không nên phân thức không tính được.', en: 'Try x = −1: the denominator is zero, so the fraction cannot be worked out.' } }
            ],
            explain: { vi: 'Con nhìn biểu thức nằm trong căn. Căn bậc ba chỉ cần số đó tồn tại, căn bậc hai còn cần số đó không âm.', en: 'Look at the expression inside the root. A cube root only needs that number to exist; a square root also needs it not to be negative.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Biết một thùng lập phương đựng bao nhiêu lít, con tìm được cạnh của nó, rồi chọn được cỡ thùng vừa ý.',
          en: 'If you know how many litres a cubic tank holds, you can find its edge and choose the right size.'
        },
        figure: {
          svg: picTank,
          alt: { vi: 'Bể kính hình lập phương có 32 lít nước, mực nước cao đúng nửa bể, cạnh ghi dấu hỏi.', en: 'A cubic glass tank with 32 litres of water, exactly half full; its edge is marked with a question mark.' }
        },
        questions: [
          { id: 'm9cr-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Đổ 32 lít nước vào một bể cá hình lập phương còn rỗng thì nước lên đúng nửa bể. Cạnh trong của bể dài bao nhiêu đề-xi-mét? (1 lít = 1 dm³)', en: 'You pour 32 litres of water into an empty cubic fish tank and it is exactly half full. How many decimetres long is its inside edge? (1 litre = 1 dm³)' },
            answer: 4, tolerance: 0, unit: { vi: 'dm', en: 'dm' },
            commonErrors: [
              { value: 8, feedback: { vi: 'Số này bình phương lên mới ra thể tích cả bể. Con cần ba thừa số bằng nhau.', en: 'This number squared gives the volume of the full tank. You need three equal factors.' } },
              { value: 2, feedback: { vi: 'Đây là chiều cao của mực nước, chưa phải cạnh bể.', en: 'This is the height of the water, not the edge of the tank.' } }
            ],
            wrongFeedback: { vi: 'Con tìm xem đầy bể thì có bao nhiêu lít, rồi mới tìm cạnh.', en: 'Find how many litres fill the whole tank, then find the edge.' },
            explain: { vi: 'Đầy bể là 32 · 2 = 64 lít, tức 64 dm³. Vì 4 · 4 · 4 = 64 nên cạnh trong là ∛64 = 4 dm, tức 40 cm.', en: 'A full tank is 32 · 2 = 64 litres, or 64 dm³. Since 4 · 4 · 4 = 64, the inside edge is ∛64 = 4 dm, or 40 cm.' } },

          { id: 'm9cr-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hộp bỏng ngô cỡ nhỏ và cỡ lớn đều là hình lập phương. Hộp nhỏ đựng 5 lít, hộp lớn đựng 40 lít. Cạnh hộp lớn dài gấp mấy lần cạnh hộp nhỏ?', en: 'A small and a large popcorn box are both cubes. The small one holds 5 litres, the large one 40 litres. How many times as long is the large edge as the small edge?' },
            options: [
              { text: { vi: '2 lần', en: '2 times' }, correct: true, feedback: { vi: 'Đúng. Con không cần biết từng cạnh, chỉ cần tỉ số.', en: 'Right. You only need the ratio, not each edge.' } },
              { text: { vi: '8 lần', en: '8 times' }, feedback: { vi: 'Đó là tỉ số hai thể tích. Cạnh dài gấp 8 thì thể tích còn gấp nhiều hơn thế.', en: 'That is the ratio of the volumes. With an edge 8 times as long, the volume grows much more than that.' } },
              { text: { vi: '4 lần', en: '4 times' }, feedback: { vi: 'Con tính 4 · 4 · 4 rồi so với 40 : 5.', en: 'Work out 4 · 4 · 4 and compare it with 40 : 5.' } },
              { text: { vi: '3 lần', en: '3 times' }, feedback: { vi: 'Con tính 3 · 3 · 3 rồi so với 40 : 5.', en: 'Work out 3 · 3 · 3 and compare it with 40 : 5.' } }
            ],
            explain: { vi: 'Lấy 40 chia 5, thể tích gấp 8 lần. Cạnh gấp k lần thì thể tích gấp k · k · k lần. Vì 2 · 2 · 2 ra đúng 8 nên k = ∛8 = 2.', en: 'Divide 40 by 5: the volume is 8 times as big. If the edge is k times as long, the volume is k · k · k times as big. Since 2 · 2 · 2 makes exactly 8, k = ∛8 = 2.' } },

          { id: 'm9cr-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhà con cần một thùng lập phương hứng đủ 400 lít nước mưa. Cửa hàng chỉ bán thùng có cạnh trong là số nguyên đề-xi-mét. Cỡ nhỏ nhất vẫn đủ chứa là cỡ nào?', en: 'Your family needs a cubic tank for 400 litres of rainwater. The shop only sells tanks whose inside edge is a whole number of decimetres. Which is the smallest size that is big enough?' },
            options: [
              { text: { vi: '8 dm', en: '8 dm' }, correct: true, feedback: { vi: 'Đúng. Ở đây phải lấy cỡ lớn hơn thì nước mới không tràn.', en: 'Right. Here you must go up a size so the water does not overflow.' } },
              { text: { vi: '7 dm', en: '7 dm' }, feedback: { vi: 'Con tính 7 · 7 · 7 rồi so với 400. Nước có tràn không?', en: 'Work out 7 · 7 · 7 and compare it with 400. Does it overflow?' } },
              { text: { vi: '9 dm', en: '9 dm' }, feedback: { vi: 'Cỡ này đủ chứa. Con thử xem cỡ nhỏ hơn một nấc còn đủ không.', en: 'This is big enough. Is one size smaller still enough?' } },
              { text: { vi: '20 dm', en: '20 dm' }, feedback: { vi: 'Thùng này cao tới 2 m. Con vừa lấy căn bậc hai của 400 phải không?', en: 'That tank is 2 m tall. Did you take the square root of 400?' } }
            ],
            explain: { vi: '7³ = 343 còn thiếu, 8³ = 512 thì đủ. ∛400 ≈ 7,37; làm tròn thông thường ra 7 thì thùng lại không đủ chứa.', en: '7³ = 343 is too small, 8³ = 512 is enough. ∛400 ≈ 7.37; ordinary rounding gives 7, but that tank would be too small.' } }
        ],
        mission: {
          vi: 'Con tìm một chai nước hoặc hộp sữa có ghi dung tích theo mi-li-lít (1 ml = 1 cm³). Nếu rót hết vào một hộp lập phương thì cạnh hộp dài mấy xăng-ti-mét? Con đoán trước, bấm ∛ trên máy tính, rồi lấy thước đánh dấu độ dài ấy lên vỏ chai để so.',
          en: 'Find a water bottle or milk carton with its volume in millilitres (1 ml = 1 cm³). If you poured it all into a cube, how many centimetres long would the edge be? Guess first, press ∛ on a calculator, then mark that length on the bottle with a ruler and compare.'
        }
      },

      review: {
        cards: [
          { id: 'm9cr-r1', front: { vi: 'Định nghĩa căn bậc ba của số thực a là gì?', en: 'How is the cube root of a real number a defined?' },
            back: { vi: 'Là số thực x duy nhất thỏa mãn x³ = a, kí hiệu ∛a.', en: 'The unique real number x such that x³ = a, written ∛a.' } },
          { id: 'm9cr-r2', front: { vi: 'Số âm có căn bậc ba không? Cho ví dụ.', en: 'Do negative numbers have cube roots? Give an example.' },
            back: { vi: 'Có, đúng một căn bậc ba âm. Ví dụ ∛(−8) = −2 vì (−2)³ = −8.', en: 'Yes, one negative cube root. Example: ∛(−8) = −2 because (−2)³ = −8.' } },
          { id: 'm9cr-r3', front: { vi: 'So sánh √(a²) và ∛(a³).', en: 'Compare √(a²) and ∛(a³).' },
            back: { vi: '√(a²) = |a| (luôn không âm), còn ∛(a³) = a (giữ nguyên dấu của a).', en: '√(a²) = |a| (never negative), while ∛(a³) = a (keeps the sign of a).' } },
          { id: 'm9cr-r4', front: { vi: 'Căn thức bậc ba ∛A xác định khi nào?', en: 'When is a cube-root expression ∛A defined?' },
            back: { vi: 'Khi A xác định, không cần A ≥ 0. Nếu A là đa thức thì ∛A xác định với mọi giá trị của biến.', en: 'When A is defined; A ≥ 0 is not needed. If A is a polynomial, ∛A is defined for every value of the variable.' } },
          { id: 'm9cr-r5', front: { vi: 'Cách bấm ∛a trên máy tính cầm tay phổ thông?', en: 'How do you enter ∛a on a scientific calculator?' },
            back: { vi: 'Bấm SHIFT rồi phím √ (hiện ∛), nhập số a rồi bấm =.', en: 'Press SHIFT then √ (shows ∛), enter a, and press =.' } },
          { id: 'm9cr-r6', front: { vi: 'Thể tích hình lập phương gấp lên 8 lần thì cạnh gấp lên mấy lần?', en: 'If a cube’s volume is multiplied by 8, what is its edge multiplied by?' },
            back: { vi: 'Cạnh gấp ∛8 = 2 lần.', en: 'Its edge is multiplied by ∛8 = 2.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
