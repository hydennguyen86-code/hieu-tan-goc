/* Lesson: m8-quadrilaterals — Tứ giác. Hình thang cân (Toán 8 KNTT · Chương III Bài 10–11). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures!): 4 identical paper quad corners meeting around a point (360°) */
  var picHook = card([
    /* Four colored angle sectors meeting at center (106, 126) totaling 360° */
    '<path d="M106,126 L184,126 A78,78 0 0,1 128,201 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>',
    '<path d="M106,126 L128,201 A78,78 0 0,1 32,152 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>',
    '<path d="M106,126 L32,152 A78,78 0 0,1 82,52 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>',
    '<path d="M106,126 L82,52 A78,78 0 0,1 184,126 Z" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>',
    '<circle cx="106" cy="126" r="4" fill="#0f172a"/>',
    '<text x="142" y="164" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">∠A</text>',
    '<text x="82" y="178" text-anchor="middle" font-size="18" font-weight="700" fill="#166534">∠B</text>',
    '<text x="68" y="110" text-anchor="middle" font-size="18" font-weight="700" fill="#854d0e">∠C</text>',
    '<text x="136" y="100" text-anchor="middle" font-size="18" font-weight="700" fill="#991b1b">∠D</text>',

    '<rect x="200" y="18" width="188" height="218" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>',
    T(294, 48, ['Ghép 4 góc', 'Â, B̂, Ĉ, D̂'], 'Place A, B, C, D', { size: 18, weight: 700, fill: '#0f172a' }),
    T(294, 122, ['Khít thành', '1 vòng tròn'], 'One full turn', { size: 18, fill: '#334155' }),
    T(294, 198, 'Tổng = ?', 'Sum = ?', { size: 19, weight: 700, fill: '#dc2626' })
  ].join(''), 252);

  /* Chain 1: Split convex quadrilateral ABCD by diagonal BD into 2 triangles (180° + 180° = 360°) */
  var picSplit360 = card([
    /* Exact convex quad A(78,44) B(258,36) C(322,150) D(108,164) */
    '<polygon points="78,44 258,36 108,164" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2"/>',
    '<polygon points="258,36 322,150 108,164" fill="#dcfce7" fill-opacity="0.7" stroke="#15803d" stroke-width="2"/>',
    '<line x1="258" y1="36" x2="108" y2="164" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3"/>',
    '<text x="58" y="46" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="266" y="36" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="330" y="158" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="176" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    T(142, 82, '180°', 'ΔABD', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(238, 124, '180°', 'ΔCBD', { size: 18, weight: 700, fill: '#15803d' }),
    T(200, 206, ['Â + B̂ + Ĉ + D̂', '= 180° + 180° = 360°'], 'A + B + C + D = 360°', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 266);

  /* Chain 2: Exact isosceles trapezoid ABCD (AB // CD, AB=120, CD=220, h=100 → AD=BC=sqrt(50^2+100^2)=111.8, AC=BD=sqrt(170^2+100^2)=197.2) */
  var picIsoTrap = card([
    /* A(140,74), B(260,74), C(310,174), D(90,174) */
    '<polygon points="140,74 260,74 310,174 90,174" fill="#fef3c7" fill-opacity="0.75" stroke="#b45309" stroke-width="2"/>',
    /* Diagonals AC and BD */
    '<line x1="140" y1="74" x2="310" y2="174" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>',
    '<line x1="260" y1="74" x2="90" y2="174" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>',
    /* Equal leg tick marks on AD (mid 115,124) and BC (mid 285,124) */
    '<line x1="108" y1="120" x2="122" y2="128" stroke="#dc2626" stroke-width="2.6"/>',
    '<line x1="292" y1="120" x2="278" y2="128" stroke="#dc2626" stroke-width="2.6"/>',
    /* Equal base angle arcs at D(90,174) and C(310,174) */
    '<path d="M114,174 A24,24 0 0,0 101,152" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<path d="M286,174 A24,24 0 0,1 299,152" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="120" y="72" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="268" y="72" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="318" y="182" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="66" y="182" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    T(200, 30, 'AB // CD · D̂ = Ĉ', 'AB // CD · ∠D = ∠C', { size: 18, weight: 700, fill: '#166534' }),
    T(200, 212, 'AD = BC và AC = BD', 'Equal legs & diagonals', { size: 18, weight: 700, fill: '#1d4ed8' })
  ].join(''), 250);

  /* Chain 3: Counterexample — parallelogram (is a trapezoid with equal legs AD=BC, but NOT isosceles trapezoid: D̂ ≠ Ĉ, AC ≠ BD) */
  var picCounter = card([
    /* Parallelogram A(120,46), B(290,46), C(240,146), D(70,146): AD=BC=111.8, AB=CD=170 */
    '<polygon points="120,46 290,46 240,146 70,146" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2"/>',
    /* Tick marks showing AD = BC */
    '<line x1="88" y1="92" x2="102" y2="100" stroke="#991b1b" stroke-width="2.6"/>',
    '<line x1="258" y1="92" x2="272" y2="100" stroke="#991b1b" stroke-width="2.6"/>',
    '<text x="102" y="42" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="296" y="42" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="248" y="156" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="48" y="156" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="112" y="136" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">63°</text>',
    '<text x="212" y="136" text-anchor="middle" font-size="18" font-weight="700" fill="#b91c1c">117°</text>',
    T(200, 190, ['AD = BC nhưng D̂ ≠ Ĉ', '→ KHÔNG là hình thang cân'], 'AD = BC yet ∠D ≠ ∠C → NOT iso. trap.', { size: 18, weight: 700, fill: '#991b1b' })
  ].join(''), 252);

  /* Connect figure (m8qu-p5): Isosceles triangle ABC (AB=AC) cut by DE // BC → DECB is isosceles trapezoid (connects m7-isosceles) */
  var picConnect = card([
    /* Exact isosceles triangle: A(200,32), B(90,168), C(310,168); DE at y=92 → D(151.5,92), E(248.5,92) */
    '<polygon points="200,32 90,168 310,168" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>',
    '<polygon points="151.5,92 248.5,92 310,168 90,168" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="200" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="130" y="96" font-size="19" font-weight="700" fill="#1d4ed8">D</text>',
    '<text x="256" y="96" font-size="19" font-weight="700" fill="#1d4ed8">E</text>',
    '<text x="68" y="176" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="318" y="176" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    /* Equal base angle arcs at B and C */
    '<path d="M112,168 A22,22 0 0,0 104,151" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<path d="M288,168 A22,22 0 0,1 296,151" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    T(200, 206, ['ΔABC cân tại A · DE // BC', '⇒ DECB là hình thang cân'], 'Isosceles ΔABC · DE // BC ⇒ iso. trap.', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 268);

  var picSummary = card([
    '<rect x="12" y="12" width="376" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 38, 'Tứ giác lồi · 4 đỉnh, 2 chéo', 'Convex quad · 4 vertices, 2 diagonals', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 92, 'Â + B̂ + Ĉ + D̂ = 360°', 'Angle sum = 360°', { size: 18, weight: 700, fill: '#dc2626' }),

    '<rect x="12" y="138" width="376" height="118" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 164, 'Hình thang cân (AB // CD)', 'Isosceles trapezoid (AB // CD)', { size: 18, weight: 700, fill: '#b45309' }),
    T(200, 220, 'D̂ = Ĉ · AD = BC · AC = BD', 'Equal base angles, legs & diagonals', { size: 18, weight: 700, fill: '#15803d' })
  ].join(''), 268);

  root.KL.registerLesson({
    id: 'm8-quadrilaterals',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Vì sao tổng bốn góc mọi tứ giác luôn bằng 360°, và hai cạnh bên bằng nhau có đủ tạo hình thang cân không?',
      en: 'Why do the four angles of any quadrilateral sum to 360°, and are equal legs enough for an isosceles trapezoid?'
    },
    terms: [
      { vi: 'tứ giác lồi', en: 'convex quadrilateral' },
      { vi: 'đường chéo', en: 'diagonal' },
      { vi: 'hình thang cân', en: 'isosceles trapezoid' },
      { vi: 'hai góc kề một đáy', en: 'base angles' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tứ giác: góc và đường chéo', en: 'Quadrilaterals: angles and diagonals' }, url: 'https://www.youtube.com/watch?v=ouGQUeExsb0' },
      { kind: 'video', lang: 'vi', source: 'Ông giáo math', verified: '2026-12-17', title: { vi: 'Hình thang cân', en: 'Isosceles trapezoids' }, url: 'https://www.youtube.com/watch?v=sBwr7k9FkH4' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tứ giác', en: 'Lesson on quadrilaterals' }, url: 'https://www.youtube.com/watch?v=HVhFi6OO98A' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Interior angles of a quadrilateral sum to 360 degrees', en: 'Interior angles of a quadrilateral sum to 360 degrees' },
        url: 'https://www.youtube.com/results?search_query=angles+of+a+quadrilateral+sum+to+360+degrees'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Isosceles trapezoid properties and proofs', en: 'Isosceles trapezoid properties and proofs' },
        url: 'https://www.youtube.com/results?search_query=isosceles+trapezoid+properties+diagonals+geometry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'An cắt bốn tấm bìa tứ giác ABCD giống hệt nhau rồi ghép bốn góc Â, B̂, Ĉ, D̂ chụm chung một đỉnh trên mặt bàn.',
          en: 'An cuts four identical paper quadrilaterals ABCD and places angles A, B, C, and D together around one point on the table.'
        },
        prompt: {
          vi: 'Bốn góc ghép lại khít thành đúng một vòng tròn quanh điểm chung. Tổng Â + B̂ + Ĉ + D̂ bằng bao nhiêu?',
          en: 'The four angles fit snugly into one full turn around the point. What is the sum A + B + C + D?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bốn góc A, B, C, D của tứ giác ghép khít thành một vòng tròn quanh tâm',
            en: 'Four quadrilateral angles A, B, C, and D meeting in a full circle around a point'
          }
        },
        options: [
          { text: { vi: '180°, giống tổng ba góc trong một tam giác', en: '180°, same as the three angles of a triangle' } },
          { text: { vi: '270°, vì tứ giác luôn có ba góc vuông', en: '270°, because a quadrilateral has three right angles' } },
          { text: { vi: '360°', en: '360°' } },
          { text: { vi: 'Thay đổi tuỳ theo độ dài các cạnh tứ giác', en: 'Varies depending on the side lengths of the shape' } }
        ],
        answer: 2,
        reveal: {
          vi: 'Tổng các góc của mọi tứ giác lồi luôn bằng 360°, vì một đường chéo chia tứ giác thành đúng 2 tam giác (180° + 180°).',
          en: 'The angles of every convex quadrilateral always sum to 360°, because one diagonal splits it into 2 triangles (180° + 180°).'
        }
      },
      explore: {
        intro: {
          vi: 'Thử dịch đỉnh B ở chế độ tứ giác bất kì, rồi chuyển sang hình thang cân và phản ví dụ hình bình hành để so sánh góc và đường chéo.',
          en: 'Shift vertex B in general mode, then switch to isosceles trapezoid and the parallelogram counterexample to compare angles and diagonals.'
        },
        widget: 'm8-quadrilaterals/quad-explorer',
        tasks: [
          {
            id: 'sum360',
            text: { vi: 'Dịch đỉnh B ở chế độ tứ giác bất kì và kiểm tra tổng bốn góc vẫn bằng 360°.', en: 'Shift vertex B in general mode and verify the angle sum stays 360°.' },
            auto: true
          },
          {
            id: 'iso',
            text: { vi: 'Mở chế độ hình thang cân để quan sát AD = BC và AC = BD.', en: 'Open isosceles trapezoid mode to observe AD = BC and AC = BD.' },
            auto: true
          },
          {
            id: 'counter',
            text: { vi: 'Mở chế độ phản ví dụ hình bình hành để thấy AD = BC nhưng không là hình thang cân.', en: 'Open the parallelogram counterexample to see AD = BC yet not an isosceles trapezoid.' },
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
                  vi: 'Kẻ một đường chéo chia tứ giác lồi thành 2 tam giác, nên tổng bốn góc luôn bằng 180° + 180° = 360°.',
                  en: 'One diagonal splits a convex quadrilateral into 2 triangles, so its four angles always sum to 180° + 180° = 360°.'
                },
                svg: picSplit360,
                alt: { vi: 'Đường chéo BD chia tứ giác ABCD thành hai tam giác ABD và CBD', en: 'Diagonal BD splits quadrilateral ABCD into triangles ABD and CBD' }
              },
              {
                text: {
                  vi: 'Hình thang cân có hai góc kề đáy bằng nhau, nên hai cạnh bên và hai đường chéo bằng nhau.',
                  en: 'An isosceles trapezoid has parallel bases and equal base angles, giving equal legs and equal diagonals.'
                },
                svg: picIsoTrap,
                alt: { vi: 'Hình thang cân ABCD có AB // CD, góc D bằng góc C, cạnh bên AD = BC và đường chéo AC = BD', en: 'Isosceles trapezoid ABCD with AB // CD, ∠D = ∠C, AD = BC, and AC = BD' }
              },
              {
                text: {
                  vi: 'Hình thang chỉ có hai cạnh bên bằng nhau chưa chắc là hình thang cân (hình bình hành là phản ví dụ).',
                  en: 'A trapezoid with equal legs is not always an isosceles trapezoid (a parallelogram is a counterexample).'
                },
                svg: picCounter,
                alt: { vi: 'Phản ví dụ hình bình hành có AD = BC nhưng góc D = 63° khác góc C = 117°', en: 'Parallelogram counterexample with AD = BC yet ∠D = 63° ≠ ∠C = 117°' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Hai dấu hiệu nhận biết hình thang cân: (1) Hình thang có hai góc kề một đáy bằng nhau; (2) Hình thang có hai đường chéo bằng nhau. Ngoài ra, hai góc kề một cạnh bên của hình thang luôn bù nhau (tổng 180°).',
              en: 'Two tests for an isosceles trapezoid: (1) a trapezoid with equal base angles; (2) a trapezoid with equal diagonals. Also, angles along the same leg are supplementary (sum 180°).'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8qu-c1',
              type: 'mcq',
              kind: 'compute',
              prompt: {
                vi: 'Tứ giác MNPQ có M̂ = 105°, N̂ = 95°, P̂ = 70°. Số đo góc Q̂ bằng bao nhiêu?',
                en: 'Quadrilateral MNPQ has ∠M = 105°, ∠N = 95°, and ∠P = 70°. What is ∠Q?'
              },
              explain: {
                vi: 'Áp dụng định lí tổng các góc tứ giác bằng 360°: Q̂ = 360° − (105° + 95° + 70°) = 360° − 270° = 90°.',
                en: 'Using the 360° sum: ∠Q = 360° − (105° + 95° + 70°) = 360° − 270° = 90°.'
              },
              options: [
                {
                  text: { vi: '80°', en: '80°' },
                  feedback: { vi: 'Kiểm tra lại phép cộng: 105° + 95° + 70° = 270°, lấy 360° − 270° = 90°.', en: 'Check the sum: 105° + 95° + 70° = 270°, and 360° − 270° = 90°.' }
                },
                {
                  text: { vi: '90°', en: '90°' },
                  correct: true,
                  feedback: { vi: 'Chính xác! 360° − 270° = 90°.', en: 'Correct! 360° − 270° = 90°.' }
                },
                {
                  text: { vi: '100°', en: '100°' },
                  feedback: { vi: 'Nếu Q̂ = 100° thì tổng bốn góc thành 370°, vượt quá 360°.', en: 'If ∠Q = 100°, the four angles sum to 370°, exceeding 360°.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tứ giác lồi (tổng góc 360°) và hình thang cân (cạnh bên, đường chéo bằng nhau)', en: 'Summary of convex quadrilaterals (360° sum) and isosceles trapezoids' }
        },
        keyPoints: [
          {
            text: { vi: 'Tổng bốn góc mọi tứ giác lồi bằng 360°.', en: 'Four angles of any convex quadrilateral sum to 360°.' },
            svg: picSplit360,
            alt: { vi: 'Chia tứ giác thành hai tam giác', en: 'Split quad into two triangles' }
          },
          {
            text: { vi: 'Hình thang cân: hai góc kề đáy, cạnh bên, đường chéo bằng nhau.', en: 'Isosceles trapezoid: equal base angles, legs, and diagonals.' },
            svg: picIsoTrap,
            alt: { vi: 'Tính chất hình thang cân', en: 'Isosceles trapezoid properties' }
          },
          {
            text: { vi: 'Hình thang có hai cạnh bên bằng nhau chưa chắc cân.', en: 'Equal legs alone do not guarantee an isosceles trapezoid.' },
            svg: picCounter,
            alt: { vi: 'Phản ví dụ hình bình hành', en: 'Parallelogram counterexample' }
          }
        ],
        links: [
          {
            lesson: 'm7-congruent-triangles',
            note: {
              vi: 'Ôn lại các trường hợp bằng nhau của tam giác (c.g.c, g.c.g) dùng để chứng minh AD = BC và AC = BD.',
              en: 'Review triangle congruence (SAS, ASA) used to prove AD = BC and AC = BD.'
            }
          },
          {
            lesson: 'm7-isosceles',
            note: {
              vi: 'Ôn lại tam giác cân — cắt tam giác cân bằng đường thẳng song song đáy sẽ tạo ngay hình thang cân.',
              en: 'Review isosceles triangles — slicing one parallel to its base creates an isosceles trapezoid.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8qu-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho hình thang cân ABCD (AB // CD) có D̂ = 65°. Số đo góc Â và góc Ĉ lần lượt bằng bao nhiêu?',
              en: 'In isosceles trapezoid ABCD (AB // CD) with ∠D = 65°, what are ∠A and ∠C?'
            },
            explain: {
              vi: 'Vì hai góc kề đáy CD bằng nhau nên Ĉ = D̂ = 65°. Hai góc kề cạnh bên AD bù nhau nên Â = 180° − 65° = 115°.',
              en: 'Equal base angles give ∠C = ∠D = 65°. Supplementary leg angles give ∠A = 180° − 65° = 115°.'
            },
            options: [
              {
                text: { vi: 'Â = 115° và Ĉ = 65°', en: '∠A = 115° and ∠C = 65°' },
                correct: true,
                feedback: { vi: 'Đúng! Hai góc kề đáy bằng nhau (Ĉ = 65°), hai góc kề cạnh bên bù nhau (Â = 115°).', en: 'Correct! Base angles match (∠C = 65°) and leg angles sum to 180° (∠A = 115°).' }
              },
              {
                text: { vi: 'Â = 65° và Ĉ = 115°', en: '∠A = 65° and ∠C = 115°' },
                feedback: { vi: 'Góc Ĉ kề cùng đáy CD với góc D̂ nên Ĉ = 65°, còn Â kề cạnh bên AD nên bù với D̂.', en: '∠C shares base CD with ∠D so ∠C = 65°, while ∠A is supplementary to ∠D.' }
              },
              {
                text: { vi: 'Â = 125° và Ĉ = 65°', en: '∠A = 125° and ∠C = 65°' },
                feedback: { vi: 'Tính lại 180° − 65° = 115°, không phải 125°.', en: 'Recheck 180° − 65° = 115°, not 125°.' }
              }
            ]
          },
          {
            id: 'm8qu-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Minh khẳng định: “Cứ là hình thang có hai cạnh bên bằng nhau thì chắc chắn là hình thang cân.” Khẳng định này sai vì sao?',
              en: 'Minh claims: “Any trapezoid with two equal legs must be an isosceles trapezoid.” Why is this false?'
            },
            explain: {
              vi: 'Hình bình hành không có góc vuông vẫn là hình thang có hai cạnh bên bằng nhau (và hai đáy bằng nhau), nhưng hai góc kề đáy không bằng nhau nên không phải hình thang cân.',
              en: 'A non-rectangular parallelogram is a trapezoid with equal legs, yet its base angles are unequal so it is not an isosceles trapezoid.'
            },
            options: [
              {
                text: { vi: 'Vì hình bình hành có hai cạnh bên bằng nhau nhưng hai góc kề đáy khác nhau', en: 'A parallelogram has equal legs yet unequal base angles' },
                correct: true,
                feedback: { vi: 'Chuẩn! Cần điều kiện hai góc kề đáy bằng nhau hoặc hai đường chéo bằng nhau (hoặc hai đáy không bằng nhau kèm cạnh bên bằng nhau).', en: 'Spot on! You need equal base angles or equal diagonals.' }
              },
              {
                text: { vi: 'Vì hình thang cân không bao giờ có hai cạnh bên bằng nhau', en: 'Because an isosceles trapezoid never has equal legs' },
                feedback: { vi: 'Hình thang cân luôn có hai cạnh bên bằng nhau, nhưng chiều ngược lại mới cần cẩn thận.', en: 'Isosceles trapezoids always have equal legs; the converse is what fails.' }
              },
              {
                text: { vi: 'Vì hình thang không có hai cạnh đối song song với nhau', en: 'Because a trapezoid has no pair of parallel opposite sides' },
                feedback: { vi: 'Theo định nghĩa, hình thang luôn có ít nhất một cặp cạnh đối song song.', en: 'By definition, a trapezoid has a pair of parallel opposite sides.' }
              }
            ]
          },
          {
            id: 'm8qu-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu một tứ giác lồi có cả 4 góc đều là góc nhọn (< 90°), điều gì sẽ xảy ra với tổng bốn góc của nó?',
              en: 'If a convex quadrilateral had all 4 angles acute (< 90°), what would happen to its angle sum?'
            },
            explain: {
              vi: 'Nếu cả 4 góc đều nhỏ hơn 90° thì tổng của chúng nhỏ hơn 4 × 90° = 360°, mâu thuẫn với định lí tổng bốn góc bằng 360°; vậy một tứ giác có nhiều nhất 3 góc nhọn.',
              en: 'Four angles under 90° would sum to less than 360°, contradicting the 360° theorem; hence a quadrilateral has at most 3 acute angles.'
            },
            options: [
              {
                text: { vi: 'Tổng bốn góc nhỏ hơn 360°, mâu thuẫn định lí nên không tồn tại tứ giác như vậy', en: 'The sum would be under 360°, contradicting the theorem so it is impossible' },
                correct: true,
                feedback: { vi: 'Đúng! Do đó một tứ giác lồi có nhiều nhất 3 góc nhọn (và cũng nhiều nhất 3 góc tù).', en: 'Correct! So a convex quadrilateral can have at most 3 acute angles.' }
              },
              {
                text: { vi: 'Tổng bốn góc vẫn bằng 360° nếu kéo dài bốn cạnh ra thật lớn', en: 'The sum still reaches 360° if you make all four sides very long' },
                feedback: { vi: 'Độ dài cạnh không làm thay đổi số đo các góc.', en: 'Scaling side lengths does not change angle measures.' }
              },
              {
                text: { vi: 'Tứ giác đó tự biến thành hình thang cân có hai đường chéo bằng nhau', en: 'The quadrilateral automatically becomes an isosceles trapezoid' },
                feedback: { vi: 'Không tồn tại tứ giác lồi nào có cả 4 góc nhọn.', en: 'No convex quadrilateral can have four acute angles.' }
              }
            ]
          },
          {
            id: 'm8qu-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Ngoài định nghĩa (hai góc kề một đáy bằng nhau), dấu hiệu nào sau đây khẳng định một hình thang là hình thang cân?',
              en: 'Besides equal base angles, which test proves a trapezoid is an isosceles trapezoid?'
            },
            explain: {
              vi: 'Theo Định lí 3 SGK Toán 8 KNTT: nếu một hình thang có hai đường chéo bằng nhau thì hình thang đó là hình thang cân.',
              en: 'By the SGK theorem: a trapezoid with two equal diagonals is an isosceles trapezoid.'
            },
            options: [
              {
                text: { vi: 'Hình thang có hai đường chéo bằng nhau', en: 'A trapezoid with two equal diagonals' },
                correct: true,
                feedback: { vi: 'Chính xác! Hai đường chéo bằng nhau là dấu hiệu nhận biết hình thang cân.', en: 'Right! Equal diagonals guarantee an isosceles trapezoid.' }
              },
              {
                text: { vi: 'Hình thang có hai đường chéo cắt nhau tại một điểm bên trong hình', en: 'A trapezoid whose diagonals intersect inside the figure' },
                feedback: { vi: 'Mọi tứ giác lồi đều có hai đường chéo cắt nhau bên trong, kể cả hình thang thường.', en: 'Every convex quadrilateral has diagonals crossing inside.' }
              },
              {
                text: { vi: 'Hình thang có đáy nhỏ dài bằng đúng một nửa đáy lớn', en: 'A trapezoid whose top base is half the bottom base' },
                feedback: { vi: 'Tỉ lệ độ dài hai đáy không quyết định hai góc kề đáy có bằng nhau hay không.', en: 'The base ratio alone does not make base angles equal.' }
              }
            ]
          },
          {
            id: 'm8qu-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Tam giác ABC cân tại A, đường thẳng DE song song với BC tạo thành hình thang cân DECB',
                en: 'Isosceles triangle ABC with DE parallel to BC forming isosceles trapezoid DECB'
              }
            },
            prompt: {
              vi: 'Quan sát hình: ΔABC cân tại A, kẻ DE // BC (D ∈ AB, E ∈ AC). Vì sao tứ giác DECB là hình thang cân?',
              en: 'In the figure, ΔABC is isosceles at A with DE // BC. Why is quadrilateral DECB an isosceles trapezoid?'
            },
            explain: {
              vi: 'Vì DE // BC nên DECB là hình thang; lại có ΔABC cân tại A nên B̂ = Ĉ (hai góc kề đáy BC bằng nhau), suy ra DECB là hình thang cân.',
              en: 'DE // BC makes DECB a trapezoid, and isosceles ΔABC gives ∠B = ∠C (equal base angles), so DECB is an isosceles trapezoid.'
            },
            options: [
              {
                text: { vi: 'DE // BC nên DECB là hình thang, và ΔABC cân tại A cho B̂ = Ĉ', en: 'DE // BC makes it a trapezoid, and isosceles ΔABC gives ∠B = ∠C' },
                correct: true,
                feedback: { vi: 'Đúng! Ta dùng trực tiếp tính chất hai góc ở đáy bằng nhau của tam giác cân lớp 7.', en: 'Correct! This directly connects to Grade 7 isosceles triangles.' }
              },
              {
                text: { vi: 'Vì ba góc trong ΔADE có tổng bằng 360° nên hai cạnh bên bằng nhau', en: 'Because the three angles of ΔADE sum to 360°' },
                feedback: { vi: 'Tổng ba góc của tam giác bằng 180°, không phải 360°.', en: 'Triangle angles sum to 180°, not 360°.' }
              },
              {
                text: { vi: 'Vì DE luôn vuông góc với cả hai cạnh AB và AC của tam giác', en: 'Because DE is perpendicular to both AB and AC' },
                feedback: { vi: 'DE song song với BC chứ không vuông góc với AB và AC.', en: 'DE is parallel to BC, not perpendicular to AB and AC.' }
              }
            ]
          },
          {
            id: 'm8qu-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Hình thang cân ABCD (AB // CD) có đường chéo AC = 2x + 4 (cm) và BD = 18 cm. Giá trị của x là bao nhiêu?',
              en: 'Isosceles trapezoid ABCD (AB // CD) has diagonals AC = 2x + 4 (cm) and BD = 18 cm. What is x?'
            },
            explain: {
              vi: 'Trong hình thang cân, hai đường chéo bằng nhau (chứng minh từ ΔACD = ΔBDC theo c.g.c), nên 2x + 4 = 18, suy ra x = 7.',
              en: 'In an isosceles trapezoid, diagonals are equal (from ΔACD ≅ ΔBDC by SAS), so 2x + 4 = 18, giving x = 7.'
            },
            options: [
              {
                text: { vi: 'x = 9 (lấy một nửa của 18)', en: 'x = 9 (half of 18)' },
                feedback: { vi: 'Hai đường chéo bằng nhau nên 2x + 4 = 18; chưa trừ 4 trước khi chia.', en: 'The diagonals are equal so 2x + 4 = 18; you forgot to subtract 4 first.' }
              },
              {
                text: { vi: 'x = 7', en: 'x = 7' },
                correct: true,
                feedback: { vi: 'Chuẩn! AC = BD nên 2x + 4 = 18, x = 7.', en: 'Right! AC = BD so 2x + 4 = 18, x = 7.' }
              },
              {
                text: { vi: 'Không tính được vì chưa biết độ dài hai đáy AB và CD', en: 'Cannot be found without knowing bases AB and CD' },
                feedback: { vi: 'Không cần biết hai đáy: tính chất hình thang cân cho ngay AC = BD.', en: 'You do not need the bases; the property immediately gives BD = AC.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng tính chất tổng góc tứ giác và hình thang cân vào đo đạc thực tế.',
          en: 'Apply quadrilateral angle sums and isosceles trapezoids to practical checks.'
        },
        questions: [
          {
            id: 'm8qu-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Bác thợ mộc đóng khung cửa sổ hình thang (hai cạnh trên dưới song song). Bác chỉ có thước dây (không có thước đo góc). Bác kiểm tra khung có cân không bằng cách nào?',
              en: 'A carpenter builds a trapezoid window frame (top and bottom parallel) with only a tape measure and no protractor. How can he check if it is an isosceles trapezoid?'
            },
            explain: {
              vi: 'Theo dấu hiệu nhận biết, hình thang có hai đường chéo bằng nhau là hình thang cân. Bác thợ chỉ cần kéo thước dây đo hai đường chéo xem có bằng nhau không.',
              en: 'A trapezoid with equal diagonals is an isosceles trapezoid, so the carpenter simply measures both diagonals with the tape.'
            },
            options: [
              {
                text: { vi: 'Đo hai đường chéo của khung xem chúng có bằng nhau không', en: 'Measure both diagonals of the frame to see if they are equal' },
                correct: true,
                feedback: { vi: 'Chính xác! Đây là mẹo kiểm tra cực nhanh của thợ mộc dựa trên Định lí 3.', en: 'Correct! Measuring diagonals is a classic carpenter check based on the theorem.' }
              },
              {
                text: { vi: 'Chỉ đo tổng chu vi bốn cạnh rồi chia cho 4', en: 'Measure the total perimeter and divide by 4' },
                feedback: { vi: 'Chu vi không cho biết khung có cân đối hai bên hay không.', en: 'Perimeter alone does not tell whether the frame is symmetric.' }
              },
              {
                text: { vi: 'Chỉ đo độ dài đáy trên xem có ngắn hơn đáy dưới không', en: 'Only check whether the top base is shorter than the bottom base' },
                feedback: { vi: 'Hình thang lệch (không cân) vẫn có đáy trên ngắn hơn đáy dưới.', en: 'A skewed trapezoid can still have a shorter top base.' }
              }
            ]
          },
          {
            id: 'm8qu-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một mảnh vườn hình tứ giác lồi ABCD có ba góc đo được là Â = 95°, B̂ = 85°, Ĉ = 110°. Hãy tính góc D̂ và giải thích ngắn gọn vì sao tổng 4 góc tứ giác luôn bằng 360°.',
              en: 'A convex quadrilateral garden ABCD has ∠A = 95°, ∠B = 85°, and ∠C = 110°. Find ∠D and briefly explain why the four angles always sum to 360°.'
            },
            explain: {
              vi: 'D̂ = 360° − (95° + 85° + 110°) = 70°. Tổng 4 góc bằng 360° vì kẻ một đường chéo chia tứ giác thành 2 tam giác, mỗi tam giác có tổng góc 180°.',
              en: '∠D = 360° − (95° + 85° + 110°) = 70°. A diagonal splits any convex quadrilateral into 2 triangles of 180° each.'
            },
            model: {
              vi: 'Góc D̂ = 360° − (95° + 85° + 110°) = 360° − 290° = 70°. Tổng bốn góc luôn bằng 360° vì khi kẻ một đường chéo, tứ giác lồi được chia thành hai tam giác có tổng góc 180° + 180° = 360°.',
              en: '∠D = 360° − (95° + 85° + 110°) = 360° − 290° = 70°. The sum is always 360° because one diagonal splits any convex quadrilateral into two 180° triangles.'
            },
            points: [
              { vi: 'Tính đúng tổng ba góc đã biết: 95° + 85° + 110° = 290°.', en: 'Sum the three known angles: 95° + 85° + 110° = 290°.' },
              { vi: 'Tính đúng góc D̂ = 360° − 290° = 70°.', en: 'Compute ∠D = 360° − 290° = 70°.' },
              { vi: 'Giải thích nhờ kẻ 1 đường chéo chia tứ giác thành 2 tam giác (180° + 180° = 360°).', en: 'Explain via one diagonal splitting the quad into 2 triangles (180° + 180° = 360°).' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8qu-r1',
            front: { vi: 'Định lí tổng các góc của tứ giác lồi?', en: 'Angle-sum theorem for a convex quadrilateral?' },
            back: { vi: 'Tổng bốn góc bằng 360° (vì một đường chéo chia thành 2 tam giác: 180° + 180°).', en: 'Four angles sum to 360° (one diagonal splits it into two 180° triangles).' }
          },
          {
            id: 'm8qu-r2',
            front: { vi: 'Định nghĩa hình thang và hình thang cân?', en: 'Definitions of trapezoid and isosceles trapezoid?' },
            back: { vi: 'Hình thang có hai cạnh đối song song; hình thang cân là hình thang có hai góc kề một đáy bằng nhau.', en: 'A trapezoid has parallel bases; an isosceles trapezoid has equal base angles.' }
          },
          {
            id: 'm8qu-r3',
            front: { vi: 'Hai góc kề một cạnh bên của hình thang có quan hệ gì?', en: 'How are two angles along the same leg of a trapezoid related?' },
            back: { vi: 'Chúng bù nhau (có tổng bằng 180°).', en: 'They are supplementary (sum to 180°).' }
          },
          {
            id: 'm8qu-r4',
            front: { vi: 'Hai tính chất nổi bật của hình thang cân?', en: 'Two key properties of an isosceles trapezoid?' },
            back: { vi: 'Hai cạnh bên bằng nhau (AD = BC) và hai đường chéo bằng nhau (AC = BD).', en: 'Equal legs (AD = BC) and equal diagonals (AC = BD).' }
          },
          {
            id: 'm8qu-r5',
            front: { vi: 'Hai dấu hiệu nhận biết hình thang cân theo SGK?', en: 'Two SGK tests for an isosceles trapezoid?' },
            back: { vi: 'Hình thang có hai góc kề một đáy bằng nhau, HOẶC hình thang có hai đường chéo bằng nhau.', en: 'A trapezoid with equal base angles, OR a trapezoid with equal diagonals.' }
          },
          {
            id: 'm8qu-r6',
            front: { vi: 'Vì sao “hình thang có hai cạnh bên bằng nhau” chưa chắc cân?', en: 'Why does “equal legs” not guarantee an isosceles trapezoid?' },
            back: { vi: 'Phản ví dụ là hình bình hành (không có góc vuông): có hai cạnh bên bằng nhau nhưng hai góc kề đáy khác nhau.', en: 'Counterexample: a non-rectangular parallelogram has equal legs yet unequal base angles.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
