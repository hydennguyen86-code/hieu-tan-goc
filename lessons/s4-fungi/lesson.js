/* CHỜ ĐỐI CHIẾU SGK — s4-fungi: Nấm quanh ta: ăn được, làm hỏng, có độc (Khoa học 4, Chương trình GDPT 2018).
 * Biên soạn mới 100% văn bản, câu hỏi và hình SVG.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', BLUE = '#1d4ed8';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 22, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.84));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

  function drawMushroom(cx, cy, capColor, strokeColor, cls) {
    return '<g class="' + (cls || 'obj-mush') + '">' +
      '<rect x="' + (cx - 10) + '" y="' + cy + '" width="20" height="30" rx="6" fill="#fef3c7" stroke="' + (strokeColor || '#78350f') + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 32) + ',' + (cy + 4) + ' Q' + cx + ',' + (cy - 34) + ' ' + (cx + 32) + ',' + (cy + 4) + ' Z" fill="' + (capColor || '#f8fafc') + '" stroke="' + (strokeColor || '#475569') + '" stroke-width="3"/>' +
      '</g>';
  }

  function drawPlant(cx, cy) {
    return '<g class="obj-plant">' +
      '<path d="M' + cx + ',' + (cy + 28) + ' L' + cx + ',' + (cy - 18) + '" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - 16) + '" cy="' + (cy - 2) + '" rx="15" ry="9" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<ellipse cx="' + (cx + 16) + '" cy="' + (cy - 12) + '" rx="15" ry="9" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>' +
      '</g>';
  }

  /* Hook: White mushrooms on a rotting log next to a green fern (neutral, no answer given) */
  var picHook = card(
    '<g class="obj-log"><rect x="44" y="108" width="164" height="30" rx="12" fill="#92400e" stroke="#451a03" stroke-width="3"/></g>' +
    drawMushroom(88, 78, '#ffffff', '#475569', 'obj-mush-1') +
    drawMushroom(164, 82, '#ffffff', '#475569', 'obj-mush-2') +
    drawPlant(302, 108) +
    T(200, 178, 'Nấm trên gỗ mục cạnh cây xanh', 'Mushrooms on a log by a plant', { size: 22, weight: 800, fill: INK }), 236
  );

  /* Why Chain 1: Fungi are living things, not plants */
  var picNotPlant1 = card(
    '<g class="obj-sun"><circle cx="72" cy="48" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="3"/></g>' +
    drawPlant(124, 98) +
    '<g class="obj-log2"><rect x="228" y="106" width="128" height="24" rx="10" fill="#92400e" stroke="#451a03" stroke-width="3"/></g>' +
    drawMushroom(292, 76, '#fde68a', '#92400e', 'obj-mush-log') +
    T(200, 168, 'Cây có lá xanh; nấm ăn gỗ mục', 'Plants have leaves; fungi use logs', { size: 22, weight: 800, fill: GREEN }), 228
  );
  var picNotPlant2 = card(
    drawMushroom(80, 74, '#fde68a', '#92400e', 'obj-cap') +
    '<g class="obj-yeast"><circle cx="186" cy="84" r="10" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>' +
    '<circle cx="210" cy="76" r="8" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<circle cx="204" cy="98" r="9" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/></g>' +
    '<g class="obj-mold"><rect x="276" y="54" width="66" height="62" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<circle cx="298" cy="76" r="6" fill="#166534"/><circle cx="318" cy="90" r="7" fill="#166534"/></g>' +
    T(200, 162, 'Nấm mũ, nấm men, nấm mốc', 'Mushrooms, yeast and mould', { size: 22, weight: 800, fill: AMBER }), 222
  );

  /* Why Chain 2: Useful fungi (food & bread yeast) */
  var picUseful1 = card(
    drawMushroom(112, 74, '#d97706', '#78350f', 'obj-shiitake') +
    '<g class="obj-straw"><path d="M274,104 L276,70 Q288,50 300,70 L302,104 Z" fill="#fef3c7" stroke="#78350f" stroke-width="3"/><path d="M268,76 Q270,42 288,42 Q306,42 308,76 Q288,84 268,76 Z" fill="#a8a29e" stroke="#57534e" stroke-width="3"/><path d="M266,106 Q264,90 274,92 Q288,100 302,92 Q312,90 310,106 Z" fill="#e7e5e4" stroke="#57534e" stroke-width="3"/></g>' +
    T(112, 134, 'Nấm hương', 'Shiitake', { size: 20, enSize: 18, weight: 800, fill: AMBER }) +
    T(288, 134, 'Nấm rơm', 'Straw mushroom', { size: 20, enSize: 18, weight: 800, fill: AMBER }), 196
  );
  var picUseful2 = card(
    '<g class="obj-dough1"><ellipse cx="106" cy="96" rx="34" ry="20" fill="#fef3c7" stroke="#b45309" stroke-width="3"/></g>' +
    arrow(156, 92, 218, 92, GREEN, 5) +
    '<g class="obj-dough2"><ellipse cx="294" cy="84" rx="50" ry="34" fill="#fde68a" stroke="#b45309" stroke-width="3"/>' +
    '<circle cx="276" cy="82" r="4" fill="#fff"/><circle cx="304" cy="76" r="4" fill="#fff"/><circle cx="296" cy="96" r="4" fill="#fff"/></g>' +
    T(200, 162, 'Nấm men làm bột nở xốp', 'Yeast makes dough rise soft', { size: 22, weight: 800, fill: GREEN }), 222
  );

  /* Where mould grows fast: dry slice vs warm damp slice */
  var picDamp = card(
    '<g class="obj-dry"><rect x="70" y="40" width="96" height="80" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="3"/></g>' +
    '<g class="obj-damp"><rect x="234" y="40" width="96" height="80" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    [[256, 62], [282, 58], [308, 66], [262, 90], [290, 84], [312, 98], [280, 106]].map(function (o) { return '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="6" fill="#166534"/>'; }).join('') + '</g>' +
    T(118, 152, 'Khô thoáng', 'Dry and airy') + T(282, 152, 'Ẩm và ấm', 'Damp and warm'), 194
  );
  /* Practice: a pot of greens and a bag of mushrooms in a dim room */
  var picDim = card(
    '<rect x="14" y="14" width="372" height="128" rx="12" fill="#cbd5e1"/>' +
    '<g class="obj-pot"><path d="M78,104 L146,104 L138,134 L86,134 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/></g>' + drawPlant(112, 76) +
    '<g class="obj-bag"><rect x="238" y="92" width="116" height="42" rx="12" fill="#fde68a" stroke="#a16207" stroke-width="3"/></g>' + drawMushroom(262, 62, '#f8fafc', '#475569', 'obj-mush-c') + drawMushroom(330, 66, '#f8fafc', '#475569', 'obj-mush-d') +
    T(112, 172, 'Chậu rau', 'Pot of greens') + T(295, 172, 'Bịch nấm', 'Mushroom bag'), 212
  );

  /* Why Chain 3: Spoilage & Poisonous wild mushrooms */
  var picHarm1 = card(
    '<g class="obj-bread-bad"><rect x="74" y="42" width="102" height="84" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<circle cx="106" cy="72" r="8" fill="#166534"/><circle cx="128" cy="86" r="7" fill="#166534"/></g>' +
    arrow(192, 84, 248, 84, RED, 5) +
    '<g class="obj-bin"><rect x="266" y="48" width="64" height="76" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="3.5"/>' +
    '<path d="M258,48 L338,48" stroke="#475569" stroke-width="5" stroke-linecap="round"/></g>' +
    T(200, 168, 'Bánh mốc: bỏ cả miếng', 'Mouldy bread: throw it all away', { size: 22, weight: 800, fill: RED }), 228
  );
  var picHarm2 = card(
    drawMushroom(112, 70, '#ffffff', '#475569', 'obj-wild-white') +
    drawMushroom(288, 70, '#ef4444', '#991b1b', 'obj-wild-red') +
    T(200, 152, 'Nấm hoang có thể rất độc', 'Wild mushrooms can be deadly', { size: 22, weight: 800, fill: RED }), 212
  );

  /* Apply figure: Wild white mushrooms in a park + sealed dry jar */
  var picApply = card(
    '<g class="obj-grass"><rect x="44" y="114" width="136" height="24" rx="8" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/></g>' +
    drawMushroom(78, 84, '#ffffff', '#475569', 'obj-park-1') +
    drawMushroom(148, 88, '#ffffff', '#475569', 'obj-park-2') +
    '<g class="obj-jar"><rect x="246" y="54" width="96" height="84" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="3.5"/>' +
    '<rect x="256" y="42" width="76" height="16" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/></g>' +
    T(200, 178, 'Nấm hoang và lọ đựng đồ khô', 'Wild park mushrooms and dry jar', { size: 22, weight: 800, fill: BLUE }), 236
  );

  /* Summary map: 4 cards, viewBox 400 × 820 */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 820" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="820" rx="16" fill="#f8fafc"/>';
    s += '<rect x="14" y="16" width="372" height="184" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += drawPlant(124, 70) + drawMushroom(276, 62, '#fde68a', '#92400e', 'obj-m1');
    s += T(200, 138, 'Nấm không phải cây, không lá', 'Fungi are not plants, no leaves', { size: 21, weight: 800, fill: GREEN });

    s += '<rect x="14" y="216" width="372" height="184" rx="14" fill="#fff" stroke="' + AMBER + '" stroke-width="3"/>';
    s += drawMushroom(120, 258, '#d97706', '#78350f', 'obj-m2') +
      '<ellipse cx="274" cy="274" rx="40" ry="24" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
    s += T(200, 338, 'Nấm có ích: làm món ăn, nở bánh', 'Useful: edible food, bread yeast', { size: 21, weight: 800, fill: AMBER });

    s += '<rect x="14" y="416" width="372" height="184" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<rect x="158" y="438" width="84" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
      '<circle cx="186" cy="462" r="6" fill="#166534"/><circle cx="212" cy="474" r="6" fill="#166534"/>';
    s += T(200, 538, 'Đồ mốc: bỏ hết, không ngửi', 'Mouldy food: bin it, never sniff', { size: 21, weight: 800, fill: BLUE });

    s += '<rect x="14" y="616" width="372" height="184" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3"/>';
    s += drawMushroom(136, 656, '#ffffff', '#475569', 'obj-m3') + drawMushroom(264, 656, '#ef4444', '#991b1b', 'obj-m4');
    s += T(200, 738, 'Nấm hoang có thể độc: không ăn', 'Wild mushrooms: never eat them', { size: 21, weight: 800, fill: RED });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 's4-fungi',
    version: 1,
    minutes: 20,
    summary: q('Nấm không phải cây; có nấm làm thức ăn hay nở bánh, nhưng đồ mốc phải bỏ và nấm hoang tuyệt đối không ăn.', 'Fungi are not plants; some are food or yeast, yet mouldy food must be tossed and wild mushrooms never eaten.'),

    terms: [
      { vi: 'nấm mũ', en: 'mushroom', note: q('nấm có mũ và cuống như nấm rơm, nấm hương', 'fungus with a cap and stem like straw mushroom or shiitake') },
      { vi: 'nấm men', en: 'yeast', note: q('nấm rất nhỏ giúp bột bánh mì, bánh bao nở xốp', 'tiny fungus that helps bread and bun dough rise') },
      { vi: 'nấm mốc', en: 'mould', note: q('nấm mọc thành đốm trên bánh, cơm khi ẩm ấm, làm hỏng thức ăn', 'fungus growing as spots on damp food, causing spoilage') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Nấm ăn và nấm độc Khoa học 4', 'Edible and poisonous mushrooms Grade 4 (Vietnamese)'),
        url: search('Khoa học 4 nấm ăn nấm mốc nấm độc') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Nấm có ích và nấm có hại lớp 4', 'Useful and harmful fungi Grade 4 (Vietnamese)'),
        url: search('Khoa học 4 vai trò của nấm trong đời sống') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tìm hiểu về nấm cho học sinh tiểu học (tiếng Anh)', 'Fungi and mould for kids science (English)'),
        url: search('fungi mushrooms yeast mould for kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Trong góc vườn ẩm tối, một chùm nấm trắng mọc trên khúc gỗ mục cạnh một cây xanh.', 'In a shady damp garden corner, white mushrooms grow on a rotting log beside a green plant.'),
        figure: { svg: picHook, alt: q('Hai cây nấm trắng mọc trên khúc gỗ mục cạnh một cây xanh.', 'Two white mushrooms on a rotting log beside a green plant.') },
        prompt: q('Nấm có phải là một loại cây xanh không?', 'Are mushrooms a kind of green plant?'),
        options: [
          { text: q('Có, vì nấm mọc lên từ mặt đất ẩm', 'Yes, since they grow on damp soil') },
          { text: q('Không, vì nấm không có lá xanh', 'No, since fungi have no green leaves') },
          { text: q('Có, vì nấm có cuống tròn như thân', 'Yes, since they have round stems') }
        ],
        answer: 1,
        reveal: q('Nấm là sinh vật nhưng không phải cây, vì nấm không có lá xanh để tự làm thức ăn từ ánh sáng. Hôm nay con sẽ thử xem mốc mọc trên bánh mì ra sao và phân biệt các nhóm nấm.', 'Fungi are living things, not plants, because they have no green leaves to make food from sunlight. Today you will test mould on bread and sort fungi groups.')
      },

      explore: {
        intro: q('Con thử đặt 3 lát bánh mì ở các nơi khác nhau, sang thẻ **Xếp 6 thẻ** phân nhóm nấm, rồi làm mục **Đoán trước**.', 'Place 3 bread slices in different spots, switch to **Sort 6 cards**, then try **Predict first**.'),
        widget: 's4-fungi/bread',
        tasks: [
          { id: 'watch-mold', auto: true, text: q('Bấm Thêm 1 ngày ít nhất 2 lần để so sánh số đốm mốc ở ba nơi để bánh.', 'Press Add 1 day at least twice to compare mould spots in the three places.') },
          { id: 'sort-fungi', auto: true, text: q('Sang thẻ Xếp 6 thẻ và xếp đúng cả 6 thẻ vào ba nhóm nấm.', 'Open Sort 6 cards and sort all 6 cards into the three groups.') },
          { id: 'predict-fridge', auto: true, text: q('Sang mục Đoán trước: đoán lát bánh có 1 đốm mốc cho vào tủ lạnh sẽ ra sao rồi bấm Xem kết quả.', 'In Predict first: predict what happens to a slice with 1 mould spot in the fridge, then view result.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Nấm có quanh ta: nấm ăn được, nấm men nở bánh, nấm mốc hỏng đồ và nấm độc.', 'Fungi live all around us: edible ones, bread yeast, food spoilage mould and poisonous wild kinds.') },
          { type: 'chain', title: q('Nấm không phải cây và có nhiều dạng', 'Fungi are not plants and take many forms'), items: [
            { svg: picNotPlant1, alt: q('Cây xanh đón nắng bên trái, nấm mọc trên gỗ mục bên phải.', 'Green plant in sunlight on the left, mushroom on a rotting log on the right.'),
              text: q('Nấm không có lá xanh, sống nhờ gỗ mục, đất hay thức ăn.', 'Fungi lack green leaves and feed on rotting wood, soil or food.') },
            { svg: picNotPlant2, alt: q('Ba dạng nấm: nấm mũ, nấm men tròn nhỏ và bánh có đốm mốc.', 'Three forms: cap mushroom, tiny round yeast and mouldy bread.'),
              text: q('Nấm có nhiều dạng như nấm mũ, nấm men và nấm mốc.', 'Fungi come in many forms: mushrooms, yeast and mould.') }
          ] },
          { type: 'chain', title: q('Nấm có ích quanh ta', 'Useful fungi around us'), items: [
            { svg: picUseful1, alt: q('Nấm hương và nấm rơm dùng làm thực phẩm.', 'Shiitake and straw mushrooms used as food.'),
              text: q('Nấm rơm, nấm hương bán ở chợ là thức ăn bổ dưỡng.', 'Market straw mushrooms and shiitake are nutritious foods.') },
            { svg: picUseful2, alt: q('Khối bột nhỏ có mũi tên sang khối bột nở to có bọt khí.', 'Small dough ball with arrow to larger risen dough with air bubbles.'),
              text: q('Nấm men giúp làm nở bánh mì và bánh bao mềm xốp.', 'Yeast helps bread and steamed buns rise soft and fluffy.') }
          ] },
          { type: 'check', question: { id: 'c-yeast', type: 'mcq',
            prompt: q('Khi trộn nấm men vào bột bánh bao rồi ủ ấm, vì sao khối bột phồng to và mềm xốp?', 'When baker’s yeast is mixed into warm bun dough, why does the dough rise and turn fluffy?'),
            options: [
              { text: q('Nấm men tạo bọt khí nhỏ trong bột', 'Yeast makes tiny gas bubbles inside'), correct: true, feedback: q('Đúng rồi! Nấm men hoạt động trong bột ấm, tạo các bọt khí nhỏ giúp bánh nở xốp.', 'Right! Yeast works in warm dough, making tiny gas bubbles that lift the dough.') },
              { text: q('Nấm men làm bột hút thêm nước lạnh', 'Yeast makes dough soak up cold water'), feedback: q('Bột phồng lên mà vẫn nhẹ và xốp. Con nghĩ xem bẻ bánh bao ra thì thấy gì bên trong.', 'The dough swells but stays light and soft. What do you see inside when you break a bun open?') },
              { text: q('Nấm men biến bột thành đường cứng', 'Yeast turns flour into hard sugar'), feedback: q('Bánh nở mềm xốp chứ không cứng lại. Nấm men tạo ra thứ gì làm khối bột phồng lên?', 'Risen dough gets soft and airy, not hard. What does yeast create inside the dough?') }
            ],
            explain: q('Nấm men là nấm có ích, tạo ra các bọt khí nhỏ giúp bột bánh mì và bánh bao nở xốp.', 'Baker’s yeast is a useful fungus that produces tiny gas bubbles to make dough rise.') } },
          { type: 'chain', title: q('Nấm mốc và nấm độc hoang dại', 'Mould and poisonous wild mushrooms'), items: [
            { svg: picDamp, alt: q('Lát bánh chỗ khô thoáng còn sạch, lát bánh chỗ ẩm và ấm có nhiều đốm mốc.', 'The slice in a dry airy place is clean; the slice in a damp warm place has many mould spots.'),
              text: q('Nấm mốc mọc nhanh ở chỗ ẩm và ấm.', 'Mould grows fast in damp, warm places.') },
            { svg: picHarm1, alt: q('Ổ bánh mì có đốm mốc xanh chỉ mũi tên vào thùng rác.', 'Bread with green mould spots pointing to a covered rubbish bin.'),
              text: q('Thức ăn mốc thì bỏ cả miếng, không ngửi vì hại đường thở.', 'Toss all mouldy food and do not sniff it, as it can harm breathing.') },
            { svg: picHarm2, alt: q('Hai cây nấm hoang, một trắng một đỏ.', 'Two wild mushrooms, one white and one red.'),
              text: q('Nấm hoang trắng hay đỏ đều có thể độc: không hái, không ăn.', 'Wild white or bright mushrooms can be toxic: never pick or eat.') }
          ] },
          { type: 'check', question: { id: 'c-not-fungi', type: 'mcq', prompt: q('Thứ nào dưới đây không phải do nấm gây ra?', 'Which of these is not caused by a fungus?'),
            options: [
              { text: q('Đốm xanh trên quả cam để lâu', 'Green spots on an old orange'), feedback: q('Cam để lâu ở chỗ ẩm thì nổi đốm, giống như lát bánh trong hình trên.', 'An old orange kept somewhere damp gets spots, like the bread slice above.') },
              { text: q('Vết nâu gỉ trên chiếc đinh sắt', 'Brown rust on an iron nail'), correct: true, feedback: q('Đúng rồi! Gỉ là do sắt gặp nước và không khí, không phải sinh vật mọc lên.', 'Right! Rust comes from iron meeting water and air. It is not a living thing.') },
              { text: q('Bột bánh bao ủ ấm phồng to lên', 'Warm bun dough puffing up'), feedback: q('Con nhớ lại người ta trộn thứ gì vào bột để bánh nở.', 'Recall what people mix into the dough to make buns rise.') }
            ],
            explain: q('Đốm trên cam là nấm mốc, bột nở nhờ nấm men. Gỉ sắt không phải sinh vật.', 'Orange spots are mould, and yeast makes dough rise. Rust is not a living thing.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nấm trắng thì lành, nấu chín là hết độc.”** Sai và rất nguy hiểm. Nhiều nấm độc màu trắng tinh và chất độc không mất khi nấu chín.', '**“White mushrooms are safe, and cooking removes poison.”** False and dangerous. Many deadly mushrooms are pure white and cooking does not destroy their toxins.') },
          { type: 'callout', kind: 'tip', text: q('Nếu ai đó lỡ ăn nấm lạ, báo ngay người lớn để đưa đi khám, kể cả khi chưa thấy đau bụng.', 'If someone eats an unknown mushroom, tell an adult right away to see a doctor, even before feeling sick.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 thẻ: nấm không phải cây; nấm có ích làm thức ăn và nở bánh; đồ mốc bỏ cả miếng không ngửi; nấm hoang có thể độc không hái không ăn.', 'Map of 4 cards: fungi are not plants; useful fungi for food and bread; toss mouldy food without sniffing; wild mushrooms can be poisonous, never pick or eat.'),
          caption: q('Bốn ý chính về nấm quanh ta.', 'Four key ideas on fungi around us.') },
        keyPoints: [
          { svg: picNotPlant1, alt: q('Cây xanh và nấm trên gỗ mục.', 'Plant and mushroom on log.'), text: q('Nấm không phải cây, không lá xanh.', 'Fungi are not plants.') },
          { svg: picUseful2, alt: q('Nấm men làm nở bột bánh.', 'Yeast rising dough.'), text: q('Nhiều nấm làm thức ăn, nở bánh.', 'Many fungi make food, bread.') },
          { svg: picHarm1, alt: q('Bỏ bánh mốc vào thùng rác.', 'Toss mouldy bread.'), text: q('Đồ mốc bỏ cả miếng, không ngửi.', 'Toss mouldy food; never sniff.') },
          { svg: picHarm2, alt: q('Nấm hoang trắng và đỏ.', 'Wild white and red mushrooms.'), text: q('Nấm hoang có thể độc: không ăn.', 'Wild mushrooms: never eat.') }
        ],
        links: [
          { lesson: 'b6-protists-fungi', note: q('Lên lớp 6, con sẽ quan sát kĩ hơn cấu tạo tế bào của nấm trong bài Nguyên sinh vật và nấm.', 'In Grade 6, you will inspect fungal cells more closely in Protists and fungi.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-dark-room', type: 'mcq', kind: 'connect',
            prompt: q('Trong phòng gần như tối có một chậu rau và một bịch nấm, ngày nào cũng tưới nước. Sau vài tuần thì sao?', 'A nearly dark room has a pot of greens and a bag of mushrooms, both watered daily. What happens after a few weeks?'),
            figure: { svg: picDim, alt: q('Phòng tối có chậu rau bên trái và bịch nấm bên phải.', 'A dim room with a pot of greens on the left and a mushroom bag on the right.') },
            options: [
              { text: q('Cả hai đều lớn tốt vì đủ nước', 'Both grow well with enough water'), feedback: q('Rau chỉ có nước thì đã đủ chưa? Con nhớ lại lá cây cần gì để làm ra thức ăn.', 'Is water enough for greens? Recall what leaves need to make food.') },
              { text: q('Rau lớn tốt, nấm héo dần', 'Greens grow well, mushrooms wilt'), feedback: q('Con nghĩ xem loại nào phải có ánh sáng mới làm ra thức ăn.', 'Think which one must have light to make its food.') },
              { text: q('Nấm vẫn mọc, rau yếu dần', 'Mushrooms grow, greens get weak'), correct: true, feedback: q('Đúng rồi! Rau thiếu ánh sáng, còn nấm lấy thức ăn có sẵn trong bịch.', 'Right! The greens lack light, while mushrooms use food already in the bag.') }
            ],
            explain: q('Cây cần ánh sáng để tự làm thức ăn. Nấm lấy thức ăn từ rơm hay mùn gỗ trong bịch.', 'Plants need light to make food. Mushrooms take food from the straw or sawdust in the bag.') },

          { id: 'p-forest-help', type: 'mcq', kind: 'explain',
            prompt: q('Trong rừng, nấm hay mọc trên lá rụng và gỗ đổ. Nấm giúp gì cho khu rừng?', 'In a forest, fungi often grow on fallen leaves and dead logs. How do they help the forest?'),
            options: [
              { text: q('Làm lá và gỗ mục dần, đất tốt hơn', 'They rot leaves and logs, feeding the soil'), correct: true, feedback: q('Đúng rồi! Nấm ăn lá, gỗ chết và trả lại chất cho đất nuôi cây.', 'Right! Fungi feed on dead leaves and wood and return useful matter to the soil.') },
              { text: q('Giữ cho lá rụng tươi được lâu hơn', 'They keep fallen leaves fresh longer'), feedback: q('Gỗ có nấm mọc lâu ngày thì cứng hơn hay mềm mục ra? Con nhớ lại khúc gỗ đầu bài.', 'Does a log with fungi get harder or softer over time? Recall the log at the start.') },
              { text: q('Dùng nắng làm thức ăn cho cây khác', 'They use sunlight to feed other plants'), feedback: q('Nấm có lá xanh để dùng ánh nắng không? Con xem lại hình cây xanh và nấm.', 'Do fungi have green leaves to use sunlight? Look back at the plant and the mushroom.') }
            ],
            explain: q('Nấm làm lá rụng và gỗ mục dần thành chất nuôi đất. Nếu thiếu nấm, lá rụng sẽ chất đống lâu hơn.', 'Fungi slowly turn dead leaves and wood into food for the soil. Without them, leaves would pile up longer.') },

          { id: 'p-error-mold', type: 'mcq', kind: 'find-error',
            prompt: q('Ổ bánh mì có một đốm mốc ở góc. Nam cắt bỏ góc đó rồi định ăn phần còn lại. Nam nhầm ở đâu?', 'A loaf has one mould spot in a corner. Nam cuts that corner off and plans to eat the rest. What is Nam’s mistake?'),
            options: [
              { text: q('Nam quên nướng nóng lại phần còn lại', 'Nam forgot to toast the rest'), feedback: q('Nướng lại không làm bánh mốc thành bánh an toàn. Con nghĩ về phần bánh mắt không thấy mốc.', 'Toasting does not make mouldy bread safe. Think about the part where no mould is seen.') },
              { text: q('Phần nhìn sạch vẫn có thể có mốc', 'The clean-looking part may hold mould'), correct: true, feedback: q('Bắt lỗi chuẩn rồi! Bánh mì xốp nên mốc lan vào trong mà mắt chưa thấy. Bỏ cả ổ.', 'Spot on! Bread is airy, so mould spreads inside unseen. Throw the whole loaf away.') },
              { text: q('Chỉ mốc đen mới hại, mốc xanh thì không', 'Only black mould is harmful, not green'), feedback: q('Nhìn màu không biết được mốc có hại hay không. Con nghĩ về bên trong ổ bánh xốp.', 'Colour does not tell if mould is harmful. Think about the inside of the airy loaf.') }
            ],
            explain: q('Bánh mì mềm và xốp nên mốc lan ngầm sang phần còn sạch. Đã mốc thì bỏ cả ổ.', 'Bread is soft and airy, so mould spreads unseen into the clean part. Throw it all away.') },

          { id: 'p-no-yeast', type: 'mcq', kind: 'what-if',
            prompt: q('Bà làm bánh bao mà quên cho nấm men vào bột. Bánh hấp xong sẽ thế nào?', 'Grandma makes buns but forgets to add yeast to the dough. What are the steamed buns like?'),
            options: [
              { text: q('Vẫn nở xốp vì hơi nước rất nóng', 'Still fluffy because steam is hot'), feedback: q('Hơi nóng làm bánh chín. Con nhớ lại thứ gì tạo bọt khí trong bột lúc ủ.', 'Steam cooks the buns. Recall what makes gas bubbles in the dough while it rests.') },
              { text: q('Đặc và cứng hơn vì ít bọt khí', 'Dense and firmer with few gas bubbles'), correct: true, feedback: q('Đúng rồi! Không có nấm men thì bột ít bọt khí nên bánh không xốp.', 'Right! Without yeast the dough has few gas bubbles, so the buns are not fluffy.') },
              { text: q('Nở to hơn vì không bị nấm ăn bột', 'Bigger, as no fungus eats the flour'), feedback: q('Nấm men có dùng chất trong bột thật, nhưng nó tạo ra gì để bánh phồng lên?', 'Yeast does use some of the dough, but what does it make that puffs the buns up?') }
            ],
            explain: q('Nấm men tạo bọt khí làm bột phồng lên. Thiếu nấm men thì bánh đặc và cứng.', 'Yeast makes gas bubbles that puff up the dough. Without it, buns are dense and firm.') }
        ]
      },

      apply: {
        intro: q('Biết cách ứng xử với nấm mọc hoang và cách cất thức ăn mùa ẩm giúp bảo vệ sức khoẻ cả nhà.', 'Knowing how to handle wild mushrooms and store food in damp weather protects the whole family.'),
        figure: { svg: picApply,
          alt: q('Cụm nấm trắng mọc hoang ngoài cỏ và một chiếc lọ kín khô ráo.', 'Wild white mushrooms on park grass and a sealed dry jar.'),
          caption: q('Nấm mọc hoang và cách giữ đồ ăn khô ráo.', 'Wild mushrooms and dry sealed storage.') },
        questions: [
          { id: 'a-wild-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Sau mưa, bãi cỏ công viên mọc cụm nấm trắng. Bạn rủ con hái. Con trả lời thế nào là đúng?', 'After rain, white mushrooms grow on the park grass. A friend wants to pick them. What is the right reply?'),
            options: [
              { text: q('“Nấm này sâu ăn được nên lành.”', '“Insects eat it, so it is safe.”'), feedback: q('Sâu và người khác nhau: nhiều nấm sâu ăn được mà vẫn rất độc với người. Con không hái nấm mọc hoang.', 'Insects differ from people: many mushrooms they eat are deadly to us. Never pick wild mushrooms.') },
              { text: q('“Tra ảnh thấy giống nấm ăn là được.”', '“If it matches a photo, it is fine.”'), feedback: q('Nhiều nấm độc trông giống hệt nấm ăn, xem ảnh không phân biệt được. Con không hái nấm mọc hoang.', 'Many poisonous mushrooms look just like edible ones, so photos cannot tell. Never pick wild mushrooms.') },
              { text: q('“Đừng hái, nấm trắng cũng có thể độc.”', '“Leave it, white ones can be deadly.”'), correct: true, feedback: q('Rất đúng! Không hái, không ăn nấm mọc hoang, dù màu gì.', 'Exactly! Never pick or eat wild mushrooms, whatever their colour.') }
            ],
            explain: q('Không nhìn màu, vết sâu hay ảnh để biết nấm lành. Ai lỡ ăn nấm lạ thì báo ngay người lớn để đi khám.', 'Colour, insect bites or photos never prove a mushroom is safe. If someone eats one, tell an adult and see a doctor at once.') },

          { id: 'a-humid-store', type: 'mcq', kind: 'real-world',
            prompt: q('Mùa nồm, nhà con vừa nướng bánh quy. Cất cách nào thì bánh lâu mốc nhất?', 'In damp weather, your family has just baked biscuits. Which way keeps them free of mould longest?'),
            options: [
              { text: q('Để bánh nguội rồi đậy kín trong lọ khô', 'Let them cool, then seal in a dry jar'), correct: true, feedback: q('Chuẩn rồi! Bánh nguội không còn bốc hơi, lọ khô kín ngăn hơi ẩm bên ngoài.', 'Right! Cool biscuits give off no steam, and a dry sealed jar keeps damp air out.') },
              { text: q('Cho ngay vào túi kín lúc còn nóng', 'Put them in a sealed bag while hot'), feedback: q('Bánh nóng bốc hơi nước. Con nghĩ xem hơi nước đó đi đâu khi túi đã buộc kín.', 'Hot biscuits give off steam. Where does that steam go once the bag is sealed?') },
              { text: q('Bày trên đĩa mở cho thoáng khí', 'Leave them on an open plate for air'), feedback: q('Mùa nồm thì không khí khô hay ẩm? Con nghĩ xem bánh để hở sẽ thế nào.', 'Is the air dry or damp in this weather? Think what happens to uncovered biscuits.') }
            ],
            explain: q('Mốc cần ẩm để mọc. Bánh nguội, lọ khô và đậy kín thì ít hơi ẩm nhất.', 'Mould needs damp to grow. Cool biscuits in a dry sealed jar meet the least damp.') }
        ],
        mission: q('Cùng người lớn mở tủ bếp (không tự nuôi mốc, không ngửi đồ mốc): kiểm tra xem bánh quy, mì khô hay nấm khô nhà mình đang được đậy kín ở chỗ khô ráo chưa.', 'With an adult, check the kitchen cupboard (never grow or sniff mould): see whether dry biscuits, noodles or dried mushrooms are sealed in dry containers.')
      },

      review: {
        cards: [
          { id: 'r-not-plant', front: q('Vì sao nấm không phải là cây xanh?', 'Why are fungi not green plants?'),
            back: q('Vì nấm không có lá xanh nên không tự làm ra thức ăn từ ánh sáng; nấm sống nhờ gỗ mục, đất hay thức ăn.', 'Fungi have no green leaves to make food from sunlight; they feed on rotting wood, soil or food.'),
            figure: { svg: picNotPlant1, alt: q('Cây xanh và nấm trên gỗ mục.', 'Plant and mushroom on log.') } },
          { id: 'r-forms', front: q('Kể tên ba dạng nấm quen thuộc quanh ta.', 'Name three familiar forms of fungi.'),
            back: q('Nấm mũ (như nấm rơm, nấm hương), nấm men (làm nở bánh) và nấm mốc (trên thức ăn ẩm).', 'Cap mushrooms (straw, shiitake), baker’s yeast and food mould.'),
            figure: { svg: picNotPlant2, alt: q('Nấm mũ, nấm men và nấm mốc.', 'Mushrooms, yeast and mould.') } },
          { id: 'r-mold-env', front: q('Nấm mốc phát triển nhanh trong điều kiện nào?', 'What conditions make mould grow fastest?'),
            back: q('Nơi ẩm ướt và ấm áp. Giữ thức ăn khô ráo, đậy kín giúp hạn chế nấm mốc.', 'Warm and damp places. Keeping food dry and sealed helps stop mould.') },
          { id: 'r-mold-toss', front: q('Bánh mì chỉ có một đốm mốc nhỏ thì xử lí thế nào?', 'What should you do if bread has just one small mould spot?'),
            back: q('Bỏ cả miếng vào thùng rác có nắp, không cắt ăn phần còn lại và không ngửi.', 'Throw the whole piece in a covered bin; do not cut and eat the rest or sniff it.') },
          { id: 'r-wild', front: q('Thấy nấm mọc hoang ngoài vườn hoặc lỡ có người ăn nấm lạ thì làm gì?', 'What to do if you see wild mushrooms or someone eats one?'),
            back: q('Tuyệt đối không hái, không ăn nấm mọc hoang kể cả nấm trắng. Lỡ ăn nấm lạ thì báo ngay người lớn đưa đi khám dù chưa thấy đau.', 'Never pick or eat wild mushrooms, even white ones. If eaten, tell an adult to get medical help at once even before feeling sick.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
