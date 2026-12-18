/* b7-cutting-roots - Giâm cành: cách nào nhiều cành ra rễ hơn? (Liên môn KHTN 7 Sinh sản vô tính x Toán 7 Dữ liệu).
 * Original text, problems and figures; aligned with SGK KHTN 7 KNTT Bài 39 (tr. 161-163) & Toán 7 KNTT Chương V.
 * All cutting counts and rooting percentages are assumed illustrative experimental data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Tray 1 (2 leaves, 17/20 = 85%) vs Tray 3 (8 leaves, 7/20 = 35%) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<line x1="102" y1="128" x2="102" y2="56" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
    '<ellipse cx="86" cy="70" rx="14" ry="7" fill="#16a34a"/><ellipse cx="118" cy="70" rx="14" ry="7" fill="#16a34a"/>' +
    '<path d="M90,128 L80,144 M102,128 L102,146 M114,128 L124,144" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>' +
    F(102, 42, '17/20 (85%)', GREEN, 19) +
    B(102, 176, 'Khay 1: Giữ 2 lá', 'Tray 1: 2 leaves', 18, GREEN) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<line x1="298" y1="128" x2="298" y2="54" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>' +
    '<ellipse cx="282" cy="64" rx="12" ry="6" fill="#ca8a04"/><ellipse cx="314" cy="64" rx="12" ry="6" fill="#ca8a04"/>' +
    '<ellipse cx="280" cy="82" rx="12" ry="6" fill="#ca8a04"/><ellipse cx="316" cy="82" rx="12" ry="6" fill="#ca8a04"/>' +
    '<ellipse cx="282" cy="100" rx="12" ry="6" fill="#ca8a04"/><ellipse cx="314" cy="100" rx="12" ry="6" fill="#ca8a04"/>' +
    F(298, 42, '7/20 (35%)', ORANGE, 19) +
    B(298, 176, 'Khay 3: Giữ 8 lá', 'Tray 3: 8 leaves', 18, ORANGE), 250);

  /* Why figure 1: Biology of cuttings (balance leaves + moist airy soil + clonal offspring) */
  var picBio = card(
    '<rect x="12" y="12" width="376" height="68" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Giữ ít lá: đủ quang hợp, ít héo', 'Few leaves: photosynthesise, less wilt', 18, GREEN) +
    '<rect x="12" y="92" width="376" height="68" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 120, 'Đất ẩm thoáng: rễ mới dễ mọc', 'Moist airy soil: roots form well', 18, BLUE) +
    '<rect x="12" y="172" width="376" height="68" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 200, 'Sinh sản vô tính: giống cây mẹ', 'Asexual: matches parent plant', 18, PURPLE), 254);

  /* Why figure 2: Compare percentages, not raw counts; bar chart vs pie chart */
  var picData = card(
    '<rect x="12" y="12" width="376" height="102" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Khác số cành → so tỉ lệ %:', 'Different totals → compare %:', 18, BLUE) +
    F(200, 96, '14/20 = 70%  >  25/50 = 50%', BLUE, 19) +
    '<rect x="12" y="126" width="376" height="112" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 152, '4 khay độc lập → biểu đồ cột', '4 separate trays → bar chart', 18, ORANGE) +
    B(200, 198, 'Quạt tròn sai vì tổng ≠ 100%', 'Not a pie chart (sum ≠ 100%)', 18, INK), 252);

  /* Connect figure: Bar chart of 4 trays (20 cuttings each, assumed) */
  var picBars = card(
    '<rect x="10" y="10" width="380" height="238" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 34, 'Tỉ lệ ra rễ 4 khay (20 cành/khay)', 'Rooting % of 4 trays (20 each)', 18, GREEN) +
    seg(56, 204, 372, 204, '#475569', 2) + seg(56, 204, 56, 78, '#475569', 2) +
    '<rect x="78" y="102" width="46" height="102" rx="6" fill="' + GREEN + '"/>' + F(101, 94, '85%', GREEN, 18) + F(101, 228, 'K1', INK, 18) +
    '<rect x="154" y="138" width="46" height="66" rx="6" fill="' + BLUE + '"/>' + F(177, 130, '55%', BLUE, 18) + F(177, 228, 'K2', INK, 18) +
    '<rect x="230" y="162" width="46" height="42" rx="6" fill="' + ORANGE + '"/>' + F(253, 154, '35%', ORANGE, 18) + F(253, 228, 'K3', INK, 18) +
    '<rect x="306" y="192" width="46" height="12" rx="4" fill="' + RED + '"/>' + F(329, 184, '10%', RED, 18) + F(329, 228, 'K4', INK, 18), 260);

  /* Apply figure: Bougainvillea cuttings table (uneven sample sizes: 25 vs 40, assumed) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="202" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="56" rx="10" fill="' + FILL.purple + '"/>' +
    B(200, 34, 'Giâm cành hoa giấy tím (giả sử)', 'Purple bougainvillea (assumed)', 18, PURPLE) +
    seg(12, 68, 388, 68, PURPLE, 2) + seg(12, 138, 388, 138, '#cbd5e1', 1.5) +
    seg(254, 68, 254, 214, '#cbd5e1', 1.8) +
    B(133, 92, 'Tổ 1: Giữ 2 lá, ẩm', 'Grp 1: 2 leaves, moist', 18, GREEN) + F(321, 108, '18 / 25', GREEN, 20) +
    B(133, 162, 'Tổ 2: Giữ 6 lá, ẩm', 'Grp 2: 6 leaves, moist', 18, ORANGE) + F(321, 178, '20 / 40', ORANGE, 20), 228);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'GIÂM CÀNH & DỮ LIỆU', 'CUTTINGS & DATA', { size: 20, weight: 800, fill: '#166534' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Điều kiện ra rễ', 'Rooting conditions', 18, GREEN) +
      B(122, 196, 'Giữ lá vừa đủ', 'Keep a few leaves', 18, INK) +
      B(122, 252, 'Đất ẩm, thoáng', 'Moist, airy soil', 18, BLUE);
    s += cell(245, 100, PURPLE) + B(357, 140, 'Sinh sản vô tính', 'Asexual cloning', 18, PURPLE) +
      B(357, 196, 'Cành có mắt, chồi', 'Stem with buds', 18, INK) +
      B(357, 252, 'Con giống cây mẹ', 'Matches parent', 18, GREEN);
    s += cell(10, 322, BLUE) + B(122, 362, 'So tỉ lệ phần trăm', 'Compare percentages', 18, BLUE) +
      B(122, 418, 'Ra rễ ÷ tổng cành', 'Rooted ÷ total', 18, INK) +
      B(122, 474, 'Vẽ biểu đồ cột', 'Use a bar chart', 18, ORANGE);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Đọc dữ liệu cẩn thận', 'Read data carefully', 18, ORANGE) +
      B(357, 418, 'Không so mẫu nhỏ', 'Avoid tiny samples', 18, RED) +
      B(357, 474, 'Tổng % ≠ 100%', 'Sums need not be 100%', 18, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Không so số cành thô khi khác tổng!', 'Never compare raw counts across totals!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpBio = card(B(200, 62, 'Giữ 2 lá, đất ẩm thoáng', 'Keep 2 leaves, moist airy soil', 18, GREEN) +
    B(200, 134, 'Đủ quang hợp, ít mất nước', 'Photosynthesis with low water loss', 18, INK), 210);
  var kpClone = card(B(200, 62, 'Giâm cành là sinh sản vô tính', 'Cuttings are asexual reproduction', 18, PURPLE) +
    B(200, 134, 'Cây con giống hệt cây mẹ', 'New plants match the parent', 18, INK), 210);
  var kpPct = card(B(200, 62, 'Khác số cành phải so phần trăm', 'Uneven totals: compare percentages', 18, BLUE) +
    B(200, 134, 'Dùng biểu đồ cột cho 4 khay', 'Use a bar chart for 4 trays', 18, INK), 210);
  var kpSample = card(B(200, 62, 'Tránh kết luận từ mẫu quá nhỏ', 'Avoid conclusions from tiny samples', 18, RED) +
    B(200, 134, '2 cành không đủ kết luận chung', '2 cuttings cannot prove a rule', 18, INK), 210);

  KL.registerLesson({
    id: 'b7-cutting-roots',
    version: 1,
    minutes: 22,
    summary: {
      vi: 'Giâm 4 khay rau muống trong điều kiện lá và đất khác nhau: đọc tỉ lệ phần trăm thế nào để chọn cách ra rễ tốt nhất?',
      en: 'Rooting 4 trays of cuttings under different leaf and soil setups: how do percentages show which method works best?'
    },

    terms: [
      { vi: 'giâm cành', en: 'stem cutting', note: { vi: 'cắt đoạn cành có đủ mắt, chồi cắm xuống đất ẩm cho ra rễ thành cây mới (SGK KHTN 7 tr. 161)', en: 'planting a bud-bearing stem piece in moist soil to root into a new plant' } },
      { vi: 'sinh sản sinh dưỡng', en: 'vegetative reproduction', note: { vi: 'hình thức sinh sản vô tính từ rễ, thân, lá; cây con giữ nguyên đặc tính cây mẹ', en: 'asexual reproduction from roots, stems, or leaves producing identical offspring' } },
      { vi: 'tỉ lệ phần trăm (%)', en: 'percentage (%)', note: { vi: 'số cành ra rễ chia tổng số cành giâm rồi nhân 100%, giúp so sánh khi tổng cành khác nhau', en: 'rooted cuttings divided by total cuttings times 100%, enabling fair comparison' } },
      { vi: 'biểu đồ cột', en: 'bar chart', note: { vi: 'biểu đồ thích hợp để so sánh tỉ lệ % của nhiều khay thí nghiệm độc lập', en: 'chart suited for comparing percentages across independent test trays' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Hướng dẫn giâm cành hoa giấy', en: 'How to root bougainvillea cuttings' },
        url: 'https://www.youtube.com/watch?v=5HrAGmuM1Bk' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'KHTN 7 Bài 39: Sinh sản vô tính ở sinh vật', en: 'Science 7 Lesson 39: asexual reproduction' },
        url: 'https://www.youtube.com/watch?v=4vGbRVqzwvQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'KHTN 7 Bài 39: Sinh sản vô tính (bài giảng 2)', en: 'Science 7 Lesson 39: asexual reproduction (2)' },
        url: 'https://www.youtube.com/watch?v=Q5oVpKrPlfE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách giâm cành và lý do tỉa bớt lá (tiếng Anh)', en: 'How plant stem cuttings root and why trim leaves' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('plant stem cutting propagation why remove excess leaves biology') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chọn biểu đồ cột và so sánh tỉ lệ phần trăm Toán 7 (tiếng Anh)', en: 'Choosing bar charts and comparing percentages grade 7 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('bar chart vs pie chart comparing percentages grade 7 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm em giâm mỗi khay 20 cành rau muống có đủ mắt, chồi vào đất ẩm thoáng (số liệu giả sử sau 10 ngày): Khay 1 (giữ 2 lá) ra rễ 17/20 cành (85%); Khay 3 (giữ cả 8 lá dày) chỉ ra rễ 7/20 cành (35%).',
          en: 'Your group plants 20 water-spinach cuttings per tray in moist soil (assumed 10-day data): Tray 1 (2 leaves) roots 17/20 (85%); Tray 3 (8 dense leaves) roots only 7/20 (35%).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Khay 1 giữ 2 lá đạt 17/20 (85%) ra rễ; Khay 3 giữ 8 lá chỉ đạt 7/20 (35%).', en: 'Tray 1 with 2 leaves: 17/20 (85%) rooted; Tray 3 with 8 leaves: 7/20 (35%).' }
        },
        prompt: { vi: 'Trước thí nghiệm, nhiều bạn đoán giữ càng nhiều lá thì quang hợp càng mạnh nên cành ra rễ càng nhiều. Kết quả trên cho thấy dự đoán đó đúng hay sai?', en: 'Before testing, many guessed keeping more leaves always gives more roots via photosynthesis. What does the result show?' },
        options: [
          { text: { vi: 'Sai, quá nhiều lá làm cành mất nước nhanh', en: 'Wrong, too many leaves lose water fast' } },
          { text: { vi: 'Đúng, chỉ cần tưới ngập là Khay 3 thắng', en: 'Right, flooding soil makes Tray 3 win' } },
          { text: { vi: 'Chưa biết, vì 20 cành không thể tính %', en: 'Unclear, 20 cuttings cannot give a %' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Đoạn cành mới cắt chưa có rễ để hút nước bù lại. Giữ quá nhiều lá (8 lá) khiến cành thoát hơi nước rất nhanh và héo trước khi kịp ra rễ. Giữ **2 lá vừa đủ** giúp cân bằng giữa quang hợp và giữ nước.',
          en: '**Wrong!** Fresh cuttings lack roots to replace lost water. Keeping 8 leaves causes rapid transpiration and wilting; keeping **2 leaves** balances photosynthesis and water retention.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn từng khay giâm cành (số liệu giả sử) để xem biểu đồ cột tỉ lệ ra rễ, rồi tự tính tỉ lệ phần trăm và so sánh hai nhóm khác số cành.',
          en: 'Select each cutting tray (assumed data) to inspect the rooting bar chart, then compute a percentage and compare two uneven groups.'
        },
        widget: 'b7-cutting-roots/cutting-trays',
        tasks: [
          { id: 'inspect-t1', auto: true, text: { vi: 'Xem Khay 1 (giữ 2 lá, đất ẩm) để thấy tỉ lệ cao nhất (85%).', en: 'Inspect Tray 1 (2 leaves, moist soil) to see the highest rate (85%).' } },
          { id: 'inspect-t3', auto: true, text: { vi: 'Xem Khay 3 (giữ 8 lá, đất ẩm) và so chiều cao cột với Khay 1.', en: 'Inspect Tray 3 (8 leaves, moist soil) and compare its bar with Tray 1.' } },
          { id: 'check-pct', auto: true, text: { vi: 'Tính đúng tỉ lệ phần trăm ra rễ của Khay 2 (11/20 cành).', en: 'Calculate the rooting percentage of Tray 2 (11/20 cuttings).' } },
          { id: 'check-uneven', auto: true, text: { vi: 'Chọn đúng tổ hiệu quả hơn khi so Tổ A (14/20) và Tổ B (25/50).', en: 'Pick the more effective group comparing Group A (14/20) and Group B (25/50).' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đánh giá đúng một thí nghiệm giâm cành cần ghép kiến thức sinh sản sinh dưỡng với cách tính tỉ lệ phần trăm và chọn biểu đồ chuẩn.',
            en: 'Evaluating a cutting experiment combines vegetative reproduction biology with percentage comparisons and the right chart type.'
          } },
          { type: 'chain', title: { vi: 'Cơ chế ra rễ và cách đọc dữ liệu', en: 'Rooting biology and reading data' }, items: [
            { svg: picBio, alt: { vi: 'Giữ ít lá để quang hợp và ít mất nước; đất ẩm thoáng giúp ra rễ; giâm cành là sinh sản vô tính nên cây con giống cây mẹ.', en: 'Few leaves balance water and light; moist airy soil helps rooting; asexual cuttings match parent.' },
              text: { vi: 'Cành giâm cần **ít lá vừa đủ** và **đất ẩm thoáng**; cây con sinh sản vô tính giữ đặc tính cây mẹ.', en: 'Cuttings need **few leaves** and **moist airy soil**; asexual offspring match the parent.' } },
            { svg: picData, alt: { vi: 'Khác số cành phải so %: 14/20 = 70% > 25/50 = 50%. Bốn khay độc lập vẽ biểu đồ cột, không vẽ quạt tròn.', en: 'Uneven totals: compare % (70% > 50%). Four independent trays use a bar chart, not a pie chart.' },
              text: { vi: 'Khi tổng số cành khác nhau phải so **tỉ lệ %** và vẽ **biểu đồ cột** cho các khay độc lập.', en: 'Compare **percentages** when totals differ and use a **bar chart** for separate trays.' } }
          ] },
          { type: 'check', question: { id: 'b7cr-c1', type: 'mcq',
            prompt: { vi: 'Vì sao Khay 1 (giữ 2 lá, 85%) đạt tỉ lệ ra rễ cao hơn cả Khay 2 (bỏ hết lá, 55%) lẫn Khay 3 (giữ 8 lá, 35%)?', en: 'Why did Tray 1 (2 leaves, 85%) root better than both Tray 2 (0 leaves, 55%) and Tray 3 (8 leaves, 35%)?' },
            options: [
              { text: { vi: 'Vừa quang hợp vừa hạn chế mất nước', en: 'Photosynthesises with low water loss' }, correct: true, feedback: { vi: 'Chuẩn! Bỏ hết lá thì thiếu quang hợp tạo chất nuôi rễ; giữ 8 lá lại thoát hơi nước quá mạnh khi chưa có rễ.', en: 'Right! 0 leaves limits food production; 8 leaves loses water too fast without roots.' } },
              { text: { vi: 'Vì cành có 2 lá là sinh sản hữu tính', en: 'Because 2-leaf stems are sexual' }, feedback: { vi: 'Giâm cành ở mọi khay đều là sinh sản vô tính (sinh sản sinh dưỡng).', en: 'Stem cuttings in every tray are asexual reproduction.' } },
              { text: { vi: 'Vì đất Khay 1 khô hơn Khay 2 và 3', en: 'Because Tray 1 soil is drier' }, feedback: { vi: 'Cả 3 khay 1, 2, 3 đều dùng đất ẩm thoáng như nhau, chỉ khác số lá.', en: 'Trays 1, 2, and 3 all share the same moist soil; only leaf count changed.' } },
              { text: { vi: 'Vì lá ở Khay 3 hút hết nước trong đất', en: 'Because leaves in Tray 3 absorb soil water' }, feedback: { vi: 'Rễ mới hút nước từ đất; lá làm thoát hơi nước ra không khí.', en: 'Roots absorb soil water; leaves release water vapour into the air.' } }
            ],
            explain: { vi: 'Giữ 2 lá giúp cành vẫn quang hợp tạo chất hữu cơ nuôi rễ mới mà không bị héo vì mất nước quá nhanh.', en: 'Keeping 2 leaves maintains photosynthesis for root growth while limiting water loss.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn khi thực hành:** Khi dùng dao hoặc kéo cắt đoạn cành có đủ mắt, chồi để giâm, luôn cắt hướng ra ngoài thân người và có người lớn hoặc giáo viên hướng dẫn.',
            en: '**Lab safety:** When cutting stems with knives or shears, always cut away from your body under adult or teacher supervision.'
          } },
          { type: 'check', question: { id: 'b7cr-c2', type: 'mcq',
            prompt: { vi: 'Muốn biểu diễn tỉ lệ ra rễ của 4 khay độc lập (85%, 55%, 35%, 10%), nên chọn biểu đồ nào và vì sao?', en: 'To show rooting percentages of 4 separate trays (85%, 55%, 35%, 10%), which chart fits best and why?' },
            options: [
              { text: { vi: 'Biểu đồ cột vì 4 tỉ lệ độc lập', en: 'Bar chart for 4 separate rates' }, correct: true, feedback: { vi: 'Đúng! Bốn tỉ lệ độc lập có tổng 185% ≠ 100%, nên biểu đồ cột dễ so sánh trực tiếp và không vẽ quạt tròn.', en: 'Right! Four independent percentages sum to 185% ≠ 100%, so a bar chart fits and a pie chart does not.' } },
              { text: { vi: 'Biểu đồ quạt tròn vì đều có dấu %', en: 'Pie chart because all values use %' }, feedback: { vi: 'Biểu đồ quạt tròn chỉ dùng cho các phần của một tổng bằng 100%, không dùng cho 4 tỉ lệ độc lập.', en: 'Pie charts require parts of one 100% whole, not separate trial rates.' } },
              { text: { vi: 'Biểu đồ đoạn thẳng nối 4 khay lại', en: 'Line graph connecting the 4 trays' }, feedback: { vi: '4 khay là 4 điều kiện rời rạc, không phải một đại lượng biến đổi theo thời gian.', en: 'The 4 trays are separate categories, not a time series.' } },
              { text: { vi: 'Không cần biểu đồ, chỉ cộng 4 số %', en: 'No chart needed, just sum the 4 %' }, feedback: { vi: 'Cộng 85% + 55% + 35% + 10% = 185% không có ý nghĩa so sánh từng khay.', en: 'Adding independent rates gives 185%, which is meaningless.' } }
            ],
            explain: { vi: 'Bốn khay là 4 nhóm điều kiện độc lập (tổng % khác 100%) nên dùng biểu đồ cột để so sánh chiều cao các cột.', en: 'Four separate conditions (not summing to 100%) should be compared with a bar chart.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: điều kiện ra rễ, sinh sản vô tính giữ giống cây mẹ, so tỉ lệ % vẽ biểu đồ cột, tránh mẫu quá nhỏ.', en: 'Four-box map: rooting conditions, asexual cloning, compare percentages with bar chart, avoid tiny samples.' },
          caption: { vi: 'Tóm tắt kỹ thuật giâm cành, tính chất vô tính và cách xử lí dữ liệu thí nghiệm.', en: 'Summary of stem cuttings, asexual traits, and experimental data analysis.' }
        },
        keyPoints: [
          { svg: kpBio, alt: { vi: 'Giữ ít lá và đất ẩm thoáng giúp cành ra rễ tốt nhất.', en: 'Few leaves and moist airy soil give the best rooting.' },
            text: { vi: 'Giữ ít lá và đất ẩm thoáng giúp cành ra rễ tốt.', en: 'Few leaves and moist airy soil give the best rooting.' } },
          { svg: kpClone, alt: { vi: 'Giâm cành là sinh sản vô tính nên cây con giống hệt cây mẹ.', en: 'Cuttings are asexual reproduction so offspring match the parent.' },
            text: { vi: 'Giâm cành là sinh sản vô tính, cây con giống cây mẹ.', en: 'Stem cuttings are asexual, so new plants match the parent.' } },
          { svg: kpPct, alt: { vi: 'Khi tổng số cành khác nhau phải so tỉ lệ phần trăm trên biểu đồ cột.', en: 'With uneven totals, compare percentages on a bar chart.' },
            text: { vi: 'Khác tổng số cành phải so tỉ lệ % bằng biểu đồ cột.', en: 'Compare percentages on a bar chart when totals differ.' } },
          { svg: kpSample, alt: { vi: 'Tránh kết luận vội vàng khi cỡ mẫu thử nghiệm quá nhỏ.', en: 'Avoid hasty conclusions from very small sample sizes.' },
            text: { vi: 'Không kết luận vội từ mẫu thử quá nhỏ như 2 cành.', en: 'Do not draw firm conclusions from tiny samples like 2 cuttings.' } }
        ],
        links: [
          { lesson: 'b7-reproduction', note: { vi: 'Bài Sinh sản ở sinh vật giải thích giâm cành là sinh sản sinh dưỡng giữ nguyên đặc tính cây mẹ.', en: 'Reproduction explains stem cuttings as vegetative reproduction preserving parent traits.' } },
          { lesson: 'm7-data-problems', note: { vi: 'Bài Giải quyết vấn đề từ dữ liệu giúp chọn đúng biểu đồ và tránh ngộ nhận khi so sánh mẫu.', en: 'Data problems teaches choosing valid charts and avoiding biased sample comparisons.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7cr-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picBars,
              alt: { vi: 'Biểu đồ cột tỉ lệ ra rễ 4 khay (20 cành/khay, giả sử): K1 85%, K2 55%, K3 35%, K4 10%.', en: 'Bar chart of 4 trays (20 cuttings each, assumed): K1 85%, K2 55%, K3 35%, K4 10%.' }
            },
            prompt: { vi: 'Nhìn biểu đồ cột 4 khay trên (mỗi khay 20 cành cắt từ cùng một cây mẹ). Nhận xét nào đúng cả về dữ liệu lẫn sinh học?', en: 'From the 4-tray bar chart above (20 cuttings each from one parent), which conclusion fits both data and biology?' },
            options: [
              { text: { vi: 'K1 cao nhất (85%), cây con giống mẹ', en: 'K1 is highest (85%), matching parent' }, correct: true, feedback: { vi: 'Chuẩn! Cột K1 cao nhất (85% = 17 cành) và vì là sinh sản vô tính nên các cây con đều giống cây mẹ.', en: 'Right! K1 tops the chart at 85% and asexual propagation preserves parent traits.' } },
              { text: { vi: 'K4 thấp nhất vì không có sự thụ tinh', en: 'K4 is lowest due to no fertilisation' }, feedback: { vi: 'Giâm cành không cần thụ tinh; K4 thấp (10%) là do đất khô thiếu nước.', en: 'Cuttings never need fertilisation; K4 failed because its soil was dry.' } },
              { text: { vi: 'K1 cao gấp đôi K3 nên 17 cây khác giống', en: 'K1 doubles K3 so 17 plants differ' }, feedback: { vi: '85% hơn gấp đôi 35%, nhưng cây con giâm cành đều giống cây mẹ, không khác giống.', en: 'Asexual cuttings match the parent plant, not different varieties.' } },
              { text: { vi: 'Biểu đồ sai vì tổng 4 cột vượt 100%', en: 'Chart is wrong since 4 bars exceed 100%' }, feedback: { vi: 'Biểu đồ cột biểu diễn 4 tỉ lệ độc lập nên tổng không cần bằng 100%.', en: 'Bar charts of separate trays do not need to sum to 100%.' } }
            ],
            explain: { vi: 'Khay 1 đạt tỉ lệ ra rễ cao nhất (85%) và mọi cây con giâm cành đều giữ đặc tính của cây mẹ.', en: 'Tray 1 achieved the highest rooting rate (85%) and all cuttings match the parent plant.' } },

          { id: 'b7cr-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở Khay 2 (bỏ hết lá, đất ẩm), có 11 trên 20 cành ra rễ. Tỉ lệ phần trăm cành ra rễ của Khay 2 là bao nhiêu (%)?', en: 'In Tray 2 (0 leaves, moist soil), 11 of 20 cuttings rooted. What is Tray 2\'s rooting percentage (%)?' },
            answer: 55, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 11, feedback: { vi: '11 là số cành ra rễ; đổi sang %: (11 : 20) × 100 = 55%.', en: '11 is the count; convert to %: (11 ÷ 20) × 100 = 55%.' } },
              { value: 45, feedback: { vi: '45% là tỉ lệ cành CHƯA ra rễ (9/20); đề hỏi tỉ lệ đã ra rễ (11/20 = 55%).', en: '45% is unrooted (9/20); rooted is 11/20 = 55%.' } }
            ],
            wrongFeedback: { vi: 'Tính (11 : 20) × 100.', en: 'Compute (11 ÷ 20) × 100.' },
            explain: { vi: '(11 : 20) × 100% = 55%.', en: '(11 ÷ 20) × 100% = 55%.' } },

          { id: 'b7cr-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Tổ A giâm 20 cành, ra rễ 14 cành; Tổ B giâm 50 cành, ra rễ 25 cành. Minh bảo cách của Tổ B hiệu quả hơn vì 25 > 14. Minh sai ở đâu?', en: 'Group A planted 20 cuttings and rooted 14; Group B planted 50 and rooted 25. Minh claims Group B is more effective since 25 > 14. What is Minh\'s mistake?' },
            options: [
              { text: { vi: 'So số cành thô thay vì tỉ lệ %', en: 'Compared raw counts instead of %' }, correct: true, feedback: { vi: 'Chính xác! Tổ A đạt 14/20 = 70%, cao hơn hẳn Tổ B (25/50 = 50%).', en: 'Exact! Group A reached 14/20 = 70%, beating Group B\'s 25/50 = 50%.' } },
              { text: { vi: 'Vì 25 thực ra nhỏ hơn 14 khi chia', en: 'Because 25 is actually smaller than 14' }, feedback: { vi: '25 > 14 đúng, nhưng tổng số cành giâm khác nhau (50 vs 20) nên phải so tỉ lệ %.', en: '25 > 14 is true, yet uneven totals (50 vs 20) require comparing percentages.' } },
              { text: { vi: 'Vì Tổ B giâm quá nhiều nên không tính được', en: 'Because 50 cuttings cannot be computed' }, feedback: { vi: '50 cành tính % rất dễ: 25/50 = 50%.', en: '25/50 is easily calculated as 50%.' } },
              { text: { vi: 'Minh nói đúng, cứ ra nhiều cành là hơn', en: 'Minh is right, more rooted always wins' }, feedback: { vi: 'Muốn so hiệu quả giữa hai cách khi số cành giâm khác nhau bắt buộc phải tính tỉ lệ %.', en: 'Effectiveness across different sample sizes must be compared by percentage.' } }
            ],
            explain: { vi: 'Hai tổ giâm tổng số cành khác nhau nên phải so tỉ lệ %: Tổ A là 70%, cao hơn Tổ B (50%).', en: 'Different total cuttings require comparing percentages: Group A (70%) > Group B (50%).' } },

          { id: 'b7cr-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo bảng 4 khay giả sử, Khay 1 đạt 85% ra rễ còn Khay 3 đạt 35%. Tỉ lệ ra rễ của Khay 1 cao hơn Khay 3 bao nhiêu điểm phần trăm?', en: 'From the assumed 4-tray data, Tray 1 rooted 85% and Tray 3 rooted 35%. By how many percentage points is Tray 1 higher?' },
            answer: 50, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 10, feedback: { vi: '10 là hiệu số cành (17 − 7); đề hỏi hiệu phần trăm: 85 − 35 = 50.', en: '10 is the cutting count difference (17 − 7); percentage difference is 85 − 35 = 50.' } }
            ],
            wrongFeedback: { vi: 'Lấy 85 trừ 35.', en: 'Subtract 35 from 85.' },
            explain: { vi: '85% − 35% = 50 (điểm phần trăm).', en: '85% − 35% = 50 percentage points.' } },

          { id: 'b7cr-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu nhóm chỉ thử giâm mỗi khay đúng 2 cành, thấy Khay A ra 2/2 (100%) còn Khay B ra 1/2 (50%), ta có nên khẳng định chắc chắn cách A luôn tốt gấp đôi cách B không?', en: 'If a group tests only 2 cuttings per tray and gets 2/2 (100%) vs 1/2 (50%), should they conclude Method A is always twice as good?' },
            options: [
              { text: { vi: 'Không, mẫu 2 cành quá nhỏ dễ ngẫu nhiên', en: 'No, 2 cuttings is too small and noisy' }, correct: true, feedback: { vi: 'Đúng! Chỉ cần 1 cành hỏng ngẫu nhiên là tỉ lệ tụt ngay 50%; cần giâm đủ nhiều cành (như 20 cành/khay) mới đáng tin.', en: 'Right! One unlucky cutting drops the rate by 50%; a larger sample (like 20) is needed.' } },
              { text: { vi: 'Có, vì 100% luôn gấp đôi 50% rồi', en: 'Yes, because 100% always doubles 50%' }, feedback: { vi: 'Phép chia đúng nhưng cỡ mẫu 2 cành quá nhỏ để đại diện cho quy luật chung.', en: 'The arithmetic is right, but a sample of 2 is far too small to generalise.' } },
              { text: { vi: 'Có, thử ít cành thì kết quả càng chuẩn', en: 'Yes, fewer cuttings give sharper results' }, feedback: { vi: 'Ngược lại, mẫu càng nhỏ thì sai số ngẫu nhiên càng lớn.', en: 'Smaller samples have larger random variation.' } },
              { text: { vi: 'Không, vì không tính được % cho 2 cành', en: 'No, percentages fail for 2 cuttings' }, feedback: { vi: 'Tính % vẫn được, vấn đề nằm ở cỡ mẫu quá nhỏ thiếu độ tin cậy.', en: 'Percentages can be computed, but the tiny sample is unreliable.' } }
            ],
            explain: { vi: 'Cỡ mẫu 2 cành quá nhỏ nên một cành hỏng ngẫu nhiên làm đổi mạnh tỉ lệ %; cần giâm đủ nhiều cành trước khi kết luận.', en: 'A 2-cutting sample is too small because one chance failure shifts the percentage by 50%.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Hai tổ thực hành giâm cành hoa giấy tím với tổng số cành khác nhau (số liệu giả sử trên hình). Trả lời 3 câu hỏi sau.',
          en: 'Two groups rooted purple bougainvillea cuttings with different sample sizes (assumed data above). Answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng giâm cành hoa giấy tím giả sử: Tổ 1 giữ 2 lá ẩm 18/25 cành; Tổ 2 giữ 6 lá ẩm 20/40 cành.', en: 'Assumed purple bougainvillea table: Group 1 (2 leaves, moist) 18/25; Group 2 (6 leaves, moist) 20/40.' }
        },
        questions: [
          { id: 'b7cr-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính tỉ lệ phần trăm cành ra rễ (%) của Tổ 1 (18 trên 25 cành).', en: 'Calculate the rooting percentage (%) for Group 1 (18 of 25 cuttings).' },
            answer: 72, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 18, feedback: { vi: '18 là số cành; đổi sang %: (18 : 25) × 100 = 18 × 4 = 72%.', en: '18 is the count; (18 ÷ 25) × 100 = 72%.' } }
            ],
            wrongFeedback: { vi: 'Tính (18 : 25) × 100 = 18 × 4 = 72%.', en: 'Compute (18 ÷ 25) × 100 = 72%.' },
            explain: { vi: '18 : 25 = 72/100 = 72%.', en: '18 ÷ 25 = 72%.' } },

          { id: 'b7cr-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tổ 1 đạt 72% (18/25) còn Tổ 2 đạt 50% (20/40). Tỉ lệ ra rễ của Tổ 1 cao hơn Tổ 2 bao nhiêu điểm phần trăm?', en: 'Group 1 reached 72% (18/25) and Group 2 reached 50% (20/40). By how many percentage points is Group 1 higher?' },
            answer: 22, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 2, feedback: { vi: '2 là hiệu số cành thô (20 − 18); hiệu tỉ lệ phần trăm là 72 − 50 = 22.', en: '2 is the raw count gap; percentage point gap is 72 − 50 = 22.' } }
            ],
            wrongFeedback: { vi: 'Lấy 72 trừ 50.', en: 'Subtract 50 from 72.' },
            explain: { vi: '72% − 50% = 22 (điểm phần trăm).', en: '72% − 50% = 22 percentage points.' } },

          { id: 'b7cr-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cả 18 cành hoa giấy tím của Tổ 1 đều ra rễ và phát triển thành cây mới. Khi các cây này ra hoa, hoa sẽ có màu gì và vì sao?', en: 'All 18 purple bougainvillea cuttings from Group 1 root and grow. What colour will their flowers be, and why?' },
            options: [
              { text: { vi: 'Màu tím, vì là sinh sản vô tính', en: 'Purple, due to asexual cloning' }, correct: true, feedback: { vi: 'Chuẩn! Giâm cành là sinh sản sinh dưỡng (vô tính) nên cây con giữ nguyên đặc tính di truyền của cây mẹ hoa tím.', en: 'Right! Stem cuttings are vegetative (asexual) reproduction, keeping the parent\'s purple colour.' } },
              { text: { vi: 'Đổi sang màu trắng do cắt bớt lá', en: 'Turns white from trimming leaves' }, feedback: { vi: 'Tỉa bớt lá chỉ giúp giảm mất nước, không làm thay đổi đặc tính di truyền của giống cây.', en: 'Trimming leaves reduces water loss; it does not alter flower colour genetics.' } },
              { text: { vi: 'Nửa tím nửa đỏ như lai tạo hạt', en: 'Half purple, half red like seeds' }, feedback: { vi: 'Không có sự kết hợp giao tử đực và cái trong giâm cành nên không trộn tính trạng.', en: 'There is no gamete fusion in stem cuttings, so traits are not mixed.' } },
              { text: { vi: 'Không bao giờ ra hoa được nữa', en: 'Can never produce flowers again' }, feedback: { vi: 'Cây nhân giống bằng giâm cành thậm chí còn rút ngắn thời gian sinh trưởng và sớm ra hoa (SGK tr. 161).', en: 'Plants grown from cuttings mature faster and flower normally.' } }
            ],
            explain: { vi: 'Giâm cành là sinh sản vô tính nên cây con mang đặc tính giống hệt cây mẹ, hoa vẫn có màu tím.', en: 'Cuttings are asexual reproduction, so the new plants keep the parent\'s purple flowers.' } }
        ],
        mission: {
          vi: 'Cùng người lớn thử giâm 10 cành rau muống có mắt, chồi (5 cành giữ 2 lá, 5 cành giữ nhiều lá) vào giá thể ẩm, đếm số cành ra rễ sau 1 tuần và tính tỉ lệ phần trăm để tự kiểm chứng nhé.',
          en: 'With an adult, plant 10 water-spinach cuttings (5 with 2 leaves, 5 with many leaves) in moist soil, count rooted stems after a week, and compare percentages.'
        }
      },

      review: {
        cards: [
          { id: 'b7cr-r1', front: { vi: 'Đoạn cành dùng để giâm cần có bộ phận nào theo SGK KHTN 7?', en: 'What must a stem cutting have to grow into a new plant?' },
            back: { vi: 'Đoạn cành cần có đủ mắt, chồi và được cắm vào đất ẩm hoặc giá thể thoáng.', en: 'It needs enough nodes and buds, planted in moist, airy soil or substrate.' } },
          { id: 'b7cr-r2', front: { vi: 'Vì sao khi giâm cành nên tỉa bớt lá, chỉ giữ lại ít lá vừa đủ?', en: 'Why trim excess leaves when planting stem cuttings?' },
            back: { vi: 'Để cành vẫn quang hợp tạo chất nuôi rễ nhưng không thoát hơi nước quá nhanh khi chưa có rễ.', en: 'To keep photosynthesis going without rapid water loss before roots form.' } },
          { id: 'b7cr-r3', front: { vi: 'Khi hai tổ giâm tổng số cành khác nhau (20 và 50 cành), phải so sánh bằng đại lượng nào?', en: 'When two groups plant different numbers of cuttings (20 vs 50), what should you compare?' },
            back: { vi: 'So sánh tỉ lệ phần trăm cành ra rễ (số ra rễ ÷ tổng số cành × 100%), không so số cành thô.', en: 'Compare rooting percentages (rooted ÷ total × 100%), not raw counts.' } },
          { id: 'b7cr-r4', front: { vi: 'Vì sao không dùng biểu đồ quạt tròn cho tỉ lệ ra rễ của 4 khay độc lập?', en: 'Why not use a pie chart for rooting percentages of 4 independent trays?' },
            back: { vi: 'Vì 4 khay là 4 tỉ lệ độc lập có tổng không bằng 100%; cần dùng biểu đồ cột.', en: 'The 4 independent rates do not sum to 100%; a bar chart is appropriate.' } },
          { id: 'b7cr-r5', front: { vi: 'Cây con mọc từ cành giâm của cây hoa giấy tím sẽ có hoa màu gì?', en: 'What flower colour will cuttings from a purple bougainvillea produce?' },
            back: { vi: 'Màu tím giống hệt cây mẹ vì giâm cành là sinh sản vô tính (sinh sản sinh dưỡng).', en: 'Purple, identical to the parent, because stem cutting is asexual reproduction.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
