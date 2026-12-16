/* b8-populations-communities - Populations and Communities (Science 8, Chapter VIII, Lessons 42-43, SGK KHTN 8 KNTT pp. 174-179).
 * Complements b8-ecosystem by teaching population traits (size, density, sex ratio, age pyramids),
 * community traits (diversity, dominant & endemic species) and scenario-based distinction.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-populations-communities/ecology-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', TEAL = '#0f766e', AMBER = '#b45309', BLUE = '#0369a1';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picLevels = pic(D.levelsSvg(null), 230);
  var picGrow = pic(D.pyramidSvg('growing'), 230);
  var picDecline = pic(D.pyramidSvg('declining'), 230);
  var picDiversity = pic(D.diversitySvg('tropical'), 235);
  var picDensity = pic(
    box(20, 26, 360, 152, BLUE, '#e0f2fe') +
    lab(200, 64, 'Mật độ = Số cá thể : Diện tích (hoặc thể tích)', 'Density = Count / Area (or volume)', BLUE, 18) +
    lab(200, 110, 'Ví dụ: 3 000 cây bắp cải / 750 m²', 'Example: 3 000 cabbages / 750 m²', INK, 18) +
    lab(200, 150, '= 4 cây / m²', '= 4 plants / m²', GREEN, 20) +
    lab(200, 208, 'Cách tính mật độ cá thể trong quần thể', 'How to calculate population density', INK, 18), 230);

  var picEcosystemLink = pic(
    box(12, 22, 108, 126, GREEN, '#dcfce7') + lab(66, 62, 'Quần thể', 'Population', GREEN, 18) + lab(66, 104, '1 loài', '1 species', INK, 18) +
    lab(132, 92, '→', '→', GREEN, 22) +
    box(144, 22, 114, 126, BLUE, '#e0f2fe') + lab(201, 62, 'Quần xã', 'Community', BLUE, 18) + lab(201, 104, 'nhiều loài', 'many species', INK, 18) +
    lab(270, 92, '→', '→', TEAL, 22) +
    box(282, 22, 106, 126, TEAL, '#ccfbf1') + lab(335, 62, 'Hệ ST', 'Ecosystem', TEAL, 18) + lab(335, 104, '+ vô sinh', '+ abiotic', INK, 18) +
    lab(200, 194, 'Quần xã đa dạng → lưới thức ăn bền vững trong hệ sinh thái', 'Diverse community → stable food web in ecosystem', INK, 18), 218);

  var picSpecial = pic(
    box(16, 26, 174, 150, GREEN, '#dcfce7') + lab(103, 66, 'Loài ưu thế', 'Dominant species', GREEN, 18) + lab(103, 108, 'Đông, mạnh', 'Abundant, active', INK, 18) + lab(103, 146, 'VD: lúa ở ruộng', 'e.g. rice in field', MUTED, 18) +
    box(210, 26, 174, 150, AMBER, '#fef3c7') + lab(297, 66, 'Loài đặc trưng', 'Endemic species', AMBER, 18) + lab(297, 108, 'Chỉ có ở nơi đó', 'Unique to 1 place', INK, 18) + lab(297, 146, 'VD: voọc Cát Bà', 'e.g. Cat Ba langur', MUTED, 18) +
    lab(200, 208, 'Hai nhóm loài tiêu biểu trong quần xã', 'Two notable species roles in a community', INK, 18), 230);

  var mapPic = pic(
    box(16, 16, 368, 56, TEAL, '#ccfbf1') + lab(200, 50, 'QUẦN THỂ VÀ QUẦN XÃ SINH VẬT', 'POPULATIONS & COMMUNITIES', TEAL, 19) +
    box(16, 88, 176, 114, GREEN, '#dcfce7') + lab(104, 126, 'Quần thể (1 loài)', 'Population (1)', GREEN, 18) + lab(104, 166, 'Mật độ, tháp tuổi', 'Density, age', INK, 18) +
    box(208, 88, 176, 114, BLUE, '#e0f2fe') + lab(296, 126, 'Quần xã (nhiều)', 'Community (many)', BLUE, 18) + lab(296, 166, 'Đa dạng, ưu thế', 'Diversity, roles', INK, 18) +
    box(16, 218, 368, 88, AMBER, '#fef3c7') + lab(200, 254, 'Không săn bắt bừa bãi, giữ môi trường sống', 'No overhunting, protect habitats', AMBER, 18) + lab(200, 286, 'Bảo vệ đa dạng sinh học trong quần xã', 'Protect community biodiversity', INK, 18), 324);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5 "Ecosystem Dynamics", CC BY-NC 4.0; words and pictures our own) */
  /* rabbit counts (illustration): bar height = 0.5 px per rabbit, baseline y = 190 */
  var RABBITS = [120, 180, 240, 150];
  var picRabbits = pic(
    lab(20, 26, 'Số thỏ rừng (minh hoạ)', 'Wild rabbits (illustration)', AMBER, 18, 'start') +
    '<line x1="34" y1="190" x2="384" y2="190" stroke="' + INK + '" stroke-width="2.5"/>' +
    RABBITS.map(function (n, i) {
      var cx = 80 + i * 85, h = n * 0.5;
      return '<rect class="bar" x="' + (cx - 25) + '" y="' + (190 - h) + '" width="50" height="' + h + '" rx="4" fill="#fbbf24" stroke="' + AMBER + '" stroke-width="2"/>' +
        lab(cx, 182 - h, String(n), String(n), INK, 18) + lab(cx, 212, 'Năm ' + (i + 1), 'Year ' + (i + 1), MUTED, 18);
    }).join(''), 240);
  /* same 3 000 plants on a field twice as wide: 80 px wide stands for 750 m², 160 px for 1 500 m² */
  var picCabbage = pic(
    '<rect class="field" x="30" y="36" width="80" height="90" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<rect class="field" x="200" y="36" width="160" height="90" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    lab(70, 88, '750 m²', '750 m²', GREEN, 18) + lab(280, 88, '1 500 m²', '1 500 m²', GREEN, 18) +
    KL.svg.arrow(122, 81, 188, 81, MUTED, 4) +
    lab(70, 160, '3 000 cây', '3 000 plants', INK, 18) + lab(280, 160, '3 000 cây', '3 000 plants', INK, 18) +
    lab(70, 206, '4 cây/m²', '4 plants/m²', BLUE, 18) + lab(280, 206, '? cây/m²', '? plants/m²', '#7c3aed', 18), 236);
  /* a river where the fish come to lay eggs; only a question about pausing fishing */
  function fish(x, y, dir) {
    var t = dir < 0 ? ' transform="translate(' + (2 * x) + ' 0) scale(-1 1)"' : '';
    return '<g class="fish"' + t + '><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="8" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>' +
      '<path d="M' + (x - 15) + ',' + y + ' l-12,-8 l0,16 z" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>' +
      '<circle cx="' + (x + 9) + '" cy="' + (y - 2) + '" r="2" fill="#0f172a"/></g>';
  }
  var picFishSeason = pic(
    '<path d="M0,70 C100,40 220,110 400,70 L400,170 C240,200 110,130 0,170 Z" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2.5"/>' +
    fish(70, 112, 1) + fish(120, 132, 1) + fish(150, 100, 1) + fish(200, 124, 1) +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle cx="' + (290 + (i % 3) * 11) + '" cy="' + (114 + Math.floor(i / 3) * 10) + '" r="5" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>'; }).join('') +
    lab(342, 132, '?', '?', '#7c3aed', 30) +
    lab(200, 30, 'Mùa cá đẻ trứng (minh hoạ)', 'Fish breeding season (illustration)', BLUE, 18) +
    lab(200, 206, 'Tạm ngừng đánh bắt?', 'Pause fishing?', INK, 18), 236);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-populations-communities',
    version: 4,
    minutes: 30,
    summary: q('Phân biệt quần thể (một loài) với quần xã (nhiều loài) qua tình huống; đọc mật độ cá thể, tháp tuổi, độ đa dạng và loài ưu thế.',
      'Distinguish populations (one species) from communities (many species) in real scenarios; read density, age pyramids, diversity and dominant species.'),

    terms: [
      { vi: 'quần thể sinh vật', en: 'population', note: q('tập hợp các cá thể cùng loài, cùng không gian, thời điểm và có khả năng sinh sản', 'individuals of one species in the same place and time that can breed') },
      { vi: 'mật độ cá thể', en: 'population density', note: q('số lượng cá thể trên một đơn vị diện tích hay thể tích', 'number of individuals per unit of area or volume') },
      { vi: 'tháp tuổi', en: 'age pyramid', note: q('biểu đồ 3 nhóm tuổi (trước sinh sản, sinh sản, sau sinh sản) cho thấy xu hướng tăng giảm', 'diagram of 3 age groups showing whether a population grows, stays steady or shrinks') },
      { vi: 'quần xã sinh vật', en: 'community', note: q('tập hợp nhiều quần thể khác loài cùng sống, gắn bó với nhau trong một khu vực', 'assemblage of different species living and interacting in one area') },
      { vi: 'loài ưu thế', en: 'dominant species', note: q('loài có số lượng nhiều, hoạt động mạnh và đóng vai trò quan trọng trong quần xã', 'abundant, active species playing a major role in a community') },
      { vi: 'loài đặc trưng', en: 'characteristic species', note: q('loài chỉ có ở một quần xã nhất định (ví dụ voọc Cát Bà)', 'species unique to one specific community (such as Cat Ba langur)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Nhận biết và bảo vệ quần xã qua vườn thanh long', en: 'Exploring and protecting communities in a farm' },
        url: 'https://www.youtube.com/watch?v=69SdKzWVftE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, kích thước và mật độ quần thể sinh vật', en: 'Population concept, size, and density basics' },
        url: 'https://www.youtube.com/watch?v=CN2f5WU0Fvc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các đặc trưng và biện pháp bảo vệ quần thể', en: 'Population traits and conservation measures' },
        url: 'https://www.youtube.com/watch?v=MaxcWpx8g5c' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quần thể và quần xã khác nhau ra sao (tiếng Anh)', 'Population vs Community in Ecology'), url: search('population vs community ecology middle school animation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trong cùng một cái ao, có đàn cá rô, đàn cá chép, bèo tấm và ếch đồng cùng sinh sống. Bạn An gọi tất cả các con cá trong ao là "một quần thể cá".',
          'In one pond live perch, carp, duckweed and frogs. An calls all the fish in the pond "one fish population".'),
        figure: { svg: picLevels, alt: q('Bên trái là quần thể gồm các cá thể cùng một loài; bên phải là quần xã gồm nhiều loài khác nhau.', 'Left: population of one species; right: community of many different species.') },
        prompt: q('Bạn An gọi tất cả các loài cá trong ao là "một quần thể" có đúng không?', 'Is An right to call all the different fish species in the pond "one population"?'),
        options: [
          { text: q('Không đúng, vì cá rô và cá chép là hai loài khác nhau', 'No, because perch and carp are two different species') },
          { text: q('Đúng, vì hễ sống chung trong một ao đều là một quần thể', 'Yes, because anything sharing one pond is one population') },
          { text: q('Đúng, vì cá rô và cá chép đều thở bằng mang dưới nước', 'Yes, because both perch and carp breathe with gills') },
          { text: q('Không đúng, vì cá sống dưới nước nên không tạo quần thể', 'No, because fish live underwater and cannot form populations') }
        ],
        answer: 0,
        reveal: q('Quần thể chỉ gồm các cá thể **cùng một loài** sống chung và sinh sản với nhau (như đàn cá chép). Nhiều loài khác nhau cùng sống trong ao tạo thành **quần xã**.',
          'A population contains individuals of **one species** living and breeding together (such as carp alone). Multiple species sharing the pond form a **community**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm đủ ba phần của mô hình: dự đoán rồi phân loại tình huống quần thể – quần xã, xem 3 kiểu tháp tuổi quần thể và so sánh độ đa dạng của 4 quần xã.',
          'Complete all three tabs: predict and classify population vs community scenarios, inspect the 3 age pyramids, and compare diversity across 4 communities.'),
        widget: 'b8-populations-communities/ecology-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Quần thể hay quần xã?**, con chọn dự đoán trước về các sinh vật trong ao.', 'In **1. Population or community?**, make your prediction about the pond organisms.') },
          { id: 'classify', auto: true, text: q('Phân loại đúng ít nhất 3/4 tình huống quần thể và quần xã.', 'Classify at least 3 of 4 population vs community scenarios correctly.') },
          { id: 'pyramids', auto: true, text: q('Ở phần **2. Tháp tuổi quần thể**, con bấm xem đủ cả 3 kiểu tháp tuổi.', 'In **2. Age pyramids**, inspect all 3 pyramid types.') },
          { id: 'diversity', auto: true, text: q('Ở phần **3. Độ đa dạng quần xã**, con bấm xem ít nhất 3 quần xã để so sánh.', 'In **3. Community diversity**, inspect at least 3 biomes to compare them.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Bài này giúp con nắm rõ điều kiện gọi đúng **quần thể**, các đặc trưng quần thể và đặc trưng **quần xã**.',
            'This lesson covers the rules for a **population**, population traits and **community** traits.') },
          { type: 'chain', title: q('Phân biệt quần thể và quần xã qua đặc điểm', 'Distinguishing populations and communities'), items: [
            { svg: picLevels, alt: q('Quần thể gồm các cá thể cùng loài; quần xã gồm nhiều quần thể khác loài.', 'A population has one species; a community has many species.'),
              text: q('**Quần thể**: **cùng 1 loài**, cùng không gian, thời điểm và có khả năng **sinh sản** tạo thế hệ mới.', '**Population**: **one species**, same place and time, able to **breed** new generations.') },
            { svg: picSpecial, alt: q('Loài ưu thế như lúa trong ruộng lúa; loài đặc trưng như voọc Cát Bà ở Vườn quốc gia Cát Bà.', 'Dominant species like rice; characteristic species like Cat Ba langur.'),
              text: q('**Quần xã**: **nhiều loài** sống chung, gắn bó nhau; có **loài ưu thế** và đôi khi có **loài đặc trưng**.', '**Community**: **many species** living together, with **dominant** and sometimes **characteristic** species.') }
          ] },
          { type: 'check', question: { id: 'b8-pc-c1', type: 'mcq', kind: 'explain',
            prompt: q('Tập hợp nào sau đây là một **quần thể sinh vật**?', 'Which of the following is a **population**?'),
            options: [
              { text: q('Tập hợp các cây thông nhựa mọc tự nhiên trên một đồi thông', 'Pine trees of one species growing naturally on one hill'), correct: true, feedback: q('Đúng rồi. Các cây thông cùng một loài, cùng không gian, thời điểm và sinh sản với nhau.', 'Right. Same species, same place and time, and able to reproduce together.') },
              { text: q('Tất cả các loài chim, sóc, sâu và cây gỗ trong một khu rừng', 'All birds, squirrels, insects and trees in one forest'), feedback: q('Có nhiều loài khác nhau cùng sống gắn bó nên đây là một quần xã sinh vật.', 'Many different species living together make a community.') },
              { text: q('Một chậu cá chép, cá trắm và ốc mới mua ngoài chợ về', 'Carp, grass carp and snails just bought in a market bucket'), feedback: q('Đây là nhiều loài khác nhau bị nhốt tạm trong chậu, không phải quần thể tự nhiên.', 'These are several species held temporarily in a bucket, not a population.') }
            ],
            explain: q('Quần thể phải hội đủ: cùng một loài, cùng không gian, cùng thời điểm và có khả năng sinh sản tạo thế hệ mới.', 'A population requires one species in the same space and time with the ability to reproduce.') } },
          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          { type: 'check', question: mcFull('b8-pc-chk-rabbit-table', 'explain', q('Số thỏ rừng trong một khu rừng (minh hoạ): năm 1 là 120 con, năm 2 là 180, năm 3 là 240, năm 4 còn 150. Số liệu này cho thấy điều gì?', 'A forest wild rabbit count (illustrative) shows 120 in year 1, 180 in year 2, 240 in year 3, and 150 in year 4. What do these numbers show?'),
            { svg: picRabbits, alt: q('Biểu đồ bốn cột số thỏ rừng minh hoạ trong một khu rừng qua bốn năm lần lượt là 120, 180, 240 và 150 con.', 'Four-bar chart of illustrative wild rabbit counts in a forest across four years: 120, 180, 240, and 150.') }, [
              [q('Kích thước quần thể biến đổi lên xuống theo thời gian, không đứng yên mãi', 'Population size rises and falls over time rather than staying fixed'), q('Đúng. Bảng cho thấy số thỏ tăng từ 120 lên 240 rồi giảm còn 150; sự thay đổi này có thể do thức ăn, thời tiết hoặc các loài khác.', 'Right. The count rises from 120 to 240 then drops to 150; such changes may depend on food, weather, or other species.')],
              [q('Số cá thể quần thể chỉ tăng liên tục, không bao giờ giảm', 'Population numbers can only increase steadily and never decrease'), q('Bảng số liệu cho thấy từ năm 3 sang năm 4 số lượng thỏ giảm từ 240 xuống 150 con, nên quần thể không chỉ tăng một chiều.', 'The data show rabbits falling from 240 in year 3 to 150 in year 4, so numbers do not only increase.')],
              [q('Số thỏ năm 4 nhiều hơn năm 3 vì năm 4 là năm sau cùng', 'Year 4 has more rabbits than year 3 because year 4 comes last'), q('Đọc lại cột năm 3 và năm 4: năm 3 có 240 con, còn năm 4 chỉ còn 150 con, tức là giảm đi 90 con.', 'Check years 3 and 4 again: year 3 has 240 rabbits while year 4 has only 150, a drop of 90.')]
            ], q('Số liệu qua 4 năm cho thấy kích thước quần thể luôn biến đổi lên xuống theo thời gian (có thể do thức ăn, thời tiết hay kẻ thù).', 'Counts over 4 years show that population size shifts up and down over time (possibly due to food, weather, or predators).')) },
          { type: 'chain', title: q('Mật độ cá thể và tháp tuổi của quần thể', 'Population density and age pyramids'), items: [
            { svg: picDensity, alt: q('Công thức mật độ bằng số cá thể chia diện tích hoặc thể tích, ví dụ 3 000 cây chia 750 mét vuông bằng 4 cây trên mét vuông.', 'Density formula: count divided by area or volume, e.g. 3 000 plants / 750 m² = 4 plants/m².'),
              text: q('**Mật độ** là số cá thể trên 1 đơn vị diện tích/thể tích; loài cơ thể nhỏ thường có kích thước quần thể lớn.', '**Density** is individuals per unit area/volume; smaller organisms usually form larger populations.') },
            { svg: picGrow, alt: q('Tháp tuổi phát triển có đáy rộng (nhóm trước sinh sản nhiều).', 'Growing age pyramid has a wide pre-reproductive base.'),
              text: q('**Tháp phát triển** (đáy rộng → tăng), **tháp ổn định** (đáy vừa), **tháp suy thoái** (đáy hẹp → giảm).', '**Growing** (wide base → rises), **stable** (even base), **declining** (narrow base → shrinks).') }
          ] },
          { type: 'check', question: { id: 'b8-pc-c2', type: 'mcq', kind: 'explain',
            prompt: q('Một quần thể có tháp tuổi đáy rất hẹp (nhóm trước sinh sản ít hơn hẳn nhóm sinh sản). Quần thể này có xu hướng gì?', 'A population has an age pyramid with a very narrow base (far fewer young than breeding adults). What is its trend?'),
            options: [
              { text: q('Đang tăng nhanh về số lượng cá thể trong các năm tới', 'Growing rapidly in numbers over the coming years'), feedback: q('Đáy rộng (nhiều cá thể non) mới báo hiệu quần thể đang phát triển mạnh.', 'A wide base with many young signals a growing population.') },
              { text: q('Đang suy thoái, số lượng cá thể có nguy cơ giảm dần', 'Declining, with total numbers likely to shrink over time'), correct: true, feedback: q('Đúng rồi. Ít cá thể trước sinh sản đồng nghĩa ít thế hệ kế tiếp nên đây là tháp suy thoái.', 'Right. Few young individuals means fewer future breeders—a declining pyramid.') },
              { text: q('Luôn giữ nguyên số lượng cá thể không bao giờ thay đổi', 'Staying at the exact same size forever without change'), feedback: q('Chỉ tháp ổn định (nhóm trước sinh sản xấp xỉ nhóm sinh sản) mới giữ số lượng ổn định.', 'Only a stable pyramid keeps population size steady.') }
            ],
            explain: q('Tháp suy thoái có nhóm tuổi trước sinh sản nhỏ hơn nhóm sinh sản nên số lượng cá thể giảm dần.', 'A declining pyramid has fewer pre-reproductive than reproductive individuals, so numbers drop.') } },
          { type: 'chain', title: q('Độ đa dạng và loài tiêu biểu của quần xã', 'Community diversity and notable species'), items: [
            { svg: picDiversity, alt: q('So sánh độ đa dạng giảm dần: rừng nhiệt đới, rừng ôn đới, đồng cỏ, sa mạc.', 'Diversity ranked from highest to lowest: tropical forest, temperate forest, grassland, desert.'),
              text: q('Quần xã càng nhiều loài và nhiều cá thể mỗi loài thì **độ đa dạng** càng cao (**rừng nhiệt đới** cao nhất).', 'More species and individuals mean higher **diversity** (**tropical forests** rank highest).') },
            { svg: picDecline, alt: q('Tháp tuổi suy thoái cảnh báo quần thể có nguy cơ thu hẹp nếu không bảo vệ.', 'Declining pyramid warns a population may shrink if unprotected.'),
              text: q('Bảo vệ nơi ở, tránh khai thác quá mức giúp giữ vững quần thể và **đa dạng sinh học** quần xã.', 'Protecting habitats and avoiding overharvesting keeps populations and **biodiversity** healthy.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Quần thể nào cũng có hàng triệu cá thể."** Không đúng. Kích thước quần thể phụ thuộc kích thước cơ thể và môi trường: voi trong rừng chỉ vài chục con, còn chuột hay vi khuẩn rất đông.',
            '**"Every population has millions of individuals."** Not true. Size depends on body size and habitat: forest elephants may number dozens, whereas mice or microbes number thousands or millions.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ tóm tắt Quần thể và quần xã sinh vật.', 'Summary map of Populations and Communities.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLevels, alt: q('Quần thể 1 loài, quần xã nhiều loài.', 'Population 1 species, community many.'), text: q('Quần thể gồm 1 loài; quần xã gồm nhiều loài sống chung.', 'Populations have 1 species; communities have many.') },
          { svg: picDensity, alt: q('Công thức mật độ cá thể.', 'Population density formula.'), text: q('Mật độ = số cá thể chia diện tích hoặc thể tích.', 'Density = individuals divided by area or volume.') },
          { svg: picGrow, alt: q('Ba kiểu tháp tuổi.', 'Three age pyramid types.'), text: q('Tháp tuổi cho biết quần thể tăng, ổn định hay giảm.', 'Age pyramids show growing, stable or declining trends.') },
          { svg: picDiversity, alt: q('Độ đa dạng quần xã.', 'Community diversity.'), text: q('Rừng nhiệt đới đa dạng cao nhất; sa mạc thấp nhất.', 'Tropical forests are most diverse; deserts least.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Quần xã sinh vật kết hợp với sinh cảnh (nhân tố vô sinh) tạo thành hệ sinh thái hoàn chỉnh.', 'A community combined with its abiotic habitat forms a complete ecosystem.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-pc-p1', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi ví dụ sau vào đúng nhóm **Quần thể** hoặc **Quần xã**.', 'Sort each example into **Population** or **Community**.'),
            buckets: [
              { id: 'pop', label: q('Quần thể', 'Population') },
              { id: 'comm', label: q('Quần xã', 'Community') }
            ],
            items: [
              { text: q('Đàn cò trắng làm tổ trong một vườn cò', 'White egrets nesting in one heronry'), bucket: 'pop', feedback: q('Cùng một loài cò trắng, sống chung và sinh sản tại vườn cò → quần thể.', 'One egret species living and breeding together → population.') },
              { text: q('Các loài cá, tôm, cua và rong trong một đầm phá', 'Fish, shrimp, crabs and seaweed in a lagoon'), bucket: 'comm', feedback: q('Nhiều loài khác nhau sống chung và gắn bó → quần xã.', 'Many different species living together → community.') },
              { text: q('Các cây lim xanh mọc trong một khu rừng', 'Green ironwood trees in one forest'), bucket: 'pop', feedback: q('Cùng một loài lim xanh trong một khu rừng → quần thể.', 'One tree species in the same forest → population.') },
              { text: q('Cây ngập mặn, còng gió, chim và cá thòi lòi ở bãi bồi', 'Mangroves, crabs, birds and mudskippers on a mudflat'), bucket: 'comm', feedback: q('Nhiều quần thể khác loài cùng tồn tại → quần xã.', 'Multiple species living together → community.') }
            ],
            explain: q('Cùng một loài, cùng nơi sống và sinh sản tạo thành quần thể; nhiều loài cùng sống gắn bó tạo thành quần xã.', 'One breeding species in one place is a population; multiple interacting species form a community.') },

          { id: 'b8-pc-p2', type: 'numeric', kind: 'compute',
            prompt: q('Một mảnh ruộng rộng 750 m² trồng 3 000 cây bắp cải. Tính mật độ cây bắp cải (cây/m²).', 'A 750 m² field holds 3 000 cabbage plants. Calculate the population density (plants/m²).'),
            answer: 4, tolerance: 0,
            commonErrors: [
              { value: 0.25, feedback: q('Con đang lấy diện tích chia cho số cây rồi. Mật độ = số cá thể chia cho diện tích.', 'You divided area by count. Density = individuals divided by area.') }
            ],
            wrongFeedback: q('Lấy số cá thể (3 000) chia cho diện tích không gian phân bố (750 m²).', 'Divide the number of plants (3 000) by the field area (750 m²).'),
            explain: q('Mật độ = 3 000 : 750 = 4 cây/m².', 'Density = 3 000 / 750 = 4 plants/m².') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-pc-whatif-cabbage-area', 'what-if', q('Vẫn trồng 3 000 cây bắp cải như bài trước, nhưng mở rộng mảnh ruộng từ 750 m² lên 1 500 m². Mật độ cây bắp cải mới là bao nhiêu?', 'Keep the same 3 000 cabbage plants as before, but double the field area from 750 m² to 1 500 m². What is the new population density?'),
            { svg: picCabbage, alt: q('So sánh hai mảnh ruộng cùng trồng 3 000 cây bắp cải: ruộng 750 mét vuông có mật độ 4 cây trên mét vuông, ruộng 1 500 mét vuông có dấu hỏi mật độ.', 'Comparison of two fields each with 3 000 cabbages: 750 m² at 4 plants/m² versus 1 500 m² with density marked ?.') }, [
              [q('2 cây/m²', '2 plants/m²'), q('Đúng. Mật độ = số cá thể chia diện tích = 3 000 : 1 500 = 2 cây/m². Khi diện tích tăng gấp đôi mà số cây giữ nguyên, mật độ giảm một nửa.', 'Right. Density = individuals divided by area = 3 000 / 1 500 = 2 plants/m². Doubling area with the same count halves density.')],
              [q('4 cây/m²', '4 plants/m²'), q('4 cây/m² là mật độ cũ trên ruộng 750 m². Nay ruộng rộng gấp đôi (1 500 m²) với cùng 3 000 cây nên mật độ giảm xuống còn 2 cây/m².', '4 plants/m² was the old density on 750 m². With twice the area (1 500 m²) and the same 3 000 plants, density drops to 2 plants/m².')],
              [q('0,5 cây/m²', '0.5 plants/m²'), q('Con đã lấy diện tích (1 500) chia cho số cây (3 000). Cần lấy số cây chia cho diện tích: 3 000 : 1 500 = 2 cây/m².', 'You divided area (1 500) by plant count (3 000). Divide count by area instead: 3 000 / 1 500 = 2 plants/m².')]
            ], q('Mật độ quần thể = số cá thể : diện tích = 3 000 : 1 500 = 2 cây/m²; diện tích gấp đôi thì mật độ giảm một nửa.', 'Population density = individuals / area = 3 000 / 1 500 = 2 plants/m²; doubling the area halves the density.')),

          { id: 'b8-pc-p3', type: 'order', kind: 'explain',
            prompt: q('Xếp 4 quần xã sau theo thứ tự **độ đa dạng giảm dần** (từ cao nhất đến thấp nhất).', 'Order these 4 communities from **highest to lowest diversity**.'),
            items: [
              { text: q('Rừng nhiệt đới', 'Tropical forest') },
              { text: q('Rừng ôn đới', 'Temperate forest') },
              { text: q('Đồng cỏ', 'Grassland') },
              { text: q('Sa mạc', 'Desert') }
            ],
            wrongFeedback: q('Nơi càng ấm ẩm, giàu nguồn sống thì độ đa dạng càng cao: bắt đầu từ rừng nhiệt đới và kết thúc ở sa mạc.', 'Warmer, wetter habitats with rich food support more species: start with tropical forest and end with desert.'),
            explain: q('Độ đa dạng giảm dần: rừng nhiệt đới > rừng ôn đới > đồng cỏ > sa mạc.', 'Diversity decreases from tropical forest > temperate forest > grassland > desert.') },

          { id: 'b8-pc-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói: "Voi to lớn hơn chuột nên trong cùng một khu rừng, kích thước quần thể voi luôn lớn hơn quần thể chuột." Hà nhầm ở đâu?', 'Ha says: "Elephants are bigger than mice, so in one forest the elephant population is always larger." Where is Ha wrong?'),
            options: [
              { text: q('Kích thước là số cá thể; loài nhỏ thường đông hơn', 'Size means individual count; small species outnumber large ones'), correct: true, feedback: q('Đúng rồi. Loài nhỏ cần ít thức ăn hơn và sinh sản nhanh nên số cá thể thường nhiều hơn rất nhiều.', 'Right. Smaller animals need less food and breed faster, so their population counts are much larger.') },
              { text: q('Voi và chuột không bao giờ sống chung trong cùng một khu rừng nhiệt đới', 'Elephants and mice never live in the same tropical forest'), feedback: q('Cả voi và chuột đều có thể sống trong cùng một khu rừng (như Hình 42.2 SGK).', 'Both elephants and mice can inhabit the same forest.') },
              { text: q('Chỉ động vật ăn thịt mới được tính kích thước quần thể trong rừng', 'Only carnivores are counted when measuring population size'), feedback: q('Mọi quần thể sinh vật đều có kích thước quần thể.', 'Every population has a population size.') }
            ],
            explain: q('Kích thước quần thể là số lượng cá thể; loài cơ thể nhỏ (như chuột) thường có số lượng lớn hơn nhiều loài cơ thể to (như voi).', 'Population size is the count of individuals; small-bodied species (mice) normally have far more individuals than large ones (elephants).') },

          { id: 'b8-pc-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một đàn chim quý hiếm bị săn bắt quá mức làm số cá thể giảm xuống rất thấp, điều gì dễ xảy ra với quần thể này?', 'If overhunting pushes a rare bird population down to very few individuals, what is likely to happen?'),
            options: [
              { text: q('Khó gặp nhau sinh sản, giảm hỗ trợ nhau và có nguy cơ suy thoái', 'Harder to find mates, less group support and risk of decline'), correct: true, feedback: q('Đúng rồi. Quần thể quá ít cá thể sẽ giảm khả năng sinh sản và dễ bị diệt vong.', 'Right. Too few individuals lowers breeding success and raises extinction risk.') },
              { text: q('Các cá thể tự biến thành loài khác để lập quần xã mới ngay lập tức', 'Individuals instantly turn into a different species to form a new community'), feedback: q('Cá thể không thể tự biến thành loài khác.', 'Individuals cannot turn into another species.') },
              { text: q('Mật độ cá thể tự động tăng gấp đôi mà không cần sinh sản thêm', 'Population density doubles automatically without breeding'), feedback: q('Số cá thể giảm trên cùng diện tích thì mật độ giảm chứ không tăng.', 'Fewer individuals in the same area lowers density rather than raising it.') }
            ],
            explain: q('Khi kích thước quần thể xuống dưới mức tối thiểu, khả năng gặp gỡ sinh sản giảm mạnh khiến quần thể dễ suy thoái.', 'When population size drops too low, mating and group protection suffer, risking collapse.') },

          { id: 'b8-pc-p6', type: 'mcq', kind: 'explain',
            prompt: q('Trong quần xã ruộng lúa, cây lúa có số lượng rất lớn và đóng vai trò chủ chốt. Cây lúa được gọi là gì?', 'In a rice-field community, rice plants are abundant and play the key role. What is rice called?'),
            options: [
              { text: q('Loài ưu thế của quần xã ruộng lúa', 'The dominant species of the rice-field community'), correct: true, feedback: q('Đúng rồi. Loài có số lượng nhiều, hoạt động mạnh và vai trò quan trọng gọi là loài ưu thế.', 'Right. An abundant, influential species is the dominant species.') },
              { text: q('Loài đặc trưng chỉ tồn tại duy nhất ở một thửa ruộng', 'An endemic species found in only one single field'), feedback: q('Lúa được trồng ở rất nhiều nơi, không phải loài chỉ có ở một địa điểm duy nhất.', 'Rice grows in many places, so it is not endemic to one single spot.') },
              { text: q('Nhân tố vô sinh của sinh cảnh ruộng lúa', 'An abiotic factor of the rice-field habitat'), feedback: q('Cây lúa là sinh vật sống (nhân tố hữu sinh), không phải nhân tố vô sinh.', 'Rice is a living organism (biotic), not an abiotic factor.') }
            ],
            explain: q('Loài ưu thế là loài có số lượng nhiều, hoạt động mạnh và ảnh hưởng lớn tới quần xã (như lúa trong ruộng lúa).', 'A dominant species has high numbers and strong influence in its community (such as rice in a paddy).') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về mật độ, loài đặc trưng và quần xã vào thực tế sản xuất và bảo tồn.',
          'Apply population density, characteristic species and community ideas to farming and conservation.'),
        figure: { svg: picSpecial, alt: q('Loài ưu thế và loài đặc trưng trong quần xã.', 'Dominant and characteristic species in a community.') },
        questions: [
          { id: 'b8-pc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Người nuôi cá chép trong ao luôn tính toán mật độ thả cá vừa phải thay vì thả thật dày vì lí do nào?', 'Why do fish farmers choose a moderate stocking density for carp instead of crowding the pond?'),
            options: [
              { text: q('Thả quá dày gây thiếu thức ăn, thiếu oxygen và dịch bệnh', 'Overcrowding causes hunger, low oxygen and disease'), correct: true, feedback: q('Đúng rồi. Mật độ quá cao vượt sức chứa môi trường khiến cá chậm lớn và dễ chết.', 'Right. Excessive density exceeds habitat capacity, slowing growth and spreading disease.') },
              { text: q('Thả thưa để cá chép tự đổi thành nhiều loài cá khác nhau', 'Sparse stocking makes carp turn into several different species'), feedback: q('Cá chép vẫn luôn là loài cá chép dù thả dày hay thưa.', 'Carp remain carp regardless of stocking density.') },
              { text: q('Thả quá dày sẽ làm mật độ cá trong ao giảm xuống gần bằng 0', 'Crowding makes the pond density drop close to zero'), feedback: q('Thả nhiều cá trên cùng thể tích nước làm mật độ tăng cao chứ không giảm.', 'More fish in the same volume increases density.') }
            ],
            explain: q('Giữ mật độ phù hợp giúp các cá thể đủ thức ăn, oxygen và không gian sống, đạt năng suất cao.', 'Keeping density suitable ensures enough food, oxygen and space for healthy growth.') },

          { id: 'b8-pc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Voọc Cát Bà chỉ có tự nhiên ở Vườn quốc gia Cát Bà. Khi phân tích quần xã rừng Cát Bà, voọc Cát Bà là gì?', 'The Cat Ba langur lives naturally only in Cat Ba National Park. In that forest community, what is it?'),
            options: [
              { text: q('Loài đặc trưng cần được ưu tiên bảo vệ nghiêm ngặt', 'A characteristic (endemic) species needing strict protection'), correct: true, feedback: q('Đúng rồi. Loài chỉ có ở một quần xã nhất định là loài đặc trưng; nếu mất đi sẽ tuyệt chủng.', 'Right. A species unique to one community is a characteristic species; losing it means extinction.') },
              { text: q('Loài ưu thế đông nhất vượt xa mọi loài cây cối trong rừng', 'The dominant species outnumbering every tree in the forest'), feedback: q('Voọc Cát Bà có số lượng rất ít và quý hiếm, không phải loài đông nhất.', 'Cat Ba langurs are very rare, not the most numerous species.') },
              { text: q('Một quần xã sinh vật hoàn chỉnh không cần cây rừng', 'A complete community that needs no forest trees'), feedback: q('Một đàn voọc cùng loài là một quần thể, và chúng phụ thuộc chặt chẽ vào rừng cây.', 'Langurs alone form one population that depends closely on the forest.') }
            ],
            explain: q('Voọc Cát Bà là loài đặc trưng của Vườn quốc gia Cát Bà, có giá trị bảo tồn đa dạng sinh học rất cao.', 'The Cat Ba langur is a characteristic species of Cat Ba National Park with high conservation value.') },

          { id: 'b8-pc-a3', type: 'mcq', kind: 'connect',
            figure: { svg: picEcosystemLink, alt: q('Sơ đồ nối cấp tổ chức: quần thể (1 loài) hợp thành quần xã (nhiều loài), kết hợp sinh cảnh vô sinh tạo hệ sinh thái có lưới thức ăn bền vững.', 'Bridge diagram: populations (1 species) form a community (many species), which with abiotic habitat forms an ecosystem with a stable food web.') },
            prompt: q('Nhìn sơ đồ nối quần thể – quần xã – hệ sinh thái. Tại sao giữ nhiều loài cây, chim và côn trùng lại giúp rừng bền vững hơn chỉ trồng 1 loài cây?', 'Look at the population–community–ecosystem diagram. Why does keeping many tree, bird and insect species keep a forest more stable than planting 1 tree species?'),
            options: [
              { text: q('Đa dạng loài cao giúp quần xã ổn định hơn', 'Higher species diversity makes a community more stable'), correct: true, feedback: q('Đúng rồi. Độ đa dạng cao giúp quần xã chống chịu tốt hơn trước sâu bệnh và biến đổi môi trường.', 'Right. High diversity helps a community resist pests and environmental shifts.') },
              { text: q('Rừng chỉ có 1 loài cây thì không thể có ánh sáng mặt trời chiếu xuống', 'A single-species forest cannot receive any sunlight'), feedback: q('Ánh sáng mặt trời là nhân tố vô sinh, không phụ thuộc số loài cây.', 'Sunlight is an abiotic factor independent of tree species count.') },
              { text: q('Trồng 1 loài cây sẽ làm đất biến mất hoàn toàn sau một tuần', 'Planting one tree species makes soil disappear in a week'), feedback: q('Đất không biến mất sau một tuần, nhưng rừng đơn loài kém đa dạng và dễ bị sâu bệnh phá huỷ.', 'Soil does not vanish in a week, but a monoculture is fragile against pests.') }
            ],
            explain: q('Đa dạng loài cao giúp lưới thức ăn phong phú, quần xã ổn định và hạn chế bùng phát dịch hại.', 'High species diversity enriches food webs, stabilizes the community and curbs pest outbreaks.') },

          { id: 'b8-pc-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Một khu rừng lim xanh rộng 15 ha có 11 250 cây lim xanh. Biện pháp nào giúp bảo vệ quần thể lim xanh này bền vững?', 'A 15 ha forest holds 11 250 ironwood trees. Which measure best protects this population sustainably?'),
            options: [
              { text: q('Giữ rừng, chống chặt phá và trồng thêm cây non', 'Protect habitat, stop logging and plant saplings'), correct: true, feedback: q('Đúng rồi. Giữ môi trường sống và bổ sung nhóm tuổi trước sinh sản giúp quần thể phát triển bền vững.', 'Right. Protecting habitat and adding young trees sustains the population.') },
              { text: q('Chặt hết toàn bộ cây lớn trong một năm rồi bỏ trống đất rừng', 'Cut down all mature trees in one year and leave the land bare'), feedback: q('Khai thác kiệt quệ làm quần thể suy thoái nặng và gây xói mòn đất.', 'Clear-cutting collapses the population and erodes soil.') },
              { text: q('Chỉ nhổ hết cây con dưới tán để rừng nhìn thoáng đãng hơn', 'Pull up all young saplings under the canopy to look tidy'), feedback: q('Loại bỏ nhóm tuổi trước sinh sản sẽ đẩy quần thể vào tháp suy thoái.', 'Removing pre-reproductive saplings pushes the population into decline.') }
            ],
            explain: q('Bảo vệ nơi ở, khai thác hợp lí và duy trì nhóm tuổi trước sinh sản là chìa khoá bảo vệ quần thể.', 'Habitat protection, sustainable use and healthy young age groups keep populations thriving.') },
          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-pc-apply-fish-season', 'real-world', q('Ở một con sông (minh hoạ), đàn cá về đẻ trứng vào một mùa trong năm. Vì sao nên tạm ngừng đánh bắt cá đúng vào mùa sinh sản này?', 'In a river (illustrative), a fish population spawns during one season each year. Why should fishing pause specifically during this breeding season?'),
            { svg: picFishSeason, alt: q('Đoạn sông minh hoạ có đàn cá bơi về vùng đẻ trứng kèm câu hỏi về việc tạm ngừng đánh bắt.', 'Illustrative river section with spawning fish and a question about pausing fishing.') }, [
              [q('Giữ cá bố mẹ tạo thế hệ con, tránh quần thể suy giảm mạnh', 'Keeps adult fish to produce offspring and avoid sharp population decline'), q('Đúng. Nếu đánh bắt ráo riết đúng lúc cá đẻ trứng, quần thể mất cả cá trưởng thành lẫn thế hệ cá con nên kích thước quần thể sẽ tụt giảm nghiêm trọng.', 'Right. Heavy fishing during spawning removes both adults and the next generation, causing population size to drop sharply.')],
              [q('Cá đẻ nhiều trứng nên bắt bao nhiêu cũng không sao', 'Fish lay so many eggs that catching any number causes no harm'), q('Tuy cá đẻ nhiều trứng nhưng tỉ lệ sống sót của cá con không cao; nếu bắt mất cá bố mẹ trước khi đẻ, quần thể vẫn suy giảm nhanh.', 'Although fish lay many eggs, few fry survive; catching adults before they spawn still shrinks the population quickly.')],
              [q('Chỉ cần thả cá giống, không cần ngừng bắt vào mùa đẻ trứng', 'Just release baby fish; there is no need to pause fishing while they spawn'), q('Thả cá giống chỉ bổ sung một phần, còn bảo vệ cá bố mẹ tự sinh sản mới giúp quần thể phục hồi bền vững và giữ cân bằng.', 'Releasing fry helps only partly; protecting breeding adults is essential for sustainable recovery of the population.')]
            ], q('Bảo vệ sinh vật vào mùa sinh sản giúp quần thể luôn có thế hệ mới bổ sung, không bị suy giảm.', 'Protecting species during breeding season ensures new offspring replenish the population so it does not decline.'))
        ],
        mission: q('Con thử quan sát một bồn hoa hoặc công viên gần nhà: chỉ ra 1 ví dụ về quần thể (nhiều cá thể cùng 1 loài) và 1 ví dụ về quần xã (nhiều loài cùng sống ở đó).',
          'Observe a nearby garden or park: name 1 example of a population (same species) and 1 example of a community (multiple species living together).')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'pop-def', front: q('Quần thể sinh vật là gì?', 'What is a biological population?'),
            back: q('Tập hợp các cá thể cùng loài, sống trong một không gian, thời điểm nhất định và có khả năng sinh sản tạo thế hệ mới.', 'Individuals of one species living in the same space and time that can reproduce to form new generations.'),
            figure: { svg: picLevels, alt: q('Quần thể và quần xã.', 'Population and community.') } },
          { id: 'pop-density', front: q('Mật độ cá thể trong quần thể được tính như thế nào?', 'How is population density calculated?'),
            back: q('Mật độ = số lượng cá thể chia cho một đơn vị diện tích hoặc thể tích (ví dụ: 3 000 cây / 750 m² = 4 cây/m²).', 'Density = number of individuals divided by area or volume (e.g., 3 000 plants / 750 m² = 4 plants/m²).'),
            figure: { svg: picDensity, alt: q('Công thức mật độ cá thể.', 'Density formula.') } },
          { id: 'age-pyramids', front: q('Ba kiểu tháp tuổi của quần thể là gì?', 'What are the three age pyramid types?'),
            back: q('Tháp phát triển (đáy rộng, tăng), tháp ổn định (đáy vừa, giữ mức) và tháp suy thoái (đáy hẹp, giảm).', 'Growing (wide base, increasing), stable (even base) and declining (narrow base, shrinking).'),
            figure: { svg: picGrow, alt: q('Tháp tuổi phát triển.', 'Growing age pyramid.') } },
          { id: 'comm-def', front: q('Quần xã sinh vật khác quần thể ở điểm nào?', 'How does a community differ from a population?'),
            back: q('Quần xã gồm nhiều quần thể thuộc nhiều loài khác nhau cùng sống và gắn bó trong một khu vực.', 'A community consists of multiple populations of different species living and interacting in one area.') },
          { id: 'dominant-endemic', front: q('Phân biệt loài ưu thế và loài đặc trưng trong quần xã.', 'Distinguish dominant species from characteristic species.'),
            back: q('Loài ưu thế đông và ảnh hưởng lớn (lúa ở ruộng lúa); loài đặc trưng chỉ có ở một quần xã nhất định (voọc Cát Bà).', 'Dominant species are abundant and influential (rice); characteristic species exist only in one community (Cat Ba langur).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-populations-communities", [
 {
  "q": "b8-pc-p2",
  "img": "cabbage-farm-rows",
  "h": 225,
  "alt": {
   "vi": "Một mảnh ruộng rau ở Việt Nam trồng thẳng hàng những cây bắp cải xanh tròn tươi tốt trên nền đất tối màu dưới nắng.",
   "en": "A sunlit Vietnamese farm field planted with neat rows of fresh round green cabbages in dark soil."
  }
 },
 {
  "q": "b8-pc-p6",
  "img": "lush-rice-field",
  "h": 225,
  "alt": {
   "vi": "Một cánh đồng lúa xanh rộng mênh mông ở Việt Nam với dày đặc những khóm lúa cao trải dài tới chân trời.",
   "en": "A vast green Vietnamese rice paddy field filled densely with tall swaying rice stalks stretching to the horizon."
  }
 },
 {
  "q": "b8-pc-a1",
  "img": "carp-fish-pond",
  "h": 225,
  "alt": {
   "vi": "Một ao nuôi cá nước ngọt yên tĩnh ở Việt Nam có bốn con cá chép màu bạc bơi gần mặt nước gợn sóng.",
   "en": "A quiet freshwater farm pond in Vietnam with four silver carp swimming near the rippled water surface."
  }
 },
 {
  "q": "b8-pc-a2",
  "img": "cat-ba-langur",
  "h": 225,
  "alt": {
   "vi": "Một con voọc Cát Bà đầu lông vàng thân đen đang ngồi yên trên cành cây xanh bên vách núi đá vôi ở Việt Nam.",
   "en": "A single golden-headed Cat Ba langur with black fur perched on a leafy branch beside limestone cliffs in Vietnam."
  }
 },
 {
  "q": "b8-pc-a4",
  "img": "ironwood-forest-trees",
  "h": 225,
  "alt": {
   "vi": "Một khu rừng lim xanh yên bình ở Việt Nam với nhiều thân cây gỗ thẳng cao và cây non mọc dưới tán lá.",
   "en": "A sunlit Vietnamese forest of tall straight green ironwood trees with sturdy trunks and young saplings on the forest floor."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
