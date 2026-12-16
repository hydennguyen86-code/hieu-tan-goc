/* Lesson: p8-buoyancy — Lực đẩy Archimedes (KHTN 8 KNTT · Bài 17).
   Exact SGK formula: F_A = d · V (d = 10·D in N/m³, V in m³).
   Float/sink conditions: sinks when F_A < P (d_obj > d_liq), floats when F_A > P (d_obj < d_liq). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure: Two spring scales side-by-side drawn strictly to scale (40 px = 1.0 N).
     Air: P = 2.0 N -> bar height = 80 px (y = 40..120).
     Water: F1 = 1.2 N -> bar height = 48 px (y = 40..88). Ratio 48/80 = 0.6 = 1.2/2.0! */
  var picHook = card([
    /* Left scale: in air (P = 2.0 N -> bar height 80 px) */
    '<rect x="76" y="34" width="36" height="106" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>',
    '<rect class="scale-air" x="86" y="40" width="16" height="80" rx="3" fill="#dc2626"/>',
    '<line x1="94" y1="140" x2="94" y2="162" stroke="#334155" stroke-width="2"/>',
    '<rect x="74" y="162" width="40" height="36" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>',
    '<text x="94" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">P = 2,0 N</text>',
    T(94, 226, 'Trong không khí', 'In air', { size: 16, weight: 700, fill: '#0f172a' }),

    /* Right scale: submerged in water (F1 = 1.2 N -> bar height 48 px) */
    '<rect x="276" y="34" width="36" height="106" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>',
    '<rect class="scale-water" x="286" y="40" width="16" height="48" rx="3" fill="#0284c7"/>',
    '<rect x="242" y="148" width="104" height="58" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>',
    '<line x1="294" y1="140" x2="294" y2="162" stroke="#334155" stroke-width="2"/>',
    '<rect x="274" y="162" width="40" height="36" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>',
    '<text x="294" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#0284c7">F₁ = 1,2 N</text>',
    T(294, 226, 'Nhúng trong nước', 'In water', { size: 16, weight: 700, fill: '#0f172a' }),

    /* Center difference badge */
    '<text x="194" y="100" text-anchor="middle" font-size="17" font-weight="800" fill="#15803d">F_A = 0,8 N</text>'
  ].join(''), 270);

  /* Why chain 1: Overflow can + measuring cylinder strictly to scale (1 px = 1 cm³).
     Cylinder height 100 px (y = 88..188); displaced water = 80 cm³ -> height = 80 px (y = 108..188). */
  var picOverflow = card([
    /* Overflow can */
    '<rect x="34" y="64" width="124" height="124" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>',
    '<path d="M 158 96 L 194 114" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>',
    '<rect x="68" y="114" width="56" height="50" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>',
    /* Upward F_A arrow on block */
    '<line x1="96" y1="112" x2="96" y2="76" stroke="#16a34a" stroke-width="4"/>',
    '<polygon points="96,68 89,80 103,80" fill="#16a34a"/>',
    '<text x="96" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#15803d">F_A = 0,8 N</text>',

    /* Measuring cylinder (100 cm³ = 100 px, y=88..188) */
    '<rect x="202" y="88" width="52" height="100" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2"/>',
    '<rect class="displaced-water" x="204" y="108" width="48" height="80" fill="#38bdf8"/>',
    '<text x="326" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#0369a1">V = 80 cm³</text>',
    T(326, 150, 'P tràn = 0,8 N', 'Spilled = 0.8 N', { size: 14, weight: 700, fill: '#0f172a' }),
    '<text x="200" y="214" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">F_A = d · V</text>'
  ].join(''), 236);

  /* Why chain 2: Float vs Sink strictly to scale!
     Left: Wood (D = 600 kg/m³ in water 1000) -> 60% submerged (bh = 50 px: 20 px above, 30 px below y=110 -> y=90..140).
     Equal arrows F_A = 36 px, P = 36 px.
     Right: Iron sinking -> F_A = 20 px upward, P = 60 px downward (strictly longer). */
  var picFloatSink = card([
    /* Left tank: Wood floats (60% submerged) */
    '<rect x="24" y="54" width="160" height="140" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>',
    '<rect x="26" y="110" width="156" height="82" rx="4" fill="#bae6fd"/>',
    '<rect class="wood-block" x="74" y="90" width="60" height="50" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>',
    '<line class="wood-fa" x1="104" y1="88" x2="104" y2="52" stroke="#16a34a" stroke-width="4"/>',
    '<polygon points="104,44 97,56 111,56" fill="#16a34a"/>',
    '<line class="wood-p" x1="104" y1="142" x2="104" y2="178" stroke="#dc2626" stroke-width="4"/>',
    '<polygon points="104,186 97,174 111,174" fill="#dc2626"/>',
    T(104, 210, 'Nổi: d_vật < d_lỏng', 'Floats: d_obj < d_liq', { size: 16, weight: 700, fill: '#15803d' }),

    /* Right tank: Iron sinks (P arrow 48 px > F_A arrow 20 px, cleanly inside tank) */
    '<rect x="216" y="54" width="160" height="140" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>',
    '<rect x="218" y="74" width="156" height="118" rx="4" fill="#bae6fd"/>',
    '<rect class="iron-block" x="266" y="96" width="60" height="38" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2"/>',
    '<line class="iron-fa" x1="296" y1="94" x2="296" y2="74" stroke="#16a34a" stroke-width="4"/>',
    '<polygon points="296,66 289,78 303,78" fill="#16a34a"/>',
    '<line class="iron-p" x1="296" y1="136" x2="296" y2="184" stroke="#dc2626" stroke-width="4"/>',
    '<polygon points="296,192 289,180 303,180" fill="#dc2626"/>',
    T(296, 210, 'Chìm: F_A < P', 'Sinks: F_A < P', { size: 16, weight: 700, fill: '#dc2626' })
  ].join(''), 258);

  /* Why chain 3: Steel ship (hollow shape increases V) vs clay lump */
  var picBoat = card([
    /* Left: clay ball sinks */
    '<rect x="24" y="44" width="160" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<circle cx="104" cy="164" r="18" fill="#92400e" stroke="#451a03" stroke-width="2"/>',
    T(104, 206, 'V nhỏ → chìm', 'Small V → sinks', { size: 15, weight: 700, fill: '#dc2626' }),

    /* Right: clay shaped into wide boat floats */
    '<rect x="216" y="44" width="160" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<path d="M 244 92 L 260 128 L 332 128 L 348 92 Z" fill="#b45309" stroke="#451a03" stroke-width="2"/>',
    '<path d="M 256 96 L 266 118 L 326 118 L 336 96 Z" fill="#fef3c7"/>',
    T(296, 206, 'Rỗng → V lớn → nổi', 'Hollow → large V', { size: 15, weight: 700, fill: '#15803d' })
  ].join(''), 252);

  /* Summary figure */
  var picSummary = card([
    '<rect x="8" y="18" width="122" height="196" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>',
    '<text x="69" y="54" text-anchor="middle" font-size="19" font-weight="800" fill="#15803d">F_A = d · V</text>',
    T(69, 98, 'Hướng lên', 'Upward force', { size: 14, weight: 700, fill: '#0f172a' }),
    T(69, 154, 'V phần chìm', 'submerged V', { size: 13, fill: '#334155' }),

    '<rect x="139" y="18" width="122" height="196" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<text x="200" y="54" text-anchor="middle" font-size="17" font-weight="800" fill="#0369a1">F_A = P − F₁</text>',
    T(200, 98, 'Bằng P phần', 'Equals weight', { size: 14, weight: 700, fill: '#0f172a' }),
    T(200, 154, 'lỏng bị chiếm', 'of spilled fluid', { size: 13, fill: '#334155' }),

    '<rect x="270" y="18" width="122" height="196" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
    T(331, 46, 'So sánh d', 'Compare d', { size: 16, weight: 800, fill: '#b45309' }),
    T(331, 98, 'd_v < d_l: nổi', 'd_o < d_l: float', { size: 13, weight: 700, fill: '#0f172a' }),
    T(331, 154, 'd_v > d_l: chìm', 'd_o > d_l: sink', { size: 13, fill: '#334155' })
  ].join(''), 232);

  /* Connect practice figure: same 100 cm³ cube submerged in oil (d = 8000 N/m³) vs water (d = 10000 N/m³).
     Upward F_A arrows strictly to scale: oil = 40 px (0.8 N), water = 50 px (1.0 N). Ratio 50/40 = 1.25! */
  var picConnect = card([
    /* Oil tank */
    '<rect x="24" y="48" width="160" height="148" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
    '<rect x="80" y="130" width="48" height="44" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>',
    '<line class="conn-oil" x1="104" y1="128" x2="104" y2="88" stroke="#16a34a" stroke-width="4"/>',
    '<polygon points="104,80 97,92 111,92" fill="#16a34a"/>',
    '<text x="104" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#b45309">D = 800 kg/m³</text>',
    T(104, 210, 'Dầu: V = 100 cm³', 'Oil: V = 100 cm³', { size: 15, weight: 700, fill: '#0f172a' }),

    /* Water tank */
    '<rect x="216" y="48" width="160" height="148" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>',
    '<rect x="272" y="130" width="48" height="44" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>',
    '<line class="conn-water" x1="296" y1="128" x2="296" y2="78" stroke="#16a34a" stroke-width="4"/>',
    '<polygon points="296,70 289,82 303,82" fill="#16a34a"/>',
    '<text x="296" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0369a1">D = 1000 kg/m³</text>',
    T(296, 210, 'Nước: V = 100 cm³', 'Water: V = 100 cm³', { size: 15, weight: 700, fill: '#0f172a' })
  ].join(''), 256);

  KL.registerLesson({
    id: 'p8-buoyancy',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao hòn bi thép chìm ngay xuống đáy nhưng con tàu thép nặng hàng nghìn tấn lại nổi trên biển?',
      en: 'Why does a steel marble sink immediately while a steel ship weighing thousands of tons floats?'
    },
    terms: [
      { vi: 'lực đẩy Archimedes', en: 'Archimedes’ buoyant force' },
      { vi: 'trọng lượng riêng (d)', en: 'specific weight (d)' },
      { vi: 'thể tích phần chất lỏng bị chiếm chỗ (V)', en: 'displaced liquid volume (V)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-17', title: { vi: 'Vật nổi, chìm, lơ lửng', en: 'Floating, sinking and hovering' }, url: 'https://www.youtube.com/watch?v=VPMefCLSBvc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Lực đẩy Archimedes', en: 'Archimedes’ buoyant force' }, url: 'https://www.youtube.com/watch?v=Lz4ekWtmco0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Bài giảng lực đẩy Archimedes', en: 'Lesson on buoyant force' }, url: 'https://www.youtube.com/watch?v=zwrx6-UwjdY' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Archimedes’ Principle and Buoyancy explained',
          en: 'Archimedes’ Principle and Buoyancy explained'
        },
        url: 'https://www.youtube.com/results?search_query=archimedes+principle+buoyancy+middle+school+physics'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Why Do Heavy Steel Ships Float?',
          en: 'Why Do Heavy Steel Ships Float?'
        },
        url: 'https://www.youtube.com/results?search_query=why+do+steel+ships+float+buoyancy+density'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Treo một quả nặng vào lực kế trong không khí thấy chỉ 2,0 N. Nhúng chìm hoàn toàn quả nặng đó vào nước thì lực kế chỉ còn 1,2 N.',
          en: 'A block reads 2.0 N on a spring scale in air. When fully submerged in water, the scale drops to 1.2 N.'
        },
        prompt: {
          vi: 'Điều gì làm số chỉ lực kế giảm đúng 0,8 N khi nhúng vào nước?',
          en: 'What causes the spring-scale reading to drop by 0.8 N in water?'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai lực kế vẽ đúng tỉ lệ: 2,0 N trong không khí và 1,2 N trong nước, hiệu lực đẩy 0,8 N', en: 'Two spring scales drawn to scale: 2.0 N in air and 1.2 N in water, showing 0.8 N upward buoyant force' }
        },
        options: [
          { text: { vi: 'Nước đẩy vật thẳng đứng lên trên một lực 0,8 N', en: 'Water pushes the block straight upward with 0.8 N' } },
          { text: { vi: 'Khối lượng của quả nặng bị tan mất một phần khi chạm vào nước', en: 'Part of the block’s mass dissolved in water' } },
          { text: { vi: 'Trái Đất giảm lực hút lên quả nặng mỗi khi nó ở dưới mặt nước', en: 'Earth’s gravity weakens whenever an object is underwater' } },
          { text: { vi: 'Lò xo lực kế bị ướt nên mất một phần độ đàn hồi tự nhiên', en: 'The wet spring loses some of its natural elasticity' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nước tác dụng lên vật một lực đẩy hướng từ dưới lên gọi là lực đẩy Archimedes, độ lớn F_A = 2,0 − 1,2 = 0,8 N.',
          en: 'Water exerts an upward buoyant force (Archimedes’ force) of F_A = 2.0 − 1.2 = 0.8 N.'
        }
      },
      explore: {
        intro: {
          vi: 'Thử thả các khối gỗ, nhựa, nhôm, sắt vào dầu ăn, nước ngọt và nước biển để đo F_A, P và tỉ lệ phần chìm.',
          en: 'Drop wood, plastic, aluminum, and iron blocks into oil, fresh water, and seawater to measure F_A, P, and submerged fraction.'
        },
        widget: 'p8-buoyancy/float-sink',
        tasks: [
          {
            id: 'float',
            text: { vi: 'Thả một vật nổi trên mặt chất lỏng và xem tỉ lệ phần chìm.', en: 'Drop a floating block and check its submerged percentage.' },
            auto: true
          },
          {
            id: 'sink',
            text: { vi: 'Thả một vật chìm xuống đáy để thấy P lớn hơn F_A.', en: 'Drop a sinking block and verify P exceeds F_A.' },
            auto: true
          },
          {
            id: 'switch',
            text: { vi: 'Thử cùng khối nhựa (950 kg/m³) trong dầu ăn rồi sang nước ngọt hoặc nước biển.', en: 'Test the same plastic block (950 kg/m³) in oil, then in water or seawater.' },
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
                  vi: 'Độ lớn lực đẩy Archimedes bằng trọng lượng phần chất lỏng bị chiếm chỗ: F_A = d · V.',
                  en: 'Buoyant force equals the weight of displaced liquid: F_A = d · V.'
                },
                svg: picOverflow,
                alt: { vi: 'Bình tràn và ống đong có 80 cm³ nước tràn nặng 0,8 N bằng F_A', en: 'Overflow can showing 80 cm³ displaced water weighing 0.8 N, matching F_A = 0.8 N' }
              },
              {
                text: {
                  vi: 'Vật nổi khi F_A > P (d_vật < d_lỏng) và chìm khi F_A < P (d_vật > d_lỏng).',
                  en: 'An object floats when F_A > P (d_obj < d_liq) and sinks when F_A < P (d_obj > d_liq).'
                },
                svg: picFloatSink,
                alt: { vi: 'Khối gỗ nổi chìm 60% cân bằng lực so với khối sắt chìm có P > F_A', en: 'Wood block floating 60% submerged with balanced forces versus iron block sinking with P > F_A' }
              },
              {
                text: {
                  vi: 'Tạo khoang rỗng như thân thuyền làm tăng thể tích nước bị chiếm chỗ nên tăng F_A.',
                  en: 'A hollow hull increases displaced water volume V, boosting upward buoyant force F_A.'
                },
                svg: picBoat,
                alt: { vi: 'Viên đất nặn đặc chìm so với thuyền đất nặn rỗng nổi trên nước', en: 'Solid clay ball sinking versus hollow clay boat floating' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Nhiều bạn tưởng vật nặng hơn luôn chìm. Thực ra nổi hay chìm phụ thuộc vào so sánh F_A với P (hay d_vật với d_lỏng), không chỉ vào khối lượng riêng lẻ.',
              en: 'Many think heavier objects always sink. Floating depends on comparing F_A with P (or d_obj with d_liq), not mass alone.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8bu-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hai khối nhôm và sắt có cùng thể tích 50 cm³ cùng nhúng chìm hoàn toàn trong nước. Khối nào chịu lực đẩy Archimedes lớn hơn?',
                en: 'An aluminum block and an iron block of equal volume 50 cm³ are both fully submerged in water. Which feels a larger buoyant force?'
              },
              explain: {
                vi: 'Theo F_A = d · V, cả hai cùng ở trong nước (cùng d) và chiếm chỗ cùng thể tích V = 50 cm³, nên F_A bằng nhau.',
                en: 'By F_A = d · V, both displace the same volume V = 50 cm³ of the same water (same d), so F_A is equal.'
              },
              options: [
                {
                  text: { vi: 'Bằng nhau vì cùng d và cùng V chiếm chỗ', en: 'Equal, since d and displaced V are identical' },
                  correct: true,
                  feedback: { vi: 'Chuẩn! F_A chỉ phụ thuộc d chất lỏng và V bị chiếm chỗ, không phụ thuộc chất làm vật.', en: 'Spot on! F_A depends only on liquid d and displaced V, not the block’s material.' }
                },
                {
                  text: { vi: 'Khối sắt chịu F_A lớn hơn nhiều vì sắt có khối lượng riêng lớn hơn nhôm', en: 'Iron feels a much larger F_A because iron is denser than aluminum' },
                  feedback: { vi: 'Khối lượng riêng của vật quyết định trọng lượng P, không quyết định F_A.', en: 'The object’s density sets weight P, not buoyant force F_A.' }
                },
                {
                  text: { vi: 'Khối nhôm chịu F_A lớn hơn vì nhôm nhẹ hơn nên nước nâng dễ dàng hơn', en: 'Aluminum feels a larger F_A because water lifts lighter things harder' },
                  feedback: { vi: 'Nước chỉ "biết" thể tích bị chiếm chỗ; cùng V thì lực đẩy bằng nhau.', en: 'Water only responds to displaced volume; equal V means equal F_A.' }
                }
              ]
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8bu-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cá chép muốn nổi lên gần mặt nước thì bong bóng khí trong bụng cá thay đổi thế nào?',
                en: 'When a carp wants to rise toward the surface, what happens to its swim bladder?'
              },
              explain: {
                vi: 'Bong bóng khí phồng to làm thể tích thân cá tăng lên → F_A = d·V tăng lên lớn hơn P → cá nổi lên.',
                en: 'Inflating the swim bladder increases body volume V, making F_A = d·V exceed P so the fish rises.'
              },
              options: [
                {
                  text: { vi: 'Phồng to để tăng thể tích V, làm F_A lớn hơn P', en: 'Inflates to raise V, making F_A exceed P' },
                  correct: true,
                  feedback: { vi: 'Đúng! Tăng V làm tăng F_A nên cá nổi lên.', en: 'Correct! Larger V increases F_A so the fish rises.' }
                },
                {
                  text: { vi: 'Xẹp nhỏ lại để giảm lực cản và giúp trọng lượng riêng của cá nhỏ đi', en: 'Deflates to shrink body size and lower the fish’s density' },
                  feedback: { vi: 'Xẹp lại làm giảm V → giảm F_A, khiến cá chìm sâu hơn.', en: 'Deflating shrinks V and F_A, making the fish sink.' }
                },
                {
                  text: { vi: 'Giữ nguyên kích thước nhưng bơm thêm nước nặng vào trong bong bóng khí', en: 'Stays the same size while pumping heavy water into the bladder' },
                  feedback: { vi: 'Bơm nước làm tăng trọng lượng P, sẽ kéo cá chìm xuống.', en: 'Adding water increases P, pulling the fish downward.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba khung tóm tắt: F_A = d·V, đo F_A = P - F1 và điều kiện nổi chìm', en: 'Three summary panels: F_A = d·V upward, F_A = P - F1, and float-sink rules' }
        },
        keyPoints: [
          {
            text: { vi: 'Lực đẩy Archimedes hướng thẳng đứng từ dưới lên: F_A = d · V.', en: 'Buoyant force acts straight up: F_A = d · V.' },
            svg: picOverflow,
            alt: { vi: 'Thí nghiệm bình tràn minh hoạ F_A = d·V', en: 'Overflow can F_A = d·V' }
          },
          {
            text: { vi: 'd_vật < d_lỏng thì nổi; d_vật > d_lỏng thì chìm.', en: 'd_obj < d_liq floats; d_obj > d_liq sinks.' },
            svg: picFloatSink,
            alt: { vi: 'Sơ đồ so sánh vật nổi và vật chìm', en: 'Float vs sink diagram' }
          },
          {
            text: { vi: 'Tăng thể tích rỗng giúp tàu thép nổi trên nước.', en: 'Hollow volume lets steel ships float on water.' },
            svg: picBoat,
            alt: { vi: 'Thuyền rỗng tăng thể tích chiếm nước nên nổi', en: 'Hollow boat floating' }
          }
        ],
        links: [
          {
            lesson: 'p8-fluid-pressure',
            note: {
              vi: 'Áp suất chất lỏng tăng theo độ sâu nên lực đẩy ở mặt dưới vật lớn hơn mặt trên, tạo ra F_A.',
              en: 'Liquid pressure grows with depth, pushing harder on the bottom face than the top to create F_A.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Trọng lượng riêng d = 10·D dùng trực tiếp trong F_A = d·V và để so sánh vật nổi hay chìm.',
              en: 'Specific weight d = 10·D feeds directly into F_A = d·V and float-or-sink checks.'
            }
          },
          {
            lesson: 'p8-thermal-expansion',
            note: {
              vi: 'Khí nóng trong khinh khí cầu nở vì nhiệt làm D giảm nhỏ hơn không khí ngoài nên bay lên.',
              en: 'Heated air inside a hot-air balloon expands, lowering its density below outside air so it rises.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8bu-p1',
            type: 'numeric',
            kind: 'connect',
            prompt: {
              vi: 'Liên hệ khối lượng riêng D: nhúng chìm hoàn toàn khối V = 100 cm³ (0,0001 m³) vào dầu ăn có D = 800 kg/m³ (d = 8000 N/m³). Tính lực đẩy Archimedes F_A (N).',
              en: 'Connecting density D: a 100 cm³ (0.0001 m³) block is fully submerged in oil of D = 800 kg/m³ (d = 8000 N/m³). Find F_A (in N).'
            },
            figure: {
              svg: picConnect,
              alt: { vi: 'Khối 100 cm³ nhúng trong dầu (800 kg/m³) và nước (1000 kg/m³) với mũi tên F_A đúng tỉ lệ', en: '100 cm³ block submerged in oil (D = 800 kg/m³) and water (D = 1000 kg/m³) with scaled upward F_A arrows' }
            },
            answer: 0.8,
            tolerance: 0.01,
            unit: { vi: 'N', en: 'N' },
            explain: {
              vi: 'Đổi V = 100 cm³ = 0,0001 m³; d = 10 × 800 = 8000 N/m³ ⇒ F_A = d · V = 8000 × 0,0001 = 0,8 N.',
              en: 'Convert V = 100 cm³ = 0.0001 m³ and d = 10 × 800 = 8000 N/m³, giving F_A = 8000 × 0.0001 = 0.8 N.'
            },
            wrongFeedback: {
              vi: 'Nhớ đổi 100 cm³ = 0,0001 m³ (chia 1 000 000) trước khi nhân với d = 8000 N/m³.',
              en: 'Remember to convert 100 cm³ = 0.0001 m³ (divide by 1,000,000) before multiplying by d = 8000 N/m³.'
            }
          },
          {
            id: 'p8bu-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan tính F_A cho quả cầu V = 200 cm³ chìm trong nước (d = 10 000 N/m³) như sau: F_A = 10 000 × 200 = 2 000 000 N. Lan sai ở bước nào?',
              en: 'Lan calculates F_A for a 200 cm³ sphere in water (d = 10,000 N/m³) as F_A = 10,000 × 200 = 2,000,000 N. What is her mistake?'
            },
            explain: {
              vi: 'Lan quên đổi đơn vị V từ cm³ sang m³: 200 cm³ = 0,0002 m³, nên F_A đúng là 10 000 × 0,0002 = 2 N.',
              en: 'Lan forgot to convert cm³ to m³: 200 cm³ = 0.0002 m³, so the true F_A is 10,000 × 0.0002 = 2 N.'
            },
            options: [
              {
                text: { vi: 'Quên đổi 200 cm³ sang 0,0002 m³', en: 'Forgot to convert 200 cm³ to 0.0002 m³' },
                correct: true,
                feedback: { vi: 'Đúng! 1 m³ = 1 000 000 cm³, nên F_A đúng chỉ là 2 N.', en: 'Correct! 1 m³ = 1,000,000 cm³, so F_A is just 2 N.' }
              },
              {
                text: { vi: 'Phải lấy trọng lượng riêng chia cho thể tích thay vì nhân với nhau', en: 'Should divide specific weight by volume instead of multiplying' },
                feedback: { vi: 'Công thức F_A = d · V là phép nhân, lỗi nằm ở đơn vị của V.', en: 'F_A = d · V is multiplication; the error is the unit of V.' }
              },
              {
                text: { vi: 'Phải dùng trọng lượng riêng của quả cầu thay vì trọng lượng riêng của nước', en: 'Should use the sphere’s specific weight instead of water’s' },
                feedback: { vi: 'Trong F_A = d · V, d luôn là trọng lượng riêng của chất lỏng.', en: 'In F_A = d · V, d is always the liquid’s specific weight.' }
              },
              {
                text: { vi: 'Trọng lượng riêng của nước phải là 1000 N/m³ chứ không phải 10 000 N/m³', en: 'Water’s specific weight is 1000 N/m³, not 10,000 N/m³' },
                feedback: { vi: '1000 kg/m³ là khối lượng riêng D; trọng lượng riêng d = 10·D = 10 000 N/m³.', en: '1000 kg/m³ is density D; specific weight d = 10·D = 10,000 N/m³.' }
              }
            ]
          },
          {
            id: 'p8bu-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một con tàu chở hàng đang nổi trên sông (nước ngọt) đi ra biển (nước mặn có d lớn hơn). Phần thân tàu chìm trong nước sẽ thay đổi thế nào?',
              en: 'A floating cargo ship sails from a freshwater river into denser seawater. How does its submerged hull depth change?'
            },
            explain: {
              vi: 'Trọng lượng tàu P không đổi nên F_A = P = d · V_chìm không đổi. Khi d nước biển tăng, thể tích V_chìm giảm nên tàu nổi cao hơn một chút.',
              en: 'Ship weight P stays constant, so F_A = d · V_sub is unchanged. Larger seawater d means smaller V_sub, so the ship rides higher.'
            },
            options: [
              {
                text: { vi: 'Nổi cao hơn (phần chìm ít đi)', en: 'Rides higher (less hull submerged)' },
                correct: true,
                feedback: { vi: 'Đúng! d tăng nên chỉ cần V_chìm nhỏ hơn là đủ cân bằng trọng lượng P của tàu.', en: 'Right! Larger d means less submerged volume is needed to balance P.' }
              },
              {
                text: { vi: 'Chìm sâu hơn vì nước biển nặng hơn nên đè mạnh lên boong tàu', en: 'Sinks deeper because heavier seawater presses down on the deck' },
                feedback: { vi: 'Nước biển có d lớn hơn nên đẩy ngược từ dưới lên mạnh hơn trên mỗi m³ chìm.', en: 'Denser seawater pushes upward harder per cubic meter displaced.' }
              },
              {
                text: { vi: 'Giữ nguyên vạch mớn nước vì khối lượng hàng hoá trên tàu không hề thay đổi', en: 'Stays at the exact same waterline since cargo mass did not change' },
                feedback: { vi: 'P không đổi nhưng d chất lỏng tăng làm V_chìm giảm đi.', en: 'P is unchanged, yet larger liquid d reduces submerged volume.' }
              }
            ]
          },
          {
            id: 'p8bu-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Một viên đá nặng 5,4 N trong không khí. Khi nhúng chìm hoàn toàn vào nước, lực kế chỉ 3,4 N. Độ lớn lực đẩy Archimedes tác dụng lên viên đá bằng bao nhiêu N?',
              en: 'A stone weighs 5.4 N in air and reads 3.4 N when fully submerged in water. What is the buoyant force on the stone (in N)?'
            },
            answer: 2,
            tolerance: 0.01,
            unit: { vi: 'N', en: 'N' },
            explain: {
              vi: 'Lực đẩy Archimedes bằng độ giảm số chỉ lực kế: F_A = P − F₁ = 5,4 − 3,4 = 2 N.',
              en: 'Buoyant force equals the drop in scale reading: F_A = P − F₁ = 5.4 − 3.4 = 2 N.'
            },
            wrongFeedback: {
              vi: 'Tính hiệu số chỉ lực kế trong không khí và trong nước: F_A = P − F₁.',
              en: 'Subtract the submerged scale reading from the weight in air: F_A = P − F₁.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Giải thích các ứng dụng thực tế của lực đẩy Archimedes trên sông nước và bầu trời.',
          en: 'Explain real-world applications of Archimedes’ buoyant force in water and air.'
        },
        questions: [
          {
            id: 'p8bu-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao cùng một cục đất nặn 100 g: vo tròn thì chìm, còn nặn thành chiếc thuyền rỗng thì nổi?',
              en: 'Why does the same 100 g of modeling clay sink as a ball yet float when shaped into a hollow boat?'
            },
            explain: {
              vi: 'Trọng lượng P không đổi, nhưng hình thuyền rỗng chiếm chỗ thể tích nước V lớn hơn nhiều, tạo lực đẩy F_A đủ lớn để cân bằng P.',
              en: 'Weight P stays the same, but the hollow boat displaces a much larger volume V of water, increasing F_A enough to balance P.'
            },
            options: [
              {
                text: { vi: 'Hình thuyền chiếm chỗ nhiều nước hơn nên F_A tăng lên', en: 'The boat shape displaces more water, raising F_A' },
                correct: true,
                feedback: { vi: 'Đúng! Tăng thể tích phần rỗng là bí quyết giúp tàu thép nặng hàng nghìn tấn vẫn nổi.', en: 'Correct! Adding hollow volume is how huge steel ships float.' }
              },
              {
                text: { vi: 'Khi nặn mỏng ra, khối lượng của cục đất nặn giảm xuống còn một nửa', en: 'Flattening the clay cuts its mass in half' },
                feedback: { vi: 'Khối lượng 100 g không đổi, chỉ hình dạng và thể tích chiếm nước thay đổi.', en: 'The 100 g mass stays constant; displaced volume increases.' }
              },
              {
                text: { vi: 'Đất nặn hình thuyền làm trọng lượng riêng của nước trong chậu tăng gấp đôi', en: 'The boat shape doubles the water’s specific weight' },
                feedback: { vi: 'Nước vẫn có d = 10 000 N/m³; yếu tố thay đổi là thể tích V bị chiếm chỗ.', en: 'Water’s d stays 10,000 N/m³; displaced volume V changes.' }
              }
            ]
          },
          {
            id: 'p8bu-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Liên hệ sự nở vì nhiệt: vì sao đốt nóng không khí trong khinh khí cầu lại giúp nó bay lên trời?',
              en: 'Connecting thermal expansion: why does heating air inside a hot-air balloon make it rise?'
            },
            explain: {
              vi: 'Không khí nóng nở ra làm khối lượng riêng (và trọng lượng riêng) nhỏ hơn không khí lạnh xung quanh, nên lực đẩy Archimedes của không khí ngoài lớn hơn trọng lượng khinh khí cầu.',
              en: 'Hot air expands so its density drops below cooler outside air, making the upward buoyant force of surrounding air exceed total weight.'
            },
            options: [
              {
                text: { vi: 'Khí nóng nở ra làm D nhỏ hơn không khí ngoài nên F_A > P', en: 'Hot air expands, lowering density below outside air so F_A > P' },
                correct: true,
                feedback: { vi: 'Chính xác! Lực đẩy Archimedes cũng tác dụng trong chất khí.', en: 'Exactly! Archimedes’ buoyant force works in gases too.' }
              },
              {
                text: { vi: 'Ngọn lửa đẩy khinh khí cầu bay lên giống như động cơ tên lửa đẩy xuống đất', en: 'The flame blasts downward like a rocket engine' },
                feedback: { vi: 'Đầu đốt chỉ làm nóng khí bên trong để giảm khối lượng riêng, không tạo phản lực tên lửa.', en: 'The burner heats air to lower density rather than acting like a rocket.' }
              },
              {
                text: { vi: 'Khi nóng lên, trọng lực của Trái Đất không còn hút được vỏ vải khinh khí cầu', en: 'Heat switches off Earth’s gravity on the balloon fabric' },
                feedback: { vi: 'Trọng lực vẫn hút xuống, nhưng lực đẩy Archimedes của khí quyển lớn hơn P.', en: 'Gravity still pulls down, while upward buoyant force exceeds P.' }
              }
            ]
          },
          {
            id: 'p8bu-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Giải thích vì sao mặc áo phao xốp lại giúp người không biết bơi nổi đầu lên trên mặt nước.',
              en: 'Explain why wearing a foam life jacket keeps a non-swimmer’s head above water.'
            },
            explain: {
              vi: 'Áo phao bằng xốp có trọng lượng riêng rất nhỏ hơn nước nhưng có thể tích lớn, giúp tăng tổng lực đẩy Archimedes của hệ người + áo phao lớn hơn tổng trọng lượng.',
              en: 'Foam has much smaller specific weight than water yet large volume, increasing total buoyant force of person + vest above total weight.'
            },
            model: {
              vi: 'Xốp trong áo phao có trọng lượng riêng rất nhỏ so với nước nhưng chiếm thể tích đáng kể. Khi mặc áo phao, tổng thể tích chiếm chỗ trong nước tăng mạnh nên lực đẩy Archimedes F_A tăng lớn hơn tổng trọng lượng P của người và áo, giữ đầu người nổi trên mặt nước.',
              en: 'Life-jacket foam has much lower specific weight than water while adding large volume. Wearing it increases displaced water volume so upward buoyant force F_A exceeds total weight P, keeping the head above water.'
            },
            points: [
              { vi: 'Áo phao xốp có trọng lượng riêng rất nhỏ so với nước.', en: 'Foam has much smaller specific weight than water.' },
              { vi: 'Áo phao tăng thể tích chiếm nước nên tăng lực đẩy F_A.', en: 'The vest increases displaced volume V, boosting F_A.' },
              { vi: 'Tổng F_A lớn hơn tổng trọng lượng P giúp người nổi lên.', en: 'Total F_A exceeds total weight P, keeping the person afloat.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8bu-r1',
            front: { vi: 'Phương và chiều của lực đẩy Archimedes?', en: 'Direction of Archimedes’ buoyant force?' },
            back: { vi: 'Phương thẳng đứng, chiều từ dưới lên trên.', en: 'Vertical, pointing straight upward.' }
          },
          {
            id: 'p8bu-r2',
            front: { vi: 'Công thức tính độ lớn lực đẩy Archimedes?', en: 'Formula for buoyant force?' },
            back: { vi: 'F_A = d · V (d: trọng lượng riêng chất lỏng N/m³, V: thể tích phần chìm m³).', en: 'F_A = d · V (d: liquid specific weight in N/m³, V: submerged volume in m³).' }
          },
          {
            id: 'p8bu-r3',
            front: { vi: 'Cách đo nhanh F_A bằng lực kế?', en: 'Quick way to measure F_A with a spring scale?' },
            back: { vi: 'F_A = P − F₁ (trọng lượng trong không khí trừ số chỉ lực kế khi nhúng trong chất lỏng).', en: 'F_A = P − F₁ (weight in air minus scale reading when submerged).' }
          },
          {
            id: 'p8bu-r4',
            front: { vi: 'Điều kiện để vật nổi lên hay chìm xuống?', en: 'Condition for floating vs sinking?' },
            back: { vi: 'Nổi khi F_A > P (d_vật < d_lỏng); chìm khi F_A < P (d_vật > d_lỏng).', en: 'Floats when F_A > P (d_obj < d_liq); sinks when F_A < P (d_obj > d_liq).' }
          },
          {
            id: 'p8bu-r5',
            front: { vi: 'Quy đổi đơn vị thể tích từ cm³ sang m³?', en: 'How to convert cm³ to m³?' },
            back: { vi: '1 m³ = 1 000 000 cm³, nên chia cho 1 000 000 (vd: 100 cm³ = 0,0001 m³).', en: '1 m³ = 1,000,000 cm³, so divide by 1,000,000 (e.g., 100 cm³ = 0.0001 m³).' }
          },
          {
            id: 'p8bu-r6',
            front: { vi: 'Vì sao tàu thép nổi được trên mặt nước?', en: 'Why can a steel ship float on water?' },
            back: { vi: 'Thân tàu có khoang rỗng lớn nên chiếm chỗ lượng nước lớn, tạo F_A đủ cân bằng trọng lượng tàu.', en: 'Its hollow hull displaces a huge volume of water, creating enough F_A to balance its weight.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
