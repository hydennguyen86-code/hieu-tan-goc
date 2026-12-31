/* CHỜ ĐỐI CHIẾU SGK
 * s5-bacteria — Vi khuẩn quanh ta: có hại và có ích (Khoa học lớp 5)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 5 (TT 32/2018/TT-BGDĐT).
 * Nguồn lời khuyên sức khoẻ đã kiểm chứng (kiểm ngày 2026-12-25):
 *   - Rửa tay xà phòng >= 20 giây: CDC "About Handwashing", https://www.cdc.gov/clean-hands/about/index.html
 *   - Giữ lạnh, đậy kín, nấu chín thức ăn: CDC "Food Safety Prevention", https://www.cdc.gov/food-safety/prevention/index.html
 *   - Không ăn/nếm thức ăn ôi thiu: CDC "Staph Food Poisoning", https://www.cdc.gov/staph-food-poisoning/about/index.html
 *   - Vi sinh vật có ích & vô hại: National Academies "Are All Microbes Dangerous?", https://www.nationalacademies.org/based-on-science/are-all-microbes-dangerous
 *   - Dùng thuốc khi người lớn và bác sĩ chỉ định: CDC "About Antibiotic Use", https://www.cdc.gov/antibiotic-use/about/index.html
 * Lời văn, hình SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) { return { vi: vi, en: en }; }
  function ytSearch(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function svgWrap(h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + h + '" width="400" height="' + h + '">' +
      '<rect x="0" y="0" width="400" height="' + h + '" rx="12" fill="#f8fafc"/>' +
      body + '</svg>';
  }

  function biSvg(x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 20;
    var esz = o.enSize || Math.max(15, sz - 4);
    var dy = o.dy || 22;
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + (o.weight || 700) + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  /** Open palm with five fingers. */
  function palm(x, y) {
    var s = '', i;
    for (i = -2; i <= 2; i++) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + i * 5) + '" y2="' + (y - 17 + Math.abs(i) * 3) + '" stroke="#b45309" stroke-width="6" stroke-linecap="round"/><line x1="' + x + '" y1="' + y + '" x2="' + (x + i * 5) + '" y2="' + (y - 17 + Math.abs(i) * 3) + '" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>';
    return s + '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>';
  }
  function sun(x, y) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += '<line x1="' + (x + 17 * Math.cos(a)).toFixed(1) + '" y1="' + (y + 17 * Math.sin(a)).toFixed(1) + '" x2="' + (x + 24 * Math.cos(a)).toFixed(1) + '" y2="' + (y + 24 * Math.sin(a)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>';
  }
  function drop(x, y, k) { return '<path d="M ' + x + ' ' + (y - 16 * k) + ' Q ' + (x + 13 * k) + ' ' + (y + 2 * k) + ' ' + x + ' ' + (y + 12 * k) + ' Q ' + (x - 13 * k) + ' ' + (y + 2 * k) + ' ' + x + ' ' + (y - 16 * k) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>'; }
  /** Bowl of rice. */
  function bowl(x, y) { return '<path d="M ' + (x - 24) + ' ' + y + ' Q ' + x + ' ' + (y - 26) + ' ' + (x + 24) + ' ' + y + ' Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><path d="M ' + (x - 28) + ' ' + y + ' L ' + (x + 28) + ' ' + y + ' Q ' + (x + 22) + ' ' + (y + 24) + ' ' + x + ' ' + (y + 24) + ' Q ' + (x - 22) + ' ' + (y + 24) + ' ' + (x - 28) + ' ' + y + ' Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>'; }

  // Hook SVG: Nam looking at clean-looking hands after playing football (no bacteria drawn to avoid leaking answer)
  var svgHook = svgWrap(218,
    // Nam: hair, face, two arms, both palms held up in front
    '<rect x="88" y="92" width="44" height="58" rx="12" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<path d="M 94 106 L 100 126 L 150 118" fill="none" stroke="#b45309" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 94 106 L 100 126 L 150 118" fill="none" stroke="#fde68a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M 126 104 L 162 96" stroke="#b45309" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M 126 104 L 162 96" stroke="#fde68a" stroke-width="10" stroke-linecap="round"/>' +
    palm(158, 116) + palm(172, 92) +
    '<circle cx="110" cy="64" r="26" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
    '<path d="M 83 64 Q 80 34 110 34 Q 140 34 137 64 Q 130 50 118 50 Q 98 54 83 64 Z" fill="#1e293b"/>' +
    '<circle cx="104" cy="68" r="2.8" fill="#0f172a"/><circle cx="123" cy="68" r="2.8" fill="#0f172a"/>' +
    '<path d="M 107 78 Q 114 83 121 78" fill="none" stroke="#92400e" stroke-width="2"/>' +
    // Football on ground
    '<circle cx="56" cy="142" r="18" fill="#ffffff" stroke="#334155" stroke-width="2"/>' +
    '<polygon points="56,133 63,139 60,148 52,148 49,139" fill="#334155"/>' +
    // Magnifier bubble with ?
    '<circle cx="292" cy="90" r="46" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>' +
    '<line x1="326" y1="124" x2="352" y2="150" stroke="#0284c7" stroke-width="7" stroke-linecap="round"/>' +
    '<text x="292" y="102" text-anchor="middle" font-size="36" font-weight="700" fill="#0284c7">?</text>' +
    biSvg(200, 180, 'Tay vừa phủi bụi sau khi đá bóng', 'Hands brushed off after football', { size: 20, enSize: 15, dy: 22 })
  );

  // Chain 1: Tiny living things everywhere (seen with microscope)
  var svgChain1 = svgWrap(212,
    '<circle cx="116" cy="86" r="56" fill="#ecfdf5" stroke="#10b981" stroke-width="3"/>' +
    '<g class="obj-bact"><ellipse cx="96" cy="72" rx="12" ry="5" fill="#15803d"/></g>' +
    '<g class="obj-bact"><circle cx="132" cy="76" r="6" fill="#059669"/></g>' +
    '<g class="obj-bact"><ellipse cx="118" cy="106" rx="13" ry="5" fill="#16a34a" transform="rotate(-20 118 106)"/></g>' +
    '<g class="obj-bact"><circle cx="94" cy="102" r="5" fill="#047857"/></g>' +
    biSvg(286, 74, 'Rất nhỏ bé', 'Very tiny', { size: 22, enSize: 16, fill: '#065f46' }) +
    biSvg(286, 132, 'Có ở khắp nơi', 'Found everywhere', { size: 20, enSize: 16, fill: '#334155' }) +
    biSvg(200, 178, 'Phải dùng kính hiển vi mới thấy rõ', 'A microscope is needed to see them', { size: 18, enSize: 14, dy: 20 })
  );

  // Chain 2: warm + moist + food -> multiply fast
  var svgChain2 = svgWrap(214,
    '<rect x="14" y="16" width="118" height="124" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' + sun(73, 54) +
    biSvg(73, 108, 'Ấm', 'Warm', { size: 20, enSize: 16, fill: '#c2410c' }) +
    '<rect x="141" y="16" width="118" height="124" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' + drop(182, 52, 1.2) + drop(214, 60, 1) +
    biSvg(200, 108, 'Ẩm', 'Moist', { size: 20, enSize: 16, fill: '#0369a1' }) +
    '<rect x="268" y="16" width="118" height="124" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' + bowl(327, 50) +
    biSvg(327, 108, 'Thức ăn', 'Food', { size: 20, enSize: 16, fill: '#a16207' }) +
    biSvg(200, 172, 'Đủ cả ba: sinh sôi rất nhanh', 'All three: they multiply fast', { size: 20, enSize: 16, dy: 24, fill: '#b91c1c' })
  );

  // Chain 3: helpful (yoghurt) and harmful (sour rice)
  var svgChain3 = svgWrap(214,
    '<rect x="14" y="16" width="180" height="184" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>' +
    biSvg(104, 46, 'Có ích', 'Helpful', { size: 22, enSize: 16, fill: '#15803d' }) +
    '<path d="M 78 92 L 130 92 L 122 142 L 86 142 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/><rect x="74" y="84" width="60" height="10" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    biSvg(104, 168, 'Làm sữa chua', 'Make yoghurt', { size: 20, enSize: 16 }) +
    '<rect x="206" y="16" width="180" height="184" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    biSvg(296, 46, 'Có hại', 'Harmful', { size: 22, enSize: 16, fill: '#b91c1c' }) +
    bowl(296, 116) + '<path d="M 274 92 q 6 -7 0 -14 M 296 88 q 6 -7 0 -14 M 318 92 q 6 -7 0 -14" fill="none" stroke="#65a30d" stroke-width="3" stroke-linecap="round"/>' +
    biSvg(296, 168, 'Làm thiu cơm', 'Spoil rice', { size: 20, enSize: 16 })
  );

  // Chain 4: wash with soap, chill, cook
  var svgChain4 = svgWrap(166,
    '<rect x="14" y="16" width="118" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="44" y="52" width="58" height="26" rx="10" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/><circle cx="54" cy="42" r="7" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/><circle cx="74" cy="34" r="9" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/><circle cx="94" cy="43" r="6" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/>' +
    biSvg(73, 112, 'Xà phòng', 'Soap', { size: 20, enSize: 16, fill: '#1d4ed8' }) +
    '<rect x="141" y="16" width="118" height="134" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>' +
    '<rect x="178" y="26" width="44" height="60" rx="6" fill="#ffffff" stroke="#0e7490" stroke-width="2.5"/><line x1="178" y1="46" x2="222" y2="46" stroke="#0e7490" stroke-width="2.5"/><line x1="185" y1="33" x2="185" y2="40" stroke="#0e7490" stroke-width="3"/><line x1="185" y1="53" x2="185" y2="68" stroke="#0e7490" stroke-width="3"/>' +
    biSvg(200, 112, 'Giữ lạnh', 'Keep cold', { size: 20, enSize: 16, fill: '#0e7490' }) +
    '<rect x="268" y="16" width="118" height="134" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<rect x="302" y="42" width="50" height="28" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/><line x1="294" y1="50" x2="302" y2="50" stroke="#334155" stroke-width="4"/><line x1="352" y1="50" x2="360" y2="50" stroke="#334155" stroke-width="4"/><path d="M 298 40 L 356 40" stroke="#334155" stroke-width="4" stroke-linecap="round"/><path d="M 312 86 q -5 -7 1 -13 q 6 6 1 13 Z M 327 86 q -5 -7 1 -13 q 6 6 1 13 Z M 342 86 q -5 -7 1 -13 q 6 6 1 13 Z" fill="#f97316"/>' +
    biSvg(327, 112, 'Nấu chín', 'Cook well', { size: 20, enSize: 16, fill: '#c2410c' })
  );

  // Check 2 SVG: Fallen leaves turning into soil
  var svgLeaves = svgWrap(200,
    '<rect x="20" y="106" width="360" height="44" rx="8" fill="#a16207"/>' +
    '<ellipse cx="105" cy="96" rx="28" ry="12" fill="#d97706" transform="rotate(-10 105 96)"/>' +
    '<ellipse cx="195" cy="98" rx="30" ry="12" fill="#b45309" transform="rotate(8 195 98)"/>' +
    '<ellipse cx="288" cy="96" rx="28" ry="12" fill="#92400e" transform="rotate(-6 288 96)"/>' +
    biSvg(200, 52, 'Lá rụng lâu ngày dưới gốc cây', 'Old leaves under a tree', { size: 20, enSize: 15, dy: 22, fill: '#78350f' })
  );

  // Summary SVG: 4 compact boxes (2x2 grid)
  var svgSummary = svgWrap(252,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="106" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>' +
      biSvg(103, 56, 'Nhỏ, khắp nơi', 'Tiny, everywhere', { fill: '#065f46', size: 20, enSize: 15 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="106" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>' +
      biSvg(297, 56, 'Ấm, ẩm: nhanh', 'Warm + moist → fast', { fill: '#9a3412', size: 20, enSize: 15 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="132" width="182" height="106" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
      biSvg(103, 176, 'Có ích và có hại', 'Helpful & harmful', { fill: '#854d0e', size: 20, enSize: 15 }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="132" width="182" height="106" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      biSvg(297, 176, 'Sạch và lạnh', 'Soap, keep chilled', { fill: '#1e3a8a', size: 20, enSize: 15 }) +
    '</g>'
  );

  // Practice find-error SVG: Fridge with food box + Binh's speech (neutral colour)
  var svgFindError = svgWrap(214,
    '<rect x="30" y="22" width="108" height="162" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    '<line x1="30" y1="82" x2="138" y2="82" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="52" y="104" width="64" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>' +
    '<rect x="158" y="34" width="222" height="136" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    biSvg(269, 78, 'Bình: “Tủ lạnh diệt', 'Binh: “The fridge kills', { size: 19, enSize: 14, dy: 20 }) +
    biSvg(269, 130, 'hết mọi vi khuẩn!”', 'every bacterium!”', { size: 19, enSize: 14, dy: 20 })
  );

  // Practice what-if SVG: Drying banana slices on a tray (removing moisture)
  var svgDry = svgWrap(204,
    '<circle cx="344" cy="48" r="24" fill="#fde047" stroke="#eab308" stroke-width="2"/>' +
    '<rect x="36" y="88" width="268" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    '<g class="obj-slice"><ellipse cx="92" cy="117" rx="28" ry="16" fill="#fcd34d" stroke="#d97706" stroke-width="2"/></g>' +
    '<g class="obj-slice"><ellipse cx="170" cy="117" rx="28" ry="16" fill="#fcd34d" stroke="#d97706" stroke-width="2"/></g>' +
    '<g class="obj-slice"><ellipse cx="248" cy="117" rx="28" ry="16" fill="#fcd34d" stroke="#d97706" stroke-width="2"/></g>' +
    biSvg(200, 174, 'Phơi các lát chuối ngoài nắng', 'Banana slices drying in the sun', { size: 18, enSize: 14, dy: 20 })
  );

  KL.registerLesson({
    id: 's5-bacteria',
    version: 1,
    minutes: 25,
    summary: bi(
      'Vi khuẩn siêu nhỏ và có khắp nơi; chúng sinh sôi nhanh nơi ấm ẩm, gồm cả loài có ích lẫn có hại nên cần giữ vệ sinh và bảo quản thức ăn đúng cách.',
      'Bacteria are tiny and everywhere; they multiply fast in warm, moist places, with both helpful and harmful kinds, so hygiene and food storage matter.'
    ),
    terms: [
      { vi: 'vi khuẩn', en: 'bacteria', note: bi('sinh vật rất nhỏ, mắt thường không thấy, có ở khắp nơi', 'tiny living things invisible to the naked eye, found everywhere') },
      { vi: 'sinh sôi', en: 'multiply', note: bi('tăng số lượng nhanh khi gặp nơi ấm, ẩm và có thức ăn', 'increase in number fast in warm, moist places with food') },
      { vi: 'bảo quản lạnh', en: 'chill / refrigerate', note: bi('giữ thức ăn mát để làm vi khuẩn tăng chậm lại, không phải diệt hết', 'keep food cold to slow bacterial growth, not to kill all bacteria') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Vi khuẩn có ích và có hại Khoa học lớp 5', 'Helpful and harmful bacteria Grade 5 science'),
        url: ytSearch('vi khuan co ich va co hai khoa hoc lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Vi khuẩn quanh ta cho học sinh tiểu học (tiếng Anh)', 'Bacteria around us for kids (English)'),
        url: ytSearch('helpful and harmful bacteria for kids science')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Nam vừa đá bóng xong, phủi sạch bụi rồi nhìn hai bàn tay thấy không còn vết đất.',
          'Nam just finished football, brushed off the dust, and saw no dirt on either hand.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Bạn Nam nhìn bàn tay vừa phủi bụi sau khi đá bóng, bên cạnh là kính lúp có dấu hỏi', 'Nam looking at dusted-off hands after football beside a magnifying glass with a question mark')
        },
        prompt: bi(
          'Tay Nam trông không còn vết bẩn. Trên tay có còn vi khuẩn không?',
          'Nam’s hands look free of dirt. Could bacteria still be on them?'
        ),
        options: [
          { text: bi('Không, hết bụi là hết vi khuẩn', 'No, dust-free hands have no bacteria') },
          { text: bi('Vẫn có, mắt thường không nhìn thấy', 'Yes, they are too tiny to see') },
          { text: bi('Chỉ có khi tay bị trầy xước', 'Only when hands have a scratch') }
        ],
        answer: 1,
        reveal: bi(
          'Vẫn có! Vi khuẩn nhỏ đến mức mắt thường không thấy và sống ở khắp nơi, kể cả trên bàn tay trông sạch sẽ.',
          'Yes! Bacteria are too tiny for our eyes to see and live everywhere, even on hands that look clean.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy thử đặt 3 hộp cơm trên bàn nóng hoặc trong tủ lạnh, bấm Thêm 1 giờ để xem sự khác nhau, rồi xếp thứ tự và thử mục Đoán trước.',
          'Place 3 lunchboxes on a warm table or in a fridge, press Add 1 hour to compare, then order 3 boxes and try Predict.'
        ),
        widget: 's5-bacteria/box',
        tasks: [
          {
            id: 'compare-places',
            auto: true,
            text: bi('Đặt ít nhất 1 hộp ở bàn nóng và 1 hộp trong tủ lạnh, bấm Thêm 1 giờ ít nhất 2 lần.', 'Put at least one box warm and one in the fridge, and press Add 1 hour twice.')
          },
          {
            id: 'order-boxes',
            auto: true,
            text: bi('Sang mục Xếp thứ tự: xếp 3 hộp từ ít chấm vi khuẩn nhất tới nhiều nhất.', 'Open Order boxes: sort the 3 boxes from fewest bacteria dots to most.')
          },
          {
            id: 'predict-warmup',
            auto: true,
            text: bi('Sang mục Đoán trước: đoán chuyện gì xảy ra khi đem hộp lạnh ra bàn nóng rồi bấm Thử nghiệm.', 'Open Predict: guess what happens when a chilled box returns to a warm table, then run the test.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Bốn điều cần biết về vi khuẩn quanh ta', 'Four key facts about bacteria around us'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Các chấm vi khuẩn siêu nhỏ nhìn qua kính hiển vi', 'Tiny bacteria shapes seen through a microscope'),
                text: bi('Vi khuẩn siêu nhỏ, mắt thường không thấy, sống khắp nơi.', 'Bacteria are tiny living things invisible to the eye, found everywhere.')
              },
              {
                svg: svgChain2,
                alt: bi('Mặt trời, giọt nước và bát cơm: ấm, ẩm, có thức ăn thì vi khuẩn sinh sôi nhanh', 'A sun, water drops and a bowl of rice: warm, moist and with food, bacteria multiply fast'),
                text: bi('Chỗ ấm, ẩm và có thức ăn giúp chúng sinh sôi nhanh.', 'Warm, moist places with food let bacteria multiply fast.')
              },
              {
                svg: svgChain3,
                alt: bi('Hộp sữa chua ở cột có ích, bát cơm thiu ở cột có hại', 'A yoghurt pot under helpful, a bowl of spoiled rice under harmful'),
                text: bi('Có loài có ích (sữa chua, dưa, đất) và loài có hại.', 'Some help us (yoghurt, pickles, soil) and some harm us.')
              },
              {
                svg: svgChain4,
                alt: bi('Bánh xà phòng, tủ lạnh và nồi trên bếp', 'A bar of soap, a fridge and a pot on the stove'),
                text: bi('Rửa tay, đậy kín, giữ lạnh, nấu chín để phòng vi khuẩn có hại.', 'Soap, chilling, and thorough cooking prevent harmful bacteria.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-grow',
              type: 'mcq',
              prompt: bi('Đặt thức ăn ở ba nơi sau, chỗ nào vi khuẩn sinh sôi nhanh nhất?', 'Food is placed in three spots. Where do bacteria multiply fastest?'),
              options: [
                {
                  text: bi('Ngăn mát tủ lạnh đã đậy kín nắp', 'Inside a cool fridge with a tight lid'),
                  correct: false,
                  feedback: bi('Ngăn mát tủ lạnh rất lạnh nên vi khuẩn tăng chậm lại. Con tìm nơi vừa ấm vừa ẩm nhé.', 'A fridge is cold, so bacteria grow slowly. Look for a spot that is both warm and moist.')
                },
                {
                  text: bi('Túi gạo sống khô trong tủ bếp', 'Dry uncooked rice in a cupboard'),
                  correct: false,
                  feedback: bi('Gạo sống khô ráo, thiếu độ ẩm nên vi khuẩn khó sinh sôi nhanh. Con xem lựa chọn nào có đủ độ ẩm.', 'Dry rice lacks moisture, so bacteria cannot multiply fast. Check which choice has moisture.')
                },
                {
                  text: bi('Bát cơm ướt trên bàn trưa nắng', 'Damp cooked rice on a hot table'),
                  correct: true,
                  feedback: bi('Đúng rồi! Bát cơm ướt trên bàn nắng có đủ ấm, ẩm và thức ăn nên vi khuẩn tăng rất nhanh.', 'Correct! Damp rice on a hot table has warmth, moisture, and food, so bacteria multiply fast.')
                }
              ],
              explain: bi('Vi khuẩn sinh sôi nhanh nhất khi có đủ ba yếu tố: ấm áp, ẩm ướt và có thức ăn.', 'Bacteria multiply fastest when three things meet: warmth, moisture, and food.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Hiểu lầm: không mùi lạ là chắc chắn an toàn', 'Myth: no strange smell means food is safe'),
            text: bi(
              'Không nếm đồ nghi ôi thiu vì chưa chắc có mùi lạ. Đau bụng, nôn hãy báo người lớn; chỉ uống thuốc khi người lớn và bác sĩ cho.',
              'Never taste suspect food; harmful bacteria may not smell yet. Tell an adult if you feel sick; take medicine only from an adult and doctor.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c-helpful',
              type: 'mcq',
              prompt: bi('Lá rụng dưới gốc cây lâu ngày mục nát thành phân bón cho đất nhờ đâu?', 'What breaks fallen leaves down into fertiliser for the soil?'),
              figure: {
                svg: svgLeaves,
                alt: bi('Lá cây rụng trên mặt đất đang mục dần thành đất mùn', 'Fallen leaves on the ground slowly breaking down into rich soil')
              },
              options: [
                {
                  text: bi('Nhờ vi khuẩn có ích trong đất', 'Helpful bacteria in the soil'),
                  correct: true,
                  feedback: bi('Chính xác! Vi khuẩn có ích trong đất giúp phân huỷ lá mục thành chất dinh dưỡng cho cây.', 'Correct! Helpful soil bacteria break dead leaves down into nutrients for plants.')
                },
                {
                  text: bi('Nhờ nắng chiếu làm lá tan ra', 'Sunlight melting the fallen leaves'),
                  correct: false,
                  feedback: bi('Nắng chỉ làm lá khô giòn, không biến lá thành phân bón. Có sinh vật siêu nhỏ trong đất làm việc này.', 'Sun only dries leaves; tiny living things in the soil turn them into fertiliser.')
                },
                {
                  text: bi('Nhờ nước mưa rửa trôi hết lá', 'Rainwater washing the leaves away'),
                  correct: false,
                  feedback: bi('Nước mưa chỉ làm ẩm lá chứ không tự biến lá thành đất mùn. Con nhớ lại các nhóm vi khuẩn có ích nhé.', 'Rain wets the leaves but cannot turn them into humus alone. Recall helpful bacteria.')
                }
              ],
              explain: bi('Nhiều vi khuẩn trong đất rất có ích: cùng với nấm, chúng làm lá rụng mục thành phân bón tự nhiên cho cây.', 'Many soil bacteria are helpful: together with fungi, they turn fallen leaves into natural fertiliser.')
            }
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Vi khuẩn siêu nhỏ, có khắp nơi', 'Bacteria are tiny and everywhere'), text: bi('Vi khuẩn siêu nhỏ, có khắp nơi.', 'Bacteria are tiny and everywhere.') },
          { svg: svgChain2, alt: bi('Chỗ ấm ẩm làm tăng nhanh', 'Warm and moist speeds growth'), text: bi('Ấm, ẩm, có thức ăn: tăng nhanh.', 'Warm, moist, with food: they multiply fast.') },
          { svg: svgChain3, alt: bi('Có loài có ích và loài có hại', 'Helpful and harmful kinds'), text: bi('Có cả loài có ích lẫn có hại.', 'Some help us and some harm us.') },
          { svg: svgChain4, alt: bi('Rửa tay xà phòng và giữ lạnh', 'Soap handwashing and chilling'), text: bi('Rửa tay, giữ lạnh, nấu chín thức ăn.', 'Use soap, chill food, cook well.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt về vi khuẩn quanh ta: siêu nhỏ, điều kiện sinh sôi, có ích và có hại, cách phòng tránh', 'Four summary cards on bacteria: tiny, growth conditions, helpful vs harmful, and prevention')
        },
        links: [
          {
            lesson: 's3-baby-teeth',
            note: bi('Ôn thêm cách chăm sóc và chải răng sạch mỗi ngày.', 'Review daily tooth care and brushing habits.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-role',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Trường hợp nào sau đây là vai trò có ích của vi khuẩn?', 'Which of these is a helpful role of bacteria?'),
            options: [
              {
                text: bi('Làm cơm nguội bị thiu có mùi chua', 'Turning leftover rice sour and spoiled'),
                correct: false,
                feedback: bi('Làm ôi thiu thức ăn là tác hại của vi khuẩn. Con tìm việc giúp tạo ra món ăn ngon nhé.', 'Spoiling food is harmful. Look for an example that helps make tasty food.')
              },
              {
                text: bi('Giúp muối dưa cải và ủ sữa chua', 'Helping make pickled greens and yoghurt'),
                correct: true,
                feedback: bi('Đúng rồi! Một số vi khuẩn có ích giúp làm sữa chua và muối dưa.', 'Correct! Helpful bacteria are used to make yoghurt and pickled vegetables.')
              },
              {
                text: bi('Gây sâu răng khi quên đánh răng tối', 'Causing tooth decay after skipping brushing'),
                correct: false,
                feedback: bi('Gây sâu răng là tác hại của vi khuẩn. Con chọn việc mang lại lợi ích cho con người nhé.', 'Tooth decay is harmful. Pick the example that benefits people.')
              }
            ],
            explain: bi('Vi khuẩn có ích giúp ủ sữa chua, muối dưa và phân huỷ lá rụng; còn làm thiu cơm và sâu răng là tác hại.', 'Helpful bacteria make yoghurt, pickles, and soil nutrients; food spoilage and tooth decay are harmful.')
          },
          {
            id: 'p-handwash',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Trước bữa ăn, cách nào giúp tay sạch vi khuẩn nhất?', 'Before a meal, which way removes bacteria from hands best?'),
            options: [
              {
                text: bi('Tráng nhanh qua nước lạnh vài giây', 'Rinse briefly in plain cold water'),
                correct: false,
                feedback: bi('Chỉ tráng nước không khó rửa trôi vi khuẩn bám cùng chất dầu trên tay. Con cần thêm gì khi rửa?', 'Plain water alone struggles to lift bacteria stuck to skin oils. What else is needed?')
              },
              {
                text: bi('Lau tay thật khô bằng khăn giấy', 'Wipe hands dry with a tissue'),
                correct: false,
                feedback: bi('Lau bằng khăn giấy không rửa trôi được vi khuẩn siêu nhỏ. Con chọn cách rửa đúng nhất nhé.', 'Wiping with tissue does not wash away tiny bacteria. Choose the proper wash.')
              },
              {
                text: bi('Rửa bằng xà phòng ít nhất 20 giây', 'Wash with soap for 20 seconds'),
                correct: true,
                feedback: bi('Chính xác! Rửa tay với xà phòng và nước sạch ít nhất 20 giây giúp loại bỏ vi khuẩn rất tốt.', 'Correct! Washing with soap and clean water for at least 20 seconds removes bacteria effectively.')
              }
            ],
            explain: bi('Xà phòng giúp cuốn trôi bụi bẩn và vi khuẩn khỏi tay hiệu quả hơn nhiều so với chỉ tráng nước.', 'Soap lifts dirt and bacteria off skin far better than rinsing with water alone.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Bình nói tủ lạnh diệt hết mọi vi khuẩn nên đồ ăn để bao lâu cũng được. Bình sai ở đâu?', 'Binh says a fridge kills all bacteria so food keeps forever. What is Binh’s mistake?'),
            figure: {
              svg: svgFindError,
              alt: bi('Hình tủ lạnh đựng hộp thức ăn và câu nói của Bình rằng tủ lạnh diệt hết mọi vi khuẩn', 'A fridge holding a food box beside Binh’s claim that it kills every bacterium')
            },
            options: [
              {
                text: bi('Tủ lạnh chỉ làm vi khuẩn tăng chậm', 'Fridges only slow bacteria growth down'),
                correct: true,
                feedback: bi('Chính xác! Nhiệt độ lạnh chỉ làm vi khuẩn sinh sôi chậm lại, không diệt hết chúng.', 'Correct! Cold temperatures only slow bacteria down; they do not kill them all.')
              },
              {
                text: bi('Tủ lạnh làm vi khuẩn tăng nhanh hơn', 'Fridges make bacteria grow much faster'),
                correct: false,
                feedback: bi('Ngược lại, chỗ ấm mới làm vi khuẩn tăng nhanh. Con nhớ lại thí nghiệm hộp cơm trong tủ lạnh nhé.', 'The opposite is true: warmth speeds growth. Recall the fridge box in the experiment.')
              },
              {
                text: bi('Tủ lạnh không làm mát được thức ăn', 'Fridges cannot keep any food cool'),
                correct: false,
                feedback: bi('Tủ lạnh giữ thức ăn rất mát, nhưng điều đó có diệt sạch vi khuẩn không? Con nghĩ lại nhé.', 'Fridges do keep food cool, yet does cooling kill every bacterium? Think again.')
              }
            ],
            explain: bi('Tủ lạnh không diệt hết vi khuẩn mà chỉ làm chúng sinh sôi chậm lại, nên thức ăn vẫn cần dùng sớm.', 'A fridge does not kill all bacteria—it only slows their growth, so leftovers still need to be eaten soon.')
          },
          {
            id: 'p-whatif',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Nếu phơi các lát chuối chín cho thật khô, vi khuẩn trên đó sẽ ra sao?', 'If ripe banana slices are dried right out, what happens to the bacteria on them?'),
            figure: {
              svg: svgDry,
              alt: bi('Ba lát chuối đặt trên khay phơi dưới nắng', 'Three banana slices on a tray in the sun')
            },
            options: [
              {
                text: bi('Sinh sôi nhanh hơn nhờ nắng ấm', 'Multiply faster in the warm sun'),
                correct: false,
                feedback: bi('Ấm mới là một điều kiện. Con xem khi phơi, lát chuối mất đi thứ gì.', 'Warmth is only one condition. What do the slices lose while they dry?')
              },
              {
                text: bi('Biến thành vi khuẩn có ích', 'Turn into helpful bacteria'),
                correct: false,
                feedback: bi('Phơi khô không đổi loài vi khuẩn. Con xem điều kiện sống của chúng thay đổi thế nào.', 'Drying does not change the kind of bacteria. How do their living conditions change?')
              },
              {
                text: bi('Khó sinh sôi hơn vì thiếu nước', 'Multiply less, as there is little water'),
                correct: true,
                feedback: bi('Đúng rồi! Thiếu nước nên vi khuẩn khó sinh sôi, vì thế trái cây khô để được lâu hơn.', 'Correct! With little water, bacteria can hardly multiply, so dried fruit keeps longer.')
              }
            ],
            explain: bi('Vi khuẩn cần độ ẩm để sinh sôi. Phơi khô lấy bớt nước nên thức ăn để được lâu hơn, nhưng không diệt hết vi khuẩn.', 'Bacteria need moisture to multiply. Drying takes water away, so food keeps longer, but it does not kill every bacterium.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con áp dụng kiến thức về vi khuẩn cho hai việc hằng ngày: mang cơm trưa và thái thức ăn.',
          'Now apply what you know about bacteria to two daily habits: packing lunch and cutting up food.'
        ),
        questions: [
          {
            id: 'a-lunchbox',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Hà mang cơm từ sáng, đến trưa mới ăn. Hà nên giữ hộp cơm thế nào?', 'Ha packs lunch in the morning and eats at noon. How should Ha keep the lunchbox?'),
            options: [
              {
                text: bi('Đậy kín, cất trong túi giữ lạnh', 'Closed, in a cool bag with ice'),
                correct: true,
                feedback: bi('Đúng rồi! Nắp kín ngăn bụi, còn chỗ lạnh làm vi khuẩn sinh sôi chậm lại.', 'Correct! The lid keeps dust out, and the cold makes bacteria multiply slowly.')
              },
              {
                text: bi('Mở hé nắp, để trong ngăn bàn', 'Lid ajar, inside the desk'),
                correct: false,
                feedback: bi('Ngăn bàn không lạnh, nắp lại hở. Con nghĩ xem sau mấy giờ, trong hộp có những gì vi khuẩn cần?', 'A desk is not cold, and the lid is open. After a few hours, what do bacteria have in there?')
              },
              {
                text: bi('Đậy kín, để cạnh cửa sổ nắng', 'Closed, by a sunny window'),
                correct: false,
                feedback: bi('Nắp kín thì tốt, nhưng chỗ nắng làm hộp cơm ấm lên. Con nhớ lại hộp cơm trên bàn nóng.', 'A closed lid is good, but the sun warms the box. Remember the box on the warm table.')
              }
            ],
            explain: bi('Thức ăn đã nấu không nên để ở chỗ ấm quá 2 giờ. Túi giữ lạnh có đá giúp hộp cơm an toàn tới trưa.', 'Cooked food should not stay in a warm place for more than 2 hours. A cool bag with ice keeps lunch safe until noon.')
          },
          {
            id: 'a-board',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Vì sao không thái rau ăn sống trên chiếc thớt vừa thái thịt gà sống?', 'Why not cut salad on the board that has just held raw chicken?'),
            options: [
              {
                text: bi('Rau sẽ dính mùi và màu của thịt', 'The salad picks up smell and colour'),
                correct: false,
                feedback: bi('Mùi và màu chỉ làm rau kém ngon. Con nghĩ tới thứ mắt không thấy trên mặt thớt.', 'Smell and colour only spoil the taste. Think of something on the board you cannot see.')
              },
              {
                text: bi('Vi khuẩn từ thịt sống bám sang rau', 'Bacteria move from raw meat to salad'),
                correct: true,
                feedback: bi('Đúng rồi! Thịt sẽ được nấu chín, còn rau ăn sống thì không, nên vi khuẩn theo rau vào bụng.', 'Correct! The meat will be cooked but the salad will not, so the bacteria get eaten.')
              },
              {
                text: bi('Thớt ướt làm rau mau héo hơn', 'A wet board makes salad wilt sooner'),
                correct: false,
                feedback: bi('Rau héo thì vẫn chưa làm con đau bụng. Con nghĩ xem thịt sống có thể để lại gì trên thớt.', 'Wilted salad will not give you a tummy ache. What might raw meat leave on the board?')
              }
            ],
            explain: bi('Thịt sống có thể mang vi khuẩn có hại. Người lớn nên dùng hai thớt riêng, hoặc rửa thớt thật sạch bằng nước rửa chén rồi mới thái rau.', 'Raw meat can carry harmful bacteria. Adults should use two boards, or wash the board well with dish soap before cutting salad.')
          }
        ],
        mission: bi(
          'Hôm nay con thử đếm đủ 20 giây khi rửa tay bằng xà phòng trước bữa ăn và nhắc cả nhà đậy kín thức ăn thừa cất tủ lạnh sớm.',
          'Today count to 20 seconds when washing hands with soap before meals, and remind your family to cover and chill leftovers promptly.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-what',
            front: bi('Vi khuẩn là gì và chúng sống ở đâu?', 'What are bacteria and where do they live?'),
            back: bi('Là sinh vật rất nhỏ, mắt thường không thấy, có ở khắp mọi nơi quanh ta.', 'Tiny living things invisible to the naked eye, found everywhere around us.')
          },
          {
            id: 'r-cond',
            front: bi('Vi khuẩn sinh sôi nhanh nhất trong điều kiện nào?', 'When do bacteria multiply fastest?'),
            back: bi('Khi có đủ ba yếu tố: ấm áp, ẩm ướt và có thức ăn.', 'When three things are present: warmth, moisture, and food.')
          },
          {
            id: 'r-roles',
            front: bi('Nêu ví dụ vi khuẩn có ích và vi khuẩn có hại.', 'Give examples of helpful and harmful bacteria.'),
            back: bi('Có ích: làm sữa chua, muối dưa, làm lá mục thành phân bón. Có hại: làm ôi thiu thức ăn, sâu răng, đau bụng.', 'Helpful: yoghurt, pickles, turning leaves into soil. Harmful: food spoilage, tooth decay, tummy ache.')
          },
          {
            id: 'r-fridge',
            front: bi('Tủ lạnh có diệt hết vi khuẩn trong thức ăn không?', 'Does a fridge kill all bacteria in food?'),
            back: bi('Không, tủ lạnh chỉ làm vi khuẩn sinh sôi chậm lại; đem ra chỗ ấm chúng tăng nhanh trở lại.', 'No, it only slows their growth; back in the warmth they multiply fast again.')
          },
          {
            id: 'r-safe',
            front: bi('Ba thói quen chính giúp phòng vi khuẩn có hại là gì?', 'What are three key habits against harmful bacteria?'),
            back: bi('Rửa tay bằng xà phòng ít nhất 20 giây, đậy kín giữ lạnh thức ăn, nấu chín kỹ và không nếm đồ nghi thiu.', 'Wash hands with soap for 20 seconds, cover and chill food, cook well, and never taste suspect food.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
