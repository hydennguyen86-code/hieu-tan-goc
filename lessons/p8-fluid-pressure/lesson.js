/* Lesson: p8-fluid-pressure — Áp suất chất lỏng. Áp suất khí quyển (KHTN 8 KNTT · Bài 16).
   Note: KHTN 8 KNTT teaches liquid pressure qualitatively by depth (no p = d·h formula),
   Pascal's principle (p1 = p2 => F2 = F1 * S2/S1), and atmospheric pressure & applications. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure: Tall water bottle with 3 holes strictly to scale.
     Water surface y = 44. Scale: 10 px = 1 cm depth.
     Holes at h = 5 cm (y=94), 10 cm (y=144), 15 cm (y=194).
     Horizontal jet reaches strictly 1:2:3 -> 30 px (x=194), 60 px (x=224), 90 px (x=254). */
  var picHook = card([
    '<rect x="44" y="24" width="120" height="200" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>',
    '<rect x="46" y="44" width="116" height="178" rx="6" fill="#bae6fd"/>',
    '<line x1="44" y1="44" x2="164" y2="44" stroke="#0284c7" stroke-width="2.5"/>',
    /* Hole 1: h = 5 cm (y = 94), jet reach = 30 px (164 -> 194) */
    '<circle class="jet-hole" cx="164" cy="94" r="4" fill="#0f172a"/>',
    '<path class="water-jet" d="M 164 94 Q 184 94 194 224" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>',
    /* Hole 2: h = 10 cm (y = 144), jet reach = 60 px (164 -> 224) */
    '<circle class="jet-hole" cx="164" cy="144" r="4" fill="#0f172a"/>',
    '<path class="water-jet" d="M 164 144 Q 204 144 224 224" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>',
    /* Hole 3: h = 15 cm (y = 194), jet reach = 90 px (164 -> 254) */
    '<circle class="jet-hole" cx="164" cy="194" r="4" fill="#0f172a"/>',
    '<path class="water-jet" d="M 164 194 Q 234 194 254 224" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>',
    /* Floor baseline */
    '<line x1="24" y1="224" x2="376" y2="224" stroke="#475569" stroke-width="2"/>',
    /* Depth labels inside water (pure measurements) */
    '<text x="104" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#0c4a6e">A: 5 cm</text>',
    '<text x="104" y="149" text-anchor="middle" font-size="16" font-weight="700" fill="#0c4a6e">B: 10 cm</text>',
    '<text x="104" y="199" text-anchor="middle" font-size="16" font-weight="700" fill="#0c4a6e">C: 15 cm</text>',
    /* Bilingual title on right */
    T(316, 78, 'Càng sâu,', 'Deeper hole,', { size: 18, weight: 700, fill: '#0f172a' }),
    T(316, 134, 'tia nước càng xa', 'farther water jet', { size: 18, weight: 700, fill: '#0284c7' })
  ].join(''), 250);

  /* Why chain 1: Liquid pressure acts in all directions & increases with depth */
  var picAllDir = card([
    '<rect x="30" y="20" width="340" height="196" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<line x1="30" y1="44" x2="370" y2="44" stroke="#0284c7" stroke-width="2"/>',
    '<rect x="134" y="96" width="132" height="64" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>',
    /* Left, right, top, bottom inward arrows */
    '<line x1="80" y1="128" x2="128" y2="128" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="132,128 120,121 120,135" fill="#dc2626"/>',
    '<line x1="320" y1="128" x2="272" y2="128" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="268,128 280,121 280,135" fill="#dc2626"/>',
    '<line x1="200" y1="54" x2="200" y2="90" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="200,94 193,82 207,82" fill="#dc2626"/>',
    '<line x1="200" y1="204" x2="200" y2="166" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="200,162 193,174 207,174" fill="#dc2626"/>',
    T(200, 122, 'Mọi phương', 'All directions', { size: 16, weight: 700, fill: '#0f172a' })
  ].join(''), 230);

  /* Why chain 2: Pascal Hydraulic Press strictly to 1:4 scale!
     Small piston width = 26 px (x=58..84), large piston width = 104 px (x=236..340) -> 104 / 26 = 4.0.
     Force arrows: F1 shaft = 16 px (y=58..74), F2 shaft = 64 px (y=124..60) -> 64 / 16 = 4.0. */
  var picPascal = card([
    /* U-tube fluid */
    '<path d="M 58 106 L 58 202 L 340 202 L 340 138 L 236 138 L 236 172 L 84 172 L 84 106 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>',
    /* Small piston (width 26) */
    '<rect class="piston-small" x="58" y="92" width="26" height="14" fill="#475569"/>',
    /* Large piston (width 104 = 4 * 26) */
    '<rect class="piston-large" x="236" y="124" width="104" height="14" fill="#1e293b"/>',
    /* Force arrow F1 = 100 N (shaft 16 px: 66 -> 82) */
    '<line class="force-f1" x1="71" y1="66" x2="71" y2="82" stroke="#0284c7" stroke-width="4"/>',
    '<polygon points="71,90 64,78 78,78" fill="#0284c7"/>',
    '<text x="71" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#0284c7">F₁ = 100 N</text>',
    /* Force arrow F2 = 400 N (shaft 64 px: 120 -> 56) */
    '<line class="force-f2" x1="288" y1="120" x2="288" y2="56" stroke="#dc2626" stroke-width="4"/>',
    '<polygon points="288,46 280,60 296,60" fill="#dc2626"/>',
    '<text x="288" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">F₂ = 400 N</text>',
    /* Area labels */
    '<text x="71" y="226" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">S₁ = 20 cm²</text>',
    '<text x="288" y="226" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">S₂ = 80 cm²</text>',
    /* Equal pressure note */
    '<text x="160" y="193" text-anchor="middle" font-size="15" font-weight="700" fill="#0369a1">p₁ = p₂</text>'
  ].join(''), 246);

  /* Why chain 3: Atmospheric pressure holding inverted cup + suction cup */
  var picAtm = card([
    /* Left: inverted cup of water */
    '<rect x="44" y="36" width="104" height="106" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>',
    '<rect x="34" y="142" width="124" height="10" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>',
    '<line x1="66" y1="194" x2="66" y2="158" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="66,154 60,164 72,164" fill="#dc2626"/>',
    '<line x1="96" y1="194" x2="96" y2="158" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="96,154 90,164 102,164" fill="#dc2626"/>',
    '<line x1="126" y1="194" x2="126" y2="158" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="126,154 120,164 132,164" fill="#dc2626"/>',
    T(96, 212, 'Khí quyển đỡ nước', 'Air holds water up', { size: 16, weight: 700, fill: '#0f172a' }),
    /* Right: suction cup on glass wall */
    '<rect x="218" y="26" width="14" height="164" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>',
    '<path d="M 232 68 Q 272 68 272 108 Q 272 148 232 148 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>',
    '<line x1="332" y1="88" x2="280" y2="88" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="274,88 286,81 286,95" fill="#dc2626"/>',
    '<line x1="332" y1="128" x2="280" y2="128" stroke="#dc2626" stroke-width="3.5"/>',
    '<polygon points="274,128 286,121 286,135" fill="#dc2626"/>',
    T(306, 212, 'Khí quyển ép giác mút', 'Air presses cup tight', { size: 16, weight: 700, fill: '#0f172a' })
  ].join(''), 256);

  /* Summary figure */
  var picSummary = card([
    '<rect x="8" y="18" width="122" height="196" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<text x="69" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="#0369a1">↓ h → ↑ p</text>',
    T(69, 98, 'Mọi phương', 'All directions', { size: 14, weight: 700, fill: '#0f172a' }),
    T(69, 154, 'Sâu → lớn hơn', 'Deeper → larger', { size: 13, fill: '#334155' }),

    '<rect x="139" y="18" width="122" height="196" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
    '<text x="200" y="54" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">F₁/S₁ = F₂/S₂</text>',
    T(200, 98, 'Nguyên lí Pascal', 'Pascal’s law', { size: 14, weight: 700, fill: '#0f172a' }),
    T(200, 154, 'Truyền nguyên vẹn', 'Transmits intact', { size: 13, fill: '#334155' }),

    '<rect x="270" y="18" width="122" height="196" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>',
    T(331, 46, 'Khí quyển', 'Atmosphere', { size: 16, weight: 800, fill: '#15803d' }),
    T(331, 98, 'Bao quanh', 'Air presses', { size: 14, weight: 700, fill: '#0f172a' }),
    T(331, 154, 'mọi phương', 'everywhere', { size: 13, fill: '#334155' })
  ].join(''), 232);

  /* Connect practice figure: linking p8-pressure (p = F/S) with Pascal hydraulic lift.
     Pistons drawn strictly 1:5 scale: S1 = 10 cm² (width 18 px), S2 = 50 cm² (width 90 px). */
  var picConnect = card([
    '<path d="M 60 96 L 60 184 L 336 184 L 336 122 L 246 122 L 246 156 L 78 156 L 78 96 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>',
    '<rect class="connect-s1" x="60" y="84" width="18" height="12" fill="#475569"/>',
    '<rect class="connect-s2" x="246" y="110" width="90" height="12" fill="#1e293b"/>',
    '<text x="69" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">F₁ = 60 N</text>',
    '<text x="291" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">F₂ = ? N</text>',
    '<text x="69" y="208" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">S₁ = 10 cm²</text>',
    '<text x="291" y="208" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">S₂ = 50 cm²</text>',
    T(162, 174, 'p = F / S', 'p = F / S', { size: 15, weight: 700, fill: '#1e40af' })
  ].join(''), 234);

  KL.registerLesson({
    id: 'p8-fluid-pressure',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao lặn càng sâu tai càng ù, và máy nén thuỷ lực dùng lực nhỏ nâng được cả ô tô?',
      en: 'Why do ears pop deeper underwater, and how does a small push lift a whole car?'
    },
    terms: [
      { vi: 'áp suất chất lỏng', en: 'liquid pressure' },
      { vi: 'nguyên lí Pascal', en: 'Pascal’s principle' },
      { vi: 'áp suất khí quyển', en: 'atmospheric pressure' },
      { vi: 'vòi tai', en: 'Eustachian tube' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tự học khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Thí nghiệm áp suất chất lỏng', en: 'Liquid pressure experiments' }, url: 'https://www.youtube.com/watch?v=NYFNhKcZvWw' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Áp suất chất lỏng và khí quyển', en: 'Liquid and atmospheric pressure' }, url: 'https://www.youtube.com/watch?v=Cc6pN3lPMGo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng áp suất chất lỏng', en: 'Lesson on liquid pressure' }, url: 'https://www.youtube.com/watch?v=362--Aoq2Hk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Fluid Pressure and Pascal’s Principle explained',
          en: 'Fluid Pressure and Pascal’s Principle explained'
        },
        url: 'https://www.youtube.com/results?search_query=fluid+pressure+pascal+principle+middle+school+physics'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Atmospheric Pressure and Why Ears Pop',
          en: 'Atmospheric Pressure and Why Ears Pop'
        },
        url: 'https://www.youtube.com/results?search_query=atmospheric+pressure+why+ears+pop+physics'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khoét ba lỗ nhỏ giống nhau A, B, C ở độ sâu 5 cm, 10 cm và 15 cm trên thành một chai nước đầy.',
          en: 'Three identical holes A, B, and C are punched at depths of 5 cm, 10 cm, and 15 cm in a full water bottle.'
        },
        prompt: {
          vi: 'Vì sao tia nước từ lỗ C ở dưới cùng phun xa nhất?',
          en: 'Why does the water jet from the lowest hole C shoot the farthest?'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Chai nước có 3 lỗ ở độ sâu 5 cm, 10 cm và 15 cm phun tia nước xa dần theo tỉ lệ', en: 'Water bottle with three holes at 5 cm, 10 cm, and 15 cm depths shooting jets proportionally farther' }
        },
        options: [
          { text: { vi: 'Lỗ C ở sâu nhất nên áp suất nước lớn nhất', en: 'Hole C is deepest, so water pressure is greatest' } },
          { text: { vi: 'Lỗ C gần mặt bàn hơn nên không khí hút mạnh hơn', en: 'Hole C is closer to the table, so air pulls harder' } },
          { text: { vi: 'Nước ở đáy chai chảy chậm hơn nhưng nặng hơn nên bay xa', en: 'Bottom water moves slower yet heavier so it flies farther' } },
          { text: { vi: 'Ba lỗ phun như nhau nếu chai đặt thẳng đứng trên bàn', en: 'All three jets shoot equally far on a flat table' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Chất lỏng gây áp suất theo mọi phương và càng sâu thì áp suất càng lớn, nên nước ở lỗ C bị đẩy ra mạnh nhất.',
          en: 'A liquid presses in all directions, and pressure increases with depth, pushing water out of hole C most strongly.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo thanh độ sâu để xem mũi tên áp suất nước tác dụng lên thợ lặn và thử nâng lực bằng máy nén thuỷ lực.',
          en: 'Drag the dive-depth slider to see water pressure arrows grow, and test force multiplication on the hydraulic press.'
        },
        widget: 'p8-fluid-pressure/diver-depth',
        tasks: [
          {
            id: 'deep',
            text: { vi: 'Lặn xuống ít nhất 12 m để thấy mũi tên áp suất lớn dần.', en: 'Dive to at least 12 m to watch pressure arrows grow.' },
            auto: true
          },
          {
            id: 'ear',
            text: { vi: 'Đổi độ sâu một bước từ 6 m trở lên để kích hoạt cảnh báo ù tai.', en: 'Jump depth by at least 6 m at once to trigger the ear-pop alert.' },
            auto: true
          },
          {
            id: 'pascal',
            text: { vi: 'Chọn pit-tông lớn S₂ từ 80 cm² trở lên để nâng lực đạt ít nhất 400 N.', en: 'Pick S₂ of 80 cm² or more to reach at least 400 N.' },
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
                  vi: 'Chất lỏng gây áp suất theo mọi phương; vật càng sâu, áp suất chất lỏng càng lớn.',
                  en: 'Liquids exert pressure in all directions; deeper objects feel greater liquid pressure.'
                },
                svg: picAllDir,
                alt: { vi: 'Vật chìm trong nước chịu mũi tên áp suất hướng vào từ cả 4 phía', en: 'Submerged object with inward pressure arrows on all four sides' }
              },
              {
                text: {
                  vi: 'Theo nguyên lí Pascal, áp suất truyền nguyên vẹn nên pit-tông lớn hơn k lần tạo lực lớn gấp k lần.',
                  en: 'By Pascal’s principle, pressure transmits intact, so a k-times wider piston yields k times the force.'
                },
                svg: picPascal,
                alt: { vi: 'Máy nén thuỷ lực vẽ tỉ lệ 1:4 với 100 N trên 20 cm² tạo ra 400 N trên 80 cm²', en: 'Hydraulic press scaled 1:4 showing 100 N on 20 cm² producing 400 N on 80 cm²' }
              },
              {
                text: {
                  vi: 'Khí quyển bao quanh Trái Đất cũng gây áp suất theo mọi phương lên mọi vật.',
                  en: 'Earth’s atmosphere also exerts pressure in all directions on every object.'
                },
                svg: picAtm,
                alt: { vi: 'Cốc nước úp ngược được khí quyển đỡ và giác mút bám chặt vào kính', en: 'Inverted water cup held by upward air pressure and suction cup pressed to glass' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Nhiều bạn tưởng chất lỏng chỉ nén xuống đáy bình như vật rắn. Thực ra màng cao su bịt lỗ ở thành bình cũng lõm vào vì chất lỏng đẩy theo mọi phương.',
              en: 'Many think liquids press only downward like solids. In fact, a rubber membrane on a side hole bends inward because liquids press in all directions.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8fp-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Ở cùng độ sâu trong nước, màng cao su đặt nghiêng và đặt thẳng đứng biến dạng thế nào?',
                en: 'At the same depth in water, how do tilted and vertical membranes bend?'
              },
              explain: {
                vi: 'Tại một độ sâu nhất định trong cùng chất lỏng, áp suất theo mọi phương đều như nhau.',
                en: 'At a fixed depth in the same liquid, pressure is equal in all directions.'
              },
              options: [
                {
                  text: { vi: 'Biến dạng như nhau', en: 'They bend equally' },
                  correct: true,
                  feedback: { vi: 'Đúng! Áp suất chất lỏng ở cùng độ sâu bằng nhau theo mọi phương.', en: 'Correct! Liquid pressure at equal depth is the same in all directions.' }
                },
                {
                  text: { vi: 'Màng thẳng đứng lõm mạnh hơn nhiều vì nước đập ngang mạnh hơn', en: 'The vertical membrane bends much more from sideways flow' },
                  feedback: { vi: 'Trong nước đứng yên, áp suất không phụ thuộc hướng đặt màng.', en: 'In still water, pressure does not depend on membrane tilt.' }
                },
                {
                  text: { vi: 'Màng nghiêng không biến dạng vì trọng lực chỉ hướng thẳng xuống', en: 'The tilted membrane stays flat because gravity points straight down' },
                  feedback: { vi: 'Khác với vật rắn, chất lỏng truyền áp suất theo mọi phương.', en: 'Unlike solids, liquids press in every direction.' }
                }
              ]
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8fp-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vì sao khi máy bay hạ cánh nhanh, tai ta thường có tiếng ù hoặc lục cục?',
                en: 'Why do ears pop when an airplane descends quickly?'
              },
              explain: {
                vi: 'Áp suất không khí bên ngoài tăng nhanh hơn tốc độ cân bằng qua vòi tai, đẩy màng nhĩ lõm vào trong.',
                en: 'Outside air pressure rises faster than the Eustachian tube can equalize it, pushing the eardrum inward.'
              },
              options: [
                {
                  text: { vi: 'Áp suất ngoài đổi đột ngột, vòi tai chưa kịp cân bằng hai bên màng nhĩ', en: 'Outside pressure shifts fast before the Eustachian tube equalizes the eardrum' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Nuốt hoặc ngáp giúp mở vòi tai để cân bằng lại áp suất.', en: 'Exactly! Swallowing or yawning opens the tube to equalize pressure.' }
                },
                {
                  text: { vi: 'Động cơ máy bay làm không khí trong khoang mất hoàn toàn áp suất khí quyển', en: 'The engines remove all atmospheric pressure inside the cabin' },
                  feedback: { vi: 'Khoang máy bay vẫn có không khí, chỉ là áp suất thay đổi nhanh theo độ cao.', en: 'The cabin still has air; pressure simply changes rapidly with altitude.' }
                },
                {
                  text: { vi: 'Trọng lực tác dụng lên màng nhĩ tăng gấp đôi khi máy bay hạ độ cao', en: 'Gravity on the eardrum doubles during descent' },
                  feedback: { vi: 'Nguyên nhân là chênh lệch áp suất không khí hai bên màng nhĩ.', en: 'The cause is air pressure difference across the eardrum.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba khung tóm tắt: áp suất chất lỏng, nguyên lí Pascal và áp suất khí quyển', en: 'Three summary panels: liquid pressure, Pascal’s principle, and atmospheric pressure' }
        },
        keyPoints: [
          {
            text: { vi: 'Chất lỏng gây áp suất mọi phương, càng sâu càng lớn.', en: 'Liquids press in all directions, increasing with depth.' },
            svg: picAllDir,
            alt: { vi: 'Mũi tên áp suất chất lỏng theo mọi phương', en: 'All-direction liquid pressure arrows' }
          },
          {
            text: { vi: 'Nguyên lí Pascal: áp suất truyền nguyên vẹn mọi hướng.', en: 'Pascal’s law: pressure transmits undiminished everywhere.' },
            svg: picPascal,
            alt: { vi: 'Máy nén thuỷ lực vẽ theo tỉ lệ 1:4', en: 'Pascal hydraulic press scaled 1:4' }
          },
          {
            text: { vi: 'Khí quyển gây áp suất mọi phương lên mọi vật.', en: 'The atmosphere presses in all directions on everything.' },
            svg: picAtm,
            alt: { vi: 'Thí nghiệm áp suất khí quyển và giác mút', en: 'Atmospheric pressure examples' }
          }
        ],
        links: [
          {
            lesson: 'p8-pressure',
            note: {
              vi: 'Áp suất p = F/S từ bài trước giúp tính lực nâng ở máy nén thuỷ lực khi p₁ = p₂.',
              en: 'The formula p = F/S lets you compute hydraulic lift force when p₁ = p₂.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Khối lượng riêng của chất lỏng quyết định mức độ nặng của cột chất lỏng phía trên.',
              en: 'A liquid’s density determines how heavy the liquid column above a point is.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8fp-p1',
            type: 'numeric',
            kind: 'connect',
            prompt: {
              vi: 'Liên hệ công thức p = F/S: máy nén thuỷ lực có S₁ = 10 cm², S₂ = 50 cm². Tác dụng F₁ = 60 N lên pit-tông nhỏ thì lực nâng F₂ bằng bao nhiêu N?',
              en: 'Connecting p = F/S: a hydraulic press has S₁ = 10 cm² and S₂ = 50 cm². Pushing with F₁ = 60 N gives what output force F₂ (in N)?'
            },
            figure: {
              svg: picConnect,
              alt: { vi: 'Máy nén thuỷ lực tỉ lệ 1:5 với S1 = 10 cm², S2 = 50 cm² và F1 = 60 N', en: 'Hydraulic press drawn to 1:5 scale with S1 = 10 cm², S2 = 50 cm², F1 = 60 N' }
            },
            answer: 300,
            tolerance: 0,
            unit: { vi: 'N', en: 'N' },
            explain: {
              vi: 'Áp suất truyền nguyên vẹn: p₁ = p₂ ⇒ F₂ = F₁ × (S₂ / S₁) = 60 × (50 / 10) = 300 N.',
              en: 'Equal pressure gives F₂ = F₁ × (S₂ / S₁) = 60 × (50 / 10) = 300 N.'
            },
            wrongFeedback: {
              vi: 'Dùng nguyên lí Pascal: F₁/S₁ = F₂/S₂, nên F₂ gấp S₂/S₁ = 5 lần F₁.',
              en: 'Use Pascal’s principle: F₁/S₁ = F₂/S₂, so F₂ is S₂/S₁ = 5 times F₁.'
            }
          },
          {
            id: 'p8fp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam nói: "Khi ấn giác mút vào kính, keo trong giác mút hút nó dính chặt vào tường." Lỗi sai ở đâu?',
              en: 'Nam says: "A suction cup sticks to glass because sticky glue inside pulls it." What is the error?'
            },
            explain: {
              vi: 'Không có keo hay lực hút từ chân không; không khí bị đẩy ra ngoài làm áp suất trong nhỏ hơn áp suất khí quyển bên ngoài nên khí quyển ép chặt giác mút vào kính.',
              en: 'There is no glue; pushing air out lowers inside pressure below outside atmospheric pressure, which presses the cup against the glass.'
            },
            options: [
              {
                text: { vi: 'Khí quyển ngoài có áp suất lớn hơn nên ép chặt giác mút', en: 'Higher outside air pressure pushes the cup tightly onto the glass' },
                correct: true,
                feedback: { vi: 'Đúng! Chênh lệch áp suất khí quyển mới là lực giữ giác mút.', en: 'Right! The atmospheric pressure difference holds the cup.' }
              },
              {
                text: { vi: 'Thật ra giác mút chỉ dính được nhờ lực từ trường của tấm kính phẳng', en: 'Actually the cup sticks only due to glass magnetism' },
                feedback: { vi: 'Thuỷ tinh không có từ tính; lực giữ đến từ áp suất khí quyển.', en: 'Glass is not magnetic; atmospheric pressure holds it.' }
              },
              {
                text: { vi: 'Không khí bên trong giác mút nóng lên và giãn nở làm nó dính chặt vào tường', en: 'Air inside heats up and expands to glue it to the wall' },
                feedback: { vi: 'Ấn giác mút làm giảm lượng khí bên trong để hạ áp suất trong.', en: 'Pressing expels air to lower the inside pressure.' }
              },
              {
                text: { vi: 'Giác mút dính chặt vì áp suất chất lỏng trong kính đẩy ngược lại', en: 'Liquid pressure inside the glass pushes it back' },
                feedback: { vi: 'Kính là vật rắn, không có áp suất chất lỏng ở đây.', en: 'Glass is solid; atmospheric air pressure is what pushes.' }
              }
            ]
          },
          {
            id: 'p8fp-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì xảy ra nếu bịt kín lỗ thông khí nhỏ trên nắp bình lọc nước đang mở vòi?',
              en: 'What happens if you seal the tiny air vent on top of a water dispenser while the tap is open?'
            },
            explain: {
              vi: 'Khi một ít nước chảy ra, áp suất khí phía trên mặt nước giảm nhỏ hơn áp suất khí quyển ở đầu vòi, nên nước chảy chậm dần rồi ngừng.',
              en: 'As a little water leaves, air pressure above the water drops below outside air pressure at the tap, so flow slows and stops.'
            },
            options: [
              {
                text: { vi: 'Nước chảy chậm dần rồi ngừng chảy', en: 'Water slows down and stops flowing' },
                correct: true,
                feedback: { vi: 'Đúng! Không khí không vào được nên áp suất trên mặt nước giảm thấp hơn khí quyển ngoài.', en: 'Correct! Without air entering, pressure above the water drops below outside air pressure.' }
              },
              {
                text: { vi: 'Nước phun mạnh gấp đôi vì không khí bên trong không thoát ra ngoài được', en: 'Water shoots twice as fast because trapped air cannot escape' },
                feedback: { vi: 'Thể tích phần khí tăng lên khi nước chảy ra nên áp suất khí trong bình giảm, không tăng.', en: 'Air volume expands as water leaves, lowering inside pressure.' }
              },
              {
                text: { vi: 'Nước vẫn chảy bình thường với tốc độ không đổi cho đến khi cạn bình', en: 'Water keeps flowing at the same speed until completely empty' },
                feedback: { vi: 'Không có khí quyển đẩy từ trên xuống, áp suất ngoài ở đầu vòi sẽ chặn nước lại.', en: 'Without outside air pushing from above, air at the tap holds water back.' }
              },
              {
                text: { vi: 'Nước bị hút ngược lên trên nắp bình ngay lập tức', en: 'Water gets sucked straight up to the lid immediately' },
                feedback: { vi: 'Nước chỉ dừng chảy khi áp suất cân bằng, không tự bay lên nắp.', en: 'Flow stops at balance rather than jumping to the lid.' }
              }
            ]
          },
          {
            id: 'p8fp-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Vì sao đập thuỷ điện luôn được xây chân đập dày hơn nhiều so với mặt đập phía trên?',
              en: 'Why is a hydroelectric dam built much thicker at the bottom than at the top?'
            },
            explain: {
              vi: 'Càng xuống sâu trong lòng hồ chứa, áp suất nước tác dụng lên thành đập càng lớn, nên chân đập phải dày hơn để chịu lực đẩy lớn.',
              en: 'Water pressure against the dam increases with depth, so the base must be thicker to withstand the much greater push.'
            },
            options: [
              {
                text: { vi: 'Càng sâu, áp suất nước lên thành đập càng lớn', en: 'Water pressure against the dam grows with depth' },
                correct: true,
                feedback: { vi: 'Chính xác! Áp suất lớn nhất nằm ở chân đập sâu nhất.', en: 'Exactly! The greatest pressure acts on the deepest base.' }
              },
              {
                text: { vi: 'Gió thổi ở chân đập mạnh hơn nhiều so với trên đỉnh đập nên cần xây dày', en: 'Wind blows much harder at the bottom than at the top' },
                feedback: { vi: 'Lực chính tác dụng lên chân đập là áp suất của cột nước sâu.', en: 'The main force at the base is deep water pressure.' }
              },
              {
                text: { vi: 'Nước ở đáy hồ lạnh hơn và cứng như đá nên dễ làm nứt mặt đập', en: 'Bottom water freezes solid like rock and cracks the wall' },
                feedback: { vi: 'Nước vẫn ở thể lỏng; vấn đề là áp suất tăng theo độ sâu.', en: 'Water stays liquid; pressure increases with depth.' }
              }
            ]
          },
          {
            id: 'p8fp-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Trong thí nghiệm nguyên lí Pascal, pit-tông (1) có tiết diện gấp 2 lần pit-tông (2). Đặt 6 quả nặng giống nhau lên pit-tông (1) thì cần bao nhiêu quả nặng lên pit-tông (2) để cân bằng?',
              en: 'In a Pascal lab, piston (1) has twice the area of piston (2). Putting 6 identical weights on piston (1) requires how many weights on piston (2) to balance?'
            },
            answer: 3,
            tolerance: 0,
            unit: { vi: 'quả nặng', en: 'weights' },
            explain: {
              vi: 'Để p₁ = p₂ với S₁ = 2·S₂ thì F₁ = 2·F₂ ⇒ số quả nặng bên (2) là 6 / 2 = 3.',
              en: 'For p₁ = p₂ with S₁ = 2·S₂, F₁ = 2·F₂, so piston (2) needs 6 / 2 = 3 weights.'
            },
            wrongFeedback: {
              vi: 'Pit-tông (2) nhỏ bằng một nửa pit-tông (1), nên chỉ cần một nửa số quả nặng để giữ cùng áp suất.',
              en: 'Piston (2) has half the area of piston (1), so it needs half as many weights for equal pressure.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng áp suất chất lỏng và áp suất khí quyển để giải thích các thiết bị quen thuộc.',
          en: 'Apply liquid and atmospheric pressure to explain everyday devices.'
        },
        questions: [
          {
            id: 'p8fp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi bấm cần bơm của bình xịt tưới cây, vì sao nước lại phun mạnh ra khỏi vòi?',
              en: 'When you pump a garden sprayer bottle, why does water spray out forcefully?'
            },
            explain: {
              vi: 'Bơm nén thêm không khí vào bình làm áp suất khí trên mặt nước lớn hơn áp suất khí quyển bên ngoài, đẩy nước lên ống và phun ra vòi.',
              en: 'Pumping compresses air above the water so inside pressure exceeds outside atmospheric pressure, forcing water up the tube.'
            },
            options: [
              {
                text: { vi: 'Khí trong bình bị nén có áp suất lớn hơn khí quyển ngoài nên đẩy nước lên', en: 'Compressed air inside exceeds outside pressure and pushes water up' },
                correct: true,
                feedback: { vi: 'Đúng! Chênh lệch áp suất khí đẩy nước chạy qua vòi phun.', en: 'Correct! The air pressure difference drives water out.' }
              },
              {
                text: { vi: 'Vòi xịt tạo ra lực hút nam châm kéo các phân tử nước bay lên cao', en: 'The nozzle creates magnetic pull lifting water molecules upward' },
                feedback: { vi: 'Nước bị đẩy lên bởi áp suất khí nén trong bình, không phải từ lực.', en: 'Compressed air pressure pushes water up, not magnetism.' }
              },
              {
                text: { vi: 'Nước trong bình nóng lên đột ngột và sôi bốc hơi phun ra ngoài', en: 'Water suddenly boils and shoots out as steam' },
                feedback: { vi: 'Nước vẫn ở nhiệt độ thường; bơm chỉ tăng áp suất không khí trong bình.', en: 'Water stays cool; pumping raises air pressure inside.' }
              }
            ]
          },
          {
            id: 'p8fp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Tại sao tàu đệm khí (hovercraft) có thể chạy êm trên cả mặt nước lẫn bãi cát bằng phẳng?',
              en: 'Why can a hovercraft glide smoothly over both water and flat sand?'
            },
            explain: {
              vi: 'Quạt mạnh bơm không khí xuống gầm tạo lớp đệm khí áp suất cao nâng thân tàu lên khỏi bề mặt, giảm ma sát rất nhiều.',
              en: 'Fans pump air underneath to form a high-pressure air cushion that lifts the hull and greatly reduces friction.'
            },
            options: [
              {
                text: { vi: 'Đệm khí áp suất cao dưới gầm nâng tàu lên, giảm ma sát', en: 'A high-pressure air cushion lifts the hull and cuts friction' },
                correct: true,
                feedback: { vi: 'Đúng! Nhờ lớp đệm khí nâng lên, tàu lướt nhẹ trên nhiều địa hình phẳng.', en: 'Right! The air cushion lifts the craft over flat surfaces.' }
              },
              {
                text: { vi: 'Tàu có bánh xe thép khổng lồ giấu bên dưới nên không bị ảnh hưởng bởi nước', en: 'Giant hidden steel wheels ignore water and sand' },
                feedback: { vi: 'Tàu đệm khí nâng bằng áp suất khí, không dùng bánh xe thép.', en: 'Hovercrafts lift on air pressure rather than steel wheels.' }
              },
              {
                text: { vi: 'Áp suất khí quyển phía trên thân tàu bằng 0 nên tàu tự bay lơ lửng', en: 'Air pressure above the craft drops to zero so it floats' },
                feedback: { vi: 'Khí quyển vẫn ép từ trên xuống; quạt phải bơm khí tạo áp suất lớn hơn dưới gầm.', en: 'Air still presses from above; fans create higher pressure underneath.' }
              }
            ]
          },
          {
            id: 'p8fp-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Khi đi cáp treo lên đỉnh núi cao, em bị ù tai. Hãy giải thích nguyên nhân và nêu một cách đơn giản giúp hết ù tai.',
              en: 'Your ears pop while riding a cable car up a tall mountain. Explain why and name one simple way to relieve it.'
            },
            explain: {
              vi: 'Lên cao nhanh làm áp suất không khí ngoài giảm nhanh hơn trong tai giữa, đẩy màng nhĩ phồng ra; nuốt nước bọt hoặc ngáp giúp mở vòi tai để cân bằng áp suất.',
              en: 'Rising quickly drops outside air pressure below middle-ear pressure, bulging the eardrum; swallowing or yawning opens the Eustachian tube.'
            },
            model: {
              vi: 'Khi lên núi cao nhanh, áp suất khí quyển bên ngoài giảm xuống nhỏ hơn áp suất khí trong tai giữa vì vòi tai chưa kịp cân bằng. Màng nhĩ bị đẩy ra ngoài gây ù tai. Ta chỉ cần nuốt nước bọt hoặc ngáp để mở rộng vòi tai cho áp suất hai bên cân bằng lại.',
              en: 'Going up quickly lowers outside air pressure below middle-ear pressure before the Eustachian tube adjusts, pushing the eardrum outward. Swallowing or yawning opens the tube so pressure equalizes.'
            },
            points: [
              { vi: 'Lên cao làm áp suất khí quyển bên ngoài giảm nhanh.', en: 'Higher altitude lowers outside atmospheric pressure rapidly.' },
              { vi: 'Vòi tai chưa kịp cân bằng nên màng nhĩ bị chênh lệch áp suất đẩy.', en: 'Unbalanced pressure across the eardrum causes ear popping.' },
              { vi: 'Nuốt nước bọt hoặc ngáp để mở vòi tai cân bằng áp suất.', en: 'Swallow or yawn to open the Eustachian tube and equalize.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8fp-r1',
            front: { vi: 'Phương tác dụng của áp suất chất lỏng?', en: 'In which direction does liquid pressure act?' },
            back: { vi: 'Tác dụng theo mọi phương lên đáy bình, thành bình và các vật ở trong lòng nó.', en: 'In all directions on the base, walls, and submerged objects.' }
          },
          {
            id: 'p8fp-r2',
            front: { vi: 'Áp suất chất lỏng phụ thuộc độ sâu thế nào?', en: 'How does liquid pressure depend on depth?' },
            back: { vi: 'Vật càng ở sâu trong lòng chất lỏng thì chịu áp suất chất lỏng càng lớn.', en: 'The deeper an object is in a liquid, the greater the liquid pressure.' }
          },
          {
            id: 'p8fp-r3',
            front: { vi: 'Phát biểu nguyên lí Pascal?', en: 'State Pascal’s principle.' },
            back: { vi: 'Áp suất tác dụng vào chất lỏng được chất lỏng truyền đi nguyên vẹn theo mọi hướng.', en: 'Pressure applied to a liquid is transmitted undiminished in all directions.' }
          },
          {
            id: 'p8fp-r4',
            front: { vi: 'Công thức lực ở máy nén thuỷ lực?', en: 'Hydraulic press force relation?' },
            back: { vi: 'p₁ = p₂ ⇒ F₁/S₁ = F₂/S₂ ⇒ F₂ = F₁ × (S₂/S₁).', en: 'p₁ = p₂ ⇒ F₁/S₁ = F₂/S₂ ⇒ F₂ = F₁ × (S₂/S₁).' }
          },
          {
            id: 'p8fp-r5',
            front: { vi: 'Vì sao cốc đầy nước đậy tấm nylon úp ngược không đổ?', en: 'Why doesn’t an inverted full cup with a flat cover spill?' },
            back: { vi: 'Áp suất khí quyển tác dụng từ dưới lên đẩy giữ tấm nylon lại.', en: 'Upward atmospheric pressure holds the cover in place.' }
          },
          {
            id: 'p8fp-r6',
            front: { vi: 'Vai trò của vòi tai đối với màng nhĩ?', en: 'What does the Eustachian tube do for the eardrum?' },
            back: { vi: 'Cân bằng áp suất không khí hai bên màng nhĩ; nuốt hoặc ngáp giúp mở vòi tai.', en: 'Equalizes air pressure across the eardrum; swallowing or yawning opens it.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
