/* CHỜ ĐỐI CHIẾU SGK — m4-multiply-fractions: Nhân, chia phân số (Toán 4, Chương trình GDPT 2018).
 * Biên soạn mới 100% văn bản, câu hỏi và hình SVG.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', AMBER = '#b45309', GREEN = '#15803d', RED = '#dc2626', STROKE = '#78350f';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.85));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

  function frac(x, y, a, b, size, c1, c2) {
    var half = Math.round(size * 0.72);
    return T(x, y, String(a), String(a), { size: size, weight: 800, fill: c1 || INK }) +
      '<path d="M' + (x - half) + ',' + (y + Math.round(size * 0.28)) + ' L' + (x + half) + ',' + (y + Math.round(size * 0.28)) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      T(x, y + Math.round(size * 1.12), String(b), String(b), { size: size, weight: 800, fill: c2 || INK });
  }

  /* Grid of cols × rows equal cells; first takeC cols shaded yellow, first takeR rows shaded blue, overlap dark blue */
  function grid(x, y, w, h, cols, takeC, rows, takeR) {
    var s = '', cw = w / cols, rh = h / rows;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var inC = c < takeC, inR = r < takeR;
        var fill = '#fef3c7', cls = 'obj-cell';
        if (inC && inR) { fill = '#1d4ed8'; cls = 'obj-cell both'; }
        else if (inC) { fill = '#fde68a'; cls = 'obj-cell col'; }
        else if (inR) { fill = '#bfdbfe'; cls = 'obj-cell row'; }
        s += '<g class="' + cls + '"><rect x="' + (x + c * cw).toFixed(1) + '" y="' + (y + r * rh).toFixed(1) +
          '" width="' + cw.toFixed(1) + '" height="' + rh.toFixed(1) + '" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="3"/></g>';
      }
    }
    return s;
  }

  /* Bar cut into n equal pieces, first k coloured */
  function bar(x, y, w, h, n, k, fillOn) {
    var s = '', cw = w / n;
    for (var i = 0; i < n; i++) {
      s += '<g class="obj-pc' + (i < k ? ' on' : '') + '"><rect x="' + (x + i * cw).toFixed(1) + '" y="' + y +
        '" width="' + cw.toFixed(1) + '" height="' + h + '" fill="' + (i < k ? (fillOn || '#f59e0b') : '#fef3c7') +
        '" stroke="' + STROKE + '" stroke-width="3"/></g>';
    }
    return s;
  }

  /* Hook: 1/2 chocolate bar remaining (no 8-part grid shown) */
  var picHook = card(
    '<g class="obj-half"><rect x="44" y="42" width="156" height="96" rx="6" fill="#92400e" stroke="#451a03" stroke-width="4"/></g>' +
    '<g class="obj-eaten"><rect x="200" y="42" width="156" height="96" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 7"/></g>' +
    T(122, 98, '1/2', '1/2', { size: 30, weight: 800, fill: '#ffffff' }) +
    T(200, 178, 'Còn 1/2 thanh, lấy 1/4 phần đó', '1/2 bar left, take 1/4 of it', { size: 21, weight: 800, fill: INK }), 236
  );

  /* Why Chain 1: 2/3 × 4/5 = 8/15 */
  var picMul1 = card(
    grid(48, 28, 304, 110, 5, 4, 1, 0) +
    T(200, 176, 'Chia 5 cột, tô 4 cột: 4/5', '5 columns, shade 4: 4/5', { size: 21, weight: 800, fill: AMBER }), 234
  );
  var picMul2 = card(
    grid(48, 28, 304, 110, 5, 4, 3, 2) +
    T(200, 176, 'Chia 3 hàng, tô 2 hàng', 'Cut 3 rows, shade 2 rows', { size: 21, weight: 800, fill: BLUE }), 234
  );
  var picMul3 = card(
    frac(66, 78, 2, 3, 36, BLUE, BLUE) +
    T(116, 92, '×', '×', { size: 34, weight: 800, fill: INK }) +
    frac(166, 78, 4, 5, 36, AMBER, AMBER) +
    T(218, 92, '=', '=', { size: 34, weight: 800, fill: INK }) +
    frac(286, 78, 8, 15, 36, GREEN, GREEN) +
    T(200, 176, '8 ô đậm trong 15 ô', '8 dark squares of 15', { size: 21, weight: 800, fill: GREEN }), 234
  );

  /* Check 1: 3/5 × 1/2 (5 cols × 2 rows, 3 dark) — does NOT print 3/10 */
  var picCheckMul = card(
    grid(48, 32, 304, 120, 5, 3, 2, 1) +
    T(200, 186, '3/5 × 1/2', '3/5 × 1/2', { size: 26, weight: 800, fill: INK }), 216
  );

  /* Why Chain 2: 3 × 2/7 = 6/7 */
  var picNat1 = card(
    bar(44, 24, 312, 34, 7, 2) +
    bar(44, 68, 312, 34, 7, 2) +
    bar(44, 112, 312, 34, 7, 2) +
    T(200, 182, 'Ba lần lấy 2/7 băng giấy', 'Three times 2/7 of a strip', { size: 21, weight: 800, fill: AMBER }), 236
  );
  var picNat2 = card(
    bar(44, 42, 312, 54, 7, 6, '#15803d') +
    T(200, 146, '3 × 2/7 = 6/7', '3 × 2/7 = 6/7', { size: 28, weight: 800, fill: GREEN }) +
    T(200, 186, 'Mẫu số vẫn là 7', 'Denominator stays 7', { size: 21, weight: 800, fill: INK }), 238
  );

  /* Why Chain 3: 2 : 1/3 = 6 */
  var picDiv1 = card(
    bar(44, 34, 312, 42, 3, 3, '#fde68a') +
    bar(44, 92, 312, 42, 3, 3, '#fde68a') +
    T(200, 176, '2 băng, mỗi băng có 3 đoạn 1/3', '2 strips, each has 3 thirds', { size: 21, weight: 800, fill: BLUE }), 234
  );
  var picDiv2 = card(
    T(72, 92, '2', '2', { size: 36, weight: 800, fill: INK }) +
    T(106, 92, ':', '÷', { size: 36, enSize: 36, weight: 800, fill: INK }) +
    frac(154, 78, 1, 3, 34, BLUE, BLUE) +
    T(204, 92, '=', '=', { size: 34, weight: 800, fill: INK }) +
    T(286, 92, '2 × 3 = 6', '2 × 3 = 6', { size: 32, weight: 800, fill: GREEN }) +
    T(200, 176, 'Nhân với phân số đảo ngược', 'Multiply by flipped fraction', { size: 21, weight: 800, fill: GREEN }), 234
  );

  /* Check 2: 3 : 1/4 = ? (3 bars each cut in 4, no answer printed) */
  var picCheckDiv = card(
    bar(44, 24, 312, 36, 4, 4, '#bfdbfe') +
    bar(44, 72, 312, 36, 4, 4, '#bfdbfe') +
    bar(44, 120, 312, 36, 4, 4, '#bfdbfe') +
    T(200, 192, 'Mỗi đoạn là 1/4 băng', 'Each piece is 1/4 strip', { size: 21, weight: 800, fill: INK }), 244
  );

  /* Practice connect: 2/3 of 3/4 (4 cols × 3 rows, 6 dark) */
  var picConnect = card(
    grid(80, 24, 240, 126, 4, 3, 3, 2) +
    T(200, 188, 'Lấy 2/3 của phần 3/4', 'Take 2/3 of 3/4', { size: 21, weight: 800, fill: BLUE }), 240
  );

  /* Summary map: 4 cards, viewBox 400 × 820 */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 820" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="820" rx="16" fill="#f8fafc"/>';
    s += '<rect x="14" y="16" width="372" height="184" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += grid(48, 30, 304, 78, 5, 4, 3, 2);
    s += T(200, 142, 'Nhân phân số: 2/3 × 4/5 = 8/15', 'Multiply: 2/3 × 4/5 = 8/15', { size: 21, weight: 800, fill: BLUE });

    s += '<rect x="14" y="216" width="372" height="184" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += bar(48, 236, 304, 52, 7, 6, '#15803d');
    s += T(200, 332, 'Số tự nhiên: 3 × 2/7 = 6/7', 'Whole number: 3 × 2/7 = 6/7', { size: 21, weight: 800, fill: GREEN });

    s += '<rect x="14" y="416" width="372" height="184" rx="14" fill="#fff" stroke="' + AMBER + '" stroke-width="3"/>';
    s += bar(48, 430, 304, 30, 3, 3, '#fde68a') + bar(48, 468, 304, 30, 3, 3, '#fde68a');
    s += T(200, 536, 'Chia phân số: 2 : 1/3 = 2 × 3', 'Divide: 2 ÷ 1/3 = 2 × 3', { size: 21, weight: 800, fill: AMBER });

    s += '<rect x="14" y="616" width="372" height="184" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3"/>';
    s += grid(80, 632, 240, 68, 3, 1, 2, 1);
    s += T(200, 736, 'Nhân số bé hơn 1 sẽ nhỏ đi', 'Times less than 1: smaller', { size: 21, weight: 800, fill: RED });
    return s + '</svg>';
  })();

  /* Apply figure: pitcher 7/2 L and 1/4 L cup */
  var picApply = card(
    '<g class="obj-jug"><rect x="64" y="40" width="94" height="114" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>' +
    '<rect x="68" y="68" width="86" height="82" rx="10" fill="#fb923c"/></g>' +
    T(111, 114, '7/2 L', '7/2 L', { size: 24, weight: 800, fill: '#ffffff' }) +
    arrow(176, 98, 232, 98, INK, 5) +
    '<g class="obj-cup"><rect x="268" y="112" width="40" height="42" rx="6" fill="#ffedd5" stroke="#b45309" stroke-width="4"/>' +
    '<rect x="272" y="122" width="32" height="29" rx="4" fill="#fb923c"/></g>' +
    T(288, 96, '1/4 L', '1/4 L', { size: 24, weight: 800, fill: INK }) +
    T(200, 192, 'Rót đều từ bình sang cốc nhỏ', 'Pour from jug into small cups', { size: 21, weight: 800, fill: INK }), 246
  );

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-multiply-fractions',
    version: 1,
    minutes: 20,
    summary: q('Lấy một phần của một phần thì nhân hai phân số; hỏi có mấy lần một phần thì chia phân số.', 'Taking part of a part multiplies fractions; asking how many parts fit divides fractions.'),

    terms: [
      { vi: 'tích hai phân số', en: 'product of fractions', note: q('tử nhân tử, mẫu nhân mẫu', 'multiply numerators and denominators') },
      { vi: 'phân số đảo ngược', en: 'flipped fraction', note: q('đổi chỗ tử số và mẫu số, như 2/3 thành 3/2', 'swap numerator and denominator, like 2/3 to 3/2') },
      { vi: 'rút gọn phân số', en: 'simplify a fraction', note: q('chia cả tử và mẫu cho cùng một số tự nhiên lớn hơn 1', 'divide top and bottom by the same whole number above 1') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Phép nhân phân số Toán 4', 'Multiplying fractions Grade 4 (Vietnamese)'),
        url: search('Toán 4 phép nhân phân số kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Phép chia phân số Toán 4', 'Dividing fractions Grade 4 (Vietnamese)'),
        url: search('Toán 4 phép chia phân số kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhân và chia phân số bằng hình (tiếng Anh)', 'Multiply and divide fractions visually (English)'),
        url: search('multiplying and dividing fractions area model kids') }
    ],

    steps: {
      hook: {
        scenario: q('Thanh sô-cô-la chỉ còn 1/2 thanh. An ăn 1/4 của phần còn lại đó.', 'Only 1/2 of a chocolate bar is left. An eats 1/4 of that remaining part.'),
        figure: { svg: picHook, alt: q('Thanh sô-cô-la còn lại 1/2 màu nâu, nửa kia nét đứt.', 'Chocolate bar with 1/2 brown remaining and the other half dashed.') },
        prompt: q('An đã ăn mấy phần của cả thanh sô-cô-la?', 'What fraction of the whole chocolate bar did An eat?'),
        options: [
          { text: q('1/6 cả thanh', '1/6 of the bar') },
          { text: q('1/8 cả thanh', '1/8 of the bar') },
          { text: q('1/2 cả thanh', '1/2 of the bar') }
        ],
        answer: 1,
        reveal: q('An ăn 1/8 cả thanh. Chia nửa thanh thành 4 phần thì cả thanh có 8 phần bằng nhau, An ăn 1 phần. Hôm nay con sẽ tự tay cắt thanh sô-cô-la để thấy quy tắc nhân, chia phân số.', 'An ate 1/8 of the bar. Cutting the half into 4 makes 8 equal parts in the whole bar, and An took 1. Today you will cut bars yourself to see how multiplying and dividing fractions work.')
      },

      explore: {
        intro: q('Con thử cắt thanh sô-cô-la theo chiều dọc và chiều ngang, rồi sang thẻ **Đoán trước** để kiểm chứng.', 'Cut the chocolate bar vertically and horizontally, then switch to **Predict first** to test your guess.'),
        widget: 'm4-multiply-fractions/area',
        tasks: [
          { id: 'make-two', auto: true, text: q('Chia thanh sô-cô-la khớp đề và chọn đúng phân số cho ít nhất 2 đề.', 'Match the chocolate bar to the task and pick the right fraction for at least 2 tasks.') },
          { id: 'predict-smaller', auto: true, text: q('Sang mục Đoán trước: đoán 1/2 của 1/3 lớn hơn, bằng hay nhỏ hơn 1/3 rồi bấm Xem kết quả.', 'In Predict first: predict whether 1/2 of 1/3 is larger, equal to, or smaller than 1/3, then press View result.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Nhân hai phân số là lấy một phần **của** một phần, không cần quy đồng mẫu số.', 'Multiplying two fractions takes a part **of** a part, with no common denominator needed.') },
          { type: 'chain', title: q('Vì sao 2/3 × 4/5 = 8/15?', 'Why is 2/3 × 4/5 = 8/15?'), items: [
            { svg: picMul1, alt: q('Thanh chữ nhật chia 5 cột, tô 4 cột màu vàng là 4/5.', 'Rectangle split into 5 columns with 4 shaded yellow for 4/5.'),
              text: q('Chia thanh dọc thành 5 cột, tô 4 cột là 4/5.', 'Cut vertically into 5 columns and shade 4 for 4/5.') },
            { svg: picMul2, alt: q('Lưới 5 cột 3 hàng, có 8 ô xanh đậm tô hai lần.', 'Grid of 5 columns by 3 rows with 8 dark blue double-shaded squares.'),
              text: q('Cắt ngang 3 hàng, lấy 2 hàng trong phần đã tô.', 'Cut 3 rows across and take 2 rows of the shaded part.') },
            { svg: picMul3, alt: q('Phép tính 2/3 nhân 4/5 bằng 8/15, ứng với 8 ô đậm trong 15 ô.', 'Calculation 2/3 times 4/5 equals 8/15, showing 8 dark squares of 15.'),
              text: q('Nhân tử với tử (8), nhân mẫu với mẫu (15).', 'Multiply tops (8), multiply bottoms (15).') }
          ] },
          { type: 'check', question: { id: 'c-mul-grid', type: 'mcq',
            prompt: q('Hình chia 5 cột, 2 hàng. Phần tô đậm là tích 3/5 × 1/2, bằng phân số nào?', 'The bar has 5 columns and 2 rows. What fraction is the dark part 3/5 × 1/2?'),
            figure: { svg: picCheckMul, alt: q('Lưới 5 cột 2 hàng, có 3 ô tô xanh đậm.', 'Grid of 5 columns and 2 rows with 3 dark blue squares.') },
            options: [
              { text: q('4/7', '4/7'), feedback: q('Con đếm lại số ô đậm và tổng số ô trong lưới, đừng cộng tử với tử hay mẫu với mẫu.', 'Count the dark squares and total squares in the grid instead of adding top and bottom.') },
              { text: q('3/7', '3/7'), feedback: q('Số ô đậm đúng rồi, nhưng con đếm lại cả lưới có tất cả mấy ô bằng nhau.', 'The dark count matches, now count all equal squares in the whole grid.') },
              { text: q('3/10', '3/10'), correct: true, feedback: q('Chuẩn rồi! Có 3 ô đậm trong tổng 5 × 2 = 10 ô bằng nhau.', 'Right! There are 3 dark squares out of 5 × 2 = 10 equal squares.') }
            ],
            explain: q('Nhân tử với tử (3 × 1 = 3) và mẫu với mẫu (5 × 2 = 10), được 3/10.', 'Multiply tops (3 × 1 = 3) and bottoms (5 × 2 = 10) to get 3/10.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nhân thì kết quả luôn lớn hơn.”** Khi nhân với phân số bé hơn 1, ta chỉ lấy một phần của vật cũ nên kết quả nhỏ đi.', '**“Multiplying always makes a bigger number.”** Multiplying by a fraction under 1 takes only part of the amount, so it gets smaller.') },
          { type: 'chain', title: q('Nhân phân số với số tự nhiên', 'Multiplying by a whole number'), items: [
            { svg: picNat1, alt: q('Ba băng giấy đều chia 7 phần, mỗi băng tô 2 phần là 2/7.', 'Three strips cut into 7 parts each, 2 parts shaded on each strip.'),
              text: q('Lấy 2/7 băng giấy lặp lại 3 lần.', 'Take 2/7 of a strip 3 times.') },
            { svg: picNat2, alt: q('Một băng 7 phần tô 6 phần, ghi 3 nhân 2/7 bằng 6/7.', 'One 7-part strip with 6 shaded, labelled 3 times 2/7 equals 6/7.'),
              text: q('Nhân số tự nhiên với tử số, giữ nguyên mẫu số.', 'Multiply the whole number by the numerator; keep the denominator.') }
          ] },
          { type: 'chain', title: q('Chia cho một phân số', 'Dividing by a fraction'), items: [
            { svg: picDiv1, alt: q('Hai băng giấy nguyên cắt thành các đoạn 1/3, tổng cộng 6 đoạn.', 'Two whole strips cut into thirds, making 6 pieces in all.'),
              text: q('2 : 1/3 hỏi: 2 băng có mấy đoạn 1/3?', '2 ÷ 1/3 asks how many thirds fit in 2 strips.') },
            { svg: picDiv2, alt: q('Phép tính 2 chia 1/3 bằng 2 nhân 3 bằng 6.', 'Calculation 2 divided by 1/3 equals 2 times 3 equals 6.'),
              text: q('Chia cho phân số là nhân với phân số đảo ngược.', 'Dividing by a fraction multiplies by the flipped fraction.') }
          ] },
          { type: 'check', question: { id: 'c-div-pic', type: 'mcq',
            prompt: q('Có 3 băng giấy nguyên, cắt thành các đoạn 1/4 băng. Phép chia 3 : 1/4 bằng mấy?', 'Three whole strips are cut into 1/4 pieces. What is 3 ÷ 1/4?'),
            figure: { svg: picCheckDiv, alt: q('Ba băng giấy giống nhau, mỗi băng chia thành 4 đoạn bằng nhau 1/4.', 'Three equal strips, each cut into 4 equal quarter pieces.') },
            options: [
              { text: q('12 đoạn', '12 pieces'), correct: true, feedback: q('Đúng rồi! Mỗi băng có 4 đoạn nên 3 băng có 3 × 4 = 12 đoạn.', 'Right! Each strip has 4 pieces, so 3 strips have 3 × 4 = 12 pieces.') },
              { text: q('3/4 đoạn', '3/4 piece'), feedback: q('Con đang lấy 3 × 1/4 rồi. Con đếm trực tiếp xem cả 3 băng có mấy đoạn nhỏ.', 'That is 3 × 1/4. Count how many small quarter pieces are in all 3 strips.') },
              { text: q('7 đoạn', '7 pieces'), feedback: q('Con vừa cộng hai số trong đề. Con đếm từng hàng 4 đoạn rồi gộp cả 3 băng.', 'That adds the two numbers. Count 4 pieces per strip across all 3 strips.') }
            ],
            explain: q('Mỗi băng có 4 đoạn 1/4, nên 3 : 1/4 = 3 × 4/1 = 12 đoạn.', 'Each strip has 4 quarters, so 3 ÷ 1/4 = 3 × 4/1 = 12 pieces.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chia thì kết quả luôn nhỏ đi.”** Khi chia cho phân số bé hơn 1, mỗi miếng rất nhỏ nên ta đếm được nhiều miếng hơn.', '**“Dividing always makes a smaller number.”** Dividing by a fraction under 1 cuts tiny pieces, so you count more of them.') },
          { type: 'callout', kind: 'model', text: q('Hình lưới giúp con hiểu với số nhỏ. Với phân số lớn hơn, quy tắc nhân tử với tử, mẫu với mẫu vẫn đúng.', 'Grids show the idea with small numbers. For larger fractions, the same rule still works.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 thẻ: nhân hai phân số 2/3 nhân 4/5 bằng 8/15; nhân số tự nhiên 3 nhân 2/7 bằng 6/7; chia phân số 2 chia 1/3 bằng 2 nhân 3; nhân phân số bé hơn 1 sẽ nhỏ đi.', 'Map of 4 cards: multiply 2/3 times 4/5 equals 8/15; whole number 3 times 2/7 equals 6/7; divide 2 divided by 1/3 equals 2 times 3; multiplying by under 1 shrinks.'),
          caption: q('Bốn ý chính của bài.', 'Four key ideas of the lesson.') },
        keyPoints: [
          { svg: picMul3, alt: q('2/3 nhân 4/5 bằng 8/15.', '2/3 times 4/5 equals 8/15.'), text: q('Nhân tử với tử, mẫu với mẫu.', 'Multiply tops, multiply bottoms.') },
          { svg: picNat2, alt: q('3 nhân 2/7 bằng 6/7.', '3 times 2/7 equals 6/7.'), text: q('Nhân số tự nhiên: giữ nguyên mẫu.', 'Whole number: keep denominator.') },
          { svg: picDiv2, alt: q('2 chia 1/3 bằng 6.', '2 divided by 1/3 equals 6.'), text: q('Chia phân số: nhân phân số đảo ngược.', 'Divide: multiply flipped fraction.') },
          { svg: picMul2, alt: q('Lưới 5 cột 3 hàng.', '5 by 3 grid.'), text: q('Nhân số bé hơn 1 sẽ nhỏ đi.', 'Under 1 makes product smaller.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Con đã hiểu ý nghĩa tử số và mẫu số ở bài Phân số; hôm nay con dùng lưới ô để nhân, chia chúng.', 'You learned numerators and denominators in Fractions; today you use grids to multiply and divide them.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-mul-connect', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Phân số: tô 3/4 tờ giấy rồi lấy 2/3 của phần đó. Phần lấy ra bằng phân số tối giản nào?', 'Linking Fractions: shade 3/4 of a sheet, then take 2/3 of that. What is this part in simplest form?'),
            figure: { svg: picConnect, alt: q('Lưới 4 cột 3 hàng, có 3 cột tô vàng và 2 hàng tô xanh, chỗ chung màu xanh đậm.', 'Grid of 4 columns and 3 rows, 3 columns yellow and 2 rows blue, dark blue where they overlap.') },
            options: [
              { text: q('5/7', '5/7'), feedback: q('Con vừa cộng tử với tử, mẫu với mẫu. Con thử đếm ô xanh đậm và đếm tất cả các ô.', 'That adds the tops and the bottoms. Count the dark squares, then all the squares.') },
              { text: q('6/7', '6/7'), feedback: q('Tử số tìm đúng cách rồi. Con đếm lại xem cả tờ giấy có mấy ô bằng nhau.', 'The top number was found the right way. Count again how many equal squares are in the whole sheet.') },
              { text: q('1/2', '1/2'), correct: true, feedback: q('Đúng rồi! Có 6 ô đậm trong 12 ô: 6/12 rút gọn thành 1/2.', 'Right! There are 6 dark squares out of 12: 6/12 simplifies to 1/2.') }
            ],
            explain: q('2/3 × 3/4 = 6/12. Chia cả tử và mẫu cho 6, được 1/2.', '2/3 × 3/4 = 6/12. Divide top and bottom by 6 to get 1/2.') },

          { id: 'p-nat', type: 'mcq', kind: 'compute',
            prompt: q('Tính 4 × 2/9.', 'Calculate 4 × 2/9.'),
            options: [
              { text: q('8/36', '8/36'), feedback: q('Cách này nhân 4 với cả mẫu số. Lấy 4 lần thì mỗi phần có nhỏ đi không?', 'This multiplied the bottom by 4 too. Do the pieces get smaller when you take 4 lots?') },
              { text: q('6/9', '6/9'), feedback: q('Đây là 4 cộng 2. Con vẽ 4 lần, mỗi lần 2 phần rồi đếm.', 'This is 4 plus 2. Draw 4 lots of 2 parts and count.') },
              { text: q('8/9', '8/9'), correct: true, feedback: q('Chuẩn rồi! 4 × 2 = 8 và giữ nguyên mẫu số 9, được 8/9.', 'Right! 4 × 2 = 8 and keep denominator 9, giving 8/9.') }
            ],
            explain: q('Nhân số tự nhiên với tử số và giữ nguyên mẫu số: 4 × 2/9 = 8/9.', 'Multiply the whole number by the numerator and keep the denominator: 4 × 2/9 = 8/9.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam tính 3/5 : 2/7 bằng cách viết 5/3 × 2/7 = 10/21. Nam nhầm ở đâu?', 'Nam computed 3/5 ÷ 2/7 by writing 5/3 × 2/7 = 10/21. What did Nam do wrong?'),
            options: [
              { text: q('Đảo ngược nhầm phân số thứ nhất', 'Flipped the first fraction by mistake'), correct: true, feedback: q('Con bắt lỗi chuẩn rồi! Phải giữ nguyên 3/5 và đảo ngược phân số thứ hai là 2/7.', 'Spot on! Keep 3/5 the same and flip the second fraction 2/7.') },
              { text: q('Tính sai 5 × 2 hoặc 3 × 7', 'Worked out 5 × 2 or 3 × 7 wrongly'), feedback: q('5 × 2 = 10 và 3 × 7 = 21 đều đúng. Con xem lại bước viết phép nhân.', '5 × 2 = 10 and 3 × 7 = 21 are both right. Look again at how the multiplication was set up.') },
              { text: q('Chưa quy đồng hai phân số trước', 'Did not make denominators match first'), feedback: q('Khi chia bằng cách này thì không cần quy đồng. Con tự viết phép nhân rồi so với bài của Nam.', 'This way of dividing needs no common denominator. Write the multiplication yourself and compare.') }
            ],
            explain: q('Chia cho 2/7 thì giữ nguyên 3/5 và nhân với 7/2, được 21/10.', 'Dividing by 2/7 keeps 3/5 and multiplies by 7/2, giving 21/10.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Trong phép tính 4/5 × 1/2, nếu thay 1/2 bằng 3/2 thì tích mới thế nào so với 4/5?', 'In 4/5 × 1/2, if 1/2 is replaced by 3/2, how does the new product compare with 4/5?'),
            options: [
              { text: q('Nhỏ hơn 4/5 vì vẫn nhân phân số', 'Smaller than 4/5 as it is a fraction'), feedback: q('Con xem 3/2 lớn hơn hay bé hơn 1. Nếu lấy hơn 1 lần của 4/5 thì kết quả ra sao?', 'Check if 3/2 is greater or less than 1. Taking more than 1 lot of 4/5 gives what?') },
              { text: q('Lớn hơn 4/5 vì 3/2 lớn hơn 1', 'Larger than 4/5 because 3/2 exceeds 1'), correct: true, feedback: q('Đúng rồi! 3/2 lớn hơn 1 nên lấy 3/2 của 4/5 sẽ nhiều hơn 4/5 ban đầu.', 'Right! Since 3/2 is greater than 1, 3/2 of 4/5 is larger than 4/5.') },
              { text: q('Bằng 4/5 vì mẫu số vẫn là 2', 'Equal to 4/5 as the bottom is still 2'), feedback: q('Lấy 2/2 của 4/5 thì được đúng 4/5. Con so 3/2 với 2/2 xem.', '2/2 of 4/5 is exactly 4/5. Compare 3/2 with 2/2.') }
            ],
            explain: q('3/2 lớn hơn 1 nên 4/5 × 3/2 = 12/10, lớn hơn 4/5.', '3/2 is greater than 1, so 4/5 × 3/2 = 12/10, which is larger than 4/5.') }
        ]
      },

      apply: {
        intro: q('Rót nước vào cốc hay chia nhỏ công thức làm bánh đều dùng nhân, chia phân số. Con thử giải hai tình huống thật nhé.', 'Pouring drinks into cups and scaling recipes both use multiplying and dividing fractions. Try these two real cases.'),
        figure: { svg: picApply,
          alt: q('Bình nước cam 7/2 lít có mũi tên chỉ sang cốc nhỏ 1/4 lít.', 'A 7/2 litre juice jug with an arrow pointing to a 1/4 litre cup.'),
          caption: q('Bình 7/2 lít rót sang cốc 1/4 lít.', 'Pouring a 7/2 L jug into 1/4 L cups.') },
        questions: [
          { id: 'a-juice', type: 'mcq', kind: 'real-world',
            prompt: q('Bình có 7/2 lít nước cam, rót đều vào các cốc nhỏ, mỗi cốc 1/4 lít. Rót được mấy cốc?', 'A jug holds 7/2 litres of orange juice, poured into 1/4 litre cups. How many cups are filled?'),
            options: [
              { text: q('7 cốc', '7 cups'), feedback: q('Con xem 1 lít rót được mấy cốc 1/4 lít, rồi thử với 7/2 lít xem được bao nhiêu.', 'Check how many 1/4 L cups fill 1 litre, then apply that to 7/2 litres.') },
              { text: q('11 cốc', '11 cups'), feedback: q('Số 11 là 7 cộng 4. Con thử xem 1 lít rót được mấy cốc 1/4 lít.', '11 is 7 plus 4. First see how many 1/4 L cups 1 litre fills.') },
              { text: q('14 cốc', '14 cups'), correct: true, feedback: q('Chuẩn rồi! 7/2 : 1/4 = 7/2 × 4/1 = 28/2 = 14 cốc.', 'Right! 7/2 ÷ 1/4 = 7/2 × 4/1 = 28/2 = 14 cups.') }
            ],
            explain: q('Tìm số cốc 1/4 lít trong 7/2 lít: 7/2 : 1/4 = 7/2 × 4 = 14 cốc.', 'Count 1/4 L cups in 7/2 L: 7/2 ÷ 1/4 = 7/2 × 4 = 14 cups.') },

          { id: 'a-recipe', type: 'mcq', kind: 'real-world',
            prompt: q('Một mẻ bánh chuối cần 5/6 cốc đường. An chỉ làm 1/2 mẻ bánh thì cần bao nhiêu cốc đường?', 'A banana cake batch needs 5/6 cup of sugar. An makes 1/2 of a batch. How much sugar is needed?'),
            options: [
              { text: q('5/12 cốc đường', '5/12 cup of sugar'), correct: true, feedback: q('Đúng rồi! 1/2 của 5/6 là 5/6 × 1/2 = 5/12 cốc đường.', 'Right! 1/2 of 5/6 is 5/6 × 1/2 = 5/12 cup of sugar.') },
              { text: q('5/3 cốc đường', '5/3 cups of sugar'), feedback: q('5/3 còn nhiều hơn cả 5/6 của một mẻ nguyên. Làm nửa mẻ thì lượng đường phải giảm đi.', '5/3 is more than a full batch of 5/6. Half a batch needs less sugar.') },
              { text: q('6/8 cốc đường', '6/8 cup of sugar'), feedback: q('Cách này cộng tử với tử, mẫu với mẫu. Con so 6/8 với một nửa của 5/6 xem có hợp lí không.', 'This added tops and bottoms. Compare 6/8 with half of 5/6. Does it make sense?') }
            ],
            explain: q('Nửa mẻ bánh cần 1/2 của 5/6 cốc: 5/6 × 1/2 = 5/12 cốc đường.', 'Half a batch needs 1/2 of 5/6 cup: 5/6 × 1/2 = 5/12 cup of sugar.') }
        ],
        mission: q('Con gấp đôi tờ giấy theo chiều dọc, rồi gấp tư theo chiều ngang. Mở ra, tô 3/4 của một nửa và đọc xem đó là mấy phần tờ giấy.', 'Fold a sheet in half lengthways, then into quarters across. Unfold, shade 3/4 of one half and say what fraction of the sheet that is.')
      },

      review: {
        cards: [
          { id: 'r-mul-rule', front: q('Muốn nhân hai phân số, ta làm thế nào?', 'How do you multiply two fractions?'),
            back: q('Lấy tử số nhân tử số, mẫu số nhân mẫu số; không cần quy đồng mẫu.', 'Multiply numerator by numerator and denominator by denominator; no common denominator needed.'),
            figure: { svg: picMul3, alt: q('2/3 nhân 4/5 bằng 8/15.', '2/3 times 4/5 equals 8/15.') } },
          { id: 'r-whole', front: q('Vì sao 3 × 2/7 = 6/7 chứ không phải 6/21?', 'Why is 3 × 2/7 = 6/7 and not 6/21?'),
            back: q('Vì ta lấy 3 lần của 2 phần bảy nên kích cỡ mỗi phần vẫn là 1/7, giữ nguyên mẫu số 7.', 'Taking 3 lots of 2 sevenths keeps each piece a seventh, so the denominator stays 7.') },
          { id: 'r-div-rule', front: q('Muốn chia cho một phân số, ta làm thế nào?', 'How do you divide by a fraction?'),
            back: q('Giữ nguyên số bị chia rồi nhân với phân số đảo ngược của số chia.', 'Keep the first number and multiply by the flipped second fraction.'),
            figure: { svg: picDiv2, alt: q('2 chia 1/3 bằng 2 nhân 3 bằng 6.', '2 divided by 1/3 equals 2 times 3 equals 6.') } },
          { id: 'r-smaller', front: q('Nhân một phân số với phân số bé hơn 1 thì kết quả lớn hơn hay nhỏ hơn?', 'Does multiplying by a fraction under 1 make the result larger or smaller?'),
            back: q('Nhỏ hơn, vì ta chỉ lấy một phần nhỏ hơn trọn vẹn của số ban đầu.', 'Smaller, because you take less than one whole lot of the starting number.') },
          { id: 'r-div-bigger', front: q('Vì sao 2 : 1/3 lại lớn hơn 2?', 'Why is 2 ÷ 1/3 greater than 2?'),
            back: q('Vì mỗi đoạn 1/3 rất nhỏ nên trong 2 băng nguyên cắt được tới 6 đoạn.', 'Each 1/3 piece is small, so 2 whole strips contain 6 pieces.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
