/* b6-plants — Thực vật
 * (KHTN 6, Chương VII Bài 34, Kết nối tri thức; trang 115–122).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure: Pine cone vs Moss vs Rose — do all plants have flowers? */
  function picHook() {
    var s = T(180, 22, 'Có phải mọi cây xanh đều ra hoa?', 'Do all green plants produce flowers?', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Rêu tường', 'Moss'),     d: q('Bào tử · rễ giả', 'Spores · rhizoids'), c: GREEN },
      { x: 128, t: q('Cây thông', 'Pine'),     d: q('Nón · hạt trần', 'Cones · naked seed'),  c: ORANGE },
      { x: 242, t: q('Hoa hồng', 'Rose'),      d: q('Hoa · quả kín', 'Flower · fruit'),       c: BLUE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: Non-vascular vs Vascular (Moss & Fern) */
  function picSporePlants() {
    var s = T(180, 22, 'Hai ngành sinh sản bằng bào tử', 'Two spore-reproducing plant groups', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Ngành Rêu', 'Mosses', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Không mạch · rễ giả', 'No vessels · rhizoids', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.2"/>';
    s += T(269, 90, 'Ngành Dương xỉ', 'Ferns', { size: 15, fill: '#0f766e' });
    s += T(269, 134, 'Có mạch · rễ thật', 'Vascular · true roots', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 2: Seed plants (Gymnosperm vs Angiosperm) */
  function picSeedPlants() {
    var s = T(180, 22, 'Hai ngành thực vật có hạt', 'Two seed-bearing plant groups', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Hạt trần', 'Gymnosperms', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Chưa hoa · hạt lộ', 'No flowers · naked', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Hạt kín', 'Angiosperms', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Có hoa · quả chứa hạt', 'Flowers & fruits', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: Roles in nature & human life */
  function picRoles() {
    var s = T(180, 22, 'Vai trò của thực vật trong tự nhiên', 'Roles of plants in nature', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Quang hợp', 'Air'),      d: q('Hút CO2 · nhả O2', 'CO2 in · O2 out'), c: GREEN },
      { x: 128, t: q('Giữ đất', 'Soil'),       d: q('Chống xói mòn', 'Stop erosion'),       c: ORANGE },
      { x: 242, t: q('Thức ăn', 'Food'),       d: q('Nuôi sinh giới', 'Feeds life'),         c: BLUE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Connect figure: Classification key (b6-classification) for 4 plant groups */
  function picConnectKey() {
    var s = T(180, 22, 'Phân loại 4 ngành thực vật (Bài 22)', 'Classifying 4 plant phyla', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(91, 90, 'Không mạch', 'Non-vascular', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Ngành Rêu', 'Mosses', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(269, 90, 'Có mạch dẫn', 'Vascular', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Dương xỉ · Hạt', 'Ferns & Seed', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Forest vs Bare hill runoff (SGK Fig 34.9: 0,6 vs 21 m3/s) */
  function picRunoff() {
    var s = T(180, 22, 'Lượng chảy nước mưa (Hình 34.9 SGK)', 'Rainwater runoff (Textbook Fig. 34.9)', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Nơi có rừng', 'Forest slope', { size: 15, fill: '#15803d' });
    s += T(91, 134, '0,6 m³/giây', '0.6 m³/s', { size: 16, fill: GREEN, weight: 800 });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Đồi trọc', 'Bare hill', { size: 15, fill: RED });
    s += T(269, 134, '21 m³/giây', '21 m³/s', { size: 16, fill: RED, weight: 800 });
    return svgWrap(360, 190, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('4 ngành', '4 phyla'),    n: q('Rêu · Dương xỉ · Hạt trần · Hạt kín', 'Moss · Fern · Gymno · Angio'), c: BLUE },
      { t: q('Vai trò', 'Roles'),      n: q('cân bằng khí · giữ đất · thức ăn, gỗ', 'O2/CO2 · soil · food, wood'),   c: GREEN },
      { t: q('Lưu ý', 'Caution'),      n: q('tránh cây độc (trúc đào, cà độc dược)', 'avoid toxic plants'),           c: RED }
    ];
    var s = T(180, 24, 'Sơ đồ Thế giới Thực vật', 'Plant Kingdom overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-plants',
    version: 1,
    minutes: 30,
    summary: q(
      'Rêu trên chân tường ẩm, cây thông có nón và cây hoa hồng khác nhau ở đâu — có phải mọi cây xanh đều ra hoa?',
      'Wall moss, pine trees, and roses are all plants—do they all grow flowers and true roots?'
    ),

    terms: [
      { vi: 'thực vật không có mạch (Rêu)', en: 'non-vascular plants (Mosses)', note: q('cơ thể nhỏ (1–2 cm), có rễ giả, chưa có mạch dẫn, sinh sản bằng bào tử, sống nơi ẩm ít nắng', 'small plants with rhizoids, no vascular tissue, reproducing by spores in damp shade') },
      { vi: 'ngành Dương xỉ', en: 'ferns (Pteridophyta)', note: q('thực vật có mạch dẫn, có rễ, thân, lá thật, chưa có hạt, sinh sản bằng bào tử', 'vascular plants with true roots, stems, leaves, reproducing by spores without seeds') },
      { vi: 'thực vật hạt trần', en: 'gymnosperms', note: q('cây gỗ có mạch dẫn, chưa có hoa và quả, hạt nằm lộ trên lá noãn hở (thông, vạn tuế)', 'vascular woody plants with naked seeds on open scales, no flowers or fruits (pine, cycad)') },
      { vi: 'thực vật hạt kín', en: 'angiosperms', note: q('nhóm phong phú nhất, có mạch dẫn, hoa và quả chứa hạt bên trong (lúa, đậu, bưởi)', 'most diverse plant group with vascular tissue, flowers, and fruits enclosing seeds') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực vật', en: 'Plants' }, url: 'https://www.youtube.com/watch?v=8p0DchYJLqI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các nhóm thực vật', en: 'Plant groups' }, url: 'https://www.youtube.com/watch?v=UrjoCBLquvc' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vai trò của thực vật', en: 'Roles of plants' }, url: 'https://www.youtube.com/watch?v=2m0tBtvB3eU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Plant classification mosses ferns gymnosperms angiosperms (tiếng Anh)', 'Plant groups (English)'), url: search('classification of plants mosses ferns gymnosperms angiosperms kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Role of plants in oxygen and preventing erosion (tiếng Anh)', 'Roles of plants (English)'), url: search('importance of plants oxygen soil erosion for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Khi đi dạo trong công viên, bạn An thấy rêu xanh bám trên chân tường ẩm, cây thông có quả nón và khóm hoa hồng rực rỡ. An bảo: "Cây nào cũng có rễ thật và đều phải ra hoa!"',
          'In the park, An spots green moss on a damp wall, a pine tree with cones, and blooming roses. An says: "Every plant has true roots and flowers!"'),
        figure: { svg: picHook(), alt: q('Rêu sinh sản bằng bào tử và có rễ giả; thông có nón hạt trần; hoa hồng có hoa và quả kín.', 'Moss has spores and rhizoids; pine has cones; rose has flowers and fruits.') },
        text: q('Nhận xét của bạn An có đúng với cả rêu, thông và hoa hồng không?', 'Is An’s claim true for moss, pine, and rose alike?'),
        prompt: q('Phát biểu nào đúng về các nhóm thực vật?', 'Which statement is true about plant groups?'),
        options: [
          { text: q('Mọi loài thực vật đều có rễ thật và đều tạo hoa, quả', 'All plants have true roots and produce flowers and fruits') },
          { text: q('Chỉ thực vật hạt kín mới có hoa và quả; rêu mới chỉ có rễ giả', 'Only angiosperms have flowers and fruits; mosses only have false roots') },
          { text: q('Cây thông không phải thực vật vì không có cánh hoa màu sắc', 'Pine trees are not plants because they have no colourful petals') }
        ],
        answer: 1,
        reveal: q('Không phải cây nào cũng có hoa hay rễ thật! Rêu chưa có mạch dẫn và chỉ có rễ giả; thông có hạt nhưng chưa có hoa quả (hạt trần); chỉ nhóm Hạt kín mới có hoa và quả chứa hạt.',
          'Not all plants have flowers or true roots! Mosses lack vascular tissue and have rhizoids; pines have naked seeds without flowers; only angiosperms have flowers and fruits.')
      },

      explore: {
        intro: q('Bật/tắt 3 câu hỏi Có/Không trong khoá nhận biết để tìm ra 4 ngành thực vật theo đặc điểm mạch dẫn, hạt và hoa quả.',
          'Toggle the 3 Yes/No traits in the identification key to reach all 4 plant groups by vascular tissue, seeds, and flowers.'),
        widget: 'b6-plants/dichotomous-key',
        tasks: [
          { id: 'try-two', auto: true, text: q('Tìm ra ít nhất 2 ngành thực vật khác nhau bằng khoá nhận biết.', 'Identify at least 2 different plant groups using the key.') },
          { id: 'try-all', auto: true, text: q('Mở khoá đủ cả 4 ngành: Rêu, Dương xỉ, Hạt trần và Hạt kín.', 'Unlock all 4 groups: Mosses, Ferns, Gymnosperms, and Angiosperms.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn ngành thực vật và vai trò của cây xanh', 'Four plant groups and the roles of green plants'),
            items: [
              {
                svg: picSporePlants(),
                alt: q('Rêu không mạch dẫn, rễ giả; Dương xỉ có mạch dẫn, rễ thật; cả hai sinh sản bằng bào tử.', 'Mosses lack vessels and true roots; ferns are vascular; both use spores.'),
                text: q('Rêu chưa có mạch dẫn, rễ giả; Dương xỉ có mạch dẫn, rễ thật; cả hai đều sinh sản bằng bào tử.', 'Mosses lack vessels and true roots; ferns have vessels and true roots; both reproduce by spores.')
              },
              {
                svg: picSeedPlants(),
                alt: q('Hạt trần chưa có hoa quả, hạt lộ trên lá noãn hở; Hạt kín có hoa và quả chứa hạt.', 'Gymnosperms have naked seeds without flowers; angiosperms have flowers and fruits.'),
                text: q('Hạt trần có mạch dẫn, hạt lộ chưa có hoa quả; Hạt kín có hoa, quả chứa hạt và đông loài nhất.', 'Gymnosperms have naked seeds without flowers; angiosperms have flowers, fruits, and the most species.')
              },
              {
                svg: picRoles(),
                alt: q('Thực vật quang hợp cân bằng CO2 và O2, giữ đất chống xói mòn, tạo thức ăn và nguyên liệu.', 'Plants balance CO2/O2, protect soil, and provide food and materials.'),
                text: q('Thực vật quang hợp cân bằng O2/CO2, giữ đất chống xói mòn, cung cấp thức ăn, gỗ và thuốc.', 'Plants balance O2/CO2, prevent soil erosion, and supply food, timber, and medicine.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn với cây độc: không tự hái ăn hay bẻ nhựa cây lạ vì một số loài chứa độc (trúc đào), gây dị ứng da (cà độc dược) hoặc gây nghiện (thuốc phiện).',
              'Toxic-plant safety: never eat unknown wild plants or touch their sap—species like oleander are poisonous, datura sap irritates skin, and opium poppy is addictive.')
          },
          {
            type: 'check',
            question: {
              id: 'b6pl-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Đặc điểm nào giúp phân biệt ngay ngành Dương xỉ với ngành Rêu?',
                'Which feature immediately distinguishes ferns from mosses?'),
              options: [
                { text: q('Dương xỉ có rễ thật và mạch dẫn, còn rêu chỉ có rễ giả và không có mạch dẫn', 'Ferns have true roots and vascular tissue, whereas mosses have rhizoids and no vessels'), correct: true, feedback: q('Chính xác! Cả hai đều sinh sản bằng bào tử, nhưng Dương xỉ đã có rễ thật và mạch dẫn.', 'Correct! Both reproduce by spores, yet ferns possess true roots and vascular tissue.') },
                { text: q('Dương xỉ tạo ra hoa rực rỡ và quả ngọt chứa nhiều hạt bên trong', 'Ferns produce bright flowers and sweet fruits containing seeds'), feedback: q('Hoa và quả là đặc trưng của ngành Hạt kín; Dương xỉ sinh sản bằng bào tử.', 'Flowers and fruits belong to angiosperms; ferns reproduce by spores.') },
                { text: q('Rêu là cây thân gỗ khổng lồ cao hàng chục mét ở vùng núi cao', 'Mosses are giant woody trees dozens of metres tall'), feedback: q('Rêu có cơ thể nhỏ bé chỉ cao khoảng 1–2 cm, sống nơi ẩm ướt.', 'Mosses are tiny plants about 1–2 cm tall living in damp places.') }
              ],
              explain: q('Dương xỉ thuộc thực vật có mạch (rễ thật, có mạch dẫn); Rêu thuộc thực vật không có mạch (rễ giả).', 'Ferns are vascular plants with true roots; mosses are non-vascular with rhizoids.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6pl-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Theo bảng số liệu IUCN trong SGK (tr. 115), ở Việt Nam ngành thực vật nào có số lượng loài phong phú nhất?',
                'According to the IUCN table in the textbook (p. 115), which plant group has the most species in Vietnam?'),
              options: [
                { text: q('Ngành Hạt kín', 'Angiosperms (Flowering plants)'), correct: true, feedback: q('Chuẩn xác! Hạt kín có 10 300 loài ở Việt Nam — áp đảo so với Dương xỉ (691), Rêu (481) và Hạt trần (69).', 'Spot on! Angiosperms have 10 300 species in Vietnam, far ahead of ferns, mosses, and gymnosperms.') },
                { text: q('Ngành Hạt trần', 'Gymnosperms'), feedback: q('Hạt trần có ít loài nhất trong 4 ngành ở Việt Nam (69 loài).', 'Gymnosperms have the fewest species among the four groups in Vietnam (69).') },
                { text: q('Ngành Rêu', 'Mosses'), feedback: q('Rêu có 481 loài ở Việt Nam, ít hơn rất nhiều so với ngành Hạt kín (10 300 loài).', 'Mosses have 481 species, far fewer than angiosperms (10 300).') }
              ],
              explain: q('Ngành Hạt kín có cấu tạo hoàn thiện, thích nghi rộng nên có số loài nhiều nhất (10 300 loài ở Việt Nam).', 'Angiosperms are best adapted to diverse habitats and have the most species (10 300 in Vietnam).')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ 4 ngành thực vật, vai trò với tự nhiên và lưu ý tránh cây độc.', 'Overview map of the 4 plant groups, roles, and toxic plant caution.') },
        keyPoints: [
          { svg: picSporePlants(), alt: q('Rêu và Dương xỉ.', 'Mosses and ferns.'), text: q('Rêu không mạch, rễ giả; Dương xỉ có mạch, sinh sản bào tử.', 'Mosses lack vessels; ferns are vascular; both use spores.') },
          { svg: picSeedPlants(), alt: q('Hạt trần và Hạt kín.', 'Gymnosperms and angiosperms.'), text: q('Hạt trần chưa có hoa quả; Hạt kín có hoa, quả chứa hạt.', 'Gymnosperms lack flowers; angiosperms have flowers and fruits.') },
          { svg: picRoles(), alt: q('Vai trò thực vật.', 'Roles of plants.'), text: q('Cây cân bằng O2/CO2, giữ đất, tạo thức ăn; tránh cây độc.', 'Plants balance O2/CO2, guard soil, give food; avoid toxic ones.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Vận dụng khoá lưỡng phân (Bài 26) theo mạch dẫn, hạt và hoa để phân loại 4 ngành thực vật.', 'Use dichotomous keys (Lesson 26) on vessels, seeds, and flowers to classify plants.') },
          { lesson: 'b6-organisms', note: q('Liên hệ tổ chức cơ thể đa bào (Bài 23): thực vật có mạch đã có cơ quan rễ, thân, lá thật.', 'Connect to multicellular organisation: vascular plants possess true roots, stems, and leaves.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6pl-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectKey(), alt: q('Sơ đồ phân loại thực vật theo mạch dẫn thành nhóm không mạch và nhóm có mạch.', 'Classification split of plants into non-vascular and vascular groups.') },
            prompt: q('Liên hệ Bài phân loại sinh vật: dựa vào tiêu chí đầu tiên "có mạch dẫn hay không", tập hợp nào dưới đây thuộc cùng nhóm thực vật có mạch?',
              'Connecting to classification: using the first criterion "has vascular tissue", which set belongs entirely to vascular plants?'),
            options: [
              { text: q('Dương xỉ, cây thông, cây lúa', 'Fern, pine tree, rice plant'), correct: true, feedback: q('Đúng rồi! Dương xỉ, Hạt trần (thông) và Hạt kín (lúa) đều là thực vật có mạch.', 'Right! Ferns, gymnosperms (pine), and angiosperms (rice) are all vascular.') },
              { text: q('Rêu tường, cây thông, cây bưởi', 'Wall moss, pine tree, pomelo tree'), feedback: q('Rêu tường là thực vật không có mạch, không xếp chung nhóm với thông và bưởi.', 'Wall moss is non-vascular and cannot be grouped with pine and pomelo.') },
              { text: q('Rêu tường, dương xỉ, cây đậu tương', 'Wall moss, fern, soybean plant'), feedback: q('Rêu tường chưa có mạch dẫn nên thuộc nhóm thực vật không có mạch.', 'Wall moss lacks vascular tissue.') },
              { text: q('Chỉ duy nhất cây rêu tường mọc trên gạch ẩm', 'Only wall moss growing on damp bricks'), feedback: q('Rêu tường là đại diện của nhóm thực vật KHÔNG có mạch.', 'Wall moss represents non-vascular plants.') }
            ],
            explain: q('Thực vật có mạch gồm Dương xỉ, Hạt trần (thông) và Hạt kín (lúa).', 'Vascular plants include ferns, gymnosperms (pine), and angiosperms (rice).')
          },
          {
            id: 'b6pl-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao cây thông và cây vạn tuế được xếp vào ngành Hạt trần mà không xếp vào ngành Hạt kín?',
              'Why are pine and cycad classified as gymnosperms rather than angiosperms?'),
            options: [
              { text: q('Vì chưa có hoa và quả, hạt nằm lộ trên các lá noãn hở', 'Because they lack flowers and fruits; their seeds lie exposed on open scales'), correct: true, feedback: q('Tuyệt vời! Chính đặc điểm hạt nằm lộ trên lá noãn hở (chưa có quả bao bọc) tạo nên tên gọi "Hạt trần".', 'Great! Exposed seeds on open scales without enclosing fruits give gymnosperms their name.') },
              { text: q('Vì cây thông và vạn tuế sinh sản bằng bào tử giống hệt cây rêu', 'Because pines and cycads reproduce by spores just like mosses'), feedback: q('Thông và vạn tuế sinh sản bằng hạt, không phải bào tử.', 'Pines and cycads reproduce by seeds, not spores.') },
              { text: q('Vì thân cây thông hoàn toàn không có mạch dẫn để hút nước', 'Because pine stems have no vascular tissue at all'), feedback: q('Thực vật hạt trần là cây gỗ lớn có hệ mạch dẫn rất phát triển.', 'Gymnosperms are large woody plants with well-developed vascular tissue.') },
              { text: q('Vì cây thông chỉ có thể sống chìm hoàn toàn dưới đáy ao hồ', 'Because pine trees can only live submerged underwater'), feedback: q('Cây thông sống trên cạn, đặc trưng bởi nón mang hạt trần.', 'Pines live on land and bear cones with naked seeds.') }
            ],
            explain: q('Thực vật hạt trần có mạch dẫn, chưa có hoa quả và có hạt nằm lộ trên lá noãn hở.', 'Gymnosperms are vascular, lack flowers/fruits, and have naked seeds.')
          },
          {
            id: 'b6pl-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Minh ghi vào sổ: "Rêu mọc tốt ở sân nắng gắt vì rêu có rễ thật đâm sâu hút nước và có hoa nhỏ li ti." Minh sai ở điểm nào?',
              'Minh writes: "Moss thrives in hot sunny yards because it has deep true roots and tiny flowers." What is Minh’s mistake?'),
            options: [
              { text: q('Rêu chỉ có rễ giả, không có mạch dẫn, không có hoa nên chỉ sống được ở nơi ẩm ướt, ít nắng', 'Moss has only rhizoids, no vessels, and no flowers, so it lives in damp shady places'), correct: true, feedback: q('Rất tốt! Không có rễ thật và mạch dẫn nên rêu phải hút nước qua bề mặt ở nơi ẩm ướt, ít nắng và sinh sản bằng bào tử.', 'Well done! Without true roots or vessels, moss needs damp shade and reproduces by spores.') },
              { text: q('Rêu thực ra là một loài nấm độc không thể tự quang hợp tạo chất hữu cơ', 'Moss is actually a toxic fungus that cannot photosynthesize'), feedback: q('Rêu là thực vật xanh có khả năng quang hợp, không phải nấm.', 'Moss is a green photosynthetic plant, not a fungus.') },
              { text: q('Minh chỉ nhầm một chút: rêu có quả lớn nhưng chưa có thân lá', 'Minh only slipped slightly: moss has large fruits but no stems or leaves'), feedback: q('Rêu có thân, lá nhỏ và rễ giả, không có hoa và quả.', 'Moss has tiny stems, leaves, and rhizoids, with no flowers or fruits.') },
              { text: q('Rêu có hệ mạch dẫn to hơn cả cây thông nên chịu nắng sa mạc rất giỏi', 'Moss has larger vessels than pine trees and handles desert sun easily'), feedback: q('Rêu thuộc nhóm thực vật không có mạch dẫn nên rất dễ khô héo ở nơi nắng gắt.', 'Moss lacks vascular tissue and dries out quickly in hot sun.') }
            ],
            explain: q('Rêu có rễ giả, không mạch dẫn, không hoa, sinh sản bằng bào tử nên sống nơi ẩm ướt, ít ánh sáng.', 'Moss has rhizoids, no vessels or flowers, uses spores, and needs damp shady habitats.')
          },
          {
            id: 'b6pl-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một vùng đồi núi bị chặt phá hết rừng cây xanh thành đồi trọc, điều gì dễ xảy ra nhất khi có mưa lớn kéo dài?',
              'If a forested hillside is completely cleared into a bare hill, what is most likely to happen during heavy rain?'),
            options: [
              { text: q('Nước mưa chảy xiết mạnh hơn, dễ gây xói mòn đất, sạt lở và lũ quét', 'Rainwater rushes down much faster, causing soil erosion, landslides, and flash floods'), correct: true, feedback: q('Hoàn toàn đúng! Không còn tán lá cản mưa và rễ cây giữ đất, lượng nước chảy tăng vọt gây xói mòn, sạt lở.', 'Exactly! Without canopies and roots holding soil, runoff surges and causes erosion and landslides.') },
              { text: q('Đất trên đồi trọc giữ được nhiều nước và màu mỡ hơn hẳn nơi có rừng', 'Bare hill soil holds more water and becomes more fertile than forest soil'), feedback: q('Ngược lại, đất đồi trọc mất lớp mùn nhanh chóng và dễ khô hạn hơn.', 'On the contrary, bare hills lose topsoil quickly and suffer drought.') },
              { text: q('Lượng khí oxygen trong không khí ở vùng đó tự tăng lên gấp đôi', 'Air oxygen levels in that region automatically double'), feedback: q('Mất cây xanh làm giảm quang hợp, không thể tăng lượng oxygen.', 'Losing trees reduces photosynthesis rather than increasing oxygen.') },
              { text: q('Không có thay đổi nào vì rễ cây không liên quan đến nước mưa và đất', 'Nothing changes because plant roots do not affect rainwater or soil'), feedback: q('Rễ cây và tán rừng giúp giữ đất, làm chậm dòng chảy nước mưa rất rõ rệt.', 'Roots and forest canopies dramatically slow runoff and anchor soil.') }
            ],
            explain: q('Rừng cây giữ đất và làm chậm dòng chảy; phá rừng dễ gây xói mòn, sạt lở đất và lũ quét.', 'Forests anchor soil and slow runoff; clearing them triggers erosion, landslides, and floods.')
          },
          {
            id: 'b6pl-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picRunoff(), alt: q('Lượng chảy nước mưa nơi có rừng là 0,6 m³/giây, còn đồi trọc là 21 m³/giây.', 'Rainwater runoff is 0.6 m³/s on forest land vs 21 m³/s on bare hills.') },
            prompt: q('Theo Hình 34.9 SGK, khi mưa lớn, lượng chảy dòng nước mặt ở đồi trọc là 21 m³/giây còn ở nơi có rừng che phủ là 0,6 m³/giây. Lượng chảy ở đồi trọc gấp bao nhiêu lần nơi có rừng?',
              'Per Textbook Fig. 34.9, rainwater runoff is 21 m³/s on a bare hill versus 0.6 m³/s in a forest. How many times greater is the bare-hill runoff?'),
            options: [
              { text: q('35 lần', '35 times'), correct: true, feedback: q('Quá chuẩn! 21 : 0,6 = 35 lần — con số cho thấy rừng giữ nước tốt đến mức nào.', 'Spot on! 21 ÷ 0.6 = 35 times—showing how effectively forests slow runoff.') },
              { text: q('3,5 lần', '3.5 times'), feedback: q('Chú ý dấu phẩy thập phân: 21 : 0,6 = 210 : 6 = 35 lần.', 'Watch the decimal point: 21 ÷ 0.6 = 210 ÷ 6 = 35 times.') },
              { text: q('20,4 lần', '20.4 times'), feedback: q('20,4 là hiệu (21 − 0,6); để tìm gấp mấy lần cần chia 21 : 0,6 = 35.', '20.4 is the difference; divide 21 ÷ 0.6 = 35.') },
              { text: q('12,6 lần', '12.6 times'), feedback: q('Bạn nhân 21 × 0,6 thay vì chia; cần lấy 21 : 0,6 = 35 lần.', 'You multiplied instead of dividing; 21 ÷ 0.6 = 35 times.') }
            ],
            explain: q('Tỉ số lượng chảy: 21 : 0,6 = 35 lần.', 'Runoff ratio: 21 ÷ 0.6 = 35 times.')
          },
          {
            id: 'b6pl-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao thực vật xanh được gọi là "nhà máy sản xuất" của sinh giới và góp phần điều hoà khí hậu?',
              'Why are green plants called nature’s "food factories" and climate regulators?'),
            options: [
              { text: q('Nhờ quang hợp tạo chất hữu cơ, giải phóng O2, hấp thụ CO2 và thoát hơi nước làm mát không khí', 'Photosynthesis makes organic food, releases O2, absorbs CO2, and transpiration cools air'), correct: true, feedback: q('Chính xác! Quang hợp nuôi sống sinh giới, cân bằng O2/CO2 và sự thoát hơi nước giúp giảm nhiệt độ môi trường.', 'Correct! Photosynthesis feeds ecosystems, balances O2/CO2, and transpiration cools the air.') },
              { text: q('Vì cây xanh hút hết oxygen trong không khí và thải ra thật nhiều khí carbon dioxide', 'Because plants absorb all oxygen and release huge amounts of carbon dioxide'), feedback: q('Ngược lại, khi quang hợp cây xanh hấp thụ CO2 và giải phóng O2.', 'On the contrary, photosynthesis absorbs CO2 and releases O2.') },
              { text: q('Vì mọi loài cây đều ăn thịt động vật nhỏ để tổng hợp chất hữu cơ', 'Because all plants hunt small animals to produce organic matter'), feedback: q('Thực vật tự tổng hợp chất hữu cơ nhờ ánh sáng Mặt Trời qua quang hợp.', 'Plants make their own organic food using sunlight via photosynthesis.') },
              { text: q('Vì lá cây tỏa nhiệt rất mạnh giúp làm nóng bầu không khí xung quanh', 'Because leaves radiate strong heat to warm up the surrounding air'), feedback: q('Sự thoát hơi nước ở lá cây giúp hạ nhiệt độ và điều hoà không khí.', 'Leaf transpiration lowers temperature and moderates the air.') }
            ],
            explain: q('Thực vật quang hợp tạo chất hữu cơ, hấp thụ CO2, nhả O2 và thoát hơi nước giúp điều hoà không khí.', 'Plants photosynthesize food, absorb CO2, release O2, and transpire water to cool air.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về các nhóm thực vật và vai trò của cây xanh vào việc chăm sóc không gian sống và giữ an toàn.',
          'Apply plant groups and roles to caring for living spaces and staying safe around plants.'),
        figure: { svg: picRoles(), alt: q('Cây xanh lọc không khí, chống trơn rêu và tránh cây độc trong sân trường.', 'Green plants clean air; keep walkways dry against moss; avoid toxic plants.') },
        mission: q('Quan sát 3 loài cây quanh nhà hoặc sân trường, gọi tên nhóm thực vật (Rêu, Dương xỉ, Hạt trần hay Hạt kín) và nêu lợi ích của từng cây.',
          'Observe 3 plants near home or school, identify their group (moss, fern, gymnosperm, or angiosperm), and state each plant’s role.'),
        questions: [
          {
            id: 'b6pl-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSporePlants(), alt: q('Rêu thích nơi ẩm ướt, ít ánh sáng nên dễ mọc ở chân tường ẩm gây trơn trượt.', 'Moss thrives in damp shade on walkways, making them slippery.') },
            prompt: q('Bậc thềm và chân tường sân nhà em mùa mưa hay mọc rêu xanh gây trơn trượt (câu hỏi 2* tr. 117 SGK). Biện pháp nào phù hợp với đặc điểm sống của rêu để hạn chế rêu mọc lại?',
              'Rainy-season moss grows on house steps and makes them slippery. Which measure uses moss’s habitat needs to stop it from returning?'),
            options: [
              { text: q('Cọ sạch rêu, giữ sân bậc thềm khô ráo, thoát nước tốt và đón ánh nắng', 'Scrub off moss, keep steps dry and well-drained, and let sunlight reach them'), correct: true, feedback: q('Rất tinh ý! Rêu cần nơi ẩm ướt, ít nắng để sống nên giữ khô ráo và thoáng nắng sẽ ngăn rêu phát triển.', 'Smart! Moss needs damp shade, so keeping surfaces dry and sunny prevents regrowth.') },
              { text: q('Tưới thêm nhiều nước hằng ngày và che bạt kín không cho nắng chiếu vào sân', 'Water the steps daily and cover them with a tarp to block sunlight'), feedback: q('Ẩm ướt và thiếu nắng lại càng tạo môi trường lí tưởng cho rêu mọc dày hơn.', 'Damp shade makes moss grow even faster.') },
              { text: q('Nhổ bỏ hoa của cây rêu để rêu không kết được quả và hạt', 'Pick off the moss’s flowers so it cannot form fruits and seeds'), feedback: q('Rêu không có hoa hay hạt mà sinh sản bằng bào tử.', 'Moss has no flowers or seeds; it reproduces by spores.') },
              { text: q('Bón thêm phân để rêu mọc cao thành hàng rào che nắng', 'Fertilize the moss so it grows tall into a shady hedge'), feedback: q('Rêu chỉ cao 1–2 cm và bám trơn trên nền ẩm, cần làm khô thoáng để tránh trượt ngã.', 'Moss only grows 1–2 cm tall and stays slippery; drying the surface prevents falls.') }
            ],
            explain: q('Rêu cần ẩm ướt và ít ánh sáng; giữ sân khô ráo, thoát nước tốt và có nắng sẽ hạn chế rêu mọc.', 'Moss requires damp shade; keeping steps dry, drained, and sunny prevents regrowth.')
          },
          {
            id: 'b6pl-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi đi dã ngoại gặp cây trúc đào hoa rất đẹp hoặc cây cà độc dược ven đường (Hình 34.13 SGK), học sinh cần ứng xử thế nào để an toàn?',
              'On a field trip you see pretty oleander flowers or datura plants along the path. How should students behave safely?'),
            options: [
              { text: q('Chỉ quan sát, chụp ảnh từ xa; tuyệt đối không hái ăn hay để nhựa dính vào da', 'Observe or photograph from a distance; never eat parts or touch the sap'), correct: true, feedback: q('Chuẩn luôn! Trúc đào chứa chất độc nguy hiểm nếu ăn phải, nhựa cà độc dược có thể gây dị ứng da.', 'Right on! Oleander is poisonous if eaten, and datura sap can irritate skin.') },
              { text: q('Bẻ cành bôi nhựa lên tay để kiểm tra xem nhựa cây có mùi thơm không', 'Snap stems and rub sap on hands to check if it smells nice'), feedback: q('Tuyệt đối không bôi nhựa cây lạ lên da vì dễ gây dị ứng hoặc ngộ độc.', 'Never rub unknown plant sap on skin due to irritation or poisoning risks.') },
              { text: q('Hái hoa và lá non đem nấu trà uống vì mọi loài thực vật đều ăn được', 'Pick flowers and young leaves to brew tea since all plants are edible'), feedback: q('Không phải mọi thực vật đều ăn được; một số cây chứa chất độc gây nguy hiểm tính mạng.', 'Not all plants are edible; some contain dangerous toxins.') },
              { text: q('Nếm thử một ít hạt cây lạ để đoán xem nó thuộc ngành Hạt trần hay Hạt kín', 'Taste a few unknown seeds to guess whether it is a gymnosperm or angiosperm'), feedback: q('Phân loại bằng mắt quan sát hoa, quả, nón — không bao giờ nếm thử cây lạ.', 'Classify visually by flowers, fruits, or cones—never taste unknown plants.') }
            ],
            explain: q('Một số cây như trúc đào, cà độc dược có độc; chỉ quan sát an toàn, không hái ăn hay bẻ nhựa.', 'Plants like oleander and datura are toxic; observe safely without eating or touching sap.')
          },
          {
            id: 'b6pl-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Phân loại 4 loài cây: rêu tường, dương xỉ, cây thông, cây lúa vào 4 ngành thực vật (nêu 1 dấu hiệu chính mỗi ngành) và nêu 2 lợi ích của việc trồng cây xanh trong sân trường.',
              'Classify wall moss, fern, pine, and rice into the 4 plant groups (1 key trait each) and give 2 benefits of planting trees at school.'),
            points: [
              q('Rêu tường (Rêu: không mạch, rễ giả); Dương xỉ (Dương xỉ: có mạch, bào tử)', 'Wall moss (Mosses: non-vascular); Fern (Ferns: vascular, spores)'),
              q('Thông (Hạt trần: có nón, hạt lộ); Lúa (Hạt kín: có hoa, quả chứa hạt)', 'Pine (Gymnosperm: cones, naked seeds); Rice (Angiosperm: flowers, fruits)'),
              q('Lợi ích sân trường: hấp thụ CO2, nhả O2, làm mát không khí, tạo bóng mát', 'School benefits: absorb CO2, release O2, cool air, provide shade')
            ],
            model: q('Rêu tường thuộc ngành Rêu (không mạch, rễ giả); dương xỉ thuộc ngành Dương xỉ (có mạch, sinh sản bào tử); thông thuộc Hạt trần (hạt lộ, chưa hoa quả); lúa thuộc Hạt kín (có hoa, quả chứa hạt). Trồng cây ở sân trường giúp nhả O2, hấp thụ CO2 và thoát hơi nước làm mát không khí.',
              'Wall moss is a moss (non-vascular, rhizoids); fern is a fern (vascular, spores); pine is a gymnosperm (naked seeds); rice is an angiosperm (flowers, fruits). School trees release O2, absorb CO2, and cool the air through transpiration.'),
            explain: q('Xếp đúng 4 loài vào 4 ngành theo tiêu chí mạch dẫn, bào tử/hạt, hoa quả và nêu 2 lợi ích cây xanh.', 'Sort all 4 plants into their 4 phyla by key traits and state 2 ecological benefits.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-pl-moss', front: q('Đặc điểm nhận biết ngành Rêu và môi trường sống?', 'Key traits and habitat of Mosses?'), back: q('Thực vật không có mạch dẫn, rễ giả, cao 1–2 cm, sinh sản bằng bào tử; sống nơi ẩm ướt, ít ánh sáng.', 'Non-vascular plants with rhizoids (1–2 cm tall), reproducing by spores in damp shady places.'), figure: { svg: picSporePlants(), alt: q('Ngành Rêu và Dương xỉ.', 'Mosses and ferns.') } },
          { id: 'r-pl-fern', front: q('Ngành Dương xỉ khác ngành Rêu ở điểm nào?', 'How do Ferns differ from Mosses?'), back: q('Dương xỉ có rễ, thân, lá thật và mạch dẫn; sinh sản bằng bào tử (ví dụ: dương xỉ, cỏ bợ, bèo ong).', 'Ferns have true roots, stems, leaves, and vascular tissue; reproduce by spores.'), figure: { svg: picConnectKey(), alt: q('Nhóm có mạch và không mạch.', 'Vascular vs non-vascular.') } },
          { id: 'r-pl-gym', front: q('Đặc điểm nhận biết Thực vật Hạt trần? Kể tên đại diện.', 'Key traits and examples of Gymnosperms?'), back: q('Cây gỗ có mạch dẫn, chưa có hoa và quả, hạt nằm lộ trên lá noãn hở (thông, vạn tuế, pơmu, hoàng đàn).', 'Vascular woody plants with no flowers/fruits and naked seeds on open scales (pine, cycad).'), figure: { svg: picSeedPlants(), alt: q('Hạt trần và Hạt kín.', 'Gymnosperms and angiosperms.') } },
          { id: 'r-pl-ang', front: q('Đặc điểm nhận biết Thực vật Hạt kín?', 'Key traits of Angiosperms?'), back: q('Cấu tạo hoàn thiện, có mạch dẫn, có hoa và quả chứa hạt; phong phú loài nhất (10 300 loài ở Việt Nam).', 'Vascular plants with flowers and fruits enclosing seeds; most diverse group (10 300 species in Vietnam).'), figure: { svg: picHook(), alt: q('Thực vật có hoa và không hoa.', 'Flowering vs non-flowering plants.') } },
          { id: 'r-pl-role', front: q('Nêu vai trò chính và lưu ý an toàn với thực vật.', 'Main roles of plants and safety caution?'), back: q('Quang hợp cân bằng O2/CO2, điều hoà khí hậu, giữ đất chống xói mòn, tạo thức ăn/gỗ/thuốc. Tránh ăn hay dính nhựa cây độc (trúc đào, cà độc dược).', 'Balance O2/CO2, cool air, stop erosion, supply food/wood/medicine. Avoid toxic plants (oleander, datura).'), figure: { svg: picRoles(), alt: q('Vai trò của thực vật.', 'Roles of plants.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
