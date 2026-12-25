/* m9-sqrt-mul-div - Khai căn bậc hai với phép nhân và phép chia (Toán 9 KNTT, Chương III, Bài 8).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 49-53) used only for scope, order and terminology.
 * v2: every situation and number set is self-made. a1 uses the constant-deceleration formula v² = 2·a·s with an assumed a = 8 m/s²
 * (v = √(16·s)); the lesson says "giả sử". a3 uses S = π·d²/4: pans of the same depth, so d₂ : d₁ = √(S₂ : S₁).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', PURPLE = '#5b21b6';
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(r1(x), r1(y), vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function box(cls, x, y, w, h, fill, line) { return '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, line, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function tick(x, y) { return path('M' + x + ',' + y + ' l8,9 l16,-20', GREEN, 5); }
  function cross(x, y) { return path('M' + x + ',' + (y - 9) + ' l18,18 M' + (x + 18) + ',' + (y - 9) + ' l-18,18', RED, 5); }

  /* Hook: the bed 25 m by 4 m, 10 units for 1 m; of the square only one corner is drawn, so its side cannot be measured. */
  var plants = '';
  for (var c = 0; c < 10; c++) for (var r = 0; r < 2; r++) plants += '<circle cx="' + (87.5 + 25 * c) + '" cy="' + (34 + 20 * r) + '" r="6" fill="#4ade80" stroke="#166534" stroke-width="1.5"/>';
  var picHook = card(box('bed', 75, 24, 250, 40, '#fef3c7', '#92400e') + plants + same(200, 94, '25 m') + same(63, 52, '4 m', INK, 'end') +
    path('M120,130 V214 H214', PURPLE, 4, true) + path('M120,198 h16 v16', PURPLE, 2.5) + same(167, 245, '? m', PURPLE) +
    lab(288, 168, 'Cùng diện tích', 'Same area', PURPLE), 260);

  /* Multiplication 1-2: squares with areas A and B; then one square with area A · B. */
  var picPair = card(box('sq', 60, 50, 84, 84, '#dbeafe', '#1d4ed8') + same(102, 100, 'A', BLUE) + same(102, 163, '√A', BLUE) + same(187, 100, '·', INK, 'middle', 34) +
    box('sq', 230, 14, 120, 120, '#ffedd5', '#c2410c') + same(290, 82, 'B', AMBER) + same(290, 163, '√B', AMBER) + same(200, 208, '(√A · √B)² = A · B', INK, 'middle', 24), 226);
  var picOne = card(box('sq', 40, 18, 140, 140, '#dcfce7', '#15803d') + same(110, 96, 'A · B', GREEN) + same(110, 188, '√A · √B', GREEN) +
    lab(292, 62, 'Cạnh cũng là', 'The side is also', INK) + same(292, 122, '√(A · B)', GREEN, 'middle', 26), 206);
  /* Multiplication 3 and the letters: 9 blocks. */
  function blocks(word, side, a, b) {
    var s = '';
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) s += box('block', 20 + 58 * i, 16 + 58 * j, 58, 58, (i + j) % 2 ? '#dbeafe' : '#eff6ff', '#1d4ed8') + same(49 + 58 * i, 53 + 58 * j, word, BLUE);
    return card(s + same(107, 220, side, BLUE) + same(300, 86, a, INK) + same(300, 130, b, GREEN), 238);
  }
  var picBlocks = blocks('100', '3 · 10', 'S = 9 · 100', '√900 = 3 · 10');
  var picAbs = blocks('x²', '3 · |x|', 'S = 9 · x²', '√(9x²) = 3|x|');
  /* Multiplication 4: a rectangle √50 by √2 and ten unit squares, 36 units for 1. */
  var cells = '';
  for (var k = 0; k < 10; k++) cells += box('cell', 20 + 36 * k, 172, 36, 36, '#dcfce7', '#15803d');
  var picJoin = card(box('rect', 72, 18, 36 * Math.sqrt(50), 36 * Math.SQRT2, '#dbeafe', '#1d4ed8') + same(60, 52, '√2', BLUE, 'end') + same(72 + 18 * Math.sqrt(50), 98, '√50', BLUE) +
    lab(200, 134, 'Cùng diện tích', 'Same area', INK) + cells + same(200, 240, '√2 · √50 = √100 = 10', GREEN), 256);

  /* Number lines: where a square root exists; for B the point 0 is left out. */
  function axis(y, x0, from) { return path('M' + from + ',' + y + ' H380 M370,' + (y - 7) + ' L380,' + y + ' L370,' + (y + 7), INK, 2.5) + path('M' + x0 + ',' + y + ' H362', '#15803d', 7); }
  function point(x, y, open) { return '<circle class="' + (open ? 'open' : 'closed') + '" cx="' + x + '" cy="' + y + '" r="8" fill="' + (open ? '#ffffff' : '#15803d') + '" stroke="#15803d" stroke-width="3"/>'; }
  var picLine = card(axis(100, 200, 20) + point(200, 100) + same(200, 138, '0') + lab(104, 44, 'không có căn', 'no root', RED) + lab(300, 44, 'có căn', 'has a root', GREEN) +
    lab(200, 178, 'A ≥ 0 và B ≥ 0', 'A ≥ 0 and B ≥ 0', INK, 'middle', 24), 216);
  var picZero = card(axis(40, 170, 130) + point(170, 40) + same(170, 78, '0') + same(62, 48, 'A ≥ 0', BLUE) + axis(116, 170, 130) + point(170, 116, true) + same(170, 154, '0') + same(62, 124, 'B > 0', AMBER) +
    lab(200, 192, 'B = 0 thì phải chia cho 0', 'B = 0 means dividing by 0', RED), 230);

  /* Division: the rule, 9 of 49 squares, and a square of area 50 beside squares of area 2 (22 units for 1). */
  var picRatio = card(box('sq', 40, 14, 120, 120, '#dbeafe', '#1d4ed8') + same(100, 82, 'A', BLUE) + same(100, 163, '√A', BLUE) + same(198, 104, ':', INK, 'middle', 34) +
    box('sq', 250, 62, 72, 72, '#ffedd5', '#c2410c') + same(286, 106, 'B', AMBER) + same(286, 163, '√B', AMBER) + same(200, 208, '(√A : √B)² = A : B', INK, 'middle', 24), 226);
  var grid = '';
  for (var g = 0; g < 49; g++) { var gx = g % 7, gy = Math.floor(g / 7), on = gx < 3 && gy > 3; grid += '<rect class="' + (on ? 'on' : 'off') + '" x="' + (44 + 22 * gx) + '" y="' + (18 + 22 * gy) + '" width="22" height="22" fill="' + (on ? '#fdba74' : '#f1f5f9') + '" stroke="#64748b" stroke-width="1.5"/>'; }
  var picGrid = card(grid + same(34, 147, '3', AMBER, 'end') + same(121, 200, '7') + same(302, 76, 'S = 9/49', AMBER) + same(302, 122, '√(9/49) = 3/7', GREEN), 218);
  var U = 22, big = U * Math.sqrt(50), small = U * Math.SQRT2, fit = '';
  for (var f = 0; f < 5; f++) fit += box('small', 30 + f * small, 176 - small, small, small, '#fdba74', '#c2410c');
  var picFit = card(box('big', 30, 176 - big, big, big, '#dbeafe', '#1d4ed8') + same(30 + big / 2, 92, '50', BLUE) + fit + same(30 + small / 2, 206, '2', AMBER) +
    same(294, 82, '√50 : √2', INK) + same(294, 126, '= √25 = 5', GREEN), 224);

  /* Key point 4: multiply first. */
  var picNeg = card(same(170, 50, '√((−4) · (−9)) = √36', GREEN) + tick(338, 42) + same(170, 112, '√(−4) · √(−9)', RED) + cross(338, 104) +
    lab(200, 160, 'Nhân trước rồi mới lấy căn', 'Multiply first, then take the root', INK), 198);

  /* Summary: two rules with their conditions, two warnings. */
  function row(y, h, line, inner) { return '<rect x="12" y="' + y + '" width="376" height="' + h + '" rx="14" fill="#ffffff" stroke="' + line + '" stroke-width="2.5"/>' + inner; }
  var picSummary = card(row(12, 84, '#1d4ed8', same(200, 46, '√(A · B) = √A · √B', BLUE, 'middle', 25) + same(200, 80, 'A ≥ 0,  B ≥ 0')) +
    row(108, 84, '#c2410c', same(200, 142, '√(A/B) = √A/√B', AMBER, 'middle', 25) + same(200, 176, 'A ≥ 0,  B > 0')) +
    row(204, 50, '#15803d', same(200, 237, '√(A²) = |A|', GREEN, 'middle', 24)) +
    row(266, 50, '#b91c1c', same(200, 299, '√(a + b) ≠ √a + √b', RED, 'middle', 24)), 328);

  /* p6: legs √63 cm and √7 cm, 26 units for 1 cm. */
  var picTri = card('<polygon class="tri" points="90,150 ' + r1(90 + 26 * Math.sqrt(63)) + ',150 90,' + r1(150 - 26 * Math.sqrt(7)) + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
    path('M90,136 h14 v14', INK, 2) + same(78, 124, '√7', BLUE, 'end') + same(193, 180, '√63', BLUE) + same(330, 74, 'S = ?', GREEN), 200);

  /* a1: the skid mark of 25 m, 10 units for 1 m, behind a car 4.5 m long. */
  var picSkid = card(path('M0,150 H400', '#64748b', 3) + '<rect class="skid" x="30" y="143" width="250" height="7" fill="#334155"/>' +
    '<path d="M280,142 v-13 l9,-2 l7,-11 h16 l6,11 l7,3 v12 z" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/><circle cx="289" cy="144" r="5" fill="#0f172a"/><circle cx="316" cy="144" r="5" fill="#0f172a"/>' +
    path('M30,168 v14 M280,168 v14 M30,175 H280', INK, 2.5) + same(155, 207, '25 m') +
    path('M362,150 V74', '#64748b', 5) + '<circle cx="362" cy="44" r="29" fill="#ffffff" stroke="#dc2626" stroke-width="7"/>' + same(362, 52, '60') + lab(155, 100, 'Vết phanh', 'Skid mark', INK), 224);
  /* a3: the small cake with its 4 equal pieces. */
  var picCake = card('<circle class="cake" cx="105" cy="76" r="60" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + path('M45,76 H165 M105,16 V136', '#92400e', 2.5) + path('M45,146 v14 M165,146 v14 M45,153 H165', INK, 2.5) + same(105, 186, '24 cm') +
    lab(290, 60, 'Cho 9 người', 'For 9 people', INK) + same(290, 128, '? cm', PURPLE, 'middle', 26), 204);

  function b(vi, en) { return { vi: vi, en: en === undefined ? vi : en }; }
  function ok(vi, en, fvi, fen) { return { text: b(vi, en), correct: true, feedback: b(fvi, fen) }; }
  function no(vi, en, fvi, fen) { return { text: b(vi, en), feedback: b(fvi, fen) }; }

  KL.registerLesson({
    id: 'm9-sqrt-mul-div',
    version: 2,
    minutes: 30,
    summary: b('Vì sao √(4 · 9) tách được thành √4 · √9 mà √(4 + 9) thì không? Và khi nào thì cả phép nhân cũng không được tách?',
      'Why does √(4 · 9) split into √4 · √9 while √(4 + 9) does not? And when is even a product not allowed to split?'),

    terms: [
      { vi: 'phép khai căn bậc hai', en: 'taking a square root', note: b('phép tìm căn bậc hai số học của một số hay biểu thức không âm', 'finding the principal square root of a non-negative number or expression') },
      { vi: 'khai căn của một tích', en: 'square root of a product', note: b('√(A · B) = √A · √B với A ≥ 0, B ≥ 0', '√(A · B) = √A · √B for A ≥ 0, B ≥ 0') },
      { vi: 'khai căn của một thương', en: 'square root of a quotient', note: b('√(A / B) = √A / √B với A ≥ 0, B > 0', '√(A / B) = √A / √B for A ≥ 0, B > 0') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 8: Khai căn bậc hai với nhân, chia (VietJack)", en: "Lesson 8: Square roots with products & quotients (VietJack)" },
        url: 'https://www.youtube.com/watch?v=ZirA7EOLKDQ' },
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Phan Tiến", verified: '2026-12-17',
        title: { vi: "Bài 8: Khai căn bậc hai, nhân và chia (Thầy Tiến)", en: "Lesson 8: Square roots, multiply & divide (Mr. Tien)" },
        url: 'https://www.youtube.com/watch?v=eUf-FTKLcLI' },
      { kind: 'video', lang: 'vi', source: "THẦY LIÊM", verified: '2026-12-17',
        title: { vi: "Bài 8: Khai căn với phép nhân và chia (Thầy Liêm)", en: "Lesson 8: Roots of products & quotients (Mr. Liem)" },
        url: 'https://www.youtube.com/watch?v=4YKeQfgf8y0' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Quy tắc nhân căn bậc hai (tiếng Anh)', en: 'Product rule for square roots' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('product rule for square roots multiplying radicals') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Quy tắc chia căn bậc hai (tiếng Anh)', en: 'Quotient rule for square roots' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('quotient rule for square roots dividing radicals') }
    ],

    steps: {
      hook: {
        scenario: b('Lớp con có luống rau hình chữ nhật dài 25 m, rộng 4 m. Trường làm đường qua đó nên đổi cho lớp một luống hình vuông có cùng diện tích.',
          'Your class has a rectangular vegetable bed, 25 m long and 4 m wide. The school needs that strip for a path, so it gives the class a square bed with the same area.'),
        figure: { svg: picHook, alt: b('Luống rau chữ nhật dài 25 m, rộng 4 m. Bên dưới là một góc của luống vuông, cạnh ghi dấu hỏi.', 'A vegetable bed 25 m by 4 m. Below it, one corner of the square bed, its side marked with a question mark.') },
        prompt: b('Con đoán cạnh luống vuông dài bao nhiêu?', 'How long is the side of the square bed? Take a guess.'),
        options: [{ text: b('10 m') }, { text: b('14,5 m', '14.5 m') }, { text: b('25 m') }],
        answer: 0,
        reveal: b('Cạnh dài 10 m, vì 10 · 10 = 100 = 25 · 4. Lấy trung bình cộng 14,5 m thì diện tích lên tới hơn 210 m². Con cũng tính nhẩm được bằng cách tách căn: √4 · √25 = 2 · 5, ra ngay 10. Hai số 4 và 25 đều không âm nên tách được.',
          'The side is 10 m, because 10 · 10 = 100 = 25 · 4. The average, 14.5 m, would give more than 210 m². You can also split the root and work in your head: √4 · √25 = 2 · 5, which is 10. Both 4 and 25 are non-negative, so splitting is allowed.')
      },

      explore: {
        intro: b('Có bốn trò, trò nào con cũng đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì câu đó tạm khoá, con làm đúng một câu mới là nó mở lại.',
          'There are four games. In each one you guess first, then the picture shows the result. Only your first guess counts. A wrong guess locks that question until you get a new one right.'),
        widget: 'm9-sqrt-mul-div/root-calc',
        tasks: [
          { id: 'mul-split', auto: true, text: b('Trò Tách tích: đoán đúng ngay lần đầu cạnh hình vuông ở 4 câu khác nhau.', 'Split a product: guess the side of the square right the first time in 4 different questions.') },
          { id: 'mul-join', auto: true, text: b('Trò Gộp tích: đoán đúng ngay lần đầu tích hai căn ở 4 câu khác nhau.', 'Join a product: guess the product of two roots right the first time in 4 different questions.') },
          { id: 'div-rule', auto: true, text: b('Trò Chia: đoán đúng ngay lần đầu ở 4 câu xem cạnh lớn gấp mấy lần cạnh nhỏ.', 'Divide: guess right the first time in 4 questions how many times as long the big side is.') },
          { id: 'neg-trap', auto: true, text: b('Trò Xét dấu: đoán đúng ngay lần đầu ở 4 câu xem vế nào tính được.', 'Check the signs: guess right the first time in 4 questions which side can be worked out.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: b('Ở bài trước con đã thấy √(a + b) không tách thành √a + √b. Thay dấu cộng bằng dấu nhân thì lại tách được. Vì sao?', 'In the last lesson you saw that √(a + b) does not split into √a + √b. Swap the plus for a times sign and it does split. Why?') },
          { type: 'chain', title: b('Nhân dưới dấu căn', 'Multiplying under the root'), items: [
            { svg: picPair, alt: b('Hình vuông diện tích A cạnh √A và hình vuông diện tích B cạnh √B; (√A · √B)² = A · B.', 'A square with area A and side √A, a square with area B and side √B; (√A · √B)² = A · B.'),
              text: b('Lấy √A · √B rồi bình phương lên. Mỗi căn gặp lại chính nó nên còn A · B.', 'Take √A · √B and square it. Each root meets itself, which leaves A · B.') },
            { svg: picOne, alt: b('Hình vuông diện tích A · B, cạnh √A · √B, cũng là √(A · B).', 'A square with area A · B; its side is √A · √B, which is also √(A · B).'),
              text: b('√A · √B không âm, bình phương lên bằng A · B, nên **√A · √B = √(A · B)**.', '√A · √B is not negative and its square is A · B, so **√A · √B = √(A · B)**.') },
            { svg: picBlocks, alt: b('Hình vuông gồm 9 ô, mỗi ô có diện tích 100, cạnh là 3 · 10.', 'A square made of 9 blocks, each with area 100; its side is 3 · 10.'),
              text: b('**Tách** để tính nhẩm: √900 = √9 · √100 = 30. Có ba thừa số thì cũng tách như vậy.', '**Split** to work in your head: √900 = √9 · √100 = 30. Three factors split the same way.') },
            { svg: picJoin, alt: b('Hình chữ nhật cạnh √50 và √2 có diện tích bằng 10 ô vuông đơn vị.', 'A rectangle with sides √50 and √2 has the same area as 10 unit squares.'),
              text: b('**Gộp** khi từng căn không ra số nguyên: √2 · √50 = √100 = 10.', '**Join** when neither root is a whole number: √2 · √50 = √100 = 10.') }
          ] },
          { type: 'check', question: { id: 'm9sm-c1', type: 'mcq',
            prompt: b('√5 · √45 bằng bao nhiêu?', 'What is √5 · √45?'),
            options: [
              ok('15', '15', 'Đúng. Từng căn thì dài dòng, gộp lại thì gọn.', 'Right. Each root is messy, but joined they are neat.'),
              no('√50', '√50', 'Con đã cộng hai số dưới dấu căn. Giữa hai căn là dấu gì?', 'You added the two numbers under the roots. Which sign stands between the roots?'),
              no('225', '225', 'Đó là tích 5 · 45. Số này đang nằm dưới dấu căn.', 'That is 5 · 45. This number is still under a root.'),
              no('≈ 14,7', '≈ 14.7', 'Con làm tròn từng căn trước khi nhân nên bị lệch. Thử gộp hai căn trước xem.', 'You rounded each root before multiplying, so the result drifted. Try joining the roots first.')
            ],
            explain: b('√5 · √45 = √(5 · 45) = √225 = 15.', '√5 · √45 = √(5 · 45) = √225 = 15.') } },
          { type: 'chain', title: b('Hai điều phải canh chừng', 'Two things to watch'), items: [
            { svg: picLine, alt: b('Trục số: bên trái số 0 không có căn bậc hai, từ số 0 sang phải thì có.', 'A number line: numbers left of 0 have no square root, 0 and everything to its right do.'),
              text: b('Tách ra thì √A và √B đều phải tính được, nên cần **A ≥ 0 và B ≥ 0**.', 'After splitting, both √A and √B must exist, so we need **A ≥ 0 and B ≥ 0**.') },
            { svg: picAbs, alt: b('Hình vuông gồm 9 ô, mỗi ô có diện tích x², cạnh là 3 · |x|.', 'A square made of 9 blocks, each with area x²; its side is 3 · |x|.'),
              text: b('Có chữ dưới dấu căn thì nhớ √(x²) = |x|. Vậy √(9x²) = √9 · √(x²) = 3|x|.', 'With letters under the root, remember √(x²) = |x|. So √(9x²) = √9 · √(x²) = 3|x|.') }
          ] },
          { type: 'callout', kind: 'myth', text: b('**Ngộ nhận:** cứ tích dương là tách được. √((−4) · (−9)) = √36 thì đúng, nhưng √(−4) không có. Con xét dấu từng thừa số nhé.',
            '**Myth:** a positive product always splits. √((−4) · (−9)) = √36 is fine, but √(−4) does not exist. Check the sign of each factor.') },
          { type: 'callout', kind: 'myth', text: b('**Ngộ nhận:** √(9x²) = 3x. Thử x = −2 thì 3x = −6, mà căn bậc hai số học không bao giờ âm. Phải là 3|x|.',
            '**Myth:** √(9x²) = 3x. Try x = −2: then 3x = −6, but a principal square root is never negative. It has to be 3|x|.') },
          { type: 'chain', title: b('Chia dưới dấu căn', 'Dividing under the root'), items: [
            { svg: picRatio, alt: b('Hình vuông diện tích A cạnh √A và hình vuông diện tích B cạnh √B; (√A : √B)² = A : B.', 'A square with area A and side √A, a square with area B and side √B; (√A : √B)² = A : B.'),
              text: b('Bình phương √A : √B cũng được A : B. Vậy **√(A/B) = √A/√B**.', 'Squaring √A : √B gives A : B in the same way. So **√(A/B) = √A/√B**.') },
            { svg: picGrid, alt: b('Lưới 7 × 7 ô, góc dưới tô 3 × 3 ô: phần tô là 9/49 diện tích, cạnh là 3/7.', 'A 7 by 7 grid with a 3 by 3 corner shaded: 9/49 of the area, 3/7 of the side.'),
              text: b('**Tách** phân số: phần tô chiếm 9/49 diện tích thì cạnh chỉ bằng √9/√49 = 3/7.', '**Split** a fraction: the shaded part is 9/49 of the area, so its side is √9/√49 = 3/7.') },
            { svg: picFit, alt: b('Hình vuông diện tích 50; dọc theo cạnh đáy xếp vừa đúng 5 hình vuông diện tích 2.', 'A square with area 50; exactly 5 squares with area 2 fit along its bottom side.'),
              text: b('**Gộp** thương: √50 : √2 = √25 = 5, nên 5 hình vuông nhỏ xếp vừa khít một cạnh.', '**Join** a quotient: √50 : √2 = √25 = 5, so 5 small squares fit exactly along one side.') },
            { svg: picZero, alt: b('Hai trục số: A lấy cả số 0, còn B bỏ số 0 ra.', 'Two number lines: A may be 0, while 0 is left out for B.'),
              text: b('A được bằng 0. B thì không, vì B là số chia. Điều kiện là **A ≥ 0 và B > 0**.', 'A may be 0. B may not, because we divide by it. The condition is **A ≥ 0 and B > 0**.') }
          ] },
          { type: 'check', question: { id: 'm9sm-c2', type: 'mcq',
            prompt: b('Với những x nào thì tách được √(13/(x + 8)) thành √13/√(x + 8)?', 'For which x can √(13/(x + 8)) be split into √13/√(x + 8)?'),
            options: [
              ok('x > −8', 'x > −8', 'Đúng. Mẫu phải dương hẳn.', 'Right. The denominator has to be strictly positive.'),
              no('x ≥ −8', 'x ≥ −8', 'Con thử thay đúng số −8 vào mẫu xem ra bao nhiêu.', 'Put −8 itself into the denominator and see what you get.'),
              no('x ≠ −8', 'x ≠ −8', 'Con mới lo mẫu khác 0. Thử x = −10, dưới dấu căn là số gì?', 'You only made sure the denominator is not 0. Try x = −10: what is under the root?'),
              no('x > 8', 'x > 8', 'Với x = 1 thì mẫu là √9, vẫn tính được. Con giải lại điều kiện của mẫu nhé.', 'With x = 1 the denominator is √9, which works. Solve the condition again.')
            ],
            explain: b('Số bị chia 13 đã dương. Số chia cần x + 8 > 0, tức là x > −8.', 'The 13 on top is positive already. Below we need x + 8 > 0, so x > −8.') } }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: b('Hai quy tắc tách căn của tích và thương kèm điều kiện; √(A²) = |A|; √(a + b) khác √a + √b.', 'The product and quotient rules with their conditions; √(A²) = |A|; √(a + b) is not √a + √b.'),
          caption: b('Nhân, chia thì tách được. Cộng, trừ thì không.', 'Products and quotients split. Sums and differences do not.') },
        keyPoints: [
          { svg: picBlocks, alt: b('9 ô diện tích 100 ghép thành hình vuông cạnh 3 · 10.', '9 blocks of area 100 make a square with side 3 · 10.'), text: b('√(A·B) = √A·√B khi A ≥ 0 và B ≥ 0.', '√(A·B) = √A·√B when A ≥ 0 and B ≥ 0.') },
          { svg: picJoin, alt: b('Hình chữ nhật √50 × √2 rộng bằng 10 ô đơn vị.', 'A √50 by √2 rectangle has the area of 10 unit squares.'), text: b('Hai căn đều không gọn thì gộp lại trước rồi tính.', 'When both roots are messy, join them first.') },
          { svg: picGrid, alt: b('Phần tô 9/49 diện tích có cạnh bằng 3/7.', 'A part with 9/49 of the area has 3/7 of the side.'), text: b('√(A/B) = √A/√B khi A ≥ 0 và B > 0.', '√(A/B) = √A/√B when A ≥ 0 and B > 0.') },
          { svg: picNeg, alt: b('√((−4) · (−9)) = √36 tính được, √(−4) · √(−9) thì không.', '√((−4) · (−9)) = √36 works, √(−4) · √(−9) does not.'), text: b('Hai số đều âm thì nhân, chia trước, đừng tách.', 'Two negative numbers: multiply or divide first, never split.') },
          { svg: picAbs, alt: b('9 ô diện tích x² ghép thành hình vuông cạnh 3 · |x|.', '9 blocks of area x² make a square with side 3 · |x|.'), text: b('Có chữ dưới dấu căn: √(A²) = |A|, rồi xét dấu.', 'Letters under the root: √(A²) = |A|, then check the sign.') }
        ],
        links: [
          { lesson: 'm9-square-roots', note: b('Bài trước cho con √(A²) = |A| và điều kiện để √A xác định. Bài này dùng cả hai mỗi lần tách căn.', 'The last lesson gave you √(A²) = |A| and the condition for √A to exist. Here you use both every time you split a root.') },
          { lesson: 'm8-pythagoras', note: b('Định lí Pythagore hay cho ra cạnh dài √5 hay √20. Nhờ quy tắc bài này, con nhân chia các cạnh đó mà không phải làm tròn.', 'The Pythagorean theorem often gives sides like √5 or √20. With these rules you can multiply and divide them without rounding.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm9sm-p1', type: 'mcq', kind: 'find-error',
            prompt: b('Nam bảo: “Hễ tính được √(x(x − 5)) thì tách được thành √x · √(x − 5).” Số nào cho thấy Nam sai?', 'Nam says: “Whenever √(x(x − 5)) can be worked out, it splits into √x · √(x − 5).” Which number proves Nam wrong?'),
            options: [
              ok('x = −3', 'x = −3', 'Đúng. Tích là 24 nên vế trái tính được, còn √(−3) thì không có.', 'Right. The product is 24, so the left side works, but √(−3) does not exist.'),
              no('x = 5', 'x = 5', 'Con thay vào cả hai vế: vế nào cũng ra 0. Vậy Nam vẫn đúng ở số này.', 'Put it into both sides: each gives 0. So Nam is still right here.'),
              no('x = 12', 'x = 12', 'Cả 12 và 7 đều dương, tách bình thường.', 'Both 12 and 7 are positive, so it splits as usual.'),
              no('x = 2', 'x = 2', 'Lúc này tích là 2 · (−3), vế trái cũng không tính được. Nam chỉ nói về lúc tính được.', 'Now the product is 2 · (−3), so the left side fails too. Nam only talks about cases where it works.')
            ],
            explain: b('Với x = −3, tích (−3) · (−8) = 24 dương nhưng cả hai thừa số đều âm. Tách ra thì gặp căn của số âm.', 'For x = −3 the product (−3) · (−8) = 24 is positive, but both factors are negative. Splitting gives roots of negative numbers.') },

          { id: 'm9sm-p2', type: 'numeric', kind: 'compute',
            prompt: b('Không dùng máy tính, con tính √(0,25 · 64).', 'Without a calculator, work out √(0.25 · 64).'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 16, feedback: b('Con mới nhân hai số dưới dấu căn. Còn dấu căn ở ngoài nữa.', 'You multiplied the two numbers. The root is still waiting.') },
              { value: 40, feedback: b('Con xem lại √0,25. Thử lấy 5 · 5 xem có ra 0,25 không.', 'Look at √0.25 again. Does 5 · 5 give 0.25?') },
              { value: 8.5, feedback: b('Con đã cộng hai căn. Dưới dấu căn là phép nhân cơ mà.', 'You added the two roots. It is a product under the root.') }
            ],
            wrongFeedback: b('Con tách thành hai căn. Số nào nhân với chính nó thì ra 0,25?', 'Split it into two roots. Which number times itself gives 0.25?'),
            explain: b('√(0,25 · 64) = √0,25 · √64 = 0,5 · 8, tức là 4.', '√(0.25 · 64) = √0.25 · √64 = 0.5 · 8, which is 4.') },

          { id: 'm9sm-p3', type: 'mcq', kind: 'what-if',
            prompt: b('Cho a < 0 và b ≥ 0. Rút gọn √(121a²b²) thì được biểu thức nào?', 'Let a < 0 and b ≥ 0. What does √(121a²b²) simplify to?'),
            options: [
              ok('−11ab', '−11ab', 'Đúng. Dấu trừ ở đây làm cho kết quả không âm.', 'Right. The minus sign here is what keeps the result non-negative.'),
              no('11ab', '11ab', 'Thử a = −1, b = 1 thì biểu thức này ra số âm. Căn có âm được không?', 'Try a = −1, b = 1: this comes out negative. Can a root be negative?'),
              no('−121ab', '−121ab', 'Con lo đúng phần dấu, nhưng còn số 121 thì chưa lấy căn.', 'You took care of the sign, but the 121 has not been rooted yet.'),
              no('Không xác định', 'Undefined', 'a âm nhưng a² thì sao? Con xét dấu của cả biểu thức dưới dấu căn.', 'a is negative, but what about a²? Check the sign of everything under the root.')
            ],
            explain: b('√(121a²b²) = 11 · |a| · |b|. Vì a < 0 nên |a| = −a, còn |b| = b. Kết quả là −11ab.', '√(121a²b²) = 11 · |a| · |b|. Since a < 0, |a| = −a, while |b| = b. The result is −11ab.') },

          { id: 'm9sm-p4', type: 'numeric', kind: 'compute',
            prompt: b('Tính √7,2 : √0,2.', 'Work out √7.2 : √0.2.'),
            answer: 6, tolerance: 0,
            commonErrors: [
              { value: 36, feedback: b('Đó là thương 7,2 : 0,2. Số này còn nằm dưới dấu căn.', 'That is 7.2 : 0.2. It is still under the root.') },
              { value: 0.6, feedback: b('Con xem lại dấu phẩy khi chia 7,2 cho 0,2.', 'Check the decimal point when you divide 7.2 by 0.2.') },
              { value: 18, feedback: b('Con đã chia đôi. Lấy căn là tìm số nhân với chính nó.', 'You halved it. Taking a root means finding a number that multiplies by itself.') }
            ],
            wrongFeedback: b('Từng căn đều không gọn. Con gộp thành căn của một thương trước đã.', 'Each root is messy. Join them into the root of one quotient first.'),
            explain: b('√7,2 : √0,2 = √(7,2 : 0,2) = √36 = 6.', '√7.2 : √0.2 = √(7.2 : 0.2) = √36 = 6.') },

          { id: 'm9sm-p5', type: 'mcq', kind: 'find-error',
            prompt: b('Minh tính √8,1 = √(81/10) = √81/√10 = 9/10 = 0,9. Minh sai ở bước nào?', 'Minh writes √8.1 = √(81/10) = √81/√10 = 9/10 = 0.9. Which step is wrong?'),
            options: [
              ok('Thay √10 bằng 10', 'Replacing √10 with 10', 'Đúng. Tử đã lấy căn mà mẫu thì chưa.', 'Right. The top was rooted but the bottom was not.'),
              no('Viết 8,1 thành 81/10', 'Writing 8.1 as 81/10', '81 chia cho 10 đúng là 8,1. Bước này ổn.', '81 divided by 10 is 8.1. This step is fine.'),
              no('Tách √(81/10) thành √81/√10', 'Splitting √(81/10) into √81/√10', 'Số trên không âm, số dưới dương. Đủ điều kiện để tách rồi.', 'The top is not negative and the bottom is positive. The condition holds.'),
              no('Không sai ở đâu', 'No step is wrong', 'Con thử lại: 0,9 · 0,9 mới được 0,81, kém xa 8,1.', 'Check: 0.9 · 0.9 is only 0.81, far below 8.1.')
            ],
            explain: b('√81/√10 = 9/√10, khoảng 2,85. Muốn khai căn gọn thì mẫu phải là số chính phương như 100, không phải 10.', '√81/√10 = 9/√10, about 2.85. For a neat root the denominator must be a perfect square such as 100, not 10.') },

          { id: 'm9sm-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picTri, alt: b('Tam giác vuông có hai cạnh góc vuông √7 và √63, diện tích chưa biết.', 'A right triangle with legs √7 and √63; its area is unknown.') },
            prompt: b('Ở lớp 8 con hay gặp cạnh có dấu căn. Một tam giác vuông có hai cạnh góc vuông √7 cm và √63 cm. Diện tích là bao nhiêu?', 'In grade 8 you often met sides with roots. A right triangle has legs √7 cm and √63 cm. What is its area?'),
            options: [
              ok('10,5 cm²', '10.5 cm²', 'Đúng. Hai cạnh là số vô tỉ mà diện tích tính được đúng, không phải làm tròn.', 'Right. Both sides are irrational, yet the area is exact, with no rounding.'),
              no('21 cm²', '21 cm²', 'Con đang tính cả hình chữ nhật. Tam giác chiếm bao nhiêu phần?', 'That is the whole rectangle. How much of it is the triangle?'),
              no('35 cm²', '35 cm²', 'Con đã cộng 7 với 63. Diện tích cần nhân hai cạnh với nhau.', 'You added 7 and 63. An area needs the two sides multiplied.'),
              no('220,5 cm²', '220.5 cm²', 'Con nhân 7 với 63 mà bỏ mất dấu căn. Cạnh dài √7 cm, không phải 7 cm.', 'You multiplied 7 by 63 and lost the roots. The side is √7 cm, not 7 cm.')
            ],
            explain: b('S = √7 · √63 : 2 = √441 : 2 = 21 : 2 = 10,5 (cm²).', 'S = √7 · √63 : 2 = √441 : 2 = 21 : 2 = 10.5 (cm²).') },

          { id: 'm9sm-p7', type: 'classify', kind: 'explain',
            prompt: b('Giữ nguyên các số như đã viết. Biểu thức nào tách được thành hai dấu căn theo quy tắc nhân hoặc chia? Xếp vào đúng ô.', 'Keep the numbers as they are written. Which expressions split into two roots by the product or quotient rule? Sort them.'),
            buckets: [
              { id: 'yes', label: b('Tách được', 'Can split') },
              { id: 'no', label: b('Không tách được', 'Cannot split') }
            ],
            items: [
              { text: b('√(7 · 11)'), bucket: 'yes', feedback: b('7 và 11 đều dương. Không là số chính phương vẫn tách được, chỉ là không gọn hơn.', '7 and 11 are positive. They need not be perfect squares; it just does not get neater.') },
              { text: b('√(0/5)'), bucket: 'yes', feedback: b('Số bị chia được bằng 0, miễn là số chia dương.', 'The top may be 0 as long as the bottom is positive.') },
              { text: b('√((−6)² · 3)'), bucket: 'yes', feedback: b('Thừa số ở đây là (−6)², một số dương.', 'The factor here is (−6)², which is positive.') },
              { text: b('√((−8) · (−2))'), bucket: 'no', feedback: b('Tích dương nhưng từng thừa số đều âm.', 'The product is positive, but each factor is negative.') },
              { text: b('√(100 − 36)'), bucket: 'no', feedback: b('Đây là phép trừ. √64 là 8, còn 10 − 6 thì không phải 8.', 'This is a difference. √64 is 8, while 10 − 6 is not 8.') },
              { text: b('√((−12)/(−3))'), bucket: 'no', feedback: b('Thương dương nhưng cả hai số đều âm. Con chia trước rồi mới lấy căn.', 'The quotient is positive, but both numbers are negative. Divide first, then take the root.') }
            ],
            explain: b('Con hỏi hai câu: đây có phải phép nhân hay phép chia không, và từng số có đủ điều kiện về dấu không.', 'Ask two things: is it a product or a quotient, and does each number meet the sign condition?') }
        ]
      },

      apply: {
        intro: b('Nhiều công thức ngoài đời có dấu căn. Tách hay gộp đúng lúc thì con tính nhẩm được, rồi mới quyết định nên làm gì.', 'Many real formulas have a square root. Split or join at the right moment and you can work in your head, then decide what to do.'),
        figure: { svg: picSkid, alt: b('Ô tô dừng ở cuối vết phanh dài 25 m, cạnh biển tốc độ tối đa 60.', 'A car stopped at the end of a 25 m skid mark, beside a speed limit sign of 60.') },
        questions: [
          { id: 'm9sm-a1', type: 'mcq', kind: 'real-world',
            prompt: b('Giả sử xe để lại vết phanh dài s mét thì lúc bắt đầu phanh xe chạy √(16 · s) m/s. Vết phanh dài 25 m, đường cho chạy tối đa 60 km/h. Con kết luận gì?', 'Suppose a car that leaves a skid mark of s metres was going √(16 · s) m/s when it started to brake. The mark is 25 m long and the limit is 60 km/h. What do you conclude?'),
            options: [
              ok('20 m/s, xe chạy quá tốc độ', '20 m/s, the car was speeding', 'Đúng. Con đã đổi sang cùng đơn vị rồi mới so.', 'Right. You changed to the same unit before comparing.'),
              no('20 m/s, xe chạy đúng luật', '20 m/s, within the limit', 'Con đang so m/s với km/h. Đổi về cùng đơn vị rồi so lại nhé.', 'You are comparing m/s with km/h. Use the same unit, then compare again.'),
              no('9 m/s, xe chạy đúng luật', '9 m/s, within the limit', 'Con đã cộng hai căn. Trong công thức là dấu nhân.', 'You added the two roots. The formula has a times sign.'),
              no('200 m/s, xe chạy quá tốc độ', '200 m/s, the car was speeding', 'Con đã chia đôi 400. Mà 200 m/s là hơn 700 km/h, ô tô nào chạy được vậy?', 'You halved 400. And 200 m/s is over 700 km/h. Which car can do that?')
            ],
            explain: b('√(16 · 25) = √16 · √25, tức 4 · 5, được 20 m/s. Đổi ra 20 · 3,6 = 72 km/h, cao hơn 60 km/h.', '√(16 · 25) = √16 · √25, that is 4 · 5, or 20 m/s. In km/h: 20 · 3.6 = 72, which is above 60 km/h.') },

          { id: 'm9sm-a2', type: 'numeric', kind: 'real-world',
            prompt: b('Bác Tư dùng vừa hết một cuộn lưới để quây kín bồn hoa hình vuông rộng 5 m². Muốn quây kín mảnh vườn hình vuông rộng 80 m², bác cần mấy cuộn như thế?', 'One roll of netting goes exactly around a square flower bed of 5 m². How many such rolls are needed to go around a square garden of 80 m²?'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 16, feedback: b('Diện tích gấp bấy nhiêu lần, nhưng lưới chỉ chạy theo cạnh.', 'The area is that many times as big, but the netting only runs along the sides.') },
              { value: 8, feedback: b('Con đã chia đôi tỉ số diện tích. Lưới dài theo cạnh, mà cạnh là căn của diện tích.', 'You halved the ratio of the areas. The netting follows the side, and the side is the root of the area.') }
            ],
            wrongFeedback: b('Lưới dài theo cạnh. Con tìm xem cạnh vườn gấp mấy lần cạnh bồn hoa.', 'The netting follows the sides. Find how many times as long the garden side is.'),
            explain: b('Cạnh vườn so với cạnh bồn hoa là √80 : √5 = √16, tức là gấp 4. Chu vi cũng gấp 4 nên cần 4 cuộn.', 'Garden side to flower bed side is √80 : √5 = √16, so 4 times. The perimeter is 4 times too, so 4 rolls.') },

          { id: 'm9sm-a3', type: 'mcq', kind: 'real-world',
            figure: { svg: picCake, alt: b('Bánh tròn đường kính 24 cm chia đều làm 4 phần; bánh cho 9 người chưa biết đường kính.', 'A round cake 24 cm across, cut into 4 equal pieces; the width of the cake for 9 people is unknown.') },
            prompt: b('Khuôn tròn đường kính 24 cm làm bánh vừa đủ 4 người. Hôm nay có 9 người, bánh vẫn dày như cũ, mỗi người vẫn ăn phần bằng vậy. Con chọn khuôn nào?', 'A round pan 24 cm across makes a cake for exactly 4 people. Today there are 9, the cake is just as thick and each piece just as big. Which pan do you pick?'),
            options: [
              ok('36 cm', '36 cm', 'Đúng. Đường kính đi theo căn của diện tích.', 'Right. The diameter follows the root of the area.'),
              no('54 cm', '54 cm', 'Con nhân đường kính với 9/4. Khuôn này làm ra bánh cho hơn 20 người.', 'You multiplied the diameter by 9/4. That pan makes a cake for more than 20 people.'),
              no('29 cm', '29 cm', 'Con thêm 1 cm cho mỗi người. Khuôn này chưa đủ cho 6 người.', 'You added 1 cm per person. That pan is not even enough for 6 people.'),
              no('48 cm', '48 cm', 'Đường kính gấp đôi thì diện tích gấp mấy? Con thử tính số người ăn.', 'Double the diameter: how many times the area is that? Work out how many people it feeds.')
            ],
            explain: b('Diện tích bánh phải bằng 9/4 bánh cũ. Đường kính bằng √(9/4) = 3/2 đường kính cũ, tức 24 · 3/2 = 36 (cm).', 'The cake must have 9/4 of the old area. Its diameter is √(9/4) = 3/2 of the old one: 24 · 3/2 = 36 (cm).') }
        ],
        mission: b('Trên giấy kẻ ô, con vẽ một hình chữ nhật 3 × 12 ô. Tính cạnh hình vuông có cùng diện tích rồi vẽ ra. Sau đó cắt hình chữ nhật thành hai mảnh, xếp lên hình vuông xem có vừa khít không.',
          'On squared paper, draw a rectangle of 3 by 12 squares. Work out the side of the square with the same area and draw it. Then cut the rectangle into two pieces and lay them on the square. Do they fit exactly?')
      },

      review: {
        cards: [
          { id: 'm9sm-r1', front: { vi: 'Quy tắc khai căn bậc hai của một tích là gì?', en: 'What is the product rule for square roots?' },
            back: { vi: 'Với A ≥ 0, B ≥ 0: √(A · B) = √A · √B.', en: 'For A ≥ 0, B ≥ 0: √(A · B) = √A · √B.' } },
          { id: 'm9sm-r2', front: { vi: 'Quy tắc khai căn bậc hai của một thương là gì?', en: 'What is the quotient rule for square roots?' },
            back: { vi: 'Với A ≥ 0, B > 0: √(A / B) = √A / √B.', en: 'For A ≥ 0, B > 0: √(A / B) = √A / √B.' } },
          { id: 'm9sm-r3', front: { vi: 'Vì sao không viết √((−4) · (−9)) = √(−4) · √(−9)?', en: 'Why cannot we write √((−4) · (−9)) = √(−4) · √(−9)?' },
            back: { vi: 'Vì số âm không có căn bậc hai; phải tính tích trước được √36 = 6.', en: 'Because negative numbers have no real square root; multiply first to get √36 = 6.' } },
          { id: 'm9sm-r4', front: { vi: 'Trong quy tắc thương, vì sao điều kiện là B > 0 chứ không phải B ≥ 0?', en: 'In the quotient rule, why must B > 0 rather than B ≥ 0?' },
            back: { vi: 'Vì B nằm ở mẫu số, nên B không thể bằng 0.', en: 'Because B is in the denominator and cannot be 0.' } },
          { id: 'm9sm-r5', front: { vi: 'Tính nhanh √2 · √8 và √50 : √2 bằng cách nào?', en: 'How do you quickly compute √2 · √8 and √50 : √2?' },
            back: { vi: 'Gộp dưới một dấu căn: √(2 · 8) = √16 = 4 và √(50 : 2) = √25 = 5.', en: 'Join under one root: √(2 · 8) = √16 = 4 and √(50 : 2) = √25 = 5.' } },
          { id: 'm9sm-r6', front: { vi: 'Rút gọn √(9x²y²) với x ≥ 0, y < 0.', en: 'Simplify √(9x²y²) for x ≥ 0, y < 0.' },
            back: { vi: '3|x|·|y| = 3x(−y) = −3xy.', en: '3|x|·|y| = 3x(−y) = −3xy.' } },
          { id: 'm9sm-r7', front: { vi: 'Quy tắc tách căn có dùng được cho phép cộng không?', en: 'Does the splitting rule work for addition?' },
            back: { vi: 'Không! √(a + b) ≠ √a + √b khi a, b > 0.', en: 'No! √(a + b) ≠ √a + √b when a, b > 0.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
