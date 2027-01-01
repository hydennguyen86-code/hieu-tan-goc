/* s3-home-hygiene: Vệ sinh xung quanh nhà (TNXH 3 · Bài 3).
 * Grade 3, science, HK I. Visual-first SVG + yard-clean widget.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;
  var D = KL.widgets['s3-home-hygiene/yard-clean'].draw;

  function b(vi, en) { return { vi: vi, en: en }; }
  function term(vi, en, noteVi, noteEn) { return { vi: vi, en: en, note: b(noteVi, noteEn) }; }
  var INK = '#1e293b', GREEN = '#15803d', BLUE = '#0284c7', RED = '#dc2626', AMBER = '#b45309', SLATE = '#475569';

  /* --- SVG figures (400-wide card, font-size >= 22 for vi) --- */
  function dirtyYard() {
    return '<rect x="12" y="142" width="180" height="68" rx="8" fill="#fed7aa"/>' +
      D.g(60, 150, 0.72, D.bucketIcon()) +
      D.g(142, 156, 0.72, D.tireIcon()) +
      D.g(102, 182, 0.65, D.peelIcon()) +
      D.mosquitoIcon(76, 98, 0.85) +
      D.mosquitoIcon(140, 106, 0.8) +
      S.t(102, 42, 'Sân bẩn', 'Messy yard', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
  }

  function figBeforeAfter() {
    var inner =
      '<rect x="12" y="14" width="180" height="196" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      dirtyYard() +
      '<rect x="208" y="14" width="180" height="196" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="208" y="142" width="180" height="68" rx="8" fill="#bbf7d0"/>' +
      '<g transform="translate(268 164) rotate(180) scale(0.7)">' + D.bucketIcon() + '</g>' +
      '<path d="M336,166 L336,128" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="324" cy="132" rx="12" ry="7" fill="#22c55e"/>' +
      '<ellipse cx="348" cy="132" rx="12" ry="7" fill="#22c55e"/>' +
      '<circle cx="356" cy="96" r="14" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/>' +
      S.t(298, 42, 'Sân sạch', 'Clean yard', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 224);
  }

  /* Hook figure: messy yard only; the right half is "?" so the overturned bucket (hook answer) is not shown */
  function figHook() {
    var inner =
      '<rect x="12" y="14" width="180" height="196" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      dirtyYard() +
      '<rect x="208" y="14" width="180" height="196" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="8 6"/>' +
      '<text x="298" y="144" text-anchor="middle" font-size="90" font-weight="800" fill="#0284c7">?</text>';
    return S.card(inner, 224);
  }

  function figMosquitoCycle() {
    var inner =
      '<rect x="6" y="12" width="388" height="316" rx="14" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2.5"/>' +
      '<g class="stage-node">' +
      '<rect x="12" y="28" width="180" height="118" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>' +
      '<ellipse cx="102" cy="64" rx="34" ry="12" fill="#bae6fd"/>' +
      '<circle cx="89" cy="62" r="4" fill="#1e293b"/><circle cx="99" cy="60" r="4" fill="#1e293b"/>' +
      '<circle cx="109" cy="62" r="4" fill="#1e293b"/><circle cx="97" cy="67" r="4" fill="#1e293b"/>' +
      S.t(102, 108, '1. Trứng', '1. Eggs', { size: 22, weight: 800, fill: INK, anchor: 'middle' }) +
      '</g>' +
      '<g class="stage-node">' +
      '<rect x="208" y="28" width="180" height="118" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>' +
      '<ellipse cx="298" cy="64" rx="36" ry="13" fill="#bae6fd"/>' +
      '<path d="M279,66 Q291,54 301,64 Q309,72 317,60" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>' +
      S.t(298, 108, '2. Lăng quăng', '2. Larva', { size: 22, weight: 800, fill: INK, anchor: 'middle' }) +
      '</g>' +
      '<g class="stage-node">' +
      '<rect x="208" y="190" width="180" height="118" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>' +
      '<ellipse cx="298" cy="226" rx="34" ry="12" fill="#bae6fd"/>' +
      '<circle cx="295" cy="224" r="9" fill="#334155"/><path d="M301,230 Q311,238 303,242" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      S.t(298, 270, '3. Quăng', '3. Pupa', { size: 22, weight: 800, fill: INK, anchor: 'middle' }) +
      '</g>' +
      '<g class="stage-node">' +
      '<rect x="12" y="190" width="180" height="118" rx="12" fill="#fff" stroke="#dc2626" stroke-width="2.5"/>' +
      D.mosquitoIcon(102, 224, 1.0) +
      S.t(102, 270, '4. Muỗi', '4. Mosquito', { size: 22, weight: 800, fill: RED, anchor: 'middle' }) +
      '</g>' +
      '<path d="M194,86 L204,86" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="208,86 199,80 199,92" fill="#0284c7"/>' +
      '<path d="M298,152 L298,182" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="298,186 292,176 304,176" fill="#0284c7"/>' +
      '<path d="M206,248 L196,248" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="192,248 201,242 201,254" fill="#0284c7"/>' +
      '<path d="M102,184 L102,154" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="102,150 96,160 108,160" fill="#dc2626"/>';
    return S.card(inner, 340);
  }

  function figThreeBins() {
    var inner =
      '<rect x="12" y="12" width="376" height="206" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>' +
      D.trashBin(76, 74, '#4ade80', '#15803d') +
      S.t(76, 152, 'Hữu cơ', 'Organic', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      D.trashBin(200, 74, '#fbbf24', '#b45309') +
      S.t(200, 152, 'Tái chế', 'Recycle', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      D.trashBin(324, 74, '#94a3b8', '#475569') +
      S.t(324, 152, 'Rác khác', 'Other', { size: 22, weight: 800, fill: SLATE, anchor: 'middle' });
    return S.card(inner, 230);
  }

  function figWashHands() {
    var inner =
      '<rect x="12" y="12" width="376" height="206" rx="14" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2.5"/>' +
      '<path d="M152,26 L200,26 L200,50" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M200,56 Q192,82 200,104 Q208,82 200,56 Z" fill="#38bdf8"/>' +
      '<circle cx="164" cy="96" r="12" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<circle cx="236" cy="94" r="14" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<circle cx="182" cy="116" r="9" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<circle cx="220" cy="118" r="10" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="150" y="96" width="44" height="26" rx="12" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>' +
      '<rect x="206" y="96" width="44" height="26" rx="12" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>' +
      S.t(200, 158, 'Rửa tay xà phòng', 'Wash with soap', { size: 24, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 230);
  }

  function figOverturn() {
    var inner =
      '<rect x="12" y="12" width="376" height="206" rx="14" fill="#ecfeff" stroke="#67e8f9" stroke-width="2.5"/>' +
      '<g transform="translate(120 82) rotate(180) scale(1.1)">' + D.bucketIcon() + '</g>' +
      '<path d="M180,82 L226,82" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>' +
      '<polygon points="232,82 220,74 220,90" fill="#0284c7"/>' +
      '<circle cx="294" cy="82" r="34" fill="#dcfce7" stroke="#16a34a" stroke-width="3.5"/>' +
      '<path d="M278,82 l12,12 l22,-24" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      S.t(200, 158, 'Úp ngược, hết lăng quăng', 'Overturn, no larvae', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 230);
  }

  function figSummary() {
    var inner =
      '<rect x="12" y="12" width="376" height="230" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.trashBin(92, 82, '#4ade80', '#15803d') +
      '<g transform="translate(200 84) rotate(180) scale(0.95)">' + D.bucketIcon() + '</g>' +
      '<circle cx="308" cy="82" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<path d="M308,60 Q296,82 308,98 Q320,82 308,60 Z" fill="#38bdf8"/>' +
      S.t(200, 174, 'Sạch sân · Hết nước đọng', 'Clean yard · No puddles', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 254);
  }

  var ALT_YARD = b('Hình so sánh sân bẩn có xô nước đọng, lốp xe cũ, muỗi và sân sạch đã úp ngược xô.', 'Comparison of a messy yard with standing water and mosquitoes versus a clean yard with an overturned bucket.');
  var ALT_HOOK = b('Sân bẩn có xô đọng nước, lốp xe cũ, vỏ chuối và muỗi; bên cạnh là một dấu hỏi.', 'A messy yard with a bucket of water, an old tyre, a banana peel and mosquitoes; next to it, a question mark.');
  var ALT_CYCLE = b('Sơ đồ vòng đời muỗi 4 giai đoạn: trứng, lăng quăng, quăng và muỗi trưởng thành.', 'Four-stage mosquito life cycle diagram: eggs, larva, pupa, and adult mosquito.');
  var ALT_BINS = b('Ba thùng rác phân loại: hữu cơ, tái chế và rác khác.', 'Three sorted rubbish bins: organic, recycle, and general rubbish.');
  var ALT_OVERTURN = b('Chiếc xô úp ngược kèm dấu tích xanh báo hết nước đọng và lăng quăng.', 'An overturned bucket with a green check showing no standing water or larvae.');
  var ALT_WASH = b('Đôi bàn tay rửa sạch với nước và bọt xà phòng dưới vòi nước.', 'Hands washing under a water tap with soap bubbles.');
  var ALT_SUM = b('Tổng hợp ba việc giữ sạch quanh nhà: phân loại rác, úp ngược xô và rửa tay.', 'Summary of three home hygiene habits: sorting rubbish, overturning buckets, and washing hands.');

  KL.registerLesson({
    id: 's3-home-hygiene',
    version: 2,
    minutes: 20,
    summary: b(
      'Vì sao chiếc xô đọng nước mưa ngoài sân lại liên quan đến bệnh sốt xuất huyết? Con cùng tìm hiểu nhé!',
      'Why does a rainwater bucket in the yard link to dengue fever? Let us find out!'
    ),
    terms: [
      term('lăng quăng (bọ gậy)', 'mosquito larva', 'Ấu trùng muỗi sống trong nước đọng, sau lớn thành muỗi.', 'Young mosquitoes living in standing water before becoming adults.'),
      term('rác hữu cơ', 'organic waste', 'Rác dễ phân huỷ như vỏ trái cây, rau thừa, lá khô.', 'Waste that decays easily like fruit peels, scraps, and dry leaves.'),
      term('rác tái chế', 'recyclable waste', 'Rác sạch như chai nhựa, giấy có thể làm thành đồ mới.', 'Clean waste like plastic bottles and paper that can be made into new items.'),
      term('nước đọng', 'standing water', 'Nước nằm yên lâu ngày trong xô, lốp xe, vỏ lon, chậu cây.', 'Water sitting still in buckets, tires, cans, or plant trays.')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sức Khoẻ Đời Sống', verified: '2026-12-16',
        title: { vi: 'Phòng sốt xuất huyết tại nhà: diệt lăng quăng', en: 'Stopping dengue at home: no mosquito larvae' },
        url: 'https://www.youtube.com/watch?v=pU0yH7r7A1k' },
      { kind: 'video', lang: 'vi', source: 'Thư viện Bé con', verified: '2026-12-16',
        title: { vi: 'Bé học phân loại rác đúng thùng', en: 'Children learn to sort rubbish into bins' },
        url: 'https://www.youtube.com/watch?v=DP_Wa0bvdc0' },
      { kind: 'video', lang: 'vi', source: 'Thỏ nhí TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình phân loại rác giữ nhà sạch', en: 'Cartoon: sorting rubbish to keep home clean' },
        url: 'https://www.youtube.com/watch?v=bciTLBt9iM4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('Vòng đời của muỗi cho thiếu nhi (tiếng Anh)', 'Mosquito life cycle for kids'),
        url: 'https://www.youtube.com/results?search_query=mosquito+life+cycle+for+kids+science' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('Phân loại rác tái chế cho trẻ em (tiếng Anh)', 'Sorting trash and recycling for kids'),
        url: 'https://www.youtube.com/results?search_query=sorting+trash+and+recycling+for+kids' }
    ],
    steps: {
      hook: {
        scenario: b(
          'Cơn mưa rào vừa tạnh, chiếc xô đặt ngoài sân nhà đọng đầy nước mưa trong vắt.',
          'After a rain shower, an open bucket in the yard is full of clear rainwater.'
        ),
        prompt: b(
          'Con nên làm gì với chiếc xô đọng nước mưa đó?',
          'What should you do with that rainwater bucket?'
        ),
        figure: { svg: figHook(), alt: ALT_HOOK },
        options: [
          { text: b('Để nguyên vì nước rất trong', 'Leave it since the water is clear') },
          { text: b('Đổ hết nước rồi úp ngược xô', 'Empty the water and overturn it') },
          { text: b('Đậy hờ một chiếc lá lên trên', 'Cover it loosely with a leaf') }
        ],
        answer: 1,
        reveal: b(
          'Muỗi vằn truyền bệnh sốt xuất huyết rất thích đẻ trứng trong nước trong đọng lâu ngày. Đổ nước và úp ngược xô là cách chặn muỗi ngay từ đầu.',
          'Mosquitoes that spread dengue love laying eggs in clear standing water. Emptying and overturning the bucket stops them early.'
        )
      },
      explore: {
        intro: b(
          'Con hãy bấm chọn từng vật ngoài sân rồi bấm cách xử lí đúng bên dưới để dọn sạch sân nhà nhé.',
          'Tap each item in the yard, then tap the right action below to clean up the yard.'
        ),
        widget: 's3-home-hygiene/yard-clean',
        tasks: [
          { id: 'clear-water', auto: true, text: b('Xử lí xong 2 vật có nước đọng (xô và lốp xe cũ)', 'Handle both items with standing water (bucket and old tyre)') },
          { id: 'sort-organic', auto: true, text: b('Bỏ đúng 2 món rác hữu cơ (vỏ chuối và lá khô)', 'Sort both organic items (banana peel and dry leaves)') },
          { id: 'clean-all', auto: true, text: b('Dọn đúng hết cả 6 vật ngoài sân', 'Clean up all 6 yard items correctly') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { svg: figBeforeAfter(), alt: ALT_YARD, text: b('Sân bẩn thu hút ruồi, muỗi, chuột gây bệnh.', 'A dirty yard attracts disease-carrying flies, mosquitoes, and rats.') },
              { svg: figMosquitoCycle(), alt: ALT_CYCLE, text: b('Muỗi đẻ trứng trong nước đọng rồi nở thành lăng quăng.', 'Mosquitoes lay eggs in standing water that hatch into larvae.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Nước mưa hay nước máy đọng trong xô, lốp xe, khay chậu cây tuy rất trong nhưng muỗi vằn vẫn đẻ trứng. Không có lăng quăng thì không có sốt xuất huyết.',
              'Even clear rainwater in buckets, tires, or plant trays lets mosquitoes lay eggs. No larvae means no dengue fever.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3hh-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Muỗi vằn truyền bệnh sốt xuất huyết thường đẻ trứng ở đâu?', 'Where do dengue mosquitoes usually lay eggs?'),
              options: [
                { text: b('Chỉ ở ao bùn thật đục ngoài đồng', 'Only in very muddy outdoor ponds'), correct: false,
                  feedback: b('Muỗi vằn lại thích nước trong đọng trong đồ vật quanh nhà hơn ao bùn.', 'Dengue mosquitoes actually prefer clear standing water around homes.') },
                { text: b('Vật chứa nước đọng quanh nhà', 'Containers with standing water'), correct: true,
                  feedback: b('Xô, lu, lốp xe, vỏ lon đọng nước là nơi muỗi đẻ trứng và nở lăng quăng.', 'Buckets, jars, tyres, and cans with standing water breed mosquito larvae.') },
                { text: b('Trên nền xi măng khô ráo ngoài sân', 'On dry concrete yard floors'), correct: false,
                  feedback: b('Trứng muỗi cần có nước đọng mới nở thành lăng quăng được.', 'Mosquito eggs need standing water to hatch into larvae.') }
              ],
              explain: b('Muỗi vằn đẻ trứng vào các vật chứa nước đọng quanh nhà, kể cả nước trong.', 'Dengue mosquitoes lay eggs in standing water containers around the home, even clear water.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: figThreeBins(), alt: ALT_BINS, text: b('Phân loại rác thành hữu cơ, tái chế và rác khác.', 'Sort rubbish into organic, recyclable, and general waste.') },
              { svg: figOverturn(), alt: ALT_OVERTURN, text: b('Úp ngược đồ chứa nước không dùng tới.', 'Overturn unused containers so rain cannot collect.') },
              { svg: figWashHands(), alt: ALT_WASH, text: b('Giữ nhà vệ sinh sạch và rửa tay bằng xà phòng.', 'Keep the toilet clean and wash hands with soap.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 's3hh-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Sau khi quét sân và bỏ rác xong, con cần làm gì ngay?', 'What should you do right after sweeping and throwing away rubbish?'),
              options: [
                { text: b('Lau tay qua quần áo rồi ăn', 'Wipe hands on clothes, then eat'), correct: false,
                  feedback: b('Lau vào quần áo không làm sạch vi khuẩn bám trên tay con.', 'Wiping on clothes does not remove germs from your hands.') },
                { text: b('Rửa tay sạch bằng xà phòng', 'Wash hands well with soap'), correct: true,
                  feedback: b('Xà phòng giúp rửa trôi bụi bẩn và vi khuẩn gây bệnh trên tay.', 'Soap washes away dirt and disease-causing germs on your hands.') },
                { text: b('Chỉ vỗ hai tay cho hết bụi', 'Just clap dust off your hands'), correct: false,
                  feedback: b('Vi khuẩn rất nhỏ, vỗ tay không thể làm sạch được.', 'Germs are tiny and cannot be clapped away.') }
              ],
              explain: b('Rửa tay bằng xà phòng và nước sạch sau khi dọn dẹp giúp ngăn vi khuẩn gây bệnh.', 'Washing hands with soap and clean water after chores prevents germs from spreading.')
            }
          }
        ]
      },
      summary: {
        links: [
          { lesson: 's3-digestion', note: { vi: 'Bài Tiêu hoá: ăn sạch để bụng khoẻ. Bài này: giữ sạch quanh nhà, rửa tay để vi khuẩn không vào bụng.', en: 'Digestion lesson: clean food keeps your tummy healthy. This lesson: a clean home and clean hands keep germs out.' } }
        ],
        figure: { svg: figSummary(), alt: ALT_SUM },
        keyPoints: [
          { svg: figBeforeAfter(), alt: ALT_YARD, text: b('Sân sạch giúp tránh ruồi, muỗi, chuột.', 'A clean yard keeps pests away.') },
          { svg: figOverturn(), alt: ALT_OVERTURN, text: b('Đổ nước đọng, úp ngược xô chậu.', 'Empty and overturn water containers.') },
          { svg: figThreeBins(), alt: ALT_BINS, text: b('Phân loại rác bỏ đúng thùng.', 'Sort rubbish into the right bin.') },
          { svg: figWashHands(), alt: ALT_WASH, text: b('Rửa tay xà phòng sau khi dọn.', 'Wash hands with soap after cleaning.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3hh-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Trong vòng đời của muỗi, giai đoạn sống dưới nước ngay sau khi trứng nở là gì?', 'In the mosquito life cycle, which water stage comes right after eggs hatch?'),
            options: [
              { text: b('Muỗi trưởng thành', 'Adult mosquito'), correct: false,
                feedback: b('Muỗi trưởng thành là giai đoạn cuối cùng sau khi qua lăng quăng và quăng.', 'The adult mosquito is the final stage after larva and pupa.') },
              { text: b('Lăng quăng (bọ gậy)', 'Mosquito larva'), correct: true,
                feedback: b('Trứng nở ra lăng quăng sống trong nước đọng rồi biến thành quăng và muỗi.', 'Eggs hatch into larvae in standing water, then become pupae and mosquitoes.') },
              { text: b('Quăng (nhộng muỗi)', 'Mosquito pupa'), correct: false,
                feedback: b('Quăng là giai đoạn ngay trước khi thành muỗi, chưa phải ngay sau trứng.', 'The pupa is the stage just before the adult mosquito, not right after hatching.') }
            ],
            explain: b('Vòng đời muỗi gồm 4 giai đoạn: trứng → lăng quăng → quăng → muỗi.', 'The mosquito life cycle has 4 stages: egg -> larva -> pupa -> mosquito.')
          },
          {
            id: 's3hh-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('An nói: "Nhà mình lau trong nhà thật sạch là đủ, rác ngoài sân kệ đó." Theo con, bạn nói đúng hay sai?', 'An says: "Cleaning inside is enough; yard rubbish does not matter." Is An right or wrong?'),
            options: [
              { text: b('Đúng vì gia đình chỉ ở trong nhà', 'Right, we only stay indoors'), correct: false,
                feedback: b('Ruồi, muỗi, chuột từ sân bẩn vẫn bay và bò vào nhà gây bệnh.', 'Flies, mosquitoes, and rats from a dirty yard still enter the house.') },
              { text: b('Sai vì ruồi muỗi ở sân sẽ vào nhà', 'Wrong, yard pests fly inside'), correct: true,
                feedback: b('Xung quanh nhà bẩn tạo mùi hôi và nơi sinh sản cho ruồi, muỗi, chuột.', 'A dirty yard smells bad and breeds flies, mosquitoes, and rats.') },
              { text: b('Sai vì hàng xóm sẽ chê nhà bẩn', 'Wrong, neighbours will complain'), correct: false,
                feedback: b('Lí do chính là sân bẩn sinh ruồi, muỗi, chuột gây bệnh, không phải lời chê.', 'The main reason is that dirty yards breed disease-carrying pests, not complaints.') }
            ],
            explain: b('Cần giữ sạch cả trong nhà lẫn xung quanh nhà để ruồi, muỗi, chuột không có nơi trú ngụ.', 'Both indoors and the yard must stay clean so pests have nowhere to breed.')
          },
          {
            id: 's3hh-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Nam đem túi rác nhà mình vứt ra bãi đất trống cạnh nhà cho nhanh. Việc này sai ở đâu?', 'Nam dumps his family rubbish bag in an empty lot nearby. Why is this wrong?'),
            options: [
              { text: b('Gây ô nhiễm và thu hút ruồi chuột', 'Pollutes and attracts flies and rats'), correct: true,
                feedback: b('Rác vứt bừa bãi bốc mùi hôi, thấm bẩn xuống đất và gây bệnh cho cả xóm.', 'Dumped rubbish smells bad, pollutes soil, and spreads disease to neighbours.') },
              { text: b('Làm tốn công đi ra bãi đất trống', 'Wastes effort walking to the empty lot'), correct: false,
                feedback: b('Vấn đề chính không phải đi xa mà là rác gây ô nhiễm môi trường chung.', 'The real issue is polluting the shared environment, not the walk.') },
              { text: b('Bãi đất trống không đủ chỗ để rác', 'The empty lot has no room for rubbish'), correct: false,
                feedback: b('Dù bãi rộng đến đâu cũng không được vứt rác bừa bãi ra môi trường.', 'No matter how big the lot is, littering harms everyone.') }
            ],
            explain: b('Rác sinh hoạt phải bỏ vào thùng có nắp và chuyển đúng nơi thu gom, không vứt ra bãi đất trống.', 'Household rubbish belongs in covered bins for proper collection, never dumped on empty lots.')
          },
          {
            id: 's3hh-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Món nào sau đây bỏ vào thùng rác tái chế?', 'Which item belongs in the recycle bin?'),
            options: [
              { text: b('Cơm thừa và cuống rau héo', 'Leftover rice and stems'), correct: false,
                feedback: b('Cơm và rau thừa dễ phân huỷ nên thuộc thùng rác hữu cơ.', 'Leftover rice and stems decay naturally and go in the organic bin.') },
              { text: b('Lon nước ngọt đã rửa sạch', 'Rinsed empty drink can'), correct: true,
                feedback: b('Lon sạch có thể tái chế thành nhiều đồ dùng mới.', 'Clean cans can be recycled into new products.') },
              { text: b('Khăn giấy ướt đã lau bàn bếp', 'Used wet kitchen tissue'), correct: false,
                feedback: b('Khăn giấy bẩn không tái chế được nên bỏ vào thùng rác khác.', 'Dirty tissues cannot be recycled and go in general rubbish.') }
            ],
            explain: b('Lon sạch bỏ thùng tái chế; cơm, rau thừa bỏ thùng hữu cơ; khăn giấy bẩn bỏ thùng rác khác.', 'Clean cans go in recycling; leftover rice and stems go in organic; dirty tissues go in general rubbish.')
          },
          {
            id: 's3hh-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Nếu một tuần liền nhà không thay nước bình hoa và không úp chậu ngoài sân, điều gì dễ xảy ra?', 'What is likely to happen if vase water stays unchanged and yard pots hold water for a week?'),
            options: [
              { text: b('Nước tự bay hơi sạch sau một đêm', 'Water dries up cleanly overnight'), correct: false,
                feedback: b('Nước trong bình và chậu râm mát đọng rất lâu, đủ thời gian cho muỗi đẻ trứng.', 'Water in vases and shaded pots stays long enough for mosquitoes to breed.') },
              { text: b('Muỗi đẻ trứng, nở nhiều lăng quăng', 'Mosquitoes lay eggs and larvae grow'), correct: true,
                feedback: b('Chỉ vài ngày là trứng muỗi nở thành lăng quăng rồi nhanh chóng thành muỗi.', 'In just days, mosquito eggs hatch into larvae and soon become adults.') },
              { text: b('Hoa trong bình sẽ tươi lâu gấp đôi', 'Cut flowers stay fresh twice as long'), correct: false,
                feedback: b('Nước lâu ngày còn có mùi và làm gốc hoa nhanh úng hơn.', 'Stale water smells bad and makes flower stems rot faster.') }
            ],
            explain: b('Thay nước bình hoa hằng tuần và úp ngược chậu ngoài sân giúp cắt đứt vòng đời muỗi.', 'Changing vase water weekly and overturning yard pots breaks the mosquito life cycle.')
          },
          {
            id: 's3hh-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Việc nào giúp giữ nhà vệ sinh gia đình luôn sạch sẽ?', 'Which habit helps keep the family toilet clean?'),
            options: [
              { text: b('Xả nước và rửa tay sau khi dùng', 'Flush and wash hands after use'), correct: true,
                feedback: b('Xả nước sạch, bỏ giấy đúng thùng và rửa tay xà phòng giữ vệ sinh cho cả nhà.', 'Flushing, binning paper properly, and washing hands keep everyone healthy.') },
              { text: b('Mở cửa nhà vệ sinh suốt cả ngày', 'Keep the toilet door open all day'), correct: false,
                feedback: b('Giữ sạch là xả nước, cọ rửa đều đặn chứ không phải mở cửa suốt ngày.', 'Cleanliness comes from flushing and regular cleaning, not leaving doors open.') },
              { text: b('Bỏ vỏ kẹo, túi ni-lông vào bồn cầu', 'Drop wrappers, bags in the toilet'), correct: false,
                feedback: b('Túi ni-lông và vỏ kẹo làm tắc bồn cầu, phải bỏ vào thùng rác.', 'Wrappers and plastic bags clog the toilet; put them in the rubbish bin.') }
            ],
            explain: b('Xả nước sạch, bỏ rác đúng thùng và rửa tay bằng xà phòng giúp nhà vệ sinh luôn sạch và an toàn.', 'Flushing, using the bin, and washing hands keep the family bathroom clean and safe.')
          }
        ]
      },
      apply: {
        intro: b(
          'Cuối tuần, gia đình con cùng tổng vệ sinh quanh nhà. Con hãy xử lí các tình huống thật này nhé.',
          'On the weekend, your family cleans around the home. Handle these real-life situations.'
        ),
        questions: [
          {
            id: 's3hh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Sáng Chủ nhật, con thấy đĩa lót dưới chậu cây cảnh ngoài hiên đọng nước trong và có vài con nhỏ ngoe nguẩy. Con làm gì?', 'On Sunday morning, you see clear water in a plant saucer with tiny wigglers. What do you do?'),
            options: [
              { text: b('Đổ nước đi, cọ rửa đĩa và để khô', 'Dump water, scrub and dry the dish'), correct: true,
                feedback: b('Con ngoe nguẩy là lăng quăng. Đổ đi và cọ sạch thành đĩa giúp diệt cả trứng bám quanh.', 'Those wigglers are mosquito larvae. Dumping and scrubbing removes eggs too.') },
              { text: b('Đổ thêm nước đầy đĩa cho cây mát', 'Add more water to keep plants cool'), correct: false,
                feedback: b('Thêm nước chỉ giúp lăng quăng lớn nhanh hơn thành muỗi gây bệnh.', 'Adding water helps the larvae grow faster into adult mosquitoes.') },
              { text: b('Kệ đó vì nhìn giống mấy con cá con', 'Leave them as they look like fish'), correct: false,
                feedback: b('Đó không phải cá con mà là lăng quăng sẽ nở thành muỗi đốt cả nhà.', 'They are not tiny fish; they are mosquito larvae that will bite your family.') }
            ],
            explain: b('Theo khuyến cáo Bộ Y tế, cần đổ bỏ nước đọng và cọ rửa dụng cụ chứa nước hằng tuần để diệt lăng quăng.', 'Following health guidance, empty standing water and scrub containers weekly to eliminate mosquito larvae.')
          },
          {
            id: 's3hh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Con phụ mẹ dọn bếp, trên bàn có vỏ cam, chai nước suối rỗng và hộp xốp dính dầu. Con chia thế nào?', 'Helping clean the kitchen, you have orange peels, an empty water bottle, and a greasy foam box. How do you sort them?'),
            options: [
              { text: b('Cho cả ba món vào chung một túi ni-lông cho gọn', 'Put all three items in one rubbish bag'), correct: false,
                feedback: b('Trộn chung làm chai nhựa bị bẩn, không tái chế được nữa.', 'Mixing them dirties the bottle so it can no longer be recycled.') },
              { text: b('Vỏ cam hữu cơ, chai tái chế, hộp xốp rác khác', 'Peel organic, bottle recycle, box other'), correct: true,
                feedback: b('Phân loại đúng giúp rác hữu cơ ủ được và chai nhựa được tái chế.', 'Sorting right lets peels compost and the plastic bottle be recycled.') },
              { text: b('Cho cả chai nhựa và hộp xốp vào thùng hữu cơ', 'Put both bottle and foam box in organic'), correct: false,
                feedback: b('Nhựa và xốp không tự phân huỷ nên không bỏ vào thùng hữu cơ.', 'Plastic and foam do not decay naturally and do not belong in organic waste.') }
            ],
            explain: b('Phân loại rác tại nguồn giúp tái chế chai nhựa sạch và giảm rác chôn lấp.', 'Sorting rubbish at home keeps recyclable bottles clean and reduces landfill waste.')
          },
          {
            id: 's3hh-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Ngoài ngõ có mảnh thuỷ tinh vỡ lẫn trong lá khô. Con đang quét sân thì nên làm gì?', 'There is broken glass mixed with dry leaves in the lane. While sweeping, what should you do?'),
            options: [
              { text: b('Dùng tay trần nhặt từng mảnh thuỷ tinh', 'Pick up broken glass bare-handed'), correct: false,
                feedback: b('Thuỷ tinh rất sắc, nhặt bằng tay trần dễ làm đứt tay chảy máu.', 'Glass is sharp and can easily cut bare hands.') },
              { text: b('Báo người lớn gom bằng chổi, hót rác', 'Tell an adult to sweep it up safely'), correct: true,
                feedback: b('Vật sắc nhọn cần người lớn dùng dụng cụ gom và gói kỹ trước khi bỏ rác.', 'Sharp items need an adult with tools to sweep and wrap them safely.') },
              { text: b('Quét giấu vào bụi cây bên đường đi', 'Sweep glass into roadside bushes'), correct: false,
                feedback: b('Giấu vào bụi cây vẫn có thể làm người hoặc vật nuôi giẫm phải.', 'Hiding glass in bushes can still injure people or pets.') }
            ],
            explain: b('Không dùng tay trần nhặt mảnh vỡ sắc nhọn; hãy báo người lớn thu gom an toàn.', 'Never pick up sharp glass with bare hands; ask an adult to sweep and wrap it safely.')
          },
          { id: 's3hh-a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: figWashHands(), alt: ALT_WASH },
            prompt: { vi: 'Ở bài Tiêu hoá, con biết vi khuẩn có thể theo thức ăn vào bụng. Vì sao phải rửa tay sau khi đổ rác?', en: 'In the Digestion lesson, germs can get into the tummy with food. Why wash your hands after taking out the rubbish?' },
            options: [
              { text: { vi: 'Để vi khuẩn không theo tay vào bụng', en: 'To stop germs entering your tummy' }, feedback: { vi: 'Đúng. Tay chạm rác có vi khuẩn; rửa sạch thì lúc ăn chúng không vào bụng.', en: 'Right. Hands that touch rubbish carry germs; washing stops them reaching the tummy when you eat.' }, correct: true },
              { text: { vi: 'Để đôi tay thơm hơn khi đi ra chơi', en: 'So your hands smell nicer outside' }, feedback: { vi: 'Thơm chỉ là phụ. Rửa tay chủ yếu để bỏ vi khuẩn gây đau bụng.', en: 'Smelling nice is a bonus. You wash mainly to remove germs that cause tummy aches.' } },
              { text: { vi: 'Chỉ cần rửa khi thấy tay bị dính bẩn', en: 'Only when your hands look dirty' }, feedback: { vi: 'Vi khuẩn rất nhỏ, mắt không thấy. Tay trông sạch vẫn có thể có vi khuẩn.', en: 'Germs are too small to see. Clean-looking hands can still carry germs.' } }
            ],
            explain: { vi: 'Vi khuẩn nhỏ không nhìn thấy; rửa tay bằng xà phòng giúp chúng không vào bụng.', en: 'Germs are too small to see; soap and water keep them out of your tummy.' } },
          {
            id: 's3hh-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Kể 2 việc con có thể tự làm mỗi tuần để giữ xung quanh nhà sạch sẽ, không có muỗi.', 'Name 2 chores you can do each week to keep around your home clean and mosquito-free.'),
            points: [
              b('Quét sân, nhặt rác và phân loại bỏ đúng thùng', 'Sweep the yard and sort rubbish into the right bins'),
              b('Kiểm tra, đổ nước đọng và úp ngược xô chậu, thay nước bình hoa', 'Empty standing water, overturn buckets, and change vase water'),
              b('Rửa tay bằng xà phòng sau khi dọn dẹp', 'Wash hands with soap after cleaning')
            ],
            model: b(
              'Mỗi tuần con có thể quét sân, phân loại rác bỏ đúng thùng và kiểm tra úp ngược các xô chậu đọng nước mưa quanh nhà. Làm xong con rửa tay sạch bằng xà phòng.',
              'Each week I can sweep the yard, sort rubbish into the right bins, and empty and overturn buckets holding rainwater. Afterward I wash my hands with soap.'
            ),
            explain: b('Dọn rác đúng chỗ, loại bỏ nước đọng hằng tuần và rửa tay xà phòng giúp cả nhà khoẻ mạnh.', 'Sorting rubbish, clearing standing water weekly, and washing with soap keep the family healthy.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3hh-r1', front: b('Vì sao cần giữ vệ sinh xung quanh nhà?', 'Why keep around the home clean?'),
            back: b('Để tránh ruồi, muỗi, chuột và mùi hôi gây bệnh cho cả gia đình.', 'To prevent disease-carrying flies, mosquitoes, rats, and bad odours.') },
          { id: 's3hh-r2', front: b('Muỗi vằn có đẻ trứng trong nước trong không?', 'Do dengue mosquitoes lay eggs in clear water?'),
            back: b('Có. Muỗi vằn rất thích đẻ trứng trong nước trong đọng ở xô, chậu, lốp xe.', 'Yes. They love laying eggs in clear standing water in buckets, trays, and tires.') },
          { id: 's3hh-r3', front: b('Vì sao đổ bỏ nước đọng lại cắt đứt được vòng đời của muỗi?', 'Why does dumping standing water break the mosquito life cycle?'),
            back: b('Vì 3 giai đoạn đầu (trứng, lăng quăng, quăng) đều sống trong nước đọng trước khi bay lên thành muỗi.', 'Because the first 3 stages (eggs, larvae, pupae) all live in standing water before flying as mosquitoes.') },
          { id: 's3hh-r4', front: b('Làm sao để không có lăng quăng quanh nhà?', 'How do we stop mosquito larvae around the home?'),
            back: b('Đổ hết nước đọng, úp ngược đồ chứa không dùng, đậy kín lu vại và thay nước bình hoa.', 'Empty standing water, overturn unused containers, cover jars, and change vase water.') },
          { id: 's3hh-r5', front: b('Rác sinh hoạt thường chia thành mấy nhóm chính?', 'What are the 3 main groups for sorting home rubbish?'),
            back: b('3 nhóm: rác hữu cơ, rác tái chế và rác khác.', '3 groups: organic waste, recyclable waste, and general rubbish.') },
          { id: 's3hh-r6', front: b('Sau khi dọn vệ sinh xong cần làm gì ngay?', 'What should you do right after cleaning?'),
            back: b('Rửa tay thật sạch bằng xà phòng và nước sạch.', 'Wash your hands thoroughly with soap and clean water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
