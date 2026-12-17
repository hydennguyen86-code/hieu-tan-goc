/* b6-biodiversity — Đa dạng sinh học
 * (KHTN 6, Chương VII Bài 38, Kết nối tri thức; trang 135–138).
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

  /* 1. Hook figure: Desert vs Rainforest — both warm, why so different? */
  function picHook() {
    var s = T(180, 22, 'Cùng khí hậu nóng: sao số loài khác hẳn?', 'Both are warm: why does diversity differ?', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Hoang mạc', 'Desert', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Khô hạn · ít loài', 'Dry · fewer species', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Rừng mưa nhiệt đới', 'Rainforest', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Mưa nhiều · rất đa dạng', 'Wet · rich diversity', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 1: What is biodiversity & food web links */
  function picFoodWeb() {
    var s = T(180, 22, 'Các loài gắn bó chặt chẽ trong tự nhiên', 'Species depend closely on one another', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Thực vật', 'Plants'),    d: q('Tạo thức ăn', 'Make food'),       c: GREEN },
      { x: 128, t: q('Động vật', 'Animals'),   d: q('Ăn cỏ · ăn thịt', 'Eat & balance'), c: ORANGE },
      { x: 242, t: q('Nấm · VK', 'Decomposers'), d: q('Phân huỷ rác', 'Recycle matter'), c: BLUE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 2: Causes & Consequences of biodiversity loss */
  function picLoss() {
    var s = T(180, 22, 'Nguyên nhân và hậu quả suy giảm', 'Causes and effects of biodiversity loss', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Nguyên nhân', 'Causes', { size: 15, fill: RED });
    s += T(91, 134, 'Phá rừng · săn bắt', 'Logging · poaching', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Hậu quả', 'Effects', { size: 15, fill: '#c2410c' });
    s += T(269, 134, 'Thiếu ăn · thiên tai', 'Scarcity · disasters', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: 3 Conservation measures (SGK Fig 38.9) */
  function picProtect() {
    var s = T(180, 22, 'Ba biện pháp bảo vệ đa dạng sinh học', 'Three biodiversity protection measures', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Trồng rừng', 'Plant trees'), d: q('Phủ xanh đất', 'Restore cover'),  c: GREEN },
      { x: 128, t: q('Khu bảo tồn', 'Parks'),      d: q('Vườn quốc gia', 'National parks'), c: BLUE },
      { x: 242, t: q('Cấm săn bắt', 'Ban trade'),  d: q('Bảo vệ loài quý', 'Protect rare'), c: RED }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Connect figure: Plants (b6-plants) + Animals (b6-animals) in one ecosystem */
  function picConnectEco() {
    var s = T(180, 22, 'Thực vật và Động vật (Bài 34, 36) tạo hệ sinh thái', 'Plants & Animals build ecosystems together', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(91, 90, 'Thực vật (Bài 34)', 'Plants', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Tạo thức ăn · giữ đất', 'Food & soil cover', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(269, 90, 'Động vật (Bài 36)', 'Animals', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Thụ phấn · cân bằng', 'Pollinate & balance', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Khái niệm', 'Meaning'),  n: q('rõ nhất ở số loài & nơi sống', 'seen in species & habitats'),        c: BLUE },
      { t: q('Vai trò', 'Roles'),      n: q('ổn định sự sống · tài nguyên · giảm thiên tai', 'stability · food · safety'), c: GREEN },
      { t: q('Bảo vệ', 'Protect'),     n: q('trồng rừng · khu bảo tồn · cấm săn bắt', 'reforest · parks · ban poaching'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ Đa dạng sinh học', 'Biodiversity overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-biodiversity',
    version: 1,
    minutes: 30,
    summary: q(
      'Hoang mạc và rừng mưa nhiệt đới đều nóng, sao rừng mưa lại có vô số loài sinh vật — và mất một loài có ảnh hưởng gì?',
      'Deserts and tropical rainforests are both warm—why do rainforests teem with life, and what happens if one species vanishes?'
    ),

    terms: [
      { vi: 'đa dạng sinh học', en: 'biodiversity', note: q('sự phong phú của sinh vật, biểu thị rõ nét nhất ở số lượng loài sinh vật và môi trường sống', 'richness of living things, most clearly seen in the number of species and habitats') },
      { vi: 'suy giảm đa dạng sinh học', en: 'biodiversity loss', note: q('giảm sút số lượng loài và môi trường sống do yếu tố tự nhiên và hoạt động của con người', 'decline in species and habitats caused by natural events and human activities') },
      { vi: 'khu bảo tồn thiên nhiên', en: 'nature reserve', note: q('khu vực được bảo vệ (cùng vườn quốc gia) nhằm giữ gìn môi trường sống và các loài sinh vật', 'protected area (alongside national parks) safeguarding habitats and wildlife') },
      { vi: 'rừng phòng hộ', en: 'protective forest', note: q('rừng giúp điều hoà khí hậu, giữ đất, hạn chế tác hại của thiên tai như lũ quét, sạt lở', 'forest that moderates climate, anchors soil, and reduces flood and landslide damage') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đa dạng sinh học', en: 'Biodiversity' }, url: 'https://www.youtube.com/watch?v=xbGfJgE20bE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đa dạng sinh học ở các môi trường', en: 'Biodiversity across habitats' }, url: 'https://www.youtube.com/watch?v=Fv-In0jfSYw' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Bảo vệ đa dạng sinh học', en: 'Protecting biodiversity' }, url: 'https://www.youtube.com/watch?v=XU6HMO9yDEM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('What is biodiversity and why does it matter kids (tiếng Anh)', 'Biodiversity for kids (English)'), url: search('what is biodiversity and why is it important for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Desert vs tropical rainforest biodiversity (tiếng Anh)', 'Habitats & biodiversity (English)'), url: search('desert vs tropical rainforest biodiversity for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Bạn Khoa xem phim về hoang mạc và nói: "Nơi nào trời nóng thì chắc chắn rất ít loài sinh vật sống được, còn nếu mất đi một vài loài nhỏ bé thì thiên nhiên cũng chẳng bị ảnh hưởng gì!"',
          'Watching a desert documentary, Khoa says: "Any hot place must have very few species, and losing one small species won’t affect nature at all!"'),
        figure: { svg: picHook(), alt: q('Hoang mạc khô hạn ít loài; rừng mưa nhiệt đới nóng ẩm mưa nhiều lại cực kì đa dạng loài.', 'Dry deserts have fewer species; warm wet rainforests have rich biodiversity.') },
        text: q('Cả hoang mạc và rừng mưa nhiệt đới đều nóng — vì sao đa dạng loài ở hai nơi lại khác xa nhau?', 'Both deserts and tropical rainforests are warm—why is biodiversity so different between them?'),
        prompt: q('Nhận xét nào đúng về đa dạng sinh học?', 'Which statement is true about biodiversity?'),
        options: [
          { text: q('Mọi nơi nóng đều ít loài và mất một loài không làm thay đổi hệ sinh thái', 'All warm places have few species and losing one species changes nothing') },
          { text: q('Rừng mưa nóng ẩm giàu nước rất đa dạng loài; các loài gắn bó nên mất một loài ảnh hưởng nhiều loài khác', 'Warm wet rainforests are richly diverse, and species depend on one another so losing one affects others') },
          { text: q('Chỉ có động vật to lớn mới tạo nên đa dạng sinh học', 'Only large animals contribute to biodiversity') }
        ],
        answer: 1,
        reveal: q('Nhiệt độ nóng không làm ít loài — chính sự thiếu nước ở hoang mạc mới giới hạn sinh vật, còn rừng mưa nóng ẩm lại cực kì phong phú! Mọi loài đều là mắt xích gắn bó nên mất một loài sẽ làm xáo trộn nhiều loài khác.',
          'Heat alone does not limit life—scarcity of water in deserts does, whereas warm wet rainforests teem with species! Because species are linked, losing even one ripples through the ecosystem.')
      },

      explore: {
        intro: q('Chọn giữa Hoang mạc và Rừng mưa nhiệt đới để so sánh đặc điểm khí hậu, nguồn nước và mức độ đa dạng loài.',
          'Switch between Desert and Tropical Rainforest to compare climate, water availability, and species diversity.'),
        widget: 'b6-biodiversity/compare-habitats',
        tasks: [
          { id: 'compare-both', auto: true, text: q('Xem và so sánh cả hai môi trường: Hoang mạc và Rừng mưa nhiệt đới.', 'Inspect and compare both habitats: Desert and Tropical Rainforest.') },
          { id: 'spot-water-role', auto: true, text: q('Nhận ra sự khác biệt về độ ẩm, lượng mưa làm thay đổi mức độ đa dạng loài.', 'Notice how rainfall and moisture shape species diversity.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đa dạng sinh học, vai trò và bảo vệ thiên nhiên', 'Biodiversity, its roles, and nature protection'),
            items: [
              {
                svg: picFoodWeb(),
                alt: q('Thực vật, động vật, nấm và vi khuẩn gắn bó qua mối quan hệ dinh dưỡng giúp ổn định sự sống.', 'Plants, animals, fungi, and bacteria depend on each other to keep life stable.'),
                text: q('Đa dạng sinh học thể hiện rõ nhất ở số loài; các loài gắn bó giúp duy trì ổn định sự sống.', 'Biodiversity shows most clearly in species richness; interconnected species keep ecosystems stable.')
              },
              {
                svg: picLoss(),
                alt: q('Phá rừng, săn bắt và yếu tố tự nhiên làm suy giảm đa dạng sinh học, gây thiếu tài nguyên và thiên tai.', 'Deforestation, poaching, and natural events reduce biodiversity, causing scarcity and disasters.'),
                text: q('Tự nhiên và con người (phá rừng, săn bắt) gây suy giảm đa dạng, dẫn đến thiếu lương thực, thiên tai.', 'Natural events and human actions (logging, poaching) reduce biodiversity, worsening scarcity and disasters.')
              },
              {
                svg: picProtect(),
                alt: q('Ba biện pháp chính: trồng rừng, lập vườn quốc gia/khu bảo tồn, nghiêm cấm săn bắt mua bán loài quý hiếm.', 'Three key steps: planting forests, creating national parks/reserves, banning illegal wildlife trade.'),
                text: q('Bảo vệ đa dạng sinh học bằng trồng rừng, lập vườn quốc gia và cấm săn bắt, buôn bán loài quý hiếm.', 'Protect biodiversity by planting forests, creating reserves, and banning illegal wildlife trade.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nghĩ "mất một loài nhỏ thì chẳng sao"! Trong lưới thức ăn (Hình 38.3 SGK), các loài hỗ trợ và khống chế lẫn nhau; một loài suy giảm sẽ kéo theo nhiều loài khác bị thiếu ăn hoặc bùng phát mất cân bằng.',
              'Never assume losing one species does not matter! In a food web, species support and regulate each other; losing one upsets many others.')
          },
          {
            type: 'check',
            question: {
              id: 'b6bd-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Theo SGK Bài 38, đa dạng sinh học biểu thị rõ nét nhất ở yếu tố nào?',
                'According to Textbook Lesson 38, biodiversity is most clearly expressed in which feature?'),
              options: [
                { text: q('Số lượng loài sinh vật', 'The number of living species'), correct: true, feedback: q('Chính xác! Đa dạng sinh học biểu thị rõ nét nhất ở số lượng loài sinh vật trong các môi trường sống.', 'Correct! Biodiversity is most clearly shown by the number of species.') },
                { text: q('Chiều cao trung bình của các tòa nhà trong thành phố', 'The average height of city buildings'), feedback: q('Đa dạng sinh học nói về sự phong phú của thế giới sinh vật, rõ nhất ở số lượng loài.', 'Biodiversity is about living organisms, most clearly seen in species richness.') },
                { text: q('Chỉ tính riêng số lượng các loài cây trồng trong vườn nhà', 'Only the count of garden crops grown by humans'), feedback: q('Đa dạng sinh học bao gồm mọi loài thực vật, động vật, nấm, vi sinh vật trong tự nhiên.', 'Biodiversity spans all plants, animals, fungi, and microbes in nature.') }
              ],
              explain: q('Đa dạng sinh học biểu thị rõ nét nhất ở số lượng loài sinh vật.', 'Biodiversity is most clearly reflected in the number of species.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6bd-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Trong rừng tự nhiên, nhiều loài nấm và vi khuẩn đóng vai trò quan trọng nào (SGK tr. 136)?',
                'In a natural forest, what vital role do many fungi and bacteria play (Textbook p. 136)?'),
              options: [
                { text: q('Phân huỷ xác hữu cơ giúp đất màu mỡ, sạch môi trường', 'Decomposing organic waste to enrich soil and clean nature'), correct: true, feedback: q('Chuẩn xác! Nấm và vi khuẩn phân huỷ biến xác sinh vật thành chất đơn giản, trả dinh dưỡng lại cho đất.', 'Spot on! Decomposer fungi and bacteria recycle organic waste into fertile soil.') },
                { text: q('Săn bắt các loài thú lớn để làm thức ăn cho cây rừng', 'Hunting large mammals to feed forest trees'), feedback: q('Nấm và vi khuẩn phân huỷ xác hữu cơ chứ không săn bắt thú lớn.', 'Fungi and bacteria decompose dead organic matter rather than hunting mammals.') },
                { text: q('Không có vai trò gì vì chúng quá nhỏ bé để tác động tới khu rừng', 'Playing no role because they are too small to affect the forest'), feedback: q('Dù nhỏ bé nhưng không có sinh vật phân huỷ thì xác lá, xác động vật sẽ chất đống và đất cạn dinh dưỡng.', 'Though tiny, decomposers are essential for recycling nutrients and cleaning forests.') }
              ],
              explain: q('Nấm và vi khuẩn phân huỷ xác động, thực vật và chất thải hữu cơ giúp đất màu mỡ và làm sạch môi trường.', 'Fungi and bacteria decompose organic matter, enriching soil and cleaning ecosystems.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ khái niệm, vai trò, nguyên nhân suy giảm và bảo vệ đa dạng sinh học.', 'Overview map of biodiversity meaning, roles, loss, and protection.') },
        keyPoints: [
          { svg: picFoodWeb(), alt: q('Quan hệ các loài.', 'Species links.'), text: q('Rõ nhất ở số loài; các loài gắn bó ổn định sự sống.', 'Shown in species richness; linked species keep nature stable.') },
          { svg: picLoss(), alt: q('Suy giảm đa dạng.', 'Biodiversity loss.'), text: q('Phá rừng, săn bắt làm giảm loài, gây thiếu thức ăn và thiên tai.', 'Logging and poaching cut species, causing scarcity and disasters.') },
          { svg: picProtect(), alt: q('Bảo vệ đa dạng.', 'Protection.'), text: q('Trồng rừng, lập khu bảo tồn, cấm săn bắt loài quý.', 'Plant forests, build reserves, and ban rare wildlife trade.') }
        ],
        links: [
          { lesson: 'b6-plants', note: q('Ôn lại Bài 34 (Thực vật): rừng thực vật giữ đất, điều hoà khí hậu và tạo nguồn thức ăn nền tảng.', 'Review Lesson 34 (Plants): forest plants anchor soil, regulate climate, and form the food base.') },
          { lesson: 'b6-animals', note: q('Ôn lại Bài 36 (Động vật): động vật tạo nên các mắt xích chuỗi thức ăn giúp cân bằng hệ sinh thái.', 'Review Lesson 36 (Animals): animals form vital food-chain links keeping ecosystems balanced.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6bd-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectEco(), alt: q('Thực vật (Bài 34) và Động vật (Bài 36) cùng xây dựng đa dạng sinh học của hệ sinh thái.', 'Plants and Animals together build ecosystem biodiversity.') },
            prompt: q('Liên hệ Bài 34 (Thực vật) và Bài 36 (Động vật): trong sơ đồ dinh dưỡng Hình 38.3 SGK, nếu toàn bộ THỰC VẬT trong hệ sinh thái biến mất thì chuyện gì xảy ra với các loài động vật?',
              'Connecting Plants and Animals: in Textbook Fig. 38.3, if all PLANTS vanished from the ecosystem, what would happen to the animals?'),
            options: [
              { text: q('Động vật ăn cỏ và cả động vật ăn thịt đều cạn thức ăn', 'Both herbivores and carnivores lose their food supply'), correct: true, feedback: q('Đúng rồi! Thực vật là nền tảng tạo chất hữu cơ và oxygen; mất thực vật sẽ làm sụp đổ cả hệ sinh thái.', 'Right! Plants form the food and oxygen base; losing them collapses the entire ecosystem.') },
              { text: q('Chỉ riêng thỏ và dê bị ảnh hưởng, còn sư tử và đại bàng vẫn sống bình thường mãi mãi', 'Only rabbits and goats are affected while lions and eagles live fine forever'), feedback: q('Sư tử và đại bàng ăn động vật ăn cỏ; khi động vật ăn cỏ mất đi thì thú ăn thịt cũng cạn mồi.', 'Predators depend on herbivores; when herbivores disappear, predators starve too.') },
              { text: q('Động vật ăn thịt tự chuyển sang quang hợp bằng ánh nắng Mặt Trời thay cho cây', 'Carnivores switch to photosynthesis using sunlight instead of plants'), feedback: q('Động vật là sinh vật dị dưỡng, không thể tự quang hợp như thực vật.', 'Animals are heterotrophs and cannot photosynthesize.') },
              { text: q('Đa dạng sinh học của khu rừng tăng vọt vì có thêm đất trống cho động vật chạy', 'Forest biodiversity surges because animals gain empty ground to run'), feedback: q('Mất thực vật làm mất nguồn thức ăn, nơi ở và gây sụp đổ đa dạng sinh học.', 'Losing plants destroys food, shelter, and biodiversity.') }
            ],
            explain: q('Thực vật là nguồn thức ăn nền tảng; mất thực vật làm động vật ăn cỏ và cả động vật ăn thịt đều suy giảm.', 'Plants are the primary food base; losing them causes both herbivores and predators to decline.')
          },
          {
            id: 'b6bd-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao đa dạng sinh học ở rừng mưa nhiệt đới cao hơn rất nhiều so với hoang mạc?',
              'Why is biodiversity in a tropical rainforest much higher than in a desert?'),
            options: [
              { text: q('Vì rừng mưa có khí hậu ấm áp, mưa nhiều, độ ẩm cao và nguồn thức ăn dồi dào', 'Because rainforests have warm temperatures, abundant rain, high moisture, and rich food'), correct: true, feedback: q('Tuyệt vời! Điều kiện nhiệt độ, nước và thức ăn thuận lợi giúp rất nhiều loài sinh vật cùng phát triển.', 'Great! Favourable warmth, water, and food allow far more species to thrive.') },
              { text: q('Vì rừng mưa nhiệt đới lúc nào cũng đóng băng lạnh giá quanh năm', 'Because tropical rainforests stay frozen in ice all year round'), feedback: q('Rừng mưa nhiệt đới có khí hậu nóng ẩm, mưa nhiều chứ không đóng băng.', 'Tropical rainforests are warm and rainy, not frozen.') },
              { text: q('Vì ở hoang mạc có quá nhiều sông suối và tán cây rậm rạp che khuất nắng', 'Because deserts have too many rivers and dense tree canopies blocking sun'), feedback: q('Hoang mạc khô hạn, rất thiếu nước và ít cây cối che phủ.', 'Deserts are dry with scarce water and sparse vegetation.') },
              { text: q('Vì con người mang tất cả các loài cá biển thả vào sống trên ngọn cây rừng mưa', 'Because humans moved all ocean fish to live in rainforest treetops'), feedback: q('Sự đa dạng cao của rừng mưa do điều kiện khí hậu nóng ẩm, giàu nước và thức ăn tự nhiên.', 'High rainforest diversity results from natural warm, wet, resource-rich conditions.') }
            ],
            explain: q('Rừng mưa nhiệt đới ấm áp, mưa nhiều, giàu nước và thức ăn nên nuôi dưỡng rất nhiều loài sinh vật.', 'Rainforests are warm, wet, and resource-rich, supporting far more species than dry deserts.')
          },
          {
            id: 'b6bd-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Long nói: "Suy giảm đa dạng sinh học hoàn toàn chỉ do thiên tai tự nhiên gây ra, còn việc chặt phá rừng hay săn bắt thú rừng không ảnh hưởng đến con người." Long sai ở đâu?',
              'Long says: "Biodiversity loss comes only from natural disasters; logging and wildlife hunting never harm humans." What is Long’s mistake?'),
            options: [
              { text: q('Do cả tự nhiên lẫn con người, gây thiếu ăn và tăng thiên tai', 'Caused by nature and humans, worsening scarcity and disasters'), correct: true, feedback: q('Rất tốt! Hoạt động phá rừng, săn bắt làm suy giảm đa dạng sinh học, kéo theo biến đổi khí hậu, thiên tai và khan hiếm tài nguyên.', 'Well done! Human logging and poaching drive biodiversity loss, hurting human food security and safety.') },
              { text: q('Long chỉ sai ở chỗ thiên tai tự nhiên không bao giờ ảnh hưởng đến sinh vật rừng', 'Long is only wrong because natural disasters never affect forest life'), feedback: q('Cả yếu tố tự nhiên và hoạt động của con người đều góp phần làm suy giảm đa dạng sinh học.', 'Both natural factors and human activities contribute to biodiversity loss.') },
              { text: q('Long nói đúng vì con người chỉ sống trong nhà nên không cần tài nguyên sinh vật', 'Long is right because humans live indoors and need no biological resources'), feedback: q('Lương thực, thực phẩm, nước sạch, thuốc men và khí hậu ổn định của con người đều nhờ đa dạng sinh học.', 'Humans rely directly on biodiversity for food, clean water, medicine, and climate stability.') },
              { text: q('Săn bắt thật nhiều thú quý hiếm giúp số loài trong rừng tăng lên nhanh hơn', 'Hunting rare wildlife makes forest species multiply faster'), feedback: q('Săn bắt quá mức đẩy nhiều loài tới nguy cơ tuyệt chủng.', 'Overhunting pushes rare species toward extinction.') }
            ],
            explain: q('Suy giảm đa dạng sinh học do cả tự nhiên và con người, gây thiếu tài nguyên, biến đổi khí hậu và thiên tai.', 'Both nature and humans cause biodiversity loss, worsening scarcity, climate change, and disasters.')
          },
          {
            id: 'b6bd-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong lưới thức ăn Hình 38.3 SGK (cú mèo ăn chuột; chuột ăn thực vật), nếu số lượng CÚ MÈO giảm mạnh đột ngột, điều gì dễ xảy ra?',
              'In Textbook Fig. 38.3 (owls eat mice; mice eat plants), if the OWL population drops sharply, what is likely to happen?'),
            options: [
              { text: q('Số lượng chuột có thể tăng lên nhiều hơn, làm tăng áp lực ăn hại thực vật', 'Mice can increase in number, putting heavier grazing pressure on plants'), correct: true, feedback: q('Hoàn toàn đúng! Ít thiên địch cú mèo hơn khiến chuột sinh sôi nhanh và ăn nhiều thực vật hơn.', 'Exactly! Fewer owls allow mice to multiply and consume more plants.') },
              { text: q('Tất cả loài chuột sẽ tự biến mất ngay lập tức trong cùng một ngày', 'All mice vanish automatically on the very same day'), feedback: q('Mất thiên địch săn mồi thường làm con mồi (chuột) tăng lên chứ không biến mất.', 'Losing a predator usually lets the prey (mice) increase.') },
              { text: q('Thực vật sẽ ngừng quang hợp vì không còn nghe tiếng cú mèo kêu ban đêm', 'Plants stop photosynthesizing without hearing owls hoot at night'), feedback: q('Thực vật chịu tác động qua lưới thức ăn khi số lượng chuột ăn thực vật tăng lên.', 'Plants are affected through the food web when more mice eat them.') },
              { text: q('Không có loài nào trong lưới thức ăn bị thay đổi số lượng dù chỉ một chút', 'No species in the food web changes in number at all'), feedback: q('Các loài có mối quan hệ dinh dưỡng khăng khít nên biến động một loài sẽ lan sang loài khác.', 'Linked species in a food web affect one another whenever one population shifts.') }
            ],
            explain: q('Giảm cú mèo làm chuột ít bị khống chế nên dễ tăng số lượng và ăn hại thực vật nhiều hơn.', 'Fewer owls mean less predation on mice, allowing mice to increase and eat more plants.')
          },
          {
            id: 'b6bd-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ngoài việc cung cấp lương thực và thực phẩm, đa dạng sinh học còn mang lại giá trị nào sau đây cho đời sống con người (SGK tr. 136)?',
              'Besides food, what other benefits does biodiversity give humans (Textbook p. 136)?'),
            options: [
              { text: q('Ổn định nguồn nước, cảnh quan du lịch và giảm thiên tai', 'Stable water, scenic tourism, and climate resilience'), correct: true, feedback: q('Quá chuẩn! Đa dạng sinh học còn tạo cảnh quan thiên nhiên đẹp và giúp giảm nhẹ tác hại thiên tai, khí hậu khắc nghiệt.', 'Spot on! Biodiversity supports water, scenic tourism, and climate resilience.') },
              { text: q('Tạo ra nhựa tổng hợp và xăng dầu nhân tạo trực tiếp trên cành cây', 'Producing synthetic plastic and petrol directly on tree branches'), feedback: q('Cây cối không tạo ra nhựa tổng hợp; đa dạng sinh học cung cấp nước, thực phẩm, cảnh quan và điều hoà khí hậu.', 'Trees do not grow synthetic plastic; biodiversity supplies water, food, scenery, and climate buffering.') },
              { text: q('Làm tăng thêm số cơn bão và lũ quét để đất trồng khô cằn nhanh hơn', 'Increasing storms and flash floods so farmland dries out faster'), feedback: q('Ngược lại, rừng phòng hộ giúp hạn chế tác hại thiên tai và giữ ẩm cho đất.', 'On the contrary, protective forests curb disasters and hold moisture.') },
              { text: q('Giúp con người không cần đến không khí hay nước uống hằng ngày nữa', 'Eliminating the human need for air and drinking water'), feedback: q('Con người luôn cần không khí và nước sạch mà đa dạng sinh học góp phần duy trì.', 'Humans depend on the clean air and water sustained by biodiversity.') }
            ],
            explain: q('Đa dạng sinh học giúp ổn định nguồn nước, tạo cảnh quan nghỉ dưỡng và giảm tác hại thiên tai.', 'Biodiversity stabilises water, provides scenic landscapes, and reduces disaster impacts.')
          },
          {
            id: 'b6bd-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Tác dụng chính của việc xây dựng hệ thống vườn quốc gia và khu bảo tồn thiên nhiên (Hình 38.9 SGK) là gì?',
              'What is the main purpose of building national parks and nature reserves (Textbook Fig. 38.9)?'),
            options: [
              { text: q('Bảo vệ môi trường sống và giữ gìn loài khỏi tuyệt chủng', 'Protecting natural habitats and keeping species from extinction'), correct: true, feedback: q('Chính xác! Vườn quốc gia và khu bảo tồn giữ an toàn nơi ở tự nhiên cho các loài hoang dã, đặc biệt loài quý hiếm.', 'Correct! National parks and reserves protect wild habitats and endangered species.') },
              { text: q('Biến toàn bộ rừng tự nhiên thành khu vực khai thác gỗ và săn bắn tự do', 'Turning natural forests into free logging and hunting zones'), feedback: q('Khu bảo tồn nghiêm cấm chặt phá rừng và săn bắt trái phép.', 'Nature reserves strictly forbid illegal logging and hunting.') },
              { text: q('Chỉ để nuôi nhốt duy nhất một loài vật nuôi trong chuồng sắt', 'Keeping only one single farm animal species inside iron cages'), feedback: q('Khu bảo tồn bảo vệ toàn bộ hệ sinh thái và sự đa dạng nhiều loài ngoài tự nhiên.', 'Reserves protect entire natural ecosystems and species diversity.') },
              { text: q('Chặt hết cây rừng tự nhiên để xây dựng nhà máy hóa chất bên trong', 'Clearing natural forest trees to build chemical factories inside'), feedback: q('Vườn quốc gia được lập ra để giữ nguyên vẹn thiên nhiên, không phá rừng xây nhà máy.', 'National parks preserve nature rather than clearing forests for factories.') }
            ],
            explain: q('Vườn quốc gia và khu bảo tồn bảo vệ hệ sinh thái tự nhiên và các loài sinh vật quý hiếm.', 'National parks and reserves protect natural ecosystems and endangered species.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về bảo vệ đa dạng sinh học vào các hành động thiết thực ở gia đình, nhà trường và khi đi tham quan thiên nhiên.',
          'Apply biodiversity conservation to practical actions at home, school, and when visiting nature.'),
        figure: { svg: picProtect(), alt: q('Trồng rừng, bảo vệ khu bảo tồn và không tiêu thụ sản phẩm từ loài quý hiếm.', 'Plant trees, protect reserves, and refuse products from rare wildlife.') },
        mission: q('Cùng lớp thiết kế một áp phích nhỏ tuyên truyền 3 việc học sinh có thể làm để bảo vệ đa dạng sinh học (trồng cây, không xả rác, nói không với mua bán động vật hoang dã).',
          'Create a small class poster with 3 student actions to protect biodiversity (plant trees, avoid littering, refuse illegal wildlife products).'),
        questions: [
          {
            id: 'b6bd-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picProtect(), alt: q('Các hành động bảo vệ đa dạng sinh học phù hợp với học sinh.', 'Student-friendly biodiversity protection actions.') },
            prompt: q('Khi đi tham quan vườn quốc gia cùng trường (kết hợp Bài 38–39 SGK), nhóm việc làm nào thể hiện đúng ý thức bảo vệ đa dạng sinh học?',
              'On a school trip to a national park, which set of actions best protects biodiversity?'),
            options: [
              { text: q('Không xả rác, không bẻ cây, chỉ chụp ảnh thay vì bắt thú', 'Avoid littering or picking plants; photograph wildlife instead'), correct: true, feedback: q('Rất tinh ý! Giữ nguyên vẹn môi trường sống, không xả rác và không bắt giữ sinh vật hoang dã là cách bảo vệ thiết thực nhất.', 'Smart! Leaving habitats undisturbed, avoiding litter, and photographing wildlife protects nature.') },
              { text: q('Bắt thật nhiều bướm lạ và nhổ cây hoa rừng đem về nhà trồng thử cho đẹp', 'Catch rare butterflies and uproot wild forest flowers to bring home'), feedback: q('Nhổ cây rừng và bắt động vật hoang dã làm tổn hại trực tiếp đến hệ sinh thái khu bảo tồn.', 'Uprooting wild plants and catching wildlife harms protected ecosystems.') },
              { text: q('Đốt lửa trại sát gốc cây khô trong rừng và vứt chai nhựa lại ven suối', 'Build campfires near dry trees and leave plastic bottles by the stream'), feedback: q('Đốt lửa dễ gây cháy rừng và rác nhựa làm ô nhiễm môi trường sống của sinh vật.', 'Fires risk wildfires and plastic trash pollutes wildlife habitats.') },
              { text: q('Mua các món đồ làm từ mai rùa biển hoặc sừng thú quý hiếm làm quà lưu niệm', 'Buy souvenirs made from sea-turtle shells or rare animal horns'), feedback: q('Không mua bán, tiêu thụ sản phẩm từ động vật quý hiếm để chấm dứt nạn săn bắt trái phép.', 'Refuse products made from endangered species to help stop illegal poaching.') }
            ],
            explain: q('Khi tham quan thiên nhiên cần giữ vệ sinh, không bẻ cây, không bắt hay mua sản phẩm từ loài quý hiếm.', 'In nature, avoid littering, picking plants, catching wildlife, or buying endangered-species products.')
          },
          {
            id: 'b6bd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ở vùng ven biển nước ta, việc trồng và bảo vệ rừng phòng hộ ven biển (như rừng đước, rừng ngập mặn) mang lại lợi ích trực tiếp nào cho người dân?',
              'Along Vietnam’s coast, what direct benefit does planting and protecting coastal forests (like mangroves) give local people?'),
            options: [
              { text: q('Chắn sóng gió giảm tác hại thiên tai, giữ đất và tạo nơi sinh sống cho nhiều loài thủy sản', 'Buffers storms and waves, anchors soil, and shelters diverse aquatic life'), correct: true, feedback: q('Chuẩn luôn! Rừng phòng hộ vừa hạn chế thiên tai, xói lở bờ biển vừa nuôi dưỡng đa dạng sinh học thủy sản.', 'Right on! Coastal protective forests buffer storms, hold soil, and nurture aquatic biodiversity.') },
              { text: q('Làm cạn kiệt hoàn toàn nước biển để mở đường cao tốc ra đảo', 'Dries up the sea completely to build a highway to islands'), feedback: q('Rừng phòng hộ bảo vệ bờ biển trước sóng gió và xói lở, không làm cạn biển.', 'Coastal forests shield shorelines from waves and erosion.') },
              { text: q('Xua đuổi hết mọi loài cá, tôm và chim biển ra khỏi vùng ven bờ', 'Drives all fish, shrimp, and seabirds away from the coast'), feedback: q('Ngược lại, rừng ngập mặn là nơi trú ẩn và sinh sản giàu dinh dưỡng cho cá, tôm, chim.', 'On the contrary, mangroves shelter and nurture fish, shrimp, and birds.') },
              { text: q('Không có tác dụng gì ngoài việc che khuất tầm nhìn ra ngoài khơi', 'Serves no purpose except blocking the ocean view'), feedback: q('Rừng phòng hộ đóng vai trò sống còn trong giảm nhẹ thiên tai và bảo vệ đa dạng sinh học.', 'Protective forests play a vital role in reducing disasters and preserving biodiversity.') }
            ],
            explain: q('Rừng phòng hộ giúp chắn sóng gió, giảm thiên tai, giữ đất và bảo vệ nơi sống cho nhiều loài sinh vật.', 'Protective forests buffer storms, reduce disasters, anchor soil, and shelter wildlife.')
          },
          {
            id: 'b6bd-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Giải thích vì sao bảo vệ đa dạng sinh học chính là bảo vệ cuộc sống của con người, và nêu 3 biện pháp bảo vệ đa dạng sinh học theo SGK.',
              'Explain why protecting biodiversity protects human life, and state 3 biodiversity conservation measures from the textbook.'),
            points: [
              q('Cung cấp nước, lương thực, tài nguyên, điều hoà khí hậu và giảm nhẹ thiên tai', 'Provides water, food, resources, climate moderation, and disaster reduction'),
              q('Suy giảm đa dạng gây thiếu thức ăn, biến đổi khí hậu và gia tăng thiên tai', 'Loss causes scarcity, climate change, and worse natural disasters'),
              q('3 biện pháp: trồng/bảo vệ rừng, lập vườn quốc gia/khu bảo tồn, cấm săn bắt loài quý', '3 measures: plant/protect forests, build parks/reserves, ban poaching/trade')
            ],
            model: q('Đa dạng sinh học cung cấp nước, lương thực, điều hoà khí hậu và giảm thiên tai; suy giảm sẽ gây thiếu tài nguyên. Ba biện pháp bảo vệ: trồng và bảo vệ rừng, xây dựng vườn quốc gia và khu bảo tồn, nghiêm cấm săn bắt, buôn bán loài quý hiếm.',
              'Biodiversity provides water, food, climate moderation, and disaster protection; losing it causes scarcity and harsher disasters. Three measures: plant and protect forests, establish national parks and reserves, and ban poaching and trading rare species.'),
            explain: q('Liên kết được vai trò sống còn của đa dạng sinh học với con người và nêu đủ 3 biện pháp bảo vệ.', 'Connect biodiversity’s vital role for humans and list 3 conservation measures.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-bd-def', front: q('Đa dạng sinh học biểu thị rõ nét nhất ở điều gì?', 'What most clearly shows biodiversity?'), back: q('Biểu thị rõ nét nhất ở số lượng loài sinh vật (cùng sự phong phú của các môi trường sống trên cạn, dưới nước).', 'Most clearly shown by the number of living species across land and water habitats.'), figure: { svg: picFoodWeb(), alt: q('Đa dạng loài sinh vật.', 'Species diversity.') } },
          { id: 'r-bd-hab', front: q('So sánh đa dạng loài ở hoang mạc và rừng mưa nhiệt đới.', 'Compare species diversity in deserts vs tropical rainforests.'), back: q('Hoang mạc khô hạn thiếu nước nên ít loài hơn; rừng mưa nhiệt đới nóng ẩm, mưa nhiều, giàu thức ăn nên cực kì đa dạng loài.', 'Dry deserts have fewer species; warm wet rainforests have abundant water and food, supporting rich diversity.'), figure: { svg: picHook(), alt: q('Hoang mạc và rừng mưa.', 'Desert vs rainforest.') } },
          { id: 'r-bd-role', front: q('Nêu vai trò của đa dạng sinh học với tự nhiên và con người.', 'State biodiversity’s roles for nature and humans.'), back: q('Ổn định sự sống, điều hoà khí hậu, giữ đất nước, phân huỷ hữu cơ; cung cấp lương thực, cảnh quan và giảm tác hại thiên tai.', 'Stabilises life, moderates climate, protects soil/water, recycles waste; supplies food, scenery, and disaster protection.'), figure: { svg: picConnectEco(), alt: q('Thực vật và động vật.', 'Plants and animals.') } },
          { id: 'r-bd-loss', front: q('Nguyên nhân và hậu quả của suy giảm đa dạng sinh học là gì?', 'What causes biodiversity loss and what are its effects?'), back: q('Do yếu tố tự nhiên và con người (phá rừng, săn bắt, ô nhiễm). Hậu quả: khan hiếm lương thực, biến đổi khí hậu, gia tăng thiên tai, tuyệt chủng.', 'Caused by natural events and human actions (logging, poaching, pollution). Effects: food scarcity, climate change, disasters, extinction.'), figure: { svg: picLoss(), alt: q('Suy giảm đa dạng sinh học.', 'Biodiversity loss.') } },
          { id: 'r-bd-pro', front: q('Nêu các biện pháp bảo vệ đa dạng sinh học theo SGK.', 'State biodiversity conservation measures per the textbook.'), back: q('Trồng và bảo vệ rừng, xây dựng vườn quốc gia và khu bảo tồn, nghiêm cấm khai thác/mua bán loài quý hiếm, tuyên truyền luật bảo vệ môi trường.', 'Plant and protect forests, build national parks/reserves, ban illegal wildlife trade, promote environmental laws.'), figure: { svg: picProtect(), alt: q('Bảo vệ đa dạng sinh học.', 'Protecting biodiversity.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
