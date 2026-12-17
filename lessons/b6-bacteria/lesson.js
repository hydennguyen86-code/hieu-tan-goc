/* b6-bacteria — Vi khuẩn
 * (KHTN 6, Chương VII Bài 27, Kết nối tri thức; trang 92–97).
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

  /* 1. Hook figure (distinct from why figures): Yogurt cup + helpful bacteria */
  function picHook() {
    var s = T(180, 22, 'Sữa chua ngon nhờ ai lên men?', 'Who ferments milk into yogurt?', { size: 15, weight: 800 });
    /* Yogurt cup */
    s += '<polygon points="122,74 238,74 224,154 136,154" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<rect x="116" y="64" width="128" height="14" rx="5" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(180, 108, 'Sữa chua', 'Yogurt', { size: 16, fill: '#1d4ed8' });
    s += T(180, 178, 'Vi khuẩn có lợi!', 'Helpful bacteria!', { size: 15, fill: '#15803d' });
    return svgWrap(360, 210, s);
  }

  /* Why step 1: 3 typical shapes of bacteria */
  function picShapes() {
    var s = T(180, 22, 'Ba dạng hình điển hình của vi khuẩn', 'Three typical shapes of bacteria', { size: 15, weight: 800 });
    /* Rod */
    s += '<rect x="14" y="62" width="104" height="106" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<rect x="38" y="84" width="56" height="22" rx="11" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(66, 134, 'Hình que', 'Rod-shaped', { size: 15, fill: '#1d4ed8' });
    /* Sphere */
    s += '<rect x="128" y="62" width="104" height="106" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<circle cx="164" cy="95" r="12" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<circle cx="196" cy="95" r="12" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(180, 134, 'Hình cầu', 'Spherical', { size: 15, fill: '#15803d' });
    /* Spiral */
    s += '<rect x="242" y="62" width="104" height="106" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<path d="M262 96 Q274 78 286 96 T310 96 T328 96" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>';
    s += T(294, 134, 'Hình xoắn', 'Spiral', { size: 15, fill: '#c2410c' });
    return svgWrap(360, 188, s);
  }

  /* Why step 2: Simple prokaryotic cell structure */
  function picStructure() {
    var s = T(180, 22, 'Cấu tạo đơn bào nhân sơ của vi khuẩn', 'Simple prokaryotic cell structure', { size: 15, weight: 800 });
    /* Outer cell wall & membrane */
    s += '<rect x="74" y="74" width="160" height="72" rx="36" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5"/>';
    s += '<rect x="84" y="84" width="140" height="52" rx="26" fill="#eff6ff" stroke="' + GREEN + '" stroke-width="2"/>';
    /* Nucleoid region */
    s += '<path d="M126 110 Q144 96 162 110 T186 110" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    /* Flagellum */
    s += '<path d="M234 110 Q268 92 292 114 T332 106" fill="none" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += T(154, 170, 'Vùng nhân (chưa có màng nhân)', 'Nucleoid (no nuclear membrane)', { size: 15, fill: RED });
    s += T(296, 146, 'Roi bơi', 'Flagellum', { size: 15, fill: '#c2410c' });
    return svgWrap(360, 206, s);
  }

  /* Why step 3: Helpful vs Harmful roles */
  function picRoles() {
    var s = T(180, 22, 'Phần lớn vi khuẩn có lợi; một số có hại', 'Most bacteria help; some cause harm', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="110" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Có lợi (đa số)', 'Helpful (most)', { size: 15, fill: '#15803d' });
    s += T(91, 136, 'Phân giải, sữa chua', 'Decay, yogurt', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="110" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Có hại (một số)', 'Harmful (some)', { size: 15, fill: RED });
    s += T(269, 136, 'Gây bệnh, ôi thiu', 'Disease, spoilage', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Classification (b6-classification) -> Kingdom Monera (Khởi sinh) */
  function picConnectClass() {
    var s = T(180, 22, 'Vi khuẩn thuộc giới Khởi sinh (Bài 26)', 'Bacteria belong to Kingdom Monera', { size: 15, weight: 800 });
    s += '<rect x="14" y="64" width="154" height="104" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 94, 'Giới Khởi sinh', 'Kingdom Monera', { size: 15, fill: '#1d4ed8' });
    s += T(91, 136, 'Đơn bào, nhân sơ', '1 cell, prokaryote', { size: 15, fill: INK });
    s += '<rect x="192" y="64" width="154" height="104" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 94, 'Đại diện', 'Example', { size: 15, fill: '#15803d' });
    s += T(269, 136, 'Các loài vi khuẩn', 'All bacteria', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Apply figure: 3 hygiene pillars to prevent bacterial disease */
  function picApplyHygiene() {
    var s = T(180, 22, 'Ba nguyên tắc phòng bệnh do vi khuẩn', 'Three ways to prevent bacterial illness', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Cá nhân', 'Personal'),   d: q('Rửa tay sạch', 'Wash hands'),   c: BLUE },
      { x: 128, t: q('Ăn uống', 'Food'),       d: q('Ăn chín sôi', 'Cook well'),     c: GREEN },
      { x: 242, t: q('Môi trường', 'Home'),    d: q('Sạch thoáng', 'Keep clean'),    c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="104" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Cấu tạo', 'Structure'), n: q('đơn bào nhân sơ · que, cầu, xoắn', '1-cell prokaryote · rod/sphere/spiral'), c: BLUE },
      { t: q('Vai trò', 'Roles'),     n: q('phân giải, cố định đạm, sữa chua', 'decompose, fix nitrogen, yogurt'),       c: GREEN },
      { t: q('Phòng bệnh', 'Safety'), n: q('vệ sinh · dùng kháng sinh đúng chỉ định', 'hygiene · antibiotics only by Rx'), c: RED }
    ];
    var s = T(180, 24, 'Sơ đồ tổng hợp bài Vi khuẩn', 'Bacteria overview map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-bacteria',
    version: 1,
    minutes: 30,
    summary: q(
      'Có phải mọi vi khuẩn đều gây bệnh không, và vì sao vi khuẩn lại giúp ta làm ra sữa chua ngon lành?',
      'Do all bacteria cause disease, and how can bacteria help turn milk into delicious yogurt?'
    ),

    terms: [
      { vi: 'vi khuẩn', en: 'bacterium (bacteria)', note: q('sinh vật đơn bào, nhân sơ, kích thước hiển vi, sống khắp nơi trong tự nhiên', 'microscopic single-celled prokaryotic organisms living nearly everywhere') },
      { vi: 'vùng nhân', en: 'nucleoid region', note: q('nơi chứa vật chất di truyền của tế bào vi khuẩn vì vi khuẩn chưa có nhân hoàn chỉnh', 'region holding genetic material in bacteria since they lack a true nucleus') },
      { vi: 'vi khuẩn lên men lactic', en: 'lactic acid bacteria', note: q('vi khuẩn có lợi tạo acid lactic giúp làm sữa chua, dưa muối, pho mát', 'helpful bacteria that make lactic acid for yogurt, pickles, and cheese') },
      { vi: 'thuốc kháng sinh', en: 'antibiotic', note: q('thuốc điều trị bệnh do vi khuẩn gây ra; chỉ dùng theo chỉ định của bác sĩ để tránh kháng thuốc', 'medicine for bacterial infections; use only as prescribed to prevent resistance') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vi khuẩn', en: 'Bacteria' }, url: 'https://www.youtube.com/watch?v=VK6SwhuxyzU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Hình dạng, cấu tạo vi khuẩn', en: 'Bacterial shape and structure' }, url: 'https://www.youtube.com/watch?v=33MA2qYXWpE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Vai trò của vi khuẩn', en: 'Roles of bacteria' }, url: 'https://www.youtube.com/watch?v=GvpHmSmcFCI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bacteria shapes helpful and harmful kids (tiếng Anh)', 'Bacteria for kids (English)'), url: search('bacteria shapes helpful harmful prokaryotic for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How food preservation slows bacteria (tiếng Anh)', 'Food preservation and bacteria (English)'), url: search('how refrigeration drying salting preserve food bacteria kids') }
    ],

    steps: {
      hook: {
        scenario: q('Khi nghe nhắc đến "vi khuẩn", nhiều bạn nghĩ ngay tới bệnh tật và rác bẩn. Thế nhưng trong mỗi hộp sữa chua thơm ngon ta ăn hằng ngày lại chứa hàng tỉ vi khuẩn đang sống!',
          'Hearing "bacteria" often makes kids think only of illness. Yet every cup of tasty yogurt contains billions of living bacteria!'),
        figure: { svg: picHook(), alt: q('Hộp sữa chua được tạo nên nhờ vi khuẩn lên men lactic có lợi.', 'A cup of yogurt made with helpful lactic acid bacteria.') },
        text: q('Nhận xét nào đúng về vai trò của vi khuẩn trong thế giới sống?', 'Which statement accurately describes the role of bacteria in nature?'),
        prompt: q('Có phải tất cả các loài vi khuẩn đều có hại cho con người không?', 'Are all species of bacteria harmful to humans?'),
        options: [
          { text: q('Đúng, mọi vi khuẩn đều gây bệnh nguy hiểm', 'Yes, every bacterium causes dangerous disease') },
          { text: q('Sai, phần lớn vi khuẩn có lợi; chỉ một số có hại', 'No, most bacteria are helpful; only some are harmful') },
          { text: q('Vi khuẩn không phải sinh vật sống', 'Bacteria are not living organisms') }
        ],
        answer: 1,
        reveal: q('Phần lớn vi khuẩn có lợi! Chúng giúp làm sữa chua, muối dưa, hỗ trợ tiêu hóa trong ruột người, cố định đạm và phân giải xác sinh vật làm sạch môi trường.',
          'Most bacteria are helpful! They make yogurt and pickles, aid digestion, fix nitrogen, and decompose organic waste to clean nature.')
      },

      explore: {
        intro: q('Chọn từng cách bảo quản thức ăn (tủ lạnh, phơi khô, ướp muối, để ngoài trời nóng) để xem vi khuẩn sinh sôi nhanh hay chậm và vì sao.',
          'Pick each food-storage method to see how it affects bacterial growth and why.'),
        widget: 'b6-bacteria/preserve-food',
        tasks: [
          { id: 'try-preserve', auto: true, text: q('Thử ít nhất 1 cách bảo quản làm chậm sự phát triển của vi khuẩn.', 'Try at least 1 storage method that slows bacterial growth.') },
          { id: 'try-all-three', auto: true, text: q('Khám phá đủ cả 3 cách bảo quản đúng: tủ lạnh, phơi khô và ướp muối/đường.', 'Explore all 3 effective methods: fridge, drying, and salt/sugar curing.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hình dạng, cấu tạo và vai trò của vi khuẩn', 'Bacterial shapes, structure, and roles'),
            items: [
              {
                svg: picShapes(),
                alt: q('Ba dạng điển hình của vi khuẩn: hình que, hình cầu và hình xoắn.', 'Three typical bacterial shapes: rod, sphere, and spiral.'),
                text: q('Vi khuẩn có kích thước hiển vi, sống khắp mọi nơi; ba dạng điển hình là hình que, hình cầu và hình xoắn.', 'Bacteria are microscopic and live everywhere; three typical shapes are rod, sphere, and spiral.')
              },
              {
                svg: picStructure(),
                alt: q('Tế bào vi khuẩn gồm thành tế bào, màng tế bào, tế bào chất, vùng nhân và có thể có roi, lông.', 'Bacterial cell has cell wall, membrane, cytoplasm, nucleoid, and often flagella or pili.'),
                text: q('Vi khuẩn có cấu tạo đơn bào, nhân sơ (chưa có màng nhân hoàn chỉnh); nhiều loài có roi để di chuyển.', 'Bacteria are single-celled prokaryotes (no true nucleus); many have flagella to move.')
              },
              {
                svg: picRoles(),
                alt: q('Phần lớn vi khuẩn có lợi (phân giải, làm sữa chua); một số có hại (gây bệnh, làm hỏng thức ăn).', 'Most bacteria help (decay, yogurt); some harm (disease, food spoilage).'),
                text: q('Đa số vi khuẩn có lợi (phân giải, cố định đạm, tiêu hóa); một số gây bệnh (tả, lao) và làm hỏng thức ăn.', 'Most bacteria are beneficial (decomposition, nitrogen fixation, digestion); some cause illness (cholera, TB) or spoil food.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Lưu ý an toàn: tuyệt đối không ăn thức ăn đã ôi thiu; chỉ dùng thuốc kháng sinh khi có bác sĩ kê đơn để tránh tình trạng vi khuẩn kháng thuốc.',
              'Safety: never eat spoiled food, and only take antibiotics prescribed by a doctor to prevent antibiotic resistance.')
          },
          {
            type: 'check',
            question: {
              id: 'b6ba-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Vì sao nói vi khuẩn là sinh vật có cấu tạo cơ thể đơn giản nhất trong thế giới sống?',
                'Why are bacteria considered the simplest living organisms in structure?'),
              options: [
                { text: q('Đơn bào nhân sơ, chưa có nhân hoàn chỉnh', 'Single-celled prokaryotes without a true nucleus'), correct: true, feedback: q('Chính xác! Tế bào vi khuẩn chỉ có vùng nhân (nhân sơ), cấu tạo rất đơn giản.', 'Correct! Bacterial cells are simple prokaryotes with only a nucleoid region.') },
                { text: q('Vì vi khuẩn có hàng triệu cơ quan phức tạp bên trong', 'Because bacteria contain millions of complex organs'), feedback: q('Vi khuẩn chỉ là một tế bào đơn lẻ nhỏ bé, không có mô hay cơ quan.', 'Each bacterium is just a single tiny cell, with no tissues or organs.') },
                { text: q('Vì vi khuẩn hoàn toàn không có tế bào chất hay màng tế bào', 'Because bacteria have no cytoplasm or cell membrane at all'), feedback: q('Vi khuẩn vẫn có màng tế bào, tế bào chất và thường có thành tế bào.', 'Bacteria do have a cell membrane, cytoplasm, and usually a cell wall.') }
              ],
              explain: q('Vi khuẩn là cơ thể đơn bào nhân sơ (chưa có nhân hoàn chỉnh) nên cấu tạo đơn giản nhất.', 'Bacteria are single-celled prokaryotes lacking a true nucleus, making them structurally simplest.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6ba-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Trong tự nhiên, nhóm vi khuẩn phân giải xác sinh vật và chất thải động vật mang lại lợi ích gì cho đất và môi trường?',
                'In nature, how do bacteria that decompose dead organisms and animal waste benefit soil and the environment?'),
              options: [
                { text: q('Tạo chất dinh dưỡng cho cây và làm sạch môi trường', 'Create plant nutrients and clean the environment'), correct: true, feedback: q('Chuẩn xác! Vi khuẩn phân giải biến xác sinh vật thành chất đơn giản nuôi cây và giữ môi trường sạch.', 'Spot on! Decomposer bacteria recycle remains into plant nutrients and keep nature clean.') },
                { text: q('Biến toàn bộ xác động vật thành nhựa cứng không phân hủy', 'Turn all animal remains into non-biodegradable plastic'), feedback: q('Ngược lại, vi khuẩn phân giải làm xác sinh vật phân hủy thành chất dinh dưỡng tự nhiên.', 'On the contrary, bacteria break remains down into natural nutrients.') },
                { text: q('Làm đất mất sạch mọi chất dinh dưỡng khiến cây không mọc được', 'Strip all nutrients from soil so no plants can grow'), feedback: q('Vi khuẩn phân giải bổ sung chất dinh dưỡng giúp đất thêm màu mỡ cho cây.', 'Decomposer bacteria enrich soil with nutrients for plants.') }
              ],
              explain: q('Vi khuẩn phân giải chuyển xác sinh vật và chất thải thành chất dinh dưỡng cho cây và làm sạch môi trường.', 'Decomposer bacteria turn dead matter and waste into nutrients for plants and clean the environment.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ cấu tạo, vai trò và cách phòng bệnh do vi khuẩn.', 'Overview map of bacterial structure, roles, and prevention.') },
        keyPoints: [
          { svg: picShapes(), alt: q('Hình dạng vi khuẩn.', 'Bacterial shapes.'), text: q('Vi khuẩn có ba dạng điển hình: que, cầu và xoắn.', 'Three typical bacterial shapes: rod, sphere, spiral.') },
          { svg: picStructure(), alt: q('Cấu tạo vi khuẩn.', 'Bacterial structure.'), text: q('Vi khuẩn là cơ thể đơn bào, nhân sơ, có thành tế bào.', 'Bacteria are single-celled prokaryotes with a cell wall.') },
          { svg: picRoles(), alt: q('Vai trò vi khuẩn.', 'Bacterial roles.'), text: q('Đa số vi khuẩn có lợi; phòng bệnh bằng vệ sinh sạch.', 'Most bacteria help; prevent illness with good hygiene.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Trong hệ thống 5 giới sinh vật (Bài 26), vi khuẩn thuộc giới Khởi sinh vì có cấu tạo đơn bào nhân sơ.', 'In the five-kingdom system (Lesson 26), bacteria belong to Kingdom Monera as single-celled prokaryotes.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6ba-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bộ phận nào ở nhiều loài vi khuẩn giúp chúng di chuyển trong môi trường lỏng?',
              'Which part on many bacteria helps them move through liquid environments?'),
            options: [
              { text: q('Roi', 'Flagellum'), correct: true, feedback: q('Đúng rồi! Nhiều vi khuẩn có roi để di chuyển, còn lông giúp bám vào tế bào vật chủ.', 'Right! Many bacteria use flagella to move, while pili help them attach to host cells.') },
              { text: q('Thành tế bào cứng bên ngoài', 'The rigid outer cell wall'), feedback: q('Thành tế bào giúp bảo vệ và quy định hình dạng; roi mới làm nhiệm vụ di chuyển.', 'The cell wall protects and shapes the cell; flagella handle movement.') },
              { text: q('Vùng nhân nằm ở giữa tế bào', 'The central nucleoid region'), feedback: q('Vùng nhân chứa vật chất di truyền, không phải cơ quan di chuyển.', 'The nucleoid holds genetic material, not movement machinery.') },
              { text: q('Chân khớp và cánh mỏng', 'Jointed legs and thin wings'), feedback: q('Vi khuẩn chỉ là 1 tế bào nhỏ bé, không có chân hay cánh.', 'Bacteria are single cells without legs or wings.') }
            ],
            explain: q('Nhiều vi khuẩn có roi để di chuyển và lông để bám vào tế bào vật chủ.', 'Many bacteria have flagella for movement and pili for attachment.')
          },
          {
            id: 'b6ba-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectClass(), alt: q('Vi khuẩn đơn bào nhân sơ được xếp vào giới Khởi sinh.', 'Single-celled prokaryotic bacteria are classified in Kingdom Monera.') },
            prompt: q('Liên hệ Bài 26 (Khóa lưỡng phân & 5 giới sinh vật): dựa vào đặc điểm tế bào đơn bào nhân sơ, vi khuẩn được xếp vào giới nào?',
              'Connecting to Lesson 26 (Five kingdoms): based on being single-celled prokaryotes, which kingdom do bacteria belong to?'),
            options: [
              { text: q('Giới Khởi sinh', 'Kingdom Monera'), correct: true, feedback: q('Tuyệt vời! Giới Khởi sinh gồm các sinh vật đơn bào nhân sơ như vi khuẩn.', 'Great! Kingdom Monera includes single-celled prokaryotes such as bacteria.') },
              { text: q('Giới Thực vật có diệp lục', 'Kingdom Plantae with chlorophyll'), feedback: q('Thực vật là sinh vật đa bào nhân thực quang hợp; vi khuẩn thuộc giới Khởi sinh.', 'Plants are multicellular eukaryotes; bacteria belong to Monera.') },
              { text: q('Giới Động vật đa bào di chuyển', 'Kingdom Animalia moving organisms'), feedback: q('Động vật là sinh vật đa bào nhân thực; vi khuẩn là đơn bào nhân sơ thuộc giới Khởi sinh.', 'Animals are multicellular eukaryotes; bacteria are prokaryotes in Monera.') },
              { text: q('Giới Nấm dị dưỡng nhân thực', 'Kingdom Fungi heterotrophic eukaryotes'), feedback: q('Nấm có nhân thực; vi khuẩn là nhân sơ nên thuộc giới Khởi sinh.', 'Fungi are eukaryotes; prokaryotic bacteria belong to Monera.') }
            ],
            explain: q('Vi khuẩn có cấu tạo đơn bào nhân sơ nên thuộc giới Khởi sinh.', 'Because bacteria are single-celled prokaryotes, they belong to Kingdom Monera.')
          },
          {
            id: 'b6ba-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Bình nói: “Hễ ho hay sốt một chút là cứ tự mua thuốc kháng sinh uống ngay cho mau khỏi, không cần hỏi bác sĩ.” Bình sai ở đâu?',
              'Binh says: “Whenever you cough or have a fever, just buy antibiotics yourself right away without asking a doctor.” What is Binh’s mistake?'),
            options: [
              { text: q('Dùng kháng sinh tùy tiện dễ gây kháng thuốc, khó chữa bệnh sau này', 'Misusing antibiotics causes resistance, making future infections harder to treat'), correct: true, feedback: q('Rất tốt! Theo SGK, dùng thuốc kháng sinh tùy tiện không theo chỉ định bác sĩ sẽ gây hiện tượng kháng thuốc rất nguy hiểm.', 'Well done! Taking antibiotics without medical guidance drives antibiotic resistance.') },
              { text: q('Thuốc kháng sinh chỉ có tác dụng làm thức ăn thơm ngon hơn khi nấu', 'Antibiotics only work as flavorings to make cooked food taste better'), feedback: q('Kháng sinh là thuốc điều trị bệnh do vi khuẩn, nhưng bắt buộc phải dùng đúng chỉ định của bác sĩ.', 'Antibiotics treat bacterial infections, yet must only be taken as prescribed.') },
              { text: q('Thuốc kháng sinh không bao giờ chữa được bất kì bệnh do vi khuẩn nào', 'Antibiotics can never treat any bacterial disease at all'), feedback: q('Kháng sinh dùng để trị bệnh do vi khuẩn, nhưng dùng bừa bãi sẽ gây kháng thuốc.', 'Antibiotics do treat bacterial diseases, but misuse leads to resistance.') },
              { text: q('Bình nói đúng vì càng uống nhiều kháng sinh cơ thể càng khỏe mạnh hơn', 'Binh is right because taking more antibiotics makes the body stronger'), feedback: q('Lạm dụng kháng sinh còn tiêu diệt cả lợi khuẩn và gây kháng thuốc.', 'Overusing antibiotics harms helpful bacteria and causes drug resistance.') }
            ],
            explain: q('Thuốc kháng sinh chỉ dùng theo chỉ định bác sĩ; tự ý dùng dễ gây hiện tượng kháng thuốc.', 'Use antibiotics only as prescribed; misuse causes antibiotic resistance.')
          },
          {
            id: 'b6ba-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Khi làm sữa chua (Bài 28), nếu ta đổ trực tiếp nước đang sôi 100 °C vào hộp sữa chua giống thì điều gì sẽ xảy ra?',
              'When making yogurt, what happens if you pour boiling 100 °C water straight onto the starter yogurt?'),
            options: [
              { text: q('Nhiệt độ quá cao làm chết vi khuẩn lactic, sữa không lên men được', 'Boiling heat kills lactic bacteria so milk will not ferment'), correct: true, feedback: q('Hoàn toàn đúng! Vì thế khi làm sữa chua phải để nước nguội ấm khoảng 50 °C rồi mới pha sữa chua giống.', 'Exactly! That is why water is cooled to warm (~50 °C) before mixing in the starter yogurt.') },
              { text: q('Vi khuẩn lactic sinh sôi nhanh gấp mười lần ngay trong nước sôi', 'Lactic bacteria multiply ten times faster in boiling water'), feedback: q('Nước sôi 100 °C làm chết vi khuẩn lên men lactic.', 'Boiling 100 °C water kills lactic acid bacteria.') },
              { text: q('Sữa chua lập tức đông cứng lại thành đá lạnh trong một giây', 'Yogurt instantly freezes into solid ice in one second'), feedback: q('Nước sôi tiêu diệt vi khuẩn giống làm quá trình lên men thất bại.', 'Boiling water kills the starter bacteria so fermentation fails.') },
              { text: q('Không ảnh hưởng gì vì vi khuẩn thích nước sôi nhất', 'No effect because bacteria prefer boiling water'), feedback: q('Vi khuẩn lactic cần nhiệt độ ấm vừa phải; nước sôi sẽ làm chúng chết.', 'Lactic bacteria need mild warmth; boiling water kills them.') }
            ],
            explain: q('Nước sôi làm chết vi khuẩn lên men lactic trong sữa chua giống nên sữa không đông thành sữa chua.', 'Boiling water kills starter lactic bacteria, preventing yogurt fermentation.')
          },
          {
            id: 'b6ba-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bệnh tả và bệnh lao phổi (đều do vi khuẩn gây ra) lây truyền chủ yếu qua hai con đường nào theo thứ tự?',
              'Cholera and pulmonary tuberculosis (both bacterial) spread mainly through which two routes, respectively?'),
            options: [
              { text: q('Đường ăn uống — Đường hô hấp', 'Food and water — Respiratory tract'), correct: true, feedback: q('Quá chuẩn! Bệnh tả lây qua đường ăn uống, còn bệnh lao phổi lây qua đường hô hấp khi tiếp xúc gần.', 'Spot on! Cholera spreads via contaminated food/water; TB spreads via the respiratory route.') },
              { text: q('Đường hô hấp — Đường ăn uống', 'Respiratory tract — Food and water'), feedback: q('Bị đảo ngược rồi: tả lây qua đường ăn uống, lao phổi lây qua đường hô hấp.', 'Reversed: cholera spreads through food/water, while TB spreads through air.') },
              { text: q('Cả hai bệnh đều chỉ lây do muỗi đốt ngoài trời', 'Both diseases spread only through outdoor mosquito bites'), feedback: q('Muỗi Anophen truyền bệnh sốt rét (nguyên sinh vật), không phải tả hay lao phổi.', 'Mosquitoes transmit malaria, not cholera or tuberculosis.') },
              { text: q('Cả hai bệnh đều không thể lây từ người sang người', 'Neither disease can ever spread between people'), feedback: q('Cả tả và lao phổi đều là bệnh truyền nhiễm do vi khuẩn gây ra.', 'Both cholera and TB are infectious bacterial diseases.') }
            ],
            explain: q('Bệnh tả lây qua đường ăn uống; bệnh lao phổi lây qua đường hô hấp.', 'Cholera spreads via food and water; pulmonary TB spreads via the respiratory route.')
          },
          {
            id: 'b6ba-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Trong cơ thể người khỏe mạnh có một lượng rất lớn vi khuẩn có lợi (như ở ruột và trên da). Chúng mang lại ích lợi nào sau đây?',
              'A healthy human body hosts huge numbers of helpful bacteria (in the gut and on skin). What benefit do they provide?'),
            options: [
              { text: q('Ức chế vi khuẩn có hại, bảo vệ da, hỗ trợ tiêu hóa', 'Block harmful bacteria, protect skin, and aid digestion'), correct: true, feedback: q('Chính xác rồi! Theo SGK, lợi khuẩn giúp ức chế hại khuẩn, bảo vệ da, tăng cường miễn dịch và hỗ trợ tiêu hóa.', 'Correct! Helpful bacteria suppress harmful ones, protect skin, boost immunity, and aid digestion.') },
              { text: q('Thay thế hoàn toàn vai trò của tim và phổi trong cơ thể', 'Completely replace the heart and lungs inside the body'), feedback: q('Lợi khuẩn hỗ trợ tiêu hóa, miễn dịch và bảo vệ da, không thay thế tim hay phổi.', 'Beneficial bacteria aid digestion and immunity, not heart or lung functions.') },
              { text: q('Làm mọi thức ăn trong dạ dày bị ôi thiu nhanh hơn', 'Make all food in the stomach spoil much faster'), feedback: q('Lợi khuẩn đường ruột giúp tiêu hóa thức ăn tốt hơn và tăng miễn dịch.', 'Gut bacteria help digest food and strengthen immunity.') },
              { text: q('Không có tác dụng gì cả, chỉ chiếm chỗ vô ích', 'Have zero benefit and only take up useless space'), feedback: q('Lợi khuẩn giữ vai trò rất quan trọng đối với tiêu hóa và hệ miễn dịch.', 'Helpful bacteria play vital roles in digestion and immune defense.') }
            ],
            explain: q('Vi khuẩn có lợi trong cơ thể người giúp ức chế vi khuẩn có hại, bảo vệ da, tăng miễn dịch và hỗ trợ tiêu hóa.', 'Beneficial human bacteria suppress harmful microbes, protect skin, boost immunity, and aid digestion.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng hiểu biết về vi khuẩn vào vệ sinh hằng ngày, bảo quản thức ăn và phòng bệnh cho cả gia đình.',
          'Apply knowledge of bacteria to daily hygiene, food preservation, and family health.'),
        figure: { svg: picApplyHygiene(), alt: q('Ba nguyên tắc phòng bệnh do vi khuẩn: vệ sinh cá nhân, vệ sinh ăn uống và vệ sinh môi trường.', 'Three ways to prevent bacterial illness: personal, food, and home hygiene.') },
        mission: q('Kiểm tra tủ lạnh và bếp nhà con, liệt kê 3 cách gia đình đang dùng để giữ thức ăn khỏi bị vi khuẩn làm hỏng (cất lạnh, đậy kín, phơi khô...).',
          'Check your kitchen and fridge to list 3 ways your family keeps bacteria from spoiling food (chilling, covering, drying...).'),
        questions: [
          {
            id: 'b6ba-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyHygiene(), alt: q('Vệ sinh cá nhân, ăn uống và môi trường để phòng bệnh do vi khuẩn.', 'Personal, food, and environmental hygiene prevent bacterial illness.') },
            prompt: q('Để phòng tránh bệnh tả (lây qua đường ăn uống) và nhiễm khuẩn da (tụ cầu vàng xâm nhập qua vết trầy xước), bộ thói quen nào đúng nhất?',
              'To prevent cholera (food/water-borne) and skin infection (staph entering cuts), which pair of habits works best?'),
            options: [
              { text: q('Ăn chín uống sôi, rửa tay xà phòng; rửa sạch và băng vết trầy da', 'Eat cooked food, wash hands; clean and cover skin cuts'), correct: true, feedback: q('Rất tinh ý! Vệ sinh ăn uống ngăn vi khuẩn tả, còn giữ sạch vết thương hở ngăn vi khuẩn tụ cầu vàng xâm nhập.', 'Smart! Safe food/water prevents cholera, and clean covered cuts stop skin bacteria entering.') },
              { text: q('Uống nước lã chưa đun sôi cho mát và để vết trầy chạm bùn đất', 'Drink unboiled tap water and let skin scrapes touch mud'), feedback: q('Nước chưa đun sôi có thể chứa vi khuẩn tả, còn bùn đất dễ làm vết thương nhiễm khuẩn.', 'Unboiled water may carry cholera bacteria, and dirt infects open scrapes.') },
              { text: q('Tự uống thuốc kháng sinh mỗi ngày ngay cả khi hoàn toàn khỏe mạnh', 'Take antibiotics every day even when completely healthy'), feedback: q('Không bao giờ uống kháng sinh phòng bệnh tùy tiện vì sẽ gây kháng thuốc.', 'Never take antibiotics casually as prevention—that causes resistance.') },
              { text: q('Không bao giờ rửa tay trước bữa ăn để giữ nguyên mọi vi khuẩn trên tay', 'Never wash hands before meals to keep all hand bacteria'), feedback: q('Rửa tay bằng xà phòng trước khi ăn giúp loại bỏ vi khuẩn gây bệnh rất hiệu quả.', 'Washing hands with soap before eating removes disease-causing bacteria.') }
            ],
            explain: q('Ăn chín uống sôi, rửa tay sạch và chăm sóc vết thương hở giúp phòng bệnh do vi khuẩn hiệu quả.', 'Cooked food, clean water, handwashing, and wound care prevent bacterial infections.')
          },
          {
            id: 'b6ba-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sau khi ủ ấm làm sữa chua xong (10–12 giờ), vì sao cần cho các lọ sữa chua vào ngăn mát tủ lạnh thay vì để mãi ngoài trời nóng?',
              'After warming yogurt for 10–12 hours, why move the jars into the refrigerator instead of leaving them out in warm air?'),
            options: [
              { text: q('Tủ lạnh làm vi khuẩn lên men chậm lại, giữ sữa chua không bị quá chua hay hỏng', 'Cold slows bacterial fermentation so yogurt stays fresh and not overly sour'), correct: true, feedback: q('Chuẩn luôn! Để ngoài trời ấm, vi khuẩn tiếp tục lên men mạnh làm sữa chua quá chua và dễ hỏng.', 'Right on! In warm air, bacteria keep fermenting until the yogurt turns too sour or spoils.') },
              { text: q('Vì trong tủ lạnh có nhiều vi khuẩn tả giúp sữa chua ngọt hơn', 'Because the fridge contains cholera bacteria that sweeten yogurt'), feedback: q('Ngăn mát tủ lạnh dùng để hạ nhiệt độ, làm chậm hoạt động của vi khuẩn.', 'Refrigeration lowers temperature to slow down bacterial activity.') },
              { text: q('Vì để ngoài không khí sữa chua sẽ lập tức hóa thành nước lọc trong suốt', 'Because warm air instantly turns yogurt back into clear plain water'), feedback: q('Để ngoài ấm khiến vi khuẩn phát triển tiếp làm sữa quá chua hoặc ôi hỏng.', 'Warm air lets bacteria over-ferment and spoil the yogurt.') },
              { text: q('Tủ lạnh chỉ để trang trí, nhiệt độ không ảnh hưởng gì tới vi khuẩn', 'The fridge is just for storage; temperature does not affect bacteria'), feedback: q('Nhiệt độ lạnh làm chậm rõ rệt tốc độ sinh trưởng của vi khuẩn.', 'Low temperature noticeably slows bacterial growth.') }
            ],
            explain: q('Bảo quản lạnh làm chậm quá trình lên men và sinh trưởng của vi khuẩn, giữ sữa chua ngon và an toàn.', 'Chilling slows bacterial growth and fermentation, keeping yogurt tasty and safe.')
          },
          {
            id: 'b6ba-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu hai vai trò có lợi và một tác hại của vi khuẩn đối với đời sống con người hoặc tự nhiên.',
              'Give two helpful roles and one harmful effect of bacteria in nature or human life.'),
            points: [
              q('Có lợi 1: phân giải xác sinh vật/chất thải hoặc cố định đạm trong tự nhiên', 'Helpful 1: decomposes remains/waste or fixes nitrogen in nature'),
              q('Có lợi 2: làm sữa chua, dưa muối hoặc hỗ trợ tiêu hóa, tăng miễn dịch', 'Helpful 2: makes yogurt/pickles or aids digestion and immunity'),
              q('Có hại: gây bệnh (tả, lao, nhiễm khuẩn da...) hoặc làm ôi thiu thực phẩm', 'Harmful: causes diseases (cholera, TB, skin infection) or spoils food')
            ],
            model: q('Vi khuẩn có lợi giúp phân giải xác sinh vật làm sạch môi trường và được dùng lên men làm sữa chua, dưa muối, hỗ trợ tiêu hóa. Tuy nhiên, một số vi khuẩn có hại gây bệnh cho người (tả, lao phổi) và làm hỏng thức ăn.',
              'Helpful bacteria decompose remains to clean nature and ferment foods like yogurt and pickles while aiding digestion. However, some harmful bacteria cause diseases (cholera, TB) and spoil food.'),
            explain: q('Phần lớn vi khuẩn có lợi (phân giải, thực phẩm, tiêu hóa); một số có hại (gây bệnh, làm hỏng thức ăn).', 'Most bacteria are beneficial (decay, food, digestion); some cause illness or spoil food.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ba-shape', front: q('Ba dạng hình điển hình của vi khuẩn là gì?', 'What are the three typical shapes of bacteria?'), back: q('Hình que (trực khuẩn), hình cầu (cầu khuẩn) và hình xoắn (xoắn khuẩn); ngoài ra còn hình phẩy.', 'Rod-shaped, spherical, and spiral (plus comma-shaped).'), figure: { svg: picShapes(), alt: q('Ba dạng hình vi khuẩn.', 'Three bacterial shapes.') } },
          { id: 'r-ba-cell', front: q('Cấu tạo cơ bản của một tế bào vi khuẩn gồm những gì?', 'What are the basic parts of a bacterial cell?'), back: q('Đơn bào, nhân sơ (chỉ có vùng nhân chưa có màng nhân), tế bào chất, màng tế bào, thành tế bào; nhiều loài có roi, lông.', 'Single-celled prokaryote with nucleoid region, cytoplasm, membrane, cell wall; many have flagella or pili.'), figure: { svg: picStructure(), alt: q('Cấu tạo vi khuẩn.', 'Bacterial cell structure.') } },
          { id: 'r-ba-good', front: q('Kể 3 vai trò có lợi của vi khuẩn trong tự nhiên và đời sống.', 'Name 3 helpful roles of bacteria in nature and daily life.'), back: q('Phân giải xác sinh vật làm sạch môi trường, cố định nitrogen, lên men làm sữa chua/dưa muối và hỗ trợ tiêu hóa.', 'Decompose remains, fix nitrogen, ferment yogurt/pickles, and support digestion and immunity.'), figure: { svg: picRoles(), alt: q('Vai trò vi khuẩn.', 'Roles of bacteria.') } },
          { id: 'r-ba-bad', front: q('Kể tên một số bệnh do vi khuẩn gây ra và lưu ý khi dùng thuốc kháng sinh.', 'Name some bacterial diseases and the rule for using antibiotics.'), back: q('Bệnh tả, lao phổi, nhiễm khuẩn da, uốn ván... Thuốc kháng sinh trị bệnh do vi khuẩn nhưng chỉ dùng theo chỉ định bác sĩ để tránh kháng thuốc.', 'Cholera, TB, skin infections, tetanus. Antibiotics treat bacterial illness but must be prescribed to avoid resistance.'), figure: { svg: picApplyHygiene(), alt: q('Phòng bệnh vi khuẩn.', 'Preventing bacterial illness.') } },
          { id: 'r-ba-food', front: q('Làm thế nào để bảo quản thức ăn tránh bị vi khuẩn làm ôi thiu?', 'How can we preserve food so bacteria do not spoil it?'), back: q('Cất trong tủ lạnh, đun chín đậy kín, phơi/sấy khô hoặc ướp muối, đường để làm chậm vi khuẩn phát triển.', 'Refrigerate, cook and cover, dry/dehydrate, or cure with salt/sugar to slow bacterial growth.'), figure: { svg: picHook(), alt: q('Thực phẩm và vi khuẩn.', 'Food and bacteria.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
