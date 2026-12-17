/* m9-radical-simplify - Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai (Toán 9 KNTT, Chương III, Bài 9).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 54-59) used only for scope, order and terminology.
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

  /* Hook figure: two cards comparing 3√2 and 2√3 without a calculator */
  var figHook = card(
    '<rect x="28" y="64" width="136" height="96" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="3"/>' +
    F(96, 122, '3√2', BLUE, 30) +
    F(200, 122, '?', PURPLE, 32) +
    '<rect x="236" y="64" width="136" height="96" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="3"/>' +
    F(304, 122, '2√3', ORANGE, 30) +
    B(200, 32, 'Số nào lớn hơn?', 'Which number is larger?', 19, INK) +
    B(200, 188, 'Không dùng máy tính', 'Without a calculator', 18, MUTED), 228);

  /* Why chain 1.1: area 12 square = three area-4 blocks (2×2) / side √12 = 2√3 */
  var S12 = r1(Math.sqrt(12) * 30); /* 103.9 px */
  var picSq12 = card(
    '<rect class="sq12" data-area="12" x="24" y="' + r1(168 - S12) + '" width="' + S12 + '" height="' + S12 + '" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    seg(24 + S12 / 2, 168 - S12, 24 + S12 / 2, 168, PURPLE, 1.5, '5 4') +
    seg(24, 168 - S12 / 2, 24 + S12, 168 - S12 / 2, PURPLE, 1.5, '5 4') +
    F(24 + S12 / 2, 168 - S12 / 2 + 7, 'S = 12', PURPLE, 19) +
    F(24 + S12 / 2, 192, '√12 = 2√3', PURPLE, 18) +
    arrow(144, 116, 178, 116, BLUE, 3) +
    '<rect x="190" y="74" width="52" height="52" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect x="248" y="74" width="52" height="52" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect x="306" y="74" width="52" height="52" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    F(216, 106, '4', BLUE, 19) + F(274, 106, '4', BLUE, 19) + F(332, 106, '4', BLUE, 19) +
    F(274, 154, '12 = 4 · 3 = 2² · 3', INK, 19) +
    F(274, 192, '√(A²B) = |A|√B', GREEN, 20), 220);

  /* Why chain 1.2: number line 0..5 (x0 = 40, u = 64) placing 2√3 = √12 and 3√2 = √18 */
  var X0_NL = 40, U_NL = 64, Y_NL = 114;
  var xR12 = X0_NL + U_NL * Math.sqrt(12), xR18 = X0_NL + U_NL * Math.sqrt(18);
  var picLine12 = (function () {
    var s = F(200, 34, '2√3 = √12     <     3√2 = √18', PURPLE, 19);
    s += seg(X0_NL - 10, Y_NL, X0_NL + 5 * U_NL + 14, Y_NL, INK, 3) +
      '<path d="M' + (X0_NL + 5 * U_NL + 20) + ',' + Y_NL + ' l-10,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = 0; v <= 5; v++) {
      s += seg(X0_NL + v * U_NL, Y_NL - 7, X0_NL + v * U_NL, Y_NL + 7, INK, 2.5) +
        F(X0_NL + v * U_NL, Y_NL + 28, String(v), MUTED, 18);
    }
    s += dot(xR12, Y_NL, ORANGE, 8, 'pt') + F(xR12, Y_NL - 18, '2√3', ORANGE, 18) +
      dot(xR18, Y_NL, BLUE, 8, 'pt') + F(xR18, Y_NL - 18, '3√2', BLUE, 18) +
      B(200, 178, 'Cùng đưa vào trong căn để so sánh', 'Move factors inside to compare', 18, GREEN);
    return card(s, 224);
  })();

  /* Why chain 1.3: negative factor trap −2√3 = −√12 */
  var picNegIn = card(
    F(200, 52, M + '2√3 = ' + M + '√(2² · 3) = ' + M + '√12', GREEN, 20) +
    F(176, 110, M + '2√3 = √((' + M + '2)² · 3) = √12', RED, 19) + cross(354, 92) +
    B(200, 162, 'Thừa số âm phải giữ dấu trừ ở ngoài', 'Keep the minus sign outside the root', 18, RED), 220);

  /* Why chain 2.1: clearing denominator under root & simple rationalizing */
  var picDenomRat = card(
    '<rect x="16" y="20" width="176" height="114" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(104, 58, '√(3 / 5)', BLUE, 21) + F(104, 102, '= √15 / 5', INK, 21) +
    '<rect x="208" y="20" width="176" height="114" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(296, 58, '1 / √5', GREEN, 21) + F(296, 102, '= √5 / 5', INK, 21) +
    B(200, 168, 'Nhân cả tử và mẫu để hết căn ở mẫu', 'Multiply top and bottom to clear roots', 18, PURPLE), 218);

  /* Why chain 2.2: conjugate rationalizing */
  var picConjugate = card(
    F(200, 48, '1 / (√3 ' + M + ' 1)', BLUE, 22) +
    F(200, 96, '= (√3 + 1) / ((√3)² ' + M + ' 1²)', INK, 19) +
    F(200, 144, '= (√3 + 1) / 2', GREEN, 22) +
    B(200, 182, 'Dùng liên hợp: (a − b)(a + b) = a² − b²', 'Use conjugate: (a − b)(a + b) = a² − b²', 18, PURPLE), 226);

  /* Why chain 2.3: combining like radicals */
  var picLike = card(
    F(200, 54, '√12 + √27 = 2√3 + 3√3 = 5√3', GREEN, 20) +
    F(176, 118, '√2 + √3 = √5', RED, 24) + cross(286, 100) +
    B(200, 170, 'Chỉ cộng được các căn đồng dạng', 'Only combine like radicals', 19, INK), 220);

  /* Summary concept map (480 × 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="215" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="50" y="10" width="380" height="72" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'BIẾN ĐỔI & RÚT GỌN CĂN', 'SIMPLIFYING RADICALS', { size: 21, weight: 800, fill: '#4c1d95' });
    s += cell(10, 98, BLUE) + F(122, 148, '√(A²B) = |A|√B', BLUE, 20) +
      F(122, 192, '√12 = 2√3', INK, 20) +
      B(122, 246, 'Đưa thừa số ra ngoài', 'Factor out squares', 18, INK);
    s += cell(245, 98, ORANGE) + F(357, 144, 'A√B = √(A²B) (A ≥ 0)', ORANGE, 18) +
      F(357, 188, M + '2√3 = ' + M + '√12', INK, 19) +
      B(357, 246, 'Đưa vào trong dấu căn', 'Move factor inside', 18, INK);
    s += cell(10, 328, GREEN) + F(122, 376, '1/√a = √a/a', GREEN, 20) +
      F(122, 422, '1/(√3' + M + '1) = (√3+1)/2', INK, 18) +
      B(122, 480, 'Khử mẫu & trục căn', 'Rationalize denominator', 18, INK);
    s += cell(245, 328, PURPLE) + F(357, 376, '2√3 + 5√3 = 7√3', PURPLE, 20) +
      F(357, 422, '√12 + √27 = 5√3', INK, 19) +
      B(357, 480, 'Gộp căn đồng dạng', 'Combine like radicals', 18, INK);
    s += '<rect x="40" y="558" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(58, 573) + F(252, 590, '√2 + √3 ≠ √5', RED, 22);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpOut = card(F(200, 74, '√(A²B) = |A|√B  (B ≥ 0)', BLUE, 23) + F(200, 128, '√45 = √(3² · 5) = 3√5', INK, 21) +
    B(200, 172, 'Nhớ trị tuyệt đối |A|', 'Keep absolute value |A|', 18, MUTED), 218);
  var kpIn = card(F(200, 74, 'A√B = ' + M + '√(A²B)  (A < 0)', ORANGE, 22) + F(200, 128, M + '3√2 = ' + M + '√18', INK, 22) +
    B(200, 172, 'Giữ dấu âm ở ngoài căn', 'Keep minus outside the root', 18, MUTED), 218);
  var kpDenom = card(F(200, 74, '√(A/B) = √(AB) / |B|', GREEN, 23) + F(200, 128, '√(2/3) = √6 / 3', INK, 22) +
    B(200, 172, 'Khử mẫu trong dấu căn', 'Clear denominator under root', 18, MUTED), 218);
  var kpRat = card(F(200, 74, '1 / (√a ' + M + ' b) = (√a + b) / (a ' + M + ' b²)', PURPLE, 18) +
    B(200, 146, 'Nhân cả tử và mẫu với liên hợp', 'Multiply top and bottom by conjugate', 18, INK), 218);
  var kpLike = card(F(200, 74, '√12 + √27 = 2√3 + 3√3 = 5√3', GREEN, 19) +
    F(176, 138, '√2 + √3 = √5', RED, 22) + cross(276, 120), 210);

  /* Practice connect figure: Grade 8 (a−b)(a+b) = a²−b² linked to rationalizing 1/(√5 − 2) */
  var picConnectId = card(
    '<rect x="24" y="18" width="352" height="72" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 44, 'Lớp 8: Hiệu hai bình phương', 'Grade 8: Difference of squares', 18, BLUE) +
    F(200, 82, '(a ' + M + ' b)(a + b) = a² ' + M + ' b²', INK, 18) +
    arrow(200, 96, 200, 126, PURPLE, 3) +
    '<rect x="24" y="132" width="352" height="76" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 158, 'Lớp 9: Trục căn ở mẫu', 'Grade 9: Rationalize denominator', 18, GREEN) +
    F(200, 196, '1 / (√5 ' + M + ' 2) = ?', PURPLE, 20), 220);

  /* Apply figure: two square frames of areas 18 cm² and 8 cm² placed side by side */
  var figApply = card(
    '<rect x="36" y="76" width="90" height="90" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(81, 126, '18 cm²', BLUE, 19) + F(81, 190, '√18', BLUE, 18) +
    '<rect x="130" y="106" width="60" height="60" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(160, 142, '8 cm²', ORANGE, 18) + F(160, 190, '√8', ORANGE, 18) +
    B(294, 78, 'Tổng chiều ngang', 'Total width', 19, INK) +
    F(294, 134, '√18 + √8 = ?', PURPLE, 21) +
    B(294, 174, 'Viết gọn dạng k√2', 'Write as k√2', 18, GREEN), 220);

  KL.registerLesson({
    id: 'm9-radical-simplify',
    version: 1,
    minutes: 34,
    summary: {
      vi: 'Không dùng máy tính, làm sao so sánh 3√2 với 2√3 và vì sao √12 + √27 lại gộp gọn được thành 5√3?',
      en: 'Without a calculator, how do you compare 3√2 and 2√3, and why does √12 + √27 simplify to 5√3?'
    },

    terms: [
      { vi: 'đưa thừa số ra ngoài dấu căn', en: 'factoring out of a radical', note: { vi: 'biến đổi √(A²B) = |A|√B với B ≥ 0', en: 'rewriting √(A²B) = |A|√B for B ≥ 0' } },
      { vi: 'đưa thừa số vào trong dấu căn', en: 'moving a factor inside a radical', note: { vi: 'A√B = √(A²B) nếu A ≥ 0, và −√(A²B) nếu A < 0', en: 'A√B = √(A²B) if A ≥ 0, and −√(A²B) if A < 0' } },
      { vi: 'khử mẫu của biểu thức lấy căn', en: 'clearing denominator under a radical', note: { vi: 'biến đổi √(A/B) thành √(AB)/|B| để hết mẫu trong căn', en: 'rewriting √(A/B) as √(AB)/|B| so no fraction stays inside' } },
      { vi: 'trục căn thức ở mẫu', en: 'rationalizing the denominator', note: { vi: 'nhân tử và mẫu với căn hoặc liên hợp để mẫu không còn căn', en: 'multiplying top and bottom by a root or conjugate to clear roots in the denominator' } },
      { vi: 'biểu thức liên hợp', en: 'conjugate', note: { vi: '√a + b và √a − b là hai biểu thức liên hợp của nhau', en: '√a + b and √a − b are conjugates of each other' } }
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
        scenario: {
          vi: 'Trên bảng có hai số 3√2 và 2√3. Cô giáo đố cả lớp so sánh hai số này mà không bấm máy tính.',
          en: 'Two numbers are on the board: 3√2 and 2√3. The teacher asks you to compare them without a calculator.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hai thẻ ghi 3√2 và 2√3 với dấu hỏi ở giữa, yêu cầu so sánh không dùng máy tính.', en: 'Two cards showing 3√2 and 2√3 with a question mark between them, to compare without a calculator.' }
        },
        prompt: { vi: 'Khẳng định nào đúng?', en: 'Which statement is true?' },
        options: [
          { text: { vi: '3√2 > 2√3', en: '3√2 > 2√3' } },
          { text: { vi: '3√2 < 2√3', en: '3√2 < 2√3' } },
          { text: { vi: '3√2 = 2√3', en: '3√2 = 2√3' } }
        ],
        answer: 0,
        reveal: {
          vi: '3√2 lớn hơn! Đưa thừa số vào trong căn: 3√2 = √(3² · 2) = √18, còn 2√3 = √(2² · 3) = √12. Vì 18 > 12 nên √18 > √12, tức 3√2 > 2√3. Hôm nay ta học các phép biến đổi căn cực kì gọn này.',
          en: '3√2 is larger! Move the outside factor inside: 3√2 = √(3² × 2) = √18, and 2√3 = √(2² × 3) = √12. Since 18 > 12, √18 > √12, so 3√2 > 2√3.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn một biểu thức căn và bấm "Bước tiếp →" để xem từng bước rút gọn hoặc trục căn ở mẫu. Để ý giá trị thập phân trước và sau biến đổi có đổi không.',
          en: 'Pick a radical expression and press "Next step →" to watch each simplification or rationalization step. Notice whether the decimal value ever changes.'
        },
        widget: 'm9-radical-simplify/step-simplifier',
        tasks: [
          { id: 'out-step', auto: true, text: { vi: 'Ở chế độ Đưa thừa số ra ngoài, bấm "Bước tiếp →" hai lần để hoàn tất rút gọn √12.', en: 'In Factor out mode, press "Next step →" twice to finish simplifying √12.' } },
          { id: 'out-second', auto: true, text: { vi: 'Chọn thêm một căn khác (ví dụ √45 hoặc √72) và rút gọn đến bước cuối.', en: 'Pick a second radical (e.g. √45 or √72) and simplify it to the last step.' } },
          { id: 'rat-simple', auto: true, text: { vi: 'Chuyển sang Trục căn ở mẫu và hoàn tất biến đổi 1 / √2 hoặc 6 / √3.', en: 'Switch to Rationalize mode and finish 1 / √2 or 6 / √3.' } },
          { id: 'rat-conj', auto: true, text: { vi: 'Chọn 1 / (√3 − 1) hoặc 2 / (√5 + 1) để xem cách dùng biểu thức liên hợp.', en: 'Pick 1 / (√3 − 1) or 2 / (√5 + 1) to see the conjugate in action.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Nhờ quy tắc nhân và chia ở Bài 8, ta có bốn phép biến đổi giúp so sánh, cộng trừ và làm gọn căn thức mà giá trị số không hề thay đổi.',
            en: 'Using Lesson 8’s product and quotient rules, four simple transformations let us compare, add, and clean up radicals without changing their value.'
          } },
          { type: 'chain', title: { vi: 'Đưa thừa số ra ngoài và vào trong dấu căn', en: 'Factoring out and moving inside' }, items: [
            { svg: picSq12, alt: { vi: 'Hình vuông diện tích 12 và ba hình vuông diện tích 4: √12 = √(2²·3) = 2√3. Tổng quát √(A²B) = |A|√B.', en: 'Area-12 square and three area-4 squares: √12 = √(2²·3) = 2√3. In general √(A²B) = |A|√B.' },
              text: { vi: 'Tách nhân tử chính phương ra ngoài: **√(A²B) = |A|√B** (B ≥ 0). Ví dụ √12 = 2√3.', en: 'Pull square factors outside: **√(A²B) = |A|√B** (B ≥ 0). Example: √12 = 2√3.' } },
            { svg: picLine12, alt: { vi: 'Trục số từ 0 đến 5 đánh dấu 2√3 = √12 nằm bên trái 3√2 = √18.', en: 'Number line 0 to 5 showing 2√3 = √12 to the left of 3√2 = √18.' },
              text: { vi: 'Chiều ngược lại: với A ≥ 0, **A√B = √(A²B)** giúp so sánh nhanh 2√3 = √12 < √18 = 3√2.', en: 'In reverse, for A ≥ 0, **A√B = √(A²B)** makes comparing 2√3 = √12 < √18 = 3√2 instant.' } },
            { svg: picNegIn, alt: { vi: '−2√3 = −√12 đúng; viết −2√3 = √12 bị gạch đỏ vì làm mất dấu âm.', en: '−2√3 = −√12 is right; writing −2√3 = √12 is crossed out because it drops the minus sign.' },
              text: { vi: 'Khi A < 0, phải giữ dấu trừ ở ngoài: **A√B = −√(A²B)**, ví dụ −2√3 = −√12.', en: 'When A < 0, keep the minus outside: **A√B = −√(A²B)**, e.g. −2√3 = −√12.' } }
          ] },
          { type: 'check', question: { id: 'm9rs-c1', type: 'mcq',
            prompt: { vi: 'Đưa thừa số vào trong dấu căn của biểu thức −3√5 ta được gì?', en: 'Moving the factor inside the root in −3√5 gives what?' },
            options: [
              { text: { vi: '−√45', en: '−√45' }, correct: true, feedback: { vi: 'Chuẩn! Giữ dấu trừ ở ngoài, đưa 3 vào thành 3² = 9: −√(9 · 5) = −√45.', en: 'Right! Keep the minus outside and square 3 inside: −√(9 × 5) = −√45.' } },
              { text: { vi: '√45', en: '√45' }, feedback: { vi: '−3√5 là số âm, không thể bằng số dương √45!', en: '−3√5 is negative and cannot equal the positive number √45!' } },
              { text: { vi: '−√15', en: '−√15' }, feedback: { vi: 'Khi đưa 3 vào trong căn phải bình phương thành 3² = 9, không phải nhân 3.', en: 'Square 3 to 9 when moving it inside the root, not just multiply by 3.' } },
              { text: { vi: '√(−45)', en: '√(−45)' }, feedback: { vi: 'Không được đưa dấu trừ vào trong căn bậc hai vì số âm không có căn bậc hai.', en: 'Never put a minus sign inside a square root.' } }
            ],
            explain: { vi: 'Với A < 0, B ≥ 0: A√B = −√(A²B), nên −3√5 = −√(9 · 5) = −√45.', en: 'For A < 0, B ≥ 0: A√B = −√(A²B), so −3√5 = −√(9 × 5) = −√45.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** Viết −2√3 = √((−2)²·3) = √12. Sai vì vế trái là số âm, vế phải lại là số dương! Khi đưa thừa số âm vào trong căn, dấu trừ phải đứng ngoài dấu căn.',
            en: '**Myth:** Writing −2√3 = √((−2)²·3) = √12. Wrong: the left side is negative while the right is positive! Keep the minus sign outside the radical.'
          } },
          { type: 'chain', title: { vi: 'Khử mẫu, trục căn ở mẫu và rút gọn', en: 'Clearing denominators, rationalizing & simplifying' }, items: [
            { svg: picDenomRat, alt: { vi: 'Khử mẫu √(3/5) = √15/5 và trục căn 1/√5 = √5/5.', en: 'Clearing denominator √(3/5) = √15/5 and rationalizing 1/√5 = √5/5.' },
              text: { vi: 'Nhân cả tử và mẫu với mẫu căn: √(3/5) = √15/5 và 1/√5 = √5/5 (B > 0).', en: 'Multiply top and bottom by the root: √(3/5) = √15/5 and 1/√5 = √5/5 (B > 0).' } },
            { svg: picConjugate, alt: { vi: 'Trục căn 1/(√3 − 1) bằng cách nhân tử và mẫu với √3 + 1 được (√3 + 1)/2.', en: 'Rationalizing 1/(√3 − 1) by multiplying top and bottom by √3 + 1 gives (√3 + 1)/2.' },
              text: { vi: 'Với mẫu √a ± b, nhân cả tử và mẫu với **liên hợp** √a ∓ b để dùng a² − b².', en: 'For √a ± b, multiply top and bottom by the **conjugate** √a ∓ b to get a² − b².' } },
            { svg: picLike, alt: { vi: '√12 + √27 = 2√3 + 3√3 = 5√3 đúng; √2 + √3 = √5 bị gạch đỏ.', en: '√12 + √27 = 2√3 + 3√3 = 5√3 is right; √2 + √3 = √5 is crossed out.' },
              text: { vi: 'Đưa thừa số ra ngoài trước để thấy các **căn đồng dạng**: √12 + √27 = 2√3 + 3√3 = 5√3.', en: 'Factor out squares first to reveal **like radicals**: √12 + √27 = 2√3 + 3√3 = 5√3.' } }
          ] },
          { type: 'check', question: { id: 'm9rs-c2', type: 'mcq',
            prompt: { vi: 'Rút gọn biểu thức √12 + √27 ta được kết quả nào?', en: 'What does √12 + √27 simplify to?' },
            options: [
              { text: { vi: '5√3', en: '5√3' }, correct: true, feedback: { vi: 'Chính xác! √12 = 2√3 và √27 = 3√3, gộp lại được 5√3.', en: 'Exact! √12 = 2√3 and √27 = 3√3, which combine to 5√3.' } },
              { text: { vi: '√39', en: '√39' }, feedback: { vi: 'Không được cộng hai số dưới dấu căn: √12 + √27 ≈ 8,66, còn √39 ≈ 6,24.', en: 'Do not add radicands: √12 + √27 ≈ 8.66, while √39 ≈ 6.24.' } },
              { text: { vi: '6√3', en: '6√3' }, feedback: { vi: 'Kiểm tra lại hệ số: √12 = 2√3 và √27 = 3√3, tổng hệ số là 2 + 3 = 5.', en: 'Check the coefficients: √12 = 2√3 and √27 = 3√3, so 2 + 3 = 5.' } },
              { text: { vi: 'Không rút gọn được', en: 'Cannot be simplified' }, feedback: { vi: 'Sau khi đưa thừa số ra ngoài, cả hai đều có √3 nên hoàn toàn gộp được!', en: 'After factoring out squares, both have √3 and combine cleanly!' } }
            ],
            explain: { vi: '√12 + √27 = 2√3 + 3√3 = 5√3.', en: '√12 + √27 = 2√3 + 3√3 = 5√3.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đưa thừa số ra ngoài, đưa vào trong, khử mẫu & trục căn, gộp căn đồng dạng; đáy cảnh báo √2 + √3 ≠ √5.', en: 'Four-box map: factor out, move inside, rationalize denominator, combine like radicals; red bottom warning √2 + √3 ≠ √5.' },
          caption: { vi: 'Bốn công cụ rút gọn căn thức trong một sơ đồ.', en: 'Four radical-simplifying tools in one map.' }
        },
        keyPoints: [
          { svg: kpOut, alt: { vi: '√(A²B) = |A|√B với B ≥ 0.', en: '√(A²B) = |A|√B for B ≥ 0.' },
            text: { vi: 'Đưa thừa số ra ngoài: √(A²B) = |A|√B (B ≥ 0).', en: 'Factor out: √(A²B) = |A|√B (B ≥ 0).' } },
          { svg: kpIn, alt: { vi: 'A√B = −√(A²B) khi A < 0.', en: 'A√B = −√(A²B) when A < 0.' },
            text: { vi: 'Đưa số âm vào căn: luôn giữ dấu trừ ngoài.', en: 'Moving a negative inside: keep minus outside.' } },
          { svg: kpDenom, alt: { vi: 'Khử mẫu √(A/B) = √(AB)/|B|.', en: 'Clear denominator √(A/B) = √(AB)/|B|.' },
            text: { vi: 'Khử mẫu: nhân cả tử và mẫu trong căn với B.', en: 'Clear denominator: multiply top and bottom inside the root by B.' } },
          { svg: kpRat, alt: { vi: 'Trục căn bằng biểu thức liên hợp.', en: 'Rationalize using the conjugate.' },
            text: { vi: 'Trục căn ở mẫu: nhân cả tử và mẫu với liên hợp.', en: 'Rationalize: multiply top and bottom by conjugate.' } },
          { svg: kpLike, alt: { vi: '√12 + √27 = 5√3; √2 + √3 ≠ √5.', en: '√12 + √27 = 5√3; √2 + √3 ≠ √5.' },
            text: { vi: 'Chỉ cộng trừ được các căn thức đồng dạng.', en: 'Only add or subtract like radicals.' } }
        ],
        links: [
          { lesson: 'm9-sqrt-mul-div', note: { vi: 'Mọi bước đưa thừa số ra ngoài hay khử mẫu đều dựa trực tiếp trên quy tắc nhân và chia căn bậc hai ở Bài 8.', en: 'Factoring out and clearing denominators both rely directly on Lesson 8’s product and quotient rules.' } },
          { lesson: 'm9-square-roots', note: { vi: 'Hằng đẳng thức √(A²) = |A| từ Bài 7 giải thích vì sao phải giữ dấu trị tuyệt đối khi đưa thừa số có biến ra ngoài.', en: 'The identity √(A²) = |A| from Lesson 7 explains why absolute value bars stay when factoring variables out.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'm9rs-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hà trục căn thức ở mẫu như sau: 3 / √6 = 3 / 6 = 1 / 2. Hà quên làm bước nào?', en: 'Ha rationalizes 3 / √6 as 3 / 6 = 1 / 2. What step did Ha forget?' },
            options: [
              { text: { vi: 'Quên nhân tử số với √6', en: 'Forgot to multiply the top by √6' }, correct: true, feedback: { vi: 'Đúng! Phải nhân cả tử và mẫu với √6: (3√6) / 6 = √6 / 2.', en: 'Right! Multiply both top and bottom by √6: (3√6) / 6 = √6 / 2.' } },
              { text: { vi: 'Quên bình phương tử số lên 9', en: 'Forgot to square the top to 9' }, feedback: { vi: 'Ta nhân tử và mẫu cùng một số √6, chứ không bình phương phân số.', en: 'We multiply top and bottom by √6 rather than squaring the fraction.' } },
              { text: { vi: 'Rút gọn 3 / 6 = 1 / 2 bị sai', en: '3 / 6 = 1 / 2 is wrong' }, feedback: { vi: '3 / 6 đúng là 1 / 2; lỗi là mẫu được nhân √6 nhưng tử thì chưa.', en: '3 / 6 is 1 / 2; the mistake is multiplying only the denominator by √6.' } },
              { text: { vi: 'Không sai, vì √6 bình phương bằng 6', en: 'No mistake, since (√6)² = 6' }, feedback: { vi: 'Kiểm tra giá trị: 3 / √6 ≈ 1,22, còn 1 / 2 = 0,5 — hai số khác hẳn nhau!', en: 'Check: 3 / √6 ≈ 1.22, while 1 / 2 = 0.5 — completely different!' } }
            ],
            explain: { vi: 'Khi trục căn ở mẫu, phải nhân cả tử và mẫu với cùng biểu thức: 3/√6 = 3√6/6 = √6/2.', en: 'Always multiply both numerator and denominator by the same factor: 3/√6 = 3√6/6 = √6/2.' } },

          { id: 'm9rs-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Viết √75 dưới dạng a√3 (a là số nguyên dương). Tìm a.', en: 'Write √75 in the form a√3 (with positive integer a). Find a.' },
            answer: 5, tolerance: 0,
            commonErrors: [
              { value: 25, feedback: { vi: '25 là a² (vì 75 = 25 · 3). Đưa ra ngoài dấu căn ta được a = √25 = 5.', en: '25 is a² (since 75 = 25 × 3). Taking the root gives a = √25 = 5.' } },
              { value: 15, feedback: { vi: 'Thử lại: 15² · 3 = 675, không phải 75.', en: 'Check: 15² × 3 = 675, not 75.' } }
            ],
            wrongFeedback: { vi: 'Phân tích 75 = 25 · 3 = 5² · 3 rồi đưa 5 ra ngoài.', en: 'Factor 75 = 25 × 3 = 5² × 3 and pull 5 outside.' },
            explain: { vi: '√75 = √(25 · 3) = 5√3, nên a = 5.', en: '√75 = √(25 × 3) = 5√3, so a = 5.' } },

          { id: 'm9rs-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu x < 0 thì √(4x² · 3) rút gọn thành biểu thức nào?', en: 'If x < 0, what does √(4x² · 3) simplify to?' },
            options: [
              { text: { vi: '−2x√3', en: '−2x√3' }, correct: true, feedback: { vi: 'Chuẩn! √(4x²·3) = |2x|√3. Vì x < 0 nên |2x| = −2x, kết quả là −2x√3 (số dương).', en: 'Exact! √(4x²·3) = |2x|√3. Since x < 0, |2x| = −2x, giving −2x√3 (positive).' } },
              { text: { vi: '2x√3', en: '2x√3' }, feedback: { vi: 'Với x < 0 thì 2x√3 là số âm, không thể bằng căn bậc hai số học.', en: 'With x < 0, 2x√3 is negative and cannot equal a principal square root.' } },
              { text: { vi: '4x√3', en: '4x√3' }, feedback: { vi: 'Con quên lấy căn của 4 (√4 = 2) và quên dấu trị tuyệt đối.', en: 'You forgot √4 = 2 and the absolute value sign.' } },
              { text: { vi: 'Không xác định vì x < 0', en: 'Undefined because x < 0' }, feedback: { vi: 'Vì x² > 0 nên 12x² > 0, căn thức hoàn toàn xác định.', en: 'Since x² > 0, 12x² > 0, so the radical is defined.' } }
            ],
            explain: { vi: '√(4x² · 3) = 2|x|√3 = −2x√3 khi x < 0.', en: '√(4x² · 3) = 2|x|√3 = −2x√3 when x < 0.' } },

          { id: 'm9rs-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Rút gọn √20 + √45 − √5 thành k√5. Tìm k.', en: 'Simplify √20 + √45 − √5 into k√5. Find k.' },
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 5, feedback: { vi: 'Con quên trừ đi 1√5 ở cuối: 2 + 3 − 1 = 4.', en: 'Do not forget to subtract 1√5 at the end: 2 + 3 − 1 = 4.' } },
              { value: 6, feedback: { vi: '√20 = 2√5, √45 = 3√5, rồi trừ 1√5: 2 + 3 − 1 = 4.', en: '√20 = 2√5, √45 = 3√5, minus 1√5 gives 2 + 3 − 1 = 4.' } }
            ],
            wrongFeedback: { vi: 'Đưa thừa số ra ngoài: √20 = 2√5, √45 = 3√5, rồi tính 2 + 3 − 1.', en: 'Factor out: √20 = 2√5, √45 = 3√5, then compute 2 + 3 − 1.' },
            explain: { vi: '√20 + √45 − √5 = 2√5 + 3√5 − √5 = 4√5, nên k = 4.', en: '√20 + √45 − √5 = 2√5 + 3√5 − √5 = 4√5, so k = 4.' } },

          { id: 'm9rs-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectId,
              alt: { vi: 'Sơ đồ nối hằng đẳng thức hiệu hai bình phương lớp 8 với phép trục căn 1/(√5 − 2) lớp 9.', en: 'Diagram linking grade 8 difference of squares with grade 9 rationalizing 1/(√5 − 2).' }
            },
            prompt: { vi: 'Dùng hằng đẳng thức hiệu hai bình phương (lớp 8) để trục căn thức ở mẫu của 1 / (√5 − 2). Kết quả là gì?', en: 'Use the difference of squares (grade 8) to rationalize 1 / (√5 − 2). What do you get?' },
            options: [
              { text: { vi: '√5 + 2', en: '√5 + 2' }, correct: true, feedback: { vi: 'Đẹp tuyệt! Nhân tử và mẫu với √5 + 2, mẫu thành (√5)² − 2² = 5 − 4 = 1.', en: 'Clean! Multiply top and bottom by √5 + 2; the denominator becomes 5 − 4 = 1.' } },
              { text: { vi: '√5 − 2', en: '√5 − 2' }, feedback: { vi: 'Biểu thức liên hợp của √5 − 2 phải đổi dấu thành √5 + 2.', en: 'The conjugate of √5 − 2 flips the sign to √5 + 2.' } },
              { text: { vi: '(√5 + 2) / 3', en: '(√5 + 2) / 3' }, feedback: { vi: 'Tính lại mẫu: (√5)² − 2² = 5 − 4 = 1, không phải 5 − 2 = 3.', en: 'Recheck the denominator: (√5)² − 2² = 5 − 4 = 1, not 5 − 2 = 3.' } },
              { text: { vi: '(√5 + 2) / 9', en: '(√5 + 2) / 9' }, feedback: { vi: 'Hiệu hai bình phương là 5 − 4 = 1, không phải cộng 5 + 4 = 9.', en: 'Difference of squares is 5 − 4 = 1, not the sum 5 + 4 = 9.' } }
            ],
            explain: { vi: '1 / (√5 − 2) = (√5 + 2) / ((√5)² − 2²) = (√5 + 2) / 1 = √5 + 2.', en: '1 / (√5 − 2) = (√5 + 2) / ((√5)² − 2²) = (√5 + 2) / 1 = √5 + 2.' } },

          { id: 'm9rs-p6', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Tuấn viết √8 + √18 = √26. Tuấn sai ở đâu?', en: 'Tuan writes √8 + √18 = √26. What is wrong?' },
            options: [
              { text: { vi: 'Cộng trực tiếp hai số trong căn', en: 'Adding numbers inside the roots' }, correct: true, feedback: { vi: 'Đúng! Phải đưa thừa số ra ngoài trước: √8 + √18 = 2√2 + 3√2 = 5√2 = √50.', en: 'Right! Factor out first: √8 + √18 = 2√2 + 3√2 = 5√2 = √50.' } },
              { text: { vi: 'Tính 8 + 18 = 26 bị sai', en: '8 + 18 = 26 is wrong' }, feedback: { vi: '8 + 18 đúng là 26, nhưng không được cộng hai số dưới dấu căn.', en: '8 + 18 is 26, but you cannot add radicands directly.' } },
              { text: { vi: 'Phải nhân 8 · 18 = 144 mới đúng', en: 'He should multiply 8 × 18 = 144' }, feedback: { vi: 'Đề bài là phép cộng, không phải phép nhân.', en: 'The expression is a sum, not a product.' } },
              { text: { vi: 'Không sai, vì cả hai đều là căn bậc hai', en: 'Nothing is wrong; both are roots' }, feedback: { vi: 'Thử số: √8 + √18 ≈ 2,83 + 4,24 = 7,07, còn √26 ≈ 5,10.', en: 'Check numerically: √8 + √18 ≈ 7.07, while √26 ≈ 5.10.' } }
            ],
            explain: { vi: '√8 + √18 = 2√2 + 3√2 = 5√2, không phải √26.', en: '√8 + √18 = 2√2 + 3√2 = 5√2, not √26.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Rút gọn căn thức giúp tính tổng chiều dài, chu vi hoặc so sánh kích thước chính xác mà không bị sai số làm tròn.',
          en: 'Simplifying radicals lets you find exact total lengths, perimeters, or comparisons without rounding error.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Hai khung ảnh vuông diện tích 18 cm² và 8 cm² đặt cạnh nhau, tổng chiều ngang √18 + √8.', en: 'Two square frames of areas 18 cm² and 8 cm² side by side, total width √18 + √8.' }
        },
        questions: [
          { id: 'm9rs-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Đặt sát nhau hai khung ảnh vuông có diện tích 18 cm² và 8 cm² trên kệ sách. Tổng chiều ngang chính xác của hai khung là bao nhiêu?', en: 'Two square picture frames of areas 18 cm² and 8 cm² sit side by side on a shelf. What is their exact combined width?' },
            options: [
              { text: { vi: '5√2 cm', en: '5√2 cm' }, correct: true, feedback: { vi: 'Chính xác! √18 + √8 = 3√2 + 2√2 = 5√2 cm (khoảng 7,07 cm).', en: 'Exact! √18 + √8 = 3√2 + 2√2 = 5√2 cm (about 7.07 cm).' } },
              { text: { vi: '√26 cm', en: '√26 cm' }, feedback: { vi: 'Không cộng hai diện tích dưới dấu căn! Đưa thừa số ra ngoài trước: 3√2 + 2√2.', en: 'Do not add areas under the root! Factor out first: 3√2 + 2√2.' } },
              { text: { vi: '6√2 cm', en: '6√2 cm' }, feedback: { vi: 'Kiểm tra lại: √18 = 3√2 và √8 = 2√2, tổng là 5√2.', en: 'Check: √18 = 3√2 and √8 = 2√2, summing to 5√2.' } },
              { text: { vi: '26 cm', en: '26 cm' }, feedback: { vi: '18 và 8 là diện tích (cm²), phải lấy căn bậc hai để ra cạnh.', en: '18 and 8 are areas (cm²); take square roots for the sides.' } }
            ],
            explain: { vi: 'Chiều ngang bằng √18 + √8 = 3√2 + 2√2 = 5√2 cm.', en: 'Combined width is √18 + √8 = 3√2 + 2√2 = 5√2 cm.' } },

          { id: 'm9rs-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một mảnh đất hình vuông diện tích 32 m² và một mảnh hình vuông khác diện tích 50 m². Chu vi mảnh lớn hơn chu vi mảnh nhỏ bao nhiêu mét?', en: 'Two square plots have areas 32 m² and 50 m². By how many metres does the larger perimeter exceed the smaller one?' },
            options: [
              { text: { vi: '4√2 m', en: '4√2 m' }, correct: true, feedback: { vi: 'Chuẩn! Hiệu cạnh là √50 − √32 = 5√2 − 4√2 = √2 m, nên hiệu chu vi là 4√2 m.', en: 'Spot on! Side difference is 5√2 − 4√2 = √2 m, so the perimeter difference is 4√2 m.' } },
              { text: { vi: '√2 m', en: '√2 m' }, feedback: { vi: '√2 m mới là hiệu độ dài một cạnh; hình vuông có 4 cạnh nên hiệu chu vi là 4√2 m.', en: '√2 m is just one side difference; a square has 4 sides, so 4√2 m.' } },
              { text: { vi: '4√18 m', en: '4√18 m' }, feedback: { vi: 'Không trừ trực tiếp 50 − 32 dưới dấu căn! Rút gọn từng căn trước.', en: 'Do not subtract 50 − 32 inside the root! Simplify each root first.' } },
              { text: { vi: '72 m', en: '72 m' }, feedback: { vi: '72 là 4 · (50 − 32), nhầm giữa diện tích và độ dài cạnh.', en: '72 is 4 × (50 − 32), mixing up area and side length.' } }
            ],
            explain: { vi: '4√50 − 4√32 = 20√2 − 16√2 = 4√2 m.', en: '4√50 − 4√32 = 20√2 − 16√2 = 4√2 m.' } },

          { id: 'm9rs-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khổ giấy chuẩn có tỉ lệ chiều dài trên chiều rộng là √2 : 1. Nếu một tấm thiệp có chiều dài 10 cm theo đúng tỉ lệ đó, chiều rộng viết gọn nhất bằng bao nhiêu?', en: 'Standard paper has a length-to-width ratio of √2 : 1. If a card with that ratio is 10 cm long, what is its simplified exact width?' },
            options: [
              { text: { vi: '5√2 cm', en: '5√2 cm' }, correct: true, feedback: { vi: 'Đẹp! Trục căn ở mẫu: 10 / √2 = (10√2) / 2 = 5√2 cm (khoảng 7,07 cm).', en: 'Nice! Rationalize: 10 / √2 = (10√2) / 2 = 5√2 cm (about 7.07 cm).' } },
              { text: { vi: '10√2 cm', en: '10√2 cm' }, feedback: { vi: '10√2 ≈ 14,14 cm dài hơn cả chiều dài 10 cm rồi! Phải chia cho √2 chứ không nhân.', en: '10√2 ≈ 14.14 cm is longer than 10 cm! Divide by √2 instead of multiplying.' } },
              { text: { vi: '5 cm', en: '5 cm' }, feedback: { vi: 'Con đã chia 10 cho 2 mà quên nhân tử số với √2 khi trục căn.', en: 'You divided 10 by 2 but forgot to multiply the numerator by √2.' } },
              { text: { vi: '2√5 cm', en: '2√5 cm' }, feedback: { vi: 'Kiểm tra lại: 10 / √2 = 5√2 = √50, còn 2√5 = √20.', en: 'Check: 10 / √2 = 5√2 = √50, whereas 2√5 = √20.' } }
            ],
            explain: { vi: 'Chiều rộng là 10 / √2 = (10√2) / 2 = 5√2 cm.', en: 'The width is 10 / √2 = (10√2) / 2 = 5√2 cm.' } }
        ],
        mission: {
          vi: 'Đo chiều dài một tờ giấy A4 (khoảng 29,7 cm) rồi tính nhanh chiều rộng bằng công thức 29,7 / √2 = (29,7 · √2) / 2 ≈ 21 cm. Kiểm tra lại bằng thước kẻ xem có đúng chiều rộng thực tế của giấy A4 không!',
          en: 'Measure the length of an A4 sheet (about 29.7 cm), compute its width via 29.7 / √2 = (29.7 × √2) / 2 ≈ 21 cm, and verify against the sheet with a ruler!'
        }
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
