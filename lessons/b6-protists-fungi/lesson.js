/* b6-protists-fungi — Nguyên sinh vật và nấm
 * (KHTN 6, Chương VII Bài 30, 32, Kết nối tri thức; trang 102–112).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626', CYAN = '#0891b2';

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

  /* 1. Hook figure: Mushroom vs Green plant */
  function picHook() {
    var s = T(180, 22, 'Nấm mọc từ đất — có phải thực vật?', 'Mushrooms grow in soil — are they plants?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Cây xanh', 'Green plant', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Có diệp lục', 'Has chlorophyll', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Nấm', 'Fungus', { size: 15, fill: '#b45309' });
    s += T(269, 134, 'Sống dị dưỡng', 'Heterotrophic', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: 3 representative protists */
  function picProtists() {
    var s = T(180, 22, 'Ba đại diện nguyên sinh vật', 'Three representative protists', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="104" height="114" rx="10" fill="#ecfeff" stroke="' + CYAN + '" stroke-width="2"/>';
    s += '<ellipse cx="62" cy="92" rx="22" ry="11" fill="#67e8f9" stroke="#0e7490" stroke-width="2"/>';
    s += '<path d="M84,92 Q96,84 104,92" fill="none" stroke="#0e7490" stroke-width="2"/>';
    s += T(66, 136, 'Trùng roi', 'Euglena', { size: 15, fill: '#155e75' });
    s += '<rect x="128" y="60" width="104" height="114" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<path d="M164,84 Q180,72 196,86 Q204,96 190,106 Q174,114 162,102 Q154,94 164,84 Z" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(180, 136, 'Biến hình', 'Amoeba', { size: 15, fill: '#15803d' });
    s += '<rect x="242" y="60" width="104" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<ellipse cx="294" cy="92" rx="24" ry="12" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(294, 136, 'Trùng giày', 'Paramecium', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 192, s);
  }

  /* Why step 2: Fungi groups */
  function picFungi() {
    var s = T(180, 22, 'Ba nhóm nấm đại diện', 'Three representative fungal groups', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Nấm túi', 'Sac fungi'),      d: q('Nấm men', 'Yeast'),        c: BLUE },
      { x: 128, t: q('Nấm đảm', 'Club fungi'),     d: q('Nấm rơm', 'Mushrooms'),    c: ORANGE },
      { x: 242, t: q('Nấm tiếp hợp', 'Moulds'),    d: q('Nấm mốc', 'Bread mould'),  c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 3: Roles & safety */
  function picRoles() {
    var s = T(180, 22, 'Vai trò có ích và cảnh báo an toàn', 'Useful roles and safety warning', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Có ích', 'Helpful', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Phân hủy, nấm ăn', 'Decay, food', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Cảnh báo', 'Warning', { size: 15, fill: RED });
    s += T(269, 134, 'Không ăn nấm lạ', 'No wild fungi', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Malaria transmission */
  function picMalaria() {
    var s = T(180, 22, 'Đường lây truyền bệnh sốt rét', 'Malaria transmission route', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('1. Muỗi', '1. Vector'),     d: q('Anophen đốt', 'Anopheles'), c: RED },
      { x: 128, t: q('2. Kí sinh', '2. Protist'), d: q('Trùng sốt rét', 'Plasmodium'), c: ORANGE },
      { x: 242, t: q('3. Phòng', '3. Prevent'),   d: q('Ngủ màn', 'Use nets'),       c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Apply figure: 3 safety habits */
  function picSafety() {
    var s = T(180, 22, 'Ba thói quen phòng bệnh an toàn', 'Three safe prevention habits', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Sốt rét', 'Malaria'),    d: q('Ngủ màn', 'Use nets'),         c: BLUE },
      { x: 128, t: q('Kiết lị', 'Dysentery'),  d: q('Ăn chín sôi', 'Cook well'),    c: GREEN },
      { x: 242, t: q('Nấm độc', 'Mushrooms'),  d: q('Không hái ăn', 'Never eat'),   c: RED }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Nguyên sinh', 'Protists'), n: q('đơn bào nhân thực · trùng roi, tảo', '1-cell eukaryotes · algae, amoeba'), c: CYAN },
      { t: q('Nấm', 'Fungi'),            n: q('nhân thực dị dưỡng · nấm men, nấm rơm', 'heterotrophic · yeast, mushrooms'), c: ORANGE },
      { t: q('An toàn', 'Safety'),       n: q('ngủ màn · ăn chín · không ăn nấm lạ', 'nets · cooked food · no wild fungi'), c: RED }
    ];
    var s = T(180, 24, 'Sơ đồ Nguyên sinh vật và Nấm', 'Protists and Fungi overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-protists-fungi',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao nấm mọc từ đất nhưng không phải thực vật, và trong giọt nước ao có những nguyên sinh vật nào?',
      'Why are mushrooms not plants even though they grow in soil, and what protists live in pond water?'
    ),

    terms: [
      { vi: 'nguyên sinh vật', en: 'protist', note: q('đa số là cơ thể đơn bào, nhân thực, kích thước hiển vi (trùng roi, trùng biến hình, trùng giày, tảo lục)', 'mostly microscopic single-celled eukaryotes such as Euglena, Amoeba, Paramecium, and algae') },
      { vi: 'nấm', en: 'fungus (fungi)', note: q('sinh vật nhân thực, đơn bào hoặc đa bào, sống dị dưỡng (không có diệp lục nên không phải thực vật)', 'unicellular or multicellular heterotrophic eukaryotes without chlorophyll') },
      { vi: 'địa y', en: 'lichen', note: q('dạng cộng sinh giữa nấm và tảo sống trên vỏ cây hoặc tảng đá', 'symbiotic partnership between a fungus and an alga growing on bark or rocks') },
      { vi: 'nấm độc', en: 'poisonous mushroom', note: q('nấm mọc hoang chứa độc tố nguy hiểm; tuyệt đối không tự hái, nếm hay ăn nấm lạ', 'wild mushrooms containing dangerous toxins; never pick, taste, or eat unknown mushrooms') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nguyên sinh vật', en: 'Protists' }, url: 'https://www.youtube.com/watch?v=IxSGKCse_bA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nấm', en: 'Fungi' }, url: 'https://www.youtube.com/watch?v=A1yj1Kse3nk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Vai trò của nấm', en: 'Roles of fungi' }, url: 'https://www.youtube.com/watch?v=EBy574zYqds' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Protists amoeba euglena paramecium kids (tiếng Anh)', 'Protists for kids (English)'), url: search('protists amoeba euglena paramecium algae for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fungi kingdom mushrooms yeast mold kids (tiếng Anh)', 'Fungi kingdom (English)'), url: search('fungi kingdom mushrooms yeast mold decomposers for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Sau cơn mưa, nhiều cây nấm trắng và nâu mọc lên từ đất ẩm trông rất giống cây non. Thế nhưng các nhà sinh học lại xếp nấm thành một giới riêng chứ không phải giới Thực vật!',
          'After rain, mushrooms sprout from damp soil looking like little plants. Yet biologists place fungi in their own kingdom instead of Plants!'),
        figure: { svg: picHook(), alt: q('Cây xanh có diệp lục quang hợp; nấm không có diệp lục và sống dị dưỡng.', 'Green plants have chlorophyll; fungi lack chlorophyll and are heterotrophic.') },
        text: q('Điểm khác biệt quan trọng nhất giữa nấm và thực vật là gì?', 'What is the most important difference between fungi and plants?'),
        prompt: q('Vì sao nấm KHÔNG thuộc giới Thực vật?', 'Why do fungi NOT belong to the Plant kingdom?'),
        options: [
          { text: q('Nấm không sống được trên đất ẩm', 'Fungi cannot grow on damp soil') },
          { text: q('Nấm không có diệp lục và sống dị dưỡng', 'Fungi lack chlorophyll and are heterotrophic') },
          { text: q('Nấm chưa có cấu tạo tế bào như virus', 'Fungi lack a cell structure like viruses') }
        ],
        answer: 1,
        reveal: q('Thực vật có diệp lục để tự dưỡng nhờ quang hợp, còn nấm không có diệp lục mà sống dị dưỡng bằng cách hấp thụ chất hữu cơ.',
          'Plants contain chlorophyll for photosynthesis, whereas fungi lack chlorophyll and feed heterotrophically.')
      },

      explore: {
        intro: q('Chọn từng mẫu vật bên dưới, đọc gợi ý rồi phân loại xem chúng thuộc nhóm Nguyên sinh vật hay Nấm.',
          'Select each specimen below, read its clue, and classify it as a Protist or a Fungus.'),
        widget: 'b6-protists-fungi/group-sample',
        tasks: [
          { id: 'classify-one', auto: true, text: q('Phân loại đúng ít nhất 1 mẫu vật.', 'Classify at least 1 specimen correctly.') },
          { id: 'classify-both', auto: true, text: q('Phân loại đúng ít nhất 1 Nguyên sinh vật và 1 Nấm.', 'Classify at least 1 Protist and 1 Fungus correctly.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đặc điểm của nguyên sinh vật và nấm', 'Key features of protists and fungi'),
            items: [
              {
                svg: picProtists(),
                alt: q('Ba nguyên sinh vật: trùng roi (roi bơi), trùng biến hình (chân giả), trùng giày (lông bơi).', 'Three protists: Euglena (flagellum), Amoeba (pseudopodia), Paramecium (cilia).'),
                text: q('Nguyên sinh vật đa số đơn bào nhân thực (trùng roi, trùng biến hình, trùng giày, tảo); tảo tạo oxygen dưới nước.', 'Protists are mostly single-celled eukaryotes (Euglena, Amoeba, Paramecium, algae); algae supply oxygen in water.')
              },
              {
                svg: picFungi(),
                alt: q('Ba nhóm nấm đại diện: nấm túi (nấm men), nấm đảm (nấm rơm), nấm tiếp hợp (nấm mốc).', 'Three fungal groups: sac fungi (yeast), club fungi (mushrooms), moulds.'),
                text: q('Nấm là sinh vật nhân thực dị dưỡng; gồm nấm túi, nấm đảm, nấm tiếp hợp; cộng sinh tảo tạo địa y.', 'Fungi are heterotrophic eukaryotes (unicellular or multicellular): sac fungi, club fungi, moulds; lichens pair fungi with algae.')
              },
              {
                svg: picRoles(),
                alt: q('Nấm giúp phân hủy, làm thực phẩm, dược liệu nhưng nấm mốc và nấm độc rất nguy hiểm.', 'Fungi decompose and provide food/medicine, yet moulds and wild mushrooms are dangerous.'),
                text: q('Nấm phân hủy xác sinh vật, làm thực phẩm, men bánh mì; nhưng nấm mốc tạo độc tố và nấm hoang dễ độc.', 'Fungi decompose remains, supply food and baking yeast, yet moulds make toxins and many wild mushrooms are toxic.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Cảnh báo an toàn: tuyệt đối KHÔNG tự hái, nếm hay ăn nấm lạ mọc hoang dại (kể cả nấm màu nhạt vẫn có thể rất độc); bỏ ngay lạc, bánh đã bị nấm mốc.',
              'Safety warning: NEVER pick, taste, or eat unknown wild mushrooms (even pale ones can be deadly); always discard mouldy peanuts or bread.')
          },
          {
            type: 'check',
            question: {
              id: 'b6pf-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Nguyên sinh vật và nấm có điểm chung nào về cấu tạo tế bào?',
                'What cellular feature do protists and fungi share?'),
              options: [
                { text: q('Đều là sinh vật nhân thực', 'Both are eukaryotes'), correct: true, feedback: q('Chính xác! Khác với vi khuẩn nhân sơ, cả nguyên sinh vật và nấm đều có tế bào nhân thực.', 'Correct! Unlike prokaryotic bacteria, both protists and fungi have eukaryotic cells.') },
                { text: q('Đều chưa có cấu tạo tế bào giống như virus cúm', 'Both lack a cellular structure just like flu viruses'), feedback: q('Cả nguyên sinh vật và nấm đều có tế bào nhân thực hoàn chỉnh.', 'Both protists and fungi are made of true eukaryotic cells.') },
                { text: q('Đều có lá xanh chứa diệp lục để tự quang hợp', 'Both have green chlorophyll leaves for photosynthesis'), feedback: q('Nấm không có diệp lục và không quang hợp được.', 'Fungi have no chlorophyll and cannot photosynthesise.') }
              ],
              explain: q('Cả nguyên sinh vật và nấm đều là sinh vật nhân thực.', 'Both protists and fungi are eukaryotic organisms.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6pf-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Cách nào giúp phòng bệnh kiết lị do amip lị gây ra?',
                'Which habit helps prevent amoebic dysentery caused by Entamoeba?'),
              options: [
                { text: q('Ăn chín, uống sôi và rửa tay sạch trước khi ăn', 'Eat cooked food, drink boiled water, and wash hands'), correct: true, feedback: q('Chuẩn xác! Amip lị lây qua thức ăn và nước uống nhiễm bào xác nên vệ sinh ăn uống là quan trọng nhất.', 'Spot on! Amoebic dysentery spreads through contaminated food and water, so food hygiene is key.') },
                { text: q('Hái các loại nấm mọc hoang ven rừng về nấu canh hằng ngày', 'Pick wild forest mushrooms to cook soup every day'), feedback: q('Tuyệt đối không tự hái ăn nấm lạ vì dễ ngộ độc nấm.', 'Never pick or eat wild mushrooms due to poisoning risk.') },
                { text: q('Ăn rau sống rửa sơ bằng nước ao chưa đun sôi cho tươi', 'Eat raw vegetables rinsed briefly in unboiled pond water'), feedback: q('Nước ao bẩn có thể chứa bào xác amip lị gây bệnh kiết lị.', 'Pond water may carry amoeba cysts that cause dysentery.') }
              ],
              explain: q('Phòng bệnh kiết lị bằng cách ăn chín, uống sôi và rửa tay sạch.', 'Prevent dysentery by eating cooked food, drinking boiled water, and washing hands.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ Nguyên sinh vật, Nấm và quy tắc an toàn.', 'Overview map of Protists, Fungi, and safety rules.') },
        keyPoints: [
          { svg: picProtists(), alt: q('Nguyên sinh vật.', 'Protists.'), text: q('Nguyên sinh vật đa số đơn bào nhân thực (trùng roi, tảo).', 'Protists are mostly single-celled eukaryotes (Euglena, algae).') },
          { svg: picFungi(), alt: q('Ba nhóm nấm.', 'Three fungal groups.'), text: q('Nấm là sinh vật nhân thực sống dị dưỡng (không diệp lục).', 'Fungi are heterotrophic eukaryotes without chlorophyll.') },
          { svg: picRoles(), alt: q('An toàn nấm.', 'Mushroom safety.'), text: q('Phòng sốt rét, kiết lị và tuyệt đối không ăn nấm lạ.', 'Prevent malaria, dysentery, and never eat wild mushrooms.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Xem lại 5 giới sinh vật (Bài 26) để thấy rõ vị trí của giới Nguyên sinh và giới Nấm.', 'Review the 5 kingdoms (Lesson 26) to see where Protists and Fungi fit.') },
          { lesson: 'b6-bacteria', note: q('So sánh tế bào nhân thực của nguyên sinh vật và nấm với tế bào nhân sơ của vi khuẩn (Bài 27).', 'Contrast eukaryotic protists and fungi with prokaryotic bacteria (Lesson 27).') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6pf-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Cặp ghép đúng giữa nguyên sinh vật và bộ phận di chuyển của nó là gì?',
              'Which pairing correctly matches a protist with its movement structure?'),
            options: [
              { text: q('Trùng biến hình — chân giả', 'Amoeba — pseudopodia'), correct: true, feedback: q('Đúng rồi! Trùng biến hình di chuyển bằng chân giả, trùng roi bằng roi bơi và trùng giày bằng lông bơi.', 'Right! Amoeba uses pseudopodia, Euglena uses a flagellum, and Paramecium uses cilia.') },
              { text: q('Trùng giày — bộ rễ chùm bám sâu dưới lớp bùn ao', 'Paramecium — fibrous roots anchored deep in pond mud'), feedback: q('Trùng giày là sinh vật đơn bào di chuyển bằng lông bơi.', 'Paramecium is a single-celled protist that swims with cilia.') },
              { text: q('Trùng roi xanh — đôi vây cá lớn giúp lặn dưới biển', 'Euglena — large fish fins for diving in the ocean'), feedback: q('Trùng roi xanh di chuyển nhờ roi bơi, không có vây cá.', 'Euglena moves using a flagellum, not fish fins.') },
              { text: q('Tảo lục đơn bào — đôi cánh mỏng bay trên mặt nước', 'Unicellular green alga — thin wings to fly over water'), feedback: q('Tảo lục đơn bào sống trong nước và không có cánh.', 'Unicellular green algae live in water and have no wings.') }
            ],
            explain: q('Trùng biến hình di chuyển bằng chân giả; trùng roi bằng roi bơi; trùng giày bằng lông bơi.', 'Amoeba moves with pseudopodia, Euglena with a flagellum, and Paramecium with cilia.')
          },
          {
            id: 'b6pf-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picMalaria(), alt: q('Muỗi Anophen truyền trùng sốt rét vào người; phòng bằng ngủ màn và diệt muỗi.', 'Anopheles mosquitoes spread Plasmodium; prevent with nets and mosquito control.') },
            prompt: q('Quan sát sơ đồ truyền bệnh sốt rét. Tác nhân gây bệnh và sinh vật trung gian truyền bệnh lần lượt là gì?',
              'Look at the malaria diagram. What are the disease-causing agent and the vector that spreads it, respectively?'),
            options: [
              { text: q('Trùng sốt rét và muỗi Anophen', 'Plasmodium and the Anopheles mosquito'), correct: true, feedback: q('Tuyệt vời! Trùng sốt rét (nguyên sinh vật) phá hủy hồng cầu và lây truyền qua vết đốt của muỗi Anophen.', 'Great! The protist Plasmodium destroys red blood cells and is transmitted by Anopheles mosquitoes.') },
              { text: q('Nấm mốc đen trên bánh mì ẩm và loài ruồi nhà', 'Black bread mould on damp bread and the common housefly'), feedback: q('Nấm mốc gây hỏng thức ăn, không gây bệnh sốt rét.', 'Bread mould spoils food and does not cause malaria.') },
              { text: q('Tảo lục đơn bào sống trong ao và con ốc bươu vàng', 'Unicellular green algae in ponds and the golden snail'), feedback: q('Tảo lục quang hợp cung cấp oxygen, không gây sốt rét.', 'Green algae photosynthesise oxygen and do not cause malaria.') },
              { text: q('Nấm men làm nở bánh mì và loài kiến sống trong đất', 'Baking yeast for bread dough and garden soil ants'), feedback: q('Nấm men có lợi trong làm bánh, không liên quan đến bệnh sốt rét.', 'Baking yeast is helpful for bread and unrelated to malaria.') }
            ],
            explain: q('Bệnh sốt rét do trùng sốt rét (nguyên sinh vật) gây ra và lây truyền qua muỗi Anophen.', 'Malaria is caused by Plasmodium (a protist) and spread by Anopheles mosquitoes.')
          },
          {
            id: 'b6pf-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Bình viết: "Tất cả các loài nấm đều là sinh vật đa bào có mũ nấm lớn như nấm rơm và nấm hương." Câu nào chỉ đúng chỗ sai của Bình?',
              'Binh writes: "All fungi are multicellular organisms with large caps like straw and shiitake mushrooms." Which statement spots Binh\'s error?'),
            options: [
              { text: q('Nấm có cả loài đơn bào như nấm men, không phải tất cả đều đa bào', 'Fungi also include unicellular species like yeast, not only multicellular ones'), correct: true, feedback: q('Rất tốt! Nấm gồm cả nấm đơn bào (nấm men) và nấm đa bào (nấm mốc, nấm rơm, nấm hương).', 'Well done! Fungi include both unicellular yeast and multicellular moulds and mushrooms.') },
              { text: q('Nấm hoàn toàn không có tế bào nên thuộc cùng nhóm với virus cúm', 'Fungi have no cells at all and belong in the same group as flu viruses'), feedback: q('Nấm là sinh vật nhân thực có cấu tạo tế bào rõ ràng.', 'Fungi are eukaryotes with true cells.') },
              { text: q('Nấm rơm và nấm hương thực ra là nguyên sinh vật bơi bằng lông bơi', 'Straw and shiitake mushrooms are actually protists swimming with cilia'), feedback: q('Nấm rơm và nấm hương thuộc nhóm nấm đảm trong giới Nấm.', 'Straw and shiitake mushrooms are club fungi in Kingdom Fungi.') },
              { text: q('Nấm hương có lá xanh quang hợp nên thuộc giới Thực vật có hạt', 'Shiitake mushrooms have green leaves so they belong to seed plants'), feedback: q('Nấm không có diệp lục và không thuộc giới Thực vật.', 'Fungi lack chlorophyll and are not plants.') }
            ],
            explain: q('Giới Nấm bao gồm cả nấm đơn bào (như nấm men) và nấm đa bào (như nấm mốc, nấm rơm).', 'Kingdom Fungi includes both unicellular fungi (yeast) and multicellular fungi (moulds, mushrooms).')
          },
          {
            id: 'b6pf-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong ao nuôi cá, nếu hiện tượng "tảo nở hoa" xảy ra mạnh do nước quá giàu chất thải thì điều gì có thể xảy ra với cá tôm?',
              'In a fish pond, if an "algal bloom" grows rapidly in polluted water, what can happen to fish and shrimp?'),
            options: [
              { text: q('Tảo tiết độc tố và làm suy giảm chất lượng nước khiến cá tôm chết', 'Algae release toxins and degrade water quality, killing fish and shrimp'), correct: true, feedback: q('Hoàn toàn đúng! Theo SGK, hiện tượng tảo nở hoa (thủy triều đỏ) tiết độc tố làm chết cá tôm và gây hại môi trường.', 'Exactly! Per the textbook, algal blooms (red tides) release toxins that kill fish and shrimp.') },
              { text: q('Cá tôm lập tức biến thành các loài nấm đảm mọc trên mặt nước', 'Fish and shrimp immediately transform into mushrooms growing on water'), feedback: q('Tảo nở hoa gây ngộ độc và chết cá tôm, không biến đổi loài.', 'Algal blooms poison fish and shrimp rather than changing species.') },
              { text: q('Nước ao trở nên trong vắt và ngọt sạch hơn hẳn nước uống đun sôi', 'Pond water becomes crystal clear and cleaner than boiled drinking water'), feedback: q('Ngược lại, tảo nở hoa làm nước đục bẩn, thiếu dưỡng khí và có độc tố.', 'On the contrary, algal blooms pollute water and release toxins.') },
              { text: q('Không có tác động gì vì tảo chỉ sống được ở trên sa mạc khô cằn', 'No effect because algae can only survive in dry desert sand'), feedback: q('Tảo sống chủ yếu ở môi trường nước và có thể nở hoa gây hại khi nước ô nhiễm.', 'Algae live mostly in water and can bloom harmfully in polluted waters.') }
            ],
            explain: q('Hiện tượng tảo nở hoa tiết độc tố làm chết cá tôm và gây hại môi trường nước.', 'Algal blooms release toxins that kill aquatic animals and harm water ecosystems.')
          },
          {
            id: 'b6pf-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Địa y bám trên vỏ cây hoặc tảng đá là mối quan hệ cộng sinh giữa hai nhóm sinh vật nào?',
              'Lichen growing on tree bark or rocks is a symbiotic partnership between which two groups?'),
            options: [
              { text: q('Nấm và tảo', 'Fungi and algae'), correct: true, feedback: q('Quá chuẩn! Địa y là mối quan hệ cộng sinh giữa nấm (giữ nước, muối khoáng) và tảo (quang hợp).', 'Spot on! Lichen is a symbiosis of fungi (retaining water/minerals) and algae (photosynthesising).') },
              { text: q('Virus cúm và vi khuẩn tả sống trong ruột người', 'Flu viruses and cholera bacteria living in the human gut'), feedback: q('Địa y là sự cộng sinh giữa nấm và tảo, không phải virus hay vi khuẩn tả.', 'Lichens combine fungi and algae, not viruses or cholera bacteria.') },
              { text: q('Trùng sốt rét và tế bào hồng cầu của động vật có vú', 'Malaria parasites and red blood cells of mammals'), feedback: q('Trùng sốt rét sống kí sinh gây bệnh, còn địa y là cộng sinh giữa nấm và tảo.', 'Plasmodium is a parasite, whereas lichen is a fungal-algal symbiosis.') },
              { text: q('Nấm độc mọc hoang dại và các loài sâu ăn lá rau ngoài đồng', 'Wild toxic mushrooms and caterpillars feeding on field crops'), feedback: q('Địa y là dạng cộng sinh giữa nấm và tảo.', 'Lichen is a symbiosis between fungi and algae.') }
            ],
            explain: q('Địa y là mối quan hệ cộng sinh giữa nấm và tảo.', 'Lichens are symbiotic partnerships between fungi and algae.')
          },
          {
            id: 'b6pf-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Trong nhà có gói lạc rang để ở góc ẩm xuất hiện lớp mốc xanh xám. Em nên xử lí thế nào cho an toàn?',
              'A bag of roasted peanuts in a damp corner grows grey-green mould. What is the safest action?'),
            options: [
              { text: q('Bỏ đi, không ăn vì nấm mốc sinh độc tố gây hại sức khỏe', 'Discard them, because mould produces toxins harmful to health'), correct: true, feedback: q('Chính xác! Nấm mốc trên lạc và bánh tạo độc tố có hại nên cần bỏ đi và bảo quản đồ ăn nơi khô ráo.', 'Correct! Mould on peanuts and bread produces harmful toxins, so discard it and store food dry.') },
              { text: q('Lau sạch lớp mốc bên ngoài bằng khăn khô rồi ăn tiếp bình thường', 'Wipe off the surface mould with a dry cloth and eat them normally'), feedback: q('Sợi nấm mốc và độc tố đã thấm vào trong hạt lạc, lau bên ngoài không loại bỏ được.', 'Mould threads and toxins penetrate inside; wiping the surface does not make them safe.') },
              { text: q('Đem phơi nắng một buổi rồi trộn thêm đường cho thơm ngon hơn', 'Sun-dry them for half a day and mix with sugar for better taste'), feedback: q('Phơi nắng không loại hết độc tố nấm mốc trên lạc.', 'Sun-drying does not remove fungal toxins from mouldy peanuts.') },
              { text: q('Rửa qua nước lạnh một lần để hòa tan hết mọi độc tố của nấm mốc', 'Rinse once in cold water to wash away all fungal toxins'), feedback: q('Rửa nước lạnh không làm sạch được độc tố nấm mốc đã ngấm vào thực phẩm.', 'Rinsing in cold water cannot remove toxins inside mouldy food.') }
            ],
            explain: q('Nấm mốc trên lạc, bánh sinh độc tố nguy hiểm; tuyệt đối không ăn thực phẩm đã bị mốc.', 'Mould on peanuts and bread produces dangerous toxins; never eat mouldy food.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về nguyên sinh vật và nấm để phòng bệnh sốt rét, kiết lị và giữ an toàn thực phẩm.',
          'Apply knowledge of protists and fungi to prevent malaria, dysentery, and food poisoning.'),
        figure: { svg: picSafety(), alt: q('Ba thói quen an toàn: ngủ màn phòng sốt rét, ăn chín sôi phòng kiết lị, không tự hái ăn nấm lạ.', 'Three safety habits: nets for malaria, cooked food for dysentery, never eat wild mushrooms.') },
        mission: q('Quan sát nhà bếp và nơi ngủ của gia đình, kiểm tra xem thực phẩm khô đã được đậy kín chống ẩm mốc chưa và màn ngủ có kín không.',
          'Check your kitchen and bedroom to verify dry foods are sealed against mould and mosquito nets have no holes.'),
        questions: [
          {
            id: 'b6pf-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSafety(), alt: q('Phòng bệnh sốt rét, kiết lị và tránh ngộ độc nấm lạ.', 'Preventing malaria, dysentery, and wild mushroom poisoning.') },
            prompt: q('Nhóm sinh vật nào vừa giúp phân hủy lá rụng trong rừng thành chất dinh dưỡng cho cây, vừa cung cấp nấm men làm nở bánh mì?',
              'Which group both decomposes fallen forest leaves into plant nutrients and provides yeast to leaven bread?'),
            options: [
              { text: q('Nấm', 'Fungi'), correct: true, feedback: q('Rất tinh ý! Nấm phân hủy xác sinh vật làm sạch môi trường và nấm men giúp làm bánh mì, tương, bia, rượu.', 'Smart! Fungi decompose remains to clean nature, and yeast helps bake bread and ferment foods.') },
              { text: q('Virus dạng khối và virus dạng xoắn sống kí sinh nội bào', 'Polyhedral and helical viruses living inside host cells'), feedback: q('Virus không phân hủy lá rụng và không làm nở bánh mì.', 'Viruses do not decompose leaves or leaven bread.') },
              { text: q('Các loài nguyên sinh vật gây bệnh sốt rét và kiết lị', 'Disease-causing protists responsible for malaria and dysentery'), feedback: q('Đó là các nguyên sinh vật gây bệnh, không phải nấm men hay nấm phân hủy.', 'Those are disease-causing protists, not yeast or decomposers.') },
              { text: q('Những loài thực vật có hoa lớn sống trên đỉnh núi cao', 'Large flowering plants growing on high mountain peaks'), feedback: q('Thực vật tự quang hợp, không phải tác nhân phân hủy xác lá hay men bánh mì.', 'Plants photosynthesise; fungi handle decomposition and bread leavening.') }
            ],
            explain: q('Nấm phân hủy xác sinh vật trong tự nhiên và nấm men được dùng trong sản xuất bánh mì.', 'Fungi decompose dead matter in nature and yeast is used to bake bread.')
          },
          {
            id: 'b6pf-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi đi dã ngoại sau cơn mưa, em thấy nhiều nấm lạ mọc trên thân gỗ mục — có cây màu sặc sỡ, có cây màu trắng nhạt. Cách ứng xử nào an toàn nhất?',
              'On a hike after rain, you see unfamiliar mushrooms on a rotting log — some bright, some pale white. What is the safest response?'),
            options: [
              { text: q('Không tự hái, không nếm và tuyệt đối không ăn bất kì nấm lạ nào', 'Do not pick, taste, or eat any unknown wild mushroom'), correct: true, feedback: q('Chuẩn luôn! Ngay cả nấm màu nhạt mọc hoang vẫn có thể rất độc; tuyệt đối không tự hái ăn nấm lạ.', 'Right on! Even pale wild mushrooms can be deadly; never pick, taste, or eat unknown mushrooms.') },
              { text: q('Tránh nấm sặc sỡ nhưng hái nấm màu trắng nhạt về nấu canh ăn ngay', 'Avoid bright ones but pick pale white mushrooms to cook soup'), feedback: q('Rất nguy hiểm! Nhiều loài nấm độc có màu trắng nhạt rất khó phân biệt bằng mắt thường.', 'Very dangerous! Many deadly mushrooms are pale white and look harmless.') },
              { text: q('Cắn thử một mẩu nhỏ, nếu không đắng thì hái mang về cho cả nhà ăn', 'Bite a tiny piece and bring them home if they do not taste bitter'), feedback: q('Tuyệt đối không nếm thử nấm lạ vì một lượng rất nhỏ cũng có thể gây ngộ độc nặng.', 'Never taste unknown mushrooms; even a tiny amount can cause severe poisoning.') },
              { text: q('Hái tất cả về đun thật sôi vì nhiệt độ cao luôn phá hủy hết độc tố', 'Pick all of them and boil well because heat always destroys toxins'), feedback: q('Nhiều độc tố nấm không bị phá hủy khi nấu chín thông thường.', 'Many mushroom toxins are NOT destroyed by cooking or boiling.') }
            ],
            explain: q('Nấm độc mọc hoang có thể gây tử vong kể cả loại màu nhạt; tuyệt đối không tự hái hay ăn nấm lạ.', 'Wild poisonous mushrooms can be fatal even when pale; never pick or eat unknown mushrooms.')
          },
          {
            id: 'b6pf-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Mùa mưa ẩm dễ xuất hiện nấm mốc trên thức ăn, bệnh ngoài da do nấm và muỗi Anophen. Nêu 3 việc làm cụ thể giúp gia đình phòng tránh.',
              'Damp rainy weather increases food mould, fungal skin disease, and Anopheles mosquitoes. Give 3 concrete actions to protect your family.'),
            points: [
              q('Bảo quản thực phẩm khô ráo, bỏ đồ mốc; không tự hái ăn nấm lạ', 'Store food dry, discard mouldy items; never pick or eat wild mushrooms'),
              q('Giữ vệ sinh cá nhân và nhà cửa khô thoáng để phòng bệnh nấm da', 'Keep body clean and home dry/aired to prevent fungal skin infections'),
              q('Ngủ màn, diệt muỗi và bọ gậy để phòng bệnh sốt rét', 'Sleep under nets and eliminate mosquitoes/larvae to prevent malaria')
            ],
            model: q('1) Bảo quản thực phẩm nơi khô ráo, bỏ ngay đồ đã mốc và tuyệt đối không tự hái ăn nấm lạ. 2) Giữ vệ sinh thân thể, nhà cửa thoáng sáng để phòng bệnh ngoài da do nấm. 3) Ngủ màn và diệt muỗi, bọ gậy để phòng bệnh sốt rét.',
              '1) Keep food dry, discard mouldy items, and never pick or eat unknown wild mushrooms. 2) Maintain personal hygiene and an aired, dry home to prevent fungal skin disease. 3) Sleep under nets and control mosquitoes and larvae to prevent malaria.'),
            explain: q('Phòng tác hại của nguyên sinh vật và nấm bằng ngủ màn, vệ sinh khô thoáng, bỏ đồ mốc và không ăn nấm lạ.', 'Prevent protist and fungal hazards with nets, dry hygiene, discarding mouldy food, and avoiding wild mushrooms.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-pf-pro', front: q('Đặc điểm chung của nguyên sinh vật là gì?', 'What is the general feature of protists?'), back: q('Đa số là cơ thể đơn bào, nhân thực, kích thước hiển vi (trùng roi, trùng biến hình, trùng giày, tảo đơn bào).', 'Mostly microscopic single-celled eukaryotes (Euglena, Amoeba, Paramecium, unicellular algae).'), figure: { svg: picProtists(), alt: q('Nguyên sinh vật.', 'Protists.') } },
          { id: 'r-pf-dis', front: q('Kể tên 2 bệnh do nguyên sinh vật và cách phòng tránh.', 'Name 2 protist diseases and how to prevent them.'), back: q('Sốt rét (do trùng sốt rét qua muỗi Anophen → ngủ màn, diệt muỗi) và kiết lị (do amip lị → ăn chín, uống sôi, rửa tay).', 'Malaria (Plasmodium via Anopheles → nets, mosquito control) and dysentery (cooked food, boiled water, handwashing).'), figure: { svg: picMalaria(), alt: q('Phòng bệnh sốt rét.', 'Preventing malaria.') } },
          { id: 'r-pf-fun', front: q('Vì sao nấm không thuộc giới Thực vật?', 'Why do fungi not belong to Kingdom Plantae?'), back: q('Nấm là sinh vật nhân thực nhưng không có diệp lục, không quang hợp được mà sống dị dưỡng.', 'Fungi are eukaryotes without chlorophyll; they cannot photosynthesise and are heterotrophic.'), figure: { svg: picHook(), alt: q('Nấm và cây xanh.', 'Fungi vs plants.') } },
          { id: 'r-pf-grp', front: q('Kể tên 3 nhóm nấm đại diện và khái niệm địa y.', 'Name the 3 fungal groups and define lichen.'), back: q('Nấm túi (nấm men), nấm đảm (nấm rơm, nấm hương), nấm tiếp hợp (nấm mốc). Địa y là cộng sinh giữa nấm và tảo.', 'Sac fungi (yeast), club fungi (mushrooms), moulds. Lichen is a symbiosis of fungi and algae.'), figure: { svg: picFungi(), alt: q('Ba nhóm nấm.', 'Three fungal groups.') } },
          { id: 'r-pf-safe', front: q('Quy tắc an toàn quan trọng nhất với nấm lạ và thực phẩm bị mốc là gì?', 'What is the key safety rule for wild mushrooms and mouldy food?'), back: q('Tuyệt đối không tự hái, nếm hay ăn nấm lạ mọc hoang (kể cả nấm màu nhạt); bỏ ngay thực phẩm đã bị mốc.', 'Never pick, taste, or eat unknown wild mushrooms (even pale ones); discard any mouldy food.'), figure: { svg: picSafety(), alt: q('An toàn nấm.', 'Mushroom safety.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
