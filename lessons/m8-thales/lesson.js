/* Lesson: m8-thales — Định lí Thalès trong tam giác (Toán 8 KNTT · Chương IV Bài 15). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): measuring segment EC across a canal.
   * Exact coords: A(200,26), B(64,174), C(336,174); t=0.4 => D(145.6,85.2), E(254.4,85.2). */
  var picHook = card([
    '<rect x="16" y="106" width="368" height="72" rx="8" fill="#dbeafe" stroke="#93c5fd"/>',
    '<polygon points="200,26 64,174 336,174" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="145.6" y1="85.2" x2="254.4" y2="85.2" stroke="#0f766e" stroke-width="2.8"/>',
    '<line x1="64" y1="174" x2="336" y2="174" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="200" cy="26" r="4" fill="#1d4ed8"/>',
    '<circle cx="145.6" cy="85.2" r="4" fill="#0f766e"/>',
    '<circle cx="254.4" cy="85.2" r="4" fill="#0f766e"/>',
    '<circle cx="64" cy="174" r="4" fill="#1d4ed8"/>',
    '<circle cx="336" cy="174" r="4" fill="#1d4ed8"/>',
    '<text x="194" y="20" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="120" y="88" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    '<text x="262" y="88" font-size="19" font-weight="700" fill="#0f766e">E</text>',
    '<text x="42" y="182" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="342" y="182" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="132" y="56" font-size="18" font-weight="700" fill="#1d4ed8">8 m</text>',
    '<text x="234" y="56" font-size="18" font-weight="700" fill="#1d4ed8">10 m</text>',
    '<text x="50" y="138" font-size="18" font-weight="700" fill="#b45309">12 m</text>',
    '<text x="314" y="138" font-size="18" font-weight="700" fill="#dc2626">?</text>',
    T(200, 146, 'Kênh nước (DE // BC)', 'Canal (DE // BC)', { size: 18, weight: 700, fill: '#1e3a8a' }),
    T(200, 212, 'Đo bờ gần để tính EC', 'Measure near bank to find EC', { size: 18, fill: '#334155' })
  ].join(''), 252);

  /* Chain 1: Segment ratio & proportional segments. Scale: 1 cm = 18 px (AB=72, CD=108, EF=108, GH=162). */
  var picRatios = card([
    '<line x1="24" y1="54" x2="96" y2="54" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="24" y1="100" x2="132" y2="100" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="204" y1="54" x2="312" y2="54" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="204" y1="100" x2="366" y2="100" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>',
    '<text x="24" y="42" font-size="18" font-weight="700" fill="#1d4ed8">AB = 4 cm</text>',
    '<text x="24" y="88" font-size="18" font-weight="700" fill="#0f766e">CD = 6 cm</text>',
    '<text x="204" y="42" font-size="18" font-weight="700" fill="#1d4ed8">EF = 6 cm</text>',
    '<text x="204" y="88" font-size="18" font-weight="700" fill="#0f766e">GH = 9 cm</text>',
    '<rect x="20" y="124" width="360" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>',
    '<text x="200" y="153" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">AB : CD = 2 : 3 = EF : GH</text>',
    T(200, 198, ['Cùng đơn vị đo:', 'hai cặp đoạn thẳng tỉ lệ'], 'Same unit: proportional segments', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 256);

  /* Chain 2: Direct Thales + corollary on scalene triangle A(160,24), B(54,166), C(346,166), t=1/3.
   * M(124.7,71.3), N(222,71.3). */
  var picDirect = card([
    '<polygon points="160,24 54,166 346,166" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="124.7" y1="71.3" x2="222" y2="71.3" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="54" y1="166" x2="346" y2="166" stroke="#0f766e" stroke-width="3"/>',
    '<polyline points="170,66 179,71 170,76" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<polyline points="196,161 205,166 196,171" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<text x="154" y="19" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="32" y="174" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="352" y="174" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="98" y="76" font-size="19" font-weight="700" fill="#0f766e">M</text>',
    '<text x="230" y="76" font-size="19" font-weight="700" fill="#0f766e">N</text>',
    '<text x="180" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">MN // BC</text>',
    T(200, 198, ['AM/AB = AN/AC = MN/BC', 'và AM/MB = AN/NC'], 'Parallel line splits sides proportionally', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 258);

  /* Chain 3: Converse Thales on A(168,26), B(56,162), C(344,162).
   * Parallel cut t=0.4: M(123.2,80.4), N(238.4,80.4). Non-parallel cut t2=0.7: K(291.2,121.2). */
  var picConverse = card([
    '<polygon points="168,26 56,162 344,162" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="123.2" y1="80.4" x2="238.4" y2="80.4" stroke="#15803d" stroke-width="3"/>',
    '<line x1="123.2" y1="80.4" x2="291.2" y2="121.2" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"/>',
    '<text x="162" y="21" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="34" y="170" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="350" y="170" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="98" y="84" font-size="19" font-weight="700" fill="#15803d">M</text>',
    '<text x="246" y="82" font-size="19" font-weight="700" fill="#15803d">N</text>',
    '<text x="298" y="126" font-size="19" font-weight="700" fill="#dc2626">K</text>',
    T(200, 196, ['✓ AM/MB = AN/NC ⇒ MN // BC', '✗ MK tỉ số lệch ⇒ không // BC'], 'Equal ratios ⇒ parallel; unequal ⇒ tilted', { size: 18, weight: 700, fill: '#15803d' })
  ].join(''), 258);

  /* Practice 1 figure: A(190,22), B(64,170), C(336,170); t=6/15=0.4 => D(139.6,81.2), E(248.4,81.2). */
  var picP1 = card([
    '<polygon points="190,22 64,170 336,170" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="139.6" y1="81.2" x2="248.4" y2="81.2" stroke="#0f766e" stroke-width="2.8"/>',
    '<text x="184" y="18" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="42" y="178" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="342" y="178" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="114" y="86" font-size="19" font-weight="700" fill="#0f766e">D</text>',
    '<text x="256" y="86" font-size="19" font-weight="700" fill="#0f766e">E</text>',
    '<text x="142" y="54" font-size="18" font-weight="700" fill="#1d4ed8">6</text>',
    '<text x="82" y="132" font-size="18" font-weight="700" fill="#1d4ed8">9</text>',
    '<text x="228" y="54" font-size="18" font-weight="700" fill="#1d4ed8">8</text>',
    '<text x="300" y="132" font-size="18" font-weight="700" fill="#dc2626">x</text>',
    T(200, 204, 'Cho DE // BC, tìm x = EC', 'Given DE // BC, find x = EC', { size: 18, weight: 700, fill: '#0f766e' })
  ].join(''), 246);

  /* Connect figure (m8th-p6): Parallelogram ABCD with PQ // BC cutting AC at O.
   * A(90,34), B(270,34), C(330,154), D(150,154); t=0.4 => P(162,34), Q(222,154), O(186,82). */
  var picConnect = card([
    '<polygon points="90,34 270,34 330,154 150,154" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="90" y1="34" x2="330" y2="154" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/>',
    '<line x1="162" y1="34" x2="222" y2="154" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="186" cy="82" r="4.5" fill="#dc2626"/>',
    '<text x="70" y="36" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="276" y="36" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="336" y="162" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="128" y="162" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="156" y="24" font-size="19" font-weight="700" fill="#0f766e">P</text>',
    '<text x="218" y="176" font-size="19" font-weight="700" fill="#0f766e">Q</text>',
    '<text x="196" y="80" font-size="19" font-weight="700" fill="#dc2626">O</text>',
    T(200, 206, ['Hình bình hành ABCD, PQ // BC', '⇒ AO/AC = AP/AB'], 'Parallelogram ABCD, PQ // BC ⇒ AO/AC = AP/AB', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 264);

  /* Summary diagram: 3 stacked horizontal boxes, width 376 */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Thuận và hệ quả: MN // BC', 'Direct & corollary: MN // BC', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 76, 'AM/AB = AN/AC = MN/BC', 'and AM/MB = AN/NC', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Thalès đảo: kiểm tra song song', 'Converse: prove parallel lines', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 178, 'AM/MB = AN/NC ⇒ MN // BC', 'Equal side ratios ⇒ MN // BC', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Bẫy hay gặp', 'Common trap', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 280, 'Ghép đúng cặp đoạn tương ứng', 'Match corresponding segments', { size: 18, fill: '#1e293b' })
  ].join(''), 316);

  root.KL.registerLesson({
    id: 'm8-thales',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Kẻ một đường song song cạnh đáy tam giác: vì sao hai cạnh bên luôn bị chia theo đúng cùng một tỉ số?',
      en: 'Draw a line parallel to a triangle base: why are the other two sides always cut in the exact same ratio?'
    },
    terms: [
      { vi: 'tỉ số của hai đoạn thẳng', en: 'ratio of two segments' },
      { vi: 'đoạn thẳng tỉ lệ', en: 'proportional segments' },
      { vi: 'định lí Thalès', en: "Thales's theorem" },
      { vi: 'định lí Thalès đảo', en: "converse of Thales's theorem" }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định lí Thalès trong tam giác', en: 'Thales’ theorem in a triangle' }, url: 'https://www.youtube.com/watch?v=yf8Sy2Uacr8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Hệ quả định lí Thalès', en: 'Corollary of Thales’ theorem' }, url: 'https://www.youtube.com/watch?v=KaP4tynIicc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Định lí Thalès đảo', en: 'Converse of Thales’ theorem' }, url: 'https://www.youtube.com/watch?v=vlPctdtpC8U' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Triangle proportionality theorem (Thales)', en: 'Triangle proportionality theorem (Thales)' },
        url: 'https://www.youtube.com/results?search_query=triangle+proportionality+theorem+Thales+geometry'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Converse of triangle proportionality theorem', en: 'Converse of triangle proportionality theorem' },
        url: 'https://www.youtube.com/results?search_query=converse+of+triangle+proportionality+theorem'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm em cần đo khoảng cách EC bên bờ kênh nhưng không thể lội qua. Các bạn cắm cọc tạo tam giác ABC với DE // BC và đo được AD = 8 m, DB = 12 m, AE = 10 m.',
          en: 'Your team needs distance EC across a canal without wading across. Stakes form triangle ABC with DE // BC, giving AD = 8 m, DB = 12 m, and AE = 10 m.'
        },
        prompt: {
          vi: 'Không cần qua bờ bên kia, em dự đoán đoạn EC dài bao nhiêu mét?',
          en: 'Without crossing to the far bank, how long is segment EC?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Đo khoảng cách EC qua kênh nước bằng tam giác ABC có DE song song BC',
            en: 'Measuring distance EC across a canal using triangle ABC with DE parallel to BC'
          }
        },
        options: [
          { text: { vi: '14 m vì đoạn bên phải hơn đoạn bên trái 2 m nên cộng thêm 4 m', en: '14 m because the right side is 2 m longer, so add 4 m' } },
          { text: { vi: '15 m vì hai cạnh bên bị chia theo đúng cùng tỉ số 8 : 12', en: '15 m because both sides are split in the same ratio 8 : 12' } },
          { text: { vi: '12 m vì hai đoạn phía dưới DB và EC phải bằng nhau', en: '12 m because the two lower segments DB and EC must be equal' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác là 15 m! Khi DE // BC, hai cạnh AB và AC bị chia theo cùng tỉ số 8 : 12 = 2 : 3, nên EC = 10 × 12 : 8 = 15 m.',
          en: 'It is 15 m! Because DE // BC, sides AB and AC are split in the same ratio 8 : 12 = 2 : 3, so EC = 10 × 12 : 8 = 15 m.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo điểm D dọc cạnh AB để quan sát các cặp tỉ số khi DE // BC, rồi thử làm nghiêng DE để kiểm tra điều gì thay đổi.',
          en: 'Slide point D along AB to compare ratios while DE // BC, then tilt DE to see what breaks.'
        },
        widget: 'm8-thales/thales-slider',
        tasks: [
          {
            id: 'slide',
            text: { vi: 'Kéo D sang vị trí mới khi DE // BC và kiểm tra AD/AB luôn bằng AE/AC.', en: 'Slide D while DE // BC and check that AD/AB always equals AE/AC.' },
            auto: true
          },
          {
            id: 'ratio',
            text: { vi: 'Đặt AD/AB = 0,40 (giữ DE // BC) để thấy DE/BC cũng đúng bằng 0,40.', en: 'Set AD/AB = 0.40 (keeping DE // BC) to see DE/BC also equals 0.40.' },
            auto: true
          },
          {
            id: 'tilt',
            text: { vi: 'Bấm "Làm nghiêng DE" để thấy khi hết song song thì hai tỉ số lập tức lệch nhau.', en: 'Click "Tilt DE" to see that once parallel breaks, the ratios no longer match.' },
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
                  vi: 'Tỉ số hai đoạn thẳng tính theo cùng đơn vị. Hai cặp đoạn thẳng có tỉ số bằng nhau gọi là tỉ lệ.',
                  en: 'Segment ratios use the same unit. Two pairs with equal ratios are proportional segments.'
                },
                svg: picRatios,
                alt: { vi: 'Minh hoạ đoạn thẳng tỉ lệ AB : CD = 4 : 6 = 6 : 9 = EF : GH', en: 'Proportional segments AB : CD = 4 : 6 = 6 : 9 = EF : GH' }
              },
              {
                text: {
                  vi: 'Định lí Thalès: MN // BC tạo các đoạn tương ứng tỉ lệ trên AB, AC; hệ quả cho MN/BC = AM/AB.',
                  en: "Thales's theorem: MN // BC cuts AB and AC proportionally, and its corollary gives MN/BC = AM/AB."
                },
                svg: picDirect,
                alt: { vi: 'Tam giác ABC có MN song song BC tạo các đoạn thẳng tương ứng tỉ lệ', en: 'Triangle ABC with MN parallel to BC creating proportional segments' }
              },
              {
                text: {
                  vi: 'Định lí Thalès đảo: nếu AM/MB = AN/NC (hay AM/AB = AN/AC) thì MN // BC.',
                  en: 'Converse of Thales: if AM/MB = AN/NC (or AM/AB = AN/AC), then MN // BC.'
                },
                svg: picConverse,
                alt: { vi: 'So sánh đường MN tỉ số bằng nhau nên song song BC với đường MK tỉ số lệch', en: 'Comparing parallel line MN with equal ratios against tilted line MK' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hai lỗi cần tránh: (1) dùng Thalès khi chưa có song song; (2) ghép nhầm "đoạn trên / cả cạnh" với "đoạn trên / đoạn dưới". Luôn kiểm tra cặp đoạn tương ứng ở hai bên.',
              en: 'Two traps to avoid: (1) applying Thales without parallel lines; (2) mixing "top / whole side" with "top / bottom part". Always match corresponding parts on both sides.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8th-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong tam giác ABC có MN // BC (M thuộc AB, N thuộc AC). Tỉ lệ thức nào sau đây luôn đúng?',
                en: 'In triangle ABC with MN // BC (M on AB, N on AC), which proportion is always true?'
              },
              explain: {
                vi: 'Theo định lí Thalès, hai vế phải ghép các đoạn thẳng tương ứng trên AB và AC, ví dụ AM / MB = AN / NC.',
                en: "By Thales's theorem, both sides must pair corresponding segments on AB and AC, such as AM / MB = AN / NC."
              },
              options: [
                {
                  text: { vi: 'AM / AB = AN / NC', en: 'AM / AB = AN / NC' },
                  feedback: { vi: 'Vế trái chia cả cạnh AB, vế phải lại chia đoạn dưới NC nên không tương ứng.', en: 'The left divides by whole AB while the right divides by lower part NC.' }
                },
                {
                  text: { vi: 'AM / MB = AN / NC', en: 'AM / MB = AN / NC' },
                  correct: true,
                  feedback: { vi: 'Chuẩn xác! Cả hai vế đều lấy đoạn trên chia đoạn dưới tương ứng.', en: 'Exact! Both sides divide the upper part by the corresponding lower part.' }
                },
                {
                  text: { vi: 'AM / NC = AN / MB', en: 'AM / NC = AN / MB' },
                  feedback: { vi: 'Hai mẫu số bị đổi chéo sang cạnh đối diện nên không giữ đúng tỉ số.', en: 'The denominators are swapped across sides, breaking the ratio.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt định lí Thalès thuận, hệ quả, Thalès đảo và lỗi cần tránh', en: "Summary of Thales's theorem, corollary, converse, and common trap" }
        },
        keyPoints: [
          {
            text: { vi: 'Đổi về cùng đơn vị trước khi lập tỉ số hai đoạn thẳng.', en: 'Convert to the same unit before finding a segment ratio.' },
            svg: picRatios,
            alt: { vi: 'Tỉ số hai đoạn thẳng cùng đơn vị', en: 'Ratio of two segments in the same unit' }
          },
          {
            text: { vi: 'MN // BC cho AM/AB = AN/AC = MN/BC và AM/MB = AN/NC.', en: 'MN // BC gives AM/AB = AN/AC = MN/BC and AM/MB = AN/NC.' },
            svg: picDirect,
            alt: { vi: 'Định lí Thalès thuận và hệ quả', en: 'Direct Thales and corollary' }
          },
          {
            text: { vi: 'Thalès đảo dùng tỉ số bằng nhau để chứng minh hai đường song song.', en: 'Converse Thales uses equal ratios to prove lines are parallel.' },
            svg: picConverse,
            alt: { vi: 'Định lí Thalès đảo', en: 'Converse of Thales' }
          }
        ],
        links: [
          {
            lesson: 'm8-parallelogram',
            note: {
              vi: 'Các cạnh đối song song của hình bình hành tạo ra nhiều cặp đường song song để áp dụng định lí Thalès.',
              en: 'Parallel opposite sides of a parallelogram create ready setups for Thales.'
            }
          },
          {
            lesson: 'm7-proportion',
            note: {
              vi: 'Tính chất tỉ lệ thức a / b = c / d ⇒ a · d = b · c giúp tính nhanh độ dài đoạn thẳng chưa biết.',
              en: 'Cross-multiplication from proportions (a / b = c / d ⇒ a · d = b · c) solves unknown lengths.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8th-p1',
            type: 'mcq',
            kind: 'compute',
            figure: {
              svg: picP1,
              alt: { vi: 'Tam giác ABC có DE song song BC với AD = 6, DB = 9, AE = 8 và EC = x', en: 'Triangle ABC with DE parallel to BC, AD = 6, DB = 9, AE = 8, EC = x' }
            },
            prompt: {
              vi: 'Cho tam giác ABC có DE // BC, AD = 6 cm, DB = 9 cm và AE = 8 cm. Độ dài x = EC bằng bao nhiêu?',
              en: 'In triangle ABC with DE // BC, AD = 6 cm, DB = 9 cm, and AE = 8 cm, what is x = EC?'
            },
            explain: {
              vi: 'Vì DE // BC nên AD / DB = AE / EC, tức 6 / 9 = 8 / x, suy ra x = 8 × 9 : 6 = 12 cm.',
              en: 'Since DE // BC, AD / DB = AE / EC, so 6 / 9 = 8 / x, giving x = 8 × 9 : 6 = 12 cm.'
            },
            options: [
              {
                text: { vi: '11 cm', en: '11 cm' },
                feedback: { vi: 'Em đã cộng thêm hiệu 9 − 6 = 3 thay vì giữ nguyên tỉ số 6 : 9.', en: 'You added the difference 9 − 6 = 3 instead of keeping the ratio 6 : 9.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 6 : 9 = 8 : 12 = 2 : 3 nên EC = 12 cm.', en: 'Right! 6 : 9 = 8 : 12 = 2 : 3, so EC = 12 cm.' }
              },
              {
                text: { vi: '20 cm', en: '20 cm' },
                feedback: { vi: '20 cm là độ dài cả cạnh AC (8 + 12), còn đề hỏi riêng đoạn EC.', en: '20 cm is the whole side AC (8 + 12), while the question asks for EC.' }
              }
            ]
          },
          {
            id: 'm8th-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho DE // BC với AD = 4, DB = 6, AE = 6. An viết: "AD / AB = AE / EC nên 4 / 10 = 6 / EC ⇒ EC = 15". An sai ở điểm nào?',
              en: 'Given DE // BC with AD = 4, DB = 6, AE = 6, An wrote: "AD / AB = AE / EC so 4 / 10 = 6 / EC ⇒ EC = 15." What is An’s error?'
            },
            explain: {
              vi: 'An ghép cả cạnh AB với đoạn dưới EC không tương ứng. Đúng phải là AD / DB = AE / EC ⇒ 4 / 6 = 6 / EC ⇒ EC = 9.',
              en: 'An paired whole side AB with lower segment EC. It should be AD / DB = AE / EC ⇒ 4 / 6 = 6 / EC ⇒ EC = 9.'
            },
            options: [
              {
                text: { vi: 'An cộng sai tổng AB = 4 + 6 = 10', en: 'An added AB = 4 + 6 = 10 wrongly' },
                feedback: { vi: 'AB = AD + DB = 4 + 6 = 10 là phép cộng hoàn toàn đúng.', en: 'AB = AD + DB = 4 + 6 = 10 is completely correct.' }
              },
              {
                text: { vi: 'An ghép cả cạnh AB với đoạn dưới EC không tương ứng', en: 'An paired whole side AB with lower segment EC' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! Phải dùng AD / DB = AE / EC để tìm EC = 9.', en: 'Great catch! You must use AD / DB = AE / EC to get EC = 9.' }
              },
              {
                text: { vi: 'An làm đúng hoàn toàn, kết quả EC = 15', en: 'An is completely right, EC = 15' },
                feedback: { vi: 'Kiểm tra lại: 4 : 6 = 2 : 3 khác 6 : 15 = 2 : 5 nên tỉ lệ không khớp.', en: 'Check again: 4 : 6 = 2 : 3 does not equal 6 : 15 = 2 : 5.' }
              }
            ]
          },
          {
            id: 'm8th-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trên hai cạnh AB, AC của tam giác ABC lấy M, N sao cho AM = 4 cm, MB = 6 cm, AN = 6 cm, NC = 9 cm. Kết luận nào đúng?',
              en: 'Points M on AB and N on AC satisfy AM = 4 cm, MB = 6 cm, AN = 6 cm, NC = 9 cm. Which conclusion holds?'
            },
            explain: {
              vi: 'Ta có AM : MB = 4 : 6 = 2 : 3 và AN : NC = 6 : 9 = 2 : 3. Hai tỉ số bằng nhau nên theo định lí Thalès đảo, MN // BC.',
              en: 'AM : MB = 4 : 6 = 2 : 3 and AN : NC = 6 : 9 = 2 : 3. Equal ratios imply MN // BC by the converse of Thales.'
            },
            options: [
              {
                text: { vi: 'MN // BC theo định lí Thalès đảo', en: 'MN // BC by the converse of Thales' },
                correct: true,
                feedback: { vi: 'Chính xác! Cả hai tỉ số đều bằng 2 : 3 nên MN // BC.', en: 'Correct! Both ratios equal 2 : 3, proving MN // BC.' }
              },
              {
                text: { vi: 'MN không song song BC vì AM = 4 cm khác AN = 6 cm', en: 'MN is not parallel to BC because AM = 4 cm ≠ AN = 6 cm' },
                feedback: { vi: 'Thalès đảo so sánh tỉ số trên mỗi cạnh, không yêu cầu AM = AN.', en: 'Converse Thales compares ratios on each side, not whether AM = AN.' }
              },
              {
                text: { vi: 'Chưa đủ dữ kiện vì đề chưa cho số đo góc A', en: 'Not enough data because angle A is unknown' },
                feedback: { vi: 'Định lí Thalès đảo đúng với mọi góc A bất kì.', en: 'The converse of Thales holds for any angle A.' }
              }
            ]
          },
          {
            id: 'm8th-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Ban đầu DE // BC với AD = 6 cm, DB = 6 cm, AE = 5 cm, EC = 5 cm. Nếu giữ nguyên D nhưng đẩy E gần A hơn, điều gì xảy ra?',
              en: 'Initially DE // BC with AD = 6 cm, DB = 6 cm, AE = 5 cm, EC = 5 cm. If D stays fixed and E moves closer to A, what happens?'
            },
            explain: {
              vi: 'Đẩy E gần A làm AE giảm và EC tăng nên AE / EC < 1 = AD / DB. Khi tỉ số không còn bằng nhau, DE không còn song song với BC.',
              en: 'Moving E closer to A shrinks AE and grows EC so AE / EC < 1 = AD / DB. Unequal ratios mean DE is no longer parallel to BC.'
            },
            options: [
              {
                text: { vi: 'AE / EC giảm đi và DE không còn song song BC', en: 'AE / EC decreases and DE is no longer parallel to BC' },
                correct: true,
                feedback: { vi: 'Rất tinh ý! Tỉ số bên phải tụt xuống dưới 1 nên đường DE bị nghiêng khỏi hướng song song BC.', en: 'Sharp observation! The right ratio drops below 1 so DE tilts away from parallel.' }
              },
              {
                text: { vi: 'AE / EC không đổi vì tổng AE + EC vẫn bằng 10 cm', en: 'AE / EC stays unchanged since AE + EC is still 10 cm' },
                feedback: { vi: 'Tổng không đổi nhưng tỉ số thay đổi rõ rệt (ví dụ 3 / 7 khác 5 / 5).', en: 'A constant sum does not keep the ratio constant (3 / 7 ≠ 5 / 5).' }
              },
              {
                text: { vi: 'DE vẫn song song BC vì D vẫn là trung điểm cạnh AB', en: 'DE stays parallel to BC since D is still the midpoint of AB' },
                feedback: { vi: 'Chỉ giữ nguyên một đầu D là chưa đủ; cả hai tỉ số phải bằng nhau mới song song.', en: 'Keeping only D fixed is not enough; both side ratios must match.' }
              }
            ]
          },
          {
            id: 'm8th-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có MN // BC, AM = 5 cm, AB = 15 cm và BC = 18 cm. Theo hệ quả định lí Thalès, độ dài MN bằng bao nhiêu?',
              en: 'In triangle ABC with MN // BC, AM = 5 cm, AB = 15 cm, and BC = 18 cm. By the Thales corollary, what is MN?'
            },
            explain: {
              vi: 'Theo hệ quả định lí Thalès: MN / BC = AM / AB = 5 / 15 = 1 / 3, suy ra MN = 18 : 3 = 6 cm.',
              en: 'By the Thales corollary: MN / BC = AM / AB = 5 / 15 = 1 / 3, so MN = 18 : 3 = 6 cm.'
            },
            options: [
              {
                text: { vi: '6 cm', en: '6 cm' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! Tỉ số AM : AB = 1 : 3 nên MN = 18 : 3 = 6 cm.', en: 'Spot on! AM : AB = 1 : 3 gives MN = 18 : 3 = 6 cm.' }
              },
              {
                text: { vi: '9 cm', en: '9 cm' },
                feedback: { vi: '9 cm ứng với tỉ số 1 : 2, còn ở đây AM : AB = 5 : 15 = 1 : 3.', en: '9 cm requires a 1 : 2 ratio, whereas AM : AB = 5 : 15 = 1 : 3.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: '12 cm ứng với MB : AB = 2 : 3, không phải AM : AB.', en: '12 cm matches MB : AB = 2 : 3 instead of AM : AB.' }
              }
            ]
          },
          {
            id: 'm8th-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Hình bình hành ABCD có PQ song song BC cắt đường chéo AC tại O', en: 'Parallelogram ABCD with PQ parallel to BC meeting diagonal AC at O' }
            },
            prompt: {
              vi: 'Nối với bài Hình bình hành và Tỉ lệ thức: trong hình bình hành ABCD, kẻ PQ // BC cắt AC tại O. Biết AP = 4 cm, PB = 6 cm, AC = 20 cm. Độ dài AO bằng bao nhiêu?',
              en: 'Connecting Parallelograms and Proportions: in parallelogram ABCD, PQ // BC meets AC at O. Given AP = 4 cm, PB = 6 cm, AC = 20 cm, what is AO?'
            },
            explain: {
              vi: 'Xét tam giác ABC có PO // BC, theo định lí Thalès: AO / AC = AP / AB = 4 / (4 + 6) = 4 / 10 = 2 / 5, suy ra AO = 20 × 2 : 5 = 8 cm.',
              en: 'In triangle ABC with PO // BC, Thales gives AO / AC = AP / AB = 4 / 10 = 2 / 5, so AO = 20 × 2 : 5 = 8 cm.'
            },
            options: [
              {
                text: { vi: '8 cm', en: '8 cm' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Trong ΔABC có PO // BC nên AO = 20 × 4 : 10 = 8 cm.', en: 'Well done! In ΔABC, PO // BC gives AO = 20 × 4 : 10 = 8 cm.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: '12 cm là độ dài đoạn OC = 20 − 8, còn đề hỏi đoạn AO.', en: '12 cm is segment OC = 20 − 8, whereas the question asks for AO.' }
              },
              {
                text: { vi: '10 cm', en: '10 cm' },
                feedback: { vi: '10 cm là độ dài cạnh AB = 4 + 6, chưa nhân tỉ số với AC.', en: '10 cm is side AB = 4 + 6, not segment AO.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng định lí Thalès thuận, hệ quả và Thalès đảo vào đo đạc khoảng cách và nghề mộc.',
          en: "Apply Thales's theorem, its corollary, and its converse to field measurement and carpentry."
        },
        questions: [
          {
            id: 'm8th-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Đo bề rộng một con rạch: cắm cọc tạo tam giác ABC với DE // BC (D thuộc AB, E thuộc AC). Đo được AD = 12 m, DB = 18 m và DE = 10 m. Bề rộng BC của con rạch là bao nhiêu?',
              en: 'To measure a canal width, stakes form triangle ABC with DE // BC (D on AB, E on AC). Measured: AD = 12 m, DB = 18 m, DE = 10 m. What is width BC?'
            },
            explain: {
              vi: 'AB = AD + DB = 12 + 18 = 30 m. Theo hệ quả định lí Thalès: DE / BC = AD / AB = 12 / 30 = 2 / 5, suy ra BC = 10 × 5 : 2 = 25 m.',
              en: 'AB = 12 + 18 = 30 m. By the Thales corollary: DE / BC = AD / AB = 12 / 30 = 2 / 5, so BC = 10 × 5 : 2 = 25 m.'
            },
            options: [
              {
                text: { vi: '15 m', en: '15 m' },
                feedback: { vi: 'Em đã dùng nhầm tỉ số AD / DB = 12 / 18 thay vì AD / AB = 12 / 30.', en: 'You used AD / DB = 12 / 18 instead of AD / AB = 12 / 30.' }
              },
              {
                text: { vi: '25 m', en: '25 m' },
                correct: true,
                feedback: { vi: 'Chính xác! AB = 30 m, DE / BC = 12 / 30 = 2 / 5 nên BC = 25 m.', en: 'Correct! AB = 30 m, DE / BC = 12 / 30 = 2 / 5, so BC = 25 m.' }
              },
              {
                text: { vi: '30 m', en: '30 m' },
                feedback: { vi: '30 m là độ dài cạnh AB, không phải bề rộng BC.', en: '30 m is side AB, not the canal width BC.' }
              }
            ]
          },
          {
            id: 'm8th-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Bác thợ mộc đóng một thanh giằng ngang MN song song cạnh đáy BC của vì kèo tam giác ABC. Biết AB = 300 cm, AM = 120 cm và BC = 450 cm. Thanh MN dài bao nhiêu?',
              en: 'A carpenter nails a horizontal brace MN parallel to base BC of roof truss ABC. Given AB = 300 cm, AM = 120 cm, and BC = 450 cm, how long is MN?'
            },
            explain: {
              vi: 'Vì MN // BC nên MN / BC = AM / AB = 120 / 300 = 2 / 5, suy ra MN = 450 × 2 : 5 = 180 cm.',
              en: 'Since MN // BC, MN / BC = AM / AB = 120 / 300 = 2 / 5, so MN = 450 × 2 : 5 = 180 cm.'
            },
            options: [
              {
                text: { vi: '180 cm', en: '180 cm' },
                correct: true,
                feedback: { vi: 'Chuẩn không cần chỉnh! 120 : 300 = 2 : 5 nên MN = 450 × 2 : 5 = 180 cm.', en: 'Spot on! 120 : 300 = 2 : 5 gives MN = 450 × 2 : 5 = 180 cm.' }
              },
              {
                text: { vi: '270 cm', en: '270 cm' },
                feedback: { vi: '270 cm là 3/5 của 450 cm (ứng với MB / AB), không phải AM / AB.', en: '270 cm is 3/5 of 450 cm (matching MB / AB instead of AM / AB).' }
              },
              {
                text: { vi: '225 cm', en: '225 cm' },
                feedback: { vi: '225 cm là một nửa của 450 cm, chỉ đúng nếu M là trung điểm AB.', en: '225 cm is half of 450 cm, which only holds if M is the midpoint.' }
              }
            ]
          },
          {
            id: 'm8th-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Chiếc thang chữ A đứng trên nền phẳng có một thanh ngang nối hai chân thang. Chỉ dùng thước dây, em làm thế nào để kiểm tra thanh ngang có song song mặt đất không?',
              en: 'An A-frame ladder stands on flat ground with a crossbar joining its two legs. Using only a tape measure, how do you check if the crossbar is parallel to the ground?'
            },
            explain: {
              vi: 'Đo từ đỉnh A tới hai đầu thanh ngang (AM, AN) và chiều dài cả hai chân thang (AB, AC). So sánh AM / AB với AN / AC theo định lí Thalès đảo.',
              en: 'Measure from the top hinge A to both crossbar ends (AM, AN) and both full legs (AB, AC), then compare AM / AB with AN / AC using the converse of Thales.'
            },
            model: {
              vi: 'Gọi đỉnh thang là A, hai đầu thanh ngang là M, N và hai chân thang chạm đất là B, C. Dùng thước dây đo AM, AB và AN, AC rồi tính hai tỉ số AM / AB và AN / AC. Theo định lí Thalès đảo, nếu hai tỉ số bằng nhau thì MN // BC (thanh ngang song song mặt đất).',
              en: 'Label the top hinge A, crossbar ends M and N, and feet B and C. Measure AM, AB, AN, and AC, then compare AM / AB and AN / AC. By the converse of Thales, if the ratios are equal, MN // BC (parallel to the ground).'
            },
            points: [
              { vi: 'Đo đúng các đoạn tương ứng trên hai chân thang (AM, AB và AN, AC hoặc AM, MB và AN, NC).', en: 'Measure corresponding segments on both legs (AM, AB and AN, AC, or AM, MB and AN, NC).' },
              { vi: 'So sánh hai tỉ số vừa tính được.', en: 'Compare the two computed ratios.' },
              { vi: 'Kết luận song song bằng định lí Thalès đảo khi hai tỉ số bằng nhau.', en: 'Conclude parallelism by the converse of Thales when ratios match.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm8th-r1',
            front: { vi: 'Tỉ số của hai đoạn thẳng là gì?', en: 'What is the ratio of two line segments?' },
            back: { vi: 'Là tỉ số độ dài của chúng theo cùng một đơn vị đo (không phụ thuộc đơn vị chọn).', en: 'The ratio of their lengths measured in the same unit (independent of unit).' }
          },
          {
            id: 'm8th-r2',
            front: { vi: 'Khi nào hai đoạn AB, CD tỉ lệ với A\'B\', C\'D\'?', en: 'When are AB, CD proportional to A\'B\', C\'D\'?' },
            back: { vi: 'Khi AB / CD = A\'B\' / C\'D\' (hay AB / A\'B\' = CD / C\'D\').', en: 'When AB / CD = A\'B\' / C\'D\' (or AB / A\'B\' = CD / C\'D\').' }
          },
          {
            id: 'm8th-r3',
            front: { vi: 'Định lí Thalès thuận phát biểu thế nào?', en: "What does Thales's theorem state?" },
            back: { vi: 'Đường thẳng song song một cạnh tam giác cắt hai cạnh kia định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.', en: 'A line parallel to one side of a triangle cuts the other two sides into proportional segments.' }
          },
          {
            id: 'm8th-r4',
            front: { vi: 'Hệ quả định lí Thalès cho thêm tỉ số nào?', en: 'What extra ratio does the Thales corollary give?' },
            back: { vi: 'Nếu MN // BC thì MN / BC = AM / AB = AN / AC.', en: 'If MN // BC, then MN / BC = AM / AB = AN / AC.' }
          },
          {
            id: 'm8th-r5',
            front: { vi: 'Định lí Thalès đảo dùng để chứng minh điều gì?', en: "What does the converse of Thales's theorem prove?" },
            back: { vi: 'Chứng minh hai đường thẳng song song khi biết AM / MB = AN / NC (hay AM / AB = AN / AC).', en: 'It proves two lines are parallel when AM / MB = AN / NC (or AM / AB = AN / AC).' }
          },
          {
            id: 'm8th-r6',
            front: { vi: 'Lỗi lập sai tỉ số hay gặp nhất khi dùng Thalès?', en: 'Most common ratio error when applying Thales?' },
            back: { vi: 'Ghép "đoạn trên / cả cạnh" (AM / AB) với "đoạn trên / đoạn dưới" (AN / NC).', en: 'Mixing "top / whole side" (AM / AB) with "top / bottom part" (AN / NC).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
