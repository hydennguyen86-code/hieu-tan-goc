/* CHỜ ĐỐI CHIẾU SGK
 * m5-pie-charts — Biểu đồ hình quạt tròn (Toán lớp 5)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Toán lớp 5 (TT 32/2018/TT-BGDĐT).
 * Lời văn, hình SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) { return { vi: vi, en: en }; }
  function ytSearch(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function r2(n) { return Math.round(n * 100) / 100; }

  function svgWrap(h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + h + '" width="400" height="' + h + '">' +
      '<rect x="0" y="0" width="400" height="' + h + '" rx="12" fill="#f8fafc"/>' +
      body + '</svg>';
  }

  function pieSlice(cx, cy, r, startPct, pct, fill) {
    var a1 = -Math.PI / 2 + (startPct / 100) * Math.PI * 2;
    var a2 = -Math.PI / 2 + ((startPct + pct) / 100) * Math.PI * 2;
    var x1 = r2(cx + r * Math.cos(a1));
    var y1 = r2(cy + r * Math.sin(a1));
    var x2 = r2(cx + r * Math.cos(a2));
    var y2 = r2(cy + r * Math.sin(a2));
    var large = pct > 50 ? 1 : 0;
    return '<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2 +
      ' Z" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>';
  }

  function biSvg(x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 22;
    var esz = o.enSize || Math.max(16, sz - 4);
    var dy = o.dy || 24;
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + (o.weight || 700) + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  function txt(x, y, s, opts) {
    var o = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 20) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  // Hook SVG: Fruit stall (Mango 50% pale yellow, Orange 30% dark orange, Guava 20% green) — no % printed
  var svgHook = svgWrap(238,
    pieSlice(152, 120, 82, 0, 50, '#fde68a') +
    pieSlice(152, 120, 82, 50, 30, '#c2410c') +
    pieSlice(152, 120, 82, 80, 20, '#86efac') +
    '<rect x="258" y="48" width="18" height="18" rx="3" fill="#fde68a" stroke="#92400e"/>' +
    biSvg(286, 65, 'Xoài', 'Mango', { fill: '#92400e', size: 22, anchor: 'start' }) +
    '<rect x="258" y="112" width="18" height="18" rx="3" fill="#c2410c" stroke="#7c2d12"/>' +
    biSvg(286, 129, 'Cam', 'Orange', { fill: '#9a3412', size: 22, anchor: 'start' }) +
    '<rect x="258" y="176" width="18" height="18" rx="3" fill="#86efac" stroke="#166534"/>' +
    biSvg(286, 193, 'Ổi', 'Guava', { fill: '#166534', size: 22, anchor: 'start' })
  );

  // Chain 1: Whole = 100%, half = 50%, quarter = 25%
  var svgChain1 = svgWrap(232,
    pieSlice(124, 118, 78, 0, 50, '#93c5fd') +
    pieSlice(124, 118, 78, 50, 25, '#fcd34d') +
    pieSlice(124, 118, 78, 75, 25, '#86efac') +
    txt(160, 124, '50%', { size: 22, fill: '#1e3a8a' }) +
    txt(94, 154, '25%', { size: 20, fill: '#92400e' }) +
    txt(94, 94, '25%', { size: 20, fill: '#166534' }) +
    biSvg(302, 64, 'Cả tròn: 100%', 'Whole: 100%', { size: 20, enSize: 16 }) +
    biSvg(302, 126, 'Nửa tròn: 50%', 'Half: 50%', { fill: '#1d4ed8', size: 20, enSize: 16 }) +
    biSvg(302, 188, 'Một phần tư: 25%', 'Quarter: 25%', { fill: '#15803d', size: 20, enSize: 16 })
  );

  // Chain 2: Find missing slice using 100% - known
  var svgChain2 = svgWrap(226,
    pieSlice(116, 114, 74, 0, 60, '#60a5fa') +
    pieSlice(116, 114, 74, 60, 40, '#fde047') +
    txt(148, 122, '60%', { size: 22, fill: '#0f172a' }) +
    txt(84, 98, '40%', { size: 22, fill: '#0f172a' }) +
    biSvg(296, 86, '60% + 40% = 100%', '60% + 40% = 100%', { size: 20, enSize: 16, fill: '#1e3a8a' }) +
    biSvg(296, 152, 'Thiếu: 100% − 60%', 'Left: 100% − 60%', { size: 20, enSize: 16, fill: '#92400e' })
  );

  // Chain 3: Same 30%, different totals -> different counts (10 vs 200)
  var svgChain3 = svgWrap(224,
    pieSlice(104, 86, 52, 0, 30, '#34d399') +
    pieSlice(104, 86, 52, 30, 70, '#e2e8f0') +
    txt(124, 78, '30%', { size: 18, fill: '#065f46' }) +
    biSvg(104, 166, 'Tổng 10 → 3 bạn', 'Of 10 → 3', { size: 20, enSize: 16, fill: '#065f46' }) +
    pieSlice(296, 86, 52, 0, 30, '#38bdf8') +
    pieSlice(296, 86, 52, 30, 70, '#e2e8f0') +
    txt(316, 78, '30%', { size: 18, fill: '#0369a1' }) +
    biSvg(296, 166, 'Tổng 200 → 60 bạn', 'Of 200 → 60', { size: 20, enSize: 16, fill: '#0369a1' })
  );

  // Check 1 SVG: 4 clubs (Science 35%, Drawing 25% unlabelled, Singing 22%, Coding 18%)
  var svgCheckQuarter = svgWrap(252,
    pieSlice(124, 126, 80, 0, 35, '#93c5fd') +
    pieSlice(124, 126, 80, 35, 25, '#fde047') +
    pieSlice(124, 126, 80, 60, 22, '#fca5a5') +
    pieSlice(124, 126, 80, 82, 18, '#86efac') +
    '<rect x="224" y="28" width="14" height="14" rx="3" fill="#93c5fd" stroke="#1e40af"/>' +
    biSvg(314, 44, 'Khoa học 35%', 'Science 35%', { fill: '#1e40af', size: 20, enSize: 15, dy: 20 }) +
    '<rect x="224" y="86" width="14" height="14" rx="3" fill="#fde047" stroke="#a16207"/>' +
    biSvg(314, 102, 'Mỹ thuật', 'Drawing', { fill: '#a16207', size: 20, enSize: 15, dy: 20 }) +
    '<rect x="224" y="144" width="14" height="14" rx="3" fill="#fca5a5" stroke="#b91c1c"/>' +
    biSvg(314, 160, 'Âm nhạc 22%', 'Singing 22%', { fill: '#b91c1c', size: 20, enSize: 15, dy: 20 }) +
    '<rect x="224" y="200" width="14" height="14" rx="3" fill="#86efac" stroke="#15803d"/>' +
    biSvg(314, 216, 'Tin học 18%', 'Coding 18%', { fill: '#15803d', size: 20, enSize: 15, dy: 20 })
  );

  // Check 2 SVG: Missing sector (Bike 42%, Walk 35%, Motorbike ?%)
  var svgCheckMissing = svgWrap(240,
    pieSlice(122, 122, 80, 0, 42, '#60a5fa') +
    pieSlice(122, 122, 80, 42, 35, '#34d399') +
    pieSlice(122, 122, 80, 77, 23, '#fbbf24') +
    txt(160, 114, '42%', { size: 20 }) +
    txt(100, 166, '35%', { size: 20 }) +
    txt(88, 90, '?%', { size: 22 }) +
    '<rect x="226" y="40" width="14" height="14" rx="3" fill="#60a5fa"/>' +
    biSvg(318, 56, 'Xe đạp 42%', 'Bike 42%', { size: 20, enSize: 16 }) +
    '<rect x="226" y="106" width="14" height="14" rx="3" fill="#34d399"/>' +
    biSvg(318, 122, 'Đi bộ 35%', 'Walk 35%', { size: 20, enSize: 16 }) +
    '<rect x="226" y="172" width="14" height="14" rx="3" fill="#fbbf24"/>' +
    biSvg(318, 188, 'Xe máy ?%', 'Motorbike ?%', { size: 20, enSize: 16 })
  );

  // Summary SVG: 4 compact boxes (2x2 grid)
  var svgSummary = svgWrap(252,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="106" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      biSvg(103, 56, 'Cả tròn = 100%', 'Whole = 100%', { fill: '#1e3a8a', size: 20, enSize: 16 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="106" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>' +
      biSvg(297, 56, 'Rộng là nhiều', 'Wider = larger', { fill: '#065f46', size: 20, enSize: 16 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="132" width="182" height="106" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>' +
      biSvg(103, 176, 'Lấy 100% trừ đi', '100% − known', { fill: '#92400e', size: 20, enSize: 15 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="132" width="182" height="106" rx="10" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>' +
      biSvg(297, 176, 'Tổng × % : 100', 'Total × % ÷ 100', { fill: '#9d174d', size: 20, enSize: 16 }) +
    '</g>'
  );

  // Practice 1 SVG: 60 trees (Shade 45%, Flower 35%, Fruit 20%)
  var svgTrees = svgWrap(246,
    pieSlice(118, 124, 78, 0, 45, '#4ade80') +
    pieSlice(118, 124, 78, 45, 35, '#f472b6') +
    pieSlice(118, 124, 78, 80, 20, '#fbbf24') +
    txt(156, 114, '45%', { size: 20 }) +
    txt(92, 166, '35%', { size: 20 }) +
    txt(86, 88, '20%', { size: 20 }) +
    biSvg(304, 40, 'Tổng: 60 cây', 'Total: 60 trees', { size: 20, enSize: 16 }) +
    '<rect x="216" y="84" width="14" height="14" rx="3" fill="#4ade80"/>' +
    biSvg(312, 98, 'Bóng mát 45%', 'Shade 45%', { size: 20, enSize: 16, dy: 22 }) +
    '<rect x="216" y="140" width="14" height="14" rx="3" fill="#f472b6"/>' +
    biSvg(312, 154, 'Cây hoa 35%', 'Flowers 35%', { size: 20, enSize: 16, dy: 22 }) +
    '<rect x="216" y="196" width="14" height="14" rx="3" fill="#fbbf24"/>' +
    biSvg(312, 210, 'Ăn quả 20%', 'Fruit 20%', { size: 20, enSize: 16, dy: 22 })
  );

  // Practice 2 SVG: 80 books (Fairy tales 40%, Science 35%, Comics 25%)
  var svgBooks = svgWrap(246,
    pieSlice(118, 124, 78, 0, 40, '#818cf8') +
    pieSlice(118, 124, 78, 40, 35, '#38bdf8') +
    pieSlice(118, 124, 78, 75, 25, '#fb923c') +
    txt(156, 108, '40%', { size: 20 }) +
    txt(104, 170, '35%', { size: 20 }) +
    txt(84, 92, '25%', { size: 20 }) +
    biSvg(304, 40, 'Tổng: 80 cuốn', 'Total: 80 books', { size: 20, enSize: 16 }) +
    '<rect x="216" y="84" width="14" height="14" rx="3" fill="#818cf8"/>' +
    biSvg(312, 98, 'Cổ tích 40%', 'Fairy tales 40%', { size: 20, enSize: 15, dy: 22 }) +
    '<rect x="216" y="140" width="14" height="14" rx="3" fill="#38bdf8"/>' +
    biSvg(312, 154, 'Khoa học 35%', 'Science 35%', { size: 20, enSize: 15, dy: 22 }) +
    '<rect x="216" y="196" width="14" height="14" rx="3" fill="#fb923c"/>' +
    biSvg(312, 210, 'Tranh 25%', 'Comics 25%', { size: 20, enSize: 15, dy: 22 })
  );

  // Practice 3 SVG: Find error (Dogs 50%, Cats 35%, Birds 25% — neutral colours)
  var svgError = svgWrap(224,
    '<circle cx="106" cy="112" r="70" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-dasharray="6 4"/>' +
    txt(106, 122, '?', { size: 28, fill: '#475569' }) +
    '<rect x="206" y="20" width="178" height="184" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    biSvg(295, 56, 'Chó: 50%', 'Dogs: 50%', { size: 20, enSize: 16, dy: 22 }) +
    biSvg(295, 114, 'Mèo: 35%', 'Cats: 35%', { size: 20, enSize: 16, dy: 22 }) +
    biSvg(295, 172, 'Chim: 25%', 'Birds: 25%', { size: 20, enSize: 16, dy: 22 })
  );

  // Practice 4 SVG: What-if add a 4th game
  var svgWhatIf = svgWrap(248,
    pieSlice(114, 124, 76, 0, 45, '#60a5fa') +
    pieSlice(114, 124, 76, 45, 35, '#fbbf24') +
    pieSlice(114, 124, 76, 80, 20, '#34d399') +
    txt(152, 114, '45%', { size: 20 }) +
    txt(88, 166, '35%', { size: 20 }) +
    txt(82, 88, '20%', { size: 20 }) +
    biSvg(302, 46, 'Kéo co 45%', 'Tug of war 45%', { size: 20, enSize: 15, dy: 20 }) +
    biSvg(302, 102, 'Nhảy bao 35%', 'Sack race 35%', { size: 20, enSize: 15, dy: 20 }) +
    biSvg(302, 158, 'Bắt dê 20%', 'Blindfold 20%', { size: 20, enSize: 15, dy: 20 }) +
    '<rect x="214" y="190" width="172" height="48" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>' +
    biSvg(300, 212, '+ Ô ăn quan', '+ Board game', { fill: '#1d4ed8', size: 20, enSize: 14, dy: 19 })
  );

  // Apply 1 SVG: Household waste 20 kg (Organic 55%, Recyclable 30%, Other 15%)
  var svgWaste = svgWrap(246,
    pieSlice(116, 124, 78, 0, 55, '#86efac') +
    pieSlice(116, 124, 78, 55, 30, '#60a5fa') +
    pieSlice(116, 124, 78, 85, 15, '#cbd5e1') +
    txt(154, 132, '55%', { size: 20 }) +
    txt(78, 148, '30%', { size: 20 }) +
    txt(88, 78, '15%', { size: 20 }) +
    biSvg(304, 40, 'Tổng: 20 kg rác', 'Total: 20 kg waste', { size: 20, enSize: 15 }) +
    '<rect x="214" y="84" width="14" height="14" rx="3" fill="#86efac"/>' +
    biSvg(310, 98, 'Hữu cơ 55%', 'Organic 55%', { size: 20, enSize: 16, dy: 22 }) +
    '<rect x="214" y="140" width="14" height="14" rx="3" fill="#60a5fa"/>' +
    biSvg(310, 154, 'Tái chế 30%', 'Recyclable 30%', { size: 20, enSize: 16, dy: 22 }) +
    '<rect x="214" y="196" width="14" height="14" rx="3" fill="#cbd5e1"/>' +
    biSvg(310, 210, 'Rác khác 15%', 'Other 15%', { size: 20, enSize: 16, dy: 22 })
  );

  // Apply 2 SVG: Market spending 200 thousand dong (Meat & fish 45%, Veg 30%, Fruit ?%)
  var svgMarket = svgWrap(246,
    pieSlice(116, 124, 78, 0, 45, '#fca5a5') +
    pieSlice(116, 124, 78, 45, 30, '#86efac') +
    pieSlice(116, 124, 78, 75, 25, '#fde047') +
    txt(154, 114, '45%', { size: 20 }) +
    txt(90, 166, '30%', { size: 20 }) +
    txt(82, 92, '?%', { size: 22 }) +
    biSvg(304, 40, 'Tổng: 200 nghìn', 'Total: 200 thousand', { size: 20, enSize: 15 }) +
    '<rect x="214" y="84" width="14" height="14" rx="3" fill="#fca5a5"/>' +
    biSvg(310, 98, 'Thịt cá 45%', 'Meat & fish 45%', { size: 20, enSize: 15, dy: 22 }) +
    '<rect x="214" y="140" width="14" height="14" rx="3" fill="#86efac"/>' +
    biSvg(310, 154, 'Rau củ 30%', 'Veg 30%', { size: 20, enSize: 16, dy: 22 }) +
    '<rect x="214" y="196" width="14" height="14" rx="3" fill="#fde047"/>' +
    biSvg(310, 210, 'Trái cây ?%', 'Fruit ?%', { size: 20, enSize: 16, dy: 22 })
  );

  KL.registerLesson({
    id: 'm5-pie-charts',
    version: 1,
    minutes: 25,
    summary: bi(
      'Cả hình tròn là 100%; mỗi phần quạt cho biết tỉ số phần trăm của một nhóm và biết tổng thì tính được số lượng từng nhóm.',
      'The whole circle is 100%; each slice shows one group percentage, and knowing the total lets you find each count.'
    ),
    terms: [
      { vi: 'biểu đồ hình quạt tròn', en: 'pie chart', note: bi('hình tròn chia thành các phần quạt biểu diễn tỉ số phần trăm từng nhóm', 'a circle split into slices showing each group share as a percentage') },
      { vi: 'phần hình quạt', en: 'sector / slice', note: bi('mỗi phần của hình tròn ứng với một nhóm; quạt càng rộng thì tỉ số càng lớn', 'one part of the circle for a group; wider slices mean larger shares') },
      { vi: 'tổng 100%', en: '100% total', note: bi('cộng tất cả các phần quạt trên một biểu đồ luôn đúng bằng 100%', 'all slices in one pie chart always add up to 100%') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Biểu đồ hình quạt tròn Toán lớp 5', 'Pie charts Grade 5 maths'),
        url: ytSearch('bieu do hinh quat tron toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Đọc biểu đồ hình quạt tròn trực quan (tiếng Anh)', 'Reading pie charts visually (English)'),
        url: ytSearch('reading pie charts percentages kids maths')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Một sạp trái cây vẽ biểu đồ ba loại quả bán buổi sáng: Xoài tô nhạt, Cam tô đậm, Ổi tô xanh.',
          'A fruit stall drew a chart of morning sales: pale Mango, dark Orange, and green Guava.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Biểu đồ hình quạt tròn gồm ba phần Xoài, Cam và Ổi không ghi số phần trăm', 'A pie chart with three slices for Mango, Orange, and Guava with no percentages shown')
        },
        prompt: bi(
          'Quạt Cam tô đậm hơn, quạt Xoài tô nhạt hơn. Loại nào bán nhiều hơn?',
          'Orange is shaded darker and Mango is lighter. Which sold more?'
        ),
        options: [
          { text: bi('Xoài, vì quạt chiếm nửa vòng', 'Mango, its slice fills half') },
          { text: bi('Cam, vì màu tô đậm hơn', 'Orange, its colour looks darker') },
          { text: bi('Bằng nhau, vì chung hình tròn', 'Equal, both share one circle') }
        ],
        answer: 0,
        reveal: bi(
          'Xoài bán nhiều hơn! Ta so độ rộng phần quạt, không so màu đậm hay nhạt. Xoài chiếm đúng nửa vòng tròn nên là nhiều nhất.',
          'Mango sold more! Compare the width of each slice, not how dark the colour is. Mango fills half the circle, so it sold the most.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy bấm + hoặc − để chia hình tròn thành các phần quạt khớp số liệu khảo sát, rồi mở mục Đoán trước.',
          'Tap + or − to build pie slices matching each survey, then open the Predict tab.'
        ),
        widget: 'm5-pie-charts/build',
        tasks: [
          {
            id: 'build-one',
            auto: true,
            text: bi('Chia đúng ít nhất 1 biểu đồ hình quạt trên vòng tròn 20 vạch.', 'Build at least 1 pie chart correctly on the 20-tick circle.')
          },
          {
            id: 'build-all',
            auto: true,
            text: bi('Hoàn thành đúng cả 4 biểu đồ khảo sát.', 'Complete all 4 survey pie charts correctly.')
          },
          {
            id: 'predict-schools',
            auto: true,
            text: bi('Sang mục Đoán trước: đoán số bạn đi bộ ở hai trường rồi bấm Xem kết quả.', 'Open Predict: guess how walker counts compare at both schools, then press View result.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Ba ý cốt lõi khi đọc biểu đồ hình quạt tròn', 'Three core ideas for reading pie charts'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Hình tròn 100% chia thành nửa hình tròn 50% và hai phần tư 25%', 'A 100% circle split into a 50% half and two 25% quarters'),
                text: bi('Cả hình tròn là 100%; nửa vòng là 50%, một phần tư là 25%.', 'The whole circle is 100%; half is 50%, a quarter is 25%.')
              },
              {
                svg: svgChain2,
                alt: bi('Hình tròn gồm hai phần 60% và 40% cộng lại đúng 100%', 'A circle with 60% and 40% slices totalling 100%'),
                text: bi('Các phần cộng đủ 100%, nên thiếu một phần ta trừ là ra.', 'Slices add up to 100%, so subtract known parts to find a missing one.')
              },
              {
                svg: svgChain3,
                alt: bi('Hai hình tròn đều có phần 30%: tổng 10 ra 3 bạn, tổng 200 ra 60 bạn', 'Two circles both with 30%: 3 out of 10 versus 60 out of 200'),
                text: bi('Biết tổng, ta tính được số lượng từng nhóm từ tỉ số phần trăm.', 'Knowing the total lets you find each group count from its percentage.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-quarter',
              type: 'mcq',
              prompt: bi('Nhìn biểu đồ câu lạc bộ, môn nào chiếm đúng một phần tư?', 'Look at the club chart. Which club takes exactly one quarter?'),
              figure: {
                svg: svgCheckQuarter,
                alt: bi('Biểu đồ hình quạt tròn gồm bốn câu lạc bộ Khoa học, Mỹ thuật, Âm nhạc và Tin học', 'Pie chart of four clubs: Science, Drawing, Singing, and Coding')
              },
              options: [
                {
                  text: bi('Khoa học', 'Science'),
                  correct: false,
                  feedback: bi('Khoa học là 35%, rộng hơn một phần tư. Con tìm phần bằng đúng 25% nhé.', 'Science is 35%, wider than a quarter. Look for the 25% quarter slice.')
                },
                {
                  text: bi('Âm nhạc', 'Singing'),
                  correct: false,
                  feedback: bi('Âm nhạc là 22%, nhỏ hơn một phần tư. Con cộng ba phần đã ghi rồi trừ khỏi 100%.', 'Singing is 22%, less than a quarter. Add the three labelled slices and subtract from 100%.')
                },
                {
                  text: bi('Mỹ thuật', 'Drawing'),
                  correct: true,
                  feedback: bi('Đúng rồi! 100% trừ 35%, 22% và 18% còn đúng 25%, tức một phần tư.', 'Correct! 100% minus 35%, 22%, and 18% leaves 25%, one quarter.')
                }
              ],
              explain: bi('Một phần tư hình tròn là 25%. Ba môn đã ghi cộng lại là 75%, nên Mỹ thuật chiếm đúng 25%.', 'One quarter of a circle is 25%. The three labelled clubs total 75%, so Drawing is 25%.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Hiểu lầm: 30% là 30 bạn', 'Myth: 30% means 30 students'),
            text: bi(
              '30% chỉ là phần so với tổng, không phải số người cố định. Trong 10 bạn thì 30% là 3 bạn; trong 200 bạn thì 30% là 60 bạn.',
              '30% is a share of the total, not a fixed count. Out of 10 students, 30% is 3; out of 200 students, 30% is 60.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c-missing',
              type: 'mcq',
              prompt: bi('Biểu đồ phương tiện đi học còn thiếu phần Xe máy. Nhóm này chiếm bao nhiêu?', 'The travel-to-school chart is missing Motorbike. What percentage is it?'),
              figure: {
                svg: svgCheckMissing,
                alt: bi('Biểu đồ hình quạt tròn gồm Xe đạp 42%, Đi bộ 35% và Xe máy chưa ghi số', 'Pie chart showing Bike 42%, Walk 35%, and Motorbike with a question mark')
              },
              options: [
                {
                  text: bi('13%', '13%'),
                  correct: false,
                  feedback: bi('Con cộng lại cả ba số xem: tổng mới ra 90%, chưa đủ 100%.', 'Add all three numbers: they only reach 90%, short of 100%.')
                },
                {
                  text: bi('23%', '23%'),
                  correct: true,
                  feedback: bi('Chính xác! 42% + 35% = 77%, lấy 100% − 77% = 23%.', 'Correct! 42% + 35% = 77%, and 100% − 77% = 23%.')
                },
                {
                  text: bi('33%', '33%'),
                  correct: false,
                  feedback: bi('Con cộng lại cả ba số xem: tổng sẽ vượt quá 100% đấy.', 'Add all three numbers: the total would go past 100%.')
                }
              ],
              explain: bi('Tổng các phần luôn là 100%. Hai phần đã biết cộng lại là 77%, nên phần Xe máy là 100% − 77% = 23%.', 'The slices always total 100%. The two known slices total 77%, leaving 100% − 77% = 23%.')
            }
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Cả hình tròn là 100%', 'Whole circle equals 100%'), text: bi('Cả hình tròn luôn bằng 100%.', 'The whole circle is always 100%.') },
          { svg: svgHook, alt: bi('Phần quạt rộng hơn thì nhiều hơn', 'Wider slice means larger share'), text: bi('Quạt càng rộng, tỉ số càng lớn.', 'Wider slice means larger percentage.') },
          { svg: svgChain2, alt: bi('Tổng các phần quạt bằng 100%', 'All slices add up to 100%'), text: bi('Tổng các phần quạt luôn đúng 100%.', 'All slices always add up to 100%.') },
          { svg: svgChain3, alt: bi('Biết tổng thì tính được từng nhóm', 'Find group counts from the total'), text: bi('Biết tổng, ta tính được từng nhóm.', 'From the total, find each group count.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt quy tắc đọc và tính trên biểu đồ hình quạt tròn', 'Four summary cards for reading and calculating with pie charts')
        },
        links: [
          {
            lesson: 'm5-percent',
            note: bi('Ôn lại khái niệm tỉ số phần trăm và cách tính tỉ số phần trăm của một số.', 'Review percentages and how to find a percentage of a total.')
          },
          {
            lesson: 'm3-data-tables',
            note: bi('Ôn lại cách đọc bảng số liệu thống kê trước khi đổi sang biểu đồ quạt tròn.', 'Review reading data tables before turning counts into pie charts.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-trees',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Vườn trường có 60 cây. Theo biểu đồ, vườn có bao nhiêu cây hoa?', 'The school garden has 60 trees. How many are flowering trees?'),
            figure: {
              svg: svgTrees,
              alt: bi('Biểu đồ 60 cây vườn trường gồm Bóng mát 45%, Cây hoa 35%, Ăn quả 20%', 'Pie chart of 60 garden trees: Shade 45%, Flowers 35%, Fruit 20%')
            },
            options: [
              {
                text: bi('35 cây', '35 trees'),
                correct: false,
                feedback: bi('35% không có nghĩa là 35 cây. Con hãy tính 35% của 60 cây nhé.', '35% does not mean 35 trees. Find 35% of the 60 trees instead.')
              },
              {
                text: bi('21 cây', '21 trees'),
                correct: true,
                feedback: bi('Đúng rồi! 60 × 35 : 100 = 21 cây hoa.', 'Correct! 60 × 35 ÷ 100 = 21 flowering trees.')
              },
              {
                text: bi('18 cây', '18 trees'),
                correct: false,
                feedback: bi('18 cây là 30% của 60. Con nhìn lại trên biểu đồ, cây hoa chiếm bao nhiêu phần trăm?', '18 trees is 30% of 60. Look at the chart again: what percentage are the flowers?')
              }
            ],
            explain: bi('10% của 60 là 6 cây. 35% gồm 3 lần 10% cộng nửa của 10%, nên được 18 + 3 = 21 cây.', '10% of 60 is 6 trees. 35% is three 10% parts plus half of 10%, giving 18 + 3 = 21 trees.')
          },
          {
            id: 'p-books-diff',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Tháng 4 có 80 cuốn được mượn. Truyện cổ tích nhiều hơn truyện tranh bao nhiêu cuốn?', '80 books were borrowed in April. How many more fairy tales than comics?'),
            figure: {
              svg: svgBooks,
              alt: bi('Biểu đồ 80 cuốn sách gồm Cổ tích 40%, Khoa học 35%, Tranh 25%', 'Pie chart of 80 books: Fairy tales 40%, Science 35%, Comics 25%')
            },
            options: [
              {
                text: bi('12 cuốn', '12 books'),
                correct: true,
                feedback: bi('Chính xác! Hơn nhau 15%, mà 15% của 80 là 12 cuốn.', 'Correct! The difference is 15%, and 15% of 80 is 12 books.')
              },
              {
                text: bi('15 cuốn', '15 books'),
                correct: false,
                feedback: bi('15 là hiệu số phần trăm, chưa phải số cuốn sách. Con tính theo tổng 80 cuốn nhé.', '15 is the percentage difference, not the book count. Apply it to the 80 books.')
              },
              {
                text: bi('32 cuốn', '32 books'),
                correct: false,
                feedback: bi('32 là số cuốn truyện cổ tích. Đề hỏi nhiều hơn truyện tranh bao nhiêu cuốn.', '32 is the count of fairy tales. The question asks how many more than comics.')
              }
            ],
            explain: bi('Truyện cổ tích có 80 × 40 : 100 = 32 cuốn; truyện tranh có 80 : 4 = 20 cuốn. Hiệu là 32 − 20 = 12 cuốn.', 'Fairy tales: 80 × 40 ÷ 100 = 32 books; comics: 80 ÷ 4 = 20 books. Difference: 32 − 20 = 12 books.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Minh ghi các phần là 50%, 35% và 25%. Biểu đồ của Minh bị lỗi gì?', 'Minh wrote slices of 50%, 35%, and 25%. What is wrong with Minh’s chart?'),
            figure: {
              svg: svgError,
              alt: bi('Bảng ghi ba nhóm thú nuôi của Minh: Chó 50%, Mèo 35%, Chim 25%', 'Minh’s notes for three pet groups: Dogs 50%, Cats 35%, Birds 25%')
            },
            options: [
              {
                text: bi('Chó chiếm quá nửa hình tròn', 'Dogs take over half the chart'),
                correct: false,
                feedback: bi('50% là đúng nửa hình tròn, chưa quá nửa. Con cộng cả ba số lại xem.', '50% is exactly half, not over half. Try adding all three percentages.')
              },
              {
                text: bi('Thiếu nhóm cá trong biểu đồ', 'Fish are missing from the chart'),
                correct: false,
                feedback: bi('Biểu đồ chỉ cần ghi các nhóm đã hỏi. Con cộng tổng ba số xem có đủ 100% không.', 'A chart only lists the groups surveyed. Add the three numbers to check the total.')
              },
              {
                text: bi('Tổng các phần là 110%, vượt 100%', 'Parts add up to 110%, past 100%'),
                correct: true,
                feedback: bi('Đúng rồi! 50% + 35% + 25% = 110%, vượt quá cả hình tròn 100%.', 'Correct! 50% + 35% + 25% = 110%, which exceeds the 100% circle.')
              }
            ],
            explain: bi('Tổng mọi phần trong một biểu đồ hình quạt tròn phải đúng bằng 100%, không thể là 110%.', 'All slices in a pie chart must add up to exactly 100%, never 110%.')
          },
          {
            id: 'p-whatif-add',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Nếu thêm nhóm Ô ăn quan vào biểu đồ, các phần cũ sẽ thay đổi ra sao?', 'If a Board game group joins the chart, what happens to the old slices?'),
            figure: {
              svg: svgWhatIf,
              alt: bi('Biểu đồ ba trò chơi Kéo co 45%, Nhảy bao 35%, Bắt dê 20% và ô thêm nhóm Ô ăn quan', 'Pie chart of three games at 45%, 35%, 20% with a new Board game group to add')
            },
            options: [
              {
                text: bi('Tổng biểu đồ tăng lên hơn 100%', 'The chart total rises above 100%'),
                correct: false,
                feedback: bi('Cả hình tròn luôn giữ đúng 100%. Muốn có chỗ cho nhóm mới thì các phần cũ phải sao?', 'The whole circle always stays at 100%. How can the new group fit inside it?')
              },
              {
                text: bi('Các phần cũ giữ nguyên độ rộng', 'Existing slices keep their width'),
                correct: false,
                feedback: bi('Ba phần cũ đã kín hết 100% vòng tròn rồi, giữ nguyên thì không còn chỗ cho nhóm mới.', 'The old slices already fill 100% of the circle, leaving no room if they stay the same.')
              },
              {
                text: bi('Các phần cũ phải thu hẹp lại', 'Existing slices must become narrower'),
                correct: true,
                feedback: bi('Chính xác! Cả vòng vẫn là 100%, nên thêm nhóm mới thì các phần cũ phải nhỏ bớt.', 'Correct! The circle stays 100%, so adding a new group makes the old slices narrower.')
              }
            ],
            explain: bi('Hình tròn luôn là 100%. Khi có thêm nhóm mới, tổng số bạn tăng lên nên tỉ số của các nhóm cũ thu hẹp lại.', 'The circle is always 100%. Adding a new group raises the total, so the old groups take smaller shares.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng biểu đồ hình quạt tròn cho hai việc quen thuộc ở nhà: phân loại rác và đi chợ.',
          'Now use pie charts in two everyday tasks: sorting home waste and a market trip.'
        ),
        questions: [
          {
            id: 'a-waste',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Tuần qua nhà Lan có 20 kg rác. Khối lượng rác tái chế là bao nhiêu?', 'Lan’s home sorted 20 kg of waste this week. How much was recyclable?'),
            figure: {
              svg: svgWaste,
              alt: bi('Biểu đồ 20 kg rác thải gồm Hữu cơ 55%, Tái chế 30%, Rác khác 15%', 'Pie chart of 20 kg waste: Organic 55%, Recyclable 30%, Other 15%')
            },
            options: [
              {
                text: bi('6 kg', '6 kg'),
                correct: true,
                feedback: bi('Đúng rồi! 10% của 20 kg là 2 kg, nên 30% là 6 kg rác tái chế.', 'Correct! 10% of 20 kg is 2 kg, so 30% is 6 kg of recyclable waste.')
              },
              {
                text: bi('11 kg', '11 kg'),
                correct: false,
                feedback: bi('11 kg là khối lượng rác hữu cơ (55%). Con nhìn đúng phần Rác tái chế nhé.', '11 kg is the organic waste (55%). Check the Recyclable slice instead.')
              },
              {
                text: bi('3 kg', '3 kg'),
                correct: false,
                feedback: bi('3 kg là khối lượng rác khác (15%). Con kiểm tra lại tỉ số của Rác tái chế.', '3 kg is the other waste (15%). Check the percentage for Recyclable waste.')
              }
            ],
            explain: bi('Rác tái chế chiếm 30% của 20 kg: 20 × 30 : 100 = 6 kg.', 'Recyclable waste is 30% of 20 kg: 20 × 30 ÷ 100 = 6 kg.')
          },
          {
            id: 'a-market',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Buổi chợ hết 200 nghìn đồng, gồm thịt cá 45%, rau củ 30%, còn lại là trái cây. Tiền trái cây là bao nhiêu?', 'A market trip cost 200 thousand dong: 45% meat and fish, 30% veg, the rest fruit. How much was fruit?'),
            figure: {
              svg: svgMarket,
              alt: bi('Biểu đồ 200 nghìn đồng đi chợ gồm Thịt cá 45%, Rau củ 30% và Trái cây chưa ghi số', 'Pie chart of 200 thousand dong: Meat and fish 45%, Veg 30%, and Fruit unknown')
            },
            options: [
              {
                text: bi('25 nghìn đồng', '25 thousand dong'),
                correct: false,
                feedback: bi('Con mới tìm ra số phần trăm, chưa phải số tiền. Tổng tiền đi chợ là bao nhiêu?', 'That number is the percentage, not the money. What was the whole trip’s cost?')
              },
              {
                text: bi('50 nghìn đồng', '50 thousand dong'),
                correct: true,
                feedback: bi('Chính xác! Trái cây chiếm 25% (một phần tư), nên bằng 200 : 4 = 50 nghìn đồng.', 'Correct! Fruit is 25% (one quarter), which is 200 ÷ 4 = 50 thousand dong.')
              },
              {
                text: bi('60 nghìn đồng', '60 thousand dong'),
                correct: false,
                feedback: bi('60 nghìn đồng là tiền rau củ (30%). Con tìm tỉ số phần trăm của trái cây trước nhé.', '60 thousand dong is the veg cost (30%). Find the fruit percentage first.')
              }
            ],
            explain: bi('Trái cây chiếm 100% − 45% − 30% = 25%. Một phần tư của 200 nghìn đồng là 50 nghìn đồng.', 'Fruit is 100% − 45% − 30% = 25%. One quarter of 200 thousand dong is 50 thousand dong.')
          }
        ],
        mission: bi(
          'Con thử đếm 10 món đồ trên bàn học theo từng loại rồi ước xem nhóm nào chiếm khoảng nửa tổng số.',
          'Count 10 items on your desk by type and estimate which group makes up about half.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-whole',
            front: bi('Cả hình tròn ứng với bao nhiêu phần trăm?', 'What percentage is the whole circle?'),
            back: bi('100% (toàn bộ các nhóm cộng lại).', '100% (all groups added together).')
          },
          {
            id: 'r-half-quarter',
            front: bi('Nửa hình tròn và một phần tư là bao nhiêu phần trăm?', 'What percentages are half and a quarter?'),
            back: bi('Nửa hình tròn là 50%; một phần tư là 25%.', 'Half is 50%; one quarter is 25%.')
          },
          {
            id: 'r-missing',
            front: bi('Làm sao tìm phần còn thiếu trên biểu đồ?', 'How do you find a missing slice?'),
            back: bi('Lấy 100% trừ đi tổng các phần đã biết.', 'Subtract the known slices from 100%.')
          },
          {
            id: 'r-total',
            front: bi('Hai biểu đồ cùng có 50% thì số lượng có luôn bằng nhau?', 'Do two 50% slices always have the same count?'),
            back: bi('Không, phải xem tổng của mỗi biểu đồ lớn hay nhỏ.', 'No, it depends on the total of each chart.')
          },
          {
            id: 'r-count',
            front: bi('Biết tổng và tỉ số phần trăm, tính số lượng thế nào?', 'How do you find a count from the total and %?'),
            back: bi('Lấy tổng nhân tỉ số phần trăm rồi chia cho 100.', 'Multiply the total by the percentage, then divide by 100.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
