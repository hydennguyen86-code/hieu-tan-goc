/* m9-sqrt-mul-div - Khai căn bậc hai với phép nhân và phép chia (Toán 9 KNTT, Chương III, Bài 8).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 49-53) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#bfdbfe', orange: '#fed7aa', green: '#bbf7d0', purple: '#ddd6fe', yellow: '#fef3c7', grey: '#f1f5f9' };
  var M = '−';

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function dot(x, y, color, r, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 7) + '" fill="' + color + '" stroke="#fff" stroke-width="2"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l18,18 M' + (x + 18) + ',' + y + ' l-18,18" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + (y + 9) + ' l6,7 l12,-14" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* Hook figure: rectangle 4 m × 9 m (u = 14 px -> 126 × 56) next to a square of the same area (6 × 6 -> 84 × 84) with side ? m */
  var figHook = card(
    '<rect class="rect-plot" data-w="9" data-h="4" x="28" y="88" width="126" height="56" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(91, 122, '4 × 9 m²', BLUE, 19) + F(91, 168, '9 m', BLUE, 18) + F(18, 122, '4', BLUE, 18, 'end') +
    arrow(164, 116, 206, 116, PURPLE, 3.5) +
    '<rect class="sq-plot" data-side="6" x="218" y="74" width="84" height="84" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    F(260, 122, 'S = ?', PURPLE, 20) + F(260, 182, '? m', PURPLE, 21) +
    B(200, 32, 'Cùng diện tích', 'Same area', 19, INK), 220);

  /* Why chain 1.1: rectangle 4 × 9 reshaped into 6 × 6 square (same scale u = 13 px) */
  var picRectToSq = card(
    '<rect x="24" y="64" width="117" height="52" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(82, 96, '4 × 9 = 36', BLUE, 18) + F(82, 138, '√(4 · 9) = 6', BLUE, 18) +
    arrow(152, 90, 196, 90, PURPLE, 3.5) +
    '<rect x="208" y="51" width="78" height="78" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(247, 96, '6 × 6', GREEN, 20) + F(247, 152, '√4 · √9 = 2 · 3', GREEN, 18) +
    F(200, 198, '√(A · B) = √A · √B   (A ≥ 0, B ≥ 0)', PURPLE, 18), 220);

  /* Why chain 1.2: number line 0..5 (u = 64 px, x0 = 40) showing √2, √8, and √2 · √8 = √16 = 4 */
  var X0_NL = 40, U_NL = 64, Y_NL = 112;
  var xR2 = X0_NL + U_NL * Math.SQRT2, xR8 = X0_NL + U_NL * Math.sqrt(8), x4 = X0_NL + U_NL * 4;
  var picJoinMul = (function () {
    var s = F(200, 34, '√2 · √8 = √(2 · 8) = √16 = 4', PURPLE, 20);
    s += seg(X0_NL - 10, Y_NL, X0_NL + 5 * U_NL + 14, Y_NL, INK, 3) +
      '<path d="M' + (X0_NL + 5 * U_NL + 20) + ',' + Y_NL + ' l-10,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = 0; v <= 5; v++) {
      s += seg(X0_NL + v * U_NL, Y_NL - 7, X0_NL + v * U_NL, Y_NL + 7, INK, 2.5) +
        F(X0_NL + v * U_NL, Y_NL + 28, String(v), MUTED, 18);
    }
    s += dot(xR2, Y_NL, BLUE, 7, 'pt') + F(xR2, Y_NL - 18, '√2', BLUE, 18) +
      dot(xR8, Y_NL, ORANGE, 7, 'pt') + F(xR8, Y_NL - 18, '√8', ORANGE, 18) +
      dot(x4, Y_NL, GREEN, 8, 'pt') + F(x4, Y_NL - 18, '√16 = 4', GREEN, 19) +
      B(200, 178, 'Gộp căn giúp ra ngay số nguyên', 'Joining roots gives a whole number', 18, GREEN);
    return card(s, 225);
  })();

  /* Why chain 1.3: negative trap √((−4)·(−9)) vs √(−4)·√(−9) */
  var picNegTrap = card(
    F(176, 54, '√((' + M + '4)·(' + M + '9)) = √36 = 6', GREEN, 20) + tick(346, 36) +
    F(176, 114, '√(' + M + '4) · √(' + M + '9) = ?', RED, 20) + cross(346, 96) +
    B(200, 164, 'Phải có A ≥ 0 và B ≥ 0 mới tách được', 'Need A ≥ 0 and B ≥ 0 before splitting', 18, RED), 220);

  /* Why chain 2.1: quotient rule both ways */
  var picDivRule = card(
    '<rect x="18" y="22" width="174" height="106" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(105, 62, '√(9 / 16)', BLUE, 21) + F(105, 102, '= √9 / √16 = 3/4', INK, 18) +
    '<rect x="208" y="22" width="174" height="106" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(295, 62, '√50 : √2', GREEN, 21) + F(295, 102, '= √(50 : 2) = 5', INK, 18) +
    F(200, 164, '√(A / B) = √A / √B', PURPLE, 22) +
    B(200, 192, 'Điều kiện: A ≥ 0 và B > 0', 'Condition: A ≥ 0 and B > 0', 18, INK), 232);

  /* Why chain 2.2: why B > 0 (not B ≥ 0) */
  var picDivZero = card(
    F(176, 62, '√9 / √0', RED, 26) + cross(270, 42) +
    B(200, 120, 'Mẫu số không được bằng 0', 'Denominator cannot be 0', 19, RED) +
    F(200, 182, 'A ≥ 0,   B > 0', GREEN, 24), 215);

  /* Summary concept map (480 × 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="215" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="50" y="10" width="380" height="72" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'KHAI CĂN TÍCH & THƯƠNG', 'ROOTS OF PRODUCTS & QUOTIENTS', { size: 21, weight: 800, fill: '#4c1d95' });
    s += cell(10, 98, BLUE) + F(122, 146, '√(A · B) = √A · √B', BLUE, 20) +
      F(122, 186, '√(4 · 9) = 2 · 3 = 6', INK, 18) + F(122, 222, '√2 · √8 = √16 = 4', GREEN, 18) +
      B(122, 262, 'Tách hoặc gộp tích', 'Split or join products', 18, INK);
    s += cell(245, 98, GREEN) + F(357, 146, '√(A / B) = √A / √B', GREEN, 20) +
      F(357, 186, '√(9 / 25) = 3 / 5', INK, 18) + F(357, 222, '√50 : √2 = √25 = 5', BLUE, 18) +
      B(357, 262, 'Tách hoặc gộp thương', 'Split or join quotients', 18, INK);
    s += cell(10, 328, ORANGE) + F(122, 376, 'A ≥ 0,  B ≥ 0', ORANGE, 22) +
      B(122, 412, 'Với phép nhân', 'For multiplication', 18, INK) +
      F(122, 466, 'A ≥ 0,  B > 0', RED, 22) +
      B(122, 500, 'Với phép chia', 'For division', 18, INK);
    s += cell(245, 328, PURPLE) + F(357, 376, '√(A² · B²) = |A| · |B|', PURPLE, 19) +
      F(357, 424, 'a ≥ 0, b < 0:', MUTED, 18) +
      F(357, 464, '√(4a²b²) = ' + M + '2ab', INK, 20) +
      B(357, 500, 'Nhớ trị tuyệt đối', 'Keep absolute value', 18, INK);
    s += '<rect x="40" y="558" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(58, 573) + F(252, 590, '√(a + b) ≠ √a + √b', RED, 22);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpMul = card(F(200, 68, '√(A · B) = √A · √B', BLUE, 26) + F(200, 122, '√(0,25 · 64) = 0,5 · 8 = 4', INK, 20) +
    B(200, 168, 'Điều kiện: A ≥ 0, B ≥ 0', 'Condition: A ≥ 0, B ≥ 0', 18, MUTED), 215);
  var kpJoin = card(F(200, 68, '√A · √B = √(A · B)', GREEN, 26) + F(200, 122, '√2 · √8 = √16 = 4', INK, 22) +
    B(200, 168, 'Gộp căn khi tích là số chính phương', 'Join when the product is a square', 18, MUTED), 215);
  var kpDiv = card(F(200, 68, '√(A / B) = √A / √B', PURPLE, 26) + F(200, 122, '√50 : √2 = √25 = 5', INK, 22) +
    B(200, 168, 'Điều kiện: A ≥ 0, B > 0', 'Condition: A ≥ 0, B > 0', 18, MUTED), 215);
  var kpCond = card(F(168, 68, '√((' + M + '4)·(' + M + '9)) = √(' + M + '4)·√(' + M + '9)', RED, 18) + cross(354, 48) +
    B(200, 146, 'Không tách khi thừa số âm', 'Never split negative factors', 19, RED), 215);
  var kpVar = card(F(200, 68, '√(25a²b²) = 5|a|·|b|', PURPLE, 24) +
    B(200, 144, 'Kiểm tra dấu của biến trước khi bỏ | |', 'Check variable signs before dropping | |', 18, INK), 215);

  /* Practice connect figure: right triangle with legs √6 cm and √24 cm (links Grade 8 area & Grade 9 root product) */
  var picConnectTri = card(
    '<polygon points="64,172 204,172 64,68" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<rect x="64" y="156" width="16" height="16" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' +
    F(44, 124, '√6', BLUE, 20, 'end') + F(134, 198, '√24', BLUE, 20) +
    B(304, 72, 'Tam giác vuông', 'Right triangle', 19, INK) +
    F(304, 130, 'S = ½ · a · b', PURPLE, 21) +
    B(304, 174, 'S = ? cm²', 'S = ? cm²', 19, GREEN), 220);

  /* Apply figure: rectangular lawn 16 m × 25 m vs square lawn of equal area */
  var figApply = card(
    '<rect x="24" y="72" width="140" height="90" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(94, 122, '16 × 25 m²', GREEN, 18) + F(94, 186, '25 m', GREEN, 18) +
    arrow(174, 117, 214, 117, PURPLE, 3.5) +
    '<rect x="226" y="61" width="112" height="112" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    F(282, 122, 'S = 16 · 25', PURPLE, 18) + F(282, 196, '? m', PURPLE, 20) +
    B(200, 32, 'Sân hình chữ nhật → hình vuông', 'Rectangle → equal-area square', 18, INK), 220);

  KL.registerLesson({
    id: 'm9-sqrt-mul-div',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao √(4 · 9) tách được thành √4 · √9 mà √(4 + 9) thì không, và điều kiện A ≥ 0, B ≥ 0 dùng để tránh bẫy gì?',
      en: 'Why does √(4 · 9) split into √4 · √9 while √(4 + 9) does not, and what trap does A ≥ 0, B ≥ 0 prevent?'
    },

    terms: [
      { vi: 'phép khai căn bậc hai', en: 'taking a square root', note: { vi: 'phép tìm căn bậc hai số học của một số hay biểu thức không âm', en: 'finding the principal square root of a non-negative number or expression' } },
      { vi: 'khai căn của một tích', en: 'square root of a product', note: { vi: '√(A · B) = √A · √B với A ≥ 0, B ≥ 0', en: '√(A · B) = √A · √B for A ≥ 0, B ≥ 0' } },
      { vi: 'khai căn của một thương', en: 'square root of a quotient', note: { vi: '√(A / B) = √A / √B với A ≥ 0, B > 0', en: '√(A / B) = √A / √B for A ≥ 0, B > 0' } }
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
        scenario: {
          vi: 'Một luống hoa hình chữ nhật dài 9 m, rộng 4 m. Bác bảo vệ muốn đổi sang một luống hình vuông có cùng diện tích.',
          en: 'A rectangular flowerbed is 9 m long and 4 m wide. The caretaker wants a square flowerbed with the exact same area.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hình chữ nhật 4 m × 9 m và hình vuông nét đứt cùng diện tích có cạnh ghi dấu hỏi.', en: 'A 4 m by 9 m rectangle and a dashed square of equal area with its side marked ? m.' }
        },
        prompt: { vi: 'Cạnh của luống hoa hình vuông dài bao nhiêu mét?', en: 'How long is each side of the square flowerbed?' },
        options: [
          { text: { vi: '6 m', en: '6 m' } },
          { text: { vi: '6,5 m', en: '6.5 m' } },
          { text: { vi: '13 m', en: '13 m' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đáp án là 6 m. Diện tích là 4 · 9 = 36 m² nên cạnh là √36 = 6 m. Thú vị hơn: √4 = 2 và √9 = 3, mà 2 · 3 cũng đúng bằng 6! Với phép nhân, ta có thể khai căn từng thừa số không âm rồi nhân lại.',
          en: 'It is 6 m. The area is 4 × 9 = 36 m², so the side is √36 = 6 m. Notice that √4 = 2 and √9 = 3, and 2 × 3 is also 6! With multiplication, you can take the root of each non-negative factor first.'
        }
      },

      explore: {
        intro: {
          vi: 'Thử chọn hai số a, b và đổi giữa phép nhân (×) với phép chia (:). Quan sát hai vế có luôn bằng nhau không, rồi bấm nút "Thử số âm" để xem điều gì xảy ra.',
          en: 'Pick two numbers a and b, and switch between multiplication (×) and division (:). Watch whether both sides match, then press "Try negatives" to see what breaks.'
        },
        widget: 'm9-sqrt-mul-div/root-calc',
        tasks: [
          { id: 'mul-split', auto: true, text: { vi: 'Ở phép nhân, chọn hai số chính phương (ví dụ a = 4, b = 9) để kiểm tra √(a · b) = √a · √b.', en: 'In multiplication mode, pick two perfect squares (e.g. a = 4, b = 9) to check √(a · b) = √a · √b.' } },
          { id: 'mul-join', auto: true, text: { vi: 'Chọn hai số không chính phương (ví dụ a = 2, b = 8) để thấy gộp căn tạo ra số nguyên.', en: 'Pick two non-squares (e.g. a = 2, b = 8) to see joining roots produce a whole number.' } },
          { id: 'div-rule', auto: true, text: { vi: 'Chuyển sang phép chia (:) và thử một cặp số (ví dụ a = 50, b = 2).', en: 'Switch to division (:) and test a pair (e.g. a = 50, b = 2).' } },
          { id: 'neg-trap', auto: true, text: { vi: 'Bấm nút "Thử số âm" và xem vế nào vẫn tính được, vế nào bị lỗi.', en: 'Press "Try negatives" and see which side still works and which side fails.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Ở bài trước, ta biết √(a + b) không tách thành √a + √b. Nhưng với phép nhân và phép chia các biểu thức không âm, dấu căn lại tách và gộp rất gọn.',
            en: 'In the last lesson we saw √(a + b) cannot split into √a + √b. With products and quotients of non-negative terms, however, square roots split and join cleanly.'
          } },
          { type: 'chain', title: { vi: 'Khai căn bậc hai và phép nhân', en: 'Square roots and multiplication' }, items: [
            { svg: picRectToSq, alt: { vi: 'Hình chữ nhật 4 × 9 đổi thành hình vuông 6 × 6. √(4 · 9) = √4 · √9 = 6.', en: 'A 4 by 9 rectangle reshaped into a 6 by 6 square. √(4 · 9) = √4 · √9 = 6.' },
              text: { vi: 'Với A, B ≥ 0: (√A·√B)² = A·B, nên **√(A·B) = √A·√B**.', en: 'For A, B ≥ 0: (√A·√B)² = A·B, so **√(A·B) = √A·√B**.' } },
            { svg: picJoinMul, alt: { vi: 'Trục số từ 0 đến 5 đánh dấu √2, √8 và tích của chúng √16 = 4.', en: 'Number line 0 to 5 marking √2, √8, and their product √16 = 4.' },
              text: { vi: 'Dùng chiều ngược lại khi nhân hai căn lẻ: √2 · √8 = √(2 · 8) = √16 = 4.', en: 'Use it in reverse to multiply roots: √2 · √8 = √(2 · 8) = √16 = 4.' } },
            { svg: picNegTrap, alt: { vi: '√((−4)·(−9)) = 6 đúng, còn √(−4)·√(−9) bị gạch đỏ vì số âm không có căn bậc hai.', en: '√((−4)·(−9)) = 6 is valid, while √(−4)·√(−9) is crossed out because negatives have no square root.' },
              text: { vi: 'Không được quên điều kiện A ≥ 0, B ≥ 0: √((−4)·(−9)) = 6, nhưng √(−4) không tồn tại.', en: 'Never drop A ≥ 0, B ≥ 0: √((−4)·(−9)) = 6, yet √(−4) does not exist.' } }
          ] },
          { type: 'check', question: { id: 'm9sm-c1', type: 'mcq',
            prompt: { vi: 'Giá trị của √2 · √18 bằng bao nhiêu?', en: 'What is the value of √2 · √18?' },
            options: [
              { text: { vi: '6', en: '6' }, correct: true, feedback: { vi: 'Đúng rồi! Gộp căn: √2 · √18 = √(2 · 18) = √36 = 6.', en: 'Right! Join the roots: √2 · √18 = √(2 · 18) = √36 = 6.' } },
              { text: { vi: '√20', en: '√20' }, feedback: { vi: 'Con đã cộng 2 + 18 thay vì nhân 2 · 18.', en: 'You added 2 + 18 instead of multiplying 2 × 18.' } },
              { text: { vi: '36', en: '36' }, feedback: { vi: '36 là tích dưới dấu căn; con còn cần lấy căn bậc hai: √36 = 6.', en: '36 is the product inside the root; you still need √36 = 6.' } },
              { text: { vi: '18', en: '18' }, feedback: { vi: 'Thử ước lượng: √2 ≈ 1,4 và √18 ≈ 4,2, tích của chúng khoảng 6.', en: 'Estimate: √2 ≈ 1.4 and √18 ≈ 4.2, so their product is about 6.' } }
            ],
            explain: { vi: 'Gộp hai căn không âm: √2 · √18 = √(2 · 18) = √36 = 6.', en: 'Join the non-negative roots: √2 · √18 = √(2 · 18) = √36 = 6.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** Tách được mọi tích dưới dấu căn kể cả số âm. Sai! √((−4)·(−9)) = √36 = 6, nhưng tách thành √(−4) · √(−9) là vô nghĩa vì số âm không có căn bậc hai.',
            en: '**Myth:** You can split any product under a square root, even negatives. False! √((−4)·(−9)) = √36 = 6, but √(−4) · √(−9) is undefined.'
          } },
          { type: 'chain', title: { vi: 'Khai căn bậc hai và phép chia', en: 'Square roots and division' }, items: [
            { svg: picDivRule, alt: { vi: 'Hai ví dụ: √(9/16) = 3/4 và √50 : √2 = √25 = 5. Công thức √(A/B) = √A/√B với A ≥ 0, B > 0.', en: 'Two examples: √(9/16) = 3/4 and √50 : √2 = √25 = 5. Formula √(A/B) = √A/√B for A ≥ 0, B > 0.' },
              text: { vi: 'Với A ≥ 0, B > 0: **√(A/B) = √A/√B**. Dùng hai chiều để tách phân số hoặc gộp thương.', en: 'For A ≥ 0, B > 0: **√(A/B) = √A/√B**. Use both ways to split fractions or join quotients.' } },
            { svg: picDivZero, alt: { vi: '√9 / √0 bị gạch đỏ vì mẫu số không được bằng 0. Điều kiện đúng là A ≥ 0, B > 0.', en: '√9 / √0 crossed out because the denominator cannot be 0. Condition: A ≥ 0, B > 0.' },
              text: { vi: 'Mẫu B phải lớn hơn hẳn 0 (B > 0) chứ không chỉ B ≥ 0, vì không thể chia cho 0.', en: 'The denominator B must be strictly positive (B > 0), never 0, because division by 0 is impossible.' } }
          ] },
          { type: 'check', question: { id: 'm9sm-c2', type: 'mcq',
            prompt: { vi: 'Điều kiện để viết √(A / B) = √A / √B là gì?', en: 'What is the condition for writing √(A / B) = √A / √B?' },
            options: [
              { text: { vi: 'A ≥ 0 và B > 0', en: 'A ≥ 0 and B > 0' }, correct: true, feedback: { vi: 'Chính xác! Tử A có thể bằng 0, còn mẫu B phải dương hẳn để vừa lấy căn vừa chia được.', en: 'Exactly! The numerator A can be 0, while the denominator B must be strictly positive.' } },
              { text: { vi: 'A ≥ 0 và B ≥ 0', en: 'A ≥ 0 and B ≥ 0' }, feedback: { vi: 'Nếu B = 0 thì phép chia cho 0 không xác định.', en: 'If B = 0, dividing by 0 is undefined.' } },
              { text: { vi: 'A > 0 và B > 0', en: 'A > 0 and B > 0' }, feedback: { vi: 'Quá chặt: A = 0 vẫn hoàn toàn hợp lệ vì √(0 / B) = 0.', en: 'Too strict: A = 0 is valid because √(0 / B) = 0.' } },
              { text: { vi: 'A và B cùng dấu, khác 0', en: 'A and B share a sign, non-zero' }, feedback: { vi: 'Nếu cả A và B đều âm thì √A và √B không xác định.', en: 'If both A and B are negative, √A and √B are undefined.' } }
            ],
            explain: { vi: 'Cần A ≥ 0 để √A xác định và B > 0 để √B xác định và khác 0.', en: 'We need A ≥ 0 so √A exists, and B > 0 so √B exists and is non-zero.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô tóm tắt quy tắc nhân, quy tắc chia căn bậc hai, điều kiện dấu và trị tuyệt đối; đáy có cảnh báo √(a + b) ≠ √a + √b.', en: 'Four-box map summarizing product rule, quotient rule, sign conditions, and absolute value; red bottom warning √(a + b) ≠ √a + √b.' },
          caption: { vi: 'Tóm tắt cả bài trong một sơ đồ.', en: 'The whole lesson in one map.' }
        },
        keyPoints: [
          { svg: kpMul, alt: { vi: '√(A·B) = √A·√B với A ≥ 0, B ≥ 0.', en: '√(A·B) = √A·√B for A ≥ 0, B ≥ 0.' },
            text: { vi: 'Khai căn tích: √(A·B) = √A·√B (A, B ≥ 0).', en: 'Product rule: √(A·B) = √A·√B (A, B ≥ 0).' } },
          { svg: kpJoin, alt: { vi: '√2 · √8 = √16 = 4.', en: '√2 · √8 = √16 = 4.' },
            text: { vi: 'Nhân các căn bằng cách gộp dưới một dấu căn.', en: 'Multiply roots by joining them under one radical.' } },
          { svg: kpDiv, alt: { vi: '√(A/B) = √A/√B với A ≥ 0, B > 0.', en: '√(A/B) = √A/√B for A ≥ 0, B > 0.' },
            text: { vi: 'Khai căn thương: √(A/B) = √A/√B với B > 0.', en: 'Quotient rule: √(A/B) = √A/√B for B > 0.' } },
          { svg: kpCond, alt: { vi: 'Không tách thừa số âm dưới dấu căn.', en: 'Never split negative factors under a root.' },
            text: { vi: 'Không tách tích hay thương của hai số âm.', en: 'Never split a product or quotient of two negatives.' } },
          { svg: kpVar, alt: { vi: '√(25a²b²) = 5|a|·|b|.', en: '√(25a²b²) = 5|a|·|b|.' },
            text: { vi: 'Khi rút gọn biểu thức có biến, luôn dùng √(A²) = |A|.', en: 'With variables, always apply √(A²) = |A| before dropping bars.' } }
        ],
        links: [
          { lesson: 'm9-square-roots', note: { vi: 'Quy tắc nhân và chia kết hợp trực tiếp với √(A²) = |A| đã học ở Bài 7 khi rút gọn căn thức chứa biến.', en: 'Product and quotient rules combine directly with √(A²) = |A| from Lesson 7 when simplifying algebraic radicals.' } },
          { lesson: 'm8-pythagoras', note: { vi: 'Ở lớp 8, định lí Pythagore thường tạo ra các độ dài dạng căn bậc hai; quy tắc bài này giúp tính diện tích và tỉ số cạnh gọn gàng.', en: 'In grade 8, the Pythagorean theorem often produces square-root lengths; these rules simplify areas and side ratios.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'm9sm-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam viết: √((−4) · (−9)) = √(−4) · √(−9). Nam sai ở đâu?', en: 'Nam writes: √((−4) · (−9)) = √(−4) · √(−9). What is wrong?' },
            options: [
              { text: { vi: 'Tách căn khi hai thừa số âm', en: 'Splitting roots of negative factors' }, correct: true, feedback: { vi: 'Đúng! Quy tắc √(A · B) = √A · √B chỉ áp dụng khi A ≥ 0 và B ≥ 0. Đúng phải tính tích trước: √36 = 6.', en: 'Right! √(A · B) = √A · √B only holds for A ≥ 0 and B ≥ 0. Multiply first to get √36 = 6.' } },
              { text: { vi: 'Tích (−4) · (−9) là số âm nên vô nghĩa', en: 'The product (−4) · (−9) is negative' }, feedback: { vi: '(−4) · (−9) = +36 dương, nên vế trái hoàn toàn xác định và bằng 6.', en: '(−4) · (−9) = +36 is positive, so the left side is defined and equals 6.' } },
              { text: { vi: 'Phải viết dấu cộng thay cho dấu nhân', en: 'He should use plus instead of times' }, feedback: { vi: 'Đề bài là phép nhân, không phải phép cộng.', en: 'The expression is a product, not a sum.' } },
              { text: { vi: 'Không sai, vì cả hai vế đều bằng 6', en: 'Nothing is wrong; both sides equal 6' }, feedback: { vi: 'Vế phải chứa √(−4) và √(−9), đều không tồn tại trong tập số thực.', en: 'The right side contains √(−4) and √(−9), neither of which exists in the real numbers.' } }
            ],
            explain: { vi: 'Chỉ được tách √(A · B) = √A · √B khi cả A và B đều không âm.', en: 'You may split √(A · B) = √A · √B only when both A and B are non-negative.' } },

          { id: 'm9sm-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của √(0,25 · 64).', en: 'Compute the value of √(0.25 · 64).' },
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 16, feedback: { vi: '16 là kết quả của 0,25 · 64; con còn cần lấy căn bậc hai: √16 = 4.', en: '16 is 0.25 × 64; you still need its square root: √16 = 4.' } },
              { value: 40, feedback: { vi: 'Kiểm tra lại dấu phẩy: √0,25 = 0,5 (không phải 5), nên 0,5 · 8 = 4.', en: 'Check the decimal: √0.25 = 0.5 (not 5), so 0.5 × 8 = 4.' } }
            ],
            wrongFeedback: { vi: 'Tách thành √0,25 · √64 = 0,5 · 8.', en: 'Split into √0.25 · √64 = 0.5 × 8.' },
            explain: { vi: '√(0,25 · 64) = √0,25 · √64 = 0,5 · 8 = 4.', en: '√(0.25 · 64) = √0.25 · √64 = 0.5 × 8 = 4.' } },

          { id: 'm9sm-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu a ≥ 0 và b < 0 thì √(16a²b²) rút gọn thành biểu thức nào?', en: 'If a ≥ 0 and b < 0, what does √(16a²b²) simplify to?' },
            options: [
              { text: { vi: '−4ab', en: '−4ab' }, correct: true, feedback: { vi: 'Chuẩn! √(16a²b²) = 4|a|·|b|. Vì a ≥ 0 nên |a| = a, còn b < 0 nên |b| = −b, suy ra −4ab.', en: 'Spot on! √(16a²b²) = 4|a|·|b|. With a ≥ 0 and b < 0, |a| = a and |b| = −b, giving −4ab.' } },
              { text: { vi: '4ab', en: '4ab' }, feedback: { vi: 'Khi a > 0 và b < 0 thì 4ab là số âm, không thể bằng căn bậc hai số học.', en: 'When a > 0 and b < 0, 4ab is negative and cannot equal a principal square root.' } },
              { text: { vi: '16ab', en: '16ab' }, feedback: { vi: 'Con quên lấy căn của 16 (√16 = 4) và quên xét dấu của b.', en: 'You forgot √16 = 4 and the sign of b.' } },
              { text: { vi: 'Không xác định vì b < 0', en: 'Undefined because b < 0' }, feedback: { vi: 'Dù b < 0 thì b² vẫn dương, nên 16a²b² ≥ 0 và căn thức hoàn toàn xác định.', en: 'Even for b < 0, b² is positive, so 16a²b² ≥ 0 and the radical is defined.' } }
            ],
            explain: { vi: '√(16a²b²) = √16 · √(a²) · √(b²) = 4|a||b| = 4a(−b) = −4ab (vì a ≥ 0, b < 0).', en: '√(16a²b²) = √16 · √(a²) · √(b²) = 4|a||b| = 4a(−b) = −4ab (since a ≥ 0, b < 0).' } },

          { id: 'm9sm-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của √72 : √2.', en: 'Compute the value of √72 : √2.' },
            answer: 6, tolerance: 0,
            commonErrors: [
              { value: 36, feedback: { vi: '36 là 72 : 2 nằm dưới dấu căn. Lấy căn thêm một bước: √36 = 6.', en: '36 is 72 : 2 inside the root. Take the square root: √36 = 6.' } },
              { value: 12, feedback: { vi: 'Kiểm tra lại: 12² = 144, không phải 36.', en: 'Check: 12² = 144, not 36.' } }
            ],
            wrongFeedback: { vi: 'Gộp phép chia vào trong dấu căn: √(72 : 2) = √36.', en: 'Join the quotient under one root: √(72 : 2) = √36.' },
            explain: { vi: '√72 : √2 = √(72 : 2) = √36 = 6.', en: '√72 : √2 = √(72 : 2) = √36 = 6.' } },

          { id: 'm9sm-p5', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh tính √12 : √3 = √(12 − 3) = √9 = 3. Minh sai ở bước nào?', en: 'Minh writes √12 : √3 = √(12 − 3) = √9 = 3. Where is the mistake?' },
            options: [
              { text: { vi: 'Đổi phép chia thành phép trừ', en: 'Turning division into subtraction' }, correct: true, feedback: { vi: 'Đúng rồi! Phải chia hai số dưới dấu căn: √(12 : 3) = √4 = 2, không phải trừ.', en: 'Right! Divide under the root: √(12 : 3) = √4 = 2, not subtract.' } },
              { text: { vi: 'Tính 12 − 3 = 9 bị sai', en: '12 − 3 = 9 is wrong' }, feedback: { vi: '12 − 3 đúng là 9, nhưng phép tính cần làm là phép chia 12 : 3.', en: '12 − 3 is 9, but the rule requires dividing 12 : 3.' } },
              { text: { vi: 'Tính √9 = 3 bị sai', en: '√9 = 3 is wrong' }, feedback: { vi: '√9 đúng là 3; lỗi nằm ở bước gộp phép chia thành phép trừ.', en: '√9 is 3; the mistake is replacing division with subtraction.' } },
              { text: { vi: 'Không sai, kết quả đúng là 3', en: 'No error, the answer is 3' }, feedback: { vi: 'Thử lại: √12 ≈ 3,46 và √3 ≈ 1,73, thương của chúng là 2, không phải 3.', en: 'Check: √12 ≈ 3.46 and √3 ≈ 1.73; their quotient is 2, not 3.' } }
            ],
            explain: { vi: 'Quy tắc thương là √A : √B = √(A : B), nên √12 : √3 = √(12 : 3) = √4 = 2.', en: 'The quotient rule is √A : √B = √(A : B), so √12 : √3 = √(12 : 3) = √4 = 2.' } },

          { id: 'm9sm-p6', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectTri,
              alt: { vi: 'Tam giác vuông có hai cạnh góc vuông dài √6 cm và √24 cm, công thức diện tích S = ½ · a · b.', en: 'A right triangle with legs √6 cm and √24 cm and area formula S = ½ · a · b.' }
            },
            prompt: { vi: 'Một tam giác vuông (lớp 8) có hai cạnh góc vuông dài √6 cm và √24 cm. Diện tích tam giác đó bằng bao nhiêu?', en: 'A right triangle (grade 8) has legs of length √6 cm and √24 cm. What is its area?' },
            options: [
              { text: { vi: '6 cm²', en: '6 cm²' }, correct: true, feedback: { vi: 'Chính xác! S = ½ · √6 · √24 = ½ · √144 = ½ · 12 = 6 cm².', en: 'Exact! S = ½ · √6 · √24 = ½ · √144 = ½ · 12 = 6 cm².' } },
              { text: { vi: '12 cm²', en: '12 cm²' }, feedback: { vi: 'Con quên nhân ½ trong công thức diện tích tam giác vuông S = ½ · a · b.', en: 'You forgot the ½ in the right-triangle area formula S = ½ · a · b.' } },
              { text: { vi: '15 cm²', en: '15 cm²' }, feedback: { vi: 'Con đã cộng 6 + 24 = 30 rồi chia 2. Phải nhân √6 · √24 = √144 = 12 trước.', en: 'You added 6 + 24 instead of multiplying √6 · √24 = √144 = 12.' } },
              { text: { vi: '√15 cm²', en: '√15 cm²' }, feedback: { vi: 'Hãy gộp tích hai căn trước: √6 · √24 = √144 = 12, rồi chia 2.', en: 'Join the product first: √6 · √24 = √144 = 12, then divide by 2.' } }
            ],
            explain: { vi: 'S = ½ · √6 · √24 = ½ · √(6 · 24) = ½ · √144 = 6 cm².', en: 'S = ½ · √6 · √24 = ½ · √(6 · 24) = ½ · √144 = 6 cm².' } },

          { id: 'm9sm-p7', type: 'classify', kind: 'explain',
            prompt: { vi: 'Biểu thức nào tách được trực tiếp bằng quy tắc nhân hoặc chia căn bậc hai? Xếp vào đúng ô.', en: 'Which expressions can be split directly using the product or quotient rule? Sort them.' },
            buckets: [
              { id: 'yes', label: { vi: 'Tách trực tiếp được', en: 'Can split directly' } },
              { id: 'no', label: { vi: 'Không tách trực tiếp được', en: 'Cannot split directly' } }
            ],
            items: [
              { text: { vi: '√(4 · 25)', en: '√(4 · 25)' }, bucket: 'yes', feedback: { vi: 'Cả 4 và 25 đều không âm nên tách thành √4 · √25 = 10.', en: 'Both 4 and 25 are non-negative, so √4 · √25 = 10.' } },
              { text: { vi: '√(9 / 4)', en: '√(9 / 4)' }, bucket: 'yes', feedback: { vi: '9 ≥ 0 và 4 > 0 nên tách thành √9 / √4 = 3/2.', en: '9 ≥ 0 and 4 > 0, so √9 / √4 = 3/2.' } },
              { text: { vi: '√(2 · 8)', en: '√(2 · 8)' }, bucket: 'yes', feedback: { vi: 'Cả 2 và 8 đều không âm nên √(2 · 8) = √2 · √8 (dù để nguyên thành √16 = 4 gọn hơn).', en: 'Both 2 and 8 are non-negative, so √(2 · 8) = √2 · √8 holds.' } },
              { text: { vi: '√((−4) · (−9))', en: '√((−4) · (−9))' }, bucket: 'no', feedback: { vi: 'Hai thừa số đều âm nên không tách thành √(−4) · √(−9).', en: 'Both factors are negative, so you cannot write √(−4) · √(−9).' } },
              { text: { vi: '√(9 + 16)', en: '√(9 + 16)' }, bucket: 'no', feedback: { vi: 'Đây là phép cộng, không phải phép nhân: √25 = 5 ≠ 3 + 4.', en: 'This is a sum, not a product: √25 = 5 ≠ 3 + 4.' } },
              { text: { vi: '√(16 / 0)', en: '√(16 / 0)' }, bucket: 'no', feedback: { vi: 'Mẫu bằng 0 nên biểu thức không xác định.', en: 'Denominator is 0, so the expression is undefined.' } }
            ],
            explain: { vi: 'Chỉ tách phép nhân với A, B ≥ 0 và phép chia với A ≥ 0, B > 0; không tách phép cộng hay thừa số âm.', en: 'Only split products with A, B ≥ 0 and quotients with A ≥ 0, B > 0; never split sums or negative factors.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Khi đổi kích thước hình vuông hoặc so sánh tỉ lệ cạnh từ diện tích, quy tắc nhân và chia căn giúp nhẩm nhanh mà không cần máy tính.',
          en: 'When resizing squares or comparing side ratios from areas, the product and quotient rules let you calculate mentally without a calculator.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Sân cỏ hình chữ nhật 16 m × 25 m chuyển sang sân hình vuông cùng diện tích có cạnh ghi dấu hỏi.', en: 'A 16 m by 25 m rectangular lawn converted into an equal-area square lawn with side ? m.' }
        },
        questions: [
          { id: 'm9sm-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trường muốn thay một sân cỏ hình chữ nhật 16 m × 25 m bằng sân hình vuông cùng diện tích. Cạnh sân vuông dài bao nhiêu?', en: 'A school replaces a 16 m by 25 m rectangular lawn with an equal-area square lawn. How long is each side?' },
            options: [
              { text: { vi: '20 m', en: '20 m' }, correct: true, feedback: { vi: 'Nhẩm cực nhanh: √(16 · 25) = √16 · √25 = 4 · 5 = 20 m.', en: 'Fast mental math: √(16 · 25) = √16 · √25 = 4 × 5 = 20 m.' } },
              { text: { vi: '20,5 m', en: '20.5 m' }, feedback: { vi: '20,5 là trung bình cộng (16 + 25) / 2, nhưng diện tích 20,5² = 420,25 m² > 400 m².', en: '20.5 is the arithmetic mean (16 + 25) / 2, giving 420.25 m² instead of 400 m².' } },
              { text: { vi: '41 m', en: '41 m' }, feedback: { vi: '41 m là tổng hai cạnh 16 + 25, không phải cạnh hình vuông.', en: '41 m is the sum 16 + 25, not the side of the square.' } },
              { text: { vi: '9 m', en: '9 m' }, feedback: { vi: '9 m là hiệu 25 − 16; hình vuông cạnh 9 m chỉ có diện tích 81 m².', en: '9 m is 25 − 16; a 9 m square only has area 81 m².' } }
            ],
            explain: { vi: 'Cạnh hình vuông là √(16 · 25) = √16 · √25 = 4 · 5 = 20 m.', en: 'The side is √(16 · 25) = √16 · √25 = 4 × 5 = 20 m.' } },

          { id: 'm9sm-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Một khu vườn hình vuông có diện tích 144 m² và một bồn hoa hình vuông nhỏ có diện tích 9 m². Cạnh khu vườn dài gấp mấy lần cạnh bồn hoa?', en: 'A square garden has area 144 m² and a small square flowerbed has area 9 m². How many times longer is the garden side than the flowerbed side?' },
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 16, feedback: { vi: '16 là tỉ số diện tích (144 : 9). Tỉ số cạnh là √16 = 4 lần.', en: '16 is the area ratio (144 : 9). The side ratio is √16 = 4.' } },
              { value: 12, feedback: { vi: '12 m là cạnh khu vườn, còn cạnh bồn hoa là 3 m, nên tỉ số là 12 : 3 = 4.', en: '12 m is the garden side; the flowerbed side is 3 m, so the ratio is 12 : 3 = 4.' } }
            ],
            wrongFeedback: { vi: 'Tỉ số cạnh là √144 : √9 = √(144 : 9) = √16.', en: 'The side ratio is √144 : √9 = √(144 : 9) = √16.' },
            explain: { vi: 'Tỉ số cạnh là √144 / √9 = √(144 / 9) = √16 = 4 lần.', en: 'The side ratio is √144 / √9 = √(144 / 9) = √16 = 4.' } },

          { id: 'm9sm-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hai viên gạch lát hình vuông có diện tích lần lượt là 50 cm² và 2 cm². Cạnh viên gạch lớn dài gấp mấy lần cạnh viên gạch nhỏ?', en: 'Two square ceramic tiles have areas of 50 cm² and 2 cm². How many times longer is the side of the larger tile?' },
            options: [
              { text: { vi: '5 lần', en: '5 times' }, correct: true, feedback: { vi: 'Chuẩn! Không cần tính √50 hay √2, gộp lại: √50 : √2 = √(50 : 2) = √25 = 5.', en: 'Nice! No need to compute √50 or √2: √50 : √2 = √(50 : 2) = √25 = 5.' } },
              { text: { vi: '25 lần', en: '25 times' }, feedback: { vi: '25 là tỉ số diện tích 50 : 2. Phải lấy căn để ra tỉ số cạnh: √25 = 5.', en: '25 is the area ratio 50 : 2. Take the root for the side ratio: √25 = 5.' } },
              { text: { vi: '10 lần', en: '10 times' }, feedback: { vi: 'Gộp thương dưới dấu căn: √(50 : 2) = √25 = 5, không phải 10.', en: 'Join the quotient: √(50 : 2) = √25 = 5, not 10.' } },
              { text: { vi: 'Không tính đúng được', en: 'Cannot be found exactly' }, feedback: { vi: 'Dù √50 và √2 đều vô tỉ, tỉ số của chúng vẫn là số nguyên đúng bằng 5.', en: 'Even though √50 and √2 are irrational, their ratio is the exact integer 5.' } }
            ],
            explain: { vi: 'Tỉ số cạnh là √50 : √2 = √(50 : 2) = √25 = 5 lần.', en: 'The side ratio is √50 : √2 = √(50 : 2) = √25 = 5.' } }
        ],
        mission: {
          vi: 'Tìm hai hình chữ nhật có diện tích là tích hai số chính phương trong nhà (ví dụ mặt bàn, khung ảnh hoặc trang vở theo cm), rồi nhẩm nhanh cạnh hình vuông có cùng diện tích bằng quy tắc √(A · B) = √A · √B.',
          en: 'Find two rectangular surfaces at home whose dimensions are easy numbers (e.g. a table or book cover in cm), and use √(A · B) = √A · √B to estimate the side of an equal-area square.'
        }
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
