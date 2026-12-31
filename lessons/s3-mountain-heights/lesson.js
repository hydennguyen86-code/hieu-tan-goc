/* s3-mountain-heights - Núi, đồi cao bao nhiêu mét? (TNXH 3 Bề mặt Trái Đất x Toán 3 Các số đến 100 000).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Real heights: Phan-xi-păng 3 147 m (MONRE 2010), Phu Luông 2 985 m, Ba Vì 1 296 m, Bà Đen 986 m (tayninh.gov.vn), Chứa Chan 837 m.
 * School hill height (140 m) is an assumed illustrative number (giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Ba Den (986 m, 3 digits) vs Ba Vi (1 296 m, 4 digits) */
  var figHook = card(
    '<rect x="12" y="10" width="182" height="224" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<polygon points="36,148 103,64 170,148" fill="' + ORANGE + '" opacity="0.25" stroke="' + ORANGE + '" stroke-width="2.4"/>' +
    B(103, 38, 'Núi Bà Đen', 'Ba Den Mtn', 18, ORANGE) +
    F(103, 184, '986 m', ORANGE, 20) +
    B(103, 208, '(3 chữ số)', '(3 digits)', 18, MUTED) +
    '<rect x="206" y="10" width="182" height="224" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<polygon points="228,148 297,46 366,148" fill="' + BLUE + '" opacity="0.25" stroke="' + BLUE + '" stroke-width="2.4"/>' +
    B(297, 38, 'Núi Ba Vì', 'Ba Vi Mtn', 18, BLUE) +
    F(297, 184, '1 296 m', BLUE, 20) +
    B(297, 208, '(4 chữ số)', '(4 digits)', 18, MUTED), 246);

  /* Why chain 1: Landforms (plain, hill, mountain) */
  var picForms = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Đồi: thấp, đỉnh tròn, sườn thoải', 'Hill: lower, round top, gentle', 18, GREEN) +
    B(200, 86, 'Đồng bằng: thấp, rất bằng phẳng', 'Plain: low and very flat', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 150, 'Núi: cao hơn hẳn, sườn dốc', 'Mountain: much taller, steep', 18, BLUE) +
    B(200, 200, 'Ví dụ: Phan-xi-păng 3 147 m', 'Example: Fansipan 3,147 m', 18, INK), 242);

  /* Why chain 2: Compare multi-digit numbers & round to hundreds */
  var picNum = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 36, 'So số chữ số trước (4 > 3):', 'Compare digit count first:', 18, PURPLE) +
    F(200, 92, '1 296 m > 986 m', INK, 20) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 150, 'Làm tròn đến hàng trăm:', 'Round to nearest 100:', 18, ORANGE) +
    F(200, 206, '1 240 ≈ 1 200 · 870 ≈ 900', ORANGE, 18), 242);

  /* Connect figure: Vertical bar chart of 4 heights */
  var picBars = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    seg(24, 166, 376, 166, INK, 2) +
    '<rect x="34" y="160" width="66" height="6" rx="4" fill="' + GREEN + '"/>' +
    F(67, 150, '140', GREEN, 18) + B(67, 192, 'Đồi', 'Hill', 18, GREEN) +
    '<rect x="122" y="128" width="66" height="38" rx="4" fill="' + ORANGE + '"/>' +
    F(155, 118, '986', ORANGE, 18) + B(155, 192, 'Bà Đen', 'Ba Den', 18, ORANGE) +
    '<rect x="210" y="117" width="66" height="49" rx="4" fill="' + BLUE + '"/>' +
    F(243, 107, '1 296', BLUE, 18) + B(243, 192, 'Ba Vì', 'Ba Vi', 18, BLUE) +
    '<rect x="298" y="46" width="66" height="120" rx="4" fill="' + PURPLE + '"/>' +
    F(331, 38, '3 147', PURPLE, 18) + B(331, 192, 'Fansipan', 'Fansipan', 18, PURPLE), 248);

  /* Apply figure: Real Vietnam heights table (+ assumed hill) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.purple + '"/>' +
    B(200, 36, 'Độ cao vài địa điểm (m)', 'Heights of places (m)', 18, PURPLE) +
    seg(12, 70, 388, 70, PURPLE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(236, 70, 236, 234, '#cbd5e1', 1.8) +
    B(124, 92, 'Đỉnh Phu Luông', 'Phu Luong Peak', 18, PURPLE) + F(312, 105, '2 985 m', PURPLE, 19) +
    B(124, 146, 'Núi Chứa Chan', 'Chua Chan peak', 18, BLUE) + F(312, 159, '837 m', BLUE, 19) +
    B(124, 200, 'Đồi gần trường*', 'School hill*', 18, GREEN) + F(312, 213, '140 m', GREEN, 19), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="24" y="10" width="432" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'NÚI, ĐỒI & SỐ ĐẾN 100 000', 'MOUNTAINS, HILLS & NUMBERS', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Đồi & Đồng bằng', 'Hills & Plains', 18, GREEN) +
      B(122, 196, 'Đồi: đỉnh tròn', 'Hill: round top', 18, INK) +
      B(122, 252, 'Đồng bằng phẳng', 'Plains are flat', 18, GREEN);
    s += cell(245, 100, BLUE) + B(357, 140, 'Núi cao', 'Mountains', 18, BLUE) +
      B(357, 196, 'Cao, sườn dốc', 'Tall and steep', 18, INK) +
      B(357, 252, 'Fansipan 3 147 m', 'Fansipan 3,147 m', 18, PURPLE);
    s += cell(10, 322, PURPLE) + B(122, 362, 'So sánh số lớn', 'Compare numbers', 18, PURPLE) +
      B(122, 418, 'Nhiều chữ số hơn', 'More digits wins', 18, INK) +
      B(122, 474, 'So từ trái qua phải', 'Left to right', 18, PURPLE);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Làm tròn trăm', 'Round to 100', 18, ORANGE) +
      B(357, 418, 'Xem hàng chục', 'Check tens digit', 18, INK) +
      B(357, 474, 'Từ 5 làm tròn lên', '5 to 9 rounds up', 18, ORANGE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Không đếm chữ số 9 để so số!', 'Never judge size by digit 9!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpForm = card(B(200, 62, 'Núi cao dốc, đồi thấp tròn', 'Mountains steep, hills low round', 20, GREEN) +
    B(200, 134, 'Đồng bằng thấp và bằng phẳng', 'Plains are low and flat', 18, INK), 210);
  var kpCmp = card(B(200, 62, 'Số nhiều chữ số hơn thì lớn hơn', 'More digits means larger number', 19, BLUE) +
    B(200, 134, 'Ví dụ: 1 296 > 986', 'Example: 1,296 > 986', 18, INK), 210);
  var kpRnd = card(B(200, 62, 'Làm tròn trăm: xem hàng chục', 'Round to 100: check tens', 20, ORANGE) +
    B(200, 134, '0–4 giữ nguyên, 5–9 lên', '0–4 down, 5–9 up', 18, INK), 210);
  var kpSub = card(B(200, 62, 'Trừ hai độ cao để so chênh', 'Subtract heights to compare', 20, PURPLE) +
    B(200, 134, 'Viết thẳng hàng khi đặt tính', 'Align place values cleanly', 18, INK), 210);

  KL.registerLesson({
    id: 's3-mountain-heights',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Núi Bà Đen 986 m và núi Ba Vì 1 296 m: ngọn nào cao hơn, khác đồi thế nào và làm tròn trăm ra sao?',
      en: 'Ba Den is 986 m and Ba Vi is 1,296 m: which is taller, how do hills differ, and how do you round to 100?'
    },

    terms: [
      { vi: 'núi', en: 'mountain', note: { vi: 'dạng địa hình nhô cao rõ rệt, thường có đỉnh nhọn và sườn dốc', en: 'high landform rising steeply above surrounding land' } },
      { vi: 'đồi', en: 'hill', note: { vi: 'dạng địa hình thấp hơn núi, đỉnh tròn và sườn thoải', en: 'lower landform with a rounded top and gentle slopes' } },
      { vi: 'đồng bằng', en: 'plain', note: { vi: 'vùng đất rộng, thấp và tương đối bằng phẳng', en: 'wide, low, and mostly flat area of land' } },
      { vi: 'làm tròn hàng trăm', en: 'round to nearest 100', note: { vi: 'nhìn chữ số hàng chục: từ 5 trở lên làm tròn lên, dưới 5 làm tròn xuống', en: 'look at the tens digit: 5 or more rounds up, under 5 rounds down' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Bề mặt Trái Đất: núi, đồi, đồng bằng (TNXH 3)', en: 'Earth landforms: mountains, hills, plains' },
        url: 'https://www.youtube.com/watch?v=rIA81N26S9o' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Phân biệt núi, đồi, cao nguyên và đồng bằng', en: 'Distinguishing mountains, hills, and plains' },
        url: 'https://www.youtube.com/watch?v=FyQkrFAs17g' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Khám phá các dạng địa hình và độ cao núi', en: 'Exploring landforms and mountain heights' },
        url: 'https://www.youtube.com/watch?v=8hK7afjxoNM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phân biệt núi, đồi và đồng bằng (tiếng Anh)', en: 'Landforms mountains hills plains for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('landforms mountains hills plains for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'So sánh và làm tròn số có 4 chữ số (tiếng Anh)', en: 'Comparing and rounding 4 digit numbers grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('comparing rounding 4 digit numbers nearest hundred grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Núi Bà Đen (Tây Ninh) cao 986 m, còn núi Ba Vì (Hà Nội) cao 1 296 m.',
          en: 'Ba Den Mountain (Tay Ninh) is 986 m tall, while Ba Vi Mountain (Hanoi) is 1,296 m tall.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Núi Bà Đen cao 986 m (3 chữ số) và Núi Ba Vì cao 1 296 m (4 chữ số).', en: 'Ba Den Mountain 986 m (3 digits) and Ba Vi Mountain 1,296 m (4 digits).' }
        },
        prompt: { vi: 'Có bạn bảo "986 có chữ số 9 và 8 lớn hơn 1 và 2 nên núi Bà Đen cao hơn núi Ba Vì". Bạn ấy nói đúng không?', en: 'A friend says "986 has 9 and 8 which beat 1 and 2, so Ba Den is taller than Ba Vi." Is that right?' },
        options: [
          { text: { vi: 'Sai, 1 296 có 4 chữ số nên lớn hơn', en: 'No, 1,296 has 4 digits so it is taller' } },
          { text: { vi: 'Đúng vì chữ số 9 luôn lớn hơn 1', en: 'Yes because digit 9 beats digit 1' } },
          { text: { vi: 'Hai ngọn núi cao gần bằng nhau', en: 'Both mountains have the same height' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Số có **nhiều chữ số hơn thì lớn hơn**: `1 296` (4 chữ số) lớn hơn `986` (3 chữ số).',
          en: '**No!** A number with **more digits is larger**: `1,296` (4 digits) is larger than `986` (3 digits).'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn từng ngọn núi thật ở Việt Nam và ngọn đồi giả sử gần trường để đặt lên thước độ cao, xếp thứ tự và làm tròn.',
          en: 'Click each real Vietnamese mountain and the assumed school hill to plot on the height ruler, order them, and round.'
        },
        widget: 's3-mountain-heights/height-ruler',
        tasks: [
          { id: 'place-hill', auto: true, text: { vi: 'Bấm chọn Đồi gần trường (140 m, giả sử) trên thước độ cao.', en: 'Click School hill (140 m, assumed) on the height ruler.' } },
          { id: 'place-peak', auto: true, text: { vi: 'Bấm chọn đỉnh Phan-xi-păng (3 147 m) để so độ cao với đồi.', en: 'Click Fansipan (3,147 m) to compare its height with the hill.' } },
          { id: 'check-order', auto: true, text: { vi: 'Chọn đúng thứ tự 4 địa điểm từ CAO đến THẤP.', en: 'Pick the right order of all 4 places from HIGHEST to LOWEST.' } },
          { id: 'check-round', auto: true, text: { vi: 'Làm tròn đúng độ cao 986 m đến hàng trăm.', en: 'Round 986 m to the nearest hundred.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc đúng độ cao bằng mét giúp con phân biệt đồi với núi và so sánh chúng thật chính xác.',
            en: 'Reading heights in metres lets you tell hills from mountains and compare them accurately.'
          } },
          { type: 'chain', title: { vi: 'Núi, đồi và cách so sánh, làm tròn số', en: 'Mountains, hills & comparing numbers' }, items: [
            { svg: picForms, alt: { vi: 'Đồi thấp đỉnh tròn sườn thoải; đồng bằng thấp phẳng; núi cao dốc.', en: 'Hills are low and round; plains flat; mountains tall and steep.' },
              text: { vi: '**Đồi** thấp, đỉnh tròn, sườn thoải; **núi** cao hơn hẳn và sườn dốc.', en: '**Hills** are lower with round tops; **mountains** are taller and steeper.' } },
            { svg: picNum, alt: { vi: 'So số chữ số trước (1 296 > 986); làm tròn trăm xem hàng chục (1 240 thành 1 200, 870 thành 900).', en: 'Compare digit count first (1,296 > 986); round to 100 by tens digit (1,240 to 1,200, 870 to 900).' },
              text: { vi: 'So **số chữ số** trước; làm tròn trăm thì xem hàng chục.', en: 'Compare **digit count** first; check tens digit to round.' } }
          ] },
          { type: 'check', question: { id: 's3mh-c1', type: 'mcq',
            prompt: { vi: 'Đặc điểm nào giúp con phân biệt ngọn đồi với ngọn núi cao?', en: 'Which feature helps you tell a hill apart from a tall mountain?' },
            options: [
              { text: { vi: 'Đồi thấp hơn, đỉnh tròn, sườn thoải', en: 'Hills are lower with gentle slopes' }, correct: true, feedback: { vi: 'Chuẩn! Đồi có đỉnh tròn, sườn thoải và thấp hơn nhiều so với núi cao.', en: 'Right! Hills are lower with rounded tops and gentle slopes.' } },
              { text: { vi: 'Đồi và núi giống hệt nhau hoàn toàn', en: 'Hills and mountains are fully alike' }, feedback: { vi: 'Núi cao hơn hẳn, thường có đỉnh nhọn và sườn dốc hơn đồi.', en: 'Mountains are much taller and steeper than hills.' } },
              { text: { vi: 'Đồi lúc nào cũng cao hơn 3 000 mét', en: 'Hills are always over 3,000 metres' }, feedback: { vi: 'Cao trên 3 000 m là núi rất cao (như Phan-xi-păng 3 147 m), không phải đồi.', en: 'Over 3,000 m is a very tall mountain like Fansipan, not a hill.' } },
              { text: { vi: 'Đồi là vùng đất hoàn toàn bằng phẳng', en: 'Hills are completely flat lowlands' }, feedback: { vi: 'Vùng đất thấp và bằng phẳng là đồng bằng, còn đồi vẫn nhô cao nhẹ.', en: 'Flat lowlands are plains, whereas hills rise gently.' } }
            ],
            explain: { vi: 'Đồi thấp hơn núi, đỉnh tròn và sườn thoải; núi cao hơn hẳn và sườn dốc.', en: 'Hills are lower with rounded tops and gentle slopes; mountains are taller and steeper.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Số đo thật:** Phan-xi-păng `3 147 m`, Ba Vì `1 296 m`, Bà Đen `986 m`; đồi `140 m` là giả sử.',
            en: '**Real data:** Fansipan `3,147 m`, Ba Vi `1,296 m`, Ba Den `986 m`; hill `140 m` is assumed.'
          } },
          { type: 'check', question: { id: 's3mh-c2', type: 'mcq',
            prompt: { vi: 'Trong hai số 998 và 1 002, số nào lớn hơn?', en: 'Between 998 and 1,002, which number is larger?' },
            options: [
              { text: { vi: '1 002 vì là số có 4 chữ số', en: '1,002 because it has 4 digits' }, correct: true, feedback: { vi: 'Đúng! 1 002 có 4 chữ số nên lớn hơn 998 (chỉ có 3 chữ số).', en: 'Right! 1,002 has 4 digits, beating 3-digit 998.' } },
              { text: { vi: '998 vì có hai chữ số 9 lớn', en: '998 because it has two large 9s' }, feedback: { vi: 'Không đếm chữ số 9! Số có 4 chữ số luôn lớn hơn số có 3 chữ số.', en: 'Do not count 9s; any 4-digit number beats a 3-digit one.' } },
              { text: { vi: '998 vì chữ số 8 lớn hơn 2', en: '998 because ones digit 8 beats 2' }, feedback: { vi: 'Không so từ hàng đơn vị; phải so số chữ số rồi so từ hàng cao nhất.', en: 'Never compare from the ones place first.' } },
              { text: { vi: 'Hai số có giá trị bằng nhau', en: 'Both numbers have the same value' }, feedback: { vi: '1 002 lớn hơn 998 đúng 4 đơn vị.', en: '1,002 is 4 greater than 998.' } }
            ],
            explain: { vi: '1 002 có 4 chữ số, 998 có 3 chữ số nên 1 002 > 998.', en: '1,002 has 4 digits and 998 has 3, so 1,002 > 998.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đồi và đồng bằng, núi cao, so sánh số nhiều chữ số, làm tròn đến hàng trăm.', en: 'Four-box map: hills and plains, tall mountains, comparing multi-digit numbers, rounding to 100.' },
          caption: { vi: 'Tóm tắt phân biệt núi – đồi và so sánh, làm tròn độ cao.', en: 'Summary of landforms and comparing/rounding heights.' }
        },
        keyPoints: [
          { svg: kpForm, alt: { vi: 'Núi cao dốc, đồi thấp đỉnh tròn.', en: 'Mountains steep, hills low round.' },
            text: { vi: 'Núi cao dốc, đồi thấp đỉnh tròn.', en: 'Mountains steep, hills low round.' } },
          { svg: kpCmp, alt: { vi: 'Số nhiều chữ số hơn thì lớn hơn.', en: 'More digits means larger number.' },
            text: { vi: 'Số nhiều chữ số hơn lớn hơn.', en: 'More digits means larger number.' } },
          { svg: kpRnd, alt: { vi: 'Làm tròn trăm thì xem hàng chục.', en: 'Round to 100 using tens digit.' },
            text: { vi: 'Làm tròn trăm: xem hàng chục.', en: 'Round to 100: check tens.' } },
          { svg: kpSub, alt: { vi: 'Trừ hai độ cao để biết chênh lệch.', en: 'Subtract heights to find difference.' },
            text: { vi: 'Trừ hai độ cao để so chênh.', en: 'Subtract heights to compare.' } }
        ],
        links: [
          { lesson: 's3-landforms', note: { vi: 'Bài Bề mặt Trái Đất giúp con nhận biết núi, đồi, cao nguyên và đồng bằng.', en: 'Landforms teaches how to recognise mountains, hills, and plains.' } },
          { lesson: 'm3-numbers-100000', note: { vi: 'Bài Các số đến 100 000 giúp con so sánh, xếp thứ tự và làm tròn số lớn.', en: 'Numbers to 100,000 builds skill in comparing and rounding large numbers.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3mh-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picBars,
              alt: { vi: 'Biểu đồ độ cao: Đồi 140 m (giả sử), Bà Đen 986 m, Ba Vì 1 296 m, Phan-xi-păng 3 147 m.', en: 'Height chart: Hill 140 m (assumed), Ba Den 986 m, Ba Vi 1,296 m, Fansipan 3,147 m.' }
            },
            prompt: { vi: 'Nhìn biểu đồ trên. Xếp 4 địa điểm theo độ cao từ THẤP đến CAO:', en: 'Look at the chart above. Order the 4 places from LOWEST to HIGHEST:' },
            options: [
              { text: { vi: 'Đồi → Bà Đen → Ba Vì → Phan-xi-păng', en: 'Hill → Ba Den → Ba Vi → Fansipan' }, correct: true, feedback: { vi: 'Chuẩn! 140 < 986 < 1 296 < 3 147.', en: 'Right! 140 < 986 < 1,296 < 3,147.' } },
              { text: { vi: 'Đồi → Ba Vì → Bà Đen → Phan-xi-păng', en: 'Hill → Ba Vi → Ba Den → Fansipan' }, feedback: { vi: 'Ba Vì (1 296 m) cao hơn Bà Đen (986 m) vì có 4 chữ số.', en: 'Ba Vi (1,296 m) is taller than Ba Den (986 m).' } },
              { text: { vi: 'Phan-xi-păng → Ba Vì → Bà Đen → Đồi', en: 'Fansipan → Ba Vi → Ba Den → Hill' }, feedback: { vi: 'Đó là thứ tự từ CAO đến THẤP, ngược yêu cầu đề.', en: 'That is highest to lowest; the question asks lowest to highest.' } },
              { text: { vi: 'Bà Đen → Đồi → Ba Vì → Phan-xi-păng', en: 'Ba Den → Hill → Ba Vi → Fansipan' }, feedback: { vi: 'Đồi (140 m) thấp hơn Núi Bà Đen (986 m).', en: 'The hill (140 m) is lower than Ba Den (986 m).' } }
            ],
            explain: { vi: 'Vì 140 < 986 < 1 296 < 3 147 nên thứ tự từ thấp đến cao là Đồi → Bà Đen → Ba Vì → Phan-xi-păng.', en: 'Since 140 < 986 < 1,296 < 3,147, the order is Hill → Ba Den → Ba Vi → Fansipan.' } },

          { id: 's3mh-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đỉnh Phan-xi-păng cao 3 147 m (theo công bố năm 2010 của Bộ Tài nguyên và Môi trường). Làm tròn 3 147 đến hàng trăm được bao nhiêu mét?', en: 'Fansipan is 3,147 m tall (MONRE 2010). What is 3,147 rounded to the nearest hundred metres?' },
            answer: 3100, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 3200, feedback: { vi: 'Chữ số hàng chục là 4 (< 5) nên làm tròn xuống thành 3 100 m.', en: 'The tens digit is 4 (< 5), so round down to 3,100 m.' } }
            ],
            wrongFeedback: { vi: 'Xem hàng chục của 3 147 là 4 (< 5) → làm tròn xuống 3 100.', en: 'Tens digit is 4 (< 5), so round down to 3,100.' },
            explain: { vi: '3 147 có chữ số hàng chục là 4 (< 5) nên làm tròn đến hàng trăm được 3 100 m.', en: 'Tens digit 4 < 5, so 3,147 rounds to 3,100 m.' } },

          { id: 's3mh-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'An so sánh 2 145 m và 2 190 m rồi nói: "Hàng đơn vị 5 lớn hơn 0 nên 2 145 lớn hơn 2 190." An sai ở đâu?', en: 'An compares 2,145 m and 2,190 m and says "ones digit 5 > 0, so 2,145 > 2,190." What is the mistake?' },
            options: [
              { text: { vi: 'So hàng đơn vị thay vì trái qua phải', en: 'Checked ones instead of left to right' }, correct: true, feedback: { vi: 'Chính xác! Hàng nghìn (2) và trăm (1) bằng nhau, đến hàng chục 4 < 9 nên 2 145 < 2 190.', en: 'Exact! At the tens place, 4 < 9, so 2,145 < 2,190.' } },
              { text: { vi: 'Nhầm chữ số 5 nhỏ hơn 0 ở hàng đơn vị', en: 'Thought 5 is smaller than 0 in ones' }, feedback: { vi: '5 > 0 đúng, nhưng khi so sánh số phải xét từ hàng lớn nhất trước.', en: '5 > 0 is true, but you must compare from the highest place value.' } },
              { text: { vi: 'Cho rằng 2 190 có nhiều chữ số hơn', en: 'Thought 2,190 has more digits' }, feedback: { vi: 'Cả hai đều có 4 chữ số; khác nhau ở hàng chục (4 và 9).', en: 'Both have 4 digits; they differ at the tens place (4 vs 9).' } },
              { text: { vi: 'Không sai, 2 145 lớn hơn 2 190 thật', en: 'No mistake, 2,145 is really the taller' }, feedback: { vi: '2 190 lớn hơn 2 145 đúng 45 m.', en: '2,190 is 45 m taller than 2,145.' } }
            ],
            explain: { vi: 'Hai số cùng có 4 chữ số, hàng nghìn và trăm giống nhau, hàng chục 4 < 9 nên 2 145 < 2 190.', en: 'Compare left to right: tens digit 4 < 9, so 2,145 < 2,190.' } },

          { id: 's3mh-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Núi Ba Vì cao 1 296 m, còn núi Bà Đen cao 986 m. Núi Ba Vì cao hơn núi Bà Đen bao nhiêu mét?', en: 'Ba Vi Mountain is 1,296 m tall and Ba Den Mountain is 986 m tall. How many metres taller is Ba Vi?' },
            answer: 310, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 2282, feedback: { vi: 'Hỏi cao hơn bao nhiêu mét thì trừ: 1 296 − 986 = 310 m.', en: 'Subtract 1,296 − 986 = 310 m, do not add.' } }
            ],
            wrongFeedback: { vi: 'Đặt tính thẳng hàng rồi trừ: 1 296 − 986.', en: 'Subtract 986 from 1,296.' },
            explain: { vi: '1 296 − 986 = 310 (m).', en: '1,296 − 986 = 310 m.' } },

          { id: 's3mh-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu đứng ở vùng đất rộng lớn, thấp và bằng phẳng, có nhiều ruộng lúa trải dài tít tắp, con đang ở dạng địa hình nào?', en: 'If you stand on wide, low, flat land covered with rice fields stretching far away, which landform is it?' },
            options: [
              { text: { vi: 'Đồng bằng như miền Tây', en: 'A plain like the Mekong Delta' }, correct: true, feedback: { vi: 'Đúng! Đồng bằng thấp, rộng và bằng phẳng, rất thuận lợi trồng lúa.', en: 'Right! Plains are low, wide, and flat.' } },
              { text: { vi: 'Đỉnh núi cao có sườn dốc đứng', en: 'A tall peak with steep slopes' }, feedback: { vi: 'Núi cao có sườn dốc, không bằng phẳng rộng lớn như đồng bằng.', en: 'Mountains are tall and steep, not wide and flat.' } },
              { text: { vi: 'Ngọn đồi đỉnh tròn nhô lên', en: 'A low hill with rounded top' }, feedback: { vi: 'Đồi vẫn nhô cao thành đỉnh tròn, không phẳng đều như đồng bằng.', en: 'Hills rise to rounded tops rather than staying flat.' } },
              { text: { vi: 'Đáy đại dương sâu dưới mặt biển', en: 'Deep ocean floor under the sea' }, feedback: { vi: 'Ruộng lúa nằm trên đất liền ở vùng đồng bằng.', en: 'Rice fields lie on flat lowland plains.' } }
            ],
            explain: { vi: 'Đồng bằng là vùng đất thấp, rộng và tương đối bằng phẳng.', en: 'A plain is low, wide, and relatively flat land.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng độ cao trên hình: đỉnh Phu Luông (2 985 m), núi Chứa Chan (837 m) và ngọn đồi giả sử gần trường (140 m). Trả lời 3 câu hỏi.',
          en: 'Read the heights table above: Phu Luong Peak (2,985 m), Chua Chan Mountain (837 m), and the assumed school hill (140 m). Answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng độ cao: Đỉnh Phu Luông 2 985 m, Núi Chứa Chan 837 m, Đồi gần trường (giả sử) 140 m.', en: 'Table: Phu Luong 2,985 m, Chua Chan 837 m, School hill (assumed) 140 m.' }
        },
        questions: [
          { id: 's3mh-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng trên, đỉnh Phu Luông (2 985 m) cao hơn núi Chứa Chan (837 m) bao nhiêu mét?', en: 'From the table, how many metres taller is Phu Luong Peak (2,985 m) than Chua Chan Mountain (837 m)?' },
            answer: 2148, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 3822, feedback: { vi: 'Tìm hơn kém thì trừ: 2 985 − 837 = 2 148 m.', en: 'Subtract 2,985 − 837 = 2,148 m.' } }
            ],
            wrongFeedback: { vi: 'Đặt tính 2 985 − 837.', en: 'Subtract 837 from 2,985.' },
            explain: { vi: '2 985 − 837 = 2 148 (m).', en: '2,985 − 837 = 2,148 m.' } },

          { id: 's3mh-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Làm tròn độ cao đỉnh Phu Luông (2 985 m) đến hàng trăm được bao nhiêu mét?', en: 'Round Phu Luong Peak\'s height (2,985 m) to the nearest hundred metres.' },
            answer: 3000, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 2900, feedback: { vi: 'Chữ số hàng chục là 8 (từ 5 trở lên) nên làm tròn lên: 2 985 ≈ 3 000 m.', en: 'Tens digit is 8 (5 or more), so round up to 3,000 m.' } }
            ],
            wrongFeedback: { vi: 'Hàng chục là 8 (từ 5 trở lên) nên thêm 1 trăm vào 29 trăm → 3 000.', en: 'Tens digit is 8 (5 or more), so 2,985 rounds up to 3,000.' },
            explain: { vi: 'Chữ số hàng chục là 8 (từ 5 trở lên) nên 2 985 m làm tròn đến hàng trăm là 3 000 m.', en: 'Tens digit 8 (5 or more) rounds 2,985 m up to 3,000 m.' } },

          { id: 's3mh-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn bảng trên, địa điểm nào là ngọn đồi thấp (dưới 200 m, số giả sử)?', en: 'From the table above, which place is a low hill (under 200 m, assumed)?' },
            options: [
              { text: { vi: 'Đồi gần trường (140 m)', en: 'The school hill (140 m)' }, correct: true, feedback: { vi: 'Chuẩn! 140 m là ngọn đồi thấp gần trường, thấp hơn nhiều so với hai ngọn núi.', en: 'Right! 140 m is the low hill.' } },
              { text: { vi: 'Núi Chứa Chan (837 m)', en: 'Chua Chan peak (837 m)' }, feedback: { vi: '837 m cao hơn 200 m rất nhiều, đó là ngọn núi.', en: '837 m is much higher than 200 m; it is a mountain.' } },
              { text: { vi: 'Đỉnh Phu Luông (2 985 m)', en: 'Phu Luong Peak (2,985 m)' }, feedback: { vi: '2 985 m là đỉnh núi rất cao thuộc dãy Hoàng Liên Sơn.', en: '2,985 m is a very tall mountain peak.' } },
              { text: { vi: 'Cả Chứa Chan và Đồi gần trường', en: 'Both Chua Chan and School hill' }, feedback: { vi: 'Núi Chứa Chan (837 m) cao hơn 200 m rồi. Con chọn lại nhé.', en: 'Chua Chan Mountain (837 m) is well over 200 m. Try again.' } }
            ],
            explain: { vi: 'Đồi gần trường (140 m) thấp hơn 200 m; còn Chứa Chan (837 m) và Phu Luông (2 985 m) là núi.', en: 'School hill (140 m) is under 200 m; the other two are mountains.' } }
        ],
        mission: {
          vi: 'Tìm hiểu xem nơi con đang sống thuộc dạng địa hình nào (đồng bằng, đồi hay núi), rồi thử làm tròn độ cao đỉnh Phan-xi-păng (3 147 m) đến hàng nghìn nhé.',
          en: 'Find out whether your hometown sits on a plain, hills, or mountains, and practice rounding Fansipan\'s height (3,147 m) to the nearest thousand.'
        }
      },

      review: {
        cards: [
          { id: 's3mh-r1', front: { vi: 'Núi khác đồi ở những điểm nào?', en: 'How does a mountain differ from a hill?' },
            back: { vi: 'Núi cao hơn hẳn, thường có đỉnh nhọn và sườn dốc; đồi thấp hơn, đỉnh tròn, sườn thoải.', en: 'Mountains are taller and steeper; hills are lower with rounded tops and gentle slopes.' } },
          { id: 's3mh-r2', front: { vi: 'Đỉnh Phan-xi-păng cao bao nhiêu mét (theo công bố năm 2010)?', en: 'How tall is Fansipan Peak (MONRE 2010)?' },
            back: { vi: '3 147 m (làm tròn hàng trăm là 3 100 m).', en: '3,147 m (3,100 m rounded to the nearest hundred).' } },
          { id: 's3mh-r3', front: { vi: 'Khi so sánh hai số tự nhiên có số chữ số khác nhau (như 1 296 và 986), ta làm thế nào?', en: 'How do you compare two numbers with different digit counts (like 1,296 and 986)?' },
            back: { vi: 'Số nào có nhiều chữ số hơn thì lớn hơn: 1 296 > 986.', en: 'The number with more digits is larger: 1,296 > 986.' } },
          { id: 's3mh-r4', front: { vi: 'Khi hai số có cùng số chữ số, ta so sánh từ hàng nào?', en: 'When two numbers have the same number of digits, where do you compare first?' },
            back: { vi: 'So từng cặp chữ số từ trái sang phải (từ hàng cao nhất trước).', en: 'Compare digit by digit from left to right (highest place value first).' } },
          { id: 's3mh-r5', front: { vi: 'Làm tròn số 986 đến hàng trăm được bao nhiêu?', en: 'What is 986 rounded to the nearest hundred?' },
            back: { vi: 'Chữ số hàng chục là 8 (từ 5 trở lên) nên làm tròn lên thành 1 000.', en: 'The tens digit is 8 (5 or more), so it rounds up to 1,000.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
