/* Lesson: m8-angle-bisector — Tính chất đường phân giác của tam giác (Toán 8 KNTT · Chương IV Bài 17). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): triangular garden AB=6m, AC=9m, BC=10m (1m = 26px).
   * Exact coords: B(70,168), C(330,168), A(141.5,29.4); bisector foot D(174,168) => DB=4m, DC=6m. */
  var picHook = card([
    '<polygon points="141.5,29.4 70,168 330,168" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="141.5" y1="29.4" x2="174" y2="168" stroke="#b45309" stroke-width="3.2"/>',
    '<circle cx="174" cy="168" r="4.5" fill="#b45309"/>',
    '<path d="M128,56 A30,30 0 0,0 148,58" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<path d="M148,58 A30,30 0 0,0 166,47" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<text x="135" y="22" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="48" y="176" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="336" y="176" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="168" y="190" font-size="19" font-weight="700" fill="#b45309">D</text>',
    '<text x="64" y="100" font-size="18" font-weight="700" fill="#15803d">6 m</text>',
    '<text x="248" y="96" font-size="18" font-weight="700" fill="#15803d">9 m</text>',
    '<text x="114" y="160" font-size="18" font-weight="700" fill="#dc2626">?</text>',
    '<text x="248" y="160" font-size="18" font-weight="700" fill="#dc2626">?</text>',
    T(200, 214, 'Lối đi AD chia đôi góc A (BC = 10 m)', 'Path AD bisects ∠A (BC = 10 m)', { size: 18, weight: 700, fill: '#14532d' })
  ].join(''), 256);

  /* Chain 1: Angle bisector theorem on scalene A(148,26), B(56,164), C(344,164).
   * AB=165.86, AC=239.71 => D(173.8,164). */
  var picTheorem = card([
    '<polygon points="148,26 56,164 344,164" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="148" y1="26" x2="173.8" y2="164" stroke="#0f766e" stroke-width="3"/>',
    '<circle cx="173.8" cy="164" r="4.5" fill="#0f766e"/>',
    '<path d="M132,50 A29,29 0 0,0 153,55" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<path d="M153,55 A29,29 0 0,0 172,43" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<text x="142" y="20" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="34" y="172" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="350" y="172" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="168" y="186" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    T(200, 214, ['AD phân giác góc A', '⇒ DB / DC = AB / AC'], 'Angle bisector AD ⇒ DB / DC = AB / AC', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 264);

  /* Chain 2: Proof via BE // AD meeting ray CA at E.
   * Exact coords: A(196,86), B(124,162), C(346,162), D(209.2,162), E(102.6,38.7).
   * AE = AB = 104.7 and BE // AD. */
  var picProof = card([
    '<polygon points="196,86 124,162 346,162" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="196" y1="86" x2="102.6" y2="38.7" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>',
    '<line x1="124" y1="162" x2="102.6" y2="38.7" stroke="#0f766e" stroke-width="2.6"/>',
    '<line x1="196" y1="86" x2="209.2" y2="162" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="102.6" cy="38.7" r="4" fill="#7c3aed"/>',
    '<circle cx="209.2" cy="162" r="4" fill="#0f766e"/>',
    '<text x="80" y="38" font-size="19" font-weight="700" fill="#7c3aed">E</text>',
    '<text x="200" y="80" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="102" y="172" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="352" y="172" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="204" y="184" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    T(200, 212, ['Kẻ BE // AD ⇒ AE = AB', 'Thalès: DB/DC = AE/AC = AB/AC'], 'BE // AD ⇒ AE = AB; Thales gives DB/DC = AB/AC', { size: 18, weight: 700, fill: '#0f766e' })
  ].join(''), 264);

  /* Chain 3: Bisector vs Midpoint trap (scalene left vs isosceles right). */
  var picTrap = card([
    /* Left: scalene A(70,38), B(32,156), C(172,156); AB=124, AC=156 => D(94,156), M(102,156) */
    '<polygon points="68,38 30,156 174,156" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.2"/>',
    '<line x1="68" y1="38" x2="93.2" y2="156" stroke="#0f766e" stroke-width="2.6"/>',
    '<circle cx="93.2" cy="156" r="4" fill="#0f766e"/>',
    '<circle cx="102" cy="156" r="3.5" fill="#dc2626"/>',
    '<text x="62" y="30" font-size="18" font-weight="700" fill="#0f172a">A</text>',
    '<text x="80" y="178" font-size="18" font-weight="700" fill="#0f766e">D</text>',
    '<text x="104" y="178" font-size="18" font-weight="700" fill="#dc2626">M</text>',
    T(100, 206, ['AB ≠ AC ⇒ D ≠ M', '(lệch về cạnh ngắn)'], 'AB ≠ AC ⇒ D ≠ M', { size: 18, weight: 700, fill: '#b91c1c' }),

    '<line x1="200" y1="14" x2="200" y2="256" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',

    /* Right: isosceles A(300,38), B(232,156), C(368,156) => D = M = (300,156) */
    '<polygon points="300,38 232,156 368,156" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="300" y1="38" x2="300" y2="156" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="300" cy="156" r="4.5" fill="#0f766e"/>',
    '<text x="294" y="30" font-size="18" font-weight="700" fill="#0f172a">A</text>',
    '<text x="278" y="178" font-size="18" font-weight="700" fill="#0f766e">D≡M</text>',
    T(300, 206, ['Chỉ khi AB = AC', 'thì D trùng trung điểm'], 'Only if AB = AC: D = M', { size: 18, weight: 700, fill: '#0f766e' })
  ].join(''), 264);

  /* Connect figure (m8ab-p6): Isosceles triangle linking m7-triangle-medians-bisectors. */
  var picConnect = card([
    '<polygon points="200,26 80,164 320,164" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="200" y1="26" x2="200" y2="164" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="134" y1="90" x2="146" y2="100" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="254" y1="100" x2="266" y2="90" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<circle cx="200" cy="164" r="4.5" fill="#0f766e"/>',
    '<text x="194" y="20" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="58" y="172" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="326" y="172" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="180" y="186" font-size="19" font-weight="700" fill="#0f766e">D≡M</text>',
    T(200, 214, ['AB = AC ⇒ DB/DC = 1', '⇒ phân giác trùng trung tuyến'], 'AB = AC ⇒ DB/DC = 1 ⇒ bisector = median', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 264);

  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Tính chất đường phân giác', 'Angle bisector theorem', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 76, 'DB / DC = AB / AC (cùng phía)', 'DB / DC = AB / AC (same side)', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Cách tính khi biết tổng BC', 'Finding DB, DC from total BC', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 178, 'DB / BC = AB / (AB + AC)', 'Split BC in ratio AB : AC', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Bẫy cần tránh', 'Traps to avoid', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 280, 'Không đảo tỉ số · D = M chỉ khi AB = AC', 'Do not invert · D = M only if AB = AC', { size: 18, fill: '#1e293b' })
  ].join(''), 316);

  root.KL.registerLesson({
    id: 'm8-angle-bisector',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Kẻ tia phân giác của một góc tam giác: vì sao chân phân giác không ở chính giữa mà lệch về phía cạnh ngắn hơn?',
      en: 'Draw a triangle angle bisector: why does it land closer to the shorter adjacent side instead of the midpoint?'
    },
    terms: [
      { vi: 'đường phân giác của tam giác', en: 'angle bisector of a triangle' },
      { vi: 'cạnh kề', en: 'adjacent side' },
      { vi: 'cạnh đối diện', en: 'opposite side' },
      { vi: 'đoạn thẳng tỉ lệ', en: 'proportional segments' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất đường phân giác', en: 'The angle bisector property' }, url: 'https://www.youtube.com/watch?v=PYQgGcftnJk' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng đường phân giác', en: 'Lesson on angle bisectors' }, url: 'https://www.youtube.com/watch?v=oNhO2uKsnq0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Giải bài đường phân giác', en: 'Angle bisector exercises' }, url: 'https://www.youtube.com/watch?v=AtFMnEkpwuw' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Angle bisector theorem proof and examples', en: 'Angle bisector theorem proof and examples' },
        url: 'https://www.youtube.com/results?search_query=angle+bisector+theorem+proof+and+examples'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Triangle angle bisector theorem word problems', en: 'Triangle angle bisector theorem word problems' },
        url: 'https://www.youtube.com/results?search_query=triangle+angle+bisector+theorem+word+problems'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Một mảnh vườn hình tam giác ABC có AB = 6 m, AC = 9 m và BC = 10 m. Bác bảo vệ mở một lối đi thẳng AD chia đôi góc A để ra tới hàng rào BC.',
          en: 'A triangular garden ABC has AB = 6 m, AC = 9 m, and BC = 10 m. A straight path AD bisects angle A to reach fence BC.'
        },
        prompt: {
          vi: 'Điểm D chia hàng rào BC (10 m) thành hai đoạn DB và DC dài bao nhiêu?',
          en: 'How does point D split the 10 m fence BC into DB and DC?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Mảnh vườn tam giác ABC có AB = 6 m, AC = 9 m, BC = 10 m và lối đi AD chia đôi góc A',
            en: 'Triangular garden ABC with AB = 6 m, AC = 9 m, BC = 10 m and path AD bisecting angle A'
          }
        },
        options: [
          { text: { vi: 'DB = 5 m và DC = 5 m (vì tia phân giác luôn đi qua trung điểm BC)', en: 'DB = 5 m and DC = 5 m (since a bisector always hits the midpoint)' } },
          { text: { vi: 'DB = 4 m và DC = 6 m (chia theo đúng tỉ số 6 : 9 = 2 : 3)', en: 'DB = 4 m and DC = 6 m (split in exact ratio 6 : 9 = 2 : 3)' } },
          { text: { vi: 'DB = 6 m và DC = 4 m (lệch về phía cạnh dài hơn AC)', en: 'DB = 6 m and DC = 4 m (shifted toward the longer side AC)' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Đúng là DB = 4 m và DC = 6 m! Đường phân giác AD chia BC theo đúng tỉ số hai cạnh kề AB : AC = 6 : 9 = 2 : 3, nên DB = 10 × 2 / 5 = 4 m và DC = 6 m.',
          en: 'DB = 4 m and DC = 6 m! Angle bisector AD splits BC in the exact ratio AB : AC = 6 : 9 = 2 : 3, giving DB = 4 m and DC = 6 m.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo đỉnh A sang trái, sang phải và đặt tam giác cân để quan sát mối liên hệ giữa tỉ số AB / AC và DB / DC.',
          en: 'Drag vertex A left, right, and to the isosceles center to compare AB / AC with DB / DC.'
        },
        widget: 'm8-angle-bisector/bisector-drag',
        tasks: [
          {
            id: 'left',
            text: { vi: 'Kéo A sang trái (AB ngắn hơn AC) để thấy D lệch về phía B và DB/DC = AB/AC.', en: 'Move A left (AB < AC) to see D shift toward B while DB/DC = AB/AC.' },
            auto: true
          },
          {
            id: 'iso',
            text: { vi: 'Bấm "Đặt tam giác cân (AB = AC)" để thấy lúc nào D trùng trung điểm M.', en: 'Click "Set isosceles (AB = AC)" to see when D matches midpoint M.' },
            auto: true
          },
          {
            id: 'right',
            text: { vi: 'Kéo A sang phải (AB dài hơn AC) để kiểm chứng DB > DC và hai tỉ số vẫn bằng nhau.', en: 'Move A right (AB > AC) to verify DB > DC while both ratios stay equal.' },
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
                  vi: 'Đường phân giác góc A chia cạnh đối diện tỉ lệ với hai cạnh kề: DB/DC = AB/AC.',
                  en: 'Angle bisector AD divides the opposite side proportionally to the adjacent sides: DB/DC = AB/AC.'
                },
                svg: picTheorem,
                alt: { vi: 'Đường phân giác AD của tam giác ABC chia BC theo tỉ số DB / DC = AB / AC', en: 'Angle bisector AD of triangle ABC dividing BC in ratio DB / DC = AB / AC' }
              },
              {
                text: {
                  vi: 'Kẻ BE // AD cắt tia CA tại E được AE = AB; theo Thalès trong ΔCEB: DB/DC = AE/AC = AB/AC.',
                  en: 'Draw BE // AD meeting ray CA at E so AE = AB; Thales in ΔCEB gives DB/DC = AE/AC = AB/AC.'
                },
                svg: picProof,
                alt: { vi: 'Chứng minh tính chất đường phân giác bằng cách kẻ BE song song AD và dùng định lí Thalès', en: 'Proof of the angle bisector theorem by drawing BE parallel to AD and applying Thales' }
              },
              {
                text: {
                  vi: 'Khi AB ≠ AC thì D lệch về cạnh ngắn hơn; D chỉ trùng trung điểm BC khi AB = AC.',
                  en: 'When AB ≠ AC, D shifts toward the shorter side; D matches the midpoint only when AB = AC.'
                },
                svg: picTrap,
                alt: { vi: 'So sánh tam giác thường có D khác trung điểm M với tam giác cân có D trùng M', en: 'Comparing a scalene triangle where D ≠ M with an isosceles triangle where D = M' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Cẩn thận chiều tỉ số: đoạn kề cạnh AB là DB nằm ở tử số cùng phía với AB (DB / DC = AB / AC). Không bao giờ đảo ngược thành DB / DC = AC / AB.',
              en: 'Watch the ratio order: segment DB sits on the same side as AB, so DB / DC = AB / AC. Never invert it to DB / DC = AC / AB.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8ab-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong tam giác ABC, AD là đường phân giác góc A (D thuộc BC). Biết AB < AC, so sánh nào sau đây đúng?',
                en: 'In triangle ABC, AD bisects angle A (D on BC). If AB < AC, which comparison is true?'
              },
              explain: {
                vi: 'Vì DB / DC = AB / AC và AB < AC nên DB / DC < 1, suy ra DB < DC.',
                en: 'Since DB / DC = AB / AC and AB < AC, we get DB / DC < 1, so DB < DC.'
              },
              options: [
                {
                  text: { vi: 'DB < DC (D nằm gần B hơn)', en: 'DB < DC (D is closer to B)' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Cạnh AB ngắn hơn nên đoạn kề DB cũng ngắn hơn DC.', en: 'Correct! Because AB is shorter, adjacent segment DB is shorter than DC.' }
                },
                {
                  text: { vi: 'DB > DC (D nằm gần C hơn)', en: 'DB > DC (D is closer to C)' },
                  feedback: { vi: 'DB tỉ lệ thuận với AB, không phải tỉ lệ nghịch.', en: 'DB is directly proportional to AB, not inversely proportional.' }
                },
                {
                  text: { vi: 'DB = DC (D là trung điểm BC)', en: 'DB = DC (D is the midpoint of BC)' },
                  feedback: { vi: 'DB = DC chỉ xảy ra khi AB = AC (tam giác cân tại A).', en: 'DB = DC holds only when AB = AC (isosceles at A).' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt tính chất đường phân giác, cách tính khi biết tổng cạnh đối và các bẫy hay gặp', en: 'Summary of the angle bisector theorem, total-side split, and common traps' }
        },
        keyPoints: [
          {
            text: { vi: 'Phân giác AD chia BC theo tỉ số hai cạnh kề: DB/DC = AB/AC.', en: 'Bisector AD splits BC by adjacent sides: DB/DC = AB/AC.' },
            svg: picTheorem,
            alt: { vi: 'Tỉ lệ thức đường phân giác DB/DC = AB/AC', en: 'Angle bisector proportion DB/DC = AB/AC' }
          },
          {
            text: { vi: 'Chứng minh bằng cách kẻ đường song song và áp dụng định lí Thalès.', en: 'Proved by drawing a parallel line and applying Thales.' },
            svg: picProof,
            alt: { vi: 'Chứng minh qua BE song song AD', en: 'Proof via BE parallel to AD' }
          },
          {
            text: { vi: 'Đường phân giác trùng trung tuyến khi và chỉ khi AB = AC.', en: 'The bisector coincides with the median iff AB = AC.' },
            svg: picTrap,
            alt: { vi: 'Phân biệt chân phân giác và trung điểm', en: 'Bisector foot vs midpoint' }
          }
        ],
        links: [
          {
            lesson: 'm8-thales',
            note: {
              vi: 'Chứng minh tính chất đường phân giác dựa trực tiếp vào định lí Thalès sau khi kẻ BE // AD.',
              en: 'The angle bisector theorem is proved directly from Thales after drawing BE // AD.'
            }
          },
          {
            lesson: 'm7-triangle-medians-bisectors',
            note: {
              vi: 'Ôn lại khái niệm đường trung tuyến, đường phân giác lớp 7 để phân biệt rõ hai đường này.',
              en: 'Review Grade 7 medians and angle bisectors to clearly tell them apart.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8ab-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có AD là đường phân giác góc A (D thuộc BC). Biết AB = 8 cm, AC = 12 cm và DB = 4 cm. Độ dài DC bằng bao nhiêu?',
              en: 'In triangle ABC, AD bisects angle A (D on BC). Given AB = 8 cm, AC = 12 cm, and DB = 4 cm, what is DC?'
            },
            explain: {
              vi: 'Theo tính chất đường phân giác: DB / DC = AB / AC ⇒ 4 / DC = 8 / 12 = 2 / 3 ⇒ DC = 4 × 3 : 2 = 6 cm.',
              en: 'By the angle bisector theorem: DB / DC = AB / AC ⇒ 4 / DC = 8 / 12 = 2 / 3 ⇒ DC = 6 cm.'
            },
            options: [
              {
                text: { vi: '6 cm', en: '6 cm' },
                correct: true,
                feedback: { vi: 'Chính xác! Vì 8 : 12 = 2 : 3 nên DC = 4 × 12 : 8 = 6 cm.', en: 'Correct! Since 8 : 12 = 2 : 3, DC = 4 × 12 : 8 = 6 cm.' }
              },
              {
                text: { vi: '8 cm', en: '8 cm' },
                feedback: { vi: 'Em đã lấy 4 + (12 − 8) = 8 thay vì nhân theo tỉ số 8 : 12.', en: 'You added the difference 12 − 8 = 4 instead of using the ratio 8 : 12.' }
              },
              {
                text: { vi: '4 cm', en: '4 cm' },
                feedback: { vi: '4 cm chỉ đúng nếu AB = AC, còn ở đây AC dài gấp rưỡi AB.', en: '4 cm would require AB = AC, while AC is 1.5 times AB.' }
              }
            ]
          },
          {
            id: 'm8ab-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho ΔABC có AD là phân giác góc A, AB = 6 cm, AC = 9 cm, DB = 4 cm. Huy viết: "DB / DC = AC / AB nên 4 / DC = 9 / 6 ⇒ DC = 2,67 cm." Huy sai ở đâu?',
              en: 'In ΔABC, AD bisects ∠A with AB = 6 cm, AC = 9 cm, DB = 4 cm. Huy wrote: "DB / DC = AC / AB so 4 / DC = 9 / 6 ⇒ DC = 2.67 cm." What is Huy’s error?'
            },
            explain: {
              vi: 'Huy đã đảo ngược vế phải thành AC / AB. Đúng phải là DB / DC = AB / AC = 6 / 9 ⇒ DC = 4 × 9 : 6 = 6 cm.',
              en: 'Huy inverted the right side to AC / AB. It must be DB / DC = AB / AC = 6 / 9, giving DC = 6 cm.'
            },
            options: [
              {
                text: { vi: 'Huy đảo ngược tỉ số hai cạnh kề thành AC / AB thay vì AB / AC', en: 'Huy inverted the adjacent-side ratio to AC / AB instead of AB / AC' },
                correct: true,
                feedback: { vi: 'Bắt lỗi cực chuẩn! DB kề cạnh AB nên phải viết DB / DC = AB / AC ⇒ DC = 6 cm.', en: 'Spot on! DB is adjacent to AB, so DB / DC = AB / AC ⇒ DC = 6 cm.' }
              },
              {
                text: { vi: 'Huy chia sai 4 × 6 : 9', en: 'Huy computed 4 × 6 : 9 wrongly' },
                feedback: { vi: '24 : 9 ≈ 2,67 là phép tính đúng; lỗi nằm ở việc lập ngược tỉ lệ thức ban đầu.', en: '24 / 9 ≈ 2.67 is arithmetically right; the mistake is the inverted proportion.' }
              },
              {
                text: { vi: 'Huy làm đúng vì cạnh AC dài hơn nên đoạn DC phải ngắn hơn DB', en: 'Huy is right because longer AC forces shorter DC' },
                feedback: { vi: 'Ngược lại: cạnh kề dài hơn thì đoạn đối diện tương ứng cũng dài hơn.', en: 'The opposite is true: the longer adjacent side pairs with the longer segment.' }
              }
            ]
          },
          {
            id: 'm8ab-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có AB = 6 cm, AC = 10 cm và BC = 8 cm. Đường phân giác góc A cắt BC tại D. Độ dài đoạn DB bằng bao nhiêu?',
              en: 'Triangle ABC has AB = 6 cm, AC = 10 cm, and BC = 8 cm. The bisector of angle A meets BC at D. What is DB?'
            },
            explain: {
              vi: 'Ta có DB / DC = AB / AC = 6 / 10 = 3 / 5. Suy ra DB / (DB + DC) = 3 / (3 + 5) = 3 / 8 ⇒ DB = 8 × 3 : 8 = 3 cm.',
              en: 'DB / DC = AB / AC = 6 / 10 = 3 / 5, so DB / BC = 3 / (3 + 5) = 3 / 8 ⇒ DB = 3 cm.'
            },
            options: [
              {
                text: { vi: '3 cm', en: '3 cm' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! DB chiếm 6 / (6 + 10) = 3/8 của 8 cm, tức 3 cm (còn DC = 5 cm).', en: 'Well done! DB is 6 / (6 + 10) = 3/8 of 8 cm, which is 3 cm (and DC = 5 cm).' }
              },
              {
                text: { vi: '4 cm', en: '4 cm' },
                feedback: { vi: '4 cm là một nửa BC, chỉ đúng khi AB = AC.', en: '4 cm is half of BC, which only holds if AB = AC.' }
              },
              {
                text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: '5 cm là độ dài đoạn DC (kề cạnh dài hơn AC = 10 cm), không phải DB.', en: '5 cm is segment DC (adjacent to longer AC = 10 cm), not DB.' }
              }
            ]
          },
          {
            id: 'm8ab-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong tam giác ABC có phân giác AD, nếu giữ nguyên độ dài AB và BC nhưng kéo dài cạnh AC lớn hơn trước, chân phân giác D dịch chuyển thế nào trên BC?',
              en: 'In triangle ABC with angle bisector AD, if AB and BC stay fixed while side AC becomes longer, how does foot D move along BC?'
            },
            explain: {
              vi: 'Khi AC tăng còn AB không đổi, tỉ số DB / DC = AB / AC giảm đi; vì tổng DB + DC = BC không đổi nên DB giảm và D dịch gần về phía B hơn.',
              en: 'Increasing AC while fixing AB lowers DB / DC = AB / AC; with fixed BC, DB shrinks so D moves closer to B.'
            },
            options: [
              {
                text: { vi: 'D dịch chuyển lại gần đỉnh B hơn', en: 'D moves closer to vertex B' },
                correct: true,
                feedback: { vi: 'Rất nhạy bén! Tỉ số AB / AC nhỏ đi kéo theo DB nhỏ đi nên D tiến gần B.', en: 'Sharp thinking! A smaller AB / AC ratio shrinks DB, pulling D toward B.' }
              },
              {
                text: { vi: 'D dịch chuyển lại gần đỉnh C hơn', en: 'D moves closer to vertex C' },
                feedback: { vi: 'Nếu D gần C hơn thì DB sẽ lớn lên, trái với việc AB / AC đang giảm.', en: 'Moving toward C would increase DB, contradicting the smaller AB / AC ratio.' }
              },
              {
                text: { vi: 'D đứng yên vì cạnh BC không thay đổi độ dài', en: 'D stays put because side BC keeps the same length' },
                feedback: { vi: 'Vị trí D phụ thuộc vào tỉ số AB : AC chứ không chỉ độ dài BC.', en: 'The position of D depends on the ratio AB : AC, not just BC.' }
              }
            ]
          },
          {
            id: 'm8ab-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trên cạnh BC của tam giác ABC (AB = 8 cm, AC = 12 cm), lấy điểm D sao cho DB = 4 cm và DC = 6 cm. Khẳng định nào đúng về đoạn AD?',
              en: 'On side BC of triangle ABC (AB = 8 cm, AC = 12 cm), point D satisfies DB = 4 cm and DC = 6 cm. What is true about AD?'
            },
            explain: {
              vi: 'Ta có DB / DC = 4 / 6 = 2 / 3 và AB / AC = 8 / 12 = 2 / 3. Theo chú ý đảo trong SGK, vì D nằm giữa B và C với DB / DC = AB / AC nên AD là đường phân giác góc A.',
              en: 'DB / DC = 4 / 6 = 2 / 3 = AB / AC = 8 / 12. Since D lies between B and C with DB / DC = AB / AC, AD is the angle bisector of angle A.'
            },
            options: [
              {
                text: { vi: 'AD là đường phân giác của góc A', en: 'AD is the angle bisector of angle A' },
                correct: true,
                feedback: { vi: 'Chính xác! Tỉ số DB : DC = 4 : 6 = 8 : 12 = AB : AC khẳng định AD chia đôi góc A.', en: 'Correct! DB : DC = 4 : 6 = 8 : 12 = AB : AC confirms AD bisects angle A.' }
              },
              {
                text: { vi: 'AD là đường trung tuyến ứng với cạnh BC', en: 'AD is the median to side BC' },
                feedback: { vi: 'DB = 4 cm khác DC = 6 cm nên D không phải trung điểm BC.', en: 'DB = 4 cm ≠ DC = 6 cm, so D is not the midpoint of BC.' }
              },
              {
                text: { vi: 'AD vuông góc với cạnh BC tại D', en: 'AD is perpendicular to BC at D' },
                feedback: { vi: 'Tỉ số DB / DC = AB / AC cho biết tính chất phân giác, không suy ra góc vuông.', en: 'DB / DC = AB / AC identifies the angle bisector, not a right angle.' }
              }
            ]
          },
          {
            id: 'm8ab-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Tam giác cân ABC tại A có đường phân giác AD trùng với đường trung tuyến AM', en: 'Isosceles triangle ABC at A where angle bisector AD coincides with median AM' }
            },
            prompt: {
              vi: 'Nối với bài Đường trung tuyến và phân giác lớp 7: dựa vào tỉ lệ thức DB / DC = AB / AC, khi nào đường phân giác AD của tam giác ABC trùng với đường trung tuyến AM?',
              en: 'Connecting Grade 7 Medians and Bisectors: using DB / DC = AB / AC, when does angle bisector AD coincide with median AM?'
            },
            explain: {
              vi: 'Để D trùng trung điểm M của BC thì cần DB = DC, tức DB / DC = 1. Do DB / DC = AB / AC nên điều này xảy ra khi và chỉ khi AB = AC (tam giác ABC cân tại A).',
              en: 'For D to match midpoint M of BC we need DB = DC, so DB / DC = 1. Since DB / DC = AB / AC, this happens iff AB = AC (isosceles at A).'
            },
            options: [
              {
                text: { vi: 'Khi và chỉ khi AB = AC (tam giác ABC cân tại A)', en: 'If and only if AB = AC (triangle ABC is isosceles at A)' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! AB = AC kéo theo DB / DC = 1 nên DB = DC, giải thích gọn gàng kiến thức lớp 7.', en: 'Exact! AB = AC forces DB / DC = 1 so DB = DC, cleanly explaining the Grade 7 fact.' }
              },
              {
                text: { vi: 'Khi góc A bằng 90° dù AB và AC dài ngắn khác nhau', en: 'Whenever angle A is 90°, even if AB ≠ AC' },
                feedback: { vi: 'Trong tam giác vuông không cân (ví dụ 3-4-5), DB / DC = 3 / 4 ≠ 1 nên D không phải trung điểm.', en: 'In a non-isosceles right triangle (like 3-4-5), DB / DC = 3 / 4 ≠ 1 so D is not the midpoint.' }
              },
              {
                text: { vi: 'Trong mọi tam giác có ba góc đều nhọn', en: 'In every acute triangle' },
                feedback: { vi: 'Tam giác nhọn có hai cạnh kề khác nhau vẫn cho DB ≠ DC.', en: 'An acute triangle with unequal adjacent sides still gives DB ≠ DC.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng tính chất đường phân giác vào chia đất công viên, thiết kế khung gỗ và dựng hình chỉ bằng thước thẳng.',
          en: 'Apply the angle bisector theorem to park planning, frame sizing, and ruler-only layout.'
        },
        questions: [
          {
            id: 'm8ab-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một công viên hình tam giác ABC có ba cạnh AB = 30 m, AC = 45 m và BC = 50 m. Lối đi thẳng AD chia đôi góc A gặp cạnh BC tại cổng D. Khoảng cách từ cổng D đến góc B là bao nhiêu?',
              en: 'A triangular park ABC has sides AB = 30 m, AC = 45 m, and BC = 50 m. A path AD bisects angle A and meets BC at gate D. How far is gate D from corner B?'
            },
            explain: {
              vi: 'DB / DC = AB / AC = 30 / 45 = 2 / 3. Vậy DB = 50 × 2 : (2 + 3) = 20 m (và DC = 30 m).',
              en: 'DB / DC = AB / AC = 30 / 45 = 2 / 3. Thus DB = 50 × 2 / (2 + 3) = 20 m (and DC = 30 m).'
            },
            options: [
              {
                text: { vi: '20 m', en: '20 m' },
                correct: true,
                feedback: { vi: 'Chính xác! Tỉ số 30 : 45 = 2 : 3 chia 50 m thành DB = 20 m và DC = 30 m.', en: 'Correct! Ratio 30 : 45 = 2 : 3 splits 50 m into DB = 20 m and DC = 30 m.' }
              },
              {
                text: { vi: '25 m', en: '25 m' },
                feedback: { vi: '25 m là điểm chính giữa BC; vì AB < AC nên cổng D phải gần B hơn.', en: '25 m is the midpoint; since AB < AC, gate D lies closer to B.' }
              },
              {
                text: { vi: '30 m', en: '30 m' },
                feedback: { vi: '30 m là khoảng cách DC (kề cạnh dài hơn AC = 45 m), còn đề hỏi DB.', en: '30 m is distance DC (next to longer AC = 45 m), not DB.' }
              }
            ]
          },
          {
            id: 'm8ab-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khung diều tam giác ABC có AB = 15 cm, AC = 25 cm và thanh nan AD chia đôi góc A. Biết đoạn BD = 6 cm, tổng độ dài cạnh đáy BC của khung diều là bao nhiêu?',
              en: 'A triangular kite frame ABC has AB = 15 cm, AC = 25 cm, and strut AD bisecting angle A. If BD = 6 cm, what is the full base BC?'
            },
            explain: {
              vi: 'Ta có BD / DC = AB / AC = 15 / 25 = 3 / 5 ⇒ 6 / DC = 3 / 5 ⇒ DC = 10 cm. Suy ra BC = 6 + 10 = 16 cm.',
              en: 'BD / DC = AB / AC = 15 / 25 = 3 / 5 ⇒ 6 / DC = 3 / 5 ⇒ DC = 10 cm. Thus BC = 6 + 10 = 16 cm.'
            },
            options: [
              {
                text: { vi: '10 cm', en: '10 cm' },
                feedback: { vi: '10 cm mới là đoạn DC; đề hỏi tổng cả cạnh BC = BD + DC.', en: '10 cm is only segment DC; add BD + DC for the full base BC.' }
              },
              {
                text: { vi: '16 cm', en: '16 cm' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! DC = 10 cm nên cả cạnh BC = 6 + 10 = 16 cm.', en: 'Spot on! DC = 10 cm, so full base BC = 6 + 10 = 16 cm.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: '12 cm là giả sử BD = DC = 6 cm, không đúng vì AB ≠ AC.', en: '12 cm assumes BD = DC = 6 cm, which fails since AB ≠ AC.' }
              }
            ]
          },
          {
            id: 'm8ab-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Em có một tấm bìa tam giác ABC kích thước AB = 12 cm, AC = 18 cm, BC = 15 cm nhưng không có thước đo góc hay compa — chỉ có thước kẻ có vạch cm. Làm thế nào để xác định đúng điểm D trên BC để vẽ tia phân giác AD?',
              en: 'You have a cardboard triangle ABC with AB = 12 cm, AC = 18 cm, BC = 15 cm, and only a centimeter ruler (no protractor or compass). How do you locate D on BC to draw angle bisector AD?'
            },
            explain: {
              vi: 'Tính tỉ số AB / AC = 12 / 18 = 2 / 3. Chia BC = 15 cm theo tỉ số 2 : 3 được DB = 6 cm và DC = 9 cm. Đo từ B dọc BC đúng 6 cm đánh dấu D rồi nối A với D.',
              en: 'Compute AB / AC = 12 / 18 = 2 / 3. Split BC = 15 cm in ratio 2 : 3 to get DB = 6 cm and DC = 9 cm. Measure 6 cm from B along BC to mark D, then draw AD.'
            },
            model: {
              vi: 'Ta cần điểm D thuộc BC sao cho DB / DC = AB / AC = 12 / 18 = 2 / 3. Vì DB + DC = 15 cm nên DB = 15 × 2 : 5 = 6 cm (và DC = 9 cm). Chỉ cần dùng thước kẻ đo từ B dọc cạnh BC đúng 6 cm để chấm điểm D rồi kẻ đoạn AD — đó chính là tia phân giác góc A.',
              en: 'We need D on BC with DB / DC = AB / AC = 12 / 18 = 2 / 3. Since DB + DC = 15 cm, DB = 15 × 2 / 5 = 6 cm (and DC = 9 cm). Measure 6 cm from B along BC with the ruler to mark D, then connect A to D.'
            },
            points: [
              { vi: 'Lập đúng tỉ số DB / DC = AB / AC = 12 / 18 = 2 / 3.', en: 'Set up DB / DC = AB / AC = 12 / 18 = 2 / 3.' },
              { vi: 'Tính đúng DB = 6 cm (và DC = 9 cm) từ tổng BC = 15 cm.', en: 'Compute DB = 6 cm (and DC = 9 cm) from BC = 15 cm.' },
              { vi: 'Dùng thước đo 6 cm từ B trên cạnh BC để đánh dấu D và nối AD.', en: 'Measure 6 cm from B along BC to mark D and draw AD.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm8ab-r1',
            front: { vi: 'Định lí tính chất đường phân giác trong tam giác ABC (AD phân giác góc A)?', en: 'Statement of the angle bisector theorem in ΔABC (AD bisects ∠A)?' },
            back: { vi: 'Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề: DB / DC = AB / AC.', en: 'The bisector divides the opposite side proportionally to the adjacent sides: DB / DC = AB / AC.' }
          },
          {
            id: 'm8ab-r2',
            front: { vi: 'Ý tưởng chính để chứng minh DB / DC = AB / AC?', en: 'Key idea to prove DB / DC = AB / AC?' },
            back: { vi: 'Kẻ BE // AD cắt tia CA tại E để tạo ΔAEB cân (AE = AB), rồi dùng định lí Thalès trong ΔCEB.', en: 'Draw BE // AD meeting ray CA at E to get isosceles ΔAEB (AE = AB), then apply Thales in ΔCEB.' }
          },
          {
            id: 'm8ab-r3',
            front: { vi: 'Khi biết AB, AC và tổng cạnh đối BC, tính DB thế nào?', en: 'Given AB, AC, and total BC, how do you compute DB?' },
            back: { vi: 'DB = BC × AB / (AB + AC) (chia BC theo đúng tỉ số AB : AC).', en: 'DB = BC × AB / (AB + AC) (split BC in ratio AB : AC).' }
          },
          {
            id: 'm8ab-r4',
            front: { vi: 'Khi nào chân đường phân giác D trùng trung điểm cạnh đối BC?', en: 'When does angle bisector foot D match the midpoint of BC?' },
            back: { vi: 'Khi và chỉ khi AB = AC (tam giác cân tại A).', en: 'If and only if AB = AC (triangle is isosceles at A).' }
          },
          {
            id: 'm8ab-r5',
            front: { vi: 'Nhận biết ngược: D thuộc BC thoả DB / DC = AB / AC thì suy ra gì?', en: 'Converse check: if D on BC satisfies DB / DC = AB / AC, what follows?' },
            back: { vi: 'AD là đường phân giác của góc A.', en: 'AD is the angle bisector of angle A.' }
          },
          {
            id: 'm8ab-r6',
            front: { vi: 'Lỗi lập tỉ lệ hay gặp nhất với đường phân giác?', en: 'Most common mistake with the angle bisector theorem?' },
            back: { vi: 'Đảo ngược tỉ số thành DB / DC = AC / AB, hoặc tưởng lầm D luôn là trung điểm BC.', en: 'Inverting the ratio to DB / DC = AC / AB, or assuming D is always the midpoint.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
