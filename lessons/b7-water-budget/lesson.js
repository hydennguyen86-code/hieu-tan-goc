/* Lesson: b7-water-budget — Vì sao nước trong chậu giảm dù đất được che?
 * Liên môn: KHTN 7 (Trao đổi nước ở thực vật — KNTT Bài 30/32) × Toán 7 (Hiệu số, tỉ số phần trăm).
 * Chủ đề: Hành trình một giọt nước — cân cả hệ hai chậu đối chứng giả định; tách thoát hơi lá với bay hơi đất; không đồng nhất nước hút với nước thoát; giới hạn suy luận.
 * Nguồn: Britannica Transpiration (cập nhật 22/11/2026), CID Bio-Science (07/10/2021), SGK KHTN 7 KNTT Bài 30 & 32.
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (17,85 px >= 17,5 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }

  function hookSvg() {
    return [
      '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="242" rx="14" fill="#ecfdf5" stroke="#86efac" stroke-width="1.5"/>',
      T(200, 28, 'Hai chậu đối chứng · Cùng 6 giờ', 'Two control pots · Same 6 h', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),

      '<rect x="20" y="64" width="168" height="138" rx="12" fill="#ffffff" stroke="#15803d" stroke-width="2"/>',
      T(104, 90, 'Chậu A: Có cây', 'Pot A: Plant', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(104, 128, 'Đất bọc kín', 'Soil wrapped', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '<line x1="104" y1="158" x2="104" y2="144" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="98,146 104,136 110,146" fill="#0284c7"/>',
      T(104, 182, 'Giảm 45 g (?)', 'Lost 45 g (?)', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),

      '<rect x="212" y="64" width="168" height="138" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      T(296, 90, 'Chậu B: Đất ẩm', 'Pot B: Moist soil', { size: 21, anchor: 'middle', fill: '#854d0e', weight: '700' }),
      T(296, 128, 'Không cây, hở', 'No plant, open', { size: 21, anchor: 'middle', fill: '#a16207', weight: '600' }),
      '<line x1="296" y1="158" x2="296" y2="144" stroke="#ca8a04" stroke-width="3"/>',
      '<polygon points="290,146 296,136 302,146" fill="#ca8a04"/>',
      T(296, 182, 'Giảm 15 g', 'Lost 15 g', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),

      T(200, 228, 'Số liệu giả sử · Cân cả hệ', 'Hypothetical · Whole-pot scale', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard1Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '1. Tách hai đường mất nước', '1. Split two water losses', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="66" width="134" height="52" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="2"/>',
      T(83, 96, 'Cây + bọc', 'Plant + wrap', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      '<line x1="154" y1="92" x2="210" y2="92" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="210,85 222,92 210,99" fill="#15803d"/>',
      '<rect x="226" y="66" width="158" height="52" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(305, 96, 'Thoát hơi lá', 'Transpiration', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),

      '<rect x="16" y="132" width="134" height="52" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      T(83, 162, 'Đất hở', 'Bare soil', { size: 21, anchor: 'middle', fill: '#854d0e', weight: '700' }),
      '<line x1="154" y1="158" x2="210" y2="158" stroke="#ca8a04" stroke-width="3"/>',
      '<polygon points="210,151 222,158 210,165" fill="#ca8a04"/>',
      '<rect x="226" y="132" width="158" height="52" rx="10" fill="#fef3c7" stroke="#ca8a04" stroke-width="2"/>',
      T(305, 162, 'Bay hơi đất', 'Soil evap.', { size: 21, anchor: 'middle', fill: '#854d0e', weight: '700' }),
      '</svg>'
    ].join('');
  }

  function whyCard2Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '2. Nước rễ hút ≠ nước thoát hơi', '2. Root uptake ≠ transpiration', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="84" width="108" height="78" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(70, 114, 'Rễ hút', 'Root', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(70, 146, '100%', '100%', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<line x1="128" y1="108" x2="188" y2="92" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="186,85 198,89 190,98" fill="#0284c7"/>',
      '<line x1="128" y1="138" x2="188" y2="156" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="190,150 198,159 186,163" fill="#15803d"/>',

      '<rect x="202" y="64" width="182" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(293, 94, 'Đa số thoát lá', 'Most transpires', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="202" y="130" width="182" height="52" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(293, 160, 'Ít giữ lại', 'Little kept', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      '</svg>'
    ].join('');
  }

  function whyCard3Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '3. Giới hạn suy luận khi cân chậu', '3. Inference limits of pot weighing', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="18" y="66" width="150" height="114" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(93, 100, 'Yếu tố đổi:', 'Variables:', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(93, 140, 'Nắng·Gió·Lá', 'Sun·Wind·Leaf', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="172" y1="122" x2="218" y2="122" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="218,115 230,122 218,129" fill="#d97706"/>',
      '<rect x="234" y="66" width="150" height="114" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>',
      T(309, 100, 'Không suy', 'Do not', { size: 21, anchor: 'middle', fill: '#991b1b', weight: '700' }),
      T(309, 140, 'ra mọi loài', 'to all species', { size: 21, anchor: 'middle', fill: '#b91c1c', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function connectP2Svg() {
    return [
      '<svg viewBox="0 0 400 235" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="227" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, 'Tách nước mất sau 6 giờ (giả sử)', 'Split 6 h water loss (sample)', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="74" width="124" height="92" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>',
      T(78, 108, 'Chậu M', 'Pot M', { size: 21, anchor: 'middle', fill: '#4c1d95', weight: '700' }),
      T(78, 144, 'Giảm 80 g', 'Lost 80 g', { size: 21, anchor: 'middle', fill: '#6d28d9', weight: '700' }),

      '<line x1="144" y1="104" x2="204" y2="88" stroke="#ca8a04" stroke-width="3"/>',
      '<polygon points="202,81 214,85 206,94" fill="#ca8a04"/>',
      '<line x1="144" y1="136" x2="204" y2="152" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="206,146 214,155 202,159" fill="#15803d"/>',

      '<rect x="218" y="62" width="166" height="50" rx="10" fill="#fef3c7" stroke="#ca8a04" stroke-width="2"/>',
      T(301, 91, 'Đất (N): 20 g', 'Soil (N): 20 g', { size: 21, anchor: 'middle', fill: '#854d0e', weight: '700' }),
      '<rect x="218" y="124" width="166" height="50" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(301, 153, 'Qua lá: ? %', 'Leaves: ? %', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),

      T(200, 206, 'Cùng thời gian · Cùng nắng gió', 'Same time · Same weather', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function summarySvg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#ecfdf5" stroke="#86efac" stroke-width="1.5"/>',
      T(200, 28, 'Hành trình giọt nước trong chậu cây', 'Water budget in a potted plant', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      '<rect x="14" y="70" width="98" height="84" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(63, 102, 'Đất ẩm', 'Moist soil', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(63, 136, 'Rễ hút', 'Roots', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="116" y1="112" x2="152" y2="112" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="152,105 162,112 152,119" fill="#15803d"/>',
      '<rect x="166" y="70" width="94" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(213, 102, 'Thân lá', 'Stem/leaf', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(213, 136, 'Giữ ít', 'Keep part', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '<line x1="264" y1="112" x2="294" y2="112" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="294,105 304,112 294,119" fill="#0284c7"/>',
      '<rect x="308" y="70" width="80" height="84" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(348, 102, 'Thoát', 'Vapour', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(348, 136, 'hơi lá', 'out', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      T(200, 194, 'Cân đo phần nước thoát ra khí', 'Scale tracks water lost to air', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function kpSvg(titleVi, titleEn, subVi, subEn, bg, stroke) {
    return [
      '<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="6" y="6" width="388" height="118" rx="12" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2"/>',
      T(200, 44, titleVi, titleEn, { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      T(200, 92, subVi, subEn, { size: 21, anchor: 'middle', fill: '#334155', weight: '600' }),
      '</svg>'
    ].join('');
  }

  KL.registerLesson({
    id: 'b7-water-budget',
    version: 1,
    minutes: 25,
    grade: 7,
    subject: 'biology',
    summary: q(
      'Cân cả hệ hai chậu đối chứng giả định để tách thoát hơi lá với bay hơi đất, phân biệt nước hút với nước thoát và nêu giới hạn suy luận.',
      'Use a hypothetical whole-pot control weighing trial to separate leaf transpiration from soil evaporation, distinguish root uptake from transpiration, and state inference limits.'
    ),
    terms: [
      { vi: 'thoát hơi nước', en: 'transpiration', note: q('quá trình hơi nước từ cây thoát ra không khí, chủ yếu qua khí khổng ở lá', 'release of water vapour from plants into the air, mainly through leaf stomata') },
      { vi: 'bay hơi ở đất', en: 'soil evaporation', note: q('nước lỏng trên mặt đất chuyển trực tiếp thành hơi nước bay vào không khí', 'liquid water turning into vapour directly from the soil surface') },
      { vi: 'chậu đối chứng', en: 'control pot', note: q('mẫu đặt trong cùng thời gian và điều kiện để tách riêng tác động của một yếu tố', 'a matching pot kept under identical time and weather to isolate one factor') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Thầy Sơn giảng: Trao đổi nước và chất dinh dưỡng ở thực vật', 'Water and nutrient exchange in plants (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MRBzhqMFKsI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Plant transpiration versus soil evaporation control experiment (tiếng Anh)', 'Plant transpiration versus soil evaporation control experiment (English)'), url: search('plant transpiration soil evaporation control pot weighing experiment') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Số liệu giả sử: đặt hai chậu giống nhau cạnh nhau ngoài nắng trong 6 giờ. Chậu A có cây xanh và mặt đất bọc kín bằng màng bọc; Chậu B chỉ có đất ẩm để hở (không cây). Cân cả hệ thấy Chậu A giảm 45 g, Chậu B giảm 15 g.',
          'Hypothetical data: two identical pots sit side by side in sunlight for 6 hours. Pot A holds a leafy plant with its soil sealed in plastic wrap; Pot B holds bare moist soil only. Whole-pot weighing shows Pot A lost 45 g and Pot B lost 15 g.'
        ),
        prompt: q(
          'Vì sao Chậu A vẫn giảm khối lượng mạnh dù mặt đất đã được che kín?',
          'Why did Pot A still lose so much mass even though its soil was sealed?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Hai chậu đối chứng cân sau 6 giờ: Chậu A có cây và đất bọc kín giảm 45 g, Chậu B chỉ có đất ẩm để hở giảm 15 g.', 'Two control pots weighed after 6 hours: Pot A (plant, wrapped soil) lost 45 g; Pot B (bare moist soil) lost 15 g.')
        },
        options: [
          opt('Đất trong chậu tự mất chất khoáng bay lên không khí', 'Minerals in the soil evaporated straight into the air', false, q('Muối khoáng hòa tan không bay hơi ở nhiệt độ thường như nước.', 'Dissolved minerals do not evaporate at room temperature like water.')),
          opt('Màng bọc nhựa đã hút toàn bộ nước trong chậu ra ngoài', 'The plastic wrap absorbed all the water out of the pot', false, q('Màng bọc kín ngăn nước bay hơi từ mặt đất, không hút nước ra không khí.', 'Plastic wrap blocks soil evaporation rather than pumping water out.')),
          opt('Rễ hút nước từ đất rồi lá thoát hơi nước ra không khí', 'Roots absorbed soil water and leaves transpired vapour out', true, q('Chính xác! Nước đi từ đất vào rễ, theo mạch gỗ lên lá rồi thoát hơi qua khí khổng ra không khí.', 'Exact! Water moves from soil to roots, up xylem to leaves, and escapes as vapour through stomata.')),
          opt('Cây dùng hết toàn bộ nước để tạo thân nên cân nhẹ đi', 'The plant turned all the water into stem so mass dropped', false, q('Nếu nước chỉ chuyển thành mô thân cây thì khối lượng vẫn nằm trên đĩa cân.', 'Water kept inside the stem stays on the scale, so total mass would not drop.'))
        ],
        answer: 2,
        reveal: q(
          'Che kín mặt đất chỉ chặn bay hơi trực tiếp từ đất. Rễ cây vẫn hút nước và phần lớn lượng nước đó thoát ra không khí dạng hơi qua khí khổng ở lá, làm tổng khối lượng chậu giảm đi.',
          'Covering the soil blocks direct soil evaporation, but roots still absorb water and leaves release most of it as vapour through stomata, lowering whole-pot mass.'
        )
      },

      explore: {
        intro: q(
          'Thực hiện đủ 4 chặng với số liệu giả sử: Dự đoán → Thử nghiệm cả hai điều kiện thời tiết → Giải thích → Tự giải câu mới.',
          'Complete all 4 stages with hypothetical data: Predict → Test both weather conditions → Explain → Solve a new problem.'
        ),
        widget: 'b7-water-budget/pot-balance',
        tasks: [
          { id: 'predict', auto: true, text: q('Ghi nhận dự đoán trước khi cân rồi đối chiếu với số liệu giả sử ở Bước 2.', 'Record your hypothesis before weighing, then compare with hypothetical data in Step 2.') },
          { id: 'test', auto: true, text: q('Thử cân cả hai điều kiện: nắng nhẹ và nắng gắt + gió.', 'Weigh under both mild sun and strong sun + wind.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao độ giảm cân không bằng tổng nước rễ hút.', 'Explain why mass loss is not total root uptake.') },
          { id: 'solve', auto: true, text: q('Tự tính lượng nước thoát qua cây từ số liệu đối chứng mới.', 'Estimate leaf transpiration from the new control data.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba nguyên tắc đọc thí nghiệm cân chậu', 'Three principles for reading pot-weighing trials'),
            items: [
              {
                svg: whyCard1Svg(),
                alt: q('Sơ đồ mũi tên: chậu có cây và che đất tách riêng thoát hơi lá; chậu đất ẩm để hở tách riêng bay hơi đất.', 'Arrow diagram: plant + wrapped soil isolates leaf transpiration; bare moist soil isolates soil evaporation.'),
                text: q('Cân cả hệ cùng thời gian, nắng, gió giúp tách thoát hơi lá với bay hơi đất.', 'Keeping time and weather identical separates leaf transpiration from soil evaporation.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Sơ đồ mũi tên: 100% nước rễ hút tách thành phần lớn thoát qua lá và một phần nhỏ giữ lại trong cây.', 'Arrow diagram: 100% root uptake splits into most transpiring via leaves and a small share retained in the plant.'),
                text: q('Phần lớn nước hút thoát qua lá (thường ~97–99% tùy loài), phần nhỏ giữ lại nên nước hút khác nước thoát.', 'Most absorbed water transpires (often ~97–99% by species), while a small share stays, so uptake differs from loss.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Sơ đồ mũi tên giới hạn suy luận: nắng, gió, diện tích lá thay đổi nên không suy cho mọi loài cây.', 'Arrow diagram of inference limits: sun, wind, and leaf area vary, so do not generalise to all species.'),
                text: q('Giới hạn suy luận: tốc độ đổi theo nắng, gió, độ ẩm, diện tích lá và loài cây.', 'Inference limit: rates shift with sun, wind, humidity, leaf area, and species.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn: Britannica (22/11/2026), CID Bio-Science (07/10/2021), KHTN 7 KNTT Bài 30 & 32. Khối lượng chậu đều giả sử.',
              'Sources: Britannica (Nov 22, 2026), CID Bio-Science (Oct 7, 2021), Science 7 KNTT. All pot masses are hypothetical.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7wb-w1',
              type: 'mcq',
              prompt: q(
                'Giả sử chậu bọc kín đất có rễ hút 100 g nước, giữ lại 2 g trong cây và 98 g thoát hơi qua lá. Cân cả hệ giảm bao nhiêu gam?',
                'Suppose a wrapped-soil pot absorbs 100 g of water, keeps 2 g in the plant, and transpires 98 g. How much does the scale drop?'
              ),
              options: [
                opt('Giảm 100 g vì đó là toàn bộ nước rễ đã hút', 'Loses 100 g, equal to all water absorbed', false, q('2 g nước giữ lại trong tế bào cây vẫn nằm trên đĩa cân.', 'The 2 g retained in plant cells still sit on the scale.')),
                opt('Giảm 98 g vì chỉ phần hơi thoát ra mới rời cân', 'Loses 98 g, as only vapour leaving exits the scale', true, q('Đúng! Chỉ 98 g nước thoát ra không khí làm giảm khối lượng cả hệ.', 'Right! Only the 98 g escaping to air reduces whole-system mass.')),
                opt('Giảm 2 g vì cây chỉ sử dụng 2 g cho sinh trưởng', 'Loses 2 g, as the plant uses 2 g for growth', false, q('2 g vẫn ở lại trong cây, còn 98 g đã bay ra ngoài không khí.', 'The 2 g remain inside the plant while 98 g escaped.')),
                opt('Giảm 102 g vì cộng phần thoát hơi và phần giữ lại', 'Loses 102 g, adding transpired and retained water', false, q('Tổng nước rễ hút là 100 g, không thể mất nhiều hơn lượng nước đó.', 'Total uptake is 100 g; the pot cannot lose more than that.'))
              ],
              explain: q('Cân cả hệ chỉ ghi nhận khối lượng rời khỏi chậu ra không khí (98 g); phần nước giữ lại trong cây (2 g) vẫn nằm trên cân nên không làm cân giảm.', 'Whole-system weighing records only mass leaving into the air (98 g); water retained inside the plant (2 g) stays on the scale.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b7wb-w2',
              type: 'mcq',
              prompt: q(
                'Trong thí nghiệm đối chứng, vì sao hai chậu bắt buộc phải đặt cạnh nhau và cân trong cùng một khoảng thời gian?',
                'In the control trial, why must both pots be placed side by side and weighed over the exact same time interval?'
              ),
              options: [
                opt('Để giữ giống nhau ánh sáng, gió, nhiệt độ và độ ẩm', 'To keep light, wind, temperature, and humidity equal', true, q('Chuẩn! Giữ cố định điều kiện môi trường giúp so sánh công bằng giữa lá và đất.', 'Spot on! Holding weather constant makes the leaf-vs-soil comparison fair.')),
                opt('Để lá của chậu có cây che bớt ánh nắng cho chậu đất', 'So leaves of the planted pot shade the bare-soil pot', false, q('Nếu chậu này che nắng chậu kia thì điều kiện sáng lại không còn giống nhau.', 'If one pot shades the other, light conditions are no longer equal.')),
                opt('Để nước bay hơi từ chậu đất ngưng tụ sang chậu cây', 'So vapour from bare soil condenses onto the planted pot', false, q('Mục tiêu là giữ điều kiện môi trường giống nhau, không trao đổi nước giữa hai chậu.', 'The goal is matching ambient conditions, not transferring water between pots.')),
                opt('Để khối lượng ban đầu hai chậu tự động bằng nhau', 'So both pots automatically start at the same mass', false, q('Đặt cạnh nhau không làm thay đổi khối lượng ban đầu; ta tính hiệu độ giảm của từng chậu.', 'Placement does not equalise starting mass; we compare each pot’s mass change.'))
              ],
              explain: q('Kiểm soát biến môi trường (ánh sáng, nhiệt độ, độ ẩm, gió và thời gian) là điều kiện bắt buộc để phép đối chứng có ý nghĩa.', 'Controlling ambient variables (light, temperature, humidity, wind, and time) is essential for a valid control comparison.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Sơ đồ mũi tên hành trình nước trong chậu cây: rễ hút từ đất ẩm, thân lá giữ một phần nhỏ, phần lớn thoát hơi qua lá ra không khí.', 'Arrow map of potted plant water budget: roots absorb from moist soil, stem/leaves keep a small share, most transpires into air.')
        },
        keyPoints: [
          {
            svg: kpSvg('Cân cả hệ + Đối chứng', 'Whole-pot controls', 'Tách lá với bay hơi đất', 'Split leaves vs soil', '#ecfdf5', '#15803d'),
            alt: q('Cân cả hệ kết hợp chậu đối chứng giúp tách thoát hơi lá với bay hơi đất.', 'Whole-pot weighing with controls separates leaf transpiration from soil evaporation.'),
            text: q('Cân cả hệ chỉ đo phần nước rời khỏi chậu.', 'Whole-pot weighing tracks only water leaving the pot.')
          },
          {
            svg: kpSvg('Nước hút > Nước thoát', 'Uptake > Transpiration', 'Giữ lại ít cho cây lớn', 'Small share stays in plant', '#e0f2fe', '#0284c7'),
            alt: q('Không đồng nhất nước rễ hút với nước thoát hơi vì cây giữ lại một phần nhỏ.', 'Do not equate root uptake with transpiration since a small share stays in the plant.'),
            text: q('Phần lớn thoát hơi lá, phần nhỏ giữ lại (tỉ lệ đổi theo loài).', 'Most transpires via leaves; a small share stays (varies by species).')
          },
          {
            svg: kpSvg('Giới hạn suy luận', 'Inference limits', 'Đổi theo thời tiết & loài', 'Varies by weather & species', '#fef3c7', '#d97706'),
            alt: q('Giới hạn suy luận: kết quả thay đổi theo thời tiết, diện tích lá và loài cây.', 'Inference limits: results vary with weather, leaf area, and plant species.'),
            text: q('Tốc độ đổi theo nắng, gió, ẩm, diện tích lá và loài cây.', 'Rates shift with sun, wind, humidity, leaf area, and species.')
          }
        ],
        links: [
          { lesson: 'b7-plant-transport', note: q('Ôn con đường nước đi qua mạch gỗ trong thân cây.', 'Review water transport through stem xylem.') },
          { lesson: 'b7-leaf-water', note: q('So sánh với thí nghiệm bọc túi ở cành lá.', 'Compare with bagged-branch transpiration trials.') },
          { lesson: 'm7-rational', note: q('Ôn tính hiệu số và tỉ số phần trăm.', 'Review differences and percentage ratios.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b7wb-p1',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'reason'],
            prompt: q(
              'Số liệu giả sử: trong 8 giờ, Chậu A (có cây, đất bọc kín) giảm từ 1 250 g xuống 1 190 g. Trung bình mỗi giờ Chậu A mất bao nhiêu gam?',
              'Hypothetical data: over 8 h, Pot A (plant, wrapped soil) drops from 1,250 g to 1,190 g. On average, how many grams per hour did Pot A lose?'
            ),
            answer: 7.5,
            unit: q('g', 'g'),
            tolerance: 0.1,
            wrongFeedback: q('Chậu A giảm 1 250 − 1 190 = 60 g; 60 : 8 = 7,5 g mỗi giờ.', 'Pot A lost 1,250 − 1,190 = 60 g; 60 ÷ 8 = 7.5 g per hour.'),
            explain: q('60 : 8 = 7,5 g mỗi giờ.', '60 ÷ 8 = 7.5 g per hour.')
          },
          {
            id: 'b7wb-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'compute'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Sơ đồ mũi tên tách 80 g nước mất của Chậu M thành 20 g bay hơi đất ở Chậu N và phần thoát hơi qua lá.', 'Arrow diagram splitting Pot M’s 80 g loss into 20 g soil evaporation (Pot N) and leaf transpiration.')
            },
            prompt: q(
              'Quan sát sơ đồ mũi tên (số liệu giả sử sau 6 giờ cùng điều kiện): Chậu M (có cây, đất hở) giảm 80 g; Chậu N (chỉ có đất ẩm để hở) giảm 20 g. Giả định đơn giản mặt đất dưới tán ở Chậu M bay hơi gần bằng Chậu N, ước tính phần nước mất qua lá chiếm bao nhiêu phần trăm tổng lượng nước mất của Chậu M?',
              'Look at the arrow diagram (hypothetical 6 h data under identical conditions): Pot M (plant + bare soil) lost 80 g; Pot N (bare soil only) lost 20 g. Under the simplifying assumption that soil under Pot M’s canopy evaporates like Pot N, estimate what percentage of Pot M’s total loss came from leaves.'
            ),
            options: [
              opt('Chiếm 25% tổng lượng nước mất của Chậu M', 'Accounts for 25% of Pot M’s total loss', false, q('25% (20/80) là phần bay hơi trực tiếp từ đất, không phải phần qua lá.', '25% (20/80) is direct soil evaporation, not leaf transpiration.')),
              opt('Chiếm 75% tổng lượng nước mất của Chậu M', 'Accounts for 75% of Pot M’s total loss', true, q('Chính xác! Phần qua lá ước tính là 80 − 20 = 60 g; 60 / 80 = 75% (theo giả định đất dưới tán bay hơi như Chậu N).', 'Exact! Leaf loss is estimated at 80 − 20 = 60 g; 60 / 80 = 75% (assuming canopy-shaded soil evaporates like Pot N).')),
              opt('Chiếm 60% tổng lượng nước mất của Chậu M', 'Accounts for 60% of Pot M’s total loss', false, q('60 g là khối lượng nước mất qua lá, không phải 60% vì mẫu số là 80 g.', '60 g is the mass lost via leaves, not 60%, since total loss is 80 g.')),
              opt('Chiếm 80% tổng lượng nước mất của Chậu M', 'Accounts for 80% of Pot M’s total loss', false, q('80 g là tổng độ giảm của cả đất và lá, chưa trừ 20 g bay hơi đất.', '80 g is total loss from soil plus leaves before subtracting 20 g.'))
            ],
            explain: q('Phép trừ 80 − 20 = 60 g (60/80 = 75%) dựa trên giả định đơn giản đất dưới tán bay hơi gần bằng chậu đất hở N; thực tế tán lá che nắng gió nên bay hơi đất dưới tán có thể khác.', 'Subtracting 80 − 20 = 60 g (75%) uses the simplifying assumption that soil under the canopy evaporates like bare Pot N; in reality canopy shade and shelter can alter soil evaporation.'),
            variants: [
              {
                prompt: q(
                  'Số liệu giả sử sau 6 giờ cùng điều kiện: Chậu M (có cây, đất hở) giảm 100 g; Chậu N (chỉ có đất ẩm để hở) giảm 20 g. Giả định đơn giản mặt đất dưới tán bay hơi gần bằng Chậu N, ước tính phần thoát hơi qua lá chiếm bao nhiêu phần trăm tổng lượng nước mất của Chậu M?',
                  'Hypothetical 6 h data under identical conditions: Pot M (plant + bare soil) lost 100 g; Pot N (bare soil only) lost 20 g. Assuming soil under the canopy evaporates like Pot N, estimate what percentage of Pot M’s total loss came from leaves.'
                ),
                options: [
                  opt('Chiếm 20% tổng lượng nước mất của Chậu M', 'Accounts for 20% of Pot M’s total loss', false, q('20% là phần bay hơi từ mặt đất.', '20% is direct soil evaporation.')),
                  opt('Chiếm 80% tổng lượng nước mất của Chậu M', 'Accounts for 80% of Pot M’s total loss', true, q('Đúng! (100 − 20) / 100 = 80% (theo giả định đất dưới tán bay hơi gần bằng Chậu N).', 'Right! (100 − 20) / 100 = 80% (assuming shaded soil evaporates like Pot N).')),
                  opt('Chiếm 75% tổng lượng nước mất của Chậu M', 'Accounts for 75% of Pot M’s total loss', false, q('Hãy chia 80 g cho tổng 100 g.', 'Divide 80 g by the 100 g total.')),
                  opt('Chiếm 100% tổng lượng nước mất của Chậu M', 'Accounts for 100% of Pot M’s total loss', false, q('Chậu M để hở đất nên vẫn có phần bay hơi từ đất.', 'Pot M has bare soil, so soil evaporation still occurs.'))
                ],
                explain: q('Phần qua lá ước tính là 100 − 20 = 80 g (80%) với giả định đất dưới tán bay hơi gần bằng Chậu N; thực tế đất dưới tán có thể bay hơi khác do được che bớt nắng gió.', 'Estimated leaf loss is 100 − 20 = 80 g (80%) assuming canopy soil evaporates like Pot N; in reality canopy shade can change soil evaporation.')
              }
            ]
          },
          {
            id: 'b7wb-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Nam cân Chậu A (có cây, đất bọc kín) thấy sau 5 giờ giảm 50 g nên kết luận: "Rễ cây đã hút đúng 50 g nước và toàn bộ 50 g đó thoát hết qua lá." Kết luận của Nam sai ở điểm nào?',
              'Nam weighs Pot A (plant, wrapped soil), sees a 50 g drop after 5 h, and concludes: "The roots absorbed exactly 50 g of water and all 50 g transpired through the leaves." Where is Nam wrong?'
            ),
            options: [
              opt('Đồng nhất nước thoát hơi với tổng nước rễ hút', 'Equates transpired water with total root uptake', true, q('Đúng! Cây còn giữ lại một phần nhỏ nước cho quang hợp và sinh trưởng; phần đó vẫn nằm trên cân nên nước rễ hút lớn hơn 50 g một ít.', 'Right! A small fraction stays in the plant for photosynthesis and growth on the scale, so total root uptake slightly exceeds 50 g.')),
              opt('Quên trừ khối lượng đất khô bị gió thổi bay', 'Forgot to subtract dry soil blown away by wind', false, q('Đất của Chậu A đã được bọc kín nên gió không thổi bay đất.', 'Pot A’s soil is wrapped, so wind does not blow soil away.')),
              opt('Cân cả hệ không bao giờ phát hiện được hơi nước', 'Whole-pot weighing can never detect water vapour loss', false, q('Cân cả hệ đo được độ giảm khối lượng do hơi nước thoát ra không khí.', 'Whole-pot weighing does detect mass lost as water vapour.')),
              opt('Rễ cây chỉ hút nước vào ban đêm chứ không hút ban ngày', 'Plant roots absorb water only at night, not by day', false, q('Rễ hút nước mạnh vào ban ngày khi lá thoát hơi nước tạo lực kéo.', 'Roots absorb water strongly by day as transpiration pulls water up.'))
            ],
            explain: q('Không được đồng nhất nước rễ hút với nước thoát hơi: phần nước giữ lại trong cơ thể cây vẫn nằm trên đĩa cân, nên độ giảm 50 g phản ánh lượng nước thoát ra không khí.', 'Do not equate uptake with transpiration: water retained inside the plant remains on the scale, so the 50 g loss reflects water leaving to air.'),
            variants: [
              {
                prompt: q(
                  'Lan cân chậu cây có đất bọc kín thấy sau 4 giờ giảm 36 g rồi ghi vào báo cáo: "Cây không giữ lại giọt nước nào, mọi giọt nước rễ hút đều thoát hơi hết." Nhận xét nào chỉ đúng lỗi sai của Lan?',
                  'Lan weighs a covered-soil plant pot, sees a 36 g drop after 4 h, and writes: "The plant kept zero water; every drop roots absorbed transpired." Which statement identifies Lan’s error?'
                ),
                options: [
                  opt('Đồng nhất nước thoát hơi với tổng nước rễ hút', 'Equates transpired water with total root uptake', true, q('Chính xác! Một phần nhỏ nước rễ hút được giữ lại cho quang hợp, sức trương và lớn lên.', 'Exact! A small share of absorbed water is retained for photosynthesis, turgor, and growth.')),
                  opt('Phải trừ khối lượng chậu rỗng mới ra nước thoát', 'Must subtract the empty pot’s mass first', false, q('Chậu rỗng nặng như nhau trước và sau khi cân, nên độ giảm 36 g đã là nước thoát; không cần trừ khối lượng chậu.', 'The empty pot weighs the same before and after, so the 36 g drop is already the water lost; no subtraction needed.')),
                  opt('Màng bọc kín làm lá ngừng thoát hơi hoàn toàn', 'Plastic wrap stopped leaf transpiration completely', false, q('Màng bọc chỉ che đất, không bọc lá.', 'The wrap covers only the soil, not the leaves.')),
                  opt('Thời gian 4 giờ quá dài nên cân bị sai số hoàn toàn', 'Four hours is too long so scales fail completely', false, q('4 giờ là khoảng thời gian hợp lý cho thí nghiệm cân chậu.', 'Four hours is a reasonable duration for a pot-weighing trial.'))
                ],
                explain: q('Phần lớn nước rễ hút thoát hơi qua lá (thường ~97–99% ở nhiều loài), nhưng một phần nhỏ được giữ lại cho quang hợp, sức trương và sinh trưởng (tỉ lệ đổi theo loài và điều kiện) nên vẫn nằm trên cân.', 'Most absorbed water transpires (often ~97–99% in many plants), yet a small share stays for photosynthesis, turgor, and growth (varying by species and conditions) and remains on the scale.')
              }
            ]
          },
          {
            id: 'b7wb-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'apply'],
            prompt: q(
              'Giả sử giữ nguyên hai chậu đối chứng nhưng chuyển từ góc râm mát sang nơi có nắng ấm và gió nhẹ (không khí khô hơn). Độ giảm khối lượng sau cùng 6 giờ nhiều khả năng đổi thế nào?',
              'Suppose both control pots are moved from cool shade to a warm, sunny spot with a light dry breeze. How will mass loss over the same 6 hours likely change?'
            ),
            options: [
              opt('Cả hai chậu đều giảm khối lượng nhiều hơn trước', 'Both pots likely lose more mass than before', true, q('Đúng! Nắng ấm, gió nhẹ và không khí khô thúc đẩy cả thoát hơi qua lá lẫn bay hơi ở đất.', 'Right! Warm sun, breeze, and drier air boost both leaf transpiration and soil evaporation.')),
              opt('Chỉ chậu đất hở tăng, còn chậu có cây đứng yên', 'Only bare soil increases while the plant stays flat', false, q('Ánh sáng, nhiệt độ và gió cũng làm tăng mạnh thoát hơi nước qua khí khổng.', 'Light, warmth, and wind also strongly increase stomatal transpiration.')),
              opt('Cả hai chậu đều giảm khối lượng ít hơn trước', 'Both pots likely lose less mass than before', false, q('Nắng ấm và gió khô làm hơi nước khuếch tán nhanh hơn, không chậm đi.', 'Warm sun and dry breeze speed up vapour diffusion rather than slowing it.')),
              opt('Chỉ chậu có cây tăng, còn chậu đất hở không đổi', 'Only the planted pot rises while bare soil is flat', false, q('Nắng ấm và gió cũng làm nước trên bề mặt đất hở bay hơi nhanh hơn.', 'Warm sun and breeze also speed up evaporation from bare soil.'))
            ],
            explain: q('Ánh sáng, nhiệt độ cao hơn, độ ẩm thấp hơn và gió nhẹ đều có xu hướng làm tăng cả thoát hơi nước qua lá và bay hơi mặt đất.', 'Higher light, warmer air, lower humidity, and light wind all tend to increase both transpiration and soil evaporation.')
          },
          {
            id: 'b7wb-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Nếu màng bọc đất ở Chậu A (chậu có cây) bị rách một lỗ lớn trong suốt thí nghiệm, ước lượng lượng nước thoát qua lá từ độ giảm khối lượng của Chậu A sẽ lệch theo hướng nào?',
              'If the soil wrap on Pot A (planted pot) tears open during the trial, how will that bias the estimate of leaf transpiration from Pot A’s mass loss?'
            ),
            options: [
              opt('Ước lượng bị cao hơn thực tế do cộng thêm bay hơi đất', 'Overestimates leaf loss by adding soil evaporation', true, q('Chuẩn! Nước bay hơi qua chỗ rách làm cân giảm thêm, khiến phần gán cho lá bị thổi phồng.', 'Spot on! Extra soil evaporation escapes through the tear, inflating the loss attributed to leaves.')),
              opt('Ước lượng bị thấp hơn thực tế vì đất hút thêm không khí', 'Underestimates leaf loss as soil pulls in extra air', false, q('Chỗ rách khiến hơi nước thoát thêm ra ngoài chứ không làm chậu nặng thêm.', 'A tear lets extra water vapour escape rather than adding mass.')),
              opt('Ước lượng không đổi vì đất có cây không bao giờ bay hơi', 'Unchanged because soil with a plant never evaporates', false, q('Mặt đất ẩm vẫn bay hơi trực tiếp nếu không được che kín.', 'Moist soil still evaporates directly whenever exposed.')),
              opt('Ước lượng giảm về 0 g vì rễ cây ngừng hút nước ngay lập tức', 'Drops to 0 g because roots stop absorbing water at once', false, q('Màng bọc rách không làm rễ cây ngừng hút nước.', 'A torn wrap does not stop roots from absorbing water.'))
            ],
            explain: q('Độ kín của màng bọc là điều kiện quan trọng: nếu hở, độ giảm khối lượng gồm cả bay hơi đất nên ước lượng thoát hơi ở lá sẽ cao hơn thực tế.', 'An intact wrap is critical: any opening adds soil evaporation to the scale drop, overestimating leaf transpiration.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về đối chứng, tách thoát hơi nước và giới hạn suy luận vào chăm sóc cây trồng thực tế.', 'Apply control design, water-loss partitioning, and inference limits to real-world plant care.'),
        questions: [
          {
            id: 'b7wb-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['reason', 'apply'],
            prompt: q(
              'Số liệu giả sử: một nhóm học sinh cân chậu cà chua (đất che) thấy giảm 48 g trong 4 giờ nắng trưa, rồi kết luận mọi cây trong vườn trường đều mất đúng 12 g nước mỗi giờ suốt cả ngày đêm. Nhận xét nào nêu đúng giới hạn suy luận của kết luận đó?',
              'Hypothetical data: students weigh a covered tomato pot, see a 48 g drop over 4 midday hours, and claim every plant in the school garden loses 12 g per hour day and night. Which critique states the inference limit accurately?'
            ),
            options: [
              opt('Nhóm chia sai 48 cho 4 vì kết quả phải là 14 g mỗi giờ', 'They misdivided 48 by 4, which should be 14 g/h', false, q('48 : 4 = 12 đúng về số học; lỗi nằm ở việc suy rộng quá phạm vi thí nghiệm.', '48 ÷ 4 = 12 is arithmetically fine; the error is overgeneralising.')),
              opt('Không thể suy rộng vì tốc độ đổi theo loài, lá và buổi trong ngày', 'Rates vary by species, leaf area, and time of day', true, q('Chính xác! Nắng trưa khác ban đêm, và mỗi loài có diện tích lá, mật độ khí khổng khác nhau.', 'Exact! Midday sun differs from night, and species vary in leaf area and stomata.')),
              opt('Kết luận hoàn toàn đúng miễn là mọi chậu đều dùng cùng loại đất', 'Fully valid as long as every pot uses the same soil type', false, q('Ngay cả cùng loại đất, tốc độ thoát hơi vẫn thay đổi mạnh theo loài cây và thời tiết.', 'Even with identical soil, transpiration still shifts sharply with species and weather.')),
              opt('Chỉ cần cân thêm 1 giờ nữa vào buổi trưa là suy được cho cả đêm', 'Weighing 1 extra midday hour lets you predict night loss', false, q('Ban đêm nhiều loài đóng bớt khí khổng và trời mát hơn nên tốc độ khác hẳn buổi trưa.', 'At night many plants narrow stomata in cooler air, so rates differ sharply from midday.'))
            ],
            explain: q('Phép đo ở một loài cây trong 4 giờ nắng trưa chỉ phản ánh đúng điều kiện đó; không được suy rộng tuyến tính cho cả ngày đêm hay cho mọi loài cây khác.', 'A 4-hour midday trial on one species reflects only those conditions and cannot be extrapolated linearly to night-time or other species.')
          },
          {
            id: 'b7wb-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'concept'],
            prompt: q(
              'Trong vườn rau, nông dân thường phủ lớp rơm khô lên mặt đất quanh gốc (che đất nhưng để thân lá đón nắng). Biện pháp này giảm chủ yếu phần nước mất nào?',
              'In vegetable gardens, farmers often lay dry straw mulch over soil around stems while leaving leaves in the sun. Which water loss does this mainly reduce?'
            ),
            options: [
              opt('Giảm bay hơi trực tiếp từ mặt đất, cây vẫn thoát hơi qua lá', 'Cuts direct soil evaporation while leaves keep transpiring', true, q('Đúng! Lớp rơm giữ ẩm mặt đất giống màng bọc, giúp nước dành nhiều hơn cho rễ cây.', 'Right! Straw slows soil evaporation like a cover, saving more moisture for roots.')),
              opt('Chặn hoàn toàn thoát hơi nước qua lá để cây không cần tưới', 'Blocks all leaf transpiration so plants need zero water', false, q('Lớp rơm chỉ che đất, không che lá; cây vẫn cần thoát hơi để kéo nước và khoáng.', 'Straw covers soil, not leaves; plants still need transpiration to pull water and minerals.')),
              opt('Ngăn rễ cây hút nước từ đất để đất luôn giữ nguyên độ ẩm', 'Stops roots from absorbing soil water so soil stays wet', false, q('Ngược lại, phủ rơm giúp giữ nước trong đất cho rễ cây hút hiệu quả hơn.', 'On the contrary, mulch conserves soil water so roots can absorb it more effectively.')),
              opt('Làm tăng bay hơi ở đất để kéo thêm hơi nước từ không khí xuống', 'Boosts soil evaporation to pull extra vapour down from air', false, q('Phủ rơm làm giảm bay hơi mặt đất, không làm tăng.', 'Mulch reduces soil evaporation rather than increasing it.'))
            ],
            explain: q('Phủ rơm rạ hạn chế nắng và gió tiếp xúc trực tiếp với mặt đất nên giảm bay hơi ở đất, trong khi cây vẫn tiếp tục trao đổi nước bình thường qua lá.', 'Straw mulch shields soil from sun and wind to cut soil evaporation while allowing normal water transport and transpiration through leaves.')
          },
          {
            id: 'b7wb-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'reason'],
            prompt: q(
              'Nếu em tự thiết kế thí nghiệm cân hai chậu cây ở nhà để kiểm tra xem phủ rơm khô lên mặt đất có giúp tiết kiệm nước không, em sẽ giữ cố định những yếu tố nào và nêu giới hạn gì khi rút kết luận?',
              'If you design a home two-pot weighing trial to test whether dry straw mulch saves water, which variables will you hold constant and what inference limit will you note?'
            ),
            points: [
              q('Giữ cố định loài cây, cỡ chậu, lượng nước tưới, thời gian và điều kiện nắng gió.', 'Hold species, pot size, watering, duration, and sun/wind constant.'),
              q('Nêu giới hạn suy luận và không đồng nhất độ giảm cân với tổng nước rễ hút.', 'State inference limits and do not equate mass loss with total root uptake.')
            ],
            model: q(
              'Em dùng hai chậu cùng cỡ, cùng loài cây có tán lá tương đương, tưới cùng lượng nước, đặt cạnh nhau cùng nắng gió và cân cùng khoảng thời gian (một chậu phủ rơm, một chậu để hở). Kết luận chỉ áp dụng cho điều kiện đã thử và không đồng nhất độ giảm cân với tổng nước rễ hút.',
              'I would use two identical pots with matching plants, equal watering, side-by-side placement, and the same weighing time (one mulched, one bare), noting that results apply only to those conditions and mass loss is not total root uptake.'
            ),
            explain: q('Thiết kế đối chứng công bằng đòi hỏi chỉ thay đổi lớp phủ đất và giữ nguyên mọi biến còn lại.', 'A fair control trial changes only the soil mulch while holding all other variables constant.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Quan sát một luống rau hoặc chậu cây có phủ rơm hoặc sỏi và một chậu để đất trần ở nhà hay sân trường sau một buổi nắng, so sánh độ ẩm lớp đất mặt và ghi lại sự khác biệt.',
          'Field mission: Compare surface soil moisture after a sunny afternoon in a mulched pot or garden bed versus an uncovered one at home or school, and note the difference.'
        )
      },

      review: {
        cards: [
          { id: 'b7wb-r1', front: q('Vì sao chậu cây vẫn giảm khối lượng khi mặt đất đã bọc kín?', 'Why does a plant pot still lose mass when soil is sealed?'), back: q('Vì rễ vẫn hút nước trong đất, mạch gỗ đưa lên lá và hơi nước thoát ra không khí qua khí khổng.', 'Roots still absorb soil water, xylem carries it to leaves, and vapour escapes via stomata.') },
          { id: 'b7wb-r2', front: q('Vai trò của chậu đối chứng chỉ có đất ẩm để hở là gì?', 'What is the role of the bare-soil control pot?'), back: q('Đo riêng phần nước bay hơi trực tiếp từ đất trong cùng thời gian và điều kiện để tách khỏi thoát hơi ở lá.', 'It measures direct soil evaporation under the same time and weather to separate it from leaf transpiration.') },
          { id: 'b7wb-r3', front: q('Cân cả hệ đo được lượng nước nào?', 'Which water flow does whole-pot weighing measure?'), back: q('Đo gần đúng lượng nước thoát ra không khí (nếu không rơi vãi); không đo trực tiếp phần nước giữ lại bên trong cây.', 'It approximates water escaping into the air (with no spills), not the water retained inside the plant.') },
          { id: 'b7wb-r4', front: q('Vì sao không đồng nhất nước rễ hút với nước thoát hơi?', 'Why not equate root water uptake with transpiration?'), back: q('Phần lớn nước rễ hút thoát qua lá (thường ~97–99% tùy loài và điều kiện), còn một phần nhỏ được giữ lại cho quang hợp, sức trương và sinh trưởng.', 'Most absorbed water transpires (often ~97–99% depending on species and conditions), while a small share stays for photosynthesis, turgor, and growth.') },
          { id: 'b7wb-r5', front: q('Giới hạn suy luận của một lần cân chậu là gì?', 'What are the inference limits of a single pot trial?'), back: q('Kết quả thay đổi theo ánh sáng, nhiệt độ, độ ẩm, gió, diện tích lá, loài cây và độ kín màng bọc nên không suy rộng tùy tiện.', 'Results depend on light, heat, humidity, wind, leaf area, species, and wrap seal, so avoid broad extrapolation.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
