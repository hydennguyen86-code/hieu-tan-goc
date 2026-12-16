/* Lesson: b8-ecological-factors — Môi trường và các nhân tố sinh thái (KHTN 8 KNTT · Bài 41). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  var picHook = card([
    '<rect x="12" y="14" width="182" height="82" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(103, 40, '1. Môi trường trên cạn', '1. Terrestrial habitat', { size: 11.5, weight: 700, fill: '#166534' }),
    T(103, 74, 'Mặt đất & khí quyển', 'Land & air', { size: 10.5, fill: '#334155' }),

    '<rect x="206" y="14" width="182" height="82" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(297, 40, '2. Môi trường dưới nước', '2. Aquatic habitat', { size: 11.5, weight: 700, fill: '#1d4ed8' }),
    T(297, 74, 'Nước ngọt, mặn, lợ', 'Fresh, salt, brackish', { size: 10.5, fill: '#334155' }),

    '<rect x="12" y="106" width="182" height="82" rx="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>',
    T(103, 132, '3. Môi trường trong đất', '3. Soil habitat', { size: 11.5, weight: 700, fill: '#92400e' }),
    T(103, 166, 'Giun đất, chuột chũi', 'Earthworms, moles', { size: 10.5, fill: '#334155' }),

    '<rect x="206" y="106" width="182" height="82" rx="9" fill="#fce7f3" stroke="#be185d" stroke-width="1.5"/>',
    T(297, 132, '4. Môi trường sinh vật', '4. Living-organism habitat', { size: 11.5, weight: 700, fill: '#9d174d' }),
    T(297, 166, 'Tầm gửi, giun sán', 'Mistletoe, parasites', { size: 10.5, fill: '#334155' })
  ].join(''), 202);

  var picFactors = card([
    '<rect x="12" y="14" width="182" height="148" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>',
    T(103, 38, 'Nhân tố vô sinh', 'Abiotic factors', { size: 12, weight: 700, fill: '#075985' }),
    T(103, 76, 'Ánh sáng (ưa sáng / bóng)', 'Light (sun / shade)', { size: 10.2, fill: '#1e293b' }),
    T(103, 108, 'Nhiệt độ, nước, độ ẩm', 'Temp, water, humidity', { size: 10.2, fill: '#1e293b' }),
    T(103, 138, 'Gió, đất, chất khoáng', 'Wind, soil, minerals', { size: 10.2, fill: '#1e293b' }),

    '<rect x="206" y="14" width="182" height="148" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(297, 38, 'Nhân tố hữu sinh', 'Biotic factors', { size: 12, weight: 700, fill: '#166534' }),
    T(297, 76, 'Sinh vật khác (hỗ trợ,', 'Other organisms', { size: 10.2, fill: '#1e293b' }),
    T(297, 108, 'cạnh tranh, ăn thịt...)', '(mutual, prey...)', { size: 10.2, fill: '#1e293b' }),
    T(297, 138, 'Con người: tác động lớn nhất', 'Humans: largest impact', { size: 10, weight: 700, fill: '#b91c1c' })
  ].join(''), 176);

  /* Strictly evenly scaled temperature axis: x = 40 + t * 6.4 (0..50 °C -> 40..360)
     5.6 -> 75.84, 20 -> 168, 30 -> 232, 35 -> 264, 42 -> 308.8 */
  var picTolerance = card([
    '<rect x="40" y="38" width="35.8" height="106" fill="#fee2e2" opacity="0.75"/>',
    '<rect x="75.8" y="38" width="92.2" height="106" fill="#fef3c7" opacity="0.75"/>',
    '<rect x="168.0" y="38" width="96.0" height="106" fill="#dcfce7" opacity="0.85"/>',
    '<rect x="264.0" y="38" width="44.8" height="106" fill="#fef3c7" opacity="0.75"/>',
    '<rect x="308.8" y="38" width="51.2" height="106" fill="#fee2e2" opacity="0.75"/>',

    '<line x1="40" y1="32" x2="40" y2="144" stroke="#334155" stroke-width="1.5"/>',
    '<line x1="40" y1="144" x2="366" y2="144" stroke="#334155" stroke-width="1.5"/>',

    '<path d="M 75.8 144 Q 168.0 62 232.0 50 Q 264.0 62 308.8 144" fill="none" stroke="#1d4ed8" stroke-width="2.8"/>',

    '<line class="tol-min" x1="75.8" y1="38" x2="75.8" y2="144" stroke="#dc2626" stroke-dasharray="3 2"/>',
    '<line class="tol-opt" x1="232.0" y1="38" x2="232.0" y2="144" stroke="#15803d" stroke-dasharray="3 2"/>',
    '<line class="tol-max" x1="308.8" y1="38" x2="308.8" y2="144" stroke="#dc2626" stroke-dasharray="3 2"/>',

    '<text x="75.8" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">5,6 °C</text>',
    '<text x="232.0" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">30 °C</text>',
    '<text x="308.8" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">42 °C</text>',
    T(216, 108, 'Thuận lợi', 'Optimal', { size: 10.5, weight: 700, fill: '#166534' }),

    '<line class="tick-0" x1="40" y1="144" x2="40" y2="150" stroke="#475569"/>',
    '<line class="tick-10" x1="104" y1="144" x2="104" y2="150" stroke="#475569"/>',
    '<line class="tick-20" x1="168" y1="144" x2="168" y2="150" stroke="#475569"/>',
    '<line class="tick-30" x1="232" y1="144" x2="232" y2="150" stroke="#475569"/>',
    '<line class="tick-40" x1="296" y1="144" x2="296" y2="150" stroke="#475569"/>',
    '<line class="tick-50" x1="360" y1="144" x2="360" y2="150" stroke="#475569"/>',

    '<text x="40" y="164" font-size="10.5" fill="#334155" text-anchor="middle">0</text>',
    '<text x="104" y="164" font-size="10.5" fill="#334155" text-anchor="middle">10</text>',
    '<text x="168" y="164" font-size="10.5" fill="#334155" text-anchor="middle">20</text>',
    '<text x="232" y="164" font-size="10.5" fill="#334155" text-anchor="middle">30</text>',
    '<text x="296" y="164" font-size="10.5" fill="#334155" text-anchor="middle">40</text>',
    '<text x="360" y="164" font-size="10.5" fill="#334155" text-anchor="middle">50 °C</text>',

    T(200, 186, 'Cá rô phi Việt Nam (trục chia đều)', 'Vietnam tilapia (evenly scaled axis)', { size: 10.5, fill: '#475569' })
  ].join(''), 212);

  var picConnect = card([
    '<rect x="12" y="26" width="112" height="96" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>',
    T(68, 52, 'Nhân tố vô sinh', 'Abiotic shift', { size: 11, weight: 700, fill: '#991b1b' }),
    T(68, 88, 'Ao > 42 °C', 'Pond > 42 °C', { size: 10.5, fill: '#334155' }),

    '<line x1="124" y1="74" x2="142" y2="74" stroke="#1e293b" stroke-width="2.2"/>',
    '<polygon points="140,70 146,74 140,78" fill="#1e293b"/>',

    '<rect x="146" y="26" width="108" height="96" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(200, 52, 'Quần thể cá', 'Fish population', { size: 11, weight: 700, fill: '#b45309' }),
    T(200, 88, 'Số cá thể giảm', 'Count drops', { size: 10.5, fill: '#334155' }),

    '<line x1="254" y1="74" x2="272" y2="74" stroke="#1e293b" stroke-width="2.2"/>',
    '<polygon points="270,70 276,74 270,78" fill="#1e293b"/>',

    '<rect x="276" y="26" width="112" height="96" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(332, 52, 'Quần xã ao', 'Pond community', { size: 11, weight: 700, fill: '#1d4ed8' }),
    T(332, 88, 'Lưới thức ăn đổi', 'Food web shifts', { size: 10.5, fill: '#334155' })
  ].join(''), 148);

  var picSummary = card([
    '<rect x="12" y="14" width="180" height="142" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>',
    T(102, 38, 'Môi trường & Nhân tố', 'Habitats & Factors', { size: 11.5, weight: 700, fill: '#1d4ed8' }),
    T(102, 76, 'Cạn · Nước · Đất · SV', 'Land · Water · Soil · Host', { size: 10, fill: '#1e293b' }),
    T(102, 114, 'Vô sinh & Hữu sinh', 'Abiotic & Biotic', { size: 10.5, fill: '#1e293b' }),

    '<rect x="208" y="14" width="180" height="142" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(298, 38, 'Giới hạn sinh thái', 'Tolerance limits', { size: 11.5, weight: 700, fill: '#166534' }),
    '<text x="298" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">5,6 °C – 30 °C – 42 °C</text>',
    T(298, 118, 'Ngoài giới hạn → chết', 'Outside limits → lethal', { size: 10.5, weight: 700, fill: '#b91c1c' })
  ].join(''), 172);

  root.KL.registerLesson({
    id: 'b8-ecological-factors',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao cá rô phi chết rét dưới 5,6 °C và những nhân tố môi trường nào quyết định nơi một loài có thể sống?',
      en: 'Why do tilapia die below 5.6 °C, and which ecological factors decide where a species can survive?'
    },
    terms: [
      { vi: 'môi trường sống', en: 'habitat' },
      { vi: 'nhân tố vô sinh và nhân tố hữu sinh', en: 'abiotic and biotic factors' },
      { vi: 'giới hạn sinh thái', en: 'ecological tolerance range' },
      { vi: 'điểm cực thuận và khoảng chống chịu', en: 'optimum point and stress zone' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Nhân tố sinh thái và giới hạn sinh thái', en: 'Ecological factors and tolerance' }, url: 'https://www.youtube.com/watch?v=gXC8eimM9gM' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Môi trường sống của sinh vật', en: 'Where living things live' }, url: 'https://www.youtube.com/watch?v=_bcEjtyowUs' },
      { kind: 'video', lang: 'vi', source: 'Bùi Loan_Khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Bài giảng nhân tố sinh thái', en: 'Lesson on ecological factors' }, url: 'https://www.youtube.com/watch?v=gLDNyahGb1M' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Abiotic and biotic factors in ecosystems', en: 'Abiotic and biotic factors in ecosystems' },
        url: 'https://www.youtube.com/results?search_query=abiotic+and+biotic+factors+middle+school+biology'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Ecological tolerance curve explained', en: 'Ecological tolerance curve explained' },
        url: 'https://www.youtube.com/results?search_query=ecological+tolerance+curve+optimal+stress+zone'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Cùng một khu vườn nhưng giun đất sống trong đất ẩm, cây tầm gửi bám trên cành bưởi, còn cá rô phi chỉ sống trong ao ấm từ 5,6 °C đến 42 °C.',
          en: 'In one garden, earthworms live in moist soil, mistletoe grows on pomelo branches, and tilapia survive only in water between 5.6 °C and 42 °C.'
        },
        prompt: {
          vi: 'Điều gì quyết định và giới hạn nơi sống của mỗi loài sinh vật?',
          en: 'What decides and sets the boundaries for where each species can live?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bốn loại môi trường sống chủ yếu: trên cạn, dưới nước, trong đất và môi trường sinh vật',
            en: 'Four main habitats: terrestrial, aquatic, soil, and living-organism habitats'
          }
        },
        options: [
          { text: { vi: 'Các nhân tố sinh thái (vô sinh, hữu sinh) và giới hạn sinh thái của từng loài', en: 'Ecological factors (abiotic, biotic) and each species’ tolerance limits' } },
          { text: { vi: 'Chỉ phụ thuộc vào kích thước cơ thể to hay nhỏ của từng loài', en: 'Only how large or small each organism’s body size happens to be' } },
          { text: { vi: 'Mọi loài đều sống được ở mọi môi trường nếu có đủ không khí', en: 'Every species can live anywhere as long as air is present' } },
          { text: { vi: 'Do con người đặt tên cho từng môi trường sống khác nhau', en: 'Because humans assign different names to each habitat' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mỗi loài thích nghi với một môi trường sống và có giới hạn sinh thái riêng đối với các nhân tố vô sinh (nhiệt độ, ánh sáng...) và hữu sinh.',
          en: 'Each species is adapted to specific habitats and has its own tolerance limits for abiotic and biotic factors.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo thanh trượt nhiệt độ nước từ 0 °C đến 50 °C trên trục chia đều để quan sát phản ứng của cá rô phi ở từng vùng giới hạn sinh thái.',
          en: 'Slide pond water temperature from 0 °C to 50 °C on the evenly scaled axis to explore tilapia survival across tolerance zones.'
        },
        widget: 'b8-ecological-factors/tolerance-curve',
        tasks: [
          {
            id: 'optimal',
            text: { vi: 'Đặt nhiệt độ vào khoảng thuận lợi quanh điểm cực thuận 30 °C.', en: 'Set temperature inside the optimal zone near 30 °C.' },
            auto: true
          },
          {
            id: 'stress',
            text: { vi: 'Đặt nhiệt độ vào khoảng chống chịu (ví dụ 14 °C hoặc 39 °C).', en: 'Set temperature inside a stress zone (e.g., 14 °C or 39 °C).' },
            auto: true
          },
          {
            id: 'lethal',
            text: { vi: 'Đưa nhiệt độ vượt điểm gây chết (< 5,6 °C hoặc > 42 °C).', en: 'Move temperature past a lethal limit (< 5.6 °C or > 42 °C).' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Có 4 môi trường sống chủ yếu: trên cạn, dưới nước, trong đất và môi trường sinh vật (cơ thể sinh vật khác).',
                  en: 'There are 4 main habitats: terrestrial, aquatic, soil, and living organisms (bodies of host organisms).'
                },
                svg: picHook,
                alt: { vi: 'Bốn loại môi trường sống của sinh vật', en: 'Four main habitats of organisms' }
              },
              {
                text: {
                  vi: 'Nhân tố sinh thái gồm vô sinh (ánh sáng, nhiệt độ, nước, độ ẩm, gió) và hữu sinh (sinh vật khác và con người).',
                  en: 'Ecological factors include abiotic factors (light, temperature, water, humidity, wind) and biotic factors (other organisms and humans).'
                },
                svg: picFactors,
                alt: { vi: 'So sánh nhân tố vô sinh và nhân tố hữu sinh', en: 'Comparison of abiotic and biotic ecological factors' }
              },
              {
                text: {
                  vi: 'Cá rô phi Việt Nam sống từ 5,6 °C đến 42 °C, điểm cực thuận 30 °C.',
                  en: 'Each species has its own tolerance range: tilapia in Vietnam survive from 5.6 °C to 42 °C, peaking at 30 °C.'
                },
                svg: picTolerance,
                alt: { vi: 'Đồ thị giới hạn sinh thái về nhiệt độ của cá rô phi Việt Nam trên trục chia đều từ 0 đến 50 độ C', en: 'Temperature tolerance curve for Vietnam tilapia on an evenly scaled 0 to 50 °C axis' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Ngoài khoảng thuận lợi nhưng vẫn trong 5,6–42 °C là khoảng chống chịu: cá lớn chậm chứ chưa chết ngay; chỉ chết dưới 5,6 °C hoặc trên 42 °C.',
              en: 'Many assume leaving the optimal zone causes instant death. Between optimal and lethal points lies the stress zone — tilapia grow slower and die only below 5.6 °C or above 42 °C.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8ef-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Nhóm nào sau đây chỉ gồm các nhân tố sinh thái vô sinh?',
                en: 'Which group below contains ONLY abiotic ecological factors?'
              },
              explain: {
                vi: 'Ánh sáng, nhiệt độ, độ ẩm và gió đều là các yếu tố không sống của môi trường nên thuộc nhóm nhân tố vô sinh.',
                en: 'Light, temperature, humidity, and wind are non-living environmental conditions, making them abiotic factors.'
              },
              options: [
                {
                  text: { vi: 'Ánh sáng, vi khuẩn phân giải trong đất và giun đất', en: 'Light, soil decomposing bacteria, and earthworms' },
                  feedback: { vi: 'Vi khuẩn và giun đất là sinh vật sống nên thuộc nhân tố hữu sinh.', en: 'Bacteria and earthworms are living biotic factors.' }
                },
                {
                  text: { vi: 'Ánh sáng, nhiệt độ, độ ẩm và gió', en: 'Light, temperature, humidity, and wind' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Cả bốn yếu tố đều là nhân tố vô sinh không sống.', en: 'Correct! All four are non-living abiotic factors.' }
                },
                {
                  text: { vi: 'Nhiệt độ nước, cá ăn thịt và cây rong đuôi chó', en: 'Water temperature, predatory fish, and pondweed' },
                  feedback: { vi: 'Cá ăn thịt và cây rong là sinh vật sống (hữu sinh).', en: 'Predatory fish and pondweed are living biotic factors.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt 4 môi trường sống, nhân tố vô sinh và hữu sinh, giới hạn sinh thái cá rô phi', en: 'Summary of four habitats, abiotic/biotic factors, and tilapia tolerance limits' }
        },
        keyPoints: [
          {
            text: { vi: 'Bốn môi trường sống: trên cạn, dưới nước, trong đất và sinh vật.', en: 'Four main habitats: terrestrial, aquatic, soil, and living organisms.' },
            svg: picHook,
            alt: { vi: 'Bốn loại môi trường sống', en: 'Four main habitats' }
          },
          {
            text: { vi: 'Nhân tố vô sinh và hữu sinh (con người tác động lớn nhất).', en: 'Ecological factors are abiotic or biotic (humans have the largest impact).' },
            svg: picFactors,
            alt: { vi: 'Nhân tố vô sinh và hữu sinh', en: 'Abiotic and biotic factors' }
          },
          {
            text: { vi: 'Cá rô phi Việt Nam sống 5,6–42 °C, cực thuận 30 °C.', en: 'Vietnam tilapia tolerate 5.6 – 42 °C, with an optimum at 30 °C.' },
            svg: picTolerance,
            alt: { vi: 'Đồ thị giới hạn nhiệt độ cá rô phi', en: 'Tilapia temperature tolerance curve' }
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: {
              vi: 'Khám phá cách các cá thể cùng loài hợp thành quần thể và nhiều loài tạo nên quần xã sinh vật.',
              en: 'See how individuals form populations and how species interact inside biological communities.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ef-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cây tầm gửi bám hút nhựa trên cành bưởi và giun đũa sống trong ruột người thuộc loại môi trường sống nào?',
              en: 'Mistletoe growing on a pomelo branch and roundworms living inside a human intestine belong to which habitat?'
            },
            explain: {
              vi: 'Cơ thể thực vật, động vật và con người là môi trường sống (môi trường sinh vật) của các loài kí sinh hoặc cộng sinh.',
              en: 'The bodies of plants, animals, and humans serve as the living-organism habitat for parasitic or symbiotic species.'
            },
            options: [
              {
                text: { vi: 'Môi trường trong đất giàu mùn và độ ẩm cao', en: 'Soil habitat rich in humus and moisture' },
                feedback: { vi: 'Chúng sống bám trên hoặc trong cơ thể sinh vật khác, không sống trong đất.', en: 'They live on or inside host organisms, not in soil.' }
              },
              {
                text: { vi: 'Môi trường sinh vật', en: 'Living-organism habitat' },
                correct: true,
                feedback: { vi: 'Đúng! Cơ thể vật chủ là môi trường sinh vật của tầm gửi và giun đũa.', en: 'Correct! Host bodies form the living-organism habitat.' }
              },
              {
                text: { vi: 'Môi trường dưới nước ngọt chảy chậm', en: 'Slow-flowing freshwater aquatic habitat' },
                feedback: { vi: 'Cây tầm gửi và giun đũa không sống tự do trong sông hồ.', en: 'Mistletoe and roundworms do not live free in rivers or lakes.' }
              }
            ]
          },
          {
            id: 'b8ef-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Minh nói: “15 °C thấp hơn nhiều so với điểm cực thuận 30 °C, nên nếu nước ao hạ xuống 15 °C thì cá rô phi sẽ chết ngay.” Minh nhầm ở điểm nào?',
              en: 'Minh says: “15 °C is far below the 30 °C optimum, so tilapia will die immediately at 15 °C.” Where is Minh mistaken?'
            },
            explain: {
              vi: 'Ở 15 °C, nhiệt độ vẫn cao hơn điểm gây chết dưới (5,6 °C). Cá rô phi thuộc khoảng chống chịu: sinh trưởng chậm lại chứ chưa chết ngay.',
              en: 'At 15 °C, water is still well above the 5.6 °C lower lethal point; tilapia experience stress and slower growth rather than instant death.'
            },
            options: [
              {
                text: { vi: '15 °C vẫn trên 5,6 °C nên cá sống trong khoảng chống chịu', en: '15 °C is above 5.6 °C, so fish survive in the stress zone' },
                correct: true,
                feedback: { vi: 'Chuẩn! Cá chỉ chết rét khi nhiệt độ tụt dưới điểm gây chết dưới 5,6 °C.', en: 'Spot on! Tilapia die of cold only below the 5.6 °C lower limit.' }
              },
              {
                text: { vi: '15 °C là điểm cực thuận giúp cá rô phi sinh trưởng nhanh nhất trong năm', en: '15 °C is the optimum point where tilapia grow fastest all year' },
                feedback: { vi: 'Điểm cực thuận của cá rô phi Việt Nam là 30 °C.', en: 'Vietnam tilapia’s optimum point is 30 °C.' }
              },
              {
                text: { vi: 'Cá rô phi là động vật hằng nhiệt nên nhiệt độ nước không hề ảnh hưởng', en: 'Tilapia are warm-blooded so water temperature does not affect them' },
                feedback: { vi: 'Cá là động vật biến nhiệt, chịu ảnh hưởng rất mạnh bởi nhiệt độ nước.', en: 'Fish are cold-blooded and strongly affected by water temperature.' }
              }
            ]
          },
          {
            id: 'b8ef-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Đợt rét đậm làm nhiệt độ nước ao nuôi cá rô phi hạ xuống 4 °C (giới hạn dưới là 5,6 °C). Điều gì sẽ xảy ra với đàn cá?',
              en: 'A cold snap drops tilapia pond water to 4 °C (lower limit is 5.6 °C). What happens to the fish?'
            },
            explain: {
              vi: 'Vì 4 °C thấp hơn điểm gây chết dưới (5,6 °C), cá rô phi vượt ngoài giới hạn sinh thái về nhiệt độ và không thể sống sót.',
              en: 'Because 4 °C falls below the 5.6 °C lower lethal limit, tilapia cannot survive outside their ecological tolerance range.'
            },
            options: [
              {
                text: { vi: 'Đàn cá phát triển mạnh hơn vì nước lạnh hoà tan thêm muối khoáng', en: 'The fish grow faster because cold water dissolves extra minerals' },
                feedback: { vi: '4 °C quá lạnh đối với cá rô phi, vượt ngoài khả năng chịu đựng.', en: '4 °C is far too cold for tilapia to survive.' }
              },
              {
                text: { vi: 'Cá bị chết rét vì thấp hơn giới hạn dưới 5,6 °C', en: 'Tilapia die of cold because 4 °C is below 5.6 °C' },
                correct: true,
                feedback: { vi: 'Đúng! Dưới 5,6 °C là vùng gây chết của cá rô phi Việt Nam.', en: 'Correct! Below 5.6 °C is the lethal zone for Vietnam tilapia.' }
              },
              {
                text: { vi: 'Chỉ cá nhỏ bị ảnh hưởng còn cá lớn vẫn sống khoẻ mạnh ở 0 °C', en: 'Only small fish are affected while adults stay healthy at 0 °C' },
                feedback: { vi: 'Ở 0 °C cả cá nhỏ lẫn cá lớn đều vượt xa giới hạn dưới 5,6 °C.', en: 'At 0 °C all tilapia are far below their 5.6 °C survival limit.' }
              }
            ]
          },
          {
            id: 'b8ef-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Người dân thường trồng lá lốt hoặc gừng (cây ưa bóng) dưới tán cây ăn quả cao (cây ưa sáng) để tận dụng nhân tố sinh thái nào?',
              en: 'Gardeners often plant shade-loving betel leaf or ginger beneath tall sun-loving fruit trees to make the most of which factor?'
            },
            explain: {
              vi: 'Trồng xen cây ưa sáng ở tầng trên và cây ưa bóng ở tầng dưới giúp tận dụng hiệu quả ánh sáng trên cùng một diện tích đất.',
              en: 'Intercropping sun-loving canopy trees with shade-loving understory crops makes efficient use of available sunlight.'
            },
            options: [
              {
                text: { vi: 'Độ mặn của nước biển và thuỷ triều lên xuống hằng ngày', en: 'Seawater salinity and daily rising and falling tides' },
                feedback: { vi: 'Vườn cây ăn quả trên cạn không phụ thuộc độ mặn nước biển.', en: 'Orchards on land do not rely on ocean salinity.' }
              },
              {
                text: { vi: 'Ánh sáng', en: 'Sunlight' },
                correct: true,
                feedback: { vi: 'Đúng! Cây ưa sáng đón nắng tầng trên, cây ưa bóng dùng ánh sáng tán xạ tầng dưới.', en: 'Correct! Canopy trees take direct sun while understory plants thrive in filtered shade.' }
              },
              {
                text: { vi: 'Tốc độ gió bão ở tầng khí quyển trên cao', en: 'Storm wind speeds in the upper atmosphere' },
                feedback: { vi: 'Sự phân biệt cây ưa sáng và cây ưa bóng dựa trên nhu cầu ánh sáng.', en: 'Sun vs shade plants are grouped by their light requirements.' }
              }
            ]
          },
          {
            id: 'b8ef-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ tác động của nắng nóng vượt 42 độ C từ nhân tố vô sinh tới quần thể cá và quần xã ao',
                en: 'Diagram showing how pond water above 42 °C affects fish population and pond community'
              }
            },
            prompt: {
              vi: 'Quan sát sơ đồ nối nhân tố sinh thái với quần thể và quần xã: khi nắng nóng đẩy nước ao vượt 42 °C, hậu quả lan truyền ra sao?',
              en: 'Using the diagram linking ecological factors to populations and communities, what cascades if pond water exceeds 42 °C?'
            },
            explain: {
              vi: 'Nhiệt độ vượt giới hạn trên (42 °C) làm giảm số lượng cá thể trong quần thể cá, từ đó ảnh hưởng đến các loài ăn cá và thức ăn của cá trong quần xã.',
              en: 'Exceeding the 42 °C upper limit shrinks the fish population, rippling through predators and prey across the pond community.'
            },
            options: [
              {
                text: { vi: 'Quần thể cá giảm mạnh, làm thay đổi lưới thức ăn của quần xã', en: 'Fish population drops sharply, shifting the community food web' },
                correct: true,
                feedback: { vi: 'Đúng! Biến đổi nhân tố vô sinh tác động trực tiếp đến quần thể rồi lan sang quần xã.', en: 'Correct! Abiotic stress hits the population and ripples through the community.' }
              },
              {
                text: { vi: 'Số lượng cá rô phi tăng gấp đôi và quần xã ao hoàn toàn không đổi', en: 'Tilapia numbers double while the pond community stays unchanged' },
                feedback: { vi: 'Trên 42 °C là điểm gây chết trên của cá rô phi, không thể làm cá tăng gấp đôi.', en: 'Above 42 °C is lethal to tilapia, so numbers fall rather than double.' }
              },
              {
                text: { vi: 'Chỉ ảnh hưởng từng cá thể riêng lẻ, không liên quan đến quần thể hay quần xã', en: 'Only affects isolated individuals with no effect on populations or communities' },
                feedback: { vi: 'Quần thể gồm nhiều cá thể và gắn kết trong lưới thức ăn của quần xã.', en: 'Populations and communities are tightly linked through food webs.' }
              }
            ]
          },
          {
            id: 'b8ef-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Loài cá A có giới hạn nhiệt độ 18–28 °C, còn loài cá B có giới hạn 5,6–42 °C. Loài nào thường phân bố tự nhiên rộng hơn?',
              en: 'Fish species A tolerates 18–28 °C, while species B tolerates 5.6–42 °C. Which species naturally spreads wider?'
            },
            explain: {
              vi: 'Loài có giới hạn sinh thái rộng (như loài B: 5,6–42 °C) chịu được nhiều điều kiện khí hậu hơn nên thường phân bố rộng hơn loài giới hạn hẹp.',
              en: 'Species with a wider tolerance range (like B: 5.6–42 °C) cope with more climates and generally have broader geographic ranges.'
            },
            options: [
              {
                text: { vi: 'Loài A vì khoảng nhiệt độ hẹp giúp cá ít phải thích nghi hơn', en: 'Species A because a narrower range requires less adaptation' },
                feedback: { vi: 'Giới hạn hẹp khiến loài dễ bị loại khỏi các vùng quá nóng hoặc quá lạnh.', en: 'A narrow tolerance restricts where a species can survive.' }
              },
              {
                text: { vi: 'Loài B vì giới hạn sinh thái rộng hơn nhiều', en: 'Species B because its tolerance range is much wider' },
                correct: true,
                feedback: { vi: 'Đúng! Biên độ 36,4 °C của loài B rộng hơn hẳn biên độ 10 °C của loài A.', en: 'Correct! B’s 36.4 °C range spans far more climates than A’s 10 °C range.' }
              },
              {
                text: { vi: 'Hai loài phân bố hệt nhau vì nhiệt độ không quyết định vùng sống', en: 'Both spread identically because temperature does not shape habitat range' },
                feedback: { vi: 'Nhiệt độ là nhân tố vô sinh chủ chốt quyết định vùng phân bố loài.', en: 'Temperature is a key abiotic factor controlling species distribution.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng giới hạn sinh thái vào sản xuất nông nghiệp và bảo vệ môi trường.',
          en: 'Apply ecological tolerance limits to aquaculture and environmental stewardship.'
        },
        questions: [
          {
            id: 'b8ef-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Ở miền Bắc nước ta, mùa đông nước ao dễ hạ dưới 10 °C. Dựa vào giới hạn sinh thái của cá rô phi (5,6 – 42 °C, cực thuận 30 °C), em hãy đề xuất 2 biện pháp thực tế giúp bảo vệ đàn cá.',
              en: 'Winter cold spells in northern Vietnam can chill ponds below 10 °C. Using tilapia limits (5.6–42 °C, optimum 30 °C), suggest 2 practical ways to protect pond fish.'
            },
            explain: {
              vi: 'Cần giữ nước đáy ao ấm trên 5,6 °C bằng cách nâng mực nước, che chắn gió bắc và tăng cường dinh dưỡng giúp cá chống chịu rét.',
              en: 'Keep bottom water safely above 5.6 °C by deepening the pond, blocking cold north winds, and strengthening fish nutrition.'
            },
            model: {
              vi: 'Người nuôi có thể giữ mực nước ao sâu hơn (hoặc đào hố sâu tránh rét) để lớp nước đáy ổn định nhiệt, đồng thời che chắn hướng gió bắc bằng bạt hoặc thả bèo tây trên một phần mặt ao giúp giữ ấm và tăng sức chống chịu cho cá.',
              en: 'Farmers can maintain deeper pond water (or deep winter refuges) where bottom temperatures stay warmer, and shield the pond from cold north winds with tarps or partial floating plants.'
            },
            points: [
              { vi: 'Giữ mực nước ao sâu hơn (hoặc làm hố sâu) để lớp nước đáy ấm hơn.', en: 'Keep pond water deeper (or dig deep refuges) so bottom water stays warmer.' },
              { vi: 'Che chắn hướng gió bắc bằng bạt/bèo tây trên một phần mặt ao.', en: 'Block cold north winds with tarps or partial floating water hyacinth.' },
              { vi: 'Giảm đánh bắt gây sốc và bổ sung dinh dưỡng tăng sức chống chịu.', en: 'Avoid stressful netting and give nutritious feed to boost cold tolerance.' }
            ]
          },
          {
            id: 'b8ef-a2',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Vì sao con người được xem là một nhân tố hữu sinh đặc biệt trong tự nhiên?',
              en: 'Why are humans considered a special biotic factor in nature?'
            },
            explain: {
              vi: 'Con người có trí tuệ và công cụ nên tác động mạnh mẽ nhất đến môi trường (cả tích cực như trồng rừng, bảo tồn lẫn tiêu cực như phá rừng, gây ô nhiễm).',
              en: 'With intelligence and technology, humans exert the strongest impact on nature—both positive (reforestation, conservation) and negative (pollution, deforestation).'
            },
            options: [
              {
                text: { vi: 'Vì con người là nhân tố vô sinh không cần thức ăn hay không khí', en: 'Because humans are an abiotic factor needing no food or air' },
                feedback: { vi: 'Con người là sinh vật sống nên thuộc nhóm nhân tố hữu sinh.', en: 'Humans are living organisms, so we are a biotic factor.' }
              },
              {
                text: { vi: 'Vì có trí tuệ, tác động mạnh và sâu rộng tới môi trường', en: 'Because human intellect creates powerful, wide-ranging impacts' },
                correct: true,
                feedback: { vi: 'Chính xác! Con người có thể cải tạo, bảo tồn hoặc làm suy thoái môi trường ở quy mô lớn.', en: 'Correct! Humans can restore or degrade ecosystems on a massive scale.' }
              },
              {
                text: { vi: 'Vì con người chỉ gây tác động tiêu cực mà không thể bảo vệ rừng', en: 'Because humans only cause harm and can never restore or protect forests' },
                feedback: { vi: 'Con người cũng có nhiều tác động tích cực như trồng rừng, bảo tồn loài quý hiếm.', en: 'Humans also make positive impacts through reforestation and conservation.' }
              }
            ]
          },
          {
            id: 'b8ef-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Nhóm nào sau đây chỉ gồm các nhân tố sinh thái hữu sinh?',
              en: 'Which group contains only biotic ecological factors?'
            },
            explain: {
              vi: 'Nhân tố hữu sinh là các sinh vật và quan hệ giữa chúng, kể cả con người; ánh sáng, đất, nước, gió là nhân tố vô sinh.',
              en: 'Biotic factors are living things and their interactions, including humans; light, soil, water and wind are abiotic.'
            },
            options: [
              {
                text: { vi: 'Vi khuẩn, nấm, động vật ăn cỏ và con người', en: 'Bacteria, fungi, herbivores and humans' },
                correct: true,
                feedback: { vi: 'Đúng! Tất cả đều là sinh vật.', en: 'Right! All of them are living things.' }
              },
              {
                text: { vi: 'Đất, đá, nước và độ ẩm', en: 'Soil, rock, water and humidity' },
                feedback: { vi: 'Đây là nhân tố vô sinh.', en: 'These are abiotic factors.' }
              },
              {
                text: { vi: 'Gió, mưa, ánh sáng và sâu ăn lá', en: 'Wind, rain, light and leaf-eating caterpillars' },
                feedback: { vi: 'Gió, mưa, ánh sáng là vô sinh; chỉ sâu là hữu sinh.', en: 'Wind, rain and light are abiotic; only the caterpillars are biotic.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ef-r1',
            front: { vi: 'Kể tên 4 loại môi trường sống chủ yếu của sinh vật?', en: 'Name the 4 main habitats of living organisms.' },
            back: { vi: 'Trên cạn, dưới nước, trong đất và môi trường sinh vật.', en: 'Terrestrial, aquatic, soil, and living-organism habitats.' }
          },
          {
            id: 'b8ef-r2',
            front: { vi: 'Phân biệt nhân tố vô sinh và nhân tố hữu sinh?', en: 'Distinguish abiotic vs biotic ecological factors.' },
            back: { vi: 'Vô sinh là yếu tố không sống (ánh sáng, nhiệt độ, nước, gió); hữu sinh là sinh vật khác và con người.', en: 'Abiotic are non-living (light, temp, water, wind); biotic are other organisms and humans.' }
          },
          {
            id: 'b8ef-r3',
            front: { vi: 'Giới hạn sinh thái là gì?', en: 'What is an ecological tolerance range?' },
            back: { vi: 'Khoảng giá trị của một nhân tố sinh thái mà sinh vật có thể tồn tại và phát triển ổn định.', en: 'The range of an environmental factor within which a species can survive.' }
          },
          {
            id: 'b8ef-r4',
            front: { vi: 'Ba mốc nhiệt độ quan trọng của cá rô phi Việt Nam?', en: 'Three key temperature points for Vietnam tilapia?' },
            back: { vi: 'Giới hạn dưới: 5,6 °C; điểm cực thuận: 30 °C; giới hạn trên: 42 °C.', en: 'Lower limit: 5.6 °C; optimum: 30 °C; upper limit: 42 °C.' }
          },
          {
            id: 'b8ef-r5',
            front: { vi: 'Ngoài khoảng thuận lợi nhưng vẫn trong 5,6–42 °C là vùng nào?', en: 'What zone lies outside optimal yet inside 5.6–42 °C?' },
            back: { vi: 'Khoảng chống chịu: sinh vật vẫn sống nhưng sinh trưởng giảm, chưa chết ngay.', en: 'The stress zone: organisms still survive with slower growth rather than instant death.' }
          },
          {
            id: 'b8ef-r6',
            front: { vi: 'Vì sao con người là nhân tố hữu sinh đặc biệt?', en: 'Why are humans a special biotic factor?' },
            back: { vi: 'Nhờ trí tuệ và công cụ, con người tác động mạnh mẽ nhất (cả tích cực lẫn tiêu cực) tới thiên nhiên.', en: 'Through intellect and technology, humans have the greatest positive and negative impact on nature.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
