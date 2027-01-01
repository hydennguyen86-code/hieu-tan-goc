/* s3-local-production: Hoạt động sản xuất nông nghiệp, thủ công và công nghiệp (TNXH 3 · Bài 9–10).
 * Grade 3, science, HK I. Visual-first SVG + where-from widget.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;
  var D = KL.widgets['s3-local-production/where-from'].draw;

  function b(vi, en) { return { vi: vi, en: en }; }
  function term(vi, en, noteVi, noteEn) { return { vi: vi, en: en, note: b(noteVi, noteEn) }; }
  var GREEN = '#15803d', AMBER = '#b45309', BLUE = '#1d4ed8';

  /* Bilingual label like KL.svg.t, but English is 18 and the lines are 1.15 x font size apart. vi may be an array of lines. */
  function label(x, y, vi, en, opts) {
    var size = opts.size, step = Math.ceil(size * 1.15), rows = Array.isArray(vi) ? vi : [vi];
    var at = ' x="' + x + '" text-anchor="' + opts.anchor + '" fill="' + opts.fill + '" font-weight="' + opts.weight + '"';
    var body = rows.length === 1 ? rows[0] : rows.map(function (line, i) {
      return '<tspan x="' + x + '"' + (i ? ' dy="' + step + '"' : '') + '>' + line + '</tspan>';
    }).join('');
    return '<g class="bi-svg"><text class="vi"' + at + ' y="' + y + '" font-size="' + size + '">' + body + '</text>' +
      '<text class="en"' + at + ' y="' + (y + step * rows.length) + '" font-size="18">' + en + '</text></g>';
  }

  /* --- SVG figures (400-wide card, font-size >= 22 for vi, 18 for en) --- */
  function figHookMeal() {
    var inner =
      '<rect x="12" y="12" width="376" height="296" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
      D.g(68, 62, 0.95, D.riceIcon()) +
      '<path d="M116,62 L166,62" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,62 160,55 160,69" fill="#64748b"/>' +
      '<rect x="182" y="28" width="192" height="68" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
      label(278, 58, 'Từ đâu ra?', 'Where from?', { size: 22, weight: 800, fill: '#334155', anchor: 'middle' }) +
      D.g(68, 158, 0.95, D.basketIcon()) +
      '<path d="M116,158 L166,158" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,158 160,151 160,165" fill="#64748b"/>' +
      '<rect x="182" y="124" width="192" height="68" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
      label(278, 154, 'Từ đâu ra?', 'Where from?', { size: 22, weight: 800, fill: '#334155', anchor: 'middle' }) +
      D.g(68, 254, 0.95, D.fanIcon()) +
      '<path d="M116,254 L166,254" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,254 160,247 160,261" fill="#64748b"/>' +
      '<rect x="182" y="220" width="192" height="68" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
      label(278, 250, 'Từ đâu ra?', 'Where from?', { size: 22, weight: 800, fill: '#334155', anchor: 'middle' });
    return S.card(inner, 320);
  }

  function figHomeMeal() {
    var inner =
      '<rect x="12" y="12" width="376" height="296" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
      D.g(68, 62, 0.95, D.riceIcon()) +
      '<path d="M116,62 L166,62" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,62 160,55 160,69" fill="#15803d"/>' +
      '<rect x="182" y="28" width="192" height="68" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
      label(278, 58, 'Ruộng đồng', 'Rice field', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      D.g(68, 158, 0.95, D.basketIcon()) +
      '<path d="M116,158 L166,158" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,158 160,151 160,165" fill="#b45309"/>' +
      '<rect x="182" y="124" width="192" height="68" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      label(278, 154, 'Nghề thủ công', 'Craft workshop', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      D.g(68, 254, 0.95, D.fanIcon()) +
      '<path d="M116,254 L166,254" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,254 160,247 160,261" fill="#1d4ed8"/>' +
      '<rect x="182" y="220" width="192" height="68" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
      label(278, 250, 'Nhà máy', 'Factory', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 320);
  }

  function figThreeGroups() {
    var inner =
      '<g class="prod-col">' +
      '<rect x="10" y="14" width="120" height="230" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="2.5"/>' +
      D.g(70, 62, 0.9, D.greensIcon()) +
      D.g(70, 124, 0.85, D.fishIcon()) +
      label(70, 176, ['Nông', 'nghiệp'], 'Farming', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '</g>' +
      '<g class="prod-col">' +
      '<rect x="140" y="14" width="120" height="230" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.g(200, 62, 0.9, D.vaseIcon()) +
      D.g(200, 124, 0.85, D.hatIcon()) +
      label(200, 176, ['Thủ', 'công'], 'Handicraft', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '</g>' +
      '<g class="prod-col">' +
      '<rect x="270" y="14" width="120" height="230" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>' +
      D.g(330, 62, 0.85, D.notebookIcon()) +
      D.g(330, 124, 0.85, D.bikeIcon()) +
      label(330, 176, ['Công', 'nghiệp'], 'Industry', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '</g>';
    return S.card(inner, 256);
  }

  function figCraftVsIndustry() {
    var inner =
      '<rect x="12" y="14" width="180" height="214" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.g(102, 74, 1.15, D.vaseIcon()) +
      label(102, 150, 'Đôi tay khéo', 'Made by hand', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="214" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>' +
      '<path d="M238,104 L238,60 L268,78 L268,60 L298,78 L298,60 L328,78 L328,104 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="334" y="42" width="14" height="62" rx="2" fill="#64748b"/>' +
      label(298, 150, 'Máy hàng loạt', 'Made in bulk', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 240);
  }

  function figSaveRespect() {
    var inner =
      '<rect x="12" y="12" width="376" height="214" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.g(96, 76, 1.05, D.riceIcon()) +
      D.g(200, 76, 1.05, D.notebookIcon()) +
      '<path d="M304,104 Q274,78 294,46 Q334,56 304,104 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M304,104 L298,64" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
      label(200, 158, 'Dùng tiết kiệm · Giữ xanh', 'Save items · Stay green', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 238);
  }

  /* sheep -> factory -> sweater; the two production steps carry a question mark, never the group name */
  function figWool() {
    function mark(x) {
      return '<rect x="' + (x - 48) + '" y="146" width="96" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="' + x + '" y="186" text-anchor="middle" font-size="32" font-weight="800" fill="#334155">?</text>';
    }
    function leg(x) { return '<rect class="leg" x="' + x + '" y="24" width="6" height="22" rx="3" fill="#475569"/>'; }
    var sheep = leg(-22) + leg(-11) + leg(6) + leg(17) +
      '<path d="M-26,24 Q-40,20 -34,6 Q-42,-8 -27,-13 Q-22,-28 -7,-22 Q6,-32 16,-20 Q32,-20 30,-5 Q40,6 29,15 Q28,28 14,26 Q4,34 -8,27 Q-18,33 -26,24 Z" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
      '<path d="M-10,-6 q5,-6 10,0 M6,8 q5,-6 10,0 M-14,12 q5,-6 10,0" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="-24" cy="-13" rx="8" ry="4" fill="#475569" transform="rotate(20 -24 -13)"/>' +
      '<ellipse cx="-38" cy="-4" rx="12" ry="15" fill="#64748b" stroke="#475569" stroke-width="2.5"/>' +
      '<circle cx="-42" cy="-7" r="2.5" fill="#fff"/>';
    var factory = '<rect x="26" y="-36" width="13" height="46" rx="2" fill="#64748b"/>' +
      '<path d="M-42,44 L-42,-6 L-16,10 L-16,-6 L10,10 L10,-6 L42,10 L42,44 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-32" y="22" width="14" height="12" fill="#fef9c3"/><rect x="-8" y="22" width="14" height="12" fill="#fef9c3"/><rect x="16" y="22" width="14" height="12" fill="#fef9c3"/>';
    var sweater = '<path d="M-16,-30 Q0,-20 16,-30 L30,-24 L46,20 L32,26 L24,4 L24,42 L-24,42 L-24,4 L-32,26 L-46,20 L-30,-24 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-22,14 L-14,6 L-6,14 L2,6 L10,14 L18,6 L22,10" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-23,34 L23,34" stroke="#b91c1c" stroke-width="2.5"/>';
    var inner =
      '<rect x="8" y="12" width="384" height="206" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
      D.g(72, 78, 1, sheep) + S.arrow(116, 82, 142, 82, '#64748b', 4.5) +
      D.g(200, 78, 1, factory) + S.arrow(252, 82, 278, 82, '#64748b', 4.5) +
      D.g(334, 78, 1, sweater) + mark(72) + mark(200) +
      label(334, 172, 'Áo len', 'Sweater', { size: 22, weight: 800, fill: '#334155', anchor: 'middle' });
    return S.card(inner, 230);
  }

  var ALT_HOOK = b('Hình bát cơm, chiếc rổ tre và quạt điện nối mũi tên sang ba ô ghi câu hỏi: Từ đâu ra?', 'A rice bowl, bamboo basket, and electric fan with arrows pointing to three boxes asking: Where from?');
  var ALT_MEAL = b('Sơ đồ mũi tên nối bát cơm đến ruộng đồng, rổ tre đến nghề thủ công và quạt điện đến nhà máy.', 'Diagram linking a rice bowl to rice fields, a bamboo basket to a craft workshop, and a fan to a factory.');
  var ALT_GROUPS = b('Ba cột nhóm sản xuất: nông nghiệp, thủ công và công nghiệp kèm hình sản phẩm tiêu biểu.', 'Three columns of production groups: farming, handicraft, and industry with sample products.');
  var ALT_COMPARE = b('So sánh sản xuất thủ công bằng đôi tay khéo với nhà máy công nghiệp làm hàng loạt.', 'Comparison of handmade handicraft pottery versus mass production in a factory.');
  var ALT_SAVE = b('Hình bát cơm, quyển vở và chiếc lá xanh nhắc dùng tiết kiệm và giữ sạch môi trường.', 'Rice bowl, notebook, and green leaf encouraging saving resources and protecting the environment.');

  var ALT_WOOL = b('Mũi tên nối con cừu, nhà máy và chiếc áo len; dưới con cừu và nhà máy có dấu hỏi.', 'Arrows link a sheep, a factory and a sweater; there are question marks under the sheep and the factory.');

  KL.registerLesson({
    id: 's3-local-production',
    version: 2,
    minutes: 20,
    summary: b(
      'Hạt gạo, chiếc rổ tre và quyển vở trên bàn con được làm ra từ đâu? Con cùng khám phá ba nhóm sản xuất nhé!',
      'Where do your rice, bamboo basket, and notebook come from? Let us explore three ways things are made!'
    ),
    terms: [
      term('nông nghiệp', 'agriculture / farming', 'Trồng trọt, chăn nuôi, trồng rừng và nuôi trồng, đánh bắt thuỷ sản.', 'Growing crops, raising animals, forestry, and fishing.'),
      term('thủ công', 'handicraft', 'Làm đồ dùng chủ yếu bằng đôi tay khéo léo và dụng cụ đơn giản.', 'Making goods mainly by skilled hands and simple tools.'),
      term('công nghiệp', 'industry', 'Sản xuất số lượng lớn bằng máy móc, dây chuyền trong nhà máy.', 'Mass-producing goods using machines in factories.'),
      term('tiết kiệm sản phẩm', 'avoiding waste', 'Dùng hết cơm, giữ gìn đồ dùng để trân trọng công sức người lao động.', 'Finishing food and caring for items to respect workers.')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'AHA KIDS CHANNEL', verified: '2026-12-16',
        title: { vi: 'Bác nông dân trồng lúa làm ra hạt gạo', en: 'How a farmer grows rice for our bowls' },
        url: 'https://www.youtube.com/watch?v=NckS9chmoy8' },
      { kind: 'video', lang: 'vi', source: 'Em bé hạnh phúc', verified: '2026-12-16',
        title: { vi: 'Nghệ nhân vuốt đất sét làm gốm bằng tay', en: 'A potter shaping clay by hand' },
        url: 'https://www.youtube.com/watch?v=JsBQ933G5Go' },
      { kind: 'video', lang: 'vi', source: 'Gốm 10 - Gốm sứ CHUẨN Bát Tràng', verified: '2026-12-16',
        title: { vi: 'Làm bát đĩa gốm từ đất sét đến lò nung', en: 'Making bowls from clay to kiln' },
        url: 'https://www.youtube.com/watch?v=T-vdzKyYu1Y' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('Thực phẩm và đồ dùng đến từ đâu (tiếng Anh)', 'Where does food and stuff come from for kids'),
        url: 'https://www.youtube.com/results?search_query=where+does+food+come+from+farm+to+table+for+kids' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('Bên trong nhà máy làm giấy vở (tiếng Anh)', 'How paper notebooks are made in a factory for kids'),
        url: 'https://www.youtube.com/results?search_query=how+paper+notebooks+are+made+in+a+factory+for+kids' }
    ],
    steps: {
      hook: {
        scenario: b(
          'Bữa tối hôm nay có bát cơm trắng nấu từ túi gạo mẹ mới mua ở siêu thị.',
          'Tonight dinner includes a bowl of white rice cooked from a bag bought at the supermarket.'
        ),
        prompt: b(
          'Theo con, hạt gạo đó do hoạt động sản xuất nào tạo ra?',
          'Which production activity grew that rice?'
        ),
        figure: { svg: figHookMeal(), alt: ALT_HOOK },
        options: [
          { text: b('Công nghiệp vì gạo đóng trong túi đẹp', 'Industry because rice comes in neat bags') },
          { text: b('Nông nghiệp vì lúa trồng ngoài ruộng', 'Farming because rice grows in fields') },
          { text: b('Thủ công vì hạt gạo rất nhỏ và đều', 'Handicraft because the grains are tiny') }
        ],
        answer: 1,
        reveal: b(
          'Dù gạo được đóng túi bán ở siêu thị, hạt gạo vẫn do bác nông dân trồng lúa, chăm sóc và thu hoạch ngoài đồng ruộng. Đó là sản xuất nông nghiệp.',
          'Even when sold in supermarket bags, rice is grown and harvested by farmers in fields. That is farming.'
        )
      },
      explore: {
        intro: b(
          'Con hãy bấm chọn từng món đồ quen thuộc rồi xếp vào đúng nhóm: Nông nghiệp, Thủ công hay Công nghiệp nhé.',
          'Tap each familiar item and sort it into the right group: Farming, Handicraft, or Industry.'
        ),
        widget: 's3-local-production/where-from',
        tasks: [
          { id: 'sort-agri', auto: true, text: b('Xếp đúng đủ 3 sản phẩm nông nghiệp (gạo, rau, cá)', 'Sort all 3 farming items (rice, greens, fish)') },
          { id: 'sort-craft', auto: true, text: b('Xếp đúng đủ 3 sản phẩm thủ công (rổ tre, bình gốm, nón lá)', 'Sort all 3 handicraft items (basket, pottery, leaf hat)') },
          { id: 'sort-all', auto: true, text: b('Xếp đúng hết cả 9 đồ vật vào 3 nhóm', 'Sort all 9 items into the 3 groups') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { svg: figHomeMeal(), alt: ALT_MEAL, text: b('Đồ ăn, vật dụng hằng ngày đến từ nhiều ngành sản xuất.', 'Daily food and items come from different kinds of work.') },
              { svg: figThreeGroups(), alt: ALT_GROUPS, text: b('Có ba nhóm lớn: nông nghiệp, thủ công và công nghiệp.', 'Three main groups: farming, handicraft, and industry.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 's3lp-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Hoạt động nào sau đây thuộc nhóm sản xuất nông nghiệp?', 'Which of these belongs to farming (agriculture)?'),
              options: [
                { text: b('Làm mì và đóng gói mì trong nhà máy', 'Making and packing noodles in a factory'), correct: false,
                  feedback: b('Làm mì bằng máy trong nhà máy là hoạt động công nghiệp.', 'Making noodles with factory machines is industry.') },
                { text: b('Nuôi ong lấy mật, trồng rừng lấy gỗ', 'Keeping bees and growing trees for wood'), correct: true,
                  feedback: b('Nuôi ong là chăn nuôi. Trồng rừng cũng là nông nghiệp.', 'Keeping bees is raising animals. Growing forests is farming too.') },
                { text: b('Làm đèn lồng, quạt giấy bằng tay', 'Making lanterns and paper fans by hand'), correct: false,
                  feedback: b('Làm đèn lồng, quạt giấy bằng tay là hoạt động thủ công.', 'Making lanterns and paper fans by hand is handicraft.') }
              ],
              explain: b('Nông nghiệp gồm trồng trọt, chăn nuôi, trồng rừng và nuôi trồng, đánh bắt thuỷ sản.', 'Agriculture includes growing crops, raising livestock, forestry, and fisheries.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: figCraftVsIndustry(), alt: ALT_COMPARE, text: b('Thủ công làm bằng tay tỉ mỉ; công nghiệp dùng máy hàng loạt.', 'Crafts rely on skilled hands; factories use machines in bulk.') },
              { svg: figSaveRespect(), alt: ALT_SAVE, text: b('Dùng tiết kiệm, trân trọng người làm và giữ sạch môi trường.', 'Avoid waste, respect workers, and protect the environment.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Hoạt động sản xuất cần xử lí khói bụi và nước thải để giữ môi trường sạch. Con cũng góp sức bằng cách dùng tiết kiệm, không bỏ thừa.',
              'Smoke, dust, and wastewater from production must be treated to keep nature clean. You can help too by using things carefully and not wasting them.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3lp-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Bát A: cái nào cũng hơi khác nhau. Bát B: cả nghìn cái giống hệt. Bát nào làm trong nhà máy?', 'Bowls A: each one is a little different. Bowls B: a thousand look the same. Which came from a factory?'),
              options: [
                { text: b('Bát B, vì máy làm ra các bát giống nhau', 'Bowls B: machines make them all alike'), correct: true,
                  feedback: b('Máy làm theo khuôn nên các bát giống hệt nhau.', 'Machines use moulds, so the bowls match exactly.') },
                { text: b('Bát A, vì nhà máy làm nhiều kiểu khác nhau', 'Bowls A: factories make many different kinds'), correct: false,
                  feedback: b('Nhà máy có nhiều kiểu, nhưng bát cùng một kiểu thì giống hệt nhau.', 'Factories make many kinds, but bowls of one kind look the same.') },
                { text: b('Cả hai, vì bát nào cũng làm từ đất sét', 'Both: every bowl is made from clay'), correct: false,
                  feedback: b('Cùng đất sét, nhưng cách làm khác nhau: bằng tay hay bằng máy.', 'The clay is the same; the way of making is different: by hand or by machine.') }
              ],
              explain: b('Thủ công chủ yếu dùng đôi tay và dụng cụ đơn giản; công nghiệp dùng máy móc sản xuất hàng loạt.', 'Handicraft relies on skilled hands and simple tools; industry uses machines for mass production.')
            }
          }
        ]
      },
      summary: {
        links: [
          { lesson: 's3-plant-parts', note: { vi: 'Bài Bộ phận của thực vật: hạt, quả, lá ta ăn đều từ cây. Bài này: người nông dân trồng ra chúng.', en: 'Plant parts lesson: the seeds, fruits and leaves we eat come from plants. This lesson: farmers grow them.' } },
          { lesson: 's3-use-wisely', note: { vi: 'Bài Sử dụng hợp lí: dùng tiết kiệm. Bài này: trân trọng công người làm ra đồ dùng.', en: 'Wise use lesson: use things carefully. This lesson: respect the people who make them.' } }
        ],
        figure: { svg: figThreeGroups(), alt: ALT_GROUPS },
        keyPoints: [
          { svg: figHomeMeal(), alt: ALT_MEAL, text: b('Nông nghiệp cho lúa, rau, cá, thịt.', 'Farming gives rice, greens, fish, meat.') },
          { svg: figCraftVsIndustry(), alt: ALT_COMPARE, text: b('Thủ công làm tay, công nghiệp dùng máy.', 'Crafts use hands; factories use machines.') },
          { svg: figSaveRespect(), alt: ALT_SAVE, text: b('Dùng tiết kiệm, quý người lao động.', 'Avoid waste and respect workers.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3lp-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Mẹ mua cá hộp. Bo nói: "Cá do bác ngư dân đánh bắt, nên cá hộp chỉ là sản phẩm nông nghiệp." Bo quên điều gì?', 'Mum buys canned fish. Bo says: "Fishers caught the fish, so canned fish is only a farming product." What did Bo miss?'),
            options: [
              { text: b('Cá phải nuôi trong ao mới là nông nghiệp', 'Only fish raised in ponds count as farming'), correct: false,
                feedback: b('Cá nuôi hay cá đánh bắt đều là nông nghiệp.', 'Farmed fish and caught fish both count as farming.') },
              { text: b('Nhà máy đã nấu chín và đóng hộp cá', 'A factory cooked the fish and canned it'), correct: true,
                feedback: b('Máy trong nhà máy nấu chín, đóng hộp: đó là công nghiệp.', 'Factory machines cook and can it: that is industry.') },
              { text: b('Siêu thị mới là nơi làm ra cá hộp', 'The supermarket is what makes canned fish'), correct: false,
                feedback: b('Siêu thị chỉ bán hàng, không làm ra cá hộp.', 'A supermarket only sells canned fish; it does not make it.') }
            ],
            explain: b('Cá tươi là sản phẩm nông nghiệp. Vào nhà máy nấu chín thành cá hộp thì có thêm công nghiệp.', 'Fresh fish is a farming product. Cooking and canning it in a factory adds industry.')
          },
          {
            id: 's3lp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Hà chê: "Rổ tre và bình gốm thủ công là đồ cũ, chẳng đẹp bằng đồ nhựa." Nhận xét này sai ở đâu?', 'Ha says: "Handmade bamboo baskets and clay pots are old and worse than plastic." Why is this wrong?'),
            options: [
              { text: b('Đồ thủ công tinh xảo, bền đẹp, thân thiện môi trường', 'Handicrafts are skillful, durable, and eco-friendly'), correct: true,
                feedback: b('Đồ thủ công kết tinh sự khéo léo của nghệ nhân và nhiều món còn rất thân thiện với thiên nhiên.', 'Handicrafts show artisan skill and many are eco-friendly.') },
              { text: b('Đồ thủ công bao giờ cũng rẻ hơn đồ nhựa rất nhiều', 'Handicrafts are always much cheaper than plastic'), correct: false,
                feedback: b('Đồ làm bằng tay tốn nhiều công sức nên giá trị nằm ở sự tỉ mỉ, không phải cứ rẻ hơn.', 'Handmade items take effort; their value is in craftsmanship, not being cheaper.') },
              { text: b('Đồ nhựa mới là đồ được người thợ làm ra bằng tay', 'Plastic things are the ones that are made by hand'), correct: false,
                feedback: b('Đồ nhựa làm bằng máy trong nhà máy. Rổ tre mới do tay người thợ đan.', 'Plastic things are made by factory machines. Bamboo baskets are the ones woven by hand.') }
            ],
            explain: b('Đồ thủ công mang nét khéo léo truyền thống, bền đẹp và thân thiện với môi trường.', 'Handicrafts show traditional skill, durability, and eco-friendly materials.')
          },
          {
            id: 's3lp-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Nhóm đồ vật nào sau đây đều là sản phẩm của hoạt động thủ công?', 'Which group consists only of handicraft products?'),
            options: [
              { text: b('Xe máy, tủ lạnh và quyển vở in sẵn', 'Motorbike, fridge, and ready-printed notebook'), correct: false,
                feedback: b('Xe máy, tủ lạnh và vở in là sản phẩm của nhà máy công nghiệp.', 'Motorbikes, fridges, and printed notebooks are factory products.') },
              { text: b('Chiếu cói dệt tay, khăn thêu và tượng gỗ', 'Hand-woven mat, embroidered scarf, wood carving'), correct: true,
                feedback: b('Cả ba đều được người thợ tạo ra tỉ mỉ bằng đôi tay và dụng cụ đơn giản.', 'All three are carefully shaped by artisans using hands and simple tools.') },
              { text: b('Hạt lúa, bó rau muống và tôm nuôi đầm', 'Rice grains, water spinach, farmed shrimp'), correct: false,
                feedback: b('Lúa, rau và tôm là sản phẩm của hoạt động nông nghiệp.', 'Rice, greens, and shrimp come from agriculture and aquaculture.') }
            ],
            explain: b('Chiếu cói dệt tay, khăn thêu và tượng gỗ đều cần đôi tay khéo của người thợ.', 'Hand-woven mats, embroidered scarves, and wood carvings all need an artisan\'s skilled hands.')
          },
          {
            id: 's3lp-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Nhóm đồ vật nào sau đây được sản xuất hàng loạt trong nhà máy công nghiệp?', 'Which items are mass-produced in industrial factories?'),
            options: [
              { text: b('Bóng đèn điện, hộp sữa giấy và dép nhựa', 'Light bulb, milk carton, plastic sandals'), correct: true,
                feedback: b('Các nhà máy dùng máy móc lắp ráp và sản xuất hàng loạt những đồ dùng này.', 'Factories use machines to manufacture these everyday goods in bulk.') },
              { text: b('Trứng gà ta, quả cam ngọt và cá nuôi ao', 'Farm eggs, sweet oranges, and pond fish'), correct: false,
                feedback: b('Trứng, cam và cá là sản phẩm của chăn nuôi, trồng trọt và thuỷ sản.', 'Eggs, oranges, and fish come from farming and fishing.') },
              { text: b('Bó lúa mới gặt và chiếc rổ mây đan tay', 'Freshly cut rice and hand-woven basket'), correct: false,
                feedback: b('Lúa thuộc nông nghiệp, còn rổ mây đan tay thuộc thủ công.', 'Rice is farming and a hand-woven basket is handicraft.') }
            ],
            explain: b('Bóng đèn điện, hộp sữa giấy và dép nhựa được chế tạo hàng loạt bằng máy trong nhà máy.', 'Light bulbs, milk cartons, and plastic sandals are mass-produced by machines in factories.')
          },
          {
            id: 's3lp-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Nếu một nhà máy xả nước thải bẩn chưa xử lí thẳng ra sông, điều gì sẽ xảy ra?', 'What happens if a factory releases untreated dirty wastewater straight into a river?'),
            options: [
              { text: b('Cá tôm có thêm thức ăn nên lớn nhanh', 'Fish and shrimp get more food and grow fast'), correct: false,
                feedback: b('Nước thải bẩn không phải thức ăn. Chất độc trong đó làm cá tôm chết.', 'Dirty wastewater is not food. The poison in it kills fish and shrimp.') },
              { text: b('Nước sông bị ô nhiễm, hại cá và cây trồng', 'River water gets polluted, harming fish and crops'), correct: true,
                feedback: b('Vì vậy nhà máy cần xử lí nước thải sạch trước khi thải ra môi trường.', 'That is why factories must treat wastewater before releasing it.') },
              { text: b('Không ảnh hưởng gì vì sông có rất nhiều nước', 'Nothing happens because rivers hold lots of water'), correct: false,
                feedback: b('Nước bẩn chảy dọc sông làm ô nhiễm cả vùng hạ lưu và nguồn nước sinh hoạt.', 'Dirty water spreads downstream and pollutes drinking and farming water.') }
            ],
            explain: b('Nước thải chưa xử lí làm ô nhiễm sông ngòi, hại sinh vật và sức khoẻ con người.', 'Untreated wastewater pollutes rivers, harming aquatic life and human health.')
          },
          {
            id: 's3lp-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Quả chuối chín có vài đốm nâu trên vỏ, bên trong vẫn thơm. Em định vứt đi. Con nói gì với em?', 'A ripe banana has a few brown spots on its peel but still smells good inside. Your little sibling wants to throw it out. What do you say?'),
            options: [
              { text: b('Bỏ đi, vì vỏ có đốm là chuối đã hỏng', 'Throw it out: spots mean it has gone bad'), correct: false,
                feedback: b('Vỏ có vài đốm nâu thường là chuối đã chín ngọt. Ruột vẫn ăn ngon.', 'A few brown spots usually mean a sweet, ripe banana. The inside is still good.') },
              { text: b('Ăn được, đừng phí công người trồng', 'Eat it: do not waste the grower\'s work'), correct: true,
                feedback: b('Người nông dân chăm cây chuối rất lâu mới có quả.', 'Farmers care for the banana plant for a long time before it gives fruit.') },
              { text: b('Để dành đến tuần sau rồi mới ăn', 'Save it and eat it some time next week'), correct: false,
                feedback: b('Chuối chín rất mau hỏng. Để đến tuần sau thì phải bỏ.', 'Ripe bananas spoil fast. By next week it would have to be thrown out.') }
            ],
            explain: b('Ăn khi quả còn ngon, không bỏ phí, là quý công người trồng.', 'Eating fruit while it is good, without waste, respects the people who grew it.')
          }
        ]
      },
      apply: {
        intro: b(
          'Hôm nay con xem đồ vật quanh nhà và đi thăm một xưởng gốm. Con hãy áp dụng điều vừa học nhé.',
          'Today you look at things around your home and visit a pottery workshop. Apply what you learned.'
        ),
        questions: [
          {
            id: 's3lp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Trên bàn có mấy bông cúc mới hái ngoài vườn và con tò he bác thợ vừa nặn. Hai thứ này thuộc nhóm nào?', 'On the table are daisies just picked from the garden and a toy figure an artisan just shaped from dough. Which groups are they from?'),
            options: [
              { text: b('Nông nghiệp và thủ công', 'Farming and handicraft'), correct: true,
                feedback: b('Trồng hoa là nông nghiệp. Nặn tò he là thủ công.', 'Growing flowers is farming. Shaping dough figures is handicraft.') },
              { text: b('Thủ công và công nghiệp', 'Handicraft and industry'), correct: false,
                feedback: b('Hoa cúc được trồng trong vườn, không làm bằng máy.', 'Daisies grow in a garden; no machine makes them.') },
              { text: b('Chỉ có nhóm nông nghiệp', 'Only the farming group'), correct: false,
                feedback: b('Tò he không mọc trong vườn. Bác thợ nặn từng con bằng tay.', 'Dough figures do not grow in a garden. An artisan shapes each one by hand.') }
            ],
            explain: b('Đồ quanh nhà đến từ nhiều nhóm sản xuất khác nhau.', 'Things at home come from different kinds of work.')
          },
          {
            id: 's3lp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Chiếc rổ tre đan tay nhà con bị bung một nan. Con nên làm gì?', 'One strip of your family\'s hand-woven bamboo basket has come loose. What should you do?'),
            options: [
              { text: b('Vứt đi rồi mua chiếc rổ nhựa mới', 'Throw it away and buy a new plastic one'), correct: false,
                feedback: b('Rổ chỉ hỏng một chỗ nhỏ. Vứt đi là phí công người đan.', 'Only one small part is loose. Throwing it out wastes the weaver\'s work.') },
              { text: b('Nhờ người lớn buộc lại để dùng tiếp', 'Ask an adult to tie it and keep using it'), correct: true,
                feedback: b('Sửa sớm thì rổ còn dùng được lâu.', 'Fixed early, the basket lasts much longer.') },
              { text: b('Cứ dùng tiếp, chờ rổ bung hết thì bỏ', 'Keep using it until it all falls apart'), correct: false,
                feedback: b('Để lâu, các nan khác cũng bung theo.', 'Left alone, the other strips come loose too.') }
            ],
            explain: b('Sửa đồ hỏng nhẹ là tiết kiệm và quý công người làm ra.', 'Fixing small damage saves things and respects the maker.')
          },
          {
            id: 's3lp-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Gia đình con đến thăm một xưởng làm gốm thủ công. Hành động nào lịch sự và an toàn nhất?', 'Your family visits a handicraft pottery workshop. Which behaviour is polite and safe?'),
            options: [
              { text: b('Chạy đùa quanh kệ bình gốm chưa nung còn mềm', 'Run around shelves of soft unfired clay pots'), correct: false,
                feedback: b('Đụng vào kệ dễ làm vỡ hàng chục sản phẩm cô chú nghệ nhân mất công nặn.', 'Bumping shelves can ruin dozens of pots artisans worked hard to shape.') },
              { text: b('Quan sát nhẹ nhàng, hỏi phép trước khi chạm', 'Watch calmly and ask before touching'), correct: true,
                feedback: b('Giữ trật tự và xin phép giúp bảo vệ sản phẩm đẹp và tôn trọng người thợ.', 'Being calm and asking first protects the pottery and respects artisans.') },
              { text: b('Tự ý bấm thử vào bình đất sét còn ướt', 'Press the wet clay pots without asking'), correct: false,
                feedback: b('Chạm vào đất ướt sẽ làm móp méo chiếc bình người thợ vừa hoàn thành.', 'Pressing wet clay dents pots the artisan just finished shaping.') }
            ],
            explain: b('Khi tham quan nơi sản xuất, cần giữ trật tự và hỏi phép trước khi chạm để tôn trọng người thợ.', 'When visiting workshops, stay calm and ask before touching to respect the artisans.')
          },
          {
            id: 's3lp-a-connect',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figWool(), alt: ALT_WOOL },
            prompt: b('Ở bài Sử dụng hợp lí thực vật và động vật, con biết len lấy từ lông cừu. Bác nông dân nuôi cừu, rồi nhà máy dệt áo len. Hai việc đó thuộc nhóm nào, theo thứ tự?', 'In the wise-use lesson, you learned that wool comes from sheep. A farmer raises sheep, then a factory makes the sweater. Which groups are these, in order?'),
            options: [
              { text: b('Nông nghiệp, rồi công nghiệp', 'Farming, then industry'), correct: true,
                feedback: b('Nuôi cừu là chăn nuôi. Dệt bằng máy trong nhà máy là công nghiệp.', 'Raising sheep is farming. Weaving with factory machines is industry.') },
              { text: b('Công nghiệp, rồi nông nghiệp', 'Industry, then farming'), correct: false,
                feedback: b('Phải có lông cừu trước, nhà máy mới có len để dệt.', 'The wool must come first; then the factory can use it.') },
              { text: b('Thủ công, rồi công nghiệp', 'Handicraft, then industry'), correct: false,
                feedback: b('Nuôi con vật không phải là làm đồ bằng tay. Đó là chăn nuôi.', 'Raising animals is not making things by hand. It is farming.') }
            ],
            explain: b('Một món đồ có thể qua nhiều nhóm sản xuất.', 'One item can pass through several kinds of work.')
          },
          {
            id: 's3lp-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Kể tên 3 đồ vật quanh nhà con: 1 từ nông nghiệp, 1 từ thủ công và 1 từ công nghiệp.', 'Name 3 things around your home: 1 from farming, 1 from handicraft, and 1 from industry.'),
            points: [
              b('Nêu đúng 1 sản phẩm nông nghiệp (gạo, rau, trái cây, cá, trứng...)', 'Name 1 farming product (rice, greens, fruit, fish, eggs...)'),
              b('Nêu đúng 1 sản phẩm thủ công (rổ tre, nón lá, bình gốm, chiếu cói...)', 'Name 1 handicraft item (bamboo basket, leaf hat, pottery, woven mat...)'),
              b('Nêu đúng 1 sản phẩm công nghiệp (vở, bút, quạt điện, xe đạp, nồi cơm điện...)', 'Name 1 factory item (notebook, pen, electric fan, bike, rice cooker...)')
            ],
            model: b(
              'Quanh nhà con có quả trứng gà từ nông nghiệp, chiếc chiếu cói dệt tay từ thủ công và nồi cơm điện từ công nghiệp. Con sẽ dùng tiết kiệm để trân trọng công sức người làm ra.',
              'Around my home I have a chicken egg from farming, a hand-woven sedge mat from handicraft, and a rice cooker from industry. I will use them carefully to respect the workers.'
            ),
            explain: b('Nhận ra nguồn gốc sản phẩm quanh nhà giúp con hiểu ích lợi của từng ngành và biết dùng tiết kiệm.', 'Knowing where home items come from helps you appreciate each sector and avoid waste.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3lp-r1', front: b('Hoạt động sản xuất nông nghiệp gồm những việc nào?', 'What activities are part of agriculture (farming)?'),
            back: b('Trồng trọt, chăn nuôi, trồng rừng và nuôi trồng, đánh bắt thuỷ sản.', 'Growing crops, raising livestock, forestry, and fishing or aquaculture.') },
          { id: 's3lp-r2', front: b('Đặc điểm của hoạt động sản xuất thủ công là gì?', 'What defines handicraft production?'),
            back: b('Làm chủ yếu bằng đôi tay khéo léo và dụng cụ đơn giản (gốm, mây tre, nón lá, dệt).', 'Made mainly by skilled hands and simple tools (pottery, bamboo, leaf hats, weaving).') },
          { id: 's3lp-r3', front: b('Đặc điểm của hoạt động sản xuất công nghiệp là gì?', 'What defines industrial production?'),
            back: b('Dùng máy móc, dây chuyền trong nhà máy để sản xuất hàng loạt (vở, xe đạp, quạt điện).', 'Uses factory machines and lines to mass-produce goods (notebooks, bikes, fans).') },
          { id: 's3lp-r4', front: b('Rau quả bán trong siêu thị thuộc nhóm sản xuất nào?', 'Which production group do supermarket vegetables belong to?'),
            back: b('Nông nghiệp — siêu thị chỉ là nơi bày bán, còn nông dân trồng ra rau quả.', 'Farming — the supermarket only sells them; farmers grew them.') },
          { id: 's3lp-r5', front: b('Sản xuất cần chú ý gì để không làm hại môi trường?', 'What must production do to protect the environment?'),
            back: b('Xử lí nước thải, khói bụi và rác thải đúng cách trước khi đưa ra môi trường.', 'Treat wastewater, smoke, and rubbish properly before releasing them.') },
          { id: 's3lp-r6', front: b('Học sinh lớp 3 làm gì để trân trọng người lao động sản xuất?', 'How can a Grade 3 student respect production workers?'),
            back: b('Ăn hết phần cơm, dùng tiết kiệm vở bút và giữ gìn đồ dùng hằng ngày.', 'Finish meals, avoid wasting paper, and take care of everyday items.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
