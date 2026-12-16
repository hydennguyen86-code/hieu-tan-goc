/* Lesson: m8-midline — Đường trung bình của tam giác (Toán 8 KNTT · Chương IV Bài 16). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): measuring distance BC across a pond.
   * Exact coords: A(200,24), B(62,168), C(338,168); midpoints D(131,96), E(269,96). */
  var picHook = card([
    '<ellipse cx="200" cy="138" rx="84" ry="24" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>',
    '<polygon points="200,24 62,168 338,168" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="131" y1="96" x2="269" y2="96" stroke="#0f766e" stroke-width="3"/>',
    '<circle cx="200" cy="24" r="4" fill="#1d4ed8"/>',
    '<circle cx="131" cy="96" r="4.5" fill="#0f766e"/>',
    '<circle cx="269" cy="96" r="4.5" fill="#0f766e"/>',
    '<circle cx="62" cy="168" r="4" fill="#1d4ed8"/>',
    '<circle cx="338" cy="168" r="4" fill="#1d4ed8"/>',
    '<text x="194" y="19" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="106" y="100" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    '<text x="276" y="100" font-size="19" font-weight="700" fill="#0f766e">E</text>',
    '<text x="40" y="176" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="344" y="176" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="200" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">DE = 18 m</text>',
    T(200, 134, 'Hồ nước (BC = ?)', 'Pond (BC = ?)', { size: 18, weight: 700, fill: '#0369a1' }),
    T(200, 212, 'D, E là trung điểm của AB, AC', 'D, E are midpoints of AB, AC', { size: 18, fill: '#334155' })
  ].join(''), 252);

  /* Chain 1: Midline (two midpoints) vs Median (vertex to midpoint). */
  var picDef = card([
    /* Left: Midline DE on A(98,38), B(32,158), C(164,158) => D(65,98), E(131,98) */
    '<polygon points="98,38 32,158 164,158" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="65" y1="98" x2="131" y2="98" stroke="#0f766e" stroke-width="3.2"/>',
    '<circle cx="65" cy="98" r="4" fill="#0f766e"/><circle cx="131" cy="98" r="4" fill="#0f766e"/>',
    '<text x="92" y="30" font-size="18" font-weight="700" fill="#0f172a">A</text>',
    '<text x="42" y="102" font-size="18" font-weight="700" fill="#0f766e">D</text>',
    '<text x="138" y="102" font-size="18" font-weight="700" fill="#0f766e">E</text>',
    T(98, 192, ['✓ Đường trung bình', 'nối 2 trung điểm'], 'Midline: 2 midpoints', { size: 18, weight: 700, fill: '#0f766e' }),

    '<line x1="200" y1="14" x2="200" y2="246" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',

    /* Right: Median AM on A(302,38), B(236,158), C(368,158) => M(302,158) */
    '<polygon points="302,38 236,158 368,158" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.2"/>',
    '<line x1="302" y1="38" x2="302" y2="158" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 3"/>',
    '<circle cx="302" cy="158" r="4" fill="#dc2626"/>',
    '<text x="296" y="30" font-size="18" font-weight="700" fill="#0f172a">A</text>',
    '<text x="310" y="152" font-size="18" font-weight="700" fill="#dc2626">M</text>',
    T(302, 192, ['✗ Đường trung tuyến', 'nối đỉnh – trung điểm'], 'Median: vertex to mid', { size: 18, weight: 700, fill: '#dc2626' })
  ].join(''), 256);

  /* Chain 2: Proof of DE // BC and DE = 1/2 BC via parallelogram DEMB.
   * A(156,24), B(56,164), C(344,164); D(106,94), E(250,94), M(200,164).
   * Check parallelogram DEMB: D->E = (144,0), B->M = (144,0); D->B = (-50,70), E->M = (-50,70). Exact! */
  var picProof = card([
    '<polygon points="156,24 56,164 344,164" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polygon points="106,94 250,94 200,164 56,164" fill="#dbeafe" fill-opacity="0.55" stroke="none"/>',
    '<line x1="106" y1="94" x2="250" y2="94" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="250" y1="94" x2="200" y2="164" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="5 3"/>',
    '<circle cx="106" cy="94" r="4" fill="#0f766e"/>',
    '<circle cx="250" cy="94" r="4" fill="#0f766e"/>',
    '<circle cx="200" cy="164" r="4" fill="#7c3aed"/>',
    '<text x="150" y="19" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="34" y="172" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="350" y="172" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="82" y="98" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    '<text x="258" y="96" font-size="19" font-weight="700" fill="#0f766e">E</text>',
    '<text x="194" y="184" font-size="19" font-weight="700" fill="#7c3aed">M</text>',
    T(200, 210, ['DEMB là hình bình hành', '⇒ DE = BM = 1/2 BC'], 'Parallelogram DEMB ⇒ DE = BM = 1/2 BC', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 264);

  /* Chain 3: Converse note — through midpoint D of AB and parallel to BC => hits midpoint E of AC.
   * A(174,24), B(60,164), C(340,164); D(117,94), E(257,94). */
  var picConverse = card([
    '<polygon points="174,24 60,164 340,164" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="88" y1="94" x2="294" y2="94" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="140" y1="54" x2="152" y2="62" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="82" y1="124" x2="94" y2="132" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="210" y1="55" x2="222" y2="63" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="214" y1="60" x2="226" y2="68" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="292" y1="125" x2="304" y2="133" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="296" y1="130" x2="308" y2="138" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="168" y="19" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="38" y="172" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="346" y="172" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="92" y="88" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    '<text x="266" y="88" font-size="19" font-weight="700" fill="#15803d">E</text>',
    T(200, 198, ['Qua trung điểm D và // BC', '⇒ E là trung điểm AC'], 'Through midpoint D and // BC ⇒ AE = EC', { size: 18, weight: 700, fill: '#0f766e' })
  ].join(''), 256);

  /* Connect figure (m8ml-p6): Varignon parallelogram MNPQ inside quad ABCD.
   * A(76,60), B(236,28), C(344,128), D(132,164).
   * Midpoints: M(156,44), N(290,78), P(238,146), Q(104,112).
   * Check: M->N = (134,34), Q->P = (134,34) => exact parallelogram! */
  var picConnect = card([
    '<polygon points="76,60 236,28 344,128 132,164" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>',
    '<line x1="76" y1="60" x2="344" y2="128" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>',
    '<polygon points="156,44 290,78 238,146 104,112" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<text x="56" y="64" font-size="18" font-weight="700" fill="#0f172a">A</text>',
    '<text x="234" y="22" font-size="18" font-weight="700" fill="#0f172a">B</text>',
    '<text x="350" y="134" font-size="18" font-weight="700" fill="#0f172a">C</text>',
    '<text x="116" y="178" font-size="18" font-weight="700" fill="#0f172a">D</text>',
    '<text x="148" y="38" font-size="18" font-weight="700" fill="#1d4ed8">M</text>',
    '<text x="298" y="80" font-size="18" font-weight="700" fill="#1d4ed8">N</text>',
    '<text x="242" y="166" font-size="18" font-weight="700" fill="#1d4ed8">P</text>',
    '<text x="82" y="122" font-size="18" font-weight="700" fill="#1d4ed8">Q</text>',
    T(200, 206, ['MN // AC, QP // AC và bằng 1/2 AC', '⇒ MNPQ là hình bình hành'], 'MN and QP both // and 1/2 AC ⇒ parallelogram', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 264);

  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 34, 'Định nghĩa đường trung bình', 'Midline definition', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 76, 'Nối trung điểm 2 cạnh (có 3 đường)', 'Joins 2 midpoints (3 per triangle)', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 136, 'Tính chất cốt lõi', 'Core theorem', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 178, 'DE // BC và DE = 1/2 BC', 'Parallel to & half the third side', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Chú ý nhận biết trung điểm', 'Midpoint test', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 280, 'Qua trung điểm, // cạnh 2 ⇒ trung điểm 3', 'Midpoint + parallel ⇒ hits midpoint', { size: 18, fill: '#1e293b' })
  ].join(''), 316);

  root.KL.registerLesson({
    id: 'm8-midline',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Nối trung điểm hai cạnh tam giác: vì sao đoạn thẳng đó luôn song song và bằng đúng một nửa cạnh thứ ba?',
      en: 'Connect the midpoints of two triangle sides: why is that segment always parallel to and half the third side?'
    },
    terms: [
      { vi: 'đường trung bình của tam giác', en: 'midline (midsegment) of a triangle' },
      { vi: 'trung điểm', en: 'midpoint' },
      { vi: 'đường trung tuyến', en: 'median' },
      { vi: 'hình bình hành', en: 'parallelogram' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đường trung bình của tam giác', en: 'The midline of a triangle' }, url: 'https://www.youtube.com/watch?v=gS54fCk9X0c' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Giải bài đường trung bình', en: 'Midline exercises' }, url: 'https://www.youtube.com/watch?v=Q64u4NrbXjs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Định nghĩa đường trung bình', en: 'Defining the midline' }, url: 'https://www.youtube.com/watch?v=z-SL3A9yKP4' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Triangle midsegment theorem proof and examples', en: 'Triangle midsegment theorem proof and examples' },
        url: 'https://www.youtube.com/results?search_query=triangle+midsegment+theorem+proof+and+examples'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Midsegment vs median of a triangle', en: 'Midsegment vs median of a triangle' },
        url: 'https://www.youtube.com/results?search_query=midsegment+vs+median+of+a+triangle'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Hai cây cầu nhỏ ở B và C nằm hai bên một hồ nước. Em đứng tại điểm A trên bãi cỏ, đo tới trung điểm D của AB và trung điểm E của AC rồi đo được đoạn DE = 18 m.',
          en: 'Two spots B and C sit across a pond. Standing at A on dry ground, you mark midpoints D of AB and E of AC and measure DE = 18 m.'
        },
        prompt: {
          vi: 'Không cần chèo thuyền qua hồ, em tính khoảng cách BC bằng bao nhiêu mét?',
          en: 'Without crossing the pond, what is the distance BC?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Đo khoảng cách BC qua hồ nước bằng đường trung bình DE = 18 m của tam giác ABC',
            en: 'Measuring distance BC across a pond using midline DE = 18 m of triangle ABC'
          }
        },
        options: [
          { text: { vi: '18 m vì DE và BC cùng nằm trong tam giác ABC', en: '18 m because DE and BC are in the same triangle' } },
          { text: { vi: '36 m vì DE nối hai trung điểm nên bằng đúng một nửa BC', en: '36 m because DE joins two midpoints and equals half of BC' } },
          { text: { vi: '27 m vì BC chỉ lớn hơn DE gấp rưỡi', en: '27 m because BC is 1.5 times as long as DE' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Đúng là 36 m! Đoạn DE nối trung điểm hai cạnh AB và AC (đường trung bình) luôn song song và bằng đúng một nửa BC, nên BC = 2 × 18 = 36 m.',
          en: 'It is 36 m! Segment DE joining midpoints of AB and AC (a midline) is always parallel to and half of BC, so BC = 2 × 18 = 36 m.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo đỉnh A sang trái, sang phải hoặc lên xuống để xem đường trung bình DE thay đổi ra sao, rồi bật thêm đường trung tuyến AM để so sánh.',
          en: 'Drag vertex A horizontally and vertically to watch midline DE, then toggle median AM to compare.'
        },
        widget: 'm8-midline/midline-drag',
        tasks: [
          {
            id: 'move-x',
            text: { vi: 'Kéo đỉnh A sang trái hoặc sang phải và kiểm tra tỉ số DE / BC vẫn giữ đúng 0,50.', en: 'Move vertex A left or right and check that DE / BC stays 0.50.' },
            auto: true
          },
          {
            id: 'move-y',
            text: { vi: 'Nâng hoặc hạ đỉnh A để thấy độ dài DE không hề phụ thuộc chiều cao tam giác.', en: 'Raise or lower vertex A to see DE does not depend on triangle height.' },
            auto: true
          },
          {
            id: 'median',
            text: { vi: 'Bật "Hiện thêm trung tuyến AM" để phân biệt đường trung bình với đường trung tuyến.', en: 'Toggle "Show median AM" to distinguish a midline from a median.' },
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
                  vi: 'Đường trung bình nối trung điểm hai cạnh tam giác (khác đường trung tuyến nối đỉnh với trung điểm cạnh đối).',
                  en: 'A midline joins midpoints of two sides (unlike a median, which joins a vertex to the opposite midpoint).'
                },
                svg: picDef,
                alt: { vi: 'Phân biệt đường trung bình DE nối hai trung điểm với đường trung tuyến AM nối đỉnh và trung điểm', en: 'Comparing midline DE joining two midpoints with median AM from vertex to midpoint' }
              },
              {
                text: {
                  vi: 'Vì AD/AB = AE/AC = 1/2 nên DE // BC (Thalès đảo). Hình bình hành DEMB cho DE = BM = 1/2 BC.',
                  en: 'AD/AB = AE/AC = 1/2 gives DE // BC (converse Thales). Parallelogram DEMB gives DE = BM = 1/2 BC.'
                },
                svg: picProof,
                alt: { vi: 'Chứng minh DE song song BC và DE bằng nửa BC nhờ hình bình hành DEMB', en: 'Proof that DE is parallel to BC and DE equals half of BC via parallelogram DEMB' }
              },
              {
                text: {
                  vi: 'Chú ý: đường thẳng đi qua trung điểm một cạnh và song song cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.',
                  en: 'Note: a line through one midpoint parallel to a second side bisects the third side.'
                },
                svg: picConverse,
                alt: { vi: 'Đường thẳng qua trung điểm D của AB và song song BC đi qua trung điểm E của AC', en: 'Line through midpoint D of AB parallel to BC meets AC at its midpoint E' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Đừng nhầm: đường trung bình nối hai trung điểm (mỗi tam giác có 3 đường trung bình), còn đường trung tuyến nối một đỉnh với trung điểm cạnh đối diện. Và DE = 1/2 BC, không phải bằng BC.',
              en: 'Do not confuse them: a midline joins two midpoints (3 per triangle), while a median joins a vertex to the opposite midpoint. Also DE = 1/2 BC, not equal to BC.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8ml-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cho tam giác ABC có M là trung điểm AB và N là trung điểm AC. Khẳng định nào sau đây đúng?',
                en: 'In triangle ABC, M is the midpoint of AB and N is the midpoint of AC. Which statement is true?'
              },
              explain: {
                vi: 'MN là đường trung bình của tam giác ABC ứng với cạnh BC nên MN // BC và MN = 1/2 BC.',
                en: 'MN is the midline opposite BC, so MN // BC and MN = 1/2 BC.'
              },
              options: [
                {
                  text: { vi: 'MN // BC và MN = 1/2 BC', en: 'MN // BC and MN = 1/2 BC' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Đó là hai tính chất song song và bằng nửa cạnh thứ ba của đường trung bình.', en: 'Correct! Those are the two core properties of a triangle midline.' }
                },
                {
                  text: { vi: 'MN // BC và MN = BC', en: 'MN // BC and MN = BC' },
                  feedback: { vi: 'MN chỉ dài bằng một nửa cạnh BC, không bằng cả cạnh BC.', en: 'MN is half as long as BC, not equal to BC.' }
                },
                {
                  text: { vi: 'MN vuông góc với BC tại trung điểm BC', en: 'MN is perpendicular to BC at its midpoint' },
                  feedback: { vi: 'MN song song với BC nên không cắt và không vuông góc với BC.', en: 'MN is parallel to BC, so it neither meets nor is perpendicular to BC.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt định nghĩa, tính chất và chú ý về đường trung bình của tam giác', en: 'Summary of triangle midline definition, theorem, and midpoint note' }
        },
        keyPoints: [
          {
            text: { vi: 'Đường trung bình nối hai trung điểm (khác trung tuyến).', en: 'A midline joins two midpoints (different from a median).' },
            svg: picDef,
            alt: { vi: 'Phân biệt đường trung bình và trung tuyến', en: 'Midline vs median' }
          },
          {
            text: { vi: 'Đường trung bình song song và bằng một nửa cạnh thứ ba.', en: 'A midline is parallel to and half the third side.' },
            svg: picProof,
            alt: { vi: 'Tính chất đường trung bình', en: 'Midline theorem' }
          },
          {
            text: { vi: 'Qua trung điểm 1 cạnh, song song cạnh 2 ⇒ trung điểm cạnh 3.', en: 'Through 1 midpoint, parallel to side 2 ⇒ midpoint of side 3.' },
            svg: picConverse,
            alt: { vi: 'Nhận biết trung điểm nhờ đường song song', en: 'Midpoint note' }
          }
        ],
        links: [
          {
            lesson: 'm8-thales',
            note: {
              vi: 'Định lí Thalès đảo và hệ quả với tỉ số 1/2 chứng minh trực tiếp tính chất đường trung bình.',
              en: 'Converse Thales and its corollary with ratio 1/2 directly prove the midline theorem.'
            }
          },
          {
            lesson: 'm8-parallelogram',
            note: {
              vi: 'Ghép hai đường trung bình của cùng đường chéo tạo ngay hình bình hành (bài toán Varignon).',
              en: 'Pairing two midlines sharing a diagonal immediately proves a parallelogram (Varignon).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8ml-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có D, E lần lượt là trung điểm của AB, AC. Biết BC = 24 cm, độ dài đường trung bình DE bằng bao nhiêu?',
              en: 'In triangle ABC, D and E are the midpoints of AB and AC. If BC = 24 cm, what is the length of midline DE?'
            },
            explain: {
              vi: 'DE là đường trung bình của tam giác ABC nên DE = BC : 2 = 24 : 2 = 12 cm.',
              en: 'DE is a midline of triangle ABC, so DE = BC / 2 = 24 / 2 = 12 cm.'
            },
            options: [
              {
                text: { vi: '12 cm', en: '12 cm' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Đường trung bình bằng đúng một nửa cạnh thứ ba: 24 : 2 = 12 cm.', en: 'Right! The midline is half the third side: 24 / 2 = 12 cm.' }
              },
              {
                text: { vi: '24 cm', en: '24 cm' },
                feedback: { vi: '24 cm là cả cạnh BC; đường trung bình DE chỉ bằng nửa cạnh đó.', en: '24 cm is the full side BC; midline DE is half as long.' }
              },
              {
                text: { vi: '48 cm', en: '48 cm' },
                feedback: { vi: 'Em đã nhân đôi thay vì chia đôi cạnh BC.', en: 'You doubled BC instead of halving it.' }
              }
            ]
          },
          {
            id: 'm8ml-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho tam giác nhọn ABC có M là trung điểm BC và BC = 16 cm. Lan nói: "AM là đường trung bình nên AM = 8 cm." Lan sai ở đâu?',
              en: 'In acute triangle ABC, M is the midpoint of BC with BC = 16 cm. Lan says: "AM is a midline so AM = 8 cm." What is Lan’s mistake?'
            },
            explain: {
              vi: 'AM nối đỉnh A với trung điểm M của cạnh đối nên AM là đường trung tuyến, không phải đường trung bình. Trong tam giác thường, AM không nhất thiết bằng 1/2 BC.',
              en: 'AM connects vertex A to midpoint M, making it a median, not a midline. In a general triangle, AM need not equal half of BC.'
            },
            options: [
              {
                text: { vi: 'AM là đường trung tuyến, không phải đường trung bình', en: 'AM is a median, not a midline' },
                correct: true,
                feedback: { vi: 'Bắt lỗi rất chuẩn! Đường trung bình phải nối trung điểm của hai cạnh.', en: 'Great catch! A midline must connect midpoints of two sides.' }
              },
              {
                text: { vi: 'Lan chia sai 16 : 2 = 8', en: 'Lan divided 16 : 2 = 8 wrongly' },
                feedback: { vi: 'Phép tính 16 : 2 = 8 đúng, nhưng không áp dụng được cho đường trung tuyến AM của tam giác nhọn.', en: '16 / 2 = 8 is fine, but the half-base rule does not apply to a median in an acute triangle.' }
              },
              {
                text: { vi: 'Lan đúng vì mọi đoạn đi qua trung điểm BC đều bằng 1/2 BC', en: 'Lan is right because any segment to the midpoint of BC equals half of BC' },
                feedback: { vi: 'Kéo đỉnh A cao lên, đoạn AM dài ra tuỳ ý dù BC vẫn là 16 cm.', en: 'Raise vertex A and AM stretches arbitrarily while BC stays 16 cm.' }
              }
            ]
          },
          {
            id: 'm8ml-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong tam giác ABC, qua trung điểm D của AB kẻ đường thẳng song song BC cắt AC tại E. Biết AE = 7 cm, độ dài cạnh AC bằng bao nhiêu?',
              en: 'In triangle ABC, a line through midpoint D of AB parallel to BC meets AC at E. If AE = 7 cm, what is AC?'
            },
            explain: {
              vi: 'Đường thẳng qua trung điểm D của AB và song song BC thì đi qua trung điểm E của AC, nên AC = 2 × AE = 14 cm.',
              en: 'A line through midpoint D of AB parallel to BC meets AC at its midpoint E, so AC = 2 × AE = 14 cm.'
            },
            options: [
              {
                text: { vi: '7 cm', en: '7 cm' },
                feedback: { vi: '7 cm chỉ là nửa trên AE; cả cạnh AC gồm AE + EC.', en: '7 cm is only the upper half AE; full side AC is AE + EC.' }
              },
              {
                text: { vi: '14 cm', en: '14 cm' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! E là trung điểm AC nên AC = 2 × 7 = 14 cm.', en: 'Exact! E is the midpoint of AC, so AC = 2 × 7 = 14 cm.' }
              },
              {
                text: { vi: '21 cm', en: '21 cm' },
                feedback: { vi: 'E chia AC làm hai phần bằng nhau, không phải ba phần.', en: 'E splits AC into two equal parts, not three.' }
              }
            ]
          },
          {
            id: 'm8ml-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu nối cả ba trung điểm D, E, F của ba cạnh tam giác ABC để tạo tam giác DEF, chu vi tam giác DEF so với chu vi tam giác ABC thế nào?',
              en: 'If you join all three midpoints D, E, F of triangle ABC to form triangle DEF, how does the perimeter of DEF compare to ABC?'
            },
            explain: {
              vi: 'Mỗi cạnh của ΔDEF là một đường trung bình nên DE = 1/2 BC, EF = 1/2 AB, FD = 1/2 CA. Cộng lại, chu vi ΔDEF bằng đúng 1/2 chu vi ΔABC.',
              en: 'Each side of ΔDEF is a midline: DE = 1/2 BC, EF = 1/2 AB, FD = 1/2 CA. Summing gives half the perimeter of ΔABC.'
            },
            options: [
              {
                text: { vi: 'Bằng đúng một nửa chu vi tam giác ABC', en: 'Exactly half the perimeter of triangle ABC' },
                correct: true,
                feedback: { vi: 'Chính xác! Cả ba cạnh đều giảm một nửa nên tổng chu vi cũng giảm đúng một nửa.', en: 'Correct! All three sides are halved, so the perimeter is halved too.' }
              },
              {
                text: { vi: 'Bằng đúng một phần tư chu vi tam giác ABC', en: 'Exactly one quarter of the perimeter of triangle ABC' },
                feedback: { vi: '1/4 là tỉ số diện tích của ΔDEF so với ΔABC, còn chu vi là tỉ số 1/2.', en: 'One quarter is the area ratio; the perimeter ratio is 1/2.' }
              },
              {
                text: { vi: 'Bằng một phần ba chu vi tam giác ABC', en: 'One third of the perimeter of triangle ABC' },
                feedback: { vi: 'Mỗi đường trung bình bằng 1/2 cạnh tương ứng, không phải 1/3.', en: 'Each midline is 1/2 of its opposite side, not 1/3.' }
              }
            ]
          },
          {
            id: 'm8ml-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tam giác ABC có ba cạnh dài 10 cm, 12 cm và 14 cm. Chu vi tam giác tạo bởi ba trung điểm của ba cạnh đó là bao nhiêu?',
              en: 'Triangle ABC has side lengths 10 cm, 12 cm, and 14 cm. What is the perimeter of the triangle formed by its three midpoints?'
            },
            explain: {
              vi: 'Chu vi ΔABC là 10 + 12 + 14 = 36 cm. Chu vi tam giác trung điểm bằng 36 : 2 = 18 cm (tức 5 + 6 + 7 = 18 cm).',
              en: 'Perimeter of ΔABC is 10 + 12 + 14 = 36 cm. The midpoint triangle perimeter is 36 / 2 = 18 cm (5 + 6 + 7).'
            },
            options: [
              {
                text: { vi: '9 cm', en: '9 cm' },
                feedback: { vi: '9 cm là 36 : 4; nhớ chu vi chia 2 chứ không chia 4.', en: '9 cm is 36 / 4; divide the perimeter by 2, not 4.' }
              },
              {
                text: { vi: '18 cm', en: '18 cm' },
                correct: true,
                feedback: { vi: 'Rất nhanh! 5 + 6 + 7 = 18 cm, đúng bằng nửa của 36 cm.', en: 'Fast work! 5 + 6 + 7 = 18 cm, exactly half of 36 cm.' }
              },
              {
                text: { vi: '24 cm', en: '24 cm' },
                feedback: { vi: '24 cm là tổng 2 cạnh 10 + 14, chưa phải chu vi tam giác trung điểm.', en: '24 cm is 10 + 14, not the midpoint triangle perimeter.' }
              }
            ]
          },
          {
            id: 'm8ml-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Tứ giác ABCD có M, N, P, Q là trung điểm bốn cạnh tạo thành hình bình hành MNPQ', en: 'Quadrilateral ABCD whose side midpoints M, N, P, Q form parallelogram MNPQ' }
            },
            prompt: {
              vi: 'Nối với bài Hình bình hành: nối trung điểm M, N, P, Q của bốn cạnh tứ giác bất kì ABCD. Dựa vào đường chéo AC, vì sao MNPQ luôn là hình bình hành?',
              en: 'Connecting Parallelograms: join midpoints M, N, P, Q of any quad ABCD. Using diagonal AC, why is MNPQ always a parallelogram?'
            },
            explain: {
              vi: 'MN là đường trung bình ΔABC nên MN // AC và MN = 1/2 AC; tương tự QP là đường trung bình ΔADC nên QP // AC và QP = 1/2 AC. Suy ra MN // QP và MN = QP ⇒ MNPQ là hình bình hành.',
              en: 'MN is a midline of ΔABC so MN // AC and MN = 1/2 AC; similarly QP // AC and QP = 1/2 AC in ΔADC. Thus MN // QP and MN = QP, making MNPQ a parallelogram.'
            },
            options: [
              {
                text: { vi: 'Vì MN và QP cùng song song AC và cùng bằng 1/2 AC', en: 'Because MN and QP are both parallel to AC and equal to 1/2 AC' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Một cặp cạnh đối vừa song song vừa bằng nhau đủ chứng minh MNPQ là hình bình hành.', en: 'Excellent! One pair of opposite sides both parallel and equal proves MNPQ is a parallelogram.' }
              },
              {
                text: { vi: 'Vì bốn cạnh MN, NP, PQ, QM luôn bằng nhau với mọi tứ giác ABCD', en: 'Because all four sides MN, NP, PQ, QM are always equal for any quad ABCD' },
                feedback: { vi: 'Bốn cạnh chỉ bằng nhau khi hai đường chéo AC = BD; với tứ giác bất kì thì AC và BD có thể khác nhau.', en: 'All four sides are equal only if AC = BD; in a general quad, AC and BD can differ.' }
              },
              {
                text: { vi: 'Vì các góc ở M, N, P, Q luôn bằng 90°', en: 'Because angles at M, N, P, Q are always 90°' },
                feedback: { vi: 'Góc chỉ vuông khi hai đường chéo AC vuông góc BD.', en: 'The angles are 90° only when diagonals AC and BD are perpendicular.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng tính chất đường trung bình để đo khoảng cách gián tiếp và thiết kế khung giá đỡ.',
          en: 'Apply the triangle midline theorem to indirect distance measurement and frame design.'
        },
        questions: [
          {
            id: 'm8ml-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Để đo khoảng cách giữa hai gốc cây B và C bên hai bờ ao sen, nhóm học sinh chọn điểm A trên sân, xác định trung điểm D của AB, E của AC rồi đo được DE = 22,5 m. Khoảng cách BC là bao nhiêu?',
              en: 'To measure the distance between two trees B and C across a lotus pond, students pick A on dry land, find midpoints D of AB and E of AC, and measure DE = 22.5 m. What is BC?'
            },
            explain: {
              vi: 'DE là đường trung bình của ΔABC nên BC = 2 × DE = 2 × 22,5 = 45 m.',
              en: 'DE is the midline of ΔABC, so BC = 2 × DE = 2 × 22.5 = 45 m.'
            },
            options: [
              {
                text: { vi: '11,25 m', en: '11.25 m' },
                feedback: { vi: 'Em đã chia đôi 22,5 thay vì nhân đôi; cạnh đáy BC dài gấp đôi đường trung bình DE.', en: 'You halved 22.5 instead of doubling it; base BC is twice midline DE.' }
              },
              {
                text: { vi: '45 m', en: '45 m' },
                correct: true,
                feedback: { vi: 'Chính xác! BC = 2 × 22,5 = 45 m mà không cần lội qua ao.', en: 'Correct! BC = 2 × 22.5 = 45 m without stepping into the pond.' }
              },
              {
                text: { vi: '33,75 m', en: '33.75 m' },
                feedback: { vi: 'Tỉ số giữa BC và DE luôn là 2, không phải 1,5.', en: 'The ratio of BC to DE is always 2, not 1.5.' }
              }
            ]
          },
          {
            id: 'm8ml-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một giá vẽ tranh hình chữ A có hai chân mở rộng chạm sàn tại B và C cách nhau 84 cm. Thanh giữ ngang được gắn tại đúng trung điểm của hai chân giá vẽ. Thanh giữ dài bao nhiêu?',
              en: 'An A-frame easel stands with its feet B and C 84 cm apart on the floor. A horizontal brace connects the exact midpoints of both legs. How long is the brace?'
            },
            explain: {
              vi: 'Thanh giữ là đường trung bình của tam giác tạo bởi hai chân giá vẽ và mặt sàn, nên dài 84 : 2 = 42 cm.',
              en: 'The brace is the midline of the triangle formed by the two legs and the floor, so it is 84 / 2 = 42 cm.'
            },
            options: [
              {
                text: { vi: '42 cm', en: '42 cm' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Thanh nối trung điểm hai chân dài đúng một nửa khoảng cách đáy: 84 : 2 = 42 cm.', en: 'Right! The midpoint brace is exactly half the floor span: 84 / 2 = 42 cm.' }
              },
              {
                text: { vi: '28 cm', en: '28 cm' },
                feedback: { vi: '28 cm là 1/3 của 84 cm, chỉ đúng nếu gắn ở vị trí 1/3 tính từ đỉnh.', en: '28 cm is 1/3 of 84 cm, which would be at one-third from the top.' }
              },
              {
                text: { vi: '56 cm', en: '56 cm' },
                feedback: { vi: '56 cm là 2/3 của 84 cm, không phải vị trí trung điểm.', en: '56 cm is 2/3 of 84 cm, not the midpoint position.' }
              }
            ]
          },
          {
            id: 'm8ml-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Em cần đo bề rộng một bồn hoa hình tròn lớn giữa sân trường nhưng không được bước vào trong bồn hoa. Hãy trình bày cách dùng cọc và thước dây (áp dụng đường trung bình) để tìm khoảng cách hai mép đối diện B, C.',
              en: 'You need to measure the distance between opposite edges B and C of a large flower bed without stepping inside it. Explain how to use stakes, a tape measure, and the midline theorem.'
            },
            explain: {
              vi: 'Chọn điểm A bên ngoài nhìn thẳng được cả B và C, đo AB và AC, đánh dấu trung điểm D của AB và E của AC, đo DE rồi nhân đôi để được BC = 2 × DE.',
              en: 'Pick an outside point A with clear lines to B and C, measure AB and AC, mark midpoints D and E, measure DE, and double it for BC = 2 × DE.'
            },
            model: {
              vi: 'Bước 1: Chọn điểm A ngoài bồn hoa sao cho có thể căng dây thẳng tới B và C. Bước 2: Đo AB, AC rồi cắm cọc tại trung điểm D của AB và trung điểm E của AC. Bước 3: Đo khoảng cách DE trên sân trống (không đi qua bồn hoa). Vì DE là đường trung bình ΔABC nên BC = 2 × DE.',
              en: 'Step 1: Pick a point A outside the bed with clear paths to B and C. Step 2: Measure AB and AC, and stake midpoints D of AB and E of AC. Step 3: Measure DE on open ground. Since DE is the midline of ΔABC, BC = 2 × DE.'
            },
            points: [
              { vi: 'Chọn điểm A ngoài bồn hoa tạo tam giác ABC với B, C.', en: 'Choose outside point A forming triangle ABC with B and C.' },
              { vi: 'Xác định đúng trung điểm D của AB và E của AC.', en: 'Mark midpoints D of AB and E of AC.' },
              { vi: 'Đo DE và tính BC = 2 × DE nhờ tính chất đường trung bình.', en: 'Measure DE and compute BC = 2 × DE via the midline theorem.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm8ml-r1',
            front: { vi: 'Đường trung bình của tam giác là gì?', en: 'What is a midline (midsegment) of a triangle?' },
            back: { vi: 'Là đoạn thẳng nối trung điểm hai cạnh của tam giác. Mỗi tam giác có 3 đường trung bình.', en: 'The segment joining the midpoints of two sides. Every triangle has 3 midlines.' }
          },
          {
            id: 'm8ml-r2',
            front: { vi: 'Hai tính chất cốt lõi của đường trung bình DE (D ∈ AB, E ∈ AC)?', en: 'Two core properties of midline DE (D on AB, E on AC)?' },
            back: { vi: 'DE song song với cạnh thứ ba BC và DE = 1/2 BC.', en: 'DE is parallel to the third side BC and DE = 1/2 BC.' }
          },
          {
            id: 'm8ml-r3',
            front: { vi: 'Đường trung bình khác đường trung tuyến ở điểm nào?', en: 'How does a midline differ from a median?' },
            back: { vi: 'Đường trung bình nối 2 trung điểm của 2 cạnh; đường trung tuyến nối 1 đỉnh với trung điểm cạnh đối.', en: 'A midline joins two side midpoints; a median joins a vertex to the opposite side midpoint.' }
          },
          {
            id: 'm8ml-r4',
            front: { vi: 'Đường thẳng qua trung điểm 1 cạnh và song song cạnh thứ 2 có tính chất gì?', en: 'What does a line through one midpoint parallel to a second side do?' },
            back: { vi: 'Nó đi qua trung điểm của cạnh thứ ba.', en: 'It passes through the midpoint of the third side.' }
          },
          {
            id: 'm8ml-r5',
            front: { vi: 'Chu vi tam giác tạo bởi ba trung điểm của ΔABC bằng bao nhiêu lần chu vi ΔABC?', en: 'How does the midpoint triangle perimeter compare to ΔABC?' },
            back: { vi: 'Bằng đúng 1/2 chu vi ΔABC.', en: 'It equals exactly 1/2 the perimeter of ΔABC.' }
          },
          {
            id: 'm8ml-r6',
            front: { vi: 'Nối trung điểm bốn cạnh của một tứ giác bất kì ta được hình gì?', en: 'What shape is formed by joining the four side midpoints of any quadrilateral?' },
            back: { vi: 'Luôn là một hình bình hành (vì hai đường trung bình ứng với cùng một đường chéo song song và bằng nhau).', en: 'Always a parallelogram (two midlines sharing a diagonal are both parallel and equal).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
