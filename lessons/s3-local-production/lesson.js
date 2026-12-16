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

  /* --- SVG figures (400-wide card, font-size >= 22 for vi) --- */
  function figHomeMeal() {
    var inner =
      '<rect x="12" y="12" width="376" height="296" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
      D.g(68, 62, 0.95, D.riceIcon()) +
      '<path d="M116,62 L166,62" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,62 160,55 160,69" fill="#15803d"/>' +
      '<rect x="182" y="28" width="192" height="68" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
      S.t(278, 58, 'Ruộng đồng', 'Rice field', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      D.g(68, 158, 0.95, D.basketIcon()) +
      '<path d="M116,158 L166,158" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,158 160,151 160,165" fill="#b45309"/>' +
      '<rect x="182" y="124" width="192" height="68" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      S.t(278, 154, 'Nghề thủ công', 'Craft workshop', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      D.g(68, 254, 0.95, D.fanIcon()) +
      '<path d="M116,254 L166,254" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="172,254 160,247 160,261" fill="#1d4ed8"/>' +
      '<rect x="182" y="220" width="192" height="68" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
      S.t(278, 250, 'Nhà máy', 'Factory', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 320);
  }

  function figThreeGroups() {
    var inner =
      '<g class="prod-col">' +
      '<rect x="10" y="14" width="120" height="222" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="2.5"/>' +
      D.g(70, 62, 0.9, D.greensIcon()) +
      D.g(70, 124, 0.85, D.fishIcon()) +
      S.t(70, 184, 'Nông', 'Farm', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '</g>' +
      '<g class="prod-col">' +
      '<rect x="140" y="14" width="120" height="222" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.g(200, 62, 0.9, D.vaseIcon()) +
      D.g(200, 124, 0.85, D.hatIcon()) +
      S.t(200, 184, 'Thủ công', 'Craft', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '</g>' +
      '<g class="prod-col">' +
      '<rect x="270" y="14" width="120" height="222" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>' +
      D.g(330, 62, 0.85, D.notebookIcon()) +
      D.g(330, 124, 0.85, D.bikeIcon()) +
      S.t(330, 184, 'Nhà máy', 'Factory', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '</g>';
    return S.card(inner, 248);
  }

  function figCraftVsIndustry() {
    var inner =
      '<rect x="12" y="14" width="180" height="214" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.g(102, 74, 1.15, D.vaseIcon()) +
      S.t(102, 150, 'Đôi tay khéo', 'Made by hand', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="214" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>' +
      '<path d="M238,104 L238,60 L268,78 L268,60 L298,78 L298,60 L328,78 L328,104 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="334" y="42" width="14" height="62" rx="2" fill="#64748b"/>' +
      S.t(298, 150, 'Máy hàng loạt', 'Made in bulk', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 240);
  }

  function figSaveRespect() {
    var inner =
      '<rect x="12" y="12" width="376" height="214" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.g(96, 76, 1.05, D.riceIcon()) +
      D.g(200, 76, 1.05, D.notebookIcon()) +
      '<path d="M304,104 Q274,78 294,46 Q334,56 304,104 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M304,104 L298,64" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
      S.t(200, 158, 'Dùng tiết kiệm · Giữ xanh', 'Save items · Stay green', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 238);
  }

  var ALT_MEAL = b('Sơ đồ mũi tên nối bát cơm đến ruộng đồng, rổ tre đến nghề thủ công và quạt điện đến nhà máy.', 'Diagram linking a rice bowl to rice fields, a bamboo basket to a craft workshop, and a fan to a factory.');
  var ALT_GROUPS = b('Ba cột nhóm sản xuất: nông nghiệp, thủ công và công nghiệp kèm hình sản phẩm tiêu biểu.', 'Three columns of production groups: farming, handicraft, and industry with sample products.');
  var ALT_COMPARE = b('So sánh sản xuất thủ công bằng đôi tay khéo với nhà máy công nghiệp làm hàng loạt.', 'Comparison of handmade handicraft pottery versus mass production in a factory.');
  var ALT_SAVE = b('Hình bát cơm, quyển vở và chiếc lá xanh nhắc dùng tiết kiệm và giữ sạch môi trường.', 'Rice bowl, notebook, and green leaf encouraging saving resources and protecting the environment.');

  KL.registerLesson({
    id: 's3-local-production',
    version: 1,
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
        figure: { svg: figHomeMeal(), alt: ALT_MEAL },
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
                { text: b('Lắp ráp xe đạp trong nhà máy lớn', 'Assembling bicycles in a big factory'), correct: false,
                  feedback: b('Lắp ráp bằng máy trong nhà máy là hoạt động công nghiệp.', 'Assembling bikes with machines in a factory is industry.') },
                { text: b('Trồng lúa, nuôi gà và nuôi cá ao', 'Growing rice, raising chickens and fish'), correct: true,
                  feedback: b('Trồng trọt, chăn nuôi, trồng rừng và nuôi thuỷ sản đều là nông nghiệp.', 'Crops, livestock, forestry, and fish farming are all agriculture.') },
                { text: b('Đan giỏ mây tre bằng tay tại nhà', 'Weaving bamboo baskets by hand at home'), correct: false,
                  feedback: b('Đan mây tre bằng tay là hoạt động sản xuất thủ công.', 'Weaving bamboo baskets by hand is handicraft.') }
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
              'Every production activity needs clean waste handling to protect soil, water, and air. You help too by avoiding waste.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3lp-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Điểm khác nhau rõ nhất giữa sản xuất thủ công và công nghiệp là gì?', 'What is the clearest difference between handicraft and industry?'),
              options: [
                { text: b('Thủ công dùng tay tỉ mỉ, công nghiệp dùng máy hàng loạt', 'Crafts use skilled hands; industry uses bulk machines'), correct: true,
                  feedback: b('Thủ công tạo nét riêng nhờ bàn tay thợ, còn công nghiệp làm nhanh số lượng lớn.', 'Handicrafts rely on hand skill, while industry makes large batches fast.') },
                { text: b('Đồ thủ công luôn cũ kỹ và nhanh hỏng hơn đồ công nghiệp', 'Handicrafts are always old and break faster'), correct: false,
                  feedback: b('Nhiều đồ gốm, mây tre, vải dệt thủ công rất bền đẹp và có giá trị cao.', 'Many handmade ceramics, baskets, and textiles are durable and treasured.') },
                { text: b('Công nghiệp chỉ làm ra thức ăn cho bữa cơm gia đình', 'Industry only produces food for family meals'), correct: false,
                  feedback: b('Công nghiệp làm rất nhiều đồ dùng như vở, quạt, xe đạp, quần áo.', 'Industry makes many goods such as notebooks, fans, bikes, and clothes.') }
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
            prompt: b('Bo nói: "Rau cải và cà chua nhà mình mua ở siêu thị nên đó là sản phẩm công nghiệp." Theo con, bạn nói đúng hay sai?', 'Bo says: "We bought greens and tomatoes at a supermarket, so they are industrial goods." Is Bo right or wrong?'),
            options: [
              { text: b('Đúng vì siêu thị có điều hoà và máy tính tiền', 'Right since supermarkets have checkout machines'), correct: false,
                feedback: b('Siêu thị chỉ là nơi bán hàng, không phải nơi làm ra rau củ.', 'A supermarket is just a store, not where vegetables are grown.') },
              { text: b('Sai vì rau quả được trồng từ nông nghiệp', 'Wrong, vegetables are grown by farming'), correct: true,
                feedback: b('Rau cải và cà chua do người nông dân gieo trồng, chăm sóc ngoài vườn ruộng.', 'Greens and tomatoes are planted and cared for by farmers.') },
              { text: b('Đúng vì rau được bọc trong túi nhựa sạch sẽ', 'Right because the greens are wrapped in plastic'), correct: false,
                feedback: b('Túi bọc chỉ để đóng gói, còn bản thân rau quả vẫn là sản phẩm nông nghiệp.', 'Wrapping is only packaging; the vegetables themselves come from farming.') }
            ],
            explain: b('Rau quả bán ở chợ hay siêu thị đều là sản phẩm do nông dân trồng trọt (nông nghiệp).', 'Vegetables sold in markets or supermarkets are grown by farmers (agriculture).')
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
              { text: b('Đồ nhựa không thể dùng để đựng đồ trong gia đình', 'Plastic items can never be used at home'), correct: false,
                feedback: b('Mỗi loại đồ có công dụng riêng, ta không nên chê bai đồ thủ công truyền thống.', 'Each material has its uses; traditional crafts deserve appreciation.') }
            ],
            explain: b('Đồ thủ công mang nét khéo léo truyền thống, bền đẹp và thân thiện với môi trường.', 'Handicrafts show traditional skill, durability, and eco-friendly materials.')
          },
          {
            id: 's3lp-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Nhóm đồ vật nào sau đây đều là sản phẩm của hoạt động thủ công?', 'Which group consists only of handicraft products?'),
            options: [
              { text: b('Xe máy, tủ lạnh và quyển vở in sẵn', 'Motorbike, fridge, and printed notebook'), correct: false,
                feedback: b('Xe máy, tủ lạnh và vở in là sản phẩm của nhà máy công nghiệp.', 'Motorbikes, fridges, and printed notebooks are factory products.') },
              { text: b('Nón lá, rổ tre đan và bình gốm nặn tay', 'Conical hat, woven basket, clay pot'), correct: true,
                feedback: b('Cả ba đều được người thợ tạo ra tỉ mỉ bằng đôi tay và dụng cụ đơn giản.', 'All three are carefully shaped by artisans using hands and simple tools.') },
              { text: b('Hạt lúa, bó rau muống và tôm nuôi đầm', 'Rice grains, water spinach, farmed shrimp'), correct: false,
                feedback: b('Lúa, rau và tôm là sản phẩm của hoạt động nông nghiệp.', 'Rice, greens, and shrimp come from agriculture and aquaculture.') }
            ],
            explain: b('Nón lá, rổ tre đan và bình gốm nặn tay là những sản phẩm thủ công tiêu biểu.', 'Conical hats, bamboo baskets, and hand-shaped pottery are classic handicrafts.')
          },
          {
            id: 's3lp-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Nhóm đồ vật nào sau đây được sản xuất hàng loạt trong nhà máy công nghiệp?', 'Which items are mass-produced in industrial factories?'),
            options: [
              { text: b('Quạt điện, xe đạp và vở học sinh', 'Electric fan, bicycle, school notebook'), correct: true,
                feedback: b('Các nhà máy dùng máy móc lắp ráp và sản xuất hàng loạt những đồ dùng này.', 'Factories use machines to manufacture these everyday goods in bulk.') },
              { text: b('Trứng gà ta, quả cam và cá đồng', 'Farm eggs, oranges, and pond fish'), correct: false,
                feedback: b('Trứng, cam và cá là sản phẩm của chăn nuôi, trồng trọt và thuỷ sản.', 'Eggs, oranges, and fish come from farming and fishing.') },
              { text: b('Bó lúa mới gặt và rổ mây đan tay', 'Freshly cut rice and hand-woven basket'), correct: false,
                feedback: b('Lúa thuộc nông nghiệp, còn rổ mây đan tay thuộc thủ công.', 'Rice is farming and a hand-woven basket is handicraft.') }
            ],
            explain: b('Quạt điện, xe đạp và vở học sinh được chế tạo hàng loạt bằng máy trong nhà máy.', 'Electric fans, bicycles, and notebooks are mass-produced by machines in factories.')
          },
          {
            id: 's3lp-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Nếu một nhà máy xả nước thải bẩn chưa xử lí thẳng ra sông, điều gì sẽ xảy ra?', 'What happens if a factory releases untreated dirty wastewater straight into a river?'),
            options: [
              { text: b('Cá tôm trong sông sẽ lớn nhanh và khoẻ hơn', 'River fish and shrimp grow faster and stronger'), correct: false,
                feedback: b('Nước bẩn chứa chất độc làm cá tôm chết và hại sức khoẻ con người.', 'Polluted water harms fish and makes water unsafe for people.') },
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
            prompt: b('Cách làm nào thể hiện con biết trân trọng công sức của người lao động sản xuất?', 'Which habit shows you respect the hard work of people who make things?'),
            options: [
              { text: b('Xé giấy vở còn trắng gấp máy bay rồi vứt đi', 'Tear blank notebook pages for paper planes and toss'), correct: false,
                feedback: b('Lãng phí giấy là tốn thêm cây gỗ và công sức của nhiều cô chú công nhân.', 'Wasting paper wastes trees and the hard work of many workers.') },
              { text: b('Ăn hết phần cơm, giữ gìn sách vở đồ dùng', 'Finish meals and care for books and items'), correct: true,
                feedback: b('Dùng tiết kiệm và giữ gìn đồ vật là cách thiết thực cảm ơn người làm ra chúng.', 'Avoiding waste and caring for items is a real way to thank workers.') },
              { text: b('Lấy thật nhiều thức ăn rồi bỏ thừa nửa bát', 'Pile food high and leave half the bowl uneaten'), correct: false,
                feedback: b('Bỏ thừa thức ăn rất lãng phí công sức vất vả của bác nông dân.', 'Leaving food uneaten wastes the farmers hard work.') }
            ],
            explain: b('Ăn hết suất cơm và giữ gìn đồ dùng thể hiện lòng biết ơn người lao động.', 'Finishing meals and caring for everyday items shows respect for workers.')
          }
        ]
      },
      apply: {
        intro: b(
          'Hôm nay con cùng gia đình đi chợ và sắp xếp góc học tập. Con hãy áp dụng điều vừa học nhé.',
          'Today you visit the market with family and tidy your study desk. Apply what you learned.'
        ),
        questions: [
          {
            id: 's3lp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Trên bàn ăn nhà con có cơm trắng, cá kho và chiếc rổ tre đựng rau sống. Bữa ăn này có sản phẩm của những nhóm nào?', 'Dinner has white rice, braised fish, and a woven bamboo basket of herbs. Which production groups appear here?'),
            options: [
              { text: b('Nông nghiệp và thủ công', 'Farming and handicraft'), correct: true,
                feedback: b('Gạo, cá, rau từ nông nghiệp; còn chiếc rổ tre đan tay từ thủ công.', 'Rice, fish, and herbs come from farming; the woven basket is handicraft.') },
              { text: b('Chỉ có sản phẩm công nghiệp nhà máy', 'Only factory industrial products'), correct: false,
                feedback: b('Cơm, cá, rau là nông nghiệp và rổ tre là đồ thủ công.', 'Rice, fish, and herbs are farmed, while the bamboo basket is handmade.') },
              { text: b('Chỉ có hoạt động thủ công làm bằng tay', 'Only handmade handicraft activities'), correct: false,
                feedback: b('Gạo, cá và rau sống được trồng trọt và đánh bắt từ nông nghiệp.', 'Rice, fish, and herbs come from farming and fishing.') }
            ],
            explain: b('Một bữa cơm gia đình thường kết hợp sản phẩm của nhiều ngành sản xuất như nông nghiệp và thủ công.', 'A family meal often combines goods from multiple sectors like farming and handicraft.')
          },
          {
            id: 's3lp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Cuối năm học, quyển vở của con vẫn còn dư hơn nửa số trang trắng tinh. Con nên làm gì cho tiết kiệm?', 'At the end of the school year, your notebook is still over half blank. What is the thriftiest choice?'),
            options: [
              { text: b('Vứt luôn vào thùng rác để mua vở mới hoàn toàn', 'Toss it in the trash and buy all new notebooks'), correct: false,
                feedback: b('Vứt trang giấy trắng rất lãng phí gỗ rừng và công sản xuất giấy.', 'Throwing away blank pages wastes forest wood and paper production effort.') },
              { text: b('Giữ lại làm vở nháp hoặc ghi chép hè', 'Keep it for scratch paper or summer notes'), correct: true,
                feedback: b('Tận dụng trang trắng giúp tiết kiệm tiền cho bố mẹ và bảo vệ cây xanh.', 'Reusing blank pages saves money and helps protect trees.') },
              { text: b('Xé từng tờ rải khắp phòng làm đồ chơi', 'Tear every page out to scatter as toys'), correct: false,
                feedback: b('Xé bỏ giấy sạch vừa lãng phí vừa làm bừa bộn phòng học.', 'Tearing clean paper wastes resources and makes a mess.') }
            ],
            explain: b('Tận dụng trang giấy còn trắng giúp tiết kiệm chi phí và bảo vệ rừng cây.', 'Reusing blank notebook pages saves resources and helps protect forests.')
          },
          {
            id: 's3lp-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Gia đình con đến thăm một xưởng làm gốm thủ công. Hành động nào lịch sự và an toàn nhất?', 'Your family visits a handicraft pottery workshop. Which behavior is polite and safe?'),
            options: [
              { text: b('Chạy đùa quanh kệ bình gốm chưa nung còn mềm', 'Run around shelves of soft unfired clay pots'), correct: false,
                feedback: b('Đụng vào kệ dễ làm vỡ hàng chục sản phẩm cô chú nghệ nhân mất công nặn.', 'Bumping shelves can ruin dozens of pots artisans worked hard to shape.') },
              { text: b('Quan sát nhẹ nhàng, hỏi phép trước khi chạm', 'Watch calmly and ask before touching'), correct: true,
                feedback: b('Giữ trật tự và xin phép giúp bảo vệ sản phẩm đẹp và tôn trọng người thợ.', 'Being calm and asking first protects the pottery and respects artisans.') },
              { text: b('Tự ý bấm thử vào bình đất sét ướt cho vui', 'Poke wet clay pots for fun without asking'), correct: false,
                feedback: b('Chạm vào đất ướt sẽ làm móp méo chiếc bình người thợ vừa hoàn thành.', 'Poking wet clay dents pots the artisan just finished shaping.') }
            ],
            explain: b('Khi tham quan nơi sản xuất, cần giữ trật tự và hỏi phép trước khi chạm để tôn trọng người thợ.', 'When visiting workshops, stay calm and ask before touching to respect the artisans.')
          },
          { id: 's3lp-a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: figHomeMeal(), alt: ALT_MEAL },
            prompt: { vi: 'Ở bài Các bộ phận của thực vật, cây có rễ, thân, lá, hoa, quả, hạt. Hạt gạo trong bát cơm là bộ phận nào của cây lúa?', en: 'In the plant parts lesson, plants have roots, stems, leaves, flowers, fruits and seeds. Which part of the rice plant is a grain of rice?' },
            options: [
              { text: { vi: 'Hạt', en: 'The seed' }, feedback: { vi: 'Đúng. Người nông dân trồng lúa để lấy hạt; xát bỏ vỏ trấu thì được hạt gạo.', en: 'Right. Farmers grow rice for its seeds; remove the husk and you get rice grains.' }, correct: true },
              { text: { vi: 'Lá', en: 'The leaf' }, feedback: { vi: 'Lá lúa dài và xanh, không ăn được. Phần ta ăn nằm ở bông lúa.', en: 'Rice leaves are long and green, and we do not eat them. The part we eat is on the rice head.' } },
              { text: { vi: 'Rễ', en: 'The root' }, feedback: { vi: 'Rễ lúa nằm dưới bùn, giữ cây và hút nước. Gạo không phải rễ.', en: 'Rice roots are in the mud, holding the plant and taking in water. Rice is not a root.' } }
            ],
            explain: { vi: 'Gạo là hạt của cây lúa, sản phẩm của nông nghiệp trồng trọt.', en: 'Rice is the seed of the rice plant, a product of farming.' } },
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
              'Quanh nhà con có hạt gạo từ nông nghiệp, chiếc rổ tre đan từ thủ công và chiếc quạt điện từ công nghiệp. Con sẽ dùng tiết kiệm để trân trọng công sức người làm ra.',
              'Around my home I have rice from farming, a woven bamboo basket from handicraft, and an electric fan from industry. I will use them carefully to respect the workers.'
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
            back: b('Xử lí nước thải, khói bụi và rác thải đúng cách trước khi đưa ra môi trường.', 'Treat wastewater, smoke, and trash properly before releasing them.') },
          { id: 's3lp-r6', front: b('Học sinh lớp 3 làm gì để trân trọng người lao động sản xuất?', 'How can a Grade 3 student respect production workers?'),
            back: b('Ăn hết phần cơm, dùng tiết kiệm vở bút và giữ gìn đồ dùng hằng ngày.', 'Finish meals, avoid wasting paper, and take care of everyday items.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
