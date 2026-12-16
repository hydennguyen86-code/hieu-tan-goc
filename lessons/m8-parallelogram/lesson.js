/* Lesson: m8-parallelogram — Hình bình hành (Toán 8 KNTT · Chương III Bài 12). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures!): folding scissor gate with 2 linked parallelograms */
  var picHook = card([
    '<line x1="22" y1="166" x2="378" y2="166" stroke="#64748b" stroke-width="3"/>',
    '<line x1="58" y1="40" x2="58" y2="164" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    '<line x1="172" y1="40" x2="172" y2="164" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    '<line x1="286" y1="40" x2="286" y2="164" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>',
    /* Exact linked parallelograms: vertical sides = 60, dx = 114, dy = ±30 */
    '<polygon points="58,54 172,84 172,144 58,114" fill="#dbeafe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<polygon points="172,84 286,54 286,114 172,144" fill="#dcfce7" fill-opacity="0.72" stroke="#15803d" stroke-width="2.6"/>',
    '<circle cx="58" cy="54" r="4" fill="#0f172a"/><circle cx="58" cy="114" r="4" fill="#0f172a"/>',
    '<circle cx="172" cy="84" r="4" fill="#0f172a"/><circle cx="172" cy="144" r="4" fill="#0f172a"/>',
    '<circle cx="286" cy="54" r="4" fill="#0f172a"/><circle cx="286" cy="114" r="4" fill="#0f172a"/>',
    '<line x1="308" y1="100" x2="358" y2="100" stroke="#dc2626" stroke-width="2.4"/>',
    '<polygon points="362,100 352,94 352,106" fill="#dc2626"/>',
    '<polygon points="304,100 314,94 314,106" fill="#dc2626"/>',
    '<text x="51" y="30" font-size="19" font-weight="700" fill="#1d4ed8">A</text>',
    '<text x="165" y="30" font-size="19" font-weight="700" fill="#1d4ed8">B</text>',
    '<text x="279" y="30" font-size="19" font-weight="700" fill="#15803d">E</text>',
    T(200, 198, ['Cổng xếp: thanh đối bằng nhau', '⇒ các trụ luôn song song'], 'Equal opposite bars ⇒ always parallel', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 258);

  /* Chain 1: Parallelogram definition + opposite sides & angles equal */
  /* Exact coords: A(120,44), B(280,44), C(240,144), D(80,144) -> AB=DC=160, AD=BC=sqrt(11600) */
  var picDef = card([
    '<polygon points="120,44 280,44 240,144 80,144" fill="#dbeafe" fill-opacity="0.58" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<polyline points="194,39 203,44 194,49" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="154,139 163,144 154,149" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="94" y1="90" x2="106" y2="95" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="92" y1="97" x2="104" y2="102" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="254" y1="90" x2="266" y2="95" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="252" y1="97" x2="264" y2="102" stroke="#dc2626" stroke-width="2.4"/>',
    '<path d="M104,144 A24,24 0 0,0 89,122" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<path d="M256,44 A24,24 0 0,0 271,66" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="102" y="38" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="40" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="158" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="158" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    T(200, 192, ['AB = CD, AD = BC', 'Â = Ĉ, B̂ = D̂'], 'Opposite sides & angles equal', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 252);

  /* Chain 2: Diagonals bisect each other at exact midpoint O(180,94), AC != BD */
  var picDiagonals = card([
    '<polygon points="120,44 280,44 240,144 80,144" fill="#ecfdf5" fill-opacity="0.6" stroke="#0f766e" stroke-width="2.4"/>',
    '<line x1="120" y1="44" x2="240" y2="144" stroke="#dc2626" stroke-width="2"/>',
    '<line x1="280" y1="44" x2="80" y2="144" stroke="#1d4ed8" stroke-width="2"/>',
    '<circle cx="180" cy="94" r="4.2" fill="#0f172a"/>',
    '<line x1="146" y1="73" x2="154" y2="64" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="206" y1="123" x2="214" y2="114" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="224" y1="64" x2="230" y2="75" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="230" y1="61" x2="236" y2="72" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="124" y1="114" x2="130" y2="125" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="130" y1="111" x2="136" y2="122" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="102" y="38" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="40" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="158" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="158" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="172" y="78" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    T(200, 192, ['OA = OC, OB = OD', '(nói chung AC ≠ BD)'], 'Diagonals bisect (AC ≠ BD)', { size: 18, weight: 700, fill: '#0f766e' })
  ].join(''), 252);

  /* Chain 3: Valid sign (AB // CD & AB = CD) vs trap (MN // QP & MQ = NP isosceles trapezoid) */
  var picSigns = card([
    '<polygon points="62,88 162,88 132,168 32,168" fill="#dcfce7" fill-opacity="0.72" stroke="#15803d" stroke-width="2.2"/>',
    '<line x1="109" y1="82" x2="115" y2="94" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="79" y1="162" x2="85" y2="174" stroke="#15803d" stroke-width="2.4"/>',
    T(98, 28, ['✓ AB // CD', 'và AB = CD'], 'Same pair // & =', { size: 18, weight: 700, fill: '#15803d' }),
    T(98, 204, 'Hình bình hành', 'Parallelogram', { size: 18, weight: 700, fill: '#15803d' }),
    '<line x1="200" y1="14" x2="200" y2="254" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',
    '<polygon points="262,88 332,88 362,168 232,168" fill="#fee2e2" fill-opacity="0.72" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="241" y1="125" x2="253" y2="130" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="341" y1="130" x2="353" y2="125" stroke="#dc2626" stroke-width="2.4"/>',
    T(302, 28, ['✗ MN // QP', 'và MQ = NP'], 'Mixed pairs', { size: 18, weight: 700, fill: '#dc2626' }),
    T(302, 200, ['Có thể là', 'hình thang cân'], 'Can be iso. trap.', { size: 18, weight: 700, fill: '#dc2626' })
  ].join(''), 264);

  /* Connect figure (m8pa-p5): Diagonal AC creates alternate interior angles (m7-parallel) */
  var picConnect = card([
    '<polygon points="120,42 280,42 240,140 80,140" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="120" y1="42" x2="240" y2="140" stroke="#dc2626" stroke-width="2.4"/>',
    '<path d="M150,42 A30,30 0 0,1 143,61" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<path d="M210,140 A30,30 0 0,1 217,121" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<text x="102" y="36" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="286" y="36" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="246" y="156" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="58" y="156" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="156" y="64" font-size="18" font-weight="700" fill="#dc2626">1</text>',
    '<text x="196" y="132" font-size="18" font-weight="700" fill="#dc2626">2</text>',
    T(200, 190, ['AB // CD ⇒ Â₁ = Ĉ₂ (so le trong)', '⇒ ΔABC = ΔCDA'], 'Alt. interior ∠A₁ = ∠C₂ ⇒ ΔABC ≅ ΔCDA', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 252);

  var picSummary = card([
    '<rect x="12" y="10" width="376" height="136" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, 'Tính chất hình bình hành', 'Parallelogram properties', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 90, ['AB = CD · Â = Ĉ · Â + B̂ = 180°', 'OA = OC · OB = OD'], 'Opp. sides/angles = · Diagonals bisect', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="156" width="376" height="138" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 182, '5 dấu hiệu nhận biết', '5 recognition tests', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 236, ['2 cặp // · 2 cặp = · 1 cặp // và =', 'Góc đối = · Chéo cắt trung điểm'], '2 pairs // or = · 1 pair //&= · Opp. ∠ · Bisect', { size: 18, fill: '#1e293b' })
  ].join(''), 304);

  root.KL.registerLesson({
    id: 'm8-parallelogram',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Cổng xếp kéo dãn hay thu gọn mà các trụ vẫn luôn song song nhờ tính chất nào của hình bình hành?',
      en: 'Which parallelogram property keeps a folding gate’s posts parallel as it expands and collapses?'
    },
    terms: [
      { vi: 'hình bình hành', en: 'parallelogram' },
      { vi: 'cạnh đối song song', en: 'parallel opposite sides' },
      { vi: 'trung điểm đường chéo', en: 'diagonal midpoint' },
      { vi: 'dấu hiệu nhận biết', en: 'recognition test' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình bình hành: tính chất, dấu hiệu', en: 'Parallelograms: properties and tests' }, url: 'https://www.youtube.com/watch?v=qy_NQllwdn0' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Giải bài tập hình bình hành', en: 'Parallelogram exercises' }, url: 'https://www.youtube.com/watch?v=MBnyYp7WWt0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng hình bình hành', en: 'Lesson on parallelograms' }, url: 'https://www.youtube.com/watch?v=P2HFVfL-JXQ' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Properties of parallelograms geometry', en: 'Properties of parallelograms geometry' },
        url: 'https://www.youtube.com/results?search_query=properties+of+parallelograms+geometry'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Proving a quadrilateral is a parallelogram', en: 'Proving a quadrilateral is a parallelogram' },
        url: 'https://www.youtube.com/results?search_query=proving+a+quadrilateral+is+a+parallelogram'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi đẩy cổng xếp đóng mở, góc nghiêng giữa các thanh chéo thay đổi liên tục nhưng các trụ đứng vẫn luôn song song với nhau.',
          en: 'As a folding gate opens and closes, the tilt angles change continuously while every upright post stays parallel.'
        },
        prompt: {
          vi: 'Vì sao mỗi mắt lưới chỉ cần chế tạo các cặp thanh đối bằng nhau là các trụ đứng luôn giữ nguyên phương song song?',
          en: 'Why does making opposite bars equal in each cell guarantee the upright posts stay parallel?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cổng xếp gồm hai mắt lưới hình bình hành nối tiếp nhau với các trụ đứng song song',
            en: 'Folding gate made of two linked parallelograms keeping upright posts parallel'
          }
        },
        options: [
          { text: { vi: 'Vì tứ giác có các cạnh đối bằng nhau luôn là hình bình hành nên các cạnh đối song song', en: 'Because a quadrilateral with equal opposite sides is always a parallelogram, so opposite sides stay parallel' } },
          { text: { vi: 'Vì mọi tứ giác có 4 cạnh bất kì đều có các cạnh đối song song', en: 'Because any quadrilateral always has parallel opposite sides' } },
          { text: { vi: 'Vì các thanh chéo luôn tạo với trụ đứng một góc cố định 90°', en: 'Because diagonal bars always stay fixed at 90° to the posts' } },
          { text: { vi: 'Vì hai đường chéo của mỗi ô luôn bằng nhau khi kéo cổng', en: 'Because the two diagonals of each cell always stay equal' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Tứ giác có các cạnh đối bằng nhau luôn là hình bình hành; do đó hai trụ đứng đối diện luôn song song ở mọi độ mở của cổng.',
          en: 'Equal opposite sides guarantee a parallelogram, so opposite upright posts remain parallel at every opening width.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo lệch cạnh trên AB để quan sát hai trung điểm đường chéo, rồi mở phản ví dụ hình thang cân và trường hợp góc vuông.',
          en: 'Shear top side AB to watch the diagonal midpoints, then test the isosceles trapezoid trap and the right-angle case.'
        },
        widget: 'm8-parallelogram/para-signs',
        tasks: [
          {
            id: 'shear',
            text: { vi: 'Kéo lệch cạnh trên AB của hình bình hành và kiểm tra hai trung điểm đường chéo luôn trùng nhau.', en: 'Shear top side AB and verify both diagonal midpoints always coincide.' },
            auto: true
          },
          {
            id: 'trap',
            text: { vi: 'Mở mẫu "Hình thang cân (bẫy)" để thấy AB // CD và AD = BC nhưng trung điểm hai đường chéo tách rời.', en: 'Open "Isosceles trapezoid (trap)" to see AB // CD and AD = BC yet separate diagonal midpoints.' },
            auto: true
          },
          {
            id: 'rect',
            text: { vi: 'Mở mẫu "Hình bình hành góc vuông" để thấy khi nào hai đường chéo AC = BD.', en: 'Open "Right-angle parallelogram" to see when diagonals AC = BD.' },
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
                  vi: 'Hình bình hành có các cạnh đối song song nên các cạnh đối bằng nhau, các góc đối bằng nhau.',
                  en: 'A parallelogram has parallel opposite sides, so opposite sides are equal and opposite angles are equal.'
                },
                svg: picDef,
                alt: { vi: 'Hình bình hành ABCD có cạnh đối song song và bằng nhau, góc đối bằng nhau', en: 'Parallelogram ABCD with parallel equal opposite sides and equal opposite angles' }
              },
              {
                text: {
                  vi: 'Hai đường chéo cắt nhau tại trung điểm mỗi đường (OA = OC, OB = OD), nhưng nói chung không bằng nhau.',
                  en: 'Diagonals bisect each other (OA = OC, OB = OD), though in general AC ≠ BD.'
                },
                svg: picDiagonals,
                alt: { vi: 'Hai đường chéo AC và BD cắt nhau tại trung điểm O nhưng AC khác BD', en: 'Diagonals AC and BD bisect each other at O with AC ≠ BD' }
              },
              {
                text: {
                  vi: 'Dấu hiệu một cặp cạnh đối cần cặp song song đó bằng nhau; khác cặp có thể là hình thang cân.',
                  en: 'The one-pair test needs the parallel pair itself to be equal; mixing pairs can yield an isosceles trapezoid.'
                },
                svg: picSigns,
                alt: { vi: 'So sánh dấu hiệu đúng AB // CD, AB = CD với trường hợp bẫy hình thang cân', en: 'Comparing valid test AB // CD, AB = CD against the isosceles trapezoid trap' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hai nhầm lẫn hay gặp: (1) Đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nhưng không bắt buộc bằng nhau; (2) Hai góc kề một cạnh bất kì bù nhau (180°), chỉ góc đối mới bằng nhau.',
              en: 'Two common traps: (1) Parallelogram diagonals bisect each other but need not be equal; (2) Adjacent angles are supplementary (180°), while only opposite angles are equal.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8pa-c1',
              type: 'mcq',
              kind: 'compute',
              prompt: {
                vi: 'Hình bình hành ABCD có Â = 70°. Số đo góc Ĉ và góc B̂ lần lượt bằng bao nhiêu?',
                en: 'In parallelogram ABCD, ∠A = 70°. What are ∠C and ∠B?'
              },
              explain: {
                vi: 'Trong hình bình hành, góc đối bằng nhau nên Ĉ = Â = 70°; hai góc kề cạnh AB bù nhau nên B̂ = 180° − 70° = 110°.',
                en: 'Opposite angles are equal so ∠C = ∠A = 70°; adjacent angles are supplementary so ∠B = 180° − 70° = 110°.'
              },
              options: [
                {
                  text: { vi: 'Ĉ = 70° và B̂ = 110°', en: '∠C = 70° and ∠B = 110°' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Góc đối bằng nhau (70°), góc kề cạnh bù nhau (110°).', en: 'Correct! Opposite angles match (70°) and adjacent angles sum to 180° (110°).' }
                },
                {
                  text: { vi: 'Ĉ = 110° và B̂ = 70°', en: '∠C = 110° and ∠B = 70°' },
                  feedback: { vi: 'Góc Ĉ đối diện với Â nên Ĉ = 70°, còn B̂ kề cạnh với Â nên bù với 70°.', en: '∠C is opposite ∠A so ∠C = 70°, while ∠B is adjacent and supplementary.' }
                },
                {
                  text: { vi: 'Ĉ = 70° và B̂ = 70°', en: '∠C = 70° and ∠B = 70°' },
                  feedback: { vi: 'Nếu cả 4 góc đều bằng 70° thì tổng chỉ là 280°, không đủ 360°.', en: 'Four 70° angles would sum to only 280°, not 360°.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tính chất và 5 dấu hiệu nhận biết hình bình hành', en: 'Summary of parallelogram properties and 5 recognition tests' }
        },
        keyPoints: [
          {
            text: { vi: 'Cạnh đối song song, bằng nhau và các góc đối bằng nhau.', en: 'Opposite sides are parallel and equal; opposite angles are equal.' },
            svg: picDef,
            alt: { vi: 'Cạnh đối và góc đối hình bình hành', en: 'Opposite sides and angles' }
          },
          {
            text: { vi: 'Hai đường chéo cắt nhau tại trung điểm nhưng không cần bằng nhau.', en: 'Diagonals bisect each other but need not be equal.' },
            svg: picDiagonals,
            alt: { vi: 'Hai đường chéo cắt nhau tại trung điểm', en: 'Bisecting diagonals' }
          },
          {
            text: { vi: 'Dấu hiệu một cặp cạnh đối: cặp song song đó phải bằng nhau.', en: 'One-pair test requires the parallel pair itself to be equal.' },
            svg: picSigns,
            alt: { vi: 'Dấu hiệu một cặp cạnh đối song song và bằng nhau', en: 'One pair parallel and equal test' }
          }
        ],
        links: [
          {
            lesson: 'm8-quadrilaterals',
            note: {
              vi: 'Ôn lại tổng 360° của tứ giác và phản ví dụ hình thang cân.',
              en: 'Review the 360° quadrilateral angle sum and the isosceles trapezoid counterexample.'
            }
          },
          {
            lesson: 'm7-parallel',
            note: {
              vi: 'Ôn lại góc so le trong của hai đường thẳng song song dùng để chứng minh tính chất hình bình hành.',
              en: 'Review alternate interior angles of parallel lines used in parallelogram proofs.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8pa-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hình bình hành ABCD có AB = 9 cm và BC = 6 cm. Chu vi của hình bình hành ABCD bằng bao nhiêu?',
              en: 'Parallelogram ABCD has AB = 9 cm and BC = 6 cm. What is its perimeter?'
            },
            explain: {
              vi: 'Các cạnh đối bằng nhau nên CD = AB = 9 cm và AD = BC = 6 cm. Chu vi bằng 2 × (9 + 6) = 30 cm.',
              en: 'Opposite sides are equal, so CD = 9 cm and AD = 6 cm. Perimeter = 2 × (9 + 6) = 30 cm.'
            },
            options: [
              {
                text: { vi: '15 cm', en: '15 cm' },
                feedback: { vi: '15 cm mới là nửa chu vi (AB + BC); cần nhân đôi cho cả bốn cạnh.', en: '15 cm is only half the perimeter (AB + BC); multiply by 2.' }
              },
              {
                text: { vi: '30 cm', en: '30 cm' },
                correct: true,
                feedback: { vi: 'Đúng! 2 × (9 + 6) = 30 cm.', en: 'Correct! 2 × (9 + 6) = 30 cm.' }
              },
              {
                text: { vi: '54 cm', en: '54 cm' },
                feedback: { vi: '9 × 6 = 54 là tích hai cạnh, không phải chu vi.', en: '9 × 6 = 54 is the product of two sides, not the perimeter.' }
              }
            ]
          },
          {
            id: 'm8pa-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam kết luận: “Tứ giác ABCD có AB // CD và AD = BC nên chắc chắn là hình bình hành.” Lỗi sai trong lập luận của Nam là gì?',
              en: 'Nam claims: “Quadrilateral ABCD has AB // CD and AD = BC, so it must be a parallelogram.” What is Nam’s error?'
            },
            explain: {
              vi: 'Dấu hiệu nhận biết yêu cầu chính cặp cạnh song song đó phải bằng nhau (AB // CD và AB = CD). Nếu AB // CD và AD = BC thì tứ giác có thể là hình thang cân.',
              en: 'The test requires the same pair to be both parallel and equal (AB // CD and AB = CD). With AB // CD and AD = BC, it can be an isosceles trapezoid.'
            },
            options: [
              {
                text: { vi: 'Cặp song song khác cặp bằng nhau, nên có thể là hình thang cân', en: 'Parallel pair differs from equal pair; could be an isosceles trapezoid' },
                correct: true,
                feedback: { vi: 'Chính xác! Phải là AB // CD và AB = CD mới chắc chắn là hình bình hành.', en: 'Spot on! You need AB // CD and AB = CD on the same pair.' }
              },
              {
                text: { vi: 'Vì hình bình hành phải có cả bốn cạnh bằng nhau', en: 'Because a parallelogram must have all four sides equal' },
                feedback: { vi: 'Hình bình hành chỉ cần từng cặp cạnh đối bằng nhau, không cần cả bốn cạnh bằng nhau.', en: 'A parallelogram only needs opposite sides equal, not all four.' }
              },
              {
                text: { vi: 'Nam không sai, điều kiện đó luôn đủ để kết luận hình bình hành', en: 'Nam is right; those conditions always prove a parallelogram' },
                feedback: { vi: 'Hình thang cân thoả mãn AB // CD và AD = BC nhưng không phải hình bình hành.', en: 'An isosceles trapezoid satisfies AB // CD and AD = BC yet is not a parallelogram.' }
              }
            ]
          },
          {
            id: 'm8pa-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì xảy ra với ba góc còn lại nếu một hình bình hành ABCD có một góc Â = 90°?',
              en: 'What happens to the other three angles if parallelogram ABCD has ∠A = 90°?'
            },
            explain: {
              vi: 'Góc đối bằng nhau nên Ĉ = Â = 90°; hai góc kề một cạnh bù nhau nên B̂ = D̂ = 180° − 90° = 90°. Cả bốn góc đều bằng 90°.',
              en: 'Opposite angles give ∠C = 90°; supplementary adjacent angles give ∠B = ∠D = 180° − 90° = 90°. All four angles become 90°.'
            },
            options: [
              {
                text: { vi: 'Cả ba góc B̂, Ĉ, D̂ đều trở thành 90°', en: 'All three angles ∠B, ∠C, and ∠D become 90°' },
                correct: true,
                feedback: { vi: 'Đúng! Đây chính là cầu nối sang hình chữ nhật ở bài sau.', en: 'Correct! This directly leads to rectangles in the next lesson.' }
              },
              {
                text: { vi: 'Chỉ có góc Ĉ = 90°, còn B̂ và D̂ vẫn có thể là góc nhọn và góc tù', en: 'Only ∠C becomes 90°; ∠B and ∠D can stay acute and obtuse' },
                feedback: { vi: 'Hai góc kề cạnh AB bù nhau nên B̂ = 180° − 90° = 90°, không thể khác 90°.', en: 'Adjacent angles sum to 180°, forcing ∠B = 180° − 90° = 90°.' }
              },
              {
                text: { vi: 'Không tồn tại hình bình hành nào có góc vuông', en: 'No parallelogram can have a right angle' },
                feedback: { vi: 'Hình chữ nhật chính là một hình bình hành đặc biệt có góc vuông.', en: 'A rectangle is a special parallelogram with right angles.' }
              }
            ]
          },
          {
            id: 'm8pa-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tứ giác MNPQ có hai đường chéo MP và NQ cắt nhau tại O sao cho OM = OP = 5 cm và ON = OQ = 4 cm. Kết luận nào đúng?',
              en: 'Diagonals MP and NQ of quad MNPQ meet at O with OM = OP = 5 cm and ON = OQ = 4 cm. Which conclusion holds?'
            },
            explain: {
              vi: 'O là trung điểm của cả MP và NQ nên theo dấu hiệu nhận biết (Định lí 3), MNPQ là hình bình hành; không cần MP = NQ.',
              en: 'O is the midpoint of both MP and NQ, so MNPQ is a parallelogram by the diagonal test; MP = NQ is not needed.'
            },
            options: [
              {
                text: { vi: 'MNPQ là hình bình hành (chéo cắt tại trung điểm)', en: 'MNPQ is a parallelogram (bisecting diagonals)' },
                correct: true,
                feedback: { vi: 'Chính xác! Dù MP = 10 cm khác NQ = 8 cm, chỉ cần cắt nhau tại trung điểm mỗi đường là đủ.', en: 'Correct! Even though MP = 10 cm ≠ NQ = 8 cm, bisecting diagonals suffice.' }
              },
              {
                text: { vi: 'MNPQ không phải hình bình hành vì MP ≠ NQ', en: 'MNPQ is not a parallelogram because MP ≠ NQ' },
                feedback: { vi: 'Hình bình hành không yêu cầu hai đường chéo bằng nhau.', en: 'Parallelograms do not require equal diagonals.' }
              },
              {
                text: { vi: 'Chưa đủ dữ kiện vì chưa biết số đo các góc của MNPQ', en: 'Not enough data without knowing the angles of MNPQ' },
                feedback: { vi: 'Dấu hiệu hai đường chéo cắt nhau tại trung điểm mỗi đường đã đủ để kết luận.', en: 'The bisecting-diagonals test alone is sufficient.' }
              }
            ]
          },
          {
            id: 'm8pa-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hình bình hành ABCD kẻ đường chéo AC tạo cặp góc so le trong A1 và C2 bằng nhau',
                en: 'Parallelogram ABCD with diagonal AC creating equal alternate interior angles A1 and C2'
              }
            },
            prompt: {
              vi: 'Nhớ lại bài Hai đường thẳng song song (lớp 7): khi kẻ đường chéo AC của hình bình hành ABCD, cặp góc Â₁ và Ĉ₂ ở vị trí nào và giúp chứng minh điều gì?',
              en: 'Recalling Parallel Lines (Grade 7): when drawing diagonal AC of parallelogram ABCD, what angle pair are ∠A₁ and ∠C₂ and what do they prove?'
            },
            explain: {
              vi: 'Vì AB // CD nên Â₁ = Ĉ₂ (so le trong); kết hợp cặp góc so le trong từ AD // BC và cạnh chung AC, ta có ΔABC = ΔCDA (g.c.g), suy ra AB = CD và AD = BC.',
              en: 'Since AB // CD, ∠A₁ = ∠C₂ (alternate interior); combined with AD // BC and shared side AC, ΔABC ≅ ΔCDA (ASA), giving AB = CD and AD = BC.'
            },
            options: [
              {
                text: { vi: 'Góc so le trong bằng nhau, suy ra ΔABC = ΔCDA', en: 'Equal alternate interior angles, giving ΔABC ≅ ΔCDA' },
                correct: true,
                feedback: { vi: 'Chuẩn! Chính cặp tam giác bằng nhau này là nền tảng chứng minh các tính chất hình bình hành.', en: 'Spot on! That triangle congruence proves opposite sides and angles are equal.' }
              },
              {
                text: { vi: 'Hai góc kề bù, giúp chứng minh AC vuông góc với BD', en: 'Supplementary angles, proving AC ⊥ BD' },
                feedback: { vi: 'Â₁ và Ĉ₂ nằm ở hai đỉnh khác nhau (so le trong), và đường chéo hình bình hành không nhất thiết vuông góc.', en: '∠A₁ and ∠C₂ are at different vertices (alternate interior), and diagonals need not be perpendicular.' }
              },
              {
                text: { vi: 'Hai góc đối đỉnh, giúp chứng minh bốn cạnh bằng nhau', en: 'Vertical angles, proving all four sides equal' },
                feedback: { vi: 'Hai góc đối đỉnh phải có chung một đỉnh; còn ở đây A và C là hai đỉnh đối diện.', en: 'Vertical angles share a vertex; A and C are opposite vertices.' }
              }
            ]
          },
          {
            id: 'm8pa-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hình bình hành ABCD có hai đường chéo cắt nhau tại O. Biết AC = 14 cm, độ dài đoạn OA bằng bao nhiêu?',
              en: 'Diagonals of parallelogram ABCD intersect at O. If AC = 14 cm, what is OA?'
            },
            explain: {
              vi: 'Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nên OA = AC : 2 = 14 : 2 = 7 cm.',
              en: 'Parallelogram diagonals bisect each other, so OA = AC / 2 = 14 / 2 = 7 cm.'
            },
            options: [
              {
                text: { vi: '7 cm', en: '7 cm' },
                correct: true,
                feedback: { vi: 'Đúng! O là trung điểm AC nên OA = 14 : 2 = 7 cm.', en: 'Correct! O is the midpoint of AC, so OA = 7 cm.' }
              },
              {
                text: { vi: '14 cm', en: '14 cm' },
                feedback: { vi: '14 cm là cả đường chéo AC, còn OA chỉ là một nửa.', en: '14 cm is the full diagonal AC; OA is half of it.' }
              },
              {
                text: { vi: '28 cm', en: '28 cm' },
                feedback: { vi: 'OA ngắn hơn AC chứ không dài gấp đôi AC.', en: 'OA is half of AC, not double.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng dấu hiệu nhận biết và tính chất hình bình hành vào cơ cấu chuyển động và đo đạc thực tế.',
          en: 'Apply parallelogram properties and tests to mechanical linkages and woodworking.'
        },
        questions: [
          {
            id: 'm8pa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Cánh tay đèn học có hai thanh dài AB = CD = 30 cm nối hai khớp thẳng đứng AD = BC = 12 cm. Khi nâng hạ đèn, vì sao đầu đèn luôn giữ nguyên phương thẳng đứng?',
              en: 'A desk lamp arm has two bars AB = CD = 30 cm linking upright joints AD = BC = 12 cm. Why does the lamp head stay vertical at any height?'
            },
            explain: {
              vi: 'Chiều dài các thanh cứng không đổi (AB = CD, AD = BC) nên ở mọi góc nghiêng ABCD luôn là hình bình hành; do đó cạnh mang đầu đèn luôn song song với trục đế thẳng đứng.',
              en: 'Rigid bars keep AB = CD and AD = BC at every angle, so ABCD stays a parallelogram and the head joint stays parallel to the vertical base.'
            },
            options: [
              {
                text: { vi: 'Các cạnh đối luôn bằng nhau nên ABCD luôn là hình bình hành, suy ra AD // BC', en: 'Opposite sides stay equal so ABCD is always a parallelogram, keeping AD // BC' },
                correct: true,
                feedback: { vi: 'Chính xác! Cơ cấu tay đèn học là ứng dụng kinh điển của dấu hiệu cạnh đối bằng nhau.', en: 'Right! Desk lamp arms rely directly on the equal-opposite-sides test.' }
              },
              {
                text: { vi: 'Vì hai đường chéo AC và BD của cánh tay đèn luôn bằng nhau', en: 'Because diagonals AC and BD of the arm always stay equal' },
                feedback: { vi: 'Khi nâng hạ đèn, một đường chéo dài ra còn đường chéo kia ngắn lại.', en: 'As you raise or lower the lamp, one diagonal lengthens while the other shortens.' }
              },
              {
                text: { vi: 'Vì bốn góc của cánh tay đèn luôn cố định bằng 90°', en: 'Because all four angles of the arm stay fixed at 90°' },
                feedback: { vi: 'Các góc thay đổi liên tục khi bạn nâng hạ đèn.', en: 'The joint angles change continuously as you move the lamp.' }
              }
            ]
          },
          {
            id: 'm8pa-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một thợ mộc ghép hai thanh gỗ giao nhau tại đúng trung điểm O của mỗi thanh sao cho OA = OC = 25 cm và OB = OD = 18 cm. Hãy tính độ dài AC, BD và giải thích vì sao khung ABCD là hình bình hành nhưng chưa phải hình chữ nhật.',
              en: 'A carpenter pins two sticks at their midpoints O so OA = OC = 25 cm and OB = OD = 18 cm. Find AC and BD and explain why frame ABCD is a parallelogram but not a rectangle.'
            },
            explain: {
              vi: 'AC = 2 × 25 = 50 cm, BD = 2 × 18 = 36 cm. Hai đường chéo cắt nhau tại trung điểm mỗi đường nên ABCD là hình bình hành; vì AC ≠ BD nên khung chưa có góc vuông.',
              en: 'AC = 50 cm, BD = 36 cm. Bisecting diagonals make ABCD a parallelogram, while AC ≠ BD means it is not a rectangle.'
            },
            model: {
              vi: 'Độ dài AC = 2 × 25 = 50 cm và BD = 2 × 18 = 36 cm. Vì O là trung điểm của cả AC và BD nên theo dấu hiệu nhận biết, ABCD là hình bình hành. Tuy nhiên AC = 50 cm khác BD = 36 cm nên khung chưa phải hình chữ nhật.',
              en: 'AC = 2 × 25 = 50 cm and BD = 2 × 18 = 36 cm. Since O is the midpoint of both AC and BD, ABCD is a parallelogram. Because AC = 50 cm ≠ BD = 36 cm, it is not a rectangle.'
            },
            points: [
              { vi: 'Tính đúng AC = 50 cm và BD = 36 cm.', en: 'Compute AC = 50 cm and BD = 36 cm.' },
              { vi: 'Nêu dấu hiệu hai đường chéo cắt nhau tại trung điểm mỗi đường ⇒ ABCD là hình bình hành.', en: 'Cite the bisecting-diagonals test ⇒ ABCD is a parallelogram.' },
              { vi: 'Chỉ ra AC ≠ BD nên không phải hình chữ nhật.', en: 'Note AC ≠ BD so the frame is not a rectangle.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8pa-r1',
            front: { vi: 'Định nghĩa hình bình hành?', en: 'Definition of a parallelogram?' },
            back: { vi: 'Tứ giác có các cạnh đối song song (AB // CD và AD // BC).', en: 'A quadrilateral with both pairs of opposite sides parallel.' }
          },
          {
            id: 'm8pa-r2',
            front: { vi: 'Ba tính chất chính của hình bình hành (Định lí 1)?', en: 'Three main properties of a parallelogram?' },
            back: { vi: 'Các cạnh đối bằng nhau; các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường.', en: 'Opposite sides equal; opposite angles equal; diagonals bisect each other.' }
          },
          {
            id: 'm8pa-r3',
            front: { vi: 'Quan hệ giữa hai góc kề một cạnh bất kì của hình bình hành?', en: 'Relationship between two adjacent angles of a parallelogram?' },
            back: { vi: 'Hai góc kề một cạnh luôn bù nhau (tổng bằng 180°).', en: 'They are supplementary (sum to 180°).' }
          },
          {
            id: 'm8pa-r4',
            front: { vi: 'Năm dấu hiệu nhận biết hình bình hành?', en: 'Five tests to prove a quadrilateral is a parallelogram?' },
            back: { vi: '2 cặp cạnh đối song song; 2 cặp cạnh đối bằng nhau; 1 cặp cạnh đối vừa song song vừa bằng nhau; các góc đối bằng nhau; 2 đường chéo cắt nhau tại trung điểm mỗi đường.', en: 'Both pairs parallel; both pairs equal; one pair both parallel and equal; opposite angles equal; diagonals bisect each other.' }
          },
          {
            id: 'm8pa-r5',
            front: { vi: 'Hai đường chéo hình bình hành có luôn bằng nhau không?', en: 'Are parallelogram diagonals always equal?' },
            back: { vi: 'Không! Chúng chỉ cắt nhau tại trung điểm mỗi đường; chỉ bằng nhau trong trường hợp đặc biệt có góc vuông (hình chữ nhật).', en: 'No! They bisect each other, and are equal only when the parallelogram has right angles (a rectangle).' }
          },
          {
            id: 'm8pa-r6',
            front: { vi: 'Vì sao AB // CD và AD = BC chưa đủ kết luận hình bình hành?', en: 'Why are AB // CD and AD = BC insufficient for a parallelogram?' },
            back: { vi: 'Vì cặp song song khác cặp bằng nhau — hình thang cân cũng thoả mãn điều kiện đó.', en: 'The parallel pair differs from the equal pair — an isosceles trapezoid also satisfies that.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
